import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/site-shell';
import { cities, guides, landmarks } from '@/lib/travel-data';
import { baseGuides, priorityGuides, seniorFilialGuides } from '@/lib/guides-loader';

export const metadata: Metadata = {
  title: '사이트 소개 | 일본여행 준비의 모든 것',
  description:
    '일본여행 준비의 모든 것(japan.noluga.com)이 무엇을 다루고, 어떤 자료를 근거로 글을 쓰며, 무엇을 하지 않는지 안내합니다.',
  alternates: { canonical: '/about' },
  openGraph: { title: '사이트 소개', description: '무엇을 다루고 무엇을 하지 않는지 안내합니다.', images: [] },
  twitter: { title: '사이트 소개', description: '무엇을 다루고 무엇을 하지 않는지 안내합니다.', images: [] },
};

const sections = [
  {
    title: '다루는 범위',
    body: `도쿄·오사카·후쿠오카·교토·삿포로·나고야·오키나와·히로시마 ${cities.length}개 도시의 숙소 위치·공항 이동·입장권, 그리고 도시를 가리지 않는 통신·결제·준비물을 다룹니다. 지금 공개된 전체 가이드는 ${guides.length}편으로, 주제 가이드 ${priorityGuides.length}편과 부모님 여행 ${seniorFilialGuides.length}편, 기본 안내 ${baseGuides.length}편을 합친 수입니다. 도시 허브 ${cities.length}곳과 랜드마크 ${landmarks.length}곳에서 관련 글을 모아 봅니다.`,
  },
  {
    title: '답하는 질문',
    body: '여행지 소개가 아니라 출발 전에 결정이 남는 질문입니다. "3박4일이면 eSIM 몇 GB를 사야 하나", "난바와 우메다 중 어디에 묵나", "이 입장권을 공식에서 사야 하나, 예약대행에서 사야 하나"처럼 결제나 예약 직전에 막히는 지점을 정리합니다.',
  },
  {
    title: '확인 근거',
    body: '정부·지자체·공공기관, 철도·항공사, 시설·예약처의 공식 페이지를 먼저 확인하고, 글마다 출처와 확인일을 남깁니다. 확인되지 않은 가격·시간표는 숫자로 쓰지 않습니다. 자세한 기준은 편집 원칙에 있습니다.',
    links: [{ href: '/editorial-policy', label: '편집 원칙 보기' }],
  },
  {
    title: '운영 주체',
    body: '국내 여행 가이드 놀러가(noluga.com)가 함께 운영하는 일본 여행 사이트입니다. 놀러가 소개 페이지에도 "함께 운영하는 사이트 — 일본 여행 놀러가"로 안내돼 있습니다. 사이트 운영과 정정 창구는 아래 문의처 하나로 받습니다.',
    links: [{ href: 'https://noluga.com/about', label: '놀러가 소개' }],
  },
  {
    title: '하지 않는 것',
    body: '직접 가보지 않은 곳을 다녀온 것처럼 쓰지 않습니다. 전문가 자격·경력·수상, 방문 후기, 평점, 후기 수, 순위를 만들어 내지 않습니다. 독자가 쓴 후기를 대신 지어내는 기능도 두지 않습니다.',
  },
  {
    title: '수익 구조',
    body: '숙소·입장권·eSIM·여행용품 일부는 제휴 링크로 연결되며, 예약·구매가 이뤄지면 일정액의 수수료를 받습니다. 제휴 여부는 글의 순서나 추천 기준에 반영하지 않고, 제휴 링크가 있는 글에는 본문 앞에 고지를 표시합니다.',
    links: [{ href: '/affiliate-policy', label: '광고·제휴 운영 원칙' }],
  },
];

export default function AboutPage() {
  return (
    <PageShell>
      <div className="policy-page">
        <section className="listing-hero policy-hero">
          <p className="kicker">사이트 소개</p>
          <h1>일본여행 준비의<br />모든 것</h1>
          <p>
            일본여행 준비의 모든 것(japan.noluga.com)은 일본 도시 여행에서 출발 전에 결정해야 할 것들을 정리하는 정보
            사이트입니다. 여행지 자랑이 아니라, 예약과 결제 직전에 확인해야 하는 조건을 기준으로 씁니다.
          </p>
        </section>

        <section className="content-section policy-section">
          <div className="policy-grid">
            {sections.map((section) => (
              <article key={section.title}>
                <span aria-hidden="true" />
                <h2>{section.title}</h2>
                <p>
                  {section.body}
                  {section.links?.length ? (
                    <>
                      {' '}
                      {section.links.map((link) => (
                        <Link key={link.href} href={link.href}>
                          {link.label} →
                        </Link>
                      ))}
                    </>
                  ) : null}
                </p>
              </article>
            ))}
          </div>

          <div className="policy-source">
            <p>
              <strong>정보 확인 안내</strong> 가격·운영시간·입장 조건은 바뀝니다. 각 글에 적은 확인일은 그날 공식
              페이지에서 확인한 날짜이며, 예약·출발 직전에 공식 페이지에서 다시 확인하시길 권합니다.
            </p>
            <p>
              <strong>문의</strong> 정보 수정 요청과 그 밖의 문의는 <Link href="/contact">문의하기</Link>에 있는
              메일로 받습니다.
            </p>
            <p>
              <strong>함께 보기</strong> <Link href="/editorial-policy">편집 원칙</Link> ·{' '}
              <Link href="/affiliate-policy">광고·제휴 운영 원칙</Link> · <Link href="/guides">핵심 여행 주제글</Link>
            </p>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
