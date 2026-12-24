/* 고양이 용품(at 5: 고양이 매점)과 특산품 교환 의상(at 10~13: 마을 주민). sp = 필요한 특산품 수. 번호가 저장되므로 뒤에만 더한다 */
const SPEC=['icef','wish','pearl','stard'];
Object.assign(ICON,{icef:['...cc...','.c.ww.c.','..cwwc..','cwwBBwwc','cwwBBwwc','..cwwc..','.c.ww.c.','...cc...'],wish:['...nn...','..rrrr..','.OyyyyO.','.OywwyO.','.OywwyO.','.OyyyyO.','..rrrr..','...r....'],pearl:['........','..pwwc..','.pwwwcc.','.wwwwcl.','.ywwcll.','.yywpll.','..yppl..','........'],stard:['...y....','...yy...','.yyywyyy','..ywwyy.','...yyy..','..yyVyy.','..y..Vy.','........']});
const rowsAt=(g,x,y,rows,C)=>rows.forEach((r,j)=>[...r].forEach((c,i)=>{if(C[c])px(g,x+i,y+j,1,1,C[c])}));
/* 정수리를 따라 휘는 머리띠 */
const band=(g,c,l=mix(c,'#ffffff',.3))=>{for(let x=11;x<38;x++){const y=Math.round(13+((x-24.5)/13.5)**2*7);px(g,x,y,1,3,mix(c,'#000000',.45));px(g,x,y,1,2,c);if(x>14&&x<31)px(g,x,y,1,1,l)}};
const furEars=(g,c,ear,tip)=>{const C={o:mix(c,'#1a1020',.62),c,l:mix(c,'#ffffff',.3),d:mix(c,'#000000',.18),p:ear,q:mix(ear,'#8a3050',.3),t:tip||mix(c,'#ffffff',.3)};
  const L=['..oo.......','..otto.....','.ottcoo....','.otcccdo...','.ocppccdo..','occpppccdo.','ocpppppccdo','ocpppppqccd','ocppppqqccd','ocpppqqqccd','.occqqqcccd'];
  rowsAt(g,10,4,L,C);rowsAt(g,29,4,L.map(r=>[...r].reverse().join('')),C);
  // 귀 아랫부분을 머리띠까지 이어 붙인다
  for(let x=11;x<21;x++){const b=Math.round(13+((x-24.5)/13.5)**2*7);for(let y=15;y<b;y++){const e=y<17?11:12;if(x<e)continue;const q=x===e?C.o:x>18?C.d:C.c;px(g,x,y,1,1,q);px(g,49-x,y,1,1,q)}}band(g,c)};
