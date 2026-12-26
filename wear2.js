/* ===== 동물 머리띠와 꼬리, 마을과 칸마다 새로 들어온 옷 =====
   at: 0~3 역, 4 온천, 5 고양이 매점, 6 벚꽃역, 7 도박칸, 8 식당칸, 10~14 특산품 교환, 20 잠수 가게. 번호가 저장되므로 뒤에만 더한다 */
/* 오른쪽을 보고 서 있으므로 등 뒤는 왼쪽이다. 오른쪽에 그린 꽁무니를 왼쪽으로 옮긴다 */
const behind_=fn=>(g,w)=>{g.save();g.translate(49,0);g.scale(-1,1);fn(g,w);g.restore()};
const pair_=(g,x,y,rows,C)=>{rowsAt(g,x,y,rows,C);rows.forEach((r,j)=>[...r].forEach((c,i)=>{if(C[c])px(g,49-x-i,y+j,1,1,C[c])}))};
const wing24=(g,x,y,rows,C)=>{rowsAt(g,x,y,rows,C);rows.forEach((r,j)=>[...r].forEach((c,i)=>{if(C[c])px(g,48-x-i,y+j,1,1,C[c])}))};
const disc_=(g,cx,cy,r,c)=>{for(let j=-r;j<=r;j++){const w=Math.round(Math.sqrt(Math.max(0,(r+.35)**2-j*j))-.15);px(g,cx-w,cy+j,w*2+1,1,c)}};
const earPair=(g,cx,cy,r,c,inn,ir=r-3)=>{const o=mix(c,'#1a1020',.6);for(const x of [cx,49-cx]){disc_(g,x,cy,r,o);disc_(g,x,cy,r-1,c);disc_(g,x,cy+1,ir,mix(inn,'#8a3050',.25));disc_(g,x,cy+2,ir-1,inn);px(g,x-r+3,cy-r+2,3,1,mix(c,'#ffffff',.4))}};
/* 둥근 귀 아래쪽을 머리띠까지 이어 붙인다. 바깥 선도 띠까지 그대로 내려온다 */
const earJoin=(g,cx,cy,r,c,a,b)=>{const o=mix(c,'#1a1020',.6),d=mix(c,'#000000',.18);for(let x=a;x<=b;x++){const y0=cy+Math.floor(Math.sqrt(Math.max(0,(r+.35)**2-(x-cx)**2))),e=Math.round(13+((x-24.5)/13.5)**2*7);for(let y=y0;y<e+1;y++){const q=x===a?o:x>=b-1?d:c;px(g,x,y,1,1,q);px(g,49-x,y,1,1,q)}}};
const feeler=(g,c,pts,tip)=>{for(const m of [0,1]){let [a,b]=pts[0];for(const [x,y] of pts.slice(1)){const n=Math.max(Math.abs(x-a),Math.abs(y-b));for(let i=0;i<=n;i++){const X=Math.round(a+(x-a)*i/n),Y=Math.round(b+(y-b)*i/n);px(g,m?48-X:X,Y,2,1,c)}a=x;b=y}tip(g,m?48-a:a,b)}};
const fit=(rows,C,y=38)=>g=>rowsAt(g,15,y,rows,C);
const SAK={o:'#b8486e',p:'#f7a8c0',P:'#ffd3e0',w:'#fff4f8',y:'#f6cf5e',r:'#e2607c',G:'#6fae72'};
const flower=(g,x,y)=>rowsAt(g,x,y,['...ooo...','..oPwPo..','oooPpPooo','oPPpypPPo','oPwpypwPo','.oopPpoo.','.oPPpPPo.','.oPwowPo.','..oo.oo..'],SAK);
const petalS=(g,x,y)=>rowsAt(g,x,y,['.pp.','PpyP','.PP.'],SAK);

/* ---------- 원래 있던 모자의 도트를 다시 그린다 ---------- */
const reHat=(n,x)=>HATS.find(h=>h.n===n).x=x;
/* 버섯 모자: 둥글게 부푼 갓, 밝은 쪽과 그늘, 갓 아래의 주름 */
function shroom(g){const R='#d24b46',D='#a8323a',L='#ec7a68',o='#5e1c28';
  const W=[9,15,19,23,27,29,31,33,33,35,35,35];W.forEach((w,j)=>{const x=25-(w+1)/2|0,y=4+j;px(g,x-1,y,w+2,1,o);px(g,x,y,w,1,R);px(g,x+w-Math.ceil(w*.2),y,Math.ceil(w*.2),1,D);if(j>0&&j<8)px(g,x+2,y,Math.ceil(w*.14),1,L)});px(g,21,3,9,1,o);
  px(g,8,16,34,1,D);px(g,9,17,32,2,'#f6e8cc');for(let x=10;x<41;x+=3)px(g,x,17,1,2,'#d9bf98');px(g,8,17,1,2,o);px(g,41,17,1,2,o);px(g,10,19,30,1,'#a8825e');
  const s='#fff8ee',q='#e9cfc4';for(const [x,y,a] of [[20,6,['.ss.','ssss','sssq','.qq.']],[30,9,['.sss.','sssss','ssssq','.sqq.']],[12,10,['.ss.','ssss','sssq','.qq.']],[24,12,['ss','sq']],[36,14,['ss','sq']],[17,14,['ss','sq']],[27,5,['ss','sq']]])rowsAt(g,x,y,a,{s,q})}
reHat('버섯 모자',shroom);
/* 사슴뿔: 가지가 셋으로 갈라진 뿔과 보송한 귀 */
const ANT_=['....oo.....','oo.occo....','cco.occo..o','occo.oco.oc','.occo.occoc','..occ.occco','...occoccd.','....occcdo.','.....occdo.','......ocdo.','......ocdo.','......occd.'];
reHat('사슴뿔',g=>{const C={o:'#4a2c1c',c:'#b07c4c',d:'#8a5c38'};pair_(g,9,1,ANT_,C);for(const [x,y] of [[17,5],[12,4],[16,9]]){px(g,x,y,1,1,'#dcb482');px(g,49-x,y,1,1,'#dcb482')}
  pair_(g,6,12,['.ooo....','occcoo..','ocppcco.','.ocpppco','..occpco','...ooooo'],{o:'#5a3420',c:'#b5794a',p:'#f3c9b0'});
  // 뿔 밑동과 귀 밑동을 머리띠까지 이어 내린다
  const by=x=>Math.round(13+((x-24.5)/13.5)**2*7);for(const m of [0,1]){const X=x=>m?49-x:x;for(const [x,c] of [[15,C.o],[16,C.c],[17,C.c],[18,C.d],[19,C.o]])for(let y=13;y<=by(X(x))+1;y++)px(g,X(x),y,1,1,c);for(const [x,y0,c] of [[11,17,'#b5794a'],[12,16,'#b5794a'],[13,15,'#b5794a'],[14,16,'#5a3420'],[10,18,'#5a3420']])for(let y=y0;y<=by(X(x))+(x>10?1:-1);y++)px(g,X(x),y,1,1,c)}
  band(g,'#a86f42');for(const m of [0,1])for(const [x,c] of [[15,C.o],[16,'#dcb482'],[17,C.c],[18,C.c],[19,C.o]]){const X=m?49-x:x;px(g,X,by(X)-1,1,2,c)}px(g,23,11,3,2,'#6fae72');px(g,21,10,2,2,'#4a7a50');px(g,26,10,2,2,'#4a7a50');px(g,24,9,2,2,'#e2505f')});
