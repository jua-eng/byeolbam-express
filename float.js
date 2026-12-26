/* ===== 물놀이: 업은 친구를 온천에 던져 넣기, 물에 띄우고 타는 오리 튜브 ===== */

/* ---------- 온천에 던져 넣기 ---------- */
const BATHX=[176,216,256,304,344,384],BFT=620,bfLast={},bfOn={};
Object.assign(EMO,{splash:'푸하! 던지기 있어?'});
const inBathX=()=>[P.sit?.bath?P.x:0,...crew.filter(c=>fOf(c).room===G.room&&fOf(c).p.st===2).map(c=>fOf(c).x),...ghosts().filter(q=>q.room===G.room&&q.st==='bath').map(q=>q.x)].filter(Boolean);
/* 바라보는 쪽 앞자리 가운데 비어 있는 곳 */
function bathSpot(){const B=inBathX(),x=P.x+P.face*60;return BATHX.map((q,i)=>[i,Math.abs(q-x)+(B.some(b=>Math.abs(b-q)<24)?500:0)]).sort((a,b)=>a[1]-b[1])[0][0]}
function bathThrow(){const c=P.carry;if(!c||c.th||G.room!=='onsen')return;const i=bathSpot(),x=BATHX[i],nm=carryN();
  if(c.g){const q=c.g;P.carry=null;bfSeen(q.o.pid,rideAt(back(P,0),P));q.path=[];q.then=q.next=null;q.x=x;q.y=184;q.f=x<280?1:-1;q.back=226;gStay(q,20e3,'온천에 몸을 담그는 중','bath','으아악!');setTimeout(()=>{if(q.st==='bath')gSay(q,pick(['푸하! 앗, 뜨거!','어푸어푸!','두고 봐!','…따뜻하네']),2400)},BFT+700)}
  else{if(!withF(carryC(),carryF))return;c.i=i;c.th=Date.now();setFocus(carryC());withF(carryC(),()=>friendUp(1))}
  P.face=x>P.x?1:-1;bell(hz(14),0,.09,.25);bell(hz(4),.3,.09,.4);log(`${josa(nm,'을','를')} 온천에 휙 던졌다! 풍덩!`);pushPresence(1);renderUI()}
function bathIn(x,y){P.lie=P.fish=P.go=null;P.hold&&!P.hold.n&&(P.hold=null);keys.clear();P.sit={o:'노천 온천탕',at:Date.now(),win:1,bath:1,mv:1,room:G.room,back:224};P.x=clamp(x,167,393);P.y=clamp(y,166,196)}
/* 내가 던져졌을 때 */
function bathFall(i){const n=F.name;bathIn(BATHX[i]??256,184);P.face=P.x<280?1:-1;log(`${josa(n,'이','가')} 온천에 던졌다! 풍덩!`);toast(`${josa(n,'이','가')} 온천에 던졌어요!`);setTimeout(()=>{if(on&&P.sit?.bath)emote('splash')},BFT);save();pushPresence(1);renderUI()}
{const base=ACT.bath;ACT.bath=o=>P.carry&&!P.carry.th?[[`${josa(carryN(),'을','를')} 온천에 던져 넣는다`,bathThrow]]:base(o)}
/* 등에 업혀 있던 사람이 곧바로 탕에 있으면 던져진 것이다: 날아가는 모습을 누구 화면에서나 그린다 */
const bfSeen=(pid,p)=>{bfLast[pid]={x:p.x,y:p.y,at:Date.now()}};
function bfNow(pid){const n=Date.now(),a=bfLast[pid];if(a){delete bfLast[pid];if(n-a.at<450)bfOn[pid]={at:n,x:a.x,y:a.y,h:a.h}}const b=bfOn[pid];if(!b)return null;if(n-b.at<BFT)return b;delete bfOn[pid];b.end=1;return b}
function bigSplash(x,y,c){puff(x,y-4,'#ffffff',26);puff(x-10,y-2,c||'#bfeee6',18);puff(x+10,y-2,c||'#bfeee6',18);[0,.05,.12].forEach((q,i)=>bell(hz(-9+i*7),q,.09,.3));clack(.4);spl.push({x,y,at:performance.now()})}
let spl=[];
function bfDraw(g,sp,x,y,f,b){if(b.end){bigSplash(x,y,bbA()>.15?bbCol():'');if(Math.hypot(DK.x-x,DK.y-y)<70)duckGo(DK.x-x||1,DK.y-y,64,1);return}
  const q=(Date.now()-b.at)/BFT,X=b.x+(x-b.x)*q,Y=b.y+(y-b.y)*q-Math.sin(q*Math.PI)*(b.h||46);g.save();g.translate(Math.round(X),Math.round(Y-20));g.rotate(q*TAU*1.25*(x>b.x?1:-1));drawChar(g,sp,0,20,f,1,{noShadow:1});g.restore()}
