/* Offline cache: the app shell loads once, then works with no network.
   Navigation (the page itself) is network-first so updates reach installed
   copies; the static pieces are cache-first with a background refresh. */
const CACHE = 'mahmoud-samy-v2'
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './favicon.png']

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).catch(() => undefined))
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))),
  )
  self.clients.claim()
})

const refresh = (request) =>
  fetch(request)
    .then((response) => {
      const copy = response.clone()
      caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => undefined)
      return response
    })
    .catch(() => undefined)

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== location.origin) return

  // The page itself: fresh when online, cached when offline.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone()
          caches.open(CACHE).then((cache) => cache.put('./index.html', copy)).catch(() => undefined)
          return response
        })
        .catch(() => caches.match('./index.html').then((cached) => cached || caches.match('./'))),
    )
    return
  }

  // Everything else: cached copy now, refreshed in the background.
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) {
        refresh(request)
        return cached
      }
      return fetch(request)
        .then((response) => {
          const copy = response.clone()
          caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => undefined)
          return response
        })
        .catch(() => caches.match('./index.html'))
    }),
  )
})
