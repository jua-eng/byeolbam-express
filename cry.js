/* ===== 엉엉 울기, 화내기, 비웃기 ===== 손은 움직이지 않고 얼굴만 바뀐다. 그림은 pokeMark가 불리는 모든 자세(서기, 앉기, 온천, 튜브, 바다)에 함께 그린다 */
EMO.cry='으아아앙!';EMO.mad='뿌우! 뿌우!';EMO.laugh='ㅋㅋㅋㅋㅋㅋㅋ';
const MOODMS=3200,moodE=pid=>pid===G.pid?myEmo:withF(byPid(pid),()=>fEmo),moodOf=pid=>{const e=pid&&moodE(pid),a=e?Date.now()-e.at:-1;return a>=0&&a<MOODMS&&['cry','mad','laugh'].includes(e.k)?{k:e.k,a}:null},cryOn=pid=>{const k=moodOf(pid)?.k;return k==='laugh'?k:k==='cry'}; // 비웃을 때는 'laugh'가 drawChar의 sleep으로 넘어가 웃는 얼굴이 된다
let moodAt=0;
/* 못 하는 까닭을 말해 준다. P.dk는 물에 빠진 '때'라서 빠져 있는 동안인지는 dunked()로 본다 */
const moodNo=()=>P.lie?'누워 있을 때는 할 수 없어요. 먼저 일어나 주세요':P.pit?'구멍에 들어가 있을 때는 할 수 없어요':snwIn()?'눈 속에 묻혀 있을 때는 할 수 없어요':P.nol?'널뛰기를 하는 동안에는 할 수 없어요':fallen()?'넘어져 있어요. 일어나면 할 수 있어요':iced()?'꽁꽁 얼어 있어요. 녹으면 할 수 있어요':dunked()?'물에 빠져 있어요. 올라오면 할 수 있어요':'';
function cryGo(k){const no=moodNo();if(no)return toast(no);if(Date.now()-moodAt<900)return;moodAt=Date.now();emote(k);log(k==='laugh'?'ㅋㅋㅋㅋㅋㅋㅋ! 배를 잡고 비웃었다.':k==='cry'?'엉엉 울었다. 눈물이 후두둑 떨어진다.':'얼굴이 빨개지도록 화를 냈다. 뿌뿌!')}
function moodFx(k){if(k==='laugh')for(let i=0;i<3;i++)[19,19,17,16,14].forEach((q,j)=>bell(hz(q-i),i*.95+j*.13,.055,.1));else if(k==='cry')for(let i=0;i<4;i++){const s=i*.72;[19,21,20,17,14].forEach((q,j)=>bell(hz(q-(i&1)),s+j*.09,.045,.2));bell(hz(26+i%2*3),s+.5,.02,.1)}
  else for(let i=0;i<4;i++){const s=i*.72;[2,5].forEach((q,j)=>bell(hz(q),s+j*.05,.08,.16));bell(hz(9),s+.1,.05,.12)}}
/* x, y는 발끝, up은 물에 몸을 담갔을 때 발끝에서 수면까지. 눈은 y-22에서 y-17, 볼은 y-16 */
function cryDraw(g,x,y,a,up){const W='#8fd4ff',H='#e8f8ff',D='#5db4ee',z=clamp((MOODMS-a)/300,0,1);g.save();g.globalAlpha*=z;
  for(const s of [-1,1]){const ex=x+s*7-1,n=(a/110|0)%3;px(g,ex-1,y-18,4,1,H);px(g,ex,y-17,2,6,W);px(g,ex,y-17+n*2,2,1,H);
    for(let i=0;i<8;i++){const q=a/580-i/8;if(q<0)continue;const p=q%1,r=((q|0)*7+i*5)%6,X=Math.round(ex+s*(1+r*1.9)*Math.min(1,p*1.5)),Y=Math.round(y-13-Math.sin(Math.min(1,p*2)*Math.PI)*2+(17.5-up)*p*p);
      if(p<.86){px(g,X,Y-1,1,1,H);px(g,X,Y,2,2,W);px(g,X,Y+2,2,1,D)}else{px(g,X-2,y+1-up,1,1,W);px(g,X+3,y+1-up,1,1,W);px(g,X,y+2-up,2,1,H)}}}g.restore()}
