/* ===== 바다마을 아래쪽의 나무다리와 잠수 가게, 그리고 바닷속(room 'sea') ===== */
const SEAH=480,PIER=[344,424,34,132],DECK=[284,552,154,60];
/* 다리 위인가: 물이지만 걸을 수 있다 */
function onPier(x,y){return line().k===2&&(x>348&&x<374&&y>416&&y<560||x>290&&x<432&&y>560&&y<606)}
function pierBg(g,top){const [x,y,w,h]=PIER,[a,b,c,d]=DECK,r=rng(12),D='#7d5236',M='#a97a52',L='#c99a6c',K='#4a2f22';
  // 물에 비친 그늘과 기둥
  if(!top){g.fillStyle='rgba(20,50,90,.28)';g.fillRect(x+4,y,w,h);g.fillRect(a+5,b+8,c,d+4)}for(let i=y+6;i<y+h;i+=30)for(const X of [x-3,x+w-3]){px(g,X,i,6,18,K);px(g,X+1,i,2,18,D);px(g,X-1,i-2,8,3,L)}
  for(const [X,Y] of [[a-1,b+d-6],[a+c-6,b+d-6],[a+c/2|0,b+d-6]]){px(g,X,Y,7,18,K);px(g,X+1,Y,3,18,D)}
  const plank=(X,Y,W,H)=>{px(g,X-1,Y-1,W+2,H+2,K);for(let j=0;j<H;j+=6){const q=r();px(g,X,Y+j,W,5,q<.3?mix(M,'#000000',.08):q<.6?M:mix(M,'#ffffff',.08));px(g,X,Y+j,W,1,L);px(g,X,Y+j+5,W,1,D);px(g,X+2,Y+j+2,1,1,K);px(g,X+W-3,Y+j+2,1,1,K);if(q<.4)px(g,X+6+r()*(W-16),Y+j+3,5,1,D)}};plank(x,y-6,w,h+8);plank(a,b,c,d);
  px(g,a,b+d,c,4,D);px(g,a,b+d+3,c,1,K);
  // 밧줄 난간
  for(const X of [x-2,x+w-2]){for(let i=y+4;i<y+h-8;i+=30){px(g,X,i-9,4,12,K);px(g,X+1,i-9,2,11,L)}for(let i=y;i<y+h-14;i++)px(g,X+1,i-6+Math.round(Math.sin(((i-y)%30)/30*Math.PI)*3),1,1,'#e8d8b0')}}
function pierFoam(g,t){const [a,b,c,d]=DECK;for(let i=0;i<9;i++){const q=(t/1500+i*.31)%1;px(g,a+4+i*17,b+d+6+q*5,8-q*4,1,`rgba(255,255,255,${.7*(1-q)})`)}for(let i=0;i<5;i++)for(const X of [PIER[0]-10,PIER[0]+PIER[2]+5])px(g,X+Math.sin(t/500+i)*1,446+i*26,5,1,'rgba(255,255,255,.55)')}
{const base=villageObjs;villageObjs=k=>{const a=base(k),O_=(t,n,d,x,y,w,h,e)=>a.push({t,n,d,x,y,w,h,k,...e});if(k===2){
  O_('divehut','잠수 가게','다리 끝의 작은 오두막. 잠수복과 헬멧을 판다.',280,508,66,66,{act:'divehut',dep:20});
  O_('ladder','바다로 내려가는 사다리','물속이 훤히 비친다. 뛰어들기 좋은 자리.',404,584,24,34,{act:'dive',dep:14})}return a}}
