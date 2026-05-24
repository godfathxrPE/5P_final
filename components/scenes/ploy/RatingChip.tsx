'use client';

// Ploy · Rating chip (sprint 10).
// Слева под label «Ход · NN», БЕЗ рамки, БЕЗ заливки — тише, чем
// status-pill. Текст ниже на 1px (10 vs 11) — типографическая
// иерархия: status — главный сигнал, rating — дополнительный.
// Цвета rating и status могут совпадать у одного хода (ok+hi оба
// зелёные); это ожидаемо, оба сигнала независимы.

import type { PloyRating } from '@/cases/_types';

const RATING_ICON: Record<PloyRating['kind'], string> = {
  hi: '↗',
  mid: '→',
  rsv: '·',
  imp: '★',
};

export function RatingChip({ rating }: { rating: PloyRating }) {
  return (
    <div
      className={`ploy-pin__rating ploy-pin__rating--${rating.kind}`}
      aria-label={`Эффективность: ${rating.text}`}
    >
      <span aria-hidden="true" className="ploy-pin__rating-icon">
        {RATING_ICON[rating.kind]}
      </span>
      <span>{rating.text}</span>
    </div>
  );
}
