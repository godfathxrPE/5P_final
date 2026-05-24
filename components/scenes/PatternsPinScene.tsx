'use client';

// Сцена 11 — Pattern. Two-column editorial (sprint 6.1, реверт Combat).
// Та же sticky-механика, что у Position (sprint 5):
//   - внешняя секция в (frames.length + 1) экранов,
//   - внутренняя sticky-карточка на 100vh,
//   - useScroll → useMotionValueEvent → activeIndex (0..frames.length).
//
// Pattern не использует ProgressTrack: 4 кадра обходятся counter-ом в
// header. Для серий длиннее ~7 кадров — возвращаемся к вертикальному
// треку (см. PositionPinScene).
//
// Header — чистый absolute-слой без своего фона/тени/скругления; это
// был главный провал Combat-варианта. На всех кадрах фон — paper.

import { useRef, useState } from 'react';
import {
  useScroll,
  useMotionValueEvent,
  motion,
  AnimatePresence,
} from 'framer-motion';
import type { PatternsPinScene as PatternsPinSceneData } from '@/cases/_types';
import { FrameStage } from './patterns/FrameStage';

type Props = { scene: PatternsPinSceneData };

export function PatternsPinScene({ scene }: Props) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const totalFrames = scene.frames.length;
  const totalScreens = totalFrames + 1;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const [activeIndex, setActiveIndex] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const idx = Math.min(Math.floor(p * totalScreens), totalScreens - 1);
    setActiveIndex((prev) => (prev === idx ? prev : idx));
  });

  const counterNum = String(activeIndex).padStart(2, '0');
  const totalNum = String(totalFrames).padStart(2, '0');

  return (
    <section
      ref={sectionRef}
      data-step={scene.step}
      aria-labelledby="pattern-heading"
      className="scene-patterns-pin"
      style={{ height: `${totalScreens * 100}vh` }}
    >
      <div className="patterns-pin__sticky">
        <header className="patterns-pin__header">
          <p className="patterns-pin__marker">
            <em>{scene.marker.em}</em>
            <span className="patterns-pin__marker-sep">·</span>
            <span>{scene.marker.text}</span>
          </p>
          <div className="patterns-pin__heading-right">
            <span className="patterns-pin__name">{scene.name}</span>
            <span
              className="patterns-pin__counter"
              aria-live="polite"
              aria-label={`Провокация ${counterNum} из ${totalNum}`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={counterNum}
                  className="patterns-pin__counter-num"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                >
                  {counterNum}
                </motion.span>
              </AnimatePresence>
              <span className="patterns-pin__counter-sep">/</span>
              <span className="patterns-pin__counter-total">{totalNum}</span>
            </span>
          </div>
        </header>

        <FrameStage scene={scene} activeIndex={activeIndex} />

        <footer className="patterns-pin__footer">
          <span>{scene.footerCaption}</span>
          <span>{scene.footerRight}</span>
        </footer>
      </div>
    </section>
  );
}
