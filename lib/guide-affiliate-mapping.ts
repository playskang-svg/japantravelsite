import { getAffiliateLink } from '@/lib/affiliate-links';
import type { Guide } from '@/lib/guide-types';

export type GuideAffiliateItem = {
  id: string;
  type: 'hotel' | 'ticket';
  highlightReason?: string;
};

// 가이드 글 슬러그별 맞춤형 제휴 아이템 추천 매핑
const customGuideMap: Record<string, GuideAffiliateItem[]> = {
  // 연말연시 글 5편(2026-12-15)
  'tokyo-new-years-eve-last-train-2026': [
    { id: 'hotel-gracery-shinjuku', type: 'hotel', highlightReason: '임시열차가 다니는 야마노테선 신주쿠역 도보권 호텔' },
    { id: 'shibuya-excel-hotel-tokyu', type: 'hotel', highlightReason: '카운트다운 인파가 모이는 시부야역 바로 옆 호텔' },
    { id: 'japan-tokyo-subway-ticket', type: 'ticket', highlightReason: '12/31~1/1에 걸쳐 지하철을 여러 번 탈 때 비교할 시간제 패스' },
  ],
  'meiji-jingu-hatsumode-crowd-time-2027': [
    { id: 'hotel-gracery-shinjuku', type: 'hotel', highlightReason: '야마노테선으로 하라주쿠·요요기 문까지 한두 정거장인 신주쿠 호텔' },
    { id: 'shibuya-excel-hotel-tokyu', type: 'hotel', highlightReason: '하라주쿠 문까지 야마노테선 한 정거장인 시부야 호텔' },
    { id: 'japan-tokyo-subway-ticket', type: 'ticket', highlightReason: '메이지진구마에역 포함 도쿄메트로·도에이 시간제 패스' },
  ],
  'japan-new-year-atm-cash-withdrawal-2027': [
    { id: 'hotel-gracery-shinjuku', type: 'hotel', highlightReason: '1/1 체크인을 미리 결제해 현장 현금 부담을 줄이는 도쿄 숙소' },
    { id: 'hotel-hankyu-respire-osaka', type: 'hotel', highlightReason: '연휴 중 오사카 숙박을 미리 결제해 둘 우메다 호텔' },
  ],
  'japan-department-store-new-year-hatsuuri-2027': [
    { id: 'hotel-gracery-shinjuku', type: 'hotel', highlightReason: '이세탄 신주쿠까지 걸어갈 수 있는 신주쿠 호텔' },
    { id: 'hotel-hankyu-respire-osaka', type: 'hotel', highlightReason: '한큐·다이마루 우메다까지 가까운 우메다 호텔' },
  ],
  'tokaido-shinkansen-nozomi-all-reserved-year-end-2026': [
    { id: 'shinkansen-tokyo-shin-osaka', type: 'ticket', highlightReason: '도쿄역 출발 신오사카역 도착 신칸센 날짜별 승차권' },
    { id: 'apa-hotel-shin-osaka-ekimae', type: 'hotel', highlightReason: 'JR 신오사카역 동쪽 출구 도보 약 2분 호텔' },
  ],
  // 벳푸 온천 생리 중 입욕: 객실 온천 료칸 + 이동
  'beppu-onsen-menstruation-policy': [
    { id: 'kannawaen-beppu', type: 'hotel', highlightReason: '전 객실에 노천탕·실내탕, 대욕장 없이 온천을 쓰는 벳푸 칸나와 료칸' },
    { id: 'jr-kyushu-rail-pass-north', type: 'ticket', highlightReason: '하카타~벳푸 특급 소닉을 탈 수 있는 북큐슈 레일패스' },
  ],
  // 하카타~벳푸 소닉 요금
  'hakata-beppu-sonic-train-fare': [
    { id: 'jr-kyushu-rail-pass-north', type: 'ticket', highlightReason: '특급 소닉 포함, 왕복 운임과 비교할 북큐슈 레일패스' },
    { id: 'kannawaen-beppu', type: 'hotel', highlightReason: '벳푸에서 1박할 때 객실 온천이 있는 칸나와 료칸' },
  ],
  // 1. 시부야 스카이 공홈 vs 클룩
  'shibuya-sky-official-vs-klook': [
    { id: 'shibuya-sky-ticket', type: 'ticket', highlightReason: '글에서 비교한 시부야 스카이 입장권(클룩)' },
    { id: 'shibuya-excel-hotel-tokyu', type: 'hotel', highlightReason: '시부야역 마크시티 쪽, JR 중앙개찰구 도보 약 3분 호텔' },
    { id: 'tokyo-skytree-combo-ticket', type: 'ticket', highlightReason: '시부야 스카이와 비교할 스카이트리 전망대 입장권' },
    { id: 'teamlab-planets-entrance-pass', type: 'ticket', highlightReason: '입장 시간대를 지정해 예약하는 도쿄 몰입형 전시' },
  ],

  // 2. USJ 입장권 vs 익스프레스 패스
  'usj-studio-pass-vs-express': [
    { id: 'usj-one-day-studio-pass', type: 'ticket', highlightReason: '파크 입장에 필요한 1일 스튜디오 패스' },
    { id: 'usj-universal-express-pass', type: 'ticket', highlightReason: '인기 어트랙션 대기시간 단축 익스프레스 패스' },
    { id: 'park-front-hotel-usj', type: 'hotel', highlightReason: '유니버설시티역과 파크 입구 사이, USJ 공식 호텔' },
    { id: 'osaka-amazing-pass', type: 'ticket', highlightReason: 'USJ 전후 날 오사카 도심 관광을 위한 주유패스' },
  ],

  // 3. USJ 배터리 가이드
  'usj-battery-day': [
    { id: 'usj-one-day-studio-pass', type: 'ticket', highlightReason: 'USJ 앱 등록 및 파크 입장 1일권' },
    { id: 'usj-universal-express-pass', type: 'ticket', highlightReason: '대기 단축으로 배터리 소모 줄이는 익스프레스' },
    { id: 'park-front-hotel-usj', type: 'hotel', highlightReason: '파크 입구 가까이에서 중간에 쉬었다 가기 좋은 USJ 공식 호텔' },
  ],

  // 4. 오사카 난바 vs 우메다 호텔 비교
  'osaka-namba-vs-umeda-hotel': [
    { id: 'hotel-monterey-grasmere-osaka', type: 'hotel', highlightReason: 'JR 난바역 연결, OCAT 공항버스 인접 호텔' },
    { id: 'hotel-hankyu-respire-osaka', type: 'hotel', highlightReason: 'JR 오사카역 연결교 출구 도보 약 3분, LINKS UMEDA 위 호텔' },
    { id: 'osaka-amazing-pass', type: 'ticket', highlightReason: '오사카성·전망대·크루즈를 묶는 교통·관광지 패스' },
    { id: 'usj-one-day-studio-pass', type: 'ticket', highlightReason: 'USJ 입장에 필요한 1일 스튜디오 패스' },
  ],

  // 5. 후쿠오카 하카타 vs 텐진 호텔 비교
  'fukuoka-hakata-vs-tenjin-hotel': [
    { id: 'jr-kyushu-hotel-blossom-hakata-chuo', type: 'hotel', highlightReason: '하카타역 하카타구치 도보 약 2분 호텔' },
    { id: 'the-blossom-hakata-premier', type: 'hotel', highlightReason: '캐널시티 쪽, 구시다신사마에역 도보 약 2분·대욕장 있는 호텔' },
    { id: 'hotel-monterey-fukuoka', type: 'hotel', highlightReason: '와타나베도리역 도보 약 2분, 텐진 남쪽 호텔' },
    { id: 'fukuoka-tourist-city-pass', type: 'ticket', highlightReason: '하카타·텐진 버스·지하철 무제한 시티패스' },
  ],

  // 6. 도쿄 첫 여행 동네 추천
  'tokyo-first-trip-neighborhood': [
    { id: 'hotel-gracery-shinjuku', type: 'hotel', highlightReason: '신주쿠역 동쪽 출구 도보 약 5분, 가부키초 호텔' },
    { id: 'shibuya-excel-hotel-tokyu', type: 'hotel', highlightReason: '시부야역 마크시티 쪽, 노선 환승을 한곳에서 끝내는 호텔' },
    { id: 'shibuya-sky-ticket', type: 'ticket', highlightReason: '도쿄 첫 방문에 일몰·야경을 묶기 좋은 시부야 스카이' },
    { id: 'tokyo-skytree-combo-ticket', type: 'ticket', highlightReason: '아사쿠사와 묶어 가기 좋은 스카이트리' },
  ],

  // 7. 간사이공항 심야 도착
  'kix-late-arrival': [
    { id: 'hotel-monterey-grasmere-osaka', type: 'hotel', highlightReason: 'OCAT(간사이공항 리무진버스) 인접, JR 난바역 연결 호텔' },
    { id: 'hotel-hankyu-respire-osaka', type: 'hotel', highlightReason: 'JR 오사카역 연결교 출구 도보 약 3분, 우메다 호텔' },
    { id: 'osaka-amazing-pass', type: 'ticket', highlightReason: '도착 다음 날부터 오사카 시내 전철·관광지 패스' },
  ],

  // 8. 70대 부모님 도쿄 효도여행
  '70s-filial-trip-tokyo': [
    { id: 'shibuya-excel-hotel-tokyu', type: 'hotel', highlightReason: '시부야역 마크시티 쪽, JR 중앙개찰구 도보 약 3분 호텔' },
    { id: 'hotel-gracery-shinjuku', type: 'hotel', highlightReason: '신주쿠역 동쪽 출구 도보 약 5분 호텔' },
    { id: 'shibuya-sky-ticket', type: 'ticket', highlightReason: '실내 전망 공간도 있는 시부야 스카이 — 시간대 지정 입장' },
    { id: 'tokyo-skytree-combo-ticket', type: 'ticket', highlightReason: '아사쿠사와 묶어 가기 좋은 스카이트리 전망대' },
  ],

  // 9. 80대 부모님 도쿄 효도여행
  '80s-filial-trip-tokyo': [
    { id: 'shibuya-excel-hotel-tokyu', type: 'hotel', highlightReason: '시부야역 마크시티 쪽, JR 중앙개찰구 도보 약 3분 호텔' },
    { id: 'shibuya-sky-ticket', type: 'ticket', highlightReason: '실내에서 여유롭게 도쿄 전경 관람' },
    { id: 'hotel-gracery-shinjuku', type: 'hotel', highlightReason: '신주쿠역 동쪽 출구 도보 약 5분 호텔' },
  ],

  // 10. 70대 부모님 오사카 효도여행
  '70s-filial-trip-osaka': [
    { id: 'hotel-hankyu-respire-osaka', type: 'hotel', highlightReason: 'JR 오사카역 연결교 출구 도보 약 3분, LINKS UMEDA 위 호텔' },
    { id: 'hotel-monterey-grasmere-osaka', type: 'hotel', highlightReason: 'JR 난바역 연결, OCAT 공항버스 인접 호텔' },
    { id: 'osaka-amazing-pass', type: 'ticket', highlightReason: '오사카성·전망대·크루즈를 묶는 교통·관광지 패스' },
  ],

  // 11. 80대 부모님 오사카 효도여행
  '80s-filial-trip-osaka': [
    { id: 'hotel-monterey-grasmere-osaka', type: 'hotel', highlightReason: 'JR 난바역 연결, OCAT 공항버스 인접 호텔' },
    { id: 'hotel-hankyu-respire-osaka', type: 'hotel', highlightReason: 'JR 오사카역 연결교 출구 도보 약 3분 호텔' },
    { id: 'osaka-amazing-pass', type: 'ticket', highlightReason: '오사카성·전망대·크루즈를 묶는 교통·관광지 패스' },
  ],

  // 12. 70대 부모님 규슈 온천 여행
  '70s-filial-trip-kyushu-onsen': [
    { id: 'jr-kyushu-hotel-blossom-hakata-chuo', type: 'hotel', highlightReason: '하카타역 하카타구치 도보 약 2분 — 신칸센·특급 이용이 편한 호텔' },
    { id: 'the-blossom-hakata-premier', type: 'hotel', highlightReason: '대욕장이 있는 캐널시티 쪽 하카타 호텔' },
    { id: 'fukuoka-tourist-city-pass', type: 'ticket', highlightReason: '후쿠오카 시내와 다자이후 전철·버스를 한 장으로' },
    { id: 'fukuoka-tower-observation-ticket', type: 'ticket', highlightReason: '모모치 해변 쪽 후쿠오카 타워 전망 입장권' },
  ],

  // 13. 80대 부모님 규슈 온천 여행
  '80s-filial-trip-kyushu-onsen': [
    { id: 'jr-kyushu-hotel-blossom-hakata-chuo', type: 'hotel', highlightReason: '하카타역 하카타구치 도보 약 2분 호텔' },
    { id: 'the-blossom-hakata-premier', type: 'hotel', highlightReason: '대욕장이 있는 캐널시티 쪽 하카타 호텔' },
    { id: 'fukuoka-tourist-city-pass', type: 'ticket', highlightReason: '버스·지하철·전철을 하루로 묶는 외국인 관광객 패스' },
  ],

  // 14. 후쿠오카 부모님 eSIM
  'fukuoka-parents-esim': [
    { id: 'jr-kyushu-hotel-blossom-hakata-chuo', type: 'hotel', highlightReason: '공항선 지하철 하카타역, 하카타구치 도보 약 2분 호텔' },
    { id: 'fukuoka-tourist-city-pass', type: 'ticket', highlightReason: '버스·지하철·전철을 하루로 묶는 외국인 관광객 패스' },
    { id: 'fukuoka-tower-observation-ticket', type: 'ticket', highlightReason: '후쿠오카 대표 랜드마크 전망대' },
    { id: 'marine-world-uminonakamichi-ticket', type: 'ticket', highlightReason: '우미노나카미치 해변의 수족관 마린월드 입장권' },
  ],

  // 15. 일본 부모님 여행 70대 필러
  'japan-filial-trip-70s': [
    { id: 'hotel-hankyu-respire-osaka', type: 'hotel', highlightReason: 'JR 오사카역 연결교 출구 도보 약 3분 호텔' },
    { id: 'shibuya-excel-hotel-tokyu', type: 'hotel', highlightReason: '도쿄 시부야 역 직결 호텔' },
    { id: 'the-blossom-hakata-premier', type: 'hotel', highlightReason: '대욕장이 있는 캐널시티 쪽 하카타 호텔' },
    { id: 'shibuya-sky-ticket', type: 'ticket', highlightReason: '20분 단위 지정시간제 도쿄 전망대' },
    { id: 'osaka-amazing-pass', type: 'ticket', highlightReason: '오사카 교통·관광지 패스' },
  ],

  // 16. 일본 부모님 여행 80대 필러
  'japan-filial-trip-80s': [
    { id: 'hotel-monterey-grasmere-osaka', type: 'hotel', highlightReason: 'JR 난바역 연결, OCAT 공항버스 인접 호텔' },
    { id: 'jr-kyushu-hotel-blossom-hakata-chuo', type: 'hotel', highlightReason: '하카타역 하카타구치 도보 약 2분 호텔' },
    { id: 'shibuya-excel-hotel-tokyu', type: 'hotel', highlightReason: '시부야역 마크시티 쪽, JR 중앙개찰구 도보 약 3분 호텔' },
    { id: 'fukuoka-tourist-city-pass', type: 'ticket', highlightReason: '후쿠오카 이동 패스' },
  ],

  // 17. 구마모토 렌터카 호텔
  'kumamoto-rental-car-hotel-parking': [
    { id: 'jr-kyushu-hotel-blossom-hakata-chuo', type: 'hotel', highlightReason: '하카타역 하카타구치 도보 약 2분 호텔' },
    { id: 'hotel-monterey-fukuoka', type: 'hotel', highlightReason: '와타나베도리역 도보 약 2분, 텐진 남쪽 호텔' },
    { id: 'fukuoka-tourist-city-pass', type: 'ticket', highlightReason: '후쿠오카 시내 당일 관광용 패스' },
  ],

  // 18. 나가사키역 신치 호텔
  'nagasaki-station-shinchi-hotel': [
    { id: 'jr-kyushu-hotel-blossom-hakata-chuo', type: 'hotel', highlightReason: '하카타역 하카타구치 도보 약 2분 — 열차 이동 전후에 묵기 좋은 호텔' },
    { id: 'the-blossom-hakata-premier', type: 'hotel', highlightReason: '대욕장이 있는 캐널시티 쪽 하카타 호텔' },
    { id: 'fukuoka-tower-observation-ticket', type: 'ticket', highlightReason: '모모치 해변 쪽 후쿠오카 타워 전망 입장권' },
  ],

  // 19. 마쓰야마 도고온센 vs 시내 호텔
  'matsuyama-dogo-vs-city-hotel': [
    { id: 'hotel-hankyu-respire-osaka', type: 'hotel', highlightReason: 'JR 오사카역 연결교 출구 도보 약 3분 호텔' },
    { id: 'osaka-amazing-pass', type: 'ticket', highlightReason: '오사카 연계 일정용 교통·관광지 패스' },
  ],

  // 20. 다카마쓰역 가와라마치 항구 호텔
  'takamatsu-station-kawaramachi-port-hotel': [
    { id: 'hotel-monterey-grasmere-osaka', type: 'hotel', highlightReason: 'JR 난바역 연결, OCAT 공항버스 인접 호텔' },
    { id: 'osaka-amazing-pass', type: 'ticket', highlightReason: '오사카성·전망대·크루즈를 묶는 교통·관광지 패스' },
  ],

  // 21. 삿포로역 오도리 스스키노 호텔 (2026-10-28: 도쿄·오사카 상품 → 삿포로 호텔·티켓으로 교체)
  'sapporo-station-odori-susukino-hotel': [
    { id: 'jr-tower-hotel-nikko-sapporo', type: 'hotel', highlightReason: '삿포로역 쪽 — JR 삿포로역 직결, 눈길 없이 체크인' },
    { id: 'cross-hotel-sapporo', type: 'hotel', highlightReason: '역과 오도리 사이 — 삿포로역 도보 약 5분, 대욕장 있는 호텔' },
    { id: 'sapporo-otaru-shakotan-day-tour', type: 'ticket', highlightReason: '삿포로 출발 오타루·샤코탄 1일 버스투어' },
    { id: 'sapporo-jr-hokkaido-rail-pass', type: 'ticket', highlightReason: '오타루·후라노 등 JR 근교 이동용 홋카이도 레일패스' },
  ],





  // 26. 신주쿠역 근처 호텔 그레이서리
  'tokyo-shinjuku-station-hotel-gracery': [
    { id: 'hotel-gracery-shinjuku', type: 'hotel', highlightReason: '이 글에서 소개한 호텔 — JR 신주쿠역 동쪽 출구 도보 약 5분' },
    { id: 'shibuya-sky-ticket', type: 'ticket', highlightReason: '신주쿠에서 JR 야마노테선으로 가는 시부야 전망대' },
    { id: 'tokyo-skytree-combo-ticket', type: 'ticket', highlightReason: '도쿄 스카이트리 전망대' },
  ],

  // 27. 하카타역 캐널시티 근처 호텔 블라섬 프리미어
  'fukuoka-canal-city-hotel-blossom-premier': [
    { id: 'the-blossom-hakata-premier', type: 'hotel', highlightReason: '이 글에서 소개한 캐널시티 쪽, 대욕장 있는 호텔' },
    { id: 'fukuoka-tourist-city-pass', type: 'ticket', highlightReason: '하카타·텐진 이동에 유용한 후쿠오카 시티패스' },
    { id: 'fukuoka-tower-observation-ticket', type: 'ticket', highlightReason: '후쿠오카 대표 랜드마크 전망대' },
  ],

  // 28. 우메다 가족 커넥팅룸 호텔 한큐 레스파이어
  'osaka-umeda-connecting-room-family-hotel': [
    { id: 'hotel-hankyu-respire-osaka', type: 'hotel', highlightReason: '이 글에서 소개한 커넥팅룸이 있는 우메다 호텔' },
    { id: 'osaka-amazing-pass', type: 'ticket', highlightReason: '오사카성·전망대·크루즈를 묶는 교통·관광지 패스' },
    { id: 'usj-one-day-studio-pass', type: 'ticket', highlightReason: '가족 여행에서 하루를 통째로 쓰는 USJ 1일권' },
  ],

  // 29. 도쿄 스카이트리 티켓 비교
  'tokyo-skytree-tembo-deck-vs-galleria': [
    { id: 'tokyo-skytree-combo-ticket', type: 'ticket', highlightReason: '이 글에서 비교한 텐보데크+텐보갈러리아 세트권' },
    { id: 'shibuya-sky-ticket', type: 'ticket', highlightReason: '도쿄 반대편 전망 명소 시부야 스카이' },
    { id: 'hotel-gracery-shinjuku', type: 'hotel', highlightReason: '신주쿠역 동쪽 출구 도보 약 5분 호텔' },
  ],

  // 30. 후쿠오카 마린월드 우미노나카미치
  'fukuoka-marine-world-uminonakamichi-guide': [
    { id: 'marine-world-uminonakamichi-ticket', type: 'ticket', highlightReason: '이 글에서 소개한 마린월드 우미노나카미치 입장권' },
    { id: 'fukuoka-tourist-city-pass', type: 'ticket', highlightReason: '후쿠오카 시내 이동에 유용한 시티패스' },
    { id: 'jr-kyushu-hotel-blossom-hakata-chuo', type: 'hotel', highlightReason: '하카타역 하카타구치 도보 약 2분 호텔' },
  ],

  // 31. 후쿠오카타워 전망대
  'fukuoka-tower-observation-deck-guide': [
    { id: 'fukuoka-tower-observation-ticket', type: 'ticket', highlightReason: '이 글에서 소개한 후쿠오카타워 전망대 입장권' },
    { id: 'marine-world-uminonakamichi-ticket', type: 'ticket', highlightReason: '모모치 인근에서 함께 즐기기 좋은 마린월드' },
    { id: 'hotel-monterey-fukuoka', type: 'hotel', highlightReason: '와타나베도리역 도보 약 2분, 텐진 남쪽 호텔' },
  ],

  // 32. 시부야엑셀호텔도큐
  'shibuya-station-direct-hotel-excel-tokyu': [
    { id: 'shibuya-excel-hotel-tokyu', type: 'hotel', highlightReason: '이 글에서 소개한 시부야역 직결 호텔' },
    { id: 'shibuya-sky-ticket', type: 'ticket', highlightReason: '시부야역에서 도보로 갈 수 있는 대표 전망대' },
    { id: 'tokyo-skytree-combo-ticket', type: 'ticket', highlightReason: '아사쿠사와 묶어 가기 좋은 스카이트리' },
  ],

  // 33. 호텔 몬토레 그라스미어 오사카
  'osaka-namba-station-hotel-monterey-grasmere': [
    { id: 'hotel-monterey-grasmere-osaka', type: 'hotel', highlightReason: '이 글에서 소개한 JR 난바역 연결 호텔' },
    { id: 'osaka-amazing-pass', type: 'ticket', highlightReason: '난바 인근 이동에 유용한 오사카 주유패스' },
    { id: 'usj-one-day-studio-pass', type: 'ticket', highlightReason: 'USJ 입장에 필요한 1일 스튜디오 패스' },
  ],

  // 34. 더 파크프론트 호텔(USJ)
  'usj-park-front-hotel-guide': [
    { id: 'park-front-hotel-usj', type: 'hotel', highlightReason: '이 글에서 소개한 USJ 공식 호텔 — 유니버설시티역과 파크 입구 사이' },
    { id: 'usj-one-day-studio-pass', type: 'ticket', highlightReason: '파크 입장에 필요한 1일 스튜디오 패스' },
    { id: 'usj-universal-express-pass', type: 'ticket', highlightReason: '인기 어트랙션 대기시간 단축 익스프레스 패스' },
  ],

  // 35. JR큐슈호텔 블라섬 하카타중앙
  'hakata-station-hotel-blossom-chuo': [
    { id: 'jr-kyushu-hotel-blossom-hakata-chuo', type: 'hotel', highlightReason: '이 글에서 소개한 호텔 — 하카타역 하카타구치 도보 약 2분' },
    { id: 'fukuoka-tourist-city-pass', type: 'ticket', highlightReason: '하카타·텐진 이동에 유용한 후쿠오카 시티패스' },
    { id: 'marine-world-uminonakamichi-ticket', type: 'ticket', highlightReason: '하카타에서 당일치기로 다녀오기 좋은 마린월드' },
  ],

  // 36. 호텔 몬토레 후쿠오카
  'fukuoka-watanabedori-hotel-monterey-onsen-facility': [
    { id: 'hotel-monterey-fukuoka', type: 'hotel', highlightReason: '이 글에서 소개한 호텔 — 와타나베도리역 도보 약 2분, 대욕장(스파) 있음' },
    { id: 'fukuoka-tourist-city-pass', type: 'ticket', highlightReason: '후쿠오카 시내 이동에 유용한 시티패스' },
    { id: 'fukuoka-tower-observation-ticket', type: 'ticket', highlightReason: '후쿠오카 대표 랜드마크 전망대' },
  ],

  // 37. 팀랩플래닛츠 도쿄
  'teamlab-planets-tokyo-ticket-price': [
    { id: 'teamlab-planets-entrance-pass', type: 'ticket', highlightReason: '이 글에서 소개한 팀랩 플래닛 도쿄 입장권' },
    { id: 'shibuya-sky-ticket', type: 'ticket', highlightReason: '도쿄 야경과 함께 보기 좋은 대표 전망대' },
    { id: 'hotel-gracery-shinjuku', type: 'hotel', highlightReason: '신주쿠역 동쪽 출구 도보 약 5분 호텔' },
  ],

  // 38. 후쿠오카 투어리스트 시티패스
  'fukuoka-tourist-city-pass-guide': [
    { id: 'fukuoka-tourist-city-pass', type: 'ticket', highlightReason: '이 글에서 소개한 외국인 전용 후쿠오카 시티패스' },
    { id: 'jr-kyushu-hotel-blossom-hakata-chuo', type: 'hotel', highlightReason: '하카타역 하카타구치 도보 약 2분 호텔' },
    { id: 'marine-world-uminonakamichi-ticket', type: 'ticket', highlightReason: '시티패스로 이동하기 좋은 마린월드' },
  ],
};

