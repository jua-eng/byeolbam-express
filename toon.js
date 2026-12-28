/* ===== 살아난 그림 =====
   전망칸에서 그린 그림을 앨범에서 살려 내면, 배경이 지워지고 열차 안을 뒤뚱뒤뚱 돌아다닌다. 한 사람에 하나.
   G.toon = {id 그림 번호, m 살아난 자리(열차 전체를 한 줄로 편 x), n 살아난 때의 걸음 번호}
   자리는 시계와 m, n만으로 정해져서, 보내지 않아도 모두의 화면에서 같은 곳을 걷는다. 다듬은 그림은 자리가 남는 곁방(그림, 사진, 선물)에 싣는다 */
const TOS=7000,TOW=42,TOH=36,TOMAX=1500,TOON=['꺄르르!','히히!','앗, 간지러워!','뿅!','데헷!'];
const toNow=()=>Date.now()+(window.SRV_OFF||0),toHash=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)};
/* 배경 지우기: 칠하지 않은 종이(0)는 어디에 있든 모두 지운다. 배경을 색으로 칠했으면 가장자리에 가장 많은 색을 가장자리에서 이어진 만큼 지운다 */
function toCut(a){const E=[];for(let x=0;x<CW;x++)E.push(x,(CH-1)*CW+x);for(let y=0;y<CH;y++)E.push(y*CW,y*CW+CW-1);const cnt={};for(const i of E)cnt[a[i]]=(cnt[a[i]]||0)+1;const bg=+Object.entries(cnt).sort((p,q)=>q[1]-p[1])[0][0],o=Array.from(a),st=E.filter(i=>a[i]===bg);
  while(st.length){const i=st.pop();if(o[i]!==bg)continue;o[i]=-1;const x=i%CW;if(x)st.push(i-1);if(x<CW-1)st.push(i+1);if(i>=CW)st.push(i-CW);if(i<CN-CW)st.push(i+CW)}return o.map(c=>c||-1)}
/* 알맞은 크기로 줄인다. 한 칸에 겹친 색 가운데 가장 많은 색을 고르고, 가는 선이 끊기지 않게 조금만 겹쳐도 남긴다 */
function toFit(o,k){let x0=CW,x1=-1,y0=CH,y1=-1;o.forEach((c,i)=>{if(c<0)return;const x=i%CW,y=i/CW|0;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)});if(x1<0)return null;const w=x1-x0+1,h=y1-y0+1,s=Math.min(1,TOW/w,TOH/h)*k,W=Math.max(1,Math.round(w*s)),H=Math.max(1,Math.round(h*s)),d=[];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const m={};let n=0,all=0;for(let j=Math.floor(y*h/H);j<Math.max(Math.floor(y*h/H)+1,Math.ceil((y+1)*h/H));j++)for(let i=Math.floor(x*w/W);i<Math.max(Math.floor(x*w/W)+1,Math.ceil((x+1)*w/W));i++){const c=o[(y0+j)*CW+x0+i];all++;if(c>=0){n++;m[c]=(m[c]||0)+1}}d.push(n/all>=.34?+Object.entries(m).sort((p,q)=>q[1]-p[1])[0][0]:-1)}return{w:W,h:H,d}}
const toPack=d=>{let o='';for(let i=0;i<d.length;){let j=i;while(j<d.length&&d[j]===d[i])j++;o+=(d[i]<0?'z':String.fromCharCode(97+d[i]))+(j-i>1?j-i:'');i=j}return o};
const toMade=new Map();
function toMake(s){if(toMade.has(s))return toMade.get(s);const a=picRead(s);let r=null;if(a&&a.some(c=>c!==a[0])){const o=toCut(a);for(let k=1;k>.3;k*=.85){const f=toFit(o,k);if(!f)break;const p=toPack(f.d);if(p.length<=TOMAX){r={w:f.w,h:f.h,d:p};break}}}if(toMade.size>40)toMade.clear();toMade.set(s,r);return r}
/* 받은 글자를 그림으로. 테두리는 덧대지 않는다 */
const toIm=new Map();
function toImg(w,h,d){const k=w+'.'+h+d;if(toIm.has(k))return toIm.get(k);let c=null;if(/^([a-z]\d{0,4})+$/.test(d)){const a=[];for(const [,q,n] of d.matchAll(/([a-z])(\d*)/g)){const m=+n||1;if(a.length+m>w*h){a.length=0;break}for(let i=0;i<m;i++)a.push(q==='z'?-1:q.charCodeAt(0)-97)}
    if(a.length===w*h){c=mkc(w+2,h+2);const g=c.getContext('2d');a.forEach((q,i)=>q>=0&&px(g,i%w+1,(i/w|0)+1,1,1,INK[q]))}}
  if(toIm.size>60)toIm.clear();toIm.set(k,c);return c}

