'use client';

// Сцена 09 — Ploy (sprint 10 · vertical filmstrip + asymmetric).
// Полностью заменяет sprint 4: старая группировка 5+3+2+1 с 3D-flip
// и пустыми карточками-рубашками удалена, каждый из 10 ходов
// получает свой кадр с реальным контентом из cases/kvoit.ts.
//
// Архитектурно повторяет Position 8.2: секция 500vh = 100vh +
// 10×40vh, sticky-host 100vh, motion-трек 1100vh движется через
// translateY. Кадры внутри статичны; asymmetric композиция
// (status-pill справа сверху, rating-метка слева под label,
// watermark в правом нижнем углу) живёт в Frame.tsx.
//
// Шаг 40vh — как в Position: 10 ходов в одной секции, темп
// должен быть быстрее Pattern (65vh).

import { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useMotionValueEvent,
  type MotionValue,
} from 'framer-motion';
import type { PloyPinScene as PloyPinSceneData } from '@/cases/_types';
import { Track } from './ploy/Track';

const FRAME_STEP_VH = 40;

type Props = { scene: PloyPinSceneData };

type FooterCaption = { text: string; tone: 'default' | 'warn' | 'miss' };

function getFooterCaption(
  activeIndex: number,
  scene: PloyPinSceneData,
): FooterCaption {
  const total = scene.moves.length;
  // На intro и финальном кадре — общий итог сцены.
  if (activeIndex === 0 || activeIndex > total) {
    return { text: scene.footerCaption, tone: 'default' };
  }
  const move = scene.moves[activeIndex - 1];
  // Снимаем лидирующий маркер ✓/⚠/~/—/★ и нормализуем в нижний регистр.
  const cleanStatus = move.status.text.replace(/^[✓⚠~—★]\s*/, '').toLowerCase();
  const text = `Ход ${move.idx} · ${cleanStatus}`;

  switch (move.status.kind) {
    case 'warn': return { text, tone: 'warn' };
    case 'miss': return { text, tone: 'miss' };
    default:     return { text, tone: 'default' };
  }
}

export function PloyPinScene({ scene }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const totalMoves = scene.moves.length;
  const totalScreens = totalMoves + 1; // intro + N
  const sectionHeight = `calc(100vh + ${(totalScreens - 1) * FRAME_STEP_VH}vh)`;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const [activeIndex, setActiveIndex] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const next = Math.min(
      totalScreens - 1,
      Math.max(0, Math.floor(p * totalScreens + 0.05))
    );
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  const counterNum = String(activeIndex).padStart(2, '0');
  const footer = getFooterCaption(activeIndex, scene);

  return (
    <section
      ref={sectionRef}
      data-step={scene.step}
      aria-labelledby="ploy-heading"
      className="scene-ploy-pin"
      style={{ height: sectionHeight }}
    >
      <div className="ploy-pin__sticky">
        <Track scene={scene} scrollYProgress={scrollYProgress} />

        <Header
          markerEm={scene.marker.em}
          markerText={scene.marker.text}
          counterNum={counterNum}
          counterTotal={scene.counter.total}
          totalMoves={totalMoves}
        />

        <Footer
          caption={footer}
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
  totalMoves,
}: {
  markerEm: string;
  markerText: string;
  counterNum: string;
  counterTotal: string;
  totalMoves: number;
}) {
  return (
    <header className="ploy-pin__header">
      <p className="ploy-pin__marker">
        <em>{markerEm}</em>
        <span>{markerText}</span>
      </p>
      <div
        className="ploy-pin__counter"
        aria-label={`Ход ${counterNum} из ${String(totalMoves).padStart(2, '0')}`}
      >
        <span className="ploy-pin__counter-num">{counterNum}</span>
        <span className="ploy-pin__counter-total">{counterTotal}</span>
      </div>
    </header>
  );
}

function Footer({
  caption,
  right,
  scrollYProgress,
}: {
  caption: FooterCaption;
  right: string;
  scrollYProgress: MotionValue<number>;
}) {
  return (
    <footer className="ploy-pin__footer">
      <span
        className={`ploy-pin__footer-caption ploy-pin__footer-caption--${caption.tone}`}
      >
        {caption.text}
      </span>
      <div className="ploy-pin__progress">
        <motion.div
          className="ploy-pin__progress-fill"
          style={{ scaleX: scrollYProgress }}
        />
      </div>
      <span className="ploy-pin__footer-right">{right}</span>
    </footer>
  );
}
