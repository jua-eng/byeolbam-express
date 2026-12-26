/* ===== 아기 거북의 바다 가기 ===== 바다마을 놀이. 모래사장을 기어 다니며 갈매기를 피하고, 원할 때 바다로 들어간다
   놀이 틀(점수, 시간, 은화)은 arcade.js의 것을 쓴다. ARC[2], 기록은 G.arc[8].
   T={x,y 자리, f 방향, w 걸음, hp 남은 마음, inv 봐주는 시간, tk 숨은 시간, cd 다시 숨을 때까지, to 가려는 곳, fin 끝나는 중, ft} */
const TTW=400,TTS=346,TTB=[216,116],TTP=[[104,58],[186,104],[262,62]],TTK='#2f4a3c';
/* 바다로 들어갔을 때의 덤: 오래 버틸수록 크다 */
const ttSea=t=>Math.min(30,Math.floor(t*t/40)),ttEdge=y=>TTS+Math.sin(y*.09)*4;
const ttNew=()=>({x:40,y:78,f:1,w:0,hp:3,inv:0,tk:0,cd:0,to:null,fin:'',ft:0,G:[],nx:1.6,sh:[],sn:0,pt:0,P:TTP.map(()=>({u:0,off:0}))});
const ttShade=T=>TTP.findIndex(([x,y],i)=>!T.P[i].off&&((T.x-x)/21)**2+((T.y-y-3)/11)**2<1);
/* 갈매기: 왼쪽 절반과 가운데 줄. 날개를 올린 모습과 내린 모습 */
const TTG=[['.kk..........','kggkk........','.kwggkkk.....','..kwwgggkk.kk','...kkwwwggkww','.....kkwwwwww','.......kkwkww','.........kwwo','.........kwwo','..........kww','...........kk'],['.............','...........kk','.......kkkkww','....kkkgggwww','..kkggwwwwkww','.kggwwkkkkwwo','kggkkk...kwwo','kkk.......kww','...........kk']],TTC={k:'#3c4258',g:'#9fb0c8',w:'#ffffff',o:'#ffa63c'};
const ttGull=(g,x,y,f)=>{x=Math.round(x);y=Math.round(y);TTG[f].forEach((r,j)=>{for(let i=0;i<25;i++){const c=r[i>12?24-i:i];if(c!=='.')px(g,x-12+i,y-8+j,1,1,TTC[c])}})};
/* 아기 거북: 옆모습. tuck이면 등딱지만 남는다 */
function ttTurt(g,x,y,f,w,o={}){x=Math.round(x);y=Math.round(y);const P=(a,b,n,h,c)=>px(g,f>0?x+a:x-a-n+1,y+b,n,h,c),E=(a,b,rx,ry,c)=>ell(g,x+a*f,y+b,rx,ry,c),s=Math.sin(w),K=TTK,L='#a6dc8c',M='#7cc070';
  if(!o.tuck){// 지느러미발과 꼬리
    for(const [a,q] of [[-9,1],[3,-1]]){const d=Math.round(s*q*2);P(a+d-1,0,8,4,K);P(a+d,0,6,3,M);P(a+d,2,7,1,L)}P(-15,-2,4,3,K);P(-14,-1,3,1,M);}
  // 등딱지: 배 쪽 크림색 테, 여섯모 무늬
  const y0=o.tuck?2:0;const D=(rx,ry,c)=>{for(let j=-ry;j<=0;j++){const n=Math.round(Math.sqrt(1-(j/(ry+.4))**2)*rx);P(-3-n,-2+y0+j,n*2+1,1,c)}};D(9,9,K);P(-13,-1+y0,21,3,K);D(8,8,'#4f9a78');P(-10,-2+y0,15,1,'#3f8468');E(-4,-6+y0,5,3,'#72bd92');P(-12,-1+y0,19,2,'#f6dfa4');P(-12,y0,19,1,'#d9b676');
  for(const [a,b] of [[-5,-8],[-9,-5],[0,-5]]){P(a,b+y0,4,3,'#3c7c62');P(a+1,b+y0,2,2,'#96d8a8')}P(-5,-4+y0,4,2,'#3c7c62');P(-4,-4+y0,2,1,'#96d8a8');P(-8,-9+y0,3,1,'#b8ecc4');
  if(!o.tuck){
    const u=-(o.up||0);E(9,-7+u,7,6,K);E(9,-7+u,6,5,L);E(9,-10+u,4,1,'#c8f0b0');
    if(o.eye==='x'){for(const a of [7,12]){P(a-1,-9+u,1,1,'#22302a');P(a+1,-9+u,1,1,'#22302a');P(a,-8+u,1,1,'#22302a');P(a-1,-7+u,1,1,'#22302a');P(a+1,-7+u,1,1,'#22302a')}}
    else if(o.eye==='h'){for(const a of [7,12]){P(a-1,-7+u,1,1,'#22302a');P(a,-8+u,1,1,'#22302a');P(a+1,-7+u,1,1,'#22302a')}}
    else for(const a of [6,11]){P(a,-9+u,2,4,'#22302a');P(a,-9+u,1,2,'#ffffff')}
    P(4,-5+u,2,1,'#ff9db0');P(13,-5+u,2,1,'#ff9db0');P(8,-4+u,1,1,'#4c7a58');P(9,-3+u,2,1,'#4c7a58');P(11,-4+u,1,1,'#4c7a58')}
  if(o.tuck){P(2,-3+y0,5,3,'#1f3028');P(3,-2+y0,1,1,'#ffffff');P(5,-2+y0,1,1,'#ffffff')}}
