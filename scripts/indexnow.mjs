// After a production build on Vercel, tell IndexNow (Bing and others) which
// pages exist, so new and changed pages get picked up without manual requests.
// Google does not use IndexNow: it reads the sitemap. Never fails the build.
import { readFileSync, readdirSync } from 'node:fs';

if (process.env.VERCEL_ENV === 'production') {
  try {
    const urlList = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, '&'));
    const key = readdirSync('public').find((f) => /^[0-9a-f]{32}\.txt$/.test(f)).slice(0, 32);
    const { host, origin } = new URL(urlList[0]);
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host, key, keyLocation: `${origin}/${key}.txt`, urlList }),
      signal: AbortSignal.timeout(10000),
    });
    console.log(`indexnow: ${urlList.length} urls, HTTP ${res.status}`);
  } catch (err) {
    console.log(`indexnow skipped: ${err.message}`);
  }
}