/* ===== 걸음 ===== */
const toW=()=>ORDER.reduce((s,r)=>s+roomW(r),0),toHome=()=>{let s=0;for(const r of ORDER){if(r===G.room)return Math.round(s+clamp(P.x+P.face*34,40,roomW(r)-40));if(r==='lounge'&&!CARS[G.room])return s+320;s+=roomW(r)}return 320};
const toPt=(v,n)=>{const W=toW()-40,f=n=>330*Math.sin(n*.21+v.n%97)+180*Math.sin(n*.093+v.n%61)+1100*Math.sin(n*.015+v.n%43);if(n<=v.n)return[v.m,162];let x=(v.m-20+f(n)-f(v.n)+(toHash(n+v.m)-.5)*110)%(W*2);if(x<0)x+=W*2;return[20+(x>W?W*2-x:x),147+toHash(n*3+v.m)*31]}; // 열차 끝에 닿으면 되돌아온다
/* 잡기: 잡은 사람이 tg=[그림 주인, 1]을, 놓으면 [그림 주인, 0, 놓은 자리 m, 걸음 번호 n]을 알린다. 주인의 화면이 놓은 자리를 받아 적으면(G.toon) 다시 지운다 */
let toHd=null,toLast=0;const toTg=new Map(),toTgs=()=>[...(toHd?[[G.pid,toHd]]:[]),...crew.map(c=>[fOf(c).pid,toTg.get(fOf(c).pid)]).filter(q=>q[1])];
const toWho=v=>toTgs().filter(([,q])=>q[0]===v.pid&&q[1]).map(q=>q[0]).sort()[0]||'',toRel=v=>toTgs().filter(([,q])=>q[0]===v.pid&&!q[1]&&q[3]>=v.n).sort((a,b)=>b[1][3]-a[1][3])[0]?.[1];
function toAt(v){const R=toRel(v);if(R)v={...v,m:R[2],n:R[3]};const T=toNow()/TOS,n=Math.max(v.n,Math.floor(T)),a=toPt(v,n-1),b=toPt(v,n),u=clamp((T-n)/.62,0,1);let x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u,r=ORDER[0];for(const k of ORDER){r=k;if(x<roomW(k))break;x-=roomW(k)}return{r,x,y:r==='onsen'?131:y,f:b[0]<a[0]?-1:1,w:u<1&&n>v.n}}