const bow=(g,x,y,c)=>{const o=mix(c,'#000000',.5);rowsAt(g,x,y,['.oo...oo.','occo.occo','ocllollco','occcoccdo','.oodcdoo.','..odood..'],{o,c,l:mix(c,'#ffffff',.4),d:mix(c,'#000000',.2)})};
HATS.push(
  {n:'까만 고양이 머리띠',at:5,cost:14,x:g=>{furEars(g,'#3a3644','#f2a2b6');rowsAt(g,33,14,['.y.','yyy','yky'],{y:'#ecc568',k:'#5b3a26'})}},
  {n:'치즈 고양이 머리띠',at:5,cost:14,x:g=>{furEars(g,'#eda04e','#ffd2c4');for(const x of [21,24,27])px(g,x,13,1,2,'#c8752c')}},
  {n:'하얀 고양이 머리띠',at:5,cost:14,x:g=>{furEars(g,'#f4f1f6','#f7b6c6');bow(g,30,12,'#e2607c')}},
  {n:'얼음꽃 머리핀',at:10,sp:3,x:g=>{rowsAt(g,30,11,['....b....','.b..w..b.','..bcwcb..','..cwswc..','bwwsYswwb','..cwswc..','..bcwcb..','.b..w..b.','....b....'],{b:'#4f8fc4',c:'#9fd4ee',w:'#ffffff',s:'#d2effb',Y:'#ffe9a0'});for(const [x,y,h] of [[33,20,3],[36,19,5]]){px(g,x,y,1,h,'#9fd4ee');px(g,x,y+h,1,2,'#ffffff')}}},
  {n:'눈꽃 왕관',at:10,sp:6,x:g=>{band(g,'#a9c6e4','#ffffff');for(const [x,h] of [[14,4],[18,6],[24,10],[30,6],[34,4]]){const b=x===24?12:x===14||x===34?16:14;for(let i=0;i<h;i++){const w=1+(i/h*3|0);px(g,x-(w>>1)-1,b-h+i,w+2,1,'#5c86b4');px(g,x-(w>>1),b-h+i,w,1,i%3?'#d2e6f6':'#ffffff')}px(g,x,b-2,1,2,'#4fa3e0')}px(g,23,8,3,3,'#4fa3e0');px(g,23,8,1,1,'#ffffff')}},
  {n:'달토끼 비녀',at:11,sp:3,x:g=>{rowsAt(g,30,9,['..ooooo..','.oyyyyYo.','oyyyoooYo','oyyo.ww..','oyyo.wwo.','oyyowwwwo','oyyowkwwo','.oyyoooyo','.ooyyyyo.','...oooo..'],{o:'#8a5a20',y:'#f6cf5e',Y:'#fff0b0',w:'#ffffff',k:'#d8434c'});for(const [x,h] of [[32,5],[35,8],[38,6]]){px(g,x,19,1,h,'#d8b25c');px(g,x,19+h,1,3,'#e2505f');px(g,x,19+(h>>1),1,1,'#fff0b0')}}},
  {n:'여우 귀 머리띠',at:11,sp:5,x:g=>{furEars(g,'#d9703a','#fbe3cc','#5a3230')}},
  {n:'진주 조개 머리띠',at:12,sp:4,x:g=>{band(g,'#7cc4c4');for(let x=12;x<37;x+=4){const y=Math.round(12+((x-24)/13.5)**2*7);px(g,x,y,3,3,'#b9a9cc');px(g,x,y,2,2,'#ffffff');px(g,x+2,y+1,1,1,'#f6d8e6')}rowsAt(g,29,7,['...ooo...','.oopspoo.','opspspspo','opspspspo','opspspspo','.opspspo.','..opspo..','...oyo...'],{o:'#a85a78',p:'#f7b6c6',s:'#fff0f3',y:'#ffffff'})}},
  {n:'리본 해군 모자',at:12,sp:5,x:g=>{px(g,14,6,21,8,'#8f9cb8');px(g,15,5,19,8,'#ffffff');px(g,16,5,17,1,'#e4eaf5');px(g,13,12,23,4,'#17264f');px(g,13,12,23,3,'#2f4f8f');px(g,14,13,21,1,'#ecc568');px(g,23,7,3,4,'#2f4f8f');px(g,22,8,5,1,'#2f4f8f');px(g,33,15,3,8,'#24407c');px(g,36,16,3,9,'#2f4f8f');px(g,33,22,3,1,'#ecc568');px(g,36,24,3,1,'#ecc568')}},
  {n:'별 머리띠',at:13,sp:4,x:g=>{band(g,'#5a4a94');for(const [x,y] of [[10,0],[30,0]]){const s=x<20?1:-1;for(let i=0;i<5;i++)px(g,x+4+(i%2)*s+(i>2?s:0),y+9+i,1,1,'#c8b4ec');rowsAt(g,x,y,['....o....','...oyo...','oooyYyooo','oyyYYyyyo','.oyyyyyo.','.oyyyyyo.','oyyoooyyo','ooo...ooo'],{o:'#a8702a',y:'#ffd75e',Y:'#fff6c8'})}}});
