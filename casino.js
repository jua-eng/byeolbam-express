/* 도박칸: 폭죽 룰렛, 과일 게임기, 리듬 게임. 은화는 게임 안에서만 쓰는 장난감 돈이다 */
Object.assign(ICON,{cherry:['....GG..','...G.G..','..G...G.','.rr..rr.','rrrrrrrr','rwrrrwrr','rrrrrrrr','.rr..rr.'],lemonf:['........','...GG...','..yyyy..','.ywyyyy.','yywyyyyy','.yyyyyy.','..yyyy..','........'],grape:['...GG...','....G...','.VVVVVV.','.VwVVwV.','..VVVV..','..VwVV..','...VV...','...VV...']});
const DEALER={b:'short',h:3,e:5,s:0,o:4,t:1,y:-3};
DRAW.slotm=(g,o,t)=>{px(g,0,6,30,46,'#8e2436');px(g,1,7,28,44,'#b8324a');px(g,0,0,30,10,GOLD);px(g,2,2,26,6,'#6d1428');for(let i=0;i<5;i++)px(g,4+i*5,4,2,2,(Math.floor(t/220)+i+o.x)%3?'#8a5c3c':'#fff0b0');px(g,3,13,24,13,'#fffaf0');px(g,10,13,1,13,'#c9b38a');px(g,19,13,1,13,'#c9b38a');const k=['cherry','grape','lemonf'];for(let i=0;i<3;i++)icon(g,k[(i+(o.x/36|0)+Math.floor(t/2400))%3],3+i*8,16);px(g,5,30,20,3,'#6d1428');px(g,8,38,14,8,'#3a0d18');px(g,9,43,12,2,GOLD);px(g,30,16,3,2,'#c9d2e4');px(g,32,10,2,8,'#c9d2e4');px(g,31,7,4,4,'#ff6a5a')};
DRAW.guntable=g=>{px(g,0,8,80,12,'#7a2038');px(g,2,6,76,12,'#a02c4c');px(g,2,6,76,1,'#d0708a');px(g,0,18,80,3,GOLD);px(g,8,21,5,13,'#4a2a1e');px(g,67,21,5,13,'#4a2a1e');px(g,34,8,13,4,'#f6c445');px(g,46,7,5,6,'#ff7a5a');px(g,34,11,4,5,'#3f6fa8');for(const [x,c] of [[14,'#ffdf9b'],[18,'#ffdf9b'],[60,'#cfe6f2']]){px(g,x,9,5,2,c);px(g,x,7,5,2,GOLDL)}};
DRAW.dealer=(g,o,t)=>drawChar(g,sprite(DEALER),15,50,P.x<300?-1:1,t+500);
DRAW.guest=(g,o,t)=>drawChar(g,sprite({b:'long',h:4,e:4,s:0,o:3,t:4}),15,50,P.x<o.x?-1:1,t);
DRAW.rhym=(g,o,t)=>{px(g,0,0,40,42,'#22306a');px(g,2,2,36,24,'#0c1228');const c=['#ff7a8a','#ffd36b','#7be0a8','#7ab8ff'];for(let i=0;i<4;i++){const y=(t/14+i*9+o.x)%20;px(g,5+i*8,4+y,6,3,c[i]);px(g,5+i*8,23,6,1,'#f6efdf')}px(g,0,28,40,8,'#33427a');for(let i=0;i<4;i++)px(g,4+i*9,30,6,4,c[i]);px(g,4,42,32,18,'#1a2350');px(g,0,56,40,4,GOLD);px(g,6,-5,28,5,Math.floor(t/400)%2?'#ff7ab0':'#7ab8ff')};
DRAW.neon=(g,o,t)=>{const a=Math.floor(t/600)%4;px(g,0,0,o.w,24,'#1a0f24');px(g,1,1,o.w-2,22,a?'#ff7ab0':'#7ab8ff');px(g,3,3,o.w-6,18,'#1a0f24');for(let i=0;i<9;i++){px(g,6+i*12,1,3,1,(i+a)%2?'#fff0b0':'#8a5c3c');px(g,6+i*12,22,3,1,(i+a)%2?'#8a5c3c':'#fff0b0')}};
FIX.casino=[O('neon','','',245,26,110,24,{soft:1,wall:1,text:'행운의 칸',nohit:1}),...[0,1,2].map(i=>O('slotm','과일 게임기','같은 과일 세 개가 나오면 은화가 쏟아진다.',118+i*38,72,34,52,{act:'slot'})),O('dealer','딜러','조끼를 반듯하게 입은 딜러. 손에 폭죽총을 들고 있다.',285,122,30,50,{act:'gun',soft:1}),O('guntable','폭죽 룰렛 탁자','여섯 발 중 한 발에만 폭죽이 들어 있다.',260,166,80,34,{act:'gun'}),...[0,1].map(i=>O('rhym','리듬 게임기','네 줄로 내려오는 별을 박자에 맞춰 누른다.',420+i*52,64,40,60,{act:'rhy'})),O('guest','단골 손님','체리만 노리는 손님.',84,164,30,50,{act:'guest',soft:1}),DEP(374,66)];
Object.assign(ACT,{
  slot:o=>[['게임기 앞에 앉는다',()=>open_('slot')],['살펴본다',tell(o.n,o.d)]],
  gun:()=>[['폭죽 룰렛을 한다',()=>open_('gun')],['진열장을 구경한다',()=>open_('deal')],['규칙을 묻는다',tell('딜러','“번갈아 가며 쏩니다. 여섯 발 중 한 발에만 색종이 폭죽이 들어 있고, 맞은 분이 집니다. 자신을 쏠 수도 있지요. 안 터지면 한 번 더 쏠 기회를 드립니다. 하나도 안 아파요.”')],...(G.won<2?[['주머니가 비었다고 말한다',()=>cool('pity',180,()=>{G.won+=5;save();say('딜러','“저런. 이건 제가 내지요.” 은화 5닢을 받았다.')},'“조금 전에 드렸잖아요. 낚시라도 하고 오세요.”','딜러')]]:[])],
  rhy:o=>[['리듬 게임을 한다',()=>open_('rhy')],['살펴본다',tell(o.n,o.d)]],
  guest:o=>[['말을 건다',tell(o.n,pick(['“체리는 자주 나오고 수박은 전설이야. 나는 한 번 봤어.”','“폭죽 룰렛은 져도 머리에 색종이가 붙어서 예뻐.”','“은화가 떨어지면 딜러한테 말해 봐. 의외로 마음이 약해.”']),3)]]});
