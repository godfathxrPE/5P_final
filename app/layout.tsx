// app/layout.tsx
// Шрифты подключаются через @font-face в styles/fonts.css.
// Здесь — preload критичных файлов для уменьшения FOUT/CLS.

import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '5P · Защитный пакет — КВОИТ',
  description: 'Разбор встречи методом Минцберга.',
};

// Критичные шрифты для первого экрана (hero + первые divider).
// Onest 400 — body. Onest 500 — markers. Lora 500 — заголовки.
// Latin + cyrillic, потому что hero содержит и то и другое.
const PRELOAD_FONTS = [
  '/fonts/Onest-400-latin.woff2',
  '/fonts/Onest-400-cyrillic.woff2',
  '/fonts/Onest-500-latin.woff2',
  '/fonts/Onest-500-cyrillic.woff2',
  '/fonts/Lora-500-latin.woff2',
  '/fonts/Lora-500-cyrillic.woff2',
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <head>
        {PRELOAD_FONTS.map((href) => (
          <link
            key={href}
            rel="preload"
            href={href}
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
        ))}
      </head>
      <body>{children}</body>
    </html>
  );
}
