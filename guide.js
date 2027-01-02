/* ===== 차장의 안내 =====
   열차에 오르면 차장이 따라 들어와 화면 설명을 하고, 칸 설명이 필요한지 물어본 뒤 칸을 하나씩 소개한다. 칸 설명은 그 칸에 처음 들어갔을 때만 나온다.
   G.gd={on:1 안내 중, 2 건너뛰었거나 거절함(칸과 마을마다 처음 한 번만 묻는다), v:{칸:설명을 들음}, s:{칸:물어봄}, q:2로 이어 갈 수 있는 저장}. 한 단계는 {t:말, sel:화면의 자리, o:칸 안의 물건, room/pan:화면이 훑는 칸, on/off:시범, wait:눌러야 할 버튼, play:설명하는 동안 직접 눌러 볼 수 있는 단계, key:E나 Q를 눌렀을 때 할 일, menu:상호작용 칸에 띄울 것} */
let gq=null,gdGo=0,gdTm=[],gdNo=0; // gdGo: 타이틀에서 '튜토리얼 다시 보기'로 들어왔다
const gdLater=(f,ms)=>gdTm.push(setTimeout(()=>{if(gq)f()},ms));
const gdEl=el('div'),gdH=el('i'),gdB=el('div','gdb'),gdF=el('canvas'),gdN=el('b','','차장'),gdT=el('p'),gdC=el('small'),gdR=el('div','row');
gdEl.id='gd';gdEl.hidden=true;gdF.width=gdF.height=50;gdT.setAttribute('aria-live','polite');gdB.setAttribute('role','dialog');gdB.setAttribute('aria-label','차장의 안내');
{const d=el('div','gdt');d.append(gdN,gdC,gdT);gdB.append(gdF,d,gdR)}gdH.className='gdh';gdEl.append(gdH,gdB);document.body.append(gdEl);

/* ---------- 진행 ---------- */
/* o.back: 첫 단계에서 ‘이전’을 누르면 할 일, o.at: 시작할 단계(-1이면 마지막) */
function gdRun(L,end,name,o={}){gdStop();L=L.filter(s=>!s.if||s.if());if(!L.length)return end&&end();gq={L,i:o.at===-1?L.length-2:-1,end,name,back:o.back,pz:false};keys.clear();P.go=null;S.busy=true;gdEl.hidden=false;gdStep(1)}
function gdClean(){gdTm.forEach(clearTimeout);gdTm=[];const s=gq?.L[gq.i];if(s?.off)s.off();document.querySelectorAll('.gdblink').forEach(e=>e.classList.remove('gdblink'))}
function gdStop(){if(!gq)return;gdClean();gq=null;gdCam=null;gdEl.hidden=true;document.body.append(gdEl);S.busy=false}
function gdEnd(){const e=gq?.end;gdStop();closeDlg();renderUI();e&&e()}
/* ui: 그 창 안을 설명하는 단계. '이전'으로 돌아오거나 창이 닫혀도 설명하는 동안은 늘 열려 있게 맞춘다 */
const gdUIon=u=>u==='set'?setDlg.open:u==='book'?$('bookDlg').open:panel?.t===u;
/* 화면의 자리(sel)를 짚는 단계에서는 그 자리의 버튼과 입력칸을 직접 써 볼 수 있다. 다른 곳은 눌리지 않는다.
   눌러서 다른 창이 열리면(gdPz) 차장은 그 창을 닫을 때까지 물러나 있다 */
const gdLive=s=>!!s&&!s.wait&&!!s.sel;
function gdPz(){const s=gq?.s;if(!s||s.wait&&s.ok())return false;const d=[...document.querySelectorAll('dialog[open]')].some(d=>!(s.ui==='set'&&d===setDlg||s.ui==='book'&&d.id==='bookDlg'||s.ui==='studio'&&d.id==='dressDlg'));return d||s.ui==='studio'&&!!draw||!!panel&&panel.t!==s.ui||chatOpen}
const gdUI=u=>{if(u==='studio'||u==='bag'||u==='coin'){if(setDlg.open)setDlg.close();if(panel?.t!==u)open_(u)}else if(u==='set'){if(panel)close_();if(!setDlg.open)$('setBtn').click()}else if(u==='book'){if(panel)close_();if(setDlg.open)setDlg.close();if(!$('bookDlg').open)bookOpen('dish')}else closeDlg()};
function gdStep(d){if(!gq)return;gdClean();const was=gq.s?.ui;gq.i+=d;if(gq.i>=gq.L.length)return gdEnd();const s=gq.s=gq.L[gq.i];gq.at=performance.now();gq.view=s.room||null;if(s.ui||was)gdUI(s.ui);if(!s.room&&!s.o)gdCam=null;if(s.o&&!gdCam)gdCam=[P.x,P.y];
  gdT.textContent=typeof s.t==='function'?s.t():s.t;gdC.textContent=gq.name+(gq.L.length>1?` ${gq.i+1}/${gq.L.length}`:'');gdEl.classList.toggle('free',!!(s.wait||gdLive(s)));gdEl.classList.toggle('play',!!s.play);S.busy=!s.wait&&!gdLive(s);
  const pv=gq.i||gq.back?[btn('이전',()=>gq.i?gdStep(-1):gq.back(),'gdp')]:[];
  const last=gq.i===gq.L.length-1,nx=btn(s.wait?(s.skip||'대신 눌러 주세요'):last?'알겠어요':'다음',()=>{if(s.wait)return $(s.wait).click();gdStep(1)},s.wait?'':'go');
  if(s.ask)gdR.replaceChildren(...pv,...s.ask.map(([t,fn],i)=>btn(t,fn,i===s.ask.length-1?'go':'')));else gdR.replaceChildren(btn('건너뛰기',gdEnd,'gdx'),...pv,nx);
  if(s.on)s.on();const e=gdTg(s)[0];if(e){const b=e.getBoundingClientRect();if(b.top<70||b.bottom>innerHeight-20)e.scrollIntoView({block:b.height>innerHeight*.6?'start':'center',behavior:'smooth'})}else if(s.o||s.room||s.scene){const b=$('screen').getBoundingClientRect();if(b.top<0||b.bottom+190>innerHeight)$('screen').scrollIntoView({block:'start',behavior:'smooth'})}
  if(s.blink)gdTg(s).forEach(e=>e.classList.add('gdblink'));bell(hz(14+gq.i%3*2),0,.035,.25);gdR.lastChild.focus({preventScroll:true})}
const closeDlg=()=>{if(panel)close_();if(setDlg.open)setDlg.close();if($('bookDlg').open)$('bookDlg').close()};
const gdTg=s=>(s.sel?[].concat(s.sel):[]).flatMap(q=>[...document.querySelectorAll(q)]).filter(e=>e.getClientRects().length);
/* 칸 안의 물건 자리를 화면 자리로 바꾼다 */
function gdObj(s){const L=[].concat(s.o).flatMap(k=>objs().filter(o=>o.t===k||o.act===k||o.n===k));if(s.close){const X=gdMan?.x??P.x;s.pick??=L.reduce((a,o,i)=>Math.abs(o.x+o.w/2-X)<Math.abs(L[a].x+L[a].w/2-X)?i:a,0);L.splice(0,L.length,...L.slice(s.pick,s.pick+1))}else L.length=Math.min(L.length,s.n||9);if(!L.length)return null;const x=Math.min(...L.map(o=>o.x)),y=Math.min(...L.map(o=>o.y)),X=Math.max(...L.map(o=>o.x+o.w)),Y=Math.max(...L.map(o=>o.y+o.h));return{x,y,X,Y}}
function gdBox(s){if(s.o){const q=gdObj(s);if(!q)return null;const b=mcv.getBoundingClientRect(),k=cam.s/cam.d,f=(v,c,o)=>o+(v-c)*k;return{l:Math.max(b.left,f(q.x,cam.x,b.left)),t:Math.max(b.top,f(q.y,cam.y,b.top)),r:Math.min(b.right,f(q.X,cam.x,b.left)),b:Math.min(b.bottom,f(q.Y,cam.y,b.top))}}
  if(s.room||s.scene){const b=mcv.getBoundingClientRect();return{l:b.left,t:b.top,r:b.right,b:b.bottom,in:1}}
  const L=gdTg(s).map(e=>e.getBoundingClientRect());return L.length?{l:Math.min(...L.map(b=>b.left)),t:Math.min(...L.map(b=>b.top)),r:Math.max(...L.map(b=>b.right)),b:Math.max(...L.map(b=>b.bottom))}:null}
