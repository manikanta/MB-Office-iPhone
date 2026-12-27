// Keeps the office app working without internet after the first open.
var C="mb-office-v39";
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(["./", "index.html", "bill.html", "vendors.html", "employees.html", "reports.html", "borelog.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "logo.png", "upi-qr.png", "settings.properties", "vendor-settings.properties"]);}));});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C;}).map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener("fetch",function(e){if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request.url.indexOf(self.location.origin)===0?new Request(e.request.url,{cache:'no-cache',credentials:'same-origin'}):e.request).then(function(r){var cp=r.clone();caches.open(C).then(function(c){c.put(e.request,cp);});return r;}).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(m){return m||caches.match("index.html");});}));});
