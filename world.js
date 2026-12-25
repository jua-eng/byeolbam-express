/* 마을, 온천, 지역 의상, 낚시와 작물의 그림과 데이터 */
Object.assign(PAL,{B:'#3f6fa8',O:'#e8853c',c:'#cfe6f2',V:'#6a5ac0',D:'#4a7a50',l:'#c8b4ec',S:'#b9c6d6'});

/* ===== 지역 의상: at 0~3 = 역, 4 = 온천칸 ===== */
const robe=(g,c,trim,sash)=>{px(g,17,38,15,10,c);px(g,24,38,1,10,mix(c,'#000000',.3));px(g,22,38,2,3,trim);px(g,25,38,2,3,trim);px(g,17,43,15,2,sash);px(g,17,47,15,1,mix(c,'#000000',.3))};
const skirt=(g,c,hem,from=43)=>{for(let y=from;y<48;y++){const k=y-from;px(g,18-k,y,13+k*2,1,y===47?hem:c)}};
OUTFITS.push(
  {n:'눈꽃 털코트',top:'#7fa6cf',leg:'#4d6b95',at:0,cost:27,x:g=>{skirt(g,'#7fa6cf','#ffffff',44);px(g,20,38,9,2,'#ffffff');px(g,24,40,1,7,'#ffffff');px(g,15,42,3,1,'#ffffff');px(g,31,42,3,1,'#ffffff')}},
  {n:'노르딕 스웨터',top:'#b23c40',leg:'#3b3f5c',at:0,cost:15,x:g=>{for(let x=18;x<31;x+=2)px(g,x,40,1,1,'#ffffff');for(let x=17;x<32;x+=3)px(g,x,42,2,1,'#f3d9b0');px(g,20,38,9,1,'#ffffff')}},
  {n:'등불 한복',top:'#f2b8c4',leg:'#a8323e',at:1,cost:30,x:g=>{skirt(g,'#a8323e','#ecc568',41);px(g,17,38,15,3,'#f2b8c4');px(g,23,38,3,2,'#ffffff');px(g,25,40,2,5,'#e0506a')}},
  {n:'쪽빛 도포',top:'#3c5a94',leg:'#3c5a94',at:1,cost:24,x:g=>{robe(g,'#3c5a94','#ffffff','#d8b25c');px(g,26,45,1,3,'#d8b25c')}},
  {n:'세일러복',top:'#f8fafe',leg:'#24407c',at:2,cost:24,x:G_=>{const cv=mkc(50,50),g=cv.getContext('2d'),n='#2b4a8c',d='#1c3468',l='#4468b4',W='#ffffff',r='#e23f52';
    // 주름치마: 결마다 밝기가 다르고 밑단에 흰 줄
    for(let y=43;y<48;y++){const k=Math.round((y-43)*1.3),x0=18-k,w=13+k*2;for(let x=0;x<w;x++){const p=Math.floor((x-w/2)/(w/13)+20)%3;px(g,x0+x,y,1,1,y===46?W:p===0?d:p===1?l:n)}}px(g,18,42,13,1,d);
    // 소매 끝단
    for(const x of [15,31]){px(g,x,40,3,2,n);px(g,x,41,3,1,W)}
    // 어깨를 덮는 큰 깃과 흰 줄 두 가닥
    for(let y=38;y<42;y++){const k=y-38;px(g,17+k,y,6-k,1,n);px(g,26,y,6-k,1,n);px(g,18+k,y,1,1,W);px(g,30-k,y,1,1,W)}px(g,23,38,3,1,'#fff3eb');px(g,24,39,1,1,'#fff3eb');
    // 빨간 리본
    [[20,40,'rr...rr'],[20,41,'rprrrpr'],[21,42,'rrdrr'],[21,43,'rd.dr'],[21,44,'r...r']].forEach(([x,y,s])=>[...s].forEach((c,i)=>c!=='.'&&px(g,x+i,y,1,1,{r,d:'#a82438',p:'#ff93a0'}[c])));px(g,23,41,1,1,'#ffc2c8');G_.save();G_.translate(49,0);G_.scale(-1,1);G_.drawImage(cv,0,0);G_.restore()}},
  {n:'바닷가 셔츠',top:'#3fa6a0',leg:'#e7d3a6',at:2,cost:18,x:g=>{for(const [x,y] of [[18,39],[21,41],[27,39],[29,42],[19,43]])px(g,x,y,2,1,'#ffe08a');px(g,23,38,3,3,'#fff3eb')}},
  {n:'숲지기 망토',top:'#4a7a50',leg:'#5b4332',at:3,cost:27,x:g=>{for(let y=38;y<47;y++)px(g,16-(y>42),y,5,1,'#4a7a50'),px(g,28+(y>42),y,5,1,'#4a7a50');px(g,15,46,6,1,'#35593b');px(g,29,46,6,1,'#35593b');px(g,23,39,3,2,'#ecc568')}},
  {n:'멜빵바지',top:'#efe3c8',leg:'#8a5c3c',at:3,cost:18,x:g=>{px(g,20,40,9,4,'#8a5c3c');px(g,20,38,2,3,'#8a5c3c');px(g,27,38,2,3,'#8a5c3c');px(g,20,40,1,1,'#ecc568');px(g,28,40,1,1,'#ecc568')}},
  {n:'온천 유카타',top:'#e9eef6',leg:'#e9eef6',at:4,cost:15,x:g=>{robe(g,'#e9eef6','#5b84b8','#2f4f8f');for(const [x,y] of [[18,41],[29,40],[19,46],[28,46]])px(g,x,y,2,1,'#5b84b8')}},
  {n:'수건',top:'#ffffff',leg:'#ffffff',at:9,x:g=>px(g,17,38,15,2,'#fff3eb')});
const TOWEL=OUTFITS.length-1;
/* 방울 털모자: 골이 진 빨간 뜨개 모자. 가운데 눈꽃 무늬 띠, 폭신한 털 단, 복슬복슬한 방울 */
const pomHat=g=>{const O='#6e1626',D='#a92636',R='#cf3a46',L='#ea6468',S='#c3c8de',W='#ffffff',T=[[20,10],[17,16],[15,20],[14,22],[14,22],[13,24],[13,24],[13,24]];
  T.forEach(([x,w],j)=>{const y=8+j;px(g,x-1,y,w+2,1,O);for(let i=0;i<w;i++){const X=x+i,q=(X-13)%3;px(g,X,y,1,1,X<18&&j>1?(q===2?R:L):X>32?(q===2?O:D):q===2?D:q===0&&j<6?L:R)}});px(g,20,7,10,1,O);
  // 눈꽃 무늬 띠
  for(let X=14;X<36;X++){const q=(X-14)%6;if(q===2){px(g,X,11,1,3,W)}if(q===1||q===3)px(g,X,12,1,1,W);if(q===5)px(g,X,12,1,1,'#ffd9a0')}
  // 털 단: 둥근 털뭉치를 이어 붙인다
  px(g,12,16,26,4,S);px(g,11,17,28,2,S);px(g,13,15,24,1,S);px(g,13,16,24,3,W);px(g,12,17,26,1,W);for(let X=13;X<37;X+=4){px(g,X,15,3,1,W);px(g,X+3,16,1,1,'#e3e6f2');px(g,X+1,18,2,1,'#e3e6f2');px(g,X+2,19,2,1,W)}
  // 방울
  for(const [y,x,w] of [[0,22,5],[1,20,9],[2,20,10],[3,19,11],[4,19,11],[5,19,11],[6,20,10],[7,20,9],[8,22,5]])px(g,x,y,w,1,S);for(const [y,x,w] of [[1,22,5],[2,21,7],[3,20,9],[4,20,9],[5,20,8],[6,21,7],[7,22,4]])px(g,x,y,w,1,W);for(const [x,y] of [[26,3],[23,5],[27,5],[25,6],[22,7]])px(g,x,y,1,1,'#dfe2f0');px(g,18,3,1,1,S);px(g,30,2,1,1,S);px(g,30,6,1,1,S)};
