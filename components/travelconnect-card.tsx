import { ArrowRight } from 'lucide-react';
import { TRAVELCONNECT_CHECKED_AT, type TravelConnectPick } from '@/lib/travelconnect-picks';

type Props = { pick: TravelConnectPick; variant?: 'top' | 'bottom' };

/** 네이버 여행 커넥트 패키지 링크 카드(글당 위 1개 + 아래 1개, 같은 URL). 고지는 글 상단 AffiliateDisclosure 가 맡는다. */
export function TravelConnectCard({ pick, variant = 'top' }: Props) {
  const price = new Intl.NumberFormat('ko-KR').format(pick.price);
  return (
    <aside className={`tc-card tc-card--${variant}`} aria-label="패키지 여행 예약 확인">
      <p className="tc-card__lead">{pick.lead}</p>
      {variant === 'top' ? (
        <p className="tc-card__meta">
          <strong>{pick.name}</strong>
          <span>{pick.duration} · {pick.departure} 출발 · {price}원</span>
          <small>확인일 {TRAVELCONNECT_CHECKED_AT} 기준, 변동 가능</small>
        </p>
      ) : null}
      <a className="tc-card__button" href={pick.href} target="_blank" rel="sponsored noopener noreferrer">
        네이버 여행에서 일정·가격 확인 <ArrowRight size={16} aria-hidden="true" />
      </a>
    </aside>
  );
}

export default TravelConnectCard;
