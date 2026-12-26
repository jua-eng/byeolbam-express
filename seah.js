/* ===== 바다마을 집과 가게 ===== 바다에서 떠밀려 온 것으로 지은 집들. 한 번 그려 두고 연기와 깃발, 갈매기, 물방울만 움직인다
   집은 0 돌담집(가리비 지붕), 1 모퉁이 집(뒤집은 배 지붕, 굴뚝), 2 의상실(소라 지붕) */
const SEH={},SEL='#3b3258',SEW=['#7a4c3c','#a97050','#d09a70','#f2c89a'],SEG=['#5fb4d8','#8fd4ec','#c8f0fa'];
/* 조개껍데기, 불가사리, 밧줄 */
const seShl=(P,x,y,c)=>{const d=mix(c,'#5a3050',.45),l=mix(c,'#ffffff',.55);P(x-2,y-3,5,1,d);P(x-3,y-2,7,2,d);P(x-2,y,5,1,d);P(x-1,y+1,3,1,d);P(x-2,y-2,5,2,c);P(x-1,y,3,1,c);P(x,y-2,1,3,l);P(x-2,y-2,1,1,l);P(x+2,y-2,1,1,l)};
const seStar=(P,x,y,c='#ff9a5c')=>{const d=mix(c,'#5a2a3a',.5),l=mix(c,'#ffffff',.5);P(x-1,y-5,3,3,d);P(x-5,y-2,11,3,d);P(x-4,y+1,9,1,d);P(x-4,y+2,4,3,d);P(x+1,y+2,4,3,d);P(x,y-4,1,3,c);P(x-4,y-1,9,1,c);P(x-2,y-2,5,4,c);P(x-3,y+2,2,2,c);P(x+2,y+2,2,2,c);P(x,y-2,1,2,l);P(x-2,y,1,1,l);P(x+2,y,1,1,l)};
const seBuoy=(P,x,y,r=6)=>{for(let j=-r-1;j<=r+1;j++)for(let i=-r-1;i<=r+1;i++){const d=Math.hypot(i,j);if(d<=r+.6&&d>=r-3.4)P(x+i,y+j,1,1,d>r-.3||d<r-2.6?SEL:(Math.abs(i)<2||Math.abs(j)<2)?'#e8545e':'#fffaf2')}};
/* 밧줄에 꿴 부표: x0에서 x1까지 늘어진다 */
const seRope=(P,x0,x1,y,s,n)=>{const f=u=>Math.round(y+Math.sin(u*Math.PI)*s);for(let x=x0;x<=x1;x++){const v=f((x-x0)/(x1-x0));P(x,v,1,2,x%3?'#e8cf9c':'#b8925c')}for(let i=1;i<n;i++){const x=Math.round(x0+(x1-x0)*i/n),v=f(i/n)+1,c=['#ff8a7a','#ffe08a','#7ad0e0'][i%3];P(x-2,v,5,5,SEL);P(x-1,v-1,3,7,SEL);P(x-1,v+1,3,3,c);P(x-1,v+1,1,1,'#ffffff')}};
function seHouse(o){const kind=o.shop?2:o.i===1?1:0,key=kind+'_'+o.w+'_'+o.h;if(SEH[key])return SEH[key];const w=o.w,h=o.h,M=46,c=mkc(w+M*2,h+M*2),g=c.getContext('2d');g.translate(M,M);const P=(x,y,a,b,q)=>px(g,Math.round(x),Math.round(y),a,b,q),cx=w/2,LN=SEL,wl=5,WW=w-wl*2,EV=25,W=cx+8,GD=h-4,both=f=>{f(-1);f(1)};
  // 벽
  P(wl-1,EV-4,WW+2,h-EV+3,LN);
  for(let y=EV-3;y<GD;y++)for(let x=0;x<WW;x++){const u=x/WW,n=((x*17+(y>>1)*31)%31+31)%31;let q;
    if(kind===1){const d=(y-EV+30)%6;q=d===5?'#6fa4ae':d===0?'#d4f2ee':n===4?'#a0d0d0':'#b4dedc';if(u>.86)q=mix(q,'#3b5a80',.16)}else q=n===0?'#ead9c8':u>.86?'#e6dade':u<.08?'#ffffff':'#fdf6ea';P(wl+x,y,1,1,q)}
  // 처마 그늘
  for(let j=0;j<4;j++)P(wl,EV+4+j,WW,1,`rgba(70,60,120,${.28-j*.06})`);
  // 아랫벽: 둥근 바닷돌 / 말뚝 / 조개를 박은 띠
  if(kind===0){const SB=h-22;P(wl,SB-1,WW,GD-SB+1,'#9a8c98');const S=[[0,1,9,6],[9,0,8,7],[17,2,9,6],[0,7,7,6],[7,8,10,5],[17,8,8,6],[0,13,9,5],[9,13,8,5],[17,14,9,4]],C_=['#cdbfc4','#e6dad2','#b8adbe','#d8c4b8'];both(s=>S.forEach(([x,y,a,b],i)=>{const X=s<0?wl+x:w-wl-x-a,q=C_[(i*3+(s>0?2:0))%4],B=Math.min(b,GD-SB-y);if(B<2)return;P(X+1,SB+y,a-2,B,q);P(X,SB+y+1,a,B-2,q);P(X+1,SB+y,a-3,1,mix(q,'#ffffff',.6));P(X,SB+y+1,1,B-2,mix(q,'#ffffff',.35));P(X+1,SB+y+B-1,a-2,1,mix(q,'#4a3a68',.3))}))}
  if(kind===2){P(wl,h-13,WW,9,'#f0d6b0');P(wl,h-13,WW,1,'#ffeccc');P(wl,h-14,WW,1,LN);for(let i=0;i<4;i++)both(s=>{const X=cx+s*(16+i*6.6);if(Math.abs(X-cx)<WW/2-3)seShl(P,Math.round(X),h-8,['#ff9fae','#ffd28a','#a8dce8','#d0b4ec'][i])})}
  // 모서리 기둥: 표백된 유목, 밧줄을 감았다
  both(s=>{const X=s<0?wl:w-wl-4;P(X-1,EV,6,GD-EV,LN);P(X,EV,4,GD-EV,kind===1?'#fffaf0':SEW[2]);P(X,EV,1,GD-EV,kind===1?'#ffffff':SEW[3]);P(X+3,EV,1,GD-EV,kind===1?'#c8d4dc':SEW[1]);for(const y of [EV+12,h-17]){P(X-1,y-1,6,6,LN);for(let j=0;j<4;j++)P(X-1,y+j,6,1,j%2?'#c49a62':'#f4dca8')}});
  // 문
  const D=[['#24707e','#3c9aa8','#8ad4d8'],['#a03a48','#d85a62','#ff9a94'],['#2c4a86','#4a74b8','#8cb4e8']][kind],dw=9,dt=h-37,arch=(q,y0,col)=>{for(let y=y0;y<GD;y++){const k=y<y0+q?Math.round(Math.sqrt(1-((y0+q-y-.5)/q)**2)*q):q;if(k>0)P(cx-k,y,k*2,1,col)}};
  arch(dw+3,dt-3,LN);arch(dw+2,dt-2,'#fffaf0');arch(dw+1,dt-1,'#d8c4b4');arch(dw,dt,LN);arch(dw-1,dt+1,D[1]);for(let y=dt+6;y<GD;y++)for(const x of [-5,0,4])P(cx+x,y,1,1,D[0]);for(let y=dt+6;y<GD;y++){P(cx-dw+1,y,1,1,D[2]);P(cx+dw-2,y,1,1,D[0])}
  {const y=dt+10;for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++){const d=Math.hypot(i,j);if(d<5.4)P(cx-.5+i,y+j,1,1,d>4.4?LN:d>3.3?'#ffd98a':i+j<-2?SEG[2]:i+j<2?SEG[1]:SEG[0])}P(cx-5,h-15,10,1,D[0]);P(cx+4,h-18,2,3,'#ffd98a');P(cx+4,h-18,1,1,'#fffbe0')}
  // 발판: 나무 널
  P(cx-15,GD-1,30,6,LN);P(cx-14,GD,28,2,SEW[3]);P(cx-14,GD+2,28,2,SEW[1]);for(const x of [-8,-1,6])P(cx+x,GD,1,4,SEW[0]);
  // 창문
  const wx=kind===2?26:24;both(s=>{const X=Math.round(cx+s*wx);
    const glass=(x,y,a,b)=>{for(let j=0;j<b;j++)for(let i=0;i<a;i++){const z=(i+j)%(a+4);P(x+i,y+j,1,1,z===3||z===4?'#ffffff':j<b*.35?SEG[0]:j<b*.7?SEG[1]:SEG[2])}};
    if(kind===0){const Y=EV+10,a=7,b=14;P(X-a-1,Y-2,a*2+2,b+3,LN);P(X-a,Y-1,a*2,b+1,'#ffffff');P(X-a+1,Y,a*2-2,b-1,LN);glass(X-a+2,Y+1,a*2-4,b-3);P(X-1,Y,2,b-1,'#ffffff');P(X-a+1,Y+6,a*2-2,1,'#ffffff');
      for(let y=1;y<b-2;y++){const q=y<5?3:2;P(X-a+2,Y+y,q,1,y%3===2?'#f0a0a0':'#ffc8bc');P(X+a-2-q,Y+y,q,1,y%3===2?'#f0a0a0':'#ffc8bc')}
      both(z=>{const S=z<0?X-a-6:X+a+1;P(S,Y-1,5,b+1,LN);const E=S+(z<0?1:0);P(E,Y,4,b-1,'#5ab0bc');P(E,Y,4,1,'#a4e0e0');P(E,Y,1,b-1,'#a4e0e0');for(const y of [3,6,9])P(E+1,Y+y,2,1,'#2c7886')});
      const q=a+3,y=Y+b+1;P(X-q-1,y,q*2+2,6,LN);P(X-q,y+1,q*2,4,'#f6efe0');P(X-q,y+1,q*2,1,'#ffffff');P(X-q,y+4,q*2,1,'#cfc0c0');P(X-q,y+2,q*2,1,'#5ab0bc');for(let i=0;i<q;i++)P(X-q+i*2,y-2+(i%2),2,3-(i%2),i%2?'#5fa870':'#90cc88');for(let i=0;i<4;i++){const fx=X-q+3+i*5,c=['#ff8a9c','#ffffff','#ffd36a'][(i+(s>0?1:0))%3];P(fx-1,y-3+(i%2),3,1,c);P(fx,y-4+(i%2),1,3,c);P(fx,y-3+(i%2),1,1,c==='#ffd36a'?'#e88a3a':'#ffd36a')}}
    if(kind===1){const Y=EV+17,R=9;for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const d=Math.hypot(i,j);if(d<R+.4)P(X+i,Y+j,1,1,d>R-.6?LN:d>R-2.6?(i+j<-3?'#ffe9a8':i+j>5?'#b8803a':'#e8b456'):d>R-3.4?LN:i-j>-2&&i-j<1&&d<5?'#ffffff':j<-1?SEG[0]:j<2?SEG[1]:SEG[2])}for(let k=0;k<8;k++){const a=(k+.5)/8*TAU;P(X-.5+Math.cos(a)*7.4+.5,Y-.5+Math.sin(a)*7.4+.5,1,1,'#7a5230')}
      // 창 밑: 왼쪽은 구명 튜브, 오른쪽은 닻
      if(s<0)seBuoy(P,X,h-14,6);else rowsAt(g,X-6,h-21,['.....kkk.....','....kaaak....','....kakak....','.....kkk.....','..kkkkakkkk..','..kaaaaaaak..','..kkkkakkkk..','.kk..kak..kk.','kaak.kak.kaak','kaakkkakkkaak','.kaaakakaaak.','..kkaaaaakk..','....kkkkk....'],{k:LN,a:'#8ca0c0'})}
    if(kind===2){const Y=EV+18,a=9,b=20;P(X-a-1,Y-1,a*2+2,b+2,LN);P(X-a,Y,a*2,b,'#ffffff');P(X-a+1,Y+1,a*2-2,b-2,LN);for(let y=2;y<b-2;y++)P(X-a+2,Y+y,a*2-4,1,y<b*.5?'#d8f4fa':'#f4fbf4');
      const R_=s<0?['....kk....','...WWWW...','.wBWrrWBw.','wwwBrrBwww','ww.wwww.ww','...wwww...','...yyyy...','..BBBBBB..','..BBbBBb..','.BBBbBBbB.','.WWWWWWWW.','BBBbBBBbBB','....kk....','...kkkk...']:['....kk....','..RwwwwR..','.RRwRRwRR.','RwwwRRwwwR','RR.wwww.RR','...RRRR...','...wwww...','...RRRR...','..NNNNNN..','..NNNNNN..','..NNnnNN..','..NN..NN..','....kk....','...kkkk...'];rowsAt(g,X-5,Y+3,R_,{k:'#8a6a58',w:'#ffffff',W:'#ffffff',B:'#5a86d0',b:'#3f66ac',r:'#e8545e',y:'#ffd36a',R:'#f0707a',N:'#3a4c88',n:'#2a3868'});for(const z of [-1,1])P(z<0?X-a+2:X+a-3,Y+2,1,b-4,'#ffffff');
      P(X-a-2,Y+b,a*2+4,3,LN);P(X-a-1,Y+b,a*2+2,2,SEW[2]);P(X-a-1,Y+b,a*2+2,1,SEW[3])}});
  // 굴뚝: 배에서 떼어 온 굴뚝
  if(kind===1){const X=cx+19,Y=-24;P(X-1,Y,12,34,LN);for(let y=0;y<33;y++){const q=y<4?'#4a4a68':y<11?'#e8545e':y<14?'#ffffff':'#f0c860';P(X,Y+1+y,10,1,q);P(X+1,Y+1+y,2,1,mix(q,'#ffffff',.45));P(X+8,Y+1+y,2,1,mix(q,'#3b3258',.28))}P(X-2,Y-3,14,4,LN);P(X-1,Y-2,12,2,'#6a6a8c');P(X-1,Y-2,12,1,'#a4a8c8');c.S=[X+5,Y-6]}
  // 지붕
  if(kind===0){ // 가리비: 아래 가운데에서 부챗살이 퍼진다
    const R=44,N=13,by=EV+3;for(let y=by-R-4;y<=by;y++)for(let i=-Math.ceil(W)-4;i<=W+4;i++){const X=(i+.5)/(W/R),dy=by-y+.5,d=Math.hypot(X,dy),a=Math.atan2(X,dy)/(Math.PI/2),v=(a+1)/2*N,k=Math.floor(clamp(v,0,N-.001)),m=(v-k)*2-1,e=R-2.4+2.6*Math.sqrt(Math.max(0,1-m*m));if(d>e+1)continue;if(d>e){P(cx+i,y,1,1,LN);continue}
      const u=d/R,band=Math.floor((u+.02)*7.2)%2,P_=['#a44a64','#dc7488','#f69aa2','#ffc0b8','#ffe4d4'];let t=Math.abs(m)>.8&&u>.2?0:m<-.35?3:m<.3?(u>.5&&m<0?4:3):m<.6?2:1;if(band&&t>1)t--;if(i>W*.6&&t>1)t--;if(d<7)t=2;P(cx+i,y,1,1,P_[t])}
    // 처마: 흰 널과 진주
    P(cx-W-2,EV+1,W*2+4,6,LN);P(cx-W-1,EV+2,W*2+2,4,'#fff6ea');P(cx-W-1,EV+2,W*2+2,1,'#ffffff');P(cx-W-1,EV+5,W*2+2,1,'#d8c4c8');for(let i=0;i<11;i++){const X=Math.round(cx-W+4+i*(W*2-8)/10);P(X-1,EV+3,3,2,'#c8b4d0');P(X-1,EV+2,2,2,'#ffffff');P(X,EV+4,2,1,'#e8dcf0')}
    // 이음매의 귀와 불가사리
    for(let j=0;j<8;j++){const q=Math.round(12*Math.sqrt(1-((7-j)/8)**2));P(cx-q-1,EV-7+j,q*2+2,1,LN);if(j)P(cx-q+1,EV-7+j,q*2-2,1,j<3?'#fff2d8':'#ffd9a8')}seStar(P,Math.round(cx),EV-3)}
  if(kind===1){ // 뒤집은 배: 용골이 위로, 뱃전이 처마
    const T=-15,Hh=EV+3-T,hw=y=>{const v=clamp((y-T+1)/Hh,0,1);return (W+2)*(1-(1-v)**2.7)**.62};for(let y=T;y<=EV+3;y++){const H=hw(y),q=Math.ceil(H);for(let i=-q;i<q;i++){const a=Math.abs(i+.5);if(a>H)continue;if(a>H-1||y===T){P(cx+i,y,1,1,LN);continue}
        const u=a/(W+2),s=(EV+3-y)+u*u*5,r=Math.floor(s/6),d=s-r*6,C_=r<1?['#8a2c3e','#d84c58','#ff8a88']:r===1?['#c4b8c0','#fff8ec','#ffffff']:['#2a5480','#4482b4','#7ab8dc'],e=i<-W*.25;let c_=d<1?C_[0]:d>4.6?C_[2]:C_[1];if(i>W*.55)c_=mix(c_,'#2c2458',.16);if(r>1&&((i+400+r*11)%22===0)&&d>=1)c_=C_[0];if(e&&d>3.6&&r>1)c_=C_[2];P(cx+i,y,1,1,c_)}}
    P(cx-15,T-3,30,5,LN);P(cx-14,T-2,28,3,SEW[2]);P(cx-14,T-2,28,1,SEW[3]);P(cx-14,T,28,1,SEW[1]);
    P(cx-W-4,EV+2,W*2+8,5,LN);P(cx-W-3,EV+3,W*2+6,3,SEW[2]);P(cx-W-3,EV+3,W*2+6,1,SEW[3]);P(cx-W-3,EV+5,W*2+6,1,SEW[1]);
    // 뱃머리의 둥근 창과 이름표
    const Y=3;for(let j=-8;j<=8;j++)for(let i=-8;i<=8;i++){const d=Math.hypot(i,j);if(d<8.4)P(cx-.5+i,Y+j,1,1,d>7.3?LN:d>5.2?(i+j<-3?'#ffe9a8':i+j>4?'#b8803a':'#e8b456'):d>4.3?LN:i-j>-2&&i-j<1?'#ffffff':j<0?SEG[0]:SEG[1])}}
  if(kind===2){ // 소라: 위로 갈수록 작아지는 층이 한쪽으로 감긴다
    const L_=[[EV+2,W+1,15],[EV-10,W-9,14],[EV-21,W-20,12],[EV-31,W-29,10],[EV-39,W-36,8],[EV-45,5,6]],P_=['#8a5a86','#c48ab8','#e8b4d0','#ffd8e0','#fff2ec'];
    for(const [k,[y0,a,b]] of [...L_].entries().toArray().reverse()){for(let i=-Math.ceil(a);i<a;i++){const u=(i+.5)/a;if(Math.abs(u)>=1)continue;const n=Math.sqrt(1-Math.abs(u)**2.6),yt=Math.round(y0-b*n+u*1.5*(k>0)),yb=Math.round(y0+(1-u*u)*2+u*1.5*(k>0));P(cx+i,yt-1,1,yb-yt+3,LN);for(let y=yt;y<=yb;y++){const v=(y-yt)/Math.max(1,yb-yt);let t=v<.18?4:v<.42?3:v<.72?2:1;if(u>.5&&t>1)t--;if(((i+k*5+200)%10<2)&&v>.3&&v<.8)t=Math.max(0,t-1);P(cx+i,y,1,1,P_[t])}}for(const s of [-1,1])P(cx+s*(a-1)-(s>0?1:0),y0-2,2,4,LN)}
    // 줄무늬 차양
    const y=EV+3,x0=wl-5,n=11,S=(w-x0*2)/n;P(x0-1,y-1,w-x0*2+2,12,LN);for(let k=0;k<n;k++){const X=Math.round(x0+k*S),m=Math.round(x0+(k+1)*S)-X,q=k%2?['#ffffff','#dcdcec','#ffffff']:['#4a74b8','#34548c','#7ca4e0'];P(X,y,m,9,q[0]);P(X,y,1,9,q[2]);P(X+m-1,y,1,9,q[1]);P(X,y,m,1,q[1]);P(X,y+9,m,1,LN);P(X+1,y+9,m-2,2,q[0]);P(X+1,y+11,m-2,1,LN)}
    // 간판
    const Y=EV-18;P(cx-14,Y-1,28,19,LN);P(cx-13,Y,26,17,SEW[2]);P(cx-13,Y,26,1,SEW[3]);P(cx-13,Y+16,26,1,SEW[0]);P(cx-11,Y+2,22,13,'#fffaf0');rowsAt(g,cx-8,Y+3,['.......ooo......','.........oo.....','........oo......','.......oo.......','.....oooooo.....','...ooo....ooo...','.ooo........ooo.','oooooooooooooooo'],{o:'#3f66ac'});both(s=>seShl(P,Math.round(cx+s*14),Y+17,s<0?'#ff9fae':'#ffd28a'))}
  // 발치: 모래 둔덕과 조개, 갯풀
  both(s=>{const X=x=>s<0?x:w-1-x;for(let i=-9;i<9;i++){const n=Math.round(4*Math.sqrt(1-((i+.5)/9.5)**2));P(X(3+i),h-n,1,n+1,'#f6deae');P(X(3+i),h-n,1,1,'#fff2d2')}for(let i=0;i<5;i++){const n=5+(i*5)%5;P(X(-4+i*2),h-n-1,1,n,i%2?'#6aa878':'#9ccc8c')}seShl(P,X(7),h-3,s<0?'#ffb08a':'#b8a4ec')});
  c.K=kind;c.M=M;return SEH[key]=c}
