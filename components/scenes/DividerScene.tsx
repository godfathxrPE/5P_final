// components/scenes/DividerScene.tsx
// Сцены 04, 06, 08, 10, 12 — разделители 5P (Position/Perspective/Ploy/Pattern/Plan).
// Структура: index-block (label + крупная цифра + "из 05") + правая колонка
// (h-section + 1-2 lede). Двухколоночная сетка задаётся через .divider .scene-body.

import { Reveal } from '@/components/presentation/Reveal';
import { SceneHeader } from '@/components/primitives/SceneHeader';
import { SceneFooter } from '@/components/primitives/SceneFooter';
import { renderInline } from '@/lib/renderInline';
import type { DividerScene as DividerSceneData } from '@/cases/_types';

type Props = { data: DividerSceneData; index: number; total: number };

export function DividerScene({ data, index, total }: Props) {
  const pad = String(index + 1).padStart(2, '0');
  const totalPad = String(total).padStart(2, '0');

  return (
    <>
      <div className="watermark" aria-hidden="true">
        <span>{data.name}</span>
      </div>

      <SceneHeader
        markerEm={data.marker.em}
        markerText={data.marker.text}
        right={`${pad} / ${totalPad}`}
      />

      <div className="scene-body">
        <div className="index-block">
          <Reveal delay={0}>
            <p className="label">Элемент</p>
          </Reveal>
          <Reveal as="span" variant="mask" delay={200}>
            <div className="big">{data.indexBig}</div>
          </Reveal>
          <div className="of">{data.indexOf}</div>
        </div>

        <div>
          <Reveal variant="mask" delay={300}>
            <h2 className="h-section">{renderInline(data.title)}</h2>
          </Reveal>

          {data.paragraphs.map((p, i) => (
            <Reveal key={i} delay={600 + i * 150}>
              <p className="lede">{renderInline(p)}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <SceneFooter
        right={`Divider · ${data.name}`}
        index={index}
        total={total}
      />
    </>
  );
}