Object.assign(PT,{slot:'과일 게임기',gun:'폭죽 룰렛',rhy:'리듬 게임'});

/* ===== 과일 게임기 ===== */
const FRUIT=[['cherry','체리',3,.085],['lemonf','레몬',4,.05],['grape','포도',6,.028],['straw','딸기',10,.014],['melon','수박',30,.003]];
let slotBet=1,slotBusy=0,slotShow=[0,2,4];
function slotUI(){const B=$('pB'),R_=el('div','reels'),msg=el('p','center','같은 과일 세 개가 나오면 이겨요.'),r=el('div','row center'),cs=[0,1,2].map(i=>{const d=el('div','reel');d.innerHTML=frSvg(FRUIT[slotShow[i]][0]);R_.append(d);return d});
  const coin=el('p','sub center'),go_=btn('돌린다',spin,'go'),bets=[1,5,10,30].map(v=>{const b=btn(v+'닢',()=>{if(slotBusy)return;slotBet=v;draw_()});b.dataset.v=v;return b});
  function draw_(){coin.textContent=`가진 은화 ${G.won}닢`;bets.forEach(b=>{b.setAttribute('aria-pressed',+b.dataset.v===slotBet);b.disabled=!!slotBusy||+b.dataset.v>G.won});go_.disabled=!!slotBusy||slotBet>G.won}
  function spin(){if(slotBusy||G.won<slotBet)return;const bet=slotBet;G.won-=bet;save();slotBusy=1;msg.textContent='두구두구…';R_.classList.remove('win');let q=Math.random(),w=-1;for(let i=0;i<5;i++){if(q<FRUIT[i][3]){w=i;break}q-=FRUIT[i][3]}
    let f=w>=0?[w,w,w]:[R(5),R(5),R(5)];if(w<0){if(Math.random()<.35)f[1]=f[0];if(f[0]===f[1]&&f[1]===f[2])f[2]=(f[2]+1+R(4))%5}
    const t0=Date.now(),iv=setInterval(()=>{const u=Date.now()-t0;cs.forEach((c,i)=>{const stop=u>700+i*500+(i===2&&f[0]===f[1]?500:0),v=stop?f[i]:R(5);if(stop&&c.dataset.s!=='1'){c.dataset.s='1';c.classList.remove('spin');bell(hz(4+i*3),0,.1,.4)}else if(!stop){c.dataset.s='';c.classList.add('spin')}if(slotShow[i]!==v||stop){slotShow[i]=v;c.innerHTML=frSvg(FRUIT[v][0])}});
      if(cs.every(c=>c.dataset.s==='1')){clearInterval(iv);slotBusy=0;if(w>=0){const p=bet*FRUIT[w][2];G.won+=p;G.luck=(G.luck||0)+1;msg.textContent=`${FRUIT[w][1]} 세 개! 은화 ${p}닢을 땄어요!`;R_.classList.add('win');ding();[0,4,7,12,16].forEach((n,i)=>bell(hz(n+12),i*.09,.1));log(`과일 게임기에서 ${josa(FRUIT[w][1],'을','를')} 맞춰 은화 ${p}닢을 땄다!`);feel(0,8)}else msg.textContent=f[0]===f[1]||f[1]===f[2]||f[0]===f[2]?'아깝다! 하나만 더 맞았으면…':'이번엔 꽝. 다음엔 나올 거예요.';save();draw_();renderUI()}},75);draw_();renderUI()}
  const odds=el('div','odds');for(const [k,n,m] of FRUIT){const d=el('span');d.innerHTML=frSvg(k);d.append(`${n} 3개 ×${m}`);odds.append(d)}
  r.append(...bets,go_);B.replaceChildren(R_,msg,r,coin,odds);draw_()}

