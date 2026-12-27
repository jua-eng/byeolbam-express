/* ===== 온천칸: 자판기, 배쓰밤, 구운달걀, 미니 오리 ===== */
const BOMBS={bbr:['#f58aa8','#ffd3e0'],bbl:['#f2cf4a','#fff6c0'],bbs:['#3f9fe0','#c8ecff'],bbg:['#8a6ae0','#ffe58a']},BBT=150e3;
Object.assign(ITEMS,{bbr:['장미 배쓰밤','온천탕에 풀면 물이 분홍빛이 된다'],bbl:['유자 배쓰밤','온천탕에 풀면 물이 노란빛이 된다'],bbs:['바다 배쓰밤','온천탕에 풀면 물이 새파래진다'],bbg:['은하수 배쓰밤','온천탕에 풀면 물빛이 계속 바뀌고 별이 반짝인다'],egg:['구운달걀','머리에 톡 깨서 까먹는 온천 달걀'],eggp:['깐 구운달걀','껍데기를 깐 달걀. 이제 먹을 수 있다'],sikhye:['식혜','밥알이 동동 뜬 온천 음료'],ion:['이온 음료','땀 흘린 뒤에 마시는 시원한 캔']});
const ball8=(a,b,c)=>['..aaaa..','.abbaaa.','abbaaaca','abaacaaa','aaaaaaaa','acaaacaa','.aaaaaa.','..aaaa..'].map(r=>r.replace(/[abc]/g,q=>({a,b,c}[q])));
Object.assign(ICON,{bbr:ball8('p','w','r'),bbl:ball8('y','w','o'),bbs:ball8('b','c','B'),bbg:ball8('V','l','y'),egg:['...nn...','..nnnn..','.nynnnn.','.nynnnn.','nnnnnnnn','nnnnnnnn','.nnnnnn.','..nnnn..'],eggp:['...ww...','..wwww..','.wwwwww.','.wwyyww.','wwyooyww','wwyyyyww','.nknnkn.','..nnnn..'],sikhye:['........','kkkkkkkk','kwwnwwwk','kwnwwnwk','.kwwwwk.','.kkkkkk.','..kkkk..','........'],ion:['..gggg..','.bbbbbb.','.bwwwwb.','.bwBBwb.','.bBBBBb.','.bwwwwb.','.bbbbbb.','..gggg..']});
Object.assign(EAT,{eggp:[20,10,25],sikhye:[5,30,15],ion:[0,10,30]});Object.assign(PRICE,{bbr:4,bbl:4,bbs:4,bbg:8,egg:2});
Object.assign(EMO,{egg1:'톡! 아야…',egg2:'아얏! 내 머리!',bomb:'와, 거품이다!'});

