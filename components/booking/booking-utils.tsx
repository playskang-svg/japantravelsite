// 예약 컴포넌트 공용 유틸(서버·클라이언트 공용, React 훅 없음).
// SPEC §3 "링크 해석 유틸" — resolveHotelOffers 는 SPEC 상 lib/booking-copy.ts 자리지만,
// 이번 단계 파일 소유권(components/booking/*)에 맞춰 여기에 둔다.
import { getAffiliateLink, getHotelOffers, getTicketLink, type AffiliateLink, type HotelOtaOffer } from '@/lib/affiliate-links';
import { ctaLabels, getTicketKind } from '@/lib/booking-copy';
import type { GuideAffiliateItem } from '@/lib/guide-affiliate-mapping';
import { getCity, getHotel, getTicket, type HotelPick, type TicketPick } from '@/lib/travel-data';

export type ProviderSlug = 'agoda' | 'trip' | 'klook' | 'hotelscombined' | 'hotelscom' | 'unknown';

export function providerSlug(provider: string | undefined): ProviderSlug {
  switch (provider) {
    case '아고다':
      return 'agoda';
    case '트립닷컴':
      return 'trip';
    case '클룩':
    case '세시간전':
      return 'klook';
    case '호텔스컴바인':
      return 'hotelscombined';
    case '호텔스닷컴':
      return 'hotelscom';
    default:
      return 'unknown';
  }
}

/** 화면에 보이는 제공처 이름. 세시간전 단축 링크로 연결되는 입장권은 클룩 상품이다. */
/** 입장권 카드에 보여 줄 판매처. seller 가 있으면 그것(유심사 등), 없으면 providerLabel. */
export function ticketSeller(affiliate: Pick<AffiliateLink, 'provider' | 'seller'> | undefined): string {
  return affiliate?.seller ?? (providerLabel(affiliate?.provider) || '클룩');
}

/** 입장권 버튼 문구. 클룩이 아닌 판매처(유심사 eSIM 등)에 '클룩 모바일 바우처' 문구가 붙지 않게 한다. */
export function ticketCtaLabel(id: string, affiliate: Pick<AffiliateLink, 'provider' | 'seller' | 'label'> | undefined, variant: 'primary' | 'short'): string {
  const seller = ticketSeller(affiliate);
  if (seller !== '클룩') return variant === 'primary' ? (affiliate?.label ?? `${seller} 가격 보기`) : `${seller} 가격 보기`;
  const kind = getTicketKind(id);
  return variant === 'primary' ? ctaLabels.ticketPrimary[kind] : ctaLabels.ticketShort[kind];
}

export function providerLabel(provider: string | undefined): string {
  if (provider === '세시간전') return '클룩';
  return provider ?? '';
}

export const SPONSORED_REL = 'sponsored noopener noreferrer';
export const COMPARE_REL = 'noopener noreferrer';

/** 제휴 a 태그 속성 세트(SPEC §3 공통 링크 속성) */
export function sponsoredProps(opts: { href: string; provider: string | undefined; item: string; placement: string; tier: 1 | 2 }) {
  return {
    href: opts.href,
    target: '_blank',
    rel: SPONSORED_REL,
    'data-provider': providerSlug(opts.provider),
    'data-item': opts.item,
    'data-placement': opts.placement,
    'data-tier': String(opts.tier),
  } as const;
}

/** 비제휴 비교 링크(호텔스컴바인·호텔스닷컴) 속성 세트. sponsored 를 붙이지 않는다. */
export function compareProps(opts: { href: string; provider: string; item: string; placement: string }) {
  return {
    href: opts.href,
    target: '_blank',
    rel: COMPARE_REL,
    'data-provider': providerSlug(opts.provider),
    'data-item': opts.item,
    'data-placement': opts.placement,
    'data-tier': '3',
    'data-track': 'compare',
  } as const;
}

const AFFILIATE_HOTEL_PROVIDERS = new Set<HotelOtaOffer['provider']>(['아고다', '트립닷컴']);

export type ResolvedHotelOffers = { primary?: HotelOtaOffer; secondary?: HotelOtaOffer; compare: HotelOtaOffer[] };

/**
 * 1순위: isPrimary 표시가 있는 제휴 offer, 없으면 아고다 → 트립닷컴.
 * 2순위: 1순위가 아닌 제휴 offer. compare: 호텔스컴바인·호텔스닷컴(1·2순위가 될 수 없다).
 */
export function resolveOffers(offers: HotelOtaOffer[]): ResolvedHotelOffers {
  const affiliate = offers.filter((o) => AFFILIATE_HOTEL_PROVIDERS.has(o.provider) && o.url);
  const compare = offers.filter((o) => !AFFILIATE_HOTEL_PROVIDERS.has(o.provider) && o.url);
  const primary =
    affiliate.find((o) => o.isPrimary) ?? affiliate.find((o) => o.provider === '아고다') ?? affiliate.find((o) => o.provider === '트립닷컴');
  const secondary = affiliate.find((o) => o !== primary);
  return { primary, secondary, compare };
}

