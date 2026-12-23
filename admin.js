/* 운영자만 쓰는 초대코드 관리 화면(admin.html). 게임에 로그인한 브라우저에서 열면 같은 계정으로 이어진다.
   누가 운영자인지는 데이터베이스 규칙에 적힌 회원 번호로 정하고, 권한은 규칙이 막는다.
   codes/<코드> 1(안 씀) 또는 쓴 회원 번호 · memo/<코드> 누구에게 줬는지 */
(async()=>{
  const $=i=>document.getElementById(i),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e},btn=(t,fn,c)=>{const b=el('button',c||'',t);b.type='button';b.onclick=fn;return b};
  const box=$('box'),say=t=>$('st').textContent=t,A=window.ACCT,denied=e=>/permission/i.test(`${e?.code} ${e?.message}`),show=(...L)=>box.replaceChildren(...L);
  const link=(t,u)=>{const a=el('a','',t);a.href=u;a.target='_blank';a.rel='noopener';return a};
  const copy=async(t,done,from)=>{try{await navigator.clipboard.writeText(t);say(done)}catch{if(from){from.focus();from.select()}say(from?'복사하지 못했어요. 선택된 글을 Ctrl+C로 복사해 주세요.':`복사하지 못했어요. 직접 적어 주세요: ${t}`)}};
  if(!A?.id)return show(el('p','',A?'게임에서 아이디를 먼저 정한 다음, 이 화면을 새로고침해 주세요.':'게임에 운영자 계정으로 로그인한 다음, 이 화면을 새로고침해 주세요.'),link('게임 열기','./'));
  const B=await BBACC.boot();if(!B)return show(el('p','','연결하지 못했어요. 인터넷 연결을 확인하고 새로고침해 주세요.'));
  const db=B.db,get=async p=>(await db.ref(p).once('value')).val(),put=v=>db.ref().update(v),pretty=c=>c.slice(0,4)+'-'+c.slice(4);
  /* 처음 한 번: 운영자 회원 번호를 채운 규칙을 콘솔에 붙여 넣게 한다 */
  async function setup(){const cfg=window.FIREBASE_CONFIG,ns=new URL(cfg.databaseURL).hostname.split('.')[0],r=await fetch('database.rules.json?t='+Date.now());if(!r.ok)throw Error('rules');const t=el('textarea');t.readOnly=true;t.value=(await r.text()).replaceAll('운영자회원번호',A.uid);t.setAttribute('aria-label','붙여 넣을 규칙');
    const li=(...x)=>{const l=el('li');l.append(...x);return l},row=el('div');row.append(btn('규칙 복사하기',()=>copy(t.value,'규칙을 복사했어요. 이제 콘솔에 붙여 넣어 주세요.',t),'go'));const again=el('div');again.append(btn('다 했어요',()=>start().catch(bad)));const a=el('div');a.append(link('파이어베이스 규칙 화면 열기',`https://console.firebase.google.com/project/${cfg.projectId}/database/${ns}/rules`));const ol=el('ol');
    ol.append(li(`아래 버튼으로 규칙을 복사해요. ‘${A.id}’ 계정이 운영자로 적혀 있어요.`,row,t),li('규칙 화면을 열고, 적혀 있는 내용을 전부 지운 다음 붙여 넣어요.',a),li('콘솔의 ‘게시’ 버튼을 누르고, 여기로 돌아와서 아래 버튼을 눌러요.',again));
    show(el('p','','운영자라면 처음 한 번만 아래 순서대로 해 주세요. 이미 가입한 사람과 저장된 내용은 그대로예요.'),ol,el('p','sub','이 순서를 마치면 예전에 함께 쓰던 초대코드로는 더 가입할 수 없어요. 운영자가 아니면 이 화면에서 할 수 있는 것이 없어요.'))}
  const AB='ABCDEFGHJKMNPQRSTUVWXYZ23456789',mk=()=>{let o='';while(o.length<8)for(const v of crypto.getRandomValues(new Uint8Array(16)))if(v<248&&o.length<8)o+=AB[v%31];return o};
  async function start(){let C;try{C=await get('codes')||{}}catch(e){if(!denied(e))throw e;if($('st').dataset.setup)say('아직 규칙이 바뀌지 않았어요. 콘솔에서 ‘게시’까지 눌렀는지 확인해 주세요.');$('st').dataset.setup=1;return setup()}
    const M=await get('memo')||{},who=Object.fromEntries(await Promise.all(Object.entries(C).filter(q=>q[1]!==1).map(async([c,o])=>[c,await get(`member/${o}/id`)]))),keys=Object.keys(C).sort((a,b)=>(C[a]!==1)-(C[b]!==1)||a.localeCompare(b)),left=keys.filter(c=>C[c]===1).length;
    const n=el('input');n.type='number';n.min=1;n.max=20;n.value=1;n.setAttribute('aria-label','만들 개수');const make=el('div','make');const go=btn('초대코드 만들기',async()=>{const k=Math.min(20,Math.max(1,Math.floor(+n.value)||1));go.disabled=true;try{const v={};for(let i=0;i<k;i++)v['codes/'+mk()]=1;await put(v);await start();say(`초대코드를 ${k}개 만들었어요.`)}catch(e){go.disabled=false;bad(e)}},'go');make.append(n,el('span','','개'),go);
    const list=el('div');list.id='list';for(const c of keys){const free=C[c]===1,x=el('div','code'+(free?'':' used')),m=el('input'),row=el('div','row');m.type='text';m.maxLength=30;m.value=M[c]||'';m.placeholder='누구에게 줬는지 적기';m.setAttribute('aria-label',`${pretty(c)} 메모`);m.onchange=()=>db.ref('memo/'+c).set(m.value.trim()||null).then(()=>say('메모를 저장했어요.')).catch(bad);
      if(free)row.append(btn('복사',()=>copy(pretty(c),`${pretty(c)} 코드를 복사했어요.`)));else row.append(el('span','sub',who[c]?`‘${who[c]}’ 가입`:'가입했다가 계정을 지움'));
      if(free||!who[c]){let sure=0;const del=btn('지우기',async()=>{if(!sure){sure=1;del.textContent='정말 지우기';setTimeout(()=>{sure=0;del.textContent='지우기'},4000);return}try{await put({['codes/'+c]:null,['memo/'+c]:null});await start();say(`${pretty(c)} 코드를 지웠어요.`)}catch(e){bad(e)}});row.append(del)}
      x.append(el('b','',pretty(c)),m,row);list.append(x)}
    show(el('p','','코드 하나로 한 명만 가입할 수 있어요. 친구마다 다른 코드를 하나씩 주세요.'),make,el('p','sub',keys.length?`아직 안 쓴 코드 ${left}개, 쓴 코드 ${keys.length-left}개`:'아직 만든 코드가 없어요.'),list);say('')}
  const bad=e=>{console.warn(e);say('잘 안 됐어요. 인터넷 연결을 확인하고 다시 해 주세요.')};
  start().catch(bad);
})();