/* ===== 폭죽 룰렛 ===== */
/* 번갈아 쏘되 자신을 쏴서 안 터지면 한 번 더 쏜다. st: b 폭죽이 든 칸, T 쏜 수, mine 내 차례, f 상대가 쏜 수. a는 이 판에서 내가 누구를 쐈는지(o 상대, s 자신) 차례로 적은 것 */
let gn=null,gunLast=[0,0,''],gunAnim=null,gunBits=[];
const gunFoe=()=>{const c=gn?.m==='duo'&&duo('gun')?duP().gun:null;return c&&c.m==='duo'?c:null};
const gunPub=()=>{co.gun={m:gn.m,r:gn.r,n:gn.n,b:gn.bet,k:gn.rdy,s:gn.s,p:gn.st?1:0,l:gunLast,a:gn.a};pushPresence(1)};
function gunRound(r){if(gn.st)gunLast=[gn.r,gn.s,gn.a];Object.assign(gn,{r,n:R(1e8),rdy:0,s:0,a:'',st:null});gunAnim=null;gunBits=[];gn.bet=[...GBET].reverse().find(v=>v<=Math.min(gn.bet,G.won))||0;gunPub();gunUI()}
const GBET=[0,2,5,10,20,50];
function gunMode(m){gn={m,r:1,n:0,bet:gn?.bet??5,rdy:0,s:0,a:'',st:null};const c=gunFoe();gunRound(c?num(c.r,1,1e6,1)+(c.p?1:0):1)}
function gunOpen(){gn=null;const c=duo('gun')?duP().gun:null;gunMode(c?.m==='duo'?'duo':'npc');requestAnimationFrame(gunDraw)}
const gunMine=()=>!!gn.st&&!gn.st.over&&gn.st.mine;
/* 상대가 쏜 순서. 예전 화면의 친구는 수만 알려 주므로 모두 상대를 쏜 것으로 본다 */
const gunActs=(s,a)=>typeof a==='string'&&/^[os]{0,6}$/.test(a)?a:'o'.repeat(num(s,0,6)|0);
function gunStart(b,first,stake){gn.st={b,mine:first,f:0,stake,T:0,over:''};gunAnim=null;gunBits=[];bell(hz(7),0,.08);if(gn.m==='npc')gunNpc();gunPub();gunUI()}
function gunNpc(){const st=gn.st;if(!st||st.over||gunMine())return;setTimeout(()=>{if(gn?.st===st&&panel?.t==='gun'&&!st.over&&!gunMine()){const n=6-st.T;gunShot(n>1&&Math.random()<(n%2?.12:.45))}},1700)}
/* self면 자신에게 쏜다. 터지면 맞은 쪽이 진다 */
function gunShot(self){const st=gn.st,by=gunMine(),bang=st.T===st.b,me=by!==!!self;st.T++;if(!by)st.f++;if(!self&&!bang)st.mine=!by;gunAnim={at:performance.now(),me:by,self:!!self,bang};if(!bang){bell(hz(-5),.45,.12,.15)}
  if(bang){st.over=me?'win':'lose';setTimeout(()=>{clack(1);[0,4,7,12].forEach((q,i)=>bell(hz(q+(me?12:5)),i*.07,.12))},450);const d=gn.m==='duo';if(me){G.won+=st.stake;G.luck=(G.luck||0)+1;feel(0,8)}else{G.won=Math.max(0,G.won-st.stake);feel(0,4)}if(d)duUp(2);const w=d?duN():'딜러';log(me?`폭죽 룰렛에서 ${josa(w,'을','를')} 이겼다!${st.stake?` 은화 ${st.stake}닢을 땄다.`:''}`:`폭죽 룰렛에서 졌다. 머리에 색종이가 잔뜩 붙었다.${st.stake?` 은화 ${st.stake}닢을 냈다.`:''}`);save()}
  if(gn.m==='npc')gunNpc();gunUI();renderUI()}
