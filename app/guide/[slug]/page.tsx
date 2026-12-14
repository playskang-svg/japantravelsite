import { Fragment } from 'react';
import type { Metadata } from 'next';
import { ArrowRight, Check, CircleAlert, ShieldAlert, TriangleAlert } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CoupangProductRecommendations } from '@/components/coupang-product-recommendations';
import { AffiliateRecommendations } from '@/components/affiliate-recommendations';
import { AffiliateDisclosure } from '@/components/booking/affiliate-disclosure';
import { CoupangPickCards } from '@/components/coupang-pick-cards';
import { getCoupangPicks } from '@/lib/coupang-picks';
import { TravelConnectCard } from '@/components/travelconnect-card';
import { getTravelConnectPick } from '@/lib/travelconnect-picks';
import { ShoppingConnectCard } from '@/components/shoppingconnect-card';
import { getShoppingConnectPick } from '@/lib/shoppingconnect-picks';
import { BookingStickyBar } from '@/components/booking/booking-sticky-bar';
import { BookingStrip } from '@/components/booking/booking-strip';
import { guideBarProps, resolveItems } from '@/components/booking/booking-utils';
import { PageShell } from '@/components/site-shell';
import { SourceLink } from '@/components/source-link';
import { getGuideBookingContext } from '@/lib/guide-affiliate-mapping';
import { regionAnchor } from '@/lib/site-nav';
import { cities, getGuide, guides } from '@/lib/travel-data';
import type { GuideButton, GuideImage } from '@/lib/guide-types';

function GuideFigure({ image }: { image: GuideImage }) {
  return (
    <figure className="guide-figure">
      <Image src={image.src} alt={image.alt} width={1200} height={675} sizes="(max-width: 760px) 100vw, 760px" style={{ width: '100%', height: 'auto' }} />
      {image.caption && <figcaption>{image.caption}</figcaption>}
    </figure>
  );
}

function GuideCta({ button }: { button: GuideButton }) {
  return (
    <div className="guide-cta">
      {button.lead && <p>{button.lead}</p>}
      <a href={button.href} target="_blank" rel={button.sponsored ? 'sponsored nofollow noopener' : 'noopener'}>{button.label}</a>
    </div>
  );
}

