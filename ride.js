/* ===== 여럿이 타는 놀이기구: 꽃바람 빙글이, 꽃잎 바이킹(벚꽃마을), 별빛 관람차(별숲마을) =====
   한 사람이 밀면 [회차, 각도, 빠르기, 목표 빠르기, 시각]만 보내고, 각도는 저마다 시각으로 계산한다.
   밀어도 빠르기가 서서히 바뀌고, 친구가 보낸 값과 어긋난 만큼은 조금씩 따라가서 튀지 않는다. */
const RDT=.6; // 밀었을 때 목표 빠르기까지 가는 시간(초)
const rdWrap=a=>((a+Math.PI)%TAU+TAU)%TAU-Math.PI;
const MGX=658,MGY=462;
const RIDES={
  mg:{k:4,n:'꽃바람 빙글이',x:MGX,y:MGY,max:7,K:.13,up:[.13,.13,0],low:.7,st:1.2,by:1.2,lift:6,out:30,cam:[MGX,MGY+14],hi:6,verb:'밀기',
    pos(i,s){const q=s.a+i*TAU/6;return{x:MGX+Math.cos(q)*39,y:MGY+Math.sin(q)*12,f:Math.sin(q)>0?-1:1}},
    tip:'E를 마구 연타! 움직이면 내려와요',on:'꽃바람 빙글이에 올라탔다. E를 연타하는 만큼 빨리 돈다. 손을 멈추면 금세 느려진다.',top:'꽃바람이 회오리친다! 최고 속도다.',off:'땅이 아직도 빙글빙글 돈다.',c:'#ff9fbf'},
  vk:{k:4,n:'꽃잎 바이킹',x:180,y:680,max:.98,K:.045,om:2.3,up:[.17,.09,-.05],low:.1,st:.3,by:.2,out:9,hi:.86,verb:'구르기',L:80,py:576,
    pos(i,s){const h=s.w*Math.sin(s.a),u=(i-2.5)*19;return{x:180+u*Math.cos(h)-80*Math.sin(h),y:576+u*Math.sin(h)+80*Math.cos(h),f:u<0?1:-1,h,u}},
    err(i,s){const e=Math.abs(rdWrap(2*s.a-Math.PI))/2;return e<.34?0:e<.75?1:2},gap:()=>Math.PI/2.3*550,
    tip:'양쪽 끝까지 올라간 순간 E! 움직이면 내려와요',on:'꽃잎 바이킹에 올라탔다. 배가 양쪽 끝까지 올라간 순간 E를 누르면 더 높이 흔들린다.',top:'배가 하늘까지 올라간다! 꽃잎이 우수수 쏟아진다.',off:'다리가 아직도 후들거린다.',c:'#ffc2d4'},
  fw:{k:3,n:'별빛 관람차',x:196,y:672,max:2.2,K:.06,up:[.42,.28,-.2],low:.35,st:.8,by:.45,out:10,hi:1.9,verb:'밀기',cy:578,
    pos(i,s){const q=s.a+i*TAU/6;return{x:196+Math.cos(q)*60,y:602+Math.sin(q)*60,f:i%2?-1:1,q}},
    tip:'가운데 별이 내 칸 색으로 빛날 때 E! 움직이면 내려와요',on:'별빛 관람차에 올라탔다. 가운데 별이 내 칸과 같은 색으로 빛날 때만 E를 누른다. 무지갯빛이면 모두 함께 누른다.',top:'전구가 모두 켜졌다! 숲속 별빛이 한꺼번에 날아오른다.',off:'눈앞에 별이 빙글빙글 돈다.',c:'#e2f08c'}};
