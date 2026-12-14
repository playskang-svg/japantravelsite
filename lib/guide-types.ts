export type Source = {
  label: string;
  url: string;
  checkedAt: string;
};

/** 본문에 넣는 이미지. src 는 public/ 아래 경로(예: /images/guides/xxx.jpg). */
export type GuideImage = {
  src: string;
  alt: string;
  caption?: string;
};

/** 본문 버튼. 제휴·광고성 링크면 sponsored 를 true 로 둔다. */
export type GuideButton = {
  href: string;
  label: string;
  /** 버튼 바로 위에 붙는 한 문장(클릭할 이유). */
  lead?: string;
  sponsored?: boolean;
};

export type Guide = {
  slug: string;
  citySlug?: string;
  /** 도시 이름 하나. 도시를 가리지 않는 글에는 없다. lib/taxonomy.ts 참고. */
  regionName?: string;
  /** 분류 축 — 지역 · 항공 · 숙소 · 여행팁. lib/taxonomy.ts 의 Topic 과 같은 값이다. */
  topic?: string;
  category: string;
  title: string;
  eyebrow: string;
  summary: string;
  targetKeyword?: string;
  audience?: string;
  publishedAt?: string;
  updatedAt?: string;
  answer: string;
  /** 글 최상단 광고·제휴 고지 문구(제휴 링크가 있을 때만). */
  notice?: string;
  heroImage?: GuideImage;
  buttons?: GuideButton[];
  steps: { title: string; body: string }[];
  checklist: string[];
  comparison?: { caption: string; headers: string[]; rows: string[][] };
  sections?: {
    id?: string;
    title: string;
    paragraphs: string[];
    bullets?: string[];
    /** 절 안에 넣는 표. 비교표(comparison)와 별개로 한 글에 여러 개를 둘 수 있다. */
    table?: { caption?: string; headers: string[]; rows: string[][] };
    image?: GuideImage;
    button?: GuideButton;
  }[];
  mistakes?: string[];
  cautions?: { title: string; body: string }[];
  journeyTree?: {
    label: string;
    summary: string;
    href: string;
    children: { label: string; href: string; note: string }[];
  }[];
  relatedGuideSlugs?: string[];
  faq?: { question: string; answer: string }[];
  source: Source;
  sources?: Source[];
  relatedProduct?: { name: string; reason: string; cta: string; coupangCategory?: string };
};
