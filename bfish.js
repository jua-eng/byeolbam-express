/* ===== 온천에 푼 물고기 =====
   잡은 물고기, 성게, 미역을 온천탕에 푼다. G.bfi: 내가 풀어 둔 것 {종류: 수}. 미니 오리처럼 내가 열차에 있는 동안 모두에게 보인다.
   헤엄치는 길은 이름표와 시각으로 정해져서 자리를 주고받지 않아도 모두에게 거의 같은 곳에 보인다. 사람을 피하는 것만 화면마다 따로 계산한다 */
const BFK=['smelt','trout','carp','goldfish','mackerel','octopus','ayu','starfish','crab','petalf','koi','clownf','tang','puffer','seahorse','urchin','kelp'],BFM=30,BFB=[170,390,160,194],BFS=['starfish','urchin','kelp'],BF=new Map();
const bfAll=o=>BFK.reduce((a,k)=>a+(num(o?.[k],0,BFM)|0),0),bfN=()=>bfAll(G.bfi),bfBag=()=>BFK.filter(k=>G.items[k]);
/* 친구에게는 종류 한 글자와 수 두 글자씩만 보낸다 */
const bfEnc=o=>BFK.map((k,i)=>o?.[k]?i.toString(36)+(o[k]|0).toString(36).padStart(2,'0'):'').join(''),bfDec=s=>{const o={};let n=0;for(let i=0;i+2<s.length&&n<BFM;i+=3){const k=BFK[parseInt(s[i],36)],c=Math.min(BFM-n,parseInt(s.substr(i+1,2),36)||0);if(k&&c>0&&!o[k]){o[k]=c;n+=c}}return o};
/* from [x, y]: 방금 푼 자리. 거기서 제 길로 헤엄쳐 간다 */
function bfSet(pid,o,from){let e=BF.get(pid);if(!e)BF.set(pid,e=new Map());const ids=new Set();
  for(const k of BFK)for(let j=0;j<(o[k]|0);j++){const id=k+j;ids.add(id);if(e.has(id))continue;const h=mdHash(pid+k,j),r=i=>mdHash(pid+k+i,j)%1000/1000,d={k,h,x0:BFB[0]+r(1)*(BFB[1]-BFB[0]),y0:BFB[2]+r(2)*(BFB[3]-BFB[2]),a:r(3)*TAU,b:r(4)*TAU,c:r(5)*TAU,v:.8+r(6)*.5,ox:0,oy:0,f:h&1?1:-1};
    if(k==='kelp')d.y0=BFB[2]+18+r(2)*14;if(from){const p=bfPath(d,Date.now()/1000);d.ox=from[0]-p[0]+(r(7)-.5)*26;d.oy=from[1]-p[1]+(r(8)-.5)*10}e.set(id,d)}
  for(const id of e.keys())if(!ids.has(id))e.delete(id)}
/* 시각 t(초)에 있을 자리 */
function bfPath(d,t){if(BFS.includes(d.k))return[d.x0,d.y0];const m=(BFB[0]+BFB[1])/2,w=(BFB[1]-BFB[0])/2,n=(BFB[2]+BFB[3])/2,q=(BFB[3]-BFB[2])/2,s=d.v*({octopus:.55,seahorse:.4,puffer:.7,crab:.35}[d.k]||1);
  return[m+w*(.66*Math.sin(t*s*.17+d.a)+.34*Math.sin(t*s*.41+d.b)),d.k==='crab'?d.y0:n+q*(.6*Math.sin(t*s*.23+d.c)+.4*Math.sin(t*s*.61+d.a))]}
let bfStr='';
function bfSync(){const ids=new Set();if(bfN()){ids.add(G.pid);const s=bfEnc(G.bfi);if(s!==bfStr||!BF.has(G.pid)){bfStr=s;bfSet(G.pid,G.bfi)}}
  eachF(()=>{const s=typeof F.p.bw==='string'?F.p.bw.slice(0,BFK.length*3):'';if(!s)return;ids.add(F.pid);const e=BF.get(F.pid);if(e?.s===s)return;bfSet(F.pid,bfDec(s),e&&F.room==='onsen'&&G.room==='onsen'?[clamp(F.x+F.f*26,...BFB.slice(0,2)),clamp(F.y,...BFB.slice(2))]:null);BF.get(F.pid).s=s});
  for(const k of BF.keys())if(!ids.has(k))BF.delete(k)}
