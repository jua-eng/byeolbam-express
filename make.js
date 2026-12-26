/* ===== 눈사람, 풍등, 모래성의 모양 =====
   완성했다가 다시 만들 때마다 모양이 바뀐다. 몇 번째로 만드는 것인지(손길 수 / CYC)로 정하므로 같은 방 친구에게도 똑같이 보인다 */
const SNOWN=['모자 눈사람','토끼 눈사람','고양이 눈사람','곰 눈사람','오리 눈사람','펭귄 눈사람','돼지 눈사람','루돌프 눈사람','개구리 눈사람','임금님 눈사람','강아지 눈사람'],
  CASTN=['모래성','케이크 모래성','뾰족탑 모래성','모래 요새','둥근 지붕 모래성','모래 거북이','모래 고래','모래 등대','모래 고양이','모래 피라미드'],
  LANTN=['꽃','초승달','별','물고기','나비','하트','토끼','고양이','구름','나뭇잎','단풍','새'];
/* i번 자리의 지금 모양: k 종류(바로 앞에 만든 것, 옆 자리의 것과 겹치지 않는다), q 자잘한 무늬를 정하는 난수의 씨앗 */
function evLook(i,back=0){const L=line(),K=[SNOWN,LANTN,CASTN,,FLOWN][L.k]?.length||1,n=Math.floor(Math.max(0,evTot(i))/CYC)-back,s=EVPOS[L.k].length;return{k:(((L.v*5+i+n*(K%(s+1)?s+1:s))%K)+K)%K,q:Math.abs(L.v*131+i*37+n*11)+1}}
const evName=(i,back)=>{const L=line().k;return L===3?EVENTS[3][0]:L===4?FLOWN[evLook(i,back).k]:L===1?`${LANTN[evLook(i,back).k]} 그림 풍등`:[SNOWN,,CASTN][L][evLook(i,back).k]};

