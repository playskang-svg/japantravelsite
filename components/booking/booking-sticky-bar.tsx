'use client';

// 운영 규칙: GA4에서 템플릿(placement)별 booking_bar_dismiss / booking_bar_view 비율이 40%를 넘으면
// BAR_SHOW_AFTER 를 480 → 900 으로 늦춘다. 바 높이는 뷰포트의 10% 이하 유지(애드센스 '방해되는 요소' 회피).
// 애드센스 앵커 광고가 켜진 페이지에서는 렌더하지 않는다(광고 가림 금지).

import Link from 'next/link';
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { providerSlug } from './booking-utils';

const BAR_SHOW_AFTER = 480;
const AD_SELECTOR = '.adsbygoogle[data-anchor-status], ins[data-anchor-shown]';

type BarLink = { href: string; label: string; provider?: string; itemId?: string };

export type BookingStickyBarProps = {
  primary: BarLink & { name?: string; kicker?: string };
  secondary?: BarLink;
  /** 'sticky-guide' 등. sessionStorage 키·GA4 placement 로 쓴다. */
  placement: string;
  /** 글 페이지 true — 데스크톱(≥900)에서는 TOC 카드를 쓰고 바를 끈다. */
  hideOnDesktop?: boolean;
};

const storageKey = (placement: string) => `bk-bar:${placement}`;

function readDismissed(placement: string): boolean {
  try {
    return window.sessionStorage.getItem(storageKey(placement)) === '1';
  } catch {
    return false;
  }
}

function writeDismissed(placement: string) {
  try {
    window.sessionStorage.setItem(storageKey(placement), '1');
  } catch {
    // 저장소를 쓸 수 없어도 이번 화면에서는 닫힌다.
  }
}

function send(name: string, params: Record<string, string>) {
  try {
    window.gtag?.('event', name, params);
  } catch {
    // 무시
  }
}

const noopSubscribe = () => () => {};

function BarAnchor({ link, className, tier, placement, children }: { link: BarLink; className: string; tier: 1 | 2; placement: string; children: ReactNode }) {
  if (/^https?:\/\//.test(link.href)) {
    return (
      <a
        className={className}
        href={link.href}
        target="_blank"
        rel="sponsored noopener noreferrer"
        data-provider={providerSlug(link.provider)}
        data-item={link.itemId ?? 'unknown'}
        data-placement={placement}
        data-tier={String(tier)}
      >
        {children}
      </a>
    );
  }
  return (
    <Link className={className} href={link.href}>
      {children}
    </Link>
  );
}