STEPS.push(dt=>{bfSync();if(G.room!=='onsen'||!BF.size)return;const s=Math.min(.05,dt/1000),t=Date.now()/1000,W=[];
  if(P.sit?.bath||P.sit?.tub)W.push([P.x,P.y]);eachF(()=>{if(F.room==='onsen'&&Fpos&&(F.p.st===2||tubeOf(F.p)))W.push([Fpos.x,Fpos.y])});for(const q of ghosts())if(q.room==='onsen'&&q.st==='bath')W.push([q.x,q.y]);
  for(const e of BF.values())for(const d of e.values()){const p=bfPath(d,t),q=Math.exp(-s*.9),x=d.x,y=d.y;d.ox*=q;d.oy*=q;if(!BFS.includes(d.k))for(const [a,b] of W){const X=p[0]+d.ox-a,Y=p[1]+d.oy-b;if(Math.abs(X)<20&&Math.abs(Y)<11){d.ox+=(X>0?1:-1)*46*s;if(d.k!=='crab')d.oy+=(Y>0?1:-1)*20*s}}
    d.x=clamp(p[0]+d.ox,BFB[0],BFB[1]);d.y=clamp(p[1]+d.oy,BFB[2],BFB[3]+(d.k==='kelp'?4:0));if(x!==undefined&&Math.abs(d.x-x)>s*2)d.f=d.x>x?1:-1}});
/* 미역 한 포기: 뿌리는 바닥에, 잎은 물결을 따라 흔들린다 */
function bfKelp(g,x,y,d,t){px(g,x-5,y,11,2,'rgba(20,70,70,.35)');[[-4,15,0],[0,21,1],[4,13,2]].forEach(([a,h,i])=>{for(let j=0;j<h;j++){const q=x+a+Math.round(Math.sin(t/620+d.a+i-j*.28)*j*.13),w=j<2||j>h-3?1:j%5<3?3:2;px(g,q-(w>>1)-1,y-j,w+2,1,'#1d5a44');}for(let j=0;j<h;j++){const q=x+a+Math.round(Math.sin(t/620+d.a+i-j*.28)*j*.13),w=j<2||j>h-3?1:j%5<3?3:2;px(g,q-(w>>1),y-j,w,1,i===1?'#4db87e':'#3a9c6c');if(w>1)px(g,q-(w>>1),y-j,1,1,i===1?'#8fe0a8':'#6cc890')}})}
/* 온천에서는 물고기를 작게 그린다: 큰 그림(28x20)을 줄인 다음 원래 그림에 있던 색으로 되돌리고, 눈과 테두리를 다시 찍는다 */
const BFW=17,BFH=12,bfC={};
/* 줄이면 뭉개지는 것은 따로 찍는다 */
const BFR={octopus:[3,0,['...kkkkk...','..kllllrk..','.klrrrrrrk.','.krrrrrrrk.','.krwerrwek.','.krwerrwek.','.krrrddrrk.','kkrprrrprkk','krrkrrrkrrk','krdkrdrkdrk','kdk.kdk.kdk','.k...k...k.'],{k:'#5e1c30',r:'#e0616a',l:'#ffa79c',d:'#b83e4c',p:'#ffc4b8',w:'#ffffff',e:'#1a1a2a'}],
  urchin:[3,1,['p.....p.....p','.p.p..p..p.p.','..pk.kpk.kp..','...kkvvvkk...','.pkvlvvvvvkp.','..kvvvvvvvk..','ppkvwvvvwvkpp','..kvwvvvwvk..','.pkvvvovvvkp.','...kkvvvkk...','..pk.kpk.kp..','.p.p..p..p.p.'],{p:'#b79ae0',k:'#2c1c40',v:'#5e4088',l:'#a98ad8',w:'#ffffff',o:'#ffb0c0'}],
  seahorse:[5,0,['...kk.k.','..koykok','.kyyyyok','kyyeyyyk','kkkyyyok','..koylyk','..kyllrk','..kyllrk','..kylyok','...kyyk.','...kyok.','.kkkyok.','.koyyk..','..kkk...'],{k:'#8a4a1c',y:'#f5a83c',o:'#e08a2c',l:'#ffe0a0',e:'#1a1a2a',r:'#ff7a5a'}]};
