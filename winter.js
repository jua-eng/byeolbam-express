/* ===== 눈꽃마을 아래쪽: 들어가 앉는 이글루, 눈꽃 튜브 썰매 / 접속 코인 상점의 산타모자와 솜털 목도리 ===== */

/* ---------- 솜털 빨간 목도리 ---------- 두 가닥 끝에 새하얀 솜뭉치. 걸을 때마다 가닥이 살짝 흔들린다 */
const fluffy=(g,x,y)=>{for(const [j,a,w] of [[-2,-1,3],[-1,-2,5],[0,-3,7],[1,-2,5],[2,-1,3]])px(g,x+a,y+j,w,1,'#aeb4cc');for(const [j,a,w] of [[-2,-1,2],[-1,-2,4],[0,-2,5],[1,-1,3]])px(g,x+a,y+j,w,1,'#ffffff');px(g,x+1,y+1,1,1,'#e2e6f2')};
SCARVES.push({n:'솜털 빨간 목도리',at:21,cc:5,soft:1,x:g=>{const O='#6a1220',D='#a81f30',R='#d5303e',L='#f0626a';px(g,16,36,17,1,O);px(g,14,37,21,4,O);px(g,16,41,17,1,O);px(g,15,37,19,3,R);px(g,16,40,17,1,D);px(g,16,37,16,1,L);for(let x=17;x<33;x+=3){px(g,x,38,1,2,D);px(g,x+1,38,1,1,L)}},
  // 늘어진 두 가닥은 목에 감은 부분(41줄까지)의 바로 아래에서 시작한다. 감은 부분을 덮지 않는다
  bell:(g,d)=>{const O='#6a1220',D='#a81f30',R='#d5303e',L='#f0626a',s=Math.sign(d);for(const [x0,n,q] of [[18,3,s],[27,5,s]]){for(let j=0;j<n;j++){const x=x0+(j>1?q:0);px(g,x-1,42+j,6,1,O);px(g,x,42+j,4,1,j?R:D);if(j){px(g,x,42+j,1,1,L);px(g,x+3,42+j,1,1,D)}}fluffy(g,x0+q+2,42+n)}}});
const SMUF=SCARVES.length-1;

/* ---------- 이글루 ---------- 안으로 걸어 들어간다. 안에 있으면 앞벽이 비쳐서 속이 보인다 */
const IGX=118,IGY=652,IGW=176,IGH=112; // 문 앞 가운데와 크기
const igIn=(x,y)=>Math.abs(x-IGX)<IGW/2-10&&y>IGY-54&&y<IGY-5;
let igA=1;
/* 내가 밖에 있으면 안에 있는 사람과 동물은 그리지 않는다. 이름도 안 보이고, 채팅 말풍선만 벽 너머로 들린다 */
const igHid=q=>!!q&&G.room==='st'&&line().k===0&&igA>.5&&igIn(q.x,q.y),igHidF=()=>igHid(rideF()||Fpos);
/* 얼음벽돌 돔 한 장. 줄마다 벽돌을 반 칸씩 어긋나게 쌓는다 */
let igC=null;function igArt(){if(igC)return igC;const W=IGW+8,H=IGH+8,c=mkc(W,H),g=c.getContext('2d'),cx=W/2,base=H-4,O='#7f96bd',r=rng(77),row=[];let y=base;const hs=[15,15,14,14,13,12,11,9,7];
  const half=v=>{const q=clamp(v/IGH,0,1);return IGW/2*Math.sqrt(Math.max(0,1-q**2.3))};
  for(let j=0;j<=IGH;j++){const w=Math.round(half(j));if(w<1)continue;px(g,cx-w-1,base-j,w*2+2,1,O);px(g,cx-w,base-j,w*2,1,'#e3ecfa')}
  hs.forEach((h,n)=>{const top=y-h;for(let j=0;j<h;j++){const Y=top+j,w=Math.round(half(base-Y));if(w<2)continue;for(let x=-w;x<w;x++){const u=x/w;px(g,cx+x,Y,1,1,u<-.55?'#f7fbff':u<.15?'#eaf2fd':u<.6?'#d6e2f5':'#bccdea')}}
    const n_=Math.max(3,11-n),W2=half(base-y+h/2);for(let i=0;i<=n_;i++){const a=(i+(n%2)*.5)/n_*Math.PI,x=-Math.cos(a)*W2;if(Math.abs(x)>=W2-2||a>Math.PI)continue;px(g,Math.round(cx+x),top+1,1,h-1,x>W2*.4?'#9db2d8':'#b9cae8');px(g,Math.round(cx+x)+1,top+2,1,h-3,'#ffffff')}
    const w=Math.round(half(base-top));if(w>2){px(g,cx-w,top,w*2,1,'#b0c2e4');px(g,cx-w+1,top+1,w*1.3,1,'#ffffff')}y=top});
  // 꼭대기와 어깨에 쌓인 눈
  for(let x=-50;x<=50;x++){const v=Math.sqrt(Math.max(0,1-(x/52)**2)),t=base-IGH*Math.pow(Math.max(0,1-(x/(IGW/2))**2),1/2.3),h=3+v*6+Math.sin(x*.42)*2.2+Math.sin(x*.17)*1.6;px(g,cx+x,Math.round(t)-1,1,Math.round(h),'#ffffff');px(g,cx+x,Math.round(t)-1+Math.round(h),1,1,'#c4d3ec')}
  // 둥근 창 둘
  for(const s of [-1,1]){const X=cx+s*56,Y=base-46;dot_(g,X,Y,9,O);dot_(g,X,Y,8,'#ffffff');dot_(g,X,Y,6,'#8a5a34');dot_(g,X,Y,5,'#ffd88a');px(g,X-3,Y-3,3,2,'#fff6d8');px(g,X,Y-5,1,11,'#a9774a');px(g,X-5,Y,11,1,'#a9774a')}
  return igC={c,W,H,cx,base,half}}
