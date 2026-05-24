// components/scenes/MetricScene.tsx
// Сцена 03 — 5P-метрика стратегии.
// Слева: kicker + огромное "9 / 10" + lede.
// Справа: квадратная SVG-матрица 400×400 — micro-grid 8×8, центральные оси,
// траектория от origin (60,345) до пин-точки (рассчитанной из data.pin),
// pulse-кольца вокруг пина (CSS @keyframes matrixRing), 4 quadrant-label
// в углах, pin-tag и подписи осей.

import { Reveal } from '@/components/presentation/Reveal';
import { SceneHeader } from '@/components/primitives/SceneHeader';
import { SceneFooter } from '@/components/primitives/SceneFooter';
import { renderInline } from '@/lib/renderInline';
import type { MetricScene as MetricSceneData } from '@/cases/_types';

type Props = { data: MetricSceneData; index: number; total: number };

// Координаты пина на SVG 0..400. Position по X (слева направо), Исход по Y
// (снизу вверх — поэтому 1 - outcome для SVG, где y растёт вниз).
const SVG_SIZE = 400;

export function MetricScene({ data, index, total }: Props) {
  const pad = String(index + 1).padStart(2, '0');
  const totalPad = String(total).padStart(2, '0');

  const pinX = data.pin.position * SVG_SIZE;
  const pinY = (1 - data.pin.outcome) * SVG_SIZE;

  const quadrants = [
    { pos: 'tl' as const, ...data.quadrants.tl },
    { pos: 'tr' as const, ...data.quadrants.tr },
    { pos: 'bl' as const, ...data.quadrants.bl },
    { pos: 'br' as const, ...data.quadrants.br },
  ];

  return (
    <>
      <div className="watermark" aria-hidden="true">
        <span>9·10</span>
      </div>

      <SceneHeader
        markerEm={data.marker.em}
        markerText={data.marker.text}
        right={<span className="mono-tag">{pad} / {totalPad}</span>}
      />

      <div className="scene-body">
        <div className="metric-stage">
          <div>
            <Reveal delay={0}>
              <p className="kicker">{data.kicker}</p>
            </Reveal>
            <Reveal delay={200}>
              <div className="metric-score">
                <span>{data.score.value}</span>
                <span className="slash">/</span>
                <span className="of">{data.score.max}</span>
              </div>
            </Reveal>
            <Reveal delay={500}>
              <p className="lede" style={{ marginTop: 24, maxWidth: '44ch' }}>
                {renderInline(data.lede)}
              </p>
            </Reveal>
          </div>

          <div className="metric-right">
            <Reveal delay={300}>
              <p className="label">5P-метрика стратегии</p>
            </Reveal>
            <Reveal delay={500}>
              <div className="matrix" aria-hidden="true">
                <div className="matrix__frame" />

                <svg
                  className="matrix__svg"
                  viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
                  preserveAspectRatio="none"
                >
                  <g className="micro-grid">
                    {[50, 100, 150, 250, 300, 350].map((x) => (
                      <line key={`vx${x}`} x1={x} y1="0" x2={x} y2={SVG_SIZE} />
                    ))}
                    {[50, 100, 150, 250, 300, 350].map((y) => (
                      <line key={`hy${y}`} x1="0" y1={y} x2={SVG_SIZE} y2={y} />
                    ))}
                  </g>

                  <line className="axis-line" x1="200" y1="0" x2="200" y2={SVG_SIZE} />
                  <line className="axis-line" x1="0" y1="200" x2={SVG_SIZE} y2="200" />

                  <g className="tick">
                    <line x1="100" y1="395" x2="100" y2="400" />
                    <line x1="200" y1="392" x2="200" y2="400" />
                    <line x1="300" y1="395" x2="300" y2="400" />
                    <line x1="0" y1="100" x2="5" y2="100" />
                    <line x1="0" y1="200" x2="8" y2="200" />
                    <line x1="0" y1="300" x2="5" y2="300" />
                  </g>

                  <circle className="traj-origin" cx="60" cy="345" r="3" />
                  <path
                    className="trajectory"
                    d={`M 60 345 Q 130 280 200 230 T ${pinX} ${pinY}`}
                  />

                  <circle className="ring r1" cx={pinX} cy={pinY} r="6" />
                  <circle className="ring r2" cx={pinX} cy={pinY} r="6" />
                  <circle className="ring r3" cx={pinX} cy={pinY} r="6" />

                  <circle className="pin-dot" cx={pinX} cy={pinY} r="6" />
                </svg>

                {quadrants.map((q) => (
                  <div key={q.pos} className={`matrix__label ${q.pos}`}>
                    <span className="num">{q.num}</span>
                    <span className="name">{q.name}</span>
                    <span className="desc">{q.desc}</span>
                  </div>
                ))}

                <div
                  className="matrix__pin-tag"
                  style={{ top: '36%', right: '-18px', transformOrigin: 'left' }}
                >
                  <span className="coord">{data.pin.label}</span>
                  <span className="lab">наша встреча</span>
                </div>

                <span className="matrix__axis matrix__axis--x">
                  <em>Position</em> →
                </span>
                <span className="matrix__axis matrix__axis--y">
                  <em>Исход</em> →
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <SceneFooter right="Metric" index={index} total={total} />
    </>
  );
}
