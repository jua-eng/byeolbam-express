/* ===== 앉기 고정 =====
   앉거나 누워 있을 때 오른쪽 아래에 뜨는 버튼. 켜 두면 방향키, E, 화면 클릭으로는 일어나거나 움직이지 않는다.
   버튼을 다시 누르거나 '일어난다'를 고르면 풀리고, 친구가 업거나 해서 자리를 뜨게 되어도 저절로 풀린다 */
let pinOn=false,pinTold=false,pinKey='';const pinBtn=btn('앉기 고정',()=>{pinBtn.blur();if(!P.sit&&!P.lie)return;pinOn=!pinOn;pinTold=false;keys.clear();P.go=null;clack(.15);bell(hz(pinOn?12:7),0,.05,.2);pinUI()},'ov');pinBtn.id='pinBtn';pinBtn.hidden=true;$('chatHint').before(pinBtn);
pinned=()=>pinOn&&!!(P.sit||P.lie);
pinShake=()=>{pinBtn.classList.remove('no');void pinBtn.offsetWidth;pinBtn.classList.add('no');if(!pinTold){pinTold=true;toast('자리가 고정되어 있어요. 오른쪽 아래 버튼을 누르면 풀려요')}};
function pinUI(){const can=on&&!!(P.sit||P.lie);if(!can)pinOn=false;const k=[can&&!panel&&$('talk').hidden,pinOn,!!P.lie].join();if(k===pinKey)return;pinKey=k;pinBtn.hidden=!(can&&!panel&&$('talk').hidden);pinBtn.textContent=pinOn?'고정 풀기':P.lie?'눕기 고정':'앉기 고정';pinBtn.setAttribute('aria-pressed',pinOn)}
STEPS.push(pinUI);
/* 물속이나 침대에서는 E와 가운데 버튼도 일어나는 버튼이다. 낚시 중에는 그대로 쓴다 */
const pinE=()=>!P.fish&&!!(P.lie||P.sit?.bath||P.sit?.tub),pinFree=()=>on&&pinned()&&!panel&&$('talk').hidden;
addEventListener('keydown',e=>{if(!pinFree()||e.isComposing||typing(e)||e.ctrlKey||e.metaKey||e.altKey)return;if(!KEYM[e.code]&&!((e.code==='KeyE'||e.code==='Space')&&pinE()))return;e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)pinShake()},true);
for(const t of ['pointerdown','click'])$('screen').addEventListener(t,e=>{if(!pinFree())return;const d=e.target.closest?.('.dpad button'),a=e.target.closest?.('#actBtn');if(!d&&!(a&&pinE()))return;e.preventDefault();e.stopPropagation();if(t==='click')pinShake()},true);