/* 해군 모자: 둥근 천의 주름과 그늘, 금빛 닻, 뒤로 늘어뜨린 리본 */
function sailorHat(g,rib='#2f4f8f',lace=0){const o='#5f6f94',s='#cfd8ea',W='#ffffff',d=mix(rib,'#0c1230',.5);
  [[17,5],[21,6],[25,7],[27,8],[27,9],[27,10],[25,11]].forEach(([w,y],j)=>{const x=25-(w+1)/2|0;px(g,x-1,y,w+2,1,o);px(g,x,y,w,1,W);px(g,x+w-3,y,3,1,s);if(j>3)px(g,x+3,y,w-6,1,j>5?s:'#eef2fa')});px(g,16,4,17,1,o);for(const x of [17,22,28,33])px(g,x,9,1,2,s);
  px(g,11,12,27,5,d);px(g,12,12,25,4,rib);px(g,12,12,25,1,mix(rib,'#ffffff',.35));px(g,12,15,25,1,'#ecc568');
  rowsAt(g,21,5,['..yyy..','..y.y..','...y...','.yyyyy.','...y...','y..y..y','yy.y.yy','.yyyyy.'],{y:'#d9a53c'});px(g,22,8,1,1,'#fff0b0');
  rowsAt(g,34,13,['.oo..','occo.','occco','.occo','.occo','.occo','.occo','..occ','..yyo','..oo.'],{o:d,c:rib,y:'#ecc568'});rowsAt(g,31,16,['occo','occo','occo','occo','yyo.','oo..'],{o:d,c:mix(rib,'#ffffff',.12),y:'#ecc568'});
  if(lace)for(let x=11;x<38;x+=3)px(g,x,17,2,1,W)}
reHat('리본 해군 모자',g=>{sailorHat(g,'#2f4f8f',1);bow(g,29,10,'#e23f52')});
/* 토끼 꼬리: 허리 바로 옆에 붙인다 */
{const T=TAILS.find(q=>q.n==='토끼 꼬리'),x=T.x;T.x=behind_((g,w)=>{g.save();g.translate(-5,2);x(g,w);g.restore()})}

/* ---------- 동물 머리띠 ---------- */
/* 메이드 머리띠: 머리를 따라 둥글게 두른 검은 띠, 그 바깥으로 활짝 퍼진 흰 주름 프릴, 양 끝의 검은 리본. 가운데(x=24.5)를 기준으로 좌우가 같다 */
function maidBand(g){const W=7,A=1.08,at=(x,y)=>{const dx=(x-24.5)/13.6,dy=(y-28)/12.6;return[Math.atan2(dx,-dy),Math.hypot(dx,dy)]},M={};
  for(let y=0;y<30;y++)for(let x=0;x<50;x++){const [a,r]=at(x,y);if(Math.abs(a)>A||r<1)continue;const q=(a/A+1)/2*W,k=Math.abs(q%1-.5)*2,top=1.56-.15*k**2.4-(Math.abs(a)/A)**4*.08;if(r<1.07||r>top)continue;
    // 주름 골은 띠에 가까울수록 짙고, 바깥으로 갈수록 옅어진다
    const h=(r-1.07)/(top-1.07);M[y*50+x]=k>.8?(h<.5?'#aab2cc':'#c6cde0'):h<.18?'#c6cde0':k>.5&&h<.45?'#e4e8f2':'#ffffff'}
  for(const i in M){const x=i%50,y=i/50|0;for(const [u,v] of [[-1,0],[1,0],[0,-1],[0,1]])if(!M[(y+v)*50+x+u]&&y+v>=0)px(g,x+u,y+v,1,1,'#8c95b4')}for(const i in M)px(g,i%50,i/50|0,1,1,M[i]);
  for(let y=8;y<30;y++)for(let x=5;x<45;x++){const [a,r]=at(x,y);if(Math.abs(a)<A+.06&&r>=.93&&r<1.09)px(g,x,y,1,1,r>1.03?'#3d394c':'#1d1a26')}
  for(const m of [0,1])rowsAt(g,m?37:6,21,['.oo.oo.','okkokko','.okkko.','..oko..','.oo.o..','.o..oo.','oo...o.'].map(r=>m?r:[...r].reverse().join('')),{o:'#15121c',k:'#3d394c'})}
