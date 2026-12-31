/* 도트 그림: 캐릭터, 창밖 풍경, 객차, 승강장, 물건. 모든 좌표는 1칸 = 도트 1개. */
const N=50, RH=250;
const mkc=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const px=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w,h)};
const TAU=Math.PI*2;
function rng(seed){let s=(seed*7919+17)%2147483647||1;return()=>(s=s*16807%2147483647)/2147483647}
const mix=(a,b,k)=>{const f=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=f(a),B=f(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('')};

/* ===== 캐릭터: 회사 웹게임의 기본 도트(숏컷, 장발)를 그대로 쓰고 색과 옷만 입힌다 ===== */
const BASE_SRC={short:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAYAAAAeP4ixAAAACXBIWXMAAC4jAAAuIwF4pT92AAAAG3RFWHRTb2Z0d2FyZQBDZWxzeXMgU3R1ZGlvIFRvb2zBp+F8AAADDElEQVRoge2ZMWvbQBTH/2eDwXYCKkSLjo4liyCj1L3gxWM/Qj9WP0LHLIbslUeBF9NRSIsDFSSWwIOvg3OXJ0W2TvYpVoP/k+/07u797r17kiUmhMBHELuAdEwXkK7pAtI1XUC6pgtI13QBqRPnXE0cxzFrZRGiVkA45yKOY/aeMK2nloTZByKhT13HCAjdeSkakXJ0yjZnBSmnTZWjOjKVco1BjnW4TqcCaYNUHVwdqCzLMBqNtB2iczeB0wKhVahJGjWFoGoaoUap1SStsiwDgAKILtgxadYqSJXTTaJkPLWA4yHKjnca5JCzdSB1YLow2od937UqRw6BVPUdgnkXEJ1zoAsCoHIuYyBNIH7/+omv339op1q8DMFv7/bO1wTGGEi8DNXvT5+/YDQaKZt9ztP2WUDkokmSwHEcJEkCz/Mwn88BAOJpVbnTWZYhTVMAgOM4AIAkSVT7FBgtkPLdnDoEQEFQGMuy3qQTHed5HqIoKsDQMRRA53HlqPIrHVqtVgCA6XSKIAjg+z4AYD6fF6IC7FKIXdvwPK9gG0URwjCEbdt7QXT8O6pqyR2kIDISnucheLjfjXsBkecgXobwvxVt7+93trZtA3hNudZA5HlQCyxD4OoGAOD7fiWIhKGFoAwSBMHuwvNjAV6u1woITZcyCBUFAXZV7G/0R4EUbAkITcVWQJQxYwJ4DT/daRPit3cqbYUQ7T3Gq0GMCfG0ajyudt5ruzGAGnvsf3bTMKdAACe+RZGpZkKnQAAGXgcxxgStZuv1GuPxGLPZDM5wq/qTvIfJZKKuU/s0Tc/7XqsMIfXiHBaLhepzXReWZRUgSvbni0gViNzxOI4B7B475GMJ5/xNROSYzoFIxySMBNkHIe3PCrJYLITruqrNOS84V+W0lIzYyzxwXfe8hx3Pj2oCemeuU+FmenXTjZfYUpZliV6vh8FgoPo2m41q9/t95HmO7XZrpFJRGQcZj8fI81z1DYfDN21TJZeqFZA6/ZcgbZXbsox/sbIsqzBhmqasqs/oovhAX3X/AYwK2rvKJGiaAAAAAElFTkSuQmCC',long:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAYAAAAeP4ixAAAACXBIWXMAAC4jAAAuIwF4pT92AAAAG3RFWHRTb2Z0d2FyZQBDZWxzeXMgU3R1ZGlvIFRvb2zBp+F8AAADCUlEQVRoge2ZsY6bQBCGf2zJku2cRKTQgFJG1yBdCekjubkyj5DHyiOkdIN0faBEcmOlRNA4UpASQHJhUji7HvYWWGywUeS/AnZg59uZHZZFK8sS/4O0O8jIdAcZm+4gY9MdZGy6g4xNd5A2WZbFHxzHsTZIJ0SDgFiWVcZxrF0TZvDUYjB1IAz60n56AaEjz0QjIkZHtLkpiJg2MkdV1FfKdQY51+E2XQqkDCKbuCpQeZ5jsVgoO0Sf3QVOCYRWoS5p1BWCqmuEOqVWl7TK8xwAKiCqYOek2aAgMqe7RKn31ALOhxAdHzVIk7NtIG1gqjDKk72uTeZIE4jsWhPMVUBU5oEqCADps3oD6QLx/dtXfPz8RTnV4m0I6/Gp9nldYHoDibchP377/gMWiwW3qXOent8EhHWaJAlM00SSJHAcB0EQAADK3zvpSOd5jjRNAQCmaQIAkiTh55fAKIGIb3PqEAAOQWF0XX+VTvQ+x3EQRVEFht5DAVSWK2eVX+bQbrcDADw/P8P3fbiuCwAIgqASFeCYQtqDAcdxKrZRFCEMQxiGUQui4t9ZVYuNIAVhkXAcB/7L+njfPxA2D+JtCPdT1Xa9PtoahgHglHKDgbD5wDvYhsCbdwAA13WlIAyGFgIRxPf9Y8OfnxV41t8gIDRdRBAqCgIcq9iv6AcHqdgSEJqKg4BwY00rgVP46Uj3IevxiadtWZbDL+NZdPqW9mCcBmmo7xHZhO8ThkIAVwQBTtWrD4nVCrjyMl6sZlmWYblcwvM8mPPDya6YYLVa8XbRXqZBv9mbIKhzaZpis9nwa7ZtQ9d1qdMymK57Xr2DMKfiOAZwXHawZYllWVKn60BUAAYDEWEYSB3EKEA8z4Nt29Su0TnBUX682WywWq3E9uuBANWXIn0zt6ntvpvua2VZhslkgtlsxq/t93t+Pp1OURQFDodDY7SAK4A07TSydCqKgl+bz+evzttK7jk79IOAtOnmIFQyGNXSWgdyyY78xT96xChlWVZpT9NU03W90gmDGMWPnrHpL8ylNcoFsvf0AAAAAElFTkSuQmCC'};
const BASE_IMG={};
const basesReady=Promise.all(Object.entries(BASE_SRC).map(([k,s])=>new Promise(r=>{const im=new Image();im.onload=()=>{const c=mkc(N,N),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);BASE_IMG[k]=g.getImageData(0,0,N,N);r()};im.src=s})));
const HAIRS=[['검정','#1a1a1a'],['밤색','#5b3626'],['금빛','#d2a452'],['은빛','#aeb6c8'],['붉은빛','#9a3b32'],['남색','#2c3b6e'],['분홍','#d98ba0'],['이끼색','#4e6b50']];
const EYES=[['잿빛','#373737'],['파랑','#3b6fb5'],['초록','#3f7d58'],['호박','#a86a24'],['보라','#6f519c'],['장미','#b0485a']];
const SKINS=[['밝은 톤','#fff3eb'],['살구 톤','#f7d9c0'],['꿀 톤','#dba77c'],['갈색 톤','#9a6545']];
const OUTFITS=[
  {n:'검은 정장',top:'#1a1a1a',leg:'#1a1a1a'},
  {n:'여행 코트',top:'#b3834f',leg:'#4b3a30',x:g=>{px(g,17,38,5,3,'#c99a63');px(g,27,38,5,3,'#c99a63');for(let y=43;y<47;y++){px(g,18,y,5,1,y===46?'#8f6538':'#b3834f');px(g,26,y,5,1,y===46?'#8f6538':'#b3834f')}px(g,22,42,1,1,'#f0d08a')}},
  {n:'차장 제복',top:'#24366b',leg:'#1b2546',x:g=>{for(const y of [40,42]){px(g,22,y,1,1,'#e8c46a');px(g,26,y,1,1,'#e8c46a')}px(g,17,38,3,1,'#e8c46a');px(g,29,38,3,1,'#e8c46a')}},
  {n:'벨벳 드레스',top:'#8b2f45',leg:'#8b2f45',x:g=>{for(let y=43;y<48;y++){const k=y-43;px(g,18-k,y,13+k*2,1,y===47?'#e9c9c0':y===46?'#6d2134':'#8b2f45');px(g,20,y,1,1,'#6d2134');px(g,28,y,1,1,'#6d2134')}px(g,24,39,1,2,'#f0d08a')}},
  {n:'조끼와 셔츠',top:'#e9e2d2',leg:'#6b5139',x:g=>{px(g,20,38,3,6,'#56745c');px(g,26,38,3,6,'#56745c');px(g,24,40,1,2,'#a53a3a')}},
  {n:'하늘색 원피스',top:'#8db7dc',leg:'#8db7dc',x:g=>{for(let y=43;y<48;y++){const k=y-43;px(g,18-k,y,13+k*2,1,y===47?'#ffffff':y===46?'#6f9ac2':'#8db7dc')}px(g,21,38,7,2,'#ffffff');px(g,24,40,1,1,'#e0606b')}},
];
const HATS=[
  {n:'없음'},
  {n:'실크해트',x:g=>{px(g,16,5,17,13,'#23212b');px(g,16,5,17,1,'#46424f');px(g,17,6,2,9,'#383441');px(g,16,14,17,3,'#8b2f45');px(g,11,18,27,2,'#23212b');px(g,11,18,27,1,'#46424f')}},
  {n:'베레모',x:g=>{px(g,14,11,20,2,'#a53a3a');px(g,11,13,26,4,'#a53a3a');px(g,12,17,25,2,'#7d2828');px(g,16,12,8,1,'#c45a52');px(g,24,9,2,2,'#7d2828')}},
  {n:'차장 모자',x:g=>{px(g,13,10,23,5,'#24366b');px(g,14,9,21,1,'#3a5196');px(g,12,15,25,2,'#e8c46a');px(g,12,17,25,2,'#17203f');px(g,14,19,21,1,'#0d1226');px(g,23,11,3,3,'#e8c46a')}},
  {n:'큰 리본',x:g=>{px(g,30,12,4,6,'#d98ba0');px(g,37,12,4,6,'#d98ba0');px(g,29,11,3,8,'#e8a9b8');px(g,39,11,3,8,'#e8a9b8');px(g,34,13,3,4,'#a95670')}},
  {n:'꽃 화관',x:g=>{[[12,20],[16,18],[20,17],[24,17],[28,17],[32,18],[36,20]].forEach(([x,y],i)=>{px(g,x-1,y+1,4,1,'#5f8f63');const c=['#f3d9df','#f2c66c','#e39aa0'][i%3];px(g,x-1,y,3,1,c);px(g,x,y-1,1,3,c);px(g,x,y,1,1,'#fff7dd')})}},
];
const DEFLOOK={b:'short',h:0,e:0,s:0,o:1,t:0};
const idx=(v,a)=>Number.isInteger(v)&&v>=0&&v<a.length?v:0;
const off=(v,a,b)=>Number.isInteger(v)?Math.max(a,Math.min(b,v)):0;
const paintHat=(g,l)=>{g.save();g.translate(l.x||0,l.y||0);HATS[l.t].x?.(g);g.restore()};
const SCARVES=[{n:'없음'}],TAILS=[{n:'없음'}];
const normLook=l=>{const m=idx(l?.m,HSTY),k=m>1?m:0;return{b:k?HSTY[k].b:l?.b==='long'?'long':'short',m:k,v:idx(l?.v,EYSH),h:idx(l?.h,HAIRS),e:idx(l?.e,EYES),s:idx(l?.s,SKINS),o:OUTFITS[idx(l?.o,OUTFITS)].gone?1:idx(l?.o,OUTFITS),t:HATS[idx(l?.t,HATS)].gone?0:idx(l?.t,HATS),x:off(l?.x,-14,14),y:off(l?.y,-8,20),n:idx(l?.n,SCARVES),r:idx(l?.r,TAILS)}}; // x, y: 모자를 옮긴 칸 수. m: 머리 모양, v: 눈 모양(hair.js)
/* 몸(옷·손)은 38줄 아래의 숏컷 밑그림과 같다. 장발은 그 바깥이라 옷 색도 장식도 닿지 않는다 */
const bodyAt=i=>i/4>=38*N&&BASE_IMG.short.data[i+3]>0;
const clothAt=i=>{const d=BASE_IMG.short.data;return bodyAt(i)&&d[i]===d[i+1]};
function paintLook(l,shut){
  const im=BASE_IMG[l.m?'short':l.b],c=mkc(N,N),g=c.getContext('2d',{willReadFrequently:true}),out=new ImageData(N,N);if(!im)return c;
  const O=OUTFITS[l.o],hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
  const H=HAIRS[l.h][1],SK=SKINS[l.s][1];
  const C={h0:hx(H),h1:hx(mix(H,'#000000',.38)),line:hx(mix(H,'#000000',.72)),top:hx(O.top),topD:hx(mix(O.top,'#000000',.32)),leg:hx(O.bare?SK:O.leg),legD:hx(O.bare?mix(SK,'#7a4a3a',.22):mix(O.leg,'#000000',.32)),eye:hx(EYES[l.e][1]),eyeL:hx(mix(EYES[l.e][1],'#ffffff',.45)),lash:[26,20,24],white:[255,255,255],gray:[211,211,211],shine:hx(mix(SK,'#ffffff',.75)),edge:hx(mix(SK,'#3a1c18',l.s===3?.72:.78)),tie:l.h===4||l.h===6?[92,158,206]:[224,92,110],skin:hx(SK),skinD:hx(mix(SK,'#7a4a3a',.22))};
  const put=(n,k)=>out.data.set([...C[k],255],n*4),eyeOwn=l.m||l.v||shut;if(l.m)hairHead(l,'back',put);
  for(let y=l.m?38:0;y<N;y++)for(let x=0;x<N;x++){
    const i=(y*N+x)*4,r=im.data[i],a=im.data[i+3];if(!a)continue;
    const body=bodyAt(i),gray=r===im.data[i+1]&&r===im.data[i+2];let q=[r,im.data[i+1],im.data[i+2]];
    if(eyeOwn&&y>27&&y<34&&gray&&(r===0||r>29)&&(x>12&&x<22||x>26&&x<36))q=C.skin;
    else if(!gray)q=r===255?C.skin:C.skinD;
    else if(r===55)q=C.eye;
    else if(r===211&&y<44&&y>37)q=x<18||x>30?[211,211,211]:C.skinD;
    else if(r===0)q=l.h||l.o?(body?C.topD:C.line):q;
    else if(r<30){if(body)q=y<44?(r===26?C.top:C.topD):(r===26||r===23?C.leg:C.legD);else{q=r===26?C.h0:C.h1}}
    out.data.set([...q,255],i);
  }
  if(eyeOwn){const s=C.skin,d=out.data;eyePaint(l,shut,(n,k)=>{const i=n*4;if(d[i]===s[0]&&d[i+1]===s[1]&&d[i+2]===s[2]&&d[i+3])put(n,k)})}if(l.m)hairHead(l,'front',put);
  g.putImageData(out,0,0);O.x?.(g,l);const V=SCARVES[l.n];if(!V.face)V.x?.(g);paintHat(g,l);if(V.face)V.x(g);return c;
}
/* 직접 그리거나 넣은 그림: "그림주소#그릴 때의 모습.덧입기". 옷 번호 99는 밖에서 가져온 그림, 덧입기 1은 고른 옷을 그림 위에 입힌 상태 */
const lookCode=l=>{l=normLook(l);return[l.b[0]+(l.m||l.v?l.m+'_'+l.v:''),l.h,l.e,l.s,l.o,l.t,l.x,l.y].join('.')};
const lookKey=l=>lookCode(l)+'.'+normLook(l).n;
const codeLook=c=>{const q=(c||'').split('.'),z=q[0].slice(1).split('_');return normLook({b:q[0][0]==='l'?'long':'short',m:+z[0]||0,v:+z[1]||0,h:+q[1],e:+q[2],s:+q[3],o:+q[4],t:+q[5],x:+q[6],y:+q[7],n:+q[9]})}; // q[8]은 덧입기, q[9]는 목도리
const artC=new Map(),dataOf=c=>c.getContext('2d').getImageData(0,0,N,N).data;
/* 숏컷 그림의 38줄 아래에는 몸과 옷만 있다: 그대로 떼면 치마와 망토까지 온전한 옷 한 벌 */
function garment(l,skin){const d=dataOf(paintLook({...l,b:'short',m:0,v:0,t:0,n:0})),BR=OUTFITS[l.o].bare&&skin&&[1,3,5].map(i=>parseInt(SKINS[l.s][1].slice(i,i+2),16)),p=dataOf(paintLook({...l,b:'short',m:0,v:0,t:0,o:0,n:0})),o=new ImageData(N,N);
  for(let i=38*N*4;i<d.length;i+=4){if(!d[i+3])continue;const bare=bodyAt(i)&&!clothAt(i)&&d[i]===p[i]&&d[i+1]===p[i+1]&&d[i+2]===p[i+2];if(bare&&!skin)continue;o.data.set(bare||BR&&d[i]===BR[0]&&d[i+1]===BR[1]&&d[i+2]===BR[2]?[...skin,255]:[d[i],d[i+1],d[i+2],255],i)}
  const c=mkc(N,N);c.getContext('2d').putImageData(o,0,0);return c}