/* ===== 주고받기 ===== */
const toPic=()=>G.toon&&G.pics.find(p=>p.id===G.toon.id),toMine=()=>{const p=toPic(),q=p&&toMake(p.d);return q?{...q,m:G.toon.m,n:G.toon.n,t:p.t,i:p.id}:null};
const toRead=o=>{if(!o||typeof o!=='object')return null;const w=num(o.w,1,TOW)|0,h=num(o.h,1,TOH)|0,d=typeof o.d==='string'&&o.d.length<=TOMAX+50?o.d:'';return w&&h&&d&&toImg(w,h,d)?{w,h,d,m:num(o.m,0,toW()),n:num(o.n,0,9e9)|0,t:str(o.t,14)||'제목 없는 그림'}:null};
const toJ=(t,a,b)=>`‘${t}’${josa(t,a,b).slice(t.length)}`;
let toKey='',toL=[],toT=0;
function toPush(){const v=G.guest||!on?null:toMine(),z=v?palBytes(v):0,big=s=>s&&s.length<3900?s.length:0,left=r=>3900-(r===artR?big(G.art):r===photoR?big(G.photo):G.picOut.length?9e3:1600)-(r===palUse[0]?palUse[1]:0),r=v&&[artR,photoR,picR].find(q=>q&&left(q)>z)||null,k=JSON.stringify(v)+[artR,photoR,picR].indexOf(r)+!!artR+!!photoR+!!picR;if(k===toKey)return;toKey=k;toUse=[r,z];
  for(const q of [artR,photoR,picR])if(q&&q!==r)q.presence({o:null}).catch(()=>{toKey=''});r?.presence({o:v}).catch(()=>{toKey=''})}
{const base=pushPic;pushPic=function(){toPush();base()}}
{const base=pushArt;pushArt=function(){toPush();base()}} // 그림이나 선물이 커지면 자리를 먼저 비켜 준다
function toScan(){const L=[],me=G.guest?null:toMine();if(me)L.push({...me,pid:G.pid,by:G.name,own:1});eachF(()=>{for(const q of [artR,photoR,picR]){const v=toRead(q?.peers().find(z=>z.peer===F.peer)?.presence?.o);if(v){L.push({...v,pid:F.pid,by:F.name});break}}});toL=L}
STEPS.push(()=>{const n=performance.now();if(n-toT<400)return;toT=n;if(G.toon&&!toPic()){G.toon=null;save()}toPush();toScan()});

/* ===== 화면 ===== */
{const base=objs;objs=function(r=G.room){const a=base(r);if(!CARS[r])return a;for(const v of toL){if(toWho(v))continue;const p=toAt(v);if(p.r===r)a.push(O('toon',`‘${v.t}’`,`${josa(v.by,'이','가')} 그린 그림이 살아나서 뒤뚱뒤뚱 돌아다닌다.`,p.x-v.w/2,p.y-v.h,v.w,v.h,{act:'toon',soft:1,v,p,gk:'toon'+v.pid,rch:-7}))}return a}}
const toHop=new Map(),TOHT=1100;
DRAW.toon=(g,o,t)=>{const {v,p}=o;g.translate(Math.round(o.x+v.w/2)-o.x,Math.round(o.y+v.h)-o.y);toDraw(g,v,p,t)};
function toDraw(g,v,p,t,held){const im=toImg(v.w,v.h,v.d);if(!im)return;const e=performance.now()-(toHop.get(v.pid)??-9e9),hop=e<TOHT,T=t+v.m*7,q=Math.floor(T/150)%4;let L=0,Y=0,f=p.f;
  if(held){L=[-5,-2,3,5,2,-3][Math.floor(T/80)%6]*(T%2600<1500?1:.3);Y=T%2600<1500&&Math.floor(T/80)%3===0?1:0}else if(hop){Y=Math.abs(Math.sin(e/TOHT*Math.PI*3))*13*(1-e/TOHT*.6);L=Math.sin(e/60)*4;if(Math.floor(e/190)%2)f=-f}else if(p.w){L=[-4,0,4,0][q];Y=q%2?2:0}else{L=Math.round(Math.sin(T/620)*1.4);if(T%5200<320)Y=Math.sin(T%5200/320*Math.PI)*4}
  g.translate(0,-Math.round(Y));g.scale(f,1);const H=v.h+2,W=v.w+2,at=j=>Math.round(L*(H-j)/H);for(let j=0;j<H;){let k=j+1;while(k<H&&at(k)===at(j))k++;g.drawImage(im,0,j,W,k-j,at(j)-(W>>1),j-H+1,W,k-j);j=k}} // 발은 두고 위로 갈수록 기울여서 뒤뚱거린다
