/* ===== 특산품 미니게임: 마을마다 하나씩 ===== */
const SPG=[
  {t:'ice',n:'얼음꽃 캐기',o:'얼음 작업대',d:'꽃이 든 얼음덩이와 작은 망치.',a:'얼음꽃을 캔다',at:[331,366,36,30],sec:0,
    how:'막대가 하늘색 칸에 들어왔을 때 두드리면 꽃이 온전하게 나온다. 다섯 덩이를 차례로 깬다.',key:'화면을 누르거나 E, 스페이스로 두드린다.',u:'꺼낸 얼음꽃'},
  {t:'river',n:'꼬마 등불 건지기',o:'등불 뜰채',d:'강에 떠내려오는 등불을 건지는 뜰채.',a:'등불을 건진다',at:[272,404,36,26],sec:22,
    how:'떠내려오는 꼬마 등불을 뜰채로 건진다. 나뭇잎을 건지면 하나를 놓친다.',key:'등불을 바로 누르거나, 방향키로 뜰채를 옮기고 E, 스페이스로 건진다.',u:'건진 등불'},
  {t:'shell',n:'진주 찾기',o:'조개 탁자',d:'큰 조개 세 개. 하나에만 진주가 들어 있다.',a:'진주를 찾는다',at:[546,384,38,28],sec:0,
    how:'진주가 든 조개를 잘 보고 있다가, 섞기가 끝나면 고른다. 다섯 번 하고, 갈수록 빨라진다.',key:'조개를 누르거나 1, 2, 3 키로 고른다.',u:'찾은 진주'},
  {t:'fall',n:'별 조각 받기',o:'별 바구니',d:'하늘에서 떨어지는 별 조각을 받는 바구니.',a:'별 조각을 받는다',at:[190,414,36,28],sec:22,
    how:'떨어지는 별 조각을 바구니로 받는다. 솔방울을 받으면 별 하나가 튕겨 나간다.',key:'손가락이나 마우스를 좌우로 움직이거나 ← → 키로 움직인다.',u:'받은 별 조각'}];
const SPW=240,SPH=140,SPQ=3,SPNEED=[0,3,6,9,12]; // 한 역에서 제대로 받는 횟수, 시간제 놀이의 개수별 문턱
let sg=null;const sgK=new Set();
PT.spec='특산품 놀이';
const sgUsed=()=>{const v=line().v;return G.req.v===v?G.req.sp||0:0};
const sgPal=()=>G.room==='st'&&someF(()=>F.room==='st');
function sgPrize(k,s){const n=SPG[k].sec?SPNEED.filter(q=>s>=q).length:Math.max(1,s);return sgUsed()<SPQ?n+(sgPal()?1:0):1}
ACT.spec=o=>[[SPG[o.k].a,()=>open_('spec')],[`특산품을 교환한다 · ${ITEMS[SPEC[o.k]][0]} ${G.items[SPEC[o.k]]||0}개`,()=>{tailorAt=10+o.k;open_('tailor')}]];

