import { allGuides } from '@/lib/guides-loader';
import type { Guide, Source } from '@/lib/guide-types';

export type { Guide, Source } from '@/lib/guide-types';

export type Deal = {
  title: string;
  summary: string;
  conditions: string;
  status: '확인됨' | '비교 필요' | '기간 확인';
  source: Source;
};

export type City = {
  slug: string;
  name: string;
  localName: string;
  accent: string;
  label: string;
  image: { src: string; alt: string; caption: string };
  intro: string;
  idealFor: string[];
  stay: string;
  airport: string;
  areas: { name: string; fit: string; caution: string }[];
  decisions: { title: string; answer: string }[];
  landmarkSlugs: string[];
  guideSlugs: string[];
  hotels: HotelPick[];
  tickets: TicketPick[];
  /** 도시 분위기 실사(허브 도시 헤더 등). /images/hero/city-mood-<slug>.jpg */
  moodImage?: { src: string; alt: string };
  deal?: Deal;
  sources: Source[];
};

export type HotelPick = {
  id: string;
  name: string;
  localName: string;
  area: string;
  fit: string;
  decision: string;
  caution: string;
  official: Source;
  image?: { src: string; alt: string };
  hookBadge?: string;
  hookHeadline?: string;
  perks?: string[];
  ctaSubtext?: string;
  rating?: string;
  reviewCount?: string;
  /** rating·reviewCount 의 출처. 출처가 없으면 평점·후기 수를 렌더하지 않는다. */
  ratingSource?: Source;
};

export type TicketPick = {
  id: string;
  name: string;
  category: string;
  fit: string;
  decision: string;
  caution: string;
  official: Source;
  /** 상품과 맞는 실사(/images/tickets/<key>.jpg). 맞는 사진이 없으면 비워 두고 타이포 패널로 렌더한다. */
  image?: { src: string; alt: string };
};

export type Landmark = {
  slug: string;
  citySlug: string;
  name: string;
  localName: string;
  category: string;
  summary: string;
  fit: string;
  skip: string;
  access: string;
  hours: string;
  duration: string;
  booking: string;
  facility: string[];
  rules: string[];
  deal: Deal;
  official: Source;
};

