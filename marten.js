/* ===== 흰담비 펫 ===== 머리와 목과 몸이 하나로 이어진 길쭉한 하얀 몸, 새까만 큰 눈, 산호색 귀, 끝으로 갈수록 분홍빛이 도는 통통한 꼬리
   그늘은 옅은 하늘색으로 넣는다 */
const MT={w:'#fffafa',s:'#e6e6f4',b:'#b7c4e2',p:'#ffe1df',P:'#f9bdbb',Q:'#f3a3a6',l:'#9a6a7c',e:'#2a2430',n:'#d88a92'},MTL={line:MT.l};
/* 꼬리: 마디 P=[x, y, 굵기]를 따라 칠하고, 끝으로 갈수록 하양에서 분홍으로 섞는다 */
function mtTail(z,P){const n=P.length-1,X=P.map(q=>q[0]),Y=P.map(q=>q[1]);for(let y=Math.floor(Math.min(...Y)-7);y<Math.max(...Y)+7;y++)for(let x=Math.floor(Math.min(...X)-7);x<Math.max(...X)+7;x++){let u=-1,sh=0;
  for(let i=0;i<n;i++){const [a,b,r]=P[i],[c,d,s]=P[i+1],dx=c-a,dy=d-b,k=clamp(((x+.5-a)*dx+(y+.5-b)*dy)/(dx*dx+dy*dy||1),0,1),ex=x+.5-a-dx*k,ey=y+.5-b-dy*k,R_=r+(s-r)*k;if(ex*ex+ey*ey<=R_*R_){u=(i+k)/n;sh=(ey*.7-ex*.35)/R_}}
  if(u<0)continue;const v=u+((x+y)%2?.035:-.035);z.d(x,y,1,1,v>.8?sh>.5?MT.Q:MT.P:v>.64?sh>.55?MT.P:MT.p:u<.2||sh>.5?u<.32?MT.b:MT.s:MT.w)}}
/* 크기: 밑그림의 자리와 굵기를 발끝(ZX, ZY)을 기준으로 MK배로 줄여 찍는다. 얼굴은 줄이면 뭉개져서 mtFace에서 따로 찍는다 */
const MK=.74,mX=x=>ZX+(x-ZX)*MK,mY=y=>ZY+(y-ZY)*MK,mtS=z=>({g:z.g,e:(x,y,a,b,c,o)=>z.e(mX(x),mY(y),a*MK,b*MK,c,o),c:(x,y,a,u,v,b,c,o)=>z.c(mX(x),mY(y),a*MK,mX(u),mY(v),b*MK,c,o),d:z.d}),mtT=(z,P)=>mtTail(z,P.map(q=>[mX(q[0]),mY(q[1]),q[2]*MK]));
/* 옆얼굴(오른쪽을 본다): 둥근 머리에 짧은 주둥이가 앞으로 나온다. 귀와 팔다리와 꼬리는 몸과 한 덩어리로 칠해서 바깥에만 테두리가 생기고, 겹치는 곳은 옅은 그늘로만 나눈다 */
const mtHead=(z,x,y)=>{x=ZX+(Math.round(mX(x))-ZX)/MK;y=ZY+(Math.round(mY(y))-ZY)/MK;const F={flat:1},O={on:1,flat:1};z.e(x+3.6,y-6.6,3.3,3.3,MT.w,F);z.e(x+4.2,y-6.8,1.8,1.8,MT.P,O);z.e(x-4.8,y-6.6,3.9,3.9,MT.w,F);z.e(x,y,8.4,7.9,MT.w,F);z.c(x+4,y+1.8,5,x+8.6,y+3,2.9,MT.w,F);
  // 앞쪽 귀는 머리에서 그대로 솟는다: 안쪽만 산호색
  z.e(x-4.6,y-6.2,2.4,2.5,MT.P,O);z.e(x-4.4,y-5.8,1.5,1.7,MT.Q,O)};
function mtFace(z,X,Y,eye){const E=MT.e,x=Math.round(mX(X)),y=Math.round(mY(Y));zHd=[x-.5,y,7,6];zE1=[x+1,y-1];
  z.d(x,y+3,3,1,'#ffd0cf',1);
  if(eye===1)z.d(x+1,y+1,3,1,E);
  else if(eye===2){for(let j=0;j<5;j++)z.d(x+3-Math.abs(j-2),y-2+j,1,1,E)} // 기뻐서 꼭 감은 눈: > 모양
  else{z.d(x+1,y-2,2,5,E);z.d(x,y-1,4,3,E);z.d(x+2,y-1,1,1,'#ffffff')}
  z.d(x+8,y+1,1,1,'#c06a78');z.d(x+6,y+3,1,1,MT.n)}
