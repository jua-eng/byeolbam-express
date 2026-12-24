/* ===== 놀이기구마다 다른 놀이 방법 =====
   빙글이: 연타 · 관람차: 내 칸 색 고르기 · 고래 분수: 꾹 눌렀다 떼기 · 눈꽃 썰매: 화살표대로 방향 잡기 · 바이킹: 순간 맞추기(ride.js)
   속도와 동기화는 모두 ride.js가 맡고, 여기서는 언제 얼마나 밀지만 정한다 */

/* ---------- 빙글이: 연타 ---------- 누를 때마다 알리면 너무 잦아서 0.4초씩 모아 민다 */
JT[7]=['영차!','#ff9fbf'];
Object.assign(RIDES.mg,{menu:()=>[['힘껏 민다 (E 연타)',mgPress]],lit:()=>P.mg?.r==='mg'&&Date.now()-P.mg.at<110,
  press(q,s,n){if(n-q.at<45)return;q.at=n;q.pw=(q.pw||0)+RIDES.mg.up[0];q.cb++;clack(.12);bell(hz(SCALE[Math.min(7,Math.floor(s.w))]),0,.035,.12);puff(P.x,P.y,'#fff6e8',2);
    if(q.cb%15===0){judge(rdHead,7,q.cb);RS.mg.ht=n;rdDuet('mg')}if(q.cb%80===0){G.won++;feel(0,6);toast(`${q.cb}번이나 밀었어요! 은화 +1`);save()}},
  step(q,s,n){if(q.pw&&n-(q.pt||0)>400){q.pt=n;const w=q.pw;q.pw=0;rdPush('mg',s.w<RIDES.mg.low?w+.35:w)}}});

/* ---------- 관람차: 내 칸 색 ---------- 가운데 별의 색은 함께 탄 사람 가운데 번호가 가장 앞선 사람의 시계로 정해서 모두에게 똑같이 보인다 */
const FWT=950,FWN=['빨강','노랑','초록','하늘','보라','분홍'];
FRS.push(p=>{const th=p.ck?.[G.pid];F.rdOff=Number.isFinite(th)&&Math.abs(skew+th)<8e3?(skew-th)/2:skew});
function fwSlot(){let id=P.mg?.r==='fw'?G.pid:'~',off=0;const O=P.mg?.r==='fw'?[P.mg.i]:[];for(const c of crew){const f=fOf(c),z=f.room==='st'&&rdSlot(f.p);if(z&&z[0]==='fw'){O.push(z[1]);if(f.pid<id){id=f.pid;off=f.rdOff||0}}}
  if(!O.length)return null;const L=[...new Set(O)].sort();for(let i=1;L.length<3;i++){const c=(O.length&&L[0]+i)%6;if(!L.includes(c))L.push(c)}
  const T=Date.now()-off,n=Math.floor(T/FWT),u=T/FWT-n;if(n%9===8)return{n,u,all:1};const m=n-Math.floor(n/9),b=Math.floor(m/L.length),r=rng(b%99991+7),Q=L.map(c=>[r(),c]).sort((a,b)=>a[0]-b[0]);return{n,u,c:Q[m%L.length][1]}}
const fwRain=()=>FWCL[Math.floor(performance.now()/90)%6];
const fwCol=()=>{const z=line().k===3&&fwSlot();return z?{on:1,c:z.all?fwRain():FWCL[z.c]}:{on:0,c:'#ffe58a'}};
const fwIsMe=z=>!!z&&P.mg?.r==='fw'&&(z.all||z.c===P.mg.i);
Object.assign(RIDES.fw,{menu:()=>[['지금 민다 (E)',mgPress]],lit:()=>P.mg?.r==='fw'&&P.mg.sl!==fwSlot()?.n&&fwIsMe(fwSlot()),
  press(q,s,n){const z=fwSlot();if(!z||q.sl===z.n)return;q.sl=z.n;const ok=fwIsMe(z);rdHit(q,ok?z.u<.65?0:1:2,8)}});

/* ---------- 고래 분수: 꾹 눌렀다 떼기 ---------- 눈금이 끝까지 갔다가 되돌아온다. 초록 칸은 매번 자리를 옮긴다 */
const WHG=950,whV=q=>{const u=(Date.now()-q.ch)/WHG%2;return u>1?2-u:u},whZ=()=>.34+Math.random()*.52;
Object.assign(RIDES.wh,{lit:()=>P.mg?.r==='wh'&&!!P.mg.ch&&Math.abs(whV(P.mg)-P.mg.z)<.09,
  menu:()=>[[P.mg?.ch?'물을 뿜는다!':'고래가 숨을 들이마신다',()=>{whHold(!P.mg?.ch);renderUI()}]],
  press(q,s,n){if(n-(q.ptr||0)<500)return;whHold(!q.ch)},
  step(q,s,n){q.z||=whZ();if(q.ch&&n-q.ch>WHG*6)q.ch=0}});
