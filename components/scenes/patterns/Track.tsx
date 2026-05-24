'use client';

// Pattern · Vertical filmstrip track (sprint 8.1).
// Эталон: .v-pin-track в 5P_final.html. Трек — flex-column из
// (1 intro + N frames) кадров по 100vh, физически едет вверх через
// translateY, привязанный к scrollYProgress секции.
//
// Перевод в проценты: при сдвиге трека на -(N-1)/N от его собственной
// высоты последний кадр оказывается у верха sticky-стейджа. Для 5
// кадров — -80%, для 6 — ~-83.33%. Считаем на лету по длине данных.

import { motion, useTransform, type MotionValue } from 'framer-motion';
import type { PatternsPinScene as PatternsPinSceneData } from '@/cases/_types';
import { Frame } from './Frame';
import { IntroFrame } from './IntroFrame';

type Props = {
  scene: PatternsPinSceneData;
  scrollYProgress: MotionValue<number>;
};

export function Track({ scene, scrollYProgress }: Props) {
  const totalFrames = scene.frames.length;
  const totalScreens = totalFrames + 1; // intro + N
  const movePct = -(totalFrames / totalScreens) * 100;

  const y = useTransform(scrollYProgress, [0, 1], ['0%', `${movePct}%`]);

  return (
    <motion.div className="patterns-pin__track" style={{ y }}>
      <IntroFrame intro={scene.introFrame} />
      {scene.frames.map((frame, i) => (
        <Frame key={i} frame={frame} total={totalFrames} />
      ))}
    </motion.div>
  );
}