export function generateStaticParams() {
  return guides.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const item = getGuide((await params).slug);
  if (!item) return {};
  const canonical = `/guide/${item.slug}`;
  return {
    title: `${item.title} | 일본여행 준비의 모든 것`,
    description: item.summary,
    alternates: { canonical },
    openGraph: { type: 'article', title: item.title, description: item.summary, url: canonical, images: ['/og.png'] },
    twitter: { card: 'summary_large_image', title: item.title, description: item.summary, images: ['/og.png'] },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const item = getGuide((await params).slug);
  if (!item) notFound();
  const city = item.citySlug ? cities.find((cityItem) => cityItem.slug === item.citySlug) : undefined;
  const regionName = city?.name ?? item.regionName ?? '일본';
  const sources = [item.source, ...(item.sources ?? [])].filter(
    (entry, index, all) => all.findIndex((candidate) => candidate.url === entry.url) === index,
  );
  const relatedGuides = (item.relatedGuideSlugs ?? []).map((slug) => getGuide(slug)).filter(Boolean);
  const isFilialGuide = item.slug.includes('filial-trip');
  const isFilialPillar = item.slug.startsWith('japan-filial-trip');
  const isEightiesGuide = isFilialGuide && item.slug.includes('80s');
  const filialTheme = item.slug.includes('osaka')
    ? 'osaka'
    : item.slug.includes('tokyo')
      ? 'tokyo'
      : item.slug.includes('kyushu')
        ? 'kyushu'
        : isEightiesGuide
          ? 'pillar-80'
          : 'pillar-70';
  const themeCity = filialTheme === 'osaka'
    ? cities.find((candidate) => candidate.slug === 'osaka')
    : filialTheme === 'tokyo'
      ? cities.find((candidate) => candidate.slug === 'tokyo')
      : cities.find((candidate) => candidate.slug === 'fukuoka');
  const paceNotes = isEightiesGuide
    ? ['하루 한 장소', '숙소 한 곳 연박', '이동마다 앉을 곳 확인']
    : ['하루 핵심 두 곳 이하', '점심 뒤 60~90분 휴식', '숙소 한 곳 연박'];
  const booking = getGuideBookingContext(item);
  const affiliateItems = booking.items;
  // 실제로 렌더되는(링크가 있는) 아이템만 센다. 링크 없는 상품은 CTA 를 숨기므로 고지·목차도 그에 맞춘다.
  const stripResolved = resolveItems(booking.stripItems).slice(0, 2);
  const stripIds = stripResolved.map((entry) => entry.id);
  const hasStrip = stripResolved.length > 0;
  // 도시가 정해지지 않은 글의 공통 예약 카드(fallback)는 본문 주제와 무관하므로 본문 뒤로 내린다(2026-11-13 네이버 노출 하락 대응).
  // 2026-11-14 추가 대응: 도시 지정 글도 예약 카드를 '결정 순서'(본문 핵심) 뒤로 내린다. 답·결정 순서가 먼저 보이고 제휴 링크는 그 다음.
  const stripAfterSteps = Boolean(item.citySlug);
  const hasRecs = resolveItems(affiliateItems).length > 0;
  const hasAffiliate = hasStrip || hasRecs;
  // 쿠팡파트너스(psa1226) 상품 카드: lib/coupang-picks.ts 에 등록된 글만. 본문 중간~결론 앞에 둔다.
  const coupangPicks = getCoupangPicks(item.slug);
  // 네이버 여행 커넥트 패키지 카드: lib/travelconnect-picks.ts 에 등록된 글만. 상단(핵심 답 바로 아래) 1개 + 결론/FAQ 위 버튼 1개, 같은 URL.
  const travelConnect = getTravelConnectPick(item.slug);
  // 네이버 쇼핑 커넥트 eSIM 카드: lib/shoppingconnect-picks.ts 에 등록된 글만. 하단 추천 바로 위 1개.
  const shoppingConnect = getShoppingConnectPick(item.slug);
  const barProps = guideBarProps(booking.stripItems);
  const tocItems = [
    { href: '#answer', label: '핵심 답' },
    ...(item.journeyTree ? [{ href: '#route-tree', label: '지역 여행 트리' }] : []),
    { href: '#steps', label: '결정 순서' },
    ...(item.comparison ? [{ href: '#compare', label: '비교표' }] : []),
    { href: '#check', label: '내 조건 체크' },
    ...(item.mistakes ? [{ href: '#mistakes', label: '흔한 실수' }] : []),
    ...(hasRecs ? [{ href: '#affiliate-picks', label: '예약 마무리' }] : []),
    ...(relatedGuides.length > 0 ? [{ href: '#related-guides', label: '연결해서 볼 글' }] : []),
    ...(item.cautions ? [{ href: '#cautions', label: '여행 유의사항' }] : []),
    ...(item.relatedProduct?.coupangCategory ? [{ href: '#products', label: '준비물 상품' }] : []),
    { href: '#sources', label: '공식 출처' },
    ...(item.faq ? [{ href: '#faq', label: '자주 묻는 질문' }] : []),
  ];
  // 본문 위 칩: 하단 recs 대신 상단 strip 으로 보낸다(SPEC §4-3 #2). 하단 recs 는 목차(aside)에만 남긴다.
  const chipItems = [
    ...tocItems.filter((entry) => entry.href !== '#affiliate-picks').slice(0, 1),
    ...(hasStrip ? [{ href: '#booking-strip', label: '먼저 잡아둘 것' }] : []),
    ...tocItems.filter((entry) => entry.href !== '#affiliate-picks').slice(1),
  ];
  const updatedAt = item.updatedAt ?? item.publishedAt ?? item.source.checkedAt;
  const [updatedYear, updatedMonth] = updatedAt.split('-');
  // 경로의 가운데 칸은 도시가 있으면 도시 페이지로, 없으면 /guides 의 해당 지역 묶음으로 보낸다.
  const trailMiddle = city ? (
    <Link href={`/city/${city.slug}`}>{city.name}</Link>
  ) : item.regionName ? (
    <Link href={`/guides#${regionAnchor(item.regionName)}`}>{item.regionName}</Link>
  ) : (
    regionName
  );
  const breadcrumb = <p className="breadcrumb"><Link href="/">홈</Link> / {trailMiddle} / {item.category}</p>;
  const siteUrl = 'https://japan.noluga.com';
  const canonicalUrl = `${siteUrl}/guide/${item.slug}`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: item.title,
        description: item.summary,
        inLanguage: 'ko-KR',
        mainEntityOfPage: canonicalUrl,
        author: { '@type': 'Organization', name: '일본여행 준비의 모든 것' },
        publisher: { '@type': 'Organization', name: '일본여행 준비의 모든 것', url: `${siteUrl}/` },
        datePublished: item.publishedAt,
        dateModified: item.updatedAt ?? item.publishedAt,
        about: [item.category, item.targetKeyword].filter(Boolean),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '홈', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: '핵심 주제글', item: `${siteUrl}/guides` },
          { '@type': 'ListItem', position: 3, name: item.title, item: canonicalUrl },
        ],
      },
      ...(item.faq ? [{
        '@type': 'FAQPage',
        mainEntity: item.faq.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      }] : []),
    ],
  };

  return (
    <PageShell after={barProps ? <BookingStickyBar {...barProps} /> : null}>
      <article className={`guide-page${isFilialGuide ? ` guide-page--filial guide-page--${filialTheme}` : ''}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replaceAll('<', '\\u003c') }} />
        {isFilialPillar && !isEightiesGuide ? (
          <header className="senior-guide-hero senior-guide-hero--atlas">
            <div className="senior-hero-copy">
              {breadcrumb}
              <p className="kicker">{item.eyebrow}</p>
              <h1>{item.title}</h1>
              {(item.publishedAt || item.updatedAt) && (
                <p className="article-dates">
                  {item.publishedAt && <span>발행 {item.publishedAt}</span>}
                  {item.updatedAt && item.updatedAt !== item.publishedAt && <span>최종 수정 {item.updatedAt}</span>}
                </p>
              )}
              <p className="senior-hero-summary">{item.summary}</p>
              <div className="senior-pace-notes">{paceNotes.map((note, index) => <span key={note}><b>0{index + 1}</b>{note}</span>)}</div>
            </div>
            <div className="senior-city-collage" aria-label="오사카, 도쿄, 규슈 여행 이미지">
              {cities.slice(0, 3).map((candidate, index) => (
                <figure key={candidate.slug}>
                  <Image src={candidate.image.src} alt={candidate.image.alt} fill sizes="(max-width: 700px) 34vw, 18vw" preload={index === 0} loading={index === 0 ? 'eager' : 'lazy'} />
                  <figcaption><span>0{index + 1}</span>{candidate.name}</figcaption>
                </figure>
              ))}
            </div>
          </header>
        ) : isFilialPillar ? (
          <header className="senior-guide-hero senior-guide-hero--care">
            <div className="care-age-mark" aria-hidden="true"><strong>80</strong><span>SLOW JOURNEY</span></div>
            <div className="senior-hero-copy">
              {breadcrumb}
              <p className="kicker">{item.eyebrow}</p>
              <h1>{item.title}</h1>
              {(item.publishedAt || item.updatedAt) && (
                <p className="article-dates">
                  {item.publishedAt && <span>발행 {item.publishedAt}</span>}
                  {item.updatedAt && item.updatedAt !== item.publishedAt && <span>최종 수정 {item.updatedAt}</span>}
                </p>
              )}
              <p className="senior-hero-summary">{item.summary}</p>
              <div className="senior-pace-notes">{paceNotes.map((note) => <span key={note}><Check size={15} />{note}</span>)}</div>
            </div>
            <figure className="care-hero-visual">
              <Image src="/images/cities/fukuoka-editorial.jpg" alt="여유로운 부모님 여행을 계획하기 좋은 규슈 후쿠오카 해안 풍경" fill preload loading="eager" sizes="(max-width: 760px) 100vw, 34vw" />
              <figcaption>관광지 수보다 돌아오기 쉬운 동선을 먼저 봅니다</figcaption>
            </figure>
          </header>
        ) : isFilialGuide && themeCity ? (
          <header className={`destination-guide-hero destination-guide-hero--${filialTheme}`}>
            {filialTheme === 'tokyo' && (
              <figure><Image src={themeCity.image.src} alt={themeCity.image.alt} fill preload loading="eager" sizes="(max-width: 760px) 100vw, 45vw" /></figure>
            )}
            <div className="destination-hero-copy">
              <p className="breadcrumb"><Link href="/">홈</Link> / <Link href={`/city/${themeCity.slug}`}>{themeCity.name}</Link> / {item.category}</p>
              <span className="destination-wordmark" aria-hidden="true">{filialTheme === 'kyushu' ? '九州' : themeCity.localName}</span>
              <p className="kicker">{item.eyebrow}</p>
              <h1>{item.title}</h1>
              {(item.publishedAt || item.updatedAt) && (
                <p className="article-dates">
                  {item.publishedAt && <span>발행 {item.publishedAt}</span>}
                  {item.updatedAt && item.updatedAt !== item.publishedAt && <span>최종 수정 {item.updatedAt}</span>}
                </p>
              )}
              <p>{item.summary}</p>
              <div className="destination-route-notes">{paceNotes.map((note) => <span key={note}>{note}</span>)}</div>
            </div>
            {filialTheme !== 'tokyo' && (
              <figure><Image src={themeCity.image.src} alt={themeCity.image.alt} fill preload loading="eager" sizes="(max-width: 760px) 100vw, 45vw" /></figure>
            )}
          </header>
        ) : (
          <header className="article-hero">
            {breadcrumb}
            <p className="kicker">{item.eyebrow}</p>
            <h1>{item.title}</h1>
            {(item.publishedAt || item.updatedAt) && (
              <p className="article-dates">
                {item.publishedAt && <span>발행 {item.publishedAt}</span>}
                {item.updatedAt && item.updatedAt !== item.publishedAt && <span>최종 수정 {item.updatedAt}</span>}
              </p>
            )}
            <p>{item.summary}</p>
            {item.audience && (
              <div className="article-meta">
                <span>대상 · {item.audience}</span>
              </div>
            )}
          </header>
        )}

        <div className="article-subhead">
          {/* 발행·수정 날짜는 헤더의 article-dates 가 맡고, 여기서는 확인 시점만 배지로 보여준다 */}
          <div className="update-line">
            <span className="update-badge">{updatedYear}년 {Number(updatedMonth)}월 기준 확인 완료</span>
          </div>
          <nav className="topic-chips" aria-label="이 글에서 확인할 것">
            {chipItems.map((entry) => (
              <a key={entry.href} href={entry.href}>{entry.label}</a>
            ))}
          </nav>
        </div>

        {(hasAffiliate || item.relatedProduct?.coupangCategory || coupangPicks || travelConnect || shoppingConnect) && (
          <div style={{ width: 'min(950px, calc(100% - 28px))', margin: '0 auto' }}>
            <AffiliateDisclosure scope="guide" coupang={Boolean(item.relatedProduct?.coupangCategory) || Boolean(coupangPicks)} affiliate={hasAffiliate} travelconnect={Boolean(travelConnect)} shoppingconnect={Boolean(shoppingConnect)} />
          </div>
        )}

        {item.notice && (
          <aside className="affiliate-page-notice" aria-label="쿠팡파트너스 수익 고지">
            <strong>광고 고지</strong>
            <span>{item.notice}</span>
          </aside>
        )}

        <div className="article-layout content-section">
          <div className="article-column">
            <section className="direct-answer" id="answer">
              <span>먼저 답부터</span>
              <p>{item.answer}</p>
            </section>

            {item.heroImage && <GuideFigure image={item.heroImage} />}
            {item.buttons?.map((button) => <GuideCta key={button.href} button={button} />)}
            {travelConnect && <TravelConnectCard pick={travelConnect} variant="top" />}


            {isEightiesGuide && item.cautions && (
              <section className="senior-caution-section senior-caution-section--early" id="cautions">
                <p className="kicker">일정보다 먼저 확인</p>
                <h2>부모님 여행 유의사항</h2>
                <div className="senior-caution-grid">
                  {item.cautions.map((caution) => (
                    <article key={caution.title}><ShieldAlert size={20} /><div><h3>{caution.title}</h3><p>{caution.body}</p></div></article>
                  ))}
                </div>
              </section>
            )}

            {item.journeyTree && (
              <section className="journey-tree-section" id="route-tree">
                <p className="kicker">지역을 눌러 세부 동선 보기</p>
                <h2>오사카·도쿄·규슈 여행 트리</h2>
                <p className="journey-tree-intro">도시 이름을 누르면 관련 지역이 펼쳐집니다. 상위 글에서 조건을 비교한 뒤, 지역별 글의 해당 지점으로 바로 이동할 수 있습니다.</p>
                <div className="journey-tree">
                  {item.journeyTree.map((branch, index) => (
                    <details key={branch.label} open={index === 0}>
                      <summary>
                        <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                        <div><strong>{branch.label}</strong><small>{branch.summary}</small></div>
                      </summary>
                      <div className="journey-tree-branch">
                        <Link className="journey-tree-main" href={branch.href}>{branch.label} 전체 일정 읽기 <ArrowRight size={16} /></Link>
                        <ul>
                          {branch.children.map((child) => (
                            <li key={child.href}>
                              <Link href={child.href}><span>{child.label}</span><small>{child.note}</small></Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <section id="steps">
              <p className="kicker">결정 순서</p>
              <h2>이 순서로 확인하세요</h2>
              <div className="step-list">
                {item.steps.map((step, index) => (
                  <article key={step.title}><span>{String(index + 1).padStart(2, '0')}</span><div><h3>{step.title}</h3><p>{step.body}</p></div></article>
                ))}
              </div>
            </section>

            {stripAfterSteps && <BookingStrip id="booking-strip" items={booking.stripItems} heading={booking.stripHeading} placement="guide-strip" />}

            {item.comparison && (
              <section id="compare">
                <p className="kicker">한눈에 비교</p>
                <h2>{item.comparison.caption}</h2>
                <div className="guide-table-wrap">
                  <table className="guide-table">
                    <thead><tr>{item.comparison.headers.map((header) => <th key={header}>{header}</th>)}</tr></thead>
                    <tbody>{item.comparison.rows.map((row) => <tr key={row.join('-')}>{row.map((cell, index) => <td key={`${row[0]}-${index}`}>{cell}</td>)}</tr>)}</tbody>
                  </table>
                </div>
              </section>
            )}

            <section id="check">
              <p className="kicker">출발 전 체크</p>
              <h2>내 조건에 대입할 항목</h2>
              <ul className="check-grid">{item.checklist.map((text) => <li key={text}><Check size={17} />{text}</li>)}</ul>
            </section>

            {item.sections?.map((section, index) => (
              <Fragment key={section.title}>
                <section className="guide-detail-section" id={section.id ?? `detail-${index + 1}`}>
                  <p className="kicker">실전 판단 {String(index + 1).padStart(2, '0')}</p>
                  <h2>{section.title}</h2>
                  {section.image && <GuideFigure image={section.image} />}
                  {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {section.table && (
                    <div className="guide-table-wrap">
                      <table className="guide-table">
                        {section.table.caption && <caption>{section.table.caption}</caption>}
                        <thead><tr>{section.table.headers.map((header) => <th key={header}>{header}</th>)}</tr></thead>
                        <tbody>{section.table.rows.map((row) => <tr key={row.join('-')}>{row.map((cell, cellIndex) => <td key={`${row[0]}-${cellIndex}`}>{cell}</td>)}</tr>)}</tbody>
                      </table>
                    </div>
                  )}
                  {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
                  {section.button && <GuideCta button={section.button} />}
                </section>
                {coupangPicks && coupangPicks.afterSection === index && <CoupangPickCards picks={coupangPicks.picks} />}
              </Fragment>
            ))}

            {item.mistakes && (
              <section className="mistake-box" id="mistakes">
                <div><CircleAlert size={23} /><h2>이렇게 결정하면 실패하기 쉽습니다</h2></div>
                <ul>{item.mistakes.map((mistake) => <li key={mistake}>{mistake}</li>)}</ul>
              </section>
            )}

            {travelConnect && <TravelConnectCard pick={travelConnect} variant="bottom" />}

            {shoppingConnect && <ShoppingConnectCard pick={shoppingConnect} />}

            {hasRecs && (
              // 공통 제휴 블록 축소(2026-12-14): 카드·링크는 그대로 두고, 모든 글에 같은 문장으로 반복되던
              // '먼저 잡아두는 이유' 일반 문단은 글 하단에서는 빼서 본문 비중을 높인다.
              <AffiliateRecommendations items={affiliateItems} placement="guide-recs" max={4} excludeIds={stripIds} showWhy={false} />
            )}

            {!stripAfterSteps && <BookingStrip id="booking-strip" items={booking.stripItems} heading={booking.stripHeading} placement="guide-strip" />}

            {relatedGuides.length > 0 && (
              <section className="related-guide-section" id="related-guides">
                <p className="kicker">다음 판단으로 이어가기</p>
                <h2>함께 보면 일정이 연결되는 글</h2>
                <div className="related-guide-web">
                  {relatedGuides.map((guide) => guide && (
                    <Link href={`/guide/${guide.slug}`} key={guide.slug}>
                      <span>{guide.category}</span>
                      <strong>{guide.title}</strong>
                      <small>{guide.summary}</small>
                      <ArrowRight size={16} />
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {!isEightiesGuide && item.cautions && (
              <section className="senior-caution-section" id="cautions">
                <p className="kicker">출발 전에 꼭 확인</p>
                <h2>부모님 여행 유의사항</h2>
                <div className="senior-caution-grid">
                  {item.cautions.map((caution) => (
                    <article key={caution.title}><ShieldAlert size={20} /><div><h3>{caution.title}</h3><p>{caution.body}</p></div></article>
                  ))}
                </div>
              </section>
            )}

            {item.relatedProduct?.coupangCategory && (
              <div id="products">
                <CoupangProductRecommendations initialCategory={item.relatedProduct.coupangCategory} />
              </div>
            )}

            <section id="sources">
              <div className="warning-box">
                <TriangleAlert size={22} />
                <p>시간표·가격·입장·반입 규정은 바뀔 수 있습니다. 여행 날짜의 최신 조건을 아래 공식 페이지에서 다시 확인하세요.</p>
              </div>
              <p className="guide-editorial-note">
                이 글은 <Link href="/editorial-policy">편집 원칙</Link>에 따라 출처를 확인해 썼습니다. 확인일 이후 조건이 바뀌었거나 틀린 내용이 있으면 <Link href="/contact">문의하기</Link>로 알려 주세요.
              </p>
              <div className="guide-sources">
                {sources.map((entry) => <SourceLink key={entry.url} source={entry} />)}
              </div>
            </section>

            {item.faq && (
              <section id="faq">
                <p className="kicker">자주 묻는 질문</p>
                <h2>마지막으로 많이 묻는 질문</h2>
                <div className="guide-faq">
                  {item.faq.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}
                </div>
              </section>
            )}
          </div>

          <aside className="article-toc">
            <strong>이 글에서 확인할 것</strong>
            {tocItems.map((entry) => (
              <a key={entry.href} href={entry.href}>{entry.label}</a>
            ))}
            {city && <Link href={`/city/${city.slug}`}>{city.name} 전체 가이드</Link>}
            <Link href="/guides">핵심 주제글 전체</Link>
            {/* 목차 옆 예약 카드는 본문 예약 카드와 같은 상품을 한 번 더 보여줘 제휴 링크만 늘렸다(2026-11-14 제거, 네이버 노출 하락 대응). */}
          </aside>
        </div>
      </article>
    </PageShell>
  );
}
