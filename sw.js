const cacheName='chocomoney-public-v33';
const assets=['./','palette.css?v=33','app.js?v=33','example.js?v=33','backup.js?v=33','sync.js?v=33','account.js?v=33','install.js?v=15','manifest.webmanifest','xlsx.js','ocr/tesseract.min.js','sparrow.png','santa.png','dots.svg','village.png?v=12','flurries.svg','icon-192.png','icon-512.png','icon-180.png'];
const local=new Set(assets.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(assets))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('chocomoney-public-')&&key!==cacheName)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const r=event.request,url=new URL(r.url);
 if(r.method!=='GET'||url.origin!==location.origin)return;
 const home=r.mode==='navigate'&&[self.registration.scope,new URL('index.html',self.registration.scope).href].includes(url.origin+url.pathname);
 if(!home&&!local.has(url.href))return;
 event.respondWith((async()=>{
   const cache=await caches.open(cacheName);
   if(home){
     try{return await fetch(r)}catch{return await cache.match('./')||Response.error()}
   }
   return await cache.match(r)||fetch(r);
 })());
});
