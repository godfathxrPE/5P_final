// components/scenes/PrizeScene.tsx
// Сцена 07 — главный приз стратегии Perspective.
// Слева: kicker → большая editorial-цитата клиента (4 строки с reveal-mask
// построчно, открывающая «») → атрибуция мелким caps.
// Справа: result-блок с border-left carmine: label/h4/p + дополнительный
// под-блок «Дополнительно» под горизонтальной чертой.

import { Reveal } from '@/components/presentation/Reveal';
import { SceneHeader } from '@/components/primitives/SceneHeader';
import { SceneFooter } from '@/components/primitives/SceneFooter';
import { renderInline } from '@/lib/renderInline';
import type { PrizeScene as PrizeSceneData } from '@/cases/_types';

type Props = { data: PrizeSceneData; index: number; total: number };

export function PrizeScene({ data, index, total }: Props) {
  const pad = String(index + 1).padStart(2, '0');
  const totalPad = String(total).padStart(2, '0');

  return (
    <>
      <div className="watermark left" aria-hidden="true">
        <span>prize</span>
      </div>

      <SceneHeader
        markerEm={data.marker.em}
        markerText={data.marker.text}
        right={<span className="mono-tag">{pad} / {totalPad}</span>}
      />

      <div className="scene-body">
        <div className="prize-stage">
          <div>
            <Reveal delay={0}>
              <p className="kicker">{data.kicker}</p>
            </Reveal>

            <div className="prize-quote" style={{ marginTop: 20 }}>
              <Reveal as="span" delay={120}>
                <span className="q-mark">«</span>
              </Reveal>
              {data.quoteLines.map((line, i) => (
                <span key={i}>
                  <Reveal as="span" variant="mask" delay={280 + i * 100}>
                    {renderInline(line)}
                  </Reveal>
                  {i < data.quoteLines.length - 1 && <br />}
                </span>
              ))}
            </div>

            <Reveal delay={800}>
              <p className="prize-attribution">{data.attribution}</p>
            </Reveal>
          </div>

          <div className="prize-result">
            <Reveal delay={200}>
              <p className="label">{data.result.label}</p>
            </Reveal>
            <Reveal delay={320}>
              <h4>{data.result.title}</h4>
            </Reveal>
            <Reveal delay={440}>
              <p>{renderInline(data.result.body)}</p>
            </Reveal>
            {data.result.extra && (
              <Reveal delay={600}>
                <div className="prize-result__extra">
                  <p className="label">{data.result.extra.label}</p>
                  <p className="prize-result__extra-body">
                    {data.result.extra.text}
                  </p>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </div>

      <SceneFooter right="Perspective" index={index} total={total} />
    </>
  );
}
