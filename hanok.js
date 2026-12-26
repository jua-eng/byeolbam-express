/* ===== 등불마을 집과 가게 ===== 추녀가 들린 기와지붕, 단청 띠와 서까래, 불 켜진 창호지 문살, 처마 끝 청사초롱.
   한 번 그려 두고 등불과 연기, 불빛만 움직인다. 집은 0 돌담집(쪽빛 기와), 1 모퉁이 집(감빛 기와, 굴뚝), 2 의상실(비취 기와, 두 겹 지붕) */
const HKH={},HKL='#2b1d3a',HKP=[['#222c50','#34467a','#4c669f','#7290c6','#b4ccee'],['#54262f','#84403e','#b0604e','#d88a66','#f8c196'],['#1b3e4a','#2a6068','#428688','#6cb4ab','#b6e6d3']],HKW=['#5a3230','#8a5242','#b87a58','#e0aa7c'],HKG=['#ffd27a','#ffe3a0','#fff3cc'];
const hkEl=(P,x,y,r,q)=>{for(let j=-r;j<=r;j++){const n=Math.round(Math.sqrt((r+.35)**2-j*j));P(x-n,y+j,n*2,1,typeof q==='function'?q(j):q)}};
/* 기와지붕: 용마루 반너비 A, 처마 반너비 W, 추녀 들림 U. 기왓골이 위에서 아래로 벌어진다 */
function hkRoof(P,cx,T,EV,A,W,U,pal){const hw=y=>{const v=clamp((y-T)/(EV-U-T),0,1);return A+(W-A)*(v*.5+v**2.3*.5)},ye=i=>Math.round(EV-U*Math.min(1,Math.abs(i+.5)/W)**3.2);
  const Q=Math.round(W);
  // 처마 밑 서까래와 그늘
  for(let i=-Q+3;i<Q-3;i++){const y=ye(i);P(cx+i,y+3,1,5,HKL);const m=((i+300)%5+5)%5;if(m===1||m===2){P(cx+i,y+4,1,3,HKW[1]);P(cx+i,y+5,1,2,m===1?'#fff0cf':'#e9c99c')}}
  for(let i=-Q-1;i<=Q;i++){const e=ye(i);for(let y=T;y<=e+1;y++){const H=hw(y),a=Math.abs(i+.5);if(a>H+1)continue;if(a>H||y===T){P(cx+i,y,1,1,HKL);continue}
      const s=(i+.5)*W/H,m=((Math.floor(s+W*5))%5+5)%5,r=((e-y)%7+7)%7,rim=H-a;let q;
      if(rim<4.2&&y>T+1)q=rim<1.2?pal[1]:rim<2.4?(i<0?pal[4]:pal[3]):rim<3.4?pal[2]:pal[0]; // 내림마루
      else{let t=[0,2,3,2,1][m];if(r===6)t=Math.max(0,t-1);else if(r===5&&m===2)t=4;if(i>W*.5&&t>1)t--;q=pal[t]}
      P(cx+i,y,1,1,q)}}
  // 수막새: 처마를 따라 동글동글
  for(let i=-Q-1;i<=Q;i++)P(cx+i,ye(i)+1,1,4,HKL);for(let k=-Math.floor(Q/5);k<=Math.floor(Q/5);k++){const i=k*5-1,y=ye(i+1);if(Math.abs(i+1)>Q-2)continue;P(cx+i-1,y+1,4,2,pal[2]);P(cx+i,y,2,4,pal[2]);P(cx+i,y+1,2,2,pal[4]);P(cx+i+1,y+2,1,1,pal[3])}
  // 추녀 끝
  for(const s of [-1,1]){const X=cx+s*(Q-1),y=EV-U;P(X-3,y-4,6,7,HKL);P(X-2,y-3,4,5,pal[2]);P(X-2,y-3,4,1,pal[4]);P(X-1,y-1,2,2,'#ffe3a0')}
  // 용마루: 흰 양성 바름과 끝 장식
  P(cx-A-3,T-5,A*2+6,7,HKL);P(cx-A-2,T-4,A*2+4,5,pal[2]);P(cx-A-2,T-4,A*2+4,1,pal[4]);P(cx-A-2,T-2,A*2+4,1,'#fff3e2');P(cx-A-2,T,A*2+4,1,pal[1]);
  for(const s of [-1,1]){const X=x=>s<0?cx-A-4+x:cx+A+3-x;for(const [x,y,n] of [[0,-9,2],[-1,-8,4],[-1,-7,5],[-1,-6,6],[-1,-5,6],[0,-4,5],[0,-3,5],[0,-2,5],[0,-1,5],[0,0,4]])P(s<0?X(x):X(x)-n+1,T+y,n,1,HKL);for(const [x,y,n,c] of [[0,-8,1,4],[0,-7,3,4],[0,-6,4,3],[0,-5,4,3],[1,-4,3,2],[1,-3,3,2],[1,-2,3,2],[1,-1,3,1]])P(s<0?X(x):X(x)-n+1,T+y,n,1,pal[c])}}