const ttConch=(g,x,y,k)=>{const c=['#ffb0b8','#ffd98a','#c8b4f0'][k];ell(g,x,y+3,6,1,'rgba(120,80,50,.25)');ell(g,x,y,5,4,mix(c,'#6a3048',.5));ell(g,x,y,4,3,c);for(const a of [-2,0,2])px(g,x+a,y-2,1,4,mix(c,'#ffffff',.6));px(g,x-1,y+3,3,1,mix(c,'#6a3048',.4))};
/* 파라솔: 그늘과 우산. off면 접혀 있다 */
function ttSun(g,x,y,q){if(q.off){px(g,x-1,y-22,2,24,'#a87850');px(g,x-3,y-30,6,17,'#5a3040');px(g,x-2,y-29,4,15,'#e8606c');px(g,x,y-29,1,15,'#fff3e2');return}
  ell(g,x,y+3,22,10,'rgba(84,60,90,.32)');const a=q.u>2?Math.sin(q.u*40)*1:0;px(g,x-1,y-20,2,23,'#a87850');px(g,x-1,y-20,1,23,'#d8a878');g.globalAlpha=.9;for(let j=0;j<13;j++){const w=Math.round(Math.sqrt(1-((12-j)/13)**2)*24);for(let i=-w;i<=w;i++){const e=i===-w||i===w,s=Math.floor((i/w+1)*3.49);px(g,x+i+a,y-31+j,1,1,e||j===12?'#5a3040':s%2?'#fff3e2':j<4?'#ff8a90':'#e8606c')}}g.globalAlpha=1;px(g,x-1+a,y-34,2,4,'#5a3040')}
