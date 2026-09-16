'use client';

import { Menu, Search, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const LINKS = [
  { href: '/#cities', label: '도시' },
  { href: '/#landmarks', label: '랜드마크' },
  { href: '/stay', label: '숙소' },
  { href: '/essentials', label: '기본정보' },
  { href: '/guides', label: '핵심 주제글' },
  { href: '/deals', label: '할인' },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);

  // 열려 있는 동안: ESC 로 닫기, 배경 스크롤 잠금, 데스크톱 폭으로 넓어지면 자동으로 닫기
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 901px)');
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onChange);
    };
  }, [open]);

  return (
    <>
      <button
        className="mobile-menu"
        type="button"
        aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
      </button>

      {open ? (
        <div
          id="mobile-nav-panel"
          className="mobile-nav-panel"
          // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- this is a CSS-driven slide-in panel, not a top-layer modal; native <dialog> would need showModal()/close() calls plus ::backdrop and positioning rework.
          role="dialog"
          aria-modal="true"
          aria-label="주요 메뉴"
        >
          <div className="mobile-nav-top">
            <span className="mobile-nav-title">메뉴</span>
            <button className="mobile-nav-close" type="button" aria-label="메뉴 닫기" onClick={() => setOpen(false)}>
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="모바일 주요 메뉴">
            {LINKS.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
          </nav>
          <Link className="mobile-nav-search" href="/#search" onClick={() => setOpen(false)}>
            <Search size={18} aria-hidden="true" />
            <span>여행 정보 검색</span>
          </Link>
        </div>
      ) : null}
    </>
  );
}