RIDES.vk.cam=[180,650];RIDES.fw.cam=[196,602];RIDES.fw.vh=208;
const rdNew=()=>({n:0,a:0,w:0,g:0,t:0,oa:0,ow:0,ot:0,ht:0,dw:0,my:0}),RS={mg:rdNew(),vk:rdNew(),fw:rdNew()};let rdV=null,rdLast='';
/* 화면이 그려지는 시각에 맞춘다. 함수가 불린 시각을 쓰면 프레임마다 간격이 들쭉날쭉해진다 */
const rdTime=()=>{const p=performance.now(),d=p-(document.timeline?.currentTime??p);return Date.now()-(d>0&&d<500?d:0)};
function rdRaw(r,T){const q=RS[r],R=RIDES[r],s=clamp((T-q.t)/1000,0,600),u=Math.min(s,RDT),e=Math.exp(-R.K*Math.max(0,s-RDT)),d=q.g-q.w;return{s,w:s<RDT?q.w+d*u/RDT:q.g*e,a:R.om?q.a+R.om*s:q.a+q.w*u+d*u*u/(2*RDT)+q.g/R.K*(1-e)}}
function rdAt(r,T=rdTime()){const o=rdRaw(r,T),q=RS[r];if(q.oa||q.ow){const z=Math.exp(-Math.max(0,T-q.ot)/380);if(z<.004)q.oa=q.ow=0;else{o.a+=q.oa*z;o.w=Math.max(0,o.w+q.ow*z)}}return o}
const rdSlot=p=>Array.isArray(p.rz)&&RIDES[p.rz[0]]&&p.rz[1]>=0&&p.rz[1]<6?[p.rz[0],p.rz[1]|0]:null,rdHere=r=>G.room==='st'&&line().k===RIDES[r].k;
const rdTaken=r=>crew.map(c=>{const f=fOf(c),s=f.room==='st'&&rdSlot(f.p);return s&&s[0]===r?s[1]:-1}).filter(i=>i>=0);
const rdSync=()=>{if(rdV===G.trn.v)return;rdV=G.trn.v;for(const r in RS)RS[r]=rdNew();rdLast=''};
function rdPush(r,dw){rdSync();const T=rdTime(),q=RS[r],c=rdAt(r,T),g=c.s<RDT?q.g:c.w;RS[r]={...q,n:q.n+1,a:RIDES[r].om&&c.w<.04?0:c.a%TAU,w:c.w,g:clamp(g+dw,0,RIDES[r].max),t:T,oa:0,ow:0,dw,my:T};rdLast=r;pushPresence(1)}
function rdOn(r){if(!playable()||!rdHere(r))return;const R=RIDES[r],T=rdTaken(r),s=rdAt(r),far=k=>Math.min(3,...T.map(t=>Math.min((k-t+6)%6,(t-k+6)%6))),d=k=>{const p=R.pos(k,s);return Math.hypot(p.x-P.x,p.y-P.y)},L=[0,1,2,3,4,5].filter(i=>!T.includes(i)).sort((i,j)=>r==='vk'?Math.abs(i-2.4)-Math.abs(j-2.4):far(j)-far(i)||d(i)-d(j));if(!L.length)return toast('여섯 자리가 다 찼어요');
  standUp();P.fish=P.go=null;P.mg={r,i:L[0],cb:0,at:0,top:0};rdLast=r;bell(hz(7),0,.07,.3);log(R.on);if(!R.press)toast(R.tip);pushPresence(1);renderUI()}
function mgOff(){if(!P.mg)return;const r=P.mg.r,R=RIDES[r],fast=rdAt(r).w>R.max*.5,mx=P.mg.mx||0;P.mg=null;P.x=R.x+(P.x<R.x?-1:1)*24;P.y=R.y+R.out;if((r==='mg'||r==='sl')&&mx>(r==='sl'?.5:.7))tpSpin(mx/R.max);else if(fast){emote('dizzy');log(R.off)}pushPresence(1);renderUI()}
/* 놀이기구마다 노는 방법이 다르다. press가 있으면 그 방식(thrill.js), 없으면 바이킹처럼 순간을 맞춘다 */
function mgPress(){const q=P.mg,n=Date.now();if(!q)return;const r=q.r,R=RIDES[r],s=rdAt(r);if(R.press)return R.press(q,s,n);if(n-q.at<280)return;q.at=n;
  if(s.w<R.low){rdPush(r,R.st);clack(.3);judge(rdHead,1,0);return}
  const k=R.err(q.i,s);if(k<2&&n-(q.ok||0)<R.gap(s))return;if(k<2)q.ok=n;rdHit(q,k)}
