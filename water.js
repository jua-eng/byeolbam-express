/* ===== 바가지로 물 끼얹기: 온천칸에서 빌려 열차 안에서만 든다 ===== */
ITEMS.dipper=['바가지','온천칸에서 빌린 바가지. F로 물을 끼얹는다'];ICON.dipper=['........','.......n','......nn','.oooon..','ocBBco..','occcco..','.oooo...','........'];
EMO.wet='앗, 차가워!';EMO.wake='푸핫! 누구야!';
const DIPMAX=3,DIPR=105,DIPFLY=260,WETT=14e3;
let dipAt=0,mySp=[0,0],seenSp=0,fDip=0;let waters=[],puddles=[];
const wetNow=p=>(p.wet||0)>Date.now();
const dipIn=()=>G.room==='onsen';
function dipTake(){if(P.hold?.n)return toast('들고 있는 것부터 마저 먹어 주세요');P.fish=null;P.hold={k:'dipper',n:0,at:0,w:DIPMAX,wc:bbNow()};bell(hz(4),0,.06,.25);puff(P.x+P.face*12,P.y-12,'#a9e0e4',8);log('바가지에 물을 가득 떴다. F를 누르면 끼얹는다. 세 번 쓸 수 있고, 열차 안 어디든 들고 다닐 수 있다.');pushPresence(1);renderUI()}
function dipFill(){P.hold.w=DIPMAX;P.hold.wc=bbNow();dipAt=0;bell(hz(4),0,.06,.25);puff(P.x+P.face*12,P.y-12,'#a9e0e4',8);log('바가지에 물을 다시 가득 떴다.');pushPresence(1);renderUI()}
function dipBack(){P.hold=null;log('바가지를 제자리에 돌려놓았다.');pushPresence(1);renderUI()}
/* 끼얹을 상대: 바라보는 쪽에서 가장 가까운 사람 */
const dipAims=()=>[...crew.filter(c=>withF(c,()=>Fpos&&here()&&!F.p.tut)).map(c=>({f:c,x:posOf(c).x,y:posOf(c).y})),...ghosts().filter(q=>q.room===G.room&&q.st!=='carried').map(q=>({q,x:q.x,y:q.y})),...npcs().filter(o=>o.t!=='ghost').map(o=>({o,x:npcAt(o)[0],y:npcAt(o)[1]}))];
const dipAim=to=>dipAims().filter(q=>!to||q.f&&q.f===to.c||q.q&&q.q===to.gh||q.o&&q.o===to).map(q=>[q,Math.hypot(q.x-P.x,(q.y-P.y)*1.3)]).filter(q=>q[1]<DIPR).sort((a,b)=>a[1]+((a[0].x-P.x)*P.face<-6?60:0)-b[1]-((b[0].x-P.x)*P.face<-6?60:0))[0]?.[0];
function splash(to){const h=P.hold,n=Date.now();if(h?.k!=='dipper'||!playable()||n-dipAt<650)return;
  if(!h.w){if(dipIn())return dipFill();return toast('바가지가 비었어요. 온천칸에서 다시 뜰 수 있어요')}
  dipAt=n;h.w--;P.go=null;const c=dipAim(to);
  if(c&&Math.abs(c.x-P.x)>3)P.face=c.x>P.x?1:-1;const x1=c?c.x:clamp(P.x+P.face*62,10,roomW(G.room)-10),y1=c?c.y:P.y;
  mySp=[mySp[0]+1,c?.f?fOf(c.f).pid:0,c?.o?npcKey(c.o):'',Math.round(x1),Math.round(y1),h.wc||''];pour(P.x,P.y,P.face,x1,y1,c?.f||c?.q?26:c?22:0,h.wc);
  if(c)setTimeout(()=>{if(!on)return;if(c.q){c.q.wet=Date.now()+WETT;gSay(c.q,c.q.st==='lie'?'푸핫! 누구야!':pick(['앗, 차가워!','꺄악!','두고 봐!']),2000)}else if(c.o&&npcHeld(c.o)!=='ice')npcDo(c.o,'wet')},DIPFLY);
  if(c?.f){setFocus(c.f);withF(c.f,()=>friendUp(1))}log(c?`${aimName(c)}에게 물을 촤악 끼얹었다!`:'물이 바닥에 촤악 쏟아졌다.');pushPresence(1);renderUI()}
