/* ===== 흰담비 펫 ===== 머리와 목과 몸이 하나로 이어진 길쭉한 하얀 몸, 새까만 큰 눈, 산호색 귀, 끝으로 갈수록 분홍빛이 도는 통통한 꼬리
   그늘은 옅은 하늘색으로 넣는다 */
const MT={w:'#fffafa',s:'#e6e6f4',b:'#b7c4e2',p:'#ffe1df',P:'#f9bdbb',Q:'#f3a3a6',l:'#9a6a7c',e:'#2a2430',n:'#d88a92'},MTL={line:MT.l};
/* 꼬리: 마디 P=[x, y, 굵기]를 따라 칠하고, 끝으로 갈수록 하양에서 분홍으로 섞는다 */
function mtTail(z,P){z.g(()=>{const n=P.length-1,X=P.map(q=>q[0]),Y=P.map(q=>q[1]);for(let y=Math.floor(Math.min(...Y)-7);y<Math.max(...Y)+7;y++)for(let x=Math.floor(Math.min(...X)-7);x<Math.max(...X)+7;x++){let u=-1,sh=0;
  for(let i=0;i<n;i++){const [a,b,r]=P[i],[c,d,s]=P[i+1],dx=c-a,dy=d-b,k=clamp(((x+.5-a)*dx+(y+.5-b)*dy)/(dx*dx+dy*dy||1),0,1),ex=x+.5-a-dx*k,ey=y+.5-b-dy*k,R_=r+(s-r)*k;if(ex*ex+ey*ey<=R_*R_){u=(i+k)/n;sh=(ey*.7-ex*.35)/R_}}
  if(u<0)continue;const v=u+((x+y)%2?.035:-.035);z.d(x,y,1,1,v>.8?sh>.5?MT.Q:MT.P:v>.64?sh>.55?MT.P:MT.p:u<.2||sh>.5?u<.32?MT.b:MT.s:MT.w)}},MTL)}
function mtEars(z,x,y){for(const s of [-1,1])z.g(()=>{z.e(x+.5+s*8.2,y-5.8,3.3,3.3,MT.w,{flat:1});z.e(x+.5+s*8.4,y-5.6,1.9,2,MT.Q,{flat:1})},MTL)}
function mtFace(z,x,y,eye){const E=MT.e;zHd=[x+.5,y-1,9,8.4];zE1=[x-7,y-1];
  for(const s of [-1,1]){const X=s<0?x-7:x+4;z.d(X+(s<0?-1:2),y+4,3,2,'#ffd0cf',1);
    if(eye===1){z.d(X,y+1,4,1,E);z.d(s<0?X-1:X+4,y,1,1,E)}
    else if(eye===2)for(let j=0;j<5;j++){const k=2-Math.abs(j-2);z.d(s<0?X+k:X+2-k,y-1+j,2,1,E)}
    else{z.d(X+1,y-2,2,1,E);z.d(X,y-1,4,3,E);z.d(X+1,y+2,2,1,E);z.d(X+1,y-1,1,1,'#ffffff');z.d(X+2,y+1,1,1,'#6d6178')}}
  z.d(x-1,y+3,3,1,MT.n);z.d(x,y+4,1,1,'#f0c4c6')}
