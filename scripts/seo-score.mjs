#!/usr/bin/env node
// RankMath 채점 기준을 이 사이트 스키마에 맞춘 온페이지 SEO 점수 계산기.
// 플러그인을 설치하는 게 아니라, RankMath가 보는 항목만 같은 방식으로 본다.
// 사용: node scripts/seo-score.mjs [--min 80] [--slug <slug>] [--json]

import { readdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const GUIDE_DIR = join(ROOT, 'content/guides');

const args = process.argv.slice(2);
const MIN = Number(argFlag('--min') ?? 80);
// 본문 길이 만점 기준. RankMath 영어 기준(600단어)은 한국어로 약 1,300~1,500자다.
// 팁스피디아는 2,000자를 자체 규칙으로 쓰고 있어 기본값은 1,500자로 두고 플래그로 조정한다.
const LEN_MIN = Number(argFlag('--len-min') ?? 1500);
const ONLY = argFlag('--slug');
const AS_JSON = args.includes('--json');

function argFlag(name) {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
}

// RankMath의 power word(주목·호기심)와 emotion word(감정)를 한국어로 나눠 옮긴 목록.
// 원본 검사는 영문 기준이라 한국어 대응 목록을 직접 만들었다.
const POWER_WORDS = [
  '총정리', '완벽', '필수', '최신', '한눈에', '체크리스트', '꿀팁', '비교',
  '기준', '방법', '얼마', '언제', '어디', '차이', '추천', '정리',
];
const EMOTION_WORDS = [
  '실패', '후회', '놓치', '손해', '억울', '걱정', '불안', '안심', '편하게',
  '쉽게', '확실', '진짜', '헷갈', '막막', '당황', '아깝', '다행', '무료',
  '공짜', '주의', '안 되는', '안되는', '못하', '괜찮', '조심',
];

// 한글 키워드 ↔ 영문 slug 토큰. slug 검사에 쓴다.
// 값이 배열이면 하나만 맞아도 통과다 — 같은 뜻을 slug 마다 다르게 쓰기 때문이다
// (숙소가 stay 인 글도 hotel 인 글도 있다). 표기가 갈리는 지명도 양쪽을 넣는다.
const SLUG_TOKENS = {
  마쓰야마: 'matsuyama', 다카마쓰: 'takamatsu', 가와라마치: 'kawaramachi',
  나오시마: 'naoshima', 항구: 'port', 도고온천: 'dogo', 오카이도: ['okaido', 'city'],
  마쓰야마시역: ['shieki', 'city'], 입장권: ['ticket', 'pass', 'studio'],
  익스프레스: 'express', 보조배터리: ['powerbank', 'battery'], 기내: 'carry-on', 반입: 'carry-on',
  후쿠오카: 'fukuoka', 오사카: 'osaka', 도쿄: 'tokyo', 교토: 'kyoto', 삿포로: 'sapporo',
  유후인: 'yufuin', 벳푸: 'beppu', 나가사키: 'nagasaki', 구마모토: 'kumamoto',
  오키나와: 'okinawa', 다카마츠: 'takamatsu', 마츠야마: 'matsuyama', 하코다테: 'hakodate',
  하카타: 'hakata', 난바: 'namba', 우메다: 'umeda', 텐진: 'tenjin', 신주쿠: 'shinjuku',
  시부야: 'shibuya', 김해: 'gimhae', 인천: 'incheon', 대구: 'daegu', 제주: 'jeju',
  호텔: 'hotel', 숙소: ['stay', 'hotel'], 료칸: 'ryokan', 온천: 'onsen', 항공권: 'flight',
  비행기: 'flight', 다다미: 'tatami', 가족: 'family', 혼자: 'solo', 커넥팅: 'connecting',
  캡슐: 'capsule', 지하철: 'subway', 패스: 'pass', 이심: 'esim', 유심: 'sim',
  환전: 'exchange', 면세: 'taxfree', 입장권: 'ticket', 전망대: 'observation',
  '3인': '3-person', '4인': '4-person', 당일치기: 'day-trip', 예매: 'booking',
  땡처리: 'last-minute', 짐: 'luggage', 대욕장: 'onsen',
  간사이공항: ['kix', 'kansai'], 심야: ['late', 'midnight'], 도착: 'arrival',
  첫: 'first',
};

function collectText(g) {
  const out = [];
  const push = (v) => { if (typeof v === 'string' && v.trim()) out.push(v); };
  push(g.answer);
  (g.steps ?? []).forEach((s) => { push(s.title); push(s.body); });
  (g.checklist ?? []).forEach(push);
  (g.sections ?? []).forEach((s) => {
    push(s.title);
    (s.paragraphs ?? []).forEach(push);
    (s.bullets ?? []).forEach(push);
  });
  if (g.comparison) {
    push(g.comparison.caption);
    (g.comparison.headers ?? []).forEach(push);
    (g.comparison.rows ?? []).forEach((r) => r.forEach(push));
  }
  (g.mistakes ?? []).forEach(push);
  (g.cautions ?? []).forEach((c) => { push(c.title); push(c.body); });
  (g.faq ?? []).forEach((f) => { push(f.question); push(f.answer); });
  return out.join('\n');
}

// 단락 길이 검사용 — 합치지 않고 문단 단위로 모은다.
function collectParagraphs(g) {
  const out = [];
  const push = (v) => { if (typeof v === 'string' && v.trim()) out.push(v.trim()); };
  push(g.answer);
  (g.steps ?? []).forEach((s) => push(s.body));
  (g.sections ?? []).forEach((s) => (s.paragraphs ?? []).forEach(push));
  (g.cautions ?? []).forEach((c) => push(c.body));
  (g.faq ?? []).forEach((f) => push(f.answer));
  return out;
}

function subheadingList(g) {
  return [
    ...(g.sections ?? []).map((s) => s.title),
    ...(g.steps ?? []).map((s) => s.title),
  ].filter(Boolean);
}

function subheadings(g) {
  return subheadingList(g).join('\n');
}

const norm = (s) => (s ?? '').replace(/\s+/g, '');
const charCount = (s) => norm(s).length;

// Yoast 전용 검사용 한국어 목록·패턴.
// 전환어: 문장·문단을 잇는 접속 표현.
const TRANSITION_WORDS = [
  '그리고', '하지만', '그러나', '따라서', '그래서', '또한', '즉', '예를 들어',
  '반면', '다만', '특히', '먼저', '그다음', '마지막으로', '결국', '대신',
  '물론', '게다가', '한편', '이때', '이처럼', '그러면', '만약', '우선',
  '즉시', '오히려', '더구나', '그런데', '왜냐하면', '이어서',
];
// 한국어는 접속부사보다 연결어미로 문장을 잇는다("~때문에", "~므로", "~지만").
// 접속부사만 세면 전환어 비율이 실제보다 훨씬 낮게 나온다.
const TRANSITION_ENDINGS = [
  /때문에/, /(으)?므로/, /지만/, /면서/, /려면/, /는데/, /아서|어서/,
  /거나/, /도록/, /더라도/, /은데|인데/, /으면|면\s/, /니까/, /더니/,
];
// 수동태(피동) 휴리스틱 — 한국어는 형태소 분석 없이 완벽히 못 잡는다. 근사값이다.
const PASSIVE_PATTERNS = [
  /됩니다/g, /된다/g, /되었/g, /되며/g, /되는/g, /되어/g,
  /보입니다/g, /알려집니다/g, /주어집니다/g, /만들어집니다/g,
  /잡힙니다/g, /걸립니다/g, /열립니다/g, /닫힙니다/g, /쓰입니다/g,
];

// 한국어 문장 분리 — 종결부호 뒤에서 끊는다.
function splitSentences(text) {
  return (text ?? '')
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 1);
}

