/* ===== 바닷속 바닥: 성게, 미역, 다리에 감기는 미역 줄기 ===== */
Object.assign(ITEMS,{urchin:['성게','바다 밑바닥에서 딴 뾰족뾰족한 성게. 속은 고소하다'],kelp:['미역','바다 밑바닥에서 캔 싱싱한 미역']});Object.assign(PRICE,{urchin:9,kelp:4});FPOW.urchin=[3,0,0,0];FOOD.push('urchin','kelp');
Object.assign(ICON,{urchin:['k..k..k.','.k.kk.k.','..kvvk..','kkvkkvkk','.kvkkvk.','k.kvvk.k','.k.kk.k.','k..k..k.'],kelp:['...G..G.','.G.GG.G.','.GDG.GD.','..GD.GG.','.GG.GD..','.GD.GG..','..GG.G..','...DD...']});
for(const [n,k,v,ic] of [['미역국','kelp,salt',[45,20,20],['..w..w..','...w..w.','.GG..DG.','kGwGDwGk','kkkkkkkk','.kkkkkk.','..kkkk..','........']],['성게 미역국','kelp,urchin',[50,25,30],['..w..w..','...w..w.','.G.oo.G.','kGooOoGk','kkkkkkkk','.kkkkkk.','..kkkk..','........']],['성게구이','urchin',[20,15,30],['........','k..k..k.','.kooook.','kkoyOokk','.kooOok.','..kkkk..','wwwwwwww','.gggggg.']]]){
  const i=RECIPES.length;RECIPES.push([n,k,v]);ICON['dish'+i]=ic;PRICE['dish'+i]=14;ITEMS['dish'+i]=[n,'먹으면 '+['온기','여유','기운'].map((m,j)=>`${m} +${v[j]}`).join(', ')]}
{const base=fishArt;fishArt=k=>{if(k!=='urchin')return base(k);if(FC[k])return FC[k];const c=mkc(28,20),g=c.getContext('2d');urchinPic(g,14,11,0);return FC[k]=c}}
function urchinPic(g,x,y,t){for(let i=0;i<18;i++){const a=i/18*TAU+Math.sin(t/900+i)*.06,L=i%2?9:7.5;for(let r=4;r<L;r+=.7)px(g,x+Math.cos(a)*r*1.1,y+Math.sin(a)*r*.95,1,1,r>L-2?'#a88ad0':'#3a2650')}dot_(g,x,y,5,'#2c1c40');dot_(g,x,y,4,'#54387a');px(g,x-2,y-3,3,1,'#9a7cc8');px(g,x-3,y-2,1,2,'#9a7cc8');px(g,x-2,y,1,2,'#fff');px(g,x+2,y,1,2,'#fff');px(g,x,y+2,1,1,'#ffb0c0')}

/* 미역은 자리가 정해져 있고 성게는 역마다 자리가 바뀐다. 누가 캐면 이번 역에서는 모두에게 사라진다 */
const KELPX=[[24,74],[196,64],[352,78],[528,66],[640,72],[698,62]],URX=[72,122,240,292,446,486,556,672],SOY=SEAH-34;
const soMine=()=>G.sot?.v===line().v?G.sot.k:[],soGone=()=>new Set([...soMine(),...crew.flatMap(c=>{const b=fOf(c).p.so;return Array.isArray(b)&&b[0]===line().v?b.slice(1,16):[]})]);
const soTake=i=>{const v=line().v;if(G.sot?.v!==v)G.sot={v,k:[]};G.sot.k.push(i)};
const urchins=()=>{const v=line().v;return URX.map((x,i)=>[i,x]).filter(([i])=>(i*5+v*3)%8<5)};
const kpCut=i=>soGone().has(i);
function seaFloorO(){const C=soGone();return[...KELPX.map(([x,h],i)=>O('kelp','미역','물결을 따라 하늘하늘 흔들린다. 뿌리째 당기면 뽑힐 것 같다.',x-8,SOY-16,16,16,{act:C.has(i)?'':'kelp',soft:1,i,kh:h,cut:C.has(i),nohit:C.has(i)})),...urchins().filter(([i])=>!C.has(10+i)).map(([i,x])=>O('urchin','성게','가시가 뾰족뾰족. 조심조심 다뤄야 한다.',x-8,SOY-12,16,15,{act:'urchin',soft:1,i}))]}
{const base=objs;objs=function(r=G.room){const a=base(r);return r==='sea'?[...a,...seaFloorO()]:a}}
const kpC=[['#2f7a4a','#5fb070','#1f5638'],['#4a7a34','#8fb854','#2f5424']];
/* 넓적한 잎이 물결치는 미역 한 포기 */
DRAW.kelp=(g,o,t)=>{const [a,b,d]=kpC[o.i%2],tug=o.i===kpT.i&&Date.now()-kpT.at<160?Math.sin(t/18)*2:0;px(g,2,13,12,3,'#5a4a34');px(g,3,12,10,1,'#7a6646');if(o.cut){px(g,5,9,2,4,a);px(g,9,10,2,3,d);return}
  for(const [q,x0,hh] of [[0,3,.72],[1,12,.8],[2,7,1]]){const H=o.kh*hh;for(let j=0;j<H;j++){const s=Math.sin(j/10+t/760+o.i*2+q*1.7)*j*.1+tug*j/H,w=j<4?2:4+Math.round(2.6*Math.sin(j/5+q))*(1-j/H*.6),X=x0+s-w/2;px(g,X,13-j,w,1,q===2?a:d);px(g,X+w/2-.5,13-j,1,1,q===2?b:a);if(j%7===3&&q===2)px(g,X,13-j,1,2,b)}}};
