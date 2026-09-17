import type { Guide, Source } from '@/lib/guide-types';
import { allGuides } from '@/lib/guides-loader';
import { cities } from '@/lib/travel-data';

/**
 * 숙소 허브(/stay)의 그룹 정의.
 *
 * 규칙 하나다 — `category` 가 '숙소' 로 시작하면 이 허브에 들어온다.
 * 새 글은 content/guides/<slug>.json 의 category 를 아래 값 중 하나로 쓰면
 * 코드를 고치지 않아도 해당 섹션에 붙는다.
 *
 * 그룹 순서는 검색 수요와 진입 가능성을 함께 본 순서다(docs/stay-keyword-plan.md).
 */

export const STAY_CATEGORY_PREFIX = '숙소';

export type StayGroup = {
  id: string;
  category: string;
  label: string;
  kicker: string;
  note: string;
};

export const stayGroups: StayGroup[] = [
  {
    id: 'people',
    category: '숙소 인원',
    label: '3인 이상, 방부터 막힐 때',
    kicker: '인원으로 좁히기',
    note: '일본 호텔은 2인 정원이 기본이라 인원이 늘면 선택지가 급격히 줄어듭니다. 다다미방과 커넥팅룸이 어디서 열리는지부터 봅니다.',
  },
  {
    id: 'area',
    category: '숙소 위치',
    label: '도시 안에서 어느 동네에 묵을까',
    kicker: '위치로 좁히기',
    note: '같은 도시라도 첫날과 마지막 날의 이동이 숙소 위치를 결정합니다.',
  },
  {
    id: 'onsen',
    category: '숙소 온천',
    label: '온천과 료칸, 도시 일정에 넣을 수 있을까',
    kicker: '온천으로 좁히기',
    note: '료칸 1박을 따로 잡을지, 시내 대욕장 호텔로 대신할지를 일정 기준으로 나눕니다.',
  },
  {
    id: 'budget',
    category: '숙소 가성비',
    label: '숙박비를 줄이면 무엇을 내주게 되는가',
    kicker: '예산으로 좁히기',
    note: '가격만 보고 고르면 이동 시간과 짐 동선에서 되돌려 줍니다. 무엇을 포기하는지 함께 적습니다.',
  },
  {
    id: 'access',
    category: '숙소 역·공항',
    label: '역과 공항에서 가까운 곳',
    kicker: '동선으로 좁히기',
    note: '이른 비행기, 늦은 도착, 큰 짐처럼 숙소를 이동에 맞춰야 하는 일정입니다.',
  },
  {
    id: 'small-city',
    category: '숙소 중소도시',
    label: '중소도시와 근교',
    kicker: '지역으로 좁히기',
    note: '역·항구·렌터카 주차처럼 대도시와 다른 기준이 필요한 곳입니다.',
  },
];

export function isStayGuide(guide: Guide): boolean {
  return guide.category.startsWith(STAY_CATEGORY_PREFIX);
}

/** 숙소 글 전체. 그룹 순서를 따르고, 그룹 안에서는 로더의 order 순서를 유지한다. */
export const stayGuides: Guide[] = stayGroups.flatMap((group) =>
  allGuides.filter((guide) => guide.category === group.category),
);

export type StaySection = StayGroup & { guides: Guide[] };

/** 글이 한 편이라도 있는 그룹만 돌려준다. 빈 섹션을 화면에 남기지 않는다. */
export function getStaySections(): StaySection[] {
  return stayGroups
    .map((group) => ({ ...group, guides: allGuides.filter((guide) => guide.category === group.category) }))
    .filter((section) => section.guides.length > 0);
}

export type CityAreaComparison = {
  name: string;
  href: string;
  headers: [string, string, string];
  rows: { area: string; a: string; b: string }[];
  source: Source;
};

/**
 * "OO에서 어디에 묵을까" 지역 비교표 모음.
 *
 * 도시 허브(cities[])가 있는 도쿄·오사카·후쿠오카는 city.areas를 쓰고,
 * 그 외는 comparison.headers[0] === '지역' 인 숙소 위치/중소도시 글에서 뽑는다.
 * 새 지역 글도 이 헤더 규칙만 지키면 코드를 고치지 않아도 이 목록에 자동으로 붙는다.
 */
export function getCityAreaComparisons(): CityAreaComparison[] {
  const fromCities: CityAreaComparison[] = cities
    .filter((city) => city.areas.length > 0)
    .map((city) => ({
      name: city.name,
      href: `/city/${city.slug}`,
      headers: ['지역', '잘 맞는 경우', '주의'],
      rows: city.areas.map((area) => ({ area: area.name, a: area.fit, b: area.caution })),
      source: city.sources[0],
    }));

  const fromGuides: CityAreaComparison[] = allGuides
    .filter((guide) => isStayGuide(guide) && !guide.citySlug && guide.regionName && guide.comparison?.headers[0] === '지역')
    .map((guide) => ({
      name: guide.regionName!,
      href: `/guide/${guide.slug}`,
      headers: guide.comparison!.headers as [string, string, string],
      rows: guide.comparison!.rows.map((row) => ({ area: row[0], a: row[1], b: row[2] })),
      source: guide.source,
    }));

  return [...fromCities, ...fromGuides];
}
