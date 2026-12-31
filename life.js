/* 식당칸 웨이터와 주문, 딜러의 진열장과 순간이동 시계, 큰 지도, 접속하지 않은 친구 캐릭터의 하루 */
Object.assign(ICON,{crab:['.r....r.','rr....rr','.r.kk.r.','.rrrrrr.','rrorrorr','.rrrrrr.','r.r..r.r','........'],
  pasta:['..n.....','...n....','..yryy..','.yyrryy.','yyrGyryy','wwwwwwww','.wwwwww.','........'],carbo:['.....n..','....n...','..yyyy..','.ywyoyy.','yyoywyyy','wwwwwwww','.wwwwww.','........'],steak:['........','..nnnn..','.nknkpn.','nknknnpn','nnknnnnn','wwwGGoww','.wwwwww.','........'],
  pizza:['yyyyyyyy','nyryyryn','.yyyGyy.','.nyryyn.','..yyry..','..nyyn..','...yy...','...n....'],omrice:['........','..yyyy..','.yyrryy.','yyyrryyy','yyyyyyyy','wwwwwwGG','.wwwwww.','........'],burger:['..oooo..','.owoowo.','oooooooo','GGGGGGGG','nnnnnnnn','yyyyyyyy','oooooooo','.oooooo.'],
  soup:['..w..w..','...w..w.','........','nyyyyyyn','nnnnnnnn','.nnnnnn.','..nnnn..','........'],pudding:['........','..nnnn..','.nnnnnn.','.yyyyyy.','.ywyyyy.','yyyyyyyy','wwwwwwww','........'],sundae:['...r....','..wwww..','.wppppw.','.pwwwwp.','.bppppb.','..bwwb..','...bb...','..bbbb..'],
  coffee:['..w.w...','...w.w..','........','wnnnnnw.','wwwwwwww','wwwwww.w','.wwwwww.','wwwwwwww'],juice:['.....r..','....r...','.wwwwww.','.woooow.','.wooyow.','.woooow.','.woooow.','..wwww..'],milktea:['....k...','....k...','.wwwwww.','.wnnnnw.','.wooonw.','.wnnnnw.','.wknkkw.','..wwww..'],
  rose:['..rr....','.rrrr...','.rprr...','..rr....','...G.G..','.GGGG...','...G....','...G....'],choco:['........','.r....r.','..rrrr..','nnnrrnnn','nknrrnkn','nnnrrnnn','nknrrnkn','nnnnnnnn'],bear:['.nn..nn.','.nnnnnn.','.nknnkn.','.nnkknn.','..nnnn..','.nnyynn.','nnnyynnn','.nn..nn.'],orgel:['.....y..','...yyyy.','.....y.y','nnnnnnn.','nyyyyyn.','nywywyn.','nnnnnnn.','.n...n..'],
  petfood:['...rr...','..rrrr..','.wwwwww.','.wnnnnw.','.wnwwnw.','.wnnnnw.','.wwwwww.','........'],warp:['...yy...','..yyyy..','.ywwwwy.','ywwkwwwy','ywwkkkwy','ywwwwwwy','.ywwwwy.','..yyyy..'],tamad:['...pp...','..pppp..','.pkkkkp.','ppkGGkpp','ppkGGkpp','ppkkkkpp','.pypypy.','..pppp..'].map(r=>r.slice(0,8))});
Object.assign(PAL,{e:'#7a4a2a'});
/* 구운 생선 그림: 물고기 그림을 노릇하게 */
RECIPES.forEach((r,i)=>{if(!r[1].includes(',')&&FISHES.includes(r[1]))ICON['dish'+i]=['octopus','starfish','crab'].includes(r[1])?ICON[r[1]].map((q,y)=>y===7?'wwwwwwww':[...q].map((c,x)=>c==='.'||c==='k'?c:x%3===1&&y>1?'e':y<4?'n':'o').join('')):['........','..nnnn.n','.nenennn','nkneneno','.oooooon','..ooo..o','wwwwwwww','.wwwwww.'];else if(r[0]==='모둠 생선구이')ICON['dish'+i]=['..nn..n.','.nenenn.','..nn..n.','.oo..o..','oenoeoo.','.oo..o..','wwwwwwww','.wwwwww.'];else if(r[1].startsWith('crab'))ICON['dish'+i]=r[1]==='crab,salt'?ICON.crab.map((q,y)=>y===7?'wwwwwwww':q):ICON['dish'+i]});

