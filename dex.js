/* ===== 낚시 도감과 곤충 도감: 레시피북과 같은 책에 담는다 ===== */
/* 도감에 적히는 짧은 글 */
const FDX={smelt:'얼음장 밑에서도 떼를 지어 반짝인다.',trout:'옆구리의 분홍 띠가 자랑거리. 힘이 제법 세다.',carp:'등불이 비치는 강바닥을 느긋하게 돌아다닌다.',goldfish:'등불을 삼킨 것처럼 붉게 빛난다. 꼬리가 치마 같다.',mackerel:'등의 물결무늬는 바다를 보고 따라 그린 것이라고 한다.',octopus:'다리가 여덟이라 여덟 배로 버틴다.',crab:'옆으로 걷지만 집게는 앞으로 나간다.',ayu:'맑은 물에서만 산다. 수박 향이 난다는 소문이 있다.',starfish:'별숲 연못에 떨어진 별이 물고기가 되었다고 한다.',petalf:'벚꽃잎이 떨어질 때마다 비늘이 하나씩 늘어난다.',koi:'꽃잎 사이로 지나가면 소원이 이루어진다고 한다.',clownf:'말미잘 사이에서 고개만 쏙 내민다.',tang:'파란 몸에 노란 꼬리. 바닷속에서 제일 멋쟁이다.',puffer:'놀라면 볼을 빵빵하게 부풀린다.',seahorse:'꼬리로 해초를 꼭 붙잡고 존다.',urchin:'바닥에 콕 박혀 있다. 밟으면 정말 따갑다.'};
const BDX=['바닷바람을 타고 하늘하늘 난다.','햇볕이 좋은 날에 더 노랗다.','바다 조각이 날아다니는 것 같다.','호랑이 줄무늬 날개. 꽤 재빠르다.','만나기만 해도 운이 좋은 날이다.','날개에 눈 결정 무늬가 있다.','등불 곁을 맴돌다 날개가 물들었다.','꽃잎인 줄 알았는데 날아갔다.','달밤에만 날개가 은은하게 빛난다.','넷이 줄을 맞춰 걷는다. 어디로 가는지는 비밀.','등의 점을 세다 보면 꼭 날아가 버린다.','초록 갑옷을 닦고 다니는 멋쟁이.','두 앞발을 모으고 기도하는 것처럼 서 있다.','뒷다리에 용수철이 들어 있는 것 같다.','저녁이 되면 귀뚤귀뚤 노래한다.','뿔이 하나. 숲에서 힘이 제일 세다.','집게 같은 큰 턱이 자랑거리다.','공중에 가만히 떠 있을 줄 안다.','솜뭉치를 업고 다닌다. 나타나면 곧 눈이 온다.','꽁무니에 작은 등을 켜고 다닌다.','꽃가루를 잔뜩 묻히고 바쁘게 날아다닌다.','눈 위에서 톡톡 튀어 오른다.'];
for(const q of FXN)FDX[q[1]]=q[6];
const cntUp=(k,n=1)=>{(G.cnt||={})[k]=(G.cnt[k]||0)+n};
const FDL=[...STOPS.flatMap(k=>VIL[k].fish.map(f=>[f,k])),...['clownf','tang','puffer','seahorse','urchin'].map(f=>[f,'sea'])];
const dxGot=(k,n)=>!!(k.startsWith('bug')?G.alb.bug?.[k]:G.alb.fish[k])||n>0||(G.items[k]||0)>0;
function dxRow(k,art,name,txt,where,how,dif){const n=G.cnt?.[k]||0,got=dxGot(k,n),d=el('article','rcp dx'+(got?'':' un')),pic=el('div','rpic'),t=el('div','rtx'),h=el('h4','',got?name:'???'),W=el('ul','ring'),ef=el('p','ref'),c=el('canvas');
  c.width=art.width;c.height=art.height;const g=c.getContext('2d');g.drawImage(art,0,0);if(!got){g.globalCompositeOperation='source-in';px(g,0,0,c.width,c.height,'#3a2a3a')}pic.append(c);if(got)h.append(el('em','',n?`${n}번 잡음`:'잡아 봄'));
  for(const w of where)W.append(el('li','',w));W.append(el('li','ok',how));t.append(h,el('p','dtx',got?txt:'아직 만나지 못했어요.'),W);
  if(got)ef.append(...(dif?[el('span','e0',`힘 ${'●'.repeat(dif)}${'○'.repeat(Math.max(0,5-dif))}`)]:[]),el('span','e1',`팔면 은화 ${PRICE[k]||1}닢`),...((G.items[k]||0)?[el('span','e2',`가방에 ${G.items[k]}개`)]:[]));
  t.append(ef);d.append(pic,t);return d}
const fdRow=i=>{const [k,w]=FDL[i],sea=w==='sea';return dxRow(k,fishArt(k),ITEMS[k][0],FDX[k]||'',[sea?'바닷속':VIL[w].n],k==='urchin'?'바닥에서 딴다':sea?'헤엄쳐서 손으로 잡는다':'낚싯대로 낚는다',sea?0:FPOW[k][0])};
const bdRow=i=>dxRow('bug'+i,bugArt(i),BUGS[i][0],BDX[i],bugTown(i).map(k=>VIL[k].n),bgFly(i)?'날아다닌다':'땅에 있다',0);
BKS.fish={n:'낚시 도감',u:'물고기',T:[['all','전체',()=>true],...STOPS.map(k=>['v'+k,VIL[k].n,i=>FDL[i][1]===k]),['sea','바닷속',i=>FDL[i][1]==='sea']],L:()=>FDL.map((_,i)=>i),row:fdRow,top:()=>`잡아 본 물고기 ${FDL.filter(([k])=>dxGot(k,G.cnt?.[k])).length} / ${FDL.length}`,c:'종'};
BKS.bug={n:'곤충 도감',u:'곤충',T:[['all','전체',()=>true],['fly','나비',i=>i<9],['bug','곤충',i=>i>8],...STOPS.map(k=>['v'+k,VIL[k].n,i=>bugTown(i).includes(k)])],L:()=>BUGL,row:bdRow,top:()=>`잡아 본 곤충 ${BUGL.filter(i=>dxGot('bug'+i,G.cnt?.['bug'+i])).length} / ${BUGL.length}`,c:'종'};
