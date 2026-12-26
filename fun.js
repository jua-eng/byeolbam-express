/* ===== 손에 드는 등불, 별숲마을 놀거리, 별빛 채집, 도박칸 돌림판 ===== */

/* ---------- 등불: 걸으면 흔들리고 주변을 비춘다 ---------- */
Object.assign(LAMPS,{lampc:{cost:12,c:'#ffb45c'},lampr:{cost:18,c:'#ffd9a0'},lampl:{cost:18,c:'#ff9ab8'},lampf:{cost:18,c:'#ffc060'}});
Object.assign(ITEMS,{lampc:['청사초롱','등불마을의 등불. 손에 들면 흔들리며 주변을 비춘다'],lampr:['토끼 등불','등불마을의 등불. 귀가 쫑긋한 토끼 모양'],lampl:['연꽃 등불','등불마을의 등불. 분홍 꽃잎이 은은하게 빛난다'],lampf:['물고기 등불','등불마을의 등불. 꼬리를 살랑이는 금붕어 모양']});
Object.assign(ICON,{lampc:['...nn...','..nnnn..','.rrrrrr.','.roooor.','.oyyyyo.','.bboobb.','.bbbbbb.','...rr...'],lampr:['.w...w..','.ww.ww..','.wpwpw..','.yyyyyy.','yykyykyy','yyyppyyy','.yyyyyy.','..yyyy..'],lampl:['...pp...','.p.pp.p.','ppwppwpp','pwyyyywp','ppyyyypp','.pppppp.','..GGGG..','........'],lampf:['........','.oooo..o','oyyyyoo.','kyyyyyoo','oyyyyoo.','.oooo..o','........','........']});
const LSW=new Map();
/* 등을 매단 끈이 흔들리는 각도. 사람마다 따로 센다 */
function lampA(id,x,f,t){let s=LSW.get(id);if(!s||t-s.t>400){LSW.set(id,s={x,v:0,a:0,w:0,t});return 0}const dt=Math.min(.05,(t-s.t)/1000);if(dt<=0)return s.a;const v=clamp((x-s.x)/dt,-140,140);s.w+=(-s.a*46-s.w*2.6-(v-s.v)*.055)*dt*1.6+(v?Math.sin(t/95)*Math.abs(v)*.012:Math.sin(t/800+x)*.004);s.a=clamp(s.a+s.w*dt*1.6,-1.05,1.05);s.v=v;s.x=x;s.t=t;return s.a}
const lampTip=(x,y,f)=>[x+f*19,y-25];
function lampBody(g,k,t){const p=(x,y,w,h,c)=>px(g,x,y,w,h,c);p(0,0,1,5,'#e9dcc0');
  if(k==='lampc'){p(-3,4,7,2,'#5b3a26');p(-5,6,11,1,'#8a2a38');p(-5,7,11,5,'#e0484f');p(-5,12,11,5,'#3f62b0');for(const x of [-3,0,3])p(x,7,1,10,'rgba(255,240,190,.45)');p(-2,8,5,8,'#ffe9a8');p(-1,9,3,6,'#fffbe0');p(-5,17,11,1,'#22386e');p(-2,18,5,1,'#5b3a26');p(-1,19,1,4,'#e0484f');p(1,19,1,3,'#ecc568')}
  else if(k==='lampr'){for(const x of [-4,2]){p(x,3,3,7,'#e8b9a0');p(x,3,2,7,'#fff6e6');p(x+1,4,1,5,'#f7b6c6')}for(let j=0;j<11;j++){const w=Math.round(Math.sqrt(36-(j-5)**2));p(-w,9+j,w*2+1,1,j>8?'#eebf84':'#fff0cc')}p(-3,12,7,6,'#fffbe6');p(-3,13,2,2,'#5a3a30');p(2,13,2,2,'#5a3a30');p(0,15,1,1,'#e2607c');p(-5,15,2,1,'#f7a8b0');p(4,15,2,1,'#f7a8b0');p(-1,20,3,1,'#c98a4a');p(0,21,1,3,'#e2607c')}
  else if(k==='lampl'){p(-1,4,3,2,'#6fae72');for(const [x,y,w,h,c] of [[-7,10,4,5,'#e07a9c'],[4,10,4,5,'#e07a9c'],[-5,7,4,8,'#f59ab6'],[2,7,4,8,'#f59ab6'],[-2,6,5,10,'#ffc6d6']]){p(x,y+1,w,h,c);p(x+1,y,Math.max(1,w-2),1,c)}p(-2,10,5,5,'#fff3b8');p(-1,11,3,3,'#ffffff');p(-6,15,13,2,'#c85a80');p(-4,17,9,1,'#6fae72');p(0,18,1,4,'#f59ab6')}
  else{const s=Math.sin(t/220)>0?1:0;p(-6,8,12,8,'#ff9a4a');p(-5,7,10,10,'#ff9a4a');p(-4,8,8,6,'#ffd88a');p(-2,9,4,4,'#fff6d0');p(5,9+s,3,3,'#f0703a');p(7,7+s*2,3,4,'#ffb870');p(7,12-s,3,4,'#ffb870');p(-5,10,2,2,'#3a2030');p(-1,5,4,2,'#f0703a');p(0,17,3,2,'#f0703a')}}
function lampDraw(g,x,y,f,k,o,look,t){x=Math.round(x);y=Math.round(y);const a=lampA(o.pid||'me',x,f,t),[X,Y]=lampTip(x,y,f);for(let i=0;i<=16;i++)px(g,x+f*(9+i*.65),y-9-i,2,1,i%5===4?'#ecc568':'#7a5136');g.save();g.translate(X,Y);g.rotate(a);if(f<0)g.scale(-1,1);lampBody(g,k,t);g.restore();px(g,x+f*10-2,y-13,4,4,SKINS[look.s]?.[1]||'#ffe3d0')}
function lampGlow(g,p,k,t){const [X,Y]=lampTip(p.x,p.y,p_f(p)),c=LAMPS[k].c;glow(g,X,Y+12,58,c,.13+Math.sin(t/260)*.015);glow(g,X,Y+12,18,c,.1)}

