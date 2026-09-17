import type { Metadata } from 'next';
import { ArrowRight, MapPin, Users } from 'lucide-react';
import Link from 'next/link';
import { PageShell } from '@/components/site-shell';
import { SourceLink } from '@/components/source-link';
import { getCityAreaComparisons, getStaySections } from '@/lib/stay-guides';
import { cities } from '@/lib/travel-data';

export const metadata: Metadata = {
  title: '일본 숙소 고르는 법 | 인원·위치·온천·예산으로 좁히기',
  description:
    '후쿠오카·오사카를 중심으로 일본 숙소를 인원, 위치, 온천, 예산, 역·공항 동선으로 나눠 정리했습니다. 3인 이상 방, 다다미방, 시내 온천처럼 예약 화면에서 막히는 조건부터 답합니다.',
  alternates: { canonical: '/stay' },
};

export default function StayPage() {
  const sections = getStaySections();
  const cityAreaComparisons = getCityAreaComparisons();

  return (
    <PageShell>
      <section className="stay-page">
        <header className="listing-hero">
          <p className="breadcrumb"><Link href="/">홈</Link> / 숙소</p>
          <p className="kicker">예약 버튼 앞에서 막히는 조건들</p>
          <h1>일본 숙소,<br />인원과 동선부터 좁히세요</h1>
          <p>
            숙박 사이트는 남은 방을 보여주지만 &ldquo;우리 인원이 이 방에 들어가는가&rdquo;, &ldquo;이 위치가 우리 일정에 맞는가&rdquo;는
            답해주지 않습니다. 여기서는 조건을 먼저 좁히고 그다음에 예약 화면으로 갑니다.
          </p>
          <nav className="stay-jump" aria-label="숙소 조건별 바로가기">
            <a href="#area-compare">도시로 좁히기</a>
            {sections.map((section) => (
              <a key={section.id} href={`#${section.id}`}>{section.kicker}</a>
            ))}
          </nav>
        </header>

        {cityAreaComparisons.length > 0 && (
          <section className="content-section" id="area-compare">
            <div className="section-heading">
              <div>
                <p className="kicker">도시로 좁히기</p>
                <h2>도시 안에서 어느 지역에 묵을지 바로 비교</h2>
              </div>
              <p className="section-note">지금까지 정리한 {cityAreaComparisons.length}개 도시입니다. 도시가 정해졌다면 먼저 지역부터 좁히세요.</p>
            </div>
            <div className="city-compare-list">
              {cityAreaComparisons.map((city) => (
                <div className="city-compare-block" key={city.name}>
                  <div className="section-heading compact-heading">
                    <h3><MapPin size={17} />{city.name}</h3>
                    <Link href={city.href}>{city.name} 전체 가이드 보기 <ArrowRight size={15} /></Link>
                  </div>
                  <div className="area-table">
                    {city.rows.map((row) => (
                      <article key={row.area}>
                        <h3>{row.area}</h3>
                        <p><strong>{city.headers[1]}</strong>{row.a}</p>
                        <p><strong>{city.headers[2]}</strong>{row.b}</p>
                      </article>
                    ))}
                  </div>
                  <SourceLink source={city.source} />
                </div>
              ))}
            </div>
          </section>
        )}

        {sections.map((section) => (
          <section className="content-section" id={section.id} key={section.id}>
            <div className="section-heading">
              <div>
                <p className="kicker">{section.kicker}</p>
                <h2>{section.label}</h2>
              </div>
              <p className="section-note">{section.note}</p>
            </div>
            <div className="guide-topic-grid">
              {section.guides.map((guide) => {
                const city = guide.citySlug ? cities.find((candidate) => candidate.slug === guide.citySlug) : undefined;
                return (
                  <article key={guide.slug} className="guide-topic-card">
                    <Link href={`/guide/${guide.slug}`} className="guide-card-overlay-link" aria-label={guide.title} />
                    <div>
                      <span>{guide.category}</span>
                      <small>{city?.name ?? guide.regionName ?? '일본'}</small>
                    </div>
                    <h2><Link href={`/guide/${guide.slug}`}>{guide.title}</Link></h2>
                    <p>{guide.summary}</p>
                    {guide.audience && <strong>이런 독자에게 · {guide.audience}</strong>}
                    <span className="card-link">비교 기준과 체크리스트 보기 <ArrowRight size={16} /></span>
                  </article>
                );
              })}
            </div>
          </section>
        ))}

        <section className="content-section stay-closing">
          <div className="stay-closing-card">
            <Users size={22} />
            <div>
              <h2>숙소를 정하기 전에 인원부터 확인하세요</h2>
              <p>
                일본 호텔은 객실 정원이 2인인 경우가 많아, 3인 이상이면 &ldquo;빈 방이 있는데 예약이 안 되는&rdquo; 상황을 먼저 만납니다.
                인원이 셋 이상이라면 다다미방과 커넥팅룸을 함께 볼 수 있는 조건으로 검색 범위를 넓히는 편이 빠릅니다.
              </p>
              <Link href="/guides" className="card-link">
                출발 전 결정해야 할 다른 주제 보기 <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </section>
    </PageShell>
  );
}
