/* ===== 벚꽃마을 아래쪽 공원: 얼굴 구멍 포토존, 꽃바람 빙글이, 휘날리는 꽃잎 ===== */
const PHB=530,PHY=PHB-16,PHG=35,PHS=[
  {n:'곰과 꿀벌 포토존',x:248,a:['bear','bee']},
  {n:'봄 소풍 포토존',x:392,a:['bunny','cat','dog','panda']},
  {n:'숲속 친구들 포토존',x:12,a:['fox','chick','sheep','frog','racc','bear2']}].map((q,i)=>({...q,i,w:q.a.length*PHG+12,s:q.a.map((_,j)=>q.x+6+PHG*j+(PHG>>1))}));
const phOf=(x,y)=>G.room==='st'&&line().k===4&&Math.abs(y-PHY)<3?PHS.find(b=>b.s.some(s=>Math.abs(s-x)<4)):null,phAt=(x,y)=>!!phOf(x,y);
const PHC={bear:['#b07a48','#e6c090','#6a4326'],bear2:['#f4efe8','#ffffff','#9a8f9c'],bee:['#f6c83e','#fff0b0','#6a4a1c'],bunny:['#fbe9ee','#ffffff','#b98598'],cat:['#8d8a9c','#e9e6f0','#4a4658'],dog:['#e3a860','#fff0d8','#80522a'],panda:['#ffffff','#ffffff','#3a3644'],fox:['#e8803c','#fff0e0','#8a4018'],chick:['#ffe066','#fff6c0','#b08424'],sheep:['#ffffff','#fff6ee','#a79ab4'],frog:['#86c45c','#e0f4b8','#3f7030'],racc:['#9a90a0','#efe8ee','#4a4252']};
/* 동물 하나: 얼굴 자리는 나중에 뚫는다. cx는 가운데, b는 팻말 바닥 */
function phAnimal(g,cx,b,k){const [c,l,o]=PHC[k],hy=b-35,ov=(x,y,rx,ry,q)=>{for(let j=-ry;j<=ry;j++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(j/(ry+.4))**2)));px(g,x-w,y+j,w*2+1,1,q)}},both=(x,y,rx,ry,q)=>{for(const s of [-1,1])ov(cx+s*x,y,rx,ry,q)},ear=(w,h,x,q,p)=>{for(const s of [-1,1])for(let j=0;j<h;j++){const z=Math.max(1,Math.round(w*(j+1)/h));px(g,cx+s*x-(z>>1)-1,hy-11-h+j,z+2,1,o);px(g,cx+s*x-(z>>1),hy-11-h+j,z,1,q);if(j>3&&z>4)px(g,cx+s*x-(z>>1)+2,hy-11-h+j,z-4,1,p)}};
  if(k==='bee'){both(17,b-19,6,8,'#9ab8d0');both(17,b-19,5,7,'#e4f4ff')}
  if(k==='fox'){ov(cx+14,b-10,5,9,o);ov(cx+14,b-10,4,8,c);ov(cx+14,b-16,3,3,l)}if(k==='racc')for(let i=0;i<5;i++)px(g,cx-18,b-19+i*3,6,3,i%2?o:c);
  // 귀
  if(/bear|panda/.test(k)){const e=k==='panda'?o:c;both(12,hy-13,6,6,o);both(12,hy-13,5,5,e);if(k!=='panda')both(12,hy-12,3,3,k==='bear2'?'#f7c6d0':l)}
  if(k==='bunny'){both(7,hy-21,5,12,o);both(7,hy-21,4,11,c);both(7,hy-20,2,8,'#f7a8c0')}
  if(k==='cat')ear(11,11,10,c,'#f2a2b6');if(k==='fox')ear(12,13,10,c,'#5a2c18');if(k==='racc')ear(10,9,11,c,l);
  if(k==='dog'){both(16,hy-6,5,10,o);both(16,hy-6,4,9,'#b9783a')}
  if(k==='chick'){for(const [x,y] of [[0,-20],[-3,-18],[3,-18]])ov(cx+x,hy+y,1,3,'#f0a838')}
  if(k==='frog'){both(9,hy-14,6,6,o);both(9,hy-14,5,5,c);both(9,hy-14,3,3,'#ffffff');both(9,hy-13,1,2,'#2a2a2a')}
  if(k==='bee')for(const s of [-1,1]){for(let i=0;i<8;i++)px(g,cx+s*(5+i*.6),hy-15-i,2,2,o);ov(cx+s*10,hy-23,2,2,o);ov(cx+s*10,hy-23,1,1,'#fff0b0')}
  // 몸
  ov(cx,b-11,14,12,o);ov(cx,b-11,13,11,c);if(k==='bee')for(const y of [-17,-10,-3])px(g,cx-12,b+y,25,3,o);else ov(cx,b-9,8,8,l);if(k==='panda'){both(11,b-13,4,6,o)}else{both(13,b-13,4,5,o);both(13,b-13,3,4,c)}both(6,b-2,5,3,o);both(6,b-2,4,2,k==='chick'?'#f0a838':k==='panda'?'#3a3644':c);
  // 머리 테
  ov(cx,hy,17,16,o);ov(cx,hy,16,15,c);if(k==='sheep')for(let i=0;i<14;i++){const a=i/14*TAU;ov(Math.round(cx+Math.cos(a)*14),Math.round(hy+Math.sin(a)*13),4,4,i%2?'#ffffff':'#f0e8f2')}
  if(k==='fox'||k==='racc')both(12,hy+7,4,6,l);if(k==='cat')for(const x of [-4,0,4])px(g,cx+x,hy-15,2,3,o);if(k==='racc')both(13,hy,3,4,o);
  ov(cx,hy,13,12,mix(o,'#000000',.15));
  // 손에 든 것
  if(k==='bear'){px(g,cx-5,b-14,10,9,'#8a4a1c');px(g,cx-4,b-13,8,7,'#f0a830');px(g,cx-5,b-15,10,2,'#fff0c0');px(g,cx-1,b-11,3,2,'#fff0c0')}
  if(k==='bunny'){for(let j=0;j<8;j++)px(g,cx-2+(j>>2),b-14+j,Math.max(1,5-(j>>1)),1,'#f08a3c');px(g,cx-1,b-17,2,3,'#6fae5a');px(g,cx+2,b-17,2,3,'#6fae5a')}
  if(k==='cat')rowsAt(g,cx-5,b-14,['..bbbb..b','.bkbbbbbb','bbbbbbbb.','.bbbbbb.b'],{b:'#6fb4e0',k:'#1c2a50'});
  if(k==='panda'){px(g,cx-1,b-19,3,15,'#5f9a48');px(g,cx-1,b-14,3,1,'#3f7030');px(g,cx+2,b-18,4,2,'#8fcc5a')}
  if(k==='chick'||k==='dog'){ov(cx,b-11,3,3,'#f7a8c0');ov(cx,b-11,1,1,'#fff3b8')}}
