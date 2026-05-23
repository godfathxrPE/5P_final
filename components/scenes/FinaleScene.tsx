// components/scenes/FinaleScene.tsx
// Сцена 15 — итоговая. Заголовок в 3 строки + scorecard 5×grid + foot 3-cols.
// Watermark "9·10" — оценка кейса. Структура повторяет #s-finale из исходника.

import { Reveal } from '@/components/presentation/Reveal';
import { SceneHeader } from '@/components/primitives/SceneHeader';
import { SceneFooter } from '@/components/primitives/SceneFooter';
import { renderInline } from '@/lib/renderInline';
import type { FinaleScene as FinaleSceneData } from '@/cases/_types';

type Props = { data: FinaleSceneData; index: number; total: number };

export function FinaleScene({ data, index, total }: Props) {
  const pad = String(index + 1).padStart(2, '0');
  const totalPad = String(total).padStart(2, '0');

  return (
    <>
      <div className="watermark" aria-hidden="true">
        <span>9·10</span>
      </div>

      <SceneHeader
        markerEm={data.marker.em}
        markerText={data.marker.text}
        right={`${pad} / ${totalPad}`}
      />

      <div className="scene-body">
        <div>
          <Reveal delay={0}>
            <p className="kicker">{data.kicker}</p>
          </Reveal>
          <h2 className="finale-title" style={{ marginTop: 18 }}>
            {data.titleLines.map((line, i) => (
              <span key={i}>
                <Reveal as="span" variant="mask" delay={120 + i * 180}>
                  {renderInline(line)}
                </Reveal>
                {i < data.titleLines.length - 1 && <br />}
              </span>
            ))}
          </h2>
        </div>

        <Reveal delay={700}>
          <div className="scorecard">
            {data.scorecard.map((item) => (
              <div key={item.name} className="scoreitem">
                <span className="name">{item.name}</span>
                <div className="score">
                  {item.score}
                  <span className="of">/ {item.max}</span>
                </div>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <div />

        <div className="finale-foot">
          {data.footer.map((col, i) => (
            <Reveal key={col.title} delay={900 + i * 80}>
              <div className="col">
                <h5>{col.title}</h5>
                <p>{renderInline(col.body)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <SceneFooter
        right="Финал"
        index={index}
        total={total}
      />
    </>
  );
}