const madPuff=(g,X,Y,p,z)=>{const r=p<.12?2:p<.35?3:p<.6?4:5,w=Math.min(1,(.8-p)*4)*z;for(let k=-r;k<r;k++){const h=Math.round(Math.sqrt(r*r-(k+.5)**2));px(g,X-h,Y+k,h*2,1,k===r-1?`rgba(244,196,196,${w})`:`rgba(255,255,255,${.95*w})`)}};
function madDraw(g,x,y,a,up,face){const z=clamp(Math.min(a/250,(MOODMS-a)/400),0,1),b=.8+Math.sin(a/115)*.2;
  const red=v=>`rgba(238,58,58,${v*z})`;px(g,x-12,y-20,24,8,red(.2*b));px(g,x-10,y-12,20,1,red(.2*b));for(const s of [-1,1]){const X=s<0?x-12:x+6;px(g,X,y-17,6,4,red(.5*b));px(g,X+1,y-18,4,1,red(.35*b));px(g,X+1,y-13,4,1,red(.35*b));
    for(let j=0;j<5;j++)px(g,s<0?x-10+j:x+9-j,y-24+(j>>1),1,2,`rgba(74,32,32,${z})`)}
  if(!face)for(const s of [-1,1])for(let i=0;i<2;i++){const c=a-i*150,p=c%720/720;if(c<0||p>.8)continue;madPuff(g,Math.round(x+s*(19+p*13+i)),Math.round(y-30-p*9),p,z)}}
/* 업혀서 가로로 누웠을 때: 얼굴은 몸과 함께 돌아가지만 눈물은 아래로 떨어지고 콧김은 위로 오른다. 업은 사람의 얼굴은 가리지 않는다 */
function moodRideFace(g,pid){const m=moodOf(pid);if(!m||m.k==='laugh')return;if(m.k==='mad')return madDraw(g,0,0,m.a,0,1);const z=clamp((MOODMS-m.a)/300,0,1),n=(m.a/110|0)%3;g.save();g.globalAlpha*=z;for(const s of [-1,1]){const ex=s*7-1;px(g,ex-1,-18,4,1,'#e8f8ff');px(g,ex,-17,2,6,'#8fd4ff');px(g,ex,-17+n*2,2,1,'#e8f8ff')}g.restore()}
function moodRide(g,pid,X,Y,f){const m=moodOf(pid);if(!m)return;const a=m.a;if(m.k==='laugh')return laughDraw(g,Math.round(X-f*20),Math.round(Y+8),a,0,1);X=Math.round(X);Y=Math.round(Y); // X, Y는 누운 몸의 발끝
  if(m.k==='mad'){const z=clamp(Math.min(a/250,(MOODMS-a)/400),0,1);for(const s of [-1,1])for(let i=0;i<2;i++){const c=a-i*150-(s>0?90:0),p=c%720/720;if(c<0||p>.8)continue;madPuff(g,Math.round(X-f*20+s*(22+p*12)),Math.round(Y-9-p*11),p,z)}return}
  g.save();g.globalAlpha*=clamp((MOODMS-a)/300,0,1);for(const s of [-1,1])for(let i=0;i<7;i++){const q=a/700-i/7-(s>0?.07:0);if(q<0)continue;const p=q%1,r=((q|0)*5+i*3)%5,x=Math.round(X-f*16+s*(2+(20+r)*Math.min(1,p*1.35))),y=Math.round(Y-8-Math.sin(Math.min(1,p*1.6)*Math.PI)*8+36*p*p); // 두 눈에서 양옆으로 솟았다가 떨어진다
    if(p<.88){px(g,x,y-1,1,1,'#e8f8ff');px(g,x,y,2,2,'#8fd4ff');px(g,x,y+2,2,1,'#5db4ee')}else{px(g,x-2,Y+26,1,1,'#8fd4ff');px(g,x+3,Y+26,1,1,'#8fd4ff')}}g.restore()}
