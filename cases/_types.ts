// cases/_types.ts
// Дискриминированный union для всех типов сцен в презентации.
// Добавление нового типа: 1) описать вариант здесь,
// 2) добавить компонент в components/scenes/,
// 3) добавить case в SceneRouter.tsx.

export type SceneBase = {
  step: number;        // порядковый номер для прогресс-индикатора
  label: string;       // "01 Hero", "02 Паспорт" — для presenter-режима
  name: string;        // короткое имя категории (Position, Ploy и т.д.)
};

export type HeroScene = SceneBase & {
  kind: 'hero';
  title: string;
  lead: string;
};

export type PassportScene = SceneBase & {
  kind: 'passport';
  rows: Array<{ label: string; value: string }>;
};

export type DividerScene = SceneBase & {
  kind: 'divider';
  letter: string;      // P / E / R и т.д. — крупная буква
  title: string;
  subtitle?: string;
};

export type PinHorizontalScene = SceneBase & {
  kind: 'pin-horizontal';
  title: string;
  frames: Array<{
    title: string;
    body: string;
  }>;
};

export type PinVerticalScene = SceneBase & {
  kind: 'pin-vertical';
  title: string;
  frames: Array<{
    title: string;
    body: string;
  }>;
};

export type DockScene = SceneBase & {
  kind: 'dock';
  title: string;
  cards: Array<{
    label: string;
    title: string;
    body: string;
  }>;
  ktItems: Array<{
    tone: 'green' | 'yellow' | 'red';
    text: string;
  }>;
};

export type FocusCardScene = SceneBase & {
  kind: 'focus-card';
  title: string;
  items: Array<{
    kind: 'plus' | 'minus';
    title: string;     // может содержать <em>...</em>
    detail: string;
  }>;
};

// TODO в спринте 2: добавить варианты Metric, Prize, Finale.

export type Scene =
  | HeroScene
  | PassportScene
  | DividerScene
  | PinHorizontalScene
  | PinVerticalScene
  | DockScene
  | FocusCardScene;

export type CaseStudy = {
  slug: string;
  title: string;        // "5P · Защитный пакет — КВОИТ"
  client: string;
  date: string;         // ISO
  scenes: Scene[];
};
