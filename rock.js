/* ===== 흔들의자: 별숲마을 연못가의 나무 의자와 벚꽃마을의 벚꽃 의자 =====
   지붕 달린 A자 틀에 쇠사슬로 매단 긴 의자. 앉기 고정을 하고 방향키를 누르거나 '발을 구른다'를 고르면 더 크게 흔들린다.
   rk=[마지막으로 구른 때의 세기, 그때]. 시각으로 계산하므로 같이 앉은 친구 화면에서도 똑같이 움직인다 */
const RKW=112,RKH=90,RKL=50,RKT=2600,RKV={3:{x:836,y:342,t:'rockb',n:'나무 흔들의자',d:'지붕까지 달린 튼튼한 나무 흔들의자. 연못을 보며 둘이 나란히 앉는다.'},4:{x:834,y:340,t:'rockc',n:'벚꽃 흔들의자',d:'지붕과 기둥에 벚꽃이 소복이 핀 흔들의자. 둘이 나란히 앉아 꽃비를 본다.'}};
const rkV=()=>G.room==='st'?RKV[line().k]:null; // 지금 마을의 흔들의자
let rk=[0,0],rkAt=0;
const rkAmp=()=>.16+rk[0]*Math.exp(-Math.max(0,Date.now()-rk[1])/7000),rkTh=()=>rkAmp()*.3*Math.sin(Date.now()/RKT*TAU);
const rkOn=()=>!!P.sit&&P.sit.o===rkV()?.n;
rkOff=(x,y)=>{const q=rkV();if(!q||Math.abs(y-q.y-78)>2||Math.abs(x-q.x-RKW/2)>26)return null;const a=rkTh();return[Math.round(Math.sin(a)*RKL),-Math.round((1-Math.cos(a))*RKL)]};
/* 흔들리는 쪽으로 맞춰 누르면 더 힘이 실린다 */
function rkPush(d=0){const n=Date.now();if(n-rkAt<160)return;rkAt=n;const v=Math.cos(n/RKT*TAU),hit=!d||Math.sign(v)===d;rk=[Math.min(.84,rkAmp()-.16+(hit?.17:.08)),n];const a=.03+rk[0]*.05;[0,.09].forEach((q,i)=>bell(hz(-9+i*3+(d>0?1:0)),q,a,.12));puff(P.x,rkV().y+RKH-3,line().k===4?'#ffc2d4':'#8fb98a',3);if(rk[0]>.8&&Math.random()<.4){feel(0,1);puff(P.x,P.y-40,line().k===4?'#ff9fbe':'#ffd76a',4)}pushPresence(1)}
PUBS.push(()=>({rk:Date.now()-rk[1]<3e4?rk:null}));
FRS.push(p=>{const q=p.rk;if(Array.isArray(q)&&num(q[1],0,9e15)>rk[1]&&q[1]<Date.now()+6e4)rk=[num(q[0],0,1),num(q[1],0,9e15)]});
{const base=pinShake;pinShake=()=>rkOn()?rkPush():base()}
addEventListener('keydown',e=>{if(!rkOn()||!pinFree()||!KEYM[e.code]||typing(e)||e.isComposing||e.ctrlKey||e.metaKey||e.altKey)return;e.preventDefault();e.stopImmediatePropagation();const k=KEYM[e.code];rkPush(k==='left'?-1:k==='right'?1:0)},true);
$('screen').addEventListener('click',e=>{const d=rkOn()&&pinFree()&&e.target.closest?.('.dpad button');if(!d)return;e.preventDefault();e.stopImmediatePropagation();rkPush(d.dataset.d==='left'?-1:d.dataset.d==='right'?1:0)},true);
MENUS.push(m=>m&&rkOn()?[['발을 굴러 더 흔든다',()=>rkPush()],...m]:m);
{const base=villageObjs;villageObjs=k=>{const a=base(k),q=RKV[k];if(q)a.push({t:q.t,n:q.n,d:q.d+' 앉기 고정을 하고 방향키를 누르면 더 크게 흔들린다.',x:q.x,y:q.y,w:RKW,h:RKH,k,act:'seat',dep:12,sx:q.x+RKW/2-18,sy:q.y+RKH+8,ly:q.y+78,win:1,two:q.x+RKW/2+18});return a}}
Object.assign(MC,{rockb:'#b06a3c',rockc:'#f7a8c0'});
const RKPS={rockb:['#4a2416','#7a3f24','#9c5832','#bd7748','#dda06c'],rockc:['#5e2f34','#96584e','#bd7c66','#d99c80','#f4c8aa']};
/* 벚꽃 한 송이와 잎, 꽃송이 무더기 */
const rkFl=(g,x,y,q=0)=>{const [c,l]=[['#ffb9cf','#ffe6ee'],['#ffd3e0','#fff6f8'],['#f893b4','#ffc6d8']][q%3];for(const [a,b,w,h] of [[-1,-3,3,2],[-3,-1,2,3],[2,-1,2,3],[-2,2,2,2],[1,2,2,2]]){px(g,x+a,y+b,w,h,c);px(g,x+a,y+b,1,1,l)}px(g,x-1,y-1,3,3,'#ffe1ea');px(g,x,y,1,1,'#f0a030');px(g,x-1,y-1,1,1,'#e0607c')},rkLf=(g,x,y)=>{px(g,x,y,3,2,'#6da05a');px(g,x+1,y-1,2,1,'#93c47a')};
/* 움직이지 않는 틀과 지붕은 한 번만 그린다 */
const rkA={};function rkFrame(T_){if(rkA[T_])return rkA[T_];const c=mkc(RKW+20,RKH+10),g=c.getContext('2d'),[D,A,B,L,H]=RKPS[T_];g.translate(10,8);
  const beam=(x0,y0,x1,y1,w)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let i=0;i<=n;i++){const x=Math.round(x0+(x1-x0)*i/n),y=Math.round(y0+(y1-y0)*i/n);px(g,x-1,y,w+2,1,D)}for(let i=0;i<=n;i++){const x=Math.round(x0+(x1-x0)*i/n),y=Math.round(y0+(y1-y0)*i/n);px(g,x,y,w,1,B);px(g,x,y,1,1,L);px(g,x+w-1,y,1,1,A);if(i%11===4)px(g,x+1,y,w-2,1,A)}};
  // 뒷다리, 옆 가로대, 앞다리: 양쪽이 대칭이다
  for(const s of [0,1]){const X=x=>s?RKW-x:x,w=5,q=(x0,y0,x1,y1,W)=>beam(s?X(x0)-W:x0,y0,s?X(x1)-W:x1,y1,W);q(17,16,23,78,4);px(g,s?RKW-27:7,54,20,5,D);px(g,s?RKW-26:8,55,18,3,B);px(g,s?RKW-26:8,55,18,1,L);px(g,s?RKW-27:4,79,23,5,D);px(g,s?RKW-26:5,80,21,3,B);px(g,s?RKW-26:5,80,21,1,L);q(13,14,2,86,w);px(g,s?RKW-9:0,86,9,3,D);px(g,s?RKW-8:1,86,7,2,A);for(const [x,y] of [[6,56],[3,81],[12,18]])px(g,X(x)-(s?2:0),y,2,2,'#e8dcc0')}
  px(g,22,81,RKW-44,4,D);px(g,23,82,RKW-46,2,A);px(g,23,82,RKW-46,1,B);
  // 가로 보
  px(g,10,13,RKW-20,8,D);px(g,11,14,RKW-22,6,B);px(g,11,14,RKW-22,1,L);px(g,11,18,RKW-22,2,A);for(let x=18;x<RKW-16;x+=17)px(g,x,16,9,1,A);
  // 휘어진 지붕: 널빤지 결, 앞턱, 처마 그늘
  const T=x=>Math.round(-5+((x-RKW/2)/(RKW/2+6))**2*7);for(let x=-7;x<RKW+7;x++){const y=T(x);px(g,x,y-1,1,16,D);px(g,x,y,1,9,(x+70)%12===0?A:(x+70)%12===1?H:L);px(g,x,y,1,1,H);if((x*7+90)%19<5)px(g,x,y+4,1,1,B);if((x*5+80)%23<6)px(g,x,y+7,1,1,B);px(g,x,y+9,1,4,B);px(g,x,y+9,1,1,'#e6b482');px(g,x,y+12,1,2,A)}
  for(const x of [-7,RKW+6]){px(g,x,T(x)-1,1,16,D)}for(const x of [14,RKW/2-1,RKW-16])px(g,x,T(x)+10,2,2,'#e8dcc0');
  // 벚꽃 의자: 지붕 위 꽃 무더기, 처마 끝 꽃 장식, 앞다리를 감은 꽃덩굴. 양쪽이 대칭이다
  if(T_==='rockc'){const M=(x,y,q,l)=>{for(const s of [0,1]){const X=s?RKW-1-x:x;if(l)rkLf(g,X-(s?2:0),y);else rkFl(g,X,y,q)}};
    for(const [x,y] of [[-4,3],[9,-3],[22,-4],[36,-5],[50,-4]])M(x,y,0,1);
    [[-3,0,2],[3,-2,0],[8,3,1],[14,-3,1],[17,2,2],[24,-3,0],[30,0,1],[34,-5,2],[41,-3,0],[46,-1,1],[52,-5,0]].forEach(([x,y,q])=>M(x,y+1,q));rkFl(g,55,-2,2);rkFl(g,56,2,1);
    for(let x=2;x<=54;x+=1){const u=(x-2)%18/18,y=T(x)+13+Math.round(Math.sin(u*Math.PI)*6);for(const X of [x,RKW-1-x])px(g,X,y,1,1,(x&3)<2?'#5f9450':'#86b86c')}
    for(const [x,q] of [[2,0],[11,1],[20,2],[29,0],[38,1],[47,2]])M(x,T(x)+13+Math.round(Math.sin((x-2)%18/18*Math.PI)*6),q);rkFl(g,55,T(55)+13,0);
    for(let i=0;i<54;i++){const x=13-i*.16+Math.sin(i/4)*3,y=27+i;for(const s of [0,1])px(g,s?RKW-1-x:x,y,1,1,i%5<3?'#5f9450':'#86b86c')}for(const [x,y,q] of [[12,30,1],[9,41,0],[10,52,2],[6,63,1],[7,74,0]])M(x,y,q);for(const [x,y] of [[14,36],[5,48],[11,58],[2,69]])M(x,y,0,1);
    for(const [x,y,q] of [[0,86,2],[8,87,0],[22,86,1]])M(x,y,q)}
  return rkA[T_]=c}