const dot_=(g,x,y,r,c,hi)=>{for(let j=-r;j<=r;j++){const w=Math.round(Math.sqrt(Math.max(0,1-(j/(r+.4))**2))*r);px(g,x-w,y+j,w*2+1,1,c);if(hi)px(g,x-w,y+j,Math.max(1,w>>1),1,hi)}};
const SCARF_=[['#a53a3a','#d86a62'],['#2f6fae','#6ba6dc'],['#3f8a5a','#79c08e'],['#c98a2a','#f2c35e'],['#7a559c','#ae8bd0'],['#c4577c','#f09ab4']];
function snowmanDraw(g,p,k,s){const q=rng(s),R_=Math.round(5+p*9),W='#ffffff',D='#c5d0e6',K='#2a2020';dot_(g,22,45-R_,R_,D);dot_(g,21,44-R_,R_-1,W);if(p<=.45)return;
  const r=Math.round(4+(p-.45)*9),y=49-R_*2-r,X=22;
  // 귀는 머리 뒤에
  if(p>.75){if(k===1)for(const x of [15,25]){px(g,x,y-20,5,16,D);px(g,x,y-20,4,15,W);px(g,x+1,y-17,2,11,'#f4b3c2')}
    if(k===2)for(const [x,f] of [[13,1],[31,-1]])for(let i=0;i<8;i++){const w=Math.ceil((i+1)*.9);px(g,f>0?x:x-w,y-14+i,w,1,f>0?W:D);if(i>2)px(g,f>0?x+1:x-w+1,y-14+i,Math.max(1,w-3),1,'#f4b3c2')}
    if(k===3)for(const x of [14,30]){dot_(g,x,y-7,4,D);dot_(g,x-(x<20?1:0),y-7,3,W);dot_(g,x,y-7,1,'#d9a98a')}
    if(k===6)for(const [x,f] of [[13,1],[31,-1]])for(let i=0;i<6;i++)px(g,f>0?x:x-7+i,y-11+i,7-i,1,'#f4b3c2');
    if(k===7)for(const f of [-1,1]){const x=22+f*5;for(let i=0;i<13;i++)px(g,x+f*(i>>1),y-8-i,2,1,'#7a5136');px(g,x+f*4+(f<0?-3:0),y-14,5,2,'#7a5136');px(g,x+f*(-1),y-19,2,5,'#7a5136')}
    if(k===8)for(const x of [15,29]){dot_(g,x,y-8,4,D);dot_(g,x,y-8,3,W);px(g,x-1,y-9,3,3,K);px(g,x-1,y-9,1,1,W)}}
  dot_(g,X,y,r,D);dot_(g,X-1,y-1,r-1,W);if(p<1)return;
  const [c,cl]=SCARF_[Math.floor(q()*6)],eye=()=>{px(g,18,y-2,2,3,K);px(g,25,y-2,2,3,K);px(g,18,y-2,1,1,W);px(g,25,y-2,1,1,W)},blush_=()=>{px(g,14,y+2,3,2,'#f7c3cd');px(g,28,y+2,3,2,'#f7c3cd')};
  if(k===5){for(let j=-9;j<=9;j++){const w=Math.round(Math.sqrt(1-(j/9.4)**2)*9);if(j<-3)px(g,22-w,y+j,w*2+1,1,'#34466e');else{px(g,22-w,y+j,Math.max(2,Math.round(w*.35)),1,'#34466e');px(g,22+w-Math.round(w*.35),y+j,Math.max(2,Math.round(w*.35)),1,'#2a3a5e')}}px(g,21,y-4,3,3,'#34466e');for(let i=0;i<13;i++){px(g,8-(i>6?1:0),25+i,3,1,'#34466e');px(g,34+(i>6?1:0),25+i,3,1,'#2a3a5e')}}
  if(k!==8)eye();else blush_();
  if([1,2,3,6,10].includes(k))blush_();
  if(k===0||k===9){px(g,22,y+1,6,2,'#e8853c');px(g,22,y+1,6,1,'#f7a562')}
  if(k===1){px(g,22,y+2,2,1,'#e58aa0');px(g,21,y+4,2,1,K);px(g,24,y+4,2,1,K)}
  if(k===2){px(g,22,y+2,2,1,'#e58aa0');px(g,20,y+4,2,1,K);px(g,24,y+4,2,1,K);px(g,22,y+3,2,1,K);for(const j of [1,4]){px(g,9,y+j,5,1,'#8a93ad');px(g,31,y+j,5,1,'#8a93ad')}}
  if(k===3){dot_(g,22,y+3,3,'#f0dcc6');px(g,21,y+1,3,2,K);px(g,22,y+3,1,2,K)}
  if(k===4){px(g,17,y+2,11,2,'#f6a93c');px(g,18,y+4,9,1,'#d9822a');px(g,17,y+2,11,1,'#ffcc6e');px(g,21,y-13,2,5,W);px(g,23,y-14,2,4,D);px(g,14,44,6,2,'#f6a93c');px(g,25,44,6,2,'#f6a93c')}
  if(k===5){px(g,20,y+1,5,2,'#f6a93c');px(g,21,y+3,3,1,'#d9822a');px(g,14,44,6,2,'#f6a93c');px(g,25,44,6,2,'#f6a93c')}
  if(k===6){px(g,19,y+1,7,5,'#f09aae');px(g,19,y+1,7,1,'#f9c0cc');px(g,20,y+3,2,2,'#a8506a');px(g,23,y+3,2,2,'#a8506a')}
  if(k===7){dot_(g,22,y+2,2,'#e0434c');px(g,21,y+1,1,1,'#ffb0b0')}
  if(k===8){px(g,17,y+2,11,1,'#4d9a5c');px(g,16,y+1,1,1,'#4d9a5c');px(g,28,y+1,1,1,'#4d9a5c')}
  if(k===10){for(const [x,d] of [[10,0],[30,1]]){px(g,x,y-7,5,11,'#a9784f');px(g,x+d,y+4,4,2,'#8a5c3c');px(g,x,y-7,5,1,'#c79a70')}px(g,21,y+1,4,2,K);px(g,22,y+3,1,1,K);px(g,22,y+4,3,3,'#ef7f92')}
  // 목도리나 방울
  px(g,14,y+8,17,3,c);px(g,14,y+8,17,1,cl);if(k===2){px(g,21,y+10,4,4,'#f2c35e');px(g,22,y+12,2,1,K)}else if(k===9){for(let i=0;i<6;i++)px(g,12-i,y+11+i,4,1,c),px(g,29+i,y+11+i,4,1,c)}else{const x=q()<.5?15:26;px(g,x,y+10,4,8,c);px(g,x,y+17,4,1,cl);if(q()<.5)for(let i=15;i<30;i+=4)px(g,i,y+9,1,1,'#fff3dc')}
  if(k===0){const h=Math.floor(q()*4);if(h===0){px(g,16,y-19,13,9,'#23212b');px(g,13,y-10,19,2,'#23212b');px(g,16,y-12,13,2,c)}else if(h===1){for(let i=0;i<9;i++)px(g,22-i,y-17+i,i*2+1,1,i%3?c:cl);px(g,13,y-8,19,3,'#f6f1e4');dot_(g,22,y-18,2,'#f6f1e4')}else if(h===2){for(let i=0;i<9;i++)px(g,17-(i>>2),y-17+i,11+(i>>2)*2,1,i%4===3?'#e8c25a':'#4f78b8')}else{px(g,11,y-9,23,2,'#d9b26a');px(g,16,y-14,13,5,'#e8c884');px(g,16,y-11,13,2,c)}}
  if(k===9){px(g,15,y-13,15,5,'#f2c35e');for(const x of [15,21,28]){px(g,x,y-16,2,3,'#f2c35e')}px(g,15,y-9,15,1,'#c98a2a');px(g,18,y-11,2,2,'#e0434c');px(g,25,y-11,2,2,'#4f8fd0');px(g,16,y+4,5,2,'#8a93ad');px(g,24,y+4,5,2,'#8a93ad')}
  if([0,3,6,10].includes(k)){for(const f of [-1,1]){for(let i=0;i<8;i++)px(g,22+f*(14+i),30-i,2,1,'#7a5136')}}
  if(k!==5)for(const j of [26,32])px(g,21,j,2,2,k===0||k===9?K:cl);else dot_(g,22,33,6,W);if(k===1||k===3&&q()<.6){const x=33;px(g,x,28,6,3,'#ee8a3c');px(g,x+5,26,3,3,'#5aa05c')}}

