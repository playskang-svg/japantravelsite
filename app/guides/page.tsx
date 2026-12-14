import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { PageShell } from '@/components/site-shell';
import { cities, guides } from '@/lib/travel-data';
import { representativeGuides } from '@/lib/editorial-picks';
import { priorityGuides, seniorFilialGuides } from '@/lib/guides-loader';
import { regionOrder } from '@/lib/site-nav';
import { categoryAnchor, groupByCategory, groupByRegion, NATIONWIDE, regionAnchor, TOPICS, TOPIC_META, topicOfCategory } from '@/lib/taxonomy';
import type { Guide } from '@/lib/guide-types';
import { cardTone } from '@/lib/card-tone';

export const metadata: Metadata = {
  title: '일본여행 핵심 여행 주제글 | 일본여행 준비의 모든 것',
  description: '보조배터리, eSIM, 숙소 위치, 입장권부터 지역별 매너·날씨·준비물까지, 일본여행 출발 전 실제로 결정해야 하는 구체적인 질문을 지역별로 모았습니다.',
  alternates: { canonical: '/guides' },
};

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

/** 지역 섹션과 주제 섹션이 같은 카드를 쓴다. 한쪽만 손대서 모양이 갈리지 않게 한다. */
function GuideCard({ guide, fallbackLabel }: { guide: Guide; fallbackLabel: string }) {
  return (
    <article className="guide-topic-card">
      <Link href={`/guide/${guide.slug}`} className="guide-card-overlay-link" aria-label={guide.title} />
      <div className="card-thumb" data-tone={cardTone(guide.category)}>
        <span>{guide.regionName ?? fallbackLabel}</span>
        <strong>{guide.category}</strong>
        {guide.publishedAt && <small>{guide.publishedAt} 발행</small>}
      </div>
      <h2><Link href={`/guide/${guide.slug}`}>{guide.title}</Link></h2>
      <p>{guide.summary}</p>
      {guide.audience && <strong>이런 독자에게 · {guide.audience}</strong>}
      <span className="card-link">비교 기준과 체크리스트 보기 <ArrowRight size={16} /></span>
    </article>
  );
}

export default function GuidesPage() {
  const filialItems = filialSlugs.map((slug) => guides.find((guide) => guide.slug === slug)!).filter(Boolean);
  const regionGroups = groupByRegion(priorityGuides, regionOrder);
  const categoryGroups = groupByCategory(priorityGuides);
  return (
    <PageShell>
      <section className="guides-page">
        <header className="listing-hero">
          <p className="breadcrumb"><Link href="/">홈</Link> / 핵심 주제글</p>
          <p className="kicker">질문이 구체적일수록 답도 구체적으로</p>
          <h1>일본여행 핵심 여행 주제글</h1>
          <p>누구나 읽는 도시 소개보다 “3박4일 eSIM 몇 GB?”, “난바와 우메다 중 어디?”, “USJ 입장권과 익스프레스 차이?”처럼 결제와 출발 직전의 질문에 답합니다. 지역별 매너·날씨·재해 대비·예약 타이밍까지 주제 가이드 {priorityGuides.length}편을 아래에서 지역별로 모두 볼 수 있습니다. 부모님 여행 {seniorFilialGuides.length}편은 별도 묶음으로 모아 두었습니다.</p>
        </header>

        <section className="content-section guide-lead-section" id="lead-guides">
          <div className="section-heading">
            <div><p className="kicker">처음이라면 이 순서</p><h2>출발 전에 답이 필요한 대표 가이드</h2></div>
            <p className="section-note">준비물·통신·서류·결제·숙소 위치·공항 이동처럼 도시를 가리지 않고 결정이 남는 질문부터 정리했습니다. 아래에서 도시별·주제별 주제 가이드 {priorityGuides.length}편을 볼 수 있습니다.</p>
          </div>
          <div className="simple-card-grid">
            {representativeGuides.map((guide) => (
              <Link href={`/guide/${guide.slug}`} key={guide.slug}>
                <span>{guide.category}</span>
                <h3>{guide.title}</h3>
                <p>{guide.summary}</p>
                <strong>기준과 체크리스트 보기 <ArrowRight size={16} /></strong>
              </Link>
            ))}
          </div>
        </section>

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

        <section className="content-section major-city-nav-section">
          <div className="section-heading">
            <div><p className="kicker">도시부터 정하고 시작하기</p><h2>주요도시 바로가기</h2></div>
            <p className="section-note">각 도시의 숙소·동선·랜드마크 가이드를 한 페이지에서 모아봅니다.</p>
          </div>
          <nav className="region-jump-nav" aria-label="주요도시로 바로가기">
            {cities.map((city) => (
              <Link key={city.slug} href={`/city/${city.slug}`}>{city.name}</Link>
            ))}
          </nav>
        </section>

        <section className="content-section axis-intro-section" id="regions">
          <div className="section-heading">
            <div><p className="kicker">도시별로 보기</p><h2>어느 도시로 가세요?</h2></div>
            <p className="section-note">그 도시에서만 갈리는 입장권·패스·이동과 숙소 기준을 도시별로 모았습니다.</p>
          </div>
          <nav className="region-jump-nav" aria-label="도시로 바로가기">
            {regionGroups.map(({ key, items }) => (
              <a key={key} href={`#${regionAnchor(key)}`}>{key} <em>{items.length}</em></a>
            ))}
          </nav>
        </section>

        {regionGroups.map(({ key, items }) => (
          <div className="content-section region-guide-section" id={regionAnchor(key)} key={key}>
            <div className="section-heading">
              <div><p className="kicker">{items.length}편</p><h2>{key}</h2></div>
            </div>
            <div className="guide-topic-grid">
              {items.map((guide) => (
                <GuideCard guide={guide} fallbackLabel={key} key={guide.slug} />
              ))}
            </div>
          </div>
        ))}

        <section className="content-section axis-intro-section" id="topics">
          <div className="section-heading">
            <div><p className="kicker">주제별로 보기</p><h2>도시를 가리지 않는 준비</h2></div>
            <p className="section-note">항공권·통신·결제·규정처럼 어느 도시로 가든 똑같이 걸리는 것들입니다.</p>
          </div>
          {TOPICS.map((topic) => {
            const groups = categoryGroups.filter(({ key }) => topicOfCategory(key) === topic);
            if (groups.length === 0) return null;
            return (
              <div className="topic-axis-block" key={topic}>
                <h3>{TOPIC_META[topic].label}</h3>
                <p>{TOPIC_META[topic].note}</p>
                <nav className="region-jump-nav" aria-label={`${topic} 갈래로 바로가기`}>
                  {groups.map(({ key, items }) => (
                    <a key={key} href={`#${categoryAnchor(key)}`}>{key} <em>{items.length}</em></a>
                  ))}
                </nav>
              </div>
            );
          })}
        </section>

        {categoryGroups.map(({ key, items }) => (
          <div className="content-section region-guide-section" id={categoryAnchor(key)} key={key}>
            <div className="section-heading">
              <div><p className="kicker">{items.length}편</p><h2>{key}</h2></div>
            </div>
            <div className="guide-topic-grid">
              {items.map((guide) => (
                <GuideCard guide={guide} fallbackLabel={NATIONWIDE} key={guide.slug} />
              ))}
            </div>
          </div>
        ))}
      </section>
    </PageShell>
  );
}