HATS.push(
  {n:'방울 털모자',at:0,cost:12,x:g=>pomHat(g)},
  {n:'토끼 귀마개',at:0,cost:9,x:g=>{const o='#8d7f98',s='#d9d3e6',W='#ffffff',p='#f7b6c6',q='#e88aa4';
    // 머리띠: 정수리를 따라 휘고, 아래쪽에 그늘
    for(let x=11;x<38;x++){const y=Math.round(13+((x-24.5)/13.5)**2*7);px(g,x,y-1,1,1,o);px(g,x,y,1,2,W);px(g,x,y+2,1,1,s)}
    // 귀: 왼쪽은 쫑긋, 오른쪽은 끝이 접힌 귀
    const ear=(x,rows)=>rows.forEach((r,j)=>[...r].forEach((c,i)=>{const h={o,w:W,s,p,q}[c];if(h)px(g,x+i,j,1,1,h)}));
    ear(14,['..ooo..','.owwwo.','.owwwso','owwpwso','owppwso','owppwso','owppwso','owpqwso','owpqwso','owpqwso','.owqwso','.owqwso','.owwwso','.owwwso']);
    ear(28,['........','..oooo..','.owwwwoo','.owwwwso','owwppsoo','owppwwso','owppwoso','owppwooo','owpqwso.','owpqwso.','owqwwso.','owqwso..','owwwso..','owwwso..']);
    // 귀 아랫부분을 머리띠까지 이어 붙인다: 왼쪽 귀는 14~20칸, 오른쪽 귀는 28~33칸
    for(const [a,b] of [[14,20],[28,33]])for(let x=a;x<=b;x++){const y1=Math.round(13+((x-24.5)/13.5)**2*7);for(let y=14;y<y1;y++)px(g,x,y,1,1,x===a||x===b?o:x===b-1?s:W)}
    // 털방울: 가장자리가 보송보송하고 가운데에 분홍 발바닥
    for(const f of [0,1])['...o.oo...','..owwwwo..','.owwwwwwo.','owwpwwpwwo','owwwwwwwso','owwppppwso','owppqqppso','owwppppsso','.owwwwsso.','..osssso..','...oo.o...'].forEach((r,j)=>[...r].forEach((c,i)=>{const h={o,w:W,s,p,q}[c];if(h)px(g,f?35+i:5+i,19+j,1,1,h)}))}},
  {n:'갓',at:1,cost:15,x:g=>{px(g,18,5,13,10,'#1c1b26');px(g,18,5,13,1,'#4a4858');px(g,18,13,13,1,'#a8323e');px(g,6,15,37,2,'#1c1b26');px(g,10,17,1,14,'#ecc568');px(g,38,17,1,14,'#ecc568')}},
  {n:'등꽃 머리꽂이',at:1,cost:12,x:g=>{for(let i=0;i<5;i++)px(g,34+(i%2),16+i*3,3,2,['#9a7cc4','#c8b4ec'][i%2]);px(g,32,14,6,2,'#d8b25c')}},
  {n:'밀짚모자',at:2,cost:12,x:g=>{px(g,15,9,19,8,'#e3c277');px(g,16,8,17,1,'#f0d89a');px(g,15,14,19,2,'#d8434c');px(g,7,17,35,2,'#e3c277');px(g,7,19,35,1,'#b9934c')}},
  {n:'조개 머리핀',at:2,cost:9,x:g=>{px(g,31,16,7,5,'#f2b8c4');px(g,32,15,5,1,'#ffffff');for(let x=32;x<38;x+=2)px(g,x,16,1,5,'#ffffff')}},
  {n:'버섯 모자',at:3,cost:15,x:g=>{px(g,14,8,21,3,'#c94b45');px(g,10,11,29,5,'#c94b45');px(g,8,16,33,3,'#c94b45');px(g,10,19,29,1,'#f4ead2');for(const [x,y] of [[13,13],[21,9],[27,13],[35,14],[18,15]])px(g,x,y,3,3,'#ffffff')}},
  {n:'사슴뿔',at:3,cost:15,x:g=>{for(const [s,x] of [[1,33],[-1,15]]){px(g,x,6,2,11,'#8a5c3c');px(g,x+(s>0?2:-3),9,3,2,'#8a5c3c');px(g,x+(s>0?4:-4),5,2,5,'#8a5c3c');px(g,x+(s>0?-3:2),11,3,2,'#a6764f')}}},
  {n:'머리 수건',at:4,cost:5,x:g=>{px(g,15,13,19,4,'#ffffff');px(g,17,11,15,2,'#ffffff');px(g,15,16,19,1,'#cfd8e8');px(g,16,14,17,1,'#8db7dc')}});
const TOWELHAT=HATS.length-1;
/* 목도리: 옷 위, 턱 아래에 두르고 한쪽 끝을 늘어뜨린다 */
const wrap=(g,c,o={})=>{const d=mix(c,'#000000',.28),l=mix(c,'#ffffff',.25),k=mix(c,'#000000',.55);px(g,16,37,17,1,k);px(g,15,38,19,3,c);px(g,16,41,17,1,d);px(g,16,38,17,1,l);px(g,14,39,1,2,k);px(g,34,39,1,2,k);px(g,17,42,8,1,k);
  px(g,26,40,6,8,k);px(g,27,40,4,7,c);px(g,30,41,1,6,d);px(g,26,39,6,3,c);px(g,26,41,6,1,d);
  if(o.stripe)for(const y of [43,45])px(g,27,y,4,1,o.stripe);if(o.stripe)for(const x of [18,22,32])px(g,x,38,1,3,o.stripe);
  if(o.check)for(let y=38;y<47;y++)for(let x=16;x<33;x++)if((y<41||x>26&&x<31)&&(x%4===0||y%3===0))px(g,x,y,1,1,x%4===0&&y%3===0?mix(o.check,'#ffffff',.4):o.check);
  if(o.dots)for(const [x,y] of [[18,39],[21,40],[24,39],[28,43],[29,45],[32,39]])px(g,x,y,1,1,o.dots);
  if(o.fringe!==0)for(const x of [27,29])px(g,x,47,1,2,o.fringe||l);
  if(o.pom){px(g,25,46,7,4,'#8d7f98');px(g,26,45,5,5,'#ffffff');px(g,29,48,2,1,'#d9d3e6');px(g,27,46,1,1,'#f7b6c6')}};
SCARVES.push(
  {n:'빨간 털목도리',at:0,cost:11,x:g=>wrap(g,'#c93f48',{stripe:'#ffffff'})},
  {n:'토끼 방울 목도리',at:0,cost:14,x:g=>{wrap(g,'#f4eef8',{dots:'#f7b6c6',pom:1,fringe:0})}},
  {n:'체크 목도리',at:0,cost:12,x:g=>wrap(g,'#b98a5c',{check:'#6d3b34'})},
  {n:'금실 비단 목도리',at:1,cost:14,x:g=>wrap(g,'#7a3f86',{stripe:'#ecc568',fringe:'#ecc568'})},
  {n:'물방울 스카프',at:2,cost:11,x:g=>wrap(g,'#4f9fc8',{dots:'#ffffff',fringe:0})},
  {n:'이끼빛 목도리',at:3,cost:12,x:g=>wrap(g,'#5f8a52',{dots:'#f6dd92',fringe:'#c8dca0'})});

