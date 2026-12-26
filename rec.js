/* ===== 방에 남은 내 캐릭터 기록 지우기 =====
   방에 한 번이라도 탄 캐릭터는 rooms/<방>/p/<캐릭터>에 마지막 모습이 남아서, 내가 없을 때도 친구 화면에서 돌아다닌다.
   잘못 탄 캐릭터는 그 기록과 그 방에서 한 말을 지운다. 캐릭터 자체와 은화, 가방은 그대로 있다.
   지운 때를 rooms/<방>/p/gone에 {k:'g', l:{캐릭터: 때}}로 적어 두면, 접속해 있던 친구 화면에서도 곧 사라진다 */
const recRead=d=>{const o={};if(d?.k==='g'&&d.l&&typeof d.l==='object')for(const p of Object.keys(d.l).slice(0,40)){const a=num(d.l[p],0,9e15);if(/^[a-z0-9]{3,16}$/i.test(p)&&a)o[p]=a}return o};
/* 지운 뒤에 다시 타지 않았으면 옛 기록이다. 친구 화면이 조금 늦게 알아채는 것까지 셈한다 */
const recOld=(o,g)=>!!g[o.pid]&&o.at<g[o.pid]+3e4;
const recDoc=(c,p)=>srvDb.doc(`rooms/${c}/p/${p}`);
const recChat=(c,p)=>{const L=lsGet(CHK(c));if(Array.isArray(L)&&L.some(q=>q?.p===p))lsSet(CHK(c),L.filter(q=>q?.p!==p));if(code===c&&chatL.some(q=>q.p===p)){chatL=chatL.filter(q=>q.p!==p);chatShown();chatLog(1)}};
async function recErase(c,p){await srvReady;if(!srvDb)throw Error('db');srvDead.add(`rooms/${c}/p/${p}`);
  const s=await recDoc(c,'gone').get(),l=recRead(s.exists?s.data():null);l[p]=Date.now();const keep=Object.fromEntries(Object.entries(l).sort((a,b)=>b[1]-a[1]).slice(0,30));
  await recDoc(c,'gone').set({k:'g',l:keep});await recDoc(c,p).delete();await recDoc(c,chatId(p)).delete();delete srvSeen[`rooms/${c}/p/${p}`];recChat(c,p);const r=roomOf(c);if(r?.who===p){r.who='';saveMe()}
  // 마지막으로 저장하던 것이 늦게 닿았을 수 있어서 한 번 더 지운다
  setTimeout(()=>{if(srvDead.has(`rooms/${c}/p/${p}`)){srvForget(c,p);srvForget(c,chatId(p))}},3500)}
