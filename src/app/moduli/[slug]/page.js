import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { MODULES } from '@/data/modules';
import { ChapterCard } from '@/components/ChapterCard';

export function generateStaticParams() {
  return MODULES.map((mod) => ({ slug: mod.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const mod = MODULES.find((m) => m.slug === slug);
  return { title: mod ? `${mod.title} | EduSim` : 'EduSim' };
}

export default async function ModulePage({ params }) {
  const { slug } = await params;
  const mod = MODULES.find((m) => m.slug === slug);

  if (!mod) notFound();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Gornja navigacija */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <Link
            href="/"
            className="text-2xl font-extrabold tracking-tight text-blue-600"
          >
            EduSim
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Svi moduli</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6">
        {/* Naslov modula */}
        <section className="mb-10">
          <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 mb-3">
            {mod.grade}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            {mod.title}
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600 leading-relaxed">
            {mod.shortDescription}
          </p>
        </section>

        {/* Kartice poglavlja */}
        <section aria-labelledby="poglavlja-naslov">
          <h2
            id="poglavlja-naslov"
            className="mb-4 text-lg font-semibold text-slate-800"
          >
            Poglavlja
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {mod.chapters.map((chapter, index) => (
              <ChapterCard
                key={chapter.id}
                chapter={chapter}
                number={index + 1}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
