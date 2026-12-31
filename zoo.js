/* ===== 반려동물: 마을 분양소에서 데려와 함께 다닌다 =====
   G.zoo = {o:{종류:{n:이름, l:쓰다듬은 횟수}}, c:지금 함께 다니는 종류, m:0 따라 걷기, 1 머리 위, 2 어깨 위}
   친구의 동물은 접속 정보에 실린 종류와 모드만 받아서, 따라오는 움직임은 화면마다 스스로 만든다 */
/* 종류: [이름, 사는 마을, 크기(0 작음, 1 중간, 2 큼, 3 아주 큼), 분양비, 소개, 우는 소리] */
const ZK={
  pbear:['북극곰',0,3,300,'눈 언덕이 움직이는 줄 알았는데 곰이었다. 나보다 훨씬 크지만 겁이 많다.','grow'],wolf:['늑대',0,2,240,'달을 보면 노래를 부른다. 의젓한 척하다가도 배를 만지면 눕는다.','howl'],shiba:['시바견',0,1,160,'고집이 세고 웃음이 많다. 꼬리가 늘 돌돌 말려 있다.','bark'],rabbit:['토끼',0,0,90,'폴짝폴짝 뛰어온다. 기분이 좋으면 귀를 쫑긋거린다.','squeak'],
  cat:['고양이',1,0,100,'부르면 못 들은 척하다가 어느새 옆에 와 있다.','meow'],bcat:['검은 고양이',1,0,100,'밤이 되면 파란 눈 두 개만 보인다. 만나면 행운이 온다고 등불마을 사람들은 믿는다.','meow'],mouse:['생쥐',1,0,60,'주머니에 쏙 들어가는 크기. 치즈보다 빵 부스러기를 좋아한다.','squeak'],pigeon:['비둘기',1,0,60,'고개를 까딱까딱하며 걷는다. 편지를 나르던 집안 출신이라고 한다.','coo'],hamster:['햄스터',1,0,70,'볼주머니에 해바라기씨가 몇 개 들었는지는 비밀이다.','squeak'],
  golden:['골든 리트리버',2,2,200,'누구를 만나도 꼬리부터 흔든다. 공이라면 바다에도 뛰어든다.','woof'],parrot:['앵무새',2,0,110,'파닥파닥 날아서 따라온다. 들은 말은 절대 잊지 않는다.','chirp'],iguana:['이구아나',2,0,100,'햇볕 드는 자리를 귀신같이 찾는다. 표정은 늘 느긋하다.','hiss'],kangaroo:['캥거루',2,2,220,'껑충껑충 뛰어온다. 주머니 속에 아기가 한 마리 더 있다.','grunt'],
  bbear:['흑곰',3,3,300,'나보다 훨씬 큰 숲의 터줏대감. 꿀 이야기만 나오면 얌전해진다.','grow'],squirrel:['다람쥐',3,0,80,'도토리를 묻어 둔 곳을 절반쯤 까먹는다. 그래서 숲이 자란다.','squeak'],fox:['여우',3,0,120,'살금살금 다가와 발등에 꼬리를 얹는다. 복슬복슬한 꼬리가 제 몸만 하다.','yip'],skunk:['스컹크',3,1,110,'꼬리를 세우면 조심. 친해지면 마음 놓고 자주 뀐다.','grunt'],
  pig:['아기 돼지',4,0,100,'킁킁거리며 꽃잎 냄새를 맡는다. 생각보다 깔끔하다.','oink'],guinea:['기니피그',4,0,80,'냉장고 여는 소리가 나면 꾸이꾸이 하고 운다.','squeak'],collie:['보더콜리',4,1,180,'아주 똑똑하다. 일행이 흩어지면 자꾸 한데 모으려고 한다.','bark'],chicken:['닭',4,1,80,'아침마다 누구보다 먼저 일어난다. 걸음걸이가 당당하다.','cluck']};
const ZGAP=[22,31,43,62],ZPER={rabbit:105,kangaroo:150,squirrel:85,mouse:70,hamster:75,guinea:85,parrot:85,bbear:150,pbear:155,golden:125,wolf:125,pigeon:105,iguana:120,fox:95},ZHOP={rabbit:8,kangaroo:15,squirrel:4};
const ZFLY=new Set(['parrot']); // 날아서 따라오는 새
const zoMine=()=>G.zoo?.c&&G.zoo.o?.[G.zoo.c]&&ZK[G.zoo.c]?G.zoo.c:'',zoSmall=k=>ZK[k]&&ZK[k][2]===0,zoBig=k=>ZK[k]?.[2]>1;
/* 올라탄 방식 m: 1 내 머리, 2 내 어깨(작은 동물), 3 내가 큰 동물 등에 탄다 */
const zoM=(k,m)=>m===3?zoBig(k)?3:0:zoSmall(k)?m:0;
let zoIdle=0,zoLast='',zoNo=0,zoHit=null,zoHitN=0;const ZO=new Map(),zoSeen=new Map();

/* ---------- 울음소리 ---------- */
function zoTone(type,f0,f1,d,at=0,v=.1,wob=0){if(!ac)return;const n=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain(),l=ac.createBiquadFilter();o.type=type;o.frequency.setValueAtTime(f0,n);o.frequency.exponentialRampToValueAtTime(f1,n+d);if(wob){const w=ac.createOscillator(),q=ac.createGain();w.frequency.value=wob;q.gain.value=f0*.12;w.connect(q);q.connect(o.frequency);w.start(n);w.stop(n+d)}l.type='lowpass';l.frequency.value=2600;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.015);g.gain.setValueAtTime(v*.8,n+d*.6);g.gain.linearRampToValueAtTime(0,n+d);o.connect(l);l.connect(g);g.connect(sfx);o.start(n);o.stop(n+d+.02)}
const ZSND={yip:()=>{zoTone('triangle',820,1250,.08,0,.12);zoTone('triangle',1150,620,.16,.1,.11)},bark:()=>{zoTone('sawtooth',620,280,.1);zoTone('sawtooth',660,300,.1,.17)},woof:()=>{zoTone('sawtooth',360,170,.14,0,.13);zoTone('sawtooth',380,170,.14,.22,.13)},howl:()=>{zoTone('triangle',330,560,.35,0,.13);zoTone('triangle',560,420,.6,.33,.12,5)},grow:()=>zoTone('sawtooth',120,82,.5,0,.16,22),meow:()=>{zoTone('triangle',620,900,.14,0,.14);zoTone('triangle',900,520,.26,.13,.13)},squeak:()=>{zoTone('sine',1500,2100,.07,0,.09);zoTone('sine',1600,2200,.07,.12,.09)},chirp:()=>{zoTone('square',1300,2000,.08,0,.05);zoTone('square',1800,1200,.12,.1,.05)},coo:()=>{zoTone('sine',380,460,.18,0,.14,18);zoTone('sine',460,350,.3,.22,.14,18)},cluck:()=>{zoTone('square',520,380,.06,0,.06);zoTone('square',540,390,.06,.13,.06);zoTone('square',560,900,.2,.26,.06)},oink:()=>{zoTone('sawtooth',210,320,.12,0,.12,40);zoTone('sawtooth',230,340,.12,.18,.12,40)},grunt:()=>{zoTone('triangle',240,170,.12,0,.14,30);zoTone('triangle',250,180,.12,.18,.14,30)},hiss:()=>zoTone('triangle',300,240,.25,0,.1,28)};

/* ---------- 따라다니기 ---------- 주인이 지나간 길을 그대로 밟아서 물건에 끼지 않는다 */
function zoBusyF(){const p=live();return!!(p.lie||fPit()||snwF()?.n>1||p.nl||rdSlot(p)||trOf(F.pid,p.tr)||rideF()||tubeOf(p)||p.fl||riderOf(p))}
const zoBusyMe=()=>!!(P.lie||P.pit||snwIn()||P.nol||P.tr||P.mg||P.rid||P.yank||P.sit?.tub||fallen()||P.carry);
/* 앉혀 둔 자리 G.zoo.s = [칸, 구간, 방, x, y, 방향]. 주인이 어디로 가든 그대로 앉아 있고, 마을에 앉혔으면 열차가 떠날 때 곁으로 돌아온다 */
const zoSat=()=>zoMine()&&Array.isArray(G.zoo.s)?G.zoo.s:null,zoSatOk=q=>q[2]===code&&(q[0]!=='st'||q[1]===G.trn.v&&!line().moving);
function zoSit(on_){const k=zoMine(),q=k&&G.zoo.o[k],Z=ZO.get(G.pid);if(!q)return;
  if(on_){if(!Z)return;if(G.room==='sea'||Z.ride||Z.bath||Z.fx)return toast(Z.ride?'먼저 내려 준 다음에 앉힐 수 있어요':Z.fx?`${josa(q.n,'이','가')} 아직 놀고 있어요`:'여기서는 앉힐 수 없어요');const a=Z.sd&&!solid(Z.sd[0],Z.sd[1])?Z.sd:[Z.x,Z.y];G.zoo.s=[G.room,G.trn.v,code,Math.round(a[0]),Math.round(a[1]),Z.f<0?-1:1];log(`${josa(q.n,'이','가')} 얌전히 앉았다. 부를 때까지 여기서 기다린다.`);toast('앉았어요. 동물을 눌러 ‘따라와’를 고르면 다시 따라와요')}
  else{G.zoo.s=null;zoIdle=Date.now();log(`${josa(q.n,'이','가')} 벌떡 일어나 곁으로 왔다.`)}
  ZSND[ZK[k][5]]();save();pushPresence(1);renderUI();zoCard(1)}
/* 서 있는 주인 뒤에 가려지면 옆으로 비켜선다. 벽과 다른 사람, 다른 동물을 피해 고른다 */
function zoAside(o,Z){const B=zooArt(o.k,'sit').box,hw=(B.r-B.l)/2+(o.k==='capy'?6:0),need=hw+15,W_=roomW(G.room);if(Math.abs(Z.x-o.x)>=hw+9||Z.y>o.y+2||Z.y<o.y-60)return null;
  const who=[...(o.pid===G.pid?[]:[P]),...crew.filter(c=>fOf(c).pid!==o.pid&&fOf(c).room===G.room).map(posOf),...ghosts().filter(q=>q.room===G.room),...[...ZO.values()].filter(q=>q!==Z&&q.room===G.room&&!q.ride)].filter(Boolean),L=[];
  for(const d of [1,-1])for(const y of [o.y+1.5,o.y+9]){const x=o.x+d*need;if(x<hw+6||x>W_-hw-6||solid(x,y)||solid(o.x+d*need*.5,y))continue;L.push([x,y,Math.abs(x-Z.x)+(y-o.y)*2+who.reduce((v,q)=>v+(Math.abs(q.x-x)<hw+13&&Math.abs(q.y-y)<20?200:0),0)])}
  return L.sort((a,b)=>a[2]-b[2])[0]||null}
function zoOwn(){const L=[],k=zoMine();let my=zoSat();if(my&&!zoSatOk(my)){G.zoo.s=my=null;log(`${josa(G.zoo.o[k].n,'이','가')} 자리에서 일어나 곁으로 뛰어왔다.`);save();zoCard(1)}
  if(k&&!G.tut&&(!my||my[0]===G.room))L.push({s:my&&[my[3],my[4],my[5]],pid:G.pid,tp:tpMe(),k,n:G.zoo.o[k].n,m:zoM(k,G.zoo.m|0),fish:!!P.fish,g:G.zoo.o[k].w|0,x:P.x,y:P.y,f:P.face,look:G.look,art:G.art,walk:P.walk,bath:!!P.sit?.bath,sit:!!P.sit,busy:zoBusyMe(),dance:myEmo?.k==='dance'&&Date.now()-myEmo.at<3200,who:G.name});
  eachF(()=>{const q=F.p.zo;if(!Array.isArray(q)||!ZK[q[0]])return;const z=Array.isArray(q[4])?q[4]:null;if(z?z[0]!==G.room||G.room==='st'&&line().moving:F.room!==G.room||!Fpos)return;const at=Fpos||{x:F.x,y:F.y},far=Math.hypot(at.x-F.x,at.y-F.y);L.push({s:z&&[num(z[1],0,2e3),num(z[2],0,2e3),z[3]<0?-1:1],pid:F.pid,tp:tpF(),k:q[0],n:str(q[1],12)||ZK[q[0]][0],m:zoM(q[0],num(q[2],0,3)|0),fish:!!F.p.fi,g:num(q[3],0,3)|0,x:at.x,y:at.y,f:F.f,look:F.look,art:frArt,walk:F.p.w&&far>.6||far>4,bath:F.p.st===2,sit:!!F.p.st,busy:zoBusyF(),dance:fEmo?.k==='dance'&&Date.now()-fEmo.at<3200,who:F.name})});return L}