/* 마을에 놓인 모습 */
const sgIce=(g,x,y,w,h,f)=>{px(g,x,y,w,h,'#8fc4de');px(g,x+1,y+1,w-2,h-2,'#c4e6f4');px(g,x+1,y+1,w-2,2,'#f2fcff');px(g,x+w-3,y+3,2,h-4,'#a3d2e6');if(f)icon(g,'icef',x+(w-8)/2,y+(h-8)/2);px(g,x+3,y+4,1,Math.max(2,h/3|0),'#ffffff')};
DRAW.spec=(g,o,t)=>{const k=o.k;
  if(k===0){px(g,0,18,36,4,'#a6764f');px(g,0,18,36,1,'#c69a63');px(g,3,22,4,8,'#6b4630');px(g,29,22,4,8,'#6b4630');sgIce(g,3,3,16,15,1);sgIce(g,21,9,10,9);px(g,24,3,9,4,'#7c8597');px(g,24,3,9,1,'#b3bccb');px(g,28,7,2,8,'#8a5c3c')}
  else if(k===1){px(g,0,20,36,5,'#7a5136');px(g,0,20,36,1,'#a6764f');px(g,3,25,3,3,'#4a3226');px(g,30,25,3,3,'#4a3226');px(g,24,-8,2,28,'#a6764f');px(g,18,-14,14,2,'#d9cfb8');px(g,17,-13,2,8,'#d9cfb8');px(g,31,-13,2,8,'#d9cfb8');for(let i=0;i<4;i++)px(g,19+i*3,-12,1,8,'#cfd8e8');px(g,19,-5,12,1,'#d9cfb8');const b=Math.sin(t/500+o.x)*.6;px(g,3,9,16,11,'#5b3a26');px(g,4,10,14,2,'#7a5136');icon(g,'wish',5,3+b);icon(g,'wish',11,4-b)}
  else if(k===2){px(g,0,14,38,4,'#e3bd86');px(g,0,18,38,1,'#a6764f');px(g,3,19,3,9,'#8a5c3c');px(g,32,19,3,9,'#8a5c3c');for(let i=0;i<3;i++)sgShell(g,7+i*12,13,.42,0)}
  else{px(g,3,12,30,15,'#b98457');for(let y=13;y<27;y+=3)for(let x=4+(y%2)*2;x<32;x+=5)px(g,x,y,3,1,'#e3bd86');px(g,1,10,34,3,'#8a5c3c');px(g,1,10,34,1,'#c69a63');px(g,3,26,30,2,'#6b4630');icon(g,'stard',7,3);icon(g,'stard',19,2);if((t/420|0)%3===0)px(g,16,-3,2,2,'#fff6c8')}};
/* 조개: (x,y)는 아래 가운데, s 크기, op 0~1 벌어진 정도 */
function sgShell(g,x,y,s,op,c=['#f2b8c4','#d98a9c','#fff0f2'],pearl){const R=15*s,H=13*s,lift=op*9*s;
  for(let j=0;j<4*s+1;j++){const w=R*(1-j/(8*s+2));px(g,x-w,y-4*s+j,w*2,1,j?c[1]:c[0])}
  if(op>.05){px(g,x-R*.8,y-4*s-lift,R*1.6,lift+1,'#6d2f45');if(pearl){px(g,x-3,y-4*s-6,6,6,'#cdb9e8');px(g,x-2,y-4*s-7,4,8,'#f4ecff');px(g,x-2,y-4*s-5,2,2,'#ffffff')}}
  for(let j=0;j<H;j++){const w=R*Math.sqrt(Math.max(0,1-((H-j)/H)**2))+1;px(g,x-w,y-4*s-H-lift+j,w*2,1,j>H-2?c[1]:c[0]);px(g,x-w*.75,y-4*s-H-lift+j,Math.max(1,s*1.5),1,c[2]);if(s>.6)for(const q of [-.5,0,.5])px(g,x+w*q,y-4*s-H-lift+j,1,1,c[1])}}

