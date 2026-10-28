'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type AffiliateClickDetail = {
  provider: string;
  item_id: string;
  placement: string;
  tier: string;
  page_path: string;
};

/**
 * 제휴 링크 클릭을 GA4 로 보낸다. app/layout.tsx body 안에 1회 마운트한다.
 * - a[rel~="sponsored"] → affiliate_click, a[data-track="compare"](비제휴 비교) → compare_click
 * - sponsored 클릭이면 'bk:affiliate-click' 이벤트를 window 에 보낸다(하단 바가 듣고 숨는다).
 * gtag 가 없으면 아무것도 보내지 않는다.
 */
export function AffiliateClickTracker() {
  useEffect(() => {
    const handler = (event: MouseEvent) => {
      try {
        const target = event.target;
        if (!(target instanceof Element)) return;
        const a = target.closest<HTMLAnchorElement>('a[rel~="sponsored"], a[data-track="compare"]');
        if (!a) return;
        const params: AffiliateClickDetail = {
          provider: a.dataset.provider ?? 'unknown',
          item_id: a.dataset.item ?? 'unknown',
          placement: a.dataset.placement ?? 'unknown',
          tier: a.dataset.tier ?? '0',
          page_path: window.location.pathname,
        };
        const sponsored = (a.getAttribute('rel') ?? '').split(/\s+/).includes('sponsored');
        if (sponsored) {
          window.gtag?.('event', 'affiliate_click', params);
          window.dispatchEvent(new CustomEvent<AffiliateClickDetail>('bk:affiliate-click', { detail: params }));
        } else {
          window.gtag?.('event', 'compare_click', params);
        }
      } catch {
        // 추적 실패는 링크 이동을 막지 않는다.
      }
    };
    document.addEventListener('click', handler, { capture: true });
    return () => document.removeEventListener('click', handler, { capture: true });
  }, []);

  return null;
}

export default AffiliateClickTracker;
