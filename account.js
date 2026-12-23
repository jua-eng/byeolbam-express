/* 깃허브 사이트에만 있는 것: 이메일 계정. 캐릭터, 방 목록, 사진을 계정에 저장해 어느 기기에서든 이어 한다 */
if(window.ACCOUNTS)(()=>{
  const A=window.ACCT,BAD={'auth/email-already-in-use':'이미 계정이 있는 이메일이에요. ‘로그인’을 눌러 주세요.','auth/invalid-email':'이메일 주소를 다시 확인해 주세요.','auth/weak-password':'비밀번호는 6자 이상으로 정해 주세요.','auth/too-many-requests':'여러 번 틀려서 잠시 막혔어요. 몇 분 뒤에 다시 해 주세요.','auth/network-request-failed':'인터넷 연결을 확인하고 다시 해 주세요.','auth/operation-not-allowed':'계정 기능이 아직 켜지지 않았어요.','auth/user-disabled':'사용할 수 없는 계정이에요.'};
  const why=e=>BAD[e?.code]||(/credential|password|user-not-found/i.test(e?.code||'')?'이메일이나 비밀번호가 맞지 않아요.':'잘 안 됐어요. 잠시 뒤에 다시 해 주세요.');
  const note=t=>{try{sessionStorage.setItem('byeolbam.note',t)}catch{}};
  /* ----- 첫 화면의 계정 줄 ----- */
  const bar=el('div');bar.id='acct';const txt=el('div'),b=el('b'),sm=el('small');sm.setAttribute('role','status');txt.append(b,sm);bar.append(txt);$('start').prepend(bar);
  const said=sessionStorage.getItem('byeolbam.note');if(said){sessionStorage.removeItem('byeolbam.note');setTimeout(()=>toast(said),600)}
  const say=t=>sm.textContent=t;
  /* ----- 이 브라우저에만 있던 캐릭터를 계정으로 옮긴다 ----- */
  const guest=()=>{const m=lsGet('byeolbam.me');return{m,ch:(m?.ch||[]).map(p=>lsGet('byeolbam.c.'+p)).filter(c=>c?.name).sort((a,b)=>b.at-a.at)}};
  async function bring(B,uid){const {m,ch}=guest();if(!ch.length)return'';const ns=`byeolbam.u.${uid}.`,raw=(await B.db.ref(`users/${uid}/d/index`).once('value')).val();let have=[];try{have=JSON.parse(raw)?.ch||[]}catch{}
    const T={v:1,cur:'',ch:[],rooms:[],del:{},rdel:{},...lsGet(ns+'me')},all=new Set([...have,...T.ch]),got=[],left=[];
    for(const c of ch){if(!all.has(c.pid)&&all.size>=CMAX){left.push(c.name);continue}if(!lsSet(ns+'c.'+c.pid,c))throw Error('자리');const ph=lsGet('byeolbam.photos.'+c.pid);if(ph)lsSet(ns+'photos.'+c.pid,ph);all.add(c.pid);if(!T.ch.includes(c.pid))T.ch.push(c.pid);got.push(c)}
    for(const r of m.rooms||[])if(!T.rooms.some(q=>q.c===r.c))T.rooms.push(r);T.cur=got.find(c=>c.pid===m.cur)?.pid||got[0]?.pid||T.cur;if(!lsSet(ns+'me',T))throw Error('자리');
    // 다 옮긴 뒤에 원래 자리에서 뺀다. 같은 캐릭터가 두 계정에 생기지 않게
    window.SAVE_STOP=1;const gone=new Set(got.map(c=>c.pid));m.ch=m.ch.filter(p=>!gone.has(p));if(gone.has(m.cur))m.cur=m.ch[0]||'';lsSet('byeolbam.me',m);for(const p of gone){localStorage.removeItem('byeolbam.c.'+p);localStorage.removeItem('byeolbam.photos.'+p)}
    return`${got.map(c=>c.name).join(', ')} 캐릭터를 계정으로 옮겼어요.${left.length?` 자리가 없어서 ${left.join(', ')} 캐릭터는 이 기기에 남겨 두었어요.`:''}`}
  /* ----- 가입 자리: 초대코드를 아는 사람만, CAP명까지 -----
     seats/<번호>에 계정 번호를, member/<계정>에 자리 번호와 초대코드를 한꺼번에 적는다. 자리 수와 코드는 데이터베이스 규칙이 지킨다. CAP은 규칙과 같아야 한다 */
  const CAP=40,denied=e=>/permission/i.test(`${e?.code} ${e?.message}`),FULL_=`가입 인원 ${CAP}명이 다 찼어요. 로그인하지 않아도 친구와 같이 탈 수 있어요.`;
  const seats=async B=>{try{const s=await B.db.ref('seats').once('value');return Array.from({length:CAP},(_,i)=>String(i+1)).filter(n=>!s.hasChild(n))}catch(e){if(denied(e))return null;throw e}}; // 빈 자리. 규칙이 아직 없으면 null
  const codeOf=v=>v.trim().toUpperCase().replace(/\s+/g,'').slice(0,30),codeOk=async(B,c)=>{if(!c||/[.#$[\]/]/.test(c))return false;try{await B.db.ref('invite/'+c).once('value');return true}catch(e){if(denied(e))return false;throw e}};
  const isIn=async(B,u)=>(await B.db.ref('member/'+u).once('value')).exists(),hasOld=async(B,u)=>(await B.db.ref(`users/${u}/d/index`).once('value')).exists();
  async function takeSeat(B,u,c){for(let i=0;i<5;i++){const L=await seats(B);if(!L)return true;if(!L.length)return false;const n=L[Math.floor(Math.random()*L.length)];try{await B.db.ref().update({['seats/'+n]:u,['member/'+u]:{n,c:c||'-'}});return true}catch(e){if(!denied(e))throw e}}return false}
  const leaveSeat=async(B,u)=>{if(!await seats(B))return;const n=(await B.db.ref(`member/${u}/n`).once('value')).val();if(n)await B.db.ref().update({['seats/'+n]:null,['member/'+u]:null})};
  /* ----- 로그인 · 계정 만들기 창 ----- */
  const d=el('dialog');d.id='acctDlg';d.setAttribute('aria-label','계정');document.body.append(d);let mode='up',busy=false,free=null,needCode=false;
  const field=(t,type,ac)=>{const l=el('label','f',t),i=el('input');i.type=type;i.autocomplete=ac;i.required=true;l.append(i);return[l,i]};
  function dlg(m=''){const keep=d.querySelector('input[type=email]')?.value||'';const f=el('form'),up=mode==='up',tab=(k,t)=>{const x=btn(t,()=>{mode=k;dlg()});x.setAttribute('aria-pressed',mode===k);return x},tabs=el('div','tabs');tabs.append(tab('up','계정 만들기'),tab('in','로그인'));
    const [le,ie]=field('이메일','email','email'),[lp,ip]=field(up?'비밀번호 (6자 이상)':'비밀번호','password',up?'new-password':'current-password');ie.value=keep;if(up)ip.minLength=6;const st=el('p','',m);st.setAttribute('role','status');const names=guest().ch.map(c=>c.name),lc=el('label','c'),cb=el('input');cb.type='checkbox';cb.checked=up;lc.append(cb,el('span','',`이 기기에 있는 캐릭터(${names.join(', ')})를 계정으로 옮기기`));
    const go=btn(up?'계정 만들기':'로그인',null,'go');go.type='submit';
    const [lk,ik]=field('가입 초대코드','text','off'),left=el('p','seat');ik.required=false;ik.autocapitalize='characters';ik.spellcheck=false;ik.maxLength=30;const gate=()=>{const on_=!!free&&(up||needCode);lk.hidden=!on_;ik.required=on_;left.hidden=!free||!up;left.textContent=free?.length?`남은 자리 ${free.length} / ${CAP}명`:FULL_;if(free&&up)go.disabled=!free.length};gate();
    BBACC.boot().then(async B=>{if(B){free=await seats(B);gate()}}).catch(()=>{});
    f.append(el('h2','',up?'계정 만들기':'로그인'),el('p','','계정으로 로그인하면 캐릭터, 은화, 가방, 옷, 방 목록, 사진이 계정에 저장돼서 다른 컴퓨터나 폰에서도 이어 할 수 있어요.'),tabs,left,lk,le,lp);if(names.length)f.append(lc);f.append(go,st);
    if(!up)f.append(btn('비밀번호를 잊었어요',async()=>{if(!ie.value||!ie.checkValidity()){st.textContent='위에 이메일을 먼저 적어 주세요.';return ie.focus()}try{const B=await BBACC.boot();if(!B)throw{code:'auth/network-request-failed'};await B.auth.sendPasswordResetEmail(ie.value.trim());st.textContent='비밀번호를 다시 정하는 메일을 보냈어요. 안 보이면 스팸함도 봐 주세요.'}catch(e){st.textContent=/user-not-found/.test(e?.code)?'비밀번호를 다시 정하는 메일을 보냈어요. 안 보이면 스팸함도 봐 주세요.':why(e)}},'link'));
    f.append(btn('로그인 없이 해 보기',()=>{lsSet('byeolbam.guest',1);d.close()}));
    f.onsubmit=async e=>{e.preventDefault();if(busy)return;busy=true;go.disabled=true;st.textContent='잠시만 기다려 주세요.';try{save();const B=await BBACC.boot();if(!B)throw{code:'auth/network-request-failed'};const c=codeOf(ik.value);free=await seats(B);const no=async m=>{st.textContent=m;gate();busy=false;go.disabled=!!free&&up&&!free.length};
        if(free&&(up||needCode)){if(!free.length)return no('');if(!await codeOk(B,c))return no('초대코드가 맞지 않아요. 운영자에게 다시 확인해 주세요.')}
        const u=(await B.auth[up?'createUserWithEmailAndPassword':'signInWithEmailAndPassword'](ie.value.trim(),ip.value)).user;let t='';
        if(free&&(up||!await isIn(B,u.uid)&&!await hasOld(B,u.uid))){const back=async()=>{if(up)await u.delete().catch(()=>{});else await B.auth.signOut();await B.auth.signInAnonymously().catch(()=>{})};
          if(!up&&!needCode){needCode=true;await back();return no('아직 가입이 끝나지 않은 계정이에요. 초대코드를 적고 다시 로그인해 주세요.')}
          let got=false;try{got=await takeSeat(B,u.uid,c)}catch(x){await back();throw x}if(!got){free=await seats(B).catch(()=>free);await back();return no(free?.length?'자리를 잡지 못했어요. 잠시 뒤에 다시 해 주세요.':'')}}
        if(names.length&&cb.checked)try{t=await bring(B,u.uid)}catch{t='이 기기의 캐릭터는 옮기지 못했어요. 이 기기에는 그대로 남아 있어요.'}
        note(t||(up?'계정을 만들었어요. 이제부터 계정에 저장돼요.':'로그인했어요.'));BBACC.remember(u);location.reload()}catch(x){st.textContent=why(x);go.disabled=false}busy=false};
    d.replaceChildren(f);if(!d.open)d.showModal();ie.focus()}
  if(!A){b.textContent='지금은 이 기기에만 저장돼요';say('로그인하면 다른 컴퓨터나 폰에서도 이어 할 수 있어요.');bar.append(btn('로그인 · 계정 만들기',()=>dlg(),'go'));if(!lsGet('byeolbam.guest'))domReady.then(()=>dlg());return}

  /* ===== 로그인한 상태 ===== */
  b.textContent=A.email;say('계정에서 캐릭터를 불러오고 있어요.');
  window.onCloud=ok=>say(ok?'계정에 저장했어요. 다른 기기에서도 이어 할 수 있어요.':'아직 계정에 저장하지 못했어요. 인터넷 연결을 확인해 주세요.');
  cloudReady.then(ok=>{if(!ok)say('계정에 연결하지 못했어요. 인터넷 연결을 확인하고 새로고침해 주세요.');else{photosIn().catch(()=>{});seatOld().catch(()=>{})}});
  /* 인원 제한이 생기기 전에 가입한 계정도 자리를 하나 차지한다. 자리가 없어도 그대로 쓸 수 있다 */
  const seatOld=async()=>{const B=await BBACC.boot();if(B&&await seats(B)&&!await isIn(B,A.uid)&&await hasOld(B,A.uid))await takeSeat(B,A.uid,'')};
  /* 사진: 한 장씩 올리고, 이 기기에 없는 것만 내려받는다 */
  const PS=NSK+'phs.',idOk=/^[a-z0-9]{3,16}$/,local=p=>p===G.pid?shots:lsGet(SHOTK+p)||[],ref=async p=>(await BBACC.boot()).db.ref(`users/${A.uid}/${p}`);let phReady=false,phBusy=false;
  async function photosIn(){const X=(await(await ref('phx')).once('value')).val()||{};for(const p of [...ME.ch]){const far=(X[p]||'').split(',').filter(Boolean),old=lsGet(PS+p)||[],L=local(p),ids=L.map(s=>s.id),need=far.filter(i=>!ids.includes(i)&&!old.includes(i)),gone=ids.filter(i=>old.includes(i)&&!far.includes(i)),got=[];
      for(const i of need)try{const s=JSON.parse((await(await ref(`ph/${p}/${i}`)).once('value')).val());if(s?.src?.startsWith('data:image/'))got.push(s)}catch{}
      if(got.length||gone.length){const now=[...local(p).filter(s=>!gone.includes(s.id)),...got].sort((a,b)=>a.at-b.at);if(!lsSet(SHOTK+p,now)){toast('이 기기에 자리가 모자라서 사진을 다 내려받지 못했어요');continue}if(p===G.pid){shots=shotLoad();if(on)renderUI()}}
      lsSet(PS+p,far.filter(i=>old.includes(i)||ids.includes(i)||got.some(s=>s.id===i)))}
    phReady=true}
  async function photosOut(){if(!phReady||phBusy||window.SAVE_STOP)return phReady;phBusy=true;try{
      for(const p of ME.ch){const L=local(p).filter(s=>idOk.test(s.id)),ids=L.map(s=>s.id),old=lsGet(PS+p)||[];if(ids.join()===old.join())continue;for(const s of L)if(!old.includes(s.id))await(await ref(`ph/${p}/${s.id}`)).set(JSON.stringify(s));for(const i of old)if(!ids.includes(i))await(await ref(`ph/${p}/${i}`)).remove();const X=await ref('phx/'+p),far=((await X.once('value')).val()||'').split(',').filter(i=>i&&!old.includes(i)&&!ids.includes(i));await X.set([...far,...ids].join()); // 다른 기기에서 올린 사진은 남겨 둔다
        lsSet(PS+p,ids)}
      for(const p in ME.del)if(lsGet(PS+p)){await(await ref('ph/'+p)).remove();await(await ref('phx/'+p)).remove();localStorage.removeItem(PS+p)}
      return true}catch{return false}finally{phBusy=false}}
  setInterval(photosOut,8000);
  const flush=async()=>{save();for(let i=0;i<20;i++){if(await cloudPush())break;await wait(250);if(i===19)return false}return await photosOut()};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)flush().catch(()=>{})});
  $('leaveBtn').addEventListener('click',()=>flush().catch(()=>{}));
  const out=async wipe=>{const B=await BBACC.boot();window.SAVE_STOP=1;if(wipe)BBACC.clear(A.uid);BBACC.remember(null);lsSet('byeolbam.guest',1);await B?.auth.signOut();location.reload()};
  let sure=0;const lo=btn('로그아웃',async()=>{lo.disabled=true;say('저장하고 로그아웃하는 중이에요.');const ok=sure||await Promise.race([flush().catch(()=>false),wait(12000)]);if(!ok){sure=1;lo.disabled=false;return say('아직 저장하지 못한 내용이 있어요. 한 번 더 누르면 저장하지 않고 로그아웃해요.')}note('로그아웃했어요. 캐릭터는 계정에 안전하게 있어요.');await out(true)});
  /* 계정 지우기 */
  const del=btn('계정 지우기',()=>{const f=el('form'),[lp,ip]=field('비밀번호','password','current-password'),st=el('p');st.setAttribute('role','status');const go=btn('영구히 지우기',null);go.type='submit';f.append(el('h2','','계정 지우기'),el('p','',`${A.email} 계정과 그 안의 캐릭터, 은화, 가방, 사진이 모두 지워져요. 되돌릴 수 없어요.`),lp,go,st,btn('취소',()=>d.close(),'go'));
    f.onsubmit=async e=>{e.preventDefault();go.disabled=true;st.textContent='잠시만 기다려 주세요.';try{const B=await BBACC.boot(),u=B.auth.currentUser;await u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(A.email,ip.value));window.SAVE_STOP=1;await B.db.ref('users/'+A.uid).remove();await leaveSeat(B,A.uid).catch(()=>{});await u.delete();note('계정을 지웠어요.');await out(true)}catch(x){st.textContent=why(x);go.disabled=false}};d.replaceChildren(f);d.showModal();ip.focus()});
  del.className='link';bar.append(lo,del);
  /* 다른 기기에서 같은 계정을 열었을 때 */
  window.onKicked=async()=>{const was=on;if(was)save();await Promise.all([cloudPush(),photosOut()]).catch(()=>{});window.SAVE_STOP=1;if(on)$('leaveBtn').click();const f=el('form');f.append(el('h2','','다른 곳에서 이어 하고 있어요'),el('p','','같은 계정을 다른 기기나 다른 창에서 열어서 여기는 멈췄어요. 여기까지 한 것은 저장했어요.'),btn('여기서 이어 하기',()=>location.reload(),'go'));d.replaceChildren(f);d.oncancel=e=>e.preventDefault();if(!d.open)d.showModal()};
})();
