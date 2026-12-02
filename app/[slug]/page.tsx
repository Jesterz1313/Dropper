'use client';

import React, { useEffect, useState } from 'react';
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

  return (
    <main className="min-h-screen bg-[#09090b] text-white flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden selection:bg-white selection:text-black">
      {/* Динамическое размытое свечение от обложки на фоне */}
      {release.cover_url ? (
        <div
          className="fixed inset-0 bg-cover bg-center opacity-25 blur-[110px] scale-125 pointer-events-none transition-opacity duration-700"
          style={{ backgroundImage: `url(${release.cover_url})` }}
        />
      ) : (
        <div className="fixed top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/[0.03] rounded-full blur-[120px] pointer-events-none" />
      )}

      {/* Затемняющая виньетка */}
      <div className="fixed inset-0 bg-gradient-to-b from-black/40 via-[#09090b]/70 to-[#09090b] pointer-events-none" />

      {/* Главная карточка релиза */}
      <div className="w-full max-w-[420px] bg-zinc-900/75 backdrop-blur-2xl border border-white/10 p-6 sm:p-8 rounded-[32px] shadow-[0_24px_80px_rgba(0,0,0,0.85)] relative z-10 flex flex-col items-center text-center">
        {/* Обложка */}
        <div className="w-52 h-52 sm:w-56 sm:h-56 rounded-2xl overflow-hidden mb-6 shadow-[0_16px_40px_rgba(0,0,0,0.7)] bg-zinc-800/80 border border-white/10 flex items-center justify-center group">
          {release.cover_url ? (
            <img
              src={release.cover_url}
              alt={release.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-zinc-800 to-zinc-950 flex items-center justify-center">
              <span className="text-3xl opacity-50">🎵</span>
            </div>
          )}
        </div>

        {/* Бейдж, название и артист */}
        <span className="inline-block px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[10px] uppercase tracking-[0.2em] text-zinc-300 font-semibold mb-3">
          Official Release
        </span>
        <h1 className="text-2xl sm:text-[26px] font-bold text-white mb-1 tracking-tight leading-snug">
          {release.title}
        </h1>
        <p className="text-zinc-400 text-sm font-medium mb-7">
          {release.artist}
        </p>

        {/* Ссылки на стриминги */}
        <div className="w-full space-y-2.5 mb-6">
          {release.spotify_url && (
            <a
              href={release.spotify_url}
              target="_blank"
              rel="noreferrer"
              className="group w-full py-3 pl-4 pr-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/25 flex items-center justify-between transition-all"
            >
              <span className="text-sm font-semibold text-zinc-100">Spotify</span>
              <span className="px-3.5 py-1.5 rounded-xl bg-white text-black text-xs font-bold group-hover:bg-zinc-200 transition-colors">
                Play
              </span>
            </a>
          )}

          {release.apple_music_url && (
            <a
              href={release.apple_music_url}
              target="_blank"
              rel="noreferrer"
              className="group w-full py-3 pl-4 pr-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/25 flex items-center justify-between transition-all"
            >
              <span className="text-sm font-semibold text-zinc-100">Apple Music</span>
              <span className="px-3.5 py-1.5 rounded-xl bg-white text-black text-xs font-bold group-hover:bg-zinc-200 transition-colors">
                Play
              </span>
            </a>
          )}

          {release.soundcloud_url && (
            <a
              href={release.soundcloud_url}
              target="_blank"
              rel="noreferrer"
              className="group w-full py-3 pl-4 pr-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/25 flex items-center justify-between transition-all"
            >
              <span className="text-sm font-semibold text-zinc-100">SoundCloud</span>
              <span className="px-3.5 py-1.5 rounded-xl bg-white text-black text-xs font-bold group-hover:bg-zinc-200 transition-colors">
                Play
              </span>
            </a>
          )}

          {release.telegram_url && (
            <a
              href={release.telegram_url}
              target="_blank"
              rel="noreferrer"
              className="group w-full py-3 pl-4 pr-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/25 flex items-center justify-between transition-all"
            >
              <span className="text-sm font-semibold text-zinc-100">Telegram</span>
              <span className="px-3.5 py-1.5 rounded-xl bg-white text-black text-xs font-bold group-hover:bg-zinc-200 transition-colors">
                Join
              </span>
            </a>
          )}
        </div>

        {/* Разделитель, если есть и стриминги, и Download Gate */}
        {release.download_url && (
          <div className="w-full pt-2 border-t border-white/10">
            <DownloadGate
              releaseId={release.id}
              downloadUrl={release.download_url}
              trackTitle={release.title}
              socialSteps={[
                release.spotify_url && {
                  id: 'spotify',
                  label: 'Follow on Spotify',
                  url: release.spotify_url,
                  icon: '🟢',
                },
                release.soundcloud_url && {
                  id: 'soundcloud',
                  label: 'Follow on SoundCloud',
                  url: release.soundcloud_url,
                  icon: '🟠',
                },
                release.instagram_url && {
                  id: 'instagram',
                  label: 'Follow on Instagram',
                  url: release.instagram_url,
                  icon: '📸',
                },
                release.telegram_url && {
                  id: 'telegram',
                  label: 'Join Telegram',
                  url: release.telegram_url,
                  icon: '✈️',
                },
              ].filter(Boolean) as any}
            />
          </div>
        )}
      </div>

      {/* Футер */}
      <footer className="mt-8 relative z-10 text-center">
        <p className="text-[11px] font-medium tracking-wider text-zinc-500">
          Powered by <span className="text-zinc-300 font-semibold">Dropper</span> • By: Andrew Jester from Pool Team
        </p>
      </footer>
    </main>
  );
}