/* 꿀 바른 요리: 바탕 그림 위에 꿀이 흘러내린다 */
const HONEYED={toast:['........','.nnnnnn.','nyyOyyyn','nyOyyOyn','noyOyoon','noooyoon','.no.noo.','wwwwwwww'],fish:['........','..yOyy.n','.yOyyOyn','nkyyOynO','.OoyOoyy','..oyo..o','wwyywwww','.wwwwww.'],veg:null};
RECIPES.forEach((r,i)=>{if(i<HONEY0)return;const k=r[1].split(',').find(q=>q!=='honey')||'honey';ICON['dish'+i]=k==='honey'||['salt','lav','straw','berry','snow'].includes(k)?HONEYED.toast.map((q,y)=>y===1&&k!=='honey'?({straw:'.nrnnrn.',lav:'.nVnnVn.',snow:'.nwwwwn.',salt:'.nwnwnn.',berry:'.nrnnrn.'})[k]:q):FISHES.includes(k)&&!['octopus','starfish','crab'].includes(k)?HONEYED.fish:ICON[k]?ICON[k].map((q,y)=>y===7?'wwwwwwww':[...q].map((c,x)=>c==='.'||c==='k'?c:y<2||x%3===1&&y<5?(x+y)%3?'y':'O':c).join('')):HONEYED.toast});

/* ===== 식당칸 주문 ===== [이름, 값, [온기, 여유, 기운], 설명] */
const CARTE={pasta:['토마토 파스타',17,[20,12,30],'바질을 얹은 새콤한 파스타'],carbo:['크림 스파게티',19,[25,15,30],'베이컨과 노른자, 후추 듬뿍'],steak:['스테이크',29,[30,15,50],'겉은 바삭하고 속은 분홍빛'],pizza:['마르게리타 피자',22,[25,15,35],'치즈가 끝없이 늘어난다'],omrice:['오므라이스',16,[25,12,30],'케첩으로 하트를 그려 준다'],burger:['수제 햄버거',17,[20,10,38],'두 손으로 잡아야 한다'],soup:['양파 수프',12,[40,10,15],'추운 날의 정답'],
  pudding:['커스터드 푸딩',10,[5,25,12],'숟가락을 대면 부르르 떤다'],sundae:['딸기 선데이',13,[-5,35,15],'맨 위의 체리는 마지막에'],cake:['조각 케이크',9,[5,25,10],'오늘의 케이크'],coffee:['커피',7,[15,10,25],'흔들려도 쏟지 않는 솜씨'],juice:['오렌지 주스',7,[0,15,20],'방금 짰다'],milktea:['밀크티',9,[20,20,12],'달콤하고 진하다'],wine:['레드 와인',13,[20,30,0],'한 잔이면 볼이 발그레, 석 잔이면 다리가 풀린다']};
const GOODS={rose:['장미 한 송이',9,'식탁에 꽂혀 있던 것과 같은 장미'],choco:['초콜릿 상자',15,'먹어도 되고 선물해도 된다'],bear:['곰 인형',45,'별밤 특급 열차 제복을 입은 곰'],orgel:['오르골',60,'누르면 짧은 왈츠가 나온다']};
for(const [k,q] of Object.entries(CARTE)){ITEMS[k]||=[q[0],q[3]];EAT[k]||=q[2];PRICE[k]??=Math.floor(q[1]/3)}
for(const [k,q] of Object.entries(GOODS)){ITEMS[k]=[q[0],q[2]];PRICE[k]=Math.floor(q[1]/3)}EAT.choco=[5,30,15];
Object.assign(PT,{order:'식당칸 차림표',deal:'딜러의 진열장'});
let ordTab='meal';
XUI.order=()=>{const B=$('pB'),g=el('div','goods'),tabs=el('div','row'),K=Object.keys(CARTE),L=ordTab==='goods'?Object.keys(GOODS):ordTab==='meal'?K.slice(0,7):K.slice(7);
  for(const [k,t] of [['meal','식사'],['sweet','디저트·음료'],['goods','기념품·잡화']]){const b=btn(t,()=>{ordTab=k;XUI.order()});b.setAttribute('aria-pressed',ordTab===k);tabs.append(b)}
  for(const k of L){const q=CARTE[k]||GOODS[k],food=!!CARTE[k],d=el('div');d.innerHTML=iconSvg(k);const t=el('div','',q[0]);t.append(el('small','',food?q[3]:q[2]));d.append(t,btn(`${q[1]}닢`,()=>{if(G.won<q[1])return;if(food&&(G.ord||[]).length>=4)return toast('웨이터 손이 모자라요. 먼저 나온 것부터 드세요');G.won-=q[1];
    if(food){(G.ord||=[]).push(k);log(`${josa(q[0],'을','를')} 주문했다.`);save();close_();toast('웨이터가 주문을 받았어요')}else{add(k);ding();log(`${josa(q[0],'을','를')} 샀다.`);XUI.order();renderUI()}},'go',G.won<q[1]));g.append(d)}
  B.replaceChildren(tabs,el('p','sub',`가진 은화 ${G.won}닢. ${ordTab==='goods'?'산 물건은 바로 가방에 들어온다.':P.sit?'웨이터가 자리로 가져다준다.':'앉아서 주문하면 자리로 가져다준다. 서 있어도 찾아와 건네준다.'}`),g)};
