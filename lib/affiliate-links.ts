export type AffiliateLink = {
  provider: '세시간전' | '클룩' | '아고다' | '익스피디아' | '트립닷컴' | '기타';
  url: string;
  label?: string;
};

// 호텔·입장권 ID와 제휴 URL을 한곳에서 연결합니다.
export const affiliateLinks: Record<string, AffiliateLink> = {
  // 호텔 8개 (아고다)
  'hotel-gracery-shinjuku': {
    provider: '아고다',
    url: 'https://3ha.in/r/684222',
    label: '아고다에서 예약하기',
  },
  'shibuya-excel-hotel-tokyu': {
    provider: '아고다',
    url: 'https://3ha.in/r/684229',
    label: '아고다에서 예약하기',
  },
  'hotel-monterey-grasmere-osaka': {
    provider: '아고다',
    url: 'https://3ha.in/r/684241',
    label: '아고다에서 예약하기',
  },
  'hotel-hankyu-respire-osaka': {
    provider: '아고다',
    url: 'https://3ha.in/r/684242',
    label: '아고다에서 예약하기',
  },
  'park-front-hotel-usj': {
    provider: '아고다',
    url: 'https://3ha.in/r/684243',
    label: '아고다에서 예약하기',
  },
  'jr-kyushu-hotel-blossom-hakata-chuo': {
    provider: '아고다',
    url: 'https://3ha.in/r/684234',
    label: '아고다에서 예약하기',
  },
  'the-blossom-hakata-premier': {
    provider: '아고다',
    url: 'https://3ha.in/r/684244',
    label: '아고다에서 예약하기',
  },
  'hotel-monterey-fukuoka': {
    provider: '아고다',
    url: 'https://3ha.in/r/684245',
    label: '아고다에서 예약하기',
  },

  // 입장권·패스 9개 (클룩)
  'shibuya-sky-ticket': {
    provider: '클룩',
    url: 'https://3ha.in/r/684262',
    label: '클룩에서 예약하기',
  },
  'tokyo-skytree-combo-ticket': {
    provider: '클룩',
    url: 'https://3ha.in/r/684266',
    label: '클룩에서 예약하기',
  },
  'teamlab-planets-entrance-pass': {
    provider: '클룩',
    url: 'https://3ha.in/r/684268',
    label: '클룩에서 예약하기',
  },
  'usj-one-day-studio-pass': {
    provider: '클룩',
    url: 'https://3ha.in/r/684270',
    label: '클룩에서 예약하기',
  },
  'usj-universal-express-pass': {
    provider: '클룩',
    url: 'https://3ha.in/r/684272',
    label: '클룩에서 예약하기',
  },
  'osaka-amazing-pass': {
    provider: '클룩',
    url: 'https://3ha.in/r/684274',
    label: '클룩에서 예약하기',
  },
  'fukuoka-tourist-city-pass': {
    provider: '클룩',
    url: 'https://3ha.in/r/684275',
    label: '클룩에서 예약하기',
  },
  'fukuoka-tower-observation-ticket': {
    provider: '클룩',
    url: 'https://3ha.in/r/684277',
    label: '클룩에서 예약하기',
  },
  'marine-world-uminonakamichi-ticket': {
    provider: '클룩',
    url: 'https://3ha.in/r/684278',
    label: '클룩에서 예약하기',
  },
};

export function getAffiliateLink(itemId: string) {
  return affiliateLinks[itemId];
}
