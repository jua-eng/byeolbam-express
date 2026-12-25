/* ===== 기관실: 열차 맨 오른쪽 칸. 달릴 때는 차장이 운전석에 앉아 있고, 서 있을 때는 소파에 내려와 차를 마신다 ===== */
CARS.cab={n:'기관실',no:'No 1883',w:400,win:[[34,28,66,48],[132,28,66,48],[258,20,112,62]],wall:'#3c3348',wall2:'#2c2638',floor:'#54443c',ceil:'#d9cbb2',cur:'',carpet:'#5e2c3a'};
ORDER.push('cab');AIS.cab=153;
const cabGo=()=>line().moving,CABS={x:286,y:131},CABR={x:92,y:119},cabAt=()=>cabGo()?CABS:CABR;
/* 차장은 열차가 움직이는지에 따라 자리가 바뀌므로 자리를 물어볼 때마다 다시 센다 */
const cabMan={t:'cabman',n:'차장',get d(){return cabGo()?'앞을 보며 레버를 천천히 밀고 있다.':'소파에 내려와 찻잔을 들고 쉬는 중이다.'},get x(){return cabAt().x-15},get y(){return cabAt().y-34},w:30,h:44,act:'cabman',soft:1};
FIX.cab=[O('cabsofa','차장의 소파','오래 앉은 자리가 폭 꺼져 있다. 옆자리가 비어 있다.',36,92,76,36,{act:'seat',sx:56,sy:134,ly:119,win:1}),
  O('cabtea','찻주전자 난로','작은 무쇠 난로 위에서 주전자가 보글거린다.',124,86,28,38,{act:'cabtea'}),
  O('cabmap','노선도','다섯 역이 금색 선으로 둥글게 이어져 있다.',206,30,42,46,{act:'cabmap',wall:1}),
  O('cabpipe','','',380,17,20,102,{wall:1,nohit:1}),
  O('cabseat','운전석','가죽을 덧댄 높은 의자. 차장만 앉을 수 있다.',272,100,28,36,{soft:1,nohit:1}),
  O('cabctl','운전대','커다란 레버와 놋쇠 계기판, 손때 묻은 브레이크 바퀴.',304,84,72,44,{act:'cabctl'}),
  O('coal','석탄 통','까만 석탄과 삽 한 자루.',330,190,48,30,{act:'coal'}),cabMan,
  O('cushion','엔진실 깔개','바닥이 은은하게 따뜻하다. 엔진이 바로 밑에 있다.',150,204,84,26,{act:'seat',sx:172,sy:236,ly:222,two:212}),DEP(180,92)];
