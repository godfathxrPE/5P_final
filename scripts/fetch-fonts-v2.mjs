// scripts/fetch-fonts-v2.mjs
// Версия 2: запрос Google Fonts CSS API с актуальным Chrome User-Agent,
// парсинг ВСЕХ @font-face блоков, сохранение с предсказуемыми именами.
//
// Отличие от v1: используем CSS2 API (новый), который отдаёт variable-fonts
// и актуальные версии. Запуск:
//   node scripts/fetch-fonts-v2.mjs
//
// После запуска: файлы в public/fonts/ перезаписаны актуальными версиями.

import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

// User-Agent современного Chrome — критично для получения .woff2
// (старые User-Agent получают .ttf или .woff).
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const FONTS = [
  {
    family: 'Lora',
    cssUrl: 'https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&display=swap',
  },
  {
    family: 'Onest',
    cssUrl: 'https://fonts.googleapis.com/css2?family=Onest:wght@300;400;500;600;700&display=swap',
  },
  {
    family: 'JetBrainsMono',
    cssUrl: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500&display=swap',
  },
];

const OUT_DIR = join(process.cwd(), 'public', 'fonts');
await mkdir(OUT_DIR, { recursive: true });

for (const font of FONTS) {
  console.log(`\n→ ${font.family}`);

  // 1. Скачиваем CSS — Google вернёт @font-face блоки для latin, cyrillic и других subsets.
  const cssRes = await fetch(font.cssUrl, { headers: { 'User-Agent': UA } });
  if (!cssRes.ok) {
    console.error(`  ✗ CSS request failed: ${cssRes.status}`);
    continue;
  }
  const css = await cssRes.text();

  // 2. Парсим CSS на блоки @font-face.
  // Каждый блок выглядит примерно так:
  //   /* cyrillic */
  //   @font-face {
  //     font-family: 'Lora';
  //     font-style: normal;
  //     font-weight: 500;
  //     font-display: swap;
  //     src: url(https://fonts.gstatic.com/s/lora/v37/...) format('woff2');
  //     unicode-range: U+0301, U+0400-045F, ...
  //   }
  //
  // Регекс ловит блоки с предшествующим subset-комментарием.

  const blockRegex = /\/\*\s*([\w-]+)\s*\*\/\s*@font-face\s*\{([^}]+)\}/g;
  let match;
  let savedCount = 0;

  while ((match = blockRegex.exec(css)) !== null) {
    const subset = match[1];           // "latin" | "cyrillic" | ...
    const block = match[2];

    // Берём только latin и cyrillic — остальные subsets (vietnamese, greek) нам не нужны.
    if (subset !== 'latin' && subset !== 'cyrillic') continue;

    // Извлекаем поля из блока.
    const urlMatch = block.match(/url\((https:\/\/[^)]+\.woff2)\)/);
    const weightMatch = block.match(/font-weight:\s*(\d+)/);
    const styleMatch = block.match(/font-style:\s*(\w+)/);

    if (!urlMatch || !weightMatch) continue;

    const url = urlMatch[1];
    const weight = weightMatch[1];
    const style = styleMatch ? styleMatch[1] : 'normal';
    const styleSuffix = style === 'italic' ? '-italic' : '';

    // Имя файла: Lora-500-italic-cyrillic.woff2 (формат как в спринте 1).
    const filename = `${font.family}-${weight}${styleSuffix}-${subset}.woff2`;
    const filepath = join(OUT_DIR, filename);

    // Качаем сам .woff2.
    const fontRes = await fetch(url);
    if (!fontRes.ok) {
      console.error(`  ✗ Font fetch failed for ${filename}: ${fontRes.status}`);
      continue;
    }
    const buf = Buffer.from(await fontRes.arrayBuffer());
    await writeFile(filepath, buf);
    savedCount++;
    console.log(`  ✓ ${filename} (${(buf.length / 1024).toFixed(1)} KB)`);
  }

  console.log(`  Saved ${savedCount} files for ${font.family}`);
}

console.log('\n✓ Done. Files in public/fonts/');
console.log('Compare sizes:');
console.log('  Old Lora 500 latin: ~20 KB');
console.log('  New Lora 500 latin: ~40 KB (v37, updated 2024-2025)');
