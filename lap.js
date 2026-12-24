/* ===== 업은 캐릭터를 의자에 앉히기 =====
   업은 쪽이 dn(내려놓은 자리)과 함께 ds=[번호, 의자 이름, 일어날 y]를 알리면, 업힌 쪽은 그 의자에 앉은 채로 내린다 */
const lapSpot=o=>o.act==='seat'?{y:o.ly||o.sy,back:o.sy,L:[[o.sx,o.f||1],...(o.two?[[o.two,-1]]:[])]}:o.act==='cardseat'?{y:o.ly,back:194,L:[[o.sx,o.f]]}:o.act==='bdgame'&&o.t==='chair'?{y:216,back:237,L:[BDST[o.f>0?0:1]]}:null;
const lapTaken=(x,y)=>someF(()=>here()&&live().st&&Math.abs(F.x-x)<12&&Math.abs(F.y-y)<14)||ghosts().some(q=>q.room===G.room&&q.st==='sit'&&Math.abs(q.x-x)<12&&Math.abs(q.y-y)<14);
function lapDown(o){const c=P.carry,s=lapSpot(o);if(!c||c.th||!s)return;if(c.id&&!withF(carryC(),carryF))return;
  const a=s.L.filter(([x])=>!lapTaken(x,s.y)).sort((a,b)=>Math.abs(a[0]-P.x)-Math.abs(b[0]-P.x))[0];if(!a)return toast('빈자리가 없어요. 다른 의자를 찾아보세요');const nm=carryN(),[x,f]=a;
  if(c.id){P.dn=[c.id,c.to,G.room,x,s.y,f];P.ds=[c.id,o.n,s.back]}P.carry=null;
  if(c.g){const q=c.g;q.room=G.room;q.x=x;q.y=s.y;q.back=s.back;q.f=f;q.path=[];q.then=q.next=null;gStay(q,18e4,`${o.n}에 앉아 쉬는 중`,'sit',pick(['편하다~','고마워!','여기 좋다']))}
  dropFix();clack(.15);bell(hz(9),0,.06,.25);log(`${josa(nm,'을','를')} ${o.n}에 앉혔다.`);pushPresence(1);renderUI()}
for(const k of ['seat','cardseat','bdgame']){const base=ACT[k];ACT[k]=o=>P.carry&&!P.carry.th&&lapSpot(o)?[[`${josa(carryN(),'을','를')} 앉힌다 (E)`,()=>lapDown(o)],...base(o)]:base(o)}
PUBS.push(()=>({ds:P.ds&&P.dn?.[0]===P.ds[0]?P.ds:0}));
/* 업혀 있던 쪽 */
function lapSit(dn,ds){if(!Array.isArray(ds)||!dropOk(dn)||ds[0]!==dn[0]||P.rid||G.room!==dn[2])return;const x=num(dn[3],0,roomW(G.room)),y=num(dn[4],60,900),o=objs().find(o=>{const s=lapSpot(o);return s&&Math.abs(s.y-y)<2&&s.L.some(q=>Math.abs(q[0]-x)<2)});if(!o)return;const s=lapSpot(o);
  P.go=P.fish=P.lie=null;P.sit={o:o.n,at:Date.now(),win:o.act==='seat'&&o.win,room:G.room,back:s.back,two:o.act==='seat'&&o.two&&[o.sx,o.two]};P.x=x;P.y=y;P.face=dn[5]<0?-1:1;save();pushPresence(1);renderUI()}