const WAIT={x:392,y:150,f:-1,st:'idle',path:[],k:''},WLOOK={b:'short',h:3,e:0,s:0,o:OUTFITS.findIndex(o=>o.n==='웨이터 턱시도'),t:0};
const waiterObj=()=>O('waiter','웨이터','검은 조끼에 하얀 앞치마. 흔들리는 열차에서도 접시를 놓친 적이 없다.',WAIT.x-15,WAIT.y-50,30,50,{act:'waiter',soft:1});
DRAW.waiter=(g,o,t)=>{drawChar(g,sprite(WLOOK),15,50,WAIT.f,t,{walk:WAIT.path.length>0});if(WAIT.k){const x=WAIT.f>0?22:-1;px(g,x,30,11,2,'#dfe6f2');px(g,x+2,32,7,1,'#9aa3bd');icon(g,WAIT.k,x+1,22)}};
ACT.waiter=()=>[['주문한다',()=>open_('order')],['말을 건다',tell('웨이터',pick(['“오늘은 스테이크가 좋습니다. 어제도 좋았고, 내일도 좋을 겁니다.”','“앉아 계시면 자리로 가져다드리겠습니다.”','“한 접시를 나눠 드셔도 포크는 사람 수만큼 드리지요.”']),2)]];
const walkOn=(q,v,dt)=>{const p=q.path[0];if(!p)return false;const dx=p[0]-q.x,dy=p[1]-q.y,d=Math.hypot(dx,dy),s=v*dt;if(Math.abs(dx)>.5)q.f=dx>0?1:-1;if(d<=s){q.x=p[0];q.y=p[1];q.path.shift()}else{q.x+=dx/d*s;q.y+=dy/d*s}return true};
function serveStep(dt){const W=WAIT,n=G.ord||[];if(!n.length&&W.st!=='back'){W.st='idle';W.k='';if(!W.path.length&&Math.random()<dt/9000)W.path=[[200+R(330),150]];walkOn(W,.03,dt);return}
  if(G.room!=='dining'){if(n.length){for(const k of n)add(k);log('웨이터가 주문한 음식을 싸서 가방에 넣어 주었다.');G.ord=[];save()}W.st='idle';W.k='';W.path=[];return}
  if(W.st==='idle'){W.st='cook';W.path=[[457,150],[457,136]]}
  if(walkOn(W,.085,dt))return;
  if(W.st==='cook'){W.t=(W.t||0)+dt;W.f=-1;if(W.t>1500){W.t=0;W.k=n[0];W.st='carry';clack(.2)}}
  else if(W.st==='carry'){const y=P.y<165?150:168,x=clamp(P.x+(P.x>W.x?-24:24),20,580);if(Math.hypot(W.x-x,W.y-y)>6){W.path=[[W.x,152],[x,152],[x,y]].filter(p=>Math.hypot(p[0]-W.x,p[1]-W.y)>2);if(W.path.length)return}
    const k=G.ord.shift();W.k='';W.f=P.x>W.x?1:-1;add(k);ding();const nm=ITEMS[k][0];log(`웨이터가 ${josa(nm,'을','를')} 가져다주었다. “맛있게 드십시오.”`);toast(`${josa(nm,'이','가')} 나왔어요`);if(!P.hold&&!P.lie&&!P.fish)hold(k);W.st=G.ord.length?'idle':'back';W.path=G.ord.length?[]:[[392,152]];save();renderUI()}
  else if(W.st==='back'){W.st='idle';W.f=-1}}
const use0=use;use=function(k){if(k==='orgel'){[0,4,7,12,7,4,9,7].forEach((q,i)=>bell(hz(12+q),i*.22,.09,.7));feel(0,3);return say('오르골','작은 태엽이 돌면서 짧은 왈츠가 흘러나왔다.')}if(k==='bear'){feel(0,2);return say('곰 인형','꼭 안아 주었다. 단추 눈이 반짝인다.')}if(k==='rose'){feel(0,2);return say('장미','향기를 맡았다. 누구에게 건네면 좋을까.')}return use0(k)};

/* ===== 딜러의 진열장 ===== */
XUI.deal=()=>{const B=$('pB'),g=el('div','goods'),row=(k,n,d,b)=>{const q=el('div');q.innerHTML=iconSvg(k);const t=el('div','',n);t.append(el('small','',d));q.append(t,b);g.append(q)},buy=(c,fn)=>btn(`${c}닢에 산다`,()=>{if(G.won<c)return;G.won-=c;fn();save();ding();XUI.deal();renderUI()},'go',G.won<c);
  row('warp','순간이동 회중시계','지도에서 어느 칸이든 한 번에 간다. 계속 쓸 수 있다',G.warp?btn('가지고 있다',()=>{},'',true):buy(280,()=>{G.warp=1;log('순간이동 회중시계를 샀다. M을 눌러 지도에서 쓴다.');toast('이제 지도(M)에서 순간이동할 수 있어요!')}));
  for(const k of enSold('deal'))row(k,ITEMS[k][0]+(G.items[k]?` (${G.items[k]}개)`:''),ITEMS[k][1],buy(ENERGY[k].c,()=>add(k)));
  B.replaceChildren(el('p','sub',`가진 은화 ${G.won}닢. “귀한 물건은 값이 좀 나갑니다.”`),g)};

