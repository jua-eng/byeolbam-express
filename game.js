const $=id=>document.getElementById(id),R=n=>Math.random()*n|0,pick=a=>a[R(a.length)],clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
const btn=(text,fn,cls,off)=>{const b=el('button',cls,text);b.type='button';b.onclick=fn;if(off)b.disabled=true;return b};
/* 실수로 건네지 않게: 한 번 누르면 글자가 바뀌고, 3초 안에 한 번 더 눌러야 건넨다. 빠르게 두 번 누른 것은 한 번으로 친다.
   목록이 새로 그려져도 이어지고, 받는 친구가 바뀌면 처음부터 다시 묻는다 */
let sureK=null;const sureBtn=(text,key,fn)=>{const k=key+F?.pid,on=()=>sureK?.k===k&&Date.now()-sureK.at<3000,b=btn(text,()=>{if(!on()){sureK={k,at:Date.now()};show();return}if(Date.now()-sureK.at<350)return;sureK=null;show();fn()}),show=()=>{const q=on();b.textContent=q?'한 번 더!':text;b.classList.toggle('sure',q);if(q)setTimeout(show,3020-(Date.now()-sureK.at))};show();return b};
const uid=()=>Math.random().toString(36).slice(2,10);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const josa=(w,a,b)=>{const c=w.charCodeAt(w.length-1);return w+(c>=0xac00&&c<=0xd7a3?((c-0xac00)%28?a:b):b)};

/* ===== 저장 ===== */
const KEY='byeolbam.save',SESS='byeolbam.session';
const fresh=()=>({v:1,at:0,pid:uid(),name:'',info:'',look:{...DEFLOOK,h:R(3),o:1+R(5)},art:'',photo:'',warm:80,calm:80,pep:100,won:30,items:{seed_potato:1,seed_tea:1},farm:Array(12).fill(null),trn:{v:-1,dep:0},own:{o:[],t:[]},hits:0,pics:[],easel:['','',''],picOut:[],picGot:[],cam:0,req:{v:-9,i:[]},cd:{},
  alb:{post:{},star:{},song:{},dish:{},keep:{},event:{},fish:{},bug:{}},fr:{},claimed:[],out:[],picked:{v:0,ids:[]},evd:{},tut:1,seen:0,room:'sub',x:150,y:158,memo:'',bgm:true,tune:0});
/* 캐릭터는 한 명에 하나씩 따로 저장한다(돈, 가방, 옷, 앨범 모두). ME는 캐릭터 목록과 들렀던 서버 목록 */
const PUB='OPEN',PUBGONE='공개 서버는 이제 없어요. 친구 방에 들어가거나 새 방을 만들어 주세요.'; // 없앤 공개 서버의 방 코드. 2027-01-02부터 들어갈 수 없다(pub.js와 look.js는 쓰이지 않는다)
const NSK=window.SAVE_NS||'byeolbam.',CK=NSK+'c.',MEK=NSK+'me',CMAX=4; // SAVE_NS: 계정으로 로그인하면 계정마다 따로 쓰는 저장 자리
const lsGet=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const fill_=s=>{const f=fresh();return s&&s.v===1?{...f,...s,alb:{...f.alb,...s.alb},farm:[...(s.farm||[]),...f.farm].slice(0,12)}:null};
const ME={v:1,cur:'',ch:[],rooms:[],del:{},rdel:{}};let meDirty=false;const dirty=new Set();
const saveMe=()=>{if(window.SAVE_STOP)return;meDirty=true;lsSet(MEK,ME)};
const charOf=pid=>fill_(lsGet(CK+pid));
let G=(()=>{const m=lsGet(MEK);
  if(m&&m.v===1)Object.assign(ME,m);
  else if(!window.SAVE_NS){const s=fill_(lsGet(KEY));if(s){if(s.name){ME.ch=[s.pid];ME.cur=s.pid;lsSet(CK+s.pid,s);const q=localStorage.getItem('byeolbam.photos');if(q)try{localStorage.setItem('byeolbam.photos.'+s.pid,q);localStorage.removeItem('byeolbam.photos')}catch{}saveMe()}else return s}}
  return charOf(ME.cur)||ME.ch.map(charOf).find(Boolean)||fresh()})();
let on=false;
const chBusy=new Set(); // 다른 탭에서 타고 있는 내 캐릭터(tabs.js)
const save=()=>{if(window.SAVE_STOP||G.guest||G.draft||!on&&chBusy.has(G.pid))return;G.at=Date.now();G.x=P.x;G.y=P.y;if(!G.name&&!ME.ch.includes(G.pid))return;if(!ME.ch.includes(G.pid)||ME.cur!==G.pid){if(!ME.ch.includes(G.pid))ME.ch.push(G.pid);ME.cur=G.pid;saveMe()}dirty.add(G.pid);lsSet(CK+G.pid,G)};
/* 서버(방)마다 열차 위치가 다르다. 들어갈 때 그 서버의 것으로 갈아 끼운다 */
function worldTo(c){if(G.room==='st'&&!G.stAt)G.stAt=[G.wk||'',G.trn.v];const w=G.wr||={},k=G.wk||'';w[k]={trn:G.trn,picked:G.picked,req:G.req};const n=w[c]||{},f=fresh();G.wk=c;G.trn=n.trn||f.trn;G.picked=n.picked||f.picked;G.req=n.req||f.req}
function roomNote(c,o){let r=ME.rooms.find(q=>q.c===c);if(!r)ME.rooms.push(r={c,w:[]});r.at=Date.now();Object.assign(r,o);saveMe();return r}
/* 방 이름: 나중에 고친 쪽이 이긴다. 같이 있으면 바로, 아니면 저장소를 거쳐 친구에게도 간다 */
const roomOf=c=>ME.rooms.find(q=>q.c===c),roomName=c=>c===PUB?'공개 서버':roomOf(c)?.n||'';
function roomNamed(c,n,at){const r=roomOf(c);at=num(at,0,Date.now()+6e4);if(!r||!at||at<=(r.nt||0))return false;const was=r.n||'';r.n=str(n,12).trim();r.nt=at;saveMe();return was!==r.n}
function askName(title,val,ok,fn){const d=$('roomDlg');$('roomT').textContent=title;$('roomIn').value=val;$('roomOk').textContent=ok;d.onclose=()=>{if(d.returnValue==='ok')fn(str($('roomIn').value,12).trim())};d.returnValue='';d.showModal();$('roomIn').select()}
function renameRoom(c){askName(`방 ${c}의 이름 바꾸기`,roomName(c),'저장',n=>{if(!roomNamed(c,n,Date.now()))return;srvName(c);pushPresence(1);on?renderUI():roomsUI();if(on)toast(n?`방 이름을 ‘${n}’${/[0-9a-z]$/i.test(n)?'(으)로':josa(n,'으로','로').slice(n.length)} 바꿨어요`:'방 이름을 지웠어요')})}
function roomMet(pid,name){const r=code&&ME.rooms.find(q=>q.c===code);if(!r||!name||ME.ch.includes(pid))return;const was=JSON.stringify(r.w);r.w=[{pid,name},...(r.w||[]).filter(q=>q.pid!==pid&&q.name!==name)].slice(0,3);if(JSON.stringify(r.w)!==was)saveMe()}

/* ===== 물건, 요리, 작물 ===== */
const ITEMS={ticket:['반쪽 승차권','나머지 반쪽은 친구가 가지고 있다'],seed_potato:['감자 씨앗','온실칸 화분에 심는다'],seed_tomato:['토마토 씨앗','온실칸 화분에 심는다'],seed_straw:['딸기 씨앗','온실칸 화분에 심는다'],seed_tea:['찻잎 씨앗','온실칸 화분에 심는다'],
  potato:['감자','요리 재료'],tomato:['토마토','요리 재료'],straw:['딸기','요리 재료'],tea:['찻잎','요리 재료'],snow:['눈꽃 결정','눈꽃역에서 주운 재료'],honey:['꿀','등불역에서 얻은 재료'],salt:['바다 소금','바다역에서 주운 재료'],mushroom:['버섯','별숲역에서 딴 재료'],berry:['산딸기','별숲역에서 딴 재료'],
  cone:['솔방울','눈꽃역 기념품'],star:['종이별','등불역 기념품'],shell:['조개껍데기','바다역 기념품'],flower:['들꽃','별숲역 기념품'],sugar:['각설탕','단것은 힘이 된다'],dishx:['정체 모를 수프','뭔지 몰라도 따뜻하다'],
  carrot:['당근','눈 밑에서 자라 달다'],cabbage:['눈배추','요리 재료'],pumpkin:['호박','요리 재료'],melon:['수박','요리 재료'],corn:['옥수수','요리 재료'],blue:['블루베리','요리 재료'],lav:['라벤더','요리 재료'],
  smelt:['빙어','눈꽃마을 물고기'],trout:['송어','눈꽃마을 물고기'],carp:['잉어','등불마을 물고기'],goldfish:['등불 금붕어','등불마을 물고기. 요리하기엔 좀 아깝게 예쁘다'],mackerel:['고등어','바다마을 물고기'],octopus:['문어','바다마을 친구'],ayu:['은어','별숲마을 물고기'],starfish:['별물고기','별숲마을 물고기. 밤에 빛난다'],crab:['꽃게','바다마을 게. 집게를 조심하자'],boot:['장화 한 짝','누군가의 추억'],
  cocoa:['코코아','눈꽃마을 간식'],bung:['붕어빵','등불마을 간식'],lemon:['레모네이드','바다마을 간식'],skewer:['버섯 꼬치','별숲마을 간식'],milk:['바나나우유','목욕 뒤에 마신다'],cake:['조각 케이크','식당칸 카트의 케이크'],
  icef:['얼음꽃','눈꽃마을 특산품. 주민이 특별한 옷과 바꿔 준다'],wish:['꼬마 등불','등불마을 특산품. 주민이 특별한 옷과 바꿔 준다'],pearl:['무지개 진주','바다마을 특산품. 주민이 특별한 옷과 바꿔 준다'],jar:['별빛 병','손에 들면 주변이 은은하게 밝아진다'],stard:['별 조각','별숲마을 특산품. 주민이 특별한 옷과 바꿔 준다']};
const EAT={sugar:[0,4,25],cocoa:[30,10,5],bung:[25,12,10],lemon:[-5,20,25],skewer:[20,8,25],milk:[5,25,15],cake:[5,25,10]};
const RECIPES=[['따뜻한 홍차','tea',[15,20,0]],['꿀 홍차','honey,tea',[25,30,0]],['소금 감자구이','potato,salt',[30,5,30]],['버섯 감자 수프','mushroom,potato',[45,15,10]],['토마토 샐러드','salt,tomato',[5,15,35]],['산딸기 잼 토스트','berry,honey',[15,25,20]],['산딸기 차','berry,tea',[20,35,0]],['눈꽃 딸기 빙수','snow,straw',[-10,45,20]],['별숲 스튜','mushroom,salt,tomato',[50,20,30]],['등불 파르페','honey,snow,straw',[0,60,30]],
  ['당근 수프','carrot,potato',[40,10,20]],['눈배추 전골','cabbage,mushroom',[55,10,10]],['꿀 호박죽','honey,pumpkin',[45,30,5]],['빙어튀김','salt,smelt',[20,20,35]],['송어 스테이크','potato,trout',[35,15,35]],['잉어찜','cabbage,carp',[45,10,30]],['문어 구이','corn,octopus',[20,25,40]],['고등어 조림','mackerel,tomato',[40,10,35]],['수박 화채','honey,melon',[-10,55,25]],['블루베리 타르트','blue,honey',[5,50,20]],['라벤더 차','lav,tea',[20,50,0]],['은어 소금구이','ayu,salt',[30,15,35]],
  ['빙어 구이','smelt',[15,8,20]],['송어 구이','trout',[20,10,25]],['잉어 구이','carp',[20,8,25]],['금붕어 구이','goldfish',[15,5,25]],['고등어 구이','mackerel',[20,10,28]],['문어 통구이','octopus',[18,12,30]],['은어 구이','ayu',[18,10,25]],['별물고기 구이','starfish',[20,30,30]],['게 구이','crab',[20,15,30]],['모둠 생선구이','mackerel,smelt,trout',[30,25,40]],['게살 수프','crab,potato',[45,20,25]],['꽃게찜','crab,salt',[35,20,35]]];
const HONEY0=RECIPES.length;RECIPES.push(['꿀 바른 토스트','honey',[20,25,20]],['꿀 감자구이','honey,potato',[30,15,25]],['꿀 토마토 절임','honey,tomato',[5,25,20]],['꿀 딸기 토스트','honey,straw',[10,35,20]],['꿀 당근 구이','carrot,honey',[20,20,20]],['꿀 배추전','cabbage,honey',[30,15,20]],['꿀 버터 옥수수','corn,honey',[20,20,30]],['라벤더 꿀 토스트','honey,lav',[15,45,10]],['꿀 눈꽃 토스트','honey,snow',[-5,40,15]],['소금 꿀 토스트','honey,salt',[15,25,25]],['꿀 버섯 구이','honey,mushroom',[25,20,20]],['꿀 바른 빙어 구이','honey,smelt',[20,18,28]],['꿀 바른 송어 구이','honey,trout',[25,20,33]],['꿀 바른 잉어 구이','carp,honey',[25,18,33]],['꿀 바른 금붕어 구이','goldfish,honey',[20,18,30]],['꿀 바른 고등어 구이','honey,mackerel',[25,20,36]],['꿀 바른 문어 구이','honey,octopus',[23,22,38]],['꿀 바른 은어 구이','ayu,honey',[23,20,33]],['꿀 바른 별물고기 구이','honey,starfish',[25,40,38]],['꿀 바른 게 구이','crab,honey',[25,25,38]],['꿀 바른 모둠 생선구이','honey,mackerel,smelt',[35,35,45]],['꿀 바른 모둠 접시','carrot,honey,potato',[30,30,30]]);
const FISHES=['smelt','trout','carp','goldfish','mackerel','octopus','ayu','starfish','crab'];
RECIPES.forEach((r,i)=>ITEMS['dish'+i]=[r[0],'먹으면 '+[['온기',r[2][0]],['여유',r[2][1]],['기운',r[2][2]]].filter(q=>q[1]).map(q=>q[0]+(q[1]>0?' +':' ')+q[1]).join(', ')]);
const FOOD=['potato','tomato','straw','tea','carrot','cabbage','pumpkin','melon','corn','blue','lav','snow','honey','salt','mushroom','berry','smelt','trout','carp','mackerel','octopus','ayu','goldfish','starfish','crab'];
const isEat=k=>k.startsWith('dish')||!!EAT[k];
const CROPS={potato:[4,6],tomato:[3,5],straw:[5,8],tea:[2,3],carrot:[3,5],cabbage:[4,7],pumpkin:[6,10],melon:[7,12],corn:[5,8],blue:[4,7],lav:[3,6]}; // 분, 파는 값
const SEEDP={potato:5,tomato:4,straw:6,tea:2,carrot:4,cabbage:5,pumpkin:8,melon:9,corn:6,blue:5,lav:5};
for(const k in CROPS)ITEMS['seed_'+k]||=[ITEMS[k][0]+' 씨앗','온실칸 화분에 심는다'];
const PRICE={cone:4,star:4,shell:4,flower:4,snow:3,honey:3,salt:3,mushroom:3,berry:3,sugar:1,icef:3,wish:3,pearl:3,stard:3,smelt:5,trout:9,carp:7,goldfish:12,mackerel:7,octopus:12,crab:10,ayu:8,starfish:15,boot:1,jar:6};for(const k in CROPS)PRICE[k]=CROPS[k][1];RECIPES.forEach((q,i)=>PRICE['dish'+i]=q[1].includes(',')?14:Math.round((PRICE[q[1]]||4)*1.4));
const FORAGE=[['snow','cone'],['honey','star'],['salt','shell'],['mushroom','berry','flower']];
const EVENTS=[['눈사람','눈덩이를 굴린다','눈사람을 무너뜨린다','눈사람이 와르르 무너졌다.'],['풍등','풍등에 온기를 불어넣는다','하늘로 띄운다','풍등이 하늘로 올라갔다.'],['모래성','모래를 쌓는다','모래성을 부순다','모래성을 신나게 부쉈다!'],['별빛 병','별빛을 살며시 모은다','별빛을 풀어 준다','별빛 한꺼번에 날아올랐다.']];
const add=(k,n=1)=>{G.items[k]=(G.items[k]||0)+n;if(G.items[k]<=0)delete G.items[k];if((SPEC.includes(k)||FORAGE.flat().includes(k))&&n>0)G.alb.keep[k]=1;save()};
const feel=(w=0,c=0,p=0)=>{G.warm=clamp(G.warm+w,0,100);G.calm=clamp(G.calm+c,0,100);G.pep=clamp(G.pep+p,0,100)};

/* ===== 운행: G.trn = {v: 몇 번째 구간, dep: 출발한 시각}. 역에서는 누가 출발을 부탁할 때까지 선다. v=-1은 지하철 승강장 ===== */
const RIDE=210e3,ACC=12e3,PXS=70;
function line(now=Date.now()){
  const {v,dep}=G.trn,u=v<0?RIDE:clamp(now-dep,0,RIDE),N=STOPS.length,at=((v%N)+N)%N,k=STOPS[at],from=G.trn.f,a=ACC,total=RIDE-a;
  const d=u<a?u*u/2/a:u<RIDE-a?u-a/2:total-(RIDE-u)**2/2/a;
  return{v,u,k,sub:v<0,prev:v===0?-1:SCENES[from]&&from!==k?from:STOPS[(at+N-1)%N],moving:u<RIDE,left:RIDE-u,speed:u<a?u/a:u<RIDE-a?1:u<RIDE?(RIDE-u)/a:0,dist:(((v+1)%5000)*total+d)/1000*PXS};
}
const stName=(L=line())=>L.sub?'지하철 승강장':SCENES[L.k].st;
const mmss=ms=>{const s=Math.ceil(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};

/* ===== 소리 (WebAudio) ===== */
/* out: 전체(음표 버튼으로 끈다) → mus 배경음, sfx 효과음. 크기는 이 기기에 저장한다 */
const VOLK='byeolbam.vol',VOL={m:70,s:70,...lsGet(VOLK)};let ac=null,out=null,mus=null,sfx=null,bus=null,gest=false,beatAt=0,bar=0,clackAt=0,noiseB=null;
const TUNES=[['자장가 왈츠',[[0,4,7],[5,9,12],[7,11,14],[0,4,7]],720],['설원의 아침',[[9,12,16],[5,9,12],[0,4,7],[7,11,14]],860],['등불 산책',[[0,4,9],[2,5,9],[7,11,14],[4,7,12]],600]];
const hz=n=>261.63*2**(n/12),SCALE=[0,2,4,5,7,9,11,12];
const volSet=()=>{if(!ac)return;mus.gain.value=clamp(VOL.m,0,100)/70;sfx.gain.value=clamp(VOL.s,0,100)/70};
function audio(){if(ac||!gest)return ac;try{ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.gain.value=G.bgm?.5:0;out.connect(ac.destination);mus=ac.createGain();sfx=ac.createGain();mus.connect(out);sfx.connect(out);volSet();noiseB=ac.createBuffer(1,ac.sampleRate*.2,ac.sampleRate);const d=noiseB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**2}catch{ac=null}return ac}
function bell(f,at=0,v=.14,len=1.6){if(!audio()||!G.bgm)return;const n=ac.currentTime+at;for(const [m,q] of [[1,1],[2,.28],[4.02,.09]]){const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f*m;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v*q,n+.008);g.gain.exponentialRampToValueAtTime(.0001,n+len/m**.4);o.connect(g);g.connect(bus||sfx);o.start(n);o.stop(n+len+.1)}}
const chime=()=>[7,4,0].forEach((n,i)=>bell(hz(n+12),i*.3,.12)),ding=()=>{bell(hz(12),0,.1);bell(hz(16),.1,.1)};
function clack(v){if(!ac||!G.bgm)return;for(const at of [0,.13]){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noiseB;f.type='lowpass';f.frequency.value=260;g.gain.value=v;s.connect(f);f.connect(g);g.connect(sfx);s.start(ac.currentTime+at)}}
/* 첫 화면 곡 ‘밤의 승강장’: 단조 오르골. 여덟 마디 선율을 돌리고, 네 번째마다 선율을 쉰다. 0.3초 앞까지 미리 예약해서 박자가 흔들리지 않는다 */
const NIGHT=[[[-15,-8,-3,0,4,0,-3,-8],[[0,16],[4,14],[6,12]]],[[-19,-12,-7,-3,0,-3,-7,-12],[[0,9],[4,12],[6,14]]],[[-12,-5,0,4,7,4,0,-5],[[0,16],[4,19]]],[[-17,-10,-5,-1,2,-1,-5,-10],[[0,14],[4,11],[6,12]]],
  [[-10,-3,2,5,9,5,2,-3],[[0,17],[4,16],[6,14]]],[[-15,-8,-3,0,4,0,-3,-8],[[0,16],[4,12]]],[[-20,-13,-8,-4,2,-4,-8,-13],[[0,11],[3,8],[4,14],[6,11]]],[[-15,-8,-3,0,4,0,-3,-8],[[0,9]]]];
let nightI=0,nightAt=0;
function nightStep(){const n=ac.currentTime;if(nightAt<n)nightAt=n+.06;while(nightAt<n+.3){const at=nightAt-n,k=nightI%64,[arp,mel]=NIGHT[k>>3],s=k%8,pass=(nightI/64|0)%4;bell(hz(arp[s]),at,s?.03:.06,s?2:3.2);if(pass<3)for(const [q,m] of mel)if(q===s){bell(hz(m),at,.075,3);if(pass===2)bell(hz(m+12),at+.02,.02,2.4)}nightI++;nightAt+=.33}}
setInterval(()=>{if(!ac||!G.bgm||document.hidden)return;if(!on){if(ac.state==='running'){bus=mus;nightStep();bus=null}return}nightI=0;const n=ac.currentTime;
  const L=line();if(CARS[G.room]&&L.speed>.15&&n>clackAt){clack(.35*L.speed);clackAt=n+.95/Math.max(.35,L.speed)}
  if(panel?.t==='piano'||panel?.t==='rhy')return;
  if(n>beatAt){bus=mus;const [,ch,ms]=TUNES[G.tune%3],c=ch[(bar/3|0)%4],i=bar%3;bell(hz(c[0]-(i?0:12)+(i?c[i]-c[0]:0)),0,i?.035:.06,2.4);if(Math.random()<.45)bell(hz(pick(c)+12+(Math.random()<.2?12:0)),Math.random()<.4?ms/2000:0,.04,2.6);bar++;beatAt=n+ms/1000;bus=null}},90);
for(const e of ['pointerdown','keydown'])document.addEventListener(e,()=>{if(!gest){gest=true;audio()}ac?.resume?.()},true);
const bgmUI=()=>$('bgm').setAttribute('aria-pressed',G.bgm);
$('bgm').onclick=()=>{G.bgm=!G.bgm;if(out)out.gain.setTargetAtTime(G.bgm?.5:0,ac.currentTime,.1);bgmUI();save()};bgmUI();

