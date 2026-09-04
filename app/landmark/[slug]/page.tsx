import type { Metadata } from 'next';
import { Accessibility, ArrowRight, BadgeJapaneseYen, Clock3, MapPin, TicketCheck, TriangleAlert } from 'lucide-react';
import { notFound } from 'next/navigation';
import { PageShell } from '@/components/site-shell';
import { SourceLink } from '@/components/source-link';
import { cities, getLandmark, landmarks } from '@/lib/travel-data';

export function generateStaticParams() {
  return landmarks.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const item = getLandmark((await params).slug);
  if (!item) return {};
  return {
    title: `${item.name} 방문 가이드 | 예약·교통·할인`,
    description: item.summary,
    openGraph: { title: `${item.name} 방문 가이드`, description: item.summary, images: [] },
    twitter: { title: `${item.name} 방문 가이드`, description: item.summary, images: [] },
  };
}

export default async function LandmarkPage({ params }: { params: Promise<{ slug: string }> }) {
  const item = getLandmark((await params).slug);
  if (!item) notFound();
  const city = cities.find((cityItem) => cityItem.slug === item.citySlug)!;

  return (
    <PageShell>
      <div className="landmark-page">
      <section className="detail-hero landmark-detail-hero">
        <div>
          <p className="breadcrumb"><a href="/">홈</a> / <a href={`/city/${city.slug}`}>{city.name}</a> / {item.name}</p>
          <p className="kicker">{item.category} · {item.localName}</p>
          <h1>{item.name},<br />갈지부터 결정하세요</h1>
          <p>{item.summary}</p>
        </div>
        <div className="fit-grid">
          <article><span>잘 맞는 여행자</span><p>{item.fit}</p></article>
          <article><span>생략을 고려할 때</span><p>{item.skip}</p></article>
        </div>
      </section>

      <section className="fact-bar">
        <div><MapPin size={19} /><span><strong>찾아가기</strong>{item.access}</span></div>
        <div><Clock3 size={19} /><span><strong>권장 체류</strong>{item.duration}</span></div>
        <div><TicketCheck size={19} /><span><strong>예약</strong>{item.booking}</span></div>
      </section>

      <section className="content-section landmark-body">
        <div className="article-column">
          <section>
            <p className="kicker">운영·입장</p>
            <h2>시간과 예약 조건</h2>
            <div className="info-callout"><Clock3 size={23} /><p>{item.hours}</p></div>
            <p>{item.booking}</p>
          </section>
          <section>
            <p className="kicker">현장에서 당황하지 않게</p>
            <h2>편의시설과 현장 규칙</h2>
            <div className="split-lists">
              <div><h3><Accessibility size={19} /> 편의·접근</h3><ul>{item.facility.map((text) => <li key={text}>{text}</li>)}</ul></div>
              <div><h3><TriangleAlert size={19} /> 주의사항</h3><ul>{item.rules.map((text) => <li key={text}>{text}</li>)}</ul></div>
            </div>
          </section>
          <section>
            <p className="kicker">할인과 예약 비교</p>
            <h2>{item.deal.title}</h2>
            <div className="deal-detail">
              <div className="deal-status"><BadgeJapaneseYen size={22} /><span>{item.deal.status}</span></div>
              <p>{item.deal.summary}</p>
              <dl><dt>조건·주의</dt><dd>{item.deal.conditions}</dd><dt>마지막 확인</dt><dd>{item.deal.source.checkedAt}</dd></dl>
              <SourceLink source={item.deal.source} />
            </div>
          </section>
        </div>
        <aside className="sticky-aside">
          <p className="kicker">방문 전 최종 확인</p>
          <ol>
            <li>당일 운영시간과 휴장</li>
            <li>지정 입장시간과 지각 규정</li>
            <li>날씨에 따른 야외 구역 운영</li>
            <li>수하물·유모차·접근성</li>
            <li>공식가와 제휴가의 동일 조건</li>
          </ol>
          <SourceLink source={item.official} />
          <a className="secondary-link" href={`/city/${city.slug}`}>{city.name} 전체 가이드 <ArrowRight size={16} /></a>
        </aside>
      </section>
      </div>
    </PageShell>
  );
}
