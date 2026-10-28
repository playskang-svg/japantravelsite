import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/site-shell';
import { AffiliateDisclosure } from '@/components/booking/affiliate-disclosure';
import { CityJumpNav, TicketHub, listLinkedTickets } from '@/components/booking/booking-hub';
import { PhotoHero } from '@/components/booking/photo-hero';
import { WhyBookNow } from '@/components/booking/why-book-now';
import { bookingFaq, heroCopy } from '@/lib/booking-copy';

const SITE_URL = 'https://japan.noluga.com';
const TITLE = '일본 입장권·패스 예매처 | 지정 시간대가 먼저 차는 표부터';
const DESCRIPTION =
  '시부야 스카이·팀랩·USJ 익스프레스처럼 시간대와 수량이 정해진 표, 도시별 교통 패스를 공식 조건과 함께 정리했습니다.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/tickets' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/tickets', images: [{ url: '/images/hero/hub-tickets.jpg' }] },
  twitter: { title: TITLE, description: DESCRIPTION, images: ['/images/hero/hub-tickets.jpg'] },
};

function structuredData() {
  const tickets = listLinkedTickets();
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: '일본 입장권·패스 예매처',
      url: `${SITE_URL}/tickets`,
      numberOfItems: tickets.length,
      itemListElement: tickets.map((ticket, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: ticket.name,
        url: `${SITE_URL}/tickets#${ticket.citySlug}`,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: bookingFaq.tickets.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ];
}

export default function TicketsPage() {
  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()).replaceAll('<', '\\u003c') }} />
      <PhotoHero
        id="hub-top"
        size="listing"
        image={{ src: '/images/hero/hub-tickets.jpg', alt: '붉은 단풍으로 뒤덮인 가을의 교토 기요미즈데라 본당 무대와 교토 시내 원경' }}
        breadcrumb={
          <p className="breadcrumb" style={{ color: 'rgba(255, 253, 248, .82)' }}>
            <Link href="/">홈</Link> / 입장권·패스
          </p>
        }
        kicker="날짜보다 시간이 먼저 닫히는 표"
        title="매진되면 끝나는 입장권부터"
        lead={heroCopy.ticketsLead}
      />

      <div className="content-section" style={{ paddingTop: 24 }}>
        <AffiliateDisclosure />
        <CityJumpNav kind="tickets" label="도시별 입장권 바로가기" />
        <p className="section-note">
          같은 표도 공식 사이트와 예매처의 가격·취소 조건이 다를 수 있습니다. 날짜·시간대·연령·취소 조건을 같게 맞춰 비교하는 방법은{' '}
          <Link href="/deals">할인 확인법</Link>에 정리했습니다.
        </p>
        <WhyBookNow variant="full" set="ticket" kicker="예약 전에" heading="입장권은 날짜가 정해진 날 잡습니다" />
        <TicketHub showCityHeaders placement="tickets-hub" />

        <section className="guide-faq" aria-labelledby="tickets-faq-title" style={{ marginTop: 64 }}>
          <h2 id="tickets-faq-title">입장권 예매 자주 묻는 질문</h2>
          {bookingFaq.tickets.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>
                {faq.answer}
                {faq.source ? (
                  <>
                    {' '}
                    <a href={faq.source.url} target="_blank" rel="noopener noreferrer">
                      (출처 · {faq.source.label} · 확인 {faq.source.checkedAt})
                    </a>
                  </>
                ) : null}
              </p>
            </details>
          ))}
        </section>
      </div>
    </PageShell>
  );
}