/* ===== 친구 연결: 방 하나에 여섯까지 ===== */
let hub=null,hubP=null,room=null,artR=null,photoR=null,code='',joinedAt=0,F=null,Fpos=null,lastPres='',presT=0,mySay=null,myEmo=null,frArt='',frPhoto='';
const getHub=()=>hubP||=(async()=>{try{return hub=await window.claude?.use?.('room')||null}catch{return null}})();getHub();
const okArt=s=>typeof s==='string'&&s.length<4000&&/^data:image\/(png|jpeg);base64,[A-Za-z0-9+/=]+(#[sl](\d{1,2}_\d{1,2})?(\.-?\d{1,3}){5,18})?$/.test(s)?s:'';
/* 그림에는 그릴 때의 모습을 함께 적어 둔다. 지운 그림은 artOld에 남겨 되돌릴 수 있게 한다 */
if(G.art&&!G.art.includes('#'))G.art+='#'+lookCode(G.look).split('.').slice(0,6).join('.');
const artQ=()=>(G.art.split('#')[1]||'').split('.'),putQ=q=>{G.art=G.art.split('#')[0]+'#'+q.join('.')};
/* own: 밖에서 가져온 그림. 옷과 모자는 그림에 있는 그대로 두고, 고르면 그 위에 입힌다 */
const setArt=(u,own,eye)=>{if(G.art&&!u)G.artOld=G.art;if(!u)return G.art='';if(own){G.look.t=0;G.look.x=G.look.y=0}if(own)G.look.n=0;const q=[...lookCode(G.look).split('.'),0,normLook(G.look).n];if(own)q[4]=99;if(eye?.length)q.push(...eye);G.art=u+'#'+q.join('.')};
const wearing=(t,i)=>{if(t!=='o'||!G.art)return(G.look[t]||0)===i;const q=artQ();return G.look.o===i&&(q[8]==='1'||+q[4]===i)};
/* 모자의 처음 높이: 실크해트는 세 칸 위에 얹는다. 예전부터 쓰고 있었고 따로 옮기지 않았다면 한 번만 올려 준다(G.hs1) */
const hatY=i=>HATS[i]?.n==='실크해트'?-3:0;
function wear(t,i){if(t==='t'&&G.look.t!==i){G.look.x=0;G.look.y=hatY(i)}G.look[t]=i;if(t==='o'&&G.art){const q=artQ();q[8]=1;putQ(q)}}
function unwear(t){if(t!=='o'){G.look[t]=0;return}if(!G.art){G.look.o=1;return}const q=artQ();q[8]=0;putQ(q);G.look.o=+q[4]<OUTFITS.length?+q[4]:1}
/* 예전 저장: 그림이 밑그림과 많이 다르면 가져온 그림으로 보고, 사 둔 옷과 모자를 위에 입힌다 */
function fixArt(){if(!G.art||artQ().length>8)return;const a=artC.get(G.art.split('#')[0]);if(!a?.data)return;const q=artQ(),was=codeLook(q.join('.')),A=dataOf(paintLook(was));let n=0,m=0;for(let i=38*N*4;i<A.length;i+=4)if(bodyAt(i)){n++;if(Math.abs(a.data[i]-A[i])+Math.abs(a.data[i+1]-A[i+1])+Math.abs(a.data[i+2]-A[i+2])>12||!a.data[i+3])m++}
  const own=m>n*.4,on=G.look.o!==was.o||own&&OUTFITS[G.look.o]?.at!==undefined;putQ([...lookCode(own?{...was,t:0}:was).split('.').map((v,i)=>i===4&&own?99:v),on?1:0]);save();pushArt()}
let ready_=0;
globalThis.onArt=()=>{fixArt();last.me=last.you='';if(on)renderUI();else{pv();if(ready_)charsUI()}if(panel?.t==='studio'&&!draw)studioUI();if(panel?.t==='tailor')tailorUI()};
const num=(v,a,b,d=0)=>Number.isFinite(v)?clamp(v,a,b):d,str=(v,n)=>typeof v==='string'?v.replace(/[\u0000-\u001f]/g,' ').slice(0,n):'';
let newName='';
async function enterRoom(c,typed){
  const h=await Promise.race([getHub(),wait(15000)]);
  if(!h)throw Error('지금은 친구와 연결할 수 없는 화면이에요. '+(window.FIREBASE_CONFIG===undefined?'Claude에 로그인한 상태로 이 페이지를 열어 주세요.':'인터넷 연결을 확인하고 새로고침해 주세요.')+' 혼자 타기는 할 수 있어요.');
  const n='bb-'+c.toLowerCase();let r;
  try{r=lkMute(await h.join(n))}catch{throw Error('방에 들어가지 못했어요. 잠시 뒤에 다시 눌러 주세요.')}
  joinedAt=Date.now();await r.presence({on:1,t:joinedAt,pid:G.pid});await wait(1300);
  const others=r.peers().filter(q=>!q.sameTab&&q.kind==='viewer'&&q.presence?.on&&q.presence.pid!==G.pid);
  if(!G.guest&&new Set(others.map(q=>q.presence.pid)).size>=roomMax(c)){r.leave();throw Error(`이 방은 ${roomMax(c)}명이 모두 찼어요. 다른 탭에 열어 둔 게임이 있으면 닫고 다시 눌러 주세요.`)}
  room=r;code=c;lastPres='';offP=null;offs=[];GH.clear();palClear();worldTo(c);if(c!==PUB)roomNote(c,{who:G.pid});srvDead.delete(`rooms/${c}/p/${G.pid}`);if(newName)roomNamed(c,newName,Date.now());newName='';chatEnter();const s=await Promise.race([srvLoad(),wait(2500)]);save();setTimeout(()=>{if(typed&&s?.fresh&&code===c&&!F)toast('처음 열린 방이에요. 친구가 알려 준 코드가 맞는지 확인해 주세요')},1500);
  h.join(n+'.a').then(q=>{artR=lkMute(q);pushArt()}).catch(()=>{});h.join(n+'.p').then(q=>{photoR=lkMute(q);pushArt()}).catch(()=>{});h.join(n+'.g').then(q=>{picR=lkMute(q);pushPic()}).catch(()=>{});
}
function pushArt(){artR?.presence({a:G.art&&G.art.length<3900?G.art:null}).catch(()=>{});photoR?.presence({p:G.photo&&G.photo.length<3900?G.photo:null}).catch(()=>{})}
function leaveRoom(){for(const r of [room,artR,photoR,picR])r?.leave?.().catch?.(()=>{});room=artR=photoR=picR=null;crewClear();palClear();code=''}
const live=()=>F?.p; // 친구의 현재 상태
function readFriend(){
  const L=new Map();
  if(room)for(const z of room.peers()){const p=z.presence;if(z.sameTab||z.kind!=='viewer'||!p?.on||!p.pid||!p.name||p.pid===G.pid)continue;const o=L.get(p.pid);if(!o||num(p.t,0,9e15)>num(o.presence.t,0,9e15))L.set(p.pid,z)}
  for(const c of [...crew])if(!L.has(fOf(c).pid)){withF(c,()=>{log(isPub()?`${josa(F.name,'이','가')} 내렸다.`:`${josa(F.name,'이','가')} 잠시 자리를 비웠다. 캐릭터는 열차에 남아 있다.`);toast(`${josa(F.name,'이','가')} ${isPub()?'내렸어요':'자리를 비웠어요'}`);offMark();offStay()});crewDrop(c)}
  if(L.size>crew.length||[...L.values()].some(z=>!byPid(z.presence.pid)))L.forEach((z,p)=>{if(!byPid(p)&&crew.length<roomMax()-1)withF(crewAdd(),()=>meet(z))});
  for(const c of [...crew]){const z=L.get(fOf(c).pid);if(z&&fOf(c).raw!==z.presence)withF(c,()=>meet(z))}
}
function meet(q){
  const p=q.presence,first=!F||F.peer!==q.peer;
  F={raw:p,peer:q.peer,p,pid:str(p.pid,16),name:str(p.name,12)||'친구',info:str(p.info,24),look:normLook(p.look),room:pubRoom(p),x:num(p.x,0,960,100),y:num(p.y,60,900,160),f:p.f<0?-1:1,m:[0,1,2].map(i=>num(p.m?.[i],0,100,80)),act:str(p.act,10)};
  if(first)skew=1e15;skew=Math.min(skew,Date.now()-num(p.c,0,9e15,Date.now()));
  if(first){frArt=frPhoto='';roomMet(F.pid,F.name);log(`${josa(F.name,'이','가')} 탔다.`);toast(`${josa(F.name,'이','가')} 탔어요!`);ding()}
  onFriend(first);
}
function frExtra(){if(!F)return;const a=okArt(artR?.peers().find(q=>q.peer===F.peer)?.presence?.a),p=okArt(photoR?.peers().find(q=>q.peer===F.peer)?.presence?.p);if(a!==frArt||p!==frPhoto){frArt=a;frPhoto=p;last.you=''}}
let skew=0;
function trainSync(p){if(isPub())return;const t=p.tn;if(!Array.isArray(t)||!Number.isInteger(t[0])||t[0]<-1||t[0]>1e7)return;const dep=t[1]?Math.min(Date.now(),num(t[1],0,9e15)+skew):0,me=G.trn,f=SCENES[t[2]]?t[2]:undefined;if(t[0]>me.v||t[0]===me.v&&role()===1&&Math.abs(dep-me.dep)>5000){G.trn={v:t[0],dep,f};save()}}
let seenF=null;
function onFriend(first){
  const p=F.p,s=p.say;
  trainSync(p);if(Array.isArray(p.rn)&&p.rn[1]>(roomOf(code)?.nt||0)&&roomNamed(code,p.rn[0],p.rn[1])&&!first)toast(roomName(code)?`${josa(F.name,'이','가')} 방 이름을 ‘${roomName(code)}’로 정했어요`:`${josa(F.name,'이','가')} 방 이름을 지웠어요`);
  if(first){seenF.ball=str(p.sb?.id,12);seenF.ice=0;evFirst();seenF.say=num(s?.at,0,9e15);seenF.emo=num(p.emo?.at,0,9e15);seenF.act=F.act;seenF.room=F.room;seenF.note=num(p.pn?.q,0,1e9)}
  if(s&&num(s.at,0,9e15)>seenF.say&&str(s.t,100)){seenF.say=s.at;F.say={t:str(s.t,100),at:Date.now()};fsay=F.say;if(!s.a&&!AUTOT.includes(F.say.t)){logC('y',F.name,F.say.t,s.at);bell(hz(19),0,.045,.5);bell(hz(24),.08,.035,.7)}}
  const e=p.emo;if(e&&num(e.at,0,9e15)>seenF.emo){seenF.emo=e.at;fEmo={k:str(e.k,8),at:Date.now(),to:str(e.to,16)};emoFx(fEmo.k,false)}
  if(F.act!==seenF.act){seenF.act=F.act;const w={piano:'피아노 앞에 앉았어요. 이중주를 할 수 있어요',star:'망원경을 들여다보고 있어요',pot:'화덕에 불을 올렸어요',card:'카드 탁자에서 기다려요',gun:'폭죽 룰렛 탁자에서 기다려요',slot:'과일 게임기를 돌리고 있어요',rhy:'리듬 게임기 앞에 섰어요',wheel:'돌림판 앞에 섰어요',board:'놀이판 앞에 앉았어요',sit:tubeOf(F.p)===SWM?'바다에 풍덩 빠졌어요':tubeOf(F.p)?'오리 튜브에 올라탔어요':'자리에 앉았어요'}[F.act];if(w)toast(`${josa(F.name,'이','가')} ${w}`)}
  if(F.room!==seenF.room){seenF.room=F.room;if(F.room===G.room)log(`${josa(F.name,'이','가')} 이쪽으로 왔다.`)}
  // 선물 받기
  for(const g of Array.isArray(p.gv)?p.gv.slice(0,4):[]){const id=str(g?.id,12),k=str(g?.k,14);const w=wearItem(k);const won=wonOf(k),sp=spOf(k);if(!id||g.to&&g.to!==G.pid||!Object.hasOwn(ITEMS,k)&&!w&&!won&&!sp||G.claimed.includes(id))continue;G.claimed.push(id);G.claimed=G.claimed.slice(-60);gain(k);friendUp(2);const nm=won?`은화 ${won}닢`:w?w.q.n:sp?spName(sp):ITEMS[k][0];toast(`${josa(F.name,'이','가')} ${josa(nm,'을','를')} ${won?'보냈어요':'건넸어요'}`);log(`${F.name}에게 ${josa(nm,'을','를')} 받았다.${w?' 꾸미기에서 입어 보자.':''}`);ding();last.c2=''}
  const ak=Array.isArray(p.ak)?p.ak:[];if(G.out.some(g=>ak.includes(g.id))){G.out=G.out.filter(g=>!ak.includes(g.id));save()}
  if(p.pn&&num(p.pn.q,0,1e9)>seenF.note){seenF.note=p.pn.q;if(F.room===G.room)bell(hz(SCALE[num(p.pn.n,0,7)|0]+12),0,.13)}
  const sb=p.sb;if(sb&&str(sb.id,12)&&sb.id!==seenF.ball){seenF.ball=str(sb.id,12);if(F.room===G.room&&G.room==='st')balls.push({x0:F.x,y0:F.y,x1:num(sb.x,0,VW),y1:num(sb.y,0,640),t:Date.now(),d:num(sb.d,150,1500,500),who:F.name,by:F.pid})}
  {const h=p.hd;if(Array.isArray(h)&&typeof h[0]==='string'&&Object.hasOwn(ITEMS,h[0])){const n=num(h[1],0,3)|0;if(fHold?.k===h[0]&&fHold.n<=n){if(n>fHold.n)fHold={k:h[0],n,at:Date.now()}}else fHold={k:h[0],n,at:0}}else fHold=null}
  if(p.fz===G.pid&&!seenF.ice&&F.room===G.room){toast(`명중! ${josa(F.name,'이','가')} 꽁꽁 얼었어요`);ding();G.hits=(G.hits||0)+1;feel(0,4)}seenF.ice=p.fz?1:0;
  playFriend(p,first);for(const f of FRS)f(p,first);coSync();
}
/* 캐릭터가 저절로 하는 말. 말풍선으로만 나오고 기록에는 남지 않는다. ‘자동 대사 끄기’를 누르면 말풍선도 나오지 않는다 */
const AUTOT=['하아… 따숩다~','뜨끈뜨끈하다','노곤노곤…','여기서 살고 싶다'],emoText=(k,mute)=>mute&&k!=='wave'&&k!=='dance'&&k!=='cheer'&&k!=='cry'&&k!=='mad'&&k!=='laugh'?'':EMO[k]||'';
function autoSay(t){if(G.mute)return;mySay={t,at:Date.now(),a:1};pushPresence(1)}
let fsay=null,fEmo=null;const outLost=new Map(); // 받을 친구가 사라진 때
function refund(){const n=Date.now(),back=[];for(const g of G.out){if(!g.to&&crew.length)g.to=fOf(crew[0]).pid;if(byPid(g.to)){outLost.delete(g.id);continue}const t=outLost.get(g.id);if(!t)outLost.set(g.id,n);else if(n-t>15000)back.push(g)}
  if(!back.length)return;for(const g of back){gain(g.k);outLost.delete(g.id)}G.out=G.out.filter(g=>!back.includes(g));log('건네려던 물건이 가방으로 돌아왔다.');save()}
const friendPts=()=>F?G.fr[F.pid]||0:0;
function friendUp(n){if(!F)return;const a=friendPts(),b=Math.min(100,a+n);G.fr[F.pid]=b;for(const [q,t] of FRL)if(a<q&&b>=q){toast(`${josa(F.name,'과','와')} ‘${t}’ 사이가 됐어요`);ding()}save()}
const FRL=[[0,'낯선 승객'],[15,'길동무'],[40,'좋은 벗'],[80,'단짝']],frName=v=>FRL.filter(q=>v>=q[0]).pop()[1];
function pushPresence(now){
  if(!room||!on)return;const t=Date.now();if(!now&&t-presT<100)return;
  const v={on:1,t:joinedAt,pid:G.pid,name:G.name,info:G.info,look:normLook(G.look),r:G.room,x:P.mg?RIDES[P.mg.r].x:Math.round(P.x),y:P.mg?RIDES[P.mg.r].y:Math.round(P.y),f:P.mg?1:P.face,w:P.walk?1:0,st:P.sit?(P.sit.bath?2:1):0,lie:P.lie?P.lie.i:0,fi:fishSt(),fk:P.fish?.key||'',fz:iced()?P.iceBy||1:0,hw:warmed()?1:0,tn:[G.trn.v,G.trn.dep,G.trn.f??-1],rn:[roomName(code),roomOf(code)?.nt||0],sb:myBall,m:[G.warm,G.calm,G.pep].map(Math.round),tut:G.tut,mu:G.mute?1:0,tk:myTicket?1:0,
    act:panel?.act||(P.sit?'sit':''),say:mySay&&t-mySay.at<9000?mySay:null,emo:myEmo&&t-myEmo.at<5000?myEmo:null,gv:G.out.slice(0,4),ak:G.claimed.slice(-6),pk:G.picGot.slice(-4),cam:G.cam?1:0,co:camOn()?1:0,cp:duPub(),eo:evPub(),...playPub(),...prankPub(),...waterPub(),...Object.assign({},...PUBS.map(f=>f())),
    star:panel?.t==='star'?co.star:null,pn:panel?.t==='piano'?co.pn:null,pot:co.pot.it.length||co.pot.rdy||co.pot.done?co.pot:null,card:panel?.t==='card'?co.card:null,gun:panel?.t==='gun'?co.gun:null,rhy:panel?.t==='rhy'?co.rhy:null,hd:P.hold?[P.hold.k,P.hold.k==='dipper'?DIPMAX-P.hold.w:P.hold.n]:null,ev:co.ev};
  const s=JSON.stringify(v);if(s===lastPres)return;presT=t;lastPres=s;v.c=t;room.presence(v).catch(()=>{lastPres=''});
}
let myTicket=false;

/* ===== 기록, 알림, 대화 ===== */
const logs=[],chats=[];
function log(t){logs.unshift([null,null,t]);drawLog()}
function logC(c,n,t){chats.push([c,n,t,F&&c==='y'?cur?.col||'':'']);chatLog()}
function drawLog(){logs.length=Math.min(logs.length,60);$('log').replaceChildren(...logs.map(([c,n,t])=>{const li=el('li');if(c)li.append(el('b',c,n+' '));li.append(t);return li}))}
function toast(t){const d=el('div','',t);$('toasts').append(d);while($('toasts').children.length>3)$('toasts').firstChild.remove();setTimeout(()=>d.remove(),4200)}
const muteUI=()=>{$('muteBtn').textContent=G.mute?'자동 대사 켜기':'자동 대사 끄기';$('muteBtn').setAttribute('aria-pressed',!!G.mute)};
$('muteBtn').onclick=e=>{if(e.detail)$('muteBtn').blur();G.mute=G.mute?0:1;if(G.mute&&mySay?.a)mySay=null;muteUI();save();pushPresence(1);toast(G.mute?'이제 캐릭터가 스스로 말하지 않아요':'캐릭터가 다시 스스로 말해요')};
let typeT=0,talkDone=null;
function say(who,text,btns=[]){
  P.go=null;keys.clear();$('talk').hidden=false;$('talkWho').textContent=who;clearInterval(typeT);let i=0;const p=$('talkText');p.textContent='';
  typeT=setInterval(()=>{p.textContent=text.slice(0,++i);if(i>=text.length)clearInterval(typeT)},16);
  const L=btns.some(b=>!b[1])?btns:[...btns,[btns.length?'그만둔다':'닫기',null]];
  $('talkBtns').replaceChildren(...L.map(([t,fn],j)=>btn(t,()=>{clearInterval(typeT);$('talk').hidden=true;const d=talkDone;talkDone=null;fn&&fn();d&&d();renderUI()},!j&&fn?'go':'')));
  $('talkBtns').firstChild.focus({preventScroll:true});renderUI();
}
const closeTalk=()=>{if($('talk').hidden)return;const b=[...$('talkBtns').children].pop();b.click()};
const tell=(w,t,n)=>()=>{if(n)feel(0,n);say(w,t)};
const sayW=(w,t)=>new Promise(r=>{say(w,t,[['계속',null]]);talkDone=r});

/* ===== 세계 ===== */
const P={x:G.x,y:G.y,face:1,walk:false,sit:null,lie:null,go:null,fish:null,ice:0,hold:null,bal:[]};
const iced=()=>P.ice>Date.now(),warmed=()=>!P.sit?.bath&&(G.hot||0)>Date.now();
const ORDER=['casino','onsen','cabin','lounge','dining','green'],SUBW=720;
const roomW=r=>CARS[r]?.w||(r==='obs'?OXW:r==='st'?VW:SUBW),roomH=r=>r==='st'?vhOf(line().k):r==='sea'?SEAH:r==='obs'?OXH:RH,rname=r=>CARS[r]?.n||(r==='sea'?'바닷속':r==='obs'?'별빛 천문대':r==='sub'?'지하철 승강장':VIL[r[2]===':'?+r.slice(3):line().k].n);
const S={train:0,leds:false,busy:false,evDone:0};
const O=(t,n,d,x,y,w,h,e={})=>({t,n,d,x,y,w,h,...e});
const DEP=(x,y)=>O('depart','출발 버튼','누르면 기관실에 종이 울린다.',x,y,16,22,{act:'depart',wall:1,ready:()=>!line().moving});
const FIX={
  onsen:[O('basket','목욕 바구니','갈아입을 유카타와 수건이 개켜져 있다.',58,89,44,34,{act:'basket'}),O('fridge','우유 냉장고','유리병에 든 바나나우유가 가지런하다.',488,75,30,48,{act:'fridge'}),O('bath','노천 온천탕','창밖을 보며 몸을 담글 수 있다. 여섯이 들어가도 넉넉하다.',140,134,280,80,{act:'bath',full:1}),O('bucket','바가지와 의자','먼저 씻고 들어가는 게 예의다.',446,196,36,20,{act:'bucket'}),O('bucket','바가지와 의자','비누에서 유자 냄새가 난다.',80,200,36,20,{act:'bucket'}),DEP(262,66)],
  cabin:[O('bed','아래층 침대','빳빳하게 다린 시트에서 햇볕 냄새가 난다.',56,80,76,43,{act:'bed',c:'#2f4a86',i:1}),O('desk','편지 책상','초록 갓을 씌운 등과 쓰다 만 편지지.',140,87,46,36,{act:'desk'}),
    O('chair','창가 의자','벨벳이 몸에 맞게 꺼져 있다.',190,98,24,37,{act:'seat',f:1,sx:205,sy:134,ly:123,win:1}),O('smalltable','작은 탁자','등불 옆에 카메라가 놓여 있다. 한 사람에 한 대씩.',216,104,24,28,{soft:1,act:'cam'}),O('chair','창가 의자','맞은편 자리다.',242,98,24,37,{act:'seat',f:-1,sx:251,sy:134,ly:123,win:1}),
    O('wardrobe','옷장','문을 열면 갈아입을 옷이 걸려 있다.',376,61,38,62,{act:'wardrobe'}),O('bed','건너편 침대','베개 위에 초콜릿이 하나 놓여 있다.',428,80,76,43,{act:'bed',c:'#8b3a45',i:2}),O('door','승강구','밖으로 내리는 문.',508,40,24,78,{act:'exit',hatch:1,wall:1}),DEP(269,68),
    O('books','책 더미','누군가 읽다 만 책들.',70,204,26,18,{act:'books'}),O('cushion','푹신한 깔개','신발을 벗고 올라가는 자리.',210,204,84,26,{act:'seat',sx:232,sy:236,ly:222,two:272}),O('toytrain','장난감 기차','버튼을 누르면 남색 기차가 달린다.',400,200,60,28,{act:'toy'})],
  lounge:[O('sofa','긴 소파','둘이 앉기에 딱 좋은 길이다.',74,92,100,36,{act:'seat',sx:104,sy:132,ly:120,win:1,two:144}),O('piano','업라이트 피아노','건반이 여든다섯 개. 세 개가 모자란 만큼 다정한 소리가 난다.',238,75,72,59,{act:'piano'}),O('gramophone','축음기','나팔에서 먼지 냄새와 왈츠가 나온다.',326,76,34,48,{act:'gram'}),
    O('telescope','황동 망원경','렌즈에 별이 몇 개 묻어 있다.',392,82,32,46,{act:'star'}),O('sofa','긴 소파','쿠션 밑에서 누군가의 지난 여행이 만져진다.',466,92,100,36,{act:'seat',sx:496,sy:132,ly:120,win:1,two:536,c:'#3f6f8c'}),
    O('chair','탁자 의자','초록 융단 앞자리.',282,150,24,37,{act:'cardseat',f:1,sx:297,ly:175}),O('cardtable','카드 탁자','각설탕으로 내기하는 자리.',310,154,44,33,{act:'card'}),O('chair','탁자 의자','맞은편 자리.',358,150,24,37,{act:'cardseat',f:-1,sx:367,ly:175}),DEP(214,58),
    ...[0,1,2].map(i=>O('easel',`캔버스 ${i+1}`,'젖은 물감 냄새.',72+i*44,190,34,40,{act:'easel',i})),O('cushion','창 아래 깔개','엎드려서 풍경을 보는 자리.',470,196,84,26,{act:'seat',sx:492,sy:228,ly:214,win:1,two:532})],
  dining:[O('chair','식당칸 의자','냅킨이 백조 모양으로 접혀 있다.',50,98,24,37,{act:'seat',f:1,sx:65,sy:134,ly:123,win:1}),O('table','식탁','하얀 식탁보에 빵과 찻잔.',78,101,34,33,{act:'table'}),O('chair','식당칸 의자','맞은편 자리다.',116,98,24,37,{act:'seat',f:-1,sx:125,sy:134,ly:123,win:1}),
    O('samovar','사모바르','늘 뜨거운 물이 끓고 있다.',178,82,22,42,{act:'samovar'}),O('chair','식당칸 의자','창밖이 잘 보인다.',238,98,24,37,{act:'seat',f:1,sx:253,sy:134,ly:123,win:1}),O('table','식탁','설탕 그릇이 가득하다.',266,101,34,33,{act:'table'}),O('chair','식당칸 의자','맞은편 자리다.',304,98,24,37,{act:'seat',f:-1,sx:313,sy:134,ly:123,win:1}),
    O('stove','화덕','두 사람이 나란히 서면 꽉 차는 주방.',428,72,58,54,{act:'cook'}),O('catshop','고양이 매점','노란 고양이가 앞치마를 두르고 있다.',508,69,60,58,{act:'shop'}),DEP(592,56),
    O('chair','식당칸 의자','조용한 자리.',90,178,24,37,{act:'seat',f:1,sx:105,sy:214,ly:203}),O('table','식탁','꽃 한 송이가 꽂혀 있다.',118,181,34,33,{act:'table'}),O('chair','식당칸 의자','맞은편 자리다.',156,178,24,37,{act:'seat',f:-1,sx:165,sy:214,ly:203}),O('cart','케이크 카트','오늘의 케이크. 하나씩 가져가도 된다.',330,186,40,36,{act:'cart'}),
    O('chair','식당칸 의자','조용한 자리.',450,178,24,37,{act:'seat',f:1,sx:465,sy:214,ly:203}),O('table','식탁','촛불이 켜져 있다.',478,181,34,33,{act:'table'}),O('chair','식당칸 의자','맞은편 자리다.',516,178,24,37,{act:'seat',f:-1,sx:525,sy:214,ly:203})],
  green:[...Array.from({length:12},(_,i)=>O('planter',`화분 ${i+1}`,'흙이 포슬포슬하다. 내가 심은 것은 내 눈에만 보인다.',(i<6?34:210)+i%3*44,i%6<3?98:186,34,32,{act:'plant',i,stage:()=>stageOf(G.farm[i]),crop:()=>G.farm[i]?.k})),
    O('bench','온실 벤치','잎 사이로 풍경이 지나간다.',388,100,54,30,{act:'seat',sx:402,sy:134,ly:119,win:1,two:430}),DEP(485,62),O('hive','벌통','온실의 꿀벌들은 멀미를 하지 않는다.',380,188,28,34,{act:'hive'})],
};
function stageOf(f){if(!f)return-1;const k=(Date.now()-f.at)/(CROPS[f.k][0]*6e4);return k>=1?2:k>.45?1:0}
const stat={};const vObjs=k=>stat[k]||=villageObjs(k);
let spotC={v:null,a:[]};
function spots(){const L=line();if(spotC.v===L.v)return spotC.a;const q=rng((L.v+7)%99991),a=[],ob=vObjs(L.k);for(let i=0,n=0;i<12&&n<500;n++){const x=30+q()*900|0,y=150+q()*318|0;if(ob.some(o=>x>o.x-16&&x<o.x+o.w+4&&y>o.y-4&&y<o.y+o.h+16)||a.some(z=>Math.hypot(z.x-x,z.y-y)<50)||x<130&&y<200)continue;a.push({i,x,y,k:i<3?SPEC[L.k]:pick2(FORAGE[L.k],q())});i++}spotC={v:L.v,a};return a}
const pick2=(a,q)=>a[Math.min(a.length-1,q*a.length|0)];
/* 마을 곳곳의 만들기: 자리마다 둘의 손길 수를 더한다. GOAL번이면 완성, 한 번 더 하면 부서지거나 날아가고 다시 0부터 */
const GOAL=10,CYC=GOAL+1;
const mineEv=v=>co.ev&&co.ev.v===v?co.ev.n:null,evTot=i=>(mineEv(line().v)?.[i]||0)+evOthers(i);
const evAt=i=>Math.max(0,evTot(i))%CYC,evDoneN=i=>Math.floor((Math.max(0,evTot(i))+1)/CYC);
let evBase={v:null,d:[],c:[]};
const evFirst=()=>{evBase.v=null};
function objs(r=G.room){
  const L=line();let a;
  if(CARS[r])a=FIX[r].slice();
  else if(r==='sea')a=[...FIX.sea,...seaFishO()];
  else if(r==='obs')a=FIX.obs.slice();
  else if(r==='sub'){a=[O('newsstand','신문 가판대','신문 날짜가 전부 다르다.',560,176,52,46,{act:'news'}),O('bench','나무 벤치','반들반들하게 닳았다.',250,204,54,30,{act:'seat',sx:264,sy:240,ly:221,two:292}),O('bench','나무 벤치','누가 놓고 간 장갑이 한 짝.',400,204,54,30,{act:'seat',sx:414,sy:240,ly:221,two:442}),O('sign','승강장 표지','‘지하 특급 승강장’. 노선도에는 없는 이름이다.',236,13,120,20,{text:'지하 특급 승강장',wall:1,hang:1,act:'subsign'}),O('bench','나무 벤치','방금까지 여기서 졸고 있었다.',120,120,54,30,{act:'subbench'}),O('lamp','가스등','지하철역에 가스등이라니.',70,84,15,67,{soft:1}),O('lamp','가스등','불꽃이 조용히 흔들린다.',430,84,15,67,{soft:1}),O('machine','승차권 기계','‘오늘은 이미 발권되었습니다.’',470,98,28,50,{act:'machine'}),
      O('npc','차장','남색 제복에 금단추. 회중시계를 보고 있다.',330,108,30,50,{act:'conductor',soft:1})];
    if((S.train&&Date.now()-S.train>4200)||!G.tut)a.push(O('door','특급 열차 승강구','금빛 손잡이가 달린 문이 열려 있다.',74,54,24,76,{act:'board',wall:1}))}
  else{a=[O('door','특급 열차','돌아갈 침대칸.',74,54,24,76,{act:'reboard',wall:1}),O('sign',SCENES[L.k].st,'역 이름이 금박으로 적혀 있다.',520,86,84,46,{text:SCENES[L.k].st,act:'stsign'}),O('bench','역 벤치','둘이 앉으면 남는 자리가 없다.',420,112,54,30,{act:'seat',sx:434,sy:150,ly:130,win:1,two:460}),O('lamp','역 등불','따뜻한 불빛.',392,80,15,67,{soft:1}),O('lamp','역 등불','벌레 대신 별이 모인다.',640,80,15,67,{soft:1}),...vObjs(L.k)];
    if(G.picked.v!==L.v)G.picked={v:L.v,ids:[]};
    for(const s of spots())if(!G.picked.ids.includes(s.i))a.push(O('spark',ITEMS[s.k][0],'반짝이는 것이 있다.',s.x,s.y-7,13,14,{act:'pick',k:s.k,i:s.i,soft:1,c:SPEC.includes(s.k)?'#ffb0dc':''}))}
  if(r==='dining')a.push(waiterObj());for(const q of ghosts())if(q.room===r&&!['lie','carried','pit'].includes(q.st)&&!igHid(q))a.push(O('ghost',q.o.name,q.o.npc?q.o.info||'함께 여행하는 친구 캐릭터.':'지금은 접속해 있지 않다. 열차 안에서 느긋하게 지내는 중.',q.x-13,q.y-42,26,42,{act:'ghost',soft:1,gh:q}));
  eachF(c=>{if(F.room===r&&Fpos&&!Array.isArray(F.p.rd)&&P.rid?.by!==F.pid&&!fPit()&&!igHidF())a.push(O('friend',F.name,F.info||'같은 열차를 탄 친구.',Fpos.x-13,Fpos.y-42,26,42,{act:'friend',soft:1,c}))});
  return a;
}
let OB=[];
function solid(x,y){if(G.room==='sea')return x<14||x>SUBW-14||y<62||y>SEAH-26;const W=roomW(G.room),car=!!CARS[G.room];if(x<8||x>W-8||y<(car?127:G.room==='obs'?OXY:134)||y>roomH(G.room)-9)return true;
  return OB.some(o=>!o.soft&&!o.wall&&!(o.t==='water'&&onPier(x,y))&&x>o.x-5&&x<o.x+o.w+5&&y>(o.full?o.y-3:o.y+o.h-(o.dep||9))&&y<o.y+o.h+4)}

/* ===== 할 수 있는 일 ===== */
const LOOKOUT=[['눈 위에 작은 발자국이 선로와 나란히 이어진다.','산꼭대기부터 천천히 분홍빛이 된다.'],['창문마다 저녁을 먹는 사람들이 보인다. 누군가 손을 흔든다.','등불 하나가 꺼지고, 옆집에 하나가 켜진다.'],['해가 바다에 닿을 듯 말 듯 한참을 머문다.','돛단배가 열차와 나란히 달리려다 웃으며 뒤처진다.'],['별빛과 별이 섞여서 어느 쪽이 하늘인지 모르겠다.','나무 사이로 별똥별이 하나 지나갔다.']];
const DREAM=['고래가 열차를 등에 태우고 구름 위를 헤엄치는 꿈을 꿨다.','어릴 때 살던 골목에서 누가 저녁 먹으라고 부르는 꿈을 꿨다.','눈밭에 누워 별을 세다가 백까지 세기 전에 깼다.','창밖 풍경이 책장처럼 넘어가는 꿈을 꿨다.'];
/* 침대: 누워 있는 동안 기운이 빨리 찬다. 먼저 누운 사람이 있으면 낑겨 눕는다 */
const bedCrew=i=>crew.filter(c=>{const f=fOf(c);return f.room===G.room&&f.p.lie===i}),bedMate=i=>bedCrew(i).map(c=>fOf(c).name).join('·')||ghosts().find(q=>q.room===G.room&&q.st==='lie'&&q.bed===i)?.o.name||'';
const canRise=()=>on&&P.lie&&!panel&&!S.busy&&$('talk').hidden&&!document.querySelector('dialog[open]')&&Date.now()-P.lieAt>250;
function getUp(){if(!P.lie)return;const long=Date.now()-P.lieAt>6000;P.lie=null;P.y=134;P.go=null;log(long?pick(DREAM):'이불을 걷고 일어났다.');save();pushPresence(1);renderUI()}
const ACT={
  bed:o=>[[bedMate(o.i)?`${bedMate(o.i)} 옆에 낑겨 눕는다`:'눕는다',()=>{const m=bedMate(o.i),B=bedCrew(o.i);if(B.length>1)return say(o.n,`${josa(m,'이','가')} 벌써 낑겨 누워 있다. 셋은 무리다.`);P.hold=null;P.lie=o;P.lieAt=Date.now();P.x=o.x+38;P.y=134;log(m?`${m} 옆에 비집고 누웠다. 좁다!`:'이불을 덮고 누웠다. 움직이면 일어난다.');if(B[0])withF(B[0],()=>friendUp(1));pushPresence(1);renderUI()}],['베개를 두드린다',tell(o.n,'폭신하다. 깃털이 하나 떠올랐다가 천천히 내려앉는다.',3)]],
  desk:o=>[['편지를 읽는다',tell('쓰다 만 편지','“도착하면 연락할게, 라고 쓰려다가 그만둔다. 이 열차는 도착하는 것보다 가는 게 좋으니까.”',4)],['메모를 쓴다',()=>{noteTab='memo';noteUI(1);$('memo')?.focus()}]],
  seat:o=>[['앉는다',()=>sit(o)],['살펴본다',tell(o.n,o.d,1)]],
  wardrobe:o=>[['옷을 갈아입는다',()=>open_('studio')],['살펴본다',tell(o.n,o.d)]],
  exit:o=>{const L=line();return L.moving?[['창으로 내다본다',tell(o.n,`달리는 중에는 열리지 않는다. ${stName(L)}까지 ${mmss(L.left)} 남았다.`)]]:[[`${stName(L)}에 내린다`,()=>{go(L.sub?'sub':'st',88,142);log(`${stName(L)}에 내렸다. 열차는 우리가 부탁할 때까지 기다린다.`)}],['기적 소리를 듣는다',tell(o.n,'부우. 급할 것 없다는 소리다.',2)]]},
  depart:o=>{const L=line();return L.moving?[['살펴본다',tell(o.n,`이미 달리는 중이다. ${stName(L)}까지 ${mmss(L.left)} 남았다.`)]]:[['버튼을 누른다',askDepart],['살펴본다',tell(o.n,'놋쇠 판에 ‘출발을 부탁하실 때 누르세요’라고 새겨져 있다.')]]},
  bath:()=>[['온천에 들어간다',bathe],['손을 담가 본다',tell('노천 온천탕','딱 좋게 뜨겁다. 물에서 유자 냄새가 난다. (온기 +5)')]],
  basket:()=>[['유카타와 수건을 고른다',()=>{tailorAt=4;open_('tailor')}],['살펴본다',tell('목욕 바구니','햇볕에 말린 수건 냄새가 난다.',2)]],
  fridge:o=>[['바나나우유를 산다 (4닢)',()=>{if(G.won<4)return say(o.n,'은화가 모자란다.');G.won-=4;add('milk');say(o.n,'차가운 병을 꺼냈다. 허리에 손을 얹고 마시는 게 정석이다.')}],['살펴본다',tell(o.n,o.d)]],
  bucket:o=>[['물을 끼얹는다',()=>{feel(6,6);puff(P.x,P.y-30,'#a9e0e4',14);say(o.n,'촤아. 하루가 씻겨 내려간다.')}]],
  books:o=>[['한 권 읽는다',tell(o.n,pick(['“별을 세는 법. 첫째, 끝까지 세려고 하지 않는다.”','“기차에서 만난 사람과는 이름보다 먼저 간식을 나눈다.”','요리책이다. ‘물고기는 채소와 함께. 단것은 꿀과 함께.’라는 줄에 밑줄이 그어져 있다.','“온천에서는 시계를 풀 것. 우유는 반드시 마실 것.”']),4)]],
  toy:o=>[['버튼을 누른다',()=>{bell(hz(19),0,.08);bell(hz(16),.2,.08);say(o.n,'칙칙폭폭. 작은 기차가 작은 산을 한 바퀴 돌아 제자리로 왔다.');feel(0,5)}]],
  easel:o=>[['이어서 그린다',()=>{feel(0,10);say(o.n,`${line().sub?'타일 벽':SCENES[line().k].n}을 한 획씩 옮겼다. 어제의 풍경 위에 오늘의 풍경이 겹친다. (여유 +10)`)}],['살펴본다',tell(o.n,o.d)]],
  cart:o=>[['케이크를 한 조각 가져간다',()=>cool('cake',180,()=>{add('cake');say(o.n,'조각 케이크를 접시에 담았다.')},'방금 가져왔다. 조금 있다가 또 오자.',o.n)],['냄새를 맡는다',tell(o.n,'버터와 딸기.',3)]],
  hive:o=>[['꿀을 조금 얻는다',()=>cool('hive',180,()=>{add('honey');say(o.n,'벌들이 비켜 주었다. 꿀을 한 병 얻었다.')},'벌들이 다시 채우는 중이다. 조금 기다리자.',o.n)],['귀를 기울인다',tell(o.n,'붕붕. 기차 소리와 박자가 맞는다.',3)]],
  news:o=>[['한 부 읽는다',tell(o.n,pick(['1883년 10월 4일. ‘특급 열차, 첫 운행. 승객 전원 창가를 원해’','내일 신문이다. ‘승객 두 명, 풍등 여섯 개를 모두 띄우다’','‘눈꽃마을 눈싸움 대회 무승부. 양측 모두 코코아로 화해’','날씨란에 ‘가는 곳마다 다름’이라고만 적혀 있다.']),2)]],
  snow:()=>[['눈덩이를 뭉친다',()=>{G.snow=Math.min(20,(G.snow||0)+3);bell(hz(24),0,.04,.4);puff(P.x,P.y-6,'#ffffff',5);renderUI()}]],
  fire:o=>[['불을 쬔다',()=>{feel(20,6);say(o.n,'손바닥을 뒤집어 가며 쬐었다. (온기 +20)')}],['장작을 넣는다',tell(o.n,'불티가 별처럼 올라간다.',4)]],
  vshop:o=>[['물건을 산다',()=>{shopTab='buy';open_('vshop')}],['가진 물건을 판다',()=>{shopTab='sell';open_('vshop')}],['말을 건다',tell(o.n,`“${VIL[line().k].seeds.map(k=>ITEMS[k][0]).join(', ')} 씨앗은 우리 마을에서만 팔아요. 온실칸 화분에 심어 보세요.”`,2)]],
  tailor:()=>[['옷을 구경한다',()=>{tailorAt=line().k===4?6:line().k;open_('tailor')}],['창문을 들여다본다',tell(VIL[line().k].tailor,'마네킹이 이 마을 옷을 입고 서 있다.')]],
  house:o=>[['문을 두드린다',tell(o.n,pick(['“들어와요, 라고 하고 싶은데 지금 빵이 부풀고 있어요.” 달콤한 냄새가 난다.','안에서 웃음소리가 난다. 누군가 손을 흔들어 주었다.','“여행 중이시군요. 기차 소리가 나면 오늘도 하루가 갔구나 해요.”','고양이가 창가에서 이쪽을 보다가 눈을 천천히 감았다.']),3)]],
  folk:o=>folkMenu(o),
  piano:o=>[['뚜껑을 열고 앉는다',()=>open_('piano')],['살펴본다',tell(o.n,o.d)]],
  gram:o=>TUNES.map(([n],i)=>[(G.tune%3===i?'듣는 중: ':'')+n,()=>{G.tune=i;bar=0;log(`축음기에 ‘${n}’ 판을 올렸다.`);feel(0,3);save()}]),
  star:o=>[['별자리를 찾는다',()=>open_('star')],['살펴본다',tell(o.n,o.d)]],
  card:o=>[['인디언 포커를 한다',()=>open_('card')],['카드를 세어 본다',tell(o.n,'쉰두 장. 다시 세도 쉰두 장. 마음이 놓인다.',2)]],cardseat:o=>[['앉아서 카드를 한다',()=>{const taken=someF(()=>here()&&live().st&&Math.abs(F.x-o.sx)<8);open_('card');if(!taken){P.sit={o:o.n,at:Date.now(),room:G.room,back:194};P.x=o.sx;P.y=o.ly;P.face=o.f}}],['살펴본다',tell(o.n,o.d)]],
  table:o=>[['각설탕을 하나 챙긴다',()=>{if(Date.now()-(G.sug||0)<12e4)return say(o.n,'주머니가 아직 달다. 조금 있다가 또 챙기자.');G.sug=Date.now();add('sugar');say(o.n,'각설탕 하나를 냅킨에 싸서 챙겼다.')}],['살펴본다',tell(o.n,o.d)]],
  samovar:o=>[['뜨거운 물을 마신다',()=>{feel(12,3,0);say(o.n,'찻잔을 두 손으로 감쌌다. 손끝부터 풀린다. (온기 +12)');save()}],['찻잎이 있으면 화덕으로',tell(o.n,'찻잎은 옆의 화덕에서 우릴 수 있다. 꿀이 있으면 더 좋다.')]],
  cook:o=>[['요리한다',()=>open_('pot')],['불을 쬔다',()=>{feel(10,4);say(o.n,'장작이 타닥거린다. 볼이 따끈하다. (온기 +10)')}]],
  shop:o=>[['물건을 본다',()=>open_('shop')],['장식을 산다',()=>{tailorAt=5;open_('tailor')}],['말을 건다',tell('고양이 매점',pick(['어서 오라냥. 둘이 왔으면 둘 다 단골이다냥.','씨앗은 온실칸 화분에 심는 거다냥. 물을 주면 더 빨리 자란다냥.','역에서 주운 것도 산다냥. 솔방울이 요즘 인기다냥.','서두르는 손님은 못 봤다냥. 이 열차는 원래 그렇다냥.']),2)],['쓰다듬는다',tell('고양이 매점','골골골. 앞치마 주머니에서 각설탕 냄새가 난다.',6)]],
  plant:o=>{const f=G.farm[o.i];if(!f){const s=Object.keys(CROPS).filter(k=>G.items['seed_'+k]);return s.length?s.map(k=>[`${ITEMS['seed_'+k][0]}을 심는다`,()=>{add('seed_'+k,-1);G.farm[o.i]={k,at:Date.now(),w:0};log(`${o.n}에 ${josa(ITEMS[k][0],'을','를')} 심었다. ${CROPS[k][0]}분이면 다 자란다.`);feel(0,3);save()}]):[['흙을 만져 본다',tell(o.n,'비어 있다. 식당칸 고양이가 씨앗을 판다.')]]}
    if(stageOf(f)===2)return[['거둔다',()=>{const n=2+(f.w?1:0);G.farm[o.i]=null;add(f.k,n);log(`${ITEMS[f.k][0]} ${n}개를 거뒀다.`);feel(0,5);ding()}]];
    return[['물을 준다',()=>{if(f.w)return say(o.n,'흙이 이미 촉촉하다.');f.w=1;f.at-=CROPS[f.k][0]*6e4*.2;save();say(o.n,'물을 줬다. 잎이 조금 고개를 들었다. 더 빨리 자란다.')}],['들여다본다',tell(o.n,`${ITEMS[f.k][0]}. 다 자라려면 ${mmss(Math.max(0,f.at+CROPS[f.k][0]*6e4-Date.now()))} 남았다.`)]]},
  reboard:o=>[['열차에 오른다',()=>{go('cabin',520,136);log('열차에 올랐다. 칸마다 벽에 출발 버튼이 있다.')}],['차체를 만져 본다',tell(o.n,'래커를 여러 번 칠한 남색. 얼굴이 비칠 만큼 매끈하다.',2)]],
  stsign:o=>[['읽는다',tell(o.n,`${VIL[line().k].n}. 다음 역은 ${SCENES[nextStop(line().k)].st}. 열차는 손님이 부탁할 때 떠난다.`)]],
  pick:o=>[['줍는다',()=>{G.picked.ids.push(o.i);add(o.k);log(`${josa(ITEMS[o.k][0],'을','를')} 주웠다.`);bell(hz(19),0,.08)}]],
  event:o=>{const [,t,x]=EVENTS[o.e],n=evName(o.i),q=evAt(o.i);return q>=GOAL?[...(o.e===3?[jarGot(o.i)?['이 병은 이미 챙겼다',tell(n,'한 병에서 한 병씩만 챙길 수 있다. 다른 병도 채워 보자.')]:['병을 하나 챙긴다',()=>jarTake(o)]]:[]),[x,()=>evTap(o)],['바라본다',tell(n,someF(()=>F.room==='st')?'함께 만들었다. 꽤 그럴듯하다.':'다 만들었다. 꽤 그럴듯하다.',3)]]:[[`${t} (${q} / ${GOAL})`,()=>evTap(o)]]},
  friend:o=>withF(o?.c||foc,()=>[[`${josa(F.name,'을','를')} 업는다`,()=>pickUp()],...(beeOn(G.look)?[['엉덩이 침으로 콕 찌른다',()=>sting()]]:[]),...(G.snow&&G.room==='st'?[['눈덩이를 던진다',()=>throwBall(o)]]:[]),['선물을 고른다',giftMenu]]).map(([t,fn])=>[t,()=>{setFocus(o?.c);fn()}]),
  subsign:o=>[['읽는다',tell(o.n,'‘특급. 두 분이 표 한 장.’ 그 아래 작은 글씨로 ‘서두르지 마세요’.')]],subbench:o=>[['살펴본다',tell(o.n,o.d)]],
  machine:o=>[['버튼을 누른다',tell(o.n,G.items.ticket?'‘오늘은 이미 발권되었습니다.’ 손에 든 반쪽 표를 말하는 모양이다.':o.d)]],
  conductor:()=>conductor(),
  board:o=>!G.tut?[['열차에 오른다',()=>go('cabin',520,136)]]:[['열차에 오른다',boardTrain],['들여다본다',tell(o.n,'안쪽에서 따뜻한 불빛과 왈츠 소리가 새어 나온다.')]],
};
function menuFor(o){return shvMenu(o,snwMenu(o,npcMenu(o,ACT[o.act]?.(o)||[['살펴본다',tell(o.n,o.d)]])))}
function interact(o){if(!playable())return;P.go=null;if(o.act==='pit'&&shvOn()&&pitSea())return dig(o.i);const m=menuFor(o);if(P.carry&&!P.carry.th&&(o.act!=='seat'&&lapSpot(o)||o.act==='bed')||shvOf(o)||o.act==='pit'&&!pitSea()&&(P.carry||!pitWho(o.i)?.hide&&pitWho(o.i)?.n<PITG)||snwOf(o)>0&&snwOf(o)<SNFULL&&!P.carry||o.act==='bath'||o.act==='sfish'||o.act==='kelp'||o.act==='urchin'||o.act==='shore'||o.act==='toss'||o.act==='seain'||o.act==='pick'||o.act==='snow'||o.act==='event'&&evAt(o.i)<GOAL)return m[0][1]();if(o.act==='depart'&&!line().moving)return askDepart();say(o.n,o.d||'무엇을 할까?',m)}
function cool(k,sec,fn,no,who){if(Date.now()-(G.cd[k]||0)<sec*1000)return say(who,no);G.cd[k]=Date.now();fn();save()}
/* 출발: 접속한 사람이 모두 열차에 타야 한다 */
const offCrew=()=>crew.filter(c=>!CARS[fOf(c).room]);
/* 그대로 두면 다음 역으로, 가고 싶은 역을 고르면 사이의 역을 지나쳐 바로 간다 */
function askDepart(){const L=line(),nk=L.sub?STOPS[0]:nextStop(L.k),nx=SCENES[nk].st;if(L.moving)return;
  const O_=offCrew();if(O_.length)return say('출발 버튼',`${josa(O_.map(c=>fOf(c).name).join(', '),'이','가')} 아직 ${rname(fOf(O_[0]).room)}에 있다. ${crew.length>1?'모두':'둘 다'} 타야 출발할 수 있다.`,[['얼른 타라고 부른다',()=>{mySay={t:'출발하자! 열차로 와~',at:Date.now()};logC('m',G.name,mySay.t,mySay.at);pushPresence(1)}],['기다린다',null]]);
  say('출발 버튼',`어디로 출발해 달라고 부탁할까?\n차례대로 가면 다음은 ${nx}이다. 다른 역을 고르면 사이의 역은 지나쳐서 바로 간다.${code&&!F?offP?` ${josa(offP.name,'은','는')} 열차 안에서 함께 간다.`:' 친구가 나중에 접속하면 같은 역에서 만난다.':''}`,[[`다음 역으로 · ${nx}`,()=>depart()],...(L.sub?[]:STOPS.filter(k=>k!==nk&&k!==L.k).map((_,i)=>STOPS[(STOPS.indexOf(L.k)+2+i)%STOPS.length]).map(k=>[`${SCENES[k].st}으로 바로 간다`,()=>depart(k)])),['조금 더 있는다',null]])}
function depart(to){const L=line(),n=STOPS.length,d=L.sub||!STOPS.includes(to)?1:(STOPS.indexOf(to)-STOPS.indexOf(L.k)+n)%n||1;if(L.moving||offCrew().length)return askDepart();G.trn={v:G.trn.v+d,dep:Date.now(),f:L.sub?undefined:L.k};chime();save();pushPresence(1);srvSave();renderUI()}
/* 온천 */
function bathe(){const xs=[176,216,256,304,344,384],B=crew.filter(c=>fOf(c).room===G.room&&fOf(c).p.st===2),free=q=>Math.min(24,...B.map(c=>Math.abs(q-fOf(c).x))),x=xs.sort((a,b)=>free(b)-free(a)||Math.abs(a-P.x)-Math.abs(b-P.x))[0];P.sit={o:'노천 온천탕',at:Date.now(),win:1,bath:1,room:G.room,back:224};const top=P.y<140;P.x=top?clamp(P.x,167,393):x;P.y=top?170:184;if(top)P.sit.mv=1;P.face=x<280?1:-1;puff(P.x,P.y-4,'#c4ecec',10);log(B.length?`${josa(B.map(c=>fOf(c).name).join(', '),'과','와')} 나란히 온천에 몸을 담갔다.`:'온천에 몸을 담갔다. 하아.');save()}
/* 거의 동시에 같은 자리를 고르면 한쪽이 옆으로 비켜 앉는다 */
const seatHit=(x,y,all)=>someF(()=>here()&&live().st&&(all||role()===1)&&Math.abs(F.x-x)<=8&&Math.abs(F.y-y)<=8);
function seatSync(){const q=P.sit;if(!q||q.tub||!seatHit(P.x,P.y))return;if(q.two&&seatHit(q.two[0]===P.x?q.two[1]:q.two[0],P.y,1))return standUp();if(q.bath){if(!q.mv)P.x+=P.x<300?48:-48;else return}else if(q.two){P.x=q.two[0]===P.x?q.two[1]:q.two[0];P.face=P.x===q.two[0]?1:-1}else return standUp();pushPresence(1)}
/* 마을 만들기 */
function evTap(o){const L=line(),i=o.i;if(!mineEv(L.v))co.ev={v:L.v,n:[]};for(let j=0;j<=i;j++)co.ev.n[j]=co.ev.n[j]||0;const q=evAt(i);co.ev.n[i]++;feel(.3,.4);bell(hz(SCALE[q%8]+7),0,.05,.6);if(q<GOAL)puff(P.x+P.face*8,P.y-8,['#ffffff','#ffcf87','#eccb98','#e2f08c','#ffc2d4'][L.k],3);evSync();pushPresence(1);renderUI()}
/* c = 지금까지 띄우거나 부순 횟수. 완성된 순간을 놓쳐도 이 수가 늘면 친구가 띄운 것으로 본다. 마을을 비운 사이의 것은 다시 보여 주지 않는다 */
const evGone=i=>Math.floor(Math.max(0,evTot(i))/CYC);
function evSync(){if(G.room!=='st'){evBase.away=1;return}const L=line(),n=EVPOS[L.k].length;if(evBase.v!==L.v){evBase={v:L.v,d:[],c:[]};for(let i=0;i<n;i++){evBase.d[i]=evDoneN(i);evBase.c[i]=evGone(i)}return}
  const away=evBase.away;evBase.away=0;
  for(let i=0;i<n;i++){const d=evDoneN(i),q=evAt(i),[x,y]=EVPOS[L.k][i],both=namesF(()=>F.room==='st').join(', ');
    if(d>evBase.d[i]&&(q>=GOAL||!away)){G.alb.event[L.k]=Math.max(G.alb.event[L.k]||0,both?2:1);G.won+=1;feel(6,8);if(both)nearUp(2);log(`${josa(evName(i,q>=GOAL?0:1),'이','가')} 완성됐다.${both?` ${josa(both,'과','와')} 함께.`:''} 은화 한 닢을 주웠다.`);ding();save()}
    if(!away&&evGone(i)>evBase.c[i]){log(EVENTS[L.k][3]);const c=[['#ffffff','#c5d0e6'],['#ffcf87'],['#eccb98','#c99d69'],['#e2f08c','#fff7b0'],['#ffc2d4','#ffffff','#f28aa8','#ffe58a']][L.k];if(L.k===1)floats.push({x:x+22,y:y+20,t:performance.now(),...evLook(i,1)});else if(L.k>2)for(let j=0;j<22;j++)parts.push({x:x+22,y:y+24,vx:(Math.random()-.5)*50,vy:-14-Math.random()*26,g:-4,l:3.5,c:pick(c)});else for(let j=0;j<40;j++)parts.push({x:x+6+Math.random()*34,y:y+10+Math.random()*30,vx:(Math.random()-.5)*90,vy:-30-Math.random()*50,g:190,l:.9,c:pick(c)});bell(hz(L.k===1||L.k===3?19:0),0,.1)}
    evBase.d[i]=Math.max(evBase.d[i],d);evBase.c[i]=Math.max(evBase.c[i],evGone(i))}}
let floats=[];
/* 눈싸움: 맞았는지는 맞는 쪽이 정한다 */
let balls=[],myBall=null,ballAt=0;
/* 들고 있던 눈을 모두 발밑에 털어 버린다 */
function snowDrop(){if(!on||!G.snow||panel||iced())return;const n=G.snow;G.snow=0;for(let i=0;i<3;i++)puff(P.x+(i-1)*7,P.y-4,'#ffffff',6);clack(.2);bell(hz(12),0,.05,.3);log(`눈덩이 ${n}개를 버렸다.`);toast(`눈 ${n}개를 버렸어요`);save();renderUI()}
function throwBall(to){if(!on||G.room!=='st'||!G.snow||iced()||panel||Date.now()-ballAt<420)return;ballAt=Date.now();G.snow--;let tx=P.x+P.face*120,ty=P.y;const am=ballAim(to);if(am){[tx,ty]=am;if(am.c)setFocus(am.c);P.face=tx>P.x?1:-1}
  const d=Math.max(220,Math.hypot(tx-P.x,ty-P.y)/.3);balls.push({x0:P.x,y0:P.y,x1:tx,y1:ty,t:Date.now(),d,mine:1});myBall={id:uid(),x:Math.round(tx),y:Math.round(ty),d:Math.round(d)};pushPresence(1);bell(hz(7),0,.05,.3);renderUI()}
function ballStep(){const n=Date.now();balls=balls.filter(b=>{if(n-b.t<b.d)return true;puff(b.x1,b.y1-16,'#ffffff',12);if(G.room==='st')npcBall(b);if(!b.mine&&G.room==='st'&&Math.hypot(P.x-b.x1,P.y-b.y1)<17&&n>P.ice+1200){P.ice=n+2500;P.iceBy=b.by;P.go=null;P.fish=null;if(P.sit)standUp();G.warm=Math.max(20,G.warm-3);log(`${b.who||'친구'}의 눈덩이에 맞았다! 꽁꽁.`);bell(hz(26),0,.1);bell(hz(24),.08,.1);pushPresence(1)}return false})}
/* 낚시 */
const fishBite=()=>P.fish&&!P.fish.key&&Date.now()>P.fish.bite&&Date.now()<P.fish.bite+1500;
function castAt_(f,dy){P.face=f;P.fish={k:line().k,f,dy,bite:Date.now()+2200+R(4500)};bell(hz(2),0,.06,.5);log('낚싯줄을 던졌다. 찌가 쑥 들어가면 낚아채고, 그다음엔 연타!');pushPresence(1);renderUI()}
/* 힘겨루기: 별이 많은 물고기일수록 더 여러 번, 더 오래 당겨야 한다. [별, 필요한 횟수, 1초에 풀리는 양, 제한 시간(초)] */
const FPOW={boot:[1,5,.4,6],smelt:[1,8,.6,7],mackerel:[2,14,.9,9],ayu:[2,16,1,9],carp:[3,20,1.1,10],trout:[3,24,1.2,11],goldfish:[4,28,1.3,12],octopus:[4,34,1.4,14],crab:[3,26,1.2,11],starfish:[5,42,1.5,16]};
const fishSt=()=>!P.fish?0:P.fish.up?4:P.fish.key?3:fishBite()?2:1;
function reel(){const f=P.fish;if(!f||f.up)return;const n=Date.now();if(f.key)return tug();if(!fishBite()){if(n<f.bite){P.fish=null;log('너무 일찍 당겼다. 빈 바늘이다.')}renderUI();return}
  const tg=someF(()=>F.room===G.room&&live().fi),k=fishPick(f,tg);Object.assign(f,{key:k,tg:!!tg,got:1,at:n,hit:n});log(`걸렸다! ${FPOW[k][0]>3?'엄청난 힘이다. ':''}E를 연타하자.`);bell(hz(9),0,.1,.3);pushPresence(1);renderUI()}
function tug(){const f=P.fish,n=Date.now();if(n-f.hit<45)return;f.hit=n;f.got++;const q=f.got/FPOW[f.key][1];bell(hz(4+Math.floor(q*12)),0,.05,.18);puff(P.x+27*f.f,P.y+f.dy-2,'#e6f6fb',3);if(q>=1)land()}
function fishStep(dt){const f=P.fish;if(!f)return;const n=Date.now();if(f.up){if(n-f.up>3000){P.fish=null;pushPresence(1);renderUI()}return}
  if(f.key){const w=FPOW[f.key];f.got=Math.max(0,f.got-w[2]*dt/1000);if(n-f.at>w[3]*1000){P.fish=null;puff(P.x+27*f.f,P.y+f.dy-2,'#cfe6f2',10);log(w[0]>2?'힘이 센 녀석이었다. 줄이 툭 끊어졌다.':'손이 늦었다. 물고기가 바늘을 털고 갔다.');toast('아깝다! 놓쳤어요');bell(hz(0),0,.08,.5);pushPresence(1);renderUI()}return}
  if(n>f.bite+1500){P.fish=null;log('놓쳤다. 물고기가 메롱 하고 갔다.');renderUI()}}
function land(){const f=P.fish,k=f.key,st=FPOW[k][0];f.up=Date.now();add(k);const sp=k!=='boot'&&Math.random()<(st>2?.6:.25)?SPEC[f.k]:'';if(sp)add(sp);if(k!=='boot'){G.alb.fish[k]=1;cntUp(k)}if(f.tg)eachF(()=>{if(F.room===G.room&&live().fi)friendUp(1)});feel(0,6);puff(P.x+27*f.f,P.y+f.dy-4,'#cfe6f2',16);save();pushPresence(1);renderUI();
  setTimeout(()=>{ding();puff(P.x,P.y-52,st>3?'#ffe58a':'#ffffff',st*4);log(`${josa(ITEMS[k][0],'을','를')} 낚았다!${f.tg?' 함께 낚으니 더 잘 잡힌다.':''}`);toast(`${'★'.repeat(st)} ${josa(ITEMS[k][0],'을','를')} 낚았어요!`);if(sp){log(`${josa(ITEMS[sp][0],'이','가')} 함께 딸려 올라왔다!`);toast(`${ITEMS[sp][0]} +1`)}emote('fish');renderUI()},700)}
/* 마을 사람의 부탁: 들를 때마다 하나씩 */
function folkMenu(o){const L=line(),[n,...T]=VTALK[L.k][o.i],q=rng((L.v+3)*7+o.i*31),oth=STOPS.filter(z=>z!==L.k),pool=[...VIL[oth[q()*oth.length|0]].seeds,...VIL[oth[q()*oth.length|0]].fish.slice(0,1),...FORAGE[oth[q()*oth.length|0]].slice(0,1),'potato','tea'],w=pick2(pool,q());if(G.req.v!==L.v)G.req={v:L.v,i:[]};const done=G.req.i.includes(o.i),pay=5+Math.round(PRICE[w]*.4);
  return[['말을 건다',()=>say(n,pick(T))],[line().k===2?'낚싯대, 잠자리채, 삽을 산다':'낚싯대나 잠자리채를 산다',()=>toolAsk(n)],done?['부탁한 건 어땠냐고 묻는다',tell(n,'“덕분에요! 다음에 들르면 또 이야기해요.”',2)]:G.items[w]?[`${josa(ITEMS[w][0],'을','를')} 건넨다`,()=>{add(w,-1);G.won+=pay;add(SPEC[L.k]);G.req.i.push(o.i);feel(5,12);save();ding();say(n,`“어머, 정말 가져왔네요!” 은화 ${pay}닢과 ${josa(ITEMS[SPEC[L.k]][0],'을','를')} 받았다.`)}]:['필요한 게 있냐고 묻는다',tell(n,`“혹시 ${josa(ITEMS[w][0],'이','가')} 하나 있으면 가져다줄래요? 급하지 않아요.” (은화 ${pay}닢, ${ITEMS[SPEC[L.k]][0]} 1개)`)],[`특산품을 교환한다 · ${ITEMS[SPEC[L.k]][0]} ${G.items[SPEC[L.k]]||0}개`,()=>{tailorAt=10+L.k;open_('tailor')}],[`${SPG[L.k].n} 놀이를 한다`,()=>open_('spec')]]}
/* 옷 선물: 'w:칸:번호'로 건네고, 받은 쪽 옷장으로 옮긴다 */
const WEARS={o:OUTFITS,t:HATS,n:SCARVES,r:TAILS},wearItem=k=>{const m=/^w:([otnr]):(\d{1,3})$/.exec(k),q=m&&WEARS[m[1]][m[2]];return q&&q.at!==undefined&&q.at!==9&&!q.gone?{t:m[1],i:+m[2],q}:null};
const gain=k=>{if(wonOf(k)){G.won+=wonOf(k);save();return renderUI()}const sp=spOf(k);if(sp)return add(sp.k,sp.n);const w=wearItem(k);if(!w)return add(k);(G.own[w.t]||=[]).push(w.i);save()};
function giveWear(t,i){if(!F)return toast('친구가 접속해 있을 때 선물할 수 있어요');if(G.out.length>=4)return toast('잠깐, 건네는 중이에요');const a=G.own[t]||[],j=a.indexOf(i);if(j<0)return;a.splice(j,1);if(!a.includes(i)&&G.look[t]===i){unwear(t);pushArt()}G.out.push({id:uid(),k:`w:${t}:${i}`,to:F.pid});friendUp(3);const n=WEARS[t][i].n;log(`${F.name}에게 ${josa(n,'을','를')} 선물했다.`);toast(`${josa(n,'을','를')} 선물했어요!`);emote('heart');save();pushPresence(1);renderUI()}
const ownedWears=()=>Object.entries(WEARS).flatMap(([t,L])=>[...new Set(G.own[t]||[])].filter(i=>L[i]&&!L[i].gone).map(i=>[t,i,L[i]]));
function wgiftUI(){const g=el('div','goods wear');for(const [t,i,q] of ownedWears()){const d=el('div'),c=el('canvas');c.width=c.height=50;const sp=sprite({...F?.look,[t]:i,...(t==='t'?{x:0,y:hatY(i)}:{})},'');if(sp)c.getContext('2d').drawImage(sp.f[0],0,0);const n=el('div','',q.n);n.append(el('small','',wearing(t,i)?'지금 입고 있다':'내 옷장'));d.append(c,n,btn('선물',()=>{giveWear(t,i);wgiftUI()},'go',!F));g.append(d)}
  if(!g.children.length)g.append(el('p','','선물할 옷이 없다. 의상실에서 산 옷만 선물할 수 있다.'));$('pB').replaceChildren(el('p','sub',F?`${F.name}에게 입힌 모습이에요. 선물하면 내 옷장에서 친구 옷장으로 옮겨 가요.`:'친구가 접속해 있을 때 선물할 수 있어요.'),g)}
function giftMenu(){say('선물','무엇을 건넬까?',[['가방에서 고른다',()=>open_('gift')],...(ownedWears().length?[['옷을 선물한다',()=>open_('wgift')]]:[]),...G.pics.slice(-3).map(p=>[`그림 ‘${p.t}’`,()=>givePic(p.id)])])}
function give(k){if(!F)return toast('친구가 타면 건넬 수 있어요');if(!G.items[k])return;if(G.out.length>=4)return toast('잠깐, 건네는 중이에요');add(k,-1);G.out.push({id:uid(),k,to:F.pid});friendUp(2);log(`${F.name}에게 ${josa(ITEMS[k][0],'을','를')} 건넸다.`);save();pushPresence(1);renderUI()}
/* 음식: 가방에서 꺼내 손에 들고, 세 번에 나눠 먹거나 마신다 */
const isDrink=k=>['cocoa','lemon','milk','coffee','juice','milktea','soup','sikhye','ion','wine'].includes(k)||k.startsWith('en_')||k.startsWith('dish')&&/차$|차 |수프|우유|코코아|주스|에이드/.test(ITEMS[k][0]),SIP=1150;
let fHold=null;
/* 나중에 붙인 놀이들이 끼어드는 자리: 내 상태 보내기, 친구 상태 받기, 매 순간, 선택지 */
const PUBS=[],FRS=[],STEPS=[],MENUS=[],LAMPS={},KITE={},DOLL={},BALN={},COTN={},ENERGY={},enSold=at=>Object.keys(ENERGY).filter(k=>ENERGY[k].at===at),busyT=()=>!!(P.tr||P.mg);
/* 친구가 보탠 손길은 소식이 온 때가 아니라 늘 살핀다. 그래야 마지막 한 번(띄우기)이 늦게 보이지 않는다 */
STEPS.push(()=>evSync());
/* 소지품에는 들거나 바로 쓸 수 있는 물건만 보인다. 씨앗과 재료처럼 다른 곳에서 쓰는 것은 가방에만 있다 */
const usesNow=k=>k.startsWith('bug')||['orgel','bear','rose','mduck'].includes(k),canUse=k=>isEat(k)||TOOL(k)||!!FPOW[k]||k==='dtube'||!!BOMBS[k]||usesNow(k);
const TOOL=k=>!!LAMPS[k]||!!KITE[k]||!!DOLL[k]||!!BALN[k]||k==='egg'||k==='jar'||k==='net'||k==='rod'||k==='dipper'||k==='fwork'||k==='shovel';
function hold(k){if(!G.items[k])return;if(BALN[k])return balHold(k);if(TOOL(k)&&P.hold?.k===k)return putBack();if(P.hold?.n)return toast('들고 있는 것부터 마저 먹어 주세요');P.fish=null;P.hold={k,n:0,at:0};log(BALN[k]?`${josa(ITEMS[k][0],'을','를')} 들었다. 머리 위로 둥실 떠올랐다.`:KITE[k]?`${josa(ITEMS[k][0],'을','를')} 꺼냈다. ${G.room==='st'?'바람을 타고 두둥실 떠오른다! F를 누르면 재주를 넘는다.':'마을에 내리면 날릴 수 있다.'}`:DOLL[k]?`${josa(ITEMS[k][0],'을','를')} 품에 안았다. F를 누르면 꼭 껴안는다.`:LAMPS[k]?`${josa(ITEMS[k][0],'을','를')} 들었다. 걸을 때마다 흔들리며 주변을 비춘다.`:k==='egg'?'구운달걀을 들었다. F를 누르면 옆 사람 머리에, 혼자 있으면 내 머리에 톡 깬다.':k==='rod'?'낚싯대를 들었다. 물가에 가면 낚시할 수 있고, F를 누르면 가까운 친구를 낚아 당긴다.':k==='fwork'?'폭죽을 들었다. 마을에서 F를 누르면 쏘아 올린다.':k==='net'?'잠자리채를 들었다. F를 누르면 휘두른다.':k==='shovel'?'삽을 들었다. 바다마을 모래밭에서 친구 옆에 서서 E를 누르면 파묻는다.':k==='jar'?'별빛 병을 들었다. 주변이 은은하게 밝아졌다.':`${josa(ITEMS[k][0],'을','를')} 손에 들었다. Q를 누르면 ${isDrink(k)?'마신다':'먹는다'}.`);pushPresence(1);renderUI()}
/* 다 마시거나 먹는 데 필요한 횟수: 에너지 음료는 한 번에 들이켠다 */
const SIPS=k=>k.startsWith('en_')?1:3;
function sip(){const h=P.hold;if(h?.k==='dipper')return dipBack();if(h&&TOOL(h.k))return putBack();if(!h||!on||iced()||P.lie||Date.now()-h.at<SIP||h.n>=SIPS(h.k))return;if(!h.n){if(!G.items[h.k]){P.hold=null;return renderUI()}add(h.k,-1)}h.n++;h.at=Date.now();const up=h.k.startsWith('dish')?12:SIPS(h.k)<3?24:8;feel(0,0,up);h.up=(h.up||0)+up;if(isDrink(h.k))[.35,.55,.75].forEach((q,i)=>bell(hz(-14+i*2),q,.09,.12));else{clack(.25);puff(P.x+P.face*3,P.y-13,'#e3c277',5)}pushPresence(1);renderUI();
  setTimeout(()=>{if(P.hold!==h)return;if(h.k==='wine')tpSip();if(h.n>=SIPS(h.k)){P.hold=null;use(h.k);log(`기운이 난다! (기운 +${h.up})`);save();pushPresence(1)}renderUI()},SIP)}
function putBack(){if(P.hold&&!P.hold.n)P.hold=null;pushPresence(1);renderUI()}
function use(k){
  if(k.startsWith('dish')){const r=RECIPES[k.slice(4)];const f=r?r[2]:[15,5,5];feel(...f);log(`${josa(ITEMS[k][0],'을','를')} 다 ${isDrink(k)?'마셨다':'먹었다'}. ${r?'속이 따뜻해진다.':'무슨 맛인지 설명할 수 없지만 따뜻하다.'}`);nearUp(1);emote(isDrink(k)?'cya':'eat')}
  else if(EAT[k]){feel(...EAT[k]);log(`${josa(ITEMS[k][0],'을','를')} 다 ${isDrink(k)?'마셨다. 캬.':'먹었다. 맛있다.'}`);nearUp(1);emote(isDrink(k)?'cya':'eat')}
  else if(FOOD.includes(k))return say(ITEMS[k][0],ITEMS[k][1]+'. 식당칸 화덕에서 쓴다.');
  else return say(ITEMS[k][0],ITEMS[k][1]+'.');
  save();renderUI();
}
function sit(o){P.go=null;P.fish=null;P.sit={o:o.n,at:Date.now(),win:o.win,room:G.room,back:o.sy,two:o.two&&[o.sx,o.two]};let x=o.sx,f=o.f||1;const on_=q=>namesF(()=>here()&&live().st&&Math.abs(F.x-q)<12&&Math.abs(F.y-(o.ly||o.sy))<12).join(', '),A=on_(o.sx),B=o.two?on_(o.two):'';if(o.two){if(A&&B){P.sit=null;return say(o.n,`${A}, ${josa(B,'이','가')} 앉아 있다. 다른 자리를 찾아보자.`)}if(A||!B&&Math.abs(P.x-o.two)<Math.abs(P.x-o.sx)){x=o.two;f=-1}}else if(A){P.sit=null;return say(o.n,`${josa(A,'이','가')} 앉아 있다. 다른 자리에 앉자.`)}
  P.x=x;P.y=o.ly||o.sy;P.face=f;if(o.win&&CARS[G.room]&&!line().sub)say('창밖',pick(LOOKOUT[line().k]));else log(`${o.n}에 앉았다.`)}
/* 온천에서는 있던 쪽으로 나온다: 탕 위쪽에 있었으면 위로, 아래쪽이면 아래로 */
function standUp(){if(!P.sit)return;P.y=P.sit.bath&&P.y<181?129:P.sit.back||P.y;P.sit=null}
const EMO={wave:'안녕!',flick:'딱!',poke:'콕!',poked:'앗!',cheer:'화이팅!',dance:'♪ ♬ ♪',petal:'',eat:'냠',heart:'',fish:'잡았다!',cam:'찰칵!',cya:'캬~',ouch:'아야!',kiss:'쪽!',roll:'쿵! 아야…',hook:'으악, 낚였다!'};
function emote(k,to){myEmo={k,at:Date.now(),...(to?{to}:{})};emoFx(k,true);pushPresence(1)}
function emoFx(k,me){const a=me?P:Fpos;if(!a||!me&&(F.room!==G.room||igHidF()))return;
  if(k==='cam'&&!me){puff(a.x,a.y-28,'#ffffff',10);bell(hz(26),0,.05,.15)}
  if(k==='petal')for(let i=0;i<26;i++)parts.push({x:a.x+(Math.random()-.5)*20,y:a.y-46,vx:(Math.random()-.5)*50,vy:-30-Math.random()*30,g:46,l:2.6,c:pick(['#f3bcc6','#ffe1e6','#ffd98a','#fff'])});
  if(k==='kiss')kissFx(a,me);if(k==='flick')flickFx(me);if(k==='poke')pokeFx(me);if(k==='sting')stingFx(me);if(k==='cheer')cheerFx(a);if(k==='cry'||k==='mad'||k==='laugh')moodFx(k);
  if(k==='heart')for(let i=0;i<7;i++)parts.push({x:a.x+(Math.random()-.5)*16,y:a.y-46,vx:(Math.random()-.5)*12,vy:-22,g:0,l:1.6,c:'#ef8fa0',h:1});
  me?eachF(()=>pairFx(k)):pairFx(k)}
/* 춤은 가까이 있는 사람마다 맞춰 본다 */
function pairFx(k){const near_=F&&Fpos&&F.room===G.room&&Math.abs(Fpos.x-P.x)<56&&Math.abs(Fpos.y-P.y)<40;
  if(k==='dance'&&near_&&myEmo?.k==='dance'&&fEmo?.k==='dance')feel(3,5)}

/* ===== 튜토리얼: 지하철 승강장에서 특급 열차에 오르기 ===== */
async function tutIntro(){
  S.busy=true;const L=$('lids'),[a,b]=L.children;L.hidden=false;const lid=v=>{a.style.height=b.style.height=50-v+'%'};
  lid(0);await wait(700);lid(10);await wait(600);lid(0);await wait(350);lid(28);await wait(500);lid(0);await wait(250);lid(50);await wait(500);L.hidden=true;
  if(G.tut!==1)return S.busy=false;
  log('깜빡 졸았나 보다. 지하철 승강장이다.');
  await sayW('나','막차를 놓쳤나 보다. 그런데 여기, 지하철역에 가스등이 있었던가?');
  add('ticket',G.items.ticket?0:1);G.items.ticket=1;log('손에 반쪽짜리 표가 쥐여 있다.');ding();
  await sayW('나','손에 표가 쥐여 있다. ‘별밤 특급 열차’. 반으로 찢겨서 오른쪽이 없다.');
  if(G.tut===1)G.tut=2;S.busy=false;save();renderUI();
}
function conductor(){
  if(G.tut===2){const f=someF(()=>F.room==='sub'&&live().tut>=1),aboard=someF(()=>F.room!=='sub');
    if(aboard)return[['표를 보여 준다',()=>{log('차장이 표를 맞춰 보았다. 친구가 먼저 타면서 반쪽을 맡겨 두었다.');matched()}]];
    if(f)return[['표 반쪽을 내민다',()=>{myTicket=true;pushPresence(1);log('표 반쪽을 내밀었다. 친구의 반쪽을 기다린다.');coSync()}],['일행과 함께 타도 되냐고 묻는다',tell('차장','“물론입니다. 여섯 분까지 모십니다. 각자 가진 반쪽을 내밀어 주세요.”')]];
    return[['표를 보여 준다',()=>say('차장',room?'“나머지 반쪽은 친구분이 가지고 계시군요. 기다리셔도 되고, 먼저 타셔도 됩니다. 자리는 비워 두지요.”':'“반쪽이군요. 나머지는 제가 맡아 두겠습니다. 친구분은 언제 오셔도 됩니다.”',[['먼저 탄다',matched],['조금 기다린다',null]])],['어디로 가는 열차냐고 묻는다',tell('차장','“'+STOPS.map(k=>SCENES[k].st).join(', ')+'. 그리고 다시 '+SCENES[STOPS[0]].st+'입니다. 급한 손님은 태우지 않습니다.”')]]}
  return[['인사한다',tell('차장','“좋은 밤입니다. 열차가 왔으니 천천히 오르시지요.”')]]}
async function matched(){
  if(G.tut!==2)return;G.tut=3;S.busy=S.tw=true;S.train=0;myTicket=true;save();closeTalk(); // S.tw: 차장의 말이 끝날 때까지는 열차를 그리지 않는다
  const V=STOPS.map(k=>VIL[k].n);await sayW('차장',`“열차가 오는 동안 안내해 드리겠습니다. 저희 열차는 현재 ${['한','두','세','네','다섯','여섯','일곱'][V.length-1]} 개의 마을을 번갈아 정차합니다.”`);
  await sayW('차장',`“${josa(V.join(', '),'을','를')} 순서대로 정차하고, ${V.at(-1)} 다음에는 다시 ${josa(V[0],'으로','로')} 돌아옵니다.”`);S.tw=false;if(G.tut!==3||G.room!=='sub')return S.busy=false;
  S.train=Date.now();chime();log('멀리서 기적 소리가 들린다.');
  await wait(4600);$('led').hidden=false;ding();await wait(3300);$('led').hidden=true;S.busy=false;
  log('남색 특급 열차가 섰다. 금빛 손잡이가 달린 문이 열렸다.');renderUI()}
async function boardTrain(){
  G.tut=0;delete G.items.ticket;myTicket=false;go('cabin',500,140);save();await wait(500);
  await sayW('차장','“여기가 손님들의 침대칸입니다. 왼쪽 문은 온천칸과 도박칸, 오른쪽 문은 전망칸. 그 너머가 식당칸과 온실칸입니다.”');
  await sayW('차장','“칸마다 벽에 빨간 출발 버튼이 있습니다. 일행이 모두 타신 뒤에 누르시면 출발하지요. 역에서는 얼마든지 머무르셔도 됩니다.”');log('열차에 올랐다. 벽의 빨간 버튼을 누르면 출발한다.')}
function skipTut(){G.tut=0;delete G.items.ticket;S.busy=S.tw=false;$('lids').hidden=true;$('led').hidden=true;$('talk').hidden=true;talkDone=null;go('cabin',300,150);log('열차에 올랐다.');save()}
$('skipBtn').onclick=skipTut;
/* 마을에 있던 채로 접속을 끊은 사이 열차가 떠났으면, 다음에 접속할 때 침대칸 침대에서 눈을 뜬다. G.stAt = 내린 [방, 구간] */
let beganAt=0;
const behind=()=>on&&!isPub()&&G.room==='st'&&!G.tut&&(Array.isArray(G.stAt)?G.stAt[0]!==code||G.stAt[1]!==G.trn.v:line().moving&&Date.now()-beganAt<20000);
const lieN=i=>crew.filter(c=>fOf(c).room==='cabin'&&fOf(c).p.lie===i).length;
async function wakeBed(){if(room)readFriend();const same=!G.stAt||G.stAt[0]===code,b=FIX.cabin.find(o=>o.act==='bed'&&o.i===(lieN(1)>lieN(2)?2:1));close_();closeTalk();go('cabin',b.x+38,134);P.face=1;P.lie=b;P.lieAt=Date.now();S.busy=true;pushPresence(1);renderUI();
  const L=$('lids'),[u,d]=L.children,lid=v=>{u.style.height=d.style.height=50-v+'%'};L.hidden=false;lid(0);await wait(900);lid(12);await wait(500);lid(0);await wait(350);lid(50);await wait(450);L.hidden=true;S.busy=false;if(!on)return;
  const t=same?'잠든 사이 열차가 떠났나 보다. 눈을 떠 보니 침대칸이다.':'깜빡 잠들었나 보다. 눈을 떠 보니 침대칸이다.';log(t);toast(same?'잠든 사이 열차가 떠났어요. 차장이 침대칸으로 옮겨 주었어요':'침대칸에서 눈을 떴어요');renderUI()}
function go(r,x,y){P.kt=P.snw=P.pit=P.nol=P.yank=P.tr=P.mg=null;P.fall=0;G.room=r;if(r==='st')G.stAt=[code,G.trn.v];P.x=x;P.y=y;P.sit=P.lie=P.fish=P.go=null;fade=1;Fpos=null;for(const c of crew)c.Fpos=null;balls=[];waters=[];puddles=[];parts=[];spl=[];shells=[];roomN++;evBase.v=null;OB=objs();save();pushPresence(1);renderUI()}
let fade=0,roomN=0; // roomN: 칸을 옮길 때마다 1씩 는다. 조금 뒤에 나올 효과가 다음 칸에 따라가지 않게 할 때 본다

/* ===== 함께 하는 놀이의 공유 상태 (각자 자기 몫을 알리고, 합쳐서 본다) ===== */
const co={star:null,pn:null,pot:{it:[],rdy:'',done:''},card:null,ev:null};
let potLock=0,starWin=0;
const role=()=>{const me=room?.peers().find(q=>q.sameTab)?.peer||'';return F&&me>F.peer?1:0};
function coSync(){casinoSync();
  // 표 맞추기
  if(G.tut===2&&myTicket&&someF(()=>live().tk))matched();
  evSync();const p=panel?.act&&duo(panel.act)?duP():null;
  if(panel?.t==='star'&&co.star){const s=p?.act==='star'?p.star:null;if(s&&num(s.e,0,9e15)>co.star.e&&Number.isInteger(s.c)&&CONST[s.c])co.star={e:s.e,c:s.c,ed:[],pt:-1};
    if(s&&s.e===co.star.e&&Array.isArray(s.ed))for(const i of s.ed)if(Number.isInteger(i)&&i>=0&&i<CONST[co.star.c].e.length&&!co.star.ed.includes(i))co.star.ed.push(i);starCheck()}
  if(panel?.t==='piano'&&co.pn){const s=p?.act==='piano'?p.pn:null;if(s){const e=num(s.e,0,9e15);if(e>co.pn.e&&SONGS[s.s]){Object.assign(co.pn,{e,s:s.s,p:num(s.p,0,99)|0});pianoUI()}else if(e===co.pn.e&&s.p>co.pn.p){co.pn.p=num(s.p,0,SONGS[co.pn.s].n.length)|0;pianoStep()}}pianoLane()}
  potSync();cardSync();if(panel?.act)pushPresence(1);
}

/* 피아노 */
const SONGS=[{n:[0,0,4,4,5,5,4,3,3,2,2,1,1,0,4,4,3,3,2,2,1,0,0,4,4,5,5,4,3,3,2,2,1,1,0],t:'반짝반짝 작은 별'},{t:'환희의 송가',n:[2,2,3,4,4,3,2,1,0,0,1,2,2,1,1,2,2,3,4,4,3,2,1,0,0,1,2,1,0,0]},{t:'브람스의 자장가',n:[2,2,4,2,2,4,2,4,7,6,5,5,4,1,2,3,1,1,2,3,1,3,6,5,4,6,7]}];
const DO=['도','레','미','파','솔','라','시','도′'];
const ownNote=i=>!duo('piano')||(Math.floor(i/4)%2)===duR();
function pianoPlay(n){const s=co.pn;if(!s)return;bell(hz(SCALE[n]+12),0,.18);s.n=n;s.q=(s.q||0)+1;
  const N_=SONGS[s.s].n;if(s.p<N_.length&&N_[s.p]===n&&ownNote(s.p)){s.p++;pianoStep()}pianoLane();pushPresence(1)}
function pianoStep(){const s=co.pn;if(s.p>=SONGS[s.s].n.length&&s.won!==s.e){s.won=s.e;const d=duo('piano');G.alb.song[s.s]=Math.max(G.alb.song[s.s]||0,d?2:1);feel(5,20);if(d)duUp(5);log(`‘${SONGS[s.s].t}’를 끝까지 연주했다.${d?' 둘이서.':''}`);toast(d?'이중주를 끝까지 연주했어요!':'끝까지 연주했어요!');[0,4,7,12].forEach((q,i)=>bell(hz(q+12),.25+i*.12,.1));save();pianoUI()}}
function pianoLane(){const L=$('lane');if(!L||!co.pn)return;const s=co.pn,N_=SONGS[s.s].n;L.replaceChildren(...N_.slice(s.p,s.p+12).map((n,i)=>el('span',ownNote(s.p+i)?'':'t',DO[n])));
  if(s.p>=N_.length)L.textContent='끝! 한 곡 더 고르거나 자유롭게 쳐 보세요.';
  $('keysB')?.childNodes.forEach((b,i)=>b.className=s.p<N_.length&&N_[s.p]===i?(ownNote(s.p)?'mine':'their'):'');
  const q=$('pnS');if(q)q.textContent=duo('piano')?`${josa(duN(),'과','와')} 이중주. 금색은 내 차례, 분홍은 ${duN()} 차례예요.`:'건반을 누르거나 숫자 1~8을 누르세요. 친구가 앉으면 이중주가 됩니다.'}
function pianoUI(){const B=$('pB'),r=el('div','row');SONGS.forEach((q,i)=>{const b=btn(q.t+(G.alb.song[i]?' ✓':''),()=>{Object.assign(co.pn,{e:Date.now(),s:i,p:0});pianoUI();pushPresence(1)});b.setAttribute('aria-pressed',co.pn.s===i);r.append(b)});
  const l=el('div','lane');l.id='lane';const k=el('div','keys');k.id='keysB';DO.forEach((d,i)=>{const b=el('button','',d);b.type='button';b.append(el('small','',i+1));b.onpointerdown=e=>{e.preventDefault();pianoPlay(i)};b.onclick=e=>{if(!e.detail)pianoPlay(i)};k.append(b)});
  const p=el('p','sub');p.id='pnS';B.replaceChildren(r,l,k,p);pianoLane()}

/* 별자리 */
const CONST=[{n:'찻주전자자리',s:[[.3,.4],[.45,.28],[.62,.3],[.7,.5],[.6,.72],[.36,.7],[.16,.34]],e:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[0,6]]},{n:'고양이자리',s:[[.2,.7],[.24,.4],[.32,.24],[.42,.4],[.6,.42],[.74,.58],[.7,.8],[.86,.3]],e:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[5,7],[0,3]]},{n:'기관차자리',s:[[.18,.72],[.18,.36],[.4,.36],[.42,.54],[.7,.54],[.72,.28],[.82,.72],[.5,.72]],e:[[0,1],[1,2],[2,3],[3,4],[4,5],[4,6],[6,7],[7,0]]},{n:'고래자리',s:[[.12,.5],[.3,.32],[.54,.34],[.72,.52],[.86,.36],[.9,.6],[.5,.7],[.26,.68]],e:[[0,1],[1,2],[2,3],[3,4],[3,5],[3,6],[6,7],[7,0]]},{n:'손잡은 두 사람자리',s:[[.28,.22],[.26,.46],[.16,.78],[.36,.78],[.5,.5],[.74,.46],[.72,.22],[.64,.78],[.84,.78]],e:[[0,1],[1,2],[1,3],[1,4],[4,5],[5,6],[5,7],[5,8]]}];
let starSel=-1,starT=0;
const mineEdge=i=>!duo('star')||i%2===duR();
function starNew(){const un=CONST.map((_,i)=>i).filter(i=>!G.alb.star[i]);co.star={e:Date.now(),c:un.length?pick(un):R(CONST.length),ed:[],pt:-1};starSel=-1;starT=Date.now();$('starB').hidden=true;pushPresence(1)}
function starCheck(){const s=co.star,C=CONST[s.c];if(s.ed.length>=C.e.length&&starWin!==s.e){starWin=s.e;const d=duo('star');G.alb.star[s.c]=Math.max(G.alb.star[s.c]||0,d?2:1);feel(0,25);if(d)duUp(5);log(`${josa(C.n,'을','를')} 이었다.${d?' 둘이서 찾은 별자리다.':''}`);[0,4,7,11,14].forEach((q,i)=>bell(hz(q+12),i*.12,.09));save()}if($('starB'))$('starB').hidden=s.ed.length<C.e.length}
function starUI(){const B=$('pB'),c=el('canvas');c.id='sky';c.width=640;c.height=360;const p=el('p','sub center');p.id='starP';const b=btn('다른 별자리 찾기',starNew,'go');b.id='starB';b.hidden=true;const r=el('div','row center');r.append(b);B.replaceChildren(c,p,r);
  c.onclick=e=>{const q=c.getBoundingClientRect(),x=(e.clientX-q.left)/q.width,y=(e.clientY-q.top)/q.height,C=CONST[co.star.c];let k=-1,m=.09;C.s.forEach(([a,d],i)=>{const D=Math.hypot(a-x,(d-y)*.56);if(D<m){m=D;k=i}});
    if(k<0){starSel=-1;return}co.star.pt=k;bell(hz(12+k),0,.06);
    if(starSel>=0&&starSel!==k){const i=C.e.findIndex(([a,d])=>a===starSel&&d===k||a===k&&d===starSel);if(i>=0&&!co.star.ed.includes(i)){if(mineEdge(i)){co.star.ed.push(i);bell(hz(19),.08,.1);starSel=k}else{starSel=k;toast(`그 선은 ${josa(duN(),'이','가')} 이을 수 있어요. 별을 짚어서 알려 주세요`)}}else starSel=k}else starSel=k;
    starCheck();pushPresence(1)}}
