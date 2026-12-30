(()=>{const $=i=>document.getElementById(i),day=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const Z='♈ الحمل,♉ الثور,♊ الجوزاء,♋ السرطان,♌ الأسد,♍ العذراء,♎ الميزان,♏ العقرب,♐ القوس,♑ الجدي,♒ الدلو,♓ الحوت'.split(',');
const M=`رسالة تنتظر ردك منذ أيام، ولن يأخذ الرد من وقتك كثيراً.
ابدأ بالشيء الذي تؤجله، نصف ثقله في التأجيل.
كلمة طيبة منك اليوم قد تغيّر يوم شخص لا تتوقعه.
لا تستعجل الحكم، فالصفحة التالية تشرح ما قبلها.
خصص ربع ساعة لكتاب، وستعود منها أهدأ.
اسأل عن صديق قديم، فالسؤال أخف من العتاب.
اكتب ما يقلقك على ورقة، يصغر حين تراه.
فكرة صغيرة تستحق أن تجربها قبل أن ترفضها.
اشكر من اعتدت وجوده، قبل أن تعتاد غيابه.
الصمت اليوم أبلغ من جدال لا ينتهي.
امنح نفسك العذر الذي تمنحه لغيرك.
خطوة واحدة تكفي، لا تطلب من يومك الطريق كله.
شيء ضاع منك يعود حين تكف عن مطاردته.
ضحكة مع أهلك الليلة تساوي أكثر من إنجاز مؤجل.`.split('\n');
let msg='',sign='';
Z.forEach((z,i)=>{const b=document.createElement('button');b.textContent=z;$('zs').append(b);b.onclick=()=>{sign=z;msg=M[(day+i*5)%M.length];$('zmsg').textContent=z+'\n'+msg;$('zsend').hidden=false;$('zmsg').hidden=false}});
const num=v=>{let n=v.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g,'').replace(/^00/,'');return/^01\d{9}$/.test(n)?'2'+n:n};
$('zme').onclick=()=>{const n=num($('phone').value);if(n.length<10)return $('phone').focus();location.assign('https://wa.me/'+n+'?text='+encodeURIComponent('📮 برجك اليوم '+sign+'\n'+msg+'\n'+location.href.split('#')[0]))};
$('zsub').onclick=()=>location.assign('https://wa.me/201100294080?text='+encodeURIComponent('أريد الاشتراك في رسائل صندوق البريد. برجي: '+sign))})();