/* 놀이판 */
XUI.spec=()=>{const k=line().k;sgK.clear();sg={k,q:SPG[k],st:'ready',s:0,at:0,fx:[]};$('pT').textContent=SPG[k].n;sgUI()};
function sgUI(){const B=$('pB'),q=sg.q,it=ITEMS[SPEC[sg.k]][0],w=el('div','sg'),h=el('div','sgh'),c=el('canvas'),left=SPQ-sgUsed();
  c.width=SPW*3;c.height=SPH*3;c.tabIndex=0;c.setAttribute('role','img');c.setAttribute('aria-label',q.n);sg.cv=c;sg.h=h;
  const pt=e=>{const b=c.getBoundingClientRect();return[(e.clientX-b.left)/b.width*SPW,(e.clientY-b.top)/b.height*SPH]};
  c.onpointerdown=e=>{e.preventDefault();c.focus({preventScroll:true});if(sg.st!=='play')return;[sg.mx,sg.my]=pt(e);sg.drag=1;SGP[q.t].hit?.(sg.mx,sg.my)};
  c.onpointermove=e=>{if(sg.st!=='play')return;[sg.mx,sg.my]=pt(e);sg.drag=1};
  const f=el('div','sgf');
  if(sg.st==='ready')f.append(el('p','',q.how),el('p','sub',q.key),el('p','sub',left>0?`잘할수록 많이 받아서 한 판에 ${it} 1~5개. 이 역에서 ${left}판 남았고, 그 뒤로는 한 판에 1개씩 받는다.${F?' 친구가 같은 마을에 있으면 1개를 더 받는다.':''}`:'이 역에서 받을 몫은 다 받았다. 이제는 한 판에 1개씩 받고, 다음 역에 가면 다시 많이 받을 수 있다.'));
  if(sg.st==='end'){const r=el('p','sgr');r.innerHTML=iconSvg(SPEC[sg.k]);r.append(!sg.got?'여기서 그만두었다. 이번 판에는 받은 것이 없다.':`${it} ${sg.got}개를 받았다!${sg.pal?' 친구와 함께라서 1개 더.':''}`);const o=el('div','row');o.append(btn('한 판 더',sgStart,'go'),btn('교환하러 가기',()=>{tailorAt=10+sg.k;open_('tailor')}));f.append(r,el('p','sub',`${q.u} ${sg.s}개. 지금 가진 ${josa(it,'은','는')} ${G.items[SPEC[sg.k]]||0}개. ${left>0?`많이 받을 수 있는 판이 이 역에서 ${left}판 남았다.`:'이 역에서는 이제 한 판에 1개씩 받는다.'}`),o)}
  const v=el('div','sgv');v.append(c);if(sg.st==='ready')v.append(btn('시작',sgStart,'go'));w.append(h,v,f);B.replaceChildren(w);sgHud();if(!sg.run){sg.run=1;sg.t0=0;requestAnimationFrame(sgLoop)}}
function sgHud(){const q=sg.q,a=sg.st==='ready'?`가진 ${ITEMS[SPEC[sg.k]][0]} ${G.items[SPEC[sg.k]]||0}개`:`${q.u} ${sg.s}개`,b=sg.st!=='play'?'':q.sec?`남은 시간 ${Math.max(0,Math.ceil(q.sec-sg.at))}초`:`${Math.min(5,sg.r+1)} / 5`,x=a+'|'+b;if(sg.hx===x&&sg.h.firstChild)return;sg.hx=x;sg.h.replaceChildren(el('b','',a),el('span','',b))}
function sgStart(){if(sg.st==='play'||sg.st==='end'&&performance.now()-sg.et<600)return;Object.assign(sg,{st:'play',s:0,r:0,out:0,at:0,fx:[],mx:SPW/2,my:70,drag:0});sgK.clear();SGP[sg.q.t].init();sgUI();sg.cv.focus({preventScroll:true})}
function sgEnd(){if(sg.st!=='play')return;const v=line().v,k=SPEC[sg.k];sg.pal=!sg.out&&sgUsed()<SPQ&&sgPal();
  // 도중에 그만두면 모은 만큼만. 하나도 못 모았거나 이 역의 몫을 다 받은 뒤라면 받는 것도 없고 판수도 줄지 않는다
  sg.got=!sg.out?sgPrize(sg.k,sg.s):sg.s&&sgUsed()<SPQ?sgPrize(sg.k,sg.s)-(sgPal()?1:0):0;if(sg.got){if(G.req.v!==v)G.req={v,i:[]};G.req.sp=(G.req.sp||0)+1;add(k,sg.got);log(`${josa(sg.q.n,'으로','로')} ${ITEMS[k][0]} ${sg.got}개를 받았다.`);ding()}if(!sg.out){if(sgPal())nearUp(1);feel(3,5)}sg.st='end';sg.et=performance.now();save();sgUI();renderUI();$('pB').querySelector('.go')?.focus({preventScroll:true})}