/* 옷자락이 넓은 치마: 줄마다 [폭, 색] */
let capeWas=0; // 1이면 눈토끼 케이프를 뒤집기 전 모양으로 그린다
const gown=(g,y0,rows)=>rows.forEach(([w,c],i)=>px(g,25-Math.round(w/2),y0+i,w,1,c));
OUTFITS.push(
  {n:'눈토끼 케이프',top:'#ffffff',leg:'#6f93c4',at:10,sp:8,x:g=>{g.save();if(!capeWas){g.translate(49,0);g.scale(-1,1)}gown(g,43,[[15,'#6f93c4'],[17,'#7fa6d6'],[19,'#6f93c4'],[21,'#ffffff'],[21,'#d9e4f2']]);gown(g,38,[[17,'#ffffff'],[19,'#f6f9fd'],[21,'#eef3fa'],[23,'#e2eaf5'],[23,'#ffffff']]);for(let x=14;x<36;x+=2)px(g,x,43,1,1,'#cfdcec');px(g,24,38,1,5,'#cfdcec');rowsAt(g,20,38,['.pp.pp.','ppqpqpp','.p.q.p.'],{p:'#f2a2b6',q:'#d8687f'});px(g,21,41,2,2,'#ffffff');px(g,27,41,2,2,'#ffffff');g.restore()}},
  {n:'나비 한복',top:'#efe6fa',leg:'#7a62b8',at:11,sp:8,x:g=>{gown(g,41,[[15,'#8d74cc'],[19,'#9a82d6'],[21,'#8d74cc'],[23,'#a48de0'],[25,'#8d74cc'],[25,'#f6cf5e'],[23,'#6a53a6']]);for(const x of [17,21,29,33])px(g,x,43,1,4,'#7a62b8');px(g,17,38,15,3,'#efe6fa');px(g,17,40,15,1,'#cdbce8');px(g,22,38,2,3,'#ffffff');px(g,25,38,2,3,'#e2607c');px(g,25,41,1,5,'#e2607c');px(g,27,41,1,4,'#f28aa0');for(const [x,y] of [[17,44],[30,44]])rowsAt(g,x,y,['y.y','yoy','y.y'],{y:'#ffe08a',o:'#d8843a'})}},
  {n:'인어 드레스',top:'#8fe0d6',leg:'#3f8fb0',at:12,sp:9,x:g=>{gown(g,41,[[13,'#5cc4c0'],[14,'#4fb2bc'],[15,'#4aa0bc'],[17,'#5a8cc4'],[21,'#7a80cc'],[27,'#a894dc'],[25,'#d8ccf6']]);for(let y=41;y<46;y++)for(let x=19+(y%2);x<31;x+=2)px(g,x,y,1,1,'#b6f0e6');px(g,18,38,13,1,'#ffffff');for(let x=18;x<31;x+=2)px(g,x,38,1,1,'#f2d8ea');px(g,20,39,4,2,'#f7b6c6');px(g,26,39,4,2,'#f7b6c6');px(g,21,39,2,1,'#fff0f3');px(g,27,39,2,1,'#fff0f3');for(let x=13;x<37;x+=3)px(g,x,46,1,1,'#ffffff')}},
  {n:'별무리 드레스',top:'#2c2f6e',leg:'#2c2f6e',at:13,sp:10,x:g=>{gown(g,41,[[13,'#ecc568'],[16,'#2c2f6e'],[19,'#34397f'],[22,'#454696'],[25,'#6a5ab4'],[27,'#9a82d6'],[27,'#d8ccf6']]);for(const [x,y] of [[18,43],[23,43],[29,43],[16,45],[21,45],[26,44],[32,45],[14,46],[24,46],[30,46]])px(g,x,y,1,1,(x+y)%3?'#ffe58a':'#ffffff');px(g,20,38,9,1,'#d8ccf6');rowsAt(g,22,38,['..y..','yyYyy','.y.y.'],{y:'#ffd75e',Y:'#ffffff'})}});
SCARVES.push(
  {n:'눈송이 목도리',at:10,sp:5,x:g=>{wrap(g,'#8fc0e6',{dots:'#ffffff',fringe:'#ffffff'});rowsAt(g,16,37,['.w.w.','..w..','.www.','..w..'],{w:'#ffffff'})}},
  {n:'진주 목걸이',at:12,sp:4,x:g=>{for(const [x,y] of [[17,37],[19,38],[21,39],[23,40],[25,40],[27,39],[29,38],[31,37]]){px(g,x,y,2,2,'#c9b4d6');px(g,x,y,2,1,'#ffffff');px(g,x,y,1,2,'#ffffff')}rowsAt(g,22,41,['.ooo.','opspo','.opo.'],{o:'#a85a78',p:'#f7b6c6',s:'#ffffff'})}},
  {n:'은하수 목도리',at:13,sp:6,x:g=>{wrap(g,'#3a3a86',{dots:'#ffe58a',fringe:'#c8b4ec'});px(g,16,40,17,1,'#6a5ab4');px(g,27,44,4,1,'#6a5ab4');px(g,20,38,1,1,'#ffffff');px(g,30,39,1,1,'#ffffff')}});
/* 고양이 매점의 방울 목걸이 */
for(const [n,c,b] of [['빨간 방울 목걸이','#d8434c','#f6c445'],['파란 방울 목걸이','#3f78cc','#e9eef6'],['까만 방울 목걸이','#2a2734','#f6c445']])SCARVES.push({n,at:5,cost:14,x:g=>{for(let x=17;x<33;x++){const y=37+Math.round(1.6-((x-24.5)/8)**2*1.6);px(g,x,y,1,3,mix(c,'#000000',.4));px(g,x,y,1,2,c);if(x%4===1)px(g,x,y,1,1,mix(c,'#ffffff',.45))}},
  bell:(g,d)=>{const o=mix(b,'#3a2010',.62),X=22+d,Y=40-(d?1:0);px(g,24+Math.sign(d),39,2,2,o);px(g,X+1,Y,4,1,o);px(g,X,Y+1,6,4,o);px(g,X+1,Y+5,4,1,o);px(g,X+1,Y+1,4,4,b);px(g,X+1,Y+1,2,1,'#ffffff');px(g,X+1,Y+3,4,1,mix(b,'#3a2010',.3));px(g,X+2+(d>0)*1,Y+4,1,1,o)}});
