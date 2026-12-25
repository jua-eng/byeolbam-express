/* ===== 벚꽃마을: 눈꽃역 다음에 서는 역. 여러 배열의 네 번째 자리(SCENES[4], VIL[4]) ===== */
const FLOWN=['벚꽃 수레','튤립 수레','수국 수레','민들레 수레','장미 수레','무지개 꽃수레'];
SPEC.push('blos');FORAGE.push(['petal','clover']);
EVENTS.push(['꽃수레','꽃을 한 송이 꽂는다','꽃잎을 하늘로 흩뿌린다','꽃잎이 바람을 타고 온 마을로 날아갔다.']);
LOOKOUT.push(['꽃잎 한 장이 창에 붙었다가 손을 흔들듯 떨어진다.','벚나무가 줄지어 서서 열차에 꽃비를 뿌린다.']);
EVPOS.push([[56,352],[184,352],[268,374],[764,350]]);
{const O=n=>OUTFITS.findIndex(q=>q.n===n),H=n=>HATS.findIndex(q=>q.n===n);VLOOK.push([{b:'long',h:2,e:2,s:0,o:O('벚꽃 드레스'),t:H('벚꽃 머리핀')},{b:'short',h:3,e:3,s:1,o:O('꿀벌 옷'),t:H('꿀벌 더듬이')},{b:'long',h:1,e:1,s:0,o:O('분홍 세라복'),t:H('벚꽃 머리띠')}])}
VTALK.push([['꽃비 쓰는 사람','“쓸어도 쓸어도 또 쌓여요. 그래서 이 일이 좋아요.”','“눈꽃마을에서 오셨죠? 거긴 하얀 게 내리고 여긴 분홍이 내려요.”'],['꿀벌 분장을 한 악사','“윙윙. 아, 이건 노래가 아니라 인사예요.”','“벚꽃 구슬은 소리를 기억해요. 들은 대로 두드려 주면 톡 떨어진답니다.”']]);
Object.assign(ITEMS,{blos:['벚꽃 구슬','벚꽃마을 특산품. 주민이 특별한 옷과 바꿔 준다'],petal:['벚꽃잎','책갈피로 쓰기 좋은 분홍 꽃잎'],clover:['네잎클로버','벚나무 아래에서 찾은 행운'],petalf:['꽃잎붕어','벚꽃마을 물고기'],koi:['비단잉어','벚꽃마을 물고기. 꽃잎을 등에 얹고 다닌다'],hwajeon:['화전','벚꽃마을 간식. 꽃을 올려 부친 떡'],cherry:['체리','꼭지가 붙은 채로 두 알'],mugw:['쑥','봄 냄새가 난다'],seed_cherry:['체리 씨앗','온실차 화분에 심는다'],seed_mugw:['쑥 씨앗','온실차 화분에 심는다']});
Object.assign(ICON,{blos:['..rppr..','.pwwppr.','pwwppppr','pwpyyppr','pppyyppr','ppppprrr','.pppprr.','..rrrr..'],petal:['........','.....pp.','..pppppp','.ppwpppp','pppwwppr','ppppppr.','.ppprr..','..rr....'],clover:['..GG.GG.','.GGGGGGG','.GGlGlGG','..GGGGG.','.GGlGlGG','.GGGGGGG','..GGDGG.','....DD..'],
  petalf:['........','..ppp..p','.pwpppp.','pkppwpp.','ppppppp.','.pwpppp.','..ppp..p','........'],koi:['........','..wwo..o','.wooww.o','wkwwoow.','wwwowww.','.owwwo.o','..oww..o','........'],hwajeon:['........','..wwww..','.wwprww.','.wpyyrw.','.wrypww.','.wwGwww.','..wwww..','........'],
  cherry:['.....G..','....GG..','...G..G.','..G...G.','.rr..rrr','rwrr.rwr','rrrr.rrr','.rr.....'],mugw:['...G....','.G.GG.G.','.GGGGGG.','..GlGG..','G.GGlG.G','.GGGGGG.','...GD...','...D....']});
