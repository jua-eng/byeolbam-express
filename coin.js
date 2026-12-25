/* ===== 접속 코인과 희귀 상점(동물 풍선), 벚꽃마을 솜사탕 기계 ===== */

/* ---------- 접속 코인: 타고 있는 시간이 한 시간 쌓일 때마다 하나 ---------- */
const CCMS=36e5;let ccLast=Date.now(),ccWas='';
function ccTick(){const n=Date.now(),d=n-ccLast;ccLast=n;if(!on||G.tut||window.SAVE_STOP)return ccUI();
  // 화면을 내려 두면 시계가 가끔만 돌아서 1분 남짓까지는 이어서 센다. 컴퓨터가 잠들었던 시간은 빼고 센다
  G.ct=(G.ct||0)+clamp(d,0,95e3);while(G.ct>=CCMS){G.ct-=CCMS;G.cc=(G.cc||0)+1;ding();toast('한 시간 동안 함께해서 접속 코인을 받았어요!');log(`접속 코인을 하나 받았다. 지금 ${G.cc}개.`);save();if(panel?.t==='coin')ccShop()}ccUI()}
function ccUI(){const k=on?`접속 코인 ${G.cc||0}개`:'';if(k===ccWas)return;ccWas=k;$('ccN').textContent=k;$('ccN').title='한 시간 타고 있을 때마다 하나씩 받아요'}
const ccLeft=()=>Math.max(1,Math.ceil((CCMS-(G.ct||0))/6e4));
setInterval(()=>{ccTick();const q=$('ccT');if(q)q.textContent=ccLeft()},5000);
$('ccBtn').onclick=()=>{if(playable()||P.sit)open_('coin')};

/* ---------- 동물 풍선 ---------- [이름, 값, 몸 색, 밝은 색, 테두리, 소개] */
const BALA={bal_rab:['토끼 풍선',2,'#ffdce8','#ffffff','#b9708c','귀가 쫑긋한 분홍 토끼 풍선'],bal_cat:['고양이 풍선',2,'#ffbe6a','#ffe6b8','#9c5a24','줄무늬 고양이 풍선'],bal_mou:['쥐 풍선',2,'#bcc8e4','#eaf0ff','#5d6a90','귀가 커다란 쥐 풍선'],bal_par:['앵무새 풍선',3,'#f0605a','#ffb4a4','#8a2434','부리가 노란 앵무새 풍선'],bal_bea:['곰 풍선',3,'#cc9060','#f2d0a4','#6c4022','포동포동한 곰 풍선'],bal_sha:['상어 풍선',4,'#74b0e4','#d4ecff','#2c5888','이빨이 귀여운 상어 풍선']};
for(const k in BALA){const [n,,c,l,o,d]=BALA[k];BALN[k]=1;ITEMS[k]=[n,`접속 코인 상점의 희귀한 물건. ${d}. 손에 들면 머리 위로 둥실 떠오른다`];const e=k.slice(4);
  ICON[k]=e==='sha'?['...b....','..bbb...','b.bbbbb.','bbbbbkbb','bbwwwwwb','b..www..','....n...','....n...']:[e==='rab'?'.w...w..':e==='mou'?'bb...bb.':e==='par'?'...r....':'x.....x.',e==='rab'?'.w...w..':e==='mou'?'bbxxxbb.':'xxxxxxx.','xxxxxxx.','xkxxxkx.','xxxyxxx.','.xxxxx..','...n....','...n....'].map(r=>r.replace(/x/g,{rab:'w',cat:'o',mou:'b',par:'r',bea:'n'}[e]))}
