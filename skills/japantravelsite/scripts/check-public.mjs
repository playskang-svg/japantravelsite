#!/usr/bin/env node
// Read-only, bounded HTML checks. No browser automation or affiliate requests.
import { pathToFileURL } from 'node:url';

export function safeBase(value) {
  const url = new URL(value);
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  if (!(url.protocol === 'https:' || (url.protocol === 'http:' && local)) || url.username || url.password || url.search || url.hash || url.pathname !== '/') {
    throw new Error('Base must be an HTTPS origin (HTTP is allowed only for localhost), without credentials, path, query, or fragment.');
  }
  return url.origin;
}

export function safePath(value) {
  if (!/^\/(?:[a-z0-9-]+\/?)*$/i.test(value) || /^\/(?:api|admin|go|out|r|redirect|login|logout)(?:\/|$)/i.test(value)) {
    throw new Error('Use a public content path only, without query or fragment. API/admin/redirect paths are excluded.');
  }
  return value;
}

function decode(value = '') {
  return value.replace(/&amp;/gi, '&').replace(/&quot;/gi, '"').replace(/&#39;|&apos;/gi, "'").replace(/&lt;/gi, '<').replace(/&gt;/gi, '>').replace(/&#(x[\da-f]+|\d+);/gi, (_, n) => {
    const code = n[0].toLowerCase() === 'x' ? parseInt(n.slice(1), 16) : Number(n);
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : '';
  });
}

function attrs(tag) {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)].map(m => [m[1].toLowerCase(), decode(m[2] ?? m[3] ?? m[4])]));
}

export function inspectHtml(html, expectedCanonical, contains = []) {
  const document = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '');
  const head = document.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? '';
  const title = decode(head.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '').trim();
  const metas = [...head.matchAll(/<meta\b[^>]*>/gi)].map(m => attrs(m[0]));
  const description = metas.find(m => m.name?.toLowerCase() === 'description')?.content?.trim() ?? '';
  const robots = metas.filter(m => ['robots', 'googlebot', 'naverbot', 'yeti'].includes(m.name?.toLowerCase())).map(m => m.content ?? '').join(', ');
  const canonicals = [...head.matchAll(/<link\b[^>]*>/gi)].map(m => attrs(m[0])).filter(m => m.rel?.toLowerCase().split(/\s+/).includes('canonical'));
  const canonical = canonicals[0]?.href ?? '';
  const h1Count = [...document.matchAll(/<h1\b/gi)].length;
  const issues = [];
  if (!title) issues.push('missing-title');
  if (!description) issues.push('missing-description');
  if (h1Count !== 1) issues.push(`h1-count-${h1Count}`);
  if (canonicals.length !== 1 || canonical !== expectedCanonical) issues.push('canonical-mismatch-or-duplicate');
  if (/\b(noindex|none)\b/i.test(robots)) issues.push('meta-noindex');
  for (const marker of contains) if (!document.includes(marker)) issues.push('expected-marker-missing');
  return { title, descriptionPresent: Boolean(description), canonical, h1Count, robots, issues };
}

async function limitedText(response) {
  const reader = response.body?.getReader();
  if (!reader) return '';
  const chunks = [];
  let bytes = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 2 * 1024 * 1024) {
        await reader.cancel();
        throw new Error('body-too-large');
      }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  return Buffer.concat(chunks).toString('utf8');
}

export async function probe(options, fetcher = fetch) {
  const base = safeBase(options.base);
  const canonicalBase = safeBase(options.canonicalBase ?? base);
  const paths = (options.paths?.length ? options.paths : ['/']).map(safePath);
  if (paths.length > 12) throw new Error('At most 12 paths per check.');
  const pages = [];
  for (const path of paths) {
    const url = new URL(path, base);
    if (options.fresh) url.searchParams.set('verify', `release-${Date.now()}`);
    const started = performance.now();
    try {
      const response = await fetcher(url.href, { method: 'GET', redirect: 'manual', signal: AbortSignal.timeout(15000), headers: { Accept: 'text/html' } });
      const issues = [];
      const contentType = response.headers.get('content-type') ?? '';
      if (response.status !== 200) issues.push(`http-${response.status}`);
      if (!/^text\/html\b/i.test(contentType)) issues.push('not-html');
      if (/\b(noindex|none)\b/i.test(response.headers.get('x-robots-tag') ?? '')) issues.push('header-noindex');
      const parsed = response.status === 200 && /^text\/html\b/i.test(contentType)
        ? inspectHtml(await limitedText(response), new URL(path, canonicalBase).href, options.contains)
        : { issues: [] };
      if (response.status !== 200 || !/^text\/html\b/i.test(contentType)) await response.body?.cancel();
      pages.push({ path, httpStatus: response.status, ...parsed, issues: [...issues, ...parsed.issues], requestMs: Math.round(performance.now() - started) });
    } catch {
      // Do not echo arbitrary transport errors; they can contain credentials/URLs.
      pages.push({ path, issues: ['request-timeout-network-or-body-limit'] });
    }
  }
  return { base, canonicalBase, scope: 'Bounded raw HTML checks; not visual QA, Core Web Vitals, or indexing proof.', ok: pages.every(p => p.issues.length === 0), pages };
}

export function parseArgs(args) {
  const options = { paths: [], contains: [], fresh: false };
  for (let i = 0; i < args.length; i++) {
    const key = args[i];
    if (key === '--fresh') { options.fresh = true; continue; }
    if (!['--base', '--canonical-base', '--path', '--contains'].includes(key) || !args[i + 1] || args[i + 1].startsWith('--')) throw new Error('Invalid arguments.');
    const value = args[++i];
    if (key === '--base') options.base = value;
    if (key === '--canonical-base') options.canonicalBase = value;
    if (key === '--path') options.paths.push(value);
    if (key === '--contains') options.contains.push(value);
  }
  if (!options.base) throw new Error('--base is required.');
  return options;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const result = await probe(parseArgs(process.argv.slice(2)));
    console.log(JSON.stringify(result, null, 2));
    process.exitCode = result.ok ? 0 : 1;
  } catch (error) {
    console.error(error instanceof Error ? error.message : 'Invalid configuration.');
    process.exitCode = 2;
  }
}
