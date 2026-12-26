/* ===== 도박칸 인형뽑기 =====
   '행운의 칸' 간판 아래 두 대. 0 분홍 기계(동물 친구들), 1 파란 기계(바다와 밤하늘). 한 번에 은화 CLP닢.
   운이 아니라 겨누기로 정해진다: 집게가 인형 한가운데에서 벗어난 거리 d가 CLH0 안이면 끝까지 잡고, CLS0 안이면 들었다가 d만큼 일찍 놓친다.
   뽑은 인형은 손에 드는 물건(P.hold)이라 친구에게도 안고 다니는 모습이 보인다. G.dol = {인형: 지금까지 뽑은 수} */
/* ---------- 인형 도트 ---------- 왼쪽 절반(9칸)만 적고 거울처럼 붙인다. k 테두리 b 몸 l 밝은 곳 d 그늘 w 배 e 눈빛 p 볼 n 코 y 장식 z 장식 그늘 */
const DLM={
dol_dog:['.....kkkk','...kkllll','..kbbllll','.kkbbbbbb','kddkbbbbb','kddkbbbbb','kddkbekbb','kddkbkkbw','kddkppbwn','.kk.kbbwk','...kkkbbb','...kyyyyy','..kbzzyyy','.kbbkbwww','.kbbkbwww','..kkbbwww','..kwwbbbk','..kkkkkk.'],
dol_rab:['.....kkkk','...kkllll','.kkbbllll','kbbkbbbbb','kbpkbbbbb','kbpkbbbbb','kbpkbkkbb','kbpkbkkbb','kbpkppbbn','kbbkkbbbk','.kk.kkkbb','...kyyyyy','..kbbyzzy','.kbbkbwww','.kbbkbwww','..kkbbwww','..kwwbbbk','..kkkkkk.'],
dol_cat:['.kk......','.kbkk.kkk','.kpbbkbdd','.kpbbbbdd','.kbbbbbbb','.kbbbbbbb','.kbbekbbb','.kbbkkbbw','kkbppbbwn','.kbbbbbwk','..kkkkbbb','...kyyyyy','..kbbbbyz','.kbbkbwww','.kbbkbwww','..kkbbwww','..kwwbbbk','..kkkkkk.'],
dol_chk:['........k','......kky','.....kkky','....klllb','...kllbbb','..kllbbbb','..klbbbbb','.kbbekbbb','.kbbkkbbn','.kbppbbnn','.kbbbbbbz','kbbbbbbbb','kdbkbbwww','kddkbwwww','.kkkbwwww','...kbbwww','....kknnk','.....kkkk'],
dol_pen:['.....kkkk','...kkllll','..kbblbbb','.kbbbbbbb','.kbbwwbbb','.kbwwwwbw','.kbwkkwww','.kbwkkwww','.kbppwwnn','.kbbwwwwz','..kkyyyyy','.kbbkyyyy','kbbkwwzyy','kbbkwwwww','kbkkwwwww','.kkbwwwww','...knnnkk','...kkkkk.'],
dol_wha:['.......s.','.....ss.s','....s...s','.....kkkk','...kkllll','..kbbllbb','.kbbbbbbb','.kbbbbbbb','kbbbbbbbb','kbbekbbbb','kbbkkbbbb','kbppbbbkb','kbwwbbbbk','kkwwwwwww','kbkwzwzwz','kbbkwwwww','.kkkkwwww','....kkkkk'],
dol_gho:['.....kkkk','...kkllll','..kbblllb','.kbbbbbbb','.kbbbbbbb','.kbbbbbbb','.kbbkkbbb','.kbbkkbbb','.kbppbbbn','kkbbbbbbp','kbkbbbbbb','kbbbbbbbb','.kkbbbbbb','..kbbbbbb','..kbbbbbd','..kdbbkdd','..kddk.kd','...kk...k'],
dol_sta:['........k','.......kl','.......kl','......kll','......klb','kkkkkkklb','kllllllbb','.kblbbbbb','..kbbbbbb','...kbekbb','...kbkkbb','...kppbbn','..kbbbbbb','..kbbbbbb','.kbbbbbdd','.kbbbbdkk','.kbddkk..','..kkk....']};
const DLC={
dol_dog:{k:'#5e3520',b:'#f0b878',l:'#ffd9a4',d:'#a8683c',w:'#fff4e0',e:'#ffffff',p:'#ff9d92',n:'#3a201c',y:'#e8505f',z:'#ffd75e'},
dol_rab:{k:'#7a5070',b:'#fffafc',l:'#ffffff',d:'#e8d4e2',w:'#ffeef4',e:'#ffffff',p:'#ffb0c6',n:'#f0708e',y:'#a8d878',z:'#ffffff'},
dol_cat:{k:'#3c3854',b:'#a4a2bc',l:'#c4c2d8',d:'#6e6a8c',w:'#ffffff',e:'#ffffff',p:'#ffa4b4',n:'#f0708e',y:'#ff8f5c',z:'#ffe066'},
dol_chk:{k:'#8a5a1c',b:'#ffdc50',l:'#fff0a0',d:'#f0b438',w:'#fff4c0',e:'#ffffff',p:'#ffa07a',n:'#ff8a3c',y:'#ffdc50',z:'#d8641e'},
dol_pen:{k:'#26304e',b:'#4c628e',l:'#7088b8',d:'#3a4c74',w:'#ffffff',e:'#ffffff',p:'#ffb0b8',n:'#ffa53c',y:'#e8505f',z:'#c03a50'},
dol_wha:{k:'#2a4878',b:'#6cb0ec',l:'#a8d8ff',d:'#4a88c8',w:'#f4fbff',e:'#ffffff',p:'#ffa8bc',n:'#2a4878',z:'#c4dcf0',s:'#8fd0ff'},
dol_gho:{k:'#6a5a96',b:'#f4f0ff',l:'#ffffff',d:'#d0c4ee',w:'#ffffff',e:'#ffffff',p:'#ffb4d0',n:'#6a5a96'},
dol_sta:{k:'#8a5a1c',b:'#ffd23f',l:'#fff3a8',d:'#f0a030',w:'#fff',e:'#ffffff',p:'#ff9a7a',n:'#8a5a1c'}};

