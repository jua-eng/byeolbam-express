/* ===== 따뜻한 불 네 곳 ===== 눈꽃마을 모닥불, 식당칸 화덕, 기관실 찻주전자 난로, 이글루 코코아 화로. 불꽃은 모두 같은 방식으로 그린다 */
/* 불꽃 한 송이: 바깥은 붉고 안으로 갈수록 희다. 끝으로 갈수록 크게 흔들리고 갈라진 혀가 번갈아 솟는다 */
const FIRC=[['#d8442c',1,1],['#ff7a2c',.84,.88],['#ffb23c',.62,.68],['#ffe07a',.4,.46],['#fffbe4',.2,.25]];
const firH=u=>u<.28?.72+.28*Math.sin(u/.28*Math.PI/2):Math.pow(Math.cos((u-.28)/.72*Math.PI/2),.85);
function flame(g,cx,base,w,h,t,seed=0,from=0){const T=Math.floor(t/95)+seed*7,s=(k,p)=>Math.sin(T*k+p+seed*2.3);for(let c=from;c<FIRC.length;c++){const [col,a,b]=FIRC[c],H=Math.max(2,Math.round(h*b*(1+s(.9,c*.6)*.09))),W=w/2*a;for(let j=0;j<H;j++){const u=j/H,q=firH(u)*W,m=Math.round(cx+(s(.55,j*.42)*1.5+s(.31,j*.2))*u*u*Math.min(1.4,h/14)),r=Math.max(0,Math.round(q-.5));px(g,m-r,base-1-j,r*2+1,1,col)}}}
/* 불티: 흔들리며 올라가다 꺼진다 */
function embers(g,cx,y,w,h,t,n){for(let i=0;i<n;i++){const q=(t/1500+i/n+i*.13)%1,x=Math.round(cx+Math.sin(i*2.4)*w+Math.sin(q*7+i)*2);if(q<.92)px(g,x,Math.round(y-q*h),1,q<.4?2:1,q<.35?'#fff0a0':q<.7?'#ffb04a':'#e8603c')}}
/* 김: 동그란 덩어리가 부풀며 옅어진다 */
function puffs(g,x,y,h,t,n=3){for(let i=0;i<n;i++){const q=(t/2100+i/n)%1,X=Math.round(x+Math.sin(q*5+i*2)*2),Y=Math.round(y-q*h),a=.62*Math.sin(Math.min(1,q*1.4+.15)*Math.PI);if(a<=0)continue;const c=`rgba(255,255,255,${a})`;q<.35?px(g,X,Y,2,2,c):(px(g,X-1,Y,4,2,c),px(g,X,Y-1,2,4,c))}}
const heC={},heCv=(k,w,h,ox,oy,f)=>heC[k]||=(()=>{const c=mkc(w,h),g=c.getContext('2d');g.translate(ox,oy);f(g);return c})();
/* ---------- 모닥불 ---------- 돌을 둥글게 두르고 통나무를 엇갈려 쌓았다. 28x18 자리에 그림은 양옆과 위로 넘친다 */
const cfSt=(g,x,y,w,h,k)=>{const K='#3a3f58',C=['#a4acc4','#959db8','#b2b9cf'][k%3];px(g,x+1,y,w-2,h,K);px(g,x,y+1,w,h-2,K);px(g,x+1,y+1,w-2,h-2,C);px(g,x+1,y+h-2,w-2,1,'#6c7492');px(g,x+w-2,y+2,1,h-3,'#7c84a2');px(g,x+1,y+1,w-3,1,'#d6dbea');px(g,x+2,y+1,2,1,'#ffffff')};
const cfLog=(g,x0,y0,x1,y1)=>{const n=Math.abs(x1-x0),P_=[];for(let i=0;i<=n;i++)P_.push([Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n)]);for(const [x,y] of P_)px(g,x,y-3,1,7,'#3c2218');for(const [x,y] of P_){px(g,x,y-2,1,5,'#8a5636');px(g,x,y-2,1,1,'#bc8456');px(g,x,y+2,1,1,'#643a24')}P_.forEach(([x,y],i)=>{if(i%5===2)px(g,x,y,2,1,'#6a3f28')})};
const cfEnd=(g,x,y)=>{px(g,x-2,y-3,5,7,'#3c2218');px(g,x-3,y-2,7,5,'#3c2218');px(g,x-2,y-2,5,5,'#e8bc84');px(g,x-1,y-1,3,3,'#c98f58');px(g,x,y,1,1,'#7a4a2c')};
const cfBack=()=>heCv('cfb',48,26,10,2,g=>{ellR(g,14,12,20,8,'rgba(96,84,96,.35)');ellR(g,14,12,17,7,'#5a4a50');ellR(g,14,11,14,5,'#33262e');[[-3,5,8,6],[4,2,8,6],[11,1,8,6],[18,2,8,6],[24,5,8,6]].forEach(([x,y,w,h],i)=>cfSt(g,x-.5|0,y,w,h,i))});
const cfFront=()=>heCv('cff',48,26,10,2,g=>{cfLog(g,2,13,20,7);cfLog(g,26,13,8,7);cfEnd(g,2,13);cfEnd(g,26,13);for(const [x,y] of [[9,12],[12,13],[15,12],[18,13],[13,10]])px(g,x,y,2,1,'#ff8a3c');[[-6,9,9,7],[1,13,9,7],[10,14,9,7],[19,13,9,7],[26,9,9,7]].forEach(([x,y,w,h],i)=>cfSt(g,x,y,w,h,i+1))});
DRAW.campfire=(g,o,t)=>{g.drawImage(cfBack(),-10,-2);
  flame(g,7,12,9,14,t,2);flame(g,21,12,9,14,t+140,5);flame(g,14,13,17,29,t,0);
  g.drawImage(cfFront(),-10,-2);
  // 통나무 사이로 불길이 살짝 새어 나온다
  flame(g,14,13,8,9,t+60,3,2);const q=Math.sin(t/300)*.5+.5;for(const [x,y] of [[8,11],[19,11],[11,13],[17,13]])px(g,x,y,2,1,mix('#ff6a2c','#ffd86a',q));
  // 마시멜로를 꿴 꼬치 두 개
  for(const s of [-1,1]){const X=x=>14+s*x;for(let i=0;i<11;i++){px(g,X(20-i),9-i,1,2,'#6a4028')}for(const [d,e] of [[8,-3],[10,-1]]){const x=X(d);px(g,x-2,e-3,5,5,'#5a3a30');px(g,x-1,e-2,3,3,'#fff6ea');px(g,x-1,e,3,1,'#f0c898')}}
  embers(g,14,-10,8,26,t,5)};
