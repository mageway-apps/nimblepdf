// Replaces the web version's service worker at its old address, so that installed copies stop
// showing the stored app and find the new address the next time they are opened.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) =>
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
      .then(() => self.registration.unregister()),
  ),
);
