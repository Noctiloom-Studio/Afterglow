// Afterglow local application shell. Network-first prevents stale development UI.
const CACHE='afterglow-shell-v18';
const shell=['./','./index.html','./manifest.webmanifest','./assets/ui/tokens.css','./assets/ui/layout.css','./assets/ui/copper-midnight.css','./assets/ui/glass-horizon/controls/controls.css','./assets/ui/glass-horizon/surfaces/surfaces.css','./assets/ui/glass-horizon/navigation/navigation.css','./assets/ui/glass-horizon/runtime.css','./assets/ui/glass-horizon/romance/romance.css','./assets/ui/glass-horizon/signature/signature.css','./assets/gps/guide.css','./assets/ui/portrait-display.css','./assets/gps/maps/lunea-morning.webp','./assets/gps/maps/lunea-afternoon.webp','./assets/gps/maps/lunea-evening.webp','./assets/gps/maps/lunea-night.webp','./assets/app-icons/icon-192.png','./assets/app-icons/icon-512.png','./assets/app-icons/icon-maskable-512.png','./assets/app-icons/apple-touch-icon.png'];
const absolute=new Set(shell.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(shell.map(p=>new Request(new URL(p,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('afterglow-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 const navigation=request.mode==='navigate'&&(url.pathname===new URL('./',self.registration.scope).pathname||url.pathname===new URL('./index.html',self.registration.scope).pathname);
 if(!navigation&&!absolute.has(url.href))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  try{const response=await fetch(request);if(response.ok)await cache.put(navigation?new URL('./index.html',self.registration.scope).href:request,response.clone());return response}
  catch(error){return await cache.match(navigation?new URL('./index.html',self.registration.scope).href:request)||Response.error()}
 })());
});