Object.assign(MC,{cabsofa:'#d98a92',cabtea:'#ff9a5c',cabctl:'#ecd08e',cabman:'#8fa8f0',coal:'#4a5064',cabmap:'#8fd0a5'});
DRAW.cabsofa=(g,o)=>{px(g,2,0,72,24,'#2c1a2c');px(g,3,1,70,22,'#8b3a45');px(g,3,1,70,3,'#b8606a');for(let i=0;i<5;i++)px(g,12+i*13,10,2,2,GOLDL);px(g,0,10,9,22,'#2c1a2c');px(g,1,11,7,20,'#a04a55');px(g,1,11,7,2,'#c87078');px(g,67,10,9,22,'#2c1a2c');px(g,68,11,7,20,'#a04a55');px(g,68,11,7,2,'#c87078');px(g,9,20,58,11,'#7a303c');px(g,9,20,58,3,'#b8606a');px(g,37,20,1,11,'#5c222c');px(g,4,32,5,4,'#c9a35a');px(g,67,32,5,4,'#c9a35a')};
DRAW.cabtea=(g,o,t)=>{px(g,2,14,24,20,'#23263a');px(g,3,15,22,18,'#3c4160');px(g,0,12,28,3,'#555c80');const f=Math.floor(t/150)%3;px(g,7,20,14,9,'#15131f');px(g,9,24-f%2,5,5+f%2,'#ff8a3c');px(g,14,25-(f>1),4,4+(f>1),'#ffc45a');px(g,4,34,4,4,'#23263a');px(g,20,34,4,4,'#23263a');px(g,7,3,13,9,'#b8783c');px(g,7,3,13,2,'#e8b070');px(g,8,4,3,6,'#e0a058');px(g,20,5,4,2,'#b8783c');px(g,23,3,2,3,'#b8783c');px(g,11,0,5,3,'#8a5428');for(let i=0;i<3;i++){const q=(t/1800+i/3)%1;px(g,24+Math.sin(t/300+i*2)*2,1-q*16,3,2,`rgba(255,255,255,${.6*(1-q)})`)}};
DRAW.cabmap=(g,o,t)=>{px(g,0,0,42,46,'#5b3a26');px(g,1,1,40,44,GOLD);px(g,3,3,36,40,'#f1e2bf');const P_=[[21,9],[33,18],[28,34],[14,34],[9,18]],C=['#7fb4e8','#f08ab0','#f0963c','#3fa8c0','#6fae5a'],on_=G.trn.v%5;for(let i=0;i<5;i++){const [a,b]=P_[i],[c,d]=P_[(i+1)%5];for(let q=0;q<=14;q++)px(g,a+(c-a)*q/14,b+(d-b)*q/14,1,1,'#b08a4a')}P_.forEach(([x,y],i)=>{px(g,x-2,y-2,5,5,'#54341f');px(g,x-1,y-1,3,3,C[i]);if(i===on_&&Math.floor(t/500)%2)px(g,x-1,y-6,3,3,'#e8303c')})};
DRAW.cabpipe=g=>{px(g,0,0,20,102,'#2a2438');for(const [x,w,c,l] of [[3,5,'#a8683a','#e0a468'],[11,6,'#7d86a0','#c4cce0']]){px(g,x,0,w,102,c);px(g,x+1,0,1,102,l);for(const y of [14,48,82]){px(g,x-1,y,w+2,4,mix(c,'#000000',.3));px(g,x-1,y,w+2,1,l)}}};
DRAW.cabseat=(g)=>{px(g,3,0,8,22,'#2a1a20');px(g,4,1,6,20,'#9a5a38');px(g,4,1,6,2,'#d09060');px(g,3,20,24,7,'#2a1a20');px(g,4,21,22,5,'#9a5a38');px(g,4,21,22,2,'#c88450');px(g,13,27,4,7,'#8a93a8');px(g,7,33,16,3,'#5a6278')};
/* 계기판 바늘은 속도를 따라 움직인다 */
DRAW.cabctl=(g,o,t)=>{const v=clamp(line().speed||0,0,1);px(g,2,12,68,30,'#221c2e');px(g,3,13,66,28,'#5a4636');px(g,3,13,66,2,'#8a6c50');px(g,3,38,66,3,'#3c2c22');px(g,0,9,72,5,'#c9a35a');px(g,0,9,72,1,'#f6e0a0');
  for(const [x,k] of [[14,0],[33,1],[52,2]]){ell(g,x,26,8,8,'#c9a35a');ell(g,x,26,6,6,'#fff6e0');for(const [a,b] of [[-5,2],[-3,-3],[0,-5],[3,-3],[5,2]])px(g,x+a,26+b,1,1,'#6a4a3a');const a=-2.5+(k?.6+Math.sin(t/900+k*2)*.25:0)+v*1.9;for(let i=0;i<5;i++)px(g,x+Math.sin(a)*i,26-Math.cos(a)*i,1,1,'#d8303c');px(g,x,26,1,1,'#3a2a2a')}
  const a=v>.05?-.35+Math.sin(t/1300)*.05:.5,X=20+Math.sin(a)*22,Y=10-Math.cos(a)*22;for(let i=0;i<=20;i++)px(g,20+(X-20)*i/20-1,10+(Y-10)*i/20,3,2,'#b9c0d4');ell(g,Math.round(X),Math.round(Y),4,4,'#8a2430');ell(g,Math.round(X),Math.round(Y),3,3,'#e0505c');px(g,X-2,Y-2,2,2,'#ffb0b0');
  const w=v>.05?Math.sin(t/1100)*.4:0;for(let i=0;i<22;i++){const q=i/22*TAU;px(g,54+Math.cos(q)*10-1,3+Math.sin(q)*10-1,3,3,'#8a5c3c');px(g,54+Math.cos(q)*10-1,3+Math.sin(q)*10-1,1,1,'#d8a06c')}for(let k=0;k<3;k++)for(let i=0;i<9;i++)px(g,54+Math.cos(w+k*TAU/3)*i,3+Math.sin(w+k*TAU/3)*i,2,1,'#c9a35a');ell(g,54,3,2,2,'#f6e0a0')};
