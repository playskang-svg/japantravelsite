import type { Metadata } from 'next';
import { ArrowRight, BadgeJapaneseYen, Check, CircleSlash2, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { PageShell } from '@/components/site-shell';
import { AffiliateDisclosure } from '@/components/booking/affiliate-disclosure';
import { HotelHub, ProviderTrust, TicketHub } from '@/components/booking/booking-hub';
import { BookingStickyBar } from '@/components/booking/booking-sticky-bar';
import { barLinkFromItem, resolveItem } from '@/components/booking/booking-utils';
import { PhotoHero } from '@/components/booking/photo-hero';
import { WhyBookNow } from '@/components/booking/why-book-now';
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

/** 제휴 예매처 대표: 티켓 6(시간대·날짜가 먼저 차는 표 → 패스 → eSIM), 호텔 4(도시별 편집부 1순위) */
const pickTicketIds = [
  'shibuya-sky-ticket',
  'usj-one-day-studio-pass',
  'osaka-amazing-pass',
  'teamlab-planets-entrance-pass',
  'fukuoka-tourist-city-pass',
  'japan-esim-klook',
];
const pickHotelIds = ['hotel-hankyu-respire-osaka', 'hotel-gracery-shinjuku', 'jr-kyushu-hotel-blossom-hakata-chuo', 'hotel-granvia-kyoto'];

function stickyProps() {
  const item = resolveItem({ id: 'shibuya-sky-ticket', type: 'ticket' });
  if (!item) return undefined;
  const primary = barLinkFromItem(item, { ticket: '클룩 시간대 보기' });
  return {
    primary: { ...primary, kicker: '날짜·시간 먼저 잡기', name: 'SHIBUYA SKY 입장권' },
    secondary: { href: '/hotels', label: '호텔 보기' },
    placement: 'sticky-deals',
  };
}

export default function DealsPage() {
  const bar = stickyProps();
  return (
    <PageShell>
      <div className="deals-page">
      <PhotoHero
        size="listing"
        image={{ src: '/images/hero/deals.jpg', alt: '일본 1만 엔 지폐 위에 놓인 100엔·50엔·5엔 등 엔화 동전 클로즈업' }}
        breadcrumb={
          <p className="breadcrumb" style={{ color: 'rgba(255, 253, 248, .82)' }}>
            <Link href="/">홈</Link> / 예약·할인
          </p>
        }
        kicker="싸다는 말보다 비교 조건부터"
        title="일본여행 할인 확인법"
        lead="한쪽은 취소 가능, 다른 쪽은 취소 불가라면 단순 가격순으로 비교하지 않습니다."
      >
        <div className="bk-hero-actions">
          <Link className="bk-btn bk-btn--dark" href="/hotels" data-placement="deals-hero">
            도시별 호텔 가격 보기
          </Link>
          <Link className="bk-btn bk-btn--outline-dark" href="/tickets" data-placement="deals-hero">
            입장권·패스 예매처
          </Link>
        </div>
      </PhotoHero>

      <div className="content-section" style={{ paddingTop: 24, paddingBottom: 0 }}>
        <AffiliateDisclosure />
        <WhyBookNow variant="full" set="all" kicker="할인보다 먼저" heading="할인을 찾기 전에 — 무료취소 요금으로 먼저 잡아두면 가격이 내려도 다시 예약할 수 있습니다" />
      </div>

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
          <div><CircleSlash2 size={18} /><span>근거 없는 “가장 싸다”는 표현은 쓰지 않습니다.</span></div>
        </aside>
      </section>

      <section className="paper-section">
        <div className="content-section">
          <div className="section-heading"><div><p className="kicker">2026년 9월 1일 확인</p><h2>지금 확인된 공식 할인</h2></div><p className="section-note">공식 사이트에서 확인한 할인과 조건입니다. 확인일 이후 바뀔 수 있으니 예약 전 공식 근거를 다시 확인하세요.</p></div>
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

      <section className="content-section" id="deal-picks" data-booking-cta-anchor aria-labelledby="deal-picks-title">
        <div className="section-heading">
          <div>
            <p className="kicker">제휴 예매처 · 가격은 실시간 확인</p>
            <h2 id="deal-picks-title">지금 가격부터 잡아둘 것</h2>
          </div>
          <p className="section-note">이 페이지에는 가격을 적지 않습니다. 버튼을 누르면 판매처의 실시간 가격과 취소 조건이 열립니다.</p>
        </div>
        <TicketHub compact columns={3} ids={pickTicketIds} placement="deals-picks" kicker="시간대·날짜가 먼저 차는 표" heading="입장권·패스" id="deal-picks-tickets" />
        <HotelHub compact columns={4} ids={pickHotelIds} placement="deals-picks" kicker="무료취소 요금으로 먼저" heading="도시별 편집부 1순위 숙소" id="deal-picks-hotels" />
        <ProviderTrust />
      </section>

      <section className="content-section no-deal-section">
        <span>할인이 없을 때</span>
        <div><h2>억지 쿠폰 대신 일반 예매와 무료 대안을 안내합니다</h2><p>할인이 만료됐거나 내 조건에 맞지 않으면 일반 예매, 일정 변경, 무료 전망대·공원 같은 대안을 함께 확인하세요.</p></div>
        <Link href="/#landmarks">랜드마크별 보기 <ArrowRight size={16} /></Link>
      </section>
      </div>
      {bar ? <BookingStickyBar {...bar} /> : null}
    </PageShell>
  );
}