/* 풍등에 그린 그림 13x12: a 진한 색, b 밝은 색, c 잎이나 눈 */
const LPIC=['....aaa......|..a.aba.a....|.abaabaaba...|.abbacabba...|..aacccaa....|.abbacabba...|.abaabaaba...|..a.aba.a.c..|....aaa..cc..|.....c..cc...|.....ccc.....|.....c.......','.....aaaa....|...aabb......|..aabb.....b.|..abb.....bbb|.aabb......b.|.aabb........|.aabb........|.aabbb.......|..abbbb....a.|..aabbbbbbaa.|....aaaaaa...|.............','......a......|......a......|.....aba.....|.....aba.....|aaaaabbbaaaaa|.aabbbbbbbaa.|...abbbbba...|...abbbbba...|..abbbabbba..|..abba.abba..|.aaa.....aaa.|.............','.............|.....aaa.....|...aabbba...a|..abbbbbba.aa|.abcbbabbbaba|.abbbbabbbbba|.abbbbabbbaba|..abbbbbba.aa|...aabbba...a|.....aaa.....|..b..........|.............','.aaa.....aaa.|abbba...abbba|abcbba.abbcba|abbbbacabbbba|.abbbacabbba.|..aaaacaaaa..|...abacaba...|..abba.abba..|..abba.abba..|...aa...aa...|.............|.............','.............|..aaa...aaa..|.abbba.abbba.|abbbbbabbbbba|abcbbbbbbbbba|abcbbbbbbbbba|.abbbbbbbbba.|..abbbbbbba..|...abbbbba...|....abbba....|.....aba.....|......a......','...aa...aa...|..abba.abba..|..abba.abba..|..abba.abba..|..abbaaabba..|..abbbbbbba..|.abbbbbbbbba.|.abcbbbbbcba.|.abbbbabbbba.|.abbbabaabba.|..aabbbbbaa..|....aaaaa....','.aa.......aa.|.aba.....aba.|.abbaaaaabba.|.abbbbbbbbba.|.abcbbbbbcba.|.abbbbabbbba.|aabbbababbbaa|.abbbbbbbbba.|..aabbbbbaa..|....aaaaa....|.............|.............','.............|....aaaa.....|...abbbbaa...|.aaabbbbbbaa.|abbbbbbbbbbba|abbbbbbbbbbba|.aaaaaaaaaaa.|.............|...c...c...c.|..c...c...c..|.............|.............','.........aaa.|......aaabba.|....aabbbaba.|...abbbbabba.|..abbbbabbba.|..abbbabbba..|.abbbabbbba..|.abbabbbba...|.ababbbaa....|.aabbaa......|.aaaa........|aa...........','......a......|.....aba.....|.a...aba...a.|.aba.aba.aba.|..abbabbabba.|aaabbbabbbaaa|.aabbbabbbaa.|...abbabba...|..abbabbba...|...aaaaaa....|......a......|......a......','.............|..aaa........|.abbba.......|cabcba.......|.abbbbaaa....|..abbbbbbaa..|..abbaabbbbaa|..abbbaaabba.|...abbbbbaa..|....aaaaa....|.....c.c.....|....cc.cc....'].map(s=>s.split('|'));
const LCOL=[['#a53a3a','#e0685a','#5c7a3a'],['#2f5f94','#6f9fd0','#fff0b8'],['#4c7a3a','#8ab85a','#a53a3a'],['#7a4a94','#b48ad0','#fff0b8'],['#8a4d30','#fff0d0','#a53a3a'],['#b8446a','#f59ab4','#5c7a3a']],LBODY=[['#ffb45c','#f29a45','#e08a38'],['#ffbf6c','#f0a050','#dc8c3e'],['#ffa95a','#ee8e44','#d67c36'],['#ffc26a','#f4a648','#e0923a']];
const lanLook=s=>{const q=rng(s);for(let i=0;i<4;i++)q();return{c:LCOL[Math.floor(q()*6)],b:LBODY[Math.floor(q()*4)],e:Math.floor(q()*5)}};
function lanPic(g,x,y,k,c,p){const P_=LPIC[k],n=Math.ceil(p*12);for(let j=0;j<n;j++)for(let i=0;i<13;i++){const v=P_[j][i];if(v&&v!=='.')px(g,x+i,y+j,1,1,c[v==='a'?0:v==='b'?1:2])}}
function lanternDraw(g,x,y,p,k,s){const {c,b,e}=lanLook(s);px(g,x,y,28,24,b[0]);px(g,x+2,y-3,24,3,b[1]);px(g,x+6,y+24,16,3,'#8a4d30');g.fillStyle=`rgba(255,232,170,${.15+p*.35})`;g.fillRect(x+5,y+3,18,18);
  // 위아래 테두리 무늬
  for(const Y of [y,y+22]){px(g,x,Y,28,2,b[2]);if(p>.15)for(let i=0;i<28;i++){if(e===0&&i%4<2||e===1&&i%6===2||e===2)px(g,x+i,Y+(e===1?0:0),1,e===2?1:2,c[0]);if(e===3)px(g,x+i,Y+(i%4<2?0:1),1,1,c[0]);if(e===4&&i%7<3)px(g,x+i,Y+(i%7===1?0:1),1,1,'#fff3cf')}}
  lanPic(g,x+8,y+6,k,c,p)}
