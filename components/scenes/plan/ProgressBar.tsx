'use client';

// Тонкая горизонтальная полоска снизу секции с 5 тиками-метками.
// Заполнение карминным цветом через scaleX, привязанное напрямую
// к scrollYProgress всей секции (0 → 1 при прохождении 360vh).
//
// Аналог .dock-progress из 5P_final.html (визуальный финиш секции).

import { motion } from 'framer-motion';
import type { MotionValue } from 'framer-motion';

type Props = {
  scrollYProgress: MotionValue<number>;
};

export function ProgressBar({ scrollYProgress }: Props) {
  return (
    <div className="plan-dock__progress" aria-hidden="true">
      <motion.div
        className="plan-dock__progress-fill"
        style={{ scaleX: scrollYProgress }}
      />
      <div className="plan-dock__progress-ticks">
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} />
        ))}
      </div>
    </div>
  );
}
