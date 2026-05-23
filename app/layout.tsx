import type { Metadata } from 'next';
import { lora, onest, jetbrainsMono } from './fonts';
import './globals.css';

export const metadata: Metadata = {
  title: '5P · Защитный пакет — КВОИТ',
  description: 'Разбор встречи методом Минцберга.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ru"
      className={`${lora.variable} ${onest.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