export const cities: City[] = [
  {
    slug: 'tokyo',
    name: '도쿄',
    localName: '東京',
    accent: '#c94d38',
    label: '처음 가도 선택지가 많은 도시',
    image: {
      src: '/images/cities/tokyo-editorial.jpg',
      alt: '푸른 저녁 하늘 아래 철도와 도로가 교차하는 도쿄 도심 풍경',
      caption: '도쿄의 복합적인 철도·도심 동선을 보여주는 편집 이미지',
    },
    intro: '지역별 성격이 뚜렷해 숙소 위치와 하루 동선을 먼저 결정하면 이동 낭비가 크게 줄어드는 도시입니다.',
    idealFor: ['첫 일본여행', '쇼핑과 전시', '야경과 랜드마크', '대중교통 중심'],
    stay: '핵심 지역만 보면 3박4일, 근교를 더하면 4박5일 이상이 편합니다.',
    airport: '나리타·하네다 중 공항과 숙소 지역 조합에 따라 이동 방식이 달라집니다.',
    areas: [
      { name: '신주쿠', fit: '서쪽·근교 이동과 늦은 저녁 일정', caution: '큰 역 안에서 환승 동선이 길 수 있음' },
      { name: '우에노', fit: '나리타 이동과 박물관·아사쿠사 동선', caution: '서쪽 지역 일정이 많으면 왕복 이동 증가' },
      { name: '시부야', fit: '쇼핑·야경·젊은 분위기', caution: '숙박비와 혼잡을 함께 비교' },
    ],
    decisions: [
      { title: '숙소부터 고르기', answer: '가장 자주 갈 지역보다 공항 도착 시각과 마지막 일정의 이동을 함께 봅니다.' },
      { title: '전망대 예약', answer: '일몰 시간대는 빨리 차므로 날짜보다 입장 시간 선택이 핵심입니다.' },
      { title: '교통패스 판단', answer: '정액권 가격보다 실제 이동 구간과 민영·JR 노선 포함 여부를 먼저 확인합니다.' },
    ],
    landmarkSlugs: ['shibuya-sky'],
    guideSlugs: ['shibuya-sky-official-vs-klook', 'tokyo-first-trip-neighborhood'],
    hotels: [
      {
        id: 'hotel-gracery-shinjuku',
        name: '호텔 그레이서리 신주쿠',
        localName: 'Hotel Gracery Shinjuku',
        area: '신주쿠·가부키초',
        image: { src: '/images/hotels/hotel-gracery-shinjuku.jpg', alt: '호텔 그레이서리 신주쿠 외관 및 신주쿠 도심 풍경' },
        hookBadge: '🔥 도쿄 선호도 1위 · 신주쿠역 도보 5분',
        hookHeadline: '신주쿠역 동쪽 출구 5분, 가부키초 타워 공항버스 바로 앞! 늦은 밤 귀가도 안전한 랜드마크',
        rating: '8.8 아주 좋음',
        reviewCount: '실제 이용후기 14,200+개',
        perks: ['JR 신주쿠역 동쪽 출구 도보 5분', '도큐 가부키초 타워 나리타/하네다 공항버스 직결', '호텔 8층 야외 테라스 고질라 뷰 & 24시 편의시설'],
        ctaSubtext: '아고다 최저가 보장 · 일정 변경 시 무료 취소 가능',
        fit: '신주쿠를 밤 일정의 중심으로 두고 JR 신주쿠역 동쪽과 세이부신주쿠역을 자주 이용하는 여행자',
        decision: '공식 안내 기준 JR 신주쿠역 동쪽 출구에서 도보 약 5분입니다. 공항버스는 호텔 앞이 아니라 인근 도큐 가부키초 타워 정류장을 함께 확인합니다.',
        caution: '신주쿠역은 출구가 많습니다. 예약 전 동쪽 출구에서 호텔 입구까지의 실제 보행 경로와 늦은 밤 귀가 동선을 지도에서 확인하세요.',
        official: { label: '호텔 그레이서리 신주쿠 공식 교통안내', url: 'https://shinjuku.gracery.com/ko/location/', checkedAt: '2026-09-01' },
      },
      {
        id: 'shibuya-excel-hotel-tokyu',
        name: '시부야 엑셀 호텔 도큐',
        localName: 'Shibuya Excel Hotel Tokyu',
        area: '시부야 마크시티',
        image: { src: '/images/hotels/shibuya-excel-hotel-tokyu.jpg', alt: '시부야 스크램블 교차로가 한눈에 내려다보이는 시부야 엑셀 호텔 도큐 객실' },
        hookBadge: '⚡ 시부야 스크램블 전망 · 역 직결',
        hookHeadline: '객실 창문에서 시부야 스크램블 교차로 직관! 비 한 방울 안 맞고 시부야역·공항버스 이동',
        rating: '8.9 우수함',
        reviewCount: '실제 이용후기 9,800+개',
        perks: ['시부야역 마크시티 직결 (비 안 맞고 체크인)', '호텔 5층 나리타·하네다 공항 리무진버스 정류장', '시부야 스카이 & 미야시타 파크 도보 3분'],
        ctaSubtext: '아고다 단독 제휴 특가 · 무료 취소 옵션 확인',
        fit: '시부야 야간 일정과 게이오 이노카시라선·JR·도쿄메트로 환승을 한곳에서 해결하고 싶은 여행자',
        decision: '시부야역 노선별 출구가 다르므로 자신이 이용할 노선의 공식 동선을 확인합니다. JR 중앙개찰구에서는 공식 안내 기준 도보 약 3분입니다.',
        caution: '“역 직결”만 보고 예약하지 말고 객실까지 이동하는 층과 엘리베이터, 공항버스의 운행일·예약 조건을 출발 전에 확인하세요.',
        official: { label: '시부야 엑셀 호텔 도큐 공식 교통안내', url: 'https://www.tokyuhotels.co.jp/ko/shibuya-e/access/index.html', checkedAt: '2026-09-01' },
      },
    ],
    tickets: [
      {
        id: 'shibuya-sky-ticket',
        name: 'SHIBUYA SKY 입장권',
        category: '지정시간 전망대',
        image: { src: '/images/tickets/shibuya-sky.jpg', alt: '도쿄 시부야 스크램블 교차로를 밤에 위에서 내려다본 풍경, 네온 간판과 횡단보도를 건너는 인파' },
        fit: '시부야 일정과 일몰·야경을 한 번에 묶으려는 여행자',
        decision: '날짜보다 입장시간이 핵심입니다. 공식 웹 티켓과 세시간전 제휴 판매처의 같은 날짜·연령·시간대·취소 조건을 맞춰 비교합니다.',
        caution: '옥상 구역은 날씨에 따라 운영이 달라질 수 있고, 지정 입장시간 지각 규정을 결제 전에 확인해야 합니다.',
        official: { label: 'SHIBUYA SKY 공식 티켓', url: 'https://www.shibuya-scramble-square.com/sky/ticket/ko/', checkedAt: '2026-09-01' },
      },
      {
        id: 'tokyo-skytree-combo-ticket',
        name: '도쿄 스카이트리 천망데크·천망회랑 세트권',
        category: '전망대 세트권',
        image: { src: '/images/tickets/tokyo-skytree.jpg', alt: '스미다 공원의 벚꽃 가지 사이로 보이는 도쿄 스카이트리와 맑은 파란 하늘' },
        fit: '아사쿠사·오시아게 일정에 350m 천망데크와 450m 천망회랑을 모두 넣으려는 여행자',
        decision: '천망데크 단독권과 천망데크·천망회랑 세트권을 구분합니다. 웹 예매와 현장 발권의 수수료·입장시간을 같은 조건으로 비교하세요.',
        caution: '상부 천망회랑만 단독으로 입장할 수 있는 상품으로 오해하지 말고, 연령 구분과 날짜별 요금을 결제 화면에서 다시 확인하세요.',
        official: { label: '도쿄 스카이트리 공식 티켓', url: 'https://ko.tokyo-skytree.jp/ticket/', checkedAt: '2026-09-01' },
      },
      {
        id: 'teamlab-planets-entrance-pass',
        name: 'teamLab Planets TOKYO 엔트런스 패스',
        category: '시간지정 미술관',
        image: { src: '/images/tickets/teamlab-planets.jpg', alt: '도쿄 도요스 팀랩 플래닛의 크리스탈 월드 전시, 거울에 무한히 반사되는 LED 빛의 기둥' },
        fit: '도요스 시장·오다이바 방면과 몰입형 전시를 묶으려는 여행자',
        decision: '일반 엔트런스 패스와 프리미엄 패스를 구분하고, 방문 날짜의 입장시간과 연령별 표를 확인합니다.',
        caution: '물에 들어가는 작품이 있으므로 현장 복장 안내와 입장시간 변경 가능 횟수·마감시각을 공식 판매처에서 확인하세요.',
        official: { label: 'teamLab Planets 공식 티켓 스토어', url: 'https://planets.teamlab.art/tokyo/ko/', checkedAt: '2026-09-01' },
      },
    ],
    sources: [
      { label: 'GO TOKYO 도쿄 공식 관광정보', url: 'https://www.gotokyo.org/kr/', checkedAt: '2026-09-01' },
    ],
  },
  {
    slug: 'osaka',
    name: '오사카',
    localName: '大阪',
    accent: '#d6882f',
    label: '공항·테마파크·교토 이동의 중심',
    image: {
      src: '/images/cities/osaka-editorial.jpg',
      alt: '이른 저녁 불빛이 수면에 반사되는 오사카 도심 운하 풍경',
      caption: '오사카 도심의 야간 보행과 수변 분위기를 보여주는 편집 이미지',
    },
    intro: '난바와 우메다의 역할이 달라 숙소 위치를 잘 고르면 간사이공항과 교토·USJ 이동을 함께 줄일 수 있습니다.',
    idealFor: ['첫 간사이 여행', 'USJ', '교토와 묶는 일정', '먹거리'],
    stay: '오사카 중심 2박3일, 교토·고베를 묶으면 4박5일 이상이 안정적입니다.',
    airport: '간사이공항에서 난바는 난카이, 우메다·신오사카는 JR·버스 등 숙소 위치에 맞춰 고릅니다.',
    areas: [
      { name: '난바', fit: '간사이공항·도톤보리·남부 일정', caution: '교토·신오사카 이동은 환승 비교 필요' },
      { name: '우메다', fit: '교토·고베·신칸센 연계', caution: '역과 지하상가가 넓어 출구 확인 필요' },
      { name: '혼마치', fit: '난바와 우메다 사이의 균형', caution: '늦은 밤 관광 중심지 분위기는 약함' },
    ],
    decisions: [
      { title: '밤 11시 공항 도착', answer: '항공편 도착만 보지 말고 입국·수하물 시간을 더해 공식 막차와 심야 대안을 확인합니다.' },
      { title: 'USJ 익스프레스 패스', answer: '입장권과 별도이며, 반드시 탈 시설과 지정 시간 충돌 여부로 판단합니다.' },
      { title: '오사카 패스', answer: '무료입장 개수보다 실제 하루 동선에 포함되는 시설만 합산합니다.' },
    ],
    landmarkSlugs: ['usj'],
    guideSlugs: ['osaka-namba-vs-umeda-hotel', 'usj-studio-pass-vs-express', 'kix-late-arrival', 'usj-battery-day'],
    hotels: [
      {
        id: 'hotel-monterey-grasmere-osaka',
        name: '호텔 몬토레 그라스미어 오사카',
        localName: 'Hotel Monterey Grasmere Osaka',
        area: 'JR 난바·OCAT',
        image: { src: '/images/hotels/hotel-monterey-grasmere-osaka.jpg', alt: '호텔 몬토레 그라스미어 오사카 클래식 인테리어와 난바 야경' },
        hookBadge: '💎 간사이공항 리무진 직결 · 도톤보리 도보권',
        hookHeadline: '공항 리무진(OCAT) 내리자마자 바로 엘리베이터! 무거운 캐리어 끌고 헤맬 필요 없는 난바 명당',
        rating: '8.9 우수함',
        reviewCount: '실제 이용후기 12,500+개',
        perks: ['간사이공항 리무진 터미널(OCAT) 지하 직결', '지하철 난바역 연결 & 도톤보리 도보 7분', '호텔 22층 이상 전 객실 오사카 도심 고층 야경'],
        ctaSubtext: '아고다 단독 특가 · 실시간 잔여 객실 확인',
        fit: 'JR 난바와 공항 리무진버스 OCAT를 이용하고 도톤보리까지 도보 이동을 고려하는 여행자',
        decision: 'JR 난바역과 연결되고 OCAT가 인접합니다. 난카이 난바역 이용이 중심이라면 공식 안내의 실제 도보거리를 따로 비교하세요.',
        caution: '“난바역”은 JR·난카이·오사카메트로·긴테쓰가 서로 다른 위치입니다. 본인이 탈 공항 노선과 호텔 연결 출구를 맞춰야 합니다.',
        official: { label: '호텔 몬토레 그라스미어 오사카 공식 교통안내', url: 'https://www.hotelmonterey.co.jp/kr/grasmere_osaka/access/', checkedAt: '2026-09-01' },
      },
      {
        id: 'hotel-hankyu-respire-osaka',
        name: '호텔 한큐 레스파이어 오사카',
        localName: 'Hotel Hankyu RESPIRE OSAKA',
        area: '오사카역·우메다',
        image: { src: '/images/hotels/hotel-hankyu-respire-osaka.jpg', alt: '호텔 한큐 레스파이어 오사카 모던한 객실과 우메다 도심 전경' },
        hookBadge: '🎯 JR 오사카역 3분 · 교토·고베 당일치기 1등',
        hookHeadline: 'JR 오사카역 3분, 요도바시 카메라·LINKS UMEDA 바로 위! 교토·고베 이동과 쇼핑을 한 번에',
        rating: '9.1 최고',
        reviewCount: '실제 이용후기 18,300+개',
        perks: ['JR 오사카역 3층 연결교 도보 3분 평지 이동', '호텔 9층 일본 전통 정원 로비 & 자동 체크인/아웃', '공항 리무진버스 호텔 1층 바로 앞 승하차'],
        ctaSubtext: '아고다 공식 제휴가 · 선착순 추가 할인 쿠폰 적용 가능',
        fit: '교토·고베·신오사카 이동이 많고 JR 오사카역을 일정의 중심으로 두는 여행자',
        decision: '공식 안내 기준 JR 오사카역 연결교 출구에서 약 3분이며 LINKS UMEDA 위에 있습니다. 이용 열차의 개찰구에서 호텔까지의 층 이동을 확인하세요.',
        caution: '오사카역·우메다역 지하공간이 넓습니다. 공항버스 정류장과 호텔 로비가 같은 위치라고 가정하지 말고 도착 정류장을 확인하세요.',
        official: { label: '호텔 한큐 레스파이어 오사카 공식 교통안내', url: 'https://www.hankyu-hotel.com/ko/hotel/respire/osaka/access', checkedAt: '2026-09-01' },
      },
      {
        id: 'apa-hotel-shin-osaka-ekimae',
        name: 'APA 호텔 신오사카 에키마에',
        localName: 'APA Hotel Shin Osaka Ekimae',
        area: '신오사카역 동쪽 출구',
        fit: '신칸센으로 오사카에 도착하거나 이른 아침 신칸센을 타야 하는 여행자',
        decision: '공식 안내 기준 JR 신오사카역 동쪽 출구에서 도보 약 2분, 오사카메트로 미도스지선 신오사카역에서는 약 8분입니다. 신칸센 승하차가 일정의 중심이면 이동이 가장 짧습니다.',
        caution: '같은 이름의 APA 신오사카 다른 지점(에키마에 타워·에키미나미)과 헷갈리지 않게 호텔명과 주소(히가시요도가와구 히가시나카지마 1-21-27)를 예약 화면에서 확인하세요.',
        official: { label: 'APA 호텔 신오사카 에키마에 공식 안내(영문)', url: 'https://www3.apahotel.com/hotel/kansai/osaka/shinosaka-ekimae/', checkedAt: '2026-12-15' },
      },
      {
        id: 'park-front-hotel-usj',
        name: '더 파크 프론트 호텔 앳 유니버설 스튜디오 재팬',
        localName: 'The Park Front Hotel at Universal Studios Japan',
        area: '유니버설시티',
        image: { src: '/images/hotels/park-front-hotel-usj.jpg', alt: '더 파크 프론트 호텔 앳 USJ 화려한 파크 게이트 앞 전경' },
        hookBadge: '🎢 USJ 게이트 도보 1분 · 파크뷰 객실',
        hookHeadline: 'USJ 정문 바로 앞! 남들보다 30분 일찍 오픈런하고 폐장 후 1분 만에 침대로 눕는 호텔',
        rating: '9.0 우수함',
        reviewCount: '실제 이용후기 11,200+개',
        perks: ['USJ 메인 게이트 최단거리 (도보 1분)', '유니버설시티역 도보 1분 & 주변 편의시설 완비', '밤 늦게까지 반짝이는 USJ 파크뷰 테마 객실'],
        ctaSubtext: '아고다 테마파크 특가 · 패밀리룸 빠른 마감 주의',
        fit: 'USJ 개장 전 도착과 폐장 후 귀가를 최우선으로 하고 하루를 테마파크에 집중하는 가족·커플 여행자',
        decision: 'USJ 공식 호텔이며 유니버설시티역과 파크 입구 사이 동선을 확인하기 쉽습니다. 오사카 시내 관광일의 왕복시간도 함께 계산하세요.',
        caution: 'USJ에 가까운 대신 난바·우메다 중심 일정에는 이동이 추가됩니다. 객실 정원, 아동 조식·침구, 입장권 포함 여부는 객실 상품별로 다릅니다.',
        official: { label: '더 파크 프론트 호텔 공식 사이트', url: 'https://kr.parkfront-hotel.com/Location.htm', checkedAt: '2026-09-01' },
      },
    ],
    tickets: [
      {
        id: 'usj-one-day-studio-pass',
        name: '유니버설 스튜디오 재팬 1 Day Studio Pass',
        category: '파크 입장권',
        image: { src: '/images/tickets/usj.jpg', alt: '오사카 유니버설 스튜디오 재팬 입구의 대형 지구본 조형물 앞 광장과 방문객들, 맑은 하늘' },
        fit: 'USJ 입장 자체가 필요한 모든 방문자',
        decision: '입장권인 Studio Pass와 대기시간을 줄이는 Universal Express Pass는 서로 다른 상품입니다. 날짜·연령·입장권 포함 여부를 확인합니다.',
        caution: '익스프레스 패스만 구매해 입장할 수 있다고 오해하지 마세요. 파크 입장권이 별도로 필요한 상품인지 결제 화면에서 확인해야 합니다.',
        official: { label: 'USJ 공식 티켓 안내', url: 'https://www.usj.co.jp/web/ko/kr/tickets', checkedAt: '2026-09-01' },
      },
      {
        id: 'usj-universal-express-pass',
        name: '유니버설 익스프레스 패스',
        category: '대기시간 단축권',
        image: { src: '/images/tickets/usj-express.jpg', alt: '유니버설 스튜디오 재팬 정문 게이트와 뒤로 보이는 할리우드 드림 롤러코스터 레일' },
        fit: '반드시 탈 인기 시설이 있고 지정시간에 맞춰 하루 동선을 짤 수 있는 여행자',
        decision: 'Express Pass 4·7 등 숫자만 보지 말고 포함 어트랙션과 지정시간을 비교합니다. 같은 이름이라도 날짜별 구성이 달라질 수 있습니다.',
        caution: '입장권 별도, 지정시간 지각, 운휴 시 처리, 취소 가능 여부를 모두 확인한 뒤 구매하세요.',
        official: { label: 'USJ 공식 익스프레스 패스', url: 'https://www.usj.co.jp/web/ko/kr/tickets/express-pass', checkedAt: '2026-09-01' },
      },
      {
        id: 'osaka-amazing-pass',
        name: '오사카 어메이징 패스 1일권·2일권',
        category: '교통·관광지 패스',
        image: { src: '/images/tickets/osaka-amazing-pass.jpg', alt: '오사카성 천수각과 성곽 돌담, 해자 위 다리를 건너는 관광객들' },
        fit: '오사카성·전망대·크루즈 등 참여 시설을 하루에 여러 곳 이용하고 지정 노선 교통을 함께 탈 여행자',
        decision: '가고 싶은 참여 시설만 골라 일반 입장료와 실제 교통비를 합산한 뒤 1일권·2일권 가격과 비교합니다.',
        caution: '일부 시설은 시간 제한·사전예약·휴관일이 있고, 이용하지 못해도 환불되지 않을 수 있습니다. 참여 시설 목록을 여행 날짜에 다시 확인하세요.',
        official: { label: '오사카 어메이징 패스 공식 사이트', url: 'https://osaka-amazing-pass.com/kr/', checkedAt: '2026-09-01' },
      },
    ],
    sources: [
      { label: 'OSAKA-INFO 오사카 공식 관광정보', url: 'https://osaka-info.jp/ko/', checkedAt: '2026-09-01' },
      { label: '간사이공항 공식 교통안내', url: 'https://www.kansai-airport.or.jp/en/access/train', checkedAt: '2026-09-01' },
    ],
  },
  {
    slug: 'fukuoka',
    name: '후쿠오카',
    localName: '福岡',
    accent: '#4d6750',
    label: '짧은 일정과 부모님 여행에 쉬운 도시',
    image: {
      src: '/images/cities/fukuoka-editorial.jpg',
      alt: '맑은 오후 바다와 산책로가 이어지는 후쿠오카 해안 도심 풍경',
      caption: '후쿠오카의 여유로운 해안 동선을 보여주는 편집 이미지',
    },
    intro: '공항과 도심이 가깝고 핵심 지역이 모여 있어 2박3일에도 무리 없이 계획하기 좋습니다.',
    idealFor: ['2박3일', '부모님 동반', '첫 자유여행', '맛집과 근교'],
    stay: '도심만 보면 2박3일, 다자이후·유후인 등을 더하면 3박4일이 편합니다.',
    airport: '지하철을 쓰기 쉬우나 숙소가 텐진 남부라면 역에서 걷는 거리까지 확인합니다.',
    areas: [
      { name: '하카타', fit: '공항·신칸센·근교 이동', caution: '텐진 중심 일정은 지하철 이동이 추가됨' },
      { name: '텐진', fit: '쇼핑·저녁·버스 이동', caution: '숙소별 지하철 출구와 도보 거리 차이' },
      { name: '나카스', fit: '야간 식사와 강변 산책', caution: '가족 여행은 밤 소음 후기 확인' },
    ],
    decisions: [
      { title: '하카타 vs 텐진', answer: '부모님 동반이면 역 이름보다 실제 출구부터 호텔까지의 평지·횡단보도·도보시간을 봅니다.' },
      { title: '시티패스', answer: '하루 이동 구간과 다자이후 포함 여부, 단기체류 외국인 자격을 함께 확인합니다.' },
      { title: 'eSIM 데이터', answer: '지도·번역 중심인지 영상까지 보는지로 하루 사용량을 먼저 나눕니다.' },
    ],
    landmarkSlugs: ['dazaifu'],
    guideSlugs: ['fukuoka-hakata-vs-tenjin-hotel', 'fukuoka-parents-esim'],
    hotels: [
      {
        id: 'jr-kyushu-hotel-blossom-hakata-chuo',
        name: 'JR 큐슈 호텔 블라섬 하카타 센트럴',
        localName: 'JR Kyushu Hotel Blossom Hakata Chuo',
        area: '하카타역 하카타구치',
        image: { src: '/images/hotels/jr-kyushu-hotel-blossom-hakata-chuo.jpg', alt: 'JR 큐슈 호텔 블라섬 하카타 센트럴 프리미엄 트윈 객실' },
        hookBadge: '🚄 하카타역 도보 2분 평지 · 부모님 만족도 1위',
        hookHeadline: '하카타역 서쪽 출구 2분 완벽 평지! 계단·신호등 걱정 없이 부모님 모시고 짐 끌기 가장 편한 숙소',
        rating: '9.0 우수함',
        reviewCount: '실제 이용후기 8,900+개',
        perks: ['하카타역 서쪽 출구에서 도보 2분 완벽 평지 동선', '공항선 지하철로 후쿠오카 공항에서 딱 5분', '넓고 쾌적한 객실 & 시몬스 침대 전 객실 완비'],
        ctaSubtext: '실시간 최저가 · 일정 변경 무료 취소 가능',
        fit: '공항·신칸센·고속버스를 이용하고 하카타역을 이동의 기준으로 삼는 여행자',
        decision: '공식 안내 기준 하카타역 하카타구치에서 도보 약 2분입니다. 이름이 비슷한 블라섬 후쿠오카는 반대편 치쿠시구치에 있으니 지점을 구분하세요.',
        caution: '예약 확인서의 영문 호텔명과 출구를 함께 저장하세요. 렌터카 이용자는 호텔 내 주차장이 아닌 제휴 주차장 조건을 확인해야 합니다.',
        official: { label: 'JR 큐슈 호텔 블라섬 하카타 센트럴 공식 교통안내', url: 'https://www.jrk-hotels.co.jp/ko/Hakatachuo/access/', checkedAt: '2026-09-01' },
      },
      {
        id: 'the-blossom-hakata-premier',
        name: '더 블라섬 하카타 프리미어',
        localName: 'THE BLOSSOM HAKATA Premier',
        area: '하카타역·구시다신사마에',
        image: { src: '/images/hotels/the-blossom-hakata-premier.jpg', alt: '더 블라섬 하카타 프리미어 프리미엄 대욕장 및 힐링 라운지' },
        hookBadge: '♨️ 호텔 내 무료 대욕장 · 캐널시티 도보 3분',
        hookHeadline: '여행 피로 싹 풀어주는 프리미엄 대욕장 & 사우나 무료! 캐널시티와 나카스 포장마차를 도보로 누비는 호텔',
        rating: '9.2 최고',
        reviewCount: '실제 이용후기 7,400+개',
        perks: ['호텔 4층 투숙객 전용 천연 온천풍 대욕장 & 사우나', '지하철 구시다신사마에역 도보 2분, 캐널시티 3분', '하카타 전통 공예 직물 모티브 럭셔리 모던 인테리어'],
        ctaSubtext: '실시간 특가 확인 · 객실 소진 전 확보',
        fit: '하카타역과 캐널시티·구시다신사 방면을 함께 걷고 싶은 여행자',
        decision: '공식 안내 기준 JR 하카타역에서는 도보 약 7분, 지하철 구시다신사마에역 5번 출구에서는 약 2분입니다. 일정의 주 이동수단으로 판단하세요.',
        caution: '하카타역 바로 앞 숙소로 생각하면 짐이 있을 때 체감거리가 달라질 수 있습니다. 엘리베이터 출구와 체크인 동선을 확인하세요.',
        official: { label: '더 블라섬 하카타 프리미어 공식 교통안내', url: 'https://www.jrk-hotels.co.jp/ko/Hakata_premier/access/', checkedAt: '2026-09-01' },
      },
      {
        id: 'hotel-monterey-fukuoka',
        name: '호텔 몬토레 후쿠오카',
        localName: 'Hotel Monterey Fukuoka',
        area: '와타나베도리·텐진 남부',
        image: { src: '/images/hotels/hotel-monterey-fukuoka.jpg', alt: '호텔 몬토레 후쿠오카 아르데코풍 감성 객실 및 도심 뷰' },
        hookBadge: '🛁 사우나 스파 완비 · 텐진 쇼핑 & 미식 도보권',
        hookHeadline: '텐진 백화점 도보권, 감성 넘치는 아르데코풍 인테리어와 스파 사우나까지 완비된 호텔',
        rating: '8.9 우수함',
        reviewCount: '실제 이용후기 6,100+개',
        perks: ['와타나베도리역 2분 · 야쿠인 카페거리 도보 5분', '호텔 3층 남녀 투숙객 전용 스파 사우나 라운지', '유럽풍 고급 부티크 객실 & 미라블 샤워헤드 전 객실 구비'],
        ctaSubtext: '실시간 특가 할인 · 일정 변경 무료 취소',
        fit: '텐진 쇼핑과 야쿠인 식당가를 함께 보고 지하철 나나쿠마선을 이용하려는 여행자',
        decision: '공식 안내 기준 와타나베도리역 2번 출구에서 도보 약 2분입니다. 텐진역이 아니라 와타나베도리역을 기준으로 동선을 계산하세요.',
        caution: '공항선에서 바로 연결되는 숙소로 오해하지 말고 하카타역 환승을 포함해 계산하세요. 텐진 중심까지의 실제 도보거리도 확인합니다.',
        official: { label: '호텔 몬토레 후쿠오카 공식 교통안내', url: 'https://www.hotelmonterey.co.jp/kr/fukuoka/access/', checkedAt: '2026-09-01' },
      },
      {
        id: 'kannawaen-beppu',
        name: '칸나와엔(유야산소 칸나와엔)',
        localName: 'Yuya Sanso Kannawaen',
        area: '벳푸 칸나와 온천가(하카타에서 특급 소닉 이용)',
        fit: '대욕장 대신 객실 안 온천을 쓰고 싶은 여행자, 생리 중이거나 타투가 있어 공용탕이 부담스러운 경우',
        decision: '안내 기준 전 객실에 원천 온천의 노천탕과 실내탕이 있고, 칸나와의 우미지옥 바로 옆에 있습니다. 공용 대욕장에 들어가지 않아도 온천을 즐길 수 있는지가 핵심입니다.',
        caution: '아고다 목록은 벳푸 숙소 리스트로 열리고 칸나와엔이 맨 위에 표시됩니다. 같은 이름의 다른 숙소와 헷갈리지 않게 주소(칸나와 345)와 객실 온천 포함 여부를 예약 전에 확인하세요.',
        official: { label: '칸나와엔 공식 사이트(영문)', url: 'http://www.kannawaen.jp/en', checkedAt: '2026-12-15' },
      },
    ],
    tickets: [
      {
        id: 'jr-kyushu-rail-pass-north',
        name: 'JR 큐슈 레일패스(북큐슈 3·5일)',
        category: '외국인 관광객 철도패스',
        fit: '하카타에서 벳푸·유후인·나가사키 등 북큐슈를 특급으로 왕복하는 여행자',
        decision: 'JR 큐슈 공식 안내 기준 북큐슈 패스는 특급 소닉을 탈 수 있고, 3일권 성인 15,000엔·5일권 17,000엔입니다. 하카타~벳푸 왕복 운임과 다른 이동을 합산해 패스가 이득인지 비교하세요.',
        caution: '단기체류 외국인용이며 여권 제시가 필요합니다. 온라인 구매 가격은 다를 수 있고, 지정석 이용 횟수 제한을 공식 안내에서 확인하세요.',
        official: { label: 'JR 큐슈 공식 레일패스 안내(영문)', url: 'https://www.jrkyushu.co.jp/english/railpass/railpass.html', checkedAt: '2026-12-15' },
      },
      {
        id: 'fukuoka-tourist-city-pass',
        name: 'FUKUOKA TOURIST CITY PASS',
        category: '외국인 관광객 교통패스',
        image: { src: '/images/tickets/fukuoka-tourist-city-pass.jpg', alt: '후쿠오카 나카스 나카강 변의 현대식 건물과 다리, 파란 하늘과 흰 구름' },
        fit: '하루 동안 버스·지하철·전철·페리를 여러 번 이용하고 참여 시설 혜택을 함께 쓸 단기체류 여행자',
        decision: '후쿠오카 시내형과 다자이후 포함형을 구분하고, 실제 이동 구간과 일반 운임을 합산해 비교합니다.',
        caution: '단기체류 외국인 자격과 여권·앱 제시 조건, 제외 노선을 구매 전에 확인하세요.',
        official: { label: '후쿠오카시 공식 관광패스', url: 'https://www.gofukuoka.jp/ko/citypass.html', checkedAt: '2026-09-01' },
      },
      {
        id: 'fukuoka-tower-observation-ticket',
        name: '후쿠오카 타워 전망 입장권',
        category: '전망대 입장권',
        image: { src: '/images/tickets/fukuoka-tower.jpg', alt: '해질녘 푸른 하늘 아래 조명이 켜진 후쿠오카 타워의 유리 외벽 전경' },
        fit: '모모치 해변·후쿠오카시박물관·PayPay 돔 방면 일정에 전망대를 더하려는 여행자',
        decision: '일반권·아동권·할인 대상과 온라인 사전권을 같은 날짜 조건으로 비교합니다. 돔 행사일에는 교통과 주차 혼잡도 함께 봅니다.',
        caution: '운영시간·최종 입장·휴관일은 바뀔 수 있습니다. 제휴권을 살 때 연령 기준과 사용기한을 확인하세요.',
        official: { label: '후쿠오카 타워 공식 요금·운영시간', url: 'https://www.fukuokatower.co.jp/charge/', checkedAt: '2026-09-01' },
      },
      {
        id: 'marine-world-uminonakamichi-ticket',
        name: '마린월드 우미노나카미치 입장권',
        category: '수족관 입장권',
        image: { src: '/images/tickets/marine-world.jpg', alt: '후쿠오카 마린월드 우미노나카미치의 푸른 조명 수조 속을 떠다니는 보름달물해파리 떼' },
        fit: '아이 동반 가족이 우미노나카미치 해변공원 방면에 반나절 이상 배정할 때',
        decision: '일반 입장권과 디지털 티켓·세트권을 구분하고, 하카타·텐진에서 왕복 교통시간까지 일정에 포함합니다.',
        caution: '계절별 운영시간과 쇼 시간, 휴관일이 달라질 수 있습니다. 입장권 이름뿐 아니라 사용 날짜와 교환 여부를 확인하세요.',
        official: { label: '마린월드 우미노나카미치 공식 안내', url: 'https://marine-world.jp/for-foreigners/ko/', checkedAt: '2026-09-01' },
      },
    ],
    deal: {
      title: 'FUKUOKA TOURIST CITY PASS',
      summary: '버스·지하철·전철·페리의 하루 이동을 묶고 일부 관광시설 혜택을 제공하는 공식 패스입니다.',
      conditions: '일본에 단기체류하는 해외 관광객 대상. 여권 제시 또는 지원 앱 조건을 결제 전 확인하세요.',
      status: '확인됨',
      source: { label: '후쿠오카시 공식 패스 안내', url: 'https://www.gofukuoka.jp/citypass.html', checkedAt: '2026-09-01' },
    },
    sources: [
      { label: 'FUKUOKA CITY 공식 관광가이드', url: 'https://www.gofukuoka.jp/', checkedAt: '2026-09-01' },
    ],
  },
  {
    slug: 'kyoto',
    name: '교토',
    localName: '京都',
    accent: '#7a5a8a',
    label: '사찰과 골목이 이어지는 전통 도시',
    image: {
      src: '/images/cities/kyoto-editorial.jpg',
      alt: '저녁 무렵 기온 거리에 불빛이 켜진 교토 골목 풍경',
      caption: '교토의 사찰과 전통 골목 분위기를 보여주는 편집 이미지',
    },
    moodImage: { src: '/images/hero/city-mood-kyoto.jpg', alt: '해 질 녘 교토 히가시야마 니넨자카 일대의 기와지붕 골목과 불 켜진 등롱' },
    intro: '간사이공항·오사카를 거쳐 들어오는 경우가 많아, 교토 숙소는 사찰 도보 동선과 오사카 왕복 이동을 함께 고려해야 합니다.',
    idealFor: ['사찰과 정원', '벚꽃·단풍 시즌', '기모노 산책', '오사카와 묶는 일정'],
    stay: '시내 사찰 중심이면 2박3일, 아라시야마·오하라를 더하면 3박4일이 편합니다.',
    airport: '간사이공항·주부공항에서 신칸센이나 특급열차로 교토역까지 이동한 뒤, 숙소 지역에 맞춰 버스·지하철로 환승합니다.',
    areas: [
      { name: '교토역 주변', fit: '신칸센·버스 환승과 늦은 도착에 유리', caution: '기온·아라시야마 등 관광 중심지까지는 버스·지하철 이동이 추가로 필요' },
      { name: '기온·히가시야마', fit: '사찰·전통거리 도보 관광 중심 일정', caution: '숙박가가 높고 벚꽃·단풍 시즌 예약 경쟁이 심함' },
      { name: '가와라마치·시조', fit: '번화가 쇼핑과 야간 식사', caution: '주요 사찰까지는 도보로는 다소 거리가 있음' },
    ],
    decisions: [
      { title: '시내 vs 아라시야마 숙소', answer: '사찰 도보 이동이 많으므로 하루 동선에서 가장 많이 갈 지역과 교토역까지의 이동시간을 함께 봅니다.' },
      { title: '벚꽃·단풍 시즌 예약', answer: '만개 예상 시기가 정해지는 즉시 숙소 가격이 뛰는 경향이 있어 일정이 정해지면 바로 예약합니다.' },
      { title: '버스 1일권 여부', answer: '노선이 겹치는 구간이 많아 실제 탈 횟수와 지하철 병행 여부로 요금을 비교합니다.' },
    ],
    landmarkSlugs: [],
    guideSlugs: ['kyoto-sakura-autumn-hotel-price-surge', 'kyoto-shrine-temple-dress-code', 'kyoto-summer-humidity-clothing'],
    hotels: [
      {
        id: 'hotel-granvia-kyoto',
        name: '호텔 그란비아 교토',
        localName: 'Hotel Granvia Kyoto',
        area: '교토역 중앙출구',
        image: { src: '/images/hotels/hotel-granvia-kyoto.jpg', alt: '해 질 녘 교토역 빌딩과 이어진 호텔 그란비아 교토 외관과 역 앞 광장' },
        hookBadge: 'JR 교토역 직결 · 간사이공항 하루카 약 75분',
        hookHeadline: '중앙개찰구를 나와 바로 오른쪽 에스컬레이터로 2층 로비까지 — 캐리어를 끌고 바깥 길을 걸을 일이 없는 교토 첫날·마지막 날 숙소',
        perks: ['JR 교토역 직결 (중앙개찰구 → 에스컬레이터 → 2층 로비)', '간사이공항에서 JR 특급 하루카로 약 75분, 교토역 하차', '숙박객 주차 1박 1대 2,000엔'],
        ctaSubtext: '벚꽃·단풍철 일정이면 무료취소 요금으로 먼저 잡아두기 · 제휴 링크도 가격 동일',
        fit: '간사이공항·오사카에서 열차로 들어와 교토역을 하루 동선의 기점으로 쓰는 여행자',
        decision: '공식 교통안내에 JR 교토역 직결로 표기된 호텔입니다. 캐리어를 끌고 역에서 바로 들어올 수 있어 도착일과 출발일의 이동 부담이 가장 적습니다.',
        caution: '기온·아라시야마 등 사찰 중심지까지는 버스나 지하철 환승이 추가됩니다. 하루에 몇 번 교토역으로 돌아오는 일정인지 먼저 계산하세요.',
        official: { label: '호텔 그란비아 교토 공식 교통안내(한국어)', url: 'https://www.granviakyoto.com/ko/access/', checkedAt: '2026-09-17' },
      },
      {
        id: 'daiwa-roynet-kyoto-hachijoguchi',
        name: '다이와 로이넷호텔 교토 하치조구치',
        localName: 'Daiwa Roynet Hotel Kyoto-Hachijoguchi',
        area: '교토역 하치조구치',
        image: { src: '/images/hotels/daiwa-roynet-kyoto-hachijoguchi.jpg', alt: '맑은 날 교토역 하치조구치 쪽 다이와 로이넷호텔 교토 하치조구치 외관 전경' },
        hookBadge: '교토역 하치조구치 · 신칸센 개찰구 쪽',
        hookHeadline: '신칸센 개찰구가 있는 교토역 남쪽 하치조구치 방면 — 신칸센으로 교토를 드나드는 일정이라면 역 안 이동이 짧아집니다',
        perks: ['교토역 남쪽 하치조구치 방면, 신칸센 개찰구 쪽 동선이 짧음', '교토역 주변에서 숙박비를 비교해 보려는 일정의 후보'],
        ctaSubtext: '무료취소 요금제부터 확인 · 제휴 링크도 가격 동일',
        fit: '신칸센으로 교토를 드나들거나, 교토역 주변에서 숙박비를 낮추려는 여행자',
        decision: '교토역 남쪽 하치조구치 방면이라 신칸센 개찰구 쪽 동선이 짧습니다. 중앙출구의 버스터미널과 상업시설을 자주 쓸 일정이라면 역을 남북으로 가로지르는 시간을 더해 비교하세요.',
        caution: '교토역은 중앙출구와 하치조구치의 동선이 완전히 다릅니다. 예약 전 공식 교통안내에서 어느 출구 기준인지 확인하세요.',
        official: { label: '다이와 로이넷호텔 교토 하치조구치 공식 교통안내', url: 'https://www.daiwaroynet.jp/kyoto-hachijoguchi/access/', checkedAt: '2026-09-17' },
      },
    ],
    tickets: [
      // 클룩 상품(2026-10-28 추가). 제휴 링크 확인 상태는 lib/affiliate-links.ts 주석 참고
      {
        id: 'kyoto-subway-bus-1day-pass',
        name: '교토 지하철·버스 1일권',
        category: '교통 패스',
        image: { src: '/images/tickets/kyoto-bus-pass.jpg', alt: '노을 지는 교토 시내 거리를 달리는 교토 시영버스와 정류장에서 기다리는 사람들' },
        fit: '하루에 버스·지하철을 3회 이상 타며 금각사·아라시야마·기요미즈데라처럼 떨어진 명소를 묶는 여행자',
        decision: '버스 전용 1일권은 공식 가이드에 더 이상 안내되지 않으므로 지하철·버스 통합 1일권으로 비교합니다. 클룩 바우처는 간사이공항 교환 조건이 붙을 수 있으니 교토역 현장 구매와 수령 장소를 먼저 맞춰보세요.',
        caution: '균일요금 구역 밖(오하라·다카오 방면 등)은 추가요금이 붙고, 교환 장소·연령 기준(12세 이상 성인)은 결제 전에 확인해야 합니다.',
        official: { label: '교토시 교통국 시버스·지하철 가이드(한국어)', url: 'https://www2.city.kyoto.lg.jp/kotsu/webguide/ko/', checkedAt: '2026-10-27' },
      },
      {
        id: 'kyoto-sagano-romantic-train-ticket',
        name: '사가노 도롯코(로맨틱 트레인) 열차표',
        category: '교통 패스',
        image: { src: '/images/tickets/sagano-train.jpg', alt: '교토 아라시야마 치쿠린 대나무 숲길을 걷는 기모노 차림의 관광객들과 햇살' },
        fit: '아라시야마 일정에 단풍·벚꽃 시즌 열차 좌석을 미리 확보하려는 여행자',
        decision: '클룩 상품은 교토역 수령 조건이므로 도착 동선과 맞는지 먼저 보고, 공식 예약 사이트의 같은 날짜·시간대·좌석 종류와 비교합니다. 단풍·벚꽃 성수기는 공식 예매가 먼저 마감되는 경우가 많습니다.',
        caution: '겨울철 운휴 여부와 운행 시간표는 공식 운행 안내에서 확인하세요. 지정 열차 시간 변경 가능 여부, 수령 장소 운영시간, 차량 종류를 결제 전에 확인해야 합니다.',
        official: { label: '사가노 관광철도 공식(한국어)', url: 'https://www.sagano-kanko.co.jp/kr', checkedAt: '2026-10-27' },
      },
      {
        id: 'kyoto-kansai-railway-pass',
        name: '간사이 레일웨이 패스 LITE(구 간사이 쓰루 패스) 2일·3일권',
        category: '교통 패스',
        image: { src: '/images/tickets/kansai-thru-pass.jpg', alt: '오사카 교외 선로에서 나란히 달리는 난카이 전철과 센보쿠 고속철도 열차' },
        fit: '오사카 숙소에서 교토·나라·고베를 사철과 지하철로 2~3일 오가며 JR 대신 한큐·게이한·긴테쓰 노선을 주로 탈 여행자',
        decision: 'JR·교토 시영지하철·버스가 제외되므로 실제 이동 구간의 일반 운임을 합산해 2일권·3일권 가격과 비교합니다. 2026년판은 디지털 패스라 연속 사용 조건을 결제 화면에서 다시 확인하세요.',
        caution: '특급 요금(긴테쓰 특급·난카이 라피트 등)은 별도이고, 일본 여권 소지자는 이용할 수 없습니다. 상품명이 바뀐 만큼 옛 블로그의 조건(비연속 사용 등)을 그대로 믿지 마세요.',
        official: { label: 'KANSAI RAILWAY PASS LITE 공식(스루토 간사이, 한국어)', url: 'https://www.surutto.com/kansai_rwpl/ko/', checkedAt: '2026-10-27' },
      },
    ],
    sources: [
      { label: '교토시 공식 여행 가이드', url: 'https://kyoto.travel/ko/', checkedAt: '2026-09-16' },
    ],
  },
  {
    slug: 'sapporo',
    name: '삿포로',
    localName: '札幌',
    accent: '#3f7ea6',
    label: '겨울 축제와 미식이 강한 홋카이도 관문',
    image: {
      src: '/images/cities/sapporo-editorial.jpg',
      alt: '눈 내리는 밤 삿포로 도심 거리를 걷는 사람들의 풍경',
      caption: '삿포로의 겨울밤 도심 분위기를 보여주는 편집 이미지',
    },
    moodImage: { src: '/images/hero/city-mood-sapporo.jpg', alt: '눈 쌓인 나뭇가지 사이로 보이는 삿포로 TV탑과 맑은 겨울 하늘' },
    intro: '신치토세공항에서 시내가 가깝고 눈축제·스키 시즌 수요가 몰려, 방문 시기에 따라 숙소 가격과 항공편 결항 가능성을 함께 봐야 하는 도시입니다.',
    idealFor: ['겨울 눈축제', '스키·온천', '해산물 미식', '홋카이도 근교 여행'],
    stay: '삿포로 시내는 2박3일, 오타루·니세코를 더하면 3박4일 이상이 안정적입니다.',
    airport: '신치토세공항에서 쾌속 에어포트 열차로 삿포로역까지 이동하며, 숙소가 스스키노 쪽이라면 환승 시간을 더합니다.',
    areas: [
      { name: '삿포로역 주변', fit: '신치토세공항 열차·근교 이동의 기준점', caution: '오도리·스스키노까지는 지하보도나 지하철 이용 필요' },
      { name: '오도리·스스키노', fit: '눈축제·번화가 야간 식사 중심 일정', caution: '겨울철 도로 결빙 시 도보 이동 주의' },
    ],
    decisions: [
      { title: '삿포로 vs 오타루 숙소', answer: '당일치기로 오타루를 오갈지, 숙박까지 포함할지에 따라 삿포로 숙소 위치의 우선순위가 달라집니다.' },
      { title: '겨울 렌터카 여부', answer: '스노우타이어 장착과 겨울철 운전 경험이 없다면 대중교통·투어 조합을 먼저 고려합니다.' },
      { title: '눈축제 시즌 항공편', answer: '폭설로 인한 결항 가능성을 감안해 도착·출발 일정에 여유를 둡니다.' },
    ],
    landmarkSlugs: [],
    guideSlugs: ['sapporo-snow-festival-hotel-booking-timing', 'sapporo-onsen-tattoo-hotel', 'sapporo-rental-car-winter-tire', 'sapporo-winter-clothing-temperature'],
    hotels: [
      {
        id: 'jr-tower-hotel-nikko-sapporo',
        name: 'JR 타워 호텔 닛코 삿포로',
        localName: 'JR Tower Hotel Nikko Sapporo',
        area: '삿포로역 직결 JR타워',
        image: { src: '/images/hotels/jr-tower-hotel-nikko-sapporo.jpg', alt: '라일락이 핀 삿포로역 남쪽 광장에서 올려다본 JR 타워 호텔 닛코 삿포로 고층 외관' },
        hookBadge: 'JR 삿포로역 직결 · 객실 23층 이상',
        hookHeadline: 'JR 삿포로역 직결 — 한겨울에도 눈길을 걷지 않고 체크인하고, 23~34층 객실에서 삿포로 시내를 내려다보는 호텔',
        perks: ['JR 삿포로역 동개찰·남쪽출구에서 도보 3분, 역 직결', '객실은 23~30층(모더레이트)·31~34층(이그제큐티브 플로어)', '체크인 15:00 · 체크아웃 11:00(이그제큐티브 12:00)'],
        ctaSubtext: '눈축제 주간은 무료취소 요금으로 먼저 잡아두기 · 제휴 링크도 가격 동일',
        fit: '신치토세공항에서 JR로 들어오고, 삿포로역을 기점으로 오타루·후라노 등 근교를 오가는 일정',
        decision: '공식 교통안내에 JR 삿포로역 직결로 표기되어 있습니다. 겨울에 눈길을 걷지 않고 체크인할 수 있다는 점이 다른 조건보다 크게 작용합니다.',
        caution: '스스키노 야간 일정이 중심이라면 지하철이나 도보 이동이 매일 추가됩니다. 밤 귀가 동선을 먼저 확인하세요.',
        official: { label: 'JR 타워 호텔 닛코 삿포로 공식 교통안내', url: 'https://www.jrhotels.co.jp/tower/access/', checkedAt: '2026-09-17' },
      },
      {
        id: 'cross-hotel-sapporo',
        name: '크로스 호텔 삿포로',
        localName: 'Cross Hotel Sapporo',
        area: '삿포로역~오도리 중간',
        image: { src: '/images/hotels/cross-hotel-sapporo.jpg', alt: '저녁 조명이 켜진 크로스 호텔 삿포로 정면 입구와 2층 레스토랑 창' },
        hookBadge: '삿포로역 도보 약 5분 · 대욕장·전망 라운지',
        hookHeadline: '낮에는 삿포로역, 밤에는 오도리·스스키노 — 그 사이에서 대욕장과 전망 라운지로 하루를 마무리하는 호텔',
        perks: ['삿포로역에서 도보 약 5분', '대욕장과 전망 라운지 보유', '조식 뷔페 7:00~10:00, 화양식 중심 약 60품'],
        ctaSubtext: '눈축제 주간은 무료취소 요금으로 먼저 잡아두기 · 제휴 링크도 가격 동일',
        fit: '삿포로역 접근과 오도리·스스키노 야간 일정을 둘 다 놓치고 싶지 않은 여행자',
        decision: '삿포로역과 오도리 사이에 있어 낮에는 역, 밤에는 번화가 방향으로 걸어가는 구조입니다. 한국어 공식 교통안내가 있어 출구와 보행 경로를 미리 확인하기 쉽습니다.',
        caution: '역 직결이 아니므로 한겨울에는 적설·빙판 구간이 생깁니다. 캐리어를 끌고 이동하는 날은 택시 이용도 함께 계산하세요.',
        official: { label: '크로스 호텔 삿포로 공식 교통안내(한국어)', url: 'https://www.crosshotel.com/sapporo/ko/access/', checkedAt: '2026-09-17' },
      },
    ],
    tickets: [
      // 클룩 상품(2026-10-28 추가). 제휴 링크 확인 상태는 lib/affiliate-links.ts 주석 참고
      {
        id: 'sapporo-jr-hokkaido-rail-pass',
        name: 'JR 홋카이도 레일패스 5일·7일·10일권',
        category: '교통 패스',
        image: { src: '/images/tickets/jr-hokkaido.jpg', alt: '눈 덮인 홋카이도 마을을 지나는 JR 홋카이도 녹색 띠 열차와 설경' },
        fit: '삿포로를 거점으로 하코다테·아사히카와·후라노·노보리베쓰 등 장거리 JR 구간을 5일 이상 여러 번 탈 여행자',
        decision: '공식 안내 기준 사전 구매가가 역 구매가보다 낮게 안내되므로 실제 탈 구간의 특급 운임을 합산해 5일·7일권과 비교합니다. 삿포로~오타루·비에이 정도만 오간다면 삿포로-후라노 에리어 패스가 더 맞을 수 있습니다.',
        caution: '클룩 바우처는 교환권이며 실물 패스로 바꿔야 탑승할 수 있습니다. 삿포로 지하철·노면전차는 포함되지 않고, 단기체류 외국인만 구매할 수 있습니다.',
        official: { label: 'JR홋카이도 공식 홋카이도 레일패스 안내(한국어)', url: 'https://www.jrhokkaido.co.jp/global/korean/ticket/railpass/index.html', checkedAt: '2026-10-27' },
      },
      {
        id: 'sapporo-furano-area-pass',
        name: 'JR 홋카이도 삿포로-후라노 에리어 패스 4일권',
        category: '교통 패스',
        image: { src: '/images/tickets/jr-hokkaido.jpg', alt: '눈 덮인 홋카이도 마을을 지나는 JR 홋카이도 녹색 띠 열차와 설경' },
        fit: '신치토세공항·삿포로·오타루·아사히카와·후라노·비에이를 4일 안에 JR로 오가는 여름 라벤더·겨울 설경 여행자',
        decision: '신치토세공항~삿포로 왕복과 아사히카와·후라노 왕복만 합쳐도 패스 값에 가까워지는지 공식 운임으로 계산합니다. 그 이상이면 패스, 삿포로 시내 위주면 IC카드가 낫습니다.',
        caution: '4일 연속 사용이며 하코다테·노보리베쓰 방면은 범위 밖입니다. 공항·JR역 교환소 운영시간과 여권 제시 조건을 확인하세요.',
        official: { label: 'JR홋카이도 공식 홋카이도 레일패스 안내(한국어)', url: 'https://www.jrhokkaido.co.jp/global/korean/ticket/railpass/index.html', checkedAt: '2026-10-27' },
      },
      {
        id: 'sapporo-otaru-shakotan-day-tour',
        name: '삿포로 출발 오타루·샤코탄(카무이곶) 1일 버스투어(한국어 가이드)',
        category: '당일투어',
        image: { src: '/images/tickets/otaru-tour.jpg', alt: '겨울 눈 쌓인 오타루 운하와 운하변 석조 창고, 산책로의 관광객들' },
        fit: '렌터카 없이 오타루 운하와 샤코탄 해안을 하루에 묶고, 한국어 가이드가 필요한 가족·부모님 동반 여행자',
        decision: '오타루만 간다면 JR 쾌속으로 자유여행이 더 싸고, 샤코탄·카무이곶까지 포함할 때 투어가 유리합니다. 집합 장소·시간과 호텔 위치를 먼저 맞춰보세요.',
        caution: '카무이곶은 10월 정기점검 기간과 겨울철에 닫히거나 코스가 바뀔 수 있습니다. 최소 출발 인원, 취소 마감, 식사 포함 여부를 결제 전에 확인하세요.',
        official: { label: '오타루관광협회 공식 사이트', url: 'https://otaru.gr.jp/', checkedAt: '2026-10-27' },
      },
      {
        id: 'sapporo-biei-day-tour',
        name: '삿포로 출발 비에이 버스투어(한국어 가이드)',
        category: '당일투어',
        // 맞는 실사 사진 없음 → 타이포 패널
        fit: '청의 호수·흰수염 폭포·패치워크 로드를 하루에 보되 겨울 운전이나 JR·버스 환승이 부담스러운 여행자',
        decision: '삿포로에서 비에이는 JR과 현지 버스를 갈아타야 해서 자유여행 소요시간이 깁니다. 왕복 교통비와 현지 이동 수단 비용을 더해 투어 요금과 비교하면 선택이 쉬워집니다.',
        caution: '라벤더(7월)·설경(1~2월) 성수기는 좌석이 먼저 마감되고, 폭설·도로 통제 시 코스가 바뀌거나 취소될 수 있습니다. 집합 시간 지각 시 환불 규정을 확인하세요.',
        official: { label: '비에이초 관광협회 공식(한국어)', url: 'https://www.biei-hokkaido.jp/ko/', checkedAt: '2026-10-27' },
      },
    ],
    sources: [
      { label: 'Welcome to Sapporo 공식 관광정보', url: 'https://www.sapporo.travel/', checkedAt: '2026-09-16' },
    ],
  },
  {
    slug: 'nagoya',
    name: '나고야',
    localName: '名古屋',
    accent: '#b08d2f',
    label: '간사이·간토를 잇는 신칸센 환승 도시',
    image: {
      src: '/images/cities/nagoya-editorial.jpg',
      alt: '해질 무렵 조명이 켜진 나고야성의 야경',
      caption: '나고야성의 저녁 분위기를 보여주는 편집 이미지',
    },
    moodImage: { src: '/images/hero/city-mood-nagoya.jpg', alt: '푸른 하늘 아래 금빛 샤치호코가 올려진 나고야성 천수각과 석벽, 벚꽃 나무' },
    intro: '신칸센 노선이 교차하는 위치라 도쿄·오사카 이동 중 하루를 끼워 넣거나, 이세·다카야마 방면 거점으로 삼기 좋은 도시입니다.',
    idealFor: ['신칸센 환승', '나고야성', '이세신궁 연계', '주부 근교 여행'],
    stay: '나고야만 보면 1박2일도 가능하지만, 이세·다카야마를 묶으면 2박3일 이상 잡습니다.',
    airport: '주부국제공항(센트레아)에서 메테츠 특급으로 나고야역까지 이동합니다.',
    areas: [
      { name: '나고야역 주변', fit: '신칸센 환승과 이세·다카야마 당일치기 기준점', caution: '나고야성 등 주요 관광지는 지하철 환승이 필요' },
      { name: '사카에', fit: '쇼핑·번화가 야간 일정', caution: '나고야역까지 이동시간을 별도로 계산해야 함' },
    ],
    decisions: [
      { title: '나고야 체류 vs 경유', answer: '간사이·간토 이동 중 하루만 들를지, 이세·다카야마까지 묶어 며칠 머물지로 숙소 위치가 달라집니다.' },
      { title: '나고야성 관람 시점', answer: '입장료와 특별 관람 일정이 바뀔 수 있어 방문 전 공식 안내를 다시 확인합니다.' },
      { title: '이세신궁 이동수단', answer: '특급과 일반열차의 시간·요금 차이를 실제 일정에 대입해 비교합니다.' },
    ],
    landmarkSlugs: [],
    guideSlugs: ['nagoya-castle-admission-fee-2026-increase', 'nagoya-ise-kintetsu-limited-express-fare', 'nagoya-typhoon-season-risk'],
    hotels: [
      {
        id: 'nagoya-marriott-associa',
        name: '나고야 매리어트 어소시아 호텔',
        localName: 'Nagoya Marriott Associa Hotel',
        area: '나고야역 직결',
        image: { src: '/images/hotels/nagoya-marriott-associa.jpg', alt: '푸른 하늘 아래 나고야역 JR 센트럴 타워즈에 자리한 나고야 매리어트 어소시아 호텔 외관' },
        hookBadge: 'JR 나고야역 바로 위 · 체크아웃 12:00',
        hookHeadline: 'JR 나고야역 바로 위, 프런트는 JR 센트럴타워즈 15층 — 신칸센에서 내려 셔틀 엘리베이터로 곧장 올라가는 호텔',
        perks: ['JR 나고야역 직결, 호텔이 나고야역 바로 위', '프런트 15층 (1층·2층에서 셔틀 엘리베이터)', '체크인 15:00 · 체크아웃 12:00'],
        ctaSubtext: '무료취소 요금제부터 확인 · 제휴 링크도 가격 동일',
        fit: '신칸센으로 들어와 나고야를 도쿄·오사카 일정 사이에 끼워 넣는 여행자',
        decision: '공식 교통안내에 JR 나고야역 직결이며 호텔이 나고야역 바로 위에 있다고 표기되어 있습니다. 체류가 짧을수록 역 직결의 이점이 커집니다.',
        caution: '사카에 쪽 쇼핑·야간 일정이 중심이면 지하철 이동이 매일 추가됩니다. 지브리파크·나고야성 등 목적지별 출발역을 먼저 정리하세요.',
        official: { label: '나고야 매리어트 어소시아 호텔 공식 교통안내', url: 'https://www.associa.com/nma/access/', checkedAt: '2026-09-17' },
      },
      {
        id: 'dormy-inn-premium-nagoya-sakae',
        name: '도미인 프리미엄 나고야 사카에',
        localName: 'Dormy Inn Premium Nagoya Sakae',
        area: '사카에',
        image: { src: '/images/hotels/dormy-inn-premium-nagoya-sakae.jpg', alt: '도미인 프리미엄 나고야 사카에 천연온천 노천탕, 대나무 정원과 석조 욕조' },
        hookBadge: '천연온천 대욕장 · 사카에역 도보 약 8분',
        hookHeadline: '기후현 이케다사쿠라온천의 물을 매일 실어 오는 천연온천 대욕장과 사우나 — 사카에 번화가에서 하루를 끝내는 체류형 숙소',
        perks: ['2층 남녀별 천연온천 대욕장(니시키샤치노유)', '고온 드라이사우나·냉탕·외기욕', '조식은 화양 뷔페 + 히쓰마부시 등 나고야 일품요리'],
        ctaSubtext: '무료취소 요금제부터 확인 · 제휴 링크도 가격 동일',
        fit: '사카에 번화가를 중심으로 움직이고 대욕장이 있는 숙소를 찾는 여행자',
        decision: '공식 안내 기준 지하철 사카에역에서 도보 약 5분입니다. 나고야역 직결 호텔보다 요금대가 낮고 대욕장이 있어 체류형 일정에 맞습니다.',
        caution: '나고야역까지는 지하철 이동이 필요합니다. 신칸센 도착·출발 시간대에 캐리어를 들고 환승할 수 있는 일정인지 확인하세요.',
        official: { label: '도미인 프리미엄 나고야 사카에 공식 안내', url: 'https://www.hotespa.net/hotels/nagoyasakae/', checkedAt: '2026-09-17' },
      },
    ],
    tickets: [
      // 클룩 상품(2026-10-28 추가). 제휴 링크 확인 상태는 lib/affiliate-links.ts 주석 참고
      {
        id: 'nagoya-ghibli-park-ticket',
        name: '지브리파크 입장권(대산책권 스탠다드·프리미엄)',
        category: '입장권',
        // 맞는 실사 사진 없음 → 타이포 패널
        fit: '나고야·아이치 일정에 지브리 대창고를 넣고, 하울의 성 등 건물 내부까지 볼지에 따라 스탠다드·프리미엄을 고를 여행자',
        decision: '공식 판매는 매월 10일 14시(일본시간)에 두 달 뒤 날짜가 열리고 현장 판매는 없습니다(2026-10-27 공식 확인). 공식 예매가 매진된 날짜라면 클룩의 같은 날짜·같은 권종 재고를 바로 확인하는 것이 손해를 줄입니다.',
        caution: '대창고는 입장 시간이 지정되고, 스탠다드권은 건물 내부(하울의 성 등)에 들어갈 수 없습니다. 입장 시 여권 확인이 있을 수 있고 권종별 입장 구역이 다르니 결제 전 구역 목록을 확인하세요.',
        official: { label: '지브리파크 공식 티켓 종류·요금', url: 'https://ghibli-park.jp/ticket/', checkedAt: '2026-10-27' },
      },
      {
        id: 'nagoya-takayama-shirakawago-day-tour',
        name: '나고야 출발 히다 다카야마·시라카와고 당일투어',
        category: '당일투어',
        image: { src: '/images/tickets/takayama-shirakawago.jpg', alt: '오기마치 전망대에서 내려다본 눈 덮인 시라카와고 갓쇼즈쿠리 마을과 산' },
        fit: '나고야 1박을 끼고 시라카와고 합장촌과 다카야마 옛 거리를 렌터카·고속버스 예약 없이 하루에 보려는 여행자',
        decision: '자유여행은 나고야~다카야마~시라카와고 고속버스를 좌석 예약해야 하고 환승 대기가 깁니다. 버스 왕복 운임과 시간을 투어 요금과 비교하고, 히다규 점심 옵션 포함 여부는 결제 화면에서 고릅니다.',
        caution: '겨울 폭설로 도로가 막히면 시라카와고 대신 다른 마을로 바뀔 수 있습니다. 라이트업 시즌(1~2월)은 별도 상품이고 일반 투어로는 점등을 볼 수 없습니다.',
        official: { label: '시라카와고 관광협회 공식 사이트', url: 'https://shirakawa-go.gr.jp/', checkedAt: '2026-10-27' },
      },
      {
        id: 'nagoya-meitetsu-centrair-train-ticket',
        name: '메이테츠 센트레아 공항↔나고야 열차표(편도·왕복)',
        category: '교통 패스',
        // 맞는 실사 사진 없음 → 타이포 패널
        fit: '센트레아 도착 후 나고야역·가나야마로 바로 가는 여행자, 특히 짐이 많아 지정석(뮤스카이)이 필요한 경우',
        decision: '클룩 상품이 일반 승차권만인지 뮤스카이 특별차량권(μ티켓)까지 포함인지 먼저 구분합니다. 공식 안내상 뮤스카이·특급 특별차는 승차권 외 μ티켓이 따로 필요하므로, 포함 범위가 같을 때만 요금을 비교하세요.',
        caution: '일본 여권 소지자는 구매할 수 없고, QR 승차 방식이면 역 개찰 방법과 이용 가능 열차 종류(뮤스카이 vs 일반 특급)를 결제 전 확인해야 합니다.',
        official: { label: '메이테츠 공식 공항 액세스 안내(한국어)', url: 'https://www.meitetsu.co.jp/kor/airport-access/index.html', checkedAt: '2026-10-27' },
      },
    ],
    sources: [
      { label: 'Visit Nagoya 공식 관광 가이드', url: 'https://www.nagoya-info.jp/ko/', checkedAt: '2026-09-16' },
    ],
  },
  {
    slug: 'okinawa',
    name: '오키나와',
    localName: '沖縄',
    accent: '#1f9a8f',
    label: '국내선 감각의 아열대 섬 여행지',
    image: {
      src: '/images/cities/okinawa-editorial.jpg',
      alt: '맑은 날 게라마 하나리섬 주변의 푸른 바다 풍경',
      caption: '오키나와 게라마 제도의 바다색을 보여주는 편집 이미지',
    },
    moodImage: { src: '/images/hero/city-mood-okinawa.jpg', alt: '오키나와 고우리대교와 에메랄드빛 바다, 바위섬, 하얀 모래 해변' },
    intro: '나하 시내와 북부·이도 지역의 이동 방식이 크게 달라, 렌터카 여부부터 정하면 숙소와 일정을 짜기 쉬운 곳입니다.',
    idealFor: ['해변 휴양', '스노클링·다이빙', '가족 여행', '아열대 기후'],
    stay: '본섬 중심 2박3일, 북부나 이시가키 등 이도를 더하면 3박4일 이상이 필요합니다.',
    airport: '나하공항에서 유이레일로 시내 이동이 편리하며, 북부 숙소는 리무진버스나 렌터카를 함께 고려합니다.',
    areas: [
      { name: '나하 시내(고쿠사이도리)', fit: '유이레일·버스 위주의 짧은 일정', caution: '북부 명소까지는 왕복 이동시간이 김' },
      { name: '중부·북부 리조트 지역', fit: '해변 휴양과 렌터카 중심 일정', caution: '대중교통이 드물어 렌터카 없이는 이동이 제한적' },
    ],
    decisions: [
      { title: '렌터카 여부', answer: '나하 시내 중심이면 대중교통으로 충분하지만, 북부·이도 방문이 많다면 렌터카를 우선 고려합니다.' },
      { title: '태풍 시즌 일정', answer: '7~9월 방문이라면 항공편·페리 결항 가능성을 감안해 예비일을 둡니다.' },
      { title: '본섬 vs 이도 숙소', answer: '이동시간과 페리·항공 스케줄을 먼저 확인한 뒤 숙박 일수를 나눕니다.' },
    ],
    landmarkSlugs: [],
    guideSlugs: ['okinawa-without-rental-car', 'churaumi-aquarium-admission-fee', 'naha-airport-yui-rail-fare', 'okinawa-typhoon-season-timing'],
    hotels: [
      {
        id: 'naha-tokyu-rei-hotel',
        name: '나하 도큐 REI 호텔',
        localName: 'Naha Tokyu REI Hotel',
        area: '아사히바시·나하버스터미널',
        image: { src: '/images/hotels/naha-tokyu-rei-hotel.jpg', alt: '해 질 녘 객실 조명이 켜진 나하 도큐 REI 호텔 외관과 옥상 간판' },
        hookBadge: '2026년 9월 30일 영업 종료',
        hookHeadline: '공식 공지 기준 2026년 9월 30일 체크아웃·조식을 끝으로 영업을 종료했습니다. 이 호텔은 예약 링크를 달지 않습니다.',
        fit: '나하공항에서 유이레일로 들어오고, 버스로 남부·중부를 오가는 일정',
        decision: '유이레일 아사히바시역과 나하버스터미널 권역이라 공항 이동과 시외버스 출발을 한곳에서 해결할 수 있습니다. 한국어 공식 교통안내가 제공됩니다.',
        caution: '고쿠사이도리 밤 일정이 중심이면 매일 이동이 붙습니다. 공식 교통안내에서 아사히바시역 출구 기준 실제 보행 경로를 확인하세요.',
        official: { label: '나하 도큐 REI 호텔 공식 교통안내(한국어)', url: 'https://www.tokyuhotels.co.jp/ko/naha-r/access/index.html', checkedAt: '2026-09-17' },
      },
      {
        id: 'hotel-ocean-naha-kokusaidori',
        name: '호텔 오션 나하 고쿠사이도리',
        localName: 'Hotel Ocean Naha Kokusaidori',
        area: '고쿠사이도리·마키시',
        image: { src: '/images/hotels/hotel-ocean-naha-kokusaidori.jpg', alt: '호텔 오션 나하 고쿠사이도리 다다미 패밀리룸, 넓은 다다미 위에 이불 4채와 낮은 좌탁' },
        hookBadge: '유이레일 마키시역 도보 3분 · 고쿠사이도리',
        hookHeadline: '나하공항역에서 유이레일 약 16분, 마키시역에서 걸어서 3분 — 렌터카 없이 고쿠사이도리 쇼핑·저녁을 걸어서 해결하는 숙소',
        perks: ['유이레일 마키시역 도보 3분 (나하공항역에서 약 16분)', '오키나와 요리 중심 조식 뷔페 · 숙박객 전용 키즈풀', '주차 1박 1,500엔 (예약 불가·선착순, 높이 160cm·폭 170cm 이내)'],
        ctaSubtext: '무료취소 요금제부터 확인 · 제휴 링크도 가격 동일',
        fit: '고쿠사이도리 쇼핑과 저녁 식사를 걸어서 해결하려는 여행자',
        decision: '고쿠사이도리 변에 있어 마키시 방면 유이레일역과 상점가 접근이 짧습니다. 렌터카 없이 나하 시내 위주로 도는 일정에 맞습니다.',
        caution: '렌터카를 쓸 계획이면 주차 가능 여부와 요금을 예약 전에 따로 확인해야 합니다. 번화가라 객실 위치에 따라 밤 소음 차이가 있습니다.',
        official: { label: '호텔 오션 나하 고쿠사이도리 공식 사이트', url: 'https://www.hotelocean.jp/', checkedAt: '2026-09-17' },
      },
    ],
    tickets: [
      // 클룩 상품(2026-10-28 추가). 제휴 링크 확인 상태는 lib/affiliate-links.ts 주석 참고
      {
        id: 'okinawa-churaumi-aquarium-ticket',
        name: '오키나와 추라우미 수족관 입장권',
        category: '입장권',
        image: { src: '/images/tickets/churaumi.jpg', alt: '오키나와 추라우미 수족관 구로시오 대수조에서 헤엄치는 고래상어 두 마리와 관람객 실루엣' },
        fit: '렌터카로 북부(모토부)까지 가는 가족 여행자, 현장 매표 줄과 현금 결제를 피하고 싶은 경우',
        decision: '공식 입장료와 클룩 QR 입장권을 같은 연령 구분으로 비교합니다. 공식에 오후 시간대 요금이 따로 있으니 늦게 입장할 계획이면 그 시간대에 맞는 권종인지 확인하세요.',
        caution: '입장권만으로는 교통이 해결되지 않습니다(나하에서 차로 약 2시간). 유효기간·활성화 방식과 휴관일을 결제 전에 확인하세요.',
        official: { label: '오키나와 추라우미 수족관 공식(한국어)', url: 'https://churaumi.okinawa/kr/', checkedAt: '2026-10-27' },
      },
      {
        id: 'okinawa-yui-rail-1day-pass',
        name: '유이레일(오키나와 모노레일) 1일 디지털 패스',
        category: '교통 패스',
        image: { src: '/images/tickets/yui-rail.jpg', alt: '파란 하늘 아래 오키나와 나하 유이레일 모노레일 고가 궤도' },
        fit: '나하공항~슈리성~오모로마치를 모노레일로 하루 3회 이상 오가는 뚜벅이 여행자, 렌터카 없는 첫날·마지막날',
        decision: '공식 1일권과 클룩 디지털 패스는 유효시간 계산 방식이 다를 수 있습니다(클룩은 사용일 23:59까지 안내). 실제 타는 횟수와 시간대로 일반 운임 합계와 비교하세요.',
        caution: '6~11세 아동권은 클룩에서 팔지 않고 현장 구매 안내가 있었습니다. 활성화 링크로 날짜를 고른 뒤 개찰구에서 바우처를 제시하는 방식이므로 휴대폰 배터리·데이터를 확보하세요.',
        official: { label: '유이레일 공식(한국어)', url: 'https://www.yui-rail.co.jp/kr/', checkedAt: '2026-10-27' },
      },
      {
        id: 'okinawa-north-bus-tour-churaumi',
        name: '오키나와 북부 1일 버스투어 + 추라우미 수족관 입장권(한국어 가이드)',
        category: '당일투어',
        image: { src: '/images/tickets/churaumi.jpg', alt: '오키나와 추라우미 수족관 구로시오 대수조에서 헤엄치는 고래상어 두 마리와 관람객 실루엣' },
        fit: '렌터카 없이 추라우미·만자모·고우리섬·아메리칸빌리지를 하루에 묶으려는 여행자',
        decision: '렌터카를 빌릴 계획이면 입장권만 따로 사는 게 낫고, 렌터카 없는 일정이면 나하↔북부 왕복 고속버스 요금과 시간을 투어 요금과 비교합니다. 입장권 포함 상품이라 수족관 티켓을 중복 구매하지 마세요.',
        caution: '집합 장소가 나하 시내 지정 호텔·역으로 한정될 수 있고, 코스는 계절·교통 상황에 따라 바뀝니다. 수족관 체류 시간이 짧게 잡힐 수 있으니 일정표의 체류 시간을 확인하세요.',
        official: { label: '오키나와 추라우미 수족관 공식(한국어)', url: 'https://churaumi.okinawa/kr/', checkedAt: '2026-10-27' },
      },
    ],
    sources: [
      { label: '오키나와 관광 컨벤션 뷰로 공식 정보', url: 'https://www.ocvb.or.jp/foreign/ko', checkedAt: '2026-09-16' },
    ],
  },
  {
    slug: 'hiroshima',
    name: '히로시마',
    localName: '広島',
    accent: '#a8503f',
    label: '평화기념공원과 미야지마를 잇는 도시',
    image: {
      src: '/images/cities/hiroshima-editorial.jpg',
      alt: '바다 위에 서 있는 이쓰쿠시마 신사 붉은 도리이 풍경',
      caption: '미야지마 이쓰쿠시마 신사의 도리이를 보여주는 편집 이미지',
    },
    moodImage: { src: '/images/hero/city-mood-hiroshima.jpg', alt: '황금빛 일몰에 물든 미야지마 이쓰쿠시마 신사의 바다 위 대 도리이와 산 능선' },
    intro: '신칸센 히로시마역을 기준으로 시내 노면전차와 미야지마행 페리 환승을 함께 계획하면 하루 동선이 편해지는 도시입니다.',
    idealFor: ['평화기념공원', '미야지마 당일치기', '역사 학습 여행', '오코노미야키'],
    stay: '히로시마·미야지마만 보면 1박2일, 근교를 더하면 2박3일이 여유롭습니다.',
    airport: '히로시마공항 리무진버스 또는 신칸센 히로시마역을 기준으로 시내·미야지마 이동을 계획합니다.',
    areas: [
      { name: '히로시마역 주변', fit: '신칸센 환승과 노면전차 이동의 기준점', caution: '평화기념공원까지 노면전차로 환승이 필요' },
      { name: '미야지마구치·미야지마', fit: '당일치기 신사·로프웨이 일정', caution: '페리 막차 시간을 미리 확인해야 함' },
    ],
    decisions: [
      { title: '히로시마 시내 vs 미야지마 숙박', answer: '당일치기로 충분한지, 미야지마 숙박으로 야간 신사 풍경까지 볼지 정합니다.' },
      { title: '미야지마 페리 막차', answer: '숙소가 미야지마 밖이라면 막차 시간을 놓치지 않도록 일정을 역산합니다.' },
      { title: '평화기념공원 관람 시간', answer: '계절별 개관시간이 다르므로 방문 전 공식 시간표를 다시 확인합니다.' },
    ],
    landmarkSlugs: [],
    guideSlugs: ['hiroshima-peace-memorial-museum-fee-hours', 'miyajima-ferry-shrine-admission-cost', 'hiroden-miyajima-ferry-one-day-pass'],
    hotels: [
      {
        id: 'hotel-granvia-hiroshima',
        name: '호텔 그란비아 히로시마',
        localName: 'Hotel Granvia Hiroshima',
        area: '히로시마역 신칸센구치',
        image: { src: '/images/hotels/hotel-granvia-hiroshima.jpg', alt: '맑은 날 히로시마역 신칸센 출구 쪽에서 본 호텔 그란비아 히로시마 외관' },
        hookBadge: 'JR 히로시마역 직결 · 공항버스 승차장 도보 약 2분',
        hookHeadline: '신칸센 개찰을 나와 그대로 호텔 2층 입구로 — 비 오는 날에도 젖지 않고, 공항 리무진 승차장까지 현관에서 도보 약 2분',
        perks: ['JR 히로시마역 직결 (신칸센 개찰 → 호텔 2층 입구)', '공항 리무진버스 승차장(신칸센구치) 현관에서 도보 약 2분', '히로시마공항에서 리무진버스 약 50분'],
        ctaSubtext: '무료취소 요금제부터 확인 · 제휴 링크도 가격 동일',
        fit: '신칸센이나 히로시마공항 리무진버스로 들어와 평화기념공원과 미야지마를 하루씩 도는 일정',
        decision: '공식 교통안내에 JR 히로시마역 직결로 표기되어 있고, 히로시마공항 리무진버스 승차장(히로시마역 신칸센구치)이 호텔 현관에서 도보 약 2분이라고 안내합니다. 공항버스 약 50분 구간을 쓴다면 이 동선이 가장 짧습니다.',
        caution: '평화기념공원과 시내 번화가는 노면전차나 버스로 이동해야 합니다. 미야지마행 JR 산요본선 출발 시각과 묶어 일정을 짜세요.',
        official: { label: '호텔 그란비아 히로시마 공식 교통안내', url: 'https://www.hgh.co.jp/access/', checkedAt: '2026-09-17' },
      },
      {
        id: 'hiroshima-washington-hotel',
        name: '히로시마 워싱턴 호텔',
        localName: 'Hiroshima Washington Hotel',
        area: '하치초보리·번화가',
        image: { src: '/images/hotels/hiroshima-washington-hotel.jpg', alt: '맑은 날 히로시마 신텐치 교차로에서 올려다본 히로시마 워싱턴 호텔 외관' },
        hookBadge: '노면전차 핫초보리 도보 3분 · 시내 번화가',
        hookHeadline: '히로시마역에서 노면전차로 약 10분, 핫초보리 정류장에서 걸어서 3분 — 시내 번화가 한가운데서 평화기념공원 방면으로 움직이는 숙소',
        perks: ['노면전차 핫초보리 정류장 도보 3분', 'JR 히로시마역에서 노면전차 약 10분 · 차로 약 5분', '히로시마 버스센터 도보 약 10분'],
        ctaSubtext: '무료취소 요금제부터 확인 · 제휴 링크도 가격 동일',
        fit: '평화기념공원과 시내 번화가를 걸어서 묶고 숙박비를 낮추려는 여행자',
        decision: '하치초보리 노면전차 정류장 권역이라 평화기념공원 방면 접근이 짧습니다. 히로시마역 직결 호텔보다 요금대가 낮은 대신 역까지 전차·버스 이동이 붙습니다.',
        caution: '신칸센 도착·출발 시각이 이르거나 늦으면 역까지 이동시간을 따로 잡아야 합니다. 공식 교통안내에서 정류장 기준 보행 경로를 확인하세요.',
        official: { label: '히로시마 워싱턴 호텔 공식 교통안내', url: 'https://washingtonhotel.co.jp/hiroshima/access/', checkedAt: '2026-09-17' },
      },
    ],
    tickets: [
      // 클룩 상품(2026-10-28 추가). 제휴 링크 확인 상태는 lib/affiliate-links.ts 주석 참고
      {
        id: 'hiroshima-miyajima-day-bus-tour',
        name: '히로시마·미야지마 1일 버스투어(점심 포함, 히로시마 출발)',
        category: '당일투어',
        image: { src: '/images/tickets/miyajima-tour.jpg', alt: '썰물 때 미야지마 이쓰쿠시마 신사의 붉은 오토리이와 갯벌을 걷는 관광객, 파란 하늘' },
        fit: '오사카·후쿠오카에서 신칸센으로 당일치기하거나 히로시마 1박 중 원폭돔·평화기념공원·이쓰쿠시마 신사를 한 번에 돌 여행자',
        decision: '히로시마역에서 미야지마는 JR+페리로 자유여행이 쉽고 JR 패스로 페리까지 탈 수 있습니다. 패스가 있으면 자유여행, 없고 하루에 두 세계유산을 가이드와 효율적으로 돌고 싶으면 투어가 맞습니다.',
        caution: '오사카·교토 출발 옵션은 신칸센 표가 포함인지 별도인지 상품마다 다릅니다. 이쓰쿠시마 신사 오토리이는 조수 시간에 따라 바다 위·갯벌 풍경이 달라지므로 투어 시간대를 확인하세요.',
        official: { label: '히로시마 공식 관광사이트 Dive!(한국어)', url: 'https://dive-hiroshima.com/kr/', checkedAt: '2026-10-27' },
      },
      {
        id: 'hiroshima-yamaguchi-area-pass',
        name: 'JR 히로시마·야마구치 에리어 패스 5일권',
        category: '교통 패스',
        image: { src: '/images/tickets/jr-west-pass.jpg', alt: '히로시마 시내 정류장에 정차한 히로시마역행 녹색·크림색 노면전차' },
        fit: '히로시마를 거점으로 미야지마·이와쿠니·오노미치·하기·시모노세키를 5일 안에 JR로 도는 여행자',
        decision: '오사카 쪽에서 신칸센으로 들어오는 구간(신오사카⇔미하라)은 이 패스에 포함되지 않습니다(공식 안내). 하카타 방향 이동이 많으면 이 패스, 오사카↔히로시마 왕복이 핵심이면 세토우치 패스와 비교하세요.',
        caution: '5일 연속 사용, 여권 제시 교환, 같은 기간 1인 1매 제한이 공식 조건입니다. 클룩 바우처는 교환권이므로 역 창구·발권기 교환 절차를 확인하세요.',
        official: { label: 'JR서일본 공식 히로시마·야마구치 패스 안내(한국어)', url: 'https://www.westjr.co.jp/travel-information/kr/tickets-passes/jrwest-rail-pass/hiroshima_yamaguchi/', checkedAt: '2026-10-27' },
      },
      {
        id: 'hiroshima-setouchi-area-pass',
        name: 'JR 세토우치 에리어 패스 7일권',
        category: '교통 패스',
        image: { src: '/images/tickets/jr-west-pass.jpg', alt: '히로시마 시내 정류장에 정차한 히로시마역행 녹색·크림색 노면전차' },
        fit: '오사카에서 히로시마·오카야마·다카마쓰를 거쳐 후쿠오카까지 7일 안에 신칸센으로 횡단하는 여행자',
        decision: '신오사카⇔하카타 산요 신칸센이 포함되므로 오사카↔히로시마 왕복만 해도 패스 값에 가까운지 공식 운임으로 계산합니다. 히로시마 주변만 돈다면 히로시마·야마구치 패스가 더 싸게 끝납니다.',
        caution: '도카이도 신칸센(교토·나고야 방면)과 규슈 신칸센은 제외입니다. 일부 특급은 특급권이 별도이고, 7일 연속 사용 조건입니다.',
        official: { label: 'JR서일본 공식 세토우치 패스 안내(한국어)', url: 'https://www.westjr.co.jp/travel-information/kr/tickets-passes/other/setouchi/', checkedAt: '2026-10-27' },
      },
    ],
    sources: [
      { label: '히로시마 공식 관광사이트 Dive!', url: 'https://dive-hiroshima.com/', checkedAt: '2026-09-16' },
    ],
  },
];