const ttBack=()=>avBg.turt||=(()=>{const c=mkc(TTW,SPH),g=c.getContext('2d'),r=rng(77);px(g,0,0,TTW,SPH,'#f0d8a4');
  for(let i=0;i<520;i++)px(g,r()*TTW,20+r()*118,2+r()*4,1,r()<.5?'#e2c48c':'#fbeac2');for(let i=0;i<26;i++){const x=r()*320,y=30+r()*100;px(g,x,y,7,1,'#dcbc84');px(g,x+2,y+1,8,1,'#fff2d0')}
  // 위쪽 풀 언덕
  for(let x=0;x<TTW;x++){const h=15+Math.round(Math.sin(x*.07)*3+Math.sin(x*.19)*2);px(g,x,0,1,h,'#7cba78');px(g,x,h,1,2,'#5c9a66');px(g,x,h+2,1,2,'#dcbc84');if(x%5===0)px(g,x,h-6-x%3,1,4,'#a4d890')}
  for(let i=0;i<22;i++){const x=6+i*15%330,y=4+i*7%8;ell(g,x,y,2,1,['#ffffff','#ffb8cc','#ffe07a'][i%3]);px(g,x,y,1,1,'#ffb03c')}
  // 알둥지
  ell(g,22,80,18,11,'#c9a268');ell(g,22,80,15,8,'#a88050');ell(g,22,82,13,6,'#bb9460');for(const [x,y] of [[14,80],[23,77],[29,83],[20,85]]){ell(g,x,y,4,4,'#8a7058');ell(g,x,y,3,3,'#fffaf0');px(g,x-1,y-2,2,1,'#ffffff');px(g,x+1,y+1,1,1,'#e4d4bc')}px(g,20,76,1,2,'#8a7058');px(g,21,77,2,1,'#8a7058');
  for(const [x,y] of [[70,122],[150,38],[228,126],[306,40],[318,116]]){ell(g,x,y+2,8,3,'#cfae78');ell(g,x,y,7,4,'#6f7388');ell(g,x,y-1,6,3,'#a3a8bc');px(g,x-4,y-3,4,1,'#d0d5e4')}return c})();
