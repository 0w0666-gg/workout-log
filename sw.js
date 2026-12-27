// オンラインなら最新版を表示し、オフラインや低速時は保存済みの版を使う（記録データには触れません）
const C='kintore-v5',F=['./','index.html','manifest.json','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kintore-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith((async()=>{
  const c=await caches.open(C);
  try{
   const r=await fetch(e.request.url,{cache:'no-cache',signal:AbortSignal.timeout(3000)});
   if(!r.ok)throw 0;
   await c.put(e.request,r.clone());
   return r;
  }catch{return await c.match(e.request,{ignoreSearch:true})||Response.error()}
 })());
});