/* 모자만 따로 칠한 자국: [칸, 색] */
const hatC=new Map(),hatPx=(t,old='')=>{let s=hatC.get(t+'/'+old);if(!s){const c=mkc(N,N),g=c.getContext('2d',{willReadFrequently:true});s=[];HATS[t].x?.(g);const d=dataOf(c);for(let i=0;i<d.length;i+=4)if(d[i+3]>200)s.push([i/4,d[i],d[i+1],d[i+2]]);hatC.set(t+'/'+old,s)}return s};
/* 그림 속에 이미 그려져 있는 머리띠를 찾아 지운다. 새로 고른 것과 두 개가 겹치지 않게 한다 */
function offHat(d,was,skip){let best=null;for(let t=1;t<HATS.length;t++){if(t===skip)continue;const S=hatPx(t);if(S.length<14)continue;for(let oy=-4;oy<=4;oy++)for(let ox=-4;ox<=4;ox++){let hit=0,bad=0;const lim=S.length*.2;for(const [n,r,g,b] of S){const x=n%N+ox,y=(n/N|0)+oy,i=(y*N+x)*4;if(x>=0&&y>=0&&x<N&&y<N&&d[i+3]&&Math.abs(d[i]-r)+Math.abs(d[i+1]-g)+Math.abs(d[i+2]-b)<9)hit++;else if(++bad>lim)break}if(bad<=lim&&(!best||hit>best.hit))best={t,ox,oy,hit}}}
  if(!best)return;const L=new Set(hatPx(best.t).map(([n])=>n+best.ox+best.oy*N)),B=dataOf(paintLook({...was,t:0,n:0}));let same=0,all=0;for(let n=0;n<38*N;n++)if(!L.has(n)&&B[n*4+3]){all++;const i=n*4;if(d[i+3]&&Math.abs(d[i]-B[i])+Math.abs(d[i+1]-B[i+1])+Math.abs(d[i+2]-B[i+2])<9)same++}
  const src=new Uint8ClampedArray(d);for(const n of L){const i=n*4;if(!B[i+3]){d[i+3]=0;continue}let j=i;if(same<all*.5){let m=1e9;for(let y=-7;y<=7;y++)for(let x=-7;x<=7;x++){const q=n+x+y*N,X=n%N+x;if(X<0||X>=N||q<0||q>=N*N||L.has(q)||!src[q*4+3])continue;const e=x*x+y*y;if(e<m){m=e;j=q*4}}for(let k=0;k<4;k++)d[i+k]=src[j+k]}else for(let k=0;k<4;k++)d[i+k]=B[i+k]}}
/* 모양을 고친 머리띠(was: 고치기 전 그리기)가 그림에 그대로 남아 있으면 새 모양으로 바꾼다 */
const hatWas=t=>{const c=mkc(N,N),g=c.getContext('2d',{willReadFrequently:true}),s=[];HATS[t].was(g);const d=dataOf(c);for(let i=0;i<d.length;i+=4)if(d[i+3]>200)s.push([i/4,d[i],d[i+1],d[i+2]]);return s};
function hatNew(d,was){const t=was.t;if(!HATS[t]?.was)return;const W=hatWas(t),S=hatPx(t),at=n=>{const x=n%N+was.x,y=(n/N|0)+was.y;return x<0||y<0||x>=N||y>=N?-1:(y*N+x)*4},eq=([n,r,g,b])=>{const i=at(n);return i>=0&&d[i+3]>200&&d[i]===r&&d[i+1]===g&&d[i+2]===b},a=W.filter(eq),b=S.filter(eq);
  if(a.length<W.length*.6||a.length/W.length<=b.length/S.length)return;const B=dataOf(paintLook(was));for(const [n] of a){const i=at(n);for(let j=0;j<4;j++)d[i+j]=B[i+j]}for(const [n,r,g,b] of S){const i=at(n);if(i>=0)d.set([r,g,b,255],i)}}
