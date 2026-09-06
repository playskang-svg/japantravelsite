#!/usr/bin/env node
// 콘텐츠 검증. 빌드·배포 전에 자동 실행된다 (prebuild / predeploy).
// error 가 하나라도 있으면 종료코드 1. warn 은 통과시키되 화면에 남긴다.
import { COLLECTIONS, readGuides, readSiteSlugs } from './content-lib.mjs';

const errors = [];
const warnings = [];
const err = (file, message) => errors.push(`${file}: ${message}`);
const warn = (file, message) => warnings.push(`${file}: ${message}`);

const entries = readGuides();
if (entries.length === 0) err('content/guides', '가이드 JSON 파일이 하나도 없습니다.');

const site = readSiteSlugs();
const slugs = new Set();
const orders = new Map();

const STALE_DAYS = 180;
const REQUIRED_STRINGS = ['slug', 'category', 'title', 'eyebrow', 'summary', 'answer'];

for (const { file, data, parseError } of entries) {
  if (parseError) {
    err(file, `JSON 파싱 실패 — ${parseError}`);
    continue;
  }

  for (const key of REQUIRED_STRINGS) {
    if (typeof data[key] !== 'string' || data[key].trim() === '') err(file, `필수 항목 누락: ${key}`);
  }

  if (data.slug && file !== `${data.slug}.json`) err(file, `파일명과 slug 불일치 (slug=${data.slug})`);
  if (data.slug) {
    if (slugs.has(data.slug)) err(file, `slug 중복: ${data.slug}`);
    slugs.add(data.slug);
  }

  if (!COLLECTIONS.includes(data.collection)) err(file, `collection 값 오류: ${data.collection}`);
  if (typeof data.order !== 'number') {
    err(file, 'order 는 숫자여야 합니다.');
  } else if (orders.has(data.order)) {
    warn(file, `order 중복: ${data.order} (${orders.get(data.order)} 와 같음)`);
  } else {
    orders.set(data.order, file);
  }

  if (!Array.isArray(data.steps) || data.steps.length < 2) err(file, 'steps 는 2개 이상이어야 합니다.');
  if (!Array.isArray(data.checklist) || data.checklist.length < 3) err(file, 'checklist 는 3개 이상이어야 합니다.');

  const source = data.source;
  if (!source || typeof source.url !== 'string' || !/^https?:\/\//.test(source.url)) {
    err(file, 'source.url 이 없거나 http(s) 주소가 아닙니다.');
  }
  if (source?.url?.includes('TODO')) err(file, 'source.url 에 TODO 가 남아 있습니다.');
  for (const s of [source, ...(data.sources ?? [])]) {
    if (s && !/^\d{4}-\d{2}-\d{2}$/.test(s.checkedAt ?? '')) err(file, `출처 확인일(checkedAt) 형식 오류: ${s?.label ?? '(이름 없음)'}`);
  }

  const oldest = [source, ...(data.sources ?? [])]
    .map((s) => s?.checkedAt)
    .filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d ?? ''))
    .sort((a, b) => (a < b ? -1 : a > b ? 1 : 0))[0];
  if (oldest && (Date.now() - Date.parse(oldest)) / 86400000 > STALE_DAYS) {
    warn(file, `출처 확인일이 ${oldest} 입니다 — 다시 확인하고 checkedAt/updatedAt 을 갱신하세요.`);
  }

  const raw = JSON.stringify(data);
  if (raw.includes('TODO')) err(file, '본문에 TODO 가 남아 있습니다. 초안 상태로 배포하지 않습니다.');

  if (data.title && data.title.length > 45) warn(file, `제목 ${data.title.length}자 — 검색결과에서 잘릴 수 있습니다 (45자 이하 권장).`);
  if (data.summary && (data.summary.length < 45 || data.summary.length > 160)) {
    warn(file, `summary ${data.summary.length}자 — 메타 설명은 45~160자를 권장합니다.`);
  }
  if (!data.targetKeyword) warn(file, 'targetKeyword 가 없습니다.');
  if (!data.updatedAt) warn(file, 'updatedAt 이 없습니다.');
  for (const key of ['publishedAt', 'updatedAt']) {
    if (data[key] && !/^\d{4}-\d{2}-\d{2}$/.test(data[key])) err(file, `${key} 날짜 형식 오류: ${data[key]}`);
  }
  if (data.publishedAt && data.updatedAt && data.updatedAt < data.publishedAt) {
    err(file, 'updatedAt 이 publishedAt 보다 빠릅니다.');
  }

  if (data.citySlug && !site.cities.includes(data.citySlug)) err(file, `citySlug 가 존재하지 않습니다: ${data.citySlug}`);
}

// 내부 링크 검증 (모든 slug 를 모은 뒤)
const known = {
  guide: slugs,
  city: new Set(site.cities),
  landmark: new Set(site.landmarks),
};
const staticPaths = new Set(['/', '/guides', '/essentials', '/deals', '/affiliate-policy']);

for (const { file, data } of entries) {
  if (!data) continue;
  for (const related of data.relatedGuideSlugs ?? []) {
    if (!slugs.has(related)) err(file, `relatedGuideSlugs 에 없는 글: ${related}`);
    if (related === data.slug) err(file, 'relatedGuideSlugs 가 자기 자신을 가리킵니다.');
  }
  const hrefs = [...JSON.stringify(data).matchAll(/"href":"([^"]+)"/g)].map((m) => m[1]);
  for (const href of hrefs) {
    if (!href.startsWith('/')) continue;
    const [pathname] = href.split('#');
    if (staticPaths.has(pathname)) continue;
    const match = pathname.match(/^\/(guide|city|landmark)\/([^/]+)$/);
    if (!match) {
      warn(file, `확인 필요한 내부 링크: ${href}`);
      continue;
    }
    if (!known[match[1]].has(match[2])) err(file, `깨진 내부 링크: ${href}`);
  }
}

const byCollection = COLLECTIONS.map((c) => `${c} ${entries.filter((e) => e.data?.collection === c).length}`).join(' / ');
console.log(`콘텐츠 검사: 글 ${entries.length}편 (${byCollection}), 도시 ${site.cities.length}, 랜드마크 ${site.landmarks.length}`);

if (warnings.length) {
  console.log(`\n경고 ${warnings.length}건`);
  for (const w of warnings) console.log(`  - ${w}`);
}
if (errors.length) {
  console.error(`\n오류 ${errors.length}건`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log('\n오류 없음.');