/* ===== 큰 지도 ===== */
let mapR='cabin';const mapC2=mkc(720,480);
const mapRooms=()=>[...ORDER,line().sub?'sub':'st'];
function mapOpen(){keys.clear();P.go=null;$('talk').hidden=true;panel={t:'map',act:''};mapR=G.room==='sea'||G.room==='obs'?'st':G.room;$('mapov').hidden=false;mapTabs();mapDraw();pushPresence(1);renderUI();$('mapX').focus({preventScroll:true})}
function mapTabs(){$('mapTabs').replaceChildren(...mapRooms().map(r=>{const b=btn(CARS[r]?.n||(r==='sub'?'승강장':VIL[line().k].n),()=>{mapR=r;mapTabs();mapDraw()});b.setAttribute('aria-pressed',mapR===r);if(G.room===r)b.append(el('i'));for(const c of crew)if(fOf(c).room===r){const i=el('i','y');i.style.background=c.col;b.append(i)}if(ghosts().some(q=>q.room===r))b.append(el('i','y'));return b}))}
function mapDraw(){const r=mapR,L=line(),W=roomW(r),H=roomH(r),top=CARS[r]?0:36,c=$('mapC'),t=performance.now();if(c.width!==W||c.height!==H-top){c.width=W;c.height=H-top}c.style.width=`min(100%,${(62*W/(H-top)).toFixed(1)}vh)`;const g=c.getContext('2d');g.setTransform(1,0,0,1,0,-top);g.imageSmoothingEnabled=false;px(g,0,0,W,H,'#0a0e1e');roomPic(g,r,L,t,W,H);g.setTransform(1,0,0,1,0,0);
  const who=[];if(G.room===r)who.push(G.name);who.push(...namesF(()=>F.room===r));for(const q of ghosts())if(q.room===r)who.push(q.o.name);$('mapT').textContent=rname(r);const far=r==='st'&&L.moving,n=who.length?`${who.join(', ')} 여기 있음`:'아무도 없음';$('mapN').textContent=`${n} · ${far?'달리는 중이라 아직 내릴 수 없다':G.room===r?'바닥을 누르면 그곳으로 걸어간다':G.warp?'순간이동 회중시계를 쓸 수 있다':'도박칸 딜러가 순간이동 회중시계를 판다'}`;$('mapGo').hidden=!G.warp||G.room===r||far||!!G.tut}
function roomPic(g,r,L,t,W,H){const car=CARS[r];
  if(car){g.save();g.beginPath();g.rect(0,0,W,140);g.clip();g.translate(0,-CARY);L.sub?drawTunnel(g,W,L.dist,t):drawScene(g,L.k,W,L.dist,t,CARY);g.restore();g.drawImage(carBg(r),0,0);for(const [x,y] of lampsOf(r))wallLamp(g,x,y)}
  else{if(r==='st')drawScene(g,L.k,W,0,t);g.drawImage(platBg(r==='sub'?'sub':L.k),0,0);if(r==='st'){g.drawImage(villageBg(L.k),0,0);villageWater(g,L.k,t)}if(r!=='st'||pubTX()===0){g.drawImage(trainSide(),-150,36);px(g,81,56,10,52,'#ffdf9b')}}
  const a=[];for(const o of objs(r)){if(['friend','ghost'].includes(o.act)||o.t==='water'||o.t==='door'&&!o.hatch)continue;a.push([o.wall?0:['bath','cushion','pit','nol','mat','mgr','starmat'].includes(o.t)?1:o.y+o.h,()=>{if(o.t==='npc')return drawChar(g,sprite(COND),o.x+15,o.y+50,1,t);if(o.t==='folk')return drawChar(g,sprite(VLOOK[o.k][o.i]),o.x+15,o.y+50,1,t);if(o.hatch){px(g,o.x,o.y,24,78,GOLD);px(g,o.x+1,o.y+1,22,77,'#24366b');px(g,o.x+5,o.y+8,14,28,'#ffdf9b');return}g.save();g.translate(o.x,o.y);DRAW[o.t]?.(g,o,t);g.restore()}])}
  if(r==='onsen'){const q=FIX.onsen.find(q=>q.t==='bath');a.push([q.y+q.h-6,()=>bathSpout(g,q,t)])}
  const man=(look,art,p,lie,mine,col)=>{const bed=lie&&FIX.cabin.find(q=>q.act==='bed'&&q.i===lie),x=bed?bed.x+38:p.x,y=bed?bed.y+44:p.y;a.push([bed?bed.y+bed.h+1:y,()=>{const sp=sprite(look,art);if(bed)drawSleeper(g,[sp],bed,t);else drawChar(g,sp,x,y,p.f||p.face||1,t)}]);a.push([9e3,()=>{const Y=y-(bed?62:56)+Math.sin(t/260)*2,c=mine?'#ffcf6b':col||'#ff9ab0';for(let i=0;i<6;i++)px(g,x-6+i,Y+i,12-i*2,1,c)}])};
  for(const q of ghosts())if(q.room===r)man(q.o.look,q.o.art,q,q.st==='lie'?q.bed:0);eachF(c=>{if(F.room===r)man(F.look,frArt,F,F.p.lie|0,0,c.col)});if(G.room===r)man(G.look,G.art,P,P.lie?.i,1);
  a.sort((x,y)=>x[0]-y[0]).forEach(q=>q[1]());
  if(!car){g.globalAlpha=.4;px(g,0,0,W,H,SCENES[L.k].amb);g.globalAlpha=1}}
