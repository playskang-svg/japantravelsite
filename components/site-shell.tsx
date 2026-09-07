import { Menu, Search } from 'lucide-react';
import type { ReactNode } from 'react';

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="일본여행 준비의 모든 것 홈">
        <span className="brand-mark">日</span>
        <span>
          <strong>일본여행 준비의 모든 것</strong>
          <small>도시·관광지별 실전 체크리스트</small>
        </span>
      </a>
      <nav aria-label="주요 메뉴">
        <a href="/#cities">도시별 여행</a>
        <a href="/#landmarks">인기 관광지</a>
        <a href="/essentials">입국·준비물</a>
        <a href="/guides">숙소 추천</a>
        <a href="/deals">할인·패스</a>
      </nav>
      <a className="header-search" href="/#search" aria-label="여행 정보 검색">
        <Search size={18} aria-hidden="true" />
        <span>검색</span>
      </a>
      <button className="mobile-menu" type="button" aria-label="메뉴 열기">
        <Menu size={22} />
      </button>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <a className="brand footer-brand" href="/">
          <span className="brand-mark">日</span>
          <span><strong>일본여행 준비의 모든 것</strong><small>출발 전부터 현지 일정까지</small></span>
        </a>
        <p>공식 출처와 확인일을 표시하고, 같은 조건에서 예약·할인 방법을 비교합니다.</p>
      </div>
      <div className="footer-links">
        <a href="/essentials">일본 입국·준비물</a>
        <a href="/guides">일본 숙소 추천</a>
        <a href="/deals">일본여행 할인·패스</a>
        <a href="/affiliate-policy">광고·제휴 운영 원칙</a>
        <a href="/#cities">도시별 여행지</a>
        <a href="/#landmarks">일본 인기 관광지</a>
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
