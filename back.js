/* ===== 새로고침하면 타고 있던 방으로 바로 돌아간다. window.BACK은 index.html 앞쪽에서 정한다(첫 화면이 번쩍이지 않게) =====
   sess()가 이 창에 {c 방 코드('' 혼자), p 캐릭터, at 마지막으로 켜져 있던 때}를 남기고, 내리기를 누르면 지운다. 새 창으로 열면 첫 화면부터 */
{const mark=()=>{if(on&&!window.SAVE_STOP){save();sess()}};setInterval(()=>{if(on)sess()},10e3);addEventListener('pagehide',mark);
  const B=window.BACK,done=()=>document.documentElement.classList.remove('back');
  Promise.all([domReady,basesReady]).then(async()=>{if(!B)return;if(on||window.ACCOUNTS&&!window.ACCT)return;
    await Promise.race([cloudReady,wait(window.ACCT?15000:3000)]);if(on)return;if(G.pid!==B.p){const o=ME.ch.includes(B.p)&&charOf(B.p);if(!o)return;useChar(o)}
    if(!G.name)return;if(G.room==='sea'){G.room='st';G.x=P.x=412;G.y=P.y=574}if(G.room==='obs'){G.room='st';G.x=P.x=OBX+62;G.y=P.y=648}await start(B.c)}).catch(()=>{}).then(done);
  // 연결이 오래 걸리면 기다리지 않고 첫 화면을 보여 준다
  if(B)setTimeout(done,25e3)}

/* 다마고치는 없어졌다: 샀던 사람에게는 값과 남은 사료 값을 돌려준다 */
{const base=begin;begin=function(){const n=(G.tama?220:0)+(G.items.petfood||0)*3;G.won+=n;delete G.items.petfood;base();if(n){log(`다마고치가 없어져서 은화 ${n}닢을 돌려받았다.`);toast(`다마고치 값으로 은화 ${n}닢을 돌려받았어요`)}delete G.tama;delete G.pet;delete G.adopt;if(n){save();renderUI()}}}
