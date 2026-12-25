const K='ph-14',D=['./','lib/supabase.js','lib/leaflet.js','lib/leaflet.css','lib/mahalle.js','lib/hikaye.js','ikon-192.png','logo.svg','logo-koyu.svg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(K).then(c=>c.addAll(D)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(k=>k!=K).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||u.searchParams.has('m'))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(K).then(c=>c.put(e.request.mode=='navigate'?'./':e.request,k))}return r}).catch(()=>caches.match(e.request.mode=='navigate'?'./':e.request)))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}e.waitUntil(self.registration.showNotification('Emlaktaş',{body:d.metin||'Yeni bildiriminiz var.',icon:'ikon-192.png',badge:'rozet-96.png',data:d}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const d=e.notification.data||{};e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(a=>{const c=a.find(x=>!x.url.includes('?m='));if(c){c.postMessage({hedef:d.hedef,id:d.id});return c.focus()}return clients.openWindow('./#'+(d.hedef||'ben')+(d.id&&d.hedef!='ben'?'/'+d.id:''))}))});
