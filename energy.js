/* ===== 에너지 음료 =====
   마을마다, 칸마다 다른 맛을 판다. 다 마시면 한동안 걸음이 빨라지고 발뒤로 빛이 튄다. c 값, m 빠르기, s 이어지는 시간(초), col [캔, 번개, 꼬리빛], at 파는 곳
   친구에게는 en=[종류, 끝나는 때]로 알려서 빛 꼬리가 같이 보인다 */
Object.assign(ENERGY,{
  en_snow:{n:'눈꽃 민트 에너지',c:9,m:1.45,s:45,col:['#6fc4e8','#ffffff','#d8f4ff'],at:'v0',d:'코끝이 찡하게 시원하다'},
  en_lamp:{n:'등불 홍삼 에너지',c:12,m:1.3,s:100,col:['#c8452e','#ffd36b','#ffb45c'],at:'v1',d:'쌉싸름하지만 오래간다'},
  en_wave:{n:'파도 소다 에너지',c:9,m:1.45,s:45,col:['#2f8fd0','#c8fff4','#8fe8ff'],at:'v2',d:'톡톡 터지는 바다 맛 탄산'},
  en_star:{n:'별가루 에너지',c:11,m:1.55,s:40,col:['#4a3f9a','#ffe58a','#fff2b0'],at:'v3',d:'흔들면 캔 안에서 별이 반짝인다'},
  en_peach:{n:'벚꽃 복숭아 에너지',c:9,m:1.4,s:55,col:['#f59ab6','#ffffff','#ffc6da'],at:'v4',d:'달콤한 꽃향기가 난다'},
  en_volt:{n:'번개 에너지',c:10,m:1.6,s:35,col:['#3a3a4c','#d8ff4a','#e8ff8a'],at:'vend',d:'한 모금에 머리카락이 선다'},
  en_gold:{n:'황금 잭팟 에너지',c:18,m:1.95,s:22,col:['#e0a830','#ffffff','#ffe07a'],at:'deal',d:'짧지만 가장 빠르다'},
  en_shot:{n:'에스프레소 샷 에너지',c:11,m:1.4,s:60,col:['#6b4630','#ffcf8a','#e8b888'],at:'order',d:'커피를 꾹 눌러 담은 작은 캔'}});
Object.keys(ENERGY).forEach((k,i)=>{const e=ENERGY[k],[a,b,c,d]=[0,1,2,3].map(j=>String.fromCharCode(0x2460+i*4+j));PAL[a]=e.col[0];PAL[b]=e.col[1];PAL[c]=mix(e.col[0],'#ffffff',.45);PAL[d]=mix(e.col[0],'#1a1530',.4);
  ICON[k]=['..wggg..',`.${c}${a}${a}${b}${a}${d}.`,`.${c}${a}${b}${b}${a}${d}.`,`.${c}${b}${b}${b}${b}${d}.`,`.${c}${a}${a}${b}${a}${d}.`,`.${c}${a}${b}${a}${a}${d}.`,`.${c}${a}${a}${a}${a}${d}.`,'..gggg..'];
  ITEMS[k]=[e.n,`${e.d}. 마시면 ${e.s}초 동안 걸음이 ${Math.round((e.m-1)*100)}% 빨라진다`];EAT[k]=[0,0,30];PRICE[k]=Math.floor(e.c/3)});
for(const k of enSold('order'))CARTE[k]=[ITEMS[k][0],ENERGY[k].c,EAT[k],ITEMS[k][1]];
let enOn=null,enT=0; // {k 종류, end 끝나는 때}
const enNow=()=>enOn&&enOn.end>Date.now()?enOn:null;
spdMul=()=>{const e=enNow();return e?1+(ENERGY[e.k].m-1)*clamp((e.end-Date.now())/1500,0,1):1};
/* 이미 빠를 때 또 마시면 더 빠른 쪽을 따르고 시간은 새로 센다 */
{const base=use;use=function(k){const r=base(k),e=ENERGY[k];if(e){const n=enNow(),k2=n&&ENERGY[n.k].m>e.m?n.k:k;enOn={k:k2,end:Math.max(n?.end||0,Date.now()+e.s*1000)};[0,4,7,12,16].forEach((q,i)=>bell(hz(q+9),i*.05,.07,.25));puff(P.x,P.y-18,e.col[2],16);log(`${josa(e.n,'을','를')} 마셨다! ${e.s}초 동안 발이 가볍다.`);toast(`걸음이 ${Math.round((ENERGY[k2].m-1)*100)}% 빨라졌어요!`);pushPresence(1);renderUI()}return r}}
const enMood=()=>{const e=enNow();return e?[`발이 가볍다 · ${Math.ceil((e.end-Date.now())/1000)}초`]:[]};
PUBS.push(()=>({en:enNow()?[Object.keys(ENERGY).indexOf(enOn.k),enOn.end]:null}));
/* 걷는 동안 발뒤로 튀는 빛 */
STEPS.push(()=>{const t=performance.now();if(enOn&&!enNow()){enOn=null;log('에너지 음료의 기운이 다했다. 걸음이 평소대로 돌아왔다.');pushPresence(1);renderUI()}if(t-enT<70)return;enT=t;
  const sp=(k,x,y,f)=>{const c=ENERGY[k].col;puff(x-f*(6+R(6)),y-2-R(16),c[R(2)+1],1)};if(enNow()&&P.walk&&!P.sit)sp(enOn.k,P.x,P.y,P.face);
  eachF(()=>{const q=live()?.en;if(Array.isArray(q)&&F.p.w&&Fpos&&F.room===G.room&&num(q[1],0,9e15)>Date.now()-6e4){const k=Object.keys(ENERGY)[num(q[0],0,20)|0];if(k)sp(k,Fpos.x,Fpos.y,F.f)}})});
