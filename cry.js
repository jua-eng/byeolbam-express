/* ===== 엉엉 울기, 화내기 ===== 손은 움직이지 않고 얼굴만 바뀐다. 그림은 pokeMark가 불리는 모든 자세(서기, 앉기, 온천, 튜브, 바다)에 함께 그린다 */
EMO.cry='으아아앙!';EMO.mad='뿌우! 뿌우!';
const MOODMS=3200,moodE=pid=>pid===G.pid?myEmo:withF(byPid(pid),()=>fEmo),moodOf=pid=>{const e=pid&&moodE(pid),a=e?Date.now()-e.at:-1;return a>=0&&a<MOODMS&&(e.k==='cry'||e.k==='mad')?{k:e.k,a}:null},cryOn=pid=>moodOf(pid)?.k==='cry';
let moodAt=0;
/* 못 하는 까닭을 말해 준다. P.dk는 물에 빠진 '때'라서 빠져 있는 동안인지는 dunked()로 본다 */
const moodNo=()=>P.lie?'누워 있을 때는 할 수 없어요. 먼저 일어나 주세요':P.pit?'구멍에 들어가 있을 때는 할 수 없어요':snwIn()?'눈 속에 묻혀 있을 때는 할 수 없어요':P.nol?'널뛰기를 하는 동안에는 할 수 없어요':fallen()?'넘어져 있어요. 일어나면 할 수 있어요':iced()?'꽁꽁 얼어 있어요. 녹으면 할 수 있어요':dunked()?'물에 빠져 있어요. 올라오면 할 수 있어요':'';
function cryGo(k){const no=moodNo();if(no)return toast(no);if(Date.now()-moodAt<900)return;moodAt=Date.now();emote(k);log(k==='cry'?'엉엉 울었다. 눈물이 후두둑 떨어진다.':'얼굴이 빨개지도록 화를 냈다. 뿌뿌!')}
function moodFx(k){if(k==='cry')for(let i=0;i<4;i++){const s=i*.72;[19,21,20,17,14].forEach((q,j)=>bell(hz(q-(i&1)),s+j*.09,.045,.2));bell(hz(26+i%2*3),s+.5,.02,.1)}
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
function moodRideFace(g,pid){const m=moodOf(pid);if(!m)return;if(m.k==='mad')return madDraw(g,0,0,m.a,0,1);const z=clamp((MOODMS-m.a)/300,0,1),n=(m.a/110|0)%3;g.save();g.globalAlpha*=z;for(const s of [-1,1]){const ex=s*7-1;px(g,ex-1,-18,4,1,'#e8f8ff');px(g,ex,-17,2,6,'#8fd4ff');px(g,ex,-17+n*2,2,1,'#e8f8ff')}g.restore()}
function moodRide(g,pid,X,Y,f){const m=moodOf(pid);if(!m)return;const a=m.a;X=Math.round(X);Y=Math.round(Y); // X, Y는 누운 몸의 발끝
  if(m.k==='mad'){const z=clamp(Math.min(a/250,(MOODMS-a)/400),0,1);for(const s of [-1,1])for(let i=0;i<2;i++){const c=a-i*150-(s>0?90:0),p=c%720/720;if(c<0||p>.8)continue;madPuff(g,Math.round(X-f*20+s*(22+p*12)),Math.round(Y-9-p*11),p,z)}return}
  g.save();g.globalAlpha*=clamp((MOODMS-a)/300,0,1);for(const s of [-1,1])for(let i=0;i<7;i++){const q=a/700-i/7-(s>0?.07:0);if(q<0)continue;const p=q%1,r=((q|0)*5+i*3)%5,x=Math.round(X-f*16+s*(2+(20+r)*Math.min(1,p*1.35))),y=Math.round(Y-8-Math.sin(Math.min(1,p*1.6)*Math.PI)*8+36*p*p); // 두 눈에서 양옆으로 솟았다가 떨어진다
    if(p<.88){px(g,x,y-1,1,1,'#e8f8ff');px(g,x,y,2,2,'#8fd4ff');px(g,x,y+2,2,1,'#5db4ee')}else{px(g,x-2,Y+26,1,1,'#8fd4ff');px(g,x+3,Y+26,1,1,'#8fd4ff')}}g.restore()}
const moodUp=pid=>pid===G.pid?P.sit?.bath?7:P.sit?.tub===SWM?6:0:withF(byPid(pid),()=>live().st===2?7:tubeOf(live())===SWM?6:0)||0;
function moodDraw(g,x,y,pid){const m=moodOf(pid);if(m)(m.k==='cry'?cryDraw:madDraw)(g,Math.round(x),Math.round(y),m.a,moodUp(pid))}
const pokeMark0=pokeMark;pokeMark=(g,x,y,pid)=>{pokeMark0(g,x,y,pid);moodDraw(g,x,y,pid)};
