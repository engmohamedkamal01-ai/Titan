const C='titan-step18-ui-shell-'+self.registration.scope;
const base=new URL(self.registration.scope);
const entry=new URL('index.html',base).href;
const shell=['index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(p=>new URL(p,base).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await c.addAll(shell.map(p=>new Request(p,{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==base.origin)return; if(r.mode==='navigate'&&(u.pathname===base.pathname||u.pathname===new URL(entry).pathname)){e.respondWith(caches.open(C).then(async c=>(await c.match(entry))||fetch(r)));return;} if(shell.includes(u.href))e.respondWith(caches.open(C).then(async c=>(await c.match(u.href))||fetch(r)));});