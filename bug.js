/* ===== 곤충: 마을마다 다른 나비와 곤충. 움직임은 열차가 도착한 시각으로 정해져서 모두에게 같은 자리에 보인다 =====
   BUGS의 번호는 가방과 앨범에 저장되므로 뒤에만 더한다 */
const BUGX=[['눈꽃나비','#e8f6ff','#9cc4ee',5],['등불나비','#ffb04a','#c8483c',6],['벚꽃나비','#ffc0d6','#ef7fa6',5],['달빛나비','#bfe6ff','#6f6ad8',12],
  ['개미','#6a4636','#6a4636',2],['무당벌레','#e84a48','#2a2028',4],['풍뎅이','#3fae72','#1f6a4a',6],['사마귀','#86c85a','#4f8f3a',10],['메뚜기','#a4cc52','#6a9434',4],['귀뚜라미','#8a5c3c','#4a2f22',5],['장수풍뎅이','#8a4a2c','#4a2418',16],['사슴벌레','#4a3a4e','#241c2c',16],
  ['잠자리','#e86a4a','#bfe4f4',5],['눈벌레','#ffffff','#a8c4e4',4],['반딧불이','#e6f56a','#3a3040',7],['꿀벌','#ffd24a','#3a2a20',5],['눈톡토기','#a8c8f0','#5f86c0',4]];
BUGS.push(...BUGX);
/* 곤충 그림. 오른쪽을 본다. A와 B는 번갈아 보이는 두 모습의 다리 */
const BGC={k:'#2a2028',w:'#ffffff',h:'#ffffff'},BGS={
  9:{c:{a:'#7a4630',b:'#a86a48',l:'#e0a880'},r:['..............k.k','..............kk.','..aaa......aaa...','.albba.aa.alkba..','.abbbbabbbabkbba.','..abba.aa..abba..'],l:[['....k..k..k......','...k..k....k.....'],['....k..k..k......','....k...k..k.....']]},
  10:{c:{r:'#e84a48',R:'#b02e38',p:'#ff9a90'},r:['..........k.k','....rrkrr..k.','...rprrkrrkk.','..rrkkrkkrkwk','..rrrrrkrrrkk','..Rkkrrkkrkk.','...RRRRRRR...'],l:[['...k..k..k...'],['..k..k..k....']]},
  11:{c:{g:'#3fae72',G:'#25754e',l:'#a6f0b8',y:'#e0f08a'},r:['.............','....ggGgg.k.k','...gllGgggkk.','..ggllGgggGGk','..ggggGgggGwk','..GgggGgggGG.','...GGGGGGGG..'],l:[['..k...k..k...'],['...k..k...k..']]},
  12:{c:{g:'#8ed062',G:'#548f3c',p:'#ffb0a0',l:'#c8f098'},r:['.........k.....k','..........k...k.','..........ggggg.','.........wkgggwk','.........kkgpgkk','...........ggg..','.....l....Gg.gg.','..lllgg..GggGG.g','.ggggggGGgg..Ggg','..GGGGGG........'],l:[['...G..G...G.....','..G...G...G.....'],['...G..G...G.....','...G...G..G.....']]},
  13:{c:{g:'#a8d050',G:'#6a9434',l:'#dcf08a'},r:['............k.k','....G........k.','...GG.....gggk.','..G.G...ggggwk.','.G.lllllgggggg.','G.gggggggggppg.','..GGGGGGGGGG...'],c2:{p:'#ffb0a0'},l:[['.G...G...G.....'],['.G..G....G.....']]},
  14:{c:{n:'#9a6a44',N:'#5e3c28',l:'#c89468',p:'#ffb0a0'},r:['..........k...k','...N.......k.k.','..NN.....nnnk..','.N.N.lllnnnnwk.','N..nnnnnnnnnpn.','N.NNNNNNNNNNN..'],l:[['N...N...N......'],['N..N...N.......']]},
  15:{c:{n:'#8a4a2c',N:'#5a2c1c',l:'#c88058'},r:['..............k.k','...............k.','..............kk.','....nnNnn....k...','...nllNnnnNNkk...','..nnllNnnnNNNk...','..nnnnNnnnNNwkkkk','..NnnnNnnnNNN....','...NNNNNNNNN.....'],l:[['..k...k...k......','.k...k.....k.....'],['...k..k....k.....','..k...k...k......']]},
  16:{c:{n:'#54445c',N:'#30263a',l:'#9a86ac',m:'#8a4a3a'},r:['..............mm.','.............m..m','.............m.m.','....nnNnn...mm...','...nllNnnnNNmm...','..nnllNnnnNNNmm..','..nnnnNnnnNNwm.m.','..NnnnNnnnNNN.mm.','...NNNNNNNNN.....'],l:[['..k...k...k......','.k...k.....k.....'],['...k..k....k.....','..k...k...k......']]},
  17:{fly:1,c:{r:'#e86a4a',R:'#a83c30',b:'rgba(200,236,250,.9)',B:'rgba(130,190,220,.9)'},r:['...............','...............','...............','rRrRrRrrrrrrkkw','.........RRrrkk'],w:[['.....bbb..bbb..','......bbB.bbB..','.......bB.bB...'],['...............','.....BBBB.BBB..','...bbbbb.bbbb..']]},
  18:{fly:1,c:{w:'#ffffff',b:'#cfe2f6',B:'#8fb0d8'},r:['..........','.wwww..k.k','wwwwww..k.','wbwwwwBBBk','bbbwwbBBwk','.bbbb.BBB.'],w:[['....bb....'],['.bb.......']]},
  19:{fly:1,glow:1,c:{y:'#f4ff8a',Y:'#c8e04a',n:'#4a3a48',r:'#e8705a'},r:['..........','.........k','....nnn.k.','.yynnnnrr.','yyyynnnrwk','YyyY.nnnn.'],w:[['...www....'],['..........']]},
  20:{fly:1,c:{y:'#ffd24a',Y:'#e0a030',n:'#3a2a20',b:'rgba(220,244,255,.92)',p:'#ffb0a0'},r:['...........','...........','.......k.k.','..ynyn.yyk.','.nynynyyyy.','nnynynyywk.','.nynynyyyp.','..YnYn.YY..'],w:[['...bb.bb...','..bbb.bbb..','...bb.bb...'],['...........','...........','..bbbbbb...']]},
  21:{c:{b:'#a8c8f0',B:'#6a92cc',l:'#e4f2ff',p:'#ffb0c0'},r:['.........k..k','....bbbb..kk.','..bblllbbbbb.','.bbblbbbbbwk.','Bbbbbbbbbbbp.','BBBBBBBBBBB..'],l:[['..B..B..B....'],['...B..B..B...']]}};
