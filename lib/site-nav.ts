import { priorityGuides } from '@/lib/guides-loader';
import { stayGroups } from '@/lib/stay-guides';
import { cities } from '@/lib/travel-data';

export type NavLink = { label: string; href: string; note?: string };
export type NavSection = { label: string; href?: string; children?: NavLink[] };

/** /guides 의 지역 섹션이 쓰는 앵커 규칙. 이 함수와 섹션 id 가 어긋나면 링크가 깨진다. */
export function regionAnchor(region: string) {
  return `region-${region.replace(/\s+/g, '-')}`;
}

const TRANSPORT_PATTERN = /교통|이동|공항|출발|항공권/;

/** 교통 성격의 지역 태그만 모아 /guides 의 해당 섹션으로 보낸다. */
function transportLinks(): NavLink[] {
  const regions = new Set<string>();
  for (const guide of priorityGuides) {
    if (guide.regionName && TRANSPORT_PATTERN.test(guide.regionName)) regions.add(guide.regionName);
  }
  return [...regions].map((region) => ({ label: region, href: `/guides#${regionAnchor(region)}` }));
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
      ...stayGroups.map((group) => ({ label: group.kicker, href: `/stay#${group.id}`, note: group.label })),
    ],
  },
  { label: '교통·이동', children: transportLinks() },
  { label: '랜드마크', href: '/#landmarks' },
  { label: '여행 준비물', href: '/essentials' },
  { label: '할인·패스', href: '/deals' },
  { label: '전체 주제글', href: '/guides' },
];
