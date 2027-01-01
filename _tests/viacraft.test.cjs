const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const read = name => readFileSync(path.join(__dirname, '..', 'mbviacraft', name), 'utf8');
const page = read('index.html');
const css = read('tour.css');
const tour = page.slice(page.indexOf('id="features"'), page.indexOf('<section class="via-feedback"'));
const examples = [...tour.matchAll(/<fieldset class="tour-view">([\s\S]*?)<\/fieldset>/g)].map(m => m[1]);

test('workflow choices select distinct panels and have a single default', () => {
  assert.match(page, /href="\/mbviacraft\/tour\.css\?v=\d+"/);
  assert.match(page, /href="#features"/);
  const ids = [...page.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length);
  const steps = [...tour.matchAll(/id="([^"]+)" name="workflow" aria-controls="([^"]+)"( checked)? \/>\s*<label for="\1">/g)];
  assert.equal(steps.length, 4);
  assert.equal(steps.filter(m => m[3]).length, 1);
  assert.equal(new Set(steps.map(m => m[2])).size, steps.length);
  for (const [, radio, panel] of steps) {
    assert.ok(tour.includes(`class="tour-panel" id="${panel}"`));
    assert.ok(css.includes(`#${radio}:checked ~ #${panel}`));
  }
});

test('each illustration has its own labelled native controls and matching text results', () => {
  assert.equal(examples.length, 5);
  const groups = new Set(['workflow', 'view']);
  for (const example of examples) {
    assert.match(example, /<legend>[^<]+<\/legend>/);
    assert.match(example, /<svg [^>]*role="img" aria-label="[^"]+"/);
    assert.match(example, /class="tour-reading" aria-live="polite"/);
    const controls = [...example.matchAll(/<input type="radio" id="([^"]+)" name="([^"]+)"( checked)? \/>\s*<label for="\1">[^<]+<\/label>/g)];
    const results = [...example.matchAll(/<span class="(first|second|third)">/g)];
    assert.ok(controls.length >= 2);
    assert.equal(controls.length, results.length);
    assert.equal(controls.filter(m => m[3]).length, 1);
    const group = controls[0][2];
    assert.ok(!groups.has(group) && controls.every(m => m[2] === group));
    groups.add(group);
    results.forEach(([, state], i) => {
      assert.ok(css.includes(`input:nth-of-type(${i + 1}):checked ~ * .${state}`));
    });
  }
  assert.match(css, /input:focus-visible \+ label/);
  assert.match(css, /#front:checked ~ svg \.back-copper/);
  assert.match(css, /#back:checked ~ svg \.front-copper/);
});

test('indicator estimates and the ideal RC plots agree with the stated component values', () => {
  const indicator = examples.find(html => html.includes('name="resistance"'));
  for (const ohms of [330, 680]) {
    const current = ((3.3 - 2) * 1000 / ohms).toFixed(2);
    assert.ok(indicator.includes(`${current} mA</b> estimated through D1 at ${ohms} Ω`));
  }
  const scope = examples.find(html => html.includes('name="analysis"'));
  const tau = 1000 * 100e-9;
  const cutoff = 1 / (2 * Math.PI * tau);
  assert.ok(scope.includes(`${(cutoff / 1000).toFixed(2)} kHz`));
  assert.ok(scope.includes(`${(3.3 * (1 - Math.exp(-1))).toFixed(2)} V at 100 µs`));
  // The chart spans 0 to 500 µs or 100 Hz to 100 kHz on a log scale.
  const curves = [...scope.matchAll(/<polyline class="plot-line" points="([^"]+)"/g)];
  assert.equal(curves.length, 2);
  curves.forEach(([, points], index) => {
    const samples = points.split(' ').map(pair => pair.split(',').map(Number));
    assert.equal(samples[0][0], 62);
    assert.equal(samples.at(-1)[0], 442);
    for (const [x, y] of samples) {
      const fraction = (x - 62) / 380;
      const time = fraction * 500e-6;
      const frequency = 100 * 1000 ** fraction;
      const expected = index === 0
        ? 18 + 160 * Math.exp(-time / tau)
        : 18 + 40 * Math.log10(1 + (frequency / cutoff) ** 2);
      assert.ok(Math.abs(y - expected) < 0.06, `chart ${index}, x=${x}`);
    }
  });
  assert.match(scope, /class="plot-line" d="M62 178L442 18"/);
});

test('the illustrated tour keeps model and import limits visible and uses local assets', () => {
  for (const phrase of ['SamacSys', 'ngspice', 'compatible SPICE models', 'separate copies',
    'Round-trip compatibility with Altium is not guaranteed', 'schematic and PCB PDFs',
    'GLB', 'STEP', 'local Model Context Protocol (MCP) bridge']) {
    assert.ok(tour.includes(phrase), phrase);
  }
  assert.doesNotMatch(tour, /<(?:script|iframe|form)\b|(?:src|href)="(?:https?:)?\/\//i);
  assert.doesNotMatch(css, /@import|url\(/i);
});

test('ViaCraft distinguishes beta access, local work and optional sharing', () => {
  for (const claim of ['open-source KiCad 10.0.6', 'Local editing works without an account',
    'separate SolidCraft 0.68.0 installation', 'Opt in to include', 'Live editing requires explicit setup',
    'Automatic telemetry is off by default', '1.5 mm overlap', '1.5 mm clear']) {
    assert.ok(tour.includes(claim), claim);
  }
  assert.ok(tour.includes('SolidCraft 0.68.0, an independent CAD editor'));
  assert.ok(page.includes('Commercial seats cover MB ViaCraft.'));
  assert.ok(!page.includes('MB SolidCraft'));
  for (const group of ['case-width', 'project-theme']) {
    const inputs = [...tour.matchAll(new RegExp('<input type="radio" name="' + group + '" id="([^"]+)"([^>]*)>', 'g'))];
    assert.equal(inputs.length, 2);
    assert.equal(inputs.filter(m => m[2].includes('checked')).length, 1);
    for (const m of inputs) assert.ok(tour.includes('<label for="' + m[1] + '">'));
  }
  const samples = [...tour.matchAll(/<img src="((?:timer-case|projects-)[^"]*\.png)" width="(\d+)" height="(\d+)"/g)];
  assert.equal(samples.length, 4);
  for (const [, name, width, height] of samples) {
    const png = readFileSync(path.join(__dirname, '..', 'mbviacraft', name));
    assert.equal(png.readUInt32BE(16), Number(width));
    assert.equal(png.readUInt32BE(20), Number(height));
  }
});

test('the public calculator and assembly links resolve to bundled guide topics', () => {
  const topics = read('docs/topics.js');
  for (const id of ['trace-current', 'solidcraft']) {
    assert.ok(page.includes('href="/mbviacraft/docs/#' + id + '"'));
    assert.ok(topics.includes('page("' + id + '",'));
  }
  assert.ok(topics.includes('data-trace-demo'));
  const guide = read('docs/ai-guide.md');
  assert.ok(read('llms.txt').includes('https://mbdesignswork.com/mbviacraft/docs/ai-guide.md'));
  assert.ok(page.includes('href="/mbviacraft/docs/ai-guide.md"'));
  assert.ok(topics.includes('href="ai-guide.md"'));
  for (const term of ['--require-allow-path', 'solidcraft_status', 'file.insert_gerber', '--check', '--codex']) {
    assert.ok(guide.includes(term), term);
  }
  assert.ok(read('docs/site.js').includes('mountTraceExample();'));
  assert.ok(page.includes('href="/mbviacraft/docs/"'));
  assert.ok(read('docs/index.html').includes('href="https://mbdesignswork.com/mbviacraft/"'));
});

test('commercial pricing shows the approved per-seat rates and a separate free first month', () => {
  const plans = page.split('id="pricing"')[1].split('</section>')[0];
  for (const [size, rate] of [['1–4', '$15.99'], ['5–100', '$19.99'], ['101+', '$39.99']]) {
    assert.ok(plans.includes(size + ' employees</small></dt><dd>' + rate + '</dd>'));
  }
  assert.ok(plans.includes('Personal, noncommercial work</small></dt><dd>Free</dd>'));
  assert.match(plans, /USD per seat per month after the free month/);
  assert.match(plans, /Joining the beta list won’t start a trial or charge you/);
  assert.match(plans, /href="#join-beta"/);
});
