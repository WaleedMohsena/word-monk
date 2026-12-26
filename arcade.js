const K=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('mk-'+k));localStorage.setItem('mk-'+k,JSON.stringify(v))}catch(e){return null}};
const DAY=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5),R=n=>Math.random()*n|0;
const btn=(x,p,f,c='w')=>{const b=el('button',x,p);b.className=c;b.onclick=f;return b};
const grid=n=>{const g=el('div','');g.className='tiles';g.style.gridTemplateColumns=`repeat(${n},1fr)`;return g};
function mcq(Q){Q=mix(Q).slice(0,5);let n=0,s=0,me=current;const ask=()=>{S.textContent='';if(n==Q.length)return win(s+' / '+n,s);const[q,...a]=Q[n];el('h3',q);mix(a).forEach(o=>btn(o,S,e=>{S.querySelectorAll('.o').forEach(x=>x.disabled=true);const ok=o==a[0];s+=ok;e.target.textContent=(ok?'✅ ':'❌ '+a[0]+' | ')+o;n++;setTimeout(()=>current==me&&ask(),1100)},'o'))};ask()}
const trivia=()=>mcq([['أقرب كوكب إلى الشمس؟','عطارد','الزهرة','المريخ'],['من كتب «الأيام»؟','طه حسين','العقاد','المازني'],['كم عدد حروف العربية؟','28','26','30'],['عاصمة أستراليا؟','كانبرا','سيدني','ملبورن'],['أول عربي ينال نوبل للأدب؟','نجيب محفوظ','توفيق الحكيم','أدونيس'],['أكبر المحيطات؟','الهادئ','الأطلسي','الهندي']]);
const riddles=()=>mcq([['له أسنان ولا يعض؟','المشط','المنشار','القفل'],['كلما أخذت منه كبر؟','الحفرة','الكتاب','البحر'],['له أوراق وليس بشجرة؟','الكتاب','الغصن','الباب'],['يبكي بلا عينين ويمشي بلا رجلين؟','السحاب','النهر','الريح'],['يتكلم كل اللغات ولا لسان له؟','الصدى','المذياع','الببغاء'],['إذا نطقت اسمه كسرته؟','الصمت','الزجاج','السر']]);
function cross(){const W={'0,0':'ك','0,1':'ت','0,2':'ا','0,3':'ب','1,0':'ل','2,0':'م','3,0':'ة','1,3':'ح','2,3':'ر','2,1':'ن','2,2':'ب'};
 ['أفقي ١: خير جليس','أفقي ٣: يخطب الإمام من فوقه','رأسي ١: منها تتكون الجملة','رأسي ٤: أزرق واسع له موج'].forEach(c=>el('p',c));const g=grid(4);g.style.direction='rtl';const I=[];
 for(let r=0;r<4;r++)for(let c=0;c<4;c++){const v=W[r+','+c],i=el(v?'input':'i','',g);if(v){i.maxLength=1;i.style.textAlign='center';I.push([i,v])}}
 btn('تحقق',S,()=>{const bad=I.filter(([i,v])=>{const ok=i.value==v;i.style.background=ok?'#1f5a2e':'#6e1f1a';return!ok});if(!bad.length)win('حللت الشبكة!')})}
function search(){const W=['بريد','حبر','رسالة','فانوس','معبد','كتاب'],N=7,a=Array(49).fill('');W.forEach((w,y)=>{const s=R(N-w.length+1);[...w].forEach((ch,i)=>a[y*N+s+i]=ch)});
 el('p','المس أول الكلمة ثم آخرها: '+W.join('، '));const g=grid(N);g.style.direction='rtl';let from=null,found=new Set;
 const B=a.map((ch,i)=>btn(ch||'ابتدرسعفقلمنهوي'[R(16)],g,()=>{if(from===null){from=i;B[i].classList.add('sel');return}B[from].classList.remove('sel');const run=B.slice(from,i+1),w=run.map(b=>b.textContent).join('');from=null;if(W.includes(w)){run.forEach(b=>b.style.background='#1f5a2e');found.add(w);if(found.size==W.length)win('وجدت كل الكلمات!')}},''))}
function xo(){const g=grid(3),a=Array(9).fill('');let over=false;const L3=['012','345','678','036','147','258','048','246'].map(l=>[...l].map(Number));
 const won=p=>L3.some(l=>l.every(i=>a[i]==p));const spot=p=>L3.map(l=>l.filter(i=>a[i]!=p)).find(r=>r.length==1&&!a[r[0]])?.[0];
 const end=m=>{over=true;m?win(m):(el('h3','حاول مجدداً'),btn('إعادة',S,()=>open(xo)))};
 const put=(i,p)=>{a[i]=p;B[i].textContent=p};const B=a.map((_,i)=>btn('',g,()=>{if(over||a[i])return;put(i,'❌');if(won('❌'))return end('غلبت الراهب!');const free=a.map((v,j)=>v?-1:j).filter(j=>j>=0);if(!free.length)return end();put(spot('⭕')??spot('❌')??free[R(free.length)],'⭕');if(won('⭕'))end()},''))}