/* 자판기 */
FIX.onsen.push(O('vend','온천 자판기','배쓰밤과 구운달걀, 식혜가 나란히 들어 있다.',442,66,38,58,{act:'vend'}));Object.assign(MC,{vend:'#e8606a',duck:'#ffd75e'});
DRAW.vend=(g,o,t)=>{px(g,0,0,38,56,'#a8323e');px(g,0,0,38,2,'#e8747c');px(g,0,0,2,56,'#d8505a');px(g,36,0,2,56,'#7a2230');px(g,3,4,25,34,'#fff3da');px(g,3,4,25,1,'#ffffff');for(const [y,ks] of [[6,['bbr','bbl','bbs']],[17,['bbg','egg','egg']],[28,['sikhye','ion','ion']]]){ks.forEach((k,i)=>icon(g,k,4+i*8,y));px(g,3,y+9,25,1,'#c9a35a')}px(g,30,7,5,8,'#1c2246');px(g,31,8,3,1+(t/700|0)%3*2,'#8fe0a8');for(let i=0;i<4;i++)px(g,31,18+i*4,3,2,(t/500|0)%4===i?'#ffe58a':'#f2b8c4');px(g,31,35,3,1,'#1a1020');px(g,5,42,22,8,'#4a1420');px(g,7,44,18,4,'#6d2230');px(g,3,56,6,2,'#4a1420');px(g,29,56,6,2,'#4a1420')};
ACT.vend=o=>[['자판기를 본다',()=>open_('vend')],['살펴본다',tell(o.n,'‘배쓰밤은 탕에 하나씩. 달걀은 머리에 하나씩.’이라고 적혀 있다.')]];PT.vend='온천 자판기';
XUI.vend=()=>{const g=el('div','goods');for(const [k,c] of [['bbr',9],['bbl',9],['bbs',9],['bbg',18],['egg',3],['sikhye',5],['ion',5],...enSold('vend').map(k=>[k,ENERGY[k].c]),['dtube',35],['mduck',3]]){const d=el('div'),t=el('div','',`${ITEMS[k][0]}${G.items[k]?` (${G.items[k]}개)`:''}`);d.innerHTML=iconSvg(k);t.append(el('small','',ITEMS[k][1]));d.append(t,btn(`${c}닢에 산다`,()=>{if(G.won<c)return;G.won-=c;add(k);clack(.4);bell(hz(9),.1,.08,.3);save();XUI.vend();renderUI()},'go',G.won<c));if(k==='mduck'){const w=el('div','duo'),b=d.lastChild;b.replaceWith(w);w.append(b,btn(`10마리 ${c*10}닢`,()=>{if(G.won<c*10)return;G.won-=c*10;add(k,10);clack(.4);bell(hz(9),.1,.08,.3);bell(hz(12),.2,.08,.3);save();XUI.vend();renderUI()},'go',G.won<c*10))}g.append(d)}$('pB').replaceChildren(el('p','sub',`가진 은화 ${G.won}닢. 배쓰밤은 온천칸에서 가방을 눌러 푼다. 구운달걀은 손에 들고 머리에 톡 깬 다음 먹는다. 오리 튜브는 온천탕이나 바다마을 바닷가에서 가방을 눌러 띄운다. 미니 오리는 몇 마리든 사서 온천탕에 띄울 수 있다.`),g)};

/* 배쓰밤: 가장 나중에 푼 것이 물빛을 정한다 */
let BB={id:'',k:'',at:0},bbShow=[];
const bombs=()=>Object.keys(BOMBS).filter(k=>G.items[k]),bbA=()=>{const e=Date.now()-BB.at;return BOMBS[BB.k]&&e<BBT?Math.min(1,e/2500,(BBT-e)/20e3):0};
const hueOf=t=>{const L=['#f58aa8','#f2b84a','#6fcf9a','#4aa8e8','#9a7ae8'],q=t/3400%L.length,i=q|0;return mix(L[i],L[(i+1)%L.length],q-i)},bbCol=(t=performance.now())=>BB.k==='bbg'?hueOf(t):BOMBS[BB.k]?.[0]||'#74bfb8';
const rgba_=(h,a)=>`rgba(${[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join()},${a})`;
/* 탕 안에 서 있는 일은 없다: 온천에 몸을 담근 채 나갔다 다시 들어와도 탕 속에 그대로 있는다 */
const inPool=p=>p.x>160&&p.x<400&&p.y>158&&p.y<200;
STEPS.push(()=>{if(G.room!=='onsen')return;if(inPool(P)&&!P.sit&&!P.rid&&!P.yank&&!P.lie&&!P.carry&&!fallen()&&!iced()){P.go=P.fish=null;P.sit={o:'노천 온천탕',at:Date.now(),win:1,bath:1,room:G.room,back:224};P.x=clamp(P.x,167,393);P.y=clamp(P.y,166,196);save();pushPresence(1);renderUI()}
  for(const q of ghosts())if(q.room==='onsen'&&!q.st&&!q.walk&&(!q.o.npc||q.own)&&inPool(q)){q.path=[];q.then=null;q.back=226;gStay(q,16e3,'온천에 몸을 담그는 중','bath','따끈따끈~')}});