/* 앞으로 나온 입구 굴: 폭 60, 가운데가 뚫려 있다 */
let igT=null;function igTun(){if(igT)return igT;const c=mkc(76,70),g=c.getContext('2d'),O='#7f96bd',arc=(rx,ry,col,b=66)=>{for(let j=0;j<=ry;j++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(j/ry)**2.4)));if(w)px(g,38-w,b-j,w*2,1,col)}};
  arc(35,60,O);arc(34,59,'#e3ecfa');arc(34,59,'#dbe6f7');for(let j=0;j<=59;j++){const w=Math.round(34*Math.sqrt(Math.max(0,1-(j/59)**2.4)));if(w){px(g,38-w,66-j,Math.ceil(w*.7),1,'#f7fbff');px(g,38+w-6,66-j,6,1,'#b7c9e8')}}
  // 굴 둘레의 쐐기 벽돌
  for(let i=1;i<9;i++){const a=i/9*Math.PI,C=-Math.cos(a),S=Math.sin(a);for(let q=0;q<13;q++){px(g,Math.round(38+C*(22+q)),Math.round(66-S*(47+q)),1,1,'#a9bcdf')}}
  arc(22,48,O);g.save();g.globalCompositeOperation='destination-out';arc(21,47,'#000');g.restore();
  for(let x=-24;x<=24;x++){const t=66-59*Math.pow(Math.max(0,1-(x/34)**2),1/2.4),h=3+Math.sin(x*.5)*1.6+(24-Math.abs(x))*.12;px(g,38+x,Math.round(t)-1,1,Math.round(h),'#ffffff')}
  return igT=c}
/* 속: 얼음 바닥, 안벽, 털가죽 깔개, 등불 */
DRAW.igb=(g,o,t)=>{const A=igArt();g.save();g.translate(IGX-o.x,IGY-o.y);ovl(g,0,-3,IGW/2+7,8,'rgba(90,110,150,.28)');
  if(igA<.98){for(let j=0;j<=IGH-8;j++){const w=Math.round(A.half(j+6))-6;if(w<2)continue;const wall=j>50;px(g,-w,-j,w*2,1,wall?mix('#4c6494','#26365c',clamp((j-50)/62,0,1)):mix('#cfdcf2','#a9bddf',j/50))}
    for(let n=0;n<4;n++){const y=-64-n*13,w=Math.round(A.half(-y+6))-6;if(w<8)continue;px(g,-w,y,w*2,1,'#5f78aa');for(let x=-w+((n%2)*11)+6;x<w;x+=22)px(g,x,y+1,1,12,'#5f78aa')}px(g,-80,-51,160,2,'#7f98c8');
    // 줄 전구
    for(let i=0;i<=16;i++){const x=-56+i*7,y=-80+Math.sin(i/16*Math.PI)*7;px(g,x,y,7,1,'#2c3c62');if(i%2){const c=['#ffcf6b','#ff8a8a','#8fd8ff','#b8f08c'][(i>>1)%4],k=Math.sin(t/500+i)>0;px(g,x,y+1,2,3,k?c:mix(c,'#26365c',.45))}}
    ovl(g,0,-24,30,9,'#8a6a56');ovl(g,0,-25,29,8,'#fff8ee');ovl(g,0,-25,22,5,'#f3e6d6');for(let i=0;i<12;i++)px(g,-24+i*4.2,-25+Math.sin(i*2.1)*5,2,1,'#e0cdb8')}
  g.restore()};
/* 방석은 바닥에 깔린 것이라 사람보다 늘 먼저 그린다(game.js의 그리는 순서) */
DRAW.igseat=(g,o,t)=>{if(igA>.98)return;ovl(g,o.w/2,o.h-6,o.w/2,5,'#5a3a3e');ovl(g,o.w/2,o.h-8,o.w/2-1,5,o.i?'#5f8fc8':'#d85c66');ovl(g,o.w/2,o.h-9,o.w/2-5,3,o.i?'#86b2e2':'#ee8a90');for(const x of [o.w*.28,o.w*.72])px(g,x-1,o.h-10,3,2,'#ffffff')};
DRAW.igst=(g,o,t)=>{if(igA>.98)return;const f=Math.floor(t/140)%3;px(g,1,22,20,9,'#3a4058');px(g,0,20,22,3,'#59627e');px(g,3,24,16,5,'#1c2034');px(g,5,25-f%2,4,4+f%2,'#ff8a3c');px(g,10,24+f%2,5,5-f%2,'#ffb84a');px(g,7,26,6,2,'#fff0a8');px(g,3,12,16,8,'#c4574c');px(g,3,12,16,2,'#e88a78');px(g,1,11,20,2,'#8a3a38');px(g,9,8,4,3,'#e8c070');for(let i=0;i<3;i++){const q=(t/1500+i/3)%1;px(g,8+i*3+Math.sin(q*6+i)*2,6-q*16,2,2,`rgba(255,255,255,${(1-q)*.6})`)}};
/* 앞벽: 안에 있을 때만 비친다. 속이 깊은 순서대로 그려지도록 맨 앞에서 그린다 */
DRAW.igf=(g,o,t)=>{const A=igArt(),want=igIn(P.x,P.y)?0:1;igA+=(want-igA)*.12;if(Math.abs(want-igA)<.02)igA=want;g.save();g.translate(IGX-o.x,IGY-o.y);
  // 어두운 굴 속과 새어 나오는 불빛
  if(igA>.02){g.globalAlpha=igA;const c=igFull();g.drawImage(c,-A.cx,-A.base-0)}
  g.globalAlpha=1;if(igA<.98){for(let j=0;j<=IGH;j+=1){const w=Math.round(A.half(j));if(w<2)continue;px(g,-w-1,-j,5,1,'#eaf2fd');px(g,w-4,-j,5,1,'#bccdea');px(g,-w-2,-j,1,1,'#7f96bd');px(g,w+1,-j,1,1,'#7f96bd');if(j>IGH-6)px(g,-w,-j,w*2,1,'#ffffff')}}
  g.restore()};
