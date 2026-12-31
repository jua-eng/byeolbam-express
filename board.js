/* ===== 체스와 오목(침대칸): 한 판은 {id, 종류, 두 사람, 둔 수 문자열}이다. 둘 다 같은 문자열을 접속 정보에 싣고, 더 긴 쪽을 따라간다 ===== */
const A64='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_',BDN={o:'오목',c:'체스'},BDS={o:['흑','백'],c:['백','흑']};

/* ---------- 오목: 15줄. 다섯 이상이면 이기고, 열린 삼을 둘 만드는 쌍삼은 금지 ---------- */
const OMD=[[1,0],[0,1],[1,1],[1,-1]];
const omIn=(x,y)=>x>=0&&y>=0&&x<15&&y<15;
function omRun(b,i,c){const x=i%15,y=i/15|0;for(const [dx,dy] of OMD){const L=[i];for(const s of [1,-1])for(let k=1;;k++){const X=x+dx*k*s,Y=y+dy*k*s;if(!omIn(X,Y)||b[Y*15+X]!==c)break;L.push(Y*15+X)}if(L.length>=5)return L}return null}
function om33(b,i,c){if(b[i])return false;b[i]=c;let n=0;if(!omRun(b,i,c)){const x=i%15,y=i/15|0;for(const [dx,dy] of OMD){
  const at=k=>{const X=x+dx*k,Y=y+dy*k;return omIn(X,Y)?b[Y*15+X]:-1};let open=0;
  // 빈칸 하나를 더 채워 양쪽이 열린 사가 되면 열린 삼이다
  for(let k=-4;k<=4&&!open;k++){if(at(k)!==0)continue;const q=(y+dy*k)*15+x+dx*k;b[q]=c;let l=0,r=0;while(at(l-1)===c)l--;while(at(r+1)===c)r++;if(r-l===3&&k>=l&&k<=r&&at(l-1)===0&&at(r+1)===0)open=1;b[q]=0}
  n+=open}}b[i]=0;return n>1}
function omPlay(m){const b=Array(225).fill(0),L=[];let over=null;for(let j=0;j+1<m.length;j+=2){const x=A64.indexOf(m[j]),y=A64.indexOf(m[j+1]),i=y*15+x,c=L.length%2+1;if(over||x<0||y<0||!omIn(x,y)||b[i]||om33(b,i,c))return null;b[i]=c;L.push(i);const w=omRun(b,i,c);if(w)over={w:c-1,line:w,why:'다섯을 나란히 놓았어요'};else if(L.length===225)over={w:-1,why:'판이 가득 찼어요'}}return m.length%2?null:{b,L,over,t:L.length%2}}

/* ---------- 체스 규칙 ---------- 칸 0이 왼쪽 위(a8). 대문자가 백 */
const CH0='rnbqkbnrpppppppp'+'.'.repeat(32)+'PPPPPPPPRNBQKBNR',chW=p=>p<'a',chN=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],chD=[[1,1],[1,-1],[-1,1],[-1,-1]],chS=[[1,0],[-1,0],[0,1],[0,-1]],chQ=[...chD,...chS];
const chNew=()=>({b:[...CH0],t:0,c:'KQkq',e:-1,h:0});
function chHit(b,i,w){const x=i%8,y=i>>3,at=(X,Y)=>X<0||Y<0||X>7||Y>7?'':b[Y*8+X],P_=k=>w?k.toUpperCase():k;const d=w?1:-1;if(at(x-1,y+d)===P_('p')||at(x+1,y+d)===P_('p'))return true;if(chN.some(([a,c])=>at(x+a,y+c)===P_('n'))||chQ.some(([a,c])=>at(x+a,y+c)===P_('k')))return true;
  for(const [D,k] of [[chD,'b'],[chS,'r']])for(const [a,c] of D)for(let q=1;;q++){const p=at(x+a*q,y+c*q);if(!p)break;if(p==='.')continue;if(p===P_(k)||p===P_('q'))return true;break}return false}
const chChk=(s,t=s.t)=>chHit(s.b,s.b.indexOf(t?'k':'K'),!!t);
function chDo(s,f,t,pr){const b=s.b.slice(),p=b[f],w=chW(p),k=p.toLowerCase(),cap=b[t]!=='.';let e=-1,c=s.c;b[t]=p;b[f]='.';if(k==='p'){if(t===s.e)b[t+(w?8:-8)]='.';if(Math.abs(t-f)===16)e=(t+f)/2;if(t<8||t>55)b[t]=w?(pr||'q').toUpperCase():pr||'q'}
  if(k==='k'){if(Math.abs(t-f)===2){const r=t>f?t+1:t-2;b[(t+f)/2]=b[r];b[r]='.'}c=c.replace(w?/[KQ]/g:/[kq]/g,'')}for(const [q,z] of [[63,'K'],[56,'Q'],[7,'k'],[0,'q']])if(f===q||t===q)c=c.replace(z,'');return{b,t:1-s.t,c,e,h:k==='p'||cap?0:s.h+1}}
function chMoves(s,capOnly){const M=[],w=!s.t,b=s.b;for(let f=0;f<64;f++){const p=b[f];if(p==='.'||chW(p)!==w)continue;const x=f%8,y=f>>3,k=p.toLowerCase(),go=(X,Y)=>{if(X<0||Y<0||X>7||Y>7)return 0;const q=b[Y*8+X];if(q!=='.'&&chW(q)===w)return 0;if(q!=='.'||!capOnly)M.push([f,Y*8+X]);return q==='.'};
    if(k==='p'){const d=w?-1:1,t=f+d*8,A=T=>T<8||T>55?['q','r','b','n'].forEach(z=>M.push([f,T,z])):M.push([f,T]);if(b[t]==='.'&&(!capOnly||t<8||t>55)){A(t);if(y===(w?6:1)&&b[t+d*8]==='.'&&!capOnly)M.push([f,t+d*8])}for(const q of [-1,1])if(x+q>=0&&x+q<8){const T=t+q;if(T===s.e||b[T]!=='.'&&chW(b[T])!==w)A(T)}}
    else if(k==='n'||k==='k')(k==='n'?chN:chQ).forEach(([a,c])=>go(x+a,y+c));else for(const [a,c] of k==='b'?chD:k==='r'?chS:chQ)for(let q=1;go(x+a*q,y+c*q);q++);
    if(k==='k'&&!capOnly&&f===(w?60:4)&&!chHit(b,f,!w)){if(s.c.includes(w?'K':'k')&&b[f+1]==='.'&&b[f+2]==='.'&&!chHit(b,f+1,!w))M.push([f,f+2]);if(s.c.includes(w?'Q':'q')&&b[f-1]==='.'&&b[f-2]==='.'&&b[f-3]==='.'&&!chHit(b,f-1,!w))M.push([f,f-2])}}
  return M.filter(m=>!chChk(chDo(s,...m),s.t))}