DRAW.urchin=(g,o,t)=>{px(g,0,14,16,2,'rgba(40,30,20,.25)');urchinPic(g,8,7,t+o.i*400)};Object.assign(MC,{kelp:'#3fa87a',urchin:'#7a5aa8'});
let kpT={i:-1,n:0,at:0},urAt=0;
ACT.kelp=o=>[['미역을 잡아당긴다 (E)',()=>kelpTug(o)],['살펴본다',tell(o.n,o.d)]];
function kelpTug(o){const n=Date.now();if(n-kpT.at<140||kpCut(o.i))return;if(kpT.i!==o.i||n-kpT.at>5000)kpT={i:o.i,n:0,at:n};kpT.at=n;kpT.n++;P.face=o.x+8>P.x?1:-1;P.grab=n;bell(hz(-6+kpT.n*3),0,.06,.14);puff(o.x+8,o.y+12,'#d8c498',5);
  if(kpT.n<4){if(kpT.n===1)log('미역 뿌리를 잡아당긴다. E를 몇 번 더!');return}
  kpT={i:-1,n:0,at:n};soTake(o.i);const c=1+R(2);add('kelp',c);cntUp('kelp',c);clack(.3);ding();puff(o.x+8,o.y,'#5fb070',16);log(`쑤욱! 미역 ${c}줄기를 캤다.`);toast(`미역 +${c}`);feel(0,4);mashT=n+500;save();pushPresence(1);renderUI()}
ACT.urchin=o=>[['조심조심 딴다 (E)',()=>urchinGet(o)],['살펴본다',tell(o.n,o.d)]];
function prick(x){urAt=Date.now();emote('prick');bell(hz(24),0,.09,.08);bell(hz(29),.06,.07,.1);puff(P.x,P.y-8,'#ffd0d8',8);const d=P.x>=x?1:-1;P.go=null;P.x=clamp(P.x+d*16,16,SUBW-16);P.y=Math.max(70,P.y-12);renderUI()}
function urchinGet(o){if(Date.now()-urAt<700||soGone().has(10+o.i))return;P.grab=Date.now();if(Math.random()<.3){log('앗, 따가워! 성게 가시에 콕 찔렸다.');return prick(o.x+8)}
  soTake(10+o.i);add('urchin');G.alb.fish.urchin=1;cntUp('urchin');ding();puff(o.x+8,o.y+6,'#a88ad0',14);log('가시를 피해서 성게를 조심조심 땄다!');toast('성게를 땄어요!');feel(0,5);mashT=Date.now()+400;save();pushPresence(1);renderUI()}
EMO.prick='앗, 따가워!';EMO.tangle='으악, 미역이!';
PUBS.push(()=>({so:G.room==='sea'&&soMine().length?[line().v,...soMine().slice(-15)]:null,kt:P.kt?1:0}));

