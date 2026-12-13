import Image from 'next/image';
import { ArrowRight, BadgeCheck, ChevronDown, ExternalLink, Hourglass, ListChecks, Smartphone } from 'lucide-react';
import type { AffiliateLink } from '@/lib/affiliate-links';
import { ctaLabels, getTicketKind, microcopy, ticketUrgency } from '@/lib/booking-copy';
import type { TicketPick } from '@/lib/travel-data';
import { shortReason, sponsoredProps, ticketCtaLabel, ticketSeller } from './booking-utils';
import { TypoPanel } from './typo-panel';

export type TicketBookingCardProps = {
  ticket: TicketPick & { citySlug: string; cityName: string; cityLocalName?: string };
  affiliate: AffiliateLink;
  placement: string;
  compact?: boolean;
  tone?: 'light' | 'dark';
  priority?: boolean;
  headingLevel?: 'h2' | 'h3';
  /** 타일 한 줄 이유. 없으면 fit 앞부분(≥620 에서만 보임) */
  reason?: string;
  /** urgency 줄 대신 쓸 문장(예: /essentials eSIM). source 가 있으면 출처 링크를 붙인다. */
  note?: { text: string; source?: { url: string } };
};

export function TicketBookingCard({ ticket, affiliate, placement, compact = false, tone = 'light', priority = false, headingLevel = 'h3', reason, note }: TicketBookingCardProps) {
  if (!affiliate?.url) return null;
  const kind = getTicketKind(ticket.id);
  const urgency = ticketUrgency[ticket.id];
  const provider = ticketSeller(affiliate);
  const Heading = headingLevel;
  const dark = tone === 'dark';
  const link = sponsoredProps({ href: affiliate.url, provider: affiliate.provider, item: ticket.id, placement, tier: 1 });

  if (compact) {
    return (
      <article className={`bk-tile bk-tile--ticket${dark ? ' bk-tile--dark bk-on-dark' : ''}`}>
        {ticket.image ? (
          <div className="bk-tile__media">
            <Image src={ticket.image.src} alt={ticket.image.alt} fill sizes="(max-width: 619px) 50vw, (max-width: 899px) 33vw, 280px" />
            <span className="bk-pill bk-pill--on-photo bk-tile__provider">{provider}</span>
          </div>
        ) : (
          <TypoPanel kind="ticket" compact mark={ticket.cityLocalName} label={ticket.category} name={ticket.name} className="bk-tile__media" />
        )}
        <div className="bk-tile__body">
          <p className="bk-tile__meta">
            {ticket.cityName} · {ticket.category}
          </p>
          <Heading className="bk-tile__name">{ticket.name}</Heading>
          {urgency ? <p className="bk-tile__urgency">{urgency.short}</p> : null}
          <p className="bk-tile__reason">{shortReason(reason, ticket.fit)}</p>
          <a className={`bk-btn ${dark ? 'bk-btn--dark' : 'bk-btn--primary'} bk-tile__cta`} {...link}>
            <span className="bk-btn__label">{ticketCtaLabel(ticket.id, affiliate, 'short')}</span>
            <ArrowRight className="bk-btn__arrow" size={16} aria-hidden="true" />
          </a>
          <a className="bk-tile__alt" href={ticket.official.url} target="_blank" rel="noopener noreferrer">
            공식 조건 →
          </a>
        </div>
      </article>
    );
  }

  return (
    <article className={`bk-ticket${dark ? ' bk-ticket--dark bk-on-dark' : ''}`}>
      {ticket.image ? (
        <div className="bk-ticket__media">
          <Image
            src={ticket.image.src}
            alt={ticket.image.alt}
            fill
            sizes="(max-width: 899px) calc(100vw - 32px), 380px"
            preload={priority || undefined}
            loading={priority ? 'eager' : 'lazy'}
          />
          <span className="bk-pill bk-pill--on-photo bk-ticket__cat">{ticket.category}</span>
        </div>
      ) : (
        <TypoPanel kind="ticket" mark={ticket.cityLocalName} label={ticket.category} name={ticket.name} className="bk-ticket__media" />
      )}
      <div className="bk-ticket__body">
        <p className="bk-ticket__pills">
          <span className="bk-pill bk-pill--provider">{provider}</span>
        </p>
        <Heading className="bk-ticket__name">{ticket.name}</Heading>
        <p className="bk-ticket__fit">
          <strong>잘 맞는 경우</strong> {ticket.fit}
        </p>
        {note ? (
          <p className="bk-ticket__urgency">
            <Hourglass size={15} aria-hidden="true" />
            <span>
              {note.text}{' '}
              {note.source ? (
                <a href={note.source.url} target="_blank" rel="noopener noreferrer">
                  출처 ↗
                </a>
              ) : null}
            </span>
          </p>
        ) : urgency ? (
          <p className="bk-ticket__urgency">
            <Hourglass size={15} aria-hidden="true" />
            <span>
              {urgency.text}{' '}
              <a href={urgency.source.url} target="_blank" rel="noopener noreferrer">
                출처 ↗
              </a>
            </span>
          </p>
        ) : null}
        <details className="bk-ticket__more">
          <summary>
            {microcopy.detailsSummary.ticket}
            <ChevronDown className="bk-chevron" size={16} aria-hidden="true" />
          </summary>
          <dl className="bk-ticket__specs">
            <div>
              <dt>비교 방법</dt>
              <dd>{ticket.decision}</dd>
            </div>
            <div>
              <dt>주의</dt>
              <dd>{ticket.caution}</dd>
            </div>
          </dl>
        </details>
      </div>
      <div className="bk-ticket__actions">
        <a className={`bk-btn ${dark ? 'bk-btn--dark' : 'bk-btn--primary'} bk-btn--lg`} {...link}>
          <span className="bk-btn__label">{ticketCtaLabel(ticket.id, affiliate, 'primary')}</span>
          <ArrowRight className="bk-btn__arrow" size={18} aria-hidden="true" />
        </a>
        <ul className="bk-chips" aria-label="예약 전 알아둘 것">
          <li className={`bk-chip${dark ? ' bk-chip--dark' : ''}`}>
            <Smartphone size={13} aria-hidden="true" /> {microcopy.ticketChips[0]}
          </li>
          <li className={`bk-chip${dark ? ' bk-chip--dark' : ''}`}>
            <ListChecks size={13} aria-hidden="true" /> {microcopy.ticketChips[1]}
          </li>
          <li className={`bk-chip${dark ? ' bk-chip--dark' : ''}`}>
            <BadgeCheck size={13} aria-hidden="true" /> {microcopy.ticketChips[2]}
          </li>
        </ul>
        <a className="bk-ticket__official" href={ticket.official.url} target="_blank" rel="noopener noreferrer">
          {ctaLabels.official.ticket} <ExternalLink size={13} aria-hidden="true" />
        </a>
        <p className="bk-fineprint">{microcopy.ticketFineprint}</p>
      </div>
    </article>
  );
}

export default TicketBookingCard;