const CLK=[['dol_dog','dol_rab','dol_cat','dol_chk'],['dol_pen','dol_wha','dol_gho','dol_sta']],CLP=15,CLH0=4,CLS0=9.5;
Object.assign(DOLL,{dol_dog:['강아지 인형','빨간 목도리를 두른 폭신한 강아지.'],dol_rab:['토끼 인형','귀가 축 늘어진 하얀 토끼.'],dol_cat:['고양이 인형','방울을 단 새침한 회색 고양이.'],dol_chk:['병아리 인형','삐약 소리가 날 것 같은 노란 병아리.'],
  dol_pen:['펭귄 인형','빨간 목도리가 잘 어울리는 펭귄.'],dol_wha:['고래 인형','물을 뿜는 아기 고래.'],dol_gho:['꼬마 유령 인형','하나도 안 무서운 꼬마 유령.'],dol_sta:['별 인형','밤하늘에서 떨어진 것 같은 별.']});
/* 품에 안았을 때의 작은 그림 12x12. 이 크기라야 얼굴을 가리지 않는다 */
const DLS={dol_dog:['..kkkk','.kklll','kdkbbb','kdkbbb','kdkbkb','kkpbbn','.kkkbb','..kyyy','.kbkww','.kbkww','..kwbb','..kkkk'],dol_rab:['..kkkk','.kklll','kbkbbb','kpkbbb','kpkbkb','kbkpbn','.kkkbb','..kyyy','.kbkww','.kbkww','..kwbb','..kkkk'],
  dol_cat:['.kk...','.kbkkk','.kpbdd','.kbbbb','.kbbkb','.kbpbn','..kkbb','..kyyy','.kbkww','.kbkww','..kwbb','..kkkk'],dol_chk:['.....k','...kkk','..klll','.kllbb','.klbbb','.kbkbb','.kbpbn','kbbbbb','kdkwww','.kkwww','..kknk','...kkk'],
  dol_pen:['...kkk','..klll','.kbbbb','.kbwwb','.kwwkw','.kwpwn','..kyyy','.kbkyy','kbkwww','kbkwww','.kkwww','..knnk'],dol_wha:['....s.','...s.s','...kkk','..klll','.klbbb','.kbbbb','kbbkbb','kbpbbk','kwwwww','kbkwzw','.kkwww','...kkk'],
  dol_gho:['...kkk','..klll','.kbbbb','.kbbbb','.kbbkb','.kbpbb','kkbbbp','kbbbbb','.kbbbb','.kbbbd','.kbkbk','..k.k.'],dol_sta:['.....k','....kl','....kl','kkkkkl','klllbb','.kbbbb','..kbkb','..kpbn','..kbbb','.kbbbb','.kbbkk','..kk..']};
const dlS={},dlTiny=k=>dlS[k]||=(()=>{const c=mkc(12,12),g=c.getContext('2d'),C=DLC[k];DLS[k].forEach((r,j)=>[...r].forEach((s,i)=>{if(s!=='.'){px(g,i,j,1,1,C[s]);px(g,11-i,j,1,1,C[s])}}));return c})();
const dlC={},dlArt=k=>dlC[k]||=(()=>{const c=mkc(18,18),g=c.getContext('2d'),C=DLC[k];DLM[k].forEach((r,j)=>[...r].forEach((s,i)=>{if(s!=='.'){px(g,i,j,1,1,C[s]);px(g,17-i,j,1,1,C[s])}}));return c})();
for(const k in DOLL){ITEMS[k]=[DOLL[k][0],`도박칸 인형뽑기에서 뽑았다. ${DOLL[k][1]} 손에 들면 품에 안고 다닌다`];let h='';DLM[k].forEach((r,y)=>[...r].forEach((s,x)=>{if(s!=='.')h+=`<rect x="${x}" y="${y}" width="1" height="1" fill="${DLC[k][s]}"/><rect x="${17-x}" y="${y}" width="1" height="1" fill="${DLC[k][s]}"/>`}));iconC[k]=`<svg viewBox="0 0 18 18" shape-rendering="crispEdges" aria-hidden="true">${h}</svg>`}
{const base=icon;icon=function(g,k,x,y,s=1){if(!DLM[k])return base(g,k,x,y,s);g.save();g.imageSmoothingEnabled=false;g.drawImage(dlArt(k),x-s,y-s*2,s*10,s*10);g.restore()}}

