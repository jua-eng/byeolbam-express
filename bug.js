/* ===== 곤충: 마을마다 다른 나비와 곤충. 움직임은 열차가 도착한 시각으로 정해져서 모두에게 같은 자리에 보인다 =====
   BUGS의 번호는 가방과 앨범에 저장되므로 뒤에만 더한다 */
const BUGX=[['눈꽃나비','#e8f6ff','#9cc4ee',5],['등불나비','#ffb04a','#c8483c',6],['벚꽃나비','#ffc0d6','#ef7fa6',5],['달빛나비','#bfe6ff','#6f6ad8',12],
  ['개미','#6a4636','#6a4636',2],['무당벌레','#e84a48','#2a2028',4],['풍뎅이','#3fae72','#1f6a4a',6],['사마귀','#86c85a','#4f8f3a',10],['메뚜기','#a4cc52','#6a9434',4],['귀뚜라미','#8a5c3c','#4a2f22',5],['장수풍뎅이','#8a4a2c','#4a2418',16],['사슴벌레','#4a3a4e','#241c2c',16],
  ['잠자리','#e86a4a','#bfe4f4',5],['눈벌레','#ffffff','#a8c4e4',4],['반딧불이','#e6f56a','#3a3040',7],['꿀벌','#ffd24a','#3a2a20',5],['눈톡토기','#a8c8f0','#5f86c0',4]];
