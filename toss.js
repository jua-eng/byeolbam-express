/* ===== 바다마을: 업은 친구를 바다에 던진다. 빠진 사람은 튜브 없이 헤엄치다가 뭍으로 올라온다 =====
   튜브 타기(P.sit.tub)와 같은 길을 쓴다. 튜브 주인 자리에 SWM을 넣으면 맨몸으로 헤엄치는 중이라는 뜻이다 */
const SWM='~sea',swimMe=()=>P.sit?.tub===SWM,atSea=()=>G.room==='st'&&line().k===2&&!line().moving&&!line().sub;
/* 바라보는 쪽 가까운 바다. 뭍에서는 아래쪽, 다리 위에서는 옆쪽이 된다 */
function seaSpot(){if(!atSea()||P.y<372)return null;const p=around(P.x+P.face*44,P.y+16,tubeOk,72);return p&&Math.hypot(p[0]-P.x,p[1]-P.y)<96?p.map(Math.round):null}
function seaThrow(){const c=P.carry,p=c&&!c.th&&seaSpot();if(!p)return;const nm=carryN();
  if(c.g){const q=c.g,n=Date.now();P.carry=null;bfSeen(q.o.pid,rideAt(back(P,0),P));q.path=[];q.then=q.next=null;Object.assign(q,{st:'swim',room:'st',x:p[0],y:p[1],f:P.face,walk:false,swimT:n+7e3,label:'바다에서 어푸어푸 헤엄치는 중'});gSay(q,'으아악!',1200);setTimeout(()=>{if(q.st==='swim')gSay(q,pick(['푸하! 짜다!','어푸어푸!','두고 봐!','…시원하네']),2400)},BFT+700)}
  else{if(!withF(carryC(),carryF))return;c.i=999+Math.round(p[0]/4)*200+Math.round(p[1]/4);c.th=Date.now();setFocus(carryC());withF(carryC(),()=>friendUp(1))}
  P.face=p[0]>P.x?1:-1;bell(hz(14),0,.09,.25);bell(hz(4),.3,.09,.4);log(`${josa(nm,'을','를')} 바다에 휙 던졌다! 풍덩!`);save();pushPresence(1);renderUI()}
/* 내가 던져졌을 때. v는 자리를 네 칸 단위로 묶은 수 */
function seaFall(v){const p=around(clamp((v/200|0)*4,0,VW),v%200*4,tubeOk)||[560,470],n=F.name;P.lie=P.fish=P.go=null;P.hold&&!P.hold.n&&(P.hold=null);keys.clear();P.sit={o:'바다',at:Date.now(),tub:SWM,room:G.room,seen:Date.now()};[P.x,P.y]=p;P.tvx=P.tvy=0;G.warm=Math.max(20,G.warm-4);
  log(`${josa(n,'이','가')} 바다에 던졌다! 풍덩! 헤엄치다가 E를 누르면 뭍으로 올라간다.`);toast(`${josa(n,'이','가')} 바다에 던졌어요! E로 올라와요`);setTimeout(()=>{if(on&&swimMe())emote('splash')},BFT);save();pushPresence(1);renderUI()}
{const base=tubeOff;tubeOff=function(why){return base(swimMe()?why||'뭍으로 기어 올라왔다. 온몸에서 짠물이 뚝뚝 떨어진다.':why)}}
STEPS.push(()=>{if(swimMe()&&!atSea())tubeOff('열차가 떠나기 전에 허둥지둥 올라왔다.')});
/* 업고 물가에 서면 E가 던지기가 된다 */
{const base=shoreObj;shoreObj=o=>P.carry&&!P.carry.th&&o?.act!=='pit'&&seaSpot()?{t:'shore',n:'바다',d:'',act:'toss',x:o?.x||0,y:o?.y||0,w:0,h:0,gk:'toss'}:P.carry?o:base(o)}
ACT.toss=()=>[[`${josa(carryN(),'을','를')} 바다에 던진다 (E)`,seaThrow]];
{const base=ghostPlay;ghostPlay=function(q,dt,now,L){if(q.st!=='swim')return base(q,dt,now,L);if(L.k!==2||L.moving||now>q.swimT){const l=L.k===2&&landAt(q.x,q.y);q.st='';if(l)[q.x,q.y]=l;q.wet=now+WETT;q.until=now+2500;q.label='물기를 짜는 중';gSay(q,'에취!');if(G.room==='st')puff(q.x,q.y-18,'#bfe9f5',14);return false}
  q.walk=false;const x=q.x+Math.sin(now/900)*.12*dt/16;if(tubeOk(x,q.y))q.x=x;return true}}
/* 물 위로 머리와 어깨만 나온다. 두 팔을 번갈아 휘젓고 물결이 퍼진다 */
function swimTop(g,sp,x,y,f,t,o,look,held){const X=Math.round(x)+wadeX(o,t),b=Math.round(Math.sin(t/330+x*.02)*1.5),Y=Math.round(y)+b,skin=SKINS[look.s]?.[1]||'#ffe3d0';for(let i=0;i<3;i++){const q=(t/1500+i/3)%1;g.strokeStyle=`rgba(255,255,255,${.6*(1-q)})`;g.lineWidth=1;g.beginPath();g.ellipse(X,y+4,12+q*18,3+q*5,0,0,TAU);g.stroke()}
  g.save();g.globalAlpha=.25;g.beginPath();g.rect(X-34,Y+3,68,9);g.clip();drawChar(g,sp,X,Y+10,f,t,{noShadow:1});g.restore();g.save();g.beginPath();g.rect(X-34,Y-70,68,73);g.clip();drawChar(g,sp,X,Y+10,f,t,{noShadow:1,sq:pokeSq(o.pid),wade:1,dance:o.dance,sleep:cryOn(o.pid)});g.restore();pokeMark(g,X,Y+10,o.pid);
  for(const s of [-1,1]){const u=Math.max(0,Math.sin(t/210+(s>0?Math.PI:0))),ax=X+s*17,ay=Math.round(Y+1-u*7);px(g,ax-2,ay,4,Math.max(1,Y+3-ay),skin);if(u<.25)px(g,ax-4,Y+1,8,2,'rgba(255,255,255,.9)');else px(g,ax+s*3,ay-1,2,2,'#dff4fb')}
  px(g,X-17,Y+3,34,1,'#ffffff');px(g,X-22,Y+5,9,1,'rgba(255,255,255,.7)');px(g,X+13,Y+5,9,1,'rgba(255,255,255,.7)');if(o.show)showDraw(g,X,Y+4,t,o.show,skin);else if(o.cheer)cheerDraw(g,X,Y+6,o.pid,skin,t)}
{const base=tubeRide;tubeRide=function(g,sp,x,y,f,t,o,look,held){return o.tub===SWM?swimTop(g,sp,x,y,f,t,o,look,held):base(g,sp,x,y,f,t,o,look,held)}}
