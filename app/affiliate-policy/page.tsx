import type { Metadata } from 'next';
import { ExternalLink } from 'lucide-react';
import { PageShell } from '@/components/site-shell';

export const metadata: Metadata = {
  title: '광고·제휴 운영 원칙 | 일본여행 준비의 모든 것',
  description: '쿠팡파트너스 등 제휴 링크의 수익 발생 구조와 콘텐츠 독립성, 표시 기준을 안내합니다.',
  openGraph: { title: '광고·제휴 운영 원칙', description: '제휴 수익과 콘텐츠 작성 기준을 투명하게 공개합니다.', images: [] },
  twitter: { title: '광고·제휴 운영 원칙', description: '제휴 수익과 콘텐츠 작성 기준을 투명하게 공개합니다.', images: [] },
};

const principles = [
  ['명확한 표시', '쿠팡 상품 또는 제휴 링크가 포함된 페이지에는 독자가 구매 전에 알아볼 수 있도록 수익 발생 사실을 표시합니다.'],
  ['정보와 광고의 구분', '공식 운영정보와 편집자의 판단, 구매 연결 영역을 구분하고 제휴 버튼에는 제휴 링크임을 알 수 있게 표시합니다.'],
  ['독자 문제 우선', '수수료율이 아니라 여행자의 조건과 필요성을 기준으로 준비물과 서비스를 소개합니다. 불필요한 상품은 권하지 않습니다.'],
  ['가격 재확인', '가격·재고·할인·배송 조건은 바뀔 수 있으므로 구매 직전 쿠팡 또는 실제 판매처에서 최종 조건을 확인하도록 안내합니다.'],
  ['기록과 정정', '제휴사, 연결 페이지, 확인일과 변경 이력을 관리하며 잘못되거나 만료된 링크는 수정하거나 노출을 중단합니다.'],
];

export default function AffiliatePolicyPage() {
  return (
    <PageShell>
      <div className="policy-page">
      <section className="listing-hero policy-hero">
        <p className="kicker">투명한 수익 운영</p>
        <h1>광고·제휴<br />운영 원칙</h1>
        <p>독자가 정보와 광고를 구분하고 스스로 판단할 수 있도록 제휴 수익 구조와 콘텐츠 작성 기준을 공개합니다.</p>
      </section>

      <section className="content-section policy-section">
        <div className="policy-grid">
          {principles.map(([title, body], index) => (
            <article key={title}>
              <span>0{index + 1}</span>
              <h2>{title}</h2>
              <p>{body}</p>
            </article>
          ))}
        </div>

        <div className="policy-source">
          <p><strong>적용 범위</strong> 쿠팡파트너스, 여행 예약 플랫폼, eSIM, 숙소, 교통·입장권 등 이 사이트에서 수익이 발생할 수 있는 모든 상품·서비스 연결에 적용합니다.</p>
          <p><strong>시행·확인일</strong> 2026년 9월 1일</p>
          <a href="https://partners.coupangcdn.com/partners-guide/partners-guide-20251028182159.pdf" target="_blank" rel="noopener noreferrer">
            쿠팡파트너스 공식 활동 가이드 확인 <ExternalLink size={15} />
          </a>
        </div>
      </section>
      </div>
    </PageShell>
  );
}
