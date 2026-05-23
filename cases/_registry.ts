// cases/_registry.ts
// Маппинг slug → CaseStudy. Добавление нового кейса: import + запись в объект.

import type { CaseStudy } from './_types';
import { kvoit } from './kvoit';

export const cases: Record<string, CaseStudy> = {
  kvoit,
};

export function getCase(slug: string): CaseStudy | null {
  return cases[slug] ?? null;
}

export function listCases(): CaseStudy[] {
  return Object.values(cases);
}
