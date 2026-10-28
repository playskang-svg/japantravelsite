import { allGuides, priorityGuides } from '@/lib/guides-loader';
import { stayGroups } from '@/lib/stay-guides';
import { categoriesInUse, categoryAnchor, regionAnchor } from '@/lib/taxonomy';
import { cities } from '@/lib/travel-data';

export type NavLink = { label: string; href: string; note?: string };
export type NavSection = { label: string; href?: string; children?: NavLink[] };

export { regionAnchor };

/**
 * 한 축의 갈래를 /guides 의 해당 섹션으로 보낸다.
 * 예전에는 regionName 에 '교통'·'공항' 같은 말이 들어갔는지로 메뉴를 만들어서,
 * 지역 표기가 조금만 달라져도 메뉴에서 조용히 빠졌다. 이제 축으로 고른다.
 */
function categoryLinks(topic: Parameters<typeof categoriesInUse>[1], only?: readonly string[]): NavLink[] {
  return categoriesInUse(allGuides, topic)
    .filter((category) => !only || only.includes(category))
    .map((category) => ({ label: category, href: `/guides#${categoryAnchor(category)}` }));
}

export const navSections: NavSection[] = [
  {
    label: '주요도시',
    children: cities.map((city) => ({ label: city.name, href: `/city/${city.slug}`, note: city.label })),
  },
  {
    label: '숙소 고르기',
    children: [
      { label: '숙소 전체 보기', href: '/stay', note: '인원·위치·예산으로 좁히는 순서' },
      { label: '도시별 추천 숙소 예약', href: '/hotels', note: '8개 도시 편집부 1순위 · 무료취소 요금' },
      ...stayGroups.map((group) => ({ label: group.kicker, href: `/stay#${group.id}`, note: group.label })),
    ],
  },
  { label: '교통·이동', children: categoryLinks('지역', ['교통 패스', '도시 교통', '공항 이동']) },
  { label: '항공권', children: categoryLinks('항공') },
  {
    label: '여행 준비',
    children: [
      { label: '준비물 허브', href: '/essentials', note: '통신·결제·짐을 한 페이지에서' },
      ...categoryLinks('여행팁'),
    ],
  },
  { label: '랜드마크', href: '/#landmarks' },
  { label: '호텔 가격 비교', href: '/hotels' },
  { label: '입장권·패스', href: '/tickets' },
  { label: '할인·패스', href: '/deals' },
  { label: '전체 주제글', href: '/guides' },
];

/** /guides 의 지역 섹션 순서 — 주요도시를 먼저 둔다. */
export const regionOrder: string[] = [
  ...cities.map((city) => city.name),
  ...[...new Set(priorityGuides.map((guide) => guide.regionName).filter(Boolean))] as string[],
];
