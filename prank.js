/* ===== 물고기 자랑하기, 눈덩이에 얼고 잠자리채에 잡히는 주민들 ===== */
const SHOWT=3400,NPCT={folk:1,npc:1,waiter:1,dealer:1,stall:1,ghost:1},ICET=4500,NETT=5000;
EMO.tada='따란~!';
let mySh=[0,''],myNc=[0,''],seenSh=0,seenNc=0,fShow=null;const NF=new Map();

/* 자랑하기: 물고기를 머리 위로 번쩍 */
function showOff(k){if(!playable()&&!P.fish?.up)return;if(!G.items[k])return;if(P.carry)return toast('업고 있는 동안에는 자랑할 수 없어요');standUp();P.fish=P.go=null;P.show={k,at:Date.now()};mySh=[mySh[0]+1,k];showPop(P);log(`${josa(ITEMS[k][0],'을','를')} 번쩍 들어 자랑했다. 따란~`);emote('tada');renderUI();
  nearUp(1);for(const q of ghosts())if(q.room===G.room&&q.st!=='lie'&&Math.hypot(q.x-P.x,q.y-P.y)<170)setTimeout(()=>gSay(q,pick(['우와!','크다!','멋지다!','나도 잡고 싶다'])),900);
  const n=npcs().find(o=>o.t!=='ghost'&&!npcHeld(o)&&Math.hypot(npcAt(o)[0]-P.x,npcAt(o)[1]-P.y)<130);if(n)setTimeout(()=>npcSay(n,pick(['“오, 대단한데요!”','“우와, 싱싱하네요!”','“그걸 직접 잡았다고요?”'])),1000)}
function showPop(p){[0,4,7,12].forEach((n,i)=>bell(hz(n+5),i*.09+(i===3?.06:0),.1,i===3?1.2:.3));setTimeout(()=>{for(const c of ['#ffe58a','#ff9ab0','#8fd8ff','#ffffff'])puff(p.x,p.y-66,c,6)},380)}
const showing=s=>s&&Date.now()-s.at<SHOWT?s:null;
const showC={};
function showDraw(g,x,y,t,s,skin){const ms=Date.now()-s.at,q=clamp(ms/380,0,1),e=1-(1-q)**3,out=clamp((SHOWT-ms)/250,0,1),Y=y-20-e*48+(q===1?Math.sin(t/180)*1.5:0),st=FPOW[s.k]?.[0]||1,z=q<1?.6+q*1.8:ms<520?2.2:2;
  g.save();g.translate(Math.round(x),Math.round(Y));g.globalAlpha=.55*out*q;for(let i=0;i<12;i++){g.save();g.rotate(i*TAU/12+t/1500);g.fillStyle=i%2?'#ffe58a':'#fff6d8';g.beginPath();g.moveTo(0,0);g.lineTo(-5,-34-st*2);g.lineTo(5,-34-st*2);g.fill();g.restore()}g.globalAlpha=out;
  g.save();g.rotate(q<1?(1-q)*-2.5:Math.sin(t/260)*.09);g.scale(z,z);g.drawImage(fishArt(s.k),-14,-10);g.restore();
  if(q===1)for(let i=0;i<5+st;i++){const a=i*TAU/(5+st)-t/1100;if(Math.sin(t/130+i*2)>-.2){const X=Math.cos(a)*35,W=Math.sin(a)*23;px(g,X-2,W,5,1,'#fffbe0');px(g,X,W-2,1,5,'#fffbe0')}}g.restore();
  if(q>.4){px(g,x-15,y-45,5,7,skin);px(g,x+10,y-45,5,7,skin);px(g,x-15,y-39,5,1,'rgba(60,30,30,.25)');px(g,x+10,y-39,5,1,'rgba(60,30,30,.25)')}}
const use2=use;use=function(k){if(FPOW[k]&&G.items[k])return tipAt(''),say(`${ITEMS[k][0]} ${G.items[k]}${k==='boot'?'짝':'마리'}`,ITEMS[k][1]+'.',[['자랑하기',()=>showOff(k)],...(F?[[`${F.name}에게 건넨다`,()=>give(k)]]:[])]);return use2(k)};