/* ===== 아이콘 ===== */
const seedI=c=>['..nnnn..','...nn...','..wwww..','.wwwwww.',`.w${c.repeat(4)}w.`,`.w${c.repeat(4)}w.`,'.wwwwww.','........'];
const fishI=(a,b)=>['........','...XX..X','..XXXXXX','.XkXXXXX','.XXYYXXX','..YYYY.X','...YY...','........'].map(r=>r.replace(/X/g,a).replace(/Y/g,b));
Object.assign(ICON,{seed_carrot:seedI('O'),seed_cabbage:seedI('G'),seed_pumpkin:seedI('o'),seed_melon:seedI('r'),seed_corn:seedI('y'),seed_blue:seedI('V'),seed_lav:seedI('l'),
  carrot:['....G.G.','.....GG.','....OOG.','...OOOO.','..OoOO..','.OOOo...','.OoO....','OO......'],
  cabbage:['..GGGG..','.GwGGwG.','GGwccwGG','GwccccwG','GwccccwG','GGwccwGG','.GGwwGG.','...ww...'],
  pumpkin:['...D....','...DD...','.oOooOo.','oOooOooO','oOooOooO','oOooOooO','oOooOooO','.oOooOo.'],
  melon:['........','G......G','GrrrrrrG','GrkrrkrG','.GrrkrG.','.GrrrrG.','..GrrG..','...GG...'],
  corn:['...yy...','..ywyy..','..yyyw..','..wyyy..','.GyywyG.','.GGyyGG.','..GGGG..','...GG...'],
  blue:['....G...','..GG....','.VV..VV.','VVwVVVVw','VVVVVVVV','.VVwVVV.','..VVVV..','...VV...'],
  lav:['...l....','..lVl...','..VlV.l.','..lVl.V.','...D..l.','.D.D.D..','..DDD...','...D....'],
  smelt:fishI('c','w'),trout:fishI('p','w'),carp:fishI('n','y'),goldfish:fishI('O','o'),mackerel:fishI('B','S'),octopus:['..rrrr..','.rrrrrr.','.rkrrkr.','.rrrrrr.','..rrrr..','.r.rr.r.','r.r..r.r','r......r'],ayu:fishI('D','y'),starfish:fishI('V','y'),
  boot:['..nnn...','..nnn...','..nkn...','..nnn...','..nnnnn.','..nnnnnn','..kkkkkk','........'],
  cocoa:['..w..w..','...w..w.','........','.wwwww..','.nnnnnww','.wwwww.w','.wwwwww.','..www...'],bung:['........','...nn..n','..nyyynn','.nknyynn','.nyynyyn','..nyynnn','...nn..n','........'],
  lemon:['....r...','...r....','.cccccc.','.cyyyyc.','.cywyyc.','.cyyyyc.','..cyyc..','..cccc..'],skewer:['......rr','.....rwr','....nrr.','...rr...','..rwr...','..rr....','.n......','n.......'],
  milk:['..rrrr..','...ww...','..wyyw..','.wyyyyw.','.wyyyyw.','.wyyyyw.','.wyyyyw.','.wwwwww.'],cake:['...r....','..www...','.wwwwww.','wppppppw','wyyyyyyw','wppppppw','wyyyyyyw','........'],
  snowball:['........','..wwww..','.wwwwww.','wwwwwwwc','wwwwwwwc','wwwwwwcc','.wwwccc.','..cccc..']});

/* ===== 온천칸 ===== */
CARS.onsen={n:'온천칸',no:'No 1000',w:560,win:[[60,20,176,60],[304,20,176,60]],wall:'#8a6242',wall2:'#6b4a33',floor:'#6f7683',ceil:'#ead9bb',cur:'',carpet:''};
CARS.dining.w=640;
CARS.casino={n:'도박차',no:'No 777',w:600,win:[[36,30,62,46],[524,30,46,46]],wall:'#4a2450',wall2:'#321838',floor:'#3a2a4a',ceil:'#e8d2b0',cur:'#a8324a',carpet:'#7a1f3c'};
DRAW.bath=(g,o,t)=>{const w=o.w,h=o.h;for(let x=0;x<w;x+=14){px(g,x,0,13,9,['#8c93a1','#7d8493','#9aa1ae'][x/14%3]);px(g,x,h-13,13,13,['#7d8493','#949baa','#868d9c'][x/14%3]);px(g,x,h-13,13,2,'#b3bac6')}
  for(let y=6;y<h-10;y+=10){px(g,0,y,10,9,'#868d9c');px(g,w-10,y,10,9,'#868d9c')}
  px(g,9,8,w-18,h-21,'#74bfb8');px(g,9,8,w-18,4,'#4f9691');px(g,9,12,w-18,2,'#62aba5');for(let i=0;i<22;i++){const x=12+(i*47+Math.sin(t/900+i)*8)%(w-44),y=18+i*13%(h-38);px(g,x,y,8+i%5*3,1,i%3?'#a2dbd2':'#e8faf4')}
  px(g,20,2,10,6,'#c69a63');px(g,20,2,10,1,'#e3bd86')};
/* 물줄기: 뒤로 지나가는 사람을 가리도록 탕과 따로, 앞에 그린다 */
const bathSpout=(g,o,t,H=27)=>{const x=o.x+o.w-36,y=o.y;px(g,x,y-15,20,18,'#5b3a26');px(g,x+1,y-14,18,15,'#8a5c3c');px(g,x+1,y-14,18,2,'#b98457');for(const k of [5,11])px(g,x+1+k,y-12,1,13,'#6b4630');px(g,x+4,y-9,12,6,'#3a2a20');
  for(let i=0;i<10;i++)px(g,x+5+i,y-7,1,H+6,['#8fd3da','#bdeaee','#e6fafa','#bdeaee','#a9e0e4'][(i+(t/90|0))%5]);for(let i=0;i<6;i++){const q=(t/420+i/6)%1;px(g,x+5+i*37%9,y-7+q*(H+3),1,4,'#ffffff')}
  for(let i=0;i<7;i++){const q=(t/520+i/7)%1,k=i%2?1:-1;px(g,x+10+k*(2+q*11),y+H-2-Math.sin(q*Math.PI)*6,2,2,q<.6?'#ffffff':'#cdeff0')}const w=Math.sin(t/200)*2;px(g,x+1-w,y+H-2,18+w*2,2,'#f2fffb');if(H>26)px(g,x-3-w,y+28,26+w*2,1,'#c6efe8')};
DRAW.basket=(g,o)=>{px(g,0,0,44,34,'#7a5136');px(g,2,2,40,14,'#5b3a26');px(g,2,18,40,14,'#5b3a26');for(const [x,y,c] of [[4,5,'#e9eef6'],[17,5,'#8db7dc'],[30,5,'#f2b8c4'],[4,21,'#ffffff'],[17,21,'#e9eef6']]){px(g,x,y+4,10,7,'#c69a63');px(g,x+1,y+1,8,4,c)}};
DRAW.fridge=(g,o)=>{px(g,0,0,30,48,'#d9e2ec');px(g,0,0,30,3,'#ffffff');px(g,3,6,24,30,'#7fb7cf');for(let y=8;y<34;y+=10)for(let x=5;x<26;x+=6){px(g,x,y,4,7,'#f6dd92');px(g,x,y,4,2,'#d8434c')}px(g,3,39,24,5,'#b7c3d0');px(g,25,18,2,8,'#9aa3bd')};
DRAW.bucket=(g)=>{px(g,0,6,18,12,'#c69a63');px(g,0,6,18,2,'#e3bd86');px(g,0,12,18,1,'#8a5c3c');px(g,22,10,14,4,'#b58258');px(g,23,14,3,5,'#8a5c3c');px(g,32,14,3,5,'#8a5c3c')};
DRAW.depart=(g,o,t)=>{const on=o.ready?.();px(g,0,0,16,22,'#4a3226');px(g,1,1,14,20,GOLD);px(g,2,2,12,18,'#17224a');const b=on&&Math.floor(t/500)%2;px(g,4,5,8,8,'#6d2129');px(g,5,5,6,6,on?(b?'#ff8a7a':'#e0505a'):'#7a5a60');px(g,5,5,3,2,on?'#ffd0c0':'#a08a90');px(g,4,15,8,1,GOLDL);px(g,5,17,6,1,GOLDL)};
DRAW.books=g=>{px(g,2,12,22,6,'#8b3a45');px(g,0,7,24,5,'#3f6f8c');px(g,3,2,20,5,'#5f8f63');px(g,3,3,20,1,'#f3ecdc');px(g,2,14,20,1,'#f3ecdc')};
DRAW.cushion=(g,o)=>{const w=o.w;px(g,1,0,w-2,28,'#7a5434');px(g,0,1,w,26,'#7a5434');px(g,1,1,w-2,25,'#c99a63');px(g,1,1,w-2,1,'#e6c08c');px(g,3,3,w-6,21,'#b3834f');px(g,4,4,w-8,19,'#d4a870');for(let x=1;x<w-1;x+=4)px(g,x,27,2,2,'#e6c08c');
  for(const [x,a,b,c] of [[w*.27-14,'#6b2833','#9c4552','#c87683'],[w*.73-14,'#2c4f68','#4a7f9e','#82b2cc']]){const X=Math.round(x);px(g,X+1,7,26,14,a);px(g,X,8,28,12,a);px(g,X+2,8,24,10,b);px(g,X+1,9,26,8,b);px(g,X+3,8,22,1,c);px(g,X+13,12,2,2,c);px(g,X+11,13,1,1,a);px(g,X+16,13,1,1,a);px(g,X,7,2,2,GOLDL);px(g,X+26,7,2,2,GOLDL);px(g,X,19,2,2,GOLDL);px(g,X+26,19,2,2,GOLDL)}};
