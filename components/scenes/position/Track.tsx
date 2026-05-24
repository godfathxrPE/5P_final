'use client';

// Position · Vertical filmstrip track (sprint 8.2).
// Архитектурно идентичен Pattern Track (sprint 8.1): motion-обёртка
// с translateY, привязанным к scrollYProgress секции. Кадры внутри
// статичны — никаких motion-props на самих Frame/IntroFrame.
//
// Перевод в проценты: при сдвиге трека на -(totalFrames / totalScreens)
// последний кадр оказывается у верха sticky-стейджа. Для 12 кадров
// (intro + 11 индикаторов) — -91.66%. Считаем на лету по длине данных.

import { motion, useTransform, type MotionValue } from 'framer-motion';
import type { PinHorizontalScene as PinHorizontalSceneData } from '@/cases/_types';
import { Frame } from './Frame';
import { IntroFrame } from './IntroFrame';

type Props = {
  scene: PinHorizontalSceneData;
  scrollYProgress: MotionValue<number>;
};

export function Track({ scene, scrollYProgress }: Props) {
  const totalFrames = scene.frames.length;
  const totalScreens = totalFrames + 1; // intro + N
  const movePct = -(totalFrames / totalScreens) * 100;

  const y = useTransform(scrollYProgress, [0, 1], ['0%', `${movePct}%`]);

  return (
    <motion.div className="position-pin__track" style={{ y }}>
      <IntroFrame intro={scene.introFrame} />
      {scene.frames.map((frame, i) => (
        <Frame key={i} frame={frame} />
      ))}
    </motion.div>
  );
}
