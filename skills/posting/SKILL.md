---
name: posting
description: Semi-automatic publishing workflow for the japantravelsite content site — pick a topic from the keyword queue, decide update-vs-new, draft one guide as a JSON file, validate, get human approval, deploy, and submit for indexing. Use when adding or updating a guide on this site; not for unrelated sites and not for auto-publishing without review.
---

# posting — 일본여행 사이트 반자동 발행

스킬 이름: `posting` · 호출: `$posting` 또는 `새 글 써줘`

글 한 편 = `content/guides/<slug>.json` 파일 하나다. 코드는 건드리지 않는다.
**초안 생성까지가 자동, 배포는 사람 승인 후**다. 승인 없이 `npm run deploy` 를 실행하지 않는다.

---

## 0. 시작 전 확인

```bash
cd ~/dev/japantravelsite
git status -s          # 작업 중 변경이 섞여 있는지
npm run content:check  # 현재 콘텐츠가 통과 상태인지
```

통과하지 않으면 먼저 고치고 시작한다.

---

## 1. 주제 결정 — 새 글 vs 기존 글 UPDATE

`content/keyword-queue.md` 의 대기 항목에서 하나를 고른다. 큐가 비었으면 사용자에게 주제를 확인한다.

**새 글을 만들기 전에 반드시 검색의도 중복을 확인한다.**

```bash
grep -il "<핵심어>" content/guides/*.json
```

| 상황 | 처리 |
|---|---|
| 같은 검색의도의 글이 이미 있음 | 새 파일을 만들지 말고 기존 JSON 을 UPDATE (섹션·FAQ 보강, `updatedAt` 갱신) |
| 의도는 비슷하지만 조건이 다름 (도시·연령·기기 등) | 새 글로 만들고 양쪽 `relatedGuideSlugs` 를 서로 연결 |
| 겹치는 글이 둘 이상 얕게 흩어져 있음 | 하나로 MERGE 하고 나머지는 사용자 승인 후 정리 |

---

## 2. 초안 파일 만들기

```bash
npm run content:new -- <slug> --collection priority --title "제목" --keyword "타깃 검색어"
```

- `slug`: 소문자·숫자·하이픈. 도시/조건이 드러나게 (`osaka-namba-vs-umeda-hotel`).
- `collection`: `priority`(일반 롱테일) / `senior-filial`(효도여행 클러스터) / `base`(초기 기본 가이드).
- `order` 는 자동으로 마지막 + 10 이 붙는다. 앞으로 당기려면 값을 직접 낮춘다.

---

## 3. 본문 채우기 규칙

| 항목 | 규칙 |
|---|---|
| `title` | "지역 + 실제 검색어 + 현실적인 궁금증". 키워드 나열 금지. 45자 이하. |
| `summary` | 검색결과에 그대로 노출된다고 보고 45~160자. 이 글이 어떤 결정을 끝내주는지 쓴다. |
| `answer` | 결론 먼저. 두세 문장 안에서 답을 끝낸다. |
| `steps` | 실제로 확인·실행하는 순서. 2개 이상. |
| `checklist` | 출발 전 눈으로 확인할 항목. 3개 이상. |
| `sections` | "검색에서 자주 놓치는 부분"처럼 검색자가 놓치는 지점을 다룬다. |
| `faq` | 지식인·커뮤니티에서 실제로 반복되는 질문만. |
| `relatedGuideSlugs` | 존재하는 slug 만. 자기 자신 금지. 상위 허브 ↔ 하위 글을 양방향으로 연결한다. |
| `source` / `sources` | 정부·항공사·공식 관광기구 등 1차 출처. `checkedAt` 은 실제 확인한 날짜. |
| `relatedProduct` | 필요할 때만. `coupangCategory` 는 `app/api/coupang/search/route.ts` 의 허용 목록에 있는 값만. |

### 절대 하지 않는 것

- 가격·할인율·통계·정책 수치를 출처 없이 쓰지 않는다. 확인이 안 되면 그 문장을 뺀다.
- 직접 가본 것처럼 쓰지 않는다.
- 독자에게 '롱테일', '수익화', '핵심 검색어' 같은 기획 용어를 노출하지 않는다.
- 제휴 링크가 없는 상품의 CTA 를 만들지 않는다 (링크 미등록 시 CTA 숨김 동작 유지).

---

## 4. 검증

```bash
npm run content:check
```

- **오류**가 있으면 배포가 막힌다 (`prebuild` / `predeploy` 에서 자동 실행).
- TODO 가 하나라도 남아 있으면 오류로 잡힌다.
- 깨진 내부 링크, slug 중복, 날짜 형식, 출처 누락도 여기서 잡는다.

로컬 화면 확인:

```bash
npm run dev   # /guide/<slug>, /guides, /sitemap.xml 을 눈으로 확인
```

`sitemap.xml` 은 `app/sitemap.xml/route.ts` 가 콘텐츠에서 자동 생성한다. 손으로 고치지 않는다.

---

## 5. 사람 승인 (게이트)

배포 전에 사용자에게 다음을 보고하고 승인을 받는다.

1. 새 글/수정 글의 slug 와 제목
2. 사용한 출처와 확인 날짜
3. `content:check` 결과 (오류 0, 경고 목록)
4. 이번 배포로 늘어나는 URL 수

승인 없이 배포·푸시·색인 제출을 하지 않는다.

---

## 6. 배포

```bash
npm run deploy          # content:check → vinext build → wrangler deploy → ping-indexnow(자동 색인)
npm run indexnow        # 수동 즉시 색인 제출 필요 시 (네이버, Bing, IndexNow.org 3곳 동시 제출)
```

배포 후 확인:

```bash
curl -sIL https://japan.noluga.com/guide/<slug> | head -1
curl -s https://japan.noluga.com/sitemap.xml | grep -c "<loc>"
curl -sIL https://japan.noluga.com/rss.xml | head -1
```

자세한 도메인·시크릿·트러블슈팅은 `skills/publish/SKILL.md` 를 따른다.

---

## 7. 색인 제출과 기록

1. IndexNow: `npm run deploy` 시 네이버, Bing, IndexNow.org에 자동 제출됨 (별도 수동 작업 불필요).
2. Google Search Console: 필요 시 신규 URL 검사 → 색인 요청.
3. 네이버 서치어드바이저: 필요 시 웹페이지 수집 요청.
3. 커밋:
   ```bash
   git add -A && git status -s   # .env/.dev.vars 가 없어야 한다
   git commit -m "Add guide: <slug>"
   ```
4. `content/keyword-queue.md` 에서 해당 항목을 완료로 옮긴다.

---

## 8. 유지관리 루틴 (월 1회 권장)

```bash
npm run content:check   # 오래된 출처 확인일이 경고로 뜬다
```

- 경고에 뜬 글은 출처를 다시 열어보고, 내용이 그대로면 `checkedAt` 과 `updatedAt` 만 갱신한다. 확인하지 않고 날짜만 올리지 않는다.
- 정책·요금이 바뀌었으면 본문을 고치고 `updatedAt` 을 올린다.
- GSC 에서 노출은 있는데 클릭이 없는 글은 `title` 과 `summary` 를 먼저 손본다.
- 검색의도가 겹치는 글이 쌓이면 새 글보다 MERGE 를 먼저 검토한다.
