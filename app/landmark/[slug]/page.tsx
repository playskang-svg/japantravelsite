import type { Metadata } from 'next';
import { Accessibility, ArrowRight, BadgeJapaneseYen, Clock3, MapPin, TicketCheck, TriangleAlert } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AffiliateRecommendations } from '@/components/affiliate-recommendations';
import { AffiliateDisclosure } from '@/components/booking/affiliate-disclosure';
import { BookingStickyBar } from '@/components/booking/booking-sticky-bar';
import { barLinkFromItem, resolveItem, resolveItems, sponsoredProps } from '@/components/booking/booking-utils';
import { PageShell } from '@/components/site-shell';
import { SourceLink } from '@/components/source-link';
import { ctaLabels, getTicketKind } from '@/lib/booking-copy';
import type { GuideAffiliateItem } from '@/lib/guide-affiliate-mapping';
import { cities, getLandmark, landmarks } from '@/lib/travel-data';

/** 랜드마크별 예약 묶음(SPEC §4-4). 대표 티켓 → 보조 티켓 → 인근 호텔. 링크 없는 항목은 렌더 단계에서 빠진다. */
const landmarkBooking: Record<string, { ticket: string; hotel: string; recs: GuideAffiliateItem[] }> = {
  'shibuya-sky': {
    ticket: 'shibuya-sky-ticket',
    hotel: 'shibuya-excel-hotel-tokyu',
    recs: [
      { id: 'shibuya-excel-hotel-tokyu', type: 'hotel', highlightReason: '시부야 스카이에서 걸어서 돌아오기 짧은 시부야역 위 호텔' },
      { id: 'shibuya-sky-ticket', type: 'ticket', highlightReason: '20분 단위 지정시간제 — 일몰대부터 찹니다' },
      { id: 'tokyo-skytree-combo-ticket', type: 'ticket', highlightReason: '도쿄 전망대를 하나 더 비교할 때' },
    ],
  },
  usj: {
    ticket: 'usj-one-day-studio-pass',
    hotel: 'park-front-hotel-usj',
    recs: [
      { id: 'park-front-hotel-usj', type: 'hotel', highlightReason: '유니버설시티역 앞, 파크 게이트까지 걷는 거리가 짧은 호텔' },
      { id: 'usj-one-day-studio-pass', type: 'ticket', highlightReason: '날짜 지정 입장권 — 입장일이 정해지면 먼저' },
      { id: 'usj-universal-express-pass', type: 'ticket', highlightReason: '판매 수량 한정 · 날짜별 가격' },
    ],
  },
  dazaifu: {
    ticket: 'fukuoka-tourist-city-pass',
    hotel: 'jr-kyushu-hotel-blossom-hakata-chuo',
    recs: [
      { id: 'jr-kyushu-hotel-blossom-hakata-chuo', type: 'hotel', highlightReason: '하카타역 인근, 다자이후행 버스·전철 출발이 가까운 호텔' },
      { id: 'fukuoka-tourist-city-pass', type: 'ticket', highlightReason: '후쿠오카 시내와 다자이후 전철·버스를 한 장으로' },
      { id: 'fukuoka-tower-observation-ticket', type: 'ticket', highlightReason: '다자이후 다녀온 뒤 저녁 전망대' },
    ],
  },
};

export function generateStaticParams() {
  return landmarks.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const item = getLandmark((await params).slug);
  if (!item) return {};
  return {
    title: `${item.name} 방문 가이드 | 예약·교통·할인`,
    description: item.summary,
    openGraph: { title: `${item.name} 방문 가이드`, description: item.summary, images: [] },
    twitter: { title: `${item.name} 방문 가이드`, description: item.summary, images: [] },
  };
}

