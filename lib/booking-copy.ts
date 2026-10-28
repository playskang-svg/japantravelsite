// 예약 유도 카피 데이터 (SPEC §5). 근거는 research-claims.json 의 verified·partially-verified 항목만 쓴다.
// 화면에는 source.label·checkedAt 만 보이고, sourceKey 는 근거 추적용(claim 키)이다.
// 금지: 최저가 보장(미검증), 카운트다운, 출처 없는 할인율·평점·후기 수, JNTO 방일자 수 긴급성 문장.

export type CopySource = { label: string; url: string; checkedAt: string };

export type ReasonSet = 'hotel' | 'ticket' | 'all';

export type Reason = {
  id: string;
  set: ReasonSet;
  /** lucide-react 아이콘 이름 */
  icon: 'ShieldCheck' | 'TrendingUp' | 'Hourglass' | 'Smartphone' | 'ListChecks' | 'BadgeCheck' | 'Wallet';
  title: string;
  body: string;
  /** 대표 근거 */
  source?: CopySource;
  /** 근거가 여러 개일 때 나머지 */
  extraSources?: CopySource[];
  sourceKey?: string;
  /** 사이트 내부 안내 글 */
  guideHref?: string;
  /** 특정 도시 근거일 때. 다른 도시 페이지에서는 빼고 대체 이유를 쓴다. */
  cities?: string[];
};

const CHECKED = '2026-10-27';

export const claimSources = {
  'agoda-free-cancellation': { label: '아고다 이용약관 – 취소 정책', url: 'https://www.agoda.com/ko-kr/info/agoda-policies.html#4', checkedAt: '2026-10-28' },
  'agoda-cashback': { label: '아고다 이용약관(캐시백 리워드 조항)', url: 'https://www.agoda.com/info/agoda-policies.html', checkedAt: CHECKED },
  'klook-mobile-voucher': { label: '클룩 도움말 – 예약확정 이메일', url: 'https://www.klook.com/ko/faq/category-59-question-910/', checkedAt: CHECKED },
  'klook-cancellation': { label: '클룩 도움말 – 예약 취소 및 환불', url: 'https://www.klook.com/ko/faq/category-61-question-934/', checkedAt: CHECKED },
  'klook-coupon': { label: '클룩 도움말 – 쿠폰 코드', url: 'https://www.klook.com/ko/faq/category-63-question-954/', checkedAt: CHECKED },
  'shibuya-sky-price': { label: 'SHIBUYA SKY 입장권 개정 공식 보도자료(2025-02-27)', url: 'https://www.shibuya-scramble-square.com/assets/pdf/about/20250227scsq.pdf', checkedAt: CHECKED },
  'usj-express-sellout': { label: 'USJ 공식 – 유니버설 익스프레스 패스', url: 'https://www.usj.co.jp/web/ja/jp/tickets/lineup/expresspass', checkedAt: CHECKED },
  'teamlab-timeslot': { label: 'teamLab Planets TOKYO 공식(한국어)', url: 'https://www.teamlab.art/ko/e/planets/', checkedAt: CHECKED },
  'kyoto-season-surge': { label: '교토시관광협회 데이터 월보 2025년 4월·11월', url: 'https://www.kyokanko.or.jp/wp/wp-content/uploads/KTA_monthly_report_202504_iM7sADf.pdf', checkedAt: CHECKED },
  'sapporo-snowfest': { label: 'さっぽろ雪まつり 공식', url: 'https://www.snowfes.com/', checkedAt: CHECKED },
  'klook-esim': { label: '클룩 eSIM 공식 페이지(한국어)', url: 'https://www.klook.com/ko/esim/', checkedAt: CHECKED },
} satisfies Record<string, CopySource>;

export type ClaimKey = keyof typeof claimSources;