DRAW.toytrain=(g,o,t)=>{px(g,0,14,60,14,'#7a5136');px(g,2,12,56,10,'#5f8f63');px(g,4,13,52,1,'#d9e2ec');px(g,4,20,52,1,'#d9e2ec');const x=6+(Math.sin(t/1600)+1)*18|0;px(g,x,14,8,5,'#17224a');px(g,x+9,14,8,5,'#17224a');px(g,x+1,15,5,2,'#ffdf9b');px(g,x+10,15,5,2,'#ffdf9b')};
DRAW.easel=(g,o)=>{px(g,4,0,2,40,'#8a5c3c');px(g,22,0,2,40,'#8a5c3c');px(g,0,4,28,20,'#fffaf0');px(g,2,6,24,9,'#e7a884');px(g,2,15,24,7,'#7a5a8c');px(g,16,9,4,4,'#ffe3a3');px(g,0,25,28,3,'#7a5136')};
DRAW.cart=(g)=>{px(g,0,8,40,4,'#f3ecdc');px(g,0,8,40,1,'#ffffff');px(g,2,12,2,20,GOLD);px(g,36,12,2,20,GOLD);px(g,0,24,40,3,'#c9b38a');px(g,1,31,5,5,'#2b3047');px(g,34,31,5,5,'#2b3047');for(const [x,c] of [[4,'#f2b8c4'],[16,'#f6dd92'],[28,'#8a5c3c']]){px(g,x,2,9,6,c);px(g,x,1,9,2,'#ffffff');px(g,x+4,-1,2,2,'#d8434c')}};
DRAW.hive=(g,o,t)=>{px(g,2,4,24,24,'#e3b04f');for(let y=8;y<28;y+=6)px(g,1,y,26,2,'#b9803a');px(g,10,18,8,5,'#3a2316');px(g,4,28,3,6,'#7a5136');px(g,21,28,3,6,'#7a5136');for(let i=0;i<3;i++)px(g,13+Math.sin(t/400+i*2)*16,6+Math.cos(t/500+i*3)*10,2,1,'#2a2020')};
DRAW.swing=(g,o,t)=>{px(g,0,0,3,44,'#7a5136');px(g,o.w-3,0,3,44,'#7a5136');px(g,0,0,o.w,4,'#8a5c3c');const s=Math.sin(t/900)*1.5;px(g,8+s,4,1,26,'#d9cfb8');px(g,o.w-9+s,4,1,26,'#d9cfb8');px(g,5+s,30,o.w-10,4,'#b58258');for(let i=0;i<7;i++)px(g,4+i*8,i%2?2:4,4,3,'#6fae72')};
DRAW.newsstand=(g)=>{px(g,0,0,52,8,'#3f6b58');px(g,0,8,52,2,'#2c4c3f');px(g,2,10,48,36,'#54341f');for(let y=13;y<40;y+=9)for(let x=5;x<46;x+=11){px(g,x,y,9,7,'#f4ead2');px(g,x+1,y+1,7,1,'#6f6480');px(g,x+1,y+3,5,1,'#a39ab0')}};

/* ===== 마을 ===== */
const TLX=722,H2X=516; // 의상실과 모퉁이 집 자리
const VW=960,VH=480,vhOf=k=>[720,VH,640,700,780][k]; // 눈꽃마을은 이글루와 썰매장이, 바다마을은 다리가, 별숲마을과 벚꽃마을은 놀이기구 공원이 있어서 아래로 더 길다
const VIL=[
  {n:'눈꽃마을',g:['#e6ebf5','#d5dcec','#c2ccdf'],path:'#b9a88f',water:[75,388,210,66],w:['#a9cfe4','#cfe6f2','#7fb0cc'],roof:'#8a4a44',wall:'#8a6242',shop:['눈꽃 씨앗 가게','#b23c40'],tailor:'눈꽃 의상실',fishAt:[[130,366],[205,366]],fish:['smelt','trout'],seeds:['carrot','cabbage'],snack:'cocoa'},
  {n:'등불마을',g:['#5b4d6b','#51445f','#443852'],path:'#8a7488',water:[0,440,960,40],w:['#24396b','#4a6aa8','#182a54'],roof:'#4a3a5a',wall:'#a88a72',shop:['등불 씨앗 가게','#c8763a'],tailor:'등불 의상실',fishAt:[[226,420],[470,420]],fish:['carp','goldfish'],seeds:['pumpkin','tomato'],snack:'bung'},
  {n:'바다마을',g:['#ead0a0','#dfc290','#ceae7c'],path:'#c49a72',water:[0,425,960,215],w:['#4f8fb8','#9fd0dc','#37709c'],roof:'#3f7fa0',wall:'#f1e6cf',shop:['바다 씨앗 가게','#3f7fa0'],tailor:'바다 의상실',fishAt:[[60,403],[470,403]],fish:['mackerel','octopus','crab'],seeds:['melon','corn','straw'],snack:'lemon'},
  {n:'별숲마을',g:['#4f7058','#46654f','#3a5644'],path:'#7f6d58',water:[600,388,216,64],w:['#2f6a7a','#6fb0b4','#1f4d5c'],roof:'#a8453f',wall:'#d9c8a4',shop:['별숲 씨앗 가게','#5a7a3c'],tailor:'별숲 의상실',fishAt:[[648,366],[733,366]],fish:['ayu','starfish'],seeds:['blue','lav'],snack:'skewer'},
  {n:'벚꽃마을',g:['#a8cb90','#9bbf84','#86ab72'],path:'#d3b79c',water:[0,736,960,44],w:['#8cc6dc','#dff4f8','#6aa2bc'],roof:'#c4688a',wall:'#f4e8de',shop:['벚꽃 씨앗 가게','#e58aa6'],tailor:'벚꽃 의상실',fishAt:[[84,716],[596,716]],fish:['petalf','koi'],seeds:['cherry','mugw'],snack:'hwajeon'}];
