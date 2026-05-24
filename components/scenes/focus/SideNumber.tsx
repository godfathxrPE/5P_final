'use client';

// Focus-Card · большая цифра по краям сцены (sprint 9).
// Зелёная 6 слева — «усилило», карминная 2 справа — «ослабило».
// При активной карточке противоположного типа диммируется
// opacity 0.22 + scale 0.92 (плавность 0.55s). При prefers-reduced-
// motion — duration 0, мгновенное переключение.

import { motion, useReducedMotion } from 'framer-motion';

type Props = {
  value: number;
  label: string;
  tone: 'green' | 'red';
  align: 'start' | 'end';
  isDimmed: boolean;
};

export function SideNumber({ value, label, tone, align, isDimmed }: Props) {
  const prefersReducedMotion = useReducedMotion();
  const duration = prefersReducedMotion ? 0 : 0.55;

  return (
    <motion.div
      className={`focus-side focus-side--${tone} focus-side--${align}`}
      animate={{
        opacity: isDimmed ? 0.22 : 1,
        scale: isDimmed ? 0.92 : 1,
      }}
      transition={{ duration, ease: [0.2, 0.65, 0.2, 1] }}
    >
      <span className="focus-side__big" aria-hidden="true">
        {value}
      </span>
      <span className="focus-side__lbl">{label}</span>
    </motion.div>
  );
}