/* 물에 떨어진 자리에 퍼지는 물결과 솟는 물기둥 */
{const base=funDraw;funDraw=function(g,t,r){base(g,t,r);spl=spl.filter(s=>t-s.at<900);for(const s of spl){const q=(t-s.at)/900;g.lineWidth=1.5;for(const d of [0,.22]){const k=q-d;if(k<0)continue;g.strokeStyle=`rgba(255,255,255,${.8*(1-q)})`;g.beginPath();g.ellipse(s.x,s.y+3,8+k*44,3+k*12,0,0,TAU);g.stroke()}
  if(q<.45)for(let i=-4;i<=4;i++){const h=Math.sin(q/.45*Math.PI)*(30-Math.abs(i)*5);px(g,s.x+i*4,s.y-h,3,h,i%2?'rgba(255,255,255,.8)':'rgba(200,240,236,.8)')}}}}

/* ---------- 오리 튜브 ----------
   G.tube: 내가 물에 띄운 튜브 {r:방, v:역, x, y, f}. 가방에서 하나 빠지고, 회수하면 돌아온다.
   타는 사람은 P.sit.tub에 튜브 주인의 pid를 둔다. 누가 타고 있으면 튜브는 탄 사람을 따라간다 */
ITEMS.dtube=['오리 튜브','온천이나 바다에 띄우고 탄다'];PRICE.dtube=10;MC.dtube='#ffd75e';
ICON.dtube=['...yyy..','...ykyoo','...yyy..','.yyyyyy.','yyOOOOyy','yOnnnnOy','yyOOOOyy','.yyyyyy.'];
const SEAR=[22,938,444,622],TBR=[184,376,168,186];
const onSea=(x,y)=>line().k===2&&!line().moving&&y>432&&x>4&&x<VW-4&&!onPier(x,y);
/* 튜브가 떠 있을 수 있는 자리 */
const tubeOk=(x,y)=>G.room==='onsen'?x>=TBR[0]&&x<=TBR[1]&&y>=TBR[2]&&y<=TBR[3]:x>=SEAR[0]&&x<=SEAR[1]&&y>=SEAR[2]&&y<=SEAR[3]&&!(x>DECK[0]-26&&x<DECK[0]+DECK[2]+26&&y>DECK[1]-10)&&!(x>250&&x<372&&y>486)&&!(x>WHX-129&&x<WHX+129&&y>484); // 끝의 둘은 잠수 가게 뒤와 고래 분수 자리
const around=(x,y,ok,R_=360)=>{if(ok(x,y))return[x,y];for(let r=4;r<R_;r+=4)for(let i=0;i<32;i++){const a=i/32*TAU,X=x+Math.cos(a)*r,Y=y+Math.sin(a)*r;if(ok(X,Y))return[X,Y]}return null};
/* 내려설 뭍: 내린 뒤에도 튜브에 손이 닿는 물가여야 한다 */
const landAt=(x,y)=>around(x,y,(a,b)=>a>16&&a<VW-16&&b>140&&b<SEAR[3]&&!solid(a,b)&&(b<424||onPier(a,b))&&!!around(a,b,tubeOk,45));
const tubeOf=q=>typeof q?.tu==='string'?q.tu.slice(0,16):'';
/* 지금 이 방에 떠 있는 튜브들 */
function tubeList(){const L=[],here_=(r,v)=>r===G.room&&(r!=='st'||v===line().v);if(G.tube&&here_(G.tube.r,G.tube.v))L.push({by:G.pid,name:G.name,...G.tube});
  eachF(()=>{const b=F.p.tb;if(!Array.isArray(b)||!here_(b[0],num(b[1],-9,9e9)))return;L.push({by:F.pid,name:F.name,r:b[0],x:num(b[2],0,VW,280),y:num(b[3],0,700,180),f:b[4]<0?-1:1})});return L}