const vC={};
/* 마을 길: 승강장에서 큰길까지, 큰길, 가게와 집 문 앞, 물가까지 */
const roads=k=>[[340,204,40,136],[30,306,900,32],...(k===0||k===3?[]:[[340,336,40,VIL[k].water[1]-336-(k===2?0:8)]]),...(k===0?[[300,336,26,366],[60,684,860,20],[106,652,24,34]]:k===4?[[24,536,912,22],[24,690,912,22]]:k===3?[[340,336,28,350],[24,676,912,20],[OBX+51,634,22,44]]:[]),...[[106,292],[246,294],[H2X+28,294],[TLX+31,296]].map(([x,y])=>[x,y,22,16]),...(k===0||k===3?VIL[k].fishAt.map(([x])=>[x+2,336,24,30]):[])];
function villageBg(k){
  if(vC[k])return vC[k];const V=VIL[k],c=mkc(VW,vhOf(k)),g=c.getContext('2d'),r=rng(k*91+3),[a,b,d]=V.g;
  px(g,0,200,VW,vhOf(k)-200,a);for(let i=0;i<(k===4?2400:k===3||k===0?1750:1200);i++)px(g,r()*VW,202+r()*(k===4?530:vhOf(k)===VH||k===2?276:k?496:512),2+r()*(k===0?12:5),1,r()<.6?b:d);
  // 승강장 계단
  px(g,0,196,VW,3,mix(d,'#000000',.15));px(g,0,199,VW,5,mix(a,'#ffffff',.25));px(g,0,204,VW,2,mix(d,'#000000',.2));
  // 길은 테두리를 모두 먼저 칠하고 속을 나중에 칠해서 갈림길이 끊기지 않는다. [x, y, 폭, 높이]
  const R_=roads(k);for(const [x,y,w,h] of R_){px(g,x-2,y,w+4,h,d);px(g,x,y-2,w,h+4,d)}for(const [x,y,w,h] of R_){px(g,x,y,w,h,V.path);px(g,x,y,w,1,mix(V.path,'#ffffff',.14))}
  for(const [x,y,w,h] of R_){px(g,x+1,y,w-2,2,V.path);for(let i=0;i<w*h/90;i++)px(g,x+2+r()*(w-12),y+2+r()*Math.max(1,h-6),4+r()*5,2,mix(V.path,r()<.5?'#ffffff':'#000000',.12))}
  if(k===3)for(let i=0;i<630;i++){const x=r()*VW,y=206+r()*488;px(g,x,y,1,3,'#7da37e');px(g,x+2,y+1,1,2,'#93b98d');if(i%7===0)px(g,x,y-1,2,2,['#f2b8c4','#f6dd92','#ffffff'][i%3])}
  if(k===2)for(let i=0;i<46;i++)px(g,r()*VW,346+r()*74,3,2,['#fff3e2','#f2b8c4','#c49a72'][i%3]);
  if(k===4)for(let i=0;i<1400;i++){const x=r()*VW,y=206+r()*524;if(i%3){px(g,x,y,2+(i%2),1,i%5?'#ffc2d4':'#fff0f5')}else{px(g,x,y,1,3,'#7ea268');px(g,x+2,y+1,1,2,'#c4e0a6')}}
  const [x,y,w,h]=V.water;
  if(k===0||k===3){for(let j=-3;j<h+4;j++){const q=Math.sqrt(Math.max(0,1-((j-h/2)/(h/2+4))**2))*(w/2+4);px(g,x+w/2-q,y+j,q*2,1,k?'#8c8f86':'#ffffff')}for(let j=0;j<h;j++){const q=Math.sqrt(Math.max(0,1-((j-h/2)/(h/2))**2))*w/2;px(g,x+w/2-q,y+j,q*2,1,j<4?V.w[2]:V.w[0])}if(k===0){px(g,x+30,y+16,50,1,'#e9f5fb');px(g,x+76,y+16,1,14,'#e9f5fb');px(g,x+120,y+40,44,1,'#e9f5fb')}}
  else{px(g,x,y,w,h,V.w[0]);px(g,x,y,w,4,k===1?'#8c7f96':k===4?'#7a9c64':'#f6ead0');px(g,x,y+4,w,2,V.w[2]);if(k===1)for(let i=0;i<w;i+=18)px(g,i,y,17,3,'#a596ad')}
  if(k===2)pierBg(g);
  return vC[k]=c;
}
function villageWater(g,k,t){const V=VIL[k],[x,y,w,h]=V.water;if(k===2){const s=Math.sin(t/900)*3;for(let i=0;i<w;i+=8)if(!overPier(i,y,8))px(g,i,y+3+s+Math.sin(i/30)*2,8,2,'#ffffff')}
  for(let i=0;i<(k===0?4:k===2?76:24);i++){const q=k===0||k===3,X=x+(q?40:4)+(i*61+Math.sin(t/800+i)*8)%(w-(q?100:20)),Y=y+10+i*(k===2?37:11)%(h-18);if(k!==2||!overPier(X,Y,16))px(g,X,Y,6+i%4*3,1,V.w[1])}
  if(k===2)pierFoam(g,t);
  if(k===1)for(let i=0;i<6;i++)px(g,(i*120+t/80)%w,y+16+i%3*6,5,3,'#ffcf87');if(k===4)for(let i=0;i<26;i++)px(g,(i*61+t/70+Math.sin(t/900+i)*4)%w,y+9+i*13%30,3,2,i%4?'#ffc2d4':'#fff0f5')}
DRAW.house=(g,o,t)=>{const V=VIL[o.k],w=o.w,h=o.h,R=V.roof,sn=o.k===0;px(g,5,26,w-10,h-26,V.wall);for(let y=30;y<h;y+=6)px(g,5,y,w-10,1,mix(V.wall,'#000000',.13));
  if(o.k===3){for(let i=0;i<28;i++){const q=Math.sqrt(1-((28-i)/29)**2)*w/2;px(g,w/2-q,i,q*2,1,i>24?'#f4ead2':R)}for(const [x,y] of [[16,14],[34,6],[52,15],[26,20],[62,20]])px(g,x,y,6,4,'#f4ead2')}
  else{for(let i=0;i<28;i++)px(g,Math.max(0,20-i*.8),i,w-Math.max(0,20-i*.8)*2,1,sn&&i<14?'#ffffff':i%5===4?mix(R,'#000000',.22):R);px(g,0,27,w,2,mix(R,'#000000',.35));if(sn)for(let x=2;x<w-3;x+=9)px(g,x,28,2,3+x%4,'#ffffff');px(g,w-22,-6,8,12,'#7a5a52');if(o.k<2){const s=(t/900)%1;px(g,w-20+s*4,-10-s*12,4,4,`rgba(255,255,255,${.5*(1-s)})`)}}
  px(g,w/2-7,h-26,14,26,'#54341f');px(g,w/2-6,h-25,12,25,o.shop?'#3f6b58':'#7a5136');px(g,w/2+3,h-13,2,2,GOLDL);
  for(const x of o.shop?[9,w-25]:[11,w-23]){const W=o.shop?16:12;px(g,x-1,h-31,W+2,17,'#54341f');px(g,x,h-30,W,15,'#ffdf9b');if(o.shop){px(g,x+5,h-26,6,3,['#7fa6cf','#a8323e','#2f4f8f','#4a7a50','#e2607c'][o.k]);px(g,x+4,h-24,8,9,['#7fa6cf','#f2b8c4','#f4f6fb','#4a7a50','#f7a8c0'][o.k])}else{px(g,x+W/2-1,h-30,1,15,'#8a5c3c');px(g,x,h-23,W,1,'#8a5c3c')}}
  if(o.shop){for(let i=0;i<w-8;i+=8)px(g,4+i,29,8,6,i/8%2?'#f3ecdc':V.shop[1]);px(g,w/2-9,14,18,10,'#f4ead2');px(g,w/2-5,20,10,1,'#54341f');px(g,w/2-1,16,2,3,'#54341f');px(g,w/2-3,18,6,1,'#54341f')}};
DRAW.stall=(g,o,t)=>{const V=VIL[o.k];px(g,0,30,60,28,'#7a5136');px(g,0,30,60,3,'#a6764f');for(const [i,s] of V.seeds.concat(V.snack).slice(0,3).entries()){px(g,5+i*18,37,14,13,'#54341f');icon(g,s,8+i*18,39)}px(g,3,-6,2,36,'#54341f');px(g,55,-6,2,36,'#54341f');for(let i=0;i<8;i++)px(g,-2+i*8,-14,8,9,i%2?'#f3ecdc':V.shop[1]);
  g.save();g.beginPath();g.rect(0,-10,60,40);g.clip();drawChar(g,sprite(VLOOK[o.k][2]),30,40,1,t,{noShadow:1});g.restore()};
