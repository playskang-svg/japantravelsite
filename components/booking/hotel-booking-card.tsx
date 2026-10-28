import Image from 'next/image';
import type { CSSProperties } from 'react';
import { ArrowRight, BadgeCheck, CalendarCheck, ChevronDown, ExternalLink, MapPin, Wallet } from 'lucide-react';
import type { HotelOtaOffer } from '@/lib/affiliate-links';
import { ctaLabels, microcopy } from '@/lib/booking-copy';
import type { HotelPick } from '@/lib/travel-data';
import { compareProps, firstSentence, pad2, providerLabel, resolveOffers, shortReason, sponsoredProps } from './booking-utils';
import { TypoPanel } from './typo-panel';

export type HotelBookingCardProps = {
  hotel: HotelPick & { citySlug: string; cityName: string; cityLocalName?: string; cityAccent?: string };
  offers: HotelOtaOffer[];
  rank?: number;
  placement: string;
  compact?: boolean;
  /** LCP 후보일 때만(페이지당 1장). 기본 lazy */
  priority?: boolean;
  headingLevel?: 'h2' | 'h3';
  /** 타일 한 줄 이유(글 매핑 highlightReason). 없으면 fit 앞부분 */
  reason?: string;
};

function compareLabel(provider: HotelOtaOffer['provider']) {
  if (provider === '호텔스컴바인' || provider === '호텔스닷컴') return ctaLabels.hotelCompareLink[provider];
  return `${provider}에서 보기`;
}