/* 지금 탕에서 뜨거나 뿌리는 물에 밴 배쓰밤 종류와 그 색 */
const bbNow=()=>bbA()>.15?BB.k:'',bbHex=k=>k==='bbg'?hueOf(performance.now()):BOMBS[k]?.[0]||'';
function bathTint(){const a=bbA();return a?rgba_(mix('#96ded6',mix(bbCol(),'#ffffff',.2),a),.42+a*.12):'rgba(150,222,214,.4)'}
const bombPick=()=>{const L=bombs();if(L.length===1)return bombDrop(L[0]);say('배쓰밤','어떤 배쓰밤을 풀까?',[...L.map(k=>[`${ITEMS[k][0]} · ${G.items[k]}개`,()=>bombDrop(k)]),['그만둔다',null]])};
function bombDrop(k){if(!G.items[k])return;if(G.room!=='onsen')return toast('온천칸의 온천탕에 풀 수 있어요');add(k,-1);const x=clamp(P.x+P.face*(P.sit?.bath?26:40),172,388),y=P.sit?.bath?clamp(P.y,166,190):176;BB={id:uid(),k,at:Date.now()+350,t:Date.now()};bbFx(P.x,P.y-20,x,y,k);log(`${josa(ITEMS[k][0],'을','를')} 온천탕에 풀었다. 보글보글!`);feel(3,12);if(someF(()=>F.room==='onsen'))nearUp(2);save();pushPresence(1);renderUI()}
function bbFx(x0,y0,x,y,k){bbShow.push({x0,y0,x,y,k,at:performance.now()});for(let i=0;i<7;i++)bell(hz(12+R(12)),.35+i*.13,.035,.15);setTimeout(()=>{if(G.room!=='onsen')return;puff(x,y,'#ffffff',12);puff(x,y,BOMBS[k][0],14)},350)}
PUBS.push(()=>({bb:Date.now()-BB.at<BBT&&BB.t?[BB.id,BB.k,BB.t]:null}));
FRS.push((p,first)=>{const b=Array.isArray(p.bb)?p.bb:null;if(!b||!BOMBS[b[1]])return;const id=str(b[0],12),at=Math.min(Date.now(),num(b[2],0,9e15)+skew);if(id===BB.id||at<=BB.at-400||Date.now()-at>BBT)return;BB={id,k:b[1],at:first||Date.now()-at>4000?at:Date.now()+350};if(!first&&F.room===G.room&&G.room==='onsen'&&Date.now()-at<6000){bbFx(F.x,F.y-20,clamp(F.x+F.f*26,172,388),clamp(F.y,166,190),b[1]);log(`${josa(F.name,'이','가')} ${josa(ITEMS[b[1]][0],'을','를')} 풀었다!`)}});
{const base=DRAW.bath;DRAW.bath=(g,o,t)=>{base(g,o,t);const a=bbA();if(!a)return;const c=bbCol(t),w=o.w-18,h=o.h-21,l=mix(c,'#ffffff',.55),e=(Date.now()-BB.at)/1000;px(g,9,8,w,h,rgba_(c,a*.86));px(g,9,8,w,4,rgba_(mix(c,'#1a1030',.35),a*.8));
  for(let i=0;i<26;i++){const x=12+(i*53+Math.sin(t/800+i)*10)%(w-20),y=16+i*17%(h-14);px(g,x,y,7+i%4*4,1,rgba_(i%3?l:'#ffffff',a*.8))}
  // 바닥에서 올라와 터지는 거품. 처음 30초 동안 가장 많다
  const n=Math.round((e<30?46:26)*a);for(let i=0;i<n;i++){const q=(t/(900+i%5*260)+i*.37)%1,x=14+(i*71)%(w-12)+Math.sin(t/300+i)*2,y=h+4-(i*37%(h-10))-q*7,s=1+i%3;if(q>.88){px(g,x-2,y,1,1,'#fff');px(g,x+s+1,y,1,1,'#fff');continue}px(g,x,y,s+1,s+1,rgba_('#ffffff',.5*a));px(g,x,y,1,1,'#ffffff')}
  // 가장자리에 모인 비누 거품
  for(let i=0;i<40;i++){const top=i%2,x=10+(i*29+Math.sin(t/1400+i)*3)%(w-6),y=top?11+(i%3):h+4-(i%3),s=2+i%3;px(g,x,y,s+1,s,rgba_('#ffffff',.72*a));px(g,x,y+s,s+1,1,rgba_(l,.8*a))}
  for(let i=0;i<14;i++){const q=Math.sin(t/260+i*1.9);if(q<.55)continue;const x=16+(i*83)%(w-16),y=14+i*23%(h-14),v=rgba_(BB.k==='bbg'?['#ffe58a','#ffffff','#ffc2e0'][i%3]:'#ffffff',a);px(g,x,y-2,1,5,v);px(g,x-2,y,5,1,v)}}}

