/* ===== 도박칸 두더지잡기 =====
   놀이 틀(점수, 시간, 은화)은 arcade.js의 것을 그대로 쓴다. ARC[5], 기록은 G.arc[6].
   av.H 구멍마다 나온 것 {k 종류, a 나온 뒤 흐른 시간, L 머무는 시간, b 맞은 때, hp 더 맞아야 하는 수} · av.cb 이어 맞힌 수
   종류 0 두더지, 1 광부 두더지(두 번), 2 황금 두더지, 3 아기 토끼(때리면 안 됨) */
ARC[5]={t:'mole',b:6,n:'두더지잡기',o:'두더지잡기',d:'달밤의 텃밭에서 두더지들이 고개를 내미는 기계. 폭신한 뿅망치가 달려 있다.',a:'두더지잡기를 한다',sec:30,per:12,top:12,need:[12],u:'점',
  how:'고개를 내민 두더지를 뿅망치로 두드린다. 두더지는 1점, 안전모를 쓴 광부 두더지는 두 번 두드려야 하고 3점, 재빠른 황금 두더지는 5점이다. 당근을 든 아기 토끼를 때리면 3점을 잃는다. 열 번을 이어 맞히면 그때부터 1점씩 더 받는다.',
  rule:'12점마다 은화 1닢, 12닢까지. 친구가 도박칸에 함께 있으면 1닢을 더 받는다.',key:'두더지를 누르거나, 방향키로 망치를 옮기고 E, 스페이스로 두드린다. 숫자 1~9를 눌러도 된다.'};
FIX.casino.push(O('molem','두더지잡기',ARC[5].d,16,148,64,68,{act:'arc',k:5,dep:22,rch:8}));MC.molem='#7ec46a';

/* ---------- 도트: 왼쪽 절반만 적고 거울처럼 붙인다 ---------- */
const MLH=['.........kkkk','.......kkbbbb','.....kkbbllll','....kbbllllbb','...kbbllbbbbb','...kblbbbbbbb','..kbbbbbbbbbb','..kbbbbbbbbbb','..kbbbbbbbbmm','..kbbbbbbbmpP','..kbbbbbbmmpp','..kbccbbmmmpp','..kbccbbmmmmk','..kdbbbbmmkkm','..kdbbbbbmmww','..kddbbbbbmww','..kddbbbbbbmm','.kkddbbbbnnnn','.kddbbbbnnnnn','.kddbbbnnnnnn','.kddbbbnnnnnn','.kddbbbnnnnnn','.kddbbbnnnnnn','.kddbbbnnnnnn'];
const MLR=['...kkk.......','..kwwwk......','..kwppwk.....','..kwppwk.....','..kwppwk.....','..kwppwk.....','...kwppwk....','...kwppwkkkkk','....kwwwwwwww','...kwwwwwwwww','..kwwwwwwwwww','..kwwwwwwwwww','..kwwwwwwwwww','..kwwwwwwwwww','..kwwwwwwwwPP','..kwccwwwwwPp','..kwccwwwwwkw','..kswwwwwwwwk','...kswwwwwwww','...kkswwwwwww','..kssswwwwwww','..kssswwwwwww','..kssswwwwwww','..kssswwwwwww'];
const MLC={0:{k:'#432530',b:'#96664e',l:'#bb8a68',d:'#754a3e',m:'#f3dcc0',n:'#c9a07c',p:'#f0788e',P:'#ffc4ca',c:'#e58a7c',w:'#ffffff'},2:{k:'#7e4a12',b:'#ffc93c',l:'#fff0a0',d:'#dd9626',m:'#fff6da',n:'#ffe58a',p:'#f0788e',P:'#ffc4ca',c:'#ff9a6a',w:'#ffffff'},3:{k:'#5e4a72',w:'#fffaf6',s:'#dccfe6',p:'#ffb3c4',P:'#f0788e',c:'#ffc0cc'}};
MLC[1]=MLC[0];
/* face: n 보통, h 맞음, t 메롱 */
const mlSp={},mlOf=(k,f)=>mlSp[k+f]||=(()=>{const c=mkc(32,34),g=c.getContext('2d'),C=MLC[k],X=3,Y=8,q=(x,y,w,h,v)=>px(g,X+x,Y+y,w,h,v);
  (k===3?MLR:MLH).forEach((r,j)=>[...r].forEach((s,i)=>{if(s==='.')return;q(i,j,1,1,C[s]);q(25-i,j,1,1,C[s])}));
  const E=k===3?12:7,I='#2a1826';
  if(f==='h'){for(const [x,s] of [[6,1],[17,-1]]){for(const [a,b] of [[0,-1],[1,0],[2,1],[1,2],[0,3]])q(s>0?x+a:x+2-a,E+b-1,1,1,I);}q(11,k===3?17:13,4,3,'#6a2030');q(12,k===3?18:14,2,2,'#f0788e');if(k===3){q(6,E+3,1,3,'#8fd8ff');q(19,E+3,1,3,'#8fd8ff')}}
  else{for(const x of [6,17]){q(x,E-1,3,4,I);q(x,E-1,1,1,k===3?C.w:C.b);q(x+2,E-1,1,1,k===3?C.w:C.b);q(x+1,E-1,1,2,'#ffffff');q(x+1,E+2,1,1,'#7a5a7a')}
    if(f==='t'){q(12,14,2,2,C.m);q(11,14,4,1,'#6a2030');q(11,15,4,3,'#f0788e');q(12,18,2,1,'#f0788e');q(12,15,1,3,'#ffa8b4')}}
  if(k===3){q(11,20,4,1,'#5e4a72')}
  if(k===2){for(const [x,h] of [[8,3],[12,5],[16,3]]){q(x,-1-h,2,h,'#fff3b0');q(x,-1-h,2,1,'#ffffff')}q(7,-2,12,3,'#ffe066');q(7,0,12,1,'#c47a1a');q(8,-1,1,1,'#ff6a7a');q(12,-1,2,1,'#7ab8ff');q(17,-1,1,1,'#ff6a7a')}return c})();
