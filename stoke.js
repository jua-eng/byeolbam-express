/* ===== 기관실 석탄 넣기 =====
   화구 셋에 사는 불꽃이 꺼지지도 넘치지도 않게 석탄을 떠 넣는다. 놀이 틀(점수, 시간, 은화)은 arcade.js의 것을 쓴다. ARC[6], 기록은 G.arc[7].
   av.F 불꽃 셋 {f 세기 0~1.3, r 줄어드는 빠르기, sm 연기 나는 시간, hp 기뻐하는 시간} · av.Q 날아가는 석탄 {i 화구, a 흐른 시간, k 1이면 별석탄} · av.sp 고구마 {i 화구, g 익은 정도} */
ARC[6]={t:'stoke',b:7,n:'석탄 넣기',o:'석탄 통',d:'까만 석탄과 삽 한 자루.',a:'석탄을 넣는다',sec:30,per:6,top:20,need:[6],u:'점',
  how:'불꽃이 작아졌을 때 석탄을 넣으면 3점, 아직 기운이 있으면 1점이다. 활활 타는데 또 넣으면 콜록거리며 2점을 잃는다. 막대가 셋 다 초록이면 점수가 저절로 오른다. 별석탄은 넘치지 않고 5점을 더 준다. 고구마가 놓인 불을 잘 지키면 노릇하게 구워져 6점이다.',
  rule:'6점마다 은화 1닢, 20닢까지. 친구가 기관실에 함께 있으면 1닢을 더 받는다.',key:'화구를 누르거나, 왼쪽 오른쪽 방향키로 고르고 E, 스페이스로 넣는다. 숫자 1~3을 누르면 바로 넣는다.'};
const SKX=[60,120,180],SKB=82,SKFLY=.32,SKLO=.5,SKHI=1.02,SKADD=.42;
const skWarm=f=>f>=SKLO&&f<=SKHI;

