(()=>{
// أجواء تتغير تلقائياً حسب التاريخ (للتجربة أضف #season-ramadan أو #season-snow للرابط)
const SE=(()=>{const d=new Date(),m=d.getMonth()+1,day=d.getDate();let h={};
 try{for(const p of new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{month:'numeric',day:'numeric'}).formatToParts(d))h[p.type]=+p.value}catch(e){}
 const T={snow:{c:['❄','❅','❆','•'],col:'#dff4ff',ice:1},ramadan:{c:['🌙','⭐','🏮','✦'],col:'#ffd36b'},eid:{c:['🎈','🎉','✨','🌙'],col:'#ffb3d1'},spring:{c:['🌸','🌼','🌷','🍃'],col:'#ffc1d6'},autumn:{c:['🍂','🍁','🍃'],col:'#e89a3c'},rain:{c:['💧','❘'],col:'#8fd0ff'},summer:{c:['☀','🐚','✨'],col:'#ffd36b'}};
 const t=location.hash.startsWith('#season-')&&location.hash.slice(8);if(t)return T[t]||(t=='fitr'||t=='adha'?T.eid:undefined);
 if((h.month==10&&h.day<=4)||(h.month==12&&h.day>=10&&h.day<=13))return T.eid;if(h.month==9)return T.ramadan;
 if((m==12&&day>=25)||(m==1&&day<=7))return T.snow;if(m==1||m==2)return T.rain;if((m==3&&day>=21)||(m==4&&day<=20))return T.spring;if(m==7||m==8)return T.summer;if(m==10)return T.autumn;return null})();
// موسيقى مولّدة داخل المتصفح: طنين خافت ونغمات متفرقة
// موسيقى كل موسم: [النغمات، السرعة، الطنين، الصوت]
const MU=({'❄':[[523,659,784,880,1047,1319],1300,[130.8,196,261.6],'sine'],'🌙':[[293.7,311.1,370,392,440,466.2,523],1900,[73.4,110,146.8],'triangle'],
'🎈':[[523,587,659,784,880,1047],750,[130.8,196,329.6],'triangle'],'🌸':[[392,440,494,587,659,784],1500,[98,146.8,196],'sine'],'🍂':[[220,261.6,293.7,329.6,392,440],2300,[55,82.4,110],'triangle'],
'💧':[[293.7,349,392,440,523,587],1100,[73.4,110,174.6],'sine'],'☀':[[349,440,523,587,698,880],1400,[87.3,130.8,174.6],'triangle']})[SE?.c[0]]||[[293.7,311.1,370,392,440,466.2,587.3],2400,[73.4,110,146.8],'triangle'];
let egStop=null;
let ac,out,timer,on=false;
function tone(freq,dur,vol,type,dest){const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.value=freq;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+dur*.3);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);dest.forEach(d=>g.connect(d));o.start(t);o.stop(t+dur)}
let step=0;
function play(){if(window.EG&&EG.kind){egStop=EG.music(EG.kind,ac,out);timer=setInterval(()=>{},1e6);return}const echo=ac.createDelay(2),fb=ac.createGain();echo.delayTime.value=.7;fb.gain.value=.4;echo.connect(fb).connect(echo);echo.connect(out);
 const tick=()=>{if(ac.state!='running')return;if(step%4==0)for(const f of MU[2])tone(f,11,.07,'sine',[out]);
 const n=MU[0];if(Math.random()<.75)tone(n[Math.random()*n.length|0],4,.05,MU[3],[out,echo]);step++};tick();timer=setInterval(tick,MU[1])}