Object.assign(MC,{divehut:'#5cbcc0',ladder:'#ffe58a'});
DRAW.divehut=(g,o,t)=>{px(g,4,20,58,46,'#d8c8a8');for(let y=24;y<66;y+=6)px(g,4,y,58,1,'#b8a482');px(g,4,20,2,46,'#efe2c4');px(g,60,20,2,46,'#a08c6c');
  for(let i=0;i<22;i++){const w=30+i*1.7;px(g,33-w/2,i,w,1,i%5===4?'#2c6a80':'#3f8fa8');if(i%5===0)px(g,33-w/2,i,w,1,'#6fbccc')}px(g,0,21,66,3,'#23566a');for(let x=2;x<64;x+=4)px(g,x,23,2,2+x%3,'#d9b56d');
  px(g,36,36,18,30,'#54341f');px(g,37,37,16,29,'#3a6a7a');dot_(g,45,45,4,'#ecc568');dot_(g,45,45,3,'#bfe9f5');px(g,43,43,2,1,'#ffffff');px(g,50,54,2,2,'#ecc568');
  px(g,8,34,22,18,'#54341f');px(g,9,35,20,16,'#24506a');px(g,12,38,7,10,'#2f3c58');px(g,14,37,3,2,'#2f3c58');px(g,12,42,7,1,'#e8853c');dot_(g,24,43,4,'#d9a04a');px(g,22,42,4,3,'#8fd0e8');px(g,7,52,24,3,'#8a5c3c');
  px(g,24,8,18,9,'#f4ead2');rowsAt(g,28,9,['..o...o','.oooooo','okooooo','.oooooo','..o...o'],{o:'#e8853c',k:'#2a2020'});px(g,60,28,3,30,'#7a5136');const f=Math.sin(t/300);for(let i=0;i<9;i++)px(g,63+i,28+Math.sin(t/200+i*.6)*1,1,7,i<3||i>5?'#e8505f':'#ffffff');px(g,0,58,5,8,'#e8505f');px(g,0,60,5,2,'#ffffff')};
DRAW.ladder=(g,o,t)=>{for(const x of [3,18]){px(g,x,-8,3,40,'#e8eef6');px(g,x+2,-8,1,40,'#9aa8bd');px(g,x-1,-10,5,3,'#ffffff')}for(let y=0;y<32;y+=7)px(g,4,y,16,2,y>22?'#8fb8cc':'#cfd8e6');for(let i=0;i<3;i++){const q=(t/1300+i/3)%1;g.strokeStyle=`rgba(255,255,255,${.6*(1-q)})`;g.lineWidth=1;g.beginPath();g.ellipse(12,34,6+q*12,2+q*3,0,0,TAU);g.stroke()}};
ACT.divehut=o=>[['잠수 용품을 본다',()=>{tailorAt=20;open_('tailor')}],['말을 건다',()=>say('잠수 가게 주인',pick(['“맨몸으로도 들어갈 수는 있어. 사십오 초쯤 버티면 용하지. 숨이 다해서 떠오르면 삼십 분은 쉬어야 하니까, 그 전에 올라와. 잠수복이나 헬멧이 있으면 마음껏 있어도 되고.”','“상어? 여기 상어는 구경만 하고 가. 이쪽이 구경거리인지도 모르지.”','“바닥에 큰 조개가 있을 거야. 역마다 한 번은 뭔가를 물고 있더라고.”']))]];
ACT.dive=o=>[[seaRest()?`아직 잠수할 수 없다 (${seaMin()}분 남음)`:'바다로 뛰어든다',seaIn],['물속을 들여다본다',tell(o.n,'물고기 떼가 햇빛 사이로 지나간다. 커다란 그림자도 하나 있었던 것 같다.',3)]];

