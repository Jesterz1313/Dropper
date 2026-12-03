'use client';

import Link from 'next/link';
import { useLanguage, TermsLinkButton } from '../language-provider';

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-[#09090b] text-white flex flex-col items-center justify-center p-6 relative overflow-hidden select-none selection:bg-white selection:text-black">
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_65%,transparent_100%)] pointer-events-none"
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-white/[0.04] rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-2xl w-full text-center relative z-10 flex flex-col items-center">
        <h1 className="text-6xl sm:text-8xl md:text-9xl font-black tracking-tighter uppercase leading-none bg-gradient-to-b from-white via-zinc-200 to-zinc-600 bg-clip-text text-transparent">
          DROPPER
        </h1>

        <p className="text-base sm:text-xl md:text-2xl font-medium text-zinc-400 tracking-tight mt-4 mb-10 max-w-md">
          {t('heroSubtitle')}
        </p>

        <Link
          href="/studio-8f4k9x"
          className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-white text-black hover:bg-zinc-200 active:scale-[0.98] font-bold text-sm sm:text-base shadow-[0_12px_40px_rgba(255,255,255,0.14)] transition-all cursor-pointer"
        >
          <span>{t('artistPortal')}</span>
          <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
        </Link>
      </div>

      <footer className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-medium tracking-wider text-zinc-500 z-10">
        <span className="uppercase tracking-[0.18em] text-zinc-600">Dropper Platform</span>
        <div className="flex items-center gap-3">
          <TermsLinkButton />
          <span className="text-zinc-700">•</span>
          <span>By: Andrew Jester from Pool Team</span>
        </div>
      </footer>
    </main>
  );
}