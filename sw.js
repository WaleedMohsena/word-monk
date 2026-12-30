// الشبكة أولاً، والنسخة المحفوظة عند انقطاع الإنترنت
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin||r.url.includes('admin'))return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open('monk').then(k=>k.put(r,c))}return res}).catch(()=>caches.match(r)))});
// استقبال الإشعارات
try{const V='https://cdn.jsdelivr.net/npm/firebase@10.12.5/';importScripts(V+'firebase-app-compat.js',V+'firebase-messaging-compat.js','app-config.js');firebase.initializeApp(self.FB);firebase.messaging()}catch(e){}