BUGS.push(...BUGX);
/* 곤충 그림. 오른쪽을 본다. A와 B는 번갈아 보이는 두 모습의 다리 */
/* 그림은 일부러 아주 단순하게: 다리와 더듬이 없이 동글동글한 몸과 점 하나짜리 눈 */
const BGC={k:'#3a3040',w:'#ffffff'},BGS={
  9:{o:'#5a3828',c:{a:'#a8755a'},r:['.aa.aa..','aaaaaaka','.aa.aaaa']},
  10:{o:'#6a2430',c:{r:'#f0585a',l:'#ff9c94',K:'#4a2a34',d:'#4a3038'},i:['........','..rrr...','.rKrKr..','rrrrrkk.','rKrrKkw.','rrrrrkk.','.d.d.d..','........'],r:['...rrrr...','..rlrKrr..','.rKrrrrrKK','.rrrKrrKKwK','rrKrrrrKKKK','.rrrrrrrKK','..d..d..d.']},
  11:{o:'#1f5038',c:{g:'#4cb880',l:'#a4ecc4',d:'#2c5a44'},i:['........','..GGG...','.GwGGG..','GGGGGkk.','GGGGGkw.','.GGGGkk.','.d.d.d..','........'],r:['...gggg...','..gllggg..','.gllggggdd','.gggggggdwd','ggdddddgddd','.ggggggggd','..d..d..d.']},
  12:{o:'#3a6420',c:{g:'#8fd458',l:'#c4f092',w:'#6cb444',d:'#3f7022',a:'#3f7022',e:'#ffe070'},i:['.....k.k', '.....GGG', '......G.', '.....G.G', '....GG.G', '.GGGG.G.', 'GGGG....', '.G.G.G..'],
    r:['...................','...................','.............eggge.','.............kgggk.','..............ggg..','..............gg...','.............gg....','............gg.....','...........gg......','..lll.....ggg......','wllllllwwggg.......','.wwwwwwwwgg........'],
    q:['............a.....a','.............a...a.','...................','...................','...................','...................','...............ddd.','..............dgggd','.............dggdgd','.............ddd.dg','................dgd','.................d.','..d....d...d.......','..d...d.....d......','.d....d......d.....']},
  13:{o:'#4c7024',c:{g:'#a8d658',l:'#dcf29c',d:'#4f7a26'},i:['......G.', '..G..G..', '.G.GGGG.', '.G.GGkG.', 'GGGGGGG.', 'GGGGGG..', 'G..G.G..', '........'],
    r:['................','................','..........ggg...','.........ggggg..','..llllllggggkg..','.lllllllggggggg.','gggggggggggggg..','..gggggggggg....'],
    q:['....dd.......d.d','...dggd.....d.d.','...dgggd....d...','..d.dgggd.......','..d..dggd.......','.d....dd........','.d..............','.d..............','dd......d...d...','.......d.....d..']},
  14:{o:'#3a2418',c:{g:'#a06c48',l:'#cca27a',d:'#4a2e1e'},i:['....nnn.', '...n..n.', '.n.nnnn.', 'n.nnnkn.', 'nnnnnnn.', 'nnnnnn..', 'n..n.n..', '........'],
    r:['................','................','..........ggg...','........gggggg..','..lllllllgggkg..','.llllllllgggggg.','ggggggggggggggg.','.gggggggggggg...'],
    q:['....dd.......d.d','...dggd.....d.d.','...dgggd....d...','..d.dgggd.......','..d..dggd.......','.d....dd........','.d..............','.d..............','dd......d...d...','.......d.....d..']},
  15:{o:'#42231a',c:{n:'#aa6a40',l:'#e0aa7a',h:'#6e3c26',d:'#42231a'},i:['......n.', '.....nn.', '..nnn.n.', '.nnnnnn.', 'nnnnnkn.', 'nnnnnnn.', '.n.n.n..', '........'],
    r:['...............','...............','....nnnnn......','...nllnnnn.....','..nllnnnnnhh...','..nlnnnnnnhhh..','..nnnnnnnnhkh..','...nnnnnnnhh...'],
    q:['.............d.d','..............d.','..............d.','.............dd.','............dd..','................','................','................','...d...d...d....','..d...d.....d...']},
  16:{o:'#2c2140',c:{n:'#7462a0',l:'#b0a0d4',h:'#4e3f70',d:'#2c2140'},i:['........', '..vvv.vv', '.vvvvv.v', 'vvvvkv..', 'vvvvvv.v', '.vvvv.vv', '.v.v.v..', '........'],
    r:['................','................','....nnnnn.......','...nllnnnn......','..nllnnnnnhh....','..nlnnnnnnhhh...','..nnnnnnnnhkh...','...nnnnnnnhh....'],
    q:['................','................','............ddd.','...............d','..............d.','................','..............d.','...............d','...d...d....ddd.','..d...d...d.....']},
  17:{fly:1,o:'#a85a4a',c:{r:'#f49a80',b:'#d4eefa'},r:['..bb.bb..','..bbbbb..','rrrrrrrrk','....bbb..']},
  18:{fly:1,o:'#8fb0d8',c:{w:'#ffffff',b:'#dceafa'},r:['..www..','.wwwwww','wwwwwkw','.bbwbb.']},
  20:{fly:1,o:'#8a6430',c:{y:'#ffdc70',n:'#8a6440',b:'#e4f4fc'},r:['..bb.b..','..bbbb..','.ynyyyyy','ynynyyky','.ynyyyyy']},
  21:{o:'#6f8fbc',c:{b:'#c4dcf8',l:'#eaf4ff'},r:['..bbbb..','.bllbbbb','bbbbbbkb','.bbbbbb.']}};
/* 마을에서 보이는 작은 모습. 도감과 가방에는 위의 큰 그림을 쓴다. 개미는 antS가 따로 그린다 */
const BGM={10:['.rKr..','rrrrk.','rKrrkw'],11:['.lgg..','gllgd.','ggggdw'],12:['.....gg','.....gk','....g.d','...ggd.','llggg..','.lgg...','.d..d..'],13:['...d...','..dgg..','.lgggk.','gggggg.','d..d.d.'],14:['...d...','..dgg..','.lgggk.','gggggg.','d..d.d.'],15:['......n','.nnn.n.','nlnnhh.','nnnnhk.','.d.d.d.'],16:['......v','.nnn.v.','nlnnhh.','nnnnhk.','.d.d.vv'],
  17:['..bb..','rrrrrk','..bb..'],18:['.ww.','wwwk','.bb.'],20:['..bb.','ynyyk','nyny.'],21:['.bb.','llbk','bbbb']};
