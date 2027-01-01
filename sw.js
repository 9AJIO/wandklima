// Service Worker: App zuerst aus dem Netz laden (immer aktuell), im Offline-Fall aus dem Cache
var CACHE = "wandklima-v4";
var ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { if (k !== CACHE) return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  // Wetter-APIs immer live, nie cachen
  if (e.request.url.indexOf("api.open-meteo.com") !== -1) return;
  if (e.request.url.indexOf("wttr.in") !== -1) return;
  // Network-First: online immer die aktuelle Version, offline der Cache
  e.respondWith(
    fetch(e.request, { cache: "no-store" }).then(function (resp) {
      var copy = resp.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      return resp;
    }).catch(function () {
      return caches.match(e.request).then(function (cached) {
        return cached || caches.match("./index.html");
      });
    })
  );
});