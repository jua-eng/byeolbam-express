/* ===== 새 반려동물 ===== 물개, 물범, 수달 / 버섯, 고슴도치, 너구리 / 판다, 까치, 카피바라, 아기 코끼리 / 까마귀, 호랑이, 아기 호랑이 / 알파카, 사슴, 래서판다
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
/* 솜털이 몽글몽글한 등 */
const zWool=(z,L,r,c)=>{for(const [x,y] of L)z.e(x,y,r,r*.9,c)};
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
raccoon:{bl:8.8,br:5.6,lg:4,lr:1.7,hr:[8.6,7],c:'#a78a6c',b:'#dcc7a6',lc:'#4c3a38',paw:'#4c3a38',mz:[3.6,2.5],mc:'#f4e8d2',ey:2,nw:2,ex:[-3.4,4.6],eyy:.2,ec:'#17101a',
  ear:zRound([-6,6.2],-5.6,2.8,'#6b5145','#e2c8ae',1.4),
  // 눈가의 짙은 털과 하얀 볼
  face(z,x,y){z.e(x+1.6,y-4.6,5.4,2.4,'#c3a684',{on:1});z.e(x-6,y+4.4,4.4,2.6,'#f4e8d2',{on:1});z.e(x+8.2,y+4.2,3,2.6,'#f4e8d2',{on:1});z.e(x-3.4,y+1,3.2,2.3,'#5a443e',{on:1,rot:-.35,flat:1});z.e(x+6.6,y+1,2.8,2.3,'#5a443e',{on:1,rot:.35,flat:1})},
  top(z,x,y,f,eye){if(!eye)for(const e of [-3.4,4.6])z.d(x+e,Math.round(y-.8),1,1,'#ffffff')},
  tail(z,x,y,f,p){const w=zWag(f)*.8,[a,b]=p==='sit'?[x-6.6+w,y-5]:[x-8,y-1+w];z.g(()=>{z.c(x+2,y+1,2.2,a+3,b+2,3.4,'#a78a6c');z.c(a+3,b+2,3.4,a,b,3.2,'#a78a6c');z.e(a-1.4,b-1,2.2,2.2,'#4c3a38',{on:1})})}},
capy:{bl:12.6,br:8,lg:4.2,lr:2.1,hr:[9.4,7.4],c:'#b98c60',b:'#cfa679',paw:'#6b4a3a',mz:[6.4,5],mc:'#a87c54',ey:2,nw:4,nc:'#4a3530',ny:-1,ex:[-2.6,3.4],eyy:-1.6,hy:2,
  ear(z,x,y){for(const s of [-5.6,3.2]){z.e(x+s,y-6.4,2,2,'#8c6446');z.e(x+s,y-6,1,1,'#5f4234')}},
  // 늘 졸린 듯 반쯤 내려온 눈꺼풀
  top(z,x,y,f,eye){if(!eye)for(const e of [-2.6,3.4])z.d(x+e-1,Math.round(y-2.6)-1,4,2,'#9a7150')},
  mark(z,q,p){if(p!=='sit')for(const [a,b] of [[-8,-3],[-3,-5],[-5,1],[2,-2],[-10,2]])z.d(ZX+a,q.by+b,2,1,'#9d744e',1)}},
