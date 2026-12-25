/* ===== 눈꽃 컬링 함께하기 =====
   두 명부터 여섯 명까지 대기실에 모여 모두 준비 완료를 누르면 시작하고, 한 사람씩 번갈아 던진다.
   cu = {id 판 번호(0이면 대기실), j 들어온 때, r 준비, o 던지는 순서, cx, cy 과녁, n 한 사람이 던지는 돌 수, t 지금 차례, sh 내 마지막 던지기, re 내가 정한 결과}
   던진 사람이 [차례, 각도, 힘]을 알리면 모두가 같은 돌을 굴리고, 다 멈춘 뒤 던진 사람이 [차례, 돌 자리]를 알려 맞춘다.
   마지막 결과는 판이 끝난 뒤에도 fin으로 남겨 둔다. 결과의 차례가 내 차례보다 앞서 있으면 그 결과로 바로 따라간다. 그래서 잠깐 끊겼다 돌아와도 이어서 한다 */
let cu=null,cuDone=0;
const CUMAX=6,CUT=20e3,CUC=['#e8505f','#ffd36b','#4a8fd0','#5fae6c','#b078d8','#f08a3c'],cuN=n=>n<3?4:n<4?3:2;
const cuOf=p=>{const q=p?.cu;return Array.isArray(q)&&num(q[1],1,9e15)?{id:num(q[0],0,9e15,0),j:num(q[1],1,9e15),r:q[2]?1:0,st:Array.isArray(q[3])?q[3]:null,sh:Array.isArray(q[4])?q[4]:null,re:Array.isArray(q[5])?q[5]:null,fin:Array.isArray(q[6])?q[6]:null}:null};
/* 같은 마을에서 컬링 함께하기를 켜 둔 친구들 */
const cuFr=()=>{const L=[];eachF(()=>{if(F.room!=='st'||line().k!==0)return;const q=cuOf(F.p);if(q)L.push({...q,pid:F.pid,name:F.name,look:F.look,art:frArt})});return L};
const cuMine=()=>({pid:G.pid,name:G.name,look:G.look,art:G.art,j:cu.j,r:cu.r,id:cu.id,me:1});
const cuLob=()=>[cuMine(),...cuFr().filter(q=>!q.id)].sort((a,b)=>a.j-b.j||(a.pid<b.pid?-1:1)).slice(0,CUMAX);
const cuWho=pid=>pid===G.pid?cuMine():cu.P.find(q=>q.pid===pid);
const cuTurn=()=>cu.o[cu.t%cu.o.length],cuAll=()=>cu.o.length*cu.n;
const cuPts=i=>av.S.reduce((n,s)=>{if(s.o!==i)return n;const d=Math.hypot(s.x-cu.cx,s.y-cu.cy);return n+(d<CRR[2]+2?3:d<CRR[1]+2?2:d<CRR[0]+2?1:0)},0);
const cuPack=()=>av.S.map(s=>[Math.round(s.x*10),Math.round(s.y*10),s.o]),cuUnpack=a=>(Array.isArray(a)?a:[]).slice(0,12).filter(Array.isArray).map(q=>({x:num(q[0],0,2500,0)/10,y:num(q[1],0,1400,0)/10,vx:0,vy:0,o:num(q[2],0,5,0)|0}));
PUBS.push(()=>({cu:cu&&panel?.t==='arc'?[cu.id,cu.j,cu.r,cu.id?[cu.o,cu.cx,cu.cy,cu.n]:0,cu.sh||0,cu.re||0,cu.fin||0]:0}));