/* ---------- 바닷속 ---------- */
const SEAF={clownf:[.8,'#f08030'],tang:[.7],puffer:[.6],seahorse:[.55],mackerel:[.5]},SEAK=['clownf','clownf','tang','mackerel','tang','puffer','seahorse','clownf','mackerel','puffer','tang','seahorse'],AIRT=45e3;
Object.assign(ITEMS,{clownf:['흰동가리','바닷속에서 잡은 줄무늬 물고기'],tang:['파랑쥐치','바닷속에서 잡은 파란 물고기'],puffer:['복어','바닷속에서 잡았다. 볼이 빵빵하다'],seahorse:['해마','바닷속에서 만난 작은 말']});
Object.assign(PRICE,{clownf:8,tang:9,puffer:11,seahorse:13});Object.assign(FPOW,{clownf:[2,14,.9,9],tang:[2,16,1,9],puffer:[3,22,1.15,11],seahorse:[3,26,1.2,12]});
Object.assign(ICON,{clownf:['........','..ooo..o','.owoowoo','okwoowo.','oowoowo.','.owoowoo','..ooo..o','........'],tang:['........','..BBB..y','.BbbbByy','BkbkkBy.','BbbbkBy.','.BbbbByy','..BBB..y','........'],puffer:['..n.n...','.nyyyn.n','nykyyynn','.yyyyyyn','nwwwwyyn','.wwwwwn.','.nwwwn..','..n.n...'],seahorse:['..oo....','.okoo...','oooooo..','...ooy..','..yooo..','..yoo...','...oo.o.','....ooo.']});
/* 크게 그린 모습(28x20, 왼쪽을 본다) */
{const base=fishArt,A={clownf:(g)=>{for(let y=0;y<11;y++){const w=Math.sqrt(1-((y-5)/6)**2)*9;px(g,12-w,5+y,w*2,1,y<3?'#ffa050':y>8?'#d86820':'#f08030')}px(g,20,6,5,8,'#f08030');px(g,24,5,2,10,'#2a2020');px(g,9,1,8,4,'#f08030');px(g,9,1,8,1,'#2a2020');px(g,10,15,6,3,'#f08030');for(const [x,w,y,h] of [[7,3,5,11],[14,3,5,11],[20,2,7,7]]){px(g,x-1,y,w+2,h,'#2a2020');px(g,x,y,w,h,'#ffffff')}px(g,4,8,2,2,'#ffffff');px(g,4,8,1,2,'#1a1a2a')},
  tang:g=>{for(let y=0;y<13;y++){const w=Math.sqrt(1-((y-6)/7)**2)*9;px(g,12-w,4+y,w*2,1,y<4?'#5a9cf0':'#2f68d0')}px(g,8,6,10,2,'#142050');px(g,14,8,5,4,'#142050');px(g,8,2,10,2,'#1c3c90');px(g,8,17,9,2,'#1c3c90');px(g,20,6,4,8,'#ffd23a');px(g,23,4,3,4,'#ffd23a');px(g,23,12,3,4,'#ffd23a');px(g,5,8,2,2,'#ffffff');px(g,5,8,1,2,'#1a1a2a')},
  puffer:g=>{for(let y=0;y<15;y++){const w=Math.sqrt(1-((y-7)/8)**2)*10;px(g,13-w,3+y,w*2,1,y<7?'#d8b25a':'#fff6e0')}for(const [x,y] of [[8,1],[13,0],[18,1],[4,4],[23,5],[7,18],[13,19],[19,18]])px(g,x,y,1,3,'#8a6a2a');for(const [x,y] of [[11,5],[16,4],[19,8],[14,8]])px(g,x,y,2,2,'#8a6a2a');px(g,23,8,4,5,'#d8b25a');px(g,6,7,3,3,'#ffffff');px(g,6,8,2,2,'#1a1a2a');px(g,3,11,3,2,'#e88a7a');px(g,16,11,4,3,'#c89a40')},
  seahorse:g=>rowsAt(g,8,0,['....oo......','...oyyo.o...','..oyyyyoyo..','.oyykyyyyo..','oyyyyyyyo...','ooooyyyyyo..','...oyyyyyo..','...oylyyyoo.','..oyllyyyrro','..oyllyyyrrr','..oyllyyyrro','..oylyyyyoo.','...oyyyyo...','...oyyyo....','....oyyo....','....oyyo.oo.','.....oyyoyyo','.....oyyyoyo','......oyyyo.','.......ooo..'],{o:'#a85a20',y:'#f5a83c',l:'#ffe0a0',k:'#1a1a2a',r:'#ff7a5a'})};
 fishArt=k=>{if(!A[k])return base(k);if(FC[k])return FC[k];const c=mkc(28,20),g=c.getContext('2d');A[k](g);const o=mkc(28,20),h=o.getContext('2d');for(const [x,y] of [[-1,0],[1,0],[0,-1],[0,1]])h.drawImage(c,x,y);h.globalCompositeOperation='source-in';px(h,0,0,28,20,'#1c2a50');h.globalCompositeOperation='source-over';h.drawImage(c,0,0);return FC[k]=o}}