/* 구운달걀: 머리에 톡 깨고 나서 먹는다 */
let myEg=[0,''],egSeen=new Map(),shells=[];
const eggAim=()=>dipAims().map(q=>[q,Math.hypot(q.x-P.x,q.y-P.y)]).filter(q=>q[1]<52).sort((a,b)=>a[1]-b[1])[0]?.[0];
const eggMenu=()=>{const c=eggAim();return[...(c?[[`${aimName(c)} 머리에 톡 깬다 (F)`,()=>eggCrack()]]:[]),[`내 머리에 톡 깬다${c?'':' (F)'}`,()=>eggCrack(1)]]};
function eggFx(x,y){[0,.05].forEach((q,i)=>bell(hz(22-i*6),q,.07,.07));for(let i=0;i<9;i++)shells.push({x:x+(Math.random()-.5)*8,y:y,vx:(Math.random()-.5)*70,vy:-30-Math.random()*40,l:1.1,c:i%3?'#a9784f':'#f6e6cf'})}
function eggCrack(me){if(P.hold?.k!=='egg'||!playable()||!G.items.egg)return;const c=me?null:eggAim();add('egg',-1);add('eggp');P.hold={k:'eggp',n:0,at:0};
  if(c){if(Math.abs(c.x-P.x)>3)P.face=c.x>P.x?1:-1;eggFx(c.x,c.y-44);myEg=[myEg[0]+1,c.f?fOf(c.f).pid:'',Math.round(c.x),Math.round(c.y)];if(c.q)gSay(c.q,pick(['아얏! 내 머리!','톡 소리 났어!','달걀 냄새다…']),2000);else if(c.o)npcSay(c.o,pick(['“아야! 손님, 제 머리는 그릇이 아닙니다.”','“허허, 잘 깨지는군요.”']));if(c.f){setFocus(c.f);withF(c.f,()=>friendUp(1))}log(`${aimName(c)} 머리에 구운달걀을 톡 깼다! 이제 Q로 먹자.`)}
  else{eggFx(P.x,P.y-44);myEg=[myEg[0]+1,G.pid,Math.round(P.x),Math.round(P.y)];emote('egg1');log('내 머리에 구운달걀을 톡 깼다. 이제 Q로 먹자.')}save();pushPresence(1);renderUI()}
PUBS.push(()=>({eg:myEg[0]?myEg:null}));
FRS.push((p,first)=>{const e=Array.isArray(p.eg)?p.eg:[0],n=num(e[0],0,1e9),was=egSeen.get(F.pid)||0;egSeen.set(F.pid,n);if(first||n<=was||F.room!==G.room)return;const me=e[1]===G.pid;eggFx(me?P.x:num(e[2],0,960,F.x),(me?P.y:num(e[3],90,640,F.y))-44);if(me){const nm=F.name;log(`${josa(nm,'이','가')} 내 머리에 구운달걀을 깼다!`);emote('egg2')}});

