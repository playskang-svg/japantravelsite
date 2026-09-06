import { guides } from '@/lib/travel-data';

export const dynamic = 'force-static';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://japan.noluga.com').replace(/\/$/, '');
const SITE_NAME = '놀러가 일본여행 (japan.noluga.com)';
const SITE_DESCRIPTION = '일본 여행 필수 가이드, 교통패스 비교, 최적 일정 및 현지 팁';

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function cdata(value: string) {
  return value.replace(/]]>/g, ']]]]><![CDATA[>');
}

function publicationDate(value?: string) {
  if (!value) return new Date('2026-09-01T00:00:00+09:00');
  const parsed = new Date(value.length === 10 ? `${value}T00:00:00+09:00` : value);
  return Number.isNaN(parsed.getTime()) ? new Date('2026-09-01T00:00:00+09:00') : parsed;
}

export function GET() {
  const sortedGuides = [...guides].sort((a, b) => {
    const da = publicationDate(a.updatedAt || a.publishedAt).getTime();
    const db = publicationDate(b.updatedAt || b.publishedAt).getTime();
    return db - da;
  });

  const lastBuildDate = sortedGuides[0]
    ? publicationDate(sortedGuides[0].updatedAt || sortedGuides[0].publishedAt)
    : new Date();

  const items = sortedGuides
    .map((guide) => {
      const url = `${SITE_URL}/guide/${guide.slug}`;
      const desc = guide.summary || guide.answer || '';
      const pubDate = publicationDate(guide.publishedAt || guide.updatedAt);
      return `    <item>
      <title>${escapeXml(guide.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <pubDate>${pubDate.toUTCString()}</pubDate>
      <category>${escapeXml(guide.category || '가이드')}</category>
      <description><![CDATA[${cdata(desc)}]]></description>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_NAME)}</title>
    <link>${escapeXml(SITE_URL)}</link>
    <description>${escapeXml(SITE_DESCRIPTION)}</description>
    <language>ko-KR</language>
    <lastBuildDate>${lastBuildDate.toUTCString()}</lastBuildDate>
    <atom:link href="${escapeXml(`${SITE_URL}/rss.xml`)}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'content-type': 'application/rss+xml; charset=utf-8',
      'cache-control': 'public, max-age=3600',
    },
  });
}