HATS.push(
  {n:'생쥐 머리띠',at:5,cost:14,x:g=>{earPair(g,12,9,8,'#a9a6b4','#f7b9c8',5);band(g,'#a9a6b4')}},
  {n:'강아지 머리띠',at:0,cost:14,x:g=>{band(g,'#c4864a','#d99c5e');
    // 귀가 띠와 만나는 안쪽 위에는 테두리를 두지 않아 한 덩어리로 이어진다. 가운데는 까만 코
    pair_(g,4,15,['....oooooo','..oocccccc','.occcccccc','occccccccc','occcddcccc','occdddcco.','occddddo..','occddddo..','occdddco..','occdddco..','occccdco..','.occccco..','.occccoo..','..ooooo...'],{o:'#5a3420',c:'#c4864a',d:'#a4683a'});
    rowsAt(g,20,13,['..bbbbb..','.bkkkkkb.','bkkwwkkkb','bkkkkkkkb','.bkkkkkb.','..bbkbb..','....b....'],{k:'#1e1820',w:'#a89fb2',b:'#d99c5e'})}},
  {n:'너구리 귀 머리띠',at:1,cost:15,x:g=>{const C={o:'#2a2026',k:'#4a3c40',c:'#8b7460',l:'#b59a80',w:'#f4e6d2'};pair_(g,8,8,['...oooo....','..okkkko...','.okkkkkko..','okkwwwkkko.','okwwwwwkkco','okwwwwwwkco','okwwwwwwcco','.okwwwwlcco','.okcwwllcc.','..occllcc..','...occcc...'],C);band(g,'#8b7460');for(const x of [20,24,28])px(g,x,14,2,1,'#4a3c40')}},
  {n:'곰돌이 머리띠',at:3,cost:15,x:g=>{earPair(g,14,11,6,'#9a6438','#f0cfa0',3);earJoin(g,14,11,6,'#9a6438',11,18);band(g,'#9a6438');bow(g,30,12,'#d8434c')},
    was:g=>{g.translate(0,3);earPair(g,13,9,6,'#9a6438','#f0cfa0',3);band(g,'#9a6438');bow(g,30,11,'#d8434c')}},
  {n:'양뿔 머리띠',at:0,cost:18,x:g=>{const C={o:'#5e4630',c:'#d9bd8c',l:'#f3e2bc',d:'#b08f5e'};pair_(g,4,7,['...ooooooo..','..olllcccdoo','.ollcccdccco','olccdoooocdc','olcdollcoocd','occoolcdcocd','odcoccdocodc','occdooooccdo','.ocddccccdo.','..occddcdo..','...ooooo....'],C);for(let x=12;x<38;x+=3){const y=Math.round(12+((x-24.5)/13.5)**2*6);disc_(g,x,y,2,'#b9b2c4');disc_(g,x,y,1,'#ffffff');px(g,x-1,y-1,2,1,'#ffffff')}}},
  {n:'꼬마 버섯 머리띠',at:3,cost:17,x:g=>{band(g,'#6b8f4e');const cap=(x,y,r,c)=>{const o=mix(c,'#1a1020',.6),st='#f6e8cc';px(g,x-1,y,3,r+3,o);px(g,x,y,r>3?2:1,r+2,st);for(let j=0;j<r;j++){const w=Math.round(Math.sqrt(1-((r-j-.5)/r)**2)*(r+1))+1;px(g,x-w,y-r+j,w*2+1,1,o);px(g,x-w+1,y-r+j,w*2-1,1,j?c:mix(c,'#ffffff',.25))}px(g,x-r-1,y,r*2+3,1,o);px(g,x-r+1,y-r+2,2,1,'#fff8ee');px(g,x+1,y-r+1+(r>3),r>3?2:1,1,'#fff8ee')};
    cap(14,11,4,'#d24b46');cap(20,7,3,'#e8954a');cap(26,8,5,'#d24b46');cap(33,9,3,'#8f74c8');cap(37,13,3,'#e8954a');for(const [x,y] of [[17,12],[23,11],[30,12]]){px(g,x,y,2,2,'#4a7a50');px(g,x+1,y-1,1,1,'#8fbf62')}}},
  {n:'별빛 더듬이',at:99,cost:14,x:g=>{band(g,'#3a3448');feeler(g,'#2c2838',[[17,12],[15,7],[12,3]],(g,x,y)=>{disc_(g,x+1,y,3,'rgba(240,250,140,.35)');disc_(g,x+1,y,1,'#f4f98a');px(g,x,y-1,1,1,'#ffffff')});px(g,20,12,9,2,'#d8573c')}},
  {n:'개미 더듬이',at:3,cost:12,x:g=>{band(g,'#6b2f28');feeler(g,'#3a1a1c',[[18,12],[16,4],[9,7]],(g,x,y)=>{px(g,x-1,y,3,3,'#3a1a1c');px(g,x,y,1,1,'#a85a48')})}},
  {n:'양머리 수건',at:4,cost:6,x:g=>{const o='#8ba4c8',W='#ffffff',s='#dde6f4',b='#8db7dc';
    for(let x=11;x<38;x++){const y=Math.round(11+((x-24.5)/13.5)**2*6);px(g,x,y-1,1,7,o);px(g,x,y,1,5,W);px(g,x,y+3,1,1,b);px(g,x,y+5,1,1,s)}
    pair_(g,4,12,['...ooooo..','.oowwwwso.','owwooowwso','owowwwowso','owowsowoso','owowooowso','owswwwwsso','.osssssso.','..ooooooo.'],{o,w:W,s});}},
  {n:'메이드 머리띠',at:8,cost:14,x:g=>maidBand(g)},
  {n:'바니 머리띠',at:7,cost:17,x:g=>{const C={o:'#0f0d16',c:'#2c2936',l:'#565066',p:'#f08aa8',q:'#c85a7c'};pair_(g,14,0,['..ooo..','.occlo.','occpclo','ocppclo','ocppclo','ocppclo','ocppclo','ocppclo','ocppclo','ocppclo','ocppclo','.oppcco','.oppcco','.oqpcco'],C);band(g,'#2c2936');for(let x=15;x<21;x++){const e=Math.round(13+((x-24.5)/13.5)**2*7)+1,c=x===15||x===20?C.o:C.c;px(g,x,13,1,Math.max(1,e-13),c);px(g,49-x,13,1,Math.max(1,e-13),c)}for(const x of [16,17])for(const X of [x,49-x]){px(g,X,13,1,1,C.p);px(g,X,14,1,1,x===16?C.o:C.q)}}},
  {n:'사또 모자',at:1,cost:21,x:g=>{const k='#1c1b26',l='#45435a';[[13,3],[15,4],[17,5],[17,6],[17,7],[17,8],[17,9],[17,10]].forEach(([w,y])=>{px(g,25-(w+1)/2|0,y,w,1,k);px(g,(25-(w+1)/2|0)+2,y,2,1,l)});px(g,16,10,17,3,'#c4323e');px(g,16,10,17,1,'#e8646a');rowsAt(g,22,9,['.yyy.','yYYyy','yYryy','.yyy.'],{y:'#d9a53c',Y:'#fff0b0',r:'#d8434c'});
    px(g,8,13,33,3,k);px(g,5,14,39,2,k);px(g,8,13,33,1,l);
    // 공작 깃과 붉은 상모
    rowsAt(g,30,0,['......gg.','....ggbbg','...gbbyBg','..ggbBBg.','.ggggg...','.gg......','gg.......'],{g:'#3f8f6a',b:'#3f78cc',B:'#1c3a7a',y:'#ffd75e'});rowsAt(g,12,1,['...rrr','..rRrr','.rRrr.','rRrr..','rrr...'],{r:'#c4323e',R:'#f07a7a'});
    for(let i=0;i<8;i++){const c=i%2?'#ecc568':'#d8434c';px(g,9,16+i*2,1,2,c);px(g,39,16+i*2,1,2,c)}}},
  {n:'익선관',at:1,cost:27,x:g=>{const k='#221d2c',l='#4b425e',y='#d9a53c';g.save();g.translate(0,5);
    // 뒤 날개: 모자 가운데(24)를 기준으로 좌우가 같게, 옆으로는 한 칸만 나온다
    wing24(g,9,0,['...oo..','..okko.','.oklko.','.oklko.','okllko.','okllko.','oklkko.','okkko..'],{o:'#0e0b14',k:'#3a3248',l:'#6a5e84'});
    [[13,1],[17,2],[19,3],[19,4],[19,5],[19,6]].forEach(([w,q])=>{const x=25-(w+1)/2|0;px(g,x-1,q,w+2,1,'#0e0b14');px(g,x,q,w,1,k);px(g,x+2,q,3,1,l)});[[25,7],[27,8],[27,9],[27,10],[27,11],[27,12],[27,13]].forEach(([w,q])=>{const x=25-(w+1)/2|0;px(g,x-1,q,w+2,1,'#0e0b14');px(g,x,q,w,1,k);px(g,x+2,q,3,1,l)});px(g,14,7,21,1,l);
    px(g,10,14,29,3,'#0e0b14');px(g,11,14,27,2,y);px(g,11,14,27,1,'#ffe39a');rowsAt(g,21,9,['...r...','..rRr..','yyrrryy','.yyyyy.'],{r:'#d8434c',R:'#ffb0a8',y});g.restore()}},
  {n:'벚꽃 머리핀',at:6,cost:12,x:g=>{flower(g,30,12);rowsAt(g,27,18,['.pp.','PpyP','.PP.'],SAK);for(const [x,y] of [[37,21],[35,25]]){px(g,x,y-2,1,2,'#8a5c4c');px(g,x-1,y,3,2,'#f7a8c0');px(g,x,y,1,1,'#fff4f8')}}},
  {n:'벚꽃 머리띠',at:6,cost:17,x:g=>{band(g,'#8a5c4c');for(const [x,y] of [[8,17],[37,17]])petalS(g,x,y);flower(g,10,10);flower(g,30,10);flower(g,20,6);for(const [x,y] of [[17,10],[29,8],[9,20]]){px(g,x,y,3,2,'#6fae72');px(g,x+1,y,1,1,'#b4dc9a')}}},
  {n:'꿀벌 더듬이',at:6,cost:14,x:g=>{band(g,'#2a2430');for(let x=13;x<37;x+=6)px(g,x,Math.round(13+((x-23.5)/13.5)**2*7),3,2,'#f6c445');feeler(g,'#2a2430',[[17,12],[16,7],[13,4]],(g,x,y)=>{disc_(g,x+1,y-1,3,'#7a4c14');disc_(g,x+1,y-1,2,'#f6c445');px(g,x,y-2,1,1,'#fff6c8')})}},
  {n:'없어진 머리띠',at:99,gone:1}, // 사마귀 머리띠를 뺀 자리. 뒤 번호가 밀리지 않게 남겨 둔다
  {n:'벚꽃 화관',at:14,sp:5,x:g=>{for(let x=10;x<39;x++){const y=Math.round(12+((x-24.5)/13.5)**2*7);px(g,x,y,1,3,'#4a7a50');if(x%3===0)px(g,x,y-1,2,2,'#8fbf62')}for(const [x,y] of [[7,14],[13,9],[20,6],[27,9],[33,14]])flower(g,x,y);for(const [x,h] of [[9,5],[39,6]]){px(g,x,23,1,h,'#e6a5b2');px(g,x-1,23+h,3,2,'#f7a8c0')}}},
  {n:'잠수 헬멧',at:20,cost:24,dive:1,x:G_=>{const cv=mkc(50,50),g=cv.getContext('2d'),o='#5a3a18',c='#d9a04a',l='#ffe0a0',d='#a87030';for(let y=2;y<37;y++){const q=(y-20)/18.5,w=Math.round(Math.sqrt(Math.max(0,1-q*q))*19);if(w<2)continue;px(g,24-w,y,w*2+1,1,o);px(g,25-w,y,w*2-1,1,c);px(g,25-w,y,3,1,l);px(g,24+w-4,y,4,1,d)}
    g.clearRect(12,20,25,15);px(g,12,19,25,1,o);px(g,12,35,25,1,o);px(g,11,20,1,15,o);px(g,37,20,1,15,o);g.fillStyle='rgba(150,220,240,.28)';g.fillRect(12,20,25,15);px(g,14,21,5,1,'#ffffff');px(g,13,22,1,4,'#ffffff');px(g,33,31,2,2,'rgba(255,255,255,.7)');
    for(const [x,y] of [[9,18],[38,18],[9,36],[38,36]])px(g,x,y,2,2,l);px(g,21,4,7,3,o);px(g,22,3,5,3,d);px(g,15,37,19,2,o);px(g,16,37,17,1,c);for(const x of [5,42])px(g,x,24,3,6,o),px(g,x+1,25,1,4,l);G_.drawImage(cv,0,0)}});