function sgLoop(t){if(panel?.t!=='spec'||!sg?.cv?.isConnected){if(sg)sg.run=0;return}const dt=Math.min(.05,(t-(sg.t0||t))/1000);sg.t0=t;const G_=SGP[sg.q.t],g=sg.cv.getContext('2d');
  if(sg.st==='play'){sg.at+=dt;G_.step(dt);if(sg.q.sec&&sg.at>=sg.q.sec)sgEnd()}
  g.setTransform(3,0,0,3,0,0);g.imageSmoothingEnabled=false;G_.draw(g,t);
  sg.fx=sg.fx.filter(f=>(f.a+=dt)<.8);for(const f of sg.fx){g.globalAlpha=1-f.a/.8;for(let i=0;i<6;i++){const a=i*TAU/6+f.x;px(g,f.x+Math.cos(a)*(4+f.a*26),f.y+Math.sin(a)*(4+f.a*20),2,2,f.c)}if(f.i)icon(g,f.i,f.x-4,f.y-10-f.a*18);g.globalAlpha=1}
  sgHud();requestAnimationFrame(sgLoop)}
const sgGood=(x,y,c='#fff2b8')=>{sg.fx.push({x,y,c,a:0,i:SPEC[sg.k]});bell(hz(SCALE[Math.min(7,sg.s%8)]+12),0,.09,.7)},sgBad=(x,y)=>{sg.fx.push({x,y,c:'#a89cc0',a:0});bell(hz(-5),0,.07,.4)};
function specKey(e){if(e.type==='keyup'){sgK.delete(KEYM[e.code]);return}const ok=e.code==='KeyE'||e.code==='Space';
  if(sg.st!=='play'){if(e.code==='KeyE'&&!e.repeat){sgStart();return true}return false}
  if(KEYM[e.code]){e.preventDefault();sgK.add(KEYM[e.code]);sg.drag=0;return true}
  if(ok||/^[1-3]$/.test(e.key)){e.preventDefault();if(!e.repeat)SGP[sg.q.t].key?.(ok?0:+e.key);return true}return false}
addEventListener('keyup',e=>{if(sg)specKey(e)});addEventListener('blur',()=>sgK.clear());
const sgMe=(g,x,y,d,t)=>drawChar(g,sprite(G.look,G.art),x,y,d,t,{noShadow:1});

