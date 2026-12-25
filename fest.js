/* 잠자리채와 나비(바다마을), 널뛰기와 폭죽(등불마을), 위로 쌓이는 말풍선 */
const BUGS=[['흰나비','#ffffff','#c9d6ea',3],['노랑나비','#ffe07a','#e8a93a',3],['파란나비','#7cc0ff','#3f78cc',6],['호랑나비','#ff9f45','#4a2a22',9],['무지개나비','#ff9ad0','#8f7bff',20]];
BUGS.forEach(([n,a,b,p],i)=>{const k='bug'+i,A=['w','y','c','o','p'][i],B=['l','O','B','k','V'][i];ITEMS[k]=[n,'바다마을에서 잡은 나비. 가방에서 누르면 날려 준다'];PRICE[k]=p;ICON[k]=['........','AA....AA','AAA..AAA','ABAkkABA','.AAkkAA.','.ABkkBA.','.BB..BB.','........'].map(r=>r.replace(/A/g,A).replace(/B/g,B))});
ITEMS.net=['잠자리채','손에 들고 F를 누르면 휘두른다'];ICON.net=['.wwww...','wwwwww..','wwwwww..','wwwwww..','.wwwwn..','.....nn.','......nn','.......n'];
const use1=use;use=function(k){if(k.startsWith('bug')){if(!G.items[k])return;add(k,-1);freed.push({k:+k.slice(3),x:P.x,y:P.y-24,at:performance.now()});log(`${josa(ITEMS[k][0],'을','를')} ${bgFly(+k.slice(3))?'날려 보냈다':'땅에 놓아주었다'}.`);feel(0,4);bell(hz(19),0,.06,.6);return renderUI()}return use1(k)};
let freed=[],swAt=0,mySw=0,myBk=[0],seenBk=0,seenSw=0,fSw=0,fFall=0,wasFl=0;
const fallen=()=>!!P.fall&&Date.now()-P.fall<1600;

/* ===== 나비: 열차가 도착한 시각을 기준으로 움직여서 두 화면에서 같은 자리에 보인다 ===== */
const caught=()=>[...(G.bf?.v===line().v?G.bf.k:[]),...crew.flatMap(c=>{const b=fOf(c).p.bf;return Array.isArray(b)&&b[0]===line().v?b.slice(1,9):[]})];
function bugDraw(g,x,y,k,t,a=1,b){if(BGS[k])return bugSprite(g,x,y,k,t,a,b);if(b)return flyS(g,x,y,k,t,a);const [,c,d]=BUGS[k],w=[5,3,1,3][Math.floor(t/90)%4];x=Math.round(x);y=Math.round(y);g.globalAlpha=a;for(const s of [-1,1]){const X=(o,n)=>s>0?x+o:x-o-n+1;px(g,X(1,w),y-3,w,4,d);px(g,X(1,w),y-3,Math.max(1,w-1),3,c);px(g,X(1,Math.max(1,w-1)),y+1,Math.max(1,w-1),3,d);px(g,X(1,Math.max(1,w-2)),y+1,Math.max(1,w-2),2,k===4?'#9fe8d0':c);if(w>3&&k>2)px(g,X(3,1),y-2,1,1,k===3?d:'#fff')}px(g,x,y-3,1,7,'#3a2a30');px(g,x-1,y-5,1,1,'#3a2a30');px(g,x+1,y-5,1,1,'#3a2a30');g.globalAlpha=1}

/* ===== 잠자리채 ===== */
ACT.netbin=o=>[G.items.net?P.hold?.k==='net'?['잠자리채를 돌려놓는다',()=>{P.hold=null;add('net',-1);pushPresence(1);renderUI()}]:['잠자리채를 든다',()=>hold('net')]:['잠자리채를 하나 가져간다',()=>{add('net');if(!P.hold?.n){P.hold=null;hold('net')}toast('F로 휘둘러요. 나비나 곤충이 가까이 있을 때!')}],['살펴본다',tell(o.n,'마을마다 사는 나비와 곤충이 다르다. 잡은 곤충은 곤충 도감에 실린다고 적혀 있다.')]];
DRAW.netbin=(g,o,t)=>{for(const [x,h,c] of [[6,26,'#ffffff'],[13,32,'#ffe9f0'],[20,24,'#e6f6ff']]){px(g,x,16-h+14,1,h,'#a6764f');for(let j=-5;j<=5;j++){const q=Math.sqrt(1-(j/5.5)**2)*5;px(g,x-q,16-h+9+j,q*2+1,1,j%2?c:mix(c,'#8fa8c8',.25))}}px(g,2,14,22,16,'#5f9a78');px(g,2,14,22,3,'#8fd0a5');px(g,2,28,22,2,'#3f6b58');px(g,8,19,10,6,'#fff8e6')};
/* 휘두르기: 손을 축으로 앞으로 크게 돈다 */
function netDraw(g,x,y,f,sw,look){const e=(Date.now()-(sw||0))/300,a=e<1?-.5+Math.sin(Math.min(1,e*1.5)*Math.PI/2)*2.3:e<1.7?1.8-(e-1)/.7*1.5:.3;g.save();g.translate(Math.round(x+f*10),Math.round(y-9));g.scale(f,1);if(e<.75){g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.moveTo(0,0);g.arc(0,0,38,-Math.PI/2-.5,-Math.PI/2+a);g.fill()}g.rotate(a);px(g,-1,-25,2,29,'#8a5c3c');px(g,-1,-25,1,29,'#c08a5a');for(let j=-7;j<=7;j++){const q=Math.sqrt(1-(j/7.5)**2)*7;px(g,-q,-32+j,q*2,1,j%2?'rgba(255,255,255,.85)':'rgba(205,225,245,.85)')}g.strokeStyle='#e2607c';g.lineWidth=1.6;g.beginPath();g.arc(0,-32,7,0,TAU);g.stroke();g.restore();px(g,x+f*10-2,y-11,4,4,SKINS[look.s]?.[1]||'#ffe3d0')}
function swing(){const n=Date.now();if(P.hold?.k!=='net'||!playable()||n-swAt<450)return;swAt=P.sw=n;mySw++;P.go=null;const c=[...crew.filter(c=>withF(c,()=>Fpos&&here()&&canHit())).map(posOf),...ghosts().filter(q=>q.room===G.room&&hitN(q)),...npcAim(),...bugs()].filter(q=>Math.hypot(q.x-P.x,(q.y-P.y)*1.2)<42).sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x))[0];if(c&&Math.abs(c.x-P.x)>3)P.face=c.x>P.x?1:-1;bell(hz(-8),0,.05,.1);pushPresence(1);setTimeout(swingHit,130)}
const canHit=()=>{const p=live();return p&&!p.fl&&!p.lie&&!p.pt&&!p.nl&&!p.rd};
const hitN=q=>hitG(q)||!q.yank&&q.st==='bath';const hitG=q=>!q.yank&&!['carried','pit','fall','nol','lie','bath','snow'].includes(q.st);
function swingHit(){if(!on||P.hold?.k!=='net')return;const f=P.face,near_=(q,dy)=>{const dx=(q.x-P.x)*f;return dx>-10&&dx<42&&Math.abs(q.y-P.y)<dy};let got=0;
  for(const b of bugs())if(near_(b,26)&&got<2){got++;const v=line().v;if(G.bf?.v!==v)G.bf={v,k:[]};G.bf.k.push(b.key);G.bf.k=G.bf.k.slice(-60);const k='bug'+b.k;add(k);cntUp(k);(G.alb.bug||={})[k]=1;puff(b.x,b.y-b.z,BUGS[b.k][1],14);ding();feel(0,5);log(`${josa(BUGS[b.k][0],'을','를')} 잡았다!`);toast(`${josa(BUGS[b.k][0],'을','를')} 잡았어요!`);save()}
  {const H=crew.filter(c=>withF(c,()=>Fpos&&here()&&canHit()&&near_(Fpos,18)));if(H.length){myBk=[myBk[0]+1,...H.map(c=>fOf(c).pid)];setFocus(H[0]);for(const c of H)bonk(posOf(c))}}
  for(const q of ghosts())if(q.room===G.room&&hitN(q)&&near_(q,18)){palTake(q);if(q.st==='bath'){dunkG(q);continue}gLeave(q);q.path=[];q.then=q.next=null;q.hold=null;q.st='fall';q.fallAt=Date.now();q.f=q.x>P.x?-1:1;q.label='머리를 문지르는 중';gSay(q,'아야!',1700);bonk(q)}
  if(!got)npcNet(near_);pushPresence(1);renderUI()}
