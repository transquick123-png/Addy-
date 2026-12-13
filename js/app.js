/* عدّي TransQuick — shared data, logic and pages */
/* images */
const IMG=Object.fromEntries(Object.entries({"tq": "assets/logo.webp", "fav": "assets/favicon.png", "mot": "assets/ministry.webp", "metro": "assets/metro.webp", "t1": "assets/line1.webp", "t2": "assets/line2.webp", "t3": "assets/line3.webp", "adPoster": "assets/ads/ad_poster.jpg", "adVideo": "assets/ads/ad_video.mp4", "monorail": "assets/ads/monorail.jpg", "brt": "assets/ads/brt.png", "lrt": "assets/ads/lrt.jpg", "idFront": "assets/id_front.png", "idBack": "assets/id_back.png", "birthCert": "assets/birth_cert.jpg", "metroLogo": "assets/metro_logo.png", "motLogo": "assets/mot_logo.png", "mascot": "assets/mascot.png"}).map(([k,v])=>[k,BASE+v]));
const S=s=>s.split(';').map(x=>x.split('|'));
const L1=S('حلوان|Helwan;عين حلوان|Ain Helwan;جامعة العاصمة|Capital University;وادي حوف|Wadi Hof;حدائق حلوان|Hadayek Helwan;المعصرة|El-Maasara;طرة الأسمنت|Tora El-Asmant;كوتسيكا|Kozzika;طرة البلد|Tora El-Balad;ثكنات المعادي|Sakanat El-Maadi;المعادي|Maadi;حدائق المعادي|Hadayek El-Maadi;دار السلام|Dar El-Salam;الزهراء|El-Zahraa;مار جرجس|Mar Girgis;الملك الصالح|El-Malek El-Saleh;السيدة زينب|Al-Sayeda Zeinab;سعد زغلول|Saad Zaghloul;السادات|Sadat;جمال عبد الناصر|Nasser;عرابي|Orabi;الشهداء|Al-Shohadaa;غمرة|Ghamra;الدمرداش|El-Demerdash;منشية الصدر|Manshiet El-Sadr;كوبري القبة|Kobri El-Qobba;حمامات القبة|Hammamat El-Qobba;سراي القبة|Saray El-Qobba;حدائق الزيتون|Hadayek El-Zaitoun;حلمية الزيتون|Helmeyet El-Zaitoun;المطرية|El-Matareyya;عين شمس|Ain Shams;عزبة النخل|Ezbet El-Nakhl;المرج|El-Marg;المرج الجديدة|New El-Marg');
const L2=S('شبرا الخيمة|Shubra El-Kheima;كلية الزراعة|Koliet El-Zeraa;المظلات|El-Mezallat;الخلفاوي|El-Khalafawy;سانتا تريزا|St. Teresa;روض الفرج|Rod El-Farag;مسرة|Massara;الشهداء|Al-Shohadaa;العتبة|Attaba;محمد نجيب|Mohamed Naguib;السادات|Sadat;الأوبرا|Opera;الدقي|Dokki;البحوث|El-Bohooth;جامعة القاهرة|Cairo University;فيصل|Faisal;الجيزة|Giza;أم المصريين|Omm El-Misryeen;ساقية مكي|Sakiat Mekki;المنيب|El-Mounib');
const L3=S('عدلي منصور|Adly Mansour;الهايكستب|El-Haykestep;عمر بن الخطاب|Omar Ibn El-Khattab;قباء|Qubaa;هشام بركات|Hesham Barakat;النزهة|El-Nozha;نادي الشمس|Nadi El-Shams;ألف مسكن|Alf Maskan;هليوبوليس|Heliopolis;هارون|Haroun;الأهرام|Al-Ahram;كلية البنات|Koleyet El-Banat;الاستاد|Stadium;أرض المعارض|Fair Zone;العباسية|Abbassia;عبده باشا|Abdou Pasha;الجيش|El-Geish;باب الشعرية|Bab El-Shaaria;العتبة|Attaba;جمال عبد الناصر|Nasser;ماسبيرو|Maspero;صفاء حجازي|Safaa Hegazy;الكيت كات|Kit Kat');
const B1=S('السودان|Sudan;إمبابة|Imbaba;البوهي|El-Bohy;القومية العربية|El-Qawmia;الطريق الدائري|Ring Road;محور روض الفرج|Rod El-Farag Axis');
const B2=S('التوفيقية|El-Tawfikia;وادي النيل|Wadi El-Nil;جامعة الدول العربية|Gamat El-Dowal;بولاق الدكرور|Boulak El-Dakrour;جامعة القاهرة|Cairo University');

const ST={},ADJ={};
const idOf=p=>p[1];
function addLine(arr,line){arr.forEach((p,i)=>{const id=idOf(p);ST[id]??={id,ar:p[0],en:p[1],lines:[]};if(!ST[id].lines.includes(line))ST[id].lines.push(line);if(i){const a=idOf(arr[i-1]);(ADJ[a]??=[]).push({to:id,line});(ADJ[id]??=[]).push({to:a,line})}})}
const kk=L3[L3.length-1];
addLine(L1,1);addLine(L2,2);addLine(L3,3);addLine([kk,...B1],3);addLine([kk,...B2],3);
const IDS=l=>l.map(idOf);
const BR1=new Set(IDS(B1)),BR2=new Set(IDS(B2));

/* shortest route by stops, with a small penalty per change */
function route(a,b){
  if(!ST[a]||!ST[b]||a===b)return null;
  const best={},q=[{id:a,line:0,cost:0,path:[a],lines:[]}];
  while(q.length){
    q.sort((x,y)=>x.cost-y.cost);const n=q.shift();
    if(n.id===b){
      const p=n.path,changes=[];
      for(let i=1;i<p.length-1;i++){
        const branch=p[i]==='Kit Kat'&&((BR1.has(p[i-1])&&BR2.has(p[i+1]))||(BR2.has(p[i-1])&&BR1.has(p[i+1])));
        if(n.lines[i-1]!==n.lines[i]||branch)changes.push(p[i]);
      }
      const stops=p.length-1;
      return{stops,path:p,lines:n.lines,changes,mins:stops*2+changes.length*4,fare:fareFor(stops)};
    }
    for(const e of ADJ[n.id]){
      const cost=n.cost+1+(n.line&&n.line!==e.line?.5:0),k=e.to+'@'+e.line;
      if(best[k]<=cost||n.path.includes(e.to))continue;
      best[k]=cost;q.push({id:e.to,line:e.line,cost,path:[...n.path,e.to],lines:[...n.lines,e.line]});
    }
  }
  return null;
}
/* fares in effect since 27 March 2026 */
function fareFor(n){return n<=9?10:n<=16?12:n<=23?15:20}
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='transquick-v3';
const FB_URL='https://addy-1af6f-default-rtdb.firebaseio.com';
const FB_API='AIzaSyDXxf3X8mX-TlyD6s83DEys5cF822s7v3c';
const ADMIN_EMAILS=['ya66979468@gmail.com'];
const ADMIN_EMAIL=ADMIN_EMAILS[0];
const isAdminEmail=e=>ADMIN_EMAILS.includes((e||'').trim().toLowerCase());
const ADMIN_CODE='TQ-ADMIN-2026';
const db=true;

async function fbAuth(endpoint,body){
  const r=await fetch(`https://identitytoolkit.googleapis.com/v1/${endpoint}?key=${FB_API}`,{
    method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)
  });
  const d=await r.json();
  if(!r.ok)throw new Error((d.error&&d.error.message)||'AUTH_ERROR');
  return d;
}
async function ensureToken(asAdmin=false){
  const a=asAdmin?P.adminAuth:P.auth;
  if(!a||!a.idToken)return '';
  if(Date.now()<(a.expiresAt||0)-60000)return a.idToken;
  if(!a.refreshToken)return a.idToken;
  try{
    const r=await fetch(`https://securetoken.googleapis.com/v1/token?key=${FB_API}`,{
      method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},
      body:`grant_type=refresh_token&refresh_token=${encodeURIComponent(a.refreshToken)}`
    });
    const d=await r.json();
    if(r.ok&&d.id_token){
      a.idToken=d.id_token;a.refreshToken=d.refresh_token||a.refreshToken;
      a.expiresAt=Date.now()+(Number(d.expires_in||3600)*1000);
      save();return a.idToken;
    }
  }catch(e){}
  return a.idToken;
}
async function fb(path,method='GET',data=null,asAdmin=false){
  const tok=await ensureToken(asAdmin);
  const [p,q]=path.split('?');
  const authQ=tok?`auth=${encodeURIComponent(tok)}`:'';
  const qs=(q||authQ)?`?${q||''}${q&&authQ?'&':''}${authQ}`:'';
  const opt={method,headers:{'Content-Type':'application/json'}};
  if(data!==null)opt.body=JSON.stringify(data);
  const r=await fetch(`${FB_URL}/${p}.json${qs}`,opt);
  const res=await r.json();
  if(!r.ok)throw new Error((res&&res.error)||'HTTP '+r.status);
  return res;
}
async function syncUser(showErr=false){
  if(!P.user||!P.auth||!P.auth.uid)return;
  try{
    await fb(`users/${P.auth.uid}`,'PATCH',{
      uid:P.auth.uid,phone:P.user.phone,name:P.user.name,email:P.user.email,
      nid:P.user.nid,docType:P.user.docType||'nid',hasDoc:!!P.user.hasDoc,age:P.user.age||0,gender:P.user.gender||'male',avatar:P.user.avatar||'',frame:P.user.frame||'none',
      balance:P.balance,debt:P.debt,points:P.points,trips:P.trips,
      sub:P.sub,metroCard:P.metroCard,log:P.log.slice(0,30),favs:P.favs,
      updatedAt:Date.now()
    });
    if(showErr)toast(L('✓ تم الحفظ في Firebase بنجاح','✓ Saved to Firebase'));
  }catch(e){if(showErr)toast('Firebase: '+(e.message||e))}
}
async function syncTicket(t){
  if(!t||!P.auth||!P.auth.uid)return;
  try{
    await fb(`tickets/${t.id}`,'PUT',{
      id:t.id,uid:P.auth.uid,user_phone:P.user?P.user.phone:'guest',
      from_station:t.from,to_station:t.to,mode:t.mode,fare:t.fare,
      left:t.left,status:t.status,exp:t.exp,updatedAt:Date.now()
    });
  }catch(e){}
}
async function loadFromFirebase(){
  if(!P.auth||!P.auth.uid)return;
  try{
    const u=await fb(`users/${P.auth.uid}`,'GET');
    if(u){
      P.user={name:u.name||'',phone:u.phone||'',email:u.email||P.auth.email,docType:u.docType||'nid',nid:u.nid||'',hasDoc:!!u.hasDoc,age:u.age||0,gender:u.gender||'male',category:u.category||'regular',verified:!!u.verified,avatar:u.avatar||'',frame:u.frame||'none'};
      if(typeof u.balance==='number')P.balance=u.balance;
      if(typeof u.debt==='number')P.debt=u.debt;
      if(typeof u.points==='number')P.points=u.points;
      if(typeof u.trips==='number')P.trips=u.trips;
      if(u.sub)P.sub=u.sub;
      if(u.metroCard!==undefined)P.metroCard=u.metroCard;
      if(Array.isArray(u.log))P.log=u.log;
      if(Array.isArray(u.favs))P.favs=u.favs;
    }
    try{
      const vr=await fb(`verification_requests/${P.auth.uid}`,'GET');
      P.verifReq=vr||null;
    }catch(e){}
    try{
      const fl=await fb(`family_links/${P.auth.uid}`,'GET');
      if(fl&&typeof fl==='object'){
        P.family=Object.values(fl).map(x=>({n:x.member_name,e:x.member_name,phone:x.member_phone,b:x.balance||0}));
      }
    }catch(e){}
    try{
      const tks=await fb(`tickets?orderBy="uid"&equalTo="${P.auth.uid}"`,'GET');
      if(tks&&typeof tks==='object'){
        const arr=Object.values(tks).sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0));
        if(arr[0]){
          const t=arr[0];
          P.ticket={id:t.id,from:t.from_station,to:t.to_station,mode:t.mode,fare:t.fare,left:t.left??1,status:t.status,exp:t.exp};
        }
      }
    }catch(e){}
  }catch(e){}
  if(P.auth&&!P.user){
    P.user={name:(P.auth.email||'').split('@')[0]||'مستخدم',phone:'',email:P.auth.email||'',docType:'nid',nid:'',hasDoc:false,age:0,gender:'male',category:'regular',verified:false,avatar:'',frame:'none'};
  }
  save();render();
}
const fresh=()=>({lang:'ar',theme:'',font:1,hc:false,balance:150,debt:0,buddy:false,guardian:'',guardianPhone:'',alert:true,trips:42,points:70,notes:[],unread:0,auth:null,adminAuth:null,verifReq:null,user:null,metroCard:null,sub:{i:1,o:0,until:Date.now()+5*864e5,trips:8},log:[],reports:[],favs:[{name:'البيت ← الجامعة',from:'Maadi',to:'Cairo University'}],
  family:[{n:'منى',e:'Mona',phone:'01012345678',b:40},{n:'يوسف',e:'Youssef',phone:'01198765432',b:15}],
  ticket:{from:'Maadi',to:'Sadat',mode:'regular',fare:10,left:1,status:'ready',exp:Date.now()+7200e3,id:'TQ-48213'}});
let P=fresh();
try{const s=JSON.parse(localStorage.getItem(KEY));if(s)P={...P,...s}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}};
const L=(a,e)=>P.lang==='ar'?a:e;
const nm=id=>L(ST[id].ar,ST[id].en);
const money=n=>`${n.toFixed(2)} ${L('ج.م','EGP')}`;
const lineTags=id=>ST[id].lines.map(l=>`<span class="ln ln${l}">${l}</span>`).join(' ');

/* screen choices, kept while moving between pages */
const U={from:'Maadi',to:'Dokki',mode:'regular',pass:'qr',line:1,station:'Sadat',wtab:'wallet',amt:100,method:0,sub:0,zone:0,hour:8,
  filter:'all',docType:'nid',cfrom:'Maadi',cto:'Cairo University',days:5,both:2,who:'public',czone:1,kind:0,
  calc:{riders:3,shift:40,cost:0.35,machines:600,maint:30},ads:{views:250,cpm:40,redeem:1.5,fee:2}};
try{Object.assign(U,JSON.parse(sessionStorage.getItem(KEY+'-ui'))||{})}catch(e){}
const saveU=()=>{try{sessionStorage.setItem(KEY+'-ui',JSON.stringify(U))}catch(e){}};
addEventListener('pagehide',saveU);

const brand=()=>`<span class="brand" style="gap:6px"><img src="${IMG.tq}" alt="TQ"><img src="${IMG.metroLogo}" alt="Metro" style="height:28px;width:auto;border-radius:6px;background:#fff;padding:2px"><span><b>عدّي</b><small>TransQuick</small></span></span>`;

function toast(m){const d=document.createElement('div');d.className='toast';d.textContent=m;$('#toasts').append(d);setTimeout(()=>d.remove(),3800)}
function notify(m){P.notes.unshift({m,t:Date.now()});P.notes=P.notes.slice(0,12);P.unread++;save();toast(m);header()}

function modal(html,cls=''){const l=$('#layer');l.innerHTML=`<div class="overlay" data-act="bg"><div class="modal ${cls}" role="dialog" aria-modal="true">${html}<button class="btn wide" data-act="close">${L('إغلاق','Close')}</button></div></div>`;const f=l.querySelector('input,button');f&&f.focus()}
let TUTOR_AUDIO=null,VOICE_STOP=null;
function stopTutorAudio(){if(VOICE_STOP){try{VOICE_STOP()}catch(e){}VOICE_STOP=null}if(TUTOR_AUDIO){try{TUTOR_AUDIO.pause();TUTOR_AUDIO.currentTime=0}catch(e){}TUTOR_AUDIO=null}if(window.speechSynthesis)speechSynthesis.cancel();const av=$('.mascot-avatar');av&&av.classList.remove('speaking')}
const close=()=>{stopCam();stopTutorAudio();$('#layer').innerHTML=''};

const PAGES=[['home','🏠','الرئيسية','Home'],['book','🎫','حجز','Book'],['ticket','📱','تذكرتي','My ticket'],['map','🗺️','الخريطة','Map'],['wallet','👛','المحفظة','Wallet'],['account','👤','حسابي','My Account'],['prefs','⚙️','الإعدادات','Settings']];
const page=()=>PAGE;
const URLS={home:'index.html',book:'pages/book.html',ticket:'pages/ticket.html',map:'pages/map.html',wallet:'pages/wallet.html',account:'pages/account.html',prefs:'pages/settings.html',admin:'pages/admin.html'};
const go=p=>{close();saveU();if(PAGE===p)render();else location.href=BASE+URLS[p]};

function header(){
  $('#top').innerHTML=`<button class="brand" data-go="home" style="border:0;background:none;padding:0" aria-label="${L('الرئيسية','Home')}">${brand()}</button>
  <button class="ib" data-act="lang" aria-label="Language">${L('EN','عربي')}</button>
  <button class="ib" data-act="replay" title="${L('إعادة المقدمة','Replay intro')}" aria-label="${L('إعادة المقدمة','Replay intro')}">⟲</button>
  <button class="ib" data-act="theme" aria-label="${L('الوضع الداكن','Dark mode')}">${isDark()?'☀️':'🌙'}</button>
  <button class="ib" data-go="account" aria-label="${L('حسابي','My Account')}">${P.user&&(P.user.avatar||(P.user.frame&&P.user.frame!=='none'))?avatarHtml(P.user,'sm'):(P.user?'👤✓':'👤')}</button>
  <button class="ib" data-act="bell" aria-label="${L('الإشعارات','Notifications')}">🔔${P.unread?'<i class="dot"></i>':''}</button>
  <button class="ib" data-go="prefs" aria-label="${L('الإعدادات','Settings')}">⚙️</button>`;
}
function navs(){
  const item=p=>`<button class="nav" data-go="${p[0]}" ${page()===p[0]?'aria-current="page"':''}><span aria-hidden="true">${p[1]}</span>${L(p[2],p[3])}</button>`;
  $('#side').innerHTML=brand()+PAGES.map(item).join('')+`<p class="small muted" style="margin-top:auto">${L('عدّي.. تذكرتك في لمسة','Pass.. Your Ticket in a Touch')}</p>`;
  $('#bottom').innerHTML=PAGES.slice(0,5).map(item).join('');
}
const isDark=()=>P.theme?P.theme==='dark':(document.documentElement.dataset.theme?document.documentElement.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches);
function applyPrefs(){
  const r=document.documentElement;r.lang=P.lang;r.dir=P.lang==='ar'?'rtl':'ltr';
  if(P.theme)r.dataset.theme=P.theme;
  r.classList.toggle('f2',P.font===2);r.classList.toggle('f3',P.font===3);r.classList.toggle('hc',P.hc);
  const f=$('#favicon');if(f)f.href=IMG.fav;
}

/* ---------- ticket helpers ---------- */
const MODES={regular:['عادي','Regular'],senior:['كبار السن 60–69 (−50%)','Senior 60–69 (−50%)'],free70:['70 سنة فأكثر (مجاناً)','70 and over (free)'],pod:['ذوي الهمم','People of Determination'],round:['ذهاب وعودة','Round trip'],quick:['تذكرة الـ10 دقائق','10-min errand']};
function price(r,mode){return mode==='quick'?5:!r||mode==='free70'?0:mode==='senior'||mode==='pod'?r.fare/2:mode==='round'?r.fare*2*0.9:r.fare}
const expired=t=>t&&Date.now()>t.exp;
const live=t=>t&&t.status!=='used'&&!(t.status==='ready'&&expired(t));
const clock=ms=>{ms=Math.max(0,ms);const s=Math.floor(ms/1000);return[s/3600,s/60%60,s%60].map(v=>String(Math.floor(v)).padStart(2,'0')).join(':')};
function token(){const s=P.ticket.id;let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return(h>>>0).toString(36).toUpperCase().padStart(7,'0').slice(-6)}
function qrSvg(){
  const data=`TQ|${P.ticket.id}|${token()}`;
  if(window.qrcode){const q=qrcode(0,'M');q.addData(data);q.make();return q.createSvgTag({cellSize:4,margin:0,scalable:true})}
  return `<div style="color:#0F172A;display:grid;place-items:center;height:100%;text-align:center;font-weight:700">${L('رمز','Code')}<br>${token()}</div>`;
}
const status=t=>!live(t)?['r',expired(t)&&t.status==='ready'?L('منتهية','Expired'):L('مستخدمة','Used')]:t.status==='in'?['y',L('في الرحلة','On board')]:['g',L('نشطة','Active')];
const modeName=m=>m==='emergency'?L('طوارئ','Emergency'):L(...MODES[m]);
const routeHtml=t=>`<div class="route"><div><span class="small muted">${L('من','From')}</span><br><b>${nm(t.from)}</b></div><span class="trk"></span><div><span class="small muted">${L('إلى','To')}</span><br><b>${t.mode==='quick'?L('نفس المحطة','Same station'):t.mode==='emergency'?L('أي محطة','Any station'):nm(t.to)}</b></div></div>`;
function passBody(){
  return `<div id="passcode">${U.pass==='qr'?`<div class="qr">${qrSvg()}</div>`:`<div class="nfc"><i></i><i></i><i></i><b>NFC</b></div>`}</div>
  <p class="small" style="text-align:center">${U.pass==='qr'?L('كود التذكرة (ثابت)','Ticket code (static)'):L('بيانات NFC (ثابتة)','NFC data (static)')} <b class="num">${P.ticket.id}-${token()}</b></p>`;
}
const passSwitch=()=>`<div class="row" style="justify-content:center">${[['qr','QR'],['nfc','NFC']].map(m=>`<button class="chip" data-pass="${m[0]}" aria-pressed="${U.pass===m[0]}">${L('وضع','')} ${m[1]} ${L('','mode')}</button>`).join('')}</div>`;
const sw=(k,label,sub)=>`<label class="sw"><span><b>${label}</b>${sub?`<br><span class="small muted">${sub}</span>`:''}</span><input type="checkbox" id="sw-${k}" data-sw="${k}" ${P[k]?'checked':''}></label>`;

