/* ===== 마을 놀이 기구: 은화를 조금씩 버는 놀이 =====
   눈꽃 컬링 · 등불 축제 사격 · 바다 꽃게 콩콩 · 별숲 별 달리기 · 벚꽃 꿀벌 비행. 별숲마을 오른쪽 아래의 천문대도 여기서 짓는다.
   need: 은화 한 닢씩 늘어나는 점수의 문턱. 돈을 걸지 않고, 리듬 게임처럼 몇 번이든 할 수 있다 */
const ARC=[
  {t:'curl',n:'눈꽃 컬링',o:'눈꽃 컬링장',d:'매끈하게 얼린 바닥에 과녁이 그려져 있다.',a:'컬링을 한다',at:[486,446,130,38],full:1,sec:0,need:[1,3,5,7,9,11],u:'점',
    how:'돌 네 개를 밀어 과녁 한가운데에 세운다. 가운데부터 3점, 2점, 1점이고, 먼저 놓인 돌을 밀어낼 수도 있다.',key:'화면을 누르거나 E, 스페이스를 누른다. 처음 누르면 방향, 한 번 더 누르면 세기가 정해진다.'},
  {t:'gal',n:'축제 사격',o:'축제 사격장',d:'코르크 총으로 움직이는 과녁을 맞히는 가게.',a:'사격을 한다',at:[690,340,64,56],dep:16,sec:25,need:[8,20,34,50,66,84],u:'점',
    how:'지나가는 과녁을 코르크 총으로 맞힌다. 멀리 있는 줄일수록 점수가 높고, 금빛 과녁은 5점이다.',key:'과녁을 바로 누르거나, 방향키로 겨누고 E, 스페이스로 쏜다.'},
  {t:'crab',n:'꽃게 콩콩',o:'꽃게 콩콩 모래판',d:'구멍마다 꽃게가 들락날락하는 모래판과 고무망치.',a:'꽃게를 콩콩 두드린다',at:[52,340,92,34],dep:24,sec:25,need:[6,14,22,30,38,45],u:'마리',
    how:'고개를 내민 꽃게를 고무망치로 콩 두드린다. 금빛 꽃게는 세 마리로 친다. 자고 있는 조개를 두드리면 한 마리가 달아난다.',key:'구멍을 누르거나, 방향키로 망치를 옮기고 E, 스페이스로 두드린다.'},
  {t:'run',n:'별 달리기',o:'별 달리기 판',d:'둥근 유리 안에서 꼬마 별이 폴짝폴짝 뛰고 있다.',a:'별이 되어 달린다',at:[600,620,46,34],dep:12,sec:30,per:25,top:14,need:[25],u:'점',b:5,
    how:'꼬마 별이 밤 숲을 저절로 달린다. 장애물을 뛰어넘으며 별 조각을 먹는다. 달은 다섯 개로 친다. 뒤로 갈수록 빨라지고 박쥐도 한두 마리씩 날아온다. 낮은 박쥐는 뛰어넘고 높은 박쥐는 밑으로 지나간다. 부딪히거나 구멍에 빠지면 10점을 흘린다. 안 부딪히고 스무 개를 이어 먹으면 점수가 2배, 예순 개를 이어 먹으면 3배가 된다.',
    rule:'25점마다 은화 1닢, 14닢까지. 한 번도 안 부딪히고 끝까지 달리면 3닢을 더 받는다. 친구가 같은 마을에 있으면 1닢을 더 받는다.',key:'화면을 누르거나 E, 스페이스, 위 방향키로 뛴다. 공중에서 한 번 더 누르면 두 번 뛴다.'},
  {t:'bee',n:'꿀벌 비행',o:'꿀벌 비행장',d:'꿀벌이 되어 꽃 사이를 나는 놀이 상자. 벌통에서 윙윙 소리가 난다.',a:'꿀벌이 되어 난다',at:[113,338,60,56],dep:14,sec:28,need:[6,13,20,27,33,37],u:'송이',
    how:'날갯짓으로 높이를 맞추며 꽃에서 꿀을 모은다. 나뭇가지나 덤불에 부딪히면 꿀을 조금 흘린다.',key:'화면을 누르거나 E, 스페이스, 위 방향키로 날갯짓한다.'}];
let av=null;const avK=new Set(),arcPay=(k,n)=>ARC[k].per?Math.min(ARC[k].top,Math.floor(n/ARC[k].per)):ARC[k].need.filter(q=>n>=q).length,arcAt=k=>ARC[k].b||k,arcBest=k=>num(G.arc?.[arcAt(k)],0,999,0)|0; // b: 놀이가 바뀐 마을의 기록 자리(3은 옛 별자리 찾기)
PT.arc='놀이 기구';
ACT.arc=o=>[[ARC[o.k].a,()=>open_('arc')],['살펴본다',()=>say(o.n,`${ARC[o.k].d} 잘하면 은화를 ${ARC[o.k].per?ARC[o.k].top+(ARC[o.k].t==='run'?3:0):ARC[o.k].need.length}닢까지 받는다.${arcBest(o.k)?` 내 최고 기록은 ${arcBest(o.k)}${ARC[o.k].u}.`:''}`)]];

/* ---------- 놀이판 ---------- */
XUI.arc=()=>{const k={casino:5,cab:6}[G.room]??line().k;avK.clear();av={k,q:ARC[k],st:'ready',s:0,at:0,fx:[],mx:SPW/2,my:70};$('pT').textContent=ARC[k].n;avUI()};
function avUI(){const B=$('pB'),q=av.q,k=av.k,w=el('div','sg'),h=el('div','sgh'),c=el('canvas'),v=el('div','sgv'),f=el('div','sgf');c.width=SPW*3;c.height=SPH*3;c.tabIndex=0;c.setAttribute('role','img');c.setAttribute('aria-label',q.n);av.cv=c;av.h=h;av.hx='';
  const pt=e=>{const b=c.getBoundingClientRect();av.mx=(e.clientX-b.left)/b.width*SPW;av.my=(e.clientY-b.top)/b.height*SPH};c.onpointermove=pt;c.onpointerdown=e=>{e.preventDefault();c.focus({preventScroll:true});pt(e);if(av.st==='play')AGP[q.t].tap(av.mx,av.my)};
  c.onkeydown=e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const d=KEYM[e.code],ok=e.code==='KeyE'||e.code==='Space';if(!d&&!ok&&!/^[1-9]$/.test(e.key))return;e.preventDefault();e.stopPropagation();if(av.st!=='play'){if(ok&&!e.repeat)avStart();return}
    if(d){avK.add(d);if(!e.repeat)AGP[q.t].dir?.(d)}else if(!e.repeat){if(ok)AGP[q.t].key();else AGP[q.t].num?.(+e.key)}};
  if(av.st==='ready')f.append(el('p','',q.how),el('p','sub',q.key),el('p','sub',q.rule||`${q.need[0]}${q.u}부터 은화 1닢, ${q.need.at(-1)}${q.u}이면 ${q.need.length}닢을 받는다. 친구가 같은 마을에 있으면 1닢을 더 받는다.`));
  if(av.st==='end')f.append(el('p','sgr',av.won?`${av.out?'여기까지 ':''}${av.s}${q.u}! 은화 ${av.won}닢을 받았다.${av.cl?' 한 번도 안 부딪혀서 3닢 더!':''}${av.pal?' 친구와 함께라서 1닢 더.':''}`:`${av.s}${q.u}. ${q.need[0]}${q.u}부터 은화를 받을 수 있다.`),el('p','sub',av.rec?'새 최고 기록!':`내 최고 기록은 ${arcBest(k)}${q.u}.`),btn('한 판 더',avStart,'go'));
  v.append(c);if(av.st==='ready')v.append(btn('시작',avStart,'go'));w.append(h,v,f);B.replaceChildren(w);avHud();if(!av.run){av.run=1;av.t0=0;requestAnimationFrame(avLoop)}}
function avHud(){const q=av.q,a=av.st==='ready'?`최고 기록 ${arcBest(av.k)}${q.u}`:`${av.s}${q.u} · 은화 ${arcPay(av.k,av.s)}닢`,b=av.st!=='play'?`가진 은화 ${G.won}닢`:q.sec?`남은 시간 ${Math.max(0,Math.ceil(q.sec-av.at))}초`:AGP[q.t].left(),x=a+'|'+b;if(av.hx===x)return;av.hx=x;av.h.replaceChildren(el('b','',a),el('span','',b))}
function avStart(){if(av.st==='play'||av.st==='end'&&performance.now()-av.et<600)return;Object.assign(av,{st:'play',s:0,at:0,fx:[],out:0});avK.clear();AGP[av.q.t].init();avUI();av.cv.focus({preventScroll:true})}
function avEnd(){if(av.st!=='play')return;const k=av.k,p=arcPay(k,av.s);const pal=!av.out&&(G.room==='st'?sgPal():someF(()=>F.room===G.room)); // out: 도중에 그만둠
  av.pal=!!p&&!!pal;av.cl=!av.out&&av.q.t==='run'&&!av.hits&&av.s>=60;av.won=p+(av.cl?3:0)+(av.pal?1:0);av.rec=av.s>arcBest(k);av.st='end';av.et=performance.now();if(av.rec){const A=Array.isArray(G.arc)?G.arc:[];G.arc=Array.from({length:8},(_,i)=>num(A[i],0,999,0)|0);G.arc[arcAt(k)]=av.s}G.won+=av.won;if(pal)nearUp(1);if(!av.out)feel(av.q.t==='stoke'?9:3,6);if(av.won){ding();log(`${av.q.n}에서 ${av.s}${av.q.u}. 은화 ${av.won}닢을 받았다.`)}save();avUI();renderUI();$('pB').querySelector('.go')?.focus({preventScroll:true})}
