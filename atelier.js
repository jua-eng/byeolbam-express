/* 전망칸의 캔버스와 침대칸의 카메라. 그림은 64x48칸, 색 24가지라서 글자 한 줄로 저장하고 친구에게 보낸다 */
const CW=64,CH=48,CN=CW*CH,INK=['#ffffff','#1c1b26','#6f6480','#c9c3d6','#8b2f3a','#d8434c','#ff7a8a','#f2b8c4','#e8853c','#f6b45c','#ffd36b','#fff0b0','#2f6a4a','#5f9a5c','#a8d08a','#d6efc4','#17224a','#2f4f8f','#4f8fd0','#a9dcee','#5a3f8c','#a98ad8','#5b3a26','#c99a63'],INKW=24;INK.push('#ffffff'); // 0은 칠하지 않은 종이, INKW는 흰 물감. 보기에는 같지만 그림을 살려 낼 때(toon.js) 종이만 지운다
const inkRgb=INK.map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)));
const picPack=a=>{let o='';for(let i=0;i<CN;){let j=i;while(j<CN&&a[j]===a[i])j++;o+=String.fromCharCode(97+a[i])+(j-i>1?j-i:'');i=j}return o};
const picRead=s=>{const a=new Uint8Array(CN);if(typeof s!=='string'||s.length>6200||!/^([a-y]\d{0,4})+$/.test(s))return null;let n=0;for(const [,c,k] of s.matchAll(/([a-y])(\d*)/g)){const m=+k||1;if(n+m>CN)return null;a.fill(c.charCodeAt(0)-97,n,n+m);n+=m}return n===CN?a:null};
const picC=new Map();
function picCanvas(s){let c=picC.get(s);if(c)return c;const a=picRead(s)||new Uint8Array(CN);c=mkc(CW,CH);const g=c.getContext('2d'),d=new ImageData(CW,CH);for(let i=0;i<CN;i++)d.data.set([...inkRgb[a[i]],255],i*4);g.putImageData(d,0,0);if(picC.size>90)picC.clear();picC.set(s,c);return c}
G.pics||=[];G.easel||=['','',''];G.picOut||=[];G.picGot||=[];
ICON.camera=['........','..kkk...','kkkkkkkk','kSkcckyk','kSccwckk','kSkcckkk','kkkkkkkk','........'];
DRAW.easel=(g,o)=>{px(g,5,0,2,40,'#8a5c3c');px(g,27,0,2,40,'#8a5c3c');px(g,16,28,2,10,'#6b4630');px(g,0,2,34,26,'#c99a63');const s=G.easel[o.i];if(s){g.imageSmoothingEnabled=false;g.drawImage(picCanvas(s),1,3,32,24)}else{px(g,1,3,32,24,'#fffdf6');px(g,12,14,10,1,'#e3dccb')}px(g,-1,28,36,3,'#7a5136')};
const camOn=()=>!!G.cam&&!G.camIn;
function camFlip(){if(!G.cam)return;G.camIn=G.camIn?0:1;log(G.camIn?'카메라를 소지품에 넣었다.':'카메라를 꺼내 목에 걸었다. C를 누르면 찍는다.');bell(hz(G.camIn?5:9),0,.06,.2);save();pushPresence(1);renderUI()}
Object.assign(ACT,{
  easel:o=>[[G.easel[o.i]?'이어서 그린다':'그림을 그린다',()=>{paintAt=o.i;paintEd='';open_('paint')}],['살펴본다',tell(o.n,G.easel[o.i]?'그리다 만 그림이 걸려 있다.':'새하얀 캔버스와 물감 스물네 가지.')]],
  cam:o=>[G.cam?['카메라를 돌려놓는다',()=>{G.cam=0;save();pushPresence(1);say(o.n,'카메라를 제자리에 두었다.')}]:['카메라를 한 대 가져간다',()=>{G.cam=1;G.camIn=0;save();ding();pushPresence(1);say(o.n,'카메라를 목에 걸었다. C를 누르거나 ‘찰칵’ 버튼을 누르면 지금 보이는 화면이 사진으로 남는다. 소지품에 넣었다가 언제든 다시 꺼낼 수 있다.')}],['살펴본다',tell(o.n,G.cam?'카메라가 한 대 놓여 있다. 한 사람에 한 대씩이라 더 가져갈 수는 없다.':'카메라가 한 대 놓여 있다. 한 사람에 한 대씩, 누구나 가져가도 된다고 적혀 있다.')]]});
