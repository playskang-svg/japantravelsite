'use client';

import { ArrowRight, ImageOff, LoaderCircle, PackageSearch, RotateCcw, ShieldCheck } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';

type Product = {
  id: string;
  name: string;
  price: number;
  image: string | null;
  url: string;
  rocket: boolean;
  freeShipping: boolean;
};

const categories = [
  { id: 'adapter', label: '멀티어댑터', query: '여행용 멀티어댑터', note: '일본 콘센트 형태와 기기 입력전압을 각각 확인' },
  { id: 'powerbank', label: '보조배터리', query: '10,000mAh 보조배터리', note: '용량·단자·무게와 이용 항공사의 기내 규정을 확인' },
  { id: 'scale', label: '캐리어 저울', query: '휴대용 캐리어 저울', note: '귀국편 위탁수하물 무게를 출발 전에 확인' },
  { id: 'organizer', label: '압축파우치', query: '여행용 압축파우치', note: '무게는 줄지 않으므로 부피 정리용으로만 판단' },
  { id: 'toiletry', label: '세면 파우치', query: '여행용 세면 파우치', note: '기내 액체류는 용기와 투명 봉투 규정을 별도 확인' },
  { id: 'umbrella', label: '접이식 우산', query: '초경량 접이식 우산', note: '여행 날짜의 기상예보와 수하물 크기를 함께 확인' },
];

const CLIENT_CACHE_PREFIX = 'japan-travel-coupang-v2:';
const CLIENT_CACHE_TTL_MS = 6 * 60 * 60 * 1000;

type ClientCache = {
  savedAt: number;
  products: Product[];
};

function readClientCache(category: string) {
  try {
    const raw = window.localStorage.getItem(`${CLIENT_CACHE_PREFIX}${category}`);
    if (!raw) return null;
    const cache = JSON.parse(raw) as ClientCache;
    if (!Array.isArray(cache.products) || Date.now() - cache.savedAt > CLIENT_CACHE_TTL_MS) return null;
    return cache.products;
  } catch {
    return null;
  }
}

function writeClientCache(category: string, products: Product[]) {
  try {
    window.localStorage.setItem(`${CLIENT_CACHE_PREFIX}${category}`, JSON.stringify({ savedAt: Date.now(), products }));
  } catch {
    // Product results still work when browser storage is unavailable.
  }
}

function ProductImage({ product }: { product: Product }) {
  const [failed, setFailed] = useState(false);
  if (!product.image || failed) {
    return <div className="product-image-fallback"><ImageOff aria-hidden="true" /><span>상품 이미지는 판매처에서 확인</span></div>;
  }
  // Dynamic Coupang CDN hosts are validated by the server; a native image keeps those signed URLs intact.
  // oxlint-disable-next-line next/no-img-element
  return <img src={product.image} alt={product.name} loading="lazy" decoding="async" onError={() => setFailed(true)} />;
}

export function CoupangProductRecommendations({ initialCategory = categories[0].id }: { initialCategory?: string }) {
  const safeInitialCategory = categories.some((item) => item.id === initialCategory) ? initialCategory : categories[0].id;
  const [selected, setSelected] = useState(safeInitialCategory);
  const [products, setProducts] = useState<Product[]>([]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const requestId = useRef(0);
  const current = categories.find((item) => item.id === selected)!;

  const loadProducts = useCallback(async (category: string, force = false) => {
    const activeRequest = ++requestId.current;
    setSelected(category);

    if (!force) {
      const cached = readClientCache(category);
      if (cached) {
        setProducts(cached);
        setStatus('ready');
        return;
      }
    }

    setStatus('loading');
    setProducts([]);
    try {
      const response = await fetch(`/api/coupang/search?category=${encodeURIComponent(category)}`, { cache: 'no-store' });
      const payload = await response.json() as { products?: Product[]; error?: string };
      if (!response.ok) throw new Error(payload.error ?? '상품 정보를 불러오지 못했습니다.');
      if (activeRequest !== requestId.current) return;
      const nextProducts = payload.products ?? [];
      setProducts(nextProducts);
      writeClientCache(category, nextProducts);
      setStatus('ready');
    } catch {
      if (activeRequest !== requestId.current) return;
      setStatus('error');
    }
  }, []);

  function chooseCategory(category: string) {
    void loadProducts(category);
  }

  useEffect(() => {
    const timer = window.setTimeout(() => void loadProducts(safeInitialCategory), 0);
    return () => window.clearTimeout(timer);
  }, [loadProducts, safeInitialCategory]);

  return (
    <section className="coupang-products" aria-labelledby="coupang-products-title">
      <div className="coupang-product-heading">
        <div>
          <p className="kicker">출발 전에 필요한 경우에만 구매</p>
          <h2 id="coupang-products-title">일본여행 준비물 상품 확인</h2>
          <p>준비물 기준을 먼저 읽고 필요한 품목만 선택하세요. 상품은 요청할 때만 불러옵니다.</p>
        </div>
        <ShieldCheck size={31} />
      </div>

      <div className="product-category-tabs" role="tablist" aria-label="준비물 종류">
        {categories.map((category) => (
          <Button
            type="button"
            key={category.id}
            variant={category.id === selected ? 'default' : 'outline'}
            aria-selected={category.id === selected}
            role="tab"
            onClick={() => chooseCategory(category.id)}
          >
            {category.label}
          </Button>
        ))}
      </div>

      <div className="product-query-panel">
        <div><strong>{current.query}</strong><span>{current.note}</span></div>
        <Button type="button" size="lg" onClick={() => void loadProducts(selected, true)} disabled={status === 'loading'}>
          {status === 'loading' ? <LoaderCircle className="product-spinner" /> : <PackageSearch />}
          {status === 'loading' ? '상품 확인 중' : '상품 새로 확인'}
        </Button>
      </div>

      {status === 'loading' && (
        <div className="product-skeleton-grid" aria-label="쿠팡 상품 불러오는 중" aria-live="polite">
          {[0, 1, 2, 3].map((item) => <span key={item} />)}
        </div>
      )}

      {status === 'error' && (
        <div className="product-error" role="alert">
          <span>현재 상품 정보를 불러오지 못했습니다. 잠시 뒤 다시 시도해 주세요.</span>
          <Button type="button" variant="outline" onClick={() => void loadProducts(selected, true)}><RotateCcw /> 다시 시도</Button>
        </div>
      )}

      {status === 'ready' && products.length === 0 && (
        <p className="product-empty">현재 조건에 표시할 상품이 없습니다. 다른 준비물을 선택해 주세요.</p>
      )}

      {products.length > 0 && (
        <div className="coupang-product-grid">
          {products.map((product) => (
            <article key={product.id}>
              <div className="product-image-wrap">
                <ProductImage product={product} />
              </div>
              <div className="product-copy">
                <h3>{product.name}</h3>
                <div className="product-badges">
                  {product.rocket && <span>로켓배송</span>}
                  {product.freeShipping && <span>무료배송 표시</span>}
                </div>
                <strong>{new Intl.NumberFormat('ko-KR').format(product.price)}원</strong>
                <a href={product.url} target="_blank" rel="sponsored noopener noreferrer">
                  쿠팡에서 상품·배송 확인 <ArrowRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
      <p className="product-footnote">가격·재고·배송·상품 구성은 쿠팡에서 실시간으로 달라질 수 있습니다. 결제 전에 상품 상세페이지의 최신 정보를 확인하세요.</p>
    </section>
  );
}
