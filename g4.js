function endless(){S.querySelector('h3').textContent=G[1]+' '+G[2];S.querySelectorAll(':scope>button').forEach(b=>b.remove())}
function over(score){if(dead)return;dead=true;const k='best-'+G[1];let b=score;try{b=Math.max(score,+localStorage.getItem(k)||0);localStorage.setItem(k,b)}catch(e){}beep(140,.5,'sawtooth');const g=G;
 el('h3',`💥 نتيجتك ${score} · 🏆 الأفضل ${b}`);btn('العب مرة أخرى',()=>play(g,1)).scrollIntoView({block:'nearest'})}
function snake(L,info,box){endless();let T=null,a=-1.57,len=60,n=0,h=[180,300];const trail=[],spot=()=>[30+R(300),30+R(230)];let food=spot();
 const x=canvas(box,(X,Y)=>T=[X,Y]).getContext('2d');el('p','الثعبان يتبع إصبعك. لا تلمس الجدار ولا ذيلك',box);const dot=(p,r,c)=>{x.fillStyle=x.shadowColor=c;x.shadowBlur=14;x.beginPath();x.arc(p[0],p[1],r,0,7);x.fill()};
 loop(x.canvas,()=>{const sp=1.6+n*.09;if(T&&Math.hypot(T[0]-h[0],T[1]-h[1])>8){const w=Math.atan2(T[1]-h[1],T[0]-h[0]),d=Math.atan2(Math.sin(w-a),Math.cos(w-a));a+=Math.max(-.1,Math.min(.1,d))}h=[h[0]+Math.cos(a)*sp,h[1]+Math.sin(a)*sp];trail.unshift(h);trail.length=Math.min(trail.length,len/sp|0);
  x.clearRect(0,0,360,360);for(let i=trail.length-1;i>=0;i-=3)dot(trail[i],10-5*i/trail.length,`hsl(${140+i+n*12},75%,55%)`);dot(h,11,'#7dffb0');for(const s of[-.6,.6])dot([h[0]+Math.cos(a+s)*7,h[1]+Math.sin(a+s)*7],2.5,'#000');dot(food,8,'#ff4d6d');info.textContent='🍎 '+n;
  if(Math.hypot(food[0]-h[0],food[1]-h[1])<17){beep(880);len+=24;n++;food=spot()}
  if(h[0]<6||h[0]>354||h[1]<6||h[1]>354||trail.slice(40/sp|0).some(p=>Math.hypot(p[0]-h[0],p[1]-h[1])<7))over(n)})}
function fly(L,info,box){endless();let y=180,v=0,d=999,n=0,on=false;const P=[],c=canvas(box,()=>{}),x=c.getContext('2d');c.onpointerdown=()=>{on=true;v=-4.6;beep(600,.05)};el('p','المس ليرتفع الفانوس',box);
 loop(c,()=>{const sp=2+n*.1,gap=Math.max(96,170-n*2.5),g=x.createLinearGradient(0,0,0,360);g.addColorStop(0,'#0b1026');g.addColorStop(1,'#3a1d4a');x.fillStyle=g;x.fillRect(0,0,360,360);
  if(on){v+=.25;y+=v;d+=sp;if(d>210-Math.min(50,n*2)){d=0;P.push({x:370,h:30+R(300-gap),p:false})}}
  for(const p of P){if(on)p.x-=sp;const w=x.createLinearGradient(p.x,0,p.x+44,0);w.addColorStop(0,'#3b2466');w.addColorStop(.5,'#8b6cf0');w.addColorStop(1,'#3b2466');x.fillStyle=w;x.fillRect(p.x,0,44,p.h);x.fillRect(p.x,p.h+gap,44,360);x.fillStyle='#f0a83c';x.fillRect(p.x-4,p.h-8,52,8);x.fillRect(p.x-4,p.h+gap,52,8);
   if(p.x<95&&p.x>21&&(y-12<p.h||y+12>p.h+gap))over(n);if(!p.p&&p.x<30){p.p=true;n++;beep(900)}}
  x.shadowColor='#ffd36b';x.shadowBlur=30;x.font='32px serif';x.textAlign='center';x.fillText('🏮',80,y+11);x.shadowBlur=0;info.textContent='🏮 '+n;if(y>360||y<0)over(n)})}
