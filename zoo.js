/* ===== 반려동물: 마을 분양소에서 데려와 함께 다닌다 =====
   G.zoo = {o:{종류:{n:이름, l:쓰다듬은 횟수}}, c:지금 함께 다니는 종류, m:0 따라 걷기, 1 머리 위, 2 어깨 위}
   친구의 동물은 접속 정보에 실린 종류와 모드만 받아서, 따라오는 움직임은 화면마다 스스로 만든다 */
/* 종류: [이름, 사는 마을, 크기(0 작음, 1 중간, 2 큼, 3 아주 큼), 분양비, 소개, 우는 소리] */
const ZK={
  pbear:['북극곰',0,3,40,'눈 언덕이 움직이는 줄 알았는데 곰이었다. 나보다 훨씬 크지만 겁이 많다.','grow'],wolf:['늑대',0,2,30,'달을 보면 노래를 부른다. 의젓한 척하다가도 배를 만지면 눕는다.','howl'],shiba:['시바견',0,1,20,'고집이 세고 웃음이 많다. 꼬리가 늘 돌돌 말려 있다.','bark'],rabbit:['토끼',0,0,10,'폴짝폴짝 뛰어온다. 기분이 좋으면 귀를 쫑긋거린다.','squeak'],
  cat:['고양이',1,0,10,'부르면 못 들은 척하다가 어느새 옆에 와 있다.','meow'],mouse:['생쥐',1,0,8,'주머니에 쏙 들어가는 크기. 치즈보다 빵 부스러기를 좋아한다.','squeak'],pigeon:['비둘기',1,0,8,'고개를 까딱까딱하며 걷는다. 편지를 나르던 집안 출신이라고 한다.','coo'],hamster:['햄스터',1,0,8,'볼주머니에 해바라기씨가 몇 개 들었는지는 비밀이다.','squeak'],
  golden:['골든 리트리버',2,2,25,'누구를 만나도 꼬리부터 흔든다. 공이라면 바다에도 뛰어든다.','woof'],parrot:['앵무새',2,0,12,'파닥파닥 날아서 따라온다. 들은 말은 절대 잊지 않는다.','chirp'],iguana:['이구아나',2,0,12,'햇볕 드는 자리를 귀신같이 찾는다. 표정은 늘 느긋하다.','hiss'],kangaroo:['캥거루',2,2,30,'껑충껑충 뛰어온다. 주머니 속에 아기가 한 마리 더 있다.','grunt'],
  bbear:['흑곰',3,3,40,'나보다 훨씬 큰 숲의 터줏대감. 꿀 이야기만 나오면 얌전해진다.','grow'],squirrel:['다람쥐',3,0,10,'도토리를 묻어 둔 곳을 절반쯤 까먹는다. 그래서 숲이 자란다.','squeak'],skunk:['스컹크',3,1,15,'꼬리를 세우면 조심. 친해지면 한 번도 뀌지 않는다.','grunt'],
  pig:['아기 돼지',4,0,12,'킁킁거리며 꽃잎 냄새를 맡는다. 생각보다 깔끔하다.','oink'],guinea:['기니피그',4,0,10,'냉장고 여는 소리가 나면 꾸이꾸이 하고 운다.','squeak'],collie:['보더콜리',4,1,22,'아주 똑똑하다. 일행이 흩어지면 자꾸 한데 모으려고 한다.','bark'],chicken:['닭',4,1,12,'아침마다 누구보다 먼저 일어난다. 걸음걸이가 당당하다.','cluck']};
const ZGAP=[22,31,43,62],ZPER={rabbit:105,kangaroo:150,squirrel:85,mouse:70,hamster:75,guinea:85,parrot:85,bbear:190,pbear:200,golden:125,wolf:125,pigeon:105,iguana:120},ZHOP={rabbit:8,kangaroo:15,squirrel:4};
const zoMine=()=>G.zoo?.c&&G.zoo.o?.[G.zoo.c]&&ZK[G.zoo.c]?G.zoo.c:'',zoSmall=k=>ZK[k]&&ZK[k][2]===0;
let zoIdle=0,zoLast='',zoNo=0,zoHit=null,zoHitN=0;const ZO=new Map(),zoSeen=new Map();