/* 문살: lit 창호지 위에 나무 살. mode 0 띠살, 1 격자, 2 만(卍)살 느낌의 네모 겹 */
function hkPaper(P,x,y,a,b,mode=0){for(let j=0;j<b;j++)P(x,y+j,a,1,j<b*.3?HKG[2]:j<b*.68?HKG[1]:HKG[0]);const W_=HKW[1];
  if(mode===0){for(let i=2;i<a-1;i+=3)P(x+i,y,1,b,W_);for(const f of [.12,.5,.86]){const Y=y+Math.round(f*b);P(x,Y-1,a,1,W_);P(x,Y+1,a,1,W_)}}
  else if(mode===1){for(let i=3;i<a;i+=4)P(x+i,y,1,b,W_);for(let j=3;j<b;j+=4)P(x,y+j,a,1,W_)}
  else if(mode===3){P(x,y+2,a,1,W_);P(x+2,y,1,3,W_);P(x+a-3,y,1,3,W_);P(x+(a>>1)-1,y,2,3,W_)}
  else{const X2=x+a-1,Y2=y+b-1;P(x+2,y,1,b,W_);P(X2-2,y,1,b,W_);P(x,y+2,a,1,W_);P(x,Y2-2,a,1,W_);P(x+2,y+(b>>1),3,1,W_);P(X2-4,y+(b>>1),3,1,W_)}}
