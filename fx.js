(()=>{
// موسيقى مولّدة داخل المتصفح: طنين خافت ونغمات متفرقة
let ac,out,timer,on=false;
function tone(freq,dur,vol,type,dest){const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.value=freq;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+dur*.3);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);dest.forEach(d=>g.connect(d));o.start(t);o.stop(t+dur)}
let step=0;
function play(){const echo=ac.createDelay(2),fb=ac.createGain();echo.delayTime.value=.7;fb.gain.value=.4;echo.connect(fb).connect(echo);echo.connect(out);
 const tick=()=>{if(ac.state!='running')return;if(step%4==0)for(const f of[73.4,110,146.8])tone(f,11,.07,'sine',[out]);
 const n=[293.7,311.1,370,392,440,466.2,587.3];if(Math.random()<.75)tone(n[Math.random()*n.length|0],4,.05,'triangle',[out,echo]);step++};tick();timer=setInterval(tick,2400)}
let mb=document.getElementById('music');if(!mb){mb=document.createElement('button');mb.id='music';mb.textContent='♪';mb.style.cssText='position:fixed;top:12px;left:12px;z-index:25';document.body.append(mb)}mb.title='الموسيقى / Music';
const icon=()=>{const p=on&&ac.state=='running';mb.textContent=p?'❚❚':'♪';mb.setAttribute('aria-pressed',p)};
function start(){on=true;ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.connect(ac.destination);step=0;ac.onstatechange=()=>{icon();if(ac.state=='running'&&!timer)play()};if(ac.state=='running')play();icon()}
function stop(){on=false;clearInterval(timer);timer=0;ac.close();mb.textContent='♪';mb.setAttribute('aria-pressed',false)}
mb.onclick=()=>{if(!on)start();else if(ac.state!='running')ac.resume();else stop()};
for(const ev of['click','touchend','keydown'])addEventListener(ev,e=>{if(on&&ac.state!='running'&&!mb.contains(e.target))ac.resume()},true);
start();
// حروف ذهبية متطايرة
const cv=document.createElement('canvas'),cx=cv.getContext('2d');cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:20';document.body.append(cv);
const size=()=>{cv.width=innerWidth;cv.height=innerHeight};addEventListener('resize',size);size();
const AB='ابجدهوزحطيكلمنسعفصقرشتثخذضظغ',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const spawn=(x,y,burst)=>{const an=Math.random()*6.28,sp=burst?2+Math.random()*7:0;return{x,y,burst,c:AB[Math.random()*AB.length|0],vx:burst?Math.cos(an)*sp:Math.random()*.4-.2,vy:burst?Math.sin(an)*sp-2:-.2-Math.random()*.5,s:burst?10+Math.random()*16:12+Math.random()*14,r:an,life:1,spark:burst&&Math.random()<.5}};
let ps=calm?[]:Array.from({length:innerWidth<700?28:55},()=>spawn(Math.random()*innerWidth,Math.random()*innerHeight));
addEventListener('pointerdown',e=>{if(e.target.closest('a,button,input,select'))for(let i=0;i<(calm?15:70);i++)ps.push(spawn(e.clientX,e.clientY,true))});
// بلورات ضوئية تتبع المؤشر والإصبع
let last=0;const trail=(x,y)=>{const now=Date.now();if(calm||now-last<28||ps.length>260)return;last=now;for(let i=0;i<3;i++)ps.push({x,y,burst:true,cr:['#fff8dc','#ffd36b','#bfe9ff'][i],s:3+Math.random()*4,vx:Math.random()*4-2,vy:Math.random()*3-2.5,r:Math.random()*6,life:.8})};
addEventListener('pointermove',e=>{if(e.pointerType!='touch')trail(e.clientX,e.clientY)});
for(const ev of['touchstart','touchmove'])addEventListener(ev,e=>trail(e.touches[0].clientX,e.touches[0].clientY),{passive:true});
// رنّة عند الضغط على الأزرار
let fx;addEventListener('click',e=>{if(!e.target.closest('a,button')||document.body.classList.contains('quiet')||document.getElementById('view'))return;fx=fx||new(window.AudioContext||window.webkitAudioContext)();fx.resume();
 [1318,1976].forEach((hz,i)=>{const o=fx.createOscillator(),g=fx.createGain(),t=fx.currentTime+i*.06;o.frequency.value=hz;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.35);o.connect(g).connect(fx.destination);o.start(t);o.stop(t+.35)})},true);
(function draw(){cx.clearRect(0,0,cv.width,cv.height);ps=ps.filter(p=>p.life>0);
 for(const p of ps){p.x+=p.vx;p.y+=p.vy;p.r+=p.burst?.12:.006;if(p.burst){p.vy+=.14;p.vx*=.97;p.life-=.014}else if(p.y<-20){p.y=cv.height+20;p.x=Math.random()*cv.width}
  cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.globalAlpha=p.burst?Math.max(p.life,0):.45;cx.fillStyle=Math.random()<.08?'#fff6cf':'#f3b84b';cx.shadowColor='#f0a83c';cx.shadowBlur=8;
  if(p.cr){const k=p.s;cx.fillStyle=p.cr;cx.shadowColor=p.cr;cx.shadowBlur=14;cx.beginPath();cx.moveTo(0,-k);cx.lineTo(k*.55,0);cx.lineTo(0,k);cx.lineTo(-k*.55,0);cx.fill()}else if(p.spark)cx.fillRect(-3,-3,6,6*Math.abs(Math.cos(p.r*2)));else{cx.font=p.s+'px Amiri,serif';cx.fillText(p.c,0,0)}cx.restore()}
 requestAnimationFrame(draw)})();

window.quietMusic=()=>{if(on)stop()};
})();