Object.assign(PT,{paint:'캔버스',view:'앨범'});

/* ===== 그리기 ===== */
/* paintEd가 있으면 이젤이 아니라 앨범의 그 그림을 이어 그린다. 그리는 대로 바로 저장하고, 고치기 전으로 되돌릴 수 있다 */
let paintEd='',paintAt=0,pen={c:1,w:1,m:'pen'},paintUndo=[];
function paintUI(){const ed=()=>paintEd&&G.pics.find(p=>p.id===paintEd),e0=ed(),d0=e0?.d;if(paintEd&&!e0)return close_();const B=$('pB'),a=picRead(e0?d0:G.easel[paintAt])||new Uint8Array(CN),w=el('div','paint'),c=el('canvas'),g=c.getContext('2d');c.width=CW;c.height=CH;c.id='paintC';c.setAttribute('aria-label','그림 그리는 캔버스');paintUndo=[];
  const show=()=>{const d=new ImageData(CW,CH);for(let i=0;i<CN;i++)d.data.set([...inkRgb[a[i]],255],i*4);g.putImageData(d,0,0)},keep=()=>{if(paintEd){const p=ed(),d=picPack(a);if(p&&a.some(Boolean)&&p.d!==d){p.d=d;p.v=(p.v||0)+1;save()}}else{G.easel[paintAt]=a.some(Boolean)?picPack(a):'';save()}sync()},snap=()=>{paintUndo.push(a.slice());if(paintUndo.length>30)paintUndo.shift()};
  const dot=(x,y)=>{const o=pen.w>>1,q=pen.m==='erase'?0:pen.c;for(let j=0;j<pen.w;j++)for(let i=0;i<pen.w;i++){const X=x+i-o,Y=y+j-o;if(X>=0&&Y>=0&&X<CW&&Y<CH)a[Y*CW+X]=q}};
  const fill=(x,y)=>{const f=a[y*CW+x],q=pen.c;if(f===q)return;const st=[[x,y]];while(st.length){const [i,j]=st.pop();if(i<0||j<0||i>=CW||j>=CH||a[j*CW+i]!==f)continue;a[j*CW+i]=q;st.push([i+1,j],[i-1,j],[i,j+1],[i,j-1])}};
  let last_=null;const at=e=>{const q=c.getBoundingClientRect();return[clamp((e.clientX-q.left)/q.width*CW|0,0,CW-1),clamp((e.clientY-q.top)/q.height*CH|0,0,CH-1)]};
  c.onpointerdown=e=>{e.preventDefault();c.setPointerCapture(e.pointerId);snap();const [x,y]=at(e);if(pen.m==='fill'){fill(x,y);show();return keep()}last_=[x,y];dot(x,y);show()};
  c.onpointermove=e=>{if(!last_)return;const [x,y]=at(e),n=Math.max(Math.abs(x-last_[0]),Math.abs(y-last_[1]));for(let i=1;i<=n;i++)dot(Math.round(last_[0]+(x-last_[0])*i/n),Math.round(last_[1]+(y-last_[1])*i/n));last_=[x,y];if(n)show()};
  c.onpointerup=c.onpointercancel=()=>{if(last_){last_=null;keep()}};
  const side=el('div'),pal=el('div','pal'),tl=el('div','row'),sz=el('div','row'),tools=[['pen','붓'],['fill','채우기'],['erase','지우개']].map(([m,t])=>{const b=btn(t,()=>{pen.m=m;sync()});b.dataset.m=m;return b}),sizes=[[1,'가늘게'],[2,'보통'],[4,'굵게']].map(([v,t])=>{const b=btn(t,()=>{pen.w=v;sync()});b.dataset.w=v;return b});
  INK.slice(0,INKW).forEach((h,n)=>{const i=n||INKW,b=btn('',()=>{pen.c=i;if(pen.m==='erase')pen.m='pen';sync()});b.style.background=h;b.setAttribute('aria-label',`물감 ${n+1}`);b.dataset.c=i;pal.append(b)});
  const undo=btn('되돌리기',()=>{const u=paintUndo.pop();if(u){a.set(u);show();keep()}}),clr=btn('다 지우기',()=>{snap();a.fill(0);show();keep()});
  const org=btn('고치기 전으로',()=>{snap();a.set(picRead(d0));show();keep()});const name=el('input');name.type='text';name.maxLength=14;name.placeholder='그림 제목';name.setAttribute('aria-label','그림 제목');if(e0)name.value=e0.t;const done=btn(e0?'다 고쳤어요':'완성해서 가져간다',()=>{if(!a.some(Boolean))return;if(paintEd){const p=ed();if(!p)return close_();keep();picName(p,name.value);save();ding();log(`그림 ${toJ(p.t,'을','를')} 고쳐서 앨범에 넣었다.`);viewAt=['pic',p.id];open_('view');noteUI(1);return renderUI()}if(G.pics.length>=24)return toast('그림이 24장이나 있어요. 앨범에서 선물하거나 정리해 주세요');const p={id:uid(),d:picPack(a),t:str(name.value,14).trim()||'제목 없는 그림',by:G.name,at:Date.now()};G.pics.push(p);G.easel[paintAt]='';feel(0,15);save();ding();log(`그림 ‘${p.t}’을 완성해서 가방에 넣었다.`);viewAt=['pic',p.id];open_('view');renderUI()},'go');
  function sync(){for(const b of tools)b.setAttribute('aria-pressed',b.dataset.m===pen.m);for(const b of sizes)b.setAttribute('aria-pressed',+b.dataset.w===pen.w);for(const b of pal.children)b.setAttribute('aria-pressed',+b.dataset.c===pen.c&&pen.m!=='erase');done.disabled=!a.some(Boolean)}
  tl.append(...tools,undo,clr,...(e0?[org]:[]));sz.append(...sizes);const fin=el('div','row');fin.append(name,done);side.append(pal,tl,sz,fin,el('p','sub',e0?'그리는 대로 앨범의 그림에 저장돼요.':'그리다 나가도 캔버스에 그대로 남아요.'));w.append(c,side);B.replaceChildren(w);show();sync()}

