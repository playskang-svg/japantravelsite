import React from 'react';
import Link from 'next/link';
import { ArrowRight, Building2, ExternalLink, Sparkles, TicketCheck } from 'lucide-react';
import { getAffiliateLink } from '@/lib/affiliate-links';
import type { GuideAffiliateItem } from '@/lib/guide-affiliate-mapping';
import { getHotel, getTicket } from '@/lib/travel-data';

interface Props {
  items: GuideAffiliateItem[];
  title?: string;
  description?: string;
}

export function AffiliateRecommendations({
  items,
  title = '함께 준비하면 편한 숙소 & 필수 입장권',
  description = '글의 일정 및 추천 조건에 맞춰 세시간전 제휴(아고다·클룩)로 바로 연결되는 공식 예약처입니다.',
}: Props) {
  const resolvedItems = items
    .map((item) => {
      const affiliate = getAffiliateLink(item.id);
      if (!affiliate) return null;

      if (item.type === 'hotel') {
        const hotel = getHotel(item.id);
        if (!hotel) return null;
        return {
          ...item,
          affiliate,
          data: hotel,
          kind: 'hotel' as const,
        };
      } else {
        const ticket = getTicket(item.id);
        if (!ticket) return null;
        return {
          ...item,
          affiliate,
          data: ticket,
          kind: 'ticket' as const,
        };
      }
    })
    .filter(Boolean);

  if (resolvedItems.length === 0) return null;

  return (
    <section className="affiliate-recs-section" id="affiliate-picks">
      <div className="affiliate-recs-header">
        <div className="affiliate-recs-badge">
          <Sparkles size={15} />
          <span>실전 예약 가이드</span>
        </div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>

      <div className="affiliate-recs-grid">
        {resolvedItems.map((item) => {
          if (!item) return null;
          const { affiliate, data, kind, highlightReason } = item;
          const isHotel = kind === 'hotel';

          return (
            <article key={item.id} className={`affiliate-card affiliate-card--${kind}`}>
              <div className="affiliate-card-top">
                <span className="affiliate-kind-pill">
                  {isHotel ? <Building2 size={13} /> : <TicketCheck size={13} />}
                  {isHotel ? '추천 숙소' : '필수 티켓'}
                </span>
                <span className={`affiliate-provider-pill provider-${affiliate.provider}`}>
                  {affiliate.provider}
                </span>
              </div>

              <div className="affiliate-card-body">
                <h3 className="affiliate-card-title">{data.name}</h3>
                {isHotel && 'localName' in data && (
                  <p className="affiliate-card-local">{data.localName}</p>
                )}
                {highlightReason && (
                  <p className="affiliate-card-highlight">
                    <strong>추천 포인트:</strong> {highlightReason}
                  </p>
                )}
                <p className="affiliate-card-fit">
                  <span>적합</span> {data.fit}
                </p>
              </div>

              <div className="affiliate-card-actions">
                {isHotel && affiliate.offers && affiliate.offers.length > 1 ? (
                  <div className="affiliate-ota-multi-box">
                    <span className="affiliate-ota-box-title">플랫폼별 실시간 최저가 비교</span>
                    <div className="affiliate-ota-pills-grid">
                      {affiliate.offers.map((offer) => (
                        <a
                          key={offer.provider}
                          href={offer.url}
                          target="_blank"
                          rel="sponsored noopener noreferrer"
                          className={`affiliate-ota-pill-btn ota-btn--${
                            offer.provider === '아고다' ? 'agoda' :
                            offer.provider === '트립닷컴' ? 'tripcom' :
                            offer.provider === '호텔스컴바인' ? 'hotelscombined' : 'hotelscom'
                          } ${offer.isPrimary ? 'is-primary' : ''}`}
                        >
                          <span className="ota-pill-brand">{offer.provider}</span>
                          <span className="ota-pill-label">{offer.label}</span>
                          <ArrowRight size={13} />
                        </a>
                      ))}
                    </div>
                  </div>
                ) : (
                  <a
                    href={affiliate.url}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="affiliate-primary-btn"
                  >
                    <span>{affiliate.label ?? (isHotel ? '아고다 최저가 확인' : '클룩 최저가 확인')}</span>
                    <ArrowRight size={16} />
                  </a>
                )}

                {'official' in data && data.official && (
                  <a
                    href={data.official.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="affiliate-official-link"
                  >
                    <span>공식 정보</span>
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <div className="affiliate-legal-notice">
        <small>
          ※ 본 페이지의 제휴 링크를 통해 예약 또는 구매가 발생할 경우 사이트 운영자에게 일정 수수료가 지급될 수 있으며,
          이용자에게 추가 부담되는 비용은 전혀 없습니다.
        </small>
      </div>
    </section>
  );
}
