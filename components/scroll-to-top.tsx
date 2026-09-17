'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

/**
 * 링크를 눌러 페이지를 옮길 때 보이는 위치를 바로잡는다.
 *
 * vinext 라우터는 클라이언트 이동에서 두 가지를 놓친다(상단바 개편 이전 빌드에서도 동일):
 * - 목록을 내린 채 글을 누르면 이전 스크롤 위치가 남아 글이 중간부터 열린다.
 * - /#cities 나 /guides#region-… 처럼 다른 페이지의 앵커로 가면 해당 지점으로 가지 않는다.
 *   (같은 주소를 새로 열면 정상 동작하므로 클라이언트 이동 경로만의 문제다.)
 *
 * 뒤로/앞으로 가기는 라우터가 이전 위치를 복원하므로 건드리지 않는다.
 */

type PendingScroll = { hash: string } | { hash: null } | null;

const MAX_FRAMES = 20;

export function ScrollToTopOnNavigate() {
  const pathname = usePathname();
  const pending = useRef<PendingScroll>(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest('a[href]');
      if (!(anchor instanceof HTMLAnchorElement)) return;

      // 새 탭·새 창으로 여는 링크(제휴 링크 등)는 지금 페이지를 움직이지 않는다.
      if (anchor.target && anchor.target !== '_self') return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const destination = new URL(anchor.href, window.location.href);
      if (destination.origin !== window.location.origin) return;

      // 같은 페이지 안의 앵커는 브라우저가 알아서 처리한다.
      if (destination.pathname === window.location.pathname) {
        pending.current = null;
        return;
      }

      pending.current = destination.hash ? { hash: destination.hash.slice(1) } : { hash: null };
    };

    // 뒤로/앞으로 가기는 라우터의 복원에 맡긴다. 직전 클릭 의도가 남아 있으면 버린다.
    const onPopState = () => {
      pending.current = null;
    };

    document.addEventListener('click', onClick, true);
    window.addEventListener('popstate', onPopState);
    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('popstate', onPopState);
    };
  }, []);

  useEffect(() => {
    const intent = pending.current;
    if (!intent) return;
    pending.current = null;

    let frame = 0;
    let cancelled = false;

    // 라우터가 커밋 직후 자체 스크롤을 한 번 더 시도하고, 앵커 대상은 아직
    // 그려지지 않았을 수 있어 몇 프레임 동안 원하는 위치를 붙잡는다.
    const apply = () => {
      if (cancelled) return;
      frame += 1;

      if (intent.hash === null) {
        window.scrollTo(0, 0);
        if (frame < 6) requestAnimationFrame(apply);
        return;
      }

      const element = document.getElementById(decodeURIComponent(intent.hash));
      if (element) {
        element.scrollIntoView({ behavior: 'auto', block: 'start' });
        return;
      }
      if (frame < MAX_FRAMES) requestAnimationFrame(apply);
    };

    apply();

    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return null;
}