/* 꼬리와 날개: 몸 뒤, 왼쪽에 그린다(얼굴이 오른쪽을 본다). w = 살랑이는 자세(0, 1) */
const tail=(pts,cols,rad,k=1)=>(G_,w)=>{const cv=mkc(50,50),g=cv.getContext('2d');const P=[],n=36;for(let i=0;i<=n;i++){const q=i/n,s=q*(pts.length-1),a=Math.min(pts.length-2,s|0),f=s-a,p=pts[a],r=pts[a+1];P.push([p[0]+(r[0]-p[0])*f+(w?q*q*3*k:0),p[1]+(r[1]-p[1])*f+(w?q*q*k:0),rad(q),q])}
  const dot=(x,y,r,c)=>{if(r<2&&rad(0)<1)return px(g,Math.round(x)-(r>1),Math.round(y)-(r>1),r>1?4:2,r>1?4:2,c);for(let j=-Math.ceil(r);j<=r;j++)for(let i=-Math.ceil(r);i<=r;i++)if(i*i+j*j<=r*r+.4)px(g,Math.round(x)+i,Math.round(y)+j,1,1,c)};
  for(const [x,y,r] of P)dot(x,y,r+1,cols.o);for(const [x,y,r,q] of P)dot(x,y,r,cols.f(q));for(const [x,y,r,q] of P)if(r>1)px(g,Math.round(x-r*.6),Math.round(y-r*.4),1,1,mix(cols.f(q),'#ffffff',.3));G_.save();G_.translate(49,0);G_.scale(-1,1);G_.drawImage(cv,0,0);G_.restore()};
const CATP=[[28,41],[34,41],[39,39],[41,35],[40,30],[42,26]],catR=()=>.5;
const wing=(g,w)=>{for(const s of [-1,1])for(const [cx,cy,rx,ry,a] of [[13,32,10,7,-.55],[11,42,7,5,.35]]){const A=a*s+(w?.16*s:0),X=24.5+s*(cx+(w?-1:0)),C=Math.cos(A),S=Math.sin(A);for(let y=cy-12;y<=cy+12;y++)for(let x=Math.round(X-13);x<=X+13;x++){const dx=x-X,dy=y-cy,u=(dx*C+dy*S)/rx,v=(-dx*S+dy*C)/ry,d=u*u+v*v;if(d<=1)px(g,x,y,1,1,d>.76?'#7d6cc0':d>.55?'#e8e0ff':Math.abs(v)<.12||Math.abs(u*.7-v)<.1?'#b9a8ee':(x+y)%7===0?'#ffffff':v<0?'#cfeef6':'#dccffa')}}};
TAILS.push(
  {n:'까만 고양이 꼬리',at:5,cost:12,x:tail(CATP,{o:'#17141f',f:()=>'#3a3644'},catR)},
  {n:'치즈 고양이 꼬리',at:5,cost:12,x:tail(CATP,{o:'#7a4420',f:q=>q>.88?'#fff0d8':(q*9|0)%2?'#c8752c':'#eda04e'},catR)},
  {n:'하얀 고양이 꼬리',at:5,cost:12,x:tail(CATP,{o:'#8d7f98',f:q=>q>.88?'#f7c6d4':'#f4f1f6'},catR)},
  {n:'여우 꼬리',at:11,sp:6,x:tail([[28,41],[34,41],[39,38],[41,32],[40,25]],{o:'#6a2f1c',f:q=>q>.72?'#fff3e2':'#d9703a'},q=>1.2+Math.sin(Math.min(1,q*1.12)*Math.PI*.86+.1)*3.2,.8)},
  {n:'요정 날개',at:13,sp:8,x:wing},
  // 토끼 꼬리: 동그란 솜뭉치. tw가 있으면 천천히 살랑이는 대신 쫑긋쫑긋 두 번씩 튄다
  {n:'토끼 꼬리',at:0,cost:9,tw:1,x:(g,w)=>rowsAt(g,34,w?34:36,w?['...oooo...','..owwwwo..','.owwwwwwo.','owwwwwwwso','owwwwwwwso','owwpwwwsso','owwwwwpsso','.owwwwsso.','..osssso..','...oooo...']:['..oo.oo...','.owwowwoo.','owwwwwwwwo','owwwwwwwso','owwpwwwwso','owwwwwpsso','.owwwwssso','..ossssoo.','...oooo...'],{o:'#8d7f98',w:'#ffffff',s:'#d9d3e6',p:'#f7d3dd'})});
