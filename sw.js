// Service worker: keeps a copy of the app for offline use.
// It always tries the internet first, so updates appear right away.
const CACHE = "growstep-v1";
const HOSTS = [self.location.origin, "https://www.gstatic.com"]; // our files and the pinned Firebase libraries

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(names.filter((name) => name !== CACHE).map((name) => caches.delete(name))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (!HOSTS.includes(url.origin)) return; // never touch Firestore, Auth or other requests

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(() =>
        caches.match(request).then((found) => found || (request.mode === "navigate" ? caches.match("./") : undefined))
      )
  );
});
