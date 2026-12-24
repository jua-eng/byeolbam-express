/* ===== 직접 그린 캐릭터의 눈 깜빡임: 그림에서 두 눈을 찾아 살색으로 덮고 감은 눈 줄을 긋는다 =====
   눈 자리를 직접 정하면 그림 주소 뒤 코드의 10번째부터 [모드, 왼눈 x y w h, 오른눈 x y w h]로 남아 친구에게도 간다. 모드 1은 직접 정함, 2는 안 깜빡임 */
const EYE0=[[15,28,6,6],[28,28,6,6]],lum=(r,g,b)=>r*.3+g*.59+b*.11;
const eyeSet=code=>{const q=(code||'').split('.').slice(10).map(Number),b=[1,5].map(i=>q.slice(i,i+4)).filter(e=>e.length===4&&e[2]>0&&e[3]>0&&e[0]>=0&&e[1]>=0&&e[0]+e[2]<=N&&e[1]+e[3]<=N);return{mode:q[0]===2?2:q[0]===1&&b.length?1:0,b}};
/* d: 50×50 RGBA. 눈마다 {m:덮을 점 목록, x,y,w,h, bg:살색}을 돌려준다. 못 찾으면 빈 배열 */
function findEyes(d){
  const A=n=>d[n*4+3]>127,col=n=>[d[n*4],d[n*4+1],d[n*4+2]],dist=(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])+Math.abs(a[2]-b[2]);
  let top=N,bot=0;for(let n=0;n<N*N;n++)if(A(n)){const y=n/N|0;top=Math.min(top,y);bot=Math.max(bot,y)}if(bot-top<8)return[];
  const H=bot-top+1;let sx=0,sn=0;for(let y=top;y<top+H*.6;y++)for(let x=0;x<N;x++)if(A(y*N+x)){sx+=x;sn++}const cx=sx/sn;
  // 비슷한 색끼리 묶기
  const cls=[],cid=new Int16Array(N*N).fill(-1);for(let n=0;n<N*N;n++)if(A(n)){const c=col(n);let k=cls.findIndex(q=>dist(q.c,c)<36);if(k<0)k=cls.push({c,n:0})-1;if((n/N|0)<top+H*.66)cls[k].n++;cid[n]=k}
  const big=cls.map((q,i)=>[q.n,i]).sort((a,b)=>b[0]-a[0]).map(q=>q[1]),C=[],seen=new Set();
  const scan=f=>{const u=new Uint8Array(N*N);for(let s=0;s<N*N;s++){if(u[s]||!A(s)||!f(s))continue;const m=[s];u[s]=1;let x0=N,x1=0,y0=N,y1=0;for(let i=0;i<m.length;i++){const x=m[i]%N,y=m[i]/N|0;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){const X=x+a,Y=y+b,t=Y*N+X;if(X<0||Y<0||X>=N||Y>=N||u[t]||!A(t)||!f(t))continue;u[t]=1;m.push(t)}}
    const w=x1-x0+1,h=y1-y0+1;if(m.length<2||w>11||h>12||h<2&&w>3||(y0-top)/H<.08||(y1-top)/H>.76)continue;const key=[...m].sort((a,b)=>a-b).join();if(seen.has(key))continue;seen.add(key);
    // 둘레의 색: 눈이라면 살색 하나로 둘러싸여 있다
    const S=new Set(m),cnt={};let ring=0,air=0;for(const n of m)for(const t of [n-1,n+1,n-N,n+N]){if(S.has(t)||t<0||t>=N*N)continue;ring++;if(!A(t)){air++;continue}cnt[cid[t]]=(cnt[cid[t]]||0)+1}
    const [bk,bn]=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0]||[];if(bk===undefined||air/ring>.06)continue;const mean=[0,1,2].map(j=>m.reduce((s,n)=>s+d[n*4+j],0)/m.length);
    C.push({m,S,x:x0,y:y0,w,h,share:bn/ring,bk:+bk,mean})}};
  for(const k of big.slice(0,7))scan(n=>cid[n]!==k);
  for(const k of big.slice(0,22))scan(n=>cid[n]===k);
  for(const L of [55,90,130])scan(n=>lum(...col(n))<L);
  // 두 번째에는 반반 얼굴처럼 두 눈의 바탕색이 서로 다른 짝도 본다
  let best=null;
  for(const two of [0,1]){if(two&&best?.s>=2.5)break;for(const a of C)for(const b of C){if(a===b||b.x<=a.x+a.w||(two?a.bk===b.bk||Math.min(cls[a.bk].n,cls[b.bk].n)<60||a.share<.8||b.share<.8:a.bk!==b.bk)||Math.abs(a.y-b.y)>2||Math.abs(a.h-b.h)>2||Math.abs(a.w-b.w)>3)continue;const gap=b.x-a.x-a.w,mid=(a.x+b.x+b.w-1)/2;if(gap>22||Math.abs(mid-cx)>6||dist(a.mean,b.mean)>150)continue;
    const iou=f=>{let q=0;for(const n of a.m){const x=n%N-a.x,y=(n/N|0)-a.y,X=b.x+(f?b.w-1-x:x);if(X>=0&&X<N&&b.S.has((b.y+y)*N+X))q++}return q/(a.m.length+b.m.length-q)},sym=Math.max(iou(0),iou(1));if(sym<.3)continue;
    const bg=cls[a.bk].c,ct=(dist(a.mean,bg)+dist(b.mean,bg))/2,area=(a.m.length+b.m.length)/2,ry=(a.y+a.h/2-top)/H,dark=lum(...bg)-lum(...a.mean);if(ct<70)continue;
    let same=0,all=0;for(let x=a.x+a.w;x<b.x;x++)for(let y=a.y;y<a.y+a.h;y++){all++;if(cid[y*N+x]===a.bk)same++}
    const s=Math.min(ct,330)/330*1.3+Math.min(area,20)/20*.9+sym+(a.share+b.share)*.7+same/Math.max(1,all)*.5+(dark>0?.35:0)-Math.abs(mid-cx)*.12-Math.abs(ry-.48)*.8-(a.w>a.h*2.2?.7:0)-(ct<140?.5:0)+Math.min(cls[a.bk].n,140)/140*.7-(dark<0?Math.min(cls[cid[a.m[0]]].n,100)/100*1.2:0)-(lum(...bg)<60&&cls[a.bk].n<200?.6:0);
    if(!best||s>best.s)best={s,a,b}}}
  if(!best||best.s<2.5)return[];
  const grow=e=>{let bg=cls[e.bk].c;const S=new Set(e.m),q=[...e.m];
    if(cls[e.bk].n<80){// 둘레가 흰자였다: 흰자까지 눈으로 보고, 그 바깥에서 살색을 다시 찾는다
      for(let i=0;i<q.length;i++){const x=q[i]%N,y=q[i]/N|0;for(const t of [q[i]-1,q[i]+1,q[i]-N,q[i]+N]){const X=t%N,Y=t/N|0;if(S.has(t)||cid[t]!==e.bk||Math.abs(X-e.x-e.w/2)>6||Math.abs(Y-e.y-e.h/2)>6)continue;S.add(t);q.push(t)}}
      const B=eyeOf([...S],bg),k={},out_=t=>t%N<B.x||t%N>=B.x+B.w||(t/N|0)<B.y||(t/N|0)>=B.y+B.h;for(const n of S)for(const t of [n-1,n+1,n+N])if(out_(t)&&A(t)&&lum(...col(t))>45)k[cid[t]]=(k[cid[t]]||0)+Math.min(cls[cid[t]].n,150);const b=Object.entries(k).sort((x,y)=>y[1]-x[1])[0];if(b){bg=cls[b[0]].c;for(let Y=B.y;Y<B.y+B.h;Y++)for(let X=B.x;X<B.x+B.w;X++){const t=Y*N+X;if(A(t)&&cid[t]!==+b[0])S.add(t)}return eyeOf([...S],bg)}}// 흰자와 눈동자 테두리까지 넓히기
    for(let i=0;i<q.length;i++){const x=q[i]%N,y=q[i]/N|0;for(const [a,b] of [[-1,0],[1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b,n=Y*N+X;if(X<e.x-3||X>e.x+e.w+2||Y<e.y-2||Y>e.y+e.h+1||S.has(n)||!A(n)||cid[n]===e.bk)continue;const c=col(n),L=lum(...c);if(cls[cid[n]].n>40||dist(c,bg)<30||L<60&&cls[cid[n]].n>22)continue;S.add(n);q.push(n)}}
    return eyeOf([...S],bg)};
  return[grow(best.a),grow(best.b)]}
const eyeOf=(m,bg)=>{const X=m.map(n=>n%N),Y=m.map(n=>n/N|0),x=Math.min(...X),y=Math.min(...Y);return{m,bg,x,y,w:Math.max(...X)-x+1,h:Math.max(...Y)-y+1}};
/* 직접 정한 네모: 둘레에서 가장 흔한 색을 살색으로 */
function boxEye(d,[x,y,w,h]){const c={};for(let Y=y-1;Y<=y+h;Y++)for(let X=x-1;X<=x+w;X++){if(X>=x&&X<x+w&&Y>=y&&Y<y+h||X<0||Y<0||X>=N||Y>=N)continue;const i=(Y*N+X)*4;if(d[i+3]<128)continue;const k=`${d[i]},${d[i+1]},${d[i+2]}`;c[k]=(c[k]||0)+(Y>=y+h/2?1.5:1)}
  const k=Object.entries(c).sort((a,b)=>b[1]-a[1])[0]?.[0],m=[];if(!k)return null;for(let Y=y;Y<y+h;Y++)for(let X=x;X<x+w;X++)if(d[(Y*N+X)*4+3]>127)m.push(Y*N+X);return m.length?{m,bg:k.split(',').map(Number),x,y,w,h}:null}
/* 기본 도트 위에 그린 그림: 머리 윤곽이 밑그림과 비슷하고 눈 자리에 무언가 그려져 있으면 원래 눈 자리를 쓴다 */
function baseEyes(d,code){const q=(code||'').split('.'),w=q.length>4&&q[4]!=='99'&&codeLook(code),B=w&&w.m?dataOf(paintLook({...w,t:0,n:0})):BASE_IMG.short?.data;if(!B)return[];let i_=0,u=0;for(let n=12*N;n<38*N;n++){const a=d[n*4+3]>127,b=B[n*4+3]>0;if(a&&b)i_++;if(a||b)u++}if(i_/u<.8)return[];
  const k={};for(let Y=32;Y<37;Y++)for(let X=14;X<36;X++){const i=(Y*N+X)*4;if(d[i+3]>127&&lum(d[i],d[i+1],d[i+2])>45&&(Y>33||X>20&&X<28)){const c=`${d[i]},${d[i+1]},${d[i+2]}`;k[c]=(k[c]||0)+1}}
  const bg=Object.entries(k).sort((a,b)=>b[1]-a[1])[0]?.[0].split(',').map(Number);if(!bg)return[];
  const E=EYE0.map(([x,y,w,h])=>{const m=[];let n=0;for(let Y=y;Y<y+h;Y++)for(let X=x;X<x+w;X++){const i=(Y*N+X)*4;if(d[i+3]<128)continue;m.push(Y*N+X);if(Math.abs(d[i]-bg[0])+Math.abs(d[i+1]-bg[1])+Math.abs(d[i+2]-bg[2])>90)n++}
    for(let Y=y-1;Y<=y+h;Y++)for(const X of [x-1,x+w]){const i=(Y*N+X)*4;if(d[i]===26&&d[i+1]===20&&d[i+2]===24&&d[i+3]>127)m.push(Y*N+X)}return{m,bg,x,y,w,h,n}}); // 네모 바로 옆으로 삐져나온 속눈썹 끝까지
  return E.every(e=>e.n>5)?E:[]}
const autoEyes=(d,code)=>{const b=baseEyes(d,code);return b.length?b:findEyes(d)};
const eyesOf=(d,code)=>{const s=eyeSet(code);return s.mode===2?[]:s.mode===1?s.b.map(b=>boxEye(d,b)).filter(Boolean):autoEyes(d,code)};
/* 눈 위로 내려온 머리카락은 눈에서 뺀다: 눈 위쪽에 많이 쓰인 색이면서 눈 바깥의 머리와 이어져 있는 점.
   머리와 떨어져 가로로 누운 줄은 속눈썹으로 보고 눈에 넣어 둔다 */
function offHair(d,e,T){const col=n=>[d[n*4],d[n*4+1],d[n*4+2]],near_=(a,b,k)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])+Math.abs(a[2]-b[2])<k,cnt=new Map();
  for(let n=0;n<e.y*N;n++)if(d[n*4+3]>127){const c=col(n);if(!T.some(q=>near_(c,q,24)))cnt.set(c.join(),(cnt.get(c.join())||0)+1)}
  const all=[...cnt.values()].reduce((a,b)=>a+b,0),pal=[...cnt].filter(q=>q[1]>Math.max(7,all*.05)).map(q=>q[0].split(',').map(Number)),S=new Set(e.m),is=n=>n>=0&&n<N*N&&d[n*4+3]>127&&pal.some(c=>near_(c,col(n),3));if(!pal.length)return e;e={...e,pal};
  const keep=new Set(),st=[];for(const n of e.m)if(is(n)&&[n-N-1,n-N,n-N+1,n-1,n+1].some(t=>!S.has(t)&&is(t))){keep.add(n);st.push(n)}
  while(st.length){const n=st.pop();for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){const t=n+b*N+a;if(S.has(t)&&!keep.has(t)&&is(t)){keep.add(t);st.push(t)}}}
  for(let y=e.y;y<e.y+e.h;y++)for(let x=e.x;x<e.x+e.w;x++){let w=0,up=0;while(keep.has(y*N+x+w)&&x+w<e.x+e.w){if(is((y-1)*N+x+w))up++;w++}if(w>3&&up<w/2)for(let i=0;i<w;i++)if(!is((y-1)*N+x+i))keep.delete(y*N+x+i);x+=w}
  const ink=e.m.filter(n=>!near_(col(n),e.bg,60));return !keep.size||ink.filter(n=>!keep.has(n)).length<ink.length*.3?e:{...e,m:e.m.filter(n=>!keep.has(n)),hair:keep}}
