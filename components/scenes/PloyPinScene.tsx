'use client';

// components/scenes/PloyPinScene.tsx
// Сцена 09 — Ploy. Пять вертикальных слайдов (~100vh каждый):
//   1) Заголовок группы Ploy + анкер из 3 карт.
//   2-5) По одному слайду на rating-группу (hi/mid/rsv/imp).
// Карты лежат рубашкой вверх (цвет группы + символ); при попадании
// слайда в viewport переворачиваются по очереди через CSS transition
// с inline transition-delay (zero JS-runtime для самой анимации).

import { useRef, type CSSProperties } from 'react';
import { useInView } from 'framer-motion';
import type { PloyPinScene as PloyPinSceneData, PloyMove } from '@/cases/_types';
import { renderInline } from '@/lib/renderInline';

// ────────────────────────────────────────────────────────────────
// GROUP CONFIG — порядок и метаданные групп
// ────────────────────────────────────────────────────────────────
type GroupKind = 'hi' | 'mid' | 'rsv' | 'imp';

const GROUPS: Array<{
  kind: GroupKind;
  watermark: string;
  title: string;
  description: string;
}> = [
  {
    kind: 'hi',
    watermark: 'Произнесено',
    title: 'Пять реализованных ходов',
    description: 'Эти ходы прозвучали в переговорах и сработали по назначению.',
  },
  {
    kind: 'mid',
    watermark: 'Частично',
    title: 'Три хода — частичный успех',
    description: 'Прозвучали, но дали неполный результат — доработать к следующей встрече.',
  },
  {
    kind: 'rsv',
    watermark: 'Резерв',
    title: 'Два хода в резерве',
    description: 'Подготовлены, но не понадобились — основные ходы сработали раньше.',
  },
  {
    kind: 'imp',
    watermark: 'Импровизация',
    title: 'Один ход — не из плана',
    description: 'Не входил в стратегию, но усилил Position по ходу разговора.',
  },
];

// ────────────────────────────────────────────────────────────────
// TIMING — точка тюнинга ритма
// ────────────────────────────────────────────────────────────────
const TIMING = {
  staggerDelay: 0.18,     // задержка между картами, s
  initialDelay: 0.2,      // задержка от попадания в viewport, s
} as const;

// ────────────────────────────────────────────────────────────────
// CARD GEOMETRY — раскладка карт зависит от количества
// ────────────────────────────────────────────────────────────────
function getCardLayout(index: number, total: number) {
  if (total === 1) return { x: 0, rotation: 0, scale: 1.08 };

  // Симметричный расклад вокруг центра. center = (total-1)/2;
  // t — смещение карты от центра в шагах (целое или полу-целое).
  const center = (total - 1) / 2;
  const t = index - center;

  // Шаг и угол подобраны так, чтобы 4-5 карт оставались читабельными
  // в ширине .ploy-slide__cards, а 2-3 — раскладывались веером пошире.
  const xStep =
    total >= 5 ? 140 :
    total === 4 ? 160 :
    total === 3 ? 200 :
    /* total === 2 */ 200;
  const rotStep =
    total >= 5 ? 1.5 :
    total === 4 ? 3 :
    total === 3 ? 6 :
    /* total === 2 */ 4;

  return { x: t * xStep, rotation: t * rotStep, scale: 1 };
}

// ────────────────────────────────────────────────────────────────
// CARD COMPONENT
// ────────────────────────────────────────────────────────────────
function PloyCard({
  move,
  index,
  total,
  flipped,
}: {
  move: PloyMove;
  index: number;
  total: number;
  flipped: boolean;
}) {
  const layout = getCardLayout(index, total);

  // CSS-переменные нужны hover-стейту, чтобы помнить базовое положение
  // карты (для возврата соседей к нему через calc()).
  const cardStyle = {
    transform: `translate(-50%, -50%) translateX(${layout.x}px) rotate(${layout.rotation}deg) scale(${layout.scale})`,
    transitionDelay: `${TIMING.initialDelay + index * TIMING.staggerDelay}s`,
    '--card-x': `${layout.x}px`,
    '--card-rotation': `${layout.rotation}deg`,
  } as CSSProperties;

  return (
    <div
      className={`ploy-card ploy-card--${move.rating.kind} ${flipped ? 'is-flipped' : ''}`}
      style={cardStyle}
    >
      <div className="ploy-card__inner">
        <div className="ploy-card__back" aria-hidden="true">
          <div className="ploy-card__back-pattern" />
        </div>
        <article className="ploy-card__face">
          <div className="ploy-card__num">{move.idx}</div>
          <h3 className="ploy-card__title">{renderInline(move.title)}</h3>
          <p className="ploy-card__proof">{move.proof}</p>
          <p className="ploy-card__note">{move.note}</p>
        </article>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────
// GROUP SLIDE
// ────────────────────────────────────────────────────────────────
function PloyGroupSlide({
  group,
  moves,
  slideIndex,
}: {
  group: (typeof GROUPS)[number];
  moves: PloyMove[];
  slideIndex: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <div ref={ref} className={`ploy-slide ploy-slide--${group.kind}`}>
      <div className="ploy-slide__watermark" aria-hidden="true">
        {group.watermark}
      </div>

      <header className="ploy-slide__header">
        <p className="ploy-slide__counter">{`0${slideIndex + 1} / 04`}</p>
        <h2 className="ploy-slide__title">{group.title}</h2>
        <p className="ploy-slide__description">{group.description}</p>
      </header>

      <div className="ploy-slide__cards">
        {moves.map((move, i) => (
          <PloyCard
            key={move.idx}
            move={move}
            index={i}
            total={moves.length}
            flipped={inView}
          />
        ))}
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────
// HEADER SLIDE
// ────────────────────────────────────────────────────────────────
function PloyHeaderSlide({ scene }: { scene: PloyPinSceneData }) {
  return (
    <div className="ploy-slide ploy-slide--header">
      <div className="ploy-slide__watermark" aria-hidden="true">
        Ploy
      </div>

      <div className="ploy-header__content">
        <p className="frame-label">{scene.introFrame.label}</p>
        <h2 className="frame-title">{renderInline(scene.introFrame.title)}</h2>
        <p className="frame-lede">{renderInline(scene.introFrame.lede)}</p>
        <p className="frame-hint">Десять подготовленных ходов · по группам</p>
      </div>

      <div className="ploy-header__anchor" aria-hidden="true">
        <div className="anchor-card anchor-card--1" />
        <div className="anchor-card anchor-card--2" />
        <div className="anchor-card anchor-card--3" />
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────
// MAIN COMPONENT
// ────────────────────────────────────────────────────────────────
type Props = { scene: PloyPinSceneData };

export function PloyPinScene({ scene }: Props) {
  const movesByKind: Record<GroupKind, PloyMove[]> = {
    hi: [],
    mid: [],
    rsv: [],
    imp: [],
  };
  scene.moves.forEach((move) => {
    if (move.rating.kind in movesByKind) {
      movesByKind[move.rating.kind as GroupKind].push(move);
    }
  });

  return (
    <section className="scene-ploy" data-step={scene.step}>
      <PloyHeaderSlide scene={scene} />
      {GROUPS.map((group, i) => (
        <PloyGroupSlide
          key={group.kind}
          group={group}
          moves={movesByKind[group.kind]}
          slideIndex={i}
        />
      ))}
    </section>
  );
}