function lanterns(L,info,box){endless();const g=grid(box,2),seq=[];let i=0,busy=true;
 const B=['🔴','🟢','🔵','🟡'].map((c,k)=>btn(c,()=>{if(busy||dead)return;flash(k);if(k!=seq[i])return over(seq.length-1);if(++i==seq.length){busy=true;setTimeout(next,600)}},g));const flash=k=>{beep(330+k*130,.2);B[k].animate([{filter:'brightness(3)',scale:'1.1'},{}],260)};
 function next(){if(!g.isConnected||dead)return;seq.push(R(4));i=0;const gap=Math.max(200,650-seq.length*30);info.textContent='احفظ '+seq.length;seq.forEach((k,j)=>setTimeout(()=>g.isConnected&&flash(k),j*gap));setTimeout(()=>busy=false,seq.length*gap)}setTimeout(next,600)}
function bricks(L,info,box){let px=180,bx=180,by=300,life=2,n=0;const sp=3.4+L*.07,w=Math.max(46,96-L*.55),B=[],P=[],tail=[];let vx=sp*.5,vy=-sp;
 for(let r=0;r<Math.min(3+(L/6|0),9);r++)for(let c=0;c<7;c++){if(L>8&&(r+c+L)%7==0)continue;B.push({x:c*50+7,y:r*21+28,hp:1+(L>5&&R(100)<L?1:0)+(L>30&&R(100)<L/2?1:0),h:(r*34+L*23)%360})}
 const c=canvas(box,X=>px=X),x=c.getContext('2d');el('p','الطوب ذو النقاط يحتاج أكثر من ضربة',box);
 const rr=(X,Y,W,H,a,b)=>{const g=x.createLinearGradient(0,Y,0,Y+H);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.beginPath();x.roundRect(X,Y,W,H,6);x.fill()};
 loop(c,()=>{bx+=vx;by+=vy;if(bx<8||bx>352){vx=-vx;bx=Math.max(8,Math.min(352,bx))}if(by<8)vy=Math.abs(vy);
  if(vy>0&&by>322&&by<338&&Math.abs(bx-px)<w/2+7){const k=(bx-px)/(w/2+7),s=sp+n*.015;vx=s*k*.95;vy=-s*Math.sqrt(1-k*k*.7);beep(400,.05)}
  const j=B.findIndex(b=>bx>b.x-6&&bx<b.x+52&&by>b.y-6&&by<b.y+24);if(j>=0){const b=B[j];vy=-vy;n++;beep(600+b.h,.06);if(--b.hp<1){B.splice(j,1);for(let i=0;i<9;i++)P.push({x:b.x+23,y:b.y+9,vx:Math.random()*4-2,vy:Math.random()*4-2,l:1,h:b.h})}}
  const bg=x.createRadialGradient(180,60,20,180,180,300);bg.addColorStop(0,'#24285e');bg.addColorStop(1,'#080a1c');x.fillStyle=bg;x.fillRect(0,0,360,360);
  for(const b of B){rr(b.x,b.y,46,18,`hsl(${b.h},90%,72%)`,`hsl(${b.h},75%,42%)`);x.fillStyle='#fff6';x.fillRect(b.x+5,b.y+2,36,3);x.fillStyle='#fff';for(let i=1;i<b.hp;i++)x.fillRect(b.x+13+i*7,b.y+9,4,4)}
  for(let i=P.length-1;i>=0;i--){const p=P[i];p.x+=p.vx;p.y+=p.vy+=.12;p.l-=.035;if(p.l<0)P.splice(i,1);else{x.fillStyle=`hsla(${p.h},90%,65%,${p.l})`;x.fillRect(p.x,p.y,4,4)}}
  tail.unshift([bx,by]);tail.length=Math.min(tail.length,10);tail.forEach((t,i)=>{x.fillStyle=`rgba(120,220,255,${.35-i*.035})`;x.beginPath();x.arc(t[0],t[1],7-i*.5,0,7);x.fill()});
  x.shadowColor='#7fe3ff';x.shadowBlur=18;const o=x.createRadialGradient(bx-2,by-3,1,bx,by,8);o.addColorStop(0,'#fff');o.addColorStop(1,'#35b6ff');x.fillStyle=o;x.beginPath();x.arc(bx,by,8,0,7);x.fill();
  x.shadowColor='#f0a83c';rr(px-w/2,328,w,13,'#ffe29a','#e08a1e');x.shadowBlur=0;info.textContent='❤️ '+life+' · 🧱 '+B.length;
  if(!B.length)end(true);else if(by>366){if(--life<1)return end(false);beep(180,.3);bx=px;by=300;vy=-sp;vx=sp*.4;tail.length=0}})}
