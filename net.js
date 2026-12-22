/* 깃허브 사이트용 연결부: 게임이 쓰는 room(지금 접속한 사람)과 db(방 저장)를 파이어베이스 실시간 데이터베이스로 잇는다.
   로그인은 이름 없는 익명 로그인이고, 캐릭터는 이 브라우저에 저장된다. */
(()=>{
  const cfg=window.FIREBASE_CONFIG;let ready=null;
  const boot=()=>ready||=(async()=>{if(!cfg?.databaseURL||!window.firebase)return null;
    const app=firebase.initializeApp(cfg),auth=app.auth(),db=app.database();
    if(window.FIREBASE_EMU){auth.useEmulator('http://127.0.0.1:9099',{disableWarnings:true});db.useEmulator('127.0.0.1',9000)}
    const u=auth.currentUser||(await auth.signInAnonymously()).user;return{db,uid:u.uid}})().catch(e=>{console.warn('firebase',e?.code||e);ready=null;return null});
  const GAP=120;
  const joinRoom=async(B,name)=>{const base=B.db.ref('live/'+name.replace(/\./g,'_')),me=base.push(),con=B.db.ref('.info/connected'),peers=new Map();let mine={},on=true,last=0,timer=0,shown=false;
    const put=()=>{timer=0;last=Date.now();return me.set({u:B.uid,p:JSON.stringify(mine)})};
    const take=s=>{if(s.key===me.key)return;let p=null;try{p=JSON.parse(s.val()?.p)}catch{}if(!p||typeof p!=='object')return peers.delete(s.key);peers.set(s.key,{peer:s.key,sameTab:false,isMe:s.val().u===B.uid,kind:'viewer',by:null,presence:p,updatedAt:Date.now()})};
    base.on('child_added',take);base.on('child_changed',take);base.on('child_removed',s=>peers.delete(s.key));
    // 끊기면 서버가 내 자리를 지우고, 다시 이어지면 되살린다
    con.on('value',s=>{if(!s.val()||!on)return;me.onDisconnect().remove();if(shown)put().catch(()=>{})});
    await Promise.race([base.once('value'),new Promise((_,n)=>setTimeout(()=>n(Error('timeout')),10000))]).catch(e=>{base.off();con.off();throw e});
    return{presence:async v=>{if(!on)return;mine={...mine,...v};for(const k in mine)if(mine[k]===null)delete mine[k];shown=true;const w=GAP-(Date.now()-last);if(w<=0&&!timer)return put();timer||=setTimeout(()=>put().catch(()=>{}),Math.max(0,w))},
      peers:()=>[{peer:me.key,sameTab:true,isMe:true,kind:'viewer',by:null,presence:mine},...peers.values()],
      leave:async()=>{on=false;clearTimeout(timer);timer=1;base.off();con.off();peers.clear();await me.remove();me.onDisconnect().cancel()}}};
  const where=p=>{const a=p.split('/');return'store/'+a[1]+(a.length===2?'/d':'/p'+(a[3]?'/'+a[3]:''))},read=v=>{try{return JSON.parse(v)}catch{return null}};
  const snap=(id,v)=>{const d=read(v);return{id,exists:!!d,data:()=>d,metadata:{fromCache:false}}};
  const mkDb=B=>({doc:p=>({get:async()=>snap(p.split('/').pop(),(await B.db.ref(where(p)).once('value')).val()),set:async v=>{await B.db.ref(where(p)).set(JSON.stringify(v))},delete:async()=>{await B.db.ref(where(p)).remove()}}),
    collection:p=>({get:async()=>{const docs=[];(await B.db.ref(where(p)).once('value')).forEach(s=>{docs.push(snap(s.key,s.val()))});return{docs,metadata:{fromCache:false}}}})});
  const save_=({filename,data})=>{const a=document.createElement('a'),u=URL.createObjectURL(data);a.href=u;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(u),2e4)};
  window.claude={use:async n=>{if(n==='downloads')return{save:async o=>save_(o)};if(n!=='room'&&n!=='db')return null;const B=await boot();return B&&(n==='room'?{join:c=>joinRoom(B,c)}:mkDb(B))}};
})();
