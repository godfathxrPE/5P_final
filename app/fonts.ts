// app/fonts.ts
// Локальные шрифты через next/font/local.
// Преимущества: нет внешних DNS-lookup, контроль subset, лучший LCP.

import localFont from 'next/font/local';

export const lora = localFont({
  src: [
    { path: '../public/fonts/Lora-400-latin.woff2',           weight: '400', style: 'normal' },
    { path: '../public/fonts/Lora-400-cyrillic.woff2',        weight: '400', style: 'normal' },
    { path: '../public/fonts/Lora-500-latin.woff2',           weight: '500', style: 'normal' },
    { path: '../public/fonts/Lora-500-cyrillic.woff2',        weight: '500', style: 'normal' },
    { path: '../public/fonts/Lora-600-latin.woff2',           weight: '600', style: 'normal' },
    { path: '../public/fonts/Lora-600-cyrillic.woff2',        weight: '600', style: 'normal' },
    { path: '../public/fonts/Lora-700-latin.woff2',           weight: '700', style: 'normal' },
    { path: '../public/fonts/Lora-700-cyrillic.woff2',        weight: '700', style: 'normal' },
    { path: '../public/fonts/Lora-400-italic-latin.woff2',    weight: '400', style: 'italic' },
    { path: '../public/fonts/Lora-400-italic-cyrillic.woff2', weight: '400', style: 'italic' },
    { path: '../public/fonts/Lora-500-italic-latin.woff2',    weight: '500', style: 'italic' },
    { path: '../public/fonts/Lora-500-italic-cyrillic.woff2', weight: '500', style: 'italic' },
    { path: '../public/fonts/Lora-600-italic-latin.woff2',    weight: '600', style: 'italic' },
    { path: '../public/fonts/Lora-600-italic-cyrillic.woff2', weight: '600', style: 'italic' },
    { path: '../public/fonts/Lora-700-italic-latin.woff2',    weight: '700', style: 'italic' },
    { path: '../public/fonts/Lora-700-italic-cyrillic.woff2', weight: '700', style: 'italic' },
  ],
  variable: '--font-lora',
  display: 'swap',
  preload: true,
});

export const onest = localFont({
  src: [
    { path: '../public/fonts/Onest-300-latin.woff2',    weight: '300', style: 'normal' },
    { path: '../public/fonts/Onest-300-cyrillic.woff2', weight: '300', style: 'normal' },
    { path: '../public/fonts/Onest-400-latin.woff2',    weight: '400', style: 'normal' },
    { path: '../public/fonts/Onest-400-cyrillic.woff2', weight: '400', style: 'normal' },
    { path: '../public/fonts/Onest-500-latin.woff2',    weight: '500', style: 'normal' },
    { path: '../public/fonts/Onest-500-cyrillic.woff2', weight: '500', style: 'normal' },
    { path: '../public/fonts/Onest-600-latin.woff2',    weight: '600', style: 'normal' },
    { path: '../public/fonts/Onest-600-cyrillic.woff2', weight: '600', style: 'normal' },
    { path: '../public/fonts/Onest-700-latin.woff2',    weight: '700', style: 'normal' },
    { path: '../public/fonts/Onest-700-cyrillic.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-onest',
  display: 'swap',
  preload: true,
});

export const jetbrainsMono = localFont({
  src: [
    { path: '../public/fonts/JetBrainsMono-300-latin.woff2',    weight: '300', style: 'normal' },
    { path: '../public/fonts/JetBrainsMono-300-cyrillic.woff2', weight: '300', style: 'normal' },
    { path: '../public/fonts/JetBrainsMono-400-latin.woff2',    weight: '400', style: 'normal' },
    { path: '../public/fonts/JetBrainsMono-400-cyrillic.woff2', weight: '400', style: 'normal' },
    { path: '../public/fonts/JetBrainsMono-500-latin.woff2',    weight: '500', style: 'normal' },
    { path: '../public/fonts/JetBrainsMono-500-cyrillic.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  preload: false,
});