/* 주민들: 눈덩이에 맞으면 얼고, 잠자리채에는 쏙 들어간다 */
const npcs=()=>OB.filter(o=>NPCT[o.t]);
const npcKey=o=>`${G.room}:${o.t}${o.i??''}${o.gh?o.gh.o.pid:''}`;
const npcAt=o=>o.gh?[o.gh.x,o.gh.y]:o.t==='stall'?[o.x+30,o.y+58]:[o.x+15,o.y+50];
const npcFx=k=>{const f=NF.get(k);if(!f)return null;if(Date.now()>f.to+2600)NF.delete(k);return f};
const npcHeld=o=>{const f=npcFx(npcKey(o));return f&&Date.now()<f.to?f.m:''};
const npcName=o=>o.t==='stall'?'가게 주인':o.n;
function npcSay(o,t,ms=2400){const k=npcKey(o),f=NF.get(k)||{m:'',to:0};f.say={t,at:Date.now(),to:Date.now()+ms};NF.set(k,f)}
function npcDo(o,m){const k=npcKey(o),n=Date.now(),[x,y]=npcAt(o);NF.set(k,{m,at:n,to:n+(m==='ice'?ICET:NETT),say:{t:m==='wet'?pick(['“앗, 차가워!”','“근무 중입니다만!”','“어푸푸!”']):m==='ice'?pick(['“으드드드…”','“추, 추워요!”','“꽁꽁…”']):pick(['“저는 나비가 아닌데요?!”','“꺼내 주세요~”','“어라, 앞이 안 보여요!”','“잡혔다!”']),at:n,to:n+2400},end:m==='wet'?pick(['“옷이 다 젖었네…”','“덕분에 시원하군요.”','“수건, 수건!”']):m==='ice'?pick(['“에취!”','“휴, 녹았다.”','“다음엔 저도 던질 거예요!”']):pick(['“휴, 나왔다.”','“머리가 다 헝클어졌네.”','“한 번만 봐줄게요.”'])});
  if(m==='wet'){lastPk='';return}puff(x,y-26,m==='ice'?'#dff6ff':'#fff0b0',16);if(m==='ice'){bell(hz(26),0,.1);bell(hz(24),.08,.1)}else{bell(hz(-3),0,.1,.15);bell(hz(9),.09,.09,.3)}lastPk=''}
let lastPk='';
function npcStep(){const n=Date.now();for(const [k,f] of NF)if(f.end&&n>f.to){f.say={t:f.end,at:n,to:n+2200};f.end='';f.m='';lastPk=''}
  const a=near&&NPCT[near.t]?npcHeld(near):'';if(a!==lastPk){lastPk=a;renderUI()}}
