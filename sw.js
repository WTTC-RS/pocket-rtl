const prefix='pocket-rtl:'+self.registration.scope+':',cache=prefix+'dc744ed27646c713';
const assets=["index.html","app.js","app.css","mark.svg","engine.js","vendor/veryl_wasm.js","vendor/veryl_wasm_bg.wasm","THIRD_PARTY.txt","vendor/LICENSE-Veryl-MIT","vendor/LICENSE-Veryl-APACHE"],base=self.registration.scope;
self.addEventListener('install',e=>e.waitUntil((async()=>{const s=await caches.open(cache);await s.addAll(assets.map(a=>new Request(new URL(a,base),{cache:'reload'})))})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const n of await caches.keys())if(n.startsWith(prefix)&&n!==cache)await caches.delete(n);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);const at=(p)=>new URL(p,base).href;const name=u.href===base?'index.html':assets.find(a=>at(a)===u.href);if(name)e.respondWith(caches.open(cache).then(c=>c.match(at(name))).then(r=>r||fetch(e.request)))});
