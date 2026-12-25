/* ===== 새 반려동물 ===== 물개, 물범, 수달 / 버섯, 고슴도치, 라쿤 / 판다, 까치, 카피바라, 아기 코끼리 / 까마귀, 호랑이, 아기 호랑이 / 알파카, 사슴, 래서판다
   그림은 zooart.js의 붓(zPad)과 네 발 틀(zQuad), 머리 틀(zHead)을 그대로 쓴다. 틀에 안 맞는 몸은 ZF에 따로 그린다 */
/* 둥근 귀 한 쌍 */
const zRound=(w,dy,r,c,inn,ri=r*.55)=>(z,x,y)=>{for(const s of w){z.e(x+s,y+dy,r,r,c);z.e(x+s,y+dy+r*.2,ri,ri,inn)}};
const TGC='#f4a24e',TGK='#4a3038',TGW='#fff6e8',PDK='#3b3747',RPK='#4e2c30',RPC='#cf6632',ELC='#a9b8d2';
/* 호랑이 줄무늬: 어른과 새끼가 함께 쓴다. k는 크기 */
const tgFace=k=>(z,x,y)=>{const K=TGK;z.e(x-5.6*k,y+4.4*k,4.6*k,3.6*k,TGW,{on:1});z.e(x+8.4*k,y+4.2*k,3.8*k,3.6*k,TGW,{on:1});z.e(x-2*k,y-2.6*k,1.9*k,1.2*k,TGW,{on:1});z.e(x+6.4*k,y-2.6*k,1.9*k,1.2*k,TGW,{on:1});
  // 이마 줄무늬
  const w=Math.max(2,Math.round(5*k));z.d(x+2*k-w/2+.5,y-8.4*k,w,1,K,1);z.d(x+2*k-w/2+1.5,y-6.4*k,Math.max(1,w-2),1,K,1);z.d(x+2*k,y-8.4*k,1,Math.round(4*k),K,1);
  for(const j of [0,3*k]){z.d(x-11*k,y-1.4*k+j,Math.round(3.4*k),1,K,1);z.d(x+9.6*k,y-1.4*k+j,Math.round(3*k),1,K,1)}};
