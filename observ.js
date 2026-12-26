/* ===== 별빛 천문대 안(room 'obs') =====
   밖의 건물은 arcade.js가 그린다. 여기서는 방과 별 장난감, 하늘을 이리저리 둘러보는 큰 망원경을 맡는다.
   같이 쓰는 장난감은 ox=[천장, 천장을 바꾼 때, 행성 모형을 돌린 때, 로켓을 날린 때, 별 공]으로 알리고, 가장 늦게 만진 사람의 것을 따른다 */
const OXW=480,OXH=344,OXY=160,oxIn=()=>G.room==='obs'; // OXY: 걸을 수 있는 바닥의 위쪽 끝
FIX.obs=[O('oxdoor','나가는 문','별숲마을로 나가는 나무 문. 문틈으로 풀벌레 소리가 들린다.',26,96,36,58,{act:'oxdoor',dep:2}),
  O('oxshelf','별 책장','별 책이 가득한 책장. 망원경으로 찾은 것을 적어 두는 관측 일지가 펼쳐져 있다.',84,98,58,60,{act:'oxbook',dep:4}),
  O('oxtel','큰 망원경','천장까지 닿는 놋쇠 망원경. 하늘을 이리저리 둘러볼 수 있다.',178,80,124,122,{act:'oxtel',dep:24}),
  O('oxorr','행성 모형','놋쇠 고리를 따라 작은 행성들이 해 둘레를 돈다. 손으로 돌리면 더 빨리 돈다.',334,122,56,66,{act:'oxorr',dep:12}),
  O('oxproj','별빛 영사기','작은 구멍이 가득 뚫린 둥근 등. 돌리면 천장과 바닥의 별빛이 바뀐다.',120,176,30,44,{act:'oxproj',dep:10}),
  O('oxmoon','초승달 소파','폭신한 초승달. 둘이 나란히 앉기 딱 좋다.',386,194,80,52,{act:'seat',dep:16,sx:412,sy:253,ly:235,two:440}),
  O('oxbag','구름 방석','누우면 푹 꺼지는 구름 방석 두 개. 천장을 올려다보기 좋다.',20,232,84,32,{act:'seat',dep:14,sx:42,sy:271,ly:254,two:83}),
  O('oxrkt','태엽 로켓','태엽을 감으면 방 안을 한 바퀴 날고 돌아오는 양철 로켓.',418,274,30,46,{act:'oxrkt',dep:10})];
const oxs={th:0,tt:0,sp:0,rk:0,b:[0,300,262,0,0]},oxNow=t=>Math.max(Date.now(),(t||0)+1);
const OXT=[['은하수 하늘','#8fa8ff',['#0d1440','#2c2f78'],['#ffffff','#ffe9a8','#a8c4ff']],['오로라 하늘','#7be0c0',['#0a1c3c','#1f4a68'],['#d8fff0','#ffffff','#a0f0d0']],['별똥별 하늘','#ffd97a',['#141038','#3c2a6a'],['#fff0c0','#ffffff','#ffd0a0']],['분홍 성운 하늘','#ff9ad0',['#24103c','#6a2f72'],['#ffd8f0','#ffffff','#ffc0e0']]];

/* ---------- 방 ---------- */
let oxBg=null;const oxSky=[],OXD=[240,116,212,108]; // 둥근 천장: 가운데 x, 아래 끝 y, 반지름
const oxDomeW=y=>{const q=(OXD[1]-y)/OXD[3];return q<0||q>1?0:Math.sqrt(1-q*q)*OXD[2]};
function oxSkyOf(i){return oxSky[i]||=(()=>{const c=mkc(OXW,120),g=c.getContext('2d'),r=rng(41+i*9),T=OXT[i];for(let y=8;y<OXD[1];y++){const w=oxDomeW(y);px(g,OXD[0]-w,y,w*2,1,mix(T[2][0],T[2][1],(y-8)/108))}
  const on_=(x,y)=>Math.abs(x-OXD[0])<oxDomeW(y)-3;
  for(let n=0;n<900;n++){const u=r(),x=60+u*360,y=(i===3?40+Math.sin(u*7)*16:96-u*78)+(r()+r()+r()-1.5)*(i===3?46:30);if(y>9&&y<115&&on_(x,y)){g.globalAlpha=i===0||i===3?.26:.09;px(g,x,y,2+r()*4,1+r()*2,i===3?r()<.5?'#ff9ad0':'#b07ae8':r()<.5?'#a9b4ff':'#d8c8ff')}}g.globalAlpha=1;
  for(let n=0;n<230;n++){const x=r()*OXW,y=9+r()*106;if(on_(x,y))px(g,x,y,1,1,T[3][r()*3|0])}for(let n=0;n<16;n++){const x=40+r()*400,y=16+r()*88;if(on_(x,y)){const s=T[3][n%3];px(g,x-1,y,3,1,s);px(g,x,y-1,1,3,s)}}return c})()}
function oxBase(){if(oxBg)return oxBg;const c=mkc(OXW,OXH),g=c.getContext('2d'),r=rng(12),W=OXW;
  // 벽과 둥근 천장의 테
  px(g,0,0,W,154,'#1d1a44');for(let y=4;y<116;y+=9)for(let x=(y/9|0)%2*9-6;x<W;x+=18){px(g,x,y,16,7,'#25214f');px(g,x,y,16,1,'#2f2a60')}
  for(let y=3;y<OXD[1]+1;y++){const q=clamp((OXD[1]-y)/(OXD[3]+5),0,1),w=Math.sqrt(1-q*q)*(OXD[2]+6);px(g,OXD[0]-w,y,w*2,1,'#7a5a2a');px(g,OXD[0]-w+1,y,w*2-2,1,'#d9b05a');px(g,OXD[0]-w+4,y,w*2-8,1,'#8a6632')}
  // 천장 아래 띠와 벽널
  px(g,0,116,W,38,'#3a3470');px(g,0,116,W,2,'#f0d084');px(g,0,118,W,3,'#b98a42');px(g,0,121,W,1,'#6a4a28');for(let x=0;x<W;x+=24){px(g,x,122,1,28,'#2c2759');px(g,x+1,122,1,28,'#4b4488');px(g,x+6,128,13,17,'#332d66');px(g,x+6,128,13,1,'#2a2456');px(g,x+6,144,13,1,'#4b4488')}
  for(let x=12;x<W;x+=48){px(g,x-1,117,3,1,'#fff6d0');px(g,x,116,1,3,'#fff6d0')}px(g,0,150,W,4,'#241f4c');px(g,0,150,W,1,'#574f98');
  // 바닥
  for(let y=154;y<OXH;y++)px(g,0,y,W,1,mix('#5a4a78','#4a3c68',(y-154)/190));for(let y=154,j=0;y<OXH;y+=12,j++){px(g,0,y,W,1,'#43365e');px(g,0,y+1,W,1,'#66568a');for(let x=j%2*30-14;x<W;x+=60)px(g,x,y,1,12,'#43365e')}
  g.fillStyle='rgba(16,12,40,.35)';g.fillRect(0,154,W,5);
  // 별자리 양탄자
  const cx=240,cy=246;for(const [a,b,q] of [[158,66,'#2a2050'],[156,64,'#e2ba62'],[153,62,'#2b3a86'],[132,52,'#e2ba62'],[130,51,'#22306e'],[76,30,'#e2ba62'],[74,29,'#34489c']])ell(g,cx,cy,a,b,q);
  for(let i=0;i<12;i++){const a=i*TAU/12,x=cx+Math.cos(a)*142,y=cy+Math.sin(a)*57;if(i%2)px(g,x-1,y-1,3,3,'#f6e2a0');else{ell(g,x,y,4,4,'#fff0b8');const s=[0,3,5,0,-5,-3][i/2];if(s)ell(g,x+s,y,4,4,'#2b3a86')}}
  for(let i=0;i<8;i++){const a=i*TAU/8+.2,b=(i+1)*TAU/8+.2,A=[cx+Math.cos(a)*(100+i%3*8),cy+Math.sin(a)*(38+i%2*6)],B=[cx+Math.cos(b)*(100+(i+1)%8%3*8),cy+Math.sin(b)*(38+(i+1)%2*6)];for(let q=0;q<1;q+=.05)px(g,A[0]+(B[0]-A[0])*q,A[1]+(B[1]-A[1])*q,1,1,'#7f92dc');px(g,A[0]-1,A[1],3,1,'#ffffff');px(g,A[0],A[1]-1,1,3,'#ffffff')}
  for(let j=-26;j<=26;j++)for(let i=-60;i<=60;i++){const a=Math.atan2(j*2.2,i)+Math.PI/2,R_=Math.hypot(i,j*2.2),q=Math.abs(((a/TAU*8)%1+1)%1-.5)*2,m=16+40*q**2.2*(Math.round(a/TAU*8-.5)%2?.62:1);if(R_<m)px(g,cx+i,cy+j,1,1,((a/TAU*8)%1+1)%1<.5?'#ffe9a0':'#e0a848')}
  // 벽등과 액자
  for(const x of [156,322]){px(g,x-3,133,7,2,'#8a6632');px(g,x-1,135,3,5,'#d9b05a')}
  for(const [x,k] of [[404,0],[438,1]]){px(g,x,125,26,22,'#6a4a28');px(g,x+1,126,24,20,'#d9b05a');px(g,x+3,128,20,16,'#18204e');if(k){ell(g,x+13,136,5,5,'#f0c078');for(let i=-9;i<=9;i++)px(g,x+13+i,136-i*.25,1,1,'#ffe9b8')}else{ell(g,x+13,136,6,6,'#fff0b8');ell(g,x+16,134,5,5,'#18204e')}}
  return oxBg=c}