function chPlay(m){let s=chNew(),over=null,j=0;const L=[],seen={},key=()=>s.b.join('')+s.t+s.c+s.e;seen[key()]=1;while(j<m.length){if(over)return null;const f=A64.indexOf(m[j]),t=A64.indexOf(m[j+1]??'!'),pr=t>=0&&f>=0&&s.b[f].toLowerCase()==='p'&&(t<8||t>55)?m[j+2]||'!':undefined;j+=pr?3:2;if(f<0||t<0||!chMoves(s).some(q=>q[0]===f&&q[1]===t&&q[2]===pr))return null;s=chDo(s,f,t,pr);L.push([f,t]);
    const k=key(),r=s.b.filter(p=>!/[.kK]/.test(p)).join('').toLowerCase();seen[k]=(seen[k]||0)+1;
    if(!chMoves(s).length)over=chChk(s)?{w:1-s.t,why:'체크메이트예요'}:{w:-1,why:'움직일 말이 없어요(스테일메이트)'};else if(/^[nb]?$/.test(r))over={w:-1,why:'왕을 잡을 말이 남지 않았어요'};else if(seen[k]>2)over={w:-1,why:'같은 모양이 세 번 나왔어요'};else if(s.h>99)over={w:-1,why:'오십 수 동안 잡은 말이 없어요'};else if(L.length>=360)over={w:-1,why:'아주 긴 승부였어요'}}
  return{...s,L,over,chk:chChk(s)}}

/* ---------- 차장의 수 ---------- */
function omAi(q){const b=q.b,me=q.t+1,ps=[0,1,12,90,900,1e5],val=(i,c)=>{const x=i%15,y=i/15|0;let v=0;for(const [dx,dy] of OMD){let n=1,op=0,gap=0;for(const s of [1,-1]){let k=1;for(;;k++){const X=x+dx*k*s,Y=y+dy*k*s;if(!omIn(X,Y))break;const z=b[Y*15+X];if(z===c)n++;else{if(!z){op++;const X2=X+dx*s,Y2=Y+dy*s;if(omIn(X2,Y2)&&b[Y2*15+X2]===c)gap++}break}}}v+=n>=5?1e6:op?ps[n]*(op===2?2.4:.8)+gap*ps[n]*.5:0}return v};
  let best=-1,bi=112;if(!q.L.length)return 112;for(let i=0;i<225;i++){if(b[i])continue;const x=i%15,y=i/15|0;let near=0;for(let a=-2;a<=2&&!near;a++)for(let c=-2;c<=2;c++)if(omIn(x+a,y+c)&&b[(y+c)*15+x+a]){near=1;break}if(!near||om33(b,i,me))continue;const v=val(i,me)*1.15+val(i,3-me)+Math.random()*6-Math.hypot(x-7,y-7)*.4;if(v>best){best=v;bi=i}}return bi}
const chV={p:100,n:310,b:325,r:500,q:900,k:0};
function chEval(s){let v=0;for(let i=0;i<64;i++){const p=s.b[i];if(p==='.')continue;const w=chW(p),k=p.toLowerCase(),x=i%8,y=i>>3,c=6-Math.abs(x-3.5)-Math.abs(y-3.5),r=w?6-y:y-1;v+=(w?1:-1)*(chV[k]+(k==='p'?r*r*2+(x>1&&x<6?c*2:0):k==='n'||k==='b'?c*5:k==='k'?-c*4:c))}return s.t?-v:v}
function chSee(s,d,a,z){const q=d<=0;if(q){const v=chEval(s);if(v>=z||d<-3)return v;a=Math.max(a,v)}const M=chMoves(s,q);if(!M.length)return q?a:chChk(s)?-9e4-d*100:0;M.sort((m,n)=>(chV[s.b[n[1]].toLowerCase()]||0)-(chV[s.b[m[1]].toLowerCase()]||0));for(const m of M){a=Math.max(a,-chSee(chDo(s,...m),d-1,-z,-a));if(a>=z)break}return a}
function chAi(s){let best=-1e9,bm=null;for(const m of chMoves(s)){const v=-chSee(chDo(s,...m),1,-1e9,-best+30)+Math.random()*24;if(v>best){best=v;bm=m}}return bm}

/* ---------- 판의 상태 ---------- */
const bdC=new Map(),bdQ=(k,m)=>{const id=k+m;let v=bdC.get(id);if(v===undefined){v=k==='o'?omPlay(m):chPlay(m);if(bdC.size>60)bdC.clear();bdC.set(id,v)}return v};
let bdOf=null,bdW='',bdSel=-1,bdHov=-1,bdPrE=null,bdGone=0,bdCur=-1; // 내가 낸 신청, 구경하는 판, 고른 칸, 짚은 칸, 승급 대기
const bdMy=()=>G.bd&&G.bd.c===code?G.bd:null,bdSide=g=>g.p.indexOf(G.pid),bdFoe=g=>g.p[1-bdSide(g)];
const bdOver=g=>{const q=bdQ(g.k,g.m);return q?.over||(g.e==='0'||g.e==='1'?{w:1-g.e,why:`${josa(bdNm(g,+g.e),'이','가')} 졌다고 했어요`}:null)};
const bdNm=(g,i)=>g.p[i]===G.pid?G.name:g.p[i]==='npc'?'차장':(byPid(g.p[i])&&fOf(byPid(g.p[i])).name)||g.n[i]||'친구';
const bdLive=()=>{const g=bdMy();return g&&!bdOver(g)?g:null};
function bdRead(a){if(!Array.isArray(a))return null;const g={id:str(a[0],10),k:a[1]==='c'?'c':'o',p:[str(a[2],12),str(a[3],12)],n:[str(a[4],12),str(a[5],12)],m:str(a[6],1100),e:a[7]==='0'||a[7]==='1'?a[7]:'',f:a[8]==='0'||a[8]==='1'?a[8]:''};if(!(g.id&&g.p[0]&&g.p[1]&&g.p[0]!==g.p[1]&&/^[\w-]*$/.test(g.m)&&bdQ(g.k,g.m)))return null;if(g.f&&bdOver(g)?.w!==1-g.f)g.f='';return g}
PUBS.push(()=>{const g=bdMy();return{bd:g&&!g.p.includes('npc')?[g.id,g.k,...g.p,...g.n,g.m,g.e,g.f||'']:null,bo:bdOf}});
const bdClack=()=>{clack(.5);bell(hz(-3),0,.035,.12)};
function bdSet(g){G.bd={...g,c:code,at:Date.now()};bdOf=null;bdW='';bdSel=bdHov=-1;bdPrE=null;bdGone=0;save();pushPresence(1)}
function bdStart(k,foe,name,mine,id=uid()){const i=mine??R(2),p=[],n=[];p[i]=G.pid;n[i]=G.name;p[1-i]=foe;n[1-i]=name;bdSet({id,k,p,n,m:'',e:''});log(`${josa(name,'과','와')} ${josa(BDN[k],'을','를')} 시작했다. 나는 ${BDS[k][i]}이다.`);bell(hz(7),0,.07);bell(hz(12),.1,.07);bdSit();bdUI();bdNpc()}
/* 판이 끝났을 때 한 번 */
function bdEnd(g){if(g.dn||!bdOver(g))return;g.dn=1;const o=bdOver(g),i=bdSide(g),npc=g.p.includes('npc'),f=bdNm(g,1-i),w=o.w<0?0:o.w===i?1:-1;feel(0,w<0?4:8);if(w>0){ding();[0,4,7,12].forEach((n,j)=>bell(hz(n+12),j*.09,.08))}else bell(hz(4),0,.06,.5);
  if(!npc){const r=(G.bdr||={});(r[g.k]||=[0,0,0])[w>0?0:w<0?2:1]++}log(w>0?`${josa(f,'과','와')} 둔 ${BDN[g.k]}에서 이겼다!`:w<0?`${josa(f,'과','와')} 둔 ${BDN[g.k]}에서 졌다. 다음엔 이겨야지.`:`${josa(f,'과','와')} 둔 ${BDN[g.k]}에서 비겼다.`);save()}