/* 바뀌지 않는 배경: 무쇠 화실 앞판과 바닥 */
const skArch=(g,cx,w,top,bot,c)=>{for(let y=top;y<=bot;y++){const u=y<top+w?Math.sqrt(1-((top+w-y)/w)**2):1,q=Math.round(w*u);px(g,cx-q,y,q*2+1,1,c)}};
const skBack=()=>avBack('stoke',(g,r)=>{px(g,0,0,240,140,'#2a2740');for(let x=0;x<240;x+=24)px(g,x,0,1,34,'#211e34');px(g,0,0,240,2,'#4a4568');
  // 창틀 (안쪽 풍경은 움직인다)
  px(g,50,1,140,30,'#1c1626');px(g,51,2,138,28,'#c9a35a');px(g,51,2,138,1,'#f6e0a0');px(g,51,29,138,1,'#8a6a34');px(g,54,5,132,22,'#1c1626');
  // 화실 앞판
  px(g,4,33,232,62,'#171425');px(g,5,34,230,59,'#474d6e');px(g,5,34,230,2,'#7f88ae');px(g,5,36,230,1,'#5c6488');px(g,5,88,230,5,'#33385a');for(let i=0;i<220;i++)px(g,6+r()*227,38+r()*49,2,1,r()<.5?'#424868':'#4e5578');
  for(let x=10;x<232;x+=11)for(const y of [39,90]){px(g,x,y,3,3,'#2a2e48');px(g,x,y,2,2,'#a9b2d4');px(g,x,y,1,1,'#e0e6fa')}
  px(g,5,33,230,1,'#c9a35a');px(g,0,94,240,1,'#c9a35a');
  // 놋쇠 관
  for(const x of [12,226]){px(g,x-3,34,8,59,'#1f1a2c');px(g,x-2,34,6,59,'#a8683a');px(g,x-1,34,2,59,'#e8b078');px(g,x+3,34,1,59,'#7a4626');for(const y of [46,64,82]){px(g,x-4,y,10,4,'#1f1a2c');px(g,x-3,y,8,3,'#d8a850');px(g,x-3,y,8,1,'#fff0b0')}}
  for(const cx of SKX){skArch(g,cx,27,42,88,'#171425');skArch(g,cx,26,43,87,'#c9a35a');skArch(g,cx,25,44,87,'#8a5c2c');for(const [a,b] of [[-26,60],[-24,51],[-16,45],[-6,43],[5,43],[15,45],[23,51],[25,60],[-26,72],[25,72]])px(g,cx+a,b,2,2,'#fff0b0');
    skArch(g,cx,23,46,87,'#3a1c22');for(let y=50;y<86;y+=5)for(let x=-22;x<22;x+=8){const o=(y/5|0)%2*4;if(Math.abs(x+o)<19-(y<56?(56-y)*1.1:0))px(g,cx+x+o,y,6,3,'#5a2a2c')}skArch(g,cx,19,51,87,'#241019');
    px(g,cx-27,86,55,4,'#171425');px(g,cx-26,86,53,3,'#6a7298');px(g,cx-26,86,53,1,'#b4bcdc');for(let i=-24;i<=24;i+=6)px(g,cx+i,87,2,2,'#33385a')}
  for(const x of [90,150]){for(const [a,b,w] of [[0,-4,1],[-1,-3,3],[-4,-1,9],[-3,0,7],[-2,1,5],[-3,2,3],[1,2,3]])px(g,x+a,64+b,w,1,'#f0c860');px(g,x,62,1,3,'#fff6cc')}
  // 바닥과 석탄 더미
  px(g,0,95,240,45,'#54443c');for(let y=95;y<140;y+=9){px(g,0,y,240,1,'#40332e');for(let x=(y/9|0)%2*26-8;x<240;x+=52)px(g,x,y,1,9,'#40332e')}for(let i=0;i<60;i++)px(g,r()*236,97+r()*42,4,1,r()<.5?'#5f4e44':'#493a34');
  for(const cx of SKX)for(let i=0;i<14;i++){g.fillStyle=`rgba(255,150,60,${.12*(1-i/14)})`;g.fillRect(Math.round(cx-24-i*.4),95+i*2,Math.round(49+i*.8),2)}
  for(const [X,s] of [[18,1],[222,-1]]){ell(g,X,134,26,7,'#2c2320');for(const [a,b,w] of [[-22,128,44],[-18,122,36],[-12,116,24],[-6,111,12]])px(g,X+a,b,w,8,'#14151f');for(let i=0;i<30;i++){const y=112+r()*22,q=(y-108)*.9,x=X+(r()*2-1)*q;px(g,x-2,y-1,6,5,'#14151f');px(g,x-1,y,4,3,'#343a50');px(g,x-1,y,2,1,'#7a84a4')}}});

