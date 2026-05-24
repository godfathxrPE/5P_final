'use client';

// Сцена 13 — Plan · Dock. Scroll-driven editorial dashboard.
//
// Sprint 7.3: state-машина 'intro'|'cards'|'kt' заменена на чистый
// scroll-driven reveal через framer-motion useTransform. Каждый
// элемент подписан на scrollYProgress секции и интерполирует свои
// собственные диапазоны (translateX для карточек, opacity+y для
// KT-блока). Реверсивно: при scroll-up элементы уезжают обратно.
// Только accent-glow на Такте 4 — one-shot (см. DeltaPill).
//
// Высота секции = 360vh (как у эталона .dock-scene в 5P_final.html):
// 3.6 экрана скролла дают карточкам время на видимый въезд + dwell
// перед появлением KT-блока + дальнейший dwell на финальном состоянии.

import { useRef } from 'react';
import { useScroll, motion, useReducedMotion } from 'framer-motion';
import type { DockScene as DockSceneData } from '@/cases/_types';
import { renderInline } from '@/lib/renderInline';
import { Card } from './plan/Card';
import { KtBlock } from './plan/KtBlock';
import { ProgressBar } from './plan/ProgressBar';
import { useIsMobile } from './plan/useIsMobile';

type Props = { scene: DockSceneData; index?: number; total?: number };

export function PlanDockScene({ scene, index, total }: Props) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const sceneIndex = (typeof index === 'number' ? index : scene.step - 1) + 1;
  const sceneTotal = typeof total === 'number' ? total : 15;
  const counterNum = String(sceneIndex).padStart(2, '0');
  const counterTotal = String(sceneTotal).padStart(2, '0');

  return (
    <section
      ref={sectionRef}
      data-step={scene.step}
      aria-labelledby="plan-heading"
      className="scene-plan-dock"
      style={{ height: '360vh' }}
    >
      <div className="plan-dock__sticky">
        {/* Watermark цифра 4 — единственный absolute-слой, фон. */}
        <div className="plan-dock__watermark-layer" aria-hidden="true">
          <span className="plan-dock__watermark">{scene.bgNum}</span>
        </div>

        {/* Главный grid из 5 строк по эталону HTML .dock-stage. */}
        <div className="plan-dock__grid">
          <header className="plan-dock__header">
            <p className="plan-dock__marker">
              <em>{scene.marker.em}</em>
              <span className="plan-dock__marker-sep">·</span>
              <span>{scene.marker.text}</span>
            </p>
            <div className="plan-dock__heading-right">
              <span className="plan-dock__name">{scene.name}</span>
              <span
                className="plan-dock__counter"
                aria-label={`Сцена ${counterNum} из ${counterTotal}`}
              >
                <span className="plan-dock__counter-num">{counterNum}</span>
                <span className="plan-dock__counter-sep">/</span>
                <span className="plan-dock__counter-total">{counterTotal}</span>
              </span>
            </div>
          </header>

          <div className="plan-dock__title-block">
            <motion.p
              className="plan-dock__kicker"
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {scene.kicker}
            </motion.p>
            <motion.h2
              id="plan-heading"
              className="plan-dock__title"
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.6,
                ease: [0.22, 1, 0.36, 1],
                delay: prefersReducedMotion ? 0 : 0.12,
              }}
            >
              {renderInline(scene.title)}
            </motion.h2>
          </div>

          <div className="plan-dock__cards-wrap">
            <div className="plan-dock__cards">
              {scene.cards.map((card, i) => (
                <Card
                  key={card.label}
                  card={card}
                  index={i}
                  scrollYProgress={scrollYProgress}
                  isMobile={isMobile}
                />
              ))}
            </div>
          </div>

          <KtBlock scene={scene} scrollYProgress={scrollYProgress} />

          <footer className="plan-dock__footer">
            <div className="plan-dock__footer-row">
              <span>Plan · 3 такта в плюс · Такт 4 — сжатие</span>
              <span>{scene.name}</span>
            </div>
            <ProgressBar scrollYProgress={scrollYProgress} />
          </footer>
        </div>
      </div>
    </section>
  );
}
