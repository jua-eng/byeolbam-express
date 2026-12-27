/* ===== 설정: 소리, 방 이름. 사이트에서는 account.js가 setParts에 계정과 문의를 더한다 ===== */
const setParts=[],setDlg=el('dialog');setDlg.id='setDlg';setDlg.setAttribute('aria-label','설정');document.body.append(setDlg);
const setBox=(t,...L)=>{const s=el('section');s.append(el('h3','',t),...L);return s};
function setUI(){const vol=(k,t)=>{const l=el('label','vol'),i=el('input'),o=el('output');i.type='range';i.min=0;i.max=100;i.step=5;i.value=VOL[k];const say_=()=>o.textContent=+i.value?i.value:'끔';say_();
    i.oninput=()=>{VOL[k]=+i.value;say_();if(VOL[k]&&!G.bgm)$('bgm').click();volSet()};i.onchange=()=>{lsSet(VOLK,VOL);if(k==='s')ding()};l.append(el('span','',t),i,o);return l};
  const h=el('div','dlgh');h.append(el('h2','','설정'),btn('닫기',()=>setDlg.close())); // 내려도 위에 붙어 있다
  setDlg.replaceChildren(h,setBox('소리',vol('m','배경음'),vol('s','효과음'),el('p','sub','위쪽의 음표 버튼은 모든 소리를 한꺼번에 끄고 켜요.')),
    ...(on&&isPub()?[setBox('방',el('p','','공개 서버 · 누구나 들어올 수 있어요'),el('p','sub','‘내리기’를 누르면 내 캐릭터를 열차에 남겨 둘지 고를 수 있어요.'))]:on&&code?[setBox('방',el('p','',roomName(code)?`‘${roomName(code)}’ · 방 코드 ${code}`:`방 코드 ${code}`),btn('방 이름 바꾸기',()=>{setDlg.close();renameRoom(code)}),recSet())]:[]),...setParts.map(p=>p()).filter(Boolean))}
$('setBtn').onclick=()=>{keys.clear();P.go=null;setUI();setDlg.showModal()};
