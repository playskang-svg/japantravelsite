import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/site-shell';
import { AffiliateDisclosure } from '@/components/booking/affiliate-disclosure';
import { CityJumpNav, HotelHub, listLinkedHotels } from '@/components/booking/booking-hub';
import { PhotoHero } from '@/components/booking/photo-hero';
import { WhyBookNow } from '@/components/booking/why-book-now';
import { bookingFaq, heroCopy } from '@/lib/booking-copy';

const SITE_URL = 'https://japan.noluga.com';
const TITLE = '일본 호텔 예약 가격 확인 | 도시별 편집부 1순위 숙소 (무료취소·캐시백)';
const DESCRIPTION =
  '도쿄·오사카·후쿠오카·교토·삿포로·나고야·오키나와·히로시마 숙소를 위치 기준으로 고르고, 무료취소 요금으로 먼저 잡아두는 법을 정리했습니다.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/hotels' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/hotels', images: [{ url: '/images/hero/hub-hotels.jpg' }] },
  twitter: { title: TITLE, description: DESCRIPTION, images: ['/images/hero/hub-hotels.jpg'] },
};

function structuredData() {
  const hotels = listLinkedHotels();
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: '도시별 편집부 1순위 숙소',
      url: `${SITE_URL}/hotels`,
      numberOfItems: hotels.length,
      itemListElement: hotels.map((hotel, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${SITE_URL}/hotels#${hotel.citySlug}`,
        item: {
          '@type': 'Hotel',
          name: hotel.name,
          address: { '@type': 'PostalAddress', addressLocality: hotel.cityName, addressCountry: 'JP' },
          ...(hotel.image ? { image: `${SITE_URL}${hotel.image.src}` } : {}),
        },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: bookingFaq.hotels.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ];
}

export default function HotelsPage() {
  const linkedHotels = listLinkedHotels();
  const linkedCityCount = new Set(linkedHotels.map((hotel) => hotel.citySlug)).size;
  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()).replaceAll('<', '\\u003c') }} />
      <PhotoHero
        id="hub-top"
        size="listing"
        image={{ src: '/images/hero/hub-hotels.jpg', alt: '해 질 녘 롯폰기힐스 전망대에서 내려다본 도쿄타워와 도쿄만 쪽 도심 야경' }}
        breadcrumb={
          <p className="breadcrumb" style={{ color: 'rgba(255, 253, 248, .82)' }}>
            <Link href="/">홈</Link> / 호텔
          </p>
        }
        kicker="편집부가 위치로 고른 숙소"
        title="일본 호텔, 무료취소 요금으로 먼저 잡아두세요"
        lead={heroCopy.hotelsLead(linkedCityCount, linkedHotels.length)}
      />

      <div className="content-section" style={{ paddingTop: 24 }}>
        <AffiliateDisclosure />
        <CityJumpNav kind="hotels" label="도시별 호텔 바로가기" />
        <p className="section-note">
          인원·온천·다다미방처럼 방 조건부터 좁히고 싶다면 <Link href="/stay">숙소 고르는 법</Link>을 먼저 보세요.
        </p>
        <WhyBookNow variant="full" set="hotel" kicker="예약 전에" heading="먼저 잡아두는 이유(근거 있는 것만)" />
        <HotelHub showCityHeaders placement="hotels-hub" />

        <section className="guide-faq" aria-labelledby="hotels-faq-title" style={{ marginTop: 64 }}>
          <h2 id="hotels-faq-title">호텔 예약 자주 묻는 질문</h2>
          {bookingFaq.hotels.map((faq) => (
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
                {faq.sourceKey === 'agoda-cashback' ? (
                  <>
                    {' '}
                    <Link href="/guide/agoda-cashback-reward-guide">아고다 캐시백 가이드 →</Link>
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