const balC={};
function balArt(k){if(balC[k])return balC[k];const [,,c,l,o]=BALA[k],e=k.slice(4),S=mkc(48,50),g=S.getContext('2d'),ov=(g,x,y,rx,ry,c)=>{for(let j=-ry;j<=ry;j++){const w=Math.round(rx*Math.sqrt(1-(j/(ry+.4))**2));px(g,x-w,y+j,w*2+1,1,c)}},d=mix(c,o,.32);
  // 고양이 귀: 바깥 선이 얼굴 옆선으로 그대로 이어진다. 가운데(x=24)를 기준으로 좌우가 같다
  const catE=(f,y0,y1,m)=>{for(let y=y0;y<y1;y++){const q=y-9,a=Math.round(12-q*.22)+m,b=Math.min(21-m,Math.round(12.5+q*.95)-m,m?a+4:99),w=b-a+1;if(w>0){f(a,y,w);f(48-b,y,w)}}};
  // 바탕 모양
  if(e==='rab'){ov(g,17,11,4,11,c);ov(g,31,11,4,11,c)}if(e==='cat')catE((x,y,w)=>px(g,x,y,w,1,c),9,24,0);if(e==='mou'){ov(g,12,15,8,8,c);ov(g,36,15,8,8,c)}if(e==='bea'){ov(g,13,15,5,5,c);ov(g,35,15,5,5,c)}if(e==='par'){ov(g,24,9,2,5,c);ov(g,20,11,2,4,c);ov(g,28,11,2,4,c);ov(g,9,32,4,8,c);ov(g,39,32,4,8,c)}
  if(e==='sha'){ov(g,26,28,18,11,c);for(let j=0;j<10;j++)px(g,21+j*.3,11+j,Math.round(2+j*.9),1,c);for(let j=0;j<9;j++){px(g,3+j*.7,17+j,5,1,c);px(g,3+j*.7,37-j,5,1,c)}for(let j=0;j<7;j++)px(g,20-j*.6,36+j,Math.max(2,8-j),1,d)}else ov(g,24,28,e==='mou'?14:16,13,c);
  px(g,23,41,3,3,c);px(g,22,43,5,1,c);
  const O=mkc(48,50),h=O.getContext('2d');for(const [a,b] of [[-1,0],[1,0],[0,-1],[0,1]])h.drawImage(S,a,b);h.globalCompositeOperation='source-in';px(h,0,0,48,50,o);h.globalCompositeOperation='source-over';h.drawImage(S,0,0);
  // 아래쪽 그늘은 모양 안에만
  const M=mkc(48,50),m=M.getContext('2d');m.drawImage(S,0,0);m.globalCompositeOperation='source-in';px(m,0,0,48,50,d);m.globalCompositeOperation='destination-out';m.fillStyle='#000';m.beginPath();m.ellipse(e==='sha'?28:23,24,e==='sha'?20:17,14,0,0,TAU);m.fill();m.clearRect(0,0,48,24);h.drawImage(M,0,0);
  const E=(x,y)=>{px(h,x,y,3,4,'#33263a');px(h,x,y,1,2,'#ffffff')},ck=(x,y)=>px(h,x,y,4,2,'#ff9ab0');
  if(e==='rab'){ov(h,17,11,2,8,'#ffa9c4');ov(h,31,11,2,8,'#ffa9c4');E(16,27);E(30,27);ck(11,33);ck(34,33);px(h,23,31,3,2,'#e8648a');px(h,22,34,2,1,o);px(h,25,34,2,1,o);px(h,24,33,1,1,o)}
  if(e==='cat'){catE((x,y,w)=>px(h,x,y,w,1,'#ff9aa4'),13,20,2);for(const x of [20,24,28])px(h,x,16,2,x===24?6:4,'#e08a34');px(h,9,29,4,1,'#e08a34');px(h,9,32,4,1,'#e08a34');px(h,36,29,4,1,'#e08a34');px(h,36,32,4,1,'#e08a34');E(16,27);E(30,27);ov(h,24,34,5,3,l);px(h,23,31,3,2,'#e8646c');px(h,22,35,2,1,o);px(h,25,35,2,1,o);px(h,24,34,1,1,o)}
  if(e==='mou'){ov(h,12,15,5,5,'#ffb8c8');ov(h,36,15,5,5,'#ffb8c8');E(17,27);E(29,27);ck(13,33);ck(33,33);px(h,23,32,3,2,'#e8648a');px(h,14,35,5,1,o);px(h,30,35,5,1,o);px(h,24,34,1,2,o);px(h,23,36,3,2,'#ffffff')}
  if(e==='bea'){ov(h,13,15,3,3,l);ov(h,35,15,3,3,l);E(16,26);E(30,26);ck(10,32);ck(35,32);ov(h,24,33,6,4,l);px(h,22,30,5,3,'#4a2c20');px(h,24,33,1,2,'#4a2c20');px(h,22,35,2,1,'#4a2c20');px(h,25,35,2,1,'#4a2c20')}
  if(e==='par'){ov(h,9,32,3,7,'#4a8ae0');ov(h,39,32,3,7,'#4a8ae0');px(h,8,27,2,5,'#ffd050');px(h,39,27,2,5,'#ffd050');ov(h,16,27,6,6,'#fff4e8');ov(h,32,27,6,6,'#fff4e8');E(16,25);E(30,25);ck(10,35);ck(35,35);ov(h,24,31,4,3,'#ffd050');px(h,22,34,5,2,'#f0a830');px(h,23,36,3,2,'#f0a830');px(h,23,29,1,1,'#b87820');px(h,26,29,1,1,'#b87820')}
  if(e==='sha'){ov(h,29,35,13,3,l);px(h,34,24,3,4,'#24304a');px(h,34,24,1,2,'#ffffff');px(h,38,29,4,2,'#ff9ab0');for(let i=0;i<5;i++){px(h,30+i*2,31,2,1,'#2c4468');px(h,30+i*2,32,1,2,'#ffffff')}for(const x of [22,25])px(h,x,26,1,5,d)}
  // 풍선처럼 반짝이는 자국
  px(h,e==='sha'?14:12,22,2,5,'rgba(255,255,255,.85)');px(h,e==='sha'?15:13,20,3,2,'rgba(255,255,255,.85)');return balC[k]=O}