function bfArt(k){if(bfC[k])return bfC[k];if(BFR[k]){const c=mkc(BFW+2,BFH+2),[x,y,L,q]=BFR[k];rowsAt(c.getContext('2d'),x,y,L,q);return bfC[k]=c}const im=fishArt(k),D=im.getContext('2d').getImageData(0,0,28,20).data,at=(x,y)=>{const i=(y*28+x)*4;return x>=0&&y>=0&&x<28&&y<20&&D[i+3]>120?[D[i],D[i+1],D[i+2]]:null},L=c=>c[0]*.3+c[1]*.59+c[2]*.11,c=mkc(BFW+2,BFH+2),g=c.getContext('2d'),S=28/BFW,M=[];
  for(let y=0;y<BFH;y++)for(let x=0;x<BFW;x++){const n=new Map();let all=0,hit=0;for(let j=Math.floor(y*S);j<(y+1)*S;j++)for(let i=Math.floor(x*S);i<(x+1)*S;i++){all++;const q=at(i,j);if(!q||L(q)<48&&(!at(i-1,j)||!at(i+1,j)||!at(i,j-1)||!at(i,j+1)))continue;hit++;const s='#'+q.map(v=>v.toString(16).padStart(2,'0')).join('');n.set(s,(n.get(s)||0)+1)}
    if(hit<all*.34)continue;const s=[...n].sort((a,b)=>b[1]-a[1])[0][0];M.push([x,y,s])}
  const has=new Set(M.map(q=>q[0]+','+q[1])),base=M.map(q=>q[2]).sort((a,b)=>M.filter(q=>q[2]===b).length-M.filter(q=>q[2]===a).length)[0]||'#888888',edge=k==='clownf'?'#7a3418':mix(base,'#141a34',.62);
  for(const [x,y] of M)for(const [a,b] of [[-1,0],[1,0],[0,-1],[0,1]])if(!has.has(x+a+','+(y+b)))px(g,x+a+1,y+b+1,1,1,edge);for(const [x,y,s] of M)px(g,x+1,y+1,1,1,s);
  for(const [x,y] of BFE[k]||[])px(g,x+1,y+1,1,2,'#1a1a2a');return bfC[k]=c}
/* 눈 자리(줄인 그림의 칸) */
const BFE={smelt:[[4,5]],trout:[[3,5]],carp:[[3,5]],goldfish:[[5,5]],mackerel:[[3,5]],ayu:[[4,5]],petalf:[[4,5]],koi:[[4,5]],clownf:[[3,5]],tang:[[3,5]],puffer:[[4,4]],crab:[[6,1],[10,1]],starfish:[[7,5],[9,5]]};
function bfPaint(g,d,t){const x=Math.round(d.x),y=Math.round(d.y);if(d.k==='kelp')return bfKelp(g,x,y+4,d,t);const im=bfArt(d.k),still=BFS.includes(d.k),X=-9,Y=-7;px(g,x-5,y+(still||d.k==='crab'?5:8),10,1,'rgba(20,70,80,.22)');px(g,x-3,y+(still||d.k==='crab'?6:9),6,1,'rgba(20,70,80,.14)');
  g.save();g.translate(x,y+(d.k==='seahorse'?Math.round(Math.sin(t/500+d.b)*2):0));if(d.f>0&&!still)g.scale(-1,1);
  if(still||['octopus','seahorse','crab'].includes(d.k))g.drawImage(im,X,Y);
  else for(let i=0;i<3;i++){const w=i<2?7:5;g.drawImage(im,i*7,0,w,BFH+2,X+i*7,Y+(i===2?Math.round(Math.sin(t/130+d.b)):0),w,BFH+2)} // 꼬리만 살랑거린다
  g.restore()}
{const base=waterFloor;waterFloor=function(list,g){base(list,g);if(G.room!=='onsen'||!BF.size)return;const o=FIX.onsen.find(q=>q.t==='bath'),t=performance.now(),L=[...BF.values()].flatMap(e=>[...e.values()]).filter(d=>d.x!==undefined).slice(0,120).sort((a,b)=>BFS.includes(b.k)-BFS.includes(a.k)||a.y-b.y);
  // 물 밖으로는 그려지지 않는다. 사람과 오리보다 아래에 있다
  list.push({b:1.2,f:()=>{g.save();g.beginPath();g.rect(o.x+9,o.y+8,o.w-18,o.h-21);g.clip();g.globalAlpha=.9;for(const d of L)bfPaint(g,d,t);g.globalAlpha=1;for(let i=0;i<14;i++)px(g,o.x+14+(i*61+Math.sin(t/900+i)*9)%(o.w-34),o.y+14+i*13%(o.h-34),7+i%3*3,1,'rgba(255,255,255,.35)');g.restore()}})}}