const phC={};
function phBoard(b){if(phC[b.i])return phC[b.i];const W=b.w,H=78,c=mkc(W,H+2),g=c.getContext('2d'),r=rng(b.i*7+5),top=x=>{const e=Math.min(x,W-1-x);return Math.round(6+Math.sin(x/PHG*Math.PI*2+1)*1.5+(e<8?(8-e)**2/8:0))};
  for(let x=0;x<W;x++){const t=top(x);px(g,x,t,1,H-t,'#7a4f36');if(x>1&&x<W-2){px(g,x,t+2,1,H-t-4,'#c99a6c');if(x>3&&x<W-4){for(let y=t+4;y<H-5;y++)px(g,x,y,1,1,y<30?mix('#a8dcf2','#e4f4f6',y/30):y<50?mix('#e4f4f6','#ffe3ec',(y-30)/20):'#a9d08c');px(g,x,46+Math.round(Math.sin(x/11)*3),1,H-51-Math.round(Math.sin(x/11)*3),'#a9d08c')}}}
  for(let i=0;i<W/3;i++){const x=6+r()*(W-14),y=52+r()*18;px(g,x,y,2,1,i%3?'#8fbc72':'#ffc2d4')}for(let i=0;i<W/4;i++){const x=6+r()*(W-14);px(g,x,top(x|0)+5+r()*30,2,1,i%2?'#ffb4ca':'#ffffff')}
  for(const x of [10,W-12])for(let i=0;i<9;i++)dot_(g,x+(r()*18-9)|0,(top(Math.max(0,Math.min(W-1,x)))+8+r()*9)|0,3,['#f9b4ca','#ffe3ec','#f28aa8'][i%3]);
  b.a.forEach((k,j)=>phAnimal(g,6+PHG*j+(PHG>>1),H-5,k));
  g.globalCompositeOperation='destination-out';for(const s of b.s){const cx=s-b.x,hy=H-35;for(let j=-11;j<=11;j++){const w=Math.round(12*Math.sqrt(1-(j/11.4)**2));px(g,cx-w,hy-5+j,w*2+1,1,'#000')}}g.globalCompositeOperation='source-over';
  for(const x of [5,W-9]){px(g,x,H-2,5,4,'#5a3826')}return phC[b.i]=c}