function gdTick(t){if(gq){const s=gq.s,W=innerWidth,H=innerHeight,dl=document.querySelector('dialog[open]')||document.body;if(gdEl.parentNode!==dl&&!gdPz()){dl.append(gdEl);gdR.lastChild?.focus({preventScroll:true})}
  if(!on)return gdStop();
  const pz=gdPz();if(pz!==gq.pz){gq.pz=pz;if(!pz){gdUI(s.ui);gq.at=performance.now();const e=gdTg(s)[0];if(e)e.scrollIntoView({block:e.offsetHeight>innerHeight*.6?'start':'center',behavior:'smooth'});gdR.lastChild?.focus({preventScroll:true})}gdEl.hidden=pz}if(pz)return;
  // 창밖을 보듯 칸을 왼쪽에서 오른쪽으로 훑는다
  if(s.room){const w=roomW(s.room),u=clamp((t-gq.at-250)/(s.ms||5200),0,1),x=u*w;gdCam=[x,160];if(gdMan)Object.assign(gdMan,{room:s.room,x:clamp(x,24,w-24),y:AIS[s.room]+(s.room==='onsen'?2:10),f:1,walk:u>0&&u<1});if(u>=1&&t-gq.at>(s.ms||5200)+1500)return gdStep(1)}
  else if(s.o){const q=gdObj(s);if(q){const e=.12;gdCam=[gdCam[0]+((q.x+q.X)/2-gdCam[0])*e,gdCam[1]+(clamp((q.y+q.Y)/2+20,0,900)-gdCam[1])*e]}}
  const b=gdBox(s);
  const p=s.o?4:7,h=b&&b.r>b.l&&b.b>b.t?{l:Math.max(3,b.l-p),t:Math.max(3,b.t-p),r:Math.min(W-3,b.r+p),b:Math.min(H-3,b.b+p)}:null;gdH.style.cssText=h?`${s.o?'transition:none;':''}left:${h.l}px;top:${h.t}px;width:${Math.max(8,h.r-h.l)}px;height:${Math.max(8,h.b-h.t)}px`:'left:50%;top:-40px;width:0;height:0;border:0';
  const bw=gdB.offsetWidth,bh=gdB.offsetHeight,g=14;let x=h?clamp((h.l+h.r)/2-bw/2,10,W-bw-10):(W-bw)/2,y;
  if(!h)y=(H-bh)/2;else if(b.in){y=h.b+g+bh<H-6?h.b+g:Math.min(h.b,H)-bh-g}else if(h.b+g+bh<H-6)y=h.b+g;else if(h.t-g-bh>6)y=h.t-g-bh;else{y=clamp(h.t,10,H-bh-10);x=h.l-g-bw>6?h.l-g-bw:h.r+g+bw<W-6?h.r+g:x;if(x+bw>h.l&&x<h.r)y=H-bh-10}
  gdB.style.transform=`translate(${Math.round(x)}px,${Math.round(Math.max(8,y))}px)`;
  const c=gdF.getContext('2d'),q=sprite(COND);c.clearRect(0,0,50,50);if(q)c.drawImage(q.f[0],0,Math.floor(t/420)%2&&t-gq.at<1600?-1:0)}}
{const base=render;render=function(t,dt){gdTick(performance.now());const r=gq?.view;if(!r||r===G.room)return base(t,dt);
  const k=[G.room,OB,P.x,P.y,P.sit,P.lie,near];G.room=r;OB=objs();P.x=-600;P.sit=P.lie=null;near=null;try{base(t,dt)}finally{[G.room,OB,P.x,P.y,P.sit,P.lie,near]=k}}}
$('gd').addEventListener('click',e=>e.stopPropagation());
addEventListener('keydown',e=>{if(!gq||gdPz())return;const mine=gdLive(gq.s)&&gdIn(e.target);if(mine&&typing(e))return;if(gq.s.keys?.(e)||mine&&['Enter',' '].includes(e.key)){e.stopImmediatePropagation();return}if(e.target.closest?.('#gd')&&['Enter',' '].includes(e.key)||gq.s.wait&&e.key!=='ArrowLeft'||e.key==='Tab'){if(e.key!=='Escape'){e.stopImmediatePropagation();return}}e.stopImmediatePropagation();if(gq.s.key&&['KeyE','KeyQ'].includes(e.code)){e.preventDefault();if(!e.repeat)gq.s.key();return}if(e.key==='ArrowLeft'){e.preventDefault();if(!e.repeat)gdR.querySelector('.gdp')?.click();return}if(['Enter',' ','e','E','ㄷ','ArrowRight'].includes(e.key)){e.preventDefault();if(!e.repeat)gdR.lastChild.click()}else if(e.key==='Escape')e.preventDefault()},true);

/* ---------- 따라다니는 차장 ---------- */
const gdStand=(x,y,f=1)=>gdMan={room:G.room,x,y,f,walk:false};
function gdWalk(x,y,ms,then){const m=gdMan;if(!m)return;Object.assign(m,{tx:x,ty:y,sx:m.x,sy:m.y,t0:performance.now(),ms,walk:true,f:x<m.x?-1:1});gdLater(()=>{m.walk=false;m.t0=0;m.x=x;m.y=y;then&&then()},ms)}
{const base=waterFloor;waterFloor=function(list,g){base(list,g);const m=gdMan;if(!m||m.room!==G.room)return;if(m.t0){const u=clamp((performance.now()-m.t0)/m.ms,0,1);m.x=m.sx+(m.tx-m.sx)*u;m.y=m.sy+(m.ty-m.sy)*u}const t=performance.now();
  list.push({b:m.y,f:()=>{drawChar(g,sprite(COND),m.x,m.y,m.f,t,{walk:m.walk,dance:m.dance});if(m.carry)for(const s of [-1,1]){px(g,m.x+s*13-2,m.y-38,4,16,'#24356b');px(g,m.x+s*13-2,m.y-41,4,4,'#ffe0c8')}
    if(m.dance)for(let i=0;i<3;i++){const q=(t/1500+i/3)%1;g.globalAlpha=1-q;const X=Math.round(m.x-20+i*18+Math.sin(t/300+i)*3),Y=Math.round(m.y-46-q*18),c=['#ffd76a','#ffa6bc','#9fd8f0'][i];px(g,X,Y+4,3,2,c);px(g,X+2,Y,1,5,c);px(g,X+3,Y,2,1,c);g.globalAlpha=1}
    if(m.egg){px(g,m.x+m.f*13-2,m.y-14,5,6,'#c08a5a');px(g,m.x+m.f*13-1,m.y-15,3,1,'#c08a5a');px(g,m.x+m.f*13-1,m.y-13,1,2,'#f0c89a')}}})}}
/* 안내가 끝나고 다른 칸으로 가면 차장은 먼저 사라진다 */
STEPS.push(()=>{if(gdMan&&!gq&&gdMan.room!==G.room)gdMan=null});