/* ---------- 식당칸 화덕 ---------- 58x54. 왼쪽은 불 때는 아궁이, 오른쪽은 빵 굽는 오븐 */
const stBody=()=>heCv('st',66,78,4,20,g=>{const K='#1a2038',A='#4c6290',L='#7e98c8',D='#33446c',G=GLD;
  // 굴뚝
  px(g,44,-15,12,28,K);px(g,45,-15,10,28,'#5a688c');px(g,46,-15,2,28,'#93a4c8');px(g,53,-15,2,28,'#3e4a6a');px(g,42,-18,16,6,K);px(g,43,-17,14,4,'#7484aa');px(g,43,-17,14,1,'#b4c2e0');px(g,44,-2,12,4,K);px(g,45,-1,10,2,G[2]);px(g,45,-1,10,1,G[3]);
  slmBox(g,0,14,58,38,K,A,L,D);px(g,2,48,54,2,D);
  // 윗판
  px(g,-2,10,62,6,K);px(g,-1,11,60,4,'#6a7a9e');px(g,-1,11,60,1,'#b8c6e4');px(g,-1,14,60,1,G[1]);px(g,3,12,22,1,'#3a4464');px(g,31,12,12,1,'#3a4464');
  // 아궁이: 둥근 벽돌 아치
  for(const [y,x,w] of [[18,9,12],[19,7,16],[20,5,20],[21,4,22]])px(g,x,y,w,1,K);px(g,4,22,22,24,K);for(const [y,x,w] of [[19,9,12],[20,7,16],[21,6,18]])px(g,x,y,w,1,'#d08a68');px(g,5,22,20,23,'#b86c50');for(const [x,y,w] of [[5,25,3],[5,30,3],[5,35,3],[5,40,3],[22,25,3],[22,30,3],[22,35,3],[22,40,3],[11,19,1],[15,19,1],[19,20,1]])px(g,x,y,w,1,'#7a4030');px(g,6,22,1,22,'#e0a07c');
  for(const [y,x,w] of [[22,11,8],[23,9,12],[24,8,14]])px(g,x,y,w,1,K);px(g,8,25,14,18,'#1c0f18');px(g,9,24,12,1,'#1c0f18');px(g,4,43,22,3,K);px(g,5,43,20,2,'#d08a68');px(g,5,43,20,1,'#eab492');
  // 오븐: 유리창과 놋쇠 손잡이
  slmBox(g,29,18,26,18,K,'#5a72a4',L,D);slmBox(g,33,24,18,9,K,'#ffc86a','#ffe8a8','#e09a48');px(g,34,30,16,1,'#8a5030');for(const x of [36,41,46]){px(g,x,27,4,3,'#c87a40');px(g,x+1,26,2,1,'#e8a868')}px(g,33,20,18,3,K);px(g,34,20,16,2,G[2]);px(g,34,20,16,1,G[3]);
  slmBox(g,29,37,26,10,K,'#5a72a4',L,D);px(g,37,40,10,4,K);px(g,38,41,8,2,G[2]);px(g,38,41,8,1,G[3]);
  for(const x of [1,49]){px(g,x,51,8,5,K);px(g,x+1,51,6,4,G[2]);px(g,x+1,51,6,1,G[3]);px(g,x+1,54,6,1,G[1])}
  // 구리 냄비
  px(g,5,-1,20,12,K);px(g,4,1,22,9,K);px(g,1,2,4,4,K);px(g,25,2,4,4,K);px(g,2,3,3,2,G[2]);px(g,25,3,3,2,G[2]);px(g,5,1,20,9,'#d87a4c');px(g,5,1,20,2,'#f4ac80');px(g,6,3,2,6,'#ffd4b0');px(g,22,3,2,7,'#a85034');px(g,5,9,20,1,'#a85034');px(g,4,-3,22,4,K);px(g,5,-2,20,2,'#e8946a');px(g,5,-2,20,1,'#ffc8a4');px(g,12,-7,6,5,K);px(g,13,-6,4,3,G[2]);px(g,13,-6,4,1,G[3])});