/* 다리에 감기는 미역 줄기: 밑바닥에서 헤엄치다 보면 가끔. E를 연타해야 풀린다 */
const KTN=13,KTBOT=SEAH-74;let ktNext=0,ktRoll=0,ktFx={};
function ktOn(){if(P.kt||G.room!=='sea')return;P.kt={n:0,taps:0,hit:0,at:Date.now()-600};P.go=null;P.sit=null;keys.clear();emote('tangle');[0,.08,.16].forEach((q,i)=>bell(hz(-4-i*3),q,.09,.2));puff(P.x,P.y,'#5fb070',14);log('미역 줄기가 다리를 휘감았다! E를 연타해서 빠져나가자.');toast('미역이 다리를 휘감았어요! E 연타!');pushPresence(1);renderUI()}
function ktTap(s){s.n++;bell(hz(-2+s.n),0,.05,.12);puff(P.x+(Math.random()-.5)*16,P.y-2,'#5fb070',2);if(s.n<KTN)return;P.kt=null;ktNext=Date.now()+30e3+R(25e3);mashT=Date.now()+800;add('kelp');cntUp('kelp');puff(P.x,P.y-4,'#5fb070',22);puff(P.x,P.y-14,'#dff6ff',14);bell(hz(12),0,.1,.4);log('푸하! 미역을 뜯어내고 빠져나왔다. 뜯어낸 미역은 챙겼다.');toast('빠져나왔어요! 미역 +1');feel(0,4);save();pushPresence(1);renderUI()}
STEPS.push(dt=>{const n=Date.now();if(G.room!=='sea'){P.kt=null;ktNext=0;return}if(!ktNext)ktNext=n+7000;
  if(P.kt){if(n-P.kt.hit>350)P.kt.n=Math.max(0,P.kt.n-dt*.0016);return}
  if(P.y>KTBOT&&n>ktNext&&playable()){if((ktRoll+=dt)>1000){ktRoll=0;if(Math.random()<(KELPX.some(([x],i)=>Math.abs(x-P.x)<46&&!kpCut(i))?.16:.06))ktOn()}}else ktRoll=0;
  // 성게를 밟으면 따갑다
  if(P.walk&&n-urAt>2500&&P.y>SOY-6&&playable()){const u=urchins().find(([i,x])=>Math.abs(x-P.x)<7&&!soGone().has(10+i));if(u&&!P.go){log('발밑에 성게가 있었다! 앗, 따가워.');prick(u[1])}}});
const ktOf=pid=>pid===G.pid?!!P.kt:!!withF(byPid(pid),()=>F.p.kt);
/* 바닥에서 올라온 줄기가 다리를 두르고 있다 */
{const base=swimDraw;swimDraw=function(g,sp,x,y,f,o,look,t){base(g,sp,x,y,f,o,look,t);if(!o.pid||!ktOf(o.pid))return;const k=o.pid===G.pid&&Date.now()-P.kt.hit<140?Math.sin(t/16)*2:0,Y=y+Math.sin(t/480+x*.03)*2.4,bot=SEAH-30;
  for(const q of [-1,1])for(let j=0,H=Math.max(6,bot-Y);j<H;j++){const X=x+q*9*(1-j/H*.2)+Math.sin(j/7+t/500+q)*3+k*(1-j/H);px(g,X-2,Y+j,5,1,'#1f5638');px(g,X-1,Y+j,3,1,'#2f7a4a');px(g,X,Y+j,1,1,'#5fb070')}
  for(let i=0;i<3;i++){const by=Y-12+i*6;for(let a=-11;a<=11;a++){const yy=by+a*.22*(i%2?-1:1)+Math.sqrt(Math.max(0,1-(a/12)**2))*2+Math.sin(t/400+i)*.6;px(g,x+a+k,yy-1,1,5,'#1f5638');px(g,x+a+k,yy,1,3,i%2?'#3f8a4a':'#2f7a4a');if(a%4===0)px(g,x+a+k,yy,1,1,'#8fd088')}}
  px(g,x+11+k,Y-15,5,2,'#2f7a4a');px(g,x+14+k,Y-18,2,4,'#5fb070');px(g,x-16+k,Y-6,5,2,'#2f7a4a')}}