/* 미니 오리: 탕 안에서 몸으로 밀면 물 위를 떠다닌다. 가장 나중에 민 사람의 것을 모두가 따른다 */
const DK={n:0,x:226,y:178,vx:0,vy:0,f:1,at:0},duckO=O('duck','미니 오리','탕에 떠 있는 손바닥만 한 고무 오리. 물속에서 몸으로 밀면 둥실둥실 떠간다.',DK.x-8,DK.y-10,16,13,{act:'duck',soft:1});FIX.onsen.push(duckO);
ACT.duck=o=>[['꾹 눌러 본다 (꽥꽥)',()=>quack()],['손으로 톡 민다',()=>{duckGo(DK.x>=P.x?1:-1,(Math.random()-.5)*.8,46);log('미니 오리를 톡 밀었다. 둥실.')}],['살펴본다',tell(o.n,o.d)]];
function duckGo(dx,dy,v,quiet){const d=Math.hypot(dx,dy)||1;DK.vx=dx/d*v;DK.vy=dy/d*v*.6;if(Math.abs(DK.vx)>4)DK.f=DK.vx>0?1:-1;if(quiet)return;const n=Date.now();if(n-DK.at<160)return;DK.at=n;DK.n++;puff(DK.x-DK.f*7,DK.y,'#e6fbf5',3);pushPresence(1)}
/* 꽥꽥: 오리를 누르면 난다. 친구가 누른 소리도 들린다 */
let qkN=0,qkAt=0;const qkSeen=new Map();const JTQ=8;JT[JTQ]=['꽥꽥!','#ffe58a'];
function quackSnd(){if(!ac)return;for(const [d,f] of [[0,560],[.19,500]]){const n=ac.currentTime+d,o=ac.createOscillator(),b=ac.createBiquadFilter(),b2=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f*.8,n);o.frequency.linearRampToValueAtTime(f,n+.03);o.frequency.exponentialRampToValueAtTime(f*.62,n+.15);b.type='bandpass';b.Q.value=2.4;b.frequency.setValueAtTime(1050,n);b.frequency.linearRampToValueAtTime(1700,n+.05);b.frequency.linearRampToValueAtTime(900,n+.15);b2.type='lowpass';b2.frequency.value=3200;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(.3,n+.012);g.gain.setValueAtTime(.26,n+.09);g.gain.linearRampToValueAtTime(0,n+.165);o.connect(b);b.connect(b2);b2.connect(g);g.connect(sfx);o.start(n);o.stop(n+.18)}}
function quackFx(){qkAt=Date.now();quackSnd();judge(()=>({x:DK.x,y:DK.y+26}),JTQ,0);puff(DK.x,DK.y,'#e6fbf5',4)}
function quack(){if(Date.now()-qkAt<220)return;qkN++;quackFx();feel(0,1);pushPresence(1)}
const quackAt=(x,y)=>{if(G.room!=='onsen'||Math.abs(x-DK.x)>13||y<DK.y-15||y>DK.y+7)return false;quack();return true};
PUBS.push(()=>({qk:qkN}));
FRS.push((p,first)=>{const n=num(p.qk,0,1e9),was=qkSeen.get(F.pid)||0;qkSeen.set(F.pid,n);if(!first&&n>was&&F.room===G.room&&G.room==='onsen')quackFx()});
let dkL=[0,0];
STEPS.push(dt=>{const s=Math.min(.05,dt/1000);if(G.room==='onsen'&&P.sit?.bath){const dx=DK.x-P.x,dy=DK.y-P.y;if(Math.abs(dx)<20&&Math.abs(dy)<9){if(Math.hypot(P.x-dkL[0],P.y-dkL[1])>.15)duckGo(dx||P.face,dy*1.4,56);else if(Math.abs(dx)<14)duckGo(dx||1,dy,14,1)}}dkL=[P.x,P.y];
  DK.x+=DK.vx*s;DK.y+=DK.vy*s;const q=Math.exp(-s*.85);DK.vx*=q;DK.vy*=q;if(DK.x<172||DK.x>390){DK.x=clamp(DK.x,172,390);DK.vx*=-.7;DK.f=DK.vx>0?1:-1}if(DK.y<160||DK.y>196){DK.y=clamp(DK.y,160,196);DK.vy*=-.7}duckO.x=Math.round(DK.x)-8;duckO.y=Math.round(DK.y)-10});