DRAW.coal=(g)=>{for(const [x,y,w] of [[10,4,28],[6,7,36],[16,1,14]])px(g,x,y,w,8,'#1c1e2a');for(const [x,y] of [[12,4],[20,2],[28,5],[35,8],[8,9],[24,8]]){px(g,x,y,5,4,'#343848');px(g,x+1,y,2,1,'#6a7088')}px(g,2,12,44,17,'#3a2618');px(g,3,13,42,15,'#7a5136');px(g,3,13,42,2,'#a6764f');px(g,3,20,42,1,'#54341f');px(g,8,12,3,17,'#59627e');px(g,37,12,3,17,'#59627e');for(let i=0;i<16;i++)px(g,40+i*.5,10-i,2,1,'#b98a58');px(g,46,-8,5,2,'#b98a58')};
/* 운전할 때는 레버를 잡고, 쉴 때는 찻잔을 든다. 안내하러 나가 있으면 자리를 비운다 */
DRAW.cabman=(g,o,t)=>{if(gdMan?.room==='cab')return;const dr=cabGo(),x=15,y=34,b=dr&&Math.floor(t/480)%2?1:0;drawChar(g,sprite(COND),x,y+b,dr?1:P.x<o.x-6?-1:1,t,{noShadow:1});
  if(dr){for(let i=0;i<14;i++)px(g,x+9+i,y-11+b-i*.35,3,3,'#24356b');px(g,x+22,y-17+b,4,4,'#ffe0c8')}
  else{const s=(t/5200)%1,up=s<.24?Math.sin(s/.24*Math.PI):0,X=x+10-up*4,Y=y-9-up*6;px(g,X,Y,7,5,'#ffffff');px(g,X,Y,7,1,'#a5525e');px(g,X+7,Y+1,2,3,'#ffffff');px(g,X-1,Y+5,9,1,'#e0d4c0');px(g,X-2,Y+2,3,3,'#ffe0c8');for(let i=0;i<2;i++){const q=(t/1500+i/2)%1;px(g,X+2+Math.sin(t/260+i*3)*2,Y-3-q*9,2,2,`rgba(255,255,255,${.6*(1-q)})`)}}};