// 도시별 기본 fallback 목록 (8개 도시). 링크가 없는 id 는 getAffiliateRecommendationsForGuide 가 걸러낸다.
// highlightReason 에는 근거 없는 순위·과장 표현을 쓰지 않는다(SPEC §6 금지 목록).
const cityDefaults: Record<string, GuideAffiliateItem[]> = {
  tokyo: [
    { id: 'shibuya-sky-ticket', type: 'ticket', highlightReason: '20분 단위 지정시간제 전망대 — 원하는 시간대부터 확인' },
    { id: 'hotel-gracery-shinjuku', type: 'hotel', highlightReason: '신주쿠역 동쪽 출구 도보 약 5분, 가부키초 호텔' },
    { id: 'tokyo-skytree-combo-ticket', type: 'ticket', highlightReason: '아사쿠사·오시아게 일정에 묶는 스카이트리 세트권' },
    { id: 'shibuya-excel-hotel-tokyu', type: 'hotel', highlightReason: '시부야역 JR 중앙개찰구 도보 약 3분 호텔' },
  ],
  osaka: [
    { id: 'usj-one-day-studio-pass', type: 'ticket', highlightReason: 'USJ 입장에 필요한 1일 스튜디오 패스' },
    { id: 'hotel-hankyu-respire-osaka', type: 'hotel', highlightReason: '우메다역 도보권, 공항버스·JR 이동이 짧은 호텔' },
    { id: 'osaka-amazing-pass', type: 'ticket', highlightReason: '오사카성·전망대·크루즈를 묶는 교통·관광지 패스' },
    { id: 'hotel-monterey-grasmere-osaka', type: 'hotel', highlightReason: 'JR 난바역 연결, OCAT 공항버스 인접 호텔' },
  ],
  fukuoka: [
    { id: 'fukuoka-tourist-city-pass', type: 'ticket', highlightReason: '버스·지하철·전철을 하루로 묶는 외국인 관광객 패스' },
    { id: 'jr-kyushu-hotel-blossom-hakata-chuo', type: 'hotel', highlightReason: '하카타역 하카타구치 도보 약 2분 호텔' },
    { id: 'fukuoka-tower-observation-ticket', type: 'ticket', highlightReason: '모모치 해변 쪽 후쿠오카 타워 전망 입장권' },
    { id: 'the-blossom-hakata-premier', type: 'hotel', highlightReason: '캐널시티 쪽, 대욕장이 있는 하카타 호텔' },
  ],
  kyoto: [
    { id: 'hotel-granvia-kyoto', type: 'hotel', highlightReason: 'JR 교토역 직결 — 하루카에서 내려 바로 체크인' },
    { id: 'kyoto-subway-bus-1day-pass', type: 'ticket', highlightReason: '버스·지하철을 하루 3회 이상 탈 때 비교할 1일권' },
    { id: 'daiwa-roynet-kyoto-hachijoguchi', type: 'hotel', highlightReason: '교토역 하치조구치, 신칸센 개찰구 쪽 호텔' },
    { id: 'kyoto-sagano-romantic-train-ticket', type: 'ticket', highlightReason: '단풍·벚꽃철 좌석이 먼저 마감되는 사가노 도롯코 열차' },
  ],
  sapporo: [
    { id: 'jr-tower-hotel-nikko-sapporo', type: 'hotel', highlightReason: 'JR 삿포로역 직결 — 눈길 없이 체크인' },
    { id: 'sapporo-otaru-shakotan-day-tour', type: 'ticket', highlightReason: '삿포로 출발 오타루·샤코탄 1일 버스투어' },
    { id: 'cross-hotel-sapporo', type: 'hotel', highlightReason: '삿포로역 도보 약 5분, 대욕장 있는 호텔' },
    { id: 'sapporo-jr-hokkaido-rail-pass', type: 'ticket', highlightReason: '오타루·후라노 등 JR 근교 이동용 레일패스' },
  ],
  nagoya: [
    { id: 'nagoya-marriott-associa', type: 'hotel', highlightReason: 'JR 나고야역 바로 위 호텔' },
    { id: 'nagoya-ghibli-park-ticket', type: 'ticket', highlightReason: '현장 판매가 없는 지브리파크 — 날짜별 입장권' },
    { id: 'dormy-inn-premium-nagoya-sakae', type: 'hotel', highlightReason: '사카에 번화가, 천연온천 대욕장 호텔' },
    { id: 'nagoya-takayama-shirakawago-day-tour', type: 'ticket', highlightReason: '나고야 출발 다카야마·시라카와고 당일투어' },
  ],
  okinawa: [
    // naha-tokyu-rei-hotel 은 2026-09-30 영업 종료로 제외
    { id: 'hotel-ocean-naha-kokusaidori', type: 'hotel', highlightReason: '유이레일 마키시역 도보 3분, 고쿠사이도리 호텔' },
    { id: 'okinawa-churaumi-aquarium-ticket', type: 'ticket', highlightReason: '추라우미 수족관 입장권' },
    { id: 'okinawa-yui-rail-1day-pass', type: 'ticket', highlightReason: '나하공항~시내를 잇는 유이레일 1일 디지털 패스' },
    { id: 'okinawa-north-bus-tour-churaumi', type: 'ticket', highlightReason: '렌터카 없이 북부·수족관을 도는 1일 버스투어' },
  ],
  hiroshima: [
    { id: 'hotel-granvia-hiroshima', type: 'hotel', highlightReason: 'JR 히로시마역 직결, 공항버스 승차장 도보 약 2분' },
    { id: 'hiroshima-miyajima-day-bus-tour', type: 'ticket', highlightReason: '히로시마 출발 미야지마 1일 버스투어' },
    { id: 'hiroshima-washington-hotel', type: 'hotel', highlightReason: '노면전차 핫초보리 도보 3분, 시내 번화가 호텔' },
    { id: 'hiroshima-yamaguchi-area-pass', type: 'ticket', highlightReason: '미야지마 페리까지 포함하는 JR 5일 패스' },
  ],
};