/* ---------- views ---------- */
const V={};
const CAT_LABELS={regular:['شخص عادي','Regular rider'],senior:['كبار السن (60–69)','Senior (60–69)'],free70:['70 سنة فأكثر (مجاناً)','70+ (Free)'],pod:['ذوي الهمم','People of Determination']};
const normDigits=s=>String(s||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
const isPhone=v=>/^01[0125]\d{8}$/.test(normDigits(v).trim());
function fbErrMsg(e){
  const m=String((e&&e.message)||e||'');
  if(m.includes('INVALID_LOGIN_CREDENTIALS')||m.includes('INVALID_PASSWORD')||m.includes('EMAIL_NOT_FOUND'))return L('البريد الإلكتروني أو كلمة المرور غير صحيحة','Incorrect email or password');
  if(m.includes('EMAIL_EXISTS'))return L('هذا البريد مسجل بالفعل، تأكد من كلمة المرور أو سجّل دخول','Email already exists; check password or sign in');
  if(m.includes('WEAK_PASSWORD'))return L('كلمة المرور ضعيفة (6 أحرف على الأقل)','Password too weak (min 6 chars)');
  if(m.includes('TOO_MANY_ATTEMPTS'))return L('محاولات كثيرة، انتظر قليلاً وحاول مرة أخرى','Too many attempts, please wait and try again');
  return m;
}
function ageFromNID(nid){
  if(!/^[23]\d{13}$/.test(nid))return null;
  const c=nid[0]==='2'?1900:2000,y=c+ +nid.slice(1,3),m=+nid.slice(3,5),d=+nid.slice(5,7);
  if(m<1||m>12||d<1||d>31)return null;
  const now=new Date();let age=now.getFullYear()-y;
  if(now.getMonth()+1<m||(now.getMonth()+1===m&&now.getDate()<d))age--;
  return age;
}
function canUseMode(m){
  if(m==='regular'||m==='round'||m==='quick')return true;
  if(!P.user)return false;
  return P.user.category===m;
}
const IDV={side:'front',frontOk:false,backOk:false,birthOk:false,frontImg:'',backImg:'',birthImg:'',frontMsg:'',backMsg:'',birthMsg:'',stream:null};
function stopCam(){if(IDV.stream){IDV.stream.getTracks().forEach(t=>t.stop());IDV.stream=null}}
function checkIdRubric(src,side){
  const isBirth=side==='birth';
  const w=isBirth?170:240,h=isBirth?240:152,c=document.createElement('canvas');c.width=w;c.height=h;
  const ctx=c.getContext('2d');ctx.drawImage(src,0,0,w,h);
  const d=ctx.getImageData(0,0,w,h).data;
  const lum=(x,y)=>{const i=(y*w+x)*4;return(d[i]*0.299+d[i+1]*0.587+d[i+2]*0.114)};
  const pix=(x,y)=>{const i=(y*w+x)*4;return[d[i],d[i+1],d[i+2]]};
  let sum=0,sq=0,n=0;
  for(let y=10;y<h-10;y+=4)for(let x=10;x<w-10;x+=4){const v=lum(x,y);sum+=v;sq+=v*v;n++}
  const mean=sum/n,std=Math.sqrt(Math.max(0,sq/n-mean*mean));
  if(mean<35||mean>242||std<14)return{ok:false,msg:L('الصورة مظلمة أو غير واضحة، وجّه الكاميرا للبطاقة بإضاءة جيدة','Image too dark or blank. Hold the ID clearly in good light.'),img:c.toDataURL('image/jpeg',0.82)};
  if(side==='front'){
    let warm=0,tot=0,photoDiff=0,pn=0;
    for(let y=45;y<125;y+=4)for(let x=75;x<215;x+=4){const [r,g,b]=pix(x,y);if(r>=b-5&&g>=b-10)warm++;tot++}
    for(let y=22;y<92;y+=4)for(let x=14;x<62;x+=4){photoDiff+=Math.abs(lum(x,y)-lum(x+2,y));pn++}
    let be=0,bn=0;for(let y=102;y<142;y+=3)for(let x=20;x<220;x+=2){if(Math.abs(lum(x,y)-lum(x-2,y))>26)be++;bn++}const ok=(warm/tot)>0.55&&(photoDiff/pn)>4.2&&(be/bn)<0.14;
    return{ok,msg:ok?L('✓ وش البطاقة مطابق للروبريك','✓ Front ID matches rubric'):L('✕ الصورة لا تطابق روبريك وش البطاقة (تأكد من وجود الصورة الشخصية والخلفية الذهبية)','✕ Does not match Front ID rubric'),img:c.toDataURL('image/jpeg',0.82)};
  }else if(isBirth){
    let teal=0,tot=0;
    for(let y=10;y<h-10;y+=4)for(let x=10;x<w-10;x+=4){const [r,g,b]=pix(x,y);if(g>=r-8&&b>=r-15)teal++;tot++}
    const ok=(teal/tot)>0.45;
    return{ok,msg:ok?L('✓ شهادة الميلاد مطابقة للروبريك','✓ Birth certificate matches rubric'):L('✕ الصورة لا تطابق روبريك شهادة الميلاد المصرية','✕ Does not match Egyptian birth certificate rubric'),img:c.toDataURL('image/jpeg',0.82)};
  }else{
    let edges=0,bn=0;
    for(let y=102;y<142;y+=3)for(let x=20;x<220;x+=2){if(Math.abs(lum(x,y)-lum(x-2,y))>26)edges++;bn++}
    const ratio=edges/bn,ok=ratio>0.16;
    return{ok,msg:ok?L('✓ ضهر البطاقة والباركود مطابق للروبريك','✓ Back ID & barcode match rubric'):L('✕ لم يتم رصد الباركود أسفل ضهر البطاقة بشكل مطابق للروبريك','✕ Back ID barcode not detected per rubric'),img:c.toDataURL('image/jpeg',0.82)};
  }
}
function openCam(side){
  IDV.side=side;stopCam();
  const refImg=side==='birth'?IMG.birthCert:(side==='front'?IMG.idFront:IMG.idBack);
  const camTitle=side==='birth'?L('تصوير شهادة الميلاد','Scan Birth Certificate'):(side==='front'?L('تصوير وش البطاقة','Scan Front of ID'):L('تصوير ضهر البطاقة','Scan Back of ID'));
  modal(`<h2>📷 ${camTitle}</h2>
  <p class="small muted">${L('ضع المستند داخل الإطار الأخضر بحيث يطابق الروبريك الموضح بالأسفل:','Align your document inside the green frame matching the rubric below:')}</p>
  <div class="cam-box"><video id="cam-vid" autoplay playsinline muted></video><div class="cam-guide"></div><div class="scanline"></div></div>
  <div class="row between small" style="background:var(--soft);padding:8px;border-radius:12px"><span>${L('الروبريك المطلوب:','Required rubric:')}</span><img src="${refImg}" style="width:5.5rem;border-radius:6px;border:1px solid var(--line)" alt="rubric"></div>
  <div class="row"><button class="btn green" style="flex:1" data-act="snap">📸 ${L('التقاط وفحص الروبريك','Capture & Verify Rubric')}</button><label class="btn" style="cursor:pointer">📁 ${L('رفع صورة','Upload')}<input type="file" id="cam-file" accept="image/*" capture="environment" hidden></label></div>
  <p id="cam-status" class="small" style="text-align:center;font-weight:700"></p>`);
  if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia){
    navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}}).then(st=>{
      IDV.stream=st;const v=$('#cam-vid');if(v)v.srcObject=st;
    }).catch(()=>{const cs=$('#cam-status');if(cs)cs.textContent=L('الكاميرا غير متاحة هنا — استخدم زر "رفع صورة" لتجربة فحص الروبريك.','Camera unavailable — use "Upload" to test rubric verification.')});
  }else{const cs=$('#cam-status');if(cs)cs.textContent=L('استخدم زر "رفع صورة" لتجربة فحص الروبريك.','Use "Upload" to test rubric verification.')}
}
function applyRubricResult(res){
  const cs=$('#cam-status');
  if(IDV.side==='birth'){IDV.birthOk=res.ok;IDV.birthImg=res.img;IDV.birthMsg=res.msg}
  else if(IDV.side==='front'){IDV.frontOk=res.ok;IDV.frontImg=res.img;IDV.frontMsg=res.msg}
  else{IDV.backOk=res.ok;IDV.backImg=res.img;IDV.backMsg=res.msg}
  if(res.ok){stopCam();close();render();toast(res.msg)}
  else{if(cs){cs.style.color='var(--bad)';cs.textContent=res.msg}toast(res.msg)}
}
function authBanner(){
  if(P.user)return '';
  return `<section class="card warn stack"><div class="row between"><div><h2>🪪 ${L('سجّل دخولك ووثّق بطاقتك بالكاميرا','Sign in & verify ID by camera')}</h2><p class="small muted">${L('التوثيق يتم عبر تصوير وش وضهر البطاقة ومطابقتها بالروبريك لمنع التلاعب في الأسعار.','Verify front & back of your ID via camera rubric to unlock your fare tier.')}</p></div><button class="btn red" data-go="account">${L('صفحة حسابي','My Account')}</button></div></section>`;
}
function authModal(msg=''){
  modal(`<h2>🪪 ${L('التوثيق مطلوب','Verification Required')}</h2>
  ${msg?`<p class="small" style="color:var(--bad);font-weight:700">${esc(msg)}</p>`:''}
  <p class="small muted">${L('انتقل لصفحة حسابي لتصوير وش وضهر البطاقة بالكاميرا وتوثيق فئتك.','Go to My Account to scan front & back of your ID by camera.')}</p>
  <button class="btn red wide" data-go="account">${L('الانتقال إلى حسابي','Go to My Account')}</button>`);
}
const AVATAR_FRAMES=[
  {id:'none',ar:'بدون إطار',en:'No Frame',badge:''},
  {id:'l1',ar:'خط 1 (أزرق)',en:'Line 1 Blue',badge:'🚇'},
  {id:'l2',ar:'خط 2 (أحمر)',en:'Line 2 Red',badge:'🚇'},
  {id:'l3',ar:'خط 3 (أخضر)',en:'Line 3 Green',badge:'⚡'},
  {id:'monorail',ar:'مونوريل & LRT',en:'Monorail & LRT',badge:'🚝'},
  {id:'vip',ar:'نجم عدّي الذهبي',en:'TransQuick Gold',badge:'⭐'}
];
function avatarHtml(u,sz='lg'){
  const fId=(u&&u.frame)||'none';
  const f=AVATAR_FRAMES.find(x=>x.id===fId)||AVATAR_FRAMES[0];
  const inner=u&&u.avatar?`<img src="${u.avatar}" alt="${esc(u.name||'User')}">`:'👤';
  return `<span class="av-wrap av-${sz} avf-${f.id}"><span class="av-inner">${inner}</span>${f.badge?`<span class="av-badge">${f.badge}</span>`:''}</span>`;
}
function framePickerHtml(cur='none',previewAvatar=''){
  return `<div class="stack" style="gap:6px"><span class="small"><b>${L('إطار الصورة (أشكال عدّي والمترو)','Profile Frame (Cairo Metro Themes)')}</b></span><div class="frame-picker">${AVATAR_FRAMES.map(f=>`<button type="button" class="frame-opt" data-frame="${f.id}" aria-pressed="${cur===f.id}">${avatarHtml({avatar:previewAvatar,frame:f.id},'xs')}<span>${L(f.ar,f.en)}</span></button>`).join('')}</div></div>`;
}
let AUTH_TAB='login',AUTH_FRAME='none';
function renderAuthGate(){
  const u=P.user||{};
  return `<div class="auth-gate">
    <section class="card stack" style="text-align:center;align-items:center">
      ${brand()}
      <h1 style="margin-top:4px">${L('مرحباً بك في عدّي — TransQuick','Welcome to عدّي — TransQuick')}</h1>
      <p class="small muted">${L('سجّل دخولك أو أنشئ حساباً جديداً لاستخدام خدمات المترو','Sign in or create an account to access Cairo Metro services')}</p>
    </section>
    <div class="tabs" style="justify-content:center">
      <button class="chip" data-authtab="login" aria-pressed="${AUTH_TAB==='login'}">🔑 ${L('تسجيل الدخول','Sign In')}</button>
      <button class="chip" data-authtab="register" aria-pressed="${AUTH_TAB==='register'}">📝 ${L('حساب جديد','Create Account')}</button>
    </div>
    ${AUTH_TAB==='login'?`
    <section class="card stack">
      <h2>🔑 ${L('تسجيل الدخول','Sign In')}</h2>
      <label class="field">${L('البريد الإلكتروني','Email')}<input class="input" id="gate-email" type="email" placeholder="name@example.com"></label>
      <label class="field">${L('كلمة المرور','Password')}<input class="input" id="gate-pass" type="password" placeholder="••••••"></label>
      <button class="btn red wide" id="gate-login-btn" data-act="gateLogin">${L('دخول','Sign In')}</button>
    </section>`:`
    <section class="card stack">
      <h2>📝 ${L('إنشاء حساب جديد','Create Account')}</h2>
      <label class="field">${L('الاسم بالكامل','Full name')}<input class="input" id="au-name" value="${esc(u.name||'')}"></label>
      <label class="field">${L('النوع','Gender')}<select class="input" id="au-gender"><option value="male" ${(u.gender||'male')!=='female'?'selected':''}>${L('ذكر','Male')}</option><option value="female" ${u.gender==='female'?'selected':''}>${L('أنثى','Female')}</option></select></label>
      <label class="field">${L('رقم الموبايل (11 رقم)','Mobile number (11 digits)')}<input class="input num" id="au-phone" type="tel" maxlength="11" placeholder="01012345678" value="${esc(u.phone||'')}"></label>
      <label class="field">${L('البريد الإلكتروني','Email')}<input class="input" id="au-email" type="email" placeholder="name@example.com" value="${esc(u.email||'')}"></label>
      <label class="field">${L('كلمة المرور (6 أحرف على الأقل)','Password (min 6 chars)')}<input class="input" id="au-pass" type="password" placeholder="••••••"></label>
      <label class="field">${L('المستند','Document type')}<select class="input" id="au-dtype"><option value="nid" ${(U.docType||'nid')!=='birth'?'selected':''}>${L('بطاقة الرقم القومي (وش وضهر)','National ID (Front & Back)')}</option><option value="birth" ${U.docType==='birth'?'selected':''}>${L('شهادة ميلاد','Birth certificate')}</option></select></label>
      <label class="field">${L('الرقم القومي (14 رقم)','National ID (14 digits)')}<input class="input num" id="au-nid" maxlength="14" placeholder="29001011234567" value="${esc(u.nid||'')}"></label>
      <label class="field">${L('الفئة','Tier')}<select class="input" id="au-tier">
        <option value="regular">${L('عادي (بدون أوراق إضافية)','Regular')}</option>
        <option value="student">${L('طالب (يمكن توثيقه بعد الدخول)','Student (Verify after sign up)')}</option>
        <option value="pod">${L('ذوي الهمم (يمكن توثيقه بعد الدخول)','Disability Card (Verify after sign up)')}</option>
        <option value="senior">${L('كبار السن 60+ (يمكن توثيقه بعد الدخول)','Senior 60+ (Verify after sign up)')}</option>
      </select></label>
      ${framePickerHtml(AUTH_FRAME,'')}
      <button class="btn red wide" id="gate-reg-btn" data-act="saveAuth">${L('تسجيل الحساب والدخول','Register & Enter')}</button>
    </section>`}
    <button class="admin-corner-btn" data-go="admin" title="${L('دخول مدير النظام','Admin Login')}" aria-label="${L('دخول مدير النظام','Admin Login')}">🛡️</button>
  </div>`;
}
V.account=()=>{
  if(!P.auth||!P.user)return renderAuthGate();
  const u=P.user||{};
  const cat=u.category?(CAT_LABELS[u.category]||CAT_LABELS.regular):CAT_LABELS.regular;
  const maskedNid=u.nid?u.nid.slice(0,7)+'•••••••':'—';
  const vr=P.verifReq;
  const vrNote=vr?(vr.status==='pending'?`<div class="sms">⏳ ${L('طلب توثيق فئة','Verification request for')} <b>${L(...(CAT_LABELS[vr.requestedCategory]||CAT_LABELS.regular))}</b> ${L('قيد مراجعة مدير النظام','is pending Admin review')}</div>`:vr.status==='rejected'?`<div class="sms" style="color:var(--bad)">✕ ${L('تم رفض طلب التوثيق السابق، يمكنك تعديل بياناتك وإعادة الإرسال.','Previous request rejected. Update details and resubmit.')}</div>`:''):'';
  return `<div class="profile-hero"><div class="avatar-row">${avatarHtml(u,'lg')}<div><h1>${esc(u.name||L('حسابي الشخصي','My Personal Account'))}</h1><p class="small" style="opacity:.9">${u.verified&&u.category!=='regular'?`✓ ${L('حساب موثق:','Verified tier:')} ${L(...cat)}`:`✓ ${L('حساب نشط:','Active tier:')} ${L(...cat)}`}</p></div></div><button class="btn ghost" data-act="logout">🚪 ${L('تسجيل الخروج','Sign out')}</button></div>
  <div class="stats"><div class="stat"><b class="num">${money(P.balance)}</b><span class="small">${L('الرصيد','Balance')}</span></div><div class="stat"><b class="num">${P.trips}</b><span class="small">${L('الرحلات','Trips')}</span></div><div class="stat"><b class="num">${P.points}</b><span class="small">${L('نقاط إيكو','Eco-Points')}</span></div><div class="stat"><b class="num">${maskedNid}</b><span class="small">${L('الرقم القومي','National ID')}</span></div></div>
  ${vrNote}
  <div class="grid">
  <section class="card stack">
    <h2>✏️ ${L('تعديل البيانات وصورة الحساب','Edit Profile & Photo')}</h2>
    <div class="avatar-row">
      ${avatarHtml(u,'lg')}
      <div class="stack" style="gap:6px">
        <label class="btn" style="cursor:pointer">📷 ${L('اختيار / تغيير صورة الحساب','Upload / Change Photo')}<input type="file" id="avatar-file" accept="image/*" hidden></label>
        ${u.avatar?`<button class="btn ghost small" data-act="removeAvatar">${L('إزالة الصورة','Remove photo')}</button>`:''}
      </div>
    </div>
    ${framePickerHtml(u.frame||'none',u.avatar||'')}
    <label class="field">${L('الاسم بالكامل','Full name')}<input class="input" id="au-name" value="${esc(u.name||'')}"></label>
    <label class="field">${L('النوع','Gender')}<select class="input" id="au-gender"><option value="male" ${(u.gender||'male')!=='female'?'selected':''}>${L('ذكر','Male')}</option><option value="female" ${u.gender==='female'?'selected':''}>${L('أنثى','Female')}</option></select></label>
    <label class="field">${L('رقم الموبايل (11 رقم)','Mobile number (11 digits)')}<input class="input num" id="au-phone" type="tel" maxlength="11" placeholder="01012345678" value="${esc(u.phone||'')}"></label>
    <label class="field">${L('البريد الإلكتروني','Email')}<input class="input" id="au-email" type="email" placeholder="name@example.com" value="${esc(u.email||'')}"></label>
    <label class="field">${L('المستند','Document type')}<select class="input" id="au-dtype" data-u="docType"><option value="nid" ${(U.docType||(u.docType||'nid'))!=='birth'?'selected':''}>${L('بطاقة الرقم القومي (وش وضهر)','National ID (Front & Back)')}</option><option value="birth" ${(U.docType||u.docType)==='birth'?'selected':''}>${L('شهادة ميلاد','Birth certificate')}</option></select></label>
    <label class="field">${L('الرقم القومي (14 رقم)','National ID (14 digits)')}<input class="input num" id="au-nid" maxlength="14" placeholder="29001011234567" value="${esc(u.nid||'')}"></label>
    <label class="field">${L('الفئة المطلوبة','Requested tier')}<select class="input" id="au-tier">
      <option value="regular" ${(vr?vr.requestedCategory:u.category)==='regular'?'selected':''}>${L('عادي (بدون أوراق إضافية)','Regular')}</option>
      <option value="student" ${(vr?vr.requestedCategory:u.category)==='student'?'selected':''}>${L('طالب (يتطلب موافقة مدير النظام)','Student (Requires Admin Approval)')}</option>
      <option value="pod" ${(vr?vr.requestedCategory:u.category)==='pod'?'selected':''}>${L('ذوي الهمم - بطاقة الخدمات المتكاملة (موافقة المدير)','Disability Card (Requires Admin Approval)')}</option>
      <option value="senior" ${(vr?vr.requestedCategory:u.category)==='senior'?'selected':''}>${L('كبار السن 60+ (موافقة المدير)','Senior 60+ (Requires Admin Approval)')}</option>
    </select></label>
    <div class="row">
      <button class="btn red" style="flex:1" data-act="saveAuth">💾 ${L('حفظ التعديلات','Save Changes')}</button>
      <button class="btn ghost" style="color:var(--bad);border-color:var(--bad)" data-act="logout">🚪 ${L('تسجيل الخروج','Sign Out')}</button>
    </div>
  </section>
  <div class="stack">
    ${(U.docType||u.docType)==='birth'?`
    <section class="card stack"><h2>📷 ${L('توثيق شهادة الميلاد بالكاميرا','Birth Certificate Rubric Verification')}</h2>
      <p class="small muted">${L('صوّر شهادة الميلاد المميكنة. يقبل النظام الصورة فقط إذا طابقت روبريك شهادة الميلاد المصرية، ثم يُراجعها مدير النظام.','Scan the Egyptian birth certificate matching the rubric, then await Admin approval.')}</p>
      <div class="rubric-row">
        <div class="rubric-card ${IDV.birthOk?'ok':IDV.birthMsg?'fail':''}" style="grid-column:1/-1"><img src="${IDV.birthImg||IMG.birthCert}" alt="birth certificate" style="max-height:200px;object-fit:contain"><b>${L('شهادة الميلاد المميكنة','Computerized Birth Certificate')}</b><p class="small ${IDV.birthOk?'':'muted'}">${IDV.birthMsg||L('مرجع الروبريك','Rubric template')}</p><button class="btn ${IDV.birthOk?'green':'red'} wide" style="margin-top:6px" data-act="cambirth">📷 ${IDV.birthOk?L('إعادة التصوير','Retake'):L('تصوير / رفع شهادة الميلاد','Scan / Upload Birth Certificate')}</button></div>
      </div>
    </section>`:`
    <section class="card stack"><h2>📷 ${L('توثيق البطاقة بالكاميرا (الوش والضهر)','Camera ID Rubric Verification')}</h2>
      <p class="small muted">${L('صوّر وش البطاقة ثم ضهرها. يقبل النظام الصورة فقط إذا طابقت روبريك البطاقة المصرية، ثم يُراجعها مدير النظام.','Scan Front then Back. Images must match the Egyptian ID rubric, then await Admin approval.')}</p>
      <div class="rubric-row">
        <div class="rubric-card ${IDV.frontOk?'ok':IDV.frontMsg?'fail':''}"><img src="${IDV.frontImg||IMG.idFront}" alt="front"><b>1. ${L('وش البطاقة','Front ID')}</b><p class="small ${IDV.frontOk?'':'muted'}">${IDV.frontMsg||L('مرجع الروبريك','Rubric template')}</p><button class="btn ${IDV.frontOk?'green':'red'} wide" style="margin-top:6px" data-act="camfront">📷 ${IDV.frontOk?L('إعادة التصوير','Retake'):L('افتح الكاميرا للوش','Scan Front')}</button></div>
        <div class="rubric-card ${IDV.backOk?'ok':IDV.backMsg?'fail':''}"><img src="${IDV.backImg||IMG.idBack}" alt="back"><b>2. ${L('ضهر البطاقة','Back ID')}</b><p class="small ${IDV.backOk?'':'muted'}">${IDV.backMsg||L('مرجع الروبريك','Rubric template')}</p><button class="btn ${IDV.backOk?'green':'red'} wide" style="margin-top:6px" data-act="camback">📷 ${IDV.backOk?L('إعادة التصوير','Retake'):L('افتح الكاميرا للضهر','Scan Back')}</button></div>
      </div>
    </section>`}
    ${metroCardBox()}
  </div></div>`;
};
let ADM={reqs:[],reports:[],usersCount:0,ticketsCount:0,filter:'pending',loading:false};
async function loadAdminData(){
  if(!P.adminAuth||!isAdminEmail(P.adminAuth.email))return;
  ADM.loading=true;render();
  try{
    const reqs=await fb('verification_requests','GET',null,true);
    const [usrs,tks,reps]=await Promise.all([
      fb('users','GET',null,true).catch(()=>({})),
      fb('tickets','GET',null,true).catch(()=>({})),
      fb('reports','GET',null,true).catch(()=>({}))
    ]);
    ADM.reqs=reqs?Object.values(reqs).sort((a,b)=>(b.createdAt||0)-(a.createdAt||0)):[];
    ADM.reports=reps?Object.values(reps).sort((a,b)=>(b.createdAt||0)-(a.createdAt||0)):[];
    ADM.usersCount=usrs?Object.keys(usrs).length:0;
    ADM.ticketsCount=tks?Object.keys(tks).length:0;
  }catch(e){toast('Firebase Admin: '+(e.message||e))}
  ADM.loading=false;render();
}
V.admin=()=>{
  if(!P.adminAuth||!isAdminEmail(P.adminAuth.email)||!P.adminAuth.codeOk){
    return `<div class="profile-hero"><div><h1>🛡️ ${L('بوابة مدير النظام','System Admin Portal')}</h1><p class="small" style="opacity:.9">${L('مخصصة لمراجعة طلبات توثيق ذوي الهمم والطلاب وكبار السن وتأمين قاعدة البيانات.','Dedicated to reviewing Disability, Student & Senior verification requests.')}</p></div></div>
    <section class="card stack" style="max-width:520px;margin:0 auto">
      <h2>🔐 ${L('تسجيل دخول مدير النظام','Admin Sign In')}</h2>
      <label class="field">${L('البريد الإلكتروني للمدير','Admin Email')}<input class="input" id="adm-email" type="email" value="${ADMIN_EMAIL}"></label>
      <label class="field">${L('كلمة المرور (Firebase Auth)','Password')}<input class="input" id="adm-pass" type="password" placeholder="••••••"></label>
      <label class="field">${L('كود الشركة السري','Company Secret Code')}<input class="input num" id="adm-code" type="password" placeholder="TQ-ADMIN-2026"></label>
      <button class="btn red wide" data-act="adminLogin">${L('دخول لوحة المدير','Sign In to Admin Dashboard')}</button>
      <p class="small muted">${L('ملاحظة: لو دي أول مرة للمدير، هيتفعل الحساب تلقائياً في Firebase Auth عند إدخال كود الشركة الصحيح.','Note: First-time admin login auto-provisions the Firebase Auth account when the company code matches.')}</p>
    </section>`;
  }
  const pend=ADM.reqs.filter(r=>r.status==='pending').length;
  const appr=ADM.reqs.filter(r=>r.status==='approved').length;
  const shown=ADM.filter==='all'?ADM.reqs:ADM.reqs.filter(r=>r.status===ADM.filter);
  return `<div class="profile-hero"><div><h1>🛡️ ${L('لوحة تحكم مدير النظام','Admin Control Panel')}</h1><p class="small" style="opacity:.9">${esc(P.adminAuth.email)} · ${L('صلاحية موثقة بقواعد Firebase','Secured by Firebase Rules')}</p></div><div class="row"><button class="btn ghost" data-act="adminRefresh">🔄 ${L('تحديث','Refresh')}</button><button class="btn ghost" data-act="adminLogout">${L('خروج','Sign out')}</button></div></div>
  <div class="stats">
    <div class="stat"><b class="num">${pend}</b><span class="small">${L('طلبات قيد المراجعة','Pending Requests')}</span></div>
    <div class="stat"><b class="num">${appr}</b><span class="small">${L('طلبات مقبولة','Approved')}</span></div>
    <div class="stat"><b class="num">${ADM.usersCount}</b><span class="small">${L('المستخدمين في Firebase','Firebase Users')}</span></div>
    <div class="stat"><b class="num">${ADM.ticketsCount}</b><span class="small">${L('التذاكر في Firebase','Firebase Tickets')}</span></div>
  </div>
  <section class="card stack">
    <div class="row between"><h2>🪪 ${L('طلبات توثيق الفئات المستحقة','Tier Verification Requests')}</h2>
      <div class="tabs">${[['pending','قيد المراجعة','Pending'],['approved','مقبولة','Approved'],['rejected','مرفوضة','Rejected'],['all','الكل','All']].map(t=>`<button class="chip" data-admfilter="${t[0]}" aria-pressed="${ADM.filter===t[0]}">${L(t[1],t[2])}</button>`).join('')}</div>
    </div>
    ${ADM.loading?`<p class="muted">${L('جاري التحميل من Firebase...','Loading from Firebase...')}</p>`:''}
    ${!ADM.loading&&!shown.length?`<p class="muted">${L('لا توجد طلبات في هذه القائمة حالياً.','No requests in this list.')}</p>`:''}
    <div class="stack">${shown.map(r=>`<div class="card" style="border:1px solid var(--line);padding:14px">
      <div class="row between">
        <div><b>${esc(r.name||'—')}</b> · <span class="tag">${L(...(CAT_LABELS[r.requestedCategory]||CAT_LABELS.regular))}</span></div>
        <span class="tag ${r.status==='approved'?'g':r.status==='rejected'?'r':''}">${r.status==='approved'?L('مقبول ✓','Approved ✓'):r.status==='rejected'?L('مرفوض ✕','Rejected ✕'):L('قيد المراجعة ⏳','Pending ⏳')}</span>
      </div>
      <p class="small muted" style="margin:6px 0">${L('الموبايل','Phone')}: <span class="num">${esc(r.phone||'—')}</span> · ${L('البريد','Email')}: ${esc(r.email||'—')} · ${L('الرقم القومي','NID')}: <span class="num">${esc(r.nid||'—')}</span></p>
      <p class="small muted">${L('روبريك الكاميرا','Camera Rubric')}: ${r.rubricOk?'✓ مطابق':'—'} · ${new Date(r.createdAt||Date.now()).toLocaleString(L('ar-EG','en-GB'))}</p>
      ${r.status==='pending'?`<div class="row" style="margin-top:8px"><button class="btn green" data-approve="${esc(r.uid)}">✅ ${L('موافقة وتفعيل الفئة','Approve & Unlock Tier')}</button><button class="btn red" data-reject="${esc(r.uid)}">❌ ${L('رفض الطلب','Reject')}</button></div>`:''}
    </div>`).join('')}</div>
  </section>
  <section class="card stack">
    <div class="row between"><h2>🚨 ${L('بلاغات الركاب من المحطات','Passenger Station Reports')}</h2><span class="tag">${ADM.reports.length}</span></div>
    ${!ADM.reports.length?`<p class="muted">${L('لا توجد بلاغات مسجلة حالياً.','No reports submitted yet.')}</p>`:''}
    <div class="stack">${ADM.reports.map(r=>`<div class="card" style="border:1px solid var(--line);padding:12px">
      <div class="row between"><b>🚇 ${ST[r.station]?nm(r.station):esc(r.station||'—')}</b><span class="small muted">${new Date(r.createdAt||Date.now()).toLocaleString(L('ar-EG','en-GB'))}</span></div>
      <p style="margin:6px 0">${esc(r.details||'')}</p>
      <div class="row between small muted"><span>${L('الراسل','User')}: <span class="num">${esc(r.user_phone||'guest')}</span></span><button class="btn" style="padding:4px 10px" data-delrep="${esc(r.id)}">✓ ${L('تم الحل / حذف','Resolve')}</button></div>
    </div>`).join('')}</div>
  </section>`;
};
const adsCard=()=>`<section class="card stack"><div class="row between"><h2>📢 ${L('مساحة الإعلانات والتوعية','Ads & Rider Awareness')}</h2><span class="tag">${L('حملة توعوية','Campaign')}</span></div>
  <div class="ad-box" style="margin-bottom:10px"><video controls playsinline preload="metadata" poster="${IMG.adPoster}"><source src="${IMG.adVideo}" type="video/mp4"></video><div class="ad-cap"><b>${L('خليك إيجابي - خطوات صغيرة تغير حياتك وحياة الركاب','Stay Positive - Small steps make a big difference')}</b><p class="small muted">${L('فيديو توعوي لآداب استخدام المترو والحفاظ على سلامة الركاب.','Metro etiquette & passenger safety awareness video.')}</p></div></div>
  <div class="ad-box" style="padding:14px 16px;background:linear-gradient(135deg,rgba(200,16,46,.08),rgba(5,150,105,.08));border:1px solid rgba(200,16,46,.22)">
    <div class="row between" style="margin-bottom:8px"><b>🚀 ${L('المرحلة القادمة — التذكرة الموحدة','Next Phase — Unified Transit Ticketing')}</b><span class="tag" style="background:rgba(5,150,105,.14);color:var(--ok)">${L('قريباً','Coming Soon')}</span></div>
    <p class="small" style="margin:0 0 12px;line-height:1.6">${L('إطلاق حجز ودفع تذاكر <b>المونوريل</b> و<b>الأتوبيس الترددي السريع (BRT)</b> و<b>القطار الكهربائي الخفيف (LRT)</b> ضمن المرحلة القادمة من التطبيق بنفس المحفظة والكود الموحد.','Launching unified booking & payment for <b>Monorail</b>, <b>Bus Rapid Transit (BRT)</b>, and <b>Light Rail Transit (LRT)</b> in the next phase using the same wallet and pass.')}</p>
    <div style="display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(160px,1fr))">
      <div class="ad-box" style="background:var(--card)"><img src="${IMG.monorail}" alt="${L('المونوريل','Monorail')}" style="height:125px;object-fit:cover"><div class="ad-cap"><b>${L('المونوريل','Monorail')}</b><p class="small muted">${L('تذكرة موحدة — مرحلة قادمة','Unified pass — Next phase')}</p></div></div>
      <div class="ad-box" style="background:var(--card)"><img src="${IMG.brt}" alt="${L('الأتوبيس الترددي السريع BRT','Bus Rapid Transit (BRT)')}" style="height:125px;object-fit:cover"><div class="ad-cap"><b>${L('الأتوبيس الترددي (BRT)','Bus Rapid Transit (BRT)')}</b><p class="small muted">${L('تذكرة موحدة — مرحلة قادمة','Unified pass — Next phase')}</p></div></div>
      <div class="ad-box" style="background:var(--card)"><img src="${IMG.lrt}" alt="${L('القطار الكهربائي الخفيف LRT','Light Rail Transit (LRT)')}" style="height:125px;object-fit:cover"><div class="ad-cap"><b>${L('القطار الكهربائي الخفيف (LRT)','Light Rail Transit (LRT)')}</b><p class="small muted">${L('تذكرة موحدة — مرحلة قادمة','Unified pass — Next phase')}</p></div></div>
    </div>
  </div></section>`;
