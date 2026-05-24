// components/scenes/PassportScene.tsx
// Сцена 02 — Паспорт встречи.
// Шесть строк "idx · key · value". На hover строки значение раскрывается
// побуквенно через CSS-only stagger: каждая буква в <span class="char">
// со своей --ci, transition-delay: calc(--ci * 24ms).

import type { CSSProperties, ReactNode } from 'react';
import { Reveal } from '@/components/presentation/Reveal';
import { SceneHeader } from '@/components/primitives/SceneHeader';
import { SceneFooter } from '@/components/primitives/SceneFooter';
import { renderInline } from '@/lib/renderInline';
import type { PassportScene as PassportSceneData } from '@/cases/_types';

type Props = { data: PassportSceneData; index: number; total: number };

// CSS custom properties не входят в типы React, нужен каст.
type CSSVars = CSSProperties & Record<`--${string}`, string | number>;

// Превращает строку (с возможной *em*-разметкой) в массив <span class="char">
// и <span class="space"> с непрерывным индексом --ci, чтобы CSS-stagger
// шёл слева направо через все сегменты строки.
function renderValChars(text: string): ReactNode[] {
  const segments = text.split(/(\*[^*\n]+\*)/g);
  const nodes: ReactNode[] = [];
  let ci = 0;
  let segKey = 0;

  for (const seg of segments) {
    if (!seg) continue;
    const isEm = seg.startsWith('*') && seg.endsWith('*');
    const inner = isEm ? seg.slice(1, -1) : seg;

    const innerNodes: ReactNode[] = [];
    for (const ch of inner) {
      const styleVar = { '--ci': ci } as CSSVars;
      if (ch === ' ') {
        innerNodes.push(<span key={ci} className="space" style={styleVar} />);
      } else {
        innerNodes.push(
          <span key={ci} className="char" style={styleVar}>
            {ch}
          </span>
        );
      }
      ci++;
    }

    if (isEm) {
      nodes.push(<em key={`em-${segKey++}`}>{innerNodes}</em>);
    } else {
      nodes.push(...innerNodes);
    }
  }

  return nodes;
}

export function PassportScene({ data, index, total }: Props) {
  const pad = String(index + 1).padStart(2, '0');
  const totalPad = String(total).padStart(2, '0');

  return (
    <>
      <div className="watermark left" aria-hidden="true">
        <span>case</span>
      </div>

      <SceneHeader
        markerEm={data.marker.em}
        markerText={data.marker.text}
        right={<span className="mono-tag">{pad} / {totalPad}</span>}
      />

      <div className="scene-body">
        <div className="passport-grid">
          <div>
            <Reveal delay={0}>
              <p className="kicker">{data.kicker}</p>
            </Reveal>
            <Reveal variant="mask" delay={120}>
              <h2 className="h-section" style={{ margin: '14px 0 28px' }}>
                {renderInline(data.title)}
              </h2>
            </Reveal>
            <Reveal delay={300}>
              <p className="lede">{renderInline(data.lede)}</p>
            </Reveal>
          </div>

          <div className="passport-rows">
            <Reveal delay={160}>
              <p className="hover-hint">{data.hint}</p>
            </Reveal>
            {data.rows.map((row, i) => (
              <Reveal key={row.idx} delay={200 + i * 80}>
                <div className="prow">
                  <div className="idx">{row.idx}</div>
                  <div className="key">{row.key}</div>
                  <div className="val">{renderValChars(row.value)}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <SceneFooter right="Passport" index={index} total={total} />
    </>
  );
}
