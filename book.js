/* ===== 요리 레시피북: 화면 가득 펼쳐지는 책. 갈피로 종류를 고르고, 책장을 넘겨 본다 ===== */
/* 한 그릇 그림으로 같던 요리들의 그림 */
{const cup=(c,d,s='.')=>['..w..w..','...w..w.',`${c.repeat(6)}..`,`wwwwwwgg`,`w${d}${d}${d}${d}w.g`,'wwwwwwgg','.wwww...','gggggg..'].map((r,i)=>i===2&&s!=='.'?r[0]+s+r.slice(2,4)+s+r.slice(5):r),bowl=(a,b,c='w')=>['..w..w..','.w..w...',a,b,...(c==='w'?['wwwwwwww','gwwwwwwg','.gwwwwg.','..gggg..']:['nnnnnnnn','ennnnnne','.ennnne.','..eeee..'])];
const D={'따뜻한 홍차':cup('n','r'),'꿀 홍차':cup('y','o','O'),'산딸기 차':cup('r','v','v'),'라벤더 차':cup('l','V','V'),
'소금 감자구이':['.w....w.','..nyyn..','.nyyyyn.','.nywyyn.','nyyyywyn','.nnnnnn.','wwwwwwww','.gggggg.'],
'버섯 감자 수프':bowl('.rr.yy..','rwrwyyny'),'토마토 샐러드':['...G.rr.','.rrGrwrr','rwrrGrrG','GrrGGGGG','wwwwwwww','gwwwwwwg','.gwwwwg.','..gggg..'],
'산딸기 잼 토스트':['.nn..nn.','nyynnyyn','nyrrrryn','nrrvrrrn','.nrrrvn.','.nyrryn.','.nyyyyn.','.nnnnnn.'],
'눈꽃 딸기 빙수':['...G....','..rrr...','..rwr.w.','.wwrwww.','wwrwwrww','bbbbbbbb','.bbbbbb.','..dddd..'],
'별숲 스튜':bowl('.y.rr.G.','yyyrwroo','n'),'등불 파르페':['...r..n.','..www.n.','.wrwwwn.','.yyoyyy.','.wwwwww.','..rrrr..','...ww...','..gggg..'],
'당근 수프':bowl('.G.oo...','ooOooOoo'),'눈배추 전골':['..w..w..','.GGrr.G.','GwGrwrGw','kkkkkkkk','gkggggkg','.kkkkkk.','..OyOO..','...O....'],
'꿀 호박죽':['..w..w..','.w..w...','..yy....','oOoooOoo','OOOOOOOO','GOOOOOOG','.GOOOOG.','..GGGG..'],
'빙어튀김':['......y.','.yy..yoy','yoOy.yOy','.yOoyoy.','..yoOy..','.yyyoyy.','wwwwwwww','.gggggg.'],
'송어 스테이크':['........','..pppp..','.powopp.','powopowp','oowopooo','.nnnnn.G','wwwwwwww','.gggggg.'],
'잉어찜':['..w..w..','..ooo..o','.owoooo.','okoowooo','.ooooGo.','GGoGG.Go','wwwwwwww','.gggggg.'],
'문어 구이':['...n....','.rryrr..','rwryrrr.','.rryrr..','...nyy..','.yynyyy.','...n....','...n....'],
'고등어 조림':['..w..w..','.BBB..B.','BdBdBBd.','Bkwwwww.','rrrrrrrr','krrOrrrk','.kkkkkk.','........'],
'수박 화채':['.b..rr..','rr.rrkr.','rkrrwrrw','wrwrkrwr','GGGGGGGG','lGlGGlGl','.GGGGGG.','..DDDD..'],
'블루베리 타르트':['........','..B.BB..','.BdBwBB.','BBwBBdBB','yyyyyyyy','nynynyny','.nnnnnn.','wwwwwwww'],
'은어 소금구이':['w..w..w.','..SSS..S','.SgSgSS.','nknSSSnn','.SyyyS..','..SSS..S','wwwwwwww','.gggggg.'],
'게살 수프':bowl('.r.yy.r.','rrwyywrr')};
RECIPES.forEach((r,i)=>{if(D[r[0]]&&(!ICON['dish'+i]))ICON['dish'+i]=D[r[0]]})}
const BKSW=/빙수|파르페|화채|타르트|토스트|떡|절임/;
const bkOf=i=>{const [n,k]=RECIPES[i],L=k.split(',');return i>=HONEY0&&n.startsWith('꿀')||n==='라벤더 꿀 토스트'||n==='소금 꿀 토스트'?'honey':L.includes('tea')?'tea':L.some(q=>q==='urchin'||FISHES.includes(q))?'fish':BKSW.test(n)?'sweet':'meal'};
const bkCan=i=>{const L=RECIPES[i][1].split(',');return L.every(k=>(G.items[k]||0)>0)};
const BKT=[['all','전체',()=>true],['can','지금 가능',bkCan],['meal','식사',i=>bkOf(i)==='meal'],['fish','생선',i=>bkOf(i)==='fish'],['sweet','디저트',i=>bkOf(i)==='sweet'],['tea','차',i=>bkOf(i)==='tea'],['honey','꿀 요리',i=>bkOf(i)==='honey']];
const BKN={'모둠 생선구이':'물고기는 아무거나 두 가지 이상 섞어도 돼요','꿀 바른 모둠 생선구이':'꿀에 물고기를 두 가지 이상 섞어도 돼요','꿀 바른 모둠 접시':'꿀과 아무 재료나 섞어도 돼요'};
/* 책 목록. 낚시 도감과 곤충 도감은 dex.js에서 더한다 */
const BKS={dish:{n:'요리 레시피북',u:'요리',T:BKT,L:()=>RECIPES.map((_,i)=>i),row:i=>bkRow(i),top:()=>`만들어 본 요리 ${RECIPES.filter((_,i)=>G.alb.dish[i]).length} / ${RECIPES.length}`,c:'가지',no:'지금 가진 재료로 만들 수 있는 요리가 없어요. 온실칸에서 채소를 키우거나, 역에 내려서 재료를 주워 보세요.'}};
const bk={b:'dish',t:'all',p:0},BKPER=4;
const bkWide=()=>innerWidth>760,bkSpan=()=>bkWide()?2:1;
{const d=el('dialog');d.id='bookDlg';d.setAttribute('aria-label','요리 레시피북');document.body.append(d);
  d.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();bkTurn(e.key==='ArrowRight'?1:-1)}});
  d.addEventListener('click',e=>{if(e.target===d)d.close()});
  let sx=null;d.addEventListener('pointerdown',e=>{sx=e.pointerType==='mouse'?null:[e.clientX,e.clientY]});d.addEventListener('pointerup',e=>{if(!sx)return;const x=e.clientX-sx[0],y=e.clientY-sx[1];sx=null;if(Math.abs(x)>60&&Math.abs(x)>Math.abs(y)*2)bkTurn(x<0?1:-1)});
  addEventListener('resize',()=>{if(d.open)bkDraw()})}