function swipe(e,f){let p;e.style.touchAction='none';e.onpointerdown=v=>p=[v.clientX,v.clientY];e.onpointerup=v=>{if(!p)return;const x=v.clientX-p[0],y=v.clientY-p[1];if(Math.abs(x)+Math.abs(y)>20)Math.abs(x)>Math.abs(y)?f(Math.sign(x),0):f(0,Math.sign(y))}}
function arrows(f){const p=el('div','');p.dir='ltr';[['⬅️',-1,0],['⬆️',0,-1],['⬇️',0,1],['➡️',1,0]].forEach(([c,x,y])=>btn(c,p,()=>f(x,y)))}
function snake(){const c=el('canvas','');c.width=c.height=300;const x=c.getContext('2d');let s=[[7,7]],d=[1,0],last=d,f=[11,7];
 const turn=(a,b)=>{if(a!=-last[0]||b!=-last[1])d=[a,b]};swipe(c,turn);arrows(turn);
 const id=setInterval(()=>{if(!c.isConnected)return clearInterval(id);last=d;const h=[s[0][0]+d[0],s[0][1]+d[1]];if(h.some(v=>v<0||v>14)||s.some(p=>p+''==h+'')){clearInterval(id);return win('النتيجة '+(s.length-1),s.length-1)}s.unshift(h);if(h+''==f+''){do f=[R(15),R(15)];while(s.some(p=>p+''==f+''))}else s.pop();
  x.clearRect(0,0,300,300);x.fillStyle='#f0a83c';s.forEach(p=>x.fillRect(p[0]*20+1,p[1]*20+1,18,18));x.font='18px serif';x.fillText('📜',f[0]*20,f[1]*20+17)},190)}
function g2048(){const g=grid(4),info=el('h3','0');let a=Array(16).fill(0),score=0,over=false;const add=()=>{const e=a.map((v,i)=>v?-1:i).filter(i=>i>=0);a[e[R(e.length)]]=2};
 const draw=()=>{g.textContent='';a.forEach(v=>{const b=el('button',v||'',g);b.style.fontSize='24px'});info.textContent=score};
 const move=(dx,dy)=>{if(over)return;const old=a+'';for(let l=0;l<4;l++){const ids=[0,1,2,3].map(k=>{const q=dx+dy>0?3-k:k;return dx?l*4+q:q*4+l});let v=ids.map(i=>a[i]).filter(Boolean);for(let i=0;i<v.length-1;i++)if(v[i]==v[i+1]){v[i]*=2;score+=v[i];v.splice(i+1,1)}ids.forEach((i,k)=>a[i]=v[k]||0)}
  if(a+''!=old)add();draw();if(a.includes(2048)||(!a.includes(0)&&!a.some((v,i)=>v==a[i+4]||(i%4<3&&v==a[i+1])))){over=true;win('النتيجة '+score,score)}};
 add();add();draw();swipe(g,move);arrows(move)}
function hang(){const w=['رواية','مكتبة','قصيدة','فانوس','حكاية','مخطوطة','قنديل','ذاكرة'][R(8)],got=new Set;let miss=0;el('p','خمّن الكلمة، ولك 6 أخطاء.');const h=el('h3',''),life=el('p',''),k=el('div','');
 const draw=()=>{h.textContent=[...w].map(c=>got.has(c)?c:'ـ').join(' ');life.textContent='🕯️'.repeat(6-miss)};
 [...'ابتةثجحخدذرزسشصضطظعغفقكلمنهوي'].forEach(c=>btn(c,k,e=>{e.target.disabled=true;w.includes(c)?got.add(c):miss++;draw();if([...w].every(c=>got.has(c))){k.remove();win('أحسنت!')}else if(miss>5){k.remove();el('h3','الكلمة: '+w);btn('إعادة',S,()=>open(hang))}}));draw()}
function sudoku(){const m=mix([1,2,3,4]),sol=[0,1,2,3,2,3,0,1,1,0,3,2,3,2,1,0].map(i=>m[i]),blank=mix([...Array(16).keys()]).slice(0,8);el('p','الأرقام 1–4 دون تكرار في الصف والعمود والمربع.');const g=grid(4);let done=false;
 const B=sol.map((v,i)=>btn(blank.includes(i)?'':v,g,()=>{if(done||!blank.includes(i))return;B[i].textContent=(+B[i].textContent+1)%5||'';const a=B.map(b=>b.textContent),ok=x=>new Set(x.map(i=>a[i])).size==4&&x.every(i=>a[i]);
  if([0,1,2,3].every(n=>ok([0,1,2,3].map(k=>n*4+k))&&ok([0,1,2,3].map(k=>k*4+n))&&ok([0,1,4,5].map(k=>k+[0,2,8,10][n])))){done=true;win('سودوكو محلولة!')}},''));blank.forEach(i=>B[i].style.color='#f0a83c')}