/* ---------- 화면 설명 ---------- */
const gdDance=()=>{if(!gdMan||gdMan.room!==G.room)gdStand(P.x+34,P.y+2,-1);const f=P.x>roomW(G.room)-70?-1:1;Object.assign(gdMan,{x:P.x+f*36,y:P.y+2,f:-f,dance:1});P.face=f;const go_=()=>{emote('dance');[0,.25,.5,.75,1,1.25,1.5].forEach((q,i)=>bell(hz([12,16,19,16,21,19,16][i]),q,.05,.25));gdLater(go_,3300)};go_()};
const GDUI=[
  {t:'“다 타셨군요! 처음 오신 손님께는 제가 직접 안내해 드립니다. 먼저 화면 보는 법부터 하나씩 짚어 드리지요.”'},
  {sel:'#gbox',hit:'.szh',on:()=>szDemo(1),off:()=>szDemo(0),t:()=>szWide.matches?'“이 게임 화면은 크기를 바꿀 수 있습니다. 왼쪽, 오른쪽, 아래쪽 테두리나 아래 모서리를 잡고 끌어 보세요. 두 번 누르면 처음 크기로 돌아갑니다.”':'“이 게임 화면은 높이를 바꿀 수 있습니다. 아래쪽 테두리의 금색 손잡이를 잡고 위아래로 끌어 보세요. 두 번 누르면 처음 크기로 돌아갑니다.”'},
  {sel:'#myInfo',t:'“여기에 한마디를 적어 두시면 친구 화면에 있는 손님 프로필에 그대로 뜹니다. 지금 기분이나 약속을 적어 보세요.”'},
  {sel:'#muteBtn',t:'“물건을 쓰거나 장난을 치면 캐릭터가 알아서 한마디씩 합니다. 그 대사가 필요 없으시면 이 버튼으로 끌 수 있습니다.”'},
  {sel:'#cars',t:'“열차 안에 계실 때는 누가 어느 칸에 있는지 여기에 점으로 뜹니다. 금색 점이 손님, 다른 색 점이 친구분입니다.”'},
  {sel:'.route .next',t:()=>`“지금 어느 역에 서 있는지가 여기 뜹니다. 출발하면 다음 역까지 ${RIDE/6e4|0}분 ${RIDE/1e3%60}초쯤 걸리고, 얼마나 남았는지도 이 자리에서 볼 수 있습니다.”`},
  {sel:'.choices>.card:nth-child(1)',play:1,on:()=>gdSelf(1),off:()=>gdSelf(0),key:()=>gdLift(),menu:()=>P.carry?[]:[[`나를 직접 들쳐멘다${gdTap()?'':' (E)'}`,gdLift]],
    t:()=>gdMe?.up?P.carry?'“읏차! 손님이 손님을 들쳐메셨습니다. 이렇게 지금 할 수 있는 일에 맞춰서 버튼도 ‘내려놓는다’로 바뀝니다. 친구분 곁에서도 똑같이 하시면 됩니다.”':'“사뿐히 내려놓으셨습니다. 친구분이나 물건 가까이에 가시면 이 칸에 할 수 있는 일이 저절로 뜹니다.”':`“물건이나 사람 가까이에 가면 할 수 있는 일이 왼쪽 아래 이 칸에 뜹니다. 연습 삼아 ‘나를 직접 들쳐멘다’를 ${gdTap()?'눌러 보시겠어요?':'눌러 보시겠어요? E 키를 누르셔도 됩니다.'}”`},
  {sel:'#bag',t:()=>`“여기는 가방입니다. 줍거나 사신 물건이 들어오고, 자주 쓰는 물건은 이 ${BAGN}칸에 늘 보입니다.”`},
  {sel:'#bagBtn',wait:'bagBtn',ok:()=>panel?.t==='bag',t:()=>`“가방은 활짝 열어 볼 수도 있습니다. ${matchMedia('(pointer:coarse)').matches?'':'B 키를 눌러도 열리지요. '}가방 열기를 한번 눌러 보시겠어요?”`},
  {ui:'bag',sel:['.bagout','.bagin'],t:'“금색 칸이 화면에 늘 보이는 겉 칸, 점선 칸이 가방 속입니다. 물건을 누르고 옮길 칸을 누르면 자리가 바뀝니다.”'},
  {ui:'bag',sel:'#panel .baginfo',on:()=>gdPick(1),off:()=>gdPick(0),t:'“물건을 고르면 쓰거나 들 수 있고, 함께 탄 친구가 있으면 ‘건네기’로 선물할 수도 있습니다. 친구 프로필에 있는 ‘선물하기’를 누르셔도 됩니다.”'},
  {sel:'.choices>.card:nth-child(2)',play:1,on:()=>gdWine(1),off:()=>gdWine(0),key:()=>sip(),menu:m=>P.hold===gdWn?m?.slice(0,1):[],
    t:()=>!gdWn||gdWn.n<1?'“아래쪽 가운데는 소지품 칸입니다. 지금 쓰거나 먹거나 들 수 있는 물건만 보입니다. 제가 와인 한 잔을 손에 쥐여 드렸으니, 여기서 ‘마시기’를 눌러 맛을 보시겠어요?”':P.hold===gdWn?'“향이 좋지요? 먹을 것과 마실 것은 이렇게 조금씩 나눠 드시게 됩니다. ‘마시기’를 몇 번 더 누르면 잔이 비워집니다.”':'“깨끗이 비우셨군요! 볼이 발그레해지셨습니다. 드시면 온기와 여유, 기운이 차오르고, 다 드신 물건은 칸에서 사라집니다.”'},
  {sel:'.choices>.card:nth-child(3)',t:'“오른쪽은 친구와 함께하는 칸입니다. 춤추기, 하트, 비웃기처럼 친구와 주고받는 몸짓이 모여 있습니다.”'},
  {scene:1,on:gdDance,off:()=>{if(gdMan)gdMan.dance=0;myEmo=null},t:'“예를 들어 춤추기를 누르면, 자, 이렇게! 둘이 함께 추면 마음이 더 편안해집니다. 저도 왕년에는 꽤 췄지요.”'},
  {sel:'#you .palnew',if:()=>!isPub(),t:'“이쪽은 친구 칸입니다. 함께 탈 친구가 없으시면 여기 친구 만들기를 눌러 보세요. 이름과 모습을 정해서 친구 캐릭터를 다섯 명까지 만들 수 있습니다.”'},
  {sel:'#you',t:'“만든 친구도, 잠시 접속을 종료한 진짜 친구도 캐릭터가 알아서 열차와 마을을 돌아다닙니다. 앉아서 쉬기도 하고 온천에 몸을 담그기도 하지요. 다가가면 업어 주거나, 같이 다니자고 하거나, 함께 춤출 수도 있습니다.”'},
  {sel:'#mini',t:'“오른쪽에는 미니맵이 있습니다. M 키를 누르거나 지도를 누르면 크게 펼쳐지고, 다른 칸과 마을도 볼 수 있습니다.”'},
  {sel:'#note',on:()=>gdNote('todo'),off:()=>gdNote(),t:'“그 밑은 수첩입니다. 열차와 마을에서 해 볼 만한 일이 적혀 있고, 하신 일에는 저절로 줄이 그어집니다. 앨범과 도감도 여기서 펼칩니다. 하나씩 펼쳐 보겠습니다.”'},
  {sel:'#note',on:()=>gdAlbum(),off:()=>gdNote(),t:'“앨범입니다! 창가에서 풍경을 보시면 이런 엽서가 붙습니다. 지금 비어 있는 자리는 제가 견본을 꽂아 두었습니다.”'},
  {sel:'#noteB',on:()=>gdAlbum(1),off:()=>gdNote(),t:'“그 아래에는 낚은 물고기, 잡은 곤충, 찾은 별자리가 차례로 적힙니다. 찍은 사진과 그린 그림도 이 앨범에 모여서 크게 펼쳐 볼 수 있습니다.”'},
  {ui:'book',sel:'#bookDlg .bk',on:()=>gdBook(1),t:'“이번에는 레시피북입니다! 수첩에서 ‘레시피북’을 누르면 이렇게 책이 펼쳐지고, 화살표로 책장을 넘깁니다. 위쪽 갈피로는 종류를 고릅니다.”'},
  {ui:'book',sel:'#bookDlg .bkp:first-of-type .rcp:first-child',on:()=>gdBook(0),t:'“요리마다 들어가는 재료와 먹었을 때의 효과가 적혀 있습니다. 지금 가방에 있는 재료는 초록색으로 보입니다. 낚시 도감과 곤충 도감도 이런 책입니다.”'},
  {sel:'.logc',t:'“화면 아래쪽에 있는 이것은 기록입니다. 잠깐 못 보신 사이에 무슨 일이 있었는지 차례대로 적혀 있습니다.”'},
  {sel:['#ccN','#ccBtn'],blink:1,t:'“한 시간 동안 타고 계시면 접속 코인을 하나 드립니다. 옆의 접속 코인 상점에서 다른 데서는 못 구하는 물건과 바꾸세요. 깜빡이는 곳입니다!”'},
  {ui:'coin',sel:'#panel',t:'“접속 코인 상점은 이렇게 생겼습니다. 반려동물 산타모자와 목도리, 여러 색 야광봉, 둥실둥실 헬륨 풍선은 여기에서만 구할 수 있습니다. 맨 위에는 다음 코인까지 몇 분 남았는지 나옵니다.”'},
  {sel:['#noticeBtn','#updBtn'],t:'“공지사항이나 새로 바뀐 것이 생기면 이 두 버튼에서 확인하실 수 있습니다. 새 소식이 있으면 점이 붙습니다.”'},
  {sel:'#bgm',t:'“음악이 필요 없을 때는 이 음표 버튼을 누르시면 됩니다. 언제든 다시 켤 수 있습니다.”'},
  {sel:'#studioBtn',wait:'studioBtn',ok:()=>panel?.t==='studio',t:'“이번에는 꾸미기입니다. 여기를 한번 눌러 보시겠어요?”'},
  {ui:'studio',sel:'#panel',t:'“머리와 눈, 모자, 목도리, 꼬리와 날개까지 전부 여기서 고릅니다. 여행하면서 얻은 옷이나 액세서리도 여기에 모이니, 언제 어디서든 갈아입으실 수 있습니다.”'},
  {ui:'studio',sel:['.studio .gdhat','.studio .pv'],on:()=>gdHat(1),off:()=>gdHat(0),keys:e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();hatMove((e.key==='ArrowRight')-(e.key==='ArrowLeft'),(e.key==='ArrowDown')-(e.key==='ArrowUp'));return 1},t:()=>`“모자는 방향 버튼${gdTap()?'으로':'이나 화살표 키로'} 한 칸씩 옮길 수 있습니다. ${gdHt?'마침 모자가 없으셔서 제가 하나 빌려 드렸습니다. ':''}삐딱하게도, 푹 눌러 쓰게도 지금 직접 해 보세요.”`},
  {ui:'studio',sel:'.studio .gddot',t:'“도트 직접 찍기를 누르면 점을 하나하나 찍어서 세상에 하나뿐인 모습을 만들 수 있습니다.”'},
  {sel:'#setBtn',wait:'setBtn',ok:()=>setDlg.open,t:'“마지막입니다. 설정을 눌러 주시겠어요?”'},
  {ui:'set',sel:'#setDlg section:first-of-type',t:'“배경 음악과 효과음의 크기는 여기서 따로따로 조절합니다. 끝까지 내리면 꺼집니다.”'},
  {ui:'set',sel:'#setDlg section:has(textarea)',if:()=>gdHasAsk(),t:'“문의하기입니다. 갖고 싶은 의상이나 꾸미기, 바라는 설정, 이상한 점이 있으면 편하게 적어 보내 주세요.”'}];
