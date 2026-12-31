import { initializeApp, getApps, getApp } from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js';
import {
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  doc,
  getDoc,
  getDocFromServer,
  setDoc,
  updateDoc,
  onSnapshot,
  serverTimestamp
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js';

// =========================================================================
// Structured Firestore Error Handling (Canonical Schema)
// =========================================================================
const OperationType = Object.freeze({
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write'
});

let auth = null;
let db = null;
let googleProvider = null;
let currentUser = null;
let authReady = false;
let unsubSnapshot = null;
let pushTimer = null;
let lastSyncedHash = '';
let lastLocalClientTs = 0;
let syncStatus = 'signed-out'; // signed-out | syncing | synced | offline | error
let syncDetail = '';
let panelOpen = false;
let initialized = false;
let isPushing = false;
let hasCompletedInitialSync = false;

const SYNC_KEYS = new Set([
  'ca_inter_gst_readalong_v1_done',
  'ca_inter_notebook_v2_stars',
  'ca_inter_checks_v1',
  'ca_inter_quiz_scores',
  'ca_inter_strategy_edits_v1',
  'ca_inter_view_mode',
  'gst_nb_theme'
]);
const STORE_DIRTY = 'ca_inter_sync_dirty_v1';
const STORE_BOOTSTRAP_PREFIX = 'ca_inter_sync_boot_v1_';
const SYNC_DEBOUNCE_MS = 1200;

function isSyncableKey(key) {
  if (!key) return false;
  if (SYNC_KEYS.has(key)) return true;
  if (key.startsWith('ca_inter_hitlist_')) return true;
  if (key === 'ca_inter_dt_super30_hitlist_v2') return true;
  if (key.startsWith('ca_inter_quiz_draft_')) return true;
  return false;
}

function handleFirestoreError(error, operationType, path) {
  const user = auth ? auth.currentUser : null;
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: user ? user.uid : null,
      email: user ? user.email : null,
      emailVerified: user ? user.emailVerified : null,
      isAnonymous: user ? user.isAnonymous : null,
      tenantId: user ? user.tenantId : null,
      providerInfo: user && Array.isArray(user.providerData)
        ? user.providerData.map((p) => ({
            providerId: p.providerId,
            email: p.email
          }))
        : []
    },
    operationType,
    path
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

function safeReadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeWriteJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

function isDirty() {
  try {
    return localStorage.getItem(STORE_DIRTY) === '1';
  } catch {
    return false;
  }
}

function setDirty(flag) {
  try {
    if (flag) localStorage.setItem(STORE_DIRTY, '1');
    else localStorage.removeItem(STORE_DIRTY);
  } catch {}
}

function isBootstrapped(uid) {
  try {
    return localStorage.getItem(STORE_BOOTSTRAP_PREFIX + uid) === '1';
  } catch {
    return false;
  }
}

function setBootstrapped(uid) {
  try {
    localStorage.setItem(STORE_BOOTSTRAP_PREFIX + uid, '1');
  } catch {}
}

// Keep native Maps strictly bounded to match firebase-blueprint.json & firestore.rules.
function sanitizeMap(obj, maxKeys) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return {};
  const out = {};
  const keys = Object.keys(obj);
  for (let i = 0; i < keys.length && i < maxKeys; i++) {
    const k = keys[i];
    if (obj[k] !== undefined) out[k] = obj[k];
  }
  return out;
}

function sanitizeBoolMap(obj, maxKeys) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return {};
  const out = {};
  const keys = Object.keys(obj);
  let count = 0;
  for (let i = 0; i < keys.length && count < maxKeys; i++) {
    const k = keys[i];
    if (obj[k]) {
      out[k] = true;
      count++;
    }
  }
  return out;
}

function sanitizeHitlistMap(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out = {};
  const keys = Object.keys(raw);
  for (let i = 0; i < keys.length && i < 50; i++) {
    const k = keys[i];
    if (raw[k] && typeof raw[k] === 'object' && !Array.isArray(raw[k])) {
      out[k] = sanitizeBoolMap(raw[k], 500);
    }
  }
  return out;
}

// Recursively remove undefined values so Firestore never rejects a payload.
function stripUndefined(val) {
  if (val === undefined) return null;
  if (val === null || typeof val !== 'object') return val;
  if (Array.isArray(val)) return val.map(stripUndefined);
  const out = {};
  for (const k of Object.keys(val)) {
    if (val[k] !== undefined) out[k] = stripUndefined(val[k]);
  }
  return out;
}

