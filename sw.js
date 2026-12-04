// S.peaking · service worker (fase 50)
// - index.html: prima la rete (versione sempre aggiornata), senza rete l'ultima copia salvata → la scheda si apre anche in palestra senza internet;
// - icone e manifest: copia salvata, aggiornata in background;
// - librerie Firebase (gstatic, indirizzo con il numero di versione): copia salvata.
// I dati (Firestore, Google) non passano dal service worker.
var VER='speaking-v50',LIB='speaking-lib';
var CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(VER).then(function(c){return Promise.all(CORE.map(function(u){return c.add(new Request(u,{cache:'reload'})).catch(function(){})}))}).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==VER&&n!==LIB&&n.indexOf('speaking-')===0}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}));
});
function isPage(req,url){return req.mode==='navigate'||(url.origin===self.location.origin&&/\/(index\.html)?$/.test(url.pathname)&&req.headers.get('accept')&&req.headers.get('accept').indexOf('text/html')>-1)}
self.addEventListener('fetch',function(e){var req=e.request;if(req.method!=='GET')return;var url=new URL(req.url);
  // pagina: rete con 4 s di attesa massima, poi la copia salvata
  if(url.origin===self.location.origin&&req.mode==='navigate'){
    e.respondWith(new Promise(function(res){var done=false,cached=null;
      var fall=function(){if(done)return;caches.match('index.html').then(function(r){return r||caches.match('./')}).then(function(r){if(!done&&r){done=true;res(r)}})};
      var t=setTimeout(fall,4000);
      fetch(req,{cache:'no-store'}).then(function(r){clearTimeout(t);if(r&&r.ok){var cp=r.clone();caches.open(VER).then(function(c){c.put('index.html',cp)})}if(!done){done=true;res(r)}})
       .catch(function(){clearTimeout(t);fall();setTimeout(function(){if(!done){done=true;res(new Response('<h1>Senza connessione</h1><p>Riapri S.peaking quando torna internet.</p>',{headers:{'Content-Type':'text/html;charset=utf-8'}}))}},1500)});
    }));return}
  // file statici dell'app
  if(url.origin===self.location.origin&&/\.(png|webmanifest)$/.test(url.pathname)){
    e.respondWith(caches.open(VER).then(function(c){return c.match(req).then(function(hit){var net=fetch(req).then(function(r){if(r&&r.ok)c.put(req,r.clone());return r}).catch(function(){return hit});return hit||net})}));return}
  // librerie Firebase con versione nell'indirizzo: non cambiano mai
  if(url.hostname==='www.gstatic.com'&&url.pathname.indexOf('/firebasejs/')===0){
    e.respondWith(caches.open(LIB).then(function(c){return c.match(req).then(function(hit){return hit||fetch(req).then(function(r){if(r&&(r.ok||r.type==='opaque'))c.put(req,r.clone());return r})})}));return}
});
