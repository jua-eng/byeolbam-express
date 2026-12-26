/* ===== 벚꽃마을 연 가게와 연날리기 =====
   연은 손에 드는 물건(P.hold)이라 친구에게도 그대로 보인다. 마을에서는 바람을 타고 하늘에 뜨고, 열차 안에서는 등에 멘다.
   재주는 G.kf 대신 kiMy 횟수만 보내고, 받은 쪽이 제 시계로 그린다 */
Object.assign(KITE,{ // [이름, 값, 소개, 꼬리 색들, 꼬리 자리들(가로), 꼬리 길이, 꼬리 시작 높이]
  kit_sh:['방패연',50,'가운데 바람구멍이 뚫린 옛날 연. 어떤 바람에도 의젓하다.',['#ef5a5e','#ffffff'],[-9,9],13,16],
  kit_ra:['가오리연',40,'긴 꼬리를 살랑살랑 흔드는 노란 가오리연.',['#ffd75e','#ff9a5c'],[0],30,15],
  kit_bl:['벚꽃 연',60,'하늘에 커다란 벚꽃 한 송이가 핀다.',['#ffb4cc','#ffffff'],[-4,4],18,14],
  kit_bu:['나비 연',60,'날개에 무늬가 고운 보랏빛 나비 연.',['#c8a4f4','#8fd8f0'],[-3,3],17,12],
  kit_sw:['제비 연',80,'날렵한 날개로 바람을 가르는 제비 연.',['#5a78c8','#c4dcff'],[-5,5],15,13],
  kit_ca:['카피바라 연',100,'하늘에서도 느긋한 카피바라 연. 머리에 꽃을 얹었다.',['#e0a850','#fff0c8'],[-5,5],17,14]});
for(const k in KITE)ITEMS[k]=[KITE[k][0],`벚꽃마을 연 가게에서 샀다. ${KITE[k][2]} 마을에서 손에 들면 날아오르고 F를 누르면 재주를 넘는다`];
Object.assign(ICON,{kit_sh:['wwrrrrww','wwwrrwww','wwwkkwww','wwwkkwww','wwwwwwww','rrrwwbbb','rrrwwbbb','.r....b.'],kit_ra:['...yy...','..yyyy..','.ykyyky.','yyyyyyyy','.yywwyy.','..yyyy..','...y....','....y...'],
  kit_bl:['..p..p..','.pppppp.','pppyyppp','.ppyypp.','.pppppp.','.pp..pp.','..w..w..','...w..w.'],kit_bu:['vv....vv','vbv..vbv','vvvkkvvv','.vvkkvv.','.vbkkbv.','.vv..vv.','..v..v..','...v..v.'],
  kit_sw:['b..kk..b','bb.kk.bb','bbbrrbbb','.bbwwbb.','..bwwb..','..bbbb..','.bb..bb.','.b....b.'],kit_ca:['.n.pp.n.','.oooooo.','ookookoo','oonnnnoo','oonkknoo','.onnnno.','..y..y..','...y..y.']});
