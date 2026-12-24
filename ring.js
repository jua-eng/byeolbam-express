/* ===== 반려동물 둘레에 뜨는 동그란 버튼 =====
   동물을 누르거나 반려동물 칸의 그림을 누르면 열린다. 쓰다듬기는 여러 번 누를 수 있게 열어 두고, 나머지는 누르면 닫힌다 */
Object.assign(ICON,{rg_pet:['.rr..rr.','rrrrrrrr','rwrrrrrr','rrrrrrrr','.rrrrrr.','..rrrr..','...rr...','........'],rg_sit:['........','.n....n.','.nnnnnn.','.nknnkn.','.nnppnn.','..nnnn..','vvvvvvvv','.vvvvvv.'],rg_come:['..n..n..','..n..n..','n......n','n..nn..n','..nnnn..','.nnnnnn.','.nnnnnn.','..n..n..'],
  rg_head:['...yy...','..yyyy..','..nnnn..','.nnnnnn.','.nwwwwn.','.wkwwkw.','.wwwwww.','..wwww..'],rg_arm:['.nnnn...','nnnnnn..','wkwwkw..','wwwwww..','.wwwwyy.','bbbbyyyy','bbbbbyy.','bbbbbbb.'],rg_ride:['..nn....','..ww....','..bb..y.','..bb.yyy','yyyyyyyk','yyyyyyy.','y.y..y.y','y.y..y.y'],
  rg_down:['...yy...','...yy...','...yy...','yyyyyyyy','.yyyyyy.','..yyyy..','...yy...','........'],rg_play:['..rrrr..','.rwwrrr.','rrwrrrrr','wwwwwwww','wwwwwwww','rrrrrrrr','.rrrrrr.','..rrrr..'],rg_hat:['...ww...','...rr...','..rrrr..','..rrrrr.','.rrrrrr.','.rrrrrr.','wwwwwwww','wwwwwwww'],
  rg_scarf:['........','.yyyyyy.','yyyyyyyy','.yyyyyy.','....yyy.','....yyy.','....yyy.','....w.w.'],rg_look:['.bbbb...','bwwwwb..','bwwwwb..','bwwwwb..','bwwwwb..','.bbbbn..','.....nn.','......nn'],rg_back:['...y....','..yy....','.yyyyyy.','yyyyyyy.','.yyyyyyy','..yy..yy','...y..yy','....yyy.']});
let ring=null;const ringEl=el('div');ringEl.id='ring';ringEl.hidden=true;ringEl.setAttribute('role','group');$('screen').append(ringEl);
const ringZ=()=>{const Z=ring&&ZO.get(ring.pid);return Z&&Z.o&&Z.room===G.room?Z:null};
function ringOff(){if(!ring)return;ring=null;ringEl.hidden=true;ringEl.replaceChildren()}
function ringOpen(pid,sub=''){const Z=ZO.get(pid);if(!Z?.o||Z.room!==G.room)return false;P.go=null;ring={pid,sub};ringUI();return true}
/* [그림, 이름, 할 일, 누른 뒤에도 열어 둘지] */
function ringList(Z){const mine=Z.o.pid===G.pid,k=Z.k,sea=G.room==='sea',q=mine?G.zoo.o[k]:null,L=[];
  if(ring.sub==='toy')return[...toyMine().map(i=>[i,TOYS[i][5],()=>toyPlay(i)]),['rg_back','뒤로',()=>ringOpen(ring.pid),1]];
  L.push(['rg_pet','쓰다듬기',()=>zoPet(Z.o.pid),1]);
  if(mine){if(!sea&&!Z.ride&&!Z.bath)L.push(zoSat()?['rg_come','따라와',()=>zoSit(false)]:['rg_sit','앉아',()=>zoSit(true)]);
    if(!sea&&zoSmall(k)){if(Z.ride!==1)L.push(['rg_head','머리에',()=>zoMode(1)]);if(Z.ride!==2)L.push(['rg_arm','어깨에',()=>zoMode(2)])}
    if(!sea&&zoBig(k)&&!Z.ride&&!Z.bath)L.push(['rg_ride','올라타기',()=>zoMode(3)]);if(Z.ride)L.push(['rg_down',zoBig(k)?'내리기':'내려 주기',()=>zoMode(0)]);
    if(!sea&&!Z.bath)L.push(toyMine().length>1?['rg_play','놀아 주기',()=>ringOpen(ring.pid,'toy'),1]:['ball','공 던지기',()=>toyPlay('ball')]);
    for(const [b,i,on_,off] of [[1,'rg_hat','모자 쓰기','모자 벗기'],[2,'rg_scarf','목도리','목도리 풀기']])if(G.zoo.w&b)L.push([i,q.w&b?off:on_,()=>{zoWear(b);ringUI()},1])}
  L.push(['rg_look','살펴보기',tell(`${Z.o.n} · ${ZK[k][0]}`,(mine?'':`${Z.o.who}의 반려동물. `)+ZK[k][4])]);return L}
