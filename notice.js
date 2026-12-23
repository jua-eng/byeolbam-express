/* ===== 공지사항 =====
   운영자가 notice.txt에 적은 글을 읽어 보여 준다. 열어 둔 채로 놀고 있어도 NTGAP마다 새 글이 있는지 본다. 안 읽은 글이 있으면 메가폰에 점이 붙는다 */
const NTKEY='byeolbam.notice',NTGAP=3*60e3;
let notices=[],ntSeen=lsGet(NTKEY);
/* [2026-12-24] 제목 으로 시작하는 줄마다 글 하나. #으로 시작하는 줄은 설명이라 건너뛴다 */
function ntRead(t){const L=[];for(const s of String(t).replace(/^\uFEFF/,'').split(/\r?\n/)){if(s.startsWith('#'))continue;const m=/^\s*\[\s*(\d{4})\s*[-./]\s*(\d{1,2})\s*[-./]\s*(\d{1,2})\s*\]\s*(.*)$/.exec(s);if(m)L.push({d:`${m[1]}. ${+m[2]}. ${+m[3]}.`,k:m[1]*1e4+m[2]*100+ +m[3],t:m[4].trim()||'공지',b:[]});else if(L.length)L.at(-1).b.push(s)}
  return L.map(n=>({...n,b:n.b.join('\n').trim()})).slice(0,50).map((n,i)=>[n,i]).sort((a,b)=>b[0].k-a[0].k||a[1]-b[1]).map(q=>q[0])}
const ntId=n=>n.k+n.t+'\n'+n.b,ntNew=()=>{const s=Array.isArray(ntSeen)?ntSeen:[];return notices.filter(n=>!s.includes(ntId(n)))};
function ntUI(){const b=$('noticeBtn'),n=ntNew().length;b.classList.toggle('new',n>0);b.setAttribute('aria-label',n?`공지사항, 새 글 ${n}개`:'공지사항')}
async function ntLoad(){try{const r=await fetch('notice.txt?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const old=new Set(notices.map(ntId)),first=ntLoad.n!==1;ntLoad.n=1;notices=ntRead(await r.text());const f=ntNew().filter(n=>!old.has(ntId(n)))[0];if(f&&on&&!first)toast(`새 공지: ${f.t}`);ntUI();if($('noticeDlg').open)ntList()}catch{}}
function ntList(){const f=ntList.f||new Set();$('noticeL').replaceChildren(...notices.map(n=>{const a=el('article'),h=el('h3','',n.t);if(f.has(ntId(n)))h.append(el('i','','새 글'));a.append(h,el('small','',n.d));if(n.b)a.append(el('p','',n.b));return a}));$('noticeE').className=notices.length?'sub':'none'}
{const d=el('dialog');d.id='noticeDlg';d.setAttribute('aria-label','공지사항');const l=el('div'),e=el('p','none','운영자가 공지사항을 작성할 경우 추가됩니다.'),f=el('form');l.id='noticeL';e.id='noticeE';f.method='dialog';f.append(btn('닫기',()=>d.close(),'go'));{const h=el('div','dlgh');h.append(el('h2','','공지사항'),f);d.append(h,e,l)};document.body.append(d);
  $('noticeBtn').onclick=async()=>{keys.clear();const show=()=>{for(const n of ntNew())(ntList.f||=new Set()).add(ntId(n));ntSeen=notices.map(ntId);lsSet(NTKEY,ntSeen);ntList();ntUI()};ntList.f=new Set();show();d.showModal();await ntLoad();if(d.open)show()};
  // 아래로 내려도 메가폰은 늘 화면 위쪽에 남는다
  new IntersectionObserver(q=>$('noticeBtn').classList.toggle('float',!q[0].isIntersecting)).observe(document.querySelector('header'));
  ntLoad();setInterval(()=>{if(!document.hidden)ntLoad()},NTGAP)}
