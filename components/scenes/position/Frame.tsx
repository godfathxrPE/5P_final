'use client';

// Position · Asymmetric editorial кадр (sprint 8.2).
// Title слева (max-width 60%), status-pill штампом в правом верхнем,
// watermark цифрой в правом нижнем углу. Композиция — главное
// архитектурное изменение Position в этом спринте: отказ от
// центрированного «прямоугольника в пустоте» в пользу editorial-сетки.
//
// Кадр статичен, без motion-обёрток: движение даёт родительский Track.

import type { PinHorizontalScene as PinHorizontalSceneData } from '@/cases/_types';
import { renderInline } from '@/lib/renderInline';
import { StatusPill } from './StatusPill';

type FrameData = PinHorizontalSceneData['frames'][number];

type Props = {
  frame: FrameData;
};

export function Frame({ frame }: Props) {
  return (
    <article className="position-pin__frame">
      <span className="position-pin__frame-bg" aria-hidden="true">
        {frame.bg}
      </span>

      <div className="position-pin__frame-content">
        <div className="position-pin__frame-top">
          <p className="position-pin__frame-label">
            {frame.labelMain} · {frame.idx}
          </p>
          <StatusPill status={frame.status} />
        </div>

        <div className="position-pin__frame-main">
          <h3 className="position-pin__title">
            {renderInline(frame.title)}
          </h3>

          <figure className="position-pin__proof">
            <blockquote>{frame.proof}</blockquote>
          </figure>

          <p className="position-pin__note">{frame.note}</p>
        </div>
      </div>
    </article>
  );
}