/* 돔에서 굴이 붙는 자리를 뚫어 둔 앞면 */
let igF=null;function igFull(){if(igF)return igF;const A=igArt(),c=mkc(A.W,A.H+4),g=c.getContext('2d');g.drawImage(A.c,0,0);g.drawImage(igTun(),A.cx-38,A.base-66);
  // 문 안쪽: 따뜻한 어둠
  const b=mkc(A.W,A.H+4),h=b.getContext('2d');for(let j=0;j<=47;j++){const w=Math.round(21*Math.sqrt(Math.max(0,1-(j/47)**2.4)));if(w){px(h,A.cx-w,A.base-j,w*2,1,mix('#e0a868','#4a3c5c',clamp(j/34,0,1)))}}
  const o=mkc(A.W,A.H+4),q=o.getContext('2d');q.drawImage(A.c,0,0);q.globalCompositeOperation='destination-out';for(let j=0;j<=47;j++){const w=Math.round(21*Math.sqrt(Math.max(0,1-(j/47)**2.4)));if(w)px(q,A.cx-w,A.base-j,w*2,1,'#000')}q.globalCompositeOperation='source-over';q.drawImage(b,0,0);q.drawImage(igTun(),A.cx-38,A.base-66);return igF=o}
/* 코코아는 한 사람에 한 잔씩. 받은 잔을 갖고 있거나 받은 지 10분이 안 됐으면 더 주지 않는다 */
const igCup=o=>{if(G.items.cocoa||P.hold?.k==='cocoa')return say(o.n,'이미 코코아를 한 잔 가지고 있다. 식기 전에 마시자.');
  cool('igc',600,()=>{add('cocoa');clack(.2);[12,16,19].forEach((q,i)=>bell(hz(q),i*.08,.06,.3));puff(P.x,P.y-20,'#fff2e0',6);log('냄비에서 코코아를 한 잔 떴다. 마시멜로도 동동 띄웠다.');toast('코코아 한 잔을 받았어요');if(!P.hold)hold('cocoa');renderUI()},'코코아는 한 사람에 한 잔씩이다. 10분쯤 지나면 다시 한 잔을 떠 갈 수 있다.',o.n)};
ACT.igst=o=>[['코코아를 한 잔 받는다',()=>igCup(o)],['불을 쬔다',()=>{feel(5,14);puff(P.x,P.y-24,'#ffcf87',8);say(o.n,'얼음집 안인데 뺨이 발그레해진다. (온기 +14)')}],['코코아 냄비를 젓는다',()=>{const c=someF(()=>igIn(F.x,F.y)&&F.room==='st');feel(8,6);bell(hz(12),0,.05,.3);say(o.n,c?'다 같이 한 모금씩 나눠 마셨다. 달콤한 김이 천장까지 올라간다.':'달콤한 김이 천장까지 올라간다.')}],['살펴본다',tell(o.n,o.d)]];
ACT.igd=o=>igIn(P.x,P.y)?[['밖으로 나간다',()=>route([IGX,IGY+14])]]:[['안으로 들어간다',()=>{route([IGX,IGY-24]);log('이글루 안으로 허리를 숙이고 들어갔다. 바람 소리가 뚝 그쳤다.')}],['벽을 똑똑 두드린다',tell(o.n,'단단하다. 얼음벽돌 틈으로 노란 불빛이 새어 나온다.',2)]];
{const base=villageObjs;villageObjs=k=>{const a=base(k);if(k!==0)return a;const O_=(t,n,d,x,y,w,h,e)=>a.push({t,n,d,x,y,w,h,k,...e}),W=(x,y,w,h,dep)=>O_('igw','','',x,y,w,h,{dep,nohit:1}),D='얼음벽돌을 둥글게 쌓아 만든 집. 안에는 화로와 방석이 있고, 네 명까지 앉을 수 있다.';
  O_('igb','','',IGX-88,IGY-112,176,48,{soft:1,nohit:1});O_('igf','이글루',D,IGX-88,IGY-112,176,108,{soft:1,nohit:1});O_('igd','이글루',D,IGX-21,IGY-47,42,49,{act:'igd',soft:1});
  W(IGX-83,IGY-104,166,50,40);W(IGX-85,IGY-60,4,58,58);W(IGX+81,IGY-60,4,58,58);W(IGX-83,IGY-12,58,10,8);W(IGX+25,IGY-12,58,10,8);
  O_('igst','코코아 화로','작은 냄비에서 코코아가 보글보글 끓는다. 한 사람에 한 잔씩 떠 갈 수 있다.',IGX-11,IGY-68,22,31,{act:'igst',dep:8});
  [-48,48].forEach((x,i)=>O_('igseat','포근한 방석','둘이 나란히 앉는 두툼한 방석.',IGX+x-30,IGY-40,60,17,{act:'seat',soft:1,i,sx:IGX+x-15,sy:IGY-25,ly:IGY-20,two:IGX+x+15}));
  O_('slw','눈꽃 튜브 썰매','여섯 명까지 타는 튜브 썰매장. 화살표대로 방향을 잡으면 점점 빨라지고, 점프대에서 높이 날아오른다.',SLX-155,SLY-50,310,108,{act:'rdsl',dep:112});O_('slg','','',SLX-8,SLY+44,16,30,{soft:1,nohit:1});
  for(const [x,y,alt] of [[14,470],[60,500,1],[236,480],[340,470,1],[400,560],[446,612,1],[880,470],[904,560,1],[896,628],[232,566,1],[262,622]])O_('tree','눈 덮인 전나무','가지가 천천히 흔들린다.',x,y,30,56,{alt,soft:0});
  for(const [x,y] of [[268,540],[222,668],[372,664],[640,664],[840,516],[26,560],[470,500]])O_('snowpile','눈덩이 더미','뭉쳐서 던지기 딱 좋은 눈이다.',x,y,30,18,{act:'snow',soft:1});return a}}