/* ---------- 별숲마을: 버섯 트램펄린, 노래하는 버섯길, 별빛 숲 ---------- */
const TRX=[132,186,240],TRY=404,TRW=196,SMX=Array.from({length:8},(_,i)=>70+i*36),SMY=454,SMC=['#e8606a','#f09a4a','#f0cc50','#7cc46a','#5cbcc0','#6a90e0','#9a7ad8','#e88ab8'];
{const base=villageObjs;villageObjs=k=>{const a=base(k),O_=(t,n,d,x,y,w,h,e)=>a.push({t,n,d,x,y,w,h,k,...e});if(k===3){
  const sp=a.find(o=>o.t==='spec');sp.x=302;sp.y=352;
  O_('fgrove','별빛 숲 어귀','깜깜한 덤불 안쪽에서 작은 불빛이 끔뻑인다.',26,348,60,46,{act:'fgrove',dep:14});
  TRX.forEach((x,i)=>O_('tramp','통통 버섯','올라서면 통통 튀어 오르는 커다란 버섯. 공중에서 재주를 넘을 수 있다.',x-20,TRY-20,40,26,{act:'tramp',i,soft:1}));
  SMX.forEach((x,i)=>O_('singm','노래하는 버섯','밟고 지나가면 소리가 난다. 여덟 개가 한 음계다.',x-9,SMY-10,18,12,{act:'singm',i,soft:1}))}return a}}
Object.assign(MC,{hammock:'#d9a066',fgrove:'#e2f08c',tramp:'#e8606a',singm:'#f0cc50'});
/* 두 나무 사이에 매단 밤하늘 해먹. 안쪽 천, 베개, 바깥 천 차례로 그려서 베개가 폭 안긴다. 단에는 방울이 달려 바람에 흔들린다 */
const HMT=0;
/* 해먹 베개: 네 귀가 살짝 나온 폭신한 쿠션이 천의 기울기를 따라 눕는다. 테두리 끈, 눌린 주름, 별과 달 자수 */
let hmP=null;function hmPil(){if(hmP)return hmP;const W=32,H=26,c=hmP=mkc(W,H),g=c.getContext('2d'),A=.2,C=Math.cos(A),S=Math.sin(A),a=10.6,b=6.9,
  uv=(x,y)=>{const X=x+.5-W/2,Y=y+.5-H/2;return[X*C+Y*S,-X*S+Y*C]},
  in_=(x,y,m=0)=>{const [u,v]=uv(x,y);return(Math.abs(u)/(a-m))**3.4+(Math.abs(v)/(b-m))**3.4<=1};
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(!in_(x,y)){if(in_(x-1,y)||in_(x+1,y)||in_(x,y-1)||in_(x,y+1))px(g,x,y,1,1,'#3a3f6c');continue}const [u,v]=uv(x,y);if(!in_(x,y,1)){px(g,x,y,1,1,v+u*.25>1?'#c9a4b4':'#fff3e2');continue}
    const l=-v/b*.8-u/a*.3+(((x*7+y*13)%5)-2)*.03;let k=l>.5?'#dfe6ff':l>.02?'#c3cef8':l>-.5?'#a5b2ea':'#8794d4';
    // 귀퉁이에서 가운데로 모이는 주름
    const p=Math.abs(u)/a,q=Math.abs(v)/b;if(p>.6&&p<.84&&Math.abs(p-q-.08)<.07)k=v<0?'#a5b2ea':'#7683c4';px(g,x,y,1,1,k)}
  const M='#fff0a8',D='#e6c46a';rowsAt(g,W/2-5,H/2-4,['..mm..','.mm...','mm....','mm...m','mmmmmm','.dmmd.'],{m:M,d:D});px(g,W/2+3,H/2-3,1,3,M);px(g,W/2+2,H/2-2,3,1,M);return c}