function oxBack(g,t){g.drawImage(oxBase(),0,0);const T=OXT[oxs.th],u=clamp((performance.now()-(oxs.pt||-9e9))/900,0,1);if(u<1){g.drawImage(oxSkyOf(oxs.po||0),0,0);g.globalAlpha=u}g.drawImage(oxSkyOf(oxs.th),0,0);g.globalAlpha=1;
  const in_=(x,y)=>Math.abs(x-OXD[0])<oxDomeW(y)-4;
  if(oxs.th===1)for(let k=0;k<3;k++)for(let x=36;x<444;x+=3){const y=44+k*15+Math.sin(x/38+t/1900+k*2)*10+Math.sin(x/17-t/1400)*4,h=22+Math.sin(x/23+t/900+k)*9;for(let j=0;j<4;j++)if(in_(x,y+j*h/4)&&in_(x,y+(j+1)*h/4)){g.globalAlpha=(.3-j*.07)*u;px(g,x,y+j*h/4,3,h/4+1,['#7bffcf','#6fd8ff','#c89aff'][k])}}g.globalAlpha=1;
  for(let i=0;i<34;i++){const x=(i*73+29)%400+40,y=14+i*37%92,a=Math.sin(t/(500+i%5*130)+i);if(a>.35&&in_(x,y)){g.globalAlpha=a;px(g,x-1,y,3,1,'#ffffff');px(g,x,y-1,1,3,'#ffffff')}}g.globalAlpha=1;
  const n=oxs.th===2?5:1;for(let i=0;i<n;i++){const P_=oxs.th===2?1900+i*330:9000,q=(t+i*700)%P_/600,s=Math.floor((t+i*700)/P_)*7+i;if(q<1){const x=90+s*53%260+q*70,y=18+s*29%40+q*34;for(let j=0;j<14;j++)if(in_(x-j*2,y-j)){g.globalAlpha=(1-j/14)*(1-q*.5);px(g,x-j*2,y-j,2,1,j?'#ffe9b0':'#ffffff')}}}g.globalAlpha=1;
  // 천장을 받치는 놋쇠 갈비
  for(const k of [-.72,-.4,.4,.72])for(let y=10;y<OXD[1];y++){const x=OXD[0]+oxDomeW(y)*k;px(g,x,y,1,1,'#b98a4288')}
  // 영사기가 바닥에 뿌리는 별빛
  for(let i=0;i<46;i++){const a=i*2.4+t/9000*(i%2?1:-1),d=.25+i*37%75/100,x=240+Math.cos(a)*225*d,y=248+Math.sin(a)*82*d;g.globalAlpha=.16+.16*Math.sin(t/700+i*2);const s=T[3][i%3];px(g,x-1,y,3,1,s);px(g,x,y-1,1,3,s);if(i%6===0)px(g,x-1,y-1,3,3,s)}g.globalAlpha=1;
  oxPads(g,t)}

/* ---------- 별 발판: 밟으면 도레미 ---------- */
const OXP=Array.from({length:8},(_,i)=>[131+i*31,308-Math.round(Math.sin((i+.5)/8*Math.PI)*-10)]),oxHit=[],oxLast=new Map(),oxStar=[[0,-9],[1,-5],[2,-3]];
const oxPt=(g,x,y,R_,c,d)=>{for(let j=-R_;j<=R_;j++)for(let i=-R_;i<=R_;i++){const a=Math.atan2(j,i)+Math.PI/2,q=Math.abs(((a/TAU*5)%1+1)%1-.5)*2;if(Math.hypot(i,j)<R_*(.5+.5*q**1.3))px(g,x+i,y+j*(d||1),1,1,typeof c==='function'?c(i,j):c)}};
function oxPads(g,t){const n=performance.now();OXP.forEach(([x,y],i)=>{const h=clamp(1-(n-(oxHit[i]||-9e9))/600,0,1),c=SMC[i],k='p'+i,q=oxC[k]||=(()=>{const c_=mkc(30,24),q=c_.getContext('2d');oxPt(q,15,13,12,'#2a2050',.72);oxPt(q,15,11,12,mix(c,'#2a2050',.35),.72);oxPt(q,15,11,10,(i,j)=>j<-1?mix(c,'#ffffff',.35):c,.72);return c_})();g.drawImage(q,x-15,y-11+(h>0?1:0));if(h>0)glow(g,x,y,26,c,h*.8)})}
STEPS.push(()=>{if(!oxIn()){oxLast.clear();return}const go_=(id,x,y)=>{const i=OXP.findIndex(q=>Math.abs(q[0]-x)<12&&Math.abs(q[1]-y)<9),was=oxLast.get(id);if(i===was)return;oxLast.set(id,i);if(i>=0&&was!==undefined){oxHit[i]=performance.now();bell(hz(SCALE[i]+12),0,id==='me'?.1:.06,.7);puff(OXP[i][0],OXP[i][1]-6,SMC[i],4)}};go_('me',P.x,P.y);eachF(()=>{if(Fpos&&F.room==='obs')go_(F.pid,Fpos.x,Fpos.y)})});

/* ---------- 물건 그림 ---------- */
const oxC={},oxImg=(k,w,h,fn)=>oxC[k]||=(()=>{const c=mkc(w,h);fn(c.getContext('2d'));return c})();
/* 비스듬한 경통: 한 점씩 축에 비춰 보고 색을 정한다 */
DRAW.oxtel=(g,o,t)=>{g.drawImage(oxImg('tel',124,122,g=>{
  for(const [y,a,b,c] of [[112,56,9,'#2a2050'],[110,55,8,'#6a5a98'],[108,54,8,'#8676b8'],[104,42,7,'#2a2050'],[102,41,6,'#b98a42'],[100,40,6,'#e6c070']])ell(g,62,y,a,b,c);
  for(let y=58;y<102;y++){const w=y>92?14+(y-92):y<68?12:8;px(g,62-w,y,w*2,1,'#1a1a48');px(g,62-w+1,y,w*2-2,1,'#3f4a9a');px(g,62-w+2,y,3,1,'#6f7cd0');px(g,62+w-4,y,3,1,'#2c3478')}px(g,50,90,24,2,'#e6c070');px(g,52,72,20,2,'#e6c070');
  const u=[Math.cos(.78),-Math.sin(.78)],S=[[-50,-44,5,'#e6c070'],[-44,-34,4,'#b98a42'],[-34,-31,8,'#e6c070'],[-31,-12,8,'#5464c0'],[-12,-7,12,'#e6c070'],[-7,16,11,'#5464c0'],[16,20,13,'#e6c070'],[20,42,13,'#5464c0'],[42,50,16,'#e6c070'],[50,53,13,'#c8ecff']];
  for(let y=0;y<122;y++)for(let x=0;x<124;x++){const a=(x-62)*u[0]+(y-60)*u[1],b=-(x-62)*u[1]+(y-60)*u[0],s=S.find(q=>a>=q[0]&&a<q[1]);if(!s||Math.abs(b)>s[2]+.6)continue;const q=b/s[2];px(g,x,y,1,1,Math.abs(b)>s[2]-.6||a>52?mix(s[3],'#14123a',.62):q<-.55?mix(s[3],'#ffffff',.18):q<-.2?mix(s[3],'#ffffff',.42):q>.45?mix(s[3],'#1a1a48',.38):s[3])}
  ell(g,62,62,6,6,'#7a5a2a');ell(g,62,61,5,5,'#f0d084');ell(g,61,60,2,2,'#fff6d0');for(const [a,b] of [[2,-3],[27,3],[33,-4]]){const x=62+u[0]*a-u[1]*b,y=60+u[1]*a+u[0]*b;px(g,x-1,y,3,1,'#ffe9a0');px(g,x,y-1,1,3,'#ffe9a0')}}),0,0);const q=.5+.5*Math.sin(t/900);glow(g,97,24,14,'#c8ecff',.25+.25*q)};
