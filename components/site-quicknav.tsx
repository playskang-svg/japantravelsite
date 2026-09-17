'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { navSections } from '@/lib/site-nav';

/**
 * 상단 고정 바 아래의 빠른 이동 줄.
 * 하위 항목이 있는 칩(주요도시·숙소 고르기·교통·이동)은 눌러서 바로 아래에
 * 서브메뉴 줄을 펼친다. 하위가 없는 칩은 그대로 이동한다.
 */
export function SiteQuickNav() {
  const pathname = usePathname();
  // 펼친 위치를 주소와 함께 기억해, 페이지를 옮기면 저절로 접히게 한다.
  const [opened, setOpened] = useState<{ label: string; pathname: string } | null>(null);
  const openLabel = opened?.pathname === pathname ? opened.label : null;

  function toggle(label: string) {
    setOpened(openLabel === label ? null : { label, pathname });
  }

  const openSection = navSections.find((item) => item.label === openLabel);

  return (
    <>
      <nav className="site-quicknav" aria-label="주요 메뉴">
        {navSections.map((item) =>
          item.children ? (
            <button
              key={item.label}
              type="button"
              className={openLabel === item.label ? 'is-open' : undefined}
              aria-expanded={openLabel === item.label}
              onClick={() => toggle(item.label)}
            >
              {item.label}
            </button>
          ) : (
            <Link key={item.label} href={item.href!}>
              {item.label}
            </Link>
          ),
        )}
      </nav>

      {openSection?.children ? (
        <nav className="site-subnav" aria-label={`${openSection.label} 하위 메뉴`}>
          {openSection.children.map((child) => (
            <Link key={child.href} href={child.href} onClick={() => setOpened(null)}>
              {child.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </>
  );
}
