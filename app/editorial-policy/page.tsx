import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/site-shell';

export const metadata: Metadata = {
  title: '편집 원칙 | 일본여행 준비의 모든 것',
  description:
    '일본여행 준비의 모든 것이 출처를 확인하고, 숫자를 쓰고, AI를 활용하고, 오류를 고치는 기준을 공개합니다.',
  alternates: { canonical: '/editorial-policy' },
  openGraph: { title: '편집 원칙', description: '출처 확인·수정·제휴 표시 기준을 공개합니다.', images: [] },
  twitter: { title: '편집 원칙', description: '출처 확인·수정·제휴 표시 기준을 공개합니다.', images: [] },
};

const principles = [
  {
    title: '출처를 먼저 본다',
    body: '정부·지자체·공공기관, 철도·항공사, 시설·예약처의 공식 페이지를 먼저 확인합니다. 보도자료와 언론 보도는 공식 페이지를 찾지 못했을 때 보조로만 쓰고, 어느 자료를 봤는지 글마다 "공식 출처" 목록에 남깁니다.',
  },
  {
    title: '확인일과 수정일을 남긴다',
    body: '글 상단에 발행일과 최종 수정일을 적고, 출처마다 확인한 날짜를 표시합니다. 확인일 이후 요금·운영시간·입장 조건이 바뀔 수 있으므로, 결제 직전에 공식 페이지에서 다시 확인하도록 안내합니다.',
  },
  {
    title: '숫자는 확인된 것만 쓴다',
    body: '요금·소요시간·운행 횟수·할인율은 공식 페이지에서 확인한 값만 적습니다. 확인이 되지 않으면 숫자를 비우고 "예약 화면에서 확인"처럼 남깁니다. 추정값을 사실처럼 쓰지 않고, 오래된 값을 최신처럼 쓰지 않습니다.',
  },
  {
    title: '가보지 않은 것을 가본 것처럼 쓰지 않는다',
    body: '직접 방문한 체험담 형식으로 쓰지 않습니다. 평점·후기 수·조회수·예약 순위를 만들어 내지 않고, "최고·1위·무조건" 같은 평가 표현은 근거 자료가 있을 때만 씁니다. 전문가 자격이나 상을 만들어 붙이지 않습니다.',
  },
  {
    title: 'AI는 초안과 검증을 돕는 도구로 쓴다',
    body: '글의 초안 정리와 문장 점검에 AI 도구를 활용합니다. 초안의 문장마다 출처 자료와 대조해 근거가 없거나 앞서 나간 표현은 고치거나 빼고, 배포 전에 사람이 한 번 더 확인합니다. AI가 확인하지 않은 값을 새로 만들어 넣는 일은 없습니다.',
  },
  {
    title: '글은 결론부터, 같은 질문은 한 곳에',
    body: '글은 핵심 답 → 확인 순서 → 조건 체크 → 공식 출처 순서로 씁니다. 같은 검색 의도의 글은 새로 만들지 않고 기존 글을 보강하며, 도시만 바꾼 같은 질문이 여러 편으로 흩어져 있으면 기준을 비교하는 한 편으로 합치는 것을 원칙으로 합니다. 정리는 새 글을 더하는 방식으로 진행하고, 기존 주소는 필요한 경우 안내 페이지로 연결합니다.',
  },
  {
    title: '틀린 것은 고친다',
    body: '오류 제보를 받으면 공식 출처와 대조한 뒤 반영하고, 반영하면 회신합니다. 출처가 사라졌거나 조건이 바뀐 링크는 수정하거나 노출을 멈춥니다. 제보는 문의하기 페이지의 메일로 받습니다.',
  },
  {
    title: '광고와 편집을 나눈다',
    body: '제휴 링크가 있는 페이지에는 본문 앞에 수수료 안내를 표시하고, 제휴 여부는 글의 순서·추천·평가에 반영하지 않습니다. 제휴 링크로 예약해도 독자가 내는 가격은 같습니다. 자세한 내용은 광고·제휴 운영 원칙에 있습니다.',
  },
];

export default function EditorialPolicyPage() {
  return (
    <PageShell>
      <div className="policy-page">
        <section className="listing-hero policy-hero">
          <p className="kicker">편집 원칙</p>
          <h1>정보를 고르고<br />쓰는 기준</h1>
          <p>
            어떤 자료를 근거로, 어떤 숫자를 쓰고, 무엇을 쓰지 않는지 공개합니다. 이 기준은 모든 가이드와 도시
            페이지에 똑같이 적용합니다.
          </p>
        </section>

        <section className="content-section policy-section">
          <div className="policy-grid">
            {principles.map((item) => (
              <article key={item.title}>
                <span aria-hidden="true" />
                <h2>{item.title}</h2>
                <p>{item.body}</p>
              </article>
            ))}
          </div>

          <div className="policy-source">
            <p>
              <strong>적용 범위</strong> japan.noluga.com의 가이드·도시·랜드마크·여행 기본정보 페이지 전체에
              적용합니다.
            </p>
            <p>
              <strong>시행·확인일</strong> 2026년 12월 14일
            </p>
            <p>
              <strong>함께 보기</strong> <Link href="/about">사이트 소개</Link> ·{' '}
              <Link href="/affiliate-policy">광고·제휴 운영 원칙</Link> · <Link href="/contact">문의하기</Link>
            </p>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