const bmC={};function bugMini(k,f){const id=k+'_'+f;if(bmC[id])return bmC[id];const S=BGS[k],L=BGM[k],c=mkc(12,12),g=c.getContext('2d'),x=6-(L[0].length>>1),y=10-L.length+(S.fly&&f?1:0),C={...BGC,...S.c,v:S.c.h||S.c.n};
  rowsAt(g,x,y,!S.fly&&f?L.map((r,i)=>i===L.length-1&&/^[d.v]+$/.test(r)?r.slice(1)+'.':r):L,C);const o=mkc(12,12),h=o.getContext('2d');for(const [a,b] of [[-1,0],[1,0],[0,-1],[0,1]])h.drawImage(c,a,b);h.globalCompositeOperation='source-in';px(h,0,0,12,12,S.o);h.globalCompositeOperation='source-over';h.drawImage(c,0,0);return bmC[id]=o}
/* 마을을 날아다니는 작은 나비 */
const flyS=(g,x,y,k,t,a)=>{const [,c,d]=BUGS[k],w=[3,2,1,2][Math.floor(t/90)%4];x=Math.round(x);y=Math.round(y);g.globalAlpha=a;for(const s of [-1,1]){const X=n=>s>0?x+1:x-n;px(g,X(w),y-2,w,3,d);px(g,X(w),y-2,w,2,c);px(g,X(Math.max(1,w-1)),y+1,Math.max(1,w-1),1,k===4?'#9fe8d0':d)}px(g,x,y-2,1,4,'#3a2a30');g.globalAlpha=1};
const bgFly=k=>k<9||!!BGS[k]?.fly;
/* 두 모습을 미리 그려 둔 그림. 바깥에 어두운 테두리를 둘러 어느 바닥에서도 잘 보인다 */
const bgC={};
function bugArt(k,f=0){const id=k+'_'+f;if(bgC[id])return bgC[id];const c=mkc(24,20),g=c.getContext('2d');if(!BGS[k]){bugDraw(g,12,10,k,f?180:0);return bgC[id]=c}
  const S=BGS[k],L=S.r,W=L[0].length,x=12-(W>>1),y=(20-(S.q||L).length>>1)+(S.fly&&f?1:0);rowsAt(g,x,y,L,{...BGC,...S.c});
  const o=mkc(24,20),h=o.getContext('2d');for(const [a,b] of [[-1,0],[1,0],[0,-1],[0,1]])h.drawImage(c,a,b);h.globalCompositeOperation='source-in';px(h,0,0,24,20,S.o);h.globalCompositeOperation='source-over';h.drawImage(c,0,0);if(S.q)rowsAt(h,x,y,S.q,S.c);return bgC[id]=o}
