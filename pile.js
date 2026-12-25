/* ===== 채팅창, 꿀벌 침, 꽃잎더미, 피크닉 샌드위치 ===== */

/* ---------- 채팅창 ---------- 평소에는 최근 다섯 줄만, 대화창을 열면 지난 말까지 */
const CHATN=5,CHATOLD=20e3;let chatAt=0,chatTm=0;
function chatLog(quiet){if(!quiet)chatAt=Date.now();while(chats.length>80)chats.shift();const B=$('chatLog'),open=chatOpen,L=open?chats:chats.slice(-CHATN);B.replaceChildren(...L.map(([c,n,t,col])=>{const li=el('li'),b=el('b','',n);if(c==='y')b.style.color=col||'#ef9fae';li.append(b,' ',t);return li}));if(open)B.scrollTop=B.scrollHeight;
  const dim=()=>{const o=Date.now()-chatAt>=CHATOLD;for(const li of B.children)li.classList.toggle('old',o)};dim();clearTimeout(chatTm);if(chats.length)chatTm=setTimeout(dim,Math.max(0,CHATOLD-(Date.now()-chatAt))+50)}

/* ---------- 꿀벌 침 ---------- 뒤로 돌아서 엉덩이로 콕. stBy: 찌른 사람, stOn: 찔린 사람 */
const BEEO=OUTFITS.findIndex(o=>o.n==='꿀벌 옷'),beeOn=l=>l?.o===BEEO,stBy={},stOn={},STW=170,STRED=5000;let stAt=0;
Object.assign(EMO,{sting:'콕!',stung:'앗, 따가워!',found:'들켰다!'});
function sting(g){if(!beeOn(G.look)||Date.now()-stAt<700)return;stAt=Date.now();closeUp('sting',g,q=>{stingHit(q.o.pid,q,-P.face);setTimeout(()=>gSay(q,pick(['앗, 따가워!','으악, 벌이다!','엉덩이 침이라니!','너무해…'])),STW+120)})}
function stingHit(pid,p,d){stOn[pid]={at:Date.now()+STW,d};setTimeout(()=>{if(p===P||p.room===undefined||p.room===G.room){puff(p.x-d*8,p.y-14,'#ffe58a',7);puff(p.x-d*8,p.y-14,'#ffffff',4)}bell(hz(28),0,.09,.08);bell(hz(33),.05,.07,.1)},STW)}
/* 찌르는 쪽은 등을 돌리고 d 쪽(엉덩이가 향한 쪽)으로 튀어 나간다 */
function stingFx(me){const to=me?myEmo?.to:fEmo?.to,by=me?G.pid:F.pid,g0=palState(to);if(me){const t=byPid(to),x=t?withF(t,()=>Fpos?.x):g0?.x??ghosts().filter(q=>q.room===G.room).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y)).find(q=>Math.hypot(q.x-P.x,q.y-P.y)<44)?.x;if(x!==undefined)P.face=x>=P.x?-1:1}else F.f=num(F.p.f,-1,1)<0?-1:1;
  const d=-(me?P.face:F.f);stBy[by]={at:Date.now(),d};for(let i=0;i<5;i++)bell(hz(-7+i%2),i*.035,.035,.05);if(!to)return;
  if(to===G.pid){const n=F.name;stingHit(to,P,d);setTimeout(()=>{emote('stung');log(`${josa(n,'이','가')} 엉덩이 침으로 콕 찔렀다! 앗, 따가워.`)},STW);return}
  if(!me&&g0&&g0.room===G.room)stingHit(to,g0,d);const c=byPid(to);if(!c)return;withF(c,()=>{if(here()&&Fpos)stingHit(to,Fpos,d);if(me)log(`엉덩이 침으로 ${josa(F.name,'을','를')} 콕 찔렀다!`)});if(me)feel(3,4)}
const stPush=pid=>{const n=Date.now(),a=stBy[pid],w=a?n-a.at:1e9,b=stOn[pid],e=b?n-b.at:-1;return(w<420?a.d*(w<110?-4*w/110:w<190?-4+17*(w-110)/80:13*(1-(w-190)/230)):0)+(e>=0&&e<340?b.d*7*Math.sin(e/340*Math.PI):0)};
/* 찔린 자리는 잠깐 볼록 부어오른다 */
{const base=flkDraw;flkDraw=function(g,list,x,y,o){base(g,list,x,y,o);const q=stOn[o.pid],e=q?Date.now()-q.at:-1;if(e<0||e>STRED||o.lie||o.ride||o.pit||o.fall)return;list.push({b:y+(o.sit&&!phAt(x,y)?22:0)+.1,f:()=>{const a=clamp((STRED-e)/900,0,1),X=Math.round(x-q.d*10),Y=Math.round(y-(o.up||0)-9);px(g,X-3,Y-2,6,5,`rgba(232,72,72,${.85*a})`);px(g,X-2,Y-3,4,7,`rgba(232,72,72,${.85*a})`);px(g,X-1,Y-2,2,2,`rgba(255,214,200,${a})`);
  if(e<420){const r=6+e/28;for(let i=0;i<8;i++){const z=i/8*TAU;px(g,X+Math.cos(z)*r,Y+Math.sin(z)*r,2,2,i%2?'#ffffff':'#ffd75e')}}}})}}
{const base=npcMenu;npcMenu=function(o,m){const r=base(o,m);return beeOn(G.look)&&(o.t==='folk'||o.t==='npc')&&!npcHeld(o)?[...r,['엉덩이 침으로 콕 찌른다',()=>{const [x,y]=npcAt(o);if(Date.now()-stAt<700)return;stAt=Date.now();P.face=x>=P.x?-1:1;stBy[G.pid]={at:Date.now(),d:-P.face};pushPresence(1);setTimeout(()=>{puff(x,y-16,'#ffe58a',9);bell(hz(28),0,.09,.08);npcSay(o,pick(['“앗, 따가워요!”','“으악, 벌이다!”','“거기를 찌르시면 어떡합니까!”']))},STW);log(`엉덩이 침으로 ${josa(npcName(o),'을','를')} 콕 찔렀다!`)}]]:r}}

