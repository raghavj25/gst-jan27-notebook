const CACHE_NAME = 'ca-inter-notebook-v103';
const CORE_ASSETS = [
  './',
  './index.html',
  './blocks.js?v=79',
  './sync.js?v=4',
  './firebase-applet-config.json',
  './content/quizzes.js',
  './content/strategies.js?v=4',
  './content/accounts_triage.js',
  './manifest.json?v=4',
  './icon-192.png',
  './icon-512.png'
];
const CDN_ASSETS = [
  'https://cdn.tailwindcss.com/3.4.17'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(
        CORE_ASSETS.map((url) =>
          fetch(url, { cache: 'no-cache' }).then((res) => {
            if (res && res.ok && !res.redirected) return cache.put(url, res);
          })
        )
      );
      await Promise.allSettled(
        CDN_ASSETS.map((url) =>
          fetch(url, { mode: 'no-cors' }).then((res) => cache.put(url, res))
        )
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  const isSameOrigin = url.origin === self.location.origin;

  // Never intercept AI Studio auth token handshakes, reload probes, sw.js, or live Firebase Auth/Firestore API traffic.
  if (isSameOrigin && (url.searchParams.has('__aistudio_auth_token') || url.searchParams.has('chk') || url.pathname.endsWith('/sw.js'))) {
    return;
  }
  if (
    !isSameOrigin &&
    (
      url.hostname.endsWith('googleapis.com') ||
      url.hostname.endsWith('firebaseapp.com') ||
      url.hostname.endsWith('firebaseio.com') ||
      url.hostname === 'accounts.google.com'
    )
  ) {
    return;
  }

  const isNavigate = event.request.mode === 'navigate';
  const isDynamicAppFile = isSameOrigin && (
    isNavigate ||
    url.pathname === '/' ||
    url.pathname.endsWith('/index.html') ||
    url.pathname.endsWith('/blocks.js') ||
    url.pathname.endsWith('/sync.js') ||
    url.pathname.endsWith('/firebase-applet-config.json') ||
    url.pathname.endsWith('/manifest.json') ||
    url.pathname.includes('/content/')
  );

  // App shell, navigation, logic, and content: network-first with fast timeout on navigations
  // so Android standalone PWAs never hang on the white splash screen during slow wakes.
  if (isDynamicAppFile) {
    event.respondWith((async () => {
      const cachedExact = await caches.match(event.request, { ignoreSearch: isNavigate });
      const cachedShell = isNavigate
        ? (cachedExact || (await caches.match('./index.html', { ignoreSearch: true })) || (await caches.match('./', { ignoreSearch: true })))
        : cachedExact;

      // Only abort early if we actually have a cached fallback ready; otherwise wait for the network
      // so we never artificially return Response.error() on a slow wake or fresh load.
      const hasFallback = Boolean(cachedShell);
      const timeoutMs = isNavigate ? 3500 : 6000;
      const controller = hasFallback ? new AbortController() : null;
      const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
      try {
        const response = await fetch(
          event.request,
          controller ? { signal: controller.signal } : undefined
        );
        if (timer) clearTimeout(timer);
        if (response && response.ok && response.status === 200 && !response.redirected) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, clone.clone()).catch(() => {});
            if (isNavigate && (url.pathname === '/' || url.pathname.endsWith('/index.html'))) {
              cache.put('./index.html', clone).catch(() => {});
            }
          }).catch(() => {});
        }
        return response;
      } catch {
        if (timer) clearTimeout(timer);
        if (cachedShell) return cachedShell;
        return Response.error();
      }
    })());
    return;
  }

  // Static/CDN assets (including gstatic Firebase ESM): cache-first with safe background refresh.
  event.respondWith((async () => {
    const cached = await caches.match(event.request);
    const fetchPromise = fetch(event.request)
      .then((response) => {
        if (response && (response.status === 200 || response.type === 'opaque') && !response.redirected) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        }
        return response;
      })
      .catch(() => cached || Response.error());
    return cached || fetchPromise;
  })());
});