/* ---------- 울음소리 ---------- */
function zoTone(type,f0,f1,d,at=0,v=.1,wob=0){if(!ac)return;const n=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain(),l=ac.createBiquadFilter();o.type=type;o.frequency.setValueAtTime(f0,n);o.frequency.exponentialRampToValueAtTime(f1,n+d);if(wob){const w=ac.createOscillator(),q=ac.createGain();w.frequency.value=wob;q.gain.value=f0*.12;w.connect(q);q.connect(o.frequency);w.start(n);w.stop(n+d)}l.type='lowpass';l.frequency.value=2600;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.015);g.gain.setValueAtTime(v*.8,n+d*.6);g.gain.linearRampToValueAtTime(0,n+d);o.connect(l);l.connect(g);g.connect(sfx);o.start(n);o.stop(n+d+.02)}
const ZSND={bark:()=>{zoTone('sawtooth',620,280,.1);zoTone('sawtooth',660,300,.1,.17)},woof:()=>{zoTone('sawtooth',360,170,.14,0,.13);zoTone('sawtooth',380,170,.14,.22,.13)},howl:()=>{zoTone('triangle',330,560,.35,0,.13);zoTone('triangle',560,420,.6,.33,.12,5)},grow:()=>zoTone('sawtooth',120,82,.5,0,.16,22),meow:()=>{zoTone('triangle',620,900,.14,0,.14);zoTone('triangle',900,520,.26,.13,.13)},squeak:()=>{zoTone('sine',1500,2100,.07,0,.09);zoTone('sine',1600,2200,.07,.12,.09)},chirp:()=>{zoTone('square',1300,2000,.08,0,.05);zoTone('square',1800,1200,.12,.1,.05)},coo:()=>{zoTone('sine',380,460,.18,0,.14,18);zoTone('sine',460,350,.3,.22,.14,18)},cluck:()=>{zoTone('square',520,380,.06,0,.06);zoTone('square',540,390,.06,.13,.06);zoTone('square',560,900,.2,.26,.06)},oink:()=>{zoTone('sawtooth',210,320,.12,0,.12,40);zoTone('sawtooth',230,340,.12,.18,.12,40)},grunt:()=>{zoTone('triangle',240,170,.12,0,.14,30);zoTone('triangle',250,180,.12,.18,.14,30)},hiss:()=>zoTone('triangle',300,240,.25,0,.1,28)};

/* ---------- 따라다니기 ---------- 주인이 지나간 길을 그대로 밟아서 물건에 끼지 않는다 */
function zoBusyF(){const p=live();return!!(p.lie||fPit()||snwF()?.n>1||p.nl||rdSlot(p)||trOf(F.pid,p.tr)||rideF()||tubeOf(p)||p.fl||riderOf(p))}
const zoBusyMe=()=>!!(P.lie||P.pit||snwIn()||P.nol||P.tr||P.mg||P.rid||P.yank||P.sit?.tub||fallen()||P.carry);
function zoOwn(){const L=[],k=zoMine();if(k&&!G.tut)L.push({pid:G.pid,k,n:G.zoo.o[k].n,m:G.zoo.m|0,x:P.x,y:P.y,f:P.face,look:G.look,art:G.art,walk:P.walk,bath:!!P.sit?.bath,sit:!!P.sit,busy:zoBusyMe(),dance:myEmo?.k==='dance'&&Date.now()-myEmo.at<3200,who:G.name});
  eachF(()=>{const q=F.p.zo;if(F.room!==G.room||!Fpos||!Array.isArray(q)||!ZK[q[0]])return;const far=Math.hypot(Fpos.x-F.x,Fpos.y-F.y);L.push({pid:F.pid,k:q[0],n:str(q[1],12)||ZK[q[0]][0],m:zoSmall(q[0])?num(q[2],0,2)|0:0,x:Fpos.x,y:Fpos.y,f:F.f,look:F.look,art:frArt,walk:F.p.w&&far>.6||far>4,bath:F.p.st===2,sit:!!F.p.st,busy:zoBusyF(),dance:fEmo?.k==='dance'&&Date.now()-fEmo.at<3200,who:F.name})});return L}
/* 온천에서 옆자리: 다른 사람과 겹치지 않는 쪽, 탕 밖으로 나가지 않게 */
function zoBath(o,Z){const B=zooArt(o.k,'sit').box,hw=(B.r-B.l)/2,gap=15+hw,at=s=>clamp(o.x+s*gap,146+hw,414-hw),others=[...crew.filter(c=>fOf(c).p.st===2&&fOf(c).pid!==o.pid).map(posOf),...(o.pid===G.pid||!P.sit?.bath?[]:[P]),...ghosts().filter(q=>q.room==='onsen'&&q.st==='bath'),...[...ZO.values()].filter(q=>q!==Z&&q.bath&&q.room===G.room)].filter(Boolean),bad=x=>(Math.abs(x-o.x)<gap-4?60:0)+others.reduce((s,q)=>s+(Math.abs(q.x-x)<hw+16&&Math.abs(q.y-o.y)<18?20:0),0);
  const a=at(1),b=at(-1),ka=bad(a)-(Z.bs===1?6:0),kb=bad(b)-(Z.bs===-1?6:0);Z.bs=ka<=kb?1:-1;return[Z.bs===1?a:b,clamp(o.y+(ZK[o.k][2]>1?-5:-1),ZK[o.k][2]>2?172:163,196)]}