/* ---------- 연 그림 ---------- 44x40, 가운데 (22,20). 좌우가 같게 M으로 두 번씩 찍는다 */
const kiC={};function kiArt(k){if(kiC[k])return kiC[k];const S=mkc(44,40),g=S.getContext('2d'),P=(x,y,w,h,c)=>px(g,x,y,w,h,c),M=(x,y,w,h,c)=>{P(x,y,w,h,c);P(44-x-w,y,w,h,c)},
    ov=(x,y,rx,ry,c)=>{for(let j=-ry;j<=ry;j++){const w=Math.round(rx*Math.sqrt(1-(j/(ry+.4))**2));P(x-w,y+j,w*2,1,c)}},M2=(x,y,rx,ry,c)=>{ov(x,y,rx,ry,c);ov(44-x,y,rx,ry,c)};let ln='#5a3a4c';
  if(k==='kit_sh'){ln='#4a3a5a';P(9,4,26,32,'#fffaf0');P(9,4,26,1,'#ffffff');P(33,5,2,31,'#e8dcd4');for(let i=0;i<24;i++)M(10+i*.5,5+i*.62,1,1,'#e4d2bc');P(21,5,2,30,'#e4d2bc');
    for(let j=0;j<6;j++){const w=[8,8,7,6,5,3][j];P(22-w,5+j,w*2,1,'#ef5a5e')}P(17,5,3,1,'#ff9a94');
    for(let y=27;y<36;y++){P(9,y,9,1,y<28?'#ff8a86':'#ef5a5e');P(26,y,9,1,y<28?'#7aa8f0':'#4a7ad8');P(18,y,8,1,y<28?'#ffe898':'#ffd050')}P(16,35,2,1,'#c03a48');P(33,27,2,9,'#3560b4');
    ov(22,19,6,5,'#5a3a4c');g.save();g.globalCompositeOperation='destination-out';ov(22,19,4,3,'#000');g.restore()}
  if(k==='kit_ra'){ln='#8a5420';for(let y=3;y<=34;y++){const w=y<17?(y-2)*1.22:Math.max(1,(35-y)*1.0);P(Math.round(22-w),y,Math.round(w)*2,1,'#ffd75e');if(y>17)P(Math.round(22+w*.45),y,Math.round(w*.55),1,'#f4b844');if(y<17&&y>4)P(Math.round(22-w)+1,y,Math.max(1,Math.round(w*.28)),1,'#fff0a8')}
    for(let y=22;y<33;y++){const w=(34-y)*.55;P(Math.round(22-w),y,Math.round(w)*2,1,'#fff8e0')}M(15,14,3,4,'#3a2a34');M(15,14,1,2,'#3a2a34');P(15,14,1,2,'#fff');P(26,14,1,2,'#fff');M(11,19,4,2,'#ff9ab0');P(20,19,1,1,'#8a5420');P(23,19,1,1,'#8a5420');P(21,20,2,1,'#8a5420');M(4,16,2,3,'#ff9a5c')}
  if(k==='kit_bl'){ln='#a8527a';const T=[[22,9],[34,17.5],[29.4,31],[14.6,31],[10,17.5]];for(const [x,y] of T)ov(Math.round(x),Math.round(y),8,7,'#ffb4cc');ov(22,21,9,9,'#ffb4cc');for(const [x,y] of T){const a=Math.atan2(y-20.5,x-22),X=Math.round(x+Math.cos(a)*1.4),Y=Math.round(y+Math.sin(a)*1);ov(X,Y,5,4,'#ffd3e0');ov(X-1,Y-1,2,1,'#fff0f5');for(let i=5;i<11;i++)P(22+Math.cos(a)*i-.5,20.5+Math.sin(a)*i-.5,1,1,'#ee7ea4')}
    // 꽃잎 끝의 홈
    g.save();g.globalCompositeOperation='destination-out';for(const [x,y] of T){const a=Math.atan2(y-20.5,x-22);for(let i=0;i<3;i++){const D=Math.hypot(x-22,y-20.5)+8-i;P(Math.floor(22+Math.cos(a)*D-(i<2?1:.5)),Math.floor(20.5+Math.sin(a)*D-(i<2?1:.5)),i<2?2:1,i<2?2:1,'#000')}}g.restore();
    ov(22,20,4,4,'#ffe07a');ov(22,19,3,2,'#fff4c0');M(18,20,2,2,'#7a3a54');P(21,22,2,1,'#7a3a54')}
  if(k==='kit_bu'){ln='#5a3f86';M2(12,13,10,9,'#b48cf0');M2(14,27,8,7,'#8fd0f0');M2(11,11,7,5,'#d0b4fa');M2(12,13,4,4,'#fff0b8');M2(12,13,2,2,'#ff9ac0');M2(14,28,4,3,'#d8f4ff');M2(14,28,2,1,'#6a9ae0');M(4,17,3,1,'#fff');M(6,19,2,1,'#fff');M(19,7,2,1,'#5a3f86');
    P(20,9,4,24,'#6a4c94');P(20,9,1,24,'#8f70b8');ov(22,10,3,3,'#6a4c94');M(17,4,1,2,'#5a3f86');M(18,6,1,2,'#5a3f86');M(16,3,2,2,'#ffb4cc');M(20,10,1,1,'#fff')}
  if(k==='kit_sw'){ln='#1f2a54';for(let i=0;i<19;i++){const y=8+i*.42+(i>13?(i-13)*.9:0),h=Math.max(2,13-i*.62);M(21-i,y,1,h,'#3f5cae');M(21-i,y,1,2,'#7a9ae4');if(i>4)M(21-i,y+h-2,1,2,'#2c4284')}
    ov(22,18,6,13,'#3f5cae');ov(22,23,4,9,'#ffffff');ov(22,14,4,2,'#e8605a');ov(22,8,6,5,'#4a68c0');M(17,8,2,3,'#1a2040');P(17,8,1,1,'#fff');P(25,8,1,1,'#fff');P(21,11,2,2,'#ffc04a');M(15,11,2,1,'#ff9ab0');for(let i=0;i<9;i++)M(19-i*.85,28+i,3,1,i%2?'#2c4284':'#3f5cae')}
  if(k==='kit_ca'){ln='#5a3420';M2(9,10,4,4,'#9c6a44');M2(9,10,2,2,'#5a3a2a');ov(22,21,17,14,'#dca24a');ov(22,14,13,6,'#efc274');ov(22,22,16,9,'#dca24a');for(const [x,y] of [[8,25],[10,29],[13,15],[9,20]])M(x,y,2,1,'#fdf0cf');
    ov(22,27,9,7,'#9c6a44');ov(22,24,6,2,'#b5845a');M(18,24,2,3,'#3a241e');P(21,28,2,2,'#3a241e');M(20,30,1,1,'#3a241e');M(18,29,2,1,'#3a241e');M(11,18,3,4,'#3a241e');P(11,18,1,2,'#fff');P(30,18,1,2,'#fff');M(8,23,4,2,'#ff9f8a');
    for(const [a,b,w,h] of [[-2,-5,4,3],[-5,-3,3,4],[2,-3,3,4],[-4,1,3,3],[1,1,3,3]])P(22+a,7+b,w,h,'#ffb4cc');P(20,5,4,4,'#ffe6ee');P(21,6,2,2,'#f0a030')}
  const c=mkc(44,40),h=c.getContext('2d');for(const [a,b] of [[-1,0],[1,0],[0,-1],[0,1]])h.drawImage(S,a,b);h.globalCompositeOperation='source-in';px(h,0,0,44,40,ln);h.globalCompositeOperation='source-over';h.drawImage(S,0,0);return kiC[k]=c}