const rdHead=()=>P.mg&&{x:P.x,y:P.y-4};
/* 판정 하나: k는 0 딱 좋아, 1 좋아, 2 놓쳤다. every번 이어 맞출 때마다 은화 한 닢 */
function rdHit(q,k,every=10){const r=q.r,R=RIDES[r],n=Date.now(),s=rdAt(r);if(k<2){RS[r].ht=n;rdDuet(r)}q.cb=k<2?q.cb+1:0;judge(rdHead,k,q.cb);rdPush(r,k<2&&s.w<R.low?R.st:R.up[k]);
  bell(hz(SCALE[Math.min(7,Math.floor(s.w/R.max*7.9))]+(k<2?7:0)),0,k<2?.09:.04,.4);if(k<2)puff(P.x,P.y-20,k?'#fff6e8':R.c,k?4:10);if(q.cb&&q.cb%every===0){G.won++;feel(0,6);toast(`${q.cb}번 이어 맞췄어요! 은화 +1`);save()}}
/* 둘이 거의 동시에 맞추면 하트가 터진다 */
let rdDu=0,rdDuB=0;function rdDuet(r){const n=Date.now(),me=RS[r].ht;if(n-me>700||n-rdDu<1000)return;const c=crew.find(c=>{const p=fOf(c).p,s=rdSlot(p);return s&&s[0]===r&&fOf(c).rdH&&Math.abs(fOf(c).rdH-me)<450});if(!c)return;rdDu=n;const R=RIDES[r],y=r==='mg'?R.y-20:R.y-70;for(let i=0;i<7;i++)parts.push({x:R.x-24+i*8,y,vx:(i-3)*14,vy:-46-R_(i),g:50,l:1.2,c:i%2?'#ff7a9c':'#ffb4ca',h:1});bell(hz(16),.05,.06,.5);bell(hz(19),.13,.06,.6);if(n-rdDuB>6e3){rdDuB=n;withF(c,()=>{friendUp(1);log(`${josa(F.name,'과','와')} 박자가 딱 맞았다!`)})}}
const R_=i=>[0,14,6,20,6,14,0][i];
STEPS.push(()=>{rdSync();const m={};for(const r in RIDES)if(rdHere(r))m[r]=rdAt(r);
  const q=P.mg;if(q&&!m[q.r])P.mg=null;else if(q){const r=q.r,R=RIDES[r],s=m[r];if(P.rid||P.yank||P.lie||P.sit||P.pit||fallen()||iced())P.mg=null;else{
    if(crew.some(c=>{const f=fOf(c),z=f.room==='st'&&rdSlot(f.p);return z&&z[0]===r&&z[1]===q.i&&f.pid<G.pid})){const T=rdTaken(r),f=[0,1,2,3,4,5].find(i=>!T.includes(i));if(f===undefined)return mgOff();q.i=f;pushPresence(1)}
    const p=R.pos(q.i,s);P.x=p.x;P.y=p.y;P.face=p.f;P.walk=false;q.mx=Math.max(q.mx||0,s.w);if(s.w>R.hi&&!q.top){q.top=1;log(R.top);emote('whee');feel(0,8);if(rdTaken(r).length)nearUp(2)}}}
  eachF(()=>{const z=F.room==='st'?rdSlot(F.p):null;if(!z||!m[z[0]]||!Fpos)return;const p=RIDES[z[0]].pos(z[1],m[z[0]]);F.x=Fpos.x=p.x;F.y=Fpos.y=p.y;F.f=p.f})});
