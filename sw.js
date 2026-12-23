// الشبكة أولاً، والنسخة المحفوظة عند انقطاع الإنترنت
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin||r.url.includes('admin'))return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open('monk').then(k=>k.put(r,c))}return res}).catch(()=>caches.match(r)))});
