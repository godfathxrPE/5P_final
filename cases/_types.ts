// cases/_types.ts
// Дискриминированный union для всех типов сцен.
//
// Соглашение по inline-разметке в строках:
//   *слово*  → курсив (em)
//   \n       → перенос строки (br)
// Парсер: lib/renderInline.tsx

export type SceneBase = {
  step: number;        // 1..15, порядковый номер для прогресс-индикатора
  label: string;       // "01 Hero", "02 Паспорт" — для presenter-режима
  name: string;        // категория: "Открытие" | "Position" | "Ploy" | ...
};

// ============================================================
// 1. HERO (slide 01)
// ============================================================
export type HeroScene = SceneBase & {
  kind: 'hero';
  marker: { em: string; text: string };  // "Защита · Практикум 3 · Школа..."
  version: string;                        // "v 1.0 · 2026"
  topMarker: string;                      // "Стратегия 5P Минцберга · Кейс КВОИТ"
  titleLine1: string;                     // "5P"
  titleLine2: string;                     // "Защитный пакет."
  meta: Array<{
    label: string;                        // "Команда" | "Клиент" | "Встреча"
    text: string;
  }>;
};

// ============================================================
// 2. PASSPORT (slide 02) — с hover-reveal по строкам
// ============================================================
export type PassportScene = SceneBase & {
  kind: 'passport';
  marker: { em: string; text: string };
  kicker: string;                         // "Кейс"
  title: string;                          // с *курсив* и \n
  lede: string;
  hint: string;                           // "Наведите на пункт"
  rows: Array<{
    idx: string;                          // "01" | "02" | ...
    key: string;                          // "Клиент" | "Программа" | ...
    value: string;                        // с возможной *курсив*-разметкой
  }>;
};

// ============================================================
// 3. METRIC (slide 03) — 5P-матрица с траекторией и пином
// ============================================================
export type MetricScene = SceneBase & {
  kind: 'metric';
  marker: { em: string; text: string };
  kicker: string;
  score: { value: number; max: number };
  lede: string;
  // Координаты пина на матрице (в 0..1, где 0,0 — bottom-left).
  // Используется в SVG-визуализации в спринте 3.
  pin: { position: number; outcome: number; label: string };
  quadrants: {
    tl: { num: string; name: string; desc: string };
    tr: { num: string; name: string; desc: string };
    bl: { num: string; name: string; desc: string };
    br: { num: string; name: string; desc: string };
  };
};

// ============================================================
// 4. DIVIDER (slides 04, 06, 08, 10, 12) — переиспользуется ×5
// ============================================================
export type DividerScene = SceneBase & {
  kind: 'divider';
  marker: { em: string; text: string };
  indexBig: string;                       // "01" | ... | "05"
  indexOf: string;                        // "из 05"
  title: string;                          // с *курсив* и \n
  paragraphs: string[];                   // 1-2 абзаца лида
};

// ============================================================
// 5. PIN-HORIZONTAL (slide 05 Position) — pin + horizontal scroll
// ============================================================
type PinFrameStatus = 'ok' | 'warn' | 'rsv' | 'imp' | 'miss';
type PinFrameRating = 'hi' | 'mid' | 'rsv' | 'imp';

export type PinHorizontalScene = SceneBase & {
  kind: 'pin-horizontal';
  marker: { em: string; text: string };
  counter: { total: string };             // "/ 11"
  introFrame: {
    bg: string;                           // фоновый watermark
    label: string;
    title: string;
    lede: string;
    cta: string;                          // "→ Скрольте дальше"
  };
  frames: Array<{
    idx: string;
    bg: string;
    labelMain: string;                    // "Индикатор"
    status: { kind: PinFrameStatus; text: string };
    rating?: { kind: PinFrameRating; text: string };
    title: string;
    proof: string;
    note: string;
  }>;
  footerCaption: string;
  footerRight: string;
};

// ============================================================
// 5b. PLOY-PIN (slide 09) — pin + horizontal scroll, 10 ходов
// Структурно близок к pin-horizontal, но семантически отдельный:
// rating обязателен, footerCaption/footerRight иные, в 4.2+ получит
// собственный визуальный язык (battle-cards, focus-loop).
// ============================================================
export type PloyRating = { kind: PinFrameRating; text: string };
export type PloyStatus = { kind: PinFrameStatus; text: string };