/* 불꽃: 세기에 따라 키와 얼굴이 달라진다 */
function skFire(g,cx,F,t,i){const f=F.f,B=SKB+4,lo=f<SKLO,hot=f>SKHI,h=Math.round(f<=.02?0:7+Math.min(f,1.25)*27),w=Math.round(8+Math.min(f,1.1)*10.5);g.save();g.beginPath();g.rect(cx-19,51,39,36);g.clip();
  // 달아오른 숯
  for(let a=-17;a<=17;a+=5){const q=Math.sin(t/300+a+i*2);px(g,cx+a-1,B-3-(Math.abs(a)<9?1:0),5,5,'#1c1219');px(g,cx+a,B-2-(Math.abs(a)<9?1:0),3,2,f>.02?q>0?'#ff8a3c':'#c8402a':'#4a4250')}
  if(h){const C=lo?['#a83224','#e0542c','#ff9a42','#ffd890']:hot?['#c01c30','#f04a2c','#ff9a3c','#ffe27a']:['#d8382a','#ff7a2c','#ffc03c','#fff2a4'];g.fillStyle=`rgba(255,120,40,${.1+Math.min(f,1)*.16})`;g.fillRect(cx-19,51,39,36);
    for(let k=0;k<4;k++){const W=w*(1-k*.2),H=h*(1-k*.2);for(let a=-Math.round(W);a<=W;a++){const u=a/(W+.5),tg=Math.sin(a*.62+t/115+i*2+k)*.13+Math.sin(a*1.25-t/85+k*2)*.07,y=H*(Math.pow(Math.max(0,1-Math.abs(u)**1.7),.72)+tg*(1-Math.abs(u)));if(y>0)px(g,cx+a,B-Math.round(y),1,Math.round(y),C[k])}}
    for(let k=0;k<3;k++){const q=(t/900+k/3+i*.2)%1;if(f>.3)px(g,cx+Math.sin(k*4+i+t/400)*w*.8,B-h*.6-q*24,1,2,q<.5?'#fff2a4':'#ff9a3c')}
    // 얼굴
    const y=B-Math.round(clamp(h*.42,5,15)),I='#5a1c1c',bl=(t/1000+i*1.3)%3.4<.13;
    if(F.sm>0){for(const s of [-5,3]){px(g,cx+s,y-2,1,1,I);px(g,cx+s+2,y-2,1,1,I);px(g,cx+s+1,y-1,1,1,I);px(g,cx+s,y,1,1,I);px(g,cx+s+2,y,1,1,I)}px(g,cx-1,y+3,3,3,I)}
    else if(f<.24){px(g,cx-4,y,3,1,I);px(g,cx+2,y,3,1,I);px(g,cx,y+2,1,1,I)}
    else if(lo){px(g,cx-4,y-1,2,2,I);px(g,cx+3,y-1,2,2,I);px(g,cx-5,y-3,2,1,I);px(g,cx+4,y-3,2,1,I);px(g,cx-1,y+3,3,1,I);px(g,cx-2,y+4,1,1,I);px(g,cx+2,y+4,1,1,I);px(g,cx+6,y,1,2,'#9fdcff')}
    else if(F.hp>0||bl){for(const s of [-5,3]){px(g,cx+s,y-1,1,1,I);px(g,cx+s+1,y-2,1,1,I);px(g,cx+s+2,y-1,1,1,I)}px(g,cx-1,y+1,3,2,I);px(g,cx,y+2,1,1,'#ff9a9a')}
    else{for(const s of [-4,3]){px(g,cx+s,y-2,2,3,I);px(g,cx+s,y-2,1,1,'#ffffff')}if(hot){px(g,cx-1,y+2,3,1,I);px(g,cx-5,y-4,3,1,I);px(g,cx+3,y-4,3,1,I)}else{px(g,cx-1,y+2,3,1,I);px(g,cx-2,y+1,1,1,I);px(g,cx+2,y+1,1,1,I)}}
    if(!lo){px(g,cx-7,y+1,2,1,'#ff7a6a');px(g,cx+6,y+1,2,1,'#ff7a6a')}}
  g.restore()}
/* 불꽃 옆 온도 막대: 초록 칸 안이면 기운차다 */
function skBar(g,cx,f,t){const x=cx+21,y=54,h=30,Y=v=>Math.round(y+h-clamp(v/1.3,0,1)*h);px(g,x-1,y-1,5,h+2,'#171425');px(g,x,y,3,h,'#2c2338');px(g,x,Y(SKHI),3,Y(SKLO)-Y(SKHI),'#3c7a50');const c=f<SKLO?f<.24&&Math.floor(t/160)%2?'#ffffff':'#7ab8ff':f>SKHI?'#ff5a4a':'#8ff0a0';px(g,x,Y(f),3,y+h-Y(f),c);px(g,x,Y(f),1,y+h-Y(f),mix(c,'#ffffff',.5))}
const skLump=(g,x,y,star,s=1)=>{x=Math.round(x);y=Math.round(y);if(star){for(const [a,b,w] of [[0,-5,1],[-1,-4,3],[-1,-3,3],[-5,-2,11],[-4,-1,9],[-3,0,7],[-3,1,7],[-4,2,3],[2,2,3],[-4,3,2],[3,3,2]])px(g,x+a,y+b,w,1,'#ffd84f');px(g,x-1,y-3,1,3,'#fff6c0');px(g,x-3,y-1,2,1,'#fff6c0');px(g,x-2,y,1,1,'#5a3a1c');px(g,x+2,y,1,1,'#5a3a1c')}
  else{px(g,x-4,y-2,9,5,'#14151f');px(g,x-2,y-4,6,8,'#14151f');px(g,x-3,y-1,7,3,'#3a4058');px(g,x-1,y-3,4,2,'#4a5270');px(g,x-1,y-3,2,1,'#a4b0d4');if(s>1){px(g,x-8,y,5,4,'#14151f');px(g,x-7,y,3,2,'#3a4058');px(g,x+4,y,5,4,'#14151f');px(g,x+5,y,3,2,'#3a4058')}}};
