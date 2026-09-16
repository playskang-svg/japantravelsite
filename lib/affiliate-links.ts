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