STEPS.push(dt=>{const s=Math.min(.05,dt/1000),n=Date.now(),L=zoOwn(),ids=new Set(L.map(o=>o.pid));for(const id of ZO.keys())if(!ids.has(id))ZO.delete(id);
  for(const o of L){let Z=ZO.get(o.pid);const gap=ZGAP[ZK[o.k][2]];if(!Z||Z.k!==o.k||Z.room!==G.room){ZO.set(o.pid,Z={...(Z?.k===o.k?{pet:Z.pet}:{}),k:o.k,room:G.room,x:o.x,y:o.y,f:o.f,tr:[],mv:0,at:n,m:o.m,j:0});const x=o.x-o.f*gap;if(!o.bath&&!solid(x,o.y))Z.x=x}
    Z.o=o;const ride=o.m&&!o.busy&&G.room!=='sea'?o.m:0;if(ride!==(Z.ride||0)){Z.jx=Z.x;Z.jy=Z.y-(Z.ride?30:0);Z.j=n;Z.ride=ride;Z.tr=[];if(!ride){Z.x=o.x-o.f*4;Z.y=o.y;if(o.bath)[Z.x,Z.y]=zoBath(o,Z)}}
    if(ride){Z.x=o.x;Z.y=o.y;Z.f=o.f;Z.mv=0;Z.at=n;Z.bath=0;continue}
    if(G.room==='sea'){Z.x+=(o.x-o.f*(24+gap*.5)-Z.x)*(1-Math.exp(-dt/420));Z.y+=(o.y-6-Z.y)*(1-Math.exp(-dt/420));Z.f=o.f;Z.mv=o.walk?1:0;Z.bath=0;continue}
    if(o.bath){const [x,y]=zoBath(o,Z);if(!Z.bath){Z.bath=1;Z.x=x;Z.y=y;Z.tr=[];puff(x,y-4,'#e6fbf5',10)}const d=Math.hypot(x-Z.x,y-Z.y),v=Math.min(d,Math.max(30,d*2.4)*s);if(d>.6){Z.x+=(x-Z.x)/d*v;Z.y+=(y-Z.y)/d*v}Z.mv=0;Z.f=Z.x>o.x?-1:1;continue}
    if(Z.bath){Z.bath=0;Z.x=o.x;Z.y=o.y;Z.tr=[];puff(o.x,o.y-8,'#d2f3ec',8)}
    if(o.busy){Z.tr=[];if(Z.mv)Z.at=n;Z.mv=0;if(Math.hypot(o.x-Z.x,o.y-Z.y)>240){Z.x=o.x-o.f*gap;Z.y=o.y}continue}
    if(Math.hypot(o.x-Z.x,o.y-Z.y)>190||!Z.tr.length&&Math.hypot(o.x-Z.x,o.y-Z.y)>gap+34&&o.sit===false&&!o.walk){Z.x=o.x;Z.y=o.y;Z.tr=[]}
    const T=Z.tr,l=T.at(-1)||[Z.x,Z.y];if(Math.hypot(o.x-l[0],o.y-l[1])>3)T.push([o.x,o.y]);
    let len=0,px_=Z.x,py_=Z.y;for(const [a,b] of T){len+=Math.hypot(a-px_,b-py_);px_=a;py_=b}
    // 되돌아 걸어서 길이 겹치면 지름길로
    if(len>gap*2.2&&Math.hypot(o.x-Z.x,o.y-Z.y)<gap*.8){Z.tr=[];len=0}
    let go_=len-gap;const lag=go_>(Z.mv?1:7);if(lag){let v=Math.min(go_,clamp(go_*5,34,o.walk?210:120)*s);const x0=Z.x;while(v>0&&Z.tr.length){const [a,b]=Z.tr[0],d=Math.hypot(a-Z.x,b-Z.y);if(d<=v){Z.x=a;Z.y=b;v-=d;Z.tr.shift()}else{Z.x+=(a-Z.x)/d*v;Z.y+=(b-Z.y)/d*v;v=0}}if(Math.abs(Z.x-x0)>.08)Z.f=Z.x>x0?1:-1;if(!Z.mv)Z.t0=performance.now();Z.mv=1;Z.at=n}
    else if(Z.mv){Z.mv=0;Z.at=n;if(Math.abs(o.x-Z.x)>4)Z.f=o.x>Z.x?1:-1}}
  // 내가 오래 멈춰 있으면 작은 동물은 알아서 올라탄다
  const k=zoMine(),key=[P.x|0,P.y|0,G.room,P.sit?.bath?1:0].join();if(key!==zoLast||zoBusyMe()||P.hold?.k==='rod'||P.fish){zoLast=key;zoIdle=n}
  if(k&&zoSmall(k)&&!G.zoo.m&&!P.sit?.bath&&G.room!=='sea'&&!G.tut&&n-zoIdle>12e3&&n>zoNo)zoMode(k==='parrot'?2:1,1)});
function zoMode(m,auto){const k=zoMine();if(!k)return;const q=G.zoo.o[k];if(m&&!zoSmall(k))return;if(m&&zoBusyMe())return toast('지금은 올라탈 수 없어요');if(!m)zoNo=Date.now()+45e3;zoIdle=Date.now();G.zoo.m=m;ZSND[ZK[k][5]]();log(m?`${josa(q.n,'이','가')} ${auto?'심심했는지 ':''}${m===1?'머리':'어깨'} 위로 폴짝 올라탔다.`:`${josa(q.n,'을','를')} 바닥에 내려 주었다.`);save();pushPresence(1);renderUI();zoCard(1)}