/* 연 한 장: 기울기 q만큼 줄마다 옆으로 밀어 그린다. 꼬리는 물결친다 */
function kiBody(g,k,x,y,q,t,drag=0){const [,,,C,T,L,y0]=KITE[k],a=kiArt(k);x=Math.round(x);y=Math.round(y);
  for(const [n,e] of T.entries())for(let j=0;j<L;j++){const u=j/L,X=x+e-1+q*-(y0-0)*.5+Math.sin(j*.42-t/170+n*1.4)*(1+u*3)-drag*u*u*L*.5,Y=y+y0-2+j;px(g,X-1,Y,4,1,'rgba(70,40,60,.45)');px(g,X,Y,2,1,C[Math.floor(j/4)%2])}
  for(let j=0;j<40;j+=2)g.drawImage(a,0,j,44,2,x-22+Math.round((20-j)*q*.5),y-20+j,44,2)}
/* ---------- 날리기 ---------- */
const kiP=new Map(),KIT=1700;let kiMy=0;const kiAt=new Map(),kiSeen=new Map();
const kiHash=id=>[...String(id)].reduce((a,c)=>(a*31+c.charCodeAt(0))%997,7),kiTrk=[[0,'한 바퀴 빙글 돌았다'],[1,'뚝 떨어지다가 휙 솟구쳤다'],[2,'하늘에 커다란 8자를 그렸다']];
/* 재주 u(0~1)에 따라 비켜난 자리 */
const kiMove=(n,u)=>{const e=u*u*(3-2*u)*TAU;return n===0?[Math.sin(e)*22,(1-Math.cos(e))*15]:n===1?[Math.sin(e)*10,Math.sin(u*Math.PI)**2*34]:[Math.sin(e)*30,Math.sin(e*2)*12]};
/* 바람은 늘 오른쪽으로 분다. 걸으면 뒤로 끌리고, 빨리 걸을수록 높이 뜬다 */
function kiSway(id,x,y,t){let s=kiP.get(id);const h=kiHash(id);if(!s||t-s.t>600||t<s.t||Math.hypot(x-s.x,y-s.y)>70){kiP.set(id,s={x,y,t,X:x+16,Y:y-40,v:0,w:0,m:0,n:0});return s}
  const dt=Math.min(.1,(t-s.t)/1000);if(dt<=0)return s;const dx=x-s.x,dy=y-s.y;s.x=x;s.y=y;s.t=t;s.m+=(dx/dt-s.m)*(1-Math.exp(-dt*5));s.n+=(Math.hypot(dx,dy)/dt-s.n)*(1-Math.exp(-dt*4));
  let X=x+40+(h%5-2)*5+Math.sin(t/3100+h)*9+Math.sin(t/1300+h)*3-clamp(s.m*.55,-46,62),Y=y-90+(h%3-1)*6-Math.min(12,s.n*.14)+Math.sin(t/1700+h*2)*5;
  X=clamp(X,24,roomW(G.room)-24);Y=Math.max(Y,24);if(id===G.pid||id==='me')Y=Math.min(Math.max(Y,cam.y+24),y-66);
  for(let q=dt;q>0;q-=.012){const e=Math.min(q,.012);s.v+=((X-s.X)*30-s.v*7)*e;s.w+=((Y-s.Y)*30-s.w*7)*e;s.X+=s.v*e;s.Y+=s.w*e}return s}
