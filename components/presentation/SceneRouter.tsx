// components/presentation/SceneRouter.tsx
// Маршрутизатор сцен по kind.
// В этом подспринте — все сцены отображают только название типа + JSON-dump.
// В спринтах 3-6 каждый case будет возвращать настоящий компонент.

import type { Scene } from '@/cases/_types';
import { Scene as SceneShell } from './Scene';

type Props = { scene: Scene; index: number };

export function SceneRouter({ scene, index }: Props) {
  // Discriminated union — TypeScript заставит обработать все варианты.
  // Если добавишь новый kind в _types.ts, но забудешь case здесь —
  // компилятор выдаст ошибку в default-ветке через assertNever.
  switch (scene.kind) {
    case 'hero':
    case 'passport':
    case 'metric':
    case 'divider':
    case 'pin-horizontal':
    case 'pin-vertical':
    case 'prize':
    case 'dock':
    case 'focus-card':
    case 'finale': {
      const isDark =
        scene.kind === 'hero' ||
        scene.kind === 'finale' ||
        scene.kind === 'divider';

      return (
        <SceneShell
          id={`s-${index + 1}-${scene.kind}`}
          label={scene.label}
          step={scene.step}
          dark={isDark}
        >
          <DebugPlaceholder scene={scene} />
        </SceneShell>
      );
    }
    default:
      return assertNever(scene);
  }
}

/**
 * Временная заглушка. Удалить в спринте 3 — заменить настоящими
 * компонентами из components/scenes/*.
 */
function DebugPlaceholder({ scene }: { scene: Scene }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ fontFamily: 'var(--mono)', fontSize: 12, opacity: 0.6 }}>
        {scene.label} · kind: <strong>{scene.kind}</strong>
      </div>
      <h1
        style={{
          fontFamily: 'var(--serif)',
          fontSize: 'clamp(28px, 4vw, 56px)',
          fontWeight: 500,
          lineHeight: 1.05,
          margin: 0,
        }}
      >
        {scene.label}
      </h1>
      <details style={{ fontFamily: 'var(--mono)', fontSize: 11, opacity: 0.5 }}>
        <summary>data</summary>
        <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
          {JSON.stringify(scene, null, 2)}
        </pre>
      </details>
    </div>
  );
}

function assertNever(x: never): never {
  throw new Error(`Unhandled scene kind: ${JSON.stringify(x)}`);
}
