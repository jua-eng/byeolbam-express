# 별밤 특급 열차

친구들과 19세기 특급 열차를 타고 여행하는 도트 웹게임입니다. 한 방에 여섯 명까지 탑니다.

- `index.html`과 `*.js`: 게임
- `notice.txt`: 게임 위쪽 메가폰에 보이는 공지사항. 이 파일만 고치면 모두에게 보입니다.
- `updates.txt`: 메가폰 옆 책 버튼에 보이는 업데이트 기록. 게임을 고칠 때마다 맨 위에 새 글을 적습니다.
- `net.js`: 친구 연결과 방 저장 (Firebase Realtime Database)
- `account.js`: 이메일 계정과 저장
- `firebase-config.js`: Firebase 웹 설정. `null`이면 혼자 타기만 됩니다.
- `database.rules.json`: Firebase 콘솔의 Realtime Database 규칙에 붙여넣는 내용. `운영자회원번호`는 운영자의 회원 번호로 바꿔 넣습니다. `admin.html`을 열면 바꿔 넣은 내용을 복사할 수 있습니다. 가입 인원은 20명이고(예전에 받은 31~40번 자리는 그대로 씁니다), 바꾸려면 규칙 `seats`의 뒤쪽 `$n.matches`와 `account.js`의 `CAP`을 함께 고칩니다
- `admin.html`, `admin.js`: 운영자만 쓰는 화면. 초대코드를 만들고(코드 하나로 한 명만 가입), 계정마다 마지막 접속을 보고 오래 안 들어온 계정을 지웁니다
- `vendor/`: Firebase JavaScript SDK (Apache-2.0)
- `account-old.js`: 새 데이터베이스 규칙을 콘솔에 넣기 전까지만 쓰는 예전 이메일 계정 화면
- 문의는 Realtime Database의 `ask`에 쌓입니다. `firebase-config.js`의 `ASK_URL`에 메일 알림 주소를 넣으면 이메일로도 알려 줍니다