const tgTail=(r,L,sit)=>(z,x,y,f,p)=>{const w=zWag(f)*r*.6;z.g(()=>{const P=p==='sit'?[[x+1,y],[x-L*.55,y-r*.2],[x-L*.86,y-L*.32+w*.4],[x-L*.8+w,y-L*.72]]:[[x+r,y+1],[x-L*.4,y+1],[x-L*.76,y-L*.26],[x-L*.72+w,y-L*.8]];for(let i=1;i<4;i++)z.c(...P[i-1],r,...P[i],r,TGC);for(const [i,u] of [[1,.7],[2,.45],[3,.15],[3,.62]]){const [a,b]=P[i-1],[c,d]=P[i];z.e(a+(c-a)*u,b+(d-b)*u,r*.62+.4,r*.62+.4,TGK,{on:1,flat:1})}z.e(P[3][0],P[3][1],r,r,TGK)})};
Object.assign(ZS,{
panda:{bl:23,br:15,lg:10,lr:5.8,hr:[16,13.6],c:'#fbf9f4',b:'#ffffff',lc:PDK,paw:PDK,mz:[7,5.2],mc:'#ffffff',ey:3,nw:4,cheek:1,st:6.4,amb:1,hx:0,hy:3,sy:3,ex:[-5.4,8],eyy:1,ec:'#0f0c16',
  ear(z,x,y){for(const s of [-11,12])z.e(x+s,y-10.4,5.2,5.2,PDK)},
  face(z,x,y){z.e(x-4.6,y+1.4,4.4,5,PDK,{on:1,rot:.5,flat:1});z.e(x+10,y+1.4,4,5,PDK,{on:1,rot:-.5,flat:1})},
  top(z,x,y,f,eye){if(eye)for(const e of [-5.4,8]){const Y=Math.round(y+1);z.d(x+e,Y,4,1,'#ffffff');if(eye===2){z.d(x+e-1,Y+1,1,1,'#ffffff');z.d(x+e+4,Y+1,1,1,'#ffffff')}}},
  mark(z,q,p){if(p==='sit')z.c(q.cx-9,q.cy-5,5,q.cx+7,q.cy-2,5,PDK,{on:1});else z.c(ZX+11,q.by-14,5.4,ZX+12.5,q.by+12,5.8,PDK,{on:1})},
  tail(z,x,y,f,p){z.g(()=>z.e(p==='sit'?x-7:x,p==='sit'?y-4:y-1,4,3.6,'#fbf9f4'))}},
tiger:{bl:19,br:10,lg:10,lr:3.4,hr:[13,11],c:TGC,b:TGW,paw:TGW,mz:[5.8,4.4],mc:TGW,ey:3,nw:3,nc:'#e07a86',cheek:0,chest:1,amb:1,st:6,ex:[-4.4,7],ec:'#3a2a18',hy:2,sy:1,
  ear:zRound([-9,9.6],-8.6,4.2,TGC,'#ffd2c4'),face:tgFace(1.12),tail:tgTail(2.5,21),
  mark(z,q,p){if(p==='sit'){for(const [a,b,w] of [[-9,-13,6],[-10,-9,7],[-10,-5,6]])z.c(q.X+a,q.G+b,.9,q.X+a+w,q.G+b-1.6,.6,TGK,{on:1,flat:1})}else for(const [i,h] of [[-14,8],[-8,10],[-2,9],[4,10],[10,7]])z.c(ZX+i,q.by-10,1.2,ZX+i-1.4,q.by-10+h,.5,TGK,{on:1,flat:1})}},
cub:{bl:8.6,br:5.6,lg:4.4,lr:2,hr:[9.4,7.8],c:TGC,b:TGW,paw:TGW,mz:[3.9,2.8],mc:TGW,ey:3,nw:2,nc:'#e07a86',ex:[-4,4.4],eyy:.2,ec:'#3a2a18',
  ear:zRound([-6.6,6.8],-6.2,3.2,TGC,'#ffd2c4'),face:tgFace(.8),tail:tgTail(1.5,10),
  mark(z,q,p){if(p==='sit'){for(const j of [0,3])z.d(q.X-6,q.G-8+j,4,1,TGK,1)}else for(const i of [-6,-2,2])z.d(ZX+i,q.by-6,1,4,TGK,1)}},
redp:{bl:8.8,br:5.2,lg:4.2,lr:1.8,hr:[8.8,7],c:RPC,b:RPK,lc:RPK,paw:RPK,mz:[3.6,2.5],mc:'#fff6ea',ey:2,nw:2,ex:[-3.4,4.6],ec:'#241218',
  ear(z,x,y){for(const s of [-6.4,6.6]){z.p([[x+s-3.4,y-2.6],[x+s+(s<0?-1.4:1.4)-1.6,y-9.4],[x+s+(s<0?-1.4:1.4)+1.6,y-9.4],[x+s+3.4,y-2.6]],'#fff6ea');z.p([[x+s-1.7,y-3],[x+s+(s<0?-1:1),y-7.6],[x+s+1.7,y-3]],RPK)}},
  face(z,x,y){z.e(x-5.6,y+3.6,3.6,2.8,'#fff6ea',{on:1});z.e(x+8,y+3.4,2.8,2.8,'#fff6ea',{on:1});z.d(x-4,y-4,3,1,'#fff6ea',1);z.d(x-3,y-3,1,1,'#fff6ea',1);z.d(x+4,y-4,3,1,'#fff6ea',1);z.d(x+5,y-3,1,1,'#fff6ea',1);z.d(x-3,y+2,1,3,'#a8482a',1);z.d(x+6,y+2,1,3,'#a8482a',1)},
  // 고리 무늬 꼬리
  tail(z,x,y,f,p){const w=zWag(f)*.8,P=p==='sit'?[[x+2,y],[x-6,y-1.6],[x-9.6+w,y-7.4]]:[[x+2,y+1.6],[x-5,y+1.2],[x-12,y-2.6+w]];z.g(()=>{z.c(...P[0],2,...P[1],3,RPC);z.c(...P[1],3,...P[2],3.1,RPC);for(const u of [.1,.7]){const a=P[1][0]+(P[2][0]-P[1][0])*u,b=P[1][1]+(P[2][1]-P[1][1])*u;if(p==='sit'&&u>.5)z.d(a-4,b,8,2,'#f3b27c',1);else z.d(a-1,b-4,2,8,'#f3b27c',1)}z.e(P[2][0]-1,P[2][1]-(p==='sit'?1.6:.4),2.2,2,RPK,{on:1})})}},
raccoon:{bl:8.8,br:5.6,lg:4,lr:1.7,hr:[8.8,7],c:'#9c9dac',b:'#d6d6e0',lc:'#6d6c7e',paw:'#34303e',mz:[3.6,2.5],mc:'#ffffff',ey:2,nw:2,ex:[-3.4,4.6],eyy:.4,ec:'#0f0c14',
  ear(z,x,y){for(const s of [-6.2,6.4]){z.e(x+s,y-5.6,2.9,3,'#f3f3f8');z.e(x+s,y-5.2,1.6,1.8,'#6d6c7e')}},
  // 까만 눈가 복면과 그 둘레의 하얀 털, 이마의 까만 줄
  face(z,x,y){const K='#4b4658',W='#ffffff';z.e(x-5,y-1.4,5,2.2,W,{on:1,flat:1,rot:-.12});z.e(x+7.6,y-1.4,3.8,2.2,W,{on:1,flat:1,rot:.12});z.e(x-6,y+4.6,5,2.4,W,{on:1});z.e(x+8,y+4.4,3.4,2.4,W,{on:1});z.e(x-3.8,y+1.4,4,2.2,K,{on:1,rot:-.3,flat:1});z.e(x+6.8,y+1.4,3.4,2.2,K,{on:1,rot:.3,flat:1});z.d(x+1,y-6,2,5,K,1)},
  top(z,x,y,f,eye){const e2=[-3.4,4.6];if(!eye)for(const e of e2){z.d(x+e-1,Math.round(y-.6),1,3,'#8d88a0');z.d(x+e,Math.round(y-.6),1,1,'#ffffff')}else for(const e of e2){const Y=Math.round(y+.4);z.d(x+e,Y,2,1,'#ffffff');if(eye===2){z.d(x+e-1,Y+1,1,1,'#ffffff');z.d(x+e+2,Y+1,1,1,'#ffffff')}}},
  // 까만 고리가 있는 통통한 꼬리
  tail(z,x,y,f,p){const w=zWag(f)*.8,P=p==='sit'?[[x+2,y],[x-6,y-1.8],[x-9+w,y-8.6]]:[[x+2,y+1.4],[x-5,y+.4],[x-11.6,y-4+w]],K='#34303e';z.g(()=>{z.c(...P[0],2,...P[1],3.2,'#a9aab8');z.c(...P[1],3.2,...P[2],3.1,'#a9aab8');const [a,b]=P[1],[c,d]=P[2];if(p==='sit')for(const u of [.12,.56])z.d(a+(c-a)*u-5,b+(d-b)*u-1,10,2,K,1);else for(const u of [-.1,.5])z.d(a+(c-a)*u-1,b+(d-b)*u-5,2,10,K,1);z.e(c-(p==='sit'?0:1.2),d-(p==='sit'?2:.6),2.8,1.9,K,{on:1})})}},
eleph:{bl:11.8,br:9.4,lg:5.4,lr:3.3,hr:[10.4,9.4],c:ELC,b:'#c6d2e6',paw:'#8e9cba',ey:3,ec:'#2a2a44',hy:1,hx:1,sy:1,
  // 귀는 관자놀이에서 뻗어 나와 머리와 한 덩어리로 이어진다. 머리와 귀 사이는 테두리 없이 접힌 그늘만 둔다
  head(z,S,x,y,eye,f){const [rx,ry]=S.hr,w=f%2*.6,D='#8494b6',I='#f0b6c6';x=Math.round(x);y=Math.round(y);zHd=[x,y,rx,ry];if(zGear&2)zMuff(z,x-1,y+ry*.9,rx*1.4,ry*.27,rx);
    z.g(()=>{for(const [s,k] of [[-1,1],[1,.8]]){const X=v=>x+s*v*k+(s>0?2:0);z.p([[X(6),y-6],[X(12),y-7.4],[X(16+w),y-5],[X(18.4+w),y],[X(16.6+w),y+6.4],[X(12),y+9.4],[X(7),y+5]],ELC);z.c(X(12.6+w),y-3.6,3.6,X(14.6+w),y+1,3.8,ELC);z.c(X(14.4+w),y+1,3.8,X(11.4),y+5.4,3.8,ELC);z.p([[X(9.6),y-4.6],[X(13.4+w),y-4.4],[X(15.8+w),y],[X(14.2+w),y+5],[X(11.2),y+6.8],[X(9),y+3]],I);z.p([[X(10.4),y-3.4],[X(12.6+w),y-2.8],[X(13.6+w),y],[X(12),y+3.4]],'#f8ccd6')}
      z.e(x,y,rx,ry,ELC);z.e(x-3,y-4.6,5,3,'#bfcce2',{on:1});for(const [j,i] of [[-4,0],[-2,.6],[0,.8],[2,.6],[4,0]])z.d(x-rx+.6-i,y+j,1,2,D,1);for(const [j,i] of [[-4,0],[-2,.4],[0,.6],[2,.4],[4,0]])z.d(x+rx-1+i,y+j,1,2,D,1);
      z.e(x+1.6,y+4.6,6.4,4.4,'#b9c6de',{on:1})});
    // 얼굴 가운데에서 내려와 끝이 살짝 들리는 코
    const u=f%2*.9;z.g(()=>{z.c(x+2.6,y+2,3,x+3,y+8.6,2.7,ELC);z.c(x+3,y+8.6,2.7,x+5.6,y+13,2.3,ELC);z.c(x+5.6,y+13,2.3,x+10.4,y+12.6-u,1.9,ELC);z.c(x+10.4,y+12.6-u,1.9,x+11.6,y+10.4-u,1.7,ELC)},{line:'#66769a'});for(let i=0;i<6;i++)z.d(x-1+i,y-2,1,2,ELC);
    z.d(x+1,y+4,3,1,D);z.d(x+1,y+7,3,1,D);z.d(x+3,y+10,3,1,D);z.d(x+7,y+12,1,2,D);z.d(x+11,y+9-u,2,1,I);
    zEye(z,x-5,y-1,3,eye,S.ec);zEye(z,x+6,y-1,3,eye,S.ec);z.d(x-7,y+3,3,2,zBl);z.d(x+8,y+3,2,2,zBl);for(const [a,b,h] of [[-2,-11,2],[0,-12,3],[2,-11,2]])z.d(x+a,y+b,1,h,'#7484a4')},
  mark(z,q,p){if(p!=='sit')for(const [a,b] of [[-7,-4],[-3,-6],[-9,1]])z.d(ZX+a,q.by+b,2,1,'#98a7c6',1)},
  tail(z,x,y,f){const w=zWag(f);z.g(()=>z.c(x+1,y+1,1.2,x-4+w,y+5,1,ELC));z.d(x-6+w,y+5,2,3,'#5f6d8e')}},
deer:{bl:13.6,br:7.6,lg:12.4,lr:1.9,hr:[8.2,7],neck:3.8,c:'#c98a54',b:'#fff0d8',paw:'#5a3c34',mz:[4.4,3.2],mc:'#fbe6c8',ey:3,nw:2,ex:[-3.2,4.6],hx:-1,hy:-6.5,sy:-6,chest:1,ec:'#2c1a1c',
  // 뿔은 귀 사이에서 두 갈래로
  earB(z,x,y){z.g(()=>{for(const s of [-1,1]){const X=x+1+s*3;z.c(X,y-5,1.2,X+s*3.4,y-12,1.1,'#8a6248');z.c(X+s*3.4,y-12,1.1,X+s*2.4,y-17.4,.9,'#8a6248');z.c(X+s*2.6,y-10.4,1,X+s*7,y-13.6,.9,'#8a6248')}})},
  ear(z,x,y){for(const s of [-1,1]){z.e(x+s*8.8,y-4.2,4.2,2.2,'#c98a54',{rot:s*-.42});z.e(x+s*8.8,y-4,2.4,1.1,'#ffd8c4',{rot:s*-.42})}},
  face(z,x,y){z.e(x+1.6,y-5.6,3,1.6,'#b0713f',{on:1})},
  mark(z,q,p){const W='#fff0d8';if(p==='sit')for(const [a,b] of [[-6,-12],[-2,-14],[-7,-7],[-3,-9],[1,-11]])z.d(q.X+a,q.G+b,2,2,W,1);else for(const [a,b] of [[-11,-4],[-7,-6],[-3,-4],[1,-6],[-9,0],[-4,1],[4,-3]])z.d(ZX+a,q.by+b,2,2,W,1)},
  tail(z,x,y,f,p){const w=f%2;z.g(()=>{z.e(p==='sit'?x-5:x-.4,y-1-w,2.8,3,'#c98a54');z.e(p==='sit'?x-5.6:x-1,y-.2-w,1.8,2,'#ffffff')})}}
});

