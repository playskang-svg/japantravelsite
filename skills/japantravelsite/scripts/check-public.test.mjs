import test from 'node:test';
import assert from 'node:assert/strict';
import { safeBase, safePath, inspectHtml, probe, parseArgs } from './check-public.mjs';

const base = 'https://example.com';
const html = `<html><head><title>부모님 여행</title><meta name="description" content="휴식 포함 일정"><link href="${base}/guide/test" rel="canonical"></head><body><h1>여행 가이드</h1><p>새로 반영된 안내</p></body></html>`;
const response = (body = html, headers = {}, status = 200) => new Response(body, { status, headers: { 'content-type': 'text/html', ...headers } });

test('valid raw HTML passes; scripts do not masquerade as visible headings', () => {
  const doc = html.replace('</body>', '<script>"<h1>not visible</h1>"</script></body>');
  assert.deepEqual(inspectHtml(doc, `${base}/guide/test`, ['새로 반영된 안내']).issues, []);
});

test('wrong/duplicate canonical, missing title, and noindex are findings', () => {
  const doc = html.replace('<title>부모님 여행</title>', '').replace('</head>', '<meta name="robots" content="noindex"><link rel="canonical" href="https://wrong.example/"></head>');
  const result = inspectHtml(doc, `${base}/guide/test`);
  assert.ok(result.issues.includes('missing-title'));
  assert.ok(result.issues.includes('canonical-mismatch-or-duplicate'));
  assert.ok(result.issues.includes('meta-noindex'));
});

test('rejects credentials, nonlocal HTTP, API, traversal, and external paths', () => {
  for (const value of ['http://example.com', 'https://user:pass@example.com', 'https://example.com/?token=x']) assert.throws(() => safeBase(value));
  for (const value of ['/api/coupang/search', '/admin', '//elsewhere.com', '/../go/item', '/go/item', '/guide/test?delete=1']) assert.throws(() => safePath(value));
  assert.equal(safeBase('http://localhost:3000'), 'http://localhost:3000');
});

test('GET only; redirect is reported without following destination', async () => {
  const requests = [];
  const result = await probe({ base, paths: ['/guide/test'] }, async (url, init) => {
    requests.push([url, init]);
    return response('', { location: 'https://merchant.example/buy' }, 302);
  });
  assert.equal(requests.length, 1);
  assert.equal(requests[0][1].method, 'GET');
  assert.equal(requests[0][1].redirect, 'manual');
  assert.equal(result.ok, false);
  assert.ok(result.pages[0].issues.includes('http-302'));
});

test('custom canonical base and cache-busting request keep stable canonical', async () => {
  const result = await probe({ base: 'https://host.example', canonicalBase: base, paths: ['/guide/test'], fresh: true, contains: ['새로 반영된 안내'] }, async url => {
    assert.equal(new URL(url).origin, 'https://host.example');
    assert.ok(new URL(url).searchParams.has('verify'));
    return response();
  });
  assert.equal(result.ok, true);
});

test('non-HTML, header noindex, and missing marker fail', async () => {
  const notHtml = await probe({ base }, async () => response('{}', { 'content-type': 'application/json' }));
  assert.ok(notHtml.pages[0].issues.includes('not-html'));
  const blocked = await probe({ base, paths: ['/guide/test'], contains: ['missing'] }, async () => response(html, { 'x-robots-tag': 'noindex' }));
  assert.ok(blocked.pages[0].issues.includes('header-noindex'));
  assert.ok(blocked.pages[0].issues.includes('expected-marker-missing'));
});

test('network failure does not echo private error text', async () => {
  const result = await probe({ base }, async () => { throw new Error('private-token-value'); });
  assert.equal(result.ok, false);
  assert.equal(JSON.stringify(result).includes('private-token-value'), false);
});

test('bounds request count before making any request and requires base', async () => {
  await assert.rejects(probe({ base, paths: Array(13).fill('/') }, () => { throw new Error('should not run'); }), /At most 12/);
  assert.throws(() => parseArgs(['--path', '/']), /base/);
  assert.deepEqual(parseArgs(['--base', base, '--path', '/guide/test', '--fresh']).paths, ['/guide/test']);
});
