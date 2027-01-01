/* ===== 친구 캐릭터 만들기 =====
   실제 친구가 없어도 방마다 PALMAX명까지 만들고 지운다. 움직임은 접속하지 않은 친구 캐릭터(ghosts)와 같은 코드를 쓴다.
   여럿이 타면 캐릭터마다 한 사람(own)만 움직임을 정하고, 나머지는 받아서 따라 그린다. 업기나 딱밤처럼 건드린 사람이 palTake로 맡는다.
   이름과 모습은 드물게 바뀌므로 그림을 보내는 방에, 움직임(ns)은 선물 그림을 보내는 방에 싣는다. 걸을 때는 자리 대신 갈 곳만 보내서 통신량을 아낀다 */
const PALMAX=5,PALCOL='#9fe0d0',PALID=/^npc0x[a-z0-9]{4,9}$/;
let pals=[],palDead=[],palSel='',palAsk={id:'',at:0},palT=0,palAt=0,palDefKey='',palStKey='',palLite='',palRm=null,palJoin=0;
const palSnap=o=>({k:'p',npc:1,pid:o.pid,name:o.name,info:o.info,look:o.look,art:'',photo:'',made:o.made,...(o.lv?{lv:o.lv}:{})});
const palRead=d=>{const pid=str(d?.pid,16),name=str(d?.name,12);return PALID.test(pid)&&name?{npc:1,pid,name,info:str(d.info,24),look:normLook(d.look),art:'',photo:'',made:num(d.made,0,9e15),lv:num(d.lv,0,9e15),at:0}:null};
const palState=pid=>ghosts().find(q=>q.o.pid===pid);
function palAdd(o){if(!o||palDead.includes(o.pid)||pals.length>=PALMAX+3||pals.some(q=>q.pid===o.pid))return false;pals=[...pals,o].sort((a,b)=>a.made-b.made||(a.pid<b.pid?-1:1));last.you='';return true}
function palDrop(pid){if(!PALID.test(pid)||palDead.includes(pid))return null;palDead=[...palDead,pid].slice(-20);const o=pals.find(q=>q.pid===pid),q=GH.get(pid);pals=pals.filter(z=>z!==o);if(q){if(q.room===G.room&&o)puff(q.x,q.y-22,'#cfe9ff',22);if(P.carry?.g===q)P.carry=null;GH.delete(pid)}if(palSel===pid)palSel='';if(o)srvForget(code,pid);last.you='';return o}
function palClear(){pals=[];palDead=[];palSel='';palDefKey=palStKey=palLite='';palRm=null;palJoin=Date.now()}

/* ===== 누가 움직이나 ===== */
/* 함께 맞출 캐릭터: 만든 친구, 그리고 (공개 서버가 아니면) 접속하지 않은 친구 */
const palSame=q=>!!q.o.npc||!isPub();
function palTake(q){if(!q?.o||q.own)return;const n=Date.now();q.own=true;q.ver=(q.ver||0)+1;q.raw='';q.follow=0;q.then=q.next=null;q.goal='';q.fast=0;q.until=n+(['sit','bath','lie'].includes(q.st)?9000:900);if(q.st==='carried'){q.st='';q.y=clamp(q.y,128,roomH(q.room)-11)}if(q.st==='pit'){q.pitT=n+8000;q.fly||={at:0,x0:q.x,y0:q.y}}if(q.st==='snow')q.snT=n+5000}
const palXY=q=>[Math.round(q.x),Math.round(q.y)];
/* 보낼 모습. 걷는 동안에는 처음 보낸 것을 그대로 두어서 다시 보내지 않는다 */
function palEnc(q){const st=q.st||'',end=q.path.at(-1),ex=st==='lie'?q.bed:st==='pit'?Math.round(q.fill*10)/10:st==='snow'?Math.round((q.sn||0)*10)/10:st==='nol'?q.side:st==='fall'?[q.fallAt%1e6,q.roll?1:0]:0,
    rest=[st,q.label,q.say&&q.say.to>Date.now()?[q.say.t,q.say.to%1e6]:0,q.hold?[q.hold.k,q.hold.n]:0,ex,q.back||0,q.yank?[Math.round(q.yank.x1),Math.round(q.yank.y1),q.yank.at%1e6]:0],still=!end&&!q.yank&&st!=='carried',
    key=JSON.stringify([q.ver,q.room,rest,end?end.map(Math.round):0,crew.length,q.o.dzl?.[0]]);
  if(q.encK===key&&!still)return q.enc;q.encK=key;return q.enc=[q.o.pid,q.ver,q.room,...(st==='carried'?[0,0]:palXY(q)),q.f<0?-1:1,q.path.slice(0,6).flat().map(Math.round),q.room===G.room?0:1,...rest,...(q.o.dzl?[q.o.dzl]:[])]}