const bgFly=k=>k<9||!!BGS[k]?.fly;
/* 두 모습을 미리 그려 둔 그림. 바깥에 어두운 테두리를 둘러 어느 바닥에서도 잘 보인다 */
const bgC={};
function bugArt(k,f=0){const id=k+'_'+f;if(bgC[id])return bgC[id];const c=mkc(24,20),g=c.getContext('2d');if(!BGS[k]){bugDraw(g,12,10,k,f?180:0);return bgC[id]=c}
  const S=BGS[k],C={...BGC,...S.c,...S.c2},L=[...S.r,...(S.l?S.l[f]:[])],W=L[0].length,x=12-W/2|0,y=(20-L.length)/2|0;rowsAt(g,x,y,L,C);if(S.w)rowsAt(g,x,y,S.w[f],C);
  const o=mkc(24,20),h=o.getContext('2d');for(const [a,b] of [[-1,0],[1,0],[0,-1],[0,1]])h.drawImage(c,a,b);h.globalCompositeOperation='source-in';px(h,0,0,24,20,k===18||k===21?'#6f8fbc':'#2a2028');h.globalCompositeOperation='source-over';h.drawImage(c,0,0);return bgC[id]=o}
function bugSprite(g,x,y,k,t,a,b){if(k===9&&b){g.save();g.globalAlpha=a;for(let i=0;i<4;i++)antS(g,Math.round(x)-b.f*i*8,Math.round(y)+3+(i%2),b.mv?t+i*70:0,b.f);g.restore();return}const S=BGS[k],mv=b?.mv??1,f=S.fly?Math.floor(t/70)%2:mv?Math.floor(t/150)%2:0;g.save();g.globalAlpha=a;if(S.glow)glow(g,x-3,y,20,'#e6f56a',a*(.4+.35*Math.sin(t/380)));g.translate(Math.round(x),Math.round(y));if((b?.f??1)<0)g.scale(-1,1);g.drawImage(bugArt(k,f),-12,-10);
g.restore()}
/* 땅에서는 조그만 개미 네 마리가 줄지어 간다 */
const antS=(g,x,y,t,f)=>{const q=Math.floor(t/130)%2,K='#4a2a1e',C='#8a5038',R=(a,b,w,h,c)=>px(g,f>0?x+a:x-a-w,y+b,w,h,c);R(-3,-2,2,2,K);R(-1,-2,1,1,C);R(0,-3,2,2,K);R(0,-3,1,1,C);R(2,-4,1,1,K);R(q?-3:-2,0,1,1,K);R(q?-1:0,-1,1,q?1:2,K);R(q?1:2,-1,1,1,K)};
/* 마을마다 사는 곤충 [번호, 흔한 정도] */
const BGT=[[[18,30],[21,26],[5,22],[0,16]],[[9,22],[14,22],[6,18],[10,14],[11,12],[12,10]],[[0,20],[1,20],[2,13],[3,9],[4,4],[17,14],[13,10],[9,10]],[[19,18],[12,14],[13,14],[11,13],[8,11],[9,10],[3,8],[15,6],[16,6]],[[20,18],[7,17],[10,16],[17,13],[1,12],[9,12],[11,12]]];
const bugTown=k=>BGT.map((L,i)=>L.some(q=>q[0]===k)?i:-1).filter(i=>i>=0);
const bugKind=(key,v,k)=>{const L=BGT[k],S=L.reduce((s,q)=>s+q[1],0);let q=((key*7919+v*31)%997+997)%997/997*S;for(const [i,w] of L)if((q-=w)<0)return i;return L[0][0]};
/* 땅에 다니는 곤충이 나올 만한 빈 땅 */
const bgSp={};
function bugSpots(k){if(bgSp[k])return bgSp[k];const B=villageObjs(k).filter(o=>!o.wall),L=[],H=vhOf(k);for(let y=168;y<H-22;y+=16)for(let x=44;x<SUBW-44;x+=16){if(B.some(o=>x>o.x-34&&x<o.x+o.w+34&&(o.t==='water'?y>o.y-20&&y<o.y+o.h+18:y>o.y+Math.min(0,o.h-40)&&y<o.y+o.h+12)))continue;L.push([x,y])}return bgSp[k]=L.length?L:[[360,170]]}
const inTown=()=>G.room==='st'&&!line().moving&&!line().sub;
function bugs(){if(!inTown())return[];const {v,k:K}=line(),T=(Date.now()-G.trn.dep)/1000,C=caught(),out=[],H=vhOf(K),S=bugSpots(K);
  for(let i=0;i<9;i++){const u=T/75+i*.37,gen=Math.floor(u),key=i+gen*10;if(C.includes(key))continue;const k=bugKind(key,v,K),a=Math.min(1,(u-gen)*75,(gen+1-u)*75);
    if(bgFly(k)){const cy=H>500?300+(i*2%5)/4*(H-470):332;out.push({key,k,x:360+300*Math.sin(T*.021*(1+i*.17)+i*2.1)+14*Math.sin(T*1.3+i),y:cy+72*Math.sin(T*.033+i*1.7),z:27+9*Math.sin(T*2.1+i)+3*Math.sin(T*9+i),a,f:Math.cos(T*.021*(1+i*.17)+i*2.1)+Math.cos(T*1.3+i)*.9>0?1:-1})}
    else{const [sx,sy]=S[((key*389+v*57)%S.length+S.length)%S.length],w=.5+i%3*.12,ph=T*w+i,hop=k===13||k===21||k===14?Math.max(0,Math.sin(T*2.6+i))**2*(k===21?9:13)*(Math.sin(T*.7+i*2)>0?1:0):0;
      // 가다가 잠깐씩 멈춘다
      const st=Math.sin(ph)+.32*Math.sin(ph*2),d=Math.cos(ph)+.64*Math.cos(ph*2);out.push({key,k,gr:1,x:sx+16*st,y:sy+3*Math.sin(ph*.7),z:4+hop,a,f:d>0?1:-1,mv:Math.abs(d)>.22})}}return out}