Object.assign(EMO,{dizzy:'어질어질~',whee:'꺄아아~!'});
PUBS.push(()=>{const r=P.mg?.r||(RS[rdLast]?.n?rdLast:'');if(!r||G.room!=='st')return{rz:null};const q=RS[r],ck={};for(const c of crew)withF(c,()=>{if(Math.abs(skew)<1e14)ck[F.pid]=Math.round(skew/10)*10});return{rz:[r,P.mg?P.mg.i:-1,q.n,+q.a.toFixed(3),+q.w.toFixed(3),+q.g.toFixed(3),Math.round(q.t),G.trn.v,q.ht,q.dw],ck}});
/* 두 기기의 시계 차이: 서로 잰 값의 절반 차이를 쓰면 전송에 걸린 시간이 빠진다 */
FRS.push(p=>{const d=p.rz,r=d?.[0],R=RIDES[r];if(!Array.isArray(d)||!R||d[7]!==G.trn.v)return;rdSync();const th=p.ck?.[G.pid],off=Number.isFinite(th)&&Math.abs(skew+th)<8e3?(skew-th)/2:skew,T=rdTime(),q=RS[r],n=num(d[2],0,1e9),g=num(d[5],0,R.max,0);
  const h=num(d[8],0,9e15);if(h){const was=F.rdH;F.rdH=h+off;if(P.mg?.r===r&&was!==F.rdH)rdDuet(r)}
  if(!n||n<q.n)return;if(n===q.n){if(q.my&&T-q.my<900&&q.dw>0&&num(d[9],-9,9,0)>0&&Math.abs(d[6]+off-q.t)>5){const c=rdAt(r,T);Object.assign(q,{a:c.a%TAU,w:c.w,g:Math.min(R.max,Math.max(q.g,g)+Math.min(q.dw,d[9])),t:T,oa:0,ow:0,my:0});return}if(g<=q.g+.001)return}
  const b=rdAt(r,T);RS[r]={...q,n,a:num(d[3],-TAU,TAU,0),w:num(d[4],0,R.max,0),g,t:Math.min(T,num(d[6],0,9e15)+off),oa:0,ow:0,ot:T,my:0};if(!q.n)return;const a=rdRaw(r,T);Object.assign(RS[r],{oa:R.om&&b.w<.05?0:rdWrap(b.a-a.a),ow:b.w-a.w})});
MENUS.push(m=>P.mg?[...(RIDES[P.mg.r].menu?.()||[[`힘껏 ${RIDES[P.mg.r].verb==='구르기'?'구른다':'민다'} (E)`,mgPress]]),[`${josa(RIDES[P.mg.r].n,'에서','에서')} 내려온다`,mgOff]]:m);
const rdAct=r=>o=>[[`${RIDES[r].n}에 올라탄다`,()=>rdOn(r)],['옆에서 힘껏 밀어 준다',()=>{rdPush(r,RIDES[r].by);clack(.4);puff(P.x+P.face*12,P.y-12,RIDES[r].c,8);log(`${josa(RIDES[r].n,'을','를')} 힘껏 밀었다.`)}],['살펴본다',tell(o.n,o.d)]];
for(const r in RIDES)ACT['rd'+r]=rdAct(r);
/* 돌아가는 판은 각도마다 한 번만 그려 두고 꺼내 쓴다 */
const rdPics={};function rdPic(k,per,n,w,h,paint,a){const i=Math.round(((a%per)+per)%per/per*n)%n,L=rdPics[k]||=[];if(L[i])return L[i];const c=mkc(w,h);paint(c.getContext('2d'),i/n*per);return L[i]=c}
const ovl=(g,x,y,rx,ry,c)=>{for(let j=-ry;j<=ry;j++){const w=Math.round(rx*Math.sqrt(1-(j/(ry+.4))**2));px(g,x-w,y+j,w*2,1,c)}};
const rdMine=(r,s)=>RIDES[r].lit?RIDES[r].lit(s):P.mg?.r===r&&s.w>=RIDES[r].low&&RIDES[r].err(P.mg.i,s)===0;
const rdFlower=(g,x,y,on_)=>{if(on_)glow(g,x,y,22,'#fff0a0',.9);for(const [a,b] of [[0,-3],[3,-1],[2,2],[-2,2],[-3,-1]])dot_(g,x+a,y+b,2,on_?'#fff0a0':'#ff8fb0');dot_(g,x,y,1,on_?'#ffffff':'#fff3b8')};