/* ---------- 옷 ---------- */
OUTFITS.push(
  {n:'사또 관복',top:'#3f62a8',leg:'#2c4680',at:1,cost:33,x:fit(['...bbbbwwwbbbb.....','..Bbbbbbwbbbbbb....','.bBbbybbbbbybbbB...','.bBbyyybbbyyybbBb..','.bBbbybbbbbybbbBb..','.WrrrrrrRrrrrrrrW..','..ByyyyyRyyyyyyB...','..bbbbbbRbbbbbbb...','.bbbBbbbrbbbBbbbb..','.kkkkkkkkkkkkkkkk..'].map(r=>' '+r.slice(0,18)),{b:'#4a72bc',B:'#33548f',w:'#ffffff',W:'#ffffff',y:'#ecc568',r:'#c4323e',R:'#8f1f30',k:'#1c2b54'})},
  {n:'임금님 곤룡포',top:'#c4323e',leg:'#a02634',at:1,cost:45,x:g=>{gown(g,38,[[15,'#c4323e'],[17,'#cc3a44'],[19,'#c4323e'],[19,'#c4323e'],[19,'#c4323e'],[19,'#2a2430'],[19,'#c4323e'],[21,'#cc3a44'],[21,'#c4323e'],[21,'#d9a53c']]);px(g,20,38,9,1,'#d9a53c');px(g,22,38,5,1,'#ffffff');for(const x of [16,33])px(g,x,39,1,5,'#8f1f30');
    // 가슴의 금빛 용, 어깨의 둥근 보, 옥띠
    rowsAt(g,20,39,['..yyyyy..','.yYrYYry.','.yrYryYy.','..yYyyy..'],{y:'#ecb53c',Y:'#ffe9a0',r:'#a8323e'});for(const x of [15,32])rowsAt(g,x,39,['.yy','yYy','.y.'],{y:'#ecb53c',Y:'#ffe9a0'});for(const x of [18,22,27,31])px(g,x,43,2,1,'#8fd8b4');px(g,24,43,2,1,'#ffe9a0');px(g,24,44,1,3,'#8f1f30');for(const x of [17,29])rowsAt(g,x,45,['y.y','.y.'],{y:'#ecb53c'})}},
  {n:'별빛 옷',top:'#3a3448',leg:'#2c2838',at:99,cost:30,lit:1,x:g=>{fit(['..kkkrrrrrrrrrkkk..','.kkkkkrrrrrrrkkkkk.','.kkKkkkkrrrkkkkKkk.','.kkKkkKkkkkkKkkKkk.','.kk.kkkkkkkkkkk.kk.','....yYyyyyyyyYy....','....gyyyyyyyyyg....','....yYyyyyyyyYy....'],{k:'#3a3448',K:'#5c546e',r:'#d8573c',y:'#e6f06a',Y:'#fbffc0',g:'#b4c23e'})(g)},
    rear:(g,w)=>{// 불이 켜진 동그란 꽁무니와 얇은 날개
      for(const [x,y,rx,ry] of [[7,31,7,4],[8,37,5,3]])for(let j=-ry;j<=ry;j++){const k=Math.round(Math.sqrt(1-(j/(ry+.3))**2)*rx);px(g,x-k+(w?1:0),y+j-(w?1:0),k*2+1,1,j===-ry||j===ry?'#8a86a8':'rgba(214,226,250,.85)')}
      behind_(g=>{for(let j=-5;j<=5;j++){const k=Math.round(Math.sqrt(30-j*j));px(g,34-k,42+j,k*2+1,1,'#5a5a20');if(j>-5&&j<5)px(g,35-k,42+j,k*2-1,1,j===-2||j===1?'#c4cc4a':'#eef87a')}disc_(g,35,42,w?3:2,'#ffffd0')})(g)}},
  {n:'마린복',top:'#ffffff',leg:'#ffffff',at:2,cost:24,x:fit(['..wnnnnnsssnnnnnw..','.wwwnNnnnsnnnNnwww.','.wwwwnNnrrrnNnwwww.','.nwwwwnrrrrrnwwwwn.','.NwwwwwrrRrrwwwwwN.','....ywwwrwrwwwy....','....nnnnnynnnnn....','....wwwwwswwwww....','....wwwww.wwwww....','....nnnnn.nnnnn....'],{w:'#ffffff',s:'#fff3eb',n:'#2b4a8c',N:'#a9bde6',r:'#e23f52',R:'#a82438',y:'#ecc568'})},
  {n:'목욕 가운',top:'#fbfbff',leg:'#fbfbff',at:4,cost:12,x:g=>{gown(g,38,[[15,'#fbfbff'],[17,'#ffffff'],[17,'#ffffff'],[17,'#fbfbff'],[17,'#ffffff'],[15,'#8db7dc'],[17,'#ffffff'],[19,'#fbfbff'],[19,'#ffffff'],[19,'#cdd8ea']]);rowsAt(g,19,38,['ddsssssdd.','.ddsssdd..','..ddsdd...','...ddd....','....dd....'],{d:'#c3d3ea',s:'#fff3eb'});px(g,18,43,14,1,'#6f9cc8');rowsAt(g,22,43,['bbb','b.b','b.b'],{b:'#6f9cc8'});px(g,24,46,1,2,'#cdd8ea');for(const x of [15,31])px(g,x,42,3,2,'#e4ecf8');px(g,28,40,3,3,'#e4ecf8');px(g,28,40,3,1,'#8db7dc')}},
  {n:'메이드복',top:'#2b2838',leg:'#2b2838',at:8,cost:33,x:g=>{gown(g,42,[[15,'#2b2838'],[18,'#383448'],[20,'#2b2838'],[22,'#383448'],[24,'#2b2838'],[24,'#ffffff']]);for(let x=14;x<37;x+=3)px(g,x,47,1,1,'#b9c2d8');
    // 앞치마: 주름 단과 허리 리본
    rowsAt(g,18,38,['.wwwwrwwwww..','.wdwwwwwwdw..','..wwwwwwwww..','..wdwwwwwdw..','.ssssssssssss','.wwwwwwwwwww.','wwwdwwwwwdwww','wwwwwwwwwwwww','sdsdsdsdsdsds'],{w:'#ffffff',d:'#d5dcec',s:'#b9c2d8',r:'#d8434c'});px(g,22,38,5,1,'#ffffff');rowsAt(g,22,38,['rr.rr','.rRr.','r...r'],{r:'#d8434c',R:'#ff9aa6'});for(const x of [15,31]){px(g,x,38,3,2,'#ffffff');px(g,x,42,3,1,'#ffffff')}}},
  {n:'바니복',top:'#ffffff',leg:'#262330',at:7,cost:33,flip:1,x:behind_(g=>{fit(['..wwwwwwwwwwwwwww..','.wwkkwwrrrrrwwkkww.','.wwkkkkwrwkkkkkwww.','.wwkkkkkykkkkkkkww.','.cckkkkkkkkkkkkkcc.','....kkkkykkkkkk....','....KkkkkkkkkkK....','....kkkkkkkkkkk....','....kkkkk.kkkkk....','....oooo...oooo....'],{w:'#ffffff',k:'#262330',K:'#4a4560',r:'#d8434c',y:'#ecc568',c:'#b9c2d8',o:'#0f0d16'})(g);px(g,22,39,1,2,'#d8434c');px(g,26,39,1,2,'#d8434c');px(g,24,39,1,1,'#ff9aa6')}),rear:(g,w)=>TAILS.find(q=>q.n==='토끼 꼬리').x(g,w)},
  {n:'없어진 셔츠',top:'#f4f5f9',leg:'#ffffff',at:99,gone:1}, // 긴 셔츠를 뺀 자리
  {n:'개미 옷',top:'#8f4236',leg:'#5a2622',at:3,cost:24,x:fit(['..rrrrrrrrrrrrrrr..','.rrRRrrrrrrrrrdrrr.','.rrRrrrrrrrrrrdrrr.','.rr.krrrrrrrrdk.rr.','.dd..kkkkkkkkk..dd.','....rRRrrrrrrdd....','....rRrrrrrrrrd....','....krrrrrrrrdk....'],{r:'#a34c3c',R:'#d08468',d:'#743028',k:'#4a1c1c'}),
    rear:behind_((g,w)=>{for(let j=-6;j<=6;j++){const k=Math.round(Math.sqrt(40-j*j)*1.05);px(g,35-k,41+j-(w?1:0),k*2+1,1,'#4a1c1c');if(Math.abs(j)<6)px(g,36-k,41+j-(w?1:0),k*2-1,1,j%3===0?'#743028':'#a34c3c')}px(g,32,37-(w?1:0),4,1,'#d08468');px(g,31,38-(w?1:0),2,2,'#d08468')})},
  {n:'벚꽃 드레스',top:'#ffe3ec',leg:'#f7a8c0',at:6,cost:36,x:g=>{gown(g,41,[[13,'#e2607c'],[16,'#f9b9cd'],[19,'#f7a8c0'],[22,'#fbc6d6'],[25,'#f7a8c0'],[27,'#ffe3ec'],[27,'#f28aa8']]);for(let x=12;x<38;x+=3){px(g,x,46,2,1,'#ffffff');px(g,x+1,47,1,1,'#ffd3e0')}rowsAt(g,17,38,['PPpPPPPPPPPpPP.','.PPpPPwwwPPpP..','..ppppppppppp..'],{P:'#ffe3ec',p:'#f7a8c0',w:'#fff4f8'});for(const [x,y] of [[16,43],[23,44],[30,43]])petalS(g,x,y);rowsAt(g,22,40,['rr.rr','.rRr.','rr.rr'],{r:'#e2607c',R:'#ffd3e0'});for(const x of [15,31])px(g,x,40,3,1,'#f28aa8')}},
  {n:'분홍 세라복',top:'#fff8fb',leg:'#f28aa8',at:6,cost:27,x:g=>{const n='#f08aa8',d='#c85a80',l='#ffb4c8',W='#ffffff';for(let y=43;y<48;y++){const k=Math.round((y-43)*1.3),x0=18-k,w=13+k*2;for(let x=0;x<w;x++){const p=Math.floor((x-w/2)/(w/13)+20)%3;px(g,x0+x,y,1,1,y===46?W:p===0?d:p===1?l:n)}}px(g,18,42,13,1,d);for(const x of [15,31]){px(g,x,40,3,2,n);px(g,x,41,3,1,W)}for(let y=38;y<42;y++){const k=y-38;px(g,17+k,y,6-k,1,n);px(g,26,y,6-k,1,n);px(g,18+k,y,1,1,W);px(g,30-k,y,1,1,W)}px(g,23,38,3,1,'#fff3eb');rowsAt(g,20,40,['rr.y.rr','rprrrpr','.rrdrr.','.rd.dr.'],{r:'#d8508a',p:'#ffb4d0',d:'#a02c60',y:'#ffd75e'});petalS(g,28,44)}},
  {n:'꿀벌 옷',top:'#f6c445',leg:'#2a2430',at:6,cost:27,x:fit(['..wwwwwwwwwwwwwww..','.yywwwwwwwwwwwwwyy.','.yyykkkkkkkkkkkyyy.','.yyyyyyyyyyyyyyyyy.','.kk.yYYyyyyyyyo.kk.','....kkkkkkkkkkk....','....yYyyyyyyyyo....','....kkkkkkkkkkk....'],{w:'#fff6dc',y:'#f6c445',Y:'#ffe58a',o:'#d89a2c',k:'#2a2430'}),
    rear:behind_((g,w)=>{const Y=w?-1:0;for(let j=-5;j<=5;j++){const k=Math.round(Math.sqrt(30-j*j)*1.1);px(g,34-k,42+j+Y,k*2+1,1,'#2a2430');if(Math.abs(j)<5)px(g,35-k,42+j+Y,k*2-1,1,((j+9)%4)<2?'#f6c445':'#2a2430')}px(g,40,42+Y,3,1,'#2a2430');px(g,32,38+Y,3,1,'#ffe58a')})},
  {n:'없어진 옷',top:'#8fcc5a',leg:'#5a9440',at:99,gone:1}, // 사마귀 옷을 뺀 자리
  {n:'벚꽃 한복',top:'#fff4f8',leg:'#f28aa8',at:14,sp:9,x:g=>{gown(g,41,[[15,'#f28aa8'],[19,'#f7a8c0'],[21,'#f59ab6'],[23,'#f9b9cd'],[25,'#f7a8c0'],[25,'#ffffff'],[23,'#c85a80']]);for(const x of [18,22,28,32])px(g,x,43,1,3,'#e8809e');px(g,17,38,15,3,'#fff4f8');px(g,17,40,15,1,'#ffd3e0');px(g,22,38,2,3,'#ffffff');px(g,25,38,2,3,'#6fae72');px(g,25,41,1,5,'#6fae72');px(g,27,41,1,4,'#a8d49a');petalS(g,16,44);petalS(g,29,44);petalS(g,18,38);for(const x of [14,32])px(g,x,41,3,1,'#6fae72')}},
  {n:'잠수복',top:'#2f3c58',leg:'#2f3c58',at:20,cost:27,dive:1,x:fit(['..kkkkkkkkkkkkkkk..','.bbkkkkkkykkkkkkbb.','.bbkkkkkkykkkkkkbb.','.bkkkkkkkykkkkkkkb.','.bk.kKKkkkkkkKk.kb.','....ooooOYOoooo....','....kKkkkkkkkKk....','....bbkkkkkkkbb....','....bbkkk.kkkbb....','...ooooo...ooooo...'],{k:'#2f3c58',K:'#4a5c80',b:'#3fa6c8',y:'#ecc568',o:'#e8853c',O:'#a8562a',Y:'#ffe58a'}),
    rear:g=>{px(g,8,30,8,15,'#7a4a18');px(g,9,31,6,13,'#f0a83c');px(g,10,32,1,11,'#ffe0a0');px(g,10,28,4,3,'#4a5c80');px(g,14,29,4,2,'#2a3248')}});

