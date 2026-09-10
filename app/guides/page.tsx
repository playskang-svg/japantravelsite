import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { PageShell } from '@/components/site-shell';
import { cities, guides } from '@/lib/travel-data';

export const metadata: Metadata = {
  title: '일본여행 핵심 여행 주제글 | 일본여행 준비의 모든 것',
  description: '보조배터리, eSIM, 숙소 위치, 입장권처럼 일본여행 출발 전 실제로 결정해야 하는 구체적인 질문을 모았습니다.',
  alternates: { canonical: '/guides' },
};

const prioritySlugs = new Set([
  'japan-powerbank-two-carry-on', 'japan-powerbank-10000-vs-20000', 'japan-esim-3n4d-data',
  'iphone-japan-esim-setup', 'osaka-namba-vs-umeda-hotel', 'fukuoka-hakata-vs-tenjin-hotel',
  'usj-studio-pass-vs-express', 'shibuya-sky-official-vs-klook', 'sapporo-station-odori-susukino-hotel',
  'takamatsu-station-kawaramachi-port-hotel', 'matsuyama-dogo-vs-city-hotel',
  'kumamoto-rental-car-hotel-parking', 'nagasaki-station-shinchi-hotel',
  'japan-last-minute-flight-deal', 'japan-flight-booking-timing',
  'gimhae-japan-flight', 'daegu-japan-flight', 'incheon-japan-flight-terminal',
]);

const filialSlugs = [
  'japan-filial-trip-70s', 'japan-filial-trip-80s',
  '70s-filial-trip-osaka', '70s-filial-trip-tokyo', '70s-filial-trip-kyushu-onsen',
  '80s-filial-trip-osaka', '80s-filial-trip-tokyo', '80s-filial-trip-kyushu-onsen',
];

const filialClusters = [
  {
    pillarSlug: 'japan-filial-trip-70s',
    label: '70대 비교 가이드 전체 읽기',
    children: [
      { name: '오사카 편', slug: '70s-filial-trip-osaka' },
      { name: '도쿄 편', slug: '70s-filial-trip-tokyo' },
      { name: '규슈 온천 편', slug: '70s-filial-trip-kyushu-onsen' },
    ],
  },
  {
    pillarSlug: 'japan-filial-trip-80s',
    label: '80대 비교 가이드 전체 읽기',
    children: [
      { name: '오사카 편', slug: '80s-filial-trip-osaka' },
      { name: '도쿄 편', slug: '80s-filial-trip-tokyo' },
      { name: '규슈 온천 편', slug: '80s-filial-trip-kyushu-onsen' },
    ],
  },
];

export default function GuidesPage() {
  const items = guides.filter((guide) => prioritySlugs.has(guide.slug));
  const filialItems = filialSlugs.map((slug) => guides.find((guide) => guide.slug === slug)!).filter(Boolean);
  return (
    <PageShell>
      <section className="guides-page">
        <header className="listing-hero">
          <p className="breadcrumb"><Link href="/">홈</Link> / 핵심 주제글</p>
          <p className="kicker">질문이 구체적일수록 답도 구체적으로</p>
          <h1>일본여행 핵심 여행 주제글</h1>
          <p>누구나 읽는 도시 소개보다 “3박4일 eSIM 몇 GB?”, “난바와 우메다 중 어디?”, “USJ 입장권과 익스프레스 차이?”처럼 결제와 출발 직전의 질문에 답합니다.</p>
        </header>

        <section className="content-section filial-cluster" id="filial-travel">
          <div className="section-heading">
            <div><p className="kicker">부모님 조건부터 고르는 여행</p><h2>70대·80대 부모님 일본여행</h2></div>
            <p className="section-note">두 필러 글에서 도시를 비교한 뒤 오사카·도쿄·규슈의 세부 동선으로 이어집니다.</p>
          </div>
          <div className="filial-pillar-grid">
            {filialClusters.map((cluster) => {
              const guide = guides.find((g) => g.slug === cluster.pillarSlug);
              if (!guide) return null;
              return (
                <article key={guide.slug} className="filial-pillar-card">
                  <Link href={`/guide/${guide.slug}`} className="filial-pillar-main-link" aria-label={guide.title} />
                  <span>{guide.eyebrow}</span>
                  <h2><Link href={`/guide/${guide.slug}`}>{guide.title}</Link></h2>
                  <p>{guide.summary}</p>
                  <div className="filial-card-footer">
                    <span className="card-link">{cluster.label} <ArrowRight size={16} /></span>
                    <div className="filial-sub-chips">
                      <span className="sub-chips-label">도시별 세부 동선:</span>
                      {cluster.children.map((child) => (
                        <Link key={child.slug} href={`/guide/${child.slug}`} className="filial-sub-chip">
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="filial-child-grid">
            {filialItems.slice(2).map((guide) => (
              <Link href={`/guide/${guide.slug}`} key={guide.slug}>
                <span>{guide.category}</span>
                <strong>{guide.title}</strong>
                <ArrowRight size={15} />
              </Link>
            ))}
          </div>
        </section>

        <div className="content-section guide-topic-grid" id="departure-decisions">
          {items.map((guide) => {
            const city = guide.citySlug ? cities.find((candidate) => candidate.slug === guide.citySlug) : undefined;
            return (
              <article key={guide.slug} className="guide-topic-card">
                <Link href={`/guide/${guide.slug}`} className="guide-card-overlay-link" aria-label={guide.title} />
                <div><span>{guide.category}</span><small>{city?.name ?? guide.regionName ?? '일본'}</small></div>
                <h2><Link href={`/guide/${guide.slug}`}>{guide.title}</Link></h2>
                <p>{guide.summary}</p>
                {guide.audience && <strong>이런 독자에게 · {guide.audience}</strong>}
                <span className="card-link">비교 기준과 체크리스트 보기 <ArrowRight size={16} /></span>
              </article>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
}