/* 물줄기와 소리, 바닥에 남는 물웅덩이 */
function pour(x,y,f,x1,y1,up,wc){const c=bbHex(wc),rn=roomN;waters.push({c,x0:x+f*14,y0:y-14,x1,y1:y1-(up||2),at:Date.now()});[0,.03,.07].forEach((q,i)=>bell(hz(14-i*5),q,.045,.12));setTimeout(()=>{if(rn!==roomN)return;puff(x1,y1-(up||4),c||'#bfe9f5',14);puff(x1,y1-(up||4),'#ffffff',8);bell(hz(-7),0,.08,.18);bell(hz(19),.05,.04,.2);if(!inTub(x1,y1)){puddles.push({c,x:x1,y:y1,at:Date.now()});puddles=puddles.slice(-8)}},DIPFLY)}
/* 온천탕 안에서는 맨손으로 물을 뿌린다. 옆에 있는 사람이 맞으면 찰랑 밀려난다 */
const inTub=(x,y)=>G.room==='onsen'?x>150&&x<410&&y>136&&y<206:G.room==='st'&&onSea(x,y),WETS=['wet5','wet2','wet3','wet4'];Object.assign(EMO,{wet2:'어푸어푸!',wet3:'푸하하!',wet4:'두고 봐!',wet5:'앗, 뜨거!'});
const tubAim=()=>P.sit?.bath||P.sit?.tub?dipAim():null,aimName=c=>c.f?fOf(c.f)?.name:c.q?c.q.o.name:npcName(c.o);let tubNear='';
function tubSplash(to){const n=Date.now();if(!P.sit?.bath&&!P.sit?.tub||!playable()||n-dipAt<420)return;dipAt=n;P.go=null;const c=dipAim(to);if(c&&Math.abs(c.x-P.x)>3)P.face=c.x>P.x?1:-1;
  const x1=c?c.x:clamp(P.x+P.face*46,10,roomW(G.room)-10),y1=c?c.y:P.y,up=c?.f||c?.q?26:c?22:0;mySp=[mySp[0]+1,c?.f?fOf(c.f).pid:0,c?.o?npcKey(c.o):'',Math.round(x1),Math.round(y1),bbNow()];puff(P.x+P.face*14,P.y-2,bbNow()?mix(bbHex(bbNow()),'#ffffff',.5):'#e6fbf5',7);pour(P.x,P.y+4,P.face,x1,y1,up,bbNow());
  if(c)setTimeout(()=>{if(!on)return;const q=c.q;if(q){if(q.st!=='bath')q.wet=Date.now()+WETT;gSay(q,pick(['어푸어푸!','푸하하!','두고 봐!','앗, 뜨거워!']),1600);if(q.st==='bath'&&R(5)<3)setTimeout(()=>{if(!on||!(P.sit?.bath||P.sit?.tub)||q.st!=='bath')return;pour(q.x,q.y+4,P.x>q.x?1:-1,P.x,P.y,26,bbNow());const rn=roomN;setTimeout(()=>{if(on&&rn===roomN)soaked(q.o.name,q.x)},DIPFLY)},700)}else if(c.o&&npcHeld(c.o)!=='ice')npcDo(c.o,'wet')},DIPFLY);
  G.calm=clamp(G.calm+1,0,100);if(c?.f){setFocus(c.f);withF(c.f,()=>friendUp(1))}log(c?`${aimName(c)}에게 ${G.room==='onsen'?'온천물':'바닷물'}을 촥 뿌렸다! ㅋㅋㅋ`:'첨벙첨벙 물장구를 쳤다.');pushPresence(1);renderUI()}
/* 내가 맞았을 때 */
function soaked(who,from){const nm=who||'친구';if(P.sit?.bath){const x=from??P.x;P.sit.mv=1;P.go=null;P.x=clamp(P.x+(x>P.x?-9:9),167,393);puff(P.x,P.y-2,'#e6fbf5',10);emote(pick(WETS));log(`${nm}에게 온천물을 맞았다! F로 되갚아 주자.`);pushPresence(1);return}
  if(P.pit){emote('wet');log(`${nm}에게 물벼락을 맞았다. 모래가 축축하다.`);return}
  P.wet=Date.now()+WETT;G.warm=Math.max(20,G.warm-3);if(P.lie){getUp();emote('wake');log(`${nm}의 물벼락에 잠이 확 깼다!`)}else{emote('wet');log(`${nm}에게 물벼락을 맞았다! 홀딱 젖었다.`)}pushPresence(1);renderUI()}
