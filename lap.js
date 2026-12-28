/* ===== 업은 캐릭터를 의자에 앉히기 =====
   업은 쪽이 dn(내려놓은 자리)과 함께 ds=[번호, 의자 이름, 일어날 y]를 알리면, 업힌 쪽은 그 의자에 앉은 채로 내린다 */
const lapSpot=o=>o.act==='seat'?{y:o.ly||o.sy,back:o.sy,L:[[o.sx,o.f||1],...(o.two?[[o.two,-1]]:[])]}:o.act==='cardseat'?{y:o.ly,back:194,L:[[o.sx,o.f]]}:o.act==='bdgame'&&o.t==='chair'?{y:216,back:237,L:[BDST[o.f>0?0:1]]}:null;
const lapTaken=(x,y)=>someF(()=>here()&&live().st&&Math.abs(F.x-x)<12&&Math.abs(F.y-y)<14)||ghosts().some(q=>q.room===G.room&&q.st==='sit'&&Math.abs(q.x-x)<12&&Math.abs(q.y-y)<14);
function lapDown(o){const c=P.carry,s=lapSpot(o);if(!c||c.th||!s)return;if(c.id&&!withF(carryC(),carryF))return;
  const a=s.L.filter(([x])=>!lapTaken(x,s.y)).sort((a,b)=>Math.abs(a[0]-P.x)-Math.abs(b[0]-P.x))[0];if(!a)return toast('빈자리가 없어요. 다른 의자를 찾아보세요');const nm=carryN(),[x,f]=a;
  if(c.id){P.dn=[c.id,c.to,G.room,x,s.y,f];P.ds=[c.id,o.n,s.back]}P.carry=null;
  if(c.g){const q=c.g;q.room=G.room;q.x=x;q.y=s.y;q.back=s.back;q.f=f;q.path=[];q.then=q.next=null;gStay(q,18e4,`${o.n}에 앉아 쉬는 중`,'sit',pick(['편하다~','고마워!','여기 좋다']))}
  dropFix();clack(.15);bell(hz(9),0,.06,.25);log(`${josa(nm,'을','를')} ${o.n}에 앉혔다.`);pushPresence(1);renderUI()}
/* 의자 앞에서는 업은 채로 앉을지, 업은 친구만 앉힐지 고른다 */
{const base=ACT.seat;ACT.seat=o=>{const m=base(o),i=m.findIndex(q=>q[0]==='앉는다');if(!P.carry||P.carry.th||i<0)return m;const [s]=m.splice(i,1);return[['업은 채로 앉는다',s[1]],[`${josa(carryN(),'을','를')} 앉힌다`,()=>lapDown(o)],...m]}}
for(const k of ['cardseat','bdgame']){const base=ACT[k];ACT[k]=o=>P.carry&&!P.carry.th&&lapSpot(o)?[[`${josa(carryN(),'을','를')} 앉힌다 (E)`,()=>lapDown(o)],...base(o)]:base(o)}
PUBS.push(()=>({ds:P.ds&&P.dn?.[0]===P.ds[0]?P.ds:0}));
/* 업혀 있던 쪽 */
function lapSit(dn,ds){if(!Array.isArray(ds)||!dropOk(dn)||ds[0]!==dn[0]||P.rid||G.room!==dn[2])return;if(ds[3])return layIn(ds[3]);const x=num(dn[3],0,roomW(G.room)),y=num(dn[4],60,900),o=objs().find(o=>{const s=lapSpot(o);return s&&Math.abs(s.y-y)<2&&s.L.some(q=>Math.abs(q[0]-x)<2)});if(!o)return;const s=lapSpot(o);
  P.go=P.fish=P.lie=null;P.sit={o:o.n,at:Date.now(),win:o.act==='seat'&&o.win,room:G.room,back:s.back,two:o.act==='seat'&&o.two&&[o.sx,o.two]};P.x=x;P.y=y;P.face=dn[5]<0?-1:1;save();pushPresence(1);renderUI()}

/* ===== 업은 캐릭터를 침대에 눕히기 ===== ds의 넷째 칸이 침대 번호다 */
const bedOf=i=>FIX.cabin.find(o=>o.act==='bed'&&o.i===i),bedN=i=>bedCrew(i).length+ghosts().filter(q=>q.room===G.room&&q.st==='lie'&&q.bed===i).length;
function layDown(o){const c=P.carry;if(!c||c.th||c.id&&!withF(carryC(),carryF))return;if(bedN(o.i)>1)return toast('둘이 벌써 누워 있어요. 다른 침대에 눕혀 주세요');const nm=carryN(),x=o.x+38;
  if(c.id){P.dn=[c.id,c.to,G.room,x,134,1];P.ds=[c.id,o.n,134,o.i]}P.carry=null;
  if(c.g){const q=c.g;Object.assign(q,{room:G.room,x,y:134,back:134,f:1,bed:o.i,path:[],then:null,next:null});gStay(q,18e4,'침대에서 자는 중','lie',pick(['포근해…','고마워, 잘 자!','쿨쿨…']))}
  dropFix();clack(.1);bell(hz(9),0,.06,.25);bell(hz(4),.12,.06,.4);log(`${josa(nm,'을','를')} 침대에 눕히고 이불을 덮어 주었다.`);pushPresence(1);renderUI()}
/* E를 연타하던 중이었을 수 있으니 바로 일어나 버리지 않게 잠깐 둔다 */
function layIn(i){const o=bedOf(i);if(!o||G.room!=='cabin')return;P.go=P.fish=P.sit=P.hold=null;keys.clear();P.lie=o;P.lieAt=Date.now()+600;P.x=o.x+38;P.y=134;log('침대에 눕혀 주었다. 움직이면 일어난다.');save();pushPresence(1);renderUI()}
{const base=ACT.bed;ACT.bed=o=>P.carry&&!P.carry.th?[[`${josa(carryN(),'을','를')} 침대에 눕힌다 (E)`,()=>layDown(o)],...base(o)]:base(o)}

/* ===== 앉거나 누운 친구 업기 ===== 의자나 침대 앞에 서면 거기 있는 사람을 업을 수 있다 */
function onIt(o){if(!o||o.wall&&o.act!=='bed'||o.act==='friend'||o.gh||o.sub)return[];const s=lapSpot(o),at=(x,y)=>s?Math.abs(s.y-y)<4&&s.L.some(q=>Math.abs(q[0]-x)<4):x>o.x-8&&x<o.x+o.w+8&&y>o.y&&y<o.y+o.h+12;
  return[...crew.filter(c=>withF(c,()=>here()&&!Array.isArray(live().rd)&&(live().lie?o.act==='bed'&&live().lie===o.i:live().st===1&&!tubeOf(live())&&at(F.x,F.y)))).map(c=>({c,n:fOf(c).name})),
    ...ghosts().filter(q=>q.room===G.room&&(q.st==='lie'?o.act==='bed'&&q.bed===o.i:q.st==='sit'&&at(q.x,q.y))).map(q=>({g:q,n:q.o.name}))]}
const onKey=o=>onIt(o).map(q=>q.n).join();
{const base=menuFor;menuFor=function(o){const m=base(o);if(P.carry)return m;return[...m,...onIt(o).map(q=>[`${josa(q.n,'을','를')} 업는다`,()=>{if(q.c)setFocus(q.c);pickUp(q.g)}])]}}
