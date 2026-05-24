'use client';

// Pattern · Intro кадр (sprint 8.1).
// Первый кадр трека — заголовок секции. Watermark — слово 'Pattern' (а
// не цифра), композиция: label сверху, italic-title по центру vertical,
// cta снизу. Статичный, без собственной анимации.

import type { PatternsPinScene as PatternsPinSceneData } from '@/cases/_types';
import { renderInline } from '@/lib/renderInline';

type IntroData = PatternsPinSceneData['introFrame'];

export function IntroFrame({ intro }: { intro: IntroData }) {
  return (
    <article className="patterns-pin__intro">
      <span className="patterns-pin__intro-bg" aria-hidden="true">
        {intro.bg}
      </span>

      <p className="patterns-pin__intro-label">{intro.label}</p>

      <h2 id="pattern-heading" className="patterns-pin__intro-title">
        {renderInline(intro.title)}
      </h2>

      <p className="patterns-pin__intro-cta">{intro.cta}</p>
    </article>
  );
}
