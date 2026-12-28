/* ===== 공개 서버 ===== 방 코드 PUB. 누구나 들어온다.
   열차 한 대가 시각표대로 계속 돈다. 어디에 있는지는 시계만으로 정해져서, 아무도 없을 때도 달리고 누가 언제 봐도 같다.
   한 구간은 달리기 RIDE와 정차 PUBSTAY. 열차가 떠나도 마을에 있던 사람은 그 마을에 남는다.
   그래서 G.trn(내가 보는 구간)이 사람마다 다르다: 열차 안에서는 열차의 구간, 마을에서는 그 마을에 열차가 마지막으로 섰던 구간이다 */
const PUBSTAY=10*60e3,PUBCYC=RIDE+PUBSTAY,PUB0=Date.UTC(2026,11,27),isPub=()=>code===PUB;
const pubDep=v=>PUB0+v*PUBCYC-(window.SRV_OFF||0),pubAt=v=>({v,dep:pubDep(v)});
const pubTrain=(now=Date.now())=>pubAt(Math.max(0,Math.floor((now-pubDep(0))/PUBCYC))),mod5=v=>((v%STOPS.length)+STOPS.length)%STOPS.length;
const pubGo=(now=Date.now())=>now-pubTrain(now).dep<RIDE; // 지금 달리는 중인가
/* i번째 마을에 열차가 마지막으로 선 구간 */
const pubVisit=i=>{const T=pubTrain();let v=T.v-mod5(T.v-i);if(v===T.v&&pubGo())v-=STOPS.length;return pubAt(v)};
const pubOut=()=>isPub()&&!G.tut&&!CARS[G.room]&&G.room!=='sub';
/* 마을에서 본 열차의 자리: 0 서 있음, 숫자 들어오거나 나가는 중, null 없음 */
function pubTX(){if(!pubOut())return 0;const now=Date.now(),T=pubTrain(now),u=now-T.dep;if(T.v===G.trn.v)return 0;if(T.v===G.trn.v+1&&u<9000)return Math.round(1150*(u/9000)**2);if(mod5(T.v-G.trn.v)===0&&u>RIDE-6000&&u<RIDE)return-Math.round(1150*((RIDE-u)/6000)**2);return null}
const pubLeft=()=>pubDep(pubTrain().v+1)-Date.now(); // 출발까지
const pubNextAt=()=>{let v=pubTrain().v;while(mod5(v-G.trn.v)||pubDep(v)+RIDE<=Date.now())v++;return pubDep(v)+RIDE-Date.now()}; // 이 마을에 다시 설 때까지
const pubBar=()=>pubTX()===0?1-pubLeft()/PUBSTAY:1-Math.min(1,pubNextAt()/(PUBCYC*STOPS.length-PUBSTAY));
const pubNext=()=>pubTX()===0?`${stName()} 정차 중 · ${mmss(pubLeft())} 뒤 출발`:`${stName()} · 다음 열차 ${mmss(pubNextAt())} 뒤 도착`;
const pubNow=()=>{const now=Date.now(),T=pubTrain(now),n=VIL[STOPS[mod5(T.v)]].n;return now-T.dep<RIDE?`열차가 ${josa(n,'으로','로')} 가는 중 · ${mmss(T.dep+RIDE-now)} 뒤 도착`:`열차가 ${n}에 정차 중 · ${mmss(pubLeft())} 뒤 출발`};
/* 친구가 다른 마을에 있으면 'st:마을 번호'로 바꾸어 같은 자리에 있는 것으로 세지 않는다 */
function pubRoom(p){const r=str(p.r,8);if(!isPub()||!['st','sea','obs'].includes(r)||!Number.isInteger(p.tn?.[0]))return r;const i=mod5(p.tn[0]);return i===mod5(G.trn.v)?r:'st:'+STOPS[i]}
/* 내 자리에 맞는 구간으로 맞춘다 */
function pubSync(){if(!isPub()||G.tut||G.room==='sub')return;const w=pubOut()?pubVisit(mod5(G.trn.v)):pubTrain(),was=G.trn;if(was.v===w.v&&Math.abs(was.dep-w.dep)<1500)return;G.trn=w;if(was.v===w.v)return;if(pubOut())G.stAt=[code,w.v];OB=objs();eachF(()=>{F.room=pubRoom(F.p)});save();pushPresence(1)}
STEPS.push(pubSync);
/* 들어올 때: 이 서버의 마을에서 내렸으면 그 마을, 아니면 달리는 열차의 침대칸 */
{const base=begin;begin=function(){if(isPub()){if(G.tut)G.trn={v:-1,dep:0};else if(G.room==='st'&&G.stAt?.[0]===PUB){G.trn=pubVisit(mod5(G.stAt[1]));G.stAt=[PUB,G.trn.v]}else{G.trn=pubTrain();if(!CARS[G.room]){G.room='cabin';G.x=300;G.y=150}}pubSay={}}base()}}
/* 열차가 오고 가는 소식. 달리는 열차 안의 소식은 game.js가 알린다 */
let pubSay={};
setInterval(()=>{if(!on||!isPub()||G.tut||G.guest)return;const T=pubTrain(),out=pubOut(),there=!pubGo()&&T.v===G.trn.v;
  if(there&&pubLeft()<6e4&&pubSay.w!==T.v){pubSay.w=T.v;chime();const t=out?'열차가 1분 뒤에 떠나요. 더 있고 싶으면 마을에 남아도 돼요':'열차가 1분 뒤에 떠나요';toast(t);log(out?'차장이 외쳤다. “1분 뒤에 출발합니다!”':'1분 뒤에 열차가 떠난다.')}
  if(out){if(pubSay.o===true&&!there){toast('열차가 떠났어요. 차장에게 말하면 언제든 바로 탈 수 있어요');log('열차가 떠났다. 나는 마을에 남았다.');chime()}else if(pubSay.o===false&&there){toast('열차가 들어왔어요. 10분 동안 서 있어요');log('열차가 마을에 들어왔다.');chime()}}
  pubSay.o=out?there:undefined},500);
