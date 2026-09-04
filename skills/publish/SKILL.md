---
name: publish
description: Complete build, verification, custom domain setup, secret provisioning, and deployment workflow for japantravelsite on Cloudflare Workers and D1. Use when releasing site updates, deploying to Cloudflare, changing domains, or binding API keys.
---

# publish — 일본여행 사이트 빌드 & 배포 전과정 가이드

스킬 이름: `publish` · 호출: `$publish`

이 문서는 **Vinext + Cloudflare Workers / D1** 기반의 일본여행 사이트(`japantravelsite`)를 로컬 검증부터 클라우드 배포, 도메인 연결, 제휴 API 키 연동까지 무중단으로 완료하는 표준 배포 절차서입니다.

---

## 1. 사전 점검 & 보안 원칙

### 보안 및 환경 변수 보호 규칙
1. **비밀값 보존**: 쿠팡 키(`COUPANG_ACCESS_KEY`, `COUPANG_SECRET_KEY`), Cloudflare 토큰 등은 소스코드, Git 커밋, 공개 로그에 절대 포함하지 않습니다.
2. **Git 무시 파일 점검**: `.env`, `.env.local`, `.dev.vars`, `dist/`, `.wrangler/`가 `.gitignore`에 등록되어 있는지 반드시 확인합니다.
3. **현재 상태 확인**:
   ```bash
   git status -s
   ```

---

## 2. API 키 및 Secret 연동 (쿠팡 파트너스 등)

쿠팡 오픈 API 및 중앙 제휴 링크는 `~/dev/A-factory/affiliate-links.json`을 단일 소스로 참조합니다.

1. **로컬 환경 반영**:
   - `A-factory/affiliate-links.json`의 `coupang` 블록(`access_key`, `secret_key`)을 읽어 `.env`와 `.dev.vars`에 주입합니다.
2. **Cloudflare Worker Secret 등록**:
   - 배포 환경은 `.env`를 직접 읽지 않으므로 `wrangler secret put` 명령어로 Worker 런타임에 암호화 저장합니다:
     ```bash
     echo "<ACCESS_KEY>" | npx wrangler secret put COUPANG_ACCESS_KEY
     echo "<SECRET_KEY>" | npx wrangler secret put COUPANG_SECRET_KEY
     ```

---

## 3. 커스텀 도메인 설정 (새 도메인 이전 시)

### A. 코드베이스 내 도메인 일괄 치환
도메인을 변경할 경우(예: `japan.noluga.com`), 다음 파일의 URL을 일괄 갱신합니다:
- `app/layout.tsx` (기본 canonical 및 OpenGraph URL)
- `app/guide/[slug]/page.tsx` (`siteUrl` 상수)
- `public/robots.txt` (Sitemap URL)
- `public/sitemap.xml` (모든 `<loc>` URL)
- `.env.example`, `README.md`

### B. Cloudflare DNS 설정 시 필수 주의사항 (에러 100117 방지)
- ⚠️ **절대 주의**: Cloudflare DNS 대시보드에서 수동으로 `CNAME` 레코드를 먼저 등록하지 마세요!
- Cloudflare Workers의 **Custom Domains** 기능은 Cloudflare가 DNS 레코드와 SSL/TLS 엣지 인증서를 자동으로 관리합니다.
- 수동 CNAME이 이미 등록되어 있다면 아래 충돌 에러가 발생합니다:
  ```text
  Hostname 'xxx' already has externally managed DNS records (A, CNAME, etc). Delete them first. [code: 100117]
  ```
- **해결 절차**:
  1. Cloudflare 대시보드 DNS Records에서 해당 서브도메인의 CNAME 레코드가 있다면 **삭제**합니다.
  2. `wrangler.json`에 커스텀 도메인 라우트를 명시합니다:
     ```json
     "routes": [
       { "pattern": "japan.noluga.com", "custom_domain": true }
     ]
     ```
  3. 도메인 트리거를 배포합니다:
     ```bash
     npx wrangler triggers deploy
     ```

---

## 4. 빌드 및 배포 실행

### 1단계: 프로덕션 빌드
```bash
rm -rf dist && npm run build
```
- Vinext RSC, Client 컴포넌트, SSR 번들 및 정적 에셋 생성 확인
- 빌드 오류나 타입 에러가 0건이어야 배포로 진행합니다.

### 2단계: Cloudflare Workers 배포
```bash
npx wrangler deploy
```
- Worker 스크립트 업로드 및 정적 에셋(`dist/client`) CDN 배포
- D1 Database 바인딩(`env.DB`) 상태 확인

### 3단계: 트리거 및 커스텀 도메인 연결
```bash
npx wrangler triggers deploy
```
- `japan.noluga.com (custom domain)` 트리거 활성화 확인

---

## 5. 배포 후 자동 검증 체크리스트

배포 직후 터미널에서 다음 항목들을 반드시 프로브(Probe) 검증합니다:

```bash
# 1. 커스텀 도메인 HTTPS 및 SSL 정상 여부 (HTTP/2 200)
curl -sIL https://japan.noluga.com

# 2. 검색엔진 로봇 및 사이트맵 응답 확인
curl -sI https://japan.noluga.com/robots.txt
curl -sI https://japan.noluga.com/sitemap.xml

# 3. 핵심 가이드 및 카테고리 페이지 확인
curl -sIL https://japan.noluga.com/guides
curl -sIL https://japan.noluga.com/guide/japan-filial-trip-70s

# 4. 쿠팡 검색 API 및 D1 캐시 동작 확인
curl -s "https://japan.noluga.com/api/coupang/search?category=adapter" | head -c 200
```

---

## 6. Git 형상 관리 & 커밋

검증이 모두 끝나면 변경된 설정과 코드를 원격 저장소에 반영합니다:

```bash
# 변경 파일 확인 (비밀키 파일이 포함되지 않았는지 철저 확인)
git status -s

# 커밋 및 푸시
git add app/ public/ wrangler.json README.md
git commit -m "Deploy: <배포 내용 요약>"
git push origin main
```

---

## 7. 문제 해결 가이드 (Troubleshooting)

| 현상 | 원인 | 조치 방법 |
|---|---|---|
| `code: 100117` 에러 | DNS에 수동 CNAME 레코드가 이미 존재함 | Cloudflare DNS에서 CNAME 레코드 삭제 후 `npx wrangler triggers deploy` 재실행 |
| `SSL handshake failure` | DNS 전파 지연 또는 엣지 인증서 미발급 | 수동 CNAME 삭제 후 Worker Custom Domain 트리거를 배포하면 Cloudflare가 수분 내 자동 발급 |
| 쿠팡 API `503` 응답 | Worker 환경에 Secret 키 미등록 | `npx wrangler secret put COUPANG_ACCESS_KEY` 및 `SECRET_KEY` 등록 |
| 카드 클릭 시 반응 없음 | 카드 외곽이 단순 `article`로 되어 있음 | 카드 전체에 오버레이 링크(`.filial-pillar-main-link` 등) 및 `cursor: pointer` 적용 |