/**
 * 특정 도시에 묶이지 않는 전국 공통 입장권·패스(eSIM, JR 패스, 공항 열차, 도쿄 서브웨이 티켓 등).
 * getTicket 은 이 목록도 찾고, citySlug 'japan' · cityName '일본 전역'으로 돌려준다.
 */
export const universalTickets: TicketPick[] = [
  {
    id: 'shinkansen-tokyo-shin-osaka',
    name: '도카이도 신칸센 도쿄→신오사카 승차권',
    category: '신칸센 승차권',
    fit: '연말연시나 주말에 도쿄와 오사카 사이를 신칸센으로 이동하며 좌석을 미리 잡아 두려는 여행자',
    decision: '도쿄역 출발 신오사카역 도착 열차의 시간표와 요금을 날짜별로 보고 예약합니다. 연말연시 노조미 전석 지정석 기간에는 지정석부터 확보하세요.',
    caution: '반대 방향(신오사카→도쿄)은 별도 상품입니다. 수령 방법과 변경·취소 조건을 예약 전에 확인하세요.',
    official: { label: 'JR 도카이 공식 노조미 안내', url: 'https://railway.jr-central.co.jp/nozomi/', checkedAt: '2026-12-15' },
  },
  {
    id: 'japan-esim-klook',
    name: '일본 eSIM(유심사, 세시간전 할인 링크)',
    category: '통신',
    image: { src: '/images/tickets/japan-esim.jpg', alt: '해질녘 도쿄 타워와 야경을 스마트폰으로 촬영하는 손' },
    fit: '유심 교체 없이 공항 도착 직후 바로 데이터를 쓰려는 eSIM 지원 단말 사용자, 포켓와이파이 반납이 번거로운 여행자',
    decision: '일수·용량(일 N GB vs 총량 vs 무제한)이 여행 패턴과 맞는지 먼저 고르고, 통신사 로밍 요금과 비교합니다. 무제한 플랜도 하루 상한 이후 속도제한 안내가 있으니 핫스팟 공유가 많다면 용량형이 나을 수 있습니다.',
    caution: '데이터 전용이라 전화·문자는 안 되고, eSIM 미지원·캐리어락 단말은 쓸 수 없습니다. 설치 기한(수령 후 29일 안내)과 활성화 시점(일본 현지망 접속 시)을 지키지 않으면 환불이 어려울 수 있습니다.',
    official: { label: '유심사 공식 사이트(판매처 안내)', url: 'https://www.usimsa.com/', checkedAt: '2026-12-10' },
  },
  {
    id: 'japan-jr-pass-7day',
    name: 'JR 패스 전국 7일권(보통차)',
    category: '교통 패스',
    image: { src: '/images/tickets/jr-pass.jpg', alt: '역 플랫폼에 진입하는 흰색 N700계 신칸센 열차' },
    fit: '7일 안에 도쿄↔오사카 왕복 이상으로 신칸센을 여러 번 타거나, 도쿄→교토→히로시마→후쿠오카처럼 장거리로 이동하는 여행자',
    decision: '2023년 가격 개정 이후 도쿄↔오사카 단순 왕복만으로는 본전이 안 나오는 경우가 많습니다. 실제 탈 구간의 신칸센 운임을 공식 운임표로 합산해 7일권과 비교하고, 한 지역만 돈다면 지역 패스가 보통 더 쌉니다.',
    caution: '노조미·미즈호는 탈 수 없고(별도 요금 티켓 필요), 클룩 바우처는 교환권이라 일본 도착 후 JR 창구에서 여권과 함께 실물 패스로 바꿔야 합니다. 교환 기한(구매 후 90일) 안에 입국하는지 확인하세요.',
    official: { label: 'JAPAN RAIL PASS 공식(한국어)', url: 'https://japanrailpass.net/kr/', checkedAt: '2026-10-27' },
  },
  {
    id: 'japan-haruka-kansai-airport-express',
    name: 'JR 하루카 간사이공항 특급 편도(오사카·교토행)',
    category: '교통 패스',
    // 맞는 실사 사진 없음 → 타이포 패널
    fit: '간사이공항에서 교토·신오사카·덴노지로 환승 없이 가는 여행자, 짐이 많거나 늦은 도착편',
    decision: '공식 안내상 하루카 편도 할인 티켓은 2026년 11월 1일 발매분부터 요금이 개정되며, 적용 요금은 구매일 기준입니다(2026-10-27 확인). 클룩 상품은 유효기간·취소 조건을 공식 상품과 같은 기준으로 비교하세요.',
    caution: '난바 방면은 하루카가 서지 않아 난카이 라피트가 맞습니다. 일본 여권 소지자는 구매 불가이고, 편도 상품이라 돌아올 때는 별도 구매가 필요합니다.',
    official: { label: 'JR서일본 공식 HARUKA 편도 티켓(한국어)', url: 'https://www.westjr.co.jp/travel-information/kr/tickets-passes/oneway/haruka/', checkedAt: '2026-10-27' },
  },
  {
    id: 'japan-keisei-skyliner',
    name: '게이세이 스카이라이너 나리타공항↔우에노 편도',
    category: '교통 패스',
    image: { src: '/images/tickets/skyliner.jpg', alt: '맑은 하늘 아래 철교를 달리는 게이세이 스카이라이너 AE형 열차' },
    fit: '나리타 도착 후 우에노·닛포리 쪽 숙소나 JR 야마노테선 환승이 편한 여행자, 리무진 버스보다 정시성이 중요한 경우',
    decision: '숙소가 신주쿠·시부야면 나리타익스프레스나 리무진 버스의 총 소요시간과 비교합니다. 도쿄 서브웨이 티켓을 함께 쓸 계획이면 스카이라이너+서브웨이 결합 상품의 취소 조건이 편도 단품과 다르다는 점을 먼저 보세요.',
    caution: 'JR 패스로는 탈 수 없는 사철입니다. 교환처 운영시간 밖 도착편은 발권기·창구 이용 방법을 미리 확인하고, 왕복권은 취소 불가 안내가 있으니 일정 확정 후 구매하세요.',
    official: { label: '게이세이 스카이라이너 공식(한국어)', url: 'https://www.keisei.co.jp/keisei/tetudou/skyliner/kr/', checkedAt: '2026-10-27' },
  },
  {
    id: 'japan-tokyo-subway-ticket',
    name: '도쿄 서브웨이 티켓 24·48·72시간권',
    category: '교통 패스',
    image: { src: '/images/tickets/tokyo-subway.jpg', alt: '오차노미즈 간다강 위 터널에서 나오는 도쿄메트로 마루노우치선 빨간 열차와 도심 풍경' },
    fit: '도쿄에서 2~3일간 하루 3회 이상 지하철을 타고, 신주쿠·긴자·아사쿠사·롯폰기처럼 메트로·도에이 역 주변으로 동선이 짜인 여행자',
    decision: '첫 개찰 시점부터 시간 단위로 계산되므로 오후 도착일에 개시하면 다음 날 같은 시각까지 쓸 수 있습니다. 야마노테선(JR) 위주 동선이면 본전이 안 나오니 숙소·명소의 최근접 역이 메트로·도에이인지 먼저 확인하세요.',
    caution: 'JR·사철은 탈 수 없고, 일본 여권 소지자는 구매할 수 없습니다. 클룩 바우처는 공항·시내 지정 교환처에서 실물로 바꿔야 하므로 교환처 운영시간을 확인하세요.',
    official: { label: '도쿄도교통국(도에이) 공식 승차권 안내 — Tokyo Subway Ticket(영문)', url: 'https://www.kotsu.metro.tokyo.jp/eng/tickets/', checkedAt: '2026-10-28' },
  },
];