/* 얼굴의 피부색들: 두 눈의 둘레와 바로 아래에서 넓게 쓰인 색. 반반 피부면 두 가지가 나온다. 눈 옆에는 없고 아래에만 있는 색은 볼터치로 본다 */
function skinTones(d,E){const S=new Set(E.flatMap(e=>e.m)),side=new Map(),low=new Map(),x0=Math.min(...E.map(e=>e.x))-1,x1=Math.max(...E.map(e=>e.x+e.w))+1,y0=Math.min(...E.map(e=>e.y)),y1=Math.max(...E.map(e=>e.y+e.h));let all=0,lows=0;
  for(let y=y0;y<y1+3&&y<N;y++)for(let x=Math.max(0,x0-3);x<Math.min(N,x1+3);x++){const n=y*N+x,i=n*4,wide=x<x0||x>=x1;if(d[i+3]<128||S.has(n)||wide&&y>=y1-2)continue;const k=`${d[i]},${d[i+1]},${d[i+2]}`;if(!wide)all++;if(y>=y1){low.set(k,(low.get(k)||0)+1);lows++}else if(y<y1-2)side.set(k,(side.get(k)||0)+1);else side.set(k,side.get(k)||0)}
  return[...E.map(e=>e.bg),...[...low].filter(([k,n])=>n>=lows*.08&&side.get(k)&&n+side.get(k)>=all*.1).map(q=>q[0].split(',').map(Number))]}