const bonk=p=>{puff(p.x,p.y-34,'#fff0b0',12);bell(hz(2),0,.12,.12);bell(hz(-6),.05,.1,.2)};
/* 잠자리채를 들고 클릭: 가까운 나비나 친구면 휘두르고, 먼 나비면 그쪽으로 걸어간다 */
function netClick(x,y,o){if(o&&!['friend','ghost'].includes(o.act)&&!['folk','npc','waiter'].includes(o.t))return false;const d=Math.hypot(x-P.x,y-P.y+18);if(o){if(d<46){swing();return true}return false}const b=bugs().find(b=>Math.hypot(b.x-x,b.y-b.z-y)<15);if(b){if(Math.hypot(b.x-P.x,b.y-P.y)<40)swing();else route([b.x,clamp(b.y,135,roomH('st')-11)],null);return true}return false}
function fallDown(){P.roll=0;if(P.sit?.tub&&G.room==='onsen')standUp();if(P.sit?.bath&&!P.rid&&!iced())return dunk();if(P.rid||P.pit||snwIn()||P.nol||P.lie||P.sit?.bath||iced()){emote('ouch');return}if(P.carry)putDown();standUp();P.fish=P.go=null;keys.clear();P.fall=Date.now();if(Fpos)P.face=Fpos.x>P.x?1:-1;emote('ouch');bonk(P);log(`${F.name}의 잠자리채에 맞았다! 아야.`);pushPresence(1);renderUI()}
function fallDraw(g,sp,x,y,f,at,t,roll){const e=Date.now()-at,q=clamp(Math.min(e/170,(1600-e)/260),0,1),b=e<420?Math.abs(Math.sin(e/420*Math.PI))*5:0;const rl=roll?clamp(1-e/480,0,1):0;if(!rl)shade(g,x-f*2*q,y,12+6*q);y-=rl*30;g.save();g.translate(Math.round(x+f*18*q),Math.round(y-11*q-b));g.rotate(-f*q*Math.PI/2+rl*TAU);drawChar(g,sp,0,0,f,t,{noShadow:1,sleep:1});g.restore();
  if(q===1)for(let i=0;i<3;i++){const a=t/260+i*TAU/3;const X=x-f*13+Math.cos(a)*13,Y=y-30+Math.sin(a)*4;px(g,X-1,Y,3,1,'#ffe58a');px(g,X,Y-1,1,3,'#ffe58a')}}

/* ===== 널뛰기 =====
   널은 둘이고 NBS가 하나씩 맡는다. 누가 어느 널에 있는지는 서 있는 x로 안다(nolI).
   굴러서 상대를 띄우는 쪽이 nj=[번호, 높이, 연속, 판정]을 보낸다. 받은 쪽은 떠올랐다가, 판에 닿는 순간 E를 맞춰 다시 상대를 띄운다 */
