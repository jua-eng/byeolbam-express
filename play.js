/* 업기, 파묻기, 리듬 판정 보여 주기, 별빛 병.
   업힌 사람과 묻힌 사람의 상태는 본인 화면이 정한다: 업는 쪽은 ca=[번호, 던졌나, 업힌 사람], 업힌 쪽은 rd=[번호, 버둥댄 횟수], 내려온 번호는 rx로 알린다 */
Object.assign(ICON,{jar:['..nnnn..','..wwww..','.w..y.w.','.wy..Gw.','.w.yy.w.','.wG..yw.','.w.y..w.','..wwww..']});
const PITG=10,DOWN=12,OUTN=5; // 다 묻히는 횟수, 등에서 내려오는 횟수, 구멍에서 나오는 횟수
/* 파묻는 자리의 번호 i → [가운데 x, 바닥 y]. 벚꽃마을(4)은 정해진 꽃잎더미의 차례이고 x가 서로 달라야 한다.
   바다마을(2)은 삽으로 파는 곳이 곧 구덩이라서(shovel.js) 자리를 그대로 번호에 담는다: x*1000+y */
const PITP={2:[],4:[[28,424],[140,426],[228,428],[602,394],[440,514],[776,416],[404,592],[806,582],[700,584],[300,716],[560,716]]};
const PITC={2:{n:'모래 구덩이',c:'#ead0a0',m:'모래',e:'에'},4:{n:'꽃잎더미',c:'#ffc2d4',m:'꽃잎',e:'에'}};
const pitL=()=>PITP[line().k]||[],pitSea=()=>line().k===2,pitEnc=(x,y)=>Math.round(x)*1000+Math.round(y),pitAt=i=>pitSea()?[Math.floor((i||0)/1000),(i||0)%1000]:pitL()[i|0]||pitL()[0]||[0,0],pitS=()=>PITC[line().k]||PITC[2],pitY=i=>pitAt(i)[1];
const PITF=17,pitExit=i=>{const [x,y]=pitAt(i),z=y+PITF;return pitSea()&&(solid(x,z)||onSea(x,z))?y:z}; // 나올 때 구멍 앞쪽으로 떨어진 거리. 바다나 물건에 막히면 제자리
let lastRid='',myDig=0,digP=0,seenDig=0,fTaps=0,fHit=0,fFly=null,mashT=0,judges=[],seenJ=0,seenJe=0,digAt=0;
const p_f=p=>p===P?P.face:F?.f||1;
const fPit=()=>{const q=live()?.pt;return F?.room==='st'&&Array.isArray(q)?q:null};
const carryF=()=>!!P.carry?.id&&!!F&&P.carry.to===F.pid&&live()?.rd?.[0]===P.carry.id,carryC=()=>P.carry?.id?byPid(P.carry.to):null;
/* p가 업고 있는 사람의 이름 */
const riderOf=p=>{const c=Array.isArray(p?.ca)?p.ca:0;if(!c||c[1])return'';if(P.rid?.id===c[0])return G.name;const w=fOf(byPid(c[2]));return w&&w.p.rd?.[0]===c[0]?w.name:''};
const carryN=()=>P.carry?.g?.o.name||fOf(carryC())?.name||'친구';
/* 누가 어느 구멍에 있는지는 서 있는 자리로 안다 */
const pitI=(x,y)=>pitSea()?pitEnc(x,y):pitL().reduce((b,q,i,L)=>Math.abs(q[0]-x)<Math.abs(L[b][0]-x)?i:b,0),pitX=x=>pitSea()?x:pitL()[pitI(x)][0];
const gPit=i=>ghosts().find(q=>q.st==='pit'&&(i===undefined||pitI(q.x,q.y)===i));
const pitWho=i=>{const c=findF(()=>fPit()&&(i===undefined||pitI(F.x,F.y)===i));if(c)return withF(c,()=>({n:num(fPit()[0],0,PITG),name:F.name,c,hide:!!fPit()[2]}));const g=gPit(i);return g?{n:Math.max(0,g.fill),name:g.o.name,g}:null};
const playPub=()=>({ca:P.carry?.id?[P.carry.id,P.carry.th?1+P.carry.i:0,P.carry.to]:0,rd:P.rid?[P.rid.id,P.rid.taps]:0,rx:lastRid,dn:P.dn||0,pt:P.pit?[Math.round(P.pit.n*10)/10,P.pit.taps,P.pit.hide?1:0]:0,dg:myDig,dp:digP,...snwPub(),...festPub()});
const playKey=()=>[!!P.carry,!!P.rid,!!P.pit,!!snwIn(),!!P.nol,!!nolMate(),fallen(),!!P.kt].map(Number).join('');