ICON.seed_cherry=['.wwwwww.','.wrrrrw.','.wwwwww.','.wwGwww.','.wGwGww.','.wrwrrw.','.wwwwww.','........'];ICON.seed_mugw=['.wwwwww.','.wDDDDw.','.wwwwww.','.wGwGww.','.wwGGww.','.wwDwww.','.wwwwww.','........'];
CROPS.cherry=[5,9];CROPS.mugw=[3,5];Object.assign(SEEDP,{cherry:7,mugw:4});Object.assign(PRICE,{blos:3,petal:3,clover:5,petalf:7,koi:14,cherry:9,mugw:5,hwajeon:4});
EAT.hwajeon=[10,30,10];FOOD.push('cherry','mugw','petal','petalf');FISHES.push('petalf','koi');
Object.assign(FPOW,{petalf:[2,16,1,9],koi:[4,32,1.35,13]});FISHLOOK.petalf=[16,5.5,'#d8708f','#ffe3ec','#f7a8c0','scale'];FISHLOOK.koi=[22,5.5,'#e8743a','#ffffff','#f6efe8','dot'];
/* 새 요리: 번호가 저장되므로 뒤에 더한다 */
for(const [n,k,v,ic] of [['벚꽃차','petal,tea',[25,40,0],['..w..w..','...w..w.','pppppp..','prpprpnn','pppppp.n','ppppppnn','.pppp...','wwwwwwww']],['체리 타르트','cherry,honey',[5,55,20],['........','.rr.rr..','rwrrwrr.','nyynyynn','ynyynyyn','.nnnnnn.','wwwwwwww','........']],['쑥떡','honey,mugw',[30,35,10],['........','..DDD...','.DGGGDD.','DGlGGGGD','DGGGlGGD','DDGGGGDD','.DDDDDD.','wwwwwwww']],['꽃잎붕어 구이','petalf',[20,14,25],['........','..nnn..n','.nonoon.','nkoonoo.','noonooo.','.nonoon.','..nnn..n','wwwwwwww']],['체리 빙수','cherry,snow',[-10,55,15],['...rr...','..rwrr..','..wwww..','.wpwwpw.','wwwwwwww','bbbbbbbb','.bbbbbb.','..bbbb..']],['쑥국','mugw,salt',[45,15,15],['..w..w..','...w..w.','........','nGGlGGGn','nnnnnnnn','.nnnnnn.','..nnnn..','........']]]){
  const i=RECIPES.length;RECIPES.push([n,k,v]);ICON['dish'+i]=ic;PRICE['dish'+i]=k.includes(',')?14:10;ITEMS['dish'+i]=[n,'먹으면 '+[['온기',v[0]],['여유',v[1]],['기운',v[2]]].filter(q=>q[1]).map(q=>q[0]+(q[1]>0?' +':' ')+q[1]).join(', ')]}

/* 꽃수레: 한 번 꽂을 때마다 꽃이 는다 */
const FLOWC=[['#f7a8c0','#fff0f5'],['#e8505f','#f6cf5e'],['#7f9be0','#c8b4ec'],['#f6cf5e','#fff6c8'],['#c4324a','#f28aa0'],0];
function flowerCart(g,p,k,q,t){const r=rng(q),R=['#e8505f','#f0a050','#f6cf5e','#7fc06a','#6fa8e0','#b48ae0'];
  px(g,4,28,36,3,'#c69a63');px(g,4,28,36,1,'#e3bd86');px(g,6,31,32,8,'#a6764f');for(let x=8;x<38;x+=5)px(g,x,31,1,8,'#7a5136');px(g,6,38,32,2,'#7a5136');px(g,40,25,6,2,'#8a5c3c');
  for(const x of [13,31]){dot_(g,x,41,5,'#5b3a26');dot_(g,x,41,3,'#c69a63');px(g,x,37,1,9,'#5b3a26');px(g,x-4,41,9,1,'#5b3a26')}
  const n=Math.round(p*22);for(let i=0;i<n;i++){const row=i%3,x=7+((i*13)%31)+r()*2,y=26-row*6-r()*3-(p>=1?Math.max(0,8-Math.abs(x-22)*.5):0)+Math.sin(t/600+i)*.5,[a,b]=FLOWC[k]||[R[i%6],'#fff6c8'];px(g,x+1,y+3,1,Math.max(1,28-y-3),'#4a7a50');if(i%2)px(g,x+2,y+6,2,1,'#6fae72');px(g,x,y,3,3,a);px(g,x-1,y+1,5,1,a);px(g,x+1,y-1,1,5,a);px(g,x+1,y+1,1,1,b)}
  if(!n)px(g,8,26,28,2,'#4a3226');if(p>=1){const y=6+Math.sin(t/700)*1;for(const x of [3,40])px(g,x,y+4,1,24-y,'#8a5c3c');for(let i=0;i<13;i++){const X=3+i*3.05,Y=y+4-Math.sin(i/12*Math.PI)*6;px(g,X-1,Y,3,3,i%2?'#ffd3e0':'#f7a8c0');px(g,X,Y+1,1,1,'#fff')}}}

