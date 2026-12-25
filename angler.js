/* ===== 낚시 도구 사기, 물가 낚시, 바닷속 낚시 =====
   낚싯대는 가게와 주민에게서 산다. 가방에 남아서 어디서든 꺼내 든다.
   낚싯대를 들고 연못, 강, 바다 가까이 가면 그 자리에서 낚시할 수 있다. 찌를 던지는 쪽과 높이는 서 있는 자리로 정하므로 친구 화면에서도 똑같이 보인다 */
ITEMS.rod[1]='손에 들고 물가에 가면 낚시하고, F를 누르면 친구를 낚아 당긴다';
/* 낚싯대와 잠자리채는 마을 가게, 마을 주민, 고양이 매점에서 사고, 가게에 되팔 수 있다 */
const TOOLP={rod:10,net:8},TOOLT={rod:'들고 물가나 바닷속에서 E로 낚시한다',net:'들고 F로 휘둘러 나비와 곤충을 잡는다'};
function toolBuy(k){if(G.won<TOOLP[k])return toast('은화가 모자라요');G.won-=TOOLP[k];add(k);save();ding();toast(`${josa(ITEMS[k][0],'을','를')} 샀어요! 가방에 넣어 두면 어디서든 꺼내 들어요`);log(`은화 ${TOOLP[k]}닢에 ${josa(ITEMS[k][0],'을','를')} 샀다.`);renderUI()}
const toolAsk=n=>say(n,`“낚싯대는 ${TOOLP.rod}닢, 잠자리채는 ${TOOLP.net}닢이에요. 한번 사 두면 계속 쓸 수 있답니다.” (가진 은화 ${G.won}닢)`,['rod','net'].map(k=>[`${josa(ITEMS[k][0],'을','를')} 산다 · ${TOOLP[k]}닢`,()=>toolBuy(k)]));

const REACH=36,SHOFF=(()=>{const a=[];for(let x=-REACH;x<=REACH;x+=4)for(let y=-REACH;y<=REACH;y+=4){const d=Math.hypot(x,y);if(d<=REACH)a.push([x,y,d])}return a.sort((p,q)=>p[2]-q[2])})();
/* 물 위인가: 눈꽃마을과 별숲마을은 둥근 연못, 나머지는 강과 바다 */
function onWater(x,y){const k=line().k;if(k===2&&[PIER,DECK].some(([a,b,w,h])=>x>a-4&&x<a+w+4&&y>b&&y<b+h+4))return false;const [a,b,w,h]=VIL[k].water;return k===0||k===3?((x-a-w/2)/(w/2))**2+((y-b-h/2)/(h/2))**2<.88:x>a+4&&x<a+w-4&&y>b+6&&y<b+h-2}
/* 선 자리에서 찌를 던질 쪽(f)과 찌가 뜨는 높이(dy). 보고 있는 쪽을 먼저 본다 */
function fishDir(x,y,face){const v=face<0?-1:1;for(const f of [v,-v])for(const dy of [20,0,-14])if(onWater(x+27*f,y+dy))return{f,dy};return null}
const SEADY=30;
let shoreC={k:'',s:null};
/* 낚싯대를 들고 물가에 있으면 가장 가까운 낚시 자리를 돌려준다 */
function shoreNow(){if(P.hold?.k!=='rod'||P.carry||P.fish||P.sit||line().moving)return null;if(G.room==='sea')return{x:P.x,y:P.y,f:P.face,dy:SEADY};if(G.room!=='st')return null;const [a,b,w,h]=VIL[line().k].water,m=REACH+34;if(P.x<a-m||P.x>a+w+m||P.y<b-m||P.y>b+h+m)return null;
  const k=[P.x>>1,P.y>>1,P.face,line().v].join();if(shoreC.k===k)return shoreC.s;let s=null;
  for(const [ox,oy] of SHOFF){const x=P.x+ox,y=P.y+oy;if(solid(x,y))continue;const d=fishDir(x,y,P.face);if(!d||solid(P.x+ox/2,P.y+oy/2))continue;s={x,y,...d};break}
  shoreC={k,s};return s}