Object.assign(MC,{igf:'#eaf2fd',igb:'#eaf2fd',igd:'#ffcf87',slw:'#a9d8f4',igw:'#eaf2fd',igst:'#c4574c',slg:'#7ec4f0'});

/* ---------- 눈꽃 튜브 썰매 ---------- 뒤쪽 눈 언덕을 올라갔다가 미끄러져 내려와 앞쪽 점프대에서 뛰어오른다 */
const SLX=700,SLY=590,SLA=150,SLB=46,SLH=46,SLG=Math.PI/2,SLGA=1.212; // 가운데, 반지름, 언덕 높이, 표시 자리(길/각도)
const slQ=a=>a+.4*Math.sin(a-.1); // 오르막에서는 느리고 내리막에서는 빠르다
const slZ=q=>{const d=Math.abs(rdWrap(q+Math.PI/2));return d<1.5?SLH*Math.cos(d/1.5*Math.PI/2)**2:0};
const slJ=(q,w)=>{q=((q%TAU)+TAU)%TAU;const u=(q-2)/(.22+w*.2);return q>1.72&&q<2?(q-1.72)/.28*9:u>=0&&u<1?9*(1-u)+Math.sin(u*Math.PI)*w*9:0};
const slP=(i,s)=>{const q=slQ(s.a+i*TAU/6),Y=SLY+Math.sin(q)*SLB,z=slZ(q)+slJ(q,s.w);return{q,x:SLX+Math.cos(q)*SLA,Y,y:Y-z,z}};
RIDES.sl={k:0,n:'눈꽃 튜브 썰매',x:SLX,y:SLY+60,max:3.2,K:.05,up:[.24,.14,-.25],low:.5,st:1,by:.8,out:14,hi:2.7,verb:'조종하기',vh:232,zb:i=>slP(i,rdAt('sl')).Y,
  get cam(){return lo.width<350?[clamp(P.x,SLX-90,SLX+90),SLY+4]:[SLX,SLY+4]},
  pos(i,s){const p=slP(i,s);return{x:p.x,y:p.y,f:Math.sin(p.q)>0?-1:1}},
  tip:'위에 뜨는 화살표대로 방향키! F로 내려와요',on:'눈꽃 튜브 썰매에 올라탔다. 화살표가 뜨는 대로 방향키를 누르면 더 빨리 달리고 더 높이 뛴다. 내릴 때는 F를 누른다.',top:'튜브가 하늘로 붕 날아오른다! 눈보라가 얼굴을 간질인다.',off:'엉덩이가 아직도 미끄러지는 것 같다.',c:'#bfe6ff'};
