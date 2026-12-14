// S.peaking · service worker (fase 50, aggiornato in fase 73)
// - index.html: prima la rete (versione sempre aggiornata); se la rete è lenta (oltre 4 s) apre l'ultima copia salvata
//   e, appena arriva la versione nuova, lo dice alla pagina («Nuova versione disponibile · Aggiorna»): niente versioni vecchie in silenzio;
// - senza rete: l'ultima copia salvata, così l'app si apre anche in palestra;
// - icone, manifest e schermate: copia salvata, aggiornata in background;
// - librerie Firebase (gstatic, indirizzo con il numero di versione): copia salvata.
// Non passano dal service worker e non vengono mai salvati: dati degli atleti, Firestore, login (Google), link degli atleti.
var VER='speaking-v73',LIB='speaking-lib';
var CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(VER).then(function(c){return Promise.all(CORE.map(function(u){return c.add(new Request(u,{cache:'reload'})).catch(function(){})}))}).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==VER&&n!==LIB&&n.indexOf('speaking-')===0}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}));
});
function tag(r){return r?(r.headers.get('etag')||r.headers.get('last-modified')||''):''}
function tellNew(){self.clients.matchAll({type:'window'}).then(function(L){L.forEach(function(c){c.postMessage({t:'spk-new'})})})}
var OFF='<!DOCTYPE html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>S.peaking · senza connessione</title>'+
  '<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#1a1a1f;color:#fff;font:16px/1.5 system-ui,sans-serif;padding:24px;box-sizing:border-box}div{max-width:420px}b{color:#B794F6}button{margin-top:16px;min-height:48px;padding:0 22px;border-radius:12px;border:0;background:#4B0082;color:#fff;font:inherit;font-weight:700}</style></head>'+
  '<body><div><h1>Senza connessione</h1><p>S.peaking non è ancora salvata su questo telefono, quindi la prima apertura richiede internet.</p><p>Dopo la prima apertura l’app si apre anche offline con i <b>dati salvati sul dispositivo</b>; le modifiche partono verso il cloud quando torna la rete.</p><button onclick="location.reload()">Riprova</button></div></body></html>';
self.addEventListener('fetch',function(e){var req=e.request;if(req.method!=='GET')return;var url=new URL(req.url);
  // pagina: rete con 4 s di attesa massima, poi la copia salvata (e avviso quando arriva la versione nuova)
  if(url.origin===self.location.origin&&req.mode==='navigate'){
    e.respondWith(new Promise(function(res){var done=false,usedOld=null;
      var fall=function(){if(done)return;caches.match('index.html').then(function(r){return r||caches.match('./')}).then(function(r){if(!done&&r){done=true;usedOld=tag(r)||'?';res(r)}})};
      var t=setTimeout(fall,4000);
      fetch(req,{cache:'no-store'}).then(function(r){clearTimeout(t);
        if(r&&r.ok){var cp=r.clone();caches.open(VER).then(function(c){return c.put('index.html',cp)}).then(function(){if(usedOld!==null&&(usedOld==='?'||usedOld!==tag(r)))setTimeout(tellNew,1500)})}
        if(!done){done=true;res(r)}})
       .catch(function(){clearTimeout(t);fall();setTimeout(function(){if(!done){done=true;res(new Response(OFF,{headers:{'Content-Type':'text/html;charset=utf-8'}}))}},1500)});
    }));return}
  // file statici dell'app
  if(url.origin===self.location.origin&&/\.(png|webmanifest)$/.test(url.pathname)){
    e.respondWith(caches.open(VER).then(function(c){return c.match(req).then(function(hit){var net=fetch(req).then(function(r){if(r&&r.ok)c.put(req,r.clone());return r}).catch(function(){return hit});return hit||net})}));return}
  // librerie Firebase con versione nell'indirizzo: non cambiano mai
  if(url.hostname==='www.gstatic.com'&&url.pathname.indexOf('/firebasejs/')===0){
    e.respondWith(caches.open(LIB).then(function(c){return c.match(req).then(function(hit){return hit||fetch(req).then(function(r){if(r&&(r.ok||r.type==='opaque'))c.put(req,r.clone());return r})})}));return}
});