// 어절 수 = 공백으로 나눈 토큰 수. Yoast 의 "단어 수" 에 대응한다.
const eojeolCount = (s) => (s ?? '').trim().split(/\s+/).filter(Boolean).length;

const pct = (n, d) => (d ? (n / d) * 100 : 0);

// 한국어는 조사가 붙어 구문 완전일치가 거의 안 된다("후쿠오카의 다다미 호텔").
// 그래서 토큰이 모두 있으면 일치로 본다 — 검색엔진의 한국어 토크나이징과 같은 취급이다.
// 구문 완전일치는 제목 앞부분 검사(위치가 의미 있는 곳)에서만 따로 본다.
function keywordHit(haystack, kw) {
  if (!kw) return 'none';
  const h = norm(haystack);
  if (h.includes(norm(kw))) return 'full';
  const tokens = kw.split(/\s+/).filter(Boolean);
  if (tokens.length > 1 && tokens.every((t) => h.includes(norm(t)))) return 'full';
  return 'none';
}

function countText(haystack, needle) {
  const h = norm(haystack);
  const k = norm(needle);
  if (!k) return 0;
  let n = 0;
  let i = h.indexOf(k);
  while (i !== -1) { n += 1; i = h.indexOf(k, i + k.length); }
  return n;
}

// 구문 등장 횟수. RankMath 는 포커스 키워드를 구문 단위로 센다.
// 한국어는 사이에 조사가 끼므로("마쓰야마의 숙소") 어순을 지키면서 토큰 사이에
// 몇 글자까지 허용하는 근접 매칭으로 센다. 토큰별 최소 등장수로 세면 "숙소" 처럼
// 흔한 낱말이 많이 나오는 짧은 글에서 밀도가 실제보다 크게 부풀려진다.
function countOccurrences(haystack, kw) {
  const tokens = kw.split(/\s+/).filter(Boolean);
  if (tokens.length <= 1) return countText(haystack, kw);
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(tokens.map(esc).join('[^\\n]{0,8}?'), 'g');
  return (haystack.match(re) ?? []).length;
}