for(const g of ALL)for(const f of[snake,fly,lanterns,bricks])if(g[0].name==f.name)g[0]=f;
RQ.push(...`يسمع بلا أذن ويتكلم بلا لسان|الهاتف|الراديو المكسور|المرآة|الجدار
له أوراق وليس بشجرة وله جلد وليس بحيوان|الكتاب|الخيمة|الحقيبة|الطبل
أخضر في الأرض، أسود في السوق، أحمر في البيت|الشاي|الفلفل|التفاح|الزيتون
شيء يقرصك ولا تراه|الجوع|النمل|البرد القارس|الشوك
يرتفع ولا ينزل أبداً|العمر|الدخان|المطر|الطائر
له أربع أرجل ولا يمشي|الكرسي|الحصان|القط|السلحفاة
كلما غسلته اتسخ|الماء|الثوب|الصحن|اليد
ما يوجد في وسط باريس؟|حرف الراء|البرج|النهر|المتحف
يطير بلا جناح ويبكي بلا عين|السحاب|الغبار|الدخان|الورق
إن أكلته كله استفدت، وإن أكلت نصفه متّ|السمسم|السم|الرمان|العسل
يحملك وتحمله في آن واحد|الحذاء|الحقيبة|السلم|الحبل
تاج على رأسه ويؤذن ولا يصلي|الديك|الملك|الهدهد|المنارة
له لسان ولا يتكلم، ويزن بالعدل|الميزان|الجرس|الحذاء|القلم
بيت لا أبواب له ولا نوافذ وفيه سكان صفر وبيض|البيضة|الخلية|القبر|الصندوق
ما الذي إذا سميته انكسر؟|الصمت|الزجاج|الفخار|الوعد
شيء تأكل منه ولا تأكله|الصحن|الخبز|التمر|الملح
كلما مشيت تركته خلفك|الأثر|الظل عند الظهر|البيت|الطريق
له قلب ولا ينبض|الخس|الساعة|المحرك|الحجر
يزيد إذا قسمته على الناس|العلم|المال|الخبز|الميراث
أطول ما يكون صباحاً ومساءً، وأقصره ظهراً|الظل|النهار|الطريق|الانتظار
ما الذي يملأ الغرفة ولا يشغل مكاناً؟|النور|الأثاث|الماء|التراب
صغير كالفأر ويحرس البيت كالأسد|القفل|المفتاح|القط|المصباح
له ريشة ولا يطير، ينطق على الورق|القلم|السهم|الطاووس|المروحة
إذا جاع صرخ، وإذا عطش مات|النار|الرضيع|الذئب|الزرع
أب يأكل أبناءه ثم يبكي عليهم|الزمن|البحر|النهر|النار
يسير ليل نهار ولا يبرح مكانه|عقرب الساعة|القمر|النهر|القافلة
ما هو الشيء الذي يقول الصدق ولو كُسر؟|المرآة|الميزان|الساعة|الجرس`.split('\n').map(l=>l.split('|')));