const palBytes=v=>new TextEncoder().encode(JSON.stringify(v)).length;
/* 이름과 모습: 내 그림과 사진 가운데 자리가 남는 쪽에 함께 싣는다 */
let palUse=[null,0],toUse=[null,0]; // 곁방마다 캐릭터 목록과 살아난 그림(toon.js)이 차지한 크기
function palDefs(){const v=pals.length||palDead.length?{l:pals.map(o=>[o.pid,o.name,o.info,o.look,o.made,...(o.lv?[o.lv]:[])]),d:palDead.slice(-12)}:null,z=palBytes(v),tz=q=>q&&q===toUse[0]?toUse[1]:0,r=!v?null:z+tz(artR)+(G.art?.length<3900?G.art.length:0)<3900?artR:z+tz(photoR)+(G.photo?.length<3900?G.photo.length:0)<3900?photoR:null,key=JSON.stringify(v)+(r===artR?'a':r===photoR?'p':'')+!!artR+!!photoR;if(key===palDefKey)return;palDefKey=key;palUse=[r,z];
  for(const q of [artR,photoR])if(q)q.presence({n:q===r?v:null}).catch(()=>{palDefKey=''})}
const pushArt1=pushArt;pushArt=function(){palDefs();pushArt1()};
function palPush(){const L=crew.length?ghosts().filter(q=>palSame(q)&&q.own&&q.o.pid!=='gdme').map(palEnc):[],k=JSON.stringify(L);if(k===palStKey&&palRm)return;
  // 따라다닐 때처럼 자리만 조금씩 바뀌면 더 뜸하게 보낸다
  const lite=JSON.stringify(L.map(e=>[e[0],e[1],e[2],...e.slice(6)])),n=Date.now();if(lite===palLite&&n-palAt<240)return;
  const pic=G.picOut.length>0,r=picR&&!pic?picR:room;if(!r||!L.length&&!palRm){palStKey=k;return}
  palAt=n;palStKey=k;palLite=lite;const old=palRm;palRm=L.length?r:null;if(old&&old!==palRm)old.presence({ns:null}).catch(()=>{});if(L.length)r.presence({ns:L}).catch(()=>{palStKey=palLite=''})}

