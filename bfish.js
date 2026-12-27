/* ===== 온천 물고기 돌려받기 =====
   온천에 물고기를 푸는 놀이는 없어졌다. 전에 풀어 둔 것(G.bfi)이 남아 있으면 열차에 탔을 때 한 번 가방으로 돌려준다 */
STEPS.push(()=>{const o=G.bfi;if(!o)return;delete G.bfi;let n=0;for(const [k,c] of Object.entries(o)){const m=num(c,0,30)|0;if(ITEMS[k]&&m>0){add(k,m);n+=m}}save();if(n){log(`온천에 풀어 두었던 것 ${n}개를 모두 가방에 돌려받았다.`);renderUI()}});