RS.sl=rdNew();ACT.rdsl=rdAct('sl');
let slC=null;function slArt(){if(slC)return slC;const c=mkc(360,190),g=c.getContext('2d'),X0=SLX-180,Y0=SLY-110,r=rng(41);g.translate(-X0,-Y0);
  // 뒤쪽 눈 언덕
  for(let x=-168;x<=168;x++){const q=-Math.acos(clamp(x/SLA,-1,1)),z=slZ(q),yb=SLY+Math.sin(q)*SLB,v=Math.sqrt(Math.max(0,1-(x/168)**2)),top=Math.round(yb-z-13*v+4),bot=Math.round(SLY-6+v*7+Math.sin(x*.13)*2);if(v<=0)continue;for(let y=top;y<bot;y++){const u=(y-top)/(bot-top);px(g,SLX+x,y,1,1,u<.12?'#ffffff':u<.55?'#eef3fc':u<.85?'#dde6f6':'#cbd8ee')}px(g,SLX+x,top,1,1,'#c6d4ec');px(g,SLX+x,bot,1,1,'#b9c8e4')}
  // 비탈의 결과 눈둔덕
  for(let i=0;i<46;i++){const x=(r()-.5)*230,y0=SLY-34+r()*22-(1-(x/120)**2)*26,n=4+r()*9;for(let j=0;j<n;j++)px(g,Math.round(SLX+x+x*.012*j),Math.round(y0+j*1.6),2,2,i%3?'#d2def3':'#ffffff')}
  for(const [x,y,w] of [[-88,-14,15],[-10,-20,19],[54,-15,16],[104,-6,11]]){ovl(g,SLX+x,SLY+y,w,4,'#c3d2ec');ovl(g,SLX+x-1,SLY+y-2,w-1,4,'#ffffff')}
  // 얼음 미끄럼길: 둑 → 길 순서로
  const ring=(R,c,dy=0,from=0,to=TAU)=>{for(let q=from;q<to;q+=.004){const z=slZ(q)+(q>1.72&&q<2?(q-1.72)/.28*9:0),X=SLX+Math.cos(q)*SLA,Y=SLY+Math.sin(q)*SLB-z;px(g,Math.round(X+Math.cos(q)*R)-1,Math.round(Y+Math.sin(q)*R*.62+dy),3,2,c)}};
  for(let R=19;R>=-19;R--)ring(R,'#b4c6e4',4);for(let R=19;R>=-19;R--)ring(R,Math.abs(R)>17?'#dbe6f7':'#ffffff',Math.abs(R)>14?-1:0);for(let R=13;R>=-13;R--)ring(R,R>10?'#e6f5ff':R<-10?'#8fbfe4':R%5===0?'#c9e8fb':'#b3dbf5');
  for(let i=0;i<130;i++){const q=r()*TAU,R=(r()-.5)*20,z=slZ(q);if(q>1.6&&q<2.1)continue;px(g,SLX+Math.cos(q)*(SLA+R),SLY+Math.sin(q)*(SLB+R*.62)-z,3+r()*6,1,r()<.6?'#eaf7ff':'#9ccbec')}
  // 점프대 옆면과 화살표
  {const q=2,X=SLX+Math.cos(q)*SLA,Y=SLY+Math.sin(q)*SLB;for(let R=-13;R<=13;R++)px(g,Math.round(X+Math.cos(q)*R)-3,Math.round(Y+Math.sin(q)*R*.62)-8,3,9,R%6<0||R%6>2?'#e8606a':'#ffffff')}
  for(const [x,y] of [[-104,33],[62,42],[110,30]])for(let j=-3;j<=3;j++)px(g,SLX+x+Math.abs(j)*1.4,SLY+y+j,3,1,'#6fa8dc');
  // 가운데 놀이터: 작은 전나무 셋과 깃발
  for(const [x,y,s] of [[-66,10,1],[70,8,1],[-30,18,.8]]){const X=SLX+x,Y=SLY+y;ovl(g,X,Y,9*s,2,'#b9c8e4');px(g,X-1,Y-4,3,4,'#6b4630');for(let n=0;n<3;n++)for(let j=0;j<9*s;j++){const w=Math.round((2+n*2.4+j*.8)*s);px(g,X-w,Math.round(Y-30*s+n*8*s+j),w*2+1,1,j<3?'#ffffff':j%3?'#2f6a5c':'#3f8270')}}
  return slC={c,X0,Y0}}
const SLCL=['#ee5a62','#4a9ae0','#f5b942','#5cbf80','#a77ae0','#f48ab4'];
const slTube=(c,front)=>(g,a)=>{for(let y=-7;y<=7;y++)for(let x=-17;x<=17;x++){const d=Math.hypot(x/17.4,y/7.4),h=Math.hypot(x/8,(y+1)/3);if(d>1)continue;const X=18+x,Y=9+y;if(front&&y<0)continue;if(h<1){if(!front)px(g,X,Y,1,1,'#3a3450');continue}const q=(((Math.atan2(y/7,x/17)-a)/TAU*8)%8+8)%8|0,b=q%2?c:'#ffffff';px(g,X,Y,1,1,d>.92?mix(c,'#20183a',.5):y<-3?mix(b,'#ffffff',.35):b)}
  if(front)for(let x=-17;x<=17;x++){const v=Math.sqrt(1-(x/17.6)**2),y=Math.round(v*7.2);for(let j=1;j<=5;j++)px(g,18+x,9+y+j-1,1,1,j===5||Math.abs(x)===17?mix(c,'#20183a',.55):j>2?mix(c,'#2a1838',.22):c)}};
RIDES.sl.draw=(g,sp,i,f,t)=>{const p=slP(i,rdAt('sl'));drawChar(g,sp,Math.round(p.x),Math.round(p.y)+1,f,t+i*400,{noShadow:1})};
DRAW.slg=(g,o,t)=>{const s=rdAt('sl'),on_=rdMine('sl',s);px(g,7,10,3,20,'#6b5648');px(g,7,10,1,20,'#a08a74');if(on_)glow(g,8,6,26,'#c8ecff',1);const c=on_?'#ffffff':'#7ec4f0',d=on_?'#9fe0ff':'#3f86c4';ovl(g,8,6,9,9,'#2f4a7a');ovl(g,8,6,8,8,on_?'#4aa8ea':'#e8f4ff');for(let a=0;a<6;a++){const q=a*Math.PI/3;for(let j=0;j<7;j++)px(g,Math.round(8+Math.cos(q)*j),Math.round(6+Math.sin(q)*j),1,1,on_?c:d);for(const z of [-.45,.45])px(g,Math.round(8+Math.cos(q+z)*5),Math.round(6+Math.sin(q+z)*5),1,1,on_?c:d)}};
{const base=waterFloor;waterFloor=function(list,g){base(list,g);if(G.room!=='st'||line().k!==0)return;const A=slArt(),s=rdAt('sl');list.push({b:SLY-SLB-3,f:()=>{g.drawImage(A.c,A.X0,A.Y0);const on_=rdMine('sl',s);for(let j=-6;j<=6;j++)px(g,SLX-2-(j>>1),SLY+SLB+j,5,1,on_?'#ffffff':j%2?'#5aa6e2':'#8cc8f2')}});
  for(let i=0;i<6;i++){const p=slP(i,s),X=Math.round(p.x),Y=Math.round(p.y),a=s.a*2.4+i;list.push({b:p.Y,f:()=>{if(p.z-slZ(p.q)>1)ovl(g,X,Math.round(p.Y-slZ(p.q))+4,13,4,'rgba(40,70,120,.22)');else ovl(g,X,Y+7,17,5,'rgba(40,70,120,.2)');g.drawImage(rdPic('slb'+i,TAU/4,10,36,24,slTube(SLCL[i],0),a),X-18,Y-13)}});list.push({b:p.Y+.4,f:()=>g.drawImage(rdPic('slf'+i,TAU/4,10,36,24,slTube(SLCL[i],1),a),X-18,Y-13)})}}}