/* 콕 찌르면 깡충깡충 뛴다. 같은 칸에 있는 친구에게도 보인다 */
let toPk=[0,'',0];
function toPoke(v,who){toHop.set(v.pid,performance.now());const p=toAt(v);if(p.r===G.room){puff(p.x,p.y-v.h,'#ffd1dc',10);[7,12,16].forEach((q,i)=>bell(hz(q),i*.09,.05,.18));log(`${who?`${josa(who,'이','가')} `:''}${toJ(v.t,'을','를')} 콕 찔렀다. “${pick(TOON)}”`)}}
function toTap(v){if(performance.now()-(toHop.get(v.pid)??-9e9)<TOHT)return;toPk=[toPk[0]+1,v.pid,Date.now()];toPoke(v);feel(0,2);pushPresence(1)}
PUBS.push(()=>({ty:Date.now()-toPk[2]<5e3?[toPk[0],toPk[1]]:null}));
const toSeen=new Map();FRS.push((p,first)=>{const n=Array.isArray(p.ty)?num(p.ty[0],0,1e9):0,was=toSeen.get(F.pid)||0;if(!n)return;toSeen.set(F.pid,n);if(first||n===was)return;const v=toL.find(q=>q.pid===p.ty[1]);if(v&&F.room===G.room)toPoke(v,F.name)});
/* ----- 잡고 놓아주기 ----- 머리 위로 번쩍 들면 버둥거린다. 걷거나 앉아도 그대로 들고 있고, 열차에서 내리면 놓아준다 */
function toGrab(v){const w=toWho(v);if(w)return toast(w===G.pid?'벌써 들고 있어요':`${josa(fOf(byPid(w))?.name||'친구','이','가')} 들고 있어요`);if(P.carry)return toast('업고 있는 동안에는 잡을 수 없어요');if(toHd?.[1])toFree();toHd=[v.pid,1];toLast=toHome();P.go=null;toHop.delete(v.pid);puff(P.x,P.y-46,'#ffe58a',12);[4,9,14].forEach((q,i)=>bell(hz(q),i*.06,.07,.25));log(`${toJ(v.t,'을','를')} 번쩍 잡아 들었다. 버둥버둥!`);toast('잡았다! E를 누르면 놓아줘요');pushPresence(1);renderUI()}
function toFree(q){if(!toHd?.[1])return;const v=toL.find(v=>v.pid===toHd[0]);if(!v){toHd=null;return}toHd=[v.pid,0,CARS[G.room]?toHome():toLast,Math.max(v.n,Math.floor(toNow()/TOS))];toHop.set(v.pid,performance.now());bell(hz(12),0,.06,.2);bell(hz(7),.08,.06,.25);if(!q)log(`${toJ(v.t,'을','를')} 놓아주었다. 후다닥!`);pushPresence(1);renderUI()}
STEPS.push(()=>{for(const [,q] of toTgs())if(!q[1]&&q[0]===G.pid&&G.toon&&q[3]>=G.toon.n&&(q[2]!==G.toon.m||q[3]!==G.toon.n)){G.toon.m=q[2];G.toon.n=q[3];save();toT=0} // 내 그림을 누가 놓아주었다
  if(!toHd)return;const v=toL.find(v=>v.pid===toHd[0]);if(!v){toHd=null;return}
  if(!toHd[1]){if(v.m===toHd[2]&&v.n===toHd[3]||v.n>toHd[3]||toNow()/TOS-toHd[3]>9)toHd=null;return}
  if(toWho(v)!==G.pid){toHd=null;return renderUI()}
  if(!CARS[G.room]||P.carry||P.rid||P.lie||P.sit?.bath||P.sit?.tub||P.fish||fallen()||P.yank)toFree();else toLast=toHome()});
