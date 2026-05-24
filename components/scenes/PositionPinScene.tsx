'use client';

// Сцена 05 — Position. Vertical Sticky Reader: внешняя секция в
// (frames.length + 1) экранов, внутри — sticky-карточка во весь viewport.
// useScroll отдаёт прогресс 0..1, который дискретизируется в activeIndex
// 0..frames.length: 0 — introFrame, 1..N — соответствующий frames[i-1].
// Никакого ScrollTrigger.pin/GSAP — только нативный position: sticky.
//
// Sprint 5.1: watermark вынесен на уровень sticky-viewport, чтобы:
//   1) не обрезался padding-ами карточки/stage,
//   2) не пере-монтировался AnimatePresence-ом FrameStage,
//   3) сам кросс-фейдил bg-метку отдельной анимацией.

import { useRef, useState } from 'react';
import {
  useScroll,
  useMotionValueEvent,
  motion,
  AnimatePresence,
} from 'framer-motion';
import type { PinHorizontalScene as PinHorizontalSceneData } from '@/cases/_types';
import { FrameStage } from './position/FrameStage';
import { ProgressTrack } from './position/ProgressTrack';

type Props = { scene: PinHorizontalSceneData };

type FooterCaption = { text: string; tone: 'default' | 'warn' };

function getFooterCaption(
  activeIndex: number,
  scene: PinHorizontalSceneData,
): FooterCaption {
  const total = scene.frames.length;

  // На вступительном и финальном кадре — общий итог сцены.
  if (activeIndex === 0 || activeIndex >= total) {
    return { text: scene.footerCaption, tone: 'default' };
  }

  const frame = scene.frames[activeIndex - 1];
  if (frame.status.kind === 'warn') {
    return { text: `Индикатор ${frame.idx} · ослаблена`, tone: 'warn' };
  }
  return { text: `Индикатор ${frame.idx} · сохранена`, tone: 'default' };
}

export function PositionPinScene({ scene }: Props) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const totalFrames = scene.frames.length;
  const totalScreens = totalFrames + 1; // intro + frames

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const [activeIndex, setActiveIndex] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    // 12 равных бакетов; при p === 1 floor даёт 12 — клампим в N.
    const idx = Math.min(Math.floor(p * totalScreens), totalScreens - 1);
    setActiveIndex((prev) => (prev === idx ? prev : idx));
  });

  const counterNum = String(activeIndex).padStart(2, '0');
  const totalNum = String(totalFrames).padStart(2, '0');

  const currentBg =
    activeIndex === 0
      ? scene.introFrame.bg
      : scene.frames[activeIndex - 1].bg;

  const footer = getFooterCaption(activeIndex, scene);

  return (
    <section
      ref={sectionRef}
      data-step={scene.step}
      aria-labelledby="position-heading"
      className="scene-position-pin"
      style={{ height: `${totalScreens * 100}vh` }}
    >
      <div className="position-pin__sticky">
        {/* Watermark — отдельный слой во весь sticky-viewport.
            Не зависит от AnimatePresence карточки, не клипится padding-ом. */}
        <div className="position-pin__watermark-layer" aria-hidden="true">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={currentBg}
              className="position-pin__watermark"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {currentBg}
            </motion.span>
          </AnimatePresence>
        </div>

        <header className="position-pin__header">
          <p className="position-pin__marker">
            <em>{scene.marker.em}</em>
            <span> · {scene.marker.text}</span>
          </p>
          <div className="position-pin__heading-right">
            <span className="position-pin__name">{scene.name}</span>
            <span
              className="position-pin__counter"
              aria-live="polite"
              aria-label={`Индикатор ${counterNum} из ${totalNum}`}
            >
              <span className="position-pin__counter-num">{counterNum}</span>
              <span className="position-pin__counter-sep">/</span>
              <span className="position-pin__counter-total">{totalNum}</span>
            </span>
          </div>
        </header>

        <ProgressTrack frames={scene.frames} activeIndex={activeIndex} />

        <FrameStage scene={scene} activeIndex={activeIndex} />

        <footer className="position-pin__footer">
          <span
            className={`position-pin__footer-caption position-pin__footer-caption--${footer.tone}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={`${activeIndex}-${footer.tone}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                {footer.text}
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="position-pin__footer-right">{scene.footerRight}</span>
        </footer>
      </div>
    </section>
  );
}