/* 안전모: 앞에 등이 달린 노란 모자 */
const mlHelm=(g,x,y,lit)=>{const O_='#7a4a14';[8,11,12,13,13,14].forEach((w,j)=>{px(g,x-w+1,y+j,w*2-2,1,O_);px(g,x-w+2,y+j,w*2-4,1,j<1?O_:'#ffd23f')});px(g,x-9,y+2,4,1,'#fff2a8');px(g,x-10,y+3,2,2,'#fff2a8');px(g,x-1,y+1,2,5,'#f0a828');px(g,x-15,y+6,30,3,O_);px(g,x-14,y+6,28,2,'#f5b52e');px(g,x-14,y+6,28,1,'#ffe88a');px(g,x-4,y+1,8,6,O_);px(g,x-3,y+2,6,4,lit?'#fffbe0':'#cfe0ea');px(g,x-2,y+3,2,1,'#ffffff')};
const mlCar=(g,x,y)=>{px(g,x-2,y-7,1,4,'#4f9a4a');px(g,x,y-8,1,5,'#6cc05c');px(g,x+2,y-7,1,4,'#4f9a4a');[3,3,3,2,2,1,1].forEach((w,j)=>{px(g,x-w,y-3+j,w*2+1,1,'#a84a1c');if(w>1)px(g,x-w+1,y-3+j,w*2-1,1,'#ff8a3c')});px(g,x-1,y-2,1,2,'#ffc08a')};
/* 손: 구멍 가장자리를 짚은 앞발 */
const mlPaw=(g,x,y,k)=>{const C=k===3?['#5e4a72','#fffaf6','#ffb3c4']:['#432530',k===2?'#ffb0a0':'#f2a898','#fff2e4'];for(const s of [-1,1]){const X=x+s*9-3;px(g,X,y,7,4,C[0]);px(g,X+1,y-1,5,1,C[0]);px(g,X+1,y,5,3,C[1]);for(let i=0;i<3;i++)px(g,X+1+i*2,y+3,1,k===3?1:2,C[2])}};
const MLP=i=>{const r=i/3|0,w=[58,63,68][r];return[120+(i%3-1)*w,63+r*31]};

