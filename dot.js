/* 도트 찍기: 회사 웹게임의 꾸미기 화면을 옮겨 왔다. 획을 뗄 때마다 바로 저장된다 */
const DOTN=50,dotCv=mkc(DOTN,DOTN),dotG=dotCv.getContext('2d',{willReadFrequently:true}),DOTBG={chk:['기본',null],white:['하양','#ffffff'],red:['빨강','#c0262f'],green:['초록','#2f9e55'],black:['검정','#000000'],blue:['파랑','#2455c9']};
const DOTPAL=['#1a1526','#ffffff','#f0c3a5','#d39a7f','#8a5a44','#e2505c','#f08a3c','#f2d45c','#4caf78','#6aa9f4','#2f4a8f','#7b5cc4','#e68ab8','#8d99b8'],DOTMAX=12;
const DT={tool:'pen',color:'#e2505c',bg:DOTBG[lsGet('byeolbam.dotbg')]?lsGet('byeolbam.dotbg'):'chk',undo:[],sel:null,cd:null,stroke:null,own:false,eye:[],first:null,msg:'',dirty:false};
const dotShot=()=>({img:dotG.getImageData(0,0,DOTN,DOTN),look:{...G.look},own:DT.own,eye:DT.eye});
const dotSnap=()=>{DT.undo.push(dotShot());if(DT.undo.length>60)DT.undo.shift()};
const dotPut=(im,w=im.width,h=im.height)=>{dotG.clearRect(0,0,DOTN,DOTN);dotG.imageSmoothingEnabled=false;const z=Math.min(1,DOTN/w,DOTN/h),a=Math.round(w*z),b=Math.round(h*z);dotG.drawImage(im,(DOTN-a)>>1,DOTN-b,a,b)};
function dotKeep(){setArt(dotCv.toDataURL(),DT.own,DT.eye);DT.dirty=true;save()}
/* 눈 깜빡임: 그림에서 저절로 찾고, 못 찾으면 네모로 정한다. 정한 자리는 그림을 고쳐도 남는다 */
const dotEyes=()=>eyesOf(dotG.getImageData(0,0,DOTN,DOTN).data,'0.0.0.0.0.0.0.0.0.0.'+DT.eye.join('.'));
function dotEye(mode,b=[]){DT.eye=mode?[mode,...b.flat()]:[];dotKeep()}
const dotBoxes=()=>DT.eye[0]===1?[1,5].map(i=>DT.eye.slice(i,i+4)).filter(e=>e.length===4):[];
function dotEyeBox({x0,y0,x1,y1}){const n=[Math.min(x0,x1),Math.min(y0,y1),Math.abs(x1-x0)+1,Math.abs(y1-y0)+1],hit=e=>e[0]<n[0]+n[2]&&n[0]<e[0]+e[2],L=dotBoxes().filter(e=>!hit(e)).slice(-1);
  if(n[3]<2){DT.msg='눈을 다 덮도록 조금 더 크게 네모를 그려 주세요.';return dotUI()}dotSnap();dotEye(1,[...L,n].sort((a,b)=>a[0]-b[0]));DT.msg=L.length?'두 눈을 정했어요. 옆의 미리보기에서 확인해 보세요.':'다른 쪽 눈도 네모로 감싸 주세요. 눈이 하나면 이대로 두면 돼요.';dotUI()}