/* ---------- 빙글이 그림 ---------- */
const mgDisc=(g,a)=>{for(let y=-18;y<=18;y++){const W=Math.round(54*Math.sqrt(1-(y/18.4)**2));for(let x=-W;x<W;x++){const d=Math.hypot(x/54,y/18),q=((Math.atan2(y/18,x/54)-a)/TAU*12%12+12)%12|0;px(g,54+x,18+y,1,1,d>.93?'#fff3d8':d>.86?'#d8788f':d<.2?'#fff0f5':q%2?'#ffd3e0':q%4?'#f79ab6':'#ffb870')}}};
DRAW.mgr=(g,o,t)=>{const s=rdAt('mg'),cx=o.w/2,cy=RIDES.mg.y-o.y;for(let j=0;j<8;j++)ovl(g,cx,cy+8-j,54,18,j<2?'#5f4436':'#a86a5a');g.drawImage(rdPic('mg',TAU/3,72,108,37,mgDisc,s.a),cx-54,cy-18);rdFlower(g,cx,cy+27,rdMine('mg',s))};
DRAW.mgp=(g,o,t)=>{const a=rdAt('mg').a;px(g,10,6,5,50,'#7a4f52');px(g,11,6,2,50,'#c08a86');for(let i=0;i<8;i++)px(g,10,Math.round(12+i*6-(a*4%6)),5,2,'#ffd3e0');for(let i=0;i<6;i++){const q=a+i*TAU/6,x=12+Math.cos(q)*10,y=4+Math.sin(q)*4;dot_(g,Math.round(x),Math.round(y),4,i%2?'#ffc2d4':'#f79ab6')}dot_(g,12,2,4,'#fff3b8');px(g,11,0,2,1,'#ffffff')};

/* ---------- 꽃잎 바이킹 그림 ---------- 배는 한 장으로 그려 두고 통째로 기울인다 */
const VKW=160,VKH=60;let vkC=null;
function vkHull(){if(vkC)return vkC;const mk=f=>{const c=mkc(VKW,VKH),g=c.getContext('2d');f(g);return c},cx=VKW/2,top=x=>{const u=Math.abs(x)/72;return Math.round(30-u**3*20)},bot=x=>Math.round(54-(Math.abs(x)/72)**2.4*30),O='#7a3450',A='#f79ab6',B='#e2708f',L='#ffd3e0',W='#fff6ee';
  const back=mk(g=>{for(let x=-70;x<=70;x++){const y=top(x)-4;px(g,cx+x,y,1,bot(x)-y,'#8a4a5c');px(g,cx+x,y,1,2,'#c97a90')}for(let i=0;i<6;i++)px(g,cx+(i-2.5)*19-8,24,16,3,'#6a3448')});
  const front=mk(g=>{for(let x=-73;x<=73;x++){const y=top(x),b=bot(x);if(b<=y)continue;px(g,cx+x,y-1,1,b-y+2,O);if(Math.abs(x)>71)continue;const h=b-y;for(let j=0;j<h;j++)px(g,cx+x,y+j,1,1,j<3?W:j<5?L:j>h-4?'#b84e70':j>h*.6?B:A)}
    for(let i=0;i<9;i++){const x=(i-4)*15,y=top(x)+11;if(Math.abs(x)>56)continue;for(const [a,b] of [[0,-2],[2,0],[1,2],[-1,2],[-2,0]])px(g,cx+x+a-1,y+b,2,2,i%2?'#fff0f5':'#ffd98a');px(g,cx+x-1,y,2,2,i%2?'#ffb84a':'#e2607c')}
    // 양 끝의 꽃봉오리 뱃머리
    for(const s of [-1,1]){const X=cx+s*70;for(const [a,b,r,c] of [[0,10,7,O],[0,10,6,'#ffc2d4'],[-3,7,3,'#fff0f5'],[3,7,3,'#fff0f5'],[0,12,3,'#ffd3e0'],[0,9,2,'#ffb84a']])dot_(g,X+a*s,b,r,c)}});
  return vkC={back,front}}