/* ----- 승강장의 차장 ----- */
DRAW.pubcon=(g,o,t)=>drawChar(g,sprite(COND),15,50,P.x<o.x+15?-1:1,t);MC.pubcon='#8fa8f0';
{const base=objs;objs=function(r=G.room){const a=base(r);if(r!=='st'||!isPub()||G.tut)return a;const L=pubTX()===0?a:a.filter(o=>o.act!=='reboard');if(gdMan?.room!=='st')L.push(O('pubcon','차장','회중시계를 보며 승강장에 서 있다. 언제든 열차에 태워 준다.',128,102,30,50,{act:'pubcon',soft:1}));return L}}
/* 달리는 열차에도 바로 태워 준다 */
function pubRide(){if(!playable())return;const run=pubTX()!==0;closeTalk();puff(P.x,P.y-20,'#ffe58a',16);go('cabin',520,136);pubSync();wasMoving=line().moving;P.face=-1;puff(P.x,P.y-20,'#c8b4ec',18);[0,5,9,14].forEach((q,i)=>bell(hz(10+q),i*.06,.08,.5));log(run?'차장의 손을 잡자 바람이 휙 불었다. 달리는 열차에 올라탔다!':'열차에 올랐다.');say('차장',run?`“꽉 잡으십시오!”\n차장의 손을 잡고 달리는 열차에 올라탔다. ${line().moving?`${stName()}까지 ${mmss(line().left)} 남았다.`:`열차는 ${stName()}에 서 있다.`}`:'“어서 오십시오. 자리에 앉아 주세요.”')}
ACT.pubcon=()=>[['당장 열차에 탑승할래',pubRide],['열차 시간을 묻는다',()=>say('차장',pubTX()===0?`“열차는 ${mmss(pubLeft())} 뒤에 떠납니다. 더 머무르고 싶으시면 남으셔도 됩니다. 나중에 제게 말씀하시면 달리는 열차에도 바로 태워 드리지요.”`:`“${pubNow()}입니다. 이 마을에는 ${mmss(pubNextAt())} 뒤에 다시 섭니다. 급하시면 지금 바로 태워 드리지요.”`)],['마을 설명을 듣는다',()=>{closeTalk();gdRoom('st',1)}]];
/* 설명을 마친 안내 차장은 사라지고 승강장의 차장이 다시 선다 */
STEPS.push(()=>{if(isPub()&&!gq&&gdMan?.room==='st'&&G.room==='st')gdMan=null});
/* 이 서버의 열차는 부탁해도 먼저 떠나지 않는다 */
const pubDepart=()=>say('출발 버튼',line().moving?`이미 달리는 중이다. ${stName()}까지 ${mmss(line().left)} 남았다.`:`공개 서버의 열차는 시간표대로 다닌다. ${mmss(pubLeft())} 뒤에 떠난다.`);
{const base=askDepart;askDepart=function(){if(isPub()&&!G.tut)return pubDepart();return base()}}
{const base=depart;depart=function(to){if(isPub())return;return base(to)}}
{const base=ACT.depart;ACT.depart=o=>isPub()?[['버튼을 누른다',pubDepart]]:base(o)}
{const base=ACT.exit;ACT.exit=o=>{if(!isPub()||line().moving)return base(o);const n=stName();return[[`${n}에 내린다`,()=>{go('st',88,142);log(`${n}에 내렸다. 열차는 ${mmss(pubLeft())} 뒤에 떠난다. 마을에 더 있고 싶으면 남아도 된다.`)}],['출발 시각을 본다',()=>say(o.n,`${mmss(pubLeft())} 뒤에 떠난다.`)]]}}
{const base=ACT.stsign;ACT.stsign=o=>{const L=base(o);if(isPub())L[0]=['읽는다',()=>say(o.n,`${VIL[line().k].n}. 열차는 마을마다 10분씩 선다.\n${pubNext()}`)];return L}}
{const base=ACT.reboard;ACT.reboard=o=>isPub()?[['열차에 오른다',()=>{go('cabin',520,136);pubSync();wasMoving=line().moving;log(`열차에 올랐다. ${line().moving?'':`${mmss(pubLeft())} 뒤에 떠난다.`}`)}],base(o)[1]]:base(o)}
{const base=ACT.cabman;ACT.cabman=o=>{const L=base(o);if(isPub()){const i=L.findIndex(q=>q[0]==='다음 역을 묻는다');if(i>=0)L[i]=['다음 역을 묻는다',()=>say('차장',line().moving?`“${josa(stName(),'으로','로')} 가는 길입니다. ${mmss(line().left)} 남았습니다.”`:`“지금은 ${stName()}입니다. ${mmss(pubLeft())} 뒤에 떠납니다.”`)]}return L}}
/* ----- 내릴 때: 캐릭터를 남길지 고른다 ----- kp 1이면 내가 내린 뒤에도 친구 화면에 남는다. 창을 그냥 닫으면 지난번에 고른 대로 한다(처음에는 사라진다) */
PUBS.push(()=>({kp:isPub()&&G.pubKeep&&!G.guest?1:null}));
const pubDlg=el('dialog');pubDlg.id='pubDlg';pubDlg.setAttribute('aria-label','공개 서버에서 내리기');document.body.append(pubDlg);let pubOff=0;
async function pubLeave(keep){pubDlg.close();const pid=G.pid;G.pubKeep=keep?1:0;save();const id=`rooms/${PUB}/p/${pid}`;if(keep)srvDead.delete(id);else srvDead.add(id);pushPresence(1);await wait(450);if(!on||!isPub())return;pubOff=1;$('leaveBtn').click();pubOff=0;if(!keep)try{await recErase(PUB,pid)}catch{}}
function pubAsk(){keys.clear();P.go=null;const opt=(t,d,fn)=>{const b=btn('',fn,'opt');b.append(el('b','',t),el('small','',d));return b},h=el('div','dlgh');h.append(el('h2','','공개 서버에서 내리기'),btn('더 탈래요',()=>pubDlg.close()));
  pubDlg.replaceChildren(h,opt('캐릭터를 남기고 내리기',`${josa(G.name,'이','가')} 열차에 남아 돌아다녀요. 다른 사람이 볼 수 있어요.`,()=>pubLeave(1)),opt('캐릭터도 함께 내리기',`${josa(G.name,'이','가')} 공개 서버에서 사라져요. 여기서 한 말도 지워져요.`,()=>pubLeave(0)),el('p','sub','어느 쪽이든 은화와 가방은 그대로 있어요.'));pubDlg.showModal()}
addEventListener('click',e=>{if(!on||!isPub()||pubOff||G.guest||G.tut||!e.target.closest?.('#leaveBtn'))return;e.stopImmediatePropagation();e.preventDefault();pubAsk()},true);
