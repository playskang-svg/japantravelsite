# 기존 프로젝트 기준선

2026-09-04 로컬 소스 확인 기준. 운영 서버·외부 API의 현재 상태를 보증하지 않는다. 다른 사이트를 만들 때 복사할 계정 설정이 아니다.

## 프로젝트 식별

- 소스 루트: 이 패키지의 `package.json`과 `README.md`가 있는 저장소 루트
- 독자용 주소: `https://japantravel.adbles.com`
- Sites 기본 주소: `https://japan-travel-decision-note.sgk1.chatgpt.site`
- 프로젝트 ID는 해당 체크아웃의 `.openai/hosting.json`에서 읽는다. 이 스킬에는 ID·원격 인증 값을 보관하지 않는다.
- 기존 PRD: 저장소 루트의 `docs/affiliate-link-manager-prd.md`. 로컬에 없는 환경에서는 PRD 전체를 찾았다고 주장하지 말고 이 스킬의 참조를 기본 요구사항으로 사용한다.

## 실제 구현과 계획의 경계

| 항목 | 확인한 구현 |
|---|---|
| 프런트엔드 | React 19, TypeScript, Vinext의 Next 호환 App Router, Tailwind CSS 4 + 직접 작성한 CSS, Lucide |
| 서버/배포 | Cloudflare Worker 호환 빌드, Sites 연결 |
| 저장소 | 논리 D1 바인딩 `DB`, Drizzle SQLite 스키마 |
| R2 / Supabase | 현재 설정에서 R2 없음. 패키지·연결 코드에서 Supabase 사용 없음 |
| 여행 글 | TypeScript 데이터 파일 기반, DB CMS 아님 |
| 호텔·입장권 링크 | `Record<string, AffiliateLink>` 중앙 맵. 현재 빈 맵이며 한 ID에 한 오퍼만 표현 |
| 쿠팡 | 서버 검색 API, 상품 이미지, D1 캐시, 오류 시 오래된 캐시 사용 경로 |
| 관리자·CSV·다중 오퍼·클릭 리포트·권한·감사로그 | PRD 확장 요구사항. 현재 완성된 기능으로 말하지 않기 |
| 작성일 | 글 상단 날짜와 Article 발행/수정 날짜 출력 제거 이력이 있음. 출처 확인일은 별개 |

패키지 정확한 버전은 `package.json`과 잠금 파일에서 다시 읽는다. 새 프로젝트에 이 버전을 무조건 고정하지 않는다.

## 파일 지도

| 파일 | 책임 |
|---|---|
| `app/page.tsx`, `components/home-explorer.tsx` | 홈과 탐색 |
| `components/site-shell.tsx` | 공통 내비게이션·푸터 |
| `app/globals.css` | 브랜드와 페이지별 레이아웃 |
| `app/layout.tsx` | 사이트 metadataBase·기본 공유 메타데이터 |
| `app/city/[slug]/page.tsx` | 도시 정보, 구체적 호텔/입장권 |
| `app/landmark/[slug]/page.tsx` | 관광지·예약·주의사항 |
| `app/guide/[slug]/page.tsx` | 가이드·트리·관련 글·FAQ·제휴 고지 |
| `app/guides/page.tsx`, `app/essentials/page.tsx`, `app/deals/page.tsx` | 주제 허브·준비물·할인 안내 |
| `lib/travel-data.ts`, `lib/priority-guides.ts`, `lib/senior-filial-guides.ts` | 여행 콘텐츠 데이터 |
| `lib/guide-types.ts` | 가이드 필드 계약 |
| `lib/affiliate-links.ts` | 기존 상품 ID → 제휴사/URL/버튼 문구 |
| `app/api/coupang/search/route.ts` | 서버 측 쿠팡 호출·허용 카테고리·응답 검증 |
| `db/coupang-cache.ts`, `db/schema.ts`, `drizzle/` | 캐시 조회·저장·스키마·마이그레이션 |
| `components/coupang-product-recommendations.tsx` | 상품 사진·가격·검색·오류 상태 |
| `public/robots.txt`, `public/sitemap.xml` | 검색 크롤러 안내. 새 글·도메인 변경 시 동기화 |

## 기존 효도여행 클러스터

- 필러: `/guide/japan-filial-trip-70s`, `/guide/japan-filial-trip-80s`
- 하위 글: `/guide/70s-filial-trip-osaka`, `/guide/80s-filial-trip-osaka`
- 하위 글: `/guide/70s-filial-trip-tokyo`, `/guide/80s-filial-trip-tokyo`
- 하위 글: `/guide/70s-filial-trip-kyushu-onsen`, `/guide/80s-filial-trip-kyushu-onsen`
- 기존 70대 필러는 도시 콜라주, 80대 필러는 주의사항 우선, 오사카는 일정 카드, 도쿄는 교통 브리핑, 규슈는 휴식 중심 구성을 갖는다. 새 글마다 이 다섯 가지를 기계적으로 복제하지 않는다.

## 재사용 시 주의

- `app/globals 2.css` 같은 중복 이름 파일이 발견돼도 자동 삭제하거나 커밋하지 않는다. 현재 Git 상태와 사용 여부부터 확인한다.
- 과거 로컬 빌드/린트가 멈춘 사례는 있으나 항상 실패한다고 가정하지 않는다. 실제 명령을 한 번 실행하고 새 상태를 판단한다.
- 과거 배포 성공, API 정상 응답, 검색 제출 이력은 재검증을 대신하지 않는다.