/* ---------- 꼬리와 날개 ---------- */
const puffTail=(c,l,x=33,y=42,r=4)=>behind_((g,w)=>{const Y=y-(w?1:0),o=mix(c,'#1a1020',.6);disc_(g,x,Y,r,o);disc_(g,x,Y,r-1,c);disc_(g,x-1,Y-1,Math.max(1,r-3),l)});
TAILS.push(
  {n:'생쥐 꼬리',at:5,cost:11,x:tail([[28,43],[34,45],[40,44],[43,39],[41,34],[44,30]],{o:'#7a5064',f:q=>q>.8?'#ffd3dc':'#e8a4b4'},catR)},
  {n:'강아지 꼬리',at:0,cost:12,tw:1,x:tail([[29,42],[34,40],[38,36],[38,31],[34,29]],{o:'#5a3420',f:q=>q>.7?'#fff0d8':'#c4864a'},q=>1.4+Math.sin(q*2.6)*1.3,.7)},
  {n:'너구리 꼬리',at:1,cost:15,x:tail([[28,41],[34,42],[39,39],[41,33],[40,26]],{o:'#2a2026',f:q=>q>.86||(q*6|0)%2?'#4a3c40':'#b59a80'},q=>1.6+Math.sin(Math.min(1,q*1.05)*Math.PI*.9+.1)*2.7,.8)},
  {n:'곰돌이 꼬리',at:3,cost:11,tw:1,x:puffTail('#9a6438','#c08a58')},
  {n:'꿀벌 날개',at:6,cost:18,x:(g,w)=>{for(const s of [-1,1])for(const [cx,cy,rx,ry,a] of [[14,31,9,6,-.5],[12,39,6,4,.2]]){const A=a*s+(w?.22*s:0),X=24.5+s*cx,C=Math.cos(A),S=Math.sin(A);for(let y=cy-10;y<=cy+10;y++)for(let x=Math.round(X-11);x<=X+11;x++){const dx=x-X,dy=y-cy,u=(dx*C+dy*S)/rx,v=(-dx*S+dy*C)/ry,d=u*u+v*v;if(d<=1)px(g,x,y,1,1,d>.74?'#6d7f9c':Math.abs(v)<.1||Math.abs(u*.6+v)<.09?'#a9bdd8':v<-.2?'#ffffff':'#dcebfa')}}}},
  {n:'벚꽃잎 날개',at:14,sp:8,x:(g,w)=>{for(const s of [-1,1])for(const [cx,cy,rx,ry,a] of [[13,30,11,7,-.6],[11,41,8,5,.35]]){const A=a*s+(w?.16*s:0),X=24.5+s*cx,C=Math.cos(A),S=Math.sin(A);for(let y=cy-13;y<=cy+13;y++)for(let x=Math.round(X-13);x<=X+13;x++){const dx=x-X,dy=y-cy,u=(dx*C+dy*S)/rx*s,v=(-dx*S+dy*C)/ry,d=u*u+v*v;if(d>1||u>.8&&Math.abs(v)<.16)continue;px(g,x,y,1,1,d>.76?'#c85a80':d>.55?'#ffe3ec':Math.abs(v)<.12?'#f28aa8':u<0?'#f7a8c0':'#ffd3e0')}}}});
