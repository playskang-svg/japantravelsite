import { ArrowRight } from 'lucide-react';
import { SHOPPINGCONNECT_CHECKED_AT, type ShoppingConnectPick } from '@/lib/shoppingconnect-picks';

type Props = { pick: ShoppingConnectPick };

/** 네이버 쇼핑 커넥트 eSIM 링크 카드(글당 1개). 고지는 글 상단 AffiliateDisclosure 가 맡는다. 스타일은 여행 커넥트 카드(tc-card)를 재사용한다. */
export function ShoppingConnectCard({ pick }: Props) {
  const price = new Intl.NumberFormat('ko-KR').format(pick.price);
  return (
    <aside className="tc-card tc-card--top" aria-label="eSIM 상품 확인">
      <p className="tc-card__lead">{pick.lead}</p>
      <p className="tc-card__meta">
        <strong>{pick.name}</strong>
        <span>1일 기준 {price}원</span>
        <small>확인일 {SHOPPINGCONNECT_CHECKED_AT} 기준, 변동 가능</small>
      </p>
      <a className="tc-card__button" href={pick.href} target="_blank" rel="sponsored noopener noreferrer">
        네이버 쇼핑에서 조건·가격 확인 <ArrowRight size={16} aria-hidden="true" />
      </a>
    </aside>
  );
}

export default ShoppingConnectCard;
