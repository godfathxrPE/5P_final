// scripts/fetch-fonts.mjs
// Скачивает .woff2 шрифты с Google Fonts CSS API.
// Запуск: node scripts/fetch-fonts.mjs

import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

// User-Agent современного браузера — нужен чтобы Google вернул .woff2, а не .ttf
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';

const FONTS = [
  {
    family: 'Lora',
    css: 'https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&display=swap&subset=latin,cyrillic',
  },
  {
    family: 'Onest',
    css: 'https://fonts.googleapis.com/css2?family=Onest:wght@300;400;500;600;700&display=swap&subset=latin,cyrillic',
  },
  {
    family: 'JetBrains+Mono',
    css: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500&display=swap&subset=latin,cyrillic',
  },
];

const OUT_DIR = join(process.cwd(), 'public', 'fonts');
await mkdir(OUT_DIR, { recursive: true });

for (const font of FONTS) {
  console.log(`\n→ ${font.family}`);
  const cssRes = await fetch(font.css, { headers: { 'User-Agent': UA } });
  const css = await cssRes.text();

  // Парсим все url(...) → .woff2 + предшествующий @font-face блок
  const blocks = css.split('@font-face').slice(1);
  for (const block of blocks) {
    const subsetMatch = block.match(/\/\* (\w+) \*\//);
    const subset = subsetMatch ? subsetMatch[1] : 'unknown';
    if (!['latin', 'cyrillic'].includes(subset)) continue;

    const urlMatch = block.match(/url\((https:\/\/[^)]+\.woff2)\)/);
    const weightMatch = block.match(/font-weight:\s*(\d+)/);
    const styleMatch = block.match(/font-style:\s*(\w+)/);
    if (!urlMatch || !weightMatch) continue;

    const url = urlMatch[1];
    const weight = weightMatch[1];
    const style = styleMatch ? styleMatch[1] : 'normal';
    const styleSuffix = style === 'italic' ? '-italic' : '';

    const family = font.family.replace('+', '');
    const filename = `${family}-${weight}${styleSuffix}-${subset}.woff2`;
    const filepath = join(OUT_DIR, filename);

    const fontRes = await fetch(url);
    const buf = Buffer.from(await fontRes.arrayBuffer());
    await writeFile(filepath, buf);
    console.log(`  ✓ ${filename} (${(buf.length / 1024).toFixed(1)} KB)`);
  }
}

console.log('\n✓ Готово. Файлы в public/fonts/');