/* 상호작용 설명: 나와 똑같이 생긴 사람을 잠깐 세워 두고 직접 들쳐메 보게 한다. 내 화면에서만 보인다 */
const gdTap=()=>matchMedia('(pointer:coarse)').matches;let gdMe=null,gdWn=null,gdWas=null,gdW0=0;
{const base=ghosts;ghosts=function(){const a=base();return gdMe?.up?[...a,gdMe]:a}}
function gdSelf(v){if(!v){if(gdMe?.up){if(P.carry?.g===gdMe)P.carry=null;puff(gdMe.x,gdMe.y-22,'#ffe58a',16)}gdMe=null;renderUI();return}
  standUp();gdMe={o:{pid:'gdme',name:G.name,info:'',look:G.look,art:G.art,photo:''},room:G.room,x:P.x,y:P.y,f:P.face,path:[],st:'',until:0,goal:'',label:'',dt:0,hold:null,own:true,ver:0,up:0};renderUI()}
function gdLift(){if(!gdMe)return;if(P.carry?.g===gdMe)return putDown();if(P.carry)return;gdMe.up=1;gdMe.until=Date.now()+9e5;pickUp(gdMe);const b=$('screen').getBoundingClientRect();if(b.top<-60||b.bottom>innerHeight+120)$('screen').scrollIntoView({block:'start',behavior:'smooth'})}
/* 소지품 설명: 와인 한 잔을 쥐여 준다. 남은 와인은 다음으로 넘어가면 차장이 거둬 간다 */
function gdWine(v){if(v){gdWas=P.hold?.n?null:P.hold;gdW0=G.items.wine||0;G.items.wine=gdW0+1;P.hold=gdWn={k:'wine',n:0,at:0}}
  else if(gdWn){if((G.items.wine||0)>gdW0)add('wine',gdW0-G.items.wine);if(P.hold===gdWn||!P.hold)P.hold=gdWas;gdWn=gdWas=null;if(tpW>Date.now()+1500)tpW=Date.now()+1500}
  pushPresence(1);renderUI()}
MENUS.push((m,o)=>gq?.s.menu?gq.s.menu(m,o):m);
/* 직접 눌러 보는 단계: 돌아다니지는 않고, 누른 뒤에는 차장의 말이 바뀐다. 휴대폰의 조사 버튼도 E와 같다 */
STEPS.push(()=>{const s=gq?.s;if(!gdLive(s)||gdPz())return;P.go=null;keys.clear();if(typeof s.t!=='function')return;const t=s.t();if(gdT.textContent!==t)gdT.textContent=t});
const gdIn=t=>!!t.closest?.(`#gd,${gq.s.hit||[].concat(gq.s.sel).join()}${gq.s.play?',#actBtn,#eatBtn':''}`);
for(const k of ['pointerdown','mousedown','click','dblclick'])addEventListener(k,e=>{const s=gq?.s;if(!e.isTrusted||!gdLive(s)||gdPz())return;if(s.key&&e.target.closest?.('#actBtn')){e.stopImmediatePropagation();if(k==='click')s.key()}else if(!gdIn(e.target)){e.stopImmediatePropagation();if(k!=='pointerdown')e.preventDefault()}else if(k==='click'&&!e.target.closest('#gd')){gq.used=s;if(e.detail&&!typing(e))setTimeout(()=>{if(gq&&!gdPz()&&!typing({target:document.activeElement||document.body}))gdR.lastChild?.focus({preventScroll:true})},60)}},true);
/* 수첩 설명: 할 일과 앨범을 차례로 펼치고, 설명이 끝나면 보던 쪽으로 돌려놓는다. 견본 엽서는 화면에만 그린다 */
let gdTab=null;
function gdNote(t){if(t)gdTab??=noteTab;else if(gdTab===null)return;noteTab=t||gdTab;if(!t)gdTab=null;noteUI(1)}
function gdAlbum(low){gdNote('album');const B=$('noteB');
  B.querySelectorAll('.post figure').forEach((f,i)=>{if(!f.classList.contains('no'))return;const c=f.querySelector('canvas');c.getContext('2d').drawImage(postcard(STOPS[i]),0,0);f.className='gds';f.lastChild.textContent=SCENES[STOPS[i]].n;f.append(el('em','','견본'))});
  const h=[...B.querySelectorAll('h4')].find(e=>e.textContent===(low?'낚은 물고기':'풍경 엽서'));B.scrollTop+=h?h.getBoundingClientRect().top-B.getBoundingClientRect().top:0}
/* 레시피북 설명: 첫 장부터 펼쳐 놓고 책장을 한 번 넘겨 보인다 */
function gdBook(v){Object.assign(bk,{b:'dish',t:'all',p:0});bkDraw();if(v){gq.used=null;gdLater(()=>gq.used||bkTurn(1),2200);gdLater(()=>gq.used||bkTurn(-1),4200)}}
/* 꾸미기 설명: 쓴 모자가 없으면 하나 빌려 씌운다. 다른 모자로 바꿔 쓰지 않았으면 넘어갈 때 도로 가져간다 */
let gdHt=0;
function gdHat(v){if(v){if(G.look.t)return;const i=HATS.findIndex((q,i)=>i&&owned(q,i,'t'));if(i<1)return;gdHt=i;Object.assign(G.look,{t:i,x:0,y:hatY(i)})}else{if(!gdHt)return;if(G.look.t===gdHt)Object.assign(G.look,{t:0,x:0,y:0});gdHt=0}save();pushArt();if(panel?.t==='studio')studioUI();renderUI()}
/* 가방 설명: 물건 하나를 골라 둔 모습을 보여 준다 */
const gdPick=v=>{const i=G.bagv.findIndex(k=>k&&k[0]!=='@');bagSel=v&&i>=0?{s:'o',i}:null;bagUI()};
const gdHasAsk=()=>setParts.length>0&&!!window.ACCT;

