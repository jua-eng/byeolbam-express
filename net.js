/* 깃허브 사이트용 연결부: 게임이 쓰는 room(지금 접속한 사람)과 db(방 저장)를 파이어베이스 실시간 데이터베이스로 잇는다.
   가입한 사람만 탈 수 있고 users/<회원 번호>에 저장된다. 회원 번호(acct.uid)는 처음 가입할 때의 계정 번호이고,
   비밀번호를 찾아 새 로그인 계정이 생기면 acc/<계정 번호>=회원 번호 로 이어 준다(acct.a가 지금 로그인한 계정 번호). 로그인 전에는 익명으로 접속해 빈자리와 초대코드만 확인한다 */
(()=>{
  const cfg=window.FIREBASE_CONFIG,AK='byeolbam.acct';let ready=null;
  const acct=(()=>{try{const a=JSON.parse(localStorage.getItem(AK));return a?.uid&&window.ACCOUNTS?a:null}catch{return null}})();
  if(acct){window.ACCT=acct;window.SAVE_NS=`byeolbam.u.${acct.uid}.`}
  const remember=u=>{try{u?localStorage.setItem(AK,JSON.stringify(u.o?{uid:u.o,a:u.uid,id:u.id}:{uid:u.uid,email:u.email})):localStorage.removeItem(AK)}catch{}};
  /* 로그인은 되어 있는데 이 브라우저의 기록이 없을 때: 어느 회원인지 찾는다. 가입이 끝나지 않은 계정이면 로그아웃한다 */
  const whose=async(db,auth,u)=>{if(!u)return null;const get=async p=>{try{return(await db.ref(p).once('value')).val()}catch(e){return e}},o=await get('acc/'+u.uid);if(o instanceof Error)return u;if(o)return{uid:u.uid,o,id:await get(`member/${o}/id`)};const d=await get(`users/${u.uid}/d/index`);if(d&&!(d instanceof Error))return u;await auth.signOut();return null};
  /* 지금 로그인을 건드리지 않고 다른 계정을 만들거나 지울 때 쓰는 두 번째 연결 */
  let sub_=null;const sub=async()=>{if(!sub_){const a=firebase.initializeApp(cfg,'sub').auth();if(window.FIREBASE_EMU)a.useEmulator('http://127.0.0.1:9099',{disableWarnings:true});a.languageCode='ko';await a.setPersistence('none');sub_=a}return sub_};
  const boot=()=>ready||=(async()=>{if(!cfg?.databaseURL||!window.firebase)return null;
    const app=firebase.initializeApp(cfg),auth=app.auth(),db=app.database();
    if(window.FIREBASE_EMU){auth.useEmulator('http://127.0.0.1:9099',{disableWarnings:true});db.useEmulator('127.0.0.1',9000)}
    auth.languageCode='ko';let u=await new Promise(r=>{const f=auth.onAuthStateChanged(v=>{f();r(v)})});
    if(window.ACCOUNTS){const real=u&&!u.isAnonymous?u:null;if((real?.uid||'')!==(acct?.a||acct?.uid||'')){remember(await whose(db,auth,real));location.reload();return new Promise(()=>{})}}
    db.ref('.info/serverTimeOffset').on('value',s=>{window.SRV_OFF=+s.val()||0}); // 공개 서버의 열차 시각표를 모두 같은 시계로 본다
    u||=(await auth.signInAnonymously()).user;return{db,auth,uid:u.uid}})().catch(e=>{console.warn('firebase',e?.code||e);ready=null;return null});
  // 걷는 동안에는 자리만 따로 담은 작은 쪽지(내 이름표+'~')를 보내고, 다른 것이 바뀔 때만 전부 다시 보낸다. 주고받는 양이 크게 줄어든다
  const LITE=['x','y','f','w','c'],LT='~';
  // 여럿이 타면 주고받는 양이 사람 수의 제곱으로 늘어서, 사람이 많을수록 조금 뜸하게 보낸다
  const GAP=120;let PEER=''; // 한 창은 모든 방(위치, 그림, 사진, 선물)에서 같은 이름표를 쓴다. 게임이 이걸로 같은 친구인지 알아본다
  const joinRoom=async(B,name)=>{const base=B.db.ref('live/'+name.replace(/\./g,'_')),me=base.child(PEER||=base.push().key),con=B.db.ref('.info/connected'),peers=new Map(),lites=new Map(),mv=base.child(me.key+LT);let mine={},sent='',lv=false,on=true,last=0,timer=0,shown=false;
    const put=all=>{timer=0;last=Date.now();const rest={...mine},x=typeof mine.x==='number'&&{};if(x)for(const k of LITE){x[k]=mine[k];delete rest[k]}const k=JSON.stringify(rest);
      if(x&&all!==1&&k===sent){const was=lv,v=JSON.stringify(x);lv=true;return(was?mv.child('p').set(v):mv.set({u:B.uid,p:v})).catch(e=>{lv=false;sent='';throw e})}sent=k;return me.set({u:B.uid,p:JSON.stringify(mine)}).catch(e=>{sent='';throw e})};
    // 자리 쪽지가 더 새것이면 그 자리로 바꿔 둔다. 바뀔 때만 새로 만든다(게임은 같은 것인지로 새 소식을 가린다)
    const join=k=>{const q=peers.get(k),m=lites.get(k);if(!q||!m||!(m.c>=(q.presence.c||0)))return;const p={...q.presence};for(const i of LITE)if(m[i]!==undefined)p[i]=m[i];peers.set(k,{...q,presence:p,updatedAt:Date.now()})};
    const take=s=>{if(s.key===me.key||s.key===mv.key)return;let p=null;try{p=JSON.parse(s.val()?.p)}catch{}if(s.key.endsWith(LT)){if(p&&typeof p==='object'){lites.set(s.key.slice(0,-1),p);join(s.key.slice(0,-1))}return}if(!p||typeof p!=='object')return peers.delete(s.key);peers.set(s.key,{peer:s.key,sameTab:false,isMe:s.val().u===B.uid,kind:'viewer',by:null,presence:p,updatedAt:Date.now()});join(s.key)};
    base.on('child_added',take);base.on('child_changed',take);base.on('child_removed',s=>{lites.delete(s.key.replace(LT,''));peers.delete(s.key)});
    // 끊기면 서버가 내 자리를 지우고, 다시 이어지면 되살린다
    con.on('value',s=>{if(!s.val()||!on)return;me.onDisconnect().remove();mv.onDisconnect().remove();lv=false;if(shown)put(1).catch(()=>{})});
    await Promise.race([base.once('value'),new Promise((_,n)=>setTimeout(()=>n(Error('timeout')),10000))]).catch(e=>{base.off();con.off();throw e});
    return{presence:async v=>{if(!on)return;mine={...mine,...v};for(const k in mine)if(mine[k]===null)delete mine[k];shown=true;const w=GAP+20*Math.max(0,peers.size-1)-(Date.now()-last);if(w<=0&&!timer)return put();timer||=setTimeout(()=>put().catch(()=>{}),Math.max(0,w))},
      peers:()=>[{peer:me.key,sameTab:true,isMe:true,kind:'viewer',by:null,presence:mine},...peers.values()],
      leave:async()=>{on=false;clearTimeout(timer);timer=1;base.off();con.off();peers.clear();lites.clear();await Promise.all([me.remove(),mv.remove()]);me.onDisconnect().cancel();mv.onDisconnect().cancel()}}};
  const where=p=>{const a=p.split('/');if(a[0]==='data')return`users/${a[2]}/d${a[3]?'/'+a[3]:''}`;return'store/'+a[1]+(a.length===2?'/d':'/p'+(a[3]?'/'+a[3]:''))},read=v=>{try{return JSON.parse(v)}catch{return null}};
  const snap=(id,v)=>{const d=read(v);return{id,exists:!!d,data:()=>d,metadata:{fromCache:false}}};
  const mkDb=B=>({doc:p=>({get:async()=>snap(p.split('/').pop(),(await B.db.ref(where(p)).once('value')).val()),set:async v=>{await B.db.ref(where(p)).set(JSON.stringify(v))},delete:async()=>{await B.db.ref(where(p)).remove()}}),
    collection:p=>({get:async()=>{const docs=[];(await B.db.ref(where(p)).once('value')).forEach(s=>{docs.push(snap(s.key,s.val()))});return{docs,metadata:{fromCache:false}}}})});
  const save_=({filename,data})=>{const a=document.createElement('a'),u=URL.createObjectURL(data);a.href=u;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(u),2e4)};
  /* 한 계정은 한 브라우저에서만 이어 한다. 다른 기기에서 열면 먼저 열린 쪽은 저장하고 멈춘다.
     운영자만 같은 브라우저의 탭들이 표(SID)를 함께 써서 여러 탭을 켜 둘 수 있다. 다른 사람은 탭마다 표가 달라서 새 탭을 열면 먼저 열린 탭이 멈춘다 */
  const rnd=()=>Math.random().toString(36).slice(2,12),SK='byeolbam.sid',shared=()=>{if(!navigator.locks)return rnd();try{let v=localStorage.getItem(SK);if(!/^[a-z0-9]{5,12}$/.test(v||'')){v=rnd();localStorage.setItem(SK,v)}return localStorage.getItem(SK)||v}catch{return rnd()}};let claimed=null,boss_=null,SID=rnd();
  // 초대코드 목록(codes)은 데이터베이스 규칙이 운영자에게만 보여 준다. 읽을 수 있으면 운영자다
  const isBoss=B=>boss_||=(async()=>{try{await B.db.ref('codes').limitToFirst(1).once('value');return true}catch{return false}})();
  // 다른 탭에서 로그인이나 로그아웃을 하면 이 탭도 맞춘다
  addEventListener('storage',e=>{if(e.key!==AK)return;let u='';try{u=JSON.parse(e.newValue)?.uid||''}catch{}if(u!==(acct?.uid||'')){try{save()}catch{}window.SAVE_STOP=1;location.reload()}});
  // seen/<회원>에 마지막으로 접속한 때를 적는다(들어올 때와 나갈 때). 운영자가 admin.html에서 본다. 규칙이 아직 없으면 그냥 넘어간다
  const claim=B=>claimed||=(async()=>{if(await isBoss(B))SID=shared();const me=B.db.ref(`users/${acct.uid}/on`),at=B.db.ref('seen/'+acct.uid),now=firebase.database.ServerValue.TIMESTAMP,was=(await me.once('value')).val();await me.set(SID);if(was&&was!==SID)await new Promise(r=>setTimeout(r,1500));let out=false;
    const kick=async()=>{if(out)return;out=true;me.off();con.off();await me.onDisconnect().cancel().catch(()=>{});at.onDisconnect().cancel().catch(()=>{});window.onKicked?.()},con=B.db.ref('.info/connected');
    me.on('value',s=>{if(s.val()&&s.val()!==SID)kick();else if(!s.val())setTimeout(async()=>{if(out||window.SAVE_STOP)return;try{if(!(await me.once('value')).val())await me.set(SID)}catch{}},3000)}); // 다른 탭이 닫히며 지운 표는 남은 탭이 다시 적는다
    con.on('value',async s=>{if(!s.val()||out)return;const v=(await me.once('value')).val();if(v&&v!==SID)return kick();if(!out){me.onDisconnect().remove();at.onDisconnect().set(now).catch(()=>{});at.set(now).catch(()=>{});if(!v)me.set(SID).catch(()=>{})}})})();
  /* 공개 서버에 지금 몇 명이 탔는지: 첫 화면에서만 가끔 센다 */
  window.PUB_COUNT=async()=>{const B=acct&&await boot();if(!B)return null;try{let n=0;(await B.db.ref('live/bb-open').once('value')).forEach(s=>{if(!s.key.endsWith(LT))n++});return n}catch{return null}};
  window.BBACC={boot,sub,remember,clear:uid=>{const k=`byeolbam.u.${uid}.`;for(const q of Object.keys(localStorage))if(q.startsWith(k))localStorage.removeItem(q)}};
  window.claude={use:async n=>{if(n==='downloads')return{save:async o=>save_(o)};if(n==='user'){const B=acct&&await boot();return B?{id:async()=>{await claim(B);return acct.uid},isOwner:()=>isBoss(B)}:null}if(n!=='room'&&n!=='db')return null;const B=await boot();return B&&(n==='room'?{join:c=>joinRoom(B,c)}:mkDb(B))}};
})();