/* ===== 업기 ===== */
function pickUp(g){if(P.carry||P.nol||P.yank||fallen()||P.rid||P.pit||snwIn()||iced())return;palTake(g);standUp();P.fish=P.go=null;
  if(g){gLeave(g);g.path=[];g.then=g.next=null;g.goal='';g.hold=null;g.follow=0;g.st='carried';g.label=`${G.name}의 등에 업혀 있는 중`;P.carry={g,at:Date.now()};gSay(g,pick(['으앗!','높다~','이랴!','편하다…']))}
  else{if(!F||live().tut)return;if(Array.isArray(live().rd))return toast(`${josa(F.name,'은','는')} 벌써 업혀 있어요`);P.dn=null;P.carry={id:uid(),at:Date.now(),to:F.pid};friendUp(1)}
  bell(hz(4),0,.08,.3);bell(hz(9),.08,.08,.3);log(`${josa(g?g.o.name:F.name,'을','를')} 번쩍 업었다.`);pushPresence(1);renderUI()}
/* 업은 채로 앉을 수 있는 자리: 의자, 벤치, 깔개. 물속이나 얼굴판에서는 내려놓는다 */
const carrySit=()=>!!P.sit&&!P.sit.bath&&!P.sit.tub&&!P.sit.ph;
function putDown(){const c=P.carry,nm=carryN();if(!c||c.th)return;if(carrySit())standUp();const x1=clamp(P.x+P.face*20,14,roomW(G.room)-14),x=solid(x1,P.y)?P.x:x1;if(c.id&&withF(carryC(),carryF))P.dn=[c.id,c.to,G.room,Math.round(x),Math.round(P.y),P.face];P.carry=null;if(c.g){const q=c.g;q.st='';q.room=G.room;q.x=x;q.y=P.y;q.path=[];q.until=Date.now()+2e4;q.label='내려 준 자리에 서 있는 중'}dropFix();log(`${josa(nm,'을','를')} 내려놓았다.`);pushPresence(1);renderUI()}
function rideEnd(dn){mashT=Date.now()+700;const r=P.rid;P.rid=null;lastRid=r.id;const d=dropOk(dn)&&dn[0]===r.id?dn:null;
  if(d){const [,,room,x,y,f]=d;if(room!==G.room)go(room,x,y);P.x=num(x,10,roomW(room)-10,P.x);P.y=num(y,60,roomH(room),P.y);P.face=f<0?-1:1}
  else{const f=fOf(byPid(r.by))?.f||P.face,x=clamp(P.x+f*20,14,roomW(G.room)-14);if(!solid(x,P.y))P.x=x;P.face=f}
  save();pushPresence(1);renderUI()}
/* 내려놓은 자리는 업은 쪽이 dn=[번호, 업힌 사람, 칸, x, y, 방향]으로 알린다. 업힌 쪽이 화면을 내려 두어 자기 자리를 제때 못 바꿔도 그 자리에 내린다 */
const rideTo=r=>!!CARS[r]||r==='st'&&!line().moving&&!line().sub,dropOk=d=>Array.isArray(d)&&d.length===6&&rideTo(d[2]);
/* 업힌 친구가 아직 옛 자리를 보내오는 동안에는 업은 사람 자리나 내려놓은 자리에 그린다 */
function dropFix(){eachF(()=>{const id=live()?.rd?.[0];if(!id)return;if(carryF()){if(rideTo(G.room)){F.room=G.room;F.x=P.x;F.y=P.y}return}
  const me=F,c=crew.find(c=>fOf(c)!==me&&[fOf(c).p.ca?.[0],fOf(c).p.dn?.[0]].includes(id)),o=c&&fOf(c),d=P.dn?.[0]===id?P.dn:o?.p.ca?.[0]===id?null:o?.p.dn;
  if(d){if(dropOk(d)){F.room=d[2];F.x=num(d[3],0,roomW(d[2]),F.x);F.y=num(d[4],60,900,F.y);F.f=d[5]<0?-1:1}}else if(o&&rideTo(o.room)){F.room=o.room;F.x=o.x;F.y=o.y}})}
