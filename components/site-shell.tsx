import { Search } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { SiteNav } from '@/components/site-nav';
import { SiteQuickNav } from '@/components/site-quicknav';

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header-bar">
        <SiteNav />
        <Link className="brand" href="/" aria-label="일본여행 준비의 모든 것 홈">
          <span className="brand-mark">日</span>
          <strong>일본여행 준비의 모든 것</strong>
        </Link>
        <Link className="header-search" href="/#search" aria-label="여행 정보 검색">
          <Search size={21} aria-hidden="true" />
        </Link>
      </div>
      <SiteQuickNav />
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <Link className="brand footer-brand" href="/">
          <span className="brand-mark">日</span>
          <span><strong>일본여행 준비의 모든 것</strong><small>출발 전부터 현지 일정까지</small></span>
        </Link>
        <p>공식 출처와 확인일을 표시하고, 같은 조건에서 예약·할인 방법을 비교합니다.</p>
      </div>
      <div className="footer-links">
        <Link href="/stay">숙소 고르는 법</Link>
        <Link href="/hotels">도시별 호텔 가격</Link>
        <Link href="/tickets">입장권·패스 예매처</Link>
        <Link href="/essentials">여행 기본정보</Link>
        <Link href="/guides">핵심 여행 주제글</Link>
        <Link href="/deals">할인 확인법</Link>
        <Link href="/affiliate-policy">광고·제휴 운영 원칙</Link>
        <Link href="/#cities">도시별 보기</Link>
        <Link href="/#landmarks">랜드마크</Link>
        <Link href="/about">사이트 소개</Link>
        <Link href="/editorial-policy">편집 원칙</Link>
        <Link href="/contact">문의하기</Link>
      </div>
      <div className="footer-links" aria-label="함께 보면 좋은 정보">
        <a href="https://noluga.com/">놀러가 · 국내여행</a>
        <a href="https://travelcoupon.tipspedia.kr/">여행 할인쿠폰 모음</a>
        <a href="https://travel.tipspedia.kr/">여행할인백과 · 해외 특가</a>
        <a href="https://vpn.adbles.com/">해외여행 VPN 비교</a>
      </div>
    </footer>
  );
}

/** after: main 바로 뒤에 한 번 렌더할 요소(예: BookingStickyBar). */
export function PageShell({ children, after }: { children: ReactNode; after?: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      {after}
      <SiteFooter />
    </>
  );
}