const balP=new Map();
/* 풍선은 늘 손 위(앞쪽 21칸)를 제자리로 삼는다. 걸으면 그 자리에서 살짝 끌려오며 출렁이고, 돌아서면 반대쪽 손 위로 천천히 넘어간다.
   s {x, y 사람 자리, o, p 사람에게서 떨어진 가로·세로, v, w 그 빠르기, m 걷는 빠르기} */
function balSway(id,x,y,f,t){let s=balP.get(id);if(!s||t-s.t>400||t<s.t){balP.set(id,s={x,y,t,o:f*21,p:0,v:0,w:0,m:0,n:0});return s}
  const dt=(t-s.t)/1000;if(dt<=0)return s;let dx=x-s.x,dy=y-s.y;if(Math.hypot(dx,dy)>60)dx=dy=0;s.x=x;s.y=y;s.t=t;s.m+=(dx/dt-s.m)*(1-Math.exp(-dt*9));s.n+=(Math.hypot(dx,dy)/dt-s.n)*(1-Math.exp(-dt*7));
  s.v-=dx*2.2;s.w-=dy*1.6;const k=Math.min(1,s.n/60),to=f*21-clamp(s.m*.03,-4,4)+Math.sin(t/230)*2.4*k,up=Math.sin(t/170)*2*k;
  for(let h=dt;h>0;h-=.012){const q=Math.min(h,.012);s.v+=((to-s.o)*46-s.v*6.4)*q;s.w+=((up-s.p)*46-s.w*6.4)*q;s.o+=s.v*q;s.p+=s.w*q}
  s.o=clamp(s.o,-30,30);s.p=clamp(s.p,-7,7);return s}
function balDraw(g,x,y,f,k,o,look,t,q=[0,0],i=0){const s=balSway(o.pid||'me',x,y,f,t);x=Math.round(x);y=Math.round(y);const hx=x+f*(o.hold?-11:11),hy=y-12,lag=clamp(s.o-f*21,-15,15),bx=Math.round(x+s.o+q[0]+Math.sin(t/900+x*.01+i*1.7)*1.6),by=Math.round(y-62+q[1]+Math.sin(t/640+i*1.3)*2+s.p),ey=by+17;
  for(let j=0;j<=40;j++){const q=j/40,w=q*(1-q)*2;if(o.bals?.length>1||o.hold&&o.bals){const u=1-q,d=o.hold?-f:f;px(g,u*u*hx+2*u*q*(x+d*27)+q*q*bx+Math.sin(q*6+t/500+i)*.8*w,u*u*hy+2*u*q*(y-54)+q*q*ey,1,2,'#f4ead8')}else px(g,hx+(bx-hx)*q-lag*w*.7+Math.sin(q*6+t/500)*1.2*w,hy+(ey-hy)*q,1,2,'#f4ead8')}g.drawImage(balArt(k),bx-24,by-28);px(g,hx-2,hy-1,4,4,SKINS[look.s]?.[1]||'#ffe3d0')}

