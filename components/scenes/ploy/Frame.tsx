'use client';

// Ploy · Asymmetric editorial кадр хода (sprint 10).
// Слева сверху: label «Ход · NN» + RatingChip (тихий, без рамки).
// Справа сверху: StatusPill (штамп, с рамкой).
// Слева по центру: title + proof + note (max-width 60%).
// Watermark цифры — в правом нижнем углу.
//
// Два независимых визуальных сигнала status и rating; цвета могут
// совпадать у одного хода (например ok + hi оба зелёные) — это
// ожидаемо, оба считываются параллельно.
//
// Кадр статичен, без motion-обёрток: движение даёт родительский Track.

import type { PloyMove } from '@/cases/_types';
import { renderInline } from '@/lib/renderInline';
import { StatusPill } from './StatusPill';
import { RatingChip } from './RatingChip';

type Props = {
  move: PloyMove;
};

export function Frame({ move }: Props) {
  return (
    <article className="ploy-pin__frame">
      <span className="ploy-pin__frame-bg" aria-hidden="true">
        {move.bg}
      </span>

      <div className="ploy-pin__frame-content">
        <div className="ploy-pin__frame-top">
          <div className="ploy-pin__frame-toplabel">
            <p className="ploy-pin__frame-label">
              {move.labelMain} · {move.idx}
            </p>
            <RatingChip rating={move.rating} />
          </div>

          <StatusPill status={move.status} />
        </div>

        <div className="ploy-pin__frame-main">
          <h3 className="ploy-pin__title">{renderInline(move.title)}</h3>

          <figure className="ploy-pin__proof">
            <blockquote>{move.proof}</blockquote>
          </figure>

          <p className="ploy-pin__note">{move.note}</p>
        </div>
      </div>
    </article>
  );
}