DRAW.board=(g,o)=>g.drawImage(phBoard(PHS[o.i]),0,-12);
const phFree=(b,skip)=>{const T=[P.sit?.ph===b.n&&skip!==P?P.x:-99,...crew.filter(c=>fOf(c).room==='st'&&fOf(c).p.st===1).map(c=>fOf(c).x),...ghosts().filter(q=>q!==skip&&q.room==='st'&&q.st==='sit').map(q=>q.x)];return b.s.filter(s=>!T.some(x=>Math.abs(x-s)<8))};
const phNear=(L,x)=>L.slice().sort((a,b)=>Math.abs(a-x)-Math.abs(b-x))[0];
function phSit(b){const x=phNear(phFree(b,P),P.x);if(x===undefined)return toast('자리가 다 찼어요');P.go=P.fish=null;P.sit={o:b.n,at:Date.now(),room:G.room,back:PHB+9,ph:b.n};P.x=x;P.y=PHY;P.face=1;bell(hz(12),0,.06,.25);log(`${b.n} 뒤로 가서 구멍에 얼굴을 쏙 넣었다.`);pushPresence(1);renderUI()}
function phMove(){const b=phOf(P.x,P.y);if(!b)return;const i=b.s.indexOf(P.x),F_=phFree(b,P),x=[...b.s.slice(i+1),...b.s.slice(0,i)].find(s=>F_.includes(s));if(x===undefined)return toast('빈 자리가 없어요');P.x=x;P.sit.at=Date.now();bell(hz(9),0,.05,.2);pushPresence(1);renderUI()}
function phCall(){const b=phOf(P.x,P.y);if(!b)return;let n=0;for(const q of ghosts()){if(q.st==='carried'||q.room==='st'&&phOf(q.x,q.y)===b&&q.st==='sit')continue;const x=phNear(phFree(b,q),P.x);if(x===undefined)break;palTake(q);gLeave(q);q.path=[];q.then=q.next=null;q.goal='';q.hold=null;q.room='st';q.x=x;q.y=PHY;q.back=PHB+9;q.f=1;gStay(q,9e4,'포토존에서 사진 찍는 중','sit',pick(['쏙!','여기 봐!','김치~','나 귀엽지?']));n++}toast(n?`친구 캐릭터 ${n}명이 왔어요`:'부를 친구 캐릭터나 빈자리가 없어요');renderUI()}
/* 자동 사진: 셋을 세고, 같은 팻말에 얼굴을 넣은 사람 모두의 앨범에 들어간다 */
let SN={n:0,at:0,i:0},snDo=null,snLast=0;const snSeen=new Map(),cntEl=el('div');cntEl.id='phCnt';cntEl.hidden=true;cntEl.setAttribute('aria-live','assertive');$('flash').after(cntEl);
function snGo(){const b=phOf(P.x,P.y);if(!b||snDo)return;SN={n:SN.n+1,at:Date.now()+3200,i:b.i};snDo={at:SN.at,i:b.i};snLast=0;pushPresence(1);renderUI()}
STEPS.push(()=>{if(!snDo){if(!cntEl.hidden)cntEl.hidden=true;return}const b=P.sit?.ph&&phOf(P.x,P.y),l=snDo.at-Date.now();if(!b||b.i!==snDo.i||l<-1500){snDo=null;return}if(l<=0){snDo=null;cntEl.hidden=true;requestAnimationFrame(()=>requestAnimationFrame(()=>takePhoto(1)));return}const n=Math.min(3,Math.ceil(l/1000));if(n!==snLast){snLast=n;cntEl.textContent=n;cntEl.hidden=false;bell(hz(12),0,.07,.18)}});
PUBS.push(()=>({pc:SN.n&&Date.now()-SN.at<4000?[SN.n,SN.at,SN.i]:null}));
FRS.push((p,first)=>{if(!Array.isArray(p.pc))return;const n=num(p.pc[0],0,1e9),was=snSeen.get(F.pid)||0;snSeen.set(F.pid,n);if(n<=was||snDo||F.room!=='st')return;const b=P.sit?.ph&&phOf(P.x,P.y),at=num(p.pc[1],0,9e15)+skew;if(!b||b.i!==p.pc[2]||at-Date.now()<200||at-Date.now()>5000)return;snDo={at,i:b.i};snLast=0;log(`${josa(F.name,'이','가')} 사진을 찍는다. 여기 보세요!`)});
ACT.board=o=>[['얼굴을 쏙 넣는다',()=>phSit(PHS[o.i])],['살펴본다',tell(o.n,`얼굴 구멍이 ${PHS[o.i].s.length}개 뚫린 나무 팻말. 뒤에 서서 얼굴을 넣고 찍으면 그림 속 동물이 된다.`,3)]];
MENUS.push(m=>P.sit?.ph?[['하나, 둘, 셋! 자동 사진을 찍는다',snGo],['옆 구멍으로 옮긴다',phMove],...(ghosts().length?[['친구 캐릭터들을 부른다',phCall]]:[]),['팻말 앞으로 나온다',()=>{standUp();pushPresence(1);renderUI()}]]:m);