function shoreCast(){const s=shoreNow();if(!s||!playable())return;const go_=()=>{if(!playable()||P.fish||P.hold?.k!=='rod'||Math.hypot(P.x-s.x,P.y-s.y)>9)return;P.go=null;P.x=s.x;P.y=s.y;castAt_(s.f,s.dy)},d=Math.hypot(P.x-s.x,P.y-s.y);
  if(d<3)return go_();P.go={pts:[[s.x,s.y]],x:s.x,y:s.y,o:null,t:0};setTimeout(go_,Math.min(900,d*14+80))}
/* 물가에서는 가까운 물건의 선택지 앞에 낚시하기를 끼워 넣는다 */
let shoreObj=o=>{const s=shoreNow();return s?{t:'shore',n:G.room==='sea'?'바닷속 낚시':'물가 낚시',d:'낚싯줄을 드리우기 좋은 자리.',act:'shore',x:o?.x||0,y:o?.y||0,w:0,h:0,sub:o&&o.act!=='fish'?o:null}:o};
ACT.shore=o=>[['낚시를 한다 (E)',shoreCast],...(o.sub?menuFor(o.sub):[])];

/* ---------- 바닷속 낚시 ---------- 떠 있는 자리에서 줄을 아래로 늘어뜨린다. 손으로 잡는 물고기가 바늘에도 문다 */
const SEAL=[['clownf',.27],['tang',.5],['mackerel',.68],['puffer',.81],['seahorse',.91],['octopus',1]];
const fishPick=(f,tg)=>{const q=Math.random();if(G.room==='sea')return q<.05?'boot':(tg&&q<.25?['puffer','seahorse','octopus'][R(3)]:SEAL.find(z=>(q-.05)/.95<=z[1])[0]);const V=VIL[f.k];return q<.08?'boot':V.fish[2]&&q>.7?V.fish[2]:q<(tg?.5:.35)?V.fish[1]:V.fish[0]};
function seaRod(g,x,y,f,o,t,skin){const m=o.fish|0;g.save();g.translate(Math.round(x),Math.round(y));if(f<0)g.scale(-1,1);
  const pull=m===3?Math.sin(t/55)*1.4+(Date.now()-(o.pull||0)<90?3:0):0,TX=31,TY=-29+(m===3?9:m===2?3:0);let X=0,Y=0;for(let i=0;i<=20;i++){const q=i/20;X=9+q*(TX-9);Y=-12+(TY+12)*Math.sin(q*1.45)/Math.sin(1.45)-pull*q;px(g,X,Y,2,q<.3?3:2,q<.3?'#4a2f22':i%6?'#8a5c3c':'#d9b56d')}px(g,7,-14,4,4,skin);
  if(m===4)return g.restore();
  const hx=m?27+Math.sin(t/700)*2.5+(m===3?Math.sin(t/150)*7:0):TX+Math.sin(t/600)*2,hy=m?SEADY+(m===2?5+Math.sin(t/50)*2:m===3?Math.sin(t/110)*3:Math.sin(t/500)*2):TY+16;
  g.strokeStyle='rgba(244,250,255,.9)';g.lineWidth=.8;g.beginPath();g.moveTo(X+1,Y+1);g.quadraticCurveTo((X+hx)/2+(m===1?3:0),(Y+hy)/2,hx,hy);g.stroke();
  if(m===3){const c=fishArt(FPOW[o.fk]?o.fk:'boot');for(let i=0;i<7;i++){const q=(t/520+i/7)%1;px(g,hx+Math.sin(i*2.4+t/200)*12,hy+6-q*22,1+i%2,1+i%2,`rgba(240,252,255,${1-q})`)}g.translate(Math.round(hx),Math.round(hy+5));g.rotate(-1.1+Math.sin(t/70)*.4);g.scale(-1,1);g.drawImage(c,-24,-10)}
  else{px(g,hx-1,hy,3,2,'#d8434c');px(g,hx-1,hy+2,3,2,'#ffffff');px(g,hx,hy+4,1,3,'#c8d2e0');px(g,hx+1,hy+6,2,1,'#c8d2e0');if(m)glow(g,hx,hy+2,12,'#ffe58a',.3+Math.sin(t/300)*.1);if(m===2){for(let i=0;i<4;i++)px(g,hx-7+i*5,hy-4-(t/60+i*3)%8,1,1,'#ffffff')}}
  g.restore();if(m===2){px(g,x-1,y-54,3,7,'#ffcf6b');px(g,x-1,y-45,3,3,'#ffcf6b')}}
