import fs from 'node:fs';
import path from 'node:path';

const expected = [
  ['spaces-title', 'Herói', 'Hero', 'heroi-sem-borda.jpg'],
  ['meira-title', 'Governante', 'Ruler', 'governante-sem-borda.jpg'],
  ['websellers-title', 'Sábio', 'Sage', 'sabia-sem-borda.jpg'],
  ['time-title', 'Pessoa Comum', 'Everyperson', 'comum-sem-borda.jpg'],
  ['born-title', 'Explorador', 'Explorer', 'exploradora-sem-borda.jpg'],
  ['center-air-title', 'Cuidador', 'Caregiver', 'cuidador-sem-borda.jpg'],
];
const cardMeta = new Map([
  ['spaces-title', ['X', 'O HERÓI']],
  ['meira-title', ['VII', 'O GOVERNANTE']],
  ['websellers-title', ['II', 'A SÁBIA']],
  ['time-title', ['V', 'O COMUM']],
  ['born-title', ['IV', 'A EXPLORADORA']],
  ['center-air-title', ['III', 'O CUIDADOR']],
]);
const assetDirectory = 'assets/images/web-design/arquetipos';
const failures = [];

function checkImage(name, width, height) {
  const file = path.join(assetDirectory, name);
  if (!fs.existsSync(file)) { failures.push(`Imagem ausente: ${file}`); return; }
  const buffer = fs.readFileSync(file);
  let dimensions;
  for (let offset = 2; offset < buffer.length;) {
    if (buffer[offset] !== 0xff) { offset += 1; continue; }
    const marker = buffer[offset + 1];
    const length = buffer.readUInt16BE(offset + 2);
    if ([0xc0, 0xc1, 0xc2, 0xc3, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf].includes(marker)) {
      dimensions = [buffer.readUInt16BE(offset + 7), buffer.readUInt16BE(offset + 5)];
      break;
    }
    offset += 2 + length;
  }
  if (dimensions?.[0] !== width || dimensions?.[1] !== height) {
    failures.push(`Dimensões incorretas: ${file}`);
  }
}

checkImage('costas.jpg', 1024, 2000);
expected.forEach((record) => checkImage(record[3], 1024, 2000));
const ornament = path.join(assetDirectory, 'bordas-arabesco.png');
if (!fs.existsSync(ornament)) failures.push(`Imagem ausente: ${ornament}`);
else {
  const png = fs.readFileSync(ornament);
  if (png.readUInt32BE(16) !== 1024 || png.readUInt32BE(20) !== 2000 || png[25] !== 6) {
    failures.push(`A moldura precisa ser PNG RGBA de 1024 × 2000: ${ornament}`);
  }
}

for (const [file, language] of [['projetos/web-design.html', 'pt'], ['en/projects/web-design.html', 'en']]) {
  const html = fs.readFileSync(file, 'utf8');
  const sections = [...html.matchAll(/<section class="web-design-personality" data-project="([^"]+)"[\s\S]*?<\/section>/g)];
  if (sections.length !== 6) failures.push(`${file}: ${sections.length} seções, esperadas 6`);
  for (const [id, ptName, enName, image] of expected) {
    const section = sections.find((match) => match[1] === id)?.[0];
    if (!section) { failures.push(`${file}: seção ausente ${id}`); continue; }
    const start = html.indexOf(`<h2 id="${id}"`);
    const article = html.slice(start, html.indexOf('</article>', start));
    const palette = article.match(/<div class="web-design-project__palette"[^>]*>([\s\S]*?)<\/div>\s*<div class="web-design-personality__radar">/)?.[1];
    const swatches = [...(palette ?? '').matchAll(/<div class="web-design-project__swatch">[\s\S]*?<strong>#([0-9A-F]{6})<\/strong>[\s\S]*?<i style="--swatch-color:#([0-9A-F]{6})">/g)];
    if (swatches.length !== 6 || swatches.some((swatch) => swatch[1] !== swatch[2])) failures.push(`${file}: paleta com menos de seis cores ou código divergente em ${id}`);
    const scoreEntries = [...article.matchAll(/<li data-score="(\d)">([^<]+)<\/li>/g)];
    if (scoreEntries.length !== 6 || scoreEntries.some(([, value, label]) => {
      const score = Number(value);
      return score < 0 || score > 5 || !label.trim().endsWith(`${score}/5`);
    })) failures.push(`${file}: notas incorretas em ${id}`);
    if (!article.includes('web-design-personality__radar') || article.includes('web-design-project__device')) failures.push(`${file}: posição do radar incorreta em ${id}`);
    if (!section.includes(`<h4 tabindex="-1">${language === 'pt' ? ptName : enName}</h4>`)) failures.push(`${file}: arquétipo incorreto em ${id}`);
    if (!section.includes(`/${image}"`)) failures.push(`${file}: arte incorreta em ${id}`);
    const [number, label] = cardMeta.get(id);
    if (!section.includes('/bordas-arabesco.png"') || !section.includes(`data-card-number="${number}"`) || !section.includes(`data-card-label="${label}"`)) failures.push(`${file}: moldura ou rótulos ausentes em ${id}`);
    if (!html.includes(`<h2 id="${id}"`)) failures.push(`${file}: âncora ausente ${id}`);
  }
  if (!html.includes('js/web-design-personality.js')) failures.push(`${file}: script ausente`);
}

if (failures.length) {
  failures.forEach((failure) => console.error(`FAIL ${failure}`));
  process.exitCode = 1;
} else {
  console.log('PASS radar, 36 notas, 6 paletas e 6 arquétipos em camadas PT/EN; 7 JPGs e moldura PNG de 1024×2000');
}
