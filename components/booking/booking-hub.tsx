import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { ArrowUp, ShieldCheck } from 'lucide-react';
import { providerTrust, type TrustProvider } from '@/lib/booking-copy';
import { getHotelOffers, getTicketLink } from '@/lib/affiliate-links';
import { cities, universalTickets, type City } from '@/lib/travel-data';
import { getBookingHotel, getBookingTicket, resolveOffers, type BookingHotel, type BookingTicket } from './booking-utils';
import { HotelBookingCard } from './hotel-booking-card';
import { TicketBookingCard } from './ticket-booking-card';
import { CityUrgency } from './why-book-now';
import { PhotoBand } from './photo-hero';

export type HubProps = {
  citySlug?: string;
  limit?: number;
  compact?: boolean;
  placement: string;
  heading?: string;
  kicker?: string;
  showCityHeaders?: boolean;
  ids?: string[];
  /** compact 섹션 머리를 사진 밴드로(홈 #book-first). /images/hero/<key>.jpg */
  bandImage?: string;
  /** '전체 보기' 링크 문구. 기본 호텔 '8개 도시 전체 보기 →', 티켓 '입장권·패스 전체 보기 →'. false 면 숨김 */
  moreLabel?: string | false;
  /** 타일 그리드 변형: 3열(/deals) */
  columns?: 3 | 4;
  id?: string;
};

const JAPAN_HEADER = '/images/hero/home-tickets.jpg';

function hasHotelLink(id: string) {
  return Boolean(resolveOffers(getHotelOffers(id)).primary);
}

function hasTicketLink(id: string) {
  return Boolean(getTicketLink(id)?.url);
}

function linkedHotels(city: City): BookingHotel[] {
  return city.hotels
    .filter((h) => hasHotelLink(h.id))
    .map((h) => getBookingHotel(h.id))
    .filter((h): h is BookingHotel => Boolean(h));
}

function linkedTickets(list: { id: string }[]): BookingTicket[] {
  return list
    .filter((t) => hasTicketLink(t.id))
    .map((t) => getBookingTicket(t.id))
    .filter((t): t is BookingTicket => Boolean(t));
}

function slug(text: string) {
  return text.replace(/[^a-zA-Z0-9_-]/g, '');
}

function HubSection({
  id,
  kicker,
  heading,
  moreHref,
  moreLabel,
  bandImage,
  columns,
  children,
}: {
  id: string;
  kicker?: string;
  heading: string;
  moreHref: string;
  moreLabel: string | false;
  bandImage?: string;
  columns?: 3 | 4;
  children: ReactNode;
}) {
  const titleId = `${id}-title`;
  return (
    <section className="bk-hub" aria-labelledby={titleId}>
      {bandImage ? (
        <PhotoBand src={bandImage} kicker={kicker} title={heading} id={titleId} />
      ) : (
        <header className="bk-hub__head">
          <div>
            {kicker ? <p className="kicker">{kicker}</p> : null}
            <h2 id={titleId}>{heading}</h2>
          </div>
          {moreLabel ? (
            <Link className="bk-hub__more" href={moreHref}>
              {moreLabel}
            </Link>
          ) : null}
        </header>
      )}
      <div className={`bk-tiles${columns === 3 ? ' bk-tiles--3' : columns === 4 ? ' bk-tiles--4' : ''}`}>{children}</div>
      {bandImage && moreLabel ? (
        <p className="bk-hub__foot">
          <Link className="bk-hub__more" href={moreHref}>
            {moreLabel}
          </Link>
        </p>
      ) : null}
    </section>
  );
}

function CityHeader({ city, title, meta }: { city: { slug: string; localName: string; accent?: string; image: { src: string } }; title: string; meta: ReactNode }) {
  return (
    <header className="bk-hub-city__head bk-on-dark">
      <Image src={city.image.src} alt="" fill sizes="(max-width: 1180px) 100vw, 1180px" />
      <div className="bk-hub-city__copy">
        <span className="bk-hub-city__local">{city.localName}</span>
        <h2>{title}</h2>
        <p>{meta}</p>
      </div>
    </header>
  );
}

