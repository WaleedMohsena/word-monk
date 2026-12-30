const FS=()=>fb.firestore(),mk=(g,x,p)=>{const e=document.createElement(g);e.textContent=x;p.append(e);return e},ar=()=>document.documentElement.lang=='ar';
function social(p,host){const t=(a,e)=>ar()?a:e,box=mk('div','',host);box.className='social';let n=0;
 const like=mk('button','❤️ 0',box),com=mk('button','💬 '+t('تعليق','Comment'),box),sh=mk('button','↗ '+t('مشاركة','Share'),box),panel=mk('div','',box);panel.hidden=true;
 const show=()=>like.textContent='❤️ '+n,key='like-'+p.id;
 if(fb)FS().collection('likes').doc(p.id).get().then(d=>{n=d.data()?.n||0;show()});
 like.onclick=async()=>{if(localStorage.getItem(key))return;localStorage.setItem(key,1);n++;show();if(fb)await FS().collection('likes').doc(p.id).set({n:firebase.firestore.FieldValue.increment(1)},{merge:true})};
 sh.onclick=()=>{const text=(p.title_ar||'')+' — راهب الكلمات',url=location.origin+location.pathname;navigator.share?navigator.share({text,url}).catch(()=>{}):open('https://wa.me/?text='+encodeURIComponent(text+' '+url))};
 const name=mk('input','',panel),msg=mk('textarea','',panel),send=mk('button',t('أرسل','Send'),panel),note=mk('p','',panel),list=mk('div','',panel);name.placeholder=t('اسمك','Your name');name.maxLength=40;msg.maxLength=400;
 com.onclick=async()=>{panel.hidden=!panel.hidden;if(panel.hidden||!fb)return;list.textContent='';(await FS().collection('comments').where('post','==',p.id).where('ok','==',true).get()).forEach(d=>mk('p','🕯️ '+d.data().name+': '+d.data().text,list))};
 send.onclick=async()=>{if(!name.value.trim()||!msg.value.trim()||!fb)return;try{await FS().collection('comments').add({post:p.id,name:name.value.trim(),text:msg.value.trim(),ok:false});msg.value='';note.textContent=t('وصل تعليقك، وسيظهر بعد موافقة الكاتب.','Sent. It appears after the author approves it.')}catch(e){note.textContent=t('تعذر الإرسال','Could not send')}}}
async function moderate(host){const box=mk('div','',host);mk('h3','تعليقات تنتظر موافقتك',box);const q=await FS().collection('comments').where('ok','==',false).get();if(q.empty)mk('p','لا يوجد',box);
 q.forEach(d=>{const a=mk('article',d.data().name+': '+d.data().text+' ',box);mk('button','قبول',a).onclick=async()=>{await d.ref.update({ok:true});a.remove()};mk('button','حذف',a).onclick=async()=>{await d.ref.delete();a.remove()}})}
addEventListener('load',()=>{const ib=document.getElementById('install');if(!ib)return;
 const nav=document.querySelector('header nav'),st=mk('a',' 🌙 قصص الأطفال',nav);st.href='stories.html';
 const f=mk('button','➕ متابعة',ib.parentNode);let n=0;const set=()=>f.textContent=(localStorage.getItem('follow')?'✓ متابع ':'➕ متابعة ')+(n||'');
 const d=fb&&fb.firestore().collection('likes').doc('followers');if(d)d.get().then(s=>{n=s.data()?.n||0;set()});set();
 f.onclick=()=>{if(localStorage.getItem('follow'))return;localStorage.setItem('follow',1);n++;set();d&&d.set({n:firebase.firestore.FieldValue.increment(1)},{merge:true})};
 if(matchMedia('(display-mode: standalone)').matches||navigator.standalone||sessionStorage.getItem('nob'))return;
 setTimeout(()=>{sessionStorage.setItem('nob',1);const t=mk('button','📲 ثبّت التطبيق',document.body);t.style.cssText='position:fixed;bottom:185px;left:16px;z-index:8;border-radius:30px;box-shadow:0 6px 20px #000a';t.onclick=()=>{t.remove();ib.click()};
  t.animate([{opacity:0,translate:'0 30px'},{opacity:1,translate:'0 0',offset:.08},{opacity:1,offset:.92},{opacity:0,translate:'0 30px'}],8000).onfinish=()=>t.remove()},5000);
});