DRAW.oxdoor=(g,o,t)=>g.drawImage(oxImg('door',36,58,g=>{for(let y=0;y<58;y++){const w=y<16?Math.sqrt(1-((16-y)/17)**2)*17:17;px(g,18-w,y,w*2+1,1,'#5a3f22')}for(let y=3;y<58;y++){const w=y<16?Math.sqrt(1-((16-y)/14)**2)*14:14;px(g,18-w,y,w*2+1,1,'#a8713e')}for(const x of [9,18,27])px(g,x,6,1,52,'#7c4f2a');for(const x of [10,19])px(g,x,8,1,50,'#c48a50');for(const y of [22,46]){px(g,4,y,12,2,'#e6c070');px(g,4,y+2,12,1,'#7a5a2a')}ell(g,18,17,6,6,'#5a3f22');ell(g,18,17,5,5,'#8fd0f0');px(g,18,12,1,11,'#5a3f22');px(g,13,17,11,1,'#5a3f22');ell(g,28,35,2,2,'#e6c070')}),0,0);
DRAW.oxshelf=(g,o,t)=>g.drawImage(oxImg('shelf',58,60,g=>{px(g,0,0,58,60,'#4a3020');px(g,2,2,54,56,'#8a5c3c');px(g,4,6,50,50,'#3a2418');const r=rng(5),C=['#e8606a','#5cbcc0','#f0cc50','#9a7ad8','#6a90e0','#7cc46a','#f59ab6'];for(let j=0;j<3;j++){const y=6+j*17;let x=5;while(x<51){const w=3+r()*3|0,h=9+r()*5|0,c=C[r()*7|0];if(j===1&&x>18&&x<34){x=36;continue}if(x+w>53)break;px(g,x,y+15-h,w,h,c);px(g,x,y+15-h,1,h,mix(c,'#ffffff',.4));px(g,x,y+18-h,w,1,'#fff0c0');x+=w+(r()<.2?2:0)}px(g,4,y+15,50,2,'#a6764f')}
  // 가운데 칸의 지구본과 위에 펼쳐 놓은 일지
  px(g,24,36,5,2,'#e6c070');ell(g,26,31,5,5,'#5aa8e0');px(g,23,29,4,3,'#8fd08a');px(g,27,32,3,2,'#8fd08a');px(g,0,0,58,3,'#b98a5c');px(g,0,3,58,1,'#4a3020')}),0,0);
DRAW.oxproj=(g,o,t)=>{const T=OXT[oxs.th];g.drawImage(oxImg('proj',30,44,g=>{ell(g,15,40,12,3,'#2a1c30');px(g,5,28,20,11,'#6a4630');px(g,5,28,20,2,'#c48a50');px(g,7,30,2,9,'#8a5c3c');px(g,4,26,22,3,'#e6c070');px(g,12,21,6,6,'#b98a42');ell(g,15,12,12,12,'#14143a');ell(g,15,12,11,11,'#3a3f86');ell(g,12,8,5,4,'#5a62b0')}),0,0);
  for(let i=0;i<16;i++){const a=i*2.4+t/1600,v=-.9+i*.12,w=Math.sqrt(1-v*v),x=Math.sin(a)*w;if(Math.cos(a)>0)px(g,15+x*10,12+v*10,i%3?1:2,i%3?1:2,T[3][i%3])}glow(g,15,12,28,T[1],.5+.1*Math.sin(t/400))};
let oxA=0,oxT0=0;
DRAW.oxorr=(g,o,t)=>{const dt=Math.min(60,t-oxT0);oxT0=t;const b=clamp(1-(performance.now()-(oxs.sa||-9e9))/5200,0,1);oxA+=dt/1000*(.5+b*b*13);g.drawImage(oxImg('orr',56,66,g=>{ell(g,28,61,15,4,'#2a1c30');ell(g,28,60,14,3,'#8a5c3c');ell(g,28,59,12,2,'#c48a50');px(g,26,24,5,35,'#7a5a2a');px(g,27,24,3,35,'#e6c070');px(g,27,24,1,35,'#fff0c0');ell(g,28,48,4,2,'#b98a42')}),0,0);
  const R_=[[11,4,1.9,'#ff9a6a',2],[17,6,1.2,'#7ad0f0',2],[22,8,.8,'#f0c078',3],[27,10,.5,'#c8a0f0',2]],Y=22;for(const [a,b] of R_)for(let q=0;q<TAU;q+=.09)px(g,28+Math.cos(q)*a,Y+Math.sin(q)*b,1,1,'#b98a42');const D=R_.map(([a,b,s,c,r],i)=>[Math.sin(oxA*s+i*2),28+Math.cos(oxA*s+i*2)*a,Y+Math.sin(oxA*s+i*2)*b,c,r,i]);
  const pl=q=>{ell(g,q[1],q[2],q[4]+1,q[4]+1,'#2a2050');ell(g,q[1],q[2],q[4],q[4],q[3]);px(g,q[1]-1,q[2]-1,1,1,'#ffffff');if(q[5]===2)px(g,q[1]-6,q[2],13,1,'#fff0c0')};D.filter(q=>q[0]<0).forEach(pl);ell(g,28,Y,6,6,'#c97a1c');ell(g,28,Y,5,5,'#ffc83a');ell(g,27,Y-1,3,3,'#fff0a0');glow(g,28,Y,22,'#ffd36b',.5+b*.4);D.filter(q=>q[0]>=0).forEach(pl)};
DRAW.oxmoon=(g,o,t)=>{g.drawImage(oxImg('moon',80,52,g=>{for(let y=0;y<52;y++)for(let x=0;x<80;x++){const a=Math.hypot((x-39.5)/39.5,(y-14)/35),b=Math.hypot((x-39.5)/32,(y-3)/28);if(a<1&&b>1){const e=a>.955||b<1.05;px(g,x,y,1,1,e?'#a8742a':b<1.17?'#fff6c8':a>.86?'#e0ac48':'#ffdf82')}}
  for(const [x,y,r] of [[17,34,2],[61,36,3],[40,42,2]])ell(g,x,y,r,Math.max(1,r-1),'#eebe5c');px(g,24,48,32,3,'#7a5a2a');px(g,18,49,8,2,'#7a5a2a');px(g,54,49,8,2,'#7a5a2a')}),0,0);for(const [x,k] of [[3,0],[76,1]]){const s=Math.round(Math.sin(t/700+k*2));px(g,x,20,1,8,'#fff0c0');oxPt(g,x+s,31,4,'#ffe58a')}};
