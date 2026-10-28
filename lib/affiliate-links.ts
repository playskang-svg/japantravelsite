import { agodaHotelLink, klookLink, tripLink } from '@/lib/affiliate-deeplinks';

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
      { provider: '호텔스컴바인', url: 'https://www.hotelscombined.co.kr/Hotel/Search?destination=호텔그레이서리신주쿠', label: '호텔스컴바인 실시간 가격 비교', isPrimary: false },
      { provider: '호텔스닷컴', url: 'https://kr.hotels.com/Hotel-Search?destination=Hotel+Gracery+Shinjuku', label: '호텔스닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'shibuya-excel-hotel-tokyu': {
    provider: '아고다',
    url: 'https://3ha.in/r/684229',
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: 'https://3ha.in/r/684229', label: '아고다 실시간 가격 조회', badge: '단독특가', isPrimary: true },
      { provider: '트립닷컴', url: 'https://3ha.in/r/684444', label: '트립닷컴 실시간 요금조회', isPrimary: false },
      { provider: '호텔스컴바인', url: 'https://www.hotelscombined.co.kr/Hotel/Search?destination=시부야엑셀호텔도큐', label: '호텔스컴바인 실시간 가격 비교', isPrimary: false },
      { provider: '호텔스닷컴', url: 'https://kr.hotels.com/Hotel-Search?destination=Shibuya+Excel+Hotel+Tokyu', label: '호텔스닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'hotel-monterey-grasmere-osaka': {
    provider: '아고다',
    url: 'https://3ha.in/r/684241',
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: 'https://3ha.in/r/684241', label: '아고다 실시간 가격 조회', badge: '단독특가', isPrimary: true },
      { provider: '트립닷컴', url: 'https://3ha.in/r/684446', label: '트립닷컴 실시간 요금조회', isPrimary: false },
      { provider: '호텔스컴바인', url: 'https://www.hotelscombined.co.kr/Hotel/Search?destination=호텔몬토레그라스미어오사카', label: '호텔스컴바인 실시간 가격 비교', isPrimary: false },
      { provider: '호텔스닷컴', url: 'https://kr.hotels.com/Hotel-Search?destination=Hotel+Monterey+Grasmere+Osaka', label: '호텔스닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'hotel-hankyu-respire-osaka': {
    provider: '아고다',
    url: 'https://3ha.in/r/684242',
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: 'https://3ha.in/r/684242', label: '아고다 실시간 가격 조회', badge: '단독특가', isPrimary: true },
      { provider: '트립닷컴', url: 'https://3ha.in/r/684447', label: '트립닷컴 실시간 요금조회', isPrimary: false },
      { provider: '호텔스컴바인', url: 'https://www.hotelscombined.co.kr/Hotel/Search?destination=호텔한큐레스파이어오사카', label: '호텔스컴바인 실시간 가격 비교', isPrimary: false },
      { provider: '호텔스닷컴', url: 'https://kr.hotels.com/Hotel-Search?destination=Hotel+Hankyu+RESPIRE+OSAKA', label: '호텔스닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'park-front-hotel-usj': {
    provider: '아고다',
    url: 'https://3ha.in/r/684243',
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: 'https://3ha.in/r/684243', label: '아고다 실시간 가격 조회', badge: '단독특가', isPrimary: true },
      { provider: '트립닷컴', url: 'https://3ha.in/r/684448', label: '트립닷컴 실시간 요금조회', isPrimary: false },
      { provider: '호텔스컴바인', url: 'https://www.hotelscombined.co.kr/Hotel/Search?destination=더파크프론트호텔앳유니버설스튜디오재팬', label: '호텔스컴바인 실시간 가격 비교', isPrimary: false },
      { provider: '호텔스닷컴', url: 'https://kr.hotels.com/Hotel-Search?destination=The+Park+Front+Hotel+at+Universal+Studios+Japan', label: '호텔스닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'jr-kyushu-hotel-blossom-hakata-chuo': {
    provider: '아고다',
    url: 'https://3ha.in/r/684234',
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: 'https://3ha.in/r/684234', label: '아고다 실시간 가격 조회', badge: '단독특가', isPrimary: true },
      { provider: '트립닷컴', url: 'https://3ha.in/r/684453', label: '트립닷컴 실시간 요금조회', isPrimary: false },
      { provider: '호텔스컴바인', url: 'https://www.hotelscombined.co.kr/Hotel/Search?destination=JR큐슈호텔블라섬하카타센트럴', label: '호텔스컴바인 실시간 가격 비교', isPrimary: false },
      { provider: '호텔스닷컴', url: 'https://kr.hotels.com/Hotel-Search?destination=JR+Kyushu+Hotel+Blossom+Hakata+Chuo', label: '호텔스닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'the-blossom-hakata-premier': {
    provider: '아고다',
    url: 'https://3ha.in/r/684244',
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: 'https://3ha.in/r/684244', label: '아고다 실시간 가격 조회', badge: '단독특가', isPrimary: true },
      { provider: '트립닷컴', url: 'https://3ha.in/r/684450', label: '트립닷컴 실시간 요금조회', isPrimary: false },
      { provider: '호텔스컴바인', url: 'https://www.hotelscombined.co.kr/Hotel/Search?destination=더블라섬하카타프리미어', label: '호텔스컴바인 실시간 가격 비교', isPrimary: false },
      { provider: '호텔스닷컴', url: 'https://kr.hotels.com/Hotel-Search?destination=THE+BLOSSOM+HAKATA+Premier', label: '호텔스닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'hotel-monterey-fukuoka': {
    provider: '아고다',
    url: 'https://3ha.in/r/684245',
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: 'https://3ha.in/r/684245', label: '아고다 실시간 가격 조회', badge: '단독특가', isPrimary: true },
      { provider: '트립닷컴', url: 'https://3ha.in/r/684451', label: '트립닷컴 실시간 요금조회', isPrimary: false },
      { provider: '호텔스컴바인', url: 'https://www.hotelscombined.co.kr/Hotel/Search?destination=호텔몬토레후쿠오카', label: '호텔스컴바인 실시간 가격 비교', isPrimary: false },
      { provider: '호텔스닷컴', url: 'https://kr.hotels.com/Hotel-Search?destination=Hotel+Monterey+Fukuoka', label: '호텔스닷컴 실시간 요금조회', isPrimary: false },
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
      { provider: '호텔스컴바인', url: 'https://www.hotelscombined.co.kr/Hotel/Search?destination=호텔그란비아교토', label: '호텔스컴바인 실시간 가격 비교', isPrimary: false },
      { provider: '호텔스닷컴', url: 'https://kr.hotels.com/Hotel-Search?destination=Hotel+Granvia+Kyoto', label: '호텔스닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'daiwa-roynet-kyoto-hachijoguchi': {
    provider: '아고다',
    url: agodaHotelLink('400294'),
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: agodaHotelLink('400294'), label: '아고다 실시간 가격 조회', badge: '아고다 제휴가', isPrimary: true },
      { provider: '트립닷컴', url: tripLink('https://kr.trip.com/hotels/kyoto-hotel-detail-704894/daiwa-roynet-hotel-kyoto-hachijoguchi'), label: '트립닷컴 실시간 요금조회', isPrimary: false },
      { provider: '호텔스컴바인', url: 'https://www.hotelscombined.co.kr/Hotel/Search?destination=다이와로이넷호텔교토하치조구치', label: '호텔스컴바인 실시간 가격 비교', isPrimary: false },
      { provider: '호텔스닷컴', url: 'https://kr.hotels.com/Hotel-Search?destination=Daiwa+Roynet+Hotel+Kyoto-Hachijoguchi', label: '호텔스닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'jr-tower-hotel-nikko-sapporo': {
    provider: '아고다',
    url: agodaHotelLink('65806'),
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: agodaHotelLink('65806'), label: '아고다 실시간 가격 조회', badge: '아고다 제휴가', isPrimary: true },
      { provider: '트립닷컴', url: tripLink('https://kr.trip.com/hotels/sapporo-hotel-detail-705159/jr-tower-hotel-nikko-sapporo'), label: '트립닷컴 실시간 요금조회', isPrimary: false },
      { provider: '호텔스컴바인', url: 'https://www.hotelscombined.co.kr/Hotel/Search?destination=JR타워호텔닛코삿포로', label: '호텔스컴바인 실시간 가격 비교', isPrimary: false },
      { provider: '호텔스닷컴', url: 'https://kr.hotels.com/Hotel-Search?destination=JR+Tower+Hotel+Nikko+Sapporo', label: '호텔스닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'cross-hotel-sapporo': {
    provider: '아고다',
    url: agodaHotelLink('186504'),
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: agodaHotelLink('186504'), label: '아고다 실시간 가격 조회', badge: '아고다 제휴가', isPrimary: true },
      { provider: '트립닷컴', url: tripLink('https://kr.trip.com/hotels/sapporo-hotel-detail-703370/cross-hotel-sapporo'), label: '트립닷컴 실시간 요금조회', isPrimary: false },
      { provider: '호텔스컴바인', url: 'https://www.hotelscombined.co.kr/Hotel/Search?destination=크로스호텔삿포로', label: '호텔스컴바인 실시간 가격 비교', isPrimary: false },
      { provider: '호텔스닷컴', url: 'https://kr.hotels.com/Hotel-Search?destination=Cross+Hotel+Sapporo', label: '호텔스닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'nagoya-marriott-associa': {
    provider: '아고다',
    url: agodaHotelLink('6984'),
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: agodaHotelLink('6984'), label: '아고다 실시간 가격 조회', badge: '아고다 제휴가', isPrimary: true },
      { provider: '트립닷컴', url: tripLink('https://kr.trip.com/hotels/nagoya-hotel-detail-926345/nagoya-marriott-associa-hotel'), label: '트립닷컴 실시간 요금조회', isPrimary: false },
      { provider: '호텔스컴바인', url: 'https://www.hotelscombined.co.kr/Hotel/Search?destination=나고야매리어트어소시아호텔', label: '호텔스컴바인 실시간 가격 비교', isPrimary: false },
      { provider: '호텔스닷컴', url: 'https://kr.hotels.com/Hotel-Search?destination=Nagoya+Marriott+Associa+Hotel', label: '호텔스닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'dormy-inn-premium-nagoya-sakae': {
    provider: '아고다',
    url: agodaHotelLink('782911'),
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: agodaHotelLink('782911'), label: '아고다 실시간 가격 조회', badge: '아고다 제휴가', isPrimary: true },
      { provider: '트립닷컴', url: tripLink('https://kr.trip.com/hotels/nagoya-hotel-detail-2200363/dormy-inn-premium-nagoya-sakae'), label: '트립닷컴 실시간 요금조회', isPrimary: false },
      { provider: '호텔스컴바인', url: 'https://www.hotelscombined.co.kr/Hotel/Search?destination=도미인프리미엄나고야사카에', label: '호텔스컴바인 실시간 가격 비교', isPrimary: false },
      { provider: '호텔스닷컴', url: 'https://kr.hotels.com/Hotel-Search?destination=Dormy+Inn+Premium+Nagoya+Sakae', label: '호텔스닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'hotel-ocean-naha-kokusaidori': {
    provider: '아고다',
    url: agodaHotelLink('305882'),
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: agodaHotelLink('305882'), label: '아고다 실시간 가격 조회', badge: '아고다 제휴가', isPrimary: true },
      { provider: '트립닷컴', url: tripLink('https://kr.trip.com/hotels/naha-hotel-detail-704042/hotel-ocean-kokusai-dori'), label: '트립닷컴 실시간 요금조회', isPrimary: false },
      { provider: '호텔스컴바인', url: 'https://www.hotelscombined.co.kr/Hotel/Search?destination=호텔오션나하고쿠사이도리', label: '호텔스컴바인 실시간 가격 비교', isPrimary: false },
      { provider: '호텔스닷컴', url: 'https://kr.hotels.com/Hotel-Search?destination=Hotel+Ocean+Naha+Kokusaidori', label: '호텔스닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'hotel-granvia-hiroshima': {
    provider: '아고다',
    url: agodaHotelLink('8189'),
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: agodaHotelLink('8189'), label: '아고다 실시간 가격 조회', badge: '아고다 제휴가', isPrimary: true },
      { provider: '트립닷컴', url: tripLink('https://kr.trip.com/hotels/hiroshima-hotel-detail-705127/hotel-granvia-hiroshima'), label: '트립닷컴 실시간 요금조회', isPrimary: false },
      { provider: '호텔스컴바인', url: 'https://www.hotelscombined.co.kr/Hotel/Search?destination=호텔그란비아히로시마', label: '호텔스컴바인 실시간 가격 비교', isPrimary: false },
      { provider: '호텔스닷컴', url: 'https://kr.hotels.com/Hotel-Search?destination=Hotel+Granvia+Hiroshima', label: '호텔스닷컴 실시간 요금조회', isPrimary: false },
    ],
  },
  'hiroshima-washington-hotel': {
    provider: '아고다',
    url: agodaHotelLink('488215'),
    label: '아고다 실시간 가격 조회',
    offers: [
      { provider: '아고다', url: agodaHotelLink('488215'), label: '아고다 실시간 가격 조회', badge: '아고다 제휴가', isPrimary: true },
      { provider: '트립닷컴', url: tripLink('https://kr.trip.com/hotels/hiroshima-hotel-detail-705653/hiroshima-washington-hotel'), label: '트립닷컴 실시간 요금조회', isPrimary: false },
      { provider: '호텔스컴바인', url: 'https://www.hotelscombined.co.kr/Hotel/Search?destination=히로시마워싱턴호텔', label: '호텔스컴바인 실시간 가격 비교', isPrimary: false },
      { provider: '호텔스닷컴', url: 'https://kr.hotels.com/Hotel-Search?destination=Hiroshima+Washington+Hotel', label: '호텔스닷컴 실시간 요금조회', isPrimary: false },
    ],
  },

  // ── 클룩 티켓 21개 — 2026-10-28 추가 ──
  // 전부 research-klook.json 기준 verified=false: 클룩 상품 페이지가 WebFetch·Playwright(ko-KR, 데스크톱 크롬 UA) 모두 HTTP 403(봇 차단)이라
  // document.title 로 상품명을 확인하지 못했다. 근거는 WebSearch(klook.com) 결과의 활동 id·상품 제목(로케일 공통 id)이며 404·다른 상품 근거는 없다.
  // unverified: true 로 표시해 두었으니, 운영자가 브라우저에서 한 번 열어 보고 확인되면 플래그를 지운다.
  'kyoto-subway-bus-1day-pass': {
    provider: '클룩',
    url: klookLink('https://www.klook.com/ko/activity/118071-kyoto-city-subway-and-bus-ticket/'),
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'kyoto-sagano-romantic-train-ticket': {
    provider: '클룩',
    url: klookLink('https://www.klook.com/ko/activity/17066-sagano-romantic-train-ticket-kyoto/'),
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'kyoto-kansai-railway-pass': {
    provider: '클룩',
    url: klookLink('https://www.klook.com/ko/activity/1329-kansai-thru-pass-osaka/'),
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'sapporo-jr-hokkaido-rail-pass': {
    provider: '클룩',
    url: klookLink('https://www.klook.com/ko/activity/3067-jr-hokkaido-rail-pass-jr-pass/'),
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'sapporo-furano-area-pass': {
    provider: '클룩',
    url: klookLink('https://www.klook.com/ko/activity/71864-hokkaido-sapporo-furano-area-pass-4-day/'),
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'sapporo-otaru-shakotan-day-tour': {
    provider: '클룩',
    url: klookLink('https://www.klook.com/ko/activity/118115-japan-hokkaido-shakotan-otaru-1day-bus-tour-raku-tour/'),
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'sapporo-biei-day-tour': {
    provider: '클룩',
    url: klookLink('https://www.klook.com/ko/activity/139564-biei-bus-tour-departing-from-sapporo-hokkaido-japan/'),
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'nagoya-ghibli-park-ticket': {
    provider: '클룩',
    url: klookLink('https://www.klook.com/ko/activity/132673-ghibli-park-ticket/'),
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'nagoya-takayama-shirakawago-day-tour': {
    provider: '클룩',
    url: klookLink('https://www.klook.com/ko/activity/14117-takayama-shirakawa-go-day-trip-nagoya/'),
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'nagoya-meitetsu-centrair-train-ticket': {
    provider: '클룩',
    url: klookLink('https://www.klook.com/ko/activity/15411-central-japan-international-airport-nagoya/'),
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'okinawa-churaumi-aquarium-ticket': {
    provider: '클룩',
    url: klookLink('https://www.klook.com/ko/activity/1421-churaumi-aquarium-okinawa/'),
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'okinawa-yui-rail-1day-pass': {
    provider: '클룩',
    url: klookLink('https://www.klook.com/ko/activity/94557-okinawa-monorail-yuirail/'),
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'okinawa-north-bus-tour-churaumi': {
    provider: '클룩',
    url: klookLink('https://www.klook.com/ko/activity/82595-okinawa-tour-with-aquarium-ticket/'),
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'hiroshima-miyajima-day-bus-tour': {
    provider: '클룩',
    url: klookLink('https://www.klook.com/ko/activity/76852-hiroshima-miyajima-bus-tour/'),
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'hiroshima-yamaguchi-area-pass': {
    provider: '클룩',
    url: klookLink('https://www.klook.com/ko/activity/2769-5-day-jr-hiroshima-yamaguchi-area-jr-pass/'),
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'hiroshima-setouchi-area-pass': {
    provider: '클룩',
    url: klookLink('https://www.klook.com/ko/activity/2777-7-day-jr-setouchi-area-jr-pass/'),
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'japan-esim-klook': {
    provider: '클룩',
    url: klookLink('https://www.klook.com/ko/activity/109393-japan-esim-high-speed-internet-qr-code-voucher/'),
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'japan-jr-pass-7day': {
    provider: '클룩',
    url: klookLink('https://www.klook.com/ko/activity/1420-7-day-whole-japan-rail-pass-jr-pass/'),
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'japan-haruka-kansai-airport-express': {
    provider: '클룩',
    url: klookLink('https://www.klook.com/ko/activity/18400-jr-haruka-airport-express-train-tickets-osaka/'),
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'japan-keisei-skyliner': {
    provider: '클룩',
    url: klookLink('https://www.klook.com/ko/activity/1410-skyliner-tokyo/'),
    label: '클룩 실시간 가격 조회',
    unverified: true,
  },
  'japan-tokyo-subway-ticket': {
    provider: '클룩',
    url: klookLink('https://www.klook.com/ko/activity/1552-subway-ticket-tokyo/'),
    label: '클룩 실시간 가격 조회',
    unverified: true,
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