/* 옷을 뒤집거나 모자를 내리기 전에 그린 그림: 덧칠하지 않은 칸을 새 모양으로 바꾼다. 모자가 새 자리로 갈 때는 덧칠한 머리카락 위에도 온전히 씌운다 */
function newWear(d,was){const o_=TURNED.has(OUTFITS[was.o].n),t=was.t;if(!o_&&!t)return;turnWas=1;const A=dataOf(paintLook(was)),W=t?hatPx(t,1):[];turnWas=0;const B=dataOf(paintLook(was)),S=t?hatPx(t):[];
  const at=n=>{const x=n%N+was.x,y=(n/N|0)+was.y;return x<0||y<0||x>=N||y>=N?-1:y*N+x},eq=(i,r,g,b)=>d[i+3]>200&&d[i]===r&&d[i+1]===g&&d[i+2]===b,hits=L=>L.filter(([n,...c])=>at(n)>=0&&eq(at(n)*4,...c)).length,a=hits(W),b=hits(S),hat=a>W.length*.6&&a/W.length>b/S.length;
  const skip=new Set();if(hat)for(const [n,...c] of W)if(at(n)>=0&&!eq(at(n)*4,...c))skip.add(n+HATDY*N);
  for(let i=hat?0:o_?38*N*4:d.length;i<d.length;i+=4)if(d[i+3]===A[i+3]&&d[i]===A[i]&&d[i+1]===A[i+1]&&d[i+2]===A[i+2])for(let j=0;j<4;j++)d[i+j]=B[i+j];
  if(hat)for(const [n,r,g,b] of S)if(at(n)>=0&&(TURNED.has(HATS[t].n)||!skip.has(n)))d.set([r,g,b,255],at(n)*4)}
function wearArt(src,code,now){
  const q=code.split('.'),was=codeLook(code),own=q[4]==='99',on=q[8]==='1',c=mkc(N,N),g=c.getContext('2d',{willReadFrequently:true}),out=new ImageData(new Uint8ClampedArray(src.data),N,N),d=out.data;
  if(now.t&&(own||now.t!==was.t))offHat(d,was,own?0:was.t);
  if(!own){newWear(d,was);hatNew(d,was)}
  if(!own){const B0={...now,...(on?{}:{o:was.o}),...(SCARVES[now.n].face?{n:0}:{})};
    if(was.b==='long'&&!was.m){const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),L=rgb(OUTFITS[was.o].leg),H=rgb(HAIRS[was.h][1]); // 예전에 그린 장발 그림: 머리카락에 번져 있던 옷 색을 머리색으로
      for(let y=44;y<N;y++)for(let x=16;x<34;x++){const i=(y*N+x)*4;if(!bodyAt(i)&&BASE_IMG.long.data[i+3]&&d[i]===L[0]&&d[i+1]===L[1]&&d[i+2]===L[2])[d[i],d[i+1],d[i+2]]=H}}
    if(lookKey(was)!==lookKey(B0)){const A=dataOf(paintLook(was)),B=dataOf(paintLook(B0));
      for(let i=0;i<d.length;i+=4)if(d[i+3]===A[i+3]&&(!A[i+3]||Math.abs(d[i]-A[i])+Math.abs(d[i+1]-A[i+1])+Math.abs(d[i+2]-A[i+2])<4))for(let j=0;j<4;j++)d[i+j]=B[i+j];
      if(was.t&&now.t!==was.t)for(const [n] of hatPx(was.t)){const x=n%N+was.x,y=(n/N|0)+was.y,i=(y*N+x)*4;if(x>=0&&y>=0&&x<N&&y<N)for(let j=0;j<4;j++)d[i+j]=B[i+j]}}} // 머리띠 자리에 덧칠했더라도 머리띠를 바꾸면 함께 벗는다
  let skin=null;
  if(own&&on){const k=(35*N+24)*4;skin=d[k+3]&&d[k]+d[k+1]+d[k+2]>240?[d[k],d[k+1],d[k+2]]:[1,3,5].map(i=>parseInt(SKINS[now.s][1].slice(i,i+2),16));
    // 원래 옷이 새 옷 밖으로 삐져나오지 않게: 얼굴 쪽에 없는 색과, 머리카락에서 떨어져 나온 점을 지운다
    const key=i=>d[i]<<16|d[i+1]<<8|d[i+2],up=new Set(),keep=new Uint8Array(N*N),st=[];for(let i=0;i<34*N*4;i+=4)if(d[i+3])up.add(key(i));
    const ok=n=>d[n*4+3]&&(n<38*N||!bodyAt(n*4)&&up.has(key(n*4)));for(let n=0;n<38*N;n++)if(ok(n)){keep[n]=1;st.push(n)}
    while(st.length){const n=st.pop(),x=n%N,y=n/N|0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const a=x+i,b=y+j,m=b*N+a;if(a<0||b<0||a>=N||b>=N||keep[m]||!ok(m))continue;keep[m]=1;st.push(m)}}
    for(let n=38*N;n<N*N;n++)if(!keep[n])d[n*4+3]=0}
  g.putImageData(out,0,0);if(on)g.drawImage(garment(now,skin),0,0);
  const V=SCARVES[now.n];if(now.n&&!V.face&&(own||on||now.n!==was.n))V.x(g);
  if(now.t&&(own||now.n!==was.n||now.t!==was.t||now.x!==was.x||now.y!==was.y))paintHat(g,now);if(V.face)V.x(g);return c;
}
const sprC=new Map();
function framesOf(src,shut){ // 서기, 왼발, 오른발, 눈 감기
  const f=[src];
  for(const s of [0,1]){const c=mkc(N,N),g=c.getContext('2d'),x=s?24:18;g.drawImage(src,0,0);g.clearRect(x,45,6,5);g.drawImage(src,x,45,6,3,x,45,6,3);f.push(c)}
  f.push(shut);return f;
}
const framesL=l=>framesOf(paintLook(l),paintLook(l,1));
/* 꼬리와 날개는 몸 뒤에. 두 자세를 번갈아 살랑인다 */
/* 방울 목걸이: 걸을 때마다 방울이 좌우로 흔들린다 */
function belled(s,B){return s.belled||={...s,tails:null,f:s.f.map((im,i)=>{const c=mkc(N,N),g=c.getContext('2d');g.drawImage(im,0,0);B(g,[0,-2,2,0][i]);return c})}}
/* 앞치마: 걸을 때마다 밑단이 위아래로 팔랑인다. sway=[왼쪽 칸, 너비, 밑단 줄, 앞치마에 가려 있던 옷 색]. 몸이 떠오르는 걸음(2)에 밑단도 한 칸 들린다 */
function swayed(s,[x,w,y,c]){return s.swayed||={...s,tails:null,f:s.f.map((im,i)=>{if(i!==2)return im;const o=mkc(N,N),g=o.getContext('2d');g.drawImage(im,0,0);g.clearRect(x,y,w,1);for(let X=x;X<x+w;X++)if(bodyAt((y*N+X)*4))px(g,X,y,1,1,c);g.drawImage(im,x,y,w,1,x,y-1,w,1);return o})}}
/* 토끼 꼬리: 잠깐 가만히 있다가 짧게 두 번 쫑긋. 걸을 때는 더 자주 */
const twitch=(t,walk)=>{const q=t%(walk?520:1500);return q<130||q>250&&q<380};
function sprite(look,art){const r=normLook(look).r,B=SCARVES[normLook(look).n].bell;let s=bodySprite(look,art);if(s&&B)s=belled(s,B);const o=normLook(look).o,q=(art||'').split('#')[1]?.split('.')||[];if(s&&OUTFITS[o].sway&&(q[4]!=='99'||q[8]==='1'))s=swayed(s,OUTFITS[o].sway);const B0=OUTFITS[o].flip&&r&&!/날개$|^토끼 꼬리$/.test(TAILS[r].n)?null:OUTFITS[o].rear,B_=B0&&(normLook(look).b==='long'&&!OUTFITS[o].dive&&!OUTFITS[o].still?(g,w)=>{g.save();g.translate(-5,0);B0(g,w);g.restore()}:B0),R_=r&&!(OUTFITS[o].flip&&TAILS[r].n==='토끼 꼬리')&&TAILS[r],T=R_&&B_?{tw:R_.tw,x:(g,w)=>{if(/날개$/.test(R_.n)){B_(g,w);R_.x(g,w)}else{R_.x(g,w);B_(g,w)}}}:R_||B_&&{x:B_};if(!T||!s)return s;const m=s.tails||={},rk=r+'o'+o;return m[rk]||={...s,tw:T.tw,...Object.fromEntries(['f','g'].map((k,w)=>[k,s.f.map(im=>{const c=mkc(N,N),g=c.getContext('2d');T.x(g,w);g.drawImage(im,0,0);return c})]))}}
function bodySprite(look,art){
  const l=normLook(look),key=(art||'')+lookKey(l);let s=sprC.get(key);if(s)return s;
  if(!BASE_IMG.short)return null;
  if(art){const [url,code]=art.split('#'),a=artC.get(url);
    if(!a){artC.set(url,'loading');const im=new Image();im.onload=()=>{const c=mkc(N,N),g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingEnabled=false;const z=Math.min(1,N/im.width,N/im.height),w=Math.round(im.width*z),h=Math.round(im.height*z);g.drawImage(im,(N-w)>>1,N-h,w,h);artC.set(url,g.getImageData(0,0,N,N));globalThis.onArt?.()};im.src=url}
    if(!a||a==='loading')return{f:framesL(l)};
    const c=wearArt(a,code||'',l);s={f:[c,c,c,shutEyes(c,l.t||SCARVES[l.n].face?wearArt(a,code||'',{...l,t:0,n:SCARVES[l.n].face?0:l.n}):c,code)],custom:1};sprC.set(key,s)}
  else{s={f:framesL(l)};sprC.set(key,s)}
  if(sprC.size>120)sprC.delete(sprC.keys().next().value);
  return s;
}
/* 물에 몸을 담그고 춤출 때(wade): 위로는 한 칸만 들썩이고 좌우로 살랑인다 */
const wadeX=(o,t)=>o.dance?Math.round(Math.sin(t/320)*3):0;
function drawChar(g,sp,x,y,face,t,o={}){
  if(!sp)return;x=Math.round(x);y=Math.round(y);
  if(!o.noShadow){g.fillStyle='rgba(5,8,20,.32)';g.beginPath();g.ellipse(x,y,12,3,0,0,TAU);g.fill()}
  let fr=0,dy=0;
  if(o.walk){fr=1+(Math.floor(t/130)%2);dy=-(Math.floor(t/130)%2)}
  else if(o.dance){dy=o.wade?-Math.round(Math.abs(Math.sin(t/160))*.8):-Math.abs(Math.round(Math.sin(t/160)*4));face=Math.floor(t/420)%2?1:-1}
  else if((t+x*37)%3900<140)fr=3;
  if(o.sleep)fr=3;
  g.save();g.translate(x,y-49+dy);
  if(o.lie){g.translate(0,30);g.rotate(-Math.PI/2);g.scale(1,1)}else g.scale((face<0?-1:1)*(o.sq||1),1);
  const im=(sp.g&&(sp.tw?twitch(t+x*9,o.walk):Math.floor(t/(o.walk?220:620)+x*.01)%2)?sp.g:sp.f)[fr];
  // 휘청거릴 때(lean): 발은 두고 위로 갈수록 한 칸씩 밀어서, 기울여도 도트가 뭉개지지 않는다
  if(o.lean){const k=o.lean*(face<0?-1:1),at=j=>Math.round(k*(49-j)/40);for(let j=0;j<50;){let e=j+1;while(e<50&&at(e)===at(j))e++;g.drawImage(im,0,j,50,e-j,-25+at(j),j,50,e-j);j=e}}else g.drawImage(im,-25,0);g.restore();
}
/* 프로필 얼굴: 머리 부분만 크게 */
function drawFace(cv,sp){const g=cv.getContext('2d');cv.width=cv.height=40;g.clearRect(0,0,40,40);if(sp)g.drawImage(sp.f[0],5,4,40,40,0,0,40,40)}

