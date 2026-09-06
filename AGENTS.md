# japantravelsite 개발 인계

이 저장소는 기존 일본여행 사이트의 소스 내보내기다. 요청이 없다면 계정/DB/호스팅/도메인/공개 상태를 바꾸지 않는다.

- 먼저 `README.md`, `package.json`, 현재 Git 상태를 읽는다. 변경과 무관한 파일은 보존한다.
- 현재 실행은 Vinext + Cloudflare Worker/D1이다. 일반 Next 서버나 Supabase 프로젝트로 가정하지 않는다.
- 콘텐츠는 `content/guides/<slug>.json` 이다. 글 한 편이 파일 한 개이며, 글 추가·수정에 `lib/*.ts` 를 고치지 않는다. 제휴 URL은 `lib/affiliate-links.ts`, 쿠팡 키는 서버 환경 변수다. 링크 미등록 시 CTA를 숨기는 동작을 유지한다.
- 글 작업은 `skills/posting/SKILL.md` 를 따른다. 초안은 `npm run content:new`, 검증은 `npm run content:check` 다. 배포는 사람 승인 뒤에만 한다.
- `sitemap.xml` 은 `app/sitemap.xml/route.ts` 가 자동 생성한다. `public/sitemap.xml` 을 다시 만들지 않는다.
- 상세 개발 절차는 `skills/japantravelsite/SKILL.md`와 요청에 해당하는 참조만 읽는다.
- PRD의 확장 요구사항을 현재 구현 완료로 보고하지 않는다.
- `.openai/hosting.json`은 기존 Sites 연결이다. Sites 도구가 있는 환경에서는 현재 Sites 지침을 따르고, 없으면 임의로 새 사이트를 만들거나 배포 성공을 주장하지 않는다.
- 원본 캐시 DB·키·Git 인증은 들어 있지 않다. 비밀 값은 로그/본문/브라우저/커밋에 넣지 않는다.
- 테스트: `npm run content:check`, `npm run build`, 필요 시 `npm run lint`, 도우미는 `node --test skills/japantravelsite/scripts/check-public.test.mjs`. 실행하지 않은 검사를 통과했다고 하지 않는다.
- 기존 요청 범위 밖의 공개 배포, GitHub push, DNS·DB 변경, IndexNow 제출에는 별도 권한을 확인한다.
- **[이미지 소싱 원칙 - 숙소 및 항공권]**: 새로운 숙소나 항공권을 등록하거나 사진을 교체할 때는, 해당 카드에서 **가장 상단 버튼(1순위 메인 추천 플랫폼)**으로 배치된 사이트(아고다, 트립닷컴, 호텔스닷컴, 야놀자, 여기어때 등)의 공식 상세 페이지에서 대표 고화질 사진을 직접 추출·확보하여 `public/images/`에 최적화하여 등록한다.