/* ---------- 안고 다니기 ---------- */
{const base=toolDraw;toolDraw=function(g,x,y,f,o,look,t){const k=o.hold?.k;if(!DOLL[k])return base(g,x,y,f,o,look,t);const X=Math.round(x+f),Y=Math.round(y),c=SKINS[look.s]?.[1]||'#ffe3d0',b=o.walk?Math.floor(t/160)%2:0;
  g.drawImage(dlTiny(k),X-6,Y-13-b);for(const s of [-1,1]){const a=X+(s<0?-8:5);px(g,a,Y-6-b,3,1,mix(c,'#5a3040',.45));px(g,a,Y-8-b,3,2,c)}return true}}
{const base=toolUse;toolUse=function(){if(!P.lie&&DOLL[P.hold?.k]){dlHug();return true}return base()}}
let dlAt=0;function dlHug(){const k=P.hold?.k;if(!DOLL[k]||!playable()&&!P.sit||Date.now()-dlAt<2500)return;dlAt=Date.now();feel(1,3);log(`${josa(DOLL[k][0],'을','를')} 꼭 껴안았다. 폭신폭신하다.`);emote('heart')}
/* 들고 있던 인형이나 연을 건네면 손에서도 내려놓는다 */
STEPS.push(()=>{const k=P.hold?.k;if((DOLL[k]||KITE[k])&&!G.items[k]){P.hold=null;pushPresence(1);renderUI()}});
const dlMenu=(k,m)=>[[`${josa(DOLL[k][0],'을','를')} 꼭 껴안는다 (F)`,dlHug],[`${josa(DOLL[k][0],'을','를')} 가방에 넣는다`,putBack],...(m||[])];

/* ---------- 놀이 ---------- 화면 180x105. 자리는 (x, z): z 0 안쪽, 1 앞쪽 */
const CLW=180,CLT=105,CLX=[14,166],clY=z=>72+z*21,CLC=[{a:'#ff8fb4',l:'#ffc4d8',d:'#c84a7c',k:'#5a2444',w:['#ffe9f2','#ffdce9'],f:['#f7b6d0','#f0a4c4'],s:'#ffffff'},{a:'#6cacf0',l:'#b8dcff',d:'#3a6cbc',k:'#1e2c5a',w:['#2c3a78','#34448a'],f:['#6a7cd0','#5e70c4'],s:'#ffe9a8'}];
let cl=null;const clD=[null,null],clHeld=new Set();
const clNew=(m,L)=>{let b=null,bd=-1;for(let i=0;i<24;i++){const p={x:54+Math.random()*106,z:Math.random()},d=Math.min(99,...L.map(q=>Math.hypot(q.x-p.x,(q.z-p.z)*34)));if(d>bd){bd=d;b=p}}const S=CLK[m],n=S.map(k=>L.filter(q=>q.k===k).length),lo=Math.min(...n);return{...b,k:pick(S.filter((_,i)=>n[i]===lo)),y:0,v:0,f:Math.random()<.5?1:-1}};
const clFill=(m,n)=>{const L=clD[m]||=[];while(L.length<n)L.push(clNew(m,L));return L};
PT.claw='인형뽑기';XUI.claw=()=>{const m=near?.t==='clawm'?near.k:cl?.m||0;clHeld.clear();clFill(m,9);cl={m,st:'ready',x:100,z:.5,vx:0,vz:0,sw:0,sv:0,h:0,o:1,at:0,got:null,to:null,msg:''};$('pT').textContent=m?'인형뽑기 · 바다와 밤하늘':'인형뽑기 · 동물 친구들';clUI()};
ACT.claw=o=>[['인형뽑기를 한다',()=>{near=o;open_('claw')}],['살펴본다',()=>say(o.n,`${o.d} 한 번에 은화 ${CLP}닢. ${CLK[o.k].map(k=>DOLL[k][0].replace(' 인형','')).join(', ')} 인형이 들어 있다.`)]];
const clHad=k=>num(G.dol?.[k],0,1e6,0)|0;
function clUI(){const B=$('pB'),w=el('div','sg clg'),c=el('canvas');cl.hd=el('div','sgh');cl.ft=el('div','sgf');cl.cv=c;c.width=CLW*4;c.height=CLT*4;c.tabIndex=0;c.setAttribute('role','img');c.setAttribute('aria-label','인형뽑기 기계 안. 방향키로 집게를 움직이고 스페이스로 내린다');
  const pt=e=>{const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*CLW,y=(e.clientY-b.top)/b.height*CLT;cl.to={x:clamp(x,...CLX),z:clamp((y+7-72)/21,0,1)}};
  c.onpointerdown=e=>{e.preventDefault();c.focus({preventScroll:true});if(cl.st!=='move')return;try{c.setPointerCapture(e.pointerId)}catch{}cl.dn=1;pt(e)};c.onpointermove=e=>{if(cl.dn&&cl.st==='move')pt(e)};c.onpointerup=c.onpointercancel=()=>{cl.dn=0};
  c.onkeydown=e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const d=KEYM[e.code],ok=e.code==='KeyE'||e.code==='Space'||e.code==='Enter';if(!d&&!ok)return;e.preventDefault();e.stopPropagation();if(d){clHeld.add(d);cl.to=null}else if(!e.repeat){if(cl.st==='move')clDrop();else clCoin()}};
  w.append(cl.hd,c,cl.ft);B.replaceChildren(w);clFoot();w.scrollIntoView({block:'nearest'});const me=cl;setTimeout(()=>{if(cl===me&&cl.st==='ready')(cl.ft.querySelector('.go:not(:disabled)')||c).focus({preventScroll:true})},60);requestAnimationFrame(clLoop)}