/* 벚꽃마을 놀이: 구슬이 울린 차례대로 두드린다 */
SPG.push({t:'echo',n:'벚꽃 구슬 울리기',o:'벚꽃 구슬 나무',d:'가지마다 소리 나는 구슬이 달린 작은 나무.',a:'구슬을 울린다',at:[566,372,36,30],sec:0,how:'구슬이 빛나며 울린 차례를 기억했다가 똑같이 두드린다. 한 번 맞힐 때마다 하나씩 길어진다.',key:'구슬을 누르거나 1, 2, 3, 4 키로 두드린다.',u:'맞힌 가락'});
const ECHO=[['#f28aa8',7],['#f6cf5e',9],['#8fd07a',12],['#8fc4f0',14]],ECX=[54,98,142,186],ECY=[66,50,50,66];
SGP.echo={
  init(){sg.seq=[R(4),R(4)];sg.pl=-.5;sg.in=0;sg.lit=[0,0,0,0];sg.w=0},
  len(){return .62-Math.min(.2,sg.r*.045)},
  step(dt){for(let i=0;i<4;i++)sg.lit[i]=Math.max(0,sg.lit[i]-dt*2.4);
    if(sg.w){if((sg.w-=dt)<=0){sg.w=0;if(sg.bad||++sg.r>=5)return sgEnd();sg.seq=[...sg.seq,R(4)];sg.pl=-.3;sg.in=0}return}
    if(sg.pl<sg.seq.length){const a=Math.floor(sg.pl/1);sg.pl+=dt/this.len();const b=Math.floor(sg.pl);if(b!==a&&b>=0&&b<sg.seq.length)this.ring(sg.seq[b])}},
  ring(i){sg.lit[i]=1;bell(hz(ECHO[i][1]),0,.1,1)},
  tap(i){if(i<0||i>3||sg.w||sg.pl<sg.seq.length)return;this.ring(i);if(sg.seq[sg.in]!==i){sg.bad=1;sg.w=1;sgBad(ECX[i],ECY[i]);return}if(++sg.in>=sg.seq.length){sg.s++;sg.w=.9;sgGood(120,60,'#ffd3e0')}},
  hit(x,y){const d=ECX.map((X,i)=>Math.hypot(x-X,y-ECY[i])),i=d.indexOf(Math.min(...d));if(d[i]<26)this.tap(i)},
  key(n){if(n)this.tap(n-1)},
  draw(g,t){px(g,0,0,240,140,'#bfe0f0');px(g,0,40,240,70,'#e6ecf2');for(let i=0;i<8;i++){const x=i*34-6;for(let j=-11;j<12;j++){const w=Math.sqrt(140-j*j);px(g,x+12-w,88+j,w*2,1,j<-3?'#ffdbe6':'#f6b8cb')}}px(g,0,98,240,42,'#a8cb90');px(g,0,98,240,2,'#c8e4ae');
    px(g,116,70,9,52,'#7a4f52');px(g,116,70,2,52,'#9a6c6c');for(let i=0;i<70;i++){const s=i<35?-1:1,q=i%35/35;px(g,120+s*q*72,72-Math.sin(q*2.2)*36+q*8,4-q*2,3,'#7a4f52')}
    for(let i=0;i<60;i++){const a=i*2.4,q=(i%10)/10;px(g,120+Math.cos(a)*(20+q*78),40-Math.sin(a)*16-q*4+Math.abs(Math.cos(a))*8,5,4,['#ffdbe6','#f9b4ca','#fff0f5'][i%3])}
    ECX.forEach((x,i)=>{const y=ECY[i],l=(sg.lit?.[i])||0,c=ECHO[i][0],R_=11+l*2;px(g,x,y-22,1,12,'#7a4f52');if(l)glow(g,x,y,40,c,.6*l);for(let j=-R_|0;j<=R_;j++){const w=Math.sqrt(R_*R_-j*j);px(g,x-w,y+j,w*2,1,l>.1?mix(c,'#ffffff',.25+l*.4):j>4?mix(c,'#5a2a4a',.25):c)}px(g,x-6,y-6,4,3,'#ffffff');px(g,x-1,y,3,3,'#fff0f5');px(g,x-3,y+1,7,1,'#fff0f5');px(g,x,y-2,1,7,'#fff0f5');g.fillStyle='#5a3a4a';g.font='8px sans-serif';g.textAlign='center';g.fillText(i+1,x,y+24)});
    if(sg.st==='play'){g.fillStyle='#5a3a4a';g.font='bold 9px "IBM Plex Sans KR",sans-serif';g.textAlign='center';g.fillText(sg.w?sg.bad?'앗, 다른 구슬!':'맞았다!':sg.pl<sg.seq.length?'잘 들어 보자':'따라서 두드리자',120,14);sg.seq.forEach((_,i)=>px(g,120-sg.seq.length*4+i*8,18,5,3,i<sg.in?'#f28aa8':'#ffffff'))}
    sgMe(g,96,136,1,t);for(let i=0;i<18;i++)px(g,(i*47+Math.sin(t/700+i)*10+t/60)%240,(i*37+t/50)%132,2,1,i%3?'#f7a8c0':'#ffffff')}};
{const S=SGP.echo,i0=S.init;S.init=()=>{sg.bad=0;i0.call(S)}}
{const base=DRAW.spec;DRAW.spec=(g,o,t)=>{if(o.k!==4)return base(g,o,t);px(g,16,8,4,22,'#7a4f52');px(g,17,8,1,22,'#9a6c6c');px(g,6,8,24,2,'#7a4f52');for(const [x,y,w] of [[4,-6,28],[1,-2,34],[4,3,28],[10,-10,16]]){px(g,x,y,w,6,'#f9b4ca');px(g,x+1,y,w-4,2,'#ffe3ec')}for(let i=0;i<9;i++)px(g,3+i*13%30,-8+i*7%14,2,1,'#fff6fa');ECHO.forEach(([c],i)=>{const x=4+i*8,y=13+Math.round(Math.sin(t/600+i)*1);px(g,x+1,9,1,4,'#7a4f52');px(g,x-1,y,5,5,c);px(g,x,y-1,3,7,c);px(g,x,y,1,1,'#fff')});px(g,9,28,18,2,'#7ea268')}}