/* ===== 받아서 따라 하기 ===== */
function palApply(q,e){const raw=JSON.stringify(e);if(raw===q.raw)return;const first=!q.raw,n=Date.now(),rm=CARS[e[2]]||e[2]==='st'||e[2]==='sub'?e[2]:'cabin',W=roomW(rm),H=roomH(rm),x=num(e[3],0,W,60),y=num(e[4],60,H,150),pts=(Array.isArray(e[6])?e[6]:[]).slice(0,12),st=['sit','lie','bath','dance','fish','carried','pit','snow','nol','fall','swim'].includes(e[8])?e[8]:'',ex=e[12],was=q.st,here_=rm===G.room;q.raw=raw;
  q.f=e[5]<0?-1:1;q.ff=q.f;q.far=e[7]?1:0;q.label=str(e[9],40);q.back=num(e[13],0,H);q.then=q.next=null;q.goal='';q.follow=0;q.fast=0;
  /* 접속하지 않은 친구에게 누가 옷을 입혀 주었으면 여기서도 갈아입는다 */
  const dz=!q.o.npc&&Array.isArray(e[15])?e[15]:null,dn=dz?num(dz[0],0,9e15):0;if(dn>(q.o.dzl?.[0]||0)&&dzOk(dz[1])){const o=q.o;if(o.art&&dz[1][0]!==dzPick(o.look)[0])o.art=dressed(o.art);o.look=dzOn(o.look,dz[1]);o.dzl=[dn,dz[1]];last.you=''}
  if(first||q.room!==rm){q.room=rm;q.x=x;q.y=y}q.st=st;q.path=[];
  const sy=Array.isArray(e[10])?e[10]:null;if(sy&&sy[1]!==q.sayK){q.sayK=sy[1];gSay(q,str(sy[0],40))}
  const h=Array.isArray(e[11])&&ITEMS[e[11][0]]?e[11]:null,hn=h?num(h[1],0,3)|0:0;q.hold=h?q.hold?.k===h[0]&&q.hold.n===hn?q.hold:{k:h[0],n:hn,at:hn?n:0}:null;
  if(st==='lie')q.bed=num(ex,1,2,1);
  if(st==='nol'){q.side=ex<0?-1:1}
  if(st==='fall'){const k=num(ex?.[0],0,1e6);if(k!==q.fallK){q.fallK=k;q.fallAt=n;q.roll=ex?.[1]?1:0;if(here_)bonk({x,y})}}
  if(st==='pit'){const v=num(ex,-3,PITG);if(was!=='pit'){q.fly={at:first?0:n,x0:q.x,y0:q.y-16};q.hit=0}else if(v<q.fill)q.hit=n;q.fill=v}
  if(st==='snow'){const v=num(ex,0,SNFULL);if(v<(q.sn||0))q.hit=n;else if(v>(q.sn||0)&&here_&&!first)snowPuff({x,y},4);q.sn=v}else q.sn=0;
  const y_=Array.isArray(e[14])?e[14]:null;if(y_&&y_[2]!==q.yankK){q.yankK=y_[2];if(!first)q.yank=hookY({at:n+100,x0:q.x,y0:q.y,x1:num(y_[0],0,W),y1:num(y_[1],60,H)},st==='bath')}
  if(st==='carried'||q.yank)return;
  if(pts.length>1){if(Math.hypot(x-q.x,y-q.y)>60){q.x=x;q.y=y}for(let i=0;i+1<pts.length;i+=2)q.path.push([num(pts[i],0,W),num(pts[i+1],60,H)])}
  else if(['','dance','fish'].includes(st)&&!['sit','lie','bath','pit','carried','swim'].includes(was)&&Math.hypot(x-q.x,y-q.y)<90){if(Math.hypot(x-q.x,y-q.y)>1){q.path=[[x,y]];q.fast=1}}else{q.x=x;q.y=y}}
function palStep(q,dt,now,L){if(q.yank){festGhost(q,now,L);return}
  if(q.st==='carried'){const c=byPid(q.ctl);if(c)withF(c,()=>{q.room=F.room;if(Fpos){q.x=Fpos.x;q.y=Fpos.y;q.f=F.f}});q.walk=false;return}
  q.walk=walkOn(q,q.fast?.15:q.far?.075:.05,dt);if(!q.walk&&q.ff)q.f=q.ff}
