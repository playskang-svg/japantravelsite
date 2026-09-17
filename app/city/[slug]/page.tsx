import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BedDouble, Building2, CheckCircle2, Clock3, ExternalLink, MapPin, PlaneLanding, Route, Sparkles, Star, TicketCheck, TicketPercent } from 'lucide-react';
import { notFound } from 'next/navigation';
import { PageShell } from '@/components/site-shell';
import { SourceLink } from '@/components/source-link';
import { getAffiliateLink, getHotelOffers } from '@/lib/affiliate-links';
import { cities, getCity, getCityGuides, landmarks } from '@/lib/travel-data';

export function generateStaticParams() {
  return cities.map((city) => ({ slug: city.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const city = getCity((await params).slug);
  if (!city) return {};
  return {
    title: `${city.name} 여행 가이드 | 숙소·교통·랜드마크·할인`,
    description: `${city.name} 여행에서 숙소 위치, 공항 이동, 랜드마크, 할인과 준비물을 실제 선택 기준으로 정리했습니다.`,
    openGraph: { title: `${city.name} 여행 가이드`, description: city.intro, images: [{ url: city.image.src, alt: city.image.alt }] },
    twitter: { title: `${city.name} 여행 가이드`, description: city.intro, images: [{ url: city.image.src, alt: city.image.alt }] },
  };
}

export default async function CityPage({ params }: { params: Promise<{ slug: string }> }) {
  const city = getCity((await params).slug);
  if (!city) notFound();
  const cityLandmarks = landmarks.filter((item) => city.landmarkSlugs.includes(item.slug));
  const cityGuides = getCityGuides(city);

  return (
    <PageShell>
      <div className="city-page" style={{ '--city-accent': city.accent } as React.CSSProperties}>
      <section className="detail-hero city-detail-hero">
        <div>
          <span className="city-watermark" aria-hidden="true">{city.localName}</span>
          <p className="breadcrumb"><Link href="/">홈</Link> / <Link href="/#cities">주요도시</Link> / {city.name}</p>
          <p className="kicker">{city.localName} · {city.label}</p>
          <h1>{city.name} 여행에서<br />먼저 결정할 것</h1>
          <p>{city.intro}</p>
          <div className="tag-row">{city.idealFor.map((tag) => <span key={tag}>{tag}</span>)}</div>
        </div>
        <aside className="decision-summary">
          <h2>한눈에 판단</h2>
          <div><Clock3 size={19} /><span><strong>권장 체류</strong>{city.stay}</span></div>
          <div><PlaneLanding size={19} /><span><strong>공항 이동</strong>{city.airport}</span></div>
          <div><Route size={19} /><span><strong>핵심 원칙</strong>첫날과 마지막 날의 이동을 숙소 선택에 함께 반영하세요.</span></div>
        </aside>
      </section>

      <figure className="city-hero-visual">
        <Image src={city.image.src} alt={city.image.alt} width={1536} height={1024} sizes="(max-width: 620px) calc(100vw - 28px), 1180px" priority />
        <figcaption><span>{city.localName}</span>{city.image.caption}</figcaption>
      </figure>

      <section className="content-section two-column-section">
        <div>
          <p className="kicker">숙소 지역 선택</p>
          <h2>{city.name}에서 어디에 묵을까?</h2>
          <div className="area-table">
            {city.areas.map((area) => (
              <article key={area.name}>
                <h3>{area.name}</h3>
                <p><strong>잘 맞는 경우</strong>{area.fit}</p>
                <p><strong>주의</strong>{area.caution}</p>
              </article>
            ))}
          </div>
        </div>
        <aside className="side-note">
          <BedDouble size={27} />
          <h3>호텔 이름보다 출구를 보세요</h3>
          <p>같은 역세권이라도 엘리베이터가 있는 출구, 횡단보도, 경사, 밤 귀가 동선에 따라 체감 거리가 달라집니다.</p>
        </aside>
      </section>

      <section className="paper-section">
        <div className="content-section">
          <div className="section-heading">
            <div><p className="kicker">결정 포인트</p><h2>여행 전에 답해야 할 세 가지</h2></div>
          </div>
          <div className="decision-grid">
            {city.decisions.map((item, index) => (
              <article key={item.title}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.answer}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section named-product-section" id="hotels">
        <div className="section-heading">
          <div><p className="kicker">정확한 호텔명과 위치로 선택</p><h2>{city.name} 숙소 추천 & 핵심 조건 비교</h2></div>
          <p className="section-note">평점 순위가 아니라 공항·역 출구·마지막 일정에 맞는지 직접 확인하고 선택합니다.</p>
        </div>
        {city.hotels.length === 0 ? (
          <div className="stay-closing-card">
            <BedDouble size={22} />
            <div>
              <h2>{city.name} 숙소는 조건별 고르는 법으로 안내합니다</h2>
              <p>
                아직 {city.name}의 개별 호텔 비교표는 준비 중입니다. 대신 인원·위치·온천·예산 조건으로 숙소를 좁히는 방법을 정리한 페이지에서
                {city.name} 지역을 검색해 보세요.
              </p>
              <Link href="/stay" className="card-link">
                숙소 고르는 법 전체 보기 <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        ) : (
        <div className="hotel-showcase-list">
          {city.hotels.map((hotel) => {
            const offers = getHotelOffers(hotel.id);
            return (
              <article key={hotel.id} className="hotel-showcase-card">
                <div className="hotel-card-media">
                  {hotel.image && (
                    <div className="hotel-image-wrapper">
                      <Image
                        src={hotel.image.src}
                        alt={hotel.image.alt}
                        width={640}
                        height={360}
                        className="hotel-thumb-img"
                        sizes="(max-width: 768px) 100vw, (max-width: 1080px) 300px, 340px"
                      />
                      {hotel.hookBadge && (
                        <span className="hotel-media-hook-badge">{hotel.hookBadge}</span>
                      )}
                    </div>
                  )}
                  <div className="hotel-media-footer">
                    <span className="hotel-area-badge">
                      <Building2 size={13} />
                      {hotel.area}
                    </span>
                    {hotel.rating && (
                      <span className="hotel-rating-badge">
                        <Star size={12} className="star-icon" />
                        <strong>{hotel.rating}</strong>
                      </span>
                    )}
                  </div>
                </div>

                <div className="hotel-card-body">
                  <div className="hotel-title-group">
                    <span className="hotel-local-name">{hotel.localName}</span>
                    <h3 className="hotel-korean-name">{hotel.name}</h3>
                  </div>

                  {hotel.hookHeadline && (
                    <div className="hotel-hook-banner">
                      <Sparkles size={15} className="sparkle-icon" />
                      <p>{hotel.hookHeadline}</p>
                    </div>
                  )}

                  {hotel.perks && hotel.perks.length > 0 && (
                    <ul className="hotel-perks-list">
                      {hotel.perks.map((perk) => (
                        <li key={perk}>
                          <CheckCircle2 size={13} className="perk-check-icon" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <dl className="hotel-specs-list">
                    <div><dt>이런 일정에 맞음</dt><dd>{hotel.fit}</dd></div>
                    <div><dt>선택 근거</dt><dd>{hotel.decision}</dd></div>
                    <div><dt>예약 전 확인</dt><dd>{hotel.caution}</dd></div>
                  </dl>
                </div>

                <div className="hotel-card-actions">
                  {/* 제휴 판매처 링크가 아직 없는 도시는 비교 버튼 영역을 통째로 감춘다.
                      빈 버튼 자리가 남으면 가격을 비교해 준다고 오해하게 만든다. */}
                  {offers.length > 0 && (
                  <>
                  <div className="hotel-action-header">
                    <span className="hotel-compare-badge">실시간 최저가 비교</span>
                    {hotel.reviewCount && <small className="review-meta">{hotel.reviewCount}</small>}
                  </div>

                  <div className="hotel-ota-group">
                    {offers.map((offer) => (
                      <a
                        key={offer.provider}
                        className={`hotel-ota-btn ota-btn--${
                          offer.provider === '아고다' ? 'agoda' :
                          offer.provider === '트립닷컴' ? 'tripcom' :
                          offer.provider === '호텔스컴바인' ? 'hotelscombined' : 'hotelscom'
                        } ${offer.isPrimary ? 'is-primary' : ''}`}
                        href={offer.url}
                        target="_blank"
                        rel="sponsored noopener noreferrer"
                      >
                        <span className="ota-btn-label">{offer.label}</span>
                        <ArrowRight size={14} className="ota-btn-arrow" />
                      </a>
                    ))}
                  </div>

                  {hotel.ctaSubtext && (
                    <p className="hotel-cta-urgency">⚡ {hotel.ctaSubtext}</p>
                  )}
                  </>
                  )}

                  <a
                    href={hotel.official.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hotel-official-link"
                  >
                    <span>공식 위치·교통 안내</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
        )}
      </section>

      {city.tickets.length > 0 && (
      <section className="ticket-ledger" id="tickets">
        <div className="content-section">
          <div className="section-heading inverse">
            <div><p className="kicker">세시간전에서 찾을 정확한 상품명</p><h2>{city.name} 입장권·패스 비교 목록</h2></div>
            <TicketCheck size={33} />
          </div>
          <div className="ticket-product-grid">
            {city.tickets.map((ticket) => {
              const affiliate = getAffiliateLink(ticket.id);
              return (
                <article key={ticket.id}>
                  <span>{ticket.category}</span>
                  <h3>{ticket.name}</h3>
                  <p><strong>잘 맞는 경우</strong>{ticket.fit}</p>
                  <p><strong>비교 방법</strong>{ticket.decision}</p>
                  <p className="ticket-caution"><strong>주의</strong>{ticket.caution}</p>
                  <div>
                    {affiliate && (
                      <a className="affiliate-cta light" href={affiliate.url} target="_blank" rel="sponsored noopener noreferrer">
                        {affiliate.label ?? `${affiliate.provider} 실시간 요금조회`} <ArrowRight size={15} />
                      </a>
                    )}
                    <a href={ticket.official.url} target="_blank" rel="noopener noreferrer">공식 조건 <ExternalLink size={14} /></a>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="affiliate-ledger-note">제휴 버튼이 표시되는 경우 사이트 운영자가 수수료를 받을 수 있습니다. 가격·재고·취소 조건은 결제 직전 판매처에서 다시 확인하세요.</p>
        </div>
      </section>
      )}

      <section className="content-section">
        <div className="section-heading">
          <div><p className="kicker">{city.name} 관련 글 {cityLandmarks.length + cityGuides.length}편</p><h2>소개보다 방문 판단에 필요한 정보</h2></div>
        </div>
        <div className="simple-card-grid">
          {cityLandmarks.map((item) => (
            <Link href={`/landmark/${item.slug}`} key={item.slug}>
              <span>{item.category}</span><h3>{item.name}</h3><p>{item.summary}</p>
              <strong>운영·예약·할인 보기 <ArrowRight size={16} /></strong>
            </Link>
          ))}
          {cityGuides.map((item) => (
            <Link href={`/guide/${item.slug}`} key={item.slug}>
              <span>{item.category}</span><h3>{item.title}</h3><p>{item.summary}</p>
              <strong>상황별 답 보기 <ArrowRight size={16} /></strong>
            </Link>
          ))}
        </div>
      </section>

      {city.deal && (
        <section className="content-section feature-deal">
          <TicketPercent size={30} />
          <div><p className="kicker">현재 확인된 공식 할인·패스</p><h2>{city.deal.title}</h2><p>{city.deal.summary}</p><small>{city.deal.conditions}</small></div>
          <SourceLink source={city.deal.source} />
        </section>
      )}

      <section className="content-section source-section">
        <div><MapPin size={23} /><h2>공식 출처</h2><p>운영·교통·가격은 변할 수 있어 결제 직전 다시 확인하세요.</p></div>
        <div>{city.sources.map((source) => <SourceLink source={source} key={source.url} />)}</div>
      </section>
      </div>
    </PageShell>
  );
}
