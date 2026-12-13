import Link from 'next/link';
import { LogIn, Sparkles } from 'lucide-react';
import { MODULES } from '@/data/modules';
import { ModuleCard } from '@/components/ModuleCard';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Gornja navigacija */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          {/* Gornji lijevi kut: naziv aplikacije */}
          <Link
            href="/"
            className="flex items-center gap-2 text-2xl font-extrabold tracking-tight text-blue-600"
          >
            <span>EduSim</span>
          </Link>

          {/* Gornji desni kut: prijava profesora s ikonom */}
          <Link
            href="/prijava"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-xs transition hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700"
          >
            <LogIn className="h-4 w-4" />
            <span>Prijava profesora</span>
          </Link>
        </div>
      </header>

      {/* Glavni sadržaj */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6">
        {/* Naslovni dio ispod zaglavlja */}
        <section className="mb-10 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white shadow-sm">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium mb-3">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Matematika u primjeni • 7. i 8. razred</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Edukacija uz pomoć simulacija i analizom čestih grešaka
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-blue-100">
            Odaberi nastavni modul, istraži interaktivne simulacije i provjeri svoje znanje uz ciljane povratne informacije.
          </p>
        </section>

        {/* Lista modula */}
        <section aria-labelledby="moduli-naslov" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 id="moduli-naslov" className="text-lg font-semibold text-slate-800">
              Dostupni moduli
            </h2>
            <span className="text-xs text-slate-500">Otvoreni pristup za sve učenike</span>
          </div>

          <div className="flex flex-col gap-4">
            {MODULES.map((mod) => (
              <ModuleCard key={mod.id} module={mod} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}