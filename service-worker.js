const CACHE_NAME = "saude-cache-v1";
const FILES = [
    "/",
    "/bot.html",
    "/manifest.json",
    "/icone.png",
    "/service-worker.js"
];

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(FILES))
    );
    console.log("SW instalado");
});

self.addEventListener("activate", () => {
    console.log("SW ativo");
});

self.addEventListener("fetch", (event) => {
    event.respondWith(
        caches.match(event.request).then(resp => {
            return resp || fetch(event.request);
        })
    );
});