const seaT=()=>(Date.now()-G.trn.dep)/1000,seaMine=()=>G.sfs?.v===line().v?G.sfs.k:[];let seaFlee=new Map();
const seaCaught=()=>new Set([...seaMine().slice(-10),...crew.flatMap(c=>{const b=fOf(c).p.sf;return Array.isArray(b)&&b[0]===line().v?b.slice(1,11):[]})]);
/* 물고기의 자리는 시간으로 정해지므로 누구에게나 같은 곳에 보인다 */
function seaFish(){const T=seaT(),v=line().v,C=seaCaught(),out=[];for(let i=0;i<14;i++){const W=SUBW+120,u=T/(26+i*5%17)+i*.37,gen=Math.floor(u),key=i+gen*20;if(C.has(key))continue;const q=u-gen,h=(key*7919+v*131)%997,k=SEAK[(h+i)%SEAK.length],f=h%2?1:-1,x=f>0?q*W-60:SUBW+60-q*W,y=112+(h*37)%290+Math.sin(T*.9+i)*7;out.push({i,key,k,f,x,y})}return out}
const seaFishO=()=>seaFish().filter(q=>!seaFlee.has(q.key)&&q.x>4&&q.x<SUBW-4).map(q=>O('sfish',ITEMS[q.k][0],'손을 뻗으면 닿을 것 같다.',Math.round(q.x)-13,Math.round(q.y)-8,26,16,{act:'sfish',soft:1,gk:q.key,k:q.k,f:q.f}));
FIX.sea=[O('rope','올라가는 밧줄','다리 위로 이어진 밧줄.',394,30,16,44,{act:'rope',soft:1}),O('clam','커다란 조개','입을 꼭 다물고 있다. 뭔가 물고 있을지도.',566,404,46,34,{act:'clam',soft:1})];
DRAW.rope=(g,o,t)=>{for(let y=-30;y<44;y++)px(g,7+Math.sin(y/14+t/900)*1.5,y,2,1,y%5?'#d9c49a':'#a98c5c');px(g,4,40,9,5,'#e8505f');px(g,4,42,9,1,'#ffffff')};
DRAW.sfish=(g,o,t)=>{g.save();g.translate(13,8+Math.sin(t/260+o.gk)*1);if(o.f>0)g.scale(-1,1);g.rotate(Math.sin(t/150+o.gk)*.05);g.drawImage(fishArt(o.k),-14,-10);g.restore()};
DRAW.clam=(g,o,t)=>{const got=G.clam===line().v,op=got?1:Math.max(0,Math.sin(t/1700))*.35;sgShell(g,23,33,1.25,op,['#c8a0d8','#9a70b8','#ecd8f4'],!got);if(!got&&op>.1)glow(g,23,22,26,'#fff0ff',op)};
ACT.rope=()=>[['다리 위로 올라간다',()=>seaOut()]];
ACT.clam=o=>G.clam===line().v?[['살펴본다',tell(o.n,'이번 역에서 줄 것은 다 준 모양이다. 다음에 또 들러 보자.')]]:[['조개를 살살 간지럽힌다',()=>{G.clam=line().v;add('pearl',2);const c=4+R(5);G.won+=c;ding();feel(0,8);puff(589,420,'#f4ecff',14);log(`큰 조개가 입을 벌리고 무지개 진주 2개와 은화 ${c}닢을 내주었다.`);toast('무지개 진주 +2');save();renderUI()}]];
ACT.sfish=o=>[[`${josa(o.n,'을','를')} 손으로 잡는다 (E)`,()=>seaGrab(o)]];
let grabAt=0;
function seaGrab(o){const n=Date.now();if(n-grabAt<450||!playable())return;grabAt=n;P.go=null;P.face=o.x+13>P.x?1:-1;P.grab=n;if(Math.random()<(SEAF[o.k]?.[0]||.6)){const v=line().v;if(G.sfs?.v!==v)G.sfs={v,k:[]};G.sfs.k.push(o.gk);G.sfs.k=G.sfs.k.slice(-24);add(o.k);G.alb.fish[o.k]=1;cntUp(o.k);ding();puff(o.x+13,o.y+8,'#dff6ff',14);log(`${josa(o.n,'을','를')} 두 손으로 덥석 잡았다!`);toast(`${josa(o.n,'을','를')} 잡았어요!`);feel(0,5);if(someF(()=>F.room==='sea'))nearUp(1);emote('fish');save()}
  else{seaFlee.set(o.gk,{x:o.x+13,y:o.y+8,f:o.x+13>P.x?1:-1,k:o.k,at:performance.now()});if(seaFlee.size>40)seaFlee.delete(seaFlee.keys().next().value);puff(o.x+13,o.y+8,'#dff6ff',7);bell(hz(-3),0,.06,.25);log(pick(['손가락 사이로 쏙 빠져나갔다.','꼬리로 손등을 찰싹 치고 달아났다.','미끄덩! 놓쳤다.']))}pushPresence(1);renderUI()}
