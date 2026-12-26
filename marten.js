/* ===== 담비 펫 ===== 노란목도리담비. 밤색 두건을 쓴 듯한 얼굴, 샛노란 목덜미, 길고 날렵한 몸과 몸만큼 긴 꼬리
   머리는 한 칸씩 찍은 좌우 대칭이라 왼쪽 절반과 가운데 줄만 적는다 */
const MTN={l:'#3c2320',k:'#7d5040',K:'#a47052',p:'#f2a99a',w:'#fff5e0',s:'#f3dcb4',e:'#2c1c20',b:'#ffb3a6',m:'#8a5a4c'},MTG='#eda63c',MTY='#ffd55e',MTD='#553329',
MTH=['..lll.....','.lkKkl....','lkKppkllll','lkpppkKKKK','lkkpkKKKKK','.lkkKKKKkk','.lkkkkkkkk','.lkkwwwkkk','.lkwwwwwkk','lkwwwwwwkk','lwwwwwwwwk','lwwwwwwwww','lwwwwwwwww','lwbbwwwwee','lwbbwwwwwe','.lwwwwwmwm','.llswwwwmw','...llsssss','.....lllll'];
function mtHead(z,x,y,eye){x=Math.round(x);y=Math.round(y);zHd=[x,y,9,7.6];if(zGear&2)zMuff(z,x-1,y+7.6,13,1.9,7.4);
  MTH.forEach((r,j)=>{for(let i=0;i<19;i++){const c=r[i>9?18-i:i];if(c!=='.')z.d(x-9+i,y-10+j,1,1,MTN[c])}});
  // 맑고 큰 눈
  zE1=[x-5,y-1];for(const s of [0,1]){const X=s?x+4:x-5;if(eye===1)z.d(s?X-1:X,y+1,3,1,MTN.e);else if(eye===2){const a=s?X-2:X-1;z.d(a,y+1,1,1,MTN.e);z.d(a+1,y,3,1,MTN.e);z.d(a+4,y+1,1,1,MTN.e)}else{const a=s?X-1:X;z.d(a,y-2,3,4,MTN.e);z.d(a+1,y-1,1,1,'#ffffff');z.d(a+2,y+1,1,1,'#8c5f58')}}}
ZF.marten=(z,p,f,eye)=>{const G=ZY,r=p==='walk',O={on:1,flat:1},far='#432823',w=zWag(f);
  // 꼬리: 가운데가 통통하고 끝으로 갈수록 짙다
  const tail=P=>z.g(()=>{for(let i=1;i<P.length;i++)z.c(...P[i-1],...P[i],i<2?'#8a5638':MTD);const [a,b]=[P[1],P[2]];z.c(a[0],a[1]-1.2,.7,b[0]-.4,b[1]-1.4,.7,'#8c5c46',O)});
  if(p==='sit'){const br=f%2?.5:0,x=ZX+3,y=G-19.4+br;tail([[ZX-4,G-3.4,2.2],[ZX-11,G-3,3.1],[ZX-15.6,G-8,3.3],[ZX-14+w*.7,G-14.6,2.2],[ZX-11.6+w,G-17.4,1]]);
    z.g(()=>{z.e(ZX+4.6,G-1.3,3,1.4,far);z.e(ZX-1.6,G-6,6.4,5.8,MTG);z.c(ZX-1,G-8,5.4,x-.4,G-13,5,MTG);
      z.c(x+1.6,G-14,4,x+1.8,G-7.6,3,MTY,O);z.e(ZX-3.4,G-10,2,1.1,'#ffcb74',{on:1,flat:1,rot:-.9});
      z.e(ZX-2.4,G-1.4,3.4,1.5,MTD)});
    // 가슴 앞에 모은 두 손
    z.g(()=>{z.e(x+.6,G-6.4+br,1.5,1.4,MTD);z.e(x+3.6,G-6.4+br,1.5,1.4,MTD)});for(const j of [0,1])z.d(x-2-j*0,G-9+j,1,1,'#c47f2a',1);
    for(const [a,b] of [[-5,-6],[-4,-4],[-3,-3]])z.d(ZX+a+4,G+b,1,1,'#c47f2a',1);
    return mtHead(z,x,y,eye)}
  const hop=r?[0,1.6,.6,1][f]:0,bend=r?[0,1.4,-.6,.8][f]:0,y=G-8.2-hop+(r?0:f%2*.4),q=i=>r?Math.cos((f/4+i)*TAU)*3.4:0,up=i=>r?Math.max(0,-Math.sin((f/4+i)*TAU))*2:0;
  tail(r?[[ZX-10,y,2.2],[ZX-14.6,y-1,3],[ZX-19.4,y-2.4+w*.7,3.2],[ZX-24,y-3+w*1.2,2],[ZX-26,y-3+w*1.4,1]]:[[ZX-10,y,2.2],[ZX-16,y+.6,3],[ZX-21.4,y-3.4,3.2],[ZX-22.6+w*.6,y-10,2.2],[ZX-20.8+w,y-13.4,1]]);
  const leg=(x,i,c)=>{const X=ZX+x+q(i),Y=G-1.3-up(i);z.c(ZX+x,y+2,2,X,Y-1,1.4,c);z.e(X+.9,Y,2.3,1.3,c)};
  z.g(()=>{leg(-6,0,far);leg(8,.5,far)});
  z.g(()=>{z.e(ZX-7,y-.2,5.4,5,MTG);z.c(ZX-7,y-.2,4.7,ZX+1,y-bend,4.5,MTG);z.c(ZX+1,y-bend,4.5,ZX+7,y-.6,4.9,MTG);
    leg(-9,.5,MTD);leg(5,0,MTD);
    // 엉덩이는 조금 짙고, 목과 가슴은 샛노랗다
    z.c(ZX-11,y-3,1.4,ZX-11.4,y+2,1.6,'#cf8430',O);z.c(ZX+7.6,y-5,3.6,ZX+9.6,y+.6,3.9,MTY);z.e(ZX+9,y+2.4,3.4,2.4,MTY);
    z.c(ZX-7,y-3.8,.7,ZX+1,y-3.6-bend,.7,'#ffcb74',O);z.d(ZX-3,y+4,6,1,'#ffdf9a',1)});
  mtHead(z,ZX+10,y-7.4+(r?[0,.6,0,.6][f]:0),eye)};
ZQH.marten=[.02,-.92,.86];Object.assign(ZHD,{marten:[4]});Object.assign(ZPER,{marten:80});Object.assign(ZHOP,{marten:2});
Object.assign(ZK,{marten:['담비',3,0,130,'밤색 두건에 노란 목도리를 두른 숲의 멋쟁이. 꿀 냄새만 나면 두 손을 모으고 기다린다.','squeak']});