/* 마을 나무: 줄기와 잎을 따로 그려 두고, 잎만 바람에 살짝 흔든다. 46x74 칸, 밑동은 (23,72) */
const TW=46,TH=74,TREES={};
function leafy(g,blobs,pal,r,o={}){ // 덩어리마다 왼쪽 위에서 빛을 받는 잎 뭉치
  const M=new Map(),N=[];for(let i=0;i<1200;i++)N.push(r());
  blobs.forEach(([bx,by,R,sq=.86])=>{for(let y=Math.floor(by-R);y<=by+R;y++)for(let x=Math.floor(bx-R);x<=bx+R;x++){const dx=(x-bx)/R,dy=(y-by)/(R*sq),d=dx*dx+dy*dy,e=N[((x>>1)*31+(y>>1)*17+1200)%1200];if(d>1-e*.22||x<0||y<0||x>=TW||y>=TH)continue;
    const l=-dx*.45-dy*.75+(e-.5)*.7-(d>.7&&dy>0?.35:0);M.set(y*TW+x,l>.62?4:l>.2?3:l>-.22?2:l>-.6?1:0)}});
  for(const [k,v] of M){const x=k%TW,y=k/TW|0,edge=!M.has(k-1)||!M.has(k+1)||!M.has(k-TW)||!M.has(k+TW);px(g,x,y,1,1,edge&&v<3?o.line:pal[v])}
  return M}
function trunk(g,pts,c){const d=mix(c,'#000000',.32),l=mix(c,'#ffffff',.2);for(let i=0;i<pts.length-1;i++){const [x0,y0,w0]=pts[i],[x1,y1,w1]=pts[i+1],n=Math.max(Math.abs(y1-y0),Math.abs(x1-x0));for(let j=0;j<=n;j++){const q=j/n,x=Math.round(x0+(x1-x0)*q),y=Math.round(y0+(y1-y0)*q),w=Math.max(1,Math.round(w0+(w1-w0)*q)),L=x-(w>>1);px(g,L,y,w,1,c);if(w>2){px(g,L,y,1,1,l);px(g,L+w-1,y,1,1,d);if(w>4)px(g,L+w-2,y,1,1,mix(c,'#000000',.16));if((y*7+j)%5===0)px(g,L+1+(y%(w-2)),y,1,2,d)}}}}
function firTree(g,r,pal,snow,h){ // 층층이 처진 가지
  const top=TH-10-h,T=5;for(let n=T-1;n>=0;n--){const y0=top+n*(h-12)/T,hh=12+n*2.4,W=7+n*3.9;
    for(let y=0;y<hh;y++){const q=y/hh,w=1+W*q**.85;for(let x=-Math.ceil(w);x<=w;x++){const Y=Math.round(y0+y+Math.abs(x)/w*2.2*q),e=r(),edge=Math.abs(x)>w-1.2,low=y>hh-3;if(low&&(x+n*2+40)%4===0)continue;
      let c=pal[x<-w*.35?(e<.3?3:2):x<w*.3?(e<.2?3:e<.7?2:1):e<.5?1:0];if(low||edge&&x>0)c=pal[0];if((x*2+y+80)%7===0&&!low)c=pal[1];
      if(snow){const cap=y<hh*.34+((x*5+n*3+90)%4)&&y>0||q>.6&&edge&&x<0;if(cap)c=x>w*.25?'#c3d0e8':e<.12?'#dfe7f5':'#ffffff'}
      px(g,23+x,Y,1,1,c)}}}
  if(snow){px(g,22,top-1,2,3,'#ffffff')}}
function makeTree(k,alt,seed){
  const r=rng(seed*13+k*7+3),a=mkc(TW,TH),b=mkc(TW,TH),A=a.getContext('2d'),B=b.getContext('2d');
  if(k===0){trunk(A,[[23,58,5],[23,72,6]],'#6b4630');for(let i=0;i<14;i++){const w=15-Math.abs(i-7)*.4;}for(const [x,w,y,c] of [[11,25,70,'#c3d0e8'],[9,28,71,'#dfe7f5'],[13,20,69,'#ffffff'],[10,24,71,'#ffffff'],[8,30,72,'#c3d0e8']])px(A,x,y,w,1,c);
    firTree(B,r,['#1d3a47','#2a5260','#3b6c75','#558c8c'],1,alt?52:59);
    if(alt){const C=['#ffcf6b','#ff7d7d','#8fd8ff','#ffcf6b'];[[17,24],[27,27],[14,36],[22,39],[31,41],[11,49],[19,52],[28,53],[36,51]].forEach(([x,y],i)=>{px(B,x,y+4,2,2,C[i%4]);px(B,x,y+4,1,1,'#fff6d8')});px(B,22,9,3,1,'#ffcf6b');px(B,23,8,1,3,'#ffcf6b')}}
  else if(k===3&&alt){trunk(A,[[23,56,5],[23,72,7]],'#5d4130');px(A,18,71,3,1,'#5d4130');px(A,27,71,3,1,'#4a3225');firTree(B,r,['#153c33','#21564a','#33735a','#549a6c'],0,60);for(const [x,y] of [[16,38],[28,46],[20,55],[31,58]])px(B,x,y,2,2,'#c98a4a'),px(B,x,y,1,1,'#e8b878')}
  else if(k===1||k===4){trunk(A,[[22,40,5],[24,52,5],[22,72,7]],'#5a3b46');trunk(A,[[22,46,3],[12,32,2]],'#5a3b46');trunk(A,[[24,44,3],[35,30,2]],'#5a3b46');px(A,16,71,4,1,'#5a3b46');px(A,25,71,5,1,'#452c36');
    const M=leafy(B,[[23,16,13],[10,25,9],[36,24,9],[16,32,8],[31,33,8],[23,26,10]],k===4?['#c86f94','#e08aac','#f3a8c2','#fcc9d9','#fff0f5']:['#8a4f72','#a9658a','#cb88a6','#e8b0c4','#fbdbe4'],r,{line:k===4?'#a8527a':'#6f3f60'});
    for(let i=0;i<34;i++){const x=r()*TW|0,y=r()*42|0;if(M.has(y*TW+x)&&M.has(y*TW+x+2)){px(B,x,y,2,1,'#fff0f4');px(B,x,y+1,1,1,'#f7c6d4')}}
    for(let i=0;i<9;i++)px(A,6+r()*34,69+r()*4,2,1,i%2?'#e8b0c4':'#cb88a6')}
  else if(k===2){const P=[];for(let i=0;i<=8;i++)P.push([Math.round(16+Math.sin(i/8*1.5)*9-(i===0?0:0)),20+i*6.5,i>6?6:4]);trunk(A,P.map(([x,y,w])=>[41-x,y,w]).map(([x,y,w])=>[x,y,w]),'#b07d52');for(let i=0;i<13;i++){const y=23+i*4,q=(y-20)/52*8,x=41-(16+Math.sin(q/8*1.5)*9);px(A,x-2,y,4+(i>10),1,'#7d5335');px(A,x-2,y-1,2,1,'#d3a677')}
    for(let i=0;i<20;i++)px(A,6+i,72-(i%7===3),1,1,'#d9bb85');
    const cx=25,cy=19,F=[[-22,8,-13],[21,9,-12],[-21,-2,-10],[20,-3,-9],[-13,19,-9],[14,19,-8],[-9,-9,-7],[10,-10,-6]];
    F.forEach(([ex,ey,bow],n)=>{const S=n<4?['#1f5a48','#2f7a58','#4c9e68','#86c97a']:n<6?['#194a3e','#25654c','#3a8659','#5fae6c']:['#2f7a58','#43946a','#6bbd78','#a5dc8c'],len=26;for(let i=0;i<=len;i++){const q=i/len,x=cx+ex*q,y=cy+ey*q+bow*Math.sin(q*Math.PI)*.7,w=Math.sin(Math.min(1,q*1.15+.12)*Math.PI)*6+1;for(let j=0;j<w;j++){const o=j*.45*Math.sign(ex);if(i%3!==2||j<2)px(B,x+o,y+j,1,1,S[j<1?3:j<w*.45?2:j<w*.8?1:0])}px(B,x,y-1,1,1,S[2])}});
    for(const [x,y] of [[21,20],[26,22],[23,24]]){px(B,x,y,5,5,'#4c2f22');px(B,x+1,y,3,4,'#7a4c33');px(B,x+1,y+1,1,1,'#b98560')}}
  else{trunk(A,[[23,38,6],[22,54,6],[23,72,9]],'#6e4b34');trunk(A,[[22,46,3],[11,34,2]],'#6e4b34');trunk(A,[[24,44,3],[35,33,2]],'#6e4b34');for(const [x,w] of [[14,6],[27,7]])px(A,x,71,w,2,'#54382a');for(const [x,y] of [[19,60],[20,64],[19,67]])px(A,x,y,2,2,'#7fae62');
    leafy(B,[[23,15,13],[9,26,9],[37,25,9],[15,34,8],[31,35,8],[23,27,11]],['#1f4a3c','#2d634a','#43825a','#67a66b','#a0cf84'],r,{line:'#173a32'});
    for(const [x,y] of [[12,22],[27,12],[34,28],[20,33],[8,29],[29,37]]){px(B,x,y,2,2,'#f6e59a');px(B,x,y,1,1,'#fffbe0')}
    for(const [x,y] of [[13,67],[31,68]]){px(A,x,y+2,2,3,'#f3e8d6');px(A,x-2,y,6,2,'#d8545c');px(A,x-1,y-1,4,1,'#ef8088');px(A,x,y,1,1,'#ffffff')}}
  return[a,b]}
