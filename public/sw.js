// Só mostra a página "sem internet" quando uma navegação falha. Nada do bolão é guardado:
// saldo ou resultado antigo passaria por atual.
// Mudou o offline.html? Troque a versão para os aparelhos baixarem de novo.
const CACHE = "bolao-offline-v1";
const PAGINA = "/offline.html";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.add(new Request(PAGINA, { cache: "reload" }))),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const nomes = await caches.keys();
      await Promise.all(nomes.filter((nome) => nome !== CACHE).map((nome) => caches.delete(nome)));
      await self.registration.navigationPreload?.enable();
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.mode !== "navigate") return;

  event.respondWith(
    (async () => {
      try {
        return (await event.preloadResponse) ?? (await fetch(event.request));
      } catch {
        return (await caches.match(PAGINA)) ?? Response.error();
      }
    })(),
  );
});
