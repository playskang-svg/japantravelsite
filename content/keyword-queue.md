# 키워드 대기열

`posting` 스킬이 여기서 다음 주제를 가져간다. 발행하면 아래 "완료"로 옮긴다.

출처: `~/dev/keyword/JAPAN_TRAVEL_KEYWORDS_100.md` (안티그래비티 키워드 조사, 2026-09-06 수신).
경쟁강도는 그 조사의 네이버 SERP 판정을 그대로 옮긴 값이다. 검색량 수치는 조사에 없으므로 본문에 쓰지 않는다.

## 규칙

- 한 줄 = 글 한 편.
- `형태` 가 UPDATE 면 새 파일을 만들지 말고 메모에 적힌 기존 글을 고친다.
- 요금·정책·규정이 걸린 주제는 공식 1차 출처를 확인한 뒤에만 쓴다. 확인 안 되면 그 문장을 뺀다.
- 개별 호텔·상품 추천은 근거를 만들어내기 쉬우므로, 공식 정보로 확인되는 조건(위치·설비 유무)까지만 쓴다.
- 발행하면 이 표에서 지우고 맨 아래 완료 표로 옮긴다.

## 숙소 축 — 검색량 실측 (2026-09-07, 최우선)

출처: `docs/stay-keyword-plan.md`. 네이버 검색광고 API 월간 검색수 + SERP 웹문서 블록 실측이다.
아래 `월` 열은 **추정이 아니라 실측값**이다. 다만 **글 본문에는 검색량을 쓰지 않는다** — 독자에게 의미 없는 숫자다.

`★` = 1위가능(질의어를 정면으로 겨냥한 글이 SERP에 0건) · `·` = 상위가능(1~2건).

### 1차 배치 — 인원수 축 (2026-09-07 발행 완료)

일본 호텔은 객실 정원이 2인인 경우가 많아 3인 이상이 예약 화면에서 막힌다.
이 병목을 정면으로 답한 글이 SERP에 없다. 카테고리는 전부 `숙소 인원`이다.

| 번호 | 판정 | 타깃 검색어 | 월 | 형태 | 함께 담을 검색어 | 메모 |
|---|---|---|---|---|---|---|
| S1 | ★ | 후쿠오카 3인 호텔 | 510 | **작성완료** `fukuoka-3-person-hotel-room` | 후쿠오카4인호텔(370) | 3·4·5인 각각 어떤 객실 유형을 봐야 하는지. 트리플룸·엑스트라베드·커넥팅룸 조건 |
| S2 | · | 후쿠오카 다다미 호텔 | 1,920 | **작성완료** `fukuoka-tatami-room-hotel` | — | 방 형태가 축이다. 화실/화양실 차이, 다다미방 정원이 왜 더 큰지, 침대 없는 게 괜찮은지 |
| S3 | · | 후쿠오카 가족 숙소 추천 | 340 | **작성완료** `fukuoka-family-stay-with-kids` | 하카타가족숙소(130)·후쿠오카가족호텔추천(130)·후쿠오카아이와숙소(130) | 아이 동반 포함. 하카타/텐진 중 가족 동선 기준 |
| S4 | ★ | 오사카 가족 호텔 추천 | 120 | **작성완료** `osaka-family-hotel-namba` | 오사카가족호텔(450)·오사카4인호텔(210)·오사카대가족숙소(250)·오사카난바가족호텔(160) | 난바 중심. 검색어는 ★쪽을 제목 앞에 둔다 |
| S5 | ★ | 유후인 가족탕 료칸 | 210 | **작성완료** `yufuin-private-bath-ryokan` | 유후인료칸가족탕(150)·유후인가족료칸(430) | 세 검색어가 같은 의도다. **한 편으로 쓴다** |
| S6 | ★ | 후쿠오카 혼자 숙소 | 340 | **작성완료** `fukuoka-solo-stay` | 오사카혼자숙소(130) | 혼자 여행 안전·체크인 시간·짐. 도시별로 나눌지는 초안에서 판단 |
| S7 | ★ | 오사카 다다미 호텔 | 140 | **작성완료** `osaka-tatami-room-hotel` | — | S2 발행 후 중복 검사를 통과하면 쓴다 |

필러 후보(지금은 경쟁있음 — 위 글들이 쌓인 뒤 내부링크로 노린다):
후쿠오카가족숙소 2,050 · 오사카가족여행숙소 1,260 · 오사카4인가족숙소 870