function readLocalSnapshot() {
  const hitlist = {};
  const quizDrafts = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k) continue;
      if (k.startsWith('ca_inter_hitlist_') || k === 'ca_inter_dt_super30_hitlist_v2') {
        const val = safeReadJSON(k, null);
        if (val && typeof val === 'object' && !Array.isArray(val)) {
          hitlist[k] = sanitizeBoolMap(val, 500);
        }
      } else if (k.startsWith('ca_inter_quiz_draft_')) {
        const val = safeReadJSON(k, null);
        if (val && typeof val === 'object' && !Array.isArray(val)) {
          quizDrafts[k] = stripUndefined(val);
        }
      }
    }
  } catch {}

  const viewModeRaw = localStorage.getItem('ca_inter_view_mode');
  const themeRaw = localStorage.getItem('gst_nb_theme');

  return {
    completed: sanitizeBoolMap(safeReadJSON('ca_inter_gst_readalong_v1_done', {}), 500),
    starred: sanitizeBoolMap(safeReadJSON('ca_inter_notebook_v2_stars', {}), 500),
    checks: sanitizeBoolMap(safeReadJSON('ca_inter_checks_v1', {}), 2000),
    quizScores: sanitizeMap(stripUndefined(safeReadJSON('ca_inter_quiz_scores', {})), 100),
    hitlist: sanitizeHitlistMap(hitlist),
    quizDrafts: sanitizeMap(quizDrafts, 50),
    strategyEdits: sanitizeMap(stripUndefined(safeReadJSON('ca_inter_strategy_edits_v1', {})), 50),
    viewMode: viewModeRaw === 'short' ? 'short' : 'full',
    theme: themeRaw === 'dark' ? 'dark' : 'light'
  };
}

function hasAnyLocalData(snap) {
  return (
    Object.keys(snap.completed).length > 0 ||
    Object.keys(snap.starred).length > 0 ||
    Object.keys(snap.checks).length > 0 ||
    Object.keys(snap.quizScores).length > 0 ||
    Object.keys(snap.hitlist).length > 0 ||
    Object.keys(snap.quizDrafts).length > 0 ||
    Object.keys(snap.strategyEdits).length > 0
  );
}

function mergeFirstSignIn(local, remote) {
  const mergedHitlist = { ...sanitizeHitlistMap(remote.hitlist) };
  for (const k of Object.keys(local.hitlist || {})) {
    mergedHitlist[k] = sanitizeBoolMap({ ...(mergedHitlist[k] || {}), ...local.hitlist[k] }, 500);
  }
  return {
    completed: sanitizeBoolMap({ ...(remote.completed || {}), ...local.completed }, 500),
    starred: sanitizeBoolMap({ ...(remote.starred || {}), ...local.starred }, 500),
    checks: sanitizeBoolMap({ ...(remote.checks || {}), ...local.checks }, 2000),
    quizScores: sanitizeMap({ ...(remote.quizScores || {}), ...local.quizScores }, 100),
    hitlist: sanitizeHitlistMap(mergedHitlist),
    quizDrafts: sanitizeMap({ ...(remote.quizDrafts || {}), ...local.quizDrafts }, 50),
    strategyEdits: sanitizeMap({ ...(remote.strategyEdits || {}), ...local.strategyEdits }, 50),
    viewMode: local.viewMode === 'short' ? 'short' : (remote.viewMode === 'short' ? 'short' : 'full'),
    theme: local.theme === 'dark' ? 'dark' : (remote.theme === 'dark' ? 'dark' : 'light')
  };
}

function payloadHash(snap) {
  try {
    return JSON.stringify({
      completed: snap.completed,
      starred: snap.starred,
      checks: snap.checks,
      quizScores: snap.quizScores,
      hitlist: snap.hitlist,
      quizDrafts: snap.quizDrafts,
      strategyEdits: snap.strategyEdits,
      viewMode: snap.viewMode,
      theme: snap.theme
    });
  } catch {
    return String(Date.now());
  }
}