function rideStart(id){closeTalk();if(afOn&&panel)close_();P.mg=P.tr=P.kt=null;P.lie=P.sit=P.fish=P.go=P.pit=P.snw=P.carry=P.nol=P.yank=null;P.fall=0;keys.clear();P.rid={id,by:F.pid,n:0,taps:0,hit:0};log(`${josa(F.name,'이','가')} 나를 업었다. E를 연타하면 내려갈 수 있다.`);toast(`${josa(F.name,'이','가')} 업었어요! 내리려면 E 연타`);bell(hz(9),0,.08,.3);pushPresence(1);renderUI()}
function struggle(){const s=P.rid||P.pit||snwIn()||P.kt,n=Date.now();if(!s||iced()||n-s.hit<45||s.at&&n-s.at<700)return;s.hit=n;s.taps++;
  if(P.rid){s.n++;bell(hz(2+s.n),0,.05,.15);if(s.n>=DOWN){log('버둥버둥! 등에서 내려왔다.');rideEnd()}}
  else if(P.kt)ktTap(s);else if(!P.pit)snwTap(s);else{clack(.15);if(s.hide)return pitOut();puff(P.x,P.y-4,pitS().c,3);if(s.n>0)s.n=Math.max(0,s.n-.6);else if(++s.out>=OUTN)pitOut()}
  pushPresence()}

/* ===== 구덩이와 꽃잎더미 ===== */
const pitIn=(x0,y0,i=0,hide=0)=>{P.pit={hide,i,n:0,out:0,taps:0,hit:0,at:Date.now(),x0,y0};[P.x,P.y]=pitAt(i);P.hold&&!P.hold.n&&(P.hold=null);P.go=P.fish=null;keys.clear();save();pushPresence(1);renderUI()};
const pitLand=(x,y)=>{puff(x,y-2,pitS().c,line().k===4?34:18);clack(line().k===4?.2:.5)};
function pitOut(msg){mashT=Date.now()+900;const y=P.y,i=P.pit.i;P.pit=null;P.y=pitExit(i);puff(P.x,y-6,pitS().c,26);log(msg||`푸하! ${pitS().n}에서 빠져나왔다.`);bell(hz(12),0,.1,.4);save();pushPresence(1);renderUI()}
function throwIn(i=0){const c=P.carry,[PITX,PITY]=pitAt(i);if(!c)return;c.i=i;if(c.g){const q=c.g;P.carry=null;Object.assign(q,{st:'pit',room:'st',fill:0,x:PITX,y:PITY,taps:0,hit:0,fly:{at:Date.now(),x0:P.x,y0:P.y-16},pitT:Date.now()+16e3,label:`${pitS().n}에 빠진 중`});gSay(q,'으아악!',1500)}else{if(!withF(carryC(),carryF))return;c.th=Date.now()}
  P.face=PITX>P.x?1:-1;bell(hz(14),0,.09,.25);bell(hz(4),.3,.09,.4);log(`${josa(c.g?c.g.o.name:carryN(),'을','를')} ${pitS().n}에 휙 던졌다!`);pushPresence(1);renderUI()}
function dig(i){const w=pitWho(i),[PITX,PITY]=pitAt(i),n=Date.now();if(!w||n-digAt<60)return;digAt=n;if(w.n>=PITG)return toast(`${josa(w.name,'은','는')} 이미 목까지 묻혔어요`);P.face=PITX>P.x?1:-1;clack(.2);puff(PITX+(P.x<PITX?-10:10),PITY-10,pitS().c,4);
  if(w.g){const q=w.g;palTake(q);q.fill=Math.min(PITG,Math.max(0,q.fill)+1);q.pitT=Math.max(q.pitT,n+8000);if(q.fill>=PITG){q.pitT=n+20e3;gSay(q,pick(['못 움직이겠어…','따뜻하다…','두고 봐!']),4000);pitFull(w.name)}}else{myDig++;digP=i;if(w.n<PITG&&w.n+1>=PITG)pitFull(w.name)}
  pushPresence();renderUI()}
