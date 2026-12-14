import assert from 'node:assert/strict';
import { readFile, access, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, relative } from 'node:path';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const sitemap = await readFile(resolve(dist, 'sitemap.xml'), 'utf8');
const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]));
assert.deepEqual(locations.map(location => location.pathname).sort(), ['/', '/finansal-yonetim-danismanligi/', '/yatirim-ve-finansman/', '/yonetim-kurulu-uyeligi/', '/aile-sirketlerinde-kurumsallasma/', '/bankacilik-ve-kredi-yonetimi/', '/hakkimizda/', '/fyy-nedir/', '/sik-sorulan-sorular/', '/iletisim/', '/hakkimizda/sitki-arslan/', '/hakkimizda/zafer-goksel-karaaslan/'].sort(), 'Sitemap kurumsal sayfaları ve ekip profillerini içermeli.');
const origin = locations[0].origin;
const titles = new Set();
async function findHtml(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) files.push(...await findHtml(path));
    else if (entry.name.endsWith('.html')) files.push(path);
  }
  return files;
}
for (const output of await findHtml(dist)) {
  const path = relative(dist, output).replaceAll('\\', '/');
  if (/^google[a-f0-9]+\.html$/.test(path)) {
    const verification = await readFile(output, 'utf8');
    assert.equal(verification.trim(), `google-site-verification: ${path}`, 'Google doğrulama dosyası içeriği korunmalı.');
    assert.equal(verification, await readFile(resolve(dist, '../public', path), 'utf8'));
    console.log(`Google doğrulama dosyası hazır: /${path}`);
    continue;
  }
  const yandexVerification = path.match(/^yandex_([a-f0-9]+)\.html$/);
  if (yandexVerification) {
    const verification = await readFile(output, 'utf8');
    assert(verification.includes(`<body>Verification: ${yandexVerification[1]}</body>`), 'Yandex doğrulama kodu dosya adıyla eşleşmeli.');
    assert.equal(verification, await readFile(resolve(dist, '../public', path), 'utf8'), 'Yandex doğrulama dosyası içeriği korunmalı.');
    console.log(`Yandex doğrulama dosyası hazır: /${path}`);
    continue;
  }
  const route = path === 'index.html' ? '/' : path === '404.html' ? '/404.html' : `/${path.replace(/index\.html$/, '')}`;
  const location = new URL(route, origin);
  const indexed = locations.some(item => item.href === location.href);
  const missing = location.pathname === '/404.html';
  const file = resolve(dist, missing ? '404.html' : `.${location.pathname}index.html`);
  const html = await readFile(file, 'utf8');
  const head = html.split('</head>')[0];
  const body = html.split('<body>')[1];
  const title = head.match(/<title>([^<]+)<\/title>/)?.[1];
  assert(title && !titles.has(title), `${location.pathname}: özgün başlık gerekli.`);
  titles.add(title);
  assert.equal((body.match(/<h1[ >]/g) ?? []).length, 1, 'Sayfada bir H1 bulunmalı.');
  assert(body.includes('<main id="main"'), 'Ana içerik JavaScript olmadan HTML’de bulunmalı.');
  assert(body.includes('alt="SAD"'), 'SAD kurum kimliği HTML’de bulunmalı.');
  assert.equal((head.match(/name="description"/g) ?? []).length, 1);
  const canonical = head.match(/rel="canonical" href="([^"]+)"/)?.[1];
  const schema = head.match(/<script id="sad-structured-data" type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  if (missing) {
    assert.equal(canonical, undefined, '404 canonical içermemeli.');
    assert.equal(schema, undefined, '404 işletme şeması içermemeli.');
    assert(head.includes('content="noindex, follow"'));
  } else {
    assert.equal(canonical, location.href);
    assert(head.includes(`property="og:url" content="${location.href}"`));
    assert(head.includes(indexed ? 'content="index, follow, max-image-preview:large"' : 'content="noindex, follow"'));
    const data = JSON.parse(schema);
    assert.equal(data['@context'], 'https://schema.org');
    const graph = data['@graph'];
    assert(graph.some(entity => entity['@type'] === 'Organization' && entity.telephone === '+903124000562'));
    if (route === '/') assert.equal(graph.filter(item => item['@type'] === 'Service').length, 6);
    if (graph.some(item => item['@type'] === 'Service' && item.url === location.href)) {
      const sections = ['kapsam', route === '/fyy-nedir/' ? 'uygunluk' : 'ihtiyac', 'surec', 'hazirlik'];
      for (const id of sections) {
        assert(body.includes(`id="${id}"`), `${route}: ${id} bölümü gerekli.`);
      }
      const preparation = body.split('id="hazirlik"')[1].split('</main>')[0];
      assert(preparation.includes('href="/iletisim/"'), `${route}: ilk görüşme bağlantısı eksik.`);
    }
    const share = route === '/fyy-nedir/' ? 'sad-share.png' : 'sad-kurumsal.png';
    await access(resolve(dist, 'social', share));
    assert(head.includes(`property="og:image" content="${origin}/social/${share}"`));
    const page = graph.find(entity => entity['@id'] === `${location.href}#webpage`);
    assert.equal(page.url, canonical);
    const questions = Array.isArray(page.mainEntity) ? page.mainEntity : [];
    if (page['@type'] === 'ProfilePage') {
      const person = graph.find(entity => entity['@id'] === page.mainEntity?.['@id']);
      assert(person?.['@type'] === 'Person' && body.includes(person.name), 'Profil şeması görünür kişiyle eşleşmeli.');
    }
    assert.equal(questions.length, (body.match(/<details[ >]/g) ?? []).length);
    for (const question of questions) {
      assert(body.includes(question.name), 'Şemadaki soru görünür içerikte bulunmalı.');
      assert(body.includes(question.acceptedAnswer.text), 'Şemadaki yanıt görünür içerikle aynı olmalı.');
    }
  }
  for (const [, attribute, url] of body.matchAll(/(href|src)="(\/[^"?#]*)(?:[?#][^"]*)?"/g)) {
    const destination = resolve(dist, `.${decodeURIComponent(url)}${url.endsWith('/') ? 'index.html' : ''}`);
    await assert.doesNotReject(access(destination), `${attribute} hedefi eksik: ${url}`);
  }
  console.log(`SEO doğrulandı: ${location.pathname}`);
}
const robots = await readFile(resolve(dist, 'robots.txt'), 'utf8');
assert(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
assert(!robots.includes('Disallow: /'));
console.log('Sitemap, robots, HTML içerikleri, bağlantılar ve JSON-LD doğrulandı.');