export const landmarks: Landmark[] = [
  {
    slug: 'shibuya-sky',
    citySlug: 'tokyo',
    name: '시부야 스카이',
    localName: 'SHIBUYA SKY',
    category: '전망대',
    summary: '시부야역과 바로 연결되는 전망 시설. 시간대별 요금과 야외 옥상 운영 여부를 함께 봐야 합니다.',
    fit: '도쿄 야경을 한 번만 볼 여행자, 시부야 일정과 묶으려는 여행자',
    skip: '높은 곳을 선호하지 않거나 날씨 변수 없이 실내 전망만 원하는 경우',
    access: '시부야 스크램블 스퀘어 14층 입구. 시부야역 B6 출구와 연결됩니다.',
    hours: '공식 페이지 기준 10:00~22:30, 최종 입장 21:20. 당일 변경을 다시 확인하세요.',
    duration: '입장·관람·사진 촬영을 합쳐 약 1~2시간을 잡고 다음 예약과 간격을 둡니다.',
    booking: '공식 웹 티켓은 2주 앞 날짜까지 판매하며 지정 입장시간에 늦으면 입장이 제한될 수 있습니다.',
    facility: ['옥상 반입 제한 물품 보관 필요', '큰 짐은 주변 보관함 이용 권장', '실내 전망 구역 있음'],
    rules: ['옥상은 날씨에 따라 예고 없이 닫힐 수 있음', '음식물 반입 제한', '상업 촬영 제한'],
    deal: {
      title: '공식 웹 예매와 현장 구매 비교',
      summary: '현재 공식 웹 성인권은 시간대별로 현장 성인권보다 300엔 낮게 안내됩니다.',
      conditions: '입장 시간대별 가격이 다르며 웹 매진 시 현장도 매진됩니다. 어린이권 판매 방식은 별도 확인이 필요합니다.',
      status: '확인됨',
      source: { label: 'SHIBUYA SKY 공식 티켓', url: 'https://shibuya-scramble-square.com/sky/ticket/', checkedAt: '2026-09-01' },
    },
    official: { label: 'SHIBUYA SKY 공식 사이트', url: 'https://www.shibuya-scramble-square.com/sky/ko/', checkedAt: '2026-09-01' },
  },
  {
    slug: 'usj',
    citySlug: 'osaka',
    name: '유니버설 스튜디오 재팬',
    localName: 'UNIVERSAL STUDIOS JAPAN',
    category: '테마파크',
    summary: '입장권과 익스프레스 패스의 역할이 달라, 타고 싶은 시설과 지정시간을 먼저 정해야 비용 낭비를 줄일 수 있습니다.',
    fit: '테마파크가 여행의 핵심이고 인기 구역·시설을 우선하는 여행자',
    skip: '하루 대부분을 대기와 이동에 쓰기 어렵거나 놀이기구 이용 제한이 많은 경우',
    access: 'JR 유니버설시티역에서 접근. 숙소와 첫차 동선을 함께 확인하세요.',
    hours: '운영시간과 휴장 시설은 날짜별로 달라 공식 캘린더를 방문 전날과 당일 확인합니다.',
    duration: '핵심 일정이면 개장 전 도착부터 저녁까지 하루를 따로 배정하는 편이 안전합니다.',
    booking: '익스프레스 패스는 입장권과 별도이며 상품별 지정시간·대상 시설·가격이 날짜에 따라 달라집니다.',
    facility: ['물품보관함 위치 사전 확인', '모바일 티켓 화면 전체 저장', '유아·키 제한 시설 별도 확인'],
    rules: ['지정시간 지각 시 변경·환불 불가', '각 이용자별 티켓 필요', '재판매 티켓 사용 금지'],
    deal: {
      title: '익스프레스 패스가 이득인 날 판단',
      summary: '할인권이 아니라 대기시간을 줄이는 별도 유료 상품입니다. 반드시 탈 시설과 지정시간 가치로 판단합니다.',
      conditions: '입장권 별도. 가격·구성은 날짜별 변동. 구매 후 취소 조건과 시설 운휴 시 처리 조건을 확인하세요.',
      status: '비교 필요',
      source: { label: 'USJ 공식 익스프레스 패스', url: 'https://www.usj.co.jp/web/en/us/tickets/express-pass', checkedAt: '2026-09-01' },
    },
    official: { label: 'USJ 공식 사이트', url: 'https://www.usj.co.jp/web/ko/kr', checkedAt: '2026-09-01' },
  },
  {
    slug: 'dazaifu',
    citySlug: 'fukuoka',
    name: '다자이후',
    localName: '太宰府',
    category: '근교·신사',
    summary: '후쿠오카 도심에서 반나절로 다녀오기 좋지만 이동 패스와 다른 일정의 교통비를 합쳐야 절약 여부가 보입니다.',
    fit: '후쿠오카 3일 이상 일정, 역사·산책·근교 분위기를 원하는 여행자',
    skip: '2박3일에 쇼핑과 도심 일정이 이미 빽빽한 경우',
    access: '니시테츠 전철·버스 등 출발지에 따라 선택지가 달라 하카타·텐진 숙소 위치를 기준으로 비교합니다.',
    hours: '시설별 운영시간이 다르므로 신사·박물관·상점의 공식 안내를 각각 확인합니다.',
    duration: '왕복 이동을 포함해 반나절을 기본으로 잡고 박물관을 더하면 여유를 둡니다.',
    booking: '일반 산책은 예약이 필요 없지만 전시·체험은 개별 공식 안내를 확인합니다.',
    facility: ['역 주변 보관함 확인', '보행 구간이 있어 편한 신발 권장', '관광안내소 이용'],
    rules: ['신사 예절과 촬영 제한 표지 확인', '주말·행사일 교통 혼잡 확인'],
    deal: {
      title: '후쿠오카 시티패스 다자이후 포함형',
      summary: '후쿠오카시와 다자이후 이동을 포함하는 하루권이 별도로 안내됩니다.',
      conditions: '단기체류 외국인 대상이며 다자이후 라이너 버스 Tabito는 포함되지 않습니다. 실제 이동 구간을 합산하세요.',
      status: '확인됨',
      source: { label: '후쿠오카시 공식 패스 안내', url: 'https://www.gofukuoka.jp/citypass.html', checkedAt: '2026-09-01' },
    },
    official: { label: '다자이후 공식 관광정보', url: 'https://www.dazaifutenmangu.or.jp/kr/', checkedAt: '2026-09-01' },
  },
];

