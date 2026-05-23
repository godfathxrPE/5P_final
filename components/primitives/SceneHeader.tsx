// components/primitives/SceneHeader.tsx
// Универсальная шапка сцены: marker слева + произвольный right-slot справа.
// Marker — это блок вида "01 · Position · Где команда стояла".

import type { ReactNode } from 'react';
import { Reveal } from '../presentation/Reveal';

type Props = {
  markerEm: string;       // "01 · Position"
  markerText: string;     // "Где команда стояла"
  right?: ReactNode;      // обычно "01 / 15" в .mono или counter
};

export function SceneHeader({ markerEm, markerText, right }: Props) {
  return (
    <header className="flex items-start justify-between gap-4 w-full">
      <Reveal delay={0}>
        <div className="marker">
          <em>{markerEm}</em> <span>{markerText}</span>
        </div>
      </Reveal>
      {right && (
        <Reveal delay={120}>
          <div className="mono-tag">{right}</div>
        </Reveal>
      )}
    </header>
  );
}