SCARVES.push({n:'벚꽃 목걸이',at:14,sp:4,x:g=>{for(const [x,y] of [[17,37],[20,38],[27,38],[30,37]]){px(g,x,y,2,2,'#c85a80');px(g,x,y,2,1,'#ffd3e0')}rowsAt(g,21,38,['.oo.oo.','oPPoPPo','oPpypPo','.oPpPo.','..ooo..'],SAK)}});
/* ---------- 네잎클로버 모음 ---------- 벚꽃 의상실에서 판다 */
const CLV={o:'#2f6a34',g:'#6cbf55',G:'#a4e07e',d:'#4a9a44',w:'#f2ffe0'};
/* 하트 모양 잎 넷이 모인 클로버. 큰 것(11칸)과 작은 것(7칸) */
const clover=(g,x,y,big=1)=>rowsAt(g,x,y,big?['..oo...oo..','.oGGo.oGGo.','oGGggoGGggo','oGgggwggggo','.ogggwgggo.','..oowwwoo..','.oGGgwgggo.','oGGggwggggo','ogggdoggddo','.oddo.oddo.','..oo...oo..']:['.oo.oo.','oGgoGgo','oggwggo','.owwwo.','oGgwggo','oggoddo','.oo.oo.'],CLV);
const cloverS=(g,x,y)=>rowsAt(g,x,y,['G.G','.w.','g.g'],CLV),clFl=(g,x,y)=>rowsAt(g,x,y,['.www.','wwpww','wpwpw','.www.'],{w:'#ffffff',p:'#ffd9e6'});
OUTFITS.push({n:'네잎클로버 옷',top:'#f7fbe8',leg:'#6cbf55',at:6,cost:30,x:g=>{gown(g,41,[[13,'#3f8a3e'],[15,'#7ccb62'],[17,'#6cbf55'],[19,'#6cbf55'],[21,'#6cbf55'],[21,'#f7fbe8'],[19,'#4a9a44']]);for(const x of [19,23,26,30])px(g,x,42,1,4,'#4a9a44');for(const x of [16,31])cloverS(g,x,43);
  px(g,17,38,15,3,'#f7fbe8');px(g,17,38,2,4,'#6cbf55');px(g,30,38,2,4,'#6cbf55');px(g,16,41,17,1,'#2f6a34');clover(g,21,38,0);px(g,14,46,1,1,'#f7fbe8')}});