function cuJoin(){if(!av||av.q.t!=='curl')return;cu={id:0,j:Date.now(),r:0,P:[],sig:'',res:null};Object.assign(av,{st:'lob',S:[],s:0,at:0,ph:'wait',fx:[]});pushPresence(1);avUI();$('pB').scrollTop=0;cuStep()}
function cuLeave(){if(!cu)return;cu=null;pushPresence(1);if(av&&panel?.t==='arc'){Object.assign(av,{st:'ready',s:0,at:0,S:[]});avUI()}}
function cuReady(){if(!cu||cu.id)return;cu.r=cu.r?0:1;bell(hz(cu.r?12:5),0,.07,.3);pushPresence(1);cuStep()}
function cuBegin(id,o,cx,cy,n){Object.assign(cu,{fin:null,id,o,cx,cy,n,t:0,r:0,sh:null,re:null,seen:-1,at:Date.now(),acc:0,out:0,res:null,sig:''});cu.names=o.map(p=>cuWho(p)?.name||'친구');cu.looks=o.map(p=>{const q=cuWho(p);return q&&{look:q.look,art:q.art}});Object.assign(av,{st:'play',S:[],s:0,cx,cy,at:0});cuNext(0);avUI();$('pB').scrollTop=0;av.cv.focus({preventScroll:true});[0,4,7].forEach((q,i)=>bell(hz(q+7),i*.1,.08,.4));pushPresence(1)}
function cuNext(t){cu.t=t;cu.at=Date.now();cu.away=0;if(t>=cuAll())return cuEnd();const me=cuTurn()===G.pid;av.ph=me?'aim':'wait';av.p0=av.at;if(me&&t){bell(hz(12),0,.08,.3);bell(hz(16),.1,.08,.3)}cu.sig=''}
function cuThrow(an,v){av.S.push({x:24,y:70,vx:Math.cos(an)*v,vy:Math.sin(an)*v,o:cu.t%cu.o.length});av.ph='go';cu.seen=cu.t;cu.acc=0;bell(hz(-4),0,.08,.6)}
function cuKey(){if(!cu?.id||cuTurn()!==G.pid)return;const Q=AGP.curl;if(av.ph==='aim'){av.an=Q.ang();av.ph='pow';av.p0=av.at;bell(hz(7),0,.06,.2)}else if(av.ph==='pow'){const an=Math.round(av.an*1e4)/1e4,v=Math.round((95+Q.pow()*95)*10)/10;cu.sh=[cu.t,an,v];cuThrow(an,v);pushPresence(1)}}
function cuResult(){const b=cu.o.map((_,i)=>cuPts(i));cu.re=[cu.t,cuPack()];pushPresence(1);cuTake(cu.re,b)}
/* 결과를 받아 다음 차례로 */
function cuTake(re,was){const me=cu.o.indexOf(G.pid),w=was||cu.o.map((_,i)=>cuPts(i));av.S=cuUnpack(re[1]);const i=re[0]%cu.o.length,n=cuPts(i);if(n>0&&av.S.at(-1)?.o===i&&(cu.last?.[i]||0)<n)avGoodAt(cu.cx,cu.cy,n-(cu.last?.[i]||0));cu.last=cu.o.map((_,i)=>cuPts(i));av.s=cuPts(me);cuNext(re[0]+1)}
const avGoodAt=(x,y,n)=>{av.fx.push({x,y,c:'#fff2b8',a:0,t:'+'+n});bell(hz(16),0,.08,.5)};
function cuEnd(){const me=cu.o.indexOf(G.pid),L=cu.o.map((p,i)=>({i,p,n:cu.names[i],s:cuPts(i)})).sort((a,b)=>b.s-a.s),top=L[0].s,half=cu.t>=cuAll(),win=half&&top>0&&L.find(q=>q.i===me).s===top,p=arcPay(0,cuPts(me)),won=half?p+1+(win?2:0):p;
  G.won+=won;if(half)nearUp(2);feel(5,10);ding();cuDone=cu.id;cu.fin=cu.re?[cu.id,cu.re]:null;const w=L.filter(q=>q.s===top).map(q=>q.n);cu.res={L,won,win,cut:!half,w,S:av.S};
  log(`친구들과 컬링을 했다. ${cuPts(me)}점.${win?' 1등!':''} 은화 ${won}닢을 받았다.`);Object.assign(cu,{id:0,r:0,sh:null,re:null,sig:'',last:null});av.st='lob';av.ph='wait';save();renderUI();pushPresence(1);avUI();$('pB').scrollTop=0}

