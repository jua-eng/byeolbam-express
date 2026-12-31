/* ===== 잠수 중인 캐릭터 옷 갈아입히기 =====
   접속하지 않은 친구, 직접 만든 친구 캐릭터, 접속한 채 자리를 비운 친구에게 옷을 입힌다.
   입은 사람은 돌아와서 그대로 입을지, 원래 옷으로 갈아입을지 고른다. G.dz={by:입혀 준 사람, was:원래 모습} */
const DZK=['o','t','n','r'],DZL=()=>({o:OUTFITS,t:HATS,n:SCARVES,r:TAILS}),DZT={o:'옷',t:'모자',n:'목도리',r:'꼬리·날개'},AFMS=3*60e3;
let dzT=null,dzL=null,dzQ=null,afAt=Date.now(),afOn=0,afHid=0;const dzSeen=new Map();
const dzPick=l=>{const q=normLook(l);return[q.o,q.t,q.n,q.r,q.x||0,q.y||0]};
const dzOk=a=>Array.isArray(a)&&a.length===6&&DZK.every((k,i)=>Number.isInteger(a[i])&&DZL()[k][a[i]]&&!DZL()[k][a[i]].gone);
const dzOn=(l,a)=>normLook({...l,o:a[0],t:a[1],n:a[2],r:a[3],x:a[4],y:a[5]});

/* ---------- 자리 비움: 3분 동안 손대지 않거나 화면을 내려 둔 지 1분이 지나면 ---------- */
for(const e of ['keydown','pointerdown','pointermove','touchstart','wheel'])addEventListener(e,()=>{afAt=Date.now();if(afOn)afTick()},{passive:true,capture:true});
function afTick(){const n=Date.now();afHid=document.hidden?afHid||n:0;const v=on&&(n-afAt>AFMS||afHid&&n-afHid>6e4)?1:0;if(v===afOn)return;afOn=v;if(!on)return;pushPresence(1);if(!v)setTimeout(dzAsk,600)}
setInterval(()=>{afTick();if(G.dz&&!afOn)dzAsk()},2000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){afAt=Date.now();afTick()}});
PUBS.push(()=>({af:afOn,dr:dzQ&&Date.now()-dzQ[0]<20e3?dzQ:null}));

/* ---------- 입혀진 쪽 ---------- */
function dzTake(by,a){if(!dzOk(a))return;dzAsk.at=0;if(!G.dz)G.dz={by,was:dzPick(G.look),a8:G.art?artQ()[8]||'':''};else G.dz.by=by;DZK.forEach((k,i)=>wear(k,a[i]));G.look.x=clamp(a[4]|0,-30,30);G.look.y=clamp(a[5]|0,-30,30);G.look=normLook(G.look);save();pushArt();last.me='';pushPresence(1);renderUI()}
function dzBack(){const z=G.dz;if(!z)return;if(dzOk(z.was)){DZK.forEach((k,i)=>G.look[k]=z.was[i]);G.look.x=z.was[4];G.look.y=z.was[5];if(G.art){const q=artQ();if(q.length>8){q[8]=z.a8||0;putQ(q)}}}G.dz=null;save();pushArt();last.me='';pushPresence(1);renderUI()}
function dzAsk(){if(!G.dz||!on||afOn||G.tut||document.hidden||!$('talk').hidden||panel||P.mg||P.tr||P.nol)return;const by=G.dz.by||'친구';if(dzAsk.at&&Date.now()-dzAsk.at<60e3)return;dzAsk.at=Date.now();
  say('어라, 옷이?',`자리를 비운 사이에 ${josa(by,'이','가')} 옷을 갈아입혀 놓았다! 그대로 입고 다닐까?`,[['그대로 입는다',()=>{G.dz=null;save();closeTalk();log(`${josa(by,'이','가')} 골라 준 옷을 입고 다니기로 했다.`)}],['원래 옷으로 갈아입는다',()=>{dzBack();closeTalk();log('원래 옷으로 갈아입었다.')}]])}
FRS.push((p,first)=>{const q=Array.isArray(p.dr)?p.dr:null,n=q?num(q[0],0,9e15):0,was=dzSeen.get(F.pid)||0;if(n)dzSeen.set(F.pid,n);if(!first&&n>was&&str(q[1],16)===G.pid&&(afOn||G.dz))dzTake(F.name,q[2])});
/* 접속하지 않은 사이에 갈아입혀진 옷은 방에 들어올 때 저장소에서 읽는다 */
function dzHome(d){const z=d?.dz;if(!z||typeof z!=='object'||d.pid!==G.pid)return;const at=num(z.at,0,9e15);if(!(at>(G.dzAt||0)))return;G.dzAt=at;dzTake(str(z.by,12)||'친구',dzPick(d.look))}

