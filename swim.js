/* ===== 바다에 스스로 풍덩 =====
   물가나 다리에서 E를 누르거나 바다를 누르면 뛰어든다. 업혔다 내리거나 낚싯줄에 끌려 물 위에 놓이면 서 있지 않고 헤엄친다 */
const swFree=()=>on&&!P.sit&&!P.lie&&!P.rid&&!P.pit&&!snwIn()&&!P.nol&&!P.tr&&!P.mg&&!P.yank&&!P.fish&&!P.kt&&!fallen()&&!iced();
/* 물 위인가: solid와 같은 넓이로 잰다 */
const inWet=(x,y)=>{if(G.room!=='st'||line().moving||line().sub)return false;const [a,b,w,h]=VIL[line().k].water;return x>a-5&&x<a+w+5&&y>b-3&&y<b+h+4&&!onPier(x,y)};
function swimIn(p,why){P.lie=P.fish=P.go=null;P.sw=null;P.hold&&!P.hold.n&&P.hold.k!=='rod'&&(P.hold=null);keys.clear();bfSeen(G.pid,{x:P.x,y:P.y});bfLast[G.pid].h=30;P.sit={o:'바다',at:Date.now(),tub:SWM,room:G.room,seen:Date.now()};if(Math.abs(p[0]-P.x)>4)P.face=p[0]>P.x?1:-1;[P.x,P.y]=p.map(Math.round);P.tvx=P.tvy=0;mashT=Math.max(mashT,Date.now()+500);
  log(why||'바다에 풍덩 뛰어들었다! 헤엄치다가 E를 누르면 뭍으로 올라간다.');if(!G.swTip){G.swTip=1;toast('풍덩! 방향키나 클릭으로 헤엄치고, E로 올라와요')}save();pushPresence(1);renderUI()}
function seaJump(to){if(!swFree()||P.carry||!playable())return;const p=to&&around(to[0],to[1],tubeOk,40),q=p&&Math.hypot(p[0]-P.x,p[1]-P.y)<110?p:seaSpot();if(q)swimIn(q)}
ACT.seain=()=>[['바다에 풍덩 들어간다 (E)',()=>seaJump()],swDive()];
/* 물가나 물 위 어디서든 바닷속(sea.js의 seaIn)으로 잠수한다 */
const swDive=()=>[seaRest()?`아직 잠수할 수 없다 (${seaMin()}분 남음)`:'바닷속으로 잠수한다',()=>{if(!atSea()||P.sit&&!swimMe())return;if(!seaRest()&&swimMe()){P.sit=P.go=P.sw=P.sl=null;P.tvx=P.tvy=0}seaIn()}];
MENUS.push(m=>swimMe()&&m?[...m.slice(0,1),swDive(),...m.slice(1)]:m);
{const base=shoreObj;shoreObj=o=>{const s=base(o);return s||P.carry||!swFree()||!seaSpot()?s:{t:'shore',n:'바다',d:'',act:'seain',x:0,y:0,w:0,h:0,gk:'seain'}}}
{const base=ACT.shore;ACT.shore=o=>[...base(o),...(!P.carry&&seaSpot()?[['바다에 풍덩 들어간다',()=>seaJump()],...(o.sub?.act==='dive'?[]:[swDive()])]:[])]}
/* 바다를 누르면 물가까지 걸어가서 뛰어든다. 헤엄치다가 뭍을 누르면 올라와서 걸어간다 */
{const base=tubeClick;tubeClick=function(o,x,y){P.sw=P.sl=null;
  if(swimMe()&&!o&&P.hold?.k!=='dipper'&&!inWet(x,y)&&y>140){const l=landAt(x,y);if(l){base(o,l[0],l[1]);P.sl=[x,y];return true}}
  if(!o&&!P.carry&&atSea()&&swFree()&&P.hold?.k!=='rod'&&inWet(x,y)&&around(x,y,tubeOk,24)){if(Math.hypot(x-P.x,y-P.y)<96&&seaSpot())seaJump([x,y]);else{route([x,y],null);P.sw=[x,y]}return true}
  return base(o,x,y)}}
STEPS.push(()=>{const n=Date.now();if(keys.size)P.sw=P.sl=null;
  if(P.sw&&!P.go){const p=P.sw;P.sw=null;seaJump(p)}
  if(P.sl&&!swimMe())P.sl=null;else if(P.sl&&!P.go){const p=P.sl;P.sl=null;const l=landAt(P.x,P.y);if(l&&Math.hypot(l[0]-P.x,l[1]-P.y)<80){tubeOff();OB=objs();route(p,null)}}
  if(swFree()&&inWet(P.x,P.y)&&solid(P.x,P.y)){const near_=around(P.x,P.y,(a,b)=>!solid(a,b)&&!inWet(a,b),line().k===2?12:360);
    if(near_)[P.x,P.y]=near_;else if(P.carry)[P.x,P.y]=landAt(P.x,P.y)||[412,574];else{const p=around(P.x,P.y,tubeOk);if(p)swimIn(p,'바다에 풍덩 빠졌다! 헤엄치다가 E를 누르면 뭍으로 올라간다.');else[P.x,P.y]=[412,574]}P.go=null}
  // 친구가 뛰어드는 모습: 물에 들어가기 바로 앞의 자리를 적어 둔다
  if(atSea())eachF(()=>{if(Fpos&&here()&&tubeOf(live())!==SWM&&!Array.isArray(live().rd))bfSeen(F.pid,Fpos)})});
/* 혼자 돌아다니는 캐릭터도 물 위에 놓이면 헤엄친다 */
{const base=ghostPlay;ghostPlay=function(q,dt,now,L){if(q.room==='st'&&L.k===2&&!L.moving&&!q.yank&&q.st!=='swim'&&!['carried','pit','snow','nol','fall'].includes(q.st)&&q.y>428&&onSea(q.x,q.y)){const p=around(q.x,q.y,tubeOk);if(p){Object.assign(q,{st:'swim',x:p[0],y:p[1],walk:false,path:[],swimT:now+7e3,label:'바다에서 어푸어푸 헤엄치는 중'});q.then=q.next=null;gSay(q,'어푸어푸!',1600)}}return base(q,dt,now,L)}}
