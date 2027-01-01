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
// The offline guide is also served as a standalone app outside the marketing sitemap.
const guideRoute = '/mbviacraft/docs/';
// The offline reader mounts article IDs from its bundled topic registry.
const guideTopics = new Set(Array.from(read(guideRoute + 'topics.js').matchAll(/^\s*page\("([a-z0-9-]+)",/gm), m => m[1]));
const destinations = new Map([...pages, [guideRoute, read(guideRoute + 'index.html')],
  [guideRoute + 'ai-guide.md', read(guideRoute + 'ai-guide.md')]]);

test('the ViaCraft product page and the standalone guide link to one another', () => {
  const product = '/mbviacraft/';
  const links = route => Array.from(destinations.get(route).matchAll(/<a\b[^>]*\bhref="([^"]+)"/g),
    match => new URL(match[1], site + route).href);
  assert.ok(links(product).includes(site + guideRoute));
  assert.ok(links(guideRoute).includes(site + product));
  assert.match(destinations.get(guideRoute), /<title>ViaCraft user guide<\/title>/);
});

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
      assert.ok(destinations.has(pathname), target);
      if (hash) {
        const fragment = hash.slice(1);
        const article = pathname === guideRoute && guideTopics.has(fragment);
        assert.ok(article || destinations.get(pathname).includes('id="' + fragment + '"'), target);
      }
    }
  }
});

test('PCB service pages explain KiCad review, native handoff and Altium layout', () => {
  for (const route of ['/', '/pcb-design/']) {
    const service = pages.get(route).match(/<main[^>]*>([\s\S]*?)<\/main>/)[1];
    assert.match(service, /KiCad 9[^.]*PDFs/);
    assert.match(service, /MB ViaCraft[\s\S]{0,120}native KiCad/);
    assert.match(service, /Altium Designer/);
  }
  assert.ok(home.includes('href="/pcb-design/#file-formats"'));
  const formats = pages.get('/pcb-design/').match(/<section [^>]*id="file-formats">([\s\S]*?)<\/section>/)[1];
  for (const term of ['.kicad_sch', '.kicad_pcb', 'KiCad version']) assert.ok(formats.includes(term));
});