/* 기적은 함께 탄 친구에게도 들린다 */
let cabWh=0,cabWhAt=0;const cabToot=v=>{for(const [n,a,l] of [[-5,0,.5],[-1,0,.5],[2,0,.5],[-5,.62,1.3],[-1,.62,1.3],[2,.62,1.3]])bell(hz(n),a,v,l)};
PUBS.push(()=>({ch:cabWh}));
FRS.push((p,first)=>{const n=num(p.ch,0,9e15);if(!first&&n>(F.cabWh||0)&&Date.now()-n<9e3){cabToot(.05);log(`${josa(F.name,'이','가')} 기관실에서 기적을 울렸다. 부우우웅!`)}F.cabWh=n});
function cabWhistle(){if(Date.now()-cabWhAt<2500)return toast('증기가 다시 차오를 때까지 조금만 기다려 주세요');cabWhAt=cabWh=Date.now();cabToot(.09);for(let i=0;i<3;i++)puff(CABS.x+40+i*8,40,'#ffffff',8);feel(0,3);log('줄을 당겼다. 부우우웅! 온 열차에 기적 소리가 퍼졌다.');pushPresence(1)}
ACT.cabctl=o=>[['기적을 울린다',cabWhistle],['살펴본다',()=>say(o.n,cabGo()?`바늘이 가볍게 떨린다. ${stName(line())}까지 ${mmss(line().left)} 남았다.`:'바늘이 모두 0을 가리킨다. 레버는 아직 따뜻하다.')]];
ACT.cabmap=o=>[['노선을 살펴본다',()=>say(o.n,`${o.d} 빨간 표시가 ${stName(line())}에서 깜빡인다.`)]];
ACT.cabtea=o=>[['차를 한 잔 따라 마신다',()=>{feel(12,6);bell(hz(9),0,.06,.3);puff(P.x,P.y-24,'#ffffff',8);say(o.n,'차장이 아끼는 홍차다. 귤껍질 향이 난다. (온기 +12)')}],['살펴본다',tell(o.n,o.d)]];
ACT.coal=o=>[['석탄을 한 삽 넣는다',()=>{clack(.5);[0,.12,.3].forEach((q,i)=>bell(hz(-16+i*3),q,.08,.3));puff(354,186,'#ffb45c',14);feel(6,0,-2);log(cabGo()?'석탄을 한 삽 넣었다. 엔진이 신나게 칙칙폭폭 한다.':'석탄을 한 삽 넣었다. 출발할 때 힘이 나겠다.')}],['살펴본다',tell(o.n,o.d)]];
const CABT={go:['“손님, 앞을 보세요. 이 자리에서 보는 풍경이 제일 좋습니다. 그래서 아무에게도 안 비켜 드리지요.”','“레버는 세게 밀면 안 됩니다. 열차도 졸릴 때가 있거든요.”','“속도요? 별이 흘러가는 속도에 맞추고 있습니다.”','“달리는 동안에는 눈을 뗄 수가 없군요. 이야기는 귀로 듣겠습니다.”'],
  stop:['“역에 서 있을 때가 제 쉬는 시간입니다. 옆자리 비었으니 앉으시지요.”','“급할 것 없습니다. 손님이 버튼을 누르실 때까지 이 열차는 어디도 안 갑니다.”','“이 찻잔은 첫 손님이 놓고 가신 겁니다. 언젠가 돌려드리려고 씻어 두지요.”','“무릎이 좀 쑤시네요. 백 년쯤 앉아 있었더니.”','“모자를 벗으면 머리가 눌려 있습니다. 못 본 걸로 해 주십시오.”']};
let cabTi=0;
ACT.cabman=o=>[['말을 건다',()=>{const L=CABT[cabGo()?'go':'stop'];feel(0,2);say('차장',L[cabTi++%L.length])}],
  ['다음 역을 묻는다',()=>{const L=line();say('차장',L.moving?`“${josa(stName(L),'으로','로')} 가는 길입니다. ${mmss(L.left)} 남았습니다.”`:`“지금은 ${stName(L)}입니다. 벽의 빨간 버튼으로 가고 싶은 곳을 말씀해 주세요.”`)}],
  [cabGo()?'수고하신다고 인사한다':'옆에서 같이 쉰다',()=>{if(cabGo()){emote('wave');return say('차장','“고맙습니다. 손님도 좋은 밤 되십시오.”\n차장이 앞을 본 채 모자챙을 살짝 들었다.')}const s=FIX.cab[0];sit(s);feel(4,8);log('차장과 나란히 앉아 창밖을 보았다. 주전자가 보글보글 끓는다.')}],
  ['열차 안내를 다시 듣는다',()=>gdAgain()]];