const wood=(g,x,y,w)=>{px(g,x,y,w,4,'#3c2218');px(g,x+1,y,w-2,3,'#8a5636');px(g,x+1,y,w-2,1,'#bc8456');for(const e of [x,x+w-3]){px(g,e,y,3,4,'#3c2218');px(g,e+1,y+1,1,2,'#e8bc84')}};
DRAW.stove=(g,o,t)=>{g.drawImage(stBody(),-4,-20);g.save();g.beginPath();g.rect(8,24,14,19);g.clip();flame(g,11,41,7,9,t,1);flame(g,19,41,7,9,t+90,4);flame(g,15,41,11,16,t,0);g.restore();wood(g,9,39,12);puffs(g,10,-8,15,t,2);puffs(g,18,-9,17,t+700,2);const q=Math.sin(t/420)*.5+.5;px(g,34,25,16,1,mix('#ffe8a8','#fff8dc',q))};
/* ---------- 찻주전자 난로 ---------- 28x38 */
const ctBody=()=>heCv('ct',40,48,4,8,g=>{const K='#171a2c',G=GLD;
  slmBox(g,2,14,24,20,K,'#4a5276','#7c86b0','#2f3654');px(g,0,11,28,5,K);px(g,1,12,26,3,'#68729a');px(g,1,12,26,1,'#aab4d6');px(g,1,14,26,1,G[1]);
  for(const [y,x,w] of [[17,10,8],[18,8,12],[19,7,14]])px(g,x,y,w,1,K);px(g,6,20,16,11,K);px(g,10,18,8,1,G[2]);px(g,8,19,12,1,G[2]);px(g,7,20,14,10,G[2]);px(g,7,20,1,10,G[3]);px(g,8,20,12,9,'#1c0f18');px(g,9,19,10,1,'#1c0f18');
  for(const x of [3,20]){px(g,x,34,5,5,K);px(g,x+1,34,3,4,'#5c668e');px(g,x+1,34,1,4,'#8c96ba')}
  // 놋쇠 주전자
  const B='#7a3f1c';px(g,8,2,12,10,B);px(g,6,4,16,8,B);px(g,8,3,12,8,'#e09a50');px(g,7,5,14,6,'#e09a50');px(g,9,3,10,1,'#ffd49a');px(g,8,4,2,5,'#ffe6bc');px(g,19,5,2,6,'#b86c34');px(g,7,10,14,1,'#b86c34');px(g,9,0,10,3,B);px(g,10,1,8,1,'#f4bc78');px(g,12,-3,4,3,B);px(g,13,-2,2,2,G[3]);
  // 주둥이는 오른쪽, 손잡이는 위로 둥글게
  px(g,21,5,4,5,B);px(g,23,2,4,6,B);px(g,21,6,3,3,'#e09a50');px(g,24,3,2,4,'#e09a50');px(g,24,3,2,1,'#ffd49a');const H=[];for(let i=0;i<=24;i++){const q=Math.PI*i/24;H.push([Math.round(14-Math.cos(q)*7),Math.round(3-Math.sin(q)*8)])}for(const [x,y] of H)px(g,x-1,y-1,3,3,B);for(const [x,y] of H)px(g,x,y,1,1,y<-3?'#f0b070':'#d08848');px(g,13,-2,2,2,G[3])});
