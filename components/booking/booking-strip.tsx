import Image from 'next/image';
import { ArrowRight, Building2, ShieldCheck, TicketCheck } from 'lucide-react';
import { ctaLabels, getTicketKind, microcopy } from '@/lib/booking-copy';
import type { GuideAffiliateItem } from '@/lib/guide-affiliate-mapping';
import { providerLabel, resolveItems, shortReason, sponsoredProps, ticketCtaLabel, ticketSeller, type ResolvedItem } from './booking-utils';

export type BookingStripProps = {
  items: GuideAffiliateItem[];
  heading?: string;
  placement: string;
  id?: string;
};

function StripCell({ item, placement }: { item: ResolvedItem; placement: string }) {
  if (item.kind === 'hotel') {
    const { hotel, resolved } = item;
    const primary = resolved.primary;
    if (!primary) return null;
    const secondary = resolved.secondary;
    const primaryProvider = primary.provider === '트립닷컴' ? '트립닷컴' : '아고다';
    return (
      <li className="bk-strip__cell">
        <div className="bk-strip__row1">
          {hotel.image ? (
            <span className="bk-strip__thumb">
              <Image src={hotel.image.src} alt="" width={56} height={56} sizes="56px" />
            </span>
          ) : (
            <span className="bk-strip__thumb bk-strip__thumb--typo" aria-hidden="true">
              <Building2 size={22} />
            </span>
          )}
          <div className="bk-strip__meta">
            <p className="bk-strip__pills">
              <span className="bk-pill bk-pill--kind">숙소</span>
              <span className="bk-pill bk-pill--provider">{providerLabel(primary.provider)}</span>
            </p>
            <h3 className="bk-strip__name">{hotel.name}</h3>
            <p className="bk-strip__reason">{shortReason(item.reason, hotel.fit)}</p>
          </div>
        </div>
        <a className="bk-btn bk-btn--primary bk-strip__cta" {...sponsoredProps({ href: primary.url, provider: primary.provider, item: hotel.id, placement, tier: 1 })}>
          <span className="bk-btn__label">{ctaLabels.hotelPrimary(primaryProvider)}</span>
          <ArrowRight className="bk-btn__arrow" size={16} aria-hidden="true" />
        </a>
        <p className="bk-strip__foot">
          <span className="bk-strip__same">
            <ShieldCheck size={13} aria-hidden="true" /> {microcopy.stripFoot}
          </span>
          {secondary ? (
            <a className="bk-strip__alt" {...sponsoredProps({ href: secondary.url, provider: secondary.provider, item: hotel.id, placement, tier: 2 })}>
              {secondary.provider === '트립닷컴' ? ctaLabels.hotelSecondaryStrip : `${secondary.provider} 가격도 비교 →`}
            </a>
          ) : null}
        </p>
      </li>
    );
  }

  const { ticket, affiliate } = item;
  return (
    <li className="bk-strip__cell">
      <div className="bk-strip__row1">
        {ticket.image ? (
          <span className="bk-strip__thumb">
            <Image src={ticket.image.src} alt="" width={56} height={56} sizes="56px" />
          </span>
        ) : (
          <span className="bk-strip__thumb bk-strip__thumb--typo" aria-hidden="true">
            <TicketCheck size={22} />
          </span>
        )}
        <div className="bk-strip__meta">
          <p className="bk-strip__pills">
            <span className="bk-pill bk-pill--kind">입장권</span>
            <span className="bk-pill bk-pill--provider">{ticketSeller(affiliate)}</span>
          </p>
          <h3 className="bk-strip__name">{ticket.name}</h3>
          <p className="bk-strip__reason">{shortReason(item.reason, ticket.fit)}</p>
        </div>
      </div>
      <a className="bk-btn bk-btn--primary bk-strip__cta" {...sponsoredProps({ href: affiliate.url, provider: affiliate.provider, item: ticket.id, placement, tier: 1 })}>
        <span className="bk-btn__label">{ticketCtaLabel(ticket.id, affiliate, 'primary')}</span>
        <ArrowRight className="bk-btn__arrow" size={16} aria-hidden="true" />
      </a>
      <p className="bk-strip__foot">
        <span className="bk-strip__same">
          <ShieldCheck size={13} aria-hidden="true" /> {microcopy.stripFoot}
        </span>
        <a className="bk-strip__alt" href={ticket.official.url} target="_blank" rel="noopener noreferrer">
          공식 조건 →
        </a>
      </p>
    </li>
  );
}

/** 글 상단 컴팩트 2칸(SPEC §3-4). 링크 있는 아이템만 최대 2개. 0개면 null. */
export function BookingStrip({ items, heading, placement, id = 'booking-strip' }: BookingStripProps) {
  const resolved = resolveItems(items).slice(0, 2);
  if (resolved.length === 0) return null;
  const titleId = `${id}-title`;
  return (
    <section className={`bk-strip${resolved.length === 1 ? ' bk-strip--single' : ''}`} id={id} data-booking-cta-anchor="" aria-labelledby={titleId}>
      <h2 className="bk-strip__title" id={titleId}>
        {heading ?? '이 글의 결론대로 잡아두기'}
      </h2>
      <ul className="bk-strip__list">
        {resolved.map((item) => (
          <StripCell key={item.id} item={item} placement={placement} />
        ))}
      </ul>
    </section>
  );
}

export default BookingStrip;
