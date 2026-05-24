'use client';

// Focus-Card · активная карточка (sprint 9).
// Swap-анимация через AnimatePresence mode="wait": старая карточка
// fade out + 14px вверх, новая fade in из 14px вниз. Длительность
// 0.35s. При prefers-reduced-motion — только opacity, без translate.

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { FocusCardScene as FocusCardSceneData } from '@/cases/_types';
import { renderInline } from '@/lib/renderInline';

type Item = FocusCardSceneData['items'][number];

type Props = {
  item: Item;
  index: number;
  total: number;
};

export function FocusCard({ item, index, total }: Props) {
  const prefersReducedMotion = useReducedMotion();
  const isPlus = item.kind === 'plus';
  const chipTone = isPlus ? 'green' : 'red';
  const chipText = isPlus ? 'Усилило Position' : 'Ослабило Position';
  const indexLabel = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  return (
    <div className="focus-card__stage-card">
      <AnimatePresence mode="wait" initial={false}>
        <motion.article
          key={index}
          className="focus-card__article"
          aria-live="polite"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
          transition={{ duration: 0.35, ease: [0.2, 0.65, 0.2, 1] }}
        >
          <div className="focus-card__article-head">
            <span className="focus-card__article-index">{indexLabel}</span>
            <span
              className={`focus-card__article-chip focus-card__article-chip--${chipTone}`}
            >
              {chipText}
            </span>
          </div>

          <h3 className="focus-card__article-title">
            {renderInline(item.title)}
          </h3>

          <p className="focus-card__article-detail">{item.detail}</p>
        </motion.article>
      </AnimatePresence>
    </div>
  );
}