DRAW.cabtea=(g,o,t)=>{g.drawImage(ctBody(),-4,-8);g.save();g.beginPath();g.rect(8,19,12,10);g.clip();flame(g,11,28,6,6,t,1,1);flame(g,17,28,6,6,t+90,4,1);flame(g,14,28,8,9,t,0);g.restore();wood(g,9,26,10);puffs(g,25,-1,18,t,3)};
/* ---------- 코코아 화로 ---------- 22x31. 벽돌 화로에 빨간 냄비 */
const igBody=()=>heCv('ig',32,42,4,6,g=>{const K='#2a2238';slmBox(g,0,19,22,12,K,'#b4705c','#e0a488','#84483c');for(const [x,y,w] of [[1,23,3],[18,23,3],[1,27,3],[18,27,3]])px(g,x,y,w,1,'#7a4038');px(g,-1,17,24,4,K);px(g,0,18,22,2,'#8c96b8');px(g,0,18,22,1,'#ccd4ea');px(g,4,22,14,9,K);px(g,5,23,12,7,'#1c0f18');
  px(g,2,8,18,10,K);px(g,1,9,20,7,K);px(g,-1,10,3,4,K);px(g,20,10,3,4,K);px(g,0,11,2,2,'#f2c75c');px(g,20,11,2,2,'#f2c75c');px(g,3,9,16,8,'#e0485a');px(g,2,10,18,5,'#e0485a');px(g,3,10,2,5,'#ff9aa0');px(g,17,10,2,6,'#a82c44');px(g,3,16,16,1,'#a82c44');px(g,9,12,1,1,'#fff6ea');px(g,12,12,1,1,'#fff6ea');px(g,8,11,2,1,'#fff6ea');px(g,12,11,2,1,'#fff6ea');px(g,8,12,6,1,'#fff6ea');px(g,9,13,4,1,'#fff6ea');px(g,10,14,2,1,'#fff6ea');
  // 뚜껑 없이 코코아와 마시멜로가 보인다
  px(g,1,6,20,4,K);px(g,2,7,18,2,'#ff8a92');px(g,3,7,16,1,'#6a3824');px(g,4,6,14,1,'#8a5034');for(const x of [5,10,14]){px(g,x-1,4,5,4,K);px(g,x,5,3,2,'#fffaf0')}});
DRAW.igst=(g,o,t)=>{if(igA>.98)return;g.drawImage(igBody(),-4,-6);g.save();g.beginPath();g.rect(5,23,12,7);g.clip();flame(g,8,30,6,5,t,1,1);flame(g,14,30,6,5,t+90,4,1);flame(g,11,30,7,7,t,0,1);g.restore();puffs(g,7,2,15,t,2);puffs(g,14,2,17,t+800,2)};