const allJapanDefaults: GuideAffiliateItem[] = [
  { id: 'shibuya-sky-ticket', type: 'ticket', highlightReason: '20분 단위 지정시간제 전망대 — 원하는 시간대부터 확인' },
  { id: 'usj-one-day-studio-pass', type: 'ticket', highlightReason: 'USJ 입장에 필요한 1일 스튜디오 패스' },
  { id: 'hotel-hankyu-respire-osaka', type: 'hotel', highlightReason: '우메다역 도보권, 공항버스·JR 이동이 짧은 호텔' },
  { id: 'hotel-gracery-shinjuku', type: 'hotel', highlightReason: '신주쿠역 동쪽 출구 도보 약 5분 호텔' },
];

/**
 * 글의 regionName(벳푸·하코다테 등) → 추천 상품이 있는 8개 도시.
 * regionName 은 '벳푸·유후인'처럼 여러 지역이 붙을 수 있어 includes 로 부분 일치한다.
 */
export const regionCityFallback: Record<string, string> = {
  도쿄: 'tokyo', 요코하마: 'tokyo', 가마쿠라: 'tokyo', 닛코: 'tokyo', 후지산: 'tokyo', 하코네: 'tokyo',
  오사카: 'osaka', 고베: 'osaka', 나라: 'osaka', 히메지: 'osaka', 와카야마: 'osaka',
  교토: 'kyoto',
  후쿠오카: 'fukuoka', 벳푸: 'fukuoka', 유후인: 'fukuoka', 나가사키: 'fukuoka', 구마모토: 'fukuoka', 기타큐슈: 'fukuoka',
  삿포로: 'sapporo', 하코다테: 'sapporo', 오타루: 'sapporo', 니세코: 'sapporo', 후라노: 'sapporo', 비에이: 'sapporo',
  나고야: 'nagoya', 다카야마: 'nagoya', 가나자와: 'nagoya', 이세: 'nagoya', 나가노: 'nagoya', 시라카와고: 'nagoya',
  오키나와: 'okinawa', 나하: 'okinawa', 이시가키: 'okinawa',
  히로시마: 'hiroshima', 미야지마: 'hiroshima', 마쓰야마: 'hiroshima', 다카마쓰: 'hiroshima', 오카야마: 'hiroshima',
};