const tubeRider=by=>P.sit?.tub===by?G.name:(c=>c?fOf(c).name:'')(findF(()=>here()&&F.p.st===1&&tubeOf(F.p)===by));
const tubeNm=q=>q.by===G.pid?'내 오리 튜브':`${q.name}의 오리 튜브`;
const tubeOb=q=>O('dtube',tubeNm(q),'커다란 오리 튜브가 물 위에 둥실둥실 떠 있다.',Math.round(q.x)-22,Math.round(q.y)-16,44,24,{act:'dtube',soft:1,by:q.by,f:q.f,tx:q.x,ty:q.y,rch:P.carry?-99:36});
{const base=objs;objs=function(r=G.room){const a=base(r);if(on&&r===G.room&&(r==='onsen'||r==='st'))for(const q of tubeList())if(!tubeRider(q.by))a.push(tubeOb(q));return a}}
function tubePut(){if(G.tube)return toast('튜브는 하나만 띄울 수 있어요. 먼저 회수해 주세요');if(!G.items.dtube||P.carry||P.rid)return;let p=null;
  if(G.room==='onsen')p=[clamp(P.x+P.face*(P.sit?.bath?40:0),TBR[0],TBR[1]),P.sit?.bath?clamp(P.y,TBR[2],TBR[3]):TBR[3]];
  else if(G.room==='st'&&line().k===2){if(P.y<330)return toast('바닷가나 나무다리로 가서 띄워 주세요');p=around(P.x,P.y,tubeOk)}
  if(!p)return toast('온천탕이나 바다마을 바다에 띄울 수 있어요');
  tipAt('');add('dtube',-1);G.tube={r:G.room,v:line().v,x:Math.round(p[0]),y:Math.round(p[1]),f:P.face};puff(p[0],p[1],'#ffffff',14);puff(p[0],p[1],'#ffd75e',8);bell(hz(2),0,.08,.25);bell(hz(9),.1,.08,.3);log('오리 튜브를 물에 띄웠다. 가까이 가서 E를 누르면 올라탄다. 가방에서 언제든 회수할 수 있다.');save();pushPresence(1);renderUI()}
function tubeBack(why){if(!G.tube)return;const t=G.tube,see=t.r===G.room;if(P.sit?.tub===G.pid)tubeOff();G.tube=null;add('dtube');if(see)puff(t.x,t.y,'#ffd75e',14);bell(hz(9),0,.07,.2);bell(hz(4),.08,.07,.25);log(why||'오리 튜브를 회수해서 가방에 넣었다.');save();pushPresence(1);renderUI()}
function tubeOn(by){const q=tubeList().find(q=>q.by===by);if(!q||P.carry||P.rid)return;const w=tubeRider(by);if(w)return toast(`${josa(w,'이','가')} 타고 있어요`);
  P.fish=P.go=P.lie=null;keys.clear();P.sit={o:tubeNm(q),at:Date.now(),tub:by,room:G.room,seen:Date.now()};P.x=q.x;P.y=q.y;P.face=q.f;P.tvx=P.tvy=0;puff(q.x,q.y+4,'#ffffff',12);bell(hz(7),0,.08,.2);bell(hz(12),.08,.07,.25);log(`${q.by===G.pid?'오리 튜브':tubeNm(q)}에 올라탔다. 둥실둥실~`);save();pushPresence(1);renderUI()}
