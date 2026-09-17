#!/usr/bin/env node
/**
 * content/guides/*.json 의 분류 축을 통일한다.
 *
 * 축은 넷이다 — 지역 · 항공 · 숙소 · 여행팁.
 * `topic` 이 그 축이고, `category` 는 축 안의 세부 갈래다. `regionName` 은
 * 도시 이름 하나로만 쓴다("도쿄 교통 준비" 같은 복합 표기를 없앤다).
 *
 * 사용: node scripts/normalize-taxonomy.mjs [--write]
 * 기본은 보고만 하고 파일을 고치지 않는다.
 */

import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIR = join(ROOT, 'content/guides');
const WRITE = process.argv.includes('--write');

/** 옛 category → [새 category, topic]. 여기 없는 값이 나오면 오류로 멈춘다. */
const CATEGORY_MAP = {
  // 지역 — 그 도시에 가서 쓰는 정보
  '입장권': ['입장권', '지역'],
  '전망대 예약': ['입장권', '지역'],
  '교통 패스': ['교통 패스', '지역'],
  '교통': ['도시 교통', '지역'],
  '배편 이동': ['도시 교통', '지역'],
  '공항 이동': ['공항 이동', '지역'],
  '공항 편의시설': ['공항 이동', '지역'],
  '현지 투어': ['현지 정보', '지역'],
  '축제 일정': ['현지 정보', '지역'],
  '온천 여행': ['현지 정보', '지역'],
  '여행 준비': ['현지 정보', '지역'],

  // 항공 — 비행기표와 기내
  '항공권': ['항공권', '항공'],
  '항공·수하물': ['수하물·기내', '항공'],

  // 숙소 — /stay 허브의 그룹과 값이 같아야 한다 (lib/stay-guides.ts)
  '숙소 인원': ['숙소 인원', '숙소'],
  '숙소 위치': ['숙소 위치', '숙소'],
  '숙소 온천': ['숙소 온천', '숙소'],
  '숙소 가성비': ['숙소 가성비', '숙소'],
  '숙소 역·공항': ['숙소 역·공항', '숙소'],
  '숙소 중소도시': ['숙소 중소도시', '숙소'],

  // 여행팁 — 도시를 가리지 않는 준비
  '준비물': ['준비물', '여행팁'],
  '환전·결제': ['환전·결제', '여행팁'],
  '통신': ['통신', '여행팁'],
  '날씨': ['날씨·옷차림', '여행팁'],
  '안전': ['안전', '여행팁'],
  '매너': ['매너', '여행팁'],
  '예약': ['예약 타이밍', '여행팁'],
  '동반': ['동반 여행', '여행팁'],
  '부모님 여행': ['동반 여행', '여행팁'],
  '70대 부모님 여행': ['동반 여행', '여행팁'],
  '80대 부모님 여행': ['동반 여행', '여행팁'],
  '70대 부모님 온천여행': ['동반 여행', '여행팁'],
  '80대 부모님 온천여행': ['동반 여행', '여행팁'],
};

/**
 * slug 안의 지명 토큰 → 도시 이름. 위에서부터 먼저 맞는 것을 쓴다.
 * 구체적인 지명(니세코·오타루)을 광역 도시(삿포로)보다 앞에 둔다.
 */
const REGION_RULES = [
  [/\bniseko/, '니세코'],
  [/\botaru/, '오타루'],
  [/\bhakodate|goryokaku/, '하코다테'],
  [/\bsapporo|susukino|chitose|odori/, '삿포로'],
  [/\byufuin/, '유후인'],
  [/\bbeppu/, '벳푸'],
  [/\bnagasaki|glover|huis-ten-bosch|huistenbosch/, '나가사키'],
  [/\bkumamoto|\baso-/, '구마모토'],
  [/\bchuraumi|okinawa|\bnaha|kokusai-dori/, '오키나와'],
  [/\bfukuoka|hakata|tenjin|canal-city|ohori/, '후쿠오카'],
  [/\bhiroshima|miyajima|itsukushima/, '히로시마'],
  [/\bhimeji/, '히메지'],
  [/\bkobe|arima/, '고베'],
  [/\bnara-|\bnara$/, '나라'],
  [/\bkyoto|gion|arashiyama|fushimi|kiyomizu|kawaramachi/, '교토'],
  [/\bosaka|namba|umeda|dotonbori|\busj|universal|shinsekai|tsutenkaku|kix-|kansai-airport/, '오사카'],
  [/\bise-|\bise$|kintetsu-ise/, '이세'],
  [/\bnagoya|centrair|sakae|ghibli/, '나고야'],
  [/\btakayama|shirakawa/, '다카야마'],
  [/\bkanazawa/, '가나자와'],
  [/\bnagano|jigokudani|karuizawa/, '나가노'],
  [/\bfuji|kawaguchiko/, '후지산'],
  [/\bnikko/, '닛코'],
  [/\bkamakura|enoden|enoshima/, '가마쿠라'],
  [/\byokohama/, '요코하마'],
  [/\bmatsuyama|\bdogo/, '마쓰야마'],
  [/\btakamatsu|naoshima/, '다카마쓰'],
  [/\bginzan/, '긴잔온천'],
  [/\btokyo|shinjuku|shibuya|asakusa|ginza-|harajuku|ueno|akihabara|toyosu|odaiba|disneysea|disneyland|skytree|teamlab|shimokitazawa|ikebukuro|roppongi|haneda|narita/, '도쿄'],
];