function clFoot(){const f=cl.ft,out=[],S=cl.st;cl.hd.replaceChildren(el('b','',S==='move'?`남은 시간 ${Math.max(0,Math.ceil(20-cl.at))}초`:`한 번에 은화 ${CLP}닢`),el('span','',`가진 은화 ${G.won}닢`));
  if(S==='move'){const r=el('div','row center clp');for(const [d,t,n] of [['left','◀','왼쪽'],['up','▲','안쪽'],['down','▼','앞쪽'],['right','▶','오른쪽']]){const b=btn(t,()=>{});b.setAttribute('aria-label',`집게를 ${n}으로`);b.onpointerdown=e=>{e.preventDefault();cl.to=null;clHeld.add(d)};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>clHeld.delete(d);b.oncontextmenu=e=>e.preventDefault();r.append(b)}r.append(btn('집게 내리기',clDrop,'go'));out.push(r,el('p','sub','방향키나 화면을 눌러 움직이고, 동그라미가 인형 한가운데에 오면 내려요. (E, 스페이스)'))}
  else if(S==='ready'||S==='end'){const r=el('div','row center');if(cl.msg)out.push(el('p','sgr',cl.msg));else out.push(el('p','','집게를 인형 바로 위로 옮겨서 내려 보세요. 가운데를 잘 맞출수록 끝까지 놓치지 않아요.'));
    r.append(btn(G.won<CLP?`은화 ${CLP}닢이 필요해요`:S==='end'?`한 번 더 (은화 ${CLP}닢)`:`은화 ${CLP}닢 넣기`,clCoin,'go',G.won<CLP));if(cl.won&&G.items[cl.won])r.append(btn('안고 다니기',()=>{const k=cl.won;close_();if(P.hold?.k!==k)hold(k)}));out.push(r)}
  else out.push(el('p','',S==='drop'?'집게가 내려가요…':'두근두근…'));
  const s=el('div','clr');for(const k of CLK.flat()){const n=clHad(k),d=el('span',n?'':'no');d.innerHTML=iconC[k];d.title=n?`${DOLL[k][0]} ${n}번 뽑음`:'아직 못 뽑은 인형';if(n>1)d.append(el('small','',n));s.append(d)}out.push(s);f.replaceChildren(...out)}
