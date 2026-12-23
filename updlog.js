/* ===== 업데이트 기록 =====
   updates.txt의 글을 공지사항과 같은 방식으로 읽는다. 고칠 때마다 맨 위에 새 글을 적는다. '- '로 시작하는 줄은 목록이 된다 */
const UPKEY='byeolbam.upd';let updL=[],updSeen=lsGet(UPKEY);
const updNew=()=>updL.filter(n=>!(Array.isArray(updSeen)?updSeen:[]).includes(ntId(n)));
const updUI=()=>{const n=updNew().length;$('updBtn').classList.toggle('new',n>0);$('updBtn').setAttribute('aria-label',n?`업데이트 기록, 새 글 ${n}개`:'업데이트 기록')};
async function updLoad(){try{const r=await fetch('updates.txt?t='+Date.now(),{cache:'no-store'});if(r.ok)updL=ntRead(await r.text());updUI()}catch{}}
function updList(fresh){let day='';$('updL').replaceChildren(...updL.flatMap(n=>{const a=el('article'),h=el('h3','',n.t),out=[];if(fresh.has(ntId(n)))h.append(el('i','','새 글'));a.append(h);let u=null;for(const s of n.b.split('\n')){if(/^\s*-\s+/.test(s)){if(!u)a.append(u=el('ul'));u.append(el('li','',s.replace(/^\s*-\s+/,'')))}else if(s.trim()){u=null;a.append(el('p','',s.trim()))}}if(n.d!==day)out.push(el('h4','',day=n.d));out.push(a);return out}));$('updE').hidden=updL.length>0}
{const d=el('dialog');d.id='updDlg';d.setAttribute('aria-label','업데이트 기록');const l=el('div'),e=el('p','none','기록을 불러오지 못했어요. 잠시 뒤에 다시 열어 주세요.'),f=el('form');l.id='updL';e.id='updE';f.method='dialog';f.append(btn('닫기',()=>d.close(),'go'));{const h=el('div','dlgh');h.append(el('h2','','업데이트 기록'),f);d.append(h,e,l)};document.body.append(d);
  $('updBtn').onclick=async()=>{keys.clear();const fresh=new Set(),show=()=>{for(const n of updNew())fresh.add(ntId(n));updSeen=updL.map(ntId);lsSet(UPKEY,updSeen);updList(fresh);updUI()};show();d.showModal();d.scrollTop=0;await updLoad();if(d.open)show()};updLoad()}