/* 지금 타고 있는 사람들이 알려 온 것을 모은다 */
function palSync(){const n=Date.now();if(!on||!room){return}if(n-palT<150)return;palT=n;const best=new Map(),
    pr=(r,f)=>r?.peers().find(q=>q.peer===f.peer)?.presence;
  for(const c of crew){const f=fOf(c);if(!f)continue;for(const v of [pr(artR,f)?.n,pr(photoR,f)?.n]){if(!v||typeof v!=='object')continue;
      for(const p of Array.isArray(v.d)?v.d.slice(0,20):[]){const o=palDrop(str(p,16));if(o){log(`${josa(o.name,'이','가')} 여행을 마치고 돌아갔다.`);renderUI()}}
      for(const a of Array.isArray(v.l)?v.l.slice(0,PALMAX+3):[])if(Array.isArray(a)){const z=pals.find(o=>o.pid===a[0]);if(z){const v=num(a[5],0,9e15);if(v>(z.lv||0)){z.lv=v;z.look=normLook(a[3]);last.you='';log(`${josa(z.name,'이','가')} 옷을 갈아입었다.`);renderUI()}continue}const o=palRead({pid:a[0],name:a[1],info:a[2],look:a[3],made:a[4],lv:a[5]});if(palAdd(o)){log(`${josa(o.name,'이','가')} 함께 타기로 했다.`);renderUI()}}}
    for(const l of [pr(picR,f)?.ns,f.p.ns])for(const e of Array.isArray(l)?l.slice(0,PALMAX+8):[]){if(!Array.isArray(e))continue;const v=num(e[1],0,1e9),b=best.get(e[0]);if(!b||v>b.v||v===b.v&&f.pid<b.pid)best.set(e[0],{v,pid:f.pid,e})}}
  const turn=[G.pid,...crew.map(c=>fOf(c).pid)].sort().indexOf(G.pid);
  for(const q of ghosts()){if(!palSame(q))continue;const b=best.get(q.o.pid);
    if(!crew.length){if(!q.own)palTake(q);if(n-palJoin>4000)q.ver=Math.max(q.ver||0,1);continue}
    if(b&&(!q.own||b.v>q.ver||b.v===q.ver&&b.pid<G.pid)){if(q.own){q.own=false;q.raw=q.encK='';if(P.carry?.g===q)P.carry=null}q.ver=b.v;q.ctl=b.pid;q.lost=0;palApply(q,b.e)}
    else if(!b&&!q.own){q.lost||=n;if(n-q.lost>1500+turn*500){q.lost=0;palTake(q)}}}
  palDefs();palPush()}

