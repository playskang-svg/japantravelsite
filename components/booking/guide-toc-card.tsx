import { ArrowRight } from 'lucide-react';
import { ctaLabels, getTicketKind, microcopy } from '@/lib/booking-copy';
import type { GuideAffiliateItem } from '@/lib/guide-affiliate-mapping';
import { resolveItem, shortReason, sponsoredProps, ticketCtaLabel } from './booking-utils';

export type GuideTocCardProps = {
  /** strip 1번 아이템(getGuideBookingContext().stripItems[0]) */
  item: GuideAffiliateItem | undefined;
  placement?: string;
};

/** 글 목차(.article-toc) 맨 아래 미니 카드. ≥900 에서만 보인다(SPEC §3-10). */
export function GuideTocCard({ item, placement = 'guide-toc' }: GuideTocCardProps) {
  if (!item) return null;
  const resolved = resolveItem(item);
  if (!resolved) return null;

  let href: string;
  let provider: string | undefined;
  let name: string;
  let fit: string;
  let label: string;
  if (resolved.kind === 'hotel') {
    const primary = resolved.resolved.primary;
    if (!primary) return null;
    href = primary.url;
    provider = primary.provider;
    name = resolved.hotel.name;
    fit = resolved.hotel.fit;
    label = primary.provider === '트립닷컴' ? '트립닷컴 가격 보기' : ctaLabels.hotelPrimaryShort;
  } else {
    href = resolved.affiliate.url;
    provider = resolved.affiliate.provider;
    name = resolved.ticket.name;
    fit = resolved.ticket.fit;
    label = ticketCtaLabel(resolved.id, resolved.affiliate, 'short');
  }

  return (
    <div className="bk-toc-card">
      <p className="bk-toc-card__kicker">먼저 잡아둘 것</p>
      <p className="bk-toc-card__name">{name}</p>
      <p className="bk-toc-card__reason">{shortReason(resolved.reason, fit)}</p>
      <a className="bk-btn bk-btn--primary" {...sponsoredProps({ href, provider, item: resolved.id, placement, tier: 1 })}>
        <span className="bk-btn__label">{label}</span>
        <ArrowRight className="bk-btn__arrow" size={16} aria-hidden="true" />
      </a>
      <p className="bk-fineprint">{microcopy.stripFoot}</p>
    </div>
  );
}

export default GuideTocCard;