/* ---------- 놀이판 배경: 달밤의 텃밭 ---------- */
const mlBack=()=>avBack('mole',(g,r)=>{['#171a45','#1d2152','#262a62','#333472','#443f80','#5a4a8a'].forEach((c,i)=>px(g,0,i*6,240,6,c));
  for(let i=0;i<34;i++){const x=r()*240,y=r()*26;px(g,x,y,1,1,r()<.3?'#ffe9a8':'#c4c8f0')}for(const [x,y] of [[30,8],[96,5],[150,12]]){px(g,x-1,y,3,1,'#fff6d0');px(g,x,y-1,1,3,'#fff6d0')}
  ell(g,205,14,11,11,'#5d5590');ell(g,205,14,9,9,'#ffeeb0');ell(g,203,12,6,6,'#fff8d8');px(g,208,16,3,2,'#ecd48c');px(g,202,19,2,1,'#ecd48c');px(g,209,9,2,1,'#ecd48c');
  for(let x=0;x<240;x++){const a=30+Math.sin(x/26)*4+Math.sin(x/11)*1.2,b=34+Math.sin(x/19+2)*3;px(g,x,a,1,14,'#2c3a62');px(g,x,b,1,12,'#25504f')}
  px(g,0,40,240,100,'#3f8a52'); // 풀밭
  for(let y=40;y<140;y+=10)for(let x=0;x<240;x+=20)if((x/20+(y/10|0))%2)px(g,x,y,20,10,'#469457');
  for(let i=0;i<150;i++){const x=r()*238,y=44+r()*94,c=r()<.5?'#5fb36a':'#327446';px(g,x,y,1,2,c);px(g,x+2,y+1,1,1,c)}
  for(let x=2;x<240;x+=12){px(g,x,31,8,12,'#4a2f3c');px(g,x+1,31,6,11,'#b98a68');px(g,x+1,31,2,11,'#d6aa84');px(g,x+2,29,4,2,'#4a2f3c');px(g,x+3,30,2,1,'#d6aa84')}px(g,0,34,240,1,'#4a2f3c');px(g,0,35,240,2,'#a0745a');px(g,0,39,240,1,'#4a2f3c'); // 울타리
  for(let i=0;i<=12;i++){const x=i*20,y=24+Math.abs(Math.sin(i*Math.PI/4))*4;if(i<12)for(let j=0;j<20;j++)px(g,x+j,24+Math.abs(Math.sin((i+j/20)*Math.PI/4))*4,1,1,'#2a2038');if(i){px(g,x-2,y+1,4,1,'#2a2038');px(g,x-2,y+2,4,4,['#ff8a9a','#ffd76a','#8fe0b0','#8fc8ff'][i%4]);px(g,x-1,y+2,1,2,'#ffffff')}}
  const tuft=(x,y)=>{for(const [a,h] of [[-3,3],[-1,5],[1,4],[3,3]])px(g,x+a,y-h,1,h,a<0?'#74c878':'#4fa45e')};
  const veg=(x,y,k)=>{ell(g,x,y+2,8,3,'#6a4634');ell(g,x,y+1,7,2,'#8a5f46');if(k){for(const [a,b] of [[-4,-1],[4,-1],[0,-4],[-2,-2],[2,-2]])ell(g,x+a,y+b-2,3,3,'#3f9a58');ell(g,x,y-4,4,3,'#a8e08a');px(g,x-2,y-6,2,1,'#e0ffc4')}else{for(const a of [-3,0,3]){px(g,x+a,y-6,1,6,'#5cba5e');px(g,x+a-1,y-5,1,2,'#7ed47a');px(g,x+a+1,y-3,1,1,'#7ed47a')}px(g,x-3,y,7,2,'#ff8a3c');px(g,x-2,y,2,1,'#ffc08a')}};
  for(const [x,y,k] of [[18,58,0],[222,58,1],[15,92,1],[225,92,0],[13,126,0],[227,126,1]])veg(x,y,k);
  for(const [x,y] of [[90,52],[150,54],[36,74],[204,76],[88,84],[152,84],[34,108],[206,108],[84,116],[156,116]])tuft(x,y);
  for(const [x,y,c] of [[92,76,'#ffd6e4'],[148,104,'#fff0a8'],[32,46,'#fff0a8'],[208,46,'#ffd6e4'],[88,134,'#fff0a8'],[154,135,'#ffd6e4']]){for(const [a,b] of [[-1,0],[1,0],[0,-1],[0,1]])px(g,x+a,y+b,1,1,c);px(g,x,y,1,1,'#ff9a5a')}
  for(let i=0;i<9;i++){const [x,y]=MLP(i);ell(g,x,y+5,25,8,'#2f6a42');ell(g,x,y+2,24,9,'#5b3a30');ell(g,x,y+1,23,8,'#8f6248');ell(g,x,y,21,6,'#a87a58');for(let j=0;j<11;j++){const a=r()*TAU;px(g,x+Math.cos(a)*20,y+1+Math.sin(a)*6.5,2,1,r()<.5?'#c69a72':'#6e4836')}ell(g,x,y+1,17,5,'#4a2c2c');ell(g,x,y+2,16,4,'#24141e')}});
