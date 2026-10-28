import type { CSSProperties } from 'react';
import { BedDouble, TicketCheck } from 'lucide-react';

type Props = {
  kind: 'hotel' | 'ticket';
  /** 큰 배경 글자(도시 현지 표기 예: 名古屋) */
  mark?: string;
  label?: string;
  name: string;
  nameLang?: string;
  rank?: number;
  accent?: string;
  compact?: boolean;
  className?: string;
};

/** 사진이 없는 상품의 타이포 패널(SPEC §3-5-t). 스톡 사진·풍경 흉내 그라데이션은 쓰지 않는다. */
export function TypoPanel({ kind, mark, label, name, nameLang, rank, accent, compact = false, className }: Props) {
  const style = accent ? ({ '--city-accent': accent } as CSSProperties) : undefined;
  const Icon = kind === 'hotel' ? BedDouble : TicketCheck;
  return (
    <div className={['bk-typo', 'bk-on-dark', compact ? 'bk-typo--compact' : '', className].filter(Boolean).join(' ')} style={style}>
      {mark ? (
        <span className="bk-typo__mark" aria-hidden="true">
          {mark}
        </span>
      ) : null}
      {rank ? (
        <span className="bk-rank" aria-hidden="true">
          {String(rank).padStart(2, '0')}
        </span>
      ) : null}
      <div className="bk-typo__text">
        {label ? <span className="bk-pill bk-pill--on-photo">{label}</span> : null}
        <strong className="bk-typo__name" lang={nameLang}>
          {name}
        </strong>
      </div>
      <Icon className="bk-typo__icon" size={18} aria-hidden="true" />
    </div>
  );
}

export default TypoPanel;