/* 온천에서 옆자리: 다른 사람과 겹치지 않는 쪽, 탕 밖으로 나가지 않게 */
function zoBath(o,Z){const B=zooArt(o.k,'sit').box,hw=(B.r-B.l)/2+(o.k==='capy'?4:0),gap=15+hw,at=s=>clamp(o.x+s*gap,146+hw,414-hw),others=[...crew.filter(c=>fOf(c).p.st===2&&fOf(c).pid!==o.pid).map(posOf),...(o.pid===G.pid||!P.sit?.bath?[]:[P]),...ghosts().filter(q=>q.room==='onsen'&&q.st==='bath'),...[...ZO.values()].filter(q=>q!==Z&&q.bath&&q.room===G.room)].filter(Boolean),bad=x=>(Math.abs(x-o.x)<gap-4?60:0)+others.reduce((s,q)=>s+(Math.abs(q.x-x)<hw+16&&Math.abs(q.y-o.y)<18?20:0),0);
  const a=at(1),b=at(-1),ka=bad(a)-(Z.bs===1?6:0),kb=bad(b)-(Z.bs===-1?6:0);Z.bs=ka<=kb?1:-1;return[Z.bs===1?a:b,clamp(o.y+(ZK[o.k][2]>1?-5:-1),ZK[o.k][2]>2?172:163,196)]}
STEPS.push(dt=>{const s=Math.min(.05,dt/1000),n=Date.now(),L=zoOwn(),ids=new Set(L.map(o=>o.pid));for(const id of ZO.keys())if(!ids.has(id))ZO.delete(id);
  for(const o of L){let Z=ZO.get(o.pid);const gap=(ZGAP[ZK[o.k][2]]+(o.k==='capy'?5:o.k==='gull'?6:0));if(!Z||Z.k!==o.k||Z.room!==G.room){ZO.set(o.pid,Z={...(Z?.k===o.k?{pet:Z.pet}:{}),k:o.k,room:G.room,x:o.x,y:o.y,f:o.f,tr:[],mv:0,at:n,m:o.m,j:0});const x=o.x-o.f*gap;if(o.s){[Z.x,Z.y]=o.s}else if(!o.bath&&!solid(x,o.y))Z.x=x}
    Z.o=o;
    if(o.s){const [x,y,f]=o.s,d=Math.hypot(x-Z.x,y-Z.y);if(Z.ride||Z.bath||d>120){Z.x=x;Z.y=y}Object.assign(Z,{ride:0,bath:0,fx:null,tr:[],hz:0,sd:null});if(!Z.sat){Z.sat=1;Z.at=n}
      if(Math.hypot(x-Z.x,y-Z.y)>1){const v=Math.min(d,90*s);Z.x+=(x-Z.x)/d*v;Z.y+=(y-Z.y)/d*v;if(!Z.mv)Z.t0=performance.now();Z.mv=1;Z.f=x>Z.x?1:-1}else{if(Z.mv)Z.at=n;Z.x=x;Z.y=y;Z.mv=0;Z.f=f}continue}
    Z.sat=0;if(Z.fx&&(o.busy||o.bath||G.room==='sea'))Z.fx=null;const ride=o.m&&!o.busy&&!Z.fx&&G.room!=='sea'&&!(o.m===3&&(o.sit||o.fish))?o.m:0;if(ride!==(Z.ride||0)){Z.jx=Z.x;Z.jy=Z.y-(Z.ride?30:0);Z.j=n;Z.ride=ride;Z.tr=[];if(!ride){const X=o.x-o.f*(zoBig(o.k)?gap*.7:4);Z.x=solid(X,o.y)?o.x:X;Z.y=o.y;if(o.bath)[Z.x,Z.y]=zoBath(o,Z)}}
    if(ride){Z.x=o.x;Z.y=o.y;Z.f=o.f;Z.mv=0;Z.at=n;Z.bath=0;continue}
    if(G.room==='sea'){Z.x+=(o.x-o.f*(24+gap*.5)-Z.x)*(1-Math.exp(-dt/420));Z.y+=(o.y-6-Z.y)*(1-Math.exp(-dt/420));Z.f=o.f;Z.mv=o.walk?1:0;Z.bath=0;continue}
    if(o.bath){const [x,y]=zoBath(o,Z);if(!Z.bath){Z.bath=1;Z.x=x;Z.y=y;Z.tr=[];puff(x,y-4,'#e6fbf5',10)}const d=Math.hypot(x-Z.x,y-Z.y),v=Math.min(d,Math.max(30,d*2.4)*s);if(d>.6){Z.x+=(x-Z.x)/d*v;Z.y+=(y-Z.y)/d*v}Z.mv=0;Z.f=Z.x>o.x?-1:1;continue}
    if(Z.bath){Z.bath=0;Z.x=o.x;Z.y=o.y;Z.tr=[];puff(o.x,o.y-8,'#d2f3ec',8)}
    if(Z.fx){toyStep(Z,o,s,n);continue}
    if(o.busy){Z.tr=[];if(Z.mv)Z.at=n;Z.mv=0;if(Math.hypot(o.x-Z.x,o.y-Z.y)>240){Z.x=o.x-o.f*gap;Z.y=o.y}continue}
    if(Math.hypot(o.x-Z.x,o.y-Z.y)>190||!Z.tr.length&&Math.hypot(o.x-Z.x,o.y-Z.y)>gap+34&&o.sit===false&&!o.walk){Z.x=o.x;Z.y=o.y;Z.tr=[]}
    if(Z.sd&&(o.walk||Math.hypot(o.x-Z.sd[3],o.y-Z.sd[4])>6)){Z.sd=null;Z.tr=[]}
    if(!Z.sd&&!o.walk&&!Z.mv&&n-Z.at>250&&n>(Z.sn||0)){const a=zoAside(o,Z);Z.sn=n+900;if(a)Z.sd=[a[0],a[1],0,o.x,o.y]}
    if(Z.sd){const [x,y]=Z.sd,d=Math.hypot(x-Z.x,y-Z.y),v=Math.min(d,64*s);Z.tr=[];if(d>.6){Z.x+=(x-Z.x)/d*v;Z.y+=(y-Z.y)/d*v;if(!Z.mv)Z.t0=performance.now();Z.mv=1;Z.at=n;if(Math.abs(x-Z.x)>1)Z.f=x>Z.x?1:-1}else if(Z.mv){Z.mv=0;Z.at=n;Z.f=o.x>Z.x?1:-1}continue}
    const T=Z.tr,l=T.at(-1)||[Z.x,Z.y];if(Math.hypot(o.x-l[0],o.y-l[1])>3)T.push([o.x,o.y]);
    let len=0,px_=Z.x,py_=Z.y;for(const [a,b] of T){len+=Math.hypot(a-px_,b-py_);px_=a;py_=b}
    // 되돌아 걸어서 길이 겹치면 지름길로
    if(len>gap*2.2&&Math.hypot(o.x-Z.x,o.y-Z.y)<gap*.8){Z.tr=[];len=0}
    let go_=len-gap;const lag=go_>(Z.mv?1:7);if(lag){let v=Math.min(go_,clamp(go_*5,34,o.walk?210:120)*s);const x0=Z.x;while(v>0&&Z.tr.length){const [a,b]=Z.tr[0],d=Math.hypot(a-Z.x,b-Z.y);if(d<=v){Z.x=a;Z.y=b;v-=d;Z.tr.shift()}else{Z.x+=(a-Z.x)/d*v;Z.y+=(b-Z.y)/d*v;v=0}}if(Math.abs(Z.x-x0)>.08)Z.f=Z.x>x0?1:-1;if(!Z.mv)Z.t0=performance.now();Z.mv=1;Z.at=n}
    else if(Z.mv){Z.mv=0;Z.at=n;if(Math.abs(o.x-Z.x)>4)Z.f=o.x>Z.x?1:-1}}
  // 내가 오래 멈춰 있으면 작은 동물은 알아서 올라탄다
  const k=zoMine(),key=[P.x|0,P.y|0,G.room,P.sit?.bath?1:0].join();if(key!==zoLast||zoBusyMe()||P.hold?.k==='rod'||P.fish){zoLast=key;zoIdle=n}
  if(k&&zoSmall(k)&&!G.zoo.m&&!zoSat()&&!P.sit?.bath&&G.room!=='sea'&&!G.tut&&n-zoIdle>12e3&&n>zoNo)zoMode(ZFLY.has(k)?2:1,1)});
function zoMode(m,auto){const k=zoMine();if(!k)return;const q=G.zoo.o[k];if(m&&!zoM(k,m))return;if(m&&(zoBusyMe()||m===3&&(P.sit||P.fish||G.room==='sea')))return toast('지금은 올라탈 수 없어요');if(!m)zoNo=Date.now()+45e3;zoIdle=Date.now();G.zoo.m=m;G.zoo.s=null;ZSND[ZK[k][5]]();log(zoBig(k)?m?`${q.n}의 등에 폴짝 올라탔다. 걷는 것보다 훨씬 빠르다.`:`${q.n}의 등에서 내려왔다.`:m?`${josa(q.n,'이','가')} ${auto?'심심했는지 ':''}${m===1?'머리':'어깨'} 위로 폴짝 올라탔다.`:`${josa(q.n,'을','를')} 바닥에 내려 주었다.`);save();pushPresence(1);renderUI();zoCard(1)}

