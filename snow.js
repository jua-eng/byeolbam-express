/* ===== 눈꽃마을에서 친구를 눈으로 덮어 눈사람 만들기 =====
   덮는 쪽은 sd=[횟수, 덮을 사람, 털어 주기면 1]을 보내고, 덮인 정도 sn=[양, 버둥댄 횟수]은 덮인 사람의 화면이 정한다.
   SNIN만큼 덮이면 꼼짝 못 하고, SNFULL이면 눈사람이 된다.
   한번 파묻히면 스스로 버둥거리거나 누가 털어 줄 때까지 그대로다. 잠수 중인 사람만 SNMELT 뒤에 저절로 나온다 */
const SNFULL=10,SNIN=4,SNMELT=60e3;
let mySd=[0,'',0],coverAt=0,seenSd=0,fSnHit=0,fSnT=0,fSnFull=0;
const snowTown=()=>line().k===0&&!line().moving,snowLand=()=>G.room==='st'&&snowTown();
const snwIn=()=>P.snw?.in?P.snw:null;
const snwPub=()=>({sn:P.snw?[Math.round(P.snw.n*10)/10,P.snw.taps]:0,sd:mySd});
const snwF=()=>{const q=live()?.sn;return F?.room==='st'&&Array.isArray(q)&&q[0]>0?{n:num(q[0],0,SNFULL),hit:fSnHit}:null};
const snwG=q=>q.sn>0?{n:q.sn,hit:q.hit||0}:null,snwMe=()=>P.snw,snwTop=s=>s?.n>=SNFULL?{dx:0,dy:-17}:null; // 말풍선이 모자를 가리지 않게
/* 물건 목록의 친구나 친구 캐릭터가 얼마나 덮였는지. 덮을 수 없으면 -1 */
const snwOf=o=>{if(!snowLand())return-1;if(o?.gh){const q=o.gh;return(hitG(q)||q.st==='snow')&&!npcHeld(o)?q.sn||0:-1}if(!o?.c)return-1;return withF(o.c,()=>here()&&canHit()&&!live().st&&!live().tut?snwF()?.n||0:-1)};
const snowPuff=(p,n)=>{puff(p.x+(Math.random()-.5)*20,p.y-12,'#ffffff',n);puff(p.x,p.y-6,'#cfdcf2',n>>1)};
function snwCover(o){const n=Date.now(),k=snwOf(o);if(k<0||k>=SNFULL||n-coverAt<60||P.carry)return;coverAt=n;const x=o.x+13;P.face=x>=P.x?1:-1;P.go=null;clack(.12);bell(hz(-9+k),0,.04,.12);snowPuff({x,y:o.y+42},5);
  if(o.gh){const q=o.gh;palTake(q);if(!q.sn){gLeave(q);q.path=[];q.then=q.next=null;q.hold=null;q.follow=0;q.goal='';gSay(q,pick(['앗, 차가워!','눈이다!','어어?']),1300)}q.st='snow';q.sn=Math.min(SNFULL,(q.sn||0)+1);q.snT=n+2600;q.label=q.sn>=SNIN?'눈에 파묻힌 중':'눈에 파묻히는 중';if(q.sn>=SNFULL){q.label='눈사람이 된 중';gSay(q,pick(['나는 눈사람이다…','코가 당근이야!','못 움직이겠어…']),4000);snwFull(q.o.name,q)}}
  else{setFocus(o.c);mySd=[mySd[0]+1,fOf(o.c).pid,0]}pushPresence();renderUI()}