/* ---------- 칸 둘러보기 ---------- */
const GDCAR=[['casino','맨 왼쪽은 도박칸입니다. 과일 게임기와 폭죽 룰렛이 있고, 리듬 게임으로 은화를 벌 수 있습니다.'],['onsen','그 옆이 온천칸입니다. 노천탕에 몸을 담그고, 자판기에서 간식을 뽑습니다.'],['cabin','여기는 침대칸입니다. 자고, 편지를 쓰고, 옷을 갈아입습니다. 역에 내리는 문도 이 칸에 있습니다.'],['lounge','전망칸에는 큰 창과 피아노, 망원경, 카드 탁자가 있습니다. 풍경 보기에 가장 좋습니다.'],['dining','식당칸에서는 음식을 주문하거나 직접 요리합니다. 고양이 매점도 있답니다.'],['green','온실칸에서는 화분에 씨앗을 심어 기릅니다. 꿀벌도 함께 삽니다.'],['cab','맨 오른쪽은 제가 일하는 기관실입니다. 달릴 때는 운전하고, 서 있을 때는 차를 마시며 쉽니다. 놀러 오세요.']];
/* 화면 설명이 끝나면 먼저 어떤 칸들이 있는지만 알려 주고, 원할 때만 한 칸씩 훑는다 */
function gdAsk(){gdMark();const done=()=>{gdNo=performance.now()+900;gdMan=null},back=()=>gdRun(GDUI,gdAsk,'화면 설명',{at:-1});
  gdRun([{sel:'#cars',t:`“이다음부터는 열차에 대한 설명입니다. 왼쪽 첫 칸부터 ${ORDER.map(rname).join(', ')}이 있습니다. 각각의 칸에 대한 설명이 필요하실까요?”`,ask:[['아니요',()=>{gdStop();closeDlg();done();if(G.gd)G.gd.on=2;gdMute=roomN;save();log('차장이 말했다. “알겠습니다. 다른 칸에 처음 가시면 그때 한 번만 여쭙겠습니다.”');renderUI()}],['네',()=>{gdStop();gdRun(GDTOUR,done,'열차 설명',{back:gdAsk})}]]}],done,'열차 설명',{back})}
const GDTOUR=GDCAR.map(([room,t])=>({room,t:`“${t}”`}));

/* ---------- 칸마다의 설명: 차장은 문 옆에 얌전히 서 있다가, 손님이 말을 걸면 그때 설명한다 ---------- */
const GDR={
  cabin:[{o:'bed',close:1,t:'“먼저 침대칸입니다. 침대에 누우면 기운이 빨리 찹니다. 마을에 계신 채로 열차가 떠나도, 깨어나면 이 침대 위입니다.”'},{o:'desk',t:'“편지 책상에서는 친구에게 편지를 쓸 수 있습니다. 접속하지 않은 친구에게도 남겨 두면 전해집니다.”'},{o:'cam',t:'“작은 탁자 위의 카메라는 한 분에 한 대씩입니다. 풍경과 친구를 찍어 두면 사진으로 남습니다.”'},{o:'wardrobe',t:'“옷장에서도 옷을 갈아입을 수 있습니다.”'},{o:'depart',t:'“빨간 버튼은 칸마다 있습니다. 일행이 모두 타신 뒤에 누르고 가고 싶은 역을 고르시면 출발합니다.”'},{o:'exit',t:'“역에 서 있을 때는 이 승강구로 내려서 마을을 구경하세요. 시간 제한은 없습니다.”'},{scene:1,t:'“칸 설명은 여기까지입니다. 다른 칸에도 제가 문 옆에 서 있을 테니, 궁금하실 때만 말을 걸어 주세요. 천천히 즐기세요!”'}],
  casino:[{o:'slot',t:'“도박칸에 오신 걸 환영합니다! 과일 게임기는 같은 과일 세 개가 나오면 은화가 쏟아집니다. 너무 빠지지는 마시고요.”'},{o:'rhy',t:'“은화가 필요하시면 리듬 게임기를 추천합니다. 박자만 잘 맞추면 기본적인 은화는 꾸준히 벌 수 있습니다.”'},{o:'wheel',t:'“돌림판은 멈춘 칸만큼 은화를 돌려받습니다. 운을 시험해 보세요.”'},{o:'rack',t:'“이 칸에 어울리는 옷은 바로 이 옷걸이에 있습니다. 바니복도 있답니다. 여기서 사서 바로 입으세요.”'},{o:'clawm',t:'“인형뽑기 두 대에는 서로 다른 인형이 들어 있습니다. 뽑은 인형은 품에 안고 다니실 수 있습니다.”'},{o:'gun',t:'“딜러와는 간단한 폭죽 룰렛을 하거나, 진열장에서 신기한 물건 몇 가지를 살 수 있습니다.”'}],
  onsen:[{o:'basket',t:'“온천칸입니다. 이 바구니에서 유카타와 가운 같은 온천 의상을 고를 수 있습니다.”'},{o:['vend','fridge'],t:'“자판기에는 구운달걀, 식혜, 물에 푸는 배쓰밤이 있습니다. 냉장고의 바나나우유도 꼭 드셔 보세요.”'},
    {scene:1,on:()=>gdEgg(),off:()=>{if(gdMan)gdMan.egg=0},t:'“구운달걀은 까는 법이 따로 있습니다. 친구 머리에 톡! 하고 깨는 거지요. 실례했습니다.”'},
    {o:'bath',t:'“이제 노천탕입니다. 탕 가까이에서 들어가기를 누르면 몸을 담글 수 있고, 안에서 이리저리 움직일 수도 있습니다.”'},
    {scene:1,on:()=>gdThrow(),off:()=>gdThrowEnd(),t:'“그리고 친구를 업은 채 탕 앞에 서면 이렇게, 읏차! 던져 넣을 수도 있습니다. 직접 겪어 보시는 게 빠르지요.”'},
    {o:'basket',on:()=>gdSoak(),t:'“천천히 몸을 녹이세요. 나오신 뒤에 물기는 저절로 마르지만, 빨리 닦고 싶으시면 가운으로 갈아입는 이 바구니에서 수건을 쓰세요.”'}],
  lounge:[{o:'sofa',n:1,t:'“전망칸입니다. 소파에 앉으면 창밖 풍경 이야기가 들리고, 풍경 엽서도 모입니다.”'},{o:'piano',t:'“피아노는 직접 칠 수 있습니다. 친구와 나란히 이중주도 되지요.”'},{o:'gram',t:'“축음기에서는 듣고 싶은 곡을 고릅니다.”'},{o:'star',t:'“망원경으로는 별을 이어 별자리를 찾습니다.”'},{o:'card',t:'“카드 탁자에서는 친구와 인디언 포커를 합니다.”'},{o:'easel',t:'“아래쪽 캔버스에는 그림을 그려서 걸어 둘 수 있습니다.”'}],
  dining:[{o:'chair',n:2,t:'“식당칸입니다. 의자에 앉으면 음식을 주문할 수 있고, 웨이터가 자리로 가져다줍니다.”'},{o:'cook',t:'“화덕에서는 가방 속 재료로 직접 요리합니다. 무엇을 섞느냐에 따라 요리가 달라집니다.”'},{o:'catshop',t:'“고양이 매점에서는 재료와 함께 머리 장식도 몇 가지 팝니다. 쓰다듬어 주면 좋아합니다.”'},{o:'samovar',t:'“사모바르의 차와 카트의 케이크는 서비스입니다. 지나가다 하나씩 드세요.”'}],
  green:[{o:'planter',n:3,t:'“온실칸입니다. 마을 가게에서 산 씨앗을 화분에 심으면 몇 분 만에 자랍니다. 거둔 것은 요리에 쓰거나 팝니다.”'},{o:'hive',t:'“벌통에는 꿀벌들이 삽니다. 꿀을 조금 나눠 받을 수 있습니다.”'},{o:'seat',n:1,t:'“벤치와 덩굴 흔들의자는 둘이 함께 앉을 수 있습니다. 쉬어 가기 좋지요.”'}],
  cab:[{o:'cabctl',t:'“제 일터, 기관실입니다. 달리는 동안에는 이 자리에서 레버를 잡고 앞만 봅니다. 기적은 손님이 울리셔도 됩니다.”'},{o:['cabsofa','cabtea'],t:'“역에 서 있을 때는 소파로 내려와 차를 마십니다. 옆자리에 앉으셔도 되고, 말을 거셔도 좋습니다.”'},{scene:1,t:'“이 안내를 다시 듣고 싶으시면 언제든 저에게 말씀하세요. 타이틀 화면의 ‘튜토리얼 다시 보기’로도 볼 수 있습니다.”'}]};
