/* 서버(방): 코드마다 하나씩 계속 남는다. 한 명만 있어도 들어갈 수 있고, 탔던 사람의 마지막 모습과 열차 위치를 공유 저장소에 남긴다.
   초대받은 친구는 저장소에 쓰지 못할 수 있어서, 쓸 수 있는 쪽이 친구 몫까지 함께 남긴다. */
let srvDb=null,srvFail=0,offP=null,offs=[];const srvSeen={}; // offs: 만난 적 있는 친구들, 최근 접속순. offP는 그중 첫 번째
const srvReady=(async()=>{try{srvDb=await window.claude?.use?.('db')||null}catch{}})();
const offRead=d=>{if(!d||typeof d!=='object')return null;const pid=str(d.pid,16),name=str(d.name,12);return pid&&name&&pid!==G.pid&&!ME.ch.includes(pid)&&!ME.del[pid]?{pid,name,info:str(d.info,24),look:normLook(d.look),art:okArt(d.art),photo:okArt(d.photo),at:num(d.at,0,9e15)}:null};
const offAdd=o=>{offs=[o,...offs.filter(q=>q.pid!==o.pid&&q.name!==o.name)].sort((a,b)=>b.at-a.at).slice(0,roomMax()-1);offP=offs[0]};
const agoOf=t=>{const m=Math.max(0,(Date.now()-t)/6e4);return m<2?'방금 전':m<60?`${m|0}분 전`:m<1440?`${m/60|0}시간 전`:`${m/1440|0}일 전`};
/* 카드와 열차에 나올, 접속하지 않은 친구. 방에서는 다른 친구가 있어도 빈자리만큼 남아 있고, 공개 서버에서는 카드가 혼자일 때만 나온다 */
function offL(){if(!crew.length)return offs;if(isPub())return[];return offs.filter(o=>!crew.some(c=>{const f=fOf(c);return f&&(f.pid===o.pid||f.name===o.name)})).slice(0,Math.max(0,roomMax()-1-crew.length))}
let srvOk=''; // 저장소에서 읽어 온 방 코드. 읽기 전에는 쓰지 않아서, 남아 있던 열차 위치를 옛것으로 덮지 않는다
async function srvLoad(){const c=code;srvFail=0;await Promise.race([srvReady,wait(4000)]);if(!srvDb||!c||code!==c)return;try{const [w,q]=await Promise.race([Promise.all([srvDb.doc('rooms/'+c).get(),srvDb.collection(`rooms/${c}/p`).get()]),wait(6000).then(()=>[])]);if(!q||code!==c||q.metadata?.fromCache||w.metadata?.fromCache)return;
  const d=w.exists?w.data():null;if(d&&c!==PUB&&Number.isInteger(d.v)&&d.v>G.trn.v&&d.v<1e7){G.trn={v:d.v,dep:Math.min(Date.now(),num(d.dep,0,9e15))};save()}
  if(d)roomNamed(c,d.n,d.nt);
  const gone=recRead((q.docs||[]).map(s=>s.data()).find(d=>d?.k==='g'));chatDocs((q.docs||[]).map(s=>s.data()));for(const s of q.docs||[]){dzHome(s.data());const n=palRead(s.data());if(n){palAdd(n);srvSeen[`rooms/${c}/p/${n.pid}`]={k:JSON.stringify(palSnap(n)),at:Date.now()};continue}const o=offRead(s.data());if(o&&o.name!==G.name&&!recOld(o,gone)&&!offs.some(q=>(q.pid===o.pid||q.name===o.name)&&q.at>=o.at))offAdd(o)}
  for(const o of [...offs].reverse())roomMet(o.pid,o.name);srvOk=c;last.you='';renderUI();return{fresh:!d&&!offs.length}}catch{}}