function dotOpen(){const s=bodySprite(G.look,G.art);DT.own=!!G.art&&artQ()[4]==='99';DT.eye=G.art?artQ().slice(10).map(Number):[];dotPut(s?s.f[0]:paintLook(normLook(G.look)));Object.assign(DT,{undo:[],sel:null,cd:null,stroke:null,msg:'',dirty:false,first:{...dotShot(),art:G.art}});draw=DT;studioUI()}
/* 끝낼 때: 친구에게도 보내고 옷장 화면으로 */
function dotEnd(){if(!draw)return;dotDrop();draw=null;if(DT.dirty){DT.dirty=false;save();pushArt();if(G.art.length>=3900)toast('색이 아주 많은 그림이라 친구 화면에는 기본 도트로 보여요')}}
function dotUndo(){DT.sel=DT.cd=null;const u=DT.undo.pop();if(!u)return;dotG.putImageData(u.img,0,0);DT.own=u.own;DT.eye=u.eye;G.look={...u.look};dotKeep();dotUI()}
function dotReset(){DT.sel=null;dotSnap();dotG.putImageData(DT.first.img,0,0);DT.own=DT.first.own;DT.eye=DT.first.eye;G.look={...DT.first.look};G.art=DT.first.art;DT.dirty=true;save();dotUI()}
function dotBase(i){DT.sel=null;dotSnap();if(i!==undefined)hstySet(G.look,i);setArt('');DT.own=false;DT.eye=[];dotPut(paintLook(normLook(G.look)));DT.dirty=true;save();dotUI()}
/* 가위 */
function dotDrop(){if(!DT.sel)return;const s=DT.sel;DT.sel=null;dotG.imageSmoothingEnabled=false;dotG.drawImage(s.cv,s.x,s.y);dotKeep()}
function dotFlip(h){const s=DT.sel;if(!s)return;const c=mkc(s.w,s.h),q=c.getContext('2d');q.imageSmoothingEnabled=false;if(h){q.translate(s.w,0);q.scale(-1,1)}else{q.translate(0,s.h);q.scale(1,-1)}q.drawImage(s.cv,0,0);s.cv=c;dotDraw()}
function dotLift({x0,y0,x1,y1}){const x=Math.min(x0,x1),y=Math.min(y0,y1),w=Math.abs(x1-x0)+1,h=Math.abs(y1-y0)+1;dotSnap();const c=mkc(w,h);c.getContext('2d').putImageData(dotG.getImageData(x,y,w,h),0,0);dotG.clearRect(x,y,w,h);DT.sel={x,y,w,h,cv:c};dotUI()}
function dotFill(x,y){const img=dotG.getImageData(0,0,DOTN,DOTN),a=new Uint32Array(img.data.buffer),t=a[y*DOTN+x],n=parseInt(DT.color.slice(1),16),v=(0xff000000|(n&255)<<16|(n&0xff00)|n>>16)>>>0;if(t===v)return;const q=[[x,y]];while(q.length){const [i,j]=q.pop();if(i<0||j<0||i>=DOTN||j>=DOTN||a[j*DOTN+i]!==t)continue;a[j*DOTN+i]=v;q.push([i+1,j],[i-1,j],[i,j+1],[i,j-1])}dotG.putImageData(img,0,0)}
const dotAt=(x,y)=>{if(x<0||y<0||x>=DOTN||y>=DOTN)return;if(DT.tool==='erase')dotG.clearRect(x,y,1,1);else px(dotG,x,y,1,1,DT.color)};
function dotColor(c){DT.color=c.toLowerCase();const a=$('dotCol'),h=$('dotHex');if(!a)return;a.value=DT.color;if(document.activeElement!==h)h.value=DT.color;h.classList.remove('bad');for(const b of document.querySelectorAll('.dotsw button'))b.setAttribute('aria-pressed',b.dataset.c===DT.color)}
function dotPick(x,y){const d=dotG.getImageData(x,y,1,1).data;if(!d[3])return;dotColor('#'+[0,1,2].map(i=>d[i].toString(16).padStart(2,'0')).join(''));if(DT.tool==='pick'){DT.tool='pen';dotUI()}}
function dotDraw(){const c=$('dotC');if(!c)return;const g=c.getContext('2d'),bg=DOTBG[DT.bg][1];g.imageSmoothingEnabled=false;g.clearRect(0,0,500,500);if(bg)px(g,0,0,500,500,bg);else for(let y=0;y<DOTN;y++)for(let x=0;x<DOTN;x++)px(g,x*10,y*10,10,10,(x+y)%2?'#0c1228':'#17224a');
  g.drawImage(dotCv,0,0,500,500);const box=(x,y,w,h,k)=>{g.save();g.setLineDash([6,4]);g.lineWidth=2;for(const [o,q] of k){g.lineDashOffset=o;g.strokeStyle=q;g.strokeRect(x*10+1,y*10+1,w*10-2,h*10-2)}g.restore()};
  g.fillStyle=DT.bg==='white'?'#00000014':'#ffffff14';for(let i=10;i<500;i+=10){g.fillRect(i,0,1,500);g.fillRect(0,i,500,1)}
  const s=DT.sel,d=DT.cd;if(DT.tool==='eye')for(const e of dotEyes())box(e.x,e.y,e.w,e.h,[[0,'#ff8fb0'],[5,'#3a1020']]);if(s){g.drawImage(s.cv,s.x*10,s.y*10,s.w*10,s.h*10);box(s.x,s.y,s.w,s.h,[[0,'#fff'],[5,'#000']])}if(d?.m==='new')box(Math.min(d.x0,d.x1),Math.min(d.y0,d.y1),Math.abs(d.x1-d.x0)+1,Math.abs(d.y1-d.y0)+1,[[0,'#ffd54a']])}