const vkIn=(g,f)=>{const s=rdAt('vk'),h=s.w*Math.sin(s.a);g.save();g.translate(180,576);g.rotate(h);f(s);g.restore()};
const vkLeg=(g,x0,y0,x1,y1,c,d)=>{for(let y=y0;y<=y1;y++){const x=Math.round(x0+(x1-x0)*(y-y0)/(y1-y0));px(g,x-2,y,5,1,d);px(g,x-1,y,2,1,c)}};
DRAW.vk=(g,o,t)=>{g.save();g.translate(-o.x,-o.y);ovl(g,180,681,74,5,'rgba(30,40,30,.22)');for(const s of [-1,1])vkLeg(g,180+s*8,574,180+s*56,674,'#e8b0bc','#8a5866');
  vkIn(g,()=>{g.strokeStyle='#8a5866';g.lineWidth=3;g.beginPath();for(const x of [-52,-18,18,52]){g.moveTo(0,0);g.lineTo(x,62)}g.stroke();g.drawImage(vkHull().back,-VKW/2,42)});g.restore()};
DRAW.vkf=(g,o,t)=>{g.save();g.translate(-o.x,-o.y);let sw;vkIn(g,s=>{sw=s;g.drawImage(vkHull().front,-VKW/2,42)});for(const s of [-1,1])vkLeg(g,180+s*4,578,180+s*66,682,'#ffd3e0','#a8687c');px(g,106,680,18,4,'#7a4f52');px(g,236,680,18,4,'#7a4f52');
  const on_=rdMine('vk',sw),R=Math.sin(sw.a)<0;for(let i=0;i<10;i++){const a=i/10*TAU;dot_(g,Math.round(180+Math.cos(a)*9),Math.round(574+Math.sin(a)*9),4,i%2?'#ffe3ec':'#f7a8c0')}dot_(g,180,574,6,'#ffb84a');dot_(g,179,573,3,'#fff0a8');
  rdFlower(g,88,600,on_&&!R);rdFlower(g,272,600,on_&&R);for(const x of [88,272]){px(g,x-1,606,3,76,'#8a5866');px(g,x-1,606,1,76,'#c99aa4')}g.restore()};
RIDES.vk.draw=(g,sp,i,f,t)=>vkIn(g,()=>drawChar(g,sp,(i-2.5)*19,73,f,t+i*400,{noShadow:1}));

/* ---------- 별빛 관람차 그림 ---------- */
const FWCL=['#e8606a','#f0b84a','#7cc46a','#5cbcc0','#8a7ad8','#e88ab8'];
const fwRim=(g,a)=>{const C=70,ln=(x0,y0,x1,y1,c,w)=>{const n=Math.ceil(Math.hypot(x1-x0,y1-y0));for(let i=0;i<=n;i++)px(g,Math.round(x0+(x1-x0)*i/n)-(w>>1),Math.round(y0+(y1-y0)*i/n)-(w>>1),w,w,c)};
  for(const [r,w,c] of [[61,4,'#3c2c22'],[61,2,'#b58a58'],[46,3,'#3c2c22'],[46,1,'#8a6a48']])for(let i=0;i<420;i++){const q=i/420*TAU;px(g,Math.round(C+Math.cos(q)*r)-(w>>1),Math.round(C+Math.sin(q)*r)-(w>>1),w,w,c)}
  for(let i=0;i<6;i++){const q=a+i*TAU/6,X=Math.cos(q),Y=Math.sin(q);ln(C,C,C+X*60,C+Y*60,'#3c2c22',4);ln(C,C,C+X*60,C+Y*60,'#c99a62',2);const z=q+TAU/12;ln(C+X*46,C+Y*46,C+Math.cos(z)*61,C+Math.sin(z)*61,'#6a5038',1);ln(C+Math.cos(q+TAU/6)*46,C+Math.sin(q+TAU/6)*46,C+Math.cos(z)*61,C+Math.sin(z)*61,'#6a5038',1)}};