/* 여러 개를 함께 든다: 다른 물건은 앞손에 들고, 풍선 줄은 뒷손으로 옮겨 쥔다. 풍선은 부채처럼 벌어진다 */
const BALP=[[],[[0,0]],[[-15,-4],[15,0]],[[0,-24],[-20,0],[20,2]],[[-14,-30],[17,-27],[-22,0],[20,2]],[[-18,-32],[18,-30],[-32,-2],[32,0],[0,2]],[[0,-46],[-29,-30],[29,-28],[-34,0],[34,2],[0,-10]]],BALMAX=6;
const holding=k=>P.hold?.k===k||P.bal.includes(k),balsOf=p=>Array.isArray(p?.bl)?p.bl.filter(k=>BALA[k]).slice(0,BALMAX):[];
function balHold(k){const i=P.bal.indexOf(k),n=ITEMS[k][0];if(i>=0){P.bal=P.bal.filter(q=>q!==k);log(`${josa(n,'을','를')} 가방에 넣었다.`)}else{P.bal=[...P.bal,k].slice(-BALMAX);log(P.bal.length>1?`${josa(n,'을','를')} 더 들었다. 풍선 ${P.bal.length}개가 두둥실!`:`${josa(n,'을','를')} 들었다. 머리 위로 둥실 떠올랐다.`);bell(hz(9),0,.05,.25)}pushPresence(1);renderUI()}
/* 온천에서는 앞쪽 폭포에 가리지 않게 그보다 나중에 그린다 */
function balPush(list,g,b,x,y,f,o,look,t){if(!o.bals?.length)return;const q=G.room==='onsen'&&FIX.onsen.find(q=>q.t==='bath'),L=BALP[o.bals.length];list.push({b:(q?Math.max(b,q.y+q.h-6):b)+.3,f:()=>o.bals.forEach((k,i)=>balDraw(g,x,y,f,k,o,look,t,L[i],i))})}
PUBS.push(()=>({bl:P.bal.length?P.bal:0}));
MENUS.push(m=>P.bal.length&&(playable()||P.sit)&&!P.fish?[...(m||[]),[P.bal.length>1?`풍선 ${P.bal.length}개를 가방에 넣는다`:`${josa(ITEMS[P.bal[0]][0],'을','를')} 가방에 넣는다`,()=>{P.bal=[];pushPresence(1);renderUI()}]]:m);

PT.coin='접속 코인 상점';XUI.coin=()=>ccShop();
function ccShop(){if(panel?.t!=='coin')return;const B=$('pB'),g=el('div','zog'),p=el('p','sub');p.append(`가진 접속 코인 ${G.cc||0}개. 타고 있는 시간이 한 시간 쌓일 때마다 하나씩 받아요. 다음 코인까지 `,Object.assign(el('b','',String(ccLeft())),{id:'ccT'}),'분');B.replaceChildren(p,g);
  for(const k in BALA){const [n,c,,,,d]=BALA[k],e=el('article','zoc'),v=el('canvas'),t=el('div'),r=el('div','row');v.width=56;v.height=62;v.dataset.k=k;t.append(el('b','',n),el('p','sub',d+(G.items[k]?`. 가방에 ${G.items[k]}개`:'')));r.append(btn(`접속 코인 ${c}개`,()=>{if((G.cc||0)<c)return;G.cc-=c;add(k);ding();log(`${josa(n,'을','를')} 접속 코인 ${c}개로 샀다.`);toast(`${josa(n,'을','를')} 가방에 넣었어요. 가방에서 눌러 들어 보세요`);save();ccUI();ccShop()},'go',(G.cc||0)<c));t.append(r);e.append(v,t);g.append(e)}
  const loop=t=>{if(!g.isConnected)return;requestAnimationFrame(loop);for(const v of g.querySelectorAll('canvas')){const q=v.getContext('2d'),i=Object.keys(BALA).indexOf(v.dataset.k),b=Math.round(Math.sin(t/640+i)*2);px(q,0,0,56,62,'#8fbfe8');for(const [x,y,w] of [[4,12,14],[36,40,16],[30,8,9]]){px(q,x,y,w,3,'#c4e0f6');px(q,x+2,y-2,w-5,2,'#c4e0f6')}for(let j=0;j<16;j++)px(q,28+Math.sin(j/4+t/500)*1.2,46+b+j,1,1,'#f4ead8');q.drawImage(balArt(v.dataset.k),4,3+b)}};requestAnimationFrame(loop)}

