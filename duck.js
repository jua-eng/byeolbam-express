/* ===== 미니 오리 여러 마리 =====
   온천 자판기에서 얼마든지 사서 탕에 띄운다. G.mdk: 내가 띄워 둔 수. 내가 열차에 있는 동안 모두에게 보인다.
   움직임은 화면마다 계산하고, 띄운 사람이 2초에 한 번쯤 자리를 알려서 맞춘다(md=[수, 자리]). 자리는 한 마리에 세 글자라 120마리까지만 싣고, 그보다 많으면 나머지는 번호로 정한 자리에서 시작한다 */
ITEMS.mduck=['미니 오리','온천탕에 띄운다. 누르면 꽥꽥 운다'];PRICE.mduck=1;
ICON.mduck=['...yyy..','..yyky..','..yyyoo.','y..yyo..','yy.yyyy.','yyyyyyyy','.yyyyyy.','..yyyy..'];
const MDS=120,MDB=[172,390,160,195],MD=new Map(),mdSeen=new Map();let mdQ=null,mdStr='',mdT=0;
const mdN=()=>num(G.mdk,0,9999)|0,mdOwn=()=>MD.get(G.pid)?.a||[];
const mdHash=(p,i)=>{let h=2166136261;for(const c of p+'#'+i)h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>13;return Math.imul(h,1274126177)>>>0};
const mdNew=(p,i)=>{const h=mdHash(p,i);return{x:MDB[0]+h%1000/1000*(MDB[1]-MDB[0]),y:MDB[2]+(h>>>10)%1000/1000*(MDB[3]-MDB[2]),vx:0,vy:0,f:h>>>21&1?1:-1,q:0,o:h%6283/1000}};
const mdEnc=a=>a.slice(0,MDS).map(d=>Math.round(d.x-MDB[0]).toString(36).padStart(2,'0')+Math.round(d.y-MDB[2]).toString(36)).join('');
const mdAt=(s,i)=>{const x=parseInt(s.substr(i*3,2),36),y=parseInt(s.substr(i*3+2,1),36);return i<MDS&&x>=0&&y>=0?[clamp(MDB[0]+x,MDB[0],MDB[1]),clamp(MDB[2]+y,MDB[2],MDB[3])]:null};
function mdSet(pid,n,s){let e=MD.get(pid);if(!e)MD.set(pid,e={a:[],s:null});const fresh=s!==null&&s!==e.s;while(e.a.length<n){const d=mdNew(pid,e.a.length),p=s&&mdAt(s,e.a.length);if(p)[d.x,d.y]=p;e.a.push(d)}e.a.length=n;
  if(fresh){e.s=s;e.a.forEach((d,i)=>{const p=mdAt(s,i);if(!p)return;const l=Math.hypot(p[0]-d.x,p[1]-d.y);if(l>60)[d.x,d.y]=p;else if(l>7)d.to=p})}}