export default async function LandmarkPage({ params }: { params: Promise<{ slug: string }> }) {
  const item = getLandmark((await params).slug);
  if (!item) notFound();
  const city = cities.find((cityItem) => cityItem.slug === item.citySlug)!;
  const booking = landmarkBooking[item.slug];
  const ticket = booking ? resolveItem({ id: booking.ticket, type: 'ticket' }) : null;
  const hotel = booking ? resolveItem({ id: booking.hotel, type: 'hotel' }) : null;
  const hasRecs = booking ? resolveItems(booking.recs).length > 0 : false;
  const hasAffiliate = Boolean(ticket || hotel || hasRecs);
  const barPrimary = ticket ?? hotel;
  const barSecondary = ticket && hotel ? barLinkFromItem(hotel, { hotel: '호텔 가격 보기' }) : undefined;
  const stickyBar = barPrimary ? (
    <BookingStickyBar placement="sticky-landmark" primary={barLinkFromItem(barPrimary)} secondary={barSecondary} />
  ) : null;

  return (
    <PageShell after={stickyBar}>
      <div className="landmark-page">
      <section className="detail-hero landmark-detail-hero">
        <div>
          <p className="breadcrumb"><Link href="/">홈</Link> / <Link href={`/city/${city.slug}`}>{city.name}</Link> / {item.name}</p>
          {hasAffiliate && <AffiliateDisclosure scope="page" />}
          <p className="kicker">{item.category} · {item.localName}</p>
          <h1>{item.name},<br />갈지부터 결정하세요</h1>
          <p>{item.summary}</p>
        </div>
        <div className="fit-grid">
          <article><span>잘 맞는 여행자</span><p>{item.fit}</p></article>
          <article><span>생략을 고려할 때</span><p>{item.skip}</p></article>
        </div>
      </section>

      <section className="fact-bar">
        <div><MapPin size={19} /><span><strong>찾아가기</strong>{item.access}</span></div>
        <div><Clock3 size={19} /><span><strong>권장 체류</strong>{item.duration}</span></div>
        <div><TicketCheck size={19} /><span><strong>예약</strong>{item.booking}</span></div>
      </section>

      {ticket?.kind === 'ticket' && (
        <div className="bk-factbar-cta" style={{ width: 'min(1080px, calc(100% - 44px))', margin: '14px auto 0' }}>
          <a className="bk-btn bk-btn--primary bk-btn--lg" {...sponsoredProps({ href: ticket.affiliate.url, provider: ticket.affiliate.provider, item: ticket.id, placement: 'landmark-factbar', tier: 1 })}>
            <span className="bk-btn__label">{getTicketKind(ticket.id) === 'pass' ? ctaLabels.landmarkFactbar.pass : ctaLabels.landmarkFactbar.timed}</span>
            <ArrowRight className="bk-btn__arrow" size={18} aria-hidden="true" />
          </a>
        </div>
      )}

      <section className="content-section landmark-body">
        <div className="article-column">
          <section>
            <p className="kicker">운영·입장</p>
            <h2>시간과 예약 조건</h2>
            <div className="info-callout"><Clock3 size={23} /><p>{item.hours}</p></div>
            <p>{item.booking}</p>
          </section>
          <section>
            <p className="kicker">현장에서 당황하지 않게</p>
            <h2>편의시설과 현장 규칙</h2>
            <div className="split-lists">
              <div><h3><Accessibility size={19} /> 편의·접근</h3><ul>{item.facility.map((text) => <li key={text}>{text}</li>)}</ul></div>
              <div><h3><TriangleAlert size={19} /> 주의사항</h3><ul>{item.rules.map((text) => <li key={text}>{text}</li>)}</ul></div>
            </div>
          </section>
          <section>
            <p className="kicker">할인과 예약 비교</p>
            <h2>{item.deal.title}</h2>
            <div className="deal-detail">
              <div className="deal-status"><BadgeJapaneseYen size={22} /><span>{item.deal.status}</span></div>
              <p>{item.deal.summary}</p>
              <dl><dt>조건·주의</dt><dd>{item.deal.conditions}</dd><dt>마지막 확인</dt><dd>{item.deal.source.checkedAt}</dd></dl>
              <SourceLink source={item.deal.source} />
            </div>
          </section>

          {booking && hasRecs && (
            <AffiliateRecommendations
              items={booking.recs}
              placement="landmark-recs"
              max={3}
              kicker={`${item.name} 일정에 맞춘 예약처`}
              title="입장권과 가까운 숙소, 한 번에 잡아두기"
              description="날짜가 정해지면 시간대부터 확인하세요. 제휴 링크로 예약해도 가격은 같고, 공식 웹 예매가 더 쌀 수 있으니 같은 조건으로 비교하세요."
            />
          )}
        </div>
        <aside className="sticky-aside">
          <p className="kicker">방문 전 최종 확인</p>
          <ol>
            <li>당일 운영시간과 휴장</li>
            <li>지정 입장시간과 지각 규정</li>
            <li>날씨에 따른 야외 구역 운영</li>
            <li>수하물·유모차·접근성</li>
            <li>공식가와 제휴가의 동일 조건</li>
          </ol>
          <SourceLink source={item.official} />
          <a className="secondary-link" href={`/city/${city.slug}`}>{city.name} 전체 가이드 <ArrowRight size={16} /></a>
        </aside>
      </section>
      </div>
    </PageShell>
  );
}
