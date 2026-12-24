/* PICTO Órdenes · versión propia (Firebase + Google)
   Sustituye las funciones de Claude (window.claude.use) por:
   - Firestore (base de datos sincronizada)
   - Inicio de sesión con Google + lista de cuentas autorizadas
   - Google Calendar, Drive y Gmail con la cuenta de cada usuario
   - Gemini (IA gratuita) para «Detectar material»               */
(()=>{'use strict';
const CFG=window.PICTO_CONFIG||{};
window.PICTO_FB=true;window.PICTO_URL=location.origin+location.pathname;
const ADMIN=String(CFG.adminEmail||'').toLowerCase();
const SCOPES=['https://www.googleapis.com/auth/calendar','https://www.googleapis.com/auth/drive','https://www.googleapis.com/auth/gmail.send'].join(' ');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- pantalla de acceso ---------- */
function gate(html){let g=$('#fbgate');if(!g){g=document.createElement('div');g.id='fbgate';document.body.appendChild(g)}g.innerHTML=`<div class="fbbox"><div class="fblogo"><b>PICTO</b><small>Órdenes</small></div>${html}</div>`;return g}
function gateOff(){$('#fbgate')?.remove()}
const st=document.createElement('style');st.textContent=`#fbgate{position:fixed;inset:0;z-index:9999;background:#f4f2f8;display:flex;align-items:center;justify-content:center;font-family:'Barlow Semi Condensed',sans-serif}
#fbgate .fbbox{background:#fff;border-radius:14px;box-shadow:0 10px 40px rgba(60,40,110,.15);padding:34px 38px;max-width:420px;text-align:center}
#fbgate .fblogo b{font-size:34px;color:#7351B5;letter-spacing:.02em}#fbgate .fblogo small{display:block;color:#888;margin-top:-4px;font-size:14px;letter-spacing:.2em;text-transform:uppercase}
#fbgate p{color:#555;font-size:15px;line-height:1.4}#fbgate button{margin-top:10px;background:#7351B5;color:#fff;border:0;border-radius:8px;padding:11px 20px;font:600 16px inherit;cursor:pointer;font-family:inherit}
#fbgate button.sec{background:#eee;color:#333;margin-left:6px}#fbgate .err{color:#E53935;font-weight:600}
.gchip{margin-right:8px;font-size:12.5px;border:1px solid #FB8C00;color:#FB8C00;background:#fff;border-radius:14px;padding:3px 10px;cursor:pointer;font-family:inherit}.gchip.ok{border-color:#43A047;color:#43A047}
.gchip.blink{animation:gblink 1s ease-in-out 6;box-shadow:0 0 0 3px rgba(251,140,0,.35)}@keyframes gblink{50%{background:#FB8C00;color:#fff}}
#gremind{position:fixed;inset:0;z-index:9000;background:rgba(30,20,50,.45);display:flex;align-items:center;justify-content:center;padding:16px;font-family:'Barlow Semi Condensed',sans-serif}
#gremind .grbox{background:#fff;border-radius:14px;box-shadow:0 10px 40px rgba(0,0,0,.25);padding:26px 28px;max-width:400px;width:100%;text-align:center}
#gremind .grg{width:52px;height:52px;border-radius:50%;border:2px solid #FB8C00;color:#FB8C00;font-weight:800;font-size:26px;display:grid;place-items:center;margin:0 auto 8px}
#gremind h3{margin:4px 0 8px;font-size:22px;color:#333}#gremind p{color:#555;font-size:15px;line-height:1.4;margin:6px 0}#gremind .grsm{font-size:14px;color:#777}
#gremind .grbtn{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:14px}#gremind button{background:#7351B5;color:#fff;border:0;border-radius:8px;padding:11px 18px;font:600 16px inherit;font-family:inherit;cursor:pointer}#gremind button.sec{background:#eee;color:#333}`;
document.head.appendChild(st);

if(!CFG.firebase||!CFG.firebase.apiKey){gate('<p class="err">Falta configurar la aplicación (config.js).</p>');return}
firebase.initializeApp(CFG.firebase);
const auth=firebase.auth();const fs=firebase.firestore();
try{fs.enablePersistence({synchronizeTabs:true}).catch(()=>{})}catch{}

/* ---------- bloqueos (leases) como en Claude ---------- */
firebase.firestore.DocumentReference.prototype.acquire=async function({holder,ttlMs}={}){const ref=this;
 return fs.runTransaction(async tx=>{const d=await tx.get(ref);const now=Date.now();const x=d.exists?d.data():null;
  if(x&&x.until>now&&x.holder!==holder)return{acquired:false};tx.set(ref,{holder:holder||'',until:now+(ttlMs||30000)});return{acquired:true}})};
/* update de Claude = fusión en profundidad; en Firestore se traduce a rutas de campo */
const FP=firebase.firestore.FieldPath;const plain=v=>!!v&&typeof v==='object'&&!Array.isArray(v)&&Object.prototype.toString.call(v)==='[object Object]'&&(!v.constructor||v.constructor.name==='Object');
const _upd=firebase.firestore.DocumentReference.prototype.update;
firebase.firestore.DocumentReference.prototype.update=function(data){if(!plain(data))return _upd.apply(this,arguments);const args=[];
 const walk=(o,path)=>{for(const[k,v]of Object.entries(o)){const p=[...path,k];if(plain(v)&&Object.keys(v).length)walk(v,p);else args.push(new FP(...p),v===undefined?null:v)}};walk(data,[]);
 if(!args.length)return Promise.resolve();return _upd.apply(this,args)};

/* ---------- usuarios ---------- */
let ME=null,ACC={emails:[],admins:[]};
const isAdmin=()=>!!ME&&(ME.email===ADMIN||(ACC.admins||[]).map(x=>String(x).toLowerCase()).includes(ME.email));
const userApi={id:async()=>ME?.email||'',me:async()=>ME?{name:ME.name,avatarUrl:ME.photo}:null,canEdit:async()=>isAdmin(),can:async()=>true,
 profiles:async ids=>{const out={};await Promise.all(ids.map(async id=>{try{const d=await fs.doc('users/'+id).get();if(d.exists)out[id]=d.data()}catch{}}));return out}};
window.PICTO_ACCESS={get:()=>({...ACC}),isAdmin,me:()=>ME?.email||'',admin:ADMIN,
 save:async acc=>{const clean=a=>[...new Set((a||[]).map(x=>String(x).trim().toLowerCase()).filter(x=>/.+@.+\..+/.test(x)))];ACC={emails:clean(acc.emails),admins:clean(acc.admins)};await fs.doc('config/access').set(ACC)},
 signOut:()=>auth.signOut().then(()=>location.reload())};

/* ---------- token de Google (Calendar, Drive, Gmail) ---------- */
let TOK=null,TOKexp=0,tc=null,pending=null;
function tokenClient(){if(tc||!window.google?.accounts?.oauth2||!CFG.googleClientId)return tc;
 tc=google.accounts.oauth2.initTokenClient({client_id:CFG.googleClientId,scope:SCOPES,hint:ME?.email,callback:r=>{const p=pending;pending=null;if(r&&r.access_token){TOK=r.access_token;HAD=true;TOKexp=Date.now()+(r.expires_in-120)*1000;try{sessionStorage.setItem('gtok',JSON.stringify({t:TOK,e:TOKexp}))}catch{}chip();p?.res(TOK);dispatchEvent(new Event('picto-google'))}else p?.rej({code:'needs_reauth',message:'Google no dio permiso'})},
  error_callback:e=>{const p=pending;pending=null;p?.rej({code:'needs_reauth',message:e?.type||'ventana cerrada'})}});return tc}
try{const s=JSON.parse(sessionStorage.getItem('gtok')||'null');if(s&&s.e>Date.now()){TOK=s.t;TOKexp=s.e}}catch{}
function askToken(prompt){const c=tokenClient();if(!c)return Promise.reject({code:'server_unavailable',message:'Google no está disponible'});
 if(pending)return pending.p;let res,rej;const p=new Promise((a,b)=>{res=a;rej=b});pending={p,res,rej};c.requestAccessToken({prompt:prompt??''});return p}
const tokOk=()=>TOK&&Date.now()<TOKexp;window.PICTO_GOK=()=>!!tokOk();window.PICTO_GASK=()=>askToken('');
async function token(){if(tokOk())return TOK;throw{code:'needs_reauth',message:'Pulsa «Conectar Google» arriba'}}
// con cada clic del usuario renovamos el permiso si está a punto de caducar (los navegadores solo dejan abrir la ventana tras un clic)
let HAD=!!TOK;document.addEventListener('click',e=>{if(!ME||!HAD||e.target.closest?.('#fbgate,#gchip,#gremind'))return;if(!tokOk()||TOKexp-Date.now()<5*60000)askToken('').catch(()=>{})},true);
function chip(){const me=$('#me');if(!me)return;let c=$('#gchip');if(!c){c=document.createElement('button');c.id='gchip';c.className='gchip';me.parentNode.insertBefore(c,me);c.onclick=()=>askToken(tokOk()?'':'consent').then(()=>toastG('Google conectado: Drive, Calendar y Gmail.')).catch(()=>{})}
 c.classList.toggle('ok',tokOk());c.textContent=tokOk()?'Google conectado':'Conectar Google';c.title='Permiso para usar tu Drive, Calendar y Gmail desde la web'}
setInterval(chip,30000);
/* aviso al abrir: si Google no está conectado, ventanita recordando pulsar el botón */
function gRemind(){if(tokOk()||$('#gremind')||$('#fbgate'))return;const w=document.createElement('div');w.id='gremind';
 w.innerHTML=`<div class="grbox"><div class="grg">G</div><h3>Conecta Google</h3><p>Google no está conectado en este dispositivo. Sin conectarlo no se guardan los archivos en Drive, no se actualiza el calendario ni se envían los avisos por email.</p><p class="grsm">Pulsa <b>«Conectar Google»</b> (arriba a la derecha; en el móvil, el círculo <b>G</b>).</p><div class="grbtn"><button id="grOk">Conectar Google ahora</button><button id="grNo" class="sec">Más tarde</button></div></div>`;
 document.body.appendChild(w);const close=()=>w.remove();
 $('#grNo').onclick=close;w.onclick=e=>{if(e.target===w)close()};
 $('#grOk').onclick=()=>{close();askToken('').then(()=>toastG('Google conectado: Drive, Calendar y Gmail.')).catch(()=>{const c=$('#gchip');if(c){c.classList.add('blink');setTimeout(()=>c.classList.remove('blink'),6000)}})}}
function toastG(m){const t=$('#toasts');if(!t)return;const d=document.createElement('div');d.className='toast ok';d.textContent=m;t.appendChild(d);setTimeout(()=>d.remove(),4000)}

async function gfetch(url,opt={},retry=true){const t=await token();const r=await fetch(url,{...opt,headers:{Authorization:'Bearer '+t,...(opt.headers||{})}});
 if(r.status===401){TOK=null;chip();if(retry){try{await askToken('');return gfetch(url,opt,false)}catch{}}throw{code:'needs_reauth',message:'Permiso de Google caducado: pulsa «Conectar Google»'}}
 if(r.status===204)return{};const txt=await r.text();let j=null;try{j=txt?JSON.parse(txt):{}}catch{j={raw:txt}}
 if(!r.ok)throw{code:r.status===404||r.status===410?'tool_error':r.status===403?'tool_error':'server_unavailable',status:r.status,message:j?.error?.message||('Google '+r.status)};return j}

/* ---------- Calendar / Gmail / Drive con la misma interfaz que los conectores ---------- */
const CAL='https://www.googleapis.com/calendar/v3',DRV='https://www.googleapis.com/drive/v3',UPL='https://www.googleapis.com/upload/drive/v3';
const evBody=i=>{const d=s=>String(s||'').slice(0,10);const b={summary:i.summary,description:i.description||'',location:i.location||''};
 if(i.times){b.start=i.times.start;b.end=i.times.end}else if(i.allDay!==false){b.start={date:d(i.startTime)};b.end={date:d(i.endTime)||d(i.startTime)}}else{b.start={dateTime:i.startTime};b.end={dateTime:i.endTime}}
 if(i.useDefaultReminders===false)b.reminders={useDefault:false,overrides:[]};return b};
const b64u=s=>btoa(unescape(encodeURIComponent(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const encH=s=>/^[\x00-\x7F]*$/.test(s)?s:'=?UTF-8?B?'+btoa(unescape(encodeURIComponent(s)))+'?=';
const blobOf=async c=>{if(c&&c.$file)return{blob:c.$file.data,type:c.$file.type};const bin=atob(String(c||''));const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return{blob:new Blob([u])}};
const fileOut=f=>({...f,title:f.name,viewUrl:f.webViewLink});
function driveQ(q){return String(q||'').replace(/parentId\s*=\s*'([^']+)'/g,"'$1' in parents").replace(/\btitle\b/g,'name')}
const TOOLS={
 'Google Calendar':{
  list_calendars:async()=>{const j=await gfetch(CAL+'/users/me/calendarList?minAccessRole=writer&maxResults=250');return{calendars:j.items||[]}},
  // cambios desde una fecha (incluye eventos borrados), para traer a la web lo que se mueve en Google
  list_events:async i=>{const items=[];let pageToken='',updated='';do{const p=new URLSearchParams({showDeleted:'true',maxResults:'250',timeZone:'Europe/Madrid',updatedMin:i.updatedMin,fields:'updated,nextPageToken,items(id,status,updated,start,end)'});if(pageToken)p.set('pageToken',pageToken);
   const j=await gfetch(`${CAL}/calendars/${encodeURIComponent(i.calendarId)}/events?${p}`,{},false);items.push(...(j.items||[]));if(!updated)updated=j.updated;pageToken=j.nextPageToken||''}while(pageToken);return{items,updated}},
  get_event:async i=>gfetch(`${CAL}/calendars/${encodeURIComponent(i.calendarId)}/events/${encodeURIComponent(i.eventId)}?timeZone=Europe%2FMadrid`,{},false),
  create_event:async i=>gfetch(`${CAL}/calendars/${encodeURIComponent(i.calendarId)}/events?sendUpdates=none`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(evBody(i))}),
  update_event:async i=>gfetch(`${CAL}/calendars/${encodeURIComponent(i.calendarId)}/events/${encodeURIComponent(i.eventId)}?sendUpdates=none`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify(evBody(i))}),
  delete_event:async i=>gfetch(`${CAL}/calendars/${encodeURIComponent(i.calendarId)}/events/${encodeURIComponent(i.eventId)}?sendUpdates=none`,{method:'DELETE'})},
 'Gmail':{
  send_message:async i=>{const to=(Array.isArray(i.to)?i.to:[i.to]).filter(Boolean).join(', ');const bd='picto'+Math.random().toString(36).slice(2);
   const b64=t=>btoa(unescape(encodeURIComponent(t||''))).replace(/.{1,76}/g,'$&\r\n').trim();
   const raw=[`To: ${to}`,`Subject: ${encH(i.subject||'')}`,'MIME-Version: 1.0',`Content-Type: multipart/alternative; boundary="${bd}"`,'',`--${bd}`,'Content-Type: text/plain; charset=UTF-8','Content-Transfer-Encoding: base64','',b64(i.body||''),`--${bd}`,'Content-Type: text/html; charset=UTF-8','Content-Transfer-Encoding: base64','',b64(i.htmlBody||esc(i.body||'').replace(/\n/g,'<br>')),`--${bd}--`,''].join('\r\n');
   return gfetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({raw:b64u(raw)})})}},
 'Google Drive':{
  search_files:async i=>{const p=new URLSearchParams({q:driveQ(i.query),pageSize:String(i.pageSize||100),fields:'files(id,name,mimeType,webViewLink,createdTime,size)',supportsAllDrives:'true',includeItemsFromAllDrives:'true'});
   const j=await gfetch(DRV+'/files?'+p);return{files:(j.files||[]).map(fileOut)}},
  create_file:async i=>{const meta={name:i.title,mimeType:i.contentMimeType,parents:i.parentId?[i.parentId]:undefined};const q='?supportsAllDrives=true&fields=id,name,mimeType,webViewLink';
   if(i.contentMimeType==='application/vnd.google-apps.folder'||i.base64Content==null)return fileOut(await gfetch(DRV+'/files'+q,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(meta)}));
   const{blob,type}=await blobOf(i.base64Content);if(type&&!meta.mimeType)meta.mimeType=type;
   // subida reanudable: admite archivos grandes
   const t=await token();const start=await fetch(UPL+'/files'+q+'&uploadType=resumable',{method:'POST',headers:{Authorization:'Bearer '+t,'Content-Type':'application/json; charset=UTF-8','X-Upload-Content-Type':meta.mimeType||'application/octet-stream'},body:JSON.stringify(meta)});
   if(!start.ok){if(start.status===401){TOK=null;chip();throw{code:'needs_reauth',message:'Permiso de Google caducado'}}throw{code:'tool_error',message:'Drive '+start.status}}
   const loc=start.headers.get('Location');const up=await fetch(loc,{method:'PUT',headers:{'Content-Type':meta.mimeType||'application/octet-stream'},body:blob});
   if(!up.ok)throw{code:'tool_error',message:'Drive no aceptó el archivo ('+up.status+')'};return fileOut(await up.json())}}};