/* 꽃: 다섯 잎 */
const hkFl=(P,x,y,a,b='#ffe9a0')=>{P(x-1,y,3,1,a);P(x,y-1,1,3,a);P(x,y,1,1,b)};
function hkHouse(o){const kind=o.shop?2:o.i===1?1:0,key=kind+'_'+o.w+'_'+o.h;if(HKH[key])return HKH[key];const w=o.w,h=o.h,M=46,c=mkc(w+M*2,h+M*2),g=c.getContext('2d');g.translate(M,M);const P=(x,y,a,b,q)=>px(g,Math.round(x),Math.round(y),a,b,q),cx=w/2,pal=HKP[kind],LN=HKL,wl=5,WW=w-wl*2,EV=25,BT=EV+9,both=f=>{f(-1);f(1)},GD=h-6;
  // 벽: 회벽
  P(wl-1,EV-4,WW+2,h-EV+3,LN);for(let y=EV-3;y<GD;y++)for(let x=0;x<WW;x++){const n=((x*17+(y>>1)*31)%29+29)%29,u=x/WW;P(wl+x,y,1,1,n===0?'#e6cfae':u>.84?'#ecd8ba':u<.08?'#fff8e6':'#f8e8cc')}
  // 아랫벽: 돌담, 널, 꽃담
  const SB=h-23;
  if(kind===0){P(wl,SB-1,WW,GD-SB+1,'#6b5f72');const S=[[0,0,9,6],[10,0,7,5],[18,0,10,6],[0,7,6,5],[7,6,9,6],[17,7,11,5],[0,13,10,4],[11,13,8,4],[20,13,8,4]],C_=['#b4a8b2','#c9bdc0','#a498a8','#d6cac6'];both(s=>S.forEach(([x,y,a,b],i)=>{const X=s<0?wl+x:w-wl-x-a,q=C_[(i*3+(s>0?1:0))%4];P(X+1,SB+y,a-2,b,q);P(X,SB+y+1,a,b-2,q);P(X+1,SB+y,a-2,1,mix(q,'#ffffff',.45));P(X+1,SB+y+b-1,a-2,1,mix(q,'#3a2c50',.3))}))}
  if(kind===1){for(let x=0;x<WW;x++)for(let y=SB;y<GD;y++){const m=x%6;P(wl+x,y,1,1,m===5?HKW[0]:m===0?HKW[3]:(y*3+x*7)%23===0?HKW[1]:HKW[2])}P(wl,SB-1,WW,1,LN);P(wl,SB,WW,2,HKW[3]);P(wl,SB+2,WW,1,HKW[0])}
  if(kind===2){P(wl,h-15,WW,GD-h+15,'#b5654e');for(let r=0;r<3;r++)for(let x=-(r%2)*4;x<WW;x+=8){const a=Math.max(0,x),b=Math.min(WW,x+7);if(b>a){P(wl+a,h-15+r*3,b-a,2,(x+r)%3?'#d08468':'#c4755c');P(wl+a,h-15+r*3,b-a,1,'#eaa888')}}P(wl,h-16,WW,1,LN)}
  // 기둥과 단청 띠
  const post=(X,y0)=>{P(X-1,y0,6,GD-y0,LN);P(X,y0,4,GD-y0,'#a8463e');P(X,y0,1,GD-y0,'#dc7c62');P(X+3,y0,1,GD-y0,'#742c34');P(X-1,GD-3,6,4,LN);P(X,GD-3,4,3,'#d6cac6');P(X,GD-3,4,1,'#f4ece4')};
  post(wl,EV);post(w-wl-4,EV);
  P(wl-1,BT-4,WW+2,7,LN);P(wl,BT-3,WW,5,'#3c8272');P(wl,BT-3,WW,1,'#74c0a2');P(wl,BT+1,WW,1,'#24564f');for(let k=0,n=Math.floor(WW/10);k<n;k++){const X=Math.round(wl+(k+.5)*WW/n);P(X-2,BT-2,4,3,'#d8504c');P(X-1,BT-2,2,3,'#ffd87a');if(k<n-1){const Z=Math.round(wl+(k+1)*WW/n);P(Z-1,BT-1,2,1,'#fff0cf')}}
  // 문: 두 짝 띠살문
  const dw=11,dt=h-37;P(cx-dw-3,dt-3,dw*2+6,GD-dt+3,LN);P(cx-dw-2,dt-2,dw*2+4,GD-dt+2,HKW[2]);P(cx-dw-2,dt-2,dw*2+4,1,HKW[3]);P(cx+dw+1,dt-1,1,GD-dt,HKW[0]);P(cx-dw,dt,dw*2,GD-dt,LN);
  both(s=>{const X=s<0?cx-dw+1:cx+1,a=dw-2;P(X,dt+1,a,GD-dt-1,HKW[1]);P(X,dt+1,1,GD-dt-1,HKW[2]);hkPaper(P,X+1,dt+2,a-2,19,kind===1?1:0);P(X+1,dt+23,a-2,GD-dt-24,HKW[2]);P(X+1,dt+23,a-2,1,HKW[3]);P(X+3,dt+25,a-6,2,HKW[0]);const R=s<0?X+a-3:X+1;P(R,dt+12,2,3,'#5a4a30');P(R,dt+12,2,1,'#ffe08a')});
  // 창문
  const wx=kind===2?26:25;both(s=>{const X=cx+s*wx;
    if(kind===0){const Y=BT+5,a=7,b=13;P(X-a-2,Y-2,a*2+4,b+4,LN);P(X-a-1,Y-1,a*2+2,b+2,HKW[2]);P(X-a-1,Y-1,a*2+2,1,HKW[3]);P(X-a,Y,a*2,b,LN);hkPaper(P,X-a+1,Y+1,a*2-2,b-2,3);
      if(s<0)rowsAt(g,X-4,Y+4,['.k.k....','.kkk....','kkkkk..k','kkkkk..k','.kkkk.kk','.kkkkkk.','.kkkkkk.','.kkkkk..'],{k:'#54384a'}); // 창가의 고양이 그림자
      else{P(X-2,Y+9,4,3,'#54384a');P(X-3,Y+8,6,1,'#54384a');P(X-2,Y+5,1,3,'#6a7a4a');P(X+1,Y+5,1,3,'#6a7a4a');P(X-3,Y+4,2,2,'#d8505c');P(X+1,Y+4,2,2,'#d8505c');P(X-1,Y+4,2,3,'#ee7a80')}}
    if(kind===1){const Y=BT+11;hkEl(P,X,Y,9,LN);hkEl(P,X,Y,8,HKW[2]);hkEl(P,X,Y,7,LN);hkEl(P,X,Y,6,j=>j<-2?HKG[2]:j<3?HKG[1]:HKG[0]);for(const k of [-3,0,3]){const n=Math.round(Math.sqrt(42-k*k));P(X+k-(k===0?1:0),Y-n,k===0?2:1,n*2+1,HKW[1])}P(X-6,Y-2,12,1,HKW[1]);P(X-6,Y+2,12,1,HKW[1])
      ;P(X-7,h-14,14,8,LN);P(X-6,h-13,12,6,'#5f86b8');P(X-6,h-13,12,1,'#a8c8ea');P(X-6,h-9,12,1,'#e8f2ff');P(X-5,h-7,10,1,'#3f6090');for(let i=0;i<6;i++)P(X-6+i*2,h-16-(i%2),2,3,i%2?'#5f9a68':'#8cc486');for(let i=0;i<3;i++)hkFl(P,X-4+i*4,h-17-(i%2)*2,['#ff9a7a','#ffd36a','#ff9ab8'][i],i===1?'#d86a3a':'#fff3c0')}
    if(kind===2){const Y=BT+5,a=8,b=20;P(X-a-2,Y-2,a*2+4,b+4,LN);P(X-a-1,Y-1,a*2+2,b+2,HKW[2]);P(X-a-1,Y-1,a*2+2,1,HKW[3]);P(X-a,Y,a*2,b,LN);for(let j=1;j<b-1;j++)P(X-a+1,Y+j,a*2-2,1,j<7?HKG[2]:j<13?HKG[1]:HKG[0]);
      const R_=s<0?['....kk....','...wwww...','.PPPwwPPP.','PPPPwwPPPP','PlPPrPPPlP','lwPPrPPPwl','...RrRR...','..RRrRRR..','..RRRRRR..','.RRRRRRRR.','.RRrRRrRR.','.RRrRRrRR.','RRRrRRrRRR','RRRRRRRRRR','gGgGgGgGgG']:['....kk....','...wwww...','.JJJwwJJJ.','JJJJwwJJJJ','JjJJyJJJjJ','wwJJyJJJww','..VVyVVV..','..VVVVVV..','..VVVVVV..','..VVvvVV..','..VVvvVV..','..VVvvVV..','..VVvvVV..','..VVvvVV..','..wwppww..'];rowsAt(g,X-5,Y+3,R_,{k:'#7a5a4a',w:'#ffffff',P:'#ff9db4',l:'#ffd0dc',r:'#a82c48',R:'#e0566c',g:'#ffd87a',G:'#fff0b8',J:'#6aa8d8',j:'#a8d4f0',y:'#ffd87a',V:'#5a5aa0',v:'#40407c',p:'#ffe3a0'});P(X-a+1,Y+b-2,a*2-2,1,HKW[2])}});
  // 기단과 댓돌, 고무신
  P(1,GD-1,w-2,8,LN);P(2,GD,w-4,3,'#cabfc6');P(2,GD,w-4,1,'#ece4e4');P(2,GD+3,w-4,3,'#9a8ea2');for(let x=9;x<w-4;x+=12){P(x,GD+1,1,2,'#a89cae');P(x+5,GD+3,1,3,'#7c7088')}
  P(cx-12,GD+1,24,6,LN);P(cx-11,GD+1,22,3,'#e4dad8');P(cx-11,GD+1,22,1,'#ffffff');P(cx-11,GD+4,22,2,'#aca0ae');
  if(kind!==2)both(s=>{const X=s<0?cx-6:cx+2;P(X,GD-1,4,4,LN);P(X+1,GD-1,2,3,kind?'#ffffff':s<0?'#ff9db4':'#ff9db4');P(X+1,GD,2,1,'#6a4058')});
  // 굴뚝: 기와를 켜켜이 쌓은 몸통
  if(kind===1){const X=cx+17,Y=-20;P(X-1,Y,12,30,LN);for(let y=0;y<29;y++)P(X,Y+1+y,10,1,y%5===4?'#5a3a48':y%5===0?'#f0c8a4':'#cc8a6a');for(let y=0;y<29;y++)P(X+8,Y+1+y,2,1,y%5===4?'#4a2c3c':'#a4644e');P(X-3,Y-4,16,5,LN);P(X-2,Y-3,14,3,pal[2]);P(X-2,Y-3,14,1,pal[4]);P(X+2,Y-8,6,5,LN);P(X+3,Y-7,4,3,pal[3]);c.S=[X+5,Y-10]}
  // 지붕
  const W=cx+9;
  if(kind===2){hkRoof(P,cx,3,EV,cx-14,W,5,pal);const uy=-14;P(cx-22,uy,44,14,LN);P(cx-21,uy+1,42,12,'#a8463e');P(cx-21,uy+6,42,2,'#3c8272');for(let k=0;k<4;k++){const X=cx-20+k*10;P(X,uy+7,9,7,LN);P(X+1,uy+8,7,5,HKG[1]);P(X+1,uy+8,7,1,HKG[2]);P(X+3,uy+8,1,5,HKW[1]);P(X+5,uy+8,1,5,HKW[1])}hkRoof(P,cx,-33,-17,14,32,4,pal)}
  else hkRoof(P,cx,-13,EV,kind?18:20,W,5,pal);
  // 지붕 앞 장식
  if(kind===1){ // 합각: 꽃살 둥근 창
    for(let y=0;y<17;y++){const n=Math.round(1+y*.95+y*y*.012);P(cx-n-3,-8+y,n*2+6,1,LN);P(cx-n-2,-8+y,n*2+4,1,pal[3]);P(cx-n-2,-8+y,2,1,pal[4]);P(cx+n,-8+y,2,1,pal[2]);if(y>4){const k=n-1;P(cx-k,-8+y,k*2,1,LN);if(y<16)P(cx-k+1,-8+y,k*2-2,1,'#f8e8cc')}}P(cx-22,9,44,4,LN);P(cx-21,10,42,2,'#3c8272');P(cx-21,10,42,1,'#74c0a2');for(let x=-18;x<=18;x+=6)P(cx+x-1,10,2,2,'#ffd87a');
    hkEl(P,cx,4,4,LN);hkEl(P,cx,4,3,HKG[1]);P(cx-1,1,2,7,'#d8504c');P(cx-4,4,8,1,'#d8504c');P(cx-1,4,2,1,'#fff0cf');P(cx-2,-12,4,5,LN);P(cx-1,-11,2,3,'#ffe3a0')}
  if(kind===2){P(cx-15,3,30,19,LN);P(cx-14,4,28,17,'#b8783e');P(cx-14,4,28,1,'#ffdf9a');P(cx-14,20,28,1,'#7a4630');P(cx-12,6,24,13,'#2c2a52');rowsAt(g,cx-8,7,['.......ooo......','.........oo.....','........oo......','.......oo.......','.....oooooo.....','...ooo....ooo...','.ooo........ooo.','oooooooooooooooo'],{o:'#ffe3a0'});for(const x of [-13,12])for(const y of [5,19])P(cx+x-(x>0?1:0),y-(y>9?1:0),2,2,'#ffe3a0')}
  c.L=[[Math.round(cx-W+4),EV+4,0],[Math.round(cx+W-5),EV+4,1]];c.K=kind;c.M=M;return HKH[key]=c}