/* 까치와 까마귀. C: 머리와 등, 날개, 배, 꽁지 길이, 부리, 빛나는 깃 */
function zBird(z,p,f,eye,C){const G=ZY,r=p==='walk',air=r&&(f===1||f===2),Y=G-(p==='sit'?5.4:7.4)-(air?1:0),w=f%2*(r?0:.5);
  if(p!=='sit')for(const x of [0,3.4]){z.d(ZX+x,G-3-(air?1:0),1,2,'#4a4250');z.d(ZX+x,G-1-(air?1:0),3,1,'#4a4250')}
  z.g(()=>{const u=air?3:0,L=C.L;z.c(ZX-4,Y,2.2,ZX-5-L,Y+(p==='sit'?2.4:1.4)-u-w*1.4,1.5,C.t)});
  z.g(()=>{z.e(ZX,Y,7.2,5.4,C.c,{rot:-.12});z.e(ZX+2.6,Y+2.2,5,3.6,C.b,{on:1});z.e(ZX+5,Y-5.8,5.2,4.8,C.c)});
  z.g(()=>{if(air){z.c(ZX-1,Y-1,3,ZX-6,Y-8,2.4,C.w);z.c(ZX-6,Y-8,2.4,ZX-10,Y-11,1.4,C.t)}else{z.e(ZX-2.4,Y-.2,5.4,3.3,C.w,{rot:-.1});z.e(ZX-4.4,Y+1,3.2,1.8,C.t,{on:1});if(C.s)z.e(ZX+.8,Y-1.6,2.2,1.5,C.s,{on:1,flat:1})}});
  const x=ZX+5,y=Y-6+w;z.g(()=>z.p([[x+4,y-1.4],[x+8+C.k,y+1],[x+4,y+2.6]],C.k?'#5b566c':'#4a4658'));
  zEye(z,x+1,y-1,2,eye,C.e);if(!eye)z.d(x+1,y-1,1,1,'#ffffff');z.d(x-1,y+2,2,1,zBl)}
