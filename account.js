/* 깃허브 사이트에만 있는 것: 회원 계정. 가입해야 탈 수 있고, 캐릭터, 방 목록, 사진을 계정에 저장해 어느 기기에서든 이어 한다.
   아이디로 로그인한다. 파이어베이스는 이메일로만 로그인할 수 있어서 아이디를 실제로는 없는 주소(idMail)로 바꿔 쓴다.
   찾기용 이메일을 적으면 그 이메일로 로그인 계정을 하나 더 만들어 같은 회원으로 이어 둔다. 비밀번호를 잊으면 그 이메일로 다시 정하고, 아이디 쪽 비밀번호도 새로 맞춘다.
   seats/<자리> 회원 번호 · codes/<초대코드> 1 또는 쓴 회원 · member/<회원> {n 자리, c 초대코드, id 아이디, k 아이디 열쇠, s 아이디 쪽 계정} · ids/<열쇠> {o 회원, v 몇 번째 계정} · acc/<계정> 회원 */
(async()=>{if(!window.ACCOUNTS)return;
  const A=window.ACCT,CAP=20; // CAP은 데이터베이스 규칙의 새 자리 번호와 같아야 한다
  const BAD={'auth/email-already-in-use':'이미 다른 계정에 쓰인 이메일이에요.','auth/invalid-email':'이메일 주소를 다시 확인해 주세요.','auth/weak-password':'비밀번호는 6자 이상으로 정해 주세요.','auth/too-many-requests':'여러 번 틀려서 잠시 막혔어요. 몇 분 뒤에 다시 해 주세요.','auth/network-request-failed':'인터넷 연결을 확인하고 다시 해 주세요.','auth/user-disabled':'사용할 수 없는 계정이에요.'};
  const why=e=>e?.say||BAD[e?.code]||(/credential|password|user-not-found/i.test(e?.code||'')?'아이디나 비밀번호가 맞지 않아요.':'잘 안 됐어요. 잠시 뒤에 다시 해 주세요.'),oops=t=>Object.assign(Error(t),{say:t});
  const note=t=>{try{sessionStorage.setItem('byeolbam.note',t)}catch{}},denied=e=>/permission/i.test(`${e?.code} ${e?.message}`);
  /* ----- 첫 화면의 계정 줄과 창 ----- */
  const bar=el('div');bar.id='acct';const txt=el('div'),b=el('b'),sm=el('small');sm.setAttribute('role','status');txt.append(b,sm);bar.append(txt);$('start').prepend(bar);const say=t=>sm.textContent=t;
  const d=el('dialog');d.id='acctDlg';d.setAttribute('aria-label','계정');document.body.append(d);let must=!A;d.addEventListener('cancel',e=>{if(must)e.preventDefault()});d.addEventListener('close',()=>{if(must)d.showModal()});
  if(!A){b.textContent='가입하면 탈 수 있어요';say('역무원에게 연결하고 있어요.');bar.append(btn('로그인 · 계정 만들기',()=>d.open||d.showModal(),'go'));d.replaceChildren(el('h2','','별밤 특급 열차'),el('p','','연결하고 있어요. 잠시만 기다려 주세요.'));await domReady;d.showModal()}
  const seats=async B=>{try{const s=await B.db.ref('seats').once('value');return Array.from({length:CAP},(_,i)=>String(i+1)).filter(n=>!s.hasChild(n)).slice(0,Math.max(0,CAP-s.numChildren()))}catch(e){if(denied(e))return null;throw e}}; // 빈 자리. 정원이 40명일 때 받은 31~40번 자리도 가입한 사람으로 센다. 규칙이 아직 없으면 null
  let B=null,free=null;try{B=await BBACC.boot();if(!B)throw 0;free=await seats(B)}catch{if(!A){d.replaceChildren(el('h2','','연결하지 못했어요'),el('p','','인터넷 연결을 확인하고 다시 해 주세요.'),btn('다시 연결하기',()=>location.reload(),'go'));return}}
  /* 새 규칙을 아직 넣지 않았으면 예전 방식(이메일 계정)으로 */
  if(B&&!free){must=false;d.close();d.remove();bar.remove();const s=el('script');s.src='account-old.js';document.body.append(s);return}
  const said=sessionStorage.getItem('byeolbam.note');if(said){sessionStorage.removeItem('byeolbam.note');setTimeout(()=>toast(said),600)}
  const joined=()=>`가입한 사람 ${CAP-free.length} / ${CAP}명`,FULL_=`가입 인원 ${CAP}명이 다 찼어요.`;
  const get=async p=>(await B.db.ref(p).once('value')).val(),put=v=>B.db.ref().update(v),rnd=()=>[...crypto.getRandomValues(new Uint8Array(18))].map(v=>v.toString(36).padStart(2,'0')).join('');
  /* ----- 아이디 ----- */
  const idOf=v=>v.normalize('NFC').trim(),idBad=v=>/^[0-9A-Za-z가-힣_]{2,12}$/.test(v)?'':'아이디는 한글, 영어, 숫자, _ 로 2자에서 12자까지 정해 주세요.';
  const keyOf=v=>{let o='',n=0,c=0;for(const q of new TextEncoder().encode(v.toLowerCase())){n=n<<8|q;c+=8;while(c>=5){c-=5;o+='abcdefghijklmnopqrstuvwxyz234567'[n>>c&31];n&=(1<<c)-1}}return c?o+'abcdefghijklmnopqrstuvwxyz234567'[n<<5-c&31]:o};
  const idMail=(k,v)=>`${k}.${v}@id.byeolbam.invalid`;
  /* 아이디 쪽 로그인 계정을 만든다. 만들다 만 계정이 자리를 차지하고 있으면 다음 번호로 */
  async function mkSign(auth,k,pw,v=1){for(let i=0;i<6;i++,v++)try{return{u:(await auth.createUserWithEmailAndPassword(idMail(k,v),pw)).user,v}}catch(e){if(e?.code!=='auth/email-already-in-use')throw e}throw oops('쓸 수 없는 아이디예요. 다른 아이디로 해 주세요.')}
  /* 초대코드는 한 사람이 한 번만 쓴다: codes/<코드>가 1이면 아직 안 쓴 것, 회원 번호면 그 사람이 쓴 것.
     ok 쓸 수 있음, used 이미 씀, old 새 규칙을 콘솔에 넣기 전(모두 같은 코드를 쓰던 방식), '' 없는 코드 */
  const codeOf=v=>v.trim().toUpperCase().replace(/\s+/g,'').slice(0,30),codeBare=c=>c.replace(/[^A-Z0-9]/g,''),USED_='이미 다른 사람이 쓴 초대코드예요. 운영자에게 새 코드를 받아 주세요.';
  const codeIs=async c=>{if(!c||/[.#$[\]/]/.test(c))return'';const k=codeBare(c);if(k)try{const v=await get('codes/'+k);return v===1?'ok':v?'used':''}catch(e){if(!denied(e))throw e}try{await B.db.ref('invite/'+c).once('value');return'old'}catch(e){if(denied(e))return'';throw e}};
  /* ----- 찾기용 이메일 ----- */
  const rpOf=async o=>{try{return JSON.parse(await get(`users/${o}/rp`))}catch{return null}};
  async function dropMail(o,r){if(!r)return;if(r.p)try{const s=await BBACC.sub(),u=(await s.signInWithEmailAndPassword(r.e,r.p)).user;await put({['acc/'+u.uid]:null});await u.delete()}catch{}if(r.u&&await get('acc/'+r.u).then(()=>1,()=>0))await put({['acc/'+r.u]:null}).catch(()=>{});await B.db.ref(`users/${o}/rp`).remove()}
  async function setMail(o,mail){const s=await BBACC.sub(),p=rnd(),old=await rpOf(o),u=(await s.createUserWithEmailAndPassword(mail,p)).user;try{await put({['acc/'+u.uid]:o})}catch(e){await u.delete().catch(()=>{});throw e}if(old)await dropMail(o,old);await B.db.ref(`users/${o}/rp`).set(JSON.stringify({e:mail,p,u:u.uid}));await s.signOut()}
  /* ----- 이 브라우저에만 있던 캐릭터를 계정으로 옮긴다 ----- */
  const guest=()=>{const m=lsGet('byeolbam.me');return{m,ch:(m?.ch||[]).map(p=>lsGet('byeolbam.c.'+p)).filter(c=>c?.name).sort((a,b)=>b.at-a.at)}};
  async function bring(B,uid){const {m,ch}=guest();if(!ch.length)return'';const ns=`byeolbam.u.${uid}.`,raw=(await B.db.ref(`users/${uid}/d/index`).once('value')).val();let have=[];try{have=JSON.parse(raw)?.ch||[]}catch{}
    const T={v:1,cur:'',ch:[],rooms:[],del:{},rdel:{},...lsGet(ns+'me')},all=new Set([...have,...T.ch]),got=[],left=[];
    for(const c of ch){if(!all.has(c.pid)&&all.size>=CMAX){left.push(c.name);continue}if(!lsSet(ns+'c.'+c.pid,c))throw Error('자리');const ph=lsGet('byeolbam.photos.'+c.pid);if(ph)lsSet(ns+'photos.'+c.pid,ph);all.add(c.pid);if(!T.ch.includes(c.pid))T.ch.push(c.pid);got.push(c)}
    for(const r of m.rooms||[])if(!T.rooms.some(q=>q.c===r.c))T.rooms.push(r);T.cur=got.find(c=>c.pid===m.cur)?.pid||got[0]?.pid||T.cur;if(!lsSet(ns+'me',T))throw Error('자리');
    // 다 옮긴 뒤에 원래 자리에서 뺀다. 같은 캐릭터가 두 계정에 생기지 않게
    window.SAVE_STOP=1;const gone=new Set(got.map(c=>c.pid));m.ch=m.ch.filter(p=>!gone.has(p));if(gone.has(m.cur))m.cur=m.ch[0]||'';lsSet('byeolbam.me',m);for(const p of gone){localStorage.removeItem('byeolbam.c.'+p);localStorage.removeItem('byeolbam.photos.'+p)}
    return`${got.map(c=>c.name).join(', ')} 캐릭터를 계정으로 옮겼어요.${left.length?` 자리가 없어서 ${left.join(', ')} 캐릭터는 이 기기에 남겨 두었어요.`:''}`}
  /* ----- 창 만들기 ----- */
  const field=(t,type,ac,max)=>{const l=el('label','f',t),i=el('input');i.type=type;i.autocomplete=ac;i.required=true;if(max)i.maxLength=max;l.append(i);return[l,i]};
  const PW=(t,ac)=>{const q=field(t,'password',ac);q[1].minLength=6;return q};
  /* 칸을 적고 누르면 fn을 한 번만 돌리고, 잘못되면 까닭을 적는다 */
  function form(title,parts,label,fn){const f=el('form'),st=el('p');st.setAttribute('role','status');const go=btn(label,null,'go');go.type='submit';f.append(el('h2','',title),...parts,go,st);let busy=false;
    f.onsubmit=async e=>{e.preventDefault();if(busy)return;busy=go.disabled=true;st.textContent='잠시만 기다려 주세요.';try{await fn(t=>st.textContent=t)}catch(x){st.textContent=why(x)}busy=go.disabled=false};d.replaceChildren(f);if(!d.open)d.showModal();return{f,go,st}}
  const enterAs=(u,o,id,t)=>{note(t);BBACC.remember({uid:u.uid,o,id});location.reload();return new Promise(()=>{})};
  const anon=()=>B.auth.signInAnonymously().catch(()=>{});
  let mode='in';
  function dlg(){const up=mode==='up',tab=(k,t)=>{const x=btn(t,()=>{mode=k;dlg()});x.setAttribute('aria-pressed',mode===k);return x},tabs=el('div','tabs');tabs.append(tab('in','로그인'),tab('up','회원가입'));
    const [li,ii]=field(up?'아이디 (한글, 영어, 숫자 2~12자)':'아이디','text','username',up?12:80),[lp,ip]=PW(up?'비밀번호 (6자 이상)':'비밀번호',up?'new-password':'current-password'),[lc,ic]=field('초대코드 (한 사람만 쓸 수 있어요)','text','off',30),[lm,im]=field('이메일 (선택)','email','email');im.required=false;ii.spellcheck=ic.spellcheck=false;ii.autocapitalize='off';
    const names=guest().ch.map(c=>c.name),lk=el('label','c'),cb=el('input');cb.type='checkbox';cb.checked=up;lk.append(cb,el('span','',`이 기기에 있는 캐릭터(${names.join(', ')})를 계정으로 옮기기`));
    const move=async o=>{if(!names.length||!cb.checked)return'';try{return await bring(B,o)}catch{return'이 기기의 캐릭터는 옮기지 못했어요. 이 기기에는 그대로 남아 있어요.'}};
    const parts=up?[el('p','','가입하면 친구들과 함께 열차에 탈 수 있어요. 캐릭터와 은화, 옷, 사진이 계정에 저장돼요.'),tabs,el('p','seat',free.length?joined():FULL_),lc,li,lp,lm,el('p','sub','이메일은 아이디나 비밀번호를 잊었을 때 찾는 데에만 써요. 비워 두면 잊었을 때 찾을 수 없어요.')]:[tabs,li,lp];if(names.length)parts.push(lk);
    const {f,go,st}=form('별밤 특급 열차',parts,up?'가입하기':'로그인',up?async()=>{
      const id=idOf(ii.value),k=keyOf(id),c0=codeOf(ic.value),mail=im.value.trim();if(idBad(id))throw oops(idBad(id));free=await seats(B);if(!free.length)return dlg();const how=await codeIs(c0),c=how==='ok'?codeBare(c0):c0;if(how==='used')throw oops(USED_);if(!how)throw oops('초대코드가 맞지 않아요. 운영자에게 다시 확인해 주세요.');if(await get('ids/'+k))throw oops('이미 있는 아이디예요. 다른 아이디로 해 주세요.');
      const {u,v}=await mkSign(B.auth,k,ip.value),o=u.uid,back=async()=>{await u.delete().catch(()=>B.auth.signOut());await anon()};
      try{for(let i=0;;i++){const n=free[R(free.length)];try{await put({['seats/'+n]:o,['member/'+o]:{n,c,id,k,s:o},['ids/'+k]:{o,v},['acc/'+o]:o,...(how==='ok'?{['codes/'+c]:o}:{})});break}catch(e){if(!denied(e))throw e;if(how==='ok'&&await get('codes/'+c)!==1)throw oops(USED_);free=await seats(B);if(!free.length)throw oops(FULL_);if(await get('ids/'+k))throw oops('이미 있는 아이디예요. 다른 아이디로 해 주세요.');if(i>4)throw e}}}catch(e){await back();throw e}
      let t=await move(o)||'가입했어요. 어서 오세요!';if(mail)try{await setMail(o,mail)}catch(e){t+=` 이메일은 등록하지 못했어요. ${why(e)} 설정에서 다시 적을 수 있어요.`}
      await enterAs(u,o,id,t)}:async say_=>{
      const v=idOf(ii.value);if(v.includes('@')){ // 이메일로 가입했던 계정, 또는 이메일에서 비밀번호를 새로 정한 뒤
        const u=(await B.auth.signInWithEmailAndPassword(v,ip.value)).user,o=await get('acc/'+u.uid);if(o)return finishFind(u,o,ip.value);let had=null;try{had=await get(`users/${u.uid}/d/index`)}catch{}if(!had){await B.auth.signOut();await anon();throw oops('가입된 계정이 아니에요. 회원가입을 해 주세요.')}note(await move(u.uid)||'로그인했어요.');BBACC.remember(u);location.reload();return new Promise(()=>{})}
      const r=idBad(v)?null:await get('ids/'+keyOf(v));if(!r)throw oops('아이디나 비밀번호가 맞지 않아요.');const u=(await B.auth.signInWithEmailAndPassword(idMail(keyOf(v),r.v),ip.value)).user,o=await get('acc/'+u.uid);if(!o){await B.auth.signOut();await anon();throw oops('아이디나 비밀번호가 맞지 않아요.')}
      const id=await get(`member/${o}/id`);await enterAs(u,o,id,await move(o)||`${id} 님, 어서 오세요!`)});
    if(up&&!free.length){go.disabled=true;for(const i of f.querySelectorAll('label.f'))i.hidden=true;f.querySelector('.sub').hidden=true}if(!up)f.append(btn('아이디나 비밀번호를 잊었어요',()=>find(),'link'));(up?free.length?ic:go:ii).focus()}
  /* ----- 아이디 · 비밀번호 찾기 ----- */
  function find(){const [lm,im]=field('가입할 때 적은 이메일','email','email');const {f}=form('아이디 · 비밀번호 찾기',[el('p','','가입할 때나 설정에서 이메일을 적어 두었으면 찾을 수 있어요. 비밀번호를 새로 정하는 메일을 보내 드려요.'),lm],'메일 보내기',async()=>{const m=im.value.trim();try{await B.auth.sendPasswordResetEmail(m)}catch(e){if(!/user-not-found/.test(e?.code))throw e}find2(m)});f.append(btn('돌아가기',()=>{mode='in';dlg()},'link'));im.focus()}
  function find2(m){const [lp,ip]=PW('메일에서 새로 정한 비밀번호','current-password');const {f}=form('메일을 확인해 주세요',[el('p','',`${m}에 등록된 계정이 있으면 메일이 도착해요. 안 보이면 스팸함도 봐 주세요.`),el('p','','메일의 링크를 눌러 새 비밀번호를 정한 다음, 그 비밀번호를 아래에 적어 주세요. 아이디도 알려 드려요.'),lp],'확인하기',async()=>{let u;try{u=(await B.auth.signInWithEmailAndPassword(m,ip.value)).user}catch(e){throw/credential|password|user-not-found/i.test(e?.code||'')?oops('비밀번호가 맞지 않아요. 메일의 링크에서 새 비밀번호를 정했는지 확인해 주세요.'):e}
      const o=await get('acc/'+u.uid);if(!o){BBACC.remember(u);location.reload();return new Promise(()=>{})}await finishFind(u,o,ip.value)});f.append(btn('돌아가기',()=>find(),'link'));ip.focus()}
  /* 이메일로 들어온 회원: 같은 비밀번호로 아이디 쪽 계정을 새로 만들고 예전 것은 끊는다 */
  async function finishFind(u,o,pw){const [id,k,s0]=await Promise.all(['id','k','s'].map(q=>get(`member/${o}/${q}`))),r=await get('ids/'+k),s=await BBACC.sub(),{u:n,v}=await mkSign(s,k,pw,r.v+1);
    await put({['acc/'+n.uid]:o,[`member/${o}/s`]:n.uid,['ids/'+k]:{o,v},...(s0!==u.uid?{['acc/'+s0]:null}:{})});const p=rnd();try{await u.updatePassword(p);await B.db.ref(`users/${o}/rp`).set(JSON.stringify({e:u.email,p,u:u.uid}))}catch{await B.db.ref(`users/${o}/rp`).set(JSON.stringify({e:u.email,u:u.uid})).catch(()=>{})}
    await s.signOut();const w=(await B.auth.signInWithEmailAndPassword(idMail(k,v),pw)).user;await enterAs(w,o,id,`아이디는 ‘${id}’예요. 비밀번호도 새로 바꿨어요.`)}
  if(!A){say('받은 초대코드가 있으면 가입할 수 있어요.');dlg();return}

  /* ===== 로그인한 상태 ===== */
  b.textContent=A.id||A.email;say('계정에서 캐릭터를 불러오고 있어요.');
  window.onCloud=ok=>say(ok?'계정에 저장했어요. 다른 기기에서도 이어 할 수 있어요.':'아직 계정에 저장하지 못했어요. 인터넷 연결을 확인해 주세요.');
  const live_=async()=>{try{if(A.id&&!await get('acc/'+(A.a||A.uid))){note('비밀번호가 바뀌었거나 지워진 계정이에요. 다시 로그인해 주세요.');await out(false)}}catch{}};if(B)live_();
  cloudReady.then(async ok=>{if(!ok)return say('계정에 연결하지 못했어요. 인터넷 연결을 확인하고 새로고침해 주세요.');photosIn().catch(()=>{});if(!A.id&&B)try{await seatOld();if(!on)pickId()}catch{}});
  /* 이메일로 가입했던 사람: 자리를 하나 차지하고(없어도 그대로 쓴다), 아이디를 정하면 이메일은 찾기용이 된다 */
  async function seatOld(){if(await get('member/'+A.uid))return;for(let i=0;i<4;i++){free=await seats(B);if(!free?.length)return;const n=free[R(free.length)];try{await put({['seats/'+n]:A.uid,['member/'+A.uid]:{n,c:'-'}});return}catch(e){if(!denied(e))throw e}}}
  function pickId(){const [li,ii]=field('새 아이디 (한글, 영어, 숫자 2~12자)','text','username',12),[lp,ip]=PW('지금 비밀번호','current-password');ii.spellcheck=false;
    const {f}=form('이제 아이디로 로그인해요',[el('p','',`쓰고 싶은 아이디를 정해 주세요. 캐릭터와 비밀번호는 그대로예요. ${A.email}은 아이디나 비밀번호를 찾을 때만 써요.`),li,lp],'아이디 정하기',async()=>{const id=idOf(ii.value),k=keyOf(id),o=A.uid,pw=ip.value;if(idBad(id))throw oops(idBad(id));if(await get('ids/'+k))throw oops('이미 있는 아이디예요. 다른 아이디로 해 주세요.');
      const u=B.auth.currentUser;try{await u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(A.email,pw))}catch(e){throw/credential|password/i.test(e?.code||'')?oops('비밀번호가 맞지 않아요.'):e}const s=await BBACC.sub(),{u:n,v}=await mkSign(s,k,pw);
      try{await put({[`member/${o}/id`]:id,[`member/${o}/k`]:k,[`member/${o}/s`]:n.uid,['ids/'+k]:{o,v},['acc/'+o]:o,['acc/'+n.uid]:o})}catch(e){await n.delete().catch(()=>{});throw e}
      const p=rnd();try{await u.updatePassword(p);await B.db.ref(`users/${o}/rp`).set(JSON.stringify({e:A.email,p,u:o}))}catch{await B.db.ref(`users/${o}/rp`).set(JSON.stringify({e:A.email,u:o})).catch(()=>{})}await s.signOut();window.SAVE_STOP=1;const w=(await B.auth.signInWithEmailAndPassword(idMail(k,v),pw)).user;await enterAs(w,o,id,`이제 ‘${id}’로 로그인하면 돼요.`)});
    f.append(btn('나중에 할게요',()=>d.close()));ii.focus()}
  /* 사진: 한 장씩 올리고, 이 기기에 없는 것만 내려받는다 */
  const PS=NSK+'phs.',idOk=/^[a-z0-9]{3,16}$/,local=p=>p===G.pid?shots:lsGet(SHOTK+p)||[],ref=async p=>(await BBACC.boot()).db.ref(`users/${A.uid}/${p}`);let phReady=false,phBusy=false;
  async function photosIn(){const X=(await(await ref('phx')).once('value')).val()||{};await chScan();for(const p of [...ME.ch]){if(chBusy.has(p))continue;const far=(X[p]||'').split(',').filter(Boolean),old=lsGet(PS+p)||[],L=local(p),ids=L.map(s=>s.id),need=far.filter(i=>!ids.includes(i)&&!old.includes(i)),gone=ids.filter(i=>old.includes(i)&&!far.includes(i)),got=[];
      for(const i of need)try{const s=JSON.parse((await(await ref(`ph/${p}/${i}`)).once('value')).val());if(s?.src?.startsWith('data:image/'))got.push(s)}catch{}
      if(got.length||gone.length){const now=[...local(p).filter(s=>!gone.includes(s.id)),...got].sort((a,b)=>a.at-b.at);if(!lsSet(SHOTK+p,now)){toast('이 기기에 자리가 모자라서 사진을 다 내려받지 못했어요');continue}if(p===G.pid){shots=shotLoad();if(on)renderUI()}}
      lsSet(PS+p,far.filter(i=>old.includes(i)||ids.includes(i)||got.some(s=>s.id===i)))}
    phReady=true}
  async function photosOut(){if(!phReady||phBusy||window.SAVE_STOP)return phReady;phBusy=true;try{
      for(const p of ME.ch){if(chBusy.has(p))continue;const L=local(p).filter(s=>idOk.test(s.id)),ids=L.map(s=>s.id),old=lsGet(PS+p)||[];if(ids.join()===old.join())continue;for(const s of L)if(!old.includes(s.id))await(await ref(`ph/${p}/${s.id}`)).set(JSON.stringify(s));for(const i of old)if(!ids.includes(i))await(await ref(`ph/${p}/${i}`)).remove();const X=await ref('phx/'+p),far=((await X.once('value')).val()||'').split(',').filter(i=>i&&!old.includes(i)&&!ids.includes(i));await X.set([...far,...ids].join()); // 다른 기기에서 올린 사진은 남겨 둔다
        lsSet(PS+p,ids)}
      for(const p in ME.del)if(lsGet(PS+p)){await(await ref('ph/'+p)).remove();await(await ref('phx/'+p)).remove();localStorage.removeItem(PS+p)}
      return true}catch{return false}finally{phBusy=false}}
  setInterval(photosOut,8000);
  const flush=async()=>{save();for(let i=0;i<20;i++){if(await cloudPush())break;await wait(250);if(i===19)return false}return await photosOut()};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)flush().catch(()=>{})});
  $('leaveBtn').addEventListener('click',()=>flush().catch(()=>{}));
  async function out(wipe){const B=await BBACC.boot();window.SAVE_STOP=1;if(wipe)BBACC.clear(A.uid);BBACC.remember(null);await B?.auth.signOut();location.reload()}
  let sure=0;const lo=btn('로그아웃',async()=>{lo.disabled=true;say('저장하고 로그아웃하는 중이에요.');const ok=sure||await Promise.race([flush().catch(()=>false),wait(12000)]);if(!ok){sure=1;lo.disabled=false;return say('아직 저장하지 못한 내용이 있어요. 한 번 더 누르면 저장하지 않고 로그아웃해요.')}note('로그아웃했어요. 캐릭터는 계정에 안전하게 있어요.');await out(true)});
  bar.append(lo,btn('설정',()=>$('setBtn').click()));
  /* ----- 설정 창: 계정과 문의 ----- */
  const cur=()=>B.auth.currentUser,again=async pw=>{try{await cur().reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(cur().email,pw))}catch(e){throw/credential|password/i.test(e?.code||'')?oops('비밀번호가 맞지 않아요.'):e}},done=t=>{d.close();toast(t)},cancel=f=>f.append(btn('취소',()=>d.close()));
  const mailForm=r=>{const [l,i]=field('이메일','email','email');if(r)i.value=r.e;const {f}=form(r?'이메일 바꾸기':'이메일 적기',[el('p','','아이디나 비밀번호를 잊었을 때 찾는 데에만 써요.'),l],'저장하기',async()=>{const m=i.value.trim();if(m!==r?.e)await setMail(A.uid,m);done('이메일을 저장했어요')});if(r)f.append(btn('이메일 지우기',async()=>{await dropMail(A.uid,r).catch(()=>{});done('이메일을 지웠어요')}));cancel(f);i.focus()};
  const pwForm=()=>{const [l1,a]=PW('지금 비밀번호','current-password'),[l2,n]=PW('새 비밀번호 (6자 이상)','new-password');const {f}=form('비밀번호 바꾸기',[l1,l2],'바꾸기',async()=>{await again(a.value);await cur().updatePassword(n.value);done('비밀번호를 바꿨어요')});cancel(f);a.focus()};
  const delForm=()=>{const [l,i]=PW('비밀번호','current-password');const {f}=form('계정 지우기',[el('p','',`‘${A.id}’ 계정과 그 안의 캐릭터, 은화, 가방, 사진이 모두 지워져요. 되돌릴 수 없어요.`),l],'영구히 지우기',async()=>{const o=A.uid,u=cur();await again(i.value);window.SAVE_STOP=1;const [m,r]=await Promise.all([Promise.all(['n','k'].map(q=>get(`member/${o}/${q}`))),rpOf(o)]);await dropMail(o,r).catch(()=>{});await B.db.ref('users/'+o).remove();await put({...(m[0]?{['seats/'+m[0]]:null}:{}),['member/'+o]:null,['ids/'+m[1]]:null,['acc/'+u.uid]:null});await u.delete();note('계정을 지웠어요.');await out(true)});cancel(f);i.focus()};
  setParts.push(()=>{const go_=fn=>()=>{setDlg.close();fn()},p=el('p','',`가입한 사람을 세고 있어요.`),m=el('p','sub',''),r=el('div','row');const s=setBox('계정',el('p','',`아이디 ${A.id||'(아직 없음)'}`),m,r,p);if(!B){p.textContent='지금은 계정에 연결하지 못했어요.';return s}
    if(A.id)get('codes').then(()=>r.append(btn('계정 · 초대코드 관리',()=>open('admin.html','_blank')))).catch(()=>{});
    seats(B).then(L=>{free=L;p.textContent=joined()}).catch(()=>p.textContent='');if(!A.id){m.textContent=A.email;r.append(btn('아이디 정하기',go_(pickId)));return s}
    r.append(btn('비밀번호 바꾸기',go_(pwForm)));rpOf(A.uid).then(q=>{m.textContent=q?`찾기용 이메일 ${q.e}`:'찾기용 이메일이 없어요. 비밀번호를 잊으면 찾을 수 없으니 적어 두면 좋아요.';r.append(btn(q?'이메일 바꾸기':'이메일 적기',go_(()=>mailForm(q))),btn('계정 지우기',go_(delForm),'link'))});return s});
  /* 운영 점검: 운영자(codes를 읽을 수 있는 계정)에게만 보인다. 켜면 은화와 접속 코인이 줄지 않고, 끄면 켜기 전 값으로 돌아간다. G.adm {w 은화, c 코인} */
  let boss=0;const askBoss=()=>get('codes').then(()=>{boss=1}).catch(()=>{boss=boss>0?1:-1}),RICH=99999,RICHC=999;
  setInterval(()=>{if(!on||!G.adm||boss<0)return;if(!boss){boss=-1;return void askBoss()}if(G.won!==RICH||G.cc!==RICHC){G.won=RICH;G.cc=RICHC;renderUI()}},400);
  setParts.push(()=>{if(!B||!A.id)return null;const s=el('section');s.hidden=true;askBoss().then(()=>{if(boss<1)return;const show=()=>{s.replaceChildren(el('h3','','운영 점검'));if(!on)return s.append(el('p','','기차에 탄 뒤에 은화 무한을 켤 수 있어요.'));
      const b=btn(G.adm?'은화 무한 끄기':'은화 무한 켜기',()=>{if(G.adm){G.won=G.adm.w;G.cc=G.adm.c;delete G.adm;toast('원래 은화로 돌아왔어요')}else{G.adm={w:G.won,c:G.cc||0};G.won=RICH;G.cc=RICHC;toast('은화가 줄지 않아요')}save();renderUI();show()},G.adm?'':'go');b.setAttribute('aria-pressed',!!G.adm);
      s.append(el('p','',G.adm?`켜져 있어요. 끄면 원래 은화 ${G.adm.w}닢과 접속 코인 ${G.adm.c}개로 돌아가요.`:'켜면 은화와 접속 코인이 줄지 않아요.'),b,el('p','sub','운영자 계정에만 보여요. 켜 둔 동안 산 물건은 끈 뒤에도 남아요.'))};show();s.hidden=false});return s});
  /* 문의: ask/<회원>에 쌓이고, ASK_URL이 있으면 운영자에게 이메일도 간다. 20초에 하나씩.
     ask는 운영자만 읽을 수 있어서(첫 화면의 문의사항), 보낸 사람이 다시 볼 기록은 자기 저장 칸(users/<회원>/ph/asklog)에 같이 남긴다 */
  const when=(v,long)=>new Date(v).toLocaleString('ko-KR',long?{year:'numeric',month:'long',day:'numeric',weekday:'short',hour:'numeric',minute:'2-digit'}:{month:'numeric',day:'numeric',hour:'numeric',minute:'2-digit'});
  /* 답장: reply/<회원>/<번호> {k 문의 번호, q 문의 내용, s 문의한 때, t 답장, at 답장한 때}. 운영자만 적고 받는 사람만 읽는다.
     어디까지 읽었는지는 users/<회원>/ph/askseen/last에 남겨서 다른 기기에서도 이어진다 */
  const logKey=k=>k.toLowerCase().replace(/[^a-z0-9]/g,'').slice(-16),SEEN=`users/${A.uid}/ph/askseen/last`,line=t=>t.replace(/\s+/g,' ');
  let ans=[],seenAt=null,told=0;const fresh=()=>seenAt===null?[]:ans.filter(r=>r.at>seenAt);
  const ansB=btn('',()=>$('setBtn').click(),'go');ansB.hidden=true;lo.before(ansB);
  const ansUI=()=>{const n=fresh().length;ansB.hidden=!n;ansB.textContent=`운영자 답장 ${n}개 보기`;$('setBtn').classList.toggle('ans',n>0);$('setBtn').setAttribute('aria-label',n?`설정, 새 답장 ${n}개`:'설정')};
  const ansRead=()=>{const v=Math.max(0,...ans.map(r=>r.at));if(seenAt===null||v<=seenAt)return;seenAt=v;ansUI();B.db.ref(SEEN).set(String(v)).catch(()=>{})};
  if(B&&A.id)(async()=>{seenAt=+await get(SEEN).catch(()=>0)||0;const hear=()=>B.db.ref('reply/'+A.uid).on('value',v=>{ans=Object.values(v.val()||{});ansUI();if(setDlg.open){const b=setDlg.querySelector('.asks');if(b)askLog(b)}},()=>setTimeout(hear,6e4));hear()})(); // 규칙을 아직 안 넣었으면 1분 뒤에 다시
  setInterval(()=>{const v=Math.max(0,...fresh().map(r=>r.at));if(on&&v>told&&!setDlg.open){told=v;toast('운영자에게서 답장이 왔어요. 설정에서 볼 수 있어요')}},3000);
  const ansBox=r=>{const a=el('div','re');a.append(el('b','','운영자 답장'),el('small','',when(r.at,true)),el('p','t',r.t));return a};
  async function askLog(box){let L;try{L=Object.entries(await get(`users/${A.uid}/ph/asklog`)||{}).map(([k,v])=>({k,...JSON.parse(v)}))}catch{return box.replaceChildren(el('p','sub','보낸 문의를 불러오지 못했어요. 설정을 닫았다가 다시 열어 주세요.'))}
    for(const r of ans)if(!L.some(q=>q.k===logKey(r.k)))L.push({k:logKey(r.k),t:r.q,at:r.s});L.sort((a,b)=>b.at-a.at);const N=new Set(fresh()),was=new Set([...box.querySelectorAll('details[open]')].map(x=>x.dataset.k));let first=null;
    box.replaceChildren(el('h4','',L.length?`보낸 문의 ${L.length}개`:'보낸 문의'),...(L.length?L.map(q=>{const x=el('details'),s=el('summary'),R=ans.filter(r=>logKey(r.k)===q.k).sort((a,b)=>a.at-b.at),nw=R.some(r=>N.has(r));x.dataset.k=q.k;x.open=nw||was.has(q.k);if(nw)first||=x;s.append(el('time','',when(q.at)),el('span','',line(q.t)));if(R.length)s.append(el('i',nw?'new':'',nw?'새 답장':'답장 옴'));x.append(s,el('p','sub',`${when(q.at,true)}에 보냄`),el('p','t',q.t));if(q.mail)x.append(el('p','sub',`답장받을 이메일 ${q.mail}`));x.append(...R.map(ansBox));return x}):[el('p','sub','아직 보낸 문의가 없어요.')]));
    if(setDlg.open&&box.isConnected){first?.scrollIntoView({block:'center'});ansRead()}}
  /* 문의함: 운영자에게만 첫 화면 오른쪽 위에 보인다. ask 전체를 읽고, 답장은 reply에 적는다 */
  if(B&&A.id)askBoss().then(()=>{if(boss<1)return;const D=el('dialog'),b=btn('문의사항',()=>{link();draw();D.showModal()}),h=el('div','dlgh'),tabs=el('div','tabs'),st=el('p'),box=el('div','asks');D.id='askDlg';D.setAttribute('aria-label','문의사항');b.id='askBtn';st.setAttribute('role','status');h.append(el('h2','','문의사항'),btn('닫기',()=>D.close()));D.append(h,tabs,st,box);document.body.append(D);$('setBtn').after(b);
    let Q=null,R={},dead=1,tab='wait';const rows=new Map(),rep=q=>Object.values(R[q.o]||{}).filter(r=>r.k===q.k).sort((a,b)=>a.at-b.at),fail=()=>{dead=1;draw()};
    const link=()=>{if(!dead)return;dead=0;B.db.ref('ask').on('value',v=>{Q=[];v.forEach(o=>{o.forEach(k=>{Q.push({o:o.key,k:k.key,...k.val()})})});Q.sort((a,b)=>b.at-a.at);draw()},fail);B.db.ref('reply').on('value',v=>{R=v.val()||{};draw()},()=>{})};
    /* 한 줄은 한 번만 만들고 그 뒤로는 바뀐 곳만 고친다. 답장을 적는 동안 새 문의가 와도 적던 글이 그대로 있다 */
    const row=q=>{const x=el('details'),s=el('summary'),chip=el('i'),re=el('div','res'),t=el('textarea'),go=btn('답장 보내기',async()=>{const v=t.value.trim();if(!v){st.textContent='답장을 적어 주세요.';return t.focus()}go.disabled=true;st.textContent='보내는 중이에요.';
        try{await B.db.ref('reply/'+q.o).push().set({k:q.k,q:q.t,s:q.at,t:v,at:firebase.database.ServerValue.TIMESTAMP});t.value='';st.textContent=`${q.id} 님에게 답장을 보냈어요.`}catch(e){st.textContent=denied(e)?'답장을 보내지 못했어요. 지운 계정일 수 있어요.':why(e)}go.disabled=false},'go');
      t.rows=4;t.maxLength=2000;t.placeholder=`${q.id} 님에게 보낼 답장`;t.setAttribute('aria-label',t.placeholder);s.append(el('b','',q.id),el('span','',line(q.t)),el('time','',when(q.at)),chip);x.append(s,el('p','sub',`${when(q.at,true)}에 보냄`),el('p','t',q.t));if(q.mail){const p=el('p','sub','이메일로도 답장받고 싶어 해요. '),a=el('a','',q.mail);a.href='mailto:'+encodeURIComponent(q.mail).replace(/%40/g,'@');p.append(a);x.append(p)}x.append(re,t,go);
      x.addEventListener('toggle',async()=>{if(!x.open||x.chk)return;x.chk=1;try{if(!await get(`member/${q.o}/id`)){t.hidden=go.hidden=true;x.append(el('p','sub','지운 계정이라 답장을 보낼 수 없어요.'))}}catch{x.chk=0}});
      x.upd=()=>{const L=rep(q);chip.textContent=L.length?'답장함':'';chip.hidden=!L.length;if(re.children.length!==L.length)re.replaceChildren(...L.map(r=>{const a=ansBox(r);a.firstChild.textContent='내 답장';return a}));go.textContent=L.length?'답장 더 보내기':'답장 보내기'};return x};
    const draw=()=>{const W=(Q||[]).filter(q=>!rep(q).length),n=W.length;b.replaceChildren('문의사항');if(n)b.append(el('i','',n>99?'99+':String(n)));b.setAttribute('aria-label',n?`문의사항, 답장 기다리는 문의 ${n}개`:'문의사항');
      const mk=(k,t)=>{const x=btn(t,()=>{tab=k;st.textContent='';draw()});x.setAttribute('aria-pressed',tab===k);return x};tabs.hidden=!Q;tabs.replaceChildren(mk('wait',`답장 기다림 ${n}`),mk('done',`답장함 ${(Q||[]).length-n}`));
      if(!Q){const go=btn('새 규칙 넣기',()=>open('admin.html#rules','_blank'),'go');return box.replaceChildren(...(dead?[el('p','','문의를 읽고 답장하려면 파이어베이스 규칙을 한 번만 새로 넣어 주세요. 넣은 다음 이 창을 닫았다가 다시 열면 문의가 보여요.'),go]:[el('p','sub','문의를 불러오고 있어요.')]))}
      const L=(tab==='wait'?W:Q.filter(q=>rep(q).length)).map(q=>{const k=q.o+'/'+q.k;if(!rows.has(k))rows.set(k,row(q));const x=rows.get(k);x.upd();return x});if(!L.length)return box.replaceChildren(el('p','none',tab==='wait'?'답장을 기다리는 문의가 없어요.':'아직 답장한 문의가 없어요.'));
      for(const x of [...box.children])if(!L.includes(x))x.remove();L.forEach((x,i)=>{if(box.children[i]!==x)box.insertBefore(x,box.children[i]||null)})};
    link();draw()});
  setParts.push(()=>{if(!B||!A.id)return null;const log=el('div','asks');askLog(log);const t=el('textarea'),m=el('input'),st=el('p','sub','운영자에게 보내요. 답장이 오면 아래의 보낸 문의에서 볼 수 있어요.');st.setAttribute('role','status');t.rows=4;t.maxLength=1000;t.setAttribute('aria-label','문의 내용');t.placeholder='문의 내용';m.type='email';m.placeholder='답장받을 이메일 (선택)';m.setAttribute('aria-label','답장받을 이메일');
    const go=btn('문의 보내기',async()=>{const v=t.value.trim(),mail=m.value.trim();if(!v){st.textContent='내용을 적어 주세요.';return t.focus()}if(!m.checkValidity()){st.textContent='이메일 주소를 다시 확인해 주세요.';return m.focus()}go.disabled=true;st.textContent='보내는 중이에요.';const now=firebase.database.ServerValue.TIMESTAMP,key=B.db.ref().push().key,lk=logKey(key);
      try{await put({[`ask/${A.uid}/${key}`]:{id:A.id,t:v,at:now,...(mail?{mail}:{})},[`users/${A.uid}/ph/asklog/${lk}`]:JSON.stringify({t:v,at:Date.now(),...(mail?{mail}:{})}),['askt/'+A.uid]:now});if(window.ASK_URL)fetch(ASK_URL,{method:'POST',mode:'no-cors',body:JSON.stringify({id:A.id,t:v,mail})}).catch(()=>{});t.value='';st.textContent='문의를 보냈어요. 고마워요!';askLog(log)}catch(e){st.textContent=denied(e)?'조금 전에 보냈어요. 20초 뒤에 다시 보내 주세요.':why(e)}go.disabled=false});return setBox('문의하기',t,m,go,st,log)});
  /* 다른 기기에서 같은 계정을 열었을 때 */
  window.onKicked=async()=>{const was=on;if(was)save();await Promise.all([cloudPush(),photosOut()]).catch(()=>{});window.SAVE_STOP=1;let s=null;try{s=sessionStorage.getItem(SESS)}catch{}if(on)$('leaveBtn').click();if(s)try{sessionStorage.setItem(SESS,s)}catch{}const f=el('form');f.append(el('h2','','다른 곳에서 이어 하고 있어요'),el('p','','같은 계정을 다른 기기나 다른 탭에서 열어서 여기는 멈췄어요. 여기까지 한 것은 저장했어요.'),btn('여기서 이어 하기',()=>location.reload(),'go'));must=true;d.replaceChildren(f);if(!d.open)d.showModal()};
})();
