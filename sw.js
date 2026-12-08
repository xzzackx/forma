// Офлайн-режим «Формы», версия 7.
// Только сеть сначала, без интернета — сохранённая копия. Новый воркер НЕ перехватывает открытые страницы
// (нет skipWaiting/clients.claim), поэтому обновление никогда не перезагружает приложение само.
const CACHE = "forma-v7";
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icon-180.png", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {})); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const sameOrigin = new URL(req.url).origin === self.location.origin;
  e.respondWith(
    (sameOrigin ? fetch(req, {cache: "no-cache"}) : fetch(req)).then(res => {
      if (res && res.ok && sameOrigin) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {}); }
      return res;
    }).catch(() => caches.match(req, {ignoreSearch: true}).then(r => r || (req.mode === "navigate" ? caches.match("./index.html") : Response.error())))
  );
});