function clCoin(){if(!['ready','end'].includes(cl.st)||G.won<CLP||performance.now()-(cl.et||0)<500)return;G.won-=CLP;save();renderUI();clack(.3);[7,12].forEach((q,i)=>bell(hz(q+12),i*.07,.08,.25));clFill(cl.m,9);Object.assign(cl,{st:'move',at:0,sec:20,x:100,z:.5,vx:0,vz:0,sw:0,sv:0,h:0,o:1,got:null,to:null,msg:'',won:null});clHeld.clear();clFoot();cl.cv.focus({preventScroll:true})}
function clDrop(){if(cl.st!=='move')return;clHeld.clear();cl.to=null;cl.dn=0;cl.x=clamp(cl.x+cl.sw,...CLX);cl.sw=cl.sv=cl.vx=cl.vz=0;cl.st='drop';clack(.2);clFoot();cl.cv.focus({preventScroll:true})}
/* 집게가 닿은 자리에서 무엇을 얼마나 잘 잡았는지 */
function clGrab(){const L=clD[cl.m];let b=null,bd=CLS0;for(const q of L){const d=Math.hypot(q.x-cl.x,(q.z-cl.z)*21);if(d<bd){bd=d;b=q}}if(!b)return null;return{q:b,d:bd,dx:clamp(b.x-cl.x,-5,5),keep:bd<=CLH0,slip:bd<=CLH0?2:clamp(1-(bd-CLH0)/(CLS0-CLH0),.06,.94)}}
function clWin(q){const k=q.k,L=clD[cl.m],i=L.indexOf(q);if(i>=0)L.splice(i,1);add(k);if(!G.dol||typeof G.dol!=='object')G.dol={};const first=!clHad(k);G.dol[k]=clHad(k)+1;feel(3,8);cl.won=k;cl.msg=`${josa(DOLL[k][0],'을','를')} 뽑았어요!`+(first?' 처음 만난 인형이에요.':'');log(`인형뽑기에서 ${josa(DOLL[k][0],'을','를')} 뽑았다!`);if(first&&CLK.flat().every(q=>clHad(q)))toast('인형뽑기 인형 여덟 가지를 모두 모았어요!');ding();[0,4,7,12,16].forEach((n,j)=>bell(hz(n+12),j*.08,.09,.35));save();renderUI()}
function clEnd(msg){cl.st='end';cl.et=performance.now();if(msg)cl.msg=msg;clFoot();cl.cv.focus({preventScroll:true})}
function clStep(dt){const L=clD[cl.m];cl.at+=dt;
  // 떨어지는 인형
  for(const q of L)if(q.y>0||q.v){q.v+=260*dt;q.y-=q.v*dt;if(q.y<=0){if(q.v>70){q.v=-q.v*.28;q.y=.1}else{q.y=0;q.v=0}clack(.12)}}
  if(cl.st==='move'){let h=(clHeld.has('right')|0)-(clHeld.has('left')|0),v=(clHeld.has('down')|0)-(clHeld.has('up')|0),V=62;if(cl.to&&!h&&!v){const a=cl.to.x-cl.x,b=(cl.to.z-cl.z)*21;h=clamp(a/7,-1,1);v=clamp(b/7,-1,1);if(Math.abs(a)<.4)h=0;if(Math.abs(b)<.4)v=0}
    const ox=cl.vx;cl.vx+=(h*V-cl.vx)*Math.min(1,dt*9);cl.vz+=(v*1.7-cl.vz)*Math.min(1,dt*9);cl.x=clamp(cl.x+cl.vx*dt,...CLX);cl.z=clamp(cl.z+cl.vz*dt,0,1);cl.sv+=(-(cl.sw-Math.sin(cl.at*3.4)*1.7)*42-cl.sv*3.4)*dt-(cl.vx-ox)*.32;cl.sw=clamp(cl.sw+cl.sv*dt,-9,9);
    const s=Math.ceil(20-cl.at);if(s!==cl.sec){cl.sec=s;cl.hd.firstChild.textContent=`남은 시간 ${Math.max(0,s)}초`;if(s<=5&&s>0)bell(hz(12),0,.04,.15)}if(cl.at>=20)clDrop()}
  else if(cl.st==='drop'){cl.h=Math.min(1,cl.h+dt*1.15);if(cl.h>=1){cl.got=clGrab();cl.st='grip';cl.gt=0;clack(.35)}}
  else if(cl.st==='grip'){cl.gt+=dt;cl.o=Math.max(0,1-cl.gt/.35);if(cl.gt>.6){cl.st='lift';clFoot();cl.sx=cl.x;cl.sz=cl.z;if(cl.got)bell(hz(9),0,.06,.3)}}
  else if(cl.st==='lift'){cl.h=Math.max(0,cl.h-dt*.9);clSlip((1-cl.h)*.4);if(cl.h<=0){cl.st='carry';cl.ct=0;cl.tl=Math.max(.7,(cl.sx-21)/52)}}
  else if(cl.st==='carry'){cl.ct+=dt;const u=Math.min(1,cl.ct/cl.tl),e=u*u*(3-2*u);cl.x=cl.sx+(21-cl.sx)*e;cl.z=cl.sz+(.8-cl.sz)*e;cl.sw=Math.sin(cl.at*7)*1.2*(1-u);clSlip(.4+u*.6);if(u>=1){cl.st='open';cl.gt=0}}
  else if(cl.st==='open'){cl.gt+=dt;cl.o=Math.min(1,cl.gt/.25);if(cl.got&&cl.gt>.12){cl.fall={q:cl.got.q,y:clHang(),v:0};cl.got=null}if(cl.fall){cl.fall.v+=300*dt;cl.fall.y+=cl.fall.v*dt;if(cl.fall.y>112){const q=cl.fall.q;cl.fall=null;clWin(q);clEnd()}}else if(cl.gt>.5)clEnd(cl.lost||'아무것도 못 잡았어요. 동그라미를 인형 한가운데에 맞춰 보세요.')}}