const pitFull=n=>{mashT=Date.now()+1100;log(`${josa(n,'을','를')} 목까지 파묻었다!`);toast(`${josa(n,'을','를')} 다 파묻었어요!`);ding();feel(0,6);nearUp(1)};
ACT.pit=o=>{const i=o?.i|0,w=pitWho(i);if(line().k===4&&(!w||w.hide)&&!P.carry)return pileMenu(i,w);if(P.carry&&(!w||w.hide))return[[`${josa(carryN(),'을','를')} 던져 넣는다`,()=>{if(w?.hide)pileFound(i,w);throwIn(i)}]];
  if(w)return[...(w.n<PITG&&(!pitSea()||shvOn())?[[`${josa(pitS().m,'을','를')} 덮는다 (${Math.round(w.n)} / ${PITG}) · E 연타`,()=>dig(i)]]:[]),...(P.carry?[]:[['꺼내서 업는다',()=>{setFocus(w.c);pickUp(w.g)}]]),...(pitSea()?[['살펴본다',tell(o.n,`${josa(w.name,'이','가')} 파묻혀 있다. 삽을 들고 E를 누르면 모래를 더 덮을 수 있다.`)]]:[])];
  return[['살펴본다',tell(o.n,o.d)]]};
DRAW.pit=(g,o,t)=>{if(o.k===4)return pileBack(g,o,t);const C=o.w/2,Y=16,el_=(rx,ry,c,dy=0)=>{for(let j=-ry;j<=ry;j++){const q=Math.sqrt(1-(j/(ry+.5))**2)*rx;px(g,C-q,Y+j+dy,q*2,1,c)}};el_(27,9,'#c39c66',1);el_(26,8,'#f2dcae',-1);el_(21,6,'#8a6238');el_(19,4,'#5f4226',1);for(const [x,y] of [[3,9],[48,8],[10,25],[42,25]])px(g,x,y,4,2,'#f8e8c4');
  for(let i=0;i<5;i++)px(g,-7+i,12+i,14-i*2+i*2,1,i<2?'#f2dcae':'#dfc290')};
/* 구멍 속 사람: 구멍 가장자리 아래는 가리고, 덮인 만큼 모래 더미가 올라온다 */
function pitDraw(g,sp,f,t,p){const [PITX,PITY]=pitAt(p.i),e=Date.now()-p.at,q=clamp(e/650,0,1);
  if(q<1){const x=p.x0+(PITX-p.x0)*q,y=p.y0+(PITY+6-p.y0)*q-Math.sin(q*Math.PI)*34;g.save();g.translate(Math.round(x),Math.round(y-22));if(Math.hypot(PITX-p.x0,PITY-p.y0)>14)g.rotate(q*TAU*(PITX>p.x0?1:-1));drawChar(g,sp,0,22,f,1,{noShadow:1});g.restore();return}
  if(!p.landed&&e<1500){p.landed=1;pitLand(PITX,PITY)}if(line().k===4)return pileDraw(g,sp,f,t,p,PITX,PITY);
  const sk=Date.now()-p.hit<150?Math.round(Math.sin(t/16)*2):0,n=p.n,sink=5+n*.3,h=n?1+n*.3:0; // 다 묻혀도 턱까지 얼굴은 다 보인다
  g.save();g.beginPath();g.rect(PITX-32,PITY-70,64,72);g.clip();drawChar(g,sp,PITX+sk,PITY+sink,f,t,{noShadow:1});g.restore();
  for(let j=0;j<6;j++){const w=Math.sqrt(1-((j)/6.5)**2)*24;px(g,PITX-w,PITY+2+j,w*2,1,j<1?'#c39c66':j<4?'#ead0a0':'#d3b27c')}
  for(let j=0;j<h;j++){const w=11+Math.sqrt((j+1)/h)*13;px(g,PITX-w+sk*(j%2),PITY+2-h+j,w*2,1,j<1?'#fbeecb':j<h*.5?'#f2dcae':'#ead0a0')}
  if(n>2)for(const [x,y] of [[-14,-1],[8,0],[-4,-2],[15,1]])if(-y<h)px(g,PITX+x,PITY+y,3,1,'#c9a670')}
const pitMe=()=>P.pit;
const pitF=()=>{const q=fPit();return q?Object.assign(fFly||={at:0,x0:F.x,y0:F.y},{i:pitI(F.x,F.y),n:num(q[0],0,PITG),hit:fHit,hide:!!q[2]}):null};
const pitG=q=>q.st==='pit'?Object.assign(q.fly,{i:pitI(q.x,q.y),n:q.fill,hit:q.hit}):null;

