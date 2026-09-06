# japantravelsite — 일본여행 준비의 모든 것

일본여행 준비의 모든 것 — Cloudflare Workers로 배포되는 풀스택 사이트입니다.

- **GitHub**: https://github.com/playskang-svg/japantravelsite (private)
- **배포 URL**: https://japantravel-site.playskang.workers.dev
- **기존 사이트**: https://japantravel.adbles.com (ChatGPT Sites, 레거시) → **japan.noluga.com** 으로 이전

## 이 패키지의 기준

- 내보낸 날짜: 2026-09-04
- 원본 커밋: `f9bd1e1fa54c5041a1547b0e9f0a1fd61754d960`
- 기존 공개 사이트: https://japantravel.adbles.com
- 원본의 추적 중인 파일을 기준으로 복사했습니다. 원본 프로젝트와 운영 서버는 변경하지 않았습니다.
- 이 패키지에만 실행 안내, 비밀 값이 비어 있는 환경 변수 예시, PRD, 개발 스킬, 파일 무결성 목록, 강화한 `.gitignore`를 추가했습니다.
- 기존 중복 사본 `app/globals 2.css`, `app/layout 2.tsx`, `app/page 2.tsx`, `public/favicon 2.svg`는 미추적 파일이라 제외했습니다. 원본에서는 삭제하지 않았습니다.

## 기술 구성

| 영역 | 구성 |
|---|---|
| 화면 | React 19, TypeScript, Vinext의 Next 호환 App Router |
| 스타일 | Tailwind CSS 4, 직접 작성한 CSS, Lucide, 공통 UI 컴포넌트 |
| 서버 | Cloudflare Workers (독립 배포) |
| 배포 설정 | `wrangler.json` (D1 바인딩 포함) |
| DB | Cloudflare D1, Drizzle SQLite 스키마 |
| 콘텐츠 | `content/guides/*.json` — 글 1편 = 파일 1개. 빌드 시 `lib/guides-loader.ts`가 읽음 |
| 상품 API | 서버 측 쿠팡 검색·HMAC 서명·사진·캐시 |
| Supabase / R2 | 현재 연결 없음 |

정확한 버전은 `package.json`, 설치 버전은 `package-lock.json`을 기준으로 합니다.

## 로컬 시작

Node.js 22.13.0 이상과 npm을 준비한 뒤, 이 README와 `package.json`이 있는 폴더에서 실행합니다.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

개발 서버가 출력한 Local 주소를 사용합니다. `.env.local`은 Git에 올리지 않습니다. 로컬 키를 입력해도 실행 중인 서버에는 재시작이 필요할 수 있습니다. Cloudflare Worker에서 서버 환경 변수가 실제로 전달되는지는 해당 실행 환경에서 확인해야 합니다.

```bash
npm run build
npm run lint
```

## 글 추가·수정

글 한 편은 `content/guides/<slug>.json` 파일 하나다. 코드를 수정하지 않는다.

```bash
npm run content:new -- osaka-airport-last-train --collection priority --title "..." --keyword "..."
npm run content:check
```

`content:check` 는 `npm run build` / `npm run deploy` 앞에서 자동 실행되며, 오류가 있으면 배포를 중단한다.
검사 항목은 스키마·slug 중복·깨진 내부링크·날짜 형식·출처 누락·남아 있는 TODO·오래된 출처 확인일이다.
자세한 절차는 `docs/content-pipeline.md` 와 `skills/posting/SKILL.md` 를 본다.

`npm start`는 **빌드 후** 생성된 `dist/server/wrangler.json`을 사용하는 로컬 Wrangler 실행 명령입니다. 새 외부 서버에 배포하는 명령이 아닙니다.

이번 내보내기에서는 파일 일치·포함/제외·압축·스킬 도우미 테스트를 확인했습니다. 새 머신의 `npm ci`, 전체 빌드, API 키 주입, D1 실행은 재검증이 필요합니다. 과거 환경에서 로컬 빌드 도구가 응답 없이 멈춘 사례가 있어 성공을 추정하지 않습니다.

## 환경 변수와 데이터