/* 마을 설명: 처음 내린 마을에서는 어느 마을에나 있는 것까지, 다음 마을부터는 그 마을에만 있는 것만 들려준다. 줍거나 다 만들어서 지금 없는 물건은 건너뛴다 */
const gdSp=()=>ITEMS[SPEC[line().k]][0],gdHas=o=>objs().some(q=>[].concat(o).some(k=>q.t===k||q.act===k||q.n===k));
const GDVI=[
  {o:'vshop',t:()=>{const V=VIL[line().k];return`“${V.shop[0]}에서는 이 마을에만 있는 씨앗과 ${josa(ITEMS[V.snack][0],'을','를')} 팝니다. 씨앗은 온실칸 화분에 심으시면 됩니다.”`}},
  {o:'tailor',all:1,t:'“의상실에서는 이 마을에만 있는 옷과 모자를 팝니다. 마을마다 옷이 다르니 꼭 한 번씩 들러 보세요.”'},
  {o:'spec',t:()=>`“이 마을의 특산품은 ${gdSp()}입니다. 여기서 ‘${SPG[line().k].n}’ 놀이를 하면 얻을 수 있고, 잘할수록 많이 드립니다. 세 판이 지나면 다음에 들르실 때까지는 한 판에 하나씩만 나옵니다.”`},
  {o:'pick',close:1,all:1,t:()=>`“바닥에서 반짝이는 것은 주우실 수 있습니다. 들르실 때마다 ${josa(gdSp(),'이','가')} 세 개씩 떨어져 있으니 잊지 말고 챙기세요.”`},
  {o:'folk',close:1,all:1,t:'“마을 주민의 부탁을 들어주시면 은화와 특산품을 받습니다. 모은 특산품은 주민에게 가져가면 다른 데서는 못 구하는 옷으로 바꿔 줍니다.”'},
  {o:'folk',close:1,all:1,t:'“낚싯대와 잠자리채도 주민이 팝니다. 낚싯대를 들고 물가에 서면 낚시를 하고, 잠자리채로는 곤충을 잡습니다. 마을마다 잡히는 것이 다릅니다.”'}],
GDVE=[{o:'adopt',t:()=>`“여기는 펫 분양소입니다. ${VIL[line().k].n}에서는 ${josa(zoTown(line().k).slice(0,4).map(i=>ZK[i][0]).join(', '),'을','를')} 비롯해 동물 ${zoTown(line().k).length}종이 새 가족을 기다립니다. 은화를 내고 이름을 지어 주시면 바로 함께 다닙니다.”`},
  {o:'adopt',all:1,t:'“작은 동물은 머리나 어깨에 올라타고, 큰 동물은 등에 타실 수도 있습니다. 한 번에 한 마리씩 데리고 다니고, 분양소마다 장난감도 팝니다.”'},
  {o:'stsign',all:1,t:'“마을 설명을 다시 듣고 싶으시면 이 역 간판을 눌러 주세요. 다른 마을에도 저마다 놀이기구가 있으니 하나씩 들러 보시지요.”'},
  {o:'reboard',t:()=>`“${VIL[line().k].n}입니다! 계시는 시간은 정해져 있지 않으니 실컷 놀다가 이 승강구로 돌아오시면 됩니다. 그럼 윗줄부터 왼쪽에서 오른쪽으로 짚어 드리지요.”`},
  {scene:1,t:()=>`“이것으로 다 둘러보셨습니다. ${VIL[line().k].n}에서 즐거운 시간 되십시오!”`}],
GDV=[
  [{o:'slw',t:'“눈꽃 튜브 썰매입니다. 여섯 분까지 함께 탑니다. 화면에 뜨는 화살표대로 방향을 잡으면 점점 빨라지고, 점프대에서 높이 날아오릅니다. 내리실 때는 조금 어지럽습니다.”'},
   {o:'arc',t:'“컬링장에서는 돌을 밀어 과녁 한가운데에 세우고 은화를 받습니다. 혼자서도, 친구와 겨루어도 좋습니다.”'},
   {o:'igf',t:'“이글루 안에는 화로와 방석이 있어 몸을 녹이기 좋습니다. 코코아도 한 분에 한 잔씩 드립니다.”'},
   {o:'snowpile',close:1,t:'“눈덩이 더미에서 눈을 뭉치면 던질 수 있습니다. 맞은 사람은 잠깐 꽁꽁 얼어 버리지요. 살살 부탁드립니다.”'},
   {o:'event',close:1,t:'“눈덩이를 여러 번 굴리면 눈사람이 됩니다. 친구와 함께 굴리면 금방 만듭니다.”'}],
  [{o:'nol',close:1,t:'“널뛰기입니다. 양쪽 끝에 한 분씩 올라서서, 판에 닿는 순간 E를 누르면 상대가 더 높이 뜹니다.”'},
   {o:'fwbox',t:'“폭죽 상자입니다. 여기서 쏘는 폭죽은 공짜입니다. 둘이 동시에 쏘면 특별한 불꽃이 터지고, 사서 들고 가실 수도 있습니다.”'},
   {o:'arc',t:'“축제 사격장에서는 코르크 총으로 움직이는 과녁을 맞히고 은화를 받습니다. 금빛 과녁이 점수가 높습니다.”'},
   {o:'event',close:1,t:'“풍등에 온기를 여러 번 불어넣으면 하늘로 띄울 수 있습니다. 밤하늘로 올라가는 모습이 참 곱습니다.”'}],
  [{o:'whs',t:'“이 안내판에서 고래 분수를 탑니다. 버튼을 꾹 눌러 숨을 참았다가 알맞은 때에 놓으면 물기둥이 점점 높이 솟습니다. 여섯 분까지 탑니다.”'},
   {o:'dive',t:'“다리 끝 사다리에서는 바닷속으로 잠수할 수 있습니다. 맨몸으로는 45초쯤 버티고, 숨이 다하면 한동안 쉬셔야 합니다.”'},
   {o:'divehut',t:'“잠수복이나 헬멧이 있으면 물속에 마음껏 머무릅니다. 이 잠수 가게에서 팝니다.”'},
   {o:'arc',t:'“저 모래사장에서는 아기 거북이 되어 갈매기를 피합니다. 오래 버티거나 바다까지 무사히 들어가면 은화를 받습니다.”'},
   {o:'vshop',t:'“이 가게에서는 삽도 팝니다. 삽을 들고 친구 옆에서 E를 누르면 그 자리에 구덩이를 파고, 계속 누르면 목까지 파묻을 수 있습니다. 빠진 분은 E를 연타하면 나옵니다.”'},
   {o:'event',close:1,t:'“모래를 여러 번 쌓으면 모래성이 됩니다. 다 지은 성은 신나게 부수셔도 됩니다.”'}],
  [{o:'fwb',t:'“별빛 관람차입니다. 가운데 별이 내 칸과 같은 색으로 빛날 때 밀면 전구가 켜지며 빨라집니다. 여섯 분까지 탑니다.”'},
   {o:'obsv',t:'“별빛 천문대는 안으로 들어가실 수 있습니다. 큰 망원경으로 하늘을 둘러보고, 별을 찾아 관측 일지에 적습니다.”'},
   {o:'tramp',n:3,t:'“통통 버섯에 올라서면 높이 튀어 오릅니다. 공중에서 E를 누르면 재주를 넘습니다.”'},
   {o:'singm',n:8,t:'“노래하는 버섯은 밟을 때마다 소리가 납니다. 여덟 개가 한 음계라 노래도 연주할 수 있습니다.”'},
   {o:'fgrove',t:'“깜깜한 숲 어귀에서는 별빛을 채집합니다. 작은 불빛이 보이면 살며시 모아 보세요.”'},
   {o:'arc',t:'“별 달리기에서는 꼬마 별이 되어 장애물을 뛰어넘고 은화를 받습니다. 부딪히지 않고 달리면 점수가 몇 배로 오릅니다.”'},
   {o:'starmat',t:'“별 보는 담요에는 둘이 나란히 앉을 수 있습니다. 해먹과 흔들의자도 쉬어 가기 좋습니다.”'}],
  [{o:'mgr',t:'“꽃바람 빙글이입니다. 여섯 분까지 타고, E를 연타하는 만큼 빨리 돕니다. 너무 빨리 돌면 내려서 비틀거리실 겁니다.”'},
   {o:'vk',t:'“꽃잎 바이킹은 양쪽 끝까지 올라간 순간에 구르면 점점 높이 흔들립니다. 여럿이 동시에 구르면 하트가 터집니다.”'},
   {o:'arc',t:'“꿀벌 비행장에서는 꿀벌이 되어 꽃에서 꿀을 모으고 은화를 받습니다. 나뭇가지에 부딪히지 않게 조심하세요.”'},
   {o:'phsign',n:2,t:'“포토존에서는 구멍에 얼굴을 쏙 넣고 사진을 찍습니다. 둘이 함께 서면 더 귀엽습니다.”'},
   {o:'kites',t:'“연 가게에서 연을 사서 들고 걸으면 바람을 타고 떠오릅니다. F를 누르면 재주를 넘고, 다른 마을에서도 날릴 수 있습니다.”'},
   {o:'cotm',t:'“솜사탕 기계에서는 막대를 빙글빙글 돌려 솜사탕을 직접 만듭니다. 은화 3닢입니다.”'},
   {o:'pit',close:1,t:'“꽃잎더미 속에는 몸을 숨길 수 있습니다. 숨으면 친구 화면에 이름도 뜨지 않으니 숨바꼭질을 해 보세요.”'}]];
