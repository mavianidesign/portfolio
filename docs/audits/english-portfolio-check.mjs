// Uso: node docs/audits/english-portfolio-check.mjs. Confere pares PT/EN, links e currículo em inglês.
import fs from 'node:fs';
import path from 'node:path';

const root = 'https://mavianidesign.github.io/portfolio/';
const pairs = [
  ['index.html', 'en/index.html', root, `${root}en/index.html`],
  ['projetos/jornadas-guiadas.html', 'en/projects/guided-journeys.html', `${root}projetos/jornadas-guiadas.html`, `${root}en/projects/guided-journeys.html`],
  ['projetos/design-system.html', 'en/projects/design-system.html', `${root}projetos/design-system.html`, `${root}en/projects/design-system.html`],
  ['projetos/web-design.html', 'en/projects/web-design.html', `${root}projetos/web-design.html`, `${root}en/projects/web-design.html`],
  ['projetos/inovacoes-disruptivas.html', 'en/projects/disruptive-innovations.html', `${root}projetos/inovacoes-disruptivas.html`, `${root}en/projects/disruptive-innovations.html`],
];
let errors = 0;
function assert(condition, message) {
  if (!condition) { console.error(`FAIL ${message}`); errors++; }
}
function values(html, attribute) {
  return [...html.matchAll(new RegExp(`\\s${attribute}="([^"]+)"`, 'g'))].map((match) => match[1]);
}
function localLinks(file, html) {
  const references = [...html.matchAll(/\b(?:href|src|poster)="([^"]+)"/g)].map((match) => match[1]);
  for (const match of html.matchAll(/\bsrcset="([^"]+)"/g)) {
    references.push(...match[1].split(',').map((candidate) => candidate.trim().split(/\s+/)[0]));
  }
  for (const reference of references) {
    if (/^(?:https?:|mailto:|data:)/.test(reference)) continue;
    const [relative, hash] = reference.split('#');
    const target = path.resolve(path.dirname(file), decodeURIComponent(relative || path.basename(file)));
    assert(fs.existsSync(target), `${file}: missing ${reference}`);
    if (hash && fs.existsSync(target) && target.endsWith('.html')) {
      const targetHtml = fs.readFileSync(target, 'utf8');
      assert(values(targetHtml, 'id').includes(hash), `${file}: missing destination #${hash} in ${reference}`);
    }
  }
}
for (const [ptFile, enFile, ptUrl, enUrl] of pairs) {
  const pt = fs.readFileSync(ptFile, 'utf8');
  const en = fs.readFileSync(enFile, 'utf8');
  assert(/<html lang="pt-BR">/.test(pt), `${ptFile}: lang`);
  assert(/<html lang="en-US">/.test(en), `${enFile}: lang`);
  assert(values(pt, 'id').join('|') === values(en, 'id').join('|'), `${enFile}: section IDs differ`);
  for (const attribute of ['data-motion', 'data-motion-group', 'data-motion-section']) {
    assert(values(pt, attribute).join('|') === values(en, attribute).join('|'), `${enFile}: ${attribute} hooks differ`);
  }
  assert((pt.match(/\sdata-motion-split(?=[\s>])/g) || []).length === (en.match(/\sdata-motion-split(?=[\s>])/g) || []).length, `${enFile}: text split hooks differ`);
  for (const [file, html, url, locale] of [[ptFile, pt, ptUrl, 'pt_BR'], [enFile, en, enUrl, 'en_US']]) {
    assert(html.includes(`<link rel="canonical" href="${url}">`), `${file}: canonical`);
    assert(html.includes(`<link rel="alternate" hreflang="pt-BR" href="${ptUrl}">`), `${file}: pt alternate`);
    assert(html.includes(`<link rel="alternate" hreflang="en-US" href="${enUrl}">`), `${file}: en alternate`);
    assert(html.includes(`<meta property="og:locale" content="${locale}">`), `${file}: OG locale`);
    assert((html.match(/class="language-switcher"/g) || []).length === 1, `${file}: language switcher`);
    const currentLanguage = locale === 'en_US' ? 'English' : 'Português';
    assert(html.includes(`<span class="language-switcher__label">${currentLanguage}</span>`), `${file}: expanded language label`);
    localLinks(file, html);
  }
  console.log(`PASS ${ptFile} ↔ ${enFile}`);
}
const cv = fs.readFileSync('assets/doc/Mateus_Aviani_Product_Designer_EN.pdf');
assert(cv.subarray(0, 8).toString() === '%PDF-1.4', 'English CV PDF header');
assert(cv.length > 10000, 'English CV PDF size');
assert((cv.toString('latin1').match(/\/Type\s*\/Page\b/g) || []).length === 1, 'English CV must fit one page');
console.log(`${errors ? 'FAIL' : 'PASS'} ${errors} errors`);
if (errors) process.exitCode = 1;
