import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BedDouble, Clock3, MapPin, PlaneLanding, Route, TicketCheck, TicketPercent } from 'lucide-react';
import { notFound } from 'next/navigation';
import { AffiliateDisclosure } from '@/components/booking/affiliate-disclosure';
import { BookingStickyBar } from '@/components/booking/booking-sticky-bar';
import { barLinkFromItem, getBookingHotel, getBookingTicket, resolveItem, sponsoredProps, type BookingHotel, type BookingTicket } from '@/components/booking/booking-utils';
import { HotelBookingCard } from '@/components/booking/hotel-booking-card';
import { TicketBookingCard } from '@/components/booking/ticket-booking-card';
import { CityUrgency, WhyBookNow } from '@/components/booking/why-book-now';
import { PageShell } from '@/components/site-shell';
import { SourceLink } from '@/components/source-link';
import { getHotelOffers, getTicketLink } from '@/lib/affiliate-links';
import { ctaLabels, getTicketKind, heroCopy } from '@/lib/booking-copy';
import { cities, getCity, getCityGuides, getGuide, landmarks } from '@/lib/travel-data';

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
  // 손으로 고른 대표 글(guideSlugs)을 페이지 상단에 먼저 노출한다. 지금까지는 페이지 맨 아래
  // 카드 목록에만 있어서 도시 허브에서 대표 글로 가는 내부링크가 약했다.
  const leadGuides = city.guideSlugs
    .map((slug) => getGuide(slug))
    .filter((guide): guide is NonNullable<typeof guide> => Boolean(guide))
    .slice(0, 3);

  // 링크가 있는 호텔·티켓만 예약 카드로 그린다(링크 없는 상품은 CTA 숨김 규칙 유지). 순위는 링크 있는 호텔 기준으로 다시 매긴다.
  const bookingHotels = city.hotels
    .map((hotel) => resolveItem({ id: hotel.id, type: 'hotel' }))
    .filter((entry) => entry?.kind === 'hotel')
    .map((entry) => getBookingHotel(entry!.id))
    .filter((hotel): hotel is BookingHotel => Boolean(hotel));
  const unlinkedHotelNotes = city.hotels.filter((hotel) => !bookingHotels.some((entry) => entry.id === hotel.id) && hotel.hookHeadline);
  const bookingTickets = city.tickets
    .filter((ticket) => getTicketLink(ticket.id)?.url)
    .map((ticket) => getBookingTicket(ticket.id))
    .filter((ticket): ticket is BookingTicket => Boolean(ticket));
  const topHotel = bookingHotels[0] ? resolveItem({ id: bookingHotels[0].id, type: 'hotel' }) : null;
  const topTicket = bookingTickets[0] ? resolveItem({ id: bookingTickets[0].id, type: 'ticket' }) : null;
  const topHotelPrimary = topHotel?.kind === 'hotel' ? topHotel.resolved.primary : undefined;
  const hasAffiliate = bookingHotels.length > 0 || bookingTickets.length > 0;

  const stickyBar = topHotel ? (
    <BookingStickyBar
      placement="sticky-city"
      primary={barLinkFromItem(topHotel)}
      secondary={topTicket ? barLinkFromItem(topTicket) : undefined}
    />
  ) : null;

  return (
    <PageShell after={stickyBar}>
      <div className="city-page" style={{ '--city-accent': city.accent } as React.CSSProperties}>
      <section className="detail-hero city-detail-hero">
        <div>
          <span className="city-watermark" aria-hidden="true">{city.localName}</span>
          <p className="breadcrumb"><Link href="/">홈</Link> / <Link href="/#cities">주요도시</Link> / {city.name}</p>
          {hasAffiliate && <AffiliateDisclosure scope="page" />}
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
          {topHotel?.kind === 'hotel' && topHotelPrimary && (
            <div>
              <BedDouble size={19} />
              <span className="bk-summary-cta">
                <span><strong>{heroCopy.city.summaryRow}</strong>{topHotel.hotel.name}</span>
                <a className="bk-btn bk-btn--primary" {...sponsoredProps({ href: topHotelPrimary.url, provider: topHotelPrimary.provider, item: topHotel.id, placement: 'city-summary', tier: 1 })}>
                  {/* .decision-summary span 규칙(회색 13px)이 버튼 라벨에 먹지 않게 되돌린다 */}
                  <span className="bk-btn__label" style={{ color: 'inherit', fontSize: 'inherit' }}>{ctaLabels.hotelPrimary(topHotelPrimary.provider === '트립닷컴' ? '트립닷컴' : '아고다')}</span>
                  <ArrowRight className="bk-btn__arrow" size={16} aria-hidden="true" />
                </a>
                {topTicket?.kind === 'ticket' && (
                  <a className="bk-summary-cta__alt" {...sponsoredProps({ href: topTicket.affiliate.url, provider: topTicket.affiliate.provider, item: topTicket.id, placement: 'city-summary', tier: 2 })}>
                    {topTicket.ticket.name} {getTicketKind(topTicket.id) === 'pass' ? '가격' : '날짜·시간'} 보기 →
                  </a>
                )}
              </span>
            </div>
          )}
        </aside>
      </section>

      <figure className="city-hero-visual">
        <Image src={city.image.src} alt={city.image.alt} width={1536} height={1024} sizes="(max-width: 620px) calc(100vw - 28px), 1180px" preload loading="eager" />
        <figcaption><span>{city.localName}</span>{city.image.caption}</figcaption>
      </figure>

      <div className="content-section" style={{ paddingTop: 0, paddingBottom: 0 }}>
        <CityUrgency citySlug={city.slug} />
      </div>

      {leadGuides.length > 0 && (
        <section className="content-section city-lead-guides" id="lead-guides">
          <div className="section-heading">
            <div><p className="kicker">먼저 읽을 글</p><h2>{city.name}에서 결정이 남는 질문</h2></div>
            <p className="section-note">이 도시의 숙소 위치·이동·입장권 기준을 먼저 정리한 글입니다. {city.name} 관련 글 {cityGuides.length}편은 <a href="#city-guides">아래 목록</a>에 이어집니다.</p>
          </div>
          <div className="simple-card-grid lead-guide-grid">
            {leadGuides.map((guide) => (
              <Link href={`/guide/${guide.slug}`} key={guide.slug}>
                <span>{guide.category}</span><h3>{guide.title}</h3><p>{guide.summary}</p>
                <strong>기준 보기 <ArrowRight size={16} /></strong>
              </Link>
            ))}
          </div>
        </section>
      )}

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

      <section className="content-section named-product-section" id="hotels" data-booking-cta-anchor="">
        <div className="section-heading">
          <div><p className="kicker">정확한 호텔명과 위치로 선택</p><h2>{city.name} 숙소 추천 & 핵심 조건 비교</h2></div>
          <p className="section-note">{heroCopy.city.sectionNote}</p>
        </div>
        {bookingHotels.length === 0 ? (
          <div className="stay-closing-card">
            <BedDouble size={22} />
            <div>
              <h2>{city.name} 숙소는 조건별 고르는 법으로 안내합니다</h2>
              <p>
                {city.name}은 개별 호텔 대신 인원·위치·온천·예산 조건으로 숙소를 좁히는 방법을 먼저 안내합니다.
                숙소 고르는 법 페이지에서 {city.name} 지역을 찾아 보세요.
              </p>
              <Link href="/stay" className="card-link">
                숙소 고르는 법 전체 보기 <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        ) : (
          <>
            <WhyBookNow variant="compact" set="hotel" reasonCity={city.slug} />
            <div className="bk-hub-city__list">
              {bookingHotels.map((hotel, index) => (
                <HotelBookingCard key={hotel.id} hotel={hotel} offers={getHotelOffers(hotel.id)} rank={index + 1} placement="city-hotels" />
              ))}
            </div>
          </>
        )}
        {unlinkedHotelNotes.map((hotel) => (
          <p className="bk-fineprint" key={hotel.id}><strong>{hotel.name}</strong> — {hotel.hookHeadline}</p>
        ))}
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

      {bookingTickets.length > 0 && (
      <section className="ticket-ledger" id="tickets">
        <div className="content-section">
          <div className="section-heading inverse">
            <div><p className="kicker">{heroCopy.city.ticketsKicker}</p><h2>{heroCopy.city.ticketsTitle(city.name)}</h2></div>
            <TicketCheck size={33} />
          </div>
          <div className="bk-ticket-grid">
            {bookingTickets.map((ticket) => (
              <TicketBookingCard key={ticket.id} ticket={ticket} affiliate={getTicketLink(ticket.id)!} placement="city-tickets" tone="dark" />
            ))}
          </div>
        </div>
      </section>
      )}

      <section className="content-section" id="city-guides">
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
