'use client';

// Маленький SSR-безопасный хук: на сервере и до mount возвращает false,
// на mount синхронизируется с matchMedia и слушает resize. Используется
// в Plan Dock, чтобы отключить translateX(140vw) на узких экранах,
// где карточки идут вертикальным стеком и горизонтальный въезд
// семантически бессмыслен.

import { useEffect, useState } from 'react';

export function useIsMobile(maxWidthPx: number = 768): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${maxWidthPx}px)`);
    setIsMobile(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [maxWidthPx]);

  return isMobile;
}