function scoreGuide(g, allKeywords) {
  const kw = g.targetKeyword?.trim();
  const body = collectText(g);
  const bodyChars = charCount(body);
  const tests = [];
  const add = (id, label, weight, earned, applicable = true, note = '') =>
    tests.push({ id, label, weight, earned, applicable, note });

  if (!kw) {
    return {
      slug: g.slug,
      title: g.title,
      keyword: null,
      score: 0,
      bodyChars,
      tests: [],
      blockers: ['targetKeyword 없음 — 채점 불가'],
    };
  }

  // --- Basic SEO ---
  const tHit = keywordHit(g.title, kw);
  add('kw-title', '제목에 타깃 키워드', 10, tHit === 'full' ? 10 : tHit === 'partial' ? 6 : 0);

  // 앞부분 배치 — 명세는 "제목 초반 절반 이내". 구문 완전일치가 없으면 첫 토큰 위치로 본다.
  const titleNorm = norm(g.title);
  const exactPos = titleNorm.indexOf(norm(kw));
  const firstToken = kw.split(/\s+/).filter(Boolean)[0] ?? kw;
  const tokenPos = titleNorm.indexOf(norm(firstToken));
  const frontPos = exactPos !== -1 ? exactPos : tokenPos;
  const halfPoint = Math.ceil(titleNorm.length / 2);
  add('kw-title-front', '제목 초반 절반 이내에 키워드', 5,
    frontPos !== -1 && frontPos < halfPoint ? 5 : 0,
    true, frontPos === -1 ? '제목에 없음' : `${frontPos}/${titleNorm.length}자`);

  const sHit = keywordHit(g.summary, kw);
  add('kw-summary', '요약(메타설명)에 키워드', 10, sHit === 'full' ? 10 : sHit === 'partial' ? 6 : 0);

  const slugTokens = Object.entries(SLUG_TOKENS)
    .filter(([ko]) => norm(kw).includes(norm(ko)))
    .map(([, en]) => (Array.isArray(en) ? en : [en]));
  if (slugTokens.length === 0) {
    add('kw-slug', 'slug에 키워드(영문 변환)', 5, 0, false, '변환 사전에 없는 키워드');
  } else {
    const hit = slugTokens.filter((variants) => variants.some((t) => g.slug.includes(t)));
    add('kw-slug', 'slug에 키워드(영문 변환)', 5,
      hit.length === slugTokens.length ? 5 : hit.length > 0 ? 3 : 0,
      true, `${hit.length}/${slugTokens.length} 일치`);
  }

  const leadHit = keywordHit(g.answer, kw);
  add('kw-lead', '본문 앞부분(answer)에 키워드', 10,
    leadHit === 'full' ? 10 : leadHit === 'partial' ? 6 : 0);

  const bodyHit = keywordHit(body, kw);
  add('kw-body', '본문에 키워드 존재', 5, bodyHit === 'full' ? 5 : bodyHit === 'partial' ? 3 : 0);

  const lenEarned = bodyChars >= LEN_MIN ? 15
    : bodyChars >= LEN_MIN * 0.75 ? 10
      : bodyChars >= LEN_MIN * 0.5 ? 5 : 0;
  add('length', `본문 길이(공백 제외 ${LEN_MIN.toLocaleString()}자 기준)`, 15, lenEarned, true, `${bodyChars}자`);

  // --- Additional ---
  const subs = subheadingList(g);
  const subHit = keywordHit(subheadings(g), kw);
  add('kw-subheading', '소제목에 키워드', 8, subHit === 'full' ? 8 : 0);

  // Yoast 전용 — 전체 소제목 중 30~75% 범위에서만 키워드를 쓴다(남발 금지).
  // 소제목은 짧아서 키워드 전체가 들어가는 일이 드물다("후쿠오카 시내에서 3인 방이 드문 이유"
  // 는 3토큰 중 2개). 토큰 절반 이상이면 포함으로 센다.
  const kwTokens = kw.split(/\s+/).filter(Boolean);
  const subsWithKw = subs.filter((s) => {
    if (keywordHit(s, kw) === 'full') return true;
    const hit = kwTokens.filter((t) => norm(s).includes(norm(t))).length;
    return kwTokens.length > 1 && hit / kwTokens.length >= 0.5;
  }).length;
  const subRatio = pct(subsWithKw, subs.length);
  add('subheading-ratio', '소제목 키워드 비율 30~75%', 5,
    subs.length === 0 ? 0
      : subRatio >= 30 && subRatio <= 75 ? 5
        : (subRatio >= 20 && subRatio < 30) || (subRatio > 75 && subRatio <= 85) ? 3 : 0,
    true, subs.length ? `${subRatio.toFixed(0)}% (${subsWithKw}/${subs.length})` : '소제목 없음');

  // 이미지 Alt — 스키마에 글별 image/imageAlt 필드가 없다. 템플릿이 도시 공용 사진의
  // alt(lib/travel-data.ts)를 쓰므로 글 키워드를 담을 수 없다. 채점에서 제외하고 사유를 남긴다.
  add('image-alt', '이미지 Alt에 키워드', 4, 0, false, '스키마에 글별 image/imageAlt 없음');

  const occ = countOccurrences(body, kw);
  const density = bodyChars ? (occ * norm(kw).length) / bodyChars * 100 : 0;
  const dEarned = density >= 1.0 && density <= 2.5 ? 7
    : (density >= 0.5 && density < 1.0) || (density > 2.5 && density <= 3.5) ? 4 : 0;
  add('density', '키워드 밀도 1~2.5%', 7, dEarned, true, `${density.toFixed(2)}% (${occ}회)`);

  const segments = g.slug.split('-').filter(Boolean);
  add('url-length', 'URL 간결성(60자·6토큰 이하)', 3,
    g.slug.length <= 60 && segments.length <= 6 ? 3
      : g.slug.length <= 75 && segments.length <= 8 ? 2 : 0,
    true, `${g.slug.length}자·${segments.length}토큰`);

  const internal = (g.relatedGuideSlugs ?? []).length;
  add('internal-link', '내부링크(관련 글)', 5, internal >= 2 ? 5 : internal === 1 ? 3 : 0,
    true, `${internal}개`);

  // 템플릿(app/guide/[slug]/page.tsx)은 source 와 sources 를 합쳐 URL 로 중복 제거해
  // 렌더한다. 채점도 실제 렌더되는 링크 수와 같아야 하므로 같은 방식으로 센다.
  const srcCount = new Set(
    [g.source, ...(g.sources ?? [])].filter((e) => e?.url).map((e) => e.url),
  ).size;
  add('external-link', '외부 1차 출처 2곳 이상', 5, srcCount >= 2 ? 5 : srcCount === 1 ? 3 : 0,
    true, `${srcCount}곳`);

  // 출처는 components/source-link.tsx 가 rel="noopener noreferrer" 로 렌더한다 —
  // nofollow 가 없으므로 DoFollow 다. 제휴 링크만 rel="sponsored" 로 분리돼 있다.
  add('external-dofollow', '외부 DoFollow 링크 1개 이상', 3, srcCount >= 1 ? 3 : 0,
    true, srcCount >= 1 ? 'source-link는 dofollow' : '출처 없음');

  // --- 3. 제목 가독성 ---
  // 명세는 한글 25~35자. 저장소 CONTENT_GUIDE 는 45자 이하라서, 45자까지는 부분 점수를 준다.
  const titleLen = (g.title ?? '').length;
  add('title-length', '제목 25~35자(한글 기준)', 4,
    titleLen >= 25 && titleLen <= 35 ? 4
      : titleLen > 0 && titleLen <= 45 ? 2 : 0,
    true, `${titleLen}자`);
  add('title-number', '제목에 숫자', 3, /\d/.test(g.title ?? '') ? 3 : 0);
  const pw = POWER_WORDS.find((w) => (g.title ?? '').includes(w));
  add('title-power', '제목에 파워워드', 3, pw ? 3 : 0, true, pw ?? '없음');
  const ew = EMOTION_WORDS.find((w) => (g.title ?? '').includes(w));
  add('title-emotion', '제목에 감정 단어', 3, ew ? 3 : 0, true, ew ?? '없음');

  // --- 4. 콘텐츠 가독성 ---
  // 목차는 app/guide/[slug]/page.tsx 의 <aside className="article-toc"> 가 항상 만든다.
  // 글마다 달라지지 않으므로 채점에서 제외한다.
  add('toc', '목차 블록', 3, 0, false, '템플릿이 자동 생성(article-toc)');

  const paras = collectParagraphs(g);
  const maxPara = paras.length ? Math.max(...paras.map((p) => charCount(p))) : 0;
  add('paragraph-length', '단락 길이(최장 300자 이하)', 4,
    maxPara > 0 && maxPara <= 300 ? 4 : maxPara <= 400 ? 2 : 0,
    true, `최장 ${maxPara}자`);

  add('media', '이미지·미디어 포함', 3, 0, false, '템플릿이 도시 사진을 삽입');

  // Yoast 전용 — 20어절 초과 문장이 25% 이하
  const sentences = paras.flatMap((p) => splitSentences(p));
  const longSentences = sentences.filter((s) => eojeolCount(s) > 20).length;
  const longRatio = pct(longSentences, sentences.length);
  add('sentence-length', '20어절 초과 문장 25% 이하', 4,
    sentences.length === 0 ? 0 : longRatio <= 25 ? 4 : longRatio <= 35 ? 2 : 0,
    true, `${longRatio.toFixed(0)}% (${longSentences}/${sentences.length})`);

  // Yoast 전용 — 소제목 사이 본문이 300어절을 넘지 않는다
  const sectionWordCounts = (g.sections ?? []).map((s) =>
    (s.paragraphs ?? []).reduce((a, p) => a + eojeolCount(p), 0)
    + (s.bullets ?? []).reduce((a, b) => a + eojeolCount(b), 0));
  const maxSectionWords = sectionWordCounts.length ? Math.max(...sectionWordCounts) : 0;
  add('section-text-length', '소제목 간 본문 300어절 이하', 3,
    maxSectionWords <= 300 ? 3 : maxSectionWords <= 400 ? 2 : 0,
    true, `최장 ${maxSectionWords}어절`);

  // Yoast 전용 — 수동태 10% 이하. 형태소 분석 없이 어미 패턴으로 재는 근사값이다.
  const passiveHits = sentences.filter((s) =>
    PASSIVE_PATTERNS.some((re) => { re.lastIndex = 0; return re.test(s); })).length;
  const passiveRatio = pct(passiveHits, sentences.length);
  add('passive-voice', '수동태 10% 이하(휴리스틱)', 3,
    sentences.length === 0 ? 0 : passiveRatio <= 10 ? 3 : passiveRatio <= 25 ? 2 : 0,
    true, `${passiveRatio.toFixed(0)}%`);

  // Yoast 전용 — 전환어 포함 문장 30% 이상
  const transitionHits = sentences.filter((s) =>
    TRANSITION_WORDS.some((w) => s.includes(w))
    || TRANSITION_ENDINGS.some((re) => re.test(s))).length;
  const transitionRatio = pct(transitionHits, sentences.length);
  add('transition-words', '전환어 포함 문장 30% 이상', 4,
    sentences.length === 0 ? 0 : transitionRatio >= 30 ? 4 : transitionRatio >= 20 ? 2 : 0,
    true, `${transitionRatio.toFixed(0)}%`);

  // Yoast 전용 — 같은 단어로 시작하는 문장이 3개 연속이면 안 된다
  let worstRun = 0;
  let run = 1;
  for (let i = 1; i < sentences.length; i += 1) {
    const prev = sentences[i - 1].trim().split(/\s+/)[0];
    const cur = sentences[i].trim().split(/\s+/)[0];
    run = prev && cur && prev === cur ? run + 1 : 1;
    worstRun = Math.max(worstRun, run);
  }
  add('consecutive-start', '3연속 동일 시작 문장 없음', 3,
    sentences.length === 0 ? 0 : worstRun < 3 ? 3 : worstRun === 3 ? 1 : 0,
    true, `최대 ${Math.max(worstRun, 1)}연속`);

  const faqCount = (g.faq ?? []).length;
  add('faq', 'FAQ 2개 이상(구조화·AI검색 대응)', 5, faqCount >= 2 ? 5 : faqCount === 1 ? 2 : 0,
    true, `${faqCount}개`);

  const applicable = tests.filter((t) => t.applicable);
  const totalWeight = applicable.reduce((a, t) => a + t.weight, 0);
  const earned = applicable.reduce((a, t) => a + t.earned, 0);
  const score = totalWeight ? Math.round((earned / totalWeight) * 100) : 0;

  const blockers = [];
  const dup = allKeywords.get(norm(kw));
  if (dup && dup.length > 1) {
    blockers.push(`키워드 중복(카니발라이제이션): ${dup.join(', ')}`);
  }

  return { slug: g.slug, title: g.title, keyword: kw, score, bodyChars, tests, blockers };
}