/* 내리기: 온천에서는 탕 속으로, 바다에서는 가장 가까운 뭍으로 */
function tubeOff(why){const s=P.sit;if(!s?.tub)return;P.sit=null;if(G.room==='onsen'){if(s.tub===G.pid&&G.tube)G.tube.x=Math.round(clamp(P.x+(P.x<280?34:-34),TBR[0],TBR[1]));bathIn(P.x,P.y);puff(P.x,P.y,'#e6fbf5',14);log(why||'튜브에서 탕 속으로 퐁당 내려왔다.')}
  else{const l=landAt(P.x,P.y)||[412,574],w=around(l[0],l[1],tubeOk);if(s.tub===G.pid&&G.tube&&w)Object.assign(G.tube,{x:Math.round(w[0]),y:Math.round(w[1])});puff(P.x,P.y,'#ffffff',12);[P.x,P.y]=l;if(why){P.wet=Date.now()+WETT;puff(P.x,P.y-20,'#bfe9f5',14)}log(why||'튜브를 물가에 대고 내렸다.')}
  bell(hz(4),0,.07,.25);save();pushPresence(1);renderUI()}
{const base=standUp;standUp=function(){return P.sit?.tub?tubeOff():base()}}
function tubeMove(dx,dy,dt){const s=dt/1000,sea=G.room!=='onsen',n=Math.hypot(dx,dy)||1,A=P.sit.tub===SWM?120:sea?190:150,k=Math.exp(-s*1.7);P.tvx=((P.tvx||0)+dx/n*A*s)*k;P.tvy=((P.tvy||0)+dy/n*A*.75*s)*k;if(Math.abs(dx)>.2)P.face=dx>0?1:-1;
  const x=P.x+P.tvx*s,y=P.y+P.tvy*s;if(tubeOk(x,P.y))P.x=x;else P.tvx*=-.5;if(tubeOk(P.x,y))P.y=y;else P.tvy*=-.5;const v=Math.hypot(P.tvx,P.tvy);if(v>16&&(P.twv=(P.twv||0)+dt)>150){P.twv=0;puff(P.x-Math.sign(P.tvx||1)*24,P.y+6,'#ffffff',2)}}
/* 물을 누르면 그쪽으로 떠간다. 탕 속에서는 튜브를 눌러 올라탄다 */
function tubeClick(o,x,y){if(o?.act==='dtube'&&P.sit?.bath){if(Math.hypot(o.tx-P.x,o.ty-P.y)<90)tubeOn(o.by);else toast('튜브에 조금 더 가까이 가 주세요');return true}if(!P.sit?.tub||P.hold?.k==='dipper')return false;
  if(o&&(o.act==='friend'||o.gh)&&Math.hypot(o.x+o.w/2-P.x,(o.y+o.h-P.y)*1.3)<DIPR){tubSplash(o);return true}
  const p=G.room==='onsen'?[clamp(x,TBR[0],TBR[1]),clamp(y,TBR[2],TBR[3])]:around(x,y,tubeOk);if(p)P.go={pts:[p],x:p[0],y:p[1],o:null,t:0};return true}
