'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import DownloadGate from './download-gate';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function ReleaseGatePage({ params }: PageProps) {
  const [slug, setSlug] = useState<string>('');
  const [release, setRelease] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.resolve(params).then((resolvedParams) => {
      if (resolvedParams?.slug) {
        setSlug(resolvedParams.slug);
      }
    });
  }, [params]);

  useEffect(() => {
    if (!slug) return;

    const loadData = async () => {
      setLoading(true);
      const { data } = await supabase
        .from('releases')
        .select('*')
        .eq('slug', slug)
        .single();

      setRelease(data);
      setLoading(false);

      await supabase.rpc('increment_release_views', { target_slug: slug });
    };

    loadData();
  }, [slug]);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#09090b] flex items-center justify-center text-zinc-500 font-mono text-xs uppercase tracking-[0.2em]">
        Loading release...
      </main>
    );
  }

  if (!release) {
    return (
      <main className="min-h-screen bg-[#09090b] flex items-center justify-center text-zinc-400 text-sm">
        Release not found
      </main>
    );
  }

  const streamingLinks = [
    release.spotify_url && { name: 'Spotify', url: release.spotify_url },
    release.apple_music_url && { name: 'Apple Music', url: release.apple_music_url },
    release.soundcloud_url && { name: 'SoundCloud', url: release.soundcloud_url },
  ].filter(Boolean) as { name: string; url: string }[];

  return (
    <main className="min-h-screen bg-[#09090b] text-white relative overflow-hidden flex flex-col lg:flex-row selection:bg-white selection:text-black">
      {/* Общий размытый фон от обложки на весь экран */}
      {release.cover_url ? (
        <div
          className="fixed inset-0 bg-cover bg-center scale-125 blur-[95px] opacity-55 pointer-events-none"
          style={{ backgroundImage: `url(${release.cover_url})` }}
        />
      ) : (
        <div className="fixed inset-0 bg-gradient-to-br from-zinc-900 via-[#09090b] to-black pointer-events-none" />
      )}
      <div className="fixed inset-0 bg-black/45 pointer-events-none" />

      {/* ЛЕВАЯ КОЛОНКА: Логотип и крупная обложка по центру */}
      <section className="relative z-10 w-full lg:w-[62%] min-h-[420px] lg:min-h-screen flex flex-col justify-between p-6 sm:p-10">
        {/* Верхний левый логотип */}
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5 group">
            <span className="w-6 h-6 rounded-lg bg-white text-black flex items-center justify-center font-black text-xs shadow-md">
              D
            </span>
            <span className="text-sm font-black tracking-[0.18em] text-white uppercase drop-shadow">
              DROPPER
            </span>
          </Link>
        </div>

        {/* Обложка по центру */}
        <div className="my-8 lg:my-auto flex items-center justify-center">
          <div className="w-64 h-64 sm:w-80 sm:h-80 xl:w-[370px] xl:h-[370px] rounded-xl overflow-hidden shadow-[0_28px_70px_rgba(0,0,0,0.75)] border border-white/15 bg-zinc-900/90 flex items-center justify-center">
            {release.cover_url ? (
              <img
                src={release.cover_url}
                alt={release.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-5xl text-zinc-600">♪</span>
            )}
          </div>
        </div>

        {/* Пустой блок для выравнивания центра на десктопе */}
        <div className="hidden lg:block h-6" />
      </section>

      {/* ПРАВАЯ КОЛОНКА: Полупрозрачная панель как в Hypeddit */}
      <section className="relative z-10 w-full lg:w-[38%] lg:min-h-screen bg-zinc-950/65 backdrop-blur-2xl border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col justify-between p-6 sm:p-10 lg:px-10 lg:py-12">
        <div className="w-full max-w-md mx-auto lg:mx-0 my-auto">
          {/* Название трека и артист */}
          <div className="mb-6">
            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">
              {release.title}
            </h1>
            <p className="text-sm sm:text-base text-zinc-300 font-medium mt-0.5">
              {release.artist}
            </p>
          </div>

          {/* Если есть Download URL — показываем пошаговый Hypeddit Gate */}
          {release.download_url ? (
            <DownloadGate
              releaseId={release.id}
              downloadUrl={release.download_url}
              trackTitle={release.title}
              socialSteps={[
                release.spotify_url && {
                  id: 'spotify',
                  platform: 'Spotify',
                  label: 'Follow on Spotify',
                  url: release.spotify_url,
                },
                release.soundcloud_url && {
                  id: 'soundcloud',
                  platform: 'SoundCloud',
                  label: 'Follow on SoundCloud',
                  url: release.soundcloud_url,
                },
                release.instagram_url && {
                  id: 'instagram',
                  platform: 'Instagram',
                  label: 'Follow on Instagram',
                  url: release.instagram_url,
                },
                release.telegram_url && {
                  id: 'telegram',
                  platform: 'Telegram',
                  label: 'Join Telegram Channel',
                  url: release.telegram_url,
                },
              ].filter(Boolean) as any}
            />
          ) : null}

          {/* Ссылки на стриминги (если указаны) */}
          {streamingLinks.length > 0 && (
            <div className={release.download_url ? 'mt-5' : ''}>
              {release.download_url && (
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400 mb-2.5">
                  Or Stream On
                </p>
              )}
              <div className="space-y-2">
                {streamingLinks.map((item) => (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group w-full py-2.5 pl-4 pr-2.5 rounded-xl bg-black/50 hover:bg-black/75 border border-white/10 hover:border-white/25 flex items-center justify-between transition-all"
                  >
                    <span className="text-xs font-semibold text-zinc-100">{item.name}</span>
                    <span className="px-3 py-1 rounded-lg bg-white text-black text-[11px] font-bold group-hover:bg-zinc-200 transition-colors">
                      Play
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Нижний футер правой панели */}
        <footer className="mt-10 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-400">
          <span>Powered by Dropper</span>
          <span>By: Andrew Jester from Pool Team</span>
        </footer>
      </section>
    </main>
  );
}