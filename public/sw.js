const VERSION = 'v1'
const SHELL_CACHE = `temanbaca-shell-${VERSION}`
const ASSET_CACHE = `temanbaca-assets-${VERSION}`

const SHELL_URLS = ['/', '/app', '/manifest.json', '/icons/icon-192.png', '/icons/icon-512.png', '/apple-icon.png']
const PASSAGE_IMAGE_URLS = Array.from({ length: 9 }, (_, index) => `/illustrations/p0${index + 1}.png`)
const CACHED_PATH_PREFIXES = ['/_next/static/', '/audio/']
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com']

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const shell = await caches.open(SHELL_CACHE)
      await shell.addAll(SHELL_URLS)
      const assets = await caches.open(ASSET_CACHE)
      await assets.addAll(PASSAGE_IMAGE_URLS)
      await self.skipWaiting()
    })(),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      const current = [SHELL_CACHE, ASSET_CACHE]
      await Promise.all(
        keys.filter((key) => key.startsWith('temanbaca-') && !current.includes(key)).map((key) => caches.delete(key)),
      )
      await self.clients.claim()
    })(),
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return

  const url = new URL(request.url)
  const isSameOrigin = url.origin === self.location.origin

  if (request.mode === 'navigate' && isSameOrigin) {
    event.respondWith(networkFirstPage(request))
    return
  }

  const isAppAsset =
    isSameOrigin && (SHELL_URLS.includes(url.pathname) || CACHED_PATH_PREFIXES.some((prefix) => url.pathname.startsWith(prefix)))
  const isFont = FONT_HOSTS.includes(url.hostname)

  if (isAppAsset || isFont) event.respondWith(cacheFirst(request))
})

/** Each page is cached under its own URL; when offline, an unknown page falls back to the app shell. */
async function networkFirstPage(request) {
  const shell = await caches.open(SHELL_CACHE)
  try {
    const response = await fetch(request)
    if (response.ok) shell.put(request, response.clone())
    return response
  } catch {
    return (await shell.match(request)) ?? (await shell.match('/app')) ?? Response.error()
  }
}

async function cacheFirst(request) {
  const cached = await caches.match(request)
  if (cached) return cached

  const response = await fetch(request)
  if (response.status === 200 || response.type === 'opaque') {
    const assets = await caches.open(ASSET_CACHE)
    assets.put(request, response.clone()).catch(() => {})
  }
  return response
}
