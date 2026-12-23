/* ===== 고래 분수(바다마을): 고래 등의 물기둥 여섯 개를 타고 오르내린다. 규칙과 동기화는 ride.js의 놀이기구와 같다 ===== */
const WHX=575,WHC=552,WHR=98,WHB=562; // 가운데, 몸통 중심 높이, 반폭, 물에 잠기는 높이
const whTop=u=>Math.round(WHC-34*Math.cbrt(Math.max(0,1-Math.abs(u/WHR)**3))),whPh=(i,s)=>s.a+(i%2)*Math.PI,whH=(i,s)=>s.w*48*(1-Math.cos(whPh(i,s)))/2;
RIDES.wh={k:2,n:'고래 분수',x:WHX,y:540,max:1,K:.045,om:3,up:[.2,.11,-.06],low:.12,st:.34,by:.22,out:-121,hi:.86,verb:'구르기',cam:[WHX,506],vh:206,
  pos(i,s){const u=Math.round((i-2.5)*24),h=whH(i,s);return{x:WHX+u,y:whTop(u)+3-h,f:u<0?1:-1,h,u}},
  err(i,s){const e=Math.abs(rdWrap(whPh(i,s)));return e<.5?0:e<1.05?1:2},gap:()=>TAU/3*550,
  tip:'고래 등에 내려앉는 순간 E! 움직이면 내려와요',on:'고래 등에 올라탔다. 물기둥이 낮아져 등에 내려앉는 순간 E를 누르면 더 높이 솟는다.',top:'푸우우! 고래가 신나서 물을 가장 높이 뿜는다!',off:'몸이 아직도 둥실둥실 떠 있는 것 같다.',c:'#bfeaff'};
RS.wh=rdNew();
ACT.rdwh=o=>[['고래 분수에 올라탄다',()=>rdOn('wh')],['고래를 불러 물을 뿜게 한다',()=>{rdPush('wh',RIDES.wh.by);[0,.18].forEach((q,i)=>bell(hz(-12+i*5),q,.09,.7));puff(WHX,512,'#dff6ff',16);log('고래야! 하고 부르니 고래가 물을 푸우 뿜었다.')}],['살펴본다',tell('고래 분수','등에서 물기둥 여섯 개를 뿜는 순한 고래. 여섯 명까지 탈 수 있다. 등에 내려앉는 순간에 발을 구르면 점점 높이 솟는다.')]];
/* 고래 그림: 한 번 그려 두고 꼬리만 두 모습. 오른쪽을 본다 */
const whC=[];
function whPic(f){if(whC[f])return whC[f];const W=250,H=110,cx=126,cy=56,c=mkc(W,H),g=c.getContext('2d'),B='#5a9fd4',L='#8cc6ee',D='#3f7fb8',w='#f4fbff',s='#cfe4f2';
  // 꼬리
  const T=(x,y,r,q)=>dot_(g,x,y,r,q),up=f?3:0;for(let i=0;i<=22;i++){const q=i/22;T(Math.round(cx-84-q*22),Math.round(cy-2-q*q*(30-up)),Math.round(13-q*8),B)}
  for(const k of [-1,1])for(let i=0;i<15;i++){const x=cx-107+k*i,y=cy-34+up-Math.round(Math.sin(i/15*2.2)*8)+(k>0?1:0);px(g,x,y,1,Math.max(3,9-(i>>1)),i>9?L:B)}
  // 몸통
  for(let u=-WHR;u<=WHR;u++){const t=cy-34*Math.cbrt(Math.max(0,1-Math.abs(u/WHR)**3)),b=cy+34*Math.cbrt(Math.max(0,1-Math.abs(u/WHR)**3));px(g,cx+u,Math.round(t),1,Math.round(b)-Math.round(t),B);px(g,cx+u,Math.round(t)+1,1,3,L);const v=Math.round(cy+13-Math.max(0,u-20)*.12+(u<-30?(-30-u)*.32:0));if(b>v){px(g,cx+u,v,1,Math.round(b)-v,w);px(g,cx+u,v,1,1,s)}}
  for(let i=0;i<5;i++)for(let u=-30+i*8;u<88-i*4;u++)if((u+i)%12<9)px(g,cx+u,cy+17+i*3,1,1,s);
  // 지느러미, 얼굴
  for(let j=0;j<20;j++)px(g,cx+18-j,cy+8+j,Math.max(4,17-Math.round(j*.6)),1,j<2?L:D);
  const X=cx+66,Y=cy-1;dot_(g,X,Y,4,'#1d2a44');px(g,X-2,Y-3,3,3,'#ffffff');px(g,X+1,Y+1,1,1,'#9fc4ea');for(let i=0;i<5;i++)px(g,X-4+i*2,Y-8-(i%4?1:0),2,1,D);px(g,X-9,Y+7,7,3,'#ffb0bc');for(let i=0;i<20;i++)px(g,cx+72+i,Math.round(cy+9+Math.sin(i/19*Math.PI)*3),1,1,'#2a4a70');
  for(const [x,y] of [[-60,-12],[-50,-18],[-66,-4],[20,-20],[-20,-16],[34,-14]])dot_(g,cx+x,cy+y,1,L);for(let i=0;i<6;i++){const u=Math.round((i-2.5)*24);ovl(g,cx+u,cy+whTop(u)-WHC+4,7,2,'#2f6598')}
  const o=mkc(W,H),h=o.getContext('2d');for(const [a,b] of [[-1,0],[1,0],[0,-1],[0,1]])h.drawImage(c,a,b);h.globalCompositeOperation='source-in';px(h,0,0,W,H,'#23486e');h.globalCompositeOperation='source-over';h.drawImage(c,0,0);return whC[f]=o}