/* 얼레는 연이 뜬 쪽 손에 쥔다. 그래야 줄이 얼굴을 지나지 않는다 */
const kiSide=(id,x)=>{const s=kiP.get(id);if(!s)return 1;if(Math.abs(s.X-x)>8||!s.h)s.h=s.X<x?-1:1;return s.h};
const kiHeads=()=>{const L=[P];eachF(()=>{if(Fpos&&here())L.push(Fpos)});return L};
function kiFly(g,x,y,f,k,o,look,t){const id=o.pid||'me',s=kiSway(id,x,y,t),r=kiAt.get(id),u=r?(Date.now()-r.at)/KIT:2;let X=s.X,Y=s.Y,q=clamp(s.v*.006,-.45,.45)+Math.sin(t/900)*.07;
  if(u<1){const [a,b]=kiMove(r.n%3,u),[c]=kiMove(r.n%3,Math.min(1,u+.03));X+=a;Y+=b;q=clamp(q+(c-a)*.12,-.6,.6);if(Math.random()<.35)parts.push({x:X+(Math.random()-.5)*20,y:Y+8,vx:(Math.random()-.5)*16,vy:6,g:14,l:1.3,c:pick(['#ffc2d4','#ffffff','#ffe58a'])})}
  X=clamp(X,24,roomW(G.room)-24);const hx=Math.round(x+kiSide(id,x)*13),hy=Math.round(y-15),D=Math.hypot(X-hx,Y-hy);
  // 살짝 처진 연줄
  g.save();if(kiHeads().some(p=>Math.abs(p.x-X)<30&&Math.abs(p.y-26-Y)<34))g.globalAlpha=.4;const sag=9+Math.sin(t/800)*2;for(let j=0;j<=D;j++){const w=j/D;px(g,hx+(X-hx)*w+Math.sin(w*Math.PI)*sag*.35,hy+(Y+4-hy)*w+Math.sin(w*Math.PI)*sag,1,1,'#fffaf0')}
  kiBody(g,k,X,Y,q,t,clamp(s.v*.02,-1.4,1.4)+.35);g.restore()}
