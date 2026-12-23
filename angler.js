/* ===== 낚싯대 거치대와 물가 낚시 =====
   마을마다 승강장에 낚싯대 거치대가 있다. 한 번 가져가면 가방에 남아서 어디서든 꺼내 든다.
   낚싯대를 들고 연못, 강, 바다 가까이 가면 그 자리에서 낚시할 수 있다. 찌를 던지는 쪽과 높이는 서 있는 자리로 정하므로 친구 화면에서도 똑같이 보인다 */
ITEMS.rod[1]='손에 들고 물가에 가면 낚시하고, F를 누르면 친구를 낚아 당긴다';
ACT.rodbin=o=>[G.items.rod?P.hold?.k==='rod'?['낚싯대를 돌려놓는다',()=>{P.hold=null;add('rod',-1);save();pushPresence(1);renderUI()}]:['낚싯대를 든다',()=>hold('rod')]:['낚싯대를 하나 가져간다',()=>{add('rod');if(!P.hold?.n){P.hold=null;hold('rod')}save();toast('낚싯대를 들고 물가로 가면 낚시할 수 있어요')}],['살펴본다',tell(o.n,'누구나 하나씩 가져가도 된다. 가방에 넣어 두면 어디서든 꺼내 들 수 있다고 적혀 있다.')]];
DRAW.rodbin=g=>{for(const [x,h,c] of [[5,34,'#8a5c3c'],[13,40,'#a6764f'],[21,32,'#7a5136']]){for(let j=0;j<h;j++)px(g,x+Math.round(j*.12),24-j,j<h*.35?2:1,1,j%7===6?'#d9b56d':c);const X=x+Math.round(h*.12),Y=25-h;px(g,X,Y,1,9,'#e9eef6');px(g,X-1,Y+9,3,2,'#d8434c');px(g,X-1,Y+11,3,2,'#ffffff')}
  px(g,0,12,28,3,'#5b3a26');px(g,0,12,28,1,'#8a5c3c');px(g,0,18,28,12,'#7a5136');px(g,0,18,28,2,'#a6764f');px(g,0,28,28,2,'#4a2f22');px(g,7,21,14,6,'#f4ead2');for(const [x,y,w,h] of [[10,23,6,2],[11,22,4,4],[16,22,1,1],[16,25,1,1],[17,22,1,4]])px(g,x,y,w,h,'#3f7fa0');px(g,12,23,1,1,'#f4ead2')};

const REACH=36,SHOFF=(()=>{const a=[];for(let x=-REACH;x<=REACH;x+=4)for(let y=-REACH;y<=REACH;y+=4){const d=Math.hypot(x,y);if(d<=REACH)a.push([x,y,d])}return a.sort((p,q)=>p[2]-q[2])})();
/* 물 위인가: 눈꽃마을과 별숲마을은 둥근 연못, 나머지는 강과 바다 */
function onWater(x,y){if(onPier(x,y))return false;const k=line().k,[a,b,w,h]=VIL[k].water;return k===0||k===3?((x-a-w/2)/(w/2))**2+((y-b-h/2)/(h/2))**2<.88:x>a+4&&x<a+w-4&&y>b+6&&y<b+h-2}
/* 선 자리에서 찌를 던질 쪽(f)과 찌가 뜨는 높이(dy). 보고 있는 쪽을 먼저 본다 */
function fishDir(x,y,face){const v=face<0?-1:1;for(const f of [v,-v])for(const dy of [20,0,-14])if(onWater(x+27*f,y+dy))return{f,dy};return null}
let shoreC={k:'',s:null};
/* 낚싯대를 들고 물가에 있으면 가장 가까운 낚시 자리를 돌려준다 */
function shoreNow(){if(P.hold?.k!=='rod'||P.carry||P.fish||P.sit||G.room!=='st'||line().moving)return null;const [a,b,w,h]=VIL[line().k].water,m=REACH+34;if(P.x<a-m||P.x>a+w+m||P.y<b-m||P.y>b+h+m)return null;
  const k=[P.x>>1,P.y>>1,P.face,line().v].join();if(shoreC.k===k)return shoreC.s;let s=null;
  for(const [ox,oy] of SHOFF){const x=P.x+ox,y=P.y+oy;if(solid(x,y))continue;const d=fishDir(x,y,P.face);if(!d||solid(P.x+ox/2,P.y+oy/2))continue;s={x,y,...d};break}
  shoreC={k,s};return s}
function shoreCast(){const s=shoreNow();if(!s||!playable())return;const go_=()=>{if(!playable()||P.fish||P.hold?.k!=='rod'||Math.hypot(P.x-s.x,P.y-s.y)>9)return;P.go=null;P.x=s.x;P.y=s.y;castAt_(s.f,s.dy)},d=Math.hypot(P.x-s.x,P.y-s.y);
  if(d<3)return go_();P.go={pts:[[s.x,s.y]],x:s.x,y:s.y,o:null,t:0};setTimeout(go_,Math.min(900,d*14+80))}
/* 물가에서는 가까운 물건의 선택지 앞에 낚시하기를 끼워 넣는다 */
const shoreObj=o=>{const s=shoreNow();return s?{t:'shore',n:'물가 낚시',d:'낚싯줄을 드리우기 좋은 자리.',act:'shore',x:o?.x||0,y:o?.y||0,w:0,h:0,sub:o&&o.act!=='fish'?o:null}:o};
ACT.shore=o=>[['낚시를 한다 (E)',shoreCast],...(o.sub?menuFor(o.sub):[])];
