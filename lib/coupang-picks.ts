/**
 * 쿠팡파트너스 제휴 상품(psa1226 / 파트너 ID AF8819972) — link.coupang.com 단축링크만 사용한다.
 * 링크 원본: dashboard/data/coupang_links_psa1226.json 의 "japan.noluga.com" 항목(2026-11-14 발급).
 * 글별 배치: COUPANG_PICKS 의 afterSection 번째 섹션 바로 뒤(본문 중간~결론 앞)에 카드로 그린다.
 */
export type CoupangItem = {
  key: string;
  name: string;
  /** 발급 시점 참고가(원). 가격은 바뀔 수 있어 카드에 확인일과 함께 표시한다. */
  price: number;
  img: string;
  href: string;
};

export type CoupangPickConfig = {
  /** 이 번호의 sections[] 바로 뒤에 카드를 둔다(0부터). */
  afterSection: number;
  /** lead: 버튼 바로 앞 한 줄(클릭할 이유). */
  picks: { key: string; lead: string }[];
};

export const COUPANG_CHECKED_AT = '2026.11.14';

export const COUPANG_ITEMS: Record<string, CoupangItem> = {
  adapter: { key: 'adapter', name: "코드웨이 돼지코 변환 플러그 (2개)", price: 8800, img: 'https://thumbnail13.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/7d4f8b56-8310-43b3-861c-69818988f0216866347123444039646.png', href: 'https://link.coupang.com/a/iFQRywcYHQ' },
  multi: { key: 'multi', name: "플라이토 여행용 USB 2포트 멀티어댑터", price: 7500, img: 'https://thumbnail6.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/72577627935281-be906e6f-f0bf-41f6-a77a-824bf33f270d.jpg', href: 'https://link.coupang.com/a/iFQRzmraDI' },
  carrier: { key: 'carrier', name: "브라이튼 브이 여행용 확장형 캐리어", price: 47400, img: 'https://thumbnail14.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/950314985859492-71291ad3-2bef-4287-9d99-477d5b18e7ad.jpg', href: 'https://link.coupang.com/a/iFQRz0WVCC' },
  powerbank: { key: 'powerbank', name: "팬톤 PD 22.5W 10000mAh 보조배터리", price: 18900, img: 'https://thumbnail13.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/a1b0/57d9ec7e0337e5bae389aa591edf5a09c8e556b738cefc533de6331a960e.jpg', href: 'https://link.coupang.com/a/iFQRAy0Nem' },
  pouch: { key: 'pouch', name: "다감컴퍼니 여행용 파우치 7종 세트", price: 7230, img: 'https://thumbnail13.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/0d17/02ef9bb4c87009865574599af8293e6d95690ed482b5947c541ede81d2c1.jpg', href: 'https://link.coupang.com/a/iFQRBlUGdM' },
  neckpillow: { key: 'neckpillow', name: "마이워니 에어 목베개", price: 16400, img: 'https://thumbnail3.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/29722801989009-10592f37-4ca9-4bbe-8942-c6b50d1a4d01.jpg', href: 'https://link.coupang.com/a/iFQRB5ku16' },
  toiletry: { key: 'toiletry', name: "정리여왕 여행용 세면도구 파우치 3p", price: 5800, img: 'https://thumbnail13.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/d253/ea941cc8099e2fe17faac5e32806ea7139c06632573828cf2046048f2b2e.jpg', href: 'https://link.coupang.com/a/iFQREu7O5Q' },
  powerbank20k: { key: 'powerbank20k', name: "팬톤 22.5W PD 케이블 일체형 보조배터리 20000mAh", price: 26900, img: 'https://thumbnail13.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/09ee/fd67541f2f55de4e6b141964414281d73e8c81c12322af16132f2e23d9cb.jpg', href: 'https://link.coupang.com/a/jnOdEDKlP2' },
  guidebook: { key: 'guidebook', name: "2026~2027 리얼 도쿄 (한빛라이프)", price: 18900, img: 'https://t2a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2026/01/06/11/3/7071c1b4-faee-4544-b3d7-fe215821a217.jpg', href: 'https://link.coupang.com/a/iFQRFhJ6Xc' },
};

