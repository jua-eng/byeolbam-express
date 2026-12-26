/* ===== 반려동물 그림 =====
   도형을 겹쳐 한 칸짜리 도트로 찍는다. 묶음(zg)마다 바깥에 제 색을 어둡게 한 테두리를 둘러서, 머리와 몸이 겹쳐도 또렷하고
   같은 묶음 안의 다리와 몸은 이음새 없이 이어진다. 빛은 위에서 온다. 모두 오른쪽을 본다 */
const ZW=124,ZH=96,ZX=56,ZY=90; // 그림판 크기와 발이 닿는 자리
const zHex=[...Array(256)].map((_,i)=>i.toString(16).padStart(2,'0')),zRamp={};
const zR=c=>zRamp[c]||=[mix(c,'#ffffff',.3),c,mix(c,'#4a2a58',.22),mix(c,'#1c1228',.62)];
function zPad(){const A=Array(ZW*ZH).fill(null);let L=null;
  const put=(x,y,r,on)=>{if(x<0||y<0||x>=ZW||y>=ZH)return;const i=y*ZW+x;if(on&&!L[i])return;L[i]=r};
  const z={A,
    g(fn,o={}){L=Array(ZW*ZH).fill(null);fn(z);const E=[];if(!o.bare)for(let y=0;y<ZH;y++)for(let x=0;x<ZW;x++){const i=y*ZW+x;if(L[i])continue;const n=x&&L[i-1]||x<ZW-1&&L[i+1]||y&&L[i-ZW]||y<ZH-1&&L[i+ZW];if(n)E.push([i,n])}
      for(const [i,n] of E)A[i]=[0,0,0,0].fill(o.line||n[3]);for(let i=0;i<L.length;i++)if(L[i])A[i]=L[i];L=null},
    // 타원. o.on이면 이미 칠한 곳 위에만, o.flat이면 명암 없이
    e(cx,cy,rx,ry,c,o={}){const R=zR(c),C=Math.cos(o.rot||0),S=Math.sin(o.rot||0),m=Math.max(rx,ry)+1;for(let y=Math.floor(cy-m);y<=cy+m;y++)for(let x=Math.floor(cx-m);x<=cx+m;x++){const a=x+.5-cx,b=y+.5-cy,u=(a*C+b*S)/rx,v=(-a*S+b*C)/ry;if(u*u+v*v>1)continue;const l=-(b/Math.max(ry,Math.abs(S)*rx))*.86-(a/Math.max(rx,1))*.24,t=o.flat?1:l>.58?0:l<-.52?2:1;put(x,y,[R[t],0,0,R[3]],o.on)}return z},
    // 양 끝 굵기가 다른 막대
    c(x1,y1,r1,x2,y2,r2,c,o={}){const R=zR(c),dx=x2-x1,dy=y2-y1,q=dx*dx+dy*dy||1,m=Math.max(r1,r2)+1;for(let y=Math.floor(Math.min(y1,y2)-m);y<=Math.max(y1,y2)+m;y++)for(let x=Math.floor(Math.min(x1,x2)-m);x<=Math.max(x1,x2)+m;x++){const a=x+.5-x1,b=y+.5-y1,k=clamp((a*dx+b*dy)/q,0,1),r=r1+(r2-r1)*k,ex=a-dx*k,ey=b-dy*k;if(ex*ex+ey*ey>r*r)continue;const l=(-ey*.7-ex*.5)/r,t=o.flat?1:l>.6?0:l<-.45?2:1;put(x,y,[R[t],0,0,R[3]],o.on)}return z},
    // 다각형
    p(P,c,o={}){const R=zR(c),X=P.map(q=>q[0]),Y=P.map(q=>q[1]);for(let y=Math.floor(Math.min(...Y));y<=Math.max(...Y);y++)for(let x=Math.floor(Math.min(...X));x<=Math.max(...X);x++){let k=0;for(let i=0,j=P.length-1;i<P.length;j=i++){const [a,b]=P[i],[d,e]=P[j];if(b>y+.5!==e>y+.5&&x+.5<(d-a)*(y+.5-b)/(e-b)+a)k=!k}if(k)put(x,y,[R[o.t??1],0,0,R[3]],o.on)}return z},
    // 점. 묶음 밖에서도 쓴다
    d(x,y,w,h,c,on){x=Math.round(x);y=Math.round(y);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const q=[c,0,0,zR(c)[3]];if(L)put(x+i,y+j,q,on);else if(x+i>=0&&y+j>=0&&x+i<ZW&&y+j<ZH&&(!on||A[(y+j)*ZW+x+i]))A[(y+j)*ZW+x+i]=q}return z}};return z}
/* ---------- 산타모자와 솜털 목도리 ---------- zGear: 1 모자, 2 목도리. 머리 그림이 남긴 자리(zHd, zE1)에 맞춰 씌운다 */
let zGear=0,zHd=null,zE1=null;const ZRED='#dc3a44',ZWH='#ffffff';
/* 모자: 흰 털단의 가운데 (x, y)와 너비 w. 고깔은 뒤쪽으로 접혀 늘어진다 */
function zSanta(z,x,y,w){const r=Math.max(w<9?1.25:1.5,w*.13),h=w*.92,p=Math.max(1.7,w*.16);
  z.g(()=>{z.p([[x-w*.42,y+r*.4],[x-w*.38,y-h*.3],[x-w*.2,y-h*.62],[x+w*.12,y-h*.6],[x+w*.36,y-h*.28],[x+w*.42,y+r*.4]],ZRED);z.c(x,y-h*.3,w*.34,x-w*.04,y-h*.46,w*.27,ZRED,{on:1});z.c(x-w*.03,y-h*.5,w*.24,x-w*.3,y-h*.74,w*.16,ZRED);z.c(x-w*.3,y-h*.72,w*.17,x-w*.6,y-h*.46,w*.1,ZRED)});
  z.g(()=>z.c(x-w*.42,y,r,x+w*.44,y,r,ZWH),{line:'#a9a4c0'});z.g(()=>z.e(x-w*.64,y-h*.34,p,p,ZWH),{line:'#a9a4c0'})}
/* 목도리: 목 가운데 (x, y), 너비 w, 굵기 t. 두 가닥 끝에 솜털 방울 */
function zMuff(z,x,y,w,t,s){t=Math.max(1,t);const p=Math.max(1.6,t*.95),L=Math.min(Math.max(4.2,s*.76,t*1.9+p*.7),(ZY-1.6-p-y)/1.14);
  z.g(()=>{z.c(x-w*.1,y+t*.6,t*.72,x-w*.24,y+L*.86,t*.8,ZRED);z.c(x-w*.02,y+t*.6,t*.72,x+w*.06,y+L,t*.8,ZRED)});
  for(const [a,b] of [[-w*.26,L*.98],[w*.07,L*1.14]])z.g(()=>z.e(x+a,y+b,p,p,ZWH),{line:'#a9a4c0'});
  // 목에 감은 부분을 마지막에 그려서 늘어진 가닥이 그 밑에서 나온다
  z.g(()=>{z.c(x-w*.46,y-t*.5,t,x,y+t*.5,t*1.1,ZRED);z.c(x,y+t*.5,t*1.1,x+w*.4,y-t*.3,t,ZRED)})}
/* 네 발 머리가 아닌 동물: 첫 번째 눈에서 [모자 x, y, 너비], [목도리 x, y, 너비, 굵기] */
const ZGR={rabbit:[[4,-4,7.4],[1,7,10,1.1]],mouse:[[1,-3,6]],guinea:[[3,-4,8.6]],squirrel:[[2,-4,7.6],[2,5,8,1.05]],
  iguana:[[-1,-3.4,8]],pigeon:[[-1,-3,5.8],[-2,5,7,1.05]],chicken:[[-1,-4,8],[-1,5.4,8,1.1]],parrot:[[0,-4,8]]};
/* 모자가 귀나 뿔 사이에 놓이는 자리: [앞뒤, 위아래, 너비](머리 크기에 곱한다) */
const ZQH={skunk:[.08,-.84,.96],pig:[.12,-.8,.94],wolf:[.1,-.86,.9],kangaroo:[.06,-.82,.94],golden:[.04,-.76,1.08],bbear:[.04,-.8,1],pbear:[.04,-.8,1]};
/* 작은 동물의 목도리: 머리 뒤에서 턱 밑까지 목을 따라 도는 띠 P와 그 끝에 매달린 솜뭉치 q */
function zNeck(z,P,r,q){const [a,b]=P[P.length>4?2:1];z.g(()=>z.c(a,b,r*.8,q[0],q[1],r*.8,ZRED));z.g(()=>z.e(q[0],q[1],1.6,1.6,ZWH),{line:'#a9a4c0'});z.g(()=>{for(let i=1;i<P.length;i++)z.c(...P[i-1],r,...P[i],r,ZRED)})}
/* 앵무새는 몸이 빨개서 빨강과 하양이 번갈아 나오는 목도리를 두른다. (x, y) 왼쪽 끝, 너비 w, 기울기 k, 가운데에서 가슴으로 한 가닥이 늘어진다 */
function zScarf(z,x,y,w,k){const c=n=>(n%4+4)%4<2?ZRED:ZWH,D='#6a1426',Y=i=>Math.round(y+i*k+2.4*Math.sin(Math.PI*(i+.5)/w));x=Math.round(x);
  const m=Math.round(w*.52),q=Y(m)+3;for(let j=0;j<5;j++){z.d(x+m-1,q+j,5,1,D);for(let i=0;i<3;i++)z.d(x+m+i,q+j,1,1,j>3?ZWH:c(i-j))}z.d(x+m,q+5,3,1,D);
  for(let i=0;i<w;i++){z.d(x+i,Y(i)-1,1,5,D)}z.d(x-1,Y(0),1,3,D);z.d(x+w,Y(w-1),1,3,D);for(let i=0;i<w;i++)for(let j=0;j<3;j++)z.d(x+i,Y(i)+j,1,1,c(i+j))}