/* 두더지 앞을 가리는 흙 둔덕 */
const mlRim=(g,x,y)=>{for(let i=-20;i<=20;i++){const u=Math.sqrt(1-(i/21)**2),a=Math.round(y+1+5*Math.sqrt(Math.max(0,1-(i/17.5)**2))),b=Math.round(y+1+8*u);px(g,x+i,a,1,Math.max(1,b-a),'#8f6248');px(g,x+i,a,1,1,'#c69a72');px(g,x+i,b,1,1,'#5b3a30')}for(const [a,b,c] of [[-13,6,'#a87a58'],[-6,7,'#74503c'],[3,8,'#b88a64'],[10,7,'#74503c'],[15,5,'#a87a58']])px(g,x+a,y+b,3,1,c)};
/* 뿅망치. d 0 들고 있음, 1 내려침 */
const mlHam=(g,x,y,d,big)=>{g.save();g.translate(Math.round(x),Math.round(y));g.rotate(.55-d*1.05);px(g,-2,4,5,27,'#5b3426');px(g,-1,4,3,26,'#ffd76a');px(g,-1,4,1,26,'#fff2b0');px(g,-2,24,5,7,'#5b3426');px(g,-1,25,3,5,'#4f8fd8');
  const s=big?1:0;px(g,-14-s,-9,29+s*2,14,'#6a1428');px(g,-13-s,-8,27+s*2,12,'#ef4a62');px(g,-13-s,-8,27+s*2,3,'#ff9aa6');px(g,-13-s,2,27+s*2,2,'#b82a48');for(const a of [-9,8]){px(g,a,-8,2,12,'#c23450')}for(const a of [-1,1]){px(g,a<0?-16-s:14+s,-10,3,16,'#6a1428');px(g,a<0?-15-s:14+s,-9,2,14,'#ffe9a8')}
  for(const [a,b,w] of [[0,-6,1],[-1,-5,3],[-3,-4,7],[-2,-3,5],[-2,-2,2],[1,-2,2],[-3,-1,2],[2,-1,2]])px(g,a,b,w,1,'#ffe066');g.restore()};
const mlStar=(g,x,y,c)=>{px(g,x-2,y,5,1,c);px(g,x,y-2,1,5,c);px(g,x-1,y-1,3,3,c);px(g,x,y,1,1,'#ffffff')};