let mb=document.getElementById('music');if(!mb){mb=document.createElement('button');mb.id='music';mb.textContent='♪';mb.style.cssText='position:fixed;top:12px;left:12px;z-index:25';document.body.append(mb)}mb.title='الموسيقى / Music';
const icon=()=>{const p=on&&ac.state=='running';mb.textContent=p?'❚❚':'♪';mb.setAttribute('aria-pressed',p)};
function start(){on=true;ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.connect(ac.destination);step=0;ac.onstatechange=()=>{icon();if(ac.state=='running'&&!timer)play()};if(ac.state=='running')play();icon()}
function stop(){on=false;egStop&&egStop();egStop=null;clearInterval(timer);timer=0;ac.close();mb.textContent='♪';mb.setAttribute('aria-pressed',false)}
mb.onclick=()=>{if(!on)start();else if(ac.state!='running')ac.resume();else stop()};
for(const ev of['click','touchend','keydown'])addEventListener(ev,e=>{if(on&&ac.state!='running'&&!mb.contains(e.target))ac.resume()},true);
start();
// حروف ذهبية متطايرة
const cv=document.createElement('canvas'),cx=cv.getContext('2d');cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:20';document.body.append(cv);
const size=()=>{cv.width=innerWidth;cv.height=innerHeight};addEventListener('resize',size);size();
const AB='ابجدهوزحطيكلمنسعفصقرشتثخذضظغ',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const spawn=(x,y,burst)=>{const an=Math.random()*6.28,sp=burst?2+Math.random()*7:0;return{x,y,burst,c:SE?SE.c[Math.random()*SE.c.length|0]:AB[Math.random()*AB.length|0],vx:burst?Math.cos(an)*sp:Math.random()*.4-.2,vy:burst?Math.sin(an)*sp-2:SE?.5+Math.random()*1.1:-.2-Math.random()*.5,s:burst?10+Math.random()*16:12+Math.random()*14,r:an,life:1,spark:burst&&Math.random()<.5}};
let ps=calm?[]:Array.from({length:innerWidth<700?28:55},()=>spawn(Math.random()*innerWidth,Math.random()*innerHeight));
addEventListener('pointerdown',e=>{if(e.target.closest('a,button,input,select'))for(let i=0;i<(calm?15:70);i++)ps.push(spawn(e.clientX,e.clientY,true))});
// بلورات ضوئية تتبع المؤشر والإصبع
let last=0;const trail=(x,y)=>{const now=Date.now();if(calm||now-last<28||ps.length>260)return;last=now;for(let i=0;i<3;i++)ps.push({x,y,burst:true,cr:['#fff8dc','#ffd36b','#bfe9ff'][i],s:3+Math.random()*4,vx:Math.random()*4-2,vy:Math.random()*3-2.5,r:Math.random()*6,life:.8})};
addEventListener('pointermove',e=>{if(e.pointerType!='touch')trail(e.clientX,e.clientY)});
for(const ev of['touchstart','touchmove'])addEventListener(ev,e=>trail(e.touches[0].clientX,e.touches[0].clientY),{passive:true});
// رنّة عند الضغط على الأزرار
let fx;addEventListener('click',e=>{if(!e.target.closest('a,button')||document.body.classList.contains('quiet')||document.getElementById('view'))return;fx=fx||new(window.AudioContext||window.webkitAudioContext)();fx.resume();
 [1318,1976].forEach((hz,i)=>{const o=fx.createOscillator(),g=fx.createGain(),t=fx.currentTime+i*.06;o.frequency.value=hz;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.35);o.connect(g).connect(fx.destination);o.start(t);o.stop(t+.35)})},true);
// الثلج: الجليد يتكسر تحت اللمس مع صوت قرمشة
let ice;addEventListener('pointerdown',e=>{if(!SE||!SE.ice||document.body.classList.contains('quiet')||document.getElementById('view'))return;
 for(let i=0;i<16;i++){const p=spawn(e.clientX,e.clientY,true);p.ice=true;p.s=4+Math.random()*10;p.spark=false;ps.push(p)}
 ice=ice||new(window.AudioContext||window.webkitAudioContext)();ice.resume();const n=ice.createBuffer(1,ice.sampleRate*.18,ice.sampleRate),a=n.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()<.04?(Math.random()*2-1)*(1-i/a.length):0;
 const src=ice.createBufferSource(),f=ice.createBiquadFilter();src.buffer=n;f.type='highpass';f.frequency.value=2500;src.connect(f).connect(ice.destination);src.start()});
(function draw(){cx.clearRect(0,0,cv.width,cv.height);ps=ps.filter(p=>p.life>0);
 for(const p of ps){p.x+=p.vx;p.y+=p.vy;p.r+=p.burst?.12:.006;if(p.burst){p.vy+=.14;p.vx*=.97;p.life-=.014}else if(p.y<-20||p.y>cv.height+20){p.y=SE?-20:cv.height+20;p.x=Math.random()*cv.width}
  cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.globalAlpha=p.burst?Math.max(p.life,0):.45;cx.fillStyle=Math.random()<.08?'#fff6cf':SE?SE.col:'#f3b84b';cx.shadowColor=SE?SE.col:'#f0a83c';if(SE&&!p.burst)cx.globalAlpha=.75;cx.shadowBlur=8;
  if(p.ice){cx.fillStyle='#cdefff';cx.strokeStyle='#fff';cx.beginPath();cx.moveTo(0,-p.s);cx.lineTo(p.s*.7,p.s*.3);cx.lineTo(-p.s*.4,p.s*.6);cx.closePath();cx.fill();cx.stroke()}else if(p.cr){const k=p.s;cx.fillStyle=p.cr;cx.shadowColor=p.cr;cx.shadowBlur=14;cx.beginPath();cx.moveTo(0,-k);cx.lineTo(k*.55,0);cx.lineTo(0,k);cx.lineTo(-k*.55,0);cx.fill()}else if(p.spark)cx.fillRect(-3,-3,6,6*Math.abs(Math.cos(p.r*2)));else{cx.font=p.s+'px Amiri,serif';cx.fillText(p.c,0,0)}cx.restore()}
 requestAnimationFrame(draw)})();

window.quietMusic=()=>{if(on)stop()};
})();