/* 아기 물범의 목도리: 기니피그처럼 얼굴 바로 뒤에서 등부터 배까지 한 바퀴 감고, 매듭 끝은 옆구리로 늘어진다. 몸 그림이 있는 칸에만 감는다 */
function zWrap(z,x){const G=ZY,D='#b02238',on=(a,b)=>z.A[b*ZW+a],R=[];for(let y=G-22;y<G;y++){const v=(y-(G-9))/8,X=Math.round(x-12+v*v*2.4+(v>0?v*1.6:0));if(on(X+1,y)&&on(X+2,y))R.push([X,y])}
  if(!R.length)return;const [t,b]=[R[0][1],R.at(-1)[1]],k=G-7;z.g(()=>z.c(x-11,k,1.2,x-14,k+2,1.3,ZRED));z.g(()=>z.e(x-15.4,k+3,1.7,1.7,ZWH),{line:'#a9a4c0'});
  z.g(()=>{for(const [X,y] of R){z.d(X,y,4,1,y<t+2?'#f0666c':y>b-3?D:ZRED);if((y-t)%4===3)z.d(X+1,y,2,1,D)}})}
/* 알파카: 몸과 목과 얼굴이 한 덩어리 솜뭉치라 사이에 선이 없다. 둘레만 몽글몽글하고 속에는 털결을 조금 둔다. R이면 등에 탈 때의 자세 */
function zAlp(z,p,f,eye,R=0){const G=ZY,r=p==='walk',W='#fffcf6',S='#ece2de',N='#dccfcd',LN='#8d7674',F={flat:1},sit=p==='sit',L=R?4:0,by=Math.round(G-(sit?8.6:14.6)-(r?[0,.8,0,.8][f]:0)),hx=ZX+10+L,hy=Math.round(by-(sit?16:15)+(r?[0,.6,0,.6][f]:f%2*.5)),lg=(x,q,c)=>{const a=r?Math.cos((f/4+q)*TAU)*3.4:0,u=r?Math.max(0,-Math.sin((f/4+q)*TAU))*2.4:0;z.c(x,by+4,3,x+a,G-3-u,2.4,c,F);z.e(x+a+.4,G-1.6-u,2.9,1.7,c===W?'#d9b99a':'#bf9f84',F)};
  // 귀: 머리 양옆으로 쫑긋
  z.g(()=>{for(const s of [-1,1]){z.e(hx+1+s*8,hy-5.6,3.6,2.1,W,{flat:1,rot:s*-.55});z.e(hx+1+s*8.2,hy-5.6,2.1,1,'#ffb9c0',{flat:1,rot:s*-.55})}},{line:LN});
  if(!sit)z.g(()=>{lg(ZX-6-L*.6,.5,S);lg(ZX+9+L*.4,0,S)},{line:LN});
  z.g(()=>{if(sit){z.e(ZX+8,G-1.6,3.4,1.7,'#d9b99a',F);z.e(ZX-1,G-1.6,3.4,1.7,'#d9b99a',F)}else{lg(ZX-10-L*.6,0,W);lg(ZX+5+L*.4,.5,W)}
    const w=13+L*.6;z.e(ZX-1.4,by,w,8,W,F);for(let i=0;i<13;i++){const a=i/13*TAU;z.e(ZX-1.4+Math.cos(a)*(w-1.6),by+Math.sin(a)*5.6,3.3,3.3,W,F)}z.e(ZX-w-3.4,by-3+(f%2)*.5,3.2,3,W,F);
    // 목과 머리
    const nx=ZX+7+L*.8;z.c(nx,by-2,6.4,hx,hy+4,5.6,W,F);for(let i=0;i<4;i++){const u=i/3,X=nx+(hx-nx)*u,Y=by-3+(hy+5-by+3)*u;z.e(X-5.4+u*.4,Y,2.6,2.7,W,F);z.e(X+5.6-u*.6,Y+1.6,2.5,2.7,W,F)}
    z.e(hx+1,hy,7.6,6.2,W,F);z.e(hx-5.4,hy+2.2,2.8,2.8,W,F);z.e(hx+7.4,hy+2.2,2.6,2.8,W,F);for(const [a,b,q] of [[-4.6,-4.4,3.1],[-.6,-6.8,3.3],[3.6,-6.6,3.1],[6.6,-4,2.9]])z.e(hx+a,hy+b,q,q,W,F);
    // 아래쪽 그늘과 털결
    for(const [a,b,q] of [[-10,6,4],[-3,7,5],[5,6.4,4]])z.d(ZX+a,by+b,q,1,S,1);
    for(const [a,b] of [[-11,-2],[-5,-5],[-4,1],[-9,4],[2,-2],[3,4]]){z.d(ZX+a,by+b,1,1,N,1);z.d(ZX+a+1,by+b+1,2,1,N,1);z.d(ZX+a+3,by+b,1,1,N,1)}
    for(const [a,b] of [[-3,10],[2,12]]){z.d(hx+a,hy+b,1,1,N,1);z.d(hx+a+1,hy+b+1,2,1,N,1);z.d(hx+a+3,hy+b,1,1,N,1)}},{line:LN});
  zHd=[hx,hy,7.2,6.2];if(zGear&2)zMuff(z,hx,hy+8,13,1.7,7);
  // 앞머리 결, 눈, 볼, 코와 입
  z.d(hx-3,hy-4,1,1,N);z.d(hx-2,hy-3,2,1,N);z.d(hx,hy-4,2,1,N);z.d(hx+2,hy-3,2,1,N);z.d(hx+4,hy-4,1,1,N);
  zEye(z,hx-3,hy-1,2,eye,'#2a2028');zEye(z,hx+4,hy-1,2,eye,'#2a2028');z.d(hx-5,hy+2,3,2,'#ffc0c4');z.d(hx+5,hy+2,3,2,'#ffc0c4');z.d(hx,hy+1,3,1,'#6a4a48');z.d(hx+1,hy+2,1,1,'#6a4a48');z.d(hx,hy+3,1,1,'#b08a84');z.d(hx+2,hy+3,1,1,'#b08a84')}
