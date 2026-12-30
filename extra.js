(()=>{const $=i=>document.getElementById(i),mk=(g,x,p)=>{const e=document.createElement(g);e.textContent=x;p.append(e);return e},day=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
function draw(){const own=posts.filter(p=>p.type=='letter').map(p=>p.body_ar),all=[...own,...LETTERS],at=d=>all[((d%all.length)+all.length)%all.length];
 $('today').textContent=own.length&&new Date(posts.find(p=>p.type=='letter').created_at).toDateString()==new Date().toDateString()?own[0]:at(day);
 $('old').textContent='';for(let i=1;i<7;i++)mk('p',at(day-i),$('old')).className='msg';
 const ch=posts.filter(p=>p.type=='chapter').sort((a,b)=>String(a.created_at).localeCompare(String(b.created_at)));$('chapters').textContent='';if(!ch.length)mk('p','الفصل الأول قريباً… ترقّب يوم الخميس.',$('chapters'));
 ch.forEach((p,i)=>{const d=mk('details','',$('chapters'));mk('summary','الفصل '+(i+1)+': '+p.title_ar,d);mk('div',p.body_ar,d).style.whiteSpace='pre-line';social(p,d)})}
new MutationObserver(draw).observe($('book'),{childList:true});draw();
$('shareLetter').onclick=()=>{const text=$('today').textContent+'\n— صندوق بريد راهب الكلمات',url=location.href.split('#')[0];navigator.share?navigator.share({text,url}).catch(()=>{}):location.assign('https://wa.me/?text='+encodeURIComponent(text+' '+url))};
// الإشعارات: ضع مفتاح Web Push من Firebase هنا
const VAPID='';const b=$('notify');
b.onclick=async()=>{if(!VAPID||typeof firebase=='undefined'||!firebase.messaging)return b.textContent='🔔 الإشعارات قريباً';
 if(await Notification.requestPermission()!='granted')return b.textContent='لم يتم السماح بالإشعارات';
 try{await firebase.messaging().getToken({vapidKey:VAPID,serviceWorkerRegistration:await navigator.serviceWorker.ready});b.textContent='✅ الإشعارات مفعّلة'}catch(e){b.textContent='تعذر التفعيل على هذا الجهاز'}}})();