DRAW.oxbag=(g,o,t)=>g.drawImage(oxImg('bag',84,32,g=>{for(const [x,c,d,l] of [[21,'#a99ae8','#6f5fb8','#d0c6ff'],[63,'#8fc4f0','#5488c0','#cdeaff']]){for(const [a,b,r,s] of [[-11,20,10,8],[11,20,10,8],[0,13,13,11],[0,23,18,7]])ell(g,x+a,b,r+1,s+1,'#2a2050');for(const [a,b,r,s] of [[-11,20,10,8],[11,20,10,8],[0,13,13,11],[0,23,18,7]])ell(g,x+a,b,r,s,c);ell(g,x-3,8,8,4,l);ell(g,x,26,15,3,d);ell(g,x,22,12,4,mix(c,'#ffffff',.18));for(const [i,j] of [[-13,18],[12,17],[0,14]]){px(g,x+i-1,j,3,1,'#fff6d0');px(g,x+i,j-1,1,3,'#fff6d0')}}}),0,0);
const oxRocket=(g,f)=>{for(const s of [-1,1]){px(g,s<0?-9:6,-8,4,9,'#8a2a3c');px(g,s<0?-8:6,-7,3,7,'#e8606a')}for(let y=-34;y<0;y++){const w=y<-24?Math.sqrt(1-((-24-y)/11)**2)*7:7-Math.max(0,y+6)*.4;px(g,-w-1,y,w*2+3,1,'#3a3058');px(g,-w,y,w*2+1,1,y<-24?'#e8606a':'#f4f0ff');px(g,-w,y,2,1,y<-24?'#ff9aa0':'#ffffff');px(g,w-1,y,2,1,y<-24?'#b83c4c':'#c0b8e0')}ell(g,0,-17,4,4,'#3a3058');ell(g,0,-17,3,3,'#8fd8ff');px(g,-1,-19,2,1,'#ffffff');px(g,-7,-8,15,2,'#ffc83a');px(g,-3,0,7,2,'#6a5a98')};
const OXRK=5600,oxRkU=()=>(performance.now()-(oxs.ra||-9e9))/OXRK;
DRAW.oxrkt=(g,o,t)=>{ell(g,15,42,14,4,'#2a2050');ell(g,15,41,13,3,'#8676b8');ell(g,15,40,10,2,'#ffc83a');ell(g,15,40,8,1,'#6a5a98');const u=oxRkU();if(u<0||u>=1){g.save();g.translate(15,39);oxRocket(g);g.restore();px(g,26,30,3,2,'#e6c070');px(g,29,27,2,8,'#e6c070')}};
/* 로켓이 나는 길: 올라가서 방을 두 바퀴 돌고 받침으로 돌아온다 */
const oxRkAt=u=>{const a=u*2-.0,e=q=>q*q*(3-2*q),c=q=>[240+Math.cos(q)*170,128+Math.sin(q)*46],H=[433,313],s=.16;if(u<s){const k=e(u/s),q=c(0);return[H[0]+(q[0]-H[0])*k*k,H[1]+(q[1]-H[1])*k]}if(u>1-s){const k=e((1-u)/s),q=c(0);return[H[0]+(q[0]-H[0])*k*k,H[1]+(q[1]-H[1])*k]}return c((u-s)/(1-2*s)*TAU*2)};
function oxTop(g,t){const u=oxRkU();if(u>=0&&u<1){const [x,y]=oxRkAt(u);for(let i=1;i<22;i++){const v=u-i*.006;if(v<0)break;const [a,b]=oxRkAt(v);g.globalAlpha=1-i/22;const c=SMC[i%8];px(g,a-1,b,3,1,c);px(g,a,b-1,1,3,c)}g.globalAlpha=1;const [p,q]=oxRkAt(Math.min(1,u+.004)),up=u>.86,A=up?0:Math.atan2(p-x,-(q-y));g.save();g.translate(Math.round(x),Math.round(y));g.rotate(A);px(g,-3,2,7,4+(t/60|0)%3*2,'#ffb03a');px(g,-1,2,3,3,'#fff6c0');oxRocket(g);g.restore();glow(g,x,y,30,'#ffd36b',.4)}
  for(const x of [156,322])glow(g,x,134,34,'#ffc873',.42);glow(g,240,196,120,OXT[oxs.th][1],.12)}
{const base=festSky;festSky=function(g,r){base(g,r);if(r==='obs')oxTop(g,performance.now())}}

const oxCam=()=>[P.x,Math.max(P.y-34,OXY)];
/* ---------- 별 공: 걸어가서 부딪히면 통통 굴러간다 ---------- */
const oxB={x:300,y:262,z:0,vx:0,vy:0,vz:0,a:0,k:0};
const oxPut=(b,now)=>{Object.assign(oxB,{x:num(b[1],14,OXW-14,300),y:num(b[2],OXY+4,OXH-12,262),vx:num(b[3],-260,260,0),vy:num(b[4],-260,260,0),vz:now?120:0});if(!now)oxB.vx=oxB.vy=0};
STEPS.push(dt=>{if(!oxIn())return;const B=oxB,s=Math.min(.05,dt/1000),n=performance.now(),d=Math.hypot(B.x-P.x,(B.y-P.y)*1.4);
  if(d<15&&P.walk&&!P.sit&&n-B.k>260){B.k=n;const a=Math.atan2(B.y-P.y,B.x-P.x),v=keys.has('run')?230:165;oxs.b=[oxNow(oxs.b[0]),Math.round(B.x),Math.round(B.y),Math.round(Math.cos(a)*v),Math.round(Math.sin(a)*v*.7)];oxPut(oxs.b,1);bell(hz(SCALE[R(8)]+12),0,.07,.25);puff(B.x,B.y-6,'#ffe58a',5);pushPresence(1)}
  if(!B.vx&&!B.vy&&!B.z)return;const x=B.x+B.vx*s,y=B.y+B.vy*s;if(solid(x,B.y)||x<16||x>OXW-16){B.vx*=-.75}else B.x=x;if(solid(B.x,y)||y<OXY+6||y>OXH-14){B.vy*=-.75}else B.y=y;
  B.a+=B.vx*s*.08;B.vz-=420*s;B.z+=B.vz*s;if(B.z<=0){B.z=0;B.vz=B.vz<-50?-B.vz*.6:0}const f=Math.exp(-s*1.15);B.vx*=f;B.vy*=f;if(Math.hypot(B.vx,B.vy)<7&&!B.z)B.vx=B.vy=0});
{const base=waterFloor;waterFloor=function(list,g){base(list,g);if(oxIn())list.push({b:oxB.y,f:()=>{const B=oxB,x=Math.round(B.x),y=Math.round(B.y);ell(g,x,y,8,2,'rgba(12,8,30,.4)');const q=oxImg('ball',24,24,g=>{oxPt(g,12,12,11,'#a8702a');oxPt(g,12,12,9,(i,j)=>j<-1?'#fff0a0':'#ffd45a');px(g,9,11,2,3,'#4a3020');px(g,14,11,2,3,'#4a3020');px(g,7,14,2,1,'#ff9a8a');px(g,16,14,2,1,'#ff9a8a');px(g,11,14,3,1,'#c0503c')});g.save();g.translate(x,y-9-Math.round(B.z));if(B.vx||B.vy)g.rotate(Math.round(B.a*5)/5);g.drawImage(q,-12,-12);g.restore()}})}}