/* 삽. x,y 손잡이를 쥔 곳, a 기울기 */
const skShov=(g,x,y,a,load)=>{g.save();g.translate(Math.round(x),Math.round(y));g.rotate(a);px(g,-1,-14,4,26,'#4a2a1c');px(g,0,-14,2,26,'#c8925c');px(g,0,-14,1,26,'#ecc08a');px(g,-4,10,10,4,'#4a2a1c');px(g,-3,11,8,2,'#d8a850');px(g,-6,-29,14,16,'#1f2234');px(g,-5,-28,12,14,'#8a94b4');px(g,-5,-28,12,2,'#d0d8f0');px(g,-5,-28,2,14,'#b4bcd8');px(g,5,-28,2,14,'#5c6484');px(g,0,-19,2,6,'#5c6484');if(load){load>1?skLump(g,1,-24,1):skLump(g,1,-23,0,2)}g.restore()};
const skPot=(g,x,y,q,t)=>{const c=q>=1?['#5a2438','#b0586a','#d88a8a']:['#4a1c34','#a03c60','#d0708a'];ell(g,x,y,8,4,c[0]);ell(g,x,y,7,3,c[1]);px(g,x-5,y-2,6,1,c[2]);px(g,x-9,y,2,1,c[0]);px(g,x+8,y-1,2,1,c[0]);if(q>=1){ell(g,x,y-1,4,1,'#ffd35a');px(g,x-2,y-2,4,1,'#fff0a0')}else if(q>.05){px(g,x-9,y+6,19,3,'#171425');px(g,x-8,y+7,17*q,1,'#ffd35a')}for(let i=0;i<2;i++){const u=(t/900+i/2)%1;if(q>.3){g.globalAlpha=(1-u)*.7;px(g,x-3+i*6+Math.sin(t/200+i)*1.5,y-5-u*9,2,2,'#ffffff');g.globalAlpha=1}}};

