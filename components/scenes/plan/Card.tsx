'use client';

// Одна карточка такта. Sprint 7.3: scroll-driven movement через
// useTransform — translateX(140vw → 0vw) по мере scroll-progress
// в собственном поддиапазоне карточки.
//
// Диапазоны пересекаются — вторая карточка начинает въезжать,
// когда первая ещё на ~40% пути. Это даёт ощущение «потока»,
// а не четырёх дискретных stagger-вспышек.
//
// Sprint 7.4: opacity-transform убран. Карточка всегда opacity:1,
// движется только по X. Раньше при mid-opacity гигантский watermark
// «4» просвечивал сквозь полупрозрачный фон — карточки выглядели
// «выцветшими». Эталон HTML тоже использует только translateX без
// opacity-fade в движении.
//
// На mobile и при prefers-reduced-motion translateX отключается:
// карточки идут вертикальным стеком, горизонтальный въезд бессмыслен.
// Здесь дополнительно включается короткий opacity fade-in — иначе
// карточка просто появлялась бы без всякого reveal.

import { motion, useReducedMotion, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { DeltaPill } from './DeltaPill';
import type { CardData } from './types';

type Props = {
  card: CardData;
  index: number;
  scrollYProgress: MotionValue<number>;
  isMobile: boolean;
};

// Поддиапазоны scroll-progress на каждую карточку. С перекрытием:
// карточка N+1 начинает въезжать на 0.12 раньше, чем N доехала.
const RANGES: Array<{ start: number; end: number }> = [
  { start: 0.10, end: 0.30 },
  { start: 0.22, end: 0.42 },
  { start: 0.34, end: 0.54 },
  { start: 0.46, end: 0.66 },
];

// Триггер glow для 4-й карточки — когда она ~на 70% пути от старта.
// Соответствует визуальной точке «всё доехало», pulse маркирует аномалию.
const GLOW_TRIGGER_INDEX = 3;
const GLOW_TRIGGER_AT = 0.60;

export function Card({ card, index, scrollYProgress, isMobile }: Props) {
  const prefersReducedMotion = useReducedMotion();
  const { start, end } = RANGES[index] ?? RANGES[RANGES.length - 1];

  // X от 140vw (за экраном справа) до 0vw — на mobile/reduced остаётся 0vw.
  const xActive = useTransform(scrollYProgress, [start, end], ['140vw', '0vw']);
  const xStatic = useTransform(scrollYProgress, [start, end], ['0vw', '0vw']);
  const noXMovement = prefersReducedMotion || isMobile;
  const x = noXMovement ? xStatic : xActive;

  // Sprint 7.4: opacity-transform применяем ТОЛЬКО когда translateX
  // отключён (mobile / reduced-motion) — иначе у карточки нет никакого
  // reveal'а и она просто стоит на месте. На desktop карточка всегда
  // opacity:1, edge translateX'а самодостаточен.
  const opacityFade = useTransform(
    scrollYProgress,
    [start, start + (end - start) * 0.4],
    [0, 1],
  );
  const opacityFull = useTransform(scrollYProgress, [0, 1], [1, 1]);
  const opacity = noXMovement ? opacityFade : opacityFull;

  const glowTriggerAt =
    index === GLOW_TRIGGER_INDEX && card.delta.tone === 'minus'
      ? GLOW_TRIGGER_AT
      : undefined;

  return (
    <motion.article
      className="plan-dock__card"
      style={{ x, opacity }}
    >
      <h3 className="sr-only">{card.label}</h3>

      <span className="plan-dock__card-label" aria-hidden="true">
        {card.label}
      </span>

      <div className="plan-dock__card-num">
        <em className="plan-dock__card-range">{card.range}</em>
        <span className="plan-dock__card-unit">{card.unit}</span>
      </div>

      <div className="plan-dock__card-planfact">
        <span>
          план <strong>{card.plan}</strong>
        </span>
        <span>
          факт <strong>{card.fact}</strong>
        </span>
      </div>

      <p className="plan-dock__card-desc">{card.desc}</p>

      <DeltaPill
        delta={card.delta}
        scrollYProgress={scrollYProgress}
        glowTriggerAt={glowTriggerAt}
      />
    </motion.article>
  );
}
