/* ===== 낚시 도구 사기, 물가와 나무다리 낚시 =====
   낚싯대는 가게와 주민에게서 산다. 가방에 남아서 어디서든 꺼내 든다.
   낚싯대를 들고 연못, 강, 바다 가까이 가면 그 자리에서 낚시할 수 있다. 찌를 던지는 쪽과 높이는 서 있는 자리로 정하므로 친구 화면에서도 똑같이 보인다 */
ITEMS.rod[1]='손에 들고 물가에 가면 낚시하고, F를 누르면 친구를 낚아 당긴다';
/* 낚싯대와 잠자리채는 마을 가게, 마을 주민, 고양이 매점에서 사고, 가게에 되팔 수 있다. 삽은 바다마을에서만 판다 */
const TOOLP={rod:10,net:8,shovel:12},TOOLT={shovel:'들고 친구 옆에서 E를 누르면 모래에 파묻는다',rod:'들고 물가나 바닷속에서 E로 낚시한다',net:'들고 F로 휘둘러 나비와 곤충을 잡는다'};
function toolBuy(k){if(G.won<TOOLP[k])return toast('은화가 모자라요');G.won-=TOOLP[k];add(k);save();ding();toast(`${josa(ITEMS[k][0],'을','를')} 샀어요! 가방에 넣어 두면 어디서든 꺼내 들어요`);log(`은화 ${TOOLP[k]}닢에 ${josa(ITEMS[k][0],'을','를')} 샀다.`);renderUI()}
const toolAsk=n=>say(n,`“낚싯대는 ${TOOLP.rod}닢, 잠자리채는 ${TOOLP.net}닢${line().k===2?`, 삽은 ${TOOLP.shovel}닢`:''}이에요. 한번 사 두면 계속 쓸 수 있답니다.” (가진 은화 ${G.won}닢)`,['rod','net',...(line().k===2?['shovel']:[])].map(k=>[`${josa(ITEMS[k][0],'을','를')} 산다 · ${TOOLP[k]}닢`,()=>toolBuy(k)]));

const REACH=36,SHOFF=(()=>{const a=[];for(let x=-REACH;x<=REACH;x+=4)for(let y=-REACH;y<=REACH;y+=4){const d=Math.hypot(x,y);if(d<=REACH)a.push([x,y,d])}return a.sort((p,q)=>p[2]-q[2])})();
/* 물 위인가: 눈꽃마을과 별숲마을은 둥근 연못, 나머지는 강과 바다 */
function onWater(x,y){const k=line().k;if(k===2&&[PIER,DECK].some(([a,b,w,h])=>x>a-4&&x<a+w+4&&y>b&&y<b+h+4))return false;const [a,b,w,h]=VIL[k].water;return k===0||k===3?((x-a-w/2)/(w/2))**2+((y-b-h/2)/(h/2))**2<.88:x>a+4&&x<a+w-4&&y>b+6&&y<b+h-2}
/* 선 자리에서 찌를 던질 쪽(f)과 찌가 뜨는 높이(dy). 보고 있는 쪽을 먼저 본다 */
function fishDir(x,y,face){const v=face<0?-1:1;for(const f of [v,-v])for(const dy of [20,0,-14])if(onWater(x+27*f,y+dy))return{f,dy};return null}
let shoreC={k:'',s:null};
/* 낚싯대를 들고 물가에 있으면 가장 가까운 낚시 자리를 돌려준다 */
function shoreNow(){if(P.hold?.k!=='rod'||P.carry||P.fish||P.sit||line().moving)return null;if(G.room!=='st')return null;const [a,b,w,h]=VIL[line().k].water,m=REACH+34;if(P.x<a-m||P.x>a+w+m||P.y<b-m||P.y>b+h+m)return null;
  const k=[P.x>>1,P.y>>1,P.face,line().v].join();if(shoreC.k===k)return shoreC.s;let s=null;
  for(const [ox,oy] of SHOFF){const x=P.x+ox,y=P.y+oy;if(solid(x,y))continue;const d=fishDir(x,y,P.face);if(!d||solid(P.x+ox/2,P.y+oy/2))continue;s={x,y,...d};break}
  shoreC={k,s};return s}
function shoreCast(){const s=shoreNow();if(!s||!playable())return;const go_=()=>{if(!playable()||P.fish||P.hold?.k!=='rod'||Math.hypot(P.x-s.x,P.y-s.y)>9)return;P.go=null;P.x=s.x;P.y=s.y;castAt_(s.f,s.dy)},d=Math.hypot(P.x-s.x,P.y-s.y);
  if(d<3)return go_();P.go={pts:[[s.x,s.y]],x:s.x,y:s.y,o:null,t:0};setTimeout(go_,Math.min(900,d*14+80))}
/* 물가에서는 가까운 물건의 선택지 앞에 낚시하기를 끼워 넣는다 */
let shoreObj=o=>{const s=shoreNow();return s?{t:'shore',n:onPier(P.x,P.y)?'바다낚시':'물가 낚시',d:'낚싯줄을 드리우기 좋은 자리.',act:'shore',x:o?.x||0,y:o?.y||0,w:0,h:0,sub:o&&o.act!=='fish'?o:null}:o};
ACT.shore=o=>[['낚시를 한다 (E)',shoreCast],...(o.sub?menuFor(o.sub):[])];
const fishPick=(f,tg)=>{if(Math.random()<.08)return'boot';const L=VIL[f.k].fish.map(k=>[k,FXW[FPOW[k][0]]*(tg&&FPOW[k][0]>3?1.8:1)]);let q=Math.random()*L.reduce((a,b)=>a+b[1],0);for(const [k,w] of L)if((q-=w)<0)return k;return L[0][0]};