test('every page links to the MB ViaCraft development preview', () => {
  const route = '/mbviacraft/';
  assert.ok(pages.has(route));
  assert.ok(!pages.has('/mb-via-craft/'));
  for (const [url, html] of pages) {
    assert.ok(!html.includes('/mb-via-craft/'), url);
    assert.doesNotMatch(html, /Via(?:\s|%20|&nbsp;|\+)+Craft/i, url);
    const nav = html.match(/<nav[^>]*id="main-nav"[^>]*>([\s\S]*?)<\/nav>/)[1];
    assert.match(nav, /href="\/mbviacraft\/"[^>]*>MB ViaCraft<\/a>/, url);
  }
  assert.match(home, /class="via-teaser" href="\/mbviacraft\/"/);
  assert.match(home, /alt="MB ViaCraft"/);
  const preview = pages.get(route);
  assert.match(preview, /<title>MB ViaCraft /);
  for (const key of ['description', 'og:title', 'og:description', 'og:image:alt']) {
    assert.match(preview, new RegExp('<meta (?:name|property)="' + key + '" content="[^"]*MB ViaCraft'), key);
  }
  assert.match(preview, /id="feedback-heading">What would you use it for\?<\/h2>\s*<p>[^<]*MB ViaCraft/);
  assert.ok(preview.includes('<meta property="og:url" content="' + site + route + '"'));
  const graph = JSON.parse(preview.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
  const editor = graph.find(item => item['@type'] === 'SoftwareApplication');
  assert.equal(editor.name, 'MB ViaCraft');
  assert.equal(graph.find(item => item['@type'] === 'BreadcrumbList').itemListElement.at(-1).name, editor.name);
  assert.equal(editor.url, site + route);
  assert.equal(editor.image, site + route + 'preview.png');
  assert.ok(preview.includes('<meta property="og:image" content="' + editor.image + '"'));
  assert.equal(editor.operatingSystem, 'Windows');
  assert.equal(editor.creativeWorkStatus, 'Development preview');
  assert.ok(existsSync(path.join(root, new URL(editor.image).pathname)));
  assert.doesNotMatch(preview, /buy\.stripe\.com|"(offers|downloadUrl|installUrl)"|\.(exe|msi)\b/i);
  const main = preview.match(/<main[^>]*>([\s\S]*?)<\/main>/)[1];
  assert.match(main, /Development preview/);
  assert.match(main, /native KiCad files/);
  const feedback = main.match(/<section class="via-feedback"[^>]*>([\s\S]*?)<\/section>/)[1];
  const contacts = [...feedback.matchAll(/href="(mailto:[^"]+)"/g)];
  assert.ok(contacts.length);
  for (const [, href] of contacts) {
    const mail = new URL(href);
    assert.equal(mail.pathname, 'michael@mbdesignswork.com');
    assert.equal(mail.searchParams.get('subject'), 'MB ViaCraft inquiry');
  }
});

test('the ViaCraft account link is separate from requesting a beta invitation', () => {
  const preview = pages.get('/mbviacraft/');
  const portal = 'https://viacraft.mbdesignswork.com/';
  assert.equal(preview.split(portal).length, 3);
  assert.ok(preview.includes('<a href="' + portal + '" class="btn btn-secondary">Sign in or register</a>'));
  assert.match(preview, /request an invitation without a ViaCraft account/);
});

test('the Windows beta opens an addressed invitation request without offering an installer', () => {
  const preview = pages.get('/mbviacraft/');
  assert.match(home, /Explore the Windows beta/);
  assert.match(preview, /href="#join-beta" class="nav-cta">Join the Beta/);
  assert.match(preview, /href="#join-beta" class="btn btn-primary">Join the Beta/);
  const beta = preview.match(/<section [^>]*id="join-beta"[^>]*>([\s\S]*?)<\/section>/)[1];
  assert.match(beta, /Windows beta/);
  assert.match(beta, /id="downloads"/);
  assert.match(beta, /press <strong>Send<\/strong>/);
  assert.match(beta, /No design files needed/);
  assert.match(beta, /No public download is available yet/);
  assert.doesNotMatch(beta, /<(?:form|input|textarea)\b/i);
  const links = [...beta.matchAll(/<a\b[^>]*href="([^"]+)"/g)];
  assert.equal(links.length, 2);
  assert.equal(links[0][1], 'https://viacraft.mbdesignswork.com/#beta');
  assert.match(beta, /href="https:\/\/viacraft\.mbdesignswork\.com\/#beta"[^>]*>Join with your account<\/a>/);
  assert.match(beta, /Private Windows beta/);
  assert.doesNotMatch(preview, /passkey/i);
  const draft = new URL(links[1][1].replaceAll('&amp;', '&'));
  assert.equal(draft.protocol, 'mailto:');
  assert.equal(draft.pathname, 'michael@mbdesignswork.com');
  assert.deepEqual([...draft.searchParams.keys()], ['subject', 'body']);
  assert.equal(draft.searchParams.get('subject'), 'MB ViaCraft Windows beta');
  assert.match(draft.searchParams.get('body'), /invitation to try the MB ViaCraft Windows beta/);
  assert.ok(beta.includes('id="beta-address">' + draft.pathname + '</span>'));
  assert.match(beta, /id="copy-address"[^>]+hidden>/);
  assert.match(beta, /role="status"/);
  assert.doesNotMatch(preview, /<a\b[^>]*\bdownload\b|\.(?:zip|msix|exe|msi)\b/i);
  for (const file of ['555-board.png', '555-detail.png']) {
    assert.ok(preview.includes('src="' + file + '" alt="'));
    assert.ok(existsSync(path.join(root, 'mbviacraft', file)));
  }
});

test('the previous ViaCraft address redirects to the canonical URL and has an HTML fallback', () => {
  const redirect = read('mb-via-craft/index.html');
  assert.ok(redirect.includes('<link rel="canonical" href="' + site + '/mbviacraft/"'));
  assert.ok(redirect.includes("window.location.replace('/mbviacraft/' + window.location.search + window.location.hash)"));
  assert.match(redirect, /<noscript>\s*<meta http-equiv="refresh" content="0; url=\/mbviacraft\/"/);
  assert.ok(redirect.includes('<a href="/mbviacraft/">Continue to MB ViaCraft</a>'));
});

test('the ViaCraft intro is optional and the wordmark works without playback', () => {
  const route = '/mbviacraft/';
  const preview = pages.get(route);
  const logo = 'MB-ViaCraft.svg';
  assert.ok(home.includes('src="' + route + logo + '"'));
  assert.match(preview, /<h1[^>]*><span>MB ViaCraft<\/span><img src="MB-ViaCraft\.svg"/);
  assert.ok(preview.includes('href="' + route + 'ViaCraft.svg"'));
  const video = preview.match(/<video\b[^>]+>/)[0];
  for (const attribute of ['muted', 'playsinline', 'hidden', 'preload="none"', 'poster="' + logo + '"']) {
    assert.ok(video.includes(attribute));
  }
  assert.doesNotMatch(video, /autoplay|loop/);
  for (const asset of [logo, 'ViaCraft.svg', 'MB-ViaCraft-Startup.mp4', 'intro.js']) {
    assert.ok(preview.includes(asset) && existsSync(path.join(root, route, asset)));
  }
  const clip = readFileSync(path.join(root, route, 'MB-ViaCraft-Startup.mp4'));
  assert.ok(clip.includes('MB ViaCraft'));
  assert.match(preview, /id="skip-intro"[^>]+aria-label="Skip intro"/);
  assert.match(read(route + 'intro.js'), /prefers-reduced-motion: reduce/);
  assert.doesNotMatch(home, /<video\b|\.mp4\b/);
});

test('the example board has four labelled illustration choices with local artwork', () => {
  const route = '/mbviacraft/';
  const choices = [...pages.get(route).matchAll(/<input type="radio" id="([^"]+)" name="view"( checked)? \/>\s*<label for="\1">([^<]+)<\/label>\s*<img src="([^"]+)" alt="[^"]+"/g)];
  assert.deepEqual(choices.map(match => match[3]), ['Schematic', '2D PCB', '3D PCB', 'Stackup']);
  assert.equal(choices.filter(match => match[2]).length, 1);
  for (const choice of choices) assert.ok(existsSync(path.join(root, route, choice[4])));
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