let cuT=0;
function cuStep(){if(!cu)return;if(panel?.t!=='arc'||!av||av.q.t!=='curl'||G.room!=='st'){cu=null;pushPresence(1);return}const fr=cuFr(),now=Date.now();cu.P=fr;
  if(!cu.id){
    // 내가 들어 있는 판이 시작됐으면 따라 들어간다
    const g=fr.filter(q=>q.id>cuDone&&q.st&&Array.isArray(q.st[0])&&q.st[0].includes(G.pid)).sort((a,b)=>a.id-b.id)[0];
    if(g){const o=g.st[0].slice(0,CUMAX).map(p=>str(p,16));if(o.length>1)return cuBegin(g.id,o,num(g.st[1],40,230,182),num(g.st[2],20,120,70),num(g.st[3],1,4,2)|0)}
    cu.busy=fr.filter(q=>q.id).map(q=>q.name);const L=cuLob();
    if(!cu.busy.length&&L.length>1&&L.every(q=>q.r)&&L[0].me)cuBegin(Math.max(now,cuDone+1),L.map(q=>q.pid),Math.round(160+Math.random()*44),Math.round(54+Math.random()*32),cuN(L.length));
    return cuList()}
  const G_=fr.filter(q=>q.id===cu.id),n=cu.o.length,cur_=cuTurn();
  // 동시에 두 판이 열렸을 때는 번호가 앞선 판으로 모인다
  if(!cu.t&&!cu.sh){const g=fr.find(q=>q.id&&q.id<cu.id&&q.id>cuDone&&q.st?.[0]?.includes?.(G.pid));if(g){cu.id=0;return cuStep()}}
  if(!G_.length&&cu.t<cuAll()&&av.ph!=='go'){cu.alone||=now;if(now-cu.alone>6e3){toast('친구가 모두 나가서 여기까지 할게요');return cuEnd()}}else cu.alone=0;
  // 가장 앞선 결과
  const best=[...G_.map(q=>q.re),...fr.map(q=>q.fin&&q.fin[0]===cu.id&&q.fin[1])].filter(Array.isArray).filter(r=>num(r[0],0,99,-1)>=cu.t).sort((a,b)=>b[0]-a[0])[0];
  if(best&&(best[0]>cu.t||av.ph!=='go'&&cuTurn()!==G.pid||av.ph==='aim'||av.ph==='pow'))return cuTake([num(best[0],0,99)|0,best[1]]);
  if(av.ph==='wait'&&cu.seen!==cu.t){const q=G_.find(q=>q.pid===cur_),s=q?.sh;if(s&&s[0]===cu.t)cuThrow(num(s[1],-.5,.5,0),num(s[2],90,195,120))}
  if(cur_===G.pid&&(av.ph==='aim'||av.ph==='pow')&&now-cu.at>CUT){cuKey();if(av.ph==='pow')cuKey()}
  // 던질 사람이 나갔거나 오래 대답이 없으면, 남은 사람 가운데 순서가 가장 앞선 사람이 차례를 넘긴다
  if(cur_!==G.pid&&av.ph==='wait'){const gone=!G_.some(q=>q.pid===cur_);if(gone)cu.away||=now;else cu.away=0;const left=cu.o.filter(p=>p!==cur_&&(p===G.pid||G_.some(q=>q.pid===p))),k=left.indexOf(G.pid);if(gone?now-cu.away>2500+k*3e3:now-cu.at>CUT+14e3+k*6e3){return cuResult()}}
  cuList()}
STEPS.push(()=>{if(!cu)return;const n=performance.now();if(n-cuT<60)return;cuT=n;cuStep()});

/* ---------- 판 위 ---------- */
{const Q=AGP.curl,step=Q.step,key=Q.key,left=Q.left;
  Q.key=function(){return cu?cuKey():key.call(this)};Q.left=function(){return cu?'':left.call(this)};
  Q.step=function(dt){if(!cu)return step.call(this,dt);if(!cu.id||av.ph!=='go')return;cu.acc=Math.min(.2,cu.acc+dt);let mv=1;while(cu.acc>=1/60&&mv){cu.acc-=1/60;mv=this.phys(1/60);if(!av.S.some(s=>s.vx||s.vy))mv=0}if(!mv){av.ph='wait';if(cuTurn()===G.pid)cuResult();else cu.at=Date.now()-CUT+2e3}}}
/* 혼자 할 때와 같은 얼음판 위에 차례인 사람과 색깔별 돌을 그린다 */
function cuBoard(g,t){const Q=AGP.curl,play=!!cu.id,i=play?cu.t%cu.o.length:0,S=play?av.S:cu.res?.S||[];
  if(play){const l=cu.looks[i];if(l)drawChar(g,sprite(l.look,l.art),14,av.ph==='go'?92:90,1,t,{noShadow:1});const mine=cuTurn()===G.pid;
    if(av.ph==='aim'||av.ph==='pow'){const a=av.ph==='aim'?Q.ang():av.an;for(let j=1;j<9;j++)px(g,24+Math.cos(a)*j*9,70+Math.sin(a)*j*9,3,2,j%2?CUC[i]:'#ffffff')}if(av.ph!=='go'&&cu.seen!==cu.t)crStone(g,24,70,CUC[i]);
    const s=mine?av.ph==='go'?'':`내 차례 ${Math.max(0,Math.ceil((CUT-(Date.now()-cu.at))/1e3))}`:av.ph==='go'?'':`${cu.names[i]} 차례`;if(s){g.font='9px Galmuri11,sans-serif';g.textAlign='left';const w=g.measureText(s).width;px(g,44,13,w+10,14,'#17224a');px(g,44,13,3,14,CUC[i]);g.fillStyle='#ffffff';g.fillText(s,50,23.5)}}
  else if(!cu.res){cuLob().forEach((q,j)=>{const x=30+j*36,y=108;drawChar(g,sprite(q.look,q.art),x,y,1,t,{dance:q.r});crStone(g,x,y+13,CUC[j])})}
  for(const s of [...S].sort((a,b)=>a.y-b.y))crStone(g,s.x,s.y,CUC[s.o]);if(play&&av.ph==='pow')Q.bar(g)}