DRAW.hammock=(g,o,t)=>{const s=Math.sin(t/1100)*1.6,Y=i=>19+Math.sin(i/84*Math.PI)*11+s*Math.sin(i/84*Math.PI);ell(g,50,45,38,3,'rgba(10,16,24,.28)');
  for(const x of [2,98]){g.save();g.translate(x-15,-11);DRAW.tree(g,{k:3,alt:HMT,x:x+477},t);g.restore();px(g,x-3,19,7,7,'#2c2f5a');for(const y of [20,22,24])px(g,x-3,y,7,1,y===22?'#c9b4c4':'#fff3e2')}
  for(const [d,c] of [[-4,'#c9b4c4'],[1,'#fff3e2'],[7,'#c9b4c4']])for(let i=0;i<=26;i++)for(const s of [0,1]){const u=i/26;px(g,s?94-u*13:4+u*14,21+(Y(12)+d-21)*u,1,1,c)}
  const LN='#2c2f5a',C=['#8f9ce6','#6f7cce','#5a66b6','#4a549c'],W='#fff3e2',X=i=>8+i;
  // 안쪽 천
  for(let i=12;i<73;i++){const y=Math.round(Y(i)),d=Math.round(5*Math.sin((i-12)/60*Math.PI)**.6);px(g,X(i),y-4-d,1,1,LN);px(g,X(i),y-3-d,1,1,'#c9d2f6');px(g,X(i),y-2-d,1,d+2,i%6<3?'#3f4788':'#454e94')}
  g.drawImage(hmPil(),17,Math.round(Y(23))-19);
  // 바깥 천: 단, 누빔 줄, 아래 그늘
  for(let i=12;i<73;i++){const y=Math.round(Y(i)),e=i<14||i>70;px(g,X(i),y-4,1,1,LN);px(g,X(i),y-3,1,2,W);px(g,X(i),y-1,1,1,'#d9b9c4');px(g,X(i),y,1,9,C[1]);px(g,X(i),y,1,1,C[2]);px(g,X(i),y+1,1,2,C[0]);px(g,X(i),y+6,1,3,C[2]);const q=(i-12)%12,v=q<6?q:12-q;px(g,X(i),y+1+v,1,1,C[v>4?3:2]);if(e)px(g,X(i),y,1,9,C[3]);
    // 물결 모양 레이스 단
    const h=(i-12)%6,L=h===0||h===5?1:h===1||h===4?2:3;px(g,X(i),y+9,1,L,W);px(g,X(i),y+9,1,1,'#d9b9c4');px(g,X(i),y+9+L,1,1,LN)}
  // 달과 별 자수
  const M='#fff0a8',at=i=>Math.round(Y(i));rowsAt(g,X(39),at(42)+1,['..mm..','.mm...','mm....','mm...m','mmmmmm','.dmmd.'],{m:M,d:'#e6c46a'});for(const [i,k] of [[24,1],[32,0],[52,0],[59,1],[67,0]]){const y=at(i)+(k?4:3);px(g,X(i),y,1,1,M);if(k){px(g,X(i)-1,y,3,1,M);px(g,X(i),y-1,1,3,M)}}
  // 나무 막대와 매듭
  for(const i of [11,72]){const y=Math.round(Y(i));px(g,X(i)-1,y-7,4,20,LN);px(g,X(i),y-6,2,18,'#c08a58');px(g,X(i),y-6,1,18,'#e0b07c');for(const q of [-7,11]){px(g,X(i)-1,y+q,4,3,LN);px(g,X(i),y+q,2,2,W)}}
  // 방울
  for(let i=18;i<70;i+=12){const w=Math.round(Math.sin(t/620+i)*.9),y=Math.round(Y(i))+13,c=(i-18)/12%2?'#ffc4d4':M;px(g,X(i),y-4,1,5,W);px(g,X(i)-1+w,y+1,3,5,LN);px(g,X(i)-2+w,y+2,5,3,LN);px(g,X(i)-1+w,y+2,3,3,c);px(g,X(i)-1+w,y+2,1,1,'#ffffff')}};
DRAW.fgrove=(g,o,t)=>{for(const [x,y,r,c] of [[14,24,15,'#1d4538'],[44,22,17,'#1d4538'],[29,16,17,'#245243'],[10,34,11,'#2c6350'],[50,34,11,'#2c6350']])for(let j=-r;j<=r;j++){const w=Math.sqrt(r*r-j*j);px(g,x-w,y+j,w*2,1,j<-r*.4?mix(c,'#8fd0a0',.18):c)}for(let i=0;i<34;i++)px(g,(i*23)%58,4+(i*17)%36,2,1,i%3?'#3a7a5e':'#17382e');for(let j=0;j<24;j++){const w=Math.sqrt(1-((24-j)/25)**2)*13;px(g,29-w,22+j,w*2,1,'#0c1c1c')}
  for(let i=0;i<9;i++){const a=Math.max(0,Math.sin(t/(420+i*37)+i*2.1)),x=29+Math.cos(i*2.4+t/1900)*(i%2?9:23),y=28+Math.sin(i*1.7+t/1500)*(i%2?10:18);if(a<.05)continue;px(g,x-1,y-1,4,4,`rgba(226,240,140,${a*.25})`);px(g,x,y,2,2,`rgba(244,250,150,${a})`)}px(g,20,45,18,2,'#5b4a36')};