AGP.stoke={init(){Object.assign(av,{F:[.78,.5,.92].map((f,i)=>({f,r:.95+i*.06+Math.random()*.1,sm:0,hp:0})),Q:[],c:1,cd:0,nq:-1,px:av.px||120,sw:0,n:0,star:0,sp:null,nsp:6,all:0,al:0,sm_:[],trk:av.trk||0})},
  load(){av.n++;av.star=av.n%7===5?1:0},
  shoot(i){if(av.cd>0){if(av.cd<.22)av.nq=i;return}av.c=i;av.cd=.36;av.sw=.3;av.nq=-1;av.Q.push({i,a:0,k:av.star,x0:av.px});clack(.18);bell(hz(-12),0,.05,.12);this.load()},
  land(q){const F=av.F[q.i],x=SKX[q.i],y=58,was=F.f;for(let j=0;j<7;j++)av.sm_.push({x:x+(Math.random()-.5)*16,y:78,vx:(Math.random()-.5)*50,vy:-50-Math.random()*50,a:0,c:q.k?'#ffe58a':pick(['#ffb45c','#ff7a3c','#fff2a4']),s:1});
    if(q.k){F.f=clamp(was+.5,.85,1);F.hp=.7;avGood(x,y,(was<SKLO?3:1)+5,'#ffe066');bell(hz(24),.06,.06,.3);return}
    F.f=was+SKADD;if(F.f>SKHI+.06){F.sm=1;F.f=1.2;av.s=Math.max(0,av.s-2);avBad(x,y,'콜록! -2');if(av.sp?.i===q.i&&av.sp.g<1)av.sp.g=Math.max(0,av.sp.g-.4);return}
    F.hp=.55;bell(hz(-8),0,.06,.25);avGood(x,y,was<SKLO?3:1,was<SKLO?'#fff2b8':'#ffcf9a')},
  step(dt){const u=av.at/av.q.sec;av.cd=Math.max(0,av.cd-dt);av.sw=Math.max(0,av.sw-dt);if(!av.cd&&av.nq>=0)this.shoot(av.nq);
    for(const F of av.F){const was=F.f;F.f=Math.max(0,F.f-dt*(.1+u*.095)*F.r*(F.f>SKHI?1.7:1));F.sm=Math.max(0,F.sm-dt);F.hp=Math.max(0,F.hp-dt);if(was>.02&&F.f<=.02){F.f=0;const i=av.F.indexOf(F);avBad(SKX[i],58,'불이 꺼졌어요')}}
    for(const q of av.Q)if((q.a+=dt)>=SKFLY){q.d=1;this.land(q)}av.Q=av.Q.filter(q=>!q.d);
    if(av.F.every(F=>skWarm(F.f))){av.al+=dt;if((av.all+=dt)>=1){av.all-=1;av.s+=1;av.fx.push({x:120,y:42,c:'#ffb86a',a:0,t:'활활! +1'});bell(hz(16),0,.05,.25)}}else av.al=av.all=0;
    if(!av.sp){if(av.at>av.nsp&&av.q.sec-av.at>5.5){av.sp={i:R(3),g:0,a:0};bell(hz(12),0,.07,.3);bell(hz(9),.08,.07,.3)}}
    else{const S=av.sp;S.a+=dt;if(S.g<1){if(skWarm(av.F[S.i].f)&&(S.g+=dt/3.2)>=1){S.o=0;S.g=1;avGood(SKX[S.i],74,6,'#ffd35a');ding()}}else if((S.o+=dt)>.9){av.sp=null;av.nsp=av.at+4.5}}},
  tap(x){this.shoot(x<90?0:x<150?1:2)},key(){this.shoot(av.c)},num(n){if(n<4)this.shoot(n-1)},dir(d){if(d==='left')av.c=Math.max(0,av.c-1);if(d==='right')av.c=Math.min(2,av.c+1)},
  draw(g,t,p){const live=p||av.st==='end',dt=Math.min(.05,(t-(this.t||t))/1000);this.t=t;const F=live?av.F:[{f:.3},{f:.88,hp:Math.sin(t/900)>.3?1:0},{f:.66}],heat=F.reduce((a,q)=>a+Math.min(q.f,1),0)/3;
    g.drawImage(skBack(),0,0);
    // 창밖: 불이 셀수록 빨리 달린다
    const tr=av.trk=(av.trk||0)+dt*(p?14+heat*heat*150:16);g.save();g.beginPath();g.rect(55,6,130,20);g.clip();['#181b48','#232759','#33346c','#4c4583'].forEach((c,i)=>px(g,55,6+i*5,130,5,c));for(let i=0;i<16;i++){const x=55+((i*37-tr*.04)%132+132)%132;px(g,x,7+(i*7)%11,1,1,i%4?'#c4c8f0':'#ffe9a8')}ell(g,160,12,4,4,'#ffeeb0');px(g,161,12,2,1,'#e8d08c');
    for(let x=55;x<185;x++){const a=18+Math.sin((x+tr*.25)/15)*2.4+Math.sin((x+tr*.25)/6)*.8;px(g,x,a,1,9,'#2c3a66')}for(let i=0;i<11;i++){const x=55+((i*14-tr*.6)%154+154)%154-10,h=6+(i*5)%5;for(let j=0;j<h;j++)px(g,x-j*.42,24-h+j,1+j*.84,1,'#1f5a52');px(g,x,24,1,2,'#3a2a2a')}px(g,55,24,130,2,'#2c6a4c');for(let i=0;i<8;i++)px(g,55+((i*19-tr*1.5)%150+150)%150-8,24,5,1,'#5cae6a');g.restore();px(g,119,5,2,22,'#c9a35a');px(g,119,5,1,22,'#f6e0a0');
    // 압력계와 증기 등
    for(const X of [28,212]){ell(g,X,17,14,14,'#171425');ell(g,X,17,13,13,'#c9a35a');ell(g,X,17,11,11,'#fff6e0')}for(let i=0;i<=10;i++){const a=-2.2+i*.44;px(g,28+Math.sin(a)*9,17-Math.cos(a)*9,1.5,1.5,i<4?'#5a9ae0':i<9?'#4cae68':'#e0504a')}const na=-2.2+heat*3.9+Math.sin(t/90)*.04;for(let i=0;i<9;i++)px(g,28+Math.sin(na)*i,17-Math.cos(na)*i,1.5,1.5,'#d8303c');ell(g,28,17,2,2,'#3a2a3a');
    {const n=Math.round(av.star||!live?1:0),b=n?.6+.4*Math.sin(t/160):.25;g.save();g.beginPath();g.rect(200,5,25,25);g.clip();skLump(g,212,18,1);if(!n){g.globalAlpha=.72;ell(g,212,17,11,11,'#8a7a62');g.globalAlpha=1}g.restore();if(n)glow(g,212,17,20,'#ffe07a',b*.5)}
    F.forEach((q,i)=>{const x=SKX[i];if(q.f>SKLO)glow(g,x,70,34,'#ff9a3c',.2+.08*Math.sin(t/130+i));skFire(g,x,q,t,i);skBar(g,x,q.f,t);if(q.sm>0)for(let k=0;k<6;k++){const u=(t/800+k/6)%1;g.globalAlpha=(1-u)*.8*Math.min(1,q.sm*2);ell(g,Math.round(x-10+k*4+Math.sin(t/200+k)*3),Math.round(66-u*24),Math.round(3+u*4),Math.round(3+u*3),k%2?'#4a4658':'#6a6478');g.globalAlpha=1}
      if(p&&q.f<.24&&Math.floor(t/220)%2){px(g,x-2,53,5,10,'#171425');px(g,x-1,54,3,5,'#ffffff');px(g,x-1,60,3,2,'#ffffff')}});
    if(live&&av.sp){const S=av.sp,x=SKX[S.i],e=S.o??0;skPot(g,x,Math.round(88-(S.a<.25?(1-S.a/.25)*14:0)-Math.sin(Math.min(1,e/.9)*Math.PI)*26),S.g,t)}
    if(!live)skPot(g,180,88,.6,t);
    if(p){const x=SKX[av.c],b=Math.floor(t/260)%2;for(const s of [-1,1]){px(g,x+s*28-(s>0?4:0),41+b,5,1,'#fff6c8');px(g,x+s*28,41+b,1,5,'#fff6c8');px(g,x+s*28-(s>0?4:0),91-b,5,1,'#fff6c8');px(g,x+s*28,87-b,1,5,'#fff6c8')}}
    for(const [X,s] of [[18,1],[222,-1]])if(Math.sin(t/500+X)>.6)px(g,X+s*4,120,1,1,'#ffffff');
    // 내 캐릭터가 삽을 든다
    const tx=live?SKX[av.c]:120,mv=Math.abs(tx-(av.px??=120))>2;av.px+=(tx-av.px)*Math.min(1,dt*15);const X=Math.round(av.px),sw=live?av.sw/.3:0,sn=Math.sin((1-sw)*Math.PI),fw=sw>0;drawChar(g,sprite(G.look,G.art),X,137-(fw?Math.round(sn*3):0),1,t,{walk:mv});
    skShov(g,X+15,fw?122-sn*12:124,fw?.5-sn*1.15:.45+Math.sin(t/500)*.03,fw&&sw>.25?0:sw>.12?0:live&&av.star?2:1);
    if(live)for(const q of av.Q){const u=q.a/SKFLY,x=q.x0+14+(SKX[q.i]-q.x0-14)*u,y=104+(76-104)*u-Math.sin(u*Math.PI)*16;skLump(g,x,y,q.k);if(!q.k)px(g,x-6,y+5,2,2,'#343a50')}
    if(live){av.sm_=av.sm_.filter(b=>(b.a+=dt)<.6);for(const b of av.sm_){b.vy+=150*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;px(g,b.x,b.y,2,2,b.c)}}
    if(p&&av.al>2){g.font='bold 9px Galmuri11,sans-serif';g.textAlign='center';for(const [a,b] of [[-1,0],[1,0],[0,-1],[0,1]]){g.fillStyle='#1a1530';g.fillText('칙칙폭폭! 힘차게 달려요',120+a,104+b)}g.fillStyle=Math.floor(t/200)%2?'#ffe066':'#ffb86a';g.fillText('칙칙폭폭! 힘차게 달려요',120,104)}}};

ACT.coal=o=>[[ARC[6].a,()=>open_('arc')],['살펴본다',()=>say(o.n,`${o.d} 불꽃을 잘 돌보면 은화를 ${ARC[6].top}닢까지 받는다.${arcBest(6)?` 내 최고 기록은 ${arcBest(6)}점.`:''}`)]];
