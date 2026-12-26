/* ===== 별숲마을 씨앗 가게 ===== 커다란 청록 버섯 아래에 통나무 매대를 놓았다. 양쪽 처마에 반딧불 유리병이 흔들린다 */
const FSL='#33222f',FSB=['#4a2f2a','#6e4737','#96664a','#c08d62','#e2b888'],FSM=['#2f6b45','#4a9258','#7cbf6c','#b4e08a'];
/* 다섯 갈래 별: 가운데 (x, y) */
const fsStar=(P,x,y,c,l)=>{for(const [j,a,b] of [[-4,0,0],[-3,0,0],[-2,-1,1],[-1,-4,4],[0,-3,3],[1,-2,2],[2,-3,3],[3,-3,-2]])P(x+a,y+j,b-a+1,1,c);P(x+2,y+3,2,1,c);P(x,y-3,1,3,l);P(x-2,y-1,2,1,l)};
/* 작은 빛버섯 */
const fsShr=(P,x,y,c,s=0)=>{const d=mix(c,'#2a2050',.45),l=mix(c,'#ffffff',.6),w=s?4:5;P(x-1,y-5,4,6,FSL);P(x,y-4,2,5,'#f4ead2');P(x+1,y-4,1,5,'#cdbb9c');P(x-w,y-8,w*2+2,3,FSL);P(x-w+1,y-9,w*2,5,FSL);P(x-w+3,y-11,w*2-4,2,FSL);P(x-w+1,y-8,w*2,2,c);P(x-w+2,y-9,w*2-2,1,c);P(x-w+4,y-10,w*2-6,1,c);P(x-w+1,y-6,w*2,1,d);P(x-w+3,y-9,2,1,l);P(x+1,y-9,2,2,'#fffaf0');P(x-w+2,y-7,2,1,'#fffaf0')};
let fsSt=null;
function fsStall(V){if(fsSt)return fsSt;const c=mkc(116,124),g=c.getContext('2d'),P=(x,y,a,b,q)=>px(g,Math.round(x),Math.round(y),a,b,q);g.translate(28,60);
  // 기둥: 껍질이 있는 나무줄기, 넝쿨을 감았다
  for(const s of [-1,1]){const X=y=>(s<0?0:52)+Math.round(Math.sin((y+s*3)/9)*.9);for(let y=-12;y<30;y++){const x=X(y),w=y>24?10:8;P(x-1,y,w+2,1,FSL);P(x,y,w,1,FSB[2]);P(x,y,2,1,FSB[3]);P(x+w-3,y,3,1,FSB[1]);if((y*7+9)%11<3)P(x+3,y,1,1,FSB[0]);if((y*5)%13<3)P(x+5,y,1,1,FSB[0])}
    for(let i=0;i<20;i++){const y=-8+i*1.8,u=Math.sin(i*.62+(s<0?0:2)),x=X(y|0)+3.5+u*4;if(Math.cos(i*.62+(s<0?0:2))>-.35){P(x,y,2,2,FSM[0]);if(i%3===1){P(x-1,y-1,3,3,FSM[1]);P(x-1,y-1,2,1,FSM[3])}if(i%6===4){P(x-1,y,3,1,'#fff4c8');P(x,y-1,1,3,'#fff4c8');P(x,y,1,1,'#ffc95a')}}}}
  // 버섯 주름: 갓 아래로 살짝 보인다
  for(let i=-34;i<34;i++){const u=(i+.5)/34,h=Math.round(8*Math.sqrt(1-u*u));P(30+i,-13,1,h+1,FSL);P(30+i,-13,1,h,(i+40)%4===0?'#b89c80':(i+40)%4===1?'#fff6e2':'#ead8b8');P(30+i,-13,1,2,'#a88c78')}
  // 버섯갓
  const T=-46,B=-10,W=44,CP=['#184a58','#226a74','#339490','#56bca6','#94e2bf'],hw=y=>{const v=(y-T+.6)/(B-T);return v>.9?W-((v-.9)*24)**1.5:W*Math.sqrt(Math.max(0,1-(1-v/.9)**2))};
  for(let y=T-1;y<=B+1;y++){const H=y<T||y>B?0:hw(y),up=y>T?hw(y-1):0,dn=y<B?hw(y+1):0;for(let i=-W-1;i<=W;i++){const a=Math.abs(i+.5);if(a>H)continue;if(a>H-1.1||a>up||a>dn){P(30+i,y,1,1,FSL);continue}
      const v=(y-T)/(B-T),q=-(i+.5)/W*.55+(1-v)*.95+(((i+y+90)%2)?.05:-.05);let t=q>.98?4:q>.68?3:q>.26?2:q>-.12?1:0;if(v>.9)t=Math.min(3,t+1);P(30+i,y,1,1,CP[t])}}
  // 갓의 흰 점: 가운데 간판을 두고 양쪽에 고르게
  for(const [x,y,rx,ry] of [[-31,-20,4,4],[-19,-31,5,4],[31,-20,4,4],[19,-31,5,4],[0,-41,6,2.6],[-21,-15,2.6,1.8],[21,-15,2.6,1.8],[-37,-13,2,1.6],[37,-13,2,1.6]])for(let j=-5;j<=5;j++)for(let i=-7;i<=7;i++){const d=(i/rx)**2+(j/ry)**2;if(d<=1)P(30+x+i,y+j,1,1,j>ry*.45||i>rx*.6?'#d8cfae':'#fffbe8');else if((i/(rx+1))**2+((j-1)/(ry+.6))**2<=1&&j>0)P(30+x+i,y+j,1,1,CP[0])}
  // 간판: 나무를 가로로 자른 판에 별과 새싹
  for(let j=-10;j<=10;j++)for(let i=-13;i<=12;i++){const d=Math.hypot((i+.5)/12.6,j/10.4);if(d<=1)P(30+i,-24+j,1,1,d>.92?FSL:d>.8?FSB[1]:d>.72?FSB[3]:Math.abs(d-.56)<.035?'#e0b67c':'#f8dfae')}
  for(const [x,y] of [[0,-1],[0,1],[-1,0],[1,0]])fsStar(P,30+x,-20+y,'#a8622c','#a8622c');fsStar(P,30,-20,'#f8b840','#fff0a0');P(29,-28,2,3,FSM[0]);P(25,-30,4,2,FSM[1]);P(31,-30,4,2,FSM[1]);P(27,-29,6,2,FSM[1]);P(25,-30,3,1,FSM[3]);P(32,-30,3,1,FSM[3]);
  // 매대: 통나무. 양 끝에 나이테가 보인다
  P(-5,29,70,30,FSL);for(let y=0;y<28;y++)for(let x=0;x<68;x++){const n=(x*13+(y>>2)*29)%23,l=(y+((x+(y>>2)*17)>>4))%6;let q=FSB[2];if(y<3)q=FSB[3];else if(y>23)q=FSB[0];else if(l===0)q=FSB[1];else if(n===4)q=FSB[3];P(-4+x,30+y,1,1,q)}
  // 상판: 두툼한 널과 이끼
  P(-8,26,76,7,FSL);P(-7,27,74,5,FSB[3]);P(-7,27,74,1,FSB[4]);P(-7,31,74,1,FSB[1]);for(const x of [2,19,37,54])P(x,29,7,1,FSB[2]);
  for(let i=0;i<74;i++){const x=-7+i,n=[2,4,3,5,3,2,4,6,3,2][i%10]*(Math.abs(i-36.5)>26?1.1:.45);const h=Math.round(n);if(h<1)continue;P(x,30,1,h+1,FSM[0]);P(x,29,1,h,FSM[1]);if(i%3!==2)P(x,29,1,1,FSM[2]);if(i%7===3)P(x,29,1,1,FSM[3])}
  // 씨앗 칸: 바구니 셋
  for(const [i,s] of V.seeds.concat(V.snack).slice(0,3).entries()){const X=4+i*18;P(X-1,36,18,20,FSL);P(X,37,16,18,'#3a2530');P(X,37,16,2,'#2a1a26');icon(g,s,X+4,38);for(let j=0;j<7;j++)for(let k=0;k<16;k++){const e=((k>>1)+j)%2;P(X+k,48+j,1,1,j===0?'#f4d49a':e?'#d8a868':'#b07c48')}P(X,54,16,1,'#8a5a38');P(X-1,47,18,1,FSL)}
  // 발치: 빛버섯과 풀
  for(const s of [-1,1]){const X=x=>s<0?-6-x:66+x;for(let i=0;i<9;i++){const h=3+(i*5)%5;P(X(i-3),59-h,1,h,FSM[i%3])}}
  fsShr(P,-12,58,'#e8707c');fsShr(P,-4,59,'#f4b04a',1);fsShr(P,70,58,'#e8707c');fsShr(P,62,59,'#f4b04a',1);
  return fsSt=c}
