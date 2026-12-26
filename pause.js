/* ===== 미니게임 잠깐 멈추기와 도중에 나가기 =====
   놀이 기구(arc), 특산품 놀이(spec), 별빛 채집(fire), 솜사탕(cotton), 리듬 게임(rhy)에 같은 정지 버튼을 단다.
   pz={at 멈춘 때, o 멈춘 판, go 다시 움직일 때}. 멈춘 동안에는 놀이의 그리기 차례를 통째로 건너뛰어 화면과 시간이 함께 선다.
   도중에 그만두거나 창을 닫으면 각 놀이의 끝내기를 out=1로 불러서 그때까지 얻은 것만 준다. 끝까지 한 사람의 덤(친구 보너스, 완주 보너스)은 없다 */
let pz=null;const PZC=1500;
const PZG={
  arc:{o:()=>av,on:()=>av?.st==='play'&&!cu,end(){av.out=1;avEnd()},now:()=>`은화 ${arcPay(av.k,av.s)}닢`,won:()=>av.won?`은화 ${av.won}닢`:''},
  spec:{o:()=>sg,on:()=>sg?.st==='play',end(){sg.out=1;sgEnd()},now:()=>`${sg.q.u} ${sg.s}개`,won:()=>sg.got?`${ITEMS[SPEC[sg.k]][0]} ${sg.got}개`:''},
  fire:{o:()=>ff,on:()=>ff?.st==='play',end(){ff.out=1;ffEnd()},now:()=>`은화 ${Math.floor(ff.n/5)}닢`,won:()=>[ff.won&&`은화 ${ff.won}닢`,ff.jar&&`별빛 병 ${ff.jar}개`].filter(Boolean).join(', ')},
  cotton:{o:()=>cot,on:()=>cot?.st==='play',end(){cotEnd()},now:()=>`솜 ${Math.floor(cot.p)}%`,won:()=>cot.p>=30?`${COTF[cot.f][0]} 솜사탕`:'',no:'설탕값 3닢은 돌려받았어요'},
  rhy:{o:()=>rh,on:()=>!!rh&&!rh.end&&!rh.idle,end(){rh.out=1;rhEnd()},now:()=>`은화 ${rhPay(rh.sc)}닢`,won:()=>rhPay(rh.sc)?`은화 ${rhPay(rh.sc)}닢`:''}};
const pzOn=()=>{const q=panel&&PZG[panel.t];return q&&q.on()?q:null},pzTap=()=>matchMedia('(pointer:coarse)').matches;
function pzStop(){const q=pzOn();if(!q||pz)return;pz={at:performance.now(),o:q.o(),go:0};avK.clear();sgK.clear();pzBox()}
function pzGo(){if(!pz||pz.go)return;pz.go=performance.now()+PZC;pzBox()}
function pzBox(){$('pzo')?.remove();const v=$('pB').querySelector('.sgv'),q=pzOn();if(!v||!q||!pz)return;const d=el('div','pzo');d.id='pzo';
  if(pz.go){d.append(el('b','pzn','3'));d.setAttribute('aria-hidden','true')}
  else{const r=el('div','row center');r.append(btn('이어서 하기',pzGo,'go'),btn('그만하기',()=>{pz=null;q.end()}));d.append(el('b','','잠깐 멈췄어요'),el('p','',`지금까지 ${q.now()}. 그만해도 여기까지 얻은 것은 받아요.`),r)}
  v.append(d);d.querySelector('.go')?.focus({preventScroll:true})}
