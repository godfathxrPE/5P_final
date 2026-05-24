'use client';

// Дельта-pill в правом нижнем углу карточки такта. Цвет зависит от
// tone: plus → зелёный (--color-status-ok), minus → carmine.
//
// Sprint 7.3: glow привязан к scrollYProgress, не к фазам. Срабатывает
// единственный раз, когда прогресс пересекает glowTriggerAt сверху
// (флаг hasGlowed гарантирует one-shot). После 0.8s gloш гаснет.
// На карточках без trigger glow никогда не запускается.

import { useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import type { CardData } from './types';

type Props = {
  delta: CardData['delta'];
  scrollYProgress: MotionValue<number>;
  /** Если задано — glow сработает один раз при пересечении этого значения. */
  glowTriggerAt?: number;
};

export function DeltaPill({ delta, scrollYProgress, glowTriggerAt }: Props) {
  const prefersReducedMotion = useReducedMotion();
  const [hasGlowed, setHasGlowed] = useState(false);
  const [glowNow, setGlowNow] = useState(false);

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (
      glowTriggerAt === undefined ||
      hasGlowed ||
      prefersReducedMotion ||
      p < glowTriggerAt
    ) {
      return;
    }
    setHasGlowed(true);
    setGlowNow(true);
    // Длительность импульса совпадает с framer-transition (см. ниже).
    setTimeout(() => setGlowNow(false), 800);
  });

  return (
    <motion.span
      className={`plan-dock__delta plan-dock__delta--${delta.tone}`}
      aria-label={`Отклонение: ${delta.text}`}
      animate={
        glowNow
          ? {
              boxShadow: [
                '0 0 0 0 rgba(209, 31, 61, 0)',
                '0 0 28px 6px rgba(209, 31, 61, 0.35)',
                '0 0 0 0 rgba(209, 31, 61, 0)',
              ],
            }
          : undefined
      }
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      {delta.text}
    </motion.span>
  );
}