/* 눈을 지운 자리를 칸마다 채울 색. 위아래로 가장 가까운 피부색을 쓰고, 눈을 지나는 흉터는 위에서 아래로 이어 준다 */
function lidFill(d,e,T){const S=new Set(e.m),col=n=>[d[n*4],d[n*4+1],d[n*4+2]],same=(a,b,k=10)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])+Math.abs(a[2]-b[2])<k,in_=(x,y)=>x>=0&&y>=0&&x<N&&y<N&&d[(y*N+x)*4+3]>127,free=(x,y)=>in_(x,y)&&!S.has(y*N+x)&&!e.hair?.has(y*N+x),out=new Map(),near=[];
  for(let y=e.y-3;y<e.y+e.h+4;y++)for(let x=e.x-4;x<e.x+e.w+4;x++)if(free(x,y)){const c=col(y*N+x);if(T.some(q=>same(c,q)))near.push([x,y,c])}
  for(const n of e.m){const x=n%N,y=n/N|0;let b=e.bg,m=1e9;for(const [X,Y,c] of near){const q=(X-x)**2*3+(Y-y)**2;if(q<m){m=q;b=c}}out.set(n,b)}
  // 흉터: 피부색도 머리색도 아닌 같은 색이 눈 바로 위와 바로 아래에 모두 있다
  const row=(y,dy)=>{const M={};for(let k=0;k<2;k++)for(let x=e.x-2;x<e.x+e.w+2;x++)if(free(x,y+dy*k)){const c=col((y+dy*k)*N+x);if(T.some(q=>same(c,q)))continue;const q=M[c.join()]||={x0:99,x1:0,k};if(q.k!==k)continue;q.x0=Math.min(q.x0,x);q.x1=Math.max(q.x1,x)}return M},U=row(e.y-1,-1),D=row(e.y+e.h,1),hairy=e.pal||[];
  for(const k in U){if(!D[k])continue;const c=k.split(',').map(Number),a=U[k],b=D[k];if(lum(...c)<45||hairy.some(q=>same(q,c))||a.x1-a.x0>4||b.x1-b.x0>4)continue;for(let y=e.y;y<e.y+e.h;y++){const q=(y-e.y+1)/(e.h+1),l=Math.round(a.x0+(b.x0-a.x0)*q),r=Math.round(a.x1+(b.x1-a.x1)*q);for(let x=l;x<=r;x++)if(out.has(y*N+x))out.set(y*N+x,c)}}
  return out}
