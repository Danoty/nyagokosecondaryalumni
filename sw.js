const scope=self.registration.scope
const prefix='nyagoko:'+scope+':'
const version=prefix+'signature-1'
const paths=["about.html","app.webmanifest","archives.html","business.html","campus.html","careers.html","chapters.html","contact.html","directory.html","donations.html","events.html","gallery.html","honours.html","index.html","leadership.html","membership.html","memories.html","mentorship.html","news.html","projects.html","yearbook.html","assets/0.jpg","assets/1.jpg","assets/2.jpg","assets/3.jpg","assets/4.jpg","assets/5.jpg","assets/6.jpg","assets/icon-192.png","assets/icon-512.png","assets/leaf.svg","assets/minutes.txt","assets/search.js","assets/settings.js","assets/signature.css","assets/signature.js","assets/site.js","assets/style.css"]
const allowed=new Set(paths.map(f=>new URL(f,scope).href))
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(paths))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const u=new URL(e.request.url)
 u.search=''
 if(u.href===scope)u.pathname+='index.html'
 if(!allowed.has(u.href))return
 e.respondWith((async()=>{const cache=await caches.open(version)
 try{const response=await fetch(e.request);if(response.ok)await cache.put(u.href,response.clone());return response}
 catch{return await cache.match(u.href)||Response.error()}})())
})