export function resolveHotelOffers(hotelId: string): ResolvedHotelOffers {
  return resolveOffers(getHotelOffers(hotelId));
}

export type BookingHotel = HotelPick & { citySlug: string; cityName: string; cityLocalName?: string; cityAccent?: string };
export type BookingTicket = TicketPick & { citySlug: string; cityName: string; cityLocalName?: string };

export function getBookingHotel(id: string): BookingHotel | undefined {
  const hotel = getHotel(id);
  if (!hotel) return undefined;
  const city = getCity(hotel.citySlug);
  return { ...hotel, cityLocalName: city?.localName, cityAccent: city?.accent };
}

export function getBookingTicket(id: string): BookingTicket | undefined {
  const ticket = getTicket(id);
  if (!ticket) return undefined;
  const city = getCity(ticket.citySlug);
  return { ...ticket, cityLocalName: city?.localName ?? (ticket.citySlug === 'japan' ? '日本' : undefined) };
}

export type ResolvedItem =
  | { kind: 'hotel'; id: string; reason?: string; hotel: BookingHotel; offers: HotelOtaOffer[]; resolved: ResolvedHotelOffers }
  | { kind: 'ticket'; id: string; reason?: string; ticket: BookingTicket; affiliate: AffiliateLink };

/** 링크가 있는 아이템만 해석한다. 링크 없는 상품은 CTA 를 숨기므로 null. */
export function resolveItem(item: GuideAffiliateItem): ResolvedItem | null {
  if (!getAffiliateLink(item.id)) return null;
  if (item.type === 'hotel') {
    const hotel = getBookingHotel(item.id);
    if (!hotel) return null;
    const offers = getHotelOffers(item.id);
    const resolved = resolveOffers(offers);
    if (!resolved.primary) return null;
    return { kind: 'hotel', id: item.id, reason: item.highlightReason, hotel, offers, resolved };
  }
  const ticket = getBookingTicket(item.id);
  const affiliate = getTicketLink(item.id);
  if (!ticket || !affiliate || !affiliate.url) return null;
  return { kind: 'ticket', id: item.id, reason: item.highlightReason, ticket, affiliate };
}

export function resolveItems(items: GuideAffiliateItem[]): ResolvedItem[] {
  const seen = new Set<string>();
  const out: ResolvedItem[] = [];
  for (const item of items) {
    if (seen.has(item.id)) continue;
    const r = resolveItem(item);
    if (r) {
      seen.add(item.id);
      out.push(r);
    }
  }
  return out;
}

/** reason 이 없으면 fit 앞 40자 + '…' */
export function shortReason(reason: string | undefined, fit: string): string {
  if (reason) return reason;
  return fit.length > 40 ? `${fit.slice(0, 40).trimEnd()}…` : fit;
}

/** decision 의 첫 문장 */
export function firstSentence(text: string): string {
  const m = text.match(/^[\s\S]*?[.!?。](?=\s|$)/);
  return (m ? m[0] : text).trim();
}

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}

type BarLinkOut = { href: string; label: string; provider?: string; itemId?: string; name?: string; kicker?: string };

/**
 * 해석된 아이템 → BookingStickyBar 의 primary/secondary 링크.
 * 호텔: '아고다 가격 보기'(kicker '무료취소 요금으로 먼저'), 티켓: 짧은 라벨(kicker '날짜·시간 먼저 잡기').
 */
export function barLinkFromItem(item: ResolvedItem, labels: { hotel?: string; ticket?: string } = {}): BarLinkOut {
  if (item.kind === 'hotel') {
    const primary = item.resolved.primary;
    const isTrip = primary?.provider === '트립닷컴';
    return {
      href: primary?.url ?? '',
      label: labels.hotel ?? (isTrip ? '트립닷컴 가격 보기' : '아고다 가격 보기'),
      provider: primary?.provider,
      itemId: item.id,
      name: item.hotel.name,
      kicker: '무료취소 요금으로 먼저',
    };
  }
  return {
    href: item.affiliate.url,
    label: labels.ticket ?? ticketCtaLabel(item.id, item.affiliate, 'short'),
    provider: item.affiliate.provider,
    itemId: item.id,
    name: item.ticket.name,
    kicker: '날짜·시간 먼저 잡기',
  };
}

/** 글 페이지 하단 바 props: strip 1번 = primary, 2번 = secondary. 아이템이 없으면 undefined. */
export function guideBarProps(items: GuideAffiliateItem[], placement = 'sticky-guide') {
  const resolved = resolveItems(items).slice(0, 2);
  if (resolved.length === 0) return undefined;
  const primary = barLinkFromItem(resolved[0]);
  const second = resolved[1] ? barLinkFromItem(resolved[1]) : undefined;
  return {
    primary,
    secondary: second ? { href: second.href, label: second.label, provider: second.provider, itemId: second.itemId } : undefined,
    placement,
    hideOnDesktop: true,
  };
}