HATS.push({n:'네잎클로버 머리띠',at:6,cost:18,x:g=>{band(g,'#4a9a44');clover(g,29,3);cloverS(g,26,12);px(g,34,14,1,4,'#4a9a44');px(g,35,17,1,2,'#4a9a44')}},
  {n:'토끼풀 화관',at:6,cost:20,x:g=>{band(g,'#5aa84e');for(const [x,y] of [[8,13],[14,10],[21,8],[28,8],[35,11]])clover(g,x,y,0);for(const [x,y] of [[12,14],[19,12],[26,11],[33,13]])clFl(g,x,y)}},
  {n:'클로버 새싹',at:6,cost:14,x:g=>{for(let i=0;i<8;i++)px(g,24+(i<3?1:0),7+i,2,1,'#4a9a44');px(g,21,13,8,2,'#3f8a3e');clover(g,20,0)}});
SCARVES.push({n:'네잎클로버 목걸이',at:6,cost:12,x:g=>{for(const [x,y] of [[17,37],[19,38],[29,38],[31,37]])px(g,x,y,2,1,'#ecc568');clover(g,21,37,0)}},
  {n:'클로버 목도리',at:6,cost:14,x:g=>{wrap(g,'#7ccb62',{stripe:'#f7fbe8',fringe:'#f7fbe8'});cloverS(g,18,38)}});
TAILS.push({n:'네잎클로버 날개',at:6,cost:21,x:(g,w)=>{for(const s of [-1,1])for(const [cx,cy,r,a] of [[15,41,6,2.05],[17,27,7,1]]){const A=a+(w?.17:0),C=Math.cos(A),S=Math.sin(A),in_=(x,y)=>{const v=(x*S-y*C)/r*1.05+.12,u=(x*C+y*S)/r*1.05,q=u*u+v*v-1;return q*q*q-u*u*v*v*v<=0};
  for(let y=-11;y<=11;y++)for(let x=-11;x<=11;x++){if(!in_(x,y))continue;const v=(x*S-y*C)/r,u=(x*C+y*S)/r,e=!in_(x-1,y)||!in_(x+1,y)||!in_(x,y-1)||!in_(x,y+1);px(g,Math.floor(24.5+s*(cx+x)),cy+y,1,1,e?CLV.o:Math.abs(u)<.1&&v<.6?CLV.w:Math.abs(v-Math.abs(u)*.7+.15)<.1?CLV.d:v>.35?CLV.G:CLV.g)}}}});