export const whyBookNow: Reason[] = [
  {
    id: 'free-cancel',
    set: 'hotel',
    icon: 'ShieldCheck',
    title: '무료취소 요금으로 먼저 잡아두면 가격이 내려도 다시 예약할 수 있습니다',
    body: "아고다·트립닷컴에서 '무료취소' 표시 요금을 고르면 예약 확정 메일에 적힌 기한까지 취소 수수료가 없습니다. 가격이 내리면 취소하고 다시 예약하면 됩니다. 다만 무료취소 요금은 환불불가 요금보다 비쌀 수 있고, 기한이 지나면 수수료가 붙습니다. 기한과 조건은 숙소·요금제마다 다르니 결제 전 한 번 더 확인하세요.",
    source: claimSources['agoda-free-cancellation'],
    sourceKey: 'agoda-free-cancellation',
  },
  {
    id: 'season',
    set: 'hotel',
    icon: 'TrendingUp',
    title: '교토 성수기 평균 객실단가는 연평균의 약 1.4배',
    body: '교토 시내 주요 호텔 평균 객실단가는 2025년 연평균 21,286엔이었지만 벚꽃철 4월엔 30,640엔, 단풍철 11월엔 29,085엔까지 올랐습니다. 성수기 숙소는 무료취소 요금으로 먼저 잡아두세요.',
    source: claimSources['kyoto-season-surge'],
    sourceKey: 'kyoto-season-surge',
    guideHref: '/guide/kyoto-sakura-autumn-hotel-price-surge',
    cities: ['kyoto'],
  },
  {
    id: 'timeslot',
    set: 'ticket',
    icon: 'Hourglass',
    title: '지정시간제·수량 한정 표는 매진되면 끝입니다',
    body: '시부야 스카이는 20분 단위 지정시간제라 원하는 시간대가 매진되면 살 수 없고, 팀랩 플래닛은 날짜별 티켓이 매진되면 변경도 안 됩니다. USJ 익스프레스 패스는 판매 수량이 한정돼 있습니다.',
    source: claimSources['shibuya-sky-price'],
    extraSources: [claimSources['teamlab-timeslot'], claimSources['usj-express-sellout']],
    sourceKey: 'shibuya-sky-price',
  },
  {
    id: 'voucher',
    set: 'ticket',
    icon: 'Smartphone',
    title: '바우처를 받아 두면 현장 매표 줄을 건너뜁니다',
    body: "클룩 '바로확정' 상품은 예약 후 5분 안에 확정 메일과 바우처가 오고, 앱 예약내역에서 바로 꺼내 쓸 수 있습니다. 바우처 제시 방식은 상품별 '사용방법'을 확인하세요.",
    source: claimSources['klook-mobile-voucher'],
    sourceKey: 'klook-mobile-voucher',
  },
  {
    id: 'ticket-cancel',
    set: 'ticket',
    icon: 'ListChecks',
    title: '취소 규정은 상품마다 다릅니다',
    body: '클룩 취소 규정은 무료취소·조건부 취소·취소 불가로 나뉩니다. 예약 전 상품 페이지의 취소 정책을 확인하고, 무료취소 기간 안에 일정을 확정하세요.',
    source: claimSources['klook-cancellation'],
    sourceKey: 'klook-cancellation',
  },
  {
    id: 'same-price',
    set: 'all',
    icon: 'BadgeCheck',
    title: '제휴 링크로 예약해도 가격은 같습니다',
    body: '이 사이트의 제휴 링크로 예약해도 판매처 화면의 가격 그대로 결제하며, 링크를 거쳤다고 붙는 추가 비용은 없습니다.',
  },
  {
    id: 'cashback',
    set: 'hotel',
    icon: 'Wallet',
    title: '아고다 캐시백은 신청 기간을 넘기면 사라집니다',
    body: '아고다 캐시백 리워드는 체크아웃 후 최대 60일이 지나야 신청이 열리고, 정해진 신청 기간을 넘기면 사라집니다. 체크아웃 직후 달력에 마감일을 적어 두고 아고다 앱에서 신청하세요.',
    source: claimSources['agoda-cashback'],
    sourceKey: 'agoda-cashback',
    guideHref: '/guide/agoda-cashback-reward-guide',
  },
];

/** compact(3개) 순서 */
export const whyBookNowCompact: Record<ReasonSet, string[]> = {
  all: ['free-cancel', 'timeslot', 'same-price'],
  hotel: ['free-cancel', 'season', 'same-price'],
  ticket: ['timeslot', 'voucher', 'same-price'],
};

