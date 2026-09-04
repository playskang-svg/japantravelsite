import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const coupangProductCache = sqliteTable('coupang_product_cache', {
  category: text('category').primaryKey(),
  keyword: text('keyword').notNull(),
  payloadJson: text('payload_json').notNull(),
  fetchedAt: integer('fetched_at').notNull(),
  expiresAt: integer('expires_at').notNull(),
});