function dipDraw(g,x,y,f,at,full,look,t){const e=(Date.now()-(at||0))/320,a=e<1?-.9+Math.sin(Math.min(1,e*1.6)*Math.PI/2)*2.1:0;g.save();g.translate(Math.round(x+f*12),Math.round(y-10));g.scale(f,1);g.rotate(a);px(g,-2,-2,8,3,'#8a5c3c');px(g,-2,-2,8,1,'#b58258');px(g,5,-5,13,6,'#5b3a26');px(g,6,1,11,2,'#5b3a26');px(g,8,3,7,1,'#5b3a26');px(g,6,-5,11,6,'#c69a63');px(g,7,1,9,1,'#b98457');px(g,8,2,7,1,'#8a5c3c');px(g,5,-6,13,2,'#e3bd86');if(full){px(g,6,-6,11,2,typeof full==='string'?full:'#8fd8ea');px(g,7+(t/200|0)%6,-6,3,1,'#ffffff')}else px(g,6,-5,11,1,'#6b4630');g.restore();px(g,x+f*12-2,y-12,4,4,SKINS[look.s]?.[1]||'#ffe3d0')}
/* 젖은 모습: 머리에서 물이 뚝뚝 */
function wetDraw(g,x,y,t){px(g,x-13,y-1,26,3,'rgba(140,200,225,.4)');for(const [a,b,h] of [[-14,-30,6],[-8,-37,4],[2,-39,5],[9,-35,4],[13,-28,7],[-11,-14,4],[8,-10,5]]){px(g,x+a,y+b,2,h,'rgba(150,215,240,.85)');px(g,x+a,y+b,1,2,'#ffffff')}for(let i=0;i<8;i++){const q=(t/620+i*.37)%1,X=x-15+i*4.3;px(g,X,y-28+q*q*28,2,3,`rgba(160,222,245,${1-q*.5})`)}}
function waterFloor(list,g){const n=Date.now();puddles=puddles.filter(p=>n-p.at<9000);for(const p of puddles)list.push({b:.5,f:()=>{const a=clamp((9000-(n-p.at))/2500,0,1)*.45,w=clamp((n-p.at)/200,.3,1);g.fillStyle=p.c?rgba_(p.c,Math.min(1,a*1.4)):`rgba(120,190,220,${a})`;g.beginPath();g.ellipse(p.x,p.y,17*w,5*w,0,0,TAU);g.fill();g.beginPath();g.ellipse(p.x+13*w,p.y+3,5*w,2*w,0,0,TAU);g.fill();px(g,p.x-7,p.y-2,6,1,`rgba(255,255,255,${a*1.5})`)}})}
function waterDraw(g){const n=Date.now();waters=waters.filter(w=>n-w.at<DIPFLY+160);for(const w of waters)for(let i=0;i<26;i++){const q=(n-w.at)/DIPFLY-i*.018;if(q<0||q>1)continue;const s=Math.sin(i*2.7)*7*q,X=w.x0+(w.x1-w.x0)*q+s*.4,Y=w.y0+(w.y1-w.y0)*q-Math.sin(q*Math.PI)*20+s,z=3+(i%3);px(g,X-z/2,Y-z/2,z,z,i%4?i%2?w.c||'#8fd8ea':w.c?mix(w.c,'#ffffff',.45):'#bfe9f5':'#ffffff')}}
function waterStep(){const tn=(q=>q?aimName(q):'')(tubAim());if(tn!==tubNear){tubNear=tn;renderUI()}if(P.hold?.k==='dipper'&&!CARS[G.room]){P.hold=null;log('바가지는 열차에 두고 내렸다.');pushPresence(1);renderUI()}if(P.wet&&!wetNow(P)){P.wet=0;log('이제 다 말랐다.');pushPresence(1);renderUI()}}
const waterPub=()=>({sp:mySp,wt:wetNow(P)?1:0});
function waterFriend(p,first){const s=Array.isArray(p.sp)?p.sp:[0],n=num(s[0],0,1e9);if(!first&&n>seenSp&&F.room===G.room){fDip=Date.now();const rn=roomN;const me=s[1]===G.pid,oc=me?null:byPid(s[1]),nm=F.name,fx=F.x,o=!me&&npcs().find(o=>npcKey(o)===s[2]),x=me?P.x:num(s[3],0,720,F.x),y=me?P.y:num(s[4],60,640,F.y);pour(F.x,F.y,x>=F.x?1:-1,x,y,me||oc?26:o?22:0,BOMBS[s[5]]?s[5]:'');if(me)setTimeout(()=>{if(on&&rn===roomN)soaked(nm,fx)},DIPFLY);else if(o)setTimeout(()=>{if(npcHeld(o)!=='ice')npcDo(o,'wet')},DIPFLY)}seenSp=n}
ACT.bucket=o=>[...(P.hold?.k==='dipper'?[...(P.hold.w<DIPMAX?[['바가지에 물을 다시 뜬다',dipFill]]:[]),['바가지를 돌려놓는다',dipBack]]:[['바가지에 물을 떠서 든다',dipTake]]),['내 몸에 물을 끼얹는다',()=>{feel(6,6);puff(P.x,P.y-30,'#a9e0e4',14);say(o.n,'촤아. 하루가 씻겨 내려간다.')}]];
const basket1=ACT.basket;ACT.basket=o=>[...(wetNow(P)?[['수건으로 물기를 닦는다',()=>{P.wet=1;feel(4,2);toast('뽀송뽀송해졌어요')}]]:[]),...basket1(o)];
