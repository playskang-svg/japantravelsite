import { readProductCache, writeProductCache, type CachedProduct, type ProductCacheEntry } from '@/db/coupang-cache';

export const dynamic = 'force-dynamic';

const COUPANG_API_PATH = '/v2/providers/affiliate_open_api/apis/openapi/products/search';
const COUPANG_API_ORIGIN = 'https://api-gateway.coupang.com';
const PRODUCT_CACHE_TTL_MS = 24 * 60 * 60 * 1000;

const allowedCategories: Record<string, string> = {
  adapter: '여행용 멀티어댑터',
  powerbank: '보조배터리 10000mAh',
  scale: '휴대용 캐리어 저울',
  organizer: '여행용 압축파우치',
  toiletry: '여행용 세면 파우치',
  umbrella: '초경량 접이식 우산',
};

type CoupangProduct = {
  productId?: number;
  productName?: string;
  productPrice?: number;
  productImage?: string;
  productUrl?: string;
  isRocket?: boolean;
  isFreeShipping?: boolean;
};

function toSignedDate(date: Date) {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z').slice(2);
}

async function createSignature(secretKey: string, message: string) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secretKey),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(message));
  return Array.from(new Uint8Array(signature), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

function safeHttpUrl(value: unknown, allowedHosts: string[]) {
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:') return null;
    if (!allowedHosts.some((host) => url.hostname === host || url.hostname.endsWith(`.${host}`))) return null;
    return url.toString();
  } catch {
    return null;
  }
}

function json(body: unknown, status = 200, cache = false) {
  return Response.json(body, {
    status,
    headers: {
      'Cache-Control': cache
        ? 'public, max-age=900, s-maxage=86400, stale-while-revalidate=86400'
        : 'no-store',
      'Content-Type': 'application/json; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

function cachedResponse(category: string, keyword: string, cache: ProductCacheEntry, stale = false) {
  return json({
    category,
    keyword,
    products: cache.products,
    checkedAt: new Date(cache.fetchedAt).toISOString(),
    cacheUntil: new Date(cache.expiresAt).toISOString(),
    source: stale ? 'stale-cache' : 'cache',
  }, 200, true);
}

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const category = requestUrl.searchParams.get('category') ?? '';
  const keyword = allowedCategories[category];
  if (!keyword) return json({ error: '지원하지 않는 준비물 분류입니다.' }, 400);

  let storedCache: ProductCacheEntry | null = null;
  try {
    storedCache = await readProductCache(category);
    if (storedCache && storedCache.expiresAt > Date.now()) {
      return cachedResponse(category, keyword, storedCache);
    }
  } catch (error) {
    console.warn(JSON.stringify({
      event: 'coupang_d1_cache_read_failed',
      category,
      message: error instanceof Error ? error.message : 'unknown',
    }));
  }

  const accessKey = process.env.COUPANG_ACCESS_KEY;
  const secretKey = process.env.COUPANG_SECRET_KEY;
  if (!accessKey || !secretKey) {
    return storedCache
      ? cachedResponse(category, keyword, storedCache, true)
      : json({ error: '상품 연결을 준비 중입니다.' }, 503);
  }

  const query = new URLSearchParams({ keyword, limit: '4' }).toString();
  const signedDate = toSignedDate(new Date());
  const message = `${signedDate}GET${COUPANG_API_PATH}${query}`;

  try {
    const signature = await createSignature(secretKey, message);
    const authorization = `CEA algorithm=HmacSHA256, access-key=${accessKey}, signed-date=${signedDate}, signature=${signature}`;
    const upstream = await fetch(`${COUPANG_API_ORIGIN}${COUPANG_API_PATH}?${query}`, {
      method: 'GET',
      headers: { Authorization: authorization, Accept: 'application/json' },
      signal: AbortSignal.timeout(7000),
    });

    if (!upstream.ok) {
      console.error(JSON.stringify({ event: 'coupang_search_failed', status: upstream.status, category }));
      return storedCache
        ? cachedResponse(category, keyword, storedCache, true)
        : json({ error: '상품 정보를 잠시 불러올 수 없습니다.' }, 502);
    }

    const payload = (await upstream.json()) as { data?: { productData?: CoupangProduct[] } };
    const products: CachedProduct[] = (payload.data?.productData ?? []).flatMap((product) => {
      const url = safeHttpUrl(product.productUrl, ['coupang.com', 'link.coupang.com']);
      if (!url || !product.productName || typeof product.productPrice !== 'number') return [];
      return [{
        id: String(product.productId ?? url),
        name: product.productName.slice(0, 140),
        price: product.productPrice,
        image: safeHttpUrl(product.productImage, ['coupangcdn.com', 'coupang.com']),
        url,
        rocket: Boolean(product.isRocket),
        freeShipping: Boolean(product.isFreeShipping),
      }];
    });

    const fetchedAt = Date.now();
    const expiresAt = fetchedAt + PRODUCT_CACHE_TTL_MS;
    try {
      await writeProductCache(category, keyword, products, fetchedAt, expiresAt);
    } catch (error) {
      console.warn(JSON.stringify({
        event: 'coupang_d1_cache_write_failed',
        category,
        message: error instanceof Error ? error.message : 'unknown',
      }));
    }

    return json({
      category,
      keyword,
      products,
      checkedAt: new Date(fetchedAt).toISOString(),
      cacheUntil: new Date(expiresAt).toISOString(),
      source: 'live',
    }, 200, true);
  } catch (error) {
    console.error(JSON.stringify({
      event: 'coupang_search_exception',
      category,
      message: error instanceof Error ? error.message : 'unknown',
    }));
    return storedCache
      ? cachedResponse(category, keyword, storedCache, true)
      : json({ error: '상품 정보를 잠시 불러올 수 없습니다.' }, 502);
  }
}
