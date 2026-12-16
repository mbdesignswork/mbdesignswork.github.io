const assert = require('node:assert/strict');
const { existsSync, readFileSync } = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.resolve(__dirname, '..');
const read = file => readFileSync(path.join(root, file), 'utf8');
const site = 'https://mbdesignswork.com';
const routes = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname);
const pages = new Map(routes.map(route => [route, read(route + 'index.html')]));
const home = pages.get('/');

test('the published offer describes design work and connects to the provider', () => {
  const graph = JSON.parse(home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
  const provider = graph.find(item => item['@type'] === 'Organization');
  const offer = graph.find(item => item['@id'] === provider.makesOffer['@id']);
  assert.equal(offer.name, 'Prepaid design hours for new clients');
  assert.equal(offer.itemOffered.name, 'Hourly design and development work');
  assert.equal(offer.itemOffered.provider['@id'], provider['@id']);
  assert.equal(provider.address.addressLocality, 'Hamilton');
  assert.ok(!provider.address.streetAddress);
  assert.match(home, /don’t offer regulated professional engineering services/);
});

test('service links resolve and each sitemap page has a canonical URL and structured data', () => {
  assert.match(read('robots.txt'), /User-agent: OAI-SearchBot\s+Allow: \//);
  assert.ok(routes.length >= 7);
  for (const [route, page] of pages) {
    assert.ok(page.includes('<link rel="canonical" href="' + site + route + '"'));
    assert.doesNotMatch(page, /reverse engineering|hourly engineering|prepaid engineering/i);
    assert.doesNotMatch(page, /name="robots" content="[^"]*noindex/i);
    JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    for (const [, target] of page.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
      const { origin, pathname, hash } = new URL(target, site + route);
      if (origin !== site) continue;
      assert.ok(pages.has(pathname), target);
      if (hash) assert.ok(pages.get(pathname).includes('id="' + hash.slice(1) + '"'), target);
    }
  }
});

test('six unique model links have a local 3D asset, poster, and description', () => {
  const models = [...home.matchAll(/<a href="#([^"]+)"[^>]*data-src="([^"?]+)(?:\?[^"]*)?"/g)];
  assert.equal(new Set(models.map(match => match[2])).size, 6);
  for (const [, id, file] of models) {
    const data = readFileSync(path.join(root, file));
    assert.equal(data.toString('ascii', 0, 4), 'glTF');
    assert.equal(data.readUInt32LE(4), 2);
    assert.equal(data.readUInt32LE(8), data.length);
    assert.ok(existsSync(path.join(root, file.replace('.glb', '.webp'))));
    assert.ok(home.includes('data-caption="' + id + '"'));
  }
});
