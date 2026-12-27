/* ===== 도박칸 기계 그림 ===== 과일 게임기 세 대(체리, 레몬, 포도)와 리듬 게임기 두 대. 놀이 창에 나오는 큰 과일과 음표도 여기서 그린다 */
/* 빈칸 가운데 그림에 맞닿은 곳을 어두운 색으로 둘러 준다 */
function rim(c,col){const g=c.getContext('2d'),W=c.width,H=c.height,d=g.getImageData(0,0,W,H).data,on_=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&d[(y*W+x)*4+3]>100;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!on_(x,y)&&(on_(x-1,y)||on_(x+1,y)||on_(x,y-1)||on_(x,y+1)))px(g,x,y,1,1,col);return c}
const ellR=(g,x,y,rx,ry,c)=>{for(let j=-ry;j<=ry;j++){const w=Math.round(Math.sqrt(1-(j/(ry+.4))**2)*rx);px(g,x-w,y+j,w*2+1,1,c)}};
/* ---------- 큰 과일 ---------- 18x18 */
const FRART={
  cherry:g=>{for(const [x,y] of [[8,3],[7,4],[6,5],[6,6],[5,7],[5,8],[9,3],[10,4],[11,5],[12,6],[12,7],[12,8]])px(g,x,y,1,1,'#6f9a4a');px(g,9,1,6,2,'#6fbf5a');px(g,10,3,4,1,'#4f9a48');px(g,10,1,4,1,'#a4e07c');for(const [x,y] of [[5,12],[12,13]]){ellR(g,x,y,3,3,'#e23a50');px(g,x-2,y+2,5,1,'#b02440');px(g,x-1,y+3,3,1,'#b02440');px(g,x+2,y-1,1,3,'#c42c46');px(g,x-2,y-2,2,2,'#ff9aa4');px(g,x-2,y-2,1,1,'#ffffff')}},
  lemonf:g=>{ellR(g,9,10,6,4,'#ffd23c');px(g,2,9,2,3,'#ffd23c');px(g,15,9,2,3,'#f2b428');px(g,4,13,10,1,'#f2b428');px(g,6,14,7,1,'#dc9820');px(g,13,11,2,2,'#f2b428');px(g,5,7,5,2,'#ffec8c');px(g,5,8,2,1,'#ffffff');px(g,8,5,3,1,'#fff0a0');for(const [x,y] of [[9,10],[12,9],[7,12],[11,12]])px(g,x,y,1,1,'#e8ac20');px(g,10,2,5,2,'#6fbf5a');px(g,10,2,4,1,'#a4e07c');px(g,9,3,1,3,'#6f9a4a')},
  grape:g=>{const B=[[4,6],[8,6],[12,6],[6,9],[10,9],[8,12]];for(const [x,y] of B){ellR(g,x+1,y+1,2,2,'#8a5ad0');px(g,x,y+3,3,1,'#6238a4');px(g,x+3,y+1,1,2,'#6f44b4');px(g,x,y,1,1,'#e2ccff');px(g,x+1,y,1,1,'#b894f0')}px(g,8,15,2,1,'#6238a4');px(g,9,1,1,4,'#8a6a40');px(g,3,2,6,3,'#6fbf5a');px(g,4,2,4,1,'#a4e07c');px(g,4,4,3,1,'#4f9a48');px(g,10,2,3,1,'#6f9a4a')},
  straw:g=>{const W=[8,11,12,12,12,10,10,8,6,4,2];W.forEach((w,i)=>px(g,9-(w>>1),5+i,w,1,i>7?'#c42844':'#ee4058'));px(g,13,7,1,4,'#c42844');px(g,12,10,1,2,'#c42844');px(g,4,7,2,3,'#ff8e9a');px(g,4,7,1,1,'#ffffff');for(const [x,y] of [[7,8],[10,7],[12,9],[6,11],[9,10],[11,12],[8,13]])px(g,x,y,1,2,'#ffe28a');px(g,4,4,10,2,'#6fbf5a');px(g,3,5,2,2,'#5aa850');px(g,13,5,2,2,'#5aa850');px(g,7,6,1,1,'#6fbf5a');px(g,10,6,1,1,'#6fbf5a');px(g,5,4,7,1,'#a4e07c');px(g,8,1,2,3,'#5aa850')},
  melon:g=>{for(let y=0;y<11;y++){const w=Math.round(Math.sqrt(1-(y/11)**2)*8),X=9-w,Y=4+y;px(g,X,Y,w*2,1,'#4a9a50');if(w>1)px(g,X+1,Y,w*2-2,1,y<10?'#d8f0b0':'#4a9a50');if(w>2&&y<9)px(g,X+2,Y,w*2-4,1,'#f2566a')}px(g,2,4,14,1,'#ff8e98');px(g,1,4,1,3,'#6fc46a');px(g,3,14,3,0,'#fff');for(const [x,y] of [[5,6],[9,7],[12,6],[7,9],[11,10],[9,11]]){px(g,x,y,1,2,'#3a1a28')}px(g,4,5,2,1,'#ffc0c4')}};