/* 빨라지면 튜브 뒤로 눈가루가 날리고, 점프대에서 떨어질 때 크게 튄다 */
{const base=funDraw;funDraw=function(g,t,r){base(g,t,r);if(r!=='st'||line().k!==0)return;const s=rdAt('sl');if(s.w<.7)return;for(let i=0;i<6;i++){const n=Math.min(9,Math.round(s.w*3));for(let j=1;j<=n;j++){const q=slQ(s.a+i*TAU/6)-j*.035*s.w-.06,z=slZ(q),k=(t/170+j*1.7+i*3)%5,X=SLX+Math.cos(q)*SLA,Y=SLY+Math.sin(q)*SLB-z;px(g,X+((j*7+i*5)%9)-4,Y-k*(1+s.w*.9)+3,j%3?2:3,j%3?2:2,`rgba(255,255,255,${.95-j/(n+2)*.6})`)}
  const q=((slQ(s.a+i*TAU/6)%TAU)+TAU)%TAU,e=2.22+s.w*.2,u=(q-e)/.4;if(u>0&&u<1&&s.w>1)for(let j=0;j<10;j++){const v=(j-4.5)/4.5;px(g,SLX+Math.cos(e)*SLA+v*(8+u*26),SLY+Math.sin(e)*SLB+5-Math.sin(u*Math.PI)*(16-Math.abs(v)*9)*s.w*.45,3,3,`rgba(255,255,255,${1-u})`)}}}}
/* 밤 불빛: 이글루 창과 문, 썰매장 둘레의 전구 */
{const base=festSky;festSky=function(g,r){base(g,r);if(r!=='st'||line().k!==0)return;const t=performance.now();if(igA>.3){for(const x of [-56,56])glow(g,IGX+x,IGY-46,14,'#ffb040',.22*igA);glow(g,IGX,IGY-10,20,'#ff9a40',.2*igA)}else glow(g,IGX,IGY-44,60,'#ff9a40',.22);
  const s=rdAt('sl'),n=Math.round(s.w/RIDES.sl.hi*18);for(let i=0;i<18;i++){const q=.12+i/18*TAU,z=slZ(q),X=Math.round(SLX+Math.cos(q)*(SLA+19)),Y=Math.round(SLY+Math.sin(q)*(SLB+13)-z-2),on_=(i*7)%18<n,c=['#ffcf6b','#ff8a8a','#8fd8ff','#b8f08c'][i%4];if(on_)glow(g,X,Y,9,c,.2+Math.sin(t/160+i)*.08);dot_(g,X,Y,1,on_?'#ffffff':c)}if(rdMine('sl',s))glow(g,SLX,SLY+50,32,'#c8ecff',.8)}}

/* ---------- 접속 코인 상점의 겨울 소품 ---------- 산타모자는 동물에게, 목도리는 나와 동물에게 */
const WINT=[['hat','동물 산타모자',5,'어떤 동물이든 머리에 꼭 맞는 모자. 한 번 사면 모든 동물에게 씌울 수 있어요.',1],['scf','솜털 빨간 목도리',5,'끝에 새하얀 솜뭉치가 달린 목도리. 내가 두를 것과 동물에게 둘러 줄 것이 함께 들어 있어요.',2]];
const winHas=b=>!!((G.zoo?.w|0)&b);
function winBuy(b,c,n){if(winHas(b)||(G.cc||0)<c)return;G.cc-=c;const Z=G.zoo||={o:{},c:'',m:0};Z.w=(Z.w|0)|b;const k=zoMine();const fit=k&&zoFit(k)&b;if(fit)Z.o[k].w=(Z.o[k].w|0)|b;if(b===2){const L=G.own.n||=[];if(!L.includes(SMUF))L.push(SMUF);wear('n',SMUF);pushArt()}ding();log(`${josa(n,'을','를')} 접속 코인 ${c}개로 샀다.`);toast(b===2?`목도리를 둘렀어요. ${k&&!fit?`${josa(ZK[k][0],'은','는')} 목이 없어서 못 둘러요`:k?'동물에게도 둘러 주었어요':'동물에게는 반려동물 칸의 ‘의상’에서 둘러 줘요'}`:k?`${G.zoo.o[k].n}에게 산타모자를 씌웠어요`:'동물을 데려오면 반려동물 칸의 ‘의상’에서 씌울 수 있어요');save();pushPresence(1);ccUI();ccShop();renderUI();zoCard(1)}
{const base=ccShop;ccShop=function(){base();if(panel?.t!=='coin')return;const g=el('div','zog'),B=$('pB');for(const [id,n,c,d,b] of WINT){const e=el('article','zoc'),v=el('canvas'),t=el('div'),r=el('div','row');v.width=80;v.height=72;v.className='wnt';v.dataset.b=b;t.append(el('b','',n),el('p','sub',d));r.append(winHas(b)?el('span','sub','가지고 있어요. 반려동물 칸'+(b===2?'과 옷장':'')+'에서 바꿔요'):btn(`접속 코인 ${c}개`,()=>winBuy(b,c,n),'go',(G.cc||0)<c));t.append(r);e.append(v,t);g.append(e)}
  B.insertBefore(g,B.children[1]||null);const L=Object.keys(ZK),loop=t=>{if(!g.isConnected)return;requestAnimationFrame(loop);for(const v of g.querySelectorAll('canvas')){const q=v.getContext('2d'),b=+v.dataset.b,k=L[Math.floor(t/1500+b*4)%L.length],im=zooArt(k,'sit',Math.floor(t/560)%4,0,b),X=im.box,h=-X.t+(b&1?12:3),w=X.r-X.l+1,z=Math.min(b===2?38/w:76/w,66/h,2);q.imageSmoothingEnabled=false;px(q,0,0,80,72,'#bcd4ee');px(q,0,56,80,16,'#f2f6fd');for(let i=0;i<9;i++)px(q,(i*37+t/60)%80,(i*23+t/38)%70,2,2,'#ffffff');const cx=b===2?58:40;q.drawImage(im,ZX+X.l,ZY-h,w,h+2,cx-w*z/2,66-h*z,w*z,(h+2)*z);if(b===2){const sp=sprite({...G.look,n:SMUF},G.art);if(sp)drawChar(q,sp,21,66,1,t)}}};requestAnimationFrame(loop)}}