/* 등에 업힌 자리: 업은 사람의 뒤쪽 위 */
const back=(c,hit)=>{const s=c===P?P.sit&&!P.sit.ph:c===Fpos&&F?.p.st===1,r=s&&rkOff(c.x,c.y)||[0,0];return{x:c.x+r[0],y:c.y+r[1],f:p_f(c),dx:-p_f(c)*6,dy:-27,hit:hit||0,b:s?22:0}}; // b: 의자에 앉은 사람은 의자보다 앞에 그려지므로 업힌 사람도 그만큼 앞에 그린다
const carrierMe=()=>P.rid?byPid(P.rid.by):null;
const rideMe=()=>{if(gdMan?.carry)return{...back({...gdMan,face:gdMan.f},0),look:COND,walk:gdMan.walk};const c=carrierMe();return c?withF(c,()=>Fpos?{...back(Fpos,P.rid.hit),look:F.look,walk:F.p.w}:null):null},
  /* 지금 꺼낸 친구가 업혀 있으면, 업은 사람(나 또는 다른 친구)의 등 자리 */
  rideF=()=>{const id=live()?.rd?.[0];if(!id)return null;if(carryF())return{...back(P,fHit),look:G.look,walk:P.walk};const h=fHit,c=crew.find(c=>{const q=fOf(c);return q!==F&&q.room===G.room&&q.p.ca?.[0]===id&&posOf(c)});return c?withF(c,()=>({...back(Fpos,h),look:F.look,walk:F.p.w})):null},rideG=q=>P.carry?.g===q?{...back(P,0),look:G.look,walk:P.walk}:q.st==='carried'&&!q.own&&withF(byPid(q.ctl),()=>Fpos?{...back(Fpos,0),look:F.look,walk:F.p.w}:null)||null;
const rideAt=(r,p)=>r?{x:p.x+r.dx,y:p.y+r.dy}:p;
/* 업힌 사람은 머리 위에 가로로 눕는다 */
const c_b=c=>c.y+(c.b||0)+.2;
function rideDraw(g,sp,c,t,pid){const w=c.walk?-(Math.floor(t/130)%2):0,k=Date.now()-c.hit<160,X=c.x+(k?Math.round(Math.sin(t/16)*2):0),Y=c.y-51+w,f=c.f;
  g.save();g.translate(Math.round(X+f*20),Math.round(Y));g.rotate(-f*Math.PI/2+(k?Math.sin(t/22)*.12:Math.sin(t/500)*.02));drawChar(g,sp,0,0,f,t,{noShadow:1,walk:k,sleep:cryOn(pid)});moodRideFace(g,pid);g.restore();moodRide(g,pid,X+f*20,Y,f)}

/* ===== 매 프레임 ===== */
function playStep(dt){const c=P.carry,n=Date.now(),s=dt/1000;
  if(c){if(c.g){if(!ghosts().includes(c.g)||c.g.st!=='carried')P.carry=null;else{c.g.x=P.x;c.g.y=P.y;c.g.f=P.face;c.g.room=G.room}}
    else if(!carryC())P.carry=null;else withF(carryC(),()=>{if(c.th?n-c.th>5000:!carryF()&&n-c.at>5000){P.carry=null;if(!c.th)toast(`${josa(F.name,'을','를')} 업지 못했어요`)}});
    if(P.carry&&(P.sit&&!carrySit()||P.lie||P.fish))putDown();if(P.carry?.id)withF(carryC(),()=>{if(carryF())Fpos={x:P.x,y:P.y}})}
  if(P.rid){const cR=carrierMe();if(!cR){const r=P.rid;P.rid=null;lastRid=r.id;renderUI()}
    else withF(cR,()=>{if(F.room!==G.room&&rideTo(F.room))go(F.room,F.x,F.y);if(Fpos){P.x=Fpos.x;P.y=Fpos.y;P.face=F.f}P.rid.n=Math.max(0,P.rid.n-1.3*s)})}
  if(P.pit){if(G.room!=='st'||!PITP[line().k])P.pit=null;else{[P.x,P.y]=pitAt(P.pit.i);if(n-P.pit.hit>1500)P.pit.out=0}}
  festStep(dt);snwStep(dt);
  eachF(()=>{if(F.room===G.room&&fPit())Fpos={x:pitX(F.x),y:pitY(pitI(F.x,F.y))};else if(Fpos&&!carryF()){const r=rideF();if(r)Fpos={x:r.x,y:r.y}}});
  for(const q of ghosts())if(q.room===G.room&&q.label==='리듬 게임을 하는 중'&&Math.random()<dt/700)judge(()=>q,Math.random()<.6?0:Math.random()<.7?1:2,0)}
