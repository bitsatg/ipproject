// ══════════════════════════════════════════════
//  FindIt v2 — Campus Lost & Found Board
//  Internet Programming I · Group Project
// ══════════════════════════════════════════════

const URGENT = 7;
const CICO   = {'Electronics':'💻','Clothing':'👕','Books & Stationery':'📖','ID & Cards':'🪪','Bags & Accessories':'🎒','Keys':'🔑','Money & Wallet':'💰','Sports & Gym':'⚽','Other':'📦'};
const ci     = c => CICO[c]||'📦';

let items   = JSON.parse(localStorage.getItem('fi2_items')||'[]');
let dark    = localStorage.getItem('fi2_dark')==='true';
let selType = 'lost';
let fF='all', fC='all', fS='', fO='newest';
let vid=null;

// ── SEED ──────────────────────────────────
if(!items.length){
  const ago=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.toISOString().split('T')[0]};
  items=[
    {id:uid(),type:'lost',title:'Black Samsung Galaxy Buds Pro',desc:'Left earbud has a faint scratch. Matte black charging case with a white cat sticker on the lid. Last seen on the cafeteria table near the window seats.',location:'Cafeteria, Block C',date:ago(0),category:'Electronics',name:'Ahmad Razif',matric:'2022045678',contact:'012-334 5567 · ahmad.razif@student.edu',ts:Date.now()-3600e3},
    {id:uid(),type:'found',title:'Student ID Card',desc:'Name partially visible — appears to start with "Nur". Card has a bent corner. Found beside the photocopier on Level 2. Please bring proof of ownership.',location:'Library, Level 2',date:ago(1),category:'ID & Cards',name:'Siti Nabilah',matric:'2021088423',contact:'siti.nabilah@student.edu',ts:Date.now()-86400e3},
    {id:uid(),type:'lost',title:'Purple IKEA Water Bottle (1L)',desc:'Tall purple bottle, white screw cap, small dent near the base. "Wei Jian" written in black marker on the bottom. Has a holographic sticker on the side.',location:'Lecture Hall A, Row 3',date:ago(2),category:'Other',name:'Lim Wei Jian',matric:'2022067891',contact:'013-882 4490',ts:Date.now()-172800e3},
    {id:uid(),type:'found',title:'Keyring — 3 keys + yellow rubber duck',desc:'Silver keyring, 3 keys of different sizes, yellow rubber duck charm. No name tag. Found on an outdoor bench near Block E parking bay.',location:'Outdoor Bench, Block E',date:ago(1),category:'Keys',name:'Priya Devi',matric:'2020033312',contact:'011-2243 9910 · priya.devi@student.edu',ts:Date.now()-90000e3},
    {id:uid(),type:'claimed',title:'Dell 65W Laptop Charger',desc:'Black Dell charger, yellow barrel tip. Owner has been reunited with their charger. Case closed.',location:'Computer Lab 3',date:ago(5),category:'Electronics',name:'Muhd Hafiz',matric:'2023001122',contact:'hafiz@student.edu',ts:Date.now()-432000e3},
    {id:uid(),type:'lost',title:'Organic Chemistry Textbook 8th Ed.',desc:'McMurry 8th Edition. "Amirah Zainudin" in blue pen inside front cover. Multiple yellow-highlighted pages. Sticky note bookmark at Chapter 12.',location:'Study Lounge, Block A',date:ago(3),category:'Books & Stationery',name:'Amirah Zainudin',matric:'2022078934',contact:'012-772 3490',ts:Date.now()-259200e3},
    {id:uid(),type:'lost',title:'Navy Blue Drawstring Gym Bag',desc:'Generic navy drawstring bag containing a towel, roll-on deodorant and a red water bottle. Likely left in the changing room after Wednesday evening PE class.',location:'Sports Complex, Changing Room',date:ago(9),category:'Bags & Accessories',name:'Farid Iskandar',matric:'2021055667',contact:'farid.isk@student.edu',ts:Date.now()-777600e3},
    {id:uid(),type:'found',title:'HP 35s Scientific Calculator',desc:'Silver and black HP scientific calculator. No name or sticker. Found left on a desk after the 9am Mathematics exam session ended.',location:'Exam Hall 2, Row 7',date:ago(4),category:'Electronics',name:'Nurul Ain',matric:'2023009988',contact:'013-554 2231',ts:Date.now()-345600e3},
  ];
  save();
}

