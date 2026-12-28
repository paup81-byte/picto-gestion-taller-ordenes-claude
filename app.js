{
'use strict';
/* ================= utilidades ================= */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const todayISO=()=>{const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)};
const fdate=s=>s?String(s).slice(8,10)+'/'+String(s).slice(5,7)+'/'+String(s).slice(0,4):'';
const fdt=t=>t?new Date(t).toLocaleString('es-ES',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}):'';
const fd=t=>t?new Date(t).toLocaleDateString('es-ES'):'';
const norm=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const nkey=s=>norm(s).replace(/[^a-z0-9]/g,'');
const num=v=>{const n=parseFloat(String(v??'').replace(',','.'));return isFinite(n)?n:0};
const clone=o=>JSON.parse(JSON.stringify(o??null));
const fixUrl=u=>{u=String(u||'').trim();if(!u)return'';if(!/^[a-z]+:\/\//i.test(u))u='https://'+u;return u};
const safeUrl=u=>/^https?:\/\//i.test(u||'')?u:'';
const LS={get(k,d){try{const v=localStorage.getItem('picto.'+k);return v==null?d:JSON.parse(v)}catch{return d}},set(k,v){try{localStorage.setItem('picto.'+k,JSON.stringify(v))}catch{}}};
const I=p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const IC={
 doc:I('<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>'),
 trash:I('<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>'),
 cart:I('<path d="M3 4h2l2.4 11h10.2L20 8H6.2"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>'),
 pin:I('<path d="M12 21s-6-5.4-6-11a6 6 0 0 1 12 0c0 5.6-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>'),
 dl:I('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'),
 check:I('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
 plus:I('<path d="M12 5v14M5 12h14"/>'),
 x:I('<path d="M6 6l12 12M18 6L6 18"/>'),
 up:I('<path d="M6 15l6-6 6 6"/>'),down:I('<path d="M6 9l6 6 6-6"/>'),
 copy:I('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>'),
 pdf:I('<path d="M6 9V3h12v6M6 18H4v-7h16v7h-2"/><path d="M7 14h10v7H7z"/>'),
 undo:I('<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>'),
 link:I('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
 file:I('<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/>'),
 list:I('<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>'),
 cal:I('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
 grid:I('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14h18M9 4v16"/>'),
 hist:I('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>'),
 users:I('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>'),
 layers:I('<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>'),
 truck:I('<path d="M2 6h11v10H2zM13 10h4l4 4v2h-8"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>'),
 box:I('<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>'),
 cut:I('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 8L20 18M8.5 16L20 6"/>'),
 gear:I('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 0 1-4 0v-.1a1.6 1.6 0 0 0-2.7-1.1l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3.6 15H3a2 2 0 0 1 0-4h.1a1.6 1.6 0 0 0 1.1-2.7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 9.7 4V3a2 2 0 0 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0 1.1 2.7H21a2 2 0 0 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/>'),
 roll:I('<ellipse cx="7" cy="12" rx="3" ry="7"/><path d="M7 5h11v14H7M18 5c1.7 0 3 3.1 3 7s-1.3 7-3 7"/>'),
 new:I('<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M13 12v6M10 15h6"/>'),
 upl:I('<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>'),
 ext:I('<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>'),
 ai:I('<path d="M11 3l1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9z"/><path d="M19 14l.9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9z"/>')
};

/* ================= configuración por defecto ================= */
const LOCS=['Palma','Marratxí','Inca','Alcúdia','Pollença','Manacor','Llucmajor','Arenal','Calvià','Andratx','Sóller','Santa Maria','Binissalem','Consell','Alaró','Muro','Sa Pobla','Santa Margalida','Can Picafort','Artà','Capdepera','Son Servera','Sant Llorenç','Felanitx','Campos','Santanyí','Ses Salines','Porreres','Montuïri','Algaida','Sineu','Petra','Esporles','Valldemossa','Bunyola'];
const DEF={
 phases:[{id:'imp',name:'IMPRESIÓN',color:'#4CAF50'},{id:'sb',name:'STAND BY',color:'#FF6D00'},{id:'ti',name:'TALLER/INSTALA',color:'#FFC107'},{id:'ter',name:'TERMINADO',color:'#FF2435',final:true}],
 design:[{id:'est',name:'Estudio',bg:'#ECEFF1',fg:'#37474F'},{id:'pen',name:'Pendiente',bg:'#F5A623',fg:'#FFFFFF'},{id:'des',name:'Descarga',bg:'#CFD8DC',fg:'#263238',auto:true},{id:'sby',name:'Stand by',bg:'#FF6D00',fg:'#FFFFFF'},{id:'np',name:'No procede',bg:'#546E7A',fg:'#FFFFFF'}],
 outs:[{id:'rec',name:'Recogen',loc:false,mode:'rec'},{id:'ent',name:'Entrega',loc:true,mode:'ent'},{id:'env',name:'Envío',loc:true,mode:'env'},{id:'ins',name:'Instalación',loc:true,mode:''}],
 locs:LOCS, startNum:1, row:'compact', hidden:[], sort:{k:'num',d:-1}, logo:''
};
const SPECS=['Vinilos','Laminados','Soportes rígidos','Metacrilato','Aluminio','Hierro','Iluminación LED','Neón LED','Letras corpóreas','Rótulos luminosos','Fresado CNC','Corte láser','Lacado','Lonas','Banderas','Photocalls','Displays','Impresión externa','Transporte','Instalaciones','Plataformas elevadoras'];
const PED_ST=[{id:'pen',n:'Pendiente de pedir',c:'#FB8C00'},{id:'ped',n:'Pedido',c:'#1E88E5'},{id:'fab',n:'En fabricación',c:'#8E24AA'},{id:'env',n:'Enviado',c:'#00897B'},{id:'rec',n:'Recibido',c:'#43A047'},{id:'inc',n:'Incidencia',c:'#E53935'}];
const WAIT=['ped','fab','env','inc'];
const MTABS=[['mat','Impresión'],['lam','Laminados'],['sop','Planchas'],['aca','Acabados']];
const isLamP=p=>norm((p.cat||'')+' '+(p.name||'')).includes('lamin');
const variants=codeId=>[...S.prods.values()].filter(p=>p.active!==false&&!isLamP(p)&&(p.codes||[]).includes(codeId)).sort((a,b)=>(a.created||0)-(b.created||0)||norm(a.name).localeCompare(norm(b.name)));
const lamProds=()=>[...S.prods.values()].filter(p=>p.active!==false&&isLamP(p)).sort((a,b)=>norm(a.name).localeCompare(norm(b.name)));
const varTxt=p=>p?[p.name,p.brand,p.ref&&'ref. '+p.ref,num(p.w)?p.w+' cm':''].filter(Boolean).join(' · '):'';
const isLamCode=id=>{const c=catItem('mat',id);return!!c&&/lamin/.test(norm(c.name))};
const parsePlates=s=>[...String(s||'').matchAll(/(\d+(?:[.,]\d+)?)\s*[x×*]\s*(\d+(?:[.,]\d+)?)/g)].map(m=>[num(m[1]),num(m[2])]);
const platesOf=sop=>parsePlates(catItem('sop',sop)?.plate);
const colorsOf=sop=>String(catItem('sop',sop)?.cols||'').split(/[,;]+/).map(x=>x.trim()).filter(Boolean);
const CATS=[['mat','Códigos de impresión','Código de impresión'],['lam','Códigos de laminado','Código de laminado'],['sop','Códigos de soporte','Código de soporte'],['aca','Códigos de acabado','Código de acabado']];
const COLS=[['sel',''],['num','Nº'],['cli','Cliente'],['work','Trabajo'],['out','Salida'],['loc','Localidad'],['des','Diseño'],['phase','Fase'],['st','Estado'],['urg','URG'],['due','Fecha salida'],['notes','Notas'],['act','Acciones']];
const COLW={sel:'32px',num:'92px',cli:'11%',work:'',out:'104px',loc:'130px',des:'150px',phase:'150px',st:'72px',urg:'50px',due:'128px',notes:'56px',act:'118px'};
const FL={'disp.carrier':'Transportista','disp.tracking':'Nº seguimiento','disp.bultos':'Bultos','disp.peso':'Peso','disp.dims':'Dimensiones','disp.date':'Fecha de salida','disp.who':'Persona','disp.notes':'Obs. de salida','disp.cost_ref':'Ref./albarán',gcalCal:'Calendario',num:'Nº orden',cli:'Cliente',work:'Trabajo',out:'Salida',loc:'Localidad',addr:'Dirección',des:'Diseño',phase:'Fase',urg:'Urgente',due:'Fecha salida',days:'Duración (días)',notes:'Notas',entry:'Fecha entrada',contact:'Contacto',phone:'Teléfono',email:'Email',mfg:'Obs. fabricación',path:'Ruta servidor',desNotes:'Notas de diseño','inst.ops':'Operarios','inst.bultos':'Bultos','inst.carrier':'Transportista','inst.hour':'Hora'};
const LF={imp:'Impresión',plate:'Placa',col:'Color',code:'Código',matP:'Material concreto',lamP:'Laminado concreto',sopP:'Plancha concreta',ref:'REF',desc:'Descripción',uds:'Unidades',w:'Ancho',h:'Alto',mat:'Material',lam:'Laminado',sop:'Soporte',esp:'Espesor',aca:'Acabados',inv:'INV',sup:'Proveedor',obs:'Observaciones'};

/* ================= estado ================= */
const S={db:null,user:null,assets:null,dl:null,me:'',meP:null,canWrite:true,isAdmin:false,
 orders:new Map(),hist:new Map(),histOn:false,histReady:false,clients:new Map(),sups:new Map(),prods:new Map(),
 cat:{mat:[],lam:[],sop:[],aca:[]},set:clone(DEF),counter:0,names:{},ready:false,t0:Date.now(),pending:0,tab:uid()};
const UI={view:'ordenes',F:Object.assign({q:'',n:'',ph:'',out:'',loc:'',urg:false,over:false},LS.get('F',{})),sort:null,
 group:LS.get('group',true),closed:new Set(LS.get('closed',[])),sel:new Set(),toasts:LS.get('toasts',true),
 H:{q:'',n:'',from:'',to:'',mat:'',sup:'',loc:'',lim:150},cq:'',sq:'',sspec:'',mk:'mat',pq:'',pst:'open',
 inst:{mode:LS.get('instMode','list'),m:null},cut:LS.get('cut',null)};

const phases=()=>S.set.phases?.length?S.set.phases:DEF.phases;
const dstates=()=>S.set.design?.length?S.set.design:DEF.design;
const outs=()=>S.set.outs?.length?S.set.outs:DEF.outs;
const phaseOf=id=>phases().find(p=>p.id===id);
const dsOf=id=>dstates().find(p=>p.id===id);
const outOf=id=>outs().find(p=>p.id===id);
const firstPhase=()=>(phases().find(p=>!p.final)||phases()[0])?.id||'';
const catItem=(k,id)=>id?S.cat[k].find(x=>x.id===id):null;
const codeTxt=x=>x?(x.ref?`${x.ref} · ${x.name}`:x.name):'';
const catLbl=(k,id,fb)=>{const it=catItem(k,id);return it?codeTxt(it):(fb||'')};
const getOrder=id=>S.orders.get(id)||S.hist.get(id)||S.rev?.get(id);
const allOrders=()=>[...S.orders.values(),...S.hist.values()];
// duración en días naturales (1 si no se ha indicado). «due» es el primer día y endOf el último
const daysOf=o=>Math.max(1,Math.round(+o?.days)||1);
const dayAdd=(d,n)=>new Date(Date.parse(d+'T00:00:00Z')+n*864e5).toISOString().slice(0,10);
const endOf=o=>o.due?dayAdd(o.due,daysOf(o)-1):'';
const spanTxt=(d,n)=>n>1?`${fdate(d)} al ${fdate(dayAdd(d,n-1))} (${n} días)`:fdate(d);
const daysInp=o=>`<div class="duo"><input class="fi" type="number" min="1" max="365" step="1" data-f="days" value="${daysOf(o)}" style="max-width:76px" aria-label="Duración en días">${o.due&&daysOf(o)>1?`<span class="small muted" style="align-self:center;white-space:nowrap">hasta el ${fdate(endOf(o))}</span>`:''}</div>`;
const isOver=o=>o.due&&o.status==='active'&&endOf(o)<todayISO()&&!phaseOf(o.phase)?.final;
const m2=l=>num(l.uds||0)*num(l.w)*num(l.h)/10000;
const nm=id=>id?(S.names[id]||'Usuario'):'—';

/* ================= capacidades ================= */
const blobUrl=id=>window.PICTO_BLOB?window.PICTO_BLOB(id):'/_blob/'+id;
async function use(n){for(let i=0;i<40&&!window.claude?.use;i++)await sleep(100);try{return window.claude?.use?await window.claude.use(n):null}catch{return null}}

/* ================= toasts, diálogos, popover ================= */
function toast(msg,kind=''){const t=document.createElement('div');t.className='toast '+kind;t.textContent=msg;$('#toasts').appendChild(t);setTimeout(()=>t.remove(),kind==='err'?6000:3500)}
function ask(msg,ok='Aceptar',danger=false){return new Promise(res=>{const d=$('#dlg'),b=$('#dbox');
 b.innerHTML=`<p></p><div class="acts"><button class="btn" data-r="0">Cancelar</button><button class="btn ${danger?'r':'p'}" data-r="1">${esc(ok)}</button></div>`;
 $('p',b).textContent=msg;d.hidden=false;const f=e=>{const r=e.target.closest('[data-r]');if(!r&&e.target!==d)return;d.hidden=true;d.removeEventListener('click',f);res(r?.dataset.r==='1')};d.addEventListener('click',f);setTimeout(()=>$('[data-r="1"]',b).focus(),30)})}
const P={el:null,anchor:null,onClose:null};
function popOpen(anchor,html,onClose){const p=$('#pop');popClose();P.anchor=anchor;P.onClose=onClose;p.innerHTML=html;p.hidden=false;popPlace();return p}
function popPlace(){const p=$('#pop');if(p.hidden||!P.anchor||!P.anchor.isConnected)return;const r=P.anchor.getBoundingClientRect();p.style.minWidth=Math.max(220,r.width)+'px';
 let top=r.bottom+3,left=r.left;const ph=p.offsetHeight,pw=p.offsetWidth;if(top+ph>innerHeight-8)top=Math.max(8,r.top-ph-3);if(left+pw>innerWidth-8)left=innerWidth-pw-8;p.style.top=top+'px';p.style.left=Math.max(8,left)+'px'}
function popClose(){const p=$('#pop');if(p.hidden)return;p.hidden=true;const f=P.onClose;P.onClose=null;P.anchor=null;f&&f()}
document.addEventListener('mousedown',e=>{if(!$('#pop').hidden&&!e.target.closest('#pop')&&e.target!==P.anchor&&!e.target.closest('[data-combo]'))popClose()});
window.addEventListener('resize',popPlace);

/* ================= escritura ================= */
const Q=new Map();
function setSync(){const s=$('#sync');if(!S.db){s.className='sync err';s.lastChild.textContent='Sin base de datos';return}
 if(!navigator.onLine){s.className='sync err';s.lastChild.textContent='Sin conexión';return}
 if(S.pending>0){s.className='sync busy';s.lastChild.textContent='Guardando…';return}
 s.className='sync ok';s.lastChild.textContent=S.ready?'Sincronizado':'Conectando…'}
addEventListener('online',setSync);addEventListener('offline',setSync);
function writeErr(e){console.error(e);const c=e?.code;
 if(c==='invalid_argument'&&S.canWrite!==true){S.canWrite=false;document.body.classList.add('ro');toast('Tu acceso es de solo lectura: no se pueden guardar cambios.','err');return}
 toast(c==='quota_exceeded'?'La base de datos está llena: elimina definitivamente trabajos de la papelera.':c==='resource_exhausted'?'Demasiados cambios seguidos, espera unos segundos.':'No se pudo guardar el cambio ('+(c||e?.message||'error')+').','err')}
function enqueue(path,fn){S.pending++;setSync();
 const run=async()=>{try{await fn()}catch(e){if(e?.code==='unavailable'){await sleep(400+Math.random()*600);try{await fn()}catch(e2){writeErr(e2)}}else writeErr(e)}finally{S.pending--;setSync()}};
 const p=(Q.get(path)||Promise.resolve()).then(run);Q.set(path,p);return p}
function needWrite(){if(!S.db){toast('No hay conexión con la base de datos.','err');return false}if(S.canWrite===false){toast('Tu acceso es de solo lectura.','err');return false}return true}
// material con proveedor externo → pedido externo enlazado a la línea
const lineSummary=l=>[l.code,l.desc||[l.matT,l.sopT].filter(Boolean).join(' + ')].filter(Boolean).join(' · ').slice(0,400);
function syncLinePeds(o,L){const Pd=clone(o.peds||[]);let ch=false;const byId=new Map(L.filter(l=>l?.id).map(l=>[l.id,l]));
 for(const l of L){if(!l||!l.sup)continue;if(!l.id){l.id=uid()}byId.set(l.id,l);
  const d={sup:l.sup,supT:l.supT||S.sups.get(l.sup)?.name||'',desc:lineSummary(l),qty:String(l.uds||1),size:num(l.w)&&num(l.h)?`${l.w}×${l.h} cm`:''};
  const p=Pd.find(x=>x.lid===l.id&&x.st!=='rec');
  if(!p){if(Pd.some(x=>x.lid===l.id&&x.st==='rec'&&x.sup===l.sup))continue;Pd.push({id:uid(),lid:l.id,...d,ref:'',dOrd:todayISO(),dExp:'',dRec:'',st:'ped',notes:'',files:[]});ch=true}
  else for(const[k,v]of Object.entries(d))if((p[k]??'')!==v){p[k]=v;ch=true}}
 for(let j=Pd.length-1;j>=0;j--){const x=Pd[j];if(x.lid&&x.st!=='rec'){const l=byId.get(x.lid);if(!l||!l.sup){Pd.splice(j,1);ch=true}}}
 return ch?Pd:null}
function linePedInfo(o,l){const p=(o.peds||[]).filter(x=>x.lid&&x.lid===l.id).pop();if(!p)return'';
 return p.st==='rec'?`<div class="pedst ok">${IC.check}Recibido ${fdate(p.dRec)} · ${esc(p.supT)}</div>`:`<div class="pedst">${IC.cart}Pedido ${fdate(p.dOrd)} a ${esc(p.supT)} · pendiente de recibir</div>`}
function saveOrder(id,patch,what){if(!needWrite())return Promise.resolve();
 return enqueue('orders/'+id,async()=>{const o=getOrder(id);const h=((o&&o.hist)||[]).slice(-79);
  if(patch.lines&&!('peds' in patch)&&o){const np=syncLinePeds(o,patch.lines);if(np)patch={...patch,peds:np}}
  if(what)h.push({t:Date.now(),u:S.me||'',w:String(what).slice(0,160)});if(patch.status==='history'){h.splice(0,Math.max(0,h.length-20));if(o?.mails)patch={...patch,mails:o.mails.slice(-5)}}
  const full={...patch,hist:h,upd:Date.now(),updBy:S.me||''};await S.db.doc('orders/'+id).update(full);const lo=getOrder(id);if(lo)for(const[k,v]of Object.entries(full))if(!(v&&typeof v==='object'&&!Array.isArray(v)))lo[k]=clone(v)}).then(()=>{if(Object.keys(patch).some(k=>GKEYS.includes(k)))gcalSchedule(id)})}
function saveSettings(patch){if(!needWrite())return;S.set={...S.set,...patch};
 return enqueue('settings/main',()=>S.db.doc('settings/main').set(clone(S.set)))}
function saveCat(k,items){if(!needWrite())return;S.cat[k]=items;
 return enqueue('catalog/'+k,()=>S.db.doc('catalog/'+k).set({items:clone(items),upd:Date.now()}))}

/* ================= números de orden ================= */
function maxKnown(){let m=0;for(const o of allOrders())m=Math.max(m,+o.num||0);return m}
function suggestNum(){return Math.max((S.counter||0)+1,+S.set.startNum||1,maxKnown()+1)}
function dupNum(n,exceptId){return allOrders().some(o=>+o.num===+n&&o._id!==exceptId&&o.status!=='trash')}
async function reserveNum(want){const ref=S.db.doc('counters/orders');
 try{for(let i=0;i<20;i++){const r=await ref.acquire({holder:S.tab,ttlMs:5000});
  if(r.acquired){const s=await ref.get();const last=s.exists?(+s.data().last||0):0;
   const n=want??Math.max(last+1,+S.set.startNum||1,maxKnown()+1);
   await ref.set({last:Math.max(last,n)});return n}
  await sleep(200+Math.random()*300)}}catch(e){console.warn(e)}
 return want??suggestNum()}

/* ================= nombres de usuario ================= */
let nameBusy=false;
async function resolveNames(ids){if(!S.user)return;const miss=[...new Set(ids.filter(i=>i&&!(i in S.names)))];if(!miss.length||nameBusy)return;
 nameBusy=true;try{const ps=await S.user.profiles(miss);for(const id of miss)S.names[id]=ps[id]?.name||'Usuario';}catch{}nameBusy=false;refresh()}

/* ================= suscripciones ================= */
let loadTimer=null;
function loadedOK(snap){if(!snap.metadata.fromCache){S.ready=true;clearTimeout(loadTimer);$('#loadban')?.remove();setSync()}}
function subErr(e){console.error(e);clearTimeout(loadTimer);if(e?.code==='revoked'){S.db=null;toast('Se ha retirado el acceso a los datos.','err')}else toast('Error de sincronización: '+(e?.code||''),'err');setSync()}
function subscribe(){
 loadTimer=setTimeout(()=>{if(!S.ready){const b=document.createElement('div');b.id='loadban';b.className='banner';b.textContent='No se puede contactar todavía con la base de datos; los datos pueden no estar actualizados.';$('#view').prepend(b)}},10000);
 let first=true;
 if(window.PICTO_FB){const rdy=()=>{if(S.ready)return;S.db.doc('settings/main').get({source:'server'}).then(()=>{loadedOK({metadata:{fromCache:false}});refresh();gcalPull()}).catch(()=>setTimeout(rdy,5000))};rdy()}
 S.db.collection('orders').where('status','in',['active','trash','bill']).onSnapshot(snap=>{
  loadedOK(snap);const m=new Map();for(const d of snap.docs)m.set(d.id,{...d.data(),_id:d.id});
  if(!first&&UI.toasts){for(const ch of snap.docChanges()){if(ch.type==='removed'||ch.doc.metadata.hasPendingWrites)continue;const o=ch.doc.data();
   if(o.updBy&&o.updBy!==S.me&&(o.upd||0)>S.t0){const w=(o.hist||[]).slice(-1)[0]?.w||'cambio';notifyRemote(o.updBy,`#${o.num} · ${w}`)}}}
  first=false;S.orders=m;S.ordOK=true;const ids=[];for(const o of m.values())ids.push(o.updBy,o.createdBy,o.delBy);resolveNames(ids);refresh()},subErr);
 S.db.collection('clients').onSnapshot(snap=>{loadedOK(snap);const m=new Map();for(const d of snap.docs)m.set(d.id,{...d.data(),_id:d.id});S.clients=m;refresh()},subErr);
 S.db.collection('products').onSnapshot(snap=>{const m=new Map();for(const d of snap.docs)m.set(d.id,{...d.data(),_id:d.id});S.prods=m;refresh()},subErr);
 S.db.collection('suppliers').onSnapshot(snap=>{const m=new Map();for(const d of snap.docs)m.set(d.id,{...d.data(),_id:d.id});S.sups=m;refresh()},subErr);
 S.db.collection('catalog').onSnapshot(snap=>{const c={mat:[],lam:[],sop:[],aca:[]};for(const d of snap.docs)if(c[d.id])c[d.id]=d.data().items||[];S.cat=c;refresh()},subErr);
 subRev();
 S.db.doc('settings/main').onSnapshot(d=>{S.set={...clone(DEF),...(d.exists?d.data():{})};applySettings();refresh()},subErr);
 S.db.doc('meta/backup').onSnapshot(d=>{S.backupT=d.exists?(+d.data().t||0):0;if(UI.view==='ordenes')V.ordenes.mount();else if(UI.view==='ajustes')V.ajustes.refresh()},()=>{});
 S.db.doc('counters/orders').onSnapshot(d=>{S.counter=d.exists?(+d.data().last||0):0},()=>{});
}
function subRev(){S.db.collection('orders').where('rev.st','==','pend').onSnapshot(snap=>{const m=new Map();for(const d of snap.docs){const o=d.data();if(o.status==='history')m.set(d.id,{...o,_id:d.id})}S.rev=m;if(!snap.metadata.fromCache)S.revOK=true;refresh()},e=>console.warn('revisión',e))}
function ensureHist(){if(S.histOn||!S.db)return;S.histOn=true;
 S.db.collection('orders').where('status','==','history').onSnapshot(snap=>{const m=new Map();for(const d of snap.docs)m.set(d.id,{...d.data(),_id:d.id});S.hist=m;S.histReady=true;refresh()},e=>{S.histOn=false;subErr(e)})}
const lastNote={};
async function notifyRemote(id,msg){if(lastNote[msg]&&Date.now()-lastNote[msg]<4000)return;lastNote[msg]=Date.now();await resolveNames([id]);toast(`${nm(id)}: ${msg}`)}

/* ================= render diferido mientras se edita ================= */
let dirty=false;
function isEditing(){const a=document.activeElement;return!!(a&&a.closest('.ed')&&a.matches('input:not([type=checkbox]):not([type=file]),textarea'))}
function refresh(){if(isEditing()){dirty=true;return}dirty=false;renderSide();revDraw();mornDraw();V[UI.view]?.refresh?.();if(M.cur&&!M.cur.static)modalRender()}
document.addEventListener('focusout',()=>setTimeout(()=>{if(dirty&&!isEditing())refresh()},0));

function applySettings(){document.body.classList.remove('rs-normal','rs-comodo');if(S.set.row&&S.set.row!=='compact')document.body.classList.add('rs-'+S.set.row);
 $('#dl-locs').innerHTML=(S.set.locs||[]).map(l=>`<option value="${esc(l)}">`).join('');
 const b=$('#brand');b.innerHTML=S.set.logo?`<img src="${esc(blobUrl(S.set.logo))}" alt="PICTO"><small>Órdenes</small>`:'<b>PICTO</b><small>Órdenes</small>';
 let st=$('#colstyle');if(!st){st=document.createElement('style');st.id='colstyle';document.head.appendChild(st)}
 st.textContent=(S.set.hidden||[]).map(c=>`#grid .c-${c}{display:none}`).join('')}

/* ================= menú lateral ================= */
const NAV=[['ordenes','Órdenes activas',IC.grid],['facturar','Pendiente de facturar',IC.doc],['nueva','Nueva orden',IC.new],['historial','Historial de trabajos',IC.hist],['clientes','Clientes',IC.users],['materiales','Materiales',IC.layers],['proveedores','Proveedores',IC.box],['pedidos','Pedidos externos',IC.cart],['instalaciones','Instalaciones y entregas',IC.truck],['corte','Cortes y placas',IC.cut],['ajustes','Ajustes',IC.gear],['papelera','Papelera',IC.trash]];
function renderSide(){const act=[...S.orders.values()].filter(o=>o.status==='active');const urg=act.filter(o=>o.urg).length;
 const pend=act.reduce((n,o)=>n+(o.peds||[]).filter(p=>p.st!=='rec').length,0);const trash=[...S.orders.values()].filter(o=>o.status==='trash').length;
 const inst=act.filter(o=>outOf(o.out)?.loc).length;
 const bill=[...S.orders.values()].filter(o=>o.status==='bill').length;const pcut=allCuts(['pend']).length;const cnt={corte:pcut,facturar:bill,ordenes:act.length,pedidos:pend,instalaciones:inst,papelera:trash};
 const APPV='2026.12.28-4';$('#side').innerHTML=NAV.map(([k,l,ic])=>{let h=`<a href="#${k==='nueva'?UI.view:k}" data-nav="${k}" class="${UI.view===k?'on':''}">${ic}<span>${l}</span>${cnt[k]?`<span class="n ${k==='ordenes'&&urg?'r':''}" title="${k==='ordenes'&&urg?urg+' urgentes':''}">${cnt[k]}</span>`:''}</a>`;
  if(k==='materiales')h+=MTABS.map(([ck,cl])=>`<a class="sub ${UI.view==='materiales'&&UI.mk===ck?'on':''}" href="#mat-${ck}">${cl}</a>`).join('');
  if(k==='corte'){const ped=allCuts(['ped']).length,tal=allCuts(['taller']).length;const sub=(t,n,c,l)=>n?`<a class="sub cst" href="#corte-${t}" title="${l}"><i style="background:${c}"></i>${n} ${l}</a>`:'';
   h+=sub('pend',pcut,'#7351B5','por cortar / pedir')+sub('run',ped,'#1E88E5','pendiente de recibir')+sub('run',tal,'#FB8C00','en taller')+'<hr>'}return h}).join('')+(revMine()&&S.rev?.size?`<button class="mornre revre" data-rv="show">${IC.check}Revisar facturas <b>${S.rev.size}</b></button>`:'')+(window.PICTO_FB?`<button class="mornre" data-mo="show">${IC.cal}Resumen del día</button>`:'')+`<div class="appv">Versión ${APPV}</div>`}

/* ================= router ================= */
const V={};
function route(){let h=location.hash.slice(1)||'ordenes';if(h==='productos'){location.replace('#mat-mat');return}if(h==='revisar'||h.startsWith('revisar-')){revLink=h.slice(8).split(',').filter(Boolean);revLinkOn=true;location.replace('#'+(V[UI.view]?UI.view:'ordenes'));return}if(h.startsWith('mat-')){UI.mk=h.slice(4);h='materiales'}if(h.startsWith('corte-')){UI.ct=h.slice(6);LS.set('ct',UI.ct);location.replace('#corte');if(UI.view==='corte'){V.corte.mount();renderSide()}return}if(h==='materiales'&&!MTABS.some(t=>t[0]===UI.mk))UI.mk='mat';
 if(h==='nueva'){openNew();location.replace('#'+UI.view);return}
 if(!V[h])h='ordenes';UI.view=h;popClose();if(['historial','clientes'].includes(h))ensureHist();
 $('#view').innerHTML='';V[h].mount();renderSide()}
addEventListener('hashchange',route);

/* ================= combo de clientes ================= */
const C={input:null,items:[],idx:0,picked:false};
const subsOf=c=>Array.isArray(c?.subs)?c.subs:(c?.sub?[{code:c.sub,name:''}]:[]);
const subTxt=s=>[s.code,s.name].filter(Boolean).join(' - ');
const csubTag=(o,short)=>o.csub?`<span class="csub" title="Subcódigo: ${esc(o.csub)}">${esc(short?String(o.csub).split(/ [-·] /)[0]:o.csub)}</span>`:'';
function clientList(q){q=norm(q);const all=[...S.clients.values()];
 const r=q?all.filter(c=>norm(c.name).includes(q)||subsOf(c).some(x=>norm(x.code).includes(q)||norm(x.name).includes(q))||norm(c.contact).includes(q)):all;
 return r.sort((a,b)=>norm(a.name).localeCompare(norm(b.name))).slice(0,60)}
function comboRender(){const inp=C.input;if(!inp)return;const q=inp.value.trim();C.items=clientList(q);C.idx=Math.min(C.idx,C.items.length-1);
 const exact=C.items.some(c=>norm(c.name)===norm(q));
 const html=C.items.map((c,i)=>`<div class="it ${i===C.idx?'on':''}" data-ci="${i}">${esc(c.name)}<small>${esc([subsOf(c).length?subsOf(c).length+' subcód.':'',c.loc].filter(Boolean).join(' · '))}</small></div>`).join('')+
  (q&&!exact?`<div class="it new" data-ci="new">${IC.plus} Crear cliente «${esc(q)}»</div>`:'')+(!C.items.length&&!q?'<div class="pad muted">No hay clientes todavía. Escribe un nombre para crearlo.</div>':'');
 if($('#pop').hidden||P.anchor!==inp)popOpen(inp,html);else $('#pop').innerHTML=html;popPlace()}
function comboPick(c){const inp=C.input;if(!inp)return;C.picked=true;inp.value=c.name;inp.dataset.pick=c._id;popClose();
 inp.dispatchEvent(new CustomEvent('pick',{bubbles:true,detail:{cid:c._id,cli:c.name,c}}));inp.defaultValue=c.name}
async function comboCreate(name){if(!needWrite())return;const ref=S.db.collection('clients').doc();const c={name,code:'',sub:'',subs:[],contact:'',phone:'',email:'',addr:'',loc:'',notes:'',created:Date.now(),createdBy:S.me};
 await enqueue('clients/'+ref.id,()=>ref.set(c));toast('Cliente creado: '+name,'ok');comboPick({...c,_id:ref.id})}
document.addEventListener('focusin',e=>{const i=e.target.closest?.('input[data-combo]');if(!i)return;C.input=i;C.idx=0;C.picked=false;comboRender()});
document.addEventListener('input',e=>{if(e.target===C.input){C.idx=0;C.picked=false;comboRender()}});
document.addEventListener('keydown',e=>{if(e.target!==C.input||$('#pop').hidden)return;
 if(e.key==='ArrowDown'){C.idx=Math.min(C.idx+1,C.items.length-1);comboRender();e.preventDefault()}
 else if(e.key==='ArrowUp'){C.idx=Math.max(C.idx-1,0);comboRender();e.preventDefault()}
 else if(e.key==='Enter'){e.preventDefault();if(C.items[C.idx])comboPick(C.items[C.idx]);else if(C.input.value.trim())comboCreate(C.input.value.trim());C.input.blur()}
 else if(e.key==='Escape'){popClose();C.input.value=C.input.defaultValue;C.input.blur()}});
document.addEventListener('mousedown',e=>{const it=e.target.closest('#pop [data-ci]');if(!it||!C.input)return;e.preventDefault();
 if(it.dataset.ci==='new')comboCreate(C.input.value.trim());else comboPick(C.items[+it.dataset.ci])});
document.addEventListener('focusout',e=>{if(e.target!==C.input)return;const inp=C.input;setTimeout(()=>{if(document.activeElement===inp)return;
 if(P.anchor===inp)popClose();if(C.picked){C.input=null;return}
 const t=inp.value.trim();if(t!==inp.defaultValue.trim()){const m=[...S.clients.values()].find(c=>norm(c.name)===norm(t));
  inp.dispatchEvent(new CustomEvent('pick',{bubbles:true,detail:{cid:m?._id||'',cli:m?.name||t,c:m}}));inp.defaultValue=m?.name||t}
 C.input=null},150)});

/* ================= modal ================= */
const M={cur:null};
function modalOpen(o){popClose();M.cur=o;$('#modal').hidden=false;modalRender(true)}
function modalRender(first){if(!M.cur)return;const b=$('#mbox');const sb=$('.mbody',b);const st=sb?sb.scrollTop:0;
 b.className='mbox '+(M.cur.size||'');b.innerHTML=M.cur.html();if(M.cur.id)b.dataset.id=M.cur.id;else delete b.dataset.id;
 const nb=$('.mbody',b);if(nb&&!first)nb.scrollTop=st;M.cur.after?.(b)}
function modalClose(){M.cur=null;$('#modal').hidden=true;$('#mbox').innerHTML='';delete $('#mbox').dataset.id;if(dirty)refresh()}
const closeX='<button class="ibtn" data-a="mclose" title="Cerrar (Esc)">'+IC.x+'</button>';

/* ================= campos de orden ================= */
function valText(f,v){if(f==='gcalCal')return v==='none'?'No poner en calendario':v?calName(v):'Automático';if(f==='phase')return phaseOf(v)?.name||v;if(f==='des')return dsOf(v)?.name||v;if(f==='out')return outOf(v)?.name||v;if(f==='urg')return v?'Sí':'No';if(f==='due'||f==='entry')return fdate(v)||'(vacía)';
 const s=String(v??'');return s.length>50?s.slice(0,50)+'…':s||'(vacío)'}
function handleOrderField(id,f,val,el){const o=getOrder(id);if(!o)return;const patch={};let v=val;
 if(f==='num'){v=parseInt(val,10);if(!v){if(el)el.value=o.num;return}if(+v===+o.num)return;if(dupNum(v,id)){toast(`El número ${v} ya existe.`,'err');if(el)el.value=o.num;return}patch.num=v}
 else if(f==='days'){v=Math.min(365,Math.max(1,Math.round(+val)||1));if(el)el.value=v;if(v===daysOf(o))return;patch.days=v}
 else if(f.includes('.')){const[a,b]=f.split('.');if(((o[a]||{})[b]??'')===v)return;patch[a]={[b]:v}}
 else{if((o[f]??'')===v)return;patch[f]=v}
 if(f==='phase'){UI.flash=id;phaseHook(id,v)}
 if(f==='des'&&o.des!==v)notify('design',id,{from:dsOf(o.des)?.name,to:dsOf(v)?.name});
 saveOrder(id,patch,`${FL[f]||f}: ${valText(f,v)}`)}
async function finishOrder(id){const o=getOrder(id);if(!o)return;if(dispPending(o)){toast(`Antes marca la orden ${o.num} como ${DMODE[modeOf(o)].D.toLowerCase()} (icono naranja).`,'err');return openDisp(id)}if(!await ask(`¿Confirmar la orden ${o.num} como terminada? Pasará a «Pendiente de facturar».`,'Pasar a pendiente de facturar'))return;
 await saveOrder(id,{status:'bill',finAt:Date.now(),finBy:S.me},'Terminada · pendiente de facturar');notify('bill',id);UI.sel.delete(id);toast(`Orden ${o.num} en «Pendiente de facturar».`,'ok')}
async function billOrders(ids,silent){ids=ids.filter(i=>getOrder(i)?.status==='bill');if(!ids.length)return;
 if(!silent&&!await ask(ids.length===1?`¿Marcar la orden ${getOrder(ids[0]).num} como facturada y pasarla al historial?`:`¿Marcar ${ids.length} órdenes como facturadas y pasarlas al historial?`,'Facturada · al historial'))return;
 // cada orden facturada queda pendiente de revisar; sale un solo email con todas (y no se repite el de «Facturada» a quien ya recibe este)
 const rc=notifCfg('rev'),rto=rc.on?(rc.to||[]).filter(Boolean):[],hc=notifCfg('hist'),done=[];
 for(const i of ids){const snap=clone(getOrder(i));await saveOrder(i,{status:'history',billAt:Date.now(),billBy:S.me,rev:{st:'pend',t:Date.now(),by:S.me||''}},'Facturada · archivada en historial, pendiente de revisar');if(snap){done.push({...snap,_id:i});if((hc.to||[]).some(x=>x&&!rto.includes(x)))notify('hist',i,{o:{...snap,status:'history'},skip:rto})}}
 if(rto.length&&done.length)sendRevMail('rev',done);
UI.bsel?.clear();toast(ids.length===1?`Orden ${getOrder(ids[0])?.num??''} facturada y archivada en el historial.`:`${ids.length} órdenes archivadas en el historial.`,'ok')}
async function unbill(id){const o=getOrder(id);if(!o)return;if(!await ask(`¿Devolver la orden ${o.num} a Órdenes activas?`,'Devolver a activas'))return;await saveOrder(id,{status:'active',finAt:null},'Devuelta a órdenes activas desde pendiente de facturar')}
async function trashOrder(id){const o=getOrder(id);if(!o)return;if(!await ask(`¿Mover la orden ${o.num} (${o.cli||'sin cliente'}) a la papelera? Podrás recuperarla.`,'Mover a la papelera',true))return;
 await saveOrder(id,{status:'trash',prevStatus:o.status,delAt:Date.now(),delBy:S.me},'Movida a la papelera');UI.sel.delete(id);if(M.cur?.id===id)modalClose();toast(`Orden ${o.num} en la papelera.`)}
async function reactivate(id){const o=getOrder(id);if(!o)return;if(!await ask(`¿Reactivar la orden ${o.num}? Volverá a Órdenes activas.`,'Reactivar'))return;
 await saveOrder(id,{status:'active',phase:firstPhase(),finAt:null,rev:null},'Reactivada desde el historial');toast(`Orden ${o.num} reactivada.`,'ok')}
async function createOrder(d){if(!needWrite())return null;const n=await reserveNum(d.num??null);
 const ref=S.db.collection('orders').doc();const now=Date.now();
 const o={cid:'',cli:'',work:'',out:outs()[0]?.id||'',loc:'',addr:'',des:dstates()[0]?.id||'',phase:firstPhase(),urg:false,due:'',days:1,notes:'',entry:todayISO(),contact:'',phone:'',email:'',mfg:'',path:'',files:[],desNotes:'',lines:[],peds:[],inst:{},
  ...d,num:n,status:'active',created:now,createdBy:S.me||'',upd:now,updBy:S.me||'',hist:[{t:now,u:S.me||'',w:d._w||'Orden creada'}]};delete o._w;
 await enqueue('orders/'+ref.id,()=>ref.set(o));gcalSchedule(ref.id);notify('new',ref.id);return ref.id}
async function duplicate(id){const o=getOrder(id);if(!o)return;const keep=['cid','cli','work','out','loc','addr','contact','phone','email','mfg','path','lines','desNotes','notes'];
 const d={_w:`Duplicada de la orden ${o.num}`};for(const k of keep)d[k]=clone(o[k]);d.files=(o.files||[]).map(f=>({...f,done:true}));
 const nid=await createOrder(d);if(nid){toast('Orden duplicada.','ok');openOrder(nid)}}

/* ================= vista: órdenes activas ================= */
const SK={num:o=>+o.num||0,cli:o=>norm(o.cli),work:o=>norm(o.work),out:o=>outs().findIndex(x=>x.id===o.out),loc:o=>norm(o.loc),des:o=>dstates().findIndex(x=>x.id===o.des),phase:o=>phases().findIndex(x=>x.id===o.phase),urg:o=>o.urg?0:1,due:o=>o.due||'9999-99-99',notes:o=>norm(o.notes)};
function sorter(){const s=UI.sort||S.set.sort||{k:'num',d:-1};const g=SK[s.k]||SK.num;return(a,b)=>{const x=g(a),y=g(b);return(x<y?-1:x>y?1:0)*s.d||((+b.num||0)-(+a.num||0))}}
function passF(o){const F=UI.F;if(F.q){const q=norm(F.q);if(!(norm(o.cli).includes(q)||norm(o.work).includes(q)||norm(o.notes).includes(q)))return false}
 if(F.n&&!String(o.num).includes(F.n.trim()))return false;if(F.ph&&o.phase!==F.ph)return false;if(F.out&&o.out!==F.out)return false;
 if(F.loc&&norm(o.loc)!==norm(F.loc))return false;if(F.urg&&!o.urg)return false;if(F.over&&!isOver(o))return false;if(F.disp&&!(dispPending(o)&&modeOf(o)===F.disp))return false;return true}
const opts=(arr,cur,lbl=x=>x.name)=>arr.map(x=>`<option value="${esc(x.id)}" ${x.id===cur?'selected':''}>${esc(lbl(x))}</option>`).join('');
function rowHtml(o,alt){const ph=phaseOf(o.phase),ds=dsOf(o.des),ot=outOf(o.out);const id=esc(o._id);
 const pend=(o.peds||[]).filter(p=>p.st!=='rec'),waiting=pend.some(p=>WAIT.includes(p.st));const files=o.files||[],pendF=files.some(f=>!f.done);
 const phOpts=opts(phases(),o.phase)+(ph?'':`<option selected value="${esc(o.phase)}">?</option>`);
 return`<tr class="r ${alt?'alt':''} ${o.urg?'is-urg':''} ${UI.sel.has(o._id)?'is-sel':''}" data-id="${id}">
<td class="c-sel"><input type="checkbox" data-a="sel" ${UI.sel.has(o._id)?'checked':''} aria-label="Seleccionar"></td>
<td class="c-num"><span class="cn"><input class="cell num" data-f="num" value="${esc(o.num)}" inputmode="numeric" aria-label="Número de orden">${(o.cuts||[]).some(c=>c.st==='pend')?`<button class="cart" data-a="cutsopen" style="color:var(--p)" title="${(o.cuts||[]).filter(c=>c.st==='pend').length} corte(s) de placa pendientes">${IC.cut}</button>`:''}${pend.length?`<button class="cart" data-a="peds" title="${pend.length} pedido(s) externo(s) sin recibir">${IC.cart}${waiting?'<i class="dot"></i>':''}</button>`:''}</span></td>
<td class="c-cli"><div class="clw"><input class="cell" data-f="cli" data-combo="1" value="${esc(o.cli)}" placeholder="Cliente…" autocomplete="off" title="${esc(o.cli)}${o.csub?' · '+esc(o.csub):''}">${csubTag(o,1)}${nentTag(o)}</div></td>
<td class="c-work"><input class="cell" data-f="work" value="${esc(o.work)}" placeholder="Descripción del trabajo…" title="${esc(o.work)}"></td>
<td class="c-out"><select class="cell" data-f="out">${opts(outs(),o.out)}</select></td>
<td class="c-loc"><span class="duo"><input class="cell" data-f="loc" list="dl-locs" value="${esc(o.loc)}" ${ot&&!ot.loc?'disabled':''} placeholder="${ot&&!ot.loc?'':'Localidad…'}"><button class="pin ${o.addr?'on':''}" data-a="addr" ${ot&&!ot.loc?'disabled':''} title="${esc(o.addr||'Añadir dirección')}">${IC.pin}</button></span></td>
<td class="c-des"><span class="duo"><select class="dpill" data-f="des" style="--c:${esc(ds?.bg||'#eee')};--t:${esc(ds?.fg||'#333')}">${opts(dstates(),o.des)}</select><button class="dlb ${files.length?'on':''} ${pendF?'pend':''}" data-a="files" title="${files.length?files.length+' archivo(s)/enlace(s)'+(pendF?' · pendientes de descargar':''):'Añadir archivos o enlaces'}">${IC.dl}</button></span></td>
<td class="c-phase"><select class="pill" data-f="phase" style="--c:${esc(ph?.color||'#999')}">${phOpts}</select></td>
<td class="c-st"><span class="stw">${dispBtn(o)}${ph?.final&&!dispPending(o)?`<button class="conf" data-a="finish" title="Terminada: pasar a Pendiente de facturar">${IC.check}</button>`:''}</span></td>
<td class="c-urg"><button class="urg ${o.urg?'on':''}" data-a="urg" title="Marcar/desmarcar urgente">URG</button></td>
<td class="c-due"><input type="date" class="cell ${isOver(o)?'over':''}" data-f="due" value="${esc(o.due||'')}" title="${isOver(o)?'Fecha vencida':''}"></td>
<td class="c-notes"><button class="nbtn ${String(o.notes||'').trim()?'on':''}" data-a="notes" title="${String(o.notes||'').trim()?esc(o.notes):'Añadir nota'}">${IC.doc}${String(o.notes||'').trim()?'<i></i>':''}</button></td>
<td class="c-act"><span class="acts"><button class="b-ord" data-a="open" title="Abrir ficha">${IC.doc}Orden</button><button class="b-del" data-a="trash" title="Mover a la papelera">${IC.trash}</button></span></td>${mobRow(o)}</tr>`}
function mobRow(o){const ph=phaseOf(o.phase),ds=dsOf(o.des),ot=outOf(o.out);const m=modeOf(o);const dp=dispPending(o);const pc=(o.cuts||[]).filter(c=>c.st==='pend').length,pp=(o.peds||[]).filter(p=>p.st!=='rec').length,nf=(o.files||[]).length;
 return`<td class="c-mob" data-a="msheet"><div class="mr1"><b class="mnum">${esc(o.num)}</b><span class="mcli">${esc(o.cli||'Sin cliente')}</span>${csubTag(o,1)}${nentTag(o)}${o.urg?'<span class="murg">URG</span>':''}<span class="mdue ${isOver(o)?'over':''}">${o.due?fdate(o.due).slice(0,5):''}</span></div>
 <div class="mwork">${esc(o.work||'')}</div>
 <div class="mr3"><span class="mtag" style="background:${esc(ph?.color||'#999')};color:#fff">${esc(ph?.name||'?')}</span><span class="mtag" style="background:${esc(ds?.bg||'#eee')};color:${esc(ds?.fg||'#333')}">${esc(ds?.name||'')}</span><span class="mout">${esc(ot?.name||'')}${o.loc?' · '+esc(o.loc):''}</span>
 <span class="mic">${m?`<i class="${o.disp?.st==='done'?'ok':dp?'pend':''}" title="${esc(DMODE[m].n)}">${IC[DMODE[m].ic]}</i>`:''}${pc?`<i title="Cortes pendientes">${IC.cut}</i>`:''}${pp?`<i title="Pedidos sin recibir">${IC.cart}</i>`:''}${nf?`<i title="Archivos">${IC.file}</i>`:''}${ph?.final&&!dp?`<i class="fin" title="Lista para facturar">${IC.check}</i>`:''}</span></div></td>`}
function openSheet(id){modalOpen({id,size:'bsheet',html:()=>{const o=getOrder(id);if(!o)return`<div class="mhead"><h2>Orden no encontrada</h2><span class="grow"></span>${closeX}</div>`;
 const ph=phaseOf(o.phase),ot=outOf(o.out),m=modeOf(o),dp=dispPending(o);const pc=(o.cuts||[]).filter(c=>c.st==='pend').length,pp=(o.peds||[]).filter(p=>p.st!=='rec').length,nf=(o.files||[]).length;
 const chips=(arr,cur,act,col)=>`<div class="schips">${arr.map(x=>`<button class="schip2 ${x.id===cur?'on':''}" data-a="${act}" data-v="${esc(x.id)}" style="${col(x)}">${esc(x.name)}</button>`).join('')}</div>`;
 const big=(a,ic,l,extra='',cls='')=>`<button class="sbig ${cls}" data-a="${a}" ${extra}>${ic}<span>${l}</span></button>`;
 return`<div class="mhead"><span class="onum">${esc(o.num)}</span><div class="otit"><div class="ocli">${esc(o.cli||'Sin cliente')}${csubTag(o,1)}</div><div class="owork">${esc(o.work||'')}</div></div><span class="grow"></span>${closeX}</div>
 <div class="mbody ed sheetb">
 ${o.status==='active'&&ph?.final&&!dp?`<button class="btn b sfin" data-a="finish">${IC.check}Terminada · pasar a facturar</button>`:''}
 ${m&&o.status==='active'?`<button class="btn sdisp ${o.disp?.st==='done'?'ok':dp?'pend':''}" data-a="disp">${IC[DMODE[m].ic]}${o.disp?.st==='done'?esc(DMODE[m].D)+' ✓':dp?esc(DMODE[m].P)+' · gestionar':esc(DMODE[m].n[0].toUpperCase()+DMODE[m].n.slice(1))+': rellenar / marcar'}</button>`:''}
 <h4>Fase</h4>${chips(phases(),o.phase,'mph',x=>`--c:${x.color}`)}
 <h4>Diseño</h4>${chips(dstates(),o.des,'mdes',x=>`--c:${x.bg};--t:${x.fg}`)}
 <h4>Salida</h4>${chips(outs(),o.out,'mout',()=>'')}
 <div class="sacts">${big('urg',`<b class="urg ${o.urg?'on':''}">URG</b>`,o.urg?'Quitar urgente':'Urgente')}${big('files',IC.dl,`Archivos${nf?' ('+nf+')':''}`)}${big('cutsopen',IC.cut,`Cortes${pc?' ('+pc+')':''}`)}${big('peds',IC.cart,`Pedidos${pp?' ('+pp+')':''}`)}${big('nent',nentOn(o)?IC.check:IC.doc,nentOn(o)?'Nota pedida':'Pedir nota de entrega','',nentOn(o)?'neon':'')}${o.phone?`<a class="sbig" href="tel:${esc(o.phone)}">${IC.users}<span>Llamar</span></a>`:''}${o.addr||o.loc?`<a class="sbig" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([o.addr,o.loc,'Mallorca'].filter(Boolean).join(', '))}">${IC.pin}<span>Mapa</span></a>`:''}</div>
 <div class="fgrid">${fld('Fecha prevista de salida',`<input class="fi ${isOver(o)?'over':''}" type="date" data-f="due" value="${esc(o.due||'')}">`)}${fld('Duración (días)',daysInp(o))}${ot?.loc!==false?fld('Localidad',`<input class="fi" data-f="loc" list="dl-locs" value="${esc(o.loc||'')}">`):''}
 ${fld('Notas',`<textarea class="fi" data-f="notes" rows="2">${esc(o.notes||'')}</textarea>`,'s4')}</div>
 <div class="sfoot"><button class="btn p" data-a="open">${IC.doc}Editar orden completa</button><button class="btn" data-a="dup">${IC.copy}Duplicar</button><button class="btn" data-a="pdf">${IC.pdf}PDF</button><button class="btn" data-a="trash" style="color:var(--red)">${IC.trash}</button></div></div>`}})}
V.ordenes={mount(){const F=UI.F;
 $('#view').innerHTML=`${backupBanner()}<div class="bar obar ${UI.mfilt?'open':''}">
 <label class="srch">${I('<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>')}<input id="fq" placeholder="Buscar cliente o trabajo…" value="${esc(F.q)}"></label><button class="btn mfilt" id="mfilt">Filtros${[F.n,F.ph,F.out,F.loc,F.urg,F.over].filter(Boolean).length?` (${[F.n,F.ph,F.out,F.loc,F.urg,F.over].filter(Boolean).length})`:''}</button>
 <input id="fn" class="w80" placeholder="Nº orden" inputmode="numeric" value="${esc(F.n)}">
 <select id="fph"><option value="">Todas las fases</option>${opts(phases(),F.ph)}</select>
 <select id="fout"><option value="">Toda salida</option>${opts(outs(),F.out)}</select>
 <select id="floc"><option value="">Toda localidad</option>${(S.set.locs||[]).map(l=>`<option ${l===F.loc?'selected':''}>${esc(l)}</option>`).join('')}</select>
 <label class="chk"><input type="checkbox" id="furg" ${F.urg?'checked':''}> Solo urgentes</label>
 <label class="chk"><input type="checkbox" id="fover" ${F.over?'checked':''}> Vencidas</label>
 <button class="btn ghost sm" id="fclr">${IC.x}Limpiar</button>
 <span class="grow"></span><span class="stats" id="stats"></span>
 <label class="chk"><input type="checkbox" id="fgrp" ${UI.group?'checked':''}> Agrupar por fase</label>
 <button class="btn p" data-a="new">${IC.plus}Nueva orden</button></div>
 <div class="bulk" id="bulk" hidden></div>
 <div class="gridwrap" id="gw"><table class="grid ${S.canWrite===false?'ro':''}" id="grid"><colgroup>${COLS.map(([k])=>`<col class="c-${k}" style="${COLW[k]?'width:'+COLW[k]:''}">`).join('')}</colgroup>
 <thead><tr>${COLS.map(([k,l])=>k==='sel'?'<th class="c-sel"><input type="checkbox" id="selall" aria-label="Seleccionar todas"></th>':k==='act'?`<th class="c-act">${l}</th>`:`<th class="c-${k}" data-k="${k}">${l}<i></i></th>`).join('')}</tr></thead><tbody class="ed"></tbody></table></div>`;
 const upd=()=>{LS.set('F',UI.F);this.refresh()};
 $('#fq').oninput=e=>{F.q=e.target.value;upd()};$('#fn').oninput=e=>{F.n=e.target.value;upd()};
 $('#fph').onchange=e=>{F.ph=e.target.value;upd()};$('#fout').onchange=e=>{F.out=e.target.value;upd()};$('#floc').onchange=e=>{F.loc=e.target.value;upd()};
 $('#furg').onchange=e=>{F.urg=e.target.checked;upd()};$('#fover').onchange=e=>{F.over=e.target.checked;upd()};
 $('#fgrp').onchange=e=>{UI.group=e.target.checked;LS.set('group',UI.group);this.refresh()};
 $('#mfilt').onclick=()=>{UI.mfilt=!UI.mfilt;$('.obar').classList.toggle('open',UI.mfilt)};
 $('#fclr').onclick=()=>{Object.assign(F,{q:'',n:'',ph:'',out:'',loc:'',urg:false,over:false,disp:''});LS.set('F',F);V.ordenes.mount()};
 $('#selall').onchange=e=>{const ids=this.visible.map(o=>o._id);if(e.target.checked)ids.forEach(i=>UI.sel.add(i));else UI.sel.clear();this.refresh()};
 this.refresh()},
 visible:[],
 refresh(){const tb=$('#grid tbody');if(!tb)return;const act=[...S.orders.values()].filter(o=>o.status==='active');const list=act.filter(passF).sort(sorter());this.visible=list;
  for(const id of[...UI.sel])if(!S.orders.get(id)||S.orders.get(id).status!=='active')UI.sel.delete(id);
  let h='';if(!S.ready&&!act.length)h=`<tr><td colspan="${COLS.length}" class="empty">Cargando órdenes…</td></tr>`;
  else if(!list.length)h=`<tr><td colspan="${COLS.length}" class="empty">${act.length?'Ninguna orden coincide con los filtros.':'Todavía no hay órdenes activas. Pulsa «Nueva orden» para crear la primera.'}</td></tr>`;
  else if(UI.group){const groups=[...phases().map(p=>({p,l:[]})),{p:{id:'__',name:'Sin fase',color:'#999'},l:[]}];
   for(const o of list){(groups.find(g=>g.p.id===o.phase)||groups[groups.length-1]).l.push(o)}
   for(const g of groups){if(!g.l.length)continue;const cl=UI.closed.has(g.p.id);
    h+=`<tr class="gh ${cl?'closed':''}" data-grp="${esc(g.p.id)}" style="--gc:${esc(g.p.color)}"><td colspan="${COLS.length}"><span class="car">▾</span> ${esc(g.p.name)}<span class="gn">${g.l.length}</span></td></tr>`;
    if(!cl)h+=g.l.map((o,i)=>rowHtml(o,i%2)).join('')}}
  else h=list.map((o,i)=>rowHtml(o,i%2)).join('');
  tb.innerHTML=h;
  const s=UI.sort||S.set.sort||{k:'num',d:-1};$$('#grid th[data-k] i').forEach(i=>{i.textContent=i.parentElement.dataset.k===s.k?(s.d>0?'▲':'▼'):''});
  const urg=act.filter(o=>o.urg).length,over=act.filter(isOver).length;const pdis={env:0,ent:0,rec:0};act.forEach(o=>{if(dispPending(o))pdis[modeOf(o)]++});
  $('#stats').innerHTML=`<span><b>${list.length}</b>${list.length!==act.length?' de '+act.length:''} órdenes</span>${urg?`<span class="r"><b>${urg}</b> urgentes</span>`:''}${over?`<span class="r"><b>${over}</b> vencidas</span>`:''}${['env','ent','rec'].map(m=>pdis[m]?`<button class="schip ${UI.F.disp===m?'on':''}" data-fd="${m}" title="Filtrar">${IC[DMODE[m].ic]}<b>${pdis[m]}</b> ${DMODE[m].P.toLowerCase()}</button>`:'').join('')}`;
  $('#selall').checked=list.length>0&&list.every(o=>UI.sel.has(o._id));
  const bk=$('#bulk');if(UI.sel.size){bk.hidden=false;bk.innerHTML=`<span>${UI.sel.size} seleccionada(s)</span><select id="bph"><option value="">Cambiar fase…</option>${opts(phases(),'')}</select>
   <button class="btn sm" data-a="burg1">Marcar urgente</button><button class="btn sm" data-a="burg0">Quitar urgente</button><button class="btn sm" data-a="bpdf">${IC.pdf}PDF</button><button class="btn sm r" data-a="btrash">${IC.trash}Papelera</button><button class="btn sm ghost" data-a="bnone">${IC.x}Deseleccionar</button>`;
   $('#bph').onchange=async e=>{const v=e.target.value;if(!v)return;for(const id of UI.sel){phaseHook(id,v);await saveOrder(id,{phase:v},'Fase: '+valText('phase',v))}}}else bk.hidden=true;
  if(UI.flash){const r=$(`#grid tr[data-id="${CSS.escape(UI.flash)}"]`);UI.flash=null;if(r){r.scrollIntoView({block:'nearest'});r.animate?.([{outline:'2px solid var(--p)'},{outline:'2px solid transparent'}],{duration:1200})}}}
};

/* ================= eventos globales ================= */
document.addEventListener('change',e=>{const t=e.target;const host=t.closest('[data-id]');const id=host?.dataset.id;
 if(t.matches('[data-lf]')&&id){if(UI.skipLf)return;return lineChange(id,+t.closest('[data-l]').dataset.l,t.dataset.lf,t.type==='checkbox'?t.checked:t.value)}
 if(t.matches('[data-xf]')&&id)return cutChange(id,+t.closest('[data-c]').dataset.c,t.dataset.xf,t.value);
 if(t.matches('[data-pf]')&&id)return pedChange(id,+t.closest('[data-p]').dataset.p,t.dataset.pf,t.value);
 if(t.matches('[data-ff]')&&id)return fileToggle(id,+t.dataset.ff,t.checked);
 if(t.matches('[data-fl]')&&id)return fileMove(id,+t.dataset.fl,t.value);
 if(t.matches('[data-fn]')&&id)return fileRename(id,+t.dataset.fn,t.value);
 if(t.id==='fTgt'&&id){UI.ftgt=UI.ftgt||{};UI.ftgt[id]=t.value;if(M.cur)modalRender();return}
 if(t.matches('input[type=file][data-up]')&&id){const fl=[...t.files];t.value='';return uploadTo(id,t.dataset.up,fl)}
 if(t.matches('[data-f]')&&id&&!t.matches('[data-combo]')){let v=t.type==='checkbox'?t.checked:t.value;if(t.dataset.f==='inst.bultos')v=v===''?'':num(v);handleOrderField(id,t.dataset.f,v,t);if(t.tagName==='SELECT'&&t.closest('#grid'))t.blur();return}
 if(t.matches('[data-cf]')){const cid=t.closest('[data-client]')?.dataset.client;if(cid)return clientField(cid,t.dataset.cf,t.value)}
 if(t.matches('[data-qf]')){const pid=t.closest('[data-prod]')?.dataset.prod;if(pid){const v=t.type==='checkbox'?t.checked:t.value;if(t.dataset.qf==='addcode')t.value='';return prodField(pid,t.dataset.qf,v)}}
 if(t.matches('[data-sf]')){const sid=t.closest('[data-sup]')?.dataset.sup;if(sid)return supField(sid,t.dataset.sf,t.type==='checkbox'?t.checked:t.value)}
 if(t.matches('[data-kf]'))return catField(t.closest('[data-ki]').dataset.ki,t.dataset.kf,t.type==='checkbox'?t.checked:t.value,t);
 if(t.matches('[data-s]'))return settingChange(t)});
document.addEventListener('pick',e=>{const t=e.target,id=t.closest('[data-id]')?.dataset.id;if(!t.matches('[data-f=cli]')||!id)return;const o=getOrder(id);if(!o)return;const{cid,cli,c}=e.detail;
 if(o.cli===cli&&o.cid===cid)return;const patch={cid,cli};if(o.cid!==cid&&o.csub)patch.csub='';
 if(c&&M.cur?.id===id){if(!o.contact&&c.contact)patch.contact=c.contact;if(!o.phone&&c.phone)patch.phone=c.phone;if(!o.email&&c.email)patch.email=c.email}
 saveOrder(id,patch,'Cliente: '+cli)});
document.addEventListener('keydown',e=>{const t=e.target instanceof Element?e.target:document.body;
 if(e.key==='Escape'){if(!$('#pop').hidden){popClose();return}if(!$('#dlg').hidden)return;if(M.cur&&!t.closest('input,textarea,select')){modalClose();return}if(M.cur&&t.closest('#mbox')){t.blur();return}}
 if(e.key==='Enter'&&t.matches('.ed input.cell:not([data-combo]),.ed textarea.cell:not(.ldesc)')&&!e.shiftKey){e.preventDefault();t.blur()}
 if(t.closest('input,textarea,select')||M.cur)return;
 if(e.key==='/'){const q=$('#fq');if(q){e.preventDefault();q.focus()}}
 if(e.key==='n'||e.key==='N'){e.preventDefault();openNew()}});
$('#goNum').addEventListener('keydown',e=>{if(e.key!=='Enter')return;const n=e.target.value.trim();ensureHist();
 const tryOpen=()=>{const o=allOrders().find(o=>String(o.num)===n);if(o){openOrder(o._id);e.target.value='';e.target.blur();return true}return false};
 if(!tryOpen())setTimeout(()=>{if(!tryOpen())toast(`No se encuentra la orden ${n}.`,'err')},1200)});
const isMob=()=>matchMedia('(max-width:760px)').matches;
$('#sideBtn').onclick=()=>{if(isMob()){document.body.classList.toggle('mside');return}document.body.classList.toggle('noside');LS.set('side',document.body.classList.contains('noside'))};
document.addEventListener('click',e=>{if(!document.body.classList.contains('mside'))return;if(e.target.closest('.mback')||e.target.closest('#side a'))document.body.classList.remove('mside')});
addEventListener('hashchange',()=>document.body.classList.remove('mside'));
$('#modal').addEventListener('mousedown',e=>{if(e.target.id==='modal'&&M.cur?.light)modalClose()});

document.addEventListener('click',async e=>{const t=e.target;
 const fdb=t.closest('[data-fd]');if(fdb){UI.F.disp=UI.F.disp===fdb.dataset.fd?'':fdb.dataset.fd;LS.set('F',UI.F);V.ordenes.refresh();return}
 const th=t.closest('#grid th[data-k]');if(th){const k=th.dataset.k,s=UI.sort||S.set.sort||{k:'num',d:-1};UI.sort={k,d:s.k===k?-s.d:(k==='num'?-1:1)};V.ordenes.refresh();return}
 const gh=t.closest('#grid tr.gh');if(gh){const g=gh.dataset.grp;UI.closed.has(g)?UI.closed.delete(g):UI.closed.add(g);LS.set('closed',[...UI.closed]);V.ordenes.refresh();return}
 const nav=t.closest('[data-nav="nueva"]');if(nav){e.preventDefault();openNew();return}
 const a=t.closest('[data-a]');if(!a)return;const act=a.dataset.a;const id=a.closest('[data-id]')?.dataset.id;
 if(a.closest('.sheetb')&&document.activeElement?.closest?.('.sheetb'))document.activeElement.blur();
 switch(act){
 case 'sel':UI.sel[a.checked?'add':'delete'](id);V.ordenes.refresh();return;
 case 'new':openNew();return;
 case 'msheet':openSheet(id);return;
 case 'notes':{const o=getOrder(id);if(!o)return;const orig=o.notes||'';const pop=popOpen(a,`<div class="npop"><div class="nph"><b>Notas · orden ${esc(o.num)}</b><span class="muted small">${esc(o.cli||'')}</span></div><textarea id="npTa" rows="6" placeholder="Escribe una nota para esta orden…">${esc(orig)}</textarea><div class="addrow"><button class="btn sm" data-np="0">Cerrar</button><button class="btn sm p" data-np="1">${IC.check}Guardar</button></div></div>`,
  ()=>{const v=($('#npTa')?.value??orig);if(v!==orig&&getOrder(id))handleOrderField(id,'notes',v)});
  const ta=$('#npTa');setTimeout(()=>{ta.focus();ta.setSelectionRange(ta.value.length,ta.value.length)},20);
  pop.onclick=e=>{const b=e.target.closest('[data-np]');if(!b)return;if(b.dataset.np==='0')ta.value=orig;popClose()};
  ta.onkeydown=e=>{if(e.key==='Escape'){ta.value=orig;popClose()}if(e.key==='Enter'&&(e.ctrlKey||e.metaKey))popClose()};return}
 case 'mph':case 'mdes':case 'mout':{const f={mph:'phase',mdes:'des',mout:'out'}[act];if(getOrder(id)?.[f]!==a.dataset.v)handleOrderField(id,f,a.dataset.v);return}
 case 'urg':{const o=getOrder(id);if(o&&needWrite())saveOrder(id,{urg:!o.urg},'Urgente: '+(o.urg?'No':'Sí'));return}
 case 'open':openOrder(id);return;
 case 'peds':openOrder(id,'ped');return;
 case 'files':openFiles(id);driveSync(id,true);return;
 case 'addr':openAddr(a,id);return;
 case 'finish':finishOrder(id);return;
 case 'trash':trashOrder(id);return;
 case 'react':reactivate(id);return;
 case 'billed':billOrders([id]);return;
 case 'unbill':unbill(id);return;
 case 'dup':duplicate(id);return;
 case 'nent':return nentAsk(id);
 case 'pdf':pdfOrders([getOrder(id)]);return;
 case 'mclose':modalClose();return;
 case 'tab':M.cur.tab=a.dataset.t;modalRender(true);if(a.dataset.t==='arch'&&id)driveSync(id,true);return;
 case 'burg1':case 'burg0':for(const i of UI.sel)await saveOrder(i,{urg:act==='burg1'},'Urgente: '+(act==='burg1'?'Sí':'No'));return;
 case 'bpdf':pdfOrders([...UI.sel].map(getOrder).filter(Boolean).sort((x,y)=>x.num-y.num));return;
 case 'btrash':if(await ask(`¿Mover ${UI.sel.size} orden(es) a la papelera?`,'Mover a la papelera',true)){for(const i of[...UI.sel]){const o=getOrder(i);await saveOrder(i,{status:'trash',prevStatus:o.status,delAt:Date.now(),delBy:S.me},'Movida a la papelera')}UI.sel.clear();refresh()}return;
 case 'bnone':UI.sel.clear();V.ordenes.refresh();return;
 case 'ltog':{const c=a.closest('.mcard');if(!c)return;lopenSet(c.dataset.k,!LOPEN.has(c.dataset.k));modalRender();return}
 case 'lall1':case 'lall0':{$$('#mbox .mcard').forEach(c=>lopenSet(c.dataset.k,act==='lall1'));modalRender();return}
 case 'ladd':case 'lup':case 'ldown':case 'ldup':case 'ldel':return lineAction(id,act,+a.closest('[data-l]')?.dataset.l);
 case 'cutsopen':openOrder(id,'cut');return;
 case 'cregen':case 'cadd':case 'xdel':return cutAction(id,act,+a.closest('[data-c]')?.dataset.c);
 case 'lai':return detectLines(id,[+a.closest('[data-l]').dataset.l]);
 case 'laiall':return detectLines(id,(getOrder(id)?.lines||[]).map((_,i)=>i));
 case 'aca':return acaPop(a,id,+a.closest('[data-l]').dataset.l);
 case 'padd':case 'pdel':return pedAction(id,act,+a.closest('[data-p]')?.dataset.p);
 case 'fdel':return fileDel(id,+a.dataset.i);
 case 'falldone':return fileAllDone(id);
 case 'ladd2':return addLink(id);
 case 'gcsync':return gcalSync(id,true);
 case 'gcnow':return gcalNow();
 case 'bkpnow':return backup();
 case 'dsync':return driveSync(id);
 case 'bkphide':LS.set('bkpHide',todayISO());$('#bkpban')?.remove();return;
 case 'disp':return openDisp(id);
 case 'dispdone':return dispDoneAct(id);
 case 'dispundo':return dispDoneAct(id,true);
 case 'ftgt':{UI.ftgt=UI.ftgt||{};UI.ftgt[id]=a.dataset.l;if(M.cur&&a.dataset.gotab)M.cur.tab=a.dataset.gotab;if(M.cur)modalRender(true);setTimeout(()=>{const u=$('#lnkU');u?.scrollIntoView({block:'center'});u?.focus()},40);return}
 case 'copy':try{await navigator.clipboard.writeText(a.dataset.v||'');toast('Copiado al portapapeles.','ok')}catch{toast('No se pudo copiar.','err')}return;
 }
 V[UI.view]?.click?.(act,a,e)});

/* ================= dirección ================= */
function openAddr(btn,id){const o=getOrder(id);if(!o)return;const q=[o.addr,o.loc,'Mallorca'].filter(Boolean).join(', ');
 const p=popOpen(btn,`<div class="pad" style="width:320px" data-id="${esc(id)}"><div class="f"><label>Dirección de ${esc(outOf(o.out)?.name||'entrega').toLowerCase()}</label><textarea class="fi" id="addrIn" rows="3">${esc(o.addr)}</textarea></div>
 <div class="addrow"><button class="btn p sm" id="addrOk">Guardar</button>${o.addr||o.loc?`<a class="btn sm" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}">${IC.pin}Abrir en Google Maps</a>`:''}</div></div>`,()=>{const v=$('#addrIn')?.value.trim()??'';const cur=getOrder(id);if(cur&&v!==(cur.addr||''))saveOrder(id,{addr:v},'Dirección: '+valText('addr',v))});
 $('#addrOk',p).onclick=()=>popClose();setTimeout(()=>$('#addrIn')?.focus(),20)}

/* ================= archivos ================= */
const fsize=b=>!b?'':b<1024?b+' B':b<1048576?(b/1024).toFixed(0)+' KB':b<1073741824?(b/1048576).toFixed(1)+' MB':(b/1073741824).toFixed(2)+' GB';
const fext=n=>(String(n).match(/\.([a-z0-9]{1,5})$/i)?.[1]||'').toUpperCase();
const lineLbl=(l,i)=>`Material ${i+1}${l.code?' · '+l.code:''}${l.desc?' · '+String(l.desc).replace(/\s+/g,' ').slice(0,60)+(String(l.desc).length>60?'…':''):''}`;
function filesHtml(o){const fs=o.files||[];const L=o.lines||[];const canUp=!!S.assets;const pend=fs.filter(f=>!f.done).length;
 const groups=[{lid:'',t:'General del trabajo',sub:'Archivos y enlaces que no son de un material concreto'},...L.map((l,i)=>({lid:l.id||'',t:lineLbl(l,i),code:l.code}))].filter(g=>g.lid!==undefined);
 const valid=new Set(L.map(l=>l.id).filter(Boolean));const lidOf=f=>valid.has(f.lid)?f.lid:'';
 const tgt=UI.ftgt?.[o._id]??'';const targetSel=(attr,cur)=>`<select class="fi" ${attr}><option value="">General del trabajo</option>${L.map((l,i)=>l.id?`<option value="${esc(l.id)}" ${cur===l.id?'selected':''}>${esc(lineLbl(l,i))}</option>`:'').join('')}</select>`;
 const row=(f,i)=>{const isF=!!(f.asset||f.drive);const href=f.asset?blobUrl(f.asset):safeUrl(f.url);const ext=isF?fext(f.name):'';
  return`<div class="file ${f.done?'done':''}"><label class="chk" title="${f.done?'Descargado':'Pendiente de descargar'}"><input type="checkbox" data-ff="${i}" ${f.done?'checked':''}></label>
  <span class="fic ${isF?'':'lnk'}">${isF?(ext||IC.file):IC.link}</span>
  <div class="fmain"><input class="fname" data-fn="${i}" value="${esc(f.name||f.url)}" title="Cambiar nombre">
  <div class="fmeta">${f.drive?'Archivo en Drive':f.asset?'Archivo':'Enlace'}${f.size?' · '+fsize(f.size):''} · ${esc(nm(f.by))} · ${fd(f.t)} · ${f.done?'<span style="color:var(--green)">Descargado</span>':'<b style="color:var(--blue)">Pendiente de descargar</b>'}</div></div>
  ${href?`<a class="btn sm b" href="${esc(href)}" target="_blank" rel="noopener">${f.asset?IC.dl+'Descargar':f.drive?IC.ext+'Abrir en Drive':IC.ext+'Abrir'}</a>`:''}
  ${!isF&&f.url?`<button class="btn sm" data-a="copy" data-v="${esc(f.url)}" title="Copiar enlace">${IC.copy}</button>`:''}
  <span class="fmove">${targetSel(`data-fl="${i}" title="Mover a otro material"`,lidOf(f))}</span>
  <button class="btn sm ghost" data-a="fdel" data-i="${i}" title="Quitar" style="color:var(--red)">${IC.trash}</button></div>`};
 return`${driveCfg().on?`<div class="card" style="padding:10px 14px"><div class="duo" style="gap:10px;flex-wrap:wrap"><b>${IC.file} Google Drive</b>${o.drv?.url?`<a class="btn b" href="${esc(safeUrl(o.drv.url))}" target="_blank" rel="noopener">${IC.ext}Abrir carpeta de la orden</a>`:'<span class="muted small">La carpeta de esta orden se creará en Drive al subir el primer archivo.</span>'}<button class="btn" data-a="dsync">${IC.undo}Traer archivos de Drive</button><span class="muted small">Para archivos muy grandes: arrástralos a la carpeta de Drive y pulsa aquí.</span></div></div>`:''}<div class="fpath card"><div class="duo" style="gap:10px;flex-wrap:wrap"><b>${IC.file} Ruta de archivos en el servidor</b><input class="fi" data-f="path" value="${esc(o.path)}" placeholder="\\\\SERVIDOR\\Trabajos\\2026\\..." style="flex:1;min-width:260px"><button class="btn" data-a="copy" data-v="${esc(o.path)}">${IC.copy}Copiar ruta</button></div></div>
 <div class="card fadd"><h3>Añadir archivos o enlaces</h3>
  <div class="addrow" style="margin-top:0"><span class="muted small">Asignar a</span>${targetSel('id="fTgt" style="max-width:420px"',tgt)}</div>
  <div class="fdrop" data-drop="${esc(tgt)}">${canUp?`<label class="btn p">${IC.upl}Subir archivos<input type="file" multiple data-up="files:${esc(tgt)}" hidden></label><span class="muted">o arrástralos aquí</span>`:'<span class="muted small">Subir archivos requiere permiso de edición; puedes añadir enlaces.</span>'}</div>
  <div class="addrow"><input class="fi" id="lnkU" placeholder="Pega un enlace (WeTransfer, Drive, Dropbox, web del cliente…)"><input class="fi" id="lnkN" placeholder="Nombre del enlace (opcional)" style="max-width:240px"><button class="btn" data-a="ladd2">${IC.link}Añadir enlace</button></div></div>
 <div class="vh" style="margin:4px 0 8px"><b>${fs.length} archivo(s) y enlace(s)</b>${pend?`<span class="tag" style="background:var(--blue)">${pend} pendiente(s) de descargar</span><button class="btn sm" data-a="falldone">${IC.check}Marcar todo descargado</button>`:''}</div>
 ${groups.map(g=>{const items=fs.map((f,i)=>[f,i]).filter(([f])=>lidOf(f)===g.lid);if(!items.length&&g.lid==='')return'';
  return`<div class="fgroup fdrop2" data-drop="${esc(g.lid)}"><div class="fgh">${g.lid?IC.layers:IC.grid}<b>${esc(g.t)}</b><span class="muted small">${items.length?items.length+' elemento(s)':'sin archivos'}</span><span class="grow"></span>
   ${canUp?`<label class="btn sm" title="Subir archivos a este grupo">${IC.upl}Subir aquí<input type="file" multiple data-up="files:${esc(g.lid)}" hidden></label>`:''}<button class="btn sm" data-a="ftgt" data-l="${esc(g.lid)}" title="Añadir un enlace a este grupo">${IC.link}Enlace aquí</button></div>
   ${items.length?`<div class="files">${items.map(([f,i])=>row(f,i)).join('')}</div>`:''}</div>`}).join('')}
 ${!fs.length?'<div class="empty" style="padding:16px">Sin archivos ni enlaces todavía.</div>':''}
 <div class="fgrid" style="margin-top:12px"><div class="f s4"><label>Notas de diseño / archivos</label><textarea class="fi" data-f="desNotes" placeholder="Ej.: el cliente manda el logo en vectorial el lunes…">${esc(o.desNotes)}</textarea></div></div>`}
function autoDes(){return dstates().find(d=>d.auto)?.id}
function addFiles(id,items,what){const o=getOrder(id);if(!o)return;notify('files',id,{names:items.map(f=>f.name).join(', ')});const fs=[...(o.files||[]),...items];const patch={files:fs};const ad=autoDes();if(ad&&items.some(f=>!f.done))patch.des=ad;return saveOrder(id,patch,what)}
function lidName(o,lid){const i=(o?.lines||[]).findIndex(l=>l.id===lid);return i<0?'general':`material ${i+1}${o.lines[i].code?' '+o.lines[i].code:''}`}
async function uploadTo(id,kind,fl){if(!fl.length||!needWrite())return;if(!S.assets&&!driveOn()){toast('No tienes permiso para subir archivos.','err');return}
 toast(`Subiendo ${fl.length} archivo(s)…`);const out=[];
 for(const f of fl){try{let loc;if(driveOn()&&kind!=='logo'){try{loc=await driveUpload(id,f)}catch(e){console.warn(e);if(!S.assets)throw e;toast(`Drive no aceptó «${f.name}»: ${e?.code==='too_big'?e.message:mcpMsg(e,GD)+(e?.message&&e.code!=='tool_error'?' ('+String(e.message).slice(0,120)+')':'')}.${S.assets?' Se intenta guardar en la web.':''}`,'err')}}if(!loc){const r=await S.assets.upload(f);loc={asset:r.id}}out.push({...loc,name:f.name,size:f.size,t:Date.now(),by:S.me,done:false,lid:kind.startsWith('files:')?kind.slice(6):''})}catch(e){toast(`No se pudo subir ${f.name}: ${e?.message||e?.code||'error'}`,'err')}}
 if(!out.length)return;
 if(kind==='files'||kind.startsWith('files:'))await addFiles(id,out,`Archivos añadidos (${lidName(getOrder(id),out[0].lid)}): ${out.map(f=>f.name).join(', ')}`);
 else if(kind.startsWith('ped:')){const i=+kind.slice(4);const o=getOrder(id);const P2=clone(o.peds||[]);if(!P2[i])return;P2[i].files=[...(P2[i].files||[]),...out.map(f=>({...f,done:true}))];await saveOrder(id,{peds:P2},`Pedido ${i+1}: archivos añadidos`)}
 else if(kind==='logo'){}
 toast('Archivos subidos.','ok')}
function addLink(id){const u=fixUrl($('#lnkU')?.value);if(!u){$('#lnkU')?.focus();return toast('Pega primero un enlace.','err')}const n=$('#lnkN')?.value.trim()||u;const lid=$('#fTgt')?.value||'';
 addFiles(id,[{url:u,name:n,t:Date.now(),by:S.me,done:false,lid}],`Enlace añadido (${lidName(getOrder(id),lid)}): ${n}`)}
function fileMove(id,i,lid){const o=getOrder(id);const fs=clone(o.files||[]);if(!fs[i]||(fs[i].lid||'')===lid)return;fs[i].lid=lid;saveOrder(id,{files:fs},`${fs[i].name} → ${lidName(o,lid)}`)}
function fileRename(id,i,v){const o=getOrder(id);const fs=clone(o.files||[]);v=String(v).trim();if(!fs[i]||!v||fs[i].name===v)return;const old=fs[i].name;fs[i].name=v;saveOrder(id,{files:fs},`Renombrado: ${old} → ${v}`)}
document.addEventListener('dragover',e=>{const z=e.target.closest?.('[data-drop]');if(!z||!S.assets)return;e.preventDefault();$$('.dragon').forEach(x=>x!==z&&x.classList.remove('dragon'));z.classList.add('dragon')});
document.addEventListener('dragleave',e=>{const z=e.target.closest?.('[data-drop]');if(z&&!z.contains(e.relatedTarget))z.classList.remove('dragon')});
document.addEventListener('drop',e=>{const z=e.target.closest?.('[data-drop]');if(!z)return;e.preventDefault();z.classList.remove('dragon');const id=z.closest('[data-id]')?.dataset.id;const fl=[...(e.dataTransfer?.files||[])];if(id&&fl.length)uploadTo(id,'files:'+z.dataset.drop,fl)});
function fileToggle(id,i,done){const o=getOrder(id);const fs=clone(o.files||[]);if(!fs[i])return;fs[i].done=done;saveOrder(id,{files:fs},`${done?'Descargado':'Pendiente'}: ${fs[i].name}`)}
function fileAllDone(id){const o=getOrder(id);saveOrder(id,{files:(o.files||[]).map(f=>({...f,done:true}))},'Todos los archivos marcados como descargados')}
async function fileDel(id,i){const o=getOrder(id);const fs=clone(o.files||[]);if(!fs[i])return;if(!await ask(`¿Quitar «${fs[i].name}» de la orden?`,'Quitar',true))return;const[f]=fs.splice(i,1);saveOrder(id,{files:fs},'Archivo quitado: '+f.name)}
function openFiles(id){modalOpen({id,size:'mid',light:true,html:()=>{const o=getOrder(id);if(!o)return`<div class="mhead"><h2>Orden no encontrada</h2><span class="grow"></span>${closeX}</div>`;
 const ds=dsOf(o.des);return`<div class="mhead"><span class="onum">${esc(o.num)}</span><div><div class="ocli">${esc(o.cli||'Sin cliente')}${csubTag(o)}</div><div class="owork">${esc(o.work)}</div></div><span class="grow"></span>
 <span class="muted">Diseño:</span><select class="dpill" style="width:140px;--c:${esc(ds?.bg||'#eee')};--t:${esc(ds?.fg||'#333')}" data-f="des">${opts(dstates(),o.des)}</select>${closeX}</div>
 <div class="mbody ed">${filesHtml(o)}</div>`}})}

/* ================= ficha de orden ================= */
function openOrder(id,tab='datos'){const o=getOrder(id);if(!o){toast('No se encuentra la orden.','err');return}modalOpen({id,tab,size:'big',html:fichaHtml})}
const fld=(label,inner,cls='')=>`<div class="f ${cls}"><label>${label}</label>${inner}</div>`;
const inp=(f,v,extra='')=>`<input class="fi" data-f="${f}" value="${esc(v??'')}" ${extra}>`;
function fichaHtml(){const id=M.cur.id,o=getOrder(id);if(!o)return`<div class="mhead"><h2>Orden no encontrada</h2><span class="grow"></span>${closeX}</div><div class="mbody"><p>Puede que se haya eliminado definitivamente.</p></div>`;
 const tab=M.cur.tab,ph=phaseOf(o.phase),ot=outOf(o.out);const L=o.lines||[],Pd=o.peds||[],Fs=o.files||[];
 const st=o.status==='history'?`<span class="stb">Historial · terminada ${fd(o.finAt)}${o.billAt?' · facturada '+fd(o.billAt):''}${o.rev?.st==='pend'?' · <b style="color:var(--orange)">pendiente de revisar</b>':o.rev?.st==='ok'?` · <b style="color:var(--green)" title="${esc('Por '+nm(o.rev.okBy))}">revisada ${fd(o.rev.ok)}</b>`:''}</span>`:o.status==='bill'?`<span class="stb" style="color:var(--blue)">Pendiente de facturar · terminada ${fd(o.finAt)}</span>`:o.status==='trash'?'<span class="stb" style="color:var(--red)">En la papelera</span>':'';
 const tabs=[['datos','Datos'],['mat',`Materiales (${L.length})`],['cut',`Cortes (${(o.cuts||[]).length})`],['ped',`Pedidos externos (${Pd.length})`],['arch',`Archivos y enlaces (${Fs.length})`],['inst','Entrega / instalación'],['log','Cambios']];
 let body='';
 if(tab==='datos')body=`<div class="fgrid">
 ${fld('Nº de orden',inp('num',o.num,'inputmode="numeric" style="font-weight:800"'))}${fld('Fecha de entrada',inp('entry',o.entry,'type="date"'))}
 ${fld('Cliente',`<input class="fi" data-f="cli" data-combo="1" value="${esc(o.cli)}" autocomplete="off" placeholder="Buscar o crear cliente…">`,'s2')}${(()=>{const subs=subsOf(S.clients.get(o.cid)).filter(x=>x.code||x.name);return subs.length||o.csub?fld('Subcódigo del cliente',`<select class="fi" data-f="csub"><option value="">— Ninguno —</option>${subs.map(x=>`<option ${subTxt(x)===o.csub?'selected':''}>${esc(subTxt(x))}</option>`).join('')}${o.csub&&!subs.some(x=>subTxt(x)===o.csub)?`<option selected>${esc(o.csub)}</option>`:''}</select>`,'s2'):''})()}
 ${fld('Trabajo',`<textarea class="fi" data-f="work" style="min-height:46px">${esc(o.work)}</textarea>`,'s4')}
 ${fld('Persona de contacto',inp('contact',o.contact))}${fld('Teléfono',inp('phone',o.phone,'type="tel"'))}${fld('Correo electrónico',inp('email',o.email,'type="email"'))}
 ${fld('Urgencia',`<button class="urg ${o.urg?'on':''}" data-a="urg" style="height:32px;width:70px">URG</button>`)}
 ${fld('Tipo de salida',`<select class="fi" data-f="out">${opts(outs(),o.out)}</select>`)}${fld('Localidad',inp('loc',o.loc,`list="dl-locs" ${ot&&!ot.loc?'disabled':''}`))}
 ${fld('Dirección',`<div class="duo">${inp('addr',o.addr,ot&&!ot.loc?'disabled':'')}${o.addr||o.loc?`<a class="btn" title="Abrir en Google Maps" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([o.addr,o.loc,'Mallorca'].filter(Boolean).join(', '))}">${IC.pin}</a>`:''}</div>`,'s2')}
 ${fld('Fecha prevista de salida',inp('due',o.due,`type="date" ${isOver(o)?'style="color:var(--red);font-weight:700"':''}`))}${fld('Duración (días)',daysInp(o))}
 ${fld('Estado de diseño',`<select class="fi" data-f="des">${opts(dstates(),o.des)}</select>`)}${fld('Fase de producción',`<select class="fi" data-f="phase">${opts(phases(),o.phase)}</select>`)}
 ${fld('Calendario de Google',gcalSelect('data-f="gcalCal"',o.gcalCal||'',o),'s2')}<div class="f s2"><label>&nbsp;</label><div style="min-height:34px;display:flex;align-items:center;gap:6px;flex-wrap:wrap">${gcalStatus(o)}</div></div>
 ${fld('Ruta de archivos en el servidor',`<div class="duo">${inp('path',o.path,'placeholder="\\\\SERVIDOR\\Trabajos\\..."')}<button class="btn" data-a="copy" data-v="${esc(o.path)}" title="Copiar">${IC.copy}</button></div>`)}
 ${fld('Notas',`<textarea class="fi" data-f="notes">${esc(o.notes)}</textarea>`,'s4')}
 ${fld('Proveedores de esta orden',supsOf(o).map(s=>`<span class="chip">${esc(s)}</span>`).join('')||'<span class="muted small">Se añaden desde las líneas de material o los pedidos externos.</span>','s4')}
 <div class="f s4 muted small">Creada ${fdt(o.created)} por ${esc(nm(o.createdBy))} · último cambio ${fdt(o.upd)} por ${esc(nm(o.updBy))}</div></div>`;
 else if(tab==='mat')body=linesHtml(o)+`<div class="fgrid" style="margin-top:14px">${fld('Observaciones de fabricación',`<textarea class="fi" data-f="mfg" placeholder="Indicaciones para el taller: acabados especiales, montaje, embalaje…">${esc(o.mfg)}</textarea>`,'s4')}</div>`;
 else if(tab==='ped')body=pedsHtml(o);
 else if(tab==='cut')body=cutsHtml(o);
 else if(tab==='arch')body=filesHtml(o);
 else if(tab==='inst'){const i=o.inst||{};body=`${ot?.loc?'':'<p class="muted">Esta orden es de tipo «'+esc(ot?.name||'')+'»: el cliente viene a recogerlo, no hace falta dirección. Aparece igualmente en el calendario de entregas.</p>'}<div class="fgrid">
 ${fld('Fecha',inp('due',o.due,'type="date"'))}${fld('Duración (días)',daysInp(o))}${fld('Hora',inp('inst.hour',i.hour,'type="time"'))}${fld('Número de bultos',inp('inst.bultos',i.bultos,'type="number" min="0"'))}${fld('Transportista',inp('inst.carrier',i.carrier))}
 ${fld('Operarios asignados',inp('inst.ops',i.ops,'placeholder="Ej.: Toni, Miquel"'),'s2')}${fld('Localidad',inp('loc',o.loc,'list="dl-locs"'))}${fld('Dirección',inp('addr',o.addr))}
 ${fld('Notas de instalación',`<textarea class="fi" data-f="inst.notes">${esc(i.notes)}</textarea>`,'s4')}</div>`}
 else if(tab==='log'){const h=(o.hist||[]).slice().reverse();resolveNames(h.map(x=>x.u));body=h.length?`<table class="t"><thead><tr><th style="width:160px">Fecha</th><th style="width:160px">Usuario</th><th>Cambio</th></tr></thead><tbody>${h.map(x=>`<tr><td>${fdt(x.t)}</td><td>${esc(nm(x.u))}</td><td>${esc(x.w)}</td></tr>`).join('')}</tbody></table><p class="muted small">Se guardan los últimos 80 cambios de cada orden.</p>`:'<p class="muted">Sin cambios registrados.</p>'}
 return`<div class="mhead ohead"><span class="onum">${esc(o.num)}</span><div class="otit" style="max-width:40%"><div class="ocli">${esc(o.cli||'Sin cliente')}${csubTag(o)}</div><div class="owork">${esc(o.work)}</div></div>${st}
 <select class="pill" data-f="phase" style="--c:${esc(ph?.color||'#999')};width:170px">${opts(phases(),o.phase)}</select><button class="urg ${o.urg?'on':''}" data-a="urg">URG</button>
 <span class="grow"></span>
 ${o.status==='active'&&ph?.final?`<button class="btn b" data-a="finish">${IC.check}Terminada · a facturar</button>`:''}${o.status==='bill'?`<button class="btn" data-a="unbill">${IC.undo}Devolver a activas</button><button class="btn b" data-a="billed">${IC.check}Facturada · al historial</button>`:''}${o.status==='history'?`<button class="btn b" data-a="react">${IC.undo}Reactivar</button>`:''}
 ${nentBtn(o)}<button class="btn" data-a="pdf" title="Imprimir / PDF">${IC.pdf}<span class="lbl">Imprimir / PDF</span></button><button class="btn" data-a="dup" title="Duplicar">${IC.copy}<span class="lbl">Duplicar</span></button>${o.status!=='trash'?`<button class="btn" data-a="trash" title="Papelera" style="color:var(--red)">${IC.trash}</button>`:''}${closeX}</div>
 <div class="tabs">${tabs.map(([k,l])=>`<button data-a="tab" data-t="${k}" class="${tab===k?'on':''}">${l}</button>`).join('')}</div><div class="mbody ed">${body}</div>`}
function supsOf(o){const s=new Set();for(const l of o.lines||[])if(l.sup)s.add(S.sups.get(l.sup)?.name||l.supT);for(const p of o.peds||[])if(p.sup)s.add(S.sups.get(p.sup)?.name||p.supT);return[...s].filter(Boolean)}

/* --- líneas de materiales --- */
function catSel(k,lf,id,fb,ph='—'){const items=S.cat[k].filter(x=>x.active!==false||x.id===id);const has=items.some(x=>x.id===id);
 const op=x=>`<option value="${esc(x.id)}" ${x.id===id?'selected':''}>${esc(codeTxt(x))}</option>`;const grps=[...new Set(items.map(x=>x.grp||''))];
 const body=grps.length>1?grps.map(g=>`<optgroup label="${esc(g||'Otros')}">${items.filter(x=>(x.grp||'')===g).map(op).join('')}</optgroup>`).join(''):items.map(op).join('');
 return`<select class="cell fi" data-lf="${lf}"><option value="">${esc(ph)}</option>${body}${id&&!has?`<option value="${esc(id)}" selected>${esc(fb||'(eliminado)')}</option>`:''}</select>`}
function supSel(attr,id,fb){const list=[...S.sups.values()].filter(s=>s.active!==false||s._id===id).sort((a,b)=>norm(a.name).localeCompare(norm(b.name)));const has=list.some(s=>s._id===id);
 return`<select class="cell fi" ${attr}><option value="">—</option>${list.map(s=>`<option value="${esc(s._id)}" ${s._id===id?'selected':''}>${esc(s.name)}</option>`).join('')}${id&&!has?`<option value="${esc(id)}" selected>${esc(fb||'(eliminado)')}</option>`:''}</select>`}
function espField(l){const it=catItem('sop',l.sop);let th=(it?.thick||[]).map(String);if(!th.length&&l.sopP){const p=S.prods.get(l.sopP);if(p)th=prodEsps(p)}
 if(th.length)return`<select class="cell fi" data-lf="esp"><option value="">—</option>${th.map(t=>`<option ${String(l.esp)===t?'selected':''} value="${esc(t)}">${esc(t)} mm</option>`).join('')}${l.esp&&!th.includes(String(l.esp))?`<option selected value="${esc(l.esp)}">${esc(l.esp)}</option>`:''}</select>`;
 return`<input class="cell fi" data-lf="esp" value="${esc(l.esp)}" placeholder="mm">`}
const acaText=l=>(l.aca||[]).map(a=>catItem('aca',a)?.name||'').filter(Boolean).join(', ')||l.acaT||'';
function prodList(k,codeId,l){const all=[...S.prods.values()].filter(p=>p.active!==false);const isLam=p=>norm(p.cat+' '+p.name).includes('lamin');
 const linked=id=>id?all.filter(p=>(p.codes||[]).includes(id)):[];const code=codeId?catItem(k,codeId):null;
 if(k==='lam'){const lams=all.filter(isLam);const pref=lams.filter(p=>(p.codes||[]).some(c=>c===codeId||c===l?.mat));return pref.length?pref:lams}
 if(k==='mat'){const ln=linked(codeId).filter(p=>!isLam(p)&&p.type!=='pla');if(ln.length)return ln;const pc=code?.pcat;const byCat=pc?all.filter(p=>p.type!=='pla'&&!isLam(p)&&norm(p.cat)===norm(pc)):[];return byCat.length?byCat:all.filter(p=>p.type!=='pla'&&!isLam(p))}
 const ln=linked(codeId).filter(p=>p.type==='pla');if(ln.length)return ln;const pla=all.filter(p=>p.type==='pla');if(!code)return pla;
 const th=String(l?.esp||(code.thick||[])[0]||'');const byCat=pla.filter(p=>!code.pcat||norm(p.cat)===norm(code.pcat));const byTh=th?byCat.filter(p=>!prodEsps(p).length||prodEsps(p).includes(th)):byCat;
 const kw=norm(code.name).split(/[^a-z0-9]+/).filter(w=>w.length>3&&!/^\d/.test(w)&&!['metacrilato','alupanel'].includes(w));const best=byTh.filter(p=>kw.some(w=>norm(p.name).includes(w)));
 return best.length?best:byTh.length?byTh:byCat.length?byCat:pla}
function prodSel(k,l){const isLam=p=>norm(p.cat+' '+p.name).includes('lamin');const by=(a,b)=>norm(a.name).localeCompare(norm(b.name));
 const pool=[...S.prods.values()].filter(p=>p.active!==false&&(k==='lam'?isLam(p):k==='sop'?p.type==='pla':p.type!=='pla'&&!isLam(p))).sort(by);
 const pref=prodList(k,l[k],l).sort(by);const ids=new Set(pref.map(p=>p._id));const rest=pool.filter(p=>!ids.has(p._id));const cur=l[k+'P'];const has=pool.some(p=>p._id===cur);
 const ph={mat:'materiales dados',lam:'laminados dados',sop:'planchas dadas'}[k];const phc={mat:'material',lam:'laminado',sop:'plancha'}[k];
 if(!pool.length&&!cur)return`<div class="psel muted small">Sin ${ph} de alta en <a href="#productos">Materiales</a></div>`;
 const op=p=>`<option value="${esc(p._id)}" ${p._id===cur?'selected':''}>${esc([p.brand,p.name,p.ref&&'('+p.ref+')',prodSize(p)&&'· '+prodSize(p)].filter(Boolean).join(' '))}</option>`;
 const linkedNow=pref.length&&rest.length;
 return`<select class="fi psel" data-lf="${k}P"><option value="">— Elegir ${phc} —</option>${linkedNow?`<optgroup label="Recomendados para este código">${pref.map(op).join('')}</optgroup><optgroup label="Otros ${k==='sop'?'planchas':k==='lam'?'laminados':'materiales'} dados de alta">${rest.map(op).join('')}</optgroup>`:pool.map(op).join('')}${cur&&!has?`<option value="${esc(cur)}" selected>${esc(l[k+'PT']||'(material dado de baja)')}</option>`:''}</select>`}
const prodTxt=p=>p?[p.brand,p.name,p.ref&&'('+p.ref+')'].filter(Boolean).join(' '):'';
function parseCode(str){const s=String(str||'').toUpperCase().replace(/[^A-Z0-9]/g,'');const refs=[];for(const k of['sop','mat','lam','aca'])for(const x of S.cat[k])if(x.active!==false&&x.ref)refs.push({k,x,r:x.ref.toUpperCase().replace(/[^A-Z0-9]/g,'')});
 refs.sort((a,b)=>b.r.length-a.r.length);const best=new Array(s.length+1).fill(null);best[0]={parts:[],bad:0};
 for(let i=0;i<s.length;i++){if(!best[i])continue;const cand=[...refs.filter(r=>r.r&&s.startsWith(r.r,i)).map(r=>({next:i+r.r.length,part:r,bad:0})),{next:i+1,part:null,bad:1}];
  for(const c of cand){const v={parts:c.part?[...best[i].parts,c.part]:best[i].parts,bad:best[i].bad+c.bad,junk:c.part?best[i].junk:(best[i].junk||'')+s[i]};const cur=best[c.next];
   if(!cur||v.bad<cur.bad||(v.bad===cur.bad&&v.parts.length<cur.parts.length))best[c.next]=v}}
 return best[s.length]||{parts:[],bad:s.length,junk:s}}
function sopInfo(l){const it=catItem('sop',l.sop);if(!l.sop)return'<div class="sinfo muted small">Escribe el código o parte de él (p. ej. «3» → A3, M3…) y elige en la lista</div>';
 const th=(it?.thick||[]).map(String);const ps=platesOf(l.sop);const cols=colorsOf(l.sop);const[PW,PH]=plateOf(l.sop,l.plate);
 const plate=ps.length>1?`<select class="cell fi" data-lf="plate">${ps.map(([w,h],i)=>`<option value="${w}x${h}" ${(l.plate?String(l.plate)===w+'x'+h:i===0)?'selected':''}>${w}×${h}</option>`).join('')}</select>`:`<b>${PW}×${PH}</b>`;
 const col=cols.length?`<select class="cell fi" data-lf="col"><option value="">—</option>${cols.map(c=>`<option ${l.col===c?'selected':''}>${esc(c)}</option>`).join('')}${l.col&&!cols.includes(l.col)?`<option selected>${esc(l.col)}</option>`:''}</select>`:'';
 return`<div class="sinfo"><div><span class="muted small">Espesor</span>${th.length>1?espField(l):`<b>${esc(l.esp||th[0]||'—')} mm</b>`}</div><div><span class="muted small">Plancha (mm)</span>${plate}</div>${col?`<div><span class="muted small">Color</span>${col}</div>`:''}</div>`}
function impSel(l){const items=S.cat.mat.filter(x=>x.active!==false||x.id===l.mat);const grps=[...new Set(items.map(x=>x.grp||''))];let found=!l.mat;
 const opt=x=>{const vs=variants(x.id);const a=l.mat===x.id&&!l.matP;if(a)found=true;
  return`<option value="${esc(x.id)}|" ${a?'selected':''}>${esc(codeTxt(x))}</option>`+vs.map(p=>{const b=l.mat===x.id&&l.matP===p._id;if(b)found=true;return`<option value="${esc(x.id)}|${esc(p._id)}" ${b?'selected':''}>   ↳ ${esc((x.ref||'')+' · '+varTxt(p))}</option>`}).join('')};
 const body=grps.length>1?grps.map(g=>`<optgroup label="${esc(g||'Otros')}">${items.filter(x=>(x.grp||'')===g).map(opt).join('')}</optgroup>`).join(''):items.map(opt).join('');
 return`<select class="cell fi" data-lf="imp"><option value="|">— Sin impresión —</option>${body}${found?'':`<option value="${esc(l.mat)}|${esc(l.matP||'')}" selected>${esc([l.matT,l.matPT].filter(Boolean).join(' · ')||'(eliminado)')}</option>`}</select>`}
function impInfo(l){if(!l.mat)return'';const vs=variants(l.mat);if(l.matP){const p=S.prods.get(l.matP);return p?`<div class="sinfo"><div><span class="muted small">Proveedor</span><b>${esc(S.sups.get(p.sup)?.name||'—')}</b></div><div><span class="muted small">Ancho bobina</span><b>${num(p.w)?esc(p.w)+' cm':'—'}</b></div></div>`:''}
 return vs.length?`<div class="muted small">${vs.length} material(es) para este código: elige el concreto en el desplegable (↳).</div>`:`<div class="muted small">Sin materiales concretos para este código. Puedes añadirlos en <a href="#mat-mat">Materiales › Impresión</a>.</div>`}
/* --- buscador predictivo de códigos (Impresión y Soporte) --- */
const MC={input:null,sel:null,items:[],idx:0,picked:false};
function mcombo(selHtml,label,ph){return`<div class="mcb"><input class="fi mcbi" data-mcombo="1" value="${esc(label)}" autocomplete="off" spellcheck="false" placeholder="${esc(ph)}">${selHtml.replace('<select ','<select hidden ')}</div>`}
const impLabel=l=>{if(!l.mat)return'';const it=catItem('mat',l.mat);const p=l.matP?S.prods.get(l.matP):null;return[it?codeTxt(it):l.matT,l.matP?(p?varTxt(p):l.matPT):''].filter(Boolean).join(' · ')};
const sopLabel=l=>{if(!l.sop)return'';const it=catItem('sop',l.sop);return it?codeTxt(it):(l.sopT||'')};
const mcAlnum=s=>norm(s).toUpperCase().replace(/[^A-Z0-9]/g,'');
function mcAll(sel){const out=[];[...sel.options].forEach((o,n)=>{const raw=o.textContent;const sub=/↳/.test(raw);const t=raw.replace(/^[\s ]*↳\s*/,'').trim();
 out.push({v:o.value,t,sub,n,empty:o.value===''||o.value==='|',grp:o.parentElement?.tagName==='OPTGROUP'?o.parentElement.label:'',ref:t.split(' · ')[0]})});return out}
function mcList(q){const all=mcAll(MC.sel);q=q.trim();if(!q)return all;const qc=mcAlnum(q),qn=norm(q),ws=qn.split(/\s+/).filter(Boolean);const r=[];
 for(const x of all){if(x.empty)continue;const rc=mcAlnum(x.ref),tn=norm(x.t+' '+x.grp);let s=-1;
  if(qc&&rc===qc)s=0;else if(qc&&rc.startsWith(qc))s=1;else if(qc&&rc.includes(qc))s=2;else if(tn.includes(qn))s=3;else if(ws.every(w=>tn.includes(w)))s=4;
  if(s<0)continue;r.push({...x,s:s+(x.sub?.5:0)})}
 return r.sort((a,b)=>a.s-b.s||a.n-b.n).slice(0,40)}
function mcRender(){const inp=MC.input;if(!inp||!MC.sel)return;const q=inp.value===inp.defaultValue?'':inp.value;MC.items=mcList(q);MC.idx=Math.max(0,Math.min(MC.idx,MC.items.length-1));
 let lastG=null;const html=MC.items.map((x,i)=>{let h='';if(!q&&x.grp!==lastG){lastG=x.grp;if(x.grp)h+=`<div class="pad muted small" style="padding:6px 10px 2px;font-weight:700">${esc(x.grp)}</div>`}
  return h+`<div class="it ${i===MC.idx?'on':''}" data-mi="${i}" style="${x.sub?'padding-left:24px;':''}${x.empty?'color:var(--mute)':''}">${x.sub?'↳ ':''}${x.empty?esc(x.t):`<b>${esc(x.ref)}</b>${x.t.length>x.ref.length?esc(x.t.slice(x.ref.length)):''}`}${q&&x.grp?`<small>${esc(x.grp)}</small>`:''}</div>`}).join('')
  ||`<div class="pad muted">Ningún código coincide con «${esc(inp.value.trim())}»</div>`;
 if($('#pop').hidden||P.anchor!==inp)popOpen(inp,html);else $('#pop').innerHTML=html;popPlace();$('#pop .it.on')?.scrollIntoView({block:'nearest'})}
function mcPick(x){const inp=MC.input,sel=MC.sel;if(!inp||!sel||!x)return;MC.picked=true;popClose();inp.value=x.empty?'':x.t+'';inp.defaultValue=inp.value;
 if(sel.value!==x.v){sel.value=x.v;sel.dispatchEvent(new Event('change',{bubbles:true}))}}
document.addEventListener('focusin',e=>{const i=e.target.closest?.('input[data-mcombo]');if(!i)return;MC.input=i;MC.sel=i.parentElement.querySelector('select');MC.picked=false;
 const cur=mcAll(MC.sel).findIndex(x=>x.v===MC.sel.value);MC.idx=cur<0?0:cur;i.select();mcRender()});
document.addEventListener('input',e=>{if(e.target===MC.input){MC.idx=0;MC.picked=false;mcRender()}});
document.addEventListener('keydown',e=>{if(e.target!==MC.input)return;
 if(e.key==='Escape'){popClose();MC.input.value=MC.input.defaultValue;MC.input.blur();return}
 if($('#pop').hidden&&(e.key==='ArrowDown'||e.key==='ArrowUp')){mcRender();e.preventDefault();return}
 if(e.key==='ArrowDown'){MC.idx=Math.min(MC.idx+1,MC.items.length-1);mcRender();e.preventDefault()}
 else if(e.key==='ArrowUp'){MC.idx=Math.max(MC.idx-1,0);mcRender();e.preventDefault()}
 else if(e.key==='Enter'){e.preventDefault();const x=MC.items[MC.idx];if(x)mcPick(x);MC.input.blur()}
 else if(e.key==='Tab'&&MC.input.value!==MC.input.defaultValue&&MC.items[MC.idx]&&!$('#pop').hidden)mcPick(MC.items[MC.idx])});
document.addEventListener('mousedown',e=>{const it=e.target.closest('#pop [data-mi]');if(!it||!MC.input)return;e.preventDefault();mcPick(MC.items[+it.dataset.mi]);MC.input.blur()});
document.addEventListener('focusout',e=>{if(e.target!==MC.input)return;const inp=MC.input,sel=MC.sel;setTimeout(()=>{if(document.activeElement===inp)return;
 if(P.anchor===inp)popClose();if(!MC.picked&&inp.isConnected&&inp.value!==inp.defaultValue){const t=inp.value.trim();
  if(!t){const z=mcAll(sel).find(x=>x.empty);if(z){MC.input=inp;MC.sel=sel;mcPick(z)}}
  else{const qc=mcAlnum(t);const ex=mcAll(sel).find(x=>!x.empty&&!x.sub&&mcAlnum(x.ref)===qc);if(ex){MC.input=inp;MC.sel=sel;mcPick(ex)}else inp.value=inp.defaultValue}}
 if(MC.input===inp){MC.input=null;MC.sel=null}},150)});
window.addEventListener('scroll',popPlace,true);
function lamSel(l){const L=lamProds();const has=!l.lamP||L.some(p=>p._id===l.lamP);
 if(!L.length&&!l.lamP)return`<div class="muted small">Sin laminados dados de alta en <a href="#mat-lam">Materiales › Laminados</a></div>`;
 return`<select class="cell fi" data-lf="lamP"><option value="">— Elegir laminado —</option>${L.map(p=>`<option value="${esc(p._id)}" ${p._id===l.lamP?'selected':''}>${esc(varTxt(p))}</option>`).join('')}${has?'':`<option value="${esc(l.lamP)}" selected>${esc(l.lamPT||'(eliminado)')}</option>`}</select>`}
function syncCode(l){if(!String(l.code||'').trim())return;l.code=[catItem('sop',l.sop)?.ref,catItem('mat',l.mat)?.ref].filter(Boolean).join('')}
function autoVar(l){if(l.mat&&!l.matP){const vs=variants(l.mat);if(vs.length===1){l.matP=vs[0]._id;l.matPT=prodTxt(vs[0])}}}
function applyCode(l,code,reset){l.code=String(code||'').toUpperCase().trim();const r=parseCode(l.code);const set={};
 if(reset)for(const k of['mat','lam','sop'])if(!r.parts.some(p=>p.k===k)){l[k]='';l[k+'T']='';l[k+'P']='';l[k+'PT']='';if(k==='sop')l.esp=''}
 for(const p of r.parts){if(p.k==='aca'){l.aca=[...new Set([...(l.aca||[]),p.x.id])];l.acaT=l.aca.map(a=>catItem('aca',a)?.name).filter(Boolean).join(', ');set.aca=1;continue}
  if(set[p.k])continue;set[p.k]=1;if(l[p.k]!==p.x.id){l[p.k]=p.x.id;l[p.k+'T']=codeTxt(p.x);fixProd(l,p.k);}
  if(p.k==='sop'){const th=(p.x.thick||[]).map(String);if(th.length===1)l.esp=th[0];else if(th.length&&!th.includes(String(l.esp)))l.esp=''}}
 return{msg:r.parts.map(p=>`${p.x.ref} → ${p.x.name}`).join(' · '),junk:r.junk||'',parts:r.parts}}
const LOPEN=new Set(LS.get('lopen',[]));const lkey=(o,l,i)=>l.id||(o._id+'#'+i);
function lopenSet(k,on){on?LOPEN.add(k):LOPEN.delete(k);LS.set('lopen',[...LOPEN].slice(-300))}
function lineSum(o,l,i,cs){const sp=catItem('sop',l.sop),m=catItem('mat',l.mat);const nf=(o.files||[]).filter(f=>f.lid&&f.lid===l.id).length;
 const bits=[num(l.uds)?`<b>${esc(l.uds)} uds</b>`:'',num(l.w)&&num(l.h)?`<b>${esc(l.w)} × ${esc(l.h)} cm</b>`:'',sp?esc(sp.name)+(l.col?' '+esc(l.col):''):'',m?esc(m.name)+(l.matPT?' · '+esc(l.matPT):''):'',l.acaT?esc(l.acaT):'',l.sup?'Proveedor: '+esc(l.supT||S.sups.get(l.sup)?.name||''):''].filter(Boolean);
 return`<div class="msum" data-a="ltog"><div class="msl">${bits.join('<span class="dot">·</span>')||'<span class="muted">Sin datos todavía</span>'}</div>${l.desc?`<div class="msd">${esc(String(l.desc).slice(0,160))}${String(l.desc).length>160?'…':''}</div>`:''}
 ${cs.length||nf?`<div class="msi">${cs.length?`<span class="chip">${IC.cut}${cs.length} placa(s)</span>`:''}${nf?`<span class="chip">${IC.file}${nf} archivo(s)</span>`:''}</div>`:''}</div>`}
function linesHtml(o){const L=o.lines||[];const C=o.cuts||[];let tu=0,tm=0;L.forEach(l=>{tu+=num(l.uds);tm+=m2(l)});
 const busy=UI.aiBusy===o._id;
 const cards=L.map((l,i)=>{const cs=C.filter(c=>l.id&&c.lid===l.id);const rows=Math.min(14,Math.max(4,String(l.desc||'').split('\n').length+Math.ceil(String(l.desc||'').length/110)));const k=lkey(o,l,i);const op=LOPEN.has(k);
 return`<div class="mcard ${op?'open':'shut'}" data-l="${i}" data-k="${esc(k)}">
 <div class="mch"><button class="ltog" data-a="ltog" title="${op?'Contraer':'Desplegar'}">${op?'▾':'▸'}</button><span class="mct" data-a="ltog">Material ${i+1}${l.code?` · <b>${esc(l.code)}</b>`:''}</span>${m2(l)?`<span class="chip">${m2(l).toFixed(2)} m²</span>`:''}<span class="grow"></span>
 <button class="btn sm" data-a="lai" title="Un solo clic: escribe la descripción desde el código PICTO si está vacía, o detecta el código PICTO y el material desde la descripción; rellena medidas y manda las placas a Cortes" style="color:var(--p);border-color:var(--p)">${IC.ai}Detectar material</button>
 <button class="ib" data-a="lup" title="Subir">${IC.up}</button><button class="ib" data-a="ldown" title="Bajar">${IC.down}</button><button class="ib" data-a="ldup" title="Duplicar">${IC.copy}</button><button class="btn sm r" data-a="ldel">${IC.x}Eliminar</button></div>
 ${op?'':lineSum(o,l,i,cs)}
 ${fld('Descripción',`<textarea class="fi mdesc" data-lf="desc" rows="${rows}" placeholder="Pega aquí la línea del presupuesto. Ej.: Placa alupanel 3 mm. Rotulación en vinilo polimérico impreso + laminado protector UV. Tamaño: 860 x 75 cm">${esc(l.desc)}</textarea>`)}
${(()=>{const dec=l.code?parseCode(l.code):null;const showLam=isLamCode(l.mat)||!!l.lamP;
 return`<div class="mrow1">
 <div class="f mcodebox"><label>Código PICTO</label><input class="fi b mcode" data-lf="code" value="${esc(l.code)}" placeholder="Ej.: A3VL" title="Escribe el código (A3VL, P5V, LS, M3…) y se rellenan solos soporte y material">
  <div class="mdec">${dec?dec.parts.map(p=>`<span class="chip">${esc(p.x.ref)} → ${esc(p.x.name)}</span>`).join('')+(dec.junk?`<span class="chip" style="background:var(--redbg);color:var(--red)">«${esc(dec.junk)}» no reconocido</span>`:''):'<span class="muted small">Opcional: si lo dejas vacío, eliges a mano abajo</span>'}</div></div>
 ${fld('Unidades',`<input class="fi" data-lf="uds" type="number" min="0" value="${esc(l.uds??'')}">`)}${fld('Ancho (cm)',`<input class="fi" data-lf="w" type="number" min="0" step="0.1" value="${esc(l.w??'')}" placeholder="Ancho">`)}${fld('Alto (cm)',`<input class="fi" data-lf="h" type="number" min="0" step="0.1" value="${esc(l.h??'')}" placeholder="Alto">`)}</div>
 <div class="msecs">
 <div class="msec"><div class="msh">${IC.roll}Impresión</div>${fld('Código y material',mcombo(impSel(l),impLabel(l),'Escribe el código (V, VL, LS…) o elige'))}${impInfo(l)}</div>
 ${showLam?`<div class="msec"><div class="msh">${IC.layers}Laminado</div>${fld('Laminado',lamSel(l))}</div>`:''}
 <div class="msec"><div class="msh">${IC.grid}Soporte</div>${fld('Código de soporte',mcombo(catSel('sop','sop',l.sop,l.sopT,'— Sin soporte —'),sopLabel(l),'Escribe el código (A3, P5, M3…) o elige'))}${sopInfo(l)}</div>
 </div>
 <div class="mgrid">
 ${fld('Acabados',`<button class="acab fi" data-a="aca" title="${esc(acaText(l))}">${esc(acaText(l))||'<span class="muted">Elegir acabados…</span>'}</button>`,'s2')}
 ${fld('INV',`<label class="chk" style="height:34px"><input type="checkbox" data-lf="inv" ${l.inv?'checked':''}> Impresión invertida</label>`)}
 ${fld('Proveedor externo',supSel('data-lf="sup"',l.sup,l.supT)+linePedInfo(o,l))}${fld('Observaciones',`<input class="fi" data-lf="obs" value="${esc(l.obs)}">`)}${fld('REF',`<input class="fi" data-lf="ref" value="${esc(l.ref)}">`)}
 </div>`})()}
 <div class="mfiles">${IC.file}<span class="muted small">Archivos:</span> ${(o.files||[]).filter(f=>l.id&&f.lid===l.id).map(f=>{const h=f.asset?blobUrl(f.asset):safeUrl(f.url);return h?`<a class="chip" href="${esc(h)}" target="_blank" rel="noopener" style="${f.done?'':'outline:1.5px solid var(--blue)'}">${esc(f.name)}</a>`:`<span class="chip">${esc(f.name)}</span>`}).join('')||'<span class="muted small">ninguno</span>'}
 ${S.assets?`<label class="btn sm ghost" style="cursor:pointer">${IC.upl}Adjuntar<input type="file" multiple data-up="files:${esc(l.id||'')}" hidden></label>`:''}<button class="btn sm ghost" data-a="ftgt" data-l="${esc(l.id||'')}" data-gotab="arch">${IC.link}Enlace</button></div>
 <div class="mcuts">${IC.cut}<span class="muted small">Placas a cortar:</span> ${cs.length?cs.map(c=>`<span class="chip" style="background:${cst(c.st).c}22;color:${cst(c.st).c}">${esc(catItem('sop',c.sop)?.ref||c.sopT)}${c.esp?' '+esc(c.esp)+'mm':''} · ${esc(c.w)}×${esc(c.h)} mm × ${esc(c.qty)}${c.st!=='pend'?' · '+esc(cst(c.st).n):''}</span>`).join('')+` <button class="btn sm ghost" data-a="tab" data-t="cut">Ver cortes</button>`:`<span class="muted small">${busy?'detectando…':'ninguna'}</span>`}</div></div>`}).join('');
 return`<div class="mhdr"><b>Materiales del trabajo</b><span class="muted">${L.length} material(es)${tu?` · ${tu} uds`:''}${tm?` · ${tm.toFixed(2)} m²`:''}</span><span class="grow"></span>
 ${L.length>1?`<button class="btn" data-a="laiall" style="border-color:var(--p);color:var(--p)" ${UI.aiBusy?'disabled':''}>${IC.ai}${busy?'Detectando material…':'Detectar material de todos'}</button>`:''}${L.length>1?`<button class="btn sm" data-a="lall1">Desplegar todos</button><button class="btn sm" data-a="lall0">Contraer todos</button>`:''}<button class="btn g" data-a="ladd">${IC.plus}Añadir material</button></div>
 ${busy?'<div class="banner" style="margin-bottom:10px;border-radius:8px">Detectando con IA las placas a cortar… (la primera vez Claude pedirá permiso)</div>':''}
 ${cards||`<div class="mempty"><p>Este trabajo aún no tiene materiales.</p><button class="btn g" data-a="ladd">${IC.plus}Añadir el primer material</button></div>`}
 ${L.length?`<div class="addrow" style="justify-content:center"><button class="btn g" data-a="ladd">${IC.plus}Añadir otro material</button></div>`:''}`}
function fixProd(l,k){if(k==='sop'){l.sopP='';l.sopPT='';if(l.col&&!colorsOf(l.sop).includes(l.col))l.col='';l.plate='';return}const pid=l[k+'P'];if(!pid)return;const p=S.prods.get(pid);if(!p||(k==='mat'&&!(p.codes||[]).includes(l.mat))){l[k+'P']='';l[k+'PT']=''}}
function lineChange(id,i,lf,val){const o=getOrder(id);if(!o)return;const L=clone(o.lines||[]);const l=L[i];if(!l)return;
 if(lf==='imp'){const[cid,pid]=String(val).split('|');if((l.mat||'')===cid&&(l.matP||'')===(pid||''))return;const it=catItem('mat',cid);l.mat=cid||'';l.matT=it?codeTxt(it):'';const p=pid?S.prods.get(pid):null;l.matP=p?pid:'';l.matPT=prodTxt(p);if(!isLamCode(l.mat)){l.lamP='';l.lamPT=''}if(!pid)autoVar(l);syncCode(l);
  return saveOrder(id,{lines:L},`Línea ${i+1} · Impresión: ${[l.matT,l.matPT].filter(Boolean).join(' · ')||'(sin impresión)'}${l.code?' · código '+l.code:''}`)}
 if(['uds','w','h'].includes(lf))val=val===''?'':num(val);if(lf==='inv')val=!!val;if((l[lf]??'')===val)return;const oldU=num(l.uds)||1;l[lf]=val;
 if(['mat','lam','sop'].includes(lf)){const it=catItem(lf,val);l[lf+'T']=it?codeTxt(it):'';if(lf==='sop'){const th=(it?.thick||[]).map(String);if(th.length===1)l.esp=th[0];else if(th.length&&!th.includes(String(l.esp)))l.esp=''}}
 if(lf==='mat'||lf==='sop')syncCode(l);
 if(lf==='sup')l.supT=S.sups.get(val)?.name||'';
 if(['matP','lamP','sopP'].includes(lf)){const p=S.prods.get(val);l[lf+'T']=prodTxt(p);if(lf==='sopP'&&p){const es=prodEsps(p);if(es.length===1)l.esp=es[0];else if(es.length&&!es.includes(String(l.esp)))l.esp=''}}
 if(['mat','lam','sop'].includes(lf))fixProd(l,lf);
 let codeMsg='';if(lf==='code'){const r=applyCode(l,val,!!String(val).trim());autoVar(l);codeMsg=r.msg;if(l.code&&r.junk)toast(`Código ${l.code}: no reconozco «${r.junk}».${codeMsg?' Reconocido: '+codeMsg:''}`,'err');else if(codeMsg)toast(codeMsg,'ok')}
 const patch={lines:L};
 if((lf==='col'||lf==='plate')&&l.id&&(o.cuts||[]).some(c=>c.lid===l.id&&c.sop===l.sop&&c.st==='pend')){patch.cuts=clone(o.cuts).map(c=>c.lid===l.id&&c.sop===l.sop&&c.st==='pend'?{...c,[lf]:l[lf]||''}:c)}
 if(lf==='uds'&&l.id&&(o.cuts||[]).some(c=>c.lid===l.id)){const C=clone(o.cuts);let ch=0,locked=0;const nu=num(val);
  for(const c of C){if(c.lid!==l.id)continue;if(c.st!=='pend'){locked++;continue}const per=c.per??(num(c.qty)/oldU);c.per=per;const q=Math.round(per*nu);if(q!==num(c.qty)){c.qty=q;ch++}}
  patch.cuts=C;if(ch)toast(`Cortes actualizados: ${C.filter(c=>c.lid===l.id&&c.st==='pend').map(c=>`${catItem('sop',c.sop)?.ref||''} ${c.w}×${c.h} × ${c.qty}`).join(' · ')}`,'ok');
  if(locked)toast(`${locked} corte(s) de esta línea ya están pedidos o en taller y no se han cambiado: revísalos en Cortes.`,'err')}
 saveOrder(id,patch,`Línea ${i+1} · ${LF[lf]}: ${lf==='mat'||lf==='lam'||lf==='sop'||/P$/.test(lf)?l[lf+'T']:lf==='sup'?l.supT:lf==='code'?l.code+(codeMsg?' ('+codeMsg+')':''):valText(lf,val)}`).then(()=>{if(lf==='desc'&&String(val).trim().length>10)aiCuts(id,[i],true,{[i]:String(val)});else if(lf==='code'&&l.code&&String(l.desc||'').trim())aiCuts(id,[i],true)})}
function lineAction(id,act,i){const o=getOrder(id);if(!o||!needWrite())return;const L=clone(o.lines||[]);let w='';
 if(act==='ladd'){const nid=uid();lopenSet(nid,true);L.push({id:nid,ref:'',desc:'',uds:1,w:'',h:'',mat:'',lam:'',sop:'',esp:'',aca:[],inv:false,sup:'',obs:''});w='Línea añadida'}
 else if(act==='ldup'){const nl={...clone(L[i]),id:uid()};if(LOPEN.has(lkey(o,L[i],i)))lopenSet(nl.id,true);L.splice(i+1,0,nl);w=`Línea ${i+1} duplicada`;const cc=(o.cuts||[]).filter(c=>c.lid===L[i].id).map(c=>({...clone(c),id:uid(),lid:nl.id,st:'pend',sup:'',supT:'',dOrd:'',batch:''}));return saveOrder(id,{lines:L,cuts:[...clone(o.cuts||[]),...cc]},w)}
 else if(act==='ldel'){const[dl]=L.splice(i,1);w=`Línea ${i+1} eliminada`;const C=(o.cuts||[]).filter(c=>!(dl?.id&&c.lid===dl.id&&c.st==='pend'));return saveOrder(id,{lines:L,cuts:C},w)}
 else if(act==='lup'&&i>0){[L[i-1],L[i]]=[L[i],L[i-1]];w='Líneas reordenadas'}
 else if(act==='ldown'&&i<L.length-1){[L[i+1],L[i]]=[L[i],L[i+1]];w='Líneas reordenadas'}else return;
 saveOrder(id,{lines:L},w).then(()=>{if(act==='ladd')setTimeout(()=>{const t=$$('#mbox .mcard').pop()?.querySelector('[data-lf=desc]');if(t){t.scrollIntoView({block:'center'});t.focus()}},80)})}
function acaPop(btn,id,i){const o=getOrder(id);const l=(o.lines||[])[i];if(!l)return;const cur=new Set(l.aca||[]);
 const items=S.cat.aca.filter(x=>x.active!==false||cur.has(x.id));
 const p=popOpen(btn,`<div style="max-height:300px;overflow:auto">${items.map(x=>`<label class="it"><input type="checkbox" value="${esc(x.id)}" ${cur.has(x.id)?'checked':''}> <b>${esc(x.ref)}</b> ${esc(x.name)}</label>`).join('')||'<div class="pad muted">No hay acabados en el catálogo.</div>'}</div>`,()=>{
  const sel=$$('#pop input:checked').map(c=>c.value);if(JSON.stringify(sel)===JSON.stringify(l.aca||[]))return;const L=clone(getOrder(id)?.lines||[]);if(!L[i])return;L[i].aca=sel;L[i].acaT=sel.map(a=>catItem('aca',a)?.name).join(', ');
  saveOrder(id,{lines:L},`Línea ${i+1} · Acabados: ${L[i].acaT||'(ninguno)'}`)});p.style.minWidth='260px'}

/* --- pedidos externos --- */
const pst=id=>PED_ST.find(s=>s.id===id)||PED_ST[0];
function pedsHtml(o){const Pd=o.peds||[];
 return`<div class="tw"><table class="t" style="min-width:1200px"><colgroup><col style="width:160px"><col><col style="width:100px"><col style="width:70px"><col style="width:128px"><col style="width:128px"><col style="width:128px"><col style="width:150px"><col style="width:200px"><col style="width:120px"><col style="width:40px"></colgroup>
 <thead><tr><th>Proveedor</th><th>Descripción</th><th>Referencia</th><th>Cant.</th><th>F. pedido</th><th>F. prevista</th><th>F. recepción</th><th>Estado</th><th>Notas</th><th>Archivos</th><th></th></tr></thead><tbody>
 ${Pd.map((p,i)=>{const late=p.dExp&&p.st!=='rec'&&p.dExp<todayISO();return`<tr data-p="${i}"><td>${supSel('data-pf="sup"',p.sup,p.supT)}</td><td><input class="cell fi" data-pf="desc" value="${esc(p.desc)}"></td><td><input class="cell fi" data-pf="ref" value="${esc(p.ref)}"></td><td><input class="cell fi" data-pf="qty" value="${esc(p.qty)}"></td>
 <td><input type="date" class="cell fi" data-pf="dOrd" value="${esc(p.dOrd)}"></td><td><input type="date" class="cell fi ${late?'over':''}" data-pf="dExp" value="${esc(p.dExp)}"></td><td><input type="date" class="cell fi" data-pf="dRec" value="${esc(p.dRec)}"></td>
 <td><select class="pill" data-pf="st" style="--c:${pst(p.st).c}">${PED_ST.map(s=>`<option value="${s.id}" ${s.id===p.st?'selected':''}>${s.n}</option>`).join('')}</select></td><td><input class="cell fi" data-pf="notes" value="${esc(p.notes)}" title="${esc(p.notes)}"></td>
 <td>${(p.files||[]).map(f=>`<a class="small" href="${esc(f.asset?blobUrl(f.asset):safeUrl(f.url))}" target="_blank" rel="noopener" title="${esc(f.name)}">${IC.file}</a>`).join('')}${S.assets?`<label class="ib" title="Adjuntar" style="cursor:pointer">${IC.upl}<input type="file" multiple hidden data-up="ped:${i}"></label>`:''}</td>
 <td><button class="ib" data-a="pdel" title="Eliminar pedido" style="color:var(--red);border:0;background:transparent">${IC.trash}</button></td></tr>`}).join('')||'<tr><td colspan="11" class="empty">Sin pedidos externos.</td></tr>'}</tbody></table></div>
 <div class="addrow"><button class="btn p" data-a="padd">${IC.plus}Nuevo pedido a proveedor</button><span class="muted small">Con pedidos sin recibir aparece un carrito naranja junto al número; el punto rojo indica que hay material pedido pendiente de llegar.</span></div>`}
function pedChange(id,i,pf,val){const o=getOrder(id);if(!o)return;const Pd=clone(o.peds||[]);const p=Pd[i];if(!p||(p[pf]??'')===val)return;p[pf]=val;
 if(pf==='sup')p.supT=S.sups.get(val)?.name||'';if(pf==='st'){if(val==='ped'&&!p.dOrd)p.dOrd=todayISO();if(val==='rec'&&!p.dRec)p.dRec=todayISO()}
 saveOrder(id,{peds:Pd},`Pedido ${i+1} · ${{sup:'Proveedor',desc:'Descripción',ref:'Referencia',qty:'Cantidad',dOrd:'F. pedido',dExp:'F. prevista',dRec:'F. recepción',st:'Estado',notes:'Notas'}[pf]}: ${pf==='st'?pst(val).n:pf==='sup'?p.supT:valText(pf.startsWith('d')?'due':pf,val)}`)}
async function pedAction(id,act,i){const o=getOrder(id);if(!o||!needWrite())return;const Pd=clone(o.peds||[]);
 if(act==='padd'){Pd.push({id:uid(),sup:'',supT:'',desc:'',ref:'',qty:'',dOrd:'',dExp:'',dRec:'',st:'pen',notes:'',files:[]});saveOrder(id,{peds:Pd},'Pedido externo añadido')}
 else if(act==='pdel'){if(!await ask('¿Eliminar este pedido externo?','Eliminar',true))return;Pd.splice(i,1);saveOrder(id,{peds:Pd},`Pedido ${i+1} eliminado`)}}

/* ================= nueva orden ================= */
function openNew(){if(!needWrite())return;const sug=suggestNum();
 modalOpen({size:'mid',static:true,html:()=>`<div class="mhead"><h2>Nueva orden de trabajo</h2><span class="grow"></span>${closeX}</div>
 <div class="mbody"><form id="nf" class="fgrid" autocomplete="off">
 ${fld('Nº de orden',`<input class="fi" name="num" value="${sug}" data-sug="${sug}" inputmode="numeric" style="font-weight:800">`)}${fld('Fecha de entrada',`<input class="fi" type="date" name="entry" value="${todayISO()}">`)}
 ${fld('Cliente',`<input class="fi" name="cli" data-combo="1" id="nfCli" placeholder="Buscar o crear cliente…">`,'s2')}<div class="f s2" id="nfSubW" style="display:none"><label>Subcódigo del cliente</label><select class="fi" name="csub" id="nfSub"></select></div>
 ${fld('Trabajo',`<input class="fi" name="work" placeholder="Descripción del trabajo" required>`,'s4')}
 ${fld('Urgencia','<label class="chk" style="height:34px"><input type="checkbox" name="urg"> Urgente</label>')}
 ${fld('Tipo de salida',`<select class="fi" name="out">${opts(outs(),outs()[0]?.id)}</select>`)}${fld('Localidad','<input class="fi" name="loc" list="dl-locs">')}${fld('Dirección','<input class="fi" name="addr">','s2')}
 ${fld('Fecha prevista de salida','<input class="fi" type="date" name="due">')}${fld('Duración (días)','<input class="fi" type="number" min="1" max="365" step="1" name="days" value="1">')}${S.set.gcal?.on?fld('Calendario de Google',gcalSelect('name="gcalCal"','')):''}${fld('Estado de diseño',`<select class="fi" name="des">${opts(dstates(),dstates()[0]?.id)}</select>`)}${fld('Fase de producción',`<select class="fi" name="phase">${opts(phases(),firstPhase())}</select>`)}
 ${fld('Ruta de archivos en el servidor','<input class="fi" name="path">')}
 ${fld('Notas','<textarea class="fi" name="notes"></textarea>','s2')}
 </form></div><div class="mfoot"><span class="muted small" style="margin-right:auto">Contacto, materiales, observaciones de fabricación, pedidos, enlaces y archivos se completan en las pestañas de la ficha.</span><button class="btn" data-a="mclose">Cancelar</button><button class="btn" id="nfOk2">${IC.check}Crear y volver a la parrilla</button><button class="btn p" id="nfOk">${IC.check}Crear y añadir materiales</button></div>`,
 after:b=>{const f=$('#nf',b);const E=n=>f.elements.namedItem(n);const outSel=E('out'),loc=E('loc'),addr=E('addr');const sync=()=>{const ot=outOf(outSel.value);loc.disabled=addr.disabled=!(ot?.loc)};outSel.onchange=sync;sync();
  E('cli').addEventListener('pick',e=>{const c=e.detail.c;const sw=$('#nfSubW',b),ss=$('#nfSub',b);const subs=subsOf(c).filter(x=>x.code||x.name);sw.style.display=subs.length?'':'none';
   ss.innerHTML=`<option value="">— Ninguno (solo ${esc(c?.name||'el cliente')}) —</option>`+subs.map(x=>`<option value="${esc(subTxt(x))}">${esc(subTxt(x))}</option>`).join('');if(subs.length)setTimeout(()=>ss.focus(),60);
   E('cli').dataset.cid=e.detail.cid;f.dataset.cc=c?JSON.stringify({contact:c.contact||'',phone:c.phone||'',email:c.email||''}):'';if(c){if(!E('addr').value&&c.addr)E('addr').value=c.addr;if(!E('loc').value&&c.loc)E('loc').value=c.loc}});
  setTimeout(()=>E('cli').focus(),50);
  const go=async toMat=>{const fd=new FormData(f);const g=k=>String(fd.get(k)??'').trim();if(!g('work')&&!g('cli')){toast('Indica al menos el cliente o el trabajo.','err');return}
   let n=parseInt(g('num'),10);const want=n&&String(n)!==E('num').dataset.sug?n:null;if(want&&dupNum(want)){toast(`El número ${want} ya existe.`,'err');return}
   $$('#nfOk,#nfOk2',b).forEach(x=>x.disabled=true);let cc={};try{cc=JSON.parse(f.dataset.cc||'{}')}catch{}
   const d={num:want,entry:g('entry'),cli:g('cli'),csub:$('#nfSubW',b).style.display==='none'?'':g('csub'),cid:E('cli').dataset.cid||'',work:g('work'),contact:cc.contact||'',phone:cc.phone||'',email:cc.email||'',urg:!!fd.get('urg'),out:g('out'),loc:loc.disabled?'':g('loc'),addr:addr.disabled?'':g('addr'),due:g('due'),days:Math.min(365,Math.max(1,Math.round(+g('days'))||1)),des:g('des'),phase:g('phase'),gcalCal:g('gcalCal'),path:g('path'),notes:g('notes')};
   const nid=await createOrder(d);if(!nid){$$('#nfOk,#nfOk2',b).forEach(x=>x.disabled=false);return}
   const o=await waitOrder(nid);toast(`Orden ${o?.num??''} creada.`,'ok');UI.flash=nid;if(UI.view!=='ordenes')location.hash='ordenes';else V.ordenes.refresh();
   if(toMat){openOrder(nid,'mat');setTimeout(()=>{if(!(getOrder(nid)?.lines||[]).length)lineAction(nid,'ladd')},150)}else modalClose()};
  $('#nfOk',b).onclick=()=>go(true);$('#nfOk2',b).onclick=()=>go(false)}})}
async function waitOrder(id){for(let i=0;i<30;i++){const o=getOrder(id);if(o)return o;await sleep(100)}return null}

/* ================= pendiente de facturar ================= */
UI.bsel=new Set();UI.bq='';
V.facturar={mount(){$('#view').innerHTML=`<div class="bar"><label class="srch">${I('<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>')}<input id="bq" placeholder="Buscar cliente, trabajo o nº…" value="${esc(UI.bq)}"></label>
 <span class="muted small">Trabajos terminados que falta facturar. Al marcarlos como facturados pasan al historial.</span><span class="grow"></span><span class="stats" id="bstats"></span>
 <button class="btn sm" id="bexp">${IC.dl}Exportar</button><button class="btn b" id="bdo" disabled>${IC.check}Marcar facturadas</button></div><div class="scrollv" id="bres"></div>`;
 $('#bq').oninput=e=>{UI.bq=e.target.value;this.refresh()};$('#bdo').onclick=()=>billOrders([...UI.bsel]);
 $('#bexp').onclick=()=>exportOrders(this.list(),'pendiente_facturar_picto');this.refresh()},
 list(){const q=norm(UI.bq);return[...S.orders.values()].filter(o=>o.status==='bill'&&(!q||[o.num,o.cli,o.work].some(v=>norm(v).includes(q)))).sort((a,b)=>(a.finAt||0)-(b.finAt||0))},
 refresh(){const el=$('#bres');if(!el)return;const l=this.list();for(const i of[...UI.bsel])if(getOrder(i)?.status!=='bill')UI.bsel.delete(i);
  const days=t=>t?Math.floor((Date.now()-t)/864e5):0;
  $('#bstats').innerHTML=`<span><b>${l.length}</b> por facturar</span>`;$('#bdo').disabled=!UI.bsel.size;$('#bdo').lastChild.textContent=UI.bsel.size?`Marcar ${UI.bsel.size} facturada(s)`:'Marcar facturadas';
  el.innerHTML=l.length?`<table class="t"><thead><tr><th style="width:34px"><input type="checkbox" id="ball" ${l.every(o=>UI.bsel.has(o._id))?'checked':''}></th><th style="width:80px">Nº</th><th>Cliente</th><th>Trabajo</th><th>Salida</th><th>Localidad</th><th>Terminada</th><th class="r">Días</th><th style="width:420px"></th></tr></thead><tbody>
  ${l.map(o=>{const d=days(o.finAt);return`<tr data-id="${esc(o._id)}"><td class="c"><input type="checkbox" data-a="bsel" ${UI.bsel.has(o._id)?'checked':''}></td><td class="b" style="font-size:15px">${esc(o.num)}</td><td class="b">${esc(o.cli)}</td><td>${esc(o.work)}</td><td>${esc(outOf(o.out)?.name||'')}</td><td>${esc(o.loc)}</td><td>${fd(o.finAt)}</td><td class="r" style="${d>14?'color:var(--red);font-weight:700':''}">${d}</td>
  <td><span class="acts"><button class="btn sm g" data-a="open">${IC.doc}Orden</button><button class="btn sm" data-a="pdf">${IC.pdf}PDF</button><button class="btn sm" data-a="unbill">${IC.undo}Devolver</button><button class="btn sm b" data-a="billed">${IC.check}Facturada · al historial</button></span></td></tr>`}).join('')}</tbody></table>`
  :'<div class="empty">No hay trabajos pendientes de facturar. Aparecen aquí al pulsar el check azul de una orden terminada.</div>';
  const all=$('#ball');if(all)all.onchange=e=>{l.forEach(o=>e.target.checked?UI.bsel.add(o._id):UI.bsel.delete(o._id));this.refresh()}},
 click(act,a){if(act==='bsel'){const id=a.closest('[data-id]').dataset.id;a.checked?UI.bsel.add(id):UI.bsel.delete(id);this.refresh()}}};

/* ================= historial ================= */
const sidx=new WeakMap();
function searchText(o){let s=sidx.get(o);if(s)return s;s=norm([o.num,o.cli,o.work,o.notes,o.mfg,o.loc,o.addr,o.path,o.contact,o.desNotes,...(o.lines||[]).flatMap(l=>[l.ref,l.desc,l.obs,l.matT,l.lamT,l.sopT,l.acaT,l.supT]),...(o.peds||[]).flatMap(p=>[p.supT,p.desc,p.ref,p.notes]),...(o.files||[]).map(f=>f.name)].filter(Boolean).join(' | '));sidx.set(o,s);return s}
V.historial={mount(){const H=UI.H;
 $('#view').innerHTML=`<div class="bar">
 <label class="srch">${I('<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>')}<input id="hq" placeholder="Buscar en todo: cliente, trabajo, notas, materiales, ruta…" value="${esc(H.q)}" style="width:320px"></label>
 <input id="hn" class="w80" placeholder="Nº orden" value="${esc(H.n)}"><span class="muted">Terminada entre</span><input type="date" id="hf" value="${esc(H.from)}"><input type="date" id="ht" value="${esc(H.to)}">
 <select id="hm"><option value="">Material</option>${['mat','lam','sop'].flatMap(k=>S.cat[k]).map(x=>`<option value="${esc(x.id)}" ${x.id===H.mat?'selected':''}>${esc(x.ref)} · ${esc(x.name)}</option>`).join('')}</select>
 <select id="hs"><option value="">Proveedor</option>${[...S.sups.values()].sort((a,b)=>norm(a.name).localeCompare(norm(b.name))).map(s=>`<option value="${esc(s._id)}" ${s._id===H.sup?'selected':''}>${esc(s.name)}</option>`).join('')}</select>
 <select id="hl"><option value="">Localidad</option>${(S.set.locs||[]).map(l=>`<option ${l===H.loc?'selected':''}>${esc(l)}</option>`).join('')}</select>
 <button class="btn ghost sm" id="hclr">${IC.x}Limpiar</button><span class="grow"></span><span class="stats" id="hstats"></span><button class="btn sm" id="hxls">${IC.dl}Exportar</button></div>
 <div class="scrollv" id="hres"></div>`;
 const u=()=>{H.lim=150;this.refresh()};
 $('#hq').oninput=e=>{H.q=e.target.value;u()};$('#hn').oninput=e=>{H.n=e.target.value;u()};$('#hf').onchange=e=>{H.from=e.target.value;u()};$('#ht').onchange=e=>{H.to=e.target.value;u()};
 $('#hm').onchange=e=>{H.mat=e.target.value;u()};$('#hs').onchange=e=>{H.sup=e.target.value;u()};$('#hl').onchange=e=>{H.loc=e.target.value;u()};
 $('#hclr').onclick=()=>{Object.assign(H,{q:'',n:'',from:'',to:'',mat:'',sup:'',loc:''});this.mount()};
 $('#hxls').onclick=()=>exportOrders(this.list,'historial_picto');
 setTimeout(()=>$('#hq')?.focus(),30);this.refresh()},
 list:[],
 refresh(){const el=$('#hres');if(!el)return;const H=UI.H;if(!S.histReady){el.innerHTML='<div class="empty">Cargando historial…</div>';return}
  const words=norm(H.q).split(/\s+/).filter(Boolean);
  const list=[...S.hist.values()].filter(o=>{if(H.n&&!String(o.num).includes(H.n.trim()))return false;
   const d=o.finAt?new Date(o.finAt-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10):'';if(H.from&&d<H.from)return false;if(H.to&&d>H.to)return false;
   if(H.mat&&!(o.lines||[]).some(l=>l.mat===H.mat||l.lam===H.mat||l.sop===H.mat))return false;
   if(H.sup&&!(o.lines||[]).some(l=>l.sup===H.sup)&&!(o.peds||[]).some(p=>p.sup===H.sup))return false;
   if(H.loc&&norm(o.loc)!==norm(H.loc))return false;if(words.length){const s=searchText(o);if(!words.every(w=>s.includes(w)))return false}return true})
   .sort((a,b)=>(b.finAt||0)-(a.finAt||0)||b.num-a.num);this.list=list;
  $('#hstats').innerHTML=`<span><b>${list.length}</b> de ${S.hist.size} trabajos</span>`;
  el.innerHTML=list.length?`<table class="t"><thead><tr><th style="width:80px">Nº</th><th>Cliente</th><th>Trabajo</th><th>Salida</th><th>Localidad</th><th>Materiales</th><th>Terminada</th><th style="width:310px"></th></tr></thead><tbody>
  ${list.slice(0,H.lim).map(o=>`<tr data-id="${esc(o._id)}"><td class="b" style="font-size:15px">${esc(o.num)}</td><td>${esc(o.cli)}${o.rev?.st==='pend'?' <span class="tag" style="background:var(--orange)">Por revisar</span>':o.rev?.st==='ok'?' <span class="tag" style="background:var(--green)">Revisada</span>':''}</td><td>${esc(o.work)}</td><td>${esc(outOf(o.out)?.name||'')}</td><td>${esc(o.loc)}</td>
  <td class="small">${[...new Set((o.lines||[]).map(l=>(l.matT||'').split(' · ')[0]).filter(Boolean))].map(r=>`<span class="chip">${esc(r)}</span>`).join('')}</td><td>${fd(o.finAt)}</td>
  <td><span class="acts"><button class="btn sm g" data-a="open">${IC.doc}Abrir</button><button class="btn sm" data-a="pdf">${IC.pdf}PDF</button><button class="btn sm" data-a="dup">${IC.copy}Duplicar</button><button class="btn sm b" data-a="react">${IC.undo}Reactivar</button></span></td></tr>`).join('')}</tbody></table>
  ${list.length>H.lim?`<div class="addrow"><button class="btn" id="hmore">Mostrar más (${list.length-H.lim} restantes)</button></div>`:''}`
  :`<div class="empty">${S.hist.size?'Ningún trabajo coincide con la búsqueda.':'El historial está vacío. Las órdenes terminadas y confirmadas aparecerán aquí para siempre.'}</div>`;
  const m=$('#hmore');if(m)m.onclick=()=>{H.lim+=300;this.refresh()}}};

/* ================= clientes ================= */
function clientOrders(c){const n=norm(c.name);return allOrders().filter(o=>o.status!=='trash'&&(o.cid===c._id||(!o.cid&&norm(o.cli)===n)))}
V.clientes={mount(){$('#view').innerHTML=`<div class="bar"><label class="srch">${I('<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>')}<input id="cq" placeholder="Buscar cliente, código, contacto, teléfono…" value="${esc(UI.cq)}"></label><span class="grow"></span><span class="stats" id="cstats"></span>
 <button class="btn sm" id="cimp">${IC.upl}Importar Excel/CSV</button><button class="btn sm" id="cexp">${IC.dl}Exportar</button><button class="btn p" id="cnew">${IC.plus}Nuevo cliente</button></div><div class="scrollv" id="cres"></div>`;
 $('#cq').oninput=e=>{UI.cq=e.target.value;this.refresh()};$('#cnew').onclick=async()=>{if(!needWrite())return;const ref=S.db.collection('clients').doc();await enqueue('clients/'+ref.id,()=>ref.set({name:'Nuevo cliente',code:'',sub:'',contact:'',phone:'',email:'',addr:'',loc:'',notes:'',created:Date.now(),createdBy:S.me}));openClient(ref.id)};
 $('#cimp').onclick=()=>importFile(importClients);$('#cexp').onclick=()=>exportX('clientes_picto',[...S.clients.values()].map(c=>({Nombre:c.name,Subcódigos:subsOf(c).map(subTxt).join(', '),Contacto:c.contact,Teléfono:c.phone,Email:c.email,Dirección:c.addr,Localidad:c.loc,Observaciones:c.notes})));
 this.refresh()},
 refresh(){const el=$('#cres');if(!el)return;const q=norm(UI.cq);const cnt=new Map();for(const o of allOrders())if(o.status!=='trash'){const k=o.cid||'n:'+norm(o.cli);cnt.set(k,(cnt.get(k)||0)+1)}
  const list=[...S.clients.values()].filter(c=>!q||[c.name,...subsOf(c).flatMap(x=>[x.code,x.name]),c.contact,c.phone,c.email,c.loc].some(v=>norm(v).includes(q))).sort((a,b)=>norm(a.name).localeCompare(norm(b.name)));
  $('#cstats').innerHTML=`<span><b>${list.length}</b> clientes</span>`;
  el.innerHTML=list.length?`<table class="t"><thead><tr><th>Nombre comercial</th><th>Subcódigos</th><th>Contacto</th><th>Teléfono</th><th>Email</th><th>Localidad</th><th class="r">Trabajos</th></tr></thead><tbody>
  ${list.slice(0,500).map(c=>`<tr class="clickrow" data-client="${esc(c._id)}" data-a="cli"><td class="b">${esc(c.name)}</td><td>${subsOf(c).map(x=>`<span class="chip">${esc(subTxt(x))}</span>`).join('')}</td><td>${esc(c.contact)}</td><td>${esc(c.phone)}</td><td>${esc(c.email)}</td><td>${esc(c.loc)}</td><td class="r">${(cnt.get(c._id)||0)+(cnt.get('n:'+norm(c.name))||0)}</td></tr>`).join('')}</tbody></table>`
  :`<div class="empty">${S.clients.size?'Ningún cliente coincide.':'No hay clientes. Créalos aquí, impórtalos desde Excel o se crearán al escribirlos en una orden.'}</div>`},
 click(act,a){if(act==='cli')openClient(a.dataset.client)}};
function openClient(cid){modalOpen({size:'mid',html:()=>{const c=S.clients.get(cid);if(!c)return`<div class="mhead"><h2>Cliente no encontrado</h2><span class="grow"></span>${closeX}</div>`;
 const os=clientOrders(c).sort((a,b)=>b.num-a.num);const ci=(f,l,cls='',t='text')=>fld(l,`<input class="fi" data-cf="${f}" type="${t}" value="${esc(c[f])}">`,cls);
 return`<div class="mhead" data-client="${esc(cid)}"><h2>${esc(c.name)}</h2><span class="grow"></span><button class="btn" data-a="cdel" style="color:var(--red)">${IC.trash}Eliminar</button>${closeX}</div>
 <div class="mbody ed" data-client="${esc(cid)}"><div class="fgrid">${ci('name','Nombre comercial','s2')}${ci('contact','Persona de contacto')}<div></div>${ci('phone','Teléfono','','tel')}${ci('email','Correo electrónico','s2','email')}
 ${ci('addr','Dirección','s2')}${fld('Localidad',`<input class="fi" data-cf="loc" list="dl-locs" value="${esc(c.loc)}">`)}<div></div>
 ${fld('Subcódigos (código y nombre)',`<div class="subs">${subsOf(c).map((x,i)=>`<div class="duo" data-si="${i}"><input class="fi b" data-sf="code" value="${esc(x.code)}" placeholder="Subcódigo" style="max-width:150px"><input class="fi" data-sf="name" value="${esc(x.name||'')}" placeholder="Nombre (tienda, sede, departamento…)"><button class="btn sm ghost" data-a="subdel" title="Quitar" style="color:var(--red)">${IC.x}</button></div>`).join('')}<button class="btn sm g" data-a="subadd">${IC.plus}Añadir subcódigo</button><div class="hint">Al crear una orden de este cliente podrás elegir uno de estos subcódigos (o ninguno).</div></div>`,'s4')}${fld('Observaciones',`<textarea class="fi" data-cf="notes">${esc(c.notes)}</textarea>`,'s4')}</div>
 <h3 style="margin:18px 0 8px">Historial de trabajos (${os.length})</h3>${!S.histReady?'<p class="muted small">Cargando historial…</p>':''}
 ${os.length?`<table class="t"><thead><tr><th>Nº</th><th>Trabajo</th><th>Estado</th><th>Fecha</th></tr></thead><tbody>${os.map(o=>`<tr class="clickrow" data-id="${esc(o._id)}" data-a="open"><td class="b">${esc(o.num)}</td><td>${esc(o.work)}</td><td>${o.status==='history'?'<span class="muted">Terminada</span>':`<span class="tag" style="background:${esc(phaseOf(o.phase)?.color||'#999')}">${esc(phaseOf(o.phase)?.name||'')}</span>`}</td><td>${fd(o.finAt)||fdate(o.due)}</td></tr>`).join('')}</tbody></table>`:'<p class="muted">Sin trabajos.</p>'}</div>`}})}
function subsSave(cid,fn){const c=S.clients.get(cid);if(!c||!needWrite())return;const subs=clone(subsOf(c));fn(subs);
 enqueue('clients/'+cid,()=>S.db.doc('clients/'+cid).update({subs,sub:'',upd:Date.now(),updBy:S.me}))}
document.addEventListener('change',e=>{const t=e.target;if(!t.matches?.('[data-sf]'))return;const cid=t.closest('[data-client]')?.dataset.client;const i=+t.closest('[data-si]').dataset.si;if(!cid)return;
 subsSave(cid,subs=>{if(subs[i])subs[i][t.dataset.sf]=t.dataset.sf==='code'?t.value.trim().toUpperCase():t.value.trim()})});
document.addEventListener('click',e=>{const a=e.target.closest('[data-a="subadd"],[data-a="subdel"]');if(!a)return;const cid=a.closest('[data-client]')?.dataset.client;if(!cid)return;
 if(a.dataset.a==='subadd'){subsSave(cid,subs=>subs.push({code:'',name:''}));setTimeout(()=>{const f=$$('#mbox [data-sf=code]').pop();f?.focus()},250)}
 else{const i=+a.closest('[data-si]').dataset.si;subsSave(cid,subs=>subs.splice(i,1))}});
function clientField(cid,f,v){const c=S.clients.get(cid);if(!c||(c[f]??'')===v||!needWrite())return;if(f==='name'&&!v.trim())return toast('El nombre no puede quedar vacío.','err');
 enqueue('clients/'+cid,()=>S.db.doc('clients/'+cid).update({[f]:v,upd:Date.now(),updBy:S.me}));
 if(f==='name'){for(const o of S.orders.values())if(o.cid===cid&&o.status==='active'&&o.cli!==v)saveOrder(o._id,{cli:v},'Cliente renombrado: '+v)}}
document.addEventListener('click',async e=>{const a=e.target.closest('[data-a="cdel"]');if(!a)return;const cid=a.closest('[data-client]').dataset.client;const c=S.clients.get(cid);if(!c)return;
 const n=clientOrders(c).length;if(!await ask(`¿Eliminar el cliente «${c.name}»?${n?` Sus ${n} trabajos se conservan con el nombre escrito.`:''}`,'Eliminar',true))return;
 await enqueue('clients/'+cid,()=>S.db.doc('clients/'+cid).delete());modalClose();toast('Cliente eliminado.')});

/* ================= materiales ================= */
V.materiales={mount(){const k=MTABS.some(t=>t[0]===UI.mk)?UI.mk:'mat';UI.mk=k;
 const help={mat:'Cada <b>código</b> (V, VL, LS…) es lo que se escribe en las órdenes. Dentro de cada código añade los <b>materiales concretos</b> que usáis (tipo, referencia, marca, proveedor y ancho de bobina). En la orden se elige el código con su material en un solo desplegable.',
  lam:'Laminados que usáis. Salen en la orden cuando el código de impresión lleva laminado (VL, VAL, IMAN6VL…).',
  sop:'Cada plancha es un código (A3 = Alupanel 3 mm). Las <b>medidas de plancha</b> se usan para optimizar los cortes; si una plancha viene en varios tamaños, sepáralos con comas (3050x1500, 4050x2050). Los <b>colores</b> salen como desplegable en la orden.',
  aca:'Acabados que se marcan en cada material de la orden.'}[k];
 const addLbl={mat:'Nuevo código de impresión',lam:'Nuevo laminado',sop:'Nueva plancha',aca:'Nuevo acabado'}[k];
 $('#view').innerHTML=`<div class="tabs">${MTABS.map(([ck,cl])=>`<a class="${ck===k?'on':''}" href="#mat-${ck}">${cl}</a>`).join('')}</div>
 <div class="bar"><span class="muted small" style="max-width:900px">${help}</span><span class="grow"></span>${k==='mat'?`<label class="srch">${I('<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>')}<input id="kq" placeholder="Buscar código o material…" value="${esc(UI.kq||'')}"></label>`:''}
 <button class="btn sm" id="kexp">${IC.dl}Exportar</button><button class="btn p" id="kadd">${IC.plus}${addLbl}</button></div><div class="scrollv ed" id="kres"></div>`;
 if($('#kq'))$('#kq').oninput=e=>{UI.kq=e.target.value;this.refresh()};
 $('#kadd').onclick=()=>{if(k==='lam')return addVariant('',{cat:'Laminado',name:''});const it=[...S.cat[k],{id:uid(),ref:'',name:'',desc:'',active:true,thick:[],grp:k==='mat'?(S.cat.mat.at(-1)?.grp||''):undefined}];S.cat[k]=it;this.refresh();setTimeout(()=>{const f=$$('#kres [data-kf='+(k==='aca'?'name':'ref')+']').pop();f?.scrollIntoView({block:'center'});f?.focus()},30)};
 $('#kexp').onclick=()=>{const sup=id=>S.sups.get(id)?.name||'';
  if(k==='mat')exportX('impresion',S.cat.mat.flatMap(x=>{const vs=variants(x.id);const b={Código:x.ref,Nombre:x.name,Grupo:x.grp||''};return vs.length?vs.map(p=>({...b,Material:p.name,Ref:p.ref,Marca:p.brand,Proveedor:sup(p.sup),'Ancho (cm)':p.w,'Largo (m)':p.len})):[b]}));
  else if(k==='lam')exportX('laminados',lamProds().map(p=>({Laminado:p.name,Ref:p.ref,Marca:p.brand,Proveedor:sup(p.sup),'Ancho (cm)':p.w,'Largo (m)':p.len,Acabado:p.finish})));
  else exportX(k==='sop'?'planchas':'acabados',S.cat[k].map(x=>({...(k==='sop'?{Código:x.ref}:{}),Nombre:x.name,...(k==='sop'?{Espesores:(x.thick||[]).join(', '),'Medidas plancha':x.plate||'',Colores:x.cols||''}:{Descripción:x.desc}),Activo:x.active!==false?'Sí':'No'})))};
 this.refresh()},
 refresh(){const el=$('#kres');if(!el)return;const k=UI.mk;const sups=[...S.sups.values()].filter(x=>x.active!==false).sort((a,b)=>norm(a.name).localeCompare(norm(b.name)));
  const supSel2=v=>`<select class="cell fi" data-qf="sup"><option value="">—</option>${sups.map(x=>`<option value="${esc(x._id)}" ${x._id===v?'selected':''}>${esc(x.name)}</option>`).join('')}${v&&!S.sups.get(v)?'<option selected>(eliminado)</option>':''}</select>`;
  const vin=(p,f,ph='',t='text',st='')=>`<input class="cell fi" data-qf="${f}" type="${t}" value="${esc(p[f]??'')}" placeholder="${ph}" ${st?`style="${st}"`:''}>`;
  const chk=(x)=>`<label class="chk" title="Activo"><input type="checkbox" data-kf="active" ${x.active!==false?'checked':''}> Activo</label>`;
  const del=`<button class="btn sm ghost" data-a="kdel" style="color:var(--red)" title="Eliminar">${IC.trash}</button>`;
  if(k==='mat'){const q=norm(UI.kq||'');const it=S.cat.mat.map((x,i)=>({x,i})).filter(({x})=>!q||[x.ref,x.name,x.grp,...variants(x.id).flatMap(p=>[p.name,p.ref,p.brand])].some(v=>norm(v).includes(q)));
   const grps=[...new Set(it.map(({x})=>x.grp||''))];
   el.innerHTML=`<datalist id="dl-grp">${[...new Set(S.cat.mat.map(x=>x.grp).filter(Boolean))].map(g=>`<option value="${esc(g)}">`).join('')}</datalist>`+(grps.map(g=>`<h3 class="kgh">${esc(g||'Sin grupo')}</h3><div class="kgrid">${it.filter(({x})=>(x.grp||'')===g).map(({x,i})=>{const vs=variants(x.id);
    return`<div class="kcard ${x.active===false?'off':''}" data-ki="${i}"><div class="kch"><input class="cell fi b kref" data-kf="ref" value="${esc(x.ref)}" maxlength="8" placeholder="Cód."><input class="cell fi" data-kf="name" value="${esc(x.name)}" placeholder="Nombre del código"><button class="ib" data-a="kup" title="Subir">${IC.up}</button><button class="ib" data-a="kdown" title="Bajar">${IC.down}</button>${del}</div>
    <div class="kmeta"><span class="muted small">Grupo</span><input class="cell fi" data-kf="grp" list="dl-grp" value="${esc(x.grp||'')}" style="max-width:220px">${chk(x)}</div>
    <div class="kmeta"><span class="muted small" style="white-space:nowrap">Texto descripción</span><input class="cell fi" data-kf="dtxt" value="${esc(x.dtxt||'')}" placeholder="${esc(DTXT[x.ref]||('Impresión en '+lcFirst(x.name)+' tintas látex'))}"></div>
    ${vs.length?`<table class="t kvt"><thead><tr><th>Material / tipo</th><th>Ref.</th><th>Marca</th><th>Proveedor</th><th style="width:80px">Ancho cm</th><th style="width:70px">Largo m</th><th>También en</th><th></th></tr></thead><tbody>${vs.map(p=>`<tr data-prod="${esc(p._id)}"><td>${vin(p,'name','Ej.: 2800 HOP')}</td><td>${vin(p,'ref')}</td><td>${vin(p,'brand')}</td><td>${supSel2(p.sup)}</td><td>${vin(p,'w','137','number')}</td><td>${vin(p,'len','50','number')}</td>
     <td class="kalso">${(p.codes||[]).filter(c=>c!==x.id).map(c=>`<span class="chip">${esc(codeLbl(c))}<button class="ib" data-a="pcode-del" data-c="${esc(c)}">×</button></span>`).join('')}<select class="cell fi" data-qf="addcode" title="Usar también este material en otro código"><option value="">+</option>${S.cat.mat.filter(c=>c.ref&&!(p.codes||[]).includes(c.id)).map(c=>`<option value="${esc(c.id)}">${esc(c.ref)}</option>`).join('')}</select></td>
     <td><button class="btn sm ghost" data-a="vdel" data-code="${esc(x.id)}" style="color:var(--red)" title="Quitar">${IC.x}</button></td></tr>`).join('')}</tbody></table>`:'<div class="muted small kempty">Sin materiales concretos todavía.</div>'}
    <button class="btn sm g" data-a="vadd" data-code="${esc(x.id)}">${IC.plus}Añadir material a ${esc(x.ref||'este código')}</button></div>`}).join('')}</div>`).join('')||'<div class="empty">Ningún código coincide.</div>');return}
  if(k==='lam'){const L=lamProds();el.innerHTML=L.length?`<table class="t" style="max-width:1200px"><thead><tr><th>Laminado</th><th>Ref.</th><th>Marca</th><th>Proveedor</th><th style="width:90px">Ancho cm</th><th style="width:80px">Largo m</th><th>Acabado</th><th style="width:50px"></th></tr></thead><tbody>
   ${L.map(p=>`<tr data-prod="${esc(p._id)}"><td>${vin(p,'name','Ej.: 2880 Mate')}</td><td>${vin(p,'ref')}</td><td>${vin(p,'brand')}</td><td>${supSel2(p.sup)}</td><td>${vin(p,'w','137','number')}</td><td>${vin(p,'len','50','number')}</td><td>${vin(p,'finish','Brillo, mate…')}</td><td><button class="btn sm ghost" data-a="vdel" style="color:var(--red)">${IC.trash}</button></td></tr>`).join('')}</tbody></table>`:'<div class="empty">Sin laminados. Pulsa «Nuevo laminado».</div>';return}
  const it=S.cat[k];
  el.innerHTML=`<table class="t" style="max-width:1300px"><thead><tr><th style="width:70px">Orden</th>${k==='sop'?'<th style="width:100px">Código</th><th>Descripción</th><th style="width:130px">Espesor (mm)</th><th style="width:230px">Medidas plancha (mm)</th><th>Colores</th><th>Texto descripción</th>':'<th>Acabado</th><th>Descripción</th>'}<th style="width:90px"></th><th style="width:50px"></th></tr></thead><tbody>
  ${it.map((x,i)=>`<tr data-ki="${i}" class="${x.active===false?'off':''}"><td style="white-space:nowrap"><button class="ib btn sm ghost" data-a="kup">${IC.up}</button><button class="ib btn sm ghost" data-a="kdown">${IC.down}</button></td>
  ${k==='sop'?`<td><input class="cell fi b" data-kf="ref" value="${esc(x.ref)}" maxlength="8" placeholder="A3"></td><td><input class="cell fi" data-kf="name" value="${esc(x.name)}" placeholder="Alupanel 3 mm"></td><td><input class="cell fi" data-kf="thick" value="${esc((x.thick||[]).join(', '))}" placeholder="3"></td><td><input class="cell fi" data-kf="plate" value="${esc(x.plate||'')}" placeholder="3050x1500, 4050x2050"></td><td><input class="cell fi" data-kf="cols" value="${esc(x.cols||'')}" placeholder="Blanco, Negro, Plata…"></td><td><input class="cell fi" data-kf="dtxt" value="${esc(x.dtxt||'')}" placeholder="${esc('Placa '+lcFirst(x.name))}"></td>`
  :`<td><input class="cell fi" data-kf="name" value="${esc(x.name)}" placeholder="Nombre"></td><td><input class="cell fi" data-kf="desc" value="${esc(x.desc)}"></td>`}
  <td>${chk(x)}</td><td>${del}</td></tr>`).join('')||`<tr><td colspan="8" class="empty">Lista vacía.</td></tr>`}</tbody></table>`},
 click(act,a){const k=UI.mk;
  if(act==='vadd'){const c=catItem('mat',a.dataset.code);return addVariant(a.dataset.code,{cat:c?.pcat||'',name:''})}
  if(act==='vdel'){const pid=a.closest('[data-prod]')?.dataset.prod;const p=S.prods.get(pid);if(!p)return;const cid=a.dataset.code;
   if(cid&&(p.codes||[]).length>1)return enqueue('products/'+pid,()=>S.db.doc('products/'+pid).update({codes:p.codes.filter(c=>c!==cid)}));
   return ask(`¿Eliminar «${p.name||'material'}»? Las órdenes que lo usan conservan el texto.`,'Eliminar',true).then(ok=>{if(ok)enqueue('products/'+pid,()=>S.db.doc('products/'+pid).delete())})}
  const i=+a.closest('[data-ki]')?.dataset.ki;const it=clone(S.cat[k]);if(isNaN(i)||!it[i])return;
  if(act==='kup'&&i>0){[it[i-1],it[i]]=[it[i],it[i-1]];saveCat(k,it);this.refresh()}
  if(act==='kdown'&&i<it.length-1){[it[i+1],it[i]]=[it[i],it[i+1]];saveCat(k,it);this.refresh()}
  if(act==='kdel'){ask(`¿Eliminar «${[it[i].ref,it[i].name].filter(Boolean).join(' · ')}»? Las órdenes que lo usan conservarán el texto. Si solo quieres ocultarlo, desactívalo.`,'Eliminar',true).then(ok=>{if(!ok)return;it.splice(i,1);saveCat(k,it);this.refresh()})}}};
async function addVariant(codeId,pre){if(!needWrite())return;const ref=S.db.collection('products').doc();
 await enqueue('products/'+ref.id,()=>ref.set({type:'bob',cat:'',ref:'',name:'',brand:'',sup:'',w:'',len:'',h:'',esp:'',size:'',finish:'',codes:codeId?[codeId]:[],notes:'',active:true,created:Date.now(),createdBy:S.me,...pre}));
 setTimeout(()=>{const f=$(`#kres tr[data-prod="${ref.id}"] [data-qf=name]`);if(f){f.scrollIntoView({block:'center'});f.focus()}},120)}
function catField(i,f,v,el){const k=UI.mk;const it=clone(S.cat[k]);const x=it[+i];if(!x)return;
 if(f==='ref'){v=v.trim().toUpperCase();if(v&&it.some((y,j)=>j!==+i&&norm(y.ref)===norm(v))){toast(`La referencia ${v} ya existe.`,'err');el.value=x.ref;return}el.value=v}
 if(f==='plate'){v=parsePlates(v).map(([a,b])=>`${a}x${b}`).join(', ');el.value=v}
 if(f==='thick')v=String(v).split(/[,;\s]+/).map(s=>s.trim().replace(',','.')).filter(Boolean);
 x[f]=v;if(!x.ref&&!x.name){S.cat[k]=it;return}saveCat(k,it.filter(y=>y.ref||y.name))}

/* ================= materiales (productos reales) ================= */
const PTYPES=[['bob','Bobina'],['pla','Plancha'],['otro','Otro']];
const PCATS=['Vinilo','Laminado','Lona','Papel','Textil','Magnético','Alupanel','PVC','Metacrilato','Panel ligero','Policarbonato','Polipropileno celular','Cartón pluma','Aluminio','Acero','Madera / DM','Tinta','Otro'];
UI.pq2='';UI.pt='';UI.pc='';UI.ps='';
const pcats=()=>[...new Set([...PCATS,...[...S.prods.values()].map(p=>p.cat).filter(Boolean)])];
const prodsOf=codeId=>[...S.prods.values()].filter(p=>(p.codes||[]).includes(codeId));
const codeLbl=id=>{for(const k of['mat','lam','sop','aca']){const x=catItem(k,id);if(x)return x.ref||x.name}return'?'};
const prodEsps=p=>(Array.isArray(p.esps)&&p.esps.length?p.esps:(p.esp?[p.esp]:[])).map(String);
function prodSize(p){if(p.type==='bob')return[p.w&&`${p.w} cm`,p.len&&`${p.len} m`].filter(Boolean).join(' × ');if(p.type==='pla')return[prodEsps(p).length?prodEsps(p).join(' / ')+' mm':'',p.w&&p.h?`placa ${p.w}×${p.h} mm`:''].filter(Boolean).join(' · ');return p.size||''}
V.productos={mount(){$('#view').innerHTML=`<div class="bar"><label class="srch">${I('<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>')}<input id="pq2" placeholder="Buscar ref, nombre, marca…" value="${esc(UI.pq2)}"></label>
 <select id="pt"><option value="">Bobinas y planchas</option>${PTYPES.map(([k,l])=>`<option value="${k}" ${UI.pt===k?'selected':''}>${l}</option>`).join('')}</select>
 <select id="pc"><option value="">Todas las categorías</option>${pcats().map(c=>`<option value="${esc(c)}" ${UI.pc===c?'selected':''}>${esc(c)}</option>`).join('')}</select>
 <select id="ps"><option value="">Todos los proveedores</option>${[...S.sups.values()].sort((a,b)=>norm(a.name).localeCompare(norm(b.name))).map(s=>`<option value="${esc(s._id)}" ${UI.ps===s._id?'selected':''}>${esc(s.name)}</option>`).join('')}</select>
 <span class="grow"></span><span class="stats" id="pstats2"></span><button class="btn sm" id="pimp">${IC.upl}Importar Excel/CSV</button><button class="btn sm" id="pexp">${IC.dl}Exportar</button><button class="btn p" id="pnew">${IC.plus}Nuevo material</button></div>
 <div class="scrollv"><p class="muted small" style="margin:0 0 10px">Productos reales que compráis: tipo de vinilo, laminado o plancha, con su referencia, marca, proveedor y medidas. Cada material se enlaza con su código PICTO (V, VL, A3…), que es lo que se usa en las órdenes. Los códigos están en el apartado Códigos.</p><div id="pres2"></div></div>`;
 $('#pq2').oninput=e=>{UI.pq2=e.target.value;this.refresh()};$('#pt').onchange=e=>{UI.pt=e.target.value;this.refresh()};$('#pc').onchange=e=>{UI.pc=e.target.value;this.refresh()};$('#ps').onchange=e=>{UI.ps=e.target.value;this.refresh()};
 $('#pnew').onclick=()=>newProd();$('#pimp').onclick=()=>importFile(importProds);
 $('#pexp').onclick=()=>exportX('materiales_picto',[...S.prods.values()].map(p=>({Tipo:(PTYPES.find(t=>t[0]===p.type)||[,''])[1],Categoría:p.cat,Ref:p.ref,Nombre:p.name,Marca:p.brand,Proveedor:S.sups.get(p.sup)?.name||'',
  'Ancho (bobina cm / plancha mm)':p.w,'Largo bobina (m)':p.type==='bob'?p.len:'','Alto plancha (mm)':p.type==='pla'?p.h:'','Espesor (mm)':p.esp,'Acabado/color':p.finish,Códigos:(p.codes||[]).map(codeLbl).join(', '),Observaciones:p.notes,Activo:p.active!==false?'Sí':'No'})));
 this.refresh()},
 refresh(){const el=$('#pres2');if(!el)return;const q=norm(UI.pq2);
  const list=[...S.prods.values()].filter(p=>(!q||[p.ref,p.name,p.brand,p.cat,p.notes,S.sups.get(p.sup)?.name,...(p.codes||[]).map(codeLbl)].some(v=>norm(v).includes(q)))&&(!UI.pt||p.type===UI.pt)&&(!UI.pc||p.cat===UI.pc)&&(!UI.ps||p.sup===UI.ps))
   .sort((a,b)=>norm(a.cat).localeCompare(norm(b.cat))||norm(a.name).localeCompare(norm(b.name)));
  $('#pstats2').innerHTML=`<span><b>${list.length}</b> materiales</span>`;
  el.innerHTML=list.length?`<table class="t"><thead><tr><th style="width:80px">Tipo</th><th>Categoría</th><th>Ref.</th><th>Nombre</th><th>Marca</th><th>Proveedor</th><th>Medidas</th><th>Acabado / color</th><th>Códigos PICTO</th><th>Estado</th></tr></thead><tbody>
  ${list.map(p=>`<tr class="clickrow" data-a="prod" data-prod="${esc(p._id)}"><td><span class="tag" style="background:${p.type==='bob'?'#1E88E5':p.type==='pla'?'#7351B5':'#78909C'}">${esc((PTYPES.find(t=>t[0]===p.type)||[,'Otro'])[1])}</span></td><td>${esc(p.cat)}</td><td class="b">${esc(p.ref)}</td><td>${esc(p.name)}</td><td>${esc(p.brand)}</td><td>${esc(S.sups.get(p.sup)?.name||'')}</td><td>${esc(prodSize(p))}</td><td>${esc(p.finish)}</td>
  <td>${(p.codes||[]).map(c=>`<span class="chip">${esc(codeLbl(c))}</span>`).join('')}</td><td>${p.active!==false?'Activo':'<span class="muted">Inactivo</span>'}</td></tr>`).join('')}</tbody></table>`
  :`<div class="empty">${S.prods.size?'Ningún material coincide.':'Todavía no hay materiales. Añade los vinilos, laminados y planchas que usáis, o impórtalos desde Excel.'}</div>`},
 click(act,a){if(act==='prod')openProd(a.dataset.prod)}};
async function newProd(pre={}){if(!needWrite())return;const ref=S.db.collection('products').doc();
 await enqueue('products/'+ref.id,()=>ref.set({type:'bob',cat:'Vinilo',ref:'',name:'Nuevo material',brand:'',sup:'',w:'',len:'',h:'',esp:'',size:'',finish:'',codes:[],notes:'',active:true,created:Date.now(),createdBy:S.me,...pre}));openProd(ref.id)}
function openProd(pid){modalOpen({size:'mid',html:()=>{const p=S.prods.get(pid);if(!p)return`<div class="mhead"><h2>Material no encontrado</h2><span class="grow"></span>${closeX}</div>`;
 const pi=(f,l,cls='',t='text',ph='')=>fld(l,`<input class="fi" data-qf="${f}" type="${t}" value="${esc(p[f]??'')}" placeholder="${ph}">`,cls);
 const sups=[...S.sups.values()].sort((a,b)=>norm(a.name).localeCompare(norm(b.name)));
 const sizes=p.type==='bob'?pi('w','Ancho de bobina (cm)','','number','137')+pi('len','Largo de bobina (m)','','number','50'):p.type==='pla'?pi('w','Ancho plancha (mm)','','number','3050')+pi('h','Alto plancha (mm)','','number','1500')+fld('Espesores disponibles (mm)',`<input class="fi" data-qf="esps" value="${esc(prodEsps(p).join(', '))}" placeholder="3, 4, 5">`):pi('size','Medidas / formato','s2','text','');
 return`<div class="mhead" data-prod="${esc(pid)}"><h2>${esc(p.name||'Material')}</h2><span class="muted">${esc(p.ref)}</span><span class="grow"></span><button class="btn" data-a="pdup2">${IC.copy}Duplicar</button><button class="btn" data-a="pdel2" style="color:var(--red)">${IC.trash}Eliminar</button>${closeX}</div>
 <div class="mbody ed" data-prod="${esc(pid)}"><div class="fgrid">
 ${fld('Tipo',`<div class="duo">${PTYPES.map(([k,l])=>`<label class="chk" style="margin-right:12px;height:34px"><input type="radio" name="ptype" data-qf="type" value="${k}" ${p.type===k?'checked':''}> ${l}</label>`).join('')}</div>`,'s2')}
 ${fld('Categoría',`<select class="fi" data-qf="cat"><option value="">— Elegir —</option>${pcats().map(c=>`<option value="${esc(c)}" ${p.cat===c?'selected':''}>${esc(c)}</option>`).join('')}</select>`)}
 ${fld('Estado',`<label class="chk" style="height:34px"><input type="checkbox" data-qf="active" ${p.active!==false?'checked':''}> Activo</label>`)}
 ${pi('name','Nombre','s2','text','Ej.: Vinilo polimérico blanco brillo')}${pi('ref','Referencia del fabricante / proveedor','','text','Ej.: 3651G-010')}${pi('brand','Marca','','text','Ej.: Oracal')}
 ${fld('Proveedor',`<select class="fi" data-qf="sup"><option value="">—</option>${sups.map(s=>`<option value="${esc(s._id)}" ${s._id===p.sup?'selected':''}>${esc(s.name)}</option>`).join('')}</select>`)}${pi('finish','Acabado / color','','text','Brillo, mate, blanco, transparente…')}
 ${sizes}
 ${fld('Códigos PICTO en los que se usa',`<div class="duo" style="flex-wrap:wrap;gap:6px">${(p.codes||[]).map(c=>`<span class="chip" style="font-size:13px">${esc(codeLbl(c))} <button class="ib" data-a="pcode-del" data-c="${esc(c)}" style="border:0;background:transparent;padding:0 0 0 4px;color:var(--mute)">×</button></span>`).join('')}
  <select class="fi" data-qf="addcode" style="max-width:260px"><option value="">+ Enlazar código…</option>${CATS.map(([k,l])=>`<optgroup label="${esc(l)}">${S.cat[k].filter(x=>!(p.codes||[]).includes(x.id)).map(x=>`<option value="${esc(x.id)}">${esc(codeTxt(x))}</option>`).join('')}</optgroup>`).join('')}</select></div>
  <div class="hint">Ej.: un vinilo de impresión se enlaza con V y VL; un laminado brillo con VL y B; una plancha de alupanel 3 mm con A3.${p.type==='pla'?' Si el código de soporte no tiene tamaño de placa propio, los cortes usarán las medidas de esta plancha.':''}</div>`,'s4')}
 ${fld('Observaciones',`<textarea class="fi" data-qf="notes">${esc(p.notes)}</textarea>`,'s4')}</div></div>`}})}
function prodField(pid,f,v){const p=S.prods.get(pid);if(!p||!needWrite())return;let patch;
 if(f==='addcode'){if(!v)return;patch={codes:[...new Set([...(p.codes||[]),v])]}}
 else if(f==='esps'){patch={esps:String(v).split(/[,;\s]+/).map(x=>x.trim().replace(',','.')).filter(Boolean)}}
 else{if(['w','len','h','esp'].includes(f))v=v===''?'':num(v);if((p[f]??'')===v)return;patch={[f]:v}}
 enqueue('products/'+pid,()=>S.db.doc('products/'+pid).update({...patch,upd:Date.now(),updBy:S.me}))}
document.addEventListener('click',async e=>{const a=e.target.closest('[data-a="pcode-del"],[data-a="pdel2"],[data-a="pdup2"],[data-a="kprod"]');if(!a)return;
 if(a.dataset.a==='kprod'){e.stopPropagation();return openProd(a.dataset.prod)}
 const pid=a.closest('[data-prod]')?.dataset.prod;const p=S.prods.get(pid);if(!p||!needWrite())return;
 if(a.dataset.a==='pcode-del')return enqueue('products/'+pid,()=>S.db.doc('products/'+pid).update({codes:(p.codes||[]).filter(c=>c!==a.dataset.c)}));
 if(a.dataset.a==='pdup2'){const{_id,created,upd,updBy,...rest}=p;return newProd({...clone(rest),name:p.name+' (copia)'})}
 if(!await ask(`¿Eliminar el material «${p.name}»?`,'Eliminar',true))return;await enqueue('products/'+pid,()=>S.db.doc('products/'+pid).delete());modalClose();toast('Material eliminado.')});
async function importProds(rows){let n=0;const supBy=new Map([...S.sups.values()].map(s=>[norm(s.name),s._id]));const codeBy=new Map();for(const k of['mat','lam','sop','aca'])for(const x of S.cat[k])codeBy.set(norm(x.ref),x.id);
 for(const r of rows){const name=String(pick(r,['nombre','material','descripcion','producto'])).trim();if(!name)continue;const tp=norm(pick(r,['tipo']));
  const type=tp.startsWith('bob')||tp.startsWith('rol')?'bob':tp.startsWith('pla')||tp.startsWith('pan')?'pla':(num(pick(r,['largo','largobobina','largom']))?'bob':num(pick(r,['alto','altomm']))?'pla':'otro');
  const codes=String(pick(r,['codigos','codigo','codigopicto'])).split(/[,;\s]+/).map(c=>codeBy.get(norm(c))).filter(Boolean);const ref=S.db.collection('products').doc();
  await enqueue('products/'+ref.id,()=>ref.set({type,cat:String(pick(r,['categoria','familia'])),ref:String(pick(r,['ref','referencia','codigoproveedor'])),name,brand:String(pick(r,['marca','fabricante'])),sup:supBy.get(norm(pick(r,['proveedor'])))||'',
   w:num(pick(r,['ancho','anchocm','anchomm','anchobobinacm','anchobobinacmplanchamm']))||'',len:num(pick(r,['largo','largobobina','largom','largobobinam']))||'',h:num(pick(r,['alto','altomm','altoplanchamm']))||'',esp:num(pick(r,['espesor','espesormm','grosor']))||'',size:'',finish:String(pick(r,['acabado','color','acabadocolor'])),codes,notes:String(pick(r,['observaciones','notas'])),active:true,created:Date.now(),createdBy:S.me}));
  if(++n%20===0)await sleep(300)}toast(`${n} materiales importados.`,'ok')}

/* ================= proveedores ================= */
V.proveedores={mount(){$('#view').innerHTML=`<div class="bar"><label class="srch">${I('<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>')}<input id="sq" placeholder="Buscar proveedor…" value="${esc(UI.sq)}"></label>
 <select id="ss"><option value="">Todas las especialidades</option>${SPECS.map(s=>`<option ${s===UI.sspec?'selected':''}>${s}</option>`).join('')}</select><span class="grow"></span>
 <button class="btn sm" id="simp">${IC.upl}Importar Excel/CSV</button><button class="btn sm" id="sexp">${IC.dl}Exportar</button><button class="btn p" id="snew">${IC.plus}Nuevo proveedor</button></div><div class="scrollv" id="sres"></div>`;
 $('#sq').oninput=e=>{UI.sq=e.target.value;this.refresh()};$('#ss').onchange=e=>{UI.sspec=e.target.value;this.refresh()};
 $('#snew').onclick=async()=>{if(!needWrite())return;const ref=S.db.collection('suppliers').doc();await enqueue('suppliers/'+ref.id,()=>ref.set({name:'Nuevo proveedor',ref:'',specs:[],contact:'',phone:'',email:'',web:'',notes:'',active:true,created:Date.now()}));openSup(ref.id)};
 $('#simp').onclick=()=>importFile(importSups);$('#sexp').onclick=()=>exportX('proveedores_picto',[...S.sups.values()].map(s=>({Nombre:s.name,Referencia:s.ref,Especialidad:(s.specs||[]).join(', '),Contacto:s.contact,Teléfono:s.phone,Email:s.email,Web:s.web,Observaciones:s.notes,Activo:s.active!==false?'Sí':'No'})));
 this.refresh()},
 refresh(){const el=$('#sres');if(!el)return;const q=norm(UI.sq);
  const list=[...S.sups.values()].filter(s=>(!q||[s.name,s.ref,s.contact,s.email,s.notes].some(v=>norm(v).includes(q)))&&(!UI.sspec||(s.specs||[]).includes(UI.sspec))).sort((a,b)=>norm(a.name).localeCompare(norm(b.name)));
  el.innerHTML=list.length?`<table class="t"><thead><tr><th>Nombre comercial</th><th>Ref.</th><th>Especialidad</th><th>Contacto</th><th>Teléfono</th><th>Email</th><th>Web</th><th>Estado</th></tr></thead><tbody>
  ${list.map(s=>`<tr class="clickrow" data-a="sup" data-sup="${esc(s._id)}"><td class="b">${esc(s.name)}</td><td>${esc(s.ref)}</td><td>${(s.specs||[]).map(x=>`<span class="chip">${esc(x)}</span>`).join('')}</td><td>${esc(s.contact)}</td><td>${esc(s.phone)}</td><td>${esc(s.email)}</td><td>${safeUrl(fixUrl(s.web))?`<a href="${esc(fixUrl(s.web))}" target="_blank" rel="noopener">${esc(s.web)}</a>`:''}</td><td>${s.active!==false?'Activo':'<span class="muted">Inactivo</span>'}</td></tr>`).join('')}</tbody></table>`
  :`<div class="empty">${S.sups.size?'Ningún proveedor coincide.':'No hay proveedores. Añádelos o impórtalos desde tu listado de Excel.'}</div>`},
 click(act,a){if(act==='sup')openSup(a.dataset.sup)}};
function openSup(sid){modalOpen({size:'mid',html:()=>{const s=S.sups.get(sid);if(!s)return`<div class="mhead"><h2>Proveedor no encontrado</h2><span class="grow"></span>${closeX}</div>`;
 const si=(f,l,cls='',t='text')=>fld(l,`<input class="fi" data-sf="${f}" type="${t}" value="${esc(s[f])}">`,cls);
 const used=allOrders().filter(o=>(o.lines||[]).some(l=>l.sup===sid)||(o.peds||[]).some(p=>p.sup===sid)).sort((a,b)=>b.num-a.num);
 return`<div class="mhead" data-sup="${esc(sid)}"><h2>${esc(s.name)}</h2><span class="grow"></span><button class="btn" data-a="supdel" style="color:var(--red)">${IC.trash}Eliminar</button>${closeX}</div>
 <div class="mbody ed" data-sup="${esc(sid)}"><div class="fgrid">${si('name','Nombre comercial','s2')}${si('ref','Referencia corta')}${fld('Estado',`<label class="chk" style="height:34px"><input type="checkbox" data-sf="active" ${s.active!==false?'checked':''}> Activo</label>`)}
 ${si('contact','Persona de contacto')}${si('phone','Teléfono','','tel')}${si('email','Email','','email')}${si('web','Web')}
 ${fld('Especialidad',`<div>${SPECS.map(x=>`<label class="chk" style="margin:3px 12px 3px 0"><input type="checkbox" data-sf="spec:${esc(x)}" ${(s.specs||[]).includes(x)?'checked':''}> ${esc(x)}</label>`).join('')}</div>`,'s4')}
 ${fld('Observaciones',`<textarea class="fi" data-sf="notes">${esc(s.notes)}</textarea>`,'s4')}</div>
 <h3 style="margin:18px 0 8px">Órdenes con este proveedor (${used.length})</h3>${used.length?`<table class="t"><tbody>${used.slice(0,100).map(o=>`<tr class="clickrow" data-id="${esc(o._id)}" data-a="open"><td class="b" style="width:80px">${esc(o.num)}</td><td>${esc(o.cli)}</td><td>${esc(o.work)}</td><td>${o.status==='history'?'Terminada':'Activa'}</td></tr>`).join('')}</tbody></table>`:'<p class="muted">Ninguna.</p>'}</div>`}})}
function supField(sid,f,v){const s=S.sups.get(sid);if(!s||!needWrite())return;let patch;
 if(f.startsWith('spec:')){const x=f.slice(5);const sp=new Set(s.specs||[]);v?sp.add(x):sp.delete(x);patch={specs:SPECS.filter(y=>sp.has(y))}}else{if((s[f]??'')===v)return;patch={[f]:v}}
 enqueue('suppliers/'+sid,()=>S.db.doc('suppliers/'+sid).update({...patch,upd:Date.now()}))}
document.addEventListener('click',async e=>{const a=e.target.closest('[data-a="supdel"]');if(!a)return;const sid=a.closest('[data-sup]').dataset.sup;const s=S.sups.get(sid);
 if(!s||!await ask(`¿Eliminar el proveedor «${s.name}»? Las órdenes conservan su nombre. Si solo quieres ocultarlo, márcalo como inactivo.`,'Eliminar',true))return;
 await enqueue('suppliers/'+sid,()=>S.db.doc('suppliers/'+sid).delete());modalClose();toast('Proveedor eliminado.')});

/* ================= pedidos externos (global) ================= */
UI.pt2=UI.pt2||'pend';
const pedRows=rec=>{const rows=[];const q=norm(UI.pq);for(const o of allOrders()){if(o.status==='trash')continue;(o.peds||[]).forEach((p,i)=>{if(p.hide)return;if(rec?p.st!=='rec':p.st==='rec')return;
  if(q&&![o.num,o.cli,o.work,p.supT,S.sups.get(p.sup)?.name,p.desc,p.ref].some(v=>norm(v).includes(q)))return;rows.push({o,p,i})})}return rows};
V.pedidos={mount(){const t=UI.pt2;const np=pedRows(false).length,nr=pedRows(true).length;
 $('#view').innerHTML=`<div class="tabs"><button data-a="pdtab" data-t="pend" class="${t==='pend'?'on':''}">Pendientes de recibir (${np})</button><button data-a="pdtab" data-t="rec" class="${t==='rec'?'on':''}">Recibidos (${nr})</button></div>
 <div class="bar"><label class="srch">${I('<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>')}<input id="pq" placeholder="Buscar orden, cliente, proveedor, material…" value="${esc(UI.pq)}"></label>
 <span class="muted small">${t==='pend'?'Aparecen solos al elegir «Proveedor externo» en un material de la orden (y al pedir placas cortadas). Al marcar «Recibido» se avisa por email según Ajustes › Avisos.':'Material ya recibido. Puedes quitarlo de esta lista (sigue constando en la ficha de la orden).'}</span>
 <span class="grow"></span><span class="stats" id="pstats"></span>${t==='rec'&&nr?`<button class="btn sm" data-a="pdhideall" style="color:var(--red)">${IC.trash}Borrar todos los recibidos</button>`:''}</div><div class="scrollv ed" id="pres"></div>`;
 $('#pq').oninput=e=>{UI.pq=e.target.value;this.refresh()};this.refresh()},
 refresh(){const el=$('#pres');if(!el)return;const rec=UI.pt2==='rec';const rows=pedRows(rec);
  rows.sort((a,b)=>rec?(b.p.dRec||'').localeCompare(a.p.dRec||''):(a.p.dOrd||'9999').localeCompare(b.p.dOrd||'9999')||a.o.num-b.o.num);
  $('#pstats').innerHTML=`<span><b>${rows.length}</b> ${rec?'recibidos':'pendientes'}</span>`;
  if(!rows.length){el.innerHTML=`<div class="empty">${rec?'No hay material recibido en la lista.':'No hay material pendiente de recibir. Elige un «Proveedor externo» en un material de la orden y aparecerá aquí.'}</div>`;return}
  el.innerHTML=`<table class="t" style="min-width:1100px"><thead><tr><th style="width:70px">Orden</th><th style="width:200px">Cliente / trabajo</th><th style="width:170px">Proveedor</th><th>Material</th><th style="width:100px">Medidas</th><th style="width:60px">Cant.</th><th style="width:130px">F. pedido</th>${rec?'<th style="width:130px">F. recepción</th><th style="width:230px"></th>':'<th style="width:130px">F. prevista</th><th style="width:200px"></th>'}</tr></thead><tbody>
  ${rows.map(({o,p,i})=>{const late=!rec&&p.dExp&&p.dExp<todayISO();return`<tr data-id="${esc(o._id)}" data-p="${i}"><td><button class="btn sm g" data-a="peds">${esc(o.num)}</button></td><td><b>${esc(o.cli)}</b><div class="small muted">${esc(o.work)}</div></td>
  <td>${rec?esc(p.supT||S.sups.get(p.sup)?.name||''):supSel('data-pf="sup"',p.sup,p.supT)}</td><td>${rec?esc(p.desc):`<input class="cell fi" data-pf="desc" value="${esc(p.desc)}" title="${esc(p.desc)}">`}</td><td>${esc(p.size||'')}</td><td>${rec?esc(p.qty):`<input class="cell fi" data-pf="qty" value="${esc(p.qty)}">`}</td>
  <td>${rec?fdate(p.dOrd):`<input type="date" class="cell fi" data-pf="dOrd" value="${esc(p.dOrd)}">`}</td>
  ${rec?`<td class="b">${fdate(p.dRec)}</td><td><span class="acts"><button class="btn sm" data-a="pdback">${IC.undo}A pendiente</button><button class="btn sm ghost" data-a="pdhide" style="color:var(--red)">${IC.trash}Borrar</button></span></td>`
  :`<td><input type="date" class="cell fi ${late?'over':''}" data-pf="dExp" value="${esc(p.dExp)}"></td><td><button class="btn sm g" data-a="pdrec">${IC.check}Recibido</button></td>`}</tr>`}).join('')}</tbody></table>`},
 async click(act,a){if(act==='pdtab'){UI.pt2=a.dataset.t;return this.mount()}
  if(act==='pdhideall'){const rows=pedRows(true);if(!rows.length||!needWrite())return;if(!await ask(`¿Quitar los ${rows.length} recibidos de esta lista? Seguirán constando en la ficha de cada orden.`,'Borrar todos',true))return;
   const by={};for(const r of rows)(by[r.o._id]=by[r.o._id]||new Set()).add(r.p.id);for(const[oid,ids]of Object.entries(by)){const o=getOrder(oid);if(!o)continue;await saveOrder(oid,{peds:clone(o.peds||[]).map(p=>ids.has(p.id)?{...p,hide:true}:p)},'Recibidos quitados de la lista')}this.mount();return}
  const id=a.closest('[data-id]')?.dataset.id,i=+a.closest('[data-p]')?.dataset.p;const o=getOrder(id);if(!o||!needWrite())return;const Pd=clone(o.peds||[]);const p=Pd[i];if(!p)return;
  if(act==='pdrec'){p.st='rec';p.dRec=todayISO();const patch={peds:Pd};if(p.batch){const C=clone(o.cuts||[]);let n=0;for(const c of C)if(c.batch===p.batch&&c.st==='ped'){c.st='ok';n++}if(n)patch.cuts=C}
   await saveOrder(id,patch,`Recibido de ${p.supT||'proveedor'}: ${p.desc}`);notify('ped_rec',id,{ped:p});toast(`Marcado como recibido (orden ${o.num}).`,'ok');return this.mount()}
  if(act==='pdback'){p.st='ped';p.dRec='';p.hide=false;await saveOrder(id,{peds:Pd},`Pedido vuelve a pendiente: ${p.desc}`);return this.mount()}
  if(act==='pdhide'){p.hide=true;await saveOrder(id,{peds:Pd},`Recibido quitado de la lista: ${p.desc}`);return this.mount()}}};

/* ================= instalaciones y entregas ================= */
function outsCal(){const ord=['ent','rec','env','ins'];return outs().slice().sort((a,b)=>{const ia=ord.indexOf(a.id),ib=ord.indexOf(b.id);return(ia<0?99:ia)-(ib<0?99:ib)})}
const evLbl=o=>esc(o.loc||outOf(o.out)?.name||'');
/* qué le falta a cada orden (para el listado): l = proceso pendiente, sub = explicación, falta = cosas que la frenan, c = color, done = ya no queda nada por entregar/instalar */
const OUTV={ent:['entregar','entregue'],rec:['recoger','recoja el cliente'],env:['enviar','envíe']};
function pendOf(o){const ph=phaseOf(o.phase),m=modeOf(o),n=norm(ph?.name),ins=/instal/.test(norm(outOf(o.out)?.name)),c=ph?.color||'#888';
 const verb=m?OUTV[m][0]:ins?'instalar':'terminar';
 if(o.disp?.st==='done'&&m){const D=DMODE[m].D,f=fdate(o.disp.date)||fd(o.disp.doneAt);return ph?.final?{l:D,sub:`${f?'El '+f+'. ':''}Falta pasarlo a facturar`,c:'#2E9E4F',done:true}:{l:D,sub:`Falta cambiar la fase a ${phases().find(p=>p.final)?.name||'terminado'}`,c:'#1E88E5',out:true}}
 if(ph?.final)return m?{l:'Pendiente de '+verb,sub:`Pulsa cuando se ${OUTV[m][1]}`,c,act:true}:{l:ins?'Instalado':'Terminado',sub:'Falta pasarlo a facturar',c:'#2E9E4F',done:true};
 const falta=[],d=dsOf(o.des),pc=(o.cuts||[]).filter(x=>x.st==='pend').length,pp=(o.peds||[]).filter(x=>x.st!=='rec').length;
 if(/pend|stand/.test(norm(d?.name)))falta.push(`diseño (${d.name.toLowerCase()})`);if(pp)falta.push(pp===1?'recibir 1 pedido externo':`recibir ${pp} pedidos externos`);if(pc)falta.push(pc===1?'cortar 1 placa':`cortar ${pc} placas`);
 const x={falta:falta.join(' · '),c};
 if(/impres/.test(n))return{...x,l:'Pendiente de imprimir',sub:`Después: taller y ${verb}`};
 if(/stand/.test(n))return{...x,l:'Parado (stand by)',sub:`Sin ${verb} hasta reanudarlo`};
 if(/taller/.test(n))return ins?{...x,l:'Pendiente de instalar',sub:`Al acabar, pon la fase ${phases().find(p=>p.final)?.name||'terminado'}`}:{...x,l:'Pendiente de taller',sub:`Después: ${verb}`};
 return{...x,l:ph?.name||'Sin fase',sub:`Después: ${verb}`}}
// plazo: cuánto falta para la fecha o cuántos días lleva de retraso (en las de varios días, desde el último)
function dueOf(o,p){if(p.done||p.out)return{t:'—',k:'no'};if(!o.due)return{t:'Sin fecha',k:'nd'};
 const t=todayISO(),df=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5),n=df(t,o.due),l=df(endOf(o),t),nd=daysOf(o);
 if(l>0)return{t:l===1?'1 día de retraso':`${l} días de retraso`,k:'late'};if(n<0||(n===0&&nd>1))return{t:`Hoy: día ${1-n} de ${nd}`,k:'hoy'};
 return n===0?{t:'Es hoy',k:'hoy'}:n===1?{t:'Es mañana',k:'soon'}:{t:`Faltan ${n} días`,k:n<=3?'soon':'ok'}}
const inkOn=c=>{const h=String(c).replace('#','');const[a,b,d]=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)||0);return a*.299+b*.587+d*.114>165?'#2b2300':'#fff'};
V.instalaciones={mount(){const st=UI.inst;if(!st.m)st.m=todayISO().slice(0,7);
 $('#view').innerHTML=`<div class="bar"><button class="btn sm ${st.mode==='list'?'p':''}" data-a="imode" data-m="list">${IC.list}Listado</button><button class="btn sm ${st.mode==='cal'?'p':''}" data-a="imode" data-m="cal">${IC.cal}Calendario</button>
 <select id="ityp"><option value="">Todos</option>${outsCal().map(x=>`<option value="${esc(x.id)}" ${st.t===x.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select>
 ${st.mode==='cal'?`<button class="btn sm" data-a="iprev">${IC.up.replace('M6 15l6-6 6 6','M15 6l-6 6 6 6')}</button><b id="imon" style="min-width:140px;text-align:center"></b><button class="btn sm" data-a="inext">${IC.down.replace('M6 9l6 6 6-6','M9 6l6 6-6 6')}</button><button class="btn sm" data-a="itoday">Hoy</button>`:''}
 <span class="grow"></span><span class="stats" id="istats"></span><button class="btn sm" id="iexp">${IC.dl}Exportar</button></div>${G2?`<div class="bar" style="gap:8px"><button class="btn sm" data-a="gcnow">${IC.cal}Sincronizar ahora</button><span class="small muted" id="gcst"></span></div>`:''}<div class="scrollv ed" id="ires"></div>`;if(G2)gcalStat();
 $('#ityp').onchange=e=>{st.t=e.target.value;this.refresh()};$('#iexp').onclick=()=>exportX('instalaciones_picto',(st.mode==='list'?this.rows().show.map(x=>x.o):this.list()).map(o=>({Nº:o.num,Cliente:o.cli,Trabajo:o.work,'Qué falta':[pendOf(o).l,pendOf(o).falta].filter(Boolean).join(' · '),Plazo:dueOf(o,pendOf(o)).t,Tipo:outOf(o.out)?.name,Localidad:o.loc,Dirección:o.addr,Fecha:fdate(o.due),Días:daysOf(o),Hora:o.inst?.hour||'',Operarios:o.inst?.ops||'',Bultos:o.inst?.bultos??'',Transportista:o.inst?.carrier||'',Notas:o.notes})));
 this.refresh()},
 list(){const t=UI.inst.t;return[...S.orders.values()].filter(o=>o.status==='active'&&outOf(o.out)&&(!t||o.out===t))},
 // listado: lo ya entregado, enviado, recogido o instalado no sale salvo que se pida
 rows(){const st=UI.inst;const all=this.list().map(o=>{const p=pendOf(o);return{o,p,d:dueOf(o,p)}}).sort((a,b)=>(a.p.done?1:0)-(b.p.done?1:0)||(a.o.due||'9999').localeCompare(b.o.due||'9999')||(a.o.inst?.hour||'').localeCompare(b.o.inst?.hour||'')||a.o.num-b.o.num);
  const todo=all.filter(x=>!x.p.done),fl=x=>st.q==='late'?x.d.k==='late':st.q==='nd'?x.d.k==='nd':x.p.l===st.q;if(st.q&&!todo.some(fl))st.q='';
  return{all,todo,show:(st.fin?all:todo).filter(x=>!st.q||fl(x))}},
 refresh(){const el=$('#ires');if(!el)return;const st=UI.inst;const list=this.list();
  $('#istats').innerHTML=`<span><b>${list.length}</b> trabajos</span><span class="r"><b>${list.filter(o=>!o.due).length}</b> sin fecha</span>`;
  if(st.mode==='list'){const{all,todo,show:l}=this.rows(),nf=all.length-todo.length;
   $('#istats').innerHTML=`<span><b>${todo.length}</b> ${todo.length===1?'trabajo pendiente':'trabajos pendientes'}</span>`;
   const g=new Map();for(const x of todo)g.set(x.p.l,{n:(g.get(x.p.l)?.n||0)+1,c:x.p.c});const cnt=k=>todo.filter(x=>x.d.k===k).length;
   const chip=(k,n,t,c)=>n?`<button class="ichip ${st.q===k?'on':''}" data-a="ifil" data-q="${esc(k)}" style="--c:${esc(c)}" title="Ver solo estas"><b style="color:${inkOn(c)}">${n}</b>${esc(t)}</button>`:'';
   el.innerHTML=(all.length?`<div class="ichips">${chip('late',cnt('late'),'Con retraso','#B71C1C')}${[...g].map(([k,v])=>chip(k,v.n,k,v.c)).join('')}${chip('nd',cnt('nd'),'Sin fecha','#607D8B')}${st.q?`<button class="btn sm ghost" data-a="ifil" data-q="">${IC.x}Ver todas</button>`:''}<span class="grow"></span>${nf?`<label class="chk"><input type="checkbox" data-a="ifin" ${st.fin?'checked':''}> Ver también lo ya entregado o instalado (${nf})</label>`:''}</div>`:'')+(l.length?`<table class="t inst" style="min-width:1640px"><thead><tr><th style="width:70px">Nº</th><th style="width:150px">Cliente</th><th style="width:210px">Trabajo</th><th style="width:235px">Qué falta</th><th style="width:140px">Plazo</th><th style="width:125px">Fecha</th><th style="width:55px">Días</th><th style="width:90px">Tipo</th><th style="width:120px">Localidad</th><th>Dirección</th><th style="width:90px">Hora</th><th>Notas</th><th style="width:120px">Operarios</th><th style="width:60px">Bultos</th><th style="width:110px">Transportista</th><th style="width:130px">Fase</th></tr></thead><tbody>
   ${l.map(({o,p,d})=>{const i=o.inst||{},ph=phaseOf(o.phase);const pb=`<b style="background:${esc(p.c)};color:${inkOn(p.c)}">${esc(p.l)}</b><small>${esc(p.sub)}</small>${p.falta?`<small class="ff">Falta: ${esc(p.falta)}</small>`:''}`;return`<tr data-id="${esc(o._id)}" class="${d.k==='late'?'late':''} ${p.done?'fin':''}"><td><button class="btn sm inum" data-a="open" title="Abrir ficha" style="background:${esc(p.c)};border-color:${esc(p.c)};color:${inkOn(p.c)}">${esc(o.num)}</button></td><td class="b">${esc(o.cli)} ${nentTag(o)}</td><td>${esc(o.work)}</td>
   <td>${p.act?`<button class="ipend" data-a="disp" title="${esc(DMODE[modeOf(o)].btn)}">${pb}</button>`:`<div class="ipend">${pb}</div>`}</td><td><span class="iplz ${d.k}">${esc(d.t)}</span></td><td><input type="date" class="cell fi ${d.k==='late'?'over':''}" data-f="due" value="${esc(o.due)}"></td><td><input type="number" min="1" max="365" class="cell fi" data-f="days" value="${daysOf(o)}" title="${daysOf(o)>1&&o.due?'Hasta el '+fdate(endOf(o)):'Duración en días'}"></td><td>${esc(outOf(o.out)?.name)}</td>
   <td><input class="cell fi" data-f="loc" list="dl-locs" value="${esc(o.loc)}"></td><td><span class="duo"><input class="cell fi" data-f="addr" value="${esc(o.addr)}" title="${esc(o.addr)}">${o.addr||o.loc?`<a class="pin on" target="_blank" rel="noopener" title="Google Maps" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([o.addr,o.loc,'Mallorca'].filter(Boolean).join(', '))}">${IC.pin}</a>`:''}</span></td>
   <td><input type="time" class="cell fi" data-f="inst.hour" value="${esc(i.hour)}"></td><td><input class="cell fi" data-f="notes" value="${esc(o.notes)}" title="${esc(o.notes)}"></td>
   <td><input class="cell fi" data-f="inst.ops" value="${esc(i.ops)}"></td><td><input class="cell fi" type="number" min="0" data-f="inst.bultos" value="${esc(i.bultos)}"></td><td><input class="cell fi" data-f="inst.carrier" value="${esc(i.carrier)}"></td>
   <td><select class="pill" data-f="phase" style="--c:${esc(ph?.color||'#999')}">${opts(phases(),o.phase)}</select></td></tr>`}).join('')}</tbody></table>`
   :`<div class="empty">No hay entregas, recogidas, envíos ni instalaciones pendientes.</div>`)}
  else{const[y,m]=st.m.split('-').map(Number);const first=new Date(y,m-1,1);const start=new Date(first);start.setDate(1-((first.getDay()+6)%7));
   $('#imon').textContent=first.toLocaleDateString('es-ES',{month:'long',year:'numeric'});
   const tdy=todayISO(),dts=[];for(let i=0;i<42;i++){const d=new Date(start);d.setDate(start.getDate()+i);d.setMinutes(d.getMinutes()-d.getTimezoneOffset());dts.push(d.toISOString().slice(0,10));if(i>=34&&d.getMonth()!==m-1&&i%7===6)break}
   const out=x=>+x.slice(5,7)!==m;let cells='';
   // semana a semana: cada orden ocupa una fila libre y las de varios días se dibujan como una barra seguida
   for(let w=0;w<dts.length;w+=7){const wk=dts.slice(w,w+7),rows=[];
    const ev=list.filter(o=>o.due&&o.due<=wk[6]&&endOf(o)>=wk[0]).map(o=>({o,a:Math.max(0,wk.indexOf(o.due)),b:endOf(o)>wk[6]?6:wk.indexOf(endOf(o))}))
     .sort((x,y)=>x.a-y.a||(y.b-y.a)-(x.b-x.a)||(x.o.inst?.hour||'').localeCompare(y.o.inst?.hour||''));
    for(const e of ev){let r=0;while(rows[r]?.slice(e.a,e.b+1).some(Boolean))r++;rows[r]=rows[r]||Array(7).fill(null);for(let i=e.a;i<=e.b;i++)rows[r][i]=e}
    cells+=wk.map((iso,i)=>{let last=rows.length-1;while(last>=0&&!rows[last][i])last--;
     return`<div class="d ${out(iso)?'out':''} ${iso===tdy?'tod':''}" data-day="${iso}"><div class="dn">${+iso.slice(8)}</div>${rows.slice(0,last+1).map(r=>{const e=r[i];if(!e||e.a!==i)return'<div class="ev gap" aria-hidden="true">&nbsp;</div>';const o=e.o,n=e.b-e.a+1,nd=daysOf(o);
      return`<button class="ev ${n>1?'multi':''} ${o.due<wk[0]?'cl':''} ${endOf(o)>wk[6]?'cr':''} ${n===1&&out(iso)?'dim':''}" draggable="true" data-id="${esc(o._id)}" data-a="open" style="--n:${n};background:${esc(phaseOf(o.phase)?.color||'#888')}" title="${esc(`${outOf(o.out)?.name||''} · ${o.num} · ${o.cli} · ${o.work}${o.loc?' · '+o.loc:''}${nd>1?' · '+spanTxt(o.due,nd):''}`)}">${o.inst?.hour?esc(o.inst.hour)+' ':''}<b>${esc(o.num)}</b> ${esc(o.cli)} · ${evLbl(o)}${nd>1?` · ${nd} días`:''}</button>`}).join('')}</div>`}).join('')}
   const nod=list.filter(o=>!o.due);
   el.innerHTML=`<div class="calg">${['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'].map(d=>`<div class="dh">${d}</div>`).join('')}${cells}</div>${nod.length?`<h3 style="margin:16px 0 6px">Sin fecha (${nod.length})</h3><div>${nod.map(o=>`<button class="ev" draggable="true" style="display:inline-block;width:auto;margin-right:6px;background:${esc(phaseOf(o.phase)?.color||'#888')}" data-id="${esc(o._id)}" data-a="open" title="${esc(`${outOf(o.out)?.name||''} · ${o.work}`)}"><b>${esc(o.num)}</b> ${esc(o.cli)} · ${evLbl(o)}</button>`).join('')}</div>`:''}`}},
 click(act,a){const st=UI.inst;if(act==='ifil'){st.q=st.q===a.dataset.q?'':a.dataset.q;return this.refresh()}if(act==='ifin'){st.fin=a.checked;return this.refresh()}
  if(act==='imode'){st.mode=a.dataset.m;LS.set('instMode',st.mode);this.mount()}
  if(act==='iprev'||act==='inext'){const[y,m]=st.m.split('-').map(Number);const d=new Date(y,m-1+(act==='inext'?1:-1),1);st.m=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');this.refresh()}
  if(act==='itoday'){st.m=todayISO().slice(0,7);this.refresh()}}};

// arrastrar una orden a otro día del calendario (también desde «Sin fecha»)
// en las barras de varios días cuenta el día por el que se coge: evGrab = días desde el primero
let evDrag=null,evGrab=0,evDrop='';const dayOff=()=>{evDrop='';$$('.calg .drop').forEach(x=>x.classList.remove('drop'))};
const dayAt=e=>document.elementsFromPoint(e.clientX,e.clientY).find(x=>x.matches('.calg [data-day]'))?.dataset.day||'';
document.addEventListener('dragstart',e=>{const b=e.target.closest?.('.ev[data-id]');evDrag=b?b.dataset.id:null;evGrab=0;if(b){const o=getOrder(evDrag),d=dayAt(e);if(o?.due&&d)evGrab=Math.min(daysOf(o)-1,Math.max(0,Math.round((Date.parse(d)-Date.parse(o.due))/864e5)));e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',b.textContent)}});
document.addEventListener('dragend',()=>{evDrag=null;dayOff()});
document.addEventListener('dragover',e=>{if(!evDrag)return;const d=dayAt(e);if(!d){dayOff();return}e.preventDefault();if(d===evDrop)return;dayOff();evDrop=d;const a=dayAdd(d,-evGrab),z=dayAdd(a,daysOf(getOrder(evDrag))-1);$$('.calg [data-day]').forEach(x=>x.classList.toggle('drop',x.dataset.day>=a&&x.dataset.day<=z))});
document.addEventListener('drop',e=>{const id=evDrag;if(!id)return;const d=dayAt(e);evDrag=null;dayOff();if(!d)return;e.preventDefault();const o=getOrder(id),day=dayAdd(d,-evGrab);if(!o||o.due===day||!needWrite())return;
 saveOrder(id,{due:day},`Fecha salida: ${fdate(o.due)||'(vacía)'} → ${fdate(day)}`);toast(`Orden ${o.num} pasada al ${spanTxt(day,daysOf(o))}.`,'ok')});

/* ================= revisión de facturas =================
   Al marcar «Facturada» la orden queda con rev.st='pend'. Quien revisa pulsa «Revisadas»: sale el email a administración y pasa a rev.st='ok'. */
let revLink=[],revLinkOn=false,revSel=null,revShown=new Set(),revClosed=0,revBusy=false;
function revUsers(){return Array.isArray(S.set.revUsers)?S.set.revUsers:['paup81@gmail.com']}
function revMine(){return !!window.PICTO_FB&&!!S.me&&revUsers().map(x=>x.toLowerCase()).includes(String(S.me).toLowerCase())}
const revList=()=>[...(S.rev?.values()||[])].sort((a,b)=>(a.rev?.t||0)-(b.rev?.t||0)||a.num-b.num);
// sale al entrar; si la web sigue abierta y se facturan más, vuelve a salir como mucho cada media hora
const revDue=()=>revMine()&&S.revOK&&revList().some(o=>!revShown.has(o._id))&&Date.now()-revClosed>18e5;
function revTick(){if(!S.ready||!S.revOK||document.hidden||revSel||$('#gremind')||$('#fbgate')||!$('#dlg').hidden||M.cur||isEditing())return;
 if(revLinkOn){revLinkOn=false;const ids=revLink.filter(i=>S.rev.has(i));if(!revMine())return toast(`Las facturas las revisa ${revUsers().join(', ')}. Has entrado con ${S.me}.`,'err');
  if(!S.rev.size||(revLink.length&&!ids.length))return toast('Esas facturas ya están revisadas.','ok');mornHide();return revShow(revLink.length?ids:null)}
 if(revDue()&&!$('#morn'))revShow()}
if(window.PICTO_FB)setInterval(revTick,1000);
function revShow(ids){const l=revList();revSel=new Set(ids||l.map(o=>o._id));l.forEach(o=>revShown.add(o._id));const w=document.createElement('div');w.id='revw';document.body.appendChild(w);revDraw();$('[data-rv=ok]',w)?.focus({preventScroll:true})}
function revHide(){revSel=null;revClosed=Date.now();$('#revw')?.remove()}
function revDraw(){const w=$('#revw');if(!w||!revSel)return;const l=revList();if(!l.length)return revHide();for(const i of[...revSel])if(!S.rev.has(i))revSel.delete(i);const n=revSel.size,top=$('.mobody',w)?.scrollTop||0;
 w.innerHTML=`<div class="mobox one" role="dialog" aria-modal="true" aria-label="Facturas pendientes de revisar"><header><div><h2>Facturas pendientes de revisar</h2><p>${l.length===1?'1 trabajo facturado espera':l.length+' trabajos facturados esperan'} tu revisión para enviar la factura</p></div><button data-rv="close" aria-label="Cerrar">${IC.x}</button></header>
 <div class="mobody"><div><label class="rvall"><input type="checkbox" data-rv="all" ${n===l.length?'checked':''}> Seleccionar todas <span>${n} de ${l.length}</span></label>
 <div class="moday" style="margin-top:8px">${l.map(o=>`<div class="rvr"><input type="checkbox" data-rv="one" data-i="${esc(o._id)}" ${revSel.has(o._id)?'checked':''} aria-label="Orden ${esc(o.num)}"><button class="mor" data-a="open" data-id="${esc(o._id)}" title="Abrir ficha"><b class="mon">${esc(o.num)}</b><span class="mot"><b>${esc(o.cli||'Sin cliente')}</b><span>${esc(o.work||'')}</span><small>Facturada el ${fd(o.billAt||o.rev?.t)} por ${esc(nm(o.rev?.by||o.billBy))}</small></span></button></div>`).join('')}</div></div></div>
 <footer><span>Al pulsar «Revisadas» se avisa por email a ${esc((notifCfg('revok').to||[]).join(', ')||'administración')}.</span><button class="btn" data-rv="close">Más tarde</button><button class="btn p" data-rv="ok" ${n&&!revBusy?'':'disabled'}>${IC.check}${revBusy?'Enviando…':n===1?'Revisada (1)':`Revisadas (${n})`}</button></footer></div>`;
 const all=$('[data-rv=all]',w);all.indeterminate=n>0&&n<l.length;$('.mobody',w).scrollTop=top;resolveNames(l.map(o=>o.rev?.by||o.billBy))}
async function revDone(){if(revBusy||!revSel?.size||!needWrite())return;const l=revList().filter(o=>revSel.has(o._id)).map(clone);if(!l.length)return;revBusy=true;revDraw();
 try{const c=notifCfg('revok');if(c.on&&(c.to||[]).length){if(!await sendRevMail('revok',l))return}
  else toast('El aviso «Facturas revisadas» está desactivado en Ajustes: se marcan sin enviar email.');
  for(const o of l)await saveOrder(o._id,{rev:{st:'ok',ok:Date.now(),okBy:S.me||''}},'Factura revisada · se puede enviar')}
 finally{revBusy=false;revDraw()}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-rv]');if(!b)return;const k=b.dataset.rv;
 if(k==='show'){document.body.classList.remove('mside');if(!revSel&&S.rev?.size)revShow()}if(k==='close')revHide();if(k==='ok')revDone();
 if(k==='all'&&revSel){revSel=new Set(b.checked?revList().map(o=>o._id):[]);revDraw()}if(k==='one'&&revSel){revSel[b.checked?'add':'delete'](b.dataset.i);revDraw()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&revSel&&!M.cur&&$('#dlg').hidden)revHide()});
// un solo email con la lista de órdenes: 'rev' (a revisar, con botón) o 'revok' (revisadas, a administración)
async function sendRevMail(ev,list,test){const def=NEV.find(x=>x[0]===ev),to=(notifCfg(ev).to||[]).filter(Boolean),pend=ev==='rev';if(!to.length){toast(`Añade algún correo para «${def[1]}».`,'err');return false}if(!S.mcp){toast('Gmail no está disponible en esta vista.','err');return false}
 if(window.PICTO_GOK&&!window.PICTO_GOK()&&window.PICTO_GASK){try{await window.PICTO_GASK()}catch{}}
 const nums=list.map(o=>o.num).join(', '),n1=list.length===1,url=pend?`${APP_URL}#revisar${test||list.length>60?'':'-'+list.map(o=>o._id).join(',')}`:APP_URL;
 const head=pend?(n1?'Trabajo facturado, pendiente de revisar':`${list.length} trabajos facturados, pendientes de revisar`):(n1?'Factura revisada: ya se puede enviar':`${list.length} facturas revisadas: ya se pueden enviar`);
 const subject=`${test?'[Prueba] ':''}[PICTO] ${pend?'Pendiente de revisar':'Revisado, se puede enviar la factura'} · ${n1?[nums,list[0].cli,list[0].work].filter(Boolean).join(' - '):'órdenes '+(nums.length>90?nums.slice(0,90)+'…':nums)}`.replace(/\s+/g,' ');
 const td='style="padding:8px 10px;border-bottom:1px solid #e4e2ea;vertical-align:top;text-align:left"';
 const html=`<div style="font-family:Arial,sans-serif;font-size:14px;color:#1d1b24;max-width:640px"><div style="background:${pend?'#7351B5':'#2E9E4F'};color:#fff;padding:12px 16px;border-radius:8px 8px 0 0"><b style="font-size:17px">PICTO · ${esc(head)}</b></div>
 <table style="border-collapse:collapse;width:100%;border:1px solid #e4e2ea"><tr><th ${td}>Orden</th><th ${td}>Cliente</th><th ${td}>Trabajo</th></tr>${list.map(o=>`<tr><td ${td}><b>${esc(o.num)}</b></td><td ${td}>${esc([o.cli,o.csub].filter(Boolean).join(' · '))}</td><td ${td}>${esc(o.work||'')}</td></tr>`).join('')}</table>
 <p>${pend?'Facturado por':'Revisado por'} ${esc(nm(S.me))}.</p><p><a href="${esc(url)}" style="display:inline-block;background:#4CAF50;color:#fff;padding:12px 22px;border-radius:6px;text-decoration:none;font-weight:bold;font-size:16px">${pend?'Revisadas':'Abrir PICTO Órdenes'}</a></p>${pend?'<p style="color:#666;font-size:13px">Se abre el gestor con estos trabajos ya seleccionados. Pulsa allí «Revisadas» y se avisará a administración.</p>':''}</div>`;
 const body=`${head}\n\n${list.map(o=>`- ${[o.num,o.cli,o.work].filter(Boolean).join(' - ')}`).join('\n')}\n\n${pend?'Facturado por':'Revisado por'} ${nm(S.me)}.\n\n${pend?'Marcar como revisadas':'Abrir PICTO Órdenes'}: ${url}`;
 try{await S.mcp.callTool(GM,'send_message',{to,subject,htmlBody:html,body});toast(`Aviso «${def[1]}» enviado a ${to.join(', ')}.`,'ok');return true}catch(e){console.warn(e);toast(`No se pudo enviar el aviso «${def[1]}»: ${mcpMsg(e,GM)}`,'err');return false}}

/* ================= aviso de la mañana ================= */
const MORN=[['week','Órdenes de esta semana','Entregas, recogidas, envíos e instalaciones de hoy, mañana y el resto de la semana',1],['late','Órdenes atrasadas','Con la fecha de salida ya pasada y sin entregar',1],['urg','Órdenes urgentes','Marcadas como URG y sin terminar',1],
 ['bill','Pendientes de facturar','Órdenes terminadas que faltan por facturar',1],['cuts','Placas pendientes de cortar','Placas por cortar o pedir, y las que están en taller',1],['peds','Material externo sin recibir','Pedidos a proveedores que no han llegado',1],
 ['disp','Terminadas sin entregar','Listas, pero sin marcar como entregadas, enviadas o recogidas',1],['des','Diseños pendientes','Órdenes con el diseño en «Pendiente»',0],['nodate','Órdenes sin fecha','Órdenes activas sin fecha de salida',0]];
const mornDef=()=>Object.fromEntries(MORN.map(m=>[m[0],!!m[3]]));
const mornCfg=()=>S.set.morning||{on:true,from:'05:00',to:'14:00',users:['paup81@gmail.com','estudio@picto.es'].map(e=>({e,a:mornDef()}))};
const mornMine=()=>window.PICTO_FB&&S.me?mornCfg().users.find(u=>u.e===String(S.me).toLowerCase()):null;
let mornA=null;
const mornKey=()=>'morn.'+S.me;
const isoAdd=dayAdd;
// una vez al día por usuario y dispositivo, dentro del horario; también si la web se quedó abierta de ayer
function mornTick(){if(mornA||!S.ready||!S.ordOK||document.hidden)return;const c=mornCfg(),u=mornMine();if(!c.on||!u||LS.get(mornKey(),'')===todayISO())return;
 const h=new Date().toTimeString().slice(0,5);if(h<(c.from||'00:00')||h>=(c.to||'23:59'))return;
 if(M.cur||!$('#dlg').hidden||$('#gremind')||$('#fbgate')||$('#revw')||isEditing()||(window.PICTO_FB&&!S.revOK&&performance.now()<20000)||revDue())return;
 const d=mornData(u.a);if(!u.a.week&&!d.tiles.length){LS.set(mornKey(),todayISO());return}mornShow(u.a)}
if(window.PICTO_FB)setInterval(mornTick,3000);
function mornData(a){const t=todayISO(),dow=(new Date(t+'T12:00:00').getDay()+6)%7,end=isoAdd(t,6-dow);
 const act=[...S.orders.values()].filter(o=>o.status==='active');const fin=o=>!!phaseOf(o.phase)?.final;
 const todo=act.filter(o=>o.disp?.st!=='done'&&!(fin(o)&&!modeOf(o)));
 const days=[];for(let d=t;d<=end;d=isoAdd(d,1))days.push({d,l:todo.filter(o=>o.due&&o.due<=d&&endOf(o)>=d).sort((x,y)=>(y.urg?1:0)-(x.urg?1:0)||(x.inst?.hour||'99').localeCompare(y.inst?.hour||'99')||x.num-y.num)});
 const tiles=[];const add=(k,n,one,many,sub,go,c,l)=>{if(a[k]&&n)tiles.push({k,n,t:n===1?one:many,sub,go,c,l})};
 const late=todo.filter(o=>o.due&&endOf(o)<t).sort((x,y)=>x.due.localeCompare(y.due));add('late',late.length,'orden atrasada','órdenes atrasadas','','','#E53935',late);
 const urg=todo.filter(o=>o.urg&&!fin(o));add('urg',urg.length,'orden urgente','órdenes urgentes','','','#E53935',urg);
 add('bill',[...S.orders.values()].filter(o=>o.status==='bill').length,'orden pendiente de facturar','órdenes pendientes de facturar','','facturar','#7351B5');
 const q=l=>l.reduce((n,x)=>n+Math.max(1,Math.round(num(x.c.qty))||1),0);const cp=q(allCuts(['pend'])),ct=q(allCuts(['taller']));
 add('cuts',cp+ct,'placa pendiente de cortar','placas pendientes de cortar',[cp&&`${cp} por cortar o pedir`,ct&&`${ct} en taller`].filter(Boolean).join(' · '),'corte','#FB8C00');
 const pd=act.flatMap(o=>(o.peds||[]).filter(p=>p.st!=='rec')),pl=pd.filter(p=>p.dExp&&p.dExp<t).length;add('peds',pd.length,'pedido externo sin recibir','pedidos externos sin recibir',pl?`${pl} con la fecha prevista pasada`:'','pedidos','#1E88E5');
 const dp=act.filter(dispPending);add('disp',dp.length,'orden terminada sin entregar','órdenes terminadas sin entregar','','','#2E9E4F',dp);
 const ds=todo.filter(o=>o.des==='pen');add('des',ds.length,'diseño pendiente','diseños pendientes','','','#F5A623',ds);
 const nd=todo.filter(o=>!o.due);add('nodate',nd.length,'orden sin fecha','órdenes sin fecha','','','#607D8B',nd);
 return{t,days,tiles}}
const mornLong=d=>new Date(d+'T12:00:00').toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'});
function mornRow(o,date,day){const nd=daysOf(o);const ph=phaseOf(o.phase);const sub=[outOf(o.out)?.name,o.loc,o.inst?.hour,nd>1&&(day?`día ${Math.round((Date.parse(day)-Date.parse(o.due))/864e5)+1} de ${nd}`:`${nd} días`)].filter(Boolean).join(' · ');
 return`<button class="mor" data-a="open" data-id="${esc(o._id)}"><b class="mon">${esc(o.num)}</b><span class="mot"><b>${esc(o.cli||'Sin cliente')}</b>${o.urg?'<i class="mou">URG</i>':''}<span>${esc(o.work||'')}</span><small>${date&&o.due?`<em>${fdate(o.due)}</em> · `:''}${esc(sub)}</small></span><span class="moph" style="background:${esc(ph?.color||'#888')}">${esc(ph?.name||'')}</span></button>`}
function mornDraw(){const w=$('#morn');if(!w||!mornA)return;const{t,days,tiles}=mornData(mornA);const top=$('.mobody',w)?.scrollTop||0;const open=new Set($$('details[open]',w).map(x=>x.dataset.k));
 const nom=String(S.meP?.name||'').split(/[\s@]/)[0];const[hoy,man,...rest]=days;const cnt=n=>n===1?'1 trabajo':n+' trabajos';const rs=rest.filter(x=>x.l.length);
 const h=new Date().getHours();const wk=mornA.week?`<section class="mow"><div class="mohoy"><h3>HOY<span>${esc(mornLong(t))}</span><em>${cnt(hoy.l.length)}</em></h3>${hoy.l.length?hoy.l.map(o=>mornRow(o,false,t)).join(''):'<p>Hoy no hay ninguna salida prevista.</p>'}</div>
  ${man?`<div class="moday"><h3>MAÑANA<span>${esc(mornLong(man.d))}</span><em>${cnt(man.l.length)}</em></h3>${man.l.length?man.l.map(o=>mornRow(o,false,man.d)).join(''):'<p>Nada previsto.</p>'}</div>`:''}
  ${rest.length?`<h4>Resto de la semana</h4>${rs.length?rs.map(x=>`<div class="moday"><h3>${esc(mornLong(x.d))}<em>${cnt(x.l.length)}</em></h3>${x.l.map(o=>mornRow(o,false,x.d)).join('')}</div>`).join(''):'<p>No hay nada más previsto esta semana.</p>'}`:''}</section>`:'';
 const tl=tiles.length?`<section class="mot2"><h4>Pendiente</h4>${tiles.map(x=>{const b=`<b>${x.n}</b><span>${esc(x.t)}${x.sub?`<small>${esc(x.sub)}</small>`:''}</span>`;return x.l?`<details data-k="${x.k}" ${open.has(x.k)?'open':''} style="--c:${x.c}"><summary class="motile">${b}<i>${IC.down}</i></summary>${x.l.map(o=>mornRow(o,true)).join('')}</details>`:`<button class="motile" data-mo="go" data-go="${x.go}" style="--c:${x.c}">${b}<i>${IC.ext}</i></button>`}).join('')}</section>`:'';
 w.innerHTML=`<div class="mobox ${wk&&tl?'':'one'}" role="dialog" aria-modal="true" aria-label="Resumen del día"><header><div><h2>${h<14?'Buenos días':h<21?'Buenas tardes':'Buenas noches'}${nom?', '+esc(nom):''}</h2><p>${esc(mornLong(t))}</p></div><button data-mo="close" aria-label="Cerrar">${IC.x}</button></header><div class="mobody">${wk}${tl}${!wk&&!tl?'<p>No hay nada pendiente.</p>':''}</div><footer><span>Pulsa una orden para abrir su ficha.</span><button class="btn p" data-mo="close">${IC.check}Entendido</button></footer></div>`;$('.mobody',w).scrollTop=top}
function mornShow(a){mornA=a;let w=$('#morn');if(!w){w=document.createElement('div');w.id='morn';document.body.appendChild(w)}mornDraw();$('footer .btn',w).focus({preventScroll:true})}
function mornHide(){mornA=null;$('#morn')?.remove()}
function mornClose(){if(!mornA)return;mornA=null;$('#morn')?.remove();if(mornMine())LS.set(mornKey(),todayISO())}
document.addEventListener('click',e=>{const b=e.target.closest('[data-mo]');if(!b)return;const m=b.dataset.mo;
 if(m==='show'){document.body.classList.remove('mside');mornShow(mornMine()?.a||mornDef())}
 if(m==='close')mornClose();if(m==='go'){mornClose();location.hash='#'+b.dataset.go}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mornA&&!M.cur&&$('#dlg').hidden)mornClose()});
let mornU=null;// cuentas que han entrado alguna vez: correo → nombre
async function mornLoadU(){if(mornU)return;mornU={};try{const q=await S.db.collection('users').get();for(const d of q.docs)mornU[d.id.toLowerCase()]=d.data().name||'';V.ajustes.refresh()}catch(e){console.warn(e);mornU=null}}
function mornCard(){const c=mornCfg();if(!mornU&&S.db)mornLoadU();const names=mornU||{},loaded=Object.keys(names).length>0;const A=window.PICTO_ACCESS,acc=A.get();const ok=new Set([A.admin,...(acc.emails||[]),...(acc.admins||[])].map(x=>String(x).toLowerCase()));const miss=c.users.filter(u=>!ok.has(u.e)),never=loaded?c.users.filter(u=>ok.has(u.e)&&!(u.e in names)):[];const free=[...ok].filter(x=>x&&!c.users.some(u=>u.e===x)).sort();
 return`<div class="card"><h3>Aviso de la mañana</h3><label class="chk"><input type="checkbox" data-s="morn.on" ${c.on?'checked':''}> Mostrar el resumen del día al abrir la web por la mañana</label>
 <p class="hint">Sale una vez al día a cada persona en cada ordenador o móvil, la primera vez que abre la web dentro de este horario. Solo enseña la semana en curso, hasta el domingo. El botón «Resumen del día» del menú lo tienen todos los usuarios.</p>
 <div class="fgrid" style="max-width:420px;grid-template-columns:1fr 1fr">${fld('Desde las',`<input class="fi" type="time" data-s="morn.from" value="${esc(c.from)}">`)}${fld('Hasta las',`<input class="fi" type="time" data-s="morn.to" value="${esc(c.to)}">`)}</div>
 <p style="margin:12px 0 6px"><b>Qué avisos y a quién</b></p><div style="overflow:auto"><table class="t" style="width:auto;min-width:${320+c.users.length*170}px"><thead><tr><th style="width:320px">Aviso</th>${c.users.map((u,i)=>`<th style="width:170px;text-align:center;white-space:normal;overflow-wrap:anywhere">${names[u.e]&&names[u.e]!==u.e?esc(names[u.e])+'<br>':''}${esc(u.e)} <button class="btn sm ghost" data-a="morndel" data-i="${i}" title="Quitar a esta persona" style="color:#fff;background:none;border:0;padding:0 3px">${IC.x}</button></th>`).join('')}</tr></thead><tbody>
 ${MORN.map(([k,l,d])=>`<tr><td><b>${esc(l)}</b><div class="muted small">${esc(d)}</div></td>${c.users.map((u,i)=>`<td class="c"><input type="checkbox" aria-label="${esc(l+' para '+u.e)}" data-s="morn.u.${i}.${k}" ${u.a[k]?'checked':''} style="width:18px;height:18px;accent-color:var(--p)"></td>`).join('')}</tr>`).join('')}</tbody></table></div>
 ${miss.length?`<p style="color:var(--red)"><b>Ojo:</b> ${miss.map(u=>esc(u.e)).join(', ')} no está en «Usuarios autorizados», así que no puede entrar ni ver el aviso. Tiene que ser el mismo correo con el que esa persona entra en la web.</p>`:''}
 ${never.length?`<p style="color:var(--red)"><b>Ojo:</b> con ${never.map(u=>esc(u.e)).join(', ')} no ha entrado nadie todavía. Comprueba con qué correo entra esa persona y elígelo en la lista.</p>`:''}
 <div class="addrow"><select class="fi" id="mornNew" style="max-width:420px"><option value="">Elige una persona…</option>${free.map(x=>`<option value="${esc(x)}">${esc(names[x]&&names[x]!==x?`${names[x]} · ${x}`:x)}${loaded&&!(x in names)?' (no ha entrado nunca)':''}</option>`).join('')}</select><button class="btn" data-a="mornadd">${IC.plus}Añadir persona</button><button class="btn p" data-a="mornsee">Ver cómo queda</button></div></div>`}

/* ================= optimización de corte ================= */
function pack(W,H,pieces,kerf,margin,rot){const BW=W-2*margin+kerf,BH=H-2*margin+kerf;const items=[],bad=[];
 for(const p of pieces){const w=num(p.w),h=num(p.h),q=Math.max(0,Math.round(num(p.q)));if(!w||!h)continue;for(let i=0;i<q;i++)items.push({w,h,l:p.l||'',n:p.n||''})}
 items.sort((a,b)=>Math.max(b.w,b.h)-Math.max(a.w,a.h)||b.w*b.h-a.w*a.h);const sheets=[];
 const fits=(f,w,h)=>w<=f.w&&h<=f.h;
 function find(sh,w,h){let best=null;for(const f of sh.free){for(const[rw,rh,r]of rot?[[w,h,false],[h,w,true]]:[[w,h,false]]){if(fits(f,rw+kerf,rh+kerf)){const sc=Math.min(f.w-rw-kerf,f.h-rh-kerf),sc2=Math.max(f.w-rw-kerf,f.h-rh-kerf);if(!best||sc<best.sc||(sc===best.sc&&sc2<best.sc2))best={x:f.x,y:f.y,w:rw,h:rh,r,sc,sc2}}}}return best}
 function place(sh,r){const R={x:r.x,y:r.y,w:r.w+kerf,h:r.h+kerf};const nf=[];
  for(const f of sh.free){if(R.x>=f.x+f.w||R.x+R.w<=f.x||R.y>=f.y+f.h||R.y+R.h<=f.y){nf.push(f);continue}
   if(R.x>f.x)nf.push({x:f.x,y:f.y,w:R.x-f.x,h:f.h});if(R.x+R.w<f.x+f.w)nf.push({x:R.x+R.w,y:f.y,w:f.x+f.w-R.x-R.w,h:f.h});
   if(R.y>f.y)nf.push({x:f.x,y:f.y,w:f.w,h:R.y-f.y});if(R.y+R.h<f.y+f.h)nf.push({x:f.x,y:R.y+R.h,w:f.w,h:f.y+f.h-R.y-R.h})}
  sh.free=nf.filter((a,i)=>!nf.some((b,j)=>j!==i&&a.x>=b.x&&a.y>=b.y&&a.x+a.w<=b.x+b.w&&a.y+a.h<=b.y+b.h&&(j<i||a.x!==b.x||a.y!==b.y||a.w!==b.w||a.h!==b.h)))}
 for(const it of items){const can=(it.w+kerf<=BW&&it.h+kerf<=BH)||(rot&&it.h+kerf<=BW&&it.w+kerf<=BH);if(!can){bad.push(it);continue}
  let done=false;for(const sh of sheets){const p=find(sh,it.w,it.h);if(p){place(sh,p);sh.parts.push({...p,l:it.l,n:it.n});done=true;break}}
  if(!done){const sh={free:[{x:0,y:0,w:BW,h:BH}],parts:[]};const p=find(sh,it.w,it.h);place(sh,p);sh.parts.push({...p,l:it.l,n:it.n});sheets.push(sh)}}
 return{sheets,bad,items:items.length}}
const CL={mount(){const c=UI.cut||(UI.cut={W:3050,H:1500,k:4,m:10,rot:true,P:[]});if(!c.P)c.P=[];
 $('#cbody').innerHTML=`<div><div class="vh"><h1 class="vt">Cálculo libre</h1><span class="muted">Cálculo orientativo: revisa siempre la distribución antes de cortar.</span></div>
 <div class="cutg"><div class="card"><h3>Placa (mm)</h3><div class="fgrid" style="grid-template-columns:repeat(2,minmax(0,1fr))">
 ${fld('Ancho',`<input class="fi" id="cW" type="number" value="${c.W}">`)}${fld('Alto',`<input class="fi" id="cH" type="number" value="${c.H}">`)}${fld('Separación entre cortes',`<input class="fi" id="cK" type="number" step="0.5" value="${c.k}">`)}${fld('Margen perimetral',`<input class="fi" id="cM" type="number" value="${c.m}">`)}</div>
 <div class="addrow" style="flex-wrap:wrap">${S.cat.sop.filter(x=>x.active!==false).flatMap(x=>platesOf(x.id).map(([w,h])=>`<button class="btn sm" data-a="cpre" data-w="${w}" data-h="${h}" title="${esc(x.name)}"><b>${esc(x.ref)}</b>&nbsp;${w}×${h}</button>`)).join('')||[[3050,1500],[3050,2050]].map(([w,h])=>`<button class="btn sm" data-a="cpre" data-w="${w}" data-h="${h}">${w}×${h}</button>`).join('')}</div>
 <label class="chk"><input type="checkbox" id="cR" ${c.rot?'checked':''}> Permitir girar piezas</label>
 <h3 style="margin-top:16px">Piezas (mm)</h3><table class="t" id="cP"><thead><tr><th>Ancho</th><th>Alto</th><th>Cant.</th><th>Etiqueta</th><th></th></tr></thead><tbody>${c.P.map((p,i)=>`<tr data-ci="${i}"><td><input class="cell fi" data-c="w" type="number" value="${esc(p.w)}"></td><td><input class="cell fi" data-c="h" type="number" value="${esc(p.h)}"></td><td><input class="cell fi" data-c="q" type="number" value="${esc(p.q)}" style="width:60px"></td><td><input class="cell fi" data-c="l" value="${esc(p.l)}"></td><td><button class="btn sm ghost" data-a="cdelp">${IC.x}</button></td></tr>`).join('')}</tbody></table>
 <div class="addrow"><button class="btn sm" data-a="caddp">${IC.plus}Añadir pieza</button><button class="btn sm ghost" data-a="cclr">Vaciar</button></div>
 <div class="addrow"><input class="fi" id="cOrd" placeholder="Nº de orden" style="max-width:120px"><button class="btn sm" data-a="cload">Cargar piezas de la orden</button></div>
 <p class="hint">Carga las líneas de una orden (convierte sus medidas de cm a mm).</p></div>
 <div id="cOut"></div></div></div>`;
 $('#view').oninput=e=>{if(!e.target.closest('.cutg'))return;this.read();this.refresh()};this.refresh()},
 read(){const c=UI.cut;c.W=num($('#cW').value);c.H=num($('#cH').value);c.k=num($('#cK').value);c.m=num($('#cM').value);c.rot=$('#cR').checked;
  c.P=$$('#cP tbody tr').map(tr=>({w:num($('[data-c=w]',tr).value),h:num($('[data-c=h]',tr).value),q:num($('[data-c=q]',tr).value),l:$('[data-c=l]',tr).value}));LS.set('cut',c)},
 refresh(){const el=$('#cOut');if(!el)return;const c=UI.cut;if(!c.W||!c.H){el.innerHTML='<div class="empty">Indica las medidas de la placa.</div>';return}
  const r=pack(c.W,c.H,c.P.map((p,i)=>({...p,n:i+1})),c.k,c.m,c.rot);const area=c.W*c.H;const used=r.sheets.reduce((s,sh)=>s+sh.parts.reduce((a,p)=>a+p.w*p.h,0),0);const tot=area*r.sheets.length;
  const pal=['#7351B5','#4CAF50','#1E88E5','#FB8C00','#00897B','#E53935','#8E24AA','#6D4C41'];const lab=[...new Set(c.P.map(p=>p.l))];
  el.innerHTML=`<div class="kpis"><div class="kpi"><b>${r.sheets.length}</b><span>placas necesarias</span></div><div class="kpi"><b>${tot?(used/tot*100).toFixed(1):0} %</b><span>aprovechamiento</span></div><div class="kpi"><b>${((tot-used)/1e6).toFixed(2)} m²</b><span>sobrante</span></div><div class="kpi"><b>${r.items-r.bad.length}</b><span>piezas colocadas</span></div></div>
  ${r.bad.length?`<p style="color:var(--red);font-weight:700">${r.bad.length} pieza(s) no caben en la placa: ${[...new Set(r.bad.map(b=>b.w+'×'+b.h))].join(', ')}</p>`:''}
  ${r.sheets.length?`<div class="addrow"><button class="btn p" data-a="clpdf">${IC.dl}Descargar PDF para taller</button></div>`:''}${sheetsSvg(r,c.W,c.H,c.m,lab)}`},
 click(act,a){const c=UI.cut;if(act==='clpdf'){this.read();const P=c.P.filter(p=>num(p.w)&&num(p.h)&&num(p.q)).map((p,i)=>({...p,n:i+1}));const pcs=c.P.map((p,i)=>({n:i+1,w:num(p.w),h:num(p.h),q:num(p.q),l:p.l})).filter(p=>p.w&&p.h&&p.q);
   return pdfCuts({title:'Cálculo libre',file:'Corte_placas',W:c.W,H:c.H,m:c.m,k:c.k,r:pack(c.W,c.H,c.P.map((p,i)=>({...p,n:i+1})),c.k,c.m,c.rot),pieces:pcs})}
  if(act==='cpre'){$('#cW').value=a.dataset.w;$('#cH').value=a.dataset.h;this.read();this.refresh()}
  if(act==='caddp'){this.read();c.P.push({w:'',h:'',q:1,l:''});LS.set('cut',c);this.mount()}
  if(act==='cdelp'){this.read();c.P.splice(+a.closest('[data-ci]').dataset.ci,1);LS.set('cut',c);this.mount()}
  if(act==='cclr'){c.P=[];LS.set('cut',c);this.mount()}
  if(act==='cload'){const n=$('#cOrd').value.trim();const o=allOrders().find(o=>String(o.num)===n);if(!o)return toast('No se encuentra esa orden.','err');
   const ls=(o.lines||[]).filter(l=>num(l.w)&&num(l.h));if(!ls.length)return toast('La orden no tiene líneas con medidas.','err');this.read();
   c.P=ls.map(l=>({w:num(l.w)*10,h:num(l.h)*10,q:num(l.uds)||1,l:[o.num,l.ref||l.desc].filter(Boolean).join(' ')}));LS.set('cut',c);this.mount();toast(`${ls.length} línea(s) cargadas de la orden ${o.num}.`,'ok')}}};

/* ================= cortes de placas ================= */
const CST=[{id:'pend',n:'Pendiente de corte',c:'#7351B5'},{id:'ped',n:'Pedida a proveedor',c:'#1E88E5'},{id:'taller',n:'Cortar en taller',c:'#FB8C00'},{id:'ok',n:'Recibida / cortada',c:'#43A047'}];
const cst=id=>CST.find(s=>s.id===id)||CST[0];
function plateOf(sop,pl){const own=parsePlates(pl)[0];if(own)return own;return platesOf(sop)[0]||[3050,1500]}
function splitPiece(W,H,PW,PH,mg=10){const eW=PW-2*mg,eH=PH-2*mg;const op=[[eW,eH],[eH,eW]].map(([a,b])=>{const nW=Math.max(1,Math.ceil(W/a)),nH=Math.max(1,Math.ceil(H/b));return{nW,nH,n:nW*nH}}).sort((x,y)=>x.n-y.n)[0];
 return{...op,w:+(W/op.nW).toFixed(1),h:+(H/op.nH).toFixed(1)}}
function cutsHtml(o){const C=o.cuts||[];const L=o.lines||[];
 return`<p class="muted small" style="margin:0 0 10px">Al pegar la descripción de una línea de material, la IA detecta si lleva placa rígida (A3, M3, P5…) y la añade aquí. Si la pieza es mayor que la placa del soporte, se divide en tramos iguales (tamaño de placa en Materiales › Soportes). Medidas en mm.</p>
 <div class="tw"><table class="t" style="min-width:1150px"><colgroup><col style="width:60px"><col style="width:210px"><col style="width:70px"><col style="width:90px"><col style="width:90px"><col style="width:70px"><col><col style="width:170px"><col style="width:170px"><col style="width:128px"><col style="width:40px"></colgroup>
 <thead><tr><th>Línea</th><th>Soporte</th><th>Esp. mm</th><th class="r">Ancho mm</th><th class="r">Alto mm</th><th class="r">Cant.</th><th>Etiqueta</th><th>Estado</th><th>Proveedor</th><th>F. pedido</th><th></th></tr></thead><tbody>
 ${C.map((c,i)=>{const li=L.findIndex(l=>l.id===c.lid);return`<tr data-c="${i}"><td class="b">${li>=0?li+1:'—'}</td>
 <td><select class="cell fi" data-xf="sop"><option value="">—</option>${S.cat.sop.map(x=>`<option value="${esc(x.id)}" ${x.id===c.sop?'selected':''}>${esc(x.ref)} · ${esc(x.name)}</option>`).join('')}</select></td>
 <td><input class="cell fi" data-xf="esp" value="${esc(c.esp)}"></td><td><input class="cell fi" type="number" data-xf="w" value="${esc(c.w)}" style="text-align:right"></td><td><input class="cell fi" type="number" data-xf="h" value="${esc(c.h)}" style="text-align:right"></td><td><input class="cell fi" type="number" data-xf="qty" value="${esc(c.qty)}" style="text-align:right"></td>
 <td><input class="cell fi" data-xf="l" value="${esc(c.l)}" title="${esc(c.l)}"></td><td><select class="pill" data-xf="st" style="--c:${cst(c.st).c}">${CST.map(s=>`<option value="${s.id}" ${s.id===(c.st||'pend')?'selected':''}>${s.n}</option>`).join('')}</select></td>
 <td>${c.st==='taller'?'<span class="muted">Taller PICTO</span>':supSel('data-xf="sup"',c.sup,c.supT)}</td><td><input type="date" class="cell fi" data-xf="dOrd" value="${esc(c.dOrd)}"></td>
 <td><button class="ib" data-a="xdel" title="Eliminar" style="border:0;background:transparent;color:var(--red)">${IC.trash}</button></td></tr>`}).join('')||'<tr><td colspan="11" class="empty">Sin placas a cortar. Se detectan al pegar la descripción en Materiales, o añade un corte manual.</td></tr>'}</tbody></table></div>
 <div class="addrow"><button class="btn" data-a="cregen">${IC.ai}Volver a detectar con IA</button><button class="btn" data-a="cadd">${IC.plus}Añadir corte manual</button><a class="btn" href="#corte">${IC.cut}Ir a Cortes y placas</a></div>`}
function cutChange(id,i,f,v){const o=getOrder(id);if(!o)return;const C=clone(o.cuts||[]);const c=C[i];if(!c)return;if(['w','h','qty'].includes(f))v=num(v);if((c[f]??'')===v)return;c[f]=v;
 if(f==='qty'){const l=(o.lines||[]).find(x=>x.id===c.lid);c.per=num(v)/(num(l?.uds)||1)}if(f==='sop'){const it=catItem('sop',v);c.sopT=it?codeTxt(it):''}if(f==='sup')c.supT=S.sups.get(v)?.name||'';if(f==='st'&&v==='ped'&&!c.dOrd)c.dOrd=todayISO();
 saveOrder(id,{cuts:C},`Corte ${i+1} · ${{sop:'Soporte',esp:'Espesor',w:'Ancho',h:'Alto',qty:'Cantidad',l:'Etiqueta',st:'Estado',sup:'Proveedor',dOrd:'F. pedido'}[f]}: ${f==='st'?cst(v).n:f==='sop'?c.sopT:f==='sup'?c.supT:v}`)}
async function cutAction(id,act,i){const o=getOrder(id);if(!o||!needWrite())return;let C=clone(o.cuts||[]);
 if(act==='cadd'){C.push({id:uid(),lid:'',sop:'',sopT:'',esp:'',w:'',h:'',qty:1,l:'Manual',st:'pend',sup:'',supT:'',dOrd:'',batch:''});return saveOrder(id,{cuts:C},'Corte manual añadido')}
 if(act==='xdel'){if(!await ask('¿Eliminar este corte?','Eliminar',true))return;C.splice(i,1);return saveOrder(id,{cuts:C},`Corte ${i+1} eliminado`)}
 if(act==='cregen'){if(!(o.lines||[]).length)return toast('La orden no tiene líneas de material.','err');return aiCuts(id,(o.lines||[]).map((_,i)=>i))}}

/* --- detección de placas a cortar: IA con lectura local de respaldo --- */
function cutPiece(sopId,esp,wcm,hcm,uds,note,lid,pl,col){const it=catItem('sop',sopId);const[PW,PH]=plateOf(sopId,pl);const s=splitPiece(wcm*10,hcm*10,PW,PH);
 return{id:uid(),lid,sop:sopId,sopT:it?codeTxt(it):'',col:col||'',plate:pl||'',esp:String(esp||(it?.thick?.length===1?it.thick[0]:'')),w:s.w,h:s.h,qty:(uds||1)*s.n,
  l:[note||'',`${+wcm.toFixed(1)}×${+hcm.toFixed(1)} cm${s.n>1?` en ${s.n} tramos`:''}`].filter(Boolean).join(' · '),st:'pend',sup:'',supT:'',dOrd:'',batch:''}}
function localSop(t){const up=String(t).toUpperCase();const n=norm(t).replace(/dibond|composite/g,'alupanel').replace(/forex|foam/g,'pvc').replace(/incolor(?!o)/g,'incoloro').replace(/metacrilato\s+blanco\s+opal/g,'metacrilato opal').replace(/metacrilato\b([^.;]{0,30}?)\b(transparente|cristal|incoloro)/g,'metacrilato incoloro $1').replace(/metacrilato(?!\s+(incoloro|opal))/g,'metacrilato opal');
 for(const x of S.cat.sop.filter(x=>x.ref&&x.active!==false).sort((a,b)=>b.ref.length-a.ref.length)){const re=new RegExp('(^|[^A-Z0-9])'+x.ref.replace(/[^A-Z0-9]/g,'')+'(?=[A-Z]*([^A-Z0-9]|$))');if(re.test(up))return{sop:x,exact:true}}
 const e=n.match(/(\d+(?:[.,]\d+)?)\s*mm(?!\s*[x×*])/);const esp=e?String(num(e[1])):'';let best=[],bs=0;
 for(const x of S.cat.sop.filter(x=>x.active!==false)){const ws=norm(x.name).split(/[^a-z0-9]+/).filter(w=>w.length>2&&w!=='mm'&&!/^\d/.test(w));if(!ws.length||!ws.every(w=>n.includes(w)))continue;if(esp&&(x.thick||[]).length&&!x.thick.map(String).includes(esp))continue;
  if(ws.length>bs){best=[x];bs=ws.length}else if(ws.length===bs)best.push(x)}
 return best.length===1?{sop:best[0],exact:!!esp&&(best[0].thick||[]).map(String).includes(esp)}:best.length?{sop:best[0],exact:false}:null}
function localImp(t){const n=norm(t);if(!/vinilo/.test(n))return null;const vn=n.slice(n.indexOf('vinilo'));if(/microperf|fundici|transparent|adherencia|arenad|corte/.test(vn))return null;
 const lam=/lamin|plastific/.test(n),mono=/monomer/.test(n);const ref=(mono?(lam?'VL2':'V2'):(lam?'VL':'V'));return S.cat.mat.some(c=>c.active!==false&&c.ref===ref)?ref:null}
function localCuts(t){const n=norm(t);const ls=localSop(t);const sop=ls?.sop;
 const m=n.match(/(\d+(?:[.,]\d+)?)\s*(cm|mm|m)?\s*[x×*]\s*(\d+(?:[.,]\d+)?)\s*(cm|mm|m)?/);if(!sop||!m)return[];
 const u=m[4]||m[2]||'cm',f=u==='mm'?.1:u==='m'?100:1;const q=n.match(/(\d+)\s*(uds?\b|unidades|unid\.?|u\.)/);const e=n.match(/(\d+(?:[.,]\d+)?)\s*mm(?!\s*[x×*])/);
 return[{soporte:sop.ref,espesor_mm:e&&num(e[1])<=40?num(e[1]):null,ancho_cm:num(m[1])*f,alto_cm:num(m[3])*f,piezas_por_unidad:1,nota:'',_u:q?+q[1]:1}]}
function aiPrompt(items){const sops=S.cat.sop.filter(x=>x.active!==false).map(x=>`${x.ref}=${x.name}${x.thick?.length?` [${x.thick.join('/')} mm]`:''}`).join('; ');
 const mats=S.cat.mat.concat(S.cat.lam).filter(x=>x.active!==false&&x.ref).map(x=>`${x.ref}=${x.name}`).join('; ');
 return`Eres el responsable de producción de PICTO, taller de rotulación e impresión digital. Te paso líneas copiadas de presupuestos.
Para cada línea haz DOS cosas:
A) Reconocer el CÓDIGO PICTO, SOLO si la descripción lo deja totalmente claro.
B) Decidir si necesita PLACAS RÍGIDAS que haya que cortar (soportes) y cuáles, con sus medidas.

SOPORTES (placas rígidas) DEL CATÁLOGO (REF=nombre [espesor]): ${sops}
CÓDIGOS DE IMPRESIÓN DEL CATÁLOGO (REF=nombre): ${mats}

Reglas del código (A):
- El código PICTO es la REF del soporte seguida de la REF de impresión: "A3VL" = Alupanel 3 mm + vinilo polimérico laminado; "MI5V" = metacrilato incoloro 5 mm + vinilo; "LS" = solo lona (sin soporte).
- Metacrilato a secas = opal (M3/M5); metacrilato transparente/incoloro/incolor/cristal = incoloro (MI3/MI5/MI8/MI10).
- "soporte": la REF SOLO si el material de la placa Y su espesor coinciden exactamente con UNA REF del catálogo (p. ej. "placa metacrilato incoloro 5 mm" → MI5; "PVC 5 mm" → P5; "dibond 3 mm" → A3). Si no se dice el espesor o ese material/espesor no tiene REF en el catálogo (p. ej. PVC 8 mm si no existe), "soporte": null.
- Las descripciones suelen empezar por el SOPORTE y después la IMPRESIÓN: "Placa PVC 5 mm, rotulación en vinilo impreso tintas látex. Tamaño: 450 x 45 cm" → soporte P5, impresion V, codigo "P5V", 450×45 cm.
- "impresion": la REF SOLO si el material impreso coincide sin dudas con UNA REF. Fíjate bien en el MATERIAL y en si lleva LAMINADO:
  · vinilo impreso SIN mencionar laminado/laminar/plastificado → V (aunque diga tintas látex, eco-solvente, UV…: la tinta no cambia el código).
  · Sin placa, la línea puede empezar directamente por el material: "Vinilo impreso tintas látex + laminado UV. Tamaño: 100 x 100 cm" → soporte null, impresion VL, codigo "VL", 100×100 cm. "Vinilo impreso tintas látex. Tamaño: 50 x 50 cm" → V.
  · "rotulación en vinilo", "rotulado en vinilo", "con vinilo" o "vinilo" a secas (sin decir corte, microperforado, transparente, arenado, etc.) → V. Ej.: "Rótulo enmarcado frontal alupanel 3mm rotulación en vinilo. Tamaño: 70x70 cm" → soporte A3, impresion V, codigo "A3V", 70×70 cm.
  · vinilo impreso CON laminado/laminado protector/plastificado → VL.
  · vinilo monomérico → V2 (con laminado → VL2). Si no dice polimérico ni monomérico, se asume polimérico (V / VL).
  · microperforado → VM; fundición/coches → VF; transparente → VT; alta adherencia/paredes → VA (con laminado → VAL).
  · lona soldada con ollados → LS; lona solo ollados → L; papel 150 g → 150; etc., siempre con la REF del catálogo.
  Si no, null.
- "codigo": REF de soporte + REF de impresión con las partes que sean claras (p. ej. "MI5VL", o solo "VL" si el soporte no es claro).
- "claro": true si al menos una de las dos partes es clara. Si nada es claro, si hay varias interpretaciones posibles o si la línea mezcla varios productos distintos: "claro": false y codigo/soporte/impresion = null. NUNCA inventes ni aproximes.
- ancho_cm y alto_cm: medidas del producto acabado en cm solo si se indican claramente; si no, null.

Reglas de cortes (B):
- Las referencias PICTO pueden ir pegadas: "A3VL" = soporte A3 (Alupanel 3 mm) + vinilo laminado; "P5V" = PVC 5 mm + vinilo; "M3" = metacrilato opal 3 mm. Solo la parte del soporte va a cortes.
- Luminosos y cajas de luz: el frontal suele ser metacrilato opal (p. ej. M3). Incluye las placas que el texto indique o que sean claramente imprescindibles; si no hay datos suficientes, no inventes.
- Dibond o composite = Alupanel. Forex o foam = PVC.
- METACRILATO: si dice "metacrilato" a secas (sin color) es OPAL (M3, M5 según espesor). Si dice transparente, incoloro, incolor o cristal es INCOLORO (MI3, MI5, MI8, MI10). Ej.: "metacrilato 5 mm" → M5; "metacrilato transparente 8 mm" → MI8.
- NO son placas: vinilo, lona, papel, textil, rotulación directa sobre cristal, pared, escaparate o vehículo.
- Medidas en centímetros (convierte mm o metros).
- piezas_por_unidad: cuántas placas iguales lleva UNA unidad del producto (normalmente 1; p. ej. un luminoso de doble cara lleva 2 frontales).
- unidades (a nivel de línea): número de unidades del producto que indica el texto (1 si no se dice).
- soporte de cada corte: REF exacta del catálogo. Si no está claro qué placa y qué espesor es (o no existe en el catálogo), no pongas ese corte. espesor_mm: número o null.
- nota: 2-5 palabras para identificar la pieza (p. ej. "frontal luminoso", "placa fachada").
- Si una línea no lleva placa rígida, devuelve "cortes": [].

Responde SOLO con un array JSON, un objeto por línea:
[{"i":0,"claro":true,"codigo":"A3VL","soporte":"A3","impresion":"VL","ancho_cm":860,"alto_cm":75,"unidades":1,"cortes":[{"soporte":"A3","espesor_mm":3,"ancho_cm":860,"alto_cm":75,"piezas_por_unidad":1,"nota":"placa fachada"}]},{"i":1,"claro":false,"codigo":null,"soporte":null,"impresion":null,"ancho_cm":null,"alto_cm":null,"unidades":2,"cortes":[]}]

Líneas:
${items.map(x=>`[${x.i}] ${x.t.slice(0,3000)}`).join('\n\n')}`}
function aiFill(l,r,soft){if(soft&&r?.claro!==true)return{done:'',warn:''};const done=[],warn=[];const ref=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');const prev=l.ai||{};const ai={};const clear=r?.claro===true;
 const ok=(k,x)=>S.cat[k].some(c=>c.active!==false&&ref(c.ref)===x);
 // código nuevo según la IA
 let code='';if(clear){const sp=ref(r.soporte),im=ref(r.impresion);code=(sp&&ok('sop',sp)?sp:'')+(im&&(ok('mat',im)||ok('lam',im))?im:'');if(!code&&!sp&&!im)code=ref(r.codigo);const pr=code?parseCode(code):null;if(!pr||pr.junk||!pr.parts.length)code=''}
 const cur=String(l.code||'').trim().toUpperCase();const mine=!cur||(prev.code&&cur===prev.code);
 if(mine){if(code&&code!==cur){const a=applyCode(l,code,true);autoVar(l);done.push(`código ${code} (${a.msg})`)}
  else if(!code&&cur){l.code='';for(const k of['mat','lam','sop']){l[k]='';l[k+'T']='';l[k+'P']='';l[k+'PT']=''}l.esp='';done.push('código quitado (la descripción ya no lo deja claro)')}
  if(code)ai.code=code}
 else if(code&&code!==cur)warn.push(`el código ${cur} lo pusiste a mano; según la descripción sería ${code}`);
 // medidas
 const w=clear?num(r.ancho_cm):0,h=clear?num(r.alto_cm):0;const curW=num(l.w),curH=num(l.h);const mineWH=(!curW&&!curH)||(prev.w!=null&&curW===prev.w&&curH===prev.h);const nw=w>0&&h>0?+w.toFixed(1):0,nh=w>0&&h>0?+h.toFixed(1):0;
 if(mineWH){if(nw&&(nw!==curW||nh!==curH)){l.w=nw;l.h=nh;done.push(`${nw}×${nh} cm`)}else if(!nw&&prev.w!=null&&curW){l.w='';l.h='';done.push('medidas quitadas')}if(nw){ai.w=nw;ai.h=nh}}
 else if(nw&&(nw!==curW||nh!==curH))warn.push(`medidas ${curW}×${curH} puestas a mano; según la descripción ${nw}×${nh} cm`);
 // unidades
 const u=Math.max(1,Math.round(num(r?.unidades))||1);const curU=num(l.uds)||1;const mineU=(prev.uds!=null&&curU===prev.uds)||(prev.uds==null&&curU===1);
 if(mineU){if(u!==curU){l.uds=u;done.push(`${u} uds`)}if(u>1||prev.uds!=null)ai.uds=u}
 else if(u>1&&u!==curU)warn.push(`unidades ${curU} puestas a mano; la descripción dice ${u}`);
 l.ai=ai;return{done:done.join(', '),warn:warn.join(' · ')}}
const DTXT={V:'Rotulación en vinilo polimérico impreso tintas látex',V2:'Rotulación en vinilo monomérico impreso tintas látex',VL:'Rotulación en vinilo impreso tintas látex + laminado UV',VL2:'Rotulación en vinilo monomérico impreso tintas látex + laminado UV',
 VM:'Vinilo microperforado impreso tintas látex para exterior',VF:'Rotulación en vinilo de fundición impreso tintas látex + laminado',VGI:'Vinilo arenado impreso tintas látex, visible por las dos caras',VTF:'Vinilo transparente impreso tintas látex con fondeado blanco (interior)',
 VT:'Rotulación en vinilo polimérico transparente impreso tintas látex',VA:'Vinilo de alta adherencia para paredes impreso tintas látex',VAL:'Vinilo de alta adherencia para paredes impreso tintas látex + laminado UV',
 L:'Lona 500 gr. impresa tintas látex con ollados',LS:'Lona 500 gr. impresa tintas látex con soldadura perimetral y ollados',LM:'Lona microperforada impresa tintas látex con soldadura perimetral y ollados',L2:'Lona doble cara impresa tintas látex con soldadura perimetral y ollados',
 GE:'Vinilo arenado glass entero',GC:'Vinilo arenado glass cortado',VCC:'Rotulación en vinilo de corte de colores',VCE:'Rotulación en vinilo de corte color entero',
 '150':'Impresión en papel 150 gr. tintas látex','200':'Impresión en papel 200 gr. tintas látex',SINT:'Impresión en poliéster sintético antirasgado tintas látex',BA:'Impresión en poliéster backlight tintas látex',
 LIE:'Lienzo 100% algodón impreso tintas látex con bastidor',TX:'Textil bifacial 110 gr. impreso (banderas)',P300:'PVC 300 micras impreso tintas látex para pop up',P300L:'PVC 300 micras impreso tintas látex + laminado para pop up',
 TRAN:'Transfer textil Flex Print blanco impreso',IMAN6:'Film magnético 850 micras + vinilo impreso tintas látex',IMAN6VL:'Film magnético 600 micras + vinilo impreso tintas látex + laminado UV'};
const lcFirst=t=>{t=String(t||'').trim();const w=t.split(/\s+/)[0]||'';return w.length>1&&w===w.toUpperCase()?t:t.charAt(0).toLowerCase()+t.slice(1)};
const sopPhrase=x=>String(x.dtxt||'').trim()||('Placa '+lcFirst(x.name));
const impPhrase=x=>String(x.dtxt||'').trim()||DTXT[x.ref]||('Impresión en '+lcFirst(x.name)+' tintas látex');
function descFromLine(l){const sp=catItem('sop',l.sop),m=catItem('mat',l.mat);if(!sp&&!m)return'';const dot=t=>t.replace(/[.\s]+$/,'')+'.';
 const cap=t=>t.charAt(0).toUpperCase()+t.slice(1);const ip=m?(sp?impPhrase(m):cap(impPhrase(m).replace(/^\s*rotulaci[oó]n\s+(en|con)\s+/i,''))):'';
 return[sp&&dot(sopPhrase(sp)),m&&dot(ip),`Tamaño: ${num(l.w)?l.w:'?'} x ${num(l.h)?l.h:'?'} cm.`].filter(Boolean).join(' ')}
// que el primer clic no se pierda: si el cursor está en un campo, el botón no le quita el foco (si no, el campo se guarda, la ficha se redibuja y el clic se pierde)
document.addEventListener('mousedown',e=>{if(e.target instanceof Element&&e.target.closest('[data-a="lai"],[data-a="laiall"]'))e.preventDefault()},true);
async function detectLines(id,idxs){const o=getOrder(id);if(!o||!needWrite())return;const L=clone(o.lines||[]);const over={},gen=[];
 // lo escrito en pantalla aunque aún no se haya guardado
 for(const i of idxs){const card=$(`#mbox [data-l="${i}"]`);if(!card||!L[i])continue;const dv=card.querySelector('[data-lf=desc]')?.value;if(dv!=null&&dv.trim()!==String(L[i].desc||'').trim()){L[i].desc=dv;over[i]=dv}
  const cv=card.querySelector('[data-lf=code]')?.value;if(cv!=null&&cv.trim().toUpperCase()!==String(L[i].code||'').toUpperCase()){applyCode(L[i],cv,!!cv.trim());autoVar(L[i]);if(!L[i].id)L[i].id=uid();await saveOrder(id,{lines:L},`Línea ${i+1} · Código: ${L[i].code}`)}}
 // salir del campo sin volver a guardarlo, para que la ficha se actualice sola al terminar
 const ae=document.activeElement;if(ae&&ae.closest?.('#mbox')&&ae.matches('input,textarea,select')){UI.skipLf=true;try{const pend={};for(const i of idxs){const l=L[i];if(!l)continue;const c=$(`#mbox [data-l="${i}"]`);if(!c)continue;for(const f of['w','h','uds','ref']){const el=c.querySelector(`[data-lf=${f}]`);if(el&&ae===el&&String(el.value)!==String(l[f]??'')){l[f]=['w','h','uds'].includes(f)?num(el.value)||'':el.value;pend[i]=1}}}
   ae.blur();if(Object.keys(pend).length)await saveOrder(id,{lines:L},'Medidas actualizadas')}finally{UI.skipLf=false}}
 for(const i of idxs){const l=L[i];if(!l||String(l.desc||'').trim())continue;const d=descFromLine(l);if(d){l.desc=d;over[i]=d;gen.push(i+1)}}
 if(gen.length){await saveOrder(id,{lines:L},`Descripción escrita desde el código PICTO (material ${gen.join(', ')})`);toast(`Descripción escrita desde el código${gen.length>1?' en '+gen.length+' materiales':''}. Revísala y completa el tamaño si falta.`,'ok')}
 const todo=idxs.filter(i=>String(L[i]?.desc||'').trim());if(!todo.length)return toast('Escribe el código PICTO o pega la descripción para poder detectar.','err');
 return aiCuts(id,todo,false,over)}
async function aiCuts(id,idxs,auto,over={}){const o=getOrder(id);if(!o||!needWrite())return;const L0=o.lines||[];
 const items=idxs.map(i=>{const d=String(over[i]??L0[i]?.desc??'').trim();const lc=String(L0[i]?.code||'').toUpperCase();return{i,t:d?[lc&&lc!==L0[i]?.ai?.code&&`Código PICTO: ${lc}.`,d].filter(Boolean).join(' '):''}}).filter(x=>x.t);if(!items.length){if(!auto)toast('Escribe o pega primero la descripción de la línea.','err');return}
 UI.aiBusy=id;if(M.cur?.id===id&&!isEditing())modalRender();let res=null,via='IA';
 if(S.sample){try{res=await S.sample.json(aiPrompt(items),{modelTier:'quick'});if(!Array.isArray(res))res=null}
  catch(e){if(e?.code==='not_granted'||e?.code==='sampling_disabled'){S.sample=null;toast('La IA no está permitida en esta cuenta; uso la lectura automática.','err')}else if(e?.code==='rate_limited')toast('Límite de uso de la IA alcanzado; uso la lectura automática.','err');else if(e?.code!=='cancelled')toast('La IA no respondió bien; uso la lectura automática.','err')}}
 if(!res){via='lectura automática';res=items.map(x=>{const cs=localCuts(x.t);const c0=cs[0];const ls=localSop(x.t);const exact=!!(c0&&ls?.exact);const sp=exact?ls.sop:null;const im=localImp(x.t);
  return{i:x.i,unidades:c0?._u||1,cortes:exact?cs:[],claro:!!exact||!!im,impresion:im,soporte:exact?sp.ref:null,ancho_cm:exact?c0.ancho_cm:null,alto_cm:exact?c0.alto_cm:null}})}
 UI.aiBusy=null;const cur=getOrder(id);if(!cur){refresh();return}const L=clone(cur.lines||[]);let C=clone(cur.cuts||[]);let busy=0,added=0,idFix=false;const msgs=[],fills=[],warns=[];let aiTouched=false;
 for(const r of res){const i=+r.i,l=L[i];if(!l)continue;if(over[i]!=null)l.desc=over[i];if(!l.id){l.id=uid();idFix=true}
  const fl=aiFill(l,r,via!=='IA');if(fl.done)fills.push(`Material ${i+1}: ${fl.done}`);if(fl.warn)warns.push(`Material ${i+1}: ${fl.warn}`);aiTouched=true;
  if(C.some(c=>c.lid===l.id&&c.st!=='pend')){busy++;continue}C=C.filter(c=>c.lid!==l.id);
  for(const k of(Array.isArray(r.cortes)?r.cortes:[])){const sp=S.cat.sop.find(x=>norm(x.ref)===norm(String(k.soporte||'')));const w=num(k.ancho_cm),h=num(k.alto_cm);if(!sp||!w||!h)continue;
   const U=num(l.uds)||num(r.unidades)||1;const pu=Math.max(1,Math.round(num(k.piezas_por_unidad??k.uds)||1));const same=sp.id===l.sop;const c=cutPiece(sp.id,k.espesor_mm,Math.max(w,h),Math.min(w,h),pu*U,String(k.nota||'').slice(0,60),l.id,same?l.plate:'',same?l.col:'');c.per=num(c.qty)/U;C.push(c);added+=c.qty;msgs.push(`${sp.ref}: ${c.qty} pza(s)`)}}
 await saveOrder(id,idFix||aiTouched?{lines:L,cuts:C}:{cuts:C},[fills.length&&`Rellenado (${via}): ${fills.join(' | ')}`,`Cortes detectados (${via}): ${msgs.join(', ')||'ninguno'}`].filter(Boolean).join(' · '));
 if(fills.length)toast(`${via==='IA'?'IA':'Lectura automática'}: ${fills.join(' | ')}`,'ok');if(warns.length)toast(`Revisa: ${warns.join(' | ')}`,'err');
 if(added||!auto)toast(added?`Placas a cortar: ${msgs.join(' · ')}. Revísalas en la pestaña Cortes.`:`No se detectan placas a cortar${busy?' (o ya están pedidas)':''}.`,added?'ok':'');
 else if(busy)toast('Esta línea tiene cortes ya pedidos: no se han modificado.','err')}

/* --- vista: cortes y placas --- */
UI.ct=LS.get('ct','pend');UI.cun=new Set();UI.cplate={};UI.copt=new Set();UI.cgsup={};
function allCuts(states){const r=[];for(const o of S.orders.values()){if(o.status!=='active'&&o.status!=='bill')continue;(o.cuts||[]).forEach((c,i)=>{if(states.includes(c.st||'pend'))r.push({o,c,i,key:o._id+':'+c.id})})}return r}
const gkey=c=>(c.sop||'?')+'|'+(c.esp||'')+'|'+(c.col||'');
function grpPlate(k){if(UI.cplate[k])return UI.cplate[k];const g=allCuts(['pend']).filter(x=>gkey(x.c)===k);return plateOf(k.split('|')[0],g.find(x=>x.c.plate)?.c.plate)}
function sheetsSvg(r,W,H,m,lab){const area=W*H;const pal=['#7351B5','#4CAF50','#1E88E5','#FB8C00','#00897B','#E53935','#8E24AA','#6D4C41','#3949AB','#C0CA33'];
 return`<div class="sheets">${r.sheets.map((sh,i)=>{const u=sh.parts.reduce((a,p)=>a+p.w*p.h,0);const fs=Math.max(W,H)/45;
 return`<div class="sheet"><div class="small b" style="margin-bottom:4px">Placa ${i+1} · ${(u/area*100).toFixed(1)} % aprovechada</div><svg viewBox="0 0 ${W} ${H}" style="aspect-ratio:${W}/${H}"><rect width="${W}" height="${H}" fill="#eceaf2" stroke="#999" stroke-width="${fs/6}"/>
 <rect x="${m}" y="${m}" width="${W-2*m}" height="${H-2*m}" fill="none" stroke="#bbb" stroke-dasharray="${fs/2}" stroke-width="${fs/10}"/>
 ${sh.parts.map(p=>{const col=pal[Math.max(0,lab.indexOf(p.l))%pal.length];const x=p.x+m,y=p.y+m;const big=p.w>fs*4&&p.h>fs*1.6;
 return`<rect x="${x}" y="${y}" width="${p.w}" height="${p.h}" fill="${col}" fill-opacity=".82" stroke="#fff" stroke-width="${fs/8}"><title>${esc(p.l)} · ${p.r?p.h+'×'+p.w:p.w+'×'+p.h} mm</title></rect>${big?`<text x="${x+p.w/2}" y="${y+p.h/2}" fill="#fff" font-size="${fs}" font-weight="700" text-anchor="middle" dominant-baseline="middle" font-family="Barlow Semi Condensed,sans-serif">${p.n?'['+p.n+'] ':''}${esc(p.l)} · ${p.w}×${p.h}</text>`:p.w>fs*1.2&&p.h>fs*1.2&&p.n?`<text x="${x+p.w/2}" y="${y+p.h/2}" fill="#fff" font-size="${fs}" font-weight="700" text-anchor="middle" dominant-baseline="middle">${p.n}</text>`:''}`}).join('')}</svg></div>`}).join('')}</div>`}
function packStats(r,W,H){const area=W*H,used=r.sheets.reduce((s,sh)=>s+sh.parts.reduce((a,p)=>a+p.w*p.h,0),0),tot=area*r.sheets.length;return{n:r.sheets.length,pct:tot?used/tot*100:0,waste:(tot-used)/1e6}}
function grpPdf(k,sel){const[PW,PH]=grpPlate(k);const c=UI.cut;const[sop,esp,col]=k.split('|');const it=catItem('sop',sop);
 const pieces=sel.map((x,i)=>({n:i+1,w:num(x.c.w),h:num(x.c.h),q:num(x.c.qty),ord:x.o.num,cli:x.o.cli,work:x.o.work,l:x.c.l}));
 const r=pack(PW,PH,sel.map((x,i)=>({w:num(x.c.w),h:num(x.c.h),q:num(x.c.qty),l:'#'+x.o.num,n:i+1})),c.k,c.m,c.rot);
 const title=[it?codeTxt(it):(sel[0]?.c.sopT||'Soporte'),esp&&!(it?.name||'').includes(esp+' mm')?esp+' mm':'',col].filter(Boolean).join(' · ');
 return pdfCuts({title,file:`Corte_${it?.ref||'placas'}${col?'_'+col:''}`,W:PW,H:PH,m:c.m,k:c.k,r,pieces})}
async function pdfCuts({title,file,W,H,m,k,r,pieces}){const J=window.jspdf?.jsPDF;if(!J||!J.API?.autoTable)return toast('El generador de PDF aún se está cargando, inténtalo en unos segundos.','err');
 if(!r.sheets.length)return toast('No hay piezas que quepan en la placa.','err');
 const doc=new J({unit:'mm',format:'a4',orientation:'landscape'});const PW=297,PH=210,mg=10,P=[115,81,181];const st=packStats(r,W,H);const date=fdate(todayISO());
 const pal=[[179,157,219],[165,214,167],[144,202,249],[255,204,128],[128,203,196],[239,154,154],[206,147,216],[188,170,164],[159,168,218],[230,238,156]];
 const ords=[...new Set(pieces.map(p=>p.ord).filter(Boolean))];const colOf=p=>pal[Math.max(0,ords.indexOf(p?.ord))%pal.length];const byN=new Map(pieces.map(p=>[p.n,p]));
 const head=(sub,right)=>{doc.setFont('helvetica','bold');doc.setFontSize(9);doc.setTextColor(...P);doc.text('PICTO · HOJA DE CORTE',mg,mg+3);
  doc.setFontSize(17);doc.setTextColor(30);doc.text(title,mg,mg+11);doc.setFont('helvetica','normal');doc.setFontSize(9.5);doc.setTextColor(90);doc.text(sub,mg,mg+17);
  doc.setFont('helvetica','bold');doc.setFontSize(18);doc.setTextColor(...P);doc.text(right,PW-mg,mg+11,{align:'right'});doc.setFont('helvetica','normal');doc.setFontSize(9);doc.setTextColor(90);doc.text(date,PW-mg,mg+17,{align:'right'});
  doc.setDrawColor(...P);doc.setLineWidth(.4);doc.line(mg,mg+20,PW-mg,mg+20)};
 const base=`Plancha ${W} × ${H} mm · separación de corte ${k} mm · margen ${m} mm`;
 // resumen
 head(base,`${st.n} placa${st.n>1?'s':''}`);
 doc.autoTable({startY:mg+25,theme:'plain',margin:{left:mg,right:mg},styles:{fontSize:11,cellPadding:2},body:[[`Placas necesarias: ${st.n}`,`Piezas: ${r.items-r.bad.length}`,`Aprovechamiento: ${st.pct.toFixed(1)} %`,`Sobrante: ${st.waste.toFixed(2)} m2`]],bodyStyles:{fontStyle:'bold',textColor:[30,30,30]}});
 if(r.bad.length){doc.setTextColor(229,57,53);doc.setFont('helvetica','bold');doc.setFontSize(11);doc.text(`ATENCIÓN: ${r.bad.length} pieza(s) no caben en la plancha: ${[...new Set(r.bad.map(b=>b.w+'×'+b.h))].join(', ')} mm`,mg,doc.lastAutoTable.finalY+5)}
 const cnt=(n,sh)=>sh.parts.filter(p=>p.n===n).length;
 doc.autoTable({startY:doc.lastAutoTable.finalY+(r.bad.length?9:3),theme:'grid',margin:{left:mg,right:mg},headStyles:{fillColor:P,fontSize:10},styles:{fontSize:10,cellPadding:2,lineColor:200},
  head:[['Pieza','Medida (mm)','Cantidad','En placa nº','Orden','Cliente / trabajo','Etiqueta']],
  body:pieces.map(p=>[{content:String(p.n),styles:{fontStyle:'bold',halign:'center',fillColor:colOf(p)}},{content:`${p.w} × ${p.h}`,styles:{fontStyle:'bold'}},String(p.q),r.sheets.map((sh,i)=>cnt(p.n,sh)?`${i+1}${cnt(p.n,sh)>1?' (×'+cnt(p.n,sh)+')':''}`:'').filter(Boolean).join(', '),p.ord||'',[p.cli,p.work].filter(Boolean).join(' · '),p.l||'']),
  columnStyles:{0:{cellWidth:16},1:{cellWidth:34},2:{cellWidth:20,halign:'center'},3:{cellWidth:34},4:{cellWidth:18}}});
 // una página por placa
 r.sheets.forEach((sh,si)=>{doc.addPage();const u=sh.parts.reduce((a,p)=>a+p.w*p.h,0);head(`${base} · ${(u/(W*H)*100).toFixed(1)} % aprovechada`,`Placa ${si+1} de ${r.sheets.length}`);
  const top=mg+30,areaW=PW-2*mg-12,areaH=112;const sc=Math.min(areaW/W,areaH/H);const ox=mg+10+(areaW-W*sc)/2,oy=top;
  doc.setFillColor(238,236,244);doc.setDrawColor(80);doc.setLineWidth(.4);doc.rect(ox,oy,W*sc,H*sc,'FD');
  doc.setLineDashPattern([1.2,1],0);doc.setDrawColor(150);doc.setLineWidth(.2);doc.rect(ox+m*sc,oy+m*sc,(W-2*m)*sc,(H-2*m)*sc);doc.setLineDashPattern([],0);
  doc.setFontSize(9);doc.setTextColor(60);doc.setFont('helvetica','bold');doc.text(`${W} mm`,ox+W*sc/2,oy-2,{align:'center'});doc.text(`${H} mm`,ox-2.5,oy+H*sc/2,{angle:90,align:'center'});
  for(const p of sh.parts){const x=ox+(p.x+m)*sc,y=oy+(p.y+m)*sc,w=p.w*sc,h=p.h*sc;doc.setFillColor(...colOf(byN.get(p.n)));doc.setDrawColor(40);doc.setLineWidth(.3);doc.rect(x,y,w,h,'FD');
   doc.setTextColor(20);const lbl=`${p.w} × ${p.h}`;
   if(w>12&&h>9){doc.setFont('helvetica','bold');doc.setFontSize(Math.min(16,h*1.6,w*0.9));doc.text(String(p.n||''),x+w/2,y+h/2-(h>14?2:0),{align:'center',baseline:'middle'});
    if(h>14&&w>13){const fz=Math.max(5.5,Math.min(10,w/lbl.length*2.6));doc.setFont('helvetica','bold');doc.setFontSize(fz);doc.text(lbl,x+w/2,y+h/2+3.5,{align:'center',baseline:'middle'});if(p.r&&h>20){doc.setFont('helvetica','normal');doc.setFontSize(Math.min(fz,8));doc.text('(girada)',x+w/2,y+h/2+7.5,{align:'center',baseline:'middle'})}}}
   else if(w>3&&h>3){doc.setFont('helvetica','bold');doc.setFontSize(Math.max(5,Math.min(8,h*1.5,w*1.5)));doc.text(String(p.n||''),x+w/2,y+h/2,{align:'center',baseline:'middle'})}}
  const rows={};for(const p of sh.parts){const kk=p.n+'|'+p.w+'|'+p.h;(rows[kk]=rows[kk]||{p,q:0}).q++}
  doc.autoTable({startY:oy+H*sc+6,theme:'grid',margin:{left:mg,right:mg},headStyles:{fillColor:P,fontSize:9},styles:{fontSize:9,cellPadding:1.4,lineColor:200},
   head:[['Pieza','Medida en placa (mm)','Cant.','Orden','Cliente / trabajo','Etiqueta','Cortada']],
   body:Object.values(rows).map(({p,q})=>{const pc=byN.get(p.n)||{};return[{content:String(p.n||''),styles:{fontStyle:'bold',halign:'center',fillColor:colOf(pc)}},{content:`${p.w} × ${p.h}${p.r?'  (girada)':''}`,styles:{fontStyle:'bold'}},{content:String(q),styles:{halign:'center'}},pc.ord||'',[pc.cli,pc.work].filter(Boolean).join(' · '),pc.l||'','']}),
   columnStyles:{0:{cellWidth:14},1:{cellWidth:44},2:{cellWidth:14},3:{cellWidth:18},6:{cellWidth:16,halign:'center'}}})});
 const pages=doc.getNumberOfPages();for(let i=1;i<=pages;i++){doc.setPage(i);doc.setFontSize(8);doc.setTextColor(140);doc.text(`Medidas en mm. Cálculo orientativo: revisa antes de cortar. · Página ${i}/${pages}`,PW/2,PH-5,{align:'center'})}
 return save(`${file.replace(/[^\w.-]+/g,'_')}_${todayISO()}.pdf`,doc.output('blob'))}
V.corte={mount(){const t=UI.ct;const np=allCuts(['pend']).length,nm=allCuts(['ped','taller']).length;const c=UI.cut||(UI.cut={W:3050,H:1500,k:4,m:10,rot:true,P:[]});
 $('#view').innerHTML=`<div class="tabs"><button data-a="ctab" data-t="pend" class="${t==='pend'?'on':''}">Pendientes de corte (${np})</button><button data-a="ctab" data-t="run" class="${t==='run'?'on':''}">En marcha (${nm})</button><button data-a="ctab" data-t="libre" class="${t==='libre'?'on':''}">Cálculo libre</button></div>
 ${t!=='libre'?`<div class="bar"><span class="muted small">Separación entre cortes</span><input id="gk" type="number" step="0.5" value="${c.k}" style="width:70px"><span class="muted small">mm · margen</span><input id="gm" type="number" value="${c.m}" style="width:70px"><span class="muted small">mm</span><label class="chk"><input type="checkbox" id="gr" ${c.rot?'checked':''}> Girar piezas</label><span class="grow"></span><span class="muted small">Cálculo orientativo: revisa la distribución antes de pedir o cortar.</span></div>`:''}
 <div class="scrollv" id="cbody"></div>`;
 if(t==='libre'){CL.mount();return}
 const rd=()=>{c.k=num($('#gk').value);c.m=num($('#gm').value);c.rot=$('#gr').checked;LS.set('cut',c);this.refresh()};$('#gk').onchange=rd;$('#gm').onchange=rd;$('#gr').onchange=rd;this.refresh()},
 refresh(){const el=$('#cbody');if(!el)return;if(UI.ct==='libre')return CL.refresh();const c=UI.cut;
  if(UI.ct==='pend'){const all=allCuts(['pend']);const groups={};for(const x of all)(groups[gkey(x.c)]=groups[gkey(x.c)]||[]).push(x);
   const keys=Object.keys(groups).sort((a,b)=>(catItem('sop',a.split('|')[0])?.ref||'').localeCompare(catItem('sop',b.split('|')[0])?.ref||''));
   if(!keys.length){el.innerHTML='<div class="empty">No hay cortes pendientes. Se detectan con IA al pegar la descripción de las líneas de material, o se añaden a mano en la pestaña Cortes de cada orden.</div>';return}
   const sups=[...S.sups.values()].filter(s=>s.active!==false).sort((a,b)=>norm(a.name).localeCompare(norm(b.name)));
   el.innerHTML=keys.map(k=>{const g=groups[k];const[sop,esp]=k.split('|');const it=catItem('sop',sop);const gcol=k.split('|')[2];const[PW,PH]=grpPlate(k);
    const sel=g.filter(x=>!UI.cun.has(x.key));const pcs=sel.reduce((s,x)=>s+num(x.c.qty),0);const ords=new Set(g.map(x=>x.o._id)).size;
    const nOf=new Map(sel.map((x,i)=>[x.key,i+1]));
    let opt='';if(UI.copt.has(k)&&sel.length){const P=sel.map((x,i)=>({w:num(x.c.w),h:num(x.c.h),q:num(x.c.qty),l:'#'+x.o.num,n:i+1}));const r=pack(PW,PH,P,c.k,c.m,c.rot);const st=packStats(r,PW,PH);
     opt=`<div class="kpis" style="margin-top:12px"><div class="kpi"><b>${st.n}</b><span>placas ${PW}×${PH}</span></div><div class="kpi"><b>${st.pct.toFixed(1)} %</b><span>aprovechamiento</span></div><div class="kpi"><b>${st.waste.toFixed(2)} m²</b><span>sobrante</span></div><div class="kpi"><b>${pcs}</b><span>piezas</span></div></div>
     ${r.bad.length?`<p style="color:var(--red);font-weight:700">${r.bad.length} pieza(s) no caben en la placa: revisa medidas o tamaño de placa.</p>`:''}${sheetsSvg(r,PW,PH,c.m,[...new Set(P.map(p=>p.l))])}`}
    return`<div class="card" data-g="${esc(k)}"><div class="vh" style="margin-bottom:8px"><h3 style="margin:0">${esc(it?codeTxt(it):(g[0].c.sopT||'Sin soporte'))}${esp&&!(it?.name||'').includes(esp+' mm')?` · ${esc(esp)} mm`:''}${gcol?` · ${esc(gcol)}`:''}</h3>
    <span class="muted">${g.length} corte(s) · ${g.reduce((s,x)=>s+num(x.c.qty),0)} piezas · ${ords} orden(es)${ords>1?' · <b>se optimizan juntas</b> (desmarca las que no quieras juntar)':''}</span><span class="grow"></span>
    <span class="muted small">Placa</span><input class="fi" style="width:80px" type="number" data-gp="w" value="${PW}"><span>×</span><input class="fi" style="width:80px" type="number" data-gp="h" value="${PH}"><span class="muted small">mm</span></div>
    <table class="t"><thead><tr><th style="width:34px"><input type="checkbox" data-a="cgall" ${sel.length===g.length?'checked':''}></th><th style="width:44px">Pieza</th><th style="width:80px">Orden</th><th>Cliente / trabajo</th><th>Etiqueta</th><th class="r" style="width:150px">Medida (mm)</th><th class="r" style="width:70px">Cant.</th></tr></thead><tbody>
    ${g.map(x=>`<tr data-id="${esc(x.o._id)}" class="${UI.cun.has(x.key)?'off':''}"><td class="c"><input type="checkbox" data-a="csel" data-k="${esc(x.key)}" ${UI.cun.has(x.key)?'':'checked'}></td><td class="c b">${nOf.get(x.key)||'—'}</td><td><button class="btn sm g" data-a="cutsopen">${esc(x.o.num)}</button></td><td><b>${esc(x.o.cli)}</b> <span class="muted small">${esc(x.o.work)}</span></td><td>${esc(x.c.l)}</td><td class="r b">${esc(x.c.w)} × ${esc(x.c.h)}</td><td class="r">${esc(x.c.qty)}</td></tr>`).join('')}</tbody></table>
    <div class="addrow"><button class="btn p" data-a="copt" ${sel.length?'':'disabled'}>${IC.cut}${UI.copt.has(k)?'Recalcular':'Optimizar placas'}</button><span class="grow"></span>
    <select class="fi" data-gsup style="max-width:220px"><option value="">Proveedor…</option>${sups.map(s=>`<option value="${esc(s._id)}" ${UI.cgsup[k]===s._id?'selected':''}>${esc(s.name)}</option>`).join('')}</select>
    <button class="btn b" data-a="cped" ${sel.length?'':'disabled'}>${IC.cart}Pedir cortadas (${sel.length})</button><button class="btn" data-a="ctal" ${sel.length?'':'disabled'} style="border-color:var(--orange);color:var(--orange)">${IC.cut}Cortar en taller</button><button class="btn" data-a="cxls" ${sel.length?'':'disabled'}>${IC.dl}Listado</button><button class="btn" data-a="cpdf" ${sel.length?'':'disabled'}>${IC.doc}PDF taller</button></div>${opt}</div>`}).join('')}
  else{const all=allCuts(['ped','taller']);if(!all.length){el.innerHTML='<div class="empty">No hay cortes en marcha. Aparecen aquí al pedirlos a un proveedor o mandarlos a cortar en taller.</div>';return}
   const groups={};for(const x of all){const k=x.c.st==='taller'?'Taller PICTO':(S.sups.get(x.c.sup)?.name||x.c.supT||'Proveedor sin indicar');(groups[k]=groups[k]||[]).push(x)}
   el.innerHTML=Object.keys(groups).sort().map(k=>{const g=groups[k].sort((a,b)=>gkey(a.c).localeCompare(gkey(b.c))||a.o.num-b.o.num);const byS={};for(const x of g){const s=catItem('sop',x.c.sop);const n=(s?s.ref:'?')+(x.c.esp?' '+x.c.esp+'mm':'')+(x.c.col?' '+x.c.col:'');byS[n]=(byS[n]||0)+num(x.c.qty)}
    return`<div class="card"><div class="vh" style="margin-bottom:8px"><h3 style="margin:0">${esc(k)}</h3><span class="muted">${Object.entries(byS).map(([n,q])=>`<span class="chip">${esc(n)}: ${q} pzs</span>`).join('')}</span><span class="grow"></span><button class="btn sm g" data-a="cokall" data-keys="${esc(g.map(x=>x.key).join(','))}">${IC.check}Marcar todo ${k==='Taller PICTO'?'cortado':'recibido'}</button></div>
    <table class="t"><thead><tr><th style="width:80px">Orden</th><th>Cliente / trabajo</th><th>Soporte</th><th>Etiqueta</th><th class="r">Medida (mm)</th><th class="r">Cant.</th><th>F. pedido</th><th style="width:260px"></th></tr></thead><tbody>
    ${g.map(x=>`<tr data-id="${esc(x.o._id)}"><td><button class="btn sm g" data-a="cutsopen">${esc(x.o.num)}</button></td><td><b>${esc(x.o.cli)}</b> <span class="muted small">${esc(x.o.work)}</span></td><td>${esc(catLbl('sop',x.c.sop,x.c.sopT))}${x.c.esp?' · '+esc(x.c.esp)+' mm':''}</td><td>${esc(x.c.l)}</td><td class="r b">${esc(x.c.w)} × ${esc(x.c.h)}</td><td class="r">${esc(x.c.qty)}</td><td>${fdate(x.c.dOrd)}</td>
    <td><span class="acts"><button class="btn sm" data-a="cpend" data-k="${esc(x.key)}">${IC.undo}A pendiente</button><button class="btn sm g" data-a="cok" data-k="${esc(x.key)}">${IC.check}${x.c.st==='taller'?'Cortada':'Recibida'}</button></span></td></tr>`).join('')}</tbody></table></div>`}).join('')}},
 async click(act,a){const t=UI.ct;if(act==='ctab'){UI.ct=a.dataset.t;LS.set('ct',UI.ct);return this.mount()}if(t==='libre')return CL.click(act,a);
  const card=a.closest('[data-g]');const k=card?.dataset.g;const grp=k?allCuts(['pend']).filter(x=>gkey(x.c)===k):[];const sel=grp.filter(x=>!UI.cun.has(x.key));
  if(act==='csel'){a.checked?UI.cun.delete(a.dataset.k):UI.cun.add(a.dataset.k);UI.copt.delete(k);return this.refresh()}
  if(act==='cgall'){grp.forEach(x=>a.checked?UI.cun.delete(x.key):UI.cun.add(x.key));UI.copt.delete(k);return this.refresh()}
  if(act==='copt'){UI.copt.add(k);return this.refresh()}
  if(act==='cxls'){const[PW,PH]=grpPlate(k);const r=pack(PW,PH,sel.map(x=>({w:num(x.c.w),h:num(x.c.h),q:num(x.c.qty),l:'#'+x.o.num})),UI.cut.k,UI.cut.m,UI.cut.rot);
   return exportX(`cortes_${catItem('sop',k.split('|')[0])?.ref||'soporte'}`,[...sel.map(x=>({Soporte:catLbl('sop',x.c.sop,x.c.sopT),'Espesor mm':x.c.esp,'Ancho mm':num(x.c.w),'Alto mm':num(x.c.h),Cantidad:num(x.c.qty),Orden:x.o.num,Cliente:x.o.cli,Etiqueta:x.c.l})),{Soporte:`Placas estimadas ${PW}×${PH}: ${r.sheets.length}`}])}
  if(act==='cpdf')return grpPdf(k,sel);
  if(act==='cped'||act==='ctal'){if(!sel.length||!needWrite())return;const sup=UI.cgsup[k]||'';if(act==='cped'&&!sup)return toast('Elige primero el proveedor al que se piden las placas cortadas.','err');
   const sp=S.sups.get(sup);const lbl=act==='cped'?`pedido a ${sp?.name}`:'para cortar en taller';
   if(!await ask(`${sel.length} corte(s) (${sel.reduce((s,x)=>s+num(x.c.qty),0)} piezas) se marcarán como ${lbl} y saldrán de pendientes.${act==='ctal'?' Se descargará el PDF con el plano de corte para el taller.':''} ¿Continuar?`,act==='cped'?'Marcar como pedido':'Mandar a taller'))return;
   if(act==='ctal')grpPdf(k,sel);
   const batch=uid();const byO={};for(const x of sel)(byO[x.o._id]=byO[x.o._id]||[]).push(x);
   for(const[oid,xs]of Object.entries(byO)){const o=getOrder(oid);if(!o)continue;const C=clone(o.cuts||[]);const ids=new Set(xs.map(x=>x.c.id));let q=0;const sopT=catLbl('sop',xs[0].c.sop,xs[0].c.sopT);
    for(const c of C)if(ids.has(c.id)){c.st=act==='cped'?'ped':'taller';c.sup=act==='cped'?sup:'';c.supT=act==='cped'?sp?.name||'':'';c.dOrd=todayISO();c.batch=batch;q+=num(c.qty)}
    const patch={cuts:C};if(act==='cped'){patch.peds=[...clone(o.peds||[]),{id:uid(),batch,sup,supT:sp?.name||'',desc:`Placas cortadas ${sopT}${xs[0].c.esp?' '+xs[0].c.esp+' mm':''}`,ref:'',qty:String(q),dOrd:todayISO(),dExp:'',dRec:'',st:'ped',notes:'Generado desde Cortes y placas',files:[]}]}
    await saveOrder(oid,patch,act==='cped'?`Cortes pedidos a ${sp?.name} (${q} pzs)`:`Cortes enviados a taller (${q} pzs)`)}
   UI.copt.delete(k);toast(act==='cped'?`Pedido registrado a ${sp?.name}. Aparece también en Pedidos externos.`:'Cortes enviados al taller.','ok');return}
  if(act==='cok'||act==='cpend'||act==='cokall'){const keys=act==='cokall'?a.dataset.keys.split(','):[a.dataset.k];const byO={};for(const kk of keys){const[oid,cid]=kk.split(':');(byO[oid]=byO[oid]||new Set()).add(cid)}
   if(act==='cokall'&&!await ask(`¿Marcar ${keys.length} corte(s) como recibidos/cortados?`,'Marcar'))return;
   for(const[oid,ids]of Object.entries(byO)){const o=getOrder(oid);if(!o)continue;const C=clone(o.cuts||[]);const P2=clone(o.peds||[]);const batches=new Set();
    for(const c of C)if(ids.has(c.id)){batches.add(c.batch);if(act==='cpend'){c.st='pend';c.sup='';c.supT='';c.dOrd='';c.batch=''}else c.st='ok'}
    for(const b of batches){if(!b)continue;const left=C.filter(c=>c.batch===b);const pi=P2.findIndex(p=>p.batch===b);if(pi<0)continue;
     if(!left.length)P2.splice(pi,1);else if(left.every(c=>c.st==='ok')){P2[pi].st='rec';P2[pi].dRec=todayISO()}}
    await saveOrder(oid,{cuts:C,peds:P2},act==='cpend'?'Cortes devueltos a pendiente':'Cortes recibidos / cortados')}return}}};
document.addEventListener('change',e=>{const t=e.target;if(t.matches('[data-gsup]')){UI.cgsup[t.closest('[data-g]').dataset.g]=t.value}
 if(t.matches('[data-gp]')){const k=t.closest('[data-g]').dataset.g;const cur=[...grpPlate(k)];cur[t.dataset.gp==='w'?0:1]=num(t.value);UI.cplate[k]=[...cur];UI.copt.delete(k);V.corte.refresh()}});

/* ================= Google Calendar y avisos por email ================= */
const GC='Google Calendar',GM='Gmail',APP_URL=window.PICTO_URL||'https://claude.ai/artifact/VTMvhwq2YRcsdUA3X7Eo3t';
const GKEYS=['due','days','cli','work','num','out','gcalCal','status','loc','addr'];
const gtimers={};
const evTitle=o=>[o.num,o.cli,o.work].map(x=>String(x??'').replace(/\s+/g,' ').trim()).filter(Boolean).join(' - ');
const calName=id=>(S.set.gcal?.cals||[]).find(c=>c.id===id)?.name||id;
function gcalTarget(o){const g=S.set.gcal||{};if(o.gcalCal==='none')return'';return o.gcalCal||g.byOut?.[o.out]||g.def||''}
function gcalWanted(o){const g=S.set.gcal||{};if(!g.on||o.status==='trash'||!o.due)return null;const cal=gcalTarget(o);return cal?{cal,date:o.due,days:daysOf(o),title:evTitle(o)}:null}
function evDesc(o){const ot=outOf(o.out);return[`Orden ${o.num}`,o.cli&&`Cliente: ${o.cli}`,o.work&&`Trabajo: ${o.work}`,ot&&`Salida: ${ot.name}`,(o.addr||o.loc)&&`Dirección: ${[o.addr,o.loc].filter(Boolean).join(', ')}`,o.contact&&`Contacto: ${[o.contact,o.phone].filter(Boolean).join(' · ')}`,o.notes&&`Notas: ${o.notes}`,`Ver en PICTO Órdenes: ${APP_URL}`].filter(Boolean).join('\n')}
function findId(p){if(!p||typeof p!=='object')return null;if(typeof p.id==='string')return p.id;if(typeof p.eventId==='string')return p.eventId;for(const k of['event','result','data'])if(p[k]){const r=findId(p[k]);if(r)return r}return null}
function mcpMsg(e,srv){const c=e?.code;if(window.PICTO_FB&&(c==='needs_reauth'||c==='server_not_connected'))return 'pulsa «Conectar Google» arriba a la derecha y vuelve a intentarlo';return c==='needs_reauth'?`vuelve a conectar ${srv} en Claude › Ajustes › Conectores`:c==='server_not_connected'?`conecta ${srv} en Claude › Ajustes › Conectores`:c==='not_in_manifest'||c==='approval_required'?`falta tu permiso para que la página use ${srv}`:c==='selection_required'?`elige qué cuenta de ${srv} usar`:c==='tool_error'?String(e.message||'error de Google').slice(0,160):c==='server_unavailable'?`${srv} no responde, inténtalo en un momento`:(c||e?.message||'error')}
function gcalSchedule(id){if(!S.set.gcal?.on)return;clearTimeout(gtimers[id]);gtimers[id]=setTimeout(()=>gcalSync(id),1200)}
const rawSave=(id,patch)=>enqueue('orders/'+id,()=>S.db.doc('orders/'+id).update(patch));
/* --- sincronización en los dos sentidos (web propia) ---
   o.gev.date / o.gev.days / o.gev.cal = lo último que quedó igual en los dos sitios. Comparando con eso se sabe quién ha cambiado. */
const GTZ='Europe/Madrid',G2=!!window.PICTO_FB,gbusy=new Set(),gcache=new Map(),gsince={},gretry={};
const evDate=ev=>String(ev?.start?.date||ev?.start?.dateTime||'').slice(0,10);
// días que ocupa el evento en Google (en los de día completo, la fecha final de Google es el día siguiente al último)
function evDays(ev){const a=evDate(ev);if(!a)return 1;const z=String(ev.end?.date||ev.end?.dateTime||'');if(!z)return 1;
 const n=Math.round((Date.parse(z.slice(0,10))-Date.parse(a))/864e5);return Math.max(1,ev.start.date||z.slice(11,16)==='00:00'?n:n+1)}
// mueve el evento de día conservando su hora; la duración solo cambia si se ha cambiado en la orden
function evMove(ev,date,days){
 if(ev.start.dateTime){const h=x=>x.slice(10,19),t=(d,x)=>({dateTime:d+x,timeZone:GTZ});const hs=h(ev.start.dateTime),he=h(ev.end.dateTime);const mid=he.slice(1,6)==='00:00';
  const z=dayAdd(date,mid?days:days-1);return{start:t(date,hs),end:t(z,z===date&&he<=hs?'T23:59:00':he)}}
 return{start:{date},end:{date:dayAdd(date,days)}}}
function gcalAll(){const g=S.set.gcal||{};const c=new Set([g.def,...Object.values(g.byOut||{})]);for(const o of S.orders.values()){c.add(o.gev?.cal);c.add(o.gcalCal)}c.delete('none');return[...c].filter(Boolean)}
// busca el evento en su calendario y, si no está, en los demás (por si se ha pasado a otro). null = borrado
async function gcalFind(gev){for(const cal of new Set([gev.cal,...gcalAll()])){
  try{const ev=(await S.mcp.callTool(GC,'get_event',{calendarId:cal,eventId:gev.id}))?.payload;if(ev?.id&&ev.status!=='cancelled'){const x={...ev,cal};gcache.set(gev.id,x);return x}}
  catch(e){if(e?.status===404||e?.status===410||(e?.status===403&&cal!==gev.cal))continue;throw e}}
 return null}
// qué hay que cambiar en la orden según el evento real de Google
function gcalDiff(o,ev){const b=o.gev,d=evDate(ev),p={},w=[];
 if(ev.cal!==b.cal){p.gcalCal=gcalTarget({...o,gcalCal:''})===ev.cal?'':ev.cal;w.push(`pasada a «${calName(ev.cal)}»`)}
 if(d&&d!==b.date&&o.due&&o.due!==d&&(o.due===b.date||Date.parse(ev.updated)>(o.upd||0))){p.due=d;w.push(`fecha ${fdate(o.due)} → ${fdate(d)}`)}
 const ed=evDays(ev),od=daysOf(o),bd=b.days||1;
 if(ed!==bd&&ed!==od&&(od===bd||Date.parse(ev.updated)>(o.upd||0))){p.days=ed;w.push(`duración ${od} → ${ed} ${ed===1?'día':'días'}`)}
 const due=p.due||o.due;return{p,w,gev:{...b,cal:ev.cal,date:d===due?d:b.date,days:ed===(p.days||od)?ed:bd,del:null,err:null}}}
async function gcalLock(id){try{return(await S.db.doc('locks/gcal-'+id).acquire({holder:S.tab,ttlMs:20000})).acquired}catch{return false}}
async function gcalFresh(id){const d=await S.db.doc('orders/'+id).get({source:'server'});return d.exists?{...d.data(),_id:id}:null}
async function gcalApply(o,ev){const{p,w,gev}=gcalDiff(o,ev);
 if(w.length){await saveOrder(o._id,{...p,gev},'Google Calendar: '+w.join(', '));toast(`Orden ${o.num}: ${w.join(', ')} (desde Google Calendar).`,'ok')}
 else if(gev.date!==o.gev.date||gev.days!==o.gev.days||o.gev.del||o.gev.err)await rawSave(o._id,{gev});
 return{...o,...p,gev}}
// Google → web: un evento ha cambiado
async function gcalFromGoogle(id){if(gbusy.has(id))return;gbusy.add(id);
 try{if(!await gcalLock(id))return;const o=await gcalFresh(id);if(!o?.gev?.id||!['active','bill'].includes(o.status))return;
  const ev=await gcalFind(o.gev);
  if(!ev){if(!o.gev.del){await rawSave(id,{gev:{del:Date.now()}});toast(`El evento de la orden ${o.num} se ha borrado en Google Calendar. La orden no se ha tocado.`,'err')}return}
  const n=await gcalApply(o,ev);if(n.due!==n.gev.date||daysOf(n)!==n.gev.days)gcalSchedule(id)}
 finally{gbusy.delete(id)}}
let gpull=false;
let gst={t:0,msg:'',err:false};
function gcalSay(msg,err){gst={t:Date.now(),msg,err:!!err};gcalStat()}
function gcalStat(){const e=$('#gcst');if(!e)return;const h=gst.t?new Date(gst.t).toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'}):'';
 e.textContent=gst.t?`Google Calendar: ${gst.msg} (${h})`:'Google Calendar: sin comprobar todavía';e.style.color=gst.err?'var(--red)':''}
function gcalWhy(){return!S.set.gcal?.on?'desactivado en Ajustes':!S.mcp?'no disponible':S.canWrite===false?'tu acceso es de solo lectura':!navigator.onLine?'sin conexión a internet':!window.PICTO_GOK?.()?'sin conectar, pulsa «Conectar Google»':!S.ready?'esperando a la base de datos':!gcalAll().length?'no hay calendarios elegidos en Ajustes':''}
async function gcalNow(){if(!window.PICTO_GOK?.()&&window.PICTO_GASK){try{await window.PICTO_GASK()}catch{}}
 for(const k in gretry)delete gretry[k];for(let i=0;gpull&&i<40;i++)await sleep(500);for(const k in gsince)delete gsince[k];await gcalPull();toast('Google Calendar: '+gst.msg,gst.err?'err':'ok')}
async function gcalPull(){if(!G2||gpull)return;const why=gcalWhy();if(why){gcalSay(why,true);return}gpull=true;
 try{const ok=new Set(),bad=[];let nc=0;
  for(const cal of gcalAll()){const old=Date.now()-25*864e5;const min=Math.max(gsince[cal]||0,old);
   try{const r=(await S.mcp.callTool(GC,'list_events',{calendarId:cal,updatedMin:new Date(min).toISOString()})).payload;ok.add(cal);
    for(const e of r.items){const c=gcache.get(e.id);if(e.status==='cancelled'&&c&&c.status!=='cancelled'&&c.cal!==cal)continue;gcache.set(e.id,{...e,cal})}
    if(r.updated)gsince[cal]=Date.parse(r.updated)-120000}
   catch(e){if(e?.code==='needs_reauth'){gcalSay('sin conectar, pulsa «Conectar Google»',true);return}console.warn('Calendar',cal,e);bad.push(`${calName(cal)}: ${mcpMsg(e,GC)}`)}}
  const act=[...S.orders.values()].filter(o=>['active','bill'].includes(o.status));
  for(const o of act){const g=o.gev;if(!g)continue;const ev=g.id&&gcache.get(g.id);
   // enlaces anteriores a la duración: se lee una vez el evento para traer los días que ya tenga en Google
   const old=g.id&&!ev&&!g.del&&g.days===undefined&&ok.has(g.cal);
   if(old||ev&&(ev.status==='cancelled'?!g.del:(evDate(ev)!==g.date||evDays(ev)!==g.days||ev.cal!==g.cal||g.del))){try{await gcalFromGoogle(o._id);nc++}catch(e){console.warn(e);bad.push(`orden ${o.num}: ${mcpMsg(e,GC)}`)}continue}
   // web → Google: cambios que no llegaron a subirse (p. ej. Google estaba sin conectar)
   const w=gcalWanted(o);const pend=g.err||(g.id&&(w?w.date!==g.date||w.days!==(g.days||1)||(!g.del&&(w.cal!==g.cal||w.title!==g.title)):!g.del));
   if(pend&&(!g.id||ok.has(g.cal))&&Date.now()-(gretry[o._id]||0)>6e5){gretry[o._id]=Date.now();await gcalSync(o._id);nc++}}
  const sin=act.filter(o=>o.status==='active'&&!o.gev?.id&&gcalWanted(o)).map(o=>o.num);
  if(bad.length)gcalSay('error en '+bad.join(' · '),true);
  else gcalSay(`al día, ${act.filter(o=>o.gev?.id).length} órdenes enlazadas${nc?`, ${nc} actualizadas`:''}${sin.length?`; sin enlazar: ${sin.join(', ')}`:''}`)}
 catch(e){console.warn(e);gcalSay('error: '+mcpMsg(e,GC),true)}
 finally{gpull=false}}
if(G2){setInterval(gcalPull,30000);setTimeout(gcalPull,6000);addEventListener('focus',gcalPull);addEventListener('picto-google',()=>{for(const k in gretry)delete gretry[k];gcalPull()});document.addEventListener('visibilitychange',()=>{if(!document.hidden)gcalPull()})}
async function gcalSync(id,manual){if(gbusy.has(id)){setTimeout(()=>gcalSync(id,manual),1500);return}gbusy.add(id);try{await gcalPush(id,manual)}finally{gbusy.delete(id)}}
async function gcalPush(id,manual){let o=getOrder(id);if(!o)return;let want=gcalWanted(o);let cur=o.gev?.id?o.gev:null;
 if(!want&&!cur){if(o.gev?.err)await rawSave(id,{gev:null});return}
 if(want&&cur&&cur.date===want.date&&(cur.days||1)===want.days&&(cur.del||(cur.cal===want.cal&&cur.title===want.title))&&!o.gev.err&&!manual)return;
 if(!S.mcp){if(manual)toast('Google Calendar no está disponible en esta vista.','err');return}
 try{const r=await S.db.doc('locks/gcal-'+id).acquire({holder:S.tab,ttlMs:20000});if(!r.acquired){setTimeout(()=>gcalSync(id,manual),4000);return}}catch{}
 try{let live=null;
  if(G2&&cur){live=await gcalFind(cur);
   // si mientras tanto se movió en Google, primero se recoge ese cambio para no pisarlo
   if(live&&want){o=await gcalApply({...o,_id:id},live);want=gcalWanted(o);cur=o.gev}
   if(!live)cur=null;else if(!want)cur={...cur,cal:live.cal}}
  let gev=cur?{...cur,err:null,del:null}:null;
  if(cur&&(!want||cur.cal!==want.cal)){try{await S.mcp.callTool(GC,'delete_event',{calendarId:cur.cal,eventId:cur.id,notificationLevel:'NONE'})}catch(e){if(e?.code!=='tool_error'||e?.status===403)throw e}gev=null}
  if(want){const o2=getOrder(id)||o;const body={calendarId:want.cal,summary:want.title,allDay:true,startTime:want.date+'T00:00:00',endTime:dayAdd(want.date,want.days)+'T00:00:00',description:evDesc(o2),location:[o2.addr,o2.loc].filter(Boolean).join(', '),notificationLevel:'NONE'};
   if(live)body.times=evMove(live,want.date,want.days);
   if(gev){try{await S.mcp.callTool(GC,'update_event',{...body,eventId:gev.id})}catch(e){if(G2?(e?.status===404||e?.status===410):e?.code==='tool_error')gev=null;else throw e}}
   if(!gev){const r=await S.mcp.callTool(GC,'create_event',{...body,useDefaultReminders:false});const eid=findId(r?.payload);if(!eid)throw{code:'tool_error',message:'Google no devolvió el identificador del evento'};gev={id:eid}}
   gev={...gev,cal:want.cal,date:want.date,days:want.days,title:want.title,t:Date.now(),by:S.me,err:null,del:null}}
  await rawSave(id,{gev:gev||null});if(manual)toast(gev?`Evento en «${calName(gev.cal)}» el ${spanTxt(gev.date,gev.days||1)}.`:'Evento quitado del calendario.','ok')}
 catch(e){console.warn(e);const m=mcpMsg(e,GC);const same=o.gev?.err===m;await rawSave(id,{gev:{...(o.gev||{}),err:m,t:Date.now()}});if(manual||!same)toast(`Google Calendar (orden ${o.num}): ${m}`,'err')}}
async function gcalDeleteFor(o){if(!o?.gev?.id||!S.mcp)return;try{await S.mcp.callTool(GC,'delete_event',{calendarId:o.gev.cal,eventId:o.gev.id,notificationLevel:'NONE'})}catch(e){if(e?.code!=='tool_error')console.warn(e)}}
function gcalStatus(o){const g=S.set.gcal||{};if(!g.on)return'<span class="muted small">Sincronización con Google Calendar desactivada (Ajustes).</span>';
 const t=gcalTarget(o);const ev=o.gev;
 if(ev?.err)return`<span style="color:var(--red)" class="small"><b>No sincronizado:</b> ${esc(ev.err)}</span> <button class="btn sm" data-a="gcsync">Reintentar</button>`;
 if(ev?.id&&ev.del)return`<span class="small" style="color:var(--red)">El evento se borró en Google Calendar.</span> <button class="btn sm" data-a="gcsync">Volver a crearlo</button>`;
 if(ev?.id)return`<span class="small" style="color:var(--green)">✓ En «${esc(calName(ev.cal))}» el ${spanTxt(ev.date,ev.days||1)}</span> <button class="btn sm ghost" data-a="gcsync">Sincronizar</button>`;
 if(!o.due)return'<span class="muted small">Se creará el evento al poner fecha de salida.</span>';
 if(!t)return'<span class="muted small">Sin calendario elegido.</span>';
 return`<span class="muted small">Pendiente de crear en «${esc(calName(t))}».</span> <button class="btn sm" data-a="gcsync">Crear ahora</button>`}
function gcalSelect(attr,cur,o){const g=S.set.gcal||{};const auto=o?gcalTarget({...o,gcalCal:''}):'';
 return`<select class="fi" ${attr}><option value="">Automático${auto?' ('+esc(calName(auto))+')':' (según tipo de salida)'}</option>${(g.cals||[]).map(c=>`<option value="${esc(c.id)}" ${cur===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}<option value="none" ${cur==='none'?'selected':''}>No poner en el calendario</option></select>`}
/* --- email de nueva orden --- */
/* --- avisos por email según la situación --- */
const NEV=[['new','Nueva orden creada','Se ha creado la orden'],['design','Cambio de estado de diseño','Ha cambiado el estado de diseño'],['files','Archivo o enlace añadido','Se han añadido archivos o enlaces'],
 ['pend_env','Pendiente de envío','La orden está terminada y PENDIENTE DE ENVÍO'],['pend_ent','Pendiente de entrega','La orden está terminada y PENDIENTE DE ENTREGA'],['pend_rec','Pendiente de recogida','La orden está terminada y PENDIENTE DE RECOGIDA'],
 ['done_env','Enviado','La orden se ha ENVIADO'],['done_ent','Entregado','La orden se ha ENTREGADO'],['done_rec','Recogido por el cliente','El cliente ha RECOGIDO la orden'],
 ['bill','Pasa a pendiente de facturar','La orden pasa a PENDIENTE DE FACTURAR'],['hist','Facturada · pasa al historial','La orden se ha FACTURADO y pasa al HISTORIAL'],['ped_rec','Material externo recibido','Se ha RECIBIDO material de un proveedor externo'],['rev','Facturadas · pendientes de revisar','Órdenes FACTURADAS, PENDIENTES DE REVISAR antes de enviar las facturas'],['revok','Facturas revisadas · se pueden enviar','Facturas REVISADAS: ya se pueden enviar al cliente'],['nent','Nota de entrega solicitada','Se necesita una NOTA DE ENTREGA IMPRESA de este trabajo']];
function notifCfg(ev){const n=S.set.notif?.[ev];if(n)return n;if(ev==='new'&&S.set.mail)return{on:!!S.set.mail.on,to:S.set.mail.to||[]};if(ev==='nent'||ev==='revok')return{on:true,to:['admin@picto.es']};if(ev==='rev')return{on:true,to:['info@picto.es']};return{on:false,to:[]}}
function notify(ev,id,extra={}){const c=notifCfg(ev);if(!c.on||!(c.to||[]).length)return;setTimeout(()=>sendMail(ev,id,extra),400)}
async function sendMail(ev,id,extra={},test){const c=notifCfg(ev);const to=(c.to||[]).filter(x=>x&&!(extra.skip||[]).includes(x));const def=NEV.find(x=>x[0]===ev)||NEV[0];
 if(!to.length)return toast(`Añade algún correo para «${def[1]}».`,'err');if(!S.mcp)return toast('Gmail no está disponible en esta vista.','err');
 const o=test?{num:'0000',cli:'Cliente de prueba',work:'Prueba de aviso',out:outs()[0]?.id,due:todayISO(),phase:firstPhase(),des:dstates()[0]?.id,notes:'Correo de prueba de PICTO Órdenes.',lines:[]}:(extra.o||getOrder(id)||await waitOrder(id));if(!o)return;
 const ot=outOf(o.out),ph=phaseOf(o.phase),ds=dsOf(o.des),d=o.disp||{};
 const rows=[['Nº de orden',o.num],['Cliente',o.cli],['Subcódigo',o.csub],['Trabajo',o.work],['Contacto',[o.contact,o.phone,o.email].filter(Boolean).join(' · ')],['Tipo de salida',ot?.name],['Localidad',o.loc],['Dirección',o.addr],['Fecha prevista de salida',spanTxt(o.due,daysOf(o))],['Urgente',o.urg?'SÍ':''],['Fase',ph?.name],['Estado de diseño',ds?.name],['Ruta en el servidor',o.path],['Notas',o.notes]];
 const ex=[];if(extra.from||extra.to)ex.push(['Diseño',`${extra.from||'—'} → ${extra.to||'—'}`]);if(extra.names)ex.push(['Añadido',extra.names]);
 if(ev.endsWith('_env')||(ev.startsWith('done')&&d.carrier))ex.push(['Transportista',d.carrier],['Nº de seguimiento',d.tracking],['Bultos',d.bultos],['Dimensiones',d.dims],['Peso',d.peso&&d.peso+' kg'],['Fecha de envío',fdate(d.date)]);
 if(ev==='done_ent'||ev==='done_rec')ex.push(['Fecha',fdate(d.date)],[ev==='done_rec'?'Recogido por':'Entregado por',d.who]);if(d.notes&&ev.startsWith('done'))ex.push(['Observaciones de salida',d.notes]);
 if(extra.ped){const p=extra.ped;ex.push(['Proveedor',p.supT],['Material recibido',p.desc],['Medidas',p.size],['Cantidad',p.qty],['Fecha de pedido',fdate(p.dOrd)],['Fecha de recepción',fdate(p.dRec)])}
 if(extra.note)ex.push(['Comentario',extra.note]);ex.push([ev==='nent'?'La pide':'Aviso enviado por',nm(S.me)]);
 const clean=a=>a.filter(r=>r[1]!==undefined&&r[1]!==''&&r[1]!==null&&r[1]!==0);const R1=clean(ex),R2=clean(rows);
 const L=(o.lines||[]).map((l,i)=>[l.code||l.ref||`Material ${i+1}`,[l.desc,l.uds&&l.uds+' uds',num(l.w)&&num(l.h)&&`${l.w}×${l.h} cm`].filter(Boolean).join(' · ')]);
 const subject=`${test?'[Prueba] ':''}[PICTO] ${def[1]} · ${[o.num,o.cli,o.work].filter(Boolean).join(' - ')}${o.urg?' (URGENTE)':''}`;
 const td='style="padding:6px 10px;border-bottom:1px solid #e4e2ea;vertical-align:top"';const tbl=rs=>`<table style="border-collapse:collapse;width:100%;max-width:640px;border:1px solid #e4e2ea">${rs.map(([k,v])=>`<tr><td ${td} width="170"><b>${esc(k)}</b></td><td ${td}>${esc(v).replace(/\n/g,'<br>')}</td></tr>`).join('')}</table>`;
 const html=`<div style="font-family:Arial,sans-serif;font-size:14px;color:#1d1b24"><div style="background:#7351B5;color:#fff;padding:12px 16px;border-radius:8px 8px 0 0"><b style="font-size:17px">PICTO · ${esc(def[2])}</b><div style="font-size:15px;margin-top:2px">Orden ${esc(o.num)} · ${esc(o.cli||'')}</div></div>
 ${tbl(R1)}<h3 style="color:#7351B5;margin:16px 0 6px">Datos de la orden</h3>${tbl(R2)}
 ${L.length?`<h3 style="color:#7351B5;margin:16px 0 6px">Materiales</h3><ul>${L.map(([a,b])=>`<li><b>${esc(a)}</b> ${esc(b)}</li>`).join('')}</ul>`:''}
 <p><a href="${APP_URL}" style="background:#4CAF50;color:#fff;padding:8px 14px;border-radius:6px;text-decoration:none;font-weight:bold">Abrir PICTO Órdenes</a></p></div>`;
 const body=`${def[2]} · Orden ${o.num}\n\n`+R1.map(([k,v])=>`${k}: ${v}`).join('\n')+'\n\nDatos de la orden:\n'+R2.map(([k,v])=>`${k}: ${v}`).join('\n')+(L.length?'\n\nMateriales:\n'+L.map(([a,b])=>`- ${a} ${b}`).join('\n'):'')+`\n\nAbrir PICTO Órdenes: ${APP_URL}`;
 try{await S.mcp.callTool(GM,'send_message',{to,subject,htmlBody:html,body});toast(`Aviso «${def[1]}» enviado a ${to.length} correo(s).`,'ok');if(!test&&id){const cur=getOrder(id);const ml=[...((cur?.mails)||[]).slice(-19),{ev,t:Date.now(),by:S.me,n:to.length}];await rawSave(id,{mails:ml})}return true}
 catch(e){console.warn(e);toast(`No se pudo enviar el aviso «${def[1]}»: ${mcpMsg(e,GM)}`,'err')}}
/* --- nota de entrega: se pide por email a administración y queda marcada en la orden (o.nent), solo si el email ha salido --- */
const nentOn=o=>!!o?.nent?.t,nentTxt=o=>`Nota de entrega pedida el ${fdt(o.nent.t)} por ${nm(o.nent.by)}${o.nent.note?' · '+o.nent.note:''}`;
const nentTag=o=>nentOn(o)?`<span class="netag" title="${esc(nentTxt(o))}">${IC.check}NE</span>`:'';
const nentBusy=new Set();
const nentBtn=o=>o.status==='trash'?'':nentOn(o)?`<button class="btn nent on" data-a="nent" title="${esc(nentTxt(o))}">${IC.check}<span class="lbl">Nota pedida · ${esc(fdt(o.nent.t).replace(/\/\d{4},?/,''))}</span></button>`:`<button class="btn nent" data-a="nent" title="Pedir a administración la nota de entrega impresa">${IC.doc}<span class="lbl">Pedir nota de entrega</span></button>`;
function nentAsk(id){const o=getOrder(id);if(!o||!needWrite()||nentBusy.has(id))return;const c=notifCfg('nent'),on=nentOn(o);
 if(!c.on||!(c.to||[]).length)return toast('El aviso «Nota de entrega solicitada» está desactivado o sin correo en Ajustes › Avisos por email.','err');
 const d=$('#dlg'),b=$('#dbox');b.innerHTML=`<p><b>${on?'La nota de entrega ya está pedida':'Pedir nota de entrega'} · orden ${esc(o.num)}</b></p>${on?`<p class="small">${esc(nentTxt(o))}</p>`:''}<p class="small muted">Se enviará un email a ${esc(c.to.join(', '))} para que la impriman.</p>
 <textarea class="fi" id="neNote" rows="2" maxlength="300" style="width:100%" placeholder="Comentario (opcional). Ej.: 2 copias, sale a las 12"></textarea><div class="acts" style="margin-top:12px;flex-wrap:wrap">${on?'<button class="btn" data-r="2" style="color:var(--red)">Quitar la marca</button>':''}<button class="btn" data-r="0">Cancelar</button><button class="btn p" data-r="1">${on?'Volver a pedir':'Enviar petición'}</button></div>`;
 d.hidden=false;const f=async e=>{const r=e.target.closest('[data-r]');if(!r&&e.target!==d)return;const note=$('#neNote').value.trim(),v=r?.dataset.r;d.hidden=true;d.removeEventListener('click',f);
  if(v==='2')return saveOrder(id,{nent:null},'Quitada la marca de nota de entrega pedida');if(v!=='1')return;
  nentBusy.add(id);try{if(window.PICTO_GOK&&!window.PICTO_GOK()&&window.PICTO_GASK){try{await window.PICTO_GASK()}catch{}}
   if(await sendMail('nent',id,{note}))await saveOrder(id,{nent:{t:Date.now(),by:S.me||'',note}},`Nota de entrega pedida a ${c.to.join(', ')}${note?': '+note:''}`)}finally{nentBusy.delete(id)}};
 d.addEventListener('click',f);setTimeout(()=>$('#neNote')?.focus(),30)}
/* --- salida: envío / entrega / recogida --- */
const DMODE={env:{n:'envío',P:'Pendiente de envío',D:'Enviado',btn:'Marcar como enviado',ic:'truck',c:'#FB8C00'},ent:{n:'entrega',P:'Pendiente de entrega',D:'Entregado',btn:'Marcar como entregado',ic:'box',c:'#FB8C00'},rec:{n:'recogida',P:'Pendiente de recogida',D:'Recogido',btn:'Marcar como recogido',ic:'users',c:'#FB8C00'}};
function modeOf(o){const t=outOf(o.out);if(!t)return'';if(t.mode!==undefined)return t.mode;const n=norm(t.name);return n.includes('recog')?'rec':n.includes('envi')||n.includes('transp')?'env':n.includes('entreg')?'ent':''}
const dispPending=o=>o.status==='active'&&phaseOf(o.phase)?.final&&!!modeOf(o)&&o.disp?.st!=='done';
const dispDone=o=>!!modeOf(o)&&o.disp?.st==='done';
function phaseHook(id,newPhase){const o=getOrder(id);if(!o)return;const was=phaseOf(o.phase)?.final,now=phaseOf(newPhase)?.final;if(now&&!was){const m=modeOf(o);if(m&&o.disp?.st!=='done')notify('pend_'+m,id)}}
function dispBtn(o){const m=modeOf(o);if(!m||o.status!=='active')return'';const D=DMODE[m];
 if(o.disp?.st==='done')return`<button class="dsp ok" data-a="disp" title="${esc(D.D)} ${fdate(o.disp.date)||fd(o.disp.doneAt)}${o.disp.carrier?' · '+esc(o.disp.carrier):''}">${IC[D.ic]}</button>`;
 if(!phaseOf(o.phase)?.final)return`<button class="dsp pre" data-a="disp" title="${esc(D.n[0].toUpperCase()+D.n.slice(1))}: pulsa para rellenar los datos o marcarlo como completado">${IC[D.ic]}</button>`;
 return`<button class="dsp pend" data-a="disp" title="${esc(D.P)}: pulsa para gestionar">${IC[D.ic]}</button>`}
function openDisp(id){modalOpen({id,size:'',light:true,html:()=>{const o=getOrder(id);if(!o)return`<div class="mhead"><h2>Orden no encontrada</h2><span class="grow"></span>${closeX}</div>`;const m=modeOf(o);
 if(!m)return`<div class="mhead"><h2>Salida</h2><span class="grow"></span>${closeX}</div><div class="mbody"><p>El tipo de salida «${esc(outOf(o.out)?.name||'')}» no tiene gestión de envío, entrega o recogida (se configura en Ajustes › Tipos de salida).</p></div>`;
 const D=DMODE[m],d=o.disp||{},done=d.st==='done';const di=(f,l,t='text',ph='',cls='')=>fld(l,`<input class="fi" data-f="disp.${f}" type="${t}" value="${esc(d[f]??'')}" placeholder="${ph}" ${f==='carrier'?'list="dl-carriers"':''}>`,cls);
 const carriers=[...S.sups.values()].filter(s=>(s.specs||[]).includes('Transporte')).map(s=>s.name);
 return`<div class="mhead"><span class="onum">${esc(o.num)}</span><div><div class="ocli">${esc(o.cli||'')}</div><div class="owork">${esc(o.work)}</div></div><span class="grow"></span>
 <span class="tag" style="background:${done?'var(--green)':'var(--orange)'}">${done?esc(D.D):esc(D.P)}</span>${closeX}</div>
 <div class="mbody ed"><div class="fgrid" style="grid-template-columns:repeat(2,minmax(0,1fr))">
 ${m==='env'?`${di('carrier','Transportista','text','Agencia / transportista')}<datalist id="dl-carriers">${carriers.map(c=>`<option value="${esc(c)}">`).join('')}</datalist>${di('tracking','Nº de seguimiento')}
  ${di('bultos','Número de bultos','number','1')}${di('peso','Peso total (kg)','number','')}${di('dims','Dimensiones de los bultos','text','Ej.: 2 × 120×80×15 cm','s2')}${di('date','Fecha de envío','date')}${di('cost_ref','Referencia / albarán')}`
 :`${di('date',m==='rec'?'Fecha de recogida':'Fecha de entrega','date')}${di('who',m==='rec'?'Recogido por (nombre)':'Entregado por','text',m==='rec'?'Persona que recoge':'Operario')}${m==='ent'?di('bultos','Número de bultos','number',''):''}`}
 ${fld('Observaciones',`<textarea class="fi" data-f="disp.notes">${esc(d.notes)}</textarea>`,'s2')}</div>
 ${o.addr||o.loc?`<p class="muted small" style="margin-top:10px">${IC.pin} ${esc([o.addr,o.loc].filter(Boolean).join(', '))}</p>`:''}
 ${done?`<p class="small" style="color:var(--green);margin-top:8px">✓ ${esc(D.D)} · marcado ${fdt(d.doneAt)} por ${esc(nm(d.doneBy))}. ${phaseOf(o.phase)?.final?'La orden queda en rojo lista para pasar a facturar (check azul).':'Cuando la orden pase a la fase final podrás pasarla a facturar directamente.'}</p>`:''}</div>
 <div class="mfoot">${done?`<button class="btn" data-a="dispundo">${IC.undo}Volver a pendiente</button>`:''}<span class="grow"></span><button class="btn" data-a="mclose">Cerrar</button>${done?'':`<button class="btn g" data-a="dispdone">${IC.check}${esc(D.btn)}</button>`}</div>`}})}
async function dispDoneAct(id,undo){const o=getOrder(id);if(!o)return;const m=modeOf(o);if(!m)return;const D=DMODE[m];
 if(undo){if(!await ask(`¿Volver a dejar la orden ${o.num} como ${D.P.toLowerCase()}?`,'Volver a pendiente'))return;return saveOrder(id,{disp:{st:'pend'}},`${D.D} deshecho`)}
 if(!await ask(`¿Marcar la orden ${o.num} como ${D.D.toLowerCase()}? Se enviará el aviso por email.`,D.btn))return;
 await saveOrder(id,{disp:{st:'done',mode:m,doneAt:Date.now(),doneBy:S.me,date:o.disp?.date||todayISO()}},`${D.D}${o.disp?.carrier?' con '+o.disp.carrier:''}`);notify('done_'+m,id);toast(`Orden ${o.num}: ${D.D.toLowerCase()}. Ya puedes pasarla a facturar.`,'ok')}
async function gcalLoadCals(){if(!S.mcp)return toast('Google Calendar no está disponible en esta vista.','err');
 try{const r=await S.mcp.callTool(GC,'list_calendars',{pageSize:100});const cs=(r?.payload?.calendars||[]).map(c=>({id:c.id,name:c.summary||c.id}));if(!cs.length)return toast('No se encontraron calendarios en tu cuenta de Google.','err');
  const g=S.set.gcal||{};saveSettings({gcal:{...g,cals:cs}});toast(`${cs.length} calendarios cargados.`,'ok')}catch(e){toast('Google Calendar: '+mcpMsg(e,GC),'err')}}

/* ================= Google Drive: archivos y copias automáticas ================= */
const GD='Google Drive';
const driveCfg=()=>S.set.drive||{};
const driveOn=()=>!!(driveCfg().on&&driveCfg().orders&&S.mcp);
const safeName=s=>String(s||'').replace(/[\/\\:*?"<>|]+/g,'-').replace(/\s+/g,' ').trim().slice(0,120)||'Orden';
const blobToB64=b=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]||'');r.onerror=rej;r.readAsDataURL(b)});
async function driveContent(blob,name,type){if(S.fileArgs===undefined){try{S.fileArgs=!!(await S.mcp.listTools())?.fileArgs}catch{S.fileArgs=false}}
 if(S.fileArgs)return{$file:{data:blob,name,type}};if(blob.size>700*1024)throw{code:'too_big',message:`${name} es demasiado grande para subirlo a Drive desde aquí (máx. 700 KB en esta vista)`};return await blobToB64(blob)}
const EXT_MIME={pdf:'application/pdf',ai:'application/postscript',eps:'application/postscript',ps:'application/postscript',psd:'image/vnd.adobe.photoshop',svg:'image/svg+xml',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',gif:'image/gif',webp:'image/webp',tif:'image/tiff',tiff:'image/tiff',heic:'image/heic',bmp:'image/bmp',zip:'application/zip',rar:'application/vnd.rar','7z':'application/x-7z-compressed',dxf:'image/vnd.dxf',dwg:'image/vnd.dwg',doc:'application/msword',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',xls:'application/vnd.ms-excel',xlsx:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',ppt:'application/vnd.ms-powerpoint',pptx:'application/vnd.openxmlformats-officedocument.presentationml.presentation',txt:'text/plain',csv:'text/csv',mp4:'video/mp4',mov:'video/quicktime',mp3:'audio/mpeg'};
const mimeOf=f=>f.type||EXT_MIME[fext(f.name).toLowerCase()]||'application/octet-stream';
const folderTitle=o=>safeName(`${o.num} ${String(o.cli||'').trim()}${o.work?' - '+String(o.work).trim():''}`);
async function findOrderFolder(o){try{const r=await S.mcp.callTool(GD,'search_files',{query:`parentId = '${driveCfg().orders}' and mimeType = 'application/vnd.google-apps.folder' and title contains '${String(o.num).replace(/'/g,"\\'")}' and trashed = false`,excludeContentSnippets:true,pageSize:20});
 const fs=r?.payload?.files||[];return fs.find(f=>String(f.title).startsWith(o.num+' ')||String(f.title).startsWith(o.num+'-')||String(f.title)===String(o.num))||null}catch(e){console.warn(e);return null}}
async function orderFolder(id){let o=getOrder(id);if(o?.drv?.id)return o.drv.id;const lk=S.db.doc('locks/drv-'+id);
 for(let i=0;i<10;i++){let ok=true;try{ok=(await lk.acquire({holder:S.tab,ttlMs:30000})).acquired}catch{}if(ok)break;await sleep(1500);o=getOrder(id);if(o?.drv?.id)return o.drv.id}
 o=getOrder(id);if(o?.drv?.id)return o.drv.id;
 let f=await findOrderFolder(o);
 if(!f){const r=await S.mcp.callTool(GD,'create_file',{title:folderTitle(o),contentMimeType:'application/vnd.google-apps.folder',parentId:driveCfg().orders});f=r?.payload||{}}
 if(!f.id)throw{code:'tool_error',message:'Drive no devolvió la carpeta'};await rawSave(id,{drv:{id:f.id,url:f.viewUrl||`https://drive.google.com/drive/folders/${f.id}`}});return f.id}
async function driveUpload(id,file){const folder=await orderFolder(id);const type=mimeOf(file);
 if(S.fileArgs===undefined){try{S.fileArgs=!!(await S.mcp.listTools())?.fileArgs}catch{S.fileArgs=false}}
 const tries=[];if(S.fileArgs&&file.size<=16*1048576)tries.push({$file:{data:file,name:file.name,type}},{$file:{data:file,name:'archivo.bin',type:'application/octet-stream'}},{$file:{data:file,name:'archivo.txt',type:'text/plain'}});
 if(file.size<=700*1024)tries.push('inline');
 if(!tries.length)throw{code:'too_big',message:`${file.name} (${fsize(file.size)}) es demasiado grande para subirlo desde la web. Arrástralo a la carpeta de la orden en Drive y pulsa «Traer archivos de Drive»`};
 let last;for(const t of tries){try{const r=await S.mcp.callTool(GD,'create_file',{title:file.name,parentId:folder,contentMimeType:type,disableConversionToGoogleType:true,base64Content:t==='inline'?await blobToB64(file):t});
   const f=r?.payload||{};if(!f.id)throw{code:'tool_error',message:'Drive no devolvió el archivo'};return{drive:f.id,url:f.viewUrl||`https://drive.google.com/file/d/${f.id}/view`}}
  catch(e){last=e;console.warn('Drive intento fallido',e);if(['needs_reauth','server_not_connected','not_in_manifest','approval_required','blocked_by_policy','selection_required'].includes(e?.code))break}}
 throw last}
async function driveSync(id,quiet){if(!driveOn())return quiet?null:toast('Google Drive no está activado o disponible.','err');const o=getOrder(id);if(!o)return;
 try{let fid=o.drv?.id;if(!fid){const f=await findOrderFolder(o);if(!f){if(!quiet)toast('Esta orden todavía no tiene carpeta en Drive.');return}fid=f.id;await rawSave(id,{drv:{id:f.id,url:f.viewUrl||`https://drive.google.com/drive/folders/${f.id}`}})}
  const r=await S.mcp.callTool(GD,'search_files',{query:`parentId = '${fid}' and trashed = false`,excludeContentSnippets:true,pageSize:100});
  const have=new Set((getOrder(id)?.files||[]).map(f=>f.drive).filter(Boolean));
  const add=(r?.payload?.files||[]).filter(f=>f.mimeType!=='application/vnd.google-apps.folder'&&!have.has(f.id)).map(f=>({drive:f.id,url:f.viewUrl||`https://drive.google.com/file/d/${f.id}/view`,name:f.title,t:Date.parse(f.createdTime)||Date.now(),by:'',done:false,lid:'',fromDrive:true}));
  if(add.length)await addFiles(id,add,`Traídos de Drive: ${add.map(f=>f.name).join(', ')}`);if(!quiet||add.length)toast(add.length?`${add.length} archivo(s) traído(s) de Drive.`:'No hay archivos nuevos en la carpeta de Drive.',add.length?'ok':'')}
 catch(e){console.warn(e);if(!quiet)toast('Drive: '+mcpMsg(e,GD),'err')}}
async function autoBackup(force){const d=driveCfg();if(!d.on||!d.backups||!S.mcp||!S.db)return;if(!force&&S.backupT&&Date.now()-S.backupT<20*36e5)return;
 try{const r=await S.db.doc('locks/backup').acquire({holder:S.tab,ttlMs:180000});if(!r.acquired)return}catch{}
 const m=await S.db.doc('meta/backup').get().catch(()=>null);if(!force&&m?.exists&&Date.now()-(+m.data().t||0)<20*36e5)return;
 ensureHist();await waitHist();const data=JSON.stringify({app:'PICTO Órdenes',version:1,date:new Date().toISOString(),settings:S.set,catalog:S.cat,counter:S.counter,orders:allOrders().map(o=>({...o})),clients:[...S.clients.values()],suppliers:[...S.sups.values()],products:[...S.prods.values()]});
 const name=`copia_picto_${todayISO()}.json`;
 try{const blob=new Blob([data],{type:'application/json'});if(S.fileArgs===undefined){try{S.fileArgs=!!(await S.mcp.listTools())?.fileArgs}catch{S.fileArgs=false}}const tries=S.fileArgs?[{$file:{data:blob,name,type:'application/json'}},{$file:{data:blob,name:'copia.txt',type:'text/plain'}},{$file:{data:blob,name:'copia.bin',type:'application/octet-stream'}}]:[];if(blob.size<=700*1024)tries.push('inline');
  let res,last;for(const t of tries){try{res=await S.mcp.callTool(GD,'create_file',{title:name,parentId:d.backups,contentMimeType:'application/json',disableConversionToGoogleType:true,base64Content:t==='inline'?await blobToB64(blob):t});break}catch(e){last=e}}if(!res)throw last||{code:'too_big',message:'copia demasiado grande'};
  await enqueue('meta/backup',()=>S.db.doc('meta/backup').set({t:Date.now(),by:S.me||'',auto:!force,drive:res?.payload?.id||''}));toast(`Copia de seguridad guardada en Drive (${name}).`,'ok')}
 catch(e){console.warn(e);toast('No se pudo guardar la copia en Drive: '+mcpMsg(e,GD),'err')}}

/* ================= papelera ================= */
V.papelera={mount(){$('#view').innerHTML=`<div class="bar"><b>Papelera</b><span class="muted small">Las órdenes eliminadas se pueden restaurar. La eliminación definitiva no se puede deshacer.</span><span class="grow"></span><button class="btn sm r" id="tempty">${IC.trash}Vaciar papelera</button></div><div class="scrollv" id="tres"></div>`;
 $('#tempty').onclick=async()=>{const l=this.list();if(!l.length||!needWrite())return;if(!await ask(`¿Eliminar definitivamente ${l.length} orden(es)? No se puede deshacer.`,'Eliminar definitivamente',true))return;for(const o of l){await gcalDeleteFor(o);await enqueue('orders/'+o._id,()=>S.db.doc('orders/'+o._id).delete())}toast('Papelera vaciada.')};this.refresh()},
 list(){return[...S.orders.values()].filter(o=>o.status==='trash').sort((a,b)=>(b.delAt||0)-(a.delAt||0))},
 refresh(){const el=$('#tres');if(!el)return;const l=this.list();
  el.innerHTML=l.length?`<table class="t"><thead><tr><th style="width:80px">Nº</th><th>Cliente</th><th>Trabajo</th><th>Eliminada</th><th>Por</th><th style="width:330px"></th></tr></thead><tbody>${l.map(o=>`<tr data-id="${esc(o._id)}"><td class="b">${esc(o.num)}</td><td>${esc(o.cli)}</td><td>${esc(o.work)}</td><td>${fdt(o.delAt)}</td><td>${esc(nm(o.delBy))}</td>
  <td><span class="acts"><button class="btn sm" data-a="open">${IC.doc}Ver</button><button class="btn sm g" data-a="trest">${IC.undo}Restaurar</button><button class="btn sm r" data-a="tkill">${IC.trash}Eliminar definitivamente</button></span></td></tr>`).join('')}</tbody></table>`:'<div class="empty">La papelera está vacía.</div>'},
 async click(act,a){const id=a.closest('[data-id]')?.dataset.id;const o=getOrder(id);if(!o)return;
  if(act==='trest'){await saveOrder(id,{status:['history','bill'].includes(o.prevStatus)?o.prevStatus:'active',delAt:null,delBy:null},'Restaurada de la papelera');toast(`Orden ${o.num} restaurada.`,'ok')}
  if(act==='tkill'){if(!await ask(`¿Eliminar definitivamente la orden ${o.num}? No se puede deshacer.`,'Eliminar definitivamente',true))return;await gcalDeleteFor(o);await enqueue('orders/'+id,()=>S.db.doc('orders/'+id).delete());toast('Orden eliminada definitivamente.')}}};

/* ================= ajustes ================= */
function fbCards(){const A=window.PICTO_ACCESS,ai=window.PICTO_AI?.get()||{};const adm=A.isAdmin();const acc=A.get();const dis=adm?'':'disabled';
 return`<div class="card"><h3>Usuarios autorizados</h3><p>Solo estas cuentas de Google pueden entrar en la web. Una por línea. Conectado como <b>${esc(A.me())}</b>${adm?' (administrador)':''}.</p>
 <div class="fgrid" style="grid-template-columns:repeat(2,minmax(0,1fr))">${fld('Cuentas con acceso',`<textarea class="fi" id="fbEmails" rows="7" ${dis} placeholder="nombre@gmail.com">${esc((acc.emails||[]).join('\n'))}</textarea>`)}
 ${fld('Administradores (además de '+esc(A.admin)+')',`<textarea class="fi" id="fbAdmins" rows="7" ${dis} placeholder="Pueden autorizar cuentas y cambiar la clave de la IA">${esc((acc.admins||[]).join('\n'))}</textarea>`)}</div>
 ${adm?`<div class="addrow"><button class="btn p" data-a="fbacc">${IC.check}Guardar cuentas</button></div><p class="hint">Cada cuenta nueva también tiene que estar en la lista de «usuarios de prueba» de Google Cloud para poder usar Drive, Calendar y Gmail (ver la guía).</p>`:'<p class="hint">Solo un administrador puede cambiar esta lista.</p>'}</div>
 <div class="card"><h3>Inteligencia artificial (Gemini, gratuita)</h3><p>Se usa en «Detectar material». Sin clave, la web usa su lectura automática.</p>
 <div class="fgrid" style="grid-template-columns:repeat(2,minmax(0,1fr))">${fld('Clave de Gemini (Google AI Studio)',`<input class="fi" id="fbKey" type="password" ${dis} value="${esc(ai.key||'')}" placeholder="AIza…">`)}${fld('Modelo',`<input class="fi" id="fbModel" ${dis} value="${esc(ai.model||'')}" placeholder="gemini-flash-latest">`)}</div>
 <div class="addrow">${adm?`<button class="btn p" data-a="fbai">${IC.check}Guardar</button>`:''}<button class="btn" data-a="fbaitest">Probar la IA</button><span class="muted small">${ai.key?'IA activada.':'IA sin configurar.'}</span></div></div>`}
document.addEventListener('click',async e=>{const a=e.target.closest('[data-a="fbacc"],[data-a="fbai"],[data-a="fbaitest"]');if(!a||!window.PICTO_FB)return;
 const lines=id=>String($('#'+id)?.value||'').split(/[\s,;]+/).filter(Boolean);
 try{if(a.dataset.a==='fbacc'){await window.PICTO_ACCESS.save({emails:lines('fbEmails'),admins:lines('fbAdmins')});toast('Cuentas autorizadas guardadas.','ok');V.ajustes.refresh()}
  if(a.dataset.a==='fbai'){await window.PICTO_AI.save({key:$('#fbKey').value,model:$('#fbModel').value});toast('Configuración de la IA guardada. Recarga la página para usarla.','ok')}
  if(a.dataset.a==='fbaitest'){const r=await (await use('sample'))?.json('Responde solo con este JSON: {"ok":true}');toast(r?.ok?'La IA responde correctamente.':'La IA no está configurada.',r?.ok?'ok':'err')}}
 catch(err){toast('Error: '+(err?.message||err?.code||err),'err')}});
V.ajustes={mount(){this.refresh()},
 refresh(){if(UI.view!=='ajustes')return;const s=S.set;const v=$('#view');const sc=$('.scrollv',v)?.scrollTop||0;
  const ph=phases(),ds=dstates(),ou=outs();const users=new Set();for(const o of allOrders())[o.createdBy,o.updBy].forEach(u=>u&&users.add(u));resolveNames([...users]);
  v.innerHTML=`<div class="scrollv ed"><div class="vh"><h1 class="vt">Ajustes</h1>${S.canWrite===false?'<span class="stb">Solo lectura</span>':''}</div>
  <div class="card"><h3>Fases de producción</h3><table class="t" style="max-width:720px"><thead><tr><th style="width:70px">Orden</th><th style="width:60px">Color</th><th>Nombre</th><th style="width:150px">Fase final (historial)</th><th style="width:50px"></th></tr></thead><tbody>
  ${ph.map((p,i)=>`<tr><td><button class="btn sm ghost" data-a="sup_" data-l="phases" data-i="${i}">${IC.up}</button><button class="btn sm ghost" data-a="sdn" data-l="phases" data-i="${i}">${IC.down}</button></td><td><input type="color" class="colorin" data-s="phases.${i}.color" value="${esc(p.color)}"></td>
  <td><input class="cell fi b" data-s="phases.${i}.name" value="${esc(p.name)}"></td><td class="c"><input type="radio" name="phf" data-s="phases.${i}.final" ${p.final?'checked':''}></td><td><button class="btn sm ghost" data-a="sdel" data-l="phases" data-i="${i}" style="color:var(--red)">${IC.trash}</button></td></tr>`).join('')}</tbody></table>
  <div class="addrow"><button class="btn sm" data-a="sadd" data-l="phases">${IC.plus}Añadir fase</button><span class="muted small">La fase final muestra el botón azul que pasa la orden a «Pendiente de facturar»; desde allí, al marcarla facturada, va al historial. El orden de la lista es el orden de los grupos en la parrilla.</span></div></div>
  <div class="card"><h3>Estados de diseño</h3><table class="t" style="max-width:720px"><thead><tr><th style="width:70px">Orden</th><th style="width:60px">Fondo</th><th style="width:60px">Texto</th><th>Nombre</th><th style="width:170px">Automático al subir archivos</th><th style="width:50px"></th></tr></thead><tbody>
  ${ds.map((p,i)=>`<tr><td><button class="btn sm ghost" data-a="sup_" data-l="design" data-i="${i}">${IC.up}</button><button class="btn sm ghost" data-a="sdn" data-l="design" data-i="${i}">${IC.down}</button></td><td><input type="color" class="colorin" data-s="design.${i}.bg" value="${esc(p.bg)}"></td><td><input type="color" class="colorin" data-s="design.${i}.fg" value="${esc(p.fg)}"></td>
  <td><input class="cell fi b" data-s="design.${i}.name" value="${esc(p.name)}" style="background:${esc(p.bg)};color:${esc(p.fg)}"></td><td class="c"><input type="radio" name="dsa" data-s="design.${i}.auto" ${p.auto?'checked':''}></td><td><button class="btn sm ghost" data-a="sdel" data-l="design" data-i="${i}" style="color:var(--red)">${IC.trash}</button></td></tr>`).join('')}</tbody></table>
  <div class="addrow"><button class="btn sm" data-a="sadd" data-l="design">${IC.plus}Añadir estado</button></div></div>
  <div class="card"><h3>Tipos de salida</h3><table class="t" style="max-width:760px"><thead><tr><th>Nombre</th><th style="width:170px">Localidad y dirección</th><th style="width:200px">Al pasar a fase final</th><th style="width:50px"></th></tr></thead><tbody>
  ${ou.map((p,i)=>`<tr><td><input class="cell fi b" data-s="outs.${i}.name" value="${esc(p.name)}"></td><td class="c"><input type="checkbox" data-s="outs.${i}.loc" ${p.loc?'checked':''}></td><td><select class="cell fi" data-s="outs.${i}.mode">${[['','Nada pendiente'],['env','Pendiente de envío'],['ent','Pendiente de entrega'],['rec','Pendiente de recogida']].map(([k,l])=>`<option value="${k}" ${modeOf({out:p.id})===k?'selected':''}>${l}</option>`).join('')}</select></td><td><button class="btn sm ghost" data-a="sdel" data-l="outs" data-i="${i}" style="color:var(--red)">${IC.trash}</button></td></tr>`).join('')}</tbody></table>
  <div class="addrow"><button class="btn sm" data-a="sadd" data-l="outs">${IC.plus}Añadir tipo</button></div></div>
  <div class="card"><h3>Localidades</h3><p class="muted small">Una por línea. Palma siempre aparece primero.</p><textarea class="fi" data-s="locs" style="width:100%;max-width:560px;min-height:200px">${esc((s.locs||[]).join('\n'))}</textarea></div>
  <div class="card"><h3>Numeración automática</h3><div class="fgrid" style="max-width:720px">${fld('Continuar desde el número',`<input class="fi" type="number" data-s="startNum" value="${esc(s.startNum||1)}">`)}
  ${fld('Próximo número',`<div class="fi" style="display:flex;align-items:center;font-weight:800">${suggestNum()}</div>`)}</div><p class="hint">Pon aquí el siguiente número de la numeración actual de PICTO. El sistema nunca reutiliza un número ya usado, aunque varios usuarios creen órdenes a la vez.</p></div>
  <div class="card"><h3>Logotipo</h3><div class="addrow">${s.logo?`<img src="${esc(blobUrl(s.logo))}" alt="Logotipo" style="height:44px;background:#fff;padding:4px;border-radius:6px;border:1px solid var(--line)">`:'<span class="muted">Sin logotipo (se muestra el texto PICTO).</span>'}
  ${S.assets?`<label class="btn">${IC.upl}Subir logotipo<input type="file" accept="image/*" id="logoIn" hidden></label>`:''}${s.logo?'<button class="btn" data-a="logodel">Quitar</button>':''}</div><p class="hint">Se usa en la cabecera y en las fichas impresas (PNG, JPG o SVG).</p></div>
  <div class="card"><h3>Vista de la parrilla</h3><div class="fgrid" style="max-width:720px">${fld('Tamaño de las filas',`<select class="fi" data-s="row">${[['compact','Compacto'],['normal','Normal'],['comodo','Cómodo']].map(([k,l])=>`<option value="${k}" ${s.row===k?'selected':''}>${l}</option>`).join('')}</select>`)}
  ${fld('Ordenación predeterminada',`<select class="fi" data-s="sortk">${COLS.filter(c=>SK[c[0]]).map(([k,l])=>`<option value="${k}" ${s.sort?.k===k?'selected':''}>${l}</option>`).join('')}</select>`)}${fld('Sentido',`<select class="fi" data-s="sortd"><option value="-1" ${s.sort?.d<0?'selected':''}>Descendente</option><option value="1" ${s.sort?.d>0?'selected':''}>Ascendente</option></select>`)}</div>
  <p class="muted small" style="margin-top:12px">Columnas visibles:</p><div>${COLS.filter(c=>!['sel','num','act'].includes(c[0])).map(([k,l])=>`<label class="chk" style="margin-right:14px"><input type="checkbox" data-s="col.${k}" ${(s.hidden||[]).includes(k)?'':'checked'}> ${l}</label>`).join('')}</div></div>
  <div class="card"><h3>Google Drive</h3>${(()=>{const d=driveCfg();return`<label class="chk"><input type="checkbox" data-s="drive.on" ${d.on?'checked':''}> Guardar los archivos de las órdenes y las copias de seguridad en Google Drive</label>
   ${d.rootUrl?`<div class="addrow"><a class="btn" href="${esc(safeUrl(d.rootUrl))}" target="_blank" rel="noopener">${IC.ext}Abrir carpeta «${esc(d.rootName||'PICTO Órdenes')}»</a></div>`:''}
   ${d.ordersUrl?`<div class="addrow"><a class="btn" href="${esc(safeUrl(d.ordersUrl))}" target="_blank" rel="noopener">${IC.ext}Abrir carpeta «${esc(d.ordersName||'Archivos')}» (archivos de las órdenes)</a></div>`:''}<p class="hint">Cada orden tiene su subcarpeta «Nº-Cliente-Trabajo» dentro de «${esc(d.ordersName||'Archivos')}», con los archivos que se le añaden, y cada semana se guarda sola una copia completa en «Copias de seguridad». Comparte la carpeta principal con el equipo (permiso de editor) y que cada persona conecte Google Drive en su Claude.</p>`})()}</div>
  <div class="card"><h3>Google Calendar</h3>${(()=>{const g=s.gcal||{};const cs=g.cals||[];const sel=(key,cur,first)=>`<select class="fi" data-s="${key}"><option value="">${first}</option>${cs.map(c=>`<option value="${esc(c.id)}" ${cur===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select>`;
   return`<label class="chk"><input type="checkbox" data-s="gcal.on" ${g.on?'checked':''}> Crear y actualizar eventos de día completo en Google Calendar</label>
   <p class="hint">Título del evento: <b>Nº de orden - Cliente - Trabajo</b>, en la fecha prevista de salida. Se crea al dar de alta una orden con fecha, y se mueve o renombra al cambiar fecha, cliente o trabajo. Si la orden va a la papelera o se quita la fecha, se borra el evento.</p>${window.PICTO_FB?'<p class="hint"><b>Funciona en los dos sentidos:</b> si mueves el evento de día en Google Calendar, cambia la fecha de la orden (se comprueba cada 30 segundos mientras alguien tenga la web abierta con Google conectado). Si borras el evento en Google, la orden no se toca.</p>':''}
   <div class="addrow"><button class="btn" data-a="gcload">${IC.cal}${cs.length?'Volver a cargar mis calendarios':'Cargar mis calendarios de Google'}</button><span class="muted small">${cs.length?cs.length+' calendarios disponibles':'Pulsa para elegir entre tus calendarios'}</span></div>
   ${cs.length?`<div class="fgrid" style="max-width:900px">${fld('Calendario por defecto',sel('gcal.def',g.def,'— Ninguno —'),'s2')}${outs().map(x=>fld(`Para «${esc(x.name)}»`,sel('gcal.out.'+x.id,g.byOut?.[x.id],'Usar el de por defecto'))).join('')}</div><p class="hint">En cada orden se puede elegir otro calendario o «No poner en el calendario».</p>`:''}
   <p class="hint">Cada persona del equipo debe tener conectado Google Calendar en su Claude y permiso de edición en estos calendarios compartidos. El evento lo crea quien hace el cambio.</p>`})()}</div>
  <div class="card"><h3>Avisos por email</h3><p class="hint" style="margin-top:0">Elige qué situaciones envían un correo y a quién. Se envía desde el Gmail de la persona que hace el cambio, con los datos de la orden y un botón para abrir la app. Varios correos separados por comas.</p>
  <table class="t" style="max-width:1100px"><thead><tr><th style="width:260px">Situación</th><th style="width:70px">Activo</th><th>Destinatarios</th><th style="width:90px"></th></tr></thead><tbody>
  ${NEV.map(([k,l,d])=>{const c=notifCfg(k);return`<tr><td><b>${esc(l)}</b><div class="muted small">${esc(d)}</div></td><td class="c"><input type="checkbox" data-s="notif.${k}.on" ${c.on?'checked':''} style="width:17px;height:17px;accent-color:var(--p)"></td>
  <td><input class="cell fi" data-s="notif.${k}.to" value="${esc((c.to||[]).join(', '))}" placeholder="taller@picto.es, oficina@picto.es"></td><td><button class="btn sm" data-a="mailtest" data-ev="${k}">Probar</button></td></tr>`}).join('')}</tbody></table>
  <div class="addrow"><input class="fi" id="nAll" placeholder="Correos para todas las situaciones" style="max-width:420px"><button class="btn sm" data-a="nall">Aplicar a todas</button><span class="muted small">Rellena todas las filas con estos correos y las activa, menos la de la nota de entrega y la de facturas revisadas.</span></div><div class="fgrid" style="max-width:640px;margin-top:12px">${fld('Cuentas que revisan las facturas (al entrar les sale la ventana de revisión)',`<input class="fi" data-s="revu" value="${esc(revUsers().join(', '))}" placeholder="nombre@gmail.com">`,'s4')}</div></div>
  ${window.PICTO_FB?mornCard():''}
  <div class="card"><h3>Notificaciones</h3><label class="chk"><input type="checkbox" id="ntf" ${UI.toasts?'checked':''}> Avisarme en pantalla cuando otro usuario cambie una orden</label><p class="hint">Preferencia de este ordenador.</p></div>
  ${window.PICTO_FB?fbCards():''}<div class="card" ${window.PICTO_FB?'style="display:none"':''}><h3>Usuarios autorizados y permisos</h3><p>El acceso se gestiona desde el botón <b>Compartir</b> de esta página en Claude: solo entran las personas invitadas.</p>
  <p><b>Colaborador</b>: usa la aplicación y modifica órdenes, clientes y materiales. <b>Editor</b>: además sube archivos y logotipo y restaura copias. <b>Lector / Comentarista</b>: solo consulta.</p>
  <p class="muted small">Personas que han trabajado en la aplicación: ${[...users].map(u=>esc(nm(u))).join(', ')||'—'}</p></div>
  <div class="card"><h3>Importación y exportación</h3><div class="addrow"><button class="btn" data-a="xact">${IC.dl}Exportar órdenes activas</button><button class="btn" data-a="xhist">${IC.dl}Exportar historial</button><button class="btn" data-a="iord">${IC.upl}Importar órdenes de la aplicación anterior</button></div>
  <p class="hint">La importación acepta Excel o CSV con columnas como: Nº, Cliente, Trabajo, Salida, Localidad, Diseño, Fase, URG, Fecha salida, Notas, Dirección. Las órdenes en fase final se importan directamente al historial. Los clientes que no existan se crean.</p></div>
  <div class="card"><h3>Copias de seguridad</h3><div class="addrow"><button class="btn p" data-a="bkp">${IC.dl}Descargar copia completa</button>${S.isAdmin?`<label class="btn">${IC.upl}Restaurar copia<input type="file" accept=".json" id="rstIn" hidden></label>`:''}</div>
  <p class="hint"><b>Última copia:</b> ${S.backupT?fdt(S.backupT):'ninguna todavía'}${driveCfg().on?' · se guarda sola en Drive cada día':''}.</p>${driveCfg().on?`<div class="addrow"><button class="btn b" data-a="bkpdrive">${IC.upl}Guardar copia en Drive ahora</button>${driveCfg().backupsUrl?`<a class="btn" href="${esc(safeUrl(driveCfg().backupsUrl))}" target="_blank" rel="noopener">${IC.ext}Ver copias en Drive</a>`:''}</div>`:''}<p class="hint" style="display:none"> ${S.backupT?fdt(S.backupT):'ninguna todavía'}.</p><p class="hint">Descarga todo (órdenes, historial, papelera, clientes, proveedores, materiales y ajustes) en un archivo .json. Los archivos adjuntos se conservan en el servidor y la copia guarda sus referencias. Recomendado: una vez por semana.</p></div></div>`;
  $('.scrollv',v).scrollTop=sc;
  $('#ntf').onchange=e=>{UI.toasts=e.target.checked;LS.set('toasts',UI.toasts)};
  const li=$('#logoIn');if(li)li.onchange=async()=>{const f=li.files[0];if(!f)return;try{const r=await S.assets.upload(f);saveSettings({logo:r.id});toast('Logotipo actualizado.','ok')}catch(e){toast('No se pudo subir el logotipo.','err')}};
  const ri=$('#rstIn');if(ri)ri.onchange=()=>{const f=ri.files[0];ri.value='';if(f)restore(f)}},
 click(act,a){const l=a.dataset.l,i=+a.dataset.i;const arr=l?clone(S.set[l]?.length?S.set[l]:DEF[l]):null;
  if(act==='sup_'&&i>0){[arr[i-1],arr[i]]=[arr[i],arr[i-1]];saveSettings({[l]:arr})}
  if(act==='sdn'&&i<arr.length-1){[arr[i+1],arr[i]]=[arr[i],arr[i+1]];saveSettings({[l]:arr})}
  if(act==='sadd'){arr.push(l==='phases'?{id:uid(),name:'NUEVA FASE',color:'#607D8B'}:l==='design'?{id:uid(),name:'Nuevo estado',bg:'#E0E0E0',fg:'#333333'}:{id:uid(),name:'Nuevo tipo',loc:true});saveSettings({[l]:arr})}
  if(act==='sdel'){const key={phases:'phase',design:'des',outs:'out'}[l];const n=allOrders().filter(o=>o[key]===arr[i].id&&o.status!=='trash').length;
   if(n)return toast(`No se puede eliminar: ${n} orden(es) lo usan. Cámbialas primero.`,'err');if(arr.length<=1)return toast('Debe quedar al menos uno.','err');
   ask(`¿Eliminar «${arr[i].name}»?`,'Eliminar',true).then(ok=>{if(ok){arr.splice(i,1);saveSettings({[l]:arr})}})}
  if(act==='logodel')saveSettings({logo:''});
  if(act==='xact')exportOrders([...S.orders.values()].filter(o=>o.status==='active'),'ordenes_activas_picto');
  if(act==='xhist'){ensureHist();waitHist().then(()=>exportOrders([...S.hist.values()],'historial_picto'))}
  if(act==='iord')importFile(importOrders);
  if(act==='bkp')backup();
  if(act==='bkpdrive')autoBackup(true);
  if(act==='gcload')gcalLoadCals();
  if(act==='mornadd'){const e=parseMails($('#mornNew').value.toLowerCase());if(!e.length)return toast('Elige una persona de la lista.','err');const c=clone(mornCfg());for(const x of e)if(!c.users.some(u=>u.e===x))c.users.push({e:x,a:mornDef()});saveSettings({morning:c});$('#mornNew').value='';document.activeElement?.blur?.();this.refresh()}
  if(act==='morndel'){const c=clone(mornCfg());const u=c.users[i];if(u)ask(`¿Quitar a ${u.e} del aviso de la mañana?`,'Quitar',true).then(ok=>{if(ok){c.users.splice(i,1);saveSettings({morning:c})}})}
  if(act==='mornsee')mornShow(mornMine()?.a||mornDef());
  if(act==='mailtest'&&['rev','revok'].includes(a.dataset.ev))return sendRevMail(a.dataset.ev,[{num:'0000',cli:'Cliente de prueba',work:'Prueba de aviso'}],true);
  if(act==='mailtest')sendMail(a.dataset.ev,null,{},true);
  if(act==='nall'){const to=parseMails($('#nAll').value);if(!to.length)return toast('Escribe algún correo válido.','err');const n={};NEV.forEach(([k])=>n[k]=['nent','revok'].includes(k)?clone(notifCfg(k)):{on:true,to});saveSettings({notif:n});toast('Correos aplicados a todas las situaciones, menos a la nota de entrega y a las facturas revisadas.','ok')}}};
function parseMails(v){const all=String(v||'').split(/[\s,;]+/).map(x=>x.trim()).filter(Boolean);const ok=[...new Set(all.filter(x=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x)))];const bad=all.filter(x=>!ok.includes(x));if(bad.length)toast('Correos no válidos ignorados: '+bad.join(', '),'err');return ok}
function settingChange(t){const k=t.dataset.s;const v=t.type==='checkbox'||t.type==='radio'?t.checked:t.value;
 if(k.startsWith('gcal.')){const g=clone(S.set.gcal||{});const p=k.split('.');if(p[1]==='out'){g.byOut={...(g.byOut||{}),[p[2]]:v}}else g[p[1]]=v;saveSettings({gcal:g});if(k==='gcal.on'&&v)toast('Las órdenes con fecha se irán sincronizando al modificarlas. Usa «Sincronizar» en la ficha para las existentes.');return}
 if(k.startsWith('drive.')){const d=clone(S.set.drive||{});d[k.slice(6)]=v;return saveSettings({drive:d})}
 if(k==='revu')return saveSettings({revUsers:parseMails(v)});
 if(k.startsWith('morn.')){const c=clone(mornCfg());const[,f,i,ev]=k.split('.');if(f==='u'){if(!c.users[+i])return;c.users[+i].a[ev]=v}else c[f]=v;return saveSettings({morning:c})}
 if(k.startsWith('notif.')){const[,ev,f]=k.split('.');const n=clone(S.set.notif||{});NEV.forEach(([x])=>{if(!n[x])n[x]=clone(notifCfg(x))});n[ev]=n[ev]||{on:false,to:[]};if(f==='to'){n[ev].to=parseMails(v);if(n[ev].to.length&&!n[ev].on)n[ev].on=true}else n[ev][f]=v;return saveSettings({notif:n})}
 if(k.startsWith('mail.')){const m=clone(S.set.mail||{});if(k==='mail.to'){m.to=[...new Set(String(v).split(/[\s,;]+/).map(x=>x.trim()).filter(x=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x)))];const bad=String(v).split(/[\s,;]+/).filter(x=>x&&!m.to.includes(x));if(bad.length)toast('Correos no válidos ignorados: '+bad.join(', '),'err')}else m[k.slice(5)]=v;saveSettings({mail:m});return}
 if(k==='locs'){const l=[...new Set(v.split('\n').map(x=>x.trim()).filter(Boolean))];l.sort((a,b)=>a==='Palma'?-1:b==='Palma'?1:0);return saveSettings({locs:l})}
 if(k==='startNum')return saveSettings({startNum:Math.max(1,parseInt(v,10)||1)});
 if(k==='row')return saveSettings({row:v});
 if(k==='sortk')return saveSettings({sort:{k:v,d:S.set.sort?.d||-1}});if(k==='sortd')return saveSettings({sort:{k:S.set.sort?.k||'num',d:+v}});
 if(k.startsWith('col.')){const c=k.slice(4);const h=new Set(S.set.hidden||[]);v?h.delete(c):h.add(c);return saveSettings({hidden:[...h]})}
 const[l,i,f]=k.split('.');const arr=clone(S.set[l]?.length?S.set[l]:DEF[l]);if(!arr[+i])return;
 if(f==='final'||f==='auto'){arr.forEach((x,j)=>{x[f]=j===+i})}else arr[+i][f]=f==='name'&&l==='phases'?v.toUpperCase():v;saveSettings({[l]:arr})}
async function waitHist(){for(let i=0;i<100&&!S.histReady;i++)await sleep(100)}

/* ================= importar / exportar ================= */
function needX(){if(!window.XLSX){toast('El lector de Excel aún se está cargando, inténtalo en unos segundos.','err');return false}return true}
async function save(filename,data){if(!S.dl){toast('Las descargas no están disponibles en esta vista.','err');return}
 try{await S.dl.save({filename,data});toast('Archivo listo: '+filename,'ok');return true}catch(e){if(e?.code!=='declined')toast('No se pudo descargar ('+(e?.code||'error')+').','err');return false}}
function exportX(name,rows){if(!needX())return;if(!rows.length)return toast('No hay datos que exportar.','err');const ws=XLSX.utils.json_to_sheet(rows);const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'Datos');
 save(`${name}_${todayISO()}.xlsx`,new Uint8Array(XLSX.write(wb,{bookType:'xlsx',type:'array'})))}
function exportOrders(list,name){exportX(name,list.sort((a,b)=>b.num-a.num).map(o=>({Nº:o.num,Cliente:o.cli,Trabajo:o.work,Salida:outOf(o.out)?.name||'',Localidad:o.loc,Dirección:o.addr,Diseño:dsOf(o.des)?.name||'',Fase:phaseOf(o.phase)?.name||'',URG:o.urg?'Sí':'',
 'Fecha entrada':fdate(o.entry),'Fecha salida':fdate(o.due),Días:daysOf(o),Notas:o.notes,'Obs. fabricación':o.mfg,'Ruta servidor':o.path,Materiales:(o.lines||[]).map(l=>[l.uds&&l.uds+'u',l.w&&l.h&&l.w+'×'+l.h,l.matT,l.lamT,l.sopT,l.esp&&l.esp+'mm',l.acaT].filter(Boolean).join(' ')).join(' | '),
 'm² total':+(o.lines||[]).reduce((s,l)=>s+m2(l),0).toFixed(2),Proveedores:supsOf(o).join(', '),Terminada:fd(o.finAt)})))}
function importFile(fn){if(!needX()||!needWrite())return;const i=document.createElement('input');i.type='file';i.accept='.xlsx,.xls,.csv,.ods';
 i.onchange=async()=>{const f=i.files[0];if(!f)return;try{const buf=await f.arrayBuffer();const wb=XLSX.read(buf,{type:'array',cellDates:true});const rows=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{defval:''});
  const nr=rows.map(r=>{const o={};for(const[k,v]of Object.entries(r))o[nkey(k)]=v instanceof Date?v:String(v).trim();return o});if(!nr.length)return toast('El archivo está vacío.','err');await fn(nr)}catch(e){console.error(e);toast('No se pudo leer el archivo.','err')}};i.click()}
const pick=(r,keys)=>{for(const k of keys)if(r[k]!==undefined&&r[k]!=='')return r[k];return''};
async function importClients(rows){const ex=new Set([...S.clients.values()].map(c=>norm(c.name)));let n=0,sk=0;toast(`Importando ${rows.length} clientes…`);
 for(const r of rows){const name=String(pick(r,['nombrecomercial','nombre','cliente','razonsocial','empresa'])).trim();if(!name||ex.has(norm(name))){sk++;continue}ex.add(norm(name));
  const ref=S.db.collection('clients').doc();await enqueue('clients/'+ref.id,()=>ref.set({name,code:String(pick(r,['codigo','cod','codcliente'])),sub:String(pick(r,['subcodigo','subcod'])),contact:String(pick(r,['personadecontacto','contacto','personacontacto'])),phone:String(pick(r,['telefono','tel','movil','telefono1'])),email:String(pick(r,['correoelectronico','email','correo','mail'])),addr:String(pick(r,['direccion','domicilio'])),loc:String(pick(r,['localidad','poblacion','municipio','ciudad'])),notes:String(pick(r,['observaciones','notas'])),created:Date.now(),createdBy:S.me}));n++;if(n%20===0)await sleep(300)}
 toast(`${n} clientes importados${sk?`, ${sk} omitidos (vacíos o ya existentes)`:''}.`,'ok')}
async function importSups(rows){const ex=new Set([...S.sups.values()].map(c=>norm(c.name)));let n=0;
 for(const r of rows){const name=String(pick(r,['nombrecomercial','nombre','proveedor','empresa'])).trim();if(!name||ex.has(norm(name)))continue;ex.add(norm(name));
  const sp=String(pick(r,['especialidad','especialidades','categoria','tipo'])).split(/[,;/]+/).map(x=>x.trim()).filter(Boolean).map(x=>SPECS.find(s=>norm(s)===norm(x))||x);
  const ref=S.db.collection('suppliers').doc();await enqueue('suppliers/'+ref.id,()=>ref.set({name,ref:String(pick(r,['referencia','ref','codigo'])),specs:sp,contact:String(pick(r,['personadecontacto','contacto'])),phone:String(pick(r,['telefono','tel','movil'])),email:String(pick(r,['email','correo','correoelectronico'])),web:String(pick(r,['web','pagina','url'])),notes:String(pick(r,['observaciones','notas'])),active:true,created:Date.now()}));n++;if(n%20===0)await sleep(300)}
 toast(`${n} proveedores importados.`,'ok')}
async function importCat(k,rows){const it=clone(S.cat[k]);let n=0,u=0;
 for(const r of rows){const ref=String(pick(r,['ref','referencia','codigo'])).trim().toUpperCase();const name=String(pick(r,['nombre','material','descripcioncorta','name'])).trim();if(!ref||!name)continue;
  const th=String(pick(r,['espesores','espesor','grosor'])).split(/[,;\s]+/).filter(Boolean);const ex=it.find(x=>norm(x.ref)===norm(ref));
  const pl=String(pick(r,['placa','formato','tamanoplaca'])).replace(/\s/g,'');if(ex){ex.name=name;ex.desc=String(pick(r,['descripcion','desc']))||ex.desc;if(th.length)ex.thick=th;if(pl)ex.plate=pl;u++}else{it.push({id:uid(),ref,name,desc:String(pick(r,['descripcion','desc'])),active:true,thick:th,plate:pl});n++}}
 await saveCat(k,it);toast(`${n} añadidos, ${u} actualizados.`,'ok');V.materiales.refresh()}
async function importOrders(rows){ensureHist();await waitHist();const phByName=new Map(phases().map(p=>[norm(p.name),p]));const fin=phases().find(p=>p.final);
 const cl=new Map([...S.clients.values()].map(c=>[norm(c.name),c._id]));const used=new Set(allOrders().map(o=>+o.num));let n=0,sk=0,maxN=0;
 if(!await ask(`Se van a importar ${rows.length} filas. Las que tengan un número de orden ya existente se omitirán. ¿Continuar?`,'Importar'))return;toast('Importando órdenes…');
 const pd=v=>{if(v instanceof Date){const d=new Date(v);d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)}const s=String(v||'').trim();let m=s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})$/);if(m){const y=m[3].length===2?'20'+m[3]:m[3];return`${y}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`}m=s.match(/^\d{4}-\d{2}-\d{2}/);return m?m[0]:''};
 for(const r of rows){const N=parseInt(pick(r,['n','no','numero','norden','numorden','orden','ordendetrabajo','num']),10);if(!N||used.has(N)){sk++;continue}used.add(N);maxN=Math.max(maxN,N);
  const cli=String(pick(r,['cliente','nombrecliente','nombre'])).trim();let cid=cl.get(norm(cli))||'';
  if(cli&&!cid){const ref=S.db.collection('clients').doc();await enqueue('clients/'+ref.id,()=>ref.set({name:cli,code:'',sub:'',contact:'',phone:'',email:'',addr:'',loc:'',notes:'',created:Date.now(),createdBy:S.me}));cid=ref.id;cl.set(norm(cli),cid)}
  const fs=String(pick(r,['fase','estado','faseproduccion']));const ph=phByName.get(norm(fs))||[...phByName.entries()].find(([k])=>k&&norm(fs)&&(k.includes(norm(fs))||norm(fs).includes(k)))?.[1];
  const outN=norm(pick(r,['salida','tipodesalida','tiposalida']));const ot=outs().find(o=>norm(o.name)===outN||(outN&&norm(o.name).startsWith(outN.slice(0,4))));
  const dsN=norm(pick(r,['diseno','estadodiseno']));const ds=dstates().find(d=>norm(d.name)===dsN);
  const isFin=ph&&ph.final;const now=Date.now();const ref=S.db.collection('orders').doc();
  const o={num:N,cid,cli,work:String(pick(r,['trabajo','descripcion','descripciontrabajo'])),out:ot?.id||outs()[0].id,loc:String(pick(r,['localidad','poblacion','municipio'])),addr:String(pick(r,['direccion'])),des:ds?.id||dstates()[0].id,phase:ph?.id||firstPhase(),
   urg:/^(s|si|x|1|true|urg|urgente)$/i.test(norm(pick(r,['urg','urgente','urgencia']))),due:pd(pick(r,['fechasalida','fecha','fechaentrega','salidafecha'])),entry:pd(pick(r,['fechaentrada','entrada']))||'',notes:String(pick(r,['notas','observaciones'])),
   contact:'',phone:'',email:'',mfg:'',path:String(pick(r,['ruta','rutaservidor','carpeta'])),files:[],desNotes:'',lines:[],peds:[],inst:{},status:isFin?'history':'active',finAt:isFin?now:null,created:now,createdBy:S.me,upd:now,updBy:S.me,hist:[{t:now,u:S.me,w:'Importada de la aplicación anterior'}]};
  await enqueue('orders/'+ref.id,()=>ref.set(o));n++;if(n%20===0){await sleep(400);toast(`${n} órdenes importadas…`)}}
 if(maxN)await reserveNum(maxN);toast(`${n} órdenes importadas${sk?`, ${sk} omitidas`:''}.`,'ok')}
async function backup(){ensureHist();await waitHist();const data={app:'PICTO Órdenes',version:1,date:new Date().toISOString(),settings:S.set,catalog:S.cat,counter:S.counter,
 orders:allOrders().map(o=>({...o})),clients:[...S.clients.values()],suppliers:[...S.sups.values()],products:[...S.prods.values()]};
 if(await save(`copia_picto_${todayISO()}.json`,JSON.stringify(data))&&S.db)enqueue('meta/backup',()=>S.db.doc('meta/backup').set({t:Date.now(),by:S.me||''}))}
function backupBanner(){const t=S.backupT;if(!S.ready||t===undefined)return'';const days=t?Math.floor((Date.now()-t)/864e5):null;if(days!==null&&days<7)return'';if(LS.get('bkpHide','')===todayISO())return'';
 return`<div class="banner" id="bkpban" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">${IC.dl}<span>${days===null?'Todavía no se ha hecho ninguna copia de seguridad.':`Hace ${days} días que no se hace copia de seguridad.`} Descárgala y guárdala en el servidor de PICTO.</span><button class="btn sm p" data-a="bkpnow">Descargar copia ahora</button><button class="btn sm ghost" data-a="bkphide">Recordar mañana</button></div>`}
async function restore(file){if(!needWrite())return;let d;try{d=JSON.parse(await file.text())}catch{return toast('El archivo no es una copia válida.','err')}
 if(d.app!=='PICTO Órdenes')return toast('El archivo no es una copia de PICTO Órdenes.','err');
 if(!await ask(`Restaurar la copia del ${fdt(d.date)}: ${d.orders?.length||0} órdenes, ${d.clients?.length||0} clientes, ${d.suppliers?.length||0} proveedores. Los registros con el mismo identificador se sobrescriben. ¿Continuar?`,'Restaurar',true))return;
 let n=0;const put=async(col,x)=>{const{_id,...b}=x;if(!_id)return;await enqueue(col+'/'+_id,()=>S.db.doc(col+'/'+_id).set(b));if(++n%25===0){await sleep(500);toast(`${n} registros restaurados…`)}};
 if(d.settings)await enqueue('settings/main',()=>S.db.doc('settings/main').set(d.settings));for(const k of['mat','lam','sop','aca'])if(d.catalog?.[k])await enqueue('catalog/'+k,()=>S.db.doc('catalog/'+k).set({items:d.catalog[k],upd:Date.now()}));
 for(const c of d.clients||[])await put('clients',c);for(const s of d.suppliers||[])await put('suppliers',s);for(const p of d.products||[])await put('products',p);for(const o of d.orders||[])await put('orders',o);
 if(d.counter)await reserveNum(d.counter);toast(`Copia restaurada (${n} registros).`,'ok')}

/* ================= PDF de la orden ================= */
let logoCache=null;
async function logoData(){if(!S.set.logo)return null;if(logoCache?.id===S.set.logo)return logoCache;
 try{const img=new Image();img.src=blobUrl(S.set.logo);await img.decode();const c=document.createElement('canvas');const sc=Math.min(1,600/img.naturalWidth);c.width=img.naturalWidth*sc||300;c.height=img.naturalHeight*sc||100;
  const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);logoCache={id:S.set.logo,d:c.toDataURL('image/png'),r:c.width/c.height};return logoCache}catch{return null}}
const hexRgb=h=>{h=String(h||'#999').replace('#','');if(h.length===3)h=h.split('').map(x=>x+x).join('');const n=parseInt(h,16);return[(n>>16)&255,(n>>8)&255,n&255]};
async function pdfOrders(list){list=list.filter(Boolean);if(!list.length)return;const J=window.jspdf?.jsPDF;if(!J||!J.API?.autoTable)return toast('El generador de PDF aún se está cargando, inténtalo en unos segundos.','err');
 const doc=new J({unit:'mm',format:'a4'});const logo=await logoData();const P=[115,81,181];
 list.forEach((o,pi)=>{if(pi)doc.addPage();const W=210,mg=12;let y=12;
  if(logo){const h=14,w=Math.min(60,h*logo.r);doc.addImage(logo.d,'PNG',mg,y,w,h)}else{doc.setFont('helvetica','bold');doc.setFontSize(24);doc.setTextColor(...P);doc.text('PICTO',mg,y+10);doc.setFontSize(9);doc.setTextColor(120);doc.text('ROTULACIÓN',mg+31,y+10)}
  doc.setTextColor(120);doc.setFont('helvetica','normal');doc.setFontSize(9);doc.text('ORDEN DE TRABAJO',W-mg,y+3,{align:'right'});doc.setTextColor(...P);doc.setFont('helvetica','bold');doc.setFontSize(30);doc.text(String(o.num),W-mg,y+15,{align:'right'});
  y+=20;const ph=phaseOf(o.phase);
  if(o.urg){doc.setFillColor(229,57,53);doc.roundedRect(mg,y,26,7,1.5,1.5,'F');doc.setTextColor(255);doc.setFontSize(10);doc.text('URGENTE',mg+13,y+5,{align:'center'})}
  if(ph){const x=o.urg?mg+29:mg;doc.setFillColor(...hexRgb(ph.color));doc.roundedRect(x,y,42,7,3.5,3.5,'F');doc.setTextColor(255);doc.setFontSize(9);doc.text(ph.name,x+21,y+5,{align:'center'})}
  y+=10;const ot=outOf(o.out);
  doc.autoTable({startY:y,theme:'grid',margin:{left:mg,right:mg},styles:{fontSize:9.5,cellPadding:1.8,textColor:30,lineColor:210},columnStyles:{0:{fontStyle:'bold',fillColor:[243,240,250],cellWidth:30},2:{fontStyle:'bold',fillColor:[243,240,250],cellWidth:30}},
   body:[['Cliente',[o.cli,o.csub].filter(Boolean).join(' · '),'Fecha salida',spanTxt(o.due,daysOf(o))||'—'],['Contacto',[o.contact,o.phone].filter(Boolean).join(' · '),'Tipo de salida',ot?.name||''],['Trabajo',{content:o.work||'',colSpan:3,styles:{fontStyle:'bold',fontSize:11}}],
    ['Localidad',o.loc||'','Fecha entrada',fdate(o.entry)],['Dirección',{content:o.addr||'',colSpan:3}],['Ruta archivos',{content:o.path||'',colSpan:3,styles:{font:'courier',fontSize:8.5}}]]});
  y=doc.lastAutoTable.finalY+5;const L=o.lines||[];
  doc.autoTable({startY:y,theme:'grid',margin:{left:mg,right:mg},headStyles:{fillColor:P,fontSize:7.5,halign:'center'},styles:{fontSize:7.5,cellPadding:1.3,lineColor:210,overflow:'linebreak'},
   head:[['Código','REF','Descripción','Uds','Ancho','Alto','m²','Material','Laminado','Soporte','Esp.','Acabados','INV','Proveedor','Obs.']],
   body:L.length?L.map(l=>[l.code||'',l.ref||'',l.desc||'',l.uds??'',l.w??'',l.h??'',m2(l).toFixed(2),[catLbl('mat',l.mat,l.matT),l.matPT].filter(Boolean).join('\n'),[catLbl('lam',l.lam,l.lamT),l.lamPT].filter(Boolean).join('\n'),[catLbl('sop',l.sop,l.sopT),l.sopPT].filter(Boolean).join('\n'),l.esp?l.esp+' mm':'',acaText(l),l.inv?'X':'',S.sups.get(l.sup)?.name||l.supT||'',l.obs||'']):[[{content:'Sin líneas de material',colSpan:15,styles:{halign:'center',textColor:150}}]],
   foot:L.length?[['','','Total',L.reduce((s,l)=>s+num(l.uds),0),'','',L.reduce((s,l)=>s+m2(l),0).toFixed(2),'','','','','','','','']]:undefined,footStyles:{fillColor:[243,240,250],textColor:30,fontStyle:'bold'},
   columnStyles:{0:{fontStyle:'bold',cellWidth:12},1:{cellWidth:9},2:{cellWidth:40},3:{halign:'right',cellWidth:8},4:{halign:'right',cellWidth:10},5:{halign:'right',cellWidth:10},6:{halign:'right',cellWidth:10},10:{cellWidth:9},12:{halign:'center',cellWidth:7}}});
  y=doc.lastAutoTable.finalY+5;const Cu=o.cuts||[];
  if(Cu.length){doc.autoTable({startY:y,theme:'grid',margin:{left:mg,right:mg},headStyles:{fillColor:P,fontSize:8},styles:{fontSize:8,cellPadding:1.3},head:[['Cortes de placa','Esp.','Ancho mm','Alto mm','Cant.','Etiqueta','Estado']],
   body:Cu.map(c=>[catLbl('sop',c.sop,c.sopT),c.esp?c.esp+' mm':'',c.w,c.h,c.qty,c.l||'',cst(c.st).n+(c.st==='ped'&&c.supT?' · '+c.supT:'')]),columnStyles:{2:{halign:'right'},3:{halign:'right'},4:{halign:'right'}}});y=doc.lastAutoTable.finalY+5}
  const Pd=(o.peds||[]);
  if(Pd.length){doc.autoTable({startY:y,theme:'grid',margin:{left:mg,right:mg},headStyles:{fillColor:[90,90,100],fontSize:8},styles:{fontSize:8,cellPadding:1.3},head:[['Proveedor','Pedido externo','Ref.','Cant.','Prevista','Estado']],
   body:Pd.map(p=>[S.sups.get(p.sup)?.name||p.supT||'',p.desc||'',p.ref||'',p.qty||'',fdate(p.dExp),pst(p.st).n])});y=doc.lastAutoTable.finalY+5}
  const box=(t,txt)=>{if(!txt)return;doc.autoTable({startY:y,theme:'grid',margin:{left:mg,right:mg},headStyles:{fillColor:[243,240,250],textColor:[60,40,110],fontSize:9},styles:{fontSize:9.5,cellPadding:2,minCellHeight:12},head:[[t]],body:[[txt]]});y=doc.lastAutoTable.finalY+4};
  box('Observaciones de fabricación',o.mfg);box('Notas',o.notes);const i=o.inst||{};if(ot?.loc&&(i.ops||i.bultos||i.carrier||i.hour))box('Entrega / instalación',[i.hour&&'Hora: '+i.hour,i.ops&&'Operarios: '+i.ops,i.bultos&&'Bultos: '+i.bultos,i.carrier&&'Transportista: '+i.carrier].filter(Boolean).join('   ·   '));
  doc.setFontSize(7.5);doc.setTextColor(150);doc.setFont('helvetica','normal');doc.text(`Impresa ${new Date().toLocaleString('es-ES')}  ·  PICTO Rotulación`,mg,290)});
 const name=list.length===1?`Orden_${list[0].num}.pdf`:`Ordenes_${list.length}_${todayISO()}.pdf`;save(name,doc.output('blob'))}

/* ================= arranque ================= */
async function init(){if(LS.get('side',false)&&!isMob())document.body.classList.add('noside');if(!$('.mback')){const mb=document.createElement('div');mb.className='mback';document.body.appendChild(mb)}applySettings();route();
 const[db,user,assets,dl]=await Promise.all([use('db'),use('user'),use('assets'),use('downloads')]);S.db=db;S.user=user;S.assets=assets;S.dl=dl;use('mcp').then(x=>{S.mcp=x;setTimeout(()=>autoBackup(),25000)});use('sample').then(x=>{S.sample=x});
 if(!db){$('#view').innerHTML='<div class="empty"><h2>No se puede acceder a la base de datos</h2><p>Abre esta aplicación desde claude.ai con tu sesión iniciada y con acceso concedido por el propietario.</p></div>';setSync();return}
 if(user){S.me=(await user.id())||'';S.meP=await user.me();S.isAdmin=await user.canEdit();const cw=await user.can('data.write');S.canWrite=cw===null?null:cw;
  if(S.canWrite===false)document.body.classList.add('ro');
  const me=S.meP;if(me)$('#me').innerHTML=`<img src="${esc(me.avatarUrl)}" alt=""><span></span>`,$('#me span').textContent=me.name||'';if(S.me&&me?.name)S.names[S.me]=me.name}
 setSync();subscribe()}
init();
}