/* ---------- 그리기 ---------- */
const zoTops=new WeakMap();function zoTop(o){const l=normLook(o.look),sp=sprite(o.bath?{...l,o:TOWEL,t:HATS[l.t]?.n==='양머리 수건'?l.t:TOWELHAT,n:0,r:0,x:0,y:0}:l,o.bath?dressed(o.art):o.art);if(!sp)return 12;const im=sp.f[0];let v=zoTops.get(im);if(v===undefined){const d=im.getContext('2d').getImageData(0,0,50,50).data;v=12;for(let y=0;y<30;y++){let c=0;for(let x=20;x<30;x++)if(d[(y*50+x)*4+3])c++;if(c>5){v=y;break}}zoTops.set(im,v)}return v}
const zoEye=(Z,n,t)=>n-(Z.pet||0)<2200?2:(t+Z.k.length*700)%3600<130||!Z.mv&&n-Z.at>26e3?1:0;
const zoImg=(g,k,p,f,e,x,y,s)=>{const im=zooArt(k,p,f,e);g.save();g.translate(Math.round(x),Math.round(y));if(s<0)g.scale(-1,1);g.drawImage(im,-ZX,-ZY);g.restore();return im};
const zoTowel=(g,k,x,y,s)=>{const c=zooArt(k,'sit'),h=c.hd||=(()=>{const d=c.getContext('2d').getImageData(0,0,ZW,ZH).data,[a]=ZHD[k];for(let y=0;y<ZH;y++)if(d[(y*ZW+ZX+a)*4+3])return[a,y-ZY];return[a,-10]})(),w=ZK[k][2]>2?13:ZK[k][2]?9:7,X=Math.round(x+s*(h[0]+.5)-w/2),Y=Math.round(y+h[1]);px(g,X-1,Y-2,w+2,4,'#8fa0b8');px(g,X,Y-3,w,1,'#8fa0b8');px(g,X,Y-2,w,3,'#ffffff');px(g,X,Y,w,1,'#dbe4f0');px(g,X+w-3,Y-2,1,3,'#ff9db0')};
/* 앉은 모습에서 머리 가운데의 가로 자리 */
const ZHD={shiba:[6],golden:[6],collie:[6],wolf:[8],cat:[5],pig:[5],skunk:[6],bbear:[12],pbear:[13],rabbit:[6],mouse:[4],hamster:[1],guinea:[7],squirrel:[2],kangaroo:[8],iguana:[12],pigeon:[8],chicken:[8],parrot:[4]};
/* 어깨 자리: 얼굴을 가리지 않게 앞발만 어깨에 걸친다 */
const zoSh=k=>clamp(zooArt(k,'sit').box.r+10,16,25);
/* 머리 위에 동물이 있으면 말풍선을 그만큼 올린다 */
const zoLift=pid=>{const Z=ZO.get(pid);return Z?.ride===1?-zooArt(Z.k,'sit').box.t-6:0};
function zoDraw(g,Z,t){const o=Z.o,k=Z.k,n=Date.now(),q=clamp((n-(Z.j||0))/460,0,1),e=zoEye(Z,n,t),hop=n-(Z.pet||0)<700?Math.abs(Math.sin((n-Z.pet)/115))*2.4:0;
  if(Z.ride){const step=o.sit?0:o.dance?-Math.abs(Math.round(Math.sin(t/160)*4)):o.walk?-(Math.floor(t/130)%2):0,yy=o.bath?Math.round(o.y+Math.sin(t/700+o.x))+7:o.y+step,f=o.dance?Math.floor(t/420)%2?1:-1:o.f;let x=o.x,y=yy-49+zoTop(o)+4;if(Z.ride===2){x-=f*zoSh(k);y=yy-9}if(q<1){x=Z.jx+(x-Z.jx)*q;y=Z.jy+(y-Z.jy)*q-Math.sin(q*Math.PI)*16}
    return void zoImg(g,k,q<1?'walk':'sit',q<1?1:Math.floor(t/560)%4,e,x,y-hop,f)}
  let x=Z.x,y=Z.y;const B=zooArt(k,'sit').box;
  if(G.room==='sea'){const S=zooArt(k,'stand').box,w=(S.r-S.l)/2,h=-S.t/2,r=Math.round(Math.hypot(w,h)*.86+4),cy=y-14+Math.sin(t/520+x*.02)*3,cx=x;g.save();g.beginPath();g.arc(cx,cy,r,0,TAU);g.fillStyle='rgba(210,240,255,.22)';g.fill();g.clip();zoImg(g,k,Z.mv?'walk':'stand',Math.floor(t/150)%4,e,cx-Z.f*(S.r+S.l)/2,cy+h,Z.f);g.restore();g.strokeStyle='rgba(235,250,255,.85)';g.lineWidth=1;g.beginPath();g.arc(cx,cy,r,0,TAU);g.stroke();px(g,cx-r*.6,cy-r*.6,3,2,'rgba(255,255,255,.95)');px(g,cx-r*.7,cy-r*.42,2,3,'rgba(255,255,255,.8)');return}
  if(Z.bath){const yy=Math.round(y+Math.sin(t/760+x)),h=-B.t,D=Math.round(h*(ZK[k][2]>2?.34:.38)),f=Z.f,cx=x-f*(B.r+B.l)/2,wb=Math.max(0,BATHB-yy),fr=Math.floor(t/620)%4,hw=(B.r-B.l)/2;
    const cut=(top,H,a)=>{if(H<=0)return;g.save();g.beginPath();g.rect(x-hw-4,top,hw*2+8,H);g.clip();g.globalAlpha=a;zoImg(g,k,'sit',fr,e,cx,yy+D-hop,f);g.restore()};
    cut(yy,Math.min(wb,D+2),.32);px(g,x-hw+1,yy+1,hw*2-2,clamp(Math.min(wb-1,D),0,40),bathTint());cut(yy-90,90,1);zoTowel(g,k,cx,yy+D-hop,f);
    const w=Math.sin(t/420+x)*2;px(g,x-hw-1,yy,hw*2+2,1,'#f2fffb');px(g,x-hw-6-w,yy+3,7,1,'#d2f3ec');px(g,x+hw-1+w,yy+3,7,1,'#d2f3ec');return}
  if(q<1&&Z.j){x=Z.jx+(x-Z.jx)*q;y=Z.jy+(y-Z.jy)*q-Math.sin(q*Math.PI)*14}
  const idle=n-Z.at,per=ZPER[k]||110,u=(t-(Z.t0||0))/per,f=Z.mv?Math.floor(u)%4:Math.floor(t/(k==='rabbit'?420:560))%4;let z=0;if(Z.mv&&ZHOP[k])z=Math.max(0,Math.sin((u%4-.5)/3*Math.PI))*ZHOP[k];if(k==='parrot'&&(Z.mv||idle<300))z=22+Math.sin(t/180)*2;
  const pose=Z.mv||z?'walk':idle>3800?'sit':'stand';g.fillStyle='rgba(5,8,20,.28)';g.beginPath();g.ellipse(Math.round(x),Math.round(y),Math.max(5,(B.r-B.l)*.36-z*.2),ZK[k][2]>2?5:3,0,0,TAU);g.fill();zoImg(g,k,pose,f,e,x,y-z-hop,Z.f);
  if(!Z.mv&&idle>27e3)for(let i=0;i<2;i++){const v=(t/2200+i*.5)%1,X=Math.round(x+Z.f*(B.r*.5)+v*7),Y=Math.round(y+B.t-3-v*12);g.globalAlpha=1-v;px(g,X,Y,4,1,'#ffffff');px(g,X+2,Y+1,1,1,'#ffffff');px(g,X+1,Y+2,1,1,'#ffffff');px(g,X,Y+3,4,1,'#ffffff');g.globalAlpha=1}}
{const base=waterFloor;waterFloor=function(list,g){base(list,g);const t=performance.now();for(const Z of ZO.values()){if(Z.room!==G.room||!Z.o)continue;const o=Z.o,b=Z.ride?(o.sit&&!o.bath?o.y+22.2:o.y+.3):Z.y-.2;list.push({b,f:()=>zoDraw(g,Z,t)})}}}