export const guides: Guide[] = allGuides;

export const essentials = [
  { icon: '入', title: '입국·세관', description: '방문 목적과 일정에 맞는 최신 입국·세관 절차를 공식 사이트에서 확인합니다.' },
  { icon: '荷', title: '항공·수하물', description: '항공사·운임별 규정과 보조배터리·액체류 휴대 기준을 따로 확인합니다.' },
  { icon: '円', title: '환전·결제', description: '현금이 필요한 장소와 해외결제 수수료를 나눠 준비합니다.' },
  { icon: '通', title: '통신', description: 'eSIM·로밍·포켓와이파이를 기기와 동행 인원 기준으로 비교합니다.' },
  { icon: '安', title: '안전·응급', description: '여행보험, 상비 준비, 긴급 연락과 병원 이용 방법을 정리합니다.' },
  { icon: '礼', title: '예절·현장 규칙', description: '시설별 촬영·음식·수하물·온천 규칙을 방문 전에 확인합니다.' },
];

export function getCity(slug: string) {
  return cities.find((city) => city.slug === slug);
}

/**
 * 도시 페이지에 묶어 보여줄 글 전체.
 *
 * 손으로 고른 guideSlugs 를 앞에 두고, 그 도시의 지역 태그를 단 글(예: '교토 여행 준비',
 * '교토 교통 준비')을 뒤에 붙인다. 손으로만 관리하면 새 글이 늘어도 도시 페이지에서는
 * 계속 두세 편만 보인다 — 실제로 도쿄는 10편 중 2편만 연결돼 있었다.
 */