const NXS=[114,838],NY=418,NARM=40,NBS=NXS.map(()=>({seq:0,h:18,cb:0,down:-1,fly:null,k:0,last:0}));let myNj=0,best=0;
const nolI=x=>x>(NXS[0]+NXS[1])/2?1:0,myNol=()=>P.nol?.i||0;
const nolGhost=()=>ghosts().find(q=>q.st==='nol'&&q.own&&q.side===-P.nol?.side&&nolI(q.x)===myNol());
const nolCrew=(s,i=myNol())=>findF(()=>F.room==='st'&&nolI(F.x)===i&&(s?live().nl===s:!!live().nl)); // i번 널에 올라 있는 친구
const nolMate=()=>{if(!P.nol)return null;return nolCrew(-P.nol.side)||nolGhost()||null};
const nolArc=(s,i)=>{const f=NBS[i].fly;if(!f||f.side!==s)return 0;const q=clamp((Date.now()-f.at)/f.dur,0,1);return f.h*4*q*(1-q)};
const nolUp=(s,x)=>{if(!s)return 0;const i=nolI(x),B=NBS[i];return B.fly?.side===s?Math.max(nolArc(s,i),1):s===B.down?1:9};
const upAt=(s,y,x)=>s?{dx:0,dy:-nolUp(s,x)}:y?{dx:0,dy:-yUp(y)}:null;
ACT.nol=o=>{const i=o.i|0,taken=fOf(nolCrew(0,i))?.name;return[[taken?`${taken}의 맞은편에 올라선다`:'널에 올라선다',()=>nolOn(i)],['살펴본다',tell(o.n,'판에 닿는 순간 발을 구르면 상대가 더 높이 뜬다. 열 번 이으면 폭죽이 터진다.')]]};
function nolOn(i=nolI(P.x)){const a=nolCrew(-1,i),b=nolCrew(1,i),NX=NXS[i],B=NBS[i];if(a&&b)return toast(`${fOf(a).name}, ${josa(fOf(b).name,'이','가')} 뛰는 중이에요. 다른 널로 가거나, 끝나면 올라가요`);if(P.carry)putDown();const s=a?1:b?-1:P.x<NX?-1:1;standUp();P.fish=P.go=null;P.hold&&!P.hold.n&&(P.hold=null);keys.clear();P.nol={i,side:s,press:0,land:0};P.x=NX+s*NARM;P.y=NY;P.face=-s;B.fly=null;B.h=18;B.cb=0;B.down=s;best=0;log('널에 올라섰다. 둘이 다 오르면 E로 시작한다.');if(!F)nolCall();pushPresence(1);renderUI()}
function nolCall(){const q=ghosts().find(q=>!['carried','pit','nol'].includes(q.st));if(!q||!P.nol)return;const X=()=>NXS[myNol()]-P.nol.side*NARM;palTake(q);gLeave(q);if(q.room!=='st'){q.room='st';q.x=88;q.y=142}q.hold=null;q.follow=0;q.goal='';q.next=null;q.side=-P.nol.side;q.label='널뛰기하러 오는 중';gTo(q,X(),NY+6);q.then=()=>{if(!P.nol)return;q.st='nol';q.side=-P.nol.side;q.x=X();q.y=NY;q.f=-q.side;q.label='널을 뛰는 중';gSay(q,'시작!');renderUI()};q.until=0;gSay(q,'같이 뛰자!')}
function nolOff(){if(!P.nol)return;const B=NBS[P.nol.i];if(B.fly?.side===P.nol.side){P.nol.off=1;return}P.nol=null;P.y=NY+11;B.fly=null;if(best>2)log(`널뛰기에서 ${best}번 이어 뛰었다.`);save();pushPresence(1);renderUI()}
function nolLaunch(i,s,h){const B=NBS[i];B.fly={side:s,at:Date.now(),h,dur:520+h*11};B.down=-s;B.last=Date.now();clack(.4);bell(hz(2+h/5),0,.09,.25);puff(NXS[i]-s*NARM,NY,'#c9b38a',5)}
const nolPosOf=(i,s)=>()=>{const x=NXS[i]+s*NARM;return{x,y:NY-nolUp(s,x)}};
/* 내 널에서 s쪽이 k 판정으로 굴러 상대를 띄운다 */
function nolStomp(s,k){const i=myNol(),B=NBS[i];B.h=k===0?Math.min(74,B.h+9):k===1?Math.min(74,B.h+3):Math.max(14,B.h*.55);B.cb=k===2?0:B.cb+1;B.seq++;judge(nolPosOf(i,s),k,B.cb);nolLaunch(i,-s,B.h);nolBonus(i);if(F&&(s===P.nol?.side||nolMate()?.o))myNj=[B.seq,Math.round(B.h),B.cb,k,s];pushPresence(1)}
function nolBonus(i){const cb=NBS[i].cb,mine=P.nol?.i===i;if(mine)best=Math.max(best,cb);if(!cb||cb%5)return;if(mine)feel(3,6);addFire(NXS[i]+R(60)-30,cb%10?R(5):5);if(!mine)return;if(cb%10===0){withF(nolCrew(-P.nol.side),()=>friendUp(2));G.won+=1;log(`널뛰기 ${cb}번 연속! 은화 한 닢이 튀어나왔다.`);toast(`${cb}번 연속!`);ding();save()}}
function nolPress(){const p=P.nol,n=Date.now();if(!p)return;const B=NBS[p.i],m=nolMate();if(!m)return toast(F?'친구 한 명이 맞은편에 올라와야 해요':'맞은편에 누가 올라와야 해요');
  if(B.fly?.side===p.side){if(!p.press)p.press=n;return}
  if(p.land){const d=n-p.land;p.land=0;return nolStomp(p.side,d<=100?0:1)}
  if(!B.fly&&n-B.last>1500){B.h=12;B.cb=0;nolStomp(p.side,1)}}
function nolStep(){const p=P.nol,n=Date.now();NBS.forEach((B,i)=>{const f=B.fly;if(p?.i!==i&&f&&n>=f.at+f.dur){B.fly=null;B.down=f.side;if(G.room==='st')clack(.2)}});if(!p)return;
  if(G.room!=='st'||line().k!==1){P.nol=null;return}const B=NBS[p.i];P.x=NXS[p.i]+p.side*NARM;P.y=NY;P.face=-p.side;const f=B.fly;if(!nolMate())p.land=0;
  if(f&&n>=f.at+f.dur){B.fly=null;B.down=f.side;B.last=n;clack(.3);if(p.off)return nolOff();const m=nolMate();if(!m){B.cb=0;return}
    if(f.side===p.side){const L=f.at+f.dur,e=p.press?L-p.press:0;if(p.press){p.press=0;nolStomp(p.side,e<=100?0:e<=210?1:2)}else p.land=L}
    else if(m.o){const q=Math.random();nolStomp(f.side,q<.55?0:q<.92?1:2)}}
  if(p.land&&n-p.land>210){p.land=0;if(nolMate())nolStomp(p.side,2)}}
DRAW.nol=(g,o,t)=>{const c=52,y=14,d=NBS[o.i|0].down;px(g,c-9,y-2,18,7,'#b8473f');px(g,c-9,y-2,18,2,'#e2705f');for(let x=-52;x<52;x++){const h=Math.round(-x*d/52*5);px(g,c+x,y-4-h,1,3,Math.abs(x)>46?'#e2505f':x%13?'#d9a45e':'#b27c40');px(g,c+x,y-1-h,1,1,'#7a5030')}for(const x of [-47,40])px(g,c+x,y-4-Math.round(-x*d/52*5),8,1,'#ffd98a')};

