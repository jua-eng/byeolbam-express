/* ===== 리듬 게임의 새 곡 =====
   달리는 비창: 베토벤 비창 소나타 3악장(1798)의 주제를 빠른 박자로 새로 편곡했다.
   왕벌의 비행: 림스키코르사코프의 오페라 곡(1900)을 게임에 맞게 새로 편곡했다. 두 원곡 모두 저작권이 끝났다.
   mel은 [음, 박], bas는 [음, 시작 박, 길이]. 음은 가온 도에서 센 반음 수다. 가락과 반주는 기계가 여리게 치고, 박자에 맞춰 누른 음이 크게 울린다 */
const RTUNE=(()=>{
  const R_=null,run=[[20,.5],[19,.5],[17,.5],[15,.5],[14,.5],[12,.5],[11,.5]],up=[[7,.5],[12,.5],[14,.5]],
    b56=[[20,2],[14,1],[15,.5],[17,.5],[19,2],[12,1],[12,.5],[14,.5],[15,1],[15,.5],[17,.5],[14,1],[14,.5],[15,.5]],
    A=[[15,1.5],[17,.5],[14,1.5],[15,.5],[12,2],[12,.5],[11,.5],[12,.5],[14,.5],[15,.5],[14,.5],[15,.5],[17,.5],[19,1],[19,1],[19,3],[17,.5],[19,.5],...b56,[12,1],[R_,2],[17,.5],[19,.5],...b56,[12,1],[22,3.5],...run,[12,1],[24,3.5],...run,[12,1],[14,1],[15,1],[23,1]],
    // 두 번째는 긴 음을 옥타브로 잘게 튕겨서 더 달린다
    B=A.flatMap(([p,d])=>p===R_?[[12,.5],[7,.5],[12,.5],[14,.5]]:d<1?[[p,d]]:Array.from({length:d*2},(_,i)=>[i%2?p-12:p,.5])),
    mel1=[[R_,.5],...up,...A,[24,1],[R_,1.5],...up,...B,[24,.5],[19,.5],[15,.5],[12,.5],[12,2]];
  const C={c:[-12,-9,-5,0],f:[-12,-7,-5,-1],g:[-17,-13,-7,-5],d:[-19,-16,-13,-10],a:[-16,-12,-9,-6],s:[-12,-8,-5,-2],m:[-19,-16,-12,-7],A:[-16,-12,-9,-4]},bas1=[];
  const seq='cfcccgggddcacgccddcacgcsmgAsmgcgcc';for(let r=0;r<2;r++)[...seq].forEach((k,i)=>C[k].forEach((p,j)=>bas1.push([p,2+r*68+i*2+j*.5,.5])));
  const down=[28,27,26,25,26,25,24,23,24,23,22,21,20,19,18,17],a1=[16,15,14,13,12,17,16,15],a2=[16,15,14,13,12,13,14,15],a3=[16,15,14,13,14,13,12,11],a4=[12,13,14,15,16,17,16,15],a5=[12,13,14,15,16,18,19,20],
    th=(k,end)=>[...a1,...a2,...a1,...a2,...a3,...a4,...a3,...end].map(p=>p+k),up8=n=>Array.from({length:8},(_,i)=>n+i),buz=k=>[k,k-12,k-12,k-12,k-12,k-12,k-12,k-12,k+1,k,k-1,k,k+1,k,k-1,k],
    N2=[...down,...down.map(p=>p-12),...th(0,a5),...th(5,a4),...buz(21),...buz(21),21,22,23,24,25,24,23,22,21,22,23,24,25,24,23,22,...buz(26),...down,...th(12,a5),...up8(4),...up8(12),...up8(16),...up8(24)],
    mel2=[...N2.map(p=>[p,.25]),[33,1],[21,1],[9,2]],bas2=[];
  // 왕벌의 반주: 한 박에 한 번씩 현을 뜯는다. 마디마다 화음 하나
  const H='E.E. ADADAEAE DGDGDADA DEDEAA DG E. ADADAEAE EEEE'.replace(/ /g,''),RT={E:-20,A:-15,D:-10,G:-17,'.':null},bars=Math.ceil(N2.length/8);
  for(let i=0;i<bars;i++){const p=RT[H[i%H.length]];if(p===null||p===undefined)continue;bas2.push([p,i*2,.5],[p+12,i*2+1,.4],[p+19,i*2+1,.4])}
  const last=bars*2;bas2.push([-15,last,.9],[-3,last+1,.9],[-15,last+2,2]);
  return[{t:'달리는 비창',b:132,mel:mel1,bas:bas1,one:1,drum:1},{t:'왕벌의 비행',b:124,mel:mel2,bas:bas2}]})();