/* 접속하지 않은 친구 캐릭터가 업혔거나 묻혔을 때. 참이면 다른 행동을 하지 않는다 */
function ghostPlay(q,dt,now,L){if(ghostSnow(q,now))return true;if(festGhost(q,now,L))return true;if(q.st==='carried'){if(P.carry?.g===q)return true;q.st='';q.until=now+500;return false}
  if(q.st!=='pit')return false;if(L.moving||!PITP[L.k]){q.st='';return false}q.walk=false;
  if(now>q.pitT&&now-(q.hit||0)>230){q.hit=now;puff_(q,q.x,q.y-6,pitS().c);q.fill-=.7;if(!q.say||now>q.say.to)gSay(q,pick(['끄응…','영차!','으쌰!']),900);if(q.fill<-2){q.st='';q.y=pitExit(pitI(q.x,q.y));q.until=now+2500;q.label=`${josa(pitS().m,'을','를')} 터는 중`;gSay(q,'푸하!');if(G.room==='st')puff(q.x,q.y-22,pitS().c,22)}else q.fill=Math.max(-2.1,q.fill)}
  return true}

/* ===== 친구가 알려 온 것 ===== */
function playFriend(p,first){festFriend(p,first);snwFriend(p,first);const ca=Array.isArray(p.ca)&&p.ca[2]===G.pid?[str(p.ca[0],12),p.ca[1]]:null,rd=Array.isArray(p.rd)?p.rd:null,pt=Array.isArray(p.pt)?p.pt:null,dg=num(p.dg,0,1e9),taps=num((rd||pt||[])[1],0,1e6),j=Array.isArray(p.rhy?.j)?p.rhy.j:null,je=num(p.rhy?.e,0,9e15);
  if(first){if(ca)lastRid=ca[0];if(P.rid?.by===F.pid)P.rid=null;if(P.carry?.to===F.pid)P.carry=null;seenDig=dg;fTaps=taps;fFly=null;seenJ=j?num(j[0],0,1e6):0;seenJe=je;if(pt)fFly={at:0,x0:pitX(F.x),y0:F.y}}
  if(P.rid?.by===F.pid){if(!ca||ca[0]!==P.rid.id){log(`${josa(F.name,'이','가')} 내려 주었다.`);rideEnd(p.dn);lapSit(p.dn,p.ds)}
    else if(ca[1]){const x=P.x,y=P.y-16;lastRid=P.rid.id;P.rid=null;if(G.room==='st'&&ca[1]>=1000)seaFall(num(ca[1],1e3,1e5)-1000);else if(G.room==='st'&&PITP[line().k]){pitIn(x,y,pitSea()?pitEnc(P.x,P.y):num(ca[1]-1,0,pitL().length-1)|0);log(`${josa(F.name,'이','가')} ${pitS().n}에 던졌다! E를 연타해서 나가자.`);toast(`${pitS().n}에 던져졌어요! E 연타로 탈출`)}else if(G.room==='onsen')bathFall(num(ca[1]-1,0,BATHX.length-1)|0)}}
  else if(ca&&ca[0]&&!ca[1]&&ca[0]!==lastRid&&on&&!G.tut&&!P.rid&&!(P.carry?.to===F.pid&&role()===0))rideStart(ca[0]);
  if(P.carry?.to===F.pid&&str(p.rx,12)===P.carry.id){if(!P.carry.th){log(`${josa(F.name,'이','가')} 버둥거리다 등에서 내려갔다.`);toast(`${josa(F.name,'이','가')} 내려갔어요`)}P.carry=null;renderUI()}
  if(dg>seenDig&&P.pit&&num(p.dp,0,1e7)===P.pit.i){if(P.pit.hide)return seenDig=dg,pitOut(`들켰다! ${josa(F.name,'이','가')} 꽃잎더미를 뒤져서 찾아냈다.`),emote('found');P.pit.n=Math.min(PITG,P.pit.n+dg-seenDig);P.pit.out=0;puff(P.x,P.y-10,pitS().c,5);clack(.2);if(P.pit.n>=PITG&&!P.pit.full){P.pit.full=1;log('목까지 묻혔다!')}}seenDig=dg;
  if(pt&&!fFly){const a=Fpos||{x:pitX(F.x),y:F.y};fFly={at:Date.now(),x0:a.x,y0:a.y-(P.carry?.th?16:0)}}if(!pt)fFly=null;
  if(taps!==fTaps){fTaps=taps;if(taps)fHit=Date.now()}
  if(j){const n=num(j[0],0,1e6);if(je!==seenJe){seenJe=je;seenJ=0}const d=Math.min(6,n-seenJ),ks=str(j[1],6).slice(-d);seenJ=n;if(d>0&&F.room===G.room){const c=cur;[...ks].forEach((k,i)=>judge(()=>posOf(c),+k,i===ks.length-1?num(j[2],0,9999):0,i*90))}}}