/* 눈덩이가 떨어진 자리에 있는 주민 */
function npcBall(b){const o=npcs().map(o=>[o,Math.hypot(npcAt(o)[0]-b.x1,npcAt(o)[1]-b.y1)]).filter(q=>q[1]<24&&!(q[0].gh&&!hitG(q[0].gh))).sort((a,b)=>a[1]-b[1])[0]?.[0];if(!o||npcHeld(o)==='ice')return;npcDo(o,'ice');log(`${josa(npcName(o),'이','가')} ${b.mine?'':`${b.who||'친구'}의 `}눈덩이에 맞고 꽁꽁 얼었다!`)}
/* 던질 상대: 바라보는 쪽의 가까운 사람. 친구가 먼저 */
function ballAim(o){const L=[];for(const c of o?.c?[o.c]:crew){const q=posOf(c);if(q&&fOf(c).room==='st')L.push([q.x,q.y,o?.c?-999:c===foc?-60:-50,c])}if(!o?.c)for(const q of o?[o]:npcs())L.push([...npcAt(q),o?-999:0]);const c=L.map(([x,y,w,c])=>[x,y,Math.hypot(x-P.x,y-P.y),w,c]).filter(q=>q[2]<230).map(q=>[...q,q[2]+q[3]+((q[0]-P.x)*P.face<-6?110:0)]).sort((a,b)=>a[5]-b[5])[0];if(!c)return null;const r=[c[0],c[1]];r.c=c[4];return r}
function npcNet(near_){const o=npcs().filter(o=>o.t!=='ghost'&&npcHeld(o)in{'':1,wet:1}&&near_({x:npcAt(o)[0],y:npcAt(o)[1]},30)).sort((a,b)=>Math.abs(npcAt(a)[0]-P.x)-Math.abs(npcAt(b)[0]-P.x))[0];if(!o)return;npcDo(o,'net');myNc=[myNc[0]+1,npcKey(o)];ding();log(`${josa(npcName(o),'을','를')} 잠자리채로 잡았다! ㅋㅋㅋ`);toast(`${josa(npcName(o),'을','를')} 잡았어요!`)}
const npcAim=()=>npcs().filter(o=>o.t!=='ghost').map(o=>({x:npcAt(o)[0],y:npcAt(o)[1]}));
function npcMenu(o,m){if(!NPCT[o.t])return m;const h=npcHeld(o),free=()=>{const f=NF.get(npcKey(o));if(f)f.to=Date.now()-1;npcStep()};return[...(h?[[h==='wet'?'수건으로 닦아 준다':h==='ice'?'호호 불어 얼음을 녹여 준다':'잠자리채에서 놓아준다',free]]:[]),...m,...(G.room==='st'&&G.snow&&!h?[['눈덩이를 던진다',()=>throwBall(o)]]:[])]}
function npcFxDraw(g,o,t){const h=npcHeld(o);if(!h)return;let [x,y]=npcAt(o);const f=NF.get(npcKey(o)),e=Date.now()-f.at;if(o.t==='stall'){y=o.y+40;g.save();g.beginPath();g.rect(o.x-10,o.y-12,80,42);g.clip()}
  if(h==='wet')wetDraw(g,x,y,t);else if(h==='ice'){const s=e<160?3:0;px(g,x-18-s,y-45-s,36+s*2,47+s,'rgba(170,220,255,.55)');px(g,x-18-s,y-45-s,36+s*2,2,'#e9f7ff');px(g,x-18-s,y-45-s,2,47+s,'#e9f7ff');px(g,x+16+s,y-43,2,45,'#9ccfea');px(g,x+9,y-37,2,13,'rgba(255,255,255,.85)');px(g,x+12,y-37,1,7,'rgba(255,255,255,.85)');for(const [a,b] of [[-14,-49],[-3,-51],[8,-48]])px(g,x+a,y+b,6,4,'#ffffff')}
  else{const d=Math.round(Math.sin(t/90)*(e%1400<700?1.6:0)),q=clamp(e/160,0,1),Y=y-50-(1-q)*22;for(let i=0;i<14;i++)px(g,x+19+i+d,Y+27-i*2,3,3,i%5?'#a6764f':'#c69a63');
    for(let j=0;j<33;j++){const w=j<14?Math.sqrt(1-((14-j)/14.5)**2)*19:19+(j-14)*.12;if(j%4===0)px(g,x-w+d,Y+j,w*2,1,'rgba(255,255,255,.75)');else{px(g,x-w+d,Y+j,1,1,'#ffffff');px(g,x+w-1+d,Y+j,1,1,'#ffffff')}for(let i=-16;i<=16;i+=5)if(Math.abs(i)<w)px(g,x+i+d,Y+j,1,1,'rgba(255,255,255,.6)')}
    px(g,x-22+d,Y+32,44,3,'#e2607c');px(g,x-22+d,Y+32,44,1,'#ff9ab0')}
  if(o.t==='stall')g.restore()}
const npcSays=()=>npcs().map(o=>{const s=npcFx(npcKey(o))?.say,[x,y]=npcAt(o);return s&&Date.now()<s.to?{t:s.t,x,y:o.t==='stall'?o.y+34:y-8}:null}).filter(Boolean);
const prankPub=()=>({sh:mySh,nc:myNc});
function prankFriend(p,first){const s=Array.isArray(p.sh)?num(p.sh[0],0,1e9):0,n=Array.isArray(p.nc)?num(p.nc[0],0,1e9):0;
  if(!first&&s>seenSh&&FPOW[p.sh[1]]){fShow={k:p.sh[1],at:Date.now()};if(F.room===G.room){showPop(F);log(`${josa(F.name,'이','가')} ${josa(ITEMS[p.sh[1]][0],'을','를')} 자랑한다. 따란~`)}}
  if(!first&&n>seenNc&&F.room===G.room){const o=npcs().find(o=>npcKey(o)===p.nc[1]);if(o){npcDo(o,'net');log(`${josa(F.name,'이','가')} ${josa(npcName(o),'을','를')} 잠자리채로 잡았다!`)}}
  seenSh=s;seenNc=n}
