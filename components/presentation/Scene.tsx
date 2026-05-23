// components/presentation/Scene.tsx
// Базовая обёртка для всех сцен. Отвечает только за shell:
// padding, dark-режим, grid-структуру header/body/footer.
// Содержимое каждой сцены — конкретный компонент из components/scenes/.

import type { ReactNode } from 'react';

type Props = {
  id: string;
  label: string;     // "01 Hero"
  step: number;
  dark?: boolean;
  className?: string;
  children: ReactNode;
};

export function Scene({ id, label, step, dark = false, className = '', children }: Props) {
  return (
    <section
      id={id}
      data-screen-label={label}
      data-step={step}
      className={`scene ${dark ? 'dark' : ''} ${className}`}
    >
      {children}
    </section>
  );
}
