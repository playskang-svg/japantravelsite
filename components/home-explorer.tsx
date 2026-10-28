'use client';

import { ArrowRight, Clock3, MapPin, Search, TicketPercent } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { PhotoHero } from '@/components/booking/photo-hero';
import { heroCopy } from '@/lib/booking-copy';
import { cities, guides, landmarks } from '@/lib/travel-data';

const homeHeroImage = { src: '/images/hero/home-hero.jpg', alt: '밤에 조명이 켜진 도쿄 아사쿠사 센소지 본당과 짙은 남색 밤하늘' };

const quickTopics = [
  {
    eyebrow: '오사카 · 심야 도착',
    title: '간사이공항 밤 11시 도착, 난바까지 갈 수 있을까?',
    detail: '막차 확인 · 대체 교통 · 예상 비용',
    href: '/guide/kix-late-arrival',
    icon: Clock3,
  },
  {
    eyebrow: '도쿄 · 랜드마크',
    title: '시부야 스카이, 어떤 표를 언제 예약해야 할까?',
    detail: '시간대 선택 · 취소 조건 · 공식 웹 예매',
    href: '/landmark/shibuya-sky',
    icon: TicketPercent,
  },
  {
    eyebrow: '후쿠오카 · 부모님 동반',
    title: '2박 3일이면 숙소는 하카타와 텐진 중 어디가 편할까?',
    detail: '공항 이동 · 걷는 거리 · 일정 동선',
    href: '/city/fukuoka',
    icon: MapPin,
  },
];

type Result = { type: string; title: string; description: string; href: string };

export function HomeExplorer({ afterHero }: { afterHero?: React.ReactNode } = {}) {
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState('');

  const results = useMemo<Result[]>(() => {
    const keyword = submitted.trim().toLowerCase();
    if (!keyword) return [];
    const pool: Result[] = [
      ...cities.map((item) => ({ type: '도시', title: item.name, description: item.intro, href: `/city/${item.slug}` })),
      ...landmarks.map((item) => ({ type: '랜드마크', title: item.name, description: item.summary, href: `/landmark/${item.slug}` })),
      ...guides.map((item) => ({ type: item.category, title: item.title, description: item.summary, href: `/guide/${item.slug}` })),
      ...cities.flatMap((city) => city.hotels.map((item) => ({
        type: `${city.name} 호텔`,
        title: item.name,
        description: `${item.area} · ${item.fit}`,
        href: `/city/${city.slug}#hotels`,
      }))),
      ...cities.flatMap((city) => city.tickets.map((item) => ({
        type: `${city.name} 입장권`,
        title: item.name,
        description: `${item.category} · ${item.fit}`,
        href: `/city/${city.slug}#tickets`,
      }))),
    ];
    const tokens = keyword.split(/\s+/);
    return pool.filter((item) => tokens.some((token) => `${item.title} ${item.description} ${item.type}`.toLowerCase().includes(token)));
  }, [submitted]);

  function submit(value?: string) {
    const next = value ?? query;
    setQuery(next);
    setSubmitted(next);
    window.setTimeout(() => document.getElementById('search-results')?.scrollIntoView({ behavior: 'smooth' }), 0);
  }

  return (
    <>
      <PhotoHero
        size="home"
        image={homeHeroImage}
        focus="50% 30%"
        kicker={heroCopy.home.kicker}
        title={<>일본여행 준비물 체크리스트 2026<br />도시·관광지별 필요한 모든 것</>}
        deck={heroCopy.home.deck}
        lead={heroCopy.home.lead}
      >
        <div className="bk-hero-actions">
          <Link className="bk-btn bk-btn--dark" href={heroCopy.home.buttons[0].href} data-placement="home-hero">
            <span className="bk-btn__label">{heroCopy.home.buttons[0].label}</span>
            <ArrowRight className="bk-btn__arrow" size={16} aria-hidden="true" />
          </Link>
          <Link className="bk-btn bk-btn--outline-dark" href={heroCopy.home.buttons[1].href} data-placement="home-hero">
            <span className="bk-btn__label">{heroCopy.home.buttons[1].label}</span>
            <ArrowRight className="bk-btn__arrow" size={16} aria-hidden="true" />
          </Link>
        </div>
        <Link className="bk-hero-link" href={heroCopy.home.textLink.href} data-placement="home-hero">{heroCopy.home.textLink.label}</Link>
      </PhotoHero>

      {afterHero}

      <div className="content-section" id="search" style={{ paddingTop: 16, paddingBottom: 0 }}>
        <form className="search-panel" onSubmit={(event) => { event.preventDefault(); submit(); }}>
          <label htmlFor="travel-search">도시·랜드마크·상황으로 검색</label>
          <div className="search-field">
            <Search aria-hidden="true" size={21} />
            <input
              id="travel-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="예: 오사카 부모님 3박4일 숙소 위치"
            />
            <button type="submit">찾기</button>
          </div>
          <div className="search-examples" aria-label="검색 예시">
            <span>빠른 검색</span>
            {['도쿄 첫 여행', 'USJ 할인', '후쿠오카 부모님'].map((item) => (
              <button type="button" key={item} onClick={() => submit(item)}>{item}</button>
            ))}
          </div>
        </form>
      </div>

      {submitted && (
        <section className="search-results content-section" id="search-results" aria-live="polite" data-booking-cta-anchor="">
          <div className="section-heading compact-heading">
            <div>
              <p className="kicker">검색 결과</p>
              <h2>“{submitted}”에 맞는 정보</h2>
            </div>
            <span className="result-count">{results.length}건</span>
          </div>
          {results.length > 0 ? (
            <div className="result-list">
              {results.map((result) => (
                <a href={result.href} className="result-row" key={result.href}>
                  <span>{result.type}</span>
                  <div><strong>{result.title}</strong><p>{result.description}</p></div>
                  <ArrowRight size={18} />
                </a>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <strong>아직 정확히 맞는 글이 없습니다.</strong>
              <p>도시 이름과 상황을 줄여 다시 검색해 보세요. 예: “오사카 심야”, “후쿠오카 부모님”</p>
            </div>
          )}
        </section>
      )}

      <section className="content-section">
        <div className="section-heading">
          <div><p className="kicker">지금 많이 찾는 구체적인 고민</p><h2>여행자의 상황부터 좁혀보세요</h2></div>
          <a href="#cities">도시별로 보기 <ArrowRight size={17} /></a>
        </div>
        <div className="topic-grid">
          {quickTopics.map(({ eyebrow, title, detail, href, icon: Icon }) => (
            <article className="topic-card" key={title}>
              <div className="topic-icon"><Icon size={20} /></div>
              <p>{eyebrow}</p>
              <h3>{title}</h3>
              <span>{detail}</span>
              <a href={href}>확인하기 <ArrowRight size={16} /></a>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
