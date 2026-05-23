// lib/renderInline.tsx
// Inline-разметка для текстовых полей контента.
// Заменяет необходимость в dangerouslySetInnerHTML.
//
// Поддерживаемый синтаксис:
//   *курсив*  → <em>курсив</em>
//   \n        → <br /> (для многострочных заголовков)
//
// Расширение в будущем (НЕ делай сейчас): **жирный**, [ссылка](url) — добавим
// когда появится первый use-case. Сейчас этого в макете нет.

import type { ReactNode } from 'react';

/**
 * Превращает строку с inline-разметкой в массив ReactNode.
 * Безопасно: никогда не вставляет произвольный HTML, только <em> и <br />.
 */
export function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let key = 0;

  // Сначала режем по \n — каждый сегмент становится строкой
  // с возможным <br /> между ними.
  const lines = text.split('\n');

  lines.forEach((line, lineIdx) => {
    // Внутри строки режем по парам *...*
    // Регекс: захватывает пары звёздочек, не жадный, без переносов внутри.
    const parts = line.split(/(\*[^*\n]+\*)/g);

    parts.forEach((part) => {
      if (part.length === 0) return;
      if (part.startsWith('*') && part.endsWith('*')) {
        nodes.push(<em key={key++}>{part.slice(1, -1)}</em>);
      } else {
        nodes.push(<span key={key++}>{part}</span>);
      }
    });

    // <br /> между строками, но не после последней
    if (lineIdx < lines.length - 1) {
      nodes.push(<br key={key++} />);
    }
  });

  return nodes;
}