const frC={},frCv=k=>frC[k]||=(()=>{const c=mkc(18,18);FRART[k](c.getContext('2d'));return rim(c,'#4a1c34')})();
const frSvg=k=>{if(!FRART[k])return iconSvg(k);const u=frC[k+'u']||=frCv(k).toDataURL();return`<img src="${u}" alt="" class="fr" draggable="false">`};
/* ---------- 과일 게임기 ---------- 38x64. 오른쪽 5칸은 손잡이 */
const SLT=[{k:'#4a1024',d:'#a02440',a:'#d83c58',l:'#ff8492',f:'cherry'},{k:'#5a2c10',d:'#c87420',a:'#f0a034',l:'#ffd884',f:'lemonf'},{k:'#2c1650',d:'#6438a4',a:'#8e5cd0',l:'#c8a0f8',f:'grape'}],GLD=['#7a4a1c','#c98f34','#f2c75c','#fff0b0'];
const slmBox=(g,x,y,w,h,k,c,l,d)=>{px(g,x+1,y,w-2,h,k);px(g,x,y+1,w,h-2,k);px(g,x+1,y+1,w-2,h-2,c);px(g,x+1,y+1,w-2,1,l);px(g,x+1,y+1,1,h-2,l);px(g,x+w-2,y+2,1,h-3,d);px(g,x+1,y+h-2,w-2,1,d)};
const slmC={},slmCab=i=>slmC[i]||=(()=>{const c=mkc(38,64),g=c.getContext('2d'),C=SLT[i],K=C.k,[G0,G1,G2,G3]=GLD;
  // 둥근 간판: 금빛 테 안에 기계마다 다른 과일
  [[10,13],[7,19],[5,23],[4,25],[3,27]].forEach(([x,w],y)=>px(g,x,y,w,1,K));px(g,2,5,29,12,K);
  [[10,13],[7,19],[5,23],[4,25]].forEach(([x,w],y)=>px(g,x,y+1,w,1,G2));px(g,3,5,27,11,G2);px(g,10,1,13,1,G3);px(g,7,2,3,1,G3);px(g,5,3,2,1,G3);px(g,3,5,1,11,G3);px(g,29,5,1,11,G1);px(g,28,4,1,1,G1);
  [[11,11],[9,15],[7,19],[6,21]].forEach(([x,w],y)=>px(g,x,y+3,w,1,C.d));px(g,6,7,21,8,C.d);px(g,8,5,17,9,mix(C.d,'#000000',.28));px(g,11,4,11,1,mix(C.d,'#000000',.28));
  // 몸통
  slmBox(g,0,15,33,46,K,C.a,C.l,C.d);px(g,2,17,1,42,mix(C.a,'#ffffff',.18));px(g,29,17,2,42,mix(C.a,C.d,.5));
  // 창: 금빛 테와 세 칸
  px(g,3,18,27,18,K);px(g,4,19,25,16,G2);px(g,4,19,25,1,G3);px(g,4,19,1,16,G3);px(g,28,20,1,15,G1);px(g,4,34,25,1,G1);px(g,5,20,23,14,K);
  // 조작판
  px(g,0,37,33,8,K);px(g,0,38,33,6,C.l);px(g,0,38,33,1,mix(C.l,'#ffffff',.5));px(g,0,43,33,1,C.d);for(const [x,q] of [[4,'#ff6a7c'],[10,'#ffd84a'],[16,'#6ad8a0']]){px(g,x,39,5,4,K);px(g,x+1,39,3,3,q);px(g,x+1,39,2,1,'#ffffff')}px(g,24,39,6,4,K);px(g,25,40,4,2,'#d4dcf0');px(g,26,40,2,1,K);
  // 은화가 나오는 받침
  slmBox(g,4,47,25,12,K,G2,G3,G1);px(g,6,49,21,8,'#1c0c18');px(g,6,49,21,2,'#38182c');for(const [x,y] of [[8,55],[12,54],[16,55],[20,54],[23,55],[14,56],[18,56],[10,56]]){px(g,x-1,y,4,2,G0);px(g,x-1,y,3,1,G3);px(g,x-1,y+1,3,1,G2)}px(g,6,57,21,1,G1);
  px(g,2,61,7,3,K);px(g,24,61,7,3,K);px(g,3,61,5,1,C.d);px(g,25,61,5,1,C.d);
  return c})();
