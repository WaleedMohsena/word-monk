window.EG=(()=>{
const hij=()=>{const h={};try{for(const p of new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{month:'numeric',day:'numeric'}).formatToParts(new Date()))h[p.type]=+p.value}catch(e){}return h};
const t=location.hash.startsWith('#season-')?location.hash.slice(8):'',h=hij();
const kind=['ramadan','fitr','adha'].includes(t)?t:t?'':h.month==9?'ramadan':h.month==10&&h.day<=4?'fitr':h.month==12&&h.day>=9&&h.day<=13?'adha':'';
const C=['#c8102e','#0a6e4f','#f2b134','#1b4f9c','#f4ead5'];
const fanoos=(c,s)=>`<svg width="${s}" height="${s*2}" viewBox="0 0 40 80"><path stroke="#c9963f" stroke-width="2" d="M20 0v14"/><circle cx="20" cy="17" r="4" fill="none" stroke="#e3b04b" stroke-width="2"/><path fill="#e3b04b" d="M8 32Q20 14 32 32Z"/><path fill="${c}" stroke="#e3b04b" stroke-width="2" d="M8 32H32L36 50 30 66H10L4 50Z"/><path fill="#ffe08a" d="M15 36h10l3 14-4 12h-8l-4-12Z"/><path stroke="#e3b04b" d="M20 36v26M12 50h16"/><path fill="#e3b04b" d="M9 66h22l-4 8H13Z"/></svg>`;
function decorate(k){document.getElementById('eg')?.remove();if(!k)return;const d=document.createElement('div');d.id='eg';
 let flags='';for(let i=0;i<20;i++){const x=i*20,y=8+Math.abs(Math.sin(i*Math.PI/5))*16;flags+=`<path d="M${x} ${y}h18l-9 24Z" fill="${C[i%5]}"/><circle cx="${x+9}" cy="${y+8}" r="3" fill="#fff8" /><circle cx="${x+19}" cy="${y}" r="2.5" fill="#ffd76a" class="bulb" style="animation-delay:${i*.15}s"/>`}
 d.innerHTML=`<svg class="zina" viewBox="0 0 400 56" preserveAspectRatio="none"><path d="M0 8Q50 40 100 8T200 8T300 8T400 8" fill="none" stroke="#c9963f"/>${flags}</svg>`
  +[[4,34,'#0a6e4f'],[24,24,'#c8102e'],[68,28,'#1b4f9c'],[86,38,'#c8102e']].map(([x,s,c],i)=>`<div class="fn" style="left:${x}%;animation-delay:${i*.4}s">${fanoos(c,s)}</div>`).join('')
  +`<div class="hello">${{ramadan:'🌙 رمضان كريم',fitr:'✨ عيد فطر مبارك · كل سنة وانت طيب',adha:'🐑 عيد أضحى مبارك · كل سنة وانت طيب'}[k]}</div>`;
 if(k=='fitr')for(let i=0;i<9;i++)d.innerHTML+=`<span class="up" style="left:${i*11+2}%;animation-delay:${i*.9}s;background:${C[i%4]}"></span>`;
 if(k=='fitr')for(let i=0;i<5;i++)d.innerHTML+=`<span class="kahk" style="left:${i*20+6}%;animation-delay:${i*1.7}s"></span>`;
 if(k=='adha')for(let i=0;i<3;i++)d.innerHTML+=`<span class="sheep" style="animation-delay:${i*3}s">🐑</span>`;
 const song={ramadan:'أغنية أهو جه يا ولاد',fitr:'أغنية أهلا بالعيد صفاء أبو السعود',adha:'أغاني عيد الأضحى المصرية'}[k],a=document.createElement('a');a.className='song';a.textContent='🎵 أغنية المناسبة';a.target='_blank';a.href='https://www.youtube.com/results?search_query='+encodeURIComponent(song);d.append(a);document.body.append(d)}
// ألحان أصلية بمقامات شرقية (بأرباع النغمة) وإيقاع المقسوم
const SC={ramadan:[293.7,320.2,349.2,392,440,466.2,523.3,587.3],fitr:[261.6,293.7,320.2,349.2,392,440,479.8,523.3],adha:[293.7,311.1,370,392,440,466.2,523.3,587.3]};
const MEL={ramadan:'4-4-5432|3-4-5-4-|2-3-4321|0-1-2-0-',fitr:'02434-4-|57654-2-|34543210|2-4-0-0-',adha:'0-2-3-44|543-4-2-|3-5-4321|2-1-0-0-'};
function music(k,ac,out){ac=ac||new AudioContext();ac.resume();const main=ac.createGain();main.connect(out||ac.destination);let off=false,file;
 const osc=(f,type,v,d,end)=>{const o=ac.createOscillator(),g=ac.createGain(),l=ac.createBiquadFilter(),n=ac.currentTime;o.type=type;o.frequency.setValueAtTime(f,n);if(end)o.frequency.exponentialRampToValueAtTime(end,n+d);l.frequency.value=2200;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(l).connect(g).connect(main);o.start(n);o.stop(n+d)};
 const tek=v=>{const b=ac.createBuffer(1,ac.sampleRate*.07,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length)**3;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type='highpass';f.frequency.value=3000;g.gain.value=v;s.connect(f).connect(g).connect(main);s.start()};
 const mel=MEL[k].replace(/\|/g,'');let i=0,id;
 const synth=()=>{id=setInterval(()=>{if(ac.state!='running'||off)return;const beat=i%8;if(beat==0||beat==4)osc(130,'sine',.35,.25,55);if(beat==1||beat==3||beat==6)tek(.25);
   const c=mel[i%mel.length];if(c!='-'){const f=SC[k][+c];osc(f,'sawtooth',.07,.55);osc(f*2.004,'triangle',.03,.35)}i++},k=='ramadan'?290:220)};
 // إن رفعت ملفاً باسم ramadan.mp3 أو fitr.mp3 أو adha.mp3 يعمل بدلاً من اللحن
 file=new Audio(k+'.mp3');file.loop=true;file.play().catch(()=>{if(!off&&!id)synth()});
 return()=>{off=true;clearInterval(id);file.pause();main.disconnect()}}
decorate(kind);return{kind,decorate,music}})();