/* 땅 위의 곤충은 사람과 물건 사이에 끼워 그린다 */
{const base=waterFloor;waterFloor=function(list,g){base(list,g);if(G.room==='st')for(const b of bugs())if(b.gr)list.push({b:b.y,f:()=>{if(b.k!==9)px(g,b.x-6,b.y,12,2,`rgba(30,24,30,${.2*b.a})`);bugSprite(g,b.x,b.y-b.z,b.k,performance.now()+b.key*70,b.a,b)}})}}
/* 가방에 들어가는 그림 */
const BGI={5:['........','bb....bb','bwb..bwb','bbbkkbbb','.wbkkbw.','.bbkkbb.','.bw..wb.','........'],6:['........','oo....oo','oyo..oyo','oookkooo','.rokkor.','.rrkkrr.','.or..ro.','........'],7:['........','pp....pp','pwp..pwp','pppkkppp','.rpkkpr.','.ppkkpp.','.rp..pr.','........'],8:['........','VV....VV','VbV..VbV','bbVkkVbb','.bVkkVb.','.VVkkVV.','.Vy..yV.','........'],
  9:['........','.....k.k','......k.','nn.nnkk.','nnnnnkwk','.k.kk.k.','k..k..k.','........'],10:['........','..rrkrr.','.rkrkrkk','rrrrkrkw','rkrrkrrk','.rkrkrk.','..k.k.k.','........'],11:['......k.','..GGGGk.','.GlGDGGk','GlGGDGkw','GGGGDGGk','.GGGDGG.','..k.k.k.','........'],12:['.....k.k','.....GGG','.....kGk','.....GG.','.GG.GG.G','GGGGG.GG','.G.G.G..','G..G..G.'],
  13:['........','..G...k.','.GG..kk.','G.G.GGw.','.lGGGGGG','GGGGGGG.','.G.G.G..','........'],14:['........','..n...k.','.nn..kk.','n.n.nnw.','.nnnnnnn','nnnnnnn.','.k.k.k..','........'],15:['......kk','.....k..','.nnnkk..','nOnknnk.','nnnknwkk','nnnknnn.','.k.k.k..','........'],16:['.....k.k','.....k.k','.gggkkk.','gwgkggk.','gggkgwk.','gggkgggk','.k.k.k..','........'],
  17:['...bb.b.','...bbbb.','....bb..','rrrrrrkw','....bbkk','...bbbb.','...bb.b.','........'],18:['........','.www....','wwwww.k.','wbwwwBk.','.bwwBBw.','..bb.BB.','........','........'],19:['........','...ww...','..wwkk.k','yykkkrk.','yyykkrw.','yy.kkk..','........','........'],20:['..bb.b..','..bbbb..','.ykykyk.','kykykyyw','kykykyyy','.ykyk.y.','........','........'],21:['........','.....k.k','..bbb.k.','.bwbbbb.','bbbbbbwk','BBBBBBB.','.B.B.B..','........']};