export const COUPANG_PICKS: Record<string, CoupangPickConfig> = {
  'japan-powerbank-10000-vs-20000': {
    afterSection: 0,
    picks: [
      { key: 'powerbank', lead: "하루 일정에 휴대폰 1대를 한두 번 충전하는 정도라면 가벼운 10000mAh(약 37Wh)로 충분한지 먼저 비교해 보세요." },
      { key: 'powerbank20k', lead: "둘이 함께 쓰거나 밤늦게까지 지도·카메라를 켜 둔다면 20000mAh(약 74Wh)를 보세요. 100Wh 이하라 기내 반입 기준 안입니다." },
    ],
  },
  'japan-powerbank-two-carry-on': {
    afterSection: 1,
    picks: [
      { key: 'powerbank', lead: "2개를 챙길 계획이라면 본체에 mAh와 Wh가 함께 찍힌 제품인지 확인하고 고르세요. 표기가 없으면 보안검색에서 설명하기 어렵습니다." },
    ],
  },
  'tokyo-power-adapter-necessity': {
    afterSection: 0,
    picks: [
      { key: 'adapter', lead: "충전기에 100~240V가 적혀 있다면 변압기 없이 이 돼지코(110V 11자 변환)만 있으면 됩니다." },
      { key: 'multi', lead: "호텔 콘센트가 적을 때 휴대폰과 보조배터리를 함께 꽂으려면 USB 포트가 있는 멀티어댑터를 비교해 보세요." },
    ],
  },
  'japan-taxfree-refund-method-november-2026': {
    afterSection: 4,
    picks: [
      { key: 'carrier', lead: "면세 쇼핑으로 짐이 늘 것 같다면, 귀국 짐 여유를 위해 확장형 캐리어를 비교해 보세요." },
      { key: 'pouch', lead: "영수증·여권 사본·구매품을 파우치로 나눠 두면 공항 카운터에서 꺼내기 편합니다." },
    ],
  },
  'japan-tax-free-name-match': {
    afterSection: 0,
    picks: [
      { key: 'pouch', lead: "여권·결제 카드·영수증을 한 파우치에 모아 두면 면세 카운터에서 명의를 확인받을 때 찾기 쉽습니다." },
      { key: 'carrier', lead: "면세로 산 물건까지 담으면 귀국 짐이 늘 수 있어요. 용량을 늘릴 수 있는 캐리어를 비교해 보세요." },
    ],
  },
  'beppu-onsen-menstruation-policy': {
    afterSection: 1,
    picks: [
      { key: 'toiletry', lead: "객실 온천이나 가족탕을 쓸 때 필요한 세면용품·생리용품을 따로 담아 두면 짐에서 꺼내기 편합니다." },
    ],
  },
  'japan-coin-locker-finder-apps': {
    afterSection: 2,
    picks: [
      { key: 'pouch', lead: "큰 짐은 락커에 넣고 여권·지갑·충전기만 파우치에 따로 챙기면 하루 동선이 가벼워집니다." },
      { key: 'powerbank', lead: "빈자리 앱과 지도를 계속 켜 두는 날에는 배터리가 빨리 줄 수 있어 보조배터리를 비교해 보세요." },
    ],
  },
  'japan-bus-coin-change-machine': {
    afterSection: 2,
    picks: [
      { key: 'pouch', lead: "동전과 교통카드를 작은 파우치에 따로 두면 버스에서 내릴 때 허둥대지 않고 꺼낼 수 있습니다." },
    ],
  },
  'japan-liquid-jelly-carry-on': {
    afterSection: 0,
    picks: [
      { key: 'toiletry', lead: "기내 반입이 애매한 세면용품·젤리류는 위탁 수하물용 파우치에 따로 모아 두면 공항에서 다시 싸지 않아도 됩니다." },
    ],
  },
  'japan-passport-validity': {
    afterSection: 1,
    picks: [
      { key: 'pouch', lead: "여권과 항공권·숙소 예약 확인서를 한 파우치에 모아 두면 공항과 입국 심사에서 바로 꺼낼 수 있습니다." },
    ],
  },
  'kakaopay-paypay-japan-usage': {
    afterSection: 0,
    picks: [
      { key: 'powerbank', lead: "결제·지도·번역을 휴대폰 하나로 하면 배터리가 빨리 닳을 수 있어요. 결제 직전에 꺼지지 않게 보조배터리를 비교해 보세요." },
    ],
  },
  'japan-golf-trip-cost-checklist': {
    afterSection: 1,
    picks: [
      { key: 'carrier', lead: "골프백은 따로 부치더라도 의류·신발은 캐리어에 담게 되니, 용량이 늘어나는 모델을 비교해 보세요." },
      { key: 'toiletry', lead: "라운드 뒤 씻을 용품을 따로 파우치에 담아 두면 짐 풀기가 쉽습니다." },
    ],
  },
  'japan-small-town-direct-flight-pick': {
    afterSection: 1,
    picks: [
      { key: 'neckpillow', lead: "이른 아침이나 늦은 밤 비행기를 탄다면 기내에서 쉬어 갈 때 목베개가 도움이 됩니다." },
      { key: 'powerbank', lead: "지도·번역 앱을 오래 켜 두는 날을 대비해 보조배터리 용량과 무게를 비교해 보세요." },
    ],
  },
  'tokyo-illumination-2026-dates-free-spots': {
    afterSection: 4,
    picks: [
      { key: 'powerbank', lead: "야외에서 사진과 지도를 오래 쓰는 밤이라 배터리가 빨리 줄 수 있어, 보조배터리를 챙길지 비교해 보세요." },
      { key: 'guidebook', lead: "일루미네이션 전후 도쿄 동선을 더 짜고 싶다면 도쿄 가이드북을 비교해 보세요." },
    ],
  },
  'japan-voltage-plug-adapter': {
    afterSection: 1,
    picks: [
      { key: 'adapter', lead: "기기 전압 표기가 100~240V인지 먼저 확인하고, 플러그 모양만 맞지 않을 때 쓰는 변환 플러그입니다." },
      { key: 'multi', lead: "휴대폰·보조배터리를 한 콘센트에서 함께 충전한다면 USB 포트가 있는 멀티어댑터를 비교해 보세요." },
    ],
  },
  'japan-onsen-trip-first-timer-guide': {
    afterSection: 5,
    picks: [
      { key: 'toiletry', lead: "온천에 가져갈 작은 수건과 세면용품을 따로 담아 두려면 파우치 크기와 구성을 비교해 보세요." },
    ],
  },
  'japan-luggage-weight-check': {
    afterSection: 0,
    picks: [
      { key: 'carrier', lead: "집에서 무게를 재 보고 짐이 빠듯하다면 확장형 캐리어의 용량과 자체 무게를 비교해 보세요." },
      { key: 'pouch', lead: "파우치는 부피 정리용이라 무게는 줄지 않는다는 점만 알고 고르세요." },
    ],
  },
};

export function getCoupangPicks(slug: string) {
  const config = COUPANG_PICKS[slug];
  if (!config) return null;
  const picks = config.picks.flatMap((pick) => {
    const item = COUPANG_ITEMS[pick.key];
    return item ? [{ item, lead: pick.lead }] : [];
  });
  return picks.length > 0 ? { afterSection: config.afterSection, picks } : null;
}