/* 멈춰 있는 동안 화면 차례마다 불린다. 세는 숫자가 끝나면 풀고, 리듬 게임은 멈춘 만큼 곡을 뒤로 민다 */
function pzTick(){const q=pzOn();if(!q||q.o()!==pz.o){pz=null;$('pzo')?.remove();return}if(!pz.go)return;const n=performance.now(),left=pz.go-n;
  if(left>0){const b=$('pzo')?.querySelector('.pzn'),s=String(Math.ceil(left/(PZC/3)));if(b&&b.textContent!==s)b.textContent=s;return}
  if(panel.t==='rhy'){const d=n-pz.at;rh.t0+=d;if(rh.msg)rh.msg.at+=d;for(const p of rh.pop)p.at+=d}
  pz=null;$('pzo')?.remove();(q.o().cv||$('rhC'))?.focus?.({preventScroll:true})}
{const hold_=(t,o,f)=>function(n){if(pz&&panel?.t===t){const q=o();if(q)q.t0=t==='rhy'?q.t0:n;pzTick();return requestAnimationFrame(()=>f(performance.now()))}return this_[t](n)},this_={arc:avLoop,spec:sgLoop,fire:ffLoop,cotton:cotLoop,rhy:rhDraw};
  avLoop=hold_('arc',()=>av,t=>avLoop(t));sgLoop=hold_('spec',()=>sg,t=>sgLoop(t));ffLoop=hold_('fire',()=>ff,t=>ffLoop(t));cotLoop=hold_('cotton',()=>cot,t=>cotLoop(t));rhDraw=hold_('rhy',()=>rh,t=>rhDraw(t))}
/* 놀이하는 동안 판 아래에 정지 버튼을 둔다 */
function pzBtn(){if(!pzOn())return;const B=$('pB');let f=B.querySelector('.sgf');if(panel.t==='rhy'){const v=el('div','sgv'),c=$('rhC');c.before(v);v.append(c);f=el('div','sgf');v.after(f)}
  f.append(btn(pzTap()?'잠깐 멈추기':'잠깐 멈추기 (P)',pzStop,'pzb'));if(pz)pzBox()}
{const w=f=>function(...a){f(...a);pzBtn()};avUI=w(avUI);sgUI=w(sgUI);ffUI=w(ffUI);cotUI=w(cotUI);rhUI=w(rhUI)}
/* 하던 판을 여기서 끝내고 얻은 것을 준다. 친구와 함께하던 컬링은 내 돌의 점수만큼만 받고 빠진다 */
function pzPay(quiet){pz=null;let w='',no='';const q=pzOn();
  if(q){q.end();w=q.won();no=q.no}
  else if(panel?.t==='arc'&&cu?.id&&av?.st==='play'){const me=cu.o.indexOf(G.pid),n=me<0?0:arcPay(0,cuPts(me));cuDone=cu.id;av.st='ready';if(n){G.won+=n;w=`은화 ${n}닢`;log(`컬링을 하다가 먼저 일어났다. 은화 ${n}닢을 받았다.`);save()}}
  if((w||no)&&!quiet)toast(w?`여기까지 얻은 ${josa(w,'을','를')} 받았어요`:no)}
{const base=close_;close_=function(){if(panel)pzPay();base()};$('pX').onclick=()=>close_()}
{const base=open_;open_=function(t){if(panel)pzPay();return base(t)}}
{const base=cuLeave;cuLeave=function(){pzPay();base()}}
addEventListener('pagehide',()=>{if(on&&panel)pzPay(1)});
/* 다른 창이나 앱으로 넘어가면 저절로 멈춘다 */
document.addEventListener('visibilitychange',()=>{if(document.hidden)pzStop()});
/* P로 멈추고 잇는다. 멈춘 동안에는 놀이 글쇠가 먹지 않는다 */
addEventListener('keydown',e=>{if(!on||typing(e)||e.ctrlKey||e.metaKey||e.altKey||e.isComposing||!pz&&!pzOn())return;const stop=()=>{e.preventDefault();e.stopPropagation()};
  if(e.code==='KeyP'){stop();if(!e.repeat)pz?pzGo():pzStop();return}
  if(!pz||e.code==='Space'&&e.target.tagName==='BUTTON'&&e.target.closest('#pzo'))return;
  if(e.code==='KeyE'||e.code==='Space'){stop();if(!e.repeat)pzGo();return}
  if(KEYM[e.code]||/^(Key[DFJK]|Digit\d|Numpad\d)$/.test(e.code))stop()},true);
