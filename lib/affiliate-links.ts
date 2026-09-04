export type AffiliateLink = {
  provider: '세시간전' | '클룩' | '아고다' | '익스피디아' | '트립닷컴' | '기타';
  url: string;
  label?: string;
};

// 호텔·입장권 ID와 제휴 URL을 한곳에서 연결합니다.
// 값이 없는 항목은 콘텐츠만 표시되고 구매 버튼은 렌더링되지 않습니다.
export const affiliateLinks: Record<string, AffiliateLink> = {};

export function getAffiliateLink(itemId: string) {
  return affiliateLinks[itemId];
}
