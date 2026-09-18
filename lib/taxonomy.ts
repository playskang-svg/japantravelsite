import type { Guide } from '@/lib/guide-types';

/**
 * 콘텐츠 분류의 단일 기준.
 *
 * 축(topic)은 넷이다 — 지역 · 항공 · 숙소 · 여행팁.
 * 갈래(category)는 축 안에서만 쓰고, 지역(regionName)은 도시 이름 하나로만 쓴다.
 *
 * 내비게이션·목록 페이지는 전부 이 파일을 읽는다. 글 제목이나 지역 표기를
 * 정규식으로 짐작하지 않는다(예전에는 regionName 에 '교통'이 들어갔는지로
 * 교통 메뉴를 만들었고, 표기가 갈리면 메뉴에서 조용히 빠졌다).
 *
 * 새 갈래를 만들 때는 여기와 scripts/normalize-taxonomy.mjs 를 함께 고친다.
 */

export const TOPICS = ['지역', '항공', '숙소', '여행팁'] as const;
export type Topic = (typeof TOPICS)[number];

export const TOPIC_META: Record<Topic, { label: string; note: string }> = {
  지역: { label: '지역에서 쓰는 정보', note: '입장권·패스·현지 이동처럼 그 도시에 도착한 뒤 쓰는 정보입니다.' },
  항공: { label: '항공권과 기내', note: '언제 어디서 사는지, 무엇을 들고 탈 수 있는지를 다룹니다.' },
  숙소: { label: '숙소 고르기', note: '인원·위치·온천·예산 조건으로 좁히는 기준입니다.' },
  여행팁: { label: '출발 전 준비', note: '도시를 가리지 않고 매번 걸리는 준비와 규정입니다.' },
};

/** 축별 갈래. 배열 순서가 화면 노출 순서다. */
export const CATEGORIES: Record<Topic, readonly string[]> = {
  지역: ['입장권', '교통 패스', '도시 교통', '공항 이동', '현지 정보'],
  항공: ['항공권', '수하물·기내'],
  숙소: ['숙소 인원', '숙소 위치', '숙소 온천', '숙소 가성비', '숙소 역·공항', '숙소 중소도시'],
  여행팁: ['준비물', '환전·결제', '통신', '날씨·옷차림', '안전', '매너', '예약 타이밍', '동반 여행'],
};

export const ALL_CATEGORIES: readonly string[] = TOPICS.flatMap((topic) => CATEGORIES[topic]);

const TOPIC_BY_CATEGORY = new Map<string, Topic>(
  TOPICS.flatMap((topic) => CATEGORIES[topic].map((category) => [category, topic] as const)),
);

/** 글의 축. JSON 에 topic 이 없으면 category 로 되찾는다. */
export function topicOf(guide: Guide): Topic | undefined {
  if (guide.topic && (TOPICS as readonly string[]).includes(guide.topic)) return guide.topic as Topic;
  return TOPIC_BY_CATEGORY.get(guide.category);
}

export function topicOfCategory(category: string): Topic | undefined {
  return TOPIC_BY_CATEGORY.get(category);
}

/** 도시가 붙지 않는 글의 지역 표기. 화면과 앵커에서 같은 값을 쓴다. */
export const NATIONWIDE = '일본 전역';

export function regionOf(guide: Guide): string {
  return guide.regionName ?? NATIONWIDE;
}

/** 앵커 규칙. 이 함수와 섹션 id 가 어긋나면 링크가 조용히 깨진다. */
export function regionAnchor(region: string) {
  return `region-${region.replace(/\s+/g, '-')}`;
}

export function categoryAnchor(category: string) {
  return `topic-${category.replace(/[\s·]+/g, '-')}`;
}

export type Group<T> = { key: T; items: Guide[] };

/**
 * 도시별로 묶는다. `order` 가 이미 노출 순서이므로 글 순서는 그대로 두고,
 * 그룹 순서만 `regionOrder` 로 정한다(주요도시 먼저, 나머지는 글이 많은 순).
 */
export function groupByRegion(items: readonly Guide[], regionOrder: readonly string[]): Group<string>[] {
  const map = new Map<string, Guide[]>();
  for (const guide of items) {
    const region = regionOf(guide);
    if (region === NATIONWIDE) continue;
    if (!map.has(region)) map.set(region, []);
    map.get(region)!.push(guide);
  }
  const rank = (region: string) => {
    const index = regionOrder.indexOf(region);
    return index >= 0 ? index : regionOrder.length;
  };
  return [...map.entries()]
    .map(([key, groupItems]) => ({ key, items: groupItems }))
    .sort((a, b) => rank(a.key) - rank(b.key) || b.items.length - a.items.length || a.key.localeCompare(b.key));
}

/** 도시가 없는 글을 축 → 갈래 순서로 묶는다. */
export function groupByCategory(items: readonly Guide[]): Group<string>[] {
  const map = new Map<string, Guide[]>();
  for (const guide of items) {
    if (regionOf(guide) !== NATIONWIDE) continue;
    if (!map.has(guide.category)) map.set(guide.category, []);
    map.get(guide.category)!.push(guide);
  }
  return ALL_CATEGORIES.filter((category) => map.has(category)).map((category) => ({
    key: category,
    items: map.get(category)!,
  }));
}

/** 특정 축의 갈래 중 글이 한 편이라도 있는 것만. 내비게이션이 쓴다. */
export function categoriesInUse(items: readonly Guide[], topic: Topic): string[] {
  const used = new Set(items.filter((guide) => topicOf(guide) === topic).map((guide) => guide.category));
  return CATEGORIES[topic].filter((category) => used.has(category));
}
