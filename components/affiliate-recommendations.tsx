import { getTicketLink } from '@/lib/affiliate-links';
import type { GuideAffiliateItem } from '@/lib/guide-affiliate-mapping';
import { AffiliateDisclosure } from '@/components/booking/affiliate-disclosure';
import { resolveItems } from '@/components/booking/booking-utils';
import { HotelBookingCard } from '@/components/booking/hotel-booking-card';
import { TicketBookingCard } from '@/components/booking/ticket-booking-card';
import { WhyBookNow } from '@/components/booking/why-book-now';

interface Props {
  items: GuideAffiliateItem[];
  title?: string;
  description?: string;
  /** GA4 placement. 글 하단 'guide-recs', 랜드마크 'landmark-recs' 등 */
  placement?: string;
  kicker?: string;
  /** 최대 카드 수(기본 4) */
  max?: number;
  /** 상단 strip 에 이미 쓴 id. 남는 게 2개 미만이면 제외 전 목록에서 채운다. */
  excludeIds?: string[];
  /** WhyBookNow compact 표시. 기본: placement 가 'guide-recs' 일 때만 */
  showWhy?: boolean;
}

/**
 * 제휴 추천 카드(SPEC §3-11). 기존 시그니처(items·title·description)는 유지하고,
 * 내부는 새 예약 카드(HotelBookingCard·TicketBookingCard compact)로 렌더하는 래퍼다.
 */
export function AffiliateRecommendations({
  items,
  title = '예약까지 마무리하기',
  description = '무료취소 요금으로 잡아두면 가격이 내려도 다시 예약하면 됩니다. 제휴 링크로 예약해도 가격은 같습니다.',
  placement = 'guide-recs',
  kicker = '이 글의 일정에 맞춘 예약처',
  max = 4,
  excludeIds = [],
  showWhy,
}: Props) {
  const all = resolveItems(items);
  const excluded = new Set(excludeIds);
  let picked = all.filter((item) => !excluded.has(item.id)).slice(0, max);
  if (picked.length < 2) {
    const ids = new Set(picked.map((item) => item.id));
    picked = [...picked, ...all.filter((item) => !ids.has(item.id))].slice(0, Math.min(max, Math.max(2, picked.length)));
  }
  if (picked.length === 0) return null;

  const why = showWhy ?? placement === 'guide-recs';

  return (
    <section className="bk-recs" id="affiliate-picks" data-booking-cta-anchor="" aria-labelledby="affiliate-picks-title">
      <header className="bk-recs__head">
        {kicker ? <p className="kicker">{kicker}</p> : null}
        <h2 id="affiliate-picks-title">{title}</h2>
        {description ? <p>{description}</p> : null}
      </header>
      {why ? <WhyBookNow variant="compact" set="all" /> : null}
      <div className="bk-tiles bk-tiles--2">
        {picked.map((item) =>
          item.kind === 'hotel' ? (
            <HotelBookingCard key={item.id} hotel={item.hotel} offers={item.offers} placement={placement} reason={item.reason} compact />
          ) : (
            <TicketBookingCard key={item.id} ticket={item.ticket} affiliate={getTicketLink(item.id) ?? item.affiliate} placement={placement} reason={item.reason} compact />
          ),
        )}
      </div>
      <AffiliateDisclosure compact scope={placement.startsWith('guide') ? 'guide' : 'page'} />
    </section>
  );
}

export default AffiliateRecommendations;
