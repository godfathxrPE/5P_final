'use client';

// Ploy · Status pill (sprint 10).
// w-fit штамп статуса хода. Унифицирован с Pattern verdict-pill и
// Position status-pill: outline border, 11px uppercase tracking 0.22em.
// 4 тона:
//   ok   — «✓ Произнесён»          → зелёный
//   warn — «~ Частично/Методически» → янтарный
//   rsv  — «— В резерве / не активирован» → приглушённый серый
//   miss — «★ Импровизация»        → карминный (единственный неплановый)

import type { PloyStatus } from '@/cases/_types';

const STATUS_ARIA: Record<PloyStatus['kind'], string> = {
  ok: 'Произнесён',
  warn: 'Частично',
  rsv: 'В резерве',
  imp: 'Импровизация',
  miss: 'Импровизация',
};

export function StatusPill({ status }: { status: PloyStatus }) {
  return (
    <div
      role="status"
      aria-label={`Статус: ${STATUS_ARIA[status.kind] ?? status.text}`}
      className={`ploy-pin__pill ploy-pin__pill--${status.kind}`}
    >
      {status.text}
    </div>
  );
}
