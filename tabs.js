(()=>{const idx=!!document.getElementById('apphome'),base=idx?'':'index.html';
const bar=document.createElement('nav');bar.id='tabs';bar.innerHTML=[['home','🏠','الرئيسية','Home'],['books','📚','كتبي','Books'],['stories','🧸','القصص','Stories'],['play','🎮','العب','Play'],['more','☰','المزيد','More']].map(([k,i,a,e])=>`<a href="${base}#t-${k}" data-k="${k}"><b>${i}</b><span data-ar="${a}" data-en="${e}">${a}</span></a>`).join('');document.body.append(bar);
const label=()=>bar.querySelectorAll('span').forEach(s=>s.textContent=s.dataset[document.documentElement.lang=='en'?'en':'ar']);
new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
const here=location.pathname.split('/').pop();if(!idx){const k=/games|classic|board/.test(here)?'play':/adhkar/.test(here)?'more':'stories';bar.querySelector(`[data-k=${k}]`).className='on';return}
const secs=[...document.querySelectorAll('.wrap>section,.wrap>footer')];
for(const s of secs)s.dataset.tab=/^(mail|serial|stars)$/.test(s.id)?s.id:s.id=='apphome'||s.id=='s-news'?'home':/^(books|s-quote|s-review)$/.test(s.id)?'books':s.id=='kids'?'stories':s.querySelector('#letter')?'write':s.querySelector('a[href="games.html"]')?'play':s.querySelector('h1')?'none':'more';
const route=()=>{let h=location.hash.slice(1);if(h.startsWith('season'))h='';const alias={books:'books',contact:'more',articles:'more',kids:'stories'};const k=h.startsWith('t-')?h.slice(2):alias[h]||'home';
 secs.forEach(s=>s.classList.toggle('off',s.dataset.tab!=k));bar.querySelectorAll('a').forEach(a=>a.className=a.dataset.k==k?'on':'');scrollTo(0,0)};
addEventListener('hashchange',route);route();
const strip=document.getElementById('strip'),fill=()=>{strip.textContent='';for(const p of posts.filter(p=>p.type=='book')){const b=document.createElement('button'),i=new Image;i.src=p.image||'logo-192.png';i.alt=p.title_ar;b.append(i);b.onclick=()=>show(p,b);strip.append(b)}};
new MutationObserver(fill).observe(document.getElementById('book'),{childList:true});fill()})();