/* 반딧불 유리병: 줄에 매달려 흔들리고 안에서 반딧불이 떠다닌다 */
function fsJar(g,x,y,t,i){const a=Math.sin(t/900+i*1.8)*1.6,X=Math.round(x+a),P=(p,q,w,h,c)=>px(g,p,q,w,h,c);P(x,y,1,3,FSL);P(Math.round(x+a/2),y+3,1,3,FSL);const Y=y+6;glow(g,X,Y+7,15+Math.sin(t/500+i)*1.5,'#d8f08a',.42);P(X-3,Y,7,3,FSL);P(X-2,Y,5,2,'#d8a868');P(X-2,Y,5,1,'#f4d49a');P(X-5,Y+3,11,11,FSL);P(X-4,Y+2,9,13,FSL);P(X-4,Y+3,9,11,'#3f7a78');P(X-3,Y+4,7,9,'#4f9288');P(X-3,Y+4,1,6,'#d0f4e4');
  for(let k=0;k<3;k++){const u=t/700+k*2.1+i*3,fx=Math.round(X+Math.sin(u)*2.4),fy=Math.round(Y+8+Math.cos(u*1.3+k)*3),on_=Math.sin(t/330+k*2+i)>-.5;P(fx,fy,2,2,on_?'#fdf8a0':'#a8c86a');if(on_)P(fx,fy,1,1,'#ffffff')}}
{const base=DRAW.stall;DRAW.stall=(g,o,t)=>{if(o.k!==3)return base(g,o,t);g.drawImage(fsStall(VIL[3]),-28,-60);g.save();g.beginPath();g.rect(9,-5,42,31);g.clip();drawChar(g,sprite(VLOOK[3][2]),30,35,1,t,{noShadow:1});g.restore();fsJar(g,-7,-9,t,0);fsJar(g,67,-9,t,1)}}
