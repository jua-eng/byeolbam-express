# 별밤 특급 열차

친구들과 19세기 특급 열차를 타고 여행하는 도트 웹게임입니다. 한 방에 여섯 명까지 탑니다.

- `index.html`과 `*.js`: 게임
- `notice.txt`: 게임 위쪽 메가폰에 보이는 공지사항. 이 파일만 고치면 모두에게 보입니다.
- `net.js`: 친구 연결과 방 저장 (Firebase Realtime Database)
- `account.js`: 이메일 계정과 저장
- `firebase-config.js`: Firebase 웹 설정. `null`이면 혼자 타기만 됩니다.
- `database.rules.json`: Firebase 콘솔의 Realtime Database 규칙에 붙여넣는 내용
- `vendor/`: Firebase JavaScript SDK (Apache-2.0)
