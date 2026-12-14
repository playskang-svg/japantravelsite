import { cities, guides, landmarks } from '@/lib/travel-data';

/**
 * sitemap.xml 을 콘텐츠 데이터에서 직접 만든다.
 * 글을 추가하면 자동으로 반영되므로 public/sitemap.xml 을 손으로 고치지 않는다.
 */

export const dynamic = 'force-static';

type Entry = { path: string; lastmod: string; changefreq: string; priority: string };

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://japan.noluga.com').replace(/\/$/, '');

const FALLBACK_DATE = '2026-09-01';
const TRUST_PAGE_DATE = '2026-12-14';
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function toDate(...candidates: (string | undefined)[]): string {
  for (const candidate of candidates) {
    if (candidate && DATE_PATTERN.test(candidate)) return candidate;
  }
  return FALLBACK_DATE;
}

function latest(dates: string[]): string {
  return dates.reduce((max, date) => (date > max ? date : max), FALLBACK_DATE);
}

function buildEntries(): Entry[] {
  const guideEntries: Entry[] = guides.map((guide) => ({
    path: `/guide/${guide.slug}`,
    lastmod: toDate(guide.updatedAt, guide.publishedAt, guide.source?.checkedAt),
    changefreq: 'monthly',
    priority: '0.7',
  }));

  // 숙소·입장권 비교까지 갖춘 도시만 최상위 우선순위로 올린다. 아직 링크 안내만
  // 있는 도시를 같은 순위로 밀면 색인에서 얇은 페이지로 잡힐 수 있다.
  const cityEntries: Entry[] = cities.map((city) => ({
    path: `/city/${city.slug}`,
    lastmod: toDate(city.sources?.[0]?.checkedAt),
    changefreq: 'weekly',
    priority: city.hotels.length > 0 || city.tickets.length > 0 ? '0.9' : '0.6',
  }));

  const landmarkEntries: Entry[] = landmarks.map((landmark) => ({
    path: `/landmark/${landmark.slug}`,
    lastmod: toDate(landmark.official?.checkedAt),
    changefreq: 'weekly',
    priority: '0.8',
  }));

  const newest = latest(guideEntries.map((entry) => entry.lastmod));

  const staticEntries: Entry[] = [
    { path: '/', lastmod: newest, changefreq: 'daily', priority: '1.0' },
    { path: '/guides', lastmod: newest, changefreq: 'daily', priority: '0.9' },
    { path: '/stay', lastmod: newest, changefreq: 'daily', priority: '0.9' },
    { path: '/hotels', lastmod: newest, changefreq: 'weekly', priority: '0.9' },
    { path: '/tickets', lastmod: newest, changefreq: 'weekly', priority: '0.9' },
    { path: '/essentials', lastmod: newest, changefreq: 'weekly', priority: '0.8' },
    { path: '/deals', lastmod: newest, changefreq: 'weekly', priority: '0.8' },
    { path: '/affiliate-policy', lastmod: FALLBACK_DATE, changefreq: 'yearly', priority: '0.3' },
    // 신뢰·운영 정보_page (2026-12-14 신설). 색인 진입로를 위해 사이트맵에 포함한다.
    { path: '/about', lastmod: TRUST_PAGE_DATE, changefreq: 'yearly', priority: '0.4' },
    { path: '/editorial-policy', lastmod: TRUST_PAGE_DATE, changefreq: 'yearly', priority: '0.4' },
    { path: '/contact', lastmod: TRUST_PAGE_DATE, changefreq: 'yearly', priority: '0.3' },
  ];

  return [...staticEntries, ...cityEntries, ...landmarkEntries, ...guideEntries];
}

function renderSitemap(entries: Entry[]): string {
  const urls = entries
    .map(
      (entry) =>
        `  <url>\n    <loc>${SITE_URL}${entry.path}</loc>\n    <lastmod>${entry.lastmod}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`,
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function GET() {
  return new Response(renderSitemap(buildEntries()), {
    headers: {
      'content-type': 'application/xml; charset=utf-8',
      'cache-control': 'public, max-age=3600',
    },
  });
}
