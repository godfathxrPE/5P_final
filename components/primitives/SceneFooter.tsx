// components/primitives/SceneFooter.tsx
// Универсальный подвал сцены: левая опциональная подпись + правая моноширинная.

import type { ReactNode } from 'react';

type Props = {
  left?: ReactNode;
  right: string;          // "Hero" | "Passport" | "Position"
  center?: ReactNode;     // для прогресс-бара в pin-сценах (пока не используется)
};

export function SceneFooter({ left, right, center }: Props) {
  return (
    <footer className="flex items-end justify-between gap-4 w-full text-xs">
      <div>{left}</div>
      {center && <div className="flex-1 mx-8">{center}</div>}
      <div className="mono-tag">{right}</div>
    </footer>
  );
}