let fwC=null;function fwCar(i){fwC||=FWCL.map(c=>{const o=mix(c,'#1a1428',.6),d=mix(c,'#2a1830',.3),l=mix(c,'#ffffff',.4),mk=f=>{const q=mkc(44,64);f(q.getContext('2d'));return q};
  return{back:mk(g=>{px(g,5,18,3,34,'#4a3626');px(g,36,18,3,34,'#4a3626');px(g,8,20,28,32,'rgba(24,20,40,.55)')}),
  front:mk(g=>{// 버섯 갓 지붕과 덩굴 바구니
    [[14,2],[22,3],[28,4],[32,5],[36,6],[38,7],[40,8],[42,9],[42,10],[42,11],[40,12]].forEach(([w,y],j)=>{const x=22-w/2;px(g,x-1,y,w+2,1,o);px(g,x,y,w,1,j>8?d:c);if(j>0&&j<7)px(g,x+3,y,Math.round(w*.2),1,l)});px(g,16,1,12,1,o);px(g,5,13,34,2,'#f1e4cc');for(let x=6;x<38;x+=3)px(g,x,13,1,2,'#cdb48c');for(const [x,y] of [[12,8],[20,4],[29,7],[35,10],[23,10]])px(g,x,y,3,2,'#fff6e8');
    px(g,4,49,36,13,o);px(g,5,50,34,11,'#a8764a');for(let y=0;y<11;y++)for(let x=0;x<34;x++)if(((x>>2)+(y>>1))%2)px(g,5+x,50+y,1,1,'#8a5c38');px(g,3,48,38,3,o);px(g,4,48,36,2,c);px(g,4,48,36,1,l);for(const x of [8,17,26,34])dot_(g,x,52,1,'#8fcc5a')})}});return fwC[i]}
const fwP=(i,s)=>{const q=s.a+i*TAU/6;return[Math.round(196+Math.cos(q)*60),Math.round(578+Math.sin(q)*60)]};
DRAW.fwb=(g,o,t)=>{g.save();g.translate(-o.x,-o.y);const s=rdAt('fw');ovl(g,196,673,60,4,'rgba(10,20,20,.35)');for(const q of [-1,1])vkLeg(g,196+q*5,578,196+q*46,672,'#8a6a48','#3c2c22');g.drawImage(rdPic('fw',TAU/6,60,140,140,fwRim,s.a),126,508);for(let i=0;i<6;i++){const [x,y]=fwP(i,s);g.drawImage(fwCar(i).back,x-22,y-34)}g.restore()};
RIDES.fw.draw=(g,sp,i,f,t)=>{const [x,y]=fwP(i,rdAt('fw'));drawChar(g,sp,x,y+25,f,t+i*400,{noShadow:1})};
const fwStar=(g,x,y,c)=>rowsAt(g,x-5,y-5,['.....o.....','....oyo....','....oyo....','ooooyyyoooo','oyyyyyyyyyo','.oyyyyyyyo.','..oyyyyyo..','..oyyyyyo..','.oyyyoyyyo.','.oyoo.ooyo.','.oo.....oo.'],{o:mix(c,'#3a2410',.55),y:c});
DRAW.fwf=(g,o,t)=>{g.save();g.translate(-o.x,-o.y);const s=rdAt('fw');for(let i=0;i<6;i++){const [x,y]=fwP(i,s);g.drawImage(fwCar(i).front,x-22,y-34)}dot_(g,196,578,8,'#3c2c22');dot_(g,196,578,7,'#d9a55c');{const c=fwCol();if(c.on)for(let j=-10;j<=10;j++){const w=Math.round(Math.sqrt(110-j*j));px(g,196-w,578+j,w*2,1,'#2a2036')}fwStar(g,196,578,c.c)}
  const on_=rdMine('fw',s);fwStar(g,196,476,on_?'#ffffff':'#ffe58a');px(g,182,674,28,5,'#5b3a26');px(g,182,674,28,1,'#8a5c3c');dot_(g,196,672,4,'#5b3a26');dot_(g,196,672,3,on_?'#ffffff':'#e2f08c');g.restore()};