function dotUI(){const B=$('pB'),top=B.scrollTop,w=el('div','doted'),L=el('div','dotl'),T=el('div','dott'),c=el('canvas'),sec=(t,...k)=>{const d=el('div');if(t)d.append(el('small','',t));d.append(...k);T.append(d);return d},row=(...k)=>{const r=el('div','row');r.append(...k);return r},tog=(t,on_,fn)=>{const b=btn(t,fn);b.setAttribute('aria-pressed',!!on_);return b};
  $('pT').textContent='도트 찍기 · 50×50';c.id='dotC';c.width=c.height=500;c.setAttribute('aria-label','도트 찍는 판');
  L.append(c,row(...Object.entries(DOTBG).map(([k,[n,q]])=>{const b=tog(n,DT.bg===k,()=>{DT.bg=k;lsSet('byeolbam.dotbg',k);dotUI()}),i=el('i');i.style.background=q||'repeating-conic-gradient(#0c1228 0 25%,#2a3870 0 50%) 0 0/8px 8px';b.prepend(i);return b})));L.lastChild.className='row dotbg';
  sec('어디에서 시작할까요',row(...HSTY.flatMap((q,i)=>q.gone?[]:[tog(q.n,hstyOf(G.look)===i,()=>dotBase(i))])));
  const cut=row(btn('좌우반전',()=>dotFlip(1)),btn('상하반전',()=>dotFlip(0)),btn('놓기',()=>{dotDrop();dotUI()}));cut.hidden=!DT.sel;
  sec('도구',row(...[['pen','펜'],['erase','지우개'],['fill','채우기'],['pick','스포이드'],['cut','가위']].map(([k,n])=>tog(n,DT.tool===k,()=>{if(k!=='cut')dotDrop();DT.tool=k;DT.msg=k==='cut'?'드래그로 잘라내서 끌어 옮겨요. 화살표 키로 한 칸씩 움직이고, 바깥이나 놓기를 누르면 붙어요.':k==='pick'?'그림에서 쓰고 싶은 색을 눌러요. 다른 도구를 쓸 때도 오른쪽 클릭으로 색을 집을 수 있어요.':'';dotUI()}))),cut);
  const m=el('p','dotmsg',DT.msg);m.id='dotMsg';m.setAttribute('aria-live','polite');T.lastChild.append(m);
  const sw=el('div','dotsw');sw.append(...DOTPAL.map(k=>{const b=btn('',()=>{dotColor(k);if(DT.tool==='erase'||DT.tool==='pick'){DT.tool='pen';dotUI()}});b.style.background=k;b.dataset.c=k;b.setAttribute('aria-label',k);return b}));
  const col=el('input'),hex=el('input');col.type='color';col.id='dotCol';col.setAttribute('aria-label','색 고르기');col.oninput=()=>dotColor(col.value);hex.type='text';hex.id='dotHex';hex.maxLength=7;hex.placeholder='#6aa9f4';hex.spellcheck=false;hex.setAttribute('aria-label','컬러코드');
  hex.oninput=()=>{const v=hex.value.trim().replace(/^#?/,'');if(/^[0-9a-f]{6}$/i.test(v))dotColor('#'+v);else if(/^[0-9a-f]{3}$/i.test(v))dotColor('#'+[...v].map(q=>q+q).join(''));else hex.classList.add('bad')};hex.onblur=()=>dotColor(DT.color);const hx=el('div','dothex');hx.append(col,hex);sec('색 · 컬러코드',sw,hx);
  const un=btn('뒤로가기',dotUndo);un.disabled=!DT.undo.length;un.id='dotUndo';sec('',row(un,btn('원본으로',dotReset)));
  const eyeM=DT.eye[0]===2?2:DT.tool==='eye'||DT.eye[0]===1?1:0,ep=el('canvas','eyepv'),found=dotEyes().length;ep.width=ep.height=50;ep.id='dotEyeC';ep.setAttribute('aria-label','눈 깜빡임 미리보기');
  const er=row(ep,row(tog('자동',!eyeM,()=>{dotDrop();dotSnap();dotEye(0);if(DT.tool==='eye')DT.tool='pen';DT.msg='';dotUI()}),tog('직접 정하기',eyeM===1,()=>{dotDrop();DT.tool='eye';DT.msg='';dotUI()}),tog('안 깜빡이기',eyeM===2,()=>{dotDrop();dotSnap();dotEye(2);if(DT.tool==='eye')DT.tool='pen';DT.msg='';dotUI()})),el('p','dotmsg',DT.tool==='eye'?'그림에서 한쪽 눈을 네모로 드래그해 감싸고, 다른 쪽 눈도 똑같이 해 주세요.':eyeM===2?'눈을 뜬 채로 있어요.':found?'눈을 찾았어요. 게임에서 저절로 깜빡여요.':'눈을 못 찾았어요. ‘직접 정하기’를 눌러 눈 자리를 알려 주세요.'));er.className='row doteye';sec('눈 깜빡임',er);
  const f=el('input');f.type='file';f.accept='image/*';f.hidden=true;f.onchange=async()=>{const im=await fileImg(f.files[0]);if(!im||!draw)return;DT.sel=null;dotSnap();dotPut(im);DT.own=true;DT.eye=[];dotKeep();DT.msg='그림을 넣었어요. 이 위에 바로 찍을 수 있어요.';dotUI()};
  let arm=0;const rs=btn('기본으로 복구',()=>{if(!arm){arm=1;rs.textContent='한 번 더 누르면 복구돼요';return}dotBase()});sec('내 그림 파일 넣기 (50×50 투명 PNG)',row(btn('이미지 삽입',()=>f.click()),rs),f);
  const out_=el('img','dotout');out_.alt='저장할 캐릭터 그림';out_.hidden=true;const dl=btn('현재 이미지 다운로드 (50×50 투명 PNG)',async()=>{dotDrop();try{const d=await Promise.race([window.claude?.use?.('downloads'),wait(4000)]);if(!d)throw 0;await d.save({filename:'byeolbam-50x50.png',data:await new Promise(r=>dotCv.toBlob(r,'image/png'))});dotSay('저장했어요.')}catch{out_.src=dotCv.toDataURL();out_.hidden=false;dotSay('저장이 안 됐으면 아래 그림을 우클릭(폰은 길게 누르기)해서 저장해 주세요.')}});dl.style.width='100%';sec('',dl,out_);
  const nm=el('input');nm.type='text';nm.maxLength=12;nm.placeholder='세이브 이름';nm.setAttribute('aria-label','세이브 이름');const D=G.dots||=[],shot=n=>({n,a:dotCv.toDataURL(),l:{...G.look},w:DT.own?1:0,e:DT.eye}),sr=el('div','dotsave'),add_=btn('새로 저장',()=>{if(D.length>=DOTMAX){DT.msg=`세이브는 ${DOTMAX}개까지 만들 수 있어요. 안 쓰는 것을 지워 주세요.`;return dotUI()}dotDrop();const n=str(nm.value,12).trim()||`디자인 ${D.length+1}`;D.push(shot(n));save();DT.msg=`‘${n}’ 저장했어요.`;dotUI()});sr.append(nm,add_);
  const list=el('div','dotsaves');list.append(...D.map((s,i)=>{const d=el('div'),im=el('img'),t=el('div');im.alt='';im.src=s.a;let sure=0;const x=btn('삭제',()=>{if(!sure){sure=1;x.textContent='한 번 더';return}D.splice(i,1);save();DT.msg='삭제했어요.';dotUI()});
    t.append(el('b','',s.n),row(btn('불러오기',()=>{const q=new Image();q.onload=()=>{if(!draw)return;DT.sel=null;dotSnap();dotPut(q);const l=normLook(s.l),ok=!s.w&&owned(OUTFITS[l.o],l.o,'o')&&owned(HATS[l.t],l.t,'t')&&owned(SCARVES[l.n],l.n,'n');DT.own=!ok;DT.eye=Array.isArray(s.e)?s.e.map(Number).filter(Number.isInteger).slice(0,9):[];if(ok)G.look={...l,r:G.look.r};dotKeep();DT.msg=`‘${s.n}’ 불러왔어요.`;dotUI()};q.src=s.a}),btn('덮어쓰기',()=>{dotDrop();D[i]=shot(s.n);save();DT.msg='덮어썼어요.';dotUI()}),x));d.append(im,t);return d}));
  sec('세이브 파일. 지금 디자인을 이 캐릭터에 저장해 두어요',sr,list);
  T.append(btn('완료',()=>{dotEnd();$('pT').textContent=PT.studio;studioUI();renderUI()},'go'));
  w.append(L,T);B.replaceChildren(w);B.scrollTop=top;dotColor(DT.color);dotDraw();dotEyeUI();
  const cell=e=>{const b=c.getBoundingClientRect();return[Math.floor((e.clientX-b.left)/b.width*DOTN),Math.floor((e.clientY-b.top)/b.height*DOTN)]},cl=v=>clamp(v,0,DOTN-1),fin=()=>{un.disabled=!DT.undo.length};
  c.oncontextmenu=e=>{e.preventDefault();const [x,y]=cell(e);dotPick(cl(x),cl(y))};
  c.onpointerdown=e=>{if(e.button)return;const [x,y]=cell(e);if(x<0||y<0||x>=DOTN||y>=DOTN)return;e.preventDefault();const s=DT.sel;
    if(DT.tool==='pick')return dotPick(x,y);c.setPointerCapture(e.pointerId);
    if(DT.tool==='eye'){DT.cd={m:'new',eye:1,x0:x,y0:y,x1:x,y1:y};return dotDraw()}
    if(DT.tool==='cut'){if(s&&x>=s.x&&x<s.x+s.w&&y>=s.y&&y<s.y+s.h){DT.cd={m:'move',ox:x-s.x,oy:y-s.y};return}dotDrop();DT.cd={m:'new',x0:x,y0:y,x1:x,y1:y};return dotDraw()}
    dotSnap();if(DT.tool==='fill'){dotFill(x,y);dotKeep();fin();return dotDraw()}DT.stroke=[x,y];dotAt(x,y);dotDraw()};
  c.onpointermove=e=>{const d=DT.cd,[x,y]=cell(e);if(d){if(d.m==='move'){DT.sel.x=x-d.ox;DT.sel.y=y-d.oy}else{d.x1=cl(x);d.y1=cl(y)}return dotDraw()}const s=DT.stroke;if(!s)return;const n=Math.max(Math.abs(x-s[0]),Math.abs(y-s[1]),1);for(let i=1;i<=n;i++)dotAt(Math.round(s[0]+(x-s[0])*i/n),Math.round(s[1]+(y-s[1])*i/n));DT.stroke=[x,y];dotDraw()};
  c.onpointerup=c.onpointercancel=()=>{const d=DT.cd;if(d){DT.cd=null;return d.eye?dotEyeBox(d):d.m==='new'?dotLift(d):dotDraw()}if(DT.stroke){DT.stroke=null;dotKeep();fin()}}}
const dotSay=t=>{DT.msg=t;const m=$('dotMsg');if(m)m.textContent=t};
document.addEventListener('keydown',e=>{if(!draw||/^(text|)$/.test(e.target.type??'-')&&e.target.tagName==='INPUT')return;
  if((e.ctrlKey||e.metaKey)&&e.code==='KeyZ'){e.preventDefault();e.stopPropagation();return dotUndo()}
  const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(DT.sel&&(d||e.key==='Enter')){e.preventDefault();e.stopPropagation();if(d){DT.sel.x+=d[0];DT.sel.y+=d[1];dotDraw()}else{dotDrop();dotUI()}}},true);
/* 미리보기: 지금 도트가 게임에서처럼 깜빡인다 */
let dotEyeT=0;function dotEyeUI(){clearTimeout(dotEyeT);const c=$('dotEyeC');if(!draw||!c)return;const g=c.getContext('2d'),shut=!dotEyeUI.shut;dotEyeUI.shut=shut;g.clearRect(0,0,50,50);g.drawImage(shut?shutEyes(dotCv,dotCv,'0.0.0.0.0.0.0.0.0.0.'+DT.eye.join('.')):dotCv,0,0);dotEyeT=setTimeout(dotEyeUI,shut?260:1100)}