/* ---------- 그리기 ---------- */
const zoTops=new WeakMap();function zoTop(o){const l=normLook(o.look),sp=sprite(o.bath?{...l,o:TOWEL,t:HATS[l.t]?.n==='양머리 수건'?l.t:TOWELHAT,n:0,r:0,x:0,y:0}:l,o.bath?dressed(o.art):o.art);if(!sp)return 12;const im=sp.f[0];let v=zoTops.get(im);if(v===undefined){const d=im.getContext('2d').getImageData(0,0,50,50).data;v=12;for(let y=0;y<30;y++){let c=0;for(let x=20;x<30;x++)if(d[(y*50+x)*4+3])c++;if(c>5){v=y;break}}zoTops.set(im,v)}return v}
const zoEye=(Z,n,t)=>n-(Z.pet||0)<2200?2:(t+Z.k.length*700)%3600<130||!Z.mv&&n-Z.at>26e3?1:0;
let zoG=0; // 지금 그리는 동물이 걸친 것(1 산타모자, 2 목도리)
const zoImg=(g,k,p,f,e,x,y,s)=>{const im=zooArt(k,p,f,e,zoG);g.save();g.translate(Math.round(x),Math.round(y));if(s<0)g.scale(-1,1);g.drawImage(im,-ZX,-ZY);g.restore();return im};
const zoTowel=(g,k,x,y,s)=>{const c=zooArt(k,'sit'),h=c.hd||=(()=>{const d=c.getContext('2d').getImageData(0,0,ZW,ZH).data,[a]=ZHD[k];for(let y=0;y<ZH;y++)if(d[(y*ZW+ZX+a)*4+3])return[a,y-ZY];return[a,-10]})(),w=ZK[k][2]>2?13:ZK[k][2]?9:7,X=Math.round(x+s*(h[0]+.5)-w/2),Y=Math.round(y+h[1]);px(g,X-1,Y-2,w+2,4,'#8fa0b8');px(g,X,Y-3,w,1,'#8fa0b8');px(g,X,Y-2,w,3,'#ffffff');px(g,X,Y,w,1,'#dbe4f0');px(g,X+w-3,Y-2,1,3,'#ff9db0')};
/* 앉은 모습에서 머리 가운데의 가로 자리 */
const ZHD={bcat:[5],fox:[5],shiba:[6],golden:[6],collie:[6],wolf:[8],cat:[5],pig:[5],skunk:[5],bbear:[12],pbear:[13],rabbit:[6],mouse:[4],hamster:[1],guinea:[7],squirrel:[2],kangaroo:[8],iguana:[12],pigeon:[8],chicken:[8],parrot:[4]};
/* 어깨 자리: 얼굴을 가리지 않게 앞발만 어깨에 걸친다 */
const zoSh=k=>k==='gull'?28:clamp(zooArt(k,'sit').box.r+10,16,25); // 갈매기는 부리가 길어서 얼굴을 가리지 않게 조금 더 물러난다
/* 머리 위에 동물이 있으면 말풍선을 그만큼 올린다 */
const zoLift=pid=>{const Z=ZO.get(pid);return Z?.ride===3?ZMT[Z.k][1]:Z?.ride===1?-zooArt(Z.k,'sit').box.t-6+(Z.o?.g&1?7:0):0};
/* 등에 타기: [빠르기, 등 높이, 동물을 앞으로 미는 칸]. 사람을 먼저 그리고 동물을 덮어 그려서 다리가 등 뒤로 넘어간 것처럼 보인다 */
const ZMT={pbear:[1.35,37,5],bbear:[1.35,36,5],wolf:[1.7,25,4],golden:[1.5,19,4],kangaroo:[1.7,18,9]};
const zoStp=(k,u)=>ZS[k]||k==='capy'?Math.floor(u*2)/2%4:Math.floor(u)%4,zoFr=(k,t)=>zoStp(k,t/(ZPER[k]||110)),zoLeap=(k,t)=>ZHOP[k]?Math.max(0,Math.sin((t/ZPER[k]%4-.5)/3*Math.PI))*ZHOP[k]:0;
/* 탄 사람이 떠 있는 높이. 폴짝 올라타고 걸음에 맞춰 들썩인다 */
function zoUp(pid,t){const Z=ZO.get(pid);if(Z?.ride!==3||Z.room!==G.room)return 0;const q=clamp((Date.now()-(Z.j||0))/260,0,1),u=ZMT[Z.k][1];return Math.max(1,Math.round(u*q+Math.sin(q*Math.PI)*8+(Z.o?.walk?zoLeap(Z.k,t)-(zoFr(Z.k,t)|0)%2:0)))}
/* 머리나 어깨에 탄 동물은 주인이 흔들리는 만큼 함께 흔들린다: 흔들의자, 술에 취해 비틀거릴 때 */
const zoRock=(o,t)=>{const r=o.sit&&!o.bath&&rkOff(o.x,o.y)||[0,0],l=o.bath?0:tpLean(o.tp,t+o.x*(o.sit?7:0));return[r[0]+l*.85,r[1]]};
function zoDraw(g,Z,t){zoG=Z.o.g|0;try{zoDraw0(g,Z,t)}finally{zoG=0}}
function zoDraw0(g,Z,t){const o=Z.o,k=Z.k,n=Date.now(),q=clamp((n-(Z.j||0))/460,0,1),e=zoEye(Z,n,t),hop=n-(Z.pet||0)<700?Math.abs(Math.sin((n-Z.pet)/115))*2.4:0;
  if(Z.ride===3){const [,u,dx]=ZMT[k],w=o.walk;return void zoImg(g,ZS[k+'R']||ZF[k+'R']?k+'R':k,w?'walk':'stand',w?zoFr(k,t):Math.floor(t/560)%4,e,o.x+o.f*dx,o.y-hop-(w?zoLeap(k,t):0),o.f)}
  if(Z.ride){const step=o.sit?0:o.dance?-Math.abs(Math.round(Math.sin(t/160)*4)):o.walk?-(Math.floor(t/130)%2):0,yy=o.bath?Math.round(o.y+Math.sin(t/700+o.x))+7:o.y+step,f=o.dance?Math.floor(t/420)%2?1:-1:o.f;let x=o.x+(o.bath?wadeX(o,t):0),y=yy-49+zoTop(o)+4;const rk_=zoRock(o,t);x+=rk_[0];y+=rk_[1];if(Z.ride===2){x-=f*zoSh(k);y=yy-9+rk_[1]}if(q<1){x=Z.jx+(x-Z.jx)*q;y=Z.jy+(y-Z.jy)*q-Math.sin(q*Math.PI)*16}
    return void zoImg(g,k,q<1?'walk':'sit',q<1?1:Math.floor(t/560)%4,e,x,y-hop,f)}
  let x=Z.x,y=Z.y;const B=zooArt(k,'sit').box;
  if(G.room==='sea'){const S=zooArt(k,'stand').box,w=(S.r-S.l)/2,h=-S.t/2,r=Math.round(Math.hypot(w,h)*.86+4+(zoG&1?4:0)),cy=y-14+Math.sin(t/520+x*.02)*3,cx=x;g.save();g.beginPath();g.arc(cx,cy,r,0,TAU);g.fillStyle='rgba(210,240,255,.22)';g.fill();g.clip();zoImg(g,k,Z.mv?'walk':'stand',Math.floor(t/150)%4,e,cx-Z.f*(S.r+S.l)/2,cy+h,Z.f);g.restore();g.strokeStyle='rgba(235,250,255,.85)';g.lineWidth=1;g.beginPath();g.arc(cx,cy,r,0,TAU);g.stroke();px(g,cx-r*.6,cy-r*.6,3,2,'rgba(255,255,255,.95)');px(g,cx-r*.7,cy-r*.42,2,3,'rgba(255,255,255,.8)');return}
  if(Z.bath){const yy=Math.round(y+Math.sin(t/760+x)),h=-B.t,D=Math.round(h*(ZK[k][2]>2?.34:.38)),f=Z.f,cx=x-f*(B.r+B.l)/2,wb=Math.max(0,BATHB-yy),fr=Math.floor(t/620)%4,hw=(B.r-B.l)/2;
    const cut=(top,H,a)=>{if(H<=0)return;g.save();g.beginPath();g.rect(x-hw-4,top,hw*2+8,H);g.clip();g.globalAlpha=a;zoImg(g,k,'sit',fr,e,cx,yy+D-hop,f);g.restore()};
    cut(yy,Math.min(wb,D+2),.32);px(g,x-hw+1,yy+1,hw*2-2,clamp(Math.min(wb-1,D),0,40),bathTint());cut(yy-90,90,1);if(!(zoG&1))zoTowel(g,k,cx,yy+D-hop,f);
    const w=Math.sin(t/420+x)*2;px(g,x-hw-1,yy,hw*2+2,1,'#f2fffb');px(g,x-hw-6-w,yy+3,7,1,'#d2f3ec');px(g,x+hw-1+w,yy+3,7,1,'#d2f3ec');return}
  if(q<1&&Z.j){x=Z.jx+(x-Z.jx)*q;y=Z.jy+(y-Z.jy)*q-Math.sin(q*Math.PI)*14}
  const idle=n-Z.at,per=ZPER[k]||110,u=(t-(Z.t0||0))/per,f=Z.mv?zoStp(k,u):Math.floor(t/(k==='rabbit'?420:560))%4;let z=Z.hz||0;if(Z.mv&&ZHOP[k])z=Math.max(0,Math.sin((u%4-.5)/3*Math.PI))*ZHOP[k];if(ZFLY.has(k)&&(Z.mv||idle<300))z=22+Math.sin(t/180)*2;
  Z.lz=z+hop;const pose=Z.mv||z?'walk':Z.sat||idle>3800?'sit':'stand';g.fillStyle='rgba(5,8,20,.28)';g.beginPath();g.ellipse(Math.round(x),Math.round(y),Math.max(5,(B.r-B.l)*.36-z*.2),ZK[k][2]>2?5:3,0,0,TAU);g.fill();zoImg(g,k,pose,f,e,x,y-z-hop,Z.f);
  if(!Z.mv&&idle>27e3)for(let i=0;i<2;i++){const v=(t/2200+i*.5)%1,X=Math.round(x+Z.f*(B.r*.5)+v*7),Y=Math.round(y+B.t-3-v*12);g.globalAlpha=1-v;px(g,X,Y,4,1,'#ffffff');px(g,X+2,Y+1,1,1,'#ffffff');px(g,X+1,Y+2,1,1,'#ffffff');px(g,X,Y+3,4,1,'#ffffff');g.globalAlpha=1}}
{const base=waterFloor;waterFloor=function(list,g){base(list,g);const t=performance.now();for(const Z of ZO.values()){if(Z.room!==G.room||!Z.o||igHid(Z.ride?Z.o:Z))continue;const o=Z.o,b=Z.ride?(o.sit&&!o.bath?phAt(o.x,o.y)?o.y+(Z.ride===2?-.3:.3):o.y+22.2:o.y+.3):Z.y-.2;list.push({b,f:()=>zoDraw(g,Z,t)})}}}

/* ---------- 장난감 ---------- 공은 누구나 있고 나머지는 마을 분양소마다 하나씩 판다. 던진 자리만 친구에게 보내고 움직임은 화면마다 만든다
   [이름, 파는 마을, 값, 소개, 고르는 말, 짧은 이름, 날아가는 거리, 날아가는 시간]. 거리가 0이면 곁에서 노는 장난감 */
const TOYS={ball:['공',-1,0,'','공을 던진다','공',95,950],disc:['눈꽃 원반',0,30,'멀리 날아가는 원반. 땅에 닿기 전에 뛰어올라 문다.','원반을 날린다','원반',135,1300],feather:['깃털 낚싯대',1,30,'방울 달린 깃털이 달랑달랑. 앞발로 잡으려고 폴짝폴짝 뛴다. 들고 걷거나 깃털을 누른 채 움직이면 쫓아와서 덮친다.','깃털 낚싯대를 흔든다','깃털',0,5200],beach:['비치볼',2,30,'크고 가벼워서 통통 여러 번 튄다.','비치볼을 던진다','비치볼',90,1500],star:['별빛 막대',3,30,'어두운 곳에서도 반짝여서 잘 찾아온다.','별빛 막대를 던진다','막대',115,950],bubble:['꽃잎 비눗방울',4,25,'꽃잎이 든 비눗방울이 퐁퐁. 뛰어올라 하나씩 터뜨린다.','비눗방울을 분다','비눗방울',0,5200]};
const toyMine=()=>Object.keys(TOYS).filter(k=>k==='ball'||G.zoo?.t?.[k]),toySeen=new Map();let toyQ=null;
function toyPlay(k){if(zoSat()&&(P.sit?.bath||G.room==='sea'||zoBusyMe()||!playable()&&!P.sit))return;if(zoSat()&&!ZO.get(G.pid))return toast('먼저 불러 주세요');const Z=ZO.get(G.pid),D=TOYS[k][6];if(!Z||!playable()&&!P.sit)return;if(P.sit?.bath||G.room==='sea'||zoBusyMe())return toast('여기서는 던질 수 없어요');if(Z.fx)return toast(`${josa(Z.o.n,'이','가')} 아직 놀고 있어요`);if(zoSat()&&Math.hypot(Z.x-P.x,Z.y-P.y)>190)return toast('먼저 불러 주세요');
  const far=f=>{let d=12;while(d<D&&!solid(P.x+f*(d+4),P.y)&&P.x+f*(d+4)>24&&P.x+f*(d+4)<roomW(G.room)-24)d+=4;return d};let f=P.face,x=P.x+f*24;if(D){let d=far(f);if(d<44&&far(-f)>d){f=-f;d=far(f)}if(d<28)return toast('던지기에는 자리가 좁아요');x=P.x+f*d;P.face=f}
  G.zoo.s=null;toyQ=[Math.max((toyQ?.[0]||0)+1,Date.now()),k,Math.round(P.x),Math.round(P.y),Math.round(x),Math.round(P.y+1)];toyGo(G.pid,toyQ);bell(hz(k==='bubble'?19:9),0,.05,.2);if(k==='feather'&&!toyPlay.f){toyPlay.f=1;toast('걸어 다니거나 깃털을 누른 채 움직이면 쫓아와요')}pushPresence(1);renderUI()}
