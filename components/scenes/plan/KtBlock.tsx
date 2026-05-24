'use client';

// Блок контрольных точек встречи: 4 колонки на desktop, 2×2 на mobile.
// Каждая точка — border-top по tone (green/yellow/red) + label · title
// · verdict. Цвет — дополнительный канал; основной — текст verdict'а.
//
// Sprint 7.3: появление привязано напрямую к scrollYProgress секции.
// Sprint 7.4-fix3: резкая отсечка по opacity [0.68, 0.71] → [0, 1]:
//   - 0.66 — последняя карточка (Такт 4) только-только въехала,
//   - 0.68 — KT-блок начинает проявляться,
//   - 0.71 — он уже на полной opacity, без размытого фейда.
// translateY 28 → 0 сжат в тот же узкий диапазон. До 0.68 блок не
// перехватывает клики (pointerEvents: 'none') — чтобы невидимый блок
// не висел в layer-стеке. Reduced motion: y зафиксирован в 0, opacity
// работает как обычно (резкая отсечка не воспринимается как motion).

import { motion, useReducedMotion, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import type { DockScene } from '@/cases/_types';

type Props = {
  scene: DockScene;
  scrollYProgress: MotionValue<number>;
};

const KT_START = 0.68;
const KT_END = 0.71;

export function KtBlock({ scene, scrollYProgress }: Props) {
  const prefersReducedMotion = useReducedMotion();

  const opacity = useTransform(scrollYProgress, [KT_START, KT_END], [0, 1]);
  const yActive = useTransform(scrollYProgress, [KT_START, KT_END], [28, 0]);
  const yStatic = useTransform(scrollYProgress, [0, 1], [0, 0]);
  const y = prefersReducedMotion ? yStatic : yActive;

  // Step-функция: до 0.68 блок невидим и не перехватывает клики.
  // useTransform со строковыми outputs без числовой интерполяции
  // делает мгновенный переход на границе диапазона.
  const pointerEvents = useTransform(
    scrollYProgress,
    [KT_START - 0.001, KT_START],
    ['none', 'auto'],
  );

  return (
    <motion.div
      className="plan-dock__kt-block"
      style={{ opacity, y, pointerEvents }}
    >
      <h4 className="plan-dock__kt-label">{scene.ktLabel}</h4>

      <div className="plan-dock__kt-row">
        {scene.kt.map((point) => (
          <div
            key={point.label}
            className={`plan-dock__kt plan-dock__kt--${point.tone}`}
          >
            <span className="plan-dock__kt-mark">{point.label}</span>
            <h5 className="plan-dock__kt-title">{point.title}</h5>
            <span className="plan-dock__kt-verdict">{point.verdict}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
