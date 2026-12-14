import { ArrowRight, BadgeCheck, BadgeJapaneseYen, CheckCircle2, ExternalLink, MapPinned, Route, TicketCheck } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { AffiliateDisclosure } from '@/components/booking/affiliate-disclosure';
import { HotelHub, TicketHub } from '@/components/booking/booking-hub';
import { BookingStickyBar } from '@/components/booking/booking-sticky-bar';
import { WhyBookNow } from '@/components/booking/why-book-now';
import { HomeExplorer } from '@/components/home-explorer';
import { PageShell } from '@/components/site-shell';
import { cities, essentials, landmarks } from '@/lib/travel-data';
import { priorityGuides } from '@/lib/guides-loader';
import { ctaLabels, heroCopy } from '@/lib/booking-copy';
import type { Metadata } from 'next';

// 홈 캐노니컬 누락 보완(2026-11-13). 2026-12-14: 사이트맵과 같은 표기(끝 슬래시)로 맞춰
// Search Console의 "사용자 선언 표준 URL"이 비어 보이지 않게 한다. 기존 metadata는 alternates만 병합한다.
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://japan.noluga.com').replace(/\/$/, '');
// vinext 메타데이터 정규화가 홈 canonical의 끝 슬래시를 지워서, 사이트맵과 같은 표기를
// 그대로 내보내려고 link 태그로 직접 선언한다(React 19가 head로 올린다).
export const metadata: Metadata = {};

// priorityGuides는 order 오름차순 정렬이라 최신 글이 배열 끝에 있다.
const latest = priorityGuides.slice(-8).reverse();

const homeHotelIds = ['hotel-gracery-shinjuku', 'hotel-hankyu-respire-osaka', 'jr-kyushu-hotel-blossom-hakata-chuo', 'hotel-granvia-kyoto'];
const homeTicketIds = ['shibuya-sky-ticket', 'usj-universal-express-pass', 'teamlab-planets-entrance-pass', 'osaka-amazing-pass'];

