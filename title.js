/* ===== 첫 화면 ===== 서버를 먼저 고르고(#t1), 그다음에 탈 캐릭터를 고른다(#t2).
   pickT {c 방 코드('' 혼자), typed 코드를 직접 적었나, name 새 방의 이름, who 지난번에 탄 캐릭터, tut 튜토리얼, make 캐릭터만 만들기} */
let pickT=null,pickEd=false;
const pickNew=()=>!ME.ch.includes(G.pid);
function pickFor(o){if(on||joining)return;pickT=o;pickEd=false;$('err').textContent='';
  if(o.make)useChar(blank());else{const p=o.who;if(p&&p!==G.pid&&ME.ch.includes(p)&&!chBusy.has(p))useChar(charOf(p));else if(pickNew()){const q=ME.ch.filter(k=>!chBusy.has(k)).map(charOf).find(Boolean);if(q)useChar(q);else{G.draft=1;charsUI()}}else charsUI()}
  pickUI();$('t1').hidden=true;$('t2').hidden=false;$('title').scrollIntoView({block:'nearest'});if(pickNew())$('inName').focus({preventScroll:true});else $('t2Go').focus({preventScroll:true})}
function pickUI(){if(!pickT)return;const m=pickT.make,n=pickNew(),c=pickT.c;$('t2T').textContent=m?'새 캐릭터 만들기':n?'탈 캐릭터를 만들어 주세요':'어떤 캐릭터로 탈까요?';
  $('t2S').textContent=m?'이름을 정하고 모습을 꾸며 주세요.':pickT.tut?'튜토리얼 다시 보기':c?c===PUB?'공개 서버':pickT.name||roomName(c)||`방 ${c}`:'혼자 타기';
  $('chars').hidden=!!m||!ME.ch.length;$('t2Ed').hidden=n;$('t2Ed').setAttribute('aria-expanded',pickEd);$('t2Ed').textContent=pickEd?'꾸미기 접기':'꾸미기 · 이름 바꾸기';$('who').hidden=!n&&!pickEd;$('t2Go').textContent=m?'다 만들었어요':n?'만들고 타기':'이 캐릭터로 타기';$('look').hidden=c!==PUB||!!m}
function pickBack(){pickT=null;if(G.guest||G.draft)useChar(ME.ch.filter(k=>!chBusy.has(k)).map(charOf).find(q=>q?.pid===ME.cur)||ME.ch.map(charOf).find(Boolean)||blank());$('t2').hidden=true;$('t1').hidden=false;homeUI()}
async function pickGo(){if(!pickT||joining)return;const q=pickT;if(q.make){if(!ready())return;ME.cur=G.pid;const nm=G.name;pickBack();$('err').textContent=`${josa(nm,'을','를')} 만들었어요. 서버를 고르면 탈 수 있어요.`;return}
  if(q.name!==undefined)newName=q.name;if(q.tut)gdGo=1;try{await start(q.c,q.typed)}finally{gdGo=0;if(!on)newName=''}}
/* 공개 서버 둘러보기: 저장하지 않는 손님(G.guest)으로 탄다 */
async function pickLook(){if(joining)return;const f=fresh();Object.assign(f,{guest:1,tut:0,name:`${10+R(90)}번 손님`,room:'cabin',x:300,y:150,bgm:G.bgm,look:{...DEFLOOK,h:R(3),o:1+R(5)}});useChar(f);await start(PUB);if(!on){const t=$('err').textContent;useChar(ME.ch.map(charOf).find(q=>q?.pid===ME.cur)||ME.ch.map(charOf).find(Boolean)||blank());pickUI();$('err').textContent=t}}
/* 서버 고르는 화면 */
function homeUI(){const n=ME.ch.length,full=n>=CMAX;$('newChar').disabled=full;$('newN').textContent=full?`${CMAX}명을 다 만들었어요. 서버를 고른 뒤에 지울 수 있어요`:n?`지금 ${n}명 · ${CMAX}명까지`:'첫 캐릭터를 만들어 보세요';$('pubRec').hidden=!n}
{const base=charsUI;charsUI=function(){base();pickUI();homeUI()}}
$('newChar').onclick=()=>pickFor({c:'',make:1});$('pubBtn').onclick=()=>pickFor({c:PUB});$('pubRec').onclick=()=>recOpen(PUB);$('t2No').onclick=()=>{if(!joining)pickBack()};$('lookBtn').onclick=pickLook;
$('t2Ed').onclick=()=>{pickEd=!pickEd;pickUI();if(pickEd)$('inName').focus({preventScroll:true})};
/* 내리면 서버 고르는 화면부터. 둘러보던 손님은 흔적 없이 지운다 */
$('leaveBtn').addEventListener('click',()=>{if(on)return;if(G.guest)try{localStorage.removeItem(NSK+'photos.'+G.pid)}catch{}pickBack()});
let pubCnt=null,pubCntAt=0;
function pubTick(){if(on||document.hidden)return;$('pubT').textContent=[pubCnt?`지금 ${pubCnt}명 타는 중`:'누구나 함께 타는 열차',pubNow()].join('\n');if(window.PUB_COUNT&&Date.now()-pubCntAt>45e3){pubCntAt=Date.now();window.PUB_COUNT().then(n=>{pubCnt=n})}}
setInterval(pubTick,1000);pubTick();if(pickNew())G.draft=1;charsUI();