const moodUp=pid=>pid===G.pid?P.sit?.bath?7:P.sit?.tub===SWM?6:0:withF(byPid(pid),()=>live().st===2?7:tubeOf(live())===SWM?6:0)||0;
function moodDraw(g,x,y,pid){const m=moodOf(pid);if(m)({cry:cryDraw,mad:madDraw,laugh:laughDraw})[m.k](g,Math.round(x),Math.round(y),m.a,moodUp(pid))}
const pokeMark0=pokeMark;pokeMark=(g,x,y,pid)=>{pokeMark0(g,x,y,pid);moodDraw(g,x,y,pid)};
/* ---------- 비웃기 ---------- 웃는 얼굴은 눈 감은 그림에서 만든다. 뜬 그림과 다른 점이 눈이므로, 직접 그린 캐릭터도 제 눈 자리에서 ^ ^ 모양으로 웃는다 */
function laughIm(a,b){const c=mkc(N,N),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(b,0,0);const px4=q=>q.getContext('2d',{willReadFrequently:true}).getImageData(0,0,N,N).data,A=px4(a),B=px4(b),M=[];for(let n=0;n<N*N;n++)if([0,1,2,3].some(j=>A[n*4+j]!==B[n*4+j]))M.push(n);if(M.length<6)return c;
  const X=M.map(n=>n%N),mid=(Math.min(...X)+Math.max(...X))/2,E=[M.filter(n=>n%N<mid),M.filter(n=>n%N>mid)].filter(m=>m.length>2).map(m=>{const x=m.map(n=>n%N),y=m.map(n=>n/N|0),C={};for(const n of m){const k=`rgb(${B[n*4]},${B[n*4+1]},${B[n*4+2]})`;C[k]=(C[k]||0)+1}const x0=Math.min(...x),x1=Math.max(...x),y0=Math.min(...y),y1=Math.max(...y);for(let X=x0;X<=x1;X++)for(const Y of [y1+1,y1+2]){const n=Y*N+X;if(Y<N&&B[n*4+3]>127){const k=`rgb(${B[n*4]},${B[n*4+1]},${B[n*4+2]})`;C[k]=(C[k]||0)+3}}return{m,x0,x1,y0,y1,bg:Object.entries(C).sort((p,q)=>q[1]-p[1])[0][0]}});
  for(const e of E){for(let y=e.y0;y<=e.y1+1;y++)for(let x=e.x0;x<=e.x1;x++){const i=(y*N+x)*4;if(B[i+3]>127&&B[i]*.3+B[i+1]*.59+B[i+2]*.11<70&&(y>e.y0+1))px(g,x,y,1,1,e.bg)}
    const x=Math.round((e.x0+e.x1)/2),y=Math.max(e.y0+1,e.y1-3);[[0,0],[-1,0],[1,0],[-2,1],[2,1],[-3,2],[3,2]].forEach(([i,j])=>px(g,x+i,y+j,1,1,'#2a1a22'))}
  if(E.length===2){const x=Math.round((E[0].x0+E[0].x1+E[1].x0+E[1].x1)/4),y=Math.max(E[0].y1,E[1].y1);px(g,x-3,y,7,1,'#5a1c28');px(g,x-3,y+1,7,1,'#5a1c28');px(g,x-2,y,5,1,'#ffffff');px(g,x-2,y+2,5,1,'#5a1c28');px(g,x-1,y+1,3,1,'#ff8a94')}return c}
const laughSp=sp=>sp.lf||=(()=>{const z=laughIm(sp.f[0],sp.f[3]),r={...sp,lf:null,f:[z,z,z,z]};if(sp.g){const w=laughIm(sp.g[0],sp.g[3]);r.g=[w,w,w,w]}return r})();
/* 하하하 하고 들썩인다 */
const drawChar0=drawChar;drawChar=function(g,sp,x,y,f,t,o){if(sp&&o?.sleep==='laugh'){sp=laughSp(sp);y-=[0,1,2,1][Math.floor(t/65)%4]}return drawChar0(g,sp,x,y,f,t,o)};
/* ㅋ 글자가 머리 양옆에서 톡톡 튀어 올라 흔들리며 사라진다 */
function laughDraw(g,x,y,a,up,low){const z=clamp((MOODMS-a)/300,0,1),C=['#fff6d0','#ffd36b','#ffb0c4'];g.save();const al=g.globalAlpha;for(let i=0;i<6;i++){const s=i%2?1:-1,c=a-i*170,p=c%1020/1020;if(c<0||p>.92||a-c%1020>MOODMS)continue;const big=i%3===0?1:0,X=Math.round(x+s*(18+p*9+(i%3)*2)+Math.sin(p*9+i)*1.6)-3,Y=Math.round(y-(low?14:22)-p*31);g.globalAlpha=al*z*Math.min(1,(.92-p)*4);const k=(dx,dy,q)=>{const w=5+big;px(g,X+dx,Y+dy,w,1,q);px(g,X+dx,Y+3+dy,w,1,q);px(g,X+w-1+dx,Y+dy,1,7+big,q)};for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1]])k(dx,dy,'#4a2438');k(0,0,C[(i+(a/1020|0))%3])}g.restore()}
