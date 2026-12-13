import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function ModuleCard({ module }) {
  return (
    <Link
      href={`/moduli/${module.slug}`}
      className="group block rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-blue-400 hover:shadow-md"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-8">
        {/* Lijeva strana: oznaka razreda i naziv modula */}
        <div className="md:w-1/3 shrink-0">
          <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 mb-2">
            {module.grade}
          </span>
          <h2 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
            {module.title}
          </h2>
        </div>

        {/* Desna strana: kratki opis i strelica */}
        <div className="flex items-center justify-between gap-4 md:w-2/3 md:border-l md:border-slate-100 md:pl-8">
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {module.shortDescription}
          </p>
          <span className="shrink-0 rounded-full bg-slate-100 p-2 text-slate-600 transition-transform group-hover:translate-x-1 group-hover:bg-blue-600 group-hover:text-white">
            <ArrowRight className="h-5 w-5" />
          </span>
        </div>
      </div>
    </Link>
  );
}