/* ---------- 꽃바람 빙글이: 여섯이 함께 타는 회전 놀이기구 ---------- */
const MGX=630,MGY=508,MGW=7,MGK=.1,MG={n:0,a:0,w:0,t:Date.now()},mgS=pid=>MGC[pid]??0,MGC={};
const mgNow=()=>{const s=Math.min(600,(Date.now()-MG.t)/1000),e=Math.exp(-MGK*s);return{w:MG.w*e,a:MG.a+MG.w/MGK*(1-e)}},mgPos=(i,a=mgNow().a)=>{const q=a+i*TAU/6;return{x:MGX+Math.cos(q)*39,y:MGY+Math.sin(q)*12,f:Math.sin(q)>0?-1:1,q}};
const mgSlot=p=>Array.isArray(p.mg)&&p.mg[0]>=0&&p.mg[0]<6?p.mg[0]|0:-1,mgTaken=()=>crew.map(c=>fOf(c).room==='st'?mgSlot(fOf(c).p):-1).filter(i=>i>=0);
function mgPush(dw){const q=mgNow();MG.a=q.a%TAU;MG.w=clamp(q.w+dw,0,MGW);MG.t=Date.now();MG.n++;pushPresence(1)}
function mgOn(){if(!playable())return;const T=mgTaken(),a=mgNow().a,L=[0,1,2,3,4,5].filter(i=>!T.includes(i)).sort((i,j)=>{const d=k=>{const p=mgPos(k,a);return Math.hypot(p.x-P.x,p.y-P.y)};const far=k=>Math.min(3,...T.map(t=>Math.min((k-t+6)%6,(t-k+6)%6)));return far(j)-far(i)||d(i)-d(j)});if(!L.length)return toast('여섯 자리가 다 찼어요');standUp();P.fish=P.go=null;P.mg={i:L[0],cb:0,at:0,top:0};bell(hz(7),0,.07,.3);log('꽃바람 빙글이에 올라탔다. 내가 앞쪽 꽃 표시를 지날 때 E를 누르면 더 빨리 돈다.');toast('앞쪽 꽃을 지날 때 E! 움직이면 내려와요');pushPresence(1);renderUI()}
function mgOff(){if(!P.mg)return;const fast=mgNow().w>3.6;P.mg=null;P.x=MGX+(P.x<MGX?-1:1)*24;P.y=MGY+30;if(fast){emote('dizzy');log('땅이 아직도 빙글빙글 돈다.')}pushPresence(1);renderUI()}
function mgPress(){const q=P.mg,n=Date.now();if(!q||n-q.at<280)return;const {w}=mgNow();q.at=n;if(w<.7){mgPush(1.7);clack(.3);judge(()=>P.mg&&{x:P.x,y:P.y-4},1,0);return}
  const e=Math.abs(((mgPos(q.i).q-Math.PI/2)%TAU+TAU+Math.PI)%TAU-Math.PI),k=e<Math.max(.34,w*.08)?0:e<Math.max(.8,w*.19)?1:2;if(k<2&&n-(q.ok||0)<TAU/w*550)return;if(k<2)q.ok=n;q.cb=k<2?q.cb+1:0;judge(()=>P.mg&&{x:P.x,y:P.y-4},k,q.cb);mgPush(k===0?1.1:k===1?.55:-.3);bell(hz(SCALE[Math.min(7,Math.floor(w))]+(k<2?7:0)),0,k<2?.09:.04,.4);if(k<2)puff(MGX,MGY+18,k?'#ffe3ec':'#ff9fbf',k?4:10);if(q.cb&&q.cb%10===0){G.won++;feel(0,6);toast(`${q.cb}번 이어 밀었어요! 은화 +1`);save()}}
