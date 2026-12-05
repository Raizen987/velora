var CACHE="fenua-v24";
var FILES=["./","./index.html","./manifest.webmanifest","./icon192.png","./icon512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==CACHE}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=="GET")return;
  if(u.origin!==self.location.origin)return;
  e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request).then(function(res){var copy=res.clone();caches.open(CACHE).then(function(c){c.put(e.request,copy)});return res}).catch(function(){return caches.match("./index.html")})}))
});