function maths(){let s=0;const end=Date.now()+30000,q=el('h3',''),box=el('div',''),info=el('p','');const next=()=>{const a=R(12)+1,b=R(12)+1,ans=a+b;q.textContent=a+' + '+b+' = ?';box.textContent='';mix([ans,ans+1,ans-1,ans+2]).forEach(v=>btn(v,box,()=>{s+=v==ans;next()}))};next();
 const id=setInterval(()=>{if(!q.isConnected)return clearInterval(id);const l=Math.ceil((end-Date.now())/1000);info.textContent='⏳ '+l+' · ✅ '+s;if(l<=0){clearInterval(id);box.remove();win('أجبت '+s,s)}},200)}
function react(){el('p','انتظر اللون الأخضر ثم اضغط.');let go=0,done=false;const b=btn('انتظر…',S,()=>{if(done)return;done=true;clearTimeout(id);if(!go){el('h3','استعجلت!');return btn('إعادة',S,()=>open(react))}const ms=Date.now()-go;win(ms+' ms',Math.max(1,1000-ms))},'o');b.style.cssText='height:200px;background:#8e1f1b;color:#fff';const id=setTimeout(()=>{go=Date.now();b.style.background='#1f7a35';b.textContent='اضغط!'},1500+R(3000))}
function wheel(){const w=el('div','🎡');w.style.fontSize='110px';if(K('wheel')==DAY)return el('h3','أخذت مكافأة اليوم. عد غداً 🌙');btn('أدر العجلة',S,e=>{e.target.remove();K('wheel',DAY);w.animate([{rotate:'0deg'},{rotate:'1440deg'}],{duration:2000,easing:'ease-out'});const p=[5,10,20,50][R(4)];setTimeout(()=>{K('points',(K('points')||0)+p);el('h3','🎁 +'+p+' نقطة');hud()},2000)})}
G.push([cross,'✏️','كلمات متقاطعة','Crossword'],[search,'🔎','بحث عن الكلمات','Word Search'],[xo,'❌','إكس أو','Tic Tac Toe'],[snake,'🐍','الثعبان','Snake'],[g2048,'🔢','2048','2048'],[trivia,'🌍','معلومات عامة','Trivia'],[riddles,'🧠','أحاجي','Riddles'],[hang,'🕯️','الكلمة المخفية','Hangman'],[sudoku,'🔲','سودوكو','Sudoku'],[maths,'➗','رياضيات سريعة','Quick Math'],[react,'⚡','سرعة رد الفعل','Reaction'],[wheel,'🎡','مكافأة اليوم','Daily Wheel']);
const DAILY=[cross,search,sudoku,riddles,hang,city,thief][DAY%7];
const top1=document.createElement('div');top1.style.textAlign='center';$('menu').before(top1);
function hud(){let s=K('streak')||{};if(s.day!=DAY){s={day:DAY,n:s.day==DAY-1?s.n+1:1};K('streak',s)}const p=K('points')||0,d=K('daily')==DAY;
 top1.textContent='';el('h3',`⭐ ${p} · 🔥 ${s.n}`,top1);el('p','🏅 '+[[1,'🐣 البداية'],[100,'📜 قارئ'],[300,'📮 ساعي'],[1000,'👑 الراهب']].filter(x=>p>=x[0]).map(x=>x[1]).concat(s.n>=7?['🔥 أسبوع كامل']:[]).join(' · '),top1);
 btn(d?'✅ حللت لغز اليوم — عد غداً للغز جديد':'🌟 لغز اليوم (+30)',top1,()=>open(DAILY))}
const base=win;win=(x,score)=>{base(x);const id=current.name,best=Math.max(score||0,K('best-'+id)||0);let add=10;if(current==DAILY&&K('daily')!=DAY){K('daily',DAY);add+=30}K('points',(K('points')||0)+add);K('best-'+id,best);if(score!==undefined)el('p','🏆 أفضل نتيجة: '+best);
 btn('📤 شارك نتيجتي',S,()=>{const text='ألعاب راهب الكلمات: '+x,url=location.href.split('#')[0];navigator.share?navigator.share({text,url}).catch(()=>{}):location.assign('https://wa.me/?text='+encodeURIComponent(text+' '+url))});el('p','🌙 عد غداً للغز جديد');hud()};
hud();