/* 친구가 자기 기록을 지웠으면 내 화면에서도 뺀다 */
function recDrop(pid){const o=offs.find(q=>q.pid===pid);if(!o)return;const q=GH.get(pid);if(q){if(q.room===G.room)puff(q.x,q.y-22,'#cfe9ff',22);if(P.carry?.g===q)P.carry=null;GH.delete(pid)}offs=offs.filter(q=>q!==o);offP=offs[0]||null;const r=roomOf(code);if(r?.w?.some(q=>q.pid===pid)){r.w=r.w.filter(q=>q.pid!==pid);saveMe()}recChat(code,pid);last.you='';renderUI()}
setInterval(async()=>{const c=code;if(!on||!c||!srvDb||srvOk!==c||document.hidden||!offs.length)return;try{const s=await recDoc(c,'gone').get();if(!s.exists||s.metadata?.fromCache||code!==c)return;const g=recRead(s.data());for(const o of [...offs])if(recOld(o,g)&&!byPid(o.pid))recDrop(o.pid)}catch{}},45e3);
/* ----- 첫 화면: 방마다 내 캐릭터 가운데 누가 남아 있는지 보여 주고 하나씩 지운다 ----- */
{const d=el('dialog');d.id='recDlg';d.setAttribute('aria-label','방에 남은 내 캐릭터 기록');const h=el('div','dlgh'),l=el('div'),s=el('p');l.id='recL';s.id='recSt';s.setAttribute('role','status');h.append(el('h2','','내 캐릭터 기록'),btn('닫기',()=>d.close()));d.append(h,el('p','sub','이 방에 탔던 내 캐릭터예요. 지우면 친구 화면에서 사라지고 이 방에서 한 말도 지워져요. 캐릭터와 은화, 가방은 그대로 있어요.'),l,s);document.body.append(d)}
async function recOpen(c){const d=$('recDlg'),L=$('recL'),st=$('recSt');d.dataset.c=c;d.querySelector('h2').textContent=`‘${roomName(c)||c}’ 방의 내 캐릭터`;L.replaceChildren();st.textContent='기록을 찾고 있어요.';if(!d.open)d.showModal();
  try{await Promise.race([srvReady,wait(6000)]);if(!srvDb)throw 0;const gs=await recDoc(c,'gone').get(),gone=recRead(gs.exists?gs.data():null),A=(await Promise.all(ME.ch.map(async p=>{const s=await recDoc(c,p).get(),v=s.exists?s.data():null;return v?.k==='p'&&!recOld({pid:p,at:num(v.at,0,9e15)},gone)?{...v,pid:p}:null}))).filter(Boolean).sort((a,b)=>num(b.at,0,9e15)-num(a.at,0,9e15));if(!d.open||d.dataset.c!==c)return;
    st.textContent=A.length?'':'이 방에 남은 내 캐릭터 기록이 없어요.';L.replaceChildren(...A.map(o=>{const x=el('div','rec'),f=el('div','photo'),v=el('canvas'),im=el('img'),t=el('div'),nm=str(o.name,12)||'이름 없는 캐릭터';im.alt='';f.append(v,im);face(f,v,im,normLook(o.look),okArt(o.art),okArt(o.photo));t.append(el('b','',nm),el('small','',`마지막 접속 ${agoOf(num(o.at,0,9e15))}`));
      let sure=0;const b=btn('지우기',async()=>{if(!sure){sure=1;b.textContent='정말 지우기';b.classList.add('sure');setTimeout(()=>{if(sure===1){sure=0;b.textContent='지우기';b.classList.remove('sure')}},4000);return}sure=2;b.disabled=true;st.textContent='지우는 중이에요.';try{await recErase(c,o.pid);x.remove();st.textContent=`${josa(nm,'을','를')} 이 방의 기록에서 지웠어요.`;roomsUI()}catch{sure=0;b.disabled=false;b.textContent='지우기';b.classList.remove('sure');st.textContent='지우지 못했어요. 잠시 뒤에 다시 해 주세요.'}});b.setAttribute('aria-label',`${nm} 기록 지우기`);x.append(f,t,b);return x}))}
  catch{if(d.dataset.c===c)st.textContent='기록을 불러오지 못했어요. 인터넷 연결을 확인하고 다시 해 주세요.'}}
/* ----- 타고 있을 때: 설정의 '방'에서 지우고 바로 내린다 ----- */
function recSet(){const w=el('div','rows_'),p=el('p','sub','캐릭터를 잘못 골라서 탔다면, 이 방에 남은 기록을 지우고 내릴 수 있어요. 캐릭터는 그대로 있어요.');let sure=0;const b=btn('내 기록 지우고 내리기',async()=>{if(!sure){sure=1;b.textContent=`정말 ${josa(G.name,'을','를')} 이 방에서 지우기`;setTimeout(()=>{if(sure===1){sure=0;b.textContent='내 기록 지우고 내리기'}},4000);return}sure=2;const c=code,pid=G.pid,nm=G.name;srvDead.add(`rooms/${c}/p/${pid}`);clearTimeout(chatW);setDlg.close();$('leaveBtn').click();$('err').textContent='방에 남은 기록을 지우는 중이에요.';try{await recErase(c,pid);$('err').textContent=`${josa(nm,'을','를')} 이 방의 기록에서 지웠어요.`}catch{$('err').textContent='기록을 지우지 못했어요. 아래 방 목록의 ‘내 캐릭터 기록’에서 다시 해 주세요.'}roomsUI()});w.style.cssText='display:grid;gap:7px';w.append(b,p);return w}
