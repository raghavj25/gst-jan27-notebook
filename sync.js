import { initializeApp, getApps, getApp } from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInAnonymously,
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
let initPromise = null;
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
let connectingPin = false;
let switchingToGoogle = false;
let activeSyncKey = '';

// Active sync binding: 'pin' | 'google' | null
let activeMode = null;
let activePin = '';
let activeRoomId = '';
let pinVisible = false;
let pinDraft = '';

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
const STORE_PIN = 'ca_inter_sync_pin_v1';
const STORE_ROOM = 'ca_inter_sync_room_v1';
const PIN_SALT = 'ca-inter-jan27-sync-v1:';
const PIN_RE = /^[A-Z0-9]{6}$/;
const HEX64_RE = /^[a-f0-9]{64}$/;
const SYNC_DEBOUNCE_MS = 1200;

function isSyncableKey(key) {
  if (!key) return false;
  if (SYNC_KEYS.has(key)) return true;
  if (key.startsWith('ca_inter_hitlist_')) return true;
  if (key === 'ca_inter_dt_super30_hitlist_v2') return true;
  if (key.startsWith('ca_inter_quiz_draft_')) return true;
  return false;
}

// =========================================================================
// 6-Character PIN Helpers (Raw PIN is never sent to Firestore)
// =========================================================================
function normalizePin(raw) {
  return String(raw || '').trim().toUpperCase();
}

function isValidPin(pin) {
  return PIN_RE.test(pin);
}

function maskPin(pin) {
  if (!pin || pin.length !== 6) return '••••••';
  return '••••' + pin.slice(-2);
}