function bdMove(c){const g=bdLive();if(!g)return;const q=bdQ(g.k,g.m);if(q.t!==bdSide(g)||!bdQ(g.k,g.m+c))return;g.m+=c;g.at=Date.now();bdSel=bdHov=-1;bdPrE=null;bdClack();bdEnd(g);save();pushPresence(1);bdUI();bdNpc()}
let bdNpT=0;function bdNpc(){const g=bdLive();if(!g||!g.p.includes('npc')||bdQ(g.k,g.m).t===bdSide(g))return;clearTimeout(bdNpT);const m=g.m;bdNpT=setTimeout(()=>{if(bdMy()!==g||g.m!==m||bdOver(g))return;const q=bdQ(g.k,m);let c;if(g.k==='o'){const i=omAi(q);c=A64[i%15]+A64[i/15|0]}else{const v=chAi(q);c=A64[v[0]]+A64[v[1]]+(v[2]||'')}if(!bdQ(g.k,m+c))return;g.m+=c;bdClack();bdEnd(g);save();bdUI()},650)}
function bdUndo(){const g=bdLive();if(!g||!g.p.includes('npc'))return;const q=bdQ(g.k,g.m);if(q.t!==bdSide(g)||q.L.length<2)return;if(g.k==='o')g.m=g.m.slice(0,-4);else{let n=g.m.length;for(let j=n-1;j>=0;j--){const h=g.m.slice(0,j),z=bdQ('c',h);if(z&&z.L.length===q.L.length-2){g.m=h;break}}}bdSel=bdHov=-1;save();bdUI()}
/* ---------- 판 엎기 ---------- 진 사람만 한 번. g.f = 엎은 사람의 자리. 진 기록은 그대로다. bdFl: 판 id → 엎은 때 */
const bdFl=new Map(),BDFT=2600;
function bdCrash(g){bdFl.set(g.id,Date.now());for(let j=0;j<12;j++)setTimeout(()=>{clack(j<2?.6:.34-j*.018);if(j%3===0)bell(hz(-6+(j*5)%9),0,.03,.1)},260+j*j*9);bell(hz(-10),.12,.12,.4);
  if(G.room==='cabin'&&on)for(let j=0;j<26;j++)parts.push({x:252+(Math.random()-.5)*20,y:196,vx:(Math.random()-.5)*110,vy:-50-Math.random()*50,g:170,l:.9+Math.random()*.4,c:g.k==='o'?pick(['#20203a','#fffaf0']):pick(['#fff6e2','#4a4a78','#e8b04c'])})}
const bdLost=g=>!!g&&g.p.includes(G.pid)&&bdOver(g)?.w===1-bdSide(g);
function bdFlip(){const g=bdMy();if(!bdLost(g)||g.f)return;g.f=String(bdSide(g));g.at=Date.now();bdCrash(g);emote('mad');log(`${josa(BDN[g.k]+'판','을','를')} 와르르 엎어 버렸다!`);save();pushPresence(1);bdUI()}
const bdDrop=()=>{G.bd=null;bdSel=bdHov=-1;bdPrE=null;save();pushPresence(1);bdUI()};
function bdOffer(k,to=''){bdOf=[uid(),k,to];pushPresence(1);bdUI()}
/* 친구가 낸 신청과 두고 있는 판 */
const bdSeen=new Map(),bdOffs=()=>{const L=[];eachF(c=>{const o=F.bo;if(o&&(!o[2]||o[2]===G.pid))L.push([c,o,F.name,F.pid])});return L},bdGames=()=>{const L=[];eachF(()=>{const g=F.bg;if(g&&!bdOver(g)&&!g.p.includes(G.pid)&&!L.some(q=>q.id===g.id))L.push(g)});return L};
function bdTake(o,name,pid){const g=bdMy(),i=g&&bdOver(g)&&g.p.includes(pid)&&g.k===o[1]?1-bdSide(g):undefined;if(bdLive()&&!bdLive().p.includes('npc'))return toast('두고 있는 판을 먼저 끝내 주세요');bdStart(o[1],pid,name,i,o[0])}
FRS.push((p,first)=>{const g=F.bg=bdRead(p.bd),o=F.bo=Array.isArray(p.bo)&&str(p.bo[0],10)?[str(p.bo[0],10),p.bo[1]==='c'?'c':'o',str(p.bo[2],12)]:null,me=bdMy();
  if(o&&bdSeen.get(F.pid)!==o[0]){bdSeen.set(F.pid,o[0]);if(!o[2]||o[2]===G.pid)toast(o[2]?`${josa(F.name,'이','가')} 한 판 더 두자고 해요`:`${josa(F.name,'이','가')} 침대칸에서 ${BDN[o[1]]} 상대를 기다려요`)}
  if(g?.f&&!bdFl.has(g.id)){if(me?.id===g.id){me.f=g.f;me.at=Date.now();bdEnd(me);save()}if(!first){bdCrash(g);if(g.p.includes(G.pid))toast(`${josa(F.name,'이','가')} 판을 엎었어요!`)}else bdFl.set(g.id,0)}
  if(g&&g.p.includes(G.pid)&&g.p.includes(F.pid)){
    if(bdOf&&g.id===bdOf[0]&&!bdOver(g)&&(!bdLive()||bdLive().p.includes('npc'))){bdSet(g);const s=`${josa(F.name,'과','와')} ${BDN[g.k]} 한 판! 나는 ${BDS[g.k][bdSide(g)]}이에요`;log(s+'.');toast(panel?.t==='board'?s:s+'. 침대칸 놀이판으로 오세요');ding();if(panel?.t==='board')bdSit()}
    else if(me&&me.id===g.id&&me.p.join()===g.p.join()){let ch=0;if(g.m.length>me.m.length&&g.m.startsWith(me.m)&&!me.e){me.m=g.m;me.at=Date.now();ch=1;bdSel=-1;bdClack()}if(g.e&&!me.e&&g.e===String(1-bdSide(me))&&g.m===me.m){me.e=g.e;ch=1}if(ch){bdEnd(me);save();pushPresence(1);if(panel?.t!=='board')toast(bdOver(me)?`${josa(F.name,'과','와')} 둔 ${BDN[me.k]}이 끝났어요`:`${josa(F.name,'이','가')} ${josa(BDN[me.k],'을','를')} 두었어요. 내 차례예요`)}}
    else if(me&&!me.m&&!g.m&&!g.e&&me.p.includes(F.pid)&&!bdOver(me)&&g.id<me.id)bdSet(g)}
  if(panel?.t==='board')bdUI()});