/* ===== 앨범에서 크게 보기 ===== */
const picName=(p,t)=>{t=str(t,14).trim()||'제목 없는 그림';if(t===p.t)return;p.t=t;p.v=(p.v||0)+1};
let viewAt=['pic',''],shots;const SHOTK=NSK+'photos.';
const shotLoad=()=>{const q=lsGet(SHOTK+G.pid);return Array.isArray(q)?q.filter(s=>typeof s?.src==='string'&&s.src.startsWith('data:image/')):[]};shots=shotLoad();
const shotSave=()=>{try{localStorage.setItem(SHOTK+G.pid,JSON.stringify(shots));return true}catch{return false}};
const viewList=()=>[...shots.map(s=>['shot',s]),...G.pics.map(s=>['pic',s])];
const dayOf=t=>{const d=new Date(t);return`${d.getMonth()+1}월 ${d.getDate()}일`};
function viewUI(){const B=$('pB'),L=viewList(),i=L.findIndex(([k,s])=>k===viewAt[0]&&s.id===viewAt[1]);if(i<0)return close_();const [k,s]=L[i],f=el('figure','frame'),r=el('div','row center'),mv=d=>{const n=L[(i+d+L.length)%L.length];viewAt=[n[0],n[1].id];viewUI()};
  if(k==='pic'){const c=el('canvas');c.width=CW;c.height=CH;c.getContext('2d').drawImage(picCanvas(s.d),0,0);f.append(c,el('figcaption','',`‘${s.t}’ · ${s.by||'이름 모를 화가'} 그림`))}else{const m=el('img');m.src=s.src;m.alt=s.cap;f.append(m,el('figcaption','',`${dayOf(s.at)} · ${s.cap}`))}
  if(L.length>1)r.append(btn('이전',()=>mv(-1)),btn('다음',()=>mv(1)));
  if(k==='pic')r.append(btn(F?`${F.name}에게 선물한다`:'친구에게 선물한다',()=>{givePic(s.id);close_()},'go',!F),...toBtns(s),btn('이어 그린다',()=>{paintEd=s.id;open_('paint')}),btn('제목 수정하기',()=>viewName(f.querySelector('figcaption'),s)));
  let sure=0;const del=btn('버린다',()=>{if(!sure){sure=1;del.textContent='정말 버릴까요?';return}if(k==='pic')G.pics=G.pics.filter(q=>q!==s);else{shots=shots.filter(q=>q!==s);shotSave()}save();const n=viewList();if(n.length){const q=n[Math.min(i,n.length-1)];viewAt=[q[0],q[1].id];viewUI()}else close_();noteUI(1);renderUI()});r.append(del);
  B.replaceChildren(f,r)}