/* ---------- 쓰다듬기 ---------- */
function zoRect(Z){const B=zooArt(Z.k,Z.mv?'stand':'sit').box,o=Z.o,f=Z.f||1;let x=Z.x,y=Z.y;if(Z.ride){x=o.x-(Z.ride===2?o.f*zoSh(Z.k):0);y=Z.ride===2?o.y-9:o.y-45+zoTop(o)}else if(Z.bath){x-=f*(B.r+B.l)/2;y+=-B.t*.36}else if(G.room==='sea')y+=6;return{x:x+(f>0?B.l:-B.r),y:y+B.t,w:B.r-B.l,h:-B.t}}
function zoPetFx(pid){const Z=ZO.get(pid);if(!Z)return;Z.pet=Date.now();Z.at=Math.max(Z.at,Date.now()-5000);ZSND[ZK[Z.k][5]]();const r=zoRect(Z);for(let i=0;i<5;i++)parts.push({x:r.x+r.w*(.2+Math.random()*.6),y:r.y+4,vx:(Math.random()-.5)*26,vy:-26-Math.random()*22,g:16,l:1.1,c:i%2?'#ff8aa4':'#ffb4c4',h:1})}
function zoPet(pid){const Z=ZO.get(pid);if(!Z||Date.now()-(Z.pet||0)<650)return;zoHitN++;zoHit=[pid,zoHitN];zoPetFx(pid);if(pid===G.pid){const q=G.zoo.o[Z.k];q.l=(q.l||0)+1;if(q.l%5===1)feel(0,2);if(q.l===10||q.l===50){toast(`${josa(q.n,'과','와')} 더 친해졌어요!`);ding()}log(`${josa(q.n,'을','를')} 쓰다듬었다. ${zoJoy(Z.k)}`)}else{feel(0,1);log(`${Z.o.who}의 ${josa(Z.o.n,'을','를')} 쓰다듬었다. ${zoJoy(Z.k)}`)}save();pushPresence(1);zoCard(1)}
const zoJoy=k=>pick({grow:['커다란 머리를 손바닥에 푹 기댔다.','바닥이 울리도록 그르렁거렸다.'],howl:['귀를 눕히고 아우 하고 작게 울었다.','꼬리 끝이 살짝 흔들렸다.'],bark:['멍멍! 꼬리가 바쁘게 흔들렸다.','발라당 누울 기세다.'],woof:['온몸으로 꼬리를 흔들었다.','손을 핥아 주었다.'],meow:['골골골 소리가 난다.','눈을 가늘게 뜨고 턱을 내밀었다.'],squeak:['기분이 좋은지 코를 벌름거렸다.','손바닥에 볼을 비볐다.'],chirp:['고개를 까딱이며 “좋아!” 하고 말했다.','깃털을 동그랗게 부풀렸다.'],coo:['구구구 하고 울었다.','눈을 스르르 감았다.'],cluck:['꼬꼬 하고 으쓱거렸다.','얌전히 날개를 접었다.'],oink:['꿀꿀! 코로 손을 콕 찔렀다.','꼬리가 뱅글 돌았다.'],grunt:['만족스러운 숨을 내쉬었다.','가만히 기대 왔다.'],hiss:['눈을 천천히 깜빡였다.','목주름을 살랑 흔들었다.']}[ZK[k][5]]);
const zoAt=(x,y)=>[...ZO.values()].filter(Z=>Z.room===G.room&&Z.o).reverse().find(Z=>{const r=zoRect(Z);return x>r.x-1&&x<r.x+r.w+1&&y>r.y-1&&y<r.y+r.h+2});
function zoClick(x,y){const Z=zoAt(x,y);if(!Z)return false;const r=zoRect(Z);if(Math.hypot(r.x+r.w/2-P.x,r.y+r.h-P.y)>78){toast(`${Z.o.n}에게 조금 더 가까이 가야 해요`);return true}zoPet(Z.o.pid);return true}
/* 곁에 다른 할 일이 없을 때만 동물이 골라진다 */
function zoNear(){let b=1e9,w=null;for(const Z of ZO.values()){if(Z.room!==G.room||Z.ride||Z.bath||!Z.o)continue;const d=Math.hypot(Z.x-P.x,(Z.y-P.y)*1.3);if(d<ZGAP[ZK[Z.k][2]]+16&&d<b){b=d;w=Z}}if(!w)return null;const r=zoRect(w);return{t:'zoo',n:w.o.n,act:'zoo',gk:w.o.pid+w.k,pid:w.o.pid,...r,soft:1}}
ACT.zoo=o=>{const Z=ZO.get(o.pid);if(!Z)return[];const mine=o.pid===G.pid;return[[`${josa(o.n,'을','를')} 쓰다듬는다`,()=>zoPet(o.pid)],...(mine&&zoSmall(Z.k)?[['머리에 태운다',()=>zoMode(1)],['어깨에 태운다',()=>zoMode(2)]]:[]),['살펴본다',tell(`${o.n} · ${ZK[Z.k][0]}`,(mine?'':`${Z.o.who}의 반려동물. `)+ZK[Z.k][4])]]};
MENUS.push((m,o)=>{const k=zoMine();if(!k||!G.zoo.m||o||P.fish||zoBusyMe())return m;const n=G.zoo.o[k].n;return[...(m||[]),[`${josa(n,'을','를')} 쓰다듬는다`,()=>zoPet(G.pid)],[`${josa(n,'을','를')} 내려 준다`,()=>zoMode(0)]]});
PUBS.push(()=>{const k=zoMine();return{zo:k?[k,G.zoo.o[k].n,G.zoo.m|0]:null,zp:zoHit}});
FRS.push((p,first)=>{const q=Array.isArray(p.zp)?p.zp:null,n=q?num(q[1],0,1e9):0,was=zoSeen.get(F.pid)||0;zoSeen.set(F.pid,n);if(!first&&n>was&&F.room===G.room){const id=str(q[0],16);zoPetFx(id);if(id===G.pid&&zoMine())log(`${josa(F.name,'이','가')} ${josa(G.zoo.o[zoMine()].n,'을','를')} 쓰다듬어 주었다.`)}});

