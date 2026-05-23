// components/primitives/SceneHeader.tsx
// Шапка сцены: маркер слева (с красной чертой ::before) + произвольный
// right-slot справа. Класс scene-head даёт базовую типографику и
// scoped-override для .marker em (uppercase carmine, не italic).

import type { ReactNode } from 'react';
import { Reveal } from '../presentation/Reveal';

type Props = {
  markerEm: string;       // "01 · Position"
  markerText: string;     // "Где команда стояла"
  right?: ReactNode;      // "01 / 15" или "v 1.0 · 2026"
};

export function SceneHeader({ markerEm, markerText, right }: Props) {
  return (
    <header className="scene-head">
      <Reveal delay={0}>
        <div className="marker">
          <em>{markerEm}</em> <span>{markerText}</span>
        </div>
      </Reveal>
      {right && (
        <Reveal delay={120}>
          <div>{right}</div>
        </Reveal>
      )}
    </header>
  );
}