const slIco={},slmI=k=>slIco[k]||=(()=>{const c=mkc(8,8);icon(c.getContext('2d'),k,0,0);return c})();
DRAW.slotm=(g,o,t)=>{const i=o.k|0,C=SLT[i],K=C.k,b=Math.floor(t/240);g.drawImage(slmCab(i),0,0);
  g.drawImage(slmI(C.f),12,5+(Math.floor(t/700+i)%2));
  // 간판 테를 도는 전구
  [[5,13],[5,9],[7,5],[11,3],[16,2],[21,3],[25,5],[27,9],[27,13]].forEach(([x,y],j)=>{const on_=(j+b)%3===0;px(g,x,y,1,1,on_?'#ffffff':'#c97a34');if(on_){px(g,x-1,y,1,1,'#ffe48a');px(g,x+1,y,1,1,'#ffe48a')}});
  // 도는 세 칸: 가끔 돌다가 멈춘다
  const cyc=5200,u=(t+i*1700)%cyc,n=Math.floor((t+i*1700)/cyc),L=['cherry','lemonf','grape'];
  for(let j=0;j<3;j++){const x=5+j*8,w=7,stop=900+j*420,run=u<stop;px(g,x,20,w,14,'#fffaf0');g.save();g.beginPath();g.rect(x,20,w,14);g.clip();const k0=(n+j*(n%3?1:0)+i)%3,off=run?(u/34)%13:0;for(const q of [-1,0,1])g.drawImage(slmI(L[(k0+q+3+(run?Math.floor(u/442):0))%3]),x,23+q*13+off);g.restore();px(g,x,20,w,2,'rgba(90,50,60,.34)');px(g,x,22,w,1,'rgba(90,50,60,.14)');px(g,x,32,w,2,'rgba(90,50,60,.34)');px(g,x,31,w,1,'rgba(90,50,60,.14)');if(j<2)px(g,x+7,20,1,14,K)}
  for(const x of [3,28]){px(g,x,25,2,4,K);px(g,x,26,2,2,'#ff5a6a')}
  g.globalAlpha=.3;for(let y=0;y<6;y++)px(g,12-y,20+y,3,1,'#ffffff');g.globalAlpha=1;
  // 손잡이: 돌기 시작할 때 내려온다
  const p=u<260?u/260:u<700?1-(u-260)/440:0,Y=Math.round(20+p*14);px(g,33,31,4,8,K);px(g,33,32,3,6,'#8c96b8');px(g,33,32,3,1,'#e4eaf8');const a=Math.min(Y,33),z=Math.max(Y,33);px(g,34,a,3,z-a+1,K);px(g,35,a,1,z-a+1,'#d4dcf0');px(g,33,Y-3,5,5,K);px(g,34,Y-4,3,7,K);px(g,34,Y-3,3,5,'#ff5a6a');px(g,33,Y-2,5,3,'#ff5a6a');px(g,33,Y,5,1,'#c42c46');px(g,34,Y+1,3,1,'#c42c46');px(g,34,Y-2,2,1,'#ffd0d4')};