/* ===== 창밖 풍경 (4구간) ===== */
const SW=640,SH=132;
const SCENES=[
  {n:'새벽 설산',st:'눈꽃역',sky:['#2f3c6b','#7a78a8','#e0a7a8','#f6d8b8'],light:'#ffd9c2',amb:'rgba(70,70,130,.10)'},
  {n:'등불 마을',st:'등불역',sky:['#101a3a','#1c2c5a','#34467d','#5c6496'],light:'#ffcf87',amb:'rgba(12,20,60,.20)'},
  {n:'노을 바다',st:'바다역',sky:['#5a4a86','#c46a78','#f39a68','#ffd08a'],light:'#ffb570',amb:'rgba(120,50,40,.10)'},
  {n:'별숲',st:'별숲역',sky:['#0b1430','#12264a','#1b4058','#2b5f66'],light:'#a9e0d0',amb:'rgba(6,20,50,.24)'},
  {n:'벚꽃 들판',st:'벚꽃역',sky:['#86bfe8','#b4dcf0','#f3e2ee','#ffd3de'],light:'#ffe3ec',amb:'rgba(255,190,210,.10)'},
];
/* 열차가 서는 차례. 숫자는 SCENES와 VIL의 번호 */
const STOPS=[0,4,1,2,3],nextStop=k=>STOPS[(STOPS.indexOf(k)+1)%STOPS.length];
const wave=(x,seed,parts)=>{let v=0;const r=rng(seed);for(const [k,a] of parts)v+=Math.sin(x/SW*TAU*k+r()*9)*a;return v};
const layerCache={};
function layers(k){
  if(layerCache[k])return layerCache[k];
  const S=SCENES[k],sky=mkc(1,SH),L=[mkc(SW,SH),mkc(SW,SH),mkc(SW,SH)],[a,b,c]=L.map(q=>q.getContext('2d')),sg=sky.getContext('2d'),r=rng(k*31+5);
  for(let y=0;y<SH;y++){const q=Math.floor(y/4)*4/(SH-22)*3,i=Math.min(2,Math.floor(q));px(sg,0,y,1,1,mix(S.sky[i],S.sky[i+1],Math.min(1,q-i)))}
  const pine=(g,x,y,h,c1,c2)=>{for(const o of [0,SW,-SW]){for(let i=0;i<h;i++){const w=1+Math.floor((i%7)*.7+i*.34);px(g,x+o-(w>>1),y-h+i,w,1,i%7>4?c2:c1)}px(g,x+o,y,1,3,'#2a2230')}};
  if(k===0){
    for(let x=0;x<SW;x++){const h=54+wave(x,3,[[3,14],[5,9],[11,5],[23,2]]),y=SH-28-h;px(a,x,y,1,h+30,'#6f7bb0');const sn=16+wave(x,8,[[17,5],[31,4]]);px(a,x,y,1,sn,'#f3eef4');if(Math.sin(x/SW*TAU*13)>.1)px(a,x,y+2,1,sn+5,'#c9c6e0')}
    for(let x=0;x<SW;x++){const h=30+wave(x,5,[[2,8],[7,5],[15,2]]);px(b,x,SH-14-h,1,h+20,'#8d97c4');px(b,x,SH-14-h,1,5,'#e7e6f2')}
    for(let i=0;i<34;i++)pine(b,r()*SW|0,SH-12-r()*10,14+r()*12|0,'#3e5577','#e2e8f3');
    for(let x=0;x<SW;x++)px(c,x,SH-12-wave(x,9,[[3,3],[8,2]]),1,20,'#f1f1f8');
    for(let i=0;i<12;i++)pine(c,r()*SW|0,SH-6,26+r()*16|0,'#2c4360','#dfe7f4');
  }
  if(k===1){
    for(let x=0;x<SW;x++){const h=34+wave(x,3,[[2,10],[5,6],[9,3]]);px(a,x,SH-24-h,1,h+30,'#1d2a55')}
    const house=(g,x,y,w,h,wall,roof,n)=>{for(const o of [0,SW,-SW]){const X=x+o;for(let i=0;i<w/2+3;i++)px(g,X-3+i,y-h-i*.7,w+6-i*2,2,roof);px(g,X,y-h,w,h,wall);px(g,X+w-6,y-h-w*.3,3,8,roof);for(let i=0;i<n;i++){const wx=X+4+i*((w-8)/n);px(g,wx,y-h+5,5,6,'#ffd47a');px(g,wx+2,y-h+5,1,6,'#c98d3e');px(g,wx-1,y-h+11,7,1,'#4a3550')}}};
    for(let i=0;i<20;i++)house(b,i*32+r()*8|0,SH-16-(i%3)*4,18+r()*10|0,14+r()*8|0,['#3b4675','#454a78','#393f6b'][i%3],['#232c56','#5a3a56'][i%2],2);
    for(let x=0;x<SW;x++)px(b,x,SH-16,1,20,'#222d57');
    for(let i=0;i<8;i++)house(c,i*80+r()*26|0,SH-6,34+r()*10|0,24+r()*8|0,['#5b4a6d','#4d5581','#6a4d62'][i%3],['#2b2849','#6d3a4a'][i%2],3);
    px(c,0,SH-8,SW,8,'#1b2346');
    for(let i=0;i<16;i++){const x=i*40+12;px(c,x,SH-34,1,28,'#151a35');px(c,x-2,SH-38,5,6,'#ffd98a');px(c,x-3,SH-39,7,1,'#151a35')}
  }
  if(k===2){
    for(let x=0;x<SW;x++){const h=8+wave(x,4,[[1,7],[3,5],[6,2]]);if(h>4)px(a,x,SH-50-h+4,1,h,'#a8627e')}
    px(b,0,SH-50,SW,50,'#7a5a8c');for(let y=0;y<44;y+=2)for(let i=0;i<10+y*.4;i++)px(b,r()*SW,SH-49+y,4+r()*14,1,r()<.5?'#f2a27a':'#9a6c96');
    for(const x of [120,430])for(const [X,Y,W] of [[x,SH-52,12],[x+2,SH-55,8]])px(b,X,Y,W,3,'#4a3558');
    for(const x of [126,436]){px(b,x,SH-68,1,14,'#4a3558');for(let i=0;i<11;i++)px(b,x+1,SH-67+i,i*.7+1,1,'#fbe6cf')}
    for(let x=0;x<SW;x++)px(c,x,SH-11-wave(x,2,[[2,3],[5,2]]),1,20,'#d99a72');
    for(let i=0;i<70;i++){const x=r()*SW|0;for(let j=0;j<3;j++)px(c,x+j*2,SH-16-r()*6,1,12,'#8a6448')}
  }
  if(k===3){
    for(let x=0;x<SW;x++){const h=30+wave(x,7,[[2,8],[4,6],[13,3]]);px(a,x,SH-22-h,1,h+30,'#16364c')}
    for(let i=0;i<60;i++)pine(b,r()*SW|0,SH-8-r()*8,24+r()*20|0,'#15394a','#1f4d58');
    px(b,0,SH-14,SW,14,'#133040');
    for(let i=0;i<16;i++)pine(c,r()*SW|0,SH-4,40+r()*26|0,'#0d2533','#143645');
    px(c,0,SH-6,SW,6,'#0c2230');
    for(let i=0;i<24;i++){const x=r()*SW|0,y=SH-7;px(c,x,y-3,1,3,'#cfe8dc');px(c,x-1,y-4,3,2,'#7ec4c4')}
  }
  if(k===4){
    for(let x=0;x<SW;x++){const h=36+wave(x,4,[[2,11],[5,6],[9,3]]);px(a,x,SH-26-h,1,h+30,'#b9c6e2');px(a,x,SH-26-h,1,3,'#d6dcf0')}
    for(let x=0;x<SW;x++){const h=16+wave(x,6,[[2,6],[5,4]]);px(b,x,SH-14-h,1,h+20,'#a8cf94');px(b,x,SH-14-h,1,2,'#c8e4ae')}
    const cherry=(g,x,y,R,C)=>{for(const o of [0,SW,-SW]){const X=x+o;px(g,X-1,y-R,R>9?4:2,R,'#7a4f52');for(const [dx,dy,q] of [[0,-R*1.7,1],[-R*.8,-R*1.25,.75],[R*.8,-R*1.3,.75],[0,-R*1.05,.8]]){const s=R*q;for(let j=-s;j<=s;j++){const w=Math.sqrt(s*s-j*j);px(g,X+dx-w,y+dy+j,w*2,1,j<-s*.35?C[0]:j<s*.4?C[1]:C[2])}}for(let i=0;i<R;i++)px(g,X-R+(i*7)%(R*2),y-R*2+(i*5)%(R*1.3),2,1,C[3])}};
    for(let i=0;i<26;i++)cherry(b,r()*SW|0,SH-10-r()*8|0,7+r()*3|0,['#ffdbe6','#f6b8cb','#dd93b0','#fff2f6']);
    for(let x=0;x<SW;x++){const h=10+wave(x,9,[[3,2],[8,2]]);px(c,x,SH-h,1,h+4,'#8fc07c');px(c,x,SH-h,1,2,'#b4dc98')}
    for(let i=0;i<9;i++)cherry(c,i*72+r()*30|0,SH-5,15+r()*4|0,['#ffe3ec','#f9b4ca','#df87a8','#fff6fa']);
    for(let i=0;i<120;i++)px(c,r()*SW,SH-9+r()*8,2,1,i%3?'#ffd3e0':'#ffffff');
  }
  return layerCache[k]={sky,L};
}
const STARS=(()=>{const r=rng(77);return Array.from({length:110},()=>[r()*SW|0,r()*78|0,r()*6,r()])})();
/* dist: 달린 거리(도트), 층마다 다른 속도로 흐른다 */
function drawScene(g,k,w,dist,t,lift=0){
  const {sky,L}=layers(k);g.drawImage(sky,0,0,w,SH);
  if(k===1||k===3){for(const [x,y,p,b] of STARS){if(k===1&&b<.35)continue;const a=.35+.65*Math.abs(Math.sin(t/900+p));g.fillStyle=`rgba(255,247,222,${a})`;const X=((x-dist*.012)%SW+SW)%SW;for(let q=X;q<w;q+=SW)g.fillRect(q|0,lift?lift+y*.55:y,b>.93?2:1,b>.93?2:1)}
    if(k===3){g.fillStyle='rgba(190,225,240,.10)';for(let i=0;i<w;i+=2)g.fillRect(i,34+lift*.8+Math.sin(i/70)*12,2,16);
      const s=(t%9000)/9000;if(s<.08){const q=s/.08;px(g,w*.75-q*90,12+lift+q*30,14*(1-q)+2,1,'#fff7de')}}
    if(k===1){const m=16+lift;px(g,w*.7,m,14,14,'#ffeec2');px(g,w*.7-1,m+2,16,10,'#ffeec2');px(g,w*.7+8,m-1,8,11,mix(SCENES[1].sky[1],SCENES[1].sky[2],lift?.3:0))}}
  if(k===2){const X=w*.55|0;for(const [R,c] of [[15,'rgba(255,226,160,.35)'],[11,'#ffe3a3']]){g.fillStyle=c;g.beginPath();g.arc(X,74,R,0,TAU);g.fill()}
    for(let i=0;i<3;i++){const gx=((t/60+i*130)%(w+40))-20,gy=24+lift+i*(lift?4:9)+Math.sin(t/500+i)*3,f=Math.floor(t/220+i)%2;px(g,gx,gy,3,1,'#fff3e2');px(g,gx-2,gy-(f?1:0),2,1,'#fff3e2');px(g,gx+3,gy-(f?1:0),2,1,'#fff3e2')}}
  [.07,.28,1].forEach((v,i)=>{const o=-(((dist*v)%SW+SW)%SW)|0;for(let x=o;x<w;x+=SW)g.drawImage(L[i],x,0);
    if(k===2&&i===1){const X=w*.55|0;for(let y=0;y<30;y+=2){const n=6+y*.5;px(g,X-n/2+Math.sin(t/300+y)*4,SH-49+y,n,1,'#ffdf9e')}}});
  if(k===0){g.fillStyle='#ffffff';for(let i=0;i<60;i++){const y=(t/38*(.6+i%5*.15)+i*i*31)%SH,x=(((i*i*17+i*61+Math.sin(t/900+i)*8-dist*.5)%w)+w)%w;g.fillRect(x|0,y|0,i%6?1:2,i%6?1:2)}}
  if(k===4)for(let i=0;i<46;i++){const y=(t/52*(.6+i%5*.14)+i*i*31)%SH,x=(((i*i*17+i*61+Math.sin(t/700+i)*14-dist*.5-t/40)%w)+w)%w,f=Math.floor(t/260+i)%2;px(g,x|0,y|0,f?3:2,f?1:2,i%3?'#ffc2d4':'#fff0f5')}
  if(k===3)for(let i=0;i<16;i++){const x=(((i*71+Math.sin(t/1300+i*2)*16-dist*.4)%w)+w)%w,y=84+Math.sin(t/1000+i*3)*16+i%4*5,a=.4+.6*Math.abs(Math.sin(t/600+i));g.fillStyle=`rgba(226,240,140,${a})`;g.fillRect(x|0,y|0,2,2);g.fillStyle=`rgba(226,240,140,${a*.2})`;g.fillRect((x|0)-2,(y|0)-2,6,6)}
}
function drawTunnel(g,w,dist,t){px(g,0,0,w,SH+40,'#1c2236');const o=-((dist%90)+90)%90;for(let y=0;y<SH+40;y+=8)for(let x=((dist*1)%14)*-1-(y/8%2)*7;x<w;x+=14)px(g,x,y,13,7,(y/8*7+Math.floor((x+dist)/14)*3)%5?'#cfc6ae':'#bdb49c');px(g,0,64,w,5,'#2d4a86');for(let x=o;x<w;x+=90){px(g,x,0,8,SH+40,'#8f8a7c');px(g,x+2,0,2,SH+40,'#b8b19d');px(g,x+40,44,14,5,'#fff1c9')}g.fillStyle='rgba(16,20,50,.34)';g.fillRect(0,0,w,SH+40)}

