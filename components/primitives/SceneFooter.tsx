// components/primitives/SceneFooter.tsx
// Подвал сцены: левый слот + статичная progress-дорожка с N точками
// + правый слот. Активная точка по index подсвечена carmine.
// В спринте 4 со ScrollTrigger дорожка станет реактивной.

import type { ReactNode } from 'react';

type Props = {
  left?: ReactNode;
  right: ReactNode;
  index?: number;   // 0-based индекс активной точки
  total?: number;   // общее число точек (= scenes.length)
};

export function SceneFooter({ left, right, index, total }: Props) {
  const showDots = typeof index === 'number' && typeof total === 'number';

  return (
    <footer className="scene-foot">
      <div>{left ?? ''}</div>

      {showDots && (
        <div className="progress" aria-hidden="true">
          <div className="track">
            <div className="dots">
              {Array.from({ length: total }, (_, i) => (
                <span key={i} className={i === index ? 'active' : ''} />
              ))}
            </div>
          </div>
        </div>
      )}

      <div>{right}</div>
    </footer>
  );
}