function toyGo(pid,[,k,x0,y0,x1,y1]){const Z=ZO.get(pid);if(!Z||Z.bath)return;Z.fx={k,x0,y0,x1,y1,at:Date.now(),got:0};Z.at=Date.now()}
function toyStep(Z,o,s,n){const q=Z.fx,[,,,,,,D,T]=TOYS[q.k],u=(n-q.at)/T,run=(x,y,v)=>{const d=Math.hypot(x-Z.x,y-Z.y),m=Math.min(d,v*s);if(d>1){Z.x+=(x-Z.x)/d*m;Z.y+=(y-Z.y)/d*m;if(Math.abs(x-Z.x)>1.5)Z.f=x>Z.x?1:-1;if(!Z.mv)Z.t0=performance.now();Z.mv=1}else Z.mv=0;Z.at=n;return d};Z.tr=[];Z.hz=0;
  const end=()=>{Z.fx=null;Z.hz=0;Z.mv=0;Z.at=n;Z.pet=n;const r=zoRect(Z);for(let i=0;i<4;i++)parts.push({x:r.x+r.w*(.2+Math.random()*.6),y:r.y+4,vx:(Math.random()-.5)*24,vy:-28,g:16,l:1,c:i%2?'#ff8aa4':'#ffb4c4',h:1});ZSND[ZK[Z.k][5]]();if(o.pid===G.pid){const a=G.zoo.o[Z.k];if(a){a.l=(a.l||0)+1;feel(0,3);log(D?`${josa(a.n,'이','가')} ${josa(TOYS[q.k][0],'을','를')} 물어 왔다! 또 던져 달라는 눈빛이다.`:`${josa(a.n,'과','와')} ${TOYS[q.k][0]} 놀이를 신나게 했다.`)}save();zoCard(1);}};
  if(n-q.at>12e3||n<q.at-1e3)return end();
  if(q.k==='feather')return ftChase(Z,q,o,s,n,run)||end();
  if(!D){if(u>=1)return end();const side=Math.sign(q.x1-q.x0)||1,x=q.x1+side*((ZGAP[ZK[Z.k][2]]+(Z.k==='capy'?5:0))*.45),d=run(x,q.y1,150);if(d<4){Z.f=-side;Z.mv=0;const j=(n-q.at)%1050;Z.hz=j<420?Math.sin(j/420*Math.PI)*(ZK[Z.k][2]>2?7:13):0;if(Z.hz>2)Z.mv=1}return}
  const reach=Math.max(8,zooArt(Z.k,'stand').box.r*.8);
  if(!q.got){if(n-q.at<220)return;const s_=q.x1>=Z.x?1:-1,d=run(q.x1-s_*reach,q.y1,ZK[Z.k][2]>2?165:195);if(q.k==='disc'&&u>.72&&u<1&&d<30)Z.hz=Math.sin((u-.72)/.28*Math.PI)*14;if(u>=1&&d<4){q.got=n;Z.f=s_;clack(.12)}return}
  if(n-q.got<180)return;const sd=Z.x>o.x?1:-1,d=run(o.x+sd*(ZGAP[ZK[Z.k][2]]+(Z.k==='capy'?5:0))*.8,o.y+1,ZK[Z.k][2]>2?140:165);if(d<4)end()}
function toyArt(g,x,y,k,t){const O=(rx,ry,c,a=0,b=0)=>{for(let j=-ry;j<=ry;j++){const w=Math.round(rx*Math.sqrt(1-(j/(ry+.4))**2));px(g,Math.round(x+a)-w,Math.round(y+b)+j,w*2+1,1,c)}};x=Math.round(x);y=Math.round(y);
  if(k==='ball'){O(5,5,'#8a2434');O(4,4,'#ef5a5e');const s=Math.floor(t/90)%4;px(g,x-4+s,y-1,9-s*2,2,'#fff4e4');px(g,x-2,y-3,2,2,'#ffc0b8')}
  else if(k==='disc'){O(8,3,'#3a6a9c');O(7,2,'#8fd0f4');O(4,1,'#e4f6ff');px(g,x-1,y-1,3,1,'#ffffff')}
  else if(k==='beach'){O(7,7,'#5a6a94');O(6,6,'#ffffff');const s=t/160;for(const [i,c] of [[0,'#f0605a'],[1,'#ffd050'],[2,'#5aa8e8']]){const a=s+i*TAU/3;for(let r=1;r<6;r++)px(g,x+Math.cos(a)*r-1,y+Math.sin(a)*r-1,2+(r>3),2+(r>3),c)}px(g,x-1,y-1,3,3,'#fff4d0')}
  else if(k==='star'){const a=t/110,c=Math.cos(a),d=Math.sin(a);for(let r=-6;r<=4;r++)px(g,x+c*r-1,y+d*r-1,2,2,r%3?'#b48cf0':'#e8d8ff');const X=x+c*7,Y=y+d*7;px(g,X-3,Y-1,7,2,'#ffe58a');px(g,X-1,Y-3,3,7,'#ffe58a');px(g,X-1,Y-1,3,3,'#ffffff')}
  else if(k==='feather'){for(let j=0;j<11;j++){const w=Math.round(Math.sin((j+1)/12*Math.PI)*3);px(g,x-w+(j>>2),y-5+j,w*2+1,1,j<3?'#ff9ac0':j<7?'#ffd070':'#7ad0c0')}px(g,x+1,y-4,1,11,'#fff6e8');px(g,x-1,y+6,4,3,'#ecc040');px(g,x,y+8,1,1,'#7a5410')}
  else{for(const [a,b,r] of [[-4,2,4],[4,-3,5],[4,6,2]]){O(r,r,'rgba(170,215,250,.55)',a,b);O(r-1,r-1,'rgba(240,250,255,.6)',a,b);px(g,x+a-1,y+b-1,2,2,'#ff9ac0');px(g,x+a-r+1,y+b-r+2,1,2,'#ffffff')}}}
function toyDraw(g,Z,t){const q=Z.fx,o=Z.o,n=Date.now(),[,,,,,,D,T]=TOYS[q.k],u=clamp((n-q.at)/T,0,1),L=(a,b)=>a+(b-a)*u;
  if(q.k==='feather'){const d=q.s;if(!d)return;const [tx,ty,f]=ftTip(o,d),hx=o.x+f*9,hy=o.y-11,X=d.x,Y=d.y;for(let i=0;i<=14;i++)px(g,hx+(tx-hx)*i/14,hy+(ty-hy)*i/14,2,2,i%4?'#a8744a':'#ecc568');const sag=clamp(14-Math.hypot(X-tx,Y-ty)*.12,2,12);for(let i=0;i<=16;i++)px(g,tx+(X-tx)*i/16,ty+(Y-6-ty)*i/16+Math.sin(i/16*Math.PI)*sag,1,1,'#ffffff');if(q.ft&&q.hy)px(g,X-3,q.hy,6,2,'rgba(20,20,40,.18)');return toyArt(g,X,Y,'feather',t)}
  if(q.k==='bubble'){for(let i=0;i<9;i++){const v=(n-q.at)/2100-i*.17;if(v<0||v>1)continue;const X=q.x0+(q.x1-q.x0)*(.5+v*1.7)+Math.sin(v*7+i)*5,Y=q.y0-17-v*30+(i%3)*5,r=2+i%3;if(v>.93){for(let a=0;a<6;a++)px(g,X+Math.cos(a)*6,Y+Math.sin(a)*6,1,1,'#ffffff');continue}for(let j=-r;j<=r;j++){const w=Math.round(Math.sqrt(r*r+.6-j*j));px(g,X-w,Y+j,w*2+1,1,'rgba(200,232,255,.5)');px(g,X-w,Y+j,1,1,'#ffffff');px(g,X+w,Y+j,1,1,'#c8a8f0')}px(g,X,Y,2,1,'#ff8ab4')}return}
  let x,y;if(q.got){const B=zooArt(Z.k,'stand').box;x=Z.x+Z.f*B.r*.86;y=Z.y+B.t*(ZK[Z.k][2]>2?.5:.42)-(ZFLY.has(Z.k)?22:0)}else{x=L(q.x0,q.x1);const by=L(q.y0,q.y1),B=(a,b,h)=>u>=a&&u<b?Math.sin((u-a)/(b-a)*Math.PI)*h:0,z=q.k==='disc'?20+Math.sin(u*Math.PI)*9-(u>.85?(u-.85)*90:0):q.k==='beach'?(u<.4?14*(1-u/.4)+B(0,.4,26):B(.4,.7,22)+B(.7,.9,12)+B(.9,1,5)):(u<.55?14*(1-u/.55)+B(0,.55,24):B(.55,.82,12)+B(.82,1,4));px(g,x-4,by,8,2,'rgba(20,20,40,.25)');y=by-z-(q.k==='beach'?6:4)}
  if(q.k==='star')glow(g,x,y,20,'#d8b8ff',.35);toyArt(g,x,y,q.k,u<1||q.got&&0?t:0)}
{const base=waterFloor;waterFloor=function(list,g){base(list,g);const t=performance.now();for(const Z of ZO.values())if(Z.fx&&Z.o&&Z.room===G.room&&!igHid(Z))list.push({b:(Z.fx.got?Z.y:Z.fx.y1)+.4,f:()=>Z.fx&&toyDraw(g,Z,t)})}}

/* 깃털은 줄 끝에 매달려 출렁인다. 평소에는 낚싯대를 든 사람 앞에서 흔들리고, 걸으면 따라오고, 누른 채 움직이면 손을 따라간다.
   q.s={x,y,vx,vy 깃털}, q.d={tx,ty 손이 있는 자리}(누르는 동안만), q.at=마지막으로 움직인 때. 친구에게는 ft=[x,y]로 손의 자리만 보낸다 */