/* 햄스터는 얼굴이 곧 몸이라 한 칸씩 찍은 아주 작은 것을 쓴다 */
function zTiny(z,x,y){if(zGear&2)['oRrrrrrrrrro','oorrdrrdrroo','.oooorwwoo..','.....owwo...'].forEach((q,j)=>[...q].forEach((c,i)=>{if(c!=='.')z.d(x-4+i,y+3+j,1,1,{o:'#7a1a28',r:ZRED,R:'#f0666c',d:'#b02238',w:ZWH}[c])}))
  if(zGear&1){z.d(x,y-4,6,1,'#a9a4c0');z.d(x,y-5,6,1,ZWH);z.d(x+1,y-6,4,1,ZRED);z.d(x+1,y-7,3,1,ZRED);z.d(x,y-8,3,1,ZRED);z.d(x-1,y-7,1,1,ZRED);z.d(x-2,y-7,1,2,ZWH);z.d(x-1,y-6,1,1,ZWH)}}
function zWear(z,k){const q=ZGR[k],[x,y]=zE1||[ZX,ZY-10];if(k==='hamster')return zTiny(z,x,y);if(q){if(zGear&2&&q[1])zMuff(z,x+q[1][0],y+q[1][1],q[1][2],q[1][3],q[1][2]*.62);if(zGear&1)zSanta(z,x+q[0][0],y+q[0][1],q[0][2])}
  else if(zGear&1&&zHd){const [X,Y,rx,ry]=zHd,[a,b,w]=ZQH[k]||[.1,-.84,.98];zSanta(z,X+rx*a,Y+ry*b,rx*w)}}
/* 눈: 0 뜬 눈, 1 감은 눈, 2 웃는 눈. n은 크기 */
function zEye(z,x,y,n,m,c='#2a2030'){x=Math.round(x);y=Math.round(y);zE1||=[x,y];if(m===1){z.d(x,y+n-1,n+1,1,c);return}if(m===2){z.d(x-1,y+n-1,1,1,c);z.d(x,y+n-2,n,1,c);z.d(x+n,y+n-1,1,1,c);return}
  if(n<=1){z.d(x,y,1,2,c);return}z.d(x,y,n,n+1,c);if(n>2){z.d(x,y,1,2,'#ffffff');z.d(x+n-1,y+n,1,1,mix(c,'#ffffff',.45))}else z.d(x,y,1,1,'#ffffff')}
const zBl='#ff9db0';

/* ---------- 네 발 동물 ---------- S: 치수와 색, ph: 0~3 걸음, sit이면 앉은 모습 */
/* 걸음은 0.5칸씩 여덟 장이다. 발은 땅에 닿은 채 뒤로 밀리고, 들린 채 앞으로 나온다. amb면 곰처럼 네 발을 하나씩 옮긴다 */
function zQuad(z,S,pose,ph,eye){const f=ph|0,G=ZY,{bl,br,lg,lr,c}=S,b=S.b||c,lc=S.lc||c,far=mix(lc,'#2a1838',.24),walk=pose==='walk',run=walk?S.st||lg*.42:0,bob=walk?[0,1,0,1][f]:0,br_=pose==='stand'&&f%2?.4:0,
    leg=(x,q,col,y0,foot)=>{const v=(ph/4+q)*TAU,a=walk?Math.cos(v):0,up=walk?Math.max(0,-Math.sin(v))*lg*(S.amb?.34:.24):0,X=x+a*run,Y=G-lr*.62-up;z.c(x,y0,lr*1.22,X-.2,Y-lr*.5,lr*.92,col);z.e(X+lr*.35,Y,lr*1.3,lr*.8,foot||col)};
  let hx,hy;const pawF=S.paw&&mix(S.paw,'#2a1838',.2);
  if(pose==='sit'){const hr=br*1.06,X=ZX-bl*.5,cx=ZX+bl*.34,cy=G-lg-br*1.35;hx=cx+S.hr[0]*.2+(S.sx||0);hy=cy-br*.55-S.hr[1]*.55+(f%2?.5:0)+(S.sy||0);S.tail?.(z,X-hr*.55,G-lr-1,f,'sit');
    z.g(()=>{z.c(cx-lr*.2,cy+br*.3,lr*1.1,cx+lr*1.1,G-lr*.75,lr*.8,far);z.e(cx+lr*1.5,G-lr*.62,lr*1.2,lr*.8,pawF||far)});
    z.g(()=>{z.c(X,G-hr*(.98+(S.sd||0)),hr,cx,cy,br*.86,c);z.e(X,G-hr*(.95+(S.sd||0)),hr*1.08,hr*.98,c);S.mark?.(z,{X,cx,cy,hr,G},'sit');z.e(cx+br*.42,cy+br*.5,br*.5,br*.95,b,{on:1,rot:.2});if(S.neck)z.c(cx,cy-br*.3,S.neck*1.15,hx-S.neck*.3,hy+S.hr[1]*.4,S.neck,c);z.c(cx-lr*.5,cy+br*.2,lr*1.15,cx-lr*.3,G-lr,lr*.95,lc);z.e(cx,G-lr*.62,lr*1.3,lr*.8,S.paw||c);z.e(X+hr*.75,G-lr*.62,lr*1.7,lr*.8,S.paw||c)})}
  else{const by=G-lg-br*.86+bob+br_;hx=ZX+bl*.92+S.hr[0]*.18+(S.hx||0);hy=by-br*.5-S.hr[1]*.5+(S.hy||0)+(walk?[0,.6,0,.6][f]:0);S.tail?.(z,ZX-bl*.92,by-br*.35,f,pose);
    z.g(()=>{leg(ZX+bl*.62,S.amb?.25:.5,far,by+br*.2,pawF);leg(ZX-bl*.52,S.amb?.5:0,far,by+br*.2,pawF)});
    z.g(()=>{z.e(ZX,by,bl,br,c);z.e(ZX-bl*.5,by-br*.05,bl*.52,br*1.02,c);z.e(ZX+bl*.52,by-br*.12,bl*.5,br*1.04,c);leg(ZX+bl*.5,S.amb?.75:0,lc,by+br*.15,S.paw);leg(ZX-bl*.66,S.amb?0:.5,lc,by+br*.15,S.paw);z.e(ZX+bl*.05,by+br*.92,bl*.6,br*.36,b,{on:1});S.mark?.(z,{by},pose);if(S.chest)z.e(ZX+bl*.86,by+br*.15,br*.52,br*.72,b,{on:1});if(S.neck)z.c(ZX+bl*.66,by-br*.25,S.neck*1.25,hx-S.neck*.4,hy+S.hr[1]*.4,S.neck,c)})}
  (S.head||zHead)(z,S,hx,hy,eye,f)}
function zHead(z,S,x,y,eye,f=0){const [rx,ry]=S.hr,c=S.c,b=S.b||c;x=Math.round(x);y=Math.round(y);zHd=[x,y,rx,ry];if(zGear&2)zMuff(z,x-rx*.12,y+ry*.86,rx*1.5,ry*.27,rx);S.earB?.(z,x,y,f);
  z.g(()=>{S.ear?.(z,x,y,f);z.e(x,y,rx,ry,c);if(S.cheek)z.e(x+rx*.08,y+ry*.5,rx*.86,ry*.52,c);S.face?.(z,x,y);if(S.mz)z.e(x+rx*.34,y+ry*.46,S.mz[0],S.mz[1],S.mc||b)});
  S.earF?.(z,x,y,f);const n=S.ey||2,ex=S.ex||[-rx*.3,rx*.62],Y=y-n*.5+(S.eyy||0),X=x+rx*.34;
  zEye(z,x+ex[0],Y,n,eye,S.ec);zEye(z,x+ex[1],Y,n,eye,S.ec);const N=S.nw||2,ny=Math.round(y+ry*.3+(S.ny||0));z.d(X-N/2,ny,N,Math.max(1,N>>1),S.nc||'#3a2a34');
  if(N>2)z.d(X-N/2+1,ny,1,1,'#8a7a88');if(S.mz){const my=ny+Math.max(1,N>>1);z.d(X-1.5,my,1,1,'#5a4048');z.d(X-.5,my+1,1,1,'#5a4048');z.d(X+.5,my,1,1,'#5a4048');if(S.tong&&(eye===2||f%2===0))z.d(X-.5,my+1,2,2,'#ff8a9c');z.d(X-.5,my+1,1,1,'#e06a80')}
  if(S.bl!==0){z.d(x+ex[0]-2,Y+n+1,2,1,zBl,1);z.d(x+ex[1]+n-(rx<8?1:0),Y+n+1,2,1,zBl,1)}S.top?.(z,x,y,f,eye)}
/* 뾰족한 귀 한 쌍 */
const zEars=(w,h,at,c,inn,dx=0)=>(z,x,y)=>{for(const s of at){z.p([[x+s-w/2,y+1],[x+s+(s<0?-1:1)*dx,y-h],[x+s+w/2,y+1]],c);z.p([[x+s-w/2+1.5,y],[x+s+(s<0?-1:1)*dx,y-h+2.4],[x+s+w/2-1.5,y]],inn)}};
const zFlop=(at,rx,ry,c,rot=.25,dy=0)=>(z,x,y,f)=>{for(const [i,s] of at.entries())z.g(()=>z.e(x+s,y+dy,rx,ry,c,{rot:(i?-1:1)*rot}))};
const zWag=f=>[0,1,0,-1][f%4];

