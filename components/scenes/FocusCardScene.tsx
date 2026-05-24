'use client';

// Сцена 14 — Focus-Card (sprint 9).
// Первая интерактивная сцена кейса. Dual-column композиция: зелёная
// «6 — усилило» слева, активная карточка по центру, карминная «2 —
// ослабило» справа. Карточка автоматически переключается каждые 5
// секунд + по клику на любую из 8 fdot-точек снизу. При смене
// activeIndex таймер пересоздаётся автоматически (effect зависит от
// activeIndex), поэтому отдельной isPaused-логики не требуется.
//
// Side numbers диммируются в зависимости от типа активной карты:
// на plus-карточке яркая зелёная, диммированная карминная — и наоборот.
//
// prefers-reduced-motion отключает autoplay (требование WCAG для
// автопроигрывающегося контента). Юзер по-прежнему может переключаться
// кликами по fdot-кнопкам.

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import type { FocusCardScene as FocusCardSceneData } from '@/cases/_types';
import { renderInline } from '@/lib/renderInline';
import { SideNumber } from './focus/SideNumber';
import { FocusCard } from './focus/FocusCard';
import { NavDots } from './focus/NavDots';

const AUTOPLAY_INTERVAL = 5000;

type Props = {
  scene: FocusCardSceneData;
  index: number;
  total: number;
};

export function FocusCardScene({ scene, index, total }: Props) {
  const prefersReducedMotion = useReducedMotion();
  const itemCount = scene.items.length;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % itemCount);
    }, AUTOPLAY_INTERVAL);
    return () => clearTimeout(timer);
  }, [activeIndex, prefersReducedMotion, itemCount]);

  const activeItem = scene.items[activeIndex];
  const activeKind = activeItem.kind;

  const counterMono = `${String(scene.step).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  return (
    <section
      data-step={scene.step}
      aria-labelledby="focus-heading"
      className="scene-focus-card"
    >
      <div className="focus-card__watermark" aria-hidden="true">
        <span>±</span>
      </div>

      <header className="focus-card__header">
        <p className="focus-card__marker">
          <em>{scene.marker.em}</em>
          <span>{scene.marker.text}</span>
        </p>
        <span className="focus-card__counter-mono">{counterMono}</span>
      </header>

      <div className="focus-card__body">
        <div className="focus-card__top">
          <p className="focus-card__kicker">{scene.kicker}</p>
          <h2 id="focus-heading" className="focus-card__title">
            {renderInline(scene.title)}
          </h2>
        </div>

        <div className="focus-card__stage">
          <SideNumber
            value={scene.plusCount}
            label="— усилило"
            tone="green"
            align="start"
            isDimmed={activeKind === 'minus'}
          />

          <FocusCard item={activeItem} index={activeIndex} total={itemCount} />

          <SideNumber
            value={scene.minusCount}
            label="— ослабило"
            tone="red"
            align="end"
            isDimmed={activeKind === 'plus'}
          />
        </div>

        <NavDots
          items={scene.items}
          activeIndex={activeIndex}
          onSelect={setActiveIndex}
          hint={scene.hint}
        />
      </div>

      <footer className="focus-card__footer">
        <span />
        <span>{scene.name} · Summary</span>
      </footer>
    </section>
  );
}
