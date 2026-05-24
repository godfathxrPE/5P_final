'use client';

// Блок контрольных точек встречи: 4 колонки на desktop, 2×2 на mobile.
// Каждая точка — border-top по tone (green/yellow/red) + label · title
// · verdict. Цвет — дополнительный канал; основной — текст verdict'а.
//
// Sprint 7.3: появление привязано напрямую к scrollYProgress секции
// в поддиапазоне 0.75–0.88. Без state, без бинарного флага.
//
// Sprint 7.4-fix2: opacity-transform убран — KT-блок всегда opacity:1,
// движется только translateY 28 → 0. Та же причина, что у Card.tsx:
// watermark просвечивал сквозь полупрозрачный mid-state и создавал
// «выцветший» вид. Reduced motion: y зафиксирован в 0, никакого
// движения.

import { motion, useReducedMotion, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import type { DockScene } from '@/cases/_types';

type Props = {
  scene: DockScene;
  scrollYProgress: MotionValue<number>;
};

const KT_START = 0.75;
const KT_END = 0.88;

export function KtBlock({ scene, scrollYProgress }: Props) {
  const prefersReducedMotion = useReducedMotion();

  const yActive = useTransform(scrollYProgress, [KT_START, KT_END], [28, 0]);
  const yStatic = useTransform(scrollYProgress, [0, 1], [0, 0]);
  const y = prefersReducedMotion ? yStatic : yActive;

  return (
    <motion.div className="plan-dock__kt-block" style={{ y }}>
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
