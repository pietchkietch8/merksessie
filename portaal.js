/* De presentatie is verhuisd. Dit adres stuurt elke bezoeker door naar dezelfde pagina op het nieuwe adres. */
(() => {
  'use strict';
  const nieuw = 'https://pascal-van-soest-vormgeving.github.io/tuinoverkappingen-van-hout/';
  function doel(adres) {
    const hier = new URL(adres);
    let rest = hier.pathname.replace(/^\/merksessie\/?/, '') + hier.search;
    // Een oude aanmelding verwees met ?naar= naar het blad dat iemand wilde openen.
    const naar = hier.searchParams.get('naar');
    if (naar && naar.startsWith('/merksessie/')) rest = naar.slice('/merksessie/'.length);
    let uit;
    try { uit = new URL(rest, nieuw); } catch { uit = new URL(nieuw); }
    if (!uit.href.startsWith(nieuw)) uit = new URL(nieuw);
    uit.hash = hier.hash;
    return uit.href;
  }
  if (typeof window === 'undefined') { self.verhuisDoel = doel; return; }
  // De oude verbinding op dit adres is niet meer nodig.
  navigator.serviceWorker?.getRegistrations().then(lijst => lijst.forEach(r => r.unregister())).catch(() => {});
  location.replace(doel(location.href));
})();