/* 내가 온천에 처음 들어왔을 때나 다시 접속했을 때는 번호로 정한 자리에서 시작한다 */
function mdSync(){const ids=new Set();const n=mdN();if(n){ids.add(G.pid);mdSet(G.pid,n,null)}eachF(()=>{const q=F.p.md;if(!Array.isArray(q))return;const n=num(q[0],0,999)|0;if(!n)return;ids.add(F.pid);mdSet(F.pid,n,str(q[1],MDS*3))});for(const k of MD.keys())if(!ids.has(k))MD.delete(k)}
let mdPos=new Map();
STEPS.push(dt=>{mdSync();if(G.room!=='onsen'){mdPos.clear();return}if(!MD.size)return;const s=Math.min(.05,dt/1000),A=[],now=new Map(),W=[];
  const who=(id,x,y)=>{const o=mdPos.get(id);now.set(id,[x,y]);W.push([x,y,o&&Math.hypot(o[0]-x,o[1]-y)>.15])};if(P.sit?.bath||P.sit?.tub)who('me',P.x,P.y);eachF(()=>{if(F.room==='onsen'&&Fpos&&(F.p.st===2||tubeOf(F.p)))who(F.pid,Fpos.x,Fpos.y)});for(const q of ghosts())if(q.room==='onsen'&&q.st==='bath')who('g'+q.o.pid,q.x,q.y);mdPos=now;
  for(const e of MD.values())for(const d of e.a)A.push(d);const g=new Map(),K=(x,y)=>(x/14|0)*100+(y/8|0),near_=A.length<110;
  if(near_)for(const d of A){const k=K(d.x,d.y);(g.get(k)||g.set(k,[]).get(k)).push(d)}
  for(const d of A){for(const [x,y,mv] of W){const dx=d.x-x,dy=d.y-y;if(Math.abs(dx)>19||Math.abs(dy)>9)continue;const l=Math.hypot(dx,dy)||1,v=mv?54:Math.abs(dx)<14?13:0;if(v&&d.vx*dx/l+d.vy*dy/l<v*.7){d.vx=(dx||1)/l*v;d.vy=dy/l*v*.7;d.to=null}}
    if(near_)for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const b of g.get(K(d.x+i*14,d.y+j*8))||[]){if(b===d)continue;const dx=d.x-b.x,dy=d.y-b.y;if(Math.abs(dx)<12&&Math.abs(dy)<6){d.vx+=(dx>0||!dx&&d.o>b.o?1:-1)*s*34;d.vy+=(dy>0?1:-1)*s*14}}
    if(d.to){const x=d.to[0]-d.x,y=d.to[1]-d.y;if(Math.hypot(x,y)<2)d.to=null;else{const k=1-Math.exp(-s*3);d.x+=x*k;d.y+=y*k}}
    d.x+=d.vx*s;d.y+=d.vy*s;const q=Math.exp(-s*.95);d.vx*=q;d.vy*=q;if(d.x<MDB[0]||d.x>MDB[1]){d.x=clamp(d.x,MDB[0],MDB[1]);d.vx*=-.6}if(d.y<MDB[2]||d.y>MDB[3]){d.y=clamp(d.y,MDB[2],MDB[3]);d.vy*=-.6}if(Math.abs(d.vx)>5)d.f=d.vx>0?1:-1}
  const a=mdOwn(),n=Date.now();if(a.length&&n-mdT>2000&&someF(()=>F.room==='onsen')){mdT=n;if(!mdStr||mdStr.length!==Math.min(MDS,a.length)*3||a.slice(0,MDS).some((d,i)=>{const p=mdAt(mdStr,i);return!p||Math.hypot(p[0]-d.x,p[1]-d.y)>4})){mdStr=mdEnc(a);pushPresence()}}});