/* ---------- 옆 카드 ---------- */
{const c=el('aside','card');c.id='zoo';c.hidden=true;$('tama').after(c)}
let zoK='';function zoCard(force){const B=$('zoo'),k=on&&G.zoo?.o&&Object.keys(G.zoo.o).length?zoMine()||'-':'';B.hidden=!k;if(!k)return;const q=G.zoo.o[k],key=[k,q?.n,q?.l,G.zoo.m,Object.keys(G.zoo.o).length].join();if(key===zoK&&!force)return;zoK=key;const h=el('h3','','반려동물'),r=el('div','two'),out=[h];
  if(q){const top=el('div','zotop'),c=el('canvas'),t=el('div');c.id='zooC';c.width=88;c.height=74;c.setAttribute('aria-label',`${q.n} 쓰다듬기`);c.onclick=()=>zoPet(G.pid);const l=Math.min(5,Math.floor(Math.sqrt((q.l||0)/2)));t.append(el('b','',q.n),el('small','',q.n===ZK[k][0]?'함께 다니는 중':ZK[k][0]),el('span','zoh','♥'.repeat(l)+'♡'.repeat(5-l)));top.append(c,t);out.push(top);r.append(btn('쓰다듬기',()=>zoPet(G.pid)));if(zoSmall(k))r.append(...(G.zoo.m?[btn('내려 주기',()=>zoMode(0))]:[]),...(G.zoo.m!==1?[btn('머리에 태우기',()=>zoMode(1))]:[]),...(G.zoo.m!==2?[btn('어깨에 태우기',()=>zoMode(2))]:[]));r.append(btn('쉬게 하기',()=>zoTake('')))}else out.push(el('p','sub','지금은 모두 쉬고 있어요. 함께 갈 친구를 골라 주세요.'));
  const L=Object.keys(G.zoo.o).filter(i=>i!==k&&ZK[i]);if(L.length){const d=el('div','zol');for(const i of L){const b=btn('',()=>zoTake(i)),c=zooFace(i);b.append(c,el('span','',G.zoo.o[i].n));b.setAttribute('aria-label',`${josa(G.zoo.o[i].n,'과','와')} 함께 가기`);d.append(b)}out.push(el('p','sub','함께 갈 동물 바꾸기'),d)}if(r.children.length)out.splice(2,0,r);B.replaceChildren(...out)}
