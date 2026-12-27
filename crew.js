/* ===== 여럿이 함께 타기 =====
   게임의 다른 부분은 친구 한 사람을 F(정보), Fpos(화면 속 자리), fEmo(몸짓) 같은 이름으로 다룬다.
   여기서는 사람마다 그 값들을 한 벌씩 두고(crew), withF로 한 벌을 꺼내 쓴 뒤 제자리에 넣는다.
   아무도 꺼내지 않은 때의 F는 foc, 곧 오른쪽 프로필 카드에 보이는 친구다. */
const CREWMAX=6,CCOL=['#ef9fae','#8fd0f0','#b4dc8c','#d3a9f0','#f5b87a','#7fe0d0','#f2e27a','#a8b4ff','#ff9a7a','#c8e8a0','#f0a0e8','#9ad0b0','#e0c0a0','#80b0e8','#e87a9a','#b8f0f0','#d8d8e8','#c89af0','#98e080'];
let crew=[],cur=null,foc=null,deep=0;
const roomMax=(c=code)=>c===PUB?20:CREWMAX;
const mkCtx=()=>({F:null,Fpos:null,frArt:'',frPhoto:'',fsay:null,fEmo:null,fHold:null,skew:1e15,seenF:{say:0,ball:'',ice:0,emo:0,act:'',note:0,room:''},fUp:0,seenDig:0,fTaps:0,fHit:0,fFly:null,seenJ:0,seenJe:0,seenBk:0,seenSw:0,fSw:0,fFall:0,wasFl:0,seenFw:0,fCast:null,fYank:null,seenHk:0,seenPs:0,seenSh:0,seenNc:0,fShow:null,seenSp:0,fDip:0,seenSd:0,fSnHit:0,fSnT:0,fSnFull:0,cs:{a:[],last:null},kf:0,kfb:0,col:CCOL[0]});
const stash=c=>Object.assign(c,{F,Fpos,frArt,frPhoto,fsay,fEmo,fHold,skew,seenF,fUp,seenDig,fTaps,fHit,fFly,seenJ,seenJe,seenBk,seenSw,fSw,fFall,wasFl,seenFw,fCast,fYank,seenHk,seenPs,seenSh,seenNc,fShow,seenSp,fDip,seenSd,fSnHit,fSnT,fSnFull,cs:CS.f,kf:kAt.f,kfb:kAt.fb});
const load_=c=>{({F,Fpos,frArt,frPhoto,fsay,fEmo,fHold,skew,seenF,fUp,seenDig,fTaps,fHit,fFly,seenJ,seenJe,seenBk,seenSw,fSw,fFall,wasFl,seenFw,fCast,fYank,seenHk,seenPs,seenSh,seenNc,fShow,seenSp,fDip,seenSd,fSnHit,fSnT,fSnFull}=c);CS.f=c.cs;kAt.f=c.kf;kAt.fb=c.kfb};
function swapF(c){if(cur&&c===cur)return;if(cur)stash(cur);cur=c||mkCtx();load_(cur)}
function withF(c,fn){if(!c)return;const o=cur;swapF(c);deep++;try{return fn(c)}finally{deep--;swapF(deep?o:foc)}}
const eachF=fn=>{for(const c of [...crew])withF(c,fn)},findF=fn=>crew.find(c=>withF(c,fn))||null,someF=fn=>!!findF(fn);
/* 꺼내지 않고 읽기 */
const fOf=c=>c?c===cur?F:c.F:null,posOf=c=>c===cur?Fpos:c.Fpos,artOf=c=>c===cur?frArt:c.frArt;
const byPid=p=>p?crew.find(c=>fOf(c)?.pid===p)||null:null,here=()=>F?.room===G.room,namesF=fn=>crew.filter(c=>withF(c,fn)).map(c=>fOf(c).name);
/* 오른쪽 카드에 보일 친구를 바꾼다. 건네기, 던지기 같은 일은 이 친구에게 한다 */
function setFocus(c){if(palSel&&c&&crew.includes(c)){palSel='';last.you=''}if(!c||c===foc||!crew.includes(c))return;foc=c;if(!deep)swapF(c);last.you='';last.c2=''}
function crewAdd(){const c=mkCtx();c.col=CCOL.find(q=>!crew.some(z=>z.col===q))||CCOL[0];crew.push(c);if(!foc){foc=c;if(!deep)swapF(c)}return c}
function crewDrop(c){crew=crew.filter(q=>q!==c);if(duC===c)duC=null;if(foc===c){foc=crew[0]||null;last.you='';if(!deep)swapF(foc)}}
function crewClear(){crew=[];foc=duC=null;swapF(null)}
/* 가까이 있는 모두와 조금씩 친해진다 */
const nearUp=n=>eachF(()=>{if(here())friendUp(n)});