// 첫 화면에서 이름을 고치면 저장소에도 바로 남기고, 목록을 열 때는 친구가 고친 이름을 받아 온다
async function srvName(c){if(on)return srvSave();if(!srvDb)return;try{const s=await srvDb.doc('rooms/'+c).get(),d=s.exists?s.data():null,r=roomOf(c);if(d&&r&&!s.metadata?.fromCache&&!((d.nt||0)>=r.nt))await srvDb.doc('rooms/'+c).set({...d,n:r.n,nt:r.nt})}catch{}}
async function srvNames(){await srvReady;if(!srvDb||on)return;const L=await Promise.all(ME.rooms.slice(0,20).map(async r=>{try{const s=await srvDb.doc('rooms/'+r.c).get();if(!s.exists)return 0;const d=s.data();if((r.nt||0)>(d.nt||0)){srvName(r.c);return 0}return roomNamed(r.c,d.n,d.nt)}catch{return 0}}));if(L.some(Boolean)&&!on)roomsUI()}
const srvForget=(c,p)=>{try{srvDb?.doc(`rooms/${c}/p/${p}`).delete().catch(()=>{})}catch{}};
/* 지운 기록이 저장하던 도중에 되살아나지 않게 막아 둔다 (rec.js) */
const srvDead=new Set();
async function srvSave(){if(!on||!code||!srvDb||srvFail>2)return;if(srvOk!==code)return srvLoad();const c=code,snap=(pid,name,info,look,art,photo)=>({k:'p',pid,name,info,look,art:art.length<4000?art:'',photo:photo.length<4000?photo:''}),L=[['rooms/'+c,{v:G.trn.v,dep:G.trn.dep,n:roomName(c),nt:roomOf(c)?.nt||0}],[`rooms/${c}/p/${G.pid}`,snap(G.pid,G.name,G.info,normLook(G.look),G.art,G.photo)]];
  eachF(()=>L.push([`rooms/${c}/p/${F.pid.replace(/[^a-z0-9]/gi,'')}`,snap(F.pid,F.name,F.info,F.look,frArt,frPhoto)]));
  for(const o of pals)L.push([`rooms/${c}/p/${o.pid}`,palSnap(o)]);
  if(c===PUB){const own=L[1];L.length=0;if(G.pubKeep&&!G.guest)L.push(own)} // 공개 서버에는 남기기로 한 내 캐릭터만 적는다
  for(const [id,d] of L){if(srvDead.has(id)||d.npc&&(code!==c||!pals.some(o=>o.pid===d.pid)))continue;const k=JSON.stringify(d),s=srvSeen[id];if(s&&s.k===k&&Date.now()-s.at<(id==='rooms/'+c||d.npc?9e15:240e3))continue;try{await srvDb.doc(id).set({...d,at:Date.now()});srvSeen[id]={k,at:Date.now()};srvFail=0}catch{srvFail++}}}
setInterval(srvSave,15000);setTimeout(srvSave,3000);
const offMark=()=>{if(F?.pid&&(!isPub()||F.p.kp)&&!ME.ch.includes(F.pid))offAdd({pid:F.pid,name:F.name,info:F.info,look:F.look,art:frArt,photo:frPhoto,at:Date.now()})};
/* 방금 나간 친구는 서 있던 자리에서 그대로 캐릭터로 남는다. F가 그 친구일 때 부른다 */
function offStay(){if(isPub()||!offs.some(o=>o.pid===F.pid))return;const r=CARS[F.room]?F.room:'st',at=r===F.room,st=F.p.st||F.p.lie||F.p.rd||F.p.nl||F.p.pt||F.p.fz,A=AIS[r]||322;
  GH.set(F.pid,{room:r,x:at?clamp(num(F.x,0,roomW(r),88),20,roomW(r)-20):88,y:at&&!st?clamp(num(F.y,0,roomH(r),A),128,roomH(r)-11):at?A:142,f:F.f<0?-1:1,path:[],st:'',until:Date.now()+2500,goal:'',label:'둘러보는 중',dt:R(3000),hold:null,own:true,ver:1})}
