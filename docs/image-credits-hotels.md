# 호텔 사진 출처 (image credits — hotels)

확인일: 2026-10-27. 사진 소싱 원칙(AGENTS.md): 호텔 사진은 카드 1순위 예약 플랫폼(아고다)의 공식 상세 페이지 대표 사진을 쓴다.
모든 파일은 `public/images/hotels/<id>.jpg`, 1400x788(16:9), JPEG 품질 82 progressive, 메타데이터(EXIF/GPS) 제거.
사진은 각 호텔이 아고다에 제공한 공식 사진이며, 사이트에서는 해당 호텔 소개·예약 안내 용도로만 쓴다.

## 신규 10개 (2026-10-27 추가)

| id | 호텔명 | 출처 플랫폼 | 아고다 상세 페이지 | 사용 이미지 | 비고 |
|---|---|---|---|---|---|
| hotel-granvia-kyoto | 호텔 그란비아 교토 (Hotel Granvia Kyoto) | 아고다 | https://www.agoda.com/ko-kr/hotel-granvia-kyoto/hotel/kyoto-jp.html | https://pix8.agoda.net/hotelImages/81775/-1/2c7cd1970ba2e913eff80e1dc78752a7.jpg | og:image 대표 사진(해 질 녘 외관) |
| daiwa-roynet-kyoto-hachijoguchi | 다이와 로이넷호텔 교토 하치조구치 (Daiwa Roynet Hotel Kyoto-Hachijoguchi) | 아고다 | https://www.agoda.com/ko-kr/daiwa-roynet-hotel-kyoto-hachijoguchi/hotel/kyoto-jp.html | https://pix8.agoda.net/hotelImages/400/400294/400294_15073019340033368040.jpg | og:image 대표 사진(외관) |
| jr-tower-hotel-nikko-sapporo | JR 타워 호텔 닛코 삿포로 (JR Tower Hotel Nikko Sapporo) | 아고다 | https://www.agoda.com/ko-kr/jr-tower-hotel-nikko-sapporo/hotel/sapporo-jp.html | https://q-xx.bstatic.com/xdata/images/hotel/max1920x1080/56560454.jpg | og:image 대표 사진. 아고다가 bstatic CDN 경로로 제공 |
| cross-hotel-sapporo | 크로스 호텔 삿포로 (Cross Hotel Sapporo) | 아고다 | https://www.agoda.com/ko-kr/cross-hotel-sapporo/hotel/sapporo-jp.html | https://pix8.agoda.net/hotelImages/186504/-1/cc841c3f6b20ce0a0c2751e6f1ab86d3.jpg | og:image 대표 사진(야간 입구) |
| nagoya-marriott-associa | 나고야 매리어트 어소시아 호텔 (Nagoya Marriott Associa Hotel) | 아고다 | https://www.agoda.com/ko-kr/nagoya-marriott-associa-hotel/hotel/nagoya-jp.html | https://pix8.agoda.net/hotelImages/698/6984/6984_17040616280052166214.jpg | og:image 대표 사진(JR 센트럴 타워즈 외관) |
| dormy-inn-premium-nagoya-sakae | 도미인 프리미엄 나고야 사카에 (Dormy Inn Premium Nagoya Sakae Natural Hot Spring) | 아고다 | https://www.agoda.com/ko-kr/dormy-inn-premium-nagoya-sakae-natural-hot-spring/hotel/nagoya-jp.html | https://pix8.agoda.net/hotelImages/782911/-1/a936dd4e52ae659a50a4f331e64a865b.jpg | og:image(입구)는 원본 800x600으로 흐려 제외, 같은 페이지 갤러리의 노천탕 사진 사용 |
| naha-tokyu-rei-hotel | 나하 도큐 REI 호텔 (Naha Tokyu REI Hotel) | 아고다 | https://www.agoda.com/ko-kr/naha-tokyu-rei-hotel/hotel/okinawa-main-island-jp.html | https://pix8.agoda.net/hotelImages/245750/0/35bbafd8a7ee637455a1e87d4ba6a997.jpg | og:image(로비, 직원 얼굴 블러) 대신 갤러리의 외관 야경 사진 사용 |
| hotel-ocean-naha-kokusaidori | 호텔 오션 나하 고쿠사이도리 (Hotel Ocean / ホテルオーシャン那覇国際通り) | 아고다 | https://www.agoda.com/ko-kr/hotel-ocean/hotel/okinawa-main-island-jp.html | https://pix8.agoda.net/hotelImages/305882/-1/7415b61892a2ccf54525104b8ebda243.jpg | 아고다 등록명 'Hotel Ocean'(주소 2-4-8 Asato, Naha — 동일 시설). 2026-10-28 교체: 캐릭터가 그려진 옥상 수영장(d670fa9e…) 대신 같은 갤러리의 다다미 패밀리룸 객실 사진(2048x1365, 인물·캐릭터·텍스트 없음). 외관 사진은 캐릭터 벽화가 커서 제외 |
| hotel-granvia-hiroshima | 호텔 그란비아 히로시마 (Hotel Granvia Hiroshima) | 아고다 | https://www.agoda.com/ko-kr/hotel-granvia-hiroshima/hotel/hiroshima-jp.html | https://pix8.agoda.net/hotelImages/8189/0/8bea8bf3239b0584f9631f1483ebccd2.jpg | og:image 대표 사진(외관) |
| hiroshima-washington-hotel | 히로시마 워싱턴 호텔 (Hiroshima Washington Hotel) | 아고다 | https://www.agoda.com/ko-kr/hiroshima-washington-hotel/hotel/hiroshima-jp.html | https://pix8.agoda.net/hotelImages/488215/-1/2c7db899b13bc88a5c898e38a9e1a255.jpg | og:image 대표 사진(외관) |