STEPS.push(()=>{const g=bdMy();if(!g)return;if(bdOver(g)&&panel?.t!=='board'&&Date.now()-g.at>45e3){G.bd=null;save();return}
  // 친구가 접속해 있는데도 이 판이 없으면 치운 것이다
  const c=!g.p.includes('npc')&&!bdOver(g)&&byPid(bdFoe(g)),no=c&&fOf(c).bg?.id!==g.id;if(!no)bdGone=0;else if(!bdGone)bdGone=Date.now();else if(bdGone>0&&Date.now()-bdGone>9e3){const n=bdNm(g,1-bdSide(g));toast(`${josa(n,'이','가')} 판을 치웠어요`);bdDrop()}});

/* ---------- 말 그림: 왼쪽 절반만 그려 두고 뒤집어 붙인다 ---------- */
const BDP={p:'........|........|........|......oo|.....oaa|....oaaa|....oaaa|....oaaa|.....oaa|....oooo|....oaaa|.....ooa|.....oaa|.....oaa|....oaaa|...ooooo|..oaaaaa|..oooooo',
r:'........|........|..ooo.oo|..oao.oa|..oaoooa|..oaaaaa|..oooooo|...oaaaa|....oaaa|....oaaa|....oaaa|....oaaa|....oaaa|...oaaaa|...ooooo|..oaaaaa|.oaaaaaa|.ooooooo',
b:'.......o|......oa|......oa|.....ooo|....oaaa|...oaaac|...oaacc|...oaaac|...oaaac|....oaaa|.....oaa|....oooo|.....oaa|.....oaa|....oaaa|...ooooo|..oaaaaa|..oooooo',
q:'.......o|......oc|.o....oc|oco....o|oco...oa|.ooo..oa|..oao.oa|..oaaoaa|..oaaaaa|...oaaaa|...ooooo|...occcc|...ooooo|....oaaa|...oaaaa|..oooooo|.oaaaaaa|.ooooooo',
k:'.......o|......oc|....oooc|....occc|....oooc|......oc|..oooooo|.oaaaooa|.oaaaaoa|.oaaaaaa|..oaaaaa|...oaaaa|...ooooo|...occcc|...ooooo|..oaaaaa|.oaaaaaa|.ooooooo',
n:'......o.o.......|.....oaoao......|....oaaaaaoo....|...oaaaaaaaao...|..oaaeaaaaaaao..|..oaaaaaaaaaao..|.oaaaaaaaaaaaao.|oaaaaaaoaaaaaao.|oaeaaoooaaaaaao.|.oooo.oaaaaaaao.|.....oaaaaaaao..|....oaaaaaaaao..|....oaaaaaaaao..|....oaaaaaaaao..|....oaaaaaaaao..|...oooooooooo...|..oaaaaaaaaaao..|..oooooooooooo..'};
const bdPc={};function bdPiece(p){if(bdPc[p])return bdPc[p];const w=chW(p),rows=BDP[p.toLowerCase()].split('|').map(r=>r.length<16?r+[...r].reverse().join(''):r),c=mkc(16,18),g=c.getContext('2d'),C=w?{o:'#5a3f34',a:'#fff6e2',h:'#ffffff',s:'#e2c9a4',c:'#e8b04c',e:'#5a3f34'}:{o:'#14142a',a:'#4a4a78',h:'#7c7cb0',s:'#33335a',c:'#e8b04c',e:'#ffffff'};
  rows.forEach((r,y)=>[...r].forEach((q,x)=>{if(q==='.')return;if(q==='a')q=r[x-1]==='o'?'h':r[x+1]==='o'||r[x+2]==='o'?'s':'a';px(g,x,y,1,1,C[q])}));return bdPc[p]=c}