function whHold(on_){const q=P.mg,n=Date.now();if(q?.r!=='wh')return;if(on_){if(q.ch||n-(q.at||0)<220)return;q.z||=whZ();q.ch=n;bell(hz(-8),0,.06,.5);return}
  if(!q.ch)return;const d=Math.abs(whV(q)-q.z);if(n-q.ch<90)return;q.ch=0;q.at=n;q.z=whZ();const k=d<.09?0:d<.19?1:2;rdHit(q,k);puff(P.x,P.y+2,'#dff6ff',k===0?16:k?8:3)}

/* ---------- 눈꽃 썰매: 화살표 ---------- d: 0 왼쪽, 1 위, 2 오른쪽, 3 아래 */
const SLD=['left','up','right','down'],SLN=['←','↑','→','↓'],slMax=s=>Math.max(850,1900-s.w*320),slNew=q=>{const a=q.ar||=[];while(a.length<4){const l=a.at(-1),d=R(4);if(d!==l||Math.random()<.25)a.push(d)}};
function slSteer(d){const q=P.mg,n=Date.now();if(q?.r!=='sl'||d<0||!q.ar||n-(q.at||0)<120)return;q.at=n;const ok=q.ar[0]===d,s=rdAt('sl');q.fx={d,ok,at:n};if(ok){const k=(n-q.t0)/slMax(s)<.5?0:1;q.ar.shift();slNew(q);q.t0=n;rdHit(q,k,25)}else rdHit(q,2)}
Object.assign(RIDES.sl,{menu:()=>SLN.map((c,d)=>[`${c} ${['왼쪽','위','오른쪽','아래'][d]}`,()=>slSteer(d)]),lit:()=>P.mg?.r==='sl'&&!!P.mg.fx?.ok&&Date.now()-P.mg.fx.at<160,
  press(q,s,n){if(n-(q.ptr||0)>500&&n-(q.tl||0)>3e3){q.tl=n;toast('화살표대로 방향키를 눌러요. 화면에서 그쪽을 눌러도 돼요')}},
  // 놓친 화살표는 이어 맞추기만 끊는다. 함께 탄 친구까지 느려지지 않게 속도는 그대로 둔다
  step(q,s,n){if(!q.ar){slNew(q);q.t0=n+500}if(n-q.t0>slMax(s)){if(q.cb)judge(rdHead,2,0);q.cb=0;q.ar.shift();slNew(q);q.t0=n}}});

STEPS.push(()=>{const q=P.mg;if(q&&!panel)RIDES[q.r].step?.(q,rdAt(q.r),Date.now());else if(q?.ch)q.ch=0});

/* ---------- 누르기 ---------- */
const rdFree=()=>on&&P.mg&&!panel&&$('talk').hidden&&!document.querySelector('dialog[open]');
addEventListener('keydown',e=>{if(!rdFree()||e.isComposing||typing(e)||e.ctrlKey||e.metaKey||e.altKey)return;const r=P.mg.r,act=e.code==='KeyE'||e.code==='Space',d=SLD.indexOf(KEYM[e.code]);
  if(r==='wh'&&act){if(!e.repeat)whHold(true)}else if(r==='sl'&&d>=0){if(!e.repeat)slSteer(d)}else if(r==='sl'&&e.code==='KeyF'){if(!e.repeat)mgOff()}else return;e.preventDefault();e.stopImmediatePropagation()},true);
addEventListener('keyup',e=>{if(P.mg?.r==='wh'&&(e.code==='KeyE'||e.code==='Space')){e.preventDefault();whHold(false)}},true);
addEventListener('blur',()=>{if(P.mg?.ch)P.mg.ch=0});
/* 손가락이나 마우스: 고래는 누르고 있는 동안, 썰매는 화면 가운데에서 누른 쪽으로. 뒤따라오는 click은 ptr로 거른다 */
for(const el_ of [mcv,$('actBtn')])el_.addEventListener('pointerdown',e=>{if(!rdFree())return;const q=P.mg;if(q.r==='wh'){q.ptr=Date.now()+6e4;whHold(true)}else if(q.r==='sl'&&el_===mcv){q.ptr=Date.now();const b=mcv.getBoundingClientRect(),x=(e.clientX-b.x)/b.width-.5,y=(e.clientY-b.y)/b.height-.5;slSteer(Math.abs(x)>Math.abs(y)?x<0?0:2:y<0?1:3)}});
for(const k of ['pointerup','pointercancel'])addEventListener(k,()=>{const q=P.mg;if(q?.r==='wh'&&q.ptr>Date.now()){q.ptr=Date.now();whHold(false)}});
for(const b of document.querySelectorAll('.dpad button'))b.addEventListener('pointerdown',e=>{if(rdFree()&&P.mg.r==='sl'){e.stopImmediatePropagation();slSteer(SLD.indexOf(b.dataset.d))}},true);