/* 다 덮이면 잠깐 다른 누르기를 막아서, 연타하던 손이 엉뚱한 일을 하지 않게 한다 */
function snwFull(nm,at){mashT=Date.now()+1100;log(`${josa(nm,'을','를')} 눈사람으로 만들었다!`);toast(`${nm} 눈사람 완성!`);ding();[0,4,7,12].forEach((q,i)=>bell(hz(q+12),.1+i*.08,.08,.5));feel(0,6);if(at)puff(at.x,at.y-30,'#ffffff',22)}
function snwDust(o){if(o.gh){palTake(o.gh);o.gh.sn=0;ghostSnowOut(o.gh)}else{setFocus(o.c);mySd=[mySd[0]+1,fOf(o.c).pid,1];snowPuff({x:o.x+13,y:o.y+42},12)}log(`${josa(o.n,'을','를')} 덮은 눈을 털어 주었다.`);pushPresence(1);renderUI()}
const snwMenu=(o,m)=>{const k=snwOf(o);if(k<0||P.carry)return m;return[...(k<SNFULL?[[k>0?`눈을 더 덮는다 (${Math.round(k)} / ${SNFULL}) · E 연타`:'눈으로 파묻는다 (E 연타)',()=>snwCover(OB.find(q=>o.gh?q.gh===o.gh:q.c&&q.c===o.c)||o)]]:[]),...(k>0?[['눈을 털어 준다',()=>snwDust(o)]]:[]),...m]};
/* 내가 덮였을 때 */
function snwHit(){if(!snowLand()||P.rid||P.lie||P.nol||P.yank||P.sit||Date.now()<(P.snwOff||0))return;const s=P.snw||={n:0,taps:0,hit:0,last:0};s.n=Math.min(SNFULL,s.n+1);s.last=Date.now();snowPuff(P,6);clack(.15);G.warm=Math.max(20,G.warm-.4);
  if(!s.in&&s.n>=SNIN){if(P.carry)putDown();if(P.hold&&!P.hold.n)P.hold=null;if(panel)close_();closeTalk();s.in=1;s.at=Date.now();P.fish=P.go=null;P.fall=0;keys.clear();log(`${josa(F.name,'이','가')} 나를 눈으로 덮는다! E를 연타해서 나가자.`);toast('눈에 파묻히고 있어요! E 연타로 탈출')}
  if(s.n>=SNFULL&&!s.full){s.full=1;log(`${josa(F.name,'이','가')} 나를 눈사람으로 만들었다!`);emote('snowman');bell(hz(24),0,.1,.4)}renderUI();pushPresence(1)}
function snwTap(s){snowPuff(P,4);clack(.12);s.last=Date.now();s.n-=.6;if(s.n<=0)snwOut()}
function snwOut(msg='푸하! 눈을 털고 나왔다.'){if(!P.snw)return;const was=P.snw.in;P.snw=null;P.snwOff=Date.now()+1500;if(was){mashT=Date.now()+700;puff(P.x,P.y-20,'#ffffff',26);puff(P.x,P.y-10,'#cfdcf2',14);bell(hz(12),0,.1,.4);log(msg)}save();pushPresence(1);renderUI()}
function snwStep(dt){const s=P.snw,n=Date.now();if(s){if(!snowLand()){P.snw=null;return}
    if(!s.in){s.n-=dt/1000*(P.walk?3:.7);if(s.n<=0){P.snw=null;pushPresence(1)}}
    else if(!afOn)s.awake=n;else if(n-Math.max(s.last,s.awake||0)>SNMELT)snwOut('햇볕에 눈이 녹아서 나왔다.')}}
/* 친구 캐릭터가 덮였을 때. 살짝 덮인 눈은 털어 내지만, 파묻히면 누가 털어 주거나 열차가 떠날 때까지 그대로 있다 */
function ghostSnowOut(q){q.sn=0;q.st='';q.until=Date.now()+2200;q.label='눈을 터는 중';gSay(q,pick(['푸하!','에취!','두고 봐!']));if(G.room==='st'){puff(q.x,q.y-20,'#ffffff',22);bell(hz(12),0,.06,.3)}}
function ghostSnow(q,now){if(q.st!=='snow'){q.sn=0;return false}q.walk=false;if(q.room!=='st'||!snowTown()){q.sn=0;q.st='';return false}
  if(q.sn<SNIN&&now>q.snT&&now-(q.hit||0)>230){q.hit=now;q.sn-=.7;puff_(q,q.x,q.y-10,'#ffffff');if(q.sn<=0)ghostSnowOut(q)}return true}
/* 친구가 알려 온 것 */
EMO.snowman='나는 눈사람이다…';
function snwFriend(p,first){const sd=Array.isArray(p.sd)?p.sd:[0],c=num(sd[0],0,1e9),q=Array.isArray(p.sn)?p.sn:[0,0],t=num(q[1],0,1e6),n=num(q[0],0,SNFULL);
  if(!first&&c>seenSd&&F.room===G.room){if(sd[1]===G.pid){if(sd[2])snwOut(`${josa(F.name,'이','가')} 눈을 털어 주었다.`);else for(let i=Math.min(4,c-seenSd);i>0;i--)snwHit()}else{const o=posOf(byPid(sd[1])||cur);if(o)snowPuff(o,4)}}seenSd=c;
  if(t!==fSnT){fSnT=t;if(t)fSnHit=Date.now()}
  if(n>=SNFULL&&!fSnFull&&!first&&here()){if(mySd[1]===F.pid&&Date.now()-coverAt<3000){snwFull(F.name,Fpos);friendUp(1)}else log(`${josa(F.name,'이','가')} 눈사람이 되었다!`)}fSnFull=n>=SNFULL?1:n<SNIN?0:fSnFull}