/* ===== 폭죽 ===== */
let fires=[],myFw=0,seenFw=0,fwAt=0,fFwAt=0,fFwC=null;
const FWC=['#ff7a8a','#ffd36b','#7be0a8','#7ab8ff','#d9a0ff','#ff9ad0'];
/* y0: 쏘아 올리는 높이. 거기서 위로 올라가 터진다 */
function addFire(x,c,y0=404){fires.push({x,c,y0,y:Math.max(60,y0-72)+R(22),at:performance.now(),s:R(999)});bell(hz(16),0,.05,.5);setTimeout(()=>{clack(.7);bell(hz(9+c),0,.06,1)},700)}
function fireUp(){const n=Date.now();if(n-fwAt<600)return;fwAt=n;const c=R(5);myFw=[(myFw?.[0]||0)+1,c];addFire(P.x+P.face*8,c,P.y-14);feel(0,2);fireDuo();pushPresence(1)}
function fireDuo(){if(Math.abs(fwAt-fFwAt)<1500&&fOf(fFwC)?.room==='st'&&G.room==='st'){const c=fFwC;fwAt-=1500;fFwAt=0;setTimeout(()=>{addFire((P.x+(fOf(c)?.x??P.x))/2,5,Math.min(P.y,fOf(c)?.y??P.y)-14);log(`${josa(fOf(c)?.name||'친구','과','와')} 동시에 쏘아 올렸다. 하트 불꽃이다!`);withF(c,()=>friendUp(1));ding()},350)}}
DRAW.fwbox=(g,o,t)=>{for(const [x,c] of [[4,'#ff7a8a'],[11,'#ffd36b'],[18,'#7ab8ff'],[25,'#d9a0ff']]){px(g,x,2,5,12,c);px(g,x,6,5,2,'#ffffff');px(g,x+1,0,3,2,mix(c,'#000000',.2));px(g,x+2,-3,1,3,'#fff3cf')}px(g,0,10,34,16,'#8a4a3a');px(g,0,10,34,2,'#b8705a');px(g,0,18,34,1,'#5f2f26');px(g,11,13,12,9,'#f6cf5e');px(g,15,15,4,5,'#b23c40')};
function festSky(g,r){const t=performance.now();fires=fires.filter(f=>t-f.at<2500);if(r!=='st')return;for(const f of fires){const e=t-f.at;if(e<700){const q=e/700,y=f.y0-(f.y0-f.y)*(1-(1-q)**2);for(let i=0;i<5;i++)px(g,f.x+Math.sin(e/40+i)*1,y+i*4,2,3,i?'rgba(255,220,140,'+(.7-i*.13)+')':'#ffffff');glow(g,f.x,y,14,'#ffcf87',.6);continue}
    const q=(e-700)/1800,d=1-(1-q)**3,heart=f.c===5,a=q>.55?(1-q)/.45:1,c=FWC[f.c];glow(g,f.x,f.y,heart?90:70,c,.16*a);g.globalAlpha=a;for(let i=0;i<48;i++){const w=i/48*TAU,l=heart?1:i%3?1:.6;let X=Math.cos(w)*46*l,Y=Math.sin(w)*46*l;if(heart){X=16*Math.sin(w)**3*3.4;Y=-(13*Math.cos(w)-5*Math.cos(2*w)-2*Math.cos(3*w)-Math.cos(4*w))*3.4}for(let j=0;j<3;j++){const k=d-j*.07;if(k<=0)continue;px(g,f.x+X*k,f.y+Y*k+q*q*16,j?1:2,j?1:2,j?c:(i+Math.floor(t/90))%4?c:'#ffffff')}}g.globalAlpha=1}}

/* ===== 그리기, 매 프레임 ===== */
function festDraw(g,t,r){if(r==='st')for(const b of bugs()){if(b.gr)continue;g.fillStyle=`rgba(40,30,20,${.16*b.a})`;g.beginPath();g.ellipse(b.x,b.y,3,1,0,0,TAU);g.fill();bugDraw(g,b.x,b.y-b.z,b.k,t+b.key*70,b.a,b)}
  freed=freed.filter(b=>t-b.at<4000);for(const b of freed){const e=(t-b.at)/1000;if(!bgFly(b.k)){bugSprite(g,b.x+e*26,b.y+20,b.k,t,Math.min(1,4-e),{f:1,mv:1});continue}bugDraw(g,b.x+Math.sin(e*3)*16,b.y-e*24,b.k,t,Math.min(1,4-e),{})}
  if(P.nol&&r==='st'){const p=P.nol,f=NBS[p.i].fly;if(f?.side===p.side){const l=f.at+f.dur-Date.now(),w=8+clamp(l/18,0,40),ok=l<210;g.strokeStyle=ok?'#fff3a0':'rgba(255,255,255,.65)';g.lineWidth=ok?2:1;g.beginPath();g.ellipse(P.x,NY,w,w*.32,0,0,TAU);g.stroke()}}}
function festStep(dt){nolStep();yankStep(dt);const sayIn=(k,s)=>{if(s&&CS[k].last!==s){CS[k].last=s;if(Date.now()-s.at<2000){CS[k].a.unshift({t:s.t,at:Date.now()});CS[k].a.length=Math.min(5,CS[k].a.length)}}};sayIn('m',mySay);eachF(()=>sayIn('f',fsay));
  if(P.fall&&!fallen()){P.fall=0;pushPresence(1);renderUI()}}
function festGhost(q,now,L){if(q.yank){const y=q.yank,e=clamp((now-y.at)/YD,0,1);if(now>=y.at){q.x=y.x0+(y.x1-y.x0)*e;q.y=y.y0+(y.y1-y.y0)*e;q.st=y.w?'bath':''}if(e>=1){q.yank=null;if(y.b){q.back=226;gStay(q,16e3,'온천에 몸을 담그는 중','bath');if(!y.w&&q.room===G.room)hookSplash(q.x,q.y);return true}q.until=now+1800;q.label='어리둥절한 중'}return true}if(q.st==='fall'){if(now-q.fallAt<1600)return true;q.st='';q.until=now+1200;return false}
  if(q.st==='nol'){if(P.nol&&!L.moving&&!nolCrew(-P.nol.side)&&q.side===-P.nol.side)return true;q.st='';q.y=NY+11;q.until=now+800;gSay(q,'재밌었다!');return false}
  if(!P.nol&&q.label==='널뛰기하러 오는 중'){q.path=[];q.then=null;q.label='둘러보는 중'}return false}
const festPub=()=>({sw:mySw,bk:myBk,fl:fallen()?P.roll?2:1:0,nl:P.nol?.side||0,nj:myNj,fw:myFw,ps:myPs,hk:myHk,bf:G.bf&&G.bf.v===line().v?[G.bf.v,...G.bf.k.slice(-8)]:0});
function festFriend(p,first){const B=Array.isArray(p.bk)?p.bk:[0],bk=num(B[0],0,1e9),sw=num(p.sw,0,1e9),nj=Array.isArray(p.nj)?p.nj:null,fw=Array.isArray(p.fw)?p.fw:null;
  const nI=nolI(F.x),B_=NBS[nI];if(first){seenBk=bk;wasFl=p.fl;seenSw=sw;fSw=0;seenFw=fw?num(fw[0],0,1e9):0;if(nj)B_.seq=Math.max(B_.seq,num(nj[0],0,1e9));CS.f.a=[];seenPs=num(p.ps?.[0],0,1e9);seenHk=num(p.hk?.[0],0,1e9);fCast=null;fYank=null}
  toolFriend(p);prankFriend(p,first);waterFriend(p,first);
  if(sw>seenSw)fSw=Date.now();seenSw=sw;if(p.fl&&!wasFl)fFall=Date.now();wasFl=p.fl;
  if(bk>seenBk&&F.room===G.room){if(B.includes(G.pid)&&!fallen())fallDown();for(const c of crew)if(c!==cur&&B.includes(fOf(c).pid)&&posOf(c))bonk(posOf(c))}seenBk=bk;
  if(fw&&fw[0]>seenFw){seenFw=num(fw[0],0,1e9);if(F.room==='st'&&G.room==='st'){addFire(F.x+F.f*8,num(fw[1],0,5)|0,F.y-14);fFwAt=Date.now();fFwC=cur;fireDuo()}}
  if(P.nol?.i===nI&&F.room==='st'&&p.nl===P.nol.side&&role()===1){if(crew.some(c=>c!==cur&&fOf(c).room==='st'&&nolI(fOf(c).x)===nI&&fOf(c).p.nl===-P.nol.side)){P.nol=null;P.y=NY+11;toast('두 사람이 먼저 올라섰어요')}else{P.nol.side*=-1;B_.down*=-1}pushPresence(1)}
  if(nj&&p.nl&&F.room==='st'){const s=num(nj[0],0,1e9),on_=P.nol?.i===nI,tie=on_&&s===B_.seq&&B_.seq&&Array.isArray(myNj)&&myNj[0]===s&&role()===1&&B_.fly&&B_.fly.side!==P.nol.side;if(s>B_.seq||tie){B_.seq=s;const h=num(nj[1],10,80,18),cb=num(nj[2],0,1e6)|0,k=num(nj[3],0,2)|0;if(on_){B_.h=h;B_.cb=cb;P.nol.press=P.nol.land=0;if(tie)myNj=0;judge(nolPosOf(nI,-P.nol.side),k,cb);nolLaunch(nI,P.nol.side,h);nolBonus(nI)}
    else if(!first&&G.room==='st'){B_.h=h;B_.cb=cb;const s_=nj[4]===-p.nl?-p.nl:p.nl;judge(nolPosOf(nI,s_),k,cb);nolLaunch(nI,-s_,h);nolBonus(nI)}}}}