const combo=(k,label)=>`<div class="field combo"><label for="cb-${k}">${label}</label><input class="input" id="cb-${k}" data-combo="${k}" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="ls-${k}" value="${nm(U[k])}"><div class="list" id="ls-${k}" role="listbox" hidden></div></div>`;
const norm=s=>s.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[-\s.]/g,'');
function fillList(k,q){const el=$('#ls-'+k),n=norm(q);const hits=Object.values(ST).filter(s=>!n||norm(s.ar).includes(n)||norm(s.en).includes(n));
  el.innerHTML=hits.map((s,i)=>`<button type="button" role="option" class="opt ${i?'':'hi'}" data-pick="${k}" data-id="${s.id}"><span>${nm(s.id)}</span><span>${lineTags(s.id)}</span></button>`).join('')||`<p class="opt muted">${L('لا توجد محطة بهذا الاسم','No station matches')}</p>`;
  el.hidden=false;$('#cb-'+k).setAttribute('aria-expanded','true')}
const TICKETS=[[10,'#F9D64A','صفراء','Yellow','حتى 9 محطات','Up to 9 stations'],[12,'#7DD39B','خضراء','Green','10 – 16 محطة','10 – 16 stations'],[15,'#F5A9C4','وردية','Pink','17 – 23 محطة','17 – 23 stations'],[20,'#E8D8B5','بيج','Beige','أكثر من 23 محطة','More than 23 stations']];
const ticketCards=fare=>`<section class="card stack"><h2>${L('ألوان تذاكر الرحلة الواحدة','Single-trip ticket colours')}</h2><div class="tks">${TICKETS.map(t=>`<div class="tk ${fare===t[0]?'on':''}" style="background:${t[1]}"><span class="small">${L('تذكرة '+t[2],t[3]+' ticket')}</span><b class="num">${t[0]} ${L('ج.م','EGP')}</b><span class="small">${L(t[4],t[5])}</span><i>${L('بطاقة تعريف الفئة','Fare tier guide')}</i></div>`).join('')}</div></section>`;
V.book=()=>{
  if(!canUseMode(U.mode))U.mode='regular';
  const quick=U.mode==='quick',r=quick?null:route(U.from,U.to),p=price(r,U.mode);
  return `<h1>${L('حجز التذاكر الذكي','Smart ticket booking')}</h1>${authBanner()}<div class="grid">
  <section class="card stack">${combo('from',L('محطة القيام','Departure station'))}
    ${quick?'':`<button class="btn" data-act="swap">⇅ ${L('بدّل الاتجاه','Swap')}</button>${combo('to',L('محطة الوصول','Arrival station'))}`}
    <h3>${L('نوع التذكرة','Ticket mode')}</h3><div class="tabs">${Object.entries(MODES).map(([k,v])=>{const ok=canUseMode(k);return `<button class="chip" data-mode="${k}" aria-pressed="${U.mode===k}" ${ok?'':'title="'+L('يتطلب توثيق الفئة','Requires tier verification')+'"'}>${ok?'':'🔒 '}${L(...v)}</button>`}).join('')}</div>
    <p class="small muted">${quick?L('ادخل واخرج من نفس المحطة خلال 10 دقائق.','Enter and exit the same station within 10 minutes.'):U.mode==='pod'?L('موثق: خصم 50% لذوي الهمم.','Verified: 50% discount for People of Determination.'):U.mode==='free70'?L('موثق: السفر مجاني على الخطوط الثلاثة (70+ سنة).','Verified: Free travel on all 3 lines (70+).'):U.mode==='senior'?L('موثق: خصم 50% لكبار السن (60–69).','Verified: 50% senior discount (60–69).'):U.mode==='round'?L('رحلتان بخصم 10%.','Two trips with 10% off.'):L('الأسعار حسب عدد المحطات: 10 / 12 / 15 / 20 ج.م','Fares by station count: 10 / 12 / 15 / 20 EGP')}</p></section>
  <div class="stack">
    <section class="card stack"><h2>${L('حاسبة الأجرة','Fare calculator')}</h2>
    ${quick||r?`<div class="stats"><div class="stat"><b class="num">${money(p)}</b><span class="small">${L('السعر','price')}</span></div>${r?`<div class="stat"><b class="num">${r.stops}</b><span class="small">${L('محطات','stations')}</span></div><div class="stat"><b class="num">~${r.mins}</b><span class="small">${L('دقيقة','minutes')}</span></div><div class="stat"><b class="num">${r.changes.length}</b><span class="small">${L('تبديل خطوط','changes')}</span></div>`:''}</div>
    ${r?`<p>${r.changes.length?L('بدّل في: ','Change at: ')+r.changes.map(x=>`<span class="tag y">${nm(x)}</span>`).join(' '):L('رحلة مباشرة بدون تبديل','Direct ride, no change')}</p>
    <details><summary>${L('كل محطات الرحلة','All stations on this trip')}</summary><p class="small">${r.path.map(nm).join(L(' ← ',' → '))}</p></details>`:''}
    <div class="row"><button class="btn red" style="flex:1" data-act="checkout">${L('ادفع الآن','Checkout')} · ${money(p)}</button><button class="btn" data-act="speakRoute" aria-label="${L('اقرأ المسار بالصوت','Read route aloud')}">🔊 ${L('اقرأ لي المسار','Read route')}</button></div>`:`<p class="muted">${L('اختر محطتين مختلفتين.','Choose two different stations.')}</p>`}</section>
    ${adsCard()}
  </div></div>${ticketCards(r?r.fare:0)}`;
};