/* 큰 지도에는 썰매장을 한 장으로 그린다. 마을에서는 튜브마다 앞뒤 순서를 지켜 따로 그린다 */
DRAW.slw=(g,o)=>{if(g.canvas.id!=='mapC')return;const A=slArt(),s=rdAt('sl');g.save();g.translate(-o.x,-o.y);g.drawImage(A.c,A.X0,A.Y0);[0,1,2,3,4,5].map(i=>[slP(i,s),i]).sort((a,b)=>a[0].Y-b[0].Y).forEach(([p,i])=>{for(const f of [0,1])g.drawImage(rdPic((f?'slf':'slb')+i,TAU/4,10,36,24,slTube(SLCL[i],f),s.a*2.4+i),Math.round(p.x)-18,Math.round(p.y)-13)});g.restore()};

/* ---------- 눈꽃 의상실의 눈사람 옷 ---------- 동글동글한 눈덩이 몸에 까만 단추 셋, 빨간 목도리, 옆으로 뻗은 나뭇가지 팔 */
OUTFITS.push({n:'눈사람 옷',still:1,top:'#f4f8ff',leg:'#f4f8ff',at:0,cost:30,x:g=>{const O='#8199c6',W=[17,21,23,25,25,25,25,23,19];
  W.forEach((w,i)=>{const x=25-Math.round(w/2),y=39+i;px(g,x-1,y,w+2,1,O);px(g,x,y,w,1,i>6?'#d3e0f4':'#ffffff');px(g,x+w-3,y,3,1,i>5?'#b9cbe8':'#d3e0f4');px(g,x,y,1,1,'#e6eefb')});px(g,17,48,16,1,O);
  px(g,16,42,2,2,'#e6eefb');
  px(g,16,38,17,3,'#7c1a28');px(g,16,38,17,2,'#d8434c');px(g,17,38,14,1,'#f0747a');for(const x of [19,24,29])px(g,x,38,1,2,'#ffffff');px(g,17,41,4,4,'#7c1a28');px(g,17,40,3,4,'#d8434c');px(g,17,43,3,1,'#ffffff');
  for(const y of [41,44]){px(g,24,y,2,2,'#2f3550');px(g,24,y,1,1,'#6c7596')}px(g,24,47,2,1,'#2f3550')},
  rear:(g,w)=>{const k='#6b4630',l='#946544',u=w?-1:0;for(const m of [0,1]){const X=x=>m?48-x:x;for(let i=0;i<8;i++){px(g,X(11-i),43-Math.round(i*.7)+u,2,2,i<2?k:l);px(g,X(11-i),44-Math.round(i*.7)+u,2,1,k)}px(g,X(6),36+u,1,4,k);px(g,X(3),39+u,2,1,k)}}});

/* ---------- 칭칭 감은 목도리 ---------- 이마를 두른 띠와 얼굴을 비스듬히 가로지르는 띠가 엇갈려서 한쪽 눈만 빼꼼 나온다. 정수리는 보인다.
   지금까지 그린 모습(머리 모양과 모자)의 너비를 재서 그 위로 감는다. face: 모자보다 나중에 그리고, 직접 그린 캐릭터의 눈을 찾을 때는 벗기고 본다 */