function zooFace(k,w=44,h=40){const c=el('canvas');c.width=w;c.height=h;const im=zooArt(k,'sit'),B=im.box,g=c.getContext('2d'),s=Math.min(1,(w-2)/(B.r-B.l+1),(h-2)/(1-B.t));g.imageSmoothingEnabled=s<1;g.drawImage(im,ZX+B.l,ZY+B.t,B.r-B.l+1,1-B.t+1,(w-(B.r-B.l+1)*s)/2,h-(1-B.t+1)*s-1,(B.r-B.l+1)*s,(1-B.t+1)*s);return c}
function zoTake(k){if(k&&!G.zoo.o[k])return;const old=zoMine();G.zoo.c=k;G.zoo.m=0;ZO.delete(G.pid);zoNo=Date.now()+8e3;if(k){ZSND[ZK[k][5]]();log(`${josa(G.zoo.o[k].n,'이','가')} 신나서 달려왔다.`)}else if(old)log(`${josa(G.zoo.o[old].n,'은','는')} 편히 쉬러 갔다. 부르면 언제든 온다.`);save();pushPresence(1);renderUI();zoCard(1)}
setInterval(()=>{if(!on||document.hidden)return;zoCard();const c=$('zooC'),k=zoMine();if(!c||!k)return;const g=c.getContext('2d'),t=performance.now(),Z=ZO.get(G.pid),im=zooArt(k,'sit',Math.floor(t/560)%4,Z?zoEye(Z,Date.now(),t):0),B=zooArt(k,'sit').box,w=B.r-B.l+1,h=2-B.t,s=ZK[k][2]>2?1:ZK[k][2]?1.6:2;g.imageSmoothingEnabled=false;px(g,0,0,88,74,'#cfe6c0');px(g,0,56,88,18,'#a9cf8d');px(g,0,56,88,1,'#8fbb74');g.drawImage(im,ZX+B.l-2,ZY+B.t-3,w+4,h+3,(88-(w+4)*s)/2,70-(h+3)*s+s,(w+4)*s,(h+3)*s)},90);