AGP.turt={init(){av.T=ttNew();for(let i=0;i<4;i++)this.shell()},left:()=>av.T?.fin?'':`${'♥'.repeat(av.T.hp)}${'♡'.repeat(3-av.T.hp)} · 노을까지 ${Math.max(0,Math.ceil(60-av.at))}초`,
  shell(){const T=av.T;for(let n=0;n<30;n++){const x=66+Math.random()*258,y=36+Math.random()*90;if(T.sh.every(s=>Math.hypot(s.x-x,s.y-y)>34)&&Math.hypot(T.x-x,T.y-y)>44){T.sh.push({x,y,k:T.sn++%3});return}}},
  cam:()=>Math.round(clamp(av.T.x-104,0,TTW-SPW)),
  tap(x,y){const T=av.T;if(!T||T.fin)return;const X=x+this.cam();T.dg=0;if(Math.hypot(x-TTB[0],y-TTB[1])<17||Math.hypot(X-T.x,y-T.y+4)<12)return this.key();T.dg=1;T.to=[X,y]},
  drag(x,y){const T=av.T;if(T?.dg&&!T.fin)T.to=[x+this.cam(),y]},
  key(){const T=av.T;if(!T||T.fin||T.cd>0)return;T.tk=.85;T.cd=3.2;T.to=null;clack(.2)},
  score(){const T=av.T;av.s=Math.floor(Math.min(60,av.at))+T.pt},
  end(how){const T=av.T;T.fin=how;T.ft=0;T.to=null;T.end=av.at},
  hurt(){const T=av.T;if(T.fin||T.inv>0)return;const sh=ttShade(T);if(T.tk>0||sh>=0){av.fx.push({x:T.x-this.cam(),y:T.y-8,c:'#ffffff',a:0,t:'톡!'});clack(.4);return}
    T.hp--;T.inv=1.7;av.fx.push({x:T.x-this.cam(),y:T.y-8,c:'#ff9aa0',a:0,t:'아야!'});bell(hz(-5),0,.09,.4);if(T.hp<=0){av.msg='갈매기가 자꾸 콕콕 쪼아서 등딱지 속에 꼭 숨어 버렸다.';this.end('hide')}},
  step(dt){const T=av.T;if(T.fin){T.ft+=dt;av.at=T.end;if(T.fin==='sea'){T.x+=dt*26;T.w+=dt*9}if(T.ft>(T.fin==='sea'?1.7:1.3))avEnd();return}
    T.inv=Math.max(0,T.inv-dt);T.tk=Math.max(0,T.tk-dt);T.cd=Math.max(0,T.cd-dt);
    // 기어가기
    let h=(avK.has('right')|0)-(avK.has('left')|0),v=(avK.has('down')|0)-(avK.has('up')|0);if(h||v)T.to=null;else if(T.to){h=T.to[0]-T.x;v=T.to[1]-T.y;if(Math.hypot(h,v)<2.5){T.to=null;h=v=0}}
    const d=Math.hypot(h,v);T.mv=d>0&&T.tk<=0;if(T.mv){const q=54*dt/d;T.x=clamp(T.x+h*q,14,TTW);T.y=clamp(T.y+v*q,32,130);if(Math.abs(h)>1e-3)T.f=h>0?1:-1;T.w+=dt*13}
    if(T.x>ttEdge(T.y)+6){const n=ttSea(av.at);T.pt+=n;this.score();av.msg=`철썩! 파도가 아기 거북을 품어 주었다.${n?` 바다에 도착해서 ${n}점 더.`:''}`;[0,4,7,12].forEach((q,i)=>bell(hz(12+q),i*.09,.08,.6));av.fx.push({x:T.x-this.cam(),y:T.y-6,c:'#d8f4ff',a:0,t:n?'+'+n:'철썩!'});return this.end('sea')}
    if(av.at>=60){T.pt+=30;this.score();av.msg='노을이 지고 갈매기들이 집으로 돌아갔다. 끝까지 버텨서 30점 더.';[0,4,7,12].forEach((q,i)=>bell(hz(12+q),i*.09,.08,.6));return this.end('dusk')}
    // 파라솔 그늘은 3초까지만. 그다음에는 바람에 접혔다가 다시 펴진다
    const s=ttShade(T);T.P.forEach((q,i)=>{if(q.off)q.off=Math.max(0,q.off-dt);else if(i===s){q.u+=dt;if(q.u>3){q.u=0;q.off=9;clack(.3)}}else q.u=Math.max(0,q.u-dt*.4)});
    // 조개
    for(const c of [...T.sh])if(Math.hypot(c.x-T.x,(c.y-T.y+2)*1.2)<13){T.sh=T.sh.filter(q=>q!==c);T.pt+=2;av.fx.push({x:c.x-this.cam(),y:c.y,c:'#ffe58a',a:0,t:'+2'});bell(hz(SCALE[T.sn%8]+12),0,.08,.5);this.shell()}
    // 갈매기
    if((T.nx-=dt)<0){const u=Math.min(1,av.at/45);T.nx=1.55-u*.85+Math.random()*.35;const L=1.25-u*.42;
      if(av.at>12&&Math.random()<.3)T.G.push({k:1,y:clamp(T.y+(Math.random()-.5)*16,38,126),d:Math.random()<.5?1:-1,a:0,L:1});
      else{T.G.push({k:0,x:T.x,y:T.y,ox:0,oy:0,a:0,L,ld:Math.random()<.55?1:0});if(av.at>26&&Math.random()<.45)T.G.push({k:0,x:T.x,y:T.y,ox:T.f*30,oy:(Math.random()-.5)*36,a:-.12,L,ld:0})}}
    for(const q of T.G){q.a+=dt;if(q.k===0){if(q.a<q.L*.5){const e=T.mv?q.L*.5*54*q.ld/d:0;q.x=T.x+q.ox+h*e;q.y=clamp(T.y+q.oy+v*e,32,130)}else if(q.a>=q.L&&!q.h){q.h=1;puff_t(q.x-this.cam(),q.y);if(Math.hypot(q.x-T.x,(q.y-T.y)*1.35)<13)this.hurt()}}
      else if(q.a>=q.L){const c=this.cam();q.x??=q.d>0?c-24:c+SPW+24;const x0=q.x;q.x+=q.d*dt*250;if(!q.h&&Math.abs(q.y-T.y)<11&&(x0-T.x)*(q.x-T.x)<=0){q.h=1;this.hurt()}}}
    T.G=T.G.filter(q=>q.a<q.L+(q.k?1.5:.7));this.score()},
  draw(g,t,p){const T=av.T||(av.T=Object.assign(ttNew(),{x:92,y:92,demo:1,sh:[{x:140,y:58,k:0},{x:176,y:66,k:1},{x:60,y:118,k:2}]})),c=this.cam();g.save();g.beginPath();g.rect(0,0,SPW,SPH);g.clip();g.translate(-c,0);g.drawImage(ttBack(),0,0);
    // 바다와 파도 거품
    for(let y=18;y<SPH;y+=2){const e=Math.round(ttEdge(y)+Math.sin(t/700+y*.05)*3);px(g,e-5,y,TTW-e+5,2,'#d8bc86');px(g,e,y,TTW-e,2,'#ffffff');px(g,e+4,y,TTW-e,2,'#a8e4e8');px(g,e+15,y,TTW-e,2,'#6cc4d8');px(g,e+30,y,TTW-e,2,'#4aa4c8')}for(let i=0;i<9;i++)px(g,TTS+22+(i*13+t/160)%34,26+i*13,8,1,'#c8f0f4');
    for(const s of T.sh)ttConch(g,s.x,s.y,s.k);
    // 갈매기 그림자와 지나갈 자리
    for(const q of T.G){if(q.a<0)continue;if(q.k===0){if(q.a<q.L){const u=q.a/q.L;ell(g,Math.round(q.x),Math.round(q.y+2),Math.round(5+u*9),Math.round(2+u*5),`rgba(60,40,80,${.16+u*.28})`);if(u>.5&&Math.floor(t/70)%2)for(const s of [-1,1]){px(g,q.x+s*17-1,q.y+1,3,2,'#e8505f')}}}
      else if(q.a<q.L){const on_=Math.floor(q.a*8)%2;for(let i=0;i<13;i++){const x=c+((i*20+t/12*q.d)%260+260)%260-10;px(g,x,q.y-1,9,2,on_?'rgba(232,80,95,.75)':'rgba(232,80,95,.4)')}for(let j=-3;j<=3;j++)px(g,(q.d>0?c+4:c+SPW-10)+(q.d>0?3-Math.abs(j):Math.abs(j)),q.y+j,3,1,'#e8505f')}}
    // 거북과 파라솔은 발 자리 순서대로
    const L=TTP.map(([x,y],i)=>({y:y+3,f:()=>ttSun(g,x,y,T.P[i])}));L.push({y:T.fin==='sea'?0:ttShade(T)>=0?0:T.y,f:()=>{const sea=T.fin==='sea',hd=T.tk>0||T.fin==='hide',dn=sea?Math.min(9,T.ft*7):0;if(T.inv>0&&!T.fin&&Math.floor(t/80)%2)return;
      if(!sea)ell(g,Math.round(T.x),Math.round(T.y+3),12,2,'rgba(90,60,70,.28)');g.save();if(sea){g.beginPath();g.rect(c,0,SPW,T.y+3);g.clip()}ttTurt(g,T.x,T.y+dn+(sea?Math.sin(t/160):0),T.f,T.mv||sea?T.w:Math.sin(t/500)*.4,{tuck:hd,eye:sea||T.fin==='dusk'?'h':T.inv>1?'x':t%3400<130?'h':''});g.restore();if(sea){ell(g,Math.round(T.x),Math.round(T.y+3),13,1,'#ffffff')}}});
    L.sort((a,b)=>a.y-b.y).forEach(q=>q.f());
    // 갈매기
    if(T.demo){ttGull(g,186+Math.sin(t/900)*14,44+Math.sin(t/430)*4,Math.floor(t/240)%2);ell(g,Math.round(186+Math.sin(t/900)*14),94,9,3,'rgba(60,40,80,.22)')}
    for(const q of T.G){if(q.k===0){const u=q.a/q.L;if(u>.62&&u<1){const k=(1-u)/.38;ttGull(g,q.x+k*34,q.y-8-k*k*110,1)}else if(u>=1){const k=(q.a-q.L)/.7;ttGull(g,q.x-k*50,q.y-8-k*130,Math.floor(t/90)%2)}}else if(q.x!==undefined)ttGull(g,q.x,q.y-6,Math.floor(t/90)%2)}
    if(T.fin==='dusk'){g.fillStyle=`rgba(255,130,80,${Math.min(.32,T.ft*.3)})`;g.fillRect(c,0,SPW,SPH)}g.restore();
    if(p&&!T.fin){// 등딱지 단추, 바다 덤
      const [bx,by]=TTB,rd=T.cd<=0;ell(g,bx,by,16,15,'rgba(20,24,50,.75)');ell(g,bx,by,14,13,rd?'#fff3dc':'#8f93ac');ttTurt(g,bx+1,by+1,1,0,{tuck:1});if(!rd){const w=Math.round(24*(1-T.cd/3.2));px(g,bx-12,by+8,24,3,'#2a2f52');px(g,bx-12,by+8,w,3,'#ffd36b')}
      const n=ttSea(av.at),x=c>=TTW-SPW-30?TTS-c+24:SPW-31;g.font='bold 8px Galmuri11,sans-serif';g.textAlign='center';px(g,SPW-62,3,59,13,'rgba(20,24,50,.75)');g.fillStyle='#c8f0ff';g.fillText(`바다 +${n}점 ▶`,SPW-32,13)}}};