### 2차 배치 — 온천·료칸 축 (2026-09-07 발행 완료)

| 번호 | 판정 | 타깃 검색어 | 월 | slug | 함께 담은 검색어 |
|---|---|---|---|---|---|
| T1 | ★ | 후쿠오카 시내 온천 호텔 | 130 | `fukuoka-city-onsen-hotel` | 하카타온천호텔(100★)·후쿠오카호텔온천(110★)·후쿠오카온천호텔추천(190) |
| T2 | · | 후쿠오카 온천 료칸 | 2,990 | `fukuoka-onsen-ryokan-nearby` | 후쿠오카료칸추천(1,720)·후쿠오카온천숙소(740)·후쿠오카근처료칸(140★)·후쿠오카가성비료칸(230) |
| T3 | · | 오사카 난바 온천 호텔 | 120 | `osaka-namba-onsen-hotel` | 오사카대욕장호텔(1,650)·오사카온천호텔(1,990) 필러 겨냥 |
| T4 | · | 오사카 료칸 추천 | 650 | `osaka-ryokan-onsen` | 오사카온천료칸(570) |

**쓰지 않기로 한 것** — `유후인 료칸 예약`(220), `유후인 온천 호텔`(100).
검색 의도가 `yufuin-private-bath-ryokan`(가족탕·객실탕 선택)과 `fukuoka-onsen-ryokan-nearby`(1박 2식·도착 시각)에
이미 들어가 있다. 새로 쓰면 유사문서가 되므로 두 글에 내부링크만 걸었다.

이 축에서 확인한 사실 — **후쿠오카에도 온천이 있다.** 후쿠오카현 공식 관광 정보 기준으로
하카타 온천(텐진 남쪽 6km)·후쓰카이치 온천(JR 후쓰카이치역 도보 10분)·하라쓰루·지쿠고가와 온천이 있고
대부분 당일치기 입욕을 받는다. "규슈 온천 = 유후인·벳푸"라는 통념이 비어 있는 자리를 만들었다.

### 3차 배치 — 항공권 축 (2026-09-15 발행 완료, 라이브 확인됨)

숙소 축과 별개 축이다. 카테고리는 `항공권`이고 `/stay` 허브에는 들어가지 않는다.
실측 결과 **진입 가능 31건 / 월 합계 42,740** 으로 숙소 축(26,660)보다 크다.

| 번호 | 판정 | 타깃 검색어 | 월 | slug | 함께 담은 검색어 |
|---|---|---|---|---|---|
| F1 | · | 일본 땡처리 항공권 | 2,640 | `japan-last-minute-flight-deal` | 일본항공권땡처리(1,560)·일본비행기특가(1,900)·일본특가항공권(1,390)·후쿠오카땡처리(680) |
| F2 | ★ | 일본 비행기 예매 | 2,320 | `japan-flight-booking-timing` | 항공권비교사이트(1,250★)·일본왕복항공권가격(730★)·일본왕복항공권(600★) |
| F3 | · | 김해 후쿠오카 항공권 | 4,190 | `gimhae-japan-flight` | 김해삿포로항공권(1,660★)·김해일본항공권(510★) |
| F4 | ★ | 대구에서 후쿠오카 항공권 | 2,780 | `daegu-japan-flight` | 대구일본항공권(2,070★) |
| F5 | ★ | 인천에서 후쿠오카 항공권 | 2,390 | `incheon-japan-flight-terminal` | 인천일본항공권(1,260★)·인천에서삿포로항공권(960★)·김포일본항공권(540★) |

**출발지별 축이 가장 크다** — 10건 월 17,020, 그중 ★ 9건. 1위를 스카이스캐너가 잡고 있지만
검색어를 정면으로 겨냥한 글이 없다. 검색 도구 페이지라 "어디서 사야 하나"를 답하지 못하는 자리다.

남은 출발지: 제주일본항공권(660★) · 후쿠오카당일치기항공권(730) · 일본에어텔(1,850).
에어텔은 숙소 축과 이어지므로 `/stay` 쪽 글과 묶어서 검토한다.

**이 축에서 쓴 1차 출처** (다른 항공권 글이 잘 안 쓰는 자료다)

