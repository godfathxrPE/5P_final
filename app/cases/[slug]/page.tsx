// app/cases/[slug]/page.tsx
// SSG-рендер кейса: пробегает по scenes и делегирует SceneRouter.

import { notFound } from 'next/navigation';
import { getCase, listCases } from '@/cases/_registry';
import { SceneRouter } from '@/components/presentation/SceneRouter';

export function generateStaticParams() {
  return listCases().map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const study = getCase(slug);
  return {
    title: study?.title ?? '5P',
    description: `Кейс: ${study?.client ?? ''}`,
  };
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const study = getCase(slug);
  if (!study) notFound();

  return (
    <main>
      {study.scenes.map((scene, i) => (
        <SceneRouter key={i} scene={scene} index={i} total={study.scenes.length} />
      ))}
    </main>
  );
}