/* ===== 만들기 창 ===== */
const PALNAMES=['모카','보리','두부','호두','라떼','밤톨','코코','자두','구름','솜이','단추','앵두'],PALINFO=['창가 자리가 좋아','간식은 못 참지','오늘도 느긋하게','별 보는 걸 좋아해','어디든 함께 갈래','졸려…'];
const palRnd=()=>({...lkRnd(),h:R(HAIRS.length),e:R(EYES.length),s:R(SKINS.length),o:pick(OUTFITS.map((q,i)=>q.gone?1:i)),t:Math.random()<.5?0:pick(HATS.map((h,i)=>h.gone?0:i)),n:Math.random()<.6?0:R(SCARVES.length),r:Math.random()<.7?0:R(TAILS.length),x:0,y:0});
let palLook=palRnd();
function palMake(name,info){if(!code||G.tut||pals.length>=PALMAX)return null;const o=palRead({pid:'npc0x'+Math.random().toString(36).slice(2,9).padEnd(4,'0'),name,info,look:palLook,made:Date.now()});if(!o||!palAdd(o))return null;
  const q=palState(o.pid),x=clamp(P.x+P.face*30,14,roomW(G.room)-14);Object.assign(q,{own:true,ver:1,room:G.room,x:solid(x,P.y)?P.x:x,y:P.sit||P.lie||P.nol||P.pit?AIS[G.room]||322:P.y,f:-P.face,until:Date.now()+3500,label:'인사하는 중'});gSay(q,pick(['안녕! 반가워','같이 가도 돼?','잘 부탁해!']),3200);
  puff(q.x,q.y-22,'#ffe58a',20);[0,4,7,12].forEach((k,i)=>bell(hz(k+7),i*.07,.08,.4));palSel=o.pid;last.you='';log(`${josa(o.name,'이','가')} 함께 타기로 했다.`);srvSave();renderUI();return o}
{const d=el('dialog');d.id='palDlg';d.setAttribute('aria-label','친구 만들기');const f=el('form'),cv=el('canvas'),nm=el('input'),inf=el('input'),rows=el('div','palrows'),msg=el('p','mvm');cv.width=60;cv.height=60;msg.setAttribute('role','status');f.noValidate=true;
  for(const [i,l,m] of [[nm,'이름',12],[inf,'한마디',24]]){i.type='text';i.maxLength=m;i.autocomplete='off';i.setAttribute('aria-label',l)}nm.placeholder='이름';inf.placeholder='한마디 (비워도 돼요)';
  const K=[...LKS(),['o','옷',OUTFITS],['t','모자',HATS],['n','목도리',SCARVES],['r','꼬리',TAILS]],
    step_=(k,L,s)=>{const i=lkGet(palLook,k);let j=(i+s+L.length)%L.length;for(let n=0;L[j].gone&&n<L.length;n++)j=(j+s+L.length)%L.length;lkSet(palLook,k,j);draw_()};
  const draw_=()=>{const g=cv.getContext('2d');g.clearRect(0,0,60,60);drawChar(g,sprite(palLook),30,56,1,200);rows.querySelectorAll('b').forEach((b,i)=>{const [k,,L]=K[i],q=L[lkGet(palLook,k)],v=q.n??q[0];b.textContent=v})};
  for(const [k,t,L] of K){const r=el('div','palrow'),a=btn('‹',()=>step_(k,L,-1)),b=btn('›',()=>step_(k,L,1));a.setAttribute('aria-label',`${t} 이전`);b.setAttribute('aria-label',`${t} 다음`);r.append(el('span','',t),a,el('b'),b);rows.append(r)}
  const go_=btn('만들기',()=>{},'go'),L=el('div','palleft');go_.type='submit';L.append(cv,btn('랜덤으로 바꾸기',()=>{palLook=palRnd();draw_()}));const top=el('div','paltop'),R_=el('div','palright'),end=el('div','row');R_.append(nm,inf,rows);top.append(L,R_);end.append(go_,btn('취소',()=>d.close()));
  f.append(el('h2','','친구 만들기'),top,msg,end);d.append(f);document.body.append(d);
  f.onsubmit=e=>{e.preventDefault();const n=str(nm.value,12).trim();if(!n){msg.textContent='이름을 적어 주세요.';return nm.focus()}if(palMake(n,str(inf.value,24).trim()))d.close();else msg.textContent=pals.length>=PALMAX?`한 방에 ${PALMAX}명까지 만들 수 있어요.`:'지금은 만들 수 없어요.'};
  window.palOpen=()=>{const used=pals.map(o=>o.name);palLook=palRnd();nm.value=pick(PALNAMES.filter(n=>!used.includes(n)));inf.value=pick(PALINFO);msg.textContent='';draw_();keys.clear();d.showModal();nm.select()}}

/* ===== 오른쪽 프로필에 붙는 것 ===== */
const palBar=()=>{if(!code||G.tut||isPub())return[];const b=btn(`+ 친구 만들기 (${pals.length}/${PALMAX})`,()=>palOpen(),'palnew');b.disabled=pals.length>=PALMAX;return[b]};
const palAsking=pid=>palAsk.id===pid&&Date.now()-palAsk.at<5000;
function palCard(o){const q=palState(o.pid),p=el('div','prof'),f=el('div','photo'),c=el('canvas'),im=el('img'),x=el('div','fields');im.alt='';f.append(c,im);face(f,c,im,o.look,'','');x.append(el('b','',o.name),el('q','',o.info||'한마디가 없다'));p.append(f,x);const u=el('ul','effects');u.append(el('li','',q?`${rname(q.room)}에서 ${q.label}`:'쉬는 중'),el('li','','만든 친구 캐릭터'));
  const r=el('div','row');if(palAsking(o.pid)){r.append(btn('정말 지우기',()=>{const z=palDrop(o.pid);if(z){log(`${josa(z.name,'이','가')} 여행을 마치고 돌아갔다.`);toast(`${josa(z.name,'을','를')} 지웠어요`)}renderUI()},'danger'),btn('그만두기',()=>{palAsk.id='';renderUI()}))}else r.append(btn('지우기',()=>{palAsk={id:o.pid,at:Date.now()};renderUI()}),dzBtn('npc',o.pid));return[p,u,r]}