const clHang=()=>27+cl.z*5+cl.h*(clY(cl.z)-46-cl.z*5)+26;
function clSlip(u){const c=cl.got;if(!c||u<c.slip)return;const q=c.q,x=cl.x+c.dx;cl.got=null;cl.o=.45;clack(.2);bell(hz(4),0,.08,.3);bell(hz(0),.1,.08,.35);if(x<39){cl.fall={q,y:clHang(),v:0};cl.lost='';cl.st='open';cl.gt=.2;return}q.x=clamp(x,52,164);q.z=cl.z;q.y=Math.max(1,clY(cl.z)-clHang());q.v=0;q.f*=-1;cl.lost=u>.4?'아깝다! 옮기다가 놓쳤어요. 조금 더 가까워졌어요.':'들어 올리다가 놓쳤어요. 조금만 더 가운데를 노려 보세요.'}
function clLoop(t){const c=cl;if(panel?.t!=='claw'||!c?.cv?.isConnected){ // 꽉 잡은 인형이 오는 중에 창을 닫아도 인형은 받는다
    if(c&&!c.done){c.done=1;const q=c.fall?.q||c.got?.keep&&c.got.q;if(q){clWin(q);toast(`${josa(DOLL[q.k][0],'을','를')} 가방에 넣어 두었어요`)}}return}
  const dt=Math.min(.05,(t-(c.t0||t))/1000);c.t0=t;if(c.st==='move'&&c.at===0)c.lost='';clStep(dt);const g=c.cv.getContext('2d');g.setTransform(4,0,0,4,0,0);g.imageSmoothingEnabled=false;clDraw(g,t);requestAnimationFrame(clLoop)}
const clBg={},clBack=m=>clBg[m]||=(()=>{const c=mkc(CLW,CLT),g=c.getContext('2d'),C=CLC[m],r=rng(m*7+5);
  for(let x=0;x<CLW;x+=12)px(g,x,0,12,68,C.w[(x/12)%2]);
  if(m){for(let i=0;i<46;i++)px(g,r()*180,8+r()*50,1,1,r()<.4?'#ffe9a8':'#a8bcf4');for(const [x,y] of [[26,30],[70,20],[112,34],[152,22]]){px(g,x-2,y,5,1,C.s);px(g,x,y-2,1,5,C.s);px(g,x-1,y-1,3,3,C.s)}ell(g,140,46,9,9,'#4a5aa4');ell(g,140,46,7,7,'#ffeeb0');ell(g,138,44,4,4,'#fff8d8');for(let x=0;x<180;x++){px(g,x,60+Math.sin(x/9)*2.4,1,9,'#4a70c8');px(g,x,60+Math.sin(x/9)*2.4,1,1,'#a4c8ff')}}
  else{const ht=(x,y,c)=>{px(g,x,y,2,1,c);px(g,x+3,y,2,1,c);px(g,x-1,y+1,7,2,c);px(g,x,y+3,5,1,c);px(g,x+1,y+4,3,1,c);px(g,x+2,y+5,1,1,c)};for(const [x,y] of [[22,26],[58,42],[86,22],[124,40],[150,24]])ht(x,y,'#ffb4cf');for(const [x,y] of [[40,20],[70,30],[106,34],[138,20],[164,44]]){px(g,x-1,y,3,1,C.s);px(g,x,y-1,1,3,C.s)}for(let x=0;x<180;x+=20)ell(g,x+10,67,11,6,'#ffc6da')}
  for(let y=66;y<105;y++){px(g,0,y,180,1,C.f[0])}for(let j=0;j<4;j++)for(let i=-6;i<20;i++){if((i+j)%2)continue;const y0=66+j*10;for(let y=0;y<10;y++){const s=1+(y0+y-66)*.012;px(g,90+(i*13-39)*s,y0+y,13*s,1,C.f[1])}}px(g,0,65,180,2,C.d);px(g,0,65,180,1,C.l);
  // 인형이 나오는 구멍
  px(g,5,76,33,24,C.k);px(g,6,77,31,22,C.a);px(g,6,77,31,1,C.l);px(g,8,79,27,17,C.k);px(g,9,80,25,15,'#1c1228');px(g,9,80,25,3,'#0e0814');px(g,18,87,7,1,C.l);px(g,19,88,5,1,C.l);px(g,20,89,3,1,C.l);px(g,21,90,1,1,C.l);
  // 천장 레일
  px(g,0,0,180,9,C.k);px(g,0,8,180,1,C.d);px(g,0,11,180,3,'#5c6484');px(g,0,11,180,1,'#c8d0e8');px(g,0,14,180,1,'#30385a');return c})();
