import { Search } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { SiteNav } from '@/components/site-nav';
import { navSections } from '@/lib/site-nav';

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
      <nav className="site-quicknav" aria-label="주요 메뉴">
        {navSections.map((item) => (
          <Link key={item.label} href={item.href ?? item.children![0].href}>
            {item.label}
          </Link>
        ))}
      </nav>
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
        <Link href="/essentials">여행 기본정보</Link>
        <Link href="/guides">핵심 여행 주제글</Link>
        <Link href="/deals">할인 확인법</Link>
        <Link href="/affiliate-policy">광고·제휴 운영 원칙</Link>
        <Link href="/#cities">도시별 보기</Link>
        <Link href="/#landmarks">랜드마크</Link>
      </div>
    </footer>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}