/* ---------- 솜사탕 ---------- */
const COTF=[['딸기','#ffb0cc','#ffdcea','#e07ea6'],['소다','#a4d8f8','#dcf2ff','#6aa8d8'],['레몬','#ffe68c','#fff8d0','#dcb04c'],['포도','#ccb0f4','#ece0ff','#9676cc']];
COTF.forEach(([n],i)=>{for(const big of [0,1]){const k=(big?'cob':'cot')+i,c='pbyv'[i];COTN[k]=[i,big];ITEMS[k]=[(big?'왕 ':'')+n+' 솜사탕',big?'벚꽃마을 기계로 가장 크게 감은 솜사탕. 얼굴보다 크다':'벚꽃마을 기계로 직접 감은 솜사탕'];EAT[k]=big?[5,35,25]:[5,22,15];PRICE[k]=big?3:1;ICON[k]=big?['.wcccc..','wccccccc','cccwcccc','cccccccc','.cccccc.','..cccc..','...n....','...n....'].map(r=>r.replace(/c/g,c)):['........','..wcc...','.cccccc.','.ccwccc.','..cccc..','...n....','...n....','...n....'].map(r=>r.replace(/c/g,c))}});
/* 몽실몽실한 덩어리 */
function cotPuff(g,x,y,r,i,t=0){const [,c,l,d]=COTF[i];if(r<1.5)return;const P_=[[0,0,1],[-.62,.12,.62],[.62,.1,.64],[-.32,-.58,.62],[.36,-.55,.6],[0,.5,.7]],C=(a,b,q,k)=>{for(let j=-q;j<=q;j++){const w=Math.round(Math.sqrt(Math.max(0,q*q+.6-j*j)));px(g,Math.round(x+a)-w,Math.round(y+b)+j,w*2+1,1,k)}};for(const [a,b,s] of P_)C(a*r,b*r,Math.round(r*s*.86)+1,d);for(const [a,b,s] of P_)C(a*r,b*r,Math.round(r*s*.86),c);C(-r*.34,-r*.5,Math.round(r*.4),l);C(r*.4,-r*.34,Math.round(r*.22),l);for(let j=0;j<5;j++){const a=j*1.9+.6;px(g,x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.5+1,Math.max(2,r*.3),1,j%2?d:l)}}
function cotHeld(g,x,y,f,h,look){const [i,big]=COTN[h.k],n=h.n||0,eat=Date.now()-(h.at||0)<SIP,X=Math.round(x)+f*(eat?10:17),Y=Math.round(y)-(eat?21:26),r=(big?12:8)*[1,.8,.58,.3][n];for(let j=0;j<14;j++)px(g,x+f*(eat?9:12)+f*j*.3,y-10-j,2,1,j%4?'#fff6e6':'#e0b8a0');cotPuff(g,X,Y-(big?6:2),r,i);px(g,x+f*(eat?9:12)-1,y-12,4,4,SKINS[look.s]?.[1]||'#ffe3d0')}

/* 기계 */
{const base=villageObjs;villageObjs=k=>{const a=base(k);if(k===4)a.push({t:'cotm',n:'솜사탕 기계',d:'설탕을 넣고 막대를 빙글빙글 돌리면 솜사탕이 감긴다.',x:424,y:342,w:46,h:60,k,act:'cotm',dep:12});return a}}
MC.cotm='#ffb0cc';
DRAW.cotm=(g,o,t)=>{const p=(x,y,w,h,c)=>px(g,x,y,w,h,c);for(let j=0;j<9;j++)for(let i=0;i<6;i++){const a=1+i*7.4-j*.0;p(a,j+(j<2?0:0),8,1,i%2?'#ffffff':'#ff8fb4')}p(1,0,44,1,'#ffd0e0');for(let i=0;i<6;i++)p(2+i*7.4,9,6,2,i%2?'#f0e4ec':'#e8709c');p(0,8,46,1,'#d05a88');for(const x of [3,41]){p(x,10,2,26,'#e8c8a0');p(x,10,1,26,'#fff0d8')}
  p(4,34,38,20,'#ffb4cc');p(4,34,38,2,'#ffe0ea');p(4,50,38,4,'#e07ea6');p(8,38,30,10,'#fff6f0');cotPuff(g,15,42,3,0);cotPuff(g,23,42,3,1);cotPuff(g,31,42,3,2);for(const x of [9,33]){ovl(g,x+2,55,4,4,'#6a4a5c');ovl(g,x+2,55,2,2,'#d8b8c8')}
  ovl(g,23,31,17,5,'#8a94ac');ovl(g,23,30,17,5,'#d8e0ee');ovl(g,23,30,14,3,'#a8b4cc');const f=Math.floor(t/3800)%4;for(let i=0;i<9;i++){const a=t/260+i*.7;p(23+Math.cos(a)*11,30+Math.sin(a)*2.4,3,1,COTF[f][i%2?1:2])}p(21,27,4,4,'#f0f4fa');cotPuff(g,31,19+Math.sin(t/700),6,f);p(31,24,1,8,'#fff6e6')};