const clShd=(g,x,y,rx,c)=>{g.globalAlpha=.28;ell(g,x,y,rx,2,c);g.globalAlpha=1};
function clHand(g,x,y,o,C){ // 집게: 돔, 고리, 구부러진 손가락. o 1 벌림 0 오므림
  const K='#30385a',S='#d4dcf0',D='#8c96b8';px(g,x-5,y,11,8,K);px(g,x-4,y-1,9,1,K);px(g,x-4,y,9,4,C.a);px(g,x-4,y,9,1,C.l);px(g,x-3,y+1,2,1,'#ffffff');px(g,x-4,y+4,9,3,S);px(g,x-4,y+6,9,1,D);px(g,x-1,y+4,3,3,'#ffe066');
  const F=[[5,5],[7+o*2,7],[8+o*3,10],[9+o*4,13],[9+o*3.5,16],[8+o*3,19],[6+o*2.6,21]];for(const s of [-1,1]){for(const p of [0,1])for(const [i,[a,b]] of F.entries()){const X=x+(s<0?-Math.round(a)-1:Math.round(a)-1),Y=y+b;p?(px(g,X,Y,2,3,S),px(g,X+(s<0?1:0),Y,1,3,D)):px(g,X-1,Y-1,4,5,K)}}}
function clDraw(g,t){const C=CLC[cl.m],L=[...clD[cl.m]].sort((a,b)=>a.z-b.z),held=cl.got?.q,fall=cl.fall?.q,hx=Math.round(cl.x+cl.sw),hy=Math.round(27+cl.z*5+cl.h*(clY(cl.z)-46-cl.z*5)),rx=Math.round(cl.x),busy=cl.st!=='ready'&&cl.st!=='end';g.drawImage(clBack(cl.m),0,0);
  const doll=q=>{const y=Math.round(clY(q.z)-q.y);g.save();g.translate(Math.round(q.x),0);if(q.f<0)g.scale(-1,1);g.drawImage(dlArt(q.k),-9,y-18);g.restore()},hand=()=>{const top=16+cl.z*2|0;for(let j=top;j<hy;j++){const u=(j-top)/Math.max(1,hy-top),X=Math.round(rx+(hx-rx)*u);px(g,X-1,j,3,1,'#30385a');px(g,X,j,1,1,j%3?'#c8d0e8':'#8c96b8')}if(held)g.drawImage(dlArt(held.k),hx-9+Math.round(cl.got.dx),hy+8);clHand(g,hx,hy,held?Math.max(cl.o,.12):cl.o,C)};
  for(const q of L)if(q!==held&&q!==fall)clShd(g,Math.round(q.x),Math.round(clY(q.z)),9,C.k);
  let done=!(cl.st==='drop'||cl.st==='grip'||cl.st==='lift');for(const q of L){if(q===held||q===fall)continue;if(!done&&q.z>cl.z+.02){hand();done=1}doll(q)}if(!done){hand();done=2}
  if(cl.st==='move'){ // 겨눈 자리
    const y=Math.round(clY(cl.z))-7,n=Math.floor(t/260)%2;for(let i=0;i<16;i++){const a=i/16*TAU+t/900;if(i%4<3){px(g,hx+Math.cos(a)*10-1,y+Math.sin(a)*6-1,3,3,'rgba(40,20,50,.75)')}}for(let i=0;i<16;i++){const a=i/16*TAU+t/900;if(i%4<3)px(g,hx+Math.cos(a)*10,y+Math.sin(a)*6,1,1,n?'#ffffff':'#ffe066')}px(g,hx-2,y-1,5,3,'rgba(40,20,50,.75)');px(g,hx-1,y,3,1,'#ff5a7a');px(g,hx,y-1,1,3,'#ff5a7a')}
  if(cl.fall){g.save();g.beginPath();g.rect(0,0,180,96);g.clip();g.drawImage(dlArt(fall.k),12,Math.round(cl.fall.y-18));g.restore();px(g,5,96,33,4,C.k);px(g,6,96,31,3,C.a);px(g,6,96,31,1,C.l)}
  px(g,rx-9,9,19,8,'#30385a');px(g,rx-8,10,17,6,C.a);px(g,rx-8,10,17,1,C.l);px(g,rx-8,15,17,1,C.d);px(g,rx-5,12,2,2,'#ffe066');px(g,rx+4,12,2,2,busy&&Math.floor(t/200)%2?'#ffffff':'#ffe066');
  if(done!==2&&!['drop','grip','lift'].includes(cl.st))hand();
  // 뽑힌 인형을 크게 보여 준다
  if(cl.st==='end'&&cl.won){const u=Math.min(1,(performance.now()-cl.et)/260),k=u<1?2.2+u*1.6:3.6,s=Math.round(18*k),b=Math.round(Math.sin(t/260)*1.5);g.fillStyle='rgba(24,12,40,.55)';g.fillRect(0,0,180,105);for(let i=0;i<12;i++){const a=i/12*TAU+t/1600;for(let j=30;j<56;j+=2)px(g,90+Math.cos(a)*j,54+Math.sin(a)*j*.8,2,2,i%2?'#ffe066':'#fff6d0')}ell(g,90,54,38,38,'rgba(255,246,208,.28)');g.drawImage(dlArt(cl.won),90-(s>>1),56-(s>>1)+b,s,s)}
  // 유리에 비친 빛과 전구 테두리
  g.globalAlpha=.13;for(let y=16;y<100;y++){px(g,150-y*.5,y,9,1,'#fff');px(g,164-y*.5,y,3,1,'#fff')}g.globalAlpha=1;px(g,0,0,3,105,C.k);px(g,177,0,3,105,C.k);px(g,0,102,180,3,C.k);px(g,1,1,1,103,C.a);px(g,178,1,1,103,C.a);px(g,1,103,178,1,C.a);for(let i=0;i<18;i++)px(g,5+i*10,3,2,3,(i+Math.floor(t/(cl.won?110:320)))%3?C.d:'#fff6c8')}