async function deriveSyncKey(pin) {
  if (typeof crypto === 'undefined' || !crypto.subtle) {
    throw new Error('Secure hashing is not supported in this browser.');
  }
  const bytes = new TextEncoder().encode(PIN_SALT + pin);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function loadSavedRoom() {
  try {
    const roomId = localStorage.getItem(STORE_ROOM) || '';
    const pin = normalizePin(localStorage.getItem(STORE_PIN) || '');
    if (HEX64_RE.test(roomId)) {
      return { roomId, pin: isValidPin(pin) ? pin : '' };
    }
  } catch {}
  return null;
}

function saveRoom(pin, roomId) {
  try {
    if (isValidPin(pin)) localStorage.setItem(STORE_PIN, pin);
    else localStorage.removeItem(STORE_PIN);
    localStorage.setItem(STORE_ROOM, roomId);
  } catch {}
}

function clearSavedRoom() {
  try {
    localStorage.removeItem(STORE_PIN);
    localStorage.removeItem(STORE_ROOM);
  } catch {}
}

function getActiveTarget() {
  if (!db) return null;
  if (activeMode === 'pin' && HEX64_RE.test(activeRoomId)) {
    return {
      mode: 'pin',
      roomId: activeRoomId,
      path: `syncRooms/${activeRoomId}`,
      ref: doc(db, 'syncRooms', activeRoomId),
      bootKey: `room_${activeRoomId}`
    };
  }
  if (activeMode === 'google' && currentUser && !currentUser.isAnonymous) {
    return {
      mode: 'google',
      user: currentUser,
      path: `users/${currentUser.uid}/syncState/main`,
      ref: doc(db, 'users', currentUser.uid, 'syncState', 'main'),
      bootKey: currentUser.uid
    };
  }
  return null;
}

function isConnected() {
  return Boolean(activeMode === 'pin' && HEX64_RE.test(activeRoomId)) ||
    Boolean(activeMode === 'google' && currentUser && !currentUser.isAnonymous);
}

// =========================================================================
// Error Handling & Local Helpers
// =========================================================================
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

function isBootstrapped(bootKey) {
  try {
    return localStorage.getItem(STORE_BOOTSTRAP_PREFIX + bootKey) === '1';
  } catch {
    return false;
  }
}

function setBootstrapped(bootKey) {
  try {
    localStorage.setItem(STORE_BOOTSTRAP_PREFIX + bootKey, '1');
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

// Firestore forbids direct nested arrays (e.g. table.rows = [['a', 'b'], ...]).
// Wrap any inner array inside a map marker on write and unwrap transparently on read.
function encodeFirestoreValue(val, inArray = false) {
  if (val === undefined) return null;
  if (val === null || typeof val !== 'object') return val;
  if (Array.isArray(val)) {
    const mapped = val.map((item) => encodeFirestoreValue(item, true));
    return inArray ? { __fsNestedArr: true, items: mapped } : mapped;
  }
  const out = {};
  for (const k of Object.keys(val)) {
    if (val[k] !== undefined) out[k] = encodeFirestoreValue(val[k], false);
  }
  return out;
}

function decodeFirestoreValue(val) {
  if (val === null || typeof val !== 'object') return val;
  if (Array.isArray(val)) return val.map(decodeFirestoreValue);
  if (
    val.__fsNestedArr === true &&
    Array.isArray(val.items) &&
    Object.keys(val).length === 2
  ) {
    return val.items.map(decodeFirestoreValue);
  }
  const out = {};
  for (const k of Object.keys(val)) {
    out[k] = decodeFirestoreValue(val[k]);
  }
  return out;
}

function normalizeRemoteSnapshot(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  return {
    completed: sanitizeBoolMap(src.completed, 500),
    starred: sanitizeBoolMap(src.starred, 500),
    checks: sanitizeBoolMap(src.checks, 2000),
    quizScores: sanitizeMap(decodeFirestoreValue(src.quizScores || {}), 100),
    hitlist: sanitizeHitlistMap(src.hitlist),
    quizDrafts: sanitizeMap(decodeFirestoreValue(src.quizDrafts || {}), 50),
    strategyEdits: sanitizeMap(decodeFirestoreValue(src.strategyEdits || {}), 50),
    viewMode: src.viewMode === 'short' ? 'short' : 'full',
    theme: src.theme === 'dark' ? 'dark' : 'light',
    clientUpdatedAt: src.clientUpdatedAt || 0
  };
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

  const connected = isConnected();
  const dotColor =
    syncStatus === 'synced' ? 'bg-emerald-500' :
    syncStatus === 'syncing' ? 'bg-indigo-500 animate-pulse' :
    syncStatus === 'offline' ? 'bg-amber-500' :
    syncStatus === 'error' ? 'bg-rose-500' :
    'bg-slate-400';

  const label =
    connected
      ? (syncStatus === 'syncing' ? 'Syncing' : syncStatus === 'offline' ? 'Offline' : syncStatus === 'error' ? 'Sync' : 'Synced')
      : 'Sync';

  btn.setAttribute('aria-label', connected ? `Cloud sync: ${label}` : 'Enter a 6-character PIN to sync across devices');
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

  if (!connected) {
    const busy = connectingPin || syncStatus === 'syncing';
    panel.innerHTML = `
      <form id="syncPinForm" class="space-y-3" novalidate>
        <div>
          <div class="text-xs font-extrabold text-slate-900 dark:text-white">Cross-Device Sync</div>
          <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
            Enter the same 6-character PIN on your phone and laptop to sync ticks, stars, quiz scores, and edits. Still works offline.
          </p>
        </div>
        <div>
          <label for="syncPinInput" class="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">6-character PIN</label>
          <input
            id="syncPinInput"
            type="text"
            value="${escapeText(pinDraft)}"
            maxlength="6"
            inputmode="text"
            autocomplete="off"
            autocapitalize="characters"
            spellcheck="false"
            enterkeyhint="done"
            placeholder="K9X4M2"
            class="w-full px-3 py-2 rounded-xl border border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800 text-center font-mono text-sm font-extrabold tracking-[0.35em] text-slate-900 dark:text-white placeholder:text-slate-400 placeholder:font-medium placeholder:tracking-[0.25em] focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
        ${syncDetail ? `<p class="text-[11px] font-semibold text-rose-600 dark:text-rose-400 leading-snug">${escapeText(syncDetail)}</p>` : ''}
        <button id="syncConnectBtn" type="submit" ${busy ? 'disabled' : ''} class="w-full py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-xs font-bold transition">
          ${busy ? 'Connecting…' : 'Connect & Sync'}
        </button>
        <div class="pt-1 border-t border-stone-200 dark:border-slate-800 text-center space-y-1.5">
          <button id="syncGoogleFallbackBtn" type="button" class="text-[11px] font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition">
            Or sign in with Google
          </button>
          <p class="text-[10px] text-slate-400 dark:text-slate-500 leading-snug">
            Only a SHA-256 hash is stored in the cloud — never your raw PIN.
          </p>
        </div>
      </form>
    `;

    const pinInput = document.getElementById('syncPinInput');
    if (pinInput) {
      pinInput.addEventListener('input', () => {
        const cleaned = pinInput.value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 6);
        if (pinInput.value !== cleaned) pinInput.value = cleaned;
        pinDraft = cleaned;
      });
    }
    const form = document.getElementById('syncPinForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const raw = pinInput ? pinInput.value : pinDraft;
        connectWithPin(raw);
      });
    }
    const googleBtn = document.getElementById('syncGoogleFallbackBtn');
    if (googleBtn) {
      googleBtn.addEventListener('click', () => signInWithGoogle());
    }
    return;
  }

  const statusText =
    syncStatus === 'syncing' ? 'Syncing changes…' :
    syncStatus === 'offline' ? 'Offline — changes saved on device & will sync when online' :
    syncStatus === 'error' ? (syncDetail || 'Could not sync right now') :
    'All changes synced across devices';

  const statusColorClass =
    syncStatus === 'synced' ? 'text-emerald-700 dark:text-emerald-300' :
    syncStatus === 'offline' ? 'text-amber-700 dark:text-amber-300' :
    syncStatus === 'error' ? 'text-rose-600 dark:text-rose-400' :
    'text-indigo-700 dark:text-indigo-300';

  if (activeMode === 'pin') {
    const shownPin = activePin ? (pinVisible ? activePin : maskPin(activePin)) : 'Active';
    panel.innerHTML = `
      <div class="space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <div class="min-w-0">
            <div class="text-xs font-extrabold text-slate-900 dark:text-white">Synced via PIN</div>
            <div class="text-xs font-mono font-bold tracking-[0.2em] text-slate-600 dark:text-slate-300 mt-0.5">${escapeText(shownPin)}</div>
          </div>
          ${activePin ? `<button id="syncTogglePinBtn" type="button" class="shrink-0 px-2 py-1 rounded-lg border border-stone-200 dark:border-slate-700 text-[10px] font-bold text-slate-600 dark:text-slate-300 hover:border-indigo-400 transition">${pinVisible ? 'Hide' : 'Show'}</button>` : ''}
        </div>
        <div class="flex items-center gap-2 text-[11px] font-semibold ${statusColorClass}">
          <span class="w-2 h-2 rounded-full shrink-0 ${dotColor}"></span>
          <span class="leading-snug">${escapeText(statusText)}</span>
        </div>
        <div class="flex items-center gap-2 pt-1">
          <button id="syncNowBtn" type="button" class="flex-1 py-1.5 px-2.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800 hover:border-indigo-400 text-xs font-bold text-slate-800 dark:text-slate-100 transition">Sync now</button>
          <button id="syncDisconnectBtn" type="button" class="py-1.5 px-2.5 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 hover:bg-rose-100 dark:hover:bg-rose-950/50 text-xs font-bold text-rose-700 dark:text-rose-300 transition">Disconnect</button>
        </div>
      </div>
    `;

    const togglePinBtn = document.getElementById('syncTogglePinBtn');
    if (togglePinBtn) {
      togglePinBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        pinVisible = !pinVisible;
        renderSyncUI();
      });
    }
    const syncNowBtn = document.getElementById('syncNowBtn');
    if (syncNowBtn) {
      syncNowBtn.addEventListener('click', () => handleSyncNow());
    }
    const disconnectBtn = document.getElementById('syncDisconnectBtn');
    if (disconnectBtn) {
      disconnectBtn.addEventListener('click', () => handleSignOut());
    }
    return;
  }

  // Google account fallback connected view
  panel.innerHTML = `
    <div class="space-y-2.5">
      <div class="min-w-0">
        <div class="text-xs font-extrabold text-slate-900 dark:text-white truncate">${escapeText((currentUser && currentUser.displayName) || 'Google Account')}</div>
        <div class="text-[11px] text-slate-500 dark:text-slate-400 truncate">${escapeText((currentUser && currentUser.email) || '')}</div>
      </div>
      <div class="flex items-center gap-2 text-[11px] font-semibold ${statusColorClass}">
        <span class="w-2 h-2 rounded-full shrink-0 ${dotColor}"></span>
        <span class="leading-snug">${escapeText(statusText)}</span>
      </div>
      <div class="flex items-center gap-2 pt-1">
        <button id="syncNowBtn" type="button" class="flex-1 py-1.5 px-2.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800 hover:border-indigo-400 text-xs font-bold text-slate-800 dark:text-slate-100 transition">Sync now</button>
        <button id="syncSignOutBtn" type="button" class="py-1.5 px-2.5 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 hover:bg-rose-100 dark:hover:bg-rose-950/50 text-xs font-bold text-rose-700 dark:text-rose-300 transition">Sign out</button>
      </div>
      <div class="pt-1 border-t border-stone-200 dark:border-slate-800 text-center">
        <button id="syncSwitchToPinBtn" type="button" class="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline transition">
          Switch to 6-character PIN
        </button>
      </div>
    </div>
  `;

  const syncNowBtn = document.getElementById('syncNowBtn');
  if (syncNowBtn) {
    syncNowBtn.addEventListener('click', () => handleSyncNow());
  }
  const signOutBtn = document.getElementById('syncSignOutBtn');
  if (signOutBtn) {
    signOutBtn.addEventListener('click', () => handleSignOut());
  }
  const switchToPinBtn = document.getElementById('syncSwitchToPinBtn');
  if (switchToPinBtn) {
    switchToPinBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      handleSignOut({ keepOpen: true });
    });
  }
}

