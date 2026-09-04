CREATE TABLE `coupang_product_cache` (
	`category` text PRIMARY KEY NOT NULL,
	`keyword` text NOT NULL,
	`payload_json` text NOT NULL,
	`fetched_at` integer NOT NULL,
	`expires_at` integer NOT NULL
);