const FTR=120;let ftOn=false,ftSent=0;
const ftMine=()=>{const q=ZO.get(G.pid)?.fx;return on&&q?.k==='feather'?q:null},ftTip=(o,d)=>{const f=Math.abs(d.x-o.x)<8?o.f||1:d.x>o.x?1:-1,a=Math.atan2(d.y-14-(o.y-11),d.x-(o.x+f*9)),L=24+Math.min(16,Math.hypot(d.x-o.x,d.y-o.y)*.14);return[o.x+f*9+Math.cos(a)*L*.8,o.y-11+Math.sin(a)*L*.6-15,f]};
/* 동물은 깃털에 붙어 있지 않는다. 떨어진 데서 달려와(run), 몸을 낮추고 노리다가(aim), 포물선으로 덮치고(leap), 지나쳐 내려앉은 뒤(land) 돌아서서 다시 쫓는다 */
function ftChase(Z,q,o,s,n,run){const big=ZK[Z.k][2]>2,d=q.d,t=n/1000,f=o.f||1,S=q.s||={x:o.x+f*30,y:o.y-30,vx:0,vy:0};q.sd||=f;if(o.walk&&Math.abs(o.x-(q.ox??o.x))>.2)q.sd=o.x>q.ox?-1:1;q.ox=o.x; // 걸으면 깃털을 뒤로 끌고 가서 동물이 뒤에서 쫓는다
 
  if(d||o.walk)q.at=n;if(n-q.at>6200)return false;
  let tx=o.x+q.sd*(50+Math.sin(t*2.1)*8),ty=o.y-25+Math.sin(t*3.3)*7;if(d){const a=Math.atan2(d.ty-(o.y-20),d.tx-o.x),r=Math.min(FTR,Math.hypot(d.tx-o.x,d.ty-(o.y-20)));tx=o.x+Math.cos(a)*r;ty=o.y-20+Math.sin(a)*r}
  const K=d?210:58,C=d?22:7.5;S.vx+=((tx-S.x)*K-S.vx*C)*s;S.vy+=((ty-S.y)*K-S.vy*C)*s;S.x+=S.vx*s;S.y+=S.vy*s;S.x=clamp(S.x,8,roomW(G.room)-8);
  const W=roomW(G.room),H=roomH(G.room),gy=clamp(d?S.y+27:o.y+2,130,H-14),free=(x,y)=>around(clamp(x,14,W-14),y,(a,b)=>!solid(a,b),70)||[Z.x,Z.y];q.hy=gy;q.ft=[S.x,S.y];
  const m=Z.fs?.q===q?Z.fs:Z.fs={q,m:'run',at:n,side:Z.x<S.x?-1:1,cd:n+500},el=n-m.at,gx=Math.abs(S.x-Z.x),set=(k,e)=>{Object.assign(m,{m:k,at:n},e)},off=big?58:46;Z.at=n;
  if(m.m==='run'){if(!d)m.side=q.sd;else if(Math.abs(Z.x-S.x)>12)m.side=Z.x<S.x?-1:1;const [x,y]=free(S.x+m.side*off,gy),D=Math.hypot(x-Z.x,y-Z.y),v=clamp(D*3.4,46,big?165:195);run(x,y,v);if(D>14)Z.hz=Math.abs(Math.sin(t*(big?8:11)))*(big?2.5:4);else if(Math.abs(S.x-Z.x)>3)Z.f=S.x>Z.x?1:-1;
    if(n>m.cd&&Math.abs(gy-Z.y)<26&&gx<off+26&&gx>18)set('aim',{ms:D>24?90:260+R(260)});return true}
  if(m.m==='aim'){Z.mv=0;Z.f=S.x>Z.x?1:-1;Z.at=n-3900;if(gx>off+50||Math.abs(gy-Z.y)>40)return set('run'),true;
    if(el>m.ms){const dir=S.x>Z.x?1:-1,X=clamp(S.x+S.vx*.22+dir*(d?big?26:20:big?4:8),Z.x-92,Z.x+92),p=free(X,clamp(gy,Z.y-22,Z.y+22));set('leap',{x0:Z.x,y0:Z.y,x1:p[0],y1:p[1],h:clamp(gy-S.y-(big?16:8),big?10:16,big?18:34),hit:0});bell(hz(10+R(5)),0,.025,.12)}return true}
  if(m.m==='leap'){const T=big?620:540,u=Math.min(1,el/T);Z.x=m.x0+(m.x1-m.x0)*u;Z.y=m.y0+(m.y1-m.y0)*u;Z.hz=Math.sin(u*Math.PI)*m.h;if(!Z.mv)Z.t0=performance.now();Z.mv=1;if(Math.abs(m.x1-m.x0)>4)Z.f=m.x1>m.x0?1:-1;
    // 앞발에 스치면 깃털이 톡 튕겨 나간다
    if(!m.hit&&u>.3&&u<.75&&Math.hypot(S.x-(Z.x+Z.f*6),S.y-(Z.y-Z.hz-14))<20){m.hit=1;S.vx+=Z.f*150;S.vy-=130;puff(S.x,S.y,'#ffd070',5);bell(hz(19),0,.03,.18)}
    if(u>=1){puff(Z.x,Z.y,'#d8cbb0',3);set('land',{side:Z.x<S.x?-1:1,ms:200+R(240)})}return true}
  Z.mv=0;if(el>130&&Math.abs(S.x-Z.x)>4)Z.f=S.x>Z.x?1:-1;if(el>m.ms)set('run',{cd:n+420+R(700)});return true}
const ftSet=e=>{const q=ftMine();if(!q)return;const [x,y]=atPt(e),a=Math.atan2(y-(P.y-20),x-P.x),r=Math.min(FTR,Math.hypot(x-P.x,y-(P.y-20)));q.d={tx:P.x+Math.cos(a)*r,ty:P.y-20+Math.sin(a)*r};if(!P.sit&&!P.go&&!keys.size)P.face=x>P.x?1:-1;const n=Date.now();if(n-ftSent>120){ftSent=n;pushPresence(1)}};
const ftHit=e=>{const q=ftMine();if(!q?.ft||e.target!==mcv)return false;const [x,y]=atPt(e);return Math.hypot(x-q.ft[0],y-q.ft[1])<30};
$('screen').addEventListener('pointerdown',e=>{if(e.button||!ftHit(e))return;e.preventDefault();e.stopImmediatePropagation();ftOn=true;P.go=null;try{mcv.setPointerCapture(e.pointerId)}catch{}ftSet(e);mcv.style.cursor='grabbing'},true);
$('screen').addEventListener('pointermove',e=>{if(ftOn){e.stopImmediatePropagation();return ftSet(e)}if(mcv.dataset.ft){mcv.dataset.ft='';mcv.style.cursor=''}if(ftHit(e)){mcv.dataset.ft=1;mcv.style.cursor='grab';e.stopImmediatePropagation()}},true);
let ftSkip=0;const ftUp=()=>{if(!ftOn)return;ftOn=false;ftSkip=Date.now();mcv.style.cursor='';const q=ftMine();if(q)q.d=null;pushPresence(1)};
for(const t of ['pointerup','pointercancel'])addEventListener(t,ftUp,true);
$('screen').addEventListener('click',e=>{if(Date.now()-ftSkip<250){e.preventDefault();e.stopImmediatePropagation()}},true);
$('screen').addEventListener('touchmove',e=>{if(ftOn)e.preventDefault()},{passive:false,capture:true});
PUBS.push(()=>{const q=ftMine();return{ft:q?.d?[Math.round(q.d.tx),Math.round(q.d.ty)]:null}});
FRS.push(p=>{const v=p.ft,q=ZO.get(F.pid)?.fx;if(q?.k==='feather')q.d=Array.isArray(v)?{tx:num(v[0],0,960,0),ty:num(v[1],0,900,0)}:null});

/* ---------- 쓰다듬기 ---------- */
function zoRect(Z){const B=zooArt(Z.k,Z.mv?'stand':'sit').box,o=Z.o,f=Z.f||1;let x=Z.x,y=Z.y;if(Z.ride===3)x=o.x+o.f*ZMT[Z.k][2];else if(Z.ride){x=o.x-(Z.ride===2?o.f*zoSh(Z.k):0);y=Z.ride===2?o.y-9:o.y-45+zoTop(o)}else if(Z.bath){x-=f*(B.r+B.l)/2;y+=-B.t*.36}else if(G.room==='sea')y+=6;return{x:x+(f>0?B.l:-B.r),y:y+B.t,w:B.r-B.l,h:-B.t}}
function zoPetFx(pid){const Z=ZO.get(pid);if(!Z)return;Z.pet=Date.now();Z.at=Math.max(Z.at,Date.now()-5000);ZSND[ZK[Z.k][5]]();const r=zoRect(Z);for(let i=0;i<5;i++)parts.push({x:r.x+r.w*(.2+Math.random()*.6),y:r.y+4,vx:(Math.random()-.5)*26,vy:-26-Math.random()*22,g:16,l:1.1,c:i%2?'#ff8aa4':'#ffb4c4',h:1})}
function zoPet(pid){const Z=ZO.get(pid);if(!Z&&pid===G.pid&&zoSat())return toast(`${josa(G.zoo.o[zoMine()].n,'은','는')} 지금 ${rname(zoSat()[0])}에 앉아 있어요`);if(!Z||Date.now()-(Z.pet||0)<650)return;zoHitN=Math.max(zoHitN+1,Date.now());zoHit=[pid,zoHitN];zoPetFx(pid);if(pid===G.pid){const q=G.zoo.o[Z.k];q.l=(q.l||0)+1;if(q.l%5===1)feel(0,2);if(q.l===10||q.l===50){toast(`${josa(q.n,'과','와')} 더 친해졌어요!`);ding()}log(`${josa(q.n,'을','를')} 쓰다듬었다. ${zoJoy(Z.k)}`)}else{feel(0,1);log(`${Z.o.who}의 ${josa(Z.o.n,'을','를')} 쓰다듬었다. ${zoJoy(Z.k)}`)}save();pushPresence(1);zoCard(1)}
const zoJoy=k=>pick({yip:['꼬리로 손목을 살랑 감았다.','귀를 뒤로 눕히고 캥 하고 웃었다.'],grow:['커다란 머리를 손바닥에 푹 기댔다.','바닥이 울리도록 그르렁거렸다.'],howl:['귀를 눕히고 아우 하고 작게 울었다.','꼬리 끝이 살짝 흔들렸다.'],bark:['멍멍! 꼬리가 바쁘게 흔들렸다.','발라당 누울 기세다.'],woof:['온몸으로 꼬리를 흔들었다.','손을 핥아 주었다.'],meow:['골골골 소리가 난다.','눈을 가늘게 뜨고 턱을 내밀었다.'],squeak:['기분이 좋은지 코를 벌름거렸다.','손바닥에 볼을 비볐다.'],chirp:['고개를 까딱이며 “좋아!” 하고 말했다.','깃털을 동그랗게 부풀렸다.'],coo:['구구구 하고 울었다.','눈을 스르르 감았다.'],cluck:['꼬꼬 하고 으쓱거렸다.','얌전히 날개를 접었다.'],oink:['꿀꿀! 코로 손을 콕 찔렀다.','꼬리가 뱅글 돌았다.'],grunt:['만족스러운 숨을 내쉬었다.','가만히 기대 왔다.'],arf:['엉엉! 앞지느러미로 손뼉을 짝짝 쳤다.','젖은 코로 손등을 콕 찍었다.'],kak:['깍깍! 꽁지를 까딱까딱 흔들었다.','반짝이는 단추를 하나 물고 와서 보여 주었다.'],caw:['까악. 고개를 갸웃하더니 손등에 머리를 비볐다.','윤이 나는 깃털을 한껏 뽐냈다.'],roar:['어흥! 하고 울더니 고양이처럼 손에 턱을 비볐다.','배를 보이며 뒹굴 누웠다.'],mrow:['아흥! 아직 목소리가 작다.','손가락을 앙 물었는데 하나도 안 아프다.'],toot:['뿌우! 코로 손목을 살포시 감았다.','커다란 귀를 팔랑팔랑 부쳤다.'],hum:['음~ 하고 콧소리를 냈다.','눈을 지그시 감고 가만히 기대 왔다.'],pop:['뽁! 갓이 통통 튀었다.','갓에서 반짝이는 가루가 폴폴 날렸다.'],twink:['반짝! 손바닥 위에서 한 바퀴 돌았다.','간지러운지 별가루를 톡톡 흘렸다.'],lull:['스르르 눈을 감고 손에 기댔다.','은은한 달빛이 손끝에 번졌다.'],shine:['방긋 웃자 손이 따끈해졌다.','햇살을 더 환하게 펼쳤다.'],blub:['말랑! 손가락이 폭 들어갔다가 퐁 나왔다.','온몸이 찰랑찰랑 흔들렸다.'],gull:['끼룩끼룩! 날개를 활짝 폈다가 접었다.','주머니를 부리로 콕 찔렀다. 과자를 찾는 모양이다.'],hiss:['눈을 천천히 깜빡였다.','목주름을 살랑 흔들었다.']}[ZK[k][5]]);
const zoAt=(x,y)=>[...ZO.values()].filter(Z=>Z.room===G.room&&Z.o).reverse().find(Z=>{const r=zoRect(Z);return x>r.x-1&&x<r.x+r.w+1&&y>r.y-1&&y<r.y+r.h+2});
let zoClick=()=>false; // ring.js에서 채운다
PUBS.push(()=>{const k=zoMine();if(k)G.zoo.o[k].w&=zoFit(k);return{zt:toyQ,zo:k?[k,G.zoo.o[k].n,G.zoo.m|0,G.zoo.o[k].w|0,...(zoSat()?[[G.zoo.s[0],...G.zoo.s.slice(3)]]:[])]:null,zp:zoHit}});
FRS.push((p,first)=>{const T=Array.isArray(p.zt)?p.zt:null,tn=T?num(T[0],0,9e15):0,tw=toySeen.get(F.pid)||0;toySeen.set(F.pid,tn);if(!first&&tn>tw&&F.room===G.room&&TOYS[T[1]])toyGo(F.pid,[tn,T[1],...T.slice(2,6).map(v=>num(v,0,2e3))]);const q=Array.isArray(p.zp)?p.zp:null,n=q?num(q[1],0,9e15):0,was=zoSeen.get(F.pid)||0;zoSeen.set(F.pid,n);if(!first&&n>was&&F.room===G.room){const id=str(q[0],16);zoPetFx(id);if(id===G.pid&&zoMine())log(`${josa(F.name,'이','가')} ${josa(G.zoo.o[zoMine()].n,'을','를')} 쓰다듬어 주었다.`)}});