/* 설명 순서: 글을 읽듯 윗줄을 왼쪽에서 오른쪽으로 훑고, 한 줄 내려가 다시 왼쪽부터 훑는다. 줄의 맨 위 물건에서 GDROW 안에 있으면 같은 줄이다 */
const GDROW=90;
function gdRows(L){const A=[],end=[];let top=0,row=-1;for(const s of L){const q=s.o&&gdObj(s);q?A.push({s,x:(q.x+q.X)/2,y:(q.y+q.Y)/2,i:A.length}):end.push(s)}
  A.sort((a,b)=>a.y-b.y);for(const a of A){if(row<0||a.y-top>GDROW){top=a.y;row++}a.r=row}
  return[...A.sort((a,b)=>a.r-b.r||a.x-b.x||a.i-b.i).map(a=>a.s),...end]}
const gdVil=full=>gdRows([...GDVI,...GDV[line().k],...GDVE].filter(s=>(full||!s.all)&&(!s.o||gdHas(s.o))).map(s=>matchMedia('(pointer:coarse)').matches&&typeof s.t==='string'?{...s,t:s.t.replace(/E를 /g,'조사 버튼을 ').replace('F를 누르면 재주를 넘고, ','')}:{...s}));
const GDN=['첫','두','세','네','다섯','여섯','일곱'],gdNth=()=>`마을은 모두 ${GDN[STOPS.length-1]} 곳이고, 여기는 ${GDN[STOPS.indexOf(line().k)]} 번째 마을인 ${VIL[line().k].n}입니다.`;
const gdK=r=>r==='st'?'st'+line().k:r,GDALL=()=>[...ORDER,...GDV.map((_,i)=>'st'+i)];
/* 시범들 */
function gdEgg(){if(P.sit)standUp();const f=P.x>300?-1:1;gdMan||gdStand(P.x+60,P.y);Object.assign(gdMan,{egg:1});gdWalk(P.x+f*24,P.y+1,900,()=>{gdMan.f=-f;gdLater(()=>{gdMan.egg=0;eggFx(P.x,P.y-44);clack(.4);emote('ouch')},450)})}
/* 던지는 자리와 떨어지는 자리. 손님이 선 쪽의 탕 가장자리로 걸어가고, 뛰지 않고 늘 같은 걸음이다 */
const GDTH={l:[126,190,218,182],r:[434,190,342,182]},gdPace=(x,y)=>Math.max(260,Math.hypot(x-gdMan.x,y-gdMan.y)/92*1000);let gdSide='l';
function gdThrow(){standUp();gdSide=P.x<280?'l':'r';const T=GDTH[gdSide],s=T[0]<280?1:-1;if(!gdMan||Math.abs(gdMan.x-P.x)>60||Math.abs(gdMan.y-P.y)>24)gdStand(clamp(P.x-26*s,20,540),P.y,s);
  const go2=(x,y,then)=>gdWalk(x,y,gdPace(x,y),then);
  go2(P.x-4*s,P.y,()=>{gdMan.carry=1;P.go=null;clack(.3);bell(hz(9),0,.06,.2);
    gdLater(()=>go2(T[0],222,()=>go2(T[0],T[1],()=>{gdMan.f=s;gdLater(()=>{if(!gdMan?.carry)return;const o=rideMe();bfSeen(G.pid,rideAt(o,o));bfLast[G.pid].h=14;gdMan.carry=0;bathIn(T[2],T[3]);bell(hz(14),0,.09,.25);bell(hz(4),.3,.09,.4);log('차장이 나를 온천에 휙 던졌다! 풍덩!');renderUI()},700)})),350)})}
function gdThrowEnd(){if(gdMan?.carry){gdMan.carry=0;P.x=GDTH[gdSide][0];P.y=228}if(gdMan){gdMan.t0=0;gdMan.walk=false}}
/* 던져진 뒤에는 탕에 그대로 둔다. 던지기 전에 넘겼으면 바로 담가 준다. 나오는 것은 손님 마음이다 */
function gdSoak(){if(!P.sit?.bath)bathIn(GDTH[gdSide][2],GDTH[gdSide][3]);renderUI()}

/* ---------- 시작과 이어 가기 ---------- */
const gdSeen=r=>{if(!G.gd)G.gd={on:0,v:{}};G.gd.v[gdK(r)]=1;if(r==='st')G.gd.v.st=1;if(GDALL().every(k=>G.gd.v[k]))G.gd.on=0;save()};
let gdHi=null,gdAt=-1,gdMute=-1; // 말풍선 {t, to, r, nx: 이어서 띄울 말}. gdMute: 방금 거절한 자리에서는 바로 다시 묻지 않는다
function gdRoom(r,full){const L=r==='st'?gdVil(full||!G.gd?.v.st):GDR[r];gdSeen(r);gdHi=null;if(P.sit)standUp();gdRun(L.map(s=>({...s})),()=>{log(`차장이 ${rname(r)} 이야기를 들려주었다.`);if(gdMan)gdMan.f=P.x<gdMan.x?-1:1},r==='st'?VIL[line().k].n:rname(r))}
/* 아직 설명을 듣지 않은 칸에 들어가면 문 옆에 선다. 처음 한 번만 말을 건넨다 */
function gdWait(r){const w=roomW(r),left=P.x<w/2;if(r!=='cab'){const x=r==='st'?120:r==='cabin'?506:left?82:w-82,y=r==='st'?164:clamp(AIS[r]||150,132,170);gdStand(x,y,P.x<x?-1:1);gdMan.wait=1;if(Math.abs(P.x-x)<30&&Math.abs(P.y-y)<34)gdMan.x=x+(P.x<=x?36:-36)}
  if(!G.gd.s?.[gdK(r)]){(G.gd.s||={})[gdK(r)]=1;const t=`이 ${r==='st'?'마을':'칸'}의 설명을 들으시겠습니까? 제게 말을 걸어 주세요.`;gdHi=null;gdHiSay(r,...(r==='st'?[gdNth(),t]:[t]));save()}}