- `NEXT_PUBLIC_SITE_URL`: 공개 기본 URL. 기존 사이트를 이어서 개발할 때 현재 도메인을 유지합니다.
- `COUPANG_ACCESS_KEY`, `COUPANG_SECRET_KEY`: 서버 전용 비밀 값. 예시 파일에는 빈 값만 있습니다. 브라우저에 공개되는 접두사를 붙이지 않습니다.
- `DB`: 문자열 환경 변수가 아니라 Cloudflare D1 바인딩입니다.
- 기존 Sites의 환경 변수·계정 권한·실제 D1 리소스는 GitHub 저장만으로 복사되지 않습니다.
- 키가 없으면 여행 콘텐츠는 읽을 수 있지만 쿠팡 상품 조회는 준비 중/오류 상태가 될 수 있습니다.
- D1 테이블은 `drizzle/0000_slippery_exodus.sql`에 있습니다. 캐시는 API 결과로 재생성할 수 있으며 이 패키지에는 운영 DB 덤프가 없습니다. 새 DB에는 해당 환경에 맞춰 마이그레이션을 적용해야 합니다.

## 어디를 수정하나요?

| 파일/폴더 | 역할 |
|---|---|
| `app/`, `components/` | 화면·탐색·공통 컴포넌트 |
| `app/globals.css` | 공통 스타일과 가이드별 레이아웃 |
| `content/guides/*.json` | **글 본문. 글 추가·수정은 여기서만 한다** |
| `content/keyword-queue.md` | 다음에 쓸 주제 대기열 |
| `lib/travel-data.ts` | 도시·랜드마크·essentials 데이터 |
| `lib/guides-loader.ts` | content/guides/*.json 로더 (수정할 일 거의 없음) |
| `lib/guide-types.ts` | 가이드 데이터 구조 = JSON 스키마 |
| `app/sitemap.xml/route.ts` | sitemap 자동 생성 |
| `scripts/new-guide.mjs`, `scripts/check-content.mjs` | 초안 생성·콘텐츠 검증 |
| `lib/affiliate-links.ts` | 상품 ID → 제휴 URL 연결 |
| `app/api/coupang/search/route.ts` | 쿠팡 검색 서버 API |
| `db/`, `drizzle/` | D1 캐시와 DB 스키마/마이그레이션 |
| `public/` | 도시 사진, 공유 이미지, 파비콘, robots |
| `docs/affiliate-link-manager-prd.md` | 상세 기획. 구현되지 않은 확장 기능도 포함 |
| `skills/japantravelsite/` | 재사용 가능한 개발 절차와 읽기 전용 검사 도우미 |
| `skills/posting/` | 반자동 발행 워크플로 |
| `docs/content-pipeline.md` | 콘텐츠 파이프라인 문서 |

현재 호텔·입장권 링크 맵은 비어 있습니다. 다중 제휴 오퍼, CSV 관리자, 클릭·수익 리포트, 권한·감사로그 전체가 구현된 것은 아닙니다.

## 배포

Cloudflare Workers에 직접 배포합니다. ChatGPT Sites 의존성은 제거되었습니다.

```bash
npm run deploy   # vinext build && wrangler deploy
```

배포 전 Cloudflare 인증이 필요합니다: `npx wrangler login`

환경 변수는 Cloudflare 대시보드 또는 `wrangler secret put`으로 설정합니다:
```bash
npx wrangler secret put COUPANG_ACCESS_KEY
npx wrangler secret put COUPANG_SECRET_KEY
```

## 레거시 참고

- `.openai/hosting.json`은 기존 ChatGPT Sites 연결 기록으로 보존합니다. 현재 배포에는 사용하지 않습니다.
- `@openai/sites-vite-plugin`은 제거되었습니다. `vite.config.ts`는 `@cloudflare/vite-plugin`만 사용합니다.
- 새 브랜드/도메인 전환 시 `NEXT_PUBLIC_SITE_URL`, `public/robots.txt`, `app/layout.tsx`의 도메인 참조를 함께 확인합니다. `sitemap.xml`은 `NEXT_PUBLIC_SITE_URL`을 따라가므로 별도 수정이 필요 없습니다.
- 새 배포와 DB 확인 전에 기존 서비스/DB를 삭제하거나 DNS를 전환하지 않습니다.

## 개발 스킬과 검사

`skills/japantravelsite/SKILL.md`를 해당 AI 도구의 스킬 방식으로 등록하거나 작업 지침으로 읽게 할 수 있습니다. 도구마다 등록·호출 방식은 별도입니다.

```bash
node --test skills/japantravelsite/scripts/check-public.test.mjs
```

공개 페이지의 읽기 전용 HTML 검사 예시:

```bash
node skills/japantravelsite/scripts/check-public.mjs --base https://japan.noluga.com --path /guide/japan-filial-trip-70s --fresh
```

이 검사는 브라우저 화면·Core Web Vitals·검색 색인을 증명하지 않습니다. `SOURCE-MANIFEST.json`은 내보낸 파일의 크기와 SHA-256을 기록하며, 이후 소스를 수정하면 원래 해시와 달라지는 것이 정상입니다.
