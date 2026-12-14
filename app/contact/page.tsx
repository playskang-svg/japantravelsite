import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/site-shell';

export const metadata: Metadata = {
  title: '문의하기 | 일본여행 준비의 모든 것',
  description: '일본여행 준비의 모든 것에 정보 수정, 사진·저작권, 제휴·광고, 그 밖의 의견을 보내는 방법을 안내합니다.',
  alternates: { canonical: '/contact' },
  openGraph: { title: '문의하기', description: '정보 수정·사진·제휴 문의 창구를 안내합니다.', images: [] },
  twitter: { title: '문의하기', description: '정보 수정·사진·제휴 문의 창구를 안내합니다.', images: [] },
};

const topics = [
  ['정보 수정', '틀린 내용이나 바뀐 운영시간·요금을 알려 주세요. 페이지 주소와 함께, 확인할 수 있는 공식 페이지나 공지 링크를 적어 주시면 더 빠릅니다.'],
  ['사진·저작권', '사진 출처 확인이나 삭제 요청은 해당 페이지 주소를 함께 보내 주세요. 확인 후 처리 결과를 회신합니다.'],
  ['제휴·광고', '어떤 상품·페이지에 대한 문의인지 적어 주세요. 광고·제휴 링크의 게재 기준은 광고·제휴 운영 원칙에 있습니다.'],
  ['그 밖의 의견', '사이트를 쓰면서 불편했던 점, 다뤄 줬으면 하는 여행 질문도 받습니다.'],
];

export default function ContactPage() {
  return (
    <PageShell>
      <div className="policy-page">
        <section className="listing-hero policy-hero">
          <p className="kicker">문의하기</p>
          <h1>문의는<br />메일로 받습니다</h1>
          <p>
            정보가 틀렸거나 바뀐 것을 발견하셨다면 알려 주세요. 공식 출처와 대조한 뒤 고치고, 고치면 회신드립니다.
            영업일 기준 1~2일 안에 답장드리는 것을 목표로 합니다.
          </p>
        </section>

        <section className="content-section policy-section">
          <div className="policy-grid">
            <article>
              <span aria-hidden="true" />
              <h2>메일 주소</h2>
              <p>
                <a href="mailto:contact@noluga.com">contact@noluga.com</a>
                <br />
                이 사이트를 함께 운영하는 놀러가(noluga.com)의 공개 문의 주소로 받습니다. 운영·정정 창구가 하나라
                담당이 바뀌어도 같은 주소로 이어집니다.
              </p>
            </article>
            {topics.map(([title, body]) => (
              <article key={title}>
                <span aria-hidden="true" />
                <h2>{title}</h2>
                <p>{body}</p>
              </article>
            ))}
          </div>

          <div className="policy-source">
            <p>
              <strong>처리 방식</strong> 정보 수정 요청은 공식 출처와 대조한 뒤 반영하고, 반영한 내용을 회신으로
              알려 드립니다. 판단 기준은 <Link href="/editorial-policy">편집 원칙</Link>에 있습니다.
            </p>
            <p>
              <strong>받지 않는 것</strong> 사이트에 없는 여행 상품의 대행 예약, 개인 정보를 대신 조회하는 요청은
              받지 않습니다.
            </p>
            <p>
              <strong>함께 보기</strong> <Link href="/about">사이트 소개</Link> ·{' '}
              <Link href="/affiliate-policy">광고·제휴 운영 원칙</Link>
            </p>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
