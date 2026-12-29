import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { tools } from '../src/data/tools.ts';

test('tool registry has six unique routes and useful content', () => {
  assert.equal(tools.length,6);
  assert.equal(new Set(tools.map(t=>t.slug)).size,6);
  for (const t of tools) { assert.match(t.slug,/^[a-z-]+$/); assert.ok(t.detail.length > 45); assert.equal(t.steps.length,3); }
});
test('built pages have unique metadata, headings and preview indexing rules', async () => {
  const paths = ['', 'about/', 'privacy/', 'contact/', ...tools.map(t=>t.slug+'/')];
  const titles = new Set(), descriptions = new Set();
  for (const path of paths) {
    const html = await readFile('dist/'+path+'index.html','utf8');
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(title); assert.ok(description); assert.match(html,/<h1[ >]/);
    assert.ok(!titles.has(title)); assert.ok(!descriptions.has(description));
    titles.add(title); descriptions.add(description);
    if (!process.env.SITE_URL) assert.match(html,/noindex, follow/);
  }
  await access('dist/404.html');
  const sitemap = await readFile('dist/sitemap.xml','utf8');
  if (!process.env.SITE_URL) assert.doesNotMatch(sitemap,/<loc>/);
  else { assert.match(sitemap,/<loc>/); assert.ok(sitemap.includes(process.env.SITE_URL.replace(/\/$/,'')+'/')); }
  const robots = await readFile('dist/robots.txt','utf8');
  assert.match(robots,/Allow: \//);
});

