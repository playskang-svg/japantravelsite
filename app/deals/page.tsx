import type { Metadata } from 'next';
import { ArrowRight, BadgeJapaneseYen, Check, CircleSlash2, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { PageShell } from '@/components/site-shell';
import { AffiliateRecommendations } from '@/components/affiliate-recommendations';
import { cities, landmarks } from '@/lib/travel-data';

export const metadata: Metadata = {
  title: '일본여행 할인 확인법 | 공식 예매·패스·제휴가 비교',
  description: '일본 관광지와 교통 할인은 같은 날짜, 인원, 옵션, 수수료와 취소 조건으로 비교합니다.',
  openGraph: { title: '일본여행 할인 확인법', description: '공식 예매부터 패스와 제휴가까지 같은 조건으로 비교', images: [] },
  twitter: { title: '일본여행 할인 확인법', description: '공식 예매부터 패스와 제휴가까지 같은 조건으로 비교', images: [] },
};

const methods = [
  '공식 홈페이지 사전 예매가와 현장가',
  '날짜·시간대·시즌별 요금',
  '아동·학생·시니어·장애인·단체 자격',
  '도시패스·교통패스 포함 여부',
  '복수 관광지 세트권·콤보 티켓',
  '공식 앱·회원·뉴스레터 쿠폰',
  '카드·결제수단·항공사·호텔 혜택',
  'OTA·제휴 플랫폼의 동일 조건 예약가',
  '무료입장일·기간 프로모션',
  '면세·환급·쿠폰 중복 적용',
];

const deals = [landmarks[0].deal, cities[2].deal!, landmarks[1].deal, landmarks[2].deal];

export default function DealsPage() {
  return (
    <PageShell>
      <div className="deals-page">
      <header className="listing-hero deal-hero">
        <p className="breadcrumb"><Link href="/">홈</Link> / 예약·할인</p>
        <p className="kicker">싸다는 말보다 비교 조건부터</p>
        <h1>일본여행 할인 확인법</h1>
        <p>한쪽은 취소 가능, 다른 쪽은 취소 불가라면 단순 가격순으로 비교하지 않습니다.</p>
      </header>

      <section className="content-section deal-method-layout">
        <div>
          <p className="kicker">빠짐없이 확인할 경로</p>
          <h2>할인 조사 체크리스트</h2>
          <ul className="method-list">{methods.map((method) => <li key={method}><Check size={17} />{method}</li>)}</ul>
        </div>
        <aside className="compare-rule">
          <BadgeJapaneseYen size={29} />
          <h3>같아야 비교할 수 있는 조건</h3>
          <p>날짜, 인원, 연령, 입장시간, 포함 옵션, 세금·수수료, 취소·변경 조건, 결제통화가 같은지 확인합니다.</p>
          <div><CircleSlash2 size={18} /><span>근거 없는 “무조건 최저가”는 표시하지 않습니다.</span></div>
        </aside>
      </section>

      <section className="paper-section">
        <div className="content-section">
          <div className="section-heading"><div><p className="kicker">2026년 9월 1일 확인</p><h2>현재 확인된 할인·절약 판단</h2></div></div>
          <div className="verified-deal-grid">
            {deals.map((deal) => (
              <article key={deal.title}>
                <div className="deal-meta"><span>{deal.status}</span><small>확인 {deal.source.checkedAt}</small></div>
                <h3>{deal.title}</h3>
                <p>{deal.summary}</p>
                <dl><dt>조건</dt><dd>{deal.conditions}</dd></dl>
                <a href={deal.source.url} target="_blank" rel="noopener noreferrer">공식 근거 확인 <ExternalLink size={14} /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section">
        <AffiliateRecommendations
          title="검증된 공식 제휴 숙소 & 패스 예매처"
          description="세시간전 공식 어필리에이트 파트너십을 통해 신뢰할 수 있는 아고다·클룩 직결 예약처입니다."
          items={[
            { id: 'shibuya-sky-ticket', type: 'ticket', highlightReason: '도쿄 일몰 명소 실시간 예약' },
            { id: 'usj-one-day-studio-pass', type: 'ticket', highlightReason: '오사카 유니버설 1일 스튜디오 패스' },
            { id: 'osaka-amazing-pass', type: 'ticket', highlightReason: '오사카 전철 및 40곳 무료입장' },
            { id: 'hotel-hankyu-respire-osaka', type: 'hotel', highlightReason: '우메다역 직결 인기 숙소' },
            { id: 'hotel-gracery-shinjuku', type: 'hotel', highlightReason: '신주쿠 랜드마크 호텔' },
            { id: 'fukuoka-tourist-city-pass', type: 'ticket', highlightReason: '후쿠오카 시티패스' },
          ]}
        />
      </section>

      <section className="content-section no-deal-section">
        <span>할인이 없을 때</span>
        <div><h2>억지 쿠폰 대신 일반 예매와 무료 대안을 안내합니다</h2><p>할인이 만료됐거나 내 조건에 맞지 않으면 일반 예매, 일정 변경, 무료 전망대·공원 같은 대안을 함께 확인하세요.</p></div>
        <Link href="/#landmarks">랜드마크별 보기 <ArrowRight size={16} /></Link>
      </section>
      </div>
    </PageShell>
  );
}
