/* ===== 게임 화면 크기 =====
   화면의 왼쪽, 오른쪽, 아래쪽 테두리나 아래 모서리를 끌면 크기가 바뀐다. 두 번 누르면 처음 크기로 돌아간다.
   넓은 창(1181px부터)에서는 가로와 세로를, 좁은 창에서는 세로만 바꾼다. 크기는 이 기기에만 저장한다: sz = {w, h 넓은 창, nh 좁은 창}
   양옆 칸까지 들어갈 자리가 모자랄 만큼 넓히면 양옆 칸이 화면 아래로 내려간다(.gbig) */
const SZK=NSK+'gsize',SZW=[420,300],szWide=matchMedia('(min-width:1181px)');let szTry=0,sz=(q=>q&&typeof q==='object'&&!Array.isArray(q)?q:{})(lsGet(SZK));
const gbox=el('div');gbox.id='gbox';$('screen').before(gbox);gbox.append($('screen'));if(typeof lkBar!=='undefined')gbox.after(lkBar);
const szWrap=document.querySelector('.wrap'),szRoom=()=>{const c=getComputedStyle(szWrap.parentElement);return Math.floor(document.documentElement.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight))};
const szMaxH=()=>Math.max(420,Math.round(innerHeight*1.3));
function szSet(){const A=$('app'),W=szWide.matches,lk_=document.body.classList.contains('lkon'),side=lk_?274:532,room=szRoom(),w0=szTry||sz.w,w=W&&w0?clamp(num(w0,0,9999,900),SZW[0],room):0,h=W?sz.h:sz.nh,big=!!w&&w+side>room;
  A.classList.toggle('gbig',big);A.style.gridTemplateColumns=w&&!big?lk_?`${w}px 262px`:`246px ${w}px 262px`:'';A.style.justifyContent=w&&!big?'center':'';szWrap.style.maxWidth=w?Math.max(1500,big?room:w+side)+'px':'';gbox.style.width=w?w+'px':'';
  mcv.style.height=h?clamp(num(h,0,9999,560),SZW[1],szMaxH())+'px':'';mcv.style.minHeight=h?'0':''}
const szSave=()=>lsSet(SZK,sz);
function szReset(){if(szWide.matches)delete sz.w,delete sz.h;else delete sz.nh;szSave();szSet()}
/* 튜토리얼 시범: 테두리가 반짝이고, 넓은 창에서는 화면이 한 번 줄었다가 돌아온다. 저장된 크기는 건드리지 않는다 */
let szDm=0;function szDemo(v){cancelAnimationFrame(szDm);gbox.classList.toggle('demo',!!v);if(v)gdEl.classList.add('free'); // 안내를 듣는 동안에도 테두리만은 끌 수 있다
  if(szTry){szTry=0;szSet()}if(!v||!szWide.matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const w=gbox.offsetWidth,t0=performance.now()+500,f=t=>{const u=clamp((t-t0)/2400,0,1);szTry=u<1?Math.round(w*(1-.16*Math.sin(u*Math.PI)**2)):0;szSet();if(u<1)szDm=requestAnimationFrame(f)};szDm=requestAnimationFrame(f)}
const szTip=el('div');szTip.id='szTip';szTip.hidden=true;gbox.append(szTip);let szD=null;
for(const k of ['l','r','b','bl','br']){const h=el('div','szh '+k);h.title='끌어서 화면 크기를 바꿔요. 두 번 누르면 처음 크기로 돌아가요';gbox.append(h);
  h.onpointerdown=e=>{if(e.button||szD)return;e.preventDefault();h.setPointerCapture(e.pointerId);keys.clear();szD={id:e.pointerId,x:e.clientX,y:e.clientY+scrollY,w:gbox.offsetWidth,h:mcv.offsetHeight,go:0};if(szTry){cancelAnimationFrame(szDm);szTry=0;szSet()}gbox.classList.add('drag')};
  h.onpointermove=e=>{if(szD?.id!==e.pointerId)return;const dx=e.clientX-szD.x,dy=e.clientY+scrollY-szD.y;if(!szD.go&&Math.hypot(dx,dy)<4)return;szD.go=1;
    if(szWide.matches&&/[lr]/.test(k))sz.w=Math.round(clamp(szD.w+dx*(k.includes('l')?-2:2),SZW[0],szRoom())); // 화면이 가운데에 있어서 양쪽이 함께 넓어진다
    if(k.includes('b'))sz[szWide.matches?'h':'nh']=Math.round(clamp(szD.h+dy,SZW[1],szMaxH()));
    szSet();szTip.hidden=false;szTip.textContent=`${gbox.offsetWidth} × ${mcv.offsetHeight}`};
  h.onpointerup=h.onpointercancel=e=>{if(szD?.id!==e.pointerId)return;const g=szD.go;szD=null;szTip.hidden=true;gbox.classList.remove('drag');if(g)szSave()};
  h.ondblclick=()=>{szReset();toast('화면을 처음 크기로 돌려놓았어요')}}
addEventListener('resize',szSet);szWide.addEventListener('change',szSet);new MutationObserver(szSet).observe(document.body,{attributes:true,attributeFilter:['class']});szSet();
setParts.unshift(()=>on?setBox('게임 화면',el('p','',szWide.matches?'화면의 왼쪽, 오른쪽, 아래쪽 테두리나 아래 모서리를 끌면 크기가 바뀌어요.':'화면 아래쪽 테두리를 끌면 높이가 바뀌어요.'),btn('처음 크기로',()=>{szReset();toast('화면을 처음 크기로 돌려놓았어요')})):null);
