#!/usr/bin/env node
// 새 가이드 초안 파일을 만든다.
//   npm run content:new -- <slug> [--collection priority] [--title "..."] [--keyword "..."]
// 만들어진 JSON 의 TODO 를 채운 뒤 npm run content:check 로 검증한다.
import { existsSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { COLLECTIONS, GUIDES_DIR, nextOrder, readGuides } from './content-lib.mjs';

const argv = process.argv.slice(2);
const slug = argv.find((a) => !a.startsWith('--'));
const flag = (name, fallback) => {
  const i = argv.indexOf(`--${name}`);
  return i === -1 ? fallback : argv[i + 1];
};

if (!slug) {
  console.error('사용법: npm run content:new -- <slug> [--collection priority] [--title "제목"] [--keyword "타깃 키워드"]');
  process.exit(1);
}
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  console.error(`slug 형식 오류: "${slug}" — 소문자·숫자·하이픈만 사용합니다.`);
  process.exit(1);
}

const collection = flag('collection', 'priority');
if (!COLLECTIONS.includes(collection)) {
  console.error(`collection 은 ${COLLECTIONS.join(' | ')} 중 하나여야 합니다.`);
  process.exit(1);
}

const target = path.join(GUIDES_DIR, `${slug}.json`);
if (existsSync(target)) {
  console.error(`이미 있는 글입니다: content/guides/${slug}.json — 새로 만들지 말고 이 파일을 UPDATE 하세요.`);
  process.exit(1);
}

const guides = readGuides();
const today = new Date().toISOString().slice(0, 10);

const draft = {
  collection,
  order: nextOrder(guides),
  slug,
  category: 'TODO: 항공·수하물 / 준비물 / 숙소 / 티켓 / 통신 중 하나',
  title: flag('title', 'TODO: 지역 + 실제 검색어 + 현실적인 궁금증'),
  eyebrow: 'TODO: 일본여행 · 짧은 라벨',
  summary: 'TODO: 검색결과에 보일 80~140자 요약. 이 글이 어떤 결정을 끝내주는지 쓴다.',
  targetKeyword: flag('keyword', 'TODO: 실제 검색어'),
  audience: 'TODO: 누가 이 글을 검색하는가',
  publishedAt: today,
  updatedAt: today,
  answer: 'TODO: 결론 먼저. 두세 문장으로 답을 끝낸다.',
  steps: [
    { title: 'TODO: 첫 단계', body: 'TODO: 실제로 무엇을 확인·실행하는지.' },
    { title: 'TODO: 둘째 단계', body: 'TODO' },
    { title: 'TODO: 셋째 단계', body: 'TODO' },
  ],
  checklist: ['TODO 확인 항목 1', 'TODO 확인 항목 2', 'TODO 확인 항목 3'],
  sections: [
    { title: 'TODO: 검색에서 자주 놓치는 부분', paragraphs: ['TODO'] },
  ],
  mistakes: ['TODO: 흔한 실수'],
  faq: [{ question: 'TODO: 실제로 많이 묻는 질문', answer: 'TODO' }],
  relatedGuideSlugs: [],
  source: {
    label: 'TODO: 공식 출처 이름 (정부·항공사·공식 관광기구 등)',
    url: 'https://TODO',
    checkedAt: today,
  },
};

writeFileSync(target, JSON.stringify(draft, null, 2) + '\n', 'utf8');
console.log(`만들었습니다: content/guides/${slug}.json (collection=${collection}, order=${draft.order})`);
console.log('다음: TODO 를 채우고 `npm run content:check` 로 검증하세요.');