const MAX_RECOMMENDATIONS = 4;

/** 글이 속한 도시: citySlug → regionName 폴백. 찾지 못하면 undefined (일본 전역 글). */
export function resolveGuideCity(guide: Guide): string | undefined {
  if (guide.citySlug && cityDefaults[guide.citySlug]) return guide.citySlug;
  const region = guide.regionName;
  if (!region) return undefined;
  if (regionCityFallback[region]) return regionCityFallback[region];
  const hit = Object.keys(regionCityFallback).find((name) => region.includes(name));
  return hit ? regionCityFallback[hit] : undefined;
}

const airportTicketsByCity: Record<string, GuideAffiliateItem[]> = {
  tokyo: [{ id: 'japan-keisei-skyliner', type: 'ticket', highlightReason: '나리타공항 → 닛포리·우에노 스카이라이너 편도' }],
  osaka: [{ id: 'japan-haruka-kansai-airport-express', type: 'ticket', highlightReason: '간사이공항 → 오사카·교토 JR 하루카 편도' }],
  kyoto: [{ id: 'japan-haruka-kansai-airport-express', type: 'ticket', highlightReason: '간사이공항 → 교토 JR 하루카 편도(약 75분)' }],
  nagoya: [{ id: 'nagoya-meitetsu-centrair-train-ticket', type: 'ticket', highlightReason: '주부공항(센트레아) ↔ 나고야 메이테츠 열차표' }],
  okinawa: [{ id: 'okinawa-yui-rail-1day-pass', type: 'ticket', highlightReason: '나하공항역에서 바로 타는 유이레일 1일 패스' }],
};
const airportTicketsDefault: GuideAffiliateItem[] = [
  { id: 'japan-haruka-kansai-airport-express', type: 'ticket', highlightReason: '간사이공항 → 오사카·교토 JR 하루카 편도' },
  { id: 'japan-keisei-skyliner', type: 'ticket', highlightReason: '나리타공항 → 닛포리·우에노 스카이라이너 편도' },
];