const muffle=g=>{const O='#3f0f1a',D='#7a222b',R='#a3353a',L='#bf5149',T='#e9b09a',d=dataOf(g.canvas),
  at=(P,x)=>{if(x<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(x<=P[i][0]){const [a,b]=P[i-1],[c,e]=P[i];return b+(e-b)*(x-a)/(c-a)}return P.at(-1)[1]};
  // 줄마다 왼쪽과 오른쪽 끝. 삐친 머리카락 한두 올에는 흔들리지 않게 가운뎃값을 쓴다
  const ex=[],md=(k,y)=>[-2,-1,0,1,2].map(q=>ex[clamp(y+q,8,38)][k]).sort((a,b)=>a-b)[2];for(let y=8;y<39;y++){let a=9,b=40;for(let x=4;x<46;x++)if(d[(y*N+x)*4+3]>127){a=Math.min(a,x);b=Math.max(b,x)}ex[y]=[a,b]}
  // 동그란 머리를 따라 감는다. 뿔이나 귀처럼 옆으로 튀어나온 것은 두 칸까지만 따라간다
  const half=y=>16.4*Math.pow(Math.max(0,1-Math.abs((y-25.5)/16)**2.2),1/2.2),big=[18,22,26,30].every(y=>ex[y][0]<7&&ex[y][1]>42),LX=y=>{const e=Math.round(24.5-half(y));return big?ex[y][0]:clamp(md(0,y),e-(y>23&&y<35?2:1),e-(y>25&&y<35?1:0))},RX=y=>{const e=Math.round(24.5+half(y));return big?ex[y][1]:clamp(md(1,y),e,e+1)},C=new Array(N*N);
  const lay=(top,bot,x0=0,x1=N)=>{for(let x=Math.max(4,x0);x<Math.min(46,x1);x++){const a=Math.round(at(top,x)),b=Math.round(at(bot,x));for(let y=a;y<=b;y++){if(y<8||y>38||x<LX(y)||x>RX(y))continue;const q=y-a,e=b-y;C[y*N+x]=x===LX(y)||x===RX(y)||!q||!e?O:q===1?T:q<4?L:e===1?D:R}}};
  lay([[4,23],[26,23]],[[4,38],[26,38]],0,27);                                       // 뺨과 입을 덮은 안쪽 겹
  lay([[8,35.6],[13,33],[17,30]],[[8,42],[19,38]],0,21);                               // 왼쪽 아래에서 엇갈려 올라오는 겹
  lay([[16,20],[21,17.4],[27,15.8],[33,15.2],[37,15.8],[45,18.6]],[[22,28],[27,25.8],[32,24.4],[37,23.4],[45,21.6]],17); // 이마를 두른 띠
  lay([[4,17],[11,16.6],[13,17.4],[14,18],[20,23.4],[24,28.4],[27,32.6],[32,35],[45,38]],[[4,20],[9,25],[14,30],[19,34.6],[24,38],[30,41]]); // 얼굴을 가로지르는 띠
  C.forEach((c,n)=>px(g,n%N,n/N|0,1,1,c));
  // 목에 두른 도톰한 겹(양 끝이 물결친다)과 길게 늘어진 한쪽 끝
  px(g,28,42,8,8,O);px(g,29,42,6,7,R);px(g,29,42,1,6,L);px(g,34,42,1,6,D);px(g,29,45,6,1,T);px(g,29,46,6,1,D);for(const x of [29,31,33]){px(g,x,48,1,2,T);px(g,x+1,48,1,2,D)}
  const nk=x=>{const u=(x-24.5)/17,v=u*u;return[36+Math.round(1.8*(1-v)),43-Math.round(v>.72?(v-.72)*9:0)]};
  for(let x=8;x<42;x++){const [a,b]=nk(x),w=x<9||x>40;for(let y=a;y<=b;y++){const q=y-a,e=b-y;px(g,x,y,1,1,w||!q||!e?O:q===1?T:q===2?L:e===1||(x+(y>>1))%5===0&&q>3?D:R)}}};
SCARVES.push({n:'칭칭 감은 목도리',at:0,cost:18,face:1,x:muffle});

/* ---------- 눈사람 모자 ---------- 커다란 눈사람 머리에 사람이 파묻혀서 얼굴만 쏙 나온다. 위에는 눈사람 얼굴과 양동이 */
HATS.push({n:'눈사람 모자',at:0,cost:25,x:g=>{const O='#8199c6',W='#ffffff',S='#e3ebf8',M='#c6d5ee',
    half=y=>Math.round(20*Math.pow(Math.max(0,1-Math.abs((y-23)/18)**2.3),1/2.3)),hole=(x,y,k=0)=>((x-24.5)/(12.6+k))**2+((y-29.5)/(9.4+k))**2<1;
  // 눈덩이 밖으로 삐져나온 머리카락은 파묻혀서 안 보인다
  for(let y=0;y<37;y++){const h=y<5?0:half(y);g.clearRect(0,y,25-h,1);g.clearRect(25+h,y,25-h,1)}
  for(let y=5;y<41;y++){const h=half(y);for(let x=25-h;x<25+h;x++){if(hole(x,y))continue;const e=x===25-h||x===24+h||y===5||y===40||Math.abs(x-24.5)>half(y+(y>23?1:-1)),u=(x-24.5)/20,v=(y-23)/18,s=u*.75+v*.65;px(g,x,y,1,1,e||hole(x,y,1)?O:hole(x,y,2.1)?M:s>.72?M:s>.42?S:W)}}
  px(g,10,17,3,5,W);px(g,9,31,2,2,S);
  // 숯 눈, 당근 코, 볼, 웃는 입
  for(const x of [15,31]){px(g,x,11,3,4,'#2f3550');px(g,x,11,1,2,'#8b95b8')}
  px(g,23,13,4,4,'#a8511c');px(g,23,13,3,3,'#f08a3a');px(g,26,14,5,2,'#a8511c');px(g,26,14,4,1,'#f08a3a');px(g,24,13,2,1,'#ffb56e');
  px(g,11,15,3,2,'#f7b6c6');px(g,35,15,3,2,'#f7b6c6');
  // 비스듬히 얹은 양동이
  rowsAt(g,15,0,['..oooooooooooooo..','..olbbbbbbbbbdo...','..olbbbbbbbbbdo...','.orrrrrrrrrrrrro..','.olbbbbbbbbbbbdo..','.olbbbbbbbbbbbdo..','olllbbbbbbbbbbbdo.','ooooooooooooooooo.'].map((r,i)=>i?r:'...ooooooooooo....'),{o:'#2c3d66',b:'#5f82bd',l:'#8fb0e0',d:'#456299',r:'#d8434c'})}});