export default function Home() {
  const stickyBar = (
    <BookingStickyBar
      placement="sticky-home"
      primary={{ href: '/hotels', label: ctaLabels.internal.hotels, name: '도시별 편집부 1순위 숙소', kicker: ctaLabels.barKicker.hotel }}
      secondary={{ href: '/tickets', label: ctaLabels.internal.tickets }}
    />
  );

  return (
    <PageShell after={stickyBar}>
      <link rel="canonical" href={`${siteUrl}/`} />
      <HomeExplorer
        afterHero={
          <div className="content-section" style={{ paddingTop: 16, paddingBottom: 0 }}>
            <AffiliateDisclosure scope="page" />
          </div>
        }
      />

      <section className="answer-strip" aria-label="사이트 정보 원칙">
        <span><CheckCircle2 size={15} /> 공식 출처 확인일 표시</span>
        <span><BadgeJapaneseYen size={15} /> 같은 조건으로 할인 비교</span>
        <span><Route size={15} /> 필요하지 않은 선택지도 설명</span>
        <span><BadgeCheck size={15} /> 제휴로 예약해도 가격 동일</span>
      </section>

      <section className="content-section" id="book-first" data-booking-cta-anchor="" aria-label="지금 예약 가능한 숙소·입장권">
        <HotelHub
          compact
          ids={homeHotelIds}
          placement="home-hotels"
          bandImage="/images/hero/home-hotels.jpg"
          kicker={heroCopy.homeBands.hotels.kicker}
          heading={heroCopy.homeBands.hotels.title}
          moreLabel={heroCopy.homeBands.hotels.more}
          id="book-first-hotels"
        />
        <TicketHub
          compact
          ids={homeTicketIds}
          placement="home-tickets"
          bandImage="/images/hero/home-tickets.jpg"
          kicker={heroCopy.homeBands.tickets.kicker}
          heading={heroCopy.homeBands.tickets.title}
          moreLabel={heroCopy.homeBands.tickets.more}
          id="book-first-tickets"
        />
        <WhyBookNow variant="compact" set="all" />
      </section>

      <section className="content-section city-section" id="cities">
        <div className="section-heading">
          <div><p className="kicker">도시부터 결정하기</p><h2>공항에서 숙소, 하루 동선까지</h2></div>
          <p className="section-note">도시 소개가 아니라 어디에 묵고 어떻게 움직일지 판단하는 정보입니다.</p>
        </div>
        <div className="city-grid">
          {cities.map((city, index) => (
            <a className="city-card" href={`/city/${city.slug}`} key={city.slug} style={{ '--city-accent': city.accent } as React.CSSProperties}>
              <figure className="city-card-visual">
                <Image src={city.image.src} alt={city.image.alt} width={480} height={320} sizes="(max-width: 620px) 112px, (max-width: 900px) 150px, 180px" />
                <figcaption>0{index + 1}</figcaption>
              </figure>
              <div>
                <p>{city.localName}</p>
                <h3>{city.name}</h3>
                <span>{city.label}</span>
              </div>
              <ul>{city.idealFor.slice(0, 3).map((item) => <li key={item}>{item}</li>)}</ul>
              <ArrowRight size={20} />
            </a>
          ))}
        </div>
      </section>

      <section className="dark-section" id="landmarks">
        <div className="content-section">
          <div className="section-heading inverse">
            <div><p className="kicker">랜드마크 방문 전 결정</p><h2>갈지, 언제 갈지, 어떤 표를 살지</h2></div>
            <MapPinned size={34} />
          </div>
          <div className="landmark-grid">
            {landmarks.map((item) => (
              <a className="landmark-card" href={`/landmark/${item.slug}`} key={item.slug}>
                <div className="landmark-label"><span>{item.category}</span><small>{item.localName}</small></div>
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
                <dl>
                  <div><dt>권장 체류</dt><dd>{item.duration}</dd></div>
                  <div><dt>예약 판단</dt><dd>{item.booking}</dd></div>
                </dl>
                <span className="card-link">방문 판단표 보기 <ArrowRight size={16} /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section" id="essentials">
        <div className="section-heading">
          <div><p className="kicker">모든 여행자에게 필요한 기본정보</p><h2>출발 전에 놓치지 말아야 할 것</h2></div>
          <Link href="/essentials">기본정보 전체 보기 <ArrowRight size={17} /></Link>
        </div>
        <div className="essential-grid">
          {essentials.map((item) => (
            <Link href="/essentials" key={item.title} className="essential-card">
              <span>{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="deal-section" id="deals">
        <div className="content-section deal-layout">
          <div className="deal-intro">
            <p className="kicker">할인은 가격보다 조건이 먼저</p>
            <h2>같은 날짜·인원·옵션으로 비교합니다</h2>
            <p>공식 사전예매, 자격 할인, 도시패스, 콤보권, 결제 혜택, 제휴 예약까지 확인하되 수수료와 취소 조건이 다르면 따로 표시합니다.</p>
            <Link className="primary-link" href="/deals">할인 확인법과 현재 정보 보기 <ArrowRight size={17} /></Link>
            <Link className="secondary-link" href="/tickets" style={{ marginLeft: 18 }}>입장권·패스 예매처 보기 <ArrowRight size={17} /></Link>
          </div>
          <div className="deal-list">
            {[landmarks[0].deal, cities[2].deal!, landmarks[1].deal].map((deal) => (
              <article key={deal.title}>
                <div><span>{deal.status}</span><small>확인 {deal.source.checkedAt}</small></div>
                <h3>{deal.title}</h3>
                <p>{deal.summary}</p>
                <a href={deal.source.url} target="_blank" rel="noopener noreferrer">공식 근거 <ExternalLink size={14} /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="editorial-section content-section">
        <Image
          src="/og.png"
          alt="일본 도심과 철도 노선 모티프가 담긴 일본여행 준비의 모든 것 이미지"
          width={1731}
          height={909}
          sizes="(max-width: 760px) calc(100vw - 28px), 52vw"
        />
        <div>
          <p className="kicker">이 사이트의 작성 원칙</p>
          <h2>추천 목록보다 결정 근거를 남깁니다</h2>
          <ul>
            <li><TicketCheck size={18} /> 할인이 없으면 없다고 말하고 일반 예매를 안내합니다.</li>
            <li><MapPinned size={18} /> 랜드마크 주변 동선과 실제 체류시간을 함께 봅니다.</li>
            <li><BadgeJapaneseYen size={18} /> 제휴 상품은 독자 문제를 해결하는 위치에만 연결합니다.</li>
          </ul>
        </div>
      </section>

      <section className="content-section latest-section">
        <div className="section-heading">
          <div><p className="kicker">최근 업데이트</p><h2>새로 올라온 여행 주제</h2></div>
          <Link href="/guides">전체 {priorityGuides.length}편 지역별로 보기 <ArrowRight size={17} /></Link>
        </div>
        <div className="latest-list">
          {latest.map((item) => (
            <a href={`/guide/${item.slug}`} key={item.slug}>
              <div className="latest-list-meta">
                <span>{item.category}</span>
                {item.publishedAt && <time dateTime={item.publishedAt}>{item.publishedAt} 발행</time>}
              </div>
              <strong>{item.title}</strong>
              <ArrowRight size={17} />
            </a>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
