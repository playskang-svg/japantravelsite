import { env } from 'cloudflare:workers';

export type CachedProduct = {
  id: string;
  name: string;
  price: number;
  image: string | null;
  url: string;
  rocket: boolean;
  freeShipping: boolean;
};

type CacheRow = {
  payload_json: string;
  fetched_at: number;
  expires_at: number;
};

export type ProductCacheEntry = {
  products: CachedProduct[];
  fetchedAt: number;
  expiresAt: number;
};

function getDatabase() {
  return env.DB ?? null;
}

function isCachedProduct(value: unknown): value is CachedProduct {
  if (!value || typeof value !== 'object') return false;
  const product = value as Partial<CachedProduct>;
  return typeof product.id === 'string'
    && typeof product.name === 'string'
    && typeof product.price === 'number'
    && (typeof product.image === 'string' || product.image === null)
    && typeof product.url === 'string'
    && typeof product.rocket === 'boolean'
    && typeof product.freeShipping === 'boolean';
}

export async function readProductCache(category: string): Promise<ProductCacheEntry | null> {
  const database = getDatabase();
  if (!database) return null;

  const row = await database
    .prepare('SELECT payload_json, fetched_at, expires_at FROM coupang_product_cache WHERE category = ? LIMIT 1')
    .bind(category)
    .first<CacheRow>();
  if (!row) return null;

  try {
    const parsed = JSON.parse(row.payload_json) as unknown;
    if (!Array.isArray(parsed) || !parsed.every(isCachedProduct)) return null;
    return { products: parsed, fetchedAt: row.fetched_at, expiresAt: row.expires_at };
  } catch {
    return null;
  }
}

export async function writeProductCache(
  category: string,
  keyword: string,
  products: CachedProduct[],
  fetchedAt: number,
  expiresAt: number,
) {
  const database = getDatabase();
  if (!database) return false;

  await database.prepare(`
    INSERT INTO coupang_product_cache (category, keyword, payload_json, fetched_at, expires_at)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(category) DO UPDATE SET
      keyword = excluded.keyword,
      payload_json = excluded.payload_json,
      fetched_at = excluded.fetched_at,
      expires_at = excluded.expires_at
  `).bind(category, keyword, JSON.stringify(products), fetchedAt, expiresAt).run();
  return true;
}