function starDraw(t){const c=$('sky');if(!c||!co.star)return;const g=c.getContext('2d'),C=CONST[co.star.c],d=duo('star'),done=co.star.ed.length>=C.e.length,W=640,H=360;
  g.fillStyle='#0b1430';g.fillRect(0,0,W,H);for(const [x,y,p,b] of STARS){g.fillStyle=`rgba(200,215,255,${.15+.3*Math.abs(Math.sin(t/900+p))})`;g.fillRect(x,y*4.6%H,b>.8?3:2,b>.8?3:2)}
  const at=i=>[C.s[i][0]*W,C.s[i][1]*H],hint=Date.now()-starT>45000;
  C.e.forEach(([a,b],i)=>{const dn=co.star.ed.includes(i),see=!d||hint||!mineEdge(i);if(!dn&&!see)return;const [x,y]=at(a),[u,v]=at(b);g.strokeStyle=dn?'#ffe2a0':d&&!mineEdge(i)?'rgba(239,159,174,.6)':'rgba(217,181,109,.45)';g.lineWidth=dn?3:2;g.setLineDash(dn?[]:[4,7]);g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()});g.setLineDash([]);
  C.s.forEach((_,i)=>{const [x,y]=at(i),z=5+Math.sin(t/400+i);g.fillStyle='#fff7de';g.fillRect(x-z/2,y-z/2,z,z);g.fillRect(x-z*1.4,y-1,z*2.8,2);g.fillRect(x-1,y-z*1.4,2,z*2.8);if(i===starSel){g.strokeStyle='#d9b56d';g.lineWidth=2;g.strokeRect(x-13,y-13,26,26)}});
  const fp=d&&duP()?.star?.e===co.star.e?duP().star.pt:-1;if(Number.isInteger(fp)&&C.s[fp]){const [x,y]=at(fp);g.strokeStyle='#ef9fae';g.lineWidth=3;g.beginPath();g.arc(x,y,18+Math.sin(t/200)*3,0,TAU);g.stroke()}
  if(done){g.fillStyle='#ffe2a0';g.font='26px Galmuri11,sans-serif';g.textAlign='center';g.fillText(C.n,W/2,H-22)}
  const p=done?`${josa(C.n,'이에요','예요')}. 앨범에 붙여 두었어요.`:d?`분홍 점선은 ${josa(duN(),'이','가')} 이을 선이에요. 별을 눌러 짚어 주면 ${duN()} 화면에 분홍 동그라미가 떠요. 내 선은 친구가 알려 줘요.`:'점선을 따라 별 두 개를 차례로 눌러 이어 주세요. 친구가 망원경에 오면 서로의 선을 알려 주는 놀이가 됩니다.';if($('starP').textContent!==p)$('starP').textContent=p}