/* 하늘로 띄운 풍등: 만든 그림이 그대로 올라간다 */
function lanFloat(g,x,y,f){lanternDraw(g,x-14,y-14,1,f.k,f.q)}

/* 모래성: 완성된 모습을 그려 두고, 쌓은 만큼 아래에서부터 드러낸다 */
const SAND=['#eccb98','#c99d69','#f8e2b6','#a97d4e'],sandC=new Map();
function sandArt(k,s){const key=k+'.'+s;if(sandC.has(key))return sandC.get(key);if(sandC.size>40)sandC.clear();const c=mkc(52,56),g=c.getContext('2d'),q=rng(s),[A,B,H,X]=SAND,O=10;q();q();
  // 바닥은 y=56, 가운데는 x=26
  const box=(x,y,w,h)=>{px(g,x,y,w,h,A);px(g,x,y,2,h,H);px(g,x+w-2,y,2,h,B);px(g,x,y,w,1,H)},top_=(x,y,w)=>{for(let i=0;i<w;i+=4)px(g,x+i,y-3,2,3,i+4<w?A:B);px(g,x,y,w,1,H)},door=(x,h,w=6)=>{px(g,x,56-h,w,h,'#7a5136');px(g,x+1,55-h,w-2,1,'#7a5136')},win=(x,y)=>px(g,x,y,2,3,'#7a5136'),
    cone=(x,y,h,w)=>{for(let i=0;i<h;i++){const z=Math.max(1,Math.round((i+1)/h*w));px(g,x-(z>>1),y-h+i,z,1,B);px(g,x-(z>>1),y-h+i,Math.max(1,z>>1),1,A)}},dome=(x,y,r)=>{for(let j=0;j<r;j++){const w=Math.round(Math.sqrt(1-((r-j)/(r+.4))**2)*r);px(g,x-w,y-r+j,w*2+1,1,A);px(g,x-w,y-r+j,Math.max(1,w>>1),1,H);px(g,x+w-1,y-r+j,2,1,B)}};
  const deco=[];
  if(k===0){box(10,28,32,28);box(8,22,8,34);box(36,22,8,34);top_(8,22,8);top_(36,22,8);box(21,18,10,14);door(23,10);deco.push([26,18]);win(11,30);win(39,30)}
  if(k===1){box(8,42,36,14);box(14,30,24,12);box(19,19,14,11);for(let i=0;i<36;i+=4)px(g,8+i,42,2,3,H);for(let i=0;i<24;i+=4)px(g,14+i,30,2,3,H);door(23,9);win(20,34);win(30,34);deco.push([26,19])}
  if(k===2){for(const [x,y] of [[8,32],[36,32],[21,24]]){box(x,y,10,56-y);cone(x+5,y,y<30?12:9,12);win(x+4,y+5)}box(16,40,20,16);top_(16,40,20);door(23,10);deco.push([26,12])}
  if(k===3){box(6,34,40,22);top_(6,34,40);box(6,24,9,12);box(37,24,9,12);top_(6,24,9);top_(37,24,9);door(22,13,8);for(let i=0;i<8;i+=2)px(g,22+i,44,1,12,'#5b3a26');for(const x of [12,17,34,39])win(x,41);deco.push([10,21],[41,21])}
  if(k===4){box(10,38,32,18);dome(26,38,13);box(7,34,7,22);box(38,34,7,22);dome(10,34,5);dome(41,34,5);door(23,11);win(17,44);win(33,44);deco.push([26,25])}
  if(k===5){dome(25,53,17);for(const [x,y] of [[16,45],[25,41],[34,45],[21,49],[30,49]]){px(g,x-2,y-1,5,3,B);px(g,x-1,y-2,3,5,B)}dot_(g,45,47,4,A,H);px(g,45,45,2,2,X);px(g,47,49,2,1,X);for(const x of [11,34])box(x,51,7,5);px(g,5,52,4,2,A);deco.push(0)}
  if(k===6){for(let j=0;j<20;j++){const w=Math.round(Math.sqrt(1-((20-j)/20.5)**2)*18);px(g,24-w,36+j,w*2,1,j>13?H:A);px(g,24+w-3,36+j,3,1,B)}px(g,40,46,6,6,A);for(let i=0;i<6;i++){px(g,42-i+3,38+i,3,2,B);px(g,44+Math.min(5,5-i),38+i,3,2,A)}px(g,14,45,2,3,X);px(g,10,51,9,1,X);for(const [x,y] of [[22,26],[20,24],[24,24],[18,26],[26,26]])px(g,x+1,y+3,1,8-Math.abs(x-22),'#8fd0e6');deco.push(0)}
  if(k===7){for(let i=0;i<34;i++){const w=12+Math.floor(i/6);px(g,26-(w>>1),22+i,w,1,Math.floor(i/6)%2?B:A);px(g,26-(w>>1),22+i,2,1,H)}box(18,19,16,3);box(21,12,10,7);px(g,23,13,6,5,'#ffe58a');cone(26,12,7,14);door(23,8);for(let i=0;i<5;i++)dot_(g,8+i*9,55,3,B);deco.push(0)}
  if(k===8){dome(26,56,15);dot_(g,26,34,11,A);for(const [x,f] of [[15,1],[37,-1]])for(let i=0;i<9;i++){const w=i+1;px(g,f>0?x:x-w,19+i,w,1,f>0?H:A)}px(g,21,32,2,3,X);px(g,29,32,2,3,X);px(g,25,36,2,1,'#c96a5a');px(g,23,38,2,1,X);px(g,27,38,2,1,X);for(const j of [35,38]){px(g,12,j,5,1,B);px(g,35,j,5,1,B)}for(let i=0;i<10;i++)px(g,40+Math.round(Math.sin(i/2)*2),54-i,3,1,A);deco.push(0)}
  if(k===9){for(let i=0;i<6;i++){const w=8+i*7;box(26-(w>>1),20+i*6,w,6)}door(23,9);px(g,25,17,3,3,H);deco.push([26,18])}
  const f=['#e0606b','#4f8fd0','#6fae72','#f0b03c','#a57ad0'][Math.floor(q()*5)],fl=[];for(const d of deco)if(d)fl.push(d);
  // 조개와 불가사리를 모래 알갱이처럼 붙인다
  const pts=[],D=g.getImageData(0,0,52,56).data;if(![5,6,8].includes(k))for(let n=0;n<60&&pts.length<3+Math.floor(q()*4);n++){const x=6+Math.floor(q()*38),y=30+Math.floor(q()*23);if([0,3].every(a=>[0,2].every(b=>{const z=(y+b)*52+x+a<<2;return D[z]===0xec&&D[z+3]>200}))&&pts.every(([a,b])=>Math.hypot(a-x,b-y)>6))pts.push([x,y,['#fff6ea','#f4a7b9','#f0803c','#a9d4e8'][Math.floor(q()*4)]])}
  for(let i=0;i<26;i++){const x=Math.floor(q()*52),y=20+Math.floor(q()*36);if(D[(y*52+x)*4+3]>200)px(g,x,y,1,1,q()<.5?H:B)}
  let th=0;while(th<50&&!D.slice(th*208,th*208+208).some(v=>v>200))th++;const v={c,th:56-th,f,fl,pts,tail:Math.floor(q()*3)};sandC.set(key,v);return v}
