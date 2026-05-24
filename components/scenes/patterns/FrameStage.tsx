'use client';

// Pattern · Two-column editorial layout (sprint 6.1, replaces Combat).
// Эталон: .v-pin-scene в 5P_final.html. Слева — карминная цифра 01/04
// italic serif + лейблы; справа — quote с карминным border-left, reply,
// VerdictPill. На intro-кадре композиция другая: title по центру vertical,
// label сверху, cta снизу. Watermark — гигантская цифра/слово справа за
// контентом, opacity 3%.
//
// Анимация — opacity+y fade через AnimatePresence (НЕ clipPath, НЕ split).
// При prefers-reduced-motion анимация выключается.

import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { PatternsPinScene as PatternsPinSceneData } from '@/cases/_types';
import { renderInline } from '@/lib/renderInline';
import { VerdictPill } from './VerdictPill';

type Props = {
  scene: PatternsPinSceneData;
  activeIndex: number;
};

const FRAME_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function FrameStage({ scene, activeIndex }: Props) {
  const prefersReducedMotion = !!useReducedMotion();
  const totalNum = String(scene.frames.length).padStart(2, '0');

  const frameVariants: Variants = prefersReducedMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0 } },
        exit: { opacity: 0, transition: { duration: 0 } },
      }
    : {
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: FRAME_EASE },
        },
        exit: {
          opacity: 0,
          y: -24,
          transition: { duration: 0.35, ease: FRAME_EASE },
        },
      };

  const isIntro = activeIndex === 0;
  const frame = isIntro ? null : scene.frames[activeIndex - 1];

  return (
    <div className="patterns-pin__stage">
      <AnimatePresence mode="wait" initial={false}>
        {isIntro ? (
          <motion.article
            key="intro"
            className="patterns-pin__intro"
            variants={frameVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <span className="patterns-pin__intro-bg" aria-hidden="true">
              {scene.introFrame.bg}
            </span>

            <p className="patterns-pin__intro-label">
              {scene.introFrame.label}
            </p>

            <h2 id="pattern-heading" className="patterns-pin__intro-title">
              {renderInline(scene.introFrame.title)}
            </h2>

            <p className="patterns-pin__intro-cta">{scene.introFrame.cta}</p>
          </motion.article>
        ) : (
          <motion.article
            key={`frame-${activeIndex}`}
            className="patterns-pin__frame"
            variants={frameVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <span className="patterns-pin__frame-bg" aria-hidden="true">
              {frame!.bg}
            </span>

            <div className="patterns-pin__left">
              <p className="patterns-pin__label">{frame!.label1}</p>

              <div className="patterns-pin__number">
                <span>{frame!.idx}</span>
                <span className="patterns-pin__number-of">/ {totalNum}</span>
              </div>

              <p className="patterns-pin__label">{frame!.label2}</p>
            </div>

            <div className="patterns-pin__right">
              <blockquote className="patterns-pin__quote">
                {frame!.quote}
              </blockquote>

              <p className="patterns-pin__reply">{frame!.reply}</p>

              <VerdictPill verdict={frame!.verdict} />
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </div>
  );
}
