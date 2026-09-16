import type { Metadata } from 'next';
import { ArrowRight, CheckCircle2, ExternalLink, ShieldCheck, TriangleAlert } from 'lucide-react';
import Link from 'next/link';
import { CoupangProductRecommendations } from '@/components/coupang-product-recommendations';
import { PageShell } from '@/components/site-shell';
import { essentials, guides } from '@/lib/travel-data';

export const metadata: Metadata = {
  title: '일본여행 기본정보 | 입국·수하물·결제·통신·안전',
  description: '일본 출발 전에 확인할 입국, 항공 수하물, 환전과 결제, 통신, 안전, 현장 규칙을 공식 출처 중심으로 정리했습니다.',
  openGraph: { title: '일본여행 기본정보', description: '입국부터 통신과 안전까지, 출발 전에 확인할 정보', images: [] },
  twitter: { title: '일본여행 기본정보', description: '입국부터 통신과 안전까지, 출발 전에 확인할 정보', images: [] },
};

const sourceGroups = [
  { title: '입국·세관', detail: '출발일의 입국 절차, 면세 범위, 반입 제한은 정부 공식 안내에서 확인합니다.', label: 'Visit Japan Web', url: 'https://services.digital.go.jp/ko/visit-japan-web/' },
  { title: '여행 계획', detail: '교통, 안전, 기본 예절과 지역별 공식 관광정보의 출발점입니다.', label: '일본정부관광국', url: 'https://www.japan.travel/ko/plan/' },
  { title: '안전·재난', detail: '지진·태풍 등 재난 발생 시 공식 알림과 행동 지침을 확인합니다.', label: 'JNTO Safety Tips', url: 'https://www.jnto.go.jp/safety-tips/kor/' },
];

const departurePlan = [
  {
    timing: '출발 2주 전',
    label: '예약·서류 확정',
    items: [
      '여권 영문명과 항공권 예약 영문명이 같은지 확인',
      '여권 유효기간과 방문 목적에 맞는 입국 조건 확인',
      '호텔 영문명·주소·전화번호·체크인 마감시각 저장',
      'Visit Japan Web 등록 후 입국·세관 QR을 오프라인 저장',
      'eSIM 지원 단말·통신사 잠금 여부와 설치 시점 확인',
      '여행자보험 보장 항목과 현지 긴급 연락 방법 저장',
    ],
  },
  {
    timing: '출발 2~3일 전',
    label: '짐·동선 점검',
    items: [
      '출국편·귀국편 항공사의 위탁·기내 수하물 크기와 무게 확인',
      '보조배터리 용량 표시와 단자 보호, 기내 휴대 조건 확인',
      '여행 날짜의 시간대별 날씨를 보고 우산·겉옷 결정',
      '공항에서 호텔까지 첫 이동편과 마지막 열차·버스 저장',
      '호텔·입장권·패스 예약 QR과 취소 조건을 화면 캡처',
      '해외사용 카드, 소액 현금, 카드사 분실신고 번호 분산 보관',
    ],
  },
  {
    timing: '기내 가방',
    label: '분실하면 곤란한 것',
    items: [
      '여권·탑승권·지갑·휴대전화는 한 번에 꺼낼 위치에 보관',
      '충전 케이블·보조배터리·이어폰을 위탁수하물과 분리',
      '복용약과 처방 관련 증빙은 원래 포장과 함께 준비',
      '액체류는 이용 항공사 규정에 맞는 용기와 투명 봉투 사용',
      '숙소 주소·예약번호·비상연락처·여권 사본을 오프라인 저장',
      '안경·렌즈용품·한 벌의 속옷처럼 도착 지연 대비품 준비',
    ],
  },
];

const scenarioChecks = [
  {
    title: '일본 3박 4일, 기내용 캐리어만 갈 때',
    detail: '액체류 용량, 숙소 세탁 가능 여부, 귀국편 쇼핑 여유 무게를 먼저 정하면 불필요한 짐을 줄일 수 있습니다.',
    checklist: '기내 규격 · 액체류 · 세탁 · 귀국편 무게',
  },
  {
    title: '부모님과 일본 첫 자유여행을 갈 때',
    detail: '복용약, 엘리베이터 출구, 호텔 체크인 주소, 일행이 흩어졌을 때 만날 장소를 종이와 휴대전화에 함께 남깁니다.',
    checklist: '복용약 · 큰 글씨 주소 · 휴식 · 만남 장소',
  },
  {
    title: 'USJ·전망대처럼 하루 종일 밖에 있을 때',
    detail: '입장권 QR, 지정시간, 보조배터리, 날씨 대비품을 작은 가방에 모으고 반입 제한은 시설 공식 안내에서 확인합니다.',
    checklist: 'QR · 지정시간 · 충전 · 날씨 · 반입 규정',
  },
];