/* 액자의 제목 자리에서 바로 고친다 */
function viewName(c,s){const q=el('form','row center'),i=el('input');i.type='text';i.maxLength=14;i.value=s.t;i.placeholder='그림 제목';i.setAttribute('aria-label','그림 제목');const ok=btn('저장','',"go");ok.type='submit';ok.onclick=null;q.append(i,ok,btn('취소',()=>viewUI()));q.onsubmit=e=>{e.preventDefault();picName(s,i.value);save();ding();viewUI();noteUI(1);renderUI()};c.replaceChildren(q);i.focus({preventScroll:true});i.select()}
const openView=(k,id)=>{if(!playable()&&panel?.t!=='view')return;viewAt=[k,id];panel?viewUI():open_('view')};
const mediaKey=()=>shots.map(s=>s.id).join()+'|'+G.pics.map(s=>s.id+(s.v||'')).join();
function mediaAlbum(){const out=[];for(const [k,t,L,no] of [['shot','사진',shots,'침대칸 탁자의 카메라로 찍으면 여기에 모여요.'],['pic','그림',G.pics,'전망칸 캔버스에서 그리면 여기에 모여요.']]){out.push(el('h4','',`${t} ${L.length}장`));if(!L.length){out.push(el('p','sub',no));continue}const g=el('div','shots');for(const s of [...L].reverse()){const b=btn('',()=>openView(k,s.id));b.setAttribute('aria-label',k==='pic'?`그림 ${s.t}`:`사진 ${s.cap}`);if(k==='pic'){const c=el('canvas');c.width=CW;c.height=CH;c.getContext('2d').drawImage(picCanvas(s.d),0,0);b.append(c)}else{const m=el('img');m.src=s.src;m.alt='';b.append(m)}g.append(b)}out.push(g)}return out}
function picRows(){return[...G.pics].reverse().map(s=>{const d=el('div','it'),c=el('canvas');c.width=CW;c.height=CH;c.getContext('2d').drawImage(picCanvas(s.d),0,0);d.append(c,el('span','',`그림 ‘${s.t}’`),btn('보기',()=>openView('pic',s.id)),F?sureBtn('건네기','p'+s.id,()=>givePic(s.id)):el('span'));return d})}