/* ---------- 드나들기와 장난감 ---------- */
function oxGoIn(){if(P.carry)return toast('업고 있는 동안에는 문이 좁아서 들어갈 수 없어요');go('obs',44,170);bell(hz(7),0,.06,.5);bell(hz(14),.12,.06,.8);log('별빛 천문대 안으로 들어왔다. 둥근 천장 가득 별이 떠 있다. 큰 망원경으로 하늘을 둘러보거나 별 장난감을 만져 보자.')}
function oxGoOut(){go('st',OBX+62,648);bell(hz(5),0,.06,.4);log('천문대 밖으로 나왔다. 숲 냄새가 난다.')}
ACT.obsv=o=>[['안으로 들어간다',oxGoIn],['살펴본다',()=>say(o.n,`${o.d} ${OBT[(line().v+Math.floor(Date.now()/6e4))%OBT.length]}`)]];
ACT.oxdoor=o=>[['밖으로 나간다',oxGoOut],['살펴본다',tell(o.n,o.d)]];
ACT.oxtel=o=>[['망원경을 들여다본다',()=>open_('oxs')],['살펴본다',()=>say(o.n,`${o.d} 지금까지 ${OXO.length}가지 중에 ${oxGot().length}가지를 찾았다.`)]];
ACT.oxbook=o=>[['관측 일지를 펼친다',()=>open_('oxb')],['살펴본다',tell(o.n,o.d)]];
ACT.oxorr=o=>[['휘리릭 돌린다',()=>{oxs.sp=oxNow(oxs.sp);oxDo(1);feel(0,3);pushPresence(1)}],['살펴본다',tell(o.n,o.d)]];
ACT.oxproj=o=>[['천장의 별빛을 바꾼다',()=>{oxTheme((oxs.th+1)%4,oxNow(oxs.tt));feel(0,3);toast(OXT[oxs.th][0]);pushPresence(1)}],['살펴본다',()=>say(o.n,`${o.d} 지금은 ${OXT[oxs.th][0]}이다.`)]];
ACT.oxrkt=o=>[['태엽을 감는다',()=>{if(oxRkU()<1)return toast('로켓이 아직 날고 있어요');oxs.rk=oxNow(oxs.rk);oxDo(2);feel(0,3);pushPresence(1)}],['살펴본다',tell(o.n,o.d)]];
function oxDo(k){const n=performance.now();if(k===1){oxs.sa=n;[0,4,7,11,14,19].forEach((q,i)=>bell(hz(q+7),i*.09,.06,.9))}else{oxs.ra=n;for(let i=0;i<6;i++)clack(.12+i*.02);[0,2,4,7,9,12,16].forEach((q,i)=>bell(hz(q+5),.15+i*.07,.05,.4));puff(433,312,'#d8d0f0',10)}}
function oxTheme(i,at){oxs.po=oxs.th;oxs.pt=performance.now();oxs.th=i;oxs.tt=at;[0,7,12,16].forEach((q,k)=>bell(hz(q+i*2),k*.12,.05,1.2))}
PUBS.push(()=>({ox:oxIn()?[oxs.th,oxs.tt,oxs.sp,oxs.rk,oxs.b]:null,oxv:panel?.t==='oxs'&&ob_?[Math.round(ob_.x),Math.round(ob_.y)]:null}));
FRS.push((p,first)=>{const q=p.ox;if(!Array.isArray(q)||F.room!=='obs')return;const v=!first&&oxIn(),T=i=>num(q[i],0,9e15);if(T(1)>oxs.tt){const i=num(q[0],0,3)|0;if(v&&i!==oxs.th)oxTheme(i,T(1));else{oxs.th=i;oxs.tt=T(1)}}if(T(2)>oxs.sp){oxs.sp=T(2);if(v)oxDo(1)}if(T(3)>oxs.rk){oxs.rk=T(3);if(v)oxDo(2)}
  const b=q[4];if(Array.isArray(b)&&num(b[0],0,9e15)>oxs.b[0]){oxs.b=[num(b[0],0,9e15),num(b[1],0,OXW,300),num(b[2],0,OXH,262),num(b[3],-260,260,0),num(b[4],-260,260,0)];oxPut(oxs.b,v);if(v)bell(hz(SCALE[R(8)]+12),0,.05,.25)}});
STEPS.push(()=>{if(oxIn()&&line().k!==3){if(['oxs','oxb'].includes(panel?.t))close_();oxGoOut()}});
/* 안에 있다가 새로고침하면 문 앞에서 다시 시작한다 */
{const base=begin;begin=function(){if(G.room==='obs'){G.room='st';G.x=P.x=OBX+62;G.y=P.y=648}base()}}