/* ===== 말풍선 쌓기: 새 말이 아래에 뜨고, 이전 말은 옅어지며 위로 밀려 올라간다 ===== */
const CS={m:{a:[],last:null},f:{a:[],last:null}},CLIFE=9000,CA=[1,.68,.48,.34,.24];
function chatDraw(k,bub,x,y,c){const n=Date.now(),A=CS[k].a=CS[k].a.filter(q=>n-q.at<CLIFE);if(!A.length)return false;const e=1-(1-clamp((n-A[0].at)/240,0,1))**3;let up=0;A.forEach((q,i)=>{q.o=q.o===undefined?CA[i]:q.o+(CA[i]-q.o)*.15;const h=bub(q.t,x,y,c,{n:i,up,a:q.o*(i?1:Math.max(.2,e))*clamp((CLIFE-(n-q.at))/1300,0,1)});up+=i?h:h*e;if(!h)up+=1e4});return true}

/* ===== 뽀뽀 ===== m/f: 뽀뽀한 시각, mb/fb: 받은 사람이 볼을 붉히는 시각 */
const kAt={m:0,f:0,mb:0,fb:0};let kissAt=0;
/* 가까운 사람 옆으로 다가가서 k(뽀뽀, 딱밤)를 한다. g를 주면 접속하지 않은 친구에게 한다 */
function closeUp(k,g,onG){if(P.lie||P.rid||P.pit||snwIn()||P.nol||fallen()||iced())return emote(k);const near_=q=>q&&Math.hypot(q.x-P.x,(q.y-P.y)*1.5)<90;if(!g&&near?.gh&&near.gh.st!=='carried')g=near.gh; // 상호작용에 이름이 뜬 사람이 먼저다
  const c=g?null:[near?.act==='friend'&&near.c,foc,...crew].find(c=>c&&withF(c,()=>here()&&near_(Fpos)&&!Array.isArray(live().rd))),q=g||(c?posOf(c):ghosts().find(q=>q.room===G.room&&near_(q)&&q.st!=='carried'));if(!q)return emote(k);
  const s=P.x<=q.x?1:-1,go_=()=>{P.face=q.x>=P.x?1:-1;if(c&&crew.includes(c))withF(c,()=>emote(k,F.pid));else emote(k,q.o?.npc?q.o.pid:undefined);if(q.o){palTake(q);q.f=q.x>P.x?-1:1;onG(q)}};
  // 온천탕 안에서는 물을 헤치고 옆으로 다가간다. 탕 안팎에서는 서로 닿지 않는다
  const inB=q.o?q.st==='bath':!!(c&&withF(c,()=>live().st===2)),meB=!!P.sit?.bath;
  if(meB!==inB&&Math.hypot(q.x-P.x,q.y-P.y)>40)return toast('둘 다 온천탕 안에 있어야 닿아요');
  if(meB&&inB){let x=q.x-s*30;if(x<167||x>393)x=q.x+s*30;const y=clamp(q.y,166,196),d=Math.hypot(x-P.x,y-P.y);if(q.o)q.until=Math.max(q.until||0,Date.now()+6000);if(d<=7)return go_();P.go={pts:[[x,y]],x,y,o:null,t:0};const t0=Date.now(),iv=setInterval(()=>{const near=Math.hypot(x-P.x,y-P.y)<8;if(!P.sit?.bath)return clearInterval(iv);if(near||Date.now()-t0>3200){clearInterval(iv);P.go=null;go_()}},40);return}
  if(!P.sit&&q.st!=='sit'&&Math.abs(Math.abs(q.x-P.x)-30)+Math.abs(q.y-P.y)>7){if(q.o)q.until=Date.now()+4000;const x=q.x-s*30;if(!solid(x,q.y)&&playable()){P.go={pts:[[x,q.y]],x,y:q.y,o:null,t:0};return void setTimeout(go_,Math.min(900,Math.hypot(x-P.x,q.y-P.y)*14+60))}}go_()}
const kiss=g=>closeUp('kiss',g,q=>{q.blushAt=Date.now()+250;setTimeout(()=>gSay(q,pick(['///','헤헤…','꺅!'])),500)});
function kissFx(a,me){const n=Date.now(),o=me?Fpos:P,to=me?myEmo?.to:fEmo?.to,ok=F&&to===(me?F.pid:G.pid)&&Fpos&&F.room===G.room&&Math.abs(Fpos.x-P.x)<64&&Math.abs(Fpos.y-P.y)<34;kAt[me?'m':'f']=n;const f=me?P.face:F.f;bell(hz(21),0,.07,.18);bell(hz(26),.07,.06,.25);for(let i=0;i<6;i++)parts.push({x:a.x+f*15+(Math.random()-.5)*10,y:a.y-30,vx:f*8+(Math.random()-.5)*16,vy:-18-Math.random()*12,g:0,l:1.5,c:i%2?'#ff9ab0':'#f0607e',h:1});
  if(!me&&to&&to!==G.pid){withF(byPid(to),()=>{kAt.fb=n+250});const g=palState(to);if(g)g.blushAt=n+250}
  if(ok&&o){kAt[me?'fb':'mb']=n+250;if(n-kissAt>8000){kissAt=n;friendUp(1);feel(6,8);log(me?`${F.name}에게 뽀뽀했다. 쪽!`:`${josa(F.name,'이','가')} 뽀뽀했다. 쪽!`)}}}

