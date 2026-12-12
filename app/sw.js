/* Makine Hesap servis çalışanı: sayfalar ağdan, yoksa önbellekten; sürümlü JS önce önbellekten. */
const SURUM='mh-__SURUM__',ONCE=__ONBELLEK__;
self.addEventListener('install',e=>{e.waitUntil(caches.open(SURUM).then(c=>c.addAll(ONCE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('mh-')&&k!==SURUM).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 if(u.searchParams.has('v')||/\.(png|webmanifest)$/.test(u.pathname)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const k=res.clone();caches.open(SURUM).then(c=>c.put(r,k))}return res})));return}
 if(r.mode==='navigate'||(r.headers.get('accept')||'').includes('text/html')){e.respondWith(fetch(r).then(res=>{if(res.ok){const k=res.clone();caches.open(SURUM).then(c=>c.put(r,k))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('/')||new Response('<meta charset="utf-8"><p style="font:16px sans-serif;padding:24px">İnternet bağlantısı yok ve bu sayfa daha önce açılmamış. Daha önce açtığın sayfalar çevrimdışı da çalışır.</p>',{headers:{'Content-Type':'text/html; charset=utf-8'}}))))}});
