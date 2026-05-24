'use client';

// Ploy · Intro кадр (sprint 10).
// Первый кадр трека — заголовок секции с watermark-словом 'Ploy'
// в правой части. Статичный, без motion-обёрток. БЕЗ artefactных
// anchor-карточек в углу — это было артефактом sprint 4, удалено
// вместе с PloyHeaderSlide.

import type { PloyPinScene as PloyPinSceneData } from '@/cases/_types';
import { renderInline } from '@/lib/renderInline';

type IntroData = PloyPinSceneData['introFrame'];

export function IntroFrame({ intro }: { intro: IntroData }) {
  return (
    <article className="ploy-pin__intro">
      <span className="ploy-pin__intro-bg" aria-hidden="true">
        {intro.bg}
      </span>

      <div className="ploy-pin__intro-inner">
        <p className="ploy-pin__intro-label">{intro.label}</p>

        <h2 id="ploy-heading" className="ploy-pin__intro-title">
          {renderInline(intro.title)}
        </h2>

        <p className="ploy-pin__intro-lede">{intro.lede}</p>

        <p className="ploy-pin__intro-cta">{intro.cta}</p>
      </div>
    </article>
  );
}