const capAt=(g,x,y,w,h,c,sq=0)=>{const H=h-sq,d=mix(c,'#3a1020',.35),l=mix(c,'#ffffff',.35);for(let j=0;j<H;j++){const q=1-(H-j)/(H+.5),k=Math.round(Math.sqrt(Math.max(0,1-(1-q)**2))*w/2)+sq;px(g,x-k,y-H+j,k*2,1,j>H-3?d:c);if(j<H*.5)px(g,x-k*.7,y-H+j,k*.5,1,l)}};
let trHit={};
DRAW.tramp=(g,o,t)=>{const n=performance.now()-(trHit[o.i]||-1e4),sq=n<260?Math.round(Math.sin(n/260*Math.PI)*5):0;px(g,13,12,14,13,'#f1e4cc');px(g,13,12,3,13,'#fffaf0');px(g,23,12,4,13,'#cdbb9c');px(g,8,14,24,2,'#d8c4a4');capAt(g,20,16,38,17,['#d84a50','#7a62c8','#3fa090'][o.i%3],sq);for(const [x,y] of [[9,8],[18,3],[27,8],[21,10]])px(g,x,y+sq,5,3,'#fff6e8');px(g,10,25,20,2,'#35594a')};
const smHit=[];
DRAW.singm=(g,o,t)=>{const n=performance.now()-(smHit[o.i]||-1e4),q=n<500?1-n/500:0,c=SMC[o.i];if(q)glow(g,9,6,26,c,q*.8);px(g,7,6,4,6,'#f1e4cc');capAt(g,9,8,17,9,q?mix(c,'#ffffff',q*.5):c,q>.6?2:0);px(g,5,3,2,1,'#ffffff');px(g,11,4,2,1,'#ffffff')};
ACT.singm=o=>[['버섯을 톡 두드린다',()=>smRing(o.i)],['살펴본다',tell(o.n,o.d)]];
function smRing(i,far){smHit[i]=performance.now();bell(hz(SCALE[i]+7),0,far?.06:.1,1.1);puff(SMX[i],SMY-8,SMC[i],4)}
const smLast=new Map();
STEPS.push(()=>{if(G.room!=='st'||line().k!==3){smLast.clear();return}const go_=(id,x,y,up)=>{const i=up||Math.abs(y-SMY)>8?-1:SMX.findIndex(q=>Math.abs(q-x)<9),was=smLast.get(id);if(i!==was){smLast.set(id,i);if(i>=0&&was!==undefined)smRing(i,id!=='me')}};go_('me',P.x,P.y);eachF(()=>{if(Fpos&&F.room==='st')go_(F.pid,Fpos.x,Fpos.y)});for(const q of ghosts())if(q.room==='st')go_(q.o.pid,q.x,q.y)});
/* 통통 버섯: 공중에서 재주를 넘는다. 많이 돌수록 높이 뛰지만, 덜 돈 채로 내려앉으면 넘어진다 */
const TRMAX=96,TRFL=360,trDur=h=>420+h*7,frTr=new Map();
const trUp=q=>{if(!q)return 0;const u=((performance.now()-q.at)/trDur(q.h))%1;return Math.max(1,4*q.h*u*(1-u))};
const trFlip=q=>{const u=q?.fa?(performance.now()-q.fa)/TRFL:1;return u<1?u||.001:0};
const trOf=(pid,a)=>{if(!Array.isArray(a)){frTr.delete(pid);return null}const n=num(a[2],0,1e9),h=num(a[1],8,TRMAX,24),z=num(a[3],0,1e9)|0,c=frTr.get(pid);if(c&&z!==c.z){c.z=z;c.fa=performance.now()}if(c&&c.n===n)return c;const i=num(a[0],0,2)|0;trHit[i]=performance.now();const q={i,h,n,z,fa:c?.fa||0,at:performance.now()};frTr.set(pid,q);return q};
function flipDraw(g,sp,x,y,f,t,u){g.save();g.translate(Math.round(x),Math.round(y)-20);g.rotate(f*u*TAU);drawChar(g,sp,0,20,f,t,{noShadow:1});g.restore()}
JT[3]=['한 바퀴!','#7be0a8'];JT[4]=['두 바퀴!!','#ffd36b'];JT[5]=['세 바퀴!!!','#ff9ad0'];JT[6]=['꽈당!','#ff9aa8'];
ACT.tramp=o=>[['버섯 위로 올라간다',()=>{if(!playable())return;standUp();P.fish=P.go=null;P.x=TRX[o.i];P.y=TRY-10;P.tr={i:o.i,h:30,n:1,at:performance.now(),cb:0,z:0,sp:0};bell(hz(4),0,.08,.25);log('통통 버섯에 올라섰다. 공중에서 E를 누르면 재주를 넘는다. 한 번에 많이 돌수록 높이 뛰지만, 덜 돈 채로 내려앉으면 넘어진다.');toast('공중에서 E로 재주넘기! 움직이면 내려와요');pushPresence(1);renderUI()}],['살펴본다',tell(o.n,o.d)]];
function trOff(){if(!P.tr)return;P.tr=null;P.y=TRY+16;puff(P.x,P.y,'#e8d8c0',8);pushPresence(1);renderUI()}
/* 도는 중에 한 번 더 누르면 이어서 돈다 */
function trPress(){const q=P.tr,n=performance.now();if(!q||n-q.at<60)return;const u=n-(q.fa||0);if(u<TRFL){if(u>TRFL*.45)q.more=1;return}trSpin(q,n)}
function trSpin(q,n){q.fa=n;q.z++;q.sp++;q.more=0;bell(hz(9+q.sp*3),0,.07,.18);pushPresence(1)}
STEPS.push(()=>{const q=P.tr;if(!q)return;if(G.room!=='st'||line().k!==3){P.tr=null;return}P.x=TRX[q.i];P.y=TRY-10;const n=performance.now(),land=n-q.at>=trDur(q.h),u=(n-(q.fa||0))/TRFL;if(!land){if(q.more&&u>=1)trSpin(q,n);return}
  // 거의 다 돌았으면(80%) 봐준다
  const bad=q.sp&&u<.8,c=bad?0:Math.min(3,q.sp),at=()=>P.tr&&{x:P.x,y:P.y-trUp(P.tr)};if(q.sp)judge(at,bad?6:2+c,0);
  if(bad){q.h=Math.max(24,q.h*.55);q.cb=0;clack(.6);puff(P.x,TRY-14,'#cfd8f0',10)}else if(c){q.h=Math.min(TRMAX,q.h+7*c);const was=q.cb;q.cb+=c;puff(P.x,TRY-14,'#ffe58a',4+c*3);if(Math.floor(q.cb/12)>Math.floor(was/12)){G.won++;feel(0,6);toast(`넘어지지 않고 ${q.cb}바퀴! 은화 +1`);save()}}else q.h=q.h<44?q.h+4:q.h>52?q.h*.94:q.h;
  q.fa=0;q.sp=q.more=0;q.at=n;q.n++;trHit[q.i]=n;bell(hz(SCALE[Math.min(7,Math.floor(q.h/13))]+(c?7:0)),0,c?.09:.04,.4);pushPresence(1)});
PUBS.push(()=>({tr:P.tr?[P.tr.i,Math.round(P.tr.h),P.tr.n,P.tr.z]:null}));
MENUS.push(m=>P.tr?[['재주를 넘는다 (E)',trPress],['버섯에서 내려온다',trOff]]:m);

