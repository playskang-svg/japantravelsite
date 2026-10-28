import Image from 'next/image';
import type { ReactNode } from 'react';

export type PhotoHeroProps = {
  image: { src: string; alt: string };
  kicker?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  /** 덱 헤드(홈) */
  deck?: ReactNode;
  /** 버튼 행 등 */
  children?: ReactNode;
  breadcrumb?: ReactNode;
  size?: 'home' | 'listing' | 'landmark';
  id?: string;
  /** 모바일 object-position(예: '50% 30%') */
  focus?: string;
};

/** 실사 사진 + 어두운 오버레이 히어로(SPEC §3-9). 페이지의 LCP 이미지라 preload 한다(페이지당 1장). */
export function PhotoHero({ image, kicker, title, lead, deck, children, breadcrumb, size = 'listing', id, focus }: PhotoHeroProps) {
  return (
    <section className={`bk-hero bk-hero--${size} bk-on-dark`} id={id}>
      <Image className="bk-hero__img" src={image.src} alt={image.alt} fill preload loading="eager" sizes="100vw" style={focus ? { objectPosition: focus } : undefined} />
      <div className="bk-hero__inner">
        {breadcrumb}
        {kicker ? <p className="kicker bk-hero__kicker">{kicker}</p> : null}
        <h1 className="bk-hero__title">{title}</h1>
        {deck ? <p className="bk-hero__deck">{deck}</p> : null}
        {lead ? <p className="bk-hero__lead">{lead}</p> : null}
        {children}
      </div>
    </section>
  );
}

/** 섹션 머리 이미지 밴드(홈 #book-first 등). 장식 사진이라 alt="" */
export function PhotoBand({ src, kicker, title, id }: { src: string; kicker?: ReactNode; title: ReactNode; id?: string }) {
  return (
    <header className="bk-band bk-on-dark">
      <Image className="bk-band__img" src={src} alt="" fill sizes="(max-width: 1180px) 100vw, 1180px" />
      <div className="bk-band__copy">
        {kicker ? <p className="bk-band__kicker">{kicker}</p> : null}
        <h2 id={id} className="bk-band__title">
          {title}
        </h2>
      </div>
    </header>
  );
}

export default PhotoHero;