/**
 * 글 분류(category·topic)에 맞는 티켓을 앞쪽에 끼운다.
 * - 통신 → 일본 eSIM (항상 1순위)
 * - 항공·공항 이동 → 도시별 공항 열차(하루카·스카이라이너 등)
 * - 교통 패스 → JR 패스 전국 7일권
 * 직접 고른(custom) 글은 그 글이 소개한 상품이 1순위라 2순위에 끼운다(통신 제외).
 */
function categoryBoost(guide: Guide, citySlug: string | undefined): GuideAffiliateItem[] {
  if (guide.category === '통신') {
    return [{ id: 'japan-esim-klook', type: 'ticket', highlightReason: '예약 즉시 확정, 예약 당일부터 쓰는 일본 eSIM' }];
  }
  if (guide.category === '공항 이동' || guide.category === '항공권' || guide.topic === '항공') {
    if (citySlug) return airportTicketsByCity[citySlug] ?? [];
    return airportTicketsDefault;
  }
  if (guide.category === '교통 패스') {
    return [{ id: 'japan-jr-pass-7day', type: 'ticket', highlightReason: '도시 사이를 신칸센으로 여러 번 오갈 때 비교할 JR 패스' }];
  }
  return [];
}

function hasLink(item: GuideAffiliateItem) {
  return Boolean(getAffiliateLink(item.id));
}

