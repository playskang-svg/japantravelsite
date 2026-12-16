import { ArrowRight } from 'lucide-react';
import { COUPANG_CHECKED_AT, type CoupangItem } from '@/lib/coupang-picks';

type Props = { picks: { item: CoupangItem; lead: string }[] };

/** 글 본문 중간의 쿠팡파트너스 상품 카드. 상품 이미지·이름·참고가 + 버튼 앞 한 줄(클릭할 이유). 고지는 글 상단 AffiliateDisclosure 가 맡는다. */
export function CoupangPickCards({ picks }: Props) {
  return (
    <aside className="coupang-pick-cards" aria-label="필요할 때만 챙길 준비물">
      <p className="kicker">필요할 때만 챙길 준비물</p>
      <div className="coupang-pick-grid">
        {picks.map(({ item, lead }) => (
          <article className="coupang-pick-card" key={item.key}>
            <div className="coupang-pick-image">
              {/* 쿠팡 CDN 썸네일 원본을 그대로 쓴다. */}
              {/* oxlint-disable-next-line next/no-img-element */}
              <img src={item.img} alt={item.name} width={212} height={212} loading="lazy" decoding="async" />
            </div>
            <h3>{item.name}</h3>
            <p className="coupang-pick-price">참고가 {new Intl.NumberFormat('ko-KR').format(item.price)}원 · {COUPANG_CHECKED_AT} 확인</p>
            <p className="coupang-pick-lead">{lead}</p>
            <a href={item.href} target="_blank" rel="sponsored nofollow noopener" data-provider="coupang" data-item={item.key} data-placement="inline_card">
              쿠팡에서 가격·배송 확인 <ArrowRight size={15} aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
      <p className="coupang-pick-note">가격·재고·배송은 쿠팡에서 바뀔 수 있으니 결제 전 상품 상세페이지의 최신 정보를 확인하세요.</p>
    </aside>
  );
}

export default CoupangPickCards;
