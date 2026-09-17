'use client';

import { ChevronLeft, ChevronRight, Menu, Search, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { navSections } from '@/lib/site-nav';

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [sectionLabel, setSectionLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      setSectionLabel(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  function close() {
    setOpen(false);
    setSectionLabel(null);
  }

  const section = navSections.find((item) => item.label === sectionLabel);

  return (
    <>
      <button
        className="nav-trigger"
        type="button"
        aria-label="전체 메뉴 열기"
        aria-expanded={open}
        aria-controls="site-nav-drawer"
        onClick={() => setOpen(true)}
      >
        <Menu size={24} aria-hidden="true" />
      </button>

      {open ? (
        <div className="nav-overlay">
          <div
            id="site-nav-drawer"
            className="nav-drawer"
            // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- CSS 로 밀어 넣는 패널이라 <dialog> 의 showModal()/::backdrop 을 쓰지 않는다.
            role="dialog"
            aria-modal="true"
            aria-label="전체 메뉴"
          >
            <div className="nav-drawer-brand">
              <span className="brand-mark">日</span>
              <strong>일본여행 준비의 모든 것</strong>
            </div>

            {section?.children ? (
              <>
                <button className="nav-back" type="button" onClick={() => setSectionLabel(null)}>
                  <ChevronLeft size={19} aria-hidden="true" />
                  <span>{section.label}</span>
                </button>
                <nav className="nav-list" aria-label={`${section.label} 하위 메뉴`}>
                  {section.children.map((child) => (
                    <Link key={child.href} href={child.href} onClick={close}>
                      <span>{child.label}</span>
                      {child.note ? <small>{child.note}</small> : null}
                    </Link>
                  ))}
                </nav>
              </>
            ) : (
              <nav className="nav-list" aria-label="주요 메뉴">
                {navSections.map((item) =>
                  item.children ? (
                    <button key={item.label} type="button" onClick={() => setSectionLabel(item.label)}>
                      <span>{item.label}</span>
                      <ChevronRight size={20} aria-hidden="true" />
                    </button>
                  ) : (
                    <Link key={item.label} href={item.href!} onClick={close}>
                      <span>{item.label}</span>
                    </Link>
                  ),
                )}
              </nav>
            )}

            <Link className="nav-drawer-search" href="/#search" onClick={close}>
              <Search size={18} aria-hidden="true" />
              <span>도시·상황으로 검색</span>
            </Link>

            <button className="nav-drawer-close" type="button" aria-label="메뉴 닫기" onClick={close}>
              <X size={22} aria-hidden="true" />
            </button>
          </div>

          <button className="nav-scrim" type="button" aria-label="메뉴 닫기" onClick={close} />
        </div>
      ) : null}
    </>
  );
}
