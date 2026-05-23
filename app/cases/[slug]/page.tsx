// app/cases/[slug]/page.tsx
// Динамический роут кейса. В спринте 2 здесь будет SceneRouter.

import { notFound } from 'next/navigation';
import { getCase, listCases } from '@/cases/_registry';
import { Scene } from '@/components/presentation/Scene';

export function generateStaticParams() {
  return listCases().map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const study = getCase(slug);
  if (!study) notFound();

  return (
    <main>
      {study.scenes.map((scene, i) => (
        <Scene
          key={i}
          id={`s-${i}`}
          label={scene.label}
          step={scene.step}
          dark={scene.kind === 'hero'}
        >
          <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(32px, 5vw, 72px)' }}>
            {scene.kind === 'hero' ? scene.title : scene.label}
          </h1>
        </Scene>
      ))}
    </main>
  );
}