ACT.dtube=o=>{const w=tubeRider(o.by);return[...(w?[]:[['튜브에 올라탄다',()=>tubeOn(o.by)]]),...(o.by===G.pid?[['튜브를 회수한다',()=>tubeBack()]]:[]),['살펴본다',tell(o.n,'빵빵하게 부푼 노란 튜브. 오리가 씩 웃고 있다.')]]};
MENUS.push(m=>{if(P.sit?.tub)return[['물을 뿌린다 (F)',()=>tubSplash()],[P.sit.tub===SWM?'뭍으로 올라간다 (E)':'튜브에서 내린다 (E)',standUp],...(P.sit.tub===G.pid?[['튜브를 회수한다',()=>tubeBack()]]:[]),...(P.hold?m||[]:[]).filter(q=>q[0]!=='일어난다')];
  if(P.sit?.bath){const q=tubeList().find(q=>!tubeRider(q.by)&&Math.hypot(q.x-P.x,q.y-P.y)<90);if(q)return[...(m||[]),[`${tubeNm(q)}에 올라탄다`,()=>tubeOn(q.by)]]}return m});
{const base=use;use=function(k){return k==='dtube'?tubePut():base(k)}}
function tubeSlot(){const b=btn('',()=>{if(on&&!S.busy)tubeBack()},'on');b.innerHTML=iconSvg('dtube');b.append(el('b','','↩'));b.setAttribute('aria-label','물에 띄운 오리 튜브 회수하기');b.onpointerenter=e=>tipAt('물에 띄운 오리 튜브: 클릭하면 회수한다',e);b.onpointerleave=()=>tipAt('');return b}
function tubeRow(){const d=el('div','it');d.innerHTML=iconSvg('dtube');d.append(el('span','','오리 튜브 (띄움)'),btn('회수',()=>tubeBack()),el('span'));return d}
let tubeN='';
STEPS.push(()=>{const T=G.tube,n=Date.now();if(T){if(T.r==='st'&&(line().moving||line().v!==T.v))tubeBack('역을 떠나기 전에 오리 튜브를 챙겨 가방에 넣었다.');
    else if(P.sit?.tub===G.pid)Object.assign(T,{x:Math.round(P.x),y:Math.round(P.y),f:P.face});
    else{const c=findF(()=>F.room===T.r&&F.p.st===1&&tubeOf(F.p)===G.pid);if(c)Object.assign(T,{x:num(fOf(c).x,0,VW,T.x),y:num(fOf(c).y,0,700,T.y),f:fOf(c).f<0?-1:1})}}
  const s=P.sit;if(s?.tub&&s.tub!==G.pid&&s.tub!==SWM){const c=byPid(s.tub),q=c&&withF(c,()=>Array.isArray(F.p.tb)&&F.p.tb[0]===G.room);if(q)s.seen=n;else if(n-s.seen>900)return tubeOff(c?'주인이 튜브를 회수했다! 풍덩!':'튜브 주인이 떠나서 물에 풍덩 빠졌다.');}
  // 두 사람이 동시에 올라탔으면 한 사람만 남는다
  if(s?.tub&&s.tub!==SWM&&n-s.at<4000){const c=findF(()=>here()&&F.p.st===1&&tubeOf(F.p)===s.tub&&F.pid<G.pid);if(c)return tubeOff(`${josa(fOf(c).name,'이','가')} 먼저 올라탔다. 풍덩!`)}
  if(P.sit?.bath){const k=tubeList().filter(q=>!tubeRider(q.by)&&Math.hypot(q.x-P.x,q.y-P.y)<90).map(q=>q.by).join();if(k!==tubeN){tubeN=k;renderUI()}}
  if(s?.tub&&G.room==='onsen'){const dx=DK.x-P.x,dy=DK.y-P.y;if(Math.abs(dx)<32&&Math.abs(dy)<11&&Math.hypot(P.tvx||0,P.tvy||0)>10)duckGo(dx||P.face,dy,52)}
  if(s?.tub&&n-(s.cm||s.at)>4000){s.cm=n;feel(G.room==='onsen'?2:0,2)}});
PUBS.push(()=>({tb:G.tube?[G.tube.r,G.tube.v,G.tube.x,G.tube.y,G.tube.f]:null,tu:P.sit?.tub||0}));
/* 껐다 켜면 띄워 둔 튜브는 가방으로 돌아오고, 바다 위에 있었으면 뭍에 선다 */
{const base=begin;begin=function(){base();if(G.tube){G.tube=null;add('dtube');save();renderUI()}if(G.room==='st'&&line().k===2&&!P.lie&&solid(P.x,P.y)){const l=landAt(P.x,P.y);if(l)[P.x,P.y]=l}}}