const CARD_LINES={
  '1':['الخط الأول (حلوان - المرج)','Line 1 (Blue)','linear-gradient(135deg,#1d4ed8,#1e3a8a)'],
  '2':['الخط الثاني (شبرا - المنيب)','Line 2 (Red)','linear-gradient(135deg,#dc2626,#991b1b)'],
  '3':['الخط الثالث (عدلي منصور - الكيت كات)','Line 3 (Green)','linear-gradient(135deg,#059669,#065f46)'],
  '1+2':['الخط الأول والثاني','Lines 1 & 2 (Blue + Red)','linear-gradient(135deg,#1d4ed8 0%,#1d4ed8 48%,#dc2626 52%,#dc2626 100%)'],
  '1+3':['الخط الأول والثالث','Lines 1 & 3 (Blue + Green)','linear-gradient(135deg,#1d4ed8 0%,#1d4ed8 48%,#059669 52%,#059669 100%)'],
  '2+3':['الخط الثاني والثالث','Lines 2 & 3 (Red + Green)','linear-gradient(135deg,#dc2626 0%,#dc2626 48%,#059669 52%,#059669 100%)'],
  '1+2+3':['جميع الخطوط (الأول والثاني والثالث)','All 3 Lines','linear-gradient(135deg,#1d4ed8 0%,#dc2626 50%,#059669 100%)']
};
const CARD_TYPES={
  student:['اشتراك طلاب','Student Pass'],
  regular:['اشتراك جمهور عادي','Public Pass'],
  senior:['اشتراك كبار السن (60–69)','Senior Pass (60–69)'],
  free70:['كارنيه 70 سنة فأكثر','70+ Free Pass'],
  pod:['كارنيه ذوي الهمم','Disability Pass'],
  wallet:['كارت المحفظة النقدية الذكي','Cash Wallet Smart Card']
};
function renderVisualMetroCard(mc){
  const ln=CARD_LINES[mc.line||'1']||CARD_LINES['1'];
  const tp=CARD_TYPES[mc.cardType||mc.category||'regular']||CARD_TYPES.regular;
  return `<div style="background:${ln[2]};color:#fff;border-radius:18px;padding:16px;box-shadow:0 12px 26px rgba(15,23,42,.24);position:relative;overflow:hidden;border:1px solid rgba(255,255,255,.22)">
    <div class="row between" style="align-items:center;margin-bottom:10px">
      <div style="background:rgba(255,255,255,.95);padding:4px 8px;border-radius:10px;display:inline-flex;align-items:center;gap:6px">
        <img src="${IMG.tq}" alt="TransQuick" style="height:24px;width:auto;object-fit:contain">
        <span style="width:1px;height:18px;background:#cbd5e1"></span>
        <img src="${IMG.metroLogo}" alt="Cairo Metro" style="height:24px;width:auto;object-fit:contain">
      </div>
      <div style="background:rgba(255,255,255,.95);padding:3px 7px;border-radius:10px;display:inline-flex;align-items:center">
        <img src="${IMG.motLogo}" alt="Ministry of Transport" style="height:24px;width:auto;object-fit:contain">
      </div>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px">
      <span style="background:rgba(15,23,42,.45);padding:3px 9px;border-radius:999px;font-size:.78rem;font-weight:700">🎫 ${L(tp[0],tp[1])}</span>
      <span style="background:rgba(255,255,255,.22);padding:3px 9px;border-radius:999px;font-size:.78rem;font-weight:700">🚇 ${L(ln[0],ln[1])}</span>
    </div>
    <div class="num" style="font-size:1.3rem;font-weight:800;letter-spacing:1.5px;margin:6px 0">${esc(mc.id)}</div>
    <div class="row between small" style="opacity:.95">
      <span><b>${esc(mc.holder)}</b></span>
      <span>${L('صالح حتى','Valid thru')}: <b class="num">${esc(mc.until)}</b></span>
    </div>
  </div>`;
}
function metroCardBox(){
  const mc=P.metroCard;
  if(!mc)return `<section class="card stack"><h2>💳 ${L('كارنيه المترو الشخصي (NFC)','Personal Metro Card (NFC)')}</h2><p class="small muted">${L('اربط كارنيه المترو الخاص بك بالموقع واختر نوعه والخط التابع له لتظهر صورة الكارنيه وتستخدمه عبر NFC.','Link your Metro Card, pick its type and line(s) to preview your card and tap via NFC.')}</p><div class="row"><button class="btn green" data-act="addcard">+ ${L('إضافة كارنيه المترو','Link Metro Card')}</button><button class="btn" data-act="realnfc">📡 ${L('قراءة NFC حقيقي (أندرويد)','Read Real NFC (Android)')}</button></div></section>`;
  return `<section class="card stack"><div class="row between"><b>💳 ${L('كارنيه المترو الشخصي (NFC)','Personal Metro Card (NFC)')}</b><span class="tag g">✓ ${L('مفعّل NFC','NFC Active')}</span></div>
  ${renderVisualMetroCard(mc)}
  <div class="row"><button class="btn green" style="flex:1" data-act="gatecard">📲 ${L('استخدم الكارنيه كـ NFC','Tap Card via NFC')}</button><button class="btn" data-act="addcard">✏️ ${L('تعديل','Edit')}</button><button class="btn ghost" data-act="removecard">${L('إزالة','Remove')}</button></div></section>`;
}
V.ticket=()=>{
  const t=P.ticket,ok=live(t),[c,s]=status(t);
  return `<h1>${L('تذكرتي','My ticket')}</h1><div class="grid"><section class="card bright stack">
  <div class="row between">${brand()}<span class="tag ${c}">${s}</span></div>${routeHtml(t)}
  ${ok?`${passSwitch()}${passBody()}
  <div class="row" style="justify-content:center"><span class="tag g">✓ ${L('تعمل بدون إنترنت','Offline ready')}</span><span class="tag">${modeName(t.mode)}</span><span class="tag">${L('رحلات متبقية','Trips left')}: ${t.left}</span></div>
  <p class="num">${t.id} · <span data-timer>${clock(t.exp-Date.now())}</span></p>
  <div class="row"><button class="btn" style="flex:1" data-act="full">⛶ ${L('ملء الشاشة بإضاءة كاملة','Full-screen bright pass')}</button><button class="btn" data-act="speakTicket">🔊 ${L('اقرأ التذكرة','Read ticket')}</button></div>
  ${t.status==='ready'&&t.mode!=='emergency'?`<button class="btn ghost" style="color:var(--bad);border-color:var(--bad)" data-act="refund">↩️ ${L('إلغاء واسترجاع قيمة التذكرة للمحفظة','Cancel & Refund to Wallet')}</button>`:''}`:`<p>${L('التذكرة لم تعد صالحة.','This ticket is no longer valid.')}</p><button class="btn red" data-go="book">${L('احجز تذكرة جديدة','Book a new ticket')}</button>`}
  </section>
  <div class="stack">${metroCardBox()}
  <section class="card stack"><h2>${L('بوابة الدخول والخروج','Gate Scanner')}</h2><p class="muted">${L('جرّب الدخول ثم الخروج، وشاهد خصم الرحلة وإشعار الرفيق الآمن.','Try entry, then exit. See the trip deduct and the Safe Commute Buddy message.')}</p>
  <button class="btn red wide" data-act="gate">${L('مرور من البوابة','Scan at Gate')}</button>
  ${sw('buddy',L('الرفيق الآمن','Safe Commute Buddy'),'')}${sw('alert',L('تنبيه قبل محطتي','Arrival alert'),'')}</section></div></div>`;
};
function gateBeep(ok=true){
  try{
    const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
    const ctx=new C(),now=ctx.currentTime;
    const tone=(freq,start,dur)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type=ok?'sine':'sawtooth';o.frequency.setValueAtTime(freq,start);g.gain.setValueAtTime(0.14,start);g.gain.exponentialRampToValueAtTime(0.001,start+dur);o.connect(g);g.connect(ctx.destination);o.start(start);o.stop(start+dur)};
    if(ok){tone(880,now,0.09);tone(1320,now+0.1,0.14)}else{tone(220,now,0.22)}
  }catch(e){}
}
async function scanRealNfc(){
  if(!('NDEFReader' in window))return toast(L('ميزة Web NFC الحقيقية تعمل على متصفح Chrome في هواتف أندرويد عبر رابط HTTPS (مثل GitHub Pages).','Real Web NFC works on Android Chrome over HTTPS (e.g. GitHub Pages).'));
  try{
    const ndef=new NDEFReader();await ndef.scan();
    toast(L('قرّب كارنيه المترو من ظهر الموبايل الآن...','Hold your Metro Card near the back of your phone...'));
    ndef.onreading=ev=>{
      const serial=(ev.serialNumber||'NFC-'+newId().slice(3)).toUpperCase();
      const ct=(P.user&&P.user.category)||'regular';
      P.metroCard={id:serial,holder:P.user?P.user.name:L('راكب مترو','Metro Rider'),category:ct,cardType:ct,line:(P.metroCard&&P.metroCard.line)||'1',until:'12/27'};syncUser();
      gateBeep(true);navigator.vibrate&&navigator.vibrate([60,40,60]);
      save();render();notify(L(`تمت قراءة الكارت عبر NFC الحقيقي: ${serial}`,`Real NFC card read: ${serial}`));
    };
  }catch(e){toast(L('تعذر تشغيل قارئ NFC، تأكد من تفعيل NFC في إعدادات الهاتف','Could not start NFC reader; check phone NFC settings'))}
}
function gateModal(){
  const t=P.ticket,out=t.status==='in';
  modal(`<div class="row between">${brand()}<b>${out?L('بوابة الخروج','Exit gate'):L('بوابة الدخول','Entry gate')}</b></div>
  <div class="gate" id="gate"><div class="post" style="left:0"></div><div class="flap a"></div><div class="flap b"></div><div class="post" style="right:0"></div></div>
  <p id="gmsg" style="text-align:center;font-weight:700" role="status">${L('المس التذكرة على القارئ','Tap your ticket on the reader')}</p><div id="gsms"></div>
  <button class="btn red wide" id="tapbtn" data-act="tap">📲 ${L('المس التذكرة','Tap ticket')}</button>`);
}
function waLink(phone,text){
  const p=(phone||'').replace(/\D/g,'');
  const num=p.startsWith('01')&&p.length===11?'2'+p:p;
  return num?`https://wa.me/${num}?text=${encodeURIComponent(text)}`:`https://wa.me/?text=${encodeURIComponent(text)}`;
}
function tap(){
  const t=P.ticket,g=$('#gate'),msg=$('#gmsg');
  if(!live(t)){gateBeep(false);g.classList.remove('no');void g.offsetWidth;g.classList.add('no');msg.textContent=L('لا توجد رحلة صالحة. احجز تذكرة جديدة.','No valid trip. Book a new ticket.');return}
  const entering=t.status==='ready',at=entering?t.from:(t.mode==='quick'?t.from:t.mode==='emergency'?null:t.to);
  const where=at?nm(at):L('محطة الوصول','your destination');
  if(entering){t.left--;t.status='in';P.trips++;P.points+=10;if(t.mode==='quick')t.exp=Date.now()+600e3}
  else if(t.left>0){t.status='ready';[t.from,t.to]=[t.to,t.from];t.exp=Date.now()+7200e3}
  else t.status='used';
  if(entering)log('trip',`دخول محطة ${ST[at].ar}`,`Entered ${ST[at].en}`);else log('trip','خروج من المترو','Left the metro');
  gateBeep(true);g.classList.add('open');$('#tapbtn').disabled=true;
  msg.textContent='✓ '+L('تم المرور بنجاح - رحلة سعيدة','Passed successfully. Have a nice trip!');
  navigator.vibrate&&navigator.vibrate(80);
  if(P.buddy){const tm=new Date().toLocaleTimeString(L('ar-EG','en-GB'),{hour:'2-digit',minute:'2-digit'});
    const text=entering?L(`دخلت محطة ${where} بأمان.`,`I entered ${where} station safely.`):L(`خرجت من محطة ${where} بأمان.`,`I left ${where} station safely.`);
    const fullMsg=`عدّي: ${text} (${tm})`;
    $('#gsms').innerHTML=`<p class="small muted">${L('إبلاغ','Notify')} ${esc(P.guardian||L('ولي الأمر','guardian'))}</p><div class="sms">${esc(fullMsg)}</div><a class="btn green wide" style="margin-top:8px;display:block;text-align:center;text-decoration:none" target="_blank" rel="noopener" href="${waLink(P.guardianPhone,fullMsg)}">📲 ${L('إرسال عبر واتساب الآن','Send via WhatsApp now')}</a>`}
  if(entering&&P.alert&&t.mode!=='quick'&&t.mode!=='emergency'){const r=route(t.from,t.to);if(r&&r.stops>1){const prev=r.path[r.path.length-2];setTimeout(()=>notify(L(`🔔 وصلت ${nm(prev)}، محطتك هي التالية`,`🔔 At ${nm(prev)}, your station is next`)),2500)}}
  syncTicket(P.ticket);syncUser();save();render();
}

/* ---------- map ---------- */
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h};
const LINES={1:[IDS(L1)],2:[IDS(L2)],3:[IDS(L3),['Kit Kat',...IDS(B1)],['Kit Kat',...IDS(B2)]]};
const ANCH=[[IDS(L1),{Helwan:[330,700],Sadat:[270,420],Nasser:[305,375],'Al-Shohadaa':[315,300],'New El-Marg':[545,35]}],
 [IDS(L2),{'Shubra El-Kheima':[230,45],'Al-Shohadaa':[315,300],Attaba:[375,375],Sadat:[270,420],'Cairo University':[150,505],'El-Mounib':[170,690]}],
 [LINES[3][0],{'Adly Mansour':[580,150],Attaba:[375,375],Nasser:[305,375],'Kit Kat':[170,370]}],
 [LINES[3][1],{'Kit Kat':[170,370],'Rod El-Farag Axis':[40,215]}],
 [LINES[3][2],{'Kit Kat':[170,370],'El-Tawfikia':[100,385],'Boulak El-Dakrour':[85,470],'Cairo University':[150,505]}]];
function schematic(){
  const col=[1,2,3,3,3];let lines='',dots={};
  ANCH.forEach(([ids,a],n)=>{const keys=ids.map((id,i)=>a[id]?i:-1).filter(i=>i>=0);
    const pts=ids.map((id,i)=>{const hi=keys.find(k=>k>=i),lo=[...keys].reverse().find(k=>k<=i),A=a[ids[lo]],B=a[ids[hi]],f=hi===lo?0:(i-lo)/(hi-lo);const p=[A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f];dots[id]=p;return p});
    lines+=`<polyline points="${pts.join(' ')}" fill="none" stroke="var(--l${col[n]})" stroke-width="${U.line===col[n]?8:4}" opacity="${U.line===col[n]?1:.4}" stroke-linejoin="round"/>`});
  const circles=Object.entries(dots).map(([id,p])=>{const x=ST[id].lines.length>1,on=U.station===id;return `<circle cx="${p[0]}" cy="${p[1]}" r="${on?10:x?7:4.5}" fill="${on?'var(--amber)':'var(--card)'}" stroke="var(--fg)" stroke-width="2" data-station="${id}" style="cursor:pointer"><title>${nm(id)}</title></circle>`}).join('');
  const labels=[['Helwan',10,4],['New El-Marg',-50,-14],['Shubra El-Kheima',-40,-14],['El-Mounib',10,12],['Adly Mansour',-60,-14],['Rod El-Farag Axis',-25,-14],['Sadat',-52,16],['Attaba',6,20],['Al-Shohadaa',10,0],['Cairo University',14,8],['Kit Kat',-10,-12]].map(([id,x,y])=>`<text x="${dots[id][0]+x}" y="${dots[id][1]+y}">${nm(id)}</text>`).join('');
  return `<svg viewBox="-25 0 665 720" role="img" aria-label="${L('رسم تخطيطي لخطوط المترو','Schematic metro map')}">${lines}${circles}${labels}</svg>`;
}
V.map=()=>{
  const id=U.station;
  const lift=hash(id)%7===0,esc_=hash(id+'e')%5===0;
  const lineNames=[L('الخط الأول · الأزرق (حلوان ← المرج الجديدة)','Line 1 · Blue (Helwan – New El-Marg)'),L('الخط الثاني · الأحمر (شبرا الخيمة ← المنيب)','Line 2 · Red (Shubra El-Kheima – El-Mounib)'),L('الخط الثالث · الأخضر (عدلي منصور ← الكيت كات والفروع)','Line 3 · Green (Adly Mansour – Kit Kat & Branches)')];
  const list=LINES[U.line].map((seg,k)=>(k?`<h3 style="margin:10px 0 4px">${k===1?L('فرع محور روض الفرج','Rod El-Farag branch'):L('فرع جامعة القاهرة','Cairo University branch')}</h3>`:'')+(k?seg.slice(1):seg).map(s=>`<button class="st ${s===id?'on':''}" data-station="${s}"><i style="background:var(--l${U.line})"></i><span>${nm(s)} ${ST[s].lines.length>1?`<span class="tag y">${L('تبديل','Change')}</span>`:''}</span></button>`).join('')).join('');
  return `<div class="line-theme lt${U.line} stack">
  <div class="line-hero"><div><h1>${L('دليل الخطوط والمحطات','Lines and stations guide')}</h1><p class="small" style="opacity:.9">${lineNames[U.line-1]}</p></div><span class="tag" style="background:rgba(255,255,255,.2);color:#fff">${L('لون الخط','Line theme')} ${U.line}</span></div>
  <div class="lines">${[1,2,3].map(l=>`<button class="lcard" data-line="${l}" aria-pressed="${U.line===l}" style="border-color:var(--l${l})"><img src="${IMG['t'+l]}" alt="${L('قطار الخط '+l,'Line '+l+' train')}"><span style="background:var(--l${l})">${L(['الخط الأول · الأزرق','الخط الثاني · الأحمر','الخط الثالث · الأخضر'][l-1],['Line 1 · Blue','Line 2 · Red','Line 3 · Green'][l-1])}</span></button>`).join('')}</div>
  <section class="card line-accent stack"><div class="row between"><h2>${nm(id)} ${lineTags(id)}</h2><span class="tag g">${L('متاح الآن','Live')}</span></div>
   <div class="row"><span class="tag ${lift?'r':'g'}">🛗 ${L('المصعد','Elevator')}: ${lift?L('خارج الخدمة','Out of service'):L('يعمل','Working')}</span><span class="tag ${esc_?'y':'g'}">↗ ${L('السلم المتحرك','Escalator')}: ${esc_?L('صيانة','Maintenance'):L('يعمل','Working')}</span></div>
   <div class="row"><button class="btn" data-act="setfrom">${L('ابدأ من هنا','Start here')}</button><button class="btn line-btn" data-act="setto">${L('روح هنا','Go here')}</button></div></section>
  <div class="grid"><section class="card line-accent mapbox">${schematic()}<p class="small muted">${L('رسم تخطيطي ليس بمقياس رسم. اضغط على أي محطة.','Schematic, not to scale. Tap any station.')}</p></section><section class="card line-accent stations">${list}</section></div></div>`;
};

/* ---------- wallet ---------- */
const METHODS=[['فودافون كاش','Vodafone Cash','📱'],['إنستاباي','InstaPay','⚡'],['ميزة','Meeza','💳'],['ماستركارد','Mastercard','💳'],['فيزا','Visa','💳']];
const Z=[['مرحلة واحدة','1 zone'],['مرحلتان','2 zones'],['3 أو 4 مراحل','3 or 4 zones'],['5 أو 6 مراحل','5 or 6 zones']];
const LN=[['خطّان','2 lines'],['3 خطوط','3 lines']];
const SUBS=[
 {n:['طلاب وذوي الهمم · ربع سنوي','Students and People with Disabilities · quarterly'],d:['3 شهور / 180 رحلة، بين محطة السكن ومحطة الدراسة فقط','3 months / 180 trips, only between home and school stations'],o:Z,p:[150,200,250,300]},
 {n:['الجمهور · شهري','General public · monthly'],d:['60 رحلة على الخطوط الثلاثة','60 trips across all 3 lines'],o:Z,p:[390,440,510,600]},
 {n:['الجمهور · ربع سنوي','General public · quarterly'],d:['3 شهور / 180 رحلة على الخطوط الثلاثة','3 months / 180 trips across all 3 lines'],o:Z,p:[1045,1190,1250,1670]},
 {n:['الجمهور · سنوي','General public · annual'],d:['12 شهر، حسب عدد الخطوط','12 months, priced by number of lines'],o:LN,p:[5100,6400]},
 {n:['كبار السن 60–69 · شهري','Seniors 60–69 · monthly'],d:['60 رحلة','60 trips'],o:Z,p:[275,350,415,470]}];