/* ===== 큰 망원경: 넓은 밤하늘을 끌어서 둘러본다. 가운데에 잠깐 두면 무엇인지 알아보고 관측 일지에 적는다 ===== */
const OXSW=960,OXSH=420;let ob_=null,oxTile=null;const oxK=new Set(),oxGot=()=>Array.isArray(G.obs)?OXO.filter(o=>G.obs.includes(o.k)):[];
const oxBall=(g,x,y,r,f)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r+r*.5)px(g,x+i,y+j,1,1,f(i,j,(i+j)/(r*1.6)))};
const oxFuzz=(g,n,s,fn)=>{const r=rng(s);for(let i=0;i<n;i++){const [x,y,c,a,w]=fn(r);g.globalAlpha=a;px(g,x,y,w||2,w||2,c)}g.globalAlpha=1};
const OXO=[
 {k:'moon',n:'달',d:'토끼가 절구를 찧는다는 이야기가 있다. 가까이 보면 웅덩이가 많다.',x:200,y:120,w:52,h:52,a:g=>{oxBall(g,26,26,23,(i,j,l)=>l>.55?'#c8b888':l>.2?'#e8dcae':'#fff6d2');for(const [x,y,r] of [[18,18,4],[32,16,3],[35,30,5],[20,34,3],[26,25,2],[13,27,2]]){ell(g,x,y,r,r-1||1,'#d2c290');ell(g,x+1,y+1,Math.max(1,r-1),Math.max(1,r-2),'#e4d6a4')}}},
 {k:'mars',n:'화성',d:'붉은 모래로 덮인 별. 하얀 모자처럼 얼음이 얹혀 있다.',x:395,y:85,w:24,h:24,a:g=>{oxBall(g,12,12,9,(i,j,l)=>j<-6?'#fff4ea':l>.5?'#9a3c28':l>.05?'#d0603a':'#f08a58');px(g,7,12,6,2,'#a84a30');px(g,13,15,4,1,'#a84a30')}},
 {k:'jup',n:'목성',d:'가장 큰 행성. 빙글빙글 도는 붉은 폭풍이 있다.',x:620,y:300,w:44,h:40,a:g=>{oxBall(g,20,20,16,(i,j,l)=>mix(['#e8c49a','#c98a5c','#f6e2c0','#b87848','#f0d2a8'][Math.abs(j+20)%15/3|0],'#4a2c30',l>.5?.4:0));ell(g,26,26,4,2,'#d05a40');ell(g,26,26,2,1,'#f09070');for(const [x,y] of [[2,10],[41,24],[39,6]])px(g,x,y,2,2,'#fff6d8')}},
 {k:'sat',n:'토성',d:'얼음 조각으로 된 넓은 고리를 둘렀다. 물에 띄우면 둥둥 뜰 만큼 가볍다.',x:850,y:110,w:56,h:36,a:g=>{const R_=(f)=>{for(let q=0;q<TAU;q+=.02)if(Math.sin(q)>0===f)for(let k=0;k<6;k++)if(k!==3)px(g,28+Math.cos(q)*(18+k*1.4),18+Math.sin(q)*(5+k*.55)-Math.cos(q)*5,1,1,k<3?'#e8cf9a':'#b8976a')};R_(false);oxBall(g,28,18,11,(i,j,l)=>l>.5?'#a87c48':j%4===0?'#d8ac68':'#f4d898');R_(true)}},
 {k:'nep',n:'해왕성',d:'아주 멀리 있는 파란 행성. 세찬 바람이 분다.',x:745,y:375,w:26,h:26,a:g=>{oxBall(g,13,13,10,(i,j,l)=>l>.5?'#2a4a9a':l>.05?'#4a7ad8':'#80b0ff');px(g,8,10,6,1,'#d8ecff');px(g,14,15,5,1,'#d8ecff')}},
 {k:'rose',n:'장미 성운',d:'먼지와 가스가 장미꽃처럼 피어난 곳. 안에서 아기별이 태어난다.',x:95,y:300,w:84,h:72,a:g=>{oxFuzz(g,1500,3,r=>{const a=r()*TAU,q=10+(r()+r())*13+Math.sin(a*5)*4;return[42+Math.cos(a)*q*1.1,36+Math.sin(a)*q*.92,['#ff6a9a','#ff9ac0','#d84a88','#b060d0'][r()*4|0],.24,3]});oxFuzz(g,30,8,r=>[34+r()*16,28+r()*16,'#ffffff',.95,1])}},
 {k:'spi',n:'소용돌이 은하',d:'별 천억 개가 모여 도는 바람개비. 우리도 이런 은하에 살고 있다.',x:500,y:165,w:84,h:60,a:g=>{oxFuzz(g,1300,5,r=>{const q=r(),b=r()<.5?0:Math.PI,a=q*7+b+(r()-.5)*.6,R_=q*36;return[42+Math.cos(a)*R_,30+Math.sin(a)*R_*.62,q<.3?'#ffe9b8':r()<.6?'#9ab4ff':'#d0a8ff',.42,q>.5?1:2]});ell(g,42,30,6,4,'#ffe9b8');ell(g,42,30,3,2,'#ffffff')}},
 {k:'ring',n:'고리 성운',d:'나이 든 별이 후 하고 내뱉은 동그란 숨.',x:300,y:340,w:46,h:40,a:g=>{oxFuzz(g,900,7,r=>{const a=r()*TAU,q=11+(r()+r()-1)*4;return[23+Math.cos(a)*q*1.3,20+Math.sin(a)*q,q>12?'#ff8a7a':q>10?'#ffe08a':'#6ae0d0',.4,2]});px(g,22,20,2,2,'#ffffff')}},
 {k:'clu',n:'좀생이별',d:'작은 별들이 옹기종기 모여 산다. 눈이 좋은 사람은 일곱 개까지 센다.',x:930,y:255,w:50,h:42,a:g=>{oxFuzz(g,200,6,r=>{const a=r()*TAU,q=Math.sqrt(r());return[23+Math.cos(a)*q*18,19+Math.sin(a)*q*14,'#7a9cff',.13,5]});for(const [x,y,r] of [[14,14,2],[25,9,2],[33,18,3],[22,22,2],[30,29,2],[12,28,1],[40,27,1],[38,10,1]]){px(g,x-r-1,y,r*2+3,1,'#bcd0ff');px(g,x,y-r-1,1,r*2+3,'#bcd0ff');ell(g,x,y,Math.max(1,r-1),Math.max(1,r-1),'#ffffff')}}},
 {k:'twin',n:'쌍둥이별',d:'금빛 별과 푸른 별이 서로의 둘레를 돈다. 늘 함께 있다.',x:430,y:385,w:36,h:24,a:g=>{for(const [x,c,d] of [[12,'#ffc85a','#fff4c8'],[24,'#6aa8ff','#e0f0ff']]){px(g,x-8,12,17,1,c);px(g,x,4,1,17,c);ell(g,x,12,4,4,c);ell(g,x,12,2,2,d)}}},
 {k:'comet',n:'꼬리별',d:'긴 꼬리를 끌며 하늘을 돈다. 멀리서 찾아온 손님이다.',x:690,y:70,w:70,h:34,mv:[.004,60],a:g=>{for(let i=0;i<54;i++){g.globalAlpha=1-i/56;const w=2+i*.16;px(g,56-i,24-i*.36-w/2,1,w,i<14?'#e8fbff':'#8ad8ff')}g.globalAlpha=1;ell(g,58,25,5,5,'#8ad8ff');ell(g,58,25,3,3,'#ffffff')}},
 {k:'train',n:'밤하늘을 달리는 열차',d:'별밤 특급 열차를 꼭 닮은 열차가 은하수 위를 달린다. 창마다 불이 켜져 있다.',x:120,y:200,w:92,h:30,mv:[.007,130],a:g=>{for(let c=0;c<3;c++){const x=2+c*27;px(g,x,10,25,14,'#1a1a48');px(g,x+1,11,23,12,['#3a4aa0','#4a3a90','#8a3448'][c]);px(g,x+1,11,23,2,'#e6c070');for(let i=0;i<4;i++)px(g,x+3+i*5.4,15,4,4,'#ffe9a0');px(g,x+5,24,4,3,'#c8b890');px(g,x+16,24,4,3,'#c8b890');px(g,x+25,20,2,1,'#e6c070')}px(g,81,14,8,10,'#1a1a48');px(g,82,15,7,8,'#5a68b8');px(g,84,8,3,7,'#e6c070');px(g,89,18,2,3,'#fff6c0');px(g,83,24,4,3,'#c8b890');for(const [x,y,r] of [[82,5,2],[76,3,3],[68,3,2]])ell(g,x,y,r,r,'#d8dcff')}},
 {k:'whale',n:'우주 고래',d:'별을 물처럼 뿜으며 헤엄친다. 노래를 부르면 가까이 온다고 한다.',x:560,y:235,w:72,h:44,mv:[.005,90],a:g=>{for(let x=6;x<60;x++){const q=(x-6)/54,h=(q>.72?Math.sqrt(Math.max(0,1-((q-.72)/.29)**2)):Math.sin((q/.72*.88+.12)*Math.PI/2))*13;px(g,x+4,26-h*.8,1,h*1.5,'#4a68c0');px(g,x+4,26-h*.8,1,2,'#8aa8f0');px(g,x+4,26+h*.3,1,h*.4,'#c0d4ff')}for(let i=0;i<9;i++){px(g,10-i,23-i,4,3,'#4a68c0');px(g,10-i,25+i*.5,4,3,'#3a549c')}px(g,51,24,2,3,'#101838');px(g,51,24,1,1,'#ffffff');px(g,50,30,8,1,'#2c4088');ell(g,40,34,5,2,'#3a549c');for(const [x,y] of [[20,20],[28,17],[36,20],[24,26]])px(g,x,y,1,1,'#fff6c0');for(const [x,y] of [[46,10],[43,6],[49,5],[40,9],[52,9],[46,2]]){px(g,x-1,y,3,1,'#ffe9a0');px(g,x,y-1,1,3,'#ffe9a0')}}},
 {k:'rab',n:'낮잠 자는 달토끼',d:'달을 비우고 구름 위에서 몰래 낮잠을 잔다. 모른 척해 주자.',x:335,y:215,w:46,h:36,a:g=>{for(const [x,y,r,s] of [[12,28,10,6],[24,26,12,8],[36,28,9,6]])ell(g,x,y,r,s,'#b8c4f0');for(const [x,y,r,s] of [[12,26,9,5],[24,24,11,6],[36,26,8,5]])ell(g,x,y,r,s,'#e8ecff');ell(g,27,17,9,6,'#ffffff');ell(g,17,17,6,5,'#ffffff');px(g,13,6,3,9,'#ffffff');px(g,18,6,3,9,'#ffffff');px(g,14,8,1,6,'#ffb8c8');px(g,19,8,1,6,'#ffb8c8');px(g,13,17,3,1,'#6a5a80');px(g,18,17,3,1,'#6a5a80');px(g,16,19,1,1,'#ff8aa0');ell(g,36,15,3,3,'#e8ecff')}},
 {k:'ship',n:'길 잃은 종이비행기',d:'누가 어릴 때 날린 종이비행기가 여기까지 왔다. 날개에 삐뚤빼뚤한 글씨가 있다.',x:890,y:340,w:40,h:28,mv:[.006,50],a:g=>{for(let i=0;i<32;i++){const x=4+i,y=14-i*.3,k=1-i/32;px(g,x,y+k*2,1,k*9+1,'#9aa4d4');px(g,x,y-k*7,1,k*8+1,'#ffffff');px(g,x,y+k*7,1,k*5+1,'#dfe4ff')}px(g,10,9,7,1,'#8a92c0');px(g,12,11,5,1,'#8a92c0')}},
 {k:'cat',n:'우주복 입은 고양이',d:'둥둥 떠다니며 털을 고른다. 손을 흔들면 꼬리를 흔든다.',x:40,y:70,w:38,h:40,a:g=>{for(let i=0;i<9;i++)px(g,28+i*.8,28-Math.sin(i/3)*5,2,2,'#e8a860');ell(g,18,28,8,8,'#8a92b8');ell(g,18,28,7,7,'#f0f2ff');px(g,15,27,6,4,'#6a90e0');px(g,16,28,1,1,'#ff8a8a');for(const x of [9,24]){ell(g,x+1,33,3,2,'#c8cce8');ell(g,x+1,25,2,3,'#d8dcf4')}ell(g,18,14,12,11,'#8a92b8');ell(g,18,14,11,10,'#bfe4ff');ell(g,18,15,8,7,'#f0b468');px(g,11,6,4,5,'#f0b468');px(g,22,6,4,5,'#f0b468');px(g,12,8,2,2,'#ffb8a8');px(g,23,8,2,2,'#ffb8a8');px(g,14,14,2,3,'#3a2820');px(g,21,14,2,3,'#3a2820');px(g,18,17,1,1,'#d86a6a');px(g,15,19,7,2,'#fff0d8');px(g,9,8,2,4,'#ffffff')}},
 ...CONST.map((c,i)=>({k:'c'+i,n:c.n,d:['김이 오르는 주둥이가 북쪽을 가리킨다.','꼬리를 세우고 하늘을 산책한다.','굴뚝에서 별 연기가 나온다.','은하수를 따라 헤엄친다.','오래 떨어져 있어도 손을 놓지 않는다.'][i],x:[255,665,800,480,150][i],y:[270,180,230,45,390][i],w:92,h:56,s:c.s,e:c.e})),
 {k:'c5',n:'버섯자리',d:'비가 온 다음 날 유난히 밝다.',x:575,y:365,w:70,h:56,s:[[.12,.5],[.25,.22],[.5,.1],[.75,.22],[.88,.5],[.4,.52],[.6,.52],[.38,.9],[.62,.9]],e:[[0,1],[1,2],[2,3],[3,4],[4,6],[6,5],[5,0],[5,7],[7,8],[8,6]]},
 {k:'c6',n:'오리자리',d:'가을이 되면 남쪽 물가로 내려간다.',x:930,y:55,w:84,h:52,s:[[.05,.32],[.2,.22],[.34,.14],[.4,.4],[.62,.46],[.92,.3],[.8,.82],[.36,.84],[.24,.54]],e:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,1]]},
 {k:'c7',n:'하트자리',d:'둘이 함께 찾으면 오래 기억난다고 한다.',x:770,y:300,w:62,h:52,s:[[.5,.28],[.3,.08],[.08,.26],[.2,.6],[.5,.92],[.8,.6],[.92,.26],[.7,.08]],e:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,0]]}];