const mlRush=()=>av.st==='play'&&av.at>av.q.sec-9;
AGP.mole={init(){Object.assign(av,{H:Array(9).fill(null),nx:.35,c:4,hm:0,cb:0,bits:[],hats:[],ox:av.mx,oy:av.my,px:120,py:60,rsh:0,sh:0,lg:0})},
  near(x,y,m=30){let b=-1;for(let i=0;i<9;i++){const [a,d]=MLP(i),q=Math.hypot((a-x)*.9,d-9-y);if(q<m){m=q;b=i}}return b},
  spawn(){const E=[...av.H.keys()].filter(i=>!av.H[i]);if(E.length<4)return;const q=Math.random(),u=av.at/av.q.sec,k=q<.07?2:q<.21&&u>.12?1:q<.36?3:0,L=(k===2?.78:k===1?1.75:k===3?1.35:1.3)-u*.38;av.H[E[R(E.length)]]={a:0,L,k,b:0,hp:k===1?2:1}},
  step(dt){if(av.mx!==av.ox||av.my!==av.oy){av.ox=av.mx;av.oy=av.my;const i=this.near(av.mx,av.my,60);if(i>=0)av.c=i}
    av.hm=Math.max(0,av.hm-dt);av.sh=Math.max(0,av.sh-dt);if(!av.rsh&&mlRush()){av.rsh=av.at;[12,16,19,24].forEach((n,j)=>bell(hz(n),j*.07,.1,.4))}
    for(let i=0;i<9;i++){const h=av.H[i];if(!h)continue;h.a+=dt;if(h.w)h.w=Math.max(0,h.w-dt);if(h.b){if((h.b+=dt)>.5)av.H[i]=null}else if(h.a>h.L)av.H[i]=null}
    if((av.nx-=dt)<0){this.spawn();const u=av.at/av.q.sec;av.nx=mlRush()?.27+Math.random()*.1:.62-u*.22+Math.random()*.14;if(u>.3&&Math.random()<.22)this.spawn()}},
  hit(i){if(av.hm>.13)return;av.hm=.24;av.lg=i;const h=av.H[i],[x,y]=MLP(i);if(!h||h.b||h.a<.05){clack(.15);if(!h?.b){if(av.cb>=10)avBad(x,y-10,'앗!');av.cb=0}return}
    av.sh=.12;if(h.k===3){h.b=.01;av.cb=0;av.s=Math.max(0,av.s-3);avBad(x,y-14,'-3');bell(hz(2),.08,.14,.3);return}
    clack(.4);bell(hz(24),0,.05,.3);bell(hz(31),.05,.07,.22);av.cb++;const m=av.cb>10?1:0;for(let j=0;j<8;j++){const a=j/8*TAU;av.bits.push({x,y:y-16,vx:Math.cos(a)*48,vy:Math.sin(a)*34-26,a:0,c:h.k===2?'#ffe066':j%2?'#fff2b8':'#ffb86a',s:j%2})}
    if(--h.hp>0){h.w=.16;h.L=Math.max(h.L,h.a+.8);av.hats.push({x,y:y-24,vx:(i%3-1||(Math.random()<.5?-1:1))*46,vy:-95,a:0});avGood(x,y-14,1+m,'#ffe066');return}
    h.b=.01;avGood(x,y-14,[1,2,5][h.k]+m,h.k===2?'#ffe066':'#fff2b8');if(av.cb===10){toast('열 번 연속! 이제부터 1점씩 더 받아요');[12,16,19].forEach((n,j)=>bell(hz(n+5),j*.06,.09,.4))}},
  tap(x,y){const b=this.near(x,y,34);if(b>=0){av.c=b;this.hit(b)}},key(){this.hit(av.c)},num(n){av.c=n-1;this.hit(n-1)},
  dir(d){const x=av.c%3,y=av.c/3|0;av.c=(d==='left'?Math.max(0,x-1):d==='right'?Math.min(2,x+1):x)+3*(d==='up'?Math.max(0,y-1):d==='down'?Math.min(2,y+1):y)},
  one(g,i,h,t){const [x,y]=MLP(i),v=Math.min(1,h.a/.13),u=h.b?h.b<.3?1:Math.max(0,1-(h.b-.3)/.2):Math.min(v,Math.max(0,(h.L-h.a)/.13)),sq=h.b?h.b<.07?.7:h.b<.13?.84:.94:h.w?.84:h.a<.2&&h.a>.1?1.08:1,H=Math.round(31*sq),up=Math.round(u*(H-7)),f=h.b||h.w?'h':h.k<3&&h.L-h.a<.34&&h.a>.3?'t':'n',W=Math.round(32*(2-sq>1.2?1.14:1)),bob=!h.b&&u===1?Math.round(Math.sin(t/130+i)*.6):0;
    g.save();g.beginPath();g.rect(x-26,y-44,52,46);g.rect(x-16,y+1,33,4);g.rect(x-12,y+4,25,2);g.clip();const top=y+7-up+bob; // top은 머리 꼭대기
    g.drawImage(mlOf(h.k,f),0,0,32,34,x-(W>>1),top-Math.round(8*sq),W,Math.round(34*sq));if(h.k===1&&h.hp>1)mlHelm(g,x,top-4,Math.floor(t/300)%2);
    g.restore();mlRim(g,x,y);if(u>.75){mlPaw(g,x,y+1,h.k);if(h.k===3&&!h.b)mlCar(g,x+16,y)}
    if(h.k===2&&!h.b&&u>.6)for(const [a,b,c] of [[-18,-20,0],[17,-26,2],[19,-8,4]])if(Math.floor(t/140+c)%5<2)mlStar(g,x+a,y+b,'#fff3b0');
    if(h.b>.08&&h.k<3)for(let j=0;j<3;j++){const a=t/170+j*TAU/3;mlStar(g,Math.round(x+Math.cos(a)*14),Math.round(top-3+Math.sin(a)*4),'#ffe066')}},
  draw(g,t,p){const live=p||av.st==='end',H=live?av.H:[{k:0,a:.5,L:3},null,{k:2,a:.5,L:3},null,null,null,{k:1,a:.5,L:3,hp:2},null,{k:3,a:.5,L:3}],dt=Math.min(.05,(t-(this.t||t))/1000);this.t=t;g.save();if(av.sh>0)g.translate(0,av.sh>.06?1:0);
    g.drawImage(mlBack(),0,0);for(let i=0;i<14;i++){const x=(i*53+t/60*(i%2?.6:-.5))%240,y=50+(i*37)%80+Math.sin(t/700+i)*6;if(Math.sin(t/480+i*2)>.1){px(g,(x+240)%240,y,1,1,'#f4ffa0')}} // 반딧불이
    if(p){const [x,y]=MLP(av.c);for(const s of [-1,1]){px(g,x+s*25-(s>0?4:0),y-6,5,1,'#fff6c8');px(g,x+s*25,y-6,1,4,'#fff6c8');px(g,x+s*25-(s>0?4:0),y+11,5,1,'#fff6c8');px(g,x+s*25,y+8,1,4,'#fff6c8')}}
    for(let i=0;i<9;i++)if(H[i])this.one(g,i,H[i],t);
    if(live){av.bits=av.bits.filter(b=>(b.a+=dt)<.5);for(const b of av.bits){b.vy+=170*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.s?mlStar(g,Math.round(b.x),Math.round(b.y),b.c):px(g,b.x,b.y,2,2,b.c)}
      av.hats=av.hats.filter(b=>(b.a+=dt)<.9);for(const b of av.hats){b.vy+=260*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;g.save();g.translate(Math.round(b.x),Math.round(b.y));g.rotate(b.a*7*Math.sign(b.vx));mlHelm(g,0,-4,0);g.restore()}}
    if(p){const [x,y]=MLP(av.hm?av.lg:av.c),d=av.hm>.18?(.24-av.hm)/.06:av.hm>.1?1:av.hm/.1,X=x+21-d*18,Y=y-36+d*13;av.px+=(X-av.px)*(av.hm?1:Math.min(1,dt*26));av.py+=(Y-av.py)*(av.hm?1:Math.min(1,dt*26));mlHam(g,av.px,av.py,d,d===1);if(d===1){for(const [a,b] of [[-20,-4],[18,-10],[-14,-16]])px(g,x+a,y-14+b,3,1,'#ffffff')}
      const tx=(s,x,y,c,z=9)=>{g.font=`bold ${z}px Galmuri11,sans-serif`;g.textAlign='center';g.fillStyle='#1a1530';for(const [a,b] of [[-1,0],[1,0],[0,-1],[0,1]])g.fillText(s,x+a,y+b);g.fillStyle=c;g.fillText(s,x,y)};
      if(av.cb>=3)tx(`${av.cb}번 연속!`,40,14,av.cb>=10?'#ffe066':'#ffffff');if(av.rsh&&av.at-av.rsh<1.6)tx('두더지 대소동!',120,24+Math.sin(t/60)*1.5,Math.floor(t/120)%2?'#ffe066':'#ff9aa6',14)}
    g.restore()}};