const mcpApi={callTool:async(srv,tool,input)=>{const f=TOOLS[srv]?.[tool];if(!f)throw{code:'not_in_manifest',message:`${srv}/${tool}`};return{payload:await f(input||{})}},
 listTools:async()=>({fileArgs:true})};

/* ---------- IA gratuita: Gemini ---------- */
let AI={key:'',model:''};
window.PICTO_AI={get:()=>({...AI}),save:async a=>{AI={key:String(a.key||'').trim(),model:String(a.model||'').trim()};await fs.doc('config/ai').set(AI)}};
const sampleApi={json:async(prompt)=>{if(!AI.key)throw{code:'sampling_disabled',message:'Falta la clave de Gemini (Ajustes)'};const model=AI.model||'gemini-flash-latest';
 const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(AI.key)}`,{method:'POST',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({contents:[{role:'user',parts:[{text:prompt}]}],generationConfig:{temperature:0,responseMimeType:'application/json'}})});
 if(r.status===429)throw{code:'rate_limited',message:'Límite gratuito de Gemini alcanzado'};const j=await r.json().catch(()=>({}));if(!r.ok)throw{code:'server_unavailable',message:j?.error?.message||('Gemini '+r.status)};
 const txt=(j.candidates?.[0]?.content?.parts||[]).map(p=>p.text||'').join('').trim().replace(/^```(?:json)?\s*|\s*```$/g,'');return JSON.parse(txt)}};

/* ---------- descargas y logotipo ---------- */
const dlApi={save:async({filename,data})=>{const blob=data instanceof Blob?data:new Blob([data]);const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download=filename;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(u);a.remove()},2000);return{status:'saved'}}};
const assetsApi={upload:async file=>{if(!/^image\//.test(file.type))throw{code:'unsupported',message:'Solo imágenes'};const img=new Image();img.src=URL.createObjectURL(file);await img.decode();
 const sc=Math.min(1,500/img.naturalWidth,300/img.naturalHeight);const c=document.createElement('canvas');c.width=Math.round(img.naturalWidth*sc);c.height=Math.round(img.naturalHeight*sc);c.getContext('2d').drawImage(img,0,0,c.width,c.height);
 return{id:c.toDataURL('image/png')}}};
window.PICTO_BLOB=id=>String(id||'').startsWith('data:')?id:'';

/* ---------- arranque: sesión + autorización ---------- */
let ready,readyRes;ready=new Promise(r=>readyRes=r);
window.claude={use:async n=>{await ready;return{db:fs,user:userApi,mcp:mcpApi,sample:AI.key?sampleApi:null,downloads:dlApi,assets:assetsApi}[n]??null}};
function login(msg){gate(`${msg?`<p class="err">${msg}</p>`:''}<p>Entra con tu cuenta de Google. Solo pueden acceder las cuentas autorizadas por el administrador.</p><button id="fbin">Entrar con Google</button>`);
 $('#fbin').onclick=()=>{const p=new firebase.auth.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});auth.signInWithPopup(p).catch(e=>login(e?.code==='auth/popup-closed-by-user'?'':'No se pudo iniciar sesión: '+esc(e?.message||e)))}}
auth.onAuthStateChanged(async u=>{if(!u){login();return}
 const email=String(u.email||'').toLowerCase();ME={email,name:u.displayName||email,photo:u.photoURL||''};
 gate('<p>Comprobando acceso…</p>');
 try{const a=await fs.doc('config/access').get();ACC=a.exists?{emails:[],admins:[],...a.data()}:{emails:[],admins:[]}}
 catch(e){if(email!==ADMIN){gate(`<p class="err">La cuenta ${esc(email)} no tiene acceso.</p><p>Pide al administrador (${esc(ADMIN)}) que la autorice en Ajustes › Usuarios autorizados.</p><button id="fbout" class="sec">Usar otra cuenta</button>`);$('#fbout').onclick=()=>auth.signOut();return}}
 try{const ai=await fs.doc('config/ai').get();if(ai.exists)AI={key:'',model:'',...ai.data()}}catch{}
 try{await fs.doc('users/'+email).set({name:ME.name,photo:ME.photo,last:Date.now()},{merge:true})}catch{}
 gateOff();readyRes();setTimeout(chip,800);setTimeout(gRemind,1800);
 const me=$('#me');if(me){me.style.cursor='pointer';me.title='Pulsa para cerrar sesión';me.addEventListener('click',()=>{if(confirm(`¿Cerrar la sesión de ${email}?`))window.PICTO_ACCESS.signOut()})}});
})();