const SKK='#393548',SKL='#5d5873',SKW='#fffaf4';
/* 시바견 머리: 한 칸씩 찍은 좌우 대칭. 왼쪽 절반과 가운데 줄만 적고 나머지는 뒤집는다 */
const SBO='#e69a45',SBC={l:'#6e3f24',o:SBO,h:'#f7be72',d:'#c4732c',w:'#fff6e6',s:'#ecd3b4',p:'#f4b7a2',q:'#d98a78',k:'#2e2228',b:'#ffb0a8',t:'#ff8a96'},
SBH=['...ll.......','..lhol......','..lhpol.....','..lhppol.lll','..lhppoolhhh','..lopqohhhhh','..lopohhhhhh','..loohhhoooo','..loowwooooo','.looowwooooo','.loooooooooo','.loooooooooo','.looooooooow','.looooooooww','.lwwooooowww','lowwwwwwwwkk','lwwbbwwwwwkk','lwwwwwwwwwwk','.lwwwwwwkwwk','.lswwwwwwkkt','..lssswwwwwt','...lllssssss','......llllll'];
function zShiba(z,S,x,y,eye,f){x=Math.round(x);y=Math.round(y);const [rx,ry]=S.hr;zHd=[x,y,rx,ry];if(zGear&2)zMuff(z,x-1,y+ry*.9,rx*1.5,ry*.27,rx);
  SBH.forEach((r,j)=>{for(let i=0;i<23;i++){const c=r[i>11?22-i:i];if(c&&c!=='.')z.d(x-11+i,y-13+j,1,1,SBC[c])}});
  // 눈
  for(const X of [x-6,x+4]){if(eye===1)z.d(X,y+1,3,1,SBC.k);else if(eye===2){z.d(X-1,y+1,1,1,SBC.k);z.d(X,y,3,1,SBC.k);z.d(X+3,y+1,1,1,SBC.k)}else{z.d(X,y-2,3,4,SBC.k);z.d(X+1,y-1,1,1,'#ffffff');z.d(X+2,y+1,1,1,'#8a6460')}}}