/* ===== 딱밤 ===== flkBy: 때린 사람의 시작 시각, flkOn: 맞은 사람의 시각과 밀리는 쪽(둘 다 pid로 찾는다) */
const flkBy={},flkOn={},FLKWAIT=110,FLKRED=6000;let flkDone=0;
const flick=g=>closeUp('flick',g,q=>{flkHit(q.o.pid,q,P.face);flkDone=1;setTimeout(()=>gSay(q,pick(['아야!','으악, 내 이마!','너무해…'])),FLKWAIT)});
function flkHit(pid,p,d){flkOn[pid]={at:Date.now()+FLKWAIT,d};setTimeout(()=>{if(p===P||p.room===undefined||p.room===G.room)puff(p.x-d*3,p.y-27,'#fff0b0',9);bell(hz(31),0,.1,.07);bell(hz(5),.01,.13,.1);clack(.25)},FLKWAIT)}
function flickFx(me){const by=me?G.pid:F.pid,to=me?myEmo?.to:fEmo?.to,d=me?P.face:F.f;flkBy[by]=Date.now();if(!to)return;
  if(to===G.pid){const n=F.name;flkHit(to,P,d);setTimeout(()=>{emote('ouch');log(`${n}에게 딱밤을 맞았다! 아야.`)},FLKWAIT);return}
  const g=!me&&palState(to);if(g&&g.room===G.room)flkHit(to,g,d);const c=byPid(to);if(!c)return;withF(c,()=>{if(here()&&Fpos)flkHit(to,Fpos,d);if(me){flkDone=1;log(`${F.name}에게 딱밤을 때렸다. 딱!`)}});if(me)feel(4,3)}
/* 때린 사람은 앞으로 움찔했다가 돌아오고, 맞은 사람은 뒤로 밀렸다가 돌아온다 */
const flkPush=(pid,f)=>{const n=Date.now(),q=flkOn[pid],e=q?n-q.at:-1,w=n-(flkBy[pid]||0);return (e>=0&&e<320?q.d*6*(1-e/320):0)+(w<300?f*8*Math.min(1,w/80,(300-w)/140):0)};
function flkMark(g,x,y,e){const a=clamp((FLKRED-e)/900,0,1);px(g,x-3,y-27,6,4,`rgba(232,72,72,${.8*a})`);px(g,x-2,y-28,4,1,`rgba(232,72,72,${.8*a})`);px(g,x-2,y-27,2,1,`rgba(255,205,195,${a})`);
  if(e<260){const r=5+e/26;for(let i=0;i<8;i++){const q=i/8*TAU;px(g,x+Math.cos(q)*r,y-26+Math.sin(q)*r,2,2,i%2?'#ffffff':'#ffd75e')}}}
function flkDraw(g,list,x,y,o){const h=Date.now()-(flkOn[o.pid]?.at||0);if(o.lie||o.ride||o.pit||o.fall)return;
  if(h>=0&&h<FLKRED)list.push({b:y+(o.sit?22:0)+.1,f:()=>flkMark(g,x,y-(o.up||0)+(o.bath?7:o.snow?-6:0),h)})}

/* ===== 볼콕콕 ===== 딱밤처럼 앞으로 움찔하고, 찔린 쪽 볼이 폭 들어간다 */
const pkBy={},pkOn={},PKWAIT=120,PKRED=2600;
const poke=g=>closeUp('poke',g,q=>{pokeHit(q.o.pid,q,P.face);setTimeout(()=>gSay(q,pick(['앗!','왜애~','말랑하지?','간지러워!'])),PKWAIT+150)});
function pokeHit(pid,p,d){pkOn[pid]={at:Date.now()+PKWAIT,d};setTimeout(()=>{bell(hz(19),0,.09,.09);bell(hz(26),.05,.06,.12);if(p===P||p.room===undefined||p.room===G.room)puff(p.x-d*13,p.y-18,'#ffc2cc',4)},PKWAIT)}
function pokeFx(me){const by=me?G.pid:F.pid,to=me?myEmo?.to:fEmo?.to,d=me?P.face:F.f;pkBy[by]=Date.now();if(!to)return;
  if(to===G.pid){const n=F.name;pokeHit(to,P,d);setTimeout(()=>{emote('poked');log(`${josa(n,'이','가')} 볼을 콕 찔렀다!`)},PKWAIT);return}
  const g=!me&&palState(to);if(g&&g.room===G.room)pokeHit(to,g,d);const c=byPid(to);if(!c)return;withF(c,()=>{if(here()&&Fpos)pokeHit(to,Fpos,d);if(me)log(`${F.name}의 볼을 콕 찔렀다. 말랑!`)});if(me)feel(3,5)}
const pokePush=(pid,f)=>{const n=Date.now(),q=pkOn[pid],e=q?n-q.at:-1,w=n-(pkBy[pid]||0);return (e>=0&&e<380?q.d*4*Math.sin(e/380*Math.PI):0)+(w<340?f*7*Math.min(1,w/100,(340-w)/160):0)};
const pokeSq=pid=>{const e=pkOn[pid]?Date.now()-pkOn[pid].at:-1;return e>=0&&e<460?1-.17*Math.exp(-e/190)*Math.cos(e/62):1};
function pokeMark(g,x,y,pid){const q=pkOn[pid],e=q?Date.now()-q.at:-1;if(e<0||e>PKRED)return;x=Math.round(x);y=Math.round(y);const s=-q.d,a=clamp((PKRED-e)/700,0,1),X=x+s*9;px(g,X-3,y-17,6,4,`rgba(242,96,112,${.75*a})`);px(g,X-2,y-18,4,1,`rgba(242,96,112,${.5*a})`);
  if(e<420){px(g,X+(s>0?1:-2),y-16,2,2,'rgba(168,52,72,.8)');const r=5+e/70;for(const j of [-1,0,1])px(g,x+s*(15+r)-(s<0?3:0),y-16+j*5,j?2:4,1,'#ffffff')}}

/* ===== 응원하기 ===== 양손의 응원봉을 박자에 맞춰 흔든다 */
const CHEERC=['#ff7ab0','#7ad8ff','#ffe066','#a8f07a','#c79aff','#ffa566'],chC=pid=>CHEERC[[...String(pid||'')].reduce((a,c)=>(a*31+c.charCodeAt(0))%9973,7)%CHEERC.length];let cheerAt=0;
function cheer(){if(P.lie||P.rid||P.pit||snwIn()||P.nol||fallen()||iced())return toast('지금은 응원봉을 흔들 수 없어요');if(Date.now()-cheerAt<900)return;cheerAt=Date.now();emote('cheer');feel(3,4);log('응원봉을 힘차게 흔들었다. 화이팅!')}
function cheerFx(a){[0,.4,.8,1.2,1.6,2].forEach((q,i)=>{bell(hz([12,16,19,16,19,24][i]),q,.05,.25)});for(let i=0;i<10;i++)parts.push({x:a.x+(Math.random()-.5)*46,y:a.y-40,vx:(Math.random()-.5)*26,vy:-20-Math.random()*22,g:14,l:1.8,c:pick(CHEERC)})}
/* 팔은 그리지 않고 동그란 손과 봉만: 두 손을 같은 쪽으로 천천히 넘긴다 */
function cheerDraw(g,x,y,pid,skin,t){const c=chC(pid),lt=mix(c,'#ffffff',.6),dk=mix(c,'#2a2040',.45),q=Math.sin(t/190),w=q*(1.25-.25*q*q);x=Math.round(x);y=Math.round(y);
  for(const s of [-1,1]){const A=s*.16+w*.42,hx=x+s*17+Math.round(w*3),hy=y-13-Math.round(2*(1-w*w)),ux=Math.sin(A),uy=-Math.cos(A),at=(i,j)=>[Math.round(hx+ux*i-uy*j),Math.round(hy+uy*i+ux*j)];
    glow(g,hx+ux*13,hy+uy*13,13,c,.5);const dot=(i,j,k)=>{const [X,Y]=at(i,j);px(g,X,Y,1,1,k)},H=i=>i>17?.7:i>5?1.4:.8;
    for(let i=-3;i<=19.5;i+=.5)for(let j=-H(i)-1;j<=H(i)+1;j+=.5)dot(i,j,i>5?dk:'#3a3350');
    for(let i=-2;i<=18.5;i+=.5)for(let j=-H(i);j<=H(i);j+=.5)dot(i,j,i<=5?'#f6efe0':j<-.4?lt:j>.9?mix(c,'#2a2040',.15):c);
    for(let i=8;i<=15;i+=.5)dot(i,-.6,'#ffffff');
    rowsAt(g,hx-3,hy-2,['.oooo.','osssso','osssso','osssso','.oooo.'],{o:'#5b3f3a',s:skin})}}