/* ===== 객차 안 ===== */
const GOLD='#c9a35a',GOLDL='#ecd08e';
const CARS={
  cabin:{n:'침대칸',no:'No 3539',w:560,win:[[66,32,58,46],[196,32,58,46],[300,32,58,46],[432,32,58,46]],wall:'#5b3a2c',wall2:'#472b21',floor:'#2c3a63',ceil:'#e7dcc6',cur:'#2f4a86',carpet:'#8b3a45'},
  lounge:{n:'전망칸',no:'No 3483',w:640,win:[[36,22,176,62],[232,22,176,62],[428,22,176,62]],wall:'#234a52',wall2:'#1a3840',floor:'#6b4632',ceil:'#efe4cd',cur:'#a5525e',carpet:'#33567a'},
  dining:{n:'식당칸',no:'No 2979',w:600,win:[[60,30,70,50],[154,30,70,50],[248,30,70,50],[342,30,70,50]],wall:'#7a3038',wall2:'#5c2229',floor:'#5d3f2e',ceil:'#f1e6cf',cur:'#e8d9b8',carpet:'#7c4a34'},
  green:{n:'온실칸',no:'No 1883',w:520,win:[[24,14,104,72],[142,14,104,72],[260,14,104,72],[378,14,104,72]],wall:'#2e5243',wall2:'#234034',floor:'#7b6a55',ceil:'#3d6a57',cur:'',carpet:''},
};
const carC={};
function carBg(id){
  if(carC[id])return carC[id];
  const C=CARS[id],c=mkc(C.w,RH),g=c.getContext('2d'),r=rng(C.w);
  px(g,0,0,C.w,RH,'#0b1020');
  px(g,0,0,C.w,16,C.ceil);px(g,0,12,C.w,4,mix(C.ceil,'#000000',.2));px(g,0,16,C.w,1,GOLD);
  for(let x=0;x<C.w;x+=40)px(g,x,0,1,12,mix(C.ceil,'#000000',.12));
  px(g,0,17,C.w,102,C.wall);px(g,0,90,C.w,29,C.wall2);
  for(let y=18;y<118;y+=3)for(let i=0;i<C.w/9;i++)px(g,r()*C.w,y,3+r()*9,1,r()<.5?'rgba(255,255,255,.035)':'rgba(0,0,0,.09)');
  px(g,0,88,C.w,1,GOLDL);px(g,0,89,C.w,1,GOLD);px(g,0,117,C.w,2,mix(C.wall2,'#000000',.4));
  for(let x=8;x<C.w-20;x+=36){g.strokeStyle=mix(C.wall2,GOLD,.45);g.strokeRect(x+.5,94.5,28,18)}
  // 바닥
  px(g,0,119,C.w,RH-119,C.floor);
  for(let y=119;y<RH;y+=9){px(g,0,y,C.w,1,'rgba(0,0,0,.22)');for(let x=(y%2)*22;x<C.w;x+=44)px(g,x,y,1,9,'rgba(0,0,0,.18)')}
  for(let i=0;i<C.w*1.6;i++)px(g,r()*C.w,120+r()*(RH-122),2+r()*4,1,r()<.5?'rgba(255,255,255,.04)':'rgba(0,0,0,.07)');
  if(C.carpet){px(g,0,142,C.w,38,C.carpet);px(g,0,142,C.w,1,GOLD);px(g,0,145,C.w,1,GOLD);px(g,0,176,C.w,1,GOLD);px(g,0,179,C.w,1,GOLD);const m=mix(C.carpet,'#f1dfb4',.35);for(let x=12;x<C.w;x+=24){px(g,x,160,5,1,m);px(g,x+2,158,1,5,m);px(g,x+12,152,1,1,m);px(g,x+12,169,1,1,m)}}
  px(g,0,119,C.w,3,'rgba(0,0,0,.3)');px(g,0,RH-6,C.w,6,'#0b1020');px(g,0,RH-7,C.w,1,GOLD);
  // 창틀
  for(const [x,y,w,h] of C.win){px(g,x-5,y-5,w+10,h+10,mix(C.wall,'#000000',.35));px(g,x-4,y-4,w+8,h+8,GOLD);px(g,x-3,y-3,w+6,h+6,mix(C.wall,'#ffffff',.12));px(g,x-1,y-1,w+2,h+2,'#1a1520');g.clearRect(x,y,w,h);
    px(g,x-6,y+h+4,w+12,3,mix(C.wall,'#ffffff',.18));px(g,x-6,y+h+4,w+12,1,GOLDL);
    if(id==='lounge'||id==='green')for(let q=x+44;q<x+w-20;q+=44)px(g,q,y,2,h,id==='green'?'#4a7a65':mix(C.wall,GOLD,.5));
    if(id==='green'){px(g,x,y+24,w,1,'#4a7a65');px(g,x,y+48,w,1,'#4a7a65')}
    g.fillStyle='rgba(255,255,255,.07)';for(let i=0;i<h;i++)g.fillRect(x+w*.55-i*.4|0,y+i,9,1);
    if(C.cur){const d=mix(C.cur,'#000000',.25),l=mix(C.cur,'#ffffff',.14);px(g,x-7,y-7,w+14,3,GOLD);for(const s of [0,1])for(let i=0;i<h+6;i++){const cw=Math.round(i<h*.62?11-i*.14:5+(i-h*.62)*.32);for(let j=0;j<cw;j++)px(g,s?x+w+4-j:x-4+j,y-4+i,1,1,j%3===0?d:j%3===1?C.cur:l)}
      px(g,x-3,y+h*.6|0,5,2,GOLDL);px(g,x+w-1,y+h*.6|0,5,2,GOLDL)}}
  if(id==='green')for(let i=0;i<46;i++){const x=r()*C.w;let y=16;for(let j=0;j<4+r()*8;j++){px(g,x+Math.sin(j)*2,y,2,2,r()<.5?'#5e9a66':'#437a52');y+=2}}
  // 양 끝 문
  for(const s of [0,1]){const x=s?C.w-18:0;px(g,x,24,18,95,mix(C.wall,'#000000',.4));px(g,x+(s?0:15),24,3,95,GOLD);px(g,x+(s?6:2),40,9,34,'#1b2440');px(g,x+(s?6:2),40,9,34,'rgba(255,214,140,.25)');px(g,x+(s?4:11),84,2,6,GOLDL)}
  // 벽등
  return carC[id]=c;
}
const lampsOf=id=>{const C=CARS[id],a=[];for(let i=0;i<C.win.length-1;i++){const [x,y,w]=C.win[i],n=C.win[i+1][0];a.push([(x+w+n)/2|0,52])}return a};
const glowC={};
function glow(g,x,y,r,c,a){const key=r+c;let q=glowC[key];if(!q){q=glowC[key]=mkc(r*2,r*2);const h=q.getContext('2d'),gr=h.createRadialGradient(r,r,1,r,r,r);gr.addColorStop(0,c);gr.addColorStop(1,c+'00');h.fillStyle=gr;h.fillRect(0,0,r*2,r*2)}g.save();g.globalAlpha=a;g.globalCompositeOperation='lighter';g.drawImage(q,x-r|0,y-r|0);g.restore()}
function wallLamp(g,x,y){px(g,x-1,y+4,3,10,GOLD);px(g,x-4,y-4,9,9,'#fff0c4');px(g,x-3,y-6,7,2,'#ffe09a');px(g,x-5,y+4,11,1,GOLDL)}