/* 카피바라: 옆모습. 목이 굵어 몸과 머리가 한 덩어리로 이어지고, 뭉툭한 주둥이만 갈색이다. 짧은 털은 밝은 획으로 */
function zCapy(z,p,f,eye){const G=ZY,C='#dca24a',H='#efc274',D='#bf8138',M='#9c6a44',MD='#7d5136',K='#3a241e',FT='#6e4632',FD='#54342a',W='#fdf0cf',LN='#4e3024',F={flat:1},O={on:1,flat:1},sit=p==='sit',r=p==='walk',i=f|0,
    bob=r?Math.abs(Math.sin(f/2*Math.PI))*.9:0,br=!r&&i%2?.5:0,hx=ZX+(sit?-4:1),hy=Math.round(G-(sit?26:20)-bob+(r?0:br)),
    foot=(x,y,c)=>{z.e(x+.8,y,2.7,1.5,c,F);z.d(x+2,y-.6,2,2,c)},
    leg=(x,q,c,ft,y0)=>{const v=(f/4+q)*TAU,a=r?Math.cos(v)*2.6:0,u=r?Math.max(0,-Math.sin(v))*2:0;z.c(x,y0,3,x+a,G-3.2-u,1.9,c,F);z.c(x+a,G-3.4-u,1.8,x+a,G-2-u,1.6,ft,F);foot(x+a,G-1.4-u,ft)};
  const by=G-12.6-bob+br;
  if(sit)z.g(()=>{z.c(ZX+6.4,G-14,2.8,ZX+8,G-3,1.9,D,F);foot(ZX+8,G-1.4,FD)},{line:LN});else z.g(()=>{leg(ZX-8,.5,D,FD,by+4);leg(ZX+9,.25,D,FD,by+4)},{line:LN});
  z.g(()=>{
    // 귀는 머리 뒤쪽 위에 작게
    z.e(hx+6,hy-7.6,2.3,2.4,M,F);z.e(hx+6.4,hy-7,1.1,1.2,K,F);
    if(sit){z.e(ZX-6,G-9.6,10.6,9.4,C);z.c(ZX-5,G-12,8.6,ZX+3,G-20,6.6,C,F);z.c(ZX+3,G-20,6.4,hx+8,hy+1,6,C,F);
      z.c(ZX-8,G-18,2,ZX-2,G-24.6,1.6,H,O)}
    else{z.e(ZX-3,by,15,9,C);z.e(ZX-9.6,by+.6,8.4,9,C);z.c(ZX+3,by-1,8,ZX+7,by-3,7,C,F);z.c(ZX+6,by-3,7,hx+9,hy+1,6,C,F);
      z.c(ZX-11,by-7,1.5,ZX+1,by-7.6,1.5,H,O)}
    // 머리: 이마에서 코까지 거의 곧고 앞은 뭉툭하다
    z.e(hx+8.6,hy-.6,6.6,6.2,C,F);z.p([[hx+7,hy-6.8],[hx+18,hy-4.8],[hx+20.4,hy-2.8],[hx+20.6,hy+2.6],[hx+18.4,hy+5],[hx+8,hy+5.8]],C);
    z.c(hx+8,hy-5.6,1,hx+13,hy-4.8,.8,H,O);
    // 갈색 주둥이
    z.p([[hx+14,hy-5.8],[hx+22,hy-5.4],[hx+22,hy+6],[hx+17,hy+5.6],[hx+15.4,hy+1]],M,{on:1});z.c(hx+15.6,hy-4,.8,hx+18,hy-3.6,.8,'#b5845a',O);
    if(sit){// 허벅지와 앞다리
      z.c(ZX+3.4,G-15,3.4,ZX+4.6,G-3.4,2.1,C,F);z.c(ZX+4.6,G-3.6,1.9,ZX+4.6,G-2,1.7,FT,F);foot(ZX+4.6,G-1.4,FT);z.e(ZX-3.4,G-1.4,4,1.5,FT,F);z.d(ZX-1,G-2,3,2,FT)}
    else{z.c(ZX-6,by+7.4,1.4,ZX+4,by+7.4,1.4,D,O);leg(ZX-12,0,C,FT,by+3);leg(ZX+5,.75,C,FT,by+3)}},{line:LN});
  const L=(x,y,w,c)=>z.d(x,y,w,1,c,1);
  if(sit){// 허벅지 선
    for(const [a,b] of [[-3,-12],[-1,-11],[0,-10],[1,-9],[1,-8],[1,-7],[0,-6],[-1,-5]])L(ZX+a,G+b,1,D);
    for(const [a,b] of [[-11,-12],[-8,-15],[-3,-19]]){L(ZX+a,G+b,1,W);L(ZX+a-1,G+b+1,1,W)}for(const [a,b] of [[-12,-7],[-7,-9],[1,-17]])L(ZX+a,G+b,2,H);
    for(const j of [0,1,2,3])L(ZX+2,G-7+j,1,D)}
  else{const b0=Math.round(by);for(const [a,b] of [[-13,-2],[-9,-4],[-10,2],[-2,-3],[1,-1]])L(ZX+a,b0+b,3,W);for(const [a,b] of [[-6,-1],[4,-5],[-1,3]])L(ZX+a,b0+b,2,H)}
  // 턱 밑 그늘, 콧구멍, 웃는 입
  for(const [a,b] of [[9,6],[10,6],[11,6],[12,6]])L(hx+a,hy+b,1,D);
  z.d(hx+18,hy-3,2,1,K);z.d(hx+19,hy-2,1,1,K);z.d(hx+19,hy+2,1,1,K);z.d(hx+16,hy+3,3,1,K);z.d(hx+15,hy+2,1,1,K);
  zHd=[hx+9,hy,7,7];
  // 느긋한 눈. 눈꺼풀이 반쯤 내려와 있다
  const ex=hx+11,ey=hy-3;zE1=[ex,ey];if(eye===1)z.d(ex-1,ey+1,4,1,K);else if(eye===2){z.d(ex-1,ey+1,1,1,K);z.d(ex,ey,2,1,K);z.d(ex+2,ey+1,1,1,K)}else{z.d(ex-1,ey-1,4,1,D);z.d(ex,ey,2,3,K);z.d(ex,ey,1,1,'#ffffff')}
  z.d(ex-2,ey+4,3,1,'#f0906a');
  // 목도리는 굵은 목을 비스듬히 감고, 두 가닥이 가슴 쪽으로 늘어진다
  if(zGear&2){const [a,b,c,d]=sit?[hx+1.6,hy+4.6,hx+12.4,hy+8.4]:[hx+1.4,hy-1.6,hx+11.4,hy+8.4],mx=a+(c-a)*.72,my=b+(d-b)*.72;
    z.g(()=>{z.c(mx-1,my,1.2,mx-3,my+5,1.3,ZRED);z.c(mx+1,my,1.2,mx+2,my+5.6,1.3,ZRED)});for(const [u,v] of [[-3.2,6.4],[2.4,7]])z.g(()=>z.e(mx+u,my+v,1.9,1.9,ZWH),{line:'#a9a4c0'});
    z.g(()=>z.c(a,b,1.8,c,d,1.8,ZRED))}}