export function getCityGuides(city: City): Guide[] {
  const picked = city.guideSlugs
    .map((slug) => guides.find((guide) => guide.slug === slug))
    .filter((guide): guide is Guide => Boolean(guide));

  const seen = new Set(picked.map((guide) => guide.slug));
  const byRegion = guides.filter((guide) => {
    if (seen.has(guide.slug)) return false;
    return guide.citySlug === city.slug || (guide.regionName?.startsWith(city.name) ?? false);
  });

  return [...picked, ...byRegion];
}

export function getLandmark(slug: string) {
  return landmarks.find((landmark) => landmark.slug === slug);
}

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}

export function getHotel(id: string): (HotelPick & { citySlug: string; cityName: string }) | undefined {
  for (const city of cities) {
    const found = city.hotels.find((h) => h.id === id);
    if (found) return { ...found, citySlug: city.slug, cityName: city.name };
  }
  return undefined;
}

export function getTicket(id: string): (TicketPick & { citySlug: string; cityName: string }) | undefined {
  for (const city of cities) {
    const found = city.tickets.find((t) => t.id === id);
    if (found) return { ...found, citySlug: city.slug, cityName: city.name };
  }
  const universal = universalTickets.find((t) => t.id === id);
  if (universal) return { ...universal, citySlug: 'japan', cityName: '일본 전역' };
  return undefined;
}