PUBS.push(()=>({md:mdN()?[Math.min(999,mdN()),mdStr]:0,mq:mdQ}));
FRS.push((p,first)=>{const q=Array.isArray(p.mq)?p.mq:null,n=q?num(q[0],0,9e15):0,was=mdSeen.get(F.pid)||0;mdSeen.set(F.pid,n);if(!first&&n>was&&F.room===G.room&&G.room==='onsen'){const d=MD.get(str(q[1],16))?.a[num(q[2],0,9999)|0];if(d)mdFx(d)}});
let mdArt=null;const mdPic=()=>{if(mdArt)return mdArt;const c=mkc(16,13),g=c.getContext('2d');rowsAt(g,1,1,['.......ooo....','......oylyo...','......oyykyrr.','......oyyyyRR.','oo....opyyyo..','oyo..oyyyyo...','oyyooyyyyyyo..','oylyyyyyyyyo..','.oyyddddyyyo..','.odyyyyyyddo..','..oooooooo....'],{o:'#8a5a18',y:'#ffd75e',l:'#fff0a8',d:'#e0a62e',k:'#2a2020',r:'#f08a3c',R:'#c8602a',p:'#ffb0a0'});return mdArt=c};
{const base=waterFloor;waterFloor=function(list,g){base(list,g);if(G.room!=='onsen')return;const t=performance.now(),n=Date.now(),im=mdPic();for(const e of MD.values())for(const d of e.a)list.push({b:d.y+3,f:()=>{const b=Math.round(Math.sin(t/520+d.o)),q=n-d.q,x=Math.round(d.x),y=Math.round(d.y)+b;px(g,x-9,y+1,18,1,'rgba(255,255,255,.45)');g.save();g.translate(x,y);if(d.f<0)g.scale(-1,1);if(q<380){const s=Math.sin(q/380*TAU)*.28;g.scale(1+s,1-s)}g.drawImage(im,-8,-11);g.restore();px(g,x-6,y,12,1,'rgba(255,255,255,.75)')}})}}
function mdFx(d){d.q=Date.now();quackSnd();judge(()=>({x:d.x,y:d.y+26}),JTQ,0);puff(d.x,d.y,'#e6fbf5',4)}
/* 오리를 누르면 운다. 탕이 오리로 가득해도 물속을 돌아다닐 수 있게, 누른 자리로 움직이는 일은 막지 않는다 */
function mdClick(x,y){if(G.room!=='onsen')return;let w=null;for(const [pid,e] of MD)e.a.forEach((d,i)=>{if(Math.abs(x-d.x)<8&&y>d.y-11&&y<d.y+4&&(!w||d.y>w[0].y))w=[d,pid,i]});if(!w||Date.now()-w[0].q<220)return;mdQ=[Date.now(),w[1],w[2]];mdFx(w[0]);pushPresence(1)}
function mdPut(n){n=Math.min(n,G.items.mduck||0);if(!n)return;if(G.room!=='onsen')return toast('온천칸의 온천탕에 띄울 수 있어요');mdSync();const a0=mdN(),x=clamp(P.x+P.face*(P.sit?.bath?26:40),MDB[0]+6,MDB[1]-6),y=P.sit?.bath?clamp(P.y,MDB[2],MDB[3]):176;add('mduck',-n);G.mdk=a0+n;mdSet(G.pid,G.mdk,null);
  mdOwn().slice(a0).forEach((d,i)=>{const a=i*2.4;d.x=clamp(x+Math.cos(a)*Math.min(24,i*3),MDB[0],MDB[1]);d.y=clamp(y+Math.sin(a)*Math.min(12,i*2),MDB[2],MDB[3]);d.vx=Math.cos(a)*(18+i%7*11);d.vy=Math.sin(a)*(9+i%5*4);d.f=d.vx>0?1:-1;if(i<5)d.q=Date.now()});
  mdStr=mdEnc(mdOwn());spl.push({x,y,at:performance.now()});puff(x,y,'#ffffff',14);quackSnd();log(n>1?`미니 오리 ${n}마리를 탕에 풀었다. 꽥꽥꽥!`:'미니 오리를 탕에 띄웠다. 둥실.');feel(0,3);save();pushPresence(1);renderUI()}
function mdTake(n){n=Math.min(n,mdN());if(!n)return;mdSync();if(G.room==='onsen')for(const d of mdOwn().slice(-n).slice(0,20))puff(d.x,d.y-4,'#ffd75e',5);G.mdk=mdN()-n;add('mduck',n);mdSync();mdStr=mdEnc(mdOwn());bell(hz(9),0,.06,.2);log(`미니 오리 ${n}마리를 건져서 가방에 넣었다.`);save();pushPresence(1);renderUI()}
function mdMenu(){const a=G.items.mduck||0,b=mdN();say('미니 오리',`가방에 ${a}마리, 물 위에 ${b}마리.${G.room==='onsen'?'':' 온천칸의 온천탕에 띄울 수 있다.'}`,[...(G.room==='onsen'&&a?[['한 마리 띄운다',()=>mdPut(1)],...(a>1?[[`모두 띄운다 · ${a}마리`,()=>mdPut(a)]]:[])]:[]),...(b?[['한 마리 건진다',()=>mdTake(1)],...(b>1?[[`모두 건진다 · ${b}마리`,()=>mdTake(b)]]:[])]:[]),['그만둔다',null]])}
{const base=use;use=function(k){return k==='mduck'?mdMenu():base(k)}}
MENUS.push((m,o)=>G.room==='onsen'&&(P.sit?.bath||o?.act==='bath'||o?.act==='vend')&&!P.carry&&(G.items.mduck||mdN())?[...(m||[]),[`미니 오리를 띄우거나 건진다 · 가방 ${G.items.mduck||0}, 물 위 ${mdN()}`,mdMenu]]:m);