/* ---------- 리듬 게임기 ---------- 48x70 */
const RHT=[{k:'#2a1244',d:'#8a3480',a:'#d45cae',l:'#ffa8dc',n:'#ff7ab8',s:'#fff0fa'},{k:'#0e1c4c',d:'#2c5cae',a:'#4a94e6',l:'#a8dcff',n:'#6ad0ff',s:'#f0faff'}];
const RHC=['#ff6f86','#ffd052','#62dc9c','#6ab4ff'],rhnC={},rhNoteS=(g,x,y,c)=>{px(g,x+1,y,4,1,c);px(g,x+1,y,1,4,c);px(g,x+4,y,1,4,c);px(g,x,y+4,2,2,c);px(g,x+3,y+4,2,2,c)};
const rhC_={},rhCab=i=>rhC_[i]||=(()=>{const c=mkc(48,70),g=c.getContext('2d'),C=RHT[i],K=C.k;
  // 간판
  px(g,7,0,34,13,K);px(g,5,1,38,12,K);px(g,4,3,40,10,K);px(g,7,1,34,11,C.a);px(g,5,3,38,9,C.a);px(g,7,1,34,1,C.l);px(g,5,3,1,8,C.l);px(g,42,3,1,8,C.d);px(g,5,11,38,1,C.d);px(g,8,3,32,7,K);
  // 화면이 든 몸통과 양옆 불빛 기둥
  slmBox(g,2,12,44,36,K,C.a,C.l,C.d);px(g,4,14,3,31,K);px(g,41,14,3,31,K);px(g,8,14,32,31,K);px(g,9,15,30,29,'#0c1230');
  // 두 짝 스피커가 든 아랫몸
  slmBox(g,4,53,40,14,K,C.a,C.l,C.d);px(g,4,53,40,3,mix(C.d,K,.5));for(const x of [12,35]){ellR(g,x,61,5,5,K);ellR(g,x,61,4,4,'#5c6484');ellR(g,x,61,3,3,'#2c3254')}px(g,19,57,10,8,K);px(g,20,58,8,6,C.d);px(g,20,58,8,1,mix(C.d,'#000000',.3));
  // 앞으로 나온 조작판
  px(g,1,45,46,10,K);px(g,0,47,48,7,K);px(g,2,46,44,2,C.l);px(g,1,48,46,4,mix(C.l,'#ffffff',.35));px(g,1,52,46,1,C.d);px(g,2,46,44,1,'#ffffff');
  px(g,3,67,11,3,K);px(g,34,67,11,3,K);px(g,4,67,9,1,C.d);px(g,35,67,9,1,C.d);return c})();
DRAW.rhym=(g,o,t)=>{const i=o.k|0,C=RHT[i],K=C.k,bt=460,T=t+i*230,b=Math.floor(T/bt),q=(T%bt)/bt,beat=Math.max(0,1-q*3);g.drawImage(rhCab(i),0,0);
  // 간판: 박자에 맞춰 뛰는 막대와 음표
  for(let j=0;j<9;j++){if(j>2&&j<6)continue;const h=1+Math.round(Math.abs(Math.sin(T/190+j*1.9))*4);px(g,10+j*3+(j>5?1:0),9-h,2,h+1,RHC[(j+b)%4]);px(g,10+j*3+(j>5?1:0),9-h,2,1,'#ffffff')}rhNoteS(g,21,4-(beat>.5?1:0),C.s);px(g,26,5,1,1,C.n);px(g,19,8,1,1,C.n);
  // 화면: 네 줄로 떨어지는 별빛
  for(let l=0;l<4;l++){const x=10+l*7;px(g,x,15,7,29,l%2?'#141c46':'#101638');px(g,x,15,1,29,'#232c60')}for(const [x,y] of [[13,18],[34,22],[25,17],[18,29]])px(g,x,y,1,1,(b+x)%3?'#3a4684':'#aab8f4');
  const seq=[0,2,1,3,2,0,3,1],hit=seq[b%8];px(g,9,39,30,1,'#e8ecff');for(let l=0;l<4;l++){const x=11+l*7;px(g,x,38,5,3,'#30386c');px(g,x+1,39,3,1,mix(RHC[l],'#30386c',.35));if(l===hit&&beat>0){g.globalAlpha=beat*.42;px(g,x-1,15,7,24,RHC[l]);g.globalAlpha=1}}
  for(let j=1;j<4;j++){const l=seq[(b+j)%8],y=Math.round(39-(j-q)*8.6);if(y<15)continue;const x=11+l*7;g.globalAlpha=.35;px(g,x+1,Math.max(15,y-4),3,4,RHC[l]);g.globalAlpha=1;px(g,x,y-1,5,3,RHC[l]);px(g,x,y-1,5,1,'#ffffff');px(g,x+2,y,1,1,'#ffffff')}
  if(beat>0){const x=13+hit*7,r=Math.round((1-beat)*4)+2;for(const [a,z] of [[-1,-1],[1,-1],[-1,1],[1,1],[0,-1.4],[0,1.4]])px(g,x+a*r,39+z*r*.8,1,1,'#ffffff')}
  // 양옆 불빛 기둥
  for(let j=0;j<7;j++){const c=(6-j+b)%7<3?RHC[(j+b)%4]:'#3a2f5c';px(g,5,15+j*4+1,1,3,c);px(g,42,15+j*4+1,1,3,c)}
  // 단추 네 개: 떨어진 줄의 단추가 눌린다
  for(let l=0;l<4;l++){const x=6+l*10,dn=l===hit&&beat>.3?1:0;px(g,x,47,7,5,K);px(g,x+1,46+dn,5,5-dn,K);px(g,x+1,47+dn,5,3,mix(RHC[l],'#000000',.25));px(g,x+1,46+dn,5,3,RHC[l]);px(g,x+2,46+dn,3,1,dn?'#ffffff':mix(RHC[l],'#ffffff',.6))}
  for(const x of [12,35]){const r=beat>.45?2:1;ellR(g,x,61,r,r,'#8c96c0');px(g,x-1,60,1,1,'#ffffff')}
  const s=['..w..','wwwww','.www.','.w.w.'];s.forEach((r,y)=>[...r].forEach((z,x)=>z==='w'&&px(g,22+x,59+y,1,1,b%2?'#ffe066':'#fff6c8')))};