/* ---------- 도박칸에 놓인 기계 ---------- */
const MLS=['..kkkk','.kblll','kbllbb','kbbebb','kbbebm','kbcmmp','kbbmmp','kdbbmm','kdbnnn','kdbnnn','kdbnnn'];
const mlTiny=(()=>{const S={};return k=>S[k]||=(()=>{const c=mkc(12,14),g=c.getContext('2d'),C={...MLC[k],e:'#2a1826'};MLS.forEach((r,j)=>[...r].forEach((s,i)=>{if(s==='.')return;px(g,i,j+3,1,1,C[s]);px(g,11-i,j+3,1,1,C[s])}));if(k===2){px(g,3,1,6,3,'#c47a1a');px(g,3,0,1,3,'#ffe066');px(g,8,0,1,3,'#ffe066');px(g,5,0,2,3,'#ffe066');px(g,4,2,4,1,'#ffe066')}return c})()})();
const mlCab=(()=>{let c;return()=>c||=(()=>{c=mkc(64,68);const g=c.getContext('2d'),K='#2c1626';
  // 뒤판 간판
  px(g,5,3,54,30,K);px(g,8,1,48,3,K);px(g,14,0,36,1,K);px(g,6,4,52,28,'#d8425c');px(g,9,2,46,2,'#ff8a96');px(g,6,4,52,1,'#ff8a96');px(g,6,4,2,28,'#ef6a7c');px(g,56,4,2,28,'#a82a48');
  px(g,10,6,44,18,K);px(g,11,7,42,16,'#22285e');px(g,11,17,42,6,'#3f8a52');px(g,11,17,42,1,'#6cc070');for(const [x,y] of [[14,9],[20,13],[45,9],[49,14],[25,8]])px(g,x,y,1,1,'#ffe9a8');ell(g,43,12,3,3,'#fff0b0');
  // 옆 기둥과 놀이판
  px(g,1,30,62,28,K);px(g,2,31,60,26,'#b8324e');px(g,2,31,2,26,'#ef6a7c');px(g,60,31,2,26,'#8a2040');px(g,5,31,54,21,K);px(g,6,32,52,19,'#3f8a52');for(let y=0;y<19;y+=5)for(let x=0;x<52;x+=8)if((x/8+y/5)%2<1)px(g,6+x,32+y,Math.min(8,52-x),Math.min(5,19-y),'#4c9c5c');
  for(const [x,y] of [[9,49],[30,34],[53,48],[31,49]]){px(g,x,y,1,2,'#8ade8a');px(g,x+2,y,1,2,'#8ade8a')}
  // 앞판
  px(g,2,53,60,13,K);px(g,3,53,58,12,'#d8425c');px(g,3,53,58,2,'#ffe066');px(g,3,55,58,1,'#c47a1a');px(g,3,57,2,8,'#ef6a7c');px(g,59,57,2,8,'#a82a48');px(g,8,58,14,6,K);px(g,9,59,12,4,'#ffe9a8');px(g,11,60,8,1,'#c47a1a');px(g,11,62,5,1,'#c47a1a');px(g,42,58,12,6,K);px(g,43,59,10,4,'#5a6488');px(g,47,59,2,4,'#1a1530');px(g,43,59,10,1,'#a9b4d8');px(g,5,66,8,2,K);px(g,51,66,8,2,K);
  // 앞판 가운데 별
  for(const [a,b,w] of [[31,57,2],[30,58,4],[27,59,10],[28,60,8],[29,61,6],[28,62,3],[33,62,3],[28,63,2],[34,63,2]])px(g,a,b,w,1,'#ffe066');return c})()})();
