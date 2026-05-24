'use client';

// Pattern · Two-column кадр (sprint 8.1).
// Статичный кадр внутри трека: никакой собственной анимации, никаких
// motion-обёрток. Двигается только родитель Track.tsx. Композиция —
// та же, что была в sprint 6.1: watermark + left (label/num/label) +
// right (quote/reply/verdict).

import type { PatternsPinScene as PatternsPinSceneData } from '@/cases/_types';
import { VerdictPill } from './VerdictPill';

type FrameData = PatternsPinSceneData['frames'][number];

type Props = {
  frame: FrameData;
  total: number;
};

export function Frame({ frame, total }: Props) {
  const totalNum = String(total).padStart(2, '0');

  return (
    <article className="patterns-pin__frame">
      <span className="patterns-pin__frame-bg" aria-hidden="true">
        {frame.bg}
      </span>

      <div className="patterns-pin__left">
        <p className="patterns-pin__label">{frame.label1}</p>

        <div className="patterns-pin__number">
          <span>{frame.idx}</span>
          <span className="patterns-pin__number-of">/ {totalNum}</span>
        </div>

        <p className="patterns-pin__label">{frame.label2}</p>
      </div>

      <div className="patterns-pin__right">
        <blockquote className="patterns-pin__quote">{frame.quote}</blockquote>

        <p className="patterns-pin__reply">{frame.reply}</p>

        <VerdictPill verdict={frame.verdict} />
      </div>
    </article>
  );
}