/** compact 에서 도시 한정 이유가 빠질 때 채우는 순서 */
const compactFallback: Record<ReasonSet, string[]> = {
  all: ['voucher'],
  hotel: ['cashback'],
  ticket: ['ticket-cancel'],
};

/**
 * cities 가 있는 이유(예: 교토 객실단가)는 그 도시 페이지와 도시를 정하지 않은 허브에서만 보인다.
 * citySlug 를 넘기면 다른 도시 근거는 빼고 대체 이유로 채운다.
 */
function fitsCity(reason: Reason, citySlug?: string) {
  return !citySlug || !reason.cities || reason.cities.includes(citySlug);
}

export function getReasons(set: ReasonSet = 'all', variant: 'compact' | 'full' = 'compact', citySlug?: string): Reason[] {
  if (variant === 'compact') {
    const ids = whyBookNowCompact[set];
    const picked = ids
      .map((id) => whyBookNow.find((r) => r.id === id))
      .filter((r): r is Reason => Boolean(r) && fitsCity(r as Reason, citySlug));
    for (const id of compactFallback[set]) {
      if (picked.length >= ids.length) break;
      const extra = whyBookNow.find((r) => r.id === id);
      if (extra && !picked.includes(extra) && fitsCity(extra, citySlug)) picked.push(extra);
    }
    return picked;
  }
  return whyBookNow.filter((r) => (set === 'all' || r.set === set || r.set === 'all') && fitsCity(r, citySlug));
}

export type TrustProvider = '아고다' | '클룩' | '트립닷컴';

export const providerTrust: Record<TrustProvider, { headline: string; points: string[]; source?: CopySource; extraSources?: CopySource[] }> = {
  아고다: {
    headline: '무료취소 요금과 캐시백 리워드',
    points: ["'무료취소' 표시 요금은 예약 화면의 기한까지 취소 수수료 없음", '체크아웃 후 캐시백 리워드 신청(기간 내, 앱에서)', '가격·조건은 결제 직전 다시 확인'],
    source: claimSources['agoda-free-cancellation'],
    extraSources: [claimSources['agoda-cashback']],
  },
  클룩: {
    headline: '바로확정·바우처',
    points: ['바로확정 상품은 5분 안에 확정 메일·바우처', '취소 규정은 상품별(무료·조건부·불가)', "프로모션 쿠폰은 결제 전 '내 쿠폰'에서 확인(할인율은 시기마다 다름)"],
    source: claimSources['klook-mobile-voucher'],
    extraSources: [claimSources['klook-cancellation'], claimSources['klook-coupon']],
  },
  트립닷컴: {
    headline: '요금별 취소 조건 표시',
    points: ['요금마다 취소 조건을 함께 표시', '같은 호텔도 날짜·요금제별로 조건이 다름', '무료취소 요금은 환불불가보다 비쌀 수 있으니 차액과 기한을 함께 확인'],
  },
};

export type Urgency = {
  headline: string;
  body: string;
  short?: string;
  guideSlug?: string;
  source: CopySource;
  sourceKey: string;
  /** YYYY-MM-DD. 그날 23:59 KST 가 지나면 숨긴다. */
  validUntil?: string;
};