확인 방법: 아고다 자동완성 API로 호텔 ID를 찾고, Playwright(데스크톱 Chrome UA, ko-KR)로 상세 페이지를 열어 `document.title`·h1·주소가 해당 호텔인지 확인한 뒤 `meta[property="og:image"]`를 읽었다. 각 사진은 직접 열어 장소 일치·선명도·워터마크/텍스트 오버레이/얼굴 클로즈업 여부를 확인했다.

## 기존 8개 (2026-10-27 재인코딩, 내용 동일)

1376x768 · 약 0.8~1.1MB → 1400x788 · 137~252KB. 원본은 작업 스크래치(`wf/raw/hotels-original/`)에 백업.
이 8장의 원본 이미지 URL은 저장소에 기록이 없다. 아래 상세 페이지 URL은 2026-10-27 Playwright로 제목을 확인한 것이다.

| id | 호텔명 | 출처 플랫폼 | 아고다 상세 페이지 |
|---|---|---|---|
| hotel-gracery-shinjuku | 호텔 그레이서리 신주쿠 (Hotel Gracery Shinjuku) | 아고다 | https://www.agoda.com/ko-kr/hotel-gracery-shinjuku/hotel/tokyo-jp.html |
| shibuya-excel-hotel-tokyu | 시부야 엑셀 호텔 도큐 (Shibuya Excel Hotel Tokyu) | 아고다 | https://www.agoda.com/ko-kr/shibuya-excel-hotel-tokyu/hotel/tokyo-jp.html |
| hotel-monterey-grasmere-osaka | 호텔 몬토레 그라스미어 오사카 (Hotel Monterey Grasmere Osaka) | 아고다 | https://www.agoda.com/ko-kr/hotel-monterey-grasmere-osaka/hotel/osaka-jp.html |
| hotel-hankyu-respire-osaka | 호텔 한큐 레스파이어 오사카 (Hotel Hankyu RESPIRE OSAKA) | 아고다 | https://www.agoda.com/ko-kr/hotel-hankyu-respire-osaka/hotel/osaka-jp.html |
| park-front-hotel-usj | 더 파크 프론트 호텔 앳 USJ (The Park Front Hotel at Universal Studios Japan) | 아고다 | https://www.agoda.com/ko-kr/the-park-front-hotel-at-universal-studios-japan/hotel/osaka-jp.html |
| jr-kyushu-hotel-blossom-hakata-chuo | JR 큐슈 호텔 블라섬 하카타 센트럴 (JR Kyushu Hotel Blossom Hakata Central) | 아고다 | https://www.agoda.com/ko-kr/jr-kyushu-hotel-blossom-hakata-central/hotel/fukuoka-jp.html |
| the-blossom-hakata-premier | 더 블라섬 하카타 프리미어 (THE BLOSSOM HAKATA Premier) | 아고다 | https://www.agoda.com/ko-kr/the-blossom-hakata-premier/hotel/fukuoka-jp.html |
| hotel-monterey-fukuoka | 호텔 몬토레 후쿠오카 (Hotel Monterey Fukuoka) | 아고다 | https://www.agoda.com/ko-kr/hotel-monterey-fukuoka/hotel/fukuoka-jp.html |
