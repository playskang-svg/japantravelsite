import type { Metadata } from 'next';
import { AffiliateClickTracker } from '@/components/booking/affiliate-click-tracker';
import { ScrollToTopOnNavigate } from '@/components/scroll-to-top';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://japan.noluga.com'),
  title: '일본여행 준비물 체크리스트 2026 | 도시·관광지별 필요한 모든 것',
  description: '일본여행 준비물 체크리스트부터 도쿄·오사카·후쿠오카 도시별 교통, 관광지 예약, 할인, eSIM과 환전까지 여행 조건에 맞춰 확인하세요.',
  openGraph: {
    title: '일본여행 준비의 모든 것',
    description: '준비물 체크리스트부터 도시·관광지·할인까지',
    images: [{ url: '/og.png', width: 1731, height: 909, alt: '일본여행 준비의 모든 것' }],
    type: 'website',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: '일본여행 준비의 모든 것',
    description: '준비물 체크리스트부터 도시·관광지·할인까지',
    images: ['/og.png'],
  },
  verification: {
    google: 'anmxm8zNdfuFuegpE1ROSffkKu05F-dv56Xlw6hpqQ8',
    other: {
      'naver-site-verification': ['ff018f33da5528596a1c71d10b4c57e589c2aa75'],
    },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://japan.noluga.com').replace(/\/$/, '');
  // GA4 property japan.noluga.com (psaksg GA, account 놀러가). Hardcoded so the env var no longer points to the old unowned ID (deploy 2026-10-09).
  const gaId = 'G-KPWW603PKQ';
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const plausibleSrc = process.env.NEXT_PUBLIC_PLAUSIBLE_SRC ?? 'https://plausible.io/js/script.js';
  const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
  const umamiSrc = process.env.NEXT_PUBLIC_UMAMI_SRC ?? 'https://cloud.umami.is/script.js';

  return (
    <html lang="ko">
      <head>
        <meta name="naver-site-verification" content="ff018f33da5528596a1c71d10b4c57e589c2aa75" />
        <meta name="google-site-verification" content="anmxm8zNdfuFuegpE1ROSffkKu05F-dv56Xlw6hpqQ8" />
        {/* 검색엔진이 사이트 주체를 운영 사이트(noluga.com)와 같은 단위로 인식하도록 하는 기본 구조화 데이터 */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Organization',
                  '@id': `${SITE_URL}/#organization`,
                  name: '일본여행 준비의 모든 것',
                  url: `${SITE_URL}/`,
                  logo: `${SITE_URL}/og.png`,
                  parentOrganization: { '@type': 'Organization', name: '놀러가', url: 'https://noluga.com/' },
                  sameAs: ['https://noluga.com/'],
                  contactPoint: [
                    { '@type': 'ContactPoint', contactType: 'customer support', email: 'contact@noluga.com', availableLanguage: ['ko'] },
                  ],
                },
                {
                  '@type': 'WebSite',
                  '@id': `${SITE_URL}/#website`,
                  name: '일본여행 준비의 모든 것',
                  url: `${SITE_URL}/`,
                  inLanguage: 'ko-KR',
                  publisher: { '@id': `${SITE_URL}/#organization` },
                },
              ],
            }).replaceAll('<', '\\u003c'),
          }}
        />
        {gaId ? (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`,
              }}
            />
          </>
        ) : null}
        {plausibleDomain ? <script defer data-domain={plausibleDomain} src={plausibleSrc} /> : null}
        {umamiWebsiteId ? <script defer src={umamiSrc} data-website-id={umamiWebsiteId} /> : null}
      </head>
      <body>
        <ScrollToTopOnNavigate />
        {children}
        <AffiliateClickTracker />
      </body>
    </html>
  );
}
