'use client';

// Центральная карточка сцены 05 Position. Отдельный фрейм меняется
// через AnimatePresence по смене ключа activeIndex. activeIndex === 0 —
// introFrame, 1..N — соответствующий frames[activeIndex - 1].
// Glow на warn-pill срабатывает один раз через key={activeIndex} —
// перезапуск анимации только при попадании на warn-кадр.
//
// Sprint 5.1: watermark больше НЕ рендерится здесь — он живёт на
// уровне sticky-viewport в PositionPinScene, чтобы не клипиться
// padding-ом и не пере-монтироваться вместе с карточкой.

import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import type { PinHorizontalScene as PinHorizontalSceneData } from '@/cases/_types';
import { renderInline } from '@/lib/renderInline';

type Props = {
  scene: PinHorizontalSceneData;
  activeIndex: number;
};

const FRAME_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const STATUS_ARIA: Record<string, string> = {
  ok: 'Сохранена',
  warn: 'Ослаблена',
  rsv: 'В резерве',
  imp: 'Импровизация',
  miss: 'Не реализована',
};

export function FrameStage({ scene, activeIndex }: Props) {
  const prefersReducedMotion = useReducedMotion();
  const motionDuration = prefersReducedMotion ? 0 : 0.4;
  const exitDuration = prefersReducedMotion ? 0 : 0.3;

  const isIntro = activeIndex === 0;
  const frame = isIntro ? null : scene.frames[activeIndex - 1];

  return (
    <div className="position-pin__stage">
      <AnimatePresence mode="wait">
        {isIntro ? (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16, transition: { duration: exitDuration, ease: FRAME_EASE } }}
            transition={{ duration: motionDuration, ease: FRAME_EASE }}
            className="position-pin__frame position-pin__frame--intro"
          >
            <p className="position-pin__frame-label">{scene.introFrame.label}</p>
            <h2 id="position-heading" className="position-pin__title">
              {renderInline(scene.introFrame.title)}
            </h2>
            <p className="position-pin__lede">{scene.introFrame.lede}</p>
            <p className="position-pin__cta">{scene.introFrame.cta}</p>
          </motion.div>
        ) : (
          <motion.div
            key={`frame-${activeIndex}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16, transition: { duration: exitDuration, ease: FRAME_EASE } }}
            transition={{ duration: motionDuration, ease: FRAME_EASE }}
            className="position-pin__frame"
          >
            <p className="position-pin__frame-label">
              {frame!.labelMain} · {frame!.idx}
            </p>

            <StatusPill
              kind={frame!.status.kind}
              text={frame!.status.text}
              activeKey={activeIndex}
              prefersReducedMotion={!!prefersReducedMotion}
            />

            <h3 className="position-pin__title">
              {renderInline(frame!.title)}
            </h3>

            <figure className="position-pin__proof">
              <blockquote>{frame!.proof}</blockquote>
              <figcaption>{frame!.note}</figcaption>
            </figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StatusPill({
  kind,
  text,
  activeKey,
  prefersReducedMotion,
}: {
  kind: PinHorizontalSceneData['frames'][number]['status']['kind'];
  text: string;
  activeKey: number;
  prefersReducedMotion: boolean;
}) {
  const ariaLabel = `Статус: ${STATUS_ARIA[kind] ?? text}`;
  const isWarn = kind === 'warn';

  if (isWarn && !prefersReducedMotion) {
    return (
      <motion.div
        key={`pill-${activeKey}`}
        className="position-pin__pill position-pin__pill--warn"
        aria-label={ariaLabel}
        initial={{ boxShadow: '0 0 0 0 rgba(200, 148, 31, 0)' }}
        animate={{
          boxShadow: [
            '0 0 0 0 rgba(200, 148, 31, 0)',
            '0 0 24px 4px rgba(200, 148, 31, 0.4)',
            '0 0 0 0 rgba(200, 148, 31, 0)',
          ],
        }}
        transition={{ duration: 0.6, ease: 'easeOut', times: [0, 0.4, 1] }}
      >
        {text}
      </motion.div>
    );
  }

  return (
    <div
      className={`position-pin__pill position-pin__pill--${kind}`}
      aria-label={ariaLabel}
    >
      {text}
    </div>
  );
}