/* 그림: 뒤쪽 고리, 사람, 앞쪽 고리 차례로 겹친다 */
let tubeC=null;
function tubeArt(){if(tubeC)return tubeC;const mk=front=>{const c=mkc(76,46),g=c.getContext('2d'),X=32,Y=30,Q='#8a5a18',y_='#ffd75e',L='#fff0a8',D='#e8b23a',d='#c98a24';
    const inn=(x,y,rx,ry,o)=>(x/rx)**2+((y-o)/ry)**2<=.99,ring=(x,y)=>{for(let k=0;k<=6;k++)if(inn(x,y,24,9,k))return!inn(x,y,13,4,-1);return false};
    const hole=(x,y)=>inn(x,y,13,4,-1);
    // 가운데는 뚫려 있지 않고 폭신한 방석으로 막혀 있다. 사람 뒤에 놓이게 뒤쪽 그림에 함께 찍는다
    if(!front)for(let y=-6;y<=4;y++)for(let x=-14;x<=14;x++)if(hole(x,y))px(g,X+x,Y+y,1,1,!hole(x,y-1)?d:!hole(x-1,y)||!hole(x+1,y)||!hole(x,y-2)?D:y>0&&Math.abs(x)<8?L:'#ffe58a');
    for(let y=-12;y<=18;y++)for(let x=-26;x<=26;x++){if(!ring(x,y)||front!==(y>0))continue;const by=(a,b)=>!ring(a,b)&&hole(a,b),rim=by(x-1,y)||by(x+1,y)||by(x,y-1)||by(x,y+1);if(rim){px(g,X+x,Y+y,1,1,y>0?L:D);continue}const edge=!ring(x-1,y)||!ring(x+1,y)||!ring(x,y-1)||!ring(x,y+1);px(g,X+x,Y+y,1,1,edge?Q:y>10?d:y>7?D:y<-5||y>1&&y<4&&Math.abs(x)<19?L:y_)}
    if(front){// 날개와 꼬리, 머리
      rowsAt(g,X-10,Y+4,['.ooooooo..','oDDDDDDDoo','.oDDDDDDo.','..oooooo..'],{o:Q,D:'#ffe58a'});
      rowsAt(g,X-29,Y-7,['oo.......','oyoo.....','oyyyoo...','.oyyyyooo','.oyyyyyyy','..oyyyyyy','...oyyyyy','....yyyyy','....yyyyy'],{o:Q,y:y_});
      rowsAt(g,X+12,Y-20,['.....ooooooo.....','...oolllyyyyoo...','..ollyyyyyyyyyo..','.olyyyyyyyyyyyo..','.olyyyyykkyykkyo.','.oyyyyyykwyykwyo.','.oyyyyyyyyyyyyrrr','.oyyyyypprrrrrrrr','.odyyyypprRRRRRr.','..odyyyyyyrrrro..','...oddyyyyyyyo...','...oyyyyyyyyo....','...oyyyyyyyyo....','..oyyyyyyyyyo....','..odyyyyyyyyo....','..oyyyyyyyyyo....','.oyyyyyyyyyyo....','oyyyyyyyyyyyo....','yyyyyyyyyyyyo....','yyyyyyyyyyyyo....','.yyyyyyyyyyyo....','..yyyyyyyyyyo....','...yyyyyyyyyo....'],{o:Q,y:y_,l:L,d:D,k:'#2a2020',w:'#ffffff',r:'#f08a3c',R:'#c8602a',p:'#ffb0a0'})}return c};return tubeC=[mk(false),mk(true)]}
function tubeDraw(g,x,y,f,t,mid){const [A,B]=tubeArt(),b=Math.round(Math.sin(t/680+x*.02)*1.4);px(g,x-30,y+13,60,2,'rgba(20,60,90,.18)');for(let i=0;i<3;i++){const w=Math.sin(t/520+i*2)*3;px(g,x-34+i*4-w,y+11+i*2,20,1,'rgba(255,255,255,.55)');px(g,x+12-i*3+w,y+11+i*2,22,1,'rgba(255,255,255,.55)')}
  const lay=c=>{g.save();g.translate(Math.round(x),Math.round(y+b));if(f<0)g.scale(-1,1);g.drawImage(c,-32,-30);g.restore()};lay(A);mid?.(b);lay(B);px(g,x-20,y+b+14,40,1,'rgba(255,255,255,.75)')}
DRAW.dtube=(g,o,t)=>tubeDraw(g,22,16,o.f,t);
function tubeRide(g,sp,x,y,f,t,o,look,held){x+=wadeX(o,t);const skin=SKINS[look.s][1];tubeDraw(g,x,y,f,t,b=>{g.save();g.beginPath();g.rect(x-34,y-70,68,76+b);g.clip();drawChar(g,sp,x-f*3,y+7+b,f,t,{noShadow:1,sq:pokeSq(o.pid),wade:1,dance:o.dance,sleep:cryOn(o.pid)});g.restore();pokeMark(g,x-f*3,y+7+b,o.pid)});const X=x-f*3,Y=y+4;
  if(o.blush){px(g,X-11,Y-13,5,2,'rgba(240,96,96,.8)');px(g,X+7,Y-13,5,2,'rgba(240,96,96,.8)')}if(o.show)showDraw(g,X,Y,t,o.show,skin);else if(o.cheer)cheerDraw(g,X,Y,o.pid,skin,t);else if(!toolDraw(g,X,Y,f,o,look,t)&&o.hold)held(X,Y,f,o.hold,look);if(o.wet)wetDraw(g,X,Y,t)}
