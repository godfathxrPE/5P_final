// Преобразование строки verdict из данных кейса в семантический тон.
// Используется VerdictPill в two-column FrameStage для выбора цвета
// pill'а и aria-label.
//
// Соглашение по данным: verdict.text — короткая строка типа
// '✓ Отбита' / '✓ Нейтрализована' / '✗ Пропущена'. Парсим по корню слова,
// чтобы устоять к падежам и опечаткам в эмодзи.

export type VerdictTone = 'repelled' | 'neutralized' | 'missed';

export function parseVerdict(verdict: string): VerdictTone {
  const v = verdict.toLowerCase();
  if (v.includes('отбит')) return 'repelled';
  if (v.includes('нейтрализован')) return 'neutralized';
  if (v.includes('пропущен')) return 'missed';
  return 'neutralized'; // fallback — самый «нейтральный» по визуалу
}

// Без эмодзи — для aria-label.
export function verdictAriaText(tone: VerdictTone): string {
  switch (tone) {
    case 'repelled':
      return 'Отбита';
    case 'neutralized':
      return 'Нейтрализована';
    case 'missed':
      return 'Пропущена';
  }
}
