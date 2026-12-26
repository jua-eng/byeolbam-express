/* ===== 눈꽃마을 집과 가게 ===== 눈이 두툼하게 쌓인 뾰족지붕, 처마 널과 고드름, 꼬마전구. 한 번 그려 두고 연기와 전구, 촛불만 움직인다.
   집은 0 돌담집(파란 지붕), 1 모퉁이 집(통나무, 굴뚝), 2 의상실 */
const NHH={},NHP=[['#2f4a7a','#4a70ac','#7ba2d8'],['#7e2632','#b83c48','#e8737a'],['#1f5650','#357f74','#6cb8a6']],NHB=['#ff6a6a','#ffd75e','#7ad0ff','#8ee08a'],NHL='#33304e',NHS=['#ffffff','#f3f8ff','#dde8f9','#b7c8e8','#8ea4d0'];
/* 고드름 */
const nhIce=(P,x,y,n)=>{P(x,y,2,1,'#c4dcf6');for(let j=1;j<n;j++)P(x,y+j,j<n*.55?2:1,1,j<n*.55?'#dff1ff':'#b4d6f4');P(x,y,1,Math.max(1,n-2),'#ffffff')};
/* 전나무 가지 다발과 붉은 열매 */
const nhFir=(P,x,y,r=3)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){if(i*i+j*j>r*r+1)continue;const q=(i*3+j*5+99)%5;P(x+i,y+j,1,1,j<-r*.3?(q%2?'#7cb886':'#4f9468'):q<2?'#2f6a4e':'#3f7f5a')}};
const nhBow=(P,x,y)=>{for(const s of [-1,1]){P(x+(s<0?-4:2),y-2,3,4,'#8e2430');P(x+(s<0?-4:2),y-1,3,2,'#e24a56');P(x+(s<0?-3:2),y-1,1,1,'#ff9aa0');P(x+(s<0?-3:1),y+2,2,3,'#c83444')}P(x-1,y-1,3,3,'#a82c3a');P(x,y-1,1,1,'#ff9aa0')};
/* 바닥에 쌓인 눈 둔덕 */
const nhDrift=(P,x,y,r,k)=>{for(let i=-r;i<=r;i++){const n=Math.round(k*Math.sqrt(1-(i/(r+.5))**2));if(n<1)continue;P(x+i,y-n,1,n+1,i>r*.35?NHS[2]:NHS[1]);P(x+i,y-n,1,1,NHS[0]);P(x+i,y,1,1,NHS[3])}};
function nhHouse(o){const kind=o.shop?2:o.i===1?1:0,key=kind+'_'+o.w+'_'+o.h;if(NHH[key])return NHH[key];const w=o.w,h=o.h,M=34,c=mkc(w+M*2,h+M*2),g=c.getContext('2d');g.translate(M,M);const P=(x,y,a,b,q)=>px(g,Math.round(x),Math.round(y),a,b,q),cx=w/2,LN=NHL,C=NHP[kind];
  const T=-19,EV=27,W=cx+8,wl=6,both=f=>{f(1);f(-1)},yr=i=>{const a=Math.min(1,Math.sqrt((i+.5)**2+9)/W);return Math.round(T+(EV-T)*(a*.86+a**3*.14))};
  // 벽: 돌, 통나무, 크림색 널
  const stone=(x,y)=>{const r=Math.floor(y/7),z=x+(r%2)*5+(r*3)%4,k=Math.floor(z/11),dx=z-k*11,dy=y-r*7;if(dy===6||dx===10)return'#747a98';const n=(k*7+r*5)%5,q=['#aab2cc','#bcc4da','#9da6c4','#c8cbdc','#b2b0c8'][n];return dy===0?mix(q,'#ffffff',.45):dy===5?mix(q,'#4a4e78',.22):dx===0?mix(q,'#ffffff',.2):q},
    logs=(x,y)=>{const d=y%6,k=(y/6|0);return d===5?'#5e3626':d===0?'#dca06a':d===1?((x*3+k*7)%13<4?'#d3955f':'#c98a58'):d===4?'#93583a':(x*5+k*11)%19<5?'#a86c44':'#b57849'},
    plank=(x,y)=>x%7===6?'#d2c4b8':x%7===0?'#fffdf6':(y*3+x*5)%29===0?'#e6d8c8':'#f6ecdf',board=(x,y)=>x%6===5?'#6a4232':x%6===0?'#c08a62':(y+x*3)%11===0?'#96603f':'#a87350',wall=[stone,logs,plank][kind],MD=EV+1;
  for(let x=wl-1;x<=w-wl;x++){const i=x-cx,y0=yr(i<0?Math.floor(i):Math.floor(i));P(x,y0,1,h-y0,LN);if(x<wl||x>=w-wl)continue;for(let y=y0;y<h-1;y++){const f=y<MD&&kind!==1?board:wall;let q=f(x-wl,y+60);const u=(x-wl)/(w-wl*2);if(u>.88)q=mix(q,'#2c2a5a',.14);P(x,y,1,1,q)}}
  if(kind!==1){P(wl,MD-1,w-wl*2,5,LN);P(wl,MD,w-wl*2,3,'#8a5a42');P(wl,MD,w-wl*2,1,'#d09a72')}
  if(kind===1)for(let r=0;r<7;r++){const y=EV+5+r*6;if(y+5>h-1)break;both(s=>{const X=s<0?wl-3:w-wl+2;for(let j=-3;j<=3;j++){const n=[2,3,3,3,3,3,2][j+3];P(X-n,y+j-1,n*2,1,LN)}for(let j=-2;j<=2;j++){const n=Math.abs(j)===2?1:2;P(X-n,y+j-1,n*2,1,'#e8b884')}P(X-1,y-2,2,2,'#b87a4c')})}
  else both(s=>{const X=s<0?wl:w-wl-4;P(X-(s>0?1:0),MD+3,5,h-MD-4,LN);P(X,MD+3,4,h-MD-4,kind===2?C[1]:'#8a5a42');P(X,MD+3,1,h-MD-4,kind===2?C[2]:'#c48e68')});
  // 처마 그늘
  for(let x=wl;x<w-wl;x++){const y=yr(Math.floor(x-cx))+6;for(let j=0;j<4;j++)P(x,y+j,1,1,`rgba(40,34,84,${.36-j*.08})`)}
  // 문
  const D=[['#8a3a34','#c25a4c','#ec9076'],['#285a54','#3f8478','#78bfaa'],['#8e2c3c','#c4485a','#f08a92']][kind],dw=9,dt=h-34,arch=(q,y0,col)=>{for(let y=y0;y<h-1;y++){const k=y<y0+q?Math.round(Math.sqrt(1-((y0+q-y-.5)/q)**2)*q):q;if(k>0)P(cx-k,y,k*2,1,col)}};
  arch(dw+3,dt-3,LN);arch(dw+2,dt-2,'#f2e2cc');arch(dw+1,dt-1,'#b98a68');arch(dw,dt,LN);arch(dw-1,dt+1,D[1]);for(let y=dt+6;y<h-1;y++)for(const x of [-5,0,4])P(cx+x,y,1,1,D[0]);for(let y=dt+5;y<h-1;y++){P(cx-dw+1,y,1,1,D[2]);P(cx+dw-2,y,1,1,D[0])}
  for(const y of [h-20,h-9])P(cx-dw+1,y,5,1,'#3e3a54');P(cx+4,h-14,2,3,'#ffd98a');P(cx+4,h-14,1,1,'#fffbe0');
  for(let k=0;k<16;k++){const a=k/16*TAU,X=Math.round(cx-.5+Math.cos(a)*4.6),Y=Math.round(dt+11+Math.sin(a)*4.6);P(X-1,Y-1,3,3,k%2?'#2f6a4e':'#3f8a60')}for(let k=0;k<16;k++){const a=k/16*TAU;P(cx-.5+Math.cos(a)*5,dt+10.6+Math.sin(a)*5,1,1,k%3?'#7cc08a':'#ff6a6a')}nhBow(P,Math.round(cx-.5),dt+16);
  P(cx-14,h-4,28,5,LN);P(cx-13,h-4,26,2,NHS[1]);P(cx-13,h-4,26,1,NHS[0]);P(cx-13,h-2,26,2,'#a9a6c0');
  // 창문
  const win=(X,s)=>{const big=kind===2,Y=EV+(big?18:9),a=big?10:7,b=big?22:16;P(X-a-1,Y-1,a*2+2,b+2,LN);P(X-a,Y,a*2,b,'#fff8ee');P(X-a+1,Y+1,a*2-2,b-2,LN);for(let y=2;y<b-2;y++)P(X-a+2,Y+y,a*2-4,1,y<b*.4?'#ffe9a4':y<b*.7?'#ffd984':'#ffc56a');
    if(big){const R_=s<0?['....ww....','...wwww...','...wBBw...','..bBBBBb..','.bBBwwBBb.','.bBBwwBBb.','.bBBwwBBb.','.wBBwwBBw.','..BBwwBB..','..BBwwBB..','..wwwwww..','....kk....','...kkkk...']:['....kk....','...rrrr...','..RRRRRR..','.RRwRRwRR.','.RwRwwRwR.','.RRwRRwRR.','.RRRRRRRR.','.wRRRRRRw.','..RwRRwR..','..RRRRRR..','..rrrrrr..','....kk....','...kkkk...'];rowsAt(g,X-5,Y+5,R_,{k:'#6a4a3c',w:'#ffffff',b:'#3d6cb0',B:'#6a9ee0',r:'#a82c3a',R:'#e0525e'});P(X-a+2,Y+2,a*2-4,2,C[1]);for(let x=0;x<a*2-4;x+=4)P(X-a+2+x,Y+4,2,1,C[1])}
    else{for(let y=2;y<b-2;y++){const q=y<7?4:y<10?3:2,k=y%4===3?'#b83c48':'#e8646c';P(X-a+2,Y+y,q,1,kind?k:y%4===3?'#4a70ac':'#7ba2d8');P(X+a-2-q,Y+y,q,1,kind?k:y%4===3?'#4a70ac':'#7ba2d8')}P(X-1,Y+1,2,b-2,'#fff8ee');P(X-a+1,Y+7,a*2-2,1,'#fff8ee');
      P(X-3,Y+b-5,2,3,'#fffaf0');P(X-3,Y+b-6,1,1,'#ff9a4a')}
    // 성에 낀 모서리와 창턱의 눈
    for(const z of [-1,1]){const E=z<0?X-a+2:X+a-3;P(E,Y+b-4,1,2,'#eaf6ff');P(E+(z<0?1:-1),Y+b-3,1,1,'#eaf6ff')}
    if(!big)both(z=>{const S=z<0?X-a-6:X+a+1;P(S,Y,5,b,LN);const E=S+(z<0?1:0);P(E,Y+1,4,b-2,C[1]);P(E,Y+1,4,1,C[2]);P(E,Y+1,1,b-2,C[2]);P(E+1,Y+4,2,1,'#f4f8ff');P(E,Y+5,4,1,'#f4f8ff');P(E+1,Y+6,2,1,'#f4f8ff');P(E,Y+b-5,4,1,C[0])});
    const q=a+2;P(X-q-1,Y+b,q*2+2,4,LN);P(X-q,Y+b+1,q*2,2,'#a87350');for(let x=-q-1;x<q+1;x++){const n=2+((x*5+40)%7<4?1:0);P(X+x,Y+b+1-n,1,n+1,x>q*.4?NHS[2]:NHS[1]);P(X+x,Y+b+1-n,1,1,NHS[0])}};
  const wx=kind===2?26:24;win(cx-wx,-1);win(cx+wx,1);
  if(kind===2){ // 줄무늬 차양과 그 위의 눈
    const y=EV+4,n=10,x0=wl-3,S=(w-x0*2)/n;P(x0-1,y-1,w-x0*2+2,9,LN);for(let k=0;k<n;k++){const X=Math.round(x0+k*S),X2=Math.round(x0+(k+1)*S),m=X2-X,q=k%2?['#ffffff','#e2dcea']:['#dc4c58','#ac3040'];P(X,y,m,7,q[0]);P(X,y+7,m,1,LN);P(X+1,y+7,m-2,2,q[0]);P(X+1,y+9,m-2,1,q[1]);P(X+m-1,y,1,7,q[1])}for(let x=x0-2;x<w-x0+2;x++){const d=1+Math.round(1.2+Math.sin(x*.55)*1.2);P(x,y-4,1,4+d,x>w*.7?NHS[2]:NHS[1]);P(x,y-5,1,1,NHS[0]);P(x,y+d,1,1,NHS[3])}}
  // 굴뚝
  if(kind!==2){const X=kind?cx+16:cx-27,Y=-23;P(X-1,Y,13,30,LN);for(let y=0;y<29;y++)for(let x=0;x<11;x++){const r=y/4|0,z=(x+(r%2)*3)%6;P(X+x,Y+1+y,1,1,y%4===3||z===5?'#5c4a5c':z===0||y%4===0?(kind?'#d08a76':'#c2c6dc'):kind?'#b0665a':'#9aa2c0')}P(X-3,Y-3,17,5,LN);P(X-2,Y-2,15,3,kind?'#c47c6a':'#b0b6d0');for(let x=-3;x<14;x++){const n=4+Math.round(Math.sqrt(Math.max(0,1-((x-5)/9)**2))*3);P(X+x,Y-1-n,1,n,x>8?NHS[2]:NHS[1]);P(X+x,Y-1-n,1,1,NHS[0]);P(X+x,Y-1,1,1+(x%4===1?1:0),NHS[3])}c.S=[X+5,Y-9]}
  // 지붕: 처마 널, 흰 물결 장식, 두툼한 눈
  const Wi=Math.round(W);for(let i=-Wi;i<Wi;i++){const y=yr(i),X=cx+i,e=i<-Wi+1||i>Wi-2;P(X,y-1,1,8,LN);if(e)continue;P(X,y,1,5,C[1]);P(X,y+4,1,1,C[0]);P(X,y+5,1,1,LN);if(((i+300)%6+6)%6<4)P(X,y+5,1,((i+300)%6===1||(i+300)%6===2)?3:2,'#fff6ea')}
  for(let i=-Wi-2;i<Wi+2;i++){const y=yr(i),X=cx+i,ed=Math.abs(i+.5),en=Math.max(0,1-Math.max(0,ed-Wi+4)/6),k=Math.round((9+Math.sin(i*.42)*1.1+Math.sin(i*.17+1)*1.3)*Math.sqrt(en)),dr=Math.round(1.6+Math.sin(i*.6+kind)*1.5+Math.sin(i*.27)*1);if(k<1)continue;const top=y-k;P(X,top-1,1,k+dr+2,NHS[4]);const sh=i>0;P(X,top,1,k+dr,sh?NHS[2]:NHS[1]);P(X,top,1,2,sh?NHS[1]:NHS[0]);if(!sh)P(X,top,1,Math.round(k*.6),NHS[0]);P(X,y+dr-1,1,1,NHS[3])}
  for(const [i,n] of [[-Wi+3,6],[-Wi+9,4],[-Wi+17,5],[-15,3],[14,4],[Wi-19,3],[Wi-11,5],[Wi-4,7]])nhIce(P,cx+i,yr(i)+(Math.abs(i)>Wi-6?5:7),n);
  // 지붕 꼭대기 장식
  const tp=yr(0)-10;for(let j=0;j<4;j++)P(cx-j-1,tp-3+j,j*2+2,1,NHS[0]);
  // 박공: 둥근 다락창, 눈꽃 장식, 간판
  const EL=(x,y,r,q)=>{for(let j=-r;j<=r;j++){const n=Math.round(Math.sqrt((r+.35)**2-j*j));P(x-n,y+j,n*2,1,q)}};
  if(kind===0){EL(cx,9,7,LN);EL(cx,9,6,'#fff8ee');EL(cx,9,4,'#ffe08e');P(cx-4,6,8,2,'#fff0b8');P(cx-1,4,2,10,'#fff8ee');P(cx-5,8,10,2,'#fff8ee');for(let x=-7;x<7;x++)P(cx+x,15-(Math.abs(x)<5?1:0),1,2,NHS[Math.abs(x)<5?0:1])}
  if(kind===1){EL(cx,8,7,LN);EL(cx,8,6,'#dca06a');EL(cx,8,5,'#f2cf9c');const q='#5a8fd0';P(cx-1,3,2,10,q);P(cx-5,7,10,2,q);for(const [a,b] of [[-4,4],[-3,5],[3,4],[2,5],[-4,11],[-3,10],[3,11],[2,10]])P(cx+a,b,1,1,q);P(cx-1,7,2,2,'#ffffff')}
  if(kind===2){const y=2;P(cx-14,y-1,28,19,LN);P(cx-13,y,26,17,'#e0b088');P(cx-13,y,26,1,'#ffe2c0');P(cx-13,y+16,26,1,'#a06c50');P(cx-11,y+2,22,13,'#fff8ee');rowsAt(g,cx-8,y+3,['.......ooo......','.........oo.....','........oo......','.......oo.......','.....oooooo.....','...ooo....ooo...','.ooo........ooo.','oooooooooooooooo'],{o:C[1]});for(const s of [-1,1]){P(cx+(s<0?-10:7),y+12,3,2,'#e0525e');P(cx+(s<0?-9:8),y+11,1,1,'#4f9468')}for(let x=-15;x<15;x++){const n=2+((x*3+60)%5<3?1:0);P(cx+x,y-n,1,n+1,x>5?NHS[2]:NHS[0])}}
  // 꼬마전구 줄
  c.L=[];for(let i=-Wi+8,k=0;i<Wi-6;i+=8,k++){const y=yr(i)+9;if(Math.abs(i)<(kind===2?17:5))continue;P(cx+i,y-1,2,1,LN);c.L.push([Math.round(cx+i),y,k])}
  // 발치: 눈 둔덕과 꼬마 전나무
  both(s=>{const X=s<0?1:w-2;for(let j=0;j<3;j++){const n=[4,6,8][j],y=h-20+j*6;for(let q=0;q<7;q++){const k=Math.round(1+q*(n-1)/6);P(X-k-1,y+q-1,k*2+2,1,LN)}for(let q=0;q<6;q++){const k=Math.round(1+q*(n-1)/6);P(X-k,y+q,k*2,1,q<2?NHS[0]:q<3?'#7cb886':s*0+q%2?'#3f7f5a':'#4f9468')}}P(X-1,h-3,2,3,'#6a4232');nhDrift(P,X,h,10,4);nhDrift(P,s<0?X+11:X-11,h,6,3)});
  c.M=M;return NHH[key]=c}