const oxPos=o=>o.mv?[(o.x+Math.sin(Date.now()*o.mv[0]/o.mv[1]/12*TAU)*o.mv[1]+OXSW)%OXSW,o.y+Math.sin(Date.now()/9000+o.x)*6]:[o.x,o.y],oxArt=o=>oxImg('o_'+o.k,o.w,o.h,o.a);
/* 별자리는 별만 보이다가 찾으면 선이 이어진다 */
function oxLines(g,o,x,y,z,on_,t){const A=o.s.map(q=>[x+(q[0]-.5)*o.w*z,y+(q[1]-.5)*o.h*z]);if(on_)for(const [a,b] of o.e){const n=Math.ceil(Math.hypot(A[b][0]-A[a][0],A[b][1]-A[a][1])/1.2);for(let i=0;i<n;i++)px(g,A[a][0]+(A[b][0]-A[a][0])*i/n,A[a][1]+(A[b][1]-A[a][1])*i/n,1,1,'#ffe2a088')}
  A.forEach(([a,b],i)=>{const l=1+z+(Math.sin(t/500+i*2)>.4?1:0);px(g,a-l,b,l*2+1,1,'#bcd0ff');px(g,a,b-l,1,l*2+1,'#bcd0ff');px(g,a-1,b-1,3,3,'#ffffff')})}
function oxTileOf(){return oxTile||=(()=>{const c=mkc(OXSW,OXSH),g=c.getContext('2d'),r=rng(99);for(let y=0;y<OXSH;y++)px(g,0,y,OXSW,1,mix('#0a0f30','#1c1c50',y/OXSH));
  for(let n=0;n<5200;n++){const x=r()*OXSW,y=210+Math.sin(x/OXSW*TAU)*110+(r()+r()+r()-1.5)*76;g.globalAlpha=.07+r()*.08;px(g,x,y,3+r()*5,2+r()*3,['#8f9cf0','#c8a8f0','#6a80d8','#f0c8d8'][r()*4|0])}g.globalAlpha=1;
  for(let n=0;n<1500;n++)px(g,r()*OXSW,r()*OXSH,1,1,['#ffffff','#a8bcff','#ffe9b8','#6f7cb8','#6f7cb8'][r()*5|0]);return c})()}
PT.oxs='큰 망원경';PT.oxb='관측 일지';
/* 찾은 것과 아직 못 찾은 것을 늘어놓은 표 */
function oxCards(fn){const G_=oxGot(),r=el('div','oxl');for(const q of OXO){const got=G_.includes(q),b=el('button'),i=el('canvas');b.type='button';i.width=46;i.height=34;if(got){const g=i.getContext('2d');g.imageSmoothingEnabled=false;if(q.s)oxLines(g,{...q,w:38,h:27},23,17,1,1,0);else{const s=Math.min(1,44/q.w,33/q.h);g.drawImage(oxArt(q),23-q.w*s/2,17-q.h*s/2,q.w*s,q.h*s)}}b.append(i,el('span','',got?q.n:'???'));b.disabled=!got;b.onclick=()=>fn(q,b);r.append(b)}return r}
/* 책장의 관측 일지: 읽기만 한다. 하늘을 보고 새로 찾는 것은 망원경으로만 한다 */
XUI.oxb=()=>{const w=el('div','sg oxs'),h=el('div','sgh'),f=el('div','sgf'),n=oxGot().length;$('pT').textContent=PT.oxb;h.append(el('b','',`찾은 것 ${n}/${OXO.length}`),el('span','','망원경으로 찾으면 적힌다'));f.append(el('p','',n?'찾은 것을 누르면 적어 둔 글을 읽는다.':'아직 비어 있다. 큰 망원경으로 하늘을 둘러보자.'));
  f.classList.add('oxr');w.append(h,f,oxCards((q,b)=>{for(const e of w.querySelectorAll('.oxl [aria-pressed]'))e.removeAttribute('aria-pressed');b.setAttribute('aria-pressed','true');f.replaceChildren(el('p','sgr',q.n),el('p','',q.d));f.scrollIntoView({block:'nearest'})}));$('pB').replaceChildren(w)};
XUI.oxs=()=>{oxK.clear();const q=ob_;ob_={x:q?.x??200+R(400),y:q?.y??180,z:1,f:null,ft:0,seen:null,vx:0,vy:0,run:0,list:0,idle:0,duo:0};$('pT').textContent=PT.oxs;oxUI()};
function oxUI(){const B=$('pB'),o=ob_,w=el('div','sg oxs'),h=el('div','sgh'),c=el('canvas'),v=el('div','sgv'),f=el('div','sgf'),bar=el('div','row center');c.width=SPW*3;c.height=SPH*3;c.tabIndex=0;c.setAttribute('role','img');c.setAttribute('aria-label','망원경으로 본 밤하늘');o.cv=c;o.f_=f;o.h=h;o.hx=o.fx='';
  let d=null;c.onpointerdown=e=>{e.preventDefault();c.focus({preventScroll:true});try{c.setPointerCapture(e.pointerId)}catch{}d=[e.clientX,e.clientY];o.go=null;o.vx=o.vy=0};c.onpointermove=e=>{if(!d)return;const b=c.getBoundingClientRect(),k=SPW/b.width/o.z,x=(d[0]-e.clientX)*k,y=(d[1]-e.clientY)*k;o.x+=x;o.y+=y;o.vx=x*30;o.vy=y*30;o.idle=0;d=[e.clientX,e.clientY]};c.onpointerup=c.onpointercancel=()=>{d=null};
  c.onwheel=e=>{e.preventDefault();oxZoom(e.deltaY<0?2:1)};c.onkeydown=e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const k=KEYM[e.code],ok=e.code==='KeyE'||e.code==='Space';if(!k&&!ok)return;e.preventDefault();e.stopPropagation();if(k){oxK.add(k);o.go=null}else if(!e.repeat)oxZoom(3-o.z)};
  const z=btn(o.z>1?'넓게 보기':'크게 보기',()=>{oxZoom(3-o.z);c.focus({preventScroll:true})});z.id='oxZ';const l=btn(o.list?'하늘 보기':`관측 일지 ${oxGot().length}/${OXO.length}`,()=>{o.list=o.list?0:1;oxUI();if(!o.list)o.cv.focus({preventScroll:true})});l.id='oxL';bar.append(z,l);
  if(o.list){z.hidden=true;const r=oxCards(q=>{o.list=0;o.go=q;o.z=1;oxUI();o.cv.focus({preventScroll:true})});w.append(h,el('p','sub','찾은 것을 누르면 망원경이 그쪽으로 돌아간다.'),r,bar)}
  else{v.append(c);w.append(h,v,bar,f)}
  B.replaceChildren(w);oxHud();if(!o.list)setTimeout(()=>c.isConnected&&c.focus({preventScroll:true}),0);if(!o.run){o.run=1;o.t0=0;requestAnimationFrame(oxLoop)}}
