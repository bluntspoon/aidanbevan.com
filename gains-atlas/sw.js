/* Retired copy: clear the cache and unregister so a phone that installed from
   aidanbevan.com/gains-atlas/ moves to gainsatlas.aidanbevan.com. */
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (event) {
  event.waitUntil((async function () {
    var keys = await caches.keys();
    await Promise.all(keys.map(function (k) { return caches.delete(k); }));
    await self.registration.unregister();
    var clients = await self.clients.matchAll({ type: "window" });
    for (var i = 0; i < clients.length; i++) {
      try { await clients[i].navigate("https://gainsatlas.aidanbevan.com/"); } catch (e) {}
    }
  })());
});
