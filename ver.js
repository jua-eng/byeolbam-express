/* ===== 새 버전 알림: 올라간 게임이 지금 열어 둔 것과 다르면 위쪽에 띠를 띄운다 ===== */
{const V=document.querySelector('meta[name="game-ver"]')?.content||'';let bar=null,ti=0;
  // 창(dialog)이 열려 있으면 그 안의 맨 위로 옮겨야 누를 수 있다
  const place=()=>{if(!bar)return clearInterval(ti);const h=[...document.querySelectorAll('dialog:modal')].pop()||document.body;if(bar.parentNode!==h)h.prepend(bar)};
  const show=()=>{if(bar)return;bar=el('div');bar.id='verBar';bar.setAttribute('role','status');bar.append(el('span','','업데이트 사항이 있습니다. 새로고침 해주세요.'),btn('새로고침',()=>{if(on)save();location.reload()},'go'),btn('나중에',()=>{bar.hidden=true;setTimeout(()=>{bar?.remove();bar=null},15*60e3)}));place();ti=setInterval(place,700);bell(hz(16),0,.05,.6);bell(hz(21),.14,.05,.8)};
  let at=0;const look=async()=>{if(!V||bar||document.hidden||Date.now()-at<50e3)return;at=Date.now();try{const r=await fetch('version.txt?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const v=(await r.text()).trim();if(/^[0-9a-f]{8,16}$/.test(v)&&v!==V)show()}catch{}};
  setTimeout(look,20e3);setInterval(look,120e3);document.addEventListener('visibilitychange',look);window.verLook=()=>{at=0;return look()}}
