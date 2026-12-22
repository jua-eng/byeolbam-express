/* 깃허브 사이트에만 있는 것: 초대 링크로 바로 방 코드 채우기 */
{const c=(new URLSearchParams(location.search).get('room')||'').toUpperCase();if(/^[A-Z0-9]{4}$/.test(c)){$('inCode').value=c;$('err').textContent=`친구의 방 ${c}에 초대받았어요. 이름을 적고 ‘들어가기’를 눌러 주세요.`}
$('inviteBtn').onclick=async()=>{if(!code)return toast('방에 들어가면 초대 링크를 복사할 수 있어요');const u=`${location.origin}${location.pathname}?room=${code}`;try{await navigator.clipboard.writeText(u);toast('초대 링크를 복사했어요')}catch{toast(u)}}}