/* 얼레: 두 손에 쥔 실패 */
function kiReel(g,x,y,f,look,t,on){const X=Math.round(x+f*12),Y=Math.round(y-14),n=on?Math.floor(t/140)%2:0;px(g,X-5,Y-3,11,1,'#6a4028');px(g,X-5,Y+3,11,1,'#6a4028');for(const a of [-4,4]){px(g,X+a,Y-4,1,9,'#6a4028')}px(g,X-3,Y-2,7,5,'#fffaf0');px(g,X-3,Y-2+n*2,7,1,'#d8c4b0');px(g,X-3,Y+1+n,7,1,'#e8d8c8');px(g,X,Y+3,1,5,'#a06a44');px(g,X-1,Y+4,4,3,SKINS[look.s]?.[1]||'#ffe3d0')}
{const base=toolDraw;toolDraw=function(g,x,y,f,o,look,t){if(!KITE[o.hold?.k])return base(g,x,y,f,o,look,t);if(G.room==='st')kiReel(g,x,y,kiSide(o.pid||'me',x),look,t,o.walk);return true}}
{const base=balPush;balPush=function(list,g,b,x,y,f,o,look,t){base(list,g,b,x,y,f,o,look,t);const k=o.hold?.k;if(!KITE[k]||o.show||o.cam)return;if(G.room==='st')list.push({b:895,f:()=>kiFly(g,x,y,f,k,o,look,t)});else if(!o.bath&&!o.tub)list.push({b:b-.05,f:()=>kiBody(g,k,x-f*15,y-22,-f*.25,t)})}}
function kiTrick(){if(!KITE[P.hold?.k]||!playable()&&!P.sit)return;if(G.room!=='st')return toast('연은 마을에 내려서 날릴 수 있어요');const r=kiAt.get(G.pid);if(r&&Date.now()-r.at<KIT)return;kiMy++;kiAt.set(G.pid,{n:kiMy,at:Date.now()});[0,4,7].forEach((q,i)=>bell(hz(14+q),i*.09,.04,.25));if(!kiTrick.t||Date.now()-kiTrick.t>2e4){kiTrick.t=Date.now();feel(1,4)}log(`${josa(KITE[P.hold.k][0],'이','가')} ${kiTrk[kiMy%3][1]}.`);pushPresence(1)}
{const base=toolUse;toolUse=function(){if(!P.lie&&KITE[P.hold?.k]){kiTrick();return true}return base()}}
const kiMenu=(k,m)=>[...(G.room==='st'?[['연으로 재주를 부린다 (F)',kiTrick]]:[]),[`${josa(KITE[k][0],'을','를')} 가방에 넣는다`,putBack],...(m||[])];
PUBS.push(()=>({kj:KITE[P.hold?.k]?kiMy:0}));
FRS.push((p,first)=>{const n=num(p.kj,0,1e9)|0,was=kiSeen.get(F.pid);if(n&&was!==undefined&&!first&&n>was)kiAt.set(F.pid,{n,at:Date.now()});if(n||was===undefined)kiSeen.set(F.pid,n)});