function gunFire(self){self=self===true;if(!gunMine()||gunAnim&&performance.now()-gunAnim.at<900)return;gn.s++;gn.a+=self?'s':'o';gunShot(self);gunPub()}
function gunSync(){if(panel?.t!=='gun'||!gn||gn.m!=='duo')return;const c=gunFoe();if(!c)return gunUI();const r=num(c.r,1,1e6,1),st=gn.st;
  if(!st&&r===gn.r&&gn.rdy&&c.k){const q=gn.n+num(c.n,0,1e8);gunStart(q%6,(((q/6|0)+gn.r)%2)===duR(),Math.min(gn.bet,num(c.b,0,50)))}
  if(gn.st&&!gn.st.over){const s=r===gn.r?gunActs(c.s,c.a):Array.isArray(c.l)&&c.l[0]===gn.r?gunActs(c.l[1],c.l[2]):null;if(s===null)return gunRound(r);while(!gn.st.over&&!gunMine()&&gn.st.f<s.length)gunShot(s[gn.st.f]==='s')}
  else if(!gn.st&&r>gn.r)gunRound(r);
  gunUI()}
let gunKey='';
function gunUI(){if(panel?.t!=='gun'||!gn)return;const B=$('pB'),c=gunFoe(),st=gn.st,duo_=gn.m==='duo',who=duo_?duN():'딜러',k=JSON.stringify([gn,!!c,c?.k,c?.b,G.won,!!F]);if(k===gunKey&&$('gunC'))return;gunKey=k;
  let cv=$('gunC');if(!cv){cv=el('canvas');cv.id='gunC';cv.width=240;cv.height=100;cv.setAttribute('aria-label','폭죽 룰렛 장면')}
  const tabs=el('div','row center');for(const [m,t] of [['npc','딜러와'],['duo','친구와']]){const b=btn(t,()=>gunMode(m),'',m==='duo'&&!F||!!(st&&!st.over));b.setAttribute('aria-pressed',gn.m===m);tabs.append(b)}
  const p=el('p','center'),r=el('div','row center');
  if(!st){if(duo_&&!c)p.textContent=`${josa(who,'이','가')} 이 탁자에서 ‘친구와’를 고르면 시작할 수 있어요.`;
    else p.textContent=gn.rdy?`${josa(who,'을','를')} 기다리고 있어요.`:duo_?`걸 은화를 정하세요. 둘 중 적은 쪽으로 겨뤄요.${c?.k?` ${josa(who,'은','는')} ${num(c.b,0,50)}닢을 걸고 준비했어요.`:''}`:'걸 은화를 정하세요. 이기면 건 만큼 따고, 지면 건 만큼 내요.';
    for(const v of GBET){const b=btn(v?v+'닢':'재미로',()=>{gn.bet=v;gunPub();gunUI()},'',v>G.won||!!gn.rdy);b.setAttribute('aria-pressed',gn.bet===v);r.append(b)}
    r.append(btn(duo_?'준비':'시작',()=>{if(duo_){gn.rdy=1;gunPub();gunSync();gunUI()}else gunStart(R(6),R(2)===0,gn.bet)},'go',!!gn.rdy))}
  else if(st.over){p.textContent=st.over==='win'?`${gunAnim?.self?`펑! ${josa(who,'이','가')} 자신을 쏘다 터졌어요.`:`펑! ${who}에게 폭죽이 터졌어요.`} ${st.stake?`은화 ${st.stake}닢을 땄어요!`:'이겼어요!'}`:`${gunAnim?.self?'펑! 나에게 쏜 폭죽이 터졌어요.':'펑! 색종이를 뒤집어썼어요.'} ${st.stake?`은화 ${st.stake}닢을 냈어요.`:'다음엔 이길 거예요.'}`;r.append(btn('한 판 더',()=>gunRound(Math.max(gn.r+1,num(gunFoe()?.r,1,1e6,1))),'go'))}
  else if(duo_&&!c){p.textContent=`${josa(who,'이','가')} 자리를 떠났어요. 이 판은 없던 일로 해요.`;r.append(btn('새 판',()=>gunRound(gn.r+1),'go'))}
  else{const A=gunAnim,ag=A?.self&&!A.bang;p.textContent=`${gunMine()?ag&&A.me?'틱! 안 터졌으니 한 번 더 쏴요.':'내 차례예요.':ag&&!A.me?`${josa(who,'이','가')} 자신을 쐈는데 안 터졌어요. 한 번 더 쏴요.`:`${who}의 차례예요.`} 남은 ${6-st.T}발 중 한 발에 폭죽이 있어요.${st.stake?` 건 은화 ${st.stake}닢.`:''}`;r.append(btn(`${who}에게 쏜다`,()=>gunFire(),'go',!gunMine()),btn('나에게 쏜다',()=>gunFire(true),'',!gunMine()));if(gunMine())r.append(el('small','sub','나에게 쏴서 안 터지면 한 번 더 쏠 수 있어요. 터지면 져요.'))}
  const keep=document.activeElement?.closest?.('#pB');B.replaceChildren(tabs,cv,p,r,el('p','sub center',`가진 은화 ${G.won}닢`));if(keep)r.querySelector('.go:not(:disabled)')?.focus({preventScroll:true})}