const pick=SUBS.map(()=>0);
function subsView(){
  return `<section class="card stack"><div class="row between"><h2>💳 ${L('كارت الاشتراك الخاص بك','Your subscription card')}</h2><span class="tag g">✓ ${L('مفعّل','Active')}</span></div>
  <p>${P.sub?`<span class="tag g">${L('نشط','Active')}</span> ${L(...SUBS[P.sub.i].n)} · ${L(...SUBS[P.sub.i].o[P.sub.o])} · ${L('حتى','until')} ${new Date(P.sub.until).toLocaleDateString(L('ar-EG','en-GB'))}`:L('اختر الباقة لتجديد اشتراكك.','Choose a plan to renew your pass.')}</p>
  <p class="small muted">${L('الموقع للتجديد فقط. إصدار كارت جديد يتم من المحطة: 80 ج.م (صالح 5 سنوات) + استمارة 5 ج.م للشهري والربع سنوي أو 10 ج.م للسنوي.','Renewals only here. New cards are issued at stations: 80 EGP (valid 5 years) plus a form fee of 5 EGP (monthly or quarterly) or 10 EGP (annual).')}</p></section>
  <div class="grid">${SUBS.map((s,i)=>`<section class="card stack"><h2>${L(...s.n)}</h2><p class="small muted">${L(...s.d)}</p>
   <select class="input" id="plan-${i}" data-plan="${i}" aria-label="${L('المراحل أو الخطوط','Zones or lines')}">${s.o.map((o,k)=>`<option value="${k}" ${pick[i]===k?'selected':''}>${L(...o)} · ${money(s.p[k])}</option>`).join('')}</select>
   <div class="num" style="font-size:1.7rem;font-weight:800">${money(s.p[pick[i]])}</div><button class="btn red" data-renew="${i}">${L('جدّد الاشتراك','Renew pass')}</button></section>`).join('')}
  <section class="card stack"><h2>${L('كبار السن 60–69 · ربع سنوي','Seniors 60–69 · quarterly')}</h2><div class="num" style="font-size:1.5rem;font-weight:800">${L('من 825 إلى 1,270 ج.م','825 to 1,270 EGP')}</div><p class="small muted">${L('السعر حسب المراحل. التجديد من شباك المحطة.','Depends on zones. Renew at a station window.')}</p></section>
  <section class="card stack"><h2>${L('70 سنة فأكثر','Aged 70 and over')}</h2><div class="num" style="font-size:1.5rem;font-weight:800;color:var(--ok)">${L('مجاناً','Free')}</div><p class="small muted">${L('على الخطوط الثلاثة.','On all three lines.')}</p></section></div>`;
}
let renewing=null;
function renewModal(i,o){
  if(i===4&&(!P.user||P.user.category!=='senior')){authModal(L('اشتراك كبار السن يتطلب توثيق الهوية والسن (60–69 سنة).','Senior subscription requires ID and age verification (60–69).'));return}
  if(i===0&&!P.user){authModal(L('اشتراك الطلاب وذوي الهمم يتطلب تسجيل الدخول وتوثيق الهوية.','Student/Disability pass requires ID verification.'));return}
  if(o!==undefined)pick[i]=o;
  const s=SUBS[i];renewing={i,o:pick[i]};
  modal(`<h2>${L('تجديد الاشتراك','Renew pass')}</h2><p>${L(...s.n)} · ${L(...s.o[pick[i]])}</p><div class="num" style="font-size:1.6rem;font-weight:800">${money(s.p[pick[i]])}</div>
  <label class="field">${L('طريقة الدفع','Pay with')}<select class="input" id="paywith"><option value="w">👛 ${L('المحفظة','Wallet')} (${money(P.balance)})</option>${METHODS.map((m,k)=>`<option value="${k}">${m[2]} ${L(m[0],m[1])}</option>`).join('')}</select></label>
  <p class="small muted">${L('تأكيد فوري وتحديث لصلاحية الكارت.','Instant confirmation and pass renewal.')}</p><button class="btn red" data-act="renew">${L('أكد التجديد','Confirm renewal')}</button>`);
}
function payFields(m){
  if(m===0)return `<label class="field">${L('رقم فودافون كاش (11 رقم)','Vodafone Cash number (11 digits)')}<input class="input num" id="pm-vc" type="tel" maxlength="11" placeholder="01012345678"></label>`;
  if(m===1)return `<label class="field">${L('بريد أو عنوان إنستاباي (IPA)','InstaPay email or address (IPA)')}<input class="input" id="pm-ip" type="email" placeholder="name@instapay"></label>`;
  return `<div class="stack" style="gap:8px">
    <label class="field">${L('رقم الكارت (16 رقم)','Card number (16 digits)')}<input class="input num" id="pm-cn" maxlength="19" placeholder="5264 1234 5678 9012"></label>
    <label class="field">${L('اسم صاحب الكارت','Cardholder name')}<input class="input" id="pm-ch" placeholder="${L('الاسم كما على الكارت','Name on card')}"></label>
    <div class="row"><label class="field" style="flex:1">${L('تاريخ الانتهاء','Expiry')}<input class="input num" id="pm-ce" maxlength="5" placeholder="08/28"></label>
    <label class="field" style="flex:1">CVV<input class="input num" id="pm-cv" type="password" maxlength="3" placeholder="123"></label></div>
  </div>`;
}
function validPay(m){
  if(m===0){const v=($('#pm-vc')?.value||'').trim();if(!isPhone(v)){toast(L('أدخل رقم فودافون كاش صحيح (11 رقم)','Enter a valid 11-digit Vodafone Cash number'));return false}}
  else if(m===1){const v=($('#pm-ip')?.value||'').trim();if(!/^[^\s@]+@[^\s@]+/.test(v)){toast(L('أدخل إيميل أو عنوان إنستاباي صحيح','Enter a valid InstaPay email/address'));return false}}
  else{
    const cn=($('#pm-cn')?.value||'').replace(/\s+/g,''),ch=($('#pm-ch')?.value||'').trim(),ce=($('#pm-ce')?.value||'').trim(),cv=($('#pm-cv')?.value||'').trim();
    if(!/^\d{16}$/.test(cn)){toast(L('أدخل رقم كارت صحيح (16 رقم)','Enter a valid 16-digit card number'));return false}
    if(!ch){toast(L('أدخل اسم صاحب الكارت','Enter cardholder name'));return false}
    if(!/^\d{2}\/\d{2}$/.test(ce)){toast(L('أدخل تاريخ انتهاء صحيح (MM/YY)','Enter expiry as MM/YY'));return false}
    if(!/^\d{3}$/.test(cv)){toast(L('أدخل رمز CVV من 3 أرقام','Enter a 3-digit CVV'));return false}
  }
  return true;
}
V.wallet=()=>{
  const tabs=[['wallet','المحفظة','Wallet'],['family','ربط العائلة','Family Link'],['subs','الاشتراكات','Subscriptions'],['calc','أوفرلك إيه؟','Savings calculator'],['log','السجل','History']];
  let body='';
  if(U.wtab==='wallet')body=`<div class="grid"><section class="card stack"><h2>${L('شحن المحفظة','Top up')}</h2>
    <div class="tabs">${[50,100,200,500].map(a=>`<button class="chip" data-amt="${a}" aria-pressed="${U.amt===a}">${a}</button>`).join('')}</div>
    <label class="field">${L('المبلغ (ج.م)','Amount (EGP)')}<input class="input num" type="number" id="amt" min="10" max="2000" value="${U.amt}"></label>
    <div class="tabs">${METHODS.map((m,i)=>`<button class="chip" data-method="${i}" aria-pressed="${U.method===i}"><span aria-hidden="true">${m[2]}</span> ${L(m[0],m[1])}</button>`).join('')}</div>
    ${payFields(U.method)}
    <button class="btn red" data-act="topup">${L('اشحن الآن','Top up now')}</button><p class="small muted">${L('معاملة مشفرة وآمنة لشحن محفظتك فوراً.','Encrypted & instant wallet top-up.')}</p></section>
    <section class="card stack"><h2>🎁 ${L('أرسل رحلة هدية','Gift a Ride')}</h2><label class="field">${L('اسم صديقك','Friend\'s name')}<input class="input" id="gname"></label>
    <label class="field">${L('رقم موبايل صديقك','Friend\'s mobile number')}<input class="input num" id="gphone" type="tel" maxlength="11" placeholder="01012345678"></label>
    <label class="field">${L('قيمة التذكرة','Ticket value')}<select class="input" id="gval">${[10,12,15,20].map(v=>`<option value="${v}">${money(v)}</option>`).join('')}</select></label>
    <button class="btn green" data-act="gift">${L('أرسل الهدية للموبايل','Send gift to mobile')}</button></section></div>`;
  if(U.wtab==='family')body=`<div class="grid">${P.family.map((f,i)=>`<section class="card stack"><div class="row between"><div><h2>👤 ${esc(L(f.n,f.e))}</h2>${f.phone?`<span class="small muted num">📱 ${esc(f.phone)}</span>`:''}</div><b class="num">${money(f.b)}</b></div><div class="row">${[10,20,50].map(a=>`<button class="btn" data-send="${i}" data-v="${a}">+${a}</button>`).join('')}<button class="btn" data-remove="${i}">${L('إزالة','Remove')}</button></div></section>`).join('')}
    <section class="card stack"><h2>${L('إضافة فرد للعائلة','Add a family member')}</h2><label class="field">${L('الاسم','Name')}<input class="input" id="fname"></label><label class="field">${L('رقم الموبايل (11 رقم)','Mobile number (11 digits)')}<input class="input num" id="fphone" type="tel" maxlength="11" placeholder="01012345678"></label><p class="small muted">${L('هيوصله كود تحقق متغير على موبايله لتأكيد الإضافة.','A dynamic verification code will be sent to their mobile.')}</p><button class="btn red" data-act="addfam">${L('إرسال كود التحقق','Send verification code')}</button></section></div>`;
  if(U.wtab==='subs')body=subAlert()+subsView();
  if(U.wtab==='calc')body=calcView();
  if(U.wtab==='log')body=logView();
  return `<h1>${L('المحفظة والاشتراكات','Wallet and subscriptions')}</h1><section class="card navy"><span>${L('الرصيد','Balance')}</span><div class="bal num">${money(P.balance)}</div></section>
  <div class="tabs">${tabs.map(t=>`<button class="chip" data-wtab="${t[0]}" aria-pressed="${U.wtab===t[0]}">${L(t[1],t[2])}</button>`).join('')}</div>${body}`;
};
function spend(v){if(P.balance<v){toast(L('الرصيد غير كافٍ. اشحن المحفظة أولاً.','Not enough balance. Top up first.'));return false}P.balance-=v;save();syncUser();return true}



V.prefs=()=>`<h1>${L('الإعدادات وسهولة الوصول','Settings and accessibility')}</h1><div class="grid">
  <section class="card stack"><h2>${L('حجم الخط','Font size')}</h2><div class="tabs">${[['عادي','Normal'],['كبير','Large'],['كبير جداً','Extra Large']].map((f,i)=>`<button class="chip" data-font="${i+1}" aria-pressed="${P.font===i+1}">${L(...f)}</button>`).join('')}</div>
  <label class="sw"><b>${L('الوضع الداكن','Dark mode')}</b><input type="checkbox" id="sw-dark" data-sw="dark" ${isDark()?'checked':''}></label>${sw('hc',L('تباين عالي','High contrast'),'')}</section>
  <section class="card"><h2>${L('مساعدة وأسئلة شائعة','Help and FAQ')}</h2>${[
   ['إزاي أسعار التذاكر بتتحسب؟','How are fares calculated?','حتى 9 محطات 10 ج.م، حتى 16 محطة 12، حتى 23 محطة 15، وأكثر من ذلك 20.','Up to 9 stations 10 EGP, up to 16: 12, up to 23: 15, beyond that 20.'],
   ['إيه هي تذكرة الطوارئ؟','What is the Emergency Pass?','رحلة واحدة لما الرصيد لا يكفي، وتُخصم من أول شحن.','One ride when your balance is short, repaid at your next top-up.'],
   ['هل كود التذكرة بيتغير؟','Does the ticket code change?','لا. كود QR وبيانات NFC ثابتة لكل تذكرة.','No. The QR code and NFC data stay the same for each ticket.'],
   ['إزاي أشحن المحفظة؟','How do I top up?','من تبويب المحفظة اختر فودافون كاش أو إنستاباي أو البطاقة البنكية.','From Wallet, choose Vodafone Cash, InstaPay, or a bank card.']].map(q=>`<details><summary>${L(q[0],q[1])}</summary><p>${L(q[2],q[3])}</p></details>`).join('')}</section>
  <section class="card stack"><h2>${L('التطبيق والإدارة','App & Administration')}</h2><button class="btn" data-act="replay">⟲ ${L('إعادة المقدمة','Replay intro')}</button><button class="btn red" data-go="admin">🛡️ ${L('بوابة مدير النظام','Admin Portal')}</button><button class="btn" data-act="reset">${L('إعادة ضبط البيانات','Reset app data')}</button></section></div>`;

const contactFooter=()=>`<button class="mascot-fab" data-act="tutorial" aria-label="${L('جولة ذكية مع عدّي','AI Metro Guide Tour')}"><img src="${IMG.mascot}" alt="Metro Guide"><span>🤖 ${L('اسأل عدّي (جولة صوتية)','AI Guide')}</span></button>
<footer class="card stack" style="margin-top:8px">
  <div class="row between"><div class="row" style="align-items:center;gap:8px"><img src="${IMG.motLogo}" alt="Ministry of Transport" style="height:30px;width:auto;background:#fff;padding:2px 6px;border-radius:8px"><h2>📬 ${L('تواصل معنا','Contact Us')}</h2></div><a class="tag g" style="text-decoration:none" href="mailto:transquick123@gmail.com">✉️ transquick123@gmail.com</a></div>
  <div class="row">
    <a class="btn" style="text-decoration:none" target="_blank" rel="noopener" href="https://www.instagram.com/trans_quick_001?cnvx=MXF4OXk1ODEzYTc3cg==">📸 ${L('إنستجرام','Instagram')}</a>
    <a class="btn" style="text-decoration:none" target="_blank" rel="noopener" href="https://www.tiktok.com/@trans.quick?_r=1&_t=ZS-9CBECgSH5jL">🎵 ${L('تيك توك','TikTok')}</a>
  </div>
  <div class="row between"><p class="small muted">${L('عدّي TransQuick · تذكرتك في لمسة','عدّي TransQuick · Pass.. Your Ticket in a Touch')}</p><button class="btn" style="padding:4px 10px;font-size:.8rem" data-go="admin">🛡️ ${L('بوابة المدير','Admin')}</button></div>
</footer>`;
function render(){
  const focus=document.activeElement&&document.activeElement.id;
  const needAuth=!(P.auth&&P.user)&&page()!=='admin';
  document.body.classList.toggle('locked-auth',needAuth);
  header();navs();
  $('#main').innerHTML=needAuth?renderAuthGate():(V[page()]()+contactFooter());
  tick();
  if(focus&&!$('#layer').innerHTML){const el=document.getElementById(focus);el&&el.focus({preventScroll:true})}
}
function tick(){
  document.querySelectorAll('[data-timer]').forEach(e=>e.textContent=clock(P.ticket.exp-Date.now()));
}

/* ---------- checkout ---------- */
let order=null;
function checkout(){
  const quick=U.mode==='quick',r=quick?null:route(U.from,U.to),p=price(r,U.mode);if(!quick&&!r)return;
  const extra=(Math.floor(p/5)+1)*5-p;
  order={from:U.from,to:quick?U.from:U.to,mode:U.mode,p,extra};
  modal(`<h2>${L('تأكيد الدفع','Confirm payment')}</h2>${routeHtml(order)}<div class="row between"><span>${L(...MODES[U.mode])}</span><b class="num">${money(p)}</b></div>
  <label class="sw"><span><b>${L('تبرع بباقي الفكة','Round up for charity')}</b><br><span class="small muted">+${money(extra)} (${L('إضافة اختيارية','optional')})</span></span><input type="checkbox" id="donate"></label>
  <select class="input" id="charity" aria-label="${L('الجهة','Charity')}"><option value="0">${L('مستشفى 57357','57357 Hospital')}</option><option value="1">${L('بنك الطعام','Food Bank')}</option></select>
  <p class="small muted">${L('الدفع من رصيد المحفظة','Paid from wallet balance')}: ${money(P.balance)}</p>
  ${live(P.ticket)?`<p class="small" style="color:var(--bad)">${L('ستحل هذه التذكرة محل تذكرتك الحالية.','This replaces your current ticket.')}</p>`:''}
  <button class="btn red" data-act="pay">${L('ادفع واصدر التذكرة','Pay and issue ticket')}</button>`);
}
const newId=()=>'TQ-'+Math.floor(10000+Math.random()*89999);
function pay(){
  const o=order,total=o.p+($('#donate').checked?o.extra:0);if(!spend(total))return;
  P.ticket={from:o.from,to:o.to,mode:o.mode,fare:o.p,left:o.mode==='round'?2:1,status:'ready',exp:Date.now()+7200e3,id:newId()};
  log('ticket',`تذكرة ${ST[o.from].ar} ← ${ST[o.to].ar}`,`Ticket ${ST[o.from].en} → ${ST[o.to].en}`,total);
  syncTicket(P.ticket);syncUser();save();go('ticket');notify(L('تم إصدار تذكرتك ✓','Your ticket is ready ✓'));
}