const BDW=224,OMX=14,OMC=14,CHX=8,CHC=26;
function bdStone(g,x,y,c,al=1){g.globalAlpha=al;if(al===1){g.fillStyle='rgba(60,30,10,.35)';for(let j=-5;j<=5;j++){const k=Math.round(Math.sqrt(31-j*j));g.fillRect(x-k+1,y+j+1,k*2+1,1)}}const [o,a,h]=c===1?['#101020','#2c2c44','#8a8ab4']:['#a08a78','#fffaf0','#ffffff'];for(let j=-6;j<=6;j++){const k=Math.round(Math.sqrt(38-j*j));px(g,x-k,y+j,k*2+1,1,o);const q=Math.round(Math.sqrt(Math.max(0,27-j*j)));if(Math.abs(j)<6)px(g,x-q,y+j,q*2+1,1,a)}if(c===2){px(g,x-1,y+3,4,1,'#e6d8c8');px(g,x+2,y+2,2,1,'#e6d8c8')}px(g,x-3,y-3,3,1,h);px(g,x-3,y-2,1,2,h);g.globalAlpha=1}
/* 엎는 장면: 판이 튀어 올라 뒤집히고, 돌과 말은 저마다 정해진 자리로 통통 튀며 흩어진다. 자리는 판 id로 정해져서 모두에게 같게 보인다 */
let bdFlR=0;function bdFlDraw(g,v,t){const T=t/1000,r=rng([...v.id].reduce((a,c)=>(a*33+c.charCodeAt(0))%99991,7)),e=q=>1-(1-q)**3;
  for(let y=0;y<BDW;y+=28){px(g,0,y,BDW,28,y/28%2?'#6e4a3c':'#745040');px(g,0,y,BDW,1,'#543428');for(let x=(y/28%2)*50+20;x<BDW;x+=100)px(g,x,y,1,28,'#543428');px(g,(y*7)%150,y+11,34,1,'#7e5848');px(g,(y*5+90)%180,y+20,22,1,'#64402f')}
  const L=[];v.q.b.forEach((s,i)=>{if(!s||s==='.')return;const n=v.k==='o'?15:8,j=v.fl?63-i:i,x0=v.k==='o'?OMX+i%15*OMC:CHX+j%8*CHC+13,y0=v.k==='o'?OMX+(i/15|0)*OMC:CHX+(j>>3)*CHC+13,a=r()*TAU,R0=54+r()*66,x1=112+Math.cos(a)*R0*1.02,y1=116+Math.sin(a)*R0*.92,dl=.16+r()*.14,du=1+r()*.7,h=50+r()*60,sp=(r()<.5?-1:1)*(1+(r()*3|0)),en=(r()-.5)*2.6;const u=clamp((T-dl)/du,0,1),k=e(u),b=u<.55?u/.55:u<.8?(u-.55)/.25:(u-.8)/.2,z=(u<.55?h:u<.8?h*.28:h*.08)*4*b*(1-b);L.push({x:x0+(x1-x0)*k,y:y0+(y1-y0)*k,z:u>0&&u<1?z:0,s,a:u>=1?en:u*sp*TAU+en*u})});
  // 판
  const u=clamp((T-.1)/.95,0,1),k=e(u),th=u*Math.PI*3,cs=Math.cos(th),up=Math.sin(u*Math.PI)*64,back=cs<0,sc=1-.42*k,land=u>=1?Math.max(0,1-(T-1.05)/.25):0,sh=T<.1?Math.sin(T*160)*3:land*Math.sin(T*90)*2;
  g.save();g.globalAlpha=.3;g.translate(112,118);g.rotate(-.2*k);px(g,-BDW*sc/2+3,-BDW*sc/2+5,BDW*sc,BDW*sc,'#241410');g.restore();
  g.save();g.translate(112+sh,112+k*4-up);g.rotate(-.2*k);g.scale(sc,sc*(Math.abs(cs)<.04?.04:cs));const H=BDW/2;
  if(back){px(g,-H,-H,BDW,BDW,'#4a2c20');px(g,-H+3,-H+3,BDW-6,BDW-6,v.k==='o'?'#b98348':'#7a4c34');for(let i=0;i<16;i++)px(g,-H+10+(i*61)%120,-H+12+i*13,50+i%4*12,2,v.k==='o'?'#a87440':'#6c422c');for(const [x,y] of [[-1,-1],[1,-1],[-1,1],[1,1]]){px(g,x*(H-22)-9,y*(H-22)-9,18,18,'#4a2c20');px(g,x*(H-22)-7,y*(H-22)-7,14,14,'#8a5a3c');px(g,x*(H-22)-7,y*(H-22)-7,14,3,'#b07a54')}}
  else{px(g,-H,-H,BDW,BDW,v.k==='o'?'#8a5a34':'#4a2c20');px(g,-H+2,-H+2,BDW-4,BDW-4,v.k==='o'?'#dda863':'#8a5638');if(v.k==='o')for(let i=0;i<15;i++){px(g,OMX-H+i*OMC,OMX-H,1,OMC*14+1,'#7a4c28');px(g,OMX-H,OMX-H+i*OMC,OMC*14+1,1,'#7a4c28')}else for(let i=0;i<64;i++)px(g,CHX-H+i%8*CHC,CHX-H+(i>>3)*CHC,CHC,CHC,(i%8+(i>>3))%2?'#a8714c':'#f0d8ae')}g.restore();
  for(const o of L.sort((a,b)=>a.y-b.y)){g.globalAlpha=.28;for(let j=-2;j<=2;j++)px(g,o.x-6+Math.abs(j),o.y+(v.k==='o'?5:6)+j,12-Math.abs(j)*2,1,'#1a0c08');g.globalAlpha=1;if(v.k==='o'){g.save();g.translate(Math.round(o.x),Math.round(o.y-o.z));bdStone(g,0,0,o.s,.999);g.restore()}else{g.save();g.translate(Math.round(o.x),Math.round(o.y-o.z));g.rotate(o.a);g.drawImage(bdPiece(o.s),-8,-9);g.restore()}}
  if(T>.2&&T<2.1){const p=clamp((T-.2)/.18,0,1),z=Math.round(30*(p<1?.5+p*.7:1+Math.max(0,.2-(T-.38))));g.globalAlpha=clamp((2.1-T)/.3,0,1);g.save();g.translate(112+Math.sin(T*50)*Math.max(0,1-T)*4,54);g.rotate(-.08);g.font=`bold ${z}px Galmuri11,sans-serif`;g.textAlign='center';for(const [a,b] of [[-2,0],[2,0],[0,-2],[0,2],[2,2],[-2,-2],[2,-2],[-2,2]]){g.fillStyle='#3a1420';g.fillText('와르르!',a,b)}g.fillStyle='#ffe066';g.fillText('와르르!',0,0);g.restore();g.globalAlpha=1}}