const ZS={
shiba:{bl:11.4,br:6.8,lg:7,lr:2.2,hr:[10.4,9],c:SBO,b:'#fff6e6',paw:'#fff6e6',chest:1,hx:.4,hy:.6,sy:.8,sd:.07,
  // 엉덩이와 어깨의 털결, 배의 흰 털 끝
  mark(z,o,p){if(p==='sit'){const {X,hr,G}=o;z.e(X-hr*.2,G-hr*1.5,hr*.5,hr*.24,'#f7be72',{on:1,flat:1,rot:-.5});for(const [a,b,w] of [[.62,-1.36,1],[.8,-1.12,1],[.9,-.84,1],[.86,-.58,1]])z.d(X+hr*a,G+hr*b,w,2,'#c4732c',1);return}
    const y=Math.round(o.by),x=ZX;z.d(x-9,y-6,8,1,'#f7be72',1);z.d(x-12,y-5,5,1,'#f7be72',1);z.d(x-5,y-1,1,3,'#c4732c',1);z.d(x-6,y+2,1,2,'#c4732c',1);z.d(x-1,y-3,2,1,'#f7be72',1);z.d(x+1,y-2,1,1,'#f7be72',1);
    for(const a of [-4,-1,2])z.d(x+a,y+4,2,1,'#fff6e6',1)},
  head:zShiba,
  // 등 위로 돌돌 말린 꼬리. 말린 안쪽은 희다
  tail(z,x,y,f,p){const w=Math.round(zWag(f)*.8),X=Math.round(x)+(p==='sit'?-4:0)+w,Y=Math.round(y)-(p==='sit'?9:7);z.g(()=>{z.c(x+2,y+(p==='sit'?-3:1),2.8,X-1,Y+3,2.8,SBO);['...ooooo..','..ohhhhoo.','.ohhooooo.','ohhoowwwoo','ohoowwwwwo','ohoowwdowo','oooowwddoo','.oooowwoo.','..ddooood.'].forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')z.d(X-5+i,Y-5+j,1,1,SBC[c])}))},{line:SBC.l})}},
golden:{bl:15.4,br:7.6,lg:9.6,lr:2.4,hr:[8.4,7.4],c:'#eab25c',b:'#fbe3b2',paw:'#f8dca4',st:5,hx:.6,hy:0,
  /* 넓은 이마와 뭉툭하고 긴 주둥이, 옆으로 늘어진 귀, 가슴의 풍성한 털 */
  head(z,S,x,y,eye,f){const K='#eab25c',L='#f8d48c',W='#fff0cc',D='#c98a3c',E='#b87a32',F={flat:1};x=Math.round(x);y=Math.round(y);zHd=[x,y,8.4,7.2];
    // 가슴 털
    z.g(()=>z.p([[x-7,y+1],[x-9.4,y+6],[x-7,y+6.6],[x-7.4,y+11.4],[x-4,y+10.4],[x-2,y+15],[x+1,y+11.4],[x+3.6,y+13.4],[x+4.6,y+8],[x+5,y+4]],L));for(const [a,b,h] of [[-6,7,3],[-3,9,3],[0,8,3],[3,9,2]])z.d(x+a,y+b,1,h,'#dfa552');for(const [a,b] of [[-4,7],[-1,10],[2,7]])z.d(x+a,y+b,1,2,W);
    if(zGear&2)zMuff(z,x-1.4,y+7.4,13,2,8);
    // 먼 쪽 귀
    z.g(()=>{z.c(x+6,y-4.6,2.2,x+8.6,y+1.4,2.2,E)});
    z.g(()=>{z.e(x,y-.4,8.2,7,K);z.e(x-3,y+3.4,5.4,3.8,K);z.e(x-1,y-5,5,1.7,L,{on:1,flat:1});
      // 주둥이
      z.c(x+3.4,y+2.6,4.4,x+9.4,y+3.6,3.3,W);z.c(x+3.6,y-3,1.2,x+7.4,y+.4,1.2,L,{on:1,flat:1});z.e(x-3.6,y+4.4,3,2,L,{on:1,flat:1});z.d(x+4,y+6,6,1,'#e6c894',1)});
    // 가까운 귀: 눈 뒤에서 뺨까지
    z.g(()=>{z.c(x-6,y-4.6,2.4,x-8.4,y+1,3,D);z.c(x-8.4,y+1,3,x-7.8,y+4,2.2,D);z.c(x-6.6,y-4.4,1,x-9,y,1,'#dda04e',{on:1,flat:1})});z.d(x-8,y+3,1,2,E);z.d(x-6,y+1,1,3,E);
    zEye(z,x-2,y-2,2,eye,'#2c1a14');zEye(z,x+5,y-2,2,eye,'#2c1a14');z.d(x-2,y-4,2,1,W);z.d(x+5,y-4,2,1,W);
    z.d(x+9,y+1,4,2,'#2a2028');z.d(x+10,y+3,2,1,'#2a2028');z.d(x+10,y+1,1,1,'#8a7a88');z.d(x+10,y+4,1,1,'#7a5648');z.d(x+7,y+5,4,1,'#7a5648');z.d(x+6,y+4,1,1,'#7a5648');z.d(x+7,y+3,1,1,'#dcbc88');z.d(x-3,y+2,2,1,zBl);
    if(eye===2||f%2===0){z.d(x+7,y+6,3,2,'#ff8a9c');z.d(x+8,y+6,1,2,'#e06a80');z.d(x+7,y+8,2,1,'#f27a8e')}},
  mark(z,q,p){const L='#f8d48c',D='#d2963f';if(p==='sit'){z.p([[q.cx-3,q.cy-1],[q.cx+7,q.cy-1],[q.cx+6,q.cy+10],[q.cx+2,q.cy+15],[q.cx,q.cy+8]],L,{on:1});for(const [a,b,c] of [[-6,-13,L],[-2,-15,L],[-9,-9,L],[-5,-8,D],[-8,-5,D],[-2,-10,D]]){z.d(q.X+a,q.G+b,1,3,c,1);z.d(q.X+a-1,q.G+b+2,1,2,c,1)}}
    else{for(const [a,b,c] of [[-11,-4,L],[-6,-6,L],[-1,-4,L],[4,-6,L],[-8,0,D],[-3,1,D],[2,-1,D],[7,1,D]]){z.d(ZX+a,q.by+b,3,1,c,1);z.d(ZX+a-1,q.by+b+1,2,1,c,1)}
      // 배와 다리 뒤로 늘어진 털
      for(const a of [-7,-3,1,5])z.p([[ZX+a-2,q.by+5.6],[ZX+a+2.4,q.by+5.6],[ZX+a-1.6,q.by+10]],L)}},
  // 깃털처럼 늘어진 꼬리
  tail(z,x,y,f,p){const w=zWag(f)*1.8;z.g(()=>{const [a,b,d,e]=p==='sit'?[x-6,y-1,x-13,y-3+w]:[x-5,y-1+w*.3,x-12.4,y-2.4+w];z.c(x+2,y+1,2.2,a,b,2.4,'#eab25c');z.c(a,b,2.4,d,e,2,'#eab25c');for(let i=0;i<4;i++){const u=i/3,X=x-1+(d-x+1)*u,Y=y+(e-y)*u;z.p([[X-1.6,Y],[X+3,Y],[X-1.8,Y+(p==='sit'?4:7.4)-u*2]],'#f8d48c')}z.c(d,e,1.8,d-2.6,e+.6,1,'#f8d48c')})}},
collie:{bl:14.4,br:6.6,lg:10.4,lr:1.9,hr:[7.4,6.6],c:'#2f2e42',b:'#ffffff',paw:'#ffffff',st:5,hx:1.4,hy:.6,
  /* 갸름한 주둥이, 끝이 접힌 귀, 이마의 흰 줄, 목의 하얀 갈기 */
  head(z,S,x,y,eye,f){const K='#2f2e42',L='#4a4964',W='#ffffff',sh='#d5d6e6';x=Math.round(x);y=Math.round(y);zHd=[x,y,7.4,6.6];
    // 뾰족뾰족한 갈기
    z.g(()=>z.p([[x-6,y],[x-8.6,y+4.6],[x-6.4,y+5],[x-7,y+9.4],[x-3.6,y+8.6],[x-2.4,y+13],[x+.8,y+9.8],[x+3,y+12.2],[x+4.4,y+7.4],[x+5,y+3]],W));z.d(x-6,y+7,1,2,sh);z.d(x-3,y+9,1,2,sh);z.d(x+1,y+8,1,2,sh);z.d(x+3,y+9,1,2,sh);
    if(zGear&2)zMuff(z,x-1.6,y+6.4,11,1.9,7);
    z.g(()=>{z.p([[x+2.4,y-4],[x+4.6,y-11.4],[x+8,y-3]],K);z.p([[x+3.4,y-10],[x+5.2,y-11.8],[x+9.4,y-7.6],[x+6.4,y-7.4]],L)});
    z.g(()=>{z.e(x,y-.6,7,6.2,K);z.p([[x-6.6,y-1],[x-8.4,y+4],[x-5.6,y+3.8],[x-5,y+6.6],[x-1,y+5.4]],K);z.c(x+3.4,y+2,4.2,x+9.6,y+3.8,2.5,W);z.p([[x+1.4,y-7],[x+3.4,y-7],[x+5.4,y+1],[x+1.2,y+1]],W,{on:1});z.e(x+1.6,y+5,4,1.8,W,{on:1});z.d(x+4,y+6,5,1,sh,1)});
    z.g(()=>{z.p([[x-6.6,y-3],[x-5,y-11.6],[x-.4,y-4.6]],K);z.p([[x-6.6,y-9.4],[x-4.6,y-12.2],[x-2,y-9.6],[x-6.6,y-5.6],[x-8.6,y-7]],L)});
    zEye(z,x-2,y-2,2,eye,eye?'#8d8cae':'#12101a');zEye(z,x+5,y-2,2,eye,'#12101a');if(!eye){z.d(x-3,y-1,1,2,'#c98a4a');z.d(x+7,y-1,1,2,'#c98a4a')}
    z.d(x+10,y+2,3,2,'#1c1824');z.d(x+10,y+2,1,1,'#77728a');z.d(x+8,y+5,4,1,'#5a4048');z.d(x+7,y+4,1,1,'#5a4048');if(eye===2||f%2===0){z.d(x+8,y+6,2,2,'#ff8a9c');z.d(x+8,y+6,2,1,'#e06a80')}},
  mark(z,q,p){if(p==='sit'){z.p([[q.cx-3,q.cy-2],[q.cx+7,q.cy-2],[q.cx+6,q.cy+11],[q.cx+1,q.cy+14],[q.cx-1,q.cy+7]],'#ffffff',{on:1});for(const [a,b] of [[-7,-10],[-4,-13],[-8,-6]])z.d(q.X+a,q.G+b,1,3,'#4a4964',1)}
    else{z.p([[ZX+8,q.by-8],[ZX+14,q.by-8],[ZX+16,q.by+4],[ZX+11,q.by+7],[ZX+9,q.by+3],[ZX+6,q.by+2]],'#ffffff',{on:1});for(const [a,b] of [[-10,-3],[-6,-5],[-2,-3],[2,-5],[-7,0],[5,-2]])z.d(ZX+a,q.by+b,3,1,'#4a4964',1);for(const a of [-6,-2,2])z.p([[ZX+a-2,q.by+5],[ZX+a+2,q.by+5],[ZX+a-1.4,q.by+9]],'#ffffff')}},
  // 낮게 늘어뜨린 풍성한 꼬리, 끝은 하얗다
  tail(z,x,y,f,p){const w=zWag(f)*1.4;z.g(()=>{const [a,b,d,e]=p==='sit'?[x-6,y-.6,x-13,y-2.6+w]:[x-5.4,y+3,x-11.4,y+7+w];z.c(x+2,y+1,1.8,a,b,3,'#2f2e42');z.c(a,b,3,d,e,3,'#2f2e42');z.c(d,e,2.6,d-3,e+(p==='sit'?-1.4:2),1.3,'#ffffff');z.d(a-2,b,3,1,'#4a4964',1)})}},
wolf:{bl:16,br:8.6,lg:12,lr:2.6,hr:[11,9.4],c:'#8d97b0',b:'#eef1f8',mz:[5.6,4.2],ey:2,nw:3,cheek:1,chest:1,ec:'#8a5a10',paw:'#dfe4ee',eyy:.5,
  ear(z,x,y){for(const s of [-7,7]){z.p([[x+s-4,y-4],[x+s+(s<0?-1:1),y-16],[x+s+4,y-4]],'#7a84a0');z.p([[x+s-2,y-5],[x+s+(s<0?-.6:.6),y-12.6],[x+s+2,y-5]],'#e4c4cc')}},
  face(z,x,y){z.e(x,y-7,8,4.4,'#6c7590',{on:1});for(const s of [-9,12])z.e(x+s,y+4,4.6,5,'#eef1f8',{on:1});z.d(x-4,y-4,3,1,'#eef1f8');z.d(x+6,y-4,3,1,'#eef1f8')},
  mark(z,q,p){if(p==='sit')z.c(q.X-3,q.G-15,4,q.cx-3,q.cy-4,3.4,'#6c7590',{on:1});else{z.e(ZX-1,q.by-7,15,4.4,'#6c7590',{on:1});z.e(ZX+10,q.by-3,5,6,'#a4adc4',{on:1})}},
  tail(z,x,y,f,p){const w=zWag(f)*1.2;z.g(()=>{const [a,b]=p==='sit'?[x-13,y-2]:[x-10,y+8+w];z.c(x+2,y+1,2.8,(x+a)/2-1,(y+b)/2,4.6,'#7a84a0');z.c((x+a)/2-1,(y+b)/2,4.6,a,b,2.4,'#8d97b0');z.e(a,b,2.4,2.4,'#505a78')})}},
cat:{bl:8.4,br:5.3,lg:4.4,lr:1.7,hr:[9.2,7.4],c:'#f5b26c',b:'#fff6e8',paw:'#fff6e8',head:(z,S,x,y,eye,f)=>zCat(z,x,y,eye,f,{c:'#f5b26c',l:'#fbc98e',m:'#fff6e8',k:'#d9853e',ear:'#ffb9bd',iris:'#8fd07a',rim:'#4f9a50',wh:'rgba(255,255,255,.8)'}),hy:.6,
  mark(z,q,p){const K='#d9853e';if(p==='sit'){for(const j of [0,3,6])z.d(q.X-6+j*.4,q.G-9+j,4,1,K,1);z.e(q.cx+2.4,q.cy+1,3,4.4,'#fff6e8',{on:1})}else{for(const i of [-6,-2,2]){z.d(ZX+i,q.by-6,2,3,K,1);z.d(ZX+i,q.by-3,1,2,K,1)}}},
  tail:(z,x,y,f,p)=>zCatT(z,x,y,f,p,'#f5b26c','#fff6e8','#d9853e')},
bcat:{bl:8.4,br:5.3,lg:4.4,lr:1.7,hr:[9.2,7.4],c:'#3d394d',b:'#4d4961',head:(z,S,x,y,eye,f)=>zCat(z,x,y,eye,f,{c:'#3d394d',l:'#565169',m:'#5f5a74',ear:'#e095a6',iris:'#8accff',rim:'#4a92ea',wh:'rgba(255,255,255,.55)',e:'#0f0c16'}),hy:.6,
  mark(z,q,p){if(p==='sit'){z.d(q.X-4,q.G-10,3,1,'#5a556e',1);z.d(q.X-5,q.G-9,2,1,'#5a556e',1)}else{z.d(ZX-6,q.by-4,5,1,'#5a556e',1);z.d(ZX+1,q.by-4,2,1,'#5a556e',1)}},
  tail:(z,x,y,f,p)=>zCatT(z,x,y,f,p,'#3d394d','#3d394d')},
fox:{bl:8.4,br:4.6,lg:4.8,lr:1.5,hr:[7.8,6.2],c:'#ee8a3e',b:'#fff6ea',paw:'#4a3038',mz:[3.4,2.3],ey:2,nw:2,ex:[-3.4,4.4],eyy:-.2,chest:1,
  ear(z,x,y){for(const s of [-4.8,4.8]){z.p([[x+s-3.1,y-2.6],[x+s+(s<0?-1.2:1.2),y-11.4],[x+s+3.1,y-2.6]],'#ee8a3e');z.p([[x+s-1.5,y-4],[x+s+(s<0?-.8:.8),y-8.6],[x+s+1.5,y-4]],'#ffe0cc');z.d(x+s+(s<0?-1.6:.6),y-11,1,3,'#4a3038',1)}},
  face(z,x,y){z.e(x-5.4,y+4.2,4.4,3.4,'#fff6ea',{on:1});z.e(x+7.6,y+4,3.4,3.2,'#fff6ea',{on:1})},
  // 제 몸만 한 꼬리: 끝이 하얗다
  tail(z,x,y,f,p){const w=zWag(f)*.8;z.g(()=>{const [a,b,d,e]=p==='sit'?[x-5,y-2.4,x-7.4+w,y-9]:p==='walk'?[x-5,y+1.4+w*.4,x-12,y+1+w]:[x-5,y+.6,x-10.4,y-4+w];z.c(x+2,y+1,1.7,a,b,3.6,'#ee8a3e');z.c(a,b,3.6,d,e,3.5,'#ee8a3e');const u=(d-a)*.42,v=(e-b)*.42;z.c(d+u*.1,e+v*.1,3.1,d+u,e+v,1.7,'#fff6ea')})}},
pig:{bl:9.6,br:6.8,lg:4.4,lr:1.9,hr:[8.4,7.6],c:'#fbc0ca',b:'#ffdce0',paw:'#d88a98',ey:2,nw:0,ex:[-3,5],eyy:-1,
  ear(z,x,y){for(const s of [-5.6,5.6]){z.p([[x+s-3,y-4],[x+s+(s<0?-2.4:2.4),y-10.5],[x+s+3,y-4.6]],'#f4a4b2')}},
  tail(z,x,y,f){const w=f%2;z.d(x-1,y-1,2,1,'#e88a9c');z.d(x-3,y-3-w,2,2,'#e88a9c');z.d(x-2,y-4-w,3,1,'#e88a9c');z.d(x-1,y-2-w,1,1,'#e88a9c')},
  top(z,x,y,f){z.g(()=>z.e(x+2.6,y+2.6,3.6,2.7,'#f6a0b0'));z.d(x+1,y+2,1,2,'#b85a70');z.d(x+4,y+2,1,2,'#b85a70');z.d(x+2,y+6,2,1,'#b85a70')}},
/* 스컹크: 이마에서 등을 지나 꼬리 끝까지 이어지는 하얀 줄, 등 위로 말려 올라간 커다란 깃털 꼬리 */
skunk:{bl:8.8,br:5.6,lg:4,lr:1.8,hr:[8.8,7],c:SKK,b:SKK,paw:'#2a2634',hy:.4,head:(z,S,x,y,eye,f)=>zSkunk(z,x,y,eye,f),
  mark(z,q,p){if(p==='sit'){z.c(q.X-4.6,q.G-8.4,1.5,q.cx-3.4,q.cy-2.4,1.7,SKW,{on:1,flat:1});z.d(q.X-1,q.G-5,2,1,SKL,1);z.d(q.X+1,q.G-6,1,1,SKL,1)}
    else{z.c(ZX-9,q.by-3.8,1.6,ZX+7,q.by-4.2,1.8,SKW,{on:1,flat:1});z.d(ZX-7,q.by+1,2,1,SKL,1);z.d(ZX-5,q.by+2,1,1,SKL,1);z.d(ZX+1,q.by+1,2,1,SKL,1)}},
  tail(z,x,y,f,p){const w=zWag(f)*.9,r=p==='walk',Y=p==='sit'?y-.6:y,X=x-(p==='sit'?2.4:1.6),A=[x+2,Y+1],B=[X-3.4,Y-3],C=[X-4.4+w*.5,Y-10],D=[X-1.6+w,Y-16];if(r){C[0]-=1.6;D[0]-=2.4}
    z.g(()=>{z.c(...A,2,...B,3.6,SKK,{flat:1});z.c(...B,3.6,...C,5,SKK,{flat:1});z.c(...C,5,...D,4.2,SKK,{flat:1});
      // 삐죽한 털 끝
      for(const [q,a,b,h] of [[D,-3,-.6,2.4],[C,-3.8,-2,2.4],[C,-3.8,2.4,2.4],[B,-2.4,.6,2.2]])z.p([[q[0]+a,q[1]+b-1.8],[q[0]+a-h-.6,q[1]+b+1.8],[q[0]+a,q[1]+b+2]],SKK);z.p([[D[0]+1,D[1]-3.4],[D[0]+6.6,D[1]-.6],[D[0]+2,D[1]+2.6]],SKK);z.p([[C[0]+3.8,C[1]-1.6],[C[0]+6.6,C[1]+2],[C[0]+3.4,C[1]+2.6]],SKK);
      // 가운데 하얀 줄은 위로 갈수록 넓어져서 끝을 덮는다
      z.c(A[0]-2,A[1]-1,1,...B,1.4,SKW,{on:1,flat:1});z.c(...B,1.4,...C,2.4,SKW,{on:1,flat:1});z.c(...C,2.4,D[0],D[1]-.6,3,SKW,{on:1,flat:1});z.p([[D[0]-1,D[1]-3.4],[D[0]+5.6,D[1]-1.4],[D[0]+1,D[1]+1.6]],SKW,{on:1});
      z.d(C[0]-1,C[1]+1,1,3,'#d9d3e4',1);z.d(C[0]+1,C[1]-3,1,3,'#d9d3e4',1);z.d(D[0]-1,D[1]+1,1,2,'#d9d3e4',1);z.d(C[0]-4,C[1]-1,1,3,SKL,1);z.d(B[0]-2,B[1]-2,1,2,SKL,1)},{line:'#1b1822'})}},
bbear:{bl:25,br:15.5,lg:12,lr:6,hr:[16,14],c:'#4a4358',b:'#574f66',paw:'#3a3446',st:7,amb:1,hx:1,hy:3,sy:3,
  head:(z,S,x,y,eye,f)=>zBear(z,x,y,eye,f,{c:'#4a4358',l:'#6a627c',d:'#383144',m:'#dcb68e',ms:'#c39a72',ear:'#b08c7c',ln:'#1f1a28'}),
  mark(z,q,p){zFur(z,q,p,'#655d77','#3a3446');},
  tail(z,x,y,f,p){z.g(()=>z.e(p==='sit'?x-7:x-1,p==='sit'?y-4:y-2,4,3.6,'#4a4358'))}},
pbear:{bl:26.4,br:15.5,lg:12.6,lr:6,hr:[16,13.6],c:'#f6f8fd',b:'#ffffff',paw:'#e9eef8',st:7.2,amb:1,hx:1.4,hy:3,sy:3,
  head:(z,S,x,y,eye,f)=>zBear(z,x,y,eye,f,{c:'#f6f8fd',l:'#ffffff',d:'#d3dcec',m:'#ffffff',ms:'#dfe6f2',ear:'#c3cde0',ln:'#7f8aa6',bl:1}),
  mark(z,q,p){zFur(z,q,p,'#ffffff','#d6deee')},
  tail(z,x,y,f,p){z.g(()=>z.e(p==='sit'?x-7:x-1,p==='sit'?y-4:y-2,4,3.6,'#f6f8fd'))}}};
/* ---------- 곰과 고양이의 얼굴 ---------- */
/* 털결: 어깨와 등, 엉덩이에 짧은 획을 두고 배 아래로 털 끝을 늘어뜨린다. h 밝은 색, d 어두운 색 */
function zFur(z,q,p,h,d){const S=(a,b,c)=>{z.d(a,b,2,1,c,1);z.d(a+2,b+1,1,2,c,1)};if(p==='sit'){for(const [a,b] of [[-10,-26],[-3,-29],[-15,-19]])S(q.X+a,q.G+b,h);for(const [a,b] of [[-13,-12],[-6,-17],[-9,-7],[0,-21],[-2,-10]])S(q.X+a,q.G+b,d);return}
  for(const [a,b] of [[-18,-10],[-10,-13],[-1,-12],[8,-13]])S(ZX+a,q.by+b,h);for(const [a,b] of [[-21,-2],[-13,-4],[-5,-2],[3,-5],[-9,4],[0,5],[12,-3]])S(ZX+a,q.by+b,d);for(const a of [-7,0,7])z.p([[ZX+a-4,q.by+13],[ZX+a+4.4,q.by+13],[ZX+a-1,q.by+17]],mix(h,d,.2))}
/* 곰: 넓적한 머리와 볼 털, 앞으로 나온 둥근 주둥이 */
function zBear(z,x,y,eye,f,C){const F={flat:1},O={on:1,flat:1},c=C.c;x=Math.round(x);y=Math.round(y);zHd=[x,y,15,12.6];if(zGear&2)zMuff(z,x-2,y+11.6,24,3.5,16);const G={line:C.ln};
  // 귀
  z.g(()=>{for(const s of [-10.6,11.6]){z.e(x+s,y-9.8,4.8,4.8,c,F);z.e(x+s+.4,y-9,2.6,2.7,C.ear,F)}},G);
  z.g(()=>{z.e(x+.5,y,15,12.2,c,F);z.e(x+.5,y+3.4,15.6,8.8,c,F);
    // 볼 털이 삐죽
    for(const s of [-1,1]){const X=x+.5+s*13.6;z.p([[X-s*4,y+1],[X+s*3.6,y+5.4],[X-s*3,y+6]],c);z.p([[X-s*4,y+4],[X+s*2,y+9.4],[X-s*4.4,y+9]],c)}
    // 아래쪽 그늘과 이마의 빛
    z.e(x+.5,y+12,11.6,3,C.d,O);z.e(x-3,y-8,7.6,2.6,C.l,O);z.d(x-8,y-4,3,1,C.l,1);z.d(x+10,y-7,2,1,C.l,1);for(const [a,b] of [[-13,4],[-11,7],[13,4],[-9,2]])z.d(x+a,y+b,2,1,C.d,1);
    // 정수리의 짧은 털
    z.p([[x-1,y-11],[x+.6,y-14.4],[x+2.4,y-11]],c);z.p([[x+2,y-11],[x+4.4,y-13.6],[x+5.4,y-10.6]],c)},G);
  // 주둥이
  z.g(()=>{z.e(x+5,y+5.4,7.6,5.6,C.m,F);z.e(x+5,y+2.6,4.6,3.6,C.m,F);z.e(x+5,y+10,5.6,1.6,C.ms,O)},{line:mix(C.ms,c,.45)});
  const N='#241d2a';z.d(x+2,y+1,7,2,N);z.d(x+3,y+3,5,1,N);z.d(x+4,y+4,3,1,N);z.d(x+3,y+1,2,1,'#8f8498');z.d(x+5,y+5,1,2,'#5a4048');z.d(x+3,y+7,2,1,'#5a4048');z.d(x+2,y+6,1,1,'#5a4048');z.d(x+6,y+7,2,1,'#5a4048');z.d(x+8,y+6,1,1,'#5a4048');if(eye===2){z.d(x+4,y+8,3,2,'#ff8a9c');z.d(x+4,y+8,3,1,'#e06a80')}
  // 눈과 눈썹 자리
  if(eye)for(const a of [-4,11]){const k=C.bl?'#2a2434':'#f0e6da';if(eye===1)z.d(x+a,y,3,1,k);else{z.d(x+a-1,y+1,1,1,k);z.d(x+a,y,3,1,k);z.d(x+a+3,y+1,1,1,k)}}
  else for(const a of [-4,11]){z.d(x+a,y-3,3,4,'#14101a');z.d(x+a-1,y-2,1,2,'#14101a');z.d(x+a,y-3,1,2,'#ffffff');z.d(x+a+2,y,1,1,'#8b8198')}
  z.d(x-4,y-6,3,1,C.bl?C.d:C.l);z.d(x+11,y-6,3,1,C.bl?C.d:C.l);z.d(x-8,y+3,4,2,C.bl?'#ffd0d6':'#b56f80');z.d(x+13,y+3,2,2,C.bl?'#ffd0d6':'#b56f80')}
/* 고양이: 볼이 통통한 큰 머리, 동그란 눈, ω 입 */
function zCat(z,x,y,eye,f,C){const F={flat:1},O={on:1,flat:1};x=Math.round(x);y=Math.round(y);zHd=[x,y,8.6,7];if(zGear&2)zMuff(z,x-1,y+6.8,13,1.8,8);const tw=eye===0&&f===3?1:0;
  z.g(()=>{for(const s of [-1,1]){const X=x+1.4+s*5.8;z.p([[X-4.2,y-1.6],[X+s*1.8-1+(s<0?-tw:0),y-10+(s<0?tw:0)],[X+s*1.8+1+(s<0?-tw:0),y-10+(s<0?tw:0)],[X+4.2,y-1.6]],C.c);z.p([[X-2.1,y-3],[X+s*1.1,y-8],[X+2.3,y-3]],C.ear)}
    z.e(x+2,y,9,7.2,C.c,F);z.e(x+2,y+2.4,10,5.2,C.c,F);z.e(x-1,y-4.4,5,1.7,C.l,O);z.e(x+1.6,y+6.6,6,1.4,mix(C.c,'#4a2a58',.2),O);
    if(C.k){for(const [a,h] of [[-1,3],[1,4],[3,3]])z.d(x+a,y-7,1,h,C.k,1);z.d(x-8,y+1,2,1,C.k,1);z.d(x-8,y+3,2,1,C.k,1);z.d(x+9,y+1,2,1,C.k,1);z.d(x+9,y+3,2,1,C.k,1)}
    z.e(x+2,y+5,4.8,2.9,C.m,O)});
  // 동그란 눈: 큰 눈동자에 반짝임 두 개, 아래쪽에 홍채가 비친다
  const E=C.e||'#2c2030',q=C.k?E:'#d9d4e6';for(const a of [-4,4]){if(eye===1){z.d(x+a,y+1,4,1,q);z.d(x+a+(a<0?-1:4),y,1,1,q)}else if(eye===2){z.d(x+a-(a<0?1:0),y+1,1,1,q);z.d(x+a+(a<0?0:1),y,3,1,q);z.d(x+a+(a<0?3:4),y+1,1,1,q)}
    else if(C.k){z.d(x+a+1,y-2,2,5,E);z.d(x+a,y-1,4,3,E);z.d(x+a+1,y+1,2,1,C.rim);z.d(x+a+1,y+2,2,1,C.iris);z.d(x+a+1,y-1,1,2,'#ffffff');z.d(x+a+3,y+1,1,1,'#ffffff')}
    else{z.d(x+a+1,y-2,2,5,C.iris);z.d(x+a,y-1,4,3,C.iris);z.d(x+a+1,y+2,2,1,C.rim);z.d(x+a,y+1,1,1,C.rim);z.d(x+a+3,y+1,1,1,C.rim);z.d(x+a+1,y-1,2,3,E);z.d(x+a+1,y-1,1,1,'#ffffff')}}
  const M=C.k?'#c48a70':'#c9a9b6';z.d(x+1,y+3,2,1,'#f07f92');z.d(x,y+4,1,1,M);z.d(x+3,y+4,1,1,M);z.d(x+1,y+5,2,1,eye===2?'#f0909c':M);
  z.d(x-6,y+3,3,1,zBl);z.d(x+7,y+3,3,1,zBl);if(C.k){z.d(x-6,y+4,2,1,'#ffb7bf');z.d(x+8,y+4,2,1,'#ffb7bf')}for(const j of [0,2]){z.d(x-11,y+3+j,3,1,C.wh);z.d(x+12,y+3+j,3,1,C.wh)}}
/* 스컹크의 얼굴: 동그란 머리, 콧등까지 내려오는 하얀 줄, 통통한 볼 */
function zSkunk(z,x,y,eye,f){const F={flat:1},O={on:1,flat:1};x=Math.round(x);y=Math.round(y);zHd=[x+1,y,8.6,7];if(zGear&2)zMuff(z,x-1,y+6.6,13,1.8,8);const tw=eye===0&&f===3?1:0;
  z.g(()=>{for(const s of [-1,1]){const X=x+1.5+s*6.3-(s<0?tw*.6:0);z.e(X,y-6.4,2.5,2.6,SKK,F);z.e(X,y-6,1.3,1.5,'#d98fa4',F)}
    z.e(x+1.5,y+.2,8.4,7.2,SKK,F);z.e(x+1.5,y+2.8,9.4,4.6,SKK,F);z.e(x-3.8,y+4,3.8,2.6,SKL,O);z.e(x+6.8,y+4,3.8,2.6,SKL,O);
    // 정수리는 넓고 코로 갈수록 좁아지는 줄
    z.p([[x-1.4,y-7.6],[x+4.4,y-7.6],[x+3.4,y-2.4],[x+2.6,y+2],[x+.4,y+2],[x-.4,y-2.4]],SKW,{on:1});z.e(x+1.5,y+4.4,3.9,2.6,SKW,O);
    z.p([[x-1,y-6.4],[x-.6,y-9],[x+1,y-8],[x+2,y-10.6],[x+3,y-8],[x+4.4,y-8.6],[x+4,y-6.4]],SKW)},{line:'#1b1822'});
  for(const a of [-4,4]){const L='#efeaf6';if(eye===1){z.d(x+a,y+1,3,1,L)}else if(eye===2){z.d(x+a-(a<0?1:0),y+1,1,1,L);z.d(x+a+(a<0?0:1),y,2,1,L);z.d(x+a+(a<0?2:3),y+1,1,1,L)}
    else{z.d(x+a,y-2,3,4,'#0d0b12');z.d(x+a+(a<0?-1:3),y-1,1,2,'#8f89a6');z.d(x+a,y-2,1,2,'#ffffff');z.d(x+a+2,y+1,1,1,'#a9a3c0')}}
  z.d(x+1,y+2,2,1,'#f07f92');z.d(x,y+3,1,1,'#e9a9b4');z.d(x+3,y+3,1,1,'#e9a9b4');z.d(x+1,y+3,2,1,'#f07f92');z.d(x,y+4,1,1,'#a58a94');z.d(x+3,y+4,1,1,'#a58a94');z.d(x+1,y+5,2,1,eye===2?'#f0909c':'#a58a94');
  z.d(x-6,y+3,3,1,zBl);z.d(x+7,y+3,3,1,zBl)}
/* 고양이 꼬리: 물음표처럼 끝이 말린다. t 끝 색, k 줄무늬 */
function zCatT(z,x,y,f,p,c,t,k){const w=zWag(f);z.g(()=>{const P=p==='sit'?[[x+1,y],[x-5,y-.6],[x-8,y-4],[x-6.4+w,y-7.6]]:[[x+2,y+1],[x-3,y-1.6],[x-4.4+w*.5,y-8],[x-1.4+w,y-11.4]];for(let i=1;i<4;i++)z.c(...P[i-1],1.1,...P[i],1.1,c,{flat:1});z.e(P[3][0],P[3][1],1.25,1.25,t,{flat:1});if(k){z.e((P[1][0]+P[2][0])/2,(P[1][1]+P[2][1])/2,1.7,.8,k,{on:1,flat:1});z.e(P[2][0],P[2][1]-1,1.7,.8,k,{on:1,flat:1})}})}

/* ---------- 작은 동물, 새, 캥거루, 이구아나 ---------- */
const ZF={
rabbit(z,p,f,eye){const G=ZY,h=p==='walk'?[0,2,1,0][f]:0,air=p==='walk'&&(f===1||f===2),by=G-6.4-(air?1:0),c='#fdf6f4',s='#ffb8c4';
  z.g(()=>z.e(ZX-9.4,by-1.4,3.2,3,'#ffffff'));
  z.g(()=>{if(air){z.c(ZX-5,by+2,2.4,ZX-11,G-1,1.8,c);z.c(ZX+5,by+2,1.6,ZX+9,G-2,1.4,c)}else{z.e(ZX-4,G-1.6,5,1.8,c);z.e(ZX+5,G-1.4,2.6,1.6,c)}z.e(ZX-1.4,by,p==='sit'?7.4:8.6,p==='sit'?6.6:6,c);z.e(ZX-4,by+1.2,5,4.6,c)});
  const x=ZX+6,y=by-6.4+(f%2&&p!=='walk'?.5:0),er=air?-.7:p==='walk'?-.3:0,tw=p!=='walk'&&f===3?2:0;
  z.g(()=>{for(const q of [-2.6,2.6]){const X=x+q+er*8+(q<0?-tw*.4:tw*.5),Y=y-10+Math.abs(er)*3;z.c(x+q*.8,y-3,1.9,X,Y,2.3,c);z.c(x+q*.8,y-4,.8,X,Y+.8,1.1,s)}z.e(x,y,6.8,5.8,c);z.e(x+.6,y+2.4,6,3.6,'#ffffff')});
  zEye(z,x-2,y-1,2,eye,'#8a3048');zEye(z,x+4,y-1,2,eye,'#8a3048');z.d(x+2,y+1,1,1,'#f07a90');z.d(x+1,y+2,1,1,'#c88a94');z.d(x+2,y+3,1,1,'#c88a94');z.d(x+3,y+2,1,1,'#c88a94');z.d(x-4,y+2,2,1,zBl);z.d(x+5,y+2,1,1,zBl)},
mouse(z,p,f,eye){const G=ZY,by=G-4.2,c='#b8bacb',r=p==='walk';for(let i=0;i<9;i++)z.d(ZX-6-i,G-2-Math.round(Math.sin(i*.55+(r?f*1.6:f*.7))*1.4+(i>5?1:0)),1,1,'#f0a0ac');
  z.g(()=>{for(const [x,q] of [[-3,0],[2,.5]])z.e(ZX+x+(r?Math.cos((f/4+q)*TAU)*1.6:0),G-.9,1.6,1,'#f4b4bc');z.e(ZX-1,by,p==='sit'?4.8:5.6,p==='sit'?4.4:3.8,c);z.e(ZX,by+2.4,3.8,1.6,'#eceef6',{on:1})});
  const x=ZX+4,y=by-2.4-(p==='sit'?1.2:0);if(zGear&2)zNeck(z,[[x-5,y-.6],[x-3.8,y+2.8],[x+.4,y+4.4],[x+3.6,y+3.4]],1.25,[x-6.6,y+3.4]);z.g(()=>{z.e(x+3,y-4,2.6,2.6,c);z.e(x+3,y-3.8,1.4,1.4,'#f8bcc4')});z.g(()=>{z.e(x-3,y-3.8,3,3,c);z.e(x-3,y-3.6,1.7,1.7,'#f8bcc4');z.e(x,y,4.4,3.6,c);z.e(x+2.4,y+1.2,2.6,1.8,'#eceef6')});
  zEye(z,x-1,y-1,1,eye);zEye(z,x+3,y-1,1,eye);z.d(x+5,y+1,1,1,'#f07a90');z.d(x-2,y+1,1,1,zBl)},
hamster(z,p,f,eye){const G=ZY,r=p==='walk',b=r?f%2:0,c='#f6c07c',w='#fffaf0',cy=G-4.6+b*.4;
  z.g(()=>{for(const s of [-3,3])z.e(ZX+.5+s,cy-3.8,1.4,1.4,c);z.e(ZX,cy,5.2,4.4,c);z.e(ZX+.6,cy+1.8,4.2,2.6,w,{on:1});z.d(ZX,cy-4,2,3,w,1);z.d(ZX-4,cy-2,2,1,'#d89850',1)});
  for(const [x,q] of [[-3,0],[2,.5]])z.d(ZX+x+(r?Math.cos((f/4+q)*TAU)*1.4:0),G-1-(r&&f===(q?1:3)?1:0),2,1,'#f49aa0');
  z.d(ZX-3,cy-4,1,1,'#ffb4b8');z.d(ZX+3,cy-4,1,1,'#ffb4b8');zEye(z,ZX-2,cy-1,1,eye);zEye(z,ZX+3,cy-1,1,eye);z.d(ZX+1,cy,1,1,'#e87888');z.d(ZX-4,cy+1,1,1,zBl);z.d(ZX+4,cy+1,1,1,zBl);
  if(!r){z.d(ZX-1,cy+2,1,1,'#f8b0b0');z.d(ZX+2,cy+2,1,1,'#f8b0b0');if(p==='sit'){z.d(ZX,cy+1+f%2,2,2,'#8a6a48');z.d(ZX,cy+1+f%2,1,1,'#e8dcc4')}}},
guinea(z,p,f,eye){const G=ZY,r=p==='walk',cy=G-6.6+(r?f%2*.6:f%2*.3),w='#fffaf2',n='#c8824a',k='#4a3c44';
  z.g(()=>{for(const [x,q] of [[-7,0],[-3,.5],[4,0],[7,.5]])z.e(ZX+x+(r?Math.cos((f/4+q)*TAU)*1.6:0),G-.9,1.7,1.1,'#f4b0b0')});
  z.g(()=>{z.e(ZX-1,cy,11,6.6,w);z.e(ZX+6,cy-.4,6.4,6,w);z.e(ZX-9,cy-1,6,8,k,{on:1});z.e(ZX+1,cy-5,4.6,5,n,{on:1});z.e(ZX+3.4,cy-3,3.4,5,n,{on:1});z.d(ZX+8,cy-6,2,3,n,1);for(const [x,c] of [[-6,k],[-4,w],[0,n]])z.d(ZX+x,cy-7,1,1,c)});
  // 목이 따로 없이 머리와 몸이 한 덩어리라, 귀 바로 뒤에서 턱 아래쪽으로 비스듬히 한 바퀴 두른다. 매듭 끝은 옆구리로 늘어진다
  if(zGear&2){const D='#b02238',X=[-5,-5,-6,-6,-6,-6,-6,-6,-5,-5,-4,-3,-2,-1,0],Y=Math.round(cy)-8;
    z.g(()=>z.c(ZX-5.5,Y+7,1.2,ZX-8,Y+8.6,1.3,ZRED));z.g(()=>z.e(ZX-9.4,Y+9.6,1.6,1.6,ZWH),{line:'#a9a4c0'});
    z.g(()=>X.forEach((x,j)=>{z.d(ZX+x,Y+j,j>7?4:3,1,j<2?'#f0666c':j>11?D:ZRED);if(j===4||j===8)z.d(ZX+x+(j===4?1:0),Y+j,2,1,D)}))}
  // 귀는 정수리에서 돋아 옆으로 늘어진 꽃잎 모양. 뿌리는 머리털에 이어지고 끝에만 그늘이 진다
  {const q=f%2*.4,E='#a8643a',X=ZX+1,Y=Math.round(cy)-7;for(const [a,b,w] of [[2,-1,3],[0,0,5],[-1,1,5],[-2,2,5],[-2,3,4],[-2,4,3]])z.d(X+a,Y+b+q,w,1,E);for(const [a,b,w] of [[1,1,2],[0,2,2],[0,3,1]])z.d(X+a,Y+b+q,w,1,'#e8a090');for(const [a,b,w] of [[-2,1,1],[-3,2,1],[-3,3,1],[-3,4,1],[-2,5,3],[1,4,1],[2,3,1],[1,-1,1],[2,-2,3]])z.d(X+a,Y+b+q,w,1,'#6e3c26');
    for(const [a,b,w] of [[5,0,3],[5,1,4],[6,2,3]])z.d(X+a,Y+b,w,1,E);for(const [a,b,w] of [[5,-1,3],[8,0,1],[9,1,1],[9,2,1]])z.d(X+a,Y+b,w,1,'#6e3c26')}zEye(z,ZX+5,cy-2,2,eye);zEye(z,ZX+11,cy-2,2,eye);z.d(ZX+9,cy,1,1,'#e87888');z.d(ZX+8,cy+1,1,1,'#a87870');z.d(ZX+10,cy+1,1,1,'#a87870');z.d(ZX+9,cy+2,1,1,'#a87870');z.d(ZX+4,cy+1,2,1,zBl)},
squirrel(z,p,f,eye){const G=ZY,r=p==='walk',c='#d07c42',b='#fff0d8',air=r&&(f===1||f===2),w=zWag(f)*.8;
  z.g(()=>{const X=ZX-7,Y=G-4-(air?2:0);z.c(X+3,Y+1,2.2,X-2,Y-5,4,c);z.c(X-2,Y-5,4,X-1+w,Y-13,4.8,c);z.e(X+3+w,Y-16,3.6,3,c);z.c(X-2,Y-5,1.4,X-1+w,Y-13,2,'#e8a468');z.e(X+3+w,Y-15.6,1.6,1.2,'#e8a468')});
  const by=G-5.6-(air?1.4:0);let x,y;z.g(()=>{if(r){if(air){z.c(ZX-3,by+1,1.8,ZX-8,G-2,1.4,c);z.c(ZX+3,by+1,1.3,ZX+8,G-3,1.2,c)}else{z.e(ZX-3,G-1.2,3,1.4,c);z.e(ZX+4,G-1.2,2,1.3,c)}z.e(ZX,by,6.4,4.2,c);z.e(ZX+1,by+2.6,4.4,2,b,{on:1})}else{z.e(ZX+1,G-1.2,3.6,1.4,c);z.e(ZX-1,G-5.4,5,5.2,c);z.e(ZX+2,G-5,2.6,3.8,b,{on:1})}});
  x=ZX+(r?6:2);y=r?by-3.6:G-12.4+(f%2?.4:0);z.g(()=>{for(const s of [-3,3]){z.p([[x+s-2,y-2],[x+s+(s<0?-1:1),y-8],[x+s+2,y-2]],c)}z.e(x,y,5.6,4.8,c);z.e(x+1.8,y+2,3.8,2.4,b,{on:1})});
  zEye(z,x-2,y-1,2,eye);zEye(z,x+4,y-1,2,eye);z.d(x+2,y+1,1,1,'#4a2a24');z.d(x-3,y+2,2,1,zBl);if(!r){z.g(()=>{z.e(ZX+4.4,G-6,2.2,2.2,'#e8b060');z.e(ZX+4.4,G-7.4,2.4,1.2,'#8a5a34')});z.d(ZX+2,G-6,2,1,'#a85c30');z.d(ZX+6,G-6,1,1,'#a85c30')}},
kangaroo(z,p,f,eye){const G=ZY,r=p==='walk',air=r&&(f===1||f===2),c='#cf9462',b='#f8e2c2',d='#a86e44',L=air?3:0,by=G-15-L*.6,tl=r?[0,-4,-6,-1][f]:f%2*.6;
  z.g(()=>{z.c(ZX-7,by+4,5,ZX-18,G-5+tl*.8,3,c);z.c(ZX-18,G-5+tl*.8,3,ZX-30,G-2+tl,1.6,c)});
  z.g(()=>{const e=air?7:0;z.c(ZX-1,by+6,4,ZX+3-e,G-4,2,d);z.c(ZX+1-e,G-2,1.9,ZX+12-e*1.6,G-1.6+(air?1:0),1.5,d)});
  z.g(()=>{z.c(ZX-5,by+3,8.6,ZX+4,by-10,5,c);z.e(ZX-5,by+4,9.6,9.2,c);z.c(ZX+3,by+3,5,ZX+7,by-8,3,b,{on:1})});
  if(!r||1){z.g(()=>{z.e(ZX+4,by+4.6,5,4.2,'#e8c49c')});z.g(()=>{for(const s of [-1.6,2])z.c(ZX+5+s,by-1.4,1.1,ZX+5+s*1.6,by-5,1.2,c);z.e(ZX+5.4,by+.6,3.6,3,c)});zEye(z,ZX+4,by,1,eye);zEye(z,ZX+7,by,1,eye);z.d(ZX+6,by+2,1,1,'#5a3a34')}
  z.g(()=>{const e=air?8:0;z.c(ZX-6,by+6,6,ZX+1-e,G-4,2.6,c);z.c(ZX-1-e,G-2,2.2,ZX+11-e*1.6,G-1.8+(air?1:0),1.8,c)});
  z.g(()=>{const s=r?f%2:0;z.c(ZX+3,by-8,2,ZX+9,by-4+s,1.5,c);z.c(ZX+9,by-4+s,1.5,ZX+11,by-6+s,1.4,d)});
  zHead(z,{c,b,hr:[7.6,6.6],mz:[4.6,3.4],ey:2,nw:2,ex:[-2.6,4.6],ear(z,x,y){for(const s of [-3.6,3.4]){z.e(x+s+(s<0?-1.6:1.4),y-10,2.6,6,c,{rot:s<0?-.24:.24});z.e(x+s+(s<0?-1.6:1.4),y-9.4,1.2,4,'#ffc8c0',{rot:s<0?-.24:.24})}}},ZX+8,by-17+(r?0:f%2*.5),eye,f)},
iguana(z,p,f,eye){const G=ZY,r=p==='walk',c='#86cc62',d='#5fa648',b='#d8f0a8',by=G-6.4,W=i=>Math.sin(i*.42+(r?f*TAU/4:f*.7))*(r?1.6:.7);
  z.g(()=>{for(let i=0;i<17;i++)z.e(ZX-9-i,by+1.4+i*.2+W(i)*.5*(i/12),Math.max(.9,3.4-i*.16),Math.max(.9,3.2-i*.15),i%6<3?c:d,{flat:i>14})});
  const lg=(x,q,col)=>{const a=r?Math.cos((f/4+q)*TAU)*2.6:0;z.c(x,by+1,1.8,x+2+a*.6,G-3,1.5,col);z.e(x+3.4+a,G-1,2.4,1,col)};
  z.g(()=>{lg(ZX-6,0,d);lg(ZX+6,.5,d)});
  z.g(()=>{for(let i=0;i<11;i++){const x=ZX-10+i*2;z.p([[x-1.4,by-3],[x-.6,by-7.4+Math.abs(i-6)*.3],[x+1.4,by-3]],'#f0b45a')}z.e(ZX-1,by,11.4,4.6,c);z.e(ZX,by+3,9,1.8,b,{on:1});for(const x of [-7,-2,3])z.d(ZX+x,by-4,2,5,d,1);lg(ZX-8,.5,c);lg(ZX+5,0,c)});
  // 목도리: 머리 뒤 목을 비스듬히 한 바퀴 감고, 한 가닥이 옆구리로 늘어진다
  if(zGear&2){z.g(()=>z.c(ZX+4.4,by-.6,1.2,ZX-1.6,by+1,1.4,ZRED));z.g(()=>z.e(ZX-3.4,by+1.4,1.7,1.7,ZWH),{line:'#a9a4c0'});z.g(()=>z.c(ZX+5.8,by-4.6,1.5,ZX+7.6,by+3,1.6,ZRED))}
  const x=ZX+13,y=by-4.4+(r?0:f%2*.5);z.g(()=>{z.p([[x-3,y+2],[x+3,y+3],[x-1,y+8]],'#f0c878');for(const i of [0,1,2])z.p([[x-6+i*3,y-3],[x-6+i*3,y-7.6],[x-3+i*3,y-3]],'#f0b45a');z.e(x,y,6.2,4.6,c);z.e(x+4,y+1,4,3,c);z.e(x+2,y+2.8,6,1.6,b,{on:1});z.e(x-3.4,y+1.6,1.5,1.5,'#c4ec9c')});
  zEye(z,x+1,y-2,2,eye);z.d(x+7,y,1,1,d);z.d(x+3,y+2,5,1,'#4a7a3c');z.d(x,y+1,2,1,zBl);if(!eye&&f===3)z.d(x+8,y+2,3,1,'#f07a90')},
pigeon(z,p,f,eye){const G=ZY,r=p==='walk',by=G-8,c='#a4aec6',hb=r?[0,2,1,-1][f]:f%2*.4;
  for(const [x,q] of [[-1,0],[3,.5]]){const a=r?Math.cos((f/4+q)*TAU)*2:0;z.d(ZX+x+a*.4,G-4,1,3,'#e8788a');z.d(ZX+x+a,G-1,3,1,'#e8788a')}
  z.g(()=>{z.p([[ZX-6,by-2],[ZX-15,by+3],[ZX-14,by+5],[ZX-4,by+4]],'#7a84a4');z.e(ZX,by,8.4,5.4,c,{rot:-.18});z.c(ZX+5,by-2,3.6,ZX+7+hb,by-8,2.8,'#6fae96');z.c(ZX+4,by-1,3.2,ZX+6+hb*.6,by-4,2.6,'#a07ab8');z.e(ZX+8+hb,by-10.4,3.9,3.6,'#8a94b0')});
  z.g(()=>{z.e(ZX-3,by-.4,6.6,3.8,'#c4cce0',{rot:-.12});z.d(ZX-7,by+1,2,2,'#5a6284',1);z.d(ZX-3,by+1,2,2,'#5a6284',1)});
  const x=ZX+8+hb,y=by-10.4;z.d(x+4,y,3,1,'#4a4658');z.d(x+4,y-1,1,1,'#ffffff');zEye(z,x+1,y-1,eye?2:1,eye,'#c8502c');z.d(x,y+1,2,1,zBl)},
chicken(z,p,f,eye){const G=ZY,r=p==='walk',by=G-10,c='#fffaf0',hb=r?[0,1.6,1,-.6][f]:f%2*.4;
  if(p!=='sit')for(const [x,q] of [[-2,0],[3,.5]]){const a=r?Math.cos((f/4+q)*TAU)*2.6:0,u=r?Math.max(0,-Math.sin((f/4+q)*TAU))*2:0;z.d(ZX+x+a*.4,G-5,1,4-u,'#f0a030');z.d(ZX+x-1+a,G-1-u,4,1,'#f0a030')}
  const Y=p==='sit'?by+3:by;z.g(()=>{for(const [a,b] of [[-13,-9],[-14,-5],[-12,-12]])z.c(ZX-5,Y-1,3,ZX+a,Y+b,2.2,a===-14?'#e8dccc':c);z.e(ZX,Y,9.6,7,c);z.c(ZX+5,Y-3,4.8,ZX+7+hb,Y-10,3.6,c)});
  z.g(()=>{z.e(ZX-2,Y,6,3.8,'#f0e4d2',{rot:-.15});z.d(ZX-7,Y+2,2,1,'#d8c8b0',1);z.d(ZX-3,Y+2,2,1,'#d8c8b0',1)});
  const x=ZX+8+hb,y=Y-12;z.g(()=>{for(const s of [-2.6,0,2.6])z.e(x+s,y-4.6-(s===0?.8:0),1.7,2,'#e8484a');z.e(x+4,y+3.6,1.5,2.2,'#e8484a')});z.g(()=>{z.e(x,y,4.6,4.4,c)});z.g(()=>z.p([[x+4,y-1],[x+8,y+1],[x+4,y+2]],'#f6b030'));zEye(z,x+1,y-1,2,eye);z.d(x-1,y+2,2,1,zBl)},
parrot(z,p,f,eye){const G=ZY,fly=p==='walk',by=fly?G-12:G-10,R='#ee5450',B='#4a86d8',Y='#ffd050';
  if(fly){const u=[-1,-.2,.8,.2][f];z.g(()=>{z.c(ZX-4,by+3,2.6,ZX-17,by+8,1.4,B);z.c(ZX-4,by+3,1.6,ZX-15,by+6,1,R)});z.g(()=>{z.c(ZX+1,by-1,3,ZX-3,by+u*9-2,3,mix(B,'#2a1838',.2));z.c(ZX-3,by+u*9-2,3,ZX-8,by+u*14,1.8,mix(B,'#2a1838',.3))});
    z.g(()=>{z.e(ZX,by,8,4.8,R,{rot:.25});z.e(ZX+6,by-4,5.2,4.8,R)});z.g(()=>{z.c(ZX-1,by-1,3.6,ZX-4,by+u*10-1,3.6,R);z.c(ZX-3,by+u*6,3.4,ZX-6,by+u*11,3,Y);z.c(ZX-5,by+u*10,2.8,ZX-11,by+u*15,1.8,B)})}
  else{z.g(()=>{z.c(ZX-3,by+3,2.6,ZX-13,G-2,1.6,B);z.c(ZX-3,by+2,2,ZX-10,G-3,1.3,R)});z.g(()=>{z.c(ZX-1,by+2,5.2,ZX+2,by-6,4.8,R);z.e(ZX+3,by-7,5.2,4.8,R)});z.g(()=>{z.e(ZX-3,by+.4,3.4,6,R,{rot:.32});z.e(ZX-4,by+2.4,3,3.6,Y,{on:1,rot:.3});z.e(ZX-5,by+5,2.6,3,B,{on:1})});for(const x of [0,3])z.d(ZX+x,G-2,2,2,'#6a6478')}
  if(zGear&2)fly?zScarf(z,ZX+1,by-3,9,.3):zScarf(z,ZX-3,by-3.6,10,.1);
  const x=ZX+(fly?6:3),y=fly?by-4:by-7+(f%2?.4:0);z.g(()=>z.e(x+2,y+.4,3,2.8,'#fff6ec'),{bare:1});z.g(()=>{z.p([[x+4,y-2.6],[x+8,y-1],[x+8.4,y+3],[x+5,y+1.6]],'#fff0d0');z.d(x+4,y+2,2,1,'#4a4454')});zEye(z,x+1,y-1,eye?2:1,eye);if(!eye)z.d(x+2,y-1,1,1,'#2a2030')}};

/* 한 장을 그려서 기억해 둔다. 그림 상자(위, 아래, 왼쪽, 오른쪽)도 함께 잰다 */
const zC=new Map();
/* 동물마다 걸칠 수 있는 것(1 산타모자, 2 목도리). 버섯과 별, 달, 햇님, 슬라임은 목이 없어서 목도리를 못 두른다 */
const zoFit=k=>/^(mush|star|moon|sun|slime)$/.test(k)?1:3;
function zooArt(k,pose='stand',f=0,eye=0,w=0){w&=zoFit(k);const id=k+pose+f+eye+(w||'');let c=zC.get(id);if(c)return c;const z=zPad();zGear=w;zHd=zE1=null;ZS[k]?zQuad(z,ZS[k],pose,f,eye):ZF[k](z,pose,f,eye);if(w)zWear(z,k);zGear=0;c=mkc(ZW,ZH);const g=c.getContext('2d');let t=ZH,l=ZW,r=0,b=0;
  z.A.forEach((q,i)=>{if(!q)return;const x=i%ZW,y=i/ZW|0;px(g,x,y,1,1,q[0]);t=Math.min(t,y);b=Math.max(b,y);l=Math.min(l,x);r=Math.max(r,x)});c.box={t:t-ZY,b:b-ZY,l:l-ZX,r:r-ZX};if(zC.size>700)zC.delete(zC.keys().next().value);zC.set(id,c);return c}
