/**
 * 네이버 여행 커넥트 패키지 제휴 링크(발급 계정 stillsk, naver.me 단축링크). 링크 원본: dashboard/agents/inbox/japan-travelconnect-links.json.
 * 등록된 글에서만 카드를 그린다. 링크가 없으면(미등록) 카드·고지가 모두 숨겨진다.
 * 가격·출발일은 확인일 기준이라 바뀔 수 있다. 호텔 단품 링크는 없고 패키지 상품만 있다.
 */
export type TravelConnectPick = {
  href: string;
  name: string;
  /** 확인 시점의 표시 가격(원). */
  price: number;
  departure: string;
  duration: string;
  /** 버튼 앞 한 줄: '어디서 예약하지?' 지점의 이유. 과장·최저가·보장 표현 금지. */
  lead: string;
};

export const TRAVELCONNECT_CHECKED_AT = '2026-11-14';

export const TRAVELCONNECT_PICKS: Record<string, TravelConnectPick> = {
  'visit-japan-web-registration-guide': {
    href: 'https://naver.me/xG0umRPm',
    name: '오사카 3일 온천호텔 풀패키지 (교토·고베·오사카성)',
    price: 616550,
    departure: '2026-11-30',
    duration: '2박 3일',
    lead: '등록을 마쳤다면 다음은 예약입니다. 항공과 호텔을 따로 맞추기 번거롭다면 오사카 패키지 일정을 한 번 비교해 보세요.',
  },
  'donkihote-shopping-list-coupon-refund-2026-11': {
    href: 'https://naver.me/5o0zxzta',
    name: '김포출발 간사이 교토·고베·나라·오사카 4일',
    price: 806550,
    departure: '2026-12-07',
    duration: '3박 4일',
    lead: '쇼핑 목록까지 정했다면 숙소와 이동을 어디서 예약할지 남습니다. 간사이 패키지로 묶으면 어떤 일정이 되는지 확인해 보세요.',
  },
  'fukuoka-shopping-canal-city-tenjin-hakata-donki': {
    href: 'https://naver.me/GsBIs88L',
    name: '오이타·규슈·후쿠오카 4일 호텔·온천·라라포트 자유쇼핑',
    price: 872903,
    departure: '2026-12-07',
    duration: '3박 4일',
    lead: '쇼핑 동선을 짰다면 항공·숙소를 어디서 예약할지 정할 차례입니다. 온천과 쇼핑을 함께 넣은 후쿠오카·규슈 패키지를 비교해 보세요.',
  },
  'japan-onsen-trip-first-timer-guide': {
    href: 'https://naver.me/GsBIs88L',
    name: '오이타·규슈·후쿠오카 4일 호텔·온천·라라포트 자유쇼핑',
    price: 872903,
    departure: '2026-12-07',
    duration: '3박 4일',
    lead: '온천 숙박을 일정에 넣고 싶은데 직접 짜기 부담스럽다면, 온천 2박이 들어간 규슈 패키지 일정표를 비교해 보세요.',
  },
  'fukuoka-package-tour-checklist-cancellation': {
    href: 'https://naver.me/GsBIs88L',
    name: '오이타·규슈·후쿠오카 4일 호텔·온천·라라포트 자유쇼핑',
    price: 872903,
    departure: '2026-12-07',
    duration: '3박 4일',
    lead: '숙박지와 포함 항목, 취소 규정을 체크했다면 실제 상품 상세에서 같은 기준으로 읽어 보세요. 이 글에서 예로 든 상품입니다.',
  },
  'osaka-package-tour-3n4d-what-included': {
    href: 'https://naver.me/5o0zxzta',
    name: '김포출발 간사이 교토·고베·나라·오사카 4일',
    price: 806550,
    departure: '2026-12-07',
    duration: '3박 4일',
    lead: '도시 수와 포함 문구를 기준으로 비교해 봤다면, 이 글에서 예로 든 3박4일 상품의 상세 일정을 직접 확인해 보세요.',
  },
};

export function getTravelConnectPick(slug: string) {
  const pick = TRAVELCONNECT_PICKS[slug];
  return pick && pick.href ? pick : null;
}