DRAW.tree=(g,o,t)=>{const k=o.k,[a,b]=TREES[k+'.'+(o.alt|0)+'.'+o.x]||=makeTree(k,o.alt,o.x),w=Math.round(Math.sin(t/1500+o.x*.7)*.9);g.drawImage(a,-8,-17);g.drawImage(b,-8+w,-17);
  if(k===1)for(const [x,y,c,d] of [[1,20,'#ffb45c','#e07f3a'],[27,19,'#ff9a5c','#d8623c']]){const s=Math.round(Math.sin(t/800+x+o.x)*1.2);px(g,x+3,y,1,4,'#54341f');px(g,x+s+1,y+4,5,1,'#54341f');px(g,x+s,y+5,7,7,c);px(g,x+s,y+6,1,5,d);px(g,x+s+6,y+6,1,5,d);px(g,x+s+2,y+6,2,5,'#fff0b8');px(g,x+s+1,y+12,5,1,'#54341f');px(g,x+s+3,y+13,1,2,'#d8434c')}
  if(k===0&&!o.alt||k===1||k===4||k===3&&!o.alt)for(let i=0;i<2;i++){const q=(t/(k?5200:3800)+i*.5+o.x*.13)%1;px(g,4+i*17+Math.sin(q*9+i)*5,12+q*44,k===1||k===4?2:1,1,k===0?'#ffffff':k===1||k===4?'#f7c6d4':'#a0cf84')}};
/* 크게 그린 물고기: 낚아 올릴 때 쓴다. 28x20 칸 가운데 */
const FISHLOOK={smelt:[15,3,'#8fa9bd','#eef5fa','#c5d6e2'],trout:[21,5,'#7f8f5a','#f3d6c4','#e58f86','dot'],carp:[20,6,'#a8713a','#f2d796','#d99a4a','scale'],goldfish:[13,5.5,'#f0703a','#ffd08a','#ff9a4a','veil'],mackerel:[20,4,'#2f6a94','#e6eef4','#6fa3c4','stripe'],ayu:[18,3.6,'#6d8f58','#f5edb4','#b9c77a','line']},FC={};
function fishArt(k){if(FC[k])return FC[k];const c=mkc(28,20),g=c.getContext('2d'),F=FISHLOOK[k];
  if(F){const [L,H,d,w,m,s]=F,a=L/2,x0=14-a-1;for(let x=0;x<L;x++){const q=(x-a)/a,h=H*Math.sqrt(Math.max(0,1-(q<0?q*q:Math.abs(q)**1.6)))+.6;for(let y=Math.round(-h);y<h;y++){const v=y/h;px(g,x0+x,10+y,1,1,v<-.35?d:v<.2?m:w)}}
    const tx=x0+L-2,T=s==='veil'?7:5;for(let i=0;i<T;i++){px(g,tx+i,10-i-1,1,i<2?3:4,m);px(g,tx+i,10+i-2+(i<2),1,i<2?2:4,i>2?d:m)}px(g,x0+a-2,Math.round(10-H-1.5),6,2,d);px(g,x0+a-1,Math.round(10+H-.5),4,2,m);px(g,x0+5,11,3,2,d);px(g,x0+2,8,2,2,'#ffffff');px(g,x0+2,8,1,2,'#1a1a2a');
    for(let i=0;i<5;i++){const X=x0+6+i*2.4;if(s==='dot')px(g,X,8+i%2*2,1,1,'#4a3f34');if(s==='stripe')px(g,X,6+i%2,1,3,'#16395a');if(s==='scale')px(g,X,8+i%2*3,2,1,'#c98a44')}if(s==='line')px(g,x0+5,10,L-8,1,'#f0c34a');if(s==='veil')px(g,x0+4,6,4,2,'#fff0d0')}
  else if(k==='octopus'){for(let y=0;y<10;y++){const w=Math.sqrt(1-((y-5)/6)**2)*7;px(g,14-w,1+y,w*2,1,y<3?'#f08a80':'#d8545c')}for(let i=0;i<5;i++){px(g,6+i*3.4,10,3,5,'#d8545c');px(g,5+i*3.6+(i%2),14,2,4,'#b83e4c');px(g,7+i*3.4,12,1,1,'#ffc4b8')}px(g,10,6,3,3,'#ffffff');px(g,16,6,3,3,'#ffffff');px(g,11,7,2,2,'#1a1a2a');px(g,16,7,2,2,'#1a1a2a');px(g,13,10,3,1,'#7a2434')}
  else if(k==='crab'){const r='#e2583e',d='#b03a2c',l='#ff9478';for(let y=0;y<9;y++){const q=Math.sqrt(1-((y-4.5)/5.2)**2)*8;px(g,14-q,6+y,q*2,1,y<3?l:y>6?d:r)}for(const m of [0,1]){const X=(x,n)=>m?28-x-n:x;for(const [x,y] of [[4,11],[4,14]]){px(g,X(x,4),y,4,1,d);px(g,X(x-2,2),y+1,2,1,d);px(g,X(x-2,1),y+2,1,1,d)}px(g,X(4,3),7,3,3,d);px(g,X(1,6),1,6,6,r);px(g,X(1,6),1,6,1,l);px(g,X(3,2),0,2,4,'rgba(0,0,0,0)');g.clearRect(X(3,2),1,2,3);px(g,X(10,2),3,2,4,d);px(g,X(9,3),2,3,3,'#ffffff');px(g,X(10,1),3,1,2,'#1a1a2a')}px(g,12,11,4,1,'#7a2434');px(g,9,10,2,1,'#ffb49c');px(g,17,10,2,1,'#ffb49c')}
  else if(k==='starfish'){for(let y=0;y<20;y++)for(let x=0;x<28;x++){const X=x-13.5,Y=y-10,a=Math.atan2(Y,X)+Math.PI/2,q=Math.abs(((a/(TAU/5)%1)+1.5)%1-.5)*2,R=4.4+5*(1-q)**1.0*1;const d=Math.hypot(X,Y);if(d<R)px(g,x,y,1,1,d<2.5?'#fffbe0':d<R-1.6?'#ffe58a':'#f2b84a')}px(g,11,9,1,2,'#4a3050');px(g,15,9,1,2,'#4a3050');px(g,12,12,3,1,'#e88a6a')}
  else{px(g,8,3,7,12,'#7a5136');px(g,8,11,13,5,'#8a5c3c');px(g,8,3,7,2,'#a6764f');px(g,8,16,13,2,'#3a2a20');px(g,9,6,1,6,'#a6764f');px(g,17,11,4,1,'#a6764f')}
  const o=mkc(28,20),h=o.getContext('2d');for(const [x,y] of [[-1,0],[1,0],[0,-1],[0,1]])h.drawImage(c,x,y);h.globalCompositeOperation='source-in';px(h,0,0,28,20,'#2a2440');h.globalCompositeOperation='source-over';h.drawImage(c,0,0);return FC[k]=o}