/* ---------- 연 가게 ---------- */
PT.kites='연 가게';XUI.kites=()=>kiShop();
{const base=villageObjs;villageObjs=k=>{const a=base(k);if(k===4)a.push({t:'kites',n:'연 가게',d:'지붕 위에서 견본 연들이 바람을 타고 논다.',x:520,y:602,w:74,h:70,k,act:'kites',dep:14});return a}}
MC.kites='#8fc8f0';ACT.kites=o=>[['연을 구경한다',()=>open_('kites')],['살펴본다',tell(o.n,o.d,2)]];
function kiShop(){if(panel?.t!=='kites')return;const B=$('pB'),g=el('div','zog');B.replaceChildren(el('p','sub','연을 들고 마을에 서면 바람을 타고 떠올라요. 달리면 더 높이 뜨고, F를 누르면 재주를 넘어요. 다른 마을에서도 날릴 수 있어요.'),g);
  for(const k in KITE){const [n,c,d]=KITE[k],e=el('article','zoc'),v=el('canvas'),t=el('div'),r=el('div','row'),own=G.items[k]||0;v.width=72;v.height=80;v.dataset.k=k;t.append(el('b','',n),el('p','sub',d+(own?` 가방에 ${own}개 있어요.`:'')));
    r.append(btn(`은화 ${c}닢`,()=>{if(G.won<c)return;G.won-=c;add(k);ding();log(`${josa(n,'을','를')} 은화 ${c}닢에 샀다.`);toast(`${josa(n,'을','를')} 샀어요. ‘바로 날리기’를 눌러 보세요`);save();renderUI();const y=B.scrollTop;kiShop();B.scrollTop=y},'go',G.won<c));
    if(own)r.append(btn(P.hold?.k===k?'날리는 중':'바로 날리기',()=>{close_();if(P.hold?.k!==k)hold(k)},'',P.hold?.k===k));t.append(r);e.append(v,t);g.append(e)}
  const loop=t=>{if(!g.isConnected)return;requestAnimationFrame(loop);for(const v of g.querySelectorAll('canvas')){const q=v.getContext('2d'),i=Object.keys(KITE).indexOf(v.dataset.k);for(let y=0;y<80;y++)px(q,0,y,72,1,y<30?'#8fc4ee':y<56?'#a8d4f4':'#c4e4f8');for(const [a,y,w] of [[4,14,16],[46,58,20],[52,8,10]]){const x=(a+t/260+i*9)%96-20;px(q,x,y,w,3,'#eef8ff');px(q,x+3,y-2,w-7,2,'#eef8ff')}
    const X=36+Math.sin(t/1100+i)*4,Y=29+Math.sin(t/800+i*2)*3;for(let j=0;j<60;j++){const w=j/60;px(q,X+(10-X)*w+Math.sin(w*3.1)*5,Y+(82-Y)*w,1,1,'#fffaf0')}kiBody(q,v.dataset.k,X,Y,Math.cos(t/1100+i)*.14,t+i*300,.3)}};requestAnimationFrame(loop)}