/* 리듬 판정: 치는 사람 머리 위로 떠오른다 */
const JT=[['딱 좋아!','#ffd36b'],['좋아','#7be0a8'],['놓쳤다','#ff9aa8']];
const judge=(who,k,cb,d=0)=>{if(JT[k])judges.push({who,k,cb,at:performance.now()+d,dx:R(17)-8})};
function playUI(m,X,Y,fs,cw,t){judges=judges.filter(j=>t-j.at<1000).slice(-10);
  for(const j of judges){const q=(t-j.at)/1000,p=j.who();if(q<0||!p)continue;const [s,c]=JT[j.k],x=X(p.x+j.dx),y=Y(p.y-46)-fs(34)*q;m.globalAlpha=q>.6?(1-q)/.4:1;m.font=`${fs(q<.12?24:20)}px Galmuri11,sans-serif`;m.textAlign='center';m.lineWidth=fs(4);m.lineJoin='round';m.strokeStyle='#141a38';const w=s+(j.cb>2?` ${j.cb}`:'');m.strokeText(w,x,y);m.fillStyle=c;m.fillText(w,x,y);m.globalAlpha=1}
  const s=P.rid||P.pit||snwIn()||P.kt;if(!s||P.pit?.hide||P.pit&&Date.now()-P.pit.at<700)return;const q=P.rid?s.n/DOWN:P.kt?s.n/KTN:!P.pit?1-s.n/SNFULL:s.n>0?1-s.n/PITG*.9:.1+.9*s.out/OUTN,W=fs(150),a=rideAt(rideMe(),P),x=clamp(X(a.x)-W/2,6,cw-W-6),y=Math.max(fs(78),Y(a.y-44)-fs(40)),b=Date.now()-s.hit<80;
  m.fillStyle='rgba(12,18,40,.88)';m.strokeStyle='#d9b56d';m.lineWidth=fs(1.5);m.beginPath();m.roundRect(x-fs(8),y-fs(24),W+fs(16),fs(44),fs(9));m.fill();m.stroke();m.fillStyle='#fff3cf';m.font=`${fs(b?14:13)}px Galmuri11,sans-serif`;m.textAlign='center';m.fillText(P.rid?'E 연타! 내려가기':'E 연타! 빠져나가기',x+W/2,y-fs(10));m.fillStyle='#2b3763';m.fillRect(x,y,W,fs(12));m.fillStyle=q>.7?'#8fd0a5':'#ffcf6b';m.fillRect(x,y,W*clamp(q,0,1),fs(12))}
function playMenu(menu){if(P.nol)return[['발을 구른다 (E)',nolPress],...(nolMate()||!ghosts().length?[]:[['친구 캐릭터를 부른다',nolCall]]),['널에서 내려온다',nolOff]];if(P.rid)return[['버둥거린다 (E 연타)',struggle]];if(P.pit)return P.pit.hide?[['꽃잎더미에서 나온다 (E)',struggle]]:[[`${josa(pitS().m,'을','를')} 헤친다 (E 연타)`,struggle]];if(P.kt)return[['미역 줄기를 뜯어낸다 (E 연타)',struggle]];if(snwIn())return[['눈을 털어 낸다 (E 연타)',struggle]];return P.carry&&!P.carry.th?[...(menu||[]),['내려놓는다',putDown]]:menu}

/* ===== 별빛 병: 다 채운 병마다 한 사람이 하나씩 ===== */
const jarGot=i=>G.jar?.v===line().v&&G.jar.i.includes(i);
function jarTake(o){const v=line().v;if(jarGot(o.i)||evAt(o.i)<GOAL)return;if(G.jar?.v!==v)G.jar={v,i:[]};G.jar.i.push(o.i);add('jar');ding();log('별빛 병을 하나 챙겼다. 가방에서 꺼내 들면 주변이 밝아진다.');toast('별빛 병을 챙겼어요');save();renderUI()}