const seaGear=l=>!!(OUTFITS[l.o]?.dive||HATS[l.t]?.dive);
/* 숨이 다해서 저절로 올라오면 30분 동안 쉬어야 한다. 때는 캐릭터에 저장해서 새로 고쳐도 이어진다. 스스로 올라오면 상관없다 */
const SEARST=30*60e3,seaRest=()=>clamp((+G.seaRest||0)-Date.now(),0,SEARST),seaMin=()=>Math.ceil(seaRest()/60e3);
const seaTired=()=>{say('바다로 내려가는 사다리',`숨을 너무 오래 참아서 아직 어질어질하다. ${seaMin()}분 뒤에 다시 잠수할 수 있다.`)};
function seaIn(){if(seaRest())return seaTired();if(P.carry)return toast('업고 있는 동안에는 뛰어들 수 없어요');if(P.hold&&P.hold.k!=='rod'){putBack();P.hold=null}puff(416,612,'#e6f6fb',24);[0,.04,.1].forEach((q,i)=>bell(hz(10-i*6),q,.08,.3));go('sea',402,96);P.air=1;for(let i=0;i<3;i++)setTimeout(()=>G.room==='sea'&&puff(P.x,P.y-30,'#dff6ff',10),i*120);log(seaGear(G.look)?'잠수 장비를 갖추고 바다로 들어왔다. 숨 걱정 없이 돌아다닐 수 있다.':'맨몸으로 바다에 들어왔다. 45초 안에 스스로 올라가지 않으면 30분 동안 다시 잠수할 수 없다.')}
function seaOut(why){go('st',412,574);P.wet=Date.now()+WETT;puff(400,612,'#e6f6fb',18);bell(hz(9),0,.08,.4);log(why||'다리 위로 올라왔다. 온몸에서 물이 뚝뚝 떨어진다.');pushPresence(1);renderUI()}
/* 상어와 거북이는 때맞춰 지나가기만 한다 */
const seaPass=(per,dur,off,v)=>{const T=seaT()+off,n=Math.floor(T/per),q=(T-n*per)/dur;if(q>1)return null;const f=(n+v)%2?1:-1;return{n,f,x:f>0?-90+q*(SUBW+180):SUBW+90-q*(SUBW+180),y:150+((n*67+v*31)%180)+Math.sin(T*.7)*14}},shark=()=>seaPass(48,17,30,line().v),turtle=()=>seaPass(63,30,8,line().v+1);
let sharkN=-1,turtN=-1,upT=0;
STEPS.push(dt=>{if(G.room!=='sea')return;if(line().k!==2)return seaOut();if(P.hold&&!P.hold.n&&P.hold.k!=='rod')P.hold=null;
  if(seaGear(G.look))P.air=1;else{P.air=(P.air??1)-dt/AIRT;if(P.air<=0){G.seaRest=Date.now()+SEARST;seaOut('숨이 차서 푸하! 하고 물 위로 올라왔다. 30분은 쉬어야 다시 잠수할 수 있다.');toast('산소가 다 떨어졌어요! 30분 동안은 잠수할 수 없어요');return save()}}
  upT=P.y<=66&&keys.has('up')?upT+dt:0;if(upT>350){upT=0;return seaOut()}
  const s=shark();if(s&&s.n!==sharkN&&Math.hypot(s.x-P.x,s.y-P.y+20)<110){sharkN=s.n;emote('shark');log('바로 옆으로 상어가 스윽 지나갔다. 다행히 배가 부른 모양이다.');[0,.35,.6,.8].forEach(q=>bell(hz(-20),q,.11,.3));G.alb.shark=1;feel(0,4)}
  const u=turtle();if(u&&u.n!==turtN&&Math.hypot(u.x-P.x,u.y-P.y+20)<80){turtN=u.n;log('바다거북이 느긋하게 눈인사를 하고 갔다.');feel(0,8);bell(hz(12),0,.06,1);bell(hz(16),.2,.06,1)}
  for(const [k,q] of seaFlee)if(performance.now()-q.at>60e3)seaFlee.delete(k)});
