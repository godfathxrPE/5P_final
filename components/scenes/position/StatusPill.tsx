'use client';

// Position · Status pill (sprint 8.2).
// w-fit штамп для статуса индикатора. Унифицирован стилем с Pattern
// verdict pill: outline border, без заливки, font 11px uppercase
// tracking 0.22em. Без accent-glow на warn — в новой композиции его
// несёт ProgressTrack (янтарная точка + воздушный карман).

import type { PinHorizontalScene as PinHorizontalSceneData } from '@/cases/_types';

type Status = PinHorizontalSceneData['frames'][number]['status'];

const STATUS_ARIA: Record<Status['kind'], string> = {
  ok: 'Сохранена',
  warn: 'Ослаблена',
  rsv: 'В резерве',
  imp: 'Импровизация',
  miss: 'Не реализована',
};

export function StatusPill({ status }: { status: Status }) {
  return (
    <div
      role="status"
      aria-label={`Статус: ${STATUS_ARIA[status.kind] ?? status.text}`}
      className={`position-pin__pill position-pin__pill--${status.kind}`}
    >
      {status.text}
    </div>
  );
}