/* ---------- 꽃잎더미 ---------- 파묻고 빠져나오는 규칙은 모래구멍과 같고, 여기서는 숨을 수도 있다 */
const PLC=['#ff9fbf','#ffc2d4','#ffd9e4','#fff0f5','#f7a8c0'],plC={};
/* 폭 w, 높이 h인 꽃잎 언덕. 밑변이 캔버스 맨 아래에서 3칸 위 */
function plHeap(w,h,s){const k=[w,h,s].join();if(plC[k])return plC[k];const c=mkc(w+8,h+8),g=c.getContext('2d'),r=rng(s*31+7),top=x=>{const u=(x-w/2)/(w/2);return Math.round(h*Math.pow(Math.max(0,1-u*u),.62)*(1+.07*Math.sin(x*.5+s)))};
  for(let x=0;x<w;x++){const H=top(x);px(g,4+x,4+h-H,1,H+1,'#d9688e');if(H>2)px(g,4+x,5+h-H,1,H-1,H>h*.7?'#fbb9cd':'#f7a8c0')}
  for(let i=0;i<w*h/5;i++){const x=r()*w|0,H=top(x),v=r()*H;if(H<2)continue;const Y=4+h-v|0,q=v/h;px(g,3+x,Y,3,2,q<.22?['#e88aa8','#f09ab4'][i%2]:PLC[i%5]);if(i%3===0)px(g,3+x,Y+2,2,1,'#e07a9c')}
  for(let i=0;i<w/4;i++){const x=r()*w|0;px(g,2+x,2+h+r()*4,3,1,PLC[i%5])}return plC[k]=c}
const pileBack=(g,o,t)=>{const c=plHeap(60,22,o.i);for(let i=0;i<14;i++){const a=i*2.4+o.i;px(g,28+Math.cos(a)*(30+i%4*3),18+Math.sin(a)*6,3,1,PLC[i%5])}g.drawImage(c,28-34,16-22-4)};
/* 앞자락은 사람보다 나중에 그려서, 더미를 지나가면 발이 꽃잎에 잠긴다 */
DRAW.heap=(g,o,t)=>{const w=pitWho(o.i);if(!w)g.drawImage(plHeap(62,11,o.i+20),30-35,10-11-4)};
function pileDraw(g,sp,f,t,p,x,y){const k=Date.now()-p.hit<150?Math.round(Math.sin(t/16)*2):0,n=p.n;
  if(p.hide){const c=(Date.now()-p.at)%6400,up=c>5200?Math.round(Math.sin((c-5200)/1200*Math.PI)*13):0;if(up>0){g.save();g.beginPath();g.rect(x-32,y-70,64,58);g.clip();drawChar(g,sp,x,y+17-up,f,t,{noShadow:1});g.restore()}const j=c<260&&Date.now()-p.at>900?Math.round(Math.sin(t/22)):0;g.drawImage(plHeap(64,27,p.i+40),x-36+j,y-27-1);return}
  g.save();g.beginPath();g.rect(x-32,y-70,64,72);g.clip();drawChar(g,sp,x+k,y+4+Math.round(n*.5),f,t,{noShadow:1});g.restore();
  const h=Math.round(7+n*.7);g.drawImage(plHeap(62+(n>5?4:0),h,p.i+60),x-35-(n>5?2:0)+(k>>1),y-h+1);
  if(n>4){const Y=y+4+Math.round(n*.5)-42;for(let i=0;i<n;i++)px(g,x-13+(i*11)%26+k,Y+Math.abs(((i*11)%26)-13)*.45+(i%2),3,2,PLC[i%5])}}
