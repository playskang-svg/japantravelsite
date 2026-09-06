---
name: travelsite
description: End-to-end workflow for travel content sites (Next.js/Vinext + Cloudflare Workers) — site structure, post authoring, automated affiliate link creation via 3hoursahead (Agoda, Trip.com, Klook, HotelsCombined, Hotels.com), link patching, multi-OTA price comparison buttons, and automated deployment. Triggered by "여행사이트 스킬적용해줘", "여행사이트 스킬", or "$travelsite".
---

# travelsite — 여행 웹사이트 구축 및 세시간전 제휴링크 자동화 스킬

스킬 이름: `travelsite`  
호출 명령어:
- **`여행사이트 스킬적용해줘`**
- **`여행사이트 스킬`**
- **`$travelsite`**

이 스킬은 **여행 관련 콘텐츠 웹사이트(Next.js / Vinext + Cloudflare Workers)**의 기획부터 글 발행, 세시간전(3hoursahead.com)을 통한 OTA 제휴링크(아고다, 트립닷컴, 클룩, 호텔스컴바인, 호텔스닷컴 등) 자동 발급 및 패치, 멀티 OTA 실시간 가격비교 버튼 그룹 배치, 프로덕션 배포 및 검증까지 전체 절차를 원스톱으로 처리하는 표준 가이드입니다.

---

## 🎯 전체 워크플로우 한눈에 보기

```mermaid
graph TD
    A[호출: 여행사이트 스킬적용해줘] --> B[1. 사이트 구조 및 콘텐츠 진단]
    B --> C[2. 포스팅 작성 및 가이드 JSON 규격 점검]
    C --> D[3. 상품 ID 추출 및 세시간전 제휴링크 생성 자동화]
    D --> E[4. lib/affiliate-links.ts 패치 및 멀티 OTA 비교 그룹 구성]
    E --> F[5. UI 버튼 스타일 및 한국어 공식링크 연결]
    F --> G[6. 빌드 검증 & Cloudflare Workers 배포]
    G --> H[7. 라이브 사이트 실시간 검증 & Git 푸시]
```

---

## 1. 여행 웹사이트 핵심 아키텍처 구조

여행 정보 사이트는 가벼운 **Edge 렌더링(Vinext / Next.js) + Cloudflare Workers** 환경에서 운영되며, 데이터와 제휴링크가 완벽히 분리된 모듈형 구조를 따릅니다.

### 주요 파일 구조
```text
japantravelsite/
├── app/
│   ├── page.tsx                     # 메인 홈 탐색 페이지
│   ├── city/[slug]/page.tsx         # 도시별 허브 (호텔 카드, 티켓/패스 비교, 랜드마크)
│   ├── guide/[slug]/page.tsx        # 상황별 맞춤형 여행 가이드 글 본문
│   └── globals.css                  # 모던 테마, 호텔 멀티 OTA 버튼 스타일
├── components/
│   └── affiliate-recommendations.tsx# 가이드 글 본문 내 제휴 추천 박스 컴포넌트
├── content/
│   └── guides/<slug>.json           # 포스팅 글 파일 (1개 파일 = 1개 포스팅)
├── lib/
│   ├── travel-data.ts               # 도시, 호텔, 티켓, 랜드마크 메타데이터 & 공식 한국어 링크
│   ├── affiliate-links.ts           # 상품 ID별 세시간전 단축 제휴 URL 매핑 및 멀티 OTA 목록
│   └── guide-affiliate-mapping.ts   # 가이드 글 slug와 추천 상품 ID 매핑
└── public/
    └── images/hotels/               # 최상단(1순위) OTA에서 수집한 고화질 대표 실사 이미지
```

---

## 2. 포스팅 발행 절차 (`content/guides/<slug>.json`)

글 한 편은 `content/guides/<slug>.json` 하나의 독립 파일로 구성됩니다. (코드 수정 불필요)

1. **초안 파일 생성**:
   ```bash
   npm run content:new -- <slug> --collection priority --title "가이드 제목" --keyword "핵심 검색어"
   ```
2. **콘텐츠 필수 규칙**:
   - `who`: 여행 대상(초행자, 부모님 동반, 아이 동반 등) 명확히 기재
   - `decisionFramework`: 방문객이 취해야 할 명확한 판단 기준 제공
   - `sections`: 단계별 구체적인 동선, 시간표, 주의사항 포함
   - `faq`: 자주 묻는 질문 3~4개 필수
3. **콘텐츠 무결성 검증**:
   ```bash
   npm run content:check
   ```

---

## 3. 세시간전(3hoursahead) 제휴링크 자동 생성 및 패치 절차

호텔, 입장권, 패스 상품에 대해 사용자가 수동으로 브라우저를 열어 링크를 복사하지 않고, Chrome AppleScript 제어 스크립트(`scripts/affiliate_core.py`)를 통해 백그라운드 자동 발급을 수행합니다.