/* 돗자리와 꽃그네 */
DRAW.mat=(g,o)=>{for(let y=0;y<26;y++)for(let x=0;x<84;x+=1){if((x<1||x>82)&&(y<1||y>24))continue;px(g,x,y,1,1,(x>>3)%2^(y>>3)%2?'#fff4f0':((x>>3)%2?'#f28a9a':'#f6b0b8'))}px(g,0,25,84,1,'#c86a7a');px(g,37,5,13,9,'#a6764f');px(g,37,5,13,2,'#c69a63');px(g,39,1,1,5,'#8a5c3c');px(g,47,1,1,5,'#8a5c3c');px(g,39,1,9,1,'#8a5c3c');px(g,41,3,3,3,'#e8505f');px(g,45,3,2,3,'#f6cf5e');px(g,55,9,7,3,'#ffffff');icon(g,'hwajeon',55,4)};
DRAW.fswing=(g,o,t)=>{const s=Math.sin(t/900)*1.5;for(const x of [0,o.w-4]){px(g,x,-6,4,50,'#8a5c3c');px(g,x,-6,1,50,'#b58258')}px(g,-2,-8,o.w+4,4,'#8a5c3c');for(const x of [10,o.w-12]){px(g,x+s,-4,1,34,'#d9cfb8');for(let y=0;y<30;y+=6)px(g,x+s-1,y,2,2,y%12?'#ffd3e0':'#6fae72')}px(g,6+s,30,o.w-12,4,'#c69a63');for(let i=0;i<16;i++){px(g,-3+i*4.2,-11+i%3,4,4,i%2?'#f9b4ca':'#ffe3ec');if(i%4===0)px(g,-1+i*4.2,-6,3,2,'#7fae62')}};
{const base=villageObjs;villageObjs=k=>{const a=base(k),O_=(t,n,d,x,y,w,h,e)=>a.push({t,n,d,x,y,w,h,k,...e});if(k===4){O_('mat','꽃구경 돗자리','벚나무 아래에 깔아 둔 분홍 돗자리. 둘이 앉을 자리가 있다.',640,352,84,26,{act:'seat',soft:1,sx:658,sy:384,ly:370,win:1,two:704});O_('fswing','꽃그네','줄에 꽃을 감아 둔 그네. 둘이 타면 천천히 흔들린다.',860,384,60,44,{act:'seat',sx:878,sy:432,ly:419,win:1,two:904})}return a}}
Object.assign(MC,{mat:'#f28a9a',fswing:'#f7a8c0'});