/* ===== 바깥에서 본 특급 열차 (사진 속 남색 침대칸) ===== */
function trainSide(){
  if(trainSide.c)return trainSide.c;
  const W=900,c=mkc(W,96),g=c.getContext('2d'),B='#17224a',B2='#101836';
  const car=(x,w,name,no)=>{
    for(let i=0;i<9;i++)px(g,x+4-Math.min(4,i),2+i,w-8+Math.min(4,i)*2,1,mix('#dfe4ee','#8f98ad',i/9));
    px(g,x+w*.3,0,8,3,'#5a6278');px(g,x+w*.7,0,8,3,'#5a6278');
    px(g,x,11,w,62,B);px(g,x,11,w,1,'#2c3b74');px(g,x,48,w,25,B2);px(g,x,46,w,2,GOLD);px(g,x,13,w,1,GOLD);px(g,x,70,w,1,GOLD);px(g,x,51,w,1,'#7d6838');
    const n=Math.floor((w-52)/32);
    for(let i=0;i<n;i++){const X=x+28+i*32;px(g,X-1,21,24,24,GOLD);px(g,X,22,22,22,'#ffdf9b');px(g,X,22,22,4,'#f0bd6c');px(g,X,22,4,22,'#a5525e');px(g,X+18,22,4,22,'#a5525e');px(g,X+10,34,3,5,'#8a5a34');px(g,X+8,39,7,1,'#8a5a34')}
    for(const X of [x+6,x+w-18]){px(g,X-1,18,14,55,GOLD);px(g,X,19,12,54,'#1f2d5c');px(g,X+3,23,6,20,'#ffdf9b');px(g,X+9,48,2,4,GOLDL)}
    g.fillStyle=GOLDL;g.font='8px Galmuri7,Galmuri11,monospace';g.textAlign='center';g.fillText(name,x+w/2,20);g.fillText(no,x+w/2,62);
    px(g,x+4,73,w-8,5,'#0a0e1e');for(const X of [x+26,x+44,x+w-54,x+w-36]){for(const [R,q] of [[7,'#262c3e'],[5,'#4a5268'],[2,'#a8afc0']]){g.fillStyle=q;g.beginPath();g.arc(X,82,R,0,TAU);g.fill()}}
    px(g,x+w,52,8,8,'#0a0e1e')};
  car(0,216,'','No 3483');car(224,216,'','No 3539');car(448,216,'','No 2979');
  // 기관차
  const X=672;px(g,X,14,64,58,B);px(g,X,14,64,2,GOLD);px(g,X-4,9,72,6,'#2a3357');px(g,X+12,24,18,18,'#ffdf9b');px(g,X+38,24,18,18,'#ffdf9b');px(g,X+62,30,130,34,'#1c2850');px(g,X+62,32,130,3,'#3b4c88');for(let i=0;i<4;i++)px(g,X+80+i*30,30,3,34,GOLD);
  px(g,X+168,10,12,20,'#101836');px(g,X+165,8,18,4,GOLD);px(g,X+110,22,14,8,GOLD);px(g,X+192,34,6,26,'#0f1530');px(g,X+196,40,6,8,'#ffe9ad');px(g,X,72,204,5,'#0a0e1e');
  for(const [a,R] of [[20,9],[70,12],[100,12],[130,12],[172,8]])for(const [q,k] of [['#7d2f36',R],['#c9a35a',R-2],['#331a22',R-4],['#c9a35a',2]]){g.fillStyle=q;g.beginPath();g.arc(X+a,82,k,0,TAU);g.fill()}
  px(g,X+66,82,70,2,'#a8afc0');
  return trainSide.c=c;
}
/* ===== 승강장 ===== */
const platC={};
function platBg(k){ // k: 0~3 역, 'sub' 지하철 승강장. 위쪽은 비워 두고 바닥만
  if(platC[k])return platC[k];
  const W=k==='sub'?720:960,PH=k==='sub'?RH:200,c=mkc(W,PH),g=c.getContext('2d'),r=rng(k==='sub'?9:k+1);
  if(k==='sub'){
    px(g,0,0,W,128,'#1c2236');
    for(let y=14;y<96;y+=7)for(let x=(y/7%2)*7;x<W;x+=14)px(g,x,y,13,6,r()<.08?'#c9bfa4':r()<.5?'#d8cfb6':'#e0d8c1');
    px(g,0,0,W,14,'#39415c');for(let x=0;x<W;x+=90){px(g,x,0,6,14,'#232a42');px(g,x+34,6,26,4,'#fff1c9')}
    px(g,0,30,W,5,'#2d4a86');px(g,0,36,W,1,'#2d4a86');
    for(let x=60;x<W;x+=180){px(g,x,42,96,40,GOLD);px(g,x+2,44,92,36,'#17224a');g.strokeStyle=GOLD;g.strokeRect(x+5.5,47.5,85,29);const m=[0,2,3,1][(x-60)/180|0];g.save();g.beginPath();g.rect(x+8,50,80,24);g.clip();g.translate(x+8,50-(m===2?62:70));drawScene(g,m,80,(x%7)*40,900,34);g.restore()}
    // 아치 기둥
    for(let x=20;x<W;x+=180){px(g,x,14,12,86,'#8f8a7c');px(g,x+2,14,3,86,'#b8b19d');px(g,x-3,14,18,4,'#a49d8a');px(g,x-2,96,16,4,'#6e6a5f')}
    px(g,0,96,W,32,'#0d101c');px(g,0,112,W,2,'#4a5268');px(g,0,122,W,2,'#4a5268');for(let x=0;x<W;x+=14)px(g,x,114,6,8,'#2b2430');
  }else{px(g,0,96,W,34,'#191a26');px(g,0,116,W,2,'#6a7086');for(let x=0;x<W;x+=14)px(g,x,118,7,8,'#3a2f35')}
  const F={sub:['#8d8a94','#7c7985','#6a6773'],0:['#e9edf6','#d3daea','#b6c0d8'],1:['#6b5a72','#5d4d65','#4b3e55'],2:['#e2bd8f','#d5ab7b','#bd9267'],3:['#4d6b5a','#42604f','#355042'],4:['#e6d3cc','#d9c0ba','#bd9f9c']}[k];
  px(g,0,128,W,PH-128,F[0]);
  for(let y=134;y<PH;y+=11)for(let x=(y%2)*14;x<W;x+=28){px(g,x,y,28,1,F[2]);px(g,x,y,1,11,F[2]);if(r()<.35)px(g,x+1,y+1,27,10,F[1])}
  for(let i=0;i<(k==='sub'?420:560);i++)px(g,r()*W,130+r()*(PH-132),2,1,r()<.5?F[1]:F[2]);
  px(g,0,126,W,3,mix(F[0],'#ffffff',.4));px(g,0,129,W,2,mix(F[2],'#000000',.3));
  for(let x=0;x<W;x+=22)px(g,x,133,15,2,k==='sub'?'#e0b545':'#f7f3e6');
  if(k===0)for(let i=0;i<40;i++)px(g,r()*W,140+r()*56,8+r()*16,2,'#ffffff');
  if(k===3)for(let i=0;i<90;i++){const x=r()*W,y=140+r()*56;px(g,x,y,1,3,'#6f9a72');px(g,x+2,y+1,1,2,'#86b088')}
  if(k===2)for(let i=0;i<30;i++)px(g,r()*W,142+r()*52,3,1,'#fff0d2');
  if(k===4)for(let i=0;i<110;i++)px(g,r()*W,138+r()*58,2,1,i%3?'#f7a8c0':'#fff0f5');
  return platC[k]=c;
}

/* ===== 물건 ===== */
const shade=(g,x,y,w)=>{g.fillStyle='rgba(5,8,20,.3)';g.beginPath();g.ellipse(x,y,w,3,0,0,TAU);g.fill()};
/* 고양이 매점 주인: 치즈 고양이. e=1이면 눈을 감는다. 가운데(x=22)를 기준으로 좌우가 같다 */
const shopCatC=[];
function shopCat(e){e=e?1:0;if(shopCatC[e])return shopCatC[e];const mk=()=>{const c=document.createElement('canvas');c.width=45;c.height=34;return[c,c.getContext('2d')]},[S,g]=mk(),[A,h]=mk(),O='#8a4a22',C='#f4ad62',D='#d9853a',W='#fff3e2';
  const ov=(g,x,y,rx,ry,c)=>{for(let j=-ry;j<=ry;j++){const w=Math.round(rx*Math.sqrt(1-(j/(ry+.4))**2));px(g,x-w,y+j,w*2+1,1,c)}},two=(g,x,y,w,q,c)=>{px(g,x,y,w,q,c);px(g,45-x-w,y,w,q,c)};
  // 귀, 얼굴, 몸
  for(let y=1;y<12;y++){const q=y-1,a=Math.round(10-q*.2),r=Math.min(19,Math.round(10.5+q*.95));two(g,a,y,r-a+1,1,C)}ov(g,22,14,14,9,C);ov(g,22,32,11,9,C);
  for(const [a,b] of [[-1,0],[1,0],[0,-1],[0,1]])h.drawImage(S,a,b);h.globalCompositeOperation='source-in';px(h,0,0,45,34,O);h.globalCompositeOperation='source-over';h.drawImage(S,0,0);
  for(let y=4;y<9;y++)two(h,Math.round(11.4-(y-4)*.2),y,Math.min(4,y-2),1,'#ffa9a4');
  // 줄무늬, 턱 아래 그늘, 목걸이와 방울, 앞치마
  px(h,22,5,1,5,D);two(h,18,5,2,3,D);two(h,8,13,3,1,D);two(h,8,16,3,1,D);
  px(h,14,24,17,1,D);px(h,15,25,15,2,'#d0444c');two(h,14,27,2,7,'#24366b');px(h,16,28,13,6,'#2f4788');px(h,16,28,13,1,'#e9eef6');px(h,21,25,3,3,GOLD);px(h,21,25,2,1,GOLDL);px(h,22,27,1,1,O);
  // 얼굴
  ov(h,22,19,6,3,W);if(e)two(h,13,15,4,1,'#33263a');else{two(h,14,12,3,4,'#33263a');px(h,14,12,1,2,'#ffffff');px(h,28,12,1,2,'#ffffff')}
  two(h,11,17,3,2,'#ff9d8c');px(h,21,17,3,1,'#e0606c');px(h,22,18,1,1,'#e0606c');px(h,22,19,1,1,O);two(h,20,20,2,1,O);return shopCatC[e]=A}
