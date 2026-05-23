// cases/kvoit.ts
// Данные кейса КВОИТ.
// В спринте 2 сюда переедет всё содержимое из 5P_final.html.

import type { CaseStudy } from './_types';

export const kvoit: CaseStudy = {
  slug: 'kvoit',
  title: '5P · Защитный пакет — КВОИТ',
  client: 'КВОИТ',
  date: '2026-03-15',
  scenes: [
    {
      kind: 'hero',
      step: 1,
      label: '01 Hero',
      name: 'Открытие',
      title: '5P · Защитный пакет',
      lead: 'Разбор встречи методом Минцберга.',
    },
    // TODO в спринте 2: остальные 14 сцен
  ],
};
