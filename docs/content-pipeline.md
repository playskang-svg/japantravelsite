# 콘텐츠 파이프라인

이 사이트의 글은 **JSON 파일 한 개 = 글 한 편**이다. 글을 추가·수정할 때 TypeScript 코드를 건드리지 않는다.

## 구조

```
content/
  guides/<slug>.json     글 한 편
  keyword-queue.md       다음에 쓸 주제 대기열
lib/
  guides-loader.ts       content/guides/*.json 을 읽어 배열로 만든다 (import.meta.glob)
  guide-types.ts         Guide 타입 정의 (JSON 의 스키마)
  priority-guides.ts     guides-loader 재수출 (기존 import 경로 유지용)
  senior-filial-guides.ts 재수출
  travel-data.ts         도시·랜드마크·essentials + guides 재수출
app/
  sitemap.xml/route.ts   sitemap.xml 자동 생성
scripts/
  new-guide.mjs          초안 JSON 생성
  check-content.mjs      콘텐츠 검증
  content-lib.mjs        두 스크립트 공용 유틸
skills/posting/SKILL.md  반자동 발행 워크플로
```

## 명령

| 명령 | 하는 일 |
|---|---|
| `npm run content:new -- <slug> [--collection priority] [--title "..."] [--keyword "..."]` | 초안 JSON 생성 |
| `npm run content:check` | 스키마·중복 slug·깨진 내부링크·날짜·출처·TODO·오래된 출처 검사 |
| `npm run build` | `content:check` 자동 실행 후 빌드 |
| `npm run deploy` | `content:check` 자동 실행 후 빌드 + Cloudflare 배포 |

`content:check` 는 **오류가 있으면 빌드·배포를 중단**한다. 경고는 통과시키되 화면에 남긴다.

## JSON 필드

`lib/guide-types.ts` 의 `Guide` 타입이 스키마다. 여기에 파일 전용 필드 두 개가 더 붙는다.

| 필드 | 값 | 설명 |
|---|---|---|
| `collection` | `senior-filial` \| `priority` \| `base` | 묶음 구분. 페이지 렌더링에는 전달되지 않는다. |
| `order` | 숫자 | 노출 순서. 작을수록 앞. 새 글은 마지막 + 10. |

## sitemap

`public/sitemap.xml` 은 삭제했다. `app/sitemap.xml/route.ts` 가 도시·랜드마크·글 목록에서 매번 생성하므로 글을 추가하면 자동 반영된다.

- `lastmod` 는 글의 `updatedAt` → `publishedAt` → `source.checkedAt` 순으로 채워진다.
- 기본 도메인은 `NEXT_PUBLIC_SITE_URL`, 없으면 `https://japan.noluga.com`.
- `public/robots.txt` 의 Sitemap 주소는 그대로 `/sitemap.xml` 을 가리킨다.

## 발행 흐름

주제 선정 → `content:new` → 본문 작성 → `content:check` → 로컬 확인 → **사람 승인** → `npm run deploy` → GSC·네이버 색인 제출 → 커밋.

자세한 절차와 작성 규칙은 `skills/posting/SKILL.md` 에 있다.
