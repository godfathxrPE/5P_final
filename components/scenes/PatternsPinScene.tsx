'use client';

// Сцена 11 — Pattern (sprint 8.1 · vertical filmstrip).
// Эталон: /* TASK 3 — PATTERN: VERTICAL PIN-SCENE */ в 5P_final.html
// (строки 1396-1530). Кадры физически едут вверх: трек 500vh внутри
// sticky-host 100vh, translateY привязан к scrollYProgress.
//
// Старая cross-fade механика (AnimatePresence mode="wait", sprint 6.1)
// полностью удалена. Композиция кадра не изменилась — см. Frame.tsx
// и IntroFrame.tsx.

import { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useMotionValueEvent,
  type MotionValue,
} from 'framer-motion';
import type { PatternsPinScene as PatternsPinSceneData } from '@/cases/_types';
import { Track } from './patterns/Track';

// Шаг между кадрами в vh (эталон: --v-frame-step: 65vh).
const FRAME_STEP_VH = 65;

type Props = { scene: PatternsPinSceneData };

export function PatternsPinScene({ scene }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const totalFrames = scene.frames.length;
  const totalScreens = totalFrames + 1; // intro + N
  // Эталон: height = 100vh + (frame-count - 1) × 65vh.
  const sectionHeight = `calc(100vh + ${(totalScreens - 1) * FRAME_STEP_VH}vh)`;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const [activeIndex, setActiveIndex] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    // Лёгкое смещение, чтобы счётчик переключался уже после начала
    // въезда нового кадра. Калибруется (+0.3..+0.5) при необходимости.
    const next = Math.min(
      totalScreens - 1,
      Math.max(0, Math.floor(p * totalScreens + 0.05))
    );
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  const counterNum = String(activeIndex).padStart(2, '0');

  return (
    <section
      ref={sectionRef}
      data-step={scene.step}
      aria-labelledby="pattern-heading"
      className="scene-patterns-pin"
      style={{ height: sectionHeight }}
    >
      <div className="patterns-pin__sticky">
        <Track scene={scene} scrollYProgress={scrollYProgress} />

        <Header
          markerEm={scene.marker.em}
          markerText={scene.marker.text}
          counterNum={counterNum}
          counterTotal={scene.counter.total}
          totalFrames={totalFrames}
        />

        <Footer
          caption={scene.footerCaption}
          right={scene.footerRight}
          scrollYProgress={scrollYProgress}
        />
      </div>
    </section>
  );
}

function Header({
  markerEm,
  markerText,
  counterNum,
  counterTotal,
  totalFrames,
}: {
  markerEm: string;
  markerText: string;
  counterNum: string;
  counterTotal: string;
  totalFrames: number;
}) {
  return (
    <header className="patterns-pin__header">
      <p className="patterns-pin__marker">
        <em>{markerEm}</em>
        <span>{markerText}</span>
      </p>
      <div
        className="patterns-pin__counter"
        aria-label={`Провокация ${counterNum} из ${String(totalFrames).padStart(2, '0')}`}
      >
        <span className="patterns-pin__counter-num">{counterNum}</span>
        <span className="patterns-pin__counter-total">{counterTotal}</span>
      </div>
    </header>
  );
}

function Footer({
  caption,
  right,
  scrollYProgress,
}: {
  caption: string;
  right: string;
  scrollYProgress: MotionValue<number>;
}) {
  return (
    <footer className="patterns-pin__footer">
      <span className="patterns-pin__footer-caption">{caption}</span>
      <div className="patterns-pin__progress">
        <motion.div
          className="patterns-pin__progress-fill"
          style={{ scaleX: scrollYProgress }}
        />
      </div>
      <span className="patterns-pin__footer-right">{right}</span>
    </footer>
  );
}
