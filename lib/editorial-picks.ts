import { getGuide } from '@/lib/travel-data';
import type { Guide } from '@/lib/guide-types';

/**
 * /guides 상단에 먼저 보여줄 대표 가이드.
 *
 * 고르는 기준: 도시를 가리지 않는 결정(준비물·통신·서류·결제)과 숙소 위치·공항 이동처럼
 * 다른 글에서 가장 많이 참조하는(relatedGuideSlugs 유입 상위) 글을 하나씩만 골랐다.
 * 2026-12-14 기준 유입: 여행준비물 7 · eSIM 8 · 여권 9 · DCC결제 7 · 오사카숙소 15 · 간사이심야 7.
 * 제휴 여부가 아니라 검색 의도와 참조 수로만 정렬한다.
 */
export const REPRESENTATIVE_GUIDE_SLUGS = [
  'japan-trip-packing-checklist',
  'japan-esim-3n4d-data',
  'japan-passport-validity',
  'japan-dcc-block-krw-payment',
  'osaka-namba-vs-umeda-hotel',
  'kix-late-arrival',
] as const;

/** 파일이 사라져도 목록이 깨지지 않게 존재하는 글만 남긴다. */
export const representativeGuides: Guide[] = REPRESENTATIVE_GUIDE_SLUGS.map((slug) => getGuide(slug)).filter(
  (guide): guide is Guide => Boolean(guide),
);