/* ===== 둘이 하는 놀이의 짝 =====
   같은 탁자에 여럿이 있으면 먼저 온 두 사람이 짝이 된다. 짝을 정하면 cp에 번호를 적어 알리고, 이미 짝이 있는 사람은 고르지 않는다 */
let duC=null;
const duOk=(c,t)=>{const f=fOf(c);return!!f&&f.act===t&&(!f.p.cp||f.p.cp===G.pid)&&(t!=='gun'||f.p.gun?.m==='duo')};
function duo(t){if(duC&&(!crew.includes(duC)||!duOk(duC,t)))duC=null;if(!duC&&panel?.act===t)duC=crew.filter(c=>duOk(c,t)).sort((a,b)=>(fOf(b).p.cp===G.pid)-(fOf(a).p.cp===G.pid)||(fOf(a).peer<fOf(b).peer?-1:1))[0]||null;return!!duC}
const duP=()=>fOf(duC)?.p,duN=()=>fOf(duC)?.name||'친구',duR=()=>duC?withF(duC,role):0,duUp=n=>duC&&withF(duC,()=>friendUp(n));
const duPub=()=>panel?.act&&duo(panel.act)&&(panel.act!=='gun'||gn?.m==='duo')?fOf(duC).pid:'';

/* ===== 마을 만들기에 보탠 손길 =====
   사람마다 자기가 보탠 수를 알리고, 모두의 몫을 더해서 본다. 먼저 내린 사람의 몫은 남은 사람이 기억해 두고 함께 알린다 */
let evO={v:null,m:{}},evAtT=0;
const evTake=(pid,n)=>{const v=line().v;if(evO.v!==v)evO={v,m:{}};if(!pid||!Array.isArray(n)||!evO.m[pid]&&Object.keys(evO.m).length>11)return;const a=evO.m[pid]||=[];n.slice(0,6).forEach((q,i)=>a[i]=Math.max(a[i]||0,num(q,0,1e6)|0))};
function evGather(){const t=performance.now();if(t-evAtT<60)return;evAtT=t;const v=line().v;if(evO.v!==v)evO={v,m:{}};
  for(const c of crew){const f=fOf(c);if(!f)continue;if(f.p.ev?.v===v)evTake(f.pid,f.p.ev.n);const o=f.p.eo;if(o?.v===v&&o.m&&typeof o.m==='object')for(const [p,n] of Object.entries(o.m).slice(0,12)){if(!Array.isArray(n))continue;if(p!==G.pid)evTake(str(p,16),n);else{if(!mineEv(v))co.ev={v,n:[]};n.slice(0,6).forEach((q,i)=>co.ev.n[i]=Math.max(co.ev.n[i]||0,num(q,0,1e6)|0))}}}}
const evPub=()=>{const v=line().v,m={};if(evO.v!==v)return 0;for(const [p,n] of Object.entries(evO.m)){const f=fOf(byPid(p)),q=f?.p.ev?.v===v?f.p.ev.n:[];if(n.some((k,i)=>k>(q?.[i]||0)))m[p]=n}return Object.keys(m).length?{v,m}:0};
const evOthers=i=>{evGather();return evO.v===line().v?Object.values(evO.m).reduce((s,n)=>s+(n[i]||0),0):0};