function castleDraw(g,p,k,s,t){const a=sandArt(k,s),h=Math.round(7+p*(a.th-7));px(g,0,42,44,4,SAND[1]);px(g,2,40,40,3,SAND[0]);const top_=Math.max(0,56-h);g.drawImage(a.c,0,top_,52,56-top_,-4,top_-10,52,56-top_);if(p<1){for(let i=0;i<4;i++)px(g,8+i*8,top_-11+(i%2),5,2,SAND[0]);return}
  for(const [x,y,c] of a.pts){px(g,x-4,y-10,3,2,c);px(g,x-3,y-11,1,1,c)}
  for(const [x,y] of a.fl){const X=x-4,Y=y-10,w=Math.floor(t/350)%2;px(g,X,Y-10,1,10,'#7a5136');if(a.tail===0)px(g,X+1,Y-10+w,7,4,a.f);else if(a.tail===1)for(let i=0;i<5;i++)px(g,X+1,Y-10+i,[3,6,8,6,3][i]-w,1,a.f);else{px(g,X+1,Y-10+w,7,4,a.f);px(g,X+3,Y-9+w,2,2,'#fff6ea')}}}
{const base=DRAW.event;DRAW.event=(g,o,t)=>{if(o.e===3)return base(g,o,t);const p=o.prog(),{k,q}=evLook(o.i);if(o.e===0)snowmanDraw(g,p,k,q);else if(o.e===1)lanternDraw(g,8,18-(p>=1?3+Math.sin(t/500+o.x)*2:0),p,k,q);else if(o.e===4)flowerCart(g,p,k,q,t);else castleDraw(g,p,k,q,t)}}