EMO.shark='상, 상어다!!';
PUBS.push(()=>({sf:G.room==='sea'&&seaMine().length?[line().v,...seaMine().slice(-10)]:null}));
/* 배경: 위는 햇빛, 아래는 산호밭 */
let seaBg=null;
function seaScene(){if(seaBg)return seaBg;const W=SUBW,H=SEAH,c=mkc(W,H),g=c.getContext('2d'),r=rng(77);for(let y=0;y<H;y+=2){const q=y/H;px(g,0,y,W,2,q<.5?mix('#7fd4e8','#2f8fc4',q*2):mix('#2f8fc4','#1b4f8c',q*2-1))}px(g,0,0,W,5,'#d8f6fb');for(let x=0;x<W;x+=9)px(g,x,4+(x*7)%4,7,2,'#b4e8f2');
  // 먼 바위
  for(const [x,w,h,k] of [[60,150,120,'#256fa6'],[250,190,86,'#2670a8'],[520,210,140,'#2369a0'],[-20,90,170,'#22659c'],[690,80,190,'#22659c']])for(let j=0;j<h;j++){const q=Math.sqrt(j/h)*w/2+Math.sin(j/7+x)*4;px(g,x+w/2-q,H-40-h+j,q*2,1,k)}
  // 다리 기둥
  for(const x of [330,452]){px(g,x,0,12,150,'#5a4a4a');px(g,x+2,0,3,150,'#80685a');for(let i=0;i<14;i++)px(g,x-2+r()*12,20+r()*126,4,3,i%2?'#4f9a7a':'#cfd8c8');px(g,x-2,146,16,5,'#46607a')}
  // 가라앉은 배
  g.save();g.translate(96,372);g.rotate(-.14);for(let j=0;j<44;j++){const w=70-Math.max(0,j-18)*1.7;px(g,-w*.9,j-16,w*1.8,1,j%7===6?'#33404e':j<4?'#8a7460':'#5e5550')}for(const x of [-34,-10,14]){dot_(g,x,2,5,'#2a3442');dot_(g,x,2,3,'#1a3a5a')}px(g,-6,-78,6,64,'#5e5550');px(g,-6,-78,2,64,'#7d6e60');px(g,-30,-62,54,4,'#5e5550');for(let i=0;i<20;i++)px(g,-28+i*2.5,-57+Math.sin(i)*2,2,16+(i*7)%16,'rgba(216,206,186,.55)');g.restore();
  // 모래 바닥
  for(let x=0;x<W;x++){const h=44+Math.sin(x/50)*6+Math.sin(x/17)*2;px(g,x,H-h,1,h,'#d8c498');px(g,x,H-h,1,2,'#f2e4bc');px(g,x,H-h*.45,1,h*.45,'#c4ac7e')}for(let i=0;i<260;i++)px(g,r()*W,H-38+r()*36,3+r()*4,1,r()<.5?'#eedcae':'#b89c6e');
  // 산호, 말미잘, 불가사리
  const coral=(x,y,k,s)=>{const [a,b]=[['#f07a8a','#ffb0b8'],['#f0a04a','#ffd08a'],['#b07ae0','#dcb8ff'],['#5ac8b0','#a8f0dc']][k];const br=(x,y,A,l,w)=>{for(let i=0;i<l;i++){px(g,x+Math.cos(A)*i-w/2,y+Math.sin(A)*i,w,2,a);px(g,x+Math.cos(A)*i-w/2,y+Math.sin(A)*i,1,1,b)}if(w>2){const X=x+Math.cos(A)*l,Y=y+Math.sin(A)*l;br(X,Y,A-.5-r()*.2,l*.68,w-1);br(X,Y,A+.45+r()*.2,l*.68,w-1)}else dot_(g,x+Math.cos(A)*l,y+Math.sin(A)*l,1,b)};br(x,y,-Math.PI/2,s,5)};
  for(const [x,y,k,s] of [[214,444,0,17],[262,456,2,13],[318,442,1,15],[470,446,3,16],[508,458,0,12],[646,442,2,18],[688,456,1,13],[24,452,3,12]])coral(x,y,k,s);
  for(const [x,y,c1] of [[380,452,'#f2a05a'],[156,460,'#ef7f92'],[610,464,'#ffd75e']])for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++){const a=Math.atan2(j,i)+.3,R_=2+3.6*Math.abs(Math.cos(a*2.5));if(Math.hypot(i,j)<R_)px(g,x+i,y+j,1,1,Math.hypot(i,j)<1.5?'#fff2d0':c1)}
  for(const [x,y,w] of [[430,452,26],[290,464,18],[540,466,20],[180,466,14]]){for(let j=0;j<w*.55;j++){const q=Math.sqrt(1-((w*.55-j)/(w*.55+1))**2)*w/2;px(g,x-q,y-w*.55+j,q*2,1,j<3?'#8a9ab0':'#5f7088')}}return seaBg=c}