/* 가게 그림: 하늘색 차양, 견본을 건 대나무 살, 얼레와 실이 놓인 진열대 */
let kiSt=null;function kiStall(){if(kiSt)return kiSt;const c=mkc(100,92),g=c.getContext('2d'),LN='#4a2f3c',P=(x,y,a,b,q)=>px(g,x,y,a,b,q);g.translate(13,16);
  P(6,14,62,30,'#7a5348');P(6,14,62,3,'#5a3a38');for(let x=12;x<68;x+=8)P(x,17,1,27,'#6a463e');
  for(const x of [2,67]){P(x-1,2,7,68,LN);P(x,2,5,67,'#c9a05c');P(x,2,2,67,'#ecca84');P(x+4,2,1,67,'#9a7440');for(const y of [22,38,60])P(x,y,5,1,'#8a6434')}
  // 차양
  P(-8,-6,90,5,LN);P(-7,-5,88,3,'#c9a05c');P(-7,-5,88,1,'#f4dc9c');for(let i=0;i<9;i++){const X=-8+i*10,q=i%2?['#fffdf8','#ffffff','#dcd6e0']:['#7ab8ec','#b4dcfa','#4f8cc8'];P(X,-2,10,14,q[0]);P(X,-2,2,13,q[1]);P(X+9,-2,1,13,q[2]);P(X,-2,10,1,q[2]);P(X+1,12,8,2,q[0]);P(X+2,14,6,1,q[2]);P(X,9,10,1,q[2])}P(-9,-2,1,15,LN);P(82,-2,1,15,LN);
  // 진열대
  P(-1,42,76,29,LN);P(0,43,74,27,'#a8745a');P(0,43,74,5,'#e4b48c');P(0,43,74,1,'#ffe0bc');P(0,48,74,2,'#7a4c40');for(let x=9;x<74;x+=9)P(x,50,1,19,'#8c5c4a');P(0,68,74,2,'#7a4c40');
  // 앞에 건 작은 연 그림 셋
  const D=(x,y,a,b,l)=>{for(let j=-7;j<=7;j++){const w=7-Math.abs(j);P(x-w-1,y+j,w*2+3,1,LN)}for(let j=-6;j<=6;j++){const w=6-Math.abs(j);P(x-w,y+j,w+1,1,j<0?a:b);P(x+1,y+j,w,1,j<0?b:a)}P(x,y-1,1,1,l);P(x-1,y,3,1,l);P(x,y+1,1,1,l)};D(15,59,'#ff8fb0','#ffd3e0','#ffffff');D(37,59,'#ffd75e','#ff9a5c','#ffffff');D(59,59,'#7ab8ec','#c8a4f4','#ffffff');
  // 진열대 위: 얼레와 실타래
  for(const [x,q,l] of [[5,'#ef5a5e','#ff9a94'],[58,'#5aa0e8','#a4d0fa']]){P(x,34,11,10,LN);P(x+1,35,9,1,'#c9a05c');P(x+1,42,9,1,'#c9a05c');P(x+2,36,7,6,q);P(x+2,36,7,1,l);P(x+2,38,7,1,l);P(x+2,40,7,1,l)}
  // 벚꽃 장식
  for(const [x,y,q] of [[-6,-6,0],[-1,-9,1],[5,-6,2],[-7,0,1]]){rkFl(g,x,y,q);rkFl(g,73-x,y,q)}
  return kiSt=c}
let kiLook=null;const kiSeller=()=>kiLook||={b:'short',h:1,e:3,s:0,o:Math.max(0,OUTFITS.findIndex(q=>q.n==='벚꽃 한복')),t:Math.max(0,HATS.findIndex(q=>q.n==='벚꽃 머리핀'))};
DRAW.kites=(g,o,t)=>{const c=kiStall();
  // 견본 연 둘이 지붕 위에서 논다
  for(const [k,x,a] of [['kit_ra',12,0],['kit_bl',62,2]]){const X=x+Math.sin(t/1500+a)*4,Y=-46+Math.sin(t/1100+a*2)*3;for(let j=0;j<=40;j++){const w=j/40;px(g,X+(x-X)*w+Math.sin(w*3.1)*3,Y+4+(-6-Y)*w,1,1,'#fffaf0')}kiBody(g,k,X,Y,Math.cos(t/1500+a)*.12,t+a*400,.3)}
  g.save();g.drawImage(c,0,30,100,30,-13,14,100,30);g.beginPath();g.rect(7,-12,60,55);g.clip();drawChar(g,sprite(kiSeller()),37,51,1,t,{noShadow:1});g.restore();
  g.drawImage(c,0,0,100,31,-13,-16,100,31);g.drawImage(c,0,31,30,27,-13,15,30,27);g.drawImage(c,70,31,30,27,57,15,30,27);g.drawImage(c,0,58,100,34,-13,42,100,34)};