// 근거가 없는 도시(후쿠오카·나고야·오키나와·히로시마)는 만들지 않는다.
export const cityUrgency: Partial<Record<string, Urgency>> = {
  kyoto: {
    headline: '교토 벚꽃·단풍철 평균 객실단가는 연평균의 약 1.4배',
    body: '교토시관광협회 집계로 2025년 4월 30,640엔, 11월 29,085엔 — 연평균 21,286엔보다 크게 올랐습니다. 일정이 정해졌다면 무료취소 요금으로 먼저 잡아두세요.',
    guideSlug: 'kyoto-sakura-autumn-hotel-price-surge',
    source: claimSources['kyoto-season-surge'],
    sourceKey: 'kyoto-season-surge',
    validUntil: '2027-12-31',
  },
  sapporo: {
    headline: '2027 삿포로 눈축제 2월 4일~11일 — 시내 숙소는 일찍 확인하세요',
    body: '공식 일정은 2027년 2월 4일~11일입니다. 일정이 정해졌다면 무료취소 요금으로 먼저 잡아두고, 가격이 내리면 다시 예약하세요.',
    guideSlug: 'sapporo-snow-festival-hotel-booking-timing',
    source: claimSources['sapporo-snowfest'],
    sourceKey: 'sapporo-snowfest',
    validUntil: '2027-02-11',
  },
  tokyo: {
    headline: '시부야 스카이는 날짜가 아니라 시간대를 삽니다',
    body: '20분 단위 지정시간제라 원하는 시간대가 매진되면 살 수 없습니다. 웹 티켓은 입장일 2주 전 0시에 판매가 열리고 입장 전날까지 무료취소됩니다.',
    guideSlug: 'shibuya-sky-official-vs-klook',
    source: claimSources['shibuya-sky-price'],
    sourceKey: 'shibuya-sky-price',
  },
  osaka: {
    headline: 'USJ 익스프레스 패스는 판매 수량이 정해져 있습니다',
    body: '방문일 약 2개월 전부터 판매되고 가격도 날짜마다 다릅니다. 날짜가 정해지면 바로 확인하세요 — 매진되면 구매할 수 없습니다.',
    guideSlug: 'usj-studio-pass-vs-express',
    source: claimSources['usj-express-sellout'],
    sourceKey: 'usj-express-sellout',
  },
};

export const ticketUrgency: Partial<Record<string, { text: string; short: string; source: CopySource; sourceKey: string }>> = {
  'shibuya-sky-ticket': {
    text: '20분 단위 지정시간제 — 원하는 시간대가 매진되면 살 수 없습니다. 웹 판매는 입장일 2주 전 0시 시작.',
    short: '시간대 매진 시 구매 불가',
    source: claimSources['shibuya-sky-price'],
    sourceKey: 'shibuya-sky-price',
  },
  'teamlab-planets-entrance-pass': {
    text: '입장 시간대 지정제 — 원하는 날짜가 매진되면 날짜 변경도 안 됩니다.',
    short: '매진 시 날짜 변경 불가',
    source: claimSources['teamlab-timeslot'],
    sourceKey: 'teamlab-timeslot',
  },
  'usj-universal-express-pass': {
    text: '판매 수량 한정 · 방문일 약 2개월 전부터 판매 · 가격은 날짜별로 다릅니다.',
    short: '수량 한정 · 약 2개월 전 판매',
    source: claimSources['usj-express-sellout'],
    sourceKey: 'usj-express-sellout',
  },
};

/**
 * validUntil 이 지난 문구는 숨긴다.
 * 정적 export 빌드라 "오늘"은 빌드 시점이다. 사이트는 정기 재빌드되므로 빌드 시점 비교로 충분하다.
 */
export function isStillValid(validUntil: string | undefined, today: Date = new Date()) {
  if (!validUntil) return true;
  const end = new Date(`${validUntil}T23:59:59+09:00`);
  return today.getTime() <= end.getTime();
}

export function getCityUrgency(slug: string, today: Date = new Date()): Urgency | undefined {
  const item = cityUrgency[slug];
  if (!item || !isStillValid(item.validUntil, today)) return undefined;
  return item;
}

export type TicketKind = 'timed' | 'dated' | 'pass';

const timedTickets = new Set([
  'shibuya-sky-ticket',
  'tokyo-skytree-combo-ticket',
  'teamlab-planets-entrance-pass',
  'usj-universal-express-pass',
  'nagoya-ghibli-park-ticket',
]);
const datedTickets = new Set([
  'usj-one-day-studio-pass',
  'okinawa-churaumi-aquarium-ticket',
  'kyoto-sagano-romantic-train-ticket',
  'marine-world-uminonakamichi-ticket',
  'fukuoka-tower-observation-ticket',
]);

export function getTicketKind(id: string): TicketKind {
  if (timedTickets.has(id)) return 'timed';
  if (datedTickets.has(id) || id.endsWith('-tour') || id.includes('-tour-')) return 'dated';
  return 'pass';
}