function applySnapshotToLocal(snap) {
  window.__caApplyingRemoteSync = true;
  try {
    safeWriteJSON('ca_inter_gst_readalong_v1_done', sanitizeBoolMap(snap.completed, 500));
    safeWriteJSON('ca_inter_notebook_v2_stars', sanitizeBoolMap(snap.starred, 500));
    safeWriteJSON('ca_inter_checks_v1', sanitizeBoolMap(snap.checks, 2000));
    safeWriteJSON('ca_inter_quiz_scores', sanitizeMap(snap.quizScores || {}, 100));
    safeWriteJSON('ca_inter_strategy_edits_v1', sanitizeMap(snap.strategyEdits || {}, 50));

    const hitlist = sanitizeHitlistMap(snap.hitlist);
    for (const k of Object.keys(hitlist)) {
      safeWriteJSON(k, hitlist[k]);
    }

    const drafts = sanitizeMap(snap.quizDrafts || {}, 50);
    for (const k of Object.keys(drafts)) {
      safeWriteJSON(k, drafts[k]);
    }

    try {
      localStorage.setItem('ca_inter_view_mode', snap.viewMode === 'short' ? 'short' : 'full');
      localStorage.setItem('gst_nb_theme', snap.theme === 'dark' ? 'dark' : 'light');
    } catch {}

    if (typeof window.__caApplyRemoteSync === 'function') {
      window.__caApplyRemoteSync();
    }
  } finally {
    window.__caApplyingRemoteSync = false;
  }
}