/* ===== 낚싯대로 친구 낚기 ===== */
ITEMS.rod=['낚싯대','손에 들고 F를 누르면 친구를 낚아 당긴다'];ICON.rod=['......nn','.....n.w','....n..w','...n...w','..n....w','.n....rr','nn....ww','n.......'];
const YD=650,FLY=260,RODR=190;let castAt=0,myCast=null,fCast=null,fYank=null,myHk=0,seenHk=0,myPs=[0],seenPs=0,pushAt=0,jingT=0;
const yUp=y=>{if(!y||y.w)return 0;const e=(Date.now()-y.at)/YD;return e>0&&e<1?Math.max(1,Math.sin(e*Math.PI)*30):0};
function toolUse(){if(P.lie){pushOut();return true}const k=P.hold?.k;if(k==='egg'){eggCrack();return true}if(k==='net'){swing();return true}if(k==='rod'){castRod();return true}if(k==='dipper'){splash();return true}if(k==='fwork'){fwUse();return true}if(P.sit?.bath||P.sit?.tub){tubSplash();return true}if(beeOn(G.look)&&!P.hold&&!(G.room==='st'&&G.snow)){sting();return true}return false}
const canHook=()=>{const p=live();return p&&!p.fl&&!p.lie&&!p.nl&&!p.rd&&!p.tut};
/* 낚은 사람이 탕 안에 있으면 탕 안으로, 밖에 있으면 그 옆 바닥으로 끌려온다. b 탕으로 떨어짐, w 물속에서 물속으로 */
const hookTo=(p,f,wet)=>{if(!wet)return byMe(p,f);const at=s=>clamp(p.x+s*32,167,393),x=at(f);return[Math.abs(x-p.x)<24?at(-f):x,clamp(p.y,166,196)]},hookY=(y,wasIn)=>{y.b=G.room==='onsen'&&inPool({x:y.x1,y:y.y1});y.w=y.b&&wasIn;return y};
const byMe=(p,f)=>{const x=clamp(p.x+f*28,14,roomW(G.room)-14);return[solid(x,p.y)?p.x:x,p.y]};
function castRod(){const n=Date.now();if(P.hold?.k!=='rod'||!playable()||n-castAt<1200)return;castAt=n;P.go=null;const fr=new Map(crew.filter(c=>withF(c,()=>Fpos&&here()&&canHook())).map(c=>[posOf(c),c])),c=[...fr.keys(),...ghosts().filter(q=>q.room===G.room&&(hitN(q)||q.st==='pit'||q.st==='snow'))].map(q=>[q,Math.hypot(q.x-P.x,(q.y-P.y)*1.2)]).filter(q=>q[1]<RODR).sort((a,b)=>a[1]-b[1])[0]?.[0];
  if(c)P.face=c.x>=P.x?1:-1;const cF=fr.get(c)||null;if(cF)setFocus(cF);const [x1,y1]=hookTo(P,P.face,P.sit?.bath);myCast={at:n,hit:!!c,fr:cF,p:c||{x:P.x+P.face*90,y:P.y}};bell(hz(12),0,.05,.2);
  if(c){const y={at:n+FLY,x0:c.x,y0:c.y,x1,y1};if(c.o){const q=c;palTake(q);hookY(y,q.st==='bath');if(q.st==='bath'){if(!y.w)q.st=''}else{gLeave(q);y.y0=q.y}q.path=[];q.then=q.next=null;q.goal='';q.yank=y;setTimeout(()=>{gSay(q,'으악, 낚였다!',1800);puff(q.x,q.y-20,'#ffffff',8)},FLY)}else withF(cF,()=>{fYank=hookY(y,F.p.st===2);friendUp(1)});log(`${josa(c.o?c.o.name:fOf(cF).name,'을','를')} 낚았다! 영차.`);setTimeout(()=>bell(hz(9),0,.09,.3),FLY)}else log('낚싯줄이 허공을 갈랐다. 친구가 더 가까이 있어야 한다.');
  myHk=[(myHk?.[0]||0)+1,cF?fOf(cF).pid:0];pushPresence(1);renderUI()}
function yankStep(dt){const n=Date.now();if(P.yank){const y=P.yank,e=clamp((n-y.at)/YD,0,1);if(e>0){P.x=y.x0+(y.x1-y.x0)*e;P.y=y.y0+(y.y1-y.y0)*e}if(e>=1){P.yank=null;if(y.b&&!y.w){const h=P.hold;bathIn(P.x,P.y);P.hold=h;hookSplash(P.x,P.y)}else if(y.w&&P.sit)P.sit.mv=1;P.face=P.x<y.cx?1:-1;clack(.3);save();pushPresence(1);renderUI()}}
  eachF(()=>{if(!fYank)return;const y=fYank,e=(n-y.at)/YD;if(e>1.5)fYank=null;else if(Fpos&&e>0&&F.room===G.room){Fpos={x:y.x0+(y.x1-y.x0)*Math.min(1,e),y:y.y0+(y.y1-y.y0)*Math.min(1,e)};if(y.b&&!y.w&&e>=1&&!y.sp){y.sp=1;hookSplash(y.x1,y.y1)}}});
  const jingS=n=>SCARVES[n]?.bell&&!SCARVES[n].soft;jingT+=dt;if(jingT>300){const a=P.walk&&jingS(normLook(G.look).n),b=someF(()=>Fpos&&F.p.w&&jingS(F.look.n));if(a||b){jingT=0;bell(hz(33+R(3)*2),0,a?.014:.009,.25)}}}