/* ===== 오른쪽 프로필: 가운데 카드 양옆으로 옆 친구의 카드가 살짝 보이고, 넘기면 차례로 바뀐다 ===== */
/* 카드에 나올 사람: 함께 탄 친구(없으면 접속하지 않은 친구) 다음에 만든 친구 캐릭터 */
const deckL=()=>code?[...(crew.length?crew.map(c=>({c})):offs.map(o=>({o}))),...pals.map(o=>({o}))]:[];
const deckN=()=>deckL().length,deckI=()=>{const L=deckL(),i=palSel?L.findIndex(q=>q.o?.pid===palSel):-1;return i>=0?i:crew.length?Math.max(0,crew.indexOf(foc)):0},deckAt=()=>deckL()[deckI()]?.o||null;
function deckGo(d){const L=deckL(),n=L.length;if(n<2)return;const q=L[(deckI()+d+n)%n];if(q.c){palSel='';setFocus(q.c)}else palSel=q.o.pid;last.you='';bell(hz(d>0?12:9),0,.035,.12);renderUI();const k=$('you').querySelector('.deck .mid');if(k){k.classList.remove('l','r');void k.offsetWidth;k.classList.add(d>0?'r':'l')}}
const deckOf=i=>{const L=deckL(),n=L.length,{c,o}=L[(i+n)%n],f=fOf(c);return f?{look:f.look,art:artOf(c),photo:c===cur?frPhoto:c.frPhoto,name:f.name,col:c.col}:{look:o.look,art:o.art,photo:o.photo,name:o.name,col:o.npc?PALCOL:'#6a7086'}};
const deckKey=()=>{const n=deckN(),i=deckI();return pals.length+(n<2?''+n:[n,i,...[i-1,i+1].map(k=>{const q=deckOf(k);return[q.name,JSON.stringify(q.look),q.art.length,q.photo.length,q.col]})].join())};
/* 카드 묶음을 만든다. mid는 가운데 카드에 들어갈 것 */
function deck(mid,col){const n=deckN(),w=el('div','deck'+(n>1?' many':'')),m=el('div','mid');m.style.setProperty('--fc',col);m.append(...mid);if(n<2){w.append(m);return[w]}
  const i=deckI(),side=(k,cls)=>{const q=deckOf(k),b=btn('',()=>deckGo(cls==='pl'?-1:1),'peek '+cls),f=el('div','photo'),c=el('canvas'),im=el('img');im.alt='';f.append(c,im);face(f,c,im,q.look,q.art,q.photo);b.style.setProperty('--fc',q.col);b.setAttribute('aria-label',`${q.name} 프로필 보기`);b.tabIndex=-1;b.append(f);return b},arr=(t,d,a,cls)=>{const b=btn(t,()=>deckGo(d),'arr '+cls);b.setAttribute('aria-label',a);return b};
  let x0=null;w.onpointerdown=e=>{x0=e.clientX};w.onpointerup=e=>{if(x0!==null&&Math.abs(e.clientX-x0)>36)deckGo(e.clientX<x0?1:-1);x0=null};w.onpointercancel=()=>x0=null;
  w.append(side(i-1,'pl'),side(i+1,'pr'),m,arr('‹',-1,'이전 친구','al'),arr('›',1,'다음 친구','ar'));
  const d=el('div','dots');for(let k=0;k<n;k++){const q=deckOf(k),b=btn('',()=>{if(k!==deckI())deckGo(k-deckI())});b.style.setProperty('--fc',q.col);b.setAttribute('aria-label',`${q.name} 프로필`);b.setAttribute('aria-pressed',k===i);d.append(b)}return[w,d]}