PUBS.push(()=>({bw:bfN()?bfEnc(G.bfi):null}));
/* ----- 풀기와 건지기 ----- */
function bfPut(L){if(G.room!=='onsen')return toast('온천칸의 온천탕에 풀 수 있어요');const o=G.bfi||={};let left=BFM-bfN(),got=[];for(const [k,c] of L){const n=Math.min(c,G.items[k]||0,left);if(n<=0)continue;add(k,-n);o[k]=(o[k]|0)+n;left-=n;got.push([k,n])}
  if(!got.length)return left<=0?toast(`온천에는 한 사람이 ${BFM}마리까지 풀 수 있어요`):0;const x=clamp(P.x+P.face*(P.sit?.bath?26:40),BFB[0],BFB[1]),y=P.sit?.bath?clamp(P.y,BFB[2],BFB[3]):174;bfSet(G.pid,o,[x,y]);bfStr=bfEnc(o);spl.push({x,y,at:performance.now()});puff(x,y,'#ffffff',14);bell(hz(9),0,.07,.2);bell(hz(4),.08,.07,.3);
  const n=got.reduce((a,q)=>a+q[1],0),[k]=got[0];log(got.length>1?`바다와 강에서 온 친구들 ${n}마리를 온천에 풀었다. 첨벙첨벙!`:k==='kelp'?`미역 ${n}줄기를 온천에 심었다. 하늘하늘 흔들린다.`:k==='urchin'?'성게를 온천 바닥에 살살 내려놓았다. 밟지 않게 조심하자.':`${josa(ITEMS[k][0]+(n>1?` ${n}마리`:''),'을','를')} 온천에 풀었다. 기분 좋게 헤엄친다.`);feel(1,4);bfDone()}
function bfTake(L){const o=G.bfi;if(!o)return;let n=0;for(const [k,c] of L){const m=Math.min(c,o[k]|0);if(m<=0)continue;o[k]-=m;if(!o[k])delete o[k];add(k,m);n+=m}if(!n)return;bfSync();bell(hz(9),0,.06,.2);log(L.length>1?`온천에 풀어 둔 것 ${n}개를 모두 건져서 가방에 넣었다.`:`${josa(ITEMS[L[0][0]][0],'을','를')} 건져서 가방에 넣었다.`);bfDone()}
function bfDone(){save();pushPresence(1);renderUI();if(panel?.t==='bfish')XUI.bfish()}
PT.bfish='온천에 물고기 풀기';
XUI.bfish=()=>{const g=el('div','goods'),n=bfN(),B=bfBag(),o=G.bfi||{},top=el('div','row');for(const k of BFK){const a=G.items[k]||0,b=o[k]|0;if(!a&&!b)continue;const d=el('div'),t=el('div','',ITEMS[k][0]),w=el('div','duo');d.innerHTML=iconSvg(k);t.append(el('small','',`가방 ${a} · 온천 ${b}`));w.append(btn('풀기',()=>bfPut([[k,1]]),'go',!a||n>=BFM),btn('건지기',()=>bfTake([[k,1]]),'',!b));d.append(t,w);g.append(d)}
  top.append(btn('가방에 있는 것 모두 풀기',()=>bfPut(B.map(k=>[k,99])),'',!B.length||n>=BFM),btn('모두 건지기',()=>bfTake(BFK.map(k=>[k,99])),'',!n));
  $('pB').replaceChildren(el('p','sub',`온천에 내가 푼 것 ${n} / ${BFM}. 내가 열차에 있는 동안 친구들에게도 보여요. 언제든 다시 건질 수 있어요.`),...(g.children.length?[top,g]:[el('p','','풀어 줄 물고기가 없어요. 마을에서 낚시하거나 바닷속에서 잡아 오세요.')]))};
{const base=use;use=function(k){return G.room==='onsen'&&BFK.includes(k)&&G.items[k]?say(ITEMS[k][0],`온천에 ${k==='kelp'?'심을':'풀어 줄'} 수 있다.`,[[k==='kelp'?'온천에 심는다':'온천에 풀어 준다',()=>bfPut([[k,1]])],['다른 일을 한다',()=>base(k)],['그만둔다',null]]):base(k)}}
MENUS.push((m,o)=>G.room==='onsen'&&(P.sit?.bath||o?.act==='bath')&&!P.carry&&(bfN()||bfBag().length)?[...(m||[]),['물고기를 풀거나 건진다',()=>open_('bfish')]]:m);