/* ---------- 입혀 주는 쪽 ---------- */
PT.dress='옷 갈아입히기';
const dzFind=()=>{if(!dzT)return null;if(dzT.k==='af'){const c=byPid(dzT.pid);return c&&fOf(c).p.af?{name:fOf(c).name,look:fOf(c).look,art:withF(c,()=>frArt)}:null}const o=(dzT.k==='npc'?pals:offL()).find(q=>q.pid===dzT.pid);return o||null};
function dzOpen(k,pid){dzT={k,pid};const o=dzFind();if(!o)return toast('지금은 갈아입힐 수 없어요');dzL=dzPick(o.look);if(playable()||P.sit)open_('dress')}
XUI.dress=()=>dzUI();
function dzUI(){if(panel?.t!=='dress')return;const B=$('pB'),o=dzFind();if(!o)return B.replaceChildren(el('p','center','지금은 갈아입힐 수 없어요. 친구가 돌아왔거나 자리를 떠났어요.'));
  const w=el('div','studio'),L=el('div'),R_=el('div'),v=el('div','pv'),c=el('canvas'),r=el('div','row center'),was=dzPick(o.look);c.width=c.height=50;v.append(c);const lk=dzOn(o.look,dzL),sp=sprite(lk,o.art&&dzL[0]!==was[0]?dressed(o.art):o.art||'');if(sp)c.getContext('2d').drawImage(sp.f[0],0,0);
  const same=JSON.stringify(dzL)===JSON.stringify(was);r.append(btn('이대로 입혀 주기',dzDone,'go',same),btn('되돌리기',()=>{dzL=was;dzUI()},'',same));L.append(v,r,el('p','sub',dzT.k==='npc'?'만든 친구에게는 모든 옷을 입힐 수 있어요.':'내 옷장에 있는 옷으로 입혀요. 내 옷은 없어지지 않아요. 친구는 돌아와서 그대로 입을지 고를 수 있어요.'));
  DZK.forEach((k,i)=>{const d=el('div','grp'),q=el('div','row');d.append(el('span','',DZT[k]));DZL()[k].forEach((it,j)=>{if(it.gone||j!==was[i]&&dzT.k!=='npc'&&!owned(it,j,k))return;const b=btn(it.n,()=>{dzL[i]=j;if(k==='t')dzL[4]=dzL[5]=0;const y=B.scrollTop;dzUI();B.scrollTop=y});b.setAttribute('aria-pressed',dzL[i]===j);q.append(b)});d.append(q);R_.append(d)});w.append(L,R_);B.replaceChildren(w)}
function dzDone(){const o=dzFind();if(!o||!dzOk(dzL))return dzUI();const was=dzPick(o.look),nl=dzOn(o.look,dzL),n=Date.now();
  if(dzT.k==='af')dzQ=[n,dzT.pid,[...dzL]];
  else{if(o.art&&dzL[0]!==was[0])o.art=dressed(o.art);o.look=nl;
    if(dzT.k==='npc'){o.lv=Math.max(n,(o.lv||0)+1);palDefs();srvSave()}
    else{o.dzl=[n,[...dzL]];palTake(palState(o.pid));const c=code;if(srvDb&&srvOk===c)srvDb.doc(`rooms/${c}/p/${o.pid.replace(/[^a-z0-9]/gi,'')}`).set({k:'p',pid:o.pid,name:o.name,info:o.info,look:nl,art:(o.art||'').length<4000?o.art:'',photo:(o.photo||'').length<4000?o.photo:'',at:o.at,dz:{by:G.name,at:n}}).catch(()=>toast('연결이 잠깐 끊겨서 친구에게는 전해지지 않았어요'))}}
  const q=ghosts().find(q=>q.o===o);if(q&&q.room===G.room){puff(q.x,q.y-22,'#ffe58a',18);gSay(q,pick(['오, 마음에 들어!','짜잔!','어때, 어울려?']),2600)}[7,12,16].forEach((k,i)=>bell(hz(k),i*.08,.07,.4));log(`${o.name}의 옷을 갈아입혀 주었다.`);toast(`${o.name}의 옷을 갈아입혔어요`);last.you='';pushPresence(1);save();close_();renderUI()}
const dzBtn=(k,pid)=>btn('옷 갈아입히기',()=>dzOpen(k,pid));
{const m=ACT.ghost;ACT.ghost=o=>[...m(o),['옷을 갈아입힌다',()=>dzOpen(o.gh.o.npc?'npc':'off',o.gh.o.pid)]]}
{const m=ACT.friend;ACT.friend=o=>{const c=o?.c||foc,L=m(o);if(c&&fOf(c)?.p.af)L.push(['잠수 중이다! 옷을 갈아입힌다',()=>dzOpen('af',fOf(c).pid)]);return L}}

/* ---------- 화면을 내려 둔 동안 ----------
   브라우저는 보이지 않는 창의 그리기를 멈춘다. 그러면 누가 업어 가거나 던져도 내 캐릭터가 따라가지 못하므로,
   느려지지 않는 작업 스레드의 신호로 움직임과 주고받기만 이어 간다(그리지는 않는다) */
let hidW=null,hidAt=0;
function hidTick(){const n=performance.now();if(!document.hidden||!on||n-hidAt<150)return;hidAt=n;try{readFriend();step(50);pushPresence()}catch(e){console.error(e)}}
function hidSet(){if(document.hidden&&!hidW){try{const u=URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),200)']));hidW=new Worker(u);URL.revokeObjectURL(u);hidW.onmessage=hidTick;hidW.onerror=e=>e.preventDefault?.()}catch{}}else if(!document.hidden&&hidW){hidW.terminate();hidW=null}}
document.addEventListener('visibilitychange',hidSet);setInterval(hidTick,250);hidSet();
