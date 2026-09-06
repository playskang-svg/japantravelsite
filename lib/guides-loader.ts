import type { Guide } from '@/lib/guide-types';

/**
 * 콘텐츠 로더.
 *
 * 글 한 편 = content/guides/<slug>.json 파일 하나다.
 * 새 글을 추가할 때 이 파일이나 다른 코드를 수정할 필요는 없다.
 * `npm run content:new -- <slug>` 로 초안 파일을 만들면 빌드에 자동 포함된다.
 */

export type GuideCollection = 'senior-filial' | 'priority' | 'base';

export type GuideRecord = Guide & {
  /** 묶음 구분. 목록 정렬·필터에만 쓰고 페이지 렌더링에는 넘기지 않는다. */
  collection: GuideCollection;
  /** 노출 순서. 값이 작을수록 앞이다. 새 글은 기존 최대값 + 10을 쓴다. */
  order: number;
};

const modules = import.meta.glob('../content/guides/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, GuideRecord>;

function toGuide(record: GuideRecord): Guide {
  const { collection, order, ...guide } = record;
  void collection;
  void order;
  return guide;
}

const records: GuideRecord[] = Object.values(modules).sort(
  (a, b) => a.order - b.order || a.slug.localeCompare(b.slug),
);

/** 정렬된 원본 레코드. collection/order 가 필요한 스크립트·목록에서 쓴다. */
export const guideRecords: readonly GuideRecord[] = records;

/** 사이트 전체 가이드. 기존 `guides` 배열과 순서가 같다. */
export const allGuides: Guide[] = records.map(toGuide);

export function guidesIn(collection: GuideCollection): Guide[] {
  return records.filter((record) => record.collection === collection).map(toGuide);
}

export const seniorFilialGuides: Guide[] = guidesIn('senior-filial');
export const priorityGuides: Guide[] = guidesIn('priority');
export const baseGuides: Guide[] = guidesIn('base');