function BackToTop() {
  return (
    <a className="bk-hub-city__top" href="#hub-top">
      다른 도시 보기 <ArrowUp size={14} aria-hidden="true" />
    </a>
  );
}

/** 도시별 호텔. compact = 타일 그리드(홈·/stay·/deals), showCityHeaders = /hotels 도시 블록. 링크 없는 호텔은 빠진다. */
export function HotelHub({
  citySlug,
  limit,
  compact = false,
  placement,
  heading,
  kicker,
  showCityHeaders = false,
  ids,
  bandImage,
  moreLabel = '8개 도시 전체 보기 →',
  columns,
  id,
}: HubProps) {
  if (showCityHeaders) {
    const list = citySlug ? cities.filter((c) => c.slug === citySlug) : cities;
    const blocks = list.map((city) => ({ city, hotels: linkedHotels(city) })).filter((b) => b.hotels.length > 0);
    if (blocks.length === 0) return null;
    return (
      <div className="bk-hub-cities">
        {blocks.map(({ city, hotels }) => (
          <section key={city.slug} className="bk-hub-city" id={city.slug} style={{ '--city-accent': city.accent } as CSSProperties}>
            <CityHeader
              city={{ slug: city.slug, localName: city.localName, image: city.moodImage ?? city.image }}
              title={`${city.name} — 편집부 1순위 ${hotels[0].name}`}
              meta={
                <>
                  호텔 {hotels.length}곳 · <Link href={`/city/${city.slug}`}>도시 가이드 →</Link>
                </>
              }
            />
            <CityUrgency citySlug={city.slug} />
            <div className="bk-hub-city__list">
              {hotels.map((hotel, index) => (
                <HotelBookingCard key={hotel.id} hotel={hotel} offers={getHotelOffers(hotel.id)} rank={index + 1} placement={placement} />
              ))}
            </div>
            <BackToTop />
          </section>
        ))}
      </div>
    );
  }

  let hotels: BookingHotel[];
  if (ids && ids.length > 0) {
    hotels = ids
      .filter(hasHotelLink)
      .map((hid) => getBookingHotel(hid))
      .filter((h): h is BookingHotel => Boolean(h));
  } else if (citySlug) {
    const city = cities.find((c) => c.slug === citySlug);
    hotels = city ? linkedHotels(city) : [];
  } else {
    hotels = cities.map((c) => linkedHotels(c)[0]).filter((h): h is BookingHotel => Boolean(h));
  }
  if (limit) hotels = hotels.slice(0, limit);
  if (hotels.length === 0) return null;

  const sectionId = id ?? `bk-hub-hotels-${slug(placement)}`;
  const resolvedHeading = heading ?? '도시별 편집부 1순위 숙소';

  if (!compact) {
    return (
      <section className="bk-hub bk-hub--full" aria-labelledby={`${sectionId}-title`}>
        <header className="bk-hub__head">
          <div>
            {kicker ? <p className="kicker">{kicker}</p> : null}
            <h2 id={`${sectionId}-title`}>{resolvedHeading}</h2>
          </div>
          {moreLabel ? (
            <Link className="bk-hub__more" href="/hotels">
              {moreLabel}
            </Link>
          ) : null}
        </header>
        <div className="bk-hub-city__list">
          {hotels.map((hotel) => (
            <HotelBookingCard key={hotel.id} hotel={hotel} offers={getHotelOffers(hotel.id)} rank={hotelRank(hotel)} placement={placement} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <HubSection id={sectionId} kicker={kicker} heading={resolvedHeading} moreHref="/hotels" moreLabel={moreLabel} bandImage={bandImage} columns={columns}>
      {hotels.map((hotel) => (
        <HotelBookingCard key={hotel.id} hotel={hotel} offers={getHotelOffers(hotel.id)} rank={citySlug ? hotelRank(hotel) : undefined} placement={placement} compact />
      ))}
    </HubSection>
  );
}

/** 도시 안 편집부 순서(링크 있는 호텔 기준) */
function hotelRank(hotel: BookingHotel): number | undefined {
  const city = cities.find((c) => c.slug === hotel.citySlug);
  if (!city) return undefined;
  const index = linkedHotels(city).findIndex((h) => h.id === hotel.id);
  return index >= 0 ? index + 1 : undefined;
}

/** 도시별 입장권. compact = 타일 그리드, showCityHeaders = /tickets 도시 블록(+ 마지막 '일본 전역'). */
export function TicketHub({
  citySlug,
  limit,
  compact = false,
  placement,
  heading,
  kicker,
  showCityHeaders = false,
  ids,
  bandImage,
  moreLabel = '입장권·패스 전체 보기 →',
  columns,
  id,
}: HubProps) {
  if (showCityHeaders) {
    const list = citySlug ? cities.filter((c) => c.slug === citySlug) : cities;
    const blocks = list.map((city) => ({ city, tickets: linkedTickets(city.tickets) })).filter((b) => b.tickets.length > 0);
    const japan = citySlug && citySlug !== 'japan' ? [] : linkedTickets(universalTickets);
    if (blocks.length === 0 && japan.length === 0) return null;
    return (
      <div className="bk-hub-cities">
        {blocks.map(({ city, tickets }) => (
          <section key={city.slug} className="bk-hub-city" id={city.slug} style={{ '--city-accent': city.accent } as CSSProperties}>
            <CityHeader
              city={{ slug: city.slug, localName: city.localName, image: city.moodImage ?? city.image }}
              title={`${city.name} 입장권·패스`}
              meta={
                <>
                  {tickets.length}개 · <Link href={`/city/${city.slug}`}>도시 가이드 →</Link>
                </>
              }
            />
            <div className="bk-ticket-grid">
              {tickets.map((ticket) => (
                <TicketBookingCard key={ticket.id} ticket={ticket} affiliate={getTicketLink(ticket.id)!} placement={placement} />
              ))}
            </div>
            <BackToTop />
          </section>
        ))}
        {japan.length > 0 ? (
          <section className="bk-hub-city" id="japan">
            <CityHeader city={{ slug: 'japan', localName: '日本', image: { src: JAPAN_HEADER } }} title="일본 전역 입장권·패스" meta={<>{japan.length}개 · 통신·공항 열차·JR패스</>} />
            <div className="bk-ticket-grid">
              {japan.map((ticket) => (
                <TicketBookingCard key={ticket.id} ticket={ticket} affiliate={getTicketLink(ticket.id)!} placement={placement} />
              ))}
            </div>
            <BackToTop />
          </section>
        ) : null}
      </div>
    );
  }

  let tickets: BookingTicket[];
  if (ids && ids.length > 0) {
    tickets = linkedTickets(ids.map((tid) => ({ id: tid })));
  } else if (citySlug === 'japan') {
    tickets = linkedTickets(universalTickets);
  } else if (citySlug) {
    const city = cities.find((c) => c.slug === citySlug);
    tickets = city ? linkedTickets(city.tickets) : [];
  } else {
    tickets = cities.map((c) => linkedTickets(c.tickets)[0]).filter((t): t is BookingTicket => Boolean(t));
  }
  if (limit) tickets = tickets.slice(0, limit);
  if (tickets.length === 0) return null;

  const sectionId = id ?? `bk-hub-tickets-${slug(placement)}`;
  const resolvedHeading = heading ?? '매진 잘 되는 입장권부터 시간대 확보';

  if (!compact) {
    return (
      <section className="bk-hub bk-hub--full" aria-labelledby={`${sectionId}-title`}>
        <header className="bk-hub__head">
          <div>
            {kicker ? <p className="kicker">{kicker}</p> : null}
            <h2 id={`${sectionId}-title`}>{resolvedHeading}</h2>
          </div>
          {moreLabel ? (
            <Link className="bk-hub__more" href="/tickets">
              {moreLabel}
            </Link>
          ) : null}
        </header>
        <div className="bk-ticket-grid">
          {tickets.map((ticket) => (
            <TicketBookingCard key={ticket.id} ticket={ticket} affiliate={getTicketLink(ticket.id)!} placement={placement} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <HubSection id={sectionId} kicker={kicker} heading={resolvedHeading} moreHref="/tickets" moreLabel={moreLabel} bandImage={bandImage} columns={columns}>
      {tickets.map((ticket) => (
        <TicketBookingCard key={ticket.id} ticket={ticket} affiliate={getTicketLink(ticket.id)!} placement={placement} compact />
      ))}
    </HubSection>
  );
}

/** /hotels·/tickets 도시 점프 칩(sticky 아님, 가로 스크롤 없음). */
export function CityJumpNav({ kind, label = '도시 바로가기' }: { kind: 'hotels' | 'tickets'; label?: string }) {
  const items =
    kind === 'hotels'
      ? cities.filter((c) => linkedHotels(c).length > 0).map((c) => ({ slug: c.slug, name: c.name }))
      : [
          ...cities.filter((c) => linkedTickets(c.tickets).length > 0).map((c) => ({ slug: c.slug, name: c.name })),
          ...(linkedTickets(universalTickets).length > 0 ? [{ slug: 'japan', name: '일본 전역' }] : []),
        ];
  if (items.length === 0) return null;
  return (
    <nav className="bk-jump" aria-label={label}>
      {items.map((item) => (
        <a key={item.slug} href={`#${item.slug}`}>
          {item.name}
        </a>
      ))}
    </nav>
  );
}

export default HotelHub;

/** /deals 예약처 신뢰 블록(SPEC §5-5 providerTrust). 근거 링크는 sponsored 가 아닌 일반 출처 링크다. */
export function ProviderTrust({
  kicker = '예약처별로 확인된 조건',
  heading = '아고다·클룩·트립닷컴, 확인된 조건',
  id = 'provider-trust',
}: {
  kicker?: string;
  heading?: string;
  id?: string;
}) {
  const titleId = `${id}-title`;
  const entries = Object.entries(providerTrust) as [TrustProvider, (typeof providerTrust)[TrustProvider]][];
  return (
    <section className="bk-why bk-why--full" id={id} aria-labelledby={titleId}>
      <header className="bk-why__head">
        <p className="bk-why__kicker">{kicker}</p>
        <h2 id={titleId} className="bk-why__title">
          {heading}
        </h2>
      </header>
      <ul className="bk-why__list">
        {entries.map(([provider, trust]) => {
          const sources = [trust.source, ...(trust.extraSources ?? [])].filter((source): source is NonNullable<typeof source> => Boolean(source));
          return (
            <li key={provider} className="bk-why__item">
              <ShieldCheck className="bk-why__icon" size={20} aria-hidden="true" />
              <div className="bk-why__content">
                <h3 className="bk-why__item-title">
                  {provider} · {trust.headline}
                </h3>
                <p className="bk-why__body">{trust.points.join(' · ')}</p>
                {sources.length > 0 ? (
                <p className="bk-why__source">
                  {sources.map((source, index) => (
                    <span key={source.url}>
                      {index > 0 ? ' · ' : null}
                      <a href={source.url} target="_blank" rel="noopener noreferrer">
                        출처 · {source.label} · 확인 {source.checkedAt}
                      </a>
                    </span>
                  ))}
                </p>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** /hotels·/tickets JSON-LD 용: 링크가 있는(화면에 실제로 렌더되는) 호텔·티켓 목록 */
export function listLinkedHotels(): BookingHotel[] {
  return cities.flatMap((city) => linkedHotels(city));
}

export function listLinkedTickets(): BookingTicket[] {
  return [...cities.flatMap((city) => linkedTickets(city.tickets)), ...linkedTickets(universalTickets)];
}