function bugSprite(g,x,y,k,t,a,b){if(k===9&&b){g.save();g.globalAlpha=a;for(let i=0;i<4;i++)antS(g,Math.round(x)-b.f*i*8,Math.round(y)+3+(i%2),b.mv?t+i*70:0,b.f);g.restore();return}const S=BGS[k],mv=b?.mv??1,f=S.fly?Math.floor(t/70)%2:mv?Math.floor(t/150)%2:0;g.save();g.globalAlpha=a;g.translate(Math.round(x),Math.round(y));if((b?.f??1)<0)g.scale(-1,1);b?g.drawImage(bugMini(k,f),-6,-6):g.drawImage(bugArt(k,f),-12,-10);
g.restore()}
/* 땅에서는 조그만 개미 네 마리가 줄지어 간다 */
const antS=(g,x,y,t,f)=>{const q=Math.floor(t/160)%2,R=(a,b,w,h,c)=>px(g,f>0?x+a:x-a-w,y+b,w,h,c);R(-3,-2+q,2,2,'#8a5c46');R(-1,-2,2,2,'#a8755a');R(1,-3+q,2,2,'#8a5c46')};
/* 마을마다 사는 곤충 [번호, 흔한 정도] */
const BGT=[[[18,30],[21,26],[5,22],[0,16]],[[9,22],[14,22],[6,18],[10,14],[11,12],[12,10]],[[0,20],[1,20],[2,13],[3,9],[4,4],[17,14],[13,10],[9,10]],[[12,14],[13,14],[11,13],[8,11],[9,10],[3,8],[15,6],[16,6]],[[20,18],[7,17],[10,16],[17,13],[1,12],[9,12],[11,12]]];
const bugTown=k=>BGT.map((L,i)=>L.some(q=>q[0]===k)?i:-1).filter(i=>i>=0);
const bugKind=(key,v,k)=>{const L=BGT[k],S=L.reduce((s,q)=>s+q[1],0);let q=((key*7919+v*31)%997+997)%997/997*S;for(const [i,w] of L)if((q-=w)<0)return i;return L[0][0]};
/* 땅에 다니는 곤충이 나올 만한 빈 땅 */
const bgSp={};
function bugSpots(k){if(bgSp[k])return bgSp[k];const B=villageObjs(k).filter(o=>!o.wall),L=[],H=vhOf(k);for(let y=168;y<H-22;y+=16)for(let x=44;x<SUBW-44;x+=16){if(B.some(o=>x>o.x-34&&x<o.x+o.w+34&&(o.t==='water'?y>o.y-20&&y<o.y+o.h+18:y>o.y+Math.min(0,o.h-40)&&y<o.y+o.h+12)))continue;L.push([x,y])}return bgSp[k]=L.length?L:[[360,170]]}
const inTown=()=>G.room==='st'&&!line().moving&&!line().sub;
const BUGMAX=4;
function bugs(){if(!inTown())return[];const {v,k:K}=line(),T=(Date.now()-G.trn.dep)/1000,C=caught(),out=[],H=vhOf(K),S=bugSpots(K);
  // 한 마을에 한꺼번에 나오는 수
  for(let i=0;i<BUGMAX;i++){const u=T/75+i*.37,gen=Math.floor(u),key=i+gen*10;if(C.includes(key))continue;const k=bugKind(key,v,K),a=Math.min(1,(u-gen)*75,(gen+1-u)*75);
    if(bgFly(k)){const cy=H>500?300+(i*2%5)/4*(H-470):332;out.push({key,k,x:360+300*Math.sin(T*.021*(1+i*.17)+i*2.1)+14*Math.sin(T*1.3+i),y:cy+72*Math.sin(T*.033+i*1.7),z:27+9*Math.sin(T*2.1+i)+3*Math.sin(T*9+i),a,f:Math.cos(T*.021*(1+i*.17)+i*2.1)+Math.cos(T*1.3+i)*.9>0?1:-1})}
    else{const [sx,sy]=S[((key*389+v*57)%S.length+S.length)%S.length],w=.5+i%3*.12,ph=T*w+i,hop=k===13||k===21||k===14?Math.max(0,Math.sin(T*2.6+i))**2*(k===21?9:13)*(Math.sin(T*.7+i*2)>0?1:0):0;
      // 가다가 잠깐씩 멈춘다
      const st=Math.sin(ph)+.32*Math.sin(ph*2),d=Math.cos(ph)+.64*Math.cos(ph*2);out.push({key,k,gr:1,x:sx+16*st,y:sy+3*Math.sin(ph*.7),z:4+hop,a,f:d>0?1:-1,mv:Math.abs(d)>.22})}}return out}