DRAW.rockb=DRAW.rockc=(g,o,t)=>{const fl=o.t==='rockc',a=rkTh(),[D,A,B,L,H]=RKPS[o.t],dx=Math.sin(a)*RKL,up=(1-Math.cos(a))*RKL,C=RKW/2,X=Math.round(C+dx),Y=Math.round(-up);ell(g,C,RKH-2,50,4,'rgba(10,16,24,.3)');
  g.drawImage(rkFrame(o.t),-10,-8);
  // 뒤쪽 사슬
  const chain=(x0,x1,y1)=>{for(let y=20;y<y1;y+=2){const q=(y-20)/(y1-20),x=Math.round(x0+(x1-x0)*q);px(g,x,y,2,2,(y>>1)%2?'#eef2f8':'#8a93a8');px(g,x+((y>>1)%2?0:1),y+1,1,1,'#5a6278')}};chain(25,X-34,62+Y);chain(RKW-27,X+32,62+Y);if(fl)for(const [q,k] of [[.3,1],[.62,0]]){const y=Math.round(20+(42+Y)*q);rkFl(g,Math.round(26+(X-59)*q),y,k);rkFl(g,Math.round(RKW-26+(X+59-RKW)*q),y,k)}
  g.save();g.translate(X,Y);
  // 등받이 널 넷과 기둥, 앉는 널, 팔걸이
  for(const x of [-33,-1,31]){px(g,x-1,44,5,30,D);px(g,x,45,3,28,A)}for(let i=0;i<4;i++){const y=45+i*7;px(g,-36,y-1,72,7,D);px(g,-35,y,70,5,i%2?B:L);px(g,-35,y,70,1,H);px(g,-35,y+4,70,1,A);for(let x=-28+i*5;x<30;x+=19)px(g,x,y+2,8,1,i%2?A:B)}
  px(g,-38,72,76,9,D);px(g,-37,73,74,3,H);px(g,-37,76,74,1,A);px(g,-37,77,74,3,B);for(let x=-26;x<34;x+=13)px(g,x,73,1,3,B);
  for(const s of [-1,1]){const x=s<0?-40:33;px(g,x,61,7,13,D);px(g,x+1,62,5,11,A);px(g,x-1,59,9,4,D);px(g,x,60,7,2,H);px(g,x+1,78,5,2,'#c8ccd8')}
  // 분홍 방석과 등받이 꽃
  if(fl){for(const x of [-32,1]){px(g,x,69,31,6,'#a84a68');px(g,x+1,68,29,6,'#f7a8c0');px(g,x+1,68,29,2,'#ffd3e0');px(g,x+1,73,29,1,'#d9789a');for(let i=4;i<28;i+=8)px(g,x+i,70,2,2,'#ffffff')}for(const [x,y,q] of [[-34,45,0],[-28,42,1],[-22,44,2],[33,45,0],[27,42,1],[21,44,2],[0,43,0],[-6,45,1],[6,45,1]])rkFl(g,x,y,q);for(const [x,y] of [[-18,46],[-12,45],[10,45],[15,46]])rkLf(g,x,y);for(const x of [-37,36])rkFl(g,x,61,2)}
  g.restore()};