/* ---------- 별빛 채집 ---------- */
PT.fire='별빛 채집';ICON.fly1=['...yy...','...yy...','yyywwyyy','.yywwyy.','..yyyy..','.yyyyyy.','.yy..yy.','........'];
const FFSEC=30,FFJAR=12;let ff=null;
ACT.fgrove=o=>[['별빛을 찾으러 들어간다',()=>open_('fire')],['살펴본다',tell(o.n,o.d,2)]];
XUI.fire=()=>{ff={st:'ready',n:0,at:0,L:[],fx:[],mx:SPW/2,my:70};ffUI()};
function ffUI(){const B=$('pB'),w=el('div','sg'),h=el('div','sgh'),c=el('canvas'),v=el('div','sgv'),f=el('div','sgf');c.width=SPW*3;c.height=SPH*3;c.tabIndex=0;c.setAttribute('role','img');c.setAttribute('aria-label','깜깜한 숲속');ff.cv=c;ff.h=h;
  const pt=e=>{const b=c.getBoundingClientRect();ff.mx=(e.clientX-b.left)/b.width*SPW;ff.my=(e.clientY-b.top)/b.height*SPH};c.onpointermove=pt;c.onpointerdown=e=>{e.preventDefault();c.focus({preventScroll:true});pt(e);ffTap()};
  c.onkeydown=e=>{const k=KEYM[e.code];if(k){e.preventDefault();e.stopPropagation();ff.mx=clamp(ff.mx+(k==='right')*9-(k==='left')*9,4,SPW-4);ff.my=clamp(ff.my+(k==='down')*9-(k==='up')*9,4,SPH-4)}else if(e.code==='KeyE'||e.code==='Space'){e.preventDefault();e.stopPropagation();if(!e.repeat)ffTap()}};
  if(ff.st==='ready')f.append(el('p','',`숲속에서 별빛이 끔뻑인다. 불이 켜져 있는 동안 눌러서 모은다. ${FFSEC}초 동안 ${FFJAR}개를 모으면 병이 가득 찬다.`),el('p','sub','금빛 별빛은 세 개로 친다. 올빼미를 건드리면 모두 놀라 숨는다. 방향키로 옮기고 E로 모을 수도 있다.'));
  if(ff.st==='end')f.append(el('p','sgr',ff.jar?`${ff.n}개를 모았다! 별빛 병${ff.jar>1?` ${ff.jar}개`:''}을 채웠다.`:`${ff.n}개를 모았다. 병을 채우려면 ${FFJAR-ff.n}개가 더 필요했다.`),el('p','sub',ff.won?`은화 ${ff.won}닢도 받았다. 병은 가방에서 꺼내 들면 주변이 밝아진다.`:'모은 별빛은 숲으로 돌려보냈다.'),btn('한 번 더',ffStart,'go'));
  v.append(c);if(ff.st==='ready')v.append(btn('시작',ffStart,'go'));w.append(h,v,f);B.replaceChildren(w);if(!ff.run){ff.run=1;ff.t0=0;requestAnimationFrame(ffLoop)}}
const ffNew=()=>({x:14+Math.random()*(SPW-28),y:26+Math.random()*96,vx:(Math.random()-.5)*16,vy:(Math.random()-.5)*9,ph:Math.random()*2.4,g:Math.random()<.1,p:1.7+Math.random()*1.1});
const ffLit=f=>{const u=(f.ph%f.p)/f.p;return u<.12?u/.12:u<.46?1:u<.62?1-(u-.46)/.16:0};
function ffStart(){if(ff.st==='end'&&performance.now()-ff.et<500)return;Object.assign(ff,{st:'play',n:0,at:0,L:Array.from({length:9},ffNew),fx:[],out:0,owl:{x:40+R(160),y:30+R(20),at:6+R(8)},dark:0});ffUI();ff.cv.focus({preventScroll:true})}
function ffTap(){if(ff.st!=='play'||ff.dark>0)return;const o=ff.owl;if(o.on&&Math.hypot(ff.mx-o.x,ff.my-o.y)<11){ff.dark=1.8;o.on=0;o.at=ff.at+7+R(6);bell(hz(-9),0,.1,.5);bell(hz(-12),.18,.1,.6);ff.fx.push({x:o.x,y:o.y,a:0,t:'부엉!'});return}
  let b=null,d=13;for(const f of ff.L){const q=Math.hypot(f.x-ff.mx,f.y-ff.my);if(ffLit(f)>.25&&q<d){d=q;b=f}}if(!b){ff.fx.push({x:ff.mx,y:ff.my,a:0,t:''});return}
  ff.n+=b.g?3:1;ff.L.splice(ff.L.indexOf(b),1,ffNew());ff.L.at(-1).ph=ff.L.at(-1).p*.7;ff.fx.push({x:b.x,y:b.y,a:0,t:b.g?'+3':'+1',c:1});bell(hz(SCALE[ff.n%8]+12),0,.09,.7);if(ff.n>=FFJAR&&!ff.full){ff.full=1;bell(hz(19),.1,.1,1)}}