ACT.cotm=o=>[['솜사탕을 만든다 · 은화 3닢',()=>open_('cotton')],['살펴본다',tell(o.n,o.d,2)]];
PT.cotton='솜사탕 만들기';let cot=null;const COW=240,COH=150,COT=16;
XUI.cotton=()=>{cot={st:'ready',f:cot?.f||0,a:0,w:0,p:0,at:0,L:[]};cotUI()};
function cotUI(){const B=$('pB'),w=el('div','sg'),h=el('div','sgh'),v=el('div','sgv'),f=el('div','sgf'),c=el('canvas');c.width=COW*3;c.height=COH*3;c.tabIndex=0;c.setAttribute('role','img');c.setAttribute('aria-label','솜사탕 기계 안쪽');cot.cv=c;cot.h=h;
  const pt=e=>{const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*COW-120,y=((e.clientY-b.top)/b.height*COH-86)*1.6;return Math.hypot(x,y)<10?null:Math.atan2(y,x)};
  c.onpointermove=e=>{if(cot.st!=='play')return;const a=pt(e);if(a===null)return;if(cot.pa!==undefined){let d=a-cot.pa;d=Math.atan2(Math.sin(d),Math.cos(d));cot.mv=(cot.mv||0)+Math.abs(d);cot.a=a}cot.pa=a};c.onpointerdown=e=>{e.preventDefault();c.focus({preventScroll:true});cot.pa=pt(e)??cot.pa;try{c.setPointerCapture(e.pointerId)}catch{}};c.style.touchAction='none';
  c.onkeydown=e=>{const k=KEYM[e.code];if(k==='left'||k==='right'||e.code==='Space'){e.preventDefault();e.stopPropagation();cot.k=k==='left'?-1:1}};c.onkeyup=c.onblur=()=>{cot.k=0};
  if(cot.st==='ready'){const r=el('div','row center');f.append(r,el('p','','맛을 고르고, 통 안에서 막대를 빙글빙글 돌려 솜을 감아요.'),el('p','sub','마우스나 손가락으로 원을 그리거나 방향키를 눌렀다 뗐다 해요. 초록 칸 빠르기를 지키면 크게 감겨요. 너무 빠르면 솜이 흩어져요.'));COTF.forEach(([n],i)=>{const b=btn(n+'맛',()=>{cot.f=i;cotUI()});b.setAttribute('aria-pressed',cot.f===i);r.append(b)})}
  if(cot.st==='end')f.append(el('p','sgr',cot.p>=100?`얼굴보다 큰 왕 ${COTF[cot.f][0]} 솜사탕 완성!`:cot.p>=30?`몽실몽실한 ${COTF[cot.f][0]} 솜사탕 완성!`:'솜이 조금밖에 안 감겼어요.'),el('p','sub',cot.p>=30?'가방에 넣었어요. 가방에서 누르면 손에 들고, Q로 한 입씩 먹어요.':'설탕값은 돌려받았어요. 초록 칸 빠르기로 돌려 보세요.'),btn('하나 더',()=>{cot.st='ready';cot.p=0;cotUI()},'go'));
  v.append(c);if(cot.st==='ready')v.append(btn('시작 · 은화 3닢',cotStart,'go',G.won<3));w.append(h,v,f);B.replaceChildren(w);if(!cot.run){cot.run=1;cot.t0=0;requestAnimationFrame(cotLoop)}}