/* 지붕에 앉은 갈매기: 가끔 고개를 돌리고 눈을 깜빡인다 */
function seBird(g,x,y,t){const f=t%7000<3500?1:-1,P=(a,b,n,h,c)=>px(g,f>0?x+a:x-a-n+1,y+b,n,h,c),K='#3b3258';P(-7,-6,12,6,K);P(-8,-6,2,3,K);P(-5,-7,8,1,K);P(1,-12,7,7,K);P(2,-13,5,1,K);P(-5,-6,9,5,'#ffffff');P(-7,-5,7,3,'#a8b8d0');P(-7,-5,6,1,'#c8d6e8');P(2,-12,5,6,'#ffffff');P(8,-10,3,2,'#ffa63c');P(8,-9,2,1,'#e07a2c');if(t%3100<130)P(5,-9,2,1,K);else P(5,-10,1,2,K);P(4,-8,1,1,'#ffc0c0');P(-2,0,1,2,'#ffa63c');P(1,0,1,2,'#ffa63c')}
{const base=DRAW.house;DRAW.house=(g,o,t)=>{if(o.k!==2)return base(g,o,t);const c=seHouse(o),cx=o.w/2;
  if(c.K===2){const y=-36;px(g,cx-1,y-6,2,18,SEL);for(let i=0;i<13;i++){const d=Math.round(Math.sin(t/260-i*.5)*1.2*(i/12)),n=Math.round(8*(1-i/13));px(g,cx+1+i,y-6+d+Math.round((8-n)/2)-1,1,n+2,SEL);if(n>0)px(g,cx+1+i,y-6+d+Math.round((8-n)/2),1,n,i<4?'#fffaf0':'#e8545e')}}
  g.drawImage(c,-c.M,-c.M);if(c.K===0)seBird(g,Math.round(cx+22),-6,t+o.x*7);
  if(c.S)for(let i=0;i<3;i++){const s=(t/2900+i/3)%1,r=2+Math.round(s*3);g.globalAlpha=.7*(1-s);ovl(g,Math.round(c.S[0]+Math.sin(s*5+i)*2+s*5),Math.round(c.S[1]-s*15),r,r,'#ffffff');g.globalAlpha=1}}}