/* ===== 가져가는 폭죽 ===== */
const FWP=3;
Object.assign(ICON,{fwork:['.....y..','....y.y.','...rr...','...ww...','...rr...','...ww...','...rr...','....n...']});
ITEMS.fwork=['폭죽','등불마을에서 산 폭죽. 손에 들고 어느 마을에서든 F로 쏘아 올린다'];
function fwBuy(n){const c=FWP*n;if(G.won<c)return toast(`은화가 모자라요. ${n}개에 ${c}닢이에요`);G.won-=c;add('fwork',n);bell(hz(16),0,.08,.4);log(`폭죽 ${n}개를 은화 ${c}닢에 샀다.`);toast(`폭죽 ${n}개를 가방에 넣었어요. 들고 F로 쏘아 올려요`);save();renderUI()}
ACT.fwbox=o=>[['폭죽을 쏘아 올린다',()=>fireUp()],[`폭죽을 하나 가져간다 · 은화 ${FWP}닢`,()=>fwBuy(1)],[`폭죽을 다섯 개 가져간다 · 은화 ${FWP*5}닢`,()=>fwBuy(5)],['살펴본다',tell(o.n,`여기서 쏘는 건 공짜. 가져가려면 하나에 은화 ${FWP}닢이라고 적혀 있다.`)]];
function fwUse(){if(P.hold?.k!=='fwork'||!playable())return;if(G.room!=='st')return toast('마을에 내려서 쏠 수 있어요');if(Date.now()-fwAt<600)return;add('fwork',-1);if(!G.items.fwork){P.hold=null;log('마지막 폭죽을 쏘아 올렸다!')}else log(`폭죽을 쏘아 올렸다! ${G.items.fwork}개 남았다.`);fireUp();save();renderUI()}