/* 처마 끝 청사초롱: 바람에 살랑거린다. 모양은 0 청홍 초롱, 1 둥근 감빛 등, 2 분홍 연꽃 등 */
const HKB={};function hkLan(k){if(HKB[k])return HKB[k];const c=mkc(15,30),g=c.getContext('2d'),P=(x,y,a,b,q)=>px(g,x,y,a,b,q),L=HKL;P(7,0,1,5,'#d8b070');
  if(k===0){P(3,4,9,3,L);P(4,5,7,1,'#ffd87a');P(2,6,11,15,L);for(let y=0;y<13;y++){const a=y<7;for(let x=0;x<9;x++){const d=Math.abs(x-4);P(3+x,7+y,1,1,a?(d<2?'#ff9a7e':d<4?'#ee5e54':'#b8384a'):(d<2?'#9ad2ff':d<4?'#5a94dc':'#3a62ac'))}}P(3,13,9,1,'#fff0c4');P(5,9,5,2,'#ffe0b0');P(3,20,9,3,L);P(4,21,7,1,'#ffd87a')}
  else{const C_=k===1?['#c85a2c','#f0923e','#ffc065','#ffe9ae']:['#b84470','#ee7a9c','#ffb0c4','#fff0d8'];P(4,4,7,3,L);P(5,5,5,1,'#8a5a3a');for(let y=0;y<15;y++){const n=Math.round(Math.sqrt(1-((y-7)/7.8)**2)*6.4);P(7-n-1,6+y,n*2+3,1,L);if(y>0&&y<14)for(let x=-n;x<=n;x++){const d=Math.abs(x)/6.5+Math.abs(y-8)/16;P(7+x,6+y,1,1,d<.3?C_[3]:d<.6?C_[2]:d<.92?C_[1]:C_[0])}}for(const y of [10,16])for(let x=-5;x<=5;x++)P(7+x,y,1,1,C_[1]);P(4,20,7,3,L);P(5,21,5,1,'#8a5a3a')}
  P(7,23,1,2,L);P(6,24,3,4,L);P(7,24,1,5,k===0?'#ff8a7a':'#ffd87a');return HKB[k]=c}
