// Afterglow local application shell. Network-first prevents stale development UI.
const CACHE='afterglow-shell-v62';
const shell=["./","./index.html","./src/narrative/runtime.mjs","./src/narrative/engine.mjs","./src/narrative/world.mjs","./src/narrative/relations.mjs","./src/narrative/memory.mjs","./src/narrative/social.mjs","./src/narrative/appointments.mjs","./src/narrative/messaging.mjs","./src/narrative/message-content.mjs","./src/narrative/arcs.mjs","./src/narrative/civil-calendar.mjs","./src/narrative/city-calendar.mjs","./src/narrative/opening.mjs","./src/narrative/daily-scenes.mjs","./src/narrative/life-kit.mjs","./src/narrative/life-esteban.mjs","./src/narrative/life-raven.mjs","./src/narrative/life-noah.mjs","./src/narrative/life-lily.mjs","./src/narrative/life-more.mjs","./src/narrative/life-scenes.mjs","./src/narrative/memory-scenes.mjs","./src/narrative/social-scenes.mjs","./src/narrative/appointment-scenes.mjs","./src/narrative/personal-scenes.mjs","./src/narrative/character-scenes.mjs","./src/narrative/year-scenes.mjs","./src/narrative/conflict-scenes.mjs","./src/narrative/agreement-scenes.mjs","./src/narrative/city-scenes.mjs","./manifest.webmanifest","./assets/ui/tokens.css","./assets/ui/layout.css","./assets/ui/copper-midnight.css","./assets/ui/glass-horizon/controls/controls.css","./assets/ui/glass-horizon/surfaces/surfaces.css","./assets/ui/glass-horizon/navigation/navigation.css","./assets/ui/glass-horizon/runtime.css","./assets/ui/glass-horizon/romance/romance.css","./assets/ui/glass-horizon/signature/signature.css","./assets/gps/guide.css","./assets/ui/portrait-display.css","./assets/pixel-hd/scene.css","./assets/pixel-hd/screens.css","./assets/pixel-hd/ui.css","./assets/pixel-hd/menu.css","./assets/pixel-hd/interface.css","./assets/pixel-hd/lunea.css","./assets/pixel-hd/mobile.css","./assets/pixel-hd/immersive.css","./assets/pixel-hd/chat.css","./assets/pixel-hd/fonts/cormorant-garamond-latin-600-normal.woff2","./assets/pixel-hd/fonts/dm-sans-latin-wght-normal.woff2"];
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