// --- run ---
const files = readdirSync(GUIDE_DIR).filter((f) => f.endsWith('.json'));
const guides = files.map((f) => JSON.parse(readFileSync(join(GUIDE_DIR, f), 'utf8')));

const allKeywords = new Map();
for (const g of guides) {
  const k = norm(g.targetKeyword ?? '');
  if (!k) continue;
  if (!allKeywords.has(k)) allKeywords.set(k, []);
  allKeywords.get(k).push(g.slug);
}

const target = ONLY ? guides.filter((g) => g.slug === ONLY) : guides;
const results = target.map((g) => scoreGuide(g, allKeywords)).sort((a, b) => a.score - b.score);

if (AS_JSON) {
  console.log(JSON.stringify({ min: MIN, results }, null, 2));
} else {
  const pass = results.filter((r) => r.score >= MIN).length;
  console.log(`\nRankMath 기준 온페이지 점수 — ${results.length}편 (기준 ${MIN}점)\n`);
  console.log('점수  글                                        길이     미달 항목');
  console.log('─'.repeat(100));
  for (const r of results) {
    const fails = r.tests
      .filter((t) => t.applicable && t.earned < t.weight)
      .map((t) => `${t.label}${t.note ? `(${t.note})` : ''}`);
    const mark = r.score >= MIN ? ' ' : '!';
    console.log(
      `${mark}${String(r.score).padStart(3)}  ${(r.slug ?? '').padEnd(42)}  ${String(r.bodyChars).padStart(5)}자  ${fails.slice(0, 3).join(' · ') || '-'}`
    );
    if (fails.length > 3) console.log(`      ${' '.repeat(42)}         + ${fails.length - 3}개 더`);
    for (const b of r.blockers) console.log(`      ⚠ ${b}`);
  }
  console.log('─'.repeat(100));
  console.log(`통과 ${pass}/${results.length} · 평균 ${Math.round(results.reduce((a, r) => a + r.score, 0) / results.length)}점\n`);
}

const failed = results.filter((r) => r.score < MIN);
if (failed.length && !AS_JSON) {
  process.exitCode = 1;
}
