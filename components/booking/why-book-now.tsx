import Link from 'next/link';
import { useId } from 'react';
import { BadgeCheck, CalendarClock, Hourglass, ListChecks, ShieldCheck, Smartphone, TrendingUp, Wallet, type LucideIcon } from 'lucide-react';
import { getCityUrgency, getReasons, type CopySource, type Reason, type ReasonSet, type Urgency } from '@/lib/booking-copy';

const icons: Record<Reason['icon'], LucideIcon> = { ShieldCheck, TrendingUp, Hourglass, Smartphone, ListChecks, BadgeCheck, Wallet };

function SourceLink({ source }: { source: CopySource }) {
  const external = /^https?:\/\//.test(source.url);
  const text = `출처 · ${source.label} · 확인 ${source.checkedAt}`;
  if (!external) return <Link href={source.url}>{text}</Link>;
  return (
    <a href={source.url} target="_blank" rel="noopener noreferrer">
      {text}
    </a>
  );
}

/** 근거 있는 긴급성 콜아웃(SPEC §3-3-u). 도시 페이지 단독 배너로도 쓴다. */
export function UrgencyCallout({ urgency, className }: { urgency: Urgency; className?: string }) {
  return (
    <aside className={['bk-urgency', className].filter(Boolean).join(' ')} aria-label="예약 시기 참고">
      <CalendarClock className="bk-urgency__icon" size={18} aria-hidden="true" />
      <div className="bk-urgency__text">
        <p className="bk-urgency__title">{urgency.headline}</p>
        <p className="bk-urgency__body">{urgency.body}</p>
        <p className="bk-urgency__source">
          <a href={urgency.source.url} target="_blank" rel="noopener noreferrer">
            출처 · {urgency.source.label} · 확인 {urgency.source.checkedAt} ↗
          </a>
          {urgency.guideSlug ? (
            <>
              {' · '}
              <Link href={`/guide/${urgency.guideSlug}`}>자세히 보기 →</Link>
            </>
          ) : null}
        </p>
      </div>
    </aside>
  );
}

/** 도시 slug 로 긴급성 콜아웃을 찾아 렌더. 근거 없는 도시·만료된 문구는 null. */
export function CityUrgency({ citySlug, className }: { citySlug: string; className?: string }) {
  const urgency = getCityUrgency(citySlug);
  if (!urgency) return null;
  return <UrgencyCallout urgency={urgency} className={className} />;
}

export type WhyBookNowProps = {
  variant?: 'compact' | 'full';
  tone?: 'light' | 'dark';
  citySlug?: string;
  /** 도시 페이지: 다른 도시 근거(예: 교토 객실단가)를 빼기 위한 도시. 긴급성 콜아웃은 띄우지 않는다. */
  reasonCity?: string;
  set?: ReasonSet;
  heading?: string;
  kicker?: string;
};

export function WhyBookNow({ variant = 'compact', tone = 'light', citySlug, reasonCity, set = 'all', heading, kicker }: WhyBookNowProps) {
  const id = useId();
  const titleId = `bk-why-${id.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const urgency = citySlug ? getCityUrgency(citySlug) : undefined;
  const reasons = getReasons(set, variant, reasonCity ?? citySlug).filter((r) => (variant === 'full' ? Boolean(r.source) : true)).slice(0, variant === 'full' ? 6 : 3);
  if (reasons.length === 0 && !urgency) return null;

  const isFull = variant === 'full';
  const className = ['bk-why', `bk-why--${variant}`, tone === 'dark' ? 'bk-why--dark bk-on-dark' : ''].filter(Boolean).join(' ');
  const resolvedHeading = heading ?? (isFull ? '먼저 잡아두는 이유(근거 있는 것만)' : '먼저 잡아두는 이유');

  return (
    <section className={className} aria-labelledby={titleId}>
      {isFull ? (
        <header className="bk-why__head">
          {kicker ? <p className="bk-why__kicker">{kicker}</p> : null}
          <h2 id={titleId} className="bk-why__title">
            {resolvedHeading}
          </h2>
        </header>
      ) : (
        <h2 id={titleId} className="bk-sr-only">
          {resolvedHeading}
        </h2>
      )}
      {urgency ? <UrgencyCallout urgency={urgency} /> : null}
      <ul className="bk-why__list">
        {reasons.map((reason) => {
          const Icon = icons[reason.icon];
          return (
            <li key={reason.id} className="bk-why__item">
              <Icon className="bk-why__icon" size={20} aria-hidden="true" />
              <div className="bk-why__content">
                <h3 className="bk-why__item-title">{reason.title}</h3>
                <p className="bk-why__body">{reason.body}</p>
                {reason.source ? (
                  <p className="bk-why__source">
                    <SourceLink source={reason.source} />
                    {isFull && reason.extraSources
                      ? reason.extraSources.map((extra) => (
                          <span key={extra.url}>
                            {' · '}
                            <SourceLink source={extra} />
                          </span>
                        ))
                      : null}
                    {isFull && reason.guideHref ? (
                      <>
                        {' · '}
                        <Link href={reason.guideHref}>자세히 보기 →</Link>
                      </>
                    ) : null}
                  </p>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default WhyBookNow;