/* ===== 그림 선물: 옆방에 한 장씩 올리고, 친구가 받았다고 알려 오면 내린다 ===== */
let picR=null,picUp='';const picLost=new Map();
/* 한 번에 한 장만 올릴 수 있어서, 받을 친구가 있는 그림부터 올린다 */
function pushPic(){const p=G.picOut.find(p=>byPid(p.to))||G.picOut[0];picUp=p?.gid||'';picR?.presence({g:p?{id:p.gid,d:p.d,t:p.t,by:p.by,to:p.to}:null}).catch(()=>{})}
function givePic(id){if(!F)return toast('친구가 타면 선물할 수 있어요');const p=G.pics.find(q=>q.id===id);if(!p)return;if(p.d.length>3700)return toast('색이 너무 촘촘한 그림이라 보낼 수 없어요. 조금만 단순하게 그려 주세요');G.pics=G.pics.filter(q=>q!==p);G.picOut.push({...p,gid:uid(),to:F.pid});log(`${F.name}에게 그림 ‘${p.t}’을 선물했다.`);save();pushPic();renderUI()}
function picSync(){if(!on)return;const n=Date.now(),back=[];
  for(const p of G.picOut)if(!p.to&&crew.length)p.to=fOf(crew[0]).pid;
  eachF(()=>{const ak=live().pk,got=q=>q.to===F.pid&&ak.includes(q.gid);if(Array.isArray(ak)&&G.picOut.some(got)){G.picOut=G.picOut.filter(q=>!got(q));friendUp(5);save();pushPic()}});
  for(const p of G.picOut){if(byPid(p.to)){picLost.delete(p.gid);continue}const t=picLost.get(p.gid);if(!t)picLost.set(p.gid,n);else if(n-t>15000)back.push(p)}
  if(back.length){for(const {gid,to,...p} of back){G.pics.push(p);picLost.delete(gid)}G.picOut=G.picOut.filter(p=>!back.includes(p));log('선물하려던 그림이 돌아왔다.');save();pushPic();renderUI()}
  else if(G.picOut.length&&(G.picOut.find(p=>byPid(p.to))||G.picOut[0]).gid!==picUp)pushPic();
  eachF(picTake)}
function picTake(){const g=picR?.peers().find(q=>q.peer===F.peer)?.presence?.g,id=str(g?.id,12);if(!id||g.to&&g.to!==G.pid||G.picGot.includes(id)||!picRead(g.d))return;
  G.picGot=[...G.picGot,id].slice(-20);const p={id:uid(),d:g.d,t:str(g.t,14)||'제목 없는 그림',by:str(g.by,12)||F.name,at:Date.now(),fr:1};G.pics.push(p);friendUp(5);save();ding();toast(`${josa(F.name,'이','가')} 그림 ‘${p.t}’을 선물했어요!`);log(`${F.name}에게 그림 ‘${p.t}’을 선물 받았다. 앨범에서 볼 수 있다.`);pushPresence(1);renderUI()}
setInterval(picSync,700);

/* ===== 카메라 ===== */
let shotAt=0;
function takePhoto(auto){auto=auto===1;if(!on||!G.cam&&!auto||panel||S.busy||Date.now()-shotAt<1100)return;if(G.camIn&&!auto)return camFlip();if(shots.length>=30)return toast('사진이 30장이나 있어요. 앨범에서 몇 장 정리해 주세요');shotAt=Date.now();
  const w=Math.min(640,mcv.width),h=Math.round(mcv.height*w/mcv.width),c=mkc(w,h),g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(mcv,0,0,w,h);const near_=namesF(here).join(', '),L=line(),s={id:uid(),src:c.toDataURL('image/jpeg',.84),at:Date.now(),cap:`${G.room==='st'?VIL[L.k].n:rname(G.room)}${near_?`, ${josa(near_,'과','와')} 함께`:''}`};shots.push(s);
  if(!shotSave()){shots.pop();return toast('사진을 저장할 자리가 모자라요. 앨범에서 몇 장 정리해 주세요')}
  if(!auto){P.shot=Date.now();emote('cam')}clack(.8);bell(hz(26),.02,.06,.15);const f=$('flash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go');log(`사진을 찍었다. ${s.cap}. 앨범에 넣었다.`);toast('찰칵! 앨범에 넣었어요');nearUp(1);noteUI(1);renderUI()}
$('camBtn').onclick=takePhoto;
