/* ===== 야광봉 색 ===== 처음에는 파란색. 다른 색은 접속 코인 3개로 하나씩 사고, 접속 코인 상점이나 꾸미기에서 언제든 바꾼다
   G.lc 지금 색, G.lo 산 색들. 친구에게는 색 번호만 보낸다. 번호로 기억하므로 새 색은 끝에만 더한다 */
const LCC=3,LCRB=14,LCBK=15,GLCOL=[['파랑','#4a8cff'],['하늘','#7ad8ff'],['민트','#5ff0c8'],['초록','#3fcf62'],['연두','#b4f04e'],['노랑','#ffe04a'],['주황','#ff9a3c'],['빨강','#ff4a4a'],['산호','#ff8f80'],['분홍','#ff7ab8'],['자주','#e04ad0'],['보라','#a070ff'],['남색','#4a50d8'],['하양','#f4f8ff'],['무지개','#ff9ad0'],['검정','#16131f']];
const lcRbC=[...Array(24)].map((_,i)=>{const f=n=>{const k=(n+i/2)%12;return Math.round(255*(.64-.36*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')};return'#'+f(0)+f(8)+f(4)}),lcRb=u=>lcRbC[((Math.floor(u*24)%24)+24)%24];
const lcHas=i=>i===0||Array.isArray(G.lo)&&G.lo.includes(i),lcFix=v=>Number.isInteger(v)&&GLCOL[v]?v:0,lcMine=()=>lcHas(lcFix(G.lc))?lcFix(G.lc):0,lcOf=pid=>{if(pid===G.pid)return lcMine();const c=byPid(pid);return c?lcFix(fOf(c).p.lc):0};
PUBS.push(()=>({lc:lcMine()}));
const lcBg=i=>i===LCRB?'linear-gradient(135deg,#ff6a6a,#ffd84a,#6ae07a,#5ab4ff,#c07aff)':i===LCBK?'radial-gradient(circle,#16131f 52%,#b7a6ff 58%)':GLCOL[i][1];
function lcSet(i){if(!lcHas(i))return;G.lc=i;save();bell(hz(12+i),0,.05,.3);if(on){pushPresence(1);log(`야광봉을 ${GLCOL[i][0]}색으로 바꿨다. ‘응원하기’를 누르면 흔든다.`)}}
function lcBuy(i){if(lcHas(i)||(G.cc||0)<LCC)return;G.cc-=LCC;(G.lo||=[]).push(i);G.lc=i;ding();log(`${GLCOL[i][0]}색 야광봉을 접속 코인 ${LCC}개로 샀다.`);toast(`야광봉이 ${GLCOL[i][0]}색으로 빛나요`);save();pushPresence(1);ccUI();ccShop()}
/* 꾸미기: 가진 색만 */
function lcGrp(){const d=el('div','grp'),r=el('div','row');d.append(el('span','','야광봉 색'));GLCOL.forEach(([n],i)=>{if(!lcHas(i))return;const b=btn(n,()=>{lcSet(i);const B=$('pB'),y=B.scrollTop;studioUI();B.scrollTop=y}),s=el('i');s.style.background=lcBg(i);b.prepend(s);b.setAttribute('aria-pressed',lcMine()===i);r.append(b)});if(on&&GLCOL.some((_,i)=>!lcHas(i)))r.append(btn('다른 색 사기',()=>{lcSel=-1;open_('coin')}));d.append(r);return d}
/* 접속 코인 상점: 색을 누르면 미리 보고, 가진 색이면 바로 바뀐다 */
let lcSel=-1;{const base=ccShop;ccShop=function(){base();if(panel?.t!=='coin')return;const at=GLCOL[lcSel]?lcSel:lcMine(),e=el('article','zoc lcc'),v=el('canvas'),t=el('div'),g=el('div','lcg'),r=el('div','row'),n=GLCOL.filter((_,i)=>lcHas(i)).length;v.width=80;v.height=72;
  GLCOL.forEach(([q],i)=>{const b=btn('',()=>{lcSel=i;if(lcHas(i)&&lcMine()!==i)lcSet(i);const B=$('pB'),y=B.scrollTop;ccShop();B.scrollTop=y}),s=el('i');s.style.background=lcBg(i);b.append(s,el('span','',q),el('small','',lcMine()===i?'쓰는 중':lcHas(i)?'있음':`코인 ${LCC}`));b.setAttribute('aria-pressed',at===i);b.className=lcHas(i)?'':'no';g.append(b)});
  t.append(el('b','','야광봉 색'),el('p','sub',`응원할 때 흔드는 야광봉의 색이에요. 한 번 산 색은 여기나 꾸미기에서 언제든 바꿔요. ${GLCOL.length}가지 중 ${n}가지를 가지고 있어요.`));
  r.append(lcHas(at)?el('span','sub',`지금 ${GLCOL[at][0]}색을 쓰고 있어요`):btn(`${GLCOL[at][0]}색 사기 · 접속 코인 ${LCC}개`,()=>lcBuy(at),'go',(G.cc||0)<LCC));t.append(g,r);e.append(v,t);const w=el('div','zog lcw');w.append(e);$('pB').insertBefore(w,$('pB').children[1]||null);
  const loop=T=>{if(!e.isConnected)return;requestAnimationFrame(loop);const q=v.getContext('2d'),sp=sprite(G.look,G.art);px(q,0,0,80,72,'#2b2f58');px(q,0,58,80,14,'#3d4376');for(let i=0;i<8;i++)px(q,i*31%78,i*17%50,1,1,'#ffffff');if(sp){drawChar(q,sp,40,66,1,T);lcTry=at;cheerDraw(q,40,66,G.pid,SKINS[normLook(G.look).s][1],T);lcTry=-1}};requestAnimationFrame(loop)};
 const open=XUI.coin;XUI.coin=()=>{lcSel=-1;open()}}
