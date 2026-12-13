// Remplace l'ancien service worker des rappels web : celui-ci se retire tout seul.
// À laisser en ligne : si le fichier manque (404), le navigateur garde l'ancien.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    // Remplace la page d'accueil gardée par le navigateur : la prochaine ouverture est à jour.
    await fetch(self.registration.scope, { cache: 'reload' }).catch(() => {});
    await self.registration.unregister();
  })());
});
