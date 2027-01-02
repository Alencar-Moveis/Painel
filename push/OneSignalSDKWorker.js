/* Guarda qual aviso foi tocado, para o painel destacar no sino mesmo quando já está aberto. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('notificationclick', function (e) {
  var n = e.notification, txt = '';
  try { txt = JSON.stringify(n.data || {}); } catch (x) { }
  var av = /[?&]av=([\w-]+)/.exec(txt), ir = /[?&]ir=([a-z]+)/.exec(txt);
  var url = '?' + (ir ? 'ir=' + ir[1] : '') + (av ? '&av=' + av[1] : '');
  var q = JSON.stringify({ url: url, titulo: n.title || '', corpo: n.body || '', ms: Date.now() });
  e.waitUntil(caches.open('al-clique').then(function (c) { return c.put('/al-clique', new Response(q)); }).then(function () {
    return self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  }).then(function (l) { l.forEach(function (w) { w.postMessage({ alClique: 1 }); }); }));
});
importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js');