export function BookingStickyBar({ primary, secondary, placement, hideOnDesktop = false }: BookingStickyBarProps) {
  const dismissedInSession = useSyncExternalStore(
    noopSubscribe,
    () => readDismissed(placement),
    () => false,
  );
  const [closed, setClosed] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [anchorVisible, setAnchorVisible] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const [typing, setTyping] = useState(false);
  const viewSent = useRef(false);

  const inactive = dismissedInSession || closed || blocked || clicked;

  // 광고 가드: 마운트 직후 + 2초 간격 3회
  useEffect(() => {
    if (inactive) return undefined;
    const timers: number[] = [];
    const check = () => {
      if (document.querySelector(AD_SELECTOR)) setBlocked(true);
    };
    timers.push(window.setTimeout(check, 0));
    for (let i = 1; i <= 3; i += 1) timers.push(window.setTimeout(check, i * 2000));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [inactive]);

  // 스크롤 위치(passive + rAF 스로틀)
  useEffect(() => {
    if (inactive) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > BAR_SHOW_AFTER);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    frame = window.requestAnimationFrame(update);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [inactive]);

  // 본문 예약 영역·푸터가 보이면 일시 숨김
  useEffect(() => {
    if (inactive || typeof IntersectionObserver === 'undefined') return undefined;
    const visibleAnchors = new Set<Element>();
    const anchorObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.3) visibleAnchors.add(entry.target);
          else visibleAnchors.delete(entry.target);
        }
        setAnchorVisible(visibleAnchors.size > 0);
      },
      { threshold: [0, 0.3] },
    );
    document.querySelectorAll('[data-booking-cta-anchor]').forEach((el) => anchorObserver.observe(el));

    const footerObserver = new IntersectionObserver(
      (entries) => {
        setFooterVisible(entries.some((entry) => entry.isIntersecting));
      },
      { rootMargin: '0px 0px -0px 0px', threshold: 0 },
    );
    const footer = document.querySelector('footer.site-footer');
    if (footer) footerObserver.observe(footer);

    return () => {
      anchorObserver.disconnect();
      footerObserver.disconnect();
    };
  }, [inactive]);

  // 입력 중이면 숨김
  useEffect(() => {
    if (inactive) return undefined;
    const isField = (el: Element | null) => el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement;
    const onFocusIn = () => setTyping(isField(document.activeElement));
    const onFocusOut = () => window.setTimeout(() => setTyping(isField(document.activeElement)), 0);
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    return () => {
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
    };
  }, [inactive]);

  // 같은 페이지에서 제휴 클릭 1회 감지 시 숨김(sessionStorage 에는 쓰지 않는다)
  useEffect(() => {
    if (inactive) return undefined;
    const onClick = () => setClicked(true);
    window.addEventListener('bk:affiliate-click', onClick);
    return () => window.removeEventListener('bk:affiliate-click', onClick);
  }, [inactive]);

  const shown = !inactive && scrolled && !anchorVisible && !footerVisible && !typing;

  // 바가 보일 때만 html 에 클래스(본문 하단 여백)
  useEffect(() => {
    if (!shown) return undefined;
    const root = document.documentElement;
    const cls = hideOnDesktop ? 'has-bk-bar-mobile' : 'has-bk-bar';
    root.classList.add(cls);
    if (!viewSent.current) {
      viewSent.current = true;
      send('booking_bar_view', { placement, page_path: window.location.pathname });
    }
    return () => root.classList.remove(cls);
  }, [shown, hideOnDesktop, placement]);

  if (inactive) return null;

  const dismiss = () => {
    writeDismissed(placement);
    send('booking_bar_dismiss', { placement, page_path: window.location.pathname });
    setClosed(true);
  };

  const external = /^https?:\/\//.test(primary.href);

  return (
    <section
      className="bk-bar bk-on-dark"
      aria-label="예약 바로가기"
      data-state={shown ? 'shown' : 'hidden'}
      data-desktop={hideOnDesktop ? 'off' : 'on'}
      data-secondary={secondary ? 'on' : 'off'}
      aria-hidden={shown ? undefined : true}
      inert={!shown}
    >
      <div className="bk-bar__text">
        <p className="bk-bar__kicker">
          {external ? <span className="bk-pill bk-pill--ad">제휴</span> : null}
          {primary.kicker ? <span className="bk-bar__kicker-text">{primary.kicker}</span> : null}
        </p>
        <p className="bk-bar__name">{primary.name ?? primary.label}</p>
      </div>
      {secondary ? (
        <BarAnchor link={secondary} className="bk-btn bk-btn--outline-dark bk-bar__secondary" tier={2} placement={placement}>
          {secondary.label}
        </BarAnchor>
      ) : null}
      <BarAnchor link={primary} className="bk-btn bk-btn--dark bk-bar__primary" tier={1} placement={placement}>
        <span className="bk-btn__label">{primary.label}</span>
        <ArrowRight className="bk-btn__arrow" size={16} aria-hidden="true" />
      </BarAnchor>
      <button type="button" className="bk-bar__close" aria-label="예약 바로가기 닫기(이번 방문 동안 숨김)" onClick={dismiss}>
        <X size={18} aria-hidden="true" />
      </button>
    </section>
  );
}

export default BookingStickyBar;