STEPS.push(()=>{const here_=G.room==='st'&&line().k===4;if(!here_){P.mg=null;MG.w=0;return}const a=mgNow();
  if(P.mg){if(P.rid||P.yank||P.lie||P.sit||P.pit||fallen()||iced()){P.mg=null}else{const T=crew.filter(c=>fOf(c).room==='st'&&mgSlot(fOf(c).p)===P.mg.i);if(T.some(c=>fOf(c).pid<G.pid)){const f=[0,1,2,3,4,5].find(i=>!mgTaken().includes(i));if(f===undefined)return mgOff();P.mg.i=f;pushPresence(1)}const p=mgPos(P.mg.i,a.a);P.x=p.x;P.y=p.y;P.face=p.f;P.walk=false;if(a.w>6&&!P.mg.top){P.mg.top=1;log('꽃바람이 회오리친다! 최고 속도다.');emote('whee');feel(0,8);if(someF(()=>F.room==='st'&&mgSlot(F.p)>=0))nearUp(2)}}}
  eachF(()=>{const i=F.room==='st'?mgSlot(F.p):-1;if(i<0||!Fpos)return;const p=mgPos(i,a.a);F.x=Fpos.x=p.x;F.y=Fpos.y=p.y;F.f=p.f})});
Object.assign(EMO,{dizzy:'어질어질~',whee:'꺄아아~!'});
PUBS.push(()=>({mg:P.mg||MG.n?[P.mg?P.mg.i:-1,MG.n,+MG.a.toFixed(3),+MG.w.toFixed(3),MG.t,G.trn.v]:null}));
FRS.push(p=>{const d=p.mg;if(!Array.isArray(d)||d[5]!==G.trn.v)return;const n=num(d[1],0,1e9),w=num(d[3],0,MGW,0);if(n<MG.n||n===MG.n&&w<=MG.w)return;Object.assign(MG,{n,a:num(d[2],-TAU,TAU,0),w,t:Math.min(Date.now(),num(d[4],0,9e15)+skew)})});
MENUS.push(m=>P.mg?[['힘껏 민다 (E)',mgPress],['빙글이에서 내려온다',mgOff]]:m);
ACT.mgr=o=>[['빙글이에 올라탄다',mgOn],['옆에서 힘껏 밀어 준다',()=>{mgPush(1.2);clack(.4);puff(P.x+P.face*12,P.y-12,'#ffd3e0',8);log('빙글이를 힘껏 밀었다. 꽃바람이 인다.')}],['살펴본다',tell(o.n,o.d)]];
DRAW.mgr=(g,o,t)=>{const a=mgNow().a,cx=o.w/2,cy=MGY-o.y;for(let j=0;j<8;j++)ovl(g,cx,cy+8-j,54,18,j<2?'#5f4436':'#a86a5a');for(let y=-18;y<=18;y++){const W=Math.round(54*Math.sqrt(1-(y/18.4)**2));for(let x=-W;x<W;x+=2){const d=Math.hypot(x/54,y/18),q=((Math.atan2(y/18,x/54)-a)/TAU*12%12+12)%12|0;px(g,cx+x,cy+y,2,1,d>.93?'#fff3d8':d>.86?'#d8788f':d<.2?'#fff0f5':q%2?'#ffd3e0':q%4?'#f79ab6':'#ffb870')}}
  // 앞쪽 꽃 표시: 지금 내가 지나가면 환해진다
  const on_=P.mg&&Math.abs(((mgPos(P.mg.i,a).q-Math.PI/2)%TAU+TAU+Math.PI)%TAU-Math.PI)<Math.max(.34,mgNow().w*.08);if(on_)glow(g,cx,cy+27,22,'#fff0a0',.9);for(const [x,y] of [[0,-3],[3,-1],[2,2],[-2,2],[-3,-1]])dot_(g,cx+x,cy+27+y,2,on_?'#fff0a0':'#ff8fb0');dot_(g,cx,cy+27,1,on_?'#ffffff':'#fff3b8')};
