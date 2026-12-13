'use strict';
/* De presentatie is verhuisd. Deze versie vervangt de oude verbinding, stuurt open vensters door en ruimt zichzelf op. */
importScripts('./portaal.js');
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  await self.clients.claim();
  const vensters = await self.clients.matchAll({type: 'window'});
  await Promise.all(vensters.map(venster => venster.navigate(self.verhuisDoel(venster.url)).catch(() => {})));
  await self.registration.unregister();
})()));