eleph:{bl:12.6,br:9.6,lg:5.6,lr:3.2,hr:[10.6,9.6],c:ELC,b:'#c2cee2',paw:'#8e9cba',ey:3,ex:[-2.4,4.6],eyy:-1,ec:'#2a2a44',hy:2,hx:1,sy:1,
  earB(z,x,y,f){z.g(()=>z.e(x+9.6,y-3.4,4.4,6,'#97a6c4'))},
  earF(z,x,y,f){const w=f%2*.6;z.g(()=>{z.e(x-9.4-w,y-.6,6.4,8.4,ELC,{rot:-.12});z.e(x-9.6-w,y+.2,4.2,6,'#f3bcc8',{rot:-.12})})},
  // 위로 살짝 말아 올린 코와 정수리 솜털
  top(z,x,y,f){const u=f%2*.8;z.g(()=>{z.c(x+5.4,y+3.6,3,x+9,y+8,2.5,ELC);z.c(x+9,y+8,2.5,x+13.4,y+7.4-u,2,ELC);z.c(x+13.4,y+7.4-u,2,x+14.6,y+3.8-u,1.8,ELC)});z.d(x+7,y+7,2,1,'#8e9cba');z.d(x+10,y+8,1,2,'#8e9cba');z.d(x+14,y+2-u,2,1,'#f3bcc8');for(const [a,b] of [[-1,-11],[1,-12],[3,-11]])z.d(x+a,y+b,1,2,'#7484a4');z.d(x+3,y+5,2,1,zBl)},bl2:0,
  tail(z,x,y,f){const w=zWag(f);z.g(()=>z.c(x+1,y+1,1.1,x-4+w,y+5,.9,ELC));z.d(x-6+w,y+5,2,2,'#5f6d8e')}},
