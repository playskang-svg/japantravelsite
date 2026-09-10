import tailwindcss from '@tailwindcss/postcss';
import vinext from 'vinext';
import { defineConfig } from 'vite';

// Placeholder ID for local D1 dev database (not a real database).
const LOCAL_DEV_DATABASE_ID = '00000000-0000-4000-8000-000000000000';

// macOS Seatbelt blocks FSEvents, so Codex previews need polling for HMR.
const isCodexSeatbeltSandbox = process.env.CODEX_SANDBOX === 'seatbelt';

const localBindingConfig = {
  main: 'vinext/server/fetch-handler',
};

export default defineConfig(async () => {
  // Keep Wrangler and Miniflare state project-local. These are non-secret tool
  // settings; application environment belongs in ignored `.env*` files.
  process.env.WRANGLER_WRITE_LOGS ??= 'false';
  process.env.WRANGLER_LOG_PATH ??= '.wrangler/logs';
  process.env.MINIFLARE_REGISTRY_PATH ??= '.wrangler/registry';

  // Wrangler snapshots its log path while the Cloudflare plugin is imported.
  const { cloudflare } = await import('@cloudflare/vite-plugin');

  return {
    css: { postcss: { plugins: [tailwindcss()] } },
    server: isCodexSeatbeltSandbox
      ? { watch: { useFsEvents: false, usePolling: true } }
      : undefined,
    plugins: [
      {
        name: 'fix-vinext-link-navigate',
        enforce: 'pre',
        transform(code: string, id: string) {
          if (id.includes('/shims/link.js')) {
            const target = 'const { navigateClientSide } = loadedNavigationModule ?? await loadNavigationModule();';
            const replacement = `const _navMod = (loadedNavigationModule ?? await loadNavigationModule());
const navigateClientSide = _navMod?.navigateClientSide ?? ((href, mode) => {
  const nav = getNavigationRuntime()?.functions.navigate;
  if (nav) return nav(href, 0, "navigate", mode);
  if (mode === "replace") window.location.replace(href);
  else window.location.assign(href);
  return Promise.resolve();
});`;
            if (code.includes(target)) {
              return code.replace(target, replacement);
            }
          }
        },
      },
      vinext(),
      cloudflare({
        viteEnvironment: { name: 'rsc', childEnvironments: ['ssr'] },
        config: localBindingConfig,
      }),
    ],
  };
});