let bdView=null;function bdDraw(){const c=$('bdC'),v=bdView;if(!c||!v)return;const g=c.getContext('2d'),q=v.q,fl=v.fl;g.setTransform(3,0,0,3,0,0);g.imageSmoothingEnabled=false;
  if(v.f){if(!bdFl.has(v.id))bdFl.set(v.id,0);const t=Date.now()-bdFl.get(v.id);bdFlDraw(g,v,t);if(t<BDFT&&!bdFlR)bdFlR=requestAnimationFrame(()=>{bdFlR=0;bdDraw()});return}
  if(v.k==='o'){px(g,0,0,BDW,BDW,'#8a5a34');px(g,2,2,BDW-4,BDW-4,'#dda863');for(let i=0;i<46;i++)px(g,4+(i*61)%180,4+(i*37)%214,14+i%5*6,1,i%2?'#d29a54':'#e6b674');for(let i=0;i<15;i++){px(g,OMX+i*OMC,OMX,1,OMC*14+1,'#7a4c28');px(g,OMX,OMX+i*OMC,OMC*14+1,1,'#7a4c28')}for(const [x,y] of [[3,3],[11,3],[7,7],[3,11],[11,11]])px(g,OMX+x*OMC-1,OMX+y*OMC-1,3,3,'#5e381c');
    const P_=i=>[OMX+i%15*OMC,OMX+(i/15|0)*OMC];q.b.forEach((s,i)=>s&&bdStone(g,...P_(i),s));const l=q.L.at(-1);if(l!==undefined){const [x,y]=P_(l);px(g,x-1,y-1,3,3,'#ff5a64')}if(q.over?.line)for(const i of q.over.line){const [x,y]=P_(i);g.strokeStyle='#ff5a64';g.lineWidth=1.5;g.strokeRect(x-6.5,y-6.5,14,14)}
    const h=bdHov>=0?bdHov:bdCur;if(v.my&&h>=0&&!q.b[h]){const [x,y]=P_(h);if(om33(q.b,h,q.t+1)){for(let i=-4;i<=4;i++){px(g,x+i,y+i,2,1,'#d8434c');px(g,x+i,y-i,2,1,'#d8434c')}}else bdStone(g,x,y,q.t+1,.55)}}
  else{px(g,0,0,BDW,BDW,'#4a2c20');px(g,2,2,BDW-4,BDW-4,'#8a5638');const P_=i=>{const j=fl?63-i:i;return[CHX+j%8*CHC,CHX+(j>>3)*CHC]},l=q.L.at(-1)||[],M=bdSel>=0&&v.my?v.mv.filter(m=>m[0]===bdSel).map(m=>m[1]):[];
    for(let i=0;i<64;i++){const [x,y]=P_(i),d=(i%8+(i>>3))%2;px(g,x,y,CHC,CHC,d?'#a8714c':'#f0d8ae');if(l.includes(i))px(g,x,y,CHC,CHC,d?'#c9a244':'#f6dc7a');if(i===bdSel)px(g,x,y,CHC,CHC,'#8fc48a');if(q.chk&&q.b[i]===(q.t?'k':'K'))px(g,x,y,CHC,CHC,'#ea6a62');if(q.b[i]!=='.')g.drawImage(bdPiece(q.b[i]),x+5,y+4);if(M.includes(i)){if(q.b[i]!=='.'){g.strokeStyle='#3f9a5a';g.lineWidth=2;g.strokeRect(x+1,y+1,CHC-2,CHC-2)}else for(let j=-3;j<=3;j++){const k=Math.round(Math.sqrt(11-j*j));px(g,x+13-k,y+13+j,k*2+1,1,'#4fa868')}}if(i===bdCur){g.strokeStyle='#ffffff';g.lineWidth=1;g.strokeRect(x+1.5,y+1.5,CHC-3,CHC-3)}}}}
const bdAt=e=>{const c=$('bdC'),r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*BDW,y=(e.clientY-r.top)/r.height*BDW;if(bdView.k==='o'){const X=Math.round((x-OMX)/OMC),Y=Math.round((y-OMX)/OMC);return omIn(X,Y)?Y*15+X:-1}const X=Math.floor((x-CHX)/CHC),Y=Math.floor((y-CHX)/CHC);if(X<0||Y<0||X>7||Y>7)return -1;const i=Y*8+X;return bdView.fl?63-i:i};
const BDT={p:'폰: 앞으로 한 칸, 처음엔 두 칸. 잡을 때는 대각선으로 가요.',r:'룩: 가로세로로 멀리 가요.',n:'나이트: L자로 뛰고, 다른 말을 넘어가요.',b:'비숍: 대각선으로 멀리 가요.',q:'퀸: 가로세로와 대각선으로 멀리 가요.',k:'킹: 어느 쪽이든 한 칸. 잡히면 져요.'};
function bdTap(i,touch){const v=bdView;if(i<0||!v?.my||bdPrE)return;const q=v.q;if(v.k==='o'){if(q.b[i])return;if(om33(q.b,i,q.t+1)){bdHov=touch?i:bdHov;bdDraw();return toast('쌍삼 자리예요. 열린 삼을 한꺼번에 둘 만들 수는 없어요')}if(touch&&bdHov!==i){bdHov=i;return bdUI()}return bdMove(A64[i%15]+A64[i/15|0])}
  const M=v.mv.filter(m=>m[0]===bdSel&&m[1]===i);if(M.length>1){bdPrE=[bdSel,i];return bdUI()}if(M.length)return bdMove(A64[bdSel]+A64[i]);bdSel=q.b[i]!=='.'&&chW(q.b[i])===!q.t&&bdSel!==i?i:-1;bdUI()}