/* 화덕 */
const potF=()=>duo('pot')&&Array.isArray(duP().pot?.it)?duP().pot.it.filter(k=>FOOD.includes(k)).slice(0,2):[];
const potKey=()=>[...co.pot.it,...potF()].sort().join();
const recipeAt=k=>{const s=[...new Set(k.split(','))].sort().join();const i=RECIPES.findIndex(r=>r[1]===s);return i<0&&s&&s.split(',').every(q=>FISHES.includes(q))?RECIPES.findIndex(r=>r[0]==='모둠 생선구이'):i<0&&s.includes('honey')?RECIPES.findIndex(r=>r[0]===(s.split(',').every(q=>q==='honey'||FISHES.includes(q))?'꿀 바른 모둠 생선구이':'꿀 바른 모둠 접시')):i};
function potSync(){const c=co.pot;if(!c.rdy)return potUI();const f=duo('pot')?duP().pot:null;
  if(f&&(f.rdy===c.rdy||f.done===c.rdy)||!duo('pot')&&c.rdy===potKey())return potDone(!!f);
  if(potKey()!==c.rdy){c.rdy='';pushPresence(1)}potUI()}
function potDone(d){const k=co.pot.rdy,i=recipeAt(k);for(const q of co.pot.it)add(q,-1);const id=i<0?'dishx':'dish'+i;add(id);if(i>=0)G.alb.dish[i]=Math.max(G.alb.dish[i]||0,d?2:1);if(d)duUp(3);co.pot={it:[],rdy:'',done:k};potLock=Date.now()+4000;setTimeout(()=>{co.pot.done='';potUI()},4000);feel(8,5);ding();log(`${josa(ITEMS[id][0],'이','가')} 완성됐다.${d?' 둘이 한 그릇씩.':''}`);toast(`${josa(ITEMS[id][0],'이','가')} 완성됐어요`);save();pushPresence(1);potUI()}
/* 친구가 움직일 때마다 소식이 오는데, 그때마다 창을 새로 그리면 누르고 있던 버튼이 사라져서 눌리지 않는다.
   보이는 내용이 바뀌었을 때만, 그것도 버튼을 누르고 있지 않을 때만 다시 그린다. k: 창 이름, s: 보이는 내용 */
let pbK='',pbTop=null,pbDown=0,pbLate=null;
const pbSkip=(k,s,again)=>{const B=$('pB');s=k+JSON.stringify(s);if(s===pbK&&pbTop&&B.firstChild===pbTop)return true;if(pbDown&&pbTop&&B.firstChild===pbTop){pbLate=again;return true}pbK=s;return false},pbSet=()=>{pbTop=$('pB').firstChild};
$('pB').addEventListener('pointerdown',()=>{pbDown=1});for(const e of ['pointerup','pointercancel'])addEventListener(e,()=>{if(pbDown)setTimeout(()=>{pbDown=0;const f=pbLate;pbLate=null;f&&f()},e==='pointerup'?40:0)},true);
function potUI(){if(panel?.t!=='pot')return;const B=$('pB'),d=duo('pot'),f=potF(),max=d?2:3,c=co.pot;c.it=c.it.filter((k,i)=>c.it.slice(0,i+1).filter(q=>q===k).length<=(G.items[k]||0)).slice(0,max);
  if(pbSkip('pot',[d,d&&duN(),f,c,d&&duP().pot?.rdy,Date.now()<potLock,FOOD.map(k=>G.items[k]|0),G.alb.dish],potUI))return;
  const pot=el('div','pot');for(let i=0;i<max;i++){const k=c.it[i],b=k?btn('',()=>{c.it.splice(i,1);c.rdy='';potUI();pushPresence(1)}):el('i');if(k){b.innerHTML=iconSvg(k);b.title=ITEMS[k][0]+' 빼기';b.setAttribute('aria-label',ITEMS[k][0]+' 빼기')}pot.append(b)}
  if(d)for(let i=0;i<2;i++){const b=el('i','t');if(f[i]){b.innerHTML=iconSvg(f[i]);b.title=ITEMS[f[i]][0]}pot.append(b)}
  const key=potKey(),r=key?recipeAt(key):-1,known=r>=0&&G.alb.dish[r],p=el('p','center',!key?'가진 재료를 냄비에 넣어 주세요.':r<0?'무엇이 될지 모르겠다. 그래도 따뜻할 것 같다.':known?RECIPES[r][0]:'좋은 냄새가 난다. 처음 만드는 요리다!');
  const ing=el('div','ing');for(const k of FOOD.filter(k=>G.items[k])){const n=G.items[k]-c.it.filter(q=>q===k).length,b=btn(`${ITEMS[k][0]} ${n}`,()=>{if(c.it.length>=max)return;c.it.push(k);c.rdy='';potUI();pushPresence(1)},'',n<1||c.it.length>=max);b.insertAdjacentHTML('afterbegin',iconSvg(k));ing.append(b)}
  if(!ing.children.length)ing.append(el('p','sub','쓸 재료가 없다. 온실칸에서 키우거나, 역에 섰을 때 주울 수 있다.'));
  const rf=d&&duP().pot?.rdy===key,go_=btn(c.rdy?`${josa(duN(),'을','를')} 기다리는 중`:rf?'끓인다 (친구는 준비됐어요)':'끓인다',()=>{c.rdy=potKey();pushPresence(1);potSync()},'go',!key||!!c.rdy||Date.now()<potLock||!c.it.length&&!d);const row=el('div','row center');row.append(go_,btn('레시피북 보기',()=>bookOpen()));
  B.replaceChildren(el('p','sub center',d?`금색 칸은 내 재료, 분홍 칸은 ${duN()}의 재료예요. 둘 다 누르면 한 그릇씩 나와요.`:'친구가 화덕 앞에 오면 재료를 나눠 넣고 한 그릇씩 받을 수 있어요.'),pot,p,row,ing);pbSet()}

/* 인디언 포커 */
let cardR=null,sugar=0;
const cardNew=r=>{co.card={r,n:R(1e9),b:'',s:sugar};cardR=null;pushPresence(1)};
const cardFoe=()=>{const c=duo('card')?duP().card:null;return c&&num(c.r,1,1e6)===co.card.r?c:null};
const deal=(a,b,r)=>{const q=rng((a%9973+b%9973+r*131)%1e6+1);q();const x=1+(q()*10|0);let y=1+(q()*9|0);if(y>=x)y++;return[x,y]};
function cardCards(f){if(!f){if(!co.card.solo)co.card.solo=deal(co.card.n,7,co.card.r);return co.card.solo}const [x,y]=deal(co.card.n,num(f.n,0,1e9),co.card.r);return duR()?[y,x]:[x,y]}
function cardSync(){if(panel?.t!=='card'||!co.card)return;const c=duo('card')?duP().card:null;
  if(c&&num(c.r,1,1e6)>co.card.r&&!(co.card.b&&!cardR))cardNew(c.r);
  const f=cardFoe();if(f&&co.card.b&&(f.b==='go'||f.b==='fold')&&!cardR){const [m,y]=cardCards(f);cardEnd(m,y,co.card.b,f.b,true)}cardUI()}
function cardEnd(m,y,a,b,d){let v=0,t;if(a==='fold'&&b==='fold'){t='둘 다 접었다. 카드를 보고 같이 웃었다.'}else if(a==='fold'){v=-1;t='내가 접었다.'}else if(b==='fold'){v=1;t='상대가 접었다.'}else{v=m>y?2:-2;t=m>y?'내 카드가 더 높다!':'상대 카드가 더 높다.'}
  sugar+=v;cardR={m,y,t,v,d};co.card.s=sugar;feel(0,4);if(d)duUp(1);if(v>0){add('sugar',v);ding()}save()}
function cardPick(b){if(co.card.b)return;co.card.b=b;if(!duo('card')){const [m,y]=cardCards(null);setTimeout(()=>{if(panel?.t!=='card'||cardR)return;cardEnd(m,y,b,m>=7&&Math.random()<.7||m>=4&&Math.random()<.3?'fold':'go',false);cardUI()},900)}pushPresence(1);cardSync()}
function cardUI(){const B=$('pB'),d=duo('card'),f=cardFoe(),who=d?duN():'차장',wait_=d&&!f,[m,y]=wait_?[0,0]:cardR?[cardR.m,cardR.y]:cardCards(f);
  if(pbSkip('card',[d,who,m,y,wait_,cardR,co.card.r,co.card.b,sugar,d&&duP().card?.s],()=>panel?.t==='card'&&co.card&&cardUI()))return;
  const fig=(n,open,cap)=>{const q=el('figure'),k=el('div','pc'+(open?'':' back'),open?n:'?');q.append(k,el('figcaption','',cap));return q};
  const T=el('div','tablec');T.append(fig(m,!!cardR,`${G.name} (내 이마)`),fig(y,!wait_,who));
  const p=el('p','center',wait_?`${josa(who,'이','가')} 다음 판을 준비하고 있어요.`:cardR?`${cardR.t} ${cardR.v>0?`각설탕 ${cardR.v}개를 얻었다.`:cardR.v<0?'괜찮다. 각설탕은 줄지 않는다.':''}`:co.card.b?`${josa(who,'이','가')} 고민하고 있어요.`:'내 카드만 안 보여요. 상대 카드를 보고 정하세요. 숫자가 높은 쪽이 이깁니다.');
  const r=el('div','row center');if(cardR)r.append(btn('다음 판',()=>{cardNew(co.card.r+1);cardSync()},'go'));else if(!wait_)r.append(btn('맞선다',()=>cardPick('go'),'go',!!co.card.b),btn('접는다',()=>cardPick('fold'),'',!!co.card.b));
  B.replaceChildren(T,p,r,el('p','sub center',`오늘 점수 ${sugar>0?'+':''}${sugar}${d?` · ${duN()} ${num(duP().card?.s,-999,999)}`:' · 친구가 앉으면 친구와 겨룹니다'}`));pbSet()}