ZF.marten=(z0,p,f,eye)=>{const z=mtS(z0),G=ZY,O={on:1,flat:1},F={flat:1},w=zWag(f),W=MT.w,S='#d9dcef',B='#c6cfe8';
  if(p==='sit'){const br=f%2?.5:0,x=ZX+3,y=Math.round(G-21+br);
    z.g(()=>{mtT(z,[[ZX-5,G-3.4,2.8],[ZX-12.6,G-3.2,3],[ZX-18.2,G-7.4,3.7],[ZX-18.8+w*.5,G-14,4.6],[ZX-16+w,G-19.6,4.4]]);
      // 먼 쪽 손과 발은 그늘 색
      z.c(x+2,G-10.6,2.2,x+5.6,G-8.4+br,1.8,B,F);z.c(ZX+2,G-2.4,2.2,ZX+7.4,G-1.7,1.7,B,F);
      z.e(ZX-2.4,G-6.6,8,6.6,W,F);z.c(ZX-1,G-7.6,6.2,x-.6,y+6,6,W,F);z.c(x-.6,y+6,6,x+.6,y+2,6.6,W,F);mtHead(z,x,y);
      z.c(ZX-9.4,G-5,1.3,ZX-7,G-1,1.4,B,O);z.c(ZX-7.4,G-12.4,.8,x-6.4,y+8,.8,MT.s,O);
      // 가까운 쪽 허벅지와 발: 몸에서 이어지고 위쪽 둘레에만 옅은 그늘
      z.e(ZX-.2,G-5.6,5.9,5.2,B,O);z.e(ZX-1,G-4.6,5.4,4.7,W,F);z.c(ZX,G-1.9,1.9,ZX+5.4,G-1.8,1.8,W,F);z.e(ZX+6.2,G-1.5,1.5,1.2,MT.p,O);
      // 가까운 쪽 팔: 어깨에서 이어져 가슴 앞으로 모은다
      z.c(x-1.4,G-10.6+br,2.4,x+4,G-7.4+br,2,B,O);z.c(x-1.8,G-11.8+br,2.5,x+4.2,G-8.8+br,2,W,F);z.e(x+5.2,G-8.4+br,1.4,1.4,MT.p,O)},MTL);
    if(zGear&2)zMuff(z0,mX(x-1),mY(y+7.6),10,1.7,6);return mtFace(z0,x,y,eye)}
  const r=p==='walk',hop=r?[0,1.6,.6,1][f]:0,bend=r?[0,1.2,-.4,.8][f]:0,y=G-8.6-hop+(r?0:f%2*.4),q=i=>r?Math.cos((f/4+i)*TAU)*3:0,up=i=>r?Math.max(0,-Math.sin((f/4+i)*TAU))*1.8:0,hx=ZX+11,hy=Math.round(G-19.4-hop*.5+(r?0:f%2*.6));
  // 다리는 몸통 속에서부터 굵게 내려온다
  const leg=(x,i,c,t)=>{const X=ZX+x+q(i),Y=G-1.7-up(i);z.c(ZX+x,y+1,3.6,X,Y-1.2,2.1,c,F);z.c(X,Y,1.7,X+1.8,Y+.1,1.6,c,F);z.e(X+2.6,Y+.4,1.2,1.1,t,O)};
  z.g(()=>{mtT(z,r?[[ZX-10,y+.6,3.4],[ZX-18,y+.4,3],[ZX-23,y-2+w*.4,3.7],[ZX-27,y-5.6+w*.8,4.5],[ZX-30,y-9+w*1.2,4.1]]:[[ZX-10,y+1,3.4],[ZX-17.6,y+1.8,3],[ZX-23,y-2,3.7],[ZX-23+w*.5,y-9,4.7],[ZX-19.6+w,y-14.4,4.4]]);
    leg(-4.6,0,B,B);leg(9.4,.5,B,B);
    z.e(ZX-7,y-.6,7.2,6.6,W,F);z.c(ZX-6,y,5.6,ZX+3,y+.4-bend,5,W,F);z.c(ZX+3,y+.4-bend,5,ZX+7.6,y-.4,5.6,W,F);z.c(ZX+7.6,y-.6,5.8,hx+.4,hy+3,6.2,W,F);mtHead(z,hx,hy);
    // 배 밑, 목 뒤, 등의 옅은 색
    z.c(ZX-4,y+4.6,1,ZX+3,y+4.6-bend,.9,S,O);leg(-9,.5,W,MT.p);leg(6,0,W,MT.p);z.c(hx-5.8,hy+7,.9,ZX+3,y-3.6-bend,.8,MT.s,O);z.c(ZX-9,y-5.6,1,ZX-4,y-6,.9,MT.p,O)},MTL);
  if(zGear&2)zMuff(z0,mX(hx-1),mY(hy+7.8),10,1.7,6);mtFace(z0,hx,hy,eye)};
ZQH.marten=[.16,-1.02,.86];Object.assign(ZHD,{marten:[4]});Object.assign(ZPER,{marten:80});Object.assign(ZHOP,{marten:2});
Object.assign(ZK,{marten:['흰담비',[0,3],0,130,'눈처럼 하얀 털에 꼬리 끝만 분홍빛인 멋쟁이. 간식 냄새만 나면 두 손을 모으고 기다린다.','squeak']});
