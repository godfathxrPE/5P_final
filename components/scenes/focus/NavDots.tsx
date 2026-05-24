'use client';

// Focus-Card · навигация по 8 точкам (sprint 9).
// Каждая точка — настоящая <button> (a11y критично для интерактива).
// Между последней plus-точкой и первой minus-точкой — вертикальный
// разделитель (визуальная группировка). Hint в правой части прижат
// через margin-left:auto.

import { Fragment } from 'react';
import type { FocusCardScene as FocusCardSceneData } from '@/cases/_types';

type Item = FocusCardSceneData['items'][number];

type Props = {
  items: Item[];
  activeIndex: number;
  onSelect: (index: number) => void;
  hint: string;
};

export function NavDots({ items, activeIndex, onSelect, hint }: Props) {
  const firstMinusIndex = items.findIndex((it) => it.kind === 'minus');

  return (
    <nav className="focus-card__nav" aria-label="Навигация по точкам резюме">
      <span className="focus-card__nav-label">Все восемь точек:</span>

      {items.map((item, i) => {
        const isActive = i === activeIndex;
        const tone = item.kind === 'plus' ? 'green' : 'red';
        const ariaPrefix = item.kind === 'plus' ? 'усилило' : 'ослабило';
        const showSeparator = firstMinusIndex !== -1 && i === firstMinusIndex;

        return (
          <Fragment key={i}>
            {showSeparator && (
              <span aria-hidden="true" className="focus-card__fdot-sep" />
            )}

            <button
              type="button"
              onClick={() => onSelect(i)}
              aria-label={`Точка ${i + 1}: ${ariaPrefix}`}
              aria-current={isActive ? 'step' : undefined}
              className={`focus-card__fdot focus-card__fdot--${tone}${
                isActive ? ' is-active' : ''
              }`}
            >
              <span className="focus-card__fdot-dot" aria-hidden="true" />
              <span>{String(i + 1).padStart(2, '0')}</span>
            </button>
          </Fragment>
        );
      })}

      <span className="focus-card__hint">{hint}</span>
    </nav>
  );
}