ZF.marten=(z,p,f,eye)=>{const G=ZY,O={on:1,flat:1},F={flat:1},w=zWag(f),W=MT.w;
  if(p==='sit'){const br=f%2?.5:0,x=ZX+2,y=Math.round(G-22+br);
    mtTail(z,[[ZX-5,G-3.4,2.4],[ZX-12,G-3.6,2.8],[ZX-17,G-8,3.6],[ZX-17.4+w*.5,G-14.5,4.6],[ZX-14.6+w,G-20,4.4]]);
        mtEars(z,x,y);z.g(()=>{z.e(x+.5,y+.4,8.8,9.2,W,F);z.c(x+.5,y+2,7.6,x+.5,G-9,7.4,W,F);z.e(x+.5,G-6.2,9.4,6.2,W,F);
      // 하늘색 그늘은 등 쪽과 배 아래
      z.c(x-8.4,G-9,1.2,x-7.6,G-3,1.6,MT.b,O);z.c(x-6.8,y+8,.8,x-7.6,G-9,1,MT.s,O);z.e(x+.5,G-.6,5,1.1,MT.s,O);z.d(x-3,y-7,7,1,'#ffffff',1)},MTL);
    // 뒷발과 가슴 앞에 모은 두 손
    for(const s of [-1,1]){z.g(()=>{z.e(x+.5+s*5.4,G-1.7,3.3,1.7,W,F);z.e(x+.5+s*6.4,G-1.4,1.6,1.1,MT.p,O)},MTL);z.g(()=>{z.c(x+.5+s*5,G-11.6+br,1.6,x+.5+s*3,G-8.8+br,1.7,W,F);z.e(x+.5+s*2.8,G-8.2+br,1.5,1.1,MT.p,O)},MTL)}
    if(zGear&2)zMuff(z,x,y+8,13,1.9,7.4);return mtFace(z,x,y,eye)}
  const r=p==='walk',hop=r?[0,1.6,.6,1][f]:0,bend=r?[0,1.2,-.4,.8][f]:0,y=G-8.6-hop+(r?0:f%2*.4),q=i=>r?Math.cos((f/4+i)*TAU)*3.2:0,up=i=>r?Math.max(0,-Math.sin((f/4+i)*TAU))*2:0,hx=ZX+11,hy=Math.round(G-20.4-hop*.5+(r?0:f%2*.6));
  mtTail(z,r?[[ZX-13,y+1,2.2],[ZX-18.4,y+.6,2.6],[ZX-23,y-2+w*.4,3.6],[ZX-27,y-5.6+w*.8,4.5],[ZX-30,y-9+w*1.2,4.1]]:[[ZX-12,y+1.4,2.2],[ZX-18,y+2,2.7],[ZX-23,y-2,3.6],[ZX-23+w*.5,y-9,4.7],[ZX-19.6+w,y-14.4,4.4]]);
  const leg=(x,i,c,t)=>{const X=ZX+x+q(i),Y=G-1.5-up(i);z.c(ZX+x,y+2,2.3,X,Y-1,1.7,c,F);z.e(X+.9,Y,2.6,1.5,c,F);z.e(X+2.2,Y+.3,1.3,1,t,O)};
  z.g(()=>{leg(-5,0,MT.b,MT.b);leg(10,.5,MT.b,MT.b)},MTL);
  mtEars(z,hx,hy);z.g(()=>{z.e(ZX-7,y-.6,7.2,6.6,W,F);z.c(ZX-6,y,5.4,ZX+3,y+.6-bend,4.7,W,F);z.c(ZX+3,y+.6-bend,4.7,ZX+9,y-.4,5.6,W,F);z.c(ZX+9,y-.6,5.8,hx+.5,hy+3,7,W,F);z.e(hx+.5,hy+.4,8.8,9.2,W,F);leg(-9,.5,W,MT.p);leg(7,0,W,MT.p);
    // 배와 엉덩이, 목 뒤의 옅은 그늘
    z.c(ZX-4,y+4.6,1.1,ZX+3,y+4.6-bend,1,MT.b,O);z.c(ZX-13,y-2,1,ZX-12.4,y+3,1.4,MT.s,O);z.c(hx-6.4,hy+7,1,ZX+3,y-3.4-bend,.9,MT.s,O);z.c(ZX-9,y-5.6,1,ZX-4,y-6,.9,MT.p,O)},MTL);
  if(zGear&2)zMuff(z,hx-.5,hy+8,13.6,1.9,7.4);mtFace(z,hx,hy,eye)};
ZQH.marten=[0,-.9,.86];Object.assign(ZHD,{marten:[4]});Object.assign(ZPER,{marten:80});Object.assign(ZHOP,{marten:2});
Object.assign(ZK,{marten:['흰담비',3,0,130,'눈처럼 하얀 털에 꼬리 끝만 분홍빛인 숲의 멋쟁이. 간식 냄새만 나면 두 손을 모으고 기다린다.','squeak']});