/* 매점 */
let shopTab='buy';
for(const k in SEEDP)PRICE['seed_'+k]=Math.max(1,SEEDP[k]>>1);Object.assign(PRICE,{cocoa:2,bung:2,lemon:2,skewer:2,milk:1,cake:2});
/* 어느 마을 물건인지: 다른 마을에 가져가면 절반을 더 쳐준다 */
const homeOf=k=>{const q=k.replace('seed_','');return VIL.findIndex((v,i)=>v.seeds.includes(q)||v.fish.includes(q)||v.snack===q||FORAGE[i].includes(q)||SPEC[i]===q)};
const sellAt=(k,vs)=>{const h=homeOf(k);return vs&&h>=0&&h!==line().k?Math.max(1,Math.round(PRICE[k]*.65)):Math.max(1,Math.round(PRICE[k]*.45))};
function shopUI(){const vs=panel?.t==='vshop',V=VIL[line().k],B=$('pB'),g=el('div','goods'),row=(k,sub,...b)=>{const d=el('div');d.innerHTML=iconSvg(k);const t=el('div','',ITEMS[k][0]);t.append(el('small','',sub));const r=el('div','row');r.append(...b);d.append(t,r);g.append(d)};
  const tabs=el('div','row');for(const [k,t] of [['buy','산다'],['sell','판다']]){const b=btn(t,()=>{shopTab=k;shopUI()});b.setAttribute('aria-pressed',shopTab===k);tabs.append(b)}
  const buy=(k,c,sub)=>row(k,sub,btn(`${c}닢에 산다`,()=>{if(G.won<c)return;G.won-=c;add(k);shopUI();renderUI()},'go',G.won<c));
  if(shopTab==='buy'){for(const k in TOOLP)if(k!=='shovel'||vs&&line().k===2)buy(k,TOOLP[k],`${TOOLT[k]}${G.items[k]?' · 가지고 있다':''}`);for(const k of vs?V.seeds:['potato','tea'])buy('seed_'+k,SEEDP[k],`${CROPS[k][0]}분이면 자란다`);if(vs){buy(V.snack,5,ITEMS[V.snack][1]);for(const k of enSold('v'+line().k))buy(k,ENERGY[k].c,ITEMS[k][1]);if(line().k===1)for(const k in LAMPS)buy(k,LAMPS[k].cost,ITEMS[k][1])}}
  else for(const k of Object.keys(G.items).filter(k=>PRICE[k]||TOOLP[k])){const c=TOOLP[k]?TOOLP[k]/2:sellAt(k,vs),n=G.items[k],sell=m=>{if((G.items[k]||0)<m)return;add(k,-m);if(!G.items[k]&&P.hold?.k===k)P.hold=null;G.won+=c*m;save();bell(hz(16),0,.08,.4);shopUI();renderUI()};row(k,`가진 것 ${n}개${!TOOLP[k]&&c>sellAt(k)?' · 멀리서 온 물건':''}`,btn(`${c}닢에 판다`,()=>sell(1)),...(n>1?[btn('모두',()=>sell(n))]:[]))}
  if(!g.children.length)g.append(el('p','','팔 물건이 없다.'));
  B.replaceChildren(tabs,el('p','sub',`가진 은화 ${G.won}닢. ${shopTab==='sell'?vs?'다른 마을에서 난 물건은 조금 더 쳐준다.':'“뭐든 산다냥. 마을에 가져가면 더 쳐줄지도 모른다냥.”':vs?'이 마을 씨앗은 여기서만 판다.':'“마을마다 파는 씨앗이 다르다냥.”'}`),g)}
/* 지역 의상실 */
let tailorAt=0;
const isSp=a=>a>9&&a<20,SHOPN={4:'목욕 바구니',5:'고양이 용품',7:'도박칸 옷걸이',8:'식당칸 유니폼 옷장',20:'다리 끝 잠수 가게'},shopName=a=>isSp(a)?`${VIL[a-10].n} 특산품 교환`:SHOPN[a]||VIL[a===6?4:a].tailor;
const dressed=a=>{if(!a)return a;const [u,c]=a.split('#'),q=(c||'').split('.');while(q.length<8)q.push(0);q[8]=1;return u+'#'+q.join('.')};
const owned=(q,i,t)=>!q.gone&&(q.at===undefined||!!G.own[t]?.includes(i));
const rowOf=(...b)=>{const r=el('div','col');r.append(...b);return r};
function tailorUI(){const B=$('pB'),g=el('div','goods wear');for(const [t,L] of [['o',OUTFITS],['t',HATS],['n',SCARVES],['r',TAILS]])L.forEach((q,i)=>{if(q.at!==tailorAt)return;const d=el('div'),c=el('canvas'),sp=sprite({...G.look,[t]:i,...(t==='t'&&G.look.t!==i?{x:0,y:hatY(i)}:{})},t==='o'?dressed(G.art):G.art);c.width=c.height=50;c.getContext('2d').drawImage(sp.f[0],0,0);const n=el('div','',q.n);n.append(el('small','',{o:'옷',t:'모자·장식',n:'목도리·목걸이',r:'꼬리·날개'}[t]));const has=owned(q,i,t),worn=wearing(t,i);
    d.append(c,n,has?rowOf(btn('선물',()=>{giveWear(t,i);tailorUI()},'',!F),btn(worn?'벗는다':'입는다',()=>{worn?unwear(t):wear(t,i);save();pushArt();tailorUI();renderUI()})):q.sp?btn(`${q.sp}개와 교환`,()=>{const k=SPEC[tailorAt-10];if((G.items[k]||0)<q.sp)return;add(k,-q.sp);(G.own[t]||=[]).push(i);wear(t,i);log(`${josa(ITEMS[k][0],'을','를')} ${josa(q.n,'과','와')} 바꿔서 바로 입었다.`);toast(`${josa(q.n,'을','를')} 얻었어요!`);save();ding();pushArt();tailorUI();renderUI()},'go',(G.items[SPEC[tailorAt-10]]||0)<q.sp):btn(`${q.cost}닢에 산다`,()=>{if(G.won<q.cost)return;G.won-=q.cost;(G.own[t]||=[]).push(i);wear(t,i);log(`${josa(q.n,'을','를')} 사서 바로 입었다.`);save();ding();pushArt();tailorUI();renderUI()},'go',G.won<q.cost));g.append(d)});
  B.replaceChildren(el('p','sub',isSp(tailorAt)?`가진 ${ITEMS[SPEC[tailorAt-10]][0]} ${G.items[SPEC[tailorAt-10]]||0}개. ${VIL[tailorAt-10].n}의 ‘${SPG[tailorAt-10].n}’ 놀이를 하면 가장 많이 모인다. 분홍빛으로 반짝이는 것을 줍거나, 물고기를 낚거나, 주민의 부탁을 들어줘도 된다. 친구에게 선물 받아도 된다.`:`가진 은화 ${G.won}닢. 물고기, 작물, 기념품을 팔거나 마을 사람의 부탁을 들어주면 은화를 벌 수 있다. 산 옷은 ‘꾸미기’에서 언제든 갈아입는다.`),...(isSp(tailorAt)&&G.room==='st'&&line().k===tailorAt-10?[btn(`${SPG[tailorAt-10].n} 하러 가기`,()=>open_('spec'),'go')]:[]),...(isSp(tailorAt)?[btn('특산품 선물하기',()=>{spgK=SPEC[tailorAt-10];open_('gift')})]:[]),g)}

/* 꾸미기 */
let draw=null,hatT=0;
STEPS.push(()=>{if(!on||G.hs1)return;G.hs1=1;if(hatY(G.look.t)&&!G.look.x&&!G.look.y){G.look.y=hatY(G.look.t);last.me='';pushPresence(1);renderUI()}save()});
function hatMove(x,y){if(!G.look.t)return;const l=normLook({...G.look,x:(G.look.x||0)+x,y:(G.look.y||0)+y});G.look.x=l.x;G.look.y=l.y;const c=document.querySelector('#pB .pv canvas'),sp=sprite(G.look,G.art);if(c&&sp){const g=c.getContext('2d');g.clearRect(0,0,50,50);g.drawImage(sp.f[0],0,0)}clearTimeout(hatT);hatT=setTimeout(()=>{save();pushPresence(1);renderUI()},150)}
/* 머리 모양, 머리색, 눈, 피부는 버튼을 누르면 고르는 창이 그 아래에 뜬다 */
let pickAt='';
function pickers(done){const d=el('div','picks'),K=LKS();
  for(const [k,t,L] of K){const q=L[lkGet(G.look,k)],b=btn('',()=>{pickAt=pickAt===k?'':k;studioUI()},'pk'),v=el('b');if(!q.n){const i=el('i');i.style.background=q[1];v.append(i)}v.append(q.n||q[0]);b.append(el('small','',t),v,el('u','','▾'));b.setAttribute('aria-expanded',pickAt===k);d.append(b)}
  const o=K.find(q=>q[0]===pickAt);if(o){const [k,t,L]=o,p=el('div','pkpop'+(L[0].n?' pic':''));p.setAttribute('role','group');p.setAttribute('aria-label',t);L.forEach((q,i)=>{if(q.gone)return;const b=btn('',()=>{lkSet(G.look,k,i);const y=p.scrollTop;done();const z=document.querySelector('.pkpop');if(z)z.scrollTop=y});if(q.n)b.append(lookPic(G.look,k,i),q.n);else{const s=el('i');s.style.background=q[1];b.append(s,q[0])}b.setAttribute('aria-pressed',lkGet(G.look,k)===i);p.append(b)});p.style.setProperty('--at',K.indexOf(o));d.append(p)}return d}
function studioUI(){if(draw)return dotUI();const B=$('pB'),w=el('div','studio'),left=el('div'),pv=el('div','pv'),c=el('canvas');c.width=c.height=50;pv.append(c);left.append(pv);const g=c.getContext('2d',{willReadFrequently:true});
  const paint=()=>{const sp=sprite(G.look,G.art);g.clearRect(0,0,50,50);if(sp)g.drawImage(sp.f[0],0,0)};
  const right=el('div'),grp=(t,list,key,sw)=>{const d=el('div','grp'),r=el('div','row');d.append(el('span','',t));list.forEach((q,i)=>{if('otnr'.includes(key)&&!owned(q,i,key))return;const v=key==='b'?q[0]:i,b=btn(Array.isArray(q)?key==='b'?q[1]:q[0]:q.n,()=>{'otnr'.includes(key)?wear(key,v):G.look[key]=v;draw=null;save();pushArt();studioUI();renderUI()});if(sw){const s=el('i');s.style.background=q[1];b.prepend(s)}b.setAttribute('aria-pressed','otnr'.includes(key)?wearing(key,v):G.look[key]===v);r.append(b)});if(key==='o'&&G.art){const b=btn('내 그림 옷',()=>{unwear('o');draw=null;save();pushArt();studioUI();renderUI()});b.setAttribute('aria-pressed',artQ()[8]!=='1');r.prepend(b)}d.append(r);right.append(d)};
  right.append(pickers(()=>{save();pushArt();studioUI();renderUI()}));grp('옷',OUTFITS,'o');grp('모자',HATS,'t');grp('목도리',SCARVES,'n');grp('꼬리·날개',TAILS,'r');right.append(lcGrp());
  const r=el('div','row');r.style.marginTop='9px';
  {const f=el('input');f.type='file';f.accept='image/*';f.hidden=true;f.onchange=async()=>{const im=await fileImg(f.files[0]);if(!im)return;const q=document.createElement('canvas');q.width=q.height=50;const h=q.getContext('2d');h.imageSmoothingEnabled=false;const z=Math.min(1,50/im.width,50/im.height),a=Math.round(im.width*z),b=Math.round(im.height*z);h.drawImage(im,(50-a)>>1,50-b,a,b);setArt(q.toDataURL(),true);save();pushArt();setTimeout(studioUI,80);if(G.art.length>=3900)toast('색이 아주 많은 그림이라 친구 화면에는 기본 도트로 보여요')};
    r.append(btn('도트 직접 찍기',dotOpen,'gddot'),btn('50×50 그림 넣기',()=>f.click()),f);if(G.art)r.append(btn('기본으로',()=>{setArt('');save();pushArt();studioUI();renderUI()}));else if(G.artOld)r.append(btn('내 그림 다시 쓰기',()=>{G.art=G.artOld;fixArt();save();pushArt();studioUI();renderUI()}));if(G.photo)r.append(btn('프로필 사진 지우기',()=>{G.photo='';save();pushArt();last.me='';studioUI();renderUI()}))}
  if(!draw&&G.look.t){const p=el('div','hatpad gdhat');p.append(el('span','','모자 위치 · 화살표 키로도 움직여요'));for(const [t,x,y,a] of [['▲',0,-1,'위로'],['◀',-1,0,'왼쪽으로'],['▶',1,0,'오른쪽으로'],['▼',0,1,'아래로']]){const b=btn(t,()=>hatMove(x,y));b.className='h'+(x?x<0?'l':'r':y<0?'u':'d');b.setAttribute('aria-label','모자 '+a);p.append(b)}const z=btn('처음 위치',()=>{G.look.x=0;G.look.y=hatY(G.look.t);hatMove(0,0)});z.className='hz';p.append(z);left.append(p)}
  if(on&&!draw&&ownedWears().length)r.append(btn('옷 선물하기',()=>open_('wgift')));left.append(r,el('p','sub',G.art?'직접 꾸민 얼굴은 그대로 두고 고른 부분만 바꿔요. 넣은 그림은 옷과 모자만 갈아입을 수 있어요.':'마을 의상실과 온천칸에서 옷을 사면 여기에 늘어나요.'));w.append(left,right);B.replaceChildren(w);paint()}
const fileImg=f=>new Promise(r=>{if(!f)return r(null);const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{r(im);URL.revokeObjectURL(u)};im.onerror=()=>{toast('이 파일은 그림으로 열 수 없어요');r(null)};im.src=u});
$('myPhoto').onclick=()=>$('photoIn').click();
$('photoIn').onchange=async e=>{const im=await fileImg(e.target.files[0]);e.target.value='';if(!im)return;const c=mkc(96,96),g=c.getContext('2d'),s=Math.min(im.width,im.height);g.drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,96,96);let q=.8,u;do{u=c.toDataURL('image/jpeg',q);q-=.1}while(u.length>3800&&q>.05);G.photo=u;save();pushArt();last.me='';renderUI()};

/* 패널 열고 닫기 */
let panel=null;
const XUI={wgift:()=>wgiftUI()};
const PT={wgift:'옷 선물하기',piano:'피아노',star:'망원경',pot:'화덕',card:'카드 탁자',shop:'고양이 매점',studio:'캐릭터 꾸미기',vshop:'마을 가게',tailor:'의상실',map:'지도'};
function open_(t){if(!on)return;keys.clear();P.go=null;if(t==='map')return mapOpen();P.fish=null;$('talk').hidden=true;panel={t,act:['piano','star','pot','card','gun','slot','rhy','wheel','board'].includes(t)?t:''};$('panel').hidden=false;$('pT').textContent=t==='tailor'?shopName(tailorAt):t==='vshop'?VIL[line().k].shop[0]:PT[t];draw=null;const p=panel.act&&duo(panel.act)?duP():null;
  if(t==='piano'){co.pn={e:1,s:0,p:0,n:0,q:Date.now()%1e8};pianoUI()}
  if(t==='star'){starUI();starT=Date.now();co.star=p?.act==='star'&&p.star&&CONST[p.star.c]?{e:num(p.star.e,0,9e15),c:p.star.c,ed:[],pt:-1}:null;if(!co.star)starNew();starSel=-1}
  if(t==='card'){sugar=0;cardNew(p?.act==='card'?num(p.card?.r,1,1e6,1):1);cardUI()}
  if(t==='pot')potUI();if(t==='shop'||t==='vshop')shopUI();if(t==='tailor')tailorUI();if(t==='studio'){pickAt='';studioUI();dock()}if(t==='slot')slotUI();if(t==='gun')gunOpen();if(t==='rhy')rhOpen();if(t==='paint')paintUI();if(t==='view')viewUI();XUI[t]?.();
  pushPresence(1);coSync();renderUI();$('pX').focus({preventScroll:true})}
/* 꾸미기 창은 첫 화면에서도 게임 안에서도 큰 창으로 띄운다: 패널을 잠깐 옮겨 왔다가 닫으면 제자리로 돌려놓는다 */
let docked=false;
function dock(){const d=$('dressDlg');docked=true;d.append($('panel'),$('toasts'));$('panel').hidden=false;if(!d.open)d.showModal()}
function close_(){if(!panel)return;if(docked){docked=false;dotEnd();$('flash').after($('toasts'));$('led').after($('panel'));$('dressDlg').close();if(!on){panel=null;$('panel').hidden=true;pv();return charsUI()}}if(panel.t==='pot')co.pot={it:[],rdy:'',done:co.pot.done};if(panel.t==='card')standUp();panel=null;$('mapov').hidden=true;co.star=co.pn=co.card=co.gun=co.rhy=null;$('panel').hidden=true;pushPresence(1);renderUI()}
$('pX').onclick=close_;

/* ===== 조작 ===== */
const keys=new Set(),KEYM={KeyW:'up',ArrowUp:'up',KeyS:'down',ArrowDown:'down',KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right'};
const playable=()=>on&&!G.guest&&!S.busy&&!panel&&!P.lie&&!P.rid&&!P.pit&&!P.kt&&!snwIn()&&!P.nol&&!P.yank&&!busyT()&&!fallen()&&!dunked()&&!iced()&&$('talk').hidden&&!document.querySelector('dialog[open]');
let byPtr=false;addEventListener('pointerdown',()=>byPtr=true,true);addEventListener('keydown',e=>{if(e.key==='Tab')byPtr=false},true); // 마우스로 누른 단추에 초점이 남아 있어도 Enter로 대화창을 연다
const typing=e=>/INPUT|TEXTAREA|SELECT/.test(e.target.tagName);
addEventListener('keydown',e=>{
  if(!on&&$('dressDlg').open&&!typing(e)&&!draw&&G.look.t&&e.key.startsWith('Arrow')){e.preventDefault();return hatMove((e.key==='ArrowRight')-(e.key==='ArrowLeft'),(e.key==='ArrowDown')-(e.key==='ArrowUp'))}
  if(e.isComposing||typing(e)||e.ctrlKey||e.metaKey||e.altKey||!on)return;
  if(e.key==='Escape')return panel?close_():closeTalk();
  if(panel?.t==='rhy'&&rhKey(e))return;if(panel?.t==='spec'&&specKey(e))return;
  if(panel?.t==='studio'&&!draw&&G.look.t&&e.key.startsWith('Arrow')){e.preventDefault();return hatMove((e.key==='ArrowRight')-(e.key==='ArrowLeft'),(e.key==='ArrowDown')-(e.key==='ArrowUp'))}
  if(panel?.t==='piano'&&/^[1-8]$/.test(e.key)&&!e.repeat)return pianoPlay(e.key-1);
  if(e.key==='Enter'&&!e.repeat&&$('talk').hidden&&(e.target.tagName!=='BUTTON'||panel&&byPtr)){e.preventDefault();return chatShow(true)}
  if(e.code==='KeyM'&&!e.repeat&&(panel?.t==='map'||playable()))return panel?close_():open_('map');
  if(P.mg&&!panel&&$('talk').hidden&&(KEYM[e.code]||e.code==='KeyE'||e.code==='Space')){e.preventDefault();if(!e.repeat)KEYM[e.code]?mgOff():mgPress();return}
  if(P.tr&&!panel&&$('talk').hidden&&(KEYM[e.code]||e.code==='KeyE'||e.code==='Space')){e.preventDefault();if(!e.repeat)KEYM[e.code]?trOff():trPress();return}
  if(P.nol&&!panel&&$('talk').hidden&&(KEYM[e.code]||e.code==='KeyE'||e.code==='Space')){e.preventDefault();if(!e.repeat)KEYM[e.code]?nolOff():nolPress();return}
  if(P.pit?.hide&&!panel&&$('talk').hidden&&KEYM[e.code]&&!e.repeat){e.preventDefault();return Date.now()-P.pit.at>700?pitOut():0}
  if((P.rid||P.pit||snwIn()||P.kt)&&!panel&&$('talk').hidden&&(e.code==='KeyE'||e.code==='Space')){e.preventDefault();if(!e.repeat)struggle();return}
  if(P.lie&&e.code==='KeyF'&&!e.repeat&&canRise()){e.preventDefault();return pushOut()}
  if(canRise()&&(KEYM[e.code]||e.code==='KeyE'||e.code==='Space')&&!e.repeat){e.preventDefault();getUp();if(KEYM[e.code])keys.add(KEYM[e.code]);return}
  if(!playable())return;
  if(e.key==='Shift')keys.add('run');if(KEYM[e.code]){e.preventDefault();keys.add(KEYM[e.code]);P.go=null}
  if(P.fish){if((e.code==='KeyE'||e.code==='Space')&&!e.repeat){e.preventDefault();reel()}return}
  if(e.code==='KeyF'&&!e.repeat)return toolUse()||throwBall();
  if(e.code==='KeyG'&&!e.repeat&&beeOn(G.look))return sting();
  if(e.code==='KeyQ'&&!e.repeat)return sip();
  if(e.code==='KeyC'&&!e.repeat)return takePhoto();
  if(e.code==='KeyE'&&!e.repeat&&(P.sit?.bath||P.sit?.tub)){e.preventDefault();P.go=null;return standUp()}
  if(e.code==='KeyE'&&!e.repeat&&near){e.preventDefault();if(Date.now()<mashT)return;return interact(near)}
  if(e.code==='KeyE'&&!e.repeat&&P.carry&&Date.now()>mashT){e.preventDefault();putDown()}});
addEventListener('keyup',e=>{if(e.key==='Shift')keys.delete('run');keys.delete(KEYM[e.code])});
/* 오른쪽 버튼 메뉴가 열려 있는 동안에는 키를 떼도 브라우저가 알려 주지 않아서 캐릭터가 계속 걷는다.
   게임 화면 위나 걷는 중에는 메뉴를 열지 않고, 글이나 사진 위처럼 메뉴가 필요한 곳에서는 누르고 있던 키를 모두 놓은 것으로 친다 */
const keysOff=()=>{for(const ms of [0,80,250])setTimeout(()=>dispatchEvent(new Event('blur')),ms)};
addEventListener('contextmenu',e=>{const t=e.target;if(!on)return;if(!typing(e)&&t.tagName!=='IMG'&&!String(getSelection())&&(t.closest?.('#screen')||keys.size))return e.preventDefault();keysOff()},true);
/* 파이어폭스는 Shift와 함께 누르면 막아도 메뉴가 열리고, 맥은 Command를 누른 동안 뗀 키를 알려 주지 않는다 */
addEventListener('pointerdown',e=>{if(e.button===2&&e.shiftKey&&/Firefox/.test(navigator.userAgent))keysOff()},true);addEventListener('keyup',e=>{if(e.key==='Meta')keys.clear()});
addEventListener('blur',()=>keys.clear());document.addEventListener('focusin',e=>{if(typing(e))keys.clear()});
for(const b of document.querySelectorAll('.dpad button')){b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);if(canRise())getUp();if(playable()){P.go=null;keys.add(b.dataset.d)}};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>keys.delete(b.dataset.d)}
$('actBtn').onclick=()=>{if(P.mg&&!panel)return mgPress();if(P.tr&&!panel)return trPress();if(P.nol&&!panel)return nolPress();if((P.rid||P.pit||snwIn()||P.kt)&&!panel)return struggle();if(canRise())return getUp();if(P.fish)reel();else if(P.sit?.bath||P.sit?.tub){P.go=null;standUp()}else if(near)interact(near);else if(P.carry)putDown()};$('snowBtn').onclick=()=>P.mg?mgOff():$('snowBtn').textContent==='던지기'?throwBall():toolUse()||throwBall();$('stingBtn').onclick=()=>{if(!panel)sting()};$('eatBtn').onclick=sip;$('dropBtn').onclick=snowDrop;
let zoom=1;const mcv=$('map'),mg=mcv.getContext('2d'),lo=mkc(2,2),lg=lo.getContext('2d');let cam={x:0,y:0,s:3,d:1};
const zset=z=>zoom=clamp(z,1,2.4);
for(const b of document.querySelectorAll('.zoom button'))b.onclick=()=>zset(zoom*(b.dataset.z>0?1.3:1/1.3));
const atPt=e=>{const b=mcv.getBoundingClientRect(),q=cam.d/cam.s;return[(e.clientX-b.left)*q+cam.x,(e.clientY-b.top)*q+cam.y]};
const hit=e=>{const [x,y]=atPt(e);for(let i=OB.length-1;i>=0;i--){const o=OB[i];if(!o.nohit&&x>=o.x-2&&x<o.x+o.w+2&&y>=o.y-2&&y<o.y+o.h+3)return o.to?OB.find(q=>q.t===o.to):o.bk?o:hitBk(x,y)||o}return null};
/* 놀이판(bk) 앞을 사람이 가리고 있어도 놀이판이 눌린다. 몸 전체가 아니라 놀이판과 겹친 자리만 그렇다 */
const hitBk=(x,y)=>OB.findLast(o=>o.bk&&x>=o.x&&x<o.x+o.w&&y>=o.y&&y<o.y+o.h);
mcv.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const o=on&&hit(e),z=on&&!['net','dipper'].includes(P.hold?.k)&&zoFirst(o)&&zoAt(...atPt(e));mcv.style.cursor=o||z?'pointer':'default';tipAt(z?z.o.n:o?o.n:'',e)});mcv.addEventListener('pointerleave',()=>tipAt(''));
function tipAt(t,e){const d=$('tip');d.hidden=!t;if(!t)return;d.textContent=t;d.style.left=Math.min(innerWidth-d.offsetWidth-8,e.clientX+14)+'px';d.style.top=e.clientY+16+'px'}
mcv.addEventListener('click',e=>{if(P.mg&&!panel&&$('talk').hidden)return mgPress();if(P.tr&&!panel&&$('talk').hidden)return trPress();if(P.nol&&!panel&&$('talk').hidden)return nolPress();if((P.rid||P.pit||snwIn()||P.kt)&&!panel&&$('talk').hidden)return struggle();if(canRise())return pinned()?pinShake():getUp();if(!playable())return;tipAt('');if(P.fish?.up)return Date.now()-P.fish.up>900?showOff(P.fish.key):0;if(P.fish)return reel();if(quackAt(...atPt(e)))return;mdClick(...atPt(e));if(!['net','dipper'].includes(P.hold?.k)&&zoFirst(hit(e))&&zoClick(...atPt(e)))return;const o=hit(e);if(o?.act==='sfish'&&Math.hypot(o.x+13-P.x,o.y+8-(P.y-20))<52)return seaGrab(o);if(P.hold?.k==='net'&&netClick(...atPt(e),o))return;if(!o&&P.hold?.k!=='net'&&bugClick(...atPt(e)))return;if(!o&&near?.act==='shore'&&onWater(...atPt(e)))return shoreCast();if(P.hold?.k==='dipper'&&P.hold.w&&o&&(o.act==='friend'||NPCT[o.t])&&Math.hypot(o.x+o.w/2-P.x,(o.y+o.h-P.y)*1.3)<DIPR)return splash(o);if(P.sit?.bath&&o&&(o.act==='friend'||o.gh||NPCT[o.t])&&Math.hypot(o.x+o.w/2-P.x,(o.y+o.h-P.y)*1.3)<DIPR)return tubSplash(o);if(o&&o.act==='friend'){setFocus(o.c);if(G.snow&&G.room==='st')return throwBall(o)}if(o&&(o===near||o.bk&&dist(o)<16&&!P.sit&&!P.hold?.n))return interact(o);const [x,y]=atPt(e),car=CARS[G.room],W=roomW(G.room),H=roomH(G.room);if(pinned())return pinShake();if(tubeClick(o,x,y))return;if(P.sit?.bath&&x>150&&x<410&&y>136&&y<206){P.go={pts:[[0,0]],x:clamp(x,167,393),y:clamp(y+8,166,196),o:null,t:0};P.go.pts=[[P.go.x,P.go.y]];return}standUp();
  if(o){const base=o.y+o.h,c=o.wall?[[o.x+o.w/2,car?128:135]]:[[o.x+o.w/2,base+6],[o.x+o.w/2,o.full?o.y-6:base-(o.dep||9)-3],[o.x-8,base-2],[o.x+o.w+8,base-2]];route(c.filter(([a,b])=>!solid(a,b)).sort((a,b)=>Math.hypot(a[0]-P.x,a[1]-P.y)-Math.hypot(b[0]-P.x,b[1]-P.y))[0]||c[0],o)}
  else route([clamp(x,car?4:12,car?W-4:W-12),clamp(y,G.room==='sea'?64:car?128:135,G.room==='sea'?H-28:H-11)],null)});
/* 길 찾기: 8칸 격자에서 가장 짧은 길, 그다음 곧게 편다 */
function route([tx,ty],o){const C=8,W=Math.ceil(roomW(G.room)/C),H=Math.ceil(roomH(G.room)/C),id=(x,y)=>y*W+x,free=(x,y)=>!solid(x*C+4,y*C+4);
  const sx=clamp(P.x/C|0,0,W-1),sy=clamp(P.y/C|0,0,H-1),prev=new Int32Array(W*H).fill(-1),Q=[id(sx,sy)];prev[Q[0]]=Q[0];let best=Q[0],bd=1e9;
  for(let h=0;h<Q.length;h++){const c=Q[h],x=c%W,y=c/W|0,d=Math.hypot(x*C+4-tx,y*C+4-ty);if(d<bd){bd=d;best=c}if(d<C*.8)break;for(const [i,j] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const a=x+i,b=y+j;if(a<0||b<0||a>=W||b>=H||prev[id(a,b)]>=0||!free(a,b)||i&&j&&(!free(x+i,y)||!free(x,y+j)))continue;prev[id(a,b)]=c;Q.push(id(a,b))}}
  let L=[];for(let c=best;prev[c]!==c;c=prev[c])L.unshift([c%W*C+4,(c/W|0)*C+4]);const clear=(a,b)=>{const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/3);for(let i=0;i<=n;i++)if(solid(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n))return false;return true};
  if(bd<C*1.5&&!solid(tx,ty)||CARS[G.room]&&(tx<12||tx>roomW(G.room)-12))L.push([tx,ty]);const out=[];let p=[P.x,P.y];while(L.length){let i=L.length-1;while(i>0&&!clear(p,L[i]))i--;p=L[i];out.push(p);L=L.slice(i+1)}
  if(!out.length){if(o&&dist(o)<30)interact(o);return}P.go={pts:out,x:out[0][0],y:out[0][1],o,t:0}}
let chatOpen=false,pinned=()=>false,pinShake=()=>{}; // 앉기 고정은 pin.js에서 채운다
function chatShow(v){chatOpen=v;$('chat').hidden=!v;$('chatHint').hidden=v;$('chatLog').classList.toggle('open',v);chatLog(1);if(v){keys.clear();$('chatIn').focus({preventScroll:true})}else $('chatIn').blur()}
if(matchMedia('(pointer:coarse)').matches)$('chatHint').textContent='여기를 눌러 대화창 열기';
$('chatHint').onclick=()=>chatShow(true);
$('chat').onsubmit=e=>{e.preventDefault();const i=$('chatIn'),v=str(i.value,100).trim();if(v){mySay={t:v,at:Date.now()};logC('m',G.name,v,mySay.at);pushPresence(1)}i.value='';chatShow(false)};
$('chatIn').onkeydown=e=>{if(e.key==='Escape'){e.stopPropagation();$('chatIn').value='';chatShow(false)}};$('chatIn').onblur=()=>{if(chatOpen&&!$('chatIn').value.trim())chatShow(false)};