/* ---------- events ---------- */
const A={
  lang(){P.lang=P.lang==='ar'?'en':'ar'},
  theme(){P.theme=isDark()?'light':'dark'},
  replay(){close();splash()},
  bell(){P.unread=0;modal(`<h2>${L('الإشعارات','Notifications')}</h2>${P.notes.map(n=>`<div class="sms">${esc(n.m)}<br><span class="muted small">${new Date(n.t).toLocaleTimeString(L('ar-EG','en-GB'))}</span></div>`).join('')||`<p class="muted">${L('لا توجد إشعارات بعد.','No notifications yet.')}</p>`}`)},
  close,
  emergency(){if(P.debt)return toast(L('لديك تذكرة طوارئ لم تُسدد بعد.','You already have an unpaid emergency pass.'));
    if(live(P.ticket))return toast(L('لديك تذكرة نشطة بالفعل.','You already have an active ticket.'));
    P.ticket={from:U.from,to:U.from,mode:'emergency',fare:10,left:1,status:'ready',exp:Date.now()+3600e3,id:newId()};P.debt=10;go('ticket');notify(L('صدرت تذكرة الطوارئ، وتُخصم عند الشحن.','Emergency pass issued. Repaid at next top-up.'))},
  redeem(){if(P.points<100)return;P.points-=100;P.balance+=10;notify(L('أضفنا رحلة مجانية (10 ج.م) لرصيدك','Free ride (10 EGP) added to your wallet'))},
  swap(){[U.from,U.to]=[U.to,U.from]},
  checkout,pay,gate:gateModal,tap,
  full(){modal(`<div class="row between">${brand()}<span class="tag g">${status(P.ticket)[1]}</span></div>${routeHtml(P.ticket)}${passSwitch()}${passBody()}`,'bright');tick()},
  setfrom(){U.from=U.station;go('book')},
  setto(){U.to=U.station;if(U.mode==='quick')U.mode='regular';go('book')},
  topup(){const v=Number($('#amt').value);if(!(v>=10&&v<=2000))return toast(L('المبلغ من 10 إلى 2000 ج.م','Enter 10 to 2000 EGP'));
    if(!validPay(U.method))return;
    const due=Math.min(P.debt,v);P.debt-=due;P.balance+=v-due;syncUser();log('topup',`شحن عبر ${METHODS[U.method][0]}`,`Top-up via ${METHODS[U.method][1]}`,v);notify(L(`تم شحن ${money(v)} عبر ${METHODS[U.method][0]} ✓`,`${money(v)} added via ${METHODS[U.method][1]} ✓`)+(due?L(' وسُددت تذكرة الطوارئ',', emergency pass repaid'):''))},
  gift(){const n=$('#gname').value.trim(),ph=$('#gphone').value.trim(),v=Number($('#gval').value);
    if(!n)return toast(L('اكتب اسم صديقك','Enter your friend\'s name'));
    if(!isPhone(ph))return toast(L('أدخل رقم موبايل مصري صحيح (11 رقم)','Enter a valid 11-digit mobile number'));
    if(!spend(v))return;
    const gcode='GIFT-'+newId().slice(3);
    log('other',`هدية إلى ${n} (${ph})`,`Gift to ${n} (${ph})`,v);
    modal(`<h2>🎁 ${L('تم إرسال الهدية','Gift sent')}</h2><p>${esc(n)} · <span class="num">${esc(ph)}</span> · ${money(v)}</p><p class="num" style="font-size:1.6rem;font-weight:800;user-select:all">${gcode}</p><div class="sms">${L(`تم إرسال تذكرة هدية بقيمة ${money(v)} إلى ${ph}. الكود: ${gcode}`,`Gift ticket (${money(v)}) sent to ${ph}. Code: ${gcode}`)}</div>`);render();return false},
  addfam(){const n=$('#fname').value.trim(),ph=$('#fphone').value.trim();
    if(!n)return toast(L('اكتب الاسم','Enter a name'));
    if(!isPhone(ph))return toast(L('أدخل رقم موبايل مصري صحيح (11 رقم)','Enter a valid 11-digit mobile number'));
    const otp=String(Math.floor(100000+Math.random()*900000));
    window._famPending={n,ph,otp};
    try{fb(`family_otps/${ph}`,'PUT',{name:n,otp,createdAt:Date.now()})}catch(e){}
    const msg=L(`مرحباً ${n}، كود التحقق المتغير لإضافتك في عائلة عدّي هو: ${otp}`,`Hi ${n}, your dynamic TransQuick Family code is: ${otp}`);
    modal(`<h2>🔐 ${L('إرسال كود العائلة عبر واتساب','Send Family OTP via WhatsApp')}</h2>
    <p>${esc(n)} · <b class="num">${esc(ph)}</b></p>
    <p class="small muted">${L('اضغط الزر الأخضر لإرسال الكود المتغير على واتساب، ثم أدخل الكود هنا للتأكيد:','Tap the green button to send the dynamic code on WhatsApp, then enter it below:')}</p>
    <a class="btn green wide" id="fam-wa" style="text-align:center;text-decoration:none" target="_blank" rel="noopener" href="${waLink(ph,msg)}">📲 ${L('إرسال الكود على واتساب الآن','Send code via WhatsApp')}</a>
    <label class="field">${L('أدخل كود التحقق (6 أرقام)','Enter 6-digit code')}<input class="input num" id="fam-otp" maxlength="6" placeholder="123456"></label>
    <div class="row"><button class="btn red" style="flex:1" data-act="verifyfam">${L('تأكيد الإضافة','Verify & Add')}</button><button class="btn" data-act="resendfam">${L('توليد كود متغير جديد','New dynamic code')}</button></div>`);},
  verifyfam(){const p=window._famPending,v=($('#fam-otp')?.value||'').trim();
    if(!p)return;
    if(v!==p.otp)return toast(L('الكود غير صحيح، حاول مرة أخرى','Incorrect code, try again'));
    P.family.push({n:p.n,e:p.n,phone:p.ph,b:0});
    try{const fuid=(P.auth&&P.auth.uid)?P.auth.uid:'guest';fb(`family_links/${fuid}/${p.ph}`,'PUT',{owner_uid:fuid,owner_phone:P.user?P.user.phone:'guest',member_name:p.n,member_phone:p.ph,balance:0,createdAt:Date.now()});fb(`family_otps/${p.ph}`,'DELETE')}catch(e){}
    window._famPending=null;close();save();render();toast(L('تم التحقق وإضافة الفرد للعائلة ✓','Verified and added to family ✓'))},
  resendfam(){const p=window._famPending;if(!p)return;p.otp=String(Math.floor(100000+Math.random()*900000));
    try{fb(`family_otps/${p.ph}`,'PUT',{name:p.n,otp:p.otp,createdAt:Date.now()})}catch(e){}
    const msg=L(`مرحباً ${p.n}، كود التحقق المتغير الجديد لإضافتك في عائلة عدّي هو: ${p.otp}`,`Hi ${p.n}, your new dynamic TransQuick Family code is: ${p.otp}`);
    const wa=$('#fam-wa');if(wa)wa.href=waLink(p.ph,msg);
    toast(L('تم توليد كود متغير جديد وتحديث رابط واتساب','New dynamic code ready on WhatsApp'))},
  auth(){authModal()},
  signinModal(){
    modal(`<h2>🔐 ${L('تسجيل الدخول بحسابك','Sign In to Your Account')}</h2>
    <label class="field">${L('البريد الإلكتروني','Email')}<input class="input" id="si-email" type="email" placeholder="name@example.com"></label>
    <label class="field">${L('كلمة المرور','Password')}<input class="input" id="si-pass" type="password" placeholder="••••••"></label>
    <button class="btn red wide" data-act="doSignin">${L('دخول','Sign In')}</button>`);
  },
  async gateLogin(){
    const email=($('#gate-email')?.value||'').trim(),pass=$('#gate-pass')?.value||'';
    if(!email||!pass)return toast(L('أدخل البريد الإلكتروني وكلمة المرور','Enter email and password'));
    const btn=$('#gate-login-btn');if(btn){btn.disabled=true;btn.textContent=L('جاري الدخول...','Signing in...')}
    try{
      const res=await fbAuth('accounts:signInWithPassword',{email,password:pass,returnSecureToken:true});
      P.auth={uid:res.localId,email:res.email,idToken:res.idToken,refreshToken:res.refreshToken,expiresAt:Date.now()+(Number(res.expiresIn||3600)*1000)};
      save();await loadFromFirebase();
      toast(L('✓ تم تسجيل الدخول بنجاح','✓ Signed in successfully'));
    }catch(e){
      toast(fbErrMsg(e));
    }finally{
      const b=$('#gate-login-btn');if(b){b.disabled=false;b.textContent=L('دخول','Sign In')}
    }
  },
  removeAvatar(){if(P.user){P.user.avatar='';save();syncUser();render();toast(L('تمت إزالة صورة الحساب','Photo removed'))}},
  async doSignin(){
    const email=($('#si-email')?.value||'').trim(),pass=($('#si-pass')?.value||'');
    if(!email||!pass)return toast(L('أدخل البريد وكلمة المرور','Enter email and password'));
    try{
      const res=await fbAuth('accounts:signInWithPassword',{email,password:pass,returnSecureToken:true});
      P.auth={uid:res.localId,email:res.email,idToken:res.idToken,refreshToken:res.refreshToken,expiresAt:Date.now()+(Number(res.expiresIn||3600)*1000)};
      save();close();await loadFromFirebase();
      toast(L('✓ تم تسجيل الدخول وجلب بياناتك من Firebase','✓ Signed in & loaded from Firebase'));
    }catch(e){toast(L('خطأ في البريد أو كلمة المرور: ','Sign in failed: ')+(e.message||e))}
  },
  logout(){P.auth=null;P.user=null;P.verifReq=null;U.mode='regular';save();render();toast(L('تم تسجيل الخروج','Signed out'))},
  camfront(){openCam('front')},
  camback(){openCam('back')},
  cambirth(){openCam('birth')},
  snap(){const v=$('#cam-vid');if(!v||!v.videoWidth)return toast(L('الكاميرا لم تفتح بعد، استخدم زر رفع صورة','Camera not ready, use Upload'));applyRubricResult(checkIdRubric(v,IDV.side))},
  async saveAuth(){
    const name=$('#au-name').value.trim(),gender=($('#au-gender')?.value)||(P.user&&P.user.gender)||'male',phone=normDigits($('#au-phone').value).trim(),email=$('#au-email').value.trim(),dtype=$('#au-dtype').value,nid=normDigits($('#au-nid').value).trim(),reqTier=$('#au-tier')?$('#au-tier').value:'regular',passEl=$('#au-pass'),pass=passEl?passEl.value:'';
    if(!name)return toast(L('اكتب الاسم بالكامل','Enter full name'));
    if(!isPhone(phone))return toast(L('أدخل رقم موبايل صحيح (11 رقم يبدأ بـ 01)','Enter a valid 11-digit mobile number'));
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return toast(L('أدخل بريد إلكتروني صحيح','Enter a valid email'));
    if(!P.auth&&pass.length<6)return toast(L('كلمة المرور يجب أن تكون 6 أحرف على الأقل','Password must be at least 6 characters'));
    const age=ageFromNID(nid);
    if(age===null)return toast(L('أدخل رقم قومي صحيح (14 رقم)','Enter a valid 14-digit National ID'));
    let requestedCategory=reqTier;
    if(requestedCategory==='senior'&&age>=70)requestedCategory='free70';
    const docOk=dtype==='birth'?IDV.birthOk:(IDV.frontOk&&IDV.backOk);
    if(P.auth&&requestedCategory!=='regular'&&!docOk&&!(P.user&&P.user.hasDoc))
      return toast(dtype==='birth'?L('للطلبات المخفضة لازم تصور شهادة الميلاد وتطابق الروبريك أولاً','Discounted tiers require scanning Birth Certificate matching the rubric'):L('للطلبات المخفضة لازم تصور وش وضهر البطاقة بالكاميرا ويطابقوا الروبريك أولاً','Discounted tiers require scanning Front & Back ID matching the rubric'));
    const btn=$('#gate-reg-btn');if(btn){btn.disabled=true;btn.textContent=L('جاري التسجيل...','Creating account...')}
    try{
      if(!P.auth){
        let res;
        try{res=await fbAuth('accounts:signUp',{email,password:pass,returnSecureToken:true});}
        catch(err){
          if((err.message||'').includes('EMAIL_EXISTS'))res=await fbAuth('accounts:signInWithPassword',{email,password:pass,returnSecureToken:true});
          else throw err;
        }
        P.auth={uid:res.localId,email:res.email,idToken:res.idToken,refreshToken:res.refreshToken,expiresAt:Date.now()+(Number(res.expiresIn||3600)*1000)};
        P.user={name,gender,phone,email,docType:dtype,nid,hasDoc:!!docOk,age,frame:AUTH_FRAME||'none',category:'regular',verified:false,avatar:''};
        save();close();render();
        try{
          await fb(`users/${P.auth.uid}`,'PUT',{
            uid:P.auth.uid,name,gender,phone,email,docType:dtype,nid,hasDoc:!!docOk,age,frame:AUTH_FRAME||'none',
            category:'regular',verified:false,balance:P.balance,debt:P.debt,points:P.points,trips:P.trips,
            sub:P.sub,metroCard:P.metroCard,log:P.log.slice(0,30),favs:P.favs,createdAt:Date.now(),updatedAt:Date.now()
          });
        }catch(dbErr){}
      }else{
        P.user={...(P.user||{}),name,gender,phone,email,docType:dtype,nid,hasDoc:!!docOk||(P.user&&P.user.hasDoc),age};
        save();close();render();
        try{await syncUser(false);}catch(dbErr){}
      }
      if(requestedCategory!=='regular'&&(docOk||(P.user&&P.user.hasDoc))){
        const reqObj={uid:P.auth.uid,name,phone,email,nid,docType:dtype,requestedCategory,age,rubricOk:!!docOk||(P.user&&P.user.hasDoc),status:'pending',createdAt:Date.now()};
        try{await fb(`verification_requests/${P.auth.uid}`,'PUT',reqObj);}catch(dbErr){}
        P.verifReq=reqObj;save();
        notify(L(`تم إرسال طلب توثيق (${CAT_LABELS[requestedCategory][0]}) لمدير النظام للمراجعة ⏳`,`Verification request (${CAT_LABELS[requestedCategory][1]}) sent for Admin review ⏳`));
      }else{
        notify(L('تم حفظ الحساب والدخول بنجاح ✓','Account saved & signed in ✓'));
      }
    }catch(e){
      toast(fbErrMsg(e));
    }finally{
      const b=$('#gate-reg-btn');if(b){b.disabled=false;b.textContent=L('تسجيل الحساب والدخول','Register & Enter')}
    }
  },
  async adminLogin(){
    const email=($('#adm-email')?.value||'').trim().toLowerCase(),pass=($('#adm-pass')?.value||''),code=($('#adm-code')?.value||'').trim();
    if(!isAdminEmail(email))return toast(L('هذا البريد غير مصرح له بصلاحية مدير النظام','Unauthorized admin email'));
    if(code!==ADMIN_CODE)return toast(L('كود الشركة غير صحيح','Invalid company code'));
    if(pass.length<6)return toast(L('أدخل كلمة مرور صحيحة (6 أحرف على الأقل)','Enter password (min 6 chars)'));
    try{
      let res;
      try{res=await fbAuth('accounts:signInWithPassword',{email,password:pass,returnSecureToken:true});}
      catch(err){
        if((err.message||'').includes('EMAIL_NOT_FOUND')||(err.message||'').includes('INVALID_LOGIN_CREDENTIALS')){
          try{res=await fbAuth('accounts:signUp',{email,password:pass,returnSecureToken:true});}
          catch(e2){throw err;}
        }else throw err;
      }
      P.adminAuth={uid:res.localId,email:res.email.toLowerCase(),codeOk:true,idToken:res.idToken,refreshToken:res.refreshToken,expiresAt:Date.now()+(Number(res.expiresIn||3600)*1000)};
      save();toast(L('✓ مرحباً بك في لوحة تحكم مدير النظام','✓ Welcome to Admin Dashboard'));
      await loadAdminData();
    }catch(e){toast(L('فشل تسجيل دخول المدير: ','Admin login failed: ')+(e.message||e))}
  },
  adminRefresh(){loadAdminData()},
  adminLogout(){P.adminAuth=null;save();render();toast(L('تم تسجيل خروج المدير','Admin signed out'))},
  addcard(){const u=P.user,mc=P.metroCard||{};
    modal(`<h2>💳 ${L('ربط كارنيه المترو (NFC)','Link Metro Card (NFC)')}</h2>
    <p class="small muted">${L('أدخل بيانات الكارنيه واختر نوعه والخط التابع له لعرض شكل الكارنيه وتفعيل NFC.','Enter card details, type and line(s) to preview your card and enable NFC.')}</p>
    <label class="field">${L('نوع الكارنيه','Card type')}<select class="input" id="mc-type">${Object.entries(CARD_TYPES).map(([k,v])=>`<option value="${k}" ${(mc.cardType||(u&&u.category)||'regular')===k?'selected':''}>${L(v[0],v[1])}</option>`).join('')}</select></label>
    <label class="field">${L('الخط / الخطوط التابع لها','Metro Line(s)')}<select class="input" id="mc-line">${Object.entries(CARD_LINES).map(([k,v])=>`<option value="${k}" ${(mc.line||'1')===k?'selected':''}>${L(v[0],v[1])}</option>`).join('')}</select></label>
    <label class="field">${L('رقم الكارنيه','Card number')}<input class="input num" id="mc-id" placeholder="MC-884210" maxlength="16" value="${esc(mc.id||'')}"></label>
    <label class="field">${L('اسم صاحب الكارنيه','Cardholder name')}<input class="input" id="mc-holder" value="${esc(mc.holder||(u?u.name:''))}"></label>
    <label class="field">${L('تاريخ الانتهاء','Expiry (MM/YY)')}<input class="input num" id="mc-exp" placeholder="12/27" maxlength="5" value="${esc(mc.until||'12/27')}"></label>
    <div id="mc-preview"></div>
    <button class="btn green wide" data-act="savecard">${L('حفظ وعرض الكارنيه وتفعيل NFC','Save Card & Enable NFC')}</button>`);
    const upd=()=>{const pv=$('#mc-preview');if(!pv)return;pv.innerHTML=renderVisualMetroCard({id:$('#mc-id').value.trim()||'MC-884210',holder:$('#mc-holder').value.trim()||L('اسم صاحب الكارنيه','Cardholder'),cardType:$('#mc-type').value,line:$('#mc-line').value,until:$('#mc-exp').value.trim()||'12/27'});};
    upd();['mc-type','mc-line','mc-id','mc-holder','mc-exp'].forEach(x=>{const el=document.getElementById(x);el&&el.addEventListener('input',upd);el&&el.addEventListener('change',upd)});
  },
  savecard(){const id=$('#mc-id').value.trim(),holder=$('#mc-holder').value.trim(),until=$('#mc-exp').value.trim()||'12/27',cardType=$('#mc-type').value,line=$('#mc-line').value;
    if(!id||!holder)return toast(L('أدخل رقم الكارنيه والاسم','Enter card number and holder name'));
    const category=P.user?P.user.category:cardType;
    P.metroCard={id,holder,category,cardType,line,until};syncUser();save();close();render();notify(L('تم ربط الكارنيه وعرضه وتفعيل NFC ✓','Metro Card linked & NFC active ✓'))},
  realnfc(){scanRealNfc()},
  removecard(){P.metroCard=null;syncUser();save();render();toast(L('تمت إزالة الكارنيه','Card removed'))},
  gatecard(){const mc=P.metroCard;if(!mc)return;
    const ln=CARD_LINES[mc.line||'1']||CARD_LINES['1'];
    const tp=CARD_TYPES[mc.cardType||mc.category||'regular']||CARD_TYPES.regular;
    modal(`<div class="row between">${brand()}<b>💳 ${L('بوابة NFC بالكارنيه','NFC Card Gate')}</b></div>
    <div class="gate open" id="gate"><div class="post" style="left:0"></div><div class="flap a"></div><div class="flap b"></div><div class="post" style="right:0"></div></div>
    ${renderVisualMetroCard(mc)}
    <p style="text-align:center;font-weight:700;margin-top:8px" role="status">✓ ${L('تم قراءة الكارنيه عبر NFC بنجاح','Metro Card read via NFC')}</p>
    <p class="small muted" style="text-align:center">${L(tp[0],tp[1])} · ${L(ln[0],ln[1])}</p>`);
    gateBeep(true);log('trip',`مرور بكارنيه NFC (${mc.id} - ${ln[0]})`,`NFC Card pass (${mc.id})`);navigator.vibrate&&navigator.vibrate(80);render()},
  renew(){const r=renewing,s=SUBS[r.i],w=$('#paywith').value;if(w==='w'&&!spend(s.p[r.o]))return;
    const months=r.i===3?12:r.i===0||r.i===2?3:1,d=new Date();d.setMonth(d.getMonth()+months);P.sub={i:r.i,o:r.o,until:d.getTime(),trips:r.i===3?null:months===3?180:60};log('renew',`تجديد: ${s.n[0]}`,`Renewal: ${s.n[1]}`,s.p[r.o]);close();render();notify(L('تم تجديد الاشتراك بنجاح ✓','Pass renewed ✓'))},
  speakRoute(){
    const quick=U.mode==='quick',r=quick?null:route(U.from,U.to),p=price(r,U.mode);
    if(!quick&&!r)return toast(L('اختر محطتين مختلفتين أولاً','Choose two different stations first'));
    const txt=quick
      ?L(`تذكرة العشر دقائق من محطة ${ST[U.from].ar}، السعر ${p} جنيه.`,`10-minute errand pass from ${ST[U.from].en}, price ${p} EGP.`)
      :L(`رحلتك من ${ST[U.from].ar} إلى ${ST[U.to].ar}. عدد المحطات ${r.stops} محطة، والزمن التقريبي ${r.mins} دقيقة، وسعر التذكرة ${p} جنيه. ${r.changes.length?'محطة التبديل '+r.changes.map(x=>ST[x].ar).join(' و '):'رحلة مباشرة بدون تبديل'}.`,
         `Your trip from ${ST[U.from].en} to ${ST[U.to].en}. ${r.stops} stops, about ${r.mins} minutes, fare ${p} EGP. ${r.changes.length?'Change at '+r.changes.map(x=>ST[x].en).join(' and '):'Direct trip, no transfers'}.`);
    const fk=fareKey(p),q=['ph/trip_from',`st/${stSlug(U.from)}`,...(quick?[]:['ph/to',`st/${stSlug(U.to)}`]),...(fk?['ph/fare_is',`ph/${fk}`]:[]),...(r?(r.changes.length?['ph/transfer_at',...r.changes.map(c=>`st/${stSlug(c)}`)]:['ph/direct']):[])];
    playVoiceQueue(q,txt);toast('🔊 '+L('جاري قراءة المسار...','Reading route aloud...'));
  },
  speakTicket(){
    const t=P.ticket;
    const txt=L(`تذكرتك رقم ${t.id}، من ${ST[t.from].ar} إلى ${ST[t.to].ar}، القيمة ${t.fare} جنيه، وحالتها ${status(t)[1]}.`,
                `Ticket ${t.id}, from ${ST[t.from].en} to ${ST[t.to].en}, fare ${t.fare} EGP, status ${status(t)[1]}.`);
    const fk=fareKey(t.fare),q=['ph/ticket_from',`st/${stSlug(t.from)}`,'ph/to',`st/${stSlug(t.to)}`,...(fk?['ph/fare_is',`ph/${fk}`]:[])];
    playVoiceQueue(q,txt);toast('🔊 '+L('جاري قراءة بيانات التذكرة...','Reading ticket details...'));
  },
  refund(){
    const t=P.ticket;
    if(!t||t.status!=='ready'||t.mode==='emergency')return toast(L('لا يمكن استرجاع هذه التذكرة','Cannot refund this ticket'));
    const amt=Number(t.fare)||0;
    P.balance+=amt;t.status='refunded';t.left=0;
    log('other',`استرجاع تذكرة (${t.id})`,`Ticket refund (${t.id})`,amt);
    syncTicket(t);syncUser();save();render();
    notify(L(`تم إلغاء التذكرة واسترجاع ${money(amt)} إلى محفظتك ✓`,`Ticket cancelled & ${money(amt)} refunded to your wallet ✓`));
  },
  tutorial(){TUTOR.tab='support';openTutorial(false)},
  faqSpeak(){playFaqStep(TUTOR.asked||0)},
  tutorPrev(){if(TUTOR.idx>0){TUTOR.idx--;openTutorial(true)}},
  tutorNext(){if(TUTOR.idx<TUTOR_STEPS.length-1){TUTOR.idx++;openTutorial(true)}else{close()}},
  tutorSpeak(){playTutorStep(TUTOR.idx)},
  tutorStop(){stopTutorAudio()},
  reset(){const l=P.lang;P=fresh();P.lang=l;document.documentElement.removeAttribute('data-theme');toast(L('تمت إعادة ضبط البيانات','App data reset'))}
};
if(window.speechSynthesis&&speechSynthesis.getVoices)speechSynthesis.getVoices();
function pickBestVoice(langPrefix){
  const vs=(window.speechSynthesis&&speechSynthesis.getVoices())||[];
  const pool=vs.filter(v=>(v.lang||'').toLowerCase().startsWith(langPrefix));
  return pool.find(v=>/natural|online|google|salma|shakir|hoda/i.test(v.name))||pool[0]||null;
}
function speakText(txt,anim=false){
  if(!('speechSynthesis' in window))return toast(L('القراءة الصوتية غير مدعومة في هذا المتصفح','Speech not supported in this browser'));
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(txt);
  u.lang=P.lang==='ar'?'ar-EG':'en-GB';u.rate=0.95;u.pitch=1.03;
  const bv=pickBestVoice(P.lang==='ar'?'ar':'en');if(bv)u.voice=bv;
  const av=$('.mascot-avatar');
  if(anim&&av){
    u.onstart=()=>av.classList.add('speaking');
    u.onend=u.onerror=()=>av.classList.remove('speaking');
  }
  speechSynthesis.speak(u);
}
const TUTOR={idx:0,tab:'support',asked:0};
const AI_FAQ=[
  {qAr:'🎫 مش عارف أحجز تذكرة إزاي؟',qEn:'🎫 How do I book a ticket?',page:'book',
   aAr:'سهلة جداً! 1) افتح صفحة "حجز". 2) اختر محطة القيام ومحطة الوصول. 3) هيحسبلك عدد المحطات والسعر تلقائياً. 4) اضغط "ادفع الآن" واختر المحفظة أو فودافون كاش أو الفيزا.',
   aEn:'Easy! 1) Open "Book". 2) Pick departure & arrival stations. 3) Stops and fare are calculated automatically. 4) Tap "Checkout" and choose Wallet, Vodafone Cash, or Card.'},
  {qAr:'🪪 إزاي أوثّق حسابي كطالب أو ذوي همم؟',qEn:'🪪 How to verify as Student or Disability?',page:'account',
   aAr:'افتح صفحة "حسابي" ← سجّل بياناتك واختر الفئة المطلوبة (طالب أو ذوي همم) ← صوّر وش وضهر البطاقة (أو شهادة الميلاد) عشان روبريك الكاميرا ← ابعت الطلب وهيراجعه مدير النظام ويفعّله لك.',
   aEn:'Open "My Account" → enter details & pick Student/Disability → scan ID (or birth certificate) rubric → submit for Admin approval.'},
  {qAr:'💳 إزاي أربط كارنيه المترو بـ NFC؟',qEn:'💳 How to link Metro Card with NFC?',page:'account',
   aAr:'في صفحة "حسابي" أو "تذكرتي" اضغط "+ إضافة كارنيه المترو"، اختر نوع الكارنيه والخط (أول/تاني/تالت) وهيتلوّن الكارنيه قدامك، وبعدها تقدر تعدي بيه كـ NFC أو تقراه من ظهر الموبايل.',
   aEn:'In "My Account" or "My Ticket", tap "+ Link Metro Card", choose card type & metro line(s) to preview your colored card, then tap via NFC.'},
  {qAr:'↩️ قطعت تذكرة بالغلط، ينفع أرجعها؟',qEn:'↩️ Can I refund an unused ticket?',page:'ticket',
   aAr:'أيوة! طول ما التذكرة لسه مدخلتش من البوابة، افتح صفحة "تذكرتي" واضغط على زرار "↩️ إلغاء واسترجاع قيمة التذكرة للمحفظة"، والفلوس هترجع لرصيدك فوراً.',
   aEn:'Yes! As long as you have not entered the gate yet, open "My Ticket" and tap "Cancel & Refund to Wallet" to get an instant refund.'},
  {qAr:'👛 إزاي أشحن المحفظة أو أبعت هدية؟',qEn:'👛 How to top up or gift a ride?',page:'wallet',
   aAr:'افتح صفحة "المحفظة"، اختار المبلغ وطريقة الدفع (فودافون كاش، إنستاباي، ميزة، فيزا) واضغط اشحن الآن. وتحتها هتلاقي "أهدي رحلة" تكتب فيها اسم صاحبك ورقم موبايله.',
   aEn:'Open "Wallet", choose amount & payment method (Vodafone Cash, InstaPay, Meeza, Visa) and tap Top up. Below it you can gift a ride by mobile number.'},
  {qAr:'👨‍👩‍👧 إزاي أضيف حد من عيلتي؟',qEn:'👨‍👩‍👧 How to link a family member?',page:'wallet',
   aAr:'من صفحة "المحفظة" ← تبويب "ربط العائلة" ← اكتب اسم الشخص ورقم موبايله (11 رقم)، هيظهرلك رابط واتساب يبعتله كود متغير (OTP) من 6 أرقام، تدخله وتأكد الإضافة.',
   aEn:'Go to "Wallet" → "Family Link" → enter their name & 11-digit mobile, send the dynamic 6-digit OTP via WhatsApp, then enter it to confirm.'}
];
const TUTOR_STEPS=[
  {page:'home',titleAr:'أهلاً بيك في عدّي (TransQuick)!',titleEn:'Welcome to TransQuick!',
   sayAr:'أهلاً بيك يا صديقي! أنا مساعد عدّي الذكي. مهمتي أشرحلك إزاي تستخدم موقع مترو القاهرة خطوة بخطوة: من حجز التذكرة والمرور بالـ NFC، لحد المحفظة وربط العائلة وتوثيق الكارنيه.',
   sayEn:'Welcome! I am your TransQuick AI Metro Guide. Let me walk you through booking tickets, NFC gate passes, wallet & family linking, and ID verification.'},
  {page:'book',titleAr:'1. حجز التذاكر الذكي وأقصر مسار',titleEn:'1. Smart Booking & Shortest Route',
   sayAr:'في صفحة الحجز بتختار محطة القيام والوصول، والموقع بيحسبلك أوتوماتيك عدد المحطات، محطات التبديل، وسعر التذكرة (10 أو 12 أو 15 أو 20 جنيه). ولو حابب تسمع المسار بالصوت اضغط على زرار اقرأ لي المسار.',
   sayEn:'On the Book page, pick departure and arrival stations. The app calculates stops, transfers, and fare automatically, and you can tap Read Route to hear it aloud.'},
  {page:'ticket',titleAr:'2. تذكرتي، بوابة NFC، واسترجاع التذكرة',titleEn:'2. My Ticket, NFC Gate & Refund',
   sayAr:'بعد الدفع بتظهرلك التذكرة بكود QR و NFC جاهزة للمرور من البوابة. وكمان لو غيرت رأيك قبل ما تدخل المحطة تقدر تلغي التذكرة وترجع فلوسها للمحفظة فوراً.',
   sayEn:'After checkout, your QR & NFC ticket is ready for the gate. If you change your mind before entering, you can cancel and refund it straight back to your wallet.'},
  {page:'wallet',titleAr:'3. المحفظة، ربط العائلة، وتذكرة الهدية',titleEn:'3. Wallet, Family Link & Gift Ride',
   sayAr:'من المحفظة تقدر تشحن رصيدك بفودافون كاش أو إنستاباي أو الفيزا، وتبعت تذكرة هدية لصاحبك برقم موبايله، أو تضيف فرد من عائلتك بكود متغير بيتبعتله على واتساب.',
   sayEn:'In Wallet, top up via Vodafone Cash, InstaPay, or bank card, gift a ride by mobile number, or link family members with a dynamic WhatsApp OTP code.'},
  {page:'account',titleAr:'4. حسابي، روبريك البطاقة، والكارنيه الملوّن',titleEn:'4. Account, ID Rubric & Metro Card',
   sayAr:'في صفحة حسابي بتسجل بالإيميل وترفع البطاقة أو شهادة الميلاد عشان روبريك الكاميرا، ومدير النظام بيراجع طلبات الطلاب وذوي الهمم. وكمان تقدر تربط كارنيه المترو بألوان الخطوط التلاتة.',
   sayEn:'In My Account, sign up with email, scan your ID or birth certificate rubric for Admin approval, and link your color-coded Metro Card with NFC.'},
  {page:'map',titleAr:'5. الخريطة التفاعلية وسهولة الوصول',titleEn:'5. Line Map & Accessibility',
   sayAr:'في الخريطة كل خط ليه لونه الرسمي: أزرق للأول، أحمر للتاني، وأخضر للتالت مع دليل الأتوبيس الترددي BRT. ومن الإعدادات تقدر تكبر الخط وتفعل التباين العالي لذوي الهمم.',
   sayEn:'The Map displays each line in its official color with BRT connections, and Settings lets you enlarge text and enable High Contrast mode.'}
];
function openTutorial(autoSpeak=false){
  const isSup=TUTOR.tab==='support';
  const tabs=`<div class="tabs"><button class="chip" data-tuttab="support" aria-pressed="${isSup}">💬 ${L('دعم سريع (اختر سؤالك)','Quick AI Support')}</button><button class="chip" data-tuttab="tour" aria-pressed="${!isSup}">🎬 ${L('جولة صوتية في الموقع','AI Voice Tour')}</button></div>`;
  if(isSup){
    const fq=AI_FAQ[TUTOR.asked||0];
    modal(`<div class="row between"><b>🤖 ${L('دعم عدّي الذكي (بدون كتابة)','TransQuick AI Support')}</b><span class="tag g">AI</span></div>
    ${tabs}
    <div class="mascot-stage" style="padding:10px">
      <img src="${IMG.mascot}" alt="Metro Mascot" class="mascot-avatar" style="width:78px;height:88px">
      <div class="chat-log" style="flex:1">
        <div class="chat-u">${L(fq.qAr,fq.qEn)}</div>
        <div class="chat-b">${L(fq.aAr,fq.aEn)}<div class="row" style="margin-top:8px"><button class="btn red" style="padding:5px 10px;font-size:.78rem" data-go="${fq.page}">🚀 ${L('افتح الصفحة الآن','Open Page')}</button><button class="btn" style="padding:5px 10px;font-size:.78rem" data-act="faqSpeak">🔊 ${L('اسمع الرد','Listen')}</button></div></div>
      </div>
    </div>
    <p class="small muted">${L('اضغط على أي سؤال وهرد عليك فوراً:','Tap any question for instant help:')}</p>
    <div class="faq-chips">${AI_FAQ.map((f,i)=>`<button class="chip" data-faq="${i}" aria-pressed="${TUTOR.asked===i}">${L(f.qAr,f.qEn)}</button>`).join('')}</div>`);
    return;
  }
  const st=TUTOR_STEPS[TUTOR.idx],tot=TUTOR_STEPS.length;
  modal(`<div class="row between"><b>🤖 ${L('مساعد عدّي الذكي · جولة صوتية','TransQuick AI Guide · Voice Tour')}</b><span class="tag g num">${TUTOR.idx+1} / ${tot}</span></div>
  ${tabs}
  <div class="mascot-stage">
    <img src="${IMG.mascot}" alt="Metro Mascot" class="mascot-avatar">
    <div class="stack" style="flex:1">
      <h3>${L(st.titleAr,st.titleEn)}</h3>
      <p class="small" style="line-height:1.7">${L(st.sayAr,st.sayEn)}</p>
    </div>
  </div>
  <div class="row">
    <button class="btn green" style="flex:1" data-act="tutorSpeak">🔊 ${L('اسمع الشرح','Speak')}</button>
    <button class="btn" data-act="tutorStop">⏹️ ${L('إيقاف الصوت','Mute')}</button>
    <button class="btn" data-go="${st.page}">🚀 ${L('افتح الصفحة','Open Page')}</button>
  </div>
  <div class="row between">
    <button class="btn" data-act="tutorPrev" ${TUTOR.idx===0?'disabled':''}>→ ${L('السابق','Prev')}</button>
    <button class="btn red" data-act="tutorNext">${TUTOR.idx===tot-1?L('إنهاء الجولة ✓','Finish ✓'):L('التالي','Next')} ←</button>
  </div>`);
  if(autoSpeak)setTimeout(()=>playTutorStep(TUTOR.idx),120);
}
const stSlug=id=>String(id||'').toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'');
const FARE_KEYS=new Set(['0','5','6','7_5','10','12','15','18','20','21_6','27','36']);
const fareKey=p=>{const k=String(Math.round((Number(p)||0)*10)/10).replace('.','_');return FARE_KEYS.has(k)?`f_${k}`:null};
async function playVoiceQueue(files,fallbackTxt){
  stopTutorAudio();
  if(P.lang!=='ar'||!files.length)return speakText(fallbackTxt,true);
  let cancelled=false;
  const AC=window.AudioContext||window.webkitAudioContext;
  if(AC){
    let ctx=null,nodes=[];
    try{
      ctx=new AC();
      if(ctx.state==='suspended')ctx.resume().catch(()=>{});
      VOICE_STOP=()=>{cancelled=true;nodes.forEach(n=>{try{n.stop()}catch(e){}});try{ctx&&ctx.close()}catch(e){}};
      const bufs=await Promise.all(files.map(f=>fetch(`${BASE}assets/voice/${f}.mp3`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>ctx.decodeAudioData(b))));
      if(cancelled){try{ctx.close()}catch(e){}return}
      if(ctx.state==='suspended')await ctx.resume();
      const v=$('.mascot-avatar');v&&v.classList.add('speaking');
      let t=ctx.currentTime+0.02;
      bufs.forEach((buf,idx)=>{
        const s=ctx.createBufferSource();s.buffer=buf;s.connect(ctx.destination);
        s.start(t);nodes.push(s);
        t+=Math.max(0.05,buf.duration-0.02);
        if(idx===bufs.length-1)s.onended=()=>{const av=$('.mascot-avatar');av&&av.classList.remove('speaking');try{ctx.close()}catch(e){};VOICE_STOP=null};
      });
      return;
    }catch(e){try{ctx&&ctx.close()}catch(_){}if(cancelled)return}
  }
  const els=files.map(f=>{const a=new Audio(`${BASE}assets/voice/${f}.mp3`);a.preload='auto';return a});
  let i=0;
  VOICE_STOP=()=>{cancelled=true;els.forEach(a=>{try{a.pause();a.currentTime=0}catch(e){}})};
  const next=()=>{
    if(cancelled||i>=els.length){const v=$('.mascot-avatar');v&&v.classList.remove('speaking');if(i>=els.length)TUTOR_AUDIO=null;return}
    const a=els[i++];TUTOR_AUDIO=a;
    a.onplay=()=>{const v=$('.mascot-avatar');v&&v.classList.add('speaking')};
    a.onended=()=>{if(!cancelled&&TUTOR_AUDIO===a)next()};
    a.onerror=()=>{cancelled=true;TUTOR_AUDIO=null;speakText(fallbackTxt,true)};
    a.play().catch(()=>{cancelled=true;TUTOR_AUDIO=null;speakText(fallbackTxt,true)});
  };
  next();
}
function playVoiceFile(file,fallbackTxt){
  stopTutorAudio();
  if(P.lang==='ar'){
    const a=new Audio(`${BASE}assets/voice/${file}`);
    TUTOR_AUDIO=a;
    a.onplay=()=>{const v=$('.mascot-avatar');v&&v.classList.add('speaking')};
    a.onended=a.onerror=()=>{const v=$('.mascot-avatar');v&&v.classList.remove('speaking');if(TUTOR_AUDIO===a)TUTOR_AUDIO=null};
    a.play().catch(()=>speakText(fallbackTxt,true));
  }else{
    speakText(fallbackTxt,true);
  }
}
function playFaqStep(idx){
  const fq=AI_FAQ[idx||0];
  playVoiceFile(`faq_${idx||0}.mp3`,L(fq.aAr,fq.aEn));
}
function playTutorStep(idx){
  stopTutorAudio();
  const st=TUTOR_STEPS[idx];
  if(P.lang==='ar'){
    const av=$('.mascot-avatar');
    const a=new Audio(`${BASE}assets/voice/tutor_${idx}.mp3`);
    TUTOR_AUDIO=a;
    a.onplay=()=>{const v=$('.mascot-avatar');v&&v.classList.add('speaking')};
    a.onended=a.onerror=()=>{const v=$('.mascot-avatar');v&&v.classList.remove('speaking');if(TUTOR_AUDIO===a)TUTOR_AUDIO=null};
    a.play().catch(()=>speakText(st.sayAr,true));
  }else{
    speakText(st.sayEn,true);
  }
}
const RERENDER=['lang','theme','redeem','swap','bell','topup','reset'];
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act],[data-go],[data-pick],[data-mode],[data-pass],[data-line],[data-station],[data-amt],[data-method],[data-wtab],[data-send],[data-remove],[data-renew],[data-font],[data-receipt],[data-fav],[data-unfav],[data-filter],[data-admfilter],[data-approve],[data-reject],[data-delrep],[data-tuttab],[data-faq],[data-authtab],[data-frame]');
  if(!e.target.closest('.combo'))document.querySelectorAll('.list').forEach(l=>l.hidden=true);
  if(!el)return;const d=el.dataset;
  if(d.act==='bg'){if(e.target===el)close();return}
  if(d.act){A[d.act]();save();if(RERENDER.includes(d.act)){applyPrefs();render()}return}
  if(d.go)return go(d.go);
  if(d.pick){U[d.pick]=d.id;return render()}
  if(d.mode){if(!canUseMode(d.mode)){authModal(L('هذه الفئة تتطلب تسجيل الدخول وتوثيق الهوية بالرقم القومي أو شهادة الميلاد.','This fare tier requires ID verification first.'));return}U.mode=d.mode}
  if(d.pass){U.pass=d.pass;if($('#layer .bright')){A.full();}}
  if(d.line){U.line=+d.line;U.station=LINES[U.line][0][0]}
  if(d.station){U.station=d.station;if(!ST[d.station].lines.includes(U.line))U.line=ST[d.station].lines[0]}
  if(d.amt)U.amt=+d.amt;
  if(d.method)U.method=+d.method;
  if(d.wtab)U.wtab=d.wtab;
  if(d.send){const v=+d.v;if(spend(v)){P.family[+d.send].b+=v;log('other','تحويل لفرد من العائلة','Family transfer',v);toast(L('تم التحويل ✓','Transferred ✓'))}}
  if(d.remove){const [f]=P.family.splice(+d.remove,1);P.balance+=f.b;toast(L('أُزيل الفرد ورجع رصيده لمحفظتك','Member removed, balance returned to you'))}
  if(d.renew)return renewModal(+d.renew,d.o===undefined?undefined:+d.o);
  if(d.receipt)return receipt(d.receipt);
  if(d.fav){const f=P.favs[+d.fav];U.from=f.from;U.to=f.to;U.mode='regular';return checkout()}
  if(d.unfav)P.favs.splice(+d.unfav,1);
  if(d.filter)U.filter=d.filter;
  if(d.admfilter){ADM.filter=d.admfilter;render();return}
  if(d.approve){
    const uid=d.approve,req=ADM.reqs.find(x=>x.uid===uid);
    if(req){
      Promise.all([
        fb(`verification_requests/${uid}`,'PATCH',{status:'approved',reviewedBy:(P.adminAuth&&P.adminAuth.email)||ADMIN_EMAIL,reviewedAt:Date.now()},true),
        fb(`users/${uid}`,'PATCH',{category:req.requestedCategory,verified:true,verifiedAt:Date.now()},true)
      ]).then(()=>{toast(L('✓ تمت الموافقة وتفعيل الفئة في Firebase','✓ Approved & unlocked in Firebase'));loadAdminData()}).catch(err=>toast('Firebase: '+(err.message||err)));
    }
    return;
  }
  if(d.reject){
    const uid=d.reject;
    fb(`verification_requests/${uid}`,'PATCH',{status:'rejected',reviewedBy:(P.adminAuth&&P.adminAuth.email)||ADMIN_EMAIL,reviewedAt:Date.now()},true)
      .then(()=>{toast(L('تم رفض الطلب','Request rejected'));loadAdminData()}).catch(err=>toast('Firebase: '+(err.message||err)));
    return;
  }
  if(d.delrep){
    fb(`reports/${d.delrep}`,'DELETE',null,true)
      .then(()=>{toast(L('✓ تم إغلاق البلاغ','✓ Report resolved'));loadAdminData()}).catch(err=>toast('Firebase: '+(err.message||err)));
    return;
  }
  if(d.authtab){AUTH_TAB=d.authtab;render();return}
  if(d.frame){if(P.auth&&P.user){P.user.frame=d.frame;save();syncUser();render();toast(L('✓ تم تحديث إطار الصورة','✓ Profile frame updated'))}else{AUTH_FRAME=d.frame;render()}return}
  if(d.tuttab){stopTutorAudio();TUTOR.tab=d.tuttab;openTutorial(d.tuttab==='tour');return}
  if(d.faq!==undefined){stopTutorAudio();TUTOR.asked=+d.faq;openTutorial(false);return}
  if(d.font){P.font=+d.font;applyPrefs()}
  save();const st=$('.stations'),y=st?st.scrollTop:0;render();if($('.stations'))$('.stations').scrollTop=y;
});
document.addEventListener('change',e=>{const el=e.target;
  if(el.id==='avatar-file'&&el.files&&el.files[0]){
    const img=new Image();img.onload=()=>{
      const c=document.createElement('canvas');c.width=200;c.height=200;
      const g=c.getContext('2d'),s=Math.min(img.width,img.height),sx=(img.width-s)/2,sy=(img.height-s)/2;
      g.drawImage(img,sx,sy,s,s,0,0,200,200);
      if(P.user){P.user.avatar=c.toDataURL('image/jpeg',0.82);save();syncUser(true);render();}
      URL.revokeObjectURL(img.src);
    };img.src=URL.createObjectURL(el.files[0]);return
  }
  if(el.id==='cam-file'&&el.files&&el.files[0]){const img=new Image();img.onload=()=>{applyRubricResult(checkIdRubric(img,IDV.side));URL.revokeObjectURL(img.src)};img.src=URL.createObjectURL(el.files[0]);return}
  if(el.dataset.u){U[el.dataset.u]=el.value;saveU();render();return}
  if(el.dataset.sw){const k=el.dataset.sw;if(k==='dark')P.theme=el.checked?'dark':'light';else P[k]=el.checked;save();applyPrefs();
    if($('#layer').innerHTML)return;render()}
  if(el.dataset.plan){pick[+el.dataset.plan]=+el.value;render()}
});
document.addEventListener('input',e=>{const el=e.target;
  if(el.dataset.combo)fillList(el.dataset.combo,el.value);
  if(el.id==='guardian'){P.guardian=el.value;save()}
  if(el.id==='guardianPhone'){P.guardianPhone=el.value;save()}
  if(el.id==='amt')U.amt=+el.value;
  if(el.dataset.range){const [g,k]=el.dataset.range.split('.');U[g][k]=+el.value;$(`#v-${g}-${k}`).textContent=el.value;results()}
});
document.addEventListener('focusin',e=>{const el=e.target;if(el.dataset&&el.dataset.combo){el.select();fillList(el.dataset.combo,'')}else if(!el.closest('.combo'))document.querySelectorAll('.list').forEach(l=>l.hidden=true)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){close();document.querySelectorAll('.list').forEach(l=>l.hidden=true)}
  const k=e.target.dataset&&e.target.dataset.combo;if(!k)return;
  const opts=[...$('#ls-'+k).querySelectorAll('[data-pick]')];let i=opts.findIndex(o=>o.classList.contains('hi'));
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();opts[i]?.classList.remove('hi');i=(i+(e.key==='ArrowDown'?1:-1)+opts.length)%opts.length;opts[i]?.classList.add('hi');opts[i]?.scrollIntoView({block:'nearest'})}
  if(e.key==='Enter'&&opts[i]){e.preventDefault();U[k]=opts[i].dataset.id;render();$('#cb-'+k).blur()}
});

