/* ===== 탭 여러 개로 놀기 ===== 운영자만 할 수 있다(user.isOwner). 다른 사람은 이 브라우저에서 한 번에 한 탭만 탄다
   탭마다 다른 캐릭터로, 같은 방이든 다른 방이든 따로 탈 수 있다. 한 캐릭터의 은화와 가방이 둘로 갈라지지 않도록
   타고 있는 동안에는 그 캐릭터를 이 탭이 맡아 두고(navigator.locks, 탭이 닫히면 저절로 풀린다), 다른 탭에서는 고를 수 없게 한다 */
const CHL=NSK+'ride.',CH1=NSK+'solo',chLocks=(()=>{try{return navigator.locks||null}catch{return null}})();
let chMine='',chFree=null;const chSelf=new Set(); // chSelf: 이 탭이 맡는 중이거나 막 놓는 중인 캐릭터
let chMulti=false;const chWho=(async()=>{try{const u=await window.claude?.use?.('user');chMulti=await u?.isOwner?.()===true}catch{}return chMulti})();
const chAsk=pid=>new Promise(r=>{const end=()=>{if(chMine!==pid)chSelf.delete(pid)};chSelf.add(pid);try{chLocks.request(chMulti?CHL+pid:CH1,{ifAvailable:true},l=>{if(!l){end();return r(false)}chMine=pid;return new Promise(d=>{chFree=d;r(true)})}).then(end,()=>{end();r(true)})}catch{end();r(true)}});
/* 새로고침한 탭은 옛 화면이 막 닫히는 중일 수 있어서 잠깐 기다려 본다 */
async function chTake(pid){if(!chLocks||chMine===pid)return true;await Promise.race([chWho,wait(window.ACCT?15000:3000)]);chDrop();for(let i=0;i<8;i++){if(await chAsk(pid))return true;await wait(250)}return false}
function chDrop(){const f=chFree;chFree=null;chMine='';f?.()}
async function chScan(){if(!chLocks)return;const me=new Set(chSelf);let q;try{q=await chLocks.query()}catch{return}const now=new Set(q.held.map(l=>l.name).filter(n=>n.startsWith(CHL)).map(n=>n.slice(CHL.length)).filter(p=>!chSelf.has(p)&&!me.has(p))),same=now.size===chBusy.size&&[...now].every(p=>chBusy.has(p));
  if(!same){chBusy.clear();for(const p of now)chBusy.add(p);if(!on){chFresh();charsUI();chPick()}}}
/* 다른 탭에서 더 나중까지 놀았으면 그 기록으로 바꾼다 */
function chFresh(){if(on)return;const o=charOf(G.pid);if(o&&o.at>G.at)useChar(o)}
const chName=p=>charOf(p)?.name||'이 캐릭터';
/* 고르려던 캐릭터가 다른 탭에 있으면 비어 있는 캐릭터로 바꿔 준다 */
function chPick(){if(!chMulti||on||joining||docked||!chBusy.has(G.pid)||document.documentElement.classList.contains('back'))return;const nm=chName(G.pid),o=ME.ch.filter(p=>!chBusy.has(p)).map(charOf).filter(Boolean).sort((a,b)=>b.at-a.at)[0];
  if(o)useChar(o);else if(ME.ch.length<CMAX){const f=fresh();f.bgm=G.bgm;useChar(f)}else return;$('err').textContent=`${josa(nm,'은','는')} 다른 탭에서 타고 있어요. 여기서는 다른 캐릭터로 탈 수 있어요.`}
const charsUI1=charsUI;charsUI=function(){charsUI1();const me=chBusy.has(G.pid);for(const b of $('chars').querySelectorAll('[data-pid]'))if(chBusy.has(b.dataset.pid)){b.disabled=true;b.querySelector('small').textContent='다른 탭에 있음'}
  for(const k of ['inName','dress','rnd'])$(k).disabled=me;if(me)$('delChar').hidden=true};
/* 다른 탭이 캐릭터 목록이나 캐릭터를 저장하면 바로 받아 온다. 그래야 서로의 새 캐릭터와 방 목록을 지우지 않는다 */
function meTake(m){if(!m||m.v!==1||window.SAVE_STOP)return;const had=ME.ch.includes(G.pid);ME.ch=[...m.ch];ME.del={...m.del};ME.rdel={...m.rdel};const old=ME.rooms;ME.rooms=(m.rooms||[]).map(r=>{const l=old.find(q=>q.c===r.c);return l&&l.at>r.at?{...r,...l}:r});
  if(on){if(had&&!ME.ch.includes(G.pid)&&!ME.del[G.pid])ME.ch.push(G.pid);return}if(had&&!ME.ch.includes(G.pid)&&!docked)useChar(ME.ch.map(charOf).find(Boolean)||fresh());charsUI();roomsUI()}
addEventListener('storage',e=>{if(e.key===MEK)meTake(lsGet(MEK));else if(e.key?.startsWith(CK)&&!on){const p=e.key.slice(CK.length);if(p===G.pid&&!docked)chFresh();if(!panel)charsUI()}});
const chTitle=document.title;setInterval(()=>{chScan();const t=on?`${G.name} · ${code?roomName(code)||code:'혼자'} · ${chTitle}`:chTitle;if(document.title!==t)document.title=t},1500);
$('leaveBtn').addEventListener('click',()=>{chDrop();chScan()});domReady.then(chScan);chWho.then(m=>{if(m&&!on){charsUI();chPick()}});cloudReady.then(()=>{if(!on)charsUI();chPick()});