function cotStart(){if(G.won<3)return;G.won-=3;Object.assign(cot,{st:'play',p:0,at:0,w:0,mv:0,k:0,L:[],pa:undefined});save();cotUI();renderUI();cot.cv.focus({preventScroll:true})}
function cotEnd(){cot.st='end';const k=cot.p>=100?'cob'+cot.f:cot.p>=30?'cot'+cot.f:'';if(k){add(k);ding();feel(2,6);if(someF(()=>F.room==='st'))nearUp(1);log(`${josa(ITEMS[k][0],'을','를')} 직접 만들었다.`)}else G.won+=3;save();cotUI();renderUI()}
const COZ=[4,9.5]; // 알맞은 빠르기(초당 도는 각도)
function cotLoop(t){if(panel?.t!=='cotton'||!cot?.cv?.isConnected){if(cot)cot.run=0;return}const dt=Math.min(.05,(t-(cot.t0||t))/1000);cot.t0=t;const q=cot,play=q.st==='play',[,C,L,D]=COTF[q.f];
  if(play&&dt){q.at+=dt;if(q.k){q.kw=Math.min(15,(q.kw||0)+15*dt);q.kd=q.k}else q.kw=Math.max(0,(q.kw||0)-7*dt);if(q.kw>0){q.a+=q.kw*(q.kd||1)*dt;q.mv+=q.kw*dt}q.w+=((q.mv||0)/dt-q.w)*(1-Math.exp(-dt*5));q.mv=0;const ok=q.w>=COZ[0]&&q.w<=COZ[1];q.p=Math.min(100,q.p+dt*(ok?9.4:q.w<COZ[0]?q.w*.7:1));if(ok&&(q.sn=(q.sn||0)+dt)>.5){q.sn=0;bell(hz(SCALE[Math.floor(q.p/13)%8]+12),0,.035,.3)}if(q.w>COZ[1]&&Math.random()<.5)q.L.push({x:120+Math.cos(q.a)*58,y:86+Math.sin(q.a)*36,vx:Math.cos(q.a)*70,vy:Math.sin(q.a)*45-20,l:.7});if(q.at>=COT||q.p>=100)cotEnd()}
  else if(!play){q.a+=dt*1.4;q.w*=.95}
  const g=q.cv.getContext('2d');g.setTransform(3,0,0,3,0,0);px(g,0,0,COW,COH,'#ffe4ec');for(let i=0;i<12;i++)px(g,i*20,0,10,COH,'#ffd6e2');for(let y=128;y<COH;y++)px(g,0,y,COW,1,'#e8a0ba');px(g,0,127,COW,1,'#c87898');
  const E=(x,y,rx,ry,c)=>{for(let j=-ry;j<=ry;j++){const w=Math.round(rx*Math.sqrt(1-(j/(ry+.4))**2));px(g,x-w,y+j,w*2,1,c)}};E(120,96,84,48,'#8a94ac');E(120,90,84,48,'#6a748e');E(120,88,84,48,'#eef2fa');E(120,88,77,43,'#a4b0c8');E(120,90,75,41,'#c4cfe2');
  for(let i=0;i<110;i++){const a=i*2.399+t/(q.w>COZ[1]?120:240),r=34+(i*37%38),x=120+Math.cos(a)*r,y=88+Math.sin(a)*r*.56;px(g,x,y,3+i%4,1,i%3?L:C)}E(120,88,17,10,'#7a86a0');E(120,85,16,9,'#f4f7fc');E(120,85,11,6,'#b8c4da');for(let i=0;i<6;i++){const a=t/90+i*TAU/6;px(g,120+Math.cos(a)*13-1,85+Math.sin(a)*7,2,2,C)}
  for(const s of q.L){s.l-=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=60*dt;px(g,s.x,s.y,5,2,C)}q.L=q.L.filter(s=>s.l>0);
  const x=120+Math.cos(q.a)*56,y=86+Math.sin(q.a)*31,r=3+q.p*.2;for(let j=-4;j<30;j++)px(g,x+j*.35,y+j,3,1,j%6<2?'#ff9ab8':'#fffaf0');if(q.p>0||q.st!=='ready')cotPuff(g,x,y-2+Math.sin(t/90)*(play?.8:0),r,q.f);
  // 빠르기 막대
  px(g,28,8,184,13,'#5a3a4c');px(g,30,10,180,9,'#fff6f0');const X=v=>30+clamp(v/14,0,1)*180;px(g,X(COZ[0]),10,X(COZ[1])-X(COZ[0]),9,'#9ad88a');px(g,X(q.w)-2,6,4,17,'#5a3a4c');px(g,X(q.w)-1,7,2,15,q.w>=COZ[0]&&q.w<=COZ[1]?'#4a9a4a':'#e05a7a');
  const tx=q.st==='play'?`솜 ${Math.floor(q.p)}% · ${Math.ceil(COT-q.at)}초`:`${COTF[q.f][0]}맛`;if(q.h.textContent!==tx)q.h.textContent=tx;requestAnimationFrame(cotLoop)}