const ovl=(g,x,y,rx,ry,c)=>{for(let j=-ry;j<=ry;j++){const w=Math.round(rx*Math.sqrt(1-(j/(ry+.4))**2));px(g,x-w,y+j,w*2,1,c)}};
DRAW.mgp=(g,o,t)=>{const a=mgNow().a;px(g,10,6,5,50,'#7a4f52');px(g,11,6,2,50,'#c08a86');for(let i=0;i<8;i++)px(g,10,12+i*6-(a*4%6),5,2,'#ffd3e0');for(let i=0;i<6;i++){const q=a+i*TAU/6,x=12+Math.cos(q)*10,y=4+Math.sin(q)*4;dot_(g,Math.round(x),Math.round(y),4,i%2?'#ffc2d4':'#f79ab6')}dot_(g,12,2,4,'#fff3b8');px(g,11,0,2,1,'#ffffff')};
{const base=villageObjs;villageObjs=k=>{const a=base(k),O_=(t,n,d,x,y,w,h,e)=>a.push({t,n,d,x,y,w,h,k,...e});if(k===4){for(const b of PHS)O_('board',b.n,`${b.s.length}명이 얼굴을 넣고 사진을 찍는 팻말.`,b.x,PHB-66,b.w,66,{act:'board',i:b.i,dep:12});
  O_('mgr','꽃바람 빙글이','여섯 명까지 올라타는 회전 놀이기구. 앞쪽 꽃 표시를 지날 때 밀면 점점 빨라진다.',MGX-54,MGY-18,108,42,{act:'mgr',dep:36});O_('mgp','꽃바람 빙글이','',MGX-12,MGY-56,24,56,{act:'mgr',soft:1,nohit:1});O_('tree','벚나무','가지가 천천히 흔들린다.',547,446,30,56,{soft:0});O_('tree','벚나무','가지가 천천히 흔들린다.',686,446,30,56,{soft:0})}return a}}