/* ---------- 분양소 ---------- */
const zoTown=k=>Object.keys(ZK).filter(i=>ZK[i][1]===k);
Object.assign(PT,{adopt:'동물 분양소'});let zoAsk='';
ACT.adopt=o=>[['동물 친구를 만나 본다',()=>open_('adopt')],['살펴본다',tell('동물 분양소',`${josa(zoTown(line().k).map(i=>ZK[i][0]).join(', '),'이','가')} 새 가족을 기다리고 있다. 마을마다 사는 동물이 다르다.`)]];
XUI.adopt=()=>{zoAsk='';zoShop()};
function zoShop(){if(panel?.t!=='adopt')return;const B=$('pB'),g=el('div','zog'),Z=G.zoo||{o:{}};B.replaceChildren(el('p','sub','데려온 동물은 계속 내 가족이에요. 함께 다니는 건 한 번에 한 마리이고, 반려동물 칸에서 바꿀 수 있어요.'),g);
  for(const k of zoTown(line().k)){const [n,,sz,cost,txt]=ZK[k],own=Z.o?.[k],d=el('article','zoc'),c=el('canvas'),t=el('div');c.width=112;c.height=84;c.dataset.k=k;t.append(el('b','',own&&own.n!==n?`${own.n} · ${n}`:n),el('p','sub',txt),el('em','',[ '머리나 어깨에 올라타요','옆에서 졸졸 따라와요','나만큼 커요','나보다 훨씬 커요'][sz]));const r=el('div','row');
    if(own)r.append(Z.c===k?el('span','sub','지금 함께 있어요'):btn('함께 가기',()=>{zoTake(k);zoShop()},'go'));
    else if(zoAsk===k){const i=el('input');i.type='text';i.maxLength=10;i.placeholder='이름을 지어 주세요';i.setAttribute('aria-label',`${n} 이름`);const ok=()=>zoAdopt(k,i.value);i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'&&!e.isComposing)ok()};r.append(i,btn('가족이 되기',ok,'go'),btn('취소',()=>{zoAsk='';zoShop()}));setTimeout(()=>i.focus(),30)}
    else r.append(btn(`분양받기 · 은화 ${cost}닢`,()=>{zoAsk=k;zoShop()},'go',G.won<cost));
    t.append(r);d.append(c,t);g.append(d)}
  const loop=t=>{if(!g.isConnected)return;requestAnimationFrame(loop);for(const c of g.querySelectorAll('canvas')){const k=c.dataset.k,q=c.getContext('2d'),w=Math.floor(t/2600)%3===1,big=ZK[k][2]>2,s=ZK[k][2]>1?1:ZK[k][2]?1.5:2,im=zooArt(k,w?'walk':Math.floor(t/2600)%3?'sit':'stand',Math.floor(t/(w?ZPER[k]||120:560))%4,t%3300<130?1:0);q.imageSmoothingEnabled=false;px(q,0,0,112,84,'#cfe6c0');px(q,0,62,112,22,'#a9cf8d');px(q,0,62,112,1,'#8fbb74');q.drawImage(im,56-ZX*s,(big?80:76)-ZY*s-(k==='parrot'&&w?14:0),ZW*s,ZH*s)}};requestAnimationFrame(loop)}
function zoAdopt(k,name){const [n,,,cost]=ZK[k];if(G.zoo?.o?.[k]||G.won<cost||line().k!==ZK[k][1])return;const v=str(name,10).trim()||n;G.won-=cost;const Z=G.zoo||={o:{},c:'',m:0};Z.o[k]={n:v,l:0,at:Date.now()};zoAsk='';ding();[0,4,7,12].forEach((q,i)=>bell(hz(q+7),i*.12,.07,.6));toast(`${josa(v,'이','가')} 새 가족이 되었어요!`);log(`${n} ${josa(v,'을','를')} 가족으로 맞았다. 이제 어디든 함께 간다.`);zoTake(k);zoShop()}
/* 분양소 건물: 발바닥 간판을 단 오두막과, 돌아가며 나와 인사하는 동물 */
const ZOR=['#5f8fc0','#c8563c','#3f8fa8','#6a5a9c','#d87a9a'];
DRAW.adopt=(g,o,t)=>{const R=ZOR[o.k],D=mix(R,'#1c1228',.35),L=mix(R,'#ffffff',.3);px(g,4,18,46,29,'#6b4a34');px(g,5,18,44,28,'#e8d0a8');for(let y=22;y<46;y+=5)px(g,5,y,44,1,'#cfb285');for(let j=0;j<16;j++){const w=20+j*2;px(g,27-w/2-2,2+j,w+4,1,D);px(g,27-w/2,2+j,w,1,j%4===3?D:j<2?L:R)}px(g,0,18,54,2,D);
  px(g,18,28,18,19,'#5b3a26');px(g,19,29,16,18,'#3a2620');for(let j=0;j<4;j++)px(g,19+j,29-0,16-j*2,1,'#5b3a26');px(g,17,9,20,12,'#5b3a26');px(g,18,10,18,10,'#fff6e2');px(g,24,15,6,4,'#d8763c');for(const [x,y] of [[21,13],[24,11],[28,11],[31,13]])px(g,x,y,2,3,'#d8763c');px(g,8,30,6,7,'#8fc4e0');px(g,8,30,6,1,'#5b3a26');px(g,40,30,6,7,'#8fc4e0');px(g,40,30,6,1,'#5b3a26');
  for(let x=54;x<118;x+=9){px(g,x,34,3,8,'#a5784e');px(g,x,34,3,1,'#d0a070')}px(g,54,36,64,2,'#c08f60');const S=zoTown(o.k),q=t/6500+o.k,i=Math.floor(q)%S.length,k=S[i],u=q%1;ovl(g,88,45,25,3,'rgba(20,30,20,.22)');g.save();g.globalAlpha=Math.min(1,u*9,(1-u)*9);zoImg(g,k,u>.12&&u<.3||u>.8?'stand':'sit',Math.floor(t/560)%4,t%3300<130?1:u>.5&&u<.62?2:0,86,46,-1);g.restore()};
{const base=villageObjs;villageObjs=k=>{const a=base(k);a.push({t:'adopt',n:'동물 분양소',d:'',x:204,y:144,w:118,h:47,k,act:'adopt',dep:10});return a}}
Object.assign(MC,{adopt:'#f0b0c0'});

/* ===== 친구에게 은화 보내기 ===== 선물과 같은 길로 보내서, 받지 못하면 그대로 돌아온다 */
const wonOf=k=>{const m=/^won:([1-9]\d{0,4})$/.exec(k||'');return m?+m[1]:0};
PT.pay='은화 보내기';let payN=5;XUI.pay=()=>{payN=clamp(payN,1,Math.max(1,G.won));payUI()};
function payUI(){if(panel?.t!=='pay')return;const B=$('pB'),r=el('div','row center'),i=el('input'),to=el('div','row center');if(!F)return B.replaceChildren(el('p','center','친구가 접속해 있을 때 보낼 수 있어요.'));
  for(const c of crew){const b=btn(fOf(c).name,()=>{setFocus(c);payUI()});b.setAttribute('aria-pressed',fOf(c).pid===F.pid);to.append(b)}
  for(const v of [1,5,10,30,50,100]){const b=btn(v+'닢',()=>{payN=v;payUI()},'',v>G.won);b.setAttribute('aria-pressed',payN===v);r.append(b)}i.type='number';i.min=1;i.max=Math.min(99999,G.won);i.value=payN;i.setAttribute('aria-label','보낼 은화');const go_=btn('',()=>pay(payN),'go'),ok=()=>{go_.textContent=`${F.name}에게 은화 ${payN||0}닢 보내기`;go_.disabled=!(payN>=1&&payN<=G.won)};i.oninput=()=>{payN=Math.floor(+i.value)||0;ok()};i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'&&!go_.disabled)pay(payN)};ok();
  const d=el('div','payb');d.append(el('p','sub','받는 사람'),to,el('p','sub',`보낼 은화 (가진 은화 ${G.won}닢)`),r,i,go_);B.replaceChildren(d)}
function pay(n){if(!F||!(n>=1)||n>G.won||n>99999)return;if(G.out.length>=4)return toast('잠깐, 건네는 중이에요');n=Math.floor(n);G.won-=n;G.out.push({id:uid(),k:`won:${n}`,to:F.pid});friendUp(1);log(`${F.name}에게 은화 ${n}닢을 보냈다.`);toast(`${F.name}에게 은화 ${n}닢을 보냈어요`);[12,16,19].forEach((q,i)=>bell(hz(q),i*.07,.07,.3));save();pushPresence(1);close_();renderUI()}