DRAW.snowpile=g=>{for(const [x,y,r] of [[8,12,7],[18,11,8],[13,7,6],[25,13,5]]){g.fillStyle='#b9c8e2';g.beginPath();g.arc(x,y+1,r,0,TAU);g.fill();g.fillStyle='#ffffff';g.beginPath();g.arc(x-1,y,r-1,0,TAU);g.fill()}};
DRAW.campfire=(g,o,t)=>{px(g,2,14,24,4,'#5b3a26');px(g,5,11,18,4,'#7a5136');const f=Math.floor(t/130)%3;px(g,8,4-f,12,10+f,'#ff8a3c');px(g,11,1+f,6,12-f,'#ffcf6b');px(g,13,6,3,7,'#fff3c0')};
DRAW.parasol=(g,o)=>{px(g,26,4,2,34,'#f3ecdc');for(let i=0;i<14;i++){const w=8+i*3.4;px(g,27-w/2,i-4,w,1,'#e0606b');px(g,27-w/6,i-4,w/3,1,'#fff3e2')}px(g,0,27,o.w,4,'#c69a63');px(g,0,27,o.w,1,'#e3bd86');px(g,4,31,3,6,'#8a5c3c');px(g,o.w-7,31,3,6,'#8a5c3c')};
/* 주민: 0,1 산책하는 사람, 2 가게 주인 */
const VLOOK=[[{b:'long',h:3,e:1,s:0,o:6,t:7},{b:'short',h:1,e:3,s:1,o:7,t:6},{b:'short',h:4,e:0,s:1,o:4,t:6}],[{b:'long',h:0,e:4,s:0,o:8,t:9},{b:'short',h:0,e:0,s:1,o:9,t:8},{b:'long',h:1,e:3,s:1,o:3,t:0}],[{b:'long',h:4,e:2,s:1,o:10,t:11},{b:'short',h:2,e:1,s:2,o:11,t:10},{b:'short',h:1,e:2,s:3,o:4,t:10}],[{b:'short',h:7,e:2,s:0,o:12,t:13},{b:'long',h:6,e:4,s:0,o:13,t:12},{b:'short',h:3,e:3,s:0,o:13,t:0}]];
const VTALK=[[['눈할머니의 손녀','“호수는 꽁꽁 얼었는데 구멍 하나는 안 얼어요. 빙어들이 숨 쉬는 구멍이래요.”','“눈덩이는 맞는 쪽보다 던지는 쪽이 손이 더 시려요. 그래도 던지지만요.”'],['썰매 장수','“썰매는 다 팔렸고, 이야기만 남았지. 저 봉우리는 해가 뜰 때 딱 삼 분 분홍색이야.”','“모닥불은 누구 것도 아니니까 누구든 쬐고 가.”']],[['등 만드는 사람','“풍등에는 소원을 안 적어도 돼요. 올려다보는 동안 다 들키니까요.”','“여섯 개를 다 띄우면 강이 두 배로 밝아져요.”'],['다리 지키는 사람','“금붕어는 등불인 줄 알고 따라오더군.”','“밤이 긴 마을이라 저녁밥을 두 번 먹소.”']],[['조개 줍는 아이','“모래성은 부술 때까지가 놀이예요!”','“문어는 노래를 부르면 가까이 와요. 진짜예요.”'],['등대지기','“배가 없는 날에도 불은 켜 둔다네. 기차에서 보이라고.”','“파도는 매번 처음 온 것처럼 굴지.”']],[['버섯 연구가','“이 숲 버섯은 전부 먹을 수 있어요. 맛있는 건 절반이고요.”','“별물고기는 하늘에서 떨어진 게 아니라 올라가는 중이래요.”'],['별빛 돌보는 아이','“병에 담았다가 놓아주면 더 밝게 날아가요.”','“그네는 둘이 타야 멀리 가요.”']]];
const EVPOS=[[[372,366],[628,360],[880,376]],[[40,352],[168,352],[280,352],[430,352],[610,352],[902,346]],[[452,342],[640,342],[868,340]],[]];
const PILES=[[48,350],[304,270],[420,272],[344,424],[520,352],[760,356],[424,446],[384,500],[824,268],[20,262]];
function villageObjs(k){const V=VIL[k],a=[],O_=(t,n,d,x,y,w,h,e)=>a.push({t,n,d,x,y,w,h,k,...e});
  O_('stall',V.shop[0],'이 마을에서만 파는 씨앗과 간식.',86,236,60,58,{act:'vshop',dep:22});
  O_('house',V.tailor,'창가에 이 마을 옷이 걸려 있다.',TLX,222,84,76,{act:'tailor',shop:1,dep:34});
  O_('house','돌담집','창문에 불이 켜져 있다.',218,224,78,72,{act:'house',dep:34,i:0});O_('house','모퉁이 집','굴뚝이 따뜻해 보인다.',H2X,224,78,72,{act:'house',dep:34,i:1});
  O_('folk',VTALK[k][0][0],'이 마을 사람이다.',164,258,30,50,{act:'folk',i:0,soft:1});O_('folk',VTALK[k][1][0],'이 마을 사람이다.',636,262,30,50,{act:'folk',i:1,soft:1});
  for(const [x,y,alt] of [[14,226],[302,226,1],[452,226],[668,232,1],[844,226],[902,230,1]])O_('tree',['눈 덮인 전나무','등불 나무','야자나무','별숲 나무','벚나무'][k],'가지가 천천히 흔들린다.',x,y,30,56,{alt,soft:0});
  a.push({t:'water',n:'물가',d:'',x:V.water[0],y:V.water[1],w:V.water[2],h:V.water[3],full:1,k,nohit:1});
  EVPOS[k].forEach(([x,y],i)=>O_('event',['눈사람','풍등','모래성','별빛 병','꽃수레'][k],'',x,y,46,46,{act:'event',e:k,i,dep:12,prog:()=>evAt(i)/GOAL}));
  O_('spec',SPG[k].o,SPG[k].d,...SPG[k].at,{act:'spec'});
  // 낚싯대 거치대
  for(const [x,y] of [[[253,350],[214,400],[20,390],[692,350],[130,700]][k]])O_('rodbin','낚싯대 거치대','누구나 하나씩 가져가도 되는 낚싯대.',x,y,28,30,{act:'rodbin'});
  if(k===0){PILES.forEach(([x,y],i)=>O_('snowpile','눈덩이 더미','뭉쳐서 던지기 딱 좋은 눈이다.',x,y,30,18,{act:'snow',soft:1}));O_('campfire','모닥불','타닥타닥.',756,450,28,18,{act:'fire'});O_('bench','통나무 벤치','호수와 산이 보인다.',740,404,54,30,{act:'seat',sx:754,sy:442,ly:423,win:1,two:782})}
  if(k===1)O_('bench','강가 벤치','강에 등불이 비친다.',500,398,54,30,{act:'seat',sx:514,sy:434,ly:417,win:1,two:542});
  if(k===2)O_('parasol','파라솔 벤치','파도 소리가 가까이 들린다.',392,380,54,38,{act:'seat',sx:406,sy:422,ly:411,win:1,two:434});
  if(k===1){NXS.forEach((x,i)=>O_('nol','널뛰기','긴 널빤지 하나. 양쪽 끝에 한 사람씩 올라서서 번갈아 구른다.',x-52,402,104,20,{act:'nol',soft:1,i}));O_('fwbox','폭죽 상자','불을 붙이면 하늘에서 꽃이 핀다. 둘이 동시에 쏘면 특별한 불꽃이 터진다.',620,400,34,26,{act:'fwbox'})}
  if(k===2)O_('netbin','잠자리채 통','누구나 하나씩 가져가도 되는 잠자리채.',884,392,26,30,{act:'netbin'});
  if(k===2)PITP[2].forEach(([x,PITY],i)=>O_('pit',`모래구멍 ${i+1}`,'허리까지 들어가는 깊은 모래구멍. 누군가를 묻기에 딱 좋다.',x-28,PITY-16,56,28,{act:'pit',soft:1,i}));
  if(k===3)O_('hammock','나무 사이 해먹','둘이 누워 흔들리면 별이 천천히 돈다.',478,378,100,48,{act:'seat',dep:10,sx:512,sy:436,ly:417,win:1,two:544});
  return a}