BUGX.forEach(([n,,,p],i)=>{const k='bug'+(i+5),T=bugTown(i+5).map(q=>VIL[q].n);ITEMS[k]=[n,`${T.join(', ')}에서 잡은 곤충. 가방에서 누르면 놓아준다`];PRICE[k]=p;ICON[k]=BGI[i+5]});
/* 잠자리채 통은 마을마다 낚싯대 거치대 옆에 있다 */
{const base=villageObjs;villageObjs=k=>{const a=base(k);if(k!==2){const [x,y]=NBN[k];a.push({t:'netbin',n:'잠자리채 통',d:'누구나 하나씩 가져가도 되는 잠자리채.',x,y,w:26,h:30,k,act:'netbin'})}return a}}
const NBN={0:[284,350],1:[342,403],3:[426,350],4:[162,700]};
/* 잠자리채 없이 곤충을 누르면 어디서 얻는지 알려 준다 */
function bugClick(x,y){const b=bugs().find(b=>Math.hypot(b.x-x,b.y-b.z-y)<13);if(!b)return false;toast(G.items.net?`${BUGS[b.k][0]}! 가방에서 잠자리채를 꺼내 들어요`:`${BUGS[b.k][0]}! 잠자리채 통에서 잠자리채를 가져와요`);return true}