function gunDraw(t){if(panel?.t!=='gun'||!gn)return;requestAnimationFrame(gunDraw);const c=$('gunC');if(!c)return;const g=c.getContext('2d'),st=gn.st,fo=gunFoe();g.imageSmoothingEnabled=false;
  px(g,0,0,240,100,'#3a1f3f');for(let x=0;x<240;x+=20)px(g,x,0,1,70,'#4a2850');px(g,0,70,240,30,'#5a2038');px(g,0,70,240,1,GOLD);
  for(let i=0;i<6;i++){const u=st&&i<st.T,b=u&&i===st.b;px(g,84+i*12,6,9,9,b?'#ffd36b':u?'#22152a':'#f6efdf');px(g,86+i*12,8,5,5,b?'#ff6a5a':u?'#3a2a44':'#c9b38a')}
  const A=gunAnim,e=A?t-A.at:9e9,boom=A?.bang&&e>450,sh=A&&e<1000?A.me:st&&!st.over?gunMine():null,rec=boom&&e<700?3:0,slf=!!A?.self&&e<1000,hitMe=A&&A.me===!!A.self,bx=A?.self?hitMe?68:172:A?.me?86:154;
  const foeS=gn.m==='duo'?(duC?sprite(fOf(duC).look,artOf(duC)):null):sprite(DEALER);
  drawChar(g,sprite(G.look,G.art),52-(sh===true?rec:0),88,1,t);if(foeS&&(gn.m==='npc'||fo))drawChar(g,foeS,188+(sh===false?rec:0),88,-1,t+700);
  const gun=(x,y,f)=>{px(g,f>0?x:x-13,y,13,4,'#f6c445');px(g,f>0?x+13:x-17,y-1,4,6,'#ff7a5a');px(g,f>0?x+1:x-5,y+4,4,5,'#3f6fa8');px(g,f>0?x+3:x-9,y+1,6,1,'#fff0b0')};
  if(sh===true)slf?gun(85+rec,63,-1):gun(64-rec,75,1);else if(sh===false)slf?gun(155-rec,63,1):gun(176+rec,75,-1);else{px(g,96,84,48,3,'#a02c4c');gun(113,78,1)}
  if(A&&!A.bang&&e>400&&e<1100){g.fillStyle='#f6efdf';g.font='11px Galmuri11,sans-serif';g.textAlign='center';g.fillText('틱!',A.self?A.me?84:156:A.me?96:144,A.self?52:70)}
  if(boom&&!A.done){A.done=1;for(let i=0;i<110;i++){const f=hitMe?-1:1;gunBits.push({x:bx,y:A.self?64:76,vx:f*(40+Math.random()*330),vy:-40-Math.random()*80,c:pick(['#ff7a8a','#ffd36b','#7be0a8','#7ab8ff','#ffffff','#c8b4ec']),l:88+Math.random()*8})}}
  if(boom&&e<620){g.fillStyle='rgba(255,244,200,.8)';g.beginPath();g.arc(bx,A.self?65:76,10,0,TAU);g.fill()}
  for(const b of gunBits){if(b.y<b.l){b.vy+=2.2;b.vx*=.97;b.x+=b.vx/60;b.y+=b.vy/60}px(g,b.x,b.y,2,2,b.c)}
  if(boom){const x=hitMe?52:188;const q=rng(gn.r+5);for(let i=0;i<14;i++)px(g,x-15+q()*30,46+q()*13+q()*5,2,2,['#ff7a8a','#ffd36b','#7be0a8','#7ab8ff'][i%4])}}

