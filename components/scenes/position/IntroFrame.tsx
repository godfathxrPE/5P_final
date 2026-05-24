'use client';

// Position · Intro кадр (sprint 8.2).
// Первый кадр трека — заголовок секции с watermark-словом 'Position'
// в правой части. Статичный, без motion-обёрток. Layout центрированный
// vertical: label → title → lede → cta в inner-блоке с max-width 980px
// (правило памяти про крупный serif с кириллицей — не используем ch).

import type { PinHorizontalScene as PinHorizontalSceneData } from '@/cases/_types';
import { renderInline } from '@/lib/renderInline';

type IntroData = PinHorizontalSceneData['introFrame'];

export function IntroFrame({ intro }: { intro: IntroData }) {
  return (
    <article className="position-pin__intro">
      <span className="position-pin__intro-bg" aria-hidden="true">
        {intro.bg}
      </span>

      <div className="position-pin__intro-inner">
        <p className="position-pin__intro-label">{intro.label}</p>

        <h2 id="position-heading" className="position-pin__intro-title">
          {renderInline(intro.title)}
        </h2>

        <p className="position-pin__intro-lede">{intro.lede}</p>

        <p className="position-pin__intro-cta">{intro.cta}</p>
      </div>
    </article>
  );
}