/* ---------- 대기실과 점수판 ---------- */
{const b=avUI;avUI=function(){b();if(av.q.t!=='curl')return;const f=$('pB').querySelector('.sgf');if(!cu){if(av.st!=='play')f.append(btn('친구와 함께하기 (2~6명)',cuJoin,'cuj'));return}f.replaceChildren();const d=el('div','cul');d.id='cuL';f.append(d);cu.sig='';cuList()}}
{const b=avHud;avHud=function(){if(!cu)return b();const x=cu.id?`${Math.min(cu.t+1,cuAll())}번째 돌 / ${cuAll()}|한 사람에 ${cu.n}개씩`:`컬링 함께하기|${cuLob().length}명 / ${CUMAX}명`;if(av.hx===x)return;av.hx=x;const [p,q]=x.split('|');av.h.replaceChildren(el('b','',p),el('span','',q))}}
{const b=avStart;avStart=function(){return cu?cuReady():b()}}
function cuFace(q){const c=el('canvas');drawFace(c,sprite(q.look,q.art));return c}
function cuList(){const d=$('cuL');if(!d||!cu)return;
  if(cu.id){const sig='g'+cu.id+cu.t+cu.o.map((p,i)=>cuPts(i)+(p===G.pid||cu.P.some(q=>q.pid===p&&q.id===cu.id)?'':'x'));if(sig===cu.sig||av.ph==='go'&&cu.sig[0]==='g')return;cu.sig=sig;const r=el('div','cur');
    cu.o.forEach((p,i)=>{const l=cu.looks[i],b=el('div','cup'+(cu.t%cu.o.length===i?' on':''));b.style.setProperty('--c',CUC[i]);if(l)b.append(cuFace(l));b.append(el('b','',cu.names[i]),el('span','',`${cuPts(i)}점`));r.append(b)});
    const a=btn('그만하기',cuLeave);d.replaceChildren(el('p','sub',cuTurn()===G.pid?'내 차례예요. 화면을 누르거나 E를 누르면 방향, 한 번 더 누르면 세기가 정해져요.':`${josa(cu.names[cu.t%cu.o.length],'이','가')} 던질 차례예요. 다음 순서를 기다려요.`),r,a);return}
  const L=cuLob(),sig='l'+JSON.stringify([L.map(q=>[q.pid,q.r,q.name]),cu.busy,!!cu.res,cu.r]);if(sig===cu.sig)return;cu.sig=sig;const out=[];
  if(cu.res){const z=cu.res;out.push(el('p','sgr',z.cut?`친구가 나가서 여기까지. 은화 ${z.won}닢을 받았다.`:`${z.L[0].s?`${z.w.join(', ')} 1등!`:'아무도 과녁에 못 세웠다.'} 은화 ${z.won}닢을 받았다.`))}
  const r=el('div','cur six');for(let i=0;i<CUMAX;i++){const q=L[i],b=el('div','cup'+(q?q.r?' ok':'':' no'));b.style.setProperty('--c',q?CUC[i]:'transparent');if(q)b.append(cuFace(q),el('b','',q.name),el('span','',q.r?'준비 완료':'준비 중'));else b.append(el('span','','빈자리'));r.append(b)}
  const w=el('div','row center');w.append(btn(cu.r?'준비 취소':'준비 완료',cuReady,cu.r?'':'go'),btn('나가기',cuLeave));
  out.push(w);if(cu.res)out.push(el('p','',cu.res.L.map(q=>`${q.n} ${q.s}점`).join(' · ')));out.push(el('p','sub',cu.busy?.length?`${cu.busy.join(', ')}님이 한 판 하는 중이에요. 끝나면 함께 시작해요.`:L.length<2?'친구를 기다리고 있어요. 눈꽃마을 컬링장에서 ‘친구와 함께하기’를 누르면 들어와요.':L.every(q=>q.r)?'곧 시작해요!':'모두 준비 완료를 누르면 시작해요. 한 사람씩 번갈아 던지고, 자기 색 돌의 점수가 가장 높으면 1등이에요.'),r);
  const fo=d.contains(document.activeElement);d.replaceChildren(...out);if(fo)w.firstChild.focus({preventScroll:true})}

/* 컬링장 앞에서 바로 들어가기, 기다리는 친구 알리기 */
{const b=ACT.arc;ACT.arc=o=>{const m=b(o);if(o.k!==0)return m;const w=cuFr().filter(q=>!q.id).map(q=>q.name);return[m[0],[w.length?`${w.join(', ')}님과 함께하기`:'친구와 함께하기 (2~6명)',()=>{open_('arc');cuJoin()}],...m.slice(1)]}}
const cuSaw=new Map();
FRS.push((p,first)=>{const q=cuOf(p),j=q&&!q.id?q.j:0;if(!j)return;const was=cuSaw.get(F.pid)||0;cuSaw.set(F.pid,j);if(j>was&&!cu&&!first)toast(`${josa(F.name,'이','가')} 눈꽃마을 컬링장에서 함께할 친구를 기다려요`)});