function hkHang(g,x,y,k,t,q){const s=Math.sin(t/900+q*1.9+x),b=hkLan(k);for(let j=0;j<30;j+=5)g.drawImage(b,0,j,15,5,x-7+Math.round(s*j/22),y+j,15,5);glow(g,x,y+14,17,k===1?'#ffb45c':k===2?'#ff9ab8':'#ffb07a',.2+Math.sin(t/420+q)*.03)}
{const base=DRAW.house;DRAW.house=(g,o,t)=>{if(o.k!==1)return base(g,o,t);const c=hkHouse(o);g.drawImage(c,-c.M,-c.M);for(const [x,y,q] of c.L)hkHang(g,x,y,c.K,t,q);
  if(c.S)for(let i=0;i<3;i++){const s=(t/3000+i/3)%1,r=2+Math.round(s*3);g.globalAlpha=.45*(1-s);ovl(g,Math.round(c.S[0]+Math.sin(s*5+i)*2+s*4),Math.round(c.S[1]-s*15),r,r,'#f4e8ff');g.globalAlpha=1}}}

/* ---------- 씨앗 가게 ---------- 기와를 얹은 장터 좌판: 붉은 기둥, 물결 천, 초롱, 조각보를 깐 진열대 */
let hkSt=null;function hkStall(V){if(hkSt)return hkSt;const c=mkc(96,112),g=c.getContext('2d'),LN=HKL,P=(x,y,a,b,q)=>px(g,x,y,a,b,q),pal=['#4a2638','#6e3a4e','#965668','#c08088','#f0bcb0'];g.translate(18,48);
  for(const x of [1,54]){P(x-1,-16,7,50,LN);P(x,-16,5,50,'#a8463e');P(x,-16,1,50,'#dc7c62');P(x+4,-16,1,50,'#742c34')}
  // 천: 다섯 폭, 가운데 초승달과 꽃
  for(let i=0;i<5;i++){const X=6+Math.round(i*9.6),n=Math.round((i+1)*9.6)-Math.round(i*9.6),q=i%2?['#fff0d4','#fffaf0','#e0c8a8']:['#e07a3a','#ffa860','#ac4c28'];P(X-1,-12,n+2,14,LN);P(X,-12,n,12,q[0]);P(X,-12,1,12,q[1]);P(X+n-1,-12,1,12,q[2]);P(X,-12,n,3,q[2]);const m=X+(n>>1);if(i%2)hkFl(P,m,-4,'#e07a3a','#ffd87a');else{P(m-1,-6,2,1,'#fff0c4');P(m-2,-5,2,3,'#fff0c4');P(m-1,-2,2,1,'#fff0c4')}}
  hkRoof(P,30,-34,-15,22,39,5,pal);
  // 간판: 새싹
  P(20,-33,20,17,LN);P(21,-32,18,15,'#b8783e');P(21,-32,18,1,'#ffdf9a');P(21,-18,18,1,'#7a4630');P(23,-30,14,11,'#fff3dc');P(29,-25,2,5,'#4f8a4a');P(25,-28,4,3,'#7cc06a');P(26,-27,3,3,'#5fa455');P(31,-28,4,3,'#7cc06a');P(31,-27,3,3,'#5fa455');P(27,-21,6,1,'#a06c46');
  // 진열대
  P(-4,28,68,30,LN);P(-3,29,66,28,HKW[1]);for(let x=-3;x<63;x+=6){P(x,33,1,24,HKW[2]);P(x+5,33,1,24,HKW[0])}P(-5,27,70,6,LN);P(-4,28,68,4,HKW[2]);P(-4,28,68,1,'#ffd6a4');P(-4,31,68,1,HKW[0]);
  // 조각보
  for(let i=0;i<11;i++){const X=-3+i*6,q=['#e0566c','#ffd87a','#6aa8d8','#fff0d4','#74b48a'][i%5];P(X,32,6,3,q);P(X,32,6,1,mix(q,'#ffffff',.4));P(X+1,35,4,1,q);P(X+2,36,2,1,mix(q,'#3a1c40',.25))}
  for(const [i,s] of V.seeds.concat(V.snack).slice(0,3).entries()){const X=4+i*18;P(X-1,38,18,18,LN);P(X,39,16,16,'#6a4038');P(X+1,39,14,10,'#4a2c3a');P(X,49,16,6,'#d8a468');for(let k=0;k<16;k+=4){P(X+k,49,2,2,'#f6cf92');P(X+k+2,51,2,2,'#f6cf92');P(X+k,53,2,2,'#b88048')}P(X,49,16,1,'#ffe2b0');icon(g,s,X+4,40)}
  // 발치: 호박과 돌
  for(const s of [0,1]){const X=s?60:-9;P(X,49,11,9,LN);P(X-1,51,13,6,LN);P(X,51,11,5,'#e8863a');P(X+1,50,9,7,'#e8863a');P(X+2,50,2,7,'#ffb460');P(X+7,50,1,7,'#b8582a');P(X+5,50,1,7,'#c86a30');P(X+4,47,3,3,LN);P(X+5,47,1,3,'#7cb06a')}
  return hkSt=c}
{const base=DRAW.stall;DRAW.stall=(g,o,t)=>{if(o.k!==1)return base(g,o,t);g.drawImage(hkStall(VIL[1]),-18,-48);g.save();g.beginPath();g.rect(7,2,46,25);g.clip();drawChar(g,sprite(VLOOK[1][2]),30,40,1,t,{noShadow:1});g.restore();hkHang(g,-5,-13,1,t,2);hkHang(g,65,-13,1,t,3)}}
