/* ===== 별숲마을 버섯집 ===== 볼록한 갓, 갓 밑의 주름, 통통한 기둥 벽, 둥근 문과 창. 한 번 그려 두고 연기와 창가 불빛만 움직인다 */
const MSH={},MSPAL=[['#6e2430','#97323a','#bb4642','#d9614f','#ee8a68'],['#6b3a22','#96552a','#bd7434','#d99545','#f0bd6c'],['#3a2f68','#524488','#6d5ca8','#8d7cc6','#b3a4e2']];
function mshArt(o){const kind=o.shop?2:o.i===1?1:0,key=kind+'_'+o.w+'_'+o.h;if(MSH[key])return MSH[key];const w=o.w,h=o.h,M=8,c=mkc(w+M*2,h+M*2),g=c.getContext('2d');g.translate(M,M);const P=(x,y,a,b,q)=>px(g,x,y,a,b,q),pal=MSPAL[kind],cx=w/2,LN='#3d2630',
  EL=(x,y,a,b,f)=>{for(let j=-Math.ceil(b);j<=b;j++)for(let i=-Math.ceil(a);i<=a;i++)if((i/a)**2+(j/b)**2<=1){const q=typeof f==='function'?f(i,j):f;if(q)P(Math.round(x)+i,Math.round(y)+j,1,1,q)}},
  WC=['#a88a6c','#c9ad88','#e2cca4','#f2e2bf','#fff4d8'],top=26,G0=h-1;
  // 벽: 버섯 기둥처럼 아래가 볼록하다
  const hw=y=>{const u=(y-top)/(h-top);return Math.round(w*.355+w*.085*Math.sin(Math.min(1,u*1.05)*Math.PI*.62))};
  for(let y=top;y<h;y++){const q=hw(y)-(y>=h-2?h-y===1?3:1:0);P(cx-q-1,y,q*2+2,1,LN);for(let i=-q;i<q;i++){const u=(i+.5)/q,n=((i*13+(y>>1)*29)%17+17)%17;let t=u<-.8?2:u<-.25?4:u<.35?3:u<.74?2:1;if(t>1&&n===0)t--;if(y>h-6&&t>1)t--;P(cx+i,y,1,1,WC[t])}}
  // 결: 기둥을 따라 가늘게 흐르는 줄
  for(const [i,a,b] of [[-.52,40,48],[-.3,36,41],[.28,36,42],[.6,38,46],[.88,44,56],[-.9,46,58]]){for(let y=a;y<b;y++)P(cx+Math.round(hw(y)*i),y,1,1,WC[1])}
  // 갓 밑의 주름과 그늘
  const W=w/2+3,capB=x=>27+5.5*Math.sqrt(Math.max(0,1-(x/W)**2)),gill=x=>capB(x)+4.6*Math.sqrt(Math.max(0,1-(x/(W-5))**2));
  for(let i=-W+5;i<W-5;i++){const y0=Math.floor(capB(i)),y1=Math.round(gill(i));for(let y=y0;y<y1;y++)P(cx+i,y,1,1,Math.round(i*(1-(y-y0)*.03))%4===0?'#a07c62':y===y0+1?'#b8967a':'#d8bd98');P(cx+i,y1,1,1,LN);if(Math.abs(i)<hw(y1+2))for(let y=1;y<4;y++)P(cx+i,y1+y,1,1,y===3?'rgba(70,40,50,.16)':'rgba(70,40,50,.34)')}
  // 갓: 왼쪽 위에서 빛을 받는 반구
  const H=30,cap=(i,j)=>{const u=(i+.5)/W;if(Math.abs(u)>=1)return 0;const t=H-H*Math.pow(1-Math.abs(u)**2.25,.5)*1.02;return j>=t&&j<=capB(i)};
  for(let j=-2;j<36;j++)for(let i=-Math.ceil(W);i<W;i++){if(!cap(i,j))continue;const e=!cap(i-1,j)||!cap(i+1,j)||!cap(i,j-1)||!cap(i,j+1);if(e){P(cx+i,j,1,1,j>capB(i)-1.4&&Math.abs(i)<W-3?pal[0]:mix(pal[0],'#1a1020',.35));continue}
    const u=(i+.5)/W,v=(j-14)/19,l=-u*.62-v*.78+(((i*7+j*13)%5+5)%5-2)*.022;P(cx+i,j,1,1,pal[l>.62?4:l>.26?3:l>-.22?2:1])}
  // 갓 가장자리에 도는 밝은 선
  for(let i=-W+6;i<W-6;i++)if(cap(i,Math.floor(capB(i))-2))P(cx+i,Math.floor(capB(i))-2,1,1,i<W*.4?pal[3]:pal[2]);
  // 점: 가운데는 둥글고 가장자리로 갈수록 납작하다
  for(const [x,y,a,b] of kind===2?[[-23,9,4,3.4],[-34,20,3,4],[-3,5,4,2.4],[22,8,4.4,3.2],[35,20,3,4],[-22,24,3.4,2.6],[24,23,3.4,2.6]]:[[-15,9,5.4,4],[7,5,4.2,2.6],[23,13,4.6,4.2],[-30,20,3,4.2],[2,20,5.6,4.2],[34,24,2.2,3],[-14,25,3.2,2.2],[20,26,3,1.8]]){EL(cx+x+.6,y+1,a+.6,b+.6,(i,j)=>cap(x+i,y+1+j)?pal[1]:0);EL(cx+x,y,a,b,(i,j)=>!cap(x+i,y+j)?0:i/a*.6+j/b*.8>.62?'#d9c2a8':i/a*.6+j/b*.8<-.35?'#fffdf4':'#f6e8d2')}
  // 둥근 문
  const D=o.shop?['#24473e','#3f6b58','#5a8a72']:['#4e2f22','#8a5a38','#a97648'],dw=8,dt=h-29;for(let y=0;y<29;y++){const q=y<9?Math.round(Math.sqrt(1-((9-y)/9.4)**2)*(dw+2)):dw+2;P(cx-q-1,dt+y,q*2+2,1,LN)}
  for(let y=0;y<28;y++){const q=y<8?Math.round(Math.sqrt(1-((8-y)/8.6)**2)*(dw+1)):dw+1;P(cx-q,dt+1+y,q*2,1,y<27?'#c79a62':'#8a6242');if(y<1)continue;const k=y<9?Math.round(Math.sqrt(1-((9-y)/8.8)**2)*(dw-1)):dw-1;if(k>0){P(cx-k,dt+1+y,k*2,1,D[1]);for(const x of [-3,3])if(Math.abs(x)<k)P(cx+x-(x>0?1:0),dt+1+y,1,1,D[0]);P(cx-k,dt+1+y,1,1,D[2]);P(cx+k-1,dt+1+y,1,1,D[0])}}
  EL(cx,dt+10,3,3,LN);EL(cx,dt+10,2,2,'#ffdf9b');P(cx-1,dt+8,1,2,'#fff6d4');P(cx+3,h-13,2,3,'#f0cf7a');P(cx+3,h-13,1,1,'#fffbe0');P(cx-dw+1,h-20,4,1,'#3a3040');P(cx-dw+1,h-6,4,1,'#3a3040');
  // 디딤돌
  P(cx-11,h-2,22,3,LN);P(cx-10,h-2,20,2,'#a9a39a');P(cx-10,h-2,20,1,'#cfc9be');P(cx-3,h-2,1,2,'#8a847c');P(cx+5,h-2,1,2,'#8a847c');
  // 창문
  for(const s of [-1,1]){const X=cx+s*(o.shop?24:23),Y=h-(o.shop?25:24);
    if(o.shop){const b=8;for(let y=-10;y<=9;y++){const q=y<-3?Math.round(Math.sqrt(1-((-3-y)/7.4)**2)*b):b;P(X-q,Y+y,q*2,1,LN)}for(let y=-9;y<=8;y++){const q=y<-2?Math.round(Math.sqrt(1-((-2-y)/7.4)**2)*(b-1)):b-1;P(X-q,Y+y,q*2,1,'#c79a62');if(y>-8&&y<7&&q>1)P(X-q+1,Y+y,q*2-2,1,y<-2?'#fff0bc':'#ffdf9b')}
      const C=s<0?['#4a7a50','#6ea070','#35593c']:['#b0587a','#d9809a','#843f5a'];rowsAt(g,X-6,Y-7,['.....hh.....','...cc..cc...','..lccccccd..','.lcclccdccd.','.lc.lccd.cd.','....yyyy....','...lcccd....','...lccccd...','..lcccccd...','..lccccccd..','.lcccccccd..'].map(r=>r.padEnd(12,'.')),{h:'#6a4a38',c:C[0],l:C[1],d:C[2],y:'#f0cf7a'})}
    else{EL(X-.5,Y,8,8,LN);EL(X-.5,Y,7,7,'#b98650');EL(X-.5,Y,7,7,(i,j)=>i+j<-5?'#dcae72':0);EL(X-.5,Y,5.4,5.4,(i,j)=>j<-1?'#fff0bc':'#ffdf9b');P(X-1,Y-5,1,11,'#8a5c3c');P(X-6,Y,11,1,'#8a5c3c');P(X-4,Y-3,2,1,'#ffffff');P(X-4,Y-2,1,1,'#ffffff')}
    // 창가 꽃 상자
    const fy=Y+(o.shop?9:8);P(X-8,fy,16,5,LN);P(X-7,fy+1,14,3,'#8a5a38');P(X-7,fy+1,14,1,'#b07c4c');for(let i=0;i<7;i++){P(X-7+i*2,fy-1-(i%2),2,2+(i%2),i%2?'#5f9a55':'#7fb866');if(i%2)P(X-7+i*2,fy-3,2,2,[['#ffb3c8','#fff0a0','#ffffff'],['#fff0a0','#ff9a8a','#ffffff'],['#c8b4ff','#ffffff','#ffb3c8']][kind][i>>1])}}
  // 가게 간판: 갓 앞에 매단 나무판과 옷걸이
  if(o.shop){P(cx-12,13,24,14,LN);P(cx-11,14,22,12,'#c79a62');P(cx-11,14,22,1,'#e6c088');P(cx-11,25,22,1,'#96683e');P(cx-10,15,20,10,'#fbf0d8');rowsAt(g,cx-7,15,['......ooo......','........o......','.......o.......','.....oo.oo.....','...oo.....oo...','.oo.........oo.','.ooooooooooooo.'],{o:LN})}
  // 굴뚝
  if(!o.shop&&o.i===1){const X=cx+17,Y=-5;P(X-1,Y-1,11,3,LN);P(X,Y,9,1,'#b0a49a');P(X,Y+2,9,10,LN);P(X+1,Y+2,7,10,'#9a8a80');P(X+1,Y+2,2,10,'#b8a99c');for(const [a,b] of [[1,5],[4,8],[2,10]])P(X+a,Y+b,4,1,'#75665e');for(let i=-2;i<10;i++){const u=17+i,q=Math.round(H-H*Math.sqrt(1-Math.abs(u/W)**2.25)*1.02);for(let y=q;y<q+6;y++){const l=-(u/W)*.62-(y-14)/19*.78;if(y<9)P(cx+u,y,1,1,y===q?mix(pal[0],'#1a1020',.35):pal[l>.62?4:l>.26?3:2])}}}
  // 발치의 풀과 꼬마 버섯
  for(const [x,n] of [[6,4],[w-14,4]])for(let i=0;i<n;i++){const a=3+(i*5+x)%4;P(x+i*2,h-a,1,a,'#35593c');P(x+i*2+1,h-a+1,1,a-1,'#6ea070')}
  const mini=(x,r,q)=>{P(x-1,h-r-2,3,r+2,LN);P(x,h-r-1,1,r+1,'#fff0d8');EL(x,h-r-3,r+1.4,r*.8+.8,(i,j)=>j<=1?LN:0);EL(x,h-r-3,r+.4,r*.8,(i,j)=>j<=0?i<0?q[3]:q[2]:0);P(x-1,h-r-4,1,1,'#fff6e8');if(r>2)P(x+1,h-r-3,1,1,'#fff6e8')};mini(3,3,MSPAL[kind?0:1]);mini(w-3,2,MSPAL[kind?0:1]);if(kind!==2)mini(w-8,3,MSPAL[kind?0:1]);
  c.M=M;return MSH[key]=c}
{const base=DRAW.house;DRAW.house=(g,o,t)=>{if(o.k!==3)return base(g,o,t);const c=mshArt(o);g.drawImage(c,-c.M,-c.M);if(!o.shop&&o.i===1)for(let i=0;i<3;i++){const s=(t/2700+i/3)%1,r=2+Math.round(s*3);g.globalAlpha=.55*(1-s);ovl(g,Math.round(o.w/2+21+Math.sin(s*5+i)*2+s*4),Math.round(-8-s*18),r,r,'#ffffff');g.globalAlpha=1}}}