function ffEnd(){ff.st='end';ff.et=performance.now();ff.full=0;ff.jar=Math.min(2,Math.floor(ff.n/FFJAR));ff.won=Math.floor(ff.n/5);if(ff.jar){add('jar',ff.jar);G.alb.event[3]=Math.max(G.alb.event[3]||0,someF(()=>F.room==='st')?2:1);ding()}G.won+=ff.won;if(!ff.out){feel(3,8);if(someF(()=>F.room==='st'))nearUp(1)}log(ff.jar?`숲에서 별빛 ${ff.n}개를 모아 병을 채웠다.`:`숲에서 별빛 ${ff.n}개를 만났다.`);save();ffUI();renderUI();$('pB').querySelector('.go')?.focus({preventScroll:true})}
let ffBack=null;
function ffScene(){if(ffBack)return ffBack;const a=mkc(SPW,SPH),b=mkc(SPW,SPH),g=a.getContext('2d'),h=b.getContext('2d'),r=rng(41);for(let y=0;y<SPH;y++)px(g,0,y,SPW,1,mix('#0b1a30','#12302e',y/SPH));for(let i=0;i<30;i++)px(g,r()*SPW,r()*40,1,1,'#8fa0c8');
  for(let l=0;l<3;l++){const c=['#133238','#0f2a2c','#0b2022'][l];for(let i=0;i<9-l*2;i++){const x=r()*SPW,w=5+l*4+r()*4;px(g,x,0,w,SPH-14+l*4,c);px(g,x,0,1+l,SPH-14+l*4,mix(c,'#6fae9a',.14));px(g,x-4,SPH-20+l*4,w+8,8,c)}for(let i=0;i<40;i++){const x=r()*SPW,y=r()*r()*26,R_=5+r()*8;for(let j=-R_;j<R_;j+=1){const w=Math.sqrt(R_*R_-j*j);px(g,x-w,y+j,w*2,1,c)}}}
  px(g,0,118,SPW,22,'#12302a');for(let i=0;i<70;i++)px(g,r()*SPW,116+r()*8,1,4+r()*6,'#1f4a3c');
  for(const [x,s,c] of [[20,1,'#c8505a'],[206,1.3,'#8f74c8'],[150,.8,'#d8804a']]){px(h,x-2*s,122,4*s,12,'#c8bca4');for(let j=0;j<9*s;j++){const w=Math.sqrt(1-(1-j/(9*s))**2)*12*s;px(h,x-w,114+j,w*2,1,c)}px(h,x-5*s,117,3,2,'#f3e8dc');px(h,x+3*s,118,3,2,'#f3e8dc')}
  for(let i=0;i<120;i++){const x=r()*SPW,H=7+r()*16;for(let j=0;j<H;j++)px(h,x+Math.sin(j/6+i)*2,SPH-j,j<H*.6?2:1,1,i%3?'#16392f':'#1f4d3d')}
  for(const [x,y,R_] of [[-4,112,24],[246,108,28],[96,140,20]])for(let j=-R_;j<R_;j++){const w=Math.sqrt(R_*R_-j*j);px(h,x-w,y+j,w*2,1,j<-R_*.6?'#1f4d3d':'#123029')}return ffBack=[a,b]}
function ffLoop(t){if(panel?.t!=='fire'||!ff?.cv?.isConnected){if(ff)ff.run=0;return}const dt=Math.min(.05,(t-(ff.t0||t))/1000);ff.t0=t;const g=ff.cv.getContext('2d'),[A,B]=ffScene(),play=ff.st==='play';if(!ff.L.length)ff.L=Array.from({length:9},ffNew);
  if(play){ff.at+=dt;if(ff.at>=FFSEC)return ffEnd(),requestAnimationFrame(ffLoop)}ff.dark=Math.max(0,(ff.dark||0)-dt);
  for(const f of ff.L){f.ph+=dt;f.x+=f.vx*dt+Math.sin(t/500+f.p*9)*.12;f.y+=f.vy*dt+Math.cos(t/420+f.p*7)*.1;if(f.x<8||f.x>SPW-8)f.vx*=-1;if(f.y<20||f.y>126)f.vy*=-1;f.x=clamp(f.x,8,SPW-8);f.y=clamp(f.y,20,126)}
  const o=ff.owl;if(o&&play){if(!o.on&&ff.at>o.at){o.on=ff.at;o.x=30+R(180);o.y=26+R(24)}else if(o.on&&ff.at-o.on>3.4){o.on=0;o.at=ff.at+5+R(6)}}
  g.setTransform(3,0,0,3,0,0);g.imageSmoothingEnabled=false;g.drawImage(A,0,0);
  if(o?.on&&play){const b=(t%2600)<140;for(const x of [-5,5]){px(g,o.x+x-3,o.y-3,7,b?2:7,'#d8a83a');if(!b)px(g,o.x+x-1,o.y-1,3,3,'#1a1410')}px(g,o.x-1,o.y+3,2,3,'#c87a3a')}
  for(const f of ff.L){const a=ff.dark>0?0:ffLit(f),c=f.g?'#ffd75e':'#e6f58a';if(a>0){glow(g,f.x,f.y,f.g?22:16,c,a*.7);px(g,f.x-1,f.y-1,3,3,c);px(g,f.x,f.y,1,1,'#ffffff');px(g,f.x,f.y-3,1,7,c);px(g,f.x-3,f.y,7,1,c)}else px(g,f.x,f.y,2,1,'rgba(60,90,80,.55)')}
  g.drawImage(B,0,0);
  // 오른쪽 위 병에 모이는 모습
  {const X=212,Y=6;px(g,X+3,Y,14,3,'#8a5c3c');px(g,X,Y+4,20,26,'rgba(200,232,240,.22)');px(g,X,Y+4,1,26,'#cfe8ec');px(g,X+19,Y+4,1,26,'#cfe8ec');px(g,X,Y+29,20,1,'#cfe8ec');const n=Math.min(FFJAR,play||ff.st==='end'?ff.n:0);if(n)glow(g,X+10,Y+18,20,'#e2f08c',n/FFJAR*.7);for(let i=0;i<n;i++)px(g,X+3+(i*5+Math.sin(t/500+i)*2)%14,Y+27-(i*7)%20,2,2,`rgba(236,248,150,${.55+.45*Math.sin(t/260+i)})`)}
  ff.fx=ff.fx.filter(f=>(f.a+=dt)<.7);g.font='9px Galmuri11,sans-serif';g.textAlign='center';for(const f of ff.fx){g.globalAlpha=1-f.a/.7;if(f.c)for(let i=0;i<6;i++)px(g,f.x+Math.cos(i)*f.a*24,f.y+Math.sin(i)*f.a*24,2,2,'#fff6a0');else if(!f.t){g.strokeStyle='#cfe8dc';g.lineWidth=.6;g.beginPath();g.arc(f.x,f.y,3+f.a*10,0,TAU);g.stroke()}g.fillStyle='#fffbe0';g.fillText(f.t,f.x,f.y-8-f.a*12);g.globalAlpha=1}
  if(play){g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=.8;g.beginPath();g.arc(ff.mx,ff.my,7,0,TAU);g.stroke()}
  const a=play?`모은 별빛 ${ff.n}개`:`가진 별빛 병 ${G.items.jar||0}개`,b=play?`남은 시간 ${Math.ceil(FFSEC-ff.at)}초`:'';if(ff.hx!==a+b||!ff.h.firstChild){ff.hx=a+b;ff.h.replaceChildren(el('b','',a),el('span','',b))}requestAnimationFrame(ffLoop)}