/* ---------- 화면 ---------- */
let bdKey='';function bdOpen(k){bdKey='';bdCur=-1;bdHov=bdSel=-1;bdSit();bdUI();bdNpc()}
function bdUI(){if(panel?.t!=='board')return;const B=$('pB'),mine=bdMy(),w=bdW&&bdGames().find(g=>g.id===bdW)||bdW&&bdSeenG(bdW),g=w||mine,offs_=bdOffs();if(bdW&&!w)bdW='';
  const k=JSON.stringify([g,bdW,bdOf,offs_.map(o=>[o[1],o[2]]),bdGames().map(q=>q.id),crew.map(c=>fOf(c).name),!!mine&&!!byPid(bdFoe(mine)),bdSel,bdPrE,bdHov>=0&&bdTch?bdHov:-1]);if(k===bdKey&&B.querySelector('.bdr'))return bdDraw();if(!g&&k===bdKey&&B.querySelector('.bdl'))return;bdKey=k;
  if(!g){bdView=null;return bdLobby(B,offs_,mine)}
  const q=bdQ(g.k,g.m),i=w?-1:bdSide(g),o=bdOver(g),my=!w&&!o&&q.t===i;bdView={id:g.id,f:g.f,k:g.k,q:o&&!q.over?{...q,over:o}:q,my,mv:g.k==='c'&&my?chMoves(q):[],fl:g.k==='c'&&i===1};
  let W_=B.querySelector('.bdr');if(!W_){W_=el('div','bdr');const c=el('canvas');c.id='bdC';c.width=c.height=BDW*3;c.tabIndex=0;c.setAttribute('aria-label','놀이판. 방향키로 자리를 고르고 Enter로 둡니다');
    c.onpointermove=e=>{if(e.pointerType==='mouse'){bdTch=0;const n=bdAt(e);if(n!==bdHov){bdHov=n;bdDraw()}c.style.cursor=bdView?.my?'pointer':'default'}};c.onpointerleave=e=>{if(e.pointerType==='mouse'){bdHov=-1;bdDraw()}};c.onpointerup=e=>{if(e.button)return;bdCur=-1;bdTch=e.pointerType!=='mouse';bdTap(bdAt(e),bdTch)};
    c.onkeydown=e=>{const d=KEYM[e.code],n=bdView.k==='o'?15:8,s=bdView.fl?-1:1;if(d){e.preventDefault();e.stopPropagation();if(bdCur<0)bdCur=n===15?112:bdView.fl?11:52;else{const x=clamp(bdCur%n+((d==='right')-(d==='left'))*s,0,n-1),y=clamp((bdCur/n|0)+((d==='down')-(d==='up'))*s,0,n-1);bdCur=y*n+x}bdHov=-1;bdDraw()}else if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();if(!e.repeat)bdTap(bdCur,0)}};
    c.onblur=()=>{bdCur=-1;bdDraw()};W_.append(c,el('div','bdi'));B.replaceChildren(W_)}
  const I=W_.querySelector('.bdi'),who=el('div','bdp');for(const j of [0,1]){const d=el('div',!o&&q.t===j?'on':'');const s=el('i',BDS[g.k][j]==='흑'?'bk_':'wt_');d.append(s,el('b','',bdNm(g,j)),el('small','',BDS[g.k][j]+(g.p[j]===G.pid?', 나':'')));who.append(d)}
  const f=w?'':bdNm(g,1-i),npc=g.p.includes('npc'),off=!w&&!npc&&!byPid(bdFoe(g)),t=el('p','bdt'),s=el('p','sub'),r=el('div','row');t.setAttribute('aria-live','polite');
  if(o){t.textContent=o.w<0?'비겼어요!':w?`${josa(bdNm(g,o.w),'이','가')} 이겼어요!`:o.w===i?'이겼어요!':'졌어요. 다음엔 이길 거예요.';s.textContent=g.f?w||!bdLost(g)?`${josa(bdNm(g,+g.f),'이','가')} 판을 엎어 버렸어요!`:npc?'판을 엎어 버렸어요. 차장이 말없이 하나씩 줍고 있어요.':'판을 엎어 버렸어요. 그래도 진 건 진 거예요.':o.why+'.'}
  else if(bdPrE)t.textContent='끝까지 간 폰을 무엇으로 바꿀까요?';
  else if(off){t.textContent=`${josa(f,'이','가')} 자리를 비웠어요.`;s.textContent='판은 그대로 남아 있어요. 돌아오면 이어서 둘 수 있어요.'}
  else{t.textContent=(my?'내 차례예요.':npc?'차장이 생각하고 있어요…':`${bdNm(g,q.t)}의 차례예요.`)+(q.chk?' 체크!':'');s.textContent=my&&g.k==='c'?bdSel>=0?BDT[q.b[bdSel].toLowerCase()]:'움직일 말을 누르면 갈 수 있는 칸이 보여요.':g.k==='o'?my&&bdTch&&bdHov>=0?'같은 자리를 한 번 더 누르면 놓여요.':'먼저 다섯을 나란히 놓으면 이겨요.':''}
  if(bdPrE)for(const [z,n] of [['q','퀸'],['r','룩'],['b','비숍'],['n','나이트']])r.append(btn(n,()=>bdMove(A64[bdPrE[0]]+A64[bdPrE[1]]+z),z==='q'?'go':''));
  else if(w)r.append(btn('구경 그만하기',()=>{bdW='';bdUI()}));
  else if(o){const of=offs_.find(q=>q[3]===bdFoe(g));if(npc)r.append(btn('한 판 더',()=>bdStart(g.k,'npc','차장',1-i),'go'));else if(of)r.append(btn(`${josa(f,'과','와')} ${BDN[of[1][1]]} 한 판 더`,()=>bdTake(...of.slice(1)),'go'));else if(bdOf)r.append(el('span','sub','친구의 대답을 기다려요…'));else r.append(btn('한 판 더 신청',()=>bdOffer(g.k,bdFoe(g)),'go',off));if(!g.f&&bdLost(g))r.append(btn('판 엎기!',bdFlip,'bdflip'));r.append(btn('판 치우기',()=>{bdOf=null;bdDrop()}))}
  else{if(my&&bdTch&&bdHov>=0&&g.k==='o')r.append(btn('여기에 놓기',()=>bdTap(bdHov,0),'go'));if(npc)r.append(btn('한 수 무르기',bdUndo,'',!my||q.L.length<2));if(off||npc)r.append(btn('판 치우기',bdDrop));else r.append(btn('졌다고 하기',e=>{const b=e.currentTarget;if(b.dataset.a){g.e=String(i);g.at=Date.now();bdEnd(g);save();pushPresence(1);bdUI()}else{b.dataset.a=1;b.textContent='한 번 더 누르면 져요'}}))}
  I.replaceChildren(who,t,s,r);if(!w&&(npc||o))for(const [,q,n,pid] of offs_)if(!(o&&pid===bdFoe(g)))I.append(bdOffEl(q,n,pid));bdDraw()}