/* 전구: 빨라질수록 많이 켜지고, 밤빛 위에서 빛난다 */
{const base=festSky;festSky=function(g,r){base(g,r);if(r!=='st')return;if(line().k===3){const s=rdAt('fw'),n=Math.min(12,Math.round(s.w/RIDES.fw.hi*12)),t=performance.now();for(let i=0;i<12;i++){const q=s.a+(i+.5)*TAU/12,x=Math.round(196+Math.cos(q)*53),y=Math.round(578+Math.sin(q)*53),on_=(i*5)%12<n;if(on_)glow(g,x,y,12,'#ffe58a',.3+Math.sin(t/180+i)*.12);dot_(g,x,y,2,on_?'#fff6c0':'#5a5448');if(on_)px(g,x-1,y-1,1,1,'#ffffff')}
    const on_=rdMine('fw',s),c=fwCol();if(c.on)glow(g,196,578,34,c.c,.75);glow(g,196,476,on_?34:20,'#ffe58a',on_?.95:.4);glow(g,196,672,on_?34:18,'#e2f08c',on_?.95:.4);
    if(s.w>.7)for(let i=0;i<Math.round(s.w*15);i++){const z=(t/1000*(.16+i%5*.03)+i*.137)%1,A=t/1000*(.5+s.w*.4)+i*2.4,D=40+z*52,X=Math.round(196+Math.cos(A)*D),Y=Math.round(664-z*200+Math.sin(A)*D*.25),b=Math.max(0,Math.sin(t/260+i*1.9));if(b<.15)continue;px(g,X-1,Y-1,4,4,`rgba(226,240,140,${b*.28})`);px(g,X,Y,2,2,`rgba(248,252,170,${b})`)}}}}
{const base=funDraw;funDraw=function(g,t,r){base(g,t,r);if(r==='st'&&line().k===4){const s=rdAt('vk');if(s.w>.45){const h=s.w*Math.sin(s.a),n=Math.round((s.w-.4)*46);for(let i=0;i<n;i++){const z=(t/1000*(.4+i%4*.07)+i*.171)%1,e=i%2?1:-1,X=180+e*70*Math.cos(h)-80*Math.sin(h)+Math.sin(t/300+i)*10+(i*37%40-20),Y=576+e*70*Math.sin(h)+72*Math.cos(h)+z*60-10;px(g,X,Y,i%3?3:2,2,['#ff9fbf','#ffc2d4','#fff0f5'][i%3])}}}}}

{const base=villageObjs;villageObjs=k=>{const a=base(k),O_=(t,n,d,x,y,w,h,e)=>a.push({t,n,d,x,y,w,h,k,...e}),T=(n,L)=>{for(const [x,y,alt] of L)O_('tree',n,'가지가 천천히 흔들린다.',x,y,30,56,{alt,soft:0})};
  if(k===4){O_('mgr','꽃바람 빙글이','여섯 명까지 올라타는 회전 놀이기구. 힘껏 연타하는 만큼 빨리 돈다.',MGX-54,MGY-18,108,42,{act:'rdmg',dep:36});O_('mgp','꽃바람 빙글이','',MGX-12,MGY-56,24,56,{act:'rdmg',soft:1,nohit:1});T('벚나무',[[394,352],[534,462],[752,458],[884,458],[18,612],[300,606],[404,622],[458,592],[640,618],[724,592],[800,622],[896,604]]);
    const d='여섯 명까지 타는 꽃배 그네. 양쪽 끝까지 올라간 순간에 구르면 점점 높이 흔들린다. 여럿이 동시에 구르면 하트가 터진다.';O_('vk','꽃잎 바이킹',d,106,570,148,110,{act:'rdvk',dep:12});O_('vkf','꽃잎 바이킹',d,106,570,148,110.5,{act:'rdvk',soft:1,nohit:1})}
  if(k===3){const d='버섯 지붕 칸 여섯 개가 도는 관람차. 가운데 별이 내 칸 색으로 빛날 때 밀면 전구가 켜지며 빨라진다.';O_('fwb','별빛 관람차',d,140,500,112,172,{act:'rdfw',dep:12});O_('fwf','별빛 관람차',d,140,500,112,172.5,{act:'rdfw',soft:1,nohit:1});
    T('별숲 나무',[[24,500],[70,590,1],[292,498,1],[400,494],[470,520,1],[560,496],[640,512,1],[684,560],[420,594,1],[520,596],[610,604]])}
  return a}}
Object.assign(MC,{mgr:'#f79ab6',mgp:'#ffd3e0',vk:'#f28aa8',vkf:'#f28aa8',fwb:'#e2f08c',fwf:'#e2f08c'});
/* 타고 있는 동안은 화면이 놀이기구 가운데에 멈춘다 */
const rdCam=()=>P.mg&&RIDES[P.mg.r].cam;