EVENTS[3][0]='별빛 병';

/* ---------- 도박칸 돌림판: 스무 칸 가운데 꽝 8, 본전 6, 1.5배 4, 대성공 2 ---------- */
const WHK=[['꽝',0,'#5a6488'],['본전',1,'#5cae8c'],['1.5배',1.5,'#e8a04a'],['대성공 4배',4,'#e8505f']],WHS=[0,1,0,2,1,0,3,0,1,2,0,1,0,2,1,0,3,1,0,2],WHT=5200;
let whA={at:-1e9,from:0,to:0,i:0},whBet=2,whBusy=0,whPub=[0,0,0],whSeen=new Map();
const whAng=(t=performance.now())=>{const q=clamp((t-whA.at)/WHT,0,1);return whA.from+(whA.to-whA.from)*(1-(1-q)**3.2)};
function whSpin(i,from){const n=WHS.length,a=whAng(),b=-(i+.5+(from-.5)*.7)/n*TAU,full=TAU*6;let to=b;while(to<a+full)to+=TAU;whA={at:performance.now(),from:a,to,i,last:-1}}
function whFace(g,X,Y,r,t,big){const a=whAng(t),n=WHS.length;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const d=Math.hypot(i,j);if(d>r)continue;let c;if(d>r-(big?4:2))c='#8a5c2c';else if(d<r*.16)c='#ecd08e';else{let q=(Math.atan2(j,i)+Math.PI/2-a)/TAU;q=((q%1)+1)%1*n;const s=q|0,f=q-s;c=WHK[WHS[s]][2];if(d>r*.45&&(f<.07||f>.93)&&big)c='#fff3cf';else if(WHS[s]===3&&d>r*.6&&d<r*.75&&Math.abs(f-.5)<.2)c='#ffe58a';else if(s%2)c=mix(c,'#000000',.1)}px(g,X+i,Y+j,1,1,c)}
  for(let i=0;i<20;i++){const q=i/20*TAU,l=(Math.floor(t/220)+i)%2;px(g,X+Math.cos(q)*(r-1)-.5,Y+Math.sin(q)*(r-1)-.5,big?2:1,big?2:1,l?'#fff6c8':'#d9a53c')}}
FIX.casino.push(O('wheel','돌림판','빙그르르 돌려서 멈춘 칸만큼 은화를 받는다.',354,140,50,64,{act:'wheel',dep:10}));Object.assign(MC,{wheel:'#ff8a5c',rack:'#e58aa6'});
DRAW.wheel=(g,o,t)=>{px(g,6,56,38,4,'#5b3a26');px(g,10,60,30,3,'#3a2316');px(g,22,44,6,14,'#7a5136');whFace(g,25,24,23,performance.now());px(g,22,-3,7,3,'#ffe9a8');px(g,23,0,5,2,'#e8505f');px(g,24,2,3,2,'#e8505f')};
ACT.wheel=o=>[['돌림판 앞에 선다',()=>open_('wheel')],['살펴본다',tell(o.n,`스무 칸 가운데 꽝이 여덟, 본전이 여섯, 1.5배가 넷, 대성공이 둘이라고 적혀 있다.`)]];
PT.wheel='돌림판';
XUI.wheel=()=>{const B=$('pB'),c=el('canvas','whl'),msg=el('p','center',whBusy?'빙그르르…':'은화를 걸고 돌림판을 돌려요.'),r=el('div','row center'),coin=el('p','sub center'),go_=btn('돌린다',spin,'go'),bets=[2,4,10,20,40].map(v=>{const b=btn(v+'닢',()=>{if(whBusy)return;whBet=v;ui()});b.dataset.v=v;return b});c.width=c.height=150;c.setAttribute('role','img');c.setAttribute('aria-label','돌림판');
  function ui(){coin.textContent=`가진 은화 ${G.won}닢`;bets.forEach(b=>{b.setAttribute('aria-pressed',+b.dataset.v===whBet);b.disabled=!!whBusy||+b.dataset.v>G.won});go_.disabled=!!whBusy||whBet>G.won}
  function spin(){if(whBusy||G.won<whBet||performance.now()-whA.at<WHT)return;const bet=whBet,i=R(WHS.length),k=WHK[WHS[i]];G.won-=bet;save();whBusy=1;const f=Math.random();whSpin(i,f);whPub=[whPub[0]+1,i,Math.round(f*100)];pushPresence(1);msg.textContent='빙그르르…';ui();renderUI();
    setTimeout(()=>{whBusy=0;const w=Math.round(bet*k[1]);G.won+=w;if(WHS[i]===3){[0,4,7,12,16,19].forEach((n,j)=>bell(hz(n+12),j*.09,.11));G.luck=(G.luck||0)+1;feel(0,10);if(G.room==='casino')for(const q of ['#ffe58a','#ff7a8a','#8fd8ff'])puff(379,150,q,12);toast('돌림판 대성공!')}else if(k[1])ding();else bell(hz(-5),0,.08,.6);msg.textContent=WHS[i]===3?`대성공! 은화 ${w}닢을 땄어요!`:k[1]>1?`1.5배! 은화 ${w}닢을 받았어요.`:k[1]?`본전! 걸었던 ${w}닢을 돌려받았어요.`:'꽝! 다음에는 나올 거예요.';log(`돌림판을 돌려 ${k[0]}. ${w?`은화 ${w}닢을 받았다.`:'은화가 날아갔다.'}`);save();ui();renderUI()},WHT+100)}
  const odds=el('div','odds');for(const [i,p] of [[0,40],[1,30],[2,20],[3,10]]){const s=el('span'),d=el('i','whd');d.style.background=WHK[i][2];s.append(d,`${WHK[i][0]} ${p}%`);odds.append(s)}
  r.append(...bets,go_);B.replaceChildren(c,msg,r,coin,odds);ui();const g=c.getContext('2d');(function loop(){if(panel?.t!=='wheel'||!c.isConnected)return;const t=performance.now();g.clearRect(0,0,150,150);whFace(g,75,78,68,t,1);px(g,70,2,11,4,'#ffe9a8');for(let i=0;i<9;i++)px(g,71+i*.5,6+i,9-i,1,'#e8505f');requestAnimationFrame(loop)})()};