Object.assign(ZF,{
capy(z,p,f,eye){zCapy(z,p,f,eye)},
alpaca(z,p,f,eye){zAlp(z,p,f,eye)},
/* 물개: 꼬리에서 머리까지 한 줄로 매끈하게 이어진다. 등에는 물기 어린 빛, 배는 밝은 색 */
seal(z,p,f,eye){const G=ZY,r=p==='walk',b=r?[0,1.4,2,.6][f]:0,c='#6f6a86',h='#8f8aa8',H='#b9b5cc',d='#534e68',w='#d4cfdd',F={flat:1},O={flat:1,on:1},up=p==='sit'?2:0,fl=r?[0,2,3,1][f]:0,n=r?0:f%2*.5,X=ZX+8,Y=Math.round(G-19.4-b-up+n);
  z.g(()=>{z.c(ZX-14,G-3-b*.4,2,ZX-20,G-6.4-b-up*.6,1.7,d);z.c(ZX-14,G-2.4-b*.4,1.9,ZX-20.6,G-2-b*.3,1.5,d)});
  z.g(()=>{z.c(ZX+7,G-7-b,2.4,ZX+11.6+fl*.6,G-1.6,1.6,d);z.e(ZX+13+fl*.6,G-1.1,2.6,1.1,d)});
  z.g(()=>{const P=[[ZX-14,G-3-b*.4,2.6],[ZX-6,G-6-b,5.8],[ZX+1,G-8.4-b,6.6],[ZX+6,G-13-b-up*.6,5.6],[X,Y,7]];
    for(let i=1;i<P.length;i++)z.c(...P[i-1],...P[i],c,F);
    // 배와 가슴
    z.c(ZX+7.4,G-14-b-up*.6,2.6,ZX+6,G-6-b,4,w,O);z.c(ZX+5,G-4-b,2.6,ZX-6,G-1.4-b,1.6,mix(w,c,.45),O);
    // 등의 빛
    z.c(ZX-11,G-5.6-b*.6,.9,ZX-4,G-10.4-b,1.3,h,O);z.c(ZX-4,G-10.4-b,1.3,ZX+.6,G-14.6-b-up*.5,1.2,h,O);z.d(ZX-6,G-10-b,3,1,H,1);z.d(ZX-2,G-12-b,1,1,H,1);
    z.e(X-1.6,Y-4.2,4.6,2,h,O);z.d(X-4,Y-5,3,1,H,1);z.d(X,Y-5,1,1,H,1)});
  // 앞지느러미
  z.g(()=>{z.c(ZX+2.6,G-8-b,2.6,ZX+.6+fl,G-2,1.8,d);z.e(ZX+2+fl,G-1.3,3.8,1.3,d);z.d(ZX+1,G-8-b,1,3,c,1)});z.d(ZX+3+fl,G-2,1,1,c);z.d(ZX+1+fl,G-2,1,1,c);
  zHd=[X,Y,7.4,6.8];if(zGear&2)zMuff(z,X-1.6,Y+7,12,1.8,7);
  // 귀 하나, 주둥이, 큰 눈
  z.d(X-5,Y,2,1,d);z.d(X-5,Y+1,1,2,d);z.g(()=>{z.e(X+1.4,Y+3.4,3,2.5,w,F);z.e(X+4.2,Y+3.4,2.8,2.5,w,F)},{bare:1});
  zEye(z,X-2,Y-2,2,eye,'#14101c');zEye(z,X+5,Y-2,2,eye,'#14101c');z.d(X+2,Y+1,3,1,'#2a2434');z.d(X+3,Y+2,1,1,'#2a2434');z.d(X+3,Y+3,1,1,'#7d7590');z.d(X+2,Y+4,1,1,'#7d7590');z.d(X+4,Y+4,1,1,'#7d7590');for(const [a,q] of [[0,3],[6,3]])z.d(X+a,Y+q,1,1,'#8a829c');z.d(X-4,Y+2,2,1,zBl);z.d(X+6,Y+2,1,1,zBl)},
/* 아기 물범: 새하얀 찹쌀떡. 목도 어깨도 없이 둥글고, 눈은 멀찍이 떨어진 까만 점 */
sealp(z,p,f,eye){const G=ZY,r=p==='walk',q=r?[0,1,1.6,.4][f]:f%2*.5,u=r?[0,1.2,1.8,.6][f]:0,W='#ffffff',S='#f1e8e8',LN='#a8928f',F={flat:1},O={flat:1,on:1},y=G-8.6-u*.5;
  z.g(()=>{const t=p==='sit'?1.4+f%2*.8:u*.6;z.c(ZX-11,G-3.4,2,ZX-16,G-5.6-t,1.6,W,F);z.c(ZX-11,G-3,2,ZX-16.6,G-2.2,1.5,W,F);z.d(ZX-15,G-3,2,1,S,1)},{line:LN});
  z.g(()=>{z.e(ZX-3,G-6.6-u*.3,11,6.6+u*.3,W,F);z.e(ZX+3,y,10.4,8.6-q*.3,W,F);z.c(ZX-9,G-4,3.6,ZX-2,G-8-u*.4,6.6,W,F);z.e(ZX,G-.4,13,1.5,S,O);z.d(ZX-9,G-3,4,1,S,1)},{line:LN});
  // 배 옆에 붙은 짧은 앞지느러미
  z.g(()=>z.c(ZX-2.6,G-3.4,1.5,ZX-4.6-(r?f%2:0),G-1.6,1.3,W,F),{line:LN});z.d(ZX-3,G-5,3,1,W);
  const x=ZX+4,Y=Math.round(y-.8+q*.4);zE1=[x-4,Y];if(zGear&2)zWrap(z,x);
  for(const a of [-5,5]){if(eye===1)z.d(x+a-1,Y+1,3,1,'#2a2028');else if(eye===2){z.d(x+a-1,Y+1,1,1,'#2a2028');z.d(x+a,Y,1,1,'#2a2028');z.d(x+a+1,Y+1,1,1,'#2a2028')}else{z.d(x+a,Y-1,2,3,'#1f1820');z.d(x+a,Y-1,1,1,'#ffffff')}}
  z.d(x-3,Y-4,1,1,'#cbb8b4');z.d(x+4,Y-4,1,1,'#cbb8b4');
  // 코와 ω 입
  z.d(x,Y+1,3,1,'#5e4c50');z.d(x-1,Y+2,2,1,'#b9a5a4');z.d(x+2,Y+2,2,1,'#b9a5a4');z.d(x+1,Y+2,1,1,'#5e4c50');z.d(x,Y+3,1,1,'#d6c6c4');z.d(x+2,Y+3,1,1,'#d6c6c4');
  z.d(x-7,Y+2,3,2,'#ffc6ca');z.d(x+6,Y+2,2,2,'#ffc6ca')},
otter(z,p,f,eye){const G=ZY,r=p==='walk',c='#94664a',d='#73493a',b='#ecd6b8',H={c,b,hr:[6.6,5.6],mz:[4,2.8],mc:b,ey:2,nw:2,ex:[-2.4,4],cheek:1,ec:'#1f1418',ear(z,x,y){for(const s of [-5.6,5.8])z.e(x+s,y-3.6,1.6,1.6,d)}};
  if(p==='sit'){const w=zWag(f);z.g(()=>{z.c(ZX-3,G-2.6,2.6,ZX-10,G-2,2,c);z.c(ZX-10,G-2,2,ZX-14,G-3.4-w,1.3,c)});
    z.g(()=>{z.e(ZX+2.4,G-1.2,3.4,1.3,d);z.e(ZX-1,G-5.6,5.6,5.4,c);z.c(ZX,G-7,5,ZX+1.4,G-11,4,c);z.e(ZX+2.8,G-7,3,5,b,{on:1})});zHead(z,H,ZX+2,G-16+(f%2?.5:0),eye,f);
    // 조개를 두 손에 꼭 쥔다
    z.g(()=>{z.e(ZX+5,G-7.6-f%2*.6,2.8,2.2,'#ffb8a8');z.d(ZX+4,G-9-f%2*.6,1,3,'#e88a80',1);z.d(ZX+6,G-9-f%2*.6,1,3,'#e88a80',1)});z.d(ZX+2,G-8-f%2*.6,2,2,d);z.d(ZX+7,G-7-f%2*.6,1,2,d);return}
  const y=G-6.2-(r?[0,.8,0,.8][f]:0),q=i=>r?Math.cos((f/4+i)*TAU)*2.2:0,w=zWag(f)*.8;z.g(()=>{z.c(ZX-8,y+1,2.6,ZX-15,y+1.6,1.9,c);z.c(ZX-15,y+1.6,1.9,ZX-20,y-.6+w,1.1,c)});
  z.g(()=>{for(const [x,i] of [[-5,0],[6,.5]])z.c(ZX+x,y+2,1.7,ZX+x+1+q(i),G-1.2,1.4,mix(d,'#2a1838',.2))});
  z.g(()=>{z.e(ZX-1,y,10,4.6,c);z.e(ZX-6,y-.2,5,4.8,c);z.e(ZX+1,y+3.2,7,1.7,b,{on:1});for(const [x,i] of [[-7.4,.5],[4,0]]){z.c(ZX+x,y+2,1.9,ZX+x+1+q(i),G-1.6,1.5,c);z.e(ZX+x+1.6+q(i),G-1.1,2,1.1,d)}});
  zHead(z,H,ZX+9,y-5+(r?0:f%2*.5),eye,f)},
mush(z,p,f,eye){const G=ZY,r=p==='walk',air=r&&(f===1||f===2),s=p==='sit'?1:0,q=r?(air?-.6:.6):f%2*.5,c='#e8564e',b='#fff3df',Y=G-(air?1:0);
  z.g(()=>{for(const x of [-3,3.4])z.e(ZX+x+(air?-1:0),Y-1.1,2.4,1.2,'#e0b98e')});
  z.g(()=>{z.e(ZX,Y-5.6+s*.4,7,5.2-s*.4,b);z.c(ZX,Y-8+s,5.8,ZX,Y-10+s,5.4,b)});
  // 갓은 얼굴 위로 얹는다
  const y=Y-13.6+s+q;z.g(()=>{z.e(ZX,y+1,11,2.4,c);for(let i=0;i<=16;i++){const a=i/16;z.e(ZX,y-a*5,11-a*a*4,2.2+a*1.4,c)}
    z.e(ZX-6,y-2,2.1,1.8,'#fffaf0',{on:1,flat:1});z.e(ZX+1.4,y-5,2.7,1.9,'#fffaf0',{on:1,flat:1});z.e(ZX+7.6,y-1,1.7,1.5,'#fffaf0',{on:1,flat:1});z.d(ZX-3,y-8,2,1,'#fffaf0',1);z.d(ZX,y+1,2,1,'#fffaf0',1)});
  const e=Math.round(Y-8+s);zEye(z,ZX-3,e,2,eye,'#4a2c34');zEye(z,ZX+4,e,2,eye,'#4a2c34');z.d(ZX,e+2,1,1,'#b8605c');z.d(ZX+1,e+3,2,1,'#b8605c');z.d(ZX+3,e+2,1,1,'#b8605c');z.d(ZX-5,e+3,2,1,zBl);z.d(ZX+5,e+3,2,1,zBl)},
hedge(z,p,f,eye){const G=ZY,r=p==='walk',b=r?f%2*.6:f%2*.3,y=G-6-b,c='#86654f',d='#5b4238',w='#fdebd0';
  z.g(()=>{for(const [x,q] of [[-5,0],[-1,.5],[4,0],[7,.5]])z.e(ZX+x+(r?Math.cos((f/4+q)*TAU)*1.4:0),G-1,1.7,1.1,'#e0a994')});
  // 가시 둥지: 뾰족한 둘레와 안쪽 결
  z.g(()=>{const cx=ZX-2.4,cy=y+.6;for(let i=0;i<9;i++){const a=Math.PI*(.96+i*.105);z.p([[cx+Math.cos(a-.2)*7,cy+Math.sin(a-.2)*6],[cx+Math.cos(a)*11,cy+Math.sin(a)*10],[cx+Math.cos(a+.2)*7,cy+Math.sin(a+.2)*6]],c)}z.e(cx,cy-.6,8.2,7,c);z.e(cx,cy+3,8.2,2.6,c);for(const [a,j] of [[-9,-1],[-6,-5],[-5,-1],[-2,-6],[-2,-3],[-8,2],[-4,2],[1,-5]])z.d(ZX+a,y+j,1,2,'#c9a585',1)});
  if(zGear&2)zNeck(z,[[ZX-1,y-3],[ZX-1.6,y+1],[ZX+.4,y+5],[ZX+4,y+5.8]],1.3,[ZX-4,y+4]);
  // 동그란 얼굴과 뾰족 코
  z.g(()=>{z.e(ZX+.6,y-2.4,1.9,1.9,'#e8bc9c');z.e(ZX+5,y+1,5.4,4.8,w);z.c(ZX+7,y+2.4,2.4,ZX+11,y+2.6,1,w)});
  const x=ZX+3,e=Math.round(y);zEye(z,x,e,2,eye);zEye(z,x+5,e,2,eye);z.d(ZX+11,e+2,2,1,'#3a2a34');z.d(ZX+11,e+1,1,1,'#3a2a34');z.d(x-1,e+3,2,1,zBl);z.d(x+4,e+3,2,1,zBl);z.d(ZX+8,e+4,2,1,'#b8806c')},
magpie(z,p,f,eye){zBird(z,p,f,eye,{c:'#34324a',b:'#ffffff',w:'#3f6fb8',t:'#2b3a6a',s:'#ffffff',L:11,k:0,e:'#0d0b14'})},
crow(z,p,f,eye){zBird(z,p,f,eye,{c:'#3b3950',b:'#464460',w:'#4a4866',t:'#2f2d42',s:0,L:5,k:1,e:'#0d0b14'})}
});
Object.assign(ZGR,{sealp:[[4.6,-6,8.8]],mush:[[2.4,-11.4,8.4],[3.2,5.4,10,.9]],hedge:[[-1.6,-5.6,7.6]],magpie:[[-1,-4,7.6],[-2,5,8.4,1]],crow:[[-1,-4,7.6],[-2,5,8.4,1]]});
Object.assign(ZQH,{panda:[.06,-.82,1],tiger:[.1,-.82,.94],cub:[.1,-.82,.94],eleph:[.1,-.9,.9],alpaca:[.06,-1.24,.96],deer:[.12,-.84,.9],capy:[-.1,-.9,1],seal:[.06,-.86,.94],sealp:[.06,-.86,.94],otter:[.06,-.86,.94],raccoon:[.08,-.84,.92],redp:[.08,-.84,.92]});

