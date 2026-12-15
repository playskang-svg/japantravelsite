import { agodaHotelLink, tripLink } from '@/lib/affiliate-deeplinks';

export type HotelOtaOffer = {
  provider: '아고다' | '트립닷컴' | '호텔스컴바인' | '호텔스닷컴';
  url: string;
  label: string;
  badge?: string;
  isPrimary?: boolean;
};

export type AffiliateLink = {
  provider: '세시간전' | '클룩' | '아고다' | '트립닷컴' | '호텔스컴바인' | '호텔스닷컴' | '익스피디아' | '기타';
  url: string;
  label?: string;
  offers?: HotelOtaOffer[];
  /** 실제 판매처 이름. 세시간전 링크인데 클룩 상품이 아닐 때(예: 유심사 eSIM) 버튼·표시에 쓴다 */
  seller?: string;
  /** 상품 페이지(제목)를 직접 확인하지 못한 링크. 운영자 확인 후 지운다. lib/affiliate-deeplinks.ts 참고 */
  unverified?: boolean;
};

// 호텔·입장권 ID와 제휴 URL을 한곳에서 연결합니다.
// 해외 호텔의 경우 아고다, 트립닷컴, 호텔스컴바인, 호텔스닷컴 등 비교 가능한 모든 OTA 채널을 제공합니다.
export const affiliateLinks: Record<string, AffiliateLink> = {
  // 호텔 8개 (아고다 + 트립닷컴 + 호텔스컴바인 + 호텔스닷컴 멀티 채널)
  'hotel-gracery-shinjuku': {
    provider: '아고다',
    url: 'https://3ha.in/r/684222',
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: 'https://3ha.in/r/684222', label: '아고다 실시간 가격 조회', badge: '단독특가', isPrimary: true },
      { provider: '트립닷컴', url: 'https://3ha.in/r/684441', label: '트립닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'shibuya-excel-hotel-tokyu': {
    provider: '아고다',
    url: 'https://3ha.in/r/684229',
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: 'https://3ha.in/r/684229', label: '아고다 실시간 가격 조회', badge: '단독특가', isPrimary: true },
      { provider: '트립닷컴', url: 'https://3ha.in/r/684444', label: '트립닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'hotel-monterey-grasmere-osaka': {
    provider: '아고다',
    url: 'https://3ha.in/r/684241',
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: 'https://3ha.in/r/684241', label: '아고다 실시간 가격 조회', badge: '단독특가', isPrimary: true },
      { provider: '트립닷컴', url: 'https://3ha.in/r/684446', label: '트립닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'hotel-hankyu-respire-osaka': {
    provider: '아고다',
    url: 'https://3ha.in/r/684242',
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: 'https://3ha.in/r/684242', label: '아고다 실시간 가격 조회', badge: '단독특가', isPrimary: true },
      { provider: '트립닷컴', url: 'https://3ha.in/r/684447', label: '트립닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'park-front-hotel-usj': {
    provider: '아고다',
    url: 'https://3ha.in/r/684243',
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: 'https://3ha.in/r/684243', label: '아고다 실시간 가격 조회', badge: '단독특가', isPrimary: true },
      { provider: '트립닷컴', url: 'https://3ha.in/r/684448', label: '트립닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'jr-kyushu-hotel-blossom-hakata-chuo': {
    provider: '아고다',
    url: 'https://3ha.in/r/684234',
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: 'https://3ha.in/r/684234', label: '아고다 실시간 가격 조회', badge: '단독특가', isPrimary: true },
      { provider: '트립닷컴', url: 'https://3ha.in/r/684453', label: '트립닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'the-blossom-hakata-premier': {
    provider: '아고다',
    url: 'https://3ha.in/r/684244',
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: 'https://3ha.in/r/684244', label: '아고다 실시간 가격 조회', badge: '단독특가', isPrimary: true },
      { provider: '트립닷컴', url: 'https://3ha.in/r/684450', label: '트립닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'hotel-monterey-fukuoka': {
    provider: '아고다',
    url: 'https://3ha.in/r/684245',
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: 'https://3ha.in/r/684245', label: '아고다 실시간 가격 조회', badge: '단독특가', isPrimary: true },
      { provider: '트립닷컴', url: 'https://3ha.in/r/684451', label: '트립닷컴 실시간 요금조회', isPrimary: false },
    ],
  },

  // 입장권·패스 9개 (클룩)
  'shibuya-sky-ticket': {
    provider: '클룩',
    url: 'https://3ha.in/r/684262',
    label: '클룩 실시간 가격 조회',
  },
  'tokyo-skytree-combo-ticket': {
    provider: '클룩',
    url: 'https://3ha.in/r/684266',
    label: '클룩 실시간 요금조회',
  },
  'teamlab-planets-entrance-pass': {
    provider: '클룩',
    url: 'https://3ha.in/r/684268',
    label: '클룩 실시간 가격 조회',
  },
  'usj-one-day-studio-pass': {
    provider: '클룩',
    url: 'https://3ha.in/r/684270',
    label: '클룩 실시간 요금조회',
  },
  'usj-universal-express-pass': {
    provider: '클룩',
    url: 'https://3ha.in/r/684272',
    label: '클룩 실시간 요금조회',
  },
  'osaka-amazing-pass': {
    provider: '클룩',
    url: 'https://3ha.in/r/684274',
    label: '클룩 실시간 요금조회',
  },
  'fukuoka-tourist-city-pass': {
    provider: '클룩',
    url: 'https://3ha.in/r/684275',
    label: '클룩 실시간 요금조회',
  },
  'fukuoka-tower-observation-ticket': {
    provider: '클룩',
    url: 'https://3ha.in/r/684277',
    label: '클룩 실시간 가격 조회',
  },
  'marine-world-uminonakamichi-ticket': {
    provider: '클룩',
    url: 'https://3ha.in/r/684278',
    label: '클룩 실시간 요금조회',
  },

  // ── 호텔 10개 중 9개 (교토·삿포로·나고야·오키나와·히로시마) — 2026-10-28 추가 ──
  // 아고다 hid·트립닷컴 상세 URL 은 research-hotels.json(2026-10-27, partnersearch 302 + kr.trip.com 200·H1 일치)로 확인.
  // 규칙: agodaHid 있으면 아고다 primary, 없으면 트립닷컴 primary, 둘 다 없으면 항목을 만들지 않는다(CTA 숨김).
  // naha-tokyu-rei-hotel 은 공식 공지상 2026-09-30 영업 종료라 링크를 등록하지 않는다(CTA 숨김 유지).
  // 호텔스컴바인·호텔스닷컴은 제휴가 아닌 일반 검색 URL(비교용).
  'hotel-granvia-kyoto': {
    provider: '아고다',
    url: agodaHotelLink('81775'),
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: agodaHotelLink('81775'), label: '아고다 실시간 가격 조회', badge: '아고다 제휴가', isPrimary: true },
      { provider: '트립닷컴', url: tripLink('https://kr.trip.com/hotels/kyoto-hotel-detail-993497/hotel-granvia-kyoto'), label: '트립닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'daiwa-roynet-kyoto-hachijoguchi': {
    provider: '아고다',
    url: agodaHotelLink('400294'),
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: agodaHotelLink('400294'), label: '아고다 실시간 가격 조회', badge: '아고다 제휴가', isPrimary: true },
      { provider: '트립닷컴', url: tripLink('https://kr.trip.com/hotels/kyoto-hotel-detail-704894/daiwa-roynet-hotel-kyoto-hachijoguchi'), label: '트립닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'jr-tower-hotel-nikko-sapporo': {
    provider: '아고다',
    url: agodaHotelLink('65806'),
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: agodaHotelLink('65806'), label: '아고다 실시간 가격 조회', badge: '아고다 제휴가', isPrimary: true },
      { provider: '트립닷컴', url: tripLink('https://kr.trip.com/hotels/sapporo-hotel-detail-705159/jr-tower-hotel-nikko-sapporo'), label: '트립닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'cross-hotel-sapporo': {
    provider: '아고다',
    url: agodaHotelLink('186504'),
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: agodaHotelLink('186504'), label: '아고다 실시간 가격 조회', badge: '아고다 제휴가', isPrimary: true },
      { provider: '트립닷컴', url: tripLink('https://kr.trip.com/hotels/sapporo-hotel-detail-703370/cross-hotel-sapporo'), label: '트립닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'nagoya-marriott-associa': {
    provider: '아고다',
    url: agodaHotelLink('6984'),
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: agodaHotelLink('6984'), label: '아고다 실시간 가격 조회', badge: '아고다 제휴가', isPrimary: true },
      { provider: '트립닷컴', url: tripLink('https://kr.trip.com/hotels/nagoya-hotel-detail-926345/nagoya-marriott-associa-hotel'), label: '트립닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'dormy-inn-premium-nagoya-sakae': {
    provider: '아고다',
    url: agodaHotelLink('782911'),
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: agodaHotelLink('782911'), label: '아고다 실시간 가격 조회', badge: '아고다 제휴가', isPrimary: true },
      { provider: '트립닷컴', url: tripLink('https://kr.trip.com/hotels/nagoya-hotel-detail-2200363/dormy-inn-premium-nagoya-sakae'), label: '트립닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'hotel-ocean-naha-kokusaidori': {
    provider: '아고다',
    url: agodaHotelLink('305882'),
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: agodaHotelLink('305882'), label: '아고다 실시간 가격 조회', badge: '아고다 제휴가', isPrimary: true },
      { provider: '트립닷컴', url: tripLink('https://kr.trip.com/hotels/naha-hotel-detail-704042/hotel-ocean-kokusai-dori'), label: '트립닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'hotel-granvia-hiroshima': {
    provider: '아고다',
    url: agodaHotelLink('8189'),
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: agodaHotelLink('8189'), label: '아고다 실시간 가격 조회', badge: '아고다 제휴가', isPrimary: true },
      { provider: '트립닷컴', url: tripLink('https://kr.trip.com/hotels/hiroshima-hotel-detail-705127/hotel-granvia-hiroshima'), label: '트립닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'hiroshima-washington-hotel': {
    provider: '아고다',
    url: agodaHotelLink('488215'),
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: agodaHotelLink('488215'), label: '아고다 실시간 가격 조회', badge: '아고다 제휴가', isPrimary: true },
      { provider: '트립닷컴', url: tripLink('https://kr.trip.com/hotels/hiroshima-hotel-detail-705653/hiroshima-washington-hotel'), label: '트립닷컴 실시간 요금조회', isPrimary: false },
    ],
  },

  // ── 클룩 티켓 21개 — 2026-10-28 추가 ──
  // 전부 research-klook.json 기준 verified=false: 클룩 상품 페이지가 WebFetch·Playwright(ko-KR, 데스크톱 크롬 UA) 모두 HTTP 403(봇 차단)이라
  // document.title 로 상품명을 확인하지 못했다. 근거는 WebSearch(klook.com) 결과의 활동 id·상품 제목(로케일 공통 id)이며 404·다른 상품 근거는 없다.
  // unverified: true 로 표시해 두었으니, 운영자가 브라우저에서 한 번 열어 보고 확인되면 플래그를 지운다.
  'kyoto-subway-bus-1day-pass': {
    provider: '클룩',
    url: 'https://3ha.in/r/1077463', // 세시간전 클룩 118071
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'kyoto-sagano-romantic-train-ticket': {
    provider: '클룩',
    url: 'https://3ha.in/r/1077468', // 세시간전 클룩 17066
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'kyoto-kansai-railway-pass': {
    provider: '클룩',
    url: 'https://3ha.in/r/1077471', // 세시간전 클룩 1329
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'sapporo-jr-hokkaido-rail-pass': {
    provider: '클룩',
    url: 'https://3ha.in/r/1077472', // 세시간전 클룩 3067
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'sapporo-furano-area-pass': {
    provider: '클룩',
    url: 'https://3ha.in/r/1077477', // 세시간전 클룩 71864
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'sapporo-otaru-shakotan-day-tour': {
    provider: '클룩',
    url: 'https://3ha.in/r/1077479', // 세시간전 클룩 118115
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'sapporo-biei-day-tour': {
    provider: '클룩',
    url: 'https://3ha.in/r/1077481', // 세시간전 클룩 139564
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'nagoya-ghibli-park-ticket': {
    provider: '클룩',
    url: 'https://3ha.in/r/1077484', // 세시간전 클룩 132673
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'nagoya-takayama-shirakawago-day-tour': {
    provider: '클룩',
    url: 'https://3ha.in/r/1077486', // 세시간전 클룩 14117
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'nagoya-meitetsu-centrair-train-ticket': {
    provider: '클룩',
    url: 'https://3ha.in/r/1077488', // 세시간전 클룩 15411
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'okinawa-churaumi-aquarium-ticket': {
    provider: '클룩',
    url: 'https://3ha.in/r/1085034', // 세시간전 클룩 1421
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'okinawa-yui-rail-1day-pass': {
    provider: '클룩',
    url: 'https://3ha.in/r/1085037', // 세시간전 클룩 94557
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'okinawa-north-bus-tour-churaumi': {
    provider: '클룩',
    url: 'https://3ha.in/r/1085038', // 세시간전 클룩 82595
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'hiroshima-miyajima-day-bus-tour': {
    provider: '클룩',
    url: 'https://3ha.in/r/1085043', // 세시간전 클룩 76852
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'hiroshima-yamaguchi-area-pass': {
    provider: '클룩',
    url: 'https://3ha.in/r/1085044', // 세시간전 클룩 2769
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'hiroshima-setouchi-area-pass': {
    provider: '클룩',
    url: 'https://3ha.in/r/1085045', // 세시간전 클룩 2777
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  // 2026-12-10 세시간전 유심사 정식 제휴링크(playskang AID 136206, 구매 20% 할인 옵션)
  'japan-esim-klook': {
    provider: '세시간전',
    seller: '유심사',
    url: 'https://3ha.in/r/802301',
    label: '유심사 일본 eSIM 할인가 보기',
  },
  'japan-jr-pass-7day': {
    provider: '클룩',
    url: 'https://3ha.in/r/1085047', // 세시간전 클룩 1420
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'japan-haruka-kansai-airport-express': {
    provider: '클룩',
    url: 'https://3ha.in/r/1085048', // 세시간전 클룩 18400
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'japan-keisei-skyliner': {
    provider: '클룩',
    url: 'https://3ha.in/r/1077460', // 세시간전 클룩 1410
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'japan-tokyo-subway-ticket': {
    provider: '클룩',
    url: 'https://3ha.in/r/1077456', // 세시간전 클룩 1552
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'apa-hotel-shin-osaka-ekimae': {
    provider: '아고다',
    url: 'https://3ha.in/r/1085059',
    label: '아고다 실시간 가격 조회',
  },
  'shinkansen-tokyo-shin-osaka': {
    provider: '클룩',
    url: 'https://3ha.in/r/1085051',
    label: '클룩 실시간 가격 조회',
  },
  'kannawaen-beppu': {
    provider: '아고다',
    url: 'https://3ha.in/r/1085065',
    label: '아고다 실시간 가격 조회',
  },
  'jr-kyushu-rail-pass-north': {
    provider: '클룩',
    url: 'https://3ha.in/r/1085056',
    label: '클룩 실시간 가격 조회',
  },
};

export function getAffiliateLink(itemId: string) {
  return affiliateLinks[itemId];
}

export function getHotelOffers(hotelId: string): HotelOtaOffer[] {
  const item = affiliateLinks[hotelId];
  if (item && item.offers && item.offers.length > 0) {
    return item.offers;
  }
  if (item) {
    return [
      {
        provider: item.provider as HotelOtaOffer['provider'],
        url: item.url,
        label: item.label ?? `${item.provider} 실시간 가격 조회`,
        isPrimary: true,
      },
    ];
  }
  return [];
}

/** 입장권·패스 제휴 링크. 호텔 id 를 넘기면 undefined (호텔은 getHotelOffers 사용). */
export function getTicketLink(itemId: string): AffiliateLink | undefined {
  const item = affiliateLinks[itemId];
  if (!item || item.offers) return undefined;
  return item;
}

/** 링크가 등록된 모든 id. 링크 없는 상품은 CTA 를 숨기므로, 이 목록에 없는 id 는 렌더하지 않는다. */
export function listAffiliateIds(): string[] {
  return Object.keys(affiliateLinks);
}