$('mapX').onclick=()=>close_();$('mapov').onclick=e=>{if(e.target===$('mapov'))close_()};
$('mapC').onclick=e=>{if(mapR!==G.room||P.lie)return;const b=$('mapC').getBoundingClientRect(),W=roomW(mapR),H=roomH(mapR),top=CARS[mapR]?0:36,x=(e.clientX-b.left)/b.width*W,y=(e.clientY-b.top)/b.height*(H-top)+top,car=!!CARS[mapR];close_();if(playable()&&!P.sit?.bath){standUp();route([clamp(x,car?14:12,W-14),clamp(y,car?128:135,H-11)],null)}};
$('mapC').onpointermove=e=>{const b=$('mapC').getBoundingClientRect(),W=roomW(mapR),H=roomH(mapR),top=CARS[mapR]?0:36,x=(e.clientX-b.left)/b.width*W,y=(e.clientY-b.top)/b.height*(H-top)+top,o=objs(mapR).reverse().find(o=>!o.nohit&&o.n&&x>=o.x&&x<o.x+o.w&&y>=o.y&&y<o.y+o.h);tipAt(o?o.n:'',e)};$('mapC').onpointerleave=()=>tipAt('');
function warp(r){if(P.rid||P.pit||snwIn()||!G.warp||G.tut||r===G.room||r==='st'&&line().moving)return;close_();P.hold&&!P.hold.n&&(P.hold=null);puff(P.x,P.y-20,'#ffe58a',16);const car=!!CARS[r];go(r,car?30:88,car?152:142);puff(P.x,P.y-20,'#c8b4ec',22);[0,5,9,14].forEach((q,i)=>bell(hz(10+q),i*.06,.09,.5));log(`회중시계 뚜껑을 딸깍. 눈을 떠 보니 ${rname(r)}이다.`)}
$('mapGo').onclick=()=>warp(mapR);
function warpSlot(){const b=btn('',()=>{if(playable())open_('map')});b.innerHTML=iconSvg('warp');b.setAttribute('aria-label','순간이동 회중시계');b.onpointerenter=e=>tipAt('순간이동 회중시계: 누르면 지도가 열린다',e);b.onpointerleave=()=>tipAt('');return b}

/* ===== 접속하지 않은 친구 캐릭터 =====
   마지막으로 본 모습으로 열차와 마을을 돌아다니고, 그 친구가 들어오면 사라진다. 다른 친구가 함께 있으면 모두에게 똑같이 보인다(npc.js의 palSync).
   직접 만든 친구 캐릭터(pals, npc.js)는 친구가 있어도 함께 다닌다. */
const GH=new Map(),AIS={casino:144,onsen:228,cabin:153,lounge:143,dining:153,green:153};
function ghosts(){if(!code||G.tut)return[];const A=isPub()?offs.filter(o=>!byPid(o.pid)):[...offL(),...pals];return A.map(o=>{let q=GH.get(o.pid);if(!q){const r=pick(['cabin','lounge','dining','onsen']);GH.set(o.pid,q={room:r,x:60+R(400),y:AIS[r],f:1,path:[],st:'',until:0,goal:'',label:'둘러보는 중',dt:R(3000),hold:null,own:true,ver:0})}q.o=o;return q})}
const ghostDoing=pid=>{const q=ghosts().find(q=>q.o.pid===pid);return q?`${rname(q.room)}에서 ${q.label}`:''};
const gSay=(q,t,d=2600)=>q.say={t,to:Date.now()+d};
/* 온천탕 둘레: 탕 위쪽 좁은 길에서 바로 내려오면 물 위를 걷게 되므로 가까운 옆으로 돌아간다 */
const PLR=[132,428,133,219],plTop=(x,y)=>x>PLR[0]&&x<PLR[1]&&y<PLR[3],plSide=x=>x<280?126:434;
const plCut=(a,b)=>{for(let i=0;i<=24;i++){const x=a[0]+(b[0]-a[0])*i/24,y=a[1]+(b[1]-a[1])*i/24;if(x>PLR[0]&&x<PLR[1]&&y>PLR[2]&&y<PLR[3])return true}return false};
/* a에서 b로 곧장 가면 탕을 지날 때 먼저 들를 모퉁이 */
function plWay(a,b){if(!plCut(a,b))return b;const d=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]),C=[[126,129],[434,129],[126,223],[434,223]].filter(c=>!plCut(a,c)&&d(a,c)>3);return C.sort((p,q)=>d(a,p)+d(p,b)+(plCut(p,b)?200:0)-d(a,q)-d(q,b)-(plCut(q,b)?200:0))[0]||b}
function gTo(q,x,y){if(CARS[q.room]){const A=AIS[q.room],on_=q.room==='onsen',s=on_&&plTop(q.x,q.y)?plSide(q.x):0,e=on_&&plTop(x,y)&&y<150?plSide(x):0;q.path=[...(s?[[s,Math.min(q.y,129)],[s,A]]:[[q.x,A]]),...(e?[[e,A],[e,129]]:[[x,A]]),[x,y]]}
  else{const up=v=>v<204,M=322;q.path=up(q.y)&&up(y)?[[q.x,154],[x,154],[x,y]]:up(q.y)?[[q.x,154],[360,154],[360,M],[x,M],[x,y]]:up(y)?[[q.x,M],[360,M],[360,154],[x,154],[x,y]]:[[q.x,M],[x,M],[x,y]]}q.path=q.path.filter((p,i,a)=>Math.hypot(p[0]-(i?a[i-1][0]:q.x),p[1]-(i?a[i-1][1]:q.y))>1)}