/* ===== 움직임 ===== */
let near=null,nearKey='',nearC=null,spdMul=()=>1,rkOff=()=>null; // spdMul: 에너지 음료 (energy.js)
function step(dt){
  if(P.hold&&P.hold.k!=='dipper'&&!P.hold.n&&!G.items[P.hold.k])P.hold=null;if(P.bal.some(k=>!G.items[k]))P.bal=P.bal.filter(k=>G.items[k]);
  OB=objs();const L=line();ballStep();if(P.sit&&Date.now()-P.sit.at>500)seatSync();
  fishStep(dt);lifeStep(dt);
  if(P.lie){const a=G.pep<100;G.pep=Math.min(100,G.pep+dt*.012);G.warm=Math.min(100,G.warm+dt*.003);G.calm=Math.min(100,G.calm+dt*.003);if(a&&G.pep>=100){log('기운이 가득 찼다. 더 누워 있어도 된다.');toast('기운이 가득 찼어요')}}
  if(behind()&&(!L.moving||Date.now()-beganAt<20000))wakeBed();else if((G.room==='st'||G.room==='sea'||G.room==='obs'||G.room==='sub'&&!G.tut)&&L.moving){go('cabin',520,136);say('차장','“출발합니다. 발 조심하시고요.”\n차장이 손을 잡아 열차에 태워 주었다.')}
  let dx=0,dy=0;const ok=playable();
  if(ok){dx=keys.has('right')-keys.has('left');dy=keys.has('down')-keys.has('up');
    if(!dx&&!dy&&P.go){const g=P.go,ex=g.x-P.x,ey=g.y-P.y,d=Math.hypot(ex,ey);g.t+=dt;if(d<3&&g.pts.length>1){g.pts.shift();[g.x,g.y]=g.pts[0]}else if(d<3||g.t>30000||g.stuck>350){P.go=null;if(g.o){const o=OB.find(q=>q.n===g.o.n&&q.x===g.o.x)||OB.find(q=>q.act==='friend'&&q.c===g.o.c);if(o&&dist(o)<34)interact(o)}}else{dx=ex/d;dy=ey/d}}}
  if(P.sit?.tub){tubeMove(dx,dy,dt);dx=dy=0}
  if(P.sit?.bath){const q=P.sit;if(dx||dy){const n=Math.hypot(dx,dy),v=.038*dt,x=P.x,y=P.y;q.mv=1;if(Math.abs(dx)>.2)P.face=dx>0?1:-1;P.x=clamp(P.x+dx/n*v,167,393);P.y=clamp(P.y+dy/n*v,166,196);if((q.wv=(q.wv||0)+dt)>170&&(x!==P.x||y!==P.y)){q.wv=0;puff(P.x-P.face*12,P.y+2,'#e6fbf5',2)}
      const ud=dy>0&&P.y>=196||dy<0&&P.y<=166,lr=dx>0&&P.x>=393?1:dx<0&&P.x<=167?-1:0;q.out=(ud||lr)&&!P.go?(q.out||0)+dt:0;if(q.out>700){const y=P.y;standUp();if(!ud){P.x=lr>0?432:128;P.y=y}}}else q.out=0;dx=dy=0}
  if(P.fish?.key){dx=dy=0;P.go=null}
  P.walk=!!(dx||dy);
  if(P.walk){standUp();P.fish=null;const run=(keys.has('run')||P.go)&&G.pep>4,v=.062*(P.carry?.85:ZO.get(G.pid)?.ride===3?ZMT[ZO.get(G.pid).k][0]:1)*(run&&keys.has('run')?1.8:run?1.25:1)*spdMul()*dt/(P.go?1:dx&&dy?1.414:1);if(keys.has('run'))G.pep=Math.max(0,G.pep-dt*.008);if(Math.abs(dx)>.2)P.face=dx>0?1:-1;
    const x0=P.x,y0=P.y,stuck=solid(P.x,P.y);if(stuck||!solid(P.x+dx*v,P.y))P.x+=dx*v;if(stuck||!solid(P.x,P.y+dy*v))P.y+=dy*v;const car=!!CARS[G.room];P.y=clamp(P.y,G.room==='sea'?62:car?127:134,roomH(G.room)-10);
    if(P.go&&Math.hypot(P.x-x0,P.y-y0)<v*.4)P.go.stuck=(P.go.stuck||0)+dt;
    if(car){const i=ORDER.indexOf(G.room),W=roomW(G.room);if(P.x>W-11){if(i<ORDER.length-1)go(ORDER[i+1],16,P.y);else{P.x=W-11}}else if(P.x<11){if(i>0)go(ORDER[i-1],roomW(ORDER[i-1])-16,P.y);else P.x=11}}else P.x=clamp(P.x,10,roomW(G.room)-10)}
  else if(!P.lie&&G.pep<100)G.pep=Math.min(100,G.pep+dt*.003);
  dropFix();eachF(()=>{if(F.room===G.room){if(!Fpos||Math.hypot(Fpos.x-F.x,Fpos.y-F.y)>150)Fpos={x:F.x,y:F.y};const q=1-Math.exp(-dt/90);Fpos.x+=(F.x-Fpos.x)*q;Fpos.y+=(F.y-Fpos.y)*q}else Fpos=null});
  playStep(dt);for(const f of STEPS)f(dt);
  near=null;if(ok&&!P.sit&&!P.fish){let b=16,pd=38,pn=null;for(const o of OB){if((o.act==='friend'||o.act==='ghost')&&near&&!shvOf(o)||!o.act)continue;const D=dist(o),d=D-(o.c||o.gh?D<24&&shvOf(o)?60:snwOf(o)>0?10:0:0)-(o.rch||0);if(d<b){b=d;near=o}if(o.act==='pit'&&d<pd){pd=d;pn=o}}if(pn&&(P.carry||pitWho(pn.i)&&!pitWho(pn.i).hide))near=pn;if(near?.act!=='pit'&&!shvOf(near))near=shoreObj(near)}
  const k=(near?near.n+(near.c?fOf(near.c)?.pid:near.gk??near.x)+menuKey(near)+onKey(near):'')+G.room+(P.sit?1:0)+ok+G.tut+fishSt()+(iced()?1:0)+playKey();if(k!==nearKey){nearKey=k;if(near?.c&&near.c!==nearC)setFocus(near.c);nearC=near?.c||null;renderUI()}
}
const menuKey=o=>o.sub?'w'+menuKey(o.sub)+o.sub.n:o.c||o.gh?Math.round(snwOf(o))+(shvOf(o)?'v':'')+(o.c&&fOf(o.c)?.p.af?'z':''):o.act==='event'?evAt(o.i)+'j'+jarGot(o.i):o.act==='pit'?Math.floor(pitWho(o.i)?.n??-1)+'p'+o.i:o.act==='exit'||o.act==='depart'?line().moving:o.act==='plant'?stageOf(G.farm[o.i]):'';
const dist=o=>Math.hypot(Math.max(o.x-P.x,0,P.x-o.x-o.w),Math.max((o.wall?126:o.t==='bath'?o.y:o.y+o.h-(o.bk?o.dep||9:8))-P.y,0,P.y-(o.wall?130:o.y+o.h)));

/* 손에 드는 도구의 그림. 그렸으면 true */
function toolDraw(g,x,y,f,o,look,t){const k=o.hold?.k;if(k==='net')netDraw(g,x,y,f,o.sw,look);else if(k==='shovel')shvDraw(g,x,y,f,o,look);else if(k==='rod')rodDraw(g,x,y,f,o.cast,look,t);else if(k==='dipper')dipDraw(g,x,y,f,o.dip,(o.hold.w??o.hold.n<DIPMAX)&&(bbHex(o.hold.wc)||1),look,t);else if(LAMPS[k])lampDraw(g,x,y,f,k,o,look,t);else if(BALN[k])balDraw(g,x,y,f,k,o,look,t);else if(COTN[k])cotHeld(g,x,y,f,o.hold,look);else return false;return true}

/* ===== 그리기 ===== */
const BATHB=201; // 온천탕 물이 끝나는 줄
let parts=[];const puff=(x,y,c,n)=>{for(let i=0;i<n;i++)parts.push({x,y,vx:(Math.random()-.5)*60,vy:-20-Math.random()*40,g:90,l:.9,c})};
const CARY=38;
/* 침대에 누운 모습: 머리는 베개에, 목 아래는 이불 속에 */
function drawSleeper(g,sps,o,t){const X=o.x,Y=o.y,two=sps.length>1,b=Math.sin(t/900)>0?1:0,l=mix(o.c,'#ffffff',.3);
  sps.forEach((sp,i)=>{g.save();g.beginPath();if(two&&!i)g.rect(X-12,Y-40,48,64);else{g.rect(X-12,Y-40,48,79);g.rect(X-12,Y+39,43,14)}g.clip();g.translate(X+28+(two?Math.round(Math.sin(t/26+i*2)):0),Y+21+(two?i?8:-13:0));g.rotate(-Math.PI/2);g.drawImage(sp.f[3],-25,-37);g.restore()});
  g.save();if(two){g.translate(Math.round(Math.sin(t/28)),0);px(g,X+31,Y-7,40,22,mix(o.c,'#000000',.14));px(g,X+33,Y-9,36,2,o.c);px(g,X+31,Y-7,5,22,l)}
  px(g,X+31,Y+13-b,42,27+b,o.c);px(g,X+33,Y+11-b,38,2,o.c);px(g,X+31,Y+13-b,5,27+b,l);px(g,X+36,Y+34,37,1,GOLD);for(let x=42;x<72;x+=10){px(g,X+x,Y+19-b,2,2,GOLD);px(g,X+x+4,Y+27-b,2,2,GOLD)}g.restore();px(g,X+72,Y+18,4,28,'#6b4630');px(g,X+31,Y+38,42,5,'#54351f');px(g,X+31,Y+38,42,1,'#7a5136')
  if(two)for(let i=0;i<4;i++){const q=(t/500+i*.25)%1;px(g,X-7-q*4,Y-24+i*15-q*4,2,3,'#a9dcf2');px(g,X+77+(Math.sin(t/30+i)>0),Y-4+i*10,3,1,'#fff3cf')}}
let fUp=0;
function fishFight(g,x,y,t,o){const j=Math.sin(t/55),st=FPOW[o.fk]?.[0]||1,yank=Date.now()-(o.pull||0)<90?3:0,bx=x+31+Math.sin(t/170)*(3+st)+j,by=y+1+o.fdy+Math.sin(t/110)*1.5;
  // 물속 그림자와 물보라
  g.fillStyle='rgba(20,40,70,.45)';g.beginPath();g.ellipse(bx+2,by+4,6+st*1.6,2.5+st*.5,Math.sin(t/200)*.3,0,TAU);g.fill();for(let i=0;i<4+st;i++){const q=(t/380+i/(4+st))%1,a=i*2.4+Math.floor(t/380);px(g,bx+Math.cos(a)*q*(8+st),by-Math.sin(q*Math.PI)*(6+st*1.6),q<.5?2:1,q<.5?2:1,i%3?'#ffffff':'#bfe3f2')}
  g.strokeStyle='#e9f7ff';g.lineWidth=.8;g.beginPath();g.ellipse(bx,by+3,9+(t/90)%5,3+(t/200)%2,0,0,TAU);g.stroke();
  // 활처럼 휜 낚싯대
  let px0=0,py0=0;for(let i=0;i<=22;i++){const q=i/22;px0=x+8+q*18;py0=y-15-Math.sin(q*2.5)*17-yank*q+q*q*7+j*q;px(g,px0,py0,q<.35?3:2,2,q<.25?'#4a2f22':i%6?'#8a5c3c':'#d9b56d')}
  g.strokeStyle='#ffffff';g.lineWidth=.7;g.beginPath();g.moveTo(px0+1,py0+1);g.lineTo(bx,by);g.stroke();px(g,x+6,y-15,4,4,'#ffe3d0');
  px(g,x-15,y-33+j,2,3,'#bfe3f2');px(g,x+13,y-36-j,2,3,'#bfe3f2')}
function fishUp(g,x,y,t,ms,o,skin){const q=clamp(ms/650,0,1),e=1-(1-q)**2,X=x+(1-e)*29,Y=y+o.fdy-2-e*(48+o.fdy)-Math.sin(q*Math.PI)*20,c=fishArt(o.fk||'boot'),st=FPOW[o.fk]?.[0]||1;
  if(q===1){g.save();g.translate(x,y-50);g.globalAlpha=.5;g.fillStyle=st>3?'#ffe58a':'#ffffff';for(let i=0;i<8;i++){g.rotate(TAU/8);if(i>1&&i<6)continue;const w=Math.sin(t/300)*.03;g.beginPath();g.moveTo(0,0);g.lineTo(-3,-22-st);g.lineTo(3+w,-22-st);g.fill()}g.restore();px(g,x-9,y-43,4,5,skin);px(g,x+5,y-43,4,5,skin)}
  else for(let i=0;i<7;i++)px(g,X+Math.sin(i*2.1)*7,Y+6+i*3*q,2,2,i%2?'#ffffff':'#bfe3f2');
  g.save();g.translate(Math.round(X),Math.round(Y));g.rotate(q<1?(1-q)*-4.5:Math.sin(t/70)*.12*(ms<1700));g.drawImage(c,-14,-10);g.restore();
  if(q===1)for(let i=0;i<3+st;i++){const a=i*TAU/(3+st)+t/900;if(Math.sin(t/120+i*2)>0){const sx=x+Math.cos(a)*20,sy=y-50+Math.sin(a)*12;px(g,sx-1,sy,3,1,'#fff6c8');px(g,sx,sy-1,1,3,'#fff6c8')}}}
const PLACE=r=>r==='sea'?'바닷속':r==='obs'?'별빛 천문대':r==='st'?VIL[line().k].n:r==='sub'?'승강장':CARS[r]?.n||'다른 칸';
/* 친구가 화면에 보이지 않을 때: 친구의 말을 오른쪽 아래에 띄운다 */
const awayTxt=()=>fsay&&Date.now()-fsay.at<8000?fsay.t:fEmo&&Date.now()-fEmo.at<3200?emoText(fEmo.k,F.p.mu):'';
function awayUI(seen){const B=$('away'),txt=!F||seen?'':awayTxt();if(!txt){if(!B.hidden)B.hidden=true;return}
  const k=txt+F.room+F.name;if(B.dataset.k!==k){B.dataset.k=k;$('awN').textContent=F.name;$('awP').textContent=F.room===G.room?'같은 곳, 화면 밖':PLACE(F.room);$('awT').textContent=txt}face($('awF'),$('awC'),$('awI'),F.look,frArt,frPhoto);B.hidden=false}
const COND={b:'short',h:3,e:1,s:0,o:2,t:3};
function render(t,dt){
  const W=mcv.clientWidth,H=mcv.clientHeight;if(!W||!H)return;const d=Math.min(3,devicePixelRatio||1),cw=Math.round(W*d),ch=Math.round(H*d);if(mcv.width!==cw||mcv.height!==ch){mcv.width=cw;mcv.height=ch}
  const phB=P.sit?.ph&&phOf(P.x,P.y),s=Math.max(1,Math.min(Math.ceil(ch/196*zoom),phB?Math.floor(cw/(phB.w+12)):99,P.mg&&RIDES[P.mg.r].vh?Math.floor(ch/RIDES[P.mg.r].vh):99)),vw=Math.ceil(cw/s)+1,vh=Math.min(roomH(G.room),Math.ceil(ch/s)+1);if(lo.width!==vw||lo.height!==vh){lo.width=vw;lo.height=vh}
  const r=G.room,RW=roomW(r),RH=roomH(r),L=line(),car=CARS[r];
  let [camX,camY]=camAt(),cx=vw>=RW?-(vw-RW)/2:clamp(camX-vw/2,0,RW-vw),cy=clamp(camY-vh*.62,0,RH-vh);cx=Math.round(cx);cy=Math.round(cy);cam={x:cx,y:cy,s,d};
  const g=lg;g.imageSmoothingEnabled=false;px(g,0,0,vw,vh,'#0a0e1e');
  g.save();g.translate(-cx,-cy);g.beginPath();g.rect(0,0,RW,RH);g.clip();
  const labels=[];
  if(car){
    const jy=L.speed>.2&&Math.floor(t/480)%2?1:0;
    const view=(h,k)=>k<0?drawTunnel(h,RW,L.dist,t):drawScene(h,k,RW,L.dist,t,CARY);
    g.translate(0,-CARY);if(L.moving&&L.u<14e3){view(g,L.prev);g.save();g.globalAlpha=L.u/14e3;const q=render.x||=mkc(2,SH);if(q.width!==RW)q.width=RW;const h=q.getContext('2d');h.clearRect(0,0,RW,SH);view(h,L.k);g.drawImage(q,0,0);g.restore()}else view(g,L.sub?-1:L.k);g.translate(0,CARY);
    g.drawImage(carBg(r),0,0);if(jy)px(g,0,RH-6,RW,1,'#1a2345');
    // 창에서 드는 빛
    g.fillStyle=SCENES[L.k].light;g.globalAlpha=L.sub?0:L.k%2?.05:.11;for(const [x,y,w] of car.win){g.beginPath();g.moveTo(x-6,122);g.lineTo(x+w-6,122);g.lineTo(x+w-34,190);g.lineTo(x-34,190);g.fill()}g.globalAlpha=1;
    for(const [x,y] of lampsOf(r))wallLamp(g,x,y);
  }else if(r==='sub'){g.drawImage(platBg('sub'),0,0);if(!S.tw&&(S.train||G.tut===3||!G.tut)){if(!S.train)S.train=Date.now()-9000;const q=Math.min(1,(Date.now()-S.train)/4200),e=1-(1-q)**3;g.drawImage(trainSide(),-1000+850*e|0,36);if(q>=1)px(g,81,56,10,52,'#ffdf9b')}}
  else if(r==='sea')seaBack(g,t);
  else if(r==='obs')oxBack(g,t);
  else{drawScene(g,L.k,RW,0,t);g.drawImage(platBg(L.k),0,0);g.drawImage(villageBg(L.k),0,0);villageWater(g,L.k,t);const tx=pubTX();if(tx!==null)g.drawImage(trainSide(),-150+tx,36);if(!tx&&tx!==null)px(g,81,56,10,52,'#ffdf9b')}
  const list=OB.filter(o=>o.act!=='friend'&&o.t!=='ghost'&&o.t!=='water'&&(o.y-(o.t==='kites'?90:50)<cy+vh&&o.y+o.h>cy)).map(o=>({b:o.wall?0:o.flat?1:o.t==='igseat'?IGY-63:['bath','cushion','pit','nol','mat','mgr','kelp','starmat'].includes(o.t)?1:o.t==='dtube'&&pierNear(o.tx,o.ty)?.6:o.y+o.h,f:()=>{
    if(o.t==='npc')return drawChar(g,sprite(COND),o.x+15,o.y+50,P.x<o.x?-1:1,t);
    if(o.t==='folk')return drawChar(g,sprite(VLOOK[o.k][o.i]),o.x+15,o.y+50,P.x<o.x?-1:1,t+o.i*900);
    if(o.hatch){px(g,o.x,o.y,24,78,'#24366b');px(g,o.x,o.y,24,1,GOLD);px(g,o.x,o.y,1,78,GOLD);px(g,o.x+23,o.y,1,78,GOLD);px(g,o.x+5,o.y+8,14,28,L.moving?'#8fa8d0':'#ffdf9b');px(g,o.x+18,o.y+46,2,8,GOLDL)}
    if(o.t==='door')return;
    if(o.h<60&&!o.wall&&!o.flat&&o.t!=='arcf'&&o.act!=='piano'&&o.t!=='mat'&&o.t!=='mgr'&&o.t!=='heap'&&!/^(wh[bfs]|ig|sl[wg])/.test(o.t)&&o.t!=='dtube'&&o.t!=='duck'&&!(o.t==='pit'&&o.k===4)&&r!=='sea')shade(g,o.x+o.w/2,o.y+o.h,o.w*.48);
    g.save();g.translate(o.x,o.y);DRAW[o.t]?.(g,o,t);g.restore();if(o.text)labels.push([o.text,o.x+o.w/2,o.y+10.5,7.5,'#ecd08e'])}}));
  for(const o of OB)if(NPCT[o.t]&&npcHeld(o))list.push({b:npcAt(o)[1]+.2,f:()=>npcFxDraw(g,o,t)});
  waterFloor(list,g);
  const em=(e,at)=>e&&Date.now()-e.at<3200?e.k:'';
  const me=em(myEmo);
  const blush=(x,y,a)=>{px(g,x-11,y-16,5,2,`rgba(240,96,96,${a})`);px(g,x+7,y-16,5,2,`rgba(240,96,96,${a})`)};
  const steam=(x,y,n,a)=>{for(let i=0;i<n;i++){const q=(t/2600+i/n+x*.013)%1;g.fillStyle=`rgba(255,255,255,${a*Math.sin(q*Math.PI)})`;g.beginPath();g.arc(x+(i*13%37)-18+Math.sin(t/500+i*2)*3,y-q*40,2+q*4,0,TAU);g.fill()}};
  const held=(x,y,f,h,look)=>{const q=(Date.now()-h.at)/SIP,on_=q>=0&&q<1,e=on_?clamp(Math.min(q/.22,(1-q)/.2),0,1):0,dr=isDrink(h.k),X=x+f*(13-(dr?5:9)*e),Y=y-9-(dr?3:4)*e+(on_&&!dr&&e===1?Math.sin(q*40):0),c=held[h.k]||=(()=>{const c=mkc(10,10),q=c.getContext('2d'),m=mkc(8,8);icon(m.getContext('2d'),h.k,0,0);for(const [i,j] of [[0,1],[2,1],[1,0],[1,2]])q.drawImage(m,i,j);q.globalCompositeOperation='source-in';px(q,0,0,10,10,'#2a2030');q.globalCompositeOperation='source-over';q.drawImage(m,1,1);return c})(),cut=dr?0:Math.min(5,(h.n-(on_&&q<.4?1:0))*2);
    g.save();g.translate(Math.round(X),Math.round(Y));g.scale(f,1);if(dr)g.rotate(-.95*e);g.drawImage(c,0,cut,10,10-cut,-5,-6+cut,10,10-cut);g.restore();if(e>0)px(g,X-1+f,Y+4,3,4*e,OUTFITS[look.o].top);px(g,X-2+f,Y+2,4,3,SKINS[look.s]?.[1]||'#ffe3d0');if(dr&&e===1){px(g,x+f*17,y-26+Math.sin(t/60),2,1,'#ffffff');px(g,x-f*17,y-24-Math.sin(t/60),2,1,'#ffffff')}};
  const beds={},bedN={},person=(look,art,x,y,f,o)=>{let sp=sprite(look,art);if(!sp)return;const x0=x;if(o.cold){sp=coldSp(sp);x+=coldX(t+(o.dt||0))}const mt=zoUp(o.pid,t);if(mt&&!o.lie&&!o.ride&&!o.pit&&!o.rd){o.walk=false;o.up=(o.up||0)+mt}x+=flkPush(o.pid,f)+pokePush(o.pid,f)+stPush(o.pid);if(o.sit){const r_=rkOff(x0,y);if(r_){x+=r_[0];y+=r_[1]}}if(o.kiss&&Date.now()-o.kiss<520)x+=f*5*Math.sin((Date.now()-o.kiss)/520*Math.PI);const sq=pokeSq(o.pid);flkDraw(g,list,x,y,o);
    if(o.lie){(beds[o.lie]||=[]).push([o.pid||'',sp]);(bedN[o.lie]||=[]).push(o.name||'');return}
    if(o.ride)bfSeen(o.pid,rideAt(o.ride,o.ride));const bl=(o.bath||o.tub&&r==='onsen')&&sprite({...look,o:TOWEL,t:HATS[look.t]?.n==='양머리 수건'?look.t:TOWELHAT,n:0,r:0,x:0,y:0},dressed(art));if(o.tub===SWM){const bf=bfNow(o.pid);if(bf)return void list.push({b:900,f:()=>bfDraw(g,sp,x,y,f,bf)})}if(o.tub){const b=pierNear(x,y)?.7:y+8;balPush(list,g,b,x-f*3,y+4,f,o,look,t);return void list.push({b,f:()=>tubeRide(g,bl||sp,x,y,f,t,o,look,held)})}
    if(o.bath){const bf=bfNow(o.pid);if(bf)return void list.push({b:900,f:()=>bfDraw(g,sp,x,y,f,bf)});x+=wadeX(o,t);const dk=dkSink(o.pid,o.dk,x0,y);balPush(list,g,y,x,y+5,f,o,look,t);list.push({b:y,f:()=>{const yy=Math.round(y+Math.sin(t/700+x0)),cut=(top,h,a)=>{g.save();g.beginPath();g.rect(x-30,top,60,h);g.clip();g.globalAlpha=a;drawChar(g,bl,x,yy+7+dk,f,t,{noShadow:1,sq,wade:1,dance:o.dance,sleep:cryOn(o.pid)});g.restore()};if(o.dance){const q=Math.abs(Math.sin(t/160));for(const s of [-1,1])px(g,x+s*(20+q*4)-5,yy+2,10,1,'rgba(255,255,255,.85)')}
      const wb=BATHB-yy;cut(yy,clamp(wb,0,14),.4);px(g,x-16,yy+1,32,clamp(wb-1,0,8),bathTint());cut(yy-70,70,1);if(dk>3)dkDraw(g,x,yy,t);else blush(x,yy+7,o.blush?1:.75);if(o.blush&&dk<4){px(g,x-12,yy-8,7,1,'rgba(240,96,96,.7)');px(g,x+6,yy-8,7,1,'rgba(240,96,96,.7)')}pokeMark(g,x,yy+7,o.pid);
      const w=Math.sin(t/420+x0)*3;px(g,x-17,yy,34,1,'#f2fffb');px(g,x-22-w,yy+3,9,1,'#d2f3ec');px(g,x+13+w,yy+3,9,1,'#d2f3ec');if(wb>8)px(g,x-13-w,yy+7,26+w*2,1,'rgba(226,250,244,.7)');steam(x,yy-10,7,.5);if(dk>3)return;if(o.show)showDraw(g,x,yy+5,t,o.show,SKINS[look.s][1]);else if(o.cheer)cheerDraw(g,x,yy+7,o.pid,SKINS[look.s][1],t);else if(!toolDraw(g,x,yy+5,f,o,look,t)&&o.hold)held(x,yy+5,f,o.hold,look)}});return}
    const fq=o.fish===4?Date.now()-o.fa:0,hop=o.fish===4?-Math.abs(Math.sin(Math.min(fq,900)/900*TAU))*5:0,lean=o.fish===3?-2-(Date.now()-(o.pull||0)<90?2:0)+Math.sin(t/45)*.8:0;
    if(r==='sea')return void list.push({b:y,f:()=>swimDraw(g,sp,x,y,f,o,look,t)});if(o.pit)return void list.push({b:pitY(o.pit.i)+2,f:()=>pitDraw(g,sp,f,t+(o.dt||0),o.pit)});if(o.snow&&!o.up)return void list.push({b:y,f:()=>snwDraw(g,sp,x,y,f,t+(o.dt||0),o.snow)});if(o.rd&&RIDES[o.rd[0]].draw)return void list.push({b:(RIDES[o.rd[0]].zb?.(o.rd[1])??RIDES[o.rd[0]].y)+.2,f:()=>RIDES[o.rd[0]].draw(g,sp,o.rd[1],f,t)});if(o.ride)return void list.push({b:c_b(o.ride),f:()=>rideDraw(g,sp,o.ride,t,o.pid)});if(o.flip&&o.up)return void list.push({b:y,f:()=>{shade(g,x,y,11);flipDraw(g,sp,x,y-o.up,f,t,o.flip)}});if(o.fall)return void list.push({b:y,f:()=>fallDraw(g,sp,x,y,f,o.fall,t,o.roll)});if(o.up){const Y=y;y-=o.up;list.push({b:Y-.1,f:()=>shade(g,x,Y,11)})}const pb=y+(o.up||0);balPush(list,g,o.sit?phAt(x0,y)?y:y+22:pb,x,y,f,o,look,t);
    list.push({b:o.sit?phAt(x0,y)?y:y+22:pb,f:()=>{drawChar(g,sp,x+lean,y+hop,f,t+(o.dt||0),{walk:o.walk,dance:o.dance,sq,lean:tpLean(o.tp,t+x0*(o.sit?7:0)),noShadow:o.sit||o.up,sleep:cryOn(o.pid)||o.hold&&!TOOL(o.hold.k)&&Date.now()-o.hold.at<SIP});if(o.hot){blush(x,y,.5);steam(x,y-30,3,.4)}if(o.blush)blush(x,y,.8);tpDraw(g,x+lean,y+hop,t,o);pokeMark(g,x,y+hop,o.pid);if(o.cold)coldFx(g,x0,y+hop,f,t+(o.dt||0));if(o.cheer)cheerDraw(g,x,y+hop,o.pid,SKINS[look.s][1],t);else if(!toolDraw(g,x,y,f,o,look,t)&&o.hold)held(x,y,f,o.hold,look);if(o.wet)wetDraw(g,x,y,t);if(o.neck&&!o.cam){const T=t+(o.dt||0),st=Math.floor(T/130)%2,d=o.walk?-st:o.dance?-Math.abs(Math.round(Math.sin(T/160)*4)):0,k=o.walk?(st?1:-1):o.dance?(Math.floor(T/420)%2?1:-1):0,X=Math.round(x+lean),Y=Math.round(y+hop)+d;for(let j=0;j<4;j++){const e=j>1?k:0;px(g,X-6+e,Y-12+j,1,1,'#3a2a20');px(g,X+5+e,Y-12+j,1,1,'#3a2a20')}icon(g,'camera',X-4+k,Y-10)}if(o.cam){const c=held.cam||=(()=>{const c=mkc(8,8);icon(c.getContext('2d'),'camera',0,0);return c})();g.drawImage(c,Math.round(x-6),Math.round(y-25),12,12);px(g,x-9,y-17,4,4,SKINS[look.s][1]);px(g,x+6,y-17,4,4,SKINS[look.s][1])}
      if(o.fish){const d=fishDir(x,y,f)||{f:1,dy:20};o.fdy=d.dy;if(d.f<0){g.save();g.translate(Math.round(x)*2,0);g.scale(-1,1)}else g.save()}
      if(o.fish===3)fishFight(g,x+lean,y,t,o);else if(o.fish===4)fishUp(g,x,y+hop,t,fq,o,SKINS[look.s][1]);else if(o.fish){const bx=x+27,by=y+o.fdy+(o.fish>1?3+Math.sin(t/50)*2:Math.sin(t/400));px(g,x+9,y-22,1,14,'#7a5136');for(let i=0;i<18;i++)px(g,x+9+i,y-22-i*.5,2,1,'#7a5136');g.strokeStyle='#e9eef6';g.lineWidth=.6;g.beginPath();g.moveTo(bx,y-31);g.lineTo(bx,by);g.stroke();px(g,bx-1,by,3,2,'#d8434c');px(g,bx-1,by+2,3,2,'#ffffff');if(o.fish>1){px(g,x-1,y-52,3,7,'#ffcf6b');px(g,x-1,y-43,3,3,'#ffcf6b')}}
      if(o.fish)g.restore();
      if(o.show)showDraw(g,x,y,t,o.show,SKINS[look.s][1]);
      if(o.ice){px(g,x-17,y-43,34,45,'rgba(170,220,255,.5)');px(g,x-17,y-43,34,2,'#e9f7ff');px(g,x-17,y-43,2,45,'#e9f7ff');px(g,x+9,y-36,2,12,'rgba(255,255,255,.8)');px(g,x+12,y-36,1,7,'rgba(255,255,255,.8)')}}})};
  person(G.look,G.art,P.x,P.y,P.face,{walk:P.walk,dance:me==='dance',cheer:me==='cheer',lie:P.lie?.i,pid:G.pid,name:G.name,sit:!!P.sit,bath:P.sit?.bath,tub:P.sit?.tub,fish:fishSt(),fk:P.fish?.key,fa:P.fish?.up,pull:P.fish?.hit,ice:iced(),cold:coldMe(),hot:warmed(),dip:dipAt,wet:wetNow(P),show:showing(P.show),hold:P.fish||showing(P.show)?null:P.hold,cam:Date.now()-(P.shot||0)<900,neck:camOn(),ride:rideMe(),pit:pitMe(),snow:snwMe(),up:nolUp(P.nol?.side,P.x)||yUp(P.yank)||trUp(P.tr)||(P.mg?RIDES[P.mg.r].lift||0:0),rd:P.mg&&[P.mg.r,P.mg.i],flip:trFlip(P.tr),tp:tpMe(),fall:fallen()?P.fall:0,roll:P.roll,sw:P.sw,cast:myCast,kiss:kAt.m,bals:P.bal,dk:P.dk,blush:Date.now()-kAt.mb<2600});
  eachF(()=>{if(F.p.fi!==4)fUp=0;else fUp||=Date.now();if(!Fpos||igHidF())return;const fe=em(fEmo),q=F.p,far=Math.hypot(Fpos.x-F.x,Fpos.y-F.y);person(F.look,frArt,Fpos.x,Fpos.y,F.f,{walk:q.w&&far>.6||far>4,dance:fe==='dance',cheer:fe==='cheer',lie:q.lie|0,pid:F.pid,name:F.name,sit:q.st===1,bath:q.st===2,tub:q.st===1&&tubeOf(q),fish:q.fi|0,fk:FPOW[q.fk]?q.fk:'boot',fa:fUp,pull:0,ice:!!q.fz,cold:coldF(q),hot:!!q.hw,dip:fDip,wet:!!q.wt,show:showing(fShow),hold:q.fi||showing(fShow)?null:fHold,cam:fe==='cam'&&Date.now()-fEmo.at<900,neck:!!q.co,dt:700,ride:rideF(),pit:pitF(),snow:snwF(),up:nolUp(q.nl|0,F.x)||yUp(fYank)||trUp(trOf(F.pid,q.tr))||(rdSlot(q)?RIDES[q.rz[0]].lift||0:0),rd:rdSlot(q),flip:trFlip(trOf(F.pid,q.tr)),tp:tpF(),fall:q.fl?fFall:0,roll:q.fl===2,sw:fSw,cast:fCast,kiss:kAt.f,bals:balsOf(q),dk:fEmo?.k==='glub'?fEmo.at:0,blush:Date.now()-kAt.fb<2600})});
  if(r==='onsen'){const q=FIX.onsen.find(q=>q.t==='bath');list.push({b:q.y+q.h-6,f:()=>{const x=q.x+q.w-26,u=[P.sit?.bath?P:0,...crew.map(c=>fOf(c).p.st===2&&posOf(c)),...ghosts().filter(q=>q.room==='onsen'&&q.st==='bath')].filter(p=>p&&Math.abs(p.x-x)<13&&p.y<188).map(p=>p.y-q.y-29);bathSpout(g,q,t,Math.min(27,...u))}})}
  const gs=ghosts().filter(q=>q.room===r);for(const q of gs)if(!igHid(q))person(q.o.look,q.o.art,q.x,q.y,q.f,{walk:q.walk,sit:q.st==='sit',bath:q.st==='bath',tub:q.st==='swim'&&SWM,lie:q.st==='lie'?q.bed:0,pid:q.o.pid,name:q.o.name,fish:q.st==='fish'?1:0,dance:q.st==='dance',hold:q.hold,wet:wetNow(q),dt:q.dt,ride:rideG(q),pit:pitG(q),snow:snwG(q),up:q.st==='nol'?nolUp(q.side,q.x):yUp(q.yank),fall:q.st==='fall'?q.fallAt:0,roll:q.roll,dk:dkG(q),blush:Date.now()-(q.blushAt||0)<2600});
  for(const bed of FIX.cabin.filter(q=>q.act==='bed'&&beds[q.i]))list.push({b:bed.y+bed.h+.5,f:()=>drawSleeper(g,beds[bed.i].sort((a,b)=>a[0]<b[0]?-1:1).map(q=>q[1]).slice(0,2),bed,t)});
  list.sort((a,b)=>a.b-b.b).forEach(o=>o.f());
  parts=parts.filter(p=>(p.l-=dt/1000)>0);for(const p of parts){p.vy+=p.g*dt/1000;p.x+=p.vx*dt/1000;p.y+=p.vy*dt/1000;if(p.h){px(g,p.x-2,p.y-2,2,2,p.c);px(g,p.x+1,p.y-2,2,2,p.c);px(g,p.x-2,p.y,5,1,p.c);px(g,p.x-1,p.y+1,3,1,p.c);px(g,p.x,p.y+2,1,1,p.c)}else px(g,p.x,p.y,2,2,p.c)}
  for(const b of balls){const q=clamp((Date.now()-b.t)/b.d,0,1),x=b.x0+(b.x1-b.x0)*q,y=b.y0+(b.y1-b.y0)*q-20-Math.sin(q*Math.PI)*22;px(g,x-3,y-2,6,5,'#ffffff');px(g,x-2,y-3,4,7,'#ffffff');px(g,x-2,y+2,5,1,'#b9c8e2')}
  waterDraw(g);festDraw(g,t,r);
  floats=floats.filter(q=>t-q.t<26000);if(r==='st')for(const q of floats){const e=(t-q.t)/1000,x=q.x+Math.sin(e*.8+q.x)*10,y=q.y-e*15,z=e>18?Math.max(0,1-(e-18)/8):1;g.globalAlpha=z;lanFloat(g,x,y,q);g.globalAlpha=1;glow(g,x,y,30,'#ffb45c',.5*z)}
  if(r==='onsen'){glow(g,210,170,110,'#ff9a50',.1);glow(g,350,170,110,'#ff9a50',.1)}
  if(r==='onsen')for(let i=0;i<14;i++){const q=(t/4200+i/14)%1;g.fillStyle=`rgba(255,255,255,${.22*(1-q)})`;g.beginPath();g.arc(156+i*19+Math.sin(t/900+i*2)*6,200-q*90,5+q*11,0,TAU);g.fill()}
  funDraw(g,t,r);
  // 빛
  g.globalAlpha=car?.35:r==='st'?.6:.7;g.fillStyle=r==='sea'?'rgba(20,70,130,.12)':r==='obs'?'rgba(24,18,70,.2)':r==='sub'||L.sub?'rgba(16,20,60,.22)':SCENES[L.k].amb;g.fillRect(0,0,RW,RH);g.globalAlpha=1;
  if(car){for(const [x,y] of lampsOf(r))glow(g,x,y,56,'#ffc873',.42+Math.sin(t/900+x)*.03)}
  for(const o of OB){if(o.t==='lamp')glow(g,o.x+7,o.y+5,60,'#ffc873',.5);if(o.t==='stove')glow(g,o.x+15,o.y+36,30,'#ff8a3a',.2+Math.sin(t/160)*.04);if(o.t==='spark')glow(g,o.x+6,o.y+7,o.c?18:12,o.c||'#fff2b8',.4);if(o.t==='event'&&o.e===1)glow(g,o.x+22,o.y+20,34,'#ffb45c',.1+o.prog()*.42);if(o.t==='event'&&o.e===3&&o.prog()>0)glow(g,o.x+22,o.y+30,30,'#e2f08c',o.prog()*.5);if(o.t==='campfire')glow(g,o.x+14,o.y+4,46,'#ff9a4a',.14+Math.sin(t/160)*.03);if(o.t==='house'&&r==='st'&&L.k%2)for(const q of [17,o.w-17])glow(g,o.x+q,o.y+o.h-22,24,'#ffc873',.4)}
  const jarL=(h,p)=>{if(LAMPS[h?.k]&&p)lampGlow(g,p,h.k,t);if(h?.k==='jar'&&p)glow(g,p.x+p_f(p)*13,p.y-12,46+Math.sin(t/300)*3,'#e2f08c',.34)};jarL(P.hold,P);eachF(()=>!igHidF()&&jarL(fHold,Fpos));
  festSky(g,r);
  if((r==='sub'&&S.train&&Date.now()-S.train>4200)||r==='st'&&pubTX()===0)glow(g,86,90,46,'#ffc873',.45);
  if(near){const x=near.x+near.w/2|0,y=Math.max(cy+10,near.y-9+Math.sin(t/260)*2)|0;px(g,x-4,y,9,2,'#ffe2a0');px(g,x-3,y+2,7,1,'#ffe2a0');px(g,x-2,y+3,5,1,'#ffe2a0');px(g,x-1,y+4,3,1,'#ffe2a0')}
  if(P.go&&!P.go.o){const q=P.go.pts[P.go.pts.length-1];px(g,q[0]-3,q[1],6,1,'#ffe2a0')}
  g.restore();
  if(fade>0){g.fillStyle=`rgba(6,9,22,${fade})`;g.fillRect(0,0,vw,vh);fade=Math.max(0,fade-dt/420)}
  const m=mg;m.imageSmoothingEnabled=false;m.fillStyle='#0a0e1e';m.fillRect(0,0,cw,ch);const oy=Math.max(0,(ch-vh*s)/2|0);cam.y=cy-oy/s;m.drawImage(lo,0,0,vw,vh,0,oy,vw*s,vh*s);
  const X=x=>(x-cx)*s,Y=y=>(y-cy)*s+oy,fs=v=>Math.round(v*d);
  m.textAlign='center';m.textBaseline='middle';for(const [t_,x,y,z,c] of labels){m.font=`${Math.round(z*s)}px Galmuri11,sans-serif`;m.fillStyle=c;m.fillText(t_,X(x),Y(y))}
  const tag=(n,x,y,c)=>{m.font=`${fs(12)}px Galmuri11,sans-serif`;const w=m.measureText(n).width+fs(10);m.fillStyle='rgba(12,18,40,.78)';m.fillRect(X(x)-w/2,Y(y)+fs(3),w,fs(17));m.fillStyle=c;m.fillText(n,X(x),Y(y)+fs(12))};
  const cC=P.carry?.id?crew.find(c=>withF(c,carryF)):null,mTag=(cC?`${G.name}·${fOf(cC).name}`:P.carry?.g?`${G.name}·${P.carry.g.o.name}`:G.name),mP=rideAt(rideMe()||upAt(P.nol?.side,P.yank)||snwTop(P.snw),P),pY=q=>q?12:0;
  const fAt=()=>rideAt(rideF()||upAt(F.p.nl|0,fYank,F.x)||snwTop(snwF()),Fpos);
  if(F&&!P.lie&&!P.rid)tag(mTag,P.x,P.y+pY(P.pit)+(P.sit?P.sit.bath?10:P.sit.ph?15:7:0),'#ecc983');
  eachF(c=>{if(!Fpos||F.p.lie||Array.isArray(F.p.rd)||fPit()?.[2]||igHidF())return;const on_=riderOf(F.p);tag((on_?`${F.name}·${on_}`:F.name)+(F.p.af?' · 잠수 중':''),Fpos.x,Fpos.y+pY(fPit())+(F.p.st===1?phAt(Fpos.x,Fpos.y)?15:7:F.p.st===2?10:0),c.col)});
  const bub=(txt,x,y,c,o)=>{m.font=`600 ${fs(13)}px "IBM Plex Sans KR",sans-serif`;const ls=[];let cur='';for(const q of txt){if(m.measureText(cur+q).width>fs(190)){ls.push(cur);cur=q;if(ls.length===4){cur='';break}}else cur+=q}if(cur)ls.push(cur);const w=Math.max(...ls.map(q=>m.measureText(q).width))+fs(20),h=ls.length*fs(18)+fs(10),bx=clamp(X(x)-w/2,4,Math.max(4,cw-w-4)),by=o?.n?Y(y)-h-fs(8)-o.up:Math.max(4,Y(y)-h-fs(8));if(o){if(by<0)return 0;m.globalAlpha=o.a}m.fillStyle='#fbf2dc';m.strokeStyle=c;m.lineWidth=fs(2);m.beginPath();m.roundRect(bx,by,w,h,fs(9));m.fill();m.stroke();m.fillStyle='#2a2440';ls.forEach((q,i)=>m.fillText(q,bx+w/2,by+fs(14)+i*fs(18)));m.globalAlpha=1;return h+fs(5)};
  const top=q=>q-39;
  if(!F&&gs.length&&!P.lie)tag(mTag,P.x,P.y+pY(P.pit)+(P.sit?P.sit.bath?10:P.sit.ph?15:7:0),'#ecc983');for(const q of gs)if(q.st!=='lie'){const gp=rideAt(rideG(q)||upAt(q.st==='nol'?q.side:0,q.yank,q.x)||snwTop(snwG(q)),q);if(q.st!=='carried'&&!igHid(q))tag(q.o.name,q.x,q.y+pY(q.st==='pit')+(q.st==='sit'?phAt(q.x,q.y)?15:7:q.st==='bath'?10:0),'#e8b9c2');if(q.say&&Date.now()<q.say.to)bub(q.say.t,gp.x,top(gp.y),'#ef9fae')}
  if(!chatDraw('m',bub,mP.x,top(mP.y)-zoLift(G.pid),'#d9b56d')) if(emoText(me,G.mute))bub(emoText(me,G.mute),mP.x,top(mP.y)-zoLift(G.pid)-(showing(P.show)?52:P.fish?.up?26:0),'#d9b56d');
  eachF(c=>{if(!Fpos)return;const fP=fAt(),fe=em(fEmo);if(!chatDraw('f',bub,fP.x,top(fP.y)-zoLift(F.pid),c.col)) if(!igHidF()&&emoText(fe,F.p.mu))bub(emoText(fe,F.p.mu),fP.x,top(fP.y)-zoLift(F.pid)-(showing(fShow)?52:F.p.fi===4?26:0),c.col)});
  for(const q of npcSays())bub(q.t,q.x,top(q.y),'#8fd0a5');
  for(const q of gdSays())bub(q.t,q.x,top(q.y),'#d9b56d');
  for(const q of ftSays())bub(q.t,q.x,top(q.y),'#8fae4a');
  playUI(m,X,Y,fs,cw,t);
  {const far=findF(()=>!(Fpos&&Fpos.x>cx-6&&Fpos.x<cx+vw+6&&Fpos.y>cy&&Fpos.y-46<cy+vh)&&awayTxt());far?withF(far,()=>awayUI()):awayUI(1)}
  if(P.fish?.key&&!P.fish.up){const f=P.fish,w=FPOW[f.key],q=clamp(f.got/w[1],0,1),l=clamp(1-(Date.now()-f.at)/w[3]/1000,0,1),W=fs(150),x=clamp(X(P.x)-W/2,6,cw-W-6),y=Math.max(fs(78),Y(P.y-52)-fs(44)),b=Date.now()-f.hit<80;m.fillStyle='rgba(12,18,40,.88)';m.strokeStyle='#d9b56d';m.lineWidth=fs(1.5);m.beginPath();m.roundRect(x-fs(8),y-fs(24),W+fs(16),fs(52),fs(9));m.fill();m.stroke();m.fillStyle='#fff3cf';m.font=`${fs(b?14:13)}px Galmuri11,sans-serif`;m.textAlign='left';m.fillText('연타!',x,y-fs(10));m.textAlign='right';m.fillStyle='#ffcf6b';m.fillText('★'.repeat(w[0]),x+W,y-fs(10));m.textAlign='center';m.fillStyle='#2b3763';m.fillRect(x,y,W,fs(13));m.fillStyle=q>.75?'#8fd0a5':q>.4?'#ffcf6b':'#ff9a5c';m.fillRect(x,y,W*q,fs(13));m.fillStyle='#2b3763';m.fillRect(x,y+fs(17),W,fs(4));m.fillStyle=l<.3?'#ff7d7d':'#9fd0f0';m.fillRect(x,y+fs(17),W*l,fs(4))}
  for(const bed of r==='cabin'?FIX.cabin.filter(q=>q.act==='bed'&&beds[q.i]):[]){const two=beds[bed.i].length>1,mine=P.lie?.i===bed.i;bub(two?['낑겨…','바들바들','좁아…!','바들바들'][Math.floor(t/1600)%4]:'z z z',bed.x+20,bed.y+(two?-14:2),mine?'#d9b56d':'#ef9fae');if(two||!mine)tag(bedN[bed.i].slice(0,2).join('·'),bed.x+38,bed.y+bed.h+1,mine?'#ecc983':'#ef9fae')}
}