const SGP={
  /* 눈꽃: 박자 맞춰 얼음 두드리기 */
  ice:{init(){sg.w=0;this.zone()},zone(){sg.zw=46-sg.r*6;sg.zx=20+Math.random()*(200-sg.zw);sg.ph=Math.random()*2},
    pos(){const q=(sg.ph+sg.at*(.62+sg.r*.11))%2;return 20+(q>1?2-q:q)*200},
    hit(){this.key()},key(){if(sg.w)return;const p=this.pos();sg.ok=p>=sg.zx-1&&p<=sg.zx+sg.zw+1;sg.hold=p;sg.w=.95;if(sg.ok){sg.s++;sgGood(120,62,'#dff6ff')}else sgBad(120,62)},
    step(dt){if(sg.w&&(sg.w-=dt)<=0){sg.w=0;if(++sg.r>=5)return sgEnd();this.zone()}},
    draw(g,t){const p=sg.st==='play';px(g,0,0,240,140,'#24365e');px(g,0,0,240,40,'#1b2a50');for(let i=0;i<9;i++){const x=i*30-6;for(let j=0;j<30;j++)px(g,x+15-j*.5,34+j,j+1,1,j<9?'#e8f0fb':'#2f5a66')}px(g,0,62,240,78,'#e6ebf5');for(let i=0;i<30;i++)px(g,i*53%240,66+i*17%44,6,1,'#c9d5ea');for(let i=0;i<24;i++)px(g,(i*47+Math.sin(t/900+i)*6)%240,(i*31+t/40)%112,1,1,'#ffffff');
      sgMe(g,74,102,1,t);px(g,88,90,64,5,'#a6764f');px(g,88,90,64,1,'#c69a63');px(g,94,95,5,10,'#6b4630');px(g,141,95,5,10,'#6b4630');
      const br=p&&sg.w>0,q=br?1-sg.w/.95:0;if(!br||!sg.ok&&q<.15)sgIce(g,102,54,36,36);if(!br){g.save();g.translate(112,64);icon(g,'icef',0,0,2);g.restore()}else{for(let i=0;i<8;i++){const d=i%2?1:-1;sgIce(g,116+d*(6+q*(18+i*5)),62+i%4*7+q*q*24-Math.sin(q*3)*(10+i),7,6)}if(sg.ok)icon(g,'icef',112,64-q*10,2);else{g.globalAlpha=1-q;icon(g,'icef',104-q*8,70+q*12);icon(g,'icef',126+q*8,70+q*12);g.globalAlpha=1}}
      const sw=br&&q<.25;g.save();g.translate(sw?96:85,sw?66:68);px(g,0,0,14,6,'#7c8597');px(g,0,0,14,1,'#b3bccb');px(g,5,6,3,16,'#8a5c3c');g.restore();
      px(g,16,116,208,14,'#17224a');px(g,18,118,204,10,'#3a4a78');if(p){px(g,sg.zx,118,sg.zw,10,'#8fd8ff');px(g,sg.zx,118,sg.zw,2,'#d9f4ff');const x=br?sg.hold:this.pos();px(g,x-2,113,4,20,'#17224a');px(g,x-1,114,2,18,br?sg.ok?'#fff2b8':'#ff9a8a':'#ffffff')}
      for(let i=0;i<5;i++)px(g,96+i*10,6,7,7,i<(sg.r||0)+(br?1:0)?'#8fd8ff':'#3a4a78')}},
  /* 등불: 강에서 건지기 */
  river:{init(){sg.L=[];sg.nx=.2;sg.dip=0},
    step(dt){const d=dt*120;sg.mx=clamp(sg.mx+((sgK.has('right')|0)-(sgK.has('left')|0))*d,8,232);sg.my=clamp(sg.my+((sgK.has('down')|0)-(sgK.has('up')|0))*d,46,132);sg.dip=Math.max(0,sg.dip-dt);
      if((sg.nx-=dt)<0){sg.nx=.75+Math.random()*.35;const leaf=Math.random()<.24;sg.L.push({x:250,y:56+Math.random()*68,v:36+Math.random()*26+sg.at,leaf,p:Math.random()*9})}
      for(const l of sg.L)l.x-=l.v*dt;sg.L=sg.L.filter(l=>l.x>-12)},
    hit(){this.key()},key(){if(sg.dip>.12)return;sg.dip=.3;let b=null,m=17;for(const l of sg.L){const d=Math.hypot(l.x-sg.mx,l.y-sg.my);if(d<m){m=d;b=l}}if(!b)return;sg.L.splice(sg.L.indexOf(b),1);if(b.leaf){sg.s=Math.max(0,sg.s-1);sgBad(b.x,b.y)}else{sg.s++;sgGood(b.x,b.y,'#ffcf87')}},
    draw(g,t){px(g,0,0,240,140,'#2a2145');for(let i=0;i<7;i++){px(g,i*38-4,14+i%3*4,26,28,'#3a2d55');px(g,i*38-7,10+i%3*4,32,5,'#4a3a5a');px(g,i*38+3,22+i%3*4,5,6,'#ffcf87');px(g,i*38+13,22+i%3*4,5,6,'#ffb45c')}px(g,0,38,240,5,'#8c7f96');px(g,0,43,240,97,'#24396b');for(let i=0;i<22;i++)px(g,(i*67-t/45%240+480)%240,48+i*19%88,8+i%4*4,1,i%3?'#3a5590':'#5f7fc0');
      for(const l of sg.L||[{x:62,y:70,p:0},{x:176,y:92,p:2},{x:96,y:118,p:4}]){const y=l.y+Math.sin(t/300+l.p)*1.5;if(l.leaf){px(g,l.x-6,y-2,11,4,'#7f9a4a');px(g,l.x-4,y-3,7,6,'#96b25a');px(g,l.x-6,y,13,1,'#5b7434')}else{g.fillStyle='rgba(255,190,100,.18)';g.beginPath();g.arc(l.x,y,13,0,TAU);g.fill();px(g,l.x-8,y+7,16,2,'#8a5c3c');icon(g,'wish',l.x-8,y-9,2)}}
      if(sg.st==='play'){const x=sg.mx,y=sg.my-(sg.dip>0?0:4);for(let i=0;i<30;i++)px(g,x+9+i*.7,y+6+i,3,1,'#a6764f');for(let i=0;i<30;i++){const a=i*TAU/30;px(g,x+Math.cos(a)*12,y+Math.sin(a)*10,2,2,sg.dip>0?'#fff2b8':'#f3ecdc')}for(let i=-6;i<8;i+=4){px(g,x+i,y-7,1,15,'rgba(255,255,255,.4)');px(g,x-8,y+i,17,1,'rgba(255,255,255,.4)')}}}},
  /* 바다: 조개 섞기 */
  shell:{init(){this.deal()},X:[52,120,188],deal(){sg.p=Math.random()*3|0;sg.pos=[0,1,2];sg.ph='show';sg.w=1.1;sg.n=3+sg.r;sg.sw=null;sg.pk=-1},
    step(dt){sg.w-=dt;if(sg.w>0)return;
      if(sg.ph==='show'||sg.ph==='mix'){if(sg.sw){const [a,b]=sg.sw;[sg.pos[a],sg.pos[b]]=[sg.pos[b],sg.pos[a]];sg.sw=null}if(sg.n-->0){const a=Math.random()*3|0,b=(a+1+(Math.random()*2|0))%3;sg.sw=[a,b];sg.d=sg.w=.56-sg.r*.065;sg.ph='mix'}else{sg.ph='pick';sg.w=0}}
      else if(sg.ph==='open'){if(++sg.r>=5)return sgEnd();this.deal()}},
    choose(i){if(sg.ph!=='pick')return;const s=sg.pos.indexOf(i);sg.pk=s;sg.ph='open';sg.w=1.3;if(s===sg.p){sg.s++;sgGood(this.X[i],74,'#f4ecff')}else sgBad(this.X[i],74)},
    hit(x,y){if(y>34)this.choose(x<86?0:x<154?1:2)},key(n){if(n)this.choose(n-1)},
    draw(g,t){px(g,0,0,240,140,'#8fcbe0');px(g,0,26,240,16,'#4f8fb8');for(let i=0;i<9;i++)px(g,(i*31+t/60)%240,29+i%3*4,10,1,'#9fd0dc');px(g,0,42,240,98,'#ead0a0');for(let i=0;i<40;i++)px(g,i*59%240,46+i*23%92,3,1,i%2?'#ceae7c':'#f6e4bf');px(g,14,100,212,14,'#c69a63');px(g,14,100,212,2,'#e3bd86');px(g,14,113,212,2,'#8a5c3c');px(g,24,115,6,20,'#8a5c3c');px(g,210,115,6,20,'#8a5c3c');
      const p=sg.st==='play',q=sg.sw&&p?1-clamp(sg.w/sg.d,0,1):0;for(let s=0;s<3;s++){let i=p?sg.pos[s]:s,x=this.X[i],y=106;if(p&&sg.sw?.includes(s)){const o=sg.pos[sg.sw[0]===s?sg.sw[1]:sg.sw[0]],e=q*q*(3-2*q);x+=(this.X[o]-x)*e;y+=Math.sin(e*Math.PI)*(sg.sw[0]===s?12:-14)}
        let op=!p?s===1?.9:0:sg.ph==='show'?s===sg.p?clamp(sg.w*3,0,1):0:sg.ph==='open'&&(s===sg.pk||s===sg.p)?1:0;sgShell(g,x,y,1.7,op,undefined,s===(p?sg.p:1));if(p&&sg.ph==='pick'){px(g,x-5,119,10,12,'#fff3e2');g.fillStyle='#5b3a26';g.font='bold 9px sans-serif';g.textAlign='center';g.fillText(i+1,x,128.5);const b=Math.sin(t/200)*2|0;px(g,x-3,52+b,6,2,'#e0606b');px(g,x-2,54+b,4,2,'#e0606b');px(g,x-1,56+b,2,2,'#e0606b')}}
      for(let i=0;i<5;i++)px(g,96+i*10,6,7,7,i<(sg.r||0)?'#fff0f2':'#5b9cc0')}},
  /* 별숲: 바구니로 받기 */
  fall:{init(){sg.L=[];sg.nx=.1;sg.x=120;sg.dir=1},
    step(dt){const k=(sgK.has('right')|0)-(sgK.has('left')|0),o=sg.x;if(k)sg.x+=k*dt*165;else if(sg.drag)sg.x+=clamp(sg.mx-sg.x,-dt*260,dt*260);sg.x=clamp(sg.x,16,224);if(Math.abs(sg.x-o)>.2)sg.dir=sg.x>o?1:-1;
      if((sg.nx-=dt)<0){sg.nx=.82-sg.at*.012+Math.random()*.25;const c=Math.random()<.22;sg.L.push({x:clamp(sg.x+(Math.random()-.5)*190,14,226),y:-8,v:48+Math.random()*22+sg.at*1.2,c,p:Math.random()*9})}
      sg.L=sg.L.filter(l=>{l.y+=l.v*dt;if(l.y>76&&l.y<92&&Math.abs(l.x-sg.x)<17){if(l.c){sg.s=Math.max(0,sg.s-1);sgBad(l.x,76)}else{sg.s++;sgGood(l.x,74,'#fff2b8')}return false}return l.y<126})},
    draw(g,t){px(g,0,0,240,140,'#141c3f');px(g,0,50,240,60,'#1d2a50');for(let i=0;i<46;i++)px(g,i*71%240,i*37%96,1,1,(t/300+i|0)%5?'#8fa0d8':'#ffffff');for(let i=0;i<9;i++){const x=i*31-10,h=46+i*13%22;for(let j=0;j<h;j++)px(g,x+16-j*.3,118-h+j,j*.6+1,1,'#1b3f3c')}px(g,0,116,240,24,'#3a5644');px(g,0,116,240,2,'#6f9a6b');for(let i=0;i<30;i++)px(g,i*43%240,120+i*7%18,1,3,'#557a55');
      for(const l of sg.L||[{x:60,y:44},{x:186,y:62},{x:150,y:26}]){if(l.c){px(g,l.x-5,l.y-5,10,11,'#8a5c3c');for(let y=0;y<11;y+=3)px(g,l.x-5+(y%2),l.y-5+y,9,1,'#c98a4a');px(g,l.x-1,l.y-8,2,3,'#5b3a26')}else{px(g,l.x,l.y-22,1,12,'rgba(255,242,184,.35)');icon(g,'stard',l.x-8,l.y-8,2)}}
      const x=sg.st==='play'?sg.x:120,d=sg.dir||1;sgMe(g,x,134,d,t);px(g,x-16,82,32,12,'#b98457');for(let y=0;y<12;y+=3)for(let i=(y%2)*2;i<30;i+=5)px(g,x-15+i,83+y,3,1,'#e3bd86');px(g,x-18,80,36,3,'#8a5c3c');px(g,x-18,80,36,1,'#c69a63')}}};
