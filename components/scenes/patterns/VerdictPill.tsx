'use client';

// Pill с тоном по verdict-строке. Цвета — через CSS-класс
// .patterns-pin__verdict--{tone}, маппится на --color-status-ok /
// --color-status-neutral / --carmine. Эмодзи в тексте остаются (часть
// визуала), но в aria-label отбрасываются — см. verdictAriaText().

import { parseVerdict, verdictAriaText } from './verdictTone';

export function VerdictPill({ verdict }: { verdict: string }) {
  const tone = parseVerdict(verdict);
  return (
    <span
      role="status"
      aria-label={`Результат: ${verdictAriaText(tone)}`}
      className={`patterns-pin__verdict patterns-pin__verdict--${tone}`}
    >
      {verdict}
    </span>
  );
}
