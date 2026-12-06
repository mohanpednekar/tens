// Cloudflare used to serve the game from /tens/. Retire that worker on its next
// update so it can no longer serve the old cached shell instead of the redirect.
// Do not clear storage or disturb the new root service-worker registration.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()))
self.addEventListener('activate', event => event.waitUntil(self.registration.unregister()))