alpaca:{bl:14,br:9.6,lg:9,lr:2.5,hr:[7.2,6.2],neck:5.2,c:'#fbf0de',b:'#fff8ec',lc:'#f4e6d0',paw:'#b99a78',mz:[4,3],mc:'#e9cfae',ey:2,nw:2,ex:[-1.8,4],hx:-1,hy:-11.5,sy:-9,sx:0,ec:'#2c1c20',
  ear(z,x,y){for(const s of [-4.4,4.4]){z.e(x+s*1.14,y-8,1.7,4,'#fbf0de',{rot:s<0?-.3:.3});z.e(x+s*1.14,y-7.6,.8,2.4,'#f2bfb4',{rot:s<0?-.3:.3})}},
  mark(z,q,p){if(p==='sit')zWool(z,[[q.X-7,q.G-15],[q.X-1,q.G-19],[q.X+5,q.G-21],[q.X-11,q.G-9]],3.8,'#fbf0de');else zWool(z,[[ZX-13,q.by-5],[ZX-8,q.by-8.4],[ZX-2,q.by-9.4],[ZX+4,q.by-9],[ZX-14.4,q.by+1],[ZX-9,q.by+7],[ZX-2,q.by+8],[ZX+5,q.by+7.6]],4,'#fbf0de')},
  // 뽀글뽀글한 앞머리
  top(z,x,y){z.g(()=>{for(const [a,b,r] of [[-3,-5,2.8],[1,-6.8,3.2],[4.6,-5,2.6],[1,-4.4,2.6]])z.e(x+a,y+b,r,r,'#fff8ec')})},
  tail(z,x,y,f,p){z.g(()=>z.e(p==='sit'?x-6:x-2,y-1+(f%2)*.5,3.6,3.4,'#fbf0de'))}},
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
/* 물개와 물범의 몸: 엎드려서 앞지느러미로 땅을 짚는다. 걸을 때는 배로 통통 튄다 */
Object.assign(ZF,{
seal(z,p,f,eye){const G=ZY,r=p==='walk',b=r?[0,1.4,2,.6][f]:0,c='#77708a',d='#5c566e',up=p==='sit'?2:0,fl=r?[0,2,3,1][f]:0;
  z.g(()=>{z.c(ZX-13,G-3-b*.4,2.4,ZX-19,G-5-b-(p==='sit'?2:0),1.7,d);z.c(ZX-13,G-2.4-b*.4,2.2,ZX-19.4,G-1.6-b*.3,1.6,d)});
  z.g(()=>z.c(ZX+6,G-7-b,2.2,ZX+11+fl*.6,G-1.4,1.7,d));
  z.g(()=>{z.c(ZX-13,G-3.4-b*.4,3,ZX-3,G-6.4-b,6.2,c);z.c(ZX-3,G-6.4-b,6.2,ZX+5,G-12-b-up,5.6,c);z.e(ZX-4,G-6-b,8.6,5.8,c);z.e(ZX+7,G-9-b-up,3,6,'#a59db4',{on:1,rot:.25})});
  z.g(()=>{z.c(ZX+2,G-7-b,2.4,ZX+.6+fl,G-1.6,1.8,d);z.e(ZX+1.6+fl,G-1.2,3.4,1.2,d)});
  zHead(z,{c,b:'#c9c2d4',hr:[7.8,6.8],mz:[4.4,3.2],mc:'#c9c2d4',ey:3,nw:2,ex:[-3,4],eyy:-1.2,ny:.8,ec:'#14101c',ear(z,x,y){for(const s of [-7,7.4])z.e(x+s,y-1.6,1.4,1.9,d)},
    top(z,x,y){for(const j of [0,2]){z.d(x-3,y+4+j,2,1,'rgba(255,255,255,.7)');z.d(x+7,y+4+j,2,1,'rgba(255,255,255,.7)')}}},ZX+7.4,G-19-b-up+(r?0:f%2*.5),eye,f)},
sealp(z,p,f,eye){const G=ZY,r=p==='walk',b=r?[0,1,1.8,.6][f]:0,c='#eef2f8',s='#a9b4c8',fl=r?[0,1,2,1][f]:0;
  z.g(()=>{z.c(ZX-9,G-3.6-b*.3,1.8,ZX-14,G-6-b-(p==='sit'?1.4+f%2:0),1.7,'#cfd7e4');z.c(ZX-9,G-3-b*.3,1.8,ZX-14.4,G-2.4-b*.3,1.5,'#cfd7e4')});
  z.g(()=>{z.c(ZX-8,G-3.6-b*.3,3,ZX-1,G-5.6-b*.6,5.2,c);z.e(ZX,G-5.6-b*.6,8,5.2,c);for(const [x,y,w] of [[-8,-7,2],[-4,-9,3],[-5,-5,2],[-1,-7,2],[-9,-4,1],[-2,-3,1]])z.d(ZX+x,G+y-b*.6,w,w>2?2:w,s,1)});
  z.g(()=>{z.c(ZX+1,G-4-b*.5,1.7,ZX-.6+fl,G-1.4,1.4,'#d7deea')});
  zHead(z,{c,b:'#ffffff',hr:[7.4,6.4],mz:[4,2.8],mc:'#ffffff',ey:3,nw:2,ex:[-3,4],eyy:-.8,ny:1,ec:'#1a1826',face(z,x,y){z.d(x-4,y-5,2,2,s,1);z.d(x-1,y-6,1,1,s,1);z.d(x+4,y-6,2,1,s,1)}},ZX+6,G-10.4-b-(p==='sit'?1:0)+(r?0:f%2*.5),eye,f)},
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
Object.assign(ZGR,{mush:[[2.4,-11.4,8.4],[3.2,5.4,10,.9]],hedge:[[-1.6,-5.6,7.6]],magpie:[[-1,-4,7.6],[-2,5,8.4,1]],crow:[[-1,-4,7.6],[-2,5,8.4,1]]});
Object.assign(ZQH,{panda:[.06,-.82,1],tiger:[.1,-.82,.94],cub:[.1,-.82,.94],eleph:[.1,-.9,.9],alpaca:[.12,-1.3,1],deer:[.12,-.84,.9],capy:[-.14,-.84,.8],seal:[.06,-.86,.94],sealp:[.06,-.86,.94],otter:[.06,-.86,.94],raccoon:[.08,-.84,.92],redp:[.08,-.84,.92]});

/* ---------- 종류와 우는 소리 ---------- */
Object.assign(ZSND,{arf:()=>{zoTone('sawtooth',420,300,.13,0,.12,24);zoTone('sawtooth',440,290,.16,.2,.12,24)},kak:()=>{for(const a of [0,.11,.22])zoTone('square',980,760,.07,a,.05,60)},caw:()=>{zoTone('sawtooth',560,400,.22,0,.09,45);zoTone('sawtooth',540,360,.28,.3,.09,45)},roar:()=>zoTone('sawtooth',190,95,.65,0,.17,26),mrow:()=>{zoTone('triangle',420,560,.12,0,.14,20);zoTone('triangle',560,340,.24,.11,.13,20)},toot:()=>{zoTone('sawtooth',330,620,.16,0,.1);zoTone('sawtooth',620,560,.34,.15,.1,9)},hum:()=>{zoTone('sine',330,420,.2,0,.15);zoTone('sine',420,300,.34,.18,.14,6)},pop:()=>{zoTone('sine',420,980,.07,0,.14);zoTone('sine',620,1400,.08,.13,.11)}});
Object.assign(ZK,{
  redp:['래서판다',0,0,140,'놀라면 두 발로 벌떡 서서 만세를 한다. 본인은 무서워 보이는 줄 안다.','squeak'],alpaca:['알파카',0,2,220,'온몸이 이불이다. 추운 날엔 다들 슬쩍 옆에 와서 선다.','hum'],deer:['사슴',0,2,230,'눈밭에 발자국을 또박또박 찍으며 걷는다. 뿔에 눈이 쌓여도 모른다.','hum'],
  crow:['까마귀',1,0,80,'사람 얼굴을 절대 잊지 않는다. 친해지면 반짝이는 걸 선물로 물어 온다.','caw'],tiger:['호랑이',1,2,280,'옛이야기에서 막 걸어 나왔다. 곶감 이야기만 나오면 귀가 눕는다.','roar'],cub:['아기 호랑이',1,0,150,'어흥 하고 울어 보지만 아직은 아흥이다. 제 꼬리를 쫓다가 자주 구른다.','mrow'],
  seal:['물개',2,1,170,'앞지느러미로 손뼉을 짝짝 친다. 공만 보면 코에 올리고 싶어 한다.','arf'],sealp:['물범',2,0,120,'점박이 찹쌀떡. 배로 통통 튀면서 부지런히 따라온다.','arf'],otter:['수달',2,0,120,'제일 아끼는 조개를 늘 두 손에 쥐고 다닌다. 잘 때는 손을 잡아 줘야 한다.','squeak'],
  mush:['버섯',3,0,90,'반딧불이를 구경하러 나왔다가 그대로 따라왔다. 비 오는 날 조금 자란다.','pop'],hedge:['고슴도치',3,0,80,'가시를 눕히면 생각보다 부드럽다. 부끄러우면 밤송이가 된다.','squeak'],raccoon:['너구리',3,0,110,'달밤이면 배를 통통 두드린다. 먹을 건 꼭 물에 씻어 먹는다.','grunt'],
  panda:['판다',4,3,300,'나보다 훨씬 큰 솜뭉치. 하루의 절반은 먹고 나머지 절반은 구른다.','grunt'],magpie:['까치',4,0,70,'아침에 울면 반가운 손님이 온다. 꽁지가 길어서 돌아설 때 조심한다.','kak'],capy:['카피바라',4,1,150,'무슨 일이 있어도 괜찮다는 얼굴이다. 온천에 들어가면 나올 생각을 안 한다.','hum'],eleph:['아기 코끼리',4,1,200,'코를 어디에 써야 할지 아직 연습 중이다. 귀를 팔랑이면 바람이 솔솔 분다.','toot']});
Object.assign(ZHD,{panda:[12],tiger:[9],cub:[5],redp:[5],raccoon:[5],capy:[6],eleph:[7],alpaca:[6],deer:[7],seal:[8],sealp:[7],otter:[3],mush:[0],hedge:[-1],magpie:[5],crow:[5]});
Object.assign(ZPER,{panda:155,tiger:130,cub:85,redp:90,raccoon:88,capy:110,eleph:120,alpaca:125,deer:120,seal:120,sealp:105,otter:80,mush:100,hedge:75,magpie:90,crow:95});
Object.assign(ZHOP,{mush:7,magpie:5,crow:5,sealp:2,seal:2});
Object.assign(ZMT,{panda:[1.3,34,4],tiger:[1.7,24,4],alpaca:[1.45,25,5],deer:[1.7,24,5]});
/* 목이 긴 동물은 태울 때 몸을 조금 늘이고 고개를 앞으로 빼서, 탄 사람 얼굴을 가리지 않는다 */
ZS.alpacaR={...ZS.alpaca,bl:16.4,hx:4};ZS.deerR={...ZS.deer,bl:16,hx:3.6};ZQH.alpacaR=ZQH.alpaca;ZQH.deerR=ZQH.deer;