/* ===== 리듬 게임 ===== */
const LC=['#ff7a8a','#ffd36b','#7be0a8','#7ab8ff'],LK=['D','F','J','K'];
const RSONG=[{t:'반짝반짝 작은 별',b:92,n:SONGS[0].n,d:i=>i%7===6?2:1},{t:'환희의 송가',b:112,n:SONGS[1].n,d:i=>[12,27].includes(i)?1.5:[13,28].includes(i)?.5:[14,29].includes(i)?2:1},{t:'특급 열차 왈츠',b:126,n:Array.from({length:72},(_,i)=>{const c=[0,3,4,0,2,3,4,0][(i/4|0)%8];return[c,c+2,c+4>7?c+1:c+4,c+2][i%4]%8}),d:i=>[1,.5,.5,1][i%4]},{t:'캉캉',b:132,n:Array(3).fill([0,1,3,2,1,4,4,4,5,2,3,1,1,1,3,2,1,0,7,6,5,4,3,2,1]).flat(),d:i=>[2,.5,.5,.5,.5,1,1,.5,.5,.5,.5,1,1][i%25]??.5}];
/* 난이도: sp 빠르기, f 내려오는 시간, e 엇박을 넣을 확률, c 두 줄을 함께 누를 확률, r 되풀이, w 판정 폭(딱, 좋아) */
const RLV=[{t:'느긋하게',sp:.92,f:1500,e:0,c:0,r:1,w:[65,150]},{t:'신나게',sp:1.18,f:1350,e:.55,c:0,r:1,w:[62,135]},{t:'매콤하게',sp:1.32,f:1100,e:.85,c:.14,r:2,w:[52,112]},{t:'불꽃',sp:1.5,f:880,e:1,c:.32,r:2,w:[44,95]}],PAYPER=1200;
let rh=null,rhSel={s:0,d:0},rhBest={};
function chart(s,lv){const S_=RSONG[s],V=RLV[lv],q=rng(s*7+3+lv*13),ms=60e3/(S_.b*V.sp),a=[];let b=0,pt=-9e9,pl=-1;
  const put=(t,n,l)=>{if(lv>1&&t-pt<260&&l===pl)l=(l+1+(q()*2|0))%4;a.push({t,n,l});if(V.c&&q()<V.c&&t-pt>200)a.push({t,n:Math.min(7,n+2),l:(l+1+(q()*3|0))%4});pt=t;pl=l};
  for(let r=0;r<V.r;r++)S_.n.forEach((n,i)=>{const d=S_.d(i);put(b*ms,n,n%4);if(d>=1&&q()<V.e)put((b+d/2)*ms,Math.min(7,n+2),(n+1+(q()*2|0))%4);if(d>=2&&lv===3)put((b+1.5)*ms,n,(n+3)%4);b+=d});return{a:a.sort((x,y)=>x.t-y.t),ms,len:b*ms}}
const rhPay=sc=>Math.floor(sc/PAYPER),rhMax=(s,d)=>{const n=chart(s,d).a.length;return rhPay(n*100+[...Array(n)].reduce((t,_,i)=>t+Math.min(i+1,50),0))};
function rhStart(e,s,d){const c=chart(s,d);rhSel={s,d};rh={e,s,d,...c,t0:performance.now()+2200,sc:0,cb:0,mx:0,ok:0,end:0,pop:[],msg:null,beat:0,flash:[0,0,0,0],pay:0};co.rhy={e,s,d,sc:0,f:0,j:[0,'',0]};pushPresence(1);rhUI()}
const rhFoe=()=>{const c=duo('rhy')?duP().rhy:null;return c&&num(c.e,0,9e15)?c:null};
function rhSync(){if(panel?.t!=='rhy')return;const c=rhFoe();if(c&&RSONG[c.s]&&!c.f&&c.e>(rh?.e||0)&&(!rh||rh.end)&&Date.now()-rhOpenAt>300){toast(`${josa(duN(),'과','와')} 함께 시작해요!`);rhStart(c.e,c.s,num(c.d,0,3)|0)}rhDuel()}
let rhOpenAt=0;
function rhOpen(){rh=null;rhOpenAt=Date.now();const c=rhFoe();rhUI();if(c&&!c.f)$('rhI').textContent=`${josa(duN(),'이','가')} 연주하는 중이에요. 다음 곡부터 같이 해요.`;if(c)rh={e:c.e,end:1,idle:1};requestAnimationFrame(rhDraw)}
function rhUI(){const B=$('pB'),play=rh&&!rh.end,r=el('div','row center');RSONG.forEach((q,i)=>{const b=btn(q.t,()=>{rhSel.s=i;rhUI()},'',!!play);b.setAttribute('aria-pressed',rhSel.s===i);r.append(b)});
  const r2=el('div','row center');RLV.forEach((q,i)=>{const b=btn(q.t,()=>{rhSel.d=i;rhUI()},'',!!play);b.setAttribute('aria-pressed',rhSel.d===i);r2.append(b)});r2.append(btn(rh?.end&&!rh.idle?'다시 하기':'시작',()=>rhStart(Math.max(Date.now(),(rh?.e||0)+1),rhSel.s,rhSel.d),'go',!!play));
  let c=$('rhC');if(!c){c=el('canvas');c.id='rhC';c.width=360;c.height=300;c.onpointerdown=e=>{e.preventDefault();const q=c.getBoundingClientRect();rhHit(clamp((e.clientX-q.left)/q.width*4|0,0,3))}}
  const i=el('p','center',rh?.txt||'D F J K, 화살표 키, 또는 줄을 눌러서 연주해요. 1200점마다 은화 1닢을 받아요.');i.id='rhI';B.replaceChildren(...(play?[]:[r,r2]),c,i)}