PUBS.push(()=>({dk:DK.n?[DK.n,Math.round(DK.x),Math.round(DK.y),Math.round(DK.vx),Math.round(DK.vy)]:null}));
FRS.push(p=>{const d=Array.isArray(p.dk)?p.dk:null;if(!d)return;const n=num(d[0],0,1e9);if(n<=DK.n)return;DK.n=n;DK.x=num(d[1],172,390,226);DK.y=num(d[2],160,196,178);DK.vx=num(d[3],-90,90);DK.vy=num(d[4],-90,90);if(Math.abs(DK.vx)>4)DK.f=DK.vx>0?1:-1});
{const base=pour;pour=function(x,y,f,x1,y1,up,wc){base(x,y,f,x1,y1,up,wc);if(G.room==='onsen'&&Math.abs(x1-DK.x)<30&&Math.abs(y1-DK.y)<22)setTimeout(()=>duckGo(DK.x-x||f,DK.y-y,58,1),DIPFLY)}}
DRAW.duck=(g,o,t)=>{const b=Math.round(Math.sin(t/520)),r=clamp(DK.vx/200,-.16,.16)+Math.sin(t/800)*.04;px(g,-1,11+b,18,1,'rgba(255,255,255,.45)');g.save();g.translate(8,10+b);if(DK.f<0)g.scale(-1,1);g.rotate(r*DK.f);{const q=Date.now()-qkAt;if(q<380){const s=Math.sin(q/380*TAU)*.28;g.scale(1+s,1-s)}}
  rowsAt(g,-7,-10,['.......ooo....','......oylyo...','......oyykyrr.','......oyyyyRR.','oo....opyyyo..','oyo..oyyyyo...','oyyooyyyyyyo..','oylyyyyyyyyo..','.oyyddddyyyo..','.odyyyyyyddo..','..oooooooo....'],{o:'#8a5a18',y:'#ffd75e',l:'#fff0a8',d:'#e0a62e',k:'#2a2020',r:'#f08a3c',R:'#c8602a',p:'#ffb0a0'});px(g,-6,0,12,1,'rgba(255,255,255,.75)');g.restore()};

/* 물건과 사람 위에 덧그리는 것: 배쓰밤이 날아가는 모습, 달걀 껍데기, 별빛 옷의 불빛 */
let shT=0;
function funDraw(g,t,r){const dt=Math.min(.05,(t-shT)/1000);shT=t;
  bbShow=bbShow.filter(b=>t-b.at<350);if(r==='onsen')for(const b of bbShow){const q=(t-b.at)/350;icon(g,b.k,b.x0+(b.x-b.x0)*q-4,b.y0+(b.y-b.y0)*q-Math.sin(q*Math.PI)*22-4)}
  shells=shells.filter(s=>(s.l-=dt)>0);for(const s of shells){s.vy+=220*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;px(g,s.x,s.y,3,2,s.c)}
  const lit=(look,p,f,on)=>{if(on&&OUTFITS[look.o]?.lit&&p)glow(g,Math.round(p.x)-f*10,p.y-8,30,'#e6f56a',.45+.3*Math.sin(t/420+p.x*.05))};lit(G.look,P,P.face,!P.lie&&!P.sit?.bath);eachF(()=>!igHidF()&&lit(F.look,Fpos,F.f,!F.p.lie&&F.p.st!==2));for(const q of ghosts())if(q.room===r)lit(q.o.look,q,q.f,q.st!=='lie'&&q.st!=='bath')}