/* ---------- 옆 카드 ---------- */
{const c=el('aside','card');c.id='zoo';c.hidden=true;$('tama').after(c)}
let zoK='';function zoCard(force){const B=$('zoo'),k=on&&G.zoo?.o&&Object.keys(G.zoo.o).length?zoMine()||'-':'';B.hidden=!k;if(!k)return;const q=G.zoo.o[k],key=[k,q?.n,q?.l,G.zoo.m,Object.keys(G.zoo.o).length,toyMine(),q?.w,G.zoo.w,G.zoo.s,G.room].join();if(key===zoK&&!force)return;zoK=key;const h=el('h3','','반려동물'),r=el('div','two'),out=[h];
  if(q){const top=el('div','zotop'),c=el('canvas'),t=el('div');c.id='zooC';c.width=88;c.height=74;c.title='누르면 할 일이 동그랗게 떠요';c.setAttribute('aria-label',`${josa(q.n,'과','와')} 할 일 보기`);c.onclick=()=>{if(ring?.pid===G.pid)ringOff();else if(!playable()||!ringOpen(G.pid))zoPet(G.pid)};const l=Math.min(5,Math.floor(Math.sqrt((q.l||0)/2)));t.append(el('b','',q.n),el('small','',zoSat()?`${rname(zoSat()[0])}에 앉아 있는 중`:q.n===ZK[k][0]?'함께 다니는 중':ZK[k][0]),el('span','zoh','♥'.repeat(l)+'♡'.repeat(5-l)));top.append(c,t);out.push(top);r.append(btn('쓰다듬기',()=>zoPet(G.pid)));if(!G.zoo.m)r.append(btn(zoSat()?'부르기':'앉히기',()=>zoSit(!zoSat())));if(zoSmall(k))r.append(...(G.zoo.m?[btn('내려 주기',()=>zoMode(0))]:[]),...(G.zoo.m!==1?[btn('머리에 태우기',()=>zoMode(1))]:[]),...(G.zoo.m!==2?[btn('어깨에 태우기',()=>zoMode(2))]:[]));if(zoBig(k))r.append(btn(G.zoo.m===3?'등에서 내리기':'등에 타기',()=>zoMode(G.zoo.m===3?0:3)));r.append(btn('의상',()=>open_('zowe')));r.append(btn('쉬게 하기',()=>zoTake('')))}else out.push(el('p','sub','지금은 모두 쉬고 있어요. 함께 갈 친구를 골라 주세요.'));
  if(q){const d=el('div','zot');for(const i of toyMine()){const b=btn('',()=>toyPlay(i)),c=el('canvas');c.width=c.height=20;toyArt(c.getContext('2d'),10,10,i,0);b.append(c,el('span','',TOYS[i][5]));b.title=TOYS[i][0];d.append(b)}out.push(el('p','sub','함께 놀기'),d)}
if(!q)out.push(btn('동물 바꾸기',()=>open_('zosw'),'go'));else if(Object.keys(G.zoo.o).filter(i=>ZK[i]).length>1)r.append(btn('동물 바꾸기',()=>open_('zosw')));if(r.children.length)out.splice(2,0,r);B.replaceChildren(...out)}
function zoWear(b){const q=G.zoo?.o?.[zoMine()];if(!q||!(G.zoo.w&b&zoFit(zoMine())))return;q.w=(q.w|0)^b;ZSND[ZK[zoMine()][5]]();puffZoo();log(q.w&b?`${q.n}에게 ${b===1?'산타모자를 씌워':'솜털 목도리를 둘러'} 주었다. 아주 잘 어울린다.`:`${q.n}의 ${b===1?'산타모자를 벗겨':'목도리를 풀어'} 주었다.`);save();pushPresence(1);zoCard(1)}
const puffZoo=()=>{const Z=ZO.get(G.pid);if(Z){const r=zoRect(Z);puff(r.x+r.w/2,r.y+2,'#ffffff',8)}};
function zooFace(k,w=44,h=40){const c=el('canvas');c.width=w;c.height=h;const gr=G.zoo?.o?.[k]?.w|0,im=zooArt(k,'sit',0,0,gr),B={...im.box};if(gr&1)B.t-=9;const g=c.getContext('2d'),s=Math.min(1,(w-2)/(B.r-B.l+1),(h-2)/(1-B.t));g.imageSmoothingEnabled=s<1;g.drawImage(im,ZX+B.l,ZY+B.t,B.r-B.l+1,1-B.t+1,(w-(B.r-B.l+1)*s)/2,h-(1-B.t+1)*s-1,(B.r-B.l+1)*s,(1-B.t+1)*s);return c}
function zoTake(k){if(k&&!G.zoo.o[k])return;const old=zoMine();G.zoo.c=k;G.zoo.m=0;G.zoo.s=null;ZO.delete(G.pid);zoNo=Date.now()+8e3;if(k){ZSND[ZK[k][5]]();log(`${josa(G.zoo.o[k].n,'이','가')} 신나서 달려왔다.`)}else if(old)log(`${josa(G.zoo.o[old].n,'은','는')} 편히 쉬러 갔다. 부르면 언제든 온다.`);save();pushPresence(1);renderUI();zoCard(1)}
setInterval(()=>{if(!on||document.hidden)return;zoCard();const c=$('zooC'),k=zoMine();if(!c||!k)return;const g=c.getContext('2d'),t=performance.now(),Z=ZO.get(G.pid),im=zooArt(k,'sit',Math.floor(t/560)%4,Z?zoEye(Z,Date.now(),t):0,G.zoo.o[k].w|0),B={...zooArt(k,'sit').box};if(G.zoo.o[k].w&1)B.t-=9;const w=B.r-B.l+1,h=2-B.t,s=Math.min(ZK[k][2]>2?1:ZK[k][2]?1.6:2,72/(h+3));g.imageSmoothingEnabled=false;px(g,0,0,88,74,'#cfe6c0');px(g,0,56,88,18,'#a9cf8d');px(g,0,56,88,1,'#8fbb74');g.drawImage(im,ZX+B.l-2,ZY+B.t-3,w+4,h+3,(88-(w+4)*s)/2,70-(h+3)*s+s,(w+4)*s,(h+3)*s)},90);

/* ---------- 의상 ---------- 가진 옷을 입혀 본 모습으로 보여 주고, 눌러서 입히거나 벗긴다. [번호, 이름, 입히는 말, 벗기는 말] */
const ZOW=[[1,'산타모자','씌우기','벗기기'],[2,'솜털 빨간 목도리','둘러 주기','풀기']];Object.assign(PT,{zowe:'반려동물 의상'});XUI.zowe=()=>zoDress();
function zoDress(){if(panel?.t!=='zowe')return;const B=$('pB'),k=zoMine(),q=k&&G.zoo.o[k];if(!q)return B.replaceChildren(el('p','sub','함께 다니는 동물이 있을 때 입힐 수 있어요.'));
  const pic=(w,s)=>{const im=zooArt(k,'sit',0,0,w),b=im.box,W=b.r-b.l+3,H=3-b.t,c=mkc(W,H);c.getContext('2d').drawImage(im,ZX+b.l-1,ZY+b.t-1,W,H,0,0,W,H);const z=Math.min(s,Math.max(1,Math.floor(Math.min(150/W,130/H))));c.style.width=W*z+'px';return c},f=el('div','zowf'),d=el('div','zosw zowe'),n=q.w&=zoFit(k),z=ZK[k][2]>2?2:3;
  f.append(pic(n,z),el('b','',q.n),el('small','',n?ZOW.filter(a=>n&a[0]).map(a=>a[1]).join(', ')+' 차림':'아무것도 입지 않았어요'));
  for(const [b,t,on_,off] of ZOW){const fit=zoFit(k)&b,has=fit&&G.zoo.w&b,e=btn('',()=>{zoWear(b);zoDress()},'',!has);e.append(pic(b,ZK[k][2]>2?1:2),el('b','',t),el('small','',!fit?`${josa(ZK[k][0],'은','는')} 목이 없어서 못 둘러요`:!has?'접속 코인 상점에서 팔아요':n&b?off:on_));e.setAttribute('aria-pressed',!!(n&b));d.append(e)}
  B.replaceChildren(f,d);if(n){const r=el('div','row center');r.append(btn('모두 벗기기',()=>{for(const [b] of ZOW)if((q.w|0)&b)zoWear(b);zoDress()}));B.append(r)}}

/* ---------- 동물 바꾸기 ---------- 가족이 된 동물을 모두 보여 주고, 누르면 그 동물과 함께 다닌다 */
Object.assign(PT,{zosw:'동물 바꾸기'});XUI.zosw=()=>zoSwap();
function zoSwap(){if(panel?.t!=='zosw')return;const B=$('pB'),k=zoMine(),L=Object.keys(G.zoo?.o||{}).filter(i=>ZK[i]),d=el('div','zosw');
  for(const i of L){const q=G.zoo.o[i],b=btn('',()=>{if(i!==k)zoTake(i);close_()}),h=Math.min(5,Math.floor(Math.sqrt((q.l||0)/2))),z=[2,1.5,1,1][ZK[i][2]],c=zooFace(i,84/z,66/z);c.style.width='84px';b.append(c,el('b','',q.n),el('small','',i===k?'함께 다니는 중':q.n===ZK[i][0]?'쉬는 중':ZK[i][0]),el('span','zoh','♥'.repeat(h)+'♡'.repeat(5-h)));b.setAttribute('aria-pressed',i===k);b.setAttribute('aria-label',`${josa(q.n,'과','와')} 함께 가기`);d.append(b)}
  B.replaceChildren(el('p','sub',`가족이 된 동물 ${L.length}마리. 함께 갈 친구를 눌러 주세요.`),d);if(k){const r=el('div','row center');r.append(btn(`${G.zoo.o[k].n} 쉬게 하기`,()=>{zoTake('');close_()}));B.append(r)}}