Object.assign(MC,{board:'#c99a6c',mgr:'#f79ab6',mgp:'#ffd3e0'});
/* 사진 찍을 때와 빙글이를 탈 때는 화면이 사람을 따라 흔들리지 않고 가운데에 멈춘다 */
const camAt=()=>{if(P.mg)return[MGX,MGY+14];const b=P.sit?.ph&&phOf(P.x,P.y);return b?[b.x+b.w/2,PHY]:[P.x,P.y]};

/* ---------- 휘날리는 꽃잎 ---------- 바람이 약했다 세졌다 하고, 화면을 따라 끝없이 이어진다 */
const PTC=['#ff9fbf','#ffc2d4','#fff0f5','#f7a8c0','#ffd9e4'],gust=s=>Math.max(0,Math.sin(s*.42)*.7+Math.sin(s*.17+2)*.6);
let ptX=0,ptT=0;
function petalAir(g,t){const s=t/1000,w=lo.width+40,h=lo.height+30,G_=gust(s),dt=Math.min(.1,Math.max(0,s-ptT));ptT=s;const spin=P.mg||MG.w?mgNow().w:0;ptX+=dt*(16+G_*74);
  const one=(i,z)=>{const u=(i*.6180339)%1,v=(i*.7548776)%1,x=((u*w*9+ptX*z*(.8+u*.5)+Math.sin(s*1.3+i)*9-cam.x)%w+w)%w-20+cam.x,y=((v*h*7+s*(15+v*14)*z+Math.sin(s*.9+i*2)*7-G_*10*v-cam.y)%h+h)%h-15+cam.y,f=Math.floor(s*(3+v*3+G_*3)+i)%4,c=PTC[i%5];
    if(z>1.4){px(g,x,y+1,f%2?5:3,f%2?2:4,c);px(g,x+1,y,f%2?3:2,1,'#ffffff');return}const d='rgba(196,92,128,.55)';if(f===0){px(g,x,y,3,2,c);px(g,x,y+2,2,1,d)}else if(f===1){px(g,x,y,2,3,c);px(g,x+2,y+1,1,2,d)}else if(f===2){px(g,x,y,3,1,c);px(g,x+1,y+1,2,1,d)}else{px(g,x,y,2,2,c);px(g,x+1,y+2,1,1,d)}};
  const n=Math.round(w*h/1150);for(let i=1;i<=n;i++)one(i,1);for(let i=0;i<Math.round(n*.9*Math.min(1,G_));i++)one(200+i,1.25);for(let i=0;i<5;i++)one(500+i,1.7);
  // 빙글이가 빨라지면 꽃잎이 회오리로 솟는다
  if(spin>2)for(let i=0;i<Math.round(spin*9);i++){const q=(s*(.35+i%5*.05)+i*.137)%1,A=s*spin*.8+i*2.4,R_=24+q*38;px(g,MGX+Math.cos(A)*R_,MGY+4-q*86+Math.sin(A)*R_*.3,i%3?3:2,2,PTC[i%5])}}
{const base=funDraw;funDraw=function(g,t,r){base(g,t,r);if(r==='st'&&line().k===4)petalAir(g,t)}}
