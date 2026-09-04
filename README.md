# japantravelsite — 일본여행 준비의 모든 것

GitHub 저장 및 로컬 개발을 위한 전체 소스 패키지입니다. 기존 일본여행 사이트의 콘텐츠·화면·제휴 API 코드를 포함하며, 새 서버로의 이전이나 자동 배포 설정을 완료한 패키지는 아닙니다.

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
| 서버 | Cloudflare Worker 호환 실행 환경 |
| 기존 배포 | Sites, `.openai/hosting.json` |
| DB | Cloudflare D1, Drizzle SQLite 스키마 |
| 콘텐츠 | `lib/*.ts`의 데이터 파일. 별도 DB CMS가 아님 |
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
| `lib/travel-data.ts` | 도시·랜드마크·기본 가이드 데이터 |
| `lib/priority-guides.ts`, `lib/senior-filial-guides.ts` | 세부 주제·효도여행 클러스터 |
| `lib/guide-types.ts` | 가이드 데이터 구조 |
| `lib/affiliate-links.ts` | 상품 ID → 제휴 URL 연결 |
| `app/api/coupang/search/route.ts` | 쿠팡 검색 서버 API |
| `db/`, `drizzle/` | D1 캐시와 DB 스키마/마이그레이션 |
| `public/` | 도시 사진, 공유 이미지, 파비콘, robots, sitemap |
| `docs/affiliate-link-manager-prd.md` | 상세 기획. 구현되지 않은 확장 기능도 포함 |
| `skills/japantravelsite/` | 재사용 가능한 개발 절차와 읽기 전용 검사 도우미 |

현재 호텔·입장권 링크 맵은 비어 있습니다. 다중 제휴 오퍼, CSV 관리자, 클릭·수익 리포트, 권한·감사로그 전체가 구현된 것은 아닙니다.

## GitHub로 옮기기

1. 새 저장소를 만든 후, 압축 안의 **japantravelsite 폴더 내용**을 저장소 루트로 사용합니다. `package.json`이 루트에 있어야 합니다.
2. 웹 업로드에서 누락되기 쉬운 `.gitignore`, `.env.example`, `.openai/hosting.json`, 린트 설정 등 숨김 파일도 포함합니다. Git을 통한 업로드가 파일 보존에 편리합니다.
3. `.env.local`, API 키, `node_modules`, `dist`, `.wrangler`, `.git` 사본은 올리지 않습니다.
4. 이미지 재배포 권한과 계정 연결 정보의 공개 범위를 검토합니다. 이 패키지는 별도의 오픈소스 라이선스를 부여하지 않습니다.

빈 GitHub 저장소 URL을 준비했다면 이 폴더에서 다음 순서를 사용할 수 있습니다. 마지막 URL은 실제 저장소 URL로 바꿉니다.

```bash
git init -b main
git add .
git status --short
git commit -m "Import Japan travel site source"
git remote add origin <GITHUB_REPOSITORY_URL>
git push -u origin main
```

이 패키지는 기존 `.git` 이력이나 인증 설정을 포함하지 않습니다. 기존 GitHub 저장소 위에 덮어쓰거나 force-push하지 마세요. 저장소 공개 여부·업로드·배포는 사용자가 별도로 결정합니다.

## 기존 운영 유지 / 새 서버 이전

**GitHub는 소스 저장소입니다. 이 파일을 올리는 것만으로 기존 사이트, DB, 도메인, 배포 대상이 바뀌지 않습니다.** CI/CD 자동 배포도 넣지 않았습니다.

- 기존 사이트 유지: `.openai/hosting.json`의 프로젝트 연결을 보존합니다. 이 ID는 인증 비밀은 아니지만 기존 사이트를 가리키므로 임의로 새 프로젝트 생성에 재사용하지 않습니다. 배포에는 해당 Sites 권한과 별도 배포 절차가 필요합니다.
- 다른 서버로 이전: 현재 코드는 `cloudflare:workers`, D1, Sites/Vite 플러그인과 Worker 출력에 의존합니다. 일반 Next.js/Vercel/Node 서버용으로 자동 변환된 것이 아닙니다. 목적 서버를 먼저 정하고 실행·DB·환경 변수를 별도 이관합니다.
- 새 브랜드/도메인: `NEXT_PUBLIC_SITE_URL`만 변경해서 모든 canonical이 바뀌는 구조가 아닙니다. `app/`와 `public/robots.txt`, `public/sitemap.xml`의 현재 도메인 참조를 함께 확인합니다.
- `public/`의 IndexNow 소유권 파일은 이미 웹에 공개된 확인 파일이며 로그인/API 비밀키가 아닙니다. 같은 사이트 보존용으로 포함했습니다. 다른 도메인·사이트에는 기존 소유권 설정을 그대로 재사용하지 않습니다.
- 새 배포와 DB 확인 전에 기존 서비스/DB를 삭제하거나 DNS를 전환하지 않습니다.

## 개발 스킬과 검사

`skills/japantravelsite/SKILL.md`를 해당 AI 도구의 스킬 방식으로 등록하거나 작업 지침으로 읽게 할 수 있습니다. 도구마다 등록·호출 방식은 별도입니다.

```bash
node --test skills/japantravelsite/scripts/check-public.test.mjs
```

공개 페이지의 읽기 전용 HTML 검사 예시:

```bash
node skills/japantravelsite/scripts/check-public.mjs --base https://japantravel.adbles.com --path /guide/japan-filial-trip-70s --fresh
```

이 검사는 브라우저 화면·Core Web Vitals·검색 색인을 증명하지 않습니다. `SOURCE-MANIFEST.json`은 내보낸 파일의 크기와 SHA-256을 기록하며, 이후 소스를 수정하면 원래 해시와 달라지는 것이 정상입니다.
