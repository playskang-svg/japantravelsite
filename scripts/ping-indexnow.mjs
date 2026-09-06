#!/usr/bin/env node
/**
 * IndexNow 자동 제출 스크립트 (japan.noluga.com)
 *
 * 참여 검색엔진:
 *  - 네이버 서치어드바이저 (https://searchadvisor.naver.com/indexnow)
 *  - 마이크로소프트 Bing (https://www.bing.com/indexnow)
 *  - IndexNow.org (https://api.indexnow.org/indexnow)
 */

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const PUBLIC_DIR = new URL('../public/', import.meta.url).pathname;
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://japan.noluga.com').replace(/\/$/, '');
const HOST = new URL(SITE_URL).host;

function findKey() {
  const fromEnv = process.env.INDEXNOW_KEY?.trim();
  if (fromEnv) return fromEnv;
  const candidates = readdirSync(PUBLIC_DIR).filter((name) => /^[A-Za-z0-9-]{8,128}\.txt$/.test(name));
  if (candidates.length === 0) return '4f285c57012a2b13e32a2aed3a6063e1';
  const name = candidates[0];
  const key = name.replace(/\.txt$/, '');
  const body = readFileSync(join(PUBLIC_DIR, name), 'utf8').trim();
  return body || key;
}

const KEY = findKey();

const ENDPOINTS = [
  { name: '네이버 서치어드바이저', url: 'https://searchadvisor.naver.com/indexnow' },
  { name: 'Bing', url: 'https://www.bing.com/indexnow' },
  { name: 'IndexNow.org', url: 'https://api.indexnow.org/indexnow' },
];

async function fetchSitemapUrls() {
  const sitemapUrl = `${SITE_URL}/sitemap.xml`;
  try {
    const res = await fetch(sitemapUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; NolugaIndexNowBot/1.0)' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    const urls = [];
    for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const u = match[1].trim();
      if (!u.endsWith('.xml')) {
        urls.push(u);
      }
    }
    return urls;
  } catch (err) {
    console.warn(`[IndexNow] 실서버 사이트맵 조회 실패 (${err.message}), 기본 주요 URL 생성 모드로 대체합니다.`);
    return [
      `${SITE_URL}/`,
      `${SITE_URL}/guides`,
      `${SITE_URL}/essentials`,
      `${SITE_URL}/deals`,
      `${SITE_URL}/affiliate-policy`,
    ];
  }
}

async function submitSite({ host, siteUrl, key }) {
  console.log(`\n=== IndexNow 제출 시작: ${host} ===`);
  console.log(`키: ${key}`);
  console.log(`키 파일 주소: ${siteUrl}/${key}.txt`);

  // 1. 키 파일 점검
  try {
    const keyRes = await fetch(`${siteUrl}/${key}.txt`, { redirect: 'manual' });
    if (keyRes.status === 200) {
      const body = (await keyRes.text()).trim();
      if (body === key) {
        console.log(`✓ 키 파일 확인 완료 (HTTP 200)`);
      } else {
        console.warn(`! 주의: 키 파일 내용 불일치 (${body.slice(0, 50)})`);
      }
    } else {
      console.warn(`! 주의: 키 파일 응답 코드 HTTP ${keyRes.status}`);
    }
  } catch (e) {
    console.warn(`! 키 파일 통신 오류: ${e.message}`);
  }

  // 2. URL 수집
  let urls = [];
  try {
    const res = await fetch(`${siteUrl}/sitemap.xml`, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; NolugaIndexNowBot/1.0)' },
    });
    if (res.ok) {
      const xml = await res.text();
      for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
        const u = match[1].trim();
        if (!u.endsWith('.xml')) urls.push(u);
      }
    }
  } catch (err) {
    console.warn(`! 사이트맵 조회 오류: ${err.message}`);
  }

  urls = [...new Set(urls)];
  console.log(`제출 대상 URL: ${urls.length}건`);
  if (urls.length === 0) {
    console.log('제출할 대상 URL이 없습니다.');
    return;
  }

  const payload = {
    host,
    key,
    keyLocation: `${siteUrl}/${key}.txt`,
    urlList: urls,
  };

  let successCount = 0;
  for (const ep of ENDPOINTS) {
    try {
      const res = await fetch(ep.url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(payload),
      });
      const ok = res.status === 200 || res.status === 202;
      const text = await res.text().catch(() => '');
      if (ok) successCount += 1;
      console.log(`  ${ok ? '성공' : '실패'} [${ep.name}]: HTTP ${res.status}${text ? ` (${text.trim()})` : ''}`);
    } catch (e) {
      console.error(`  실패 [${ep.name}]: ${e.message}`);
    }
  }
  console.log(`=== ${host} 완료: ${ENDPOINTS.length}곳 중 ${successCount}곳 접수 ===`);
}

async function main() {
  const args = process.argv.slice(2);
  const includeNoluga = args.includes('--noluga') || args.includes('--all');
  const onlyNoluga = args.includes('--only-noluga');

  const defaultKey = findKey();

  if (!onlyNoluga) {
    await submitSite({
      host: HOST,
      siteUrl: SITE_URL,
      key: defaultKey,
    });
  }

  if (includeNoluga || onlyNoluga) {
    await submitSite({
      host: 'noluga.com',
      siteUrl: 'https://noluga.com',
      key: defaultKey,
    });
  }
}

main().catch((err) => {
  console.error('IndexNow 실행 중 치명적 오류:', err);
  process.exit(1);
});