/* 하고 싶은 일: [가중치, 할 수 있나, 갈 곳, 도착해서 할 일] */
const gSeats=q=>objs(q.room).filter(o=>o.act==='seat').flatMap(o=>[[o,o.sx,o.f||1],...(o.two?[[o,o.two,-1]]:[])]).filter(([o,x])=>!(P.sit&&G.room===q.room&&Math.abs(P.x-x)<16&&Math.abs(P.y-(o.ly||o.sy))<12)&&!crew.some(c=>{const f=fOf(c);return f.room===q.room&&f.p.st===1&&Math.abs(f.x-x)<14})&&!ghosts().some(z=>z!==q&&z.room===q.room&&z.st==='sit'&&Math.abs(z.x-x)<14));
const gHold=(q,k)=>{q.hold={k,n:0,at:0};q.sip=Date.now()+1500};
const gStay=(q,ms,label,st='',say)=>{q.st=st;q.until=Date.now()+ms;q.label=label;if(say)gSay(q,say)};
function gPlan(q){const r=q.room,out=(G.room==='st'||G.room==='obs')&&!line().moving,n=[];const add_=(w,x,y,f)=>n.push([w,x,y,f]);
  if(out!==(r==='st')){q.goal=out?'st':'cabin';return}
  for(let i=0;i<2;i++)add_(1.4,30+R(roomW(r)-60),r==='st'?pick([154,322,322]):AIS[r]+R(9)-4,()=>gStay(q,1500+R(4000),'돌아다니는 중'));
  if(Math.random()<.15)add_(1,q.x,q.y,()=>gStay(q,4000,'춤추는 중','dance','♪ ♬ ♪'));
  const s=gSeats(q);if(s.length){const [o,x,f]=pick(s);add_(q.hold?6:3,x,o.sy,()=>{if(!gSeats(q).some(z=>z[0]===o&&z[1]===x))return gStay(q,500,'자리를 찾는 중');q.back=o.sy;q.y=o.ly||o.sy;q.f=f;gStay(q,16e3+R(22e3),q.hold?`${josa(ITEMS[q.hold.k][0],'을','를')} ${isDrink(q.hold.k)?'마시는':'먹는'} 중`:'앉아서 쉬는 중','sit',pick(['후~','♪','']))})}
  if(r==='onsen'){add_(q.hold?0:5,q.x>280?330+R(50):180+R(60),224,()=>{q.back=226;q.y=184;puff_(q,q.x,182,'#c4ecec');gStay(q,24e3+R(22e3),'온천에 몸을 담그는 중','bath','따끈따끈~')});add_(q.hold?0:3,503,130,()=>{gHold(q,'milk');gStay(q,9000,'바나나우유를 마시는 중','','캬~')})}
  if(r==='cabin'){const i=1+R(2),b=FIX.cabin.find(o=>o.act==='bed'&&o.i===i);add_(q.hold?0:2,b.x+38,134,()=>{q.bed=i;q.back=134;gStay(q,30e3+R(30e3),'침대에서 자는 중','lie')});add_(1,163,132,()=>gStay(q,7000,'편지를 쓰는 중','','…'));add_(1,395,132,()=>gStay(q,5000,'옷장을 구경하는 중'))}
  if(r==='dining'){add_(q.hold?0:3,457,133,()=>{gStay(q,8000,'요리하는 중','','보글보글');q.next=()=>{gHold(q,'dish'+R(10));gStay(q,1200,'요리를 완성했다','','완성!')}});add_(q.hold?0:2,350,228,()=>{gHold(q,pick(['cake','coffee','pudding','juice']));gStay(q,1000,'간식을 고르는 중')});add_(1,538,135,()=>gStay(q,6000,'고양이를 쓰다듬는 중','','♥'))}
  if(r==='lounge'){add_(2.5,274,140,()=>{gStay(q,14e3,'피아노를 치는 중','','♪ ♫ ♪');if(G.room===r)[0,4,7,12,9,7,4,5].forEach((k,i)=>bell(hz(5+k),i*.35,.04,.8))});add_(2,408,131,()=>gStay(q,9000,'망원경을 보는 중','','별이다…'));add_(1.5,89+44*R(3),236,()=>gStay(q,10e3,'그림을 구경하는 중'))}
  if(r==='casino'){add_(2.5,135+38*R(3),130,()=>gStay(q,9000,'과일 게임기를 돌리는 중','',pick(['!','아깝다','체리다!'])));add_(2,440+52*R(2),130,()=>gStay(q,12e3,'리듬 게임을 하는 중','','♪ ♪'));add_(2,98,214,()=>gStay(q,11e3,'두더지를 잡는 중','',pick(['뿅!','거기다!','아이고 놓쳤다'])))}
  if(r==='green')add_(4,51+44*R(3)+(R(2)?176:0),134,()=>gStay(q,6000,'화분을 들여다보는 중','','쑥쑥'));
  if(r==='st'){const V=VIL[line().k],[fx,fy]=pick(V.fishAt);if(!P.fish||Math.abs(P.x-fx-8)>20)add_(3,fx+8,fy+12,()=>{q.f=1;gStay(q,14e3+R(9e3),'낚시하는 중','fish');q.next=()=>{gStay(q,1500,'물고기를 낚았다','','잡았다!')}});add_(2,116,302,()=>{gHold(q,V.snack);gStay(q,1500,'간식을 사는 중')});add_(1.5,TLX+42,306,()=>gStay(q,6000,'옷을 구경하는 중','','예쁘다'));const [ex,ey]=pick(EVPOS[line().k])||[160,392];add_(2,ex+23,ey+50,()=>gStay(q,7000,'마을을 구경하는 중','','우와'))}
  else add_(2.4,q.x,q.y,()=>{const near_=[ORDER.indexOf(r)-1,ORDER.indexOf(r)+1].map(i=>ORDER[i]).filter(Boolean);q.goal=CARS[G.room]&&G.room!==r&&Math.random()<.55?G.room:pick(near_)});
  let w=Math.random()*n.reduce((a,b)=>a+b[0],0);const c=n.find(z=>(w-=z[0])<=0)||n[0];q.label='걸어가는 중';gTo(q,c[1],c[2]);q.then=c[3]}
