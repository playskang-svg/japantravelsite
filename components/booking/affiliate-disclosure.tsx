import Link from 'next/link';
import { Info } from 'lucide-react';

type Props = {
  compact?: boolean;
  scope?: 'guide' | 'page';
  coupang?: boolean;
  /** 제휴 링크 줄을 끌 때(쿠팡 고지만 필요한 페이지). 기본 true */
  affiliate?: boolean;
  /** 네이버 여행 커넥트 패키지 카드가 있는 글 */
  travelconnect?: boolean;
  /** 네이버 쇼핑 커넥트 상품 카드가 있는 글(eSIM 등) */
  shoppingconnect?: boolean;
};

/** 제휴 고지(SPEC §3-7). 페이지의 첫 제휴 링크보다 DOM·시각 모두 위에 둔다. 접지 않는다. */
export function AffiliateDisclosure({ compact = false, scope = 'page', coupang = false, affiliate = true, travelconnect = false, shoppingconnect = false }: Props) {
  const subject = scope === 'guide' ? '이 글' : '이 페이지';

  if (compact) {
    return (
      <p className="bk-disclosure bk-disclosure--compact">
        <Info size={14} aria-hidden="true" />
        <span>
          {subject}에는 제휴 링크가 포함되어 있으며, 예약 시 일정액의 수수료를 받을 수 있습니다. 제휴 링크로 예약해도 독자가 내는 가격은 같습니다.
        </span>
      </p>
    );
  }

  if (!coupang && !affiliate && !travelconnect && !shoppingconnect) return null;

  return (
    <aside className="bk-disclosure" aria-label="제휴 고지">
      {coupang ? (
        <p className="bk-disclosure__line">
          <strong>쿠팡파트너스</strong> 이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.
        </p>
      ) : null}
      {travelconnect ? (
        <p className="bk-disclosure__line">
          <strong>네이버 여행 커넥트</strong> 네이버 여행 커넥트 활동의 일환으로 예약·이용 완료 시 수수료를 받을 수 있습니다.
        </p>
      ) : null}
      {shoppingconnect ? (
        <p className="bk-disclosure__line">
          <strong>네이버 쇼핑 커넥트</strong> 네이버 쇼핑 커넥트 활동의 일환으로 구매 완료 시 수수료를 받을 수 있습니다.
        </p>
      ) : null}
      {affiliate ? (
        <p className="bk-disclosure__line">
          <strong>제휴 링크</strong> {subject}에는 제휴 링크가 포함되어 있으며, 예약 시 일정액의 수수료를 받을 수 있습니다. 제휴 링크로 예약해도 독자가 내는 가격은
          같습니다. <Link href="/affiliate-policy">운영 원칙</Link>
        </p>
      ) : null}
    </aside>
  );
}

export default AffiliateDisclosure;