/** 기존 regionName 이 도시 이름으로 시작하면 그 도시로 본다. slug 규칙보다 우선한다. */
const REGION_NAMES = [
  '니세코', '오타루', '하코다테', '삿포로', '유후인', '벳푸', '나가사키', '구마모토',
  '오키나와', '후쿠오카', '히로시마', '히메지', '고베', '나라', '교토', '오사카', '이세',
  '나고야', '다카야마', '가나자와', '나가노', '후지산', '닛코', '가마쿠라', '요코하마',
  '마쓰야마', '다카마쓰', '긴잔온천', '도쿄',
];

function pickRegion(guide) {
  const raw = guide.regionName ?? '';
  for (const name of REGION_NAMES) {
    if (raw.startsWith(name)) return name;
  }
  // 광역 표기는 대표 도시로 내린다.
  if (raw.startsWith('규슈')) return '후쿠오카';
  if (raw.startsWith('간사이')) return '오사카';

  const slug = guide.slug ?? '';
  for (const [pattern, name] of REGION_RULES) {
    if (pattern.test(slug)) return name;
  }
  return null; // 도시가 없는 글 — 일본 전역
}

/**
 * slug 단위 예외. 옛 category 가 실제 내용과 어긋나 있던 글만 직접 바로잡는다.
 * 여기 값은 새 category 이름이다.
 */
const SLUG_OVERRIDES = {
  'chubu-centrair-airport-to-nagoya-station': '공항 이동',
  'fukuoka-airport-terminal-shuttle': '공항 이동',
  'naha-airport-yui-rail-fare': '공항 이동',
  'narita-skyliner-vs-nex': '공항 이동',
  'japan-capsule-hotel-women-only-floor-security': '숙소 가성비',
};

/** 새 category → topic. CATEGORY_MAP 의 결과값에서 역으로 만든다. */
const TOPIC_OF = Object.fromEntries(Object.values(CATEGORY_MAP).map(([c, t]) => [c, t]));

const files = readdirSync(DIR).filter((f) => f.endsWith('.json'));
const changes = [];
const problems = [];

for (const file of files) {
  const path = join(DIR, file);
  const guide = JSON.parse(readFileSync(path, 'utf8'));
  const mapped = CATEGORY_MAP[guide.category];
  if (!mapped) {
    problems.push(`${guide.slug}: 매핑에 없는 category "${guide.category}"`);
    continue;
  }
  let [category, topic] = mapped;
  const override = SLUG_OVERRIDES[guide.slug];
  if (override) {
    category = override;
    topic = TOPIC_OF[override];
  }
  const region = pickRegion(guide);

  const before = { category: guide.category, topic: guide.topic, regionName: guide.regionName };
  const after = { category, topic, regionName: region ?? undefined };

  const changed =
    before.category !== after.category ||
    before.topic !== after.topic ||
    before.regionName !== after.regionName;

  if (changed) changes.push({ slug: guide.slug, before, after });

  if (WRITE) {
    // JSON.stringify 로 다시 쓰면 한 줄로 적어둔 표 데이터가 전부 펼쳐져
    // 실제 변경과 서식 변경이 뒤섞인다. 해당 줄만 직접 고친다.
    let text = readFileSync(path, 'utf8');

    text = text.replace(/^(\s*)"category": ".*?",$/m, `$1"category": ${JSON.stringify(category)},`);

    if (/^\s*"topic": /m.test(text)) {
      text = text.replace(/^(\s*)"topic": ".*?",$/m, `$1"topic": ${JSON.stringify(topic)},`);
    } else {
      text = text.replace(/^(\s*)"category": /m, `$1"topic": ${JSON.stringify(topic)},\n$1"category": `);
    }

    if (region) {
      if (/^\s*"regionName": /m.test(text)) {
        text = text.replace(/^(\s*)"regionName": ".*?",$/m, `$1"regionName": ${JSON.stringify(region)},`);
      } else {
        text = text.replace(/^(\s*)"topic": /m, `$1"regionName": ${JSON.stringify(region)},\n$1"topic": `);
      }
    } else {
      text = text.replace(/^\s*"regionName": ".*?",\n/m, '');
    }

    writeFileSync(path, text, 'utf8');
  }
}

if (problems.length) {
  console.error('매핑 누락:');
  problems.forEach((p) => console.error('  -', p));
  process.exit(1);
}

const byRegion = {};
const byTopic = {};
for (const file of files) {
  const g = JSON.parse(readFileSync(join(DIR, file), 'utf8'));
  const category = WRITE ? g.category : (SLUG_OVERRIDES[g.slug] ?? CATEGORY_MAP[g.category]?.[0] ?? g.category);
  const topic = WRITE ? g.topic : TOPIC_OF[category];
  const region = WRITE ? (g.regionName ?? '일본 전역') : (pickRegion(g) ?? '일본 전역');
  byRegion[region] = (byRegion[region] ?? 0) + 1;
  const key = `${topic} / ${category}`;
  byTopic[key] = (byTopic[key] ?? 0) + 1;
}

console.log(`${WRITE ? '적용' : '미적용(보고만)'} · 글 ${files.length}편 중 ${changes.length}편 변경\n`);
console.log('=== 지역별 ===');
Object.entries(byRegion).sort((a, b) => b[1] - a[1]).forEach(([k, v]) => console.log(String(v).padStart(4), k));
console.log('\n=== 축 / 갈래별 ===');
Object.entries(byTopic).sort((a, b) => a[0].localeCompare(b[0])).forEach(([k, v]) => console.log(String(v).padStart(4), k));
