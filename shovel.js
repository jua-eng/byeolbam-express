/* ===== 삽 =====
   바다마을 가게와 주민에게서 산다. 손에 들고 모래밭의 친구 옆에서 E를 누르면 그 자리에 구덩이를 파서 빠뜨리고, 계속 누르면 모래로 덮는다.
   파는 쪽은 sv=[횟수, 빠뜨릴 사람]만 보내고, 빠진 상태와 덮인 정도는 빠진 사람의 화면이 정한다(play.js의 pt). 구덩이는 누가 들어 있는 동안에만 있다 */
ITEMS.shovel=['삽','손에 들고 바다마을 모래밭의 친구 옆에서 E를 누르면 파묻는다'];
ICON.shovel=['.....rrr','......n.','.....n..','....n...','.ggn....','gwgg....','gwwg....','ggg.....'];
let mySv=[0,''],seenSv=new Map(),shvMx=0,shvAt={};
PUBS.push(()=>({sv:mySv}));
const shvOn=()=>P.hold?.k==='shovel',shvTown=()=>G.room==='st'&&pitSea()&&!line().moving;
/* 팔 수 있는 땅: 승강장 아래쪽부터 바다 앞까지 */
const shvLand=(x,y,sit)=>y>204&&(sit||!solid(x,y))&&!onSea(x,y)&&!onPier(x,y),
  /* 앉아 있던 사람은 자리 바로 앞 땅으로 끌려 내려온다 */
  shvSpot=(x,y)=>around(x,y,(X,Y)=>Y>=y&&shvLand(X,Y),64);
/* 지금 이 사람을 파묻을 수 있나 */
const shvOf=o=>{if(!(o?.gh||o?.c)||!shvOn()||!shvTown()||P.carry)return false;const x=o.x+13,y=o.y+42;
  if(o.gh)return hitG(o.gh)&&o.gh.st!=='swim'&&!npcHeld(o)&&shvLand(x,y,o.gh.st==='sit');return withF(o.c,()=>{const p=live(),s=p.st===1&&!tubeOf(p)&&!phAt(x,y);return here()&&canHit()&&(!p.st||s)&&!p.tut&&!rdSlot(p)&&shvLand(x,y,s)})};
