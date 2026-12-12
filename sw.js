/* Offline shell for the app.
   - install: cache the shell piece by piece, so one failure cannot empty the cache
   - activate: keep the previous cache as a backup and only drop older ones
   - navigate: network first, then ANY cached copy of the shell, then a readable
     offline page (never a blank screen) */
const BUILD = '20261212-86'
const CACHE = `mahmoud-samy-${BUILD}`
// Caches left on this origin by an earlier, unrelated app. They are removed once
// so a stale copy of the old shell can never answer a request here.
const LEGACY_CACHES = ['nur-v547']
const ASSETS = [
  './',
  './index.html',
  './app.css?v=20261212-86',
  './app.1.js?v=20261212-86',
  './app.2.js?v=20261212-86',
  './app.3.js?v=20261212-86',
  './app.4.js?v=20261212-86',
  './app.5.js?v=20261212-86',
  './app.6.js?v=20261212-86',
  './app.7.js?v=20261212-86',
  './manifest.webmanifest',
  './icons/daftari-192.png',
  './icons/daftari-512.png',
  './icons/daftari-favicon-32.png',
]

const OFFLINE_PAGE = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>دفتری</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;background:#faf8f2;color:#2b2419;text-align:center;padding:24px}
div{max-width:22rem}p{line-height:1.8;color:#6b6255}button{margin-top:16px;padding:12px 22px;border-radius:12px;border:0;background:#aa813c;color:#fff;font-size:16px;font-weight:600}</style>
</head><body><div><h1 style="font-size:20px">دفتری</h1>
<p>التطبيق لم يستطع التحميل الآن. تأكد من الاتصال بالإنترنت ثم أعد المحاولة.</p>
<button onclick="location.reload()">إعادة المحاولة</button></div></body></html>`

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then(async (cache) => {
      for (const asset of ASSETS) {
        try {
          const response = await fetch(new Request(asset, { cache: 'reload' }))
          if (response && response.ok) await cache.put(asset, response.clone())
        } catch {
          /* keep going: one missing file must not block the install */
        }
      }
    }),
  )
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      const mine = keys.filter((key) => key.startsWith('mahmoud-samy-'))
      const previous = mine.filter((key) => key !== CACHE).sort().slice(-1)
      const stale = mine.filter((key) => key !== CACHE && !previous.includes(key))
      const foreign = keys.filter((key) => !key.startsWith('mahmoud-samy-') && LEGACY_CACHES.includes(key))
      await Promise.all([...stale, ...foreign].map((key) => caches.delete(key)))
      await self.clients.claim()
    })(),
  )
})

const putInCache = (request, response) => {
  const copy = response.clone()
  caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => undefined)
}

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== location.origin) return

  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          // Never let a slow network hold the splash screen: fall back after 4s.
          const response = await Promise.race([
            fetch(request),
            new Promise((resolve) => setTimeout(() => resolve(null), 4000)),
          ])
          if (response && response.ok) {
            putInCache('./index.html', response)
            return response
          }
        } catch {
          /* offline: fall through to the cache */
        }
        const cached = (await caches.match('./index.html', { cacheName: CACHE })) || (await caches.match('./index.html')) || (await caches.match('./', { cacheName: CACHE })) || (await caches.match('./'))
        if (cached) return cached
        return new Response(OFFLINE_PAGE, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })
      })(),
    )
    return
  }

  event.respondWith(
    caches.match(request, { cacheName: CACHE }).then((cached) => {
      if (cached) {
        fetch(request)
          .then((response) => {
            if (response && response.ok) putInCache(request, response)
          })
          .catch(() => undefined)
        return cached
      }
      return fetch(request)
        .then((response) => {
          if (response && response.ok) putInCache(request, response)
          return response
        })
        .catch(() => caches.match('./index.html', { cacheName: CACHE }))
    }),
  )
})