// ── HELPERS ────────────────────────────────
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
function save(){localStorage.setItem('fi2_items',JSON.stringify(items))}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#039;')}
function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600)}
function daysAgo(ds){if(!ds)return 0;const t=new Date();t.setHours(0,0,0,0);return Math.round((t-new Date(ds+'T00:00:00'))/86400e3)}
function fmtDate(ds){if(!ds)return '—';return new Date(ds+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}
function relDate(ds){const n=daysAgo(ds);if(n===0)return 'Today';if(n===1)return 'Yesterday';if(n<7)return n+'d ago';return fmtDate(ds)}
function isUrg(it){return it.type!=='claimed'&&daysAgo(it.date)>=URGENT}

// ── DARK MODE ──────────────────────────────
function applyDark(){
  document.body.classList.toggle('dark',dark);
  document.getElementById('dark-btn').textContent=dark?'☀️ Light':'🌙 Dark';
  localStorage.setItem('fi2_dark',dark);
}
document.getElementById('dark-btn').addEventListener('click',()=>{dark=!dark;applyDark()});
applyDark();

// ── STATS ──────────────────────────────────
function updateStats(){
  const l=items.filter(i=>i.type==='lost').length;
  const f=items.filter(i=>i.type==='found').length;
  const c=items.filter(i=>i.type==='claimed').length;
  const t=items.length;
  const rate=t?Math.round(c/t*100):0;
  const urg=items.filter(i=>isUrg(i)).length;
  document.getElementById('hs-total').textContent=t;
  document.getElementById('hs-lost').textContent=l;
  document.getElementById('hs-found').textContent=f;
  document.getElementById('hs-claimed').textContent=c;
  document.getElementById('hs-rate').textContent=rate+'% success rate';
  document.getElementById('hs-ls').textContent=urg?'⚠️ '+urg+' urgent':'Awaiting owner';
  document.getElementById('hs-fs').textContent=f+' needing owner';
  document.getElementById('hs-ts').textContent=c+' reunited so far';
}

// ── FILTER + SORT ──────────────────────────
function filtered(){
  let list=[...items];
  if(fF!=='all') list=list.filter(i=>i.type===fF);
  if(fC!=='all') list=list.filter(i=>i.category===fC);
  if(fS.trim()){
    const q=fS.toLowerCase();
    list=list.filter(i=>[i.title,i.desc,i.location,i.category,i.name,i.matric,i.contact].some(v=>(v||'').toLowerCase().includes(q)));
  }
  const sf={newest:(a,b)=>b.ts-a.ts,oldest:(a,b)=>a.ts-b.ts,urgent:(a,b)=>daysAgo(b.date)-daysAgo(a.date),'lost-first':(a,b)=>(a.type==='lost'?-1:1)-(b.type==='lost'?-1:1),'found-first':(a,b)=>(a.type==='found'?-1:1)-(b.type==='found'?-1:1)};
  list.sort(sf[fO]||sf.newest);
  return list;
}

// ── RENDER ─────────────────────────────────
function render(){
  const board=document.getElementById('board');
  const list=filtered();
  document.getElementById('rc').textContent=list.length+' item'+(list.length!==1?'s':'');
  if(!list.length){
    board.innerHTML='<div class="empty"><div class="empty-ico">🔍</div><h3>Nothing here yet</h3><p>Try a different filter, or be the first to post a notice.</p></div>';
    updateStats();return;
  }
  board.innerHTML='';
  list.forEach((it,i)=>{board.appendChild(mkCard(it,i))});
  updateStats();
}

function mkCard(it,i){
  const div=document.createElement('div');
  const urg=isUrg(it);
  const tc=it.type==='lost'?'tl':it.type==='found'?'tf':'tc';
  div.className='notice '+tc+(urg?' urg':'');
  div.dataset.id=it.id;
  div.style.animationDelay=(i*0.033)+'s';

  const resLabel=it.type==='found'?'✅ Claimed':it.type==='lost'?'🟢 Mark Found':'↩ Reopen';
  const resAct=it.type==='claimed'?'reopen':'resolve';
  const bd=it.type==='lost'?'bl':it.type==='found'?'bf':'bc';

  div.innerHTML=`
    <div class="nimg">${ci(it.category)}</div>
    <div class="nbody">
      <div class="ntop">
        <div class="brow">
          <span class="tbadge ${bd}">${it.type==='lost'?'Lost':it.type==='found'?'Found':'Claimed'}</span>
          ${urg?`<span class="ubadge">⚠️ ${daysAgo(it.date)}d — urgent</span>`:''}
        </div>
        <span class="ndate">${relDate(it.date)}</span>
      </div>
      <div class="ntitle">${esc(it.title)}</div>
      <div class="ndesc">${esc(it.desc)}</div>
      <div class="chips">
        ${it.location?`<span class="chip">📍 ${esc(it.location)}</span>`:''}
        <span class="chip">${ci(it.category)} ${esc(it.category)}</span>
        ${it.matric?`<span class="chip">🎓 ${esc(it.matric)}</span>`:''}
      </div>
      <div class="ncontact"><strong>${esc(it.name||'Anonymous')}</strong>${it.contact?` · ${esc(it.contact)}`:''}</div>
      <div class="nfoot">
        <button class="ab" data-a="view" data-id="${it.id}">👁 View</button>
        <button class="ab ab-res" data-a="${resAct}" data-id="${it.id}">${resLabel}</button>
        <button class="ab" data-a="copy" data-id="${it.id}">🔗</button>
        <button class="ab ab-del" data-a="del" data-id="${it.id}">🗑</button>
      </div>
    </div>`;
  return div;
}

// ── BOARD EVENTS ───────────────────────────
document.getElementById('board').addEventListener('click',e=>{
  const btn=e.target.closest('[data-a]');
  if(btn){
    e.stopPropagation();
    const {a,id}=btn.dataset;
    const it=items.find(i=>i.id===id);
    if(!it) return;
    if(a==='view'){openDet(id)}
    else if(a==='del'){if(!confirm('Remove this notice?'))return;items=items.filter(i=>i.id!==id);save();render();toast('🗑 Notice removed')}
    else if(a==='resolve'){it.type=it.type==='lost'?'found':'claimed';save();render();toast(it.type==='found'?'🟢 Marked as Found!':'✅ Marked as Claimed — great!')}
    else if(a==='reopen'){it.type='found';save();render();toast('↩ Reopened as Found')}
    else if(a==='copy'){
      const tx=`[FindIt] ${it.type.toUpperCase()}: "${it.title}" | ${it.location||'?'} | Contact: ${it.name}${it.matric?' ('+it.matric+')':''} ${it.contact||''}`;
      navigator.clipboard.writeText(tx).then(()=>toast('📋 Copied to clipboard!'),()=>toast('ℹ️ '+it.title));
    }
    return;
  }
  const card=e.target.closest('.notice');
  if(card) openDet(card.dataset.id);
});

// ── DETAIL MODAL ───────────────────────────
function openDet(id){
  const it=items.find(i=>i.id===id);if(!it) return;
  vid=id;
  document.getElementById('dm-title').textContent=it.title;
  document.getElementById('dm-img').textContent=ci(it.category);
  document.getElementById('dm-desc').textContent=it.desc||'—';
  document.getElementById('dm-loc').textContent=it.location||'Not specified';
  document.getElementById('dm-date').textContent=fmtDate(it.date);
  document.getElementById('dm-cat').textContent=it.category||'—';
  document.getElementById('dm-posted').textContent=relDate(it.date);
  document.getElementById('dm-cname').textContent=(it.name||'Anonymous')+(it.matric?' · '+it.matric:'');
  document.getElementById('dm-cdetail').textContent=it.contact||'No contact provided';

  const urg=isUrg(it);
  const bd=it.type==='lost'?'bl':it.type==='found'?'bf':'bc';
  document.getElementById('dm-brow').innerHTML=`<span class="tbadge ${bd}">${it.type==='lost'?'Lost':it.type==='found'?'Found':'Claimed'}</span>`+(urg?`<span class="ubadge">⚠️ ${daysAgo(it.date)} days old — urgent</span>`:'');

  const acts=document.getElementById('dm-acts');
  const rl=it.type==='found'?'✅ Mark Claimed':it.type==='lost'?'🟢 Mark Found':'↩ Reopen';
  acts.innerHTML=`<button class="ma primary" id="dm-res">${rl}</button><button class="ma" id="dm-cp">🔗 Copy Notice</button><button class="ma danger" id="dm-del">🗑 Remove</button>`;

  document.getElementById('dm-res').onclick=()=>{
    const i=items.find(x=>x.id===vid);if(!i) return;
    if(i.type==='claimed'){i.type='found';toast('↩ Reopened')}
    else{i.type=i.type==='lost'?'found':'claimed';toast('✅ Status updated!')}
    save();closeDet();render();
  };
  document.getElementById('dm-cp').onclick=()=>{
    const i=items.find(x=>x.id===vid);if(!i) return;
    const tx=`[FindIt] ${i.type.toUpperCase()}: "${i.title}" | ${i.location||'?'} | Contact: ${i.name}${i.matric?' ('+i.matric+')':''} ${i.contact||''}`;
    navigator.clipboard.writeText(tx).then(()=>toast('📋 Copied!'),()=>toast('ℹ️ '+i.title));
  };
  document.getElementById('dm-del').onclick=()=>{
    if(!confirm('Remove this notice?')) return;
    items=items.filter(x=>x.id!==vid);save();closeDet();render();toast('🗑 Removed');
  };
  document.getElementById('det-ov').classList.remove('hidden');
  document.body.style.overflow='hidden';
}
function closeDet(){document.getElementById('det-ov').classList.add('hidden');document.body.style.overflow='';vid=null}
document.getElementById('dm-close').addEventListener('click',closeDet);
document.getElementById('det-ov').addEventListener('click',e=>{if(e.target===document.getElementById('det-ov'))closeDet()});

// ── POST MODAL ─────────────────────────────
function openPost(){document.getElementById('f-date').value=new Date().toISOString().split('T')[0];document.getElementById('post-ov').classList.remove('hidden');document.body.style.overflow='hidden'}
function closePost(){document.getElementById('post-ov').classList.add('hidden');document.body.style.overflow=''}
document.getElementById('open-post').addEventListener('click',openPost);
document.getElementById('pm-close').addEventListener('click',closePost);
document.getElementById('post-ov').addEventListener('click',e=>{if(e.target===document.getElementById('post-ov'))closePost()});

document.querySelector('.tpick').addEventListener('click',e=>{
  const b=e.target.closest('[data-t]');if(!b) return;
  selType=b.dataset.t;
  document.querySelectorAll('[data-t]').forEach(x=>{x.className='tp t'+x.dataset.t[0]+(x.dataset.t===selType?' on':'')});
});

['f-title','f-desc'].forEach(id=>{
  const el=document.getElementById(id),cc=document.getElementById(id==='f-title'?'tcc':'dcc');
  el.addEventListener('input',()=>cc.textContent=el.value.length);
});

document.getElementById('sub-btn').addEventListener('click',()=>{
  const v=id=>document.getElementById(id).value.trim();
  const title=v('f-title'),desc=v('f-desc'),loc=v('f-loc'),date=document.getElementById('f-date').value,
        cat=document.getElementById('f-cat').value,name=v('f-name'),matric=v('f-matric'),contact=v('f-contact');
  if(!title){toast('⚠️ Item name is required');return}
  if(!desc) {toast('⚠️ Description is required');return}
  if(!name) {toast('⚠️ Your name is required');return}
  if(!contact){toast('⚠️ Contact info is required');return}
  items.unshift({id:uid(),type:selType,title,desc,location:loc,date,category:cat,name,matric,contact,ts:Date.now()});
  save();closePost();render();toast('📌 Notice pinned to the board!');
  ['f-title','f-desc','f-loc','f-name','f-matric','f-contact'].forEach(id=>document.getElementById(id).value='');
  document.getElementById('tcc').textContent='0';document.getElementById('dcc').textContent='0';
  selType='lost';document.querySelectorAll('[data-t]').forEach(x=>{x.className='tp t'+x.dataset.t[0]+(x.dataset.t==='lost'?' on':'')});
});

// ── CONTROLS ──────────────────────────────
document.querySelector('.fgrp').addEventListener('click',e=>{
  const b=e.target.closest('[data-f]');if(!b) return;
  fF=b.dataset.f;
  const cls={all:'on-a',lost:'on-l',found:'on-f',claimed:'on-c'};
  document.querySelectorAll('[data-f]').forEach(x=>{
    x.className='fbtn'+(x.dataset.f==='lost'?' fl':x.dataset.f==='found'?' ff':x.dataset.f==='claimed'?' fc':'')+(x.dataset.f===fF?' '+cls[fF]:'');
  });
  render();
});
document.getElementById('catbar').addEventListener('click',e=>{
  const b=e.target.closest('[data-cat]');if(!b) return;
  fC=b.dataset.cat;
  document.querySelectorAll('[data-cat]').forEach(x=>x.classList.toggle('on',x.dataset.cat===fC));
  render();
});
document.getElementById('srch').addEventListener('input',e=>{fS=e.target.value;render()});
document.getElementById('srt').addEventListener('change',e=>{fO=e.target.value;render()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeDet();closePost()}});

// ── INIT ──────────────────────────────────
render();