/* ---------- 분양소 ---------- */
/* ZK의 두 번째 값이 사는 마을. 여러 마을에서 데려올 수 있으면 배열로 적는다 */
const zoLive=(i,k)=>[].concat(ZK[i][1]).includes(k),zoTown=k=>Object.keys(ZK).filter(i=>zoLive(i,k));
Object.assign(PT,{adopt:'동물 분양소'});let zoAsk='';
ACT.adopt=o=>[['동물 친구를 만나 본다',()=>open_('adopt')],['살펴본다',tell('동물 분양소',`${josa(zoTown(line().k).map(i=>ZK[i][0]).join(', '),'이','가')} 새 가족을 기다리고 있다. 마을마다 사는 동물이 다르다.`)]];
XUI.adopt=()=>{zoAsk='';zoShop()};
function zoShop(){if(panel?.t!=='adopt')return;const B=$('pB'),g=el('div','zog'),Z=G.zoo||{o:{}};B.replaceChildren(el('p','sub','데려온 동물은 계속 내 가족이에요. 함께 다니는 건 한 번에 한 마리이고, 반려동물 칸에서 바꿀 수 있어요.'),g);
  for(const k of zoTown(line().k)){const [n,,sz,cost,txt]=ZK[k],own=Z.o?.[k],d=el('article','zoc'),c=el('canvas'),t=el('div');c.width=112;c.height=84;c.dataset.k=k;t.append(el('b','',own&&own.n!==n?`${own.n} · ${n}`:n),el('p','sub',txt),el('em','',[ '머리나 어깨에 올라타요','옆에서 졸졸 따라와요','나만큼 커요','나보다 훨씬 커요'][sz]));const r=el('div','row');
    if(own)r.append(Z.c===k?el('span','sub','지금 함께 있어요'):btn('함께 가기',()=>{zoTake(k);zoShop()},'go'));
    else if(zoAsk===k){const i=el('input');i.type='text';i.maxLength=10;i.placeholder='이름을 지어 주세요';i.setAttribute('aria-label',`${n} 이름`);const ok=()=>zoAdopt(k,i.value);i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'&&!e.isComposing)ok()};r.append(i,btn('가족이 되기',ok,'go'),btn('취소',()=>{zoAsk='';zoShop()}));setTimeout(()=>i.focus(),30)}
    else r.append(btn(`분양받기 · 은화 ${cost}닢`,()=>{zoAsk=k;zoShop()},'go',G.won<cost));
    t.append(r);d.append(c,t);g.append(d)}
  const tk=Object.keys(TOYS).find(i=>TOYS[i][1]===line().k);if(tk){const [n,,cost,txt]=TOYS[tk],own=toyMine().includes(tk),d=el('article','zoc'),c=el('canvas'),t=el('div'),r=el('div','row');c.width=40;c.height=30;const q=c.getContext('2d');px(q,0,0,40,30,'#cfe6c0');px(q,0,22,40,8,'#a9cf8d');toyArt(q,20,15,tk,0);t.append(el('b','',n),el('p','sub',txt));r.append(own?el('span','sub','가지고 있어요'):btn(`은화 ${cost}닢`,()=>{if(G.won<cost)return;G.won-=cost;(G.zoo||={o:{},c:'',m:0}).t={...G.zoo.t,[tk]:1};ding();log(`${josa(n,'을','를')} 샀다. 반려동물 칸에서 누르면 함께 논다.`);toast(`${josa(n,'을','를')} 샀어요. 반려동물 칸에서 눌러 보세요`);save();renderUI();zoCard(1);zoShop()},'go',G.won<cost));t.append(r);d.append(c,t);B.append(el('h3','zoh3',`${VIL[line().k].n} 장난감`),d,el('p','sub','공은 처음부터 가지고 있어요. 마을마다 파는 장난감이 달라요.'))}
  const loop=t=>{if(!g.isConnected)return;requestAnimationFrame(loop);for(const c of g.querySelectorAll('canvas')){const k=c.dataset.k,q=c.getContext('2d'),w=Math.floor(t/2600)%3===1,big=ZK[k][2]>2,s=ZK[k][2]>1?1:ZK[k][2]?1.5:2,im=zooArt(k,w?'walk':Math.floor(t/2600)%3?'sit':'stand',Math.floor(t/(w?ZPER[k]||120:560))%4,t%3300<130?1:0);q.imageSmoothingEnabled=false;px(q,0,0,112,84,'#cfe6c0');px(q,0,62,112,22,'#a9cf8d');px(q,0,62,112,1,'#8fbb74');q.drawImage(im,56-ZX*s,(big?80:76)-ZY*s-(ZFLY.has(k)&&w?14:0),ZW*s,ZH*s)}};requestAnimationFrame(loop)}
function zoAdopt(k,name){const [n,,,cost]=ZK[k];if(G.zoo?.o?.[k]||G.won<cost||!zoLive(k,line().k))return;const v=str(name,10).trim()||n;G.won-=cost;const Z=G.zoo||={o:{},c:'',m:0};Z.o[k]={n:v,l:0,at:Date.now()};zoAsk='';ding();[0,4,7,12].forEach((q,i)=>bell(hz(q+7),i*.12,.07,.6));toast(`${josa(v,'이','가')} 새 가족이 되었어요!`);log(`${n} ${josa(v,'을','를')} 가족으로 맞았다. 이제 어디든 함께 간다.`);zoTake(k);zoShop()}
/* 분양소 건물: 발바닥 간판을 단 오두막과, 돌아가며 나와 인사하는 동물 */
const ZOR=['#5f8fc0','#c8563c','#3f8fa8','#6a5a9c','#d87a9a'];
const ZHO={},ZHW=74,ZHH=64;
function zhArt(k){if(ZHO[k])return ZHO[k];const M=6,c=mkc(140+M*2,ZHH+M*2),g=c.getContext('2d');g.translate(M,M);const R=ZOR[k],LN='#33223a',P=(x,y,w,h,q)=>px(g,x,y,w,h,q),cx=37,T=[mix(R,'#1c1228',.42),mix(R,'#1c1228',.2),R,mix(R,'#ffffff',.2),mix(R,'#ffffff',.42)],DK=(x,y,r,q)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r+r*.6)P(x+i,y+j,1,1,typeof q==='function'?q(i,j):q)};
  // 마당 울타리: 끝이 둥근 하얀 널
  P(70,49,68,1,LN);P(70,50,68,2,'#e2cdb4');P(70,52,68,1,LN);for(let x=74;x<137;x+=8){P(x,43,5,17,LN);P(x+1,42,3,1,LN);P(x+1,43,3,16,'#fff4e2');P(x+3,44,1,15,'#d8c0a6');P(x+1,50,3,1,'#e2cdb4')}
  // 벽
  P(6,30,62,33,LN);P(7,30,60,32,'#f6e4c4');P(7,30,5,32,'#fff2da');P(62,30,5,32,'#dcc39c');for(let y=36;y<56;y+=5)for(let x=8+(y%2)*7;x<64;x+=15)P(x,y,5,1,'#e4cca4');P(7,32,60,3,'rgba(60,34,50,.28)');
  for(const x of [7,63]){P(x,30,4,27,'#a9744a');P(x,30,1,27,'#cf9a68');P(x+3,30,1,27,'#80533a')}
  // 돌 기단
  P(6,56,62,7,LN);for(let i=0;i<8;i++){P(7+i*8-(i?1:0),57,i?7:6,5,i%2?'#a9a2ac':'#b9b2ba');P(7+i*8-(i?1:0),57,i?7:6,1,'#d6d0d8')}P(66,57,1,5,'#8d8692');
  // 고양이 귀가 달린 지붕
  for(const s of [-1,1]){const X=cx+s*19;for(let j=0;j<15;j++){const a=Math.round(j*.8)+1;P(X-a-1+(s<0?0:0),-3+j,a*2+2,1,LN);P(X-a,-3+j,a*2,1,s<0?T[3]:T[2]);if(j>2&&j<8)P(X-Math.round((j-1)*.5),-3+j,Math.round((j-1)*.5)*2,1,'#ffb9c4')}}
  const hw=j=>Math.round(25+12*Math.sin(j/27*Math.PI/2));
  for(let j=0;j<27;j++){const w=hw(j),y=5+j;P(cx-w-1,y,w*2+2,1,LN);for(let i=-w;i<w;i++){const row=j/6|0,v=j%6,u=((i+(row%2?4:0))%8+8)%8,edge=v>=4&&(u===0||u===7)||v===5&&(u<2||u>5),sh=i<-w*.45?3:i>w*.55?1:2;let q=T[sh];if(edge)q=T[0];else if(v===5||v===4&&(u===1||u===6))q=T[Math.max(1,sh-1)];else if(v===0&&u>1&&u<6)q=T[Math.min(4,sh+1)];P(cx+i,y,1,1,q)}}
  P(cx-26,4,52,1,LN);P(cx-25,5,50,2,T[4]);P(cx-25,7,50,1,T[1]);
  P(cx-38,31,76,4,LN);P(cx-37,32,74,2,'#fff0d8');P(cx-37,33,74,1,'#d8bfa0');
  if(k===0){for(let i=-26;i<26;i++){const h=3+((i*7+91)%5+5)%5;P(cx+i,3,1,h,'#ffffff');P(cx+i,3+h,1,1,'#c4d4ee')}for(let i=-37;i<37;i++)if(((i%9)+9)%9<5)P(cx+i,31,1,((i%3)+3)%3+2,'#ffffff')}
  if(k===4)for(const [x,y] of [[8,20],[17,11],[24,25],[52,13],[60,24],[66,18]]){P(x,y,2,1,'#ffe0ea');P(x+1,y+1,1,1,'#ffffff')}
  // 발바닥 간판
  DK(cx,18,11,LN);DK(cx,18,10,(i,j)=>i+j<-8?'#e8bc84':'#c08a58');DK(cx,18,8,(i,j)=>i*i+j*j>54?'#e8d2b0':'#fff8ea');const PW='#e0784a';DK(cx,21,3,PW);P(cx-4,21,9,2,PW);for(const [x,y] of [[-6,16],[-3,12],[2,12],[5,16]]){P(cx+x,y,2,3,PW);P(cx+x,y,1,1,'#ffb48a')}
  // 둥근 문과 동물 전용 쪽문
  const da=(r,y)=>y<r?Math.round(Math.sqrt(Math.max(0,1-((r-y-.5)/r)**2))*r):r;for(const [r,y0,q] of [[11,36,LN],[10,37,'#fff0d8'],[8,39,LN]])for(let y=y0;y<63;y++){const w=da(r,y-y0);P(cx-w,y,w*2,1,q)}
  for(let y=40;y<62;y++){const w=da(7,y-40);for(let i=-w;i<w;i++)P(cx+i,y,1,1,i===-w?T[4]:i===w-1||i===-3||i===2?T[1]:T[2])}
  P(cx-4,42,8,5,LN);P(cx-3,41,6,7,LN);P(cx-3,42,6,5,'#ffe2a0');P(cx-3,42,3,2,'#fff6d4');P(cx-5,52,10,10,LN);P(cx-4,51,8,1,LN);P(cx-4,52,8,10,T[3]);P(cx-4,52,8,1,T[4]);P(cx-1,56,2,2,'#fff8ea');P(cx-2,55,1,1,'#fff8ea');P(cx+1,55,1,1,'#fff8ea');P(cx+5,49,2,2,'#ffdf8a');P(cx-12,61,24,3,LN);P(cx-11,61,22,2,'#cfc8d0');P(cx-11,61,22,1,'#ece6ec');
  // 창문: 안에서 내다보는 고양이와 강아지
  for(const s of [-1,1]){const X=cx+s*20,L=X-6;P(L-1,37,14,14,LN);P(L,38,12,12,'#fff4e2');P(L+1,39,10,10,'#ffd98c');P(L+1,39,10,3,'#ffeab8');const K=s<0?'#5a4a78':'#8a5a3c';if(s<0){P(L+3,43,1,2,K);P(L+8,43,1,2,K);P(L+3,44,6,5,K);P(L+4,45,1,2,'#ffe58a');P(L+7,45,1,2,'#ffe58a')}else{P(L+3,43,6,6,K);P(L+2,44,1,4,'#5f3a28');P(L+9,44,1,4,'#5f3a28');P(L+4,45,1,1,'#2a1a20');P(L+7,45,1,1,'#2a1a20');P(L+5,47,2,1,'#2a1a20')}P(L+5,39,1,3,'#fff4e2');
    P(L-2,50,16,5,LN);P(L-1,51,14,3,'#a9744a');P(L-1,51,14,1,'#cf9a68');for(let i=0;i<7;i++){P(L-1+i*2,49-(i%2),2,2,i%2?'#5f9a55':'#86bf6c');if(i%2)P(L-1+i*2,47,2,2,[['#ffffff','#bfe0ff','#ffffff'],['#ffd06a','#ff9a6a','#ffd06a'],['#ffffff','#ffb3a0','#fff0a0'],['#c8b4ff','#fff0a0','#c8b4ff'],['#ffb3c8','#ffffff','#ffb3c8']][k][i>>1])}}
  // 발치의 풀과 밥그릇
  for(const x of [1,67])for(let i=0;i<4;i++){const h=3+(i*5+x)%3;P(x+i*2,63-h,1,h,k===0?'#8fa8b8':'#3f6b45');P(x+i*2+1,64-h,1,h-1,k===0?'#c4d4ee':'#76a868')}
  c.M=M;return ZHO[k]=c}
const zhBowl=(g,k)=>{const R=ZOR[k];px(g,122,59,14,5,'#33223a');px(g,123,58,12,1,'#33223a');px(g,124,57,10,2,'#8a5a38');px(g,126,56,3,1,'#a9744a');px(g,130,56,2,1,'#a9744a');px(g,123,59,12,1,mix(R,'#ffffff',.45));px(g,123,60,12,3,R);px(g,128,60,2,2,'#fff8ea')};
DRAW.adopt=(g,o,t)=>{const c=zhArt(o.k);g.drawImage(c,-c.M,-c.M);
  const S=zoTown(o.k),q=t/6500+o.k,i=Math.floor(q)%S.length,k=S[i],u=q%1;ovl(g,102,62,25,3,'rgba(20,30,20,.22)');g.save();g.globalAlpha=Math.min(1,u*9,(1-u)*9);zoImg(g,k,u>.12&&u<.3||u>.8?'stand':'sit',Math.floor(t/560)%4,t%3300<130?1:u>.5&&u<.62?2:0,102,63,-1);g.restore();zhBowl(g,o.k)};
{const base=villageObjs;villageObjs=k=>{const a=base(k);a.push({t:'adopt',n:'동물 분양소',d:'',x:750,y:127,w:138,h:64,k,act:'adopt',dep:10});return a}}
Object.assign(MC,{adopt:'#f0b0c0'});

