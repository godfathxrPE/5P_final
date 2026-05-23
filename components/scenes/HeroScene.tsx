// components/scenes/HeroScene.tsx
// Сцена 01 — открытие презентации.
// "5P / Защитный пакет." + три колонки команда/клиент/встреча.

import { Reveal } from '@/components/presentation/Reveal';
import { SceneHeader } from '@/components/primitives/SceneHeader';
import { SceneFooter } from '@/components/primitives/SceneFooter';
import type { HeroScene as HeroSceneData } from '@/cases/_types';

type Props = { data: HeroSceneData; index: number; total: number };

// titleLine2 уважает inline-разметку *слово* → <span class="word2"> — у hero
// своя семантика (paper, italic), не пересекается с <em> в .h-section.
function renderHeroLine2(text: string) {
  return text.split(/(\*[^*]+\*)/).map((part, i) => {
    if (part.startsWith('*') && part.endsWith('*')) {
      return <span key={i} className="word2">{part.slice(1, -1)}</span>;
    }
    return <span key={i}>{part}</span>;
  });
}

export function HeroScene({ data, index, total }: Props) {
  const pad = String(index + 1).padStart(2, '0');
  const totalPad = String(total).padStart(2, '0');

  return (
    <>
      <div className="watermark" aria-hidden="true">
        <span>5P</span>
      </div>

      <SceneHeader
        markerEm={data.marker.em}
        markerText={data.marker.text}
        right={data.version}
      />

      <div className="scene-body">
        <div>
          <Reveal delay={200}>
            <div className="marker-row">{data.topMarker}</div>
          </Reveal>

          <h1 className="hero-title" style={{ marginTop: 28 }}>
            <Reveal as="span" variant="mask" delay={300}>
              <span className="num">{data.titleLine1[0]}</span>
              {data.titleLine1.slice(1)}
            </Reveal>
            <br />
            <Reveal as="span" variant="mask" delay={500}>
              {renderHeroLine2(data.titleLine2)}
            </Reveal>
          </h1>

          <div className="hero-sub">
            {data.meta.map((col, i) => (
              <Reveal key={col.label} delay={900 + i * 100}>
                <div>
                  <h4>{col.label}</h4>
                  <p>{col.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <SceneFooter
        left={<span className="mono-tag">{pad} / {totalPad}</span>}
        right="Hero"
        index={index}
        total={total}
      />
    </>
  );
}