export function HotelBookingCard({ hotel, offers, rank, placement, compact = false, priority = false, headingLevel = 'h3', reason }: HotelBookingCardProps) {
  const { primary, secondary, compare } = resolveOffers(offers);
  const Heading = headingLevel;
  const accentStyle = hotel.cityAccent ? ({ '--city-accent': hotel.cityAccent } as CSSProperties) : undefined;
  const primaryProvider = primary?.provider === '트립닷컴' ? '트립닷컴' : '아고다';

  if (compact) {
    return (
      <article className="bk-tile bk-tile--hotel" style={accentStyle}>
        {hotel.image ? (
          <div className="bk-tile__media">
            <Image src={hotel.image.src} alt={hotel.image.alt} fill sizes="(max-width: 619px) 50vw, (max-width: 899px) 33vw, 280px" />
            {rank ? (
              <span className="bk-rank" aria-hidden="true">
                {pad2(rank)}
              </span>
            ) : null}
            {primary ? <span className="bk-pill bk-pill--on-photo bk-tile__provider">{providerLabel(primary.provider)}</span> : null}
          </div>
        ) : (
          <TypoPanel kind="hotel" compact mark={hotel.cityLocalName} label={hotel.area} name={hotel.localName || hotel.name} nameLang="en" rank={rank} accent={hotel.cityAccent} className="bk-tile__media" />
        )}
        <div className="bk-tile__body">
          <p className="bk-tile__meta">
            {hotel.cityName} · {hotel.area}
          </p>
          <Heading className="bk-tile__name">{hotel.name}</Heading>
          <p className="bk-tile__reason">{shortReason(reason, hotel.fit)}</p>
          {primary ? (
            <a className="bk-btn bk-btn--primary bk-tile__cta" {...sponsoredProps({ href: primary.url, provider: primary.provider, item: hotel.id, placement, tier: 1 })}>
              <span className="bk-btn__label">{primaryProvider === '아고다' ? ctaLabels.hotelPrimaryShort : '트립닷컴 가격 보기'}</span>
              <ArrowRight className="bk-btn__arrow" size={16} aria-hidden="true" />
            </a>
          ) : null}
          {secondary ? (
            <a className="bk-tile__alt" {...sponsoredProps({ href: secondary.url, provider: secondary.provider, item: hotel.id, placement, tier: 2 })}>
              {secondary.provider === '트립닷컴' ? ctaLabels.hotelSecondaryTile : `${secondary.provider} 비교 →`}
            </a>
          ) : null}
        </div>
      </article>
    );
  }

  const label = rank ? (rank === 1 ? `01 · 편집부 1순위 — ${hotel.area}` : `${pad2(rank)} · ${hotel.area}`) : hotel.area;
  const hasAffiliate = Boolean(primary);

  return (
    <article className={`bk-hotel${rank === 1 ? ' bk-hotel--top' : ''}`} data-rank={rank} style={accentStyle}>
      {hotel.image ? (
        <div className="bk-hotel__media">
          <Image
            src={hotel.image.src}
            alt={hotel.image.alt}
            fill
            sizes="(max-width: 899px) calc(100vw - 32px), 320px"
            preload={priority || undefined}
            loading={priority ? 'eager' : 'lazy'}
          />
          {rank ? (
            <span className="bk-rank" aria-hidden="true">
              {pad2(rank)}
            </span>
          ) : null}
          <span className="bk-hotel__area bk-pill bk-pill--on-photo">
            <MapPin size={12} aria-hidden="true" /> {hotel.area}
          </span>
          {hotel.ratingSource && hotel.rating ? (
            <a className="bk-hotel__rating bk-pill bk-pill--on-photo" href={hotel.ratingSource.url} target="_blank" rel="noopener noreferrer">
              {hotel.rating} · 아고다 투숙객 평점 · 확인 {hotel.ratingSource.checkedAt}
            </a>
          ) : null}
        </div>
      ) : (
        <TypoPanel kind="hotel" mark={hotel.cityLocalName} label={hotel.area} name={hotel.localName || hotel.name} nameLang="en" rank={rank} accent={hotel.cityAccent} className="bk-hotel__media" />
      )}
      <div className="bk-hotel__body">
        <p className={`bk-hotel__label${rank && rank > 1 ? ' bk-hotel__label--muted' : ''}`}>{label}</p>
        {hotel.localName ? (
          <p className="bk-hotel__local" lang="en">
            {hotel.localName}
          </p>
        ) : null}
        <Heading className="bk-hotel__name">{hotel.name}</Heading>
        <p className="bk-hotel__hook">{firstSentence(hotel.decision)}</p>
        <dl className="bk-hotel__specs">
          <div>
            <dt>이런 일정에 맞음</dt>
            <dd>{hotel.fit}</dd>
          </div>
        </dl>
        <details className="bk-hotel__more">
          <summary>
            {microcopy.detailsSummary.hotel}
            <ChevronDown className="bk-chevron" size={16} aria-hidden="true" />
          </summary>
          <dl className="bk-hotel__specs">
            <div>
              <dt>선택 근거</dt>
              <dd>{hotel.decision}</dd>
            </div>
            <div>
              <dt>예약 전 확인</dt>
              <dd>{hotel.caution}</dd>
            </div>
          </dl>
        </details>
      </div>
      <div className="bk-hotel__actions">
        {primary ? (
          <>
            <p className="bk-hotel__via">
              <span className="bk-pill bk-pill--provider">{providerLabel(primary.provider)}</span> 1순위 예약처
            </p>
            <a className="bk-btn bk-btn--primary bk-btn--lg" {...sponsoredProps({ href: primary.url, provider: primary.provider, item: hotel.id, placement, tier: 1 })}>
              <span className="bk-btn__label">{ctaLabels.hotelPrimary(primaryProvider)}</span>
              <ArrowRight className="bk-btn__arrow" size={18} aria-hidden="true" />
            </a>
            <ul className="bk-chips" aria-label="예약 전 알아둘 것">
              <li className="bk-chip">
                <CalendarCheck size={13} aria-hidden="true" /> {microcopy.hotelChips[0]}
              </li>
              {primary.provider === '아고다' ? (
                <li className="bk-chip">
                  <Wallet size={13} aria-hidden="true" /> {microcopy.hotelChips[1]}
                </li>
              ) : null}
              <li className="bk-chip">
                <BadgeCheck size={13} aria-hidden="true" /> {microcopy.hotelChips[2]}
              </li>
            </ul>
          </>
        ) : null}
        {secondary ? (
          <a className="bk-btn bk-btn--outline" {...sponsoredProps({ href: secondary.url, provider: secondary.provider, item: hotel.id, placement, tier: 2 })}>
            {secondary.provider === '트립닷컴' ? ctaLabels.hotelSecondary : `${secondary.provider} 가격 비교`}
          </a>
        ) : null}
        {hasAffiliate && compare.length > 0 ? (
          <details className="bk-compare">
            <summary>
              {compare.length === 2 ? ctaLabels.hotelCompareSummary : `다른 예약처 ${compare.length}곳 비교(제휴 아님)`}
              <ChevronDown className="bk-chevron" size={16} aria-hidden="true" />
            </summary>
            <ul>
              {compare.map((offer) => (
                <li key={offer.provider}>
                  <a {...compareProps({ href: offer.url, provider: offer.provider, item: hotel.id, placement })}>{compareLabel(offer.provider)} ↗</a>{' '}
                  <span className="bk-tag">{microcopy.nonAffiliateTag}</span>
                </li>
              ))}
            </ul>
          </details>
        ) : null}
        <a className="bk-hotel__official" href={hotel.official.url} target="_blank" rel="noopener noreferrer">
          {ctaLabels.official.hotel} <ExternalLink size={13} aria-hidden="true" />
        </a>
        <p className="bk-fineprint">{microcopy.hotelFineprint}</p>
      </div>
    </article>
  );
}

export default HotelBookingCard;
