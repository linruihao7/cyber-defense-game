const version='cyber-defense-0a436db20932';
const root=self.registration.scope;
self.addEventListener('install', e=>e.waitUntil((async()=>{
 const page=await fetch(root,{cache:'force-cache'});
 if(!page.ok || !page.headers.get('content-type')?.includes('text/html'))throw Error('Cannot cache game');
 const cache=await caches.open(version);
 await cache.put(root,page);
 await self.skipWaiting();
})()));
self.addEventListener('activate', e=>e.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith('cyber-defense-')&&name!==version)await caches.delete(name);
 await self.clients.claim();
})()));
self.addEventListener('fetch', e=>{
 const url=new URL(e.request.url);
 url.hash=url.search='';
 if(e.request.mode==='navigate' && [root,root+'index.html'].includes(url.href)){
 e.respondWith(caches.open(version).then(async c=>(await c.match(root))||fetch(e.request)));
 }
});