function rhKey(e){const l=['KeyD','KeyF','KeyJ','KeyK'].indexOf(e.code),a=['ArrowLeft','ArrowDown','ArrowUp','ArrowRight'].indexOf(e.key),k=l>=0?l:a;if(k<0||!rh||rh.end)return false;e.preventDefault();if(!e.repeat)rhHit(k);return true}
function rhHit(l){if(!rh||rh.end)return;const now=performance.now()-rh.t0;rh.flash[l]=performance.now();let b=null,bd=RLV[rh.d].w[1]+1;for(const n of rh.a){if(n.h||n.l!==l)continue;const d=Math.abs(n.t-now);if(d<bd){bd=d;b=n}}if(!b)return;const p=bd<=RLV[rh.d].w[0];b.h=1;rh.ok+=p?100:60;rh.cb++;rh.mx=Math.max(rh.mx,rh.cb);rh.sc+=(p?100:60)+Math.min(rh.cb,50);rh.msg={t:p?'딱 좋아!':'좋아',at:performance.now(),c:p?'#ffd36b':'#7be0a8'};rh.pop.push({l,at:performance.now()});rhTell(p?0:1);bell(hz(b.p??SCALE[b.n]+12),0,.13,.8)}
function rhEnd(){const q=rh.ok/(rh.a.length*100),k=q>=.9?0:q>=.75?1:q>=.5?2:3,pay=rhPay(rh.sc);rh.end=1;rh.rank=rh.out?'':'SABC'[k];G.won+=pay;if(!rh.out)feel(0,10);if(k<2&&!rh.out)G.luck=(G.luck||0)+1;co.rhy.sc=rh.sc;co.rhy.f=1;pushPresence(1);rh.txt=rh.out?`여기까지 ${rh.sc}점. ${pay?`은화 ${pay}닢을 받았어요.`:`${PAYPER}점부터 은화를 받아요.`}`:`${rh.rank} 등급! ${rh.sc}점, 최고 ${rh.mx}번 연속. 은화 ${pay}닢을 받았어요.`;log(rh.out?`리듬 게임 ‘${RSONG[rh.s].t}’ 연주를 도중에 그만두었다. 은화 ${pay}닢.`:`리듬 게임 ‘${RSONG[rh.s].t}’에서 ${rh.rank} 등급을 받았다. 은화 ${pay}닢.`);ding();save();rhUI();renderUI();rhDuel()}
function rhDuel(){const c=rhFoe();if(!rh?.end||rh.idle||rh.duel||!c||c.e!==rh.e)return;if(!c.f)return $('rhI')&&($('rhI').textContent=rh.txt+` ${josa(duN(),'은','는')} 아직 연주하는 중이에요.`);rh.duel=1;const f=num(c.sc,0,1e6),w=rh.sc>f;if(w)G.won+=2;duUp(3);rh.txt+=` ${duN()} ${f}점. ${w?'이겨서 은화 2닢을 더 받았어요!':rh.sc===f?'비겼어요!':'이번엔 친구가 이겼어요.'}`;log(`${josa(duN(),'과','와')} 리듬 대결을 했다. ${w?'이겼다!':rh.sc===f?'비겼다.':'졌다.'}`);save();rhUI();renderUI()}
/* 판정을 옆 친구에게 알린다: [몇 번째, 최근 여섯 개의 판정, 연속] */
const rhTell=k=>{if(co.rhy)co.rhy.j=[co.rhy.j[0]+1,(co.rhy.j[1]+k).slice(-6),rh.cb]};
let rhPub=0;
function rhDraw(t){if(panel?.t!=='rhy')return;requestAnimationFrame(rhDraw);const c=$('rhC');if(!c)return;const g=c.getContext('2d'),W=360,H=300,Y=252,LW=90;g.imageSmoothingEnabled=false;g.drawImage(rnBack(),0,0,W,H);for(let i=0;i<4;i++){const f=rh&&!rh.end?1-(t-rh.flash[i])/200:0;if(f>0){g.globalAlpha=f*.35;px(g,i*LW,0,LW,H,LC[i]);g.globalAlpha=1}g.drawImage(rnArt(i,1),i*LW+9,Y-14+(f>.4?2:0),72,28);g.fillStyle='#f6efdf';g.font='16px Galmuri11,sans-serif';g.textAlign='center';g.fillText(LK[i],i*LW+LW/2,Y+38)}
  if(!rh||rh.idle||rh.end&&(rhSel.s!==rh.s||rhSel.d!==rh.d)){g.font='16px Galmuri11,sans-serif';g.fillStyle='#ecd08e';g.fillText('곡과 난이도를 고르고 시작을 누르세요',W/2,110);g.fillStyle='#f6efdf';g.fillText(`${RSONG[rhSel.s].t} · ${RLV[rhSel.d].t}`,W/2,142);g.fillText(`만점이면 은화 ${rhMax(rhSel.s,rhSel.d)}닢`,W/2,166);return}
  const now=t-rh.t0;if(!rh.end){tunePlay(now);const b=Math.floor(now/rh.ms);if(now>=0&&b>=rh.beat){rh.beat=b+1;if(now<rh.len&&!rh.au)bell(hz(b%2?-5:-12),0,.05,.25)}
    for(const n of rh.a){if(n.h)continue;const d=n.t-now;if(d<-RLV[rh.d].w[1]){n.h=2;rh.cb=0;rhTell(2);rh.msg={t:'놓쳤다',at:t,c:'#9aa3bd'};continue}const FALL=RLV[rh.d].f;if(d<FALL){const y=Y-d/FALL*Y,x=n.l*LW+LW/2;g.globalAlpha=.16;px(g,x-28,y-22,56,10,LC[n.l]);px(g,x-22,y-32,44,20,LC[n.l]);px(g,x-14,y-40,28,28,LC[n.l]);g.globalAlpha=1;g.drawImage(rnArt(n.l,0),Math.round(x-36),Math.round(y-14),72,28)}}
    if(now<0){g.font='44px Galmuri11,sans-serif';g.fillStyle='#ecd08e';g.fillText(Math.ceil(-now/740),W/2,150)}
    if(t-rhPub>800&&co.rhy){rhPub=t;if(co.rhy.sc!==rh.sc){co.rhy.sc=rh.sc;pushPresence(1)}}
    if(now>rh.len+500)rhEnd()}
  rh.pop=rh.pop.filter(p=>t-p.at<260);for(const p of rh.pop){const q=(t-p.at)/260;g.globalAlpha=1-q;g.strokeStyle=LC[p.l];g.lineWidth=4;g.strokeRect(p.l*LW+LW/2-30-q*12,Y-10-q*12,60+q*24,20+q*24);g.globalAlpha=1}
  if(rh.msg&&t-rh.msg.at<500){g.font='20px Galmuri11,sans-serif';g.lineJoin='round';g.lineWidth=6;g.strokeStyle='#0c1228';g.strokeText(rh.msg.t,W/2,190);g.fillStyle=rh.msg.c;g.fillText(rh.msg.t,W/2,190)}
  g.font='16px Galmuri11,sans-serif';g.textAlign='left';g.fillStyle='#f6efdf';g.fillText(`${rh.sc}점`,8,22);g.fillStyle='#ecd08e';g.fillText(`은화 ${rhPay(rh.sc)}닢`,8,42);if(rh.cb>2){g.textAlign='center';g.fillStyle='#ffd36b';g.fillText(`${rh.cb}번 연속`,W/2,22)}
  const f=rhFoe();if(f&&f.e===rh.e){g.textAlign='right';g.fillStyle='#ef9fae';g.fillText(`${duN()} ${num(f.sc,0,1e6)|0}점`,W-8,22)}
  if(rh.end){g.textAlign='center';g.font='64px Galmuri11,sans-serif';g.fillStyle='#ffd36b';g.fillText(rh.rank,W/2,150)}}
function casinoSync(){gunSync();rhSync()}
setInterval(()=>{if(on&&panel?.t==='gun')gunSync()},700);