export default function EssentialsPage() {
  const relevantGuides = guides.filter((guide) => ['통신', '준비물'].includes(guide.category));
  return (
    <PageShell>
      <div className="essentials-page">
      <header className="listing-hero">
        <p className="breadcrumb"><Link href="/">홈</Link> / 여행 기본정보</p>
        <p className="kicker">처음 가도 빠뜨리지 않게</p>
        <h1>일본여행 기본정보</h1>
        <p>준비물 목록만 나열하지 않고, 무엇을 어디에서 최종 확인해야 하는지까지 연결합니다.</p>
      </header>

      <aside className="affiliate-page-notice" aria-label="쿠팡파트너스 수익 고지">
        <strong>쿠팡파트너스 고지</strong>
        <span>이 글은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.</span>
      </aside>

      <section className="content-section">
        <div className="essential-grid essential-grid-large">
          {essentials.map((item) => (
            <article key={item.title}><span>{item.icon}</span><h2>{item.title}</h2><p>{item.description}</p><a href="#sources">공식 확인처 보기 <ArrowRight size={15} /></a></article>
          ))}
        </div>
      </section>

      <section className="paper-section" id="sources">
        <div className="content-section">
          <div className="section-heading"><div><p className="kicker">신뢰할 수 있는 출발점</p><h2>공식 페이지에서 최종 확인하세요</h2></div><ShieldCheck size={32} /></div>
          <div className="source-card-grid">
            {sourceGroups.map((source) => (
              <a href={source.url} target="_blank" rel="noopener noreferrer" key={source.title}>
                <span>{source.title}</span><h3>{source.label}</h3><p>{source.detail}</p><strong>공식 사이트 <ExternalLink size={15} /></strong>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section departure-plan-section">
        <div className="section-heading">
          <div><p className="kicker">시간순 체크리스트</p><h2>일본 출발 전에 준비할 것 18가지</h2></div>
          <p className="section-note">출발 직전에 몰아서 확인하지 않도록 시점별로 나눴습니다.</p>
        </div>
        <div className="departure-stage-grid">
          {departurePlan.map((stage) => (
            <article key={stage.timing}>
              <header><span>{stage.timing}</span><h3>{stage.label}</h3></header>
              <ul>
                {stage.items.map((item) => <li key={item}><CheckCircle2 size={17} /><span>{item}</span></li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="scenario-section">
        <div className="content-section">
          <div className="section-heading"><div><p className="kicker">대상이 분명한 준비법</p><h2>내 여행 조건에 맞춰 다시 점검</h2></div></div>
          <div className="scenario-check-grid">
            {scenarioChecks.map((scenario, index) => (
              <article key={scenario.title}>
                <span>0{index + 1}</span><h3>{scenario.title}</h3><p>{scenario.detail}</p><strong>{scenario.checklist}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section">
        <CoupangProductRecommendations />
      </section>

      <section className="content-section">
        <div className="section-heading"><div><p className="kicker">상황별로 더 구체하게</p><h2>준비물·통신 실전 가이드</h2></div></div>
        <div className="simple-card-grid">
          {relevantGuides.map((guide) => (
            <a href={`/guide/${guide.slug}`} key={guide.slug}><span>{guide.eyebrow}</span><h3>{guide.title}</h3><p>{guide.summary}</p><strong>내 조건에 대입하기 <ArrowRight size={16} /></strong></a>
          ))}
        </div>
        <div className="warning-box wide-warning"><TriangleAlert size={22} /><p>의약품, 배터리, 액체류, 식품 반입은 품목과 항공사에 따라 달라질 수 있습니다. 판매 상품 설명만 믿지 말고 항공사·세관의 최신 기준을 확인하세요.</p></div>
      </section>
      </div>
    </PageShell>
  );
}
