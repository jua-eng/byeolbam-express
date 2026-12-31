/* ===== 갈매기 펫 ===== 머리와 목과 몸이 한 덩어리인 통통한 하얀 새. 회색 날개는 끝만 까맣고, 노란 부리 끝에 빨간 점이 있다
   따라올 때는 날개를 펴고 난다(ZFLY). 그늘은 옅은 하늘색으로 넣는다 */
const GU={w:'#ffffff',s:'#dbe4f2',g:'#a9bad4',G:'#c3d1e6',d:'#8a9cbb',k:'#3b3b52',y:'#ffb733',Y:'#e08a26',r:'#e2403c',f:'#ff9f55',l:'#5f6788'};
ZF.gull=(z,p,f,eye)=>{const G=ZY,F={flat:1},O={on:1,flat:1},L={line:GU.l},fly=p==='walk',sit=p==='sit',br=fly?0:f%2;let hx,hy;
  // 부리: 짧고 도톰하다. 끝이 살짝 굽고 아래쪽에 빨간 점
  const beak=(x,y)=>{z.g(()=>{z.d(x+5,y,4,2,GU.y);z.d(x+9,y+1,1,2,GU.y);z.d(x+5,y+2,4,1,GU.Y);z.d(x+7,y+2,1,1,GU.r)},{line:'#8a5230'})};
  const face=(x,y)=>{zE1=[x,y-2];if(eye===1)z.d(x,y,3,1,GU.k);else if(eye===2){z.d(x,y,1,1,GU.k);z.d(x+1,y-1,1,1,GU.k);z.d(x+2,y,1,1,GU.k)}else{z.d(x,y-2,2,4,'#25222f');z.d(x,y-2,1,1,'#ffffff')}z.d(x-2,y+3,2,1,zBl)};
  if(fly){const up=[1,.25,-.75,0][f],by=G-11-[0,1,2,1][f];hx=ZX+9;hy=Math.round(by-4);
    // 먼 쪽 날개
    const wing=(X,Y,a,b,c)=>{const ex=X-5,ey=Y-9*up-1,tx=X-15,ty=ey-5*up+2;z.c(X,Y,3.8,ex,ey,3.4,b,F);z.c(ex,ey,3.4,tx,ty,1.6,b,F);z.c(ex+1,ey-1.4,1.4,tx+3,ty-.6,1,c,O);z.c(tx+3.4,ty-.7,2.4,tx-1.6,ty+.6,1.1,GU.k,F);z.d(tx-.5,ty-.5,1,1,'#ffffff',1)};
    z.g(()=>wing(ZX+5,by-2,1,GU.d,GU.d),L);
    z.g(()=>{z.p([[ZX-6,by-2.6],[ZX-15,by-1.6],[ZX-14.4,by+3],[ZX-5,by+4]],GU.w);z.e(ZX,by,9.4,5.6,GU.w,F);z.c(ZX+3,by-.6,5.2,hx,hy,5.4,GU.w,F);
      z.c(ZX-6,by+3.4,1.4,ZX+4,by+4.4,1.4,GU.s,O);z.c(ZX-13,by+2,1,ZX-8,by+3,1,GU.s,O)},L);
    z.g(()=>{z.c(ZX-6,by+4.6,.9,ZX-10,by+5.6,.9,GU.f,F)},{line:'#a0583a'});
    beak(hx,hy);face(hx,hy);
    if(zGear&2)zMuff(z,hx-3,hy+5,10,1.2,5);
    z.g(()=>wing(ZX,by-1.4,1,GU.g,GU.G),L);return}
  const by=sit?G-7:G-10.5;hx=ZX+5;hy=Math.round(by-(sit?8:9.5)-br*.6);
  if(!sit)for(const x of [-3,2]){z.g(()=>{z.d(ZX+x,G-5,1,4,GU.f);z.d(ZX+x-1,G-1,4,1,GU.f)},{line:'#a0583a'})}
  // 꽁지와 까만 날개 끝은 몸 뒤로 살짝 올라간다
  z.g(()=>{z.c(ZX-7,by+1.4,2.6,ZX-14,by-.6,1.6,GU.w,F)},L);
  z.g(()=>{z.e(ZX-.6,by,9.6,sit?6.8:6.6,GU.w,F);z.c(ZX+3,by-1.4,6,hx,hy,5.8,GU.w,F);z.c(ZX-5,by+5,1.4,ZX+5,by+5.2,1.4,GU.s,O);z.e(ZX+8.4,by+2.6,1.4,2,GU.s,O)},L);
  // 접은 날개
  z.g(()=>{z.c(ZX+.4,by-.6+br*.4,4,ZX-7,by+.4,2.9,GU.g,F);z.c(ZX-7,by+.2,2.8,ZX-14.6,by-1.4,1.2,GU.k,F);z.c(ZX+.4,by-2.4+br*.4,1.6,ZX-6,by-1.2,1,GU.G,O);z.c(ZX-1,by+2.8,.7,ZX-6,by+2.6,.6,GU.d,O);z.d(ZX-11,by,1,1,'#ffffff',1)},L);
  beak(hx,hy);face(hx,hy);if(zGear&2)zMuff(z,hx-.6,hy+6,11,1.3,6)};
ZGR.gull=[[-.4,-3.6,8.6]];Object.assign(ZHD,{gull:[5]});Object.assign(ZPER,{gull:120});ZFLY.add('gull');
/* 끼룩끼룩 */
ZSND.gull=()=>{for(const [a,f] of [[0,1080],[.2,1180],[.4,1120]]){zoTone('triangle',f*.8,f,.05,a,.1);zoTone('triangle',f,f*.62,.13,a+.045,.1,14)}};
Object.assign(ZK,{gull:['갈매기',2,0,100,'날개를 펴고 바람을 타며 따라온다. 과자 봉지 소리는 바다 건너에서도 알아듣는다.','gull']});