const shvMenu=(o,m)=>shvOf(o)?[['삽으로 파묻는다 (E 연타)',()=>shvDig(o)],...m]:m;
/* 이 기능이 생기기 전에 열어 둔 화면은 파묻으라는 신호를 모른다. 잠수 중인 사람에게 흔하다 */
let shvOa=0;
function shvOld(o){if(Date.now()-shvOa<2500)return;shvOa=Date.now();toast(`${o.n}의 화면이 업데이트 전이라 아직 못 파묻어요. 그 화면을 새로고침하면 돼요`)}
function shvDig(o){const n=Date.now();if(!shvOf(o)||n-digAt<60)return;digAt=n;if(o.c&&!withF(o.c,()=>Array.isArray(live().sv)))return shvOld(o);shvAt[G.pid]=n;let x=o.x+13,y=o.y+42;[x,y]=shvSpot(x,y)||[x,y];P.face=x>=P.x?1:-1;P.go=null;clack(.35);bell(hz(-6),0,.06,.15);puff(x,y-4,PITC[2].c,14);
  if(o.gh){const q=o.gh;palTake(q);gLeave(q);Object.assign(q,{st:'pit',room:'st',fill:0,x:Math.round(x),y:Math.round(y),path:[],then:null,next:null,hold:null,follow:0,goal:'',walk:false,taps:0,hit:0,fly:{at:n,x0:x,y0:y-8},pitT:n+16e3,label:'모래 구덩이에 빠진 중'});gSay(q,pick(['으아악!','발밑이 꺼졌어!','어어어?']),1500)}
  else{setFocus(o.c);mySv=[mySv[0]+1,fOf(o.c).pid]}log(`발밑의 모래를 파서 ${josa(o.n,'을','를')} 구덩이에 빠뜨렸다!`);pushPresence(1);renderUI()}
{const base=dig;dig=function(i){if(pitSea()){if(!shvOn())return;if(pitWho(i)?.n>=PITG){const n=Date.now();if(n-shvMx>2500&&n>mashT)toast('이미 목까지 묻혔어요');shvMx=n;return}}const w=digAt;base(i);if(pitSea()&&digAt!==w)shvAt[G.pid]=digAt}}
/* 친구가 내 발밑을 팠다 */
function shvHit(){if(!shvTown()||P.pit||P.rid||P.lie||P.nol||P.yank||P.sit&&(P.sit.bath||P.sit.tub||P.sit.ph)||P.mg||P.tr||P.kt)return;const q=shvSpot(P.x,P.y);if(!q)return;if(P.carry)putDown();const x0=P.x,y0=P.y;P.sit=null;if(panel)close_();closeTalk();P.fall=0;pitIn(x0,y0-8,pitEnc(...q));
  log(`${josa(F.name,'이','가')} 발밑을 파서 구덩이에 빠졌다! E를 연타해서 나가자.`);toast('구덩이에 빠졌어요! E 연타로 탈출')}
{const base=playFriend;playFriend=function(p,first){base(p,first);const v=Array.isArray(p.sv)?p.sv:[0],c=num(v[0],0,1e9),d=num(p.dg,0,1e9),s=seenSv.get(F.pid);seenSv.set(F.pid,[c,d]);if(first||!s||F.room!==G.room)return;if(c>s[0]||d>s[1]&&p.hd?.[0]==='shovel')shvAt[F.pid]=Date.now();if(c>s[0]&&v[1]===G.pid)shvHit()}}
/* 사람이 든 구덩이 */
{const base=objs;objs=function(r=G.room){const a=base(r);if(r!=='st'||!shvTown())return a;const add_=(x,y,n)=>a.push({t:'pit',k:2,n:n?`구덩이에 빠진 ${n}`:'모래 구덩이',d:'',x:Math.round(x)-28,y:Math.round(y)-16,w:56,h:28,i:pitEnc(x,y),soft:1,...(n?{act:'pit'}:{nohit:1})});
  if(P.pit)add_(...pitAt(P.pit.i));eachF(()=>{if(F.room==='st'&&fPit())add_(F.x,F.y,F.name)});for(const q of ghosts())if(q.room==='st'&&q.st==='pit')add_(q.x,q.y,q.o.name);return a}}
/* 들고 있는 삽: 평소에는 날을 땅에 짚고 서고, 팔 때는 푹 찔렀다가 퍼 올린다 */
function shvDraw(g,x,y,f,o,look){const e=(Date.now()-(shvAt[o.pid]||0))/280,q=e<1?Math.sin(e*Math.PI):0;g.save();g.translate(Math.round(x+f*(16+q*3)),Math.round(y-13+q*3));g.scale(f,1);g.rotate(-q*.55);
  px(g,-4,-17,8,4,'#4a3048');px(g,-3,-16,6,2,'#e8606a');px(g,-3,-16,6,1,'#ff9298');px(g,-2,-13,4,18,'#4a3048');px(g,-1,-14,2,19,'#c08a5a');px(g,-1,-14,1,19,'#dcae7c');
  px(g,-5,3,10,8,'#4a3048');px(g,-4,11,8,2,'#4a3048');px(g,-2,13,4,1,'#4a3048');px(g,-4,4,8,7,'#b4c0d8');px(g,-3,11,6,1,'#b4c0d8');px(g,-1,12,2,1,'#93a1be');px(g,-4,4,3,6,'#eaf0fb');px(g,3,5,1,6,'#8d9bba');px(g,0,4,1,5,'#93a1be');
  if(q>.3){px(g,-4,2,8,3,'#f2dcae');px(g,-2,0,5,2,'#ead0a0')}g.restore();px(g,x+f*(16+q*3)-2,y-16+q*3,4,4,SKINS[look.s]?.[1]||'#ffe3d0')}