function pileMenu(i,w){const go_=fn=>()=>{const h=pitWho(i);h?.hide?pileFound(i,h):fn()};
  return[['꽃잎더미를 뒤적여 본다',go_(()=>{clack(.12);puff(pitL()[i][0],pitY(i)-12,PLC[R(3)],16);bell(hz(9),0,.04,.2);log(pick(['꽃잎뿐이다. 폭신폭신.','아무도 없다. 꽃향기만 난다.','꽃잎이 우수수 흩어졌다.']))})],['속에 숨는다',go_(()=>{const x=P.x,y=P.y;if(P.carry)return;pitIn(x,y,i,1);bell(hz(12),0,.06,.4);log('꽃잎더미 속으로 쏙 숨었다. 친구가 뒤적이기 전까지는 들키지 않는다.')})],['그냥 뛰어든다',go_(()=>{pitIn(P.x,P.y,i);log('꽃잎더미에 풍덩! 포근하다.')})],['살펴본다',tell('꽃잎더미','바람이 모아 둔 꽃잎이 한가득. 숨기에도, 업어 온 친구를 던져 넣기에도 딱 좋다.')]]}
function pileFound(i,w){if(w.c){myDig++;digP=i;friendUpC(w.c)}pushPresence(1);puff(pitL()[i][0],pitY(i)-12,PLC[0],26);ding();log(`찾았다! ${josa(w.name,'이','가')} 꽃잎 속에 숨어 있었다.`);toast(`찾았다! ${w.name}`)}
const friendUpC=c=>withF(c,()=>friendUp(1));
Object.assign(MC,{heap:'#ffc2d4'});
{const base=villageObjs;villageObjs=k=>{const a=base(k),O_=(t,n,d,x,y,w,h,e)=>a.push({t,n,d,x,y,w,h,k,...e});if(k===4)PITP[4].forEach(([x,y],i)=>{O_('pit','꽃잎더미','바람이 모아 둔 꽃잎이 한가득 쌓여 있다.',x-28,y-16,56,20,{act:'pit',soft:1,i});O_('heap','꽃잎더미','',x-30,y-7,60,10,{soft:1,nohit:1,i})});return a}}
/* 더미를 헤치고 걸으면 꽃잎이 흩날린다 */
let plT=0;STEPS.push(dt=>{if(G.room!=='st'||line().k!==4||(plT+=dt)<190)return;plT=0;const go_=(x,y)=>{const i=pitI(x),[a,b]=pitL()[i];if(Math.abs(a-x)<27&&y>b-12&&y<b+5){puff(x,y-5,PLC[R(5)],3);return 1}};if(P.walk&&!P.sit&&go_(P.x,P.y))bell(hz(16+R(6)),0,.012,.06);eachF(()=>{if(Fpos&&F.room==='st'&&F.p.w&&!fPit())go_(Fpos.x,Fpos.y)});for(const q of ghosts())if(q.room==='st'&&q.walk)go_(q.x,q.y)});

/* ---------- 피크닉 샌드위치 ---------- */
Object.assign(ITEMS,{sdberry:['딸기 샌드위치','벚꽃마을 돗자리 피크닉. 생크림이 듬뿍'],sdegg:['달걀 샌드위치','벚꽃마을 돗자리 피크닉. 포슬포슬하다'],sdham:['햄치즈 샌드위치','벚꽃마을 돗자리 피크닉. 양상추가 아삭하다']});
Object.assign(EAT,{sdberry:[5,30,15],sdegg:[8,20,22],sdham:[8,15,28]});
Object.assign(ICON,{sdberry:['........','......tt','....ttwt','..ttwrwt','ttwrrwwt','twwrwrtt','twrwtt..','tttt....'],sdegg:['........','......tt','....ttwt','..ttwyyt','ttwyyywt','twyyyytt','twyytt..','tttt....'],sdham:['........','......tt','....ttGt','..ttGppt','ttGppyyt','tGppyytt','tpyytt..','tttt....']});
if(!PAL.t)PAL.t='#d9a868';
const SDW=['sdberry','sdegg','sdham'],sdTake=()=>{const n=SDW.reduce((s,k)=>s+(G.items[k]||0),0);if(n>=3)return toast('가방에 샌드위치가 세 개나 있어요. 먹고 또 꺼내요');const k=pick(SDW);add(k);clack(.2);bell(hz(9),0,.06,.25);bell(hz(14),.08,.06,.3);log(`바구니에서 ${josa(ITEMS[k][0],'을','를')} 꺼냈다.`);if(P.hold?.n||P.carry)toast(`${josa(ITEMS[k][0],'을','를')} 가방에 넣었어요`);else hold(k);save();renderUI()};
const sdMenu=()=>['바구니에서 샌드위치를 꺼낸다',sdTake];
{const base=ACT.seat;ACT.seat=o=>o.t==='mat'?[sdMenu(),...base(o)]:base(o)}
MENUS.push(m=>P.sit?.o==='꽃구경 돗자리'?[sdMenu(),...(m||[])]:m);
{const base=DRAW.mat;DRAW.mat=(g,o,t)=>{base(g,o,t);const X=62,Y=11;px(g,X,Y+5,17,2,'#e3e6f2');px(g,X+1,Y+4,15,1,'#ffffff');for(const [a,c] of [[1,'#e8505f'],[6,'#f6cf5e'],[11,'#f7a8b0']])for(let j=0;j<4;j++){px(g,X+a+(3-j>>1),Y+j,2+j,1,j===3?'#d9a868':'#fff4dc');if(j===2)px(g,X+a,Y+j,4,1,c)}}}