PUBS.push(()=>({tg:toHd}));
FRS.push((p,first)=>{const q=p.tg,ok=Array.isArray(q)&&(q[1]===1||q[1]===0&&Number.isFinite(q[2])&&Number.isInteger(q[3])&&Math.abs(q[3]-toNow()/TOS)<30),was=toTg.get(F.pid);if(!ok){toTg.delete(F.pid);return}toTg.set(F.pid,[str(q[0],16),q[1],num(q[2],0,toW()),num(q[3],0,9e9)]);if(first||was&&was[0]===q[0]&&was[1]===q[1])return;const v=toL.find(v=>v.pid===q[0]);if(!v||F.room!==G.room)return;if(q[1])log(`${josa(F.name,'이','가')} ${toJ(v.t,'을','를')} 번쩍 잡아 들었다.`);else toHop.set(v.pid,performance.now())});
{const base=waterFloor;waterFloor=function(list,g){base(list,g);if(!CARS[G.room])return;for(const v of toL){const w=toWho(v);if(!w)continue;const me=w===G.pid,c=me?null:byPid(w),q=me?P:c&&fOf(c).room===G.room?posOf(c):null;if(!q)continue;const sit=me?!!P.sit:fOf(c).p.st===1,f=me?P.face:fOf(c).f;list.push({b:q.y+(sit?22:0)+.3,f:()=>{g.save();g.translate(Math.round(q.x),Math.round(q.y)-35);toDraw(g,v,{f},performance.now(),1);g.restore()}})}}}
MENUS.push(m=>toHd?.[1]?[['그림을 놓아준다 (E)',()=>toFree()],...(m||[])]:m);
const toE=()=>toHd?.[1]&&!near&&!P.sit&&playable();
addEventListener('keydown',e=>{if(e.code!=='KeyE'||e.repeat||typing(e)||e.ctrlKey||e.metaKey||e.altKey||!toE())return;e.preventDefault();e.stopImmediatePropagation();toFree()},true);
$('actBtn').addEventListener('click',e=>{if(!toE())return;e.stopImmediatePropagation();toFree()},true);
ACT.toon=o=>[['잡는다',()=>toGrab(o.v)],['콕 찔러 본다',()=>toTap(o.v)],...(o.v.own?[['그림으로 되돌린다',toOff]]:[])];
{const base=ACT.easel;ACT.easel=o=>[...base(o),...(G.pics.length?[['그린 그림을 살려 낸다',()=>{viewAt=['pic',(toPic()||G.pics.at(-1)).id];open_('view')}]]:[])]}
/* 화면에서 바로 눌러도 된다 */
mcv.addEventListener('click',e=>{if(!playable()||P.fish||['net','dipper'].includes(P.hold?.k))return;const [x,y]=atPt(e),o=OB.findLast(o=>o.t==='toon'&&x>=o.x-2&&x<o.x+o.w+2&&y>=o.y-2&&y<o.y+o.h+2);if(!o||Math.hypot(o.p.x-P.x,o.p.y-P.y)>120)return;e.stopImmediatePropagation();interact(o)},true);

/* ===== 앨범의 단추 ===== */
function toOn(s){if(!toMake(s.d))return toast('한 가지 색으로만 칠한 그림은 살아날 수 없어요. 무언가를 그려 주세요');const hw=G.toon&&toMine()&&toWho({pid:G.pid});if(hw)return toast(hw===G.pid?'지금 그림을 들고 있어요. 먼저 놓아주세요':`${josa(fOf(byPid(hw))?.name||'친구','이','가')} 그림을 들고 있어요`);const re=G.toon?.id===s.id,was=toPic();G.toon={id:s.id,m:toHome(),n:Math.floor(toNow()/TOS)};save();toT=0;close_();const v=toMine(),p=toAt(v);if(p.r===G.room){puff(p.x,p.y-v.h/2,'#ffe58a',22);puff(p.x,p.y-8,'#c8b4ec',14)}toHop.set(G.pid,performance.now());[0,4,7,12,16].forEach((q,i)=>bell(hz(q+7),i*.06,.07,.4));
  const at=p.r===G.room?'':' 전망칸에서 만날 수 있어요';if(re){log(`${toJ(s.t,'을','를')} 불렀다.`);toast(`${toJ(s.t,'이','가')} 뒤뚱뒤뚱 달려왔어요.${at}`)}else{log(`그림 ${toJ(s.t,'이','가')} 살아나서 열차 안을 돌아다닌다!${was?` ${toJ(was.t,'은','는')} 다시 그림이 되었다.`:''}`);toast(`${toJ(s.t,'이','가')} 살아났어요!${at}`)}renderUI()}
function toOff(){const p=toPic();if(!p)return;const v=toMine(),q=v&&toAt(v);if(q?.r===G.room)puff(q.x,q.y-12,'#cfe9ff',18);G.toon=null;save();toT=0;bell(hz(7),0,.06,.3);log(`${toJ(p.t,'은','는')} 다시 앨범 속 그림이 되었다.`);renderUI()}
const toBtns=s=>G.toon?.id===s.id?[btn('이리 부른다',()=>toOn(s)),btn('그림으로 되돌린다',()=>{toOff();viewUI()})]:[btn('살아나게 한다',()=>toOn(s))];