function avLoop(t){if(panel?.t!=='arc'||!av?.cv?.isConnected){if(av)av.run=0;return}const dt=Math.min(.05,(t-(av.t0||t))/1000);av.t0=t;const Q=AGP[av.q.t],g=av.cv.getContext('2d');
  if(av.st==='play'){av.at+=dt;Q.step(dt);if(av.q.sec&&av.at>=av.q.sec)avEnd()}
  g.setTransform(3,0,0,3,0,0);g.imageSmoothingEnabled=false;Q.draw(g,t,av.st==='play');
  av.fx=av.fx.filter(f=>(f.a+=dt)<.8);for(const f of av.fx){g.globalAlpha=1-f.a/.8;for(let i=0;i<6;i++){const a=i*TAU/6+f.x;px(g,f.x+Math.cos(a)*(4+f.a*24),f.y+Math.sin(a)*(4+f.a*18),2,2,f.c)}if(f.t){g.font='bold 9px Galmuri11,sans-serif';g.textAlign='center';g.fillStyle='#1a1530';g.fillText(f.t,f.x+.7,f.y-7-f.a*14+.7);g.fillStyle=f.c;g.fillText(f.t,f.x,f.y-7-f.a*14)}g.globalAlpha=1}
  avHud();requestAnimationFrame(avLoop)}
addEventListener('keyup',e=>avK.delete(KEYM[e.code]));addEventListener('blur',()=>avK.clear());
const avGood=(x,y,n,c='#fff2b8')=>{av.s+=n;av.fx.push({x,y,c,a:0,t:'+'+n});bell(hz(SCALE[Math.min(7,av.s%8)]+12),0,.08,.5)},avBad=(x,y,t)=>{av.fx.push({x,y,c:'#c9bfe0',a:0,t});bell(hz(-5),0,.07,.4)};
const avMove=dt=>{const h=(avK.has('right')|0)-(avK.has('left')|0),v=(avK.has('down')|0)-(avK.has('up')|0);if(h||v){av.mx=clamp(av.mx+h*dt*150,6,SPW-6);av.my=clamp(av.my+v*dt*130,20,SPH-8)}};
/* 바뀌지 않는 배경은 한 번만 그린다 */
const avBg={},avBack=(k,fn)=>avBg[k]||=(()=>{const c=mkc(SPW,SPH);fn(c.getContext('2d'),rng(k.length*31+7));return c})();
const ell=(g,x,y,rx,ry,c)=>{for(let j=-ry;j<=ry;j++){const w=Math.sqrt(Math.max(0,1-(j/(ry+.4))**2))*rx;px(g,x-w,y+j,w*2+1,1,c)}};

const CRR=[28,18,9],CRC=['#e8505f','#4a8fd0','#ffd36b'];
const crStone=(g,x,y,c)=>{ell(g,x,y+2,6,4,'rgba(60,90,130,.35)');ell(g,x,y,6,5,'#5a6478');ell(g,x,y-1,6,4,'#a9b4c8');ell(g,x,y-2,4,2,c);px(g,x-2,y-4,5,2,mix(c,'#000000',.25));px(g,x-2,y-4,4,1,mix(c,'#ffffff',.4))};
/* 꼬마 별: 볼이 발그레한 별에 짧은 다리. run 달리는 걸음, spin 공중제비 */
const STR=['.......kk.......','......kyyk......','......kyyk......','.....kywyyk.....','kkkkkkywyyykkkkk','kywwyyyyyyyyyyok','.kywyyyyyyyyyok.','..kyyyyyyyyyok..','...kyyyyyyyyk...','...kyyyyyyyok...','..kyyyyyyyyyok..','..kyyyyooyyyok..','.kyyyookkooyyok.','.kyookk..kkooyk.','.kkkk......kkkk.'],STRC={k:'#8a5a1c',y:'#ffd84f',w:'#fff6c0',o:'#f0a83a'};
const strRun=(g,x,y,t,o={})=>{g.save();g.translate(Math.round(x),Math.round(y)-9);if(o.spin)g.rotate(o.spin*TAU);const f=o.air?-1:Math.floor(t/90)%4;if(!o.spin)for(const [i,s] of [[0,-4],[2,2]]){const q=f<0?(i?1:-1):[2,0,-2,0][(f+i)%4],u=f<0?-1:(f+i)%4===3?-2:0;px(g,s+q,4+u,3,4,'#8a5a1c');px(g,s+q,7+u,4,2,'#e8505f')}
  STR.forEach((r,j)=>[...r].forEach((c,i)=>{if(STRC[c])px(g,i-8,j-10,1,1,STRC[c])}));if(o.hurt){for(const a of [-3,2]){px(g,a,-3,2,1,'#3a2418')}px(g,-1,0,2,2,'#3a2418')}else{px(g,-3,-4,2,3,'#3a2418');px(g,2,-4,2,3,'#3a2418');px(g,-3,-4,1,1,'#ffffff');px(g,2,-4,1,1,'#ffffff');px(g,-1,-1,2,1,'#c0503a')}px(g,-5,-1,2,1,'#ff9a8a');px(g,4,-1,2,1,'#ff9a8a');g.restore()};
const RNY=114,RNX=52; // 땅 높이와 별의 가로 자리
const bee_=(g,x,y,t,hurt)=>{const w=Math.floor(t/50)%2;g.globalAlpha=.85;ell(g,x-2,y-7-w*2,3,4-w,'#e8f6ff');ell(g,x+3,y-7-w,3,4-w,'#ffffff');g.globalAlpha=1;ell(g,x,y,8,6,'#5a3b1a');ell(g,x,y,7,5,'#ffcf4a');px(g,x-4,y-4,2,9,'#5a3b1a');px(g,x,y-5,2,11,'#5a3b1a');px(g,x-6,y-2,1,3,'#fff0a8');px(g,x-10,y,3,1,'#5a3b1a');if(hurt){px(g,x+3,y-1,3,1,'#2a2030')}else{px(g,x+4,y-2,2,3,'#2a2030');px(g,x+4,y-2,1,1,'#ffffff')}px(g,x+3,y+2,2,1,'#ff9db0');px(g,x+5,y-8,1,3,'#5a3b1a');px(g,x+6,y-9,2,2,'#5a3b1a')};
const flw_=(g,x,y,c,t)=>{const b=Math.sin(t/260+x*.05)*1;for(const [a,d] of [[0,-4],[4,-1],[2,4],[-2,4],[-4,-1]])ell(g,x+a,y+d+b,2,2,c);ell(g,x,y+b,2,2,'#ffe07a');px(g,x-1,y-1+b,1,1,'#ffffff')};

