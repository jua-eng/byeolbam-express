/* 파이어베이스 웹 설정. 공개돼도 되는 값이고, 접근은 database.rules.json 규칙이 막는다 */
window.FIREBASE_CONFIG={
  apiKey:'AIzaSyBABz_qjCdLy2x-msl3cO_nyw76FEhBys0',
  authDomain:'starry-night-express-train.firebaseapp.com',
  databaseURL:'https://starry-night-express-train-default-rtdb.asia-southeast1.firebasedatabase.app',
  projectId:'starry-night-express-train',
  messagingSenderId:'298849542702',
  appId:'1:298849542702:web:657fcd5533b898b920f5bf'};
window.ACCOUNTS=true; // 이메일 계정 기능
window.ASK_URL='https://script.google.com/macros/s/AKfycbwCNKXa5gInD-lYj-lsw1xjY2xeNtknSPIVT-sEVDsZ4YWV6pkoYnAddrIuEaloq7mz/exec'; // 문의가 오면 운영자에게 이메일을 보내 주는 주소 (Google Apps Script 웹 앱). 비어 있으면 Firebase에만 쌓인다