let bdTch=0;const bdSeenG=id=>{let r=null;eachF(()=>{if(F.bg?.id===id)r=F.bg});return r};
const bdOffEl=(o,n,pid)=>{const d=el('div','bdo');d.append(el('span','',`${josa(n,'이','가')} ${BDN[o[1]]} 상대를 기다려요.`),btn('상대하기',()=>bdTake(o,n,pid),'go'));return d};
function bdLobby(B,O_,mine){const W_=el('div','bdl'),card=(k,d)=>{const c=el('div','bdk'),v=el('canvas');v.width=72;v.height=72;const g=v.getContext('2d');if(k==='o'){px(g,0,0,72,72,'#dda863');for(let i=0;i<5;i++){px(g,8+i*14,0,1,72,'#7a4c28');px(g,0,8+i*14,72,1,'#7a4c28')}for(const [x,y,c] of [[1,3,1],[2,2,1],[3,1,1],[2,3,2],[3,2,2],[1,1,2]])bdStone(g,8+x*14,8+y*14,c)}else{for(let i=0;i<9;i++)px(g,i%3*24,(i/3|0)*24,24,24,i%2?'#a8714c':'#f0d8ae');['q',,'n',,'K',,'P',,'R'].forEach((p,i)=>p&&g.drawImage(bdPiece(p),i%3*24+4,(i/3|0)*24+3))}
    const t=el('div');t.append(el('b','',BDN[k]),el('p','sub',d));const rc=G.bdr?.[k];if(rc)t.append(el('p','sub',`친구와 둔 기록: ${rc[0]}승 ${rc[1]}무 ${rc[2]}패`));const r=el('div','row');const wait_=bdOf&&bdOf[1]===k;
    r.append(wait_?btn('기다리기 그만두기',()=>{bdOf=null;pushPresence(1);bdUI()}):btn('친구 상대 찾기',()=>bdOffer(k),'go',!crew.length||!!bdLive()&&!bdLive().p.includes('npc')),btn('차장과 두기',()=>{bdStart(k,'npc','차장')},'',!!bdLive()));t.append(r);c.append(v,t);return c};
  for(const [,o,n,pid] of O_)W_.append(bdOffEl(o,n,pid));
  if(bdOf)W_.append(el('p','bdw',`${BDN[bdOf[1]]} 상대를 기다리는 중이에요. 이 창을 닫고 돌아다녀도 친구가 받으면 알려 드려요.`));
  for(const g of bdGames()){const d=el('div','bdo');d.append(el('span','',`${josa(bdNm(g,0),'과','와')} ${josa(bdNm(g,1),'이','가')} ${josa(BDN[g.k],'을','를')} 두고 있어요.`),btn('구경하기',()=>{bdW=g.id;bdKey='';bdUI()}));W_.append(d)}
  W_.append(card('o','먼저 다섯을 나란히 놓으면 이겨요. 열린 삼을 둘 만드는 쌍삼은 안 돼요.'),card('c','상대의 킹을 잡으면 이겨요. 말을 누르면 갈 수 있는 칸을 보여 줘요.'));if(!crew.length)W_.append(el('p','sub','친구가 타면 함께 둘 수 있어요. 혼자일 때는 차장이 상대해 줘요.'));B.replaceChildren(W_)}

/* ---------- 침대칸의 탁자 ---------- */
Object.assign(PT,{board:'체스와 오목'});XUI.board=bdOpen;
const BDST=[[217,1],[287,-1]];
function bdSit(){if(panel?.t!=='board'||G.room!=='cabin'||P.sit?.bd)return;const g=bdLive(),busy=x=>someF(()=>here()&&live().st&&Math.abs(F.x-x)<9&&Math.abs(F.y-216)<12),a=g?bdSide(g):P.x>252?1:0,s=[a,1-a].find(i=>!busy(BDST[i][0]));if(s===undefined)return;P.go=null;P.sit={o:'놀이판 의자',at:Date.now(),room:'cabin',back:237,bd:1};P.x=BDST[s][0];P.y=216;P.face=BDST[s][1];pushPresence(1)}
{const base=close_;close_=function(){const b=panel?.t==='board';if(b){standUp();bdW='';bdTch=0}base()}}
ACT.bdgame=o=>{const g=bdMy(),L=bdGames()[0];return[[g&&!bdOver(g)?`두던 ${josa(BDN[g.k],'을','를')} 이어서 둔다`:'체스나 오목을 둔다',()=>open_('board')],...(L?[[`${josa(bdNm(L,0),'과','와')} ${bdNm(L,1)}의 ${josa(BDN[L.k],'을','를')} 구경한다`,()=>{open_('board');bdW=L.id;bdKey='';bdUI()}]]:[]),['살펴본다',tell('놀이판 탁자','한쪽은 체스판, 뒤집으면 오목판. 친구가 없으면 차장이 상대해 준다.',2)]]};
DRAW.gtable=(g,o)=>{px(g,3,14,4,19,'#5b3a26');px(g,37,14,4,19,'#5b3a26');px(g,4,14,1,19,'#8a5c3c');px(g,38,14,1,19,'#8a5c3c');px(g,7,24,30,2,'#5b3a26');px(g,0,0,44,13,'#7a5136');px(g,1,0,42,12,'#9a6a44');px(g,0,13,44,3,'#5b3a26');px(g,0,13,44,1,GOLD);
  let q=bdMy();if(!q)eachF(()=>{if(!q&&F.bg)q=F.bg});const s=q&&bdQ(q.k,q.m);if(q?.f){g.save();g.translate(24,3);g.rotate(-.22);px(g,-13,-5,26,13,'#4a2c20');px(g,-12,-5,24,12,q.k==='o'?'#b98348':'#7a4c34');for(const [x,y] of [[-11,-4],[8,-4],[-11,4],[8,4]])px(g,x,y,3,2,'#8a5a3c');g.restore();const r=rng(23);for(let i=0;i<24;i++){const x=Math.round(-14+r()*70),y=i%4?Math.round(19+r()*20):Math.round(r()*9),c=q.k==='o'?i%2?['#20203a','#8a8ab4']:['#fffaf0','#ffffff']:i%2?['#4a4a78','#7c7cb0']:['#fff6e2','#ffffff'];if(i%4||x>1&&x<40){px(g,x,y+2,3,1,'rgba(20,10,20,.4)');px(g,x,y,q.k==='o'?2:3,2,c[0]);px(g,x,y,1,1,c[1])}}}
  else if(q?.k==='o'){px(g,9,-1,26,13,'#8a5a34');px(g,10,-1,24,12,'#dda863');for(let i=0;i<5;i++)px(g,10,1+i*2,24,1,'#cf9750');s.b.forEach((v,i)=>v&&px(g,11+i%15*1.5,-1+(i/15|0)*.78,2,1,v===1?'#20203a':'#ffffff'));px(g,2,3,5,5,'#5b3a26');px(g,3,3,3,3,'#2c2c44');px(g,37,3,5,5,'#5b3a26');px(g,38,3,3,3,'#fffaf0')}
  else{px(g,9,-1,26,13,'#4a2c20');for(let y=0;y<4;y++)for(let x=0;x<8;x++)px(g,10+x*3,y*3-1,3,3,(x+y)%2?'#a8714c':'#f0d8ae');const b=s?.b||[...CH0];for(let i=0;i<64;i++)if(b[i]!=='.'){const x=10+i%8*3,y=-3+(i>>3)*1.5|0,w=chW(b[i]),t=/[pP]/.test(b[i])?2:3;px(g,x+1,y+3-t,1,t,w?'#ffffff':'#24243e');px(g,x,y+2,2,1,w?'#e8d6b8':'#3c3c60')}}};
{const L=FIX.cabin,i=L.findIndex(o=>o.t==='cushion');L.splice(i,1,O('chair','놀이판 의자','놀이판 앞자리.',202,193,24,37,{act:'bdgame',f:1}),O('gtable','놀이판 탁자','체스판과 오목판이 놓인 탁자.',230,198,44,33,{act:'bdgame'}),O('chair','놀이판 의자','맞은편 자리.',278,193,24,37,{act:'bdgame',f:-1}))}
Object.assign(MC,{gtable:'#dda863'});