const AGP={
  /* 눈꽃: 돌을 밀어 과녁에 세우기 */
  curl:{init(){av.cx=160+Math.random()*44;av.cy=54+Math.random()*32;av.S=[];av.ph='aim';av.i=0;av.w=0;av.p0=av.at},left:()=>`남은 돌 ${Math.max(0,4-av.i)}개`,
    ang(){return Math.sin((av.at-av.p0)*2)*.44},pow(){const q=(av.at-av.p0)*.95%2;return q>1?2-q:q},tap(){this.key()},
    key(){if(av.ph==='aim'){av.an=this.ang();av.ph='pow';av.p0=av.at;bell(hz(7),0,.06,.2)}else if(av.ph==='pow'){const v=95+this.pow()*95;av.S.push({x:24,y:70,vx:Math.cos(av.an)*v,vy:Math.sin(av.an)*v,c:av.i%2?'#ffd36b':'#e8505f'});av.i++;av.ph='go';bell(hz(-4),0,.08,.6)}},
    sum(){return av.S.reduce((n,s)=>{const d=Math.hypot(s.x-av.cx,s.y-av.cy);return n+(d<CRR[2]+2?3:d<CRR[1]+2?2:d<CRR[0]+2?1:0)},0)},
    step(dt){if(av.ph==='end'){if((av.w-=dt)<=0)avEnd();return}if(av.ph!=='go')return;const mv=this.phys(dt),n=this.sum();if(!mv||!av.S.some(s=>s.vx||s.vy)){if(n>av.s)avGood(av.cx,av.cy,n-av.s);else if(n<av.s||av.s===n)bell(hz(-3),0,.05,.3);av.s=n;if(av.i>=4){av.ph='end';av.w=.8}else{av.ph='aim';av.p0=av.at}}},
    phys(dt){let mv=0;for(let n=0;n<3;n++){const h=dt/3;for(const s of av.S){const v=Math.hypot(s.vx,s.vy);if(!v)continue;const k=Math.max(0,v-60*h)/v;s.vx*=k;s.vy*=k;s.x+=s.vx*h;s.y+=s.vy*h;mv=1}
        for(let i=0;i<av.S.length;i++)for(let j=0;j<i;j++){const a=av.S[i],b=av.S[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1;if(d>=12)continue;const x=dx/d,y=dy/d,p=(a.vx-b.vx)*x+(a.vy-b.vy)*y;a.x-=x*(12-d)/2;a.y-=y*(12-d)/2;b.x+=x*(12-d)/2;b.y+=y*(12-d)/2;if(p>0){a.vx-=p*x*.95;a.vy-=p*y*.95;b.vx+=p*x*.95;b.vy+=p*y*.95;if(p>8)clack(.3)}}}
      av.S=av.S.filter(s=>s.x<246&&s.y>8&&s.y<132);return mv},
    draw(g,t,p){g.drawImage(avBack('curl',(g,r)=>{px(g,0,0,240,140,'#e6ebf5');for(let i=0;i<26;i++)px(g,r()*240,r()<.5?r()*7:133+r()*6,6,1,'#c9d5ea');px(g,0,8,240,124,'#8fb4d4');px(g,0,10,240,120,'#cfe6f6');for(let i=0;i<70;i++)px(g,r()*240,12+r()*116,6+r()*18,1,r()<.5?'#e4f2fc':'#bcd8ee');px(g,38,10,2,120,'#e8505f');px(g,0,10,240,1,'#ffffff')}),0,0);
      const at=p||av.st==='end'||cu?.res,x=at?av.cx:182,y=at?av.cy:70;CRR.forEach((r,i)=>ell(g,x,y,r,r,i%2?'#f4fafe':i?CRC[0]:CRC[1]));ell(g,x,y,3,3,'#ffffff');
      if(cu)return cuBoard(g,t);sgMe(g,14,p&&av.ph==='go'?92:90,1,t);if(p&&av.i<4&&av.ph!=='go'){const a=av.ph==='aim'?this.ang():av.an;for(let i=1;i<9;i++)px(g,24+Math.cos(a)*i*9,70+Math.sin(a)*i*9,3,2,i%2?'#e8505f':'#ffffff');crStone(g,24,70,av.i%2?'#ffd36b':'#e8505f')}
      if(!p&&av.st==='ready')crStone(g,176,64,'#e8505f'),crStone(g,150,82,'#ffd36b');else for(const s of [...av.S||[]].sort((a,b)=>a.y-b.y))crStone(g,s.x,s.y,s.c);
      if(p&&av.ph==='pow')this.bar(g)},
    bar(g){px(g,50,118,124,12,'#17224a');for(let i=0;i<120;i++)px(g,52+i,120,1,8,mix('#8fd8ff','#e8505f',i/120));const q=this.pow();px(g,52+q*118-1,116,3,16,'#ffffff');px(g,52+q*118,117,1,14,'#17224a')}},
  /* 등불: 움직이는 과녁 쏘기 */
  gal:{Y:[42,72,102],init(){av.L=[];av.nx=[0,.3,.6];av.cd=0;av.sh=0;av.S=[]},
    step(dt){avMove(dt);av.cd=Math.max(0,av.cd-dt);av.sh=Math.max(0,av.sh-dt);for(let r=0;r<3;r++)if((av.nx[r]-=dt)<0){av.nx[r]=[1.25,1,.9][r]*(.8+Math.random()*.5);const d=r%2?-1:1,g=Math.random()<.08;av.L.push({r,x:d>0?-12:252,v:d*([62,46,34][r]+av.at*.7),k:R(3),g,h:0})}
      for(const l of av.L){l.x+=l.v*dt;if(l.h)l.h+=dt}av.L=av.L.filter(l=>l.x>-16&&l.x<256&&l.h<.35)},
    tap(x,y){if(av.cd)return;av.cd=.38;av.sh=.12;clack(.35);let b=null,m=13;for(const l of av.L){if(l.h)continue;const d=Math.hypot(l.x-x,(this.Y[l.r]-9-y)*.9);if(d<m){m=d;b=l}}if(!b){av.fx.push({x,y,c:'#8a7a9c',a:.45});return}b.h=.01;avGood(b.x,this.Y[b.r]-12,b.g?5:3-b.r,b.g?'#ffd75e':'#ffcf87')},key(){this.tap(av.mx,av.my)},
    toy(g,x,y,l){const c=l.g?['#ffd75e','#fff3b0','#d89a2c']:[['#e8505f','#ff9aa0','#a82c40'],['#f3ecdc','#ffffff','#c9b8a4'],['#5fae8c','#a8e0c0','#37745c']][l.k];g.save();g.translate(Math.round(x),Math.round(y));if(l.h)g.scale(1,Math.max(.15,1-l.h*3));
      px(g,-1,-3,3,4,'#8a5c3c');if(l.k===0||l.g){ell(g,0,-11,8,7,c[2]);ell(g,0,-12,7,6,c[0]);for(const a of [-4,0,4])px(g,a,-17,1,11,c[2]);px(g,-4,-16,3,2,c[1]);px(g,-3,-20,7,2,'#4a3226');px(g,-3,-6,7,2,'#4a3226')}
      else if(l.k===1){for(const s of [-5,5]){ell(g,s,-18,2,3,c[0]);px(g,s,-18,1,2,'#f28aa0')}ell(g,0,-11,8,7,c[2]);ell(g,0,-12,7,6,c[0]);px(g,-4,-13,2,2,'#c43a4c');px(g,3,-13,2,2,'#c43a4c');px(g,0,-10,1,1,'#2a2030');px(g,-6,-10,2,1,'#e8505f');px(g,5,-10,2,1,'#e8505f')}
      else{ell(g,-5,-17,2,2,c[2]);ell(g,5,-17,2,2,c[2]);ell(g,0,-10,8,8,c[2]);ell(g,0,-11,7,7,c[0]);ell(g,0,-7,4,3,c[1]);px(g,-3,-13,2,2,'#1c1828');px(g,2,-13,2,2,'#1c1828');px(g,0,-10,1,1,'#1c1828')}g.restore()},
    draw(g,t,p){g.drawImage(avBack('gall',(g,r)=>{px(g,0,0,240,140,'#3a2438');for(let x=0;x<240;x+=12)px(g,x,14,6,96,'#432a42');for(let i=0;i<20;i++){px(g,i*12,0,12,12,i%2?'#f3ecdc':'#c8763a');ell(g,i*12+6,12,5,3,i%2?'#f3ecdc':'#c8763a')}for(const y of [42,72,102]){px(g,0,y+1,240,5,'#7a5136');px(g,0,y+1,240,1,'#c69a63');px(g,0,y+6,240,2,'#2a1a2a')}px(g,0,122,240,18,'#8a5c3c');px(g,0,122,240,2,'#d8a86a');for(let i=0;i<9;i++)px(g,i*28+r()*8,128+r()*8,12,1,'#6b4630')}),0,0);
      for(const x of [18,222]){glow(g,x,24,26,'#ffb45c',.4+Math.sin(t/300+x)*.05);ell(g,x,24,5,6,'#ffcf87');px(g,x-3,17,7,2,'#4a3226');px(g,x-3,30,7,2,'#4a3226')}
      const L=p||av.st==='end'?av.L:[{r:0,x:70,k:0,h:0},{r:0,x:170,k:1,h:0,g:1},{r:1,x:50,k:2,h:0},{r:1,x:196,k:1,h:0},{r:2,x:84,k:1,h:0},{r:2,x:160,k:0,h:0}];for(const l of L)this.toy(g,l.x,this.Y[l.r]+1,l);
      const X=p?av.mx:120,Y=p?av.my:74,a=Math.atan2(Y-150,X-120);g.save();g.translate(120,146+(av.sh?3:0));g.rotate(a);px(g,-6,-5,26,10,'#6b4630');px(g,-6,-5,26,2,'#a6764f');px(g,20,-3,20,6,'#3a4058');px(g,20,-3,20,1,'#7c86a4');if(av.sh)ell(g,45,0,5,4,'#fff2b8');g.restore();
      if(p){for(const [x,y,w,h] of [[-9,-1,6,2],[4,-1,6,2],[-1,-9,2,6],[-1,4,2,6]]){px(g,X+x-1,Y+y-1,w+2,h+2,'#1a1530');px(g,X+x,Y+y,w,h,av.cd?'#b8a8c8':'#ffffff')}px(g,X-1,Y-1,2,2,'#e8505f')}}},
  /* 바다: 꽃게 두드리기 */
  crab:{at_:i=>[60+i%3*60,52+(i/3|0)*36],init(){av.H=Array(9).fill(null);av.nx=.2;av.c=4;av.hm=0;av.hx_=4},
    step(dt){av.hm=Math.max(0,av.hm-dt);for(let i=0;i<9;i++){const h=av.H[i];if(h&&(h.a+=dt)>h.L)av.H[i]=null}if((av.nx-=dt)<0){av.nx=.6-av.at*.009+Math.random()*.12;const E=[...av.H.keys()].filter(i=>!av.H[i]);if(E.length>4){const q=Math.random();av.H[E[R(E.length)]]={a:0,L:1.35-av.at*.02,k:q<.08?2:q<.26?1:0}}}},
    hit(i){if(av.hm>.1)return;av.hm=.2;av.hx_=i;const h=av.H[i],[x,y]=this.at_(i);if(!h||h.b){clack(.15);return}h.b=1;h.L=h.a+.28;if(h.k===1){av.s=Math.max(0,av.s-1);avBad(x,y-8,'쿨쿨…')}else{clack(.5);avGood(x,y-8,h.k?3:1,h.k?'#ffd75e':'#ffd0a8')}},
    tap(x,y){let b=-1,m=26;for(let i=0;i<9;i++){const [a,d]=this.at_(i),q=Math.hypot(a-x,d-6-y);if(q<m){m=q;b=i}}if(b>=0){av.c=b;this.hit(b)}},key(){this.hit(av.c)},num(n){av.c=n-1;this.hit(n-1)},
    dir(d){const x=av.c%3,y=av.c/3|0;av.c=(d==='left'?Math.max(0,x-1):d==='right'?Math.min(2,x+1):x)+3*(d==='up'?Math.max(0,y-1):d==='down'?Math.min(2,y+1):y)},
    draw(g,t,p){g.drawImage(avBack('crab',(g,r)=>{px(g,0,0,240,22,'#4f8fb8');for(let i=0;i<16;i++)px(g,r()*230,3+r()*14,8,1,'#9fd0dc');px(g,0,20,240,3,'#ffffff');px(g,0,23,240,117,'#ead0a0');for(let i=0;i<120;i++)px(g,r()*240,25+r()*114,3,1,r()<.5?'#ceae7c':'#f6e4bf');for(let i=0;i<9;i++){const x=60+i%3*60,y=52+(i/3|0)*36;ell(g,x,y+3,21,8,'#d6b27c');ell(g,x,y+2,18,6,'#7d5a3c');ell(g,x,y+3,16,4,'#4a3226')}for(const [x,y] of [[14,40],[222,60],[18,118],[226,126]]){ell(g,x,y,4,3,'#f2b8c4');px(g,x-2,y-2,1,4,'#d98a9c');px(g,x+1,y-2,1,4,'#d98a9c')}}),0,0);
      const H=p||av.st==='end'?av.H:[{k:0,a:.4,L:2},null,null,null,{k:2,a:.4,L:2},null,{k:1,a:.4,L:2},null,{k:0,a:.4,L:2}];
      for(let i=0;i<9;i++){const h=H[i],[x,y]=this.at_(i);if(p&&av.c===i){for(const s of [-1,1]){px(g,x+s*20-1,y-3,3,2,'#e8505f');px(g,x+s*20-1,y+7,3,2,'#e8505f')}}if(!h)continue;const u=Math.min(1,h.a/.14,(h.L-h.a)/.14),up=h.b?9:Math.max(0,u)*18,c=h.k===2?['#ffd75e','#fff3b0','#c98a2c']:['#e8644a','#ffa184','#a83a30'];g.save();g.beginPath();g.rect(x-24,y-32,48,37);g.clip();const Y=y+14-up;
        if(h.k===1){ell(g,x,Y-5,12,8,'#b8708c');ell(g,x,Y-6,11,7,'#f2b8c4');for(const a of [-6,-2,2,6])px(g,x+a,Y-12+Math.abs(a)/2,1,11-Math.abs(a)/2,'#d98a9c');px(g,x-5,Y-3,3,1,'#5a3b46');px(g,x+3,Y-3,3,1,'#5a3b46');if(!h.b){g.fillStyle='#ffffff';g.font='bold 7px Galmuri11,sans-serif';g.textAlign='left';g.fillText('z',x+11,Y-12-Math.sin(t/300)*2)}}
        else{for(const s of [-1,1]){px(g,x+s*13-1,Y-10,3,7,c[2]);ell(g,x+s*14,Y-13-(h.b?0:Math.sin(t/110+i)*1.5),4,4,c[2]);ell(g,x+s*14,Y-14-(h.b?0:Math.sin(t/110+i)*1.5),3,3,c[0]);px(g,x+s*14,Y-18,1,4,c[2]);px(g,x+s*4,Y-15,1,5,c[2]);ell(g,x+s*4,Y-16,2,2,'#ffffff');px(g,x+s*4-(h.b?1:0),Y-16,h.b?3:2,h.b?1:2,'#2a1a20')}ell(g,x,Y-5,11,8,c[2]);ell(g,x,Y-6,10,7,c[0]);px(g,x-6,Y-11,6,2,c[1]);px(g,x-2,Y-5,1,1,'#5a2020');px(g,x+2,Y-5,1,1,'#5a2020');px(g,x-1,Y-4,3,1,'#5a2020');px(g,x-7,Y-6,2,1,'#ffb0a8');px(g,x+6,Y-6,2,1,'#ffb0a8')}
        g.restore();ell(g,x,y+7,15,1,'#d6b27c')}
      if(p){const [x,y]=this.at_(av.hm?av.hx_:av.c),d=av.hm>.08;g.save();g.translate(x+(d?6:20),y-(d?16:30));g.rotate(d?-.5:.35);px(g,-1,2,4,24,'#8a5c3c');px(g,-1,2,1,24,'#c69a63');px(g,-10,-7,22,12,'#a82c40');px(g,-9,-6,20,10,'#e8505f');px(g,-9,-6,20,2,'#ff9aa0');px(g,-10,-7,3,12,'#f3ecdc');px(g,9,-7,3,12,'#f3ecdc');g.restore()}}},
  /* 별숲: 달리면서 뛰어넘고 별 먹기. L 먹을 것, O 장애물(m 버섯, s 그루터기, t 큰 버섯, w 올빼미, p 구멍), F 나뭇잎 발판 */
  run:{init(){Object.assign(av,{y:RNY,v:0,j:0,sp:0,hu:0,d:0,nx:250,L:[],O:[],F:[],lk:'',dst:[],cb:0,hits:0,buf:0,up:0,B:[]})},V:()=>126+av.at*3,mul:()=>av.cb>=60?3:av.cb>=20?2:1,
    star(x,y,m){av.L.push({x,y,m:m||0})},arc(x,w,h,n,b=RNY-14){const m=Math.random()<.3?n>>1:-1;for(let i=0;i<n;i++){const u=i/(n-1);this.star(x+(u-.5)*w,b-Math.sin(u*Math.PI)*h,i===m)}},
    // 한 토막씩 이어 붙인다. 처음 몇 초는 쉬운 것만 나온다
    chunk(x,k){const K=av.at<3?['row','m','m']:av.at<7?['m','s','p','leaf','bat','mm']:['m','s','t','w','p','leaf','two','stair','mm','bat','bat','bat2','bat2'];if(!k)do k=K[R(K.length)];while(k===av.lk&&k!=='m');av.lk=k;
      // 한 번 뛰면 V*.62만큼 난다. 토막 뒤를 비워 내려앉을 틈을 주는데, 처음에는 넉넉하고 갈수록 좁아져 끝에는 내려앉자마자 다시 뛰어야 한다, 그 자리에 바닥 별을 깐다
      const V=this.V(),g=V*(.46-Math.min(1,av.at/16)*.18),E=(w,q=1)=>{const n=Math.round(g*q/22);for(let i=0;i<n;i++)this.star(x+w+8+i*17,RNY-12);return w+g*q};
      if(k==='row'){for(let i=0;i<5;i++)this.star(x+i*15,RNY-12);return 96}
      if(k==='m'||k==='s'){av.O.push({k,x:x+44});this.arc(x+44,66,31,5);return E(84)}
      if(k==='mm'){av.O.push({k:'m',x:x+40},{k:'m',x:x+64});this.arc(x+52,84,34,6);return E(106)}
      // 박쥐 두 마리: 낮은 것 둘을 이어 넘거나, 낮은 것을 넘고 바로 내려앉아 높은 것을 지나 보낸다
      if(k==='bat2'){const hi=Math.random()<.45,c=V*.46,D=V*(hi?.56:.74);av.O.push({k:'b',x:x+c,lo:1},{k:'b',x:x+c+D,lo:!hi});this.arc(x+c,70,31,5);if(!hi)this.arc(x+c+D,70,31,5);return E(c+D+(hi?20:30),hi?.7:1)}
      if(k==='bat'){const lo=Math.random()<.6,c=V*(lo?.5:.36);av.O.push({k:'b',x:x+c,lo});if(lo)this.arc(x+c,70,31,5);else for(let i=0;i<4;i++)this.star(x+c-26+i*17,RNY-12,i===2&&Math.random()<.3);return E(c+(lo?30:20),lo?1:.6)}
      if(k==='t'){av.O.push({k,x:x+52});this.arc(x+52,92,52,6);return E(116,1.25)}
      if(k==='p'){av.O.push({k,x:x+48});this.arc(x+48,66,31,5);return E(90)}
      if(k==='w'){av.O.push({k,x:x+50});for(let i=0;i<5;i++)this.star(x+20+i*15,RNY-10,i===2&&Math.random()<.25);return E(98)}
      if(k==='two'){const D=V*(.96-Math.min(1,av.at/16)*.22);av.O.push({k:'m',x:x+40},{k:'s',x:x+40+D});this.arc(x+40,64,31,4);this.arc(x+40+D,64,31,4);return E(80+D)}
      if(k==='leaf'){av.F.push({x:x+30,y:RNY-32,w:74});av.O.push({k:'m',x:x+78});for(let i=0;i<5;i++)this.star(x+38+i*15,RNY-46,i===4&&Math.random()<.4);return E(140)}
      av.F.push({x:x+24,y:RNY-28,w:46},{x:x+92,y:RNY-54,w:52});av.O.push({k:'s',x:x+118});for(let i=0;i<3;i++)this.star(x+33+i*14,RNY-42);for(let i=0;i<4;i++)this.star(x+98+i*13,RNY-68,i===3);return E(196)},
    key(){if(av.hu>.85)return;if(av.j>1){av.buf=.14;return}av.buf=0;av.v=av.j?-208:-224;av.j++;av.gr=0;av.sp=av.j>1?.001:0;bell(hz(av.j>1?16:11),0,.05,.14);for(let i=0;i<4;i++)av.dst.push({x:RNX-4+i*3,y:av.y,a:0})},tap(){this.key()},dir(d){if(d==='up')this.key()},
    ouch(t){if(av.hu)return;av.hu=1.1;av.cb=0;av.hits++;const n=Math.min(10,av.s);av.s-=n;for(let i=0;i<n;i++)av.dst.push({x:RNX+i*6-6,y:av.y-16,a:0,s:1});avBad(RNX+4,av.y-14,n?'-'+n:t);clack(.6)},
    step(dt){const V=this.V(),dx=V*dt,o0=av.y;av.d+=dx;av.nx-=dx;while(av.nx<256)av.nx+=this.chunk(av.nx);for(const A of [av.L,av.O,av.F,av.dst])for(const q of A)q.x-=dx;av.dst=av.dst.filter(q=>(q.a+=dt)<.5);av.hu=Math.max(0,av.hu-dt);if(av.sp)av.sp=av.sp+dt*2.6>=1?0:av.sp+dt*2.6;
      av.v+=720*dt;av.buf=Math.max(0,av.buf-dt);av.up=Math.max(0,av.up-dt);av.y+=av.v*dt;const pit=av.O.find(o=>o.k==='p'&&Math.abs(o.x-RNX)<11);let fl=pit&&!av.hu?999:RNY;if(av.v>=0)for(const f of av.F)if(RNX>f.x-5&&RNX<f.x+f.w+5&&o0<=f.y+1&&av.y>=f.y)fl=Math.min(fl,f.y);
      if(av.y>=fl){av.y=fl;av.v=0;av.j=0;av.sp=0;av.gr=1}else{if(av.gr&&av.v>40){av.gr=0;av.j=Math.max(av.j,1)}if(av.y>RNY+12){this.ouch('풍덩!');av.y=RNY-2;av.v=-234;av.j=1}}if(av.gr&&av.buf>0)this.key();
      for(const o of av.O){if(o.k==='p'||o.k==='b'||av.hu)continue;const h={m:12,s:15,t:29}[o.k],w={m:9,s:10,t:9}[o.k];if(o.k==='w'?Math.abs(o.x-RNX)<14&&av.y-16<RNY-24&&av.y>RNY-46:Math.abs(o.x-RNX)<w+4&&av.y>RNY-h+3)this.ouch('콩!')}
      // 박쥐는 땅보다 빨리 날아온다. 토막에 넣어 둔 표시(k:'b')가 별에게 닿는 때에 맞춰 화면 끝에서 띄운다. 낮은 박쥐는 뛰어넘고, 높은 박쥐는 뛰지 말고 지나 보낸다
      for(const o of av.O)if(o.k==='b'&&!o.go&&(o.x-RNX)/V<=210/(V+50)){o.go=1;av.B.push({x:262,y:RNY-(o.lo?11:43),lo:o.lo,p:Math.random()*6});bell(hz(26),0,.035,.08);bell(hz(29),.09,.035,.08)}
      for(const b of av.B){b.x-=(V+50)*dt;b.Y=b.y+Math.sin(av.at*9+b.p)*2;if(!av.hu&&Math.abs(b.x-RNX)<12&&b.Y+5>av.y-15&&b.Y-5<av.y-2)this.ouch('파닥!')}av.B=av.B.filter(b=>b.x>-20);
      av.L=av.L.filter(l=>{if(Math.abs(l.x-RNX)<13&&Math.abs(l.y-(av.y-9))<14){const m=this.mul();av.cb++;avGood(l.x,l.y,(l.m?5:1)*this.mul(),l.m?'#fff6c0':'#ffe58a');if(this.mul()>m){av.up=1.4;[0,4,7].forEach((q,i)=>bell(hz(12+q),i*.06,.07))}return false}return l.x>-10});av.O=av.O.filter(o=>o.x>-30);av.F=av.F.filter(f=>f.x+f.w>-10)},
    draw(g,t,p){const live=p||av.st==='end',d=live?av.d||0:t/24;g.drawImage(avBack('night',(g,r)=>{for(let y=0;y<140;y++)px(g,0,y,240,1,mix('#141a45','#4a4a86',y/120));for(let i=0;i<60;i++)px(g,r()*240,r()*84,1,1,r()<.3?'#ffffff':'#8f9ad8');ell(g,198,26,13,13,'#f6e6a8');ell(g,197,25,12,12,'#fff6d0');ell(g,203,22,3,2,'#ecd890');ell(g,193,30,2,2,'#ecd890')}),0,0);
      const lay=(q,n,fn)=>{const W=n*Math.ceil(300/n),s=d*q%W;for(let i=0;i<W/n;i++)fn(((i*n-s)%W+W)%W-30,i)};
      lay(.18,44,(x,i)=>{const h=34+i*17%22;for(let j=0;j<h;j+=2)px(g,x+20-j*.34,112-h+j,j*.68+1,2,'#2a3268')});lay(.42,38,(x,i)=>{const h=26+i*13%18;px(g,x+14,96,4,20,'#1f2b4a');if(i%2){ell(g,x+16,116-h,11,9,'#24405a');ell(g,x+12,112-h,6,4,'#2f5468')}else for(let j=0;j<h;j+=2)px(g,x+16-j*.36,106-h+j,j*.72+1,2,'#24405a')});
      px(g,0,RNY,240,26,'#2c4a3e');px(g,0,RNY,240,3,'#7fc08a');px(g,0,RNY+3,240,2,'#4a8a64');lay(1,20,(x,i)=>{px(g,x,RNY+8+i*5%12,7,2,'#3c6450');px(g,x+9,RNY-2,1,3,'#7fc08a');px(g,x+11,RNY-3,1,4,'#a6dca0');if(i%4===1){px(g,x+4,RNY-3,3,2,'#f2b8c4');px(g,x+5,RNY-1,1,2,'#7fc08a')}});
      const O=live?av.O:[{k:'m',x:112},{k:'w',x:176}],L=live?av.L:[0,1,2,3,4].map(i=>({x:80+i*16,y:RNY-14-Math.sin(i/4*Math.PI)*32,m:i===2})),F=live?av.F:[];
      for(const o of O){if(o.k==='b')continue;const x=Math.round(o.x),y=RNY;if(o.k==='p'){px(g,x-15,y,30,26,'#141a38');px(g,x-17,y,3,26,'#1f3a34');px(g,x+14,y,3,26,'#4a8a64');px(g,x-15,y,30,2,'#0c1026');for(let i=0;i<3;i++)px(g,x-9+i*8,y+10+Math.sin(t/300+i)*3,2,2,'#5a6ab0')}
        else if(o.k==='s'){px(g,x-9,y-14,18,15,'#4a3226');px(g,x-8,y-13,16,14,'#8a5c3c');px(g,x-8,y-13,4,14,'#a6764f');px(g,x+1,y-9,2,8,'#6b4630');ell(g,x,y-14,9,3,'#4a3226');ell(g,x,y-14,8,2,'#e3bd86');ell(g,x,y-14,4,1,'#b98457');px(g,x-11,y-2,4,3,'#6b4630');px(g,x+7,y-2,4,3,'#6b4630')}
        else if(o.k==='w'){const Y=y-34+Math.sin(t/220)*2,f=Math.floor(t/130)%2;for(const s of [-1,1]){px(g,x+(s<0?-15:8),Y-(f?6:0),8,5,'#6b5a8a');px(g,x+(s<0?-17:12),Y-(f?9:-3),6,4,'#8f7ab0')}ell(g,x,Y,8,8,'#4a3d68');ell(g,x,Y-1,7,7,'#8f7ab0');px(g,x-7,Y-10,3,4,'#8f7ab0');px(g,x+5,Y-10,3,4,'#8f7ab0');for(const s of [-3,3]){ell(g,x+s,Y-2,2,2,'#fff6c0');px(g,x+s,Y-2,1,2,'#2a2030')}px(g,x-1,Y+1,2,2,'#f0a83a');px(g,x-3,Y+4,7,2,'#c8b4ec')}
        else{const b=o.k==='t',h=b?28:12,c=b?['#6a4ab0','#a88ae8','#4a3288']:['#e8505f','#ff9aa0','#a82c40'];px(g,x-3,y-h+4,7,h-3,'#d8c8a8');px(g,x-3,y-h+4,2,h-3,'#fff0d8');for(let j=0;j<8;j++){const w=Math.sqrt(1-((8-j)/9)**2)*(b?11:10);px(g,x-w-1,y-h-2+j,w*2+3,1,j>6?c[2]:c[0])}px(g,x-6,y-h,3,2,'#ffffff');px(g,x+1,y-h-1,3,2,'#ffffff');px(g,x+5,y-h+2,2,2,'#ffffff');if(b){px(g,x-2,y-h+13,1,2,'#5a4048');px(g,x+2,y-h+13,1,2,'#5a4048');px(g,x-1,y-h+16,3,1,'#5a4048')}}}
      for(const f of F){const x=Math.round(f.x),w=f.w;px(g,x+2,f.y,w-4,6,'#1f5a48');px(g,x,f.y+1,w,3,'#1f5a48');px(g,x+2,f.y,w-4,3,'#6fce8a');px(g,x+1,f.y+1,w-2,1,'#a8f0b0');for(let i=6;i<w-4;i+=9)px(g,x+i,f.y+3,1,2,'#3a8a64');px(g,x+w,f.y+1,4,2,'#3a8a64')}
      for(const b of live?av.B:[]){const x=Math.round(b.x),y=Math.round(b.Y??b.y),f=(t/90|0)%2;for(const s of [-1,1]){for(let i=0;i<9;i++){const h=5-Math.abs(i-4)*.6;px(g,x+s*(4+i),y+(f?-i*.7:i*.45)-3,1,h,i%4===3?'#3a1c4a':'#7a3f8c');px(g,x+s*(4+i),y+(f?-i*.7:i*.45)-4,1,1,'#2a1238')}}ell(g,x,y,6,6,'#2a1238');ell(g,x,y,5,5,'#9a5ab0');px(g,x-5,y-8,3,4,'#2a1238');px(g,x+3,y-8,3,4,'#2a1238');px(g,x-4,y-7,1,3,'#f0a0c0');px(g,x+4,y-7,1,3,'#f0a0c0');px(g,x-3,y-2,2,3,'#ffe58a');px(g,x+2,y-2,2,3,'#ffe58a');px(g,x-3,y-1,1,2,'#2a1238');px(g,x+2,y-1,1,2,'#2a1238');px(g,x-2,y+3,1,2,'#ffffff');px(g,x+2,y+3,1,2,'#ffffff')}
      for(const l of L){const y=l.y+Math.sin(t/240+l.x*.04)*1.4;if(l.m){glow(g,l.x,y,14,'#fff2b8',.5);ell(g,l.x,y,6,6,'#d8a83a');ell(g,l.x,y,5,5,'#fff0a8');ell(g,l.x+3,y-2,4,4,'#2f3870');px(g,l.x-3,y,1,1,'#8a5a1c')}else{px(g,l.x-1,y-4,3,9,'#c98a2c');px(g,l.x-4,y-1,9,3,'#c98a2c');px(g,l.x-2,y-2,5,5,'#ffd84f');px(g,l.x,y-4,1,9,'#ffe98a');px(g,l.x-4,y,9,1,'#ffe98a');px(g,l.x,y,1,1,'#ffffff')}}
      for(const q of live?av.dst:[]){g.globalAlpha=1-q.a*2;px(g,q.x-q.a*10,q.y-3-(q.s?Math.sin(q.a*6)*16:q.a*8),q.s?4:3,q.s?4:2,q.s?'#ffd84f':'#c8dcc0');g.globalAlpha=1}
      const y=live?av.y:RNY;if(y<RNY+14&&!(live&&av.hu&&av.hu<.85&&(t/70|0)%2)){ell(g,RNX,RNY+1,7,1,'rgba(10,20,30,.35)');for(let i=1;i<4;i++)px(g,RNX-10-i*5,y-9+Math.sin(t/90+i)*3,3-i*.6,3-i*.6,['','#ffe98a','#f0a83a','#c98ad8'][i]);strRun(g,RNX,y,t,{air:live&&!av.gr&&p,spin:live?av.sp:0,hurt:live&&av.hu>.7})}
      if(!live)return;const m=this.mul(),T=(s,x,y,z,c)=>{g.font=`bold ${z}px Galmuri11,sans-serif`;g.fillStyle='#1a1530';g.fillText(s,x+.7,y+.7);g.fillStyle=c;g.fillText(s,x,y)},c=['','#dfe6ff','#ffe58a','#ff9ad0'][m];g.textAlign='left';T(`${m}배`,7,15,9,c);px(g,7,19,52,4,'#141a38');px(g,8,20,50*(m>2?1:m>1?(av.cb-20)/40:av.cb/20),2,c);if(av.up>0){g.textAlign='center';T(`별 점수 ${m}배!`,120,40-(1.4-av.up)*6,12,c)}}},
  /* 벚꽃: 날갯짓으로 꿀 모으기 */
  bee:{init(){av.y=64;av.v=0;av.L=[];av.nx=.2;av.O=[];av.no=1.8;av.hu=0;av.fl=0},key(){av.v=-84;av.fl=.15;bell(hz(14),0,.02,.06)},tap(){this.key()},dir(d){if(d==='up')this.key()},
    step(dt){const V=68+av.at*.8;av.hu=Math.max(0,av.hu-dt);av.v=Math.min(130,av.v+235*dt);av.y+=av.v*dt;if(av.y<14){av.y=14;av.v=0}if(av.y>122){av.y=122;av.v=-70}
      if((av.no-=dt)<0){av.no=2.1;av.gy=clamp((av.gy||66)+(Math.random()-.5)*64,42,96);av.O.push({x:256,y:av.gy})}
      if((av.nx-=dt)<0){av.nx=.62;const o=av.O.at(-1),near=o&&o.x>200,y=near?o.y+(Math.random()-.5)*20:clamp((av.fy||64)+(Math.random()-.5)*56,24,112);av.fy=y;av.L.push({x:252,y,c:R(3)})}
      for(const l of av.L)l.x-=V*dt;for(const o of av.O)o.x-=V*dt;av.L=av.L.filter(l=>{if(Math.hypot(l.x-60,l.y-av.y)<13){avGood(l.x,l.y,1,'#ffe07a');return false}return l.x>-10});av.O=av.O.filter(o=>o.x>-20);
      if(!av.hu&&av.O.some(o=>Math.abs(o.x-60)<12&&Math.abs(av.y-o.y)>25)){av.hu=1.3;const n=Math.min(2,av.s);av.s-=n;avBad(60,av.y,n?'-'+n:'콩!');clack(.5)}},
    draw(g,t,p){g.drawImage(avBack('beeb',(g,r)=>{for(let y=0;y<140;y++)px(g,0,y,240,1,mix('#a8dcf0','#fdeaf0',y/120));for(const [x,y,w] of [[30,24,34],[120,16,44],[196,34,30]]){ell(g,x,y,w/2,5,'#ffffff');ell(g,x+6,y-4,w/4,4,'#ffffff')}for(let i=0;i<9;i++)ell(g,i*32,116+i%2*4,24,18,i%2?'#f3b8cc':'#f7c8d8');px(g,0,126,240,14,'#8fbf72');px(g,0,126,240,2,'#b8dc98')}),0,0);const s=p?av.at*70:t/40;for(let i=0;i<16;i++)px(g,((i*17-s)%256+256)%256-8,130+i%3*3,2,4,'#6fa056');
      const O=p||av.st==='end'?av.O:[{x:190,y:66}];for(const o of O){const x=o.x|0,a=o.y-34|0,b=o.y+34|0;px(g,x-5,0,10,a,'#6b4438');px(g,x-5,0,3,a,'#8f6250');for(let y=6;y<a-4;y+=11)px(g,x+1,y,3,2,'#4a2c26');ell(g,x,a-3,13,7,'#d8708f');ell(g,x-2,a-5,11,5,'#f7a8c0');px(g,x-7,a-7,4,2,'#ffe3ec');px(g,x-4,b,9,140-b,'#4f8a4a');px(g,x-4,b,2,140-b,'#7fb86a');ell(g,x,b+4,13,7,'#3f7a44');ell(g,x-1,b+2,11,5,'#6fae5c');px(g,x-6,b,3,2,'#a8d88a')}
      const L=p||av.st==='end'?av.L:[{x:104,y:60,c:0},{x:132,y:72,c:1},{x:220,y:58,c:2}];for(const l of L)flw_(g,l.x,l.y,['#ff9dbd','#ffffff','#c8a8f0'][l.c],t);
      const y=p?av.y:66+Math.sin(t/300)*4;if(!(p&&av.hu&&(t/80|0)%2))bee_(g,60,y|0,t,p&&av.hu>.8)}}};

/* ---------- 마을에 놓인 모습 ---------- */
DRAW.arc=(g,o,t)=>AOB[o.k](g,t);Object.assign(MC,{arc:'#ffd36b',obsv:'#b8c4f4'});
/* 컬링장은 바닥에 깔린 얼음판이라 사람보다 먼저 그리고, 뒤쪽 깃발만 따로 세운다 */
DRAW.arcf=g=>{g.translate(0,18);px(g,40,-20,2,22,'#6b4630');px(g,88,-20,2,22,'#6b4630');for(let i=0;i<12;i++){const y=-19+Math.sin(i/11*Math.PI)*5;px(g,42+i*4,y,3,4+(i%2),['#e8505f','#ffd36b','#4a8fd0'][i%3])}};
const AOB=[
  // 컬링장: 눈 둔덕을 두른 얼음판
  (g,t)=>{px(g,2,-1,126,42,'#b8c8e0');px(g,0,1,130,38,'#b8c8e0');px(g,3,0,124,38,'#ffffff');px(g,1,2,128,34,'#ffffff');px(g,5,4,120,30,'#8fb4d4');px(g,6,5,118,28,'#cfe6f6');for(let i=0;i<12;i++)px(g,10+i*37%104,8+i*11%23,9,1,i%2?'#eaf6ff':'#b4d2ea');px(g,24,5,1,28,'#e8505f');
    ell(g,100,19,13,12,'#4a8fd0');ell(g,100,19,9,8,'#f4fafe');ell(g,100,19,5,4,'#e8505f');px(g,99,18,3,2,'#ffffff');const m=(x,y,c)=>{ell(g,x,y+1,4,3,'#5a6478');ell(g,x,y,4,2,'#a9b4c8');px(g,x-2,y-2,5,2,c)};m(93,14,'#e8505f');m(66+Math.sin(t/1600)*4,22,'#ffd36b');m(14,12,'#e8505f');m(14,26,'#ffd36b')},
  // 사격장: 줄무늬 천막과 과녁 선반
  (g,t)=>{px(g,2,2,60,54,'#4a3226');px(g,5,6,54,32,'#3a2438');for(const [y,k] of [[21,0],[34,1]]){px(g,5,y,54,2,'#a6764f');for(let i=0;i<4;i++){const x=11+i*13+Math.sin(t/900+k*2)*3;if((i+k)%2){ell(g,x,y-5,4,4,'#e8505f');px(g,x-2,y-10,5,1,'#5b3a26');px(g,x-2,y-7,2,1,'#ff9aa0')}else{ell(g,x,y-5,4,4,k?'#5fae8c':'#f3ecdc');px(g,x-2,y-6,1,2,'#2a2030');px(g,x+2,y-6,1,2,'#2a2030');px(g,x-4,y-10,2,3,k?'#5fae8c':'#f3ecdc');px(g,x+3,y-10,2,3,k?'#5fae8c':'#f3ecdc')}}}
    px(g,0,38,64,18,'#7a5136');px(g,0,38,64,3,'#d8a86a');for(let x=6;x<62;x+=10)px(g,x,42,1,13,'#5b3a26');px(g,20,35,18,3,'#6b4630');px(g,36,35,10,2,'#3a4058');px(g,24,46,16,7,'#f3ecdc');ell(g,32,49,3,3,'#e8505f');px(g,32,49,1,1,'#ffffff');
    for(let i=0;i<9;i++){const c=i%2?'#f3ecdc':'#c8763a';px(g,-4+i*8,-8,8,12,c);ell(g,i*8,4,3,2,c)}px(g,-4,-8,72,2,'#8a4a20');for(const x of [1,62]){glow(g,x,14,18,'#ffb45c',.45);ell(g,x,14,3,4,'#ffcf87');px(g,x-2,9,5,1,'#4a3226');px(g,x-2,18,5,1,'#4a3226')}},
  // 꽃게 모래판
  (g,t)=>{px(g,0,2,92,32,'#7a5136');px(g,0,2,92,3,'#d8a86a');px(g,3,6,86,24,'#c9a56c');px(g,4,6,84,22,'#f0d8a8');for(let i=0;i<22;i++)px(g,6+i*29%80,8+i*7%19,3,1,i%2?'#d8b880':'#fff0cc');for(let i=0;i<6;i++){const x=16+i%3*30+(i>2?6:0)-3,y=14+(i/3|0)*11,u=Math.max(0,Math.sin(t/620+i*2.3));ell(g,x,y,9,3,'#7d5a3c');ell(g,x,y+1,7,2,'#4a3226');if(u>.25){const h=u*7|0;g.save();g.beginPath();g.rect(x-10,y-14,21,16);g.clip();const Y=y+5-h;ell(g,x,Y-2,5,4,'#a83a30');ell(g,x,Y-3,4,3,'#e8644a');for(const s of [-1,1]){px(g,x+s*2,Y-8,1,3,'#a83a30');px(g,x+s*2,Y-9,1,2,'#2a1a20');ell(g,x+s*7,Y-6,2,2,'#e8644a')}g.restore()}}
    px(g,2,-14,2,18,'#8a5c3c');px(g,4,-14,20,11,'#8a5c3c');px(g,5,-13,18,9,'#f3ecdc');ell(g,14,-9,3,2,'#e8644a');px(g,10,-11,2,2,'#e8644a');px(g,17,-11,2,2,'#e8644a');g.save();g.translate(80,-2);g.rotate(.5);px(g,0,2,3,16,'#8a5c3c');px(g,-7,-5,17,9,'#a82c40');px(g,-6,-4,15,7,'#e8505f');px(g,-6,-4,15,2,'#ff9aa0');g.restore()},
  // 별 달리기 판: 돌 받침 위의 둥근 유리 안에서 꼬마 별이 뛴다
  (g,t)=>{px(g,12,26,22,8,'#5a6478');px(g,14,20,18,8,'#7c86a4');px(g,14,20,18,1,'#a9b4d0');ell(g,23,6,23,19,'#8a6a2c');ell(g,23,5,22,18,'#d9b45c');ell(g,23,5,19,15,'#141b42');g.save();g.beginPath();g.ellipse(23.5,5.5,19,15,0,0,TAU);g.clip();px(g,0,13,46,10,'#2c4a3e');px(g,0,13,46,1,'#7fc08a');const u=t/1500%1,mx=50-u*56,h=Math.max(0,1-Math.abs(mx-21)/15);px(g,mx-1,10,3,4,'#fff0d8');px(g,mx-4,7,9,3,'#e8505f');px(g,mx-2,6,5,1,'#e8505f');px(g,mx-2,7,2,1,'#ffffff');g.save();g.translate(21,14-Math.sin(h*Math.PI/2)*12);g.scale(.6,.6);strRun(g,0,0,t,{air:h>0});g.restore();g.restore();for(let i=0;i<9;i++)px(g,8+i*13%30,-6+i*7%21,1,1,'#7a8ad0');px(g,7,-9,6,2,'#fff0b8');glow(g,23,5,34,'#8fa8ff',.22)},
  // 꿀벌 비행장: 벌통 모양 놀이 상자
  (g,t)=>{px(g,4,48,52,8,'#7a5136');px(g,4,48,52,2,'#c69a63');for(const [y,w] of [[-2,20],[6,34],[14,44],[22,50],[30,52],[38,48]]){px(g,30-w/2-1,y,w+2,9,'#a8682c');px(g,30-w/2,y,w,8,'#f0b04a');px(g,30-w/2+2,y+1,w-6,2,'#ffd88a');px(g,30-w/2,y+7,w,1,'#c8842c')}ell(g,30,-3,7,3,'#f0b04a');px(g,16,16,28,20,'#5a3b1a');px(g,17,17,26,18,'#a8dcf0');px(g,17,30,26,5,'#8fbf72');const u=Math.sin(t/260)*3;px(g,20+((t/60)%22),26,2,2,'#ff9dbd');ell(g,28,24+u,3,2,'#ffcf4a');px(g,28,22+u,1,4,'#5a3b1a');px(g,27,20+u,3,2,'#ffffff');px(g,22,40,16,4,'#5a3b1a');px(g,24,41,3,2,'#e8505f');px(g,33,41,3,2,'#ffffff');
    for(const [x,y,c] of [[3,46,'#ff9dbd'],[56,45,'#ffffff'],[50,49,'#c8a8f0']]){px(g,x-2,y,5,1,c);px(g,x,y-2,1,5,c);px(g,x,y,1,1,'#ffe07a')}for(let i=0;i<3;i++){const a=t/900+i*2.1,x=30+Math.cos(a)*34,y=8+Math.sin(a*1.7)*14;px(g,x,y,4,3,'#ffcf4a');px(g,x+1,y,1,3,'#5a3b1a');px(g,x+1,y-2+(t/60|0)%2,2,2,'#ffffff')}}];

/* ---------- 별빛 천문대 ---------- 둥근 지붕이 천천히 좌우로 돌며 하늘을 본다 */
const OBX=740,OBW=124,OBH=128,OBT=['오늘은 작은곰이 꼬리를 길게 늘이고 있다. 그 끝에서 북극성이 깜빡인다.','고리를 두른 별이 보인다. 손톱만 한데도 고리가 또렷하다.','별똥별이 렌즈를 가로질렀다. 소원을 빌 틈도 없었다.','은하수 한가운데에 까만 틈이 있다. 새 한 마리가 나는 모양이다.','달 표면의 동그란 자국이 하나하나 보인다. 토끼는 못 찾았다.'];
let obB=null;
function obsvBase(){if(obB)return obB;const c=mkc(OBW,OBH),g=c.getContext('2d'),r=rng(77);
  px(g,6,122,112,6,'#3c4a44');px(g,8,120,108,5,'#8c8f9c');px(g,8,120,108,1,'#c4c8d6');
  // 둥근 벽
  for(let x=0;x<96;x++){const u=Math.abs(x-40)/56,c=mix('#e8e4f2','#7f7ba0',Math.min(1,u*u*1.1));px(g,14+x,62,1,58,c)}for(let y=68;y<120;y+=8)for(let x=14+(y/8%2)*8;x<108;x+=16){px(g,x,y,1,7,'rgba(70,64,110,.18)');px(g,14,y,96,1,'rgba(70,64,110,.12)')}
  px(g,10,58,104,7,'#5a5688');px(g,10,58,104,2,'#8f8bc0');for(let x=14;x<112;x+=8)px(g,x,62,2,2,'#ffd36b');
  // 문과 창
  px(g,50,84,24,36,'#4a3226');ell(g,62,86,12,8,'#4a3226');px(g,52,88,20,32,'#6b4a8a');ell(g,62,88,10,7,'#6b4a8a');px(g,61,82,1,38,'#4a3226');px(g,58,102,2,3,'#ffd36b');px(g,64,102,2,3,'#ffd36b');px(g,55,90,3,3,'#ffd36b');px(g,66,90,3,3,'#ffd36b');px(g,46,118,32,4,'#a9acba');px(g,42,122,40,4,'#8c8f9c');
  for(const x of [28,96]){ell(g,x,88,9,9,'#4a3226');ell(g,x,88,7,7,'#ffdf9b');px(g,x,81,1,15,'#8a5c3c');px(g,x-7,88,15,1,'#8a5c3c');px(g,x-4,84,2,2,'#fff6d8')}
  // 벽을 타고 오른 덩굴과 발치의 꽃
  for(let i=0;i<46;i++){const x=12+r()*12,y=66+r()*54;px(g,x,y,3,2,r()<.5?'#3f7a58':'#5fa074')}for(let i=0;i<26;i++)px(g,98+r()*12,88+r()*32,3,2,r()<.5?'#3f7a58':'#5fa074');for(const [x,c] of [[12,'#f2b8c4'],[20,'#f6dd92'],[34,'#ffffff'],[90,'#c8b4ec'],[102,'#f2b8c4'],[110,'#f6dd92']]){px(g,x,117,1,6,'#3f7a58');px(g,x-1,115,3,3,c);px(g,x,116,1,1,'#ffe07a')}
  return obB=c}
DRAW.obsv=(g,o,t)=>{const s=Math.sin(t/5200),X=62+s*16;
  // 돔
  for(let j=0;j<=44;j++){const w=Math.sqrt(1-((44-j)/45)**2)*49;for(const [a,b,c] of [[-1,1,'#4a5a94'],[-.92,.62,'#5f72b4'],[-.74,.1,'#7a90d0'],[-.56,-.24,'#9cb0e6']])px(g,62+w*a,15+j,w*(b-a),1,c)}
  for(const a of [-.8,-.4,.4,.8])for(let j=2;j<=44;j++){const w=Math.sqrt(1-((44-j)/45)**2)*49;px(g,62+w*a,15+j,1,1,'rgba(30,36,80,.3)')}
  // 열린 틈과 망원경
  for(let j=2;j<=44;j++){const w=Math.sqrt(1-((44-j)/45)**2),q=62+s*16*w;px(g,q-10,15+j,20,1,'#2a3260');px(g,q-8,15+j,16,1,'#0e1434')}
  g.save();g.translate(X,42);g.rotate(-.16+s*.5);px(g,-7,-34,14,40,'#3a3058');px(g,-6,-33,12,38,'#d9b45c');px(g,-6,-33,3,38,'#fff0b8');px(g,3,-33,3,38,'#a87a34');px(g,-8,-38,16,7,'#8a6a2c');px(g,-7,-37,14,5,'#f0cf7a');px(g,-6,-39,12,2,'#bfe4ff');px(g,-7,-14,14,3,'#8a6a2c');g.restore();
  g.drawImage(obsvBase(),0,0);for(const x of [28,96])glow(g,x,88,22,'#ffc873',.4);
  for(let i=0;i<4;i++){const a=t/1500+i*1.6;px(g,62+Math.cos(a)*58,42+Math.sin(a*1.3)*26,2,2,(t/200+i|0)%3?'#e2f08c':'#ffffff')}};
ACT.obsv=o=>[['천문대에서 별을 본다',()=>{feel(0,6);bell(hz(19),0,.06,1);bell(hz(24),.25,.05,1);say(o.n,OBT[(line().v+Math.floor(Date.now()/6e4))%OBT.length])}],['살펴본다',tell(o.n,o.d)]];
DRAW.starmat=(g,o,t)=>{px(g,1,4,72,20,'#2a3260');px(g,0,5,74,18,'#2a3260');px(g,2,5,70,17,'#4a5a94');px(g,4,7,66,13,'#3a4880');for(let i=0;i<11;i++){const x=8+i*17%60,y=9+i*5%10;px(g,x-1,y,3,1,'#ffe58a');px(g,x,y-1,1,3,'#ffe58a')}for(let x=2;x<72;x+=4)px(g,x,23,2,2,'#c8b4ec');for(const x of [8,50]){ell(g,x+8,15,9,4,'#232a54');ell(g,x+8,14,9,4,'#8f7ac0');ell(g,x+8,13,8,3,'#c8b4ec');px(g,x+4,11,6,1,'#e8dcff')}px(g,34,8,7,7,'#c8dce8');px(g,35,7,5,2,'#8a5c3c');starJar(g,t)};MC.starmat='#8f7ac0';
{const base=villageObjs;villageObjs=k=>{let a=base(k);const O_=(t,n,d,x,y,w,h,e)=>a.push({t,n,d,x,y,w,h,k,...e});
  if(k===3){a=a.filter(o=>!(o.t==='tree'&&o.x>380&&o.y>480));for(const [x,y,alt] of [[400,588,1],[552,470],[690,520,1],[690,596],[900,470],[910,560,1],[836,452,1],[400,470]])O_('tree','별숲 나무','가지가 천천히 흔들린다.',x,y,30,56,{alt,soft:0});
    O_('obsv','별빛 천문대','숲 한가운데에 지은 둥근 천문대. 지붕이 천천히 돌며 하늘을 본다.',OBX,508,OBW,OBH,{act:'obsv',dep:40});O_('startree','별버들','커다란 버드나무. 바람이 불 때마다 긴 가지가 휘날리고, 잎끝에서 별빛이 흩어진다.',476,446,20,106,{dep:9});O_('starmat','별 보는 담요','별무늬 담요와 베개 두 개. 가운데에 불빛을 조절할 수 있는 별빛 병이 놓여 있다.',448,560,74,25,{act:'seat',soft:1,sx:464,sy:592,ly:577,win:1,two:506})}
  const q=ARC[k];O_('arc',q.o,q.d,...q.at,{act:'arc',...(q.full?{full:1,rch:24,flat:1}:{}),...(q.dep?{dep:q.dep}:{})});if(q.t==='curl')O_('arcf','','',q.at[0],q.at[1]-18,q.at[2],20,{soft:1,nohit:1});return a}}

/* ---------- 별 보는 담요의 별빛 병 ---------- 밝기와 색을 바꾸면 같은 방 친구에게도 똑같이 보인다. 가장 늦게 만진 것을 따른다 */
const SJL=[['꺼짐',0,0],['은은하게',22,.4],['보통',34,.55],['환하게',60,.58]],SJC=[['노란빛','#ffe58a'],['초록빛','#c8f08c'],['푸른빛','#8fc8ff'],['분홍빛','#ff9ad0'],['보랏빛','#c8a0ff']];let sjar=[2,0,0];
function starJar(g,t){const [n,r,a]=SJL[sjar[0]],c=SJC[sjar[1]][1];if(!r){px(g,36,10,3,3,'#8fa0b0');return}px(g,35,9,5,5,mix(c,'#ffffff',.45));for(let i=0;i<4;i++){const q=t/520+i*1.6;px(g,37+Math.sin(q)*2,11+Math.cos(q*1.3)*1.6,1,1,'#ffffff')}const f=1+Math.sin(t/480)*.05;glow(g,37,11,r,c,a*f);glow(g,37,11,Math.round(r/2),c,a*.6)}
const sjSet=(l,c)=>{sjar=[l,c,Math.max(Date.now(),sjar[2]+1)];bell(hz(7+l*5+c),0,.06,.6);pushPresence(1);renderUI()},sjMenu=()=>[[`별빛 병 밝기 바꾸기 · 지금 ${SJL[sjar[0]][0]}`,()=>sjSet((sjar[0]+1)%4,sjar[1])],...(sjar[0]?[[`별빛 병 색 바꾸기 · 지금 ${SJC[sjar[1]][0]}`,()=>sjSet(sjar[0],(sjar[1]+1)%SJC.length)]]:[])];
MENUS.push((m,o)=>m&&(P.sit?.o==='별 보는 담요'||!P.sit&&o?.t==='starmat')?P.sit?[...sjMenu(),...m]:[m[0],...sjMenu(),...m.slice(1)]:m);
PUBS.push(()=>({sj:G.room==='st'&&line().k===3&&sjar[2]?sjar:null}));
FRS.push(p=>{const q=p.sj;if(Array.isArray(q)&&num(q[2],0,9e15)>sjar[2]){sjar=[num(q[0],0,3)|0,num(q[1],0,SJC.length-1)|0,num(q[2],0,9e15)];renderUI()}});

/* ---------- 별버들 ---------- 줄기가 굵고 잎덩이가 저마다 흔들리는 큰 나무. 가지 뒤에 사람이 있으면 비쳐 보인다 */
const SWP=['#163a40','#1f5250','#2f7263','#4a9676','#7cc08c','#c0e8a8'],SWF=[['.aa.','aabb','.bb.'],['aab.','.abb'],['.abb','aab.'],['.a.','aab','abb','.b.'],['aaa','abb']];
/* 잎 한 장을 찍는다. n은 밝기(0~5) */
const swLeaf=(g,r,x,y,n)=>SWF[r()*SWF.length|0].forEach((w,j)=>{for(let i=0;i<w.length;i++)if(w[i]!=='.')px(g,x+i-2,y+j-1,1,1,SWP[clamp(w[i]==='a'?n:n-1,0,5)])});
/* 잎덩이: [가운데 x, y, 반지름, 뒤쪽 여부]. 왼쪽 위에서 빛을 받는다 */
const SWC=[[-34,-62,17,1],[35,-64,17,1],[-14,-94,18,1],[17,-96,17,1],[0,-72,20,1],[-50,-73,14],[51,-74,14],[-31,-86,17],[33,-88,17],[-46,-55,11],[48,-56,11],[1,-107,16],[-20,-70,14],[21,-71,14],[1,-88,17]].map(([x,y,R,k],n)=>({x,y,R,k,n}));
function swClump(c){const S=c.R*2+16,m=mkc(S,S),g=m.getContext('2d'),r=rng(c.n*37+5),o=S/2,put=(q,f)=>{for(let i=0;i<q;i++){const a=r()*TAU,d=Math.sqrt(r())*c.R,x=Math.cos(a)*d,y=Math.sin(a)*d*.8;f(x,y,d/c.R)}};
  for(let i=0;i<c.R*5;i++){const a=i/(c.R*5)*TAU,d=c.R+(r()*3|0)-1;swLeaf(g,r,o+Math.cos(a)*d,o+Math.sin(a)*d*.8+1,1)}
  put(c.R*c.R*.9|0,(x,y)=>swLeaf(g,r,o+x,o+y+1,c.k?1:2));
  put(c.R*c.R*.55|0,(x,y)=>{const l=-(x*.5+y*.95)/c.R+r()*.5;swLeaf(g,r,o+x*.94,o+y*.94,clamp(Math.round(2.1+l*1.7),1,5)-(c.k?1:0))});
  if(!c.k)put(c.R*1.3|0,(x,y)=>{if(x*.5+y<-c.R*.25)swLeaf(g,r,o+x*.85,o+y*.85-1,5)});return m}
/* 줄기: 뿌리에서 넓어지고 위에서 네 갈래로 갈라진다 */
function swTrunk(){const c=mkc(130,124),g=c.getContext('2d'),T=p=>trunk(g,p.map(([x,y,w])=>[x+65,y+118,w]),'#6f4f56');
  T([[-6,-3,6],[-13,1,3]]);T([[6,-3,6],[14,1,3]]);T([[-3,-52,8],[-14,-66,6],[-33,-78,4],[-46,-84,2]]);T([[4,-54,8],[16,-68,6],[34,-80,4],[48,-85,2]]);T([[0,-50,9],[-5,-76,6],[-12,-100,3]]);T([[2,-60,7],[10,-84,5],[14,-104,2]]);T([[-1,2,17],[-1,-5,14],[1,-24,12],[-1,-42,12],[0,-56,11]]);
  for(const [x,y,h] of [[-4,-44,14],[2,-36,18],[-2,-20,12],[4,-14,10],[-5,-12,8]])px(g,65+x,118+y,1,h,'#4d343e'),px(g,64+x,120+y,1,h-4,'#8d6a6c');ell(g,66,93,3,4,'#3a2630');ell(g,66,93,2,3,'#1f1420');px(g,64,88,4,1,'#a07c7a');
  for(const [x,y] of [[-8,-1],[-6,-4],[5,-2],[9,0],[-4,-10],[-5,-14]])px(g,65+x,118+y,3,2,'#6fa862'),px(g,65+x,118+y,2,1,'#a4d080');return c}
/* 잎덩이 밑으로 늘어진 덩굴: [x, y, 마디 수, 별 열매] */
const SWV=[[-54,-64,9,1],[-46,-48,7],[-36,-52,10,1],[-25,-59,6],[25,-59,7],[37,-52,10,1],[47,-49,7],[55,-65,9,1]];
let swA=null;
DRAW.startree=(g,o,t)=>{swA||={t:swTrunk(),c:SWC.map(swClump)};g.save();g.translate(10,104);const hid=q=>q&&Math.abs(q.x-o.x-10)<62&&q.y>o.y+8&&q.y<o.y+100;let near_=hid(P);eachF(()=>{if(F.room==='st'&&hid(Fpos))near_=true});const al=near_?.3:1;
  ell(g,0,2,24,4,'rgba(8,12,26,.3)');
  const gust=.55+.45*Math.sin(t/3100)*Math.sin(t/1270+1),wind=x=>(Math.sin(t/900-x/38)+.5*Math.sin(t/410-x/17))*(1+gust*1.6)+gust*1.6,clump=c=>g.drawImage(swA.c[c.n],Math.round(c.x+wind(c.x)*(-c.y/100))-c.R-8,Math.round(c.y+Math.sin(t/800-c.x/30)*gust*1.3)-c.R-8);
  g.globalAlpha=al;for(const c of SWC)if(c.k)clump(c);g.globalAlpha=near_?.55:1;g.drawImage(swA.t,-65,-118);g.globalAlpha=al;
  for(const [x,y,n,s] of SWV){let X=0,Y=0;for(let i=0;i<=n;i++){const q=i/n;X=Math.round(x+wind(x)*(.7+q*q*2.4));Y=Math.round(y+i*3.4-q*Math.abs(wind(x))*.5);px(g,X,Y,1,4,SWP[1]);if(i&&i<n){const f=i%2?1:-2;px(g,X+f,Y,2,2,SWP[3]);px(g,X+f+(f>0?1:0),Y-1,1,1,SWP[4])}}
    if(s){const w=.6+.4*Math.sin(t/600+x);glow(g,X,Y+4,10,'#ffe58a',.5*w*al);px(g,X-2,Y+3,5,2,'#ffd76a');px(g,X-1,Y+2,3,4,'#ffe99a');px(g,X,Y+1,1,6,'#fff8d8')}else px(g,X-1,Y+2,2,2,SWP[4])}
  for(const c of SWC)if(!c.k)clump(c);
  // 바람에 날리는 잎과 별빛
  for(let i=0;i<14;i++){const q=(t/(4600+i*170)+i*.137)%1,X=Math.round(-50+i*31%96+q*(38+i*5%26)+Math.sin(q*9+i)*7),Y=Math.round(-78+i*13%30+q*78),f=(t/170+i|0)%2;g.globalAlpha=al*Math.sin(q*Math.PI);if(i%4){px(g,X,Y,f?3:2,f?1:2,SWP[3+i%2]);px(g,X+1,Y+(f?1:0),1,1,SWP[2])}else{px(g,X-1,Y,3,1,'#fff2b0');px(g,X,Y-1,1,3,'#fff2b0')}}g.globalAlpha=1;g.restore()};MC.startree='#4aa898';