const bkB=()=>BKS[bk.b],bkList=()=>bkB().L().filter(bkB().T.find(q=>q[0]===bk.t)[2]);
const bkPages=()=>Math.max(1,Math.ceil(bkList().length/BKPER));
const bkRustle=()=>{if(!ac||!G.bgm||!noiseB)return;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),n=ac.currentTime;s.buffer=noiseB;f.type='bandpass';f.frequency.setValueAtTime(1800,n);f.frequency.linearRampToValueAtTime(3600,n+.22);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(.05,n+.06);g.gain.linearRampToValueAtTime(0,n+.26);s.connect(f);f.connect(g);g.connect(sfx);s.start(n);s.stop(n+.3)};
function bookOpen(w='dish'){const d=$('bookDlg');keys.clear();P.go=null;if(bk.b!==w){bk.b=w;bk.t='all'}d.setAttribute('aria-label',bkB().n);bk.p=0;bkDraw();if(!d.open)d.showModal();const b=d.querySelector('.bk');b.classList.add('open');setTimeout(()=>b.classList.remove('open'),800);bkRustle();d.querySelector('.bkx').focus({preventScroll:true})}
function bkTurn(s){const w=bkSpan(),n=bk.p+s*w;if(n<0||n>=bkPages())return;bk.p=n;bkDraw();bkRustle();const b=$('bookDlg').querySelector('.bk'),f=el('div','flip '+(s>0?'fw':'bw'));b.append(f);f.onanimationend=()=>f.remove();setTimeout(()=>f.remove(),700)}
function bkRow(i){const [n,k,v]=RECIPES[i],did=G.alb.dish[i]||0,L=k.split(','),d=el('article','rcp'+(did?'':' un')),pic=el('div','rpic'),t=el('div','rtx'),h=el('h4','',n),ing=el('ul','ring'),ef=el('p','ref');
  pic.innerHTML=iconSvg('dish'+i);if(did)h.append(el('em',did>1?'du':'',did>1?'함께 만듦':'만들어 봄'));
  for(const q of L){const have=(G.items[q]||0)>0,li=el('li',have?'ok':'');li.innerHTML=iconSvg(q);li.append(ITEMS[q][0]);if(have)li.append(el('i','',`${G.items[q]}개 있음`));ing.append(li)}
  ['온기','여유','기운'].forEach((m,j)=>{if(v[j])ef.append(el('span','e'+j,`${m} ${v[j]>0?'+':''}${v[j]}`))});
  t.append(h,ing);if(BKN[n])t.append(el('small','rnote',BKN[n]));t.append(ef);d.append(pic,t);
  // 친구와 함께일 때는 친구가 넣은 재료를 뺀 나머지만 내가 넣는다. 한 사람이 두 가지까지 넣는다
  const du=panel?.t==='pot'&&duo('pot'),fr=du?potF():[],my=L.filter(k=>!fr.includes(k)),own=my.length>0&&my.every(k=>(G.items[k]||0)>0)&&fr.every(k=>L.includes(k));
  if(du&&own&&my.length>2)t.append(el('small','rnote',`${josa(duN(),'이','가')} 재료를 하나 넣으면 나머지를 넣을 수 있어요`));
  if(panel?.t==='pot'&&co.pot&&own&&my.length<=(du?2:3)){const b=btn('냄비에 넣기',()=>{co.pot.it=[...my];co.pot.rdy='';$('bookDlg').close();potUI();pushPresence(1)},'rput');t.append(b)}
  return d}