/* 그리기: 덮인 만큼 발치부터 눈이 차오르고, 다 덮이면 얼굴만 내민 눈사람이 된다 */
function snwBall(g,x,y,rx,ry){for(let j=-ry;j<=ry;j++){const q=Math.round(Math.sqrt(1-(j/(ry+.5))**2)*rx),Y=Math.round(y+j);px(g,x-q,Y,q*2,1,j>ry*.55?'#b9cbe8':j>ry*.1?'#dce7f7':'#f8fbff');px(g,x+q-Math.ceil(q*.3),Y,Math.ceil(q*.3),1,j>ry*.1?'#a9bee0':'#d5e2f5')}}
function snwDraw(g,sp,x,y,f,t,s){const full=s.n>=SNFULL,k=Date.now()-s.hit<150?Math.round(Math.sin(t/16)*2):0,h=Math.round(3+s.n*1.5),X=Math.round(x)+k,Y=Math.round(y),up=full?9:Math.round(s.n*.5);
  shade(g,X,Y,full?22:16+s.n*.5);
  if(full){for(const d of [-1,1]){for(let i=0;i<13;i++)px(g,X+d*(15+i),Y-15-Math.round(i*.6),2,2,'#6b4630');px(g,X+d*24,Y-26,2,5,'#6b4630');px(g,X+d*27,Y-20,4,2,'#6b4630')}}
  drawChar(g,sp,X,Y-up,f,s.n>=SNIN?t-t%1e4+1:t,{noShadow:1});
  if(!full){const w=12+s.n;for(let j=0;j<h;j++){const q=Math.round(Math.sqrt((j+1)/h)*w);px(g,X-q,Y-h+j,q*2,1,j<2?'#ffffff':j<h*.6?'#eef4fd':'#d3e0f3');px(g,X+q-3,Y-h+j,3,1,'#bccde8')}
    if(s.n>2)for(const [a,b] of [[-13,-3],[8,-6],[-4,-2],[14,-2]])px(g,X+a,Y+b,2,1,'#b9cbe8');
    if(s.n>5){px(g,X-9,Y-38-up,18,2,'#ffffff');px(g,X-13,Y-36-up,9,2,'#eef4fd');px(g,X+5,Y-36-up,9,2,'#e2ebf8')}return}
  snwBall(g,X,Y-10,20,12);
  // 목도리와 단추
  px(g,X-14,Y-21,28,5,'#d8434c');px(g,X-14,Y-21,28,1,'#f0747a');for(let i=-12;i<14;i+=6)px(g,X+i,Y-20,2,3,'#fff0dc');px(g,X+(f>0?7:-12),Y-17,5,9,'#c2363f');px(g,X+(f>0?7:-12),Y-9,5,1,'#fff0dc');for(const j of [-13,-8,-3])px(g,X-1,Y+j,3,3,'#2f3550');
  // 머리의 눈, 양동이 모자, 당근 코
  px(g,X-15,Y-43,30,3,'#ffffff');px(g,X-19,Y-40,38,3,'#f2f7fe');px(g,X-20,Y-37,8,3,'#dce7f7');px(g,X+13,Y-37,8,3,'#cfdcf2');
  for(let j=0;j<11;j++)px(g,X-7-Math.floor(j/3),Y-54+j,15+Math.floor(j/3)*2,1,j===8||j===9?'#e8c25a':'#4f78b8');px(g,X-7,Y-54,15,1,'#86a9dc');px(g,X+5,Y-53,3,7,'#3c609b');
  const N=X-1,V=Y-up-16;for(let i=0;i<6;i++)px(g,f>0?N+i:N+1-i,V+(i>3?1:0),1,i<2?4:i<4?3:1,i%3===2?'#d86a1c':'#f58b2e')}
