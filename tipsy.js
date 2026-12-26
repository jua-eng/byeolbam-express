/* ===== 빙글이와 눈꽃 썰매에서 내린 뒤의 어지럼증, 와인에 취하기 =====
   tp=[어지럼이 끝나는 시각, 술이 깨는 시각, 취한 정도(2 알딸딸, 3 완전히)] */
ICON.wine=['.wwwwww.','.wrrrrw.','.wrrrrw.','.wrrrrw.','..wrrw..','...ww...','...ww...','..wwww..'];
const TPW=70e3,TPX=['어지러워…','세상이 빙글빙글…','땅이 왜 돌지?','속이 울렁거려…','잠깐만, 나 좀 잡아 줘','누가 두 명으로 보여…','별이 보인다…'],TPD=['딸꾹!','헤헤, 기분 좋다~','얼굴이 뜨끈뜨끈해','나 안 취했어!','열차가 좀 흔들리네~','한 잔 더…?','딸꾹… 딸꾹!'];
TPX.forEach((t,i)=>EMO['dz'+i]=t);TPD.forEach((t,i)=>EMO['wn'+i]=t);
let tpS=0,tpW=0,tpN=0,tpAt=0,tpWas=0;
const tpGet=(s,w,n)=>{const t=Date.now(),a=clamp((s-t)/3500,0,1),b=clamp((w-t)/6000,0,1)*n/3;return a>0||b>0?{s:a,w:b}:null};
const tpMe=()=>tpGet(tpS,tpW,tpN),tpF=()=>{const q=live()?.tp;return Array.isArray(q)?tpGet(q[0]?num(q[0],0,9e15)+skew:0,q[1]?num(q[1],0,9e15)+skew:0,num(q[2],0,3)):null};
/* 머리 끝이 몇 칸 기우는지. 어지러우면 빠르게 돌고, 취하면 느릿느릿 휘청거린다 */
const tpLean=(q,t)=>q?q.s*(Math.sin(t/210)*4.5+Math.sin(t/93)*1.2)+q.w*(Math.sin(t/430)*6.5+Math.sin(t/170)*2):0;
function tpSpin(k){tpS=Date.now()+8e3+k*14e3;tpAt=Date.now()+2600+R(1200);tpWas=1;emote('dizzy');log(pick(['땅이 아직도 빙글빙글 돈다. 똑바로 걸을 수가 없다.','내렸는데도 세상이 돈다. 잠깐 앉아 있을까.']));renderUI()}
/* 와인은 한 모금만 마셔도 취하고, 마실수록 더 취한다 */
function tpSip(){tpN=tpW>Date.now()?3:2;tpW=Date.now()+TPW;tpAt=Date.now()+2600;tpWas=1;log(tpN<3?'한 모금에 얼굴이 새빨개졌다. 다리가 풀린다.':'완전히 취했다! 바닥이 출렁거린다.');pushPresence(1);renderUI()}
{const base=use;use=function(k){const r=base(k);if((k==='coffee'||k==='ion')&&tpW>Date.now()){tpW=0;tpN=0;log(`${josa(ITEMS[k][0],'을','를')} 마시니 술이 확 깬다.`);pushPresence(1);renderUI()}return r}}
const tpMood=()=>{const n=Date.now(),a=[];if(tpS>n)a.push('세상이 빙글빙글 돈다');if(tpW>n)a.push(['','볼이 발그레하다','알딸딸하다','완전히 취했다'][tpN]);return a};
STEPS.push(dt=>{const n=Date.now(),q=tpMe();if(!q){if(tpWas){tpWas=0;tpN=0;log('이제 좀 정신이 든다.');pushPresence(1);renderUI()}return}
  // 걸을 때 옆으로 비틀거린다. 벽이나 물건 속으로는 밀리지 않는다
  if(P.walk&&!P.sit&&playable()){const t=performance.now(),v=(q.s*.03+q.w*.034)*dt,x=P.x+Math.sin(t/380)*v,y=P.y+Math.sin(t/510+1)*v*.8;if(x>14&&x<roomW(G.room)-14&&!solid(x,P.y))P.x=x;if(y>136&&y<roomH(G.room)-11&&!solid(P.x,y))P.y=y}
  if(n>tpAt&&!P.mg&&(!myEmo||n-myEmo.at>3400)&&!(mySay&&n-mySay.at<4000)){const spin=q.s>0&&(q.w===0||R(2)),L=spin?TPX:TPD;tpAt=n+4200+R(2200);emote((spin?'dz':'wn')+R(L.length));if(!spin){bell(hz(14),0,.05,.08);bell(hz(19),.07,.04,.07)}}});
PUBS.push(()=>({tp:tpS>Date.now()||tpW>Date.now()?[Math.round(tpS),Math.round(tpW),tpN]:null}));
/* 붉은 얼굴, 머리 위를 도는 별, 뽀글거리는 술기운 */
function tpDraw(g,x,y,t,o){const q=o.tp;if(!q||o.lie)return;const L=tpLean(q,t+x*(o.sit?7:0)),at=h=>Math.round(x+L*h/40),Y=Math.round(y);
  if(q.w>0){const a=.4+q.w*.45,X=at(15);const r_=w=>`rgba(236,72,88,${a*w})`;for(const u of [X-11,X+6]){px(g,u,Y-16,6,3,r_(.75));px(g,u+1,Y-17,4,1,r_(.5));px(g,u+1,Y-13,4,1,r_(.4))}if(q.w>.5)px(g,X-2,Y-14,5,1,r_(.6));
    for(let i=0;i<2+Math.round(q.w*3);i++){const z=(t/1900+i*.31)%1,u=at(44)+Math.round(Math.sin(t/300+i*2)*4)+(i*9)%26-12;g.globalAlpha=(1-z)*.85;const v=Y-44-Math.round(z*18),c='#ffb4c4';px(g,u,v-1,2,1,c);px(g,u,v+2,2,1,c);px(g,u-1,v,1,2,c);px(g,u+2,v,1,2,c);g.globalAlpha=1}}
  if(q.s>0){const X=at(40),V=Y-41;g.globalAlpha=Math.min(1,q.s*1.5);for(let i=0;i<4;i++){const z=t/260+i*TAU/4,u=Math.round(X+Math.cos(z)*20),v=Math.round(V+Math.sin(z)*5);if(i%2){px(g,u-2,v,5,1,'#ffe58a');px(g,u,v-2,1,5,'#ffe58a');px(g,u-1,v-1,3,3,'#fff6c8')}else{px(g,u-1,v-2,3,1,'#c8b4ff');px(g,u-2,v-1,1,3,'#c8b4ff');px(g,u-1,v+2,4,1,'#c8b4ff');px(g,u+2,v-1,1,2,'#c8b4ff');px(g,u,v,2,1,'#c8b4ff')}}
    g.globalAlpha=1}}