DRAW.whb=(g,o,t)=>{g.save();g.translate(-o.x,-o.y);const s=rdAt('wh');ovl(g,WHX,WHB+6,112,12,'rgba(16,50,90,.28)');g.drawImage(whPic((t/(s.w>.4?260:620)|0)%2),WHX-126,WHC-56);
  // 물에 잠긴 아랫부분과 물결
  g.save();g.beginPath();g.rect(WHX-126,WHB,252,40);g.clip();g.globalAlpha=.72;g.drawImage(seaCut(),WHX-126,WHB);g.restore();for(let i=0;i<26;i++){const x=WHX-104+i*8;px(g,x,WHB+Math.round(Math.sin(t/420+i*.8)*1.4),6,2,'rgba(255,255,255,.85)')}for(const k of [-1,1])px(g,WHX+k*112-9+Math.sin(t/500)*3,WHB+4,18,1,'rgba(255,255,255,.6)');g.restore()};
let seaCutC=null;const seaCut=()=>{if(seaCutC)return seaCutC;const c=mkc(252,40),g=c.getContext('2d'),i=whPic(0);g.drawImage(i,0,-(WHB-WHC+56));g.globalCompositeOperation='source-in';px(g,0,0,252,40,'#4f8fb8');return seaCutC=c};
/* 물기둥은 사람보다 앞에 그려서 발이 물보라에 잠긴다 */
DRAW.whf=(g,o,t)=>{g.save();g.translate(-o.x,-o.y);const s=rdAt('wh'),me=P.mg?.r==='wh'?P.mg.i:-1,ok=rdMine('wh',s);
  for(let i=0;i<6;i++){const u=Math.round((i-2.5)*24),x=WHX+u,y0=whTop(u)+4,h=Math.max(whH(i,s),3+Math.sin(t/300+i)*1.5),y1=Math.round(y0-h);if(i===me&&ok)glow(g,x,y0,22,'#fff0a0',.95);
    if(h>7)for(let y=y1;y<y0;y++){const w=5+Math.sin(y/4+t/90+i)*1.2+(y0-y<5?2:0);px(g,x-w,y,w*2,1,'rgba(170,222,250,.8)');px(g,x-w*.45,y,w*.9,1,'rgba(240,252,255,.92)');if((y+(t/40|0)+i*3)%7<2)px(g,x-w,y,2,1,'#ffffff')}
    for(let j=0;j<7;j++){const q=(t/(520+j%3*90)+j*.29+i*.13)%1,d=(j-3)*(1.6+q*2.4),z=1+(j%2);px(g,x+d*1.3,y1-2-Math.sin(q*Math.PI)*(3+s.w*7)+q*3,z+1,z+1,`rgba(255,255,255,${.95*(1-q*.6)})`)}px(g,x-7,y1-1,14,3,'rgba(255,255,255,.88)');px(g,x-9,y1+1,18,2,'rgba(214,242,255,.8)');px(g,x-6,y0,12,2,i===me&&ok?'#fff0a0':'rgba(255,255,255,.7)')}
  if(s.w>.55)for(let i=0;i<Math.round(s.w*44);i++){const q=(t/1000*(.5+i%4*.08)+i*.193)%1,x=WHX-92+(i*47)%184+Math.sin(i)*10*q,y=420+q*q*130+(i*13)%24;px(g,x,y,2,3,`rgba(220,246,255,${.8*(1-q)})`)}g.restore()};