export const ctaLabels = {
  hotelPrimary: (provider: '아고다' | '트립닷컴' = '아고다') => `${provider} 가격·취소 조건 보기`,
  hotelPrimaryShort: '아고다 가격 보기',
  hotelSecondary: '트립닷컴 가격 비교',
  hotelSecondaryStrip: '트립닷컴 가격도 비교 →',
  hotelSecondaryTile: '트립닷컴 비교 →',
  hotelCompareSummary: '다른 예약처 2곳 비교(제휴 아님)',
  hotelCompareLink: { 호텔스컴바인: '호텔스컴바인에서 보기', 호텔스닷컴: '호텔스닷컴에서 보기' },
  ticketPrimary: { timed: '클룩에서 날짜·시간 잡기', dated: '클룩에서 날짜 잡기', pass: '클룩 모바일 바우처로 예약' } satisfies Record<TicketKind, string>,
  ticketShort: { timed: '클룩 시간대 보기', dated: '클룩 날짜 보기', pass: '클룩 가격 보기' } satisfies Record<TicketKind, string>,
  landmarkFactbar: { timed: '클룩에서 남은 시간대 보기', pass: '클룩에서 패스 가격 보기' },
  official: { hotel: '공식 위치·교통 안내', ticket: '공식 조건 보기' },
  internal: { hotels: '도시별 호텔 보기', tickets: '입장권 보기', hotel: '호텔 보기' },
  barKicker: { hotel: '무료취소 요금으로 먼저', ticket: '날짜·시간 먼저 잡기' },
} as const;

export const microcopy = {
  hotelChips: ['무료취소 요금제부터 확인', '캐시백 리워드 요금 확인', '독자 가격 동일'],
  /** '캐시백 리워드 요금 확인'은 1순위가 아고다일 때만 */
  ticketChips: ['바우처는 앱 예약내역에서', '취소 규정 상품별 확인', '독자 가격 동일'],
  stripFoot: '가격 동일 · 추가 비용 없음',
  nonAffiliateTag: '제휴 아님 · 비교용',
  hotelFineprint: '가격·재고·취소 조건은 결제 직전 판매처 화면에서 다시 확인하세요.',
  ticketFineprint: '가격·시간대·취소 조건은 결제 직전 판매처 화면에서 다시 확인하세요.',
  detailsSummary: { hotel: '선택 근거 · 예약 전 확인', ticket: '비교 방법·주의' },
  barCloseLabel: '예약 바로가기 닫기(이번 방문 동안 숨김)',
  barAffiliateMark: '제휴',
  esimUrgency: {
    text: '예약 즉시 확정되고 예약 당일부터 쓸 수 있어 공항에서 유심을 찾거나 줄 설 필요가 없습니다(소프트뱅크 5G·IIJ 도코모 4G LTE, 데이터 전용 1~30일, 가격은 실시간 확인).',
    source: claimSources['klook-esim'],
    sourceKey: 'klook-esim',
  },
} as const;

export const heroCopy = {
  home: {
    kicker: '출발 전부터 현지 일정까지 한 번에',
    deck: '준비물보다 먼저, 무료취소로 숙소·입장권부터 잡아두세요',
    lead: '준비물보다 먼저 사라지는 건 숙소와 지정 시간대입니다. 무료취소 요금으로 잡아두면 가격이 오르면 이득이고, 내리면 다시 예약하면 됩니다.',
    buttons: [
      { label: '도시별 호텔 가격 보기', href: '/hotels' },
      { label: '매진 잘 되는 입장권', href: '/tickets' },
    ],
    textLink: { label: '아고다 캐시백 받는 법 →', href: '/guide/agoda-cashback-reward-guide' },
  },
  homeBands: {
    hotels: { kicker: '출발일이 정해졌다면', title: '무료취소 요금으로 오늘 잡아둘 호텔', more: '8개 도시 전체 보기 →' },
    tickets: { kicker: '시간대가 먼저 찹니다', title: '매진 잘 되는 입장권부터 시간대 확보', more: '입장권·패스 전체 보기 →' },
  },
  city: {
    summaryRow: '예약 시작',
    sectionNote: '위치로 고른 뒤, 무료취소 요금부터 잡아두세요.',
    ticketsTitle: (cityName: string) => `${cityName} 입장권·패스, 남은 시간대 확인`,
    ticketsKicker: '지정 시간대·수량이 정해진 표부터',
  },
  guide: { stripHeading: '이 글의 결론대로 잡아두기', stripHeadingFallback: '일본 어디를 가든 먼저 잡아둘 것' },
  hotelsLead: (cityCount: number, hotelCount: number) =>
    `무료취소 요금으로 잡아두면 가격이 내려도 다시 예약할 수 있습니다. ${cityCount}개 도시 ${hotelCount}곳을 공항·역 출구·마지막 일정 기준으로 골랐습니다.`,
  ticketsLead: '시부야 스카이·팀랩처럼 입장 시간이 정해진 표는 원하는 시간대가 매진되면 살 수 없습니다. 날짜가 정해진 날 시간대부터 잡으세요.',
} as const;