/* 자리: 바닥 높이는 그대로 두고 조금 커진 만큼 위와 옆으로 */
FIX.casino.filter(o=>o.t==='slotm').forEach((o,i)=>Object.assign(o,{k:i,x:110+i*41,y:60,w:38,h:64,n:['체리 게임기','레몬 게임기','포도 게임기'][i]}));
FIX.casino.filter(o=>o.t==='rhym').forEach((o,i)=>Object.assign(o,{k:i,x:414+i*53,y:54,w:48,h:70}));MC.slotm='#e2566c';MC.rhym='#7ab8ff';
/* ---------- 리듬 게임 창 ---------- 내려오는 음표와 누르는 자리. 작은 그림을 두 배로 키워 쓴다 */
const rnC={},rnArt=(l,k)=>rnC[l*2+k]||=(()=>{const c=mkc(36,14),g=c.getContext('2d'),C=LC[l],D=mix(C,'#1a0f34',.4),K='#1c1236';if(k){px(g,3,1,30,12,'#0a0f28');px(g,1,3,34,8,'#0a0f28');px(g,3,2,30,1,C);px(g,3,11,30,1,C);px(g,2,3,1,8,C);px(g,33,3,1,8,C);px(g,4,3,28,8,mix(C,'#0c1228',.78));px(g,14,6,8,2,mix(C,'#0c1228',.3));return c}
  px(g,3,0,30,14,K);px(g,1,2,34,10,K);px(g,2,1,32,12,K);px(g,3,1,30,12,C);px(g,2,3,32,8,C);px(g,4,1,28,2,mix(C,'#ffffff',.6));px(g,3,2,2,3,mix(C,'#ffffff',.6));px(g,3,11,30,2,D);px(g,2,9,32,2,mix(C,D,.45));
  ['....w....','...www...','wwwwwwwww','.wwwwwww.','..wwwww..','.www.www.'].forEach((r,y)=>[...r].forEach((z,x)=>z==='w'&&px(g,14+x-1,4+y,1,1,'#fffbe8')));px(g,6,4,3,1,'#ffffff');return c})();
const rnBack=(()=>{let c=null;return()=>c||=(()=>{const c=mkc(180,150),g=c.getContext('2d'),r=rng(77);for(let l=0;l<4;l++)for(let y=0;y<150;y++)px(g,l*45,y,45,1,mix(l%2?'#18214e':'#131a40',mix(LC[l],'#0c1228',.72),Math.max(0,(y-70)/150)));for(let i=0;i<46;i++)px(g,r()*180,r()*118,1,1,i%5?'#3a4684':'#a8b6f0');for(let l=0;l<=4;l++){px(g,Math.min(179,l*45),0,1,150,'#33407c')}px(g,0,137,180,13,'#0c1228');px(g,0,136,180,1,'#33407c');return c})()})();
