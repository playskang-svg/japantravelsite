// 콘텐츠 파일을 읽는 공용 유틸. new-guide / check-content 스크립트가 함께 쓴다.
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const GUIDES_DIR = path.join(ROOT, 'content', 'guides');
export const COLLECTIONS = ['senior-filial', 'priority', 'base'];

export function guideFiles() {
  return readdirSync(GUIDES_DIR)
    .filter((name) => name.endsWith('.json'))
    .sort();
}

export function readGuides() {
  return guideFiles().map((file) => {
    const full = path.join(GUIDES_DIR, file);
    const raw = readFileSync(full, 'utf8');
    try {
      return { file, data: JSON.parse(raw), parseError: null };
    } catch (error) {
      return { file, data: null, parseError: error.message };
    }
  });
}

/** lib/travel-data.ts 에서 도시·랜드마크 slug 를 뽑는다. 내부링크 검증용. */
export function readSiteSlugs() {
  const source = readFileSync(path.join(ROOT, 'lib', 'travel-data.ts'), 'utf8');
  const section = (startMarker, endMarker) => {
    const start = source.indexOf(startMarker);
    if (start === -1) return [];
    const end = endMarker ? source.indexOf(endMarker, start) : source.length;
    const body = source.slice(start, end === -1 ? source.length : end);
    return [...body.matchAll(/^\s{2,8}slug: '([^']+)'/gm)].map((m) => m[1]);
  };
  return {
    cities: section('export const cities', 'export const landmarks'),
    landmarks: section('export const landmarks', 'export const guides'),
  };
}

export function nextOrder(guides) {
  const orders = guides.map((g) => g.data?.order).filter((n) => typeof n === 'number');
  return orders.length ? Math.max(...orders) + 10 : 10;
}
