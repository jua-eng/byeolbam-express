/* ===== 벚꽃마을 집 ===== 물고기 비늘 기와, 휘어진 처마, 레이스 처마널, 나무 뼈대 벽과 돌 밑단. 한 번 그려 두고 연기와 불빛, 떨어지는 꽃잎만 움직인다 */
const SKH={},SKPAL=[['#7c2f4c','#a84669','#cb6386','#e88aa6','#ffbccd'],['#7a4138','#ad6351','#d2836a','#eba98b','#ffd3b8'],['#693358','#944a7c','#b9689c','#d98fbb','#f8c2dc']];
const skPetal=(P,x,y,q=0)=>{const c=['#ffb3ca','#ffe0ea','#ff8fb0'][q%3];P(x-1,y,3,1,c);P(x,y-1,1,3,c);P(x,y,1,1,q%3===1?'#f2a83c':'#fff3c0')};
function skHouse(o){const kind=o.shop?2:o.i===1?1:0,key=kind+'_'+o.w+'_'+o.h;if(SKH[key])return SKH[key];const w=o.w,h=o.h,M=18,c=mkc(w+M*2,h+M*2),g=c.getContext('2d');g.translate(M,M);const P=(x,y,a,b,q)=>px(g,x,y,a,b,q),pal=SKPAL[kind],cx=w/2,LN='#4a2838',
  EL=(x,y,a,b,f)=>{for(let j=-Math.ceil(b);j<=b;j++)for(let i=-Math.ceil(a);i<=a;i++)if((i/a)**2+(j/b)**2<=1){const q=typeof f==='function'?f(i,j):f;if(q)P(Math.round(x)+i,Math.round(y)+j,1,1,q)}},
  both=(x,a,f)=>{f(x,1);f(w-x-a,-1)}; // 너비 a짜리 조각을 양쪽에
  const T=-8,EV=27,W=w/2+7,A=w*.27,wl=6,WW=w-wl*2,TM=['#7a4a44','#a06a5c','#c99480'],DW=['#8f7a68','#c9b49c','#e4d3bc','#fff6ea'];
  // 벽
  P(wl-1,EV-4,WW+2,h-EV+4,LN);for(let y=EV-3;y<h-1;y++)for(let x=0;x<WW;x++){const n=((x*17+(y>>1)*31)%23+23)%23,u=x/WW;P(wl+x,y,1,1,n===0?'#ead9c6':u>.86?'#efdfcc':u<.1?'#fffaf2':'#fbf0e2')}
  // 돌 밑단
  const SB=h-11;P(wl,SB,WW,10,'#8d7f86');for(let r=0;r<3;r++)for(let x=-(r%2)*5;x<WW;x+=10){const a=Math.max(0,x),b=Math.min(WW,x+9),n=(x*7+r*5+40)%4;if(b-a>1){P(wl+a,SB+r*3+(r?0:0),b-a,3,['#b9adb0','#c9bdbd','#aca0a8','#d3c7c2'][n]);P(wl+a,SB+r*3,b-a,1,['#d6cbcb','#e4dad6','#c5b9be','#eee4dc'][n]);P(wl+a,SB+r*3+2,b-a,1,'#978a92')}}P(wl,SB-1,WW,1,LN);
  // 나무 뼈대: 모서리 기둥과 가로대, 비스듬한 버팀목
  const beam=(x,y,a,b)=>{P(x,y,a,b,TM[1]);b>a?(P(x,y,1,b,TM[2]),P(x+a-1,y,1,b,TM[0])):(P(x,y,a,1,TM[2]),P(x,y+b-1,a,1,TM[0]))};
  both(wl,4,x=>beam(x,EV-2,4,SB-EV+1));
  // 처마 그늘
  for(let y=0;y<4;y++)P(wl,EV+1+y,WW,1,`rgba(96,48,72,${.34-y*.08})`);
  // 문: 둥근 꼭대기, 하트 창, 꽃 화환
  const D=kind===2?['#2f6158','#4b8a7c','#7ab8a6']:kind?['#8a4a5a','#bf7484','#e6a6ae']:['#6a3a2c','#a4664a','#cf9470'],dw=9,dt=h-34;
  const arch=(q,y0,col,n=q)=>{for(let y=y0;y<h-1;y++){const k=y<y0+n?Math.round(Math.sqrt(1-((y0+n-y-.5)/n)**2)*q):q;if(k>0)P(cx-k,y,k*2,1,typeof col==='function'?col(y,k):col)}};
  arch(dw+3,dt-3,LN);arch(dw+2,dt-2,'#e9d2bd');arch(dw+1,dt-1,'#c9a488');arch(dw,dt,LN);arch(dw-1,dt+1,D[1]);for(let y=dt+5;y<h-1;y++)for(const x of [-5,0,4])P(cx+x,y,1,1,D[0]);
  for(let y=dt+4;y<h-1;y++){P(cx-dw+1,y,1,1,D[2]);P(cx+dw-2,y,1,1,D[0])}P(cx-dw+1,h-9,4,1,'#4a4250');P(cx-dw+1,h-20,4,1,'#4a4250');P(cx+4,h-14,2,3,'#ffd98a');P(cx+4,h-14,1,1,'#fffbe0');
  for(let i=0;i<10;i++){const a=i/10*TAU;P(cx-1+Math.round(Math.cos(a)*4.4),dt+11+Math.round(Math.sin(a)*4.4),2,2,i%2?'#6da05a':'#8fc278')}for(let i=0;i<5;i++){const a=i/5*TAU-Math.PI/2;skPetal(P,Math.round(cx-.5+Math.cos(a)*4.4),Math.round(dt+11.5+Math.sin(a)*4.4),i)}
  // 디딤돌
  P(cx-13,h-3,26,4,LN);P(cx-12,h-3,24,2,'#e6dad2');P(cx-12,h-1,24,1,'#b0a2a4');for(const x of [-5,4])P(cx+x,h-3,1,3,'#b0a2a4');
  // 창문: 하얀 틀, 커튼, 하트 덧문, 꽃 상자
  const win=(X,s)=>{const Y=EV+8,big=kind===2,a=big?9:6,b=big?20:15;for(let y=-1;y<=b;y++){const k=y<4?Math.round(Math.sqrt(1-((4-y-.5)/5.2)**2)*(a+1)):a+1;P(X-k-1,Y+y-1,k*2+2,1,LN)}for(let y=0;y<b;y++){const k=y<4?Math.round(Math.sqrt(1-((4-y-.5)/4.6)**2)*a):a;P(X-k,Y+y,k*2,1,'#ffffff');if(y>0&&y<b-1&&k>2){P(X-k+1,Y+y,k*2-2,1,y<6?'#fff3c4':'#ffe0a0')}}
    if(big){ // 옷을 입힌 마네킹: 왼쪽은 벚꽃 드레스, 오른쪽은 기모노풍 옷
      const R_=s>0?['....kk....','....kk....','...pPPp...','..pPPPPp..','..pPPPPp..','...yyyy...','...PPPP...','..PPPPPP..','..PlPPlP..','.PPPPPPPP.','.PlPPPPlP.','PPPPPPPPPP','wwwwwwwwww']:['....kk....','....kk....','..vVwwVv..','.vVVwwVVv.','vVVVVVVVVv','vV.dddd.Vv','v..dddd..v','..VVVVVV..','..VVlVVV..','..VVVVlV..','..VlVVVV..','..VVVVVV..','..vvvvvv..'];rowsAt(g,X-5,Y+4,R_,{k:'#8a6a58',p:'#e0708f',P:'#ff9ebb',l:'#fff0f4',y:'#ffe07a',w:'#ffffff',v:'#7a6ab8',V:'#a294dc',d:'#ff9ebb'});P(X-a+1,Y+b-2,a*2-2,1,'#d9a878')}
    else{for(let y=2;y<b-1;y++){const q=y<6?4:y<9?3:2;P(X-a+1,Y+y,Math.min(q,y<3?2:q),1,'#ffc4d4');P(X+a-1-Math.min(q,y<3?2:q),Y+y,Math.min(q,y<3?2:q),1,'#ffb0c6')}P(X-1,Y+1,1,b-2,'#ffffff');P(X-a+1,Y+7,a*2-2,1,'#ffffff');P(X-3,Y+3,1,2,'#fffbe8');
      for(const z of [-1,1]){const S=z<0?X-a-6:X+a+1;P(S,Y+2,5,b-3,LN);P(S+(z<0?1:0),Y+3,4,b-5,pal[2]);P(S+(z<0?1:0),Y+3,4,1,pal[4]);P(S+(z<0?1:0),Y+3,1,b-5,pal[3]);const H=S+(z<0?1:0);P(H,Y+7,1,1,'#fff0f4');P(H+2,Y+7,1,1,'#fff0f4');P(H,Y+8,3,1,'#fff0f4');P(H+1,Y+9,1,1,'#fff0f4')}}
    const fy=Y+b,q=a+(big?1:2);P(X-q-1,fy,q*2+2,6,LN);P(X-q,fy+1,q*2,4,TM[1]);P(X-q,fy+1,q*2,1,TM[2]);for(let i=0;i<q;i++){P(X-q+i*2,fy-1-(i%2),2,2+(i%2),i%2?'#5f9a55':'#86bd70')}for(let i=0;i*4<q*2-2;i++)skPetal(P,X-q+2+i*4,fy-1-(i%2),i+(s>0?0:1));for(const z of [-q+1,q-3])P(X+z,fy+3,2,3,'#7fb866')};
  const wx=kind===2?24:22;win(cx-wx,1);win(cx+wx,-1);
  // 지붕: 비늘 기와. 아래로 갈수록 처마가 바깥으로 휜다
  const hw=y=>{const v=clamp((y-T)/(EV-T),0,1);return A+(W-A)*(v*.62+v**2.6*.38)},inR=(i,y)=>y>=T&&y<=EV&&Math.abs(i+.5)<hw(y);
  for(let y=T;y<=EV;y++){const q=Math.ceil(hw(y));for(let i=-q;i<q;i++){if(!inR(i,y))continue;if(!inR(i-1,y)||!inR(i+1,y)||y===EV){P(cx+i,y,1,1,LN);continue}
    const j=y-T,row=Math.floor(j/5),dy=j-row*5,ii=i+400+(row%2)*4,dx=ii%8-3.5,ed=4.6-dx*dx*.24,u=(i+.5)/W;let t=dy>ed?0:dy>ed-1.1?1:dy<1&&Math.abs(dx)<3?3:2;if(t===2&&dx<-.5&&dx>-2.6&&dy<3&&dy>0)t=4;if(t>1&&u>.55)t--;if(t===4&&((ii>>3)*5+row*3)%3===0)t=3;P(cx+i,y,1,1,pal[t])}}
  // 용마루
  P(cx-A-3,T-4,A*2+6,6,LN);P(cx-A-2,T-3,A*2+4,4,pal[3]);P(cx-A-2,T-3,A*2+4,1,pal[4]);P(cx-A-2,T,A*2+4,1,pal[1]);for(let x=-A+3;x<A;x+=7)P(cx+x,T-3,1,4,pal[1]);for(const s of [-1,1]){EL(cx+s*(A+3)-.5,T-2,3,3,LN);EL(cx+s*(A+3)-.5,T-2,2,2,'#ffe3a0');P(cx+s*(A+3)-1,T-3,1,1,'#fffbe8')}
  // 처마널과 하얀 레이스
  P(cx-W-1,EV-1,W*2+2,5,LN);P(cx-W,EV,W*2,3,TM[1]);P(cx-W,EV,W*2,1,'#e8b8a0');P(cx-W,EV+2,W*2,1,TM[0]);
  if(kind!==2)for(let x=0;x<Math.floor(W*2/6);x++){const X=Math.round(cx-W+2+x*6+((W*2-4)%6)/2);P(X,EV+3,6,1,'#ffffff');P(X+1,EV+4,4,1,'#ffffff');P(X+2,EV+5,2,1,'#f2dfe4');P(X+2,EV+4,1,1,'#ffb3ca')}
  else for(let x=0;x<11;x++){const X=Math.round(cx-W+3+x*(W*2-6)/11),X2=Math.round(cx-W+3+(x+1)*(W*2-6)/11),q=x%2?'#fff8f4':'#f08cab',l=x%2?'#ffffff':'#ffb9cd',k=x%2?'#ead6dc':'#cc6a8a',n=X2-X;P(X,EV+3,n,7,q);P(X,EV+3,1,7,l);P(X,EV+3,n,1,k);P(X+1,EV+10,n-2,1,k);P(X,EV+9,n,1,mix(q,k,.4))}
  // 지붕 가운데: 다락창 또는 간판
  if(kind===0){for(let y=0;y<9;y++){const q=y+2;P(cx-q-1,4+y,q*2+2,1,LN);P(cx-q,4+y,q*2,1,pal[y<2?4:3]);if(y>3){P(cx-q+3,4+y,q*2-6,1,'#fbf0e2')}}P(cx-9,13,18,9,LN);P(cx-8,13,16,8,'#fbf0e2');P(cx-8,13,2,8,TM[2]);P(cx+6,13,2,8,TM[1]);EL(cx-.5,15,5,5,LN);EL(cx-.5,15,4,4,'#ffffff');EL(cx-.5,15,3,3,(i,j)=>j<0?'#fff3c4':'#ffe0a0');P(cx-1,12,1,7,'#ffffff');P(cx-4,15,7,1,'#ffffff');for(const x of [-6,-2,3])skPetal(P,cx+x+1,21,x+7)}
  if(kind===1){ // 하트 모양 나무 명패
    P(cx-9,7,18,12,LN);P(cx-8,8,16,10,'#e8c4a4');P(cx-8,8,16,1,'#fff0dc');P(cx-8,17,16,1,'#b98a6c');for(const [a,b,n] of [[-4,10,3],[1,10,3],[-5,11,10],[-5,12,10],[-4,13,8],[-3,14,6],[-2,15,4],[-1,16,2]])P(cx+a,b,n,1,'#f0789a');P(cx-4,11,2,1,'#ffd3e0');
    const X=cx+18,Y=-17;P(X-1,Y-1,12,4,LN);P(X,Y,10,2,'#ecd5c4');P(X,Y,10,1,'#fff2e6');P(X,Y+3,10,16,LN);for(let y=0;y<16;y++){P(X+1,Y+3+y,8,1,y%4===3?'#8a5c54':'#c08474');P(X+1+(y>>2)%2*3,Y+3+y,1,1,'#8a5c54');P(X+1,Y+3+y,1,1,y%4===3?'#8a5c54':'#e0a890')}}
  if(kind===2){P(cx-14,2,28,19,LN);P(cx-13,3,26,17,'#e2b48c');P(cx-13,3,26,1,'#ffe0bc');P(cx-13,19,26,1,'#a8745c');P(cx-11,5,22,13,'#fff8ee');rowsAt(g,cx-8,6,['.......ooo......','.........oo.....','........oo......','.......oo.......','.....oooooo.....','...ooo....ooo...','.ooo........ooo.','oooooooooooooooo'],{o:'#a84669'});skPetal(P,cx-9,15,2);skPetal(P,cx+8,15,2);for(const x of [-10,9])P(cx+x,0,1,3,'#ffe3a0')}
  // 지붕을 덮은 벚꽃 가지
  const F=(x,y,q)=>{rkFl(g,x,y,q);rkFl(g,w-1-x,y,q)},Lf=(x,y)=>{rkLf(g,x,y);rkLf(g,w-3-x,y)};
  for(const [x,y] of [[-7,25],[8,15],[16,25],[-2,17]])Lf(x,y);[[-6,28,0],[-1,24,1],[5,27,2],[3,19,0],[10,23,1],[15,27,0],[-5,33,1],[0,31,2],[-6,38,0],[21,24,2]].forEach(([x,y,q])=>F(x,y,q));for(const [x,y,q] of [[cx-A-1,T-3,2],[cx-A+5,T-5,0],[cx-A+12,T-3,1]])F(Math.round(x),y,q);
  // 발치의 풀과 화분
  for(const s of [0,1]){const X=x=>s?w-1-x:x;for(let i=0;i<5;i++){const a=3+(i*5)%4;P(X(1+i*2),h-a,1,a,i%2?'#5f9a55':'#8fc878')}const b=kind===2?14:15,B=X(b)-(s?6:0);P(B-1,h-8,9,8,LN);P(B,h-7,7,6,'#d98a6a');P(B,h-7,7,2,'#f4b494');P(B+5,h-5,2,4,'#b4644a');for(const [a,y] of [[0,-10],[3,-12],[6,-10],[3,-9]])P(B+a-1,h+y,3,3,'#6da05a');skPetal(P,B,h-11,0);skPetal(P,B+3,h-13,1);skPetal(P,B+6,h-11,2)}
  c.M=M;return SKH[key]=c}
{const base=DRAW.house;DRAW.house=(g,o,t)=>{if(o.k!==4)return base(g,o,t);const c=skHouse(o);g.drawImage(c,-c.M,-c.M);
  if(!o.shop&&o.i===1)for(let i=0;i<3;i++){const s=(t/2700+i/3)%1,r=2+Math.round(s*3);g.globalAlpha=.6*(1-s);ovl(g,Math.round(o.w/2+23+Math.sin(s*5+i)*2+s*4),Math.round(-20-s*17),r,r,'#ffffff');g.globalAlpha=1}
  for(let i=0;i<4;i++){const s=(t/5200+i/4+o.x*.01)%1,x=(i%2?o.w-4:3)+Math.sin(s*9+i)*5,y=34+s*(o.h-36);if(s<.92)px(g,x,y,2,1,i%2?'#ffc2d4':'#ff9fbe')}}}