/* ---------- splash: 2.5 s, then slides up ---------- */
let timers=[];
function splash(){
  const s=$('#splash');timers.forEach(clearTimeout);
  s.className='';s.hidden=false;
  s.innerHTML=`<div class="scene"><div class="track"></div>
  <div class="train"><span class="streak" style="top:8px"></span><span class="streak" style="top:22px;width:180px"></span><span class="streak" style="top:36px;width:80px"></span>
  <svg viewBox="0 0 190 44" width="190" height="44"><path d="M4 6H150Q182 10 188 34Q188 38 182 38H4Z" fill="#e2e8f0"/><path d="M12 13H42V25H12ZM50 13H80V25H50ZM88 13H118V25H88ZM126 13H152L168 25H126Z" fill="#0ea5e9"/><rect x="4" y="29" width="180" height="4" fill="#E11D48"/><g fill="#64748b"><circle cx="30" cy="40" r="4"/><circle cx="60" cy="40" r="4"/><circle cx="130" cy="40" r="4"/><circle cx="160" cy="40" r="4"/></g></svg></div>
  <svg class="sgate" viewBox="0 0 60 80"><path d="M6 80V18Q6 4 30 4T54 18V80" fill="none" stroke="#38bdf8" stroke-width="5" style="filter:drop-shadow(0 0 8px #38bdf8)"/><circle cx="30" cy="22" r="6" fill="#10B981"/></svg>
  <i class="ring"></i><i class="ring b"></i></div><div class="flashw"></div>
  <div class="reveal">${brand()}<p style="font-size:1.15rem;font-weight:700">عدّي.. تذكرتك في لمسة</p><p dir="ltr" style="color:#94A3B8;font-family:Inter,sans-serif">Pass.. Your Ticket in a Touch</p></div>
  <button class="btn ghost" id="skip">${L('تخطي','Skip')}</button>`;
  const done=()=>{timers.forEach(clearTimeout);s.classList.add('up');timers=[setTimeout(()=>{s.hidden=true;s.innerHTML=''},600)]};
  $('#skip').onclick=done;timers=[setTimeout(done,2500)];
}
function start(){
  if('serviceWorker' in navigator)navigator.serviceWorker.register(BASE+'sw.js').catch(()=>{});
  applyPrefs();render();setInterval(tick,1000);if(PAGE==='admin'&&P.adminAuth)loadAdminData();else if(P.auth)loadFromFirebase();
  let seen=false;try{seen=sessionStorage.getItem(KEY+'-intro')}catch(e){}
  if(PAGE==='home'&&!seen){splash();try{sessionStorage.setItem(KEY+'-intro','1')}catch(e){}}
}
/* ================= سجل الرحلات والمدفوعات ================= */
function log(type,ar,en,amt=0){P.log.unshift({id:'R-'+Date.now().toString(36).toUpperCase(),t:Date.now(),type,ar,en,amt});P.log=P.log.slice(0,100);save()}
const TYPES={trip:['🚇','رحلة','Trip'],ticket:['🎫','تذكرة','Ticket'],topup:['➕','شحن','Top-up'],renew:['🔁','تجديد','Renewal'],other:['👛','محفظة','Wallet']};
const when=t=>new Date(t).toLocaleString(L('ar-EG','en-GB'),{dateStyle:'medium',timeStyle:'short'});
function logView(){
  const rows=P.log.filter(x=>U.filter==='all'||x.type===U.filter);
  return `<div class="tabs">${[['all','🧾','الكل','All'],...Object.entries(TYPES).map(([k,v])=>[k,...v])].map(f=>`<button class="chip" data-filter="${f[0]}" aria-pressed="${U.filter===f[0]}">${L(f[2],f[3])}</button>`).join('')}</div>
  <section class="card">${rows.map(x=>`<button class="logrow" data-receipt="${x.id}"><span>${TYPES[x.type][0]}</span><span class="grow"><b>${esc(L(x.ar,x.en))}</b><br><span class="small muted">${when(x.t)}</span></span><b class="num">${x.amt?money(x.amt):''}</b></button>`).join('')||`<p class="muted">${L('لسه مفيش عمليات. احجز تذكرة أو اشحن المحفظة.','Nothing yet. Book a ticket or top up.')}</p>`}</section>`;
}
function receipt(id){
  const x=P.log.find(r=>r.id===id);if(!x)return;
  modal(`<div class="row between">${brand()}<span class="tag g">✓ ${L('إيصال إلكتروني','E-Receipt')}</span></div><h2>${esc(L(x.ar,x.en))}</h2>
  ${[[L('رقم الإيصال','Receipt no.'),x.id],[L('التاريخ','Date'),when(x.t)],[L('النوع','Type'),L(TYPES[x.type][1],TYPES[x.type][2])],[L('المبلغ','Amount'),money(x.amt)]].map(r=>`<div class="row between"><span class="muted">${r[0]}</span><b class="num">${r[1]}</b></div>`).join('')}
  <p class="small muted">${L('إيصال إلكتروني صادر عن منصة عدّي.','Electronic receipt issued by TransQuick.')}</p>`);
}