/* ---------- 씨앗 가게 ---------- 야자잎 지붕의 바닷가 매대: 대나무 기둥, 부표 밧줄, 불가사리 간판 */
let seSt=null;function seStall(V){if(seSt)return seSt;const c=mkc(96,112),g=c.getContext('2d'),LN=SEL,P=(x,y,a,b,q)=>px(g,x,y,a,b,q);g.translate(18,48);
  for(const x of [1,54]){P(x-1,-16,7,50,LN);P(x,-16,5,50,'#d8b868');P(x,-16,1,50,'#fae6a4');P(x+4,-16,1,50,'#a88440');for(let y=-10;y<30;y+=9){P(x-1,y,7,2,'#a88440');P(x,y,4,1,'#fff0bc')}}
  // 야자잎을 두 겹으로 얹은 지붕
  const th=(T,B,A,W,s)=>{for(let i=-W-2;i<W+2;i++){const u=Math.abs(i+.5)/W,n=((i*7+s*13)%5+5)%5,yt=Math.round(T+Math.max(0,(Math.abs(i+.5)-A)/(W-A))**1.25*(B-T-4)),yb=B+(n<2?3:n<4?1:0)+Math.round(u*u*2);if(u>1.03||yb<=yt)continue;P(30+i,yt-1,1,yb-yt+3,LN);for(let y=yt;y<=yb;y++){const m=((i+Math.round((y-T)*i/W*.5)+200)%5);let q=m===0?'#a8783c':m===2?'#f8dc98':m===1?'#eac878':'#d8ae5c';if(y>yb-2)q=m%2?'#b88a48':'#94682f';if(i>W*.55)q=mix(q,'#5a3a5a',.16);P(30+i,y,1,1,q)}}};
  th(-30,-9,20,40,1);th(-38,-22,9,28,2);P(17,-40,26,4,LN);P(18,-39,24,2,'#c49a50');P(18,-39,24,1,'#f8dc98');for(const x of [21,29,37]){P(x,-41,3,6,LN);P(x+1,-40,1,4,'#fff0d0')}
  // 간판
  P(19,-26,22,16,LN);P(20,-25,20,14,SEW[2]);P(20,-25,20,1,SEW[3]);P(20,-12,20,1,SEW[0]);P(22,-23,16,10,'#eafaff');P(22,-16,16,3,'#8fd4ec');seStar(P,30,-18);
  // 진열대: 하늘색 널
  P(-4,28,68,30,LN);P(-3,29,66,28,'#7cc4cc');for(let r=0;r<4;r++){P(-3,33+r*6,66,1,'#b8e8e6');P(-3,38+r*6,66,1,'#4c94a4')}P(-5,27,70,6,LN);P(-4,28,68,4,SEW[2]);P(-4,28,68,1,'#ffe6c0');P(-4,31,68,1,SEW[1]);
  for(const [i,s] of V.seeds.concat(V.snack).slice(0,3).entries()){const X=4+i*18;P(X-1,36,18,19,LN);P(X,37,16,17,SEW[0]);P(X+1,38,14,10,'#5a3a40');P(X,48,16,6,SEW[2]);P(X,48,16,1,SEW[3]);P(X,51,16,1,SEW[1]);P(X+3,49,1,5,SEW[1]);P(X+12,49,1,5,SEW[1]);icon(g,s,X+4,39)}
  for(let i=0;i<9;i++)seShl(P,1+i*7,34,['#ff9fae','#ffffff','#ffd28a'][i%3]);
  // 발치: 구명 튜브와 파인애플
  seBuoy(P,-5,51,6);{const X=62;P(X-1,48,10,10,LN);P(X,49,8,8,'#f0b840');for(let j=0;j<8;j++)for(let i=0;i<8;i++)if((i+j)%3===0)P(X+i,49+j,1,1,'#c4822c');P(X+1,50,2,1,'#ffe48a');for(const [a,b,n] of [[0,44,5],[3,41,8],[6,44,5],[1,42,6],[5,42,6]]){P(X+a,b,2,n,LN);P(X+a,b+1,1,n-1,a%2?'#7cc07a':'#4f9a64')}}
  return seSt=c}
{const base=DRAW.stall;DRAW.stall=(g,o,t)=>{if(o.k!==2)return base(g,o,t);g.drawImage(seStall(VIL[2]),-18,-48);g.save();g.beginPath();g.rect(7,-10,46,37);g.clip();drawChar(g,sprite(VLOOK[2][2]),30,34,1,t,{noShadow:1});g.restore()}}