function setStatus(status, detail) {
  syncStatus = status;
  syncDetail = detail || '';
  renderSyncUI();
}

async function handleSyncNow() {
  if (!navigator.onLine) {
    setStatus('offline', '');
    return;
  }
  if (activeMode === 'pin' && (!auth || !auth.currentUser)) {
    await ensureAnonymousAndStart();
    return;
  }
  pushLocalToCloud(true);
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
  const target = getActiveTarget();
  if (!target || !currentUser || !db || !authReady) return;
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
  const clientUpdatedAt = Math.floor(Date.now());
  lastLocalClientTs = clientUpdatedAt;

  try {
    if (target.mode === 'google') {
      await ensureUserAnchor(target.user);
    }
    const encodedSnap = encodeFirestoreValue(snap, false);
    const existing = await getDoc(target.ref);
    if (!existing.exists()) {
      const payload = target.mode === 'pin'
        ? {
            syncKey: target.roomId,
            ownerId: currentUser.uid,
            ...encodedSnap,
            clientUpdatedAt,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
          }
        : {
            ownerId: currentUser.uid,
            ...encodedSnap,
            clientUpdatedAt,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
          };
      await setDoc(target.ref, payload);
    } else {
      await updateDoc(target.ref, {
        ...encodedSnap,
        clientUpdatedAt,
        updatedAt: serverTimestamp()
      });
    }
    lastSyncedHash = hash;
    setDirty(false);
    setBootstrapped(target.bootKey);
    setStatus('synced', '');
  } catch (error) {
    if (!navigator.onLine) {
      setDirty(true);
      setStatus('offline', '');
    } else {
      setDirty(true);
      setStatus('error', 'Sync failed — will retry when back online');
      try {
        handleFirestoreError(error, OperationType.WRITE, target.path);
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
  const target = getActiveTarget();
  if (!target || !currentUser || !db || !authReady) return;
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

async function startActiveSync() {
  const target = getActiveTarget();
  if (!target || !currentUser) return;
  const key = `${target.mode}:${target.path}:${currentUser.uid}`;
  if (activeSyncKey === key && unsubSnapshot) return;

  stopSnapshot();
  hasCompletedInitialSync = false;
  activeSyncKey = key;

  setStatus(navigator.onLine ? 'syncing' : 'offline', '');

  try {
    if (target.mode === 'google') {
      await ensureUserAnchor(target.user);
    }
    const remoteSnap = await getDoc(target.ref);
    const local = readLocalSnapshot();
    const firstForDevice = !isBootstrapped(target.bootKey);

    if (!remoteSnap.exists()) {
      await pushLocalToCloud(true);
    } else {
      const remoteData = normalizeRemoteSnapshot(remoteSnap.data());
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
        setBootstrapped(target.bootKey);
        setStatus(navigator.onLine ? 'synced' : 'offline', '');
      }
    }
    hasCompletedInitialSync = true;
  } catch (error) {
    activeSyncKey = '';
    if (!navigator.onLine) {
      setStatus('offline', '');
    } else {
      setStatus('error', 'Initial sync failed — using local copy');
      try {
        handleFirestoreError(error, OperationType.GET, target.path);
      } catch {}
    }
  }

  // Subscribe to live single-doc updates from other devices (never write inside onSnapshot).
  unsubSnapshot = onSnapshot(
    target.ref,
    (snapshot) => {
      if (!hasCompletedInitialSync || !snapshot.exists()) return;
      if (snapshot.metadata.hasPendingWrites) return;
      const raw = snapshot.data();
      if (raw.clientUpdatedAt && raw.clientUpdatedAt === lastLocalClientTs) return;
      if (isDirty()) return; // Protect unsent offline local changes until pushed.
      const data = normalizeRemoteSnapshot(raw);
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
          handleFirestoreError(error, OperationType.GET, target.path);
        } catch {}
      }
    }
  );
}

// =========================================================================
// Auth Flows (6-Char PIN via Anonymous Auth + Optional Google Fallback)
// =========================================================================
function describeAuthError(err) {
  const code = err && err.code ? String(err.code) : '';
  const host = (typeof location !== 'undefined' && location.hostname) ? location.hostname : 'this domain';
  if (code === 'auth/operation-not-allowed' || code === 'auth/admin-restricted-operation') {
    return 'Enable Anonymous sign-in in Firebase Console (Authentication → Sign-in method → Anonymous) and try again.';
  }
  if (code === 'auth/unauthorized-domain') {
    return `Domain not authorized for sign-in (${host}). Add it in Firebase Authentication settings.`;
  }
  if (code === 'auth/popup-blocked') {
    return 'Popup blocked — allow popups for this site and try again.';
  }
  if (code === 'auth/operation-not-supported-in-this-environment' || code === 'auth/web-storage-unsupported') {
    return 'This browser mode blocked sign-in. Open in Chrome or Safari and try again.';
  }
  if (code === 'auth/network-request-failed') {
    return 'Network error while connecting. Check your internet and try again.';
  }
  return code ? `Connection failed (${code}).` : 'Could not connect. Please try again.';
}

async function ensureAnonymousAndStart() {
  if (!auth || activeMode !== 'pin' || !HEX64_RE.test(activeRoomId)) return;
  if (!navigator.onLine) {
    setStatus('offline', '');
    return;
  }
  try {
    setStatus('syncing', '');
    if (!auth.currentUser) {
      connectingPin = true;
      const cred = await signInAnonymously(auth);
      currentUser = cred.user;
      authReady = true;
      connectingPin = false;
    }
    await startActiveSync();
  } catch (err) {
    connectingPin = false;
    console.error('Anonymous sign-in error:', err);
    setStatus('error', describeAuthError(err));
  }
}

async function connectWithPin(rawPin) {
  const pin = normalizePin(rawPin);
  pinDraft = pin;
  if (!isValidPin(pin)) {
    setStatus('error', 'Enter exactly 6 letters or numbers (e.g. K9X4M2).');
    return;
  }
  if (!navigator.onLine) {
    setStatus('error', 'Connect to the internet once to link this PIN.');
    return;
  }

  connectingPin = true;
  setStatus('syncing', '');

  try {
    if (initPromise) await initPromise;
    if (!auth || !db) {
      throw new Error('Cloud sync is unavailable right now.');
    }

    const roomId = await deriveSyncKey(pin);
    if (!auth.currentUser) {
      const cred = await signInAnonymously(auth);
      currentUser = cred.user;
      authReady = true;
    }

    activeMode = 'pin';
    activePin = pin;
    activeRoomId = roomId;
    activeSyncKey = '';
    lastSyncedHash = '';
    pinVisible = false;
    pinDraft = '';
    saveRoom(pin, roomId);

    connectingPin = false;
    panelOpen = false;
    await startActiveSync();
  } catch (err) {
    connectingPin = false;
    console.error('PIN connect error:', err);
    setStatus('error', err && err.code ? describeAuthError(err) : (err && err.message ? err.message : 'Could not connect. Please try again.'));
  }
}

async function signInWithGoogle() {
  if (initPromise) await initPromise;
  if (!auth || !googleProvider) {
    setStatus('error', 'Connect to the internet first to sign in.');
    return;
  }
  if (!navigator.onLine) {
    setStatus('error', 'You appear to be offline. Connect to sign in.');
    return;
  }
  try {
    switchingToGoogle = true;
    setStatus('syncing', '');
    const cred = await signInWithPopup(auth, googleProvider);
    currentUser = cred.user;
    authReady = true;
    clearSavedRoom();
    activePin = '';
    activeRoomId = '';
    activeMode = 'google';
    activeSyncKey = '';
    lastSyncedHash = '';
    switchingToGoogle = false;
    panelOpen = false;
    await startActiveSync();
  } catch (err) {
    switchingToGoogle = false;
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
        clearSavedRoom();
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

async function handleSignOut(opts) {
  const keepOpen = Boolean(opts && opts.keepOpen);
  stopSnapshot();
  if (pushTimer) {
    clearTimeout(pushTimer);
    pushTimer = null;
  }
  hasCompletedInitialSync = false;
  lastSyncedHash = '';
  activeSyncKey = '';
  activeMode = null;
  activePin = '';
  activeRoomId = '';
  pinVisible = false;
  pinDraft = '';
  clearSavedRoom();
  try {
    if (auth && auth.currentUser) await signOut(auth);
  } catch {}
  panelOpen = keepOpen;
  setStatus('signed-out', '');
  if (keepOpen) {
    const input = document.getElementById('syncPinInput');
    if (input) input.focus();
  }
}

async function bootstrapFirebase() {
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

  // Complete mobile redirect sign-in if returning from Google OAuth fallback.
  getRedirectResult(auth)
    .then((res) => {
      if (res && res.user && !res.user.isAnonymous) {
        clearSavedRoom();
        activePin = '';
        activeRoomId = '';
        activeMode = 'google';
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
    if (connectingPin || switchingToGoogle) return;

    const saved = loadSavedRoom();
    if (user) {
      if (saved) {
        activeMode = 'pin';
        activePin = saved.pin;
        activeRoomId = saved.roomId;
        startActiveSync();
      } else if (!user.isAnonymous) {
        activeMode = 'google';
        startActiveSync();
      } else {
        stopSnapshot();
        hasCompletedInitialSync = false;
        activeSyncKey = '';
        activeMode = null;
        if (syncStatus !== 'error' || !syncDetail) {
          setStatus('signed-out', '');
        }
      }
    } else if (saved) {
      activeMode = 'pin';
      activePin = saved.pin;
      activeRoomId = saved.roomId;
      if (navigator.onLine) {
        ensureAnonymousAndStart();
      } else {
        setStatus('offline', '');
      }
    } else {
      stopSnapshot();
      hasCompletedInitialSync = false;
      activeSyncKey = '';
      activeMode = null;
      if (syncStatus !== 'error' || !syncDetail) {
        setStatus('signed-out', '');
      }
    }
  });
}

async function initSync() {
  if (initialized) return;
  initialized = true;

  // Restore saved PIN state immediately so offline launches never flash "Sign in".
  const saved = loadSavedRoom();
  if (saved) {
    activeMode = 'pin';
    activePin = saved.pin;
    activeRoomId = saved.roomId;
    syncStatus = navigator.onLine ? 'syncing' : 'offline';
  }

  const syncBtn = document.getElementById('syncBtn');
  const syncPanel = document.getElementById('syncPanel');
  if (syncBtn) {
    syncBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      panelOpen = !panelOpen;
      renderSyncUI();
      if (panelOpen && !isConnected()) {
        const input = document.getElementById('syncPinInput');
        if (input) input.focus();
      }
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
    if (activeMode === 'pin') {
      if (!auth || !auth.currentUser) {
        ensureAnonymousAndStart();
      } else if (isDirty()) {
        pushLocalToCloud(true);
      } else {
        setStatus('synced', '');
      }
    } else if (activeMode === 'google' && currentUser) {
      if (isDirty()) pushLocalToCloud(true);
      else setStatus('synced', '');
    }
  });
  window.addEventListener('offline', () => {
    if (isConnected()) setStatus('offline', '');
  });

  renderSyncUI();

  initPromise = bootstrapFirebase().catch((err) => {
    console.warn('Cloud sync unavailable (offline mode active):', err);
    setStatus(isConnected() ? 'offline' : (navigator.onLine ? 'signed-out' : 'offline'), '');
  });
}

window.__CA_SYNC__ = {
  schedulePush,
  syncNow: () => handleSyncNow(),
  isSignedIn: () => isConnected()
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSync);
} else {
  initSync();
}