export type PloyMove = {
  idx: string;                            // "01" .. "10"
  bg: string;                             // фоновый watermark
  labelMain: string;                      // "Ход"
  status: PloyStatus;                     // "✓ Произнесён" | "~ Частично" | ...
  rating: PloyRating;                     // обязателен в Ploy
  title: string;                          // "*Срок-разрыв.*"
  proof: string;                          // «цитата из встречи»
  note: string;                           // подпись-вердикт
};

export type PloyPinScene = SceneBase & {
  kind: 'ploy-pin';
  marker: { em: string; text: string };
  counter: { total: string };             // "/ 10"
  introFrame: {
    bg: string;
    label: string;
    title: string;
    lede: string;
    cta: string;
  };
  moves: PloyMove[];
  footerCaption: string;
  footerRight: string;
};

// ============================================================
// 6. PATTERNS-PIN (slide 11) — Combat Frames: strike (quote)/counter (reply)
// Имя историческое в коде проекта было 'pin-vertical' до спринта 6;
// переименовано в 'patterns-pin' в спринте 6 (см. PatternsPinScene.tsx).
// ============================================================
export type PatternsPinScene = SceneBase & {
  kind: 'patterns-pin';
  marker: { em: string; text: string };
  counter: { total: string };
  introFrame: {
    bg: string;
    label: string;
    title: string;
    lede?: string;                        // опционально — не во всех кейсах есть
    cta: string;
  };
  frames: Array<{
    idx: string;
    bg: string;
    label1: string;                       // "Провокация № 01"
    label2: string;                       // "Провокация на дестабилизацию"
    quote: string;
    reply: string;
    verdict: string;
  }>;
  footerCaption: string;
  footerRight: string;
};

// ============================================================
// 7. PRIZE (slide 07) — особая сцена с большой цитатой
// ============================================================
export type PrizeScene = SceneBase & {
  kind: 'prize';
  marker: { em: string; text: string };
  kicker: string;
  quoteLines: string[];                   // каждая строка анимируется отдельно
  attribution: string;
  result: {
    label: string;
    title: string;
    body: string;
    extra: {
      label: string;
      text: string;
    };
  };
};

// ============================================================
// 8. DOCK (slide 13) — Plan: 4 карточки + KT-блок
// ============================================================
export type DockScene = SceneBase & {
  kind: 'dock';
  marker: { em: string; text: string };
  bgNum: string;
  kicker: string;
  title: string;
  cards: Array<{
    label: string;                        // "Такт 1 · Открытие"
    range: string;                        // "0—8"
    unit: string;                         // "мин"
    plan: string;
    fact: string;
    desc: string;
    delta: { tone: 'plus' | 'minus'; text: string };
  }>;
  ktLabel: string;
  kt: Array<{
    tone: 'green' | 'yellow' | 'red';
    label: string;
    title: string;
    verdict: string;
  }>;
};

// ============================================================
// 9. FOCUS-CARD (slide 14) — интерактивный карусель ±Position
// ============================================================
export type FocusCardScene = SceneBase & {
  kind: 'focus-card';
  marker: { em: string; text: string };
  kicker: string;
  title: string;
  plusCount: number;
  minusCount: number;
  hint: string;
  items: Array<{
    kind: 'plus' | 'minus';
    title: string;
    detail: string;
  }>;
};

// ============================================================
// 10. FINALE (slide 15) — сводная оценка
// ============================================================
export type FinaleScene = SceneBase & {
  kind: 'finale';
  marker: { em: string; text: string };
  kicker: string;
  titleLines: string[];                   // 3 строки
  scorecard: Array<{
    name: string;
    score: number;
    max: number;
    desc: string;
  }>;
  footer: Array<{
    title: string;
    body: string;
  }>;
};

// ============================================================
// UNION
// ============================================================
export type Scene =
  | HeroScene
  | PassportScene
  | MetricScene
  | DividerScene
  | PinHorizontalScene
  | PloyPinScene
  | PatternsPinScene
  | PrizeScene
  | DockScene
  | FocusCardScene
  | FinaleScene;

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  date: string;
  scenes: Scene[];
};
