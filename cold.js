/* ===== 추위 =====
   온기가 COLDW 이하면 몸이 하늘빛으로 물들고, 바들바들 떨면서 걸음이 느려진다. 온천에 있거나 막 나왔을 때는 춥지 않다.
   온기는 이미 상태(m)에 실려 가므로 친구 화면에도 똑같이 보인다 */
const COLDW=30,COLDV=.6;
const coldMe=()=>Math.round(G.warm)<=COLDW&&!P.sit?.bath&&!warmed();
const coldF=q=>num(Array.isArray(q.m)?q.m[0]:100,0,100,100)<=COLDW&&q.st!==2&&!q.hw;
/* 하늘빛으로 물들인 그림. 모든 자세가 같은 그림을 쓰므로 한 벌만 만들어 둔다 */
const coldSp=sp=>sp.cd||=(()=>{const m=new Map(),im=c=>{if(!m.has(c)){const z=mkc(c.width,c.height),g=z.getContext('2d');g.drawImage(c,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(120,200,255,.42)';g.fillRect(0,0,c.width,c.height);m.set(c,z)}return m.get(c)};return{...sp,cd:null,lf:null,f:sp.f.map(im),...(sp.g?{g:sp.g.map(im)}:{})}})();
/* 한 칸씩 바들바들 떨다가 잠깐 멈춘다 */
const coldX=t=>t%1500<1150?Math.floor(t/55)%2:0;
/* 입 옆으로 하얗게 새어 나오는 입김 */
function coldFx(g,x,y,f,t){const q=t%2100/1300;if(q>=1)return;const X=Math.round(x+f*(14+q*9)),Y=Math.round(y-15-q*5),r=q<.2?1:q<.55?2:3;g.save();g.globalAlpha*=.75*(1-q);for(let j=-r;j<=r;j++){const w=Math.round(Math.sqrt((r+.4)**2-j*j));px(g,X-w,Y+j,w*2+1,1,j>0?'#cfe6f8':'#ffffff')}g.restore()}
{const base=spdMul;spdMul=function(){return base()*(coldMe()?COLDV:1)}}
let coldWas=null,coldAt=0;
STEPS.push(()=>{if(G.tut)return;const c=coldMe();if(c===coldWas)return;const first=coldWas===null;coldWas=c;renderUI();if(!c){if(!first)log('몸이 녹았다. 이제 떨리지 않는다.');return}
  if(Date.now()-coldAt<60e3)return;coldAt=Date.now();log('온몸이 꽁꽁 얼었다. 덜덜 떨려서 빨리 걸을 수가 없다.');toast('추워서 걸음이 느려졌어요. 온천이나 불, 따뜻한 차로 몸을 녹여 보세요')});