/* 씨앗 가게: 물결 차양과 꽃을 두른 기둥, 씨앗 바구니가 놓인 진열대 */
let skSt=null;function skStall(V){if(skSt)return skSt;const c=mkc(84,98),g=c.getContext('2d'),LN='#4a2838',P=(x,y,a,b,q)=>px(g,x,y,a,b,q);g.translate(12,34);
  for(const s of [0,1]){const x=s?54:2;P(x-1,-16,6,50,LN);P(x,-16,4,49,'#a06a5c');P(x,-16,1,49,'#c99480');P(x+3,-16,1,49,'#7a4a44')}
  // 차양: 둥근 등과 물결 끝단
  g.translate(0,-6);  P(-7,-22,74,4,LN);P(-6,-21,72,2,'#a06a5c');P(-6,-21,72,1,'#e8b8a0');for(let i=0;i<8;i++){const X=-8+Math.round(i*9.5),n=Math.round((i+1)*9.5)-Math.round(i*9.5),q=i%2?['#fffaf6','#ffffff','#ead6dc']:['#f08cab','#ffb9cd','#cc6a8a'];P(X,-18,n,15,q[0]);P(X,-18,2,14,q[1]);P(X+n-1,-18,1,14,q[2]);P(X,-18,n,1,q[2]);P(X,-3,n,2,q[0]);P(X+1,-1,n-2,2,q[0]);P(X+2,1,n-4,1,q[2]);P(X,-5,n,1,q[2])}P(-9,-18,1,16,LN);P(68,-18,1,16,LN);g.translate(0,6);
  // 진열대
  P(-2,28,64,30,LN);P(-1,29,62,28,'#a06a5c');P(-1,29,62,4,'#e8b8a0');P(-1,29,62,1,'#ffe0cc');P(-1,33,62,2,'#7a4a44');for(let x=8;x<60;x+=10)P(x,35,1,22,'#8a5850');P(-1,55,62,2,'#7a4a44');
  for(const [i,s] of V.seeds.concat(V.snack).slice(0,3).entries()){const X=3+i*19;P(X-1,37,18,17,LN);P(X,38,16,15,'#eebfa0');P(X,38,16,1,'#d79c80');P(X,49,16,4,'#d9a878');P(X,49,16,1,'#f0cba0');for(let k=1;k<16;k+=3)P(X+k,50,1,3,'#b07c58');icon(g,s,X+4,40)}
  // 꽃: 차양 모서리, 기둥, 진열대 모서리
  const F=(x,y,q)=>{rkFl(g,x,y,q);rkFl(g,59-x,y,q)};for(const x of [-8,4])rkLf(g,x,-26),rkLf(g,57-x,-26);[[-7,-26,0],[-2,-29,1],[4,-26,2],[11,-28,0],[18,-27,1],[25,-29,2],[-9,-20,2],[3,4,1],[2,12,0],[4,20,2],[-2,31,0]].forEach(q=>F(...q));for(const y of [7,16,24]){P(1,y,2,2,'#6da05a');P(57,y,2,2,'#6da05a')}
  // 발치 화분
  for(const s of [0,1]){const X=s?57:-6;P(X-1,49,11,10,LN);P(X,50,9,8,'#d98a6a');P(X,50,9,2,'#f4b494');for(const a of [0,3,6])P(X+a,46-(a===3?2:0),3,5,'#6da05a');skPetal(P,X+1,46,0);skPetal(P,X+4,43,1);skPetal(P,X+7,46,2)}
  return skSt=c}
{const base=DRAW.stall;DRAW.stall=(g,o,t)=>{if(o.k!==4)return base(g,o,t);g.drawImage(skStall(VIL[4]),-12,-34);g.save();g.beginPath();g.rect(0,-14,60,42);g.clip();drawChar(g,sprite(VLOOK[4][2]),30,38,1,t,{noShadow:1});g.restore()}}