/* ===== 화면 옆 UI ===== */
const last={};
function set(id,key,fn){if(last[id]===key)return;last[id]=key;fn()}
const meters=m=>[['온기','--warm'],['여유','--sky'],['기운','--mint']].map(([n,c],i)=>`<div class="meter" style="--c:var(${c})"><div><span>${n}</span><span>${Math.round(m[i])}</span></div><i><b style="width:${Math.round(m[i])}%"></b></i></div>`).join('');
function mood(){const a=[];if(coldMe())a.push('추워서 덜덜 떨린다. 걸음이 느리다');else if(G.warm<35)a.push('손이 시리다. 차나 화덕이 필요하다');else if(warmed())a.push('온천 덕에 몸이 따끈따끈하다');else if(G.warm>75)a.push('포근하다');if(G.calm<35)a.push('마음이 바쁘다. 창가에 앉아 보자');else if(G.calm>75)a.push('마음이 잔잔하다');if(G.pep<25)a.push('숨이 차다');if(iced())a.push('꽁꽁 얼었다!');if(P.sit)a.push(P.sit.bath?'뜨끈한 온천에 몸을 담그는 중':P.sit.tub?'오리 튜브를 타는 중':'앉아서 쉬는 중');if(P.fish)a.push('낚시하는 중');a.push(...enMood(),...tpMood());if(wetNow(P))a.push('홀딱 젖었다. 온천칸 수건으로 닦을 수 있다');if(P.rid)a.push('업혀서 편하게 가는 중');if(P.pit)a.push(P.pit.hide?'꽃잎 속에 꼭꼭 숨는 중':line().k===4?'꽃잎에 파묻힌 중':'모래찜질 중');if(P.carry)a.push('등이 묵직하다');{const w=namesF(here);if(w.length)a.push(w.length>2?`${w.length}명과 같은 칸`:`${josa(w.join(', '),'과','와')} 같은 칸`)}return a.length?a:['별일 없이 편안하다']}
function face(box,cv,img,look,art,photo){drawFace(cv,sprite(look,art));img.hidden=!photo;if(photo&&img.getAttribute('src')!==photo)img.src=photo}
function renderUI(){
  if(!on)return;$('wallet').textContent=`은화 ${G.won}닢`;ccUI();$('codeChip').hidden=!code;$('codeChip').textContent=code===PUB?`공개 서버 · ${crew.length+(G.guest?0:1)}명`:code?roomName(code)?`${roomName(code)} · ${code}`:`방 ${code}`:'';$('skipBtn').hidden=!G.tut;
  set('me',JSON.stringify([G.name,G.look,G.art.slice(-40),G.art.length,G.photo.length]),()=>{$('myName').textContent=G.name;face($('myPhoto'),$('myFace'),$('myImg'),G.look,G.art,G.photo)});
  const m=[G.warm,G.calm,G.pep];set('mm',m.map(Math.round).join(),()=>$('myMeters').innerHTML=meters(m));const md=mood();set('mf',md.join(),()=>$('myFx').replaceChildren(...md.map(t=>el('li','',t))));
  youUI();
  // 선택지
  const o=near;let menu=P.lie?[...(bedMate(P.lie.i)?[[`${josa(bedMate(P.lie.i),'을','를')} 밀친다 (F)`,pushOut]]:[]),['일어난다',getUp]]:P.fish?.up?[['자랑하기',()=>showOff(P.fish.key)]]:P.fish?[[P.fish.key?'당긴다! (E 연타)':fishBite()?'지금이다! 낚아챈다':'낚아챈다 (E)',reel],['낚싯대를 거둔다',()=>{P.fish=null;pushPresence(1)}]]:P.sit?[...(G.room==='dining'?[['음식을 주문한다',()=>open_('order')]]:[]),...(P.sit.bath&&P.hold?.k!=='dipper'?[[tubAim()?`${aimName(tubAim())}에게 물 뿌리기 (F)`:'물장구를 친다 (F)',()=>tubSplash()]]:[]),...(P.sit.bath&&bombs().length?[[`배쓰밤을 푼다 · ${bombs().reduce((a,k)=>a+G.items[k],0)}개`,bombPick]]:[]),[P.sit.bath?'물에서 나온다':'일어난다',standUp],...(P.sit.win&&CARS[G.room]&&!line().sub?[['창밖을 더 본다',()=>say('창밖',pick(LOOKOUT[line().k]))]]:[])]:!o&&G.room==='st'&&line().k===0&&playable()?[[`눈덩이를 던진다 (F) · ${G.snow||0}개`,()=>G.snow?throwBall():toast('눈덩이 더미에서 먼저 뭉쳐 주세요')]]:o&&playable()?menuFor(o):null;
  if(P.hold&&!P.fish){const h=P.hold,b=Date.now()-h.at<SIP;menu=h.k==='rod'?[...(o?.act==='shore'?[['낚시를 한다 (E)',shoreCast]]:[]),[`${crew.length||ghosts().length?'친구에게 ':''}낚싯줄을 휙 던진다 (F)`,castRod],['가방에 넣는다',putBack],...(menu||[]).filter(q=>q[1]!==shoreCast)]:h.k==='net'?[['잠자리채를 휘두른다 (F)',swing],['가방에 넣는다',putBack],...(menu||[])]:h.k==='dipper'?[[h.w?`물을 끼얹는다 (F) · ${h.w}번 남음`:dipIn()?'물을 다시 뜬다 (F)':'바가지가 비었다 · 온천칸에서 다시 뜬다',()=>splash()],['바가지를 돌려놓는다',dipBack],...(menu||[]).filter(q=>q[1]!==dipBack)]:h.k==='fwork'?[[`폭죽을 쏘아 올린다 (F) · ${G.items.fwork||0}개`,fwUse],['가방에 넣는다',putBack],...(menu||[])]:h.k==='egg'?[...eggMenu(),['가방에 넣는다',putBack],...(menu||[])]:KITE[h.k]?kiMenu(h.k,menu):DOLL[h.k]?dlMenu(h.k,menu):h.k==='shovel'?[...(menu||[]),['삽을 가방에 넣는다',putBack]]:h.k==='jar'||LAMPS[h.k]||BALN[h.k]?[[`${josa(ITEMS[h.k][0],'을','를')} 가방에 넣는다`,putBack],...(menu||[])]:[[b?(isDrink(h.k)?'꿀꺽꿀꺽…':'냠냠…'):`${ITEMS[h.k][0]} ${isDrink(h.k)?'마시기':'먹기'} (Q)${SIPS(h.k)>1?` · ${3-h.n}번 남음`:''}`,sip],...(h.n?[]:[['가방에 넣는다',putBack]]),...(menu||[])]}
  for(const f of MENUS)menu=f(menu,o);menu=playMenu(menu);
  $('camBtn').hidden=!camOn();$('eatBtn').hidden=!P.hold||TOOL(P.hold.k);$('eatBtn').textContent=P.hold&&isDrink(P.hold.k)?'마시기':'먹기';
  const c1n=P.nol?'널뛰기':P.rid?`${fOf(byPid(P.rid.by))?.name||'친구'}의 등`:P.pit?`${pitS().n} 속`:snwIn()?(P.snw.full?'눈사람이 되었다':'눈 속'):P.sit?P.sit.o:o?o.n:rname(G.room);$('c1t').textContent='상호작용';
  set('c1',c1n+(menu?menu.map(q=>q[0]).join('|'):'-')+(o?o.gk??o.x:'')+playable()+!!P.lie,()=>$('c1').replaceChildren(...(menu?menu.map(q=>btn(q[0],()=>{P.go=null;q[1]();renderUI()})):[el('p','',{sub:'가스등이 켜진 낯선 승강장. 차장이 오른쪽에 서 있다.',casino:'폭죽 룰렛, 과일 게임기, 리듬 게임기, 두더지잡기, 인형뽑기가 있는 칸. 은화를 불릴 수 있다.',onsen:'왼쪽 문은 도박칸. 뜨거운 물과 큰 창이 있는 칸. 목욕 뒤에는 바나나우유.',cabin:'침대가 둘 있는 침대칸. 왼쪽 문은 온천칸, 오른쪽 문은 전망칸이다.',lounge:'창이 가장 큰 칸. 피아노와 망원경, 카드 탁자가 있다.',dining:'화덕과 매점이 있는 칸. 좋은 냄새가 난다.',green:'잎사귀 냄새가 나는 칸. 화분이 열두 개 있다.',st:'아래로 내려가면 마을이다. 가게와 의상실, 물가가 있다.',obs:'둥근 천장 아래의 별 방. 큰 망원경과 별 장난감이 있다. 왼쪽 문으로 나간다.',sea:'물고기 가까이 가서 E로 잡는다. 위로 올라가거나 밧줄을 잡으면 다리로 돌아간다.'}[G.room])])));
  const ks=Object.keys(G.items);set('c2',JSON.stringify(G.items)+(F?F.name+(crew.length>1):'')+P.hold?.k+!!P.hold?.n+P.bal+mediaKey()+G.cam+G.camIn+G.warp+!!G.tube,()=>{const L=ks.filter(isEat).concat(ks.filter(k=>!isEat(k)&&canUse(k))).slice(0,40),sip_=k=>P.hold?.k===k&&isEat(k),rest=ks.some(k=>k!=='ticket'&&!canUse(k));
    if(P.hold?.n&&isEat(P.hold.k)&&!G.items[P.hold.k])L.unshift(P.hold.k); // 마지막 하나를 먹는 동안에도 칸에 남겨 둔다
    $('c2').replaceChildren(...(L.length?L.map(k=>{const d=el('div','it');d.innerHTML=iconSvg(k);d.append(el('span','',`${ITEMS[k][0]} ${G.items[k]||''}`));const eat=isEat(k)||TOOL(k);d.append(sip_(k)?btn(isDrink(k)?'마시기':'먹기',sip,'go'):eat?btn(BALN[k]&&holding(k)?'넣기':holding(k)?'들고 있음':'들기',()=>hold(k),'',holding(k)&&!BALN[k]):FPOW[k]?btn('자랑하기',()=>showOff(k)):k==='dtube'?btn('띄우기',()=>{if(playable())tubePut()}):BOMBS[k]?btn('풀기',()=>{if(playable())bombDrop(k)}):usesNow(k)?btn(k.startsWith('bug')?'놓아주기':k==='orgel'?'틀기':k==='bear'?'안아 주기':k==='rose'?'향기 맡기':'쓰기',()=>{if(playable())use(k)}):el('span'));d.append(F&&G.items[k]?sureBtn(crew.length>1?`${F.name}에게`:'건네기',k,()=>give(k)):el('span'));return d}):G.pics.length||rest?[]:[el('p','','가방이 가볍다.')]),...picRows(),...(rest?[el('p','sub','씨앗과 재료는 가방에 있어요.')]:[]));if(G.cam){const d=el('div','it');d.innerHTML=iconSvg('camera');d.append(el('span','','카메라'),btn(camOn()?'넣기':'꺼내기',camFlip),camOn()?btn('찰칵',takePhoto):el('span'));$('c2').prepend(d);$('c2').querySelector(':scope>p')?.remove()}if(G.tube)$('c2').prepend(tubeRow());});bagInv();
  if(!$('c3').children.length)$('c3').append(...[['하트','heart'],['꽃잎 뿌리기','petal'],['춤추기','dance']].map(([t,k])=>btn(t,()=>{emote(k)})),btn('응원하기',()=>cheer()),btn('딱밤 때리기',()=>flick()),btn('비웃기',()=>cryGo('laugh')),btn('볼콕콕',()=>poke()),btn('뽀뽀하기',()=>kiss()),btn('화내기',()=>cryGo('mad')),btn('엉엉 울기',()=>cryGo('cry')));
  noteUI();routeUI();{const w=P.mg?.r==='sl'?'내리기':P.lie?bedMate(P.lie.i)?'밀치기':'':P.hold?.k==='net'?'휘두르기':P.hold?.k==='rod'?'낚기':P.hold?.k==='egg'?'깨기':P.hold?.k==='fwork'?'쏘기':P.hold?.k==='dipper'?P.hold.w||!dipIn()?'끼얹기':'물 뜨기':P.sit?.bath||P.sit?.tub?'물 뿌리기':G.room==='st'&&G.snow?'던지기':KITE[P.hold?.k]&&G.room==='st'?'재주':DOLL[P.hold?.k]?'안기':beeOn(G.look)&&!P.hold?'찌르기':'';$('snowBtn').hidden=!w;$('snowBtn').textContent=w||'던지기';
    // 눈을 던질 수 있을 때는 남은 개수를 단추에 달고, 버리는 단추를 옆에 둔다
    const n=w==='던지기'?G.snow:0;n?($('snowBtn').dataset.n=n+'개',$('snowBtn').setAttribute('aria-label',`눈덩이 던지기, ${n}개 남음`)):(delete $('snowBtn').dataset.n,$('snowBtn').removeAttribute('aria-label'));$('dropBtn').hidden=!n;
    // 꿀벌 옷: 큰 단추가 다른 일을 맡고 있으면 찌르기를 따로 둔다
    $('stingBtn').hidden=!beeOn(G.look)||w==='찌르기'||!!(P.mg||P.lie||P.rid||P.pit||P.nol||P.tr||P.fish||P.carry||P.kt||G.tut)}$('actBtn').textContent=P.mg?RIDES[P.mg.r].verb:P.tr?'뛰기':P.nol?'구르기':P.pit?.hide?'나오기':P.rid||P.pit||P.kt?'연타!':P.lie?'일어나기':P.fish?'당기기':'조사';
  const h=P.lie&&bedMate(P.lie.i)?'낑겼다! F로 밀친다 · 움직이면 일어난다':P.nol?nolMate()?'판에 닿는 순간 E! · 방향키로 내려온다':'친구를 기다리는 중 · 방향키로 내려온다':P.rid?'E를 연타하면 등에서 내려온다':P.pit?.hide?'꽃잎 속에 숨었다. 친구 화면에는 이름도 안 보인다 · 움직이면 나온다':P.pit?`E를 연타하면 ${pitS().m}에서 빠져나온다`:P.kt?'미역이 다리를 휘감았다! E나 클릭을 연타하자':snwIn()?'E를 연타하면 눈을 털고 나온다':P.carry&&!near?`${P.carry.g?.o.name||F?.name||''} 업는 중 · E로 내려놓는다`:pinned()&&!P.fish?'자리 고정 중 · 오른쪽 아래 버튼으로 푼다':P.lie?'누워 있는 동안 기운이 빨리 찬다 · 움직이면 일어난다':iced()?'꽁꽁 얼었다! 잠깐만 기다리자':P.fish?(P.fish.up?'잡았다!':P.fish.key?'E나 클릭을 연타해서 끌어올리자!':fishBite()?'지금! E 또는 클릭':'찌를 지켜보자. 쑥 들어가면 E'):P.mg?RIDES[P.mg.r].tip.split('!')[0]+(P.mg.r==='sl'?'! · F로 내려온다':'! · 방향키로 내려온다'):P.sit?.ph?'얼굴을 쏙 넣었다 · 움직이면 나온다':P.sit?P.sit.bath?'F로 물을 뿌린다 · WASD로 돌아다닌다 · E로 나온다':P.sit.tub===SWM?'어푸어푸! WASD로 헤엄친다 · F로 물을 뿌린다 · E로 올라간다':P.sit.tub?'WASD로 떠다닌다 · F로 물을 뿌린다 · E로 내린다':'앉아 있다. 움직이면 일어난다':near?`${near.n} · E 또는 클릭`:'WASD / 방향키 이동 · Shift 달리기';if($('hint').textContent!==h)$('hint').textContent=h;
}
function youUI(){const B=$('you');
  const pal=deckAt();if(pal?.npc){const q=palState(pal.pid);return set('you',['pal',code,deckKey(),pal.pid,pal.lv||0,q?.room,q?.label,palAsking(pal.pid)].join(),()=>B.replaceChildren(...deck(palCard(pal),PALCOL),...palBar()))}
  if(!F||pal){const offP=pal,was=offP?ghostDoing(offP.pid):'';return set('you','none'+code+deckKey()+(offP?offP.pid+offP.name+JSON.stringify(offP.look)+agoOf(offP.at)+was:'')+!!G.tut,()=>{
    if(code&&offP){const p=el('div','prof'),f=el('div','photo'),c=el('canvas'),im=el('img'),x=el('div','fields');im.alt='';f.append(c,im);f.style.opacity=.75;face(f,c,im,offP.look,offP.art,offP.photo);x.append(el('b','',offP.name),el('q','',offP.info||'한마디가 없다'));p.append(f,x);const u=el('ul','effects');u.append(el('li','',was||'쉬는 중'),el('li','',`마지막 접속 ${agoOf(offP.at)}`));const dr=el('div','row');dr.append(dzBtn('off',offP.pid));return B.replaceChildren(...deck([p,u,dr],'#6a7086'),el('p','sub',`친구가 방 ${code}에 들어오면 바로 만나요.`),...palBar())}
    const p=el('div','prof'),f=el('div','photo empty','?'),x=el('div','fields');x.append(el('b','','빈 좌석'),el('q','',code?'친구를 기다리는 중':'혼자 여행하는 중'));p.append(f,x);const v=el('div','invite');v.style.marginTop='12px';
    if(code){const c=btn(code,copyCode,'code');c.title='눌러서 복사';v.append(c,el('p','','친구가 같은 페이지에서 이 코드를 넣으면 만나요. 이 방은 계속 남아 있어서, 내가 없을 때도 친구가 들어올 수 있어요.'))}else v.append(btn('서버 고르러 가기',()=>$('leaveBtn').click(),'go'),el('p','','지금까지 모은 것은 이 캐릭터가 그대로 가지고 있어요.'));
    B.replaceChildren(p,v,...palBar())})}
  eachF(frExtra);const act={piano:'피아노를 치는 중',star:'망원경을 보는 중',pot:'화덕 앞에 있다',card:'카드 탁자에 있다',gun:'폭죽 룰렛을 하는 중',slot:'과일 게임기를 돌리는 중',rhy:'리듬 게임을 하는 중',wheel:'돌림판을 돌리는 중',board:'놀이판 앞에 앉아 있다',sit:tubeOf(live())===SWM?'바다에 빠져 헤엄치는 중':tubeOf(live())?'오리 튜브를 타고 둥실둥실':'자리에 앉아 있다'}[live().st===2||live().af?'':F.act]||(live().af?'잠수 중 (자리를 비웠다)':live().nl?'널을 뛰는 중':rdSlot(live())?`${RIDES[live().rz[0]].n} 타는 중`:Array.isArray(live().rd)?'업혀 있는 중':riderOf(live())?`${josa(riderOf(live()),'을','를')} 업고 있는 중`:fPit()?'모래에 파묻힌 중':live().st===2?'온천을 하는 중':live().lie?'자는 중':live().fi?'낚시하는 중':live().fz?'얼어 있는 중':'돌아다니는 중'),pt=friendPts();
  set('you',deckKey()+JSON.stringify([F.name,F.info,F.look,frArt.length,frPhoto.length,F.m,F.room,act,pt]),()=>{const p=el('div','prof'),f=el('div','photo'),c=el('canvas'),im=el('img'),x=el('div','fields');im.alt='';f.append(c,im);face(f,c,im,F.look,frArt,frPhoto);x.append(el('b','',F.name),el('q','',F.info||'한마디가 없다'));p.append(f,x);
    const m=el('div');m.innerHTML=meters(F.m);const u=el('ul','effects');u.append(el('li','',`${rname(F.room)}에서 ${act}`));if(live().af)u.append(dzBtn('af',F.pid));const r=el('div');r.innerHTML=`<div class="meter" style="--c:var(--rose)"><div><span>우정</span><span>${frName(pt)} · ${pt}</span></div><i><b style="width:${pt}%"></b></i></div>`;const pr=el('div','row');pr.append(btn('은화 보내기',()=>{if(F&&playable())open_('pay')}),btn('선물하기',()=>{if(F&&playable())open_('gift')}));B.replaceChildren(...deck([p,m,u,r,pr],foc.col),...palBar())})}
