const CACHE_NAME = "sunlight-school-v2";
const urlsToCache = [
  "/",
  "/index.html",
  "/style.css",
  "/app.js",
  "/ggh.jpeg",
  "/admin.html",
  "/admin.js",
  "/attendance.html",
  "/attendance.js",
  "/student.html",
  "/student.js",
  "/teacher.html",
  "/teacher.js"
];
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(urlsToCache);

    })

  );

});

// Fetch (offline support)

self.addEventListener("fetch", event => {

  event.respondWith(

    caches.match(event.request).then(response => {

      return response || fetch(event.request);

    })

  );

});