function bkDraw(){const d=$('bookDlg'),w=bkSpan(),L=bkList(),n=bkPages();bk.p=Math.min(bk.p,n-1);bk.p-=bk.p%w;
  const had=d.querySelector('.bk'),b=had||el('div','bk'),B=bkB(),foc=had&&b.contains(document.activeElement)?document.activeElement.dataset.k:'';
  const tabs=el('div','bktabs');tabs.setAttribute('role','group');tabs.setAttribute('aria-label',`${B.u} 종류`);for(const [k,t] of B.T){const q=btn(t,()=>{bk.t=k;bk.p=0;bkDraw();bkRustle()});q.dataset.k='t'+k;q.setAttribute('aria-pressed',bk.t===k);tabs.append(q)}
  const pages=[];for(let j=0;j<w;j++){const p=bk.p+j,g=el('section','bkp '+(w<2?'one':j?'rt':'lt')),I=L.slice(p*BKPER,p*BKPER+BKPER),top=el('div','bkh');
    if(!j)top.append(el('h2','',B.n),el('span','',B.top()));else top.append(el('h2','',B.T.find(q=>q[0]===bk.t)[1]),el('span','',`${B.u} ${L.length}${B.c}`));
    g.append(top);const box=el('div','bkl');box.append(...I.map(B.row));if(!L.length&&!j)box.append(el('p','bkno',B.no||''));g.append(box);
    if(p<n)g.append(el('div','bkf',`${p+1} / ${n}`));else g.append(el('div','bkf',''));pages.push(g)}
  const pv_=btn('‹',()=>bkTurn(-1),'bkn l',bk.p<1),nx=btn('›',()=>bkTurn(1),'bkn r',bk.p+w>=n),x=btn('닫기',()=>d.close(),'bkx');pv_.setAttribute('aria-label','앞 장');nx.setAttribute('aria-label','다음 장');pv_.dataset.k='p';nx.dataset.k='n';x.dataset.k='x';
  const cov=el('div','bkc');cov.setAttribute('aria-hidden','true');cov.append(el('b','',B.n));
  if(!had)d.append(b);b.dataset.b=bk.b;b.replaceChildren(tabs,x,...pages,cov,pv_,nx);if(foc){const q=b.querySelector(`[data-k="${foc}"]`);(q?.disabled?x:q)?.focus({preventScroll:true})}}
