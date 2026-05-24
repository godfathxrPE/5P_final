'use client';

// Лента прогресса слева (или внизу на mobile). 11 точек — по одной
// на каждый индикатор. Зелёные/янтарные цвета берутся из status.kind.
// При попадании на warn-точку один раз срабатывает scale-pulse — повторно
// не возобновляется до новой смены activeIndex.
//
// Sprint 5.2: аномалия теперь читается тремя каналами — цвет + размер
// + ритм. Warn-точка крупнее (+25%), и у неё с соседом-снизу есть
// дополнительный gap (см. .is-warn-edge в CSS).
//
// Sprint 8.2: CSS-классы переименованы __track* → __rail*, чтобы
// освободить базовый __track для главного motion-трека сцены.

import { motion, useReducedMotion } from 'framer-motion';
import type { PinHorizontalScene as PinHorizontalSceneData } from '@/cases/_types';

type Props = {
  frames: PinHorizontalSceneData['frames'];
  activeIndex: number;
};

export function ProgressTrack({ frames, activeIndex }: Props) {
  const prefersReducedMotion = useReducedMotion();
  const activeFrameIdx = activeIndex - 1; // -1 пока на introFrame
  const warnIndex = frames.findIndex((f) => f.status.kind === 'warn');

  return (
    <ol
      className="position-pin__rail"
      aria-label="Прогресс по индикаторам"
    >
      {frames.map((frame, i) => {
        const isActive = i === activeFrameIdx;
        const isPast = i < activeFrameIdx;
        const isWarn = frame.status.kind === 'warn';
        const isWarnPulse = isWarn && isActive && !prefersReducedMotion;
        // Сама warn-точка и следующая за ней получают доп. отступ,
        // что создаёт «воздушный карман» вокруг аномалии.
        const isWarnEdge = i === warnIndex || i === warnIndex + 1;

        return (
          <li
            key={frame.idx}
            className={[
              'position-pin__rail-item',
              isActive ? 'is-active' : isPast ? 'is-past' : 'is-future',
              `position-pin__rail-item--${frame.status.kind}`,
              isWarnEdge ? 'is-warn-edge' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            aria-current={isActive ? 'step' : undefined}
          >
            <motion.span
              className="position-pin__dot"
              aria-hidden="true"
              animate={
                isWarnPulse
                  ? { scale: [1, 1.6, 1] }
                  : { scale: isActive ? 1.5 : 1 }
              }
              transition={
                isWarnPulse
                  ? { duration: 0.6, ease: 'easeOut' }
                  : { duration: 0.25, ease: 'easeOut' }
              }
            />
            <span className="sr-only">
              Индикатор {frame.idx} из {frames.length}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
