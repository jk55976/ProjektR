import Image from 'next/image';
import Link from 'next/link';

export function ChapterCard({ chapter, number }) {
  const content = (
    <>
      {/* Slika poglavlja kao pozadina kartice */}
      <Image
        src={chapter.image}
        alt=""
        fill
        loading="eager"
        sizes="(min-width: 640px) 480px, 100vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
      />
      {/* Zatamnjenje da tekst bude čitljiv na svakoj slici */}
      <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-950/75 via-45% to-transparent to-80% sm:via-slate-950/60 sm:via-30% sm:to-60%" />

      <div className="relative p-5 text-white sm:p-6">
        <h3 className="text-xl font-bold leading-snug">
          {number}. {chapter.title}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-200">
          {chapter.description}
        </p>
      </div>
    </>
  );

  const className =
    'group relative flex aspect-8/5 min-h-64 w-full items-end overflow-hidden rounded-2xl bg-slate-800 shadow-sm';

  // Kartica postaje poveznica čim poglavlje u modules.js dobije "href"
  if (chapter.href) {
    return (
      <Link
        href={chapter.href}
        className={`${className} transition-shadow hover:shadow-lg focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-blue-600`}
      >
        {content}
      </Link>
    );
  }

  return <div className={className}>{content}</div>;
}
