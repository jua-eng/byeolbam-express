/* ===== 가방 =====
   겉 칸(BAGN개)은 화면 옆에 늘 보이고, 나머지는 가방 속에 들어 있다. 물건을 누르고 다른 칸을 누르거나 끌어다 놓으면 자리가 바뀐다.
   G.bagv=겉 칸 순서(빈칸은 null), G.bagi=가방 속 순서. 카메라, 회중시계, 띄워 둔 튜브는 '@'로 시작하는 이름을 쓴다 */
const BAGN=16,BAGX={'@cam':()=>!!G.cam,'@warp':()=>!!G.warp,'@tube':()=>!!G.tube};
let bagSel=null,bagDrag=null,bagK='',bagSkip=0;
const bagHave=()=>[...Object.keys(BAGX).filter(k=>BAGX[k]()),...Object.keys(G.items).filter(k=>ITEMS[k])];
/* 없어진 물건은 빼고, 새로 생긴 물건은 겉의 빈칸부터 채운다. 일부러 가방 속에 넣은 물건은 그대로 둔다 */
function bagSync(){const have=new Set(bagHave()),seen=new Set(),once=k=>have.has(k)&&!seen.has(k)&&!!seen.add(k);
  const v=Array.isArray(G.bagv)?G.bagv:[];G.bagv=Array.from({length:BAGN},(_,i)=>once(v[i])?v[i]:null);G.bagi=(Array.isArray(G.bagi)?G.bagi:[]).filter(once);
  for(const k of have)if(!seen.has(k)){const i=G.bagv.indexOf(null);if(i<0)G.bagi.push(k);else G.bagv[i]=k}}
const bagAt=p=>!p?null:(p.s==='o'?G.bagv[p.i]:G.bagi[p.i])||null;
/* 두 칸의 물건을 서로 바꾼다. 빈칸이면 옮긴다 */
function bagSwap(a,b){const x=bagAt(a),y=bagAt(b);if(!x||a.s===b.s&&a.i===b.i)return false;const put=(p,k)=>{if(p.s==='o')G.bagv[p.i]=k;else if(p.i<G.bagi.length)G.bagi[p.i]=k;else G.bagi.push(k)};
  put(b,x);put(a,y);G.bagi=G.bagi.filter(Boolean);clack(.1);save();return true}
const bagName=k=>k==='@cam'?'카메라':k==='@warp'?'순간이동 회중시계':k==='@tube'?'물에 띄운 오리 튜브':ITEMS[k][0],bagIcon=k=>k==='@cam'?'camera':k==='@warp'?'warp':k==='@tube'?'dtube':k;
const bagSay=k=>k==='@cam'?'꺼내서 목에 걸고 C를 누르면 사진을 찍는다.':k==='@warp'?'누르면 지도가 열린다.':k==='@tube'?'물에 떠 있는 튜브를 다시 가져온다.':ITEMS[k][1];
function bagUse(k){if(k==='@warp'){if(playable())open_('map')}else if(k==='@cam'){if(playable())camFlip()}else if(k==='@tube'){if(!S.busy)tubeBack()}else if(playable())isEat(k)||TOOL(k)?hold(k):use(k)}

/* ---------- 화면 옆 겉 칸 ---------- */
function bagItem(k){if(k==='@warp')return warpSlot();if(k==='@tube')return tubeSlot();const cam=k==='@cam',b=btn('',()=>bagUse(k),(cam?camOn():holding(k))?'on':'');b.innerHTML=iconSvg(bagIcon(k));if(!cam)b.append(el('b','',G.items[k]));
  b.setAttribute('aria-label',cam?camOn()?'카메라 넣기':'카메라 꺼내기':`${ITEMS[k][0]} ${G.items[k]}개`);b.onpointerenter=e=>tipAt(cam?camOn()?'카메라: 클릭하면 넣는다':'카메라: 클릭하면 꺼낸다':`${ITEMS[k][0]}: ${ITEMS[k][1]}`,e);b.onpointerleave=()=>tipAt('');return b}
function bagInv(){bagSync();const k=JSON.stringify([G.bagv,G.bagi,G.items,P.hold?.k,P.bal,camOn(),F?.name]);if(k===bagK)return;bagK=k;$('inv').replaceChildren(...G.bagv.map(q=>q?bagItem(q):el('i')));$('bagBtn').textContent=G.bagi.length?`가방 열기 · 속에 ${G.bagi.length}`:'가방 열기';if(panel?.t==='bag')bagUI()}
const bagOpen=()=>{if(panel?.t==='bag')return close_();if(playable())open_('bag')};
$('bagBtn').onclick=bagOpen;
addEventListener('keydown',e=>{if(e.code==='KeyB'&&!e.repeat&&on&&!e.isComposing&&!typing(e)&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&(panel?.t==='bag'||playable())){e.preventDefault();bagOpen()}});

