import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://japantravel.adbles.com'),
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
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