| 출처 | 쓴 내용 |
|---|---|
| 한국소비자원 피해예방주의보 | 항공 피해의 53.8%가 환불 관련, 외국적 LCC는 75.5%. "높은 할인율 = 환불 수수료 높거나 불가" |
| 공정거래위원회 보도자료(2016-12-08) | 여행사 구매대행 취소 수수료가 항공사 수수료와 **별도로** 붙는 구조. 1인당 3만원 → 1만원 시정 |
| 인천국제공항공사 | 2026-07-29부터 에어부산 제2여객터미널 이전, 공동운항편은 터미널이 다를 수 있음 |

**확인 못 해서 뺀 것** — 김해공항 야간 운항 제한(커퓨) 시간. airportal PDF를 못 읽었고
2차 자료만 있어 본문에 넣지 않았다. 자료를 확보하면 `gimhae-japan-flight` 에 보강한다.

### 4차 이후 대기 (클러스터별 요약)

| 클러스터 | 대표 검색어 | 월 | 판정 | 카테고리 |
|---|---|---|---|---|
| 가성비 | 오사카 가성비 숙소 | 2,000 | · | 숙소 가성비 |
| 가성비 | 오사카 저렴한 숙소 | 200 | ★ | 숙소 가성비 |
| 역·공항 | 오사카 유니버셜 근처 호텔 | 340 | ★ | 숙소 역·공항 |
| 역·공항 | 하카타역 호텔 추천 | 290 | ★ | 숙소 역·공항 |
| 캡슐 | 텐진 캡슐호텔 | 180 | ★ | 숙소 가성비 |
| 캡슐 | 하카타역 캡슐호텔 | 140 | ★ | 숙소 가성비 |

전체 70건은 `docs/stay-keyword-plan.md` 에 있다.

### 이 축에서 하지 않을 것 — 실측 근거

| 하지 않을 것 | 근거 |
|---|---|
| 가격대를 타깃 검색어로 잡기 | `후쿠오카 5만원대 호텔` 월 20(최저값). **제목 후킹 요소로만** 쓴다 |
| `주변`·`가까운`·`인근`으로 변형 글 만들기 | `근처` 290 vs 나머지 각 20. 유사문서만 쌓인다 |
| `후기`를 타깃 검색어로 잡기 | `후쿠오카 호텔 후기` 월 20. 후기는 서술 형식이지 검색어가 아니다 |
| 개별 호텔 이름으로 글 만들기 | 그 호텔을 찾는 질의라 우리 글이 답이 아니다 |

---

## 대기 (경쟁강도 낮은 순)

| 번호 | 경쟁강도 | 타깃 검색어 | 형태 | 카테고리 | 메모 |
|---|---|---|---|---|---|
| 28 | ★ 낮음 | 일본 통신사 소프트뱅크 vs 도코모 비교 | 신규 | 통신 (eSIM · 유심 · 로밍) | [검토 2026-09-16] 총무성 공식 5G 기지국수 통계(도코모가 KDDI·소프트뱅크의 약 절반)는 있으나 5G 기지국수≠체감 안정성이라 여행자용 결론으로 잇기엔 근거 부족 — 보류 |
| 67 | ★ 낮음 | 교토 기온거리 전통 료칸 1박 후기 | 신규 | 숙소 & 가성비 호텔 & 료칸 | 전통 다다미방 힐링 숙소 |
| 68 | ★ 낮음 | 도쿄 하네다공항 새벽 도착 심야 호텔 | 신규 | 숙소 & 가성비 호텔 & 료칸 | 심야 도착 스파 및 셔틀 숙소 |
| 79 | ★ 낮음 | 일본 닷사이 23 공항 면세점 가격 차이 | 신규 | 쇼핑 & 면세 & 기념품 | [검토 2026-09-16] 자료마다 수치가 엇갈림(나리타면세 5,600엔 vs 정가 5,720엔대는 큰 차이 없는데, 일부 블로그는 "면세점이 한국가의 40%"라며 다른 기준을 섞어 인용) — 시내 vs 공항 국내비교로 깔끔히 답하기 애매해 보류 |
| 82 | ★ 낮음 | 일본 편의점 세븐일레븐 계란샌드위치 가격 | 신규 | 쇼핑 & 면세 & 기념품 | [검토 2026-09-16] "CNN이 최고로 꼽았다"는 통설의 원출처를 못 찾음 — 확인 안 된 인용은 안 쓰는 원칙상 보류 |
| 85 | ★ 낮음 | 후쿠오카 텐진 이와타야 꼼데가르송 오픈런 | 신규 | 쇼핑 & 면세 & 기념품 | 5% 게스트카드 및 대기 번호 |
| 99 | ★ 낮음 | 교토 청수사 기요미즈데라 기모노 대여 가격 | 신규 | 테마파크 & 액티비티 티켓 | 헤어 세팅 포함 샵 추천 |
| 61 | 🔹 보통 | 도쿄 긴자 가성비 호텔 대욕장 있는곳 | 신규 | 숙소 & 가성비 호텔 & 료칸 | 피로 푸는 온천/사우나 호텔 |
| 65 | 🔹 보통 | 후쿠오카 유후인 가성비 료칸 개인탕 가이세키 | 신규 | 숙소 & 가성비 호텔 & 료칸 | 1박 30만원대 프라이빗 온천 |
| 66 | 🔹 보통 | 삿포로 스스키노 대욕장 호텔 조식 맛집 | UPDATE 검토 | 숙소 & 가성비 호텔 & 료칸 | sapporo-station-odori-susukino-hotel 에 대욕장 조건 추가 검토 |
| 73 | 🔹 보통 | 도쿄 디즈니랜드 셔틀버스 무료 호텔 | 신규 | 숙소 & 가성비 호텔 & 료칸 | 굿네이버 호텔 리스트 |