const puff_t=(x,y)=>{for(let i=0;i<2;i++)av.fx.push({x:x+(i?5:-5),y:y+2,c:'#fff0cc',a:.35,t:''})};
/* 마을에 놓인 작은 모래사장: 알둥지에서 바다까지 아기 거북이 기어간다 */
AOB[2]=(g,t)=>{px(g,0,2,92,32,'#7a5136');px(g,0,2,92,3,'#d8a86a');px(g,3,6,86,24,'#c9a56c');px(g,4,6,84,22,'#f0d8a4');for(let i=0;i<20;i++)px(g,6+i*29%58,8+i*7%19,3,1,i%2?'#dcbc84':'#fff2d0');
  for(let y=6;y<28;y++){const e=Math.round(66+Math.sin(y*.3+t/600)*2);px(g,e,y,88-e,1,'#ffffff');px(g,e+2,y,86-e,1,'#a8e4e8');px(g,e+7,y,Math.max(0,81-e),1,'#5cb8d0')}
  ell(g,13,21,8,5,'#b08a58');for(const [x,y] of [[10,20],[15,19],[14,23]]){ell(g,x,y,2,2,'#8a7058');ell(g,x,y,1,1,'#fffaf0')}
  for(const [i,y] of [[0,13],[1,24]]){const u=(t/9000+i*.5)%1,x=22+u*46;g.save();g.translate(x,y);g.scale(.6,.6);ttTurt(g,0,0,1,t/110+i,{});g.restore()}
  px(g,3,-14,3,20,'#8a5c3c');px(g,3,-14,1,20,'#c49468');g.save();g.translate(5,-20);g.scale(.8,.8);ell(g,1,3,6,4,'#3c4258');ell(g,1,3,5,3,'#ffffff');px(g,-6,2,7,3,'#9fb0c8');px(g,-7,3,2,2,'#3c4258');ell(g,5,-2,4,4,'#3c4258');ell(g,5,-2,3,3,'#ffffff');px(g,6,t%2600<140?-2:-3,1,t%2600<140?1:2,'#2a2030');px(g,9,-2,3,2,'#ffa63c');px(g,0,7,1,3,'#ffa63c');px(g,3,7,1,3,'#ffa63c');g.restore()};