/* 옷에 딸린 꽁무니: 꼬리를 따로 달지 않았을 때 옷과 함께 그린다 */
const LITO=OUTFITS.findIndex(o=>o.lit);
/* 마린 캡틴 모자: 하얗게 부푼 윗부분, 파란 닻, 노란 띠와 금단추, 반들반들한 까만 챙 */
HATS.push({n:'마린 캡틴 모자',at:2,cost:18,x:g=>{g.save();g.translate(49,0);g.scale(-1,1);const O='#7f8ea8',W='#ffffff',S='#d3ddec';[7,12,14,15,16,16,16,15,14,13].forEach((w,j)=>{px(g,24-w-1,2+j,w*2+3,1,O);px(g,24-w,2+j,w*2+1,1,W);if(j>1)px(g,24+w-3-(j>6?2:0),2+j,j>6?5:3,1,S)});px(g,17,1,15,1,O);px(g,14,11,21,1,S);
  rowsAt(g,20,2,['...B...','..B.B..','...B...','.BBBBB.','...B...','B..B..B','BB.B.BB','.BBBBB.','...B...'],{B:'#2448c8'});
  px(g,11,12,27,1,'#14161e');px(g,11,13,27,3,'#f2dd5c');px(g,11,13,27,1,'#fff4a6');px(g,11,15,27,1,'#cfae34');px(g,34,13,3,3,'#a8761c');px(g,34,13,2,2,'#ffe9a0');px(g,11,16,27,1,'#14161e');
  [14,15,14,11].forEach((w,j)=>px(g,24-w,17+j,w*2+1,1,'#1c1f2a'));px(g,13,18,9,1,'#6a7288');px(g,15,19,4,1,'#474d60');g.restore()}});
/* 산타 드레스: 흰 털을 두른 빨간 치마, 검은 스타킹, 빨간 구두 */
OUTFITS.push({n:'산타 드레스',top:'#d6323e',leg:'#1c1a22',at:7,cost:36,x:g=>{const R='#d6323e',D='#a01f30',L='#f0606a',W='#ffffff',S='#d5dbe8';
  gown(g,38,[[11,R],[11,'#1c1a22'],[15,R],[17,R]]);px(g,18,40,1,1,L);px(g,17,41,1,1,L);for(const [x,y,h] of [[21,40,2],[28,40,2]])px(g,x,y,1,h,D);px(g,31,41,2,1,D);
  px(g,16,42,19,2,W);for(let x=16;x<34;x+=3)px(g,x+1,43,2,1,S);
  rowsAt(g,19,37,['.wwwwwwwww.','wwswwwwwsww','...wwwww...'],{w:W,s:S});px(g,23,38,3,3,'#f2c84a');px(g,24,39,1,1,'#1c1a22');for(const x of [14,32]){px(g,x,41,3,2,W);px(g,x,42,3,1,S)}
  g.save();g.globalCompositeOperation='source-atop';px(g,19,46,11,4,R);px(g,20,46,2,1,'#ff9a9a');px(g,26,46,2,1,'#ff9a9a');g.restore()}});
HATS.push({n:'산타 모자',at:7,cost:15,x:g=>{g.save();g.translate(0,3);const R='#d6323e',D='#a01f30',L='#f0606a',o='#6d1424';const T=[[27,4],[25,8],[23,11],[21,14],[19,17],[17,20],[16,21],[15,23],[14,24]];T.forEach(([x,w],j)=>{px(g,x-1,3+j,w+2,1,o);px(g,x,3+j,w,1,R);px(g,x+1,3+j,2,1,L);px(g,x+w-3,3+j,3,1,D)});px(g,27,2,5,1,o);
  for(const [x,y,w,h] of [[31,3,6,1],[31,4,7,2],[33,6,6,2],[35,8,4,2]]){px(g,x-1,y,w+2,h,o);px(g,x,y,w,h,R)}disc_(g,37,12,3,'#8a93a8');disc_(g,37,12,2,'#ffffff');
  px(g,10,12,29,5,'#a9b2c6');px(g,9,13,31,3,'#a9b2c6');px(g,10,13,29,3,'#ffffff');px(g,11,12,27,1,'#ffffff');for(let x=11;x<38;x+=4)px(g,x,15,2,1,'#d5dbe8');g.restore()}});
/* 식당칸 웨이터와 같은 옷. 하얀 앞치마는 걸을 때마다 위아래로 팔랑인다 */
OUTFITS.push({n:'웨이터 턱시도',top:'#1f1d27',leg:'#1f1d27',at:8,cost:33,sway:[19,11,47,'#1f1d27'],x:g=>{const W='#ffffff',S='#cfd8e8',K='#0f0d16',L='#3d394c';
  // 셔츠 깃, 조끼 깃, 나비넥타이, 단추
  rowsAt(g,19,38,['.wwwwwwwww.','L.wwwwwww.L','LL.wwwww.LL','.LL.www.LL.'],{w:W,L});rowsAt(g,21,38,['kk...kk','kkkrkkk','kk...kk'],{k:K,r:'#d8434c'});px(g,24,41,1,1,'#ecc568');
  // 앞치마
  px(g,17,42,15,1,S);px(g,19,43,11,5,W);px(g,19,43,11,1,'#e6ebf5');px(g,21,44,1,3,'#dfe5f2');px(g,27,44,1,3,'#dfe5f2');px(g,19,47,11,1,S)}});
/* 기본 그림은 오른쪽을 보고 있다. 앞섶이나 리본이 왼쪽으로 치우쳐 있던 옷과, 끝이 얼굴 앞쪽으로 늘어지던 산타 모자는 좌우로 뒤집어 그린다. turnWas가 1이면 뒤집기 전 모양 */
const TURNED=new Set(['눈토끼 케이프','나비 한복','등불 한복','벚꽃 한복','분홍 세라복','목욕 가운','산타 모자']);let turnWas=0;
for(const o of [...OUTFITS,...HATS])if(TURNED.has(o.n)){const f=o.x;o.x=(g,l)=>{if(turnWas)return f(g,l);g.save();g.translate(49,0);g.scale(-1,1);f(g,l);g.restore()}}
/* 모자는 갓만 빼고 모두 세 칸 내려 씌운다. turnWas가 1이면 내리기 전 자리 */
const HATDY=3;for(const h of HATS)if(h.x&&h.n!=='갓'){const f=h.x;h.x=(g,l)=>{if(turnWas)return f(g,l);g.save();g.translate(0,HATDY);f(g,l);g.restore()}}