/* ---------- 도박칸에 놓인 기계 ---------- 46x68 */
const clCabC={},clCab=m=>clCabC[m]||=(()=>{const c=mkc(46,68),g=c.getContext('2d'),C=CLC[m],K=C.k;
  px(g,3,0,40,12,K);px(g,1,2,44,10,K);px(g,4,1,38,10,C.a);px(g,2,3,42,8,C.a);px(g,4,1,38,1,C.l);px(g,2,3,1,8,C.l);px(g,43,3,1,8,C.d);px(g,6,3,34,6,K); // 간판
  px(g,0,11,46,55,K);px(g,1,12,44,53,C.a);px(g,1,12,2,53,C.l);px(g,43,12,2,53,C.d);px(g,4,13,38,29,K); // 몸통과 유리창
  for(let x=0;x<36;x+=6)px(g,5+x,14,6,27,C.w[(x/6)%2]);if(m)for(const [x,y] of [[9,24],[16,19],[30,22],[36,27],[24,26]])px(g,x,y,1,1,'#ffe9a8');else for(const [x,y] of [[9,22],[20,25],[34,21]]){px(g,x,y,1,1,'#ffb4cf');px(g,x+2,y,1,1,'#ffb4cf');px(g,x,y+1,3,1,'#ffb4cf');px(g,x+1,y+2,1,1,'#ffb4cf')}
  px(g,5,14,36,2,'#5c6484');px(g,5,14,36,1,'#c8d0e8');
  // 조작판
  px(g,0,42,46,8,K);px(g,1,43,44,6,C.l);px(g,1,48,44,1,C.d);px(g,9,45,7,3,K);px(g,10,45,5,2,'#5c6484');px(g,12,39,1,7,K);px(g,11,36,4,4,K);px(g,11,36,3,3,'#ff5a6a');px(g,11,36,1,1,'#ffc4ca');px(g,28,44,5,4,K);px(g,29,44,3,3,'#ffe066');px(g,35,44,5,4,K);px(g,36,44,3,3,m?'#ff8fb4':'#8fd8ff');
  // 나오는 곳과 동전 넣는 곳
  px(g,6,52,20,12,K);px(g,7,53,18,10,C.d);px(g,8,54,16,8,'#1c1228');px(g,8,54,16,2,C.l);px(g,14,59,4,1,C.l);px(g,15,60,2,1,C.l);px(g,30,53,10,10,K);px(g,31,54,8,8,'#d4dcf0');px(g,31,61,8,1,'#8c96b8');px(g,34,55,2,4,K);px(g,33,60,4,1,'#ffe066');px(g,2,65,8,3,K);px(g,36,65,8,3,K);return c})();
DRAW.clawm=(g,o,t)=>{const m=o.k,C=CLC[m],b=Math.floor(t/300);g.drawImage(clCab(m),0,0);for(let i=0;i<7;i++)px(g,8+i*5-(i>3?0:0),5,2,2,(i+b)%3?C.d:'#fff6c8');
  g.save();g.beginPath();g.rect(5,16,36,25);g.clip();const S=CLK[m];g.drawImage(dlArt(S[3]),14,20+4);g.drawImage(dlArt(S[1]),1,28);g.drawImage(dlArt(S[2]),27,28);g.drawImage(dlArt(S[0]),14,31);
  const u=t/2600+m*1.7,X=Math.round(23+Math.sin(u)*11),h=Math.round(Math.max(0,Math.sin(u*2+1))*3);px(g,X,16,1,3+h,'#30385a');px(g,X-3,18+h,7,3,'#30385a');px(g,X-2,18+h,5,2,C.l);for(const s of [-1,1]){px(g,X+s*4,20+h,1,3,'#30385a');px(g,X+s*3,20+h,1,4,'#8c96b8');px(g,X+s*2,23+h,1,1,'#30385a')}g.restore();
  g.globalAlpha=.22;for(let y=0;y<25;y++){px(g,34-y*.5,16+y,4,1,'#fff');px(g,40-y*.5,16+y,1,1,'#fff')}g.globalAlpha=1};
FIX.casino.push(...[0,1].map(i=>O('clawm','인형뽑기',i?'바다와 밤하늘 인형이 가득한 파란 기계.':'동물 인형이 가득한 분홍 기계.',252+i*50,57,46,68,{act:'claw',k:i,rch:6})));MC.clawm='#ff9ac0';