RIDES.wh.draw=(g,sp,i,f,t)=>{const p=RIDES.wh.pos(i,rdAt('wh'));drawChar(g,sp,p.x,p.y,f,t+i*400,{noShadow:1})};
/* 물가의 안내판과 고래까지 이어지는 동그란 부표 */
DRAW.whs=(g,o,t)=>{px(g,5,12,3,18,'#7a5136');px(g,18,12,3,18,'#7a5136');px(g,-2,-6,30,21,'#5b3a26');px(g,-1,-5,28,19,'#c69a63');px(g,-1,-5,28,1,'#e8c48e');px(g,1,-3,24,15,'#dff2fb');rowsAt(g,3,-2,['......w.w...','.......w....','.D....www...','DDD.BBBBBB..','.DBBBBBBBBB.','..BBBBBBBkBB','..wBBBBBBBBB','...wwwwwwww.','....wwwwww..'],{B:'#5a9fd4',D:'#3f7fb8',w:'#8fd0f0',k:'#1d2a44'});px(g,3,9,20,1,'#4f8fb8');
  for(let i=0;i<4;i++){const X=13+(i%2?5:-5),Y=48+i*22+Math.round(Math.sin(t/600+i*1.3));px(g,X-11,Y+4,22,1,'rgba(255,255,255,.7)');ovl(g,X,Y+2,9,4,'#a83c44');ovl(g,X,Y,9,4,i%2?'#ffffff':'#f0606a');ovl(g,X,Y,4,1,i%2?'#f0606a':'#ffffff')}};
{const base=villageObjs;villageObjs=k=>{const a=base(k),O_=(t,n,d,x,y,w,h,e)=>a.push({t,n,d,x,y,w,h,k,...e});if(k===2){O_('whs','고래 분수 타는 곳','바다 위 고래 분수를 타러 가는 안내판.',562,392,26,30,{act:'rdwh',dep:8});O_('whb','고래 분수','',WHX-126,496,252,44,{soft:1,to:'whs'});O_('whf','고래 분수','',WHX-126,496,252,44.5,{soft:1,nohit:1})}return a}}
Object.assign(MC,{whs:'#8fd0f0',whb:'#5a9fd4',whf:'#5a9fd4'});

/* ---------- 튜브가 나무다리 밑으로 지나갈 때 ---------- 다리를 튜브 위에 한 번 더 그린다 */
const pierNear=(x,y)=>G.room==='st'&&line().k===2&&x>PIER[0]-46&&x<PIER[0]+PIER[2]+46&&y>430&&y<DECK[1];
let pierC=null;const pierTop=()=>{if(pierC)return pierC;const c=mkc(60,140);c.getContext('2d').translate(-331,-414);pierBg(c.getContext('2d'),1);return pierC=c};
{const base=waterFloor;waterFloor=function(list,g){base(list,g);if(G.room==='st'&&line().k===2)list.push({b:.8,f:()=>g.drawImage(pierTop(),331,414)})}}
const overPier=(x,y,w=0)=>x+w>PIER[0]-3&&x<PIER[0]+PIER[2]+3&&y<DECK[1]+2||x+w>DECK[0]-2&&x<DECK[0]+DECK[2]+2&&y>DECK[1]-3&&y<DECK[1]+DECK[3]+5;