const nhBulb=(g,L,t)=>{for(const [x,y,k] of L){const a=Math.floor(t/520+k*1.7)%3,q=NHB[k%4];px(g,x,y,2,3,mix(q,'#33304e',a?.0:.35));px(g,x,y,1,1,a?'#ffffff':q);if(a===1){g.globalAlpha=.28;px(g,x-1,y-1,4,5,q);g.globalAlpha=1}}};
{const base=DRAW.house;DRAW.house=(g,o,t)=>{if(o.k!==0)return base(g,o,t);const c=nhHouse(o);g.drawImage(c,-c.M,-c.M);nhBulb(g,c.L,t);
  if(c.S)for(let i=0;i<3;i++){const s=(t/3000+i/3+o.x*.013)%1,r=2+Math.round(s*3);g.globalAlpha=.6*(1-s);ovl(g,Math.round(c.S[0]+Math.sin(s*5+i)*2+s*4),Math.round(c.S[1]-s*17),r,r,'#ffffff');g.globalAlpha=1}}}

/* ---------- 씨앗 가게 ---------- 자작나무 기둥, 눈 덮인 지붕, 빨간 줄무늬 차양, 전나무 가랜드 */
let nhSt=null;function nhStall(V){if(nhSt)return nhSt;const c=mkc(92,108),g=c.getContext('2d'),LN=NHL,P=(x,y,a,b,q)=>px(g,x,y,a,b,q);g.translate(16,44);
  for(const x of [1,53]){P(x-1,-14,8,50,LN);P(x,-14,6,50,'#f0ece8');P(x,-14,2,50,'#ffffff');P(x+5,-14,1,50,'#b8b4c4');for(const [y,a,n] of [[-4,1,3],[3,3,3],[9,0,2],[15,2,3],[22,1,2]])P(x+a,y,n,1,'#5a5468')}
  // 지붕: 붉은 널 위에 쌓인 눈
  for(let i=-39;i<39;i++){const u=Math.abs(i+.5)/39,y=Math.round(-37+u*u*13+u*4),X=30+i;P(X,y,1,-15-y,LN);if(u<.975){P(X,y+1,1,-17-y,'#b83c48');if((i+80)%6===0)P(X,y+1,1,-17-y,'#8a2834');P(X,-18,1,1,'#7e2632')}}
  for(let i=-41;i<41;i++){const u=Math.min(1,Math.abs(i+.5)/39),en=Math.sqrt(Math.max(0,1-Math.max(0,Math.abs(i+.5)-34)/7.5)),y=Math.round(-37+u*u*13+u*4),k=Math.round((6+Math.sin(i*.3)*1.2)*en),dr=Math.round(4.2+Math.sin(i*.5)*1.7+Math.sin(i*.23+2)*1.2);if(k<1)continue;P(30+i,y-k-1,1,k+dr+2,NHS[4]);P(30+i,y-k,1,k+dr,i>16?NHS[2]:NHS[1]);P(30+i,y-k,1,i>16?2:Math.max(2,k-1),i>16?NHS[1]:NHS[0]);P(30+i,y+dr-1,1,1,NHS[3])}
  // 차양
  for(let i=0;i<8;i++){const X=-9+Math.round(i*9.75),n=Math.round((i+1)*9.75)-Math.round(i*9.75),q=i%2?['#ffffff','#ffffff','#dcd8ea']:['#e0525e','#ff8a8e','#a82c3a'];P(X-1,-16,n+2,13,LN);P(X,-16,n,11,q[0]);P(X,-16,1,11,q[1]);P(X+n-1,-16,1,11,q[2]);P(X,-16,n,1,q[2])}for(let i=0;i<8;i++){const X=-9+Math.round(i*9.75),n=Math.round((i+1)*9.75)-Math.round(i*9.75),q=i%2?['#ffffff','#dcd8ea']:['#e0525e','#a82c3a'];P(X,-5,n,2,q[0]);P(X,-3,1,1,LN);P(X+n-1,-3,1,1,LN);P(X+1,-3,n-2,2,q[0]);P(X+1,-1,n-2,1,q[1]);P(X+2,0,n-4,1,LN)}
  for(const [x,n] of [[-9,6],[-3,4],[61,4],[67,6]])nhIce(P,x,-1,n);
  // 간판: 눈꽃
  P(19,-34,22,17,LN);P(20,-33,20,15,'#e0b088');P(20,-33,20,1,'#ffe2c0');P(20,-19,20,1,'#a06c50');P(22,-31,16,11,'#4a70ac');for(const [a,b,m,n] of [[29,-31,2,11],[25,-27,10,3],[26,-30,1,1],[27,-29,1,1],[33,-30,1,1],[32,-29,1,1],[26,-22,1,1],[27,-23,1,1],[33,-22,1,1],[32,-23,1,1]])P(a,b,m,n===3?1:n,'#ffffff');P(25,-26,10,1,'#ffffff');P(29,-27,2,3,'#c4e0ff');for(let x=18;x<42;x++)P(x,-36+(x%5===0?1:0),1,3,x>34?NHS[2]:NHS[0]);
  // 진열대: 통나무
  P(-4,28,68,30,LN);P(-3,29,66,28,'#b57849');for(let r=0;r<4;r++){const y=33+r*6;P(-3,y,66,1,'#dca06a');P(-3,y+4,66,1,'#93583a');P(-3,y+5,66,1,'#5e3626')}P(-5,27,70,6,LN);P(-4,28,68,4,'#d8a06c');P(-4,28,68,1,'#ffdcae');P(-4,31,68,1,'#93583a');
  for(const s of [0,1])for(const y of [38,45,52]){const X=s?59:-4;P(X,y-3,6,6,LN);P(X+1,y-2,4,4,'#e8b884');P(X+2,y-1,2,2,'#b87a4c')}
  for(const [i,s] of V.seeds.concat(V.snack).slice(0,3).entries()){const X=4+i*18;P(X-1,36,18,19,LN);P(X,37,16,17,'#8a5a42');P(X,37,16,1,'#5e3626');P(X+1,38,14,10,'#4a3040');P(X,48,16,6,'#d09a68');P(X,48,16,1,'#f4c894');P(X,51,16,1,'#a06c46');P(X+3,49,1,5,'#a06c46');P(X+12,49,1,5,'#a06c46');icon(g,s,X+4,39);P(X+1,47,3,1,NHS[0]);P(X+12,47,3,1,NHS[0])}
  // 진열대 앞 전나무 가랜드
  for(let x=-3;x<=63;x+=2){const u=((x+3)%22)/22,y=33+Math.round(Math.sin(u*Math.PI)*3);P(x,y,2,2,(x>>1)%2?'#3f8a60':'#2f6a4e');P(x,y-1,1,1,'#7cc08a');if(x%6===3)P(x,y+1,1,1,'#ff6a6a')}for(const x of [-2,19,41,62])nhBow(P,x,34);
  // 기둥의 등불과 발치의 눈
  for(const x of [-8,63]){P(x,-1+4,5,2,LN);P(x-1,5,7,9,LN);P(x,6,5,7,'#ffd984');P(x+1,7,3,4,'#fff6cc');P(x+2,2,1,2,LN);P(x-1,4,7,1,NHS[0])}
  for(const [x,r,k] of [[-5,9,5],[6,6,3],[65,9,5],[54,6,3],[30,9,2]])nhDrift(P,x,58,r,k);
  c.L=[];for(let i=1;i<8;i++){const x=-6+i*9;c.L.push([x,1+(i%2),i])}return nhSt=c}
{const base=DRAW.stall;DRAW.stall=(g,o,t)=>{if(o.k!==0)return base(g,o,t);const c=nhStall(VIL[0]);g.drawImage(c,-16,-44);g.save();g.beginPath();g.rect(7,1,46,26);g.clip();drawChar(g,sprite(VLOOK[0][2]),30,40,1,t,{noShadow:1});g.restore();nhBulb(g,c.L,t)}}