function routeUI(){const L=line();set('cars',G.room+crew.map(c=>fOf(c).room+c.col).join(),()=>{$('cars').replaceChildren(...ORDER.map(k=>{const s=el('span',G.room===k?'on':'',CARS[k].n);if(G.room===k)s.append(el('u'));for(const c of crew)if(fOf(c).room===k){const u=el('u','y');u.dataset.c=c.col;u.style.background=c.col;s.append(u)}return s}))});
  const q=$('cars').querySelector('u:not(.y)');if(q)q.style.left=P.x/roomW(G.room)*92+'%';for(const c of crew){const u=$('cars').querySelector(`u.y[data-c="${c.col}"]`);if(u)u.style.left=fOf(c).x/roomW(fOf(c).room)*92+'%'}
  const L2=line();$('nextT').textContent=G.tut?'승강장: 특급 열차를 기다리는 중':L.moving?`${SCENES[L.k].n} · ${stName(L)}까지 ${mmss(L.left)}`:isPub()?pubNext():`${stName(L)} 정차 중 · 출발 버튼을 누르면 떠나요`;$('nextB').style.width=(L.moving?L2.u/RIDE:isPub()?pubBar():1)*100+'%'}

/* ===== 미니맵 ===== */
const MC={bed:'#8fb0e0',sofa:'#d98a92',chair:'#d98a92',cushion:'#d98a92',bench:'#d9a066',parasol:'#ef8a92',piano:'#b48cc0',planter:'#8fd0a5',stove:'#ff9a5c',catshop:'#f0a860',stall:'#ecc568',house:'#c08a62',tree:'#6fae72',event:'#fff0b0',snowpile:'#ffffff',campfire:'#ff8a3c',pit:'#a87c4c',nol:'#e0a860',fwbox:'#ff7a8a',folk:'#f2b8c4',npc:'#8fa8f0',depart:'#ff5a64',door:'#ecd08e',telescope:'#ecd08e',basket:'#e9eef6',fridge:'#cfe6f2'};
function drawRoomMap(g,r,x,y,w,h,big){const L=line(),RW=roomW(r),H=roomH(r),top=r==='st'?100:100,z=Math.min(w/RW,h/(H-top)),ox=x+(w-RW*z)/2,oy=y+(h-(H-top)*z)/2,X=q=>ox+q*z,Y=q=>oy+(clamp(q,top,H)-top)*z,car=CARS[r];
  px(g,ox,oy,RW*z,(H-top)*z,car?mix(car.floor,'#0c1228',.35):r==='sub'?'#5b5868':r==='sea'?'#2f7fae':r==='obs'?'#3a2f58':VIL[L.k].g[0]);px(g,ox,oy,RW*z,Math.max(3,27*z),car?car.wall:'#17224a');
  if(r==='st'){const V=VIL[L.k];px(g,X(340),Y(206),40*z,150*z,V.path);px(g,X(30),Y(306),900*z,32*z,V.path);const [a,b,c,d]=V.water;px(g,X(a),Y(b),c*z,d*z,V.w[0])}
  const L_=r==='st'?[O('door','','',74,110,24,20),...vObjs(L.k)]:r==='sub'?[O('npc','','',330,120,30,30),O('door','','',74,110,24,20)]:FIX[r];
  for(const o of L_){const c=o.shop?'#f2a0b8':MC[o.t];if(o.t==='water')continue;if(o.t==='bath'){px(g,X(o.x),Y(o.y),o.w*z,o.h*z,'#5fb0b8');continue}const hh=Math.min(o.h,o.dep||16);px(g,X(o.x),Y(o.wall?110:o.y+o.h-hh),Math.max(2,o.w*z),Math.max(2,hh*z),c||'#a6764f')}
  if(big&&r==='st'){g.font='13px "IBM Plex Sans KR",sans-serif';g.textAlign='center';for(const [t,a,b] of [[VIL[L.k].shop[0],116,228],[VIL[L.k].tailor,TLX+42,214]]){const q=g.measureText(t).width;px(g,X(a)-q/2-4,Y(b)-13,q+8,18,'rgba(12,18,40,.8)');g.fillStyle='#f6efdf';g.fillText(t,X(a),Y(b))}}
  const dot=(p,c)=>{const a=X(p.x),b=Y(p.y),R=big?7:5;g.fillStyle='#0c1228';g.beginPath();g.arc(a,b,R+2,0,TAU);g.fill();g.fillStyle=c;g.beginPath();g.arc(a,b,R,0,TAU);g.fill()};
  for(const q of ghosts())if(q.room===r)dot(q,'#b98792');for(const c of crew)if(fOf(c).room===r&&!(Array.isArray(fOf(c).p.pt)&&fOf(c).p.pt[2]))dot(fOf(c),c.col);if(G.room===r)dot(P,'#ecc983')}
function miniDraw(){const c=$('miniC'),w=c.clientWidth,d=Math.min(2,devicePixelRatio||1);if(!w)return;const W=w*d|0,H=W*.62|0;if(c.width!==W||c.height!==H){c.width=W;c.height=H}const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);const w_=W/d,h_=H/d;px(g,0,0,w_,h_,'#0c1228');
  drawRoomMap(g,G.room,0,0,w_,h_-30);
  // 열차 전체에서 모두의 위치
  const n=ORDER.length+1,cw=w_/n;[...ORDER,'st'].forEach((r,i)=>{const me=r===G.room||r==='st'&&(G.room==='sub'||G.room==='sea'||G.room==='obs'),y=h_-24;px(g,i*cw+1,y,cw-3,20,me?'#33427a':'#1e2a57');px(g,i*cw+1,y+18,cw-3,2,me?GOLD:'#33427a');g.fillStyle='#f6efdf';g.font='13px "IBM Plex Sans KR",sans-serif';g.textAlign='center';g.fillText(['도박','온천','침대','전망','식당','온실','기관','밖'][i],i*cw+cw/2-1,y+13);
    const D=[...crew.filter(c=>r===fOf(c).room||r==='st'&&['sub','sea','obs'].includes(fOf(c).room)).map(c=>c.col),...(ghosts().some(q=>q.room===r)?['#b98792']:[])];D.forEach((c,k)=>{g.fillStyle=c;g.beginPath();g.arc(i*cw+cw-6-k*(D.length>3?5:8),y+3,D.length>3?3:4,0,TAU);g.fill()});if(me&&!G.guest){g.fillStyle='#ecc983';g.beginPath();g.arc(i*cw+5,y+3,4,0,TAU);g.fill()}});
  const near_=namesF(here),t=crew.length>1&&near_.length?`${josa(near_.join(', '),'과','와')} 같은 곳에 있어요`:F?F.room===G.room?`${josa(F.name,'과','와')} 같은 곳에 있어요`:`${josa(F.name,'은','는')} ${rname(F.room)}에 있어요`:ghosts()[0]?`${josa(ghosts()[0].o.name,'은','는')} ${ghostDoing(ghosts()[0].o.pid)}`:'친구가 타면 분홍 점으로 보여요';if($('miniT').textContent!==t)$('miniT').textContent=t}
$('miniC').onclick=()=>{if(playable())open_('map')};
setInterval(()=>{if(on){miniDraw();if(panel?.t==='map')mapDraw()}},200);

/* 수첩 */
let noteTab='todo';
function todo(){if(G.tut)return[['차장에게 표를 보여 준다',G.tut>2],['특급 열차에 오른다',false]];const A=G.alb,n=o=>Object.keys(o).length;return[['창가에 앉아 풍경 엽서를 받는다',n(A.post)>0],['화덕에서 요리를 하나 만든다',n(A.dish)>0],['온실칸 화분에 씨앗을 심는다',G.farm.some(Boolean)||G.alb.grew],['벽의 버튼으로 출발을 부탁한다',G.trn.v>=0],['온천에 몸을 담근다',!!A.bath],['마을에서 무언가를 줍는다',n(A.keep)>0],['마을에서 물고기를 낚는다',n(A.fish)>0],['눈사람, 풍등, 모래성, 별빛 병 중 하나를 만든다',n(A.event)>0],['마을 의상실에서 옷을 산다',G.own.o.length+G.own.t.length+(G.own.n?.length||0)+(G.own.r?.length||0)>0],['도박칸에서 한 번 이긴다',G.luck>0],['캔버스에 그림을 완성한다',G.pics.length+G.picOut.length>0],['카메라로 사진을 찍는다',shots.length>0],['친구를 눈덩이로 맞힌다',G.hits>0],['피아노 한 곡을 끝까지 친다',n(A.song)>0],['별자리를 하나 찾는다',n(A.star)>0],['친구에게 딱밤을 때린다',flkDone>0||G.five],['친구와 ‘길동무’가 된다',Object.values(G.fr).some(v=>v>=15)]]}
function noteUI(force){
  if(flkDone&&!G.five)G.five=1; /* 예전 하이파이브 칸을 그대로 쓴다 */if(G.farm.some(Boolean))G.alb.grew=1;
  set('tabs',noteTab,()=>$('tabs').replaceChildren(...[['todo','할 일'],['album','앨범'],['memo','메모']].map(([k,t])=>{const b=btn(t,()=>{noteTab=k;noteUI(1)});b.setAttribute('aria-pressed',noteTab===k);return b}),...[['레시피북','dish'],['낚시 도감','fish'],['곤충 도감','bug']].map(([t,k])=>btn(t,()=>bookOpen(k),'bookb'))));
  const key=noteTab+(noteTab==='todo'?todo().map(q=>+!!q[1]).join(''):noteTab==='memo'?'':JSON.stringify(G.alb)+mediaKey());if(force)last.note='';
  set('note',key,()=>{const B=$('noteB');
    if(noteTab==='todo'){const u=el('ul');u.append(...todo().map(([t,d])=>el('li',d?'done':'',t)));B.replaceChildren(u)}
    if(noteTab==='memo'){const a=el('textarea');a.id='memo';a.value=G.memo;a.placeholder='여행 메모';a.setAttribute('aria-label','메모');a.oninput=()=>{G.memo=a.value.slice(0,4000);save()};B.replaceChildren(a)}
    if(noteTab==='album'){const g=el('div','post');STOPS.forEach(i=>{const s=SCENES[i],f=el('figure',G.alb.post[i]?'':'no'),c=el('canvas');c.width=110;c.height=70;const q=c.getContext('2d');if(G.alb.post[i]){q.drawImage(postcard(i),0,0)}else px(q,0,0,110,70,'#141d3f');f.append(c,G.alb.post[i]?s.n:'빈 자리');if(G.alb.post[i]>1)f.append(el('em','','함께'));g.append(f)});
      const tags=(t,list,o)=>{const w=el('div','tags');w.append(...list.map((n,i)=>el('span',o[i]?o[i]>1?'yes':'':'no',o[i]?n+(o[i]>1?' · 함께':''):'?')));return[el('h4','',t),w]};const kp=[...FORAGE.flat(),...SPEC];
      B.replaceChildren(...mediaAlbum(),el('h4','','풍경 엽서'),g,...tags('마을에서 만든 것',EVENTS.map(e=>e[0]),G.alb.event),...tags('낚은 물고기',VIL.flatMap(v=>v.fish).map(k=>ITEMS[k][0]),VIL.flatMap(v=>v.fish).map(k=>G.alb.fish[k])),...tags('잡은 곤충',BUGL.map(i=>BUGS[i][0]),BUGL.map(i=>G.alb.bug?.['bug'+i])),...tags('별자리',CONST.map(c=>c.n),G.alb.star),...tags('연주한 곡',SONGS.map(s=>s.t),G.alb.song),...tags('주운 것',kp.map(k=>ITEMS[k][0]),kp.map(k=>G.alb.keep[k])))}})}
const pcC={};function postcard(i){if(pcC[i])return pcC[i];const c=mkc(220,SH),o=mkc(110,70);drawScene(c.getContext('2d'),i,220,90,1200);const g=o.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(c,60,34,110,70,0,0,110,70);return pcC[i]=o}

/* ===== 1초마다 ===== */
setInterval(()=>{if(!on)return;const L=line();
  G.warm=clamp(G.warm-(warmed()?0:G.room==='st'&&L.k===0?.12:.03),0,100);if(P.sit&&P.sit.win){G.calm=clamp(G.calm+.6,0,100);G.warm=clamp(G.warm+(P.sit.bath?5:.1),0,100);if(P.sit.bath){G.alb.bath=1;G.pep=100;G.hot=Date.now()+180e3;const s=(Date.now()-P.sit.at)/1000|0;if(s===2||s>9&&s%14===0)autoSay(pick(AUTOT))}const s=Date.now()-P.sit.at,tg=someF(()=>here()&&live().st);
    if(s>9000&&!L.sub){const v=tg?2:1;if((G.alb.post[L.k]||0)<v){G.alb.post[L.k]=v;log(`‘${SCENES[L.k].n}’ 엽서를 ${v>1?'함께 본 풍경으로':'앨범에'} 붙였다.`);toast(v>1?`‘${SCENES[L.k].n}’ 엽서에 함께 도장이 찍혔어요`:`‘${SCENES[L.k].n}’ 엽서를 받았어요`);ding();save()}}
    if(tg&&++sitT%15===0)eachF(()=>{if(here()&&live().st)friendUp(1)})}
  readFriend();refund();renderUI()},1000);let sitT=0;
let wasMoving=null;setInterval(()=>{if(!on)return;const m=line().moving;if(wasMoving!==null&&m!==wasMoving&&!G.tut){const L=line();chime();log(m?`열차가 ${josa(SCENES[L.k].st,'을','를')} 향해 떠난다.`:`${stName(L)}에 섰다. 침대칸 승강구로 내릴 수 있다.`);toast(m?'출발합니다!':G.guest?`${stName(L)}에 섰어요`:`${stName(L)}에 섰어요. 침대칸 승강구로 내려 보세요`);renderUI()}wasMoving=m},500);
setInterval(()=>{if(on){save()}},8000);
document.addEventListener('visibilitychange',()=>{if(on&&document.hidden){save();srvSave()}});

/* ===== 반복 ===== */
let lt=0;
function loop(t){const dt=Math.min(50,t-lt);lt=t;try{if(on){readFriend();step(dt);render(t,dt);pushPresence();if(panel?.t==='star')starDraw(t)}else titleDraw(t);if(++okN===60)window.loadOk?.();badN=0}catch(e){console.error(e);if(++badN===90&&okN<60)window.loadAgain?.()}requestAnimationFrame(loop)}
let okN=0,badN=0; // 처음부터 계속 그리지 못하면 파일이 덜 온 것이다
function titleDraw(t){const c=$('titlecv'),g=c.getContext('2d'),k=STOPS[Math.floor(t/9000)%STOPS.length];g.imageSmoothingEnabled=false;px(g,0,0,480,200,'#0a0e1e');g.save();g.translate(0,34);drawScene(g,k,480,t*.03,t);g.restore();px(g,0,0,480,34,SCENES[k].sky[0]);px(g,0,160,480,40,'#1a2038');px(g,0,176,480,2,'#6a7086');for(let x=-(t*.09%14);x<480;x+=14)px(g,x,178,7,6,'#33293a');
  g.drawImage(trainSide(),-400+Math.sin(t/3000)*6|0,87+(Math.floor(t/420)%2?0:0));const X=360+Math.sin(t/3000)*6;for(let i=0;i<7;i++){const q=((t/1400+i/7)%1);g.fillStyle=`rgba(240,240,250,${.4*(1-q)})`;g.beginPath();g.arc(X+86-q*190-0,92-q*46,3+q*12,0,TAU);g.fill()}glow(g,X+118,130,30,'#ffcf87',.45)}

/* ===== 타이틀 ===== */
const newCode=()=>Array.from({length:4},()=>pick([...'ABCDEFGHJKMNPQRSTUVWXYZ23456789'])).join('');
const sess=()=>{try{sessionStorage.setItem(SESS,JSON.stringify({c:code,p:G.pid,at:Date.now()}))}catch{}};
async function copyCode(){try{await navigator.clipboard.writeText(code);toast('방 코드를 복사했어요')}catch{toast(`방 코드는 ${code}예요`)}}$('codeChip').onclick=copyCode;
function pv(){const g=$('pv').getContext('2d');g.clearRect(0,0,50,50);const s=sprite(G.look,G.art);if(s)g.drawImage(s.f[0],0,0)}
$('rnd').onclick=()=>{setArt('');const own=(L,t)=>pick(L.map((_,i)=>i).filter(i=>owned(L[i],i,t)));G.look={...lkRnd(),h:R(HAIRS.length),e:R(EYES.length),s:R(SKINS.length),o:own(OUTFITS,'o'),t:own(HATS,'t'),n:own(SCARVES,'n'),r:own(TAILS,'r'),x:0,y:0};save();pv();charsUI()};
$('dress').onclick=()=>{if(on||panel)return;draw=null;pickAt='';panel={t:'studio',act:''};$('pT').textContent=PT.studio;studioUI();dock()};$('dressDlg').onclose=()=>{if(docked)close_()};
$('inName').value=G.name;$('inName').oninput=e=>{G.name=str(e.target.value,12).trim();save();charsUI()};
/* 캐릭터 고르기 */
function useChar(o){if(on||!o)return;G=o;P.x=G.x;P.y=G.y;P.face=1;shots=shotLoad();GH.clear();palClear();offs=[];offP=null;mySay=myEmo=null;myBall=null;logs.length=0;if(ME.ch.includes(G.pid)&&ME.cur!==G.pid){ME.cur=G.pid;saveMe()}$('inName').value=G.name;$('err').textContent='';if(out)out.gain.value=G.bgm?.5:0;bgmUI();fixArt();pv();charsUI();if(panel?.t==='studio')studioUI()}
const blank=()=>{const f=fresh();f.bgm=G.bgm;f.draft=1;return f}; // draft: 아직 다 만들지 않은 캐릭터는 저장하지 않는다
let delSure='';
function charsUI(){const L=ME.ch.map(p=>p===G.pid?G:charOf(p)).filter(Boolean);if(!ME.ch.includes(G.pid))L.push(G);
  $('chars').replaceChildren(...L.map((q,i)=>{const b=btn('',()=>{if(q.pid!==G.pid){delSure='';useChar(q)}}),c=el('canvas');c.width=c.height=50;const s=sprite(q.look,q.art);if(s)c.getContext('2d').drawImage(s.f[0],0,0);b.append(c,el('b','',q.name||'새 승객'),el('small','',`은화 ${q.won}닢`));b.setAttribute('aria-pressed',q.pid===G.pid);b.dataset.pid=q.pid;return b}),
    ...(L.length<CMAX&&ME.ch.includes(G.pid)?[(()=>{const b=btn('',()=>{delSure='';useChar(blank());$('inName').focus()},'add');b.append(el('i','','+'),el('b','','새 캐릭터'),el('small','','처음부터 시작'));return b})()]:[]));
  const d=$('delChar');d.hidden=!ME.ch.includes(G.pid);d.textContent=delSure===G.pid?`정말 지울까요? ${G.name||'이 캐릭터'}의 은화와 가방도 사라져요`:'이 캐릭터 지우기'}
$('delChar').onclick=()=>{const p=G.pid;if(delSure!==p){delSure=p;return charsUI()}delSure='';ME.del[p]=Date.now();ME.ch=ME.ch.filter(q=>q!==p);dirty.delete(p);try{localStorage.removeItem(CK+p);localStorage.removeItem(NSK+'photos.'+p)}catch{}for(const r of ME.rooms)srvForget(r.c,p);ME.cur=ME.ch[0]||'';saveMe();useChar(charOf(ME.cur)||blank())};
/* 서버 고르기 */
function roomsUI(){const L=[...ME.rooms].sort((a,b)=>b.at-a.at),nm=p=>p===G.pid?G.name:charOf(p)?.name;$('rooms').hidden=!L.length;
  $('rooms').replaceChildren(...L.map(r=>{const d=el('div','rm'),t=el('div'),w=(r.w||[]).map(q=>q.name).join(', '),x=btn('×',()=>{if(x.dataset.sure){ME.rooms=ME.rooms.filter(q=>q!==r);ME.rdel[r.c]=Date.now();saveMe();return roomsUI()}x.dataset.sure=1;x.textContent='목록에서 빼기'},'x');x.setAttribute('aria-label',`방 ${r.c} 목록에서 빼기`);
    t.append(el('b','',r.n||`방 ${r.c}`),el('small','',[r.n?`코드 ${r.c}`:'',w?`${w}와 함께`.replace(/(.)와 함께$/,(_,c)=>josa(c,'과','와')+' 함께'):'아직 혼자 탄 방',nm(r.who)?`지난번 ${nm(r.who)}`:'',agoOf(r.at)].filter(Boolean).join(' · ')));const rs=el('div','rens');rs.append(btn('이름 바꾸기',()=>renameRoom(r.c),'ren'),btn('내 캐릭터 기록',()=>recOpen(r.c),'ren'));t.append(rs);d.append(t,btn('들어가기',()=>pickFor({c:r.c,who:r.who}),'go'),x);return d}))}
function ready(){G.name=str($('inName').value,12).trim();if(!G.name){$('err').textContent='이름을 먼저 적어 주세요.';$('inName').focus();return false}delete G.draft;save();return true}
let joining=false;
async function start(c,typed){if(joining)return;if(c===PUB){$('err').textContent=PUBGONE;return}joining=true;const mine=await chTake(G.pid);if(mine)chFresh();else{await chScan();$('err').textContent=chMulti?`${josa(G.name||'이 캐릭터','은','는')} 다른 탭에서 타고 있어요. 여기서는 다른 캐릭터를 골라 주세요.`:'이미 다른 탭에서 타고 있어요. 그 탭에서 내린 다음 다시 눌러 주세요.'}if(!mine||!ready()){joining=false;if(mine)chDrop();return}const bs=$('start').querySelectorAll('button');bs.forEach(b=>b.disabled=true);$('err').textContent=c?'승강장으로 가는 중이에요.':'';
  try{const got=await Promise.race([cloudReady,wait(window.ACCT?15000:3000)]);if(window.ACCT&&!got)throw Error('계정에 저장된 캐릭터를 불러오지 못했어요. 인터넷 연결을 확인하고 새로고침해 주세요.');if(c)await enterRoom(c,typed);else{worldTo('');chatEnter()}$('err').textContent='';sess();begin();setTimeout(chatPull,6000)}catch(e){chDrop();$('err').textContent=e.message}joining=false;bs.forEach(b=>b.disabled=false)}
$('roomNo').onclick=()=>$('roomDlg').close('');$('mkRoom').onclick=()=>askName('새 방의 이름을 정해 주세요','','만들기',n=>pickFor({c:newCode(),name:n}));$('solo').onclick=()=>pickFor({c:''});
$('start').onsubmit=e=>{e.preventDefault();if(!$('t2').hidden)return pickGo();const c=$('inCode').value.toUpperCase().replace(/[^A-Z0-9]/g,'');if(c.length!==4){$('err').textContent='친구가 알려 준 코드 4자를 넣어 주세요.';return}pickFor({c,typed:c!==PUB&&!ME.rooms.some(r=>r.c===c)})};
function begin(){on=true;document.body.classList.add('on');$('title').hidden=true;$('app').hidden=false;$('myInfo').value=G.info;muteUI();for(const k in last)delete last[k];wasMoving=null;
  if(G.tut){G.tut=1;G.room='sub';P.x=150;P.y=164;S.train=0;S.tw=false}else{beganAt=Date.now();if(G.room==='sub'||G.room==='st'&&!behind()&&(line().moving||line().sub)||!CARS[G.room]&&G.room!=='st'){G.room='cabin';P.x=300;P.y=150}else{if(G.room==='st'&&!G.stAt)G.stAt=[code,G.trn.v];P.x=G.x;P.y=G.y}}
  setTimeout(srvSave,800);P.sit=P.lie=P.fish=P.hold=P.carry=P.rid=P.pit=P.snw=P.nol=P.yank=null;P.bal=[];P.ice=P.fall=P.dk=0;myTicket=false;chatShow(false);co.ev=null;evO={v:null,m:{}};OB=objs();if(G.room!=='onsen'||!inPool(P))for(let i=0;i<80&&solid(P.x,P.y);i++)P.y=P.y<roomH(G.room)-12?P.y+1:G.y;renderUI();if(G.guest)log('공개 서버를 구경하는 중이다. 다른 사람에게는 보이지 않는다.');else if(code===PUB)log('공개 서버의 열차에 탔다. 마을마다 10분씩 쉬고 다음 마을로 떠난다.');else if(code)log(`${roomName(code)?`‘${roomName(code)}’ 방`:`방 ${code}`}에 들어왔다. 이 방은 계속 남아 있어서 언제든 혼자서도, 여럿이서도 탈 수 있다.`);if(G.tut)tutIntro();else if(behind())wakeBed();else if(!G.guest)log('다시 열차에 올랐다.');window.scrollTo(0,0)}
$('myInfo').oninput=e=>{G.info=str(e.target.value,24);save()};
$('leaveBtn').onclick=()=>{save();srvSave();close_();$('talk').hidden=$('codeChip').hidden=true;talkDone=null;S.busy=false;on=false;leaveRoom();try{sessionStorage.removeItem(SESS)}catch{}document.body.classList.remove('on');$('app').hidden=true;$('title').hidden=false;$('inName').value=G.name;$('inCode').value='';pv();charsUI();roomsUI();srvNames()};
$('studioBtn').onclick=()=>{if(!S.busy)open_('studio')};$('helpBtn').onclick=()=>$('help').showModal();

/* 로그인한 사람의 캐릭터와 서버 목록을 계정에도 둔다 (다른 기기에서 이어 하기). 안 되면 이 브라우저에만 남는다. */
const domReady=new Promise(r=>document.readyState==='loading'?document.addEventListener('DOMContentLoaded',r):r());
let cloudPush=async()=>true;
const cloudReady=(async()=>{try{await domReady;const [db,user]=await Promise.all([window.claude?.use?.('db'),window.claude?.use?.('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;const base=`data/users/${id}`,s=await db.collection(base).get();if(s.metadata?.fromCache)return;await chScan();
  const seen={};let ch=0;const take=d=>{const o=fill_(JSON.parse(d.json));if(!o||!o.name||ME.del[o.pid]||chBusy.has(o.pid))return;const l=o.pid===G.pid?G:charOf(o.pid);if(l&&ME.ch.includes(o.pid)&&l.at>=o.at)return;if(o.pid===G.pid&&on)return;lsSet(CK+o.pid,o);if(!ME.ch.includes(o.pid))ME.ch.push(o.pid);ch=1;if(o.pid===G.pid)useChar(charOf(o.pid)||o)};
  const D=s.docs.map(q=>[q.id,q.data()]),ix=D.find(q=>q[0]==='index')?.[1];
  if(ix){for(const k of ['del','rdel'])for(const p in ix[k]||{})ME[k][p]=Math.max(ME[k][p]||0,ix[k][p]);const mine=ME.ch.filter(p=>ME.del[p]&&!(on&&p===G.pid));if(mine.length){ME.ch=ME.ch.filter(p=>!mine.includes(p));for(const p of mine)try{localStorage.removeItem(CK+p)}catch{}ch=1}
    for(const r of ix.rooms||[]){const l=ME.rooms.find(q=>q.c===r.c);if((ME.rdel[r.c]||0)>=r.at)continue;if(!l)ME.rooms.push({...r,w:[...(r.w||[])]});else if(r.at>l.at)Object.assign(l,r)}ME.rooms=ME.rooms.filter(r=>r.at>(ME.rdel[r.c]||0))}
  for(const [k,d] of D){if(k!=='save'&&!k.startsWith('c-')||typeof d?.json!=='string')continue;try{if(k!=='save')seen[k.slice(2)]=d.at;take(d)}catch{}}
  if(ix&&ix.ch)ME.ch.sort((a,b)=>(ix.ch.indexOf(a)+1||99)-(ix.ch.indexOf(b)+1||99));
  saveMe();for(const p of ME.ch)if(!((charOf(p)?.at||0)<=(seen[p]||-1)))dirty.add(p);
  srvNames();if(!on){if(!ME.ch.includes(G.pid)&&!G.name&&ME.ch.length)useChar(ME.ch.map(charOf).filter(Boolean).sort((a,b)=>b.at-a.at)[0]);charsUI();roomsUI()}
  let busy=false;const push=cloudPush=async()=>{if(busy||window.SAVE_STOP)return false;busy=true;
    try{for(const p of [...dirty]){dirty.delete(p);if(chBusy.has(p))continue;const o=p===G.pid?G:charOf(p);if(o&&!ME.del[p])try{await db.doc(`${base}/c-${p}`).set({at:o.at,name:o.name,json:JSON.stringify(o)})}catch{dirty.add(p)}}
      if(meDirty){meDirty=false;try{for(const p in ME.del)if(seen[p]){await db.doc(`${base}/c-${p}`).delete();delete seen[p]}}catch{}try{await db.doc(`${base}/index`).set({ch:ME.ch,rooms:ME.rooms,del:ME.del,rdel:ME.rdel,at:Date.now()})}catch{meDirty=true}}}finally{busy=false}const ok=!dirty.size&&!meDirty;window.onCloud?.(ok);return ok};
  setTimeout(push,1500);setInterval(push,20000);return true}catch{}})();
Promise.all([domReady,basesReady,Promise.race([Promise.all(['8px Galmuri7','12px Galmuri11'].map(f=>document.fonts.load(f,'No 가'))).catch(()=>{}),wait(1500)])]).then(()=>{ready_=1;pv();charsUI();roomsUI();srvNames();requestAnimationFrame(loop)});
