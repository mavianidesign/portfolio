// Uso: node scripts/check-seo.mjs. Verifica rotas PT/EN, metadados e assets sob /portfolio/.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const root = path.resolve('.');
const origin = 'https://mavianidesign.github.io';
const pairs = [
  ['/', 'en/index.html'],
  ['projetos/jornadas-guiadas.html', 'en/projects/guided-journeys.html'],
  ['projetos/design-system.html', 'en/projects/design-system.html'],
  ['projetos/web-design.html', 'en/projects/web-design.html'],
  ['projetos/inovacoes-disruptivas.html', 'en/projects/disruptive-innovations.html'],
];
const publishedUrl = (route) => `${origin}/portfolio/${route === '/' ? '' : route}`;

function attr(tag, name) {
  return tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
}
function headTag(html, type, name) {
  const head = html.split('</head>')[0];
  return [...head.matchAll(/<(?:meta|link)\b[^>]*>/g)].map(([tag]) => tag)
    .find((tag) => attr(tag, type) === name);
}
function imageSize(file) {
  const data = fs.readFileSync(file);
  if (data.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) {
    return `${data.readUInt32BE(16)}×${data.readUInt32BE(20)}`;
  }
  if (data[0] === 0xff && data[1] === 0xd8) {
    let index = 2;
    while (index < data.length) {
      if (data[index++] !== 0xff) continue;
      const marker = data[index++];
      if ([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf].includes(marker)) {
        return `${data.readUInt16BE(index + 5)}×${data.readUInt16BE(index + 3)}`;
      }
      index += data.readUInt16BE(index);
    }
  }
  return 'unknown';
}

const contentTypes = { '.html': 'text/html; charset=utf-8', '.xml': 'application/xml; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg' };
const server = http.createServer((request, response) => {
  const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  if (!pathname.startsWith('/portfolio/')) { response.writeHead(404).end(); return; }
  const route = pathname.slice('/portfolio/'.length) || 'index.html';
  const file = path.resolve(root, route);
  if (!file.startsWith(`${root}${path.sep}`) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    response.writeHead(404).end(); return;
  }
  response.writeHead(200, { 'content-type': contentTypes[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(response);
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}/portfolio/`;
try {
  const expected = new Set(pairs.flatMap(([pt, en]) => [publishedUrl(pt), publishedUrl(en)]));
  const sitemapResponse = await fetch(new URL('sitemap.xml', base));
  assert.equal(sitemapResponse.status, 200, 'sitemap response');
  assert.match(sitemapResponse.headers.get('content-type'), /xml/);
  const sitemap = await sitemapResponse.text();
  assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(sitemap, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
  assert.match(sitemap, /<\/urlset>\s*$/);
  assert.doesNotMatch(sitemap, /<lastmod>|hreflang|<xhtml:link/);
  const locations = [...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<\/url>/g)].map((match) => match[1]);
  assert.equal(locations.length, expected.size, 'sitemap URL count');
  assert.deepEqual(new Set(locations), expected, 'sitemap canonical URLs');
  for (const location of locations) {
    assert.equal(new URL(location).protocol, 'https:');
    assert.equal(new URL(location).search + new URL(location).hash, '');
  }

  for (const [pt, en] of pairs) {
    const alternates = { 'pt-BR': publishedUrl(pt), 'en-US': publishedUrl(en) };
    for (const [route, language, locale] of [[pt, 'pt-BR', 'pt_BR'], [en, 'en-US', 'en_US']]) {
      const localRoute = route === '/' ? '' : route;
      const response = await fetch(new URL(localRoute, base));
      assert.equal(response.status, 200, `${route}: HTTP`);
      assert.match(response.headers.get('content-type'), /text\/html/);
      const html = await response.text();
      const own = publishedUrl(route);
      assert.equal(attr(html.match(/<html\b[^>]*>/)?.[0] || '', 'lang'), language, `${route}: lang`);
      assert.equal(attr(headTag(html, 'rel', 'canonical'), 'href'), own, `${route}: canonical`);
      for (const [alternateLanguage, alternateUrl] of Object.entries(alternates)) {
        assert.equal(attr(headTag(html, 'hreflang', alternateLanguage), 'href'), alternateUrl, `${route}: ${alternateLanguage} alternate`);
      }
      assert.equal(attr(headTag(html, 'property', 'og:url'), 'content'), own, `${route}: og:url`);
      assert.equal(attr(headTag(html, 'property', 'og:locale'), 'content'), locale, `${route}: og:locale`);
      const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
      const description = attr(headTag(html, 'name', 'description'), 'content');
      assert.ok(title && description, `${route}: title and description`);
      assert.equal(attr(headTag(html, 'property', 'og:title'), 'content'), title, `${route}: og:title`);
      assert.equal(attr(headTag(html, 'property', 'og:description'), 'content'), description, `${route}: og:description`);
      assert.equal(attr(headTag(html, 'name', 'twitter:description'), 'content'), description, `${route}: twitter:description`);
      assert.doesNotMatch(html.split('</head>')[0], /<meta[^>]+(?:noindex|nofollow)|<meta[^>]+name="robots"[^>]+(?:noindex|nofollow)/i, `${route}: robots`);
      const image = attr(headTag(html, 'property', 'og:image'), 'content');
      assert.ok(image?.startsWith(`${origin}/portfolio/assets/images/`), `${route}: og:image`);
      const imageResponse = await fetch(new URL(image.replace(`${origin}/portfolio/`, ''), base));
      assert.equal(imageResponse.status, 200, `${route}: og:image response`);
      assert.equal(attr(headTag(html, 'name', 'twitter:image'), 'content'), image, `${route}: twitter:image`);
      const imageFile = path.resolve(root, image.replace(`${origin}/portfolio/`, ''));
      const languageNav = html.match(/<details class="language-switcher">.*?<\/details>/s)?.[0];
      assert.ok(languageNav, `${route}: language navigation`);
      const languageHrefs = [...languageNav.matchAll(/<a\s+[^>]*href="([^"]+)"/g)].map((match) => match[1]);
      assert.equal(languageHrefs.length, 2, `${route}: language link count`);
      for (const href of languageHrefs) {
        const target = new URL(href, new URL(localRoute, base));
        assert.ok(target.pathname.startsWith('/portfolio/'), `${route}: language link prefix`);
        assert.equal((await fetch(target)).status, 200, `${route}: language link ${href}`);
      }
      console.log(`PASS ${route.padEnd(48)} image ${imageSize(imageFile)}`);
    }
  }
  for (const asset of ['css/tokens.css', 'css/base.css', 'css/layout.css', 'css/components.css', 'js/main.js', 'assets/icons/en.svg']) {
    assert.equal((await fetch(new URL(asset, base))).status, 200, `asset ${asset}`);
  }
  assert.equal((await fetch(new URL('index.html', base))).status, 200, 'legacy home URL');
  console.log('PASS sitemap, 10 pages, language routes, social images and shared assets');
} finally {
  server.close();
}