/* full: 지금 보이는 모습, bare: 모자를 뺀 모습. 모자나 안경에 가린 점은 덮지 않는다 */
function shutEyes(full,bare,code){const d=dataOf(bare),E0=eyesOf(d,code);if(!E0.length)return full;const T=skinTones(d,E0),E=E0.map(e=>offHair(d,e,T));const f=dataOf(full),out=new ImageData(new Uint8ClampedArray(f),N,N),o=out.data;
  const put=(n,c)=>{const i=n*4;if(f[i+3]&&f[i]===d[i]&&f[i+1]===d[i+1]&&f[i+2]===d[i+2])o.set([...c,255],i)};
  for(const e of E){if(e.h<2)continue;const F=lidFill(d,e,T),own=[0,1,2].map(j=>Math.round(e.m.reduce((s,n)=>s+d[n*4+j],0)/e.m.length));for(const [n,c] of F)put(n,c);
    const y=e.y+Math.min(e.h-1,Math.floor(e.h*.55));for(let x=e.x;x<e.x+e.w;x++){const n=y*N+x;if(d[n*4+3]>127&&!e.hair?.has(n)){const c=F.get(n)||e.bg,L=lum(...c);put(n,L>=95?[42,32,32]:L>45?c.map(v=>Math.round(v*.35)):own)}}}
  const c=mkc(N,N);c.getContext('2d').putImageData(out,0,0);return c}
