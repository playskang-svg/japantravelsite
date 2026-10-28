# 히어로/분위기 사진 출처 (image credits — hero)

확인일: 2026-10-27. 홈·허브·도시 분위기용 실사 13장을 Unsplash에서 선별했다(호텔·항공권 카드 사진은 별도 원칙 — AGENTS.md).
모든 파일은 `public/images/hero/<key>.jpg`, 1920x1080(16:9), JPEG progressive(mozjpeg, 기본 품질 82, 320KB 초과분만 하향), 메타데이터(EXIF/GPS) 제거.
라이선스는 모두 [Unsplash License](https://unsplash.com/license)(상업 이용 가능, 표기 의무 없음, 표기 권장). 선별 기준: 실제 장소 확인, 선명도, 밝기, 워터마크·큰 로고·얼굴 클로즈업·텍스트 오버레이 없음, 일본임이 분명한 장면, 원본 폭 3000px 이상.
매니페스트: `/tmp/claude-0/-home-user/e0454341-380f-577f-854c-bee26ca297a3/scratchpad/wf/images-hero.json`.

| key | 장면 | 작가 | Unsplash 페이지 | 원본(다운로드 URL) | 결과 | 비고 |
|---|---|---|---|---|---|---|
| home-hero | 밤에 조명이 켜진 도쿄 아사쿠사 센소지 본당과 짙은 남색 밤하늘 | mos design (@mosdesign) | https://unsplash.com/photos/a-building-with-a-large-roof-Zvqb5lwcuWc | https://images.unsplash.com/photo-1665236494214-3ff0f5b07e11?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb | 251KB | 원본 6000x4000. 상단 1/3이 어두운 밤하늘이라 헤드라인 텍스트 올리기 좋음. 하단 소형 인물은 실루엣·뒷모습 수준. 브랜드 로고 없음. 1차 후보였던 아키하바라 네온 거리(_noSmX8Kgoo, Jezael Melgoza)는 KFC 간판이 커서 교체 — 원본은 raw/hero/alt-home-hero___noSmX8Kgoo.jpg 에 보관. |
| home-hotels | 도쿄 호텔 객실 창가 커튼 너머로 보이는 석양 무렵의 스카이트리와 아사쿠사 시가지 | Susann Schuster (@susannschuster) | https://unsplash.com/photos/a-view-of-a-city-at-sunset-from-a-window-p5T7ZHmocIc | https://images.unsplash.com/photo-1706839638674-b15b4f0576e9?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb | 150KB | 원본 5328x4000(4:3) → attention 크롭으로 16:9. 작가 설명 'View over Asakusa, Tokyo'. 객실 커튼이 오른쪽 1/2을 차지해 텍스트 영역으로 활용 가능. |
| home-tickets | 역 승강장으로 들어오는 흰색 N700계 신칸센과 승강장 지붕 | Fikri Rasyid (@fikrirasyid) | https://unsplash.com/photos/shinkansen-bullet-train-at-station-3ba59K57wE4 | https://images.unsplash.com/photo-1514337224818-9787cf717f2a?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb | 314KB | 원본 6000x3376(16:9 근접). 용량 320KB 이내를 위해 품질 78로 저장(314KB). 배경에 'Kiosk' 매점 간판이 작게 보임(브랜드 로고 아님). |
| hub-hotels | 해 질 녘 롯폰기힐스 전망대에서 내려다본 도쿄타워와 도쿄만 쪽 도심 야경 | Louie Martinez (@thetalkinglens) | https://unsplash.com/photos/tokyo-tower-illuminated-at-dusk-with-city-skyline-IocJwyqRv3M | https://images.unsplash.com/photo-1513407030348-c983a97b98d8?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb | 246KB | 원본 5251x3496. 작가 설명 '롯폰기힐스 모리타워 전망대에서 촬영'. 푸른 황혼 하늘이 상단 절반이라 텍스트 영역 확보. |
| hub-tickets | 붉은 단풍으로 뒤덮인 가을의 교토 기요미즈데라 본당 무대와 교토 시내 원경 | Daniel Beauchamp (@dannywithlove) | https://unsplash.com/photos/a-view-of-a-building-in-the-middle-of-a-forest-PZMARGiSSoI | https://images.unsplash.com/photo-1727836674703-7d3d26af17c3?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb | 310KB | 원본 3512x2342(기준 3000px 충족, 세트 중 최소). 작가 설명 'Kiyomizu-dera in fall, Kyoto 2023'. 무대 위 관광객은 원거리 군중. 단풍 디테일이 많아 품질 70으로 저장(310KB). |
| deals | 탑승권 위에 올려진 남색 여권 클로즈업 | Nicole Geri (@nicolegeri) | https://unsplash.com/photos/passport-booklet-on-top-of-white-paper-gMJ3tFOLvnA | https://images.unsplash.com/photo-1454496406107-dc34337da8d6?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb | 111KB | 브리프의 '일본 여행 플랫레이(여권·열차표·스마트폰)'와 정확히 일치하는 무로고 사진이 Unsplash에 없어, 브랜드 로고 없는 여권+탑승권 클로즈업으로 대체. 여권은 미국 여권(국가 문장), 탑승권은 MUC-AOI 구간 — 일본 특정 요소 없음. 검토한 대안(98WPMlTl5xo, QMU1z6ReS5A, LVA3S6isNYQ, 3OiYMgDKJ6k, qyAka7W5uMY)은 카메라·가방·항공사 로고가 보여 제외. 원본 4500x2610. |
| stay | 장지문이 열려 일본 정원이 내다보이는 다다미 료칸 객실과 낮은 나무 좌탁 | Winged Jedi (@wingedjedi) | https://unsplash.com/photos/a-room-that-has-a-table-in-it-UALBOB8e1Kk | https://images.unsplash.com/photo-1698879837900-9dd9c4c2db80?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb | 298KB | 원본 5472x3080(16:9 근접). 품질 78로 저장(298KB). 인물·로고 없음. |
| essentials | 하네다공항 전망 라운지의 통유리창 앞에서 활주로의 비행기를 바라보는 여행자들의 실루엣 | Kazuo ota (@kazuo513) | https://unsplash.com/photos/a-group-of-people-standing-in-front-of-a-window-Z7zkKi0rbXM | https://images.unsplash.com/photo-1716138100497-81987b4ba0d1?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb | 219KB | 원본 6000x4000. 'Haneda airport' 검색 결과, 유리창 구조가 하네다 제2터미널 전망대와 일치. 인물은 역광 실루엣이라 얼굴 식별 불가. 우측 원경 항공기 꼬리날개에 항공사(ANA) 마크가 작게 보임 — 장면의 자연 요소이며 크기 작음. 로고 완전 배제가 필요하면 GsVO12cQrzA(게이트 창 너머 비행기, 장소 불명)로 교체 가능. |
| city-mood-kyoto | 해 질 녘 교토 히가시야마 니넨자카 일대의 기와지붕 골목과 불 켜진 등롱 | sun hung (@sunhung) | https://unsplash.com/photos/a-group-of-buildings-that-are-next-to-each-other-kp5NcX9xspQ | https://images.unsplash.com/photo-1718078942860-7138dddafddf?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb | 263KB | 원본 7008x4672. 작가 설명 'Sunset view of the streets in the Gion district, Kyoto'. 좌하단에 전통 간판형 스타벅스 사인이 아주 작게 포함(판독 어려움). 야간 골목 후보(be8CUIwLVjM, urRiTugaw4k)는 지나치게 어두워 제외. |
| city-mood-sapporo | 눈 쌓인 나뭇가지 사이로 보이는 삿포로 TV탑과 맑은 겨울 하늘 | Chris L (@linfg) | https://unsplash.com/photos/snow-covered-branches-in-front-of-a-tall-tower-bo-19uDDTG8 | https://images.unsplash.com/photo-1770274781368-a9a22efaebaa?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb | 307KB | 원본 5456x3632. 오도리 공원에서 올려다본 삿포로 TV탑(겨울). 탑 중단의 전광 시계(10:03) 아래에 탑 상설 스폰서 표기 'Panasonic'이 약 130px 폭으로 보임 — 랜드마크 고유 요소라 유지했으나 로고 배제가 엄격하면 1jrmrYfvEqI(여름 오도리 공원 분수+TV탑, 표기 극소) 또는 LpPW2FPypi0(겨울 밤 일루미네이션)으로 교체 가능. 눈 디테일로 품질 62까지 낮춰 307KB — 1920 폭에서 아티팩트 육안 확인 안 됨. |
| city-mood-okinawa | 오키나와 고우리대교와 에메랄드빛 바다, 바위섬, 하얀 모래 해변 | Zion C (@jcs_chen) | https://unsplash.com/photos/tropical-beach-with-a-rocky-islet-and-long-bridge-kwgiP9UwXhU | https://images.unsplash.com/photo-1785733249951-4d7bc8fb8472?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb | 223KB | 원본 5472x3648. 작가 설명 'Kouri Bridge near Kouri Island, Okinawa'. 인물·로고 없음. |
| city-mood-hiroshima | 황금빛 일몰에 물든 미야지마 이쓰쿠시마 신사의 바다 위 대 도리이와 산 능선 | Fabio Montello (@fabiomontello) | https://unsplash.com/photos/torii-gate-in-water-at-sunset-with-mountains-0KUv5wVRkJQ | https://images.unsplash.com/photo-1762018920776-67af60705fee?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb | 208KB | 원본 5687x3165(16:9 근접). 도리이 전체가 프레임 안에 들어오며 좌측 하늘·바다가 넓어 텍스트 영역 확보. 인물·로고 없음. |
| city-mood-nagoya | 푸른 하늘 아래 금빛 샤치호코가 올려진 나고야성 천수각과 석벽, 벚꽃 나무 | Nguyen Huu Tho (@vegeto22) | https://unsplash.com/photos/traditional-japanese-castle-with-green-roofs-and-cherry-blossoms-RJ8VWlqEqxg | https://images.unsplash.com/photo-1754920529717-8280e54a0315?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb | 246KB | 원본 5472x3120(16:9 근접). 작가 설명 'Nagoya Castle, Japan'. 인물·로고 없음. 오아시스21 야경은 Unsplash에 적합한 사진이 없었음. |

## 권장 크레딧 문구

- home-hero: Photo by [mos design](https://unsplash.com/@mosdesign) on [Unsplash](https://unsplash.com/photos/a-building-with-a-large-roof-Zvqb5lwcuWc)
- home-hotels: Photo by [Susann Schuster](https://unsplash.com/@susannschuster) on [Unsplash](https://unsplash.com/photos/a-view-of-a-city-at-sunset-from-a-window-p5T7ZHmocIc)
- home-tickets: Photo by [Fikri Rasyid](https://unsplash.com/@fikrirasyid) on [Unsplash](https://unsplash.com/photos/shinkansen-bullet-train-at-station-3ba59K57wE4)
- hub-hotels: Photo by [Louie Martinez](https://unsplash.com/@thetalkinglens) on [Unsplash](https://unsplash.com/photos/tokyo-tower-illuminated-at-dusk-with-city-skyline-IocJwyqRv3M)
- hub-tickets: Photo by [Daniel Beauchamp](https://unsplash.com/@dannywithlove) on [Unsplash](https://unsplash.com/photos/a-view-of-a-building-in-the-middle-of-a-forest-PZMARGiSSoI)
- deals: Photo by [Nicole Geri](https://unsplash.com/@nicolegeri) on [Unsplash](https://unsplash.com/photos/passport-booklet-on-top-of-white-paper-gMJ3tFOLvnA)
- stay: Photo by [Winged Jedi](https://unsplash.com/@wingedjedi) on [Unsplash](https://unsplash.com/photos/a-room-that-has-a-table-in-it-UALBOB8e1Kk)
- essentials: Photo by [Kazuo ota](https://unsplash.com/@kazuo513) on [Unsplash](https://unsplash.com/photos/a-group-of-people-standing-in-front-of-a-window-Z7zkKi0rbXM)
- city-mood-kyoto: Photo by [sun hung](https://unsplash.com/@sunhung) on [Unsplash](https://unsplash.com/photos/a-group-of-buildings-that-are-next-to-each-other-kp5NcX9xspQ)
- city-mood-sapporo: Photo by [Chris L](https://unsplash.com/@linfg) on [Unsplash](https://unsplash.com/photos/snow-covered-branches-in-front-of-a-tall-tower-bo-19uDDTG8)
- city-mood-okinawa: Photo by [Zion C](https://unsplash.com/@jcs_chen) on [Unsplash](https://unsplash.com/photos/tropical-beach-with-a-rocky-islet-and-long-bridge-kwgiP9UwXhU)
- city-mood-hiroshima: Photo by [Fabio Montello](https://unsplash.com/@fabiomontello) on [Unsplash](https://unsplash.com/photos/torii-gate-in-water-at-sunset-with-mountains-0KUv5wVRkJQ)
- city-mood-nagoya: Photo by [Nguyen Huu Tho](https://unsplash.com/@vegeto22) on [Unsplash](https://unsplash.com/photos/traditional-japanese-castle-with-green-roofs-and-cherry-blossoms-RJ8VWlqEqxg)

## 선별 과정 메모

- 홈 히어로 1차 후보 아키하바라 네온 거리(Jezael Melgoza, _noSmX8Kgoo)는 화면 중앙 KFC 간판이 커서 센소지 야경으로 교체. 원본은 raw 백업 폴더에 `alt-home-hero___noSmX8Kgoo.jpg`로 보관.
- deals: 브리프의 '일본 여행 플랫레이' 조건을 로고 없이 만족하는 사진이 Unsplash에 없어 여권+탑승권 클로즈업으로 대체(일본 특정 요소 없음). 필요 시 자체 촬영 권장.
- 로고 관련 잔여 요소: city-mood-sapporo(TV탑 시계의 Panasonic 상설 표기), essentials(원경 항공기 꼬리의 ANA 마크), city-mood-kyoto(좌하단 소형 스타벅스 전통 간판). 모두 장면의 자연 요소이며 크기가 작아 유지했고, 매니페스트 note에 교체 후보를 적어 두었다.
- 원본 다운로드는 Unsplash MCP `download_asset`으로 다운로드 집계를 남긴 뒤 반환된 URL을 curl로 받았다.