/* ===== 친구에게 은화 보내기 ===== 선물과 같은 길로 보내서, 받지 못하면 그대로 돌아온다 */
const wonOf=k=>{const m=/^won:([1-9]\d{0,4})$/.exec(k||'');return m?+m[1]:0};
PT.pay='은화 보내기';let payN=5;XUI.pay=()=>{payN=clamp(payN,1,Math.max(1,G.won));payUI()};
function payUI(){if(panel?.t!=='pay')return;const B=$('pB'),r=el('div','row center'),i=el('input'),to=el('div','row center');if(!F)return B.replaceChildren(el('p','center','친구가 접속해 있을 때 보낼 수 있어요.'));
  for(const c of crew){const b=btn(fOf(c).name,()=>{setFocus(c);payUI()});b.setAttribute('aria-pressed',fOf(c).pid===F.pid);to.append(b)}
  for(const v of [1,5,10,30,50,100]){const b=btn(v+'닢',()=>{payN=v;payUI()},'',v>G.won);b.setAttribute('aria-pressed',payN===v);r.append(b)}i.type='number';i.min=1;i.max=Math.min(99999,G.won);i.value=payN;i.setAttribute('aria-label','보낼 은화');const go_=btn('',()=>pay(payN),'go'),ok=()=>{go_.textContent=`${F.name}에게 은화 ${payN||0}닢 보내기`;go_.disabled=!(payN>=1&&payN<=G.won)};i.oninput=()=>{payN=Math.floor(+i.value)||0;ok()};i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'&&!go_.disabled)pay(payN)};ok();
  const d=el('div','payb');d.append(el('p','sub','받는 사람'),to,el('p','sub',`보낼 은화 (가진 은화 ${G.won}닢)`),r,i,go_);B.replaceChildren(d)}
function pay(n){if(!F||!(n>=1)||n>G.won||n>99999)return;if(G.out.length>=4)return toast('잠깐, 건네는 중이에요');n=Math.floor(n);G.won-=n;G.out.push({id:uid(),k:`won:${n}`,to:F.pid});friendUp(1);log(`${F.name}에게 은화 ${n}닢을 보냈다.`);toast(`${F.name}에게 은화 ${n}닢을 보냈어요`);[12,16,19].forEach((q,i)=>bell(hz(q),i*.07,.07,.3));save();pushPresence(1);close_();renderUI()}

/* ===== 친구에게 선물하기 ===== 가방에서 하나를 골라 건넨다. 특산품은 'sp:이름:개수'로 한 번에 여러 개도 보낸다. 은화처럼 받지 못하면 돌아온다 */
const spOf=k=>{const m=/^sp:([a-z]{1,6}):([1-9]\d?)$/.exec(k||'');return m&&SPEC.includes(m[1])?{k:m[1],n:+m[2]}:null},spName=s=>`${ITEMS[s.k][0]} ${s.n}개`;
PT.gift='선물하기';let spgK='',spgN=1;XUI.gift=()=>{spgN=1;spgUI()};
const gfList=()=>{bagSync();return[...G.bagv,...G.bagi].filter(k=>k&&k[0]!=='@'&&k!=='ticket'&&G.items[k])};
function spgUI(){if(panel?.t!=='gift')return;const L=gfList();if(!L.includes(spgK))spgK='';const B=$('pB'),old=B.querySelector('.gfs'),y=old?.scrollTop||0,top=B.scrollTop,d=el('div','payb gift'),to=el('div','row center'),g=el('div','inv gfs'),k=spgK,sp=SPEC.includes(k),have=G.items[k]||0,max=Math.min(99,have);spgN=sp?clamp(spgN,1,Math.max(1,max)):1;
  for(const c of crew){const b=btn(fOf(c).name,()=>{setFocus(c);spgUI()});b.setAttribute('aria-pressed',fOf(c).pid===F?.pid);to.append(b)}
  for(const q of L){const b=btn('',()=>{spgK=spgK===q?'':q;spgN=1;spgUI()},q===k?'sel':'');b.innerHTML=iconSvg(q);b.append(el('b','',G.items[q]));b.setAttribute('aria-label',`${ITEMS[q][0]} ${G.items[q]}개`);b.setAttribute('aria-pressed',q===k);b.dataset.k=q;b.onpointerenter=e=>{if(e.pointerType==='mouse')tipAt(ITEMS[q][0],e)};b.onpointerleave=()=>tipAt('');g.append(b)}
  const pick_=el('div','baginfo');if(k){pick_.innerHTML=iconSvg(k);const t=el('div');t.append(el('b','',ITEMS[k][0]),el('p','sub',ITEMS[k][1]));pick_.append(t);
    if(sp&&have>1){const r=el('div','row'),num_=(t,l,v)=>{const b=btn(t,()=>{spgN=v;spgUI()},'',v===spgN||v<1||v>max);b.setAttribute('aria-label',l);return b},n=el('b','spn',`${spgN}개`);n.setAttribute('aria-live','polite');r.append(num_('−','하나 줄이기',spgN-1),n,num_('+','하나 늘리기',spgN+1),num_('전부','가진 만큼 전부',max));t.append(r)}}
  else pick_.append(el('p','sub',L.length?'가방에서 선물할 물건을 하나 골라 주세요.':'가방에 선물할 물건이 없어요.'));
  const nm=k?sp?spName({k,n:spgN}):ITEMS[k][0]:'';d.append(el('p','sub',F?'받는 사람':'친구가 접속해 있을 때 선물할 수 있어요.'),to,g,pick_,btn(F&&k?`${F.name}에게 ${josa(nm,'을','를')} 선물하기`:'선물하기',()=>sp?giveSp(k,spgN):giveOne(k),'go',!F||!k));B.replaceChildren(d);g.scrollTop=y;B.scrollTop=top}
function giveOne(k){const n=G.items[k];if(!F||!n)return;const to=F.name;tipAt('');give(k);if((G.items[k]||0)===n)return;toast(`${to}에게 ${josa(ITEMS[k][0],'을','를')} 선물했어요`);emote('heart');spgUI()}
function giveSp(k,n){if(!F||!SPEC.includes(k)||!(n>=1)||n>99||n>(G.items[k]||0))return;if(G.out.length>=4)return toast('잠깐, 건네는 중이에요');add(k,-n);G.out.push({id:uid(),k:`sp:${k}:${n}`,to:F.pid});friendUp(Math.min(5,1+n));const t=josa(spName({k,n}),'을','를');log(`${F.name}에게 ${t} 선물했다.`);toast(`${F.name}에게 ${t} 선물했어요`);emote('heart');save();pushPresence(1);renderUI();
  spgN=1;spgUI()}

/* ---------- 스컹크의 방귀 ----------
   모두의 화면에서 같은 때에 뀌도록 시계로 정한다. 42초마다 한 번, 앞뒤로 조금씩 어긋난다 */
const FTP=42e3,FTD=2800,FTQ=['뿡!','뽀옹~','뿌웅!','뿡뿡!','피식…'],FTR_=['으악, 냄새!','누가 뀌었어?!','코가 찡하다…','환기! 환기!'];
const ftSeed=(pid,i)=>{let h=i*2654435761>>>0;for(const c of String(pid))h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;h^=h>>>13;return Math.imul(h,1540483477)>>>0};
/* 지금 뀌는 중이면 {i 몇 번째, u 지난 정도 0~1, w 소리 종류} */
function ftNow(pid,n=Date.now()){const i=Math.floor(n/FTP),h=ftSeed(pid,i),at=i*FTP+4e3+h%24e3,u=(n-at)/FTD;return u>=0&&u<1?{i,u,w:(h>>>8)%FTQ.length}:null}
function ftSnd(w){const p=(f,g,d,at)=>zoTone('sawtooth',f,g,d,at,.11,34);w===3?(p(150,95,.14,0),p(165,80,.26,.2)):w===1?p(120,230,.42,0):w===4?zoTone('triangle',420,180,.3,0,.05,40):p(170,70,.4,0)}
STEPS.push(()=>{for(const [pid,Z] of ZO){if(Z.k!=='skunk'||Z.room!==G.room||!Z.o)continue;const q=ftNow(pid);if(!q){Z.ft=null;continue}if(Z.fti===q.i)continue;Z.fti=q.i;if(q.u>.3)continue;
  ftSnd(q.w);const r=zoRect(Z),X=r.x+r.w/2;Z.ft={x:Z.f>0?r.x:r.x+r.w,y:r.y+r.h*.72,f:Z.f||1,w:q.w,at:Date.now()};
  if(Math.hypot(P.x-X,P.y-Z.y)<80)setTimeout(()=>{if(on&&!panel)autoSay(FTR_[q.i%FTR_.length])},900)}});
{const base=waterFloor;waterFloor=function(list,g){base(list,g);for(const Z of ZO.values()){const q=Z.ft;if(!q||Z.room!==G.room||igHid(Z))continue;const u=(Date.now()-q.at)/FTD;if(u<1)list.push({b:Z.y+60,f:()=>ftDraw(g,q,u)})}}}
/* 엉덩이 뒤로 뭉게뭉게 퍼지며 떠오르는 연둣빛 구름. 테두리, 바탕, 밝은 면을 차례로 겹쳐 한 덩이로 보이게 하고 작은 뭉치가 흩어진다 */
function ftDraw(g,q,u){const sea=G.room==='sea',e=1-(1-u)**2.4,f=-q.f,cx=q.x+f*(5+e*20),cy=q.y+2-e*9,a=u<.6?1:1-(u-.6)/.4,k=.35+.65*Math.min(1,u*3.2);g.save();
  if(sea){g.globalAlpha=a;for(let i=0;i<7;i++){const x=q.x+f*(3+e*(6+i*4%19)),y=q.y-e*(8+i*7)+Math.sin(u*9+i)*2,r=1+i%3;px(g,x-r+1,y-r,r*2-1,1,'#eaffd8');px(g,x-r+1,y+r,r*2-1,1,'#a9d68a');px(g,x-r,y-r+1,1,r*2-1,'#eaffd8');px(g,x+r,y-r+1,1,r*2-1,'#a9d68a')}return g.restore()}
  const B=[[-9,2,4],[-4,-2,5],[3,-4,5],[9,0,4],[3,3,5],[-3,4,4]].map(([x,y,r],i)=>[Math.round(cx+x*k*(1+e*.35)),Math.round(cy+y*k+Math.sin(u*8+i*1.7)*.9),Math.max(1,Math.round(r*k))]);
  g.globalAlpha=a*.92;for(const [x,y,r] of B)ell(g,x,y,r+1,r+1,'#6f8a34');for(const [x,y,r] of B)ell(g,x,y,r,r,'#a9c653');for(const [x,y,r] of B.slice(0,4))if(r>2)ell(g,x-1,y-1,r-2,r-2,'#cfe486');if(k>.8){px(g,B[1][0]-2,B[1][1]-3,3,1,'#f1fac4');px(g,B[2][0]-1,B[2][1]-3,3,1,'#f1fac4')}
  // 구불구불 올라가는 냄새 줄과 흩어지는 뭉치
  for(let i=0;i<3;i++){const X=cx-8+i*8,Y=cy-10-e*5;for(let j=0;j<8;j++)px(g,X+Math.round(Math.sin(j*.9+u*14+i)*1.6),Y-j,1,1,'#b9d466')}
  for(const [i,d] of [16,21,18].entries()){const x=cx+f*d*e,y=cy-7+i*7-e*4,r=i===1?2:1;ell(g,Math.round(x),Math.round(y),r+1,r,'#6f8a34');ell(g,Math.round(x),Math.round(y),r,Math.max(0,r-1),'#c3db72')}
  g.restore()}
const ftSays=()=>[...ZO.values()].filter(Z=>Z.ft&&Z.room===G.room&&Date.now()-Z.ft.at<1300).map(Z=>({t:FTQ[Z.ft.w],x:Z.ft.x-Z.ft.f*12,y:Z.ft.y+24}));