RSONG.push(...RTUNE);
const TGAP=[400,185,160,140];
function tuneChart(s,lv){const S_=RSONG[s],V=RLV[lv],q=rng(s*7+3+lv*13),ms=60e3/(S_.b*V.sp),M=[],a=[],au=[];let len=0;for(const [,d] of S_.mel)len+=d;
  const reps=S_.one?1:V.r;for(let r=0;r<reps;r++){let b=r*len;for(const [p,d] of S_.mel){if(p!==null){M.push([p,b]);au.push({t:b*ms,p,v:.05,l:Math.min(1.1,.25+d*.35)})}b+=d}for(const [p,x,d] of S_.bas)au.push({t:(r*len+x)*ms,p,v:.06,l:.2+d*.3})}
  const end=len*reps;if(S_.drum)for(let b=2;b<end-2;b++)au.push({t:b*ms,k:b%2?2:1},{t:(b+.5)*ms,k:3});
  // 센 박부터 고르고, 난이도마다 정한 간격보다 좁으면 뺀다
  const got=[],w=b=>b%1?b%.5?0:1:2;for(const lvl of [2,1,0])for(const [p,b] of M){if(w(b)!==lvl)continue;const t=b*ms;if(got.some(o=>Math.abs(o.t-t)<TGAP[lv]))continue;if(lvl<2&&q()>=V.e)continue;got.push({t,p})}
  got.sort((x,y)=>x.t-y.t);let pl=-1,pp=0,pt=-1e4;for(const o of got){let l=((o.p*7/12|0)+4e2)%4;if(pl>=0&&o.p!==pp&&l===pl)l=(pl+(o.p>pp?1:3))%4;if(lv>1&&o.t-pt<260&&l===pl)l=(l+1+(q()*2|0))%4;a.push({t:o.t,n:0,p:o.p,l});if(V.c&&q()<V.c&&o.t-pt>200)a.push({t:o.t,n:0,p:o.p-12,l:(l+1+(q()*3|0))%4});pl=l;pp=o.p;pt=o.t}
  return{a,ms,len:end*ms,au:au.sort((x,y)=>x.t-y.t),ai:0}}
{const base=chart;chart=function(s,lv){return RSONG[s].mel?tuneChart(s,lv):base(s,lv)}}
/* 북 대신: 1 쿵, 2 탁, 3 칙 */
function tuneHit(k,at){if(k===1)return bell(hz(-29),at,.13,.16);if(!ac||!G.bgm)return;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),n=ac.currentTime+at,d=k===2?.09:.035;s.buffer=noiseB;f.type=k===2?'bandpass':'highpass';f.frequency.value=k===2?1500:6500;g.gain.setValueAtTime(k===2?.12:.035,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);s.connect(f);f.connect(g);g.connect(sfx);s.start(n);s.stop(n+d+.02)}
/* 소리는 조금 앞서서 예약해 두어 화면이 버벅여도 박자가 밀리지 않는다 */
function tunePlay(now){if(!rh?.au)return;let o;while((o=rh.au[rh.ai])&&o.t<now+140){rh.ai++;if(o.t<now-120)continue;const at=Math.max(0,(o.t-now)/1e3);o.k?tuneHit(o.k,at):bell(hz(o.p),at,o.v,o.l)}}
