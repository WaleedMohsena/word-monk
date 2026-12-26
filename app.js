// إعدادات Firebase
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDm_juHnkDBL3cYMWITzXc-qPEh_IPm2lc",
  authDomain: "word-monk.firebaseapp.com",
  projectId: "word-monk",
  storageBucket: "word-monk.firebasestorage.app",
  messagingSenderId: "134216732511",
  appId: "1:134216732511:web:48df3baf3ab42ac6f430ea"
};
const fb=FIREBASE_CONFIG&&typeof firebase!='undefined'?(firebase.initializeApp(FIREBASE_CONFIG),firebase):null;
const col=()=>fb.firestore().collection('posts');
const SEED=[
{id:'b1',type:'book',title_ar:'بقايا حبر: رسائل الموتى',title_en:'Ink Residue: Letters of the Dead',image:'ink.jpg',body_ar:'رواية. في ثمانينيات القرن الماضي ابتلع صندوق بريد قديم رسائل لم تصل أبداً، وبعد أربعين عاماً من الصمت تتحرر حكاياتها.',body_en:'A novel. In the 1980s an old postbox swallowed letters that never arrived. After forty years of silence, their stories break free.'},
{id:'b2',type:'book',title_ar:'نقوش على جدار الفناء',title_en:'Inscriptions on the Wall of Oblivion',image:'wall.jpg',body_ar:'رواية تلتقي فيها الحفريات بالخطر، وكل نقش يخفي لغزاً ينتظر من يدفع ثمن كشفه.',body_en:'A novel where excavation meets danger, and every inscription hides a riddle with a price.'}];
const local=()=>{try{return JSON.parse(localStorage.getItem('monk'))||SEED}catch(e){return SEED}};
async function load(){if(!fb)return local();return(await col().orderBy('created_at','desc').get()).docs.map(d=>d.data())}
async function save(p){if(fb)return col().doc(p.id).set(p);
 const l=local(),i=l.findIndex(x=>x.id===p.id);i<0?l.unshift(p):l[i]=p;localStorage.setItem('monk',JSON.stringify(l))}
async function remove(id){if(fb)return col().doc(id).delete();
 localStorage.setItem('monk',JSON.stringify(local().filter(x=>x.id!==id)))}