DRAW.molem=(g,o,t)=>{g.drawImage(mlCab(),0,0);const bl=Math.floor(t/260);for(let i=0;i<9;i++)px(g,9+i*5.5,4,2,2,(i+bl)%3?'#ffd0a0':'#fffbe0'); // 간판 전구
  for(const x of [7,55])for(let i=0;i<4;i++)px(g,x,8+i*4,2,2,(i+bl)%3?'#c47a1a':'#fffbe0');
  const s=Math.sin(t/420);g.save();g.beginPath();g.rect(11,7,42,16);g.clip();g.drawImage(mlTiny(0),25,10+Math.round(s*1));px(g,24,20,14,3,'#8f6248');px(g,24,20,14,1,'#c69a72');g.restore();
  // 구멍 다섯 개: 번갈아 고개를 내민다
  [[15,38],[32,38],[49,38],[23,47],[41,47]].forEach(([x,y],i)=>{ell(g,x,y,7,3,'#8f6248');ell(g,x,y,5,2,'#24141e');const n=Math.floor(t/900+i*.37),u=(t/900+i*.37)%1,k=(n*7+i*5)%11,up=k<4?Math.round(Math.sin(Math.min(1,u*1.05)*Math.PI)**.6*9):0;if(up>1){g.save();g.beginPath();g.rect(x-7,y-14,14,15);g.clip();g.drawImage(mlTiny(k===3?2:0),x-6,y-2-up);g.restore()}for(let a=-6;a<=6;a++)px(g,x+a,y+1+Math.round(1.6*Math.sqrt(1-(a/7)**2)),1,1,'#c69a72')});
  // 오른쪽에 걸어 둔 뿅망치
  px(g,57,34,2,17,'#5b3426');px(g,57,34,1,16,'#ffd76a');px(g,52,27,12,8,'#6a1428');px(g,53,28,10,6,'#ef4a62');px(g,53,28,10,2,'#ff9aa6');px(g,51,26,2,10,'#6a1428');px(g,63,26,1,10,'#6a1428');px(g,52,27,1,8,'#ffe9a8')};