function oxZoom(z){if(ob_.z===z)return;ob_.z=z;bell(hz(z>1?14:9),0,.05,.3);const b=$('oxZ');if(b)b.textContent=z>1?'넓게 보기':'크게 보기'}
function oxHud(){const o=ob_,n=oxGot().length,a=`${n}/${OXO.length}`;if(o.hx!==a){o.hx=a;const L=$('oxL');if(L&&!o.list)L.textContent=`관측 일지 ${a}`;o.h.replaceChildren(el('b','',`찾은 것 ${a}`),el('span','',n<OXO.length?'처음 찾으면 은화 1닢':'하늘을 다 둘러보았다'))}const s=o.seen,k=s?s.k:'-';if(o.fx!==k){o.fx=k;o.f_.replaceChildren(...(s?[el('p','sgr',s.n),el('p','',s.d)]:[el('p','','하늘을 끌거나 방향키로 둘러본다. 궁금한 것을 가운데에 잠깐 두면 무엇인지 알 수 있다.'),el('p','sub','E, 스페이스나 마우스 휠로 크게 볼 수 있다. 화면 끝의 화살표는 아직 못 찾은 것이 있는 쪽이다.')]))}}
const oxDx=(a,b)=>((a-b+OXSW*1.5)%OXSW)-OXSW/2;
function oxFind(q){G.obs=[...new Set([...(Array.isArray(G.obs)?G.obs:[]),q.k])].slice(0,60);G.won++;feel(0,8);[0,4,7,12,16].forEach((n,i)=>bell(hz(n+7),i*.08,.08,.8));toast(`${josa(q.n,'을','를')} 찾았어요! 은화 1닢`);log(`망원경으로 ${josa(q.n,'을','를')} 찾아 관측 일지에 적었다.`);if(oxGot().length===OXO.length){G.won+=20;ding();toast('하늘을 모두 둘러보았어요! 은화 20닢');log('관측 일지를 다 채웠다. 천문대에서 은화 20닢을 선물로 받았다.')}save();renderUI()}
function oxLoop(t){const o=ob_;if(panel?.t!=='oxs'||!o){if(o)o.run=0;return}const dt=Math.min(.05,(t-(o.t0||t))/1000);o.t0=t;if(o.list){o.run=0;return}
  const h=(oxK.has('right')|0)-(oxK.has('left')|0),v=(oxK.has('down')|0)-(oxK.has('up')|0),sp=130/o.z;if(h||v){o.x+=h*sp*dt;o.y+=v*sp*dt;o.vx=h*sp*.5;o.vy=v*sp*.5;o.idle=0}else{o.x+=o.vx*dt*.6;o.y+=o.vy*dt*.6;const k=Math.exp(-dt*5);o.vx*=k;o.vy*=k;o.idle+=dt}
  if(o.go){const [a,b]=oxPos(o.go),x=oxDx(a,o.x),y=b-o.y,k=1-Math.exp(-dt*4);o.x+=x*k;o.y+=y*k;if(Math.hypot(x,y)<2)o.go=null}
  o.x=(o.x%OXSW+OXSW)%OXSW;o.y=clamp(o.y,30,OXSH-30);const g=o.cv.getContext('2d'),z=o.z,got=oxGot(),X=x=>SPW/2+oxDx(x,o.x)*z,Y=y=>SPH/2+(y-o.y)*z;
  g.setTransform(3,0,0,3,0,0);g.imageSmoothingEnabled=false;px(g,0,0,SPW,SPH,'#0a0f30');const T=oxTileOf(),l=X(0);for(const k of [-1,0,1]){const x=l+k*OXSW*z;if(x<SPW&&x+OXSW*z>0)g.drawImage(T,x,Y(0),OXSW*z,OXSH*z)}
  if(Y(0)>0)px(g,0,0,SPW,Y(0),'#0a0f30');if(Y(OXSH)<SPH){px(g,0,Y(OXSH),SPW,SPH,'#1c1c50');for(let i=0;i<20;i++){const x=((i*60-o.x*z)%1200+1200)%1200-60,w=30+i*7%20;for(let j=0;j<w;j+=2)px(g,x+30-j*.4,Y(OXSH)+34-w+j,j*.8+1,2,'#0c1a30')}}
  for(let i=0;i<60;i++){const x=X(i*157%OXSW),y=Y(i*83%OXSH);if(x<0||x>SPW||y<0||y>SPH||Math.sin(t/(400+i*13)+i)<.2)continue;px(g,x-1,y,3,1,'#ffffff');px(g,x,y-1,1,3,'#ffffff')}
  let best=null,bd=22;for(const q of OXO){const [a,b]=oxPos(q),x=X(a),y=Y(b),f=got.includes(q);if(x>-q.w*z&&x<SPW+q.w*z&&y>-q.h*z&&y<SPH+q.h*z){if(q.s)oxLines(g,q,x,y,z,f,t);else g.drawImage(oxArt(q),Math.round(x-q.w*z/2),Math.round(y-q.h*z/2),q.w*z,q.h*z)}const d=Math.hypot(oxDx(a,o.x),b-o.y);if(d<bd){bd=d;best=q}}
  if(best!==o.f){o.f=best;o.ft=0;if(!best)o.seen=null}else if(best){const was=o.ft;o.ft=Math.min(1,o.ft+dt/.8);if(o.ft>=1&&was<1){o.seen=best;if(!got.includes(best))oxFind(best);else bell(hz(12),0,.04,.4)}}
  // 친구가 보고 있는 곳
  eachF(c=>{const q=F?.p.oxv;if(!Array.isArray(q)||F.room!=='obs')return;const x=X(num(q[0],0,OXSW)),y=Y(num(q[1],0,OXSH));if(x>4&&x<SPW-4&&y>4&&y<SPH-4){for(let a=0;a<TAU;a+=.35)px(g,x+Math.cos(a)*9,y+Math.sin(a)*9,1,1,c.col);g.font='8px Galmuri11,sans-serif';g.textAlign='center';g.fillStyle='#141236';for(const [i,j] of [[-1,0],[1,0],[0,-1],[0,1]])g.fillText(F.name,x+i*.7,y-13+j*.7);g.fillStyle=c.col;g.fillText(F.name,x,y-13)}else{const a=Math.atan2(y-SPH/2,x-SPW/2),k=Math.min((SPW/2-10)/Math.abs(Math.cos(a)||1e-6),(SPH/2-10)/Math.abs(Math.sin(a)||1e-6));ell(g,SPW/2+Math.cos(a)*k,SPH/2+Math.sin(a)*k,2,2,c.col)}if(o.seen&&!o.duo&&Math.hypot(oxDx(num(q[0],0,OXSW),o.x),num(q[1],0,OXSH)-o.y)<30){o.duo=1;nearUp(1);toast(`${josa(F.name,'과','와')} 같은 별을 보고 있어요!`)}});
  // 아직 못 찾은 것 가운데 가장 가까운 쪽을 알려 준다
  if(!best){let n=null,m=9e9;for(const q of OXO)if(!got.includes(q)){const [a,b]=oxPos(q),d=Math.hypot(oxDx(a,o.x),b-o.y);if(d<m){m=d;n=[X(a),Y(b)]}}if(n&&(n[0]<8||n[0]>SPW-8||n[1]<8||n[1]>SPH-8)){const a=Math.atan2(n[1]-SPH/2,n[0]-SPW/2),k=Math.min((SPW/2-12)/Math.abs(Math.cos(a)||1e-6),(SPH/2-12)/Math.abs(Math.sin(a)||1e-6))+Math.sin(t/250)*2;g.save();g.translate(SPW/2+Math.cos(a)*k,SPH/2+Math.sin(a)*k);g.rotate(a);for(let i=0;i<6;i++)px(g,i-3,-5+i,1,11-i*2,'#ffe2a0');g.restore()}}
  // 렌즈 테와 가운데 표시
  g.drawImage(oxImg('lens',SPW,SPH,g=>{for(let y=0;y<SPH;y++)for(let x=0;x<SPW;x++){const q=Math.hypot((x-SPW/2)/(SPW/2),(y-SPH/2)/(SPH/2));if(q>1.02)px(g,x,y,1,1,`rgba(6,8,24,${Math.min(.92,(q-1.02)*4)})`)}}),0,0);
  const c=best?'#ffe2a0':'#ffffff88',k=16;for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]){px(g,SPW/2+a*k-(a>0?4:0),SPH/2+b*k,5,1,c);px(g,SPW/2+a*k,SPH/2+b*k-(b>0?4:0),1,5,c)}if(best&&o.ft<1)px(g,SPW/2-15,SPH/2+20,30*o.ft,2,'#ffe2a0');
  if(t-(o.pt||0)>400&&(Math.abs((o.px??-99)-o.x)>3||Math.abs((o.py??-99)-o.y)>3)){o.pt=t;o.px=o.x;o.py=o.y;if(crew.length)pushPresence(1)}
  oxHud();requestAnimationFrame(oxLoop)}
addEventListener('keyup',e=>oxK.delete(KEYM[e.code]));addEventListener('blur',()=>oxK.clear());
Object.assign(MC,{oxtel:'#e6c070',oxdoor:'#ecd08e',oxshelf:'#a6764f',oxorr:'#ffc83a',oxproj:'#8fa8ff',oxmoon:'#ffdf82',oxbag:'#a99ae8',oxrkt:'#e8606a'});
