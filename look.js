/* ===== 공개 서버 구경하기 =====
   G.guest이면 캐릭터가 없다. 화면(lk)만 움직이고, 자리나 모습을 아무에게도 보내지 않으며(lkMute), 저장도 하지 않는다.
   P는 화면 밖(LKOFF)에 세워 두어서 그려지지도, 물건이나 친구에게 닿지도 않는다 */
const LKOFF=-999,lk={x:300,y:150,edge:0},lkK=new Set();
function lkMute(r){return G.guest&&r?{peers:()=>r.peers(),leave:async()=>r.leave(),presence:async()=>{}}:r}
const lkPark=()=>{P.x=P.y=LKOFF;P.go=null};
{const base=go;go=function(r,x,y){base(r,x,y);if(G.guest){lk.x=x;lk.y=y;lk.edge=0;lkPark();lkUI()}}}
{const base=begin;begin=function(){base();document.body.classList.toggle('lkon',!!G.guest);if(!G.guest)return;lk.x=300;lk.y=150;lkK.clear();lkPark();lkKey='';lkUI()}}
$('leaveBtn').addEventListener('click',()=>{if(!on)document.body.classList.remove('lkon')});
{const base=open_;open_=function(t){if(!G.guest)return base(t)}}
{const base=chatShow;chatShow=function(v){return base(v&&!G.guest)}}
/* ----- 화면 옮기기 ----- 방향키와 WASD, 화면 끌기, 휴대폰의 방향 단추. 열차에서는 끝까지 가면 옆 칸으로 넘어간다 */
const lkLim=()=>{const W=roomW(G.room),H=roomH(G.room),w=lo.width,h=lo.height;return[w>=W?W/2:w/2,w>=W?W/2:W-w/2,h>=H?h*.62:h*.62,h>=H?h*.62:H-h*.38]};
function lkMove(dx,dy){const [a,b,c,d]=lkLim(),x=clamp(lk.x+dx,a,b);const stop=dx&&x===clamp(lk.x,a,b);lk.x=x;lk.y=clamp(lk.y+dy,c,d);return stop?Math.sign(dx):0}
function lkEdge(s,n){if(!s||!CARS[G.room]){lk.edge=0;return}lk.edge+=n;if(lk.edge<1)return;const i=ORDER.indexOf(G.room)+s;lk.edge=0;if(ORDER[i])go(ORDER[i],s>0?0:roomW(ORDER[i]),150)}
STEPS.push(dt=>{if(!G.guest)return;lkPark();const has=k=>lkK.has(k)|0,dx=has('right')-has('left'),dy=has('down')-has('up'),v=dt*(lkK.has('run')?.42:.22);if(dx||dy)lkEdge(lkMove(dx*v,dy*v),dt/320);else if(!lkD)lk.edge=0;lkMove(0,0);lkUI()});
const lkOn=e=>on&&G.guest&&!typing(e)&&!document.querySelector('dialog[open]');
addEventListener('keydown',e=>{if(!lkOn(e)||e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==='Shift')lkK.add('run');if(KEYM[e.code]){e.preventDefault();lkK.add(KEYM[e.code])}});
addEventListener('keyup',e=>{if(e.key==='Shift')lkK.delete('run');lkK.delete(KEYM[e.code])});addEventListener('blur',()=>lkK.clear());
for(const b of document.querySelectorAll('.dpad button')){b.addEventListener('pointerdown',()=>{if(on&&G.guest)lkK.add(b.dataset.d)});for(const t of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(t,()=>lkK.delete(b.dataset.d))}
let lkD=null;mcv.addEventListener('pointerdown',e=>{if(!on||!G.guest||lkD)return;lkD={id:e.pointerId,x:e.clientX,y:e.clientY};mcv.setPointerCapture(e.pointerId);mcv.classList.add('grab')});
mcv.addEventListener('pointermove',e=>{if(lkD?.id!==e.pointerId)return;const k=cam.d/cam.s,dx=(lkD.x-e.clientX)*k,dy=(lkD.y-e.clientY)*k;lkD.x=e.clientX;lkD.y=e.clientY;const s=lkMove(dx,dy);if(s)lkEdge(s,Math.abs(dx)/70);else if(dx)lk.edge=0;tipAt('')});
for(const t of ['pointerup','pointercancel','lostpointercapture'])mcv.addEventListener(t,e=>{if(lkD?.id===e.pointerId){lkD=null;lk.edge=0;mcv.classList.remove('grab')}});
/* ----- 갈 곳 고르기 ----- 마을은 열차가 서 있지 않아도 바로 볼 수 있다 */
const lkBar=el('div','card');lkBar.id='lkBar';$('screen').after(lkBar);
function lkGo(r,k){if(!on||!G.guest)return;lkK.clear();if(CARS[r]){G.trn=pubTrain();G.room=r;go(r,roomW(r)/2,150)}else{G.trn=pubVisit(STOPS.indexOf(k));G.stAt=[code,G.trn.v];go(r,r==='sea'?402:r==='obs'?200:330,r==='st'?260:200)}wasMoving=line().moving;OB=objs();eachF(()=>{F.room=pubRoom(F.p);Fpos=null});renderUI()}
let lkKey='';
function lkUI(){const st=!CARS[G.room],k=st?line().k:-1,key=G.room+k;if(key===lkKey)return;lkKey=key;const row=(t,L)=>{const d=el('div','lkr');d.append(el('b','',t),...L.map(([n,r,v])=>{const o=G.room===r&&(v===undefined||v===k),b=btn(n,()=>{b.blur();lkGo(r,v)});b.setAttribute('aria-pressed',o);return b}));return d},h=el('div','lkh'),p=el('p');
  p.append(el('b','','구경하는 중이에요'),el('span','',matchMedia('(pointer:coarse)').matches?'화면을 끌거나 방향 단추를 눌러 둘러보세요. 다른 사람에게는 보이지 않아요.':'화면을 끌거나 방향키로 둘러보세요. 다른 사람에게는 보이지 않아요.'));
  h.append(p,btn('캐릭터로 타기',()=>{$('leaveBtn').click();pickFor({c:PUB})},'go'));
  lkBar.replaceChildren(h,row('열차',ORDER.map(r=>[CARS[r].n,r])),row('마을',STOPS.flatMap(v=>[[VIL[v].n,'st',v],...(v===2?[['바닷속','sea',v]]:v===3?[['천문대','obs',v]]:[])])))}