function seaBack(g,t){g.drawImage(seaScene(),0,0);const T=seaT();
  g.save();g.globalCompositeOperation='screen';for(let i=0;i<7;i++){const x=40+i*108+Math.sin(t/2600+i)*20,a=.09+.06*Math.sin(t/1300+i*2);g.fillStyle=`rgba(220,248,255,${a})`;g.beginPath();g.moveTo(x,0);g.lineTo(x+34,0);g.lineTo(x-40,360);g.lineTo(x-110,360);g.fill()}g.restore();
  // 멀리 지나가는 작은 물고기 떼
  for(let s=0;s<3;s++){const f=s%2?-1:1,x=((T*(14+s*5)+s*300)%(SUBW+200))-100,X=f>0?x:SUBW-x,Y=130+s*84+Math.sin(T*.5+s)*12;for(let i=0;i<13;i++){const a=X-f*(i*7%46)+Math.sin(t/300+i)*2,b=Y+(i*11%26)+Math.cos(t/260+i)*2;px(g,a,b,5,2,'#9fd4ec');px(g,a-f*3+(f<0?4:0),b-1,2,4,'#7cbcdc')}}
  // 해파리
  for(let i=0;i<4;i++){const x=90+i*180+Math.sin(T*.25+i*2)*30,y=130+i*37%120+Math.sin(T*.5+i)*18,p=Math.sin(t/420+i),c=['#ffc8e0','#d8c8ff','#c8f0ff','#ffe0c8'][i];glow(g,x,y,26,c,.35);for(let j=0;j<8;j++){const w=Math.sqrt(1-((8-j)/9)**2)*(9+p);px(g,x-w,y-6+j,w*2,1,rgba_(c,.8))}for(let k=-6;k<=6;k+=3)for(let j=0;j<12-p*2;j+=2)px(g,x+k+Math.sin(j/3+t/300+k)*1.5,y+3+j,1,2,rgba_(c,.65))}
  const u=turtle();if(u){g.save();g.translate(u.x,u.y);if(u.f<0)g.scale(-1,1);const s=Math.sin(t/420);g.fillStyle='#7fae6a';for(const [x,y,a] of [[10,3,.5+s*.5],[-12,3,-.4-s*.3]]){g.save();g.translate(x,y);g.rotate(a);px(g,-3,0,7,15,'#6a9a5a');px(g,-3,0,2,15,'#9ac888');g.restore()}px(g,18,-4,10,8,'#8fbf78');px(g,24,-2,2,2,'#1a2a20');for(let j=0;j<16;j++){const w=Math.sqrt(1-((j-9)/10)**2)*20;px(g,-w,-11+j,w*2,1,j<4?'#b08a4a':j>12?'#e0c88a':'#8a6432')}for(const [x,y] of [[-10,-6],[0,-8],[9,-6],[-4,-1],[6,-1]])px(g,x,y,6,4,'#6a4a24');g.restore()}
  const s=shark();if(s)sharkDraw(g,s,t);
  for(const [k,q] of seaFlee){const e=(performance.now()-q.at)/1000;if(e>.9)continue;g.save();g.globalAlpha=1-e/.9;g.translate(q.x+q.f*e*190,q.y-e*20);if(q.f>0)g.scale(-1,1);g.drawImage(fishArt(q.k),-14,-10);g.restore()}
  for(let i=0;i<26;i++){const q=(t/(5200+i%5*900)+i*.17)%1,x=(i*113)%SUBW+Math.sin(t/500+i)*4,z=1+i%3;px(g,x,SEAH-40-q*430,z+1,z+1,`rgba(220,246,255,${.55*Math.sin(q*Math.PI)})`)}}