/* 땅 위의 곤충은 사람과 물건 사이에 끼워 그린다 */
{const base=waterFloor;waterFloor=function(list,g){base(list,g);if(G.room==='st')for(const b of bugs())if(b.gr)list.push({b:b.y,f:()=>{if(b.k!==9)px(g,b.x-3,b.y,7,1,`rgba(30,24,30,${.2*b.a})`);bugSprite(g,b.x,b.y-b.z,b.k,performance.now()+b.key*70,b.a,b)}})}}
/* 가방에 들어가는 그림 */
const BGI={5:['........','bb....bb','bwb..bwb','bbbkkbbb','.wbkkbw.','.bbkkbb.','.bw..wb.','........'],6:['........','oo....oo','oyo..oyo','oookkooo','.rokkor.','.rrkkrr.','.or..ro.','........'],7:['........','pp....pp','pwp..pwp','pppkkppp','.rpkkpr.','.ppkkpp.','.rp..pr.','........'],8:['........','VV....VV','VbV..VbV','bbVkkVbb','.bVkkVb.','.VVkkVV.','.Vy..yV.','........']};
/* 나머지 곤충은 마을에서 보이는 단순한 그림을 8칸으로 줄여 쓴다. 쓰는 글자만 색표에 맞춘다 */
const BGL={9:{a:'n'},10:{r:'r',K:'k'},11:{g:'G',l:'w'},12:{g:'G',l:'w'},13:{g:'y',l:'w'},14:{g:'n',l:'y'},15:{n:'n',l:'y',h:'w'},16:{n:'v',l:'w',h:'w'},17:{r:'o',b:'b'},18:{w:'w',b:'b'},19:{},20:{y:'y',n:'n',b:'w'},21:{b:'b',l:'w'}};
for(const k in BGL){const S=BGS[k];if(S?.i){BGI[k]=S.i;continue}const L=(S?S.r:['y']).map(r=>[...r.slice(0,8).padEnd(8,'.')].map(q=>q==='.'||q==='k'?q:BGL[k][q]||q).join('')),t=8-L.length>>1;BGI[k]=[...Array(t).fill('........'),...L,...Array(8-L.length-t).fill('........')]}
BUGX.forEach(([n,,,p],i)=>{const k='bug'+(i+5),T=bugTown(i+5).map(q=>VIL[q].n);ITEMS[k]=[n,`${T.join(', ')}에서 잡은 곤충. 가방에서 누르면 놓아준다`];PRICE[k]=p;ICON[k]=BGI[i+5]});
/* 반딧불이는 뺐다. 번호가 밀리지 않게 자리만 남기고, 가방에 있던 것은 값을 돌려준다 */
const BUGL=BUGS.map((_,i)=>i).filter(i=>i!==19);
STEPS.push(()=>{const n=G.items?.bug19;if(!on||!n)return;delete G.items.bug19;G.won+=n*PRICE.bug19;save();renderUI();log(`반딧불이 ${n}마리를 숲으로 돌려보내고 은화 ${n*PRICE.bug19}닢을 받았다.`)});
/* 잠자리채 통은 마을마다 낚싯대 거치대 옆에 있다 */
{const base=villageObjs;villageObjs=k=>{const a=base(k);if(k!==2){const [x,y]=NBN[k];a.push({t:'netbin',n:'잠자리채 통',d:'누구나 하나씩 가져가도 되는 잠자리채.',x,y,w:26,h:30,k,act:'netbin'})}return a}}
const NBN={0:[284,350],1:[342,403],3:[426,350],4:[162,700]};
/* 잠자리채 없이 곤충을 누르면 어디서 얻는지 알려 준다 */
function bugClick(x,y){const b=bugs().find(b=>Math.hypot(b.x-x,b.y-b.z-y)<13);if(!b)return false;toast(G.items.net?`${BUGS[b.k][0]}! 가방에서 잠자리채를 꺼내 들어요`:`${BUGS[b.k][0]}! 잠자리채 통에서 잠자리채를 가져와요`);return true}
