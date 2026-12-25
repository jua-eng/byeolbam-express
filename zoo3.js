/* ===== 별, 달, 햇님, 슬라임 펫 ===== 별은 천문대의 별 공과 같은 별이다. 목이 없어서 모자만 쓴다
   얼굴은 가운데를 기준으로 좌우가 같다. 뛸 때는 몸이 눌렸다 늘어난다 */
/* 산타모자: 뿔이나 꼭대기 끝에 바로 씌운다 */
const zTip=(z,x,y,w)=>{if(zGear&1)zSanta(z,x,y,w)};
/* 달의 산타모자: 위쪽 뾰족한 끝을 모자가 통째로 삼키게 비스듬히 씌운다. 털단은 달의 결을 가로지르고 고깔은 오른쪽으로 접혀 늘어진다. r은 달이 기운 만큼 */
function zMoonHat(z,cx,cy,r){const C=Math.cos(r),S=Math.sin(r),p=(x,y)=>[cx+x*C-y*S,cy+x*S+y*C],L=(a,ra,b,rb,c,o)=>z.c(...p(...a),ra,...p(...b),rb,c,o);
  z.g(()=>{z.p([p(-5,-11.4),p(-1,-15),p(4,-16.6),p(8,-15),p(7.4,-10.4),p(4.6,-7),p(1.4,-4.8)],ZRED);L([4,-13],3.4,[8.6,-13],2.6,ZRED,{flat:1});L([8.6,-13],2.6,[11.2,-9.6],1.7,ZRED,{flat:1});
    L([-1,-13.4],1,[4.4,-15.2],1,'#f0666c',{on:1,flat:1});L([3.6,-7.6],1,[7.4,-10.8],1,'#b02238',{on:1,flat:1});L([7.4,-11],.8,[9.6,-8.8],.8,'#b02238',{on:1,flat:1})});
  z.g(()=>L([-4.8,-11],1.9,[1.4,-4.9],1.9,ZWH),{line:'#a9a4c0'});z.g(()=>z.e(...p(11.6,-7.4),2.2,2.2,ZWH),{line:'#a9a4c0'})}
const ZLUM={star:'#ffe58a',moon:'#ffeeb0',sun:'#ffb84a'}; // 밤에 둘레를 밝히는 색
/* 얼굴: (x, y)는 두 눈 사이의 한가운데, d는 눈까지의 거리 */
function zMini(z,x,y,d,eye,c,o={}){const h=o.h||3;for(const s of [0,1]){const X=s?x+d:x-d-1;if(eye===1)z.d(X-(s?0:1),y+1,3,1,c);else if(eye===2){z.d(X-(s?0:1),y+1,1,1,c);z.d(X+(s?1:0),y,1,1,c);z.d(X+(s?2:1),y+1,1,1,c)}else{z.d(X,y-1,2,h,c);z.d(X,y-1,1,1,'#ffffff')}
    z.d(s?x+d+2:x-d-4,y+2,2,1,o.b||'#ff9a8a')}
  zE1=[x-d-1,y-1];z.d(x-2,y+2,1,1,o.m||c);z.d(x-1,y+3,2,1,o.m||c);z.d(x+1,y+2,1,1,o.m||c)}
