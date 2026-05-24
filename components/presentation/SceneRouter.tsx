// components/presentation/SceneRouter.tsx
// Маршрутизатор сцен по kind. В спринте 3.2 включены три типа:
// hero / divider / finale — остальные пока на DebugPlaceholder
// и будут реализованы в спринтах 3.3 и 4-6.

import type { Scene } from '@/cases/_types';
import { Scene as SceneShell } from './Scene';
import { HeroScene } from '@/components/scenes/HeroScene';
import { DividerScene } from '@/components/scenes/DividerScene';
import { FinaleScene } from '@/components/scenes/FinaleScene';
import { PassportScene } from '@/components/scenes/PassportScene';
import { MetricScene } from '@/components/scenes/MetricScene';
import { PrizeScene } from '@/components/scenes/PrizeScene';
import { PloyPinScene } from '@/components/scenes/PloyPinScene';
import { PositionPinScene } from '@/components/scenes/PositionPinScene';
import { PatternsPinScene } from '@/components/scenes/PatternsPinScene';
import { PlanDockScene } from '@/components/scenes/PlanDockScene';

type Props = { scene: Scene; index: number; total: number };

export function SceneRouter({ scene, index, total }: Props) {
  switch (scene.kind) {
    case 'hero':
      return (
        <SceneShell
          id={`s-${index + 1}-hero`}
          label={scene.label}
          step={scene.step}
          dark
          className="hero"
        >
          <HeroScene data={scene} index={index} total={total} />
        </SceneShell>
      );

    case 'divider':
      return (
        <SceneShell
          id={`s-${index + 1}-divider`}
          label={scene.label}
          step={scene.step}
          dark
          className="divider"
        >
          <DividerScene data={scene} index={index} total={total} />
        </SceneShell>
      );

    case 'finale':
      return (
        <SceneShell
          id={`s-${index + 1}-finale`}
          label={scene.label}
          step={scene.step}
          dark
          className="finale"
        >
          <FinaleScene data={scene} index={index} total={total} />
        </SceneShell>
      );

    case 'passport':
      return (
        <SceneShell
          id={`s-${index + 1}-passport`}
          label={scene.label}
          step={scene.step}
          className="passport"
        >
          <PassportScene data={scene} index={index} total={total} />
        </SceneShell>
      );

    case 'metric':
      return (
        <SceneShell
          id={`s-${index + 1}-metric`}
          label={scene.label}
          step={scene.step}
          className="metric"
        >
          <MetricScene data={scene} index={index} total={total} />
        </SceneShell>
      );

    case 'prize':
      return (
        <SceneShell
          id={`s-${index + 1}-prize`}
          label={scene.label}
          step={scene.step}
          className="prize"
        >
          <PrizeScene data={scene} index={index} total={total} />
        </SceneShell>
      );

    case 'ploy-pin':
      // Сцена сама рендерит собственный <section> — 5 вертикальных слайдов.
      return <PloyPinScene scene={scene} />;

    case 'pin-horizontal':
      // Vertical Sticky Reader: 12 экранов (intro + 11), сцена сама управляет sticky-host.
      return <PositionPinScene scene={scene} />;

    case 'patterns-pin':
      // Two-column editorial: цитата клиента + наш ответ + verdict pill.
      return <PatternsPinScene scene={scene} />;

    case 'dock':
      // Phased reveal dashboard: header → 4 cards (stagger) → KT-блок.
      return <PlanDockScene scene={scene} index={index} total={total} />;

    case 'focus-card': {
      // Эти типы свёрстаются в спринтах 4-6.
      return (
        <SceneShell
          id={`s-${index + 1}-${scene.kind}`}
          label={scene.label}
          step={scene.step}
        >
          <DebugPlaceholder scene={scene} />
        </SceneShell>
      );
    }

    default:
      return assertNever(scene);
  }
}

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
