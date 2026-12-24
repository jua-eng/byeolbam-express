/* ===== 채팅 남기기 =====
   새로고침하거나 잠깐 나갔다 와도 그 방에서 하루 안에 오간 말이 다시 보인다. 이 브라우저에 한 벌 두고(방마다),
   내가 없는 사이의 말은 저장소에서 가져온다: 사람마다 rooms/<방>/p/chat<캐릭터>에 자기 말을 남긴다.
   클로드 쪽에서는 초대받은 친구가 저장소에 못 쓸 수 있어서, 들은 말도 함께 남긴다 */
const CHD=864e5,CHMAX=60,CHOUT=30,CHK=c=>`${NSK}chat.${c}`;
let chatL=[],chatW=0; // {a 보낸 때, p 캐릭터, n 이름, t 말}
const chatOk=q=>{const a=num(q?.a,0,9e15),p=str(q?.p,16),n=str(q?.n,12),t=str(q?.t,100);return a&&p&&n&&t&&Date.now()-a<CHD&&a<Date.now()+6e5?{a,p,n,t}:null};
function chatJoin(L){const m=new Map(chatL.map(q=>[q.p+q.a,q]));let k=0;for(const r of Array.isArray(L)?L.slice(0,200):[]){const q=chatOk(r);if(q&&!m.has(q.p+q.a)){m.set(q.p+q.a,q);k++}}chatL=[...m.values()].filter(chatOk).sort((a,b)=>a.a-b.a).slice(-CHMAX);return k}
const chatShown=()=>{chats.length=0;for(const q of chatL)chats.push([q.p===G.pid?'m':'y',q.n,q.t,crew.find(c=>fOf(c).pid===q.p)?.col||''])};
const chatKeep=()=>{if(!code||window.SAVE_STOP)return;const was=lsGet(CHK(code));if(was)chatJoin(was);lsSet(CHK(code),chatL)};
/* 방에 들어갈 때: 이 브라우저에 남은 것부터 보여 준다. 하루가 지난 다른 방의 것은 치운다 */
function chatEnter(){chatL=[];chats.length=0;clearTimeout(chatW);try{for(const k of Object.keys(localStorage))if(k.startsWith(CHK(''))&&!(lsGet(k)||[]).some(chatOk))localStorage.removeItem(k)}catch{}if(code)chatJoin(lsGet(CHK(code)));chatShown();chatLog(!chats.length)}
/* 저장소에서 읽은 것 */
function chatDocs(L){let k=0;for(const d of L)if(d?.k==='c')k+=chatJoin(d.l);if(k){chatKeep();chatShown();chatLog()}}
const chatId=p=>'chat'+String(p).replace(/[^a-z0-9]/gi,'').slice(0,12);
async function chatPull(){const c=code;if(!on||!c||!srvDb)return;const P=[...new Set([...crew.map(q=>fOf(q)?.pid),...offs.map(o=>o.pid),...ME.ch])].filter(p=>p&&p!==G.pid).slice(0,20);
  const L=await Promise.all(P.map(p=>srvDb.doc(`rooms/${c}/p/${chatId(p)}`).get().then(s=>s.exists?s.data():null).catch(()=>null)));if(on&&code===c)chatDocs(L)}
function chatSend(){clearTimeout(chatW);const c=code,pid=G.pid;if(!c)return;chatW=setTimeout(async()=>{if(!on||code!==c||G.pid!==pid||!srvDb||window.SAVE_STOP)return;const l=chatL.filter(q=>window.ACCOUNTS?q.p===pid:1).slice(-CHOUT);if(l.length)try{await srvDb.doc(`rooms/${c}/p/${chatId(pid)}`).set({k:'c',l})}catch{}},window.ACCOUNTS?400:1200)}
logC=function(c,n,t,a=Date.now(),p=c==='m'?G.pid:F?.pid){if(chatL.some(q=>q.p===p&&q.a===a))return;chats.push([c,n,t,F&&c==='y'?cur?.col||'':'']);chatLog();if(code&&chatJoin([{a,p,n,t}])){chatKeep();if(c==='m'||!window.ACCOUNTS)chatSend()}};
/* 들어온 직후에 오간 말과, 화면을 오래 내려 두었다가 돌아온 사이의 말 */
let chatHid=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)chatHid=Date.now();else if(chatHid&&Date.now()-chatHid>2e4)setTimeout(chatPull,800)});

/* ---------- 놀이하는 동안의 채팅 ---------- 창이 열려 있으면 화면의 채팅이 가려지므로, 새로 오간 말만 오른쪽 아래에 잠깐 띄운다. 누르는 데 방해되지 않게 눌리지 않는다 */
const GCMS=9000,gcEl=el('ul');gcEl.id='gchat';gcEl.setAttribute('aria-hidden','true');$('screen').append(gcEl);let gcL=[],gcK='';
function gcUI(){const n=Date.now();gcL=gcL.filter(q=>n-q.at<GCMS).slice(-3);const L=on&&panel?gcL:[],k=L.map(q=>q.at+q.n).join();if(k!==gcK){gcK=k;gcEl.replaceChildren(...L.map(q=>{const l=el('li'),b=el('b','',q.n);if(q.c)b.style.color=q.c;l.append(b,q.t);return l}));gcPut()}}
/* 오른쪽 가장자리에서 단추나 놀이판을 가리지 않는 자리를 아래부터 찾는다. 좁으면 폭을 줄여 본다 */
function gcPut(){for(const l of gcEl.children)l.hidden=false;for(let n=gcEl.children.length;n>0;n--){if(gcTry()<50||n===1)return;gcEl.children[gcEl.children.length-n].hidden=true}} // 자리가 모자라면 오래된 말부터 접는다
function gcTry(){const S=$('screen').getBoundingClientRect(),O=[...$('panel').querySelectorAll('button,input,canvas,.pn,textarea')].map(e=>[e.getBoundingClientRect(),e.tagName==='CANVAS'?1:3]).filter(([r])=>r.width&&r.bottom>S.top&&r.top<S.bottom);let best=null;
  for(const w of [270,215,165]){if(w>S.width*.62)continue;gcEl.style.width=w+'px';const h=gcEl.offsetHeight,x=S.right-12-w;for(let b=12;b+h<S.height-8;b+=10){const y=S.bottom-b-h;let a=b*.01;for(const [r,k] of O)a+=Math.max(0,Math.min(r.right,x+w)-Math.max(r.left,x)+4)*Math.max(0,Math.min(r.bottom,y+h)-Math.max(r.top,y)+4)*k;if(!best||a<best[0]-1)best=[a,w,b]}if(best&&best[0]<50)break}
  if(best){gcEl.style.width=best[1]+'px';gcEl.style.bottom=best[2]+'px'}return best?best[0]:0}
{const b=btn('대화',()=>chatShow(true));b.id='pChat';$('pX').before(b)}
{const base=logC;logC=function(c,n,t,a,p){const was=chats.length,last=chats.at(-1);base(c,n,t,a,p);if(chats.at(-1)===last&&chats.length===was)return;gcL.push({n,t,c:c==='y'?cur?.col||'':'',at:Date.now()});gcUI()}}setInterval(gcUI,250);