Object.assign(ZF,{
star(z,p,f,eye){const w=p==='walk',R_=13,sq=p==='sit'?.94:w&&(f===0||f===3)?.95:1,a0=w?[0,.13,0,-.13][f]:0,cx=ZX,cy=ZY-R_*.82*sq-.5;
  z.g(()=>{for(let j=-R_-2;j<=R_+2;j++)for(let i=-R_-2;i<=R_+2;i++){const u=i+.5,v=(j+.5)/sq,q=Math.abs((((Math.atan2(v,u)+Math.PI/2-a0)/TAU*5)%1+1)%1-.5)*2;if(Math.hypot(u,v)>=R_*(.5+.5*q**1.3))continue;const e=Math.hypot(u,v)/(R_*(.5+.5*q**1.3));z.d(cx+i,cy+j,1,1,e>.78&&j>2?'#f2b43c':v<-2&&e<.86?'#fff0a0':'#ffd85f')}},{line:'#a8702a'});
  zMini(z,cx,Math.round(cy)-1,3,eye,'#4a3020',{m:'#c0503c'});zTip(z,cx+.5+Math.sin(a0)*9.5,cy-Math.cos(a0)*9.2*sq,8)},
moon(z,p,f,eye){const w=p==='walk',R_=11,a=(w?[0,.12,0,-.12][f]:[0,.03,.05,.03][f])-.5,cx=ZX+1,cy=ZY-R_-.5,C=Math.cos(a),S=Math.sin(a);
  z.g(()=>{for(let j=-R_-1;j<=R_+1;j++)for(let i=-R_-1;i<=R_+1;i++){const u=i+.5,v=j+.5;if(u*u+v*v>R_*R_)continue;const X=u-C*8.6,Y=v-S*8.6;if(X*X+Y*Y<7.4*7.4)continue;const e=Math.hypot(u,v)/R_;z.d(cx+i,cy+j,1,1,e>.84&&(v>2||u<-7&&v>0)?'#d9b45e':v<-3&&e<.86?'#fffbe0':'#ffedA0'.toLowerCase())}
    for(const [i,j,q] of [[-6,-5,2],[-2,8,2],[-9,0,1]])z.d(cx+i,cy+j,q,q,'#e8cb78',1)},{line:'#8a6a3a'});
  zMini(z,cx-4,Math.round(cy)+1,2,eye,'#4a3828',{m:'#b0604c'});if(zGear&1)zMoonHat(z,cx,cy,a+.5)},
sun(z,p,f,eye){const cx=ZX,cy=ZY-13,r=8.4;
  // 여덟 갈래 햇살: 긴 것과 짧은 것이 번갈아 늘었다 줄었다 한다
  z.g(()=>{for(let i=0;i<8;i++){const a=-Math.PI/2+i*TAU/8,l=i%2===f%2?13:11.2;z.p([[cx+Math.cos(a-.3)*7,cy+Math.sin(a-.3)*7],[cx+Math.cos(a-.09)*l,cy+Math.sin(a-.09)*l],[cx+Math.cos(a+.09)*l,cy+Math.sin(a+.09)*l],[cx+Math.cos(a+.3)*7,cy+Math.sin(a+.3)*7]],i%2?'#ffb23e':'#ff9a34')}},{line:'#a8501e'});
  z.g(()=>{for(let j=-9;j<=9;j++)for(let i=-9;i<=9;i++){const u=i+.5,v=j+.5,e=Math.hypot(u,v)/r;if(e>1)continue;z.d(cx+i,cy+j,1,1,v>3&&e>.74?'#ffb43c':v<-2&&e<.8?'#fff0a0':'#ffd450')}},{line:'#d0701e'});
  zMini(z,cx,Math.round(cy)-1,3,eye,'#5a3018',{b:'#ff8a6a',m:'#b8442c'});zTip(z,cx+.5,cy-9,9)},
slime(z,p,f,eye){const w=p==='walk',[W,H]=p==='sit'?[11,12+f%2*.6]:w?[[11.6,11],[9.4,15],[9.8,14.4],[11.6,11]][f]:[10.6,13-f%2*.7],cx=ZX,G=ZY;
  z.g(()=>{for(let y=0;y<Math.round(H);y++){const v=y/H,k=v<.22?.9+v*.45:Math.sqrt(Math.max(0,1-((v-.22)/.8)**2)),h=Math.round(W*k);if(h<1)continue;for(let i=-h;i<h;i++){const e=Math.abs(i+.5)/h;z.d(cx+i,G-1-y,1,1,y<2||e>.86&&v<.6?'#4fc08e':v>.62&&e<.8?'#b4f5d2':'#7fe2b0')}}},{line:'#2f7f62'});
  // 물방울처럼 비치는 빛과 속의 거품
  const t=G-Math.round(H);z.d(cx-7,t+3,1,2,'#ffffff',1);z.d(cx-6,t+2,2,1,'#ffffff',1);z.d(cx+5,t+5,2,2,'#d8ffea',1);z.d(cx+3,t+3,1,1,'#d8ffea',1);z.d(cx-8,G-4,1,1,'#b4f5d2',1);z.d(cx+7,G-5,1,1,'#b4f5d2',1);
  zMini(z,cx,Math.round(G-H*.5)-1,3,eye,'#1f4a40',{b:'#ff9ab0',m:'#2f7f62'});zTip(z,cx+.5,t-.5,8)}
});
Object.assign(ZSND,{twink:()=>{zoTone('sine',1320,1330,.12,0,.09);zoTone('sine',1760,1770,.12,.09,.08);zoTone('sine',2350,2360,.24,.18,.07)},lull:()=>{zoTone('sine',660,655,.24,0,.1);zoTone('sine',880,872,.4,.2,.09)},shine:()=>{zoTone('triangle',523,526,.1,0,.1);zoTone('triangle',659,662,.1,.1,.1);zoTone('triangle',1046,1050,.26,.2,.1)},blub:()=>{zoTone('sine',220,520,.12,0,.16);zoTone('sine',300,180,.14,.14,.14)}});
Object.assign(ZK,{
  star:['꼬마 별',3,0,150,'천문대에서 통통 굴러다니던 별의 동생. 밤이 되면 제 둘레를 조금 밝힌다.','twink'],moon:['꼬마 달',3,0,150,'하늘에서 졸다가 풀밭으로 미끄러졌다. 자장가를 부르면 저도 같이 존다.','lull'],
  sun:['햇님',2,0,150,'아침마다 누구보다 먼저 일어난다. 곁에 두면 손끝이 따뜻하다.','shine'],slime:['슬라임',1,0,110,'말랑말랑하고 시원하다. 뛸 때마다 몸이 쭉 늘어났다가 퐁 돌아온다.','blub']});
Object.assign(ZHD,{star:[0],moon:[-3],sun:[0],slime:[0]});
Object.assign(ZPER,{star:105,moon:125,sun:105,slime:110});Object.assign(ZHOP,{star:8,moon:6,sun:6,slime:9});
/* 별, 달, 햇님은 밤에 은은하게 빛난다. 밝기는 자리와 상관없이 천천히 변하고, 불빛은 뛰는 높이를 따라간다 */
{const base=festSky;festSky=function(g,r){base(g,r);if(r==='sea')return;const t=performance.now();for(const Z of ZO.values()){const c=ZLUM[Z.k];if(!c||Z.room!==G.room||!Z.o||Z.fx)continue;const up=Z.ride?46:Z.bath?6:12,rk_=Z.ride?zoRock(Z.o,t):[0,0],x=(Z.ride?Z.o.x:Z.x)+rk_[0],y=(Z.ride?Z.o.y:Z.y)+rk_[1]-up-(Z.ride||Z.bath?0:Z.lz||0);glow(g,Math.round(x),Math.round(y),26,c,(Z.bath?.08:.15)+Math.sin(t/900)*.02)}}}