/* ---------- 종류와 우는 소리 ---------- */
Object.assign(ZSND,{arf:()=>{zoTone('sawtooth',420,300,.13,0,.12,24);zoTone('sawtooth',440,290,.16,.2,.12,24)},kak:()=>{for(const a of [0,.11,.22])zoTone('square',980,760,.07,a,.05,60)},caw:()=>{zoTone('sawtooth',560,400,.22,0,.09,45);zoTone('sawtooth',540,360,.28,.3,.09,45)},roar:()=>zoTone('sawtooth',190,95,.65,0,.17,26),mrow:()=>{zoTone('triangle',420,560,.12,0,.14,20);zoTone('triangle',560,340,.24,.11,.13,20)},toot:()=>{zoTone('sawtooth',330,620,.16,0,.1);zoTone('sawtooth',620,560,.34,.15,.1,9)},hum:()=>{zoTone('sine',330,420,.2,0,.15);zoTone('sine',420,300,.34,.18,.14,6)},pop:()=>{zoTone('sine',420,980,.07,0,.14);zoTone('sine',620,1400,.08,.13,.11)}});
Object.assign(ZK,{
  redp:['래서판다',0,0,140,'놀라면 두 발로 벌떡 서서 만세를 한다. 본인은 무서워 보이는 줄 안다.','squeak'],alpaca:['알파카',0,2,220,'온몸이 이불이다. 추운 날엔 다들 슬쩍 옆에 와서 선다.','hum'],deer:['사슴',0,2,230,'눈밭에 발자국을 또박또박 찍으며 걷는다. 뿔에 눈이 쌓여도 모른다.','hum'],
  crow:['까마귀',1,0,80,'사람 얼굴을 절대 잊지 않는다. 친해지면 반짝이는 걸 선물로 물어 온다.','caw'],tiger:['호랑이',1,2,280,'옛이야기에서 막 걸어 나왔다. 곶감 이야기만 나오면 귀가 눕는다.','roar'],cub:['아기 호랑이',1,0,150,'어흥 하고 울어 보지만 아직은 아흥이다. 제 꼬리를 쫓다가 자주 구른다.','mrow'],
  seal:['물개',2,1,170,'앞지느러미로 손뼉을 짝짝 친다. 공만 보면 코에 올리고 싶어 한다.','arf'],sealp:['물범',2,0,120,'새하얀 찹쌀떡 같은 아기 물범. 배로 통통 튀면서 부지런히 따라온다.','arf'],otter:['수달',2,0,120,'제일 아끼는 조개를 늘 두 손에 쥐고 다닌다. 잘 때는 손을 잡아 줘야 한다.','squeak'],
  mush:['버섯',3,0,90,'반딧불이를 구경하러 나왔다가 그대로 따라왔다. 비 오는 날 조금 자란다.','pop'],hedge:['고슴도치',3,0,80,'가시를 눕히면 생각보다 부드럽다. 부끄러우면 밤송이가 된다.','squeak'],raccoon:['라쿤',3,0,110,'까만 복면을 쓴 숲의 장난꾸러기. 솜사탕을 물에 씻었다가 한참을 찾은 적이 있다.','grunt'],
  panda:['판다',4,3,300,'나보다 훨씬 큰 솜뭉치. 하루의 절반은 먹고 나머지 절반은 구른다.','grunt'],magpie:['까치',4,0,70,'아침에 울면 반가운 손님이 온다. 꽁지가 길어서 돌아설 때 조심한다.','kak'],capy:['카피바라',4,1,150,'무슨 일이 있어도 괜찮다는 얼굴이다. 온천에 들어가면 나올 생각을 안 한다.','hum'],eleph:['아기 코끼리',4,1,200,'코를 어디에 써야 할지 아직 연습 중이다. 귀를 팔랑이면 바람이 솔솔 분다.','toot']});
Object.assign(ZHD,{panda:[12],tiger:[9],cub:[5],redp:[5],raccoon:[5],capy:[6],eleph:[7],alpaca:[11],deer:[7],seal:[8],sealp:[4],otter:[3],mush:[0],hedge:[-1],magpie:[5],crow:[5]});
Object.assign(ZPER,{panda:155,tiger:130,cub:85,redp:90,raccoon:88,capy:110,eleph:120,alpaca:125,deer:120,seal:120,sealp:105,otter:80,mush:100,hedge:75,magpie:90,crow:95});
Object.assign(ZHOP,{mush:7,magpie:5,crow:5,sealp:2,seal:2});
Object.assign(ZMT,{panda:[1.3,34,4],tiger:[1.7,24,4],alpaca:[1.45,21,7],deer:[1.7,24,5]});
/* 목이 긴 동물은 태울 때 몸을 조금 늘이고 고개를 앞으로 빼서, 탄 사람 얼굴을 가리지 않는다 */
ZF.alpacaR=(z,p,f,eye)=>zAlp(z,p,f,eye,1);ZS.deerR={...ZS.deer,bl:16,hx:3.6};ZQH.alpacaR=ZQH.alpaca;ZQH.deerR=ZQH.deer;