function dedupe(items: GuideAffiliateItem[]) {
  const seen = new Set<string>();
  return items.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

/**
 * 최대 4개. primary 순서를 지키되, 호텔·티켓 중 빠진 종류가 있으면 primary → reserve 순으로 찾아 하나 넣는다.
 * (primary 가 4개 미만이면 빠진 종류 하나만 덧붙이고, 4개면 같은 종류가 2개 이상인 뒤쪽 항목과 바꾼다.)
 */
function pickMixed(primary: GuideAffiliateItem[], reserve: GuideAffiliateItem[], max = MAX_RECOMMENDATIONS) {
  const picked = primary.slice(0, max);
  for (const type of ['hotel', 'ticket'] as const) {
    if (picked.some((item) => item.type === type)) continue;
    const extra = [...primary, ...reserve].find((item) => item.type === type && !picked.some((p) => p.id === item.id));
    if (!extra) continue;
    if (picked.length < max) {
      picked.push(extra);
      continue;
    }
    for (let i = picked.length - 1; i >= 0; i -= 1) {
      const other = picked[i].type;
      if (picked.filter((item) => item.type === other).length > 1) {
        picked.splice(i, 1, extra);
        break;
      }
    }
  }
  return picked;
}

function baseCandidates(guide: Guide, citySlug: string | undefined) {
  const custom = customGuideMap[guide.slug];
  const boost = categoryBoost(guide, citySlug);
  if (custom) {
    if (boost.length === 0) return custom;
    if (guide.category === '통신') return [...boost, ...custom];
    return [custom[0], ...boost, ...custom.slice(1)];
  }
  const defaults = (citySlug && cityDefaults[citySlug]) || allJapanDefaults;
  return [...boost, ...defaults];
}

/**
 * 글 하단 추천(최대 4개, 호텔·티켓 섞음). 링크가 등록되지 않은 상품은 뺀다(CTA 숨김 규칙).
 * 조회 순서: custom → citySlug → regionName 폴백 → 일본 전역 기본값, 그리고 분류별 보강.
 */
export function getAffiliateRecommendationsForGuide(guide: Guide): GuideAffiliateItem[] {
  const citySlug = resolveGuideCity(guide);
  const essentials = departureEssentialsForGuide(guide, citySlug);
  if (essentials) return essentials;
  const candidates = dedupe(baseCandidates(guide, citySlug)).filter(hasLink);
  // 후보에 한 종류만 있을 때 섞을 수 있도록, 같은 도시(없으면 일본 전역) 기본값을 예비로 둔다.
  const reserve = [...((citySlug && cityDefaults[citySlug]) || []), ...allJapanDefaults].filter(hasLink);
  return pickMixed(candidates, reserve);
}

/**
 * 도시가 없는 정보형 글(면세·결제·준비물·택시 앱 등)은 읽는 사람이 호텔·테마파크를 찾는 게 아니라
 * 출국 전에 챙길 것을 확인하는 중이다. 이런 글에 USJ·시부야 스카이·신주쿠 호텔 기본값이 붙으면
 * 상품이 글과 맞지 않아 클릭만 늘고 예약으로 이어지지 않는다(WO-261116-1535-travel-rev).
 * 직접 고른(custom) 글은 그대로 두고, 이런 글에는 출국·도착 직후 필요한 상품만 보여준다.
 */
const departureEssentialsCategories = new Set(['환전·결제', '준비물', '수하물·기내', '교통 패스', '통신']);
const departureEssentials: GuideAffiliateItem[] = [
  { id: 'japan-esim-klook', type: 'ticket', highlightReason: '출국 전에 사 두면 도착 즉시 쓰는 일본 eSIM' },
  { id: 'japan-haruka-kansai-airport-express', type: 'ticket', highlightReason: '간사이공항 → 오사카·교토 JR 하루카 편도' },
  { id: 'japan-keisei-skyliner', type: 'ticket', highlightReason: '나리타공항 → 닛포리·우에노 스카이라이너 편도' },
  { id: 'japan-tokyo-subway-ticket', type: 'ticket', highlightReason: '도쿄 지하철 무제한 승차권, 도착 후 이동 한 번에' },
];

function departureEssentialsForGuide(guide: Guide, citySlug: string | undefined): GuideAffiliateItem[] | null {
  if (citySlug || customGuideMap[guide.slug]) return null;
  if (!departureEssentialsCategories.has(guide.category)) return null;
  const boost = categoryBoost(guide, citySlug);
  const picked = dedupe([...boost, ...departureEssentials]).filter(hasLink).slice(0, MAX_RECOMMENDATIONS);
  return picked.length >= 2 ? picked : null;
}

const ticketFirstCategories = new Set(['입장권', '교통 패스', '통신', '공항 이동', '항공권']);

/**
 * 글 상단 strip 용 2칸: 호텔 1 + 티켓 1 (링크 있는 것만).
 * 입장권·교통 패스·통신·공항 이동 글은 티켓을 먼저, 그 외는 호텔을 먼저 둔다.
 * 한 종류가 아예 없으면 있는 종류로 2개를 채운다.
 */
export function getTopPicksForGuide(guide: Guide): GuideAffiliateItem[] {
  const items = getAffiliateRecommendationsForGuide(guide);
  const citySlug = resolveGuideCity(guide);
  const essentials = departureEssentialsForGuide(guide, citySlug);
  if (essentials) return essentials.slice(0, 2);
  const pool = dedupe([...items, ...((citySlug && cityDefaults[citySlug]) || []), ...allJapanDefaults]).filter(hasLink);
  const hotel = pool.find((i) => i.type === 'hotel');
  const ticket = pool.find((i) => i.type === 'ticket');
  const ticketFirst = ticketFirstCategories.has(guide.category) || guide.topic === '항공';
  const ordered = (ticketFirst ? [ticket, hotel] : [hotel, ticket]).filter((i): i is GuideAffiliateItem => Boolean(i));
  if (ordered.length >= 2) return ordered;
  return pool.slice(0, 2);
}

/** 글 페이지 한 번에 쓰는 묶음(BookingStrip·하단 추천·하단 바). SPEC §4-3 */
export function getGuideBookingContext(guide: Guide): {
  items: GuideAffiliateItem[];
  stripItems: GuideAffiliateItem[];
  stripHeading: string;
  citySlug?: string;
} {
  const citySlug = resolveGuideCity(guide);
  return {
    items: getAffiliateRecommendationsForGuide(guide),
    stripItems: getTopPicksForGuide(guide),
    stripHeading: citySlug ? '이 글의 결론대로 잡아두기' : '일본 어디를 가든 먼저 잡아둘 것',
    citySlug,
  };
}