### A. 세시간전 스튜디오 OTA 프로그램 경로
- **아고다(Agoda)**: `https://3hoursahead.com/ko/studio/affiliate/programs/agoda`
- **트립닷컴(Trip.com)**: `https://3hoursahead.com/ko/studio/affiliate/programs/tripcom`
- **클룩(Klook)**: `https://3hoursahead.com/ko/studio/affiliate/programs/klook`

### B. 자동 발급 실행 (`scripts/affiliate_core.py`)
1. Chrome 브라우저의 열려 있는 `3hoursahead.com` 탭 감지
2. 호텔명 또는 상품명 검색어 자동 입력 및 엔터 디스패치
3. 검색 결과 목록 파싱 ➔ 대상 상품의 `제휴링크 만들기` 버튼 자동 클릭
4. 모달창에서 생성된 단축 링크(`https://3ha.in/r/XXXXXX`) 추출

### C. 링크 매핑 및 패치 (`lib/affiliate-links.ts`)
발급된 제휴링크는 `lib/affiliate-links.ts`에 다음과 같은 멀티 OTA 구조로 등록합니다:

```typescript
'hotel-sample-id': {
  provider: '아고다',
  url: 'https://3ha.in/r/684222',
  label: '아고다 실시간 가격 조회',
  offers: [
    { provider: '아고다', url: 'https://3ha.in/r/684222', label: '아고다 실시간 가격 조회', isPrimary: true },
    { provider: '트립닷컴', url: 'https://3ha.in/r/684441', label: '트립닷컴 실시간 요금조회', isPrimary: false },
    { provider: '호텔스컴바인', url: 'https://www.hotelscombined.co.kr/Hotel/Search?destination=호텔명', label: '호텔스컴바인 실시간 가격 비교', isPrimary: false },
    { provider: '호텔스닷컴', url: 'https://kr.hotels.com/Hotel-Search?destination=Hotel+Name', label: '호텔스닷컴 실시간 요금조회', isPrimary: false },
  ],
}
```

---

## 4. UI/UX 및 전환율(CTR) 최적화 필수 원칙

1. **버튼 문구 규칙 (부담 완화 및 클릭 유도)**:
   - ❌ `"예약하기"` (결제 부담을 주어 이탈율 급증)
   - ⭕ **`[브랜드] 실시간 가격 조회`** 또는 상황에 따라 **`[브랜드] 실시간 요금조회`**, **`[브랜드] 실시간 가격 비교`**
   - 텍스트 줄바꿈 방지: 반드시 CSS에 `white-space: nowrap;` 적용.
2. **버튼 내부 중복 박스(박스안박스) 배제**:
   - 버튼 내부에 작은 `[아고다]` 뱃지를 넣지 않고, 단일 버튼 전체가 시원하게 읽히도록 구성 (`<span className="ota-btn-label">아고다 실시간 가격 조회</span> <ArrowRight size={14} />`).
3. **해외 호텔 멀티 OTA 비교 배치**:
   - 호텔 1개당 버튼 1개만 두지 않고, 아고다 + 트립닷컴 + 호텔스컴바인 + 호텔스닷컴 4사 비교 버튼을 나란히 그룹으로 제공.
4. **공식 위치·교통 안내 한국어 연결**:
   - 카드 하단의 "공식 위치·교통 안내" 클릭 시 일본어/영어가 아닌 **공식 한국어 페이지(`ko` / `kr` 경로)**로 연결.
5. **숙소·항공권 사진 소싱 원칙**:
   - 신규 숙소/항공권 등록 시 **가장 상단 버튼(1순위 플랫폼)**의 공식 상세 페이지에서 대표 고화질 사진을 추출하여 `public/images/`에 최적화 저장.

---

## 5. 빌드 및 배포 자동화

```bash
# 1. 콘텐츠 검사
npm run content:check

# 2. 프로덕션 빌드 (Vinext)
npm run build

# 3. Cloudflare Workers 배포
npx wrangler deploy

# 4. 배포 후 실시간 마크업 및 HTTP 200 검증
curl -sL "https://<DOMAIN>/city/tokyo" | grep -E "실시간 가격 조회|실시간 요금조회"

# 5. 형상 관리 동기화
git add -A && git commit -m "feat: publish updates and sync affiliate links" && git push origin main
```

---

## 6. 호출 시 즉각 실행 체크리스트

사용자가 **"여행사이트 스킬적용해줘"**를 외치면 에이전트는 다음을 순서대로 수행합니다:
1. `content/guides/` 신규 또는 수정된 포스팅 확인
2. 새로 추가된 호텔/티켓 상품의 ID 및 명칭 파악
3. `scripts/affiliate_core.py`를 활용해 세시간전(아고다/트립닷컴/클룩) 제휴 단축링크 발급
4. `lib/affiliate-links.ts`에 4사 멀티 OTA 비교 링크 및 `실시간 가격 조회/요금조회` 라벨 패치
5. `lib/travel-data.ts` 공식 위치 안내가 한국어 페이지인지 검증 및 연결
6. `npm run build` ➔ `npx wrangler deploy` ➔ 라이브 검증 ➔ Git 커밋 & 푸시 완료 보고
