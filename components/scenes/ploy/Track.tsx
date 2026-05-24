'use client';

// Ploy · Vertical filmstrip track (sprint 10).
// Архитектурно идентичен Position/Pattern Track: motion-обёртка с
// translateY, привязанным к scrollYProgress секции. Кадры внутри
// статичны — никаких motion-props на самих Frame/IntroFrame.
//
// Перевод в проценты: для 11 кадров (intro + 10 ходов) — -90.909%.
// Считаем на лету по длине данных.

import { motion, useTransform, type MotionValue } from 'framer-motion';
import type { PloyPinScene as PloyPinSceneData } from '@/cases/_types';
import { Frame } from './Frame';
import { IntroFrame } from './IntroFrame';

type Props = {
  scene: PloyPinSceneData;
  scrollYProgress: MotionValue<number>;
};

export function Track({ scene, scrollYProgress }: Props) {
  const totalMoves = scene.moves.length;
  const totalScreens = totalMoves + 1; // intro + N
  const movePct = -(totalMoves / totalScreens) * 100;

  const y = useTransform(scrollYProgress, [0, 1], ['0%', `${movePct}%`]);

  return (
    <motion.div className="ploy-pin__track" style={{ y }}>
      <IntroFrame intro={scene.introFrame} />
      {scene.moves.map((move) => (
        <Frame key={move.idx} move={move} />
      ))}
    </motion.div>
  );
}