/* ---------- 화면 안내 ---------- 화면 위 가운데에 놀이 방법에 맞는 눈금을 띄운다 */
{const base=playUI;playUI=function(m,X,Y,fs,cw,t){base(m,X,Y,fs,cw,t);if(!P.mg||panel)return;const q=P.mg,s=rdAt(q.r),n=Date.now(),cx=cw/2,y=fs(74),W=fs(190);
  const box=(w,h)=>{m.fillStyle='rgba(12,18,40,.88)';m.strokeStyle='#d9b56d';m.lineWidth=fs(1.5);m.beginPath();m.roundRect(cx-w/2,y-fs(20),w,h,fs(10));m.fill();m.stroke()},txt=(s_,x,y_,z,c)=>{m.font=`${fs(z)}px Galmuri11,sans-serif`;m.textAlign='center';m.fillStyle=c;m.fillText(s_,x,y_)};
  if(q.r==='mg'){box(W+fs(24),fs(46));const hit=n-q.at<80;txt('E 연타!',cx,y-fs(3),hit?15:13,hit?'#ffffff':'#fff3cf');m.fillStyle='#2b3763';m.fillRect(cx-W/2,y+fs(6),W,fs(12));const v=clamp(s.w/RIDES.mg.hi,0,1);m.fillStyle=v>.95?'#ffcf6b':'#ff9fbf';m.fillRect(cx-W/2,y+fs(6),W*v,fs(12))}
  else if(q.r==='wh'){box(W+fs(24),fs(50));txt(q.ch?'초록 칸에서 떼기!':'E를 꾹 누르기',cx,y-fs(3),13,'#fff3cf');const x0=cx-W/2,yy=y+fs(7);m.fillStyle='#2b3763';m.fillRect(x0,yy,W,fs(14));const z=q.z||.6;for(const [d,c] of [[.19,'#4c7f78'],[.09,'#7be0a8']]){const a=clamp(z-d,0,1),b=clamp(z+d,0,1);m.fillStyle=c;m.fillRect(x0+W*a,yy,W*(b-a),fs(14))}if(q.ch){const v=whV(q);m.fillStyle='#ffffff';m.fillRect(x0+W*v-fs(2),yy-fs(4),fs(4),fs(22))}}
  else if(q.r==='sl'&&q.ar){box(W+fs(24),fs(64));const S=fs(34),u=clamp((n-q.t0)/slMax(s),0,1);q.ar.slice(0,4).forEach((d,i)=>{const x=cx-W/2+S/2+fs(6)+i*fs(48),a=i?.45:1,z=i?S*.8:S*(1+(q.fx?.ok&&n-q.fx.at<120?.12:0)),c=i?'#8fa4d8':n-(q.fx?.at||0)<200&&!q.fx.ok?'#ff7a8a':'#ffe58a';m.save();m.globalAlpha=a;m.translate(x,y+fs(4));m.rotate([Math.PI,-Math.PI/2,0,Math.PI/2][d]);m.fillStyle=c;m.beginPath();for(const [a_,b] of [[.46,0],[0,-.44],[0,-.18],[-.44,-.18],[-.44,.18],[0,.18],[0,.44]])m.lineTo(a_*z,b*z);m.closePath();m.fill();m.restore()});m.fillStyle='#2b3763';m.fillRect(cx-W/2,y+fs(32),W,fs(5));m.fillStyle=u>.5?'#ffb84a':'#7be0a8';m.fillRect(cx-W/2,y+fs(32),W*(1-u),fs(5))}
  else if(q.r==='fw'){const z=fwSlot();if(!z)return;box(W+fs(24),fs(56));const me=fwIsMe(z)&&q.sl!==z.n,D=(x,c,a,b,big)=>{m.fillStyle=c;m.beginPath();m.arc(x,y+fs(4),fs(big?14:12),0,TAU);m.fill();m.strokeStyle='#ffffff';m.lineWidth=fs(big?3:1.5);m.stroke();txt(a,x,y+fs(31),12,'#fff3cf');void b};D(cx-fs(62),FWCL[q.i],`내 칸 ${FWN[q.i]}`);D(cx+fs(62),z.all?fwRain():FWCL[z.c],z.all?'별 모두!':`별 ${FWN[z.c]}`,0,me);txt(me?'지금 E!':'기다리기',cx,y+fs(9),me?16:12,me?'#ffe58a':'#8fa4d8')}}}