const puff_=(q,x,y,c)=>{if(q.room===G.room)puff(x,y,c,8)};
function gLeave(q){if(q.st==='sit'||q.st==='bath'||q.st==='lie')q.y=q.back||AIS[q.room]||154;q.st=''}
function gHop(q){ // 목표 칸까지 문을 지나 한 칸씩
  const r=q.room,g=q.goal;if(r===g){q.goal='';return}const nm=rname(g),jc=(nm.charCodeAt(nm.length-1)-0xac00)%28;q.label=`${nm}${jc&&jc!==8?'으로':'로'} 가는 중`;
  if(r==='st'){gTo(q,88,142);q.then=()=>{q.room='cabin';q.x=520;q.y=136}}
  else{const i=ORDER.indexOf(r),t=g==='st'?ORDER.indexOf('cabin'):ORDER.indexOf(g);if(g==='st'&&r==='cabin'){gTo(q,520,136);q.then=()=>{q.room='st';q.x=88;q.y=142}}else{const d=t>i?1:-1;gTo(q,d>0?roomW(r)-13:13,AIS[r]);q.then=()=>{q.room=ORDER[i+d];q.x=d>0?14:roomW(q.room)-14;q.y=AIS[q.room]}}}}
/* 내가 다가가면 5초쯤 멈춰 서서 나를 본다. 바로 옆에 있는 동안은 조금 더 기다려 주고, 그 뒤에는 잠깐 동안 다시 멈추지 않는다 */
function gCalm(q,now,L){const d=q.room===G.room&&!P.lie?Math.hypot(P.x-q.x,(P.y-q.y)*1.2):999;
  if(q.follow||q.yank||P.nol||L.moving&&q.room==='st'||['carried','pit','snow','nol','fall'].includes(q.st)){q.calm=0;return false}
  if(q.calm){if(d<34)q.calm=Math.min(Math.max(q.calm,now+5000),q.calm0+3e4);if(now>=q.calm||d>150){q.calm=0;q.calmNo=now+5000}return !!q.calm}
  if(d<62&&now>(q.calmNo||0)){q.calm0=now;q.calm=now+5000;return true}return false}