export type Faq = { question: string; answer: string; sourceKey?: string; source?: CopySource };

export const bookingFaq: { hotels: Faq[]; tickets: Faq[] } = {
  hotels: [
    {
      question: '무료취소 요금이 뭔가요?',
      answer: "아고다·트립닷컴에서 '무료취소'로 표시된 요금입니다. 예약 화면에 적힌 기한까지는 수수료 없이 취소할 수 있어, 먼저 잡아두고 가격이 내리면 다시 예약할 수 있습니다. 기한과 조건은 숙소·요금제마다 다르니 결제 전에 확인하세요.",
      sourceKey: 'agoda-free-cancellation',
      source: claimSources['agoda-free-cancellation'],
    },
    {
      question: '제휴 링크로 예약하면 더 비싼가요?',
      answer: '아닙니다. 판매처 가격 그대로이며 독자가 내는 추가 비용은 없습니다. 이 사이트는 판매처로부터 일정액의 수수료를 받을 수 있고, 그 사실을 페이지 상단에 고지합니다.',
    },
    {
      question: '아고다 캐시백은 언제 신청하나요?',
      answer: '체크아웃 후 최대 60일이 지나야 신청이 열리고, 정해진 신청 기간을 넘기면 사라집니다. 신청은 아고다 앱에서만 할 수 있습니다. 자세한 순서는 아고다 캐시백 가이드에 정리했습니다.',
      sourceKey: 'agoda-cashback',
      source: claimSources['agoda-cashback'],
    },
    {
      question: '호텔스컴바인·호텔스닷컴 링크는 왜 작게 있나요?',
      answer: "두 곳은 이 사이트의 제휴처가 아닙니다. 같은 호텔 가격을 한 번 더 비교해 보시라고 남겨 둔 일반 검색 링크라, 눌러도 이 사이트가 받는 수수료는 없습니다. 그래서 제휴 버튼과 구분해 '제휴 아님 · 비교용'으로 작게 표시합니다.",
    },
    {
      question: "'편집부 1순위'는 무엇을 기준으로 정했나요?",
      answer: '판매처 순위나 평점이 아니라, 공항·역 출구와의 거리와 첫날·마지막 날 이동을 기준으로 이 사이트가 직접 정한 순서입니다.',
    },
  ],
  tickets: [
    {
      question: '바우처는 어떻게 받나요?',
      answer: "클룩 '바로확정' 상품은 예약 후 5분 안에 확정 메일과 바우처가 오고, 앱 예약내역에서도 볼 수 있습니다. 현장 제시 방식은 상품별 '사용방법'을 확인하세요.",
      sourceKey: 'klook-mobile-voucher',
      source: claimSources['klook-mobile-voucher'],
    },
    {
      question: '취소할 수 있나요?',
      answer: '상품마다 다릅니다. 클룩은 무료취소·조건부 취소·취소 불가로 나뉘니 예약 전에 상품 페이지의 취소 정책을 확인하세요.',
      sourceKey: 'klook-cancellation',
      source: claimSources['klook-cancellation'],
    },
    {
      question: '공식 사이트가 더 싸지 않나요?',
      answer: '그럴 수 있습니다. 시부야 스카이는 공식 웹 예매가 현장 창구보다 300엔 쌉니다. 같은 날짜·시간대·연령·취소 조건으로 공식가와 비교하는 방법은 할인 확인법(/deals)에 정리했습니다.',
      sourceKey: 'shibuya-sky-price',
      source: claimSources['shibuya-sky-price'],
    },
  ],
};
