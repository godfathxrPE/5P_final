'use client';

// Сцена 05 — Position (sprint 8.2 · vertical filmstrip + asymmetric).
// Та же track-механика, что в Pattern 8.1: секция 540vh = 100vh +
// 11×40vh, sticky-host 100vh, motion-трек 1200vh движется через
// translateY. Кадры внутри статичны; асимметричная композиция
// (title слева, status-pill справа сверху, watermark в правом
// нижнем углу) живёт в Frame.tsx.
//
// Шаг 40vh — короче, чем у Pattern (65vh): Position длиннее (12
// кадров против 5), и темп нужен быстрее, иначе секция занимает
// ~10 экранов скролла без видимой смены контента.
//
// ProgressTrack слева сохраняем (sprint 5.2): 11 точек, янтарная
// аномалия на 09, pulse при первом достижении — единственный
// носитель сигнала об ослабленном индикаторе после удаления
// accent-glow с pill.

import { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useMotionValueEvent,
  type MotionValue,
} from 'framer-motion';
import type { PinHorizontalScene as PinHorizontalSceneData } from '@/cases/_types';
import { Track } from './position/Track';
import { ProgressTrack } from './position/ProgressTrack';

// Шаг между кадрами в vh. Короче, чем в Pattern (65vh), потому что
// Position — 12 кадров против 5: при 65vh-step секция была бы 815vh,
// что субъективно «тянется».
const FRAME_STEP_VH = 40;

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
  const sectionRef = useRef<HTMLElement>(null);
  const totalFrames = scene.frames.length;
  const totalScreens = totalFrames + 1; // intro + N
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
      aria-labelledby="position-heading"
      className="scene-position-pin"
      style={{ height: sectionHeight }}
    >
      <div className="position-pin__sticky">
        <Track scene={scene} scrollYProgress={scrollYProgress} />

        <ProgressTrack frames={scene.frames} activeIndex={activeIndex} />

        <Header
          markerEm={scene.marker.em}
          markerText={scene.marker.text}
          counterNum={counterNum}
          counterTotal={scene.counter.total}
          totalFrames={totalFrames}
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
  totalFrames,
}: {
  markerEm: string;
  markerText: string;
  counterNum: string;
  counterTotal: string;
  totalFrames: number;
}) {
  return (
    <header className="position-pin__header">
      <p className="position-pin__marker">
        <em>{markerEm}</em>
        <span>{markerText}</span>
      </p>
      <div
        className="position-pin__counter"
        aria-label={`Индикатор ${counterNum} из ${String(totalFrames).padStart(2, '0')}`}
      >
        <span className="position-pin__counter-num">{counterNum}</span>
        <span className="position-pin__counter-total">{counterTotal}</span>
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
    <footer className="position-pin__footer">
      <span
        className={`position-pin__footer-caption position-pin__footer-caption--${caption.tone}`}
      >
        {caption.text}
      </span>
      <div className="position-pin__progress">
        <motion.div
          className="position-pin__progress-fill"
          style={{ scaleX: scrollYProgress }}
        />
      </div>
      <span className="position-pin__footer-right">{right}</span>
    </footer>
  );
}