function gdHiSay(r,t,nx){gdHi={r,t,nx,to:Date.now()+(nx?8000:7000)};bell(hz(14),0,.04,.3);log(`차장이 말했다. “${t}”`)}
/* 칸을 떠나면 하던 말도 끝난다 */
STEPS.push(()=>{if(gdHi&&gdHi.r!==G.room)gdHi=null});
STEPS.push(()=>{if(gdHi?.nx&&!gq&&gdHi.r===G.room&&Date.now()>=gdHi.to)gdHiSay(gdHi.r,gdHi.nx)});
const gdSays=()=>gdHi&&!gq&&gdHi.r===G.room&&Date.now()<gdHi.to?[G.room==='cab'?{t:gdHi.t,x:cabAt().x+76,y:cabAt().y}:gdMan&&{t:gdHi.t,x:gdMan.x,y:gdMan.y}].filter(Boolean):[];
{const base=objs;objs=function(r=G.room){const a=base(r),m=gdMan;if(m?.wait&&!gq&&m.room===r)a.push({t:'gdman',n:'차장',d:'두 손을 모으고 얌전히 서 있다.',x:m.x-13,y:m.y-42,w:26,h:42,act:'gdman',soft:1,rch:16});return a}}
ACT.gdman=()=>[[`${rname(G.room)} 설명을 듣는다`,()=>gdRoom(G.room)],...(G.gd?.v[gdK(G.room)]?[]:[['설명은 괜찮다고 한다',()=>{gdSeen(G.room);gdHi={r:G.room,t:'알겠습니다. 편히 둘러보십시오.',to:Date.now()+3500};renderUI()}]])];
/* 역 간판에서는 언제든 그 마을 설명을 처음부터 다시 듣는다 */
{const base=ACT.stsign;ACT.stsign=o=>[...base(o),['차장에게 마을 설명을 듣는다',()=>{closeTalk();gdRoom('st',1)}]]}
{const base=ACT.cabman;ACT.cabman=o=>{const L=base(o);L.splice(L.length-1,0,['기관실 설명을 듣는다',()=>gdRoom('cab')]);return L}}
/* 튜토리얼은 한 사람이 한 번만 본다. 본 뒤에는 새 캐릭터를 만들어도, 다른 방에 타도 차장이 나오지 않는다. '다시 보기'로 들어오면 그때만 다시 나온다.
   이미 열차에 탄 적이 있는 캐릭터가 있으면 본 것으로 친다(다른 기기에서 같은 계정으로 들어온 때) */
const GDSK=NSK+'gdseen',gdMark=()=>lsSet(GDSK,1),gdDone=()=>!!lsGet(GDSK)||ME.ch.some(p=>{const c=p!==G.pid&&charOf(p);return c&&!c.tut});
function gdStart(){G.gd={on:1,v:{},q:1};save();if(CARS[G.room]&&!P.sit)gdStand(clamp(P.x+34,24,roomW(G.room)-24),P.y,-1);gdRun(GDUI,gdAsk,'화면 설명')}
function gdAgain(){gdHi=null;closeTalk();if(P.sit)standUp();gdStart()}
STEPS.push(()=>{const s=gq?.s;if(s?.wait&&s.ok()){gdStep(1)}else if(s?.ui&&!gdPz()&&!gdUIon(s.ui))gdUI(s.ui);
  if(gq||!G.gd?.on||G.tut||isPub()&&G.room==='st'||performance.now()<gdNo||P.carry||P.rid)return;const r=G.room;if(r!=='st'&&!GDR[r]||G.gd.v[gdK(r)]||gdMute===roomN||G.gd.on===2&&G.gd.s?.[gdK(r)]||r==='st'&&line().sub||gdAt===roomN&&(r==='cab'||gdMan))return;gdAt=roomN;gdWait(r)});
/* 새 손님은 승강장에서 열차에 오르자마자 안내가 이어진다 */
{const base=boardTrain;boardTrain=async function(){G.gdre=0;G.tut=0;delete G.items.ticket;myTicket=false;go('cabin',470,152);gdStand(510,142,-1);save();await wait(500);await sayW('차장','“어서 오십시오. 여기가 손님들의 침대칸입니다. 저도 같이 타겠습니다.”\n차장이 뒤따라 들어왔다.');log('열차에 올랐다. 차장이 따라 들어왔다.');gdStart()}}
/* 눈을 뜨고 손에 쥔 표를 본 다음, 차장에게 걸어가기 전에 채팅창과 채팅 가리기를 알려 준다. 가리기 버튼은 오간 말이 있어야 나오므로 설명하는 동안만 보여 준다(chDemo) */
const chDemo=()=>gq?.name==='채팅';
{const base=tutIntro;tutIntro=async function(){const first=G.tut===1;await base();if(!first||!on||G.tut!==2||G.room!=='sub'||gq)return;const tap=matchMedia('(pointer:coarse)').matches;
  gdRun([{sel:'#chatHint',blink:1,t:`“채팅창은 여기 있어요. ${tap?'이 글자를 누르면':'Enter 키를 누르거나 이 글자를 누르면'} 친구에게 말할 수 있어요.”`},
    {sel:'#chatHide',blink:1,t:'“오른쪽의 ‘채팅 가리기’를 누르면 지금까지 나눈 말이 화면에서 사라져요. 지워지는 건 아니라서 채팅창을 열면 다시 보여요. 이 버튼은 나눈 말이 있을 때만 나와요.”'}],()=>chatLog(1),'채팅');chatLog(1)}}
/* 승강장에서 할 일은 끝낼 때까지 화면에 남겨 둔다. 다른 알림이 떠도 맨 위 자리를 지킨다 */
const tutPin=el('div');tutPin.id='tutPin';
const tutPinT=()=>{if(!on||G.room!=='sub'||gq||S.busy||!$('talk').hidden)return'';const tap=matchMedia('(pointer:coarse)').matches;return G.tut===2?myTicket?'표 반쪽을 내밀었어요. 친구도 차장에게 표를 내밀면 열차가 와요':tap?'바닥을 눌러 차장에게 걸어가서 말을 걸어 보세요':'WASD나 바닥 클릭으로 차장에게 걸어가서 E 키로 말을 걸어 보세요':G.tut===3?'왼쪽 승강구로 가서 열차에 올라 보세요':''};
STEPS.push(()=>{const t=tutPinT();if(!t)return tutPin.remove();if(tutPin.textContent!==t)tutPin.textContent=t;if(!tutPin.isConnected)$('toasts').prepend(tutPin)});
{const base=toast;toast=function(t){tutPin.remove();base(t)}}
$('leaveBtn').addEventListener('click',()=>tutPin.remove());
{const base=skipTut;skipTut=function(){G.gdre=0;G.gd={on:2,v:{},q:1};gdMark();base();toast('안내는 타이틀 화면의 ‘튜토리얼 다시 보기’에서 언제든 볼 수 있어요')};$('skipBtn').onclick=skipTut}
{const base=begin;begin=function(){gdStop();gdMan=null;if(gdGo){gdGo=0;G.tut=1;G.gdre=1;G.gd=null}else if(!G.guest){const skip=!G.gdre&&G.tut&&gdDone();if(G.gdre||skip){G.gdre=0;G.tut=0;delete G.items.ticket;G.room='cabin';G.x=300;G.y=150}
  if(!G.tut){gdMark();if(G.gd)G.gd.on=G.gd.on&&G.gd.q?2:0}if(skip)setTimeout(()=>on&&toast('튜토리얼은 이미 보셔서 바로 탔어요. 타이틀 화면의 ‘튜토리얼 다시 보기’에서 또 볼 수 있어요'),900)}base()}}
$('leaveBtn').addEventListener('click',()=>{gdStop();gdMan=null});
$('tutBtn').onclick=()=>pickFor({c:'',tut:1});
/* 차장이 말풍선으로 말하는 동안에는 왼쪽 위 안내 글이 비켜 준다. 좁은 화면에서 말풍선을 가리지 않게 */
STEPS.push(()=>{const v=gdSays().length&&innerWidth<760?'hidden':'';if($('hint').style.visibility!==v)$('hint').style.visibility=v});