function sharkDraw(g,s,t){g.save();g.translate(s.x,s.y);if(s.f<0)g.scale(-1,1);const w=Math.sin(t/260)*4,c='#6f8ba6',d='#4d6681',b='#dfe9f0';for(let x=-46;x<=46;x++){const q=(x+46)/92,H=x>18?14*Math.sqrt(Math.max(0,1-((x-18)/29)**2)):4+10*Math.sqrt(Math.max(0,(x+46)/64)),y=x<0?Math.sin(q*3+t/260)*(1-q)*3.4:0;px(g,x,y-H*.62,1,H*.42,d);px(g,x,y-H*.24,1,H*.5,c);px(g,x,y+H*.24,1,H*.34,b)}
  for(let i=0;i<14;i++)px(g,-4+i*.7,-9-(14-i),Math.max(1,i*.9),1,d);g.save();g.translate(-46,w*.5);g.rotate(w*.04);for(let i=0;i<15;i++){px(g,-i,-i-1,5,2,d);if(i<10)px(g,-i*.8,i,4,2,d)}g.restore();for(let i=0;i<12;i++)px(g,8-i*.9,5+i,9-i*.6,1,d);
  px(g,33,-4,3,3,'#ffffff');px(g,34,-4,2,3,'#101828');for(let i=0;i<4;i++)px(g,20-i*3,-3,1,6,d);px(g,28,5,13,1,'#3a4a60');for(let i=0;i<4;i++)px(g,30+i*3,6,2,2,'#ffffff');g.restore()}
/* 헤엄치는 사람 */
function swimDraw(g,sp,x,y,f,o,look,t){const b=Math.sin(t/480+x*.03)*2.4,a=o.walk?f*.42:o.dance?0:Math.sin(t/900+x)*.05,gb=o.pid===G.pid&&Date.now()-(P.grab||0)<300;g.save();g.translate(Math.round(x),Math.round(y-20+b));g.rotate(a);if(gb)g.translate(f*4,0);drawChar(g,sp,0,20,f,t+(o.dt||0),{walk:o.walk||!o.dance&&(t/420|0)%4===0,dance:o.dance,noShadow:1,sq:pokeSq(o.pid),sleep:cryOn(o.pid)});pokeMark(g,0,20,o.pid);if(o.cheer)cheerDraw(g,0,20,o.pid,SKINS[look.s][1],t);if(gb)for(const q of [-14,-9])px(g,f*15-(f<0?5:0),q+5,5,3,SKINS[look.s][1]);g.restore();
  if(o.fish||o.hold?.k==='rod')seaRod(g,x,y+b,f,o,t,SKINS[look.s][1]);if(o.fish===4){g.save();if(f<0){g.translate(Math.round(x)*2,0);g.scale(-1,1)}fishUp(g,x,y+b,t,Date.now()-o.fa,{...o,fdy:SEADY},SKINS[look.s][1]);g.restore()}
  for(let i=0;i<5;i++){const q=(t/1500+i*.2+x*.001)%1,X=x+f*13+Math.sin(q*9+i)*3,Y=y-24-q*44,z=1+i%3;px(g,X,Y,z+1,z+1,`rgba(235,250,255,${.85*(1-q)})`);px(g,X,Y,1,1,`rgba(255,255,255,${1-q})`)}
  if(o.show)showDraw(g,x,y,t,o.show,SKINS[look.s][1]);
  if(o.pid===G.pid&&P.air<1){const w=32,q=Math.max(0,P.air);px(g,x-w/2-1,y+7,w+2,5,'#10203c');px(g,x-w/2,y+8,w*q,3,q<.25?(t/200|0)%2?'#ff7a6a':'#ffd0c0':'#8fe0ff')}}