function hooked(){if(P.rid||P.nol||P.lie||iced()||P.yank||!Fpos)return;if(P.carry)putDown();const wasIn=!!P.sit?.bath,wet=live()?.st===2,[x1,y1]=hookTo({x:F.x,y:F.y},F.f,wet);if(!wasIn){if(P.sit?.tub)P.sit=null;standUp()}P.snw=P.pit=P.fish=P.go=null;P.fall=0;keys.clear();P.yank=hookY({at:Date.now()+FLY,x0:P.x,y0:P.y,x1,y1,cx:F.x},wasIn);if(!P.yank.w)P.sit=null;emote('hook');log(`${F.name}의 낚싯바늘에 걸려 끌려갔다!`);bell(hz(9),FLY/1000,.09,.3);renderUI()}
function rodDraw(g,x,y,f,c,look,t){const n=Date.now(),e=c?n-c.at:9e9,on_=e<FLY+YD,b=e<140?-10*(1-e/140):on_&&c.hit&&e>FLY?-6:0,X=i=>x+f*(12+i+b*i/18),Y=i=>y-10-i*(1.2+(e<140?.3:0))+(on_&&c?.hit&&e>FLY?i*i*.02:0);
  for(let i=0;i<20;i++)px(g,X(i),Y(i),2,i<6?3:2,i<6?'#4a2f22':i%6?'#8a5c3c':'#d9b56d');px(g,x+f*12-2,y-11,4,4,SKINS[look.s]?.[1]||'#ffe3d0');const tx=X(19),ty=Y(19);let hx=tx,hy=ty+13+Math.sin(t/300)*1.5;
  if(on_&&c){const q=clamp(e/FLY,0,1),back=c.hit?0:clamp((e-FLY)/YD,0,1),p=c.fr&&posOf(c.fr)||c.p,ax=p.x,ay=p.y-22-(c.hit&&e>FLY?yUp(c.fr?(c.fr===cur?fYank:c.fr.fYank):p.yank):0),k=q*(1-back);hx=tx+(ax-tx)*k;hy=ty+(ay-ty)*k-Math.sin(k*Math.PI)*(e<FLY?22:4)+(1-k)*13}
  g.strokeStyle='#f4f8ff';g.lineWidth=.9;g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo((tx+hx)/2,(ty+hy)/2+(on_?3:0),hx,hy);g.stroke();px(g,hx-1,hy,3,2,'#d8434c');px(g,hx-1,hy+2,3,2,'#ffffff')}

/* ===== 낑긴 침대에서 밀치기 ===== */
const BEDFALL=158;
function pushOut(){const i=P.lie?.i,n=Date.now();if(!i||!bedMate(i)||n-pushAt<700)return;pushAt=n;bell(hz(-4),0,.12,.2);const nm=bedMate(i),B=bedCrew(i)[0];if(B){myPs=[myPs[0]+1,fOf(B).pid];setFocus(B)}else{const q=ghosts().find(q=>q.st==='lie'&&q.bed===i&&q.room===G.room);if(!q)return;palTake(q);const b=FIX.cabin.find(o=>o.act==='bed'&&o.i===i);Object.assign(q,{st:'fall',roll:1,fallAt:n,x:b.x+38,y:BEDFALL,back:BEDFALL,path:[],then:null,next:null,follow:0,label:'침대에서 굴러떨어진 중'});gSay(q,'쿵! 아야…',1900);setTimeout(()=>clack(.8),430)}
  log(`${josa(nm,'을','를')} 밀쳐서 침대에서 떨어뜨렸다. 이제 넓다!`);pushPresence(1);renderUI()}
function rollOut(){const b=P.lie;if(!b)return;P.lie=P.go=null;keys.clear();P.x=b.x+38;P.y=BEDFALL;P.face=1;P.fall=Date.now();P.roll=1;emote('roll');setTimeout(()=>{clack(.8);puff(P.x,P.y-4,'#cfd8f0',10)},430);log(`${josa(F.name,'이','가')} 밀쳐서 침대에서 굴러떨어졌다!`);save();pushPresence(1);renderUI()}
function toolFriend(p){const ps=num(p.ps?.[0],0,1e9),h=num(p.hk?.[0],0,1e9);if(ps>seenPs&&p.ps[1]===G.pid&&P.lie&&(p.lie|0)===P.lie.i)rollOut();seenPs=ps;
  if(h>seenHk){const me=p.hk[1]===G.pid,c=me?null:byPid(p.hk[1]);fCast={at:Date.now(),hit:!!p.hk[1],fr:c,p:me?P:{x:F.x+F.f*90,y:F.y}};if(F.room===G.room){if(me)hooked();else if(c){const [x1,y1]=hookTo({x:F.x,y:F.y},F.f,p.st===2);withF(c,()=>{if(Fpos&&here())fYank=hookY({at:Date.now()+FLY,x0:Fpos.x,y0:Fpos.y,x1,y1},F.p.st===2)})}}}seenHk=h}

/* ===== 탕 안에서 맞으면 꼬르륵 잠겼다가 떠오른다 ===== */
const DKMS=2100,GLUB='꼬르륵…',dkSeen=new Map(),dunked=()=>Date.now()-(P.dk||0)<DKMS;Object.assign(EMO,{glub:GLUB});
const hookSplash=(x,y)=>bigSplash(x,y,bbA()>.15?bbCol():'');
function dunk(){if(dunked())return;P.go=null;keys.clear();P.dk=Date.now();emote('glub');bonk(P);log(`${F.name}의 잠자리채에 맞아 꼬르륵 가라앉았다!`);setTimeout(()=>{if(on)renderUI()},DKMS+30);pushPresence(1);renderUI()}
function dunkG(q){q.path=[];q.then=q.next=null;q.until=Math.max(q.until,Date.now()+4500);gSay(q,GLUB,DKMS+100);bonk(q)}
const dkG=q=>q.st==='bath'&&q.say?.t===GLUB?q.say.to-DKMS-100:0;
/* 지금 얼마나 가라앉았나. 처음 볼 때 물소리를 낸다 */
function dkSink(pid,at,x,y){const e=Date.now()-(at||0);if(!at||e<0||e>=DKMS)return 0;if(dkSeen.get(pid)!==at){dkSeen.set(pid,at);for(let i=0;i<8;i++)bell(hz(-10+i%3*4+(i>>1)),.18+i*.17,.07,.12);spl.push({x,y,at:performance.now()})}return 46*(e<320?(e/320)**2:e>DKMS-380?(DKMS-e)/380:1)}
function dkDraw(g,x,y,t){for(let i=0;i<9;i++){const q=(t/(520+i%3*130)+i*.31)%1,r=1+i%3,X=Math.round(x+Math.sin(i*2.4)*(5+i)),Y=Math.round(y+5-q*9);if(q>.85){px(g,X-2,Y,1,1,'#ffffff');px(g,X+r+1,Y,1,1,'#ffffff');continue}px(g,X-1,Y,r+2,r+1,'rgba(120,190,190,.8)');px(g,X,Y,r+1,r,'rgba(240,255,253,.95)');px(g,X,Y,1,1,'#ffffff')}}