const DRAW={
  bed(g,o){const c=o.c||'#2f4a86';px(g,0,8,4,38,'#6b4630');px(g,72,18,4,28,'#6b4630');px(g,0,6,5,3,GOLD);px(g,71,16,5,3,GOLD);px(g,3,24,70,16,'#efe6d3');px(g,20,22,53,16,c);px(g,20,22,53,2,mix(c,'#ffffff',.3));px(g,20,34,53,1,GOLD);for(let x=28;x<70;x+=10)px(g,x,28,2,2,GOLD);px(g,5,18,15,8,'#fffaf0');px(g,5,24,15,2,'#d9ceb8');px(g,3,38,70,5,'#54351f')},
  chair(g,o){const c='#8b3a45',f=o.f;const X=f>0?0:0;g.save();if(f<0){g.translate(o.w,0);g.scale(-1,1)}px(g,0,4,6,30,c);px(g,1,2,5,3,mix(c,'#ffffff',.2));px(g,2,8,2,2,GOLD);px(g,2,15,2,2,GOLD);px(g,0,22,24,9,c);px(g,4,21,20,3,mix(c,'#ffffff',.22));px(g,1,31,3,6,'#4a2f20');px(g,20,31,3,6,'#4a2f20');g.restore()},
  smalltable(g){px(g,0,8,24,3,'#7a5136');px(g,0,8,24,1,'#a6764f');px(g,10,11,4,15,'#5b3a26');px(g,6,26,12,2,'#5b3a26');px(g,9,0,6,6,'#ffe9b0');px(g,8,5,8,1,GOLD);px(g,11,6,2,2,GOLD);icon(g,'camera',0,1);px(g,0,3,8,1,'#7f8bb8');px(g,2,2,3,1,'#7f8bb8')}, // 카메라는 늘 한 대만 놓여 있고, 가져가도 줄지 않는다
  wardrobe(g){px(g,0,0,38,62,'#54341f');px(g,0,0,38,3,'#7a5136');px(g,2,5,16,50,'#6b4630');px(g,20,5,16,50,'#6b4630');px(g,4,8,12,30,'#a9bdd4');px(g,5,9,3,20,'#d3e2ef');px(g,22,8,12,44,'#5f3d28');px(g,17,30,1,5,GOLDL);px(g,20,30,1,5,GOLDL);px(g,2,58,5,4,'#3a2316');px(g,31,58,5,4,'#3a2316')},
  desk(g){px(g,0,14,46,4,'#8a5c3c');px(g,0,14,46,1,'#b58258');px(g,2,18,14,18,'#6b4630');px(g,4,21,10,5,'#7d5439');px(g,4,28,10,5,'#7d5439');px(g,8,23,2,1,GOLDL);px(g,8,30,2,1,GOLDL);px(g,40,18,4,18,'#6b4630');px(g,22,11,12,3,'#fff8e6');px(g,23,12,9,1,'#a3a9c4');px(g,37,6,4,8,'#2b2f45');px(g,38,0,5,7,'#f3ecdc');px(g,5,5,7,6,'#5a9a78');px(g,8,11,1,3,GOLD)},
  sofa(g,o){const c=o.c||'#a5525e',l=mix(c,'#ffffff',.2),d=mix(c,'#000000',.25),w=o.w;px(g,2,0,w-4,20,c);px(g,4,0,w-8,2,l);for(let x=12;x<w-8;x+=14){px(g,x,7,2,2,GOLD);px(g,x+7,13,2,2,GOLD)}px(g,0,8,8,24,c);px(g,w-8,8,8,24,c);px(g,0,8,8,2,l);px(g,w-8,8,8,2,l);px(g,8,18,w-16,9,l);px(g,w/2|0,18,1,9,d);px(g,8,27,w-16,5,d);px(g,3,32,4,4,GOLD);px(g,w-7,32,4,4,GOLD)},
  piano(g,o,t){shade(g,36,50,35);px(g,0,0,72,30,'#3a2230');px(g,0,0,72,2,'#6d4658');px(g,3,5,66,16,'#4a2c3c');px(g,8,7,16,11,GOLD);px(g,9,8,14,9,'#4a2c3c');px(g,48,7,16,11,GOLD);px(g,49,8,14,9,'#4a2c3c');px(g,28,6,16,12,'#fff8e6');px(g,30,9,12,1,'#8a87a0');px(g,30,12,12,1,'#8a87a0');px(g,-1,26,74,4,'#2a1722');px(g,2,24,68,4,'#fbf6ea');for(let x=4;x<70;x+=3)px(g,x,24,1,x%7?2:4,'#20161e');px(g,0,30,72,16,'#2f1b27');px(g,3,46,4,4,GOLD);px(g,65,46,4,4,GOLD);px(g,4,-7,3,7,'#fff3d2');px(g,65,-7,3,7,'#fff3d2');const f=Math.floor(t/180)%2;px(g,5,-10-f,1,3+f,'#ffcf6b');px(g,66,-10-f,1,3+f,'#ffcf6b');shade(g,36,59,11);px(g,24,50,24,3,'#6d2f3f');px(g,27,53,2,6,'#3a2230');px(g,43,53,2,6,'#3a2230')},
  telescope(g){g.save();g.translate(16,16);g.rotate(-.55);px(g,-16,-4,22,8,'#c9a35a');px(g,-16,-4,22,2,'#f0d79a');px(g,6,-3,12,6,'#a37e3d');px(g,18,-5,3,10,'#ecd08e');px(g,-20,-2,4,4,'#3a2f35');g.restore();px(g,15,18,2,12,'#7a5136');for(let i=0;i<20;i++){px(g,15-i*.45,26+i,2,1,'#7a5136');px(g,15+i*.45,26+i,2,1,'#8f6240')}},
  gramophone(g,o,t){px(g,2,30,28,18,'#6b4630');px(g,2,30,28,2,'#a6764f');px(g,5,35,22,9,'#7d5439');px(g,6,27,20,3,'#1d1b28');px(g,8+(Math.floor(t/200)%3)*4,28,4,1,'#5b5870');px(g,17,18,2,10,GOLD);for(let i=0;i<13;i++)px(g,18+i*.7,16-i,3+i*.9,2,i%3?'#d9b56d':'#f3dca0');px(g,26,2,14,3,'#8f6a30')},
  cardtable(g){px(g,0,8,44,5,'#35604c');px(g,0,8,44,1,'#5d8f77');px(g,0,13,44,2,GOLD);px(g,19,15,6,16,'#5b3a26');px(g,12,31,20,2,'#5b3a26');px(g,10,5,6,4,'#fff8e6');px(g,12,6,1,2,'#c0392b');px(g,27,5,6,4,'#24366b');px(g,20,6,4,3,'#fff')},
  table(g,o,t){px(g,0,10,34,5,'#fffaf0');for(let x=0;x<34;x+=4)px(g,x,15,3,4+(x%8?0:2),'#f1e7d3');px(g,15,19,4,13,'#5b3a26');px(g,9,32,16,2,'#5b3a26');px(g,14,2,6,5,'#ffd9a0');px(g,15,7,4,3,GOLD);px(g,3,7,7,3,'#e9eef6');px(g,24,7,7,3,'#e9eef6');px(g,5,6,3,1,'#c98d5a');const s=Math.sin(t/500);px(g,27+s,3,1,2,'rgba(255,255,255,.5)');px(g,28-s,0,1,2,'rgba(255,255,255,.35)')},
  stove(g,o,t){px(g,0,12,58,40,'#2d3347');px(g,0,12,58,3,'#59627d');px(g,4,20,22,24,'#3b4259');px(g,7,28,16,9,'#1a1218');const f=Math.floor(t/140)%3;px(g,9,33-f,4,4+f,'#ff9d4a');px(g,14,31+f%2,4,6,'#ffcf6b');px(g,18,34,3,3,'#e8663c');px(g,31,20,23,11,'#3b4259');px(g,31,34,23,10,'#3b4259');px(g,40,22,5,1,GOLDL);px(g,40,36,5,1,GOLDL);px(g,46,-14,8,26,'#454e69');px(g,45,-15,10,2,'#6a7391');px(g,8,2,22,10,'#b06a45');px(g,8,2,22,2,'#d48f64');px(g,4,5,4,2,'#8a4d30');px(g,30,5,4,2,'#8a4d30');const s=Math.sin(t/600)*2;px(g,15+s,-4,2,3,'rgba(255,255,255,.45)');px(g,20-s,-9,2,3,'rgba(255,255,255,.3)');px(g,2,52,5,3,GOLD);px(g,51,52,5,3,GOLD)},
  catshop(g,o,t){px(g,0,30,60,28,'#7a5136');px(g,0,30,60,3,'#a6764f');px(g,3,36,54,18,'#6b4630');for(const x of [6,24,42])px(g,x,39,12,11,'#84583b');px(g,8,41,8,6,'#5f8f63');px(g,26,41,8,6,'#c9594e');px(g,44,41,8,6,'#e2b655');
    // 차양
    for(let i=0;i<6;i++)px(g,i*10,-14,10,9,i%2?'#f3ecdc':'#a53a3a');for(let i=0;i<6;i++)px(g,i*10+1,-5,8,2,i%2?'#d9cfb8':'#7d2828');px(g,1,-5,2,36,'#54341f');px(g,57,-5,2,36,'#54341f');
    // 고양이: 꼬리는 뒤에서 살랑, 앞발은 계산대 위에
    const b=Math.floor(t/700)%2,tw=Math.round(Math.sin(t/520)*2),O_='#8a4a22',C_='#f4ad62';
    for(const [m,c] of [[1,O_],[0,C_]])for(let i=0;i<13;i++){const q=i/12,x=19-q*8-Math.sin(q*3)*2+tw*q*q,y=28-i*1.2;px(g,Math.round(x)-1-m,Math.round(y)-1-m,3+m*2,3+m*2,!m&&i>9?'#fff3e2':!m&&i%5===3?'#d9853a':c)}
    g.drawImage(shopCat(t%4200<160),8,-2+b);px(g,14,30,32,3,'#a6764f');
    for(const x of [17,36]){px(g,x,28,7,5,O_);px(g,x+1,27,5,1,O_);px(g,x+1,28,5,4,'#fff3e2');px(g,x+2,30,1,2,'#e0b48c');px(g,x+4,30,1,2,'#e0b48c')}
    px(g,46,18,7,12,'#c9b98f');px(g,47,16,5,2,'#8a5a34');px(g,3,24,9,6,'#e9eef6')},
  samovar(g,o,t){px(g,0,20,22,22,'#6b4630');px(g,0,20,22,2,'#a6764f');px(g,5,4,12,14,GOLD);px(g,6,5,3,11,GOLDL);px(g,3,18,16,2,'#8f6a30');px(g,8,0,6,4,'#8f6a30');px(g,17,11,4,2,'#8f6a30');px(g,2,9,3,2,'#8f6a30');const s=Math.sin(t/500)*2;px(g,10+s,-6,2,3,'rgba(255,255,255,.45)');px(g,12-s,-11,2,3,'rgba(255,255,255,.3)')},
  planter(g,o,t){px(g,0,18,34,14,'#8a5c3c');px(g,0,18,34,2,'#b58258');px(g,2,15,30,4,'#4a3226');px(g,2,24,30,1,GOLD);
    const s=o.stage?.()??-1;if(s<0)return;const k=o.crop?.();for(const x of [6,16,26]){if(s===0){px(g,x,13,1,2,'#7fb77e');px(g,x-1,12,3,1,'#7fb77e')}else if(s===1){px(g,x,8,1,7,'#5f9a63');px(g,x-2,9,5,2,'#7fb77e');px(g,x-1,6,3,2,'#7fb77e')}else{px(g,x,4,1,11,'#5f9a63');px(g,x-3,8,7,3,'#6fae72');px(g,x-2,4,5,3,'#7fb77e');const c={tomato:'#d8493f',potato:'#d6b07a',straw:'#e0506a',tea:'#a8d08a',carrot:'#e8853c',cabbage:'#cfe6b8',pumpkin:'#f0a050',melon:'#6fae72',corn:'#ecc568',blue:'#6a5ac0',lav:'#c8b4ec'}[k]||'#fff';px(g,x-3,6,2,2,c);px(g,x+2,9,2,2,c);px(g,x,2,2,2,c)}}
    if(s===2){const b=Math.sin(t/300);px(g,16,-5+b,2,2,'#ffe9b0')}},
  bench(g){px(g,0,0,54,4,'#8a5c3c');px(g,0,6,54,4,'#8a5c3c');px(g,0,0,54,1,'#b58258');px(g,0,15,54,5,'#7a5136');px(g,0,15,54,1,'#a6764f');px(g,4,0,3,30,'#2b3047');px(g,47,0,3,30,'#2b3047')},
  lamp(g){px(g,6,8,3,58,'#2b3047');px(g,3,64,9,3,'#2b3047');px(g,2,0,11,10,'#ffe3a0');px(g,1,-2,13,2,'#2b3047');px(g,1,9,13,1,'#2b3047');px(g,5,-5,5,3,'#2b3047')},
  sign(g,o){if(o.hang){px(g,14,-12,2,12,'#7d6838');px(g,o.w-16,-12,2,12,'#7d6838')}else{px(g,4,18,3,28,'#54341f');px(g,o.w-7,18,3,28,'#54341f')}px(g,0,0,o.w,20,GOLD);px(g,1,1,o.w-2,18,'#17224a');g.strokeStyle='#7d6838';g.strokeRect(3.5,3.5,o.w-7,13)},
  machine(g){px(g,0,0,28,50,'#24366b');px(g,0,0,28,2,'#4a62a8');px(g,3,5,22,14,GOLD);px(g,4,6,20,12,'#fff2cf');px(g,7,9,14,1,'#8a87a0');px(g,7,12,10,1,'#8a87a0');px(g,5,24,7,4,GOLDL);px(g,16,24,7,4,GOLDL);px(g,5,34,18,8,'#101836');px(g,8,36,12,3,'#fff2cf')},
  door(g,o){},
  spark(g,o,t){const b=Math.sin(t/260+o.x)*1.5,c=o.c||'#fff2b8';px(g,5,6+b,2,2,c);px(g,3,7+b,6,1,c);px(g,5.5,4+b,1,6,c);px(g,1,1+b,1,1,c);px(g,11,10-b,1,1,c);if(o.k)icon(g,o.k,2,8)},
  event(g,o,t){const p=o.prog(),k=o.e;
    if(k===0){const R=5+p*9;const b=(x,y,r)=>{g.fillStyle='#c5d0e6';g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.fillStyle='#ffffff';g.beginPath();g.arc(x-1,y-1,r-1,0,TAU);g.fill()};b(22,46-R,R);if(p>.45){const q=4+(p-.45)*9;b(22,46-R*2-q+3,q);if(p>=1){const y=46-R*2-q+3;px(g,19,y-2,2,2,'#2a2020');px(g,25,y-2,2,2,'#2a2020');px(g,22,y+1,5,2,'#e8853c');px(g,15,y+7,15,3,'#a53a3a');px(g,16,y-13,13,7,'#23212b');px(g,13,y-7,19,2,'#23212b')}}}
    if(k===1){const y=18-(p>=1?3+Math.sin(t/500+o.x)*2:0);px(g,8,y,28,24,'#ffb45c');px(g,10,y-3,24,3,'#f29a45');px(g,8,y+8,28,1,'#e08a38');px(g,8,y+16,28,1,'#e08a38');px(g,14,y+24,16,3,'#8a4d30');g.fillStyle=`rgba(255,240,180,${.2+p*.6})`;g.fillRect(14,y+2,16,20);for(let i=0;i<p*6;i++)px(g,11+i*4,y+11,2,3,'#a53a3a')}
    if(k===2){const h=Math.round(6+p*22),c='#eccb98',d='#c99d69';px(g,2,46-6,40,6,d);px(g,6,46-h,32,h,c);px(g,6,46-h,2,h,d);if(p>.35){px(g,4,46-h-6,8,h+6,c);px(g,32,46-h-6,8,h+6,c);px(g,4,46-h-6,2,h+6,d)}if(p>.7){px(g,17,46-h-10,10,h,c);px(g,19,36,6,10,'#7a5136')}if(p>=1){px(g,22,46-h-20,1,10,'#7a5136');px(g,23,46-h-20,7,4,'#e0606b')}}
    if(k===3){px(g,13,20,18,24,'rgba(200,232,240,.35)');px(g,13,20,18,1,'#e6f5f7');px(g,13,43,18,2,'#a9cdd4');px(g,12,20,1,24,'#cfe8ec');px(g,31,20,1,24,'#cfe8ec');px(g,15,16,14,4,'#8a5c3c');const n=Math.ceil(p*14);for(let i=0;i<n;i++){const a=.5+.5*Math.sin(t/300+i);g.fillStyle=`rgba(230,244,140,${a})`;g.fillRect(15+(i*5+Math.sin(t/500+i)*2)%14,24+(i*7+Math.cos(t/600+i)*2)%17,2,2)}}},
};
/* ===== 8x8 아이콘 (회사 웹게임과 같은 규격) ===== */
const PAL={w:'#f6f1e4',g:'#9aa3bd',b:'#6fa8dc',d:'#2d4a86',r:'#dd5f63',y:'#ecc568',G:'#6fae72',n:'#a9784f',p:'#e6a5b2',o:'#f0a050',k:'#3a2b30',v:'#9a7cc4'};
const ICON={
  ticket:['........','yyyyyyyy','ynnnynny','ywwwynwy','ynnnynny','yyyyyyyy','........','........'],
  seed_potato:['..nnnn..','...nn...','..wwww..','.wwwwww.','.wnnnnw.','.wnnnnw.','.wwwwww.','........'],
  seed_tomato:['..nnnn..','...nn...','..wwww..','.wwwwww.','.wrrrrw.','.wrrrrw.','.wwwwww.','........'],
  seed_straw:['..nnnn..','...nn...','..wwww..','.wwwwww.','.wppppw.','.wppppw.','.wwwwww.','........'],
  seed_tea:['..nnnn..','...nn...','..wwww..','.wwwwww.','.wGGGGw.','.wGGGGw.','.wwwwww.','........'],
  potato:['........','..nnnn..','.nynnnn.','nnnnnynn','nnnnnnnn','nnynnnn.','.nnnnn..','........'],
  tomato:['...G....','..GGG...','.rrGrr..','rwrrrrr.','rwrrrrr.','rrrrrrr.','.rrrrr..','..rrr...'],
  straw:['..G.G...','..GGG...','.rrrrr..','rryrrrr.','rrrryrr.','.rrrrr..','..ryr...','...r....'],
  tea:['.....GG.','...GGGG.','..GGwGG.','.GGwGGG.','.GwGGG..','.GGGG...','.n......','n.......'],
  snow:['...b....','.b.w.b..','..bwb...','bwwwwwb.','..bwb...','.b.w.b..','...b....','........'],
  cone:['...n....','..nkn...','.nknkn..','.knknk..','.nknkn..','.knknk..','..nkn...','...n....'],
  honey:['..nnnn..','.wwwwww.','..yyyy..','.yoyyyy.','.yoyyyy.','.yyyyyy.','.yyyyyy.','..yyyy..'],
  star:['...y....','...y....','.yyyyy..','yyywyyy.','.yyyyy..','..yyy...','.yy.yy..','.y...y..'],
  salt:['...gg...','..gggg..','..wwww..','.wbbbbw.','.wwwwww.','.wwwwww.','.wwwwww.','..wwww..'],
  shell:['..pppp..','.pwpwpp.','pwpwpwpp','pwpwpwpp','pwpwpwpp','.pwpwpp.','..pppp..','...pp...'],
  mushroom:['..rrrr..','.rwrrwr.','rrrrrrrr','rwrrrrwr','..wwww..','..wwww..','..wwww..','........'],
  berry:['....G...','..GG....','.vv.rr..','vvvrrrr.','vvvrrrr.','.v.vvr..','..vvvv..','...vv...'],
  dish:['..w..w..','...w..w.','........','yyyyyyyy','wooooooo','.wwwwww.','..wwww..','........'],
  sugar:['........','.wwwww..','wwwwwgg.','wwwwwgg.','wwwwwgg.','wwwwwg..','........','........'],
  flower:['..p.p...','.ppppp..','..pyp...','.ppppp..','..pGp...','...G....','..GG....','...G....'],
};
function icon(g,k,x,y,s=1){(ICON[k]||ICON[k.startsWith('dish')?'dish':'star']).forEach((row,j)=>[...row].forEach((c,i)=>{if(PAL[c])px(g,x+i*s,y+j*s,s,s,PAL[c])}))}
const iconC={};
function iconSvg(k){if(iconC[k])return iconC[k];let h='';(ICON[k]||ICON[k.startsWith('dish')?'dish':'star']).forEach((row,y)=>[...row].forEach((c,x)=>{if(PAL[c])h+=`<rect x="${x}" y="${y}" width="1" height="1" fill="${PAL[c]}"/>`}));return iconC[k]=`<svg viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true">${h}</svg>`}