function ringUI(){const Z=ringZ();if(!Z)return ringOff();ringEl.setAttribute('aria-label',`${josa(Z.o.n,'과','와')} 할 일`);
  ringEl.replaceChildren(...ringList(Z).map(([i,n,fn,keep])=>{const b=btn('',()=>{if(!keep)ringOff();fn()});if(TOYS[i]){const c=el('canvas');c.width=c.height=20;toyArt(c.getContext('2d'),10,10,i,0);b.append(c)}else b.innerHTML=iconSvg(i);b.append(el('span','',n));return b}));ringEl.hidden=false;ringPut()}
/* 동물을 따라다니며 둥글게 놓는다. 화면 밖으로 나가지 않게 안쪽으로 당긴다 */
function ringPut(){const Z=ringZ();if(!Z)return;const B=mcv.getBoundingClientRect(),S=$('screen').getBoundingClientRect(),z=cam.s/cam.d,q=zoRect(Z),n=ringEl.children.length,H=30,up=Z.ride?0:(Z.hz||0),W=S.width,T=S.height;
  const r=Math.max(40,Math.min(Math.max(n*62/TAU,Math.max(q.w,q.h)*z/2+36,58),Math.min(W,T)/2-H-4)),x=clamp((q.x+q.w/2-cam.x)*z+B.left-S.left,r+H+3,W-r-H-3),y=clamp((q.y+q.h/2-up-cam.y)*z+B.top-S.top,r+H+3,T-r-H-3);
  [...ringEl.children].forEach((b,i)=>{const a=-Math.PI/2+i*TAU/n;b.style.left=Math.round(x+Math.cos(a)*r)+'px';b.style.top=Math.round(y+Math.sin(a)*r)+'px'})}
{const tick=()=>{requestAnimationFrame(tick);if(!ring)return;if(!on||!ringZ()||panel||P.walk||P.fish||!playable())return ringOff();ringPut()};requestAnimationFrame(tick)}
addEventListener('keydown',e=>{if(ring&&e.key==='Escape'){e.stopImmediatePropagation();ringOff()}},true);
/* 사람이나 주울 물건이 겹쳐 있으면 그쪽이 먼저다 */
const zoFirst=o=>!o||!(o.act==='friend'||o.gh||NPCT[o.t]||['pick','sfish','event'].includes(o.act));
zoClick=function(x,y){const was=ring?.pid;ringOff();const Z=zoAt(x,y);if(!Z)return false;if(was===Z.o.pid)return true;const r=zoRect(Z);if(Z.o.pid!==G.pid&&Math.hypot(r.x+r.w/2-P.x,r.y+r.h-P.y)>78){toast(`${Z.o.n}에게 조금 더 가까이 가야 해요`);return true}return ringOpen(Z.o.pid)};