/* ================= تنبيه انتهاء الاشتراك ================= */
const daysLeft=()=>Math.ceil((P.sub.until-Date.now())/864e5);
function subAlert(){
  if(!P.sub)return '';
  const s=SUBS[P.sub.i],d=daysLeft(),tr=P.sub.trips,soon=d<=7||(tr!==null&&tr<=10);
  return `<section class="card stack ${soon?'warn':''}"><div class="row between"><h2>${soon?'⚠️':'💳'} ${d<=0?L('اشتراكك انتهى','Your pass has expired'):soon?L('اشتراكك قرب يخلص','Your pass is running out'):L('اشتراكك','Your pass')}</h2></div>
  <p class="small">${L(...s.n)} · ${L(...s.o[P.sub.o])}</p>
  <div class="stats"><div class="stat"><b class="num">${Math.max(0,d)}</b><span class="small">${L('يوم متبقي','days left')}</span></div><div class="stat"><b class="num">${tr===null?'—':tr}</b><span class="small">${L('رحلة متبقية','trips left')}</span></div></div>
  <button class="btn red" data-renew="${P.sub.i}" data-o="${P.sub.o}">${L('تجديد سريع','Quick renew')} · ${money(s.p[P.sub.o])}</button></section>`;
}

/* ================= حاسبة "أوفرلك إيه؟" ================= */
const sel=(id,key,opts)=>`<select class="input" id="${id}" data-u="${key}">${opts.map(o=>`<option value="${o[0]}" ${String(U[key])===String(o[0])?'selected':''}>${o[1]}</option>`).join('')}</select>`;
const stationOpts=()=>Object.keys(ST).map(id=>[id,nm(id)]).sort((a,b)=>a[1].localeCompare(b[1],P.lang));
function plans(){
  const r=route(U.cfrom,U.cto);if(!r)return null;
  const trips=Math.round(U.days*(+U.both)*52/12),who=U.who,z=+U.czone;
  const fare=who==='senior'?r.fare/2:r.fare,out=[{n:L('تذاكر فردية','Single tickets'),m:trips*fare}];
  const capped=(price,cap)=>price+Math.max(0,trips-cap)*fare;
  if(who==='public'){
    out.push({n:L('اشتراك شهري','Monthly pass'),m:capped(SUBS[1].p[z],60)});
    out.push({n:L('اشتراك ربع سنوي','Quarterly pass'),m:SUBS[2].p[z]/3+Math.max(0,trips-60)*fare});
    const lines=new Set(r.lines).size>2?1:0;
    out.push({n:L('اشتراك سنوي','Annual pass')+' ('+L(...LN[lines])+')',m:SUBS[3].p[lines]/12});
  }
  if(who==='student')out.push({n:L('اشتراك طلاب ربع سنوي','Student quarterly pass'),m:SUBS[0].p[z]/3+Math.max(0,trips-60)*fare});
  if(who==='senior')out.push({n:L('اشتراك كبار السن الشهري','Senior monthly pass'),m:capped(SUBS[4].p[z],60)});
  return{r,trips,out:out.sort((a,b)=>a.m-b.m)};
}
function calcView(){
  const c=plans();
  return `<div class="grid"><section class="card stack"><h2>🧮 ${L('أوفرلك إيه؟','What saves you more?')}</h2>
  <label class="field">${L('من','From')}${sel('c-from','cfrom',stationOpts())}</label><label class="field">${L('إلى','To')}${sel('c-to','cto',stationOpts())}</label>
  <label class="field">${L('أيام في الأسبوع','Days per week')}${sel('c-days','days',[1,2,3,4,5,6,7].map(n=>[n,n]))}</label>
  <label class="field">${L('المشوار','Journey')}${sel('c-both','both',[[2,L('ذهاب وعودة','Round trip')],[1,L('اتجاه واحد','One way')]])}</label>
  <label class="field">${L('الفئة','Rider')}${sel('c-who','who',[['public',L('الجمهور','General public')],['student',L('طالب / ذوي الهمم','Student / disability')],['senior',L('كبار السن 60–69','Senior 60–69')]])}</label>
  <label class="field">${L('عدد مراحل اشتراكك','Zones on your pass')}${sel('c-zone','czone',Z.map((z,i)=>[i,L(...z)]))}</label>
  <p class="small muted">${L('عدد المراحل تعرفه من شباك الاشتراكات.','Ask the pass office how many zones your trip covers.')}</p></section>
  <section class="card stack">${c?`<h2>${c.trips} ${L('رحلة في الشهر تقريباً','trips a month, roughly')}</h2>
  ${c.out.map((o,i)=>`<div class="row between plan ${i?'':'best'}"><span>${i?'':'✓ '}${o.n}</span><b class="num">${money(o.m)} ${L('/ شهر','/ month')}</b></div>`).join('')}
  ${c.out.length>1?`<p><b>${L('الأوفر','Cheapest')}: ${c.out[0].n}</b> · ${L('بتوفر','saves')} ${money(c.out[1].m-c.out[0].m)} ${L('عن اللي بعده','over the next option')}</p>`:''}
  <p class="small muted">${L('لو معندكش كارت: 80 ج.م إصدار + استمارة. الرحلات فوق حد الاشتراك محسوبة كتذاكر.','No card yet? Add 80 EGP issue plus form fee. Trips above a pass limit are priced as tickets.')}</p>`:`<p class="muted">${L('اختار محطتين مختلفتين.','Choose two different stations.')}</p>`}</section></div>`;
}

/* ================= رحلاتي المفضلة ================= */
function favs(){
  return `<section class="card stack"><h2>⭐ ${L('رحلاتي المفضلة','Favourite trips')}</h2>
  ${P.favs.map((f,i)=>`<div class="row between"><span><b>${esc(f.name||nm(f.from)+' ← '+nm(f.to))}</b><br><span class="small muted">${nm(f.from)} ${L('←','→')} ${nm(f.to)}</span></span><span class="row"><button class="btn red" data-fav="${i}">${L('احجز','Book')}</button><button class="btn" data-unfav="${i}" aria-label="${L('حذف','Delete')}">✕</button></span></div>`).join('')||`<p class="muted small">${L('احفظ مشوارك من صفحة الحجز.','Save a trip from the booking page.')}</p>`}</section>`;
}

/* ================= أول وآخر قطار (التوقيت الشتوي من 29/10/2026) ================= */
const TIMES=[
 ['1','من حلوان ومن المرج الجديدة','From Helwan and New El-Marg','05:15','23:40'],
 ['2','من شبرا الخيمة','From Shubra El-Kheima','05:15','23:55'],
 ['2','من المنيب','From El-Mounib','05:15','00:05'],
 ['3','عدلي منصور ← جامعة القاهرة','Adly Mansour → Cairo University','05:15','23:33'],
 ['3','عدلي منصور ← محور روض الفرج','Adly Mansour → Rod El-Farag Axis','05:20','23:29'],
 ['3','جامعة القاهرة ← عدلي منصور','Cairo University → Adly Mansour','—','23:52'],
 ['3','محور روض الفرج ← عدلي منصور','Rod El-Farag Axis → Adly Mansour','05:15','23:55']];
function lastFor(r){
  const line=r.lines[0],a=r.path[0],b=r.path[1];
  if(line===1)return '23:40';
  const order=IDS(line===2?L2:L3),forward=order.indexOf(b)>order.indexOf(a);
  if(line===2)return forward?'23:55':'00:05';
  const outward=BR1.has(b)||BR2.has(b)||(order.includes(a)&&order.includes(b)&&forward);
  if(outward)return r.path.some(s=>BR2.has(s))?'23:33':'23:29';
  return BR2.has(a)?'23:52':BR1.has(a)?'23:55':'23:52';
}
/* minutes since 05:00, so that times after midnight sort last */
const mins=t=>{const [h,m]=t.split(':').map(Number);return(h*60+m-300+1440)%1440};
function closing(r){
  if(!r)return '';
  const d=new Date(),now=mins(d.getHours()+':'+d.getMinutes()),last=lastFor(r),left=mins(last)-now;
  if(now>=mins('05:15')&&left>60)return '';
  const msg=now<mins('05:15')||left<0?L('المترو غالباً قفل في الاتجاه ده. أول قطار حوالي 5:15 الصبح.','Service has likely ended this way. First trains run about 05:15.'):L(`رحلتك قربت من الإغلاق: آخر قطار يقوم من أول الخط ${last}.`,`Close to closing: the last train leaves the terminus at ${last}.`);
  return `<section class="card warn" role="alert"><b>⏰ ${msg}</b></section>`;
}
const timesCard=()=>`<section class="card stack"><h2>🕔 ${L('أول وآخر قطار','First and last trains')}</h2><div class="scroll"><table><thead><tr><th>${L('الخط','Line')}</th><th>${L('القيام','Departure')}</th><th>${L('أول','First')}</th><th>${L('آخر','Last')}</th></tr></thead><tbody>${TIMES.map(t=>`<tr><td><span class="ln ln${t[0]}">${t[0]}</span></td><td>${L(t[1],t[2])}</td><td>${t[3]}</td><td><b>${t[4]}</b></td></tr>`).join('')}</tbody></table></div><p class="small muted">${L('التوقيت الشتوي من 29 أكتوبر 2026، نقلاً عن مصراوي. المواعيد بتتغير في المواسم.','Winter timetable from 29 October 2026, as reported by Masrawy. Times change by season.')}</p></section>`;

/* ================= أقرب محطة ================= */
const GEO_RAW='Helwan:29.8488,31.3343;Ain Helwan:29.8626,31.3250;Capital University:29.8695,31.3200;Wadi Hof:29.8791,31.3134;Hadayek Helwan:29.8972,31.3040;El-Maasara:29.9064,31.2995;Tora El-Asmant:29.9260,31.2875;Kozzika:29.9365,31.2814;Tora El-Balad:29.9467,31.2729;Sakanat El-Maadi:29.9533,31.2630;Maadi:29.9603,31.2577;Hadayek El-Maadi:29.9698,31.2508;Dar El-Salam:29.9820,31.2420;El-Zahraa:29.9955,31.2312;Mar Girgis:30.0062,31.2296;El-Malek El-Saleh:30.0177,31.2312;Al-Sayeda Zeinab:30.0292,31.2354;Saad Zaghloul:30.0357,31.2378;Sadat:30.0439,31.2357;Nasser:30.0535,31.2386;Orabi:30.0570,31.2423;Al-Shohadaa:30.0616,31.2463;Ghamra:30.0689,31.2647;El-Demerdash:30.0772,31.2779;Manshiet El-Sadr:30.0820,31.2875;Kobri El-Qobba:30.0872,31.2941;Hammamat El-Qobba:30.0912,31.2990;Saray El-Qobba:30.0977,31.3045;Hadayek El-Zaitoun:30.1060,31.3104;Helmeyet El-Zaitoun:30.1132,31.3140;El-Matareyya:30.1209,31.3137;Ain Shams:30.1310,31.3191;Ezbet El-Nakhl:30.1392,31.3246;El-Marg:30.1521,31.3358;New El-Marg:30.1636,31.3383;El-Mounib:29.9810,31.2123;Sakiat Mekki:29.9956,31.2085;Omm El-Misryeen:30.0060,31.2081;Giza:30.0107,31.2071;Faisal:30.0175,31.2037;Cairo University:30.0262,31.2009;El-Bohooth:30.0358,31.2003;Dokki:30.0385,31.2122;Opera:30.0419,31.2250;Mohamed Naguib:30.0453,31.2442;Attaba:30.0524,31.2468;Massara:30.0709,31.2451;Rod El-Farag:30.0806,31.2454;St. Teresa:30.0880,31.2455;El-Khalafawy:30.0978,31.2450;El-Mezallat:30.1041,31.2456;Koliet El-Zeraa:30.1137,31.2488;Shubra El-Kheima:30.1225,31.2447;Fair Zone:30.0730,31.3006;Koleyet El-Banat:30.0842,31.3290;Stadium:30.0727,31.3173;Al-Ahram:30.0918,31.3263;Abbassia:30.0698,31.2808;Abdou Pasha:30.0647,31.2749;El-Geish:30.0617,31.2670;Bab El-Shaaria:30.0539,31.2560';
const GEO=Object.fromEntries(GEO_RAW.split(';').map(x=>{const [k,v]=x.split(':');return[k,v.split(',').map(Number)]}));
function km(a,b){const R=Math.PI/180,x=(b[1]-a[1])*R*Math.cos((a[0]+b[0])*R/2),y=(b[0]-a[0])*R;return Math.hypot(x,y)*6371}
const nearestOf=pos=>Object.entries(GEO).filter(([id])=>ST[id]).map(([id,g])=>[id,km(pos,g)]).sort((a,b)=>a[1]-b[1])[0];
let near='';
function locate(){
  const fail=()=>{near=L('مقدرناش نحدد مكانك. اسمح بالموقع، وافتح الموقع من استضافة HTTPS.','Could not get your location. Allow access and open the site from HTTPS hosting.');render()};
  if(!navigator.geolocation)return fail();
  near=L('بندوّر على مكانك...','Locating...');render();
  navigator.geolocation.getCurrentPosition(p=>{const [id,d]=nearestOf([p.coords.latitude,p.coords.longitude]);U.from=U.station=id;U.line=ST[id].lines[0];near=L(`أقرب محطة: ${nm(id)} (حوالي ${d.toFixed(1)} كم في خط مستقيم)`,`Nearest: ${nm(id)} (about ${d.toFixed(1)} km in a straight line)`);render()},fail,{timeout:10000});
}
const nearCard=()=>`<section class="card stack"><button class="btn green" data-act="locate">📍 ${L('أقرب محطة ليا','Find my nearest station')}</button>${near?`<p role="status"><b>${near}</b></p>`:''}<p class="small muted">${L('يغطي 62 محطة من 84. محطات الخط الثالث الأحدث غير مشمولة بعد.','Covers 62 of 84 stations. Newer Line 3 stations are not included yet.')}</p></section>`;

/* ================= دليل الخروج ================= */
const EXITS={Sadat:[['ميدان التحرير','Tahrir Square'],['المتحف المصري','Egyptian Museum']],'Al-Shohadaa':[['محطة قطار رمسيس','Ramses railway station'],['ميدان رمسيس','Ramses Square']],Opera:[['دار الأوبرا المصرية','Cairo Opera House'],['برج القاهرة','Cairo Tower']],Attaba:[['سور الأزبكية للكتب','Azbakeya book market'],['منطقة الموسكي','El-Mosky market']],'Mar Girgis':[['الكنيسة المعلقة','Hanging Church'],['المتحف القبطي','Coptic Museum']],'Cairo University':[['جامعة القاهرة','Cairo University']],'Saad Zaghloul':[['ضريح سعد زغلول','Saad Zaghloul mausoleum']],'Al-Sayeda Zeinab':[['مسجد السيدة زينب','Al-Sayeda Zeinab Mosque']],Giza:[['محطة قطار الجيزة','Giza railway station']],Maspero:[['مبنى ماسبيرو','Maspero TV building'],['كورنيش النيل','Nile Corniche']],Stadium:[['استاد القاهرة','Cairo Stadium'],['مونوريل شرق النيل','East Nile Monorail']],'Fair Zone':[['أرض المعارض','Exhibition grounds']],'Adly Mansour':[['الأتوبيس الترددي السريع (BRT)','Bus Rapid Transit (BRT)']],'Ring Road':[['الأتوبيس الترددي السريع (BRT)','Bus Rapid Transit (BRT)']]};
const exitCard=id=>`<section class="card stack"><h2>🚪 ${L('دليل الخروج','Exit guide')} · ${nm(id)}</h2>${EXITS[id]?`<ul>${EXITS[id].map(e=>`<li>${L(...e)}</li>`).join('')}</ul>`:`<p class="muted">${L('معالم المحطة دي لسه ما اتضافتش.','Landmarks for this station are not added yet.')}</p>`}</section>`;

/* ================= الإبلاغ عن مشكلة أو مفقودات ================= */
const KINDS=[['عطل مصعد أو سلم','Lift or escalator fault'],['حاجة ضاعت مني','I lost something'],['مشكلة تانية','Something else']];
const reportCard=()=>`<section class="card stack"><h2>📣 ${L('بلّغ عن مشكلة أو مفقودات','Report a problem or lost item')}</h2>
 <label class="field">${L('النوع','Type')}${sel('rep-kind','kind',KINDS.map((k,i)=>[i,L(...k)]))}</label>
 <label class="field">${L('المحطة','Station')}<input class="input" id="rep-st" value="${nm(U.station)}" readonly></label>
 <label class="field">${L('التفاصيل','Details')}<input class="input" id="rep-text" maxlength="200"></label>
 <button class="btn red" data-act="report">${L('سجّل البلاغ','Save report')}</button>
 <p class="small muted">${L('يتم تسجيل البلاغ برقم مرجعي لمتابعته. في الطوارئ تواصل مع موظف المحطة فوراً.','Report saved with a reference ID. In emergencies, alert station staff immediately.')}</p>
 ${P.reports.map(r=>`<div class="sms"><b>${r.id}</b> · ${L(...KINDS[r.kind])} · ${nm(r.station)}<br>${esc(r.text)}<br><span class="small muted">${when(r.t)}</span></div>`).join('')}</section>`;

/* ---------- attach to pages ---------- */
const base={book:V.book,map:V.map,ticket:V.ticket};
V.book=()=>{const r=U.mode==='quick'?null:route(U.from,U.to);return base.book()+closing(r)+`<div class="grid"><section class="card stack"><h2>⭐ ${L('احفظ المشوار ده','Save this trip')}</h2><label class="field">${L('اسم المشوار','Trip name')}<input class="input" id="favname" maxlength="30" placeholder="${L('البيت ← الجامعة','Home → University')}"></label><button class="btn" data-act="addfav">${L('أضف للمفضلة','Add to favourites')}</button></section>${favs()}${nearCard()}</div>`};
V.map=()=>base.map()+`<div class="grid">${nearCard()}${exitCard(U.station)}</div>${timesCard()}${reportCard()}`;
V.ticket=()=>base.ticket()+(P.sub?`<div class="grid">${subAlert()}<section class="card stack"><h2>${L('مرور بالاشتراك','Ride with your pass')}</h2><p class="muted small">${L('خصم رحلة واحدة مباشرة من كارت الاشتراك.','Deducts one trip directly from your subscription pass.')}</p><button class="btn green" data-act="usepass">${L('مرّر الكارت','Tap pass')}</button></section></div>`:'');

Object.assign(A,{
  addfav(){if(!route(U.from,U.to))return toast(L('اختار محطتين مختلفتين','Choose two different stations'));
    if(P.favs.some(f=>f.from===U.from&&f.to===U.to))return toast(L('المشوار محفوظ بالفعل','Already saved'));
    P.favs.push({name:$('#favname').value.trim(),from:U.from,to:U.to});render();toast(L('اتحفظ ✓','Saved ✓'))},
  locate,
  report(){const text=$('#rep-text').value.trim();if(!text)return toast(L('اكتب تفاصيل المشكلة','Describe the problem'));
    const repId='B-'+Date.now().toString(36).toUpperCase();P.reports.unshift({id:repId,t:Date.now(),kind:+U.kind,station:U.station,text});try{fb(`reports/${repId}`,'PUT',{id:repId,user_phone:P.user?P.user.phone:'guest',station:U.station,kind:+U.kind,details:text,createdAt:Date.now()})}catch(e){}P.reports=P.reports.slice(0,5);render();toast(L('اتسجل البلاغ على جهازك','Report saved on this device'))},
  usepass(){if(!P.sub||daysLeft()<=0||P.sub.trips===0)return toast(L('الاشتراك محتاج تجديد','Your pass needs renewing'));
    gateBeep(true);if(P.sub.trips!==null)P.sub.trips--;log('trip','رحلة بالاشتراك','Ride with pass');render();toast(L('تم المرور بنجاح - رحلة سعيدة','Passed. Have a nice trip!'))}
});

document.addEventListener('DOMContentLoaded',start);