/* 지금 맡고 있는 사람도 바로 곁에 있으면 그대로 둔다. 둘이 번갈아 가져오면 캐릭터가 떨린다 */
const gHost=q=>{const c=byPid(q.ctl),f=c&&fOf(c);return !!f&&f.room===q.room&&Math.hypot(f.x-q.x,(f.y-q.y)*1.2)<150};
function ghostStep(dt){const now=Date.now(),L=line();for(const q of ghosts()){if(npcHeld({t:'ghost',gh:q})&&q.room===G.room){q.walk=false;q.until=Math.max(q.until,now+300);continue}if(gCalm(q,now,L)&&!q.own&&!gHost(q))palTake(q);if(!q.own){palStep(q,dt,now,L);continue}if(ghostPlay(q,dt,now,L))continue;if(q.calm){q.until=Math.max(q.until,now+300);if(!q.st){q.walk=false;q.f=P.x>=q.x?1:-1;continue}if(!q.path.length)continue}
  if(q.room==='st'&&L.moving){q.room='cabin';q.x=480;q.y=153;q.path=[];q.then=null;q.goal='';gStay(q,2000,'열차에 올라타는 중')}
  if(q.hold){if(q.hold.n<3&&now>q.sip&&!q.path.length){q.hold.n++;q.hold.at=now;q.sip=now+3200}else if(q.hold.n>=3&&now>q.sip-1600){gSay(q,isDrink(q.hold.k)?'캬~':'냠',1800);q.hold=null}}
  if(q.follow){if(now>q.follow){q.follow=0;gLeave(q);gSay(q,'♪')}else{gFollow(q,dt,now);continue}}
  q.walk=walkOn(q,q.room===G.room?.05:.075,dt);if(q.walk)continue;
  if(q.then){const f=q.then;q.then=null;q.st='';f();continue}
  if(q.st==='sit'&&P.sit&&!P.sit.bath&&G.room===q.room&&Math.abs(P.x-q.x)<12&&Math.abs(P.y-q.y)<12)q.until=0;
  if(q.st==='lie'&&P.lie?.i===q.bed)q.until=Math.max(q.until,now+4000);
  if(now<q.until)continue;
  if(q.next){const f=q.next;q.next=null;f();continue}
  gLeave(q);if(q.goal)gHop(q);if(!q.goal&&!q.path.length&&!q.then)gPlan(q)}}
function gFollow(q,dt,now){q.path=[];q.then=q.next=null;q.goal='';q.label=`${josa(G.name,'을','를')} 따라다니는 중`;q.walk=false;
  if(q.room!==G.room){q.lag=(q.lag||0)+dt;if(q.lag>700){q.lag=0;gLeave(q);q.room=G.room;q.x=clamp(P.x-20,14,roomW(G.room)-14);q.y=P.y}return}
  if(P.sit?.bath){if(q.st!=='bath'){q.st='bath';q.x=P.x>280?P.x-50:P.x+50;q.y=P.y;q.back=226;gSay(q,'따끈따끈~')}return}
  if(P.lie){if(q.st!=='lie'){q.st='lie';q.bed=P.lie.i;q.back=138}return}
  if(P.sit){const w=P.sit.ph?phNear(phFree(phOf(P.x,P.y)||PHS[0],q),q.x):P.sit.two?.find(x=>Math.abs(x-P.x)>12)??gSeats(q).filter(z=>Math.hypot(z[1]-P.x,(z[0].ly||z[0].sy)-P.y)<76).map(z=>z[1])[0];if(w!==undefined){if(q.st!=='sit'){q.st='sit';q.back=P.sit.back;q.x=w;q.y=P.y;q.f=w<P.x?1:-1}return}}
  if(q.st&&!(q.st==='dance'&&now<q.until))gLeave(q);
  const d=Math.hypot(P.x-q.x,P.y-q.y);if(d>30||q.go&&d>22){q.go=1;q.f=P.x>q.x?1:-1;const v=Math.min(.12,.045+d*.0006)*dt,[tx,ty]=q.room==='onsen'?plWay([q.x,q.y],[P.x,P.y]):[P.x,P.y],e=Math.hypot(tx-q.x,ty-q.y)||1;q.x+=(tx-q.x)/e*Math.min(v,e);q.y+=(ty-q.y)/e*Math.min(v,e);q.walk=true}else q.go=0}
ACT.ghost=o=>{const q=o.gh,nm=q.o.name;return[[`${josa(nm,'을','를')} 업는다`,()=>pickUp(q)],...(beeOn(G.look)?[['엉덩이 침으로 콕 찌른다',()=>sting(q)]]:[]),q.follow?['이제 따로 다니자고 한다',()=>{q.follow=0;gLeave(q);gSay(q,'응!')}]:['같이 다니자고 한다',()=>{q.follow=Date.now()+18e4;gLeave(q);gSay(q,'좋아!');log(`${josa(nm,'이','가')} 3분 동안 따라다닌다.`)}],['같이 춤추자고 한다',()=>{emote('dance');q.path=[];q.then=null;gLeave(q);gStay(q,4500,'같이 춤추는 중','dance','♪ ♬ ♪')}]]};
{const m=ACT.ghost;ACT.ghost=o=>m(o).map(([t,fn])=>[t,()=>{palTake(o.gh);fn()}])}
function lifeStep(dt){palSync();npcStep();waterStep();if(!npcHeld({t:'waiter'}))serveStep(dt);ghostStep(dt)}