// =========================================================================
// Compact Header UI (Button + Popover)
// =========================================================================
function escapeText(s) {
  return String(s || '').replace(/[&<>"']/g, (m) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[m]));
}

function renderSyncUI() {
  const btn = document.getElementById('syncBtn');
  const panel = document.getElementById('syncPanel');
  if (!btn) return;

  const dotColor =
    syncStatus === 'synced' ? 'bg-emerald-500' :
    syncStatus === 'syncing' ? 'bg-indigo-500 animate-pulse' :
    syncStatus === 'offline' ? 'bg-amber-500' :
    syncStatus === 'error' ? 'bg-rose-500' :
    'bg-slate-400';

  const label =
    currentUser
      ? (syncStatus === 'syncing' ? 'Syncing' : syncStatus === 'offline' ? 'Offline' : syncStatus === 'error' ? 'Sync' : 'Synced')
      : 'Sync';

  btn.setAttribute('aria-label', currentUser ? `Cloud sync: ${label}` : 'Sign in to sync across devices');
  btn.innerHTML = `
    <span class="relative inline-flex items-center justify-center">
      <svg class="w-4 h-4 text-slate-600 dark:text-slate-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/>
      </svg>
      <span class="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full ring-2 ring-stone-100 dark:ring-slate-800 ${dotColor}"></span>
    </span>
    <span class="hidden sm:inline text-[11px] font-bold text-slate-700 dark:text-slate-200">${label}</span>
  `;

  if (!panel) return;
  if (!panelOpen) {
    panel.classList.add('hidden');
    return;
  }
  panel.classList.remove('hidden');

  if (!currentUser) {
    panel.innerHTML = `
      <div class="space-y-3">
        <div>
          <div class="text-xs font-extrabold text-slate-900 dark:text-white">Cross-Device Sync</div>
          <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
            Sign in with Google to sync checkboxes, stars, quiz scores, and edits between your phone and laptop. Still works completely offline.
          </p>
        </div>
        ${syncDetail ? `<p class="text-[11px] font-semibold text-rose-600 dark:text-rose-400">${escapeText(syncDetail)}</p>` : ''}
        <button id="syncSignInBtn" type="button" class="w-full py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition flex items-center justify-center gap-2">
          Sign in with Google
        </button>
      </div>
    `;
    const signInBtn = document.getElementById('syncSignInBtn');
    if (signInBtn) {
      signInBtn.addEventListener('click', () => signInWithGoogle());
    }
    return;
  }

  const statusText =
    syncStatus === 'syncing' ? 'Syncing changes…' :
    syncStatus === 'offline' ? 'Offline — changes saved on device & will sync when online' :
    syncStatus === 'error' ? (syncDetail || 'Could not sync right now') :
    'All changes synced across devices';

  panel.innerHTML = `
    <div class="space-y-2.5">
      <div class="min-w-0">
        <div class="text-xs font-extrabold text-slate-900 dark:text-white truncate">${escapeText(currentUser.displayName || 'Google Account')}</div>
        <div class="text-[11px] text-slate-500 dark:text-slate-400 truncate">${escapeText(currentUser.email || '')}</div>
      </div>
      <div class="flex items-center gap-2 text-[11px] font-semibold ${
        syncStatus === 'synced' ? 'text-emerald-700 dark:text-emerald-300' :
        syncStatus === 'offline' ? 'text-amber-700 dark:text-amber-300' :
        syncStatus === 'error' ? 'text-rose-600 dark:text-rose-400' :
        'text-indigo-700 dark:text-indigo-300'
      }">
        <span class="w-2 h-2 rounded-full shrink-0 ${dotColor}"></span>
        <span class="leading-snug">${escapeText(statusText)}</span>
      </div>
      <div class="flex items-center gap-2 pt-1">
        <button id="syncNowBtn" type="button" class="flex-1 py-1.5 px-2.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800 hover:border-indigo-400 text-xs font-bold text-slate-800 dark:text-slate-100 transition">Sync now</button>
        <button id="syncSignOutBtn" type="button" class="py-1.5 px-2.5 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 hover:bg-rose-100 dark:hover:bg-rose-950/50 text-xs font-bold text-rose-700 dark:text-rose-300 transition">Sign out</button>
      </div>
    </div>
  `;

  const syncNowBtn = document.getElementById('syncNowBtn');
  if (syncNowBtn) {
    syncNowBtn.addEventListener('click', () => {
      if (navigator.onLine) {
        pushLocalToCloud(true);
      } else {
        setStatus('offline', '');
      }
    });
  }
  const signOutBtn = document.getElementById('syncSignOutBtn');
  if (signOutBtn) {
    signOutBtn.addEventListener('click', () => handleSignOut());
  }
}

function setStatus(status, detail) {
  syncStatus = status;
  syncDetail = detail || '';
  renderSyncUI();
}

// =========================================================================
// Firestore Operations
// =========================================================================
async function testConnection() {
  if (!db) return;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

async function ensureUserAnchor(user) {
  const userPath = `users/${user.uid}`;
  const ref = doc(db, 'users', user.uid);
  const displayName = user.displayName ? String(user.displayName).slice(0, 120) : '';
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      const data = {
        ownerId: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };
      if (displayName) data.displayName = displayName;
      await setDoc(ref, data);
    } else if (displayName && snap.data().displayName !== displayName) {
      await updateDoc(ref, {
        displayName,
        updatedAt: serverTimestamp()
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, userPath);
  }
}

async function pushLocalToCloud(force) {
  if (!currentUser || !db || !authReady) return;
  if (!navigator.onLine) {
    setDirty(true);
    setStatus('offline', '');
    return;
  }
  if (isPushing) {
    schedulePush();
    return;
  }

  const snap = readLocalSnapshot();
  const hash = payloadHash(snap);
  if (!force && hash === lastSyncedHash) {
    setDirty(false);
    setStatus('synced', '');
    return;
  }

  isPushing = true;
  setStatus('syncing', '');
  const statePath = `users/${currentUser.uid}/syncState/main`;
  const stateRef = doc(db, 'users', currentUser.uid, 'syncState', 'main');
  const clientUpdatedAt = Math.floor(Date.now());
  lastLocalClientTs = clientUpdatedAt;

  try {
    await ensureUserAnchor(currentUser);
    const existing = await getDoc(stateRef);
    if (!existing.exists()) {
      await setDoc(stateRef, {
        ownerId: currentUser.uid,
        ...snap,
        clientUpdatedAt,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    } else {
      await updateDoc(stateRef, {
        ...snap,
        clientUpdatedAt,
        updatedAt: serverTimestamp()
      });
    }
    lastSyncedHash = hash;
    setDirty(false);
    setBootstrapped(currentUser.uid);
    setStatus('synced', '');
  } catch (error) {
    if (!navigator.onLine) {
      setDirty(true);
      setStatus('offline', '');
    } else {
      setDirty(true);
      setStatus('error', 'Sync failed — will retry when back online');
      try {
        handleFirestoreError(error, OperationType.WRITE, statePath);
      } catch {}
    }
  } finally {
    isPushing = false;
  }
}

function schedulePush(key) {
  if (window.__caApplyingRemoteSync) return;
  if (key && !isSyncableKey(key)) return;
  setDirty(true);
  if (!currentUser || !db || !authReady) return;
  if (!navigator.onLine) {
    setStatus('offline', '');
    return;
  }
  setStatus('syncing', '');
  if (pushTimer) clearTimeout(pushTimer);
  pushTimer = setTimeout(() => {
    pushTimer = null;
    pushLocalToCloud(false);
  }, SYNC_DEBOUNCE_MS);
}

function stopSnapshot() {
  if (typeof unsubSnapshot === 'function') {
    unsubSnapshot();
    unsubSnapshot = null;
  }
}

async function startUserSync(user) {
  stopSnapshot();
  hasCompletedInitialSync = false;
  if (!user || !db) return;

  if (!navigator.onLine) {
    setStatus('offline', '');
  } else {
    setStatus('syncing', '');
  }

  const statePath = `users/${user.uid}/syncState/main`;
  const stateRef = doc(db, 'users', user.uid, 'syncState', 'main');

  try {
    await ensureUserAnchor(user);
    const remoteSnap = await getDoc(stateRef);
    const local = readLocalSnapshot();
    const firstForDevice = !isBootstrapped(user.uid);

    if (!remoteSnap.exists()) {
      await pushLocalToCloud(true);
    } else {
      const remoteData = remoteSnap.data();
      if (firstForDevice && hasAnyLocalData(local)) {
        const merged = mergeFirstSignIn(local, remoteData);
        applySnapshotToLocal(merged);
        lastSyncedHash = '';
        await pushLocalToCloud(true);
      } else if (isDirty() && !firstForDevice) {
        await pushLocalToCloud(true);
      } else {
        applySnapshotToLocal(remoteData);
        lastSyncedHash = payloadHash(readLocalSnapshot());
        setDirty(false);
        setBootstrapped(user.uid);
        setStatus(navigator.onLine ? 'synced' : 'offline', '');
      }
    }
    hasCompletedInitialSync = true;
  } catch (error) {
    if (!navigator.onLine) {
      setStatus('offline', '');
    } else {
      setStatus('error', 'Initial sync failed — using local copy');
      try {
        handleFirestoreError(error, OperationType.GET, statePath);
      } catch {}
    }
  }

  // Subscribe to live single-doc updates from other devices (never write inside onSnapshot).
  unsubSnapshot = onSnapshot(
    stateRef,
    (snapshot) => {
      if (!hasCompletedInitialSync || !snapshot.exists()) return;
      if (snapshot.metadata.hasPendingWrites) return;
      const data = snapshot.data();
      if (data.clientUpdatedAt && data.clientUpdatedAt === lastLocalClientTs) return;
      if (isDirty()) return; // Protect unsent offline local changes until pushed.
      const incomingHash = payloadHash(data);
      if (incomingHash === lastSyncedHash) return;
      applySnapshotToLocal(data);
      lastSyncedHash = payloadHash(readLocalSnapshot());
      setStatus(navigator.onLine ? 'synced' : 'offline', '');
    },
    (error) => {
      if (!navigator.onLine) {
        setStatus('offline', '');
      } else {
        setStatus('error', 'Live sync paused');
        try {
          handleFirestoreError(error, OperationType.GET, statePath);
        } catch {}
      }
    }
  );
}

function describeAuthError(err) {
  const code = err && err.code ? String(err.code) : '';
  const host = (typeof location !== 'undefined' && location.hostname) ? location.hostname : 'this domain';
  if (code === 'auth/unauthorized-domain') {
    return `Domain not authorized for sign-in (${host}). Add it in Firebase Authentication settings.`;
  }
  if (code === 'auth/popup-blocked') {
    return 'Popup blocked — allow popups for this site and try again.';
  }
  if (code === 'auth/operation-not-supported-in-this-environment' || code === 'auth/web-storage-unsupported') {
    return 'This browser mode blocked Google sign-in. Open in Chrome or Safari and try again.';
  }
  if (code === 'auth/network-request-failed') {
    return 'Network error while contacting Google. Check your connection and try again.';
  }
  return code ? `Sign-in failed (${code}).` : 'Sign-in failed. Please try again.';
}

async function signInWithGoogle() {
  if (!auth || !googleProvider) {
    setStatus('error', 'Connect to the internet first to sign in.');
    return;
  }
  if (!navigator.onLine) {
    setStatus('error', 'You appear to be offline. Connect to sign in.');
    return;
  }
  try {
    setStatus('syncing', '');
    await signInWithPopup(auth, googleProvider);
    panelOpen = false;
    renderSyncUI();
  } catch (err) {
    const code = err && err.code ? String(err.code) : '';
    console.error('Google sign-in popup error:', code, err);
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
      setStatus('signed-out', '');
      return;
    }
    const shouldTryRedirect =
      code === 'auth/popup-blocked' ||
      code === 'auth/operation-not-supported-in-this-environment' ||
      code === 'auth/internal-error' ||
      code === 'auth/web-storage-unsupported';
    if (shouldTryRedirect) {
      try {
        await signInWithRedirect(auth, googleProvider);
        return;
      } catch (redirectErr) {
        console.error('Google sign-in redirect error:', redirectErr);
        setStatus('error', describeAuthError(redirectErr));
        return;
      }
    }
    setStatus('error', describeAuthError(err));
  }
}

async function handleSignOut() {
  stopSnapshot();
  if (pushTimer) {
    clearTimeout(pushTimer);
    pushTimer = null;
  }
  hasCompletedInitialSync = false;
  lastSyncedHash = '';
  try {
    if (auth) await signOut(auth);
  } catch {}
  panelOpen = false;
  setStatus('signed-out', '');
}

async function initSync() {
  if (initialized) return;
  initialized = true;

  const syncBtn = document.getElementById('syncBtn');
  const syncPanel = document.getElementById('syncPanel');
  if (syncBtn) {
    syncBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      panelOpen = !panelOpen;
      renderSyncUI();
    });
  }
  document.addEventListener('click', (e) => {
    if (!panelOpen) return;
    if (syncPanel && !syncPanel.contains(e.target) && syncBtn && !syncBtn.contains(e.target)) {
      panelOpen = false;
      renderSyncUI();
    }
  });
  window.addEventListener('online', () => {
    if (currentUser) {
      if (isDirty()) pushLocalToCloud(true);
      else setStatus('synced', '');
    }
  });
  window.addEventListener('offline', () => {
    if (currentUser) setStatus('offline', '');
  });

  renderSyncUI();

  try {
    const cfg = await fetch('./firebase-applet-config.json', { cache: 'no-cache' }).then((r) => r.json());
    const app = getApps().length ? getApp() : initializeApp(cfg);
    // CRITICAL: Always pass cfg.firestoreDatabaseId explicitly.
    try {
      db = initializeFirestore(
        app,
        {
          localCache: persistentLocalCache({
            tabManager: persistentMultipleTabManager()
          })
        },
        cfg.firestoreDatabaseId
      );
    } catch {
      // Fallback if already initialized in another frame/script context
      const { getFirestore } = await import('https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js');
      db = getFirestore(app, cfg.firestoreDatabaseId);
    }
    auth = getAuth(app);
    googleProvider = new GoogleAuthProvider();
    googleProvider.setCustomParameters({ prompt: 'select_account' });

    if (typeof window !== 'undefined') {
      testConnection();
    }

    // Complete mobile redirect sign-in if returning from Google OAuth.
    getRedirectResult(auth)
      .then((res) => {
        if (res && res.user) {
          panelOpen = false;
          renderSyncUI();
        }
      })
      .catch((err) => {
        const code = err && err.code ? String(err.code) : '';
        if (code && code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') {
          console.error('Redirect sign-in result error:', code, err);
          setStatus('error', describeAuthError(err));
        }
      });

    onAuthStateChanged(auth, (user) => {
      authReady = true;
      currentUser = user;
      if (user) {
        startUserSync(user);
      } else {
        stopSnapshot();
        hasCompletedInitialSync = false;
        if (syncStatus !== 'error' || !syncDetail) {
          setStatus('signed-out', '');
        }
      }
    });
  } catch (err) {
    console.warn('Cloud sync unavailable (offline mode active):', err);
    setStatus(navigator.onLine ? 'signed-out' : 'offline', '');
  }
}

window.__CA_SYNC__ = {
  schedulePush,
  syncNow: () => pushLocalToCloud(true),
  isSignedIn: () => Boolean(currentUser)
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSync);
} else {
  initSync();
}