PUBS.push(()=>({wh:whPub}));
FRS.push((p,first)=>{const w=Array.isArray(p.wh)?p.wh:[0],n=num(w[0],0,1e9);if(!first&&n>(whSeen.get(F.pid)||0)&&F.room==='casino'&&G.room==='casino'&&!whBusy){const i=num(w[1],0,WHS.length-1)|0,nm=F.name;whSpin(i,num(w[2],0,100)/100);setTimeout(()=>{if(on)log(`${josa(nm,'이','가')} 돌림판을 돌려 ${WHK[WHS[i]][0]}!`)},WHT)}whSeen.set(F.pid,n)});
STEPS.push(()=>{const t=performance.now();if(t-whA.at>WHT||G.room!=='casino')return;const s=Math.floor(whAng(t)/TAU*WHS.length);if(s!==whA.last){whA.last=s;if(t-(whA.tk||0)>45){whA.tk=t;bell(hz(24),0,.03,.06)}}});

/* ---------- 도박칸과 식당칸의 옷걸이 ---------- */
FIX.casino.push(O('rack','무대 의상 옷걸이','바니복과 산타 드레스가 걸려 있다.',548,150,44,48,{act:'rack',a:7}));
FIX.dining.push(O('rack','유니폼 옷장','메이드복과 웨이터 턱시도, 머리띠가 걸려 있다.',246,176,44,48,{act:'rack',a:8}));
ACT.rack=o=>[['옷을 구경한다',()=>{tailorAt=o.a;open_('tailor')}],['살펴본다',tell(o.n,o.d)]];
DRAW.rack=(g,o)=>{px(g,2,2,3,44,'#a37e3d');px(g,39,2,3,44,'#a37e3d');px(g,2,2,1,44,'#ecd08e');px(g,0,0,44,3,'#c9a35a');px(g,0,0,44,1,'#f3dca0');px(g,0,45,9,3,'#5b3a26');px(g,35,45,9,3,'#5b3a26');const H=(x,c,d,s)=>{px(g,x+5,3,1,3,'#cfd8e8');px(g,x+2,6,7,2,c);px(g,x,8,11,8,c);px(g,x+1,16,9,s?16:12,c);px(g,x+7,8,3,s?24:20,d)};
  if(o.a===7){H(6,'#ffffff','#cfd8ea');px(g,9,10,5,14,'#262330');px(g,10,8,3,2,'#d8434c');H(17,'#ffffff','#cfd4e0',1);px(g,16,24,13,4,'#d6323e');px(g,16,27,13,2,'#ffffff');H(28,'#262330','#15131c');for(const x of [30,35]){px(g,x,-12,3,13,'#262330');px(g,x+1,-10,1,9,'#f08aa8')}}
  else{for(const x of [6,17,28]){H(x,'#2b2838','#1b1926',x===17);px(g,x+2,9,7,15,'#ffffff');px(g,x+2,23,7,1,'#b9c2d8');px(g,x+4,7,3,2,'#d8434c')}for(let x=8;x<36;x+=4)px(g,x,-3,3,3,'#ffffff')}};

/* 가게에서 뺀 머리띠와 옷을 산 적이 있으면 옷장에서 빼고 산 값을 돌려준다 */
const GONE=[['t','없어진 머리띠',10,'사마귀 머리띠'],['o','없어진 옷',18,'사마귀 옷'],['o','없어진 셔츠',21,'긴 셔츠']].map(([t,n,c,was])=>[t,WEARS[t].findIndex(q=>q.n===n),c,was]);
STEPS.push(()=>{if(!on||!G.own)return;for(const [t,i,c,n] of GONE){const L=G.own[t];if(!Array.isArray(L)||!L.includes(i))continue;const k=L.filter(v=>v===i).length*c;if(G.look[t]===i)unwear(t);G.own[t]=L.filter(v=>v!==i);if(G.adm)G.adm.w+=k;else G.won+=k;save();pushArt();renderUI();log(`${josa(n,'이','가')} 사라져서 은화 ${k}닢을 돌려받았다.`)}});