## 완료

| 발행일 | slug | 타깃 검색어 |
|---|---|---|
| 2026-09-16 | japan-autumn-foliage-2026-forecast | 일본 단풍 시기 2026 |
| 2026-09-16 | japan-onsen-tattoo-policy-guide | 일본 온천 문신 정책 |
| 2026-09-16 | donkihote-cosmetics-popular-categories | 일본 돈키호테 꼭 사야할 화장품 베스트 7 |
| 2026-09-16 | suntory-kakubin-price-where-to-buy | 일본 위스키 산토리 가쿠빈 가격 구매처 |
| 2026-09-16 | uniqlo-japan-korea-price-compare | 일본 유니클로 GU 면세 가격 비교 |
| 2026-09-16 | kix-late-arrival (UPDATE) | 오사카 간사이공항 근처 환승 호텔 |
| 2026-09-16 | osaka-umeda-connecting-room-family-hotel | 오사카 우메다 가족여행 커넥팅룸 호텔 |
| 2026-09-16 | tokyo-shinjuku-station-hotel-gracery | 도쿄 신주쿠역 근처 가성비 호텔 10만원대 |
| 2026-09-16 | fukuoka-canal-city-hotel-blossom-premier | 후쿠오카 하카타역 캐널시티 근처 호텔 |
| 2026-09-16 | japan-tap-water-shower-filter | 일본여행 샤워기 필터 챙겨야 할까 |
| 2026-09-16 | japan-capsule-hotel-women-only-floor-security | 일본 캡슐호텔 여성 전용 보안 추천 |
| 2026-09-16 | daiso-japan-trip-essentials-categories | 다이소 일본여행 필수템 추천 10가지 |
| 2026-09-16 | japan-coin-change-tips | 일본 동전 계산 꿀팁 동전지갑 추천 |
| 2026-09-16 | japan-hotel-amenity-toothbrush-pajama | 일본 호텔 잠옷 어메니티 제공 여부 |
| 2026-09-16 | kiddyland-vs-sanrio-store-difference | 일본 산리오 캐릭터 굿즈샵 위치 팁 |
| 2026-09-16 | narita-skyliner-vs-nex (UPDATE) | 스카이라이너 시간표 및 예약 꿀팁 |
| 2026-09-15 | japan-sim-vs-esim-tradeoffs | 일본 유심 이심(eSIM) 차이 장단점 |
| 2026-09-15 | japan-exchange-3n4d-how-much | 일본 엔화 환전 3박4일 얼마 적당할까 |
| 2026-09-15 | donkihote-mobile-coupon-tax-free | 일본 돈키호테 모바일 15% 할인쿠폰 링크 |
| 2026-09-15 | shibuya-sky-official-vs-klook (UPDATE) | 도쿄 시부야스카이 일몰 시간대 예약 팁 |
| 2026-09-15 | japan-lush-price-vs-korea | 일본 러쉬(LUSH) 한국보다 얼마나 쌀까 |
| 2026-09-15 | japan-rental-car-etc-card-expressway-pass | 일본 렌트카 톨비 ETC 카드 대여 |
| 2026-09-15 | japan-esim-call-text-receive-forwarding | 일본 이심 통화 문자 수신 방법 |
| 2026-09-15 | japan-roaming-vs-esim-price-compare | 일본 로밍 vs 이심 가격 가성비 |
| 2026-09-15 | japan-powerbank-two-carry-on (UPDATE) | 일본 기내 반입 금지 물품 보조배터리 규정 |
| 2026-09-15 | sapporo-otaru-jr-rapid-airport | 삿포로에서 오타루 JR 기차 요금 시간 |
| 2026-09-15 | smartex-shinkansen-reservation-app | 일본 신칸센 예약 어플 스마트EX |
| 2026-09-15 | wifi-dosirak-incheon-pickup-return | 일본 도시락 와이파이 대여 수령 장소 |
| 2026-09-15 | japan-trip-packing-checklist | 일본여행 준비물 체크리스트 엑셀/PDF |
| 2026-09-15 | osaka-amazing-pass-still-selling | 오사카 주유패스 대신 메트로 패스 |
| 2026-09-15 | japan-coin-locker-finder-apps | 도쿄 시부야역 코인락커 위치 실시간 |
| 2026-09-15 | japan-coin-locker-finder-apps | 오사카 난바역 짐보관 코인라커 가격 |
| 2026-09-15 | tokyo-banana-shelf-life | 도쿄 바나나빵 유통기한 및 보관법 |
| 2026-09-15 | bic-camera-tax-free-coupon-17percent | 일본 빅카메라 17% 할인쿠폰 받는법 |
| 2026-09-15 | teamlab-forest-fukuoka-rainy-day | 후쿠오카 보스이조 후쿠오카 팀랩 티켓 |
| 2026-09-15 | narita-skyliner-vs-nex | 도쿄 나리타공항에서 시내 가는법 |
| 2026-09-15 | fukuoka-airport-terminal-shuttle | 후쿠오카 공항에서 하카타역 버스 타는법 |
| 2026-09-15 | mobile-suica-iphone-setup | 일본 스이카 카드 아이폰 등록 애플페이 |
| 2026-09-15 | hana-travelog-sevenbank-atm-fee | 트래블로그 일본 세븐일레븐 ATM 출금 수수료 |
| 2026-09-15 | korea-customs-liquor-taxfree-limit | 일본 면세 한도 800달러 술 2병 계산법 |
| 2026-09-15 | agoda-cashback-reward-guide | 아고다 캐시백 리워드 신청 계좌 입금 후기 |
| 2026-09-15 | usj-express-pass-tier-comparison | 오사카 유니버설스튜디오 익스프레스4 종류 비교 |
| 2026-09-15 | usj-nintendo-world-entry-methods | USJ 닌텐도월드 확약권 받는 3가지 방법 |
| 2026-09-15 | disneysea-fantasysprings-dpa-guide | 도쿄 디즈니씨 판타지 스프링스 DPA 예약 팁 |
| 2026-09-15 | yufuin-no-mori-train-vs-bus | 후쿠오카 유후인 버스투어 vs 기차 비교 |
| 2026-09-15 | fukuoka-subway-oneday-pass-breakeven | 후쿠오카 지하철 원데이패스 본전 |
| 2026-09-15 | go-taxi-app-korea-signup | 일본 택시 어플 고(GO) 할인쿠폰 |
| 2026-09-15 | japan-card-pin-4-6-digit | 일본 신용카드 IC칩 비밀번호 4자리 6자리 |
| 2026-09-15 | roppongi-hills-vs-shibuya-sky | 도쿄 롯폰기힐즈 전망대 vs 시부야스카이 비교 |
| 2026-09-15 | kaiyukan-ticket-reservation | 오사카 가이유칸 수족관 티켓 현장구매 대기 |
| 2026-09-15 | tokyo-metro-24hour-ticket-calc | 도쿄 지하철 패스 24시간 시간 계산법 |
| 2026-09-15 | kyoto-subway-bus-1day-pass | 교토 버스 1일권 폐지 후 지하철 패스 |
| 2026-09-15 | japan-bus-coin-change-machine | 일본 버스 탈때 동전 거스름돈 교환기 |
| 2026-09-15 | hotel-luggage-storage-before-checkin | 일본 호텔 체크인 전 짐보관 무료 여부 |
| 2026-09-15 | japan-accommodation-tax-by-city | 일본 호텔 도시세 숙박세 계산법 |
| 2026-09-15 | japan-taxfree-item-customs-rule | 일본 면세품 포장 뜯으면 벌금 출국 검사 |
| 2026-09-15 | pasmo-card-refund-deposit | 일본 파스모 카드 환불 방법 |
| 2026-09-15 | japan-sim-tray-eject-alternative | 일본 유심 핀 없을때 여는법 |
| 2026-09-15 | japan-airport-coin-exchange-machine | 일본 남은 동전 공항에서 털기 |
| 2026-09-15 | tokyo-disneyland-weekday-price-diff | 도쿄 디즈니랜드 티켓 요일별 가격 차이 |
| 2026-09-15 | teamlab-planets-dress-code-reservation | 도쿄 팀랩 플래닛 예약 필수 시간대 |
| 2026-09-15 | harukas-observation-deck-discount | 오사카 하루카스 300 전망대 입장권 할인 |
| 2026-09-15 | tokyo-metro-pass-exchange-location | 도쿄 메트로 패스 교환기 위치 |
| 2026-09-15 | kansai-transit-pass-now | 간사이 쓰루패스 폐지 대체 패스 |
| 2026-09-15 | galaxy-japan-esim-support | 갤럭시 일본 eSIM 지원 모델 확인 |
| 2026-09-15 | japan-esim-not-working-fix | 일본 이심 현지에서 안될때 해결법 |
| 2026-09-15 | japan-esim-hotspot-tethering | 일본 이심 핫스팟 테더링 가능 여부 |
| 2026-09-15 | toss-yen-exchange-limit | 토스 외화통장 일본 엔화 환전 한도 |
| 2026-09-15 | japan-dcc-block-krw-payment | 일본 현지 카드결제 DCC 원화결제 차단 |
| 2026-09-15 | hana-travelog-password-lock | 일본 트래블로그 비밀번호 오류 잠김 |
| 2026-09-15 | japan-tax-free-name-match | 일본 택스프리 면세 카드 본인 명의 일치 |
| 2026-09-15 | visit-japan-web-tax-free-qr | 비짓재팬 면세 QR코드 발급 화면 캡처 |
| 2026-09-15 | japan-meat-product-customs-ban | 일본 세관신고 금지 품목 고기 가공품 비비고 |
| 2026-09-15 | japan-medicine-carry-rules | 일본여행 상비약 추천 목록 |
| 2026-09-15 | japan-luggage-weight-check | 일본 휴대용 손저울 캐리어 무게 측정 |
| 2026-09-15 | japan-passport-validity | 여권 만료일 6개월 미만 일본 입국 가능 여부 |
| 2026-09-15 | japan-pregnant-flight-checklist | 일본 임산부/아기랑 여행 비행기 준비물 |
| 2026-09-15 | nankai-rapit-timetable-exchange | 오사카 라피트 시간표 및 현장 교환 |
| 2026-09-15 | travel-wallet-aeon-atm-japan | 트래블월렛 일본 이온몰 이온뱅크 ATM 찾기 |
| 2026-09-15 | shinhan-sol-travel-japan-benefits | 신한 쏠트래블 카드 일본 혜택 정리 |
| 2026-09-15 | kakaopay-paypay-japan-usage | 일본 카카오페이 네이버페이 알리페이 사용처 |
| 2026-09-15 | incheon-airport-exchange-rate-compare | 일본 공항 환전소 환율 비교 |
| 2026-09-15 | japan-voltage-plug-adapter | 일본 110V 변환 플러그 돼지코 종류 |
| 2026-09-15 | visit-japan-web-family-registration | 일본 비짓재팬 웹 동반가족 등록 방법 |
| 2026-09-15 | japan-entry-form-flight-writing | 일본 입국신고서 비행기 안에서 작성법 |
| 2026-09-15 | japan-liquid-jelly-carry-on | 일본 출국 수하물 액체류 곤약젤리 규정 |
| 2026-09-15 | japan-last-minute-flight-deal | 일본 땡처리 항공권 |
| 2026-09-15 | japan-flight-booking-timing | 일본 비행기 예매 |
| 2026-09-15 | gimhae-japan-flight | 김해 후쿠오카 항공권 |
| 2026-09-15 | daegu-japan-flight | 대구에서 후쿠오카 항공권 |
| 2026-09-15 | incheon-japan-flight-terminal | 인천에서 후쿠오카 항공권 |