/* ---------- 가방 창 ---------- */
PT.bag='가방';XUI.bag=()=>{bagSel=bagDrag=null;bagUI()};
function bagTap(p){if(bagSkip>Date.now())return;if(bagSel&&bagAt(bagSel)){const same=bagSel.s===p.s&&bagSel.i===p.i;if(!same)bagSwap(bagSel,p);bagSel=null}else bagSel=bagAt(p)?p:null;renderUI();bagUI()}
function bagSlot(p){const k=bagAt(p),b=btn('',()=>bagTap(p),bagSel?.s===p.s&&bagSel.i===p.i?'sel':k&&holding(k)?'on':'');b.dataset.s=p.s;b.dataset.i=p.i;
  if(!k){b.setAttribute('aria-label',p.s==='o'?`겉 칸 ${p.i+1}, 비어 있음`:'가방 속 빈칸');return b}
  b.innerHTML=iconSvg(bagIcon(k));if(k[0]!=='@')b.append(el('b','',G.items[k]));b.setAttribute('aria-label',`${bagName(k)}${k[0]==='@'?'':` ${G.items[k]}개`}, ${p.s==='o'?'겉 칸':'가방 속'}`);
  b.onpointerenter=e=>{if(e.pointerType==='mouse'&&!bagDrag?.on)tipAt(bagName(k),e)};b.onpointerleave=()=>tipAt('');
  b.onpointerdown=e=>{if(e.pointerType==='mouse'&&!e.button)bagDrag={p,k,x:e.clientX,y:e.clientY,on:0}};return b}
addEventListener('pointermove',e=>{const d=bagDrag;if(!d)return;if(!d.on){if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<7)return;d.on=1;tipAt('');d.e=el('div','bagfly');d.e.innerHTML=iconSvg(bagIcon(d.k));document.body.append(d.e)}
  d.e.style.left=e.clientX+'px';d.e.style.top=e.clientY+'px'});
const bagDrop=e=>{const d=bagDrag;bagDrag=null;if(!d?.on)return;d.e.remove();bagSkip=Date.now()+60;if(e.type!=='pointerup'||panel?.t!=='bag'||bagAt(d.p)!==d.k)return;
  const t=document.elementFromPoint(e.clientX,e.clientY),s=t?.closest?.('.bagw button[data-s]'),box=t?.closest?.('.bagin'),to=s?{s:s.dataset.s,i:+s.dataset.i}:box?{s:'i',i:G.bagi.length}:null;if(to&&bagSwap(d.p,to)){bagSel=null;renderUI();bagUI()}};
addEventListener('pointerup',bagDrop);addEventListener('pointercancel',bagDrop);
/* 고른 물건: 설명과 할 수 있는 일 */
function bagInfo(){const d=el('div','baginfo'),k=bagAt(bagSel);if(!k){d.append(el('p','sub','물건을 누른 다음 옮길 칸을 누르세요. 물건이 있는 칸을 누르면 서로 바뀌어요. 마우스로는 끌어다 놓아도 돼요.'));return d}
  const t=el('div'),r=el('div','row'),act=f=>()=>{close_();f();renderUI()};d.innerHTML=iconSvg(bagIcon(k));t.append(el('b','',bagName(k)),el('p','sub',bagSay(k)));
  r.append(btn(k==='@cam'?camOn()?'넣기':'꺼내기':k==='@warp'?'지도 열기':k==='@tube'?'가져오기':holding(k)?'내려놓기':isEat(k)||TOOL(k)?'들기':'쓰기',act(()=>P.hold?.k===k?putBack():bagUse(k)),'go'));
  if(k[0]!=='@'&&F)r.append(sureBtn(`${F.name}에게 건네기`,'b'+k,()=>{give(k);if(!bagAt(bagSel)||bagAt(bagSel)!==k)bagSel=null;renderUI();bagUI()}));
  const out=bagSel.s==='o',free=G.bagv.indexOf(null);if(out||free>=0)r.append(btn(out?'가방 속으로 넣기':'겉 칸으로 꺼내기',()=>{bagSwap(bagSel,out?{s:'i',i:G.bagi.length}:{s:'o',i:free});bagSel=null;renderUI();bagUI()}));
  t.append(r);d.append(t);return d}
function bagUI(){if(panel?.t!=='bag')return;bagSync();tipAt('');const B=$('pB'),old=B.querySelector('.bagin .inv'),y=old?.scrollTop||0,top=B.scrollTop,w=el('div','bagw'),
    sec=(cls,name,sub,slots)=>{const s=el('section',cls),h=el('h4','',name),g=el('div','inv');h.append(el('small','',sub));g.append(...slots);s.append(h,g);return s},n=Math.max(24,Math.ceil((G.bagi.length+1)/6)*6);
  w.append(sec('bagout','겉 칸',`화면에 늘 보여요 · ${G.bagv.filter(Boolean).length} / ${BAGN}`,G.bagv.map((_,i)=>bagSlot({s:'o',i}))),sec('bagin','가방 속',`넣어 둔 물건 ${G.bagi.length}가지`,Array.from({length:n},(_,i)=>bagSlot({s:'i',i}))));
  const f=document.activeElement?.closest?.('.bagw button[data-s]')?.dataset;B.replaceChildren(bagInfo(),w);w.querySelector('.bagin .inv').scrollTop=y;B.scrollTop=top;if(f)w.querySelector(`button[data-s="${f.s}"][data-i="${f.i}"]`)?.focus({preventScroll:true})}

/* ---------- 양옆 칸 ---------- 넓은 화면에서는 왼쪽(나, 가방)과 오른쪽(친구, 미니맵, 수첩)을 따로 쌓아서 높이가 달라도 틈이 벌어지지 않는다 */
{const wide=matchMedia('(min-width:1181px)'),app=$('app'),R_=el('div');R_.id='rcol';const lay=()=>{if(wide.matches){$('lcol').prepend($('me'));app.append(R_);R_.append($('you'),$('mini'),$('note'))}else{app.prepend($('me'));$('main').after($('you'),$('mini'),$('lcol'),$('note'));R_.remove()}};lay();wide.addEventListener('change',lay)}
