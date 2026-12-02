/**
 * 네이버 쇼핑 커넥트 상품 제휴 링크(발급 계정 stillsk, naver.me 단축링크). 링크 원본: dashboard/agents/site-links-stillsk-2026-12-02.json.
 * eSIM 글에서만 쓴다(통신 분류). 등록된 글에서만 카드를 그리고, 링크가 없으면 카드·고지가 모두 숨겨진다.
 * 가격은 확인일 기준이라 바뀔 수 있다. 과장·최저가·보장 표현을 쓰지 않고, 속도 제한·테더링 같은 조건은 상품 상세에서 확인하도록 안내한다.
 */
export type ShoppingConnectPick = {
  href: string;
  name: string;
  /** 확인 시점의 표시(할인가) 가격(원). 1일 상품 기준. */
  price: number;
  /** 버튼 앞 한 줄: 이 글을 읽은 사람이 다음에 확인할 것. */
  lead: string;
};

export const SHOPPINGCONNECT_CHECKED_AT = '2026-12-02';

const TOKYO_OSAKA = {
  href: 'https://naver.me/xYNyxCR6',
  name: '일본 이심 eSIM 도쿄·오사카·대마도 소프트뱅크 완전 무제한 1일 (유심사)',
  price: 2640,
};

const FUKUOKA_SAPPORO = {
  href: 'https://naver.me/FYrWgN0G',
  name: '일본 로컬 이심 eSIM 후쿠오카·삿포로·오사카·도쿄·대마도 소프트뱅크 완전 무제한 1일 (유심사)',
  price: 3600,
};

export const SHOPPINGCONNECT_PICKS: Record<string, ShoppingConnectPick> = {
  'japan-esim-3n4d-data': {
    ...TOKYO_OSAKA,
    lead: '하루 사용량을 정했다면 일 단위 완전 무제한 상품도 같은 기준으로 대조해 보세요. 무제한의 속도 조건과 일수 선택 방식은 상품 상세에서 확인합니다.',
  },
  'japan-roaming-vs-esim-price-compare': {
    ...TOKYO_OSAKA,
    lead: '로밍 요금과 비교할 eSIM 가격을 직접 보고 싶다면 1일 단위 상품 하나를 기준으로 계산해 보세요. 표시 가격은 1일 기준입니다.',
  },
  'japan-sim-vs-esim-tradeoffs': {
    ...TOKYO_OSAKA,
    lead: 'eSIM으로 정했다면 단말 지원 여부와 개통 시점 조건부터 상품 상세에서 읽어 보세요.',
  },
  'iphone-japan-esim-setup': {
    ...TOKYO_OSAKA,
    lead: '설치 순서를 확인했다면 상품 상세에서 QR 수령 시점과 개통 기준(현지망 접속 시)을 구매 전에 읽어 두세요.',
  },
  'galaxy-japan-esim-support': {
    ...TOKYO_OSAKA,
    lead: '내 갤럭시가 eSIM을 지원하는 것을 확인했다면 상품 상세의 지원 단말·설치 안내를 구매 전에 한 번 더 대조하세요.',
  },
  'japan-esim-hotspot-tethering': {
    ...TOKYO_OSAKA,
    lead: '테더링이 필요하다면 완전 무제한 상품이라도 핫스팟 허용 여부와 속도 조건을 상품 상세에서 먼저 확인하세요.',
  },
  'japan-esim-not-working-fix': {
    ...TOKYO_OSAKA,
    lead: '출국 전에 미리 확인해 둘 것: 판매처의 설치 안내와 고객 문의 방법이 상품 상세에 있는지 보고 구매하세요.',
  },
  'japan-esim-call-text-receive-forwarding': {
    ...TOKYO_OSAKA,
    lead: '데이터 전용 eSIM인지, 전화·문자는 어떻게 받을지 정했다면 상품 상세의 제공 범위를 구매 전에 확인하세요.',
  },
  'japan-sim-tray-eject-alternative': {
    ...TOKYO_OSAKA,
    lead: '유심 트레이를 열기 어렵다면 eSIM이 대안입니다. 단말 지원 여부를 확인한 뒤 상품 상세 조건을 읽어 보세요.',
  },
  'fukuoka-parents-esim': {
    ...FUKUOKA_SAPPORO,
    lead: '후쿠오카에서 부모님과 함께 쓸 eSIM이라면 설치를 출국 전에 끝낼 수 있는지, 사용 지역에 후쿠오카가 포함되는지 상품 상세에서 확인하세요.',
  },
};

export function getShoppingConnectPick(slug: string) {
  const pick = SHOPPINGCONNECT_PICKS[slug];
  return pick && pick.href ? pick : null;
}
