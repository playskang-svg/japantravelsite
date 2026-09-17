export type Source = {
  label: string;
  url: string;
  checkedAt: string;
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
  steps: { title: string; body: string }[];
  checklist: string[];
  comparison?: { caption: string; headers: string[]; rows: string[][] };
  sections?: { id?: string; title: string; paragraphs: string[]; bullets?: string[] }[];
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
