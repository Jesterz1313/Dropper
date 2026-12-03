'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { useLanguage, TermsLinkButton } from '../../language-provider';
import SupportWidget from '../../support-widget';

const OWNER_EMAIL = 'niknesvet@gmail.com';
const MAX_COVER_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

interface Release {
  id: string;
  title: string;
  artist: string;
  slug: string;
  cover_url?: string;
  download_url?: string;
  spotify_url?: string;
  apple_music_url?: string;
  soundcloud_url?: string;
  instagram_url?: string;
  telegram_url?: string;
  created_at: string;
  user_id?: string;
  views_count?: number;
}

function DropperBrandLogo({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const isSmall = size === 'sm';
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 group active:scale-[0.98] transition-transform"
    >
      <span
        className={`${
          isSmall ? 'w-7 h-7 rounded-lg text-sm' : 'w-8 h-8 rounded-[9px] text-base'
        } bg-[#09090b] border border-white/20 flex items-center justify-center font-black text-white shadow-[0_4px_14px_rgba(0,0,0,0.6)] group-hover:border-white/40 transition-colors shrink-0`}
      >
        D
      </span>
      <span
        className={`${
          isSmall ? 'text-sm tracking-[0.14em]' : 'text-base sm:text-lg tracking-[0.15em]'
        } font-black text-white uppercase group-hover:text-zinc-200 transition-colors`}
      >
        DROPPER
      </span>
    </Link>
  );
}

async function compressCoverImage(file: File): Promise<File> {
  return new Promise((resolve) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const maxDim = 1000;
      let { width, height } = img;

      if (width > maxDim || height > maxDim) {
        if (width > height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(file);
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob(
        (blob) => {
          if (!blob || blob.size >= file.size) {
            resolve(file);
            return;
          }
          const compressed = new File([blob], file.name.replace(/\.[^.]+$/, '.webp'), {
            type: 'image/webp',
          });
          resolve(compressed);
        },
        'image/webp',
        0.85
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(file);
    };

    img.src = objectUrl;
  });
}

export default function AdminPage() {
  const { t } = useLanguage();
  const [session, setSession] = useState<any>(null);
  const [authMode, setAuthMode] = useState<'signin' | 'signup' | 'forgot'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [releases, setReleases] = useState<Release[]>([]);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [editingRelease, setEditingRelease] = useState<Release | null>(null);

  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [downloadUrl, setDownloadUrl] = useState('');
  const [spotifyUrl, setSpotifyUrl] = useState('');
  const [appleMusicUrl, setAppleMusicUrl] = useState('');
  const [telegramUrl, setTelegramUrl] = useState('');
  const [soundcloudUrl, setSoundcloudUrl] = useState('');
  const [instagramUrl, setInstagramUrl] = useState('');

  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) loadUserData(session.user.id);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) loadUserData(session.user.id);
    });

    return () => subscription.unsubscribe();
  }, []);

  const loadUserData = async (userId: string) => {
    setErrorMsg('');
    const { data: rels, error: relErr } = await supabase
      .from('releases')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (relErr) {
      setErrorMsg(t('errLoadDb'));
      return;
    }

    setReleases(rels || []);
  };

  const resetForm = () => {
    setEditingRelease(null);
    setTitle('');
    setArtist('');
    setDownloadUrl('');
    setSpotifyUrl('');
    setAppleMusicUrl('');
    setTelegramUrl('');
    setSoundcloudUrl('');
    setInstagramUrl('');
    setCoverFile(null);
    setErrorMsg('');
  };

  const startEditingRelease = (rel: Release) => {
    setEditingRelease(rel);
    setTitle(rel.title || '');
    setArtist(rel.artist || '');
    setDownloadUrl(rel.download_url || '');
    setSpotifyUrl(rel.spotify_url || '');
    setAppleMusicUrl(rel.apple_music_url || '');
    setSoundcloudUrl(rel.soundcloud_url || '');
    setInstagramUrl(rel.instagram_url || '');
    setTelegramUrl(rel.telegram_url || '');
    setCoverFile(null);
    setErrorMsg('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setAuthLoading(true);

    try {
      if (authMode === 'forgot') {
        const redirectTo = `${window.location.origin}/studio-8f4k9x/reset-password`;
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo,
        });
        if (error) {
          setErrorMsg(error.message);
        } else {
          setSuccessMsg(t('resetLinkSent'));
        }
      } else if (authMode === 'signup') {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) {
          setErrorMsg(error.message);
        } else if (data?.user && !data?.session) {
          setSuccessMsg(t('accountCreatedLogin'));
          setAuthMode('signin');
        } else {
          setSuccessMsg(t('accountCreatedSuccess'));
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) setErrorMsg(error.message);
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSession(null);
  };

  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setCoverFile(null);
      return;
    }

    if (file.size > MAX_COVER_SIZE_BYTES) {
      setErrorMsg(t('errArtworkLimit'));
      e.target.value = '';
      setCoverFile(null);
      return;
    }

    setErrorMsg('');
    setCoverFile(file);
  };

  const uploadFile = async (file: File, folder: string) => {
    const optimizedFile = await compressCoverImage(file);
    const fileExt = optimizedFile.name.split('.').pop();
    const fileName = `${folder}/${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
    const { error } = await supabase.storage.from('tracks').upload(fileName, optimizedFile);
    if (error) throw error;
    const { data } = supabase.storage.from('tracks').getPublicUrl(fileName);
    return data.publicUrl;
  };

  const generateSlug = (text: string) => {
    const baseSlug = text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');

    return baseSlug || `track-${Math.random().toString(36).substring(2, 7)}`;
  };

  const handleSubmitRelease = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session?.user?.id) return;

    if (coverFile && coverFile.size > MAX_COVER_SIZE_BYTES) {
      setErrorMsg(t('errArtworkLimit'));
      return;
    }

    setUploading(true);
    setErrorMsg('');

    try {
      let finalCoverUrl = editingRelease?.cover_url || '';

      if (coverFile) {
        finalCoverUrl = await uploadFile(coverFile, 'covers');
      }

      if (editingRelease) {
        const { error } = await supabase
          .from('releases')
          .update({
            title,
            artist,
            cover_url: finalCoverUrl || null,
            download_url: downloadUrl || null,
            spotify_url: spotifyUrl || null,
            apple_music_url: appleMusicUrl || null,
            telegram_url: telegramUrl || null,
            soundcloud_url: soundcloudUrl || null,
            instagram_url: instagramUrl || null,
          })
          .eq('id', editingRelease.id)
          .eq('user_id', session.user.id);

        if (error) throw error;
      } else {
        const autoSlug = `${generateSlug(title)}-${Math.random().toString(36).substring(2, 6)}`;

        const { error } = await supabase.from('releases').insert([
          {
            user_id: session.user.id,
            title,
            artist,
            slug: autoSlug,
            cover_url: finalCoverUrl || null,
            download_url: downloadUrl || null,
            spotify_url: spotifyUrl || null,
            apple_music_url: appleMusicUrl || null,
            telegram_url: telegramUrl || null,
            soundcloud_url: soundcloudUrl || null,
            instagram_url: instagramUrl || null,
          },
        ]);

        if (error) throw error;
      }

      resetForm();
      loadUserData(session.user.id);
    } catch (err: any) {
      setErrorMsg(err.message || t('errCreatingRelease'));
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteRelease = async (id: string) => {
    if (!confirm(t('confirmDeleteRelease'))) return;
    const { error } = await supabase.from('releases').delete().eq('id', id);
    if (!error && session?.user?.id) {
      if (editingRelease?.id === id) {
        resetForm();
      }
      loadUserData(session.user.id);
    }
  };

  const copyToClipboard = (slug: string, id: string) => {
    const url = `${window.location.origin}/${slug}`;
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (!session) {
    const headingText =
      authMode === 'forgot'
        ? t('resetPasswordTitle')
        : authMode === 'signup'
          ? t('createAccount')
          : t('welcomeBack');

    const descText =
      authMode === 'forgot'
        ? t('resetPasswordDesc')
        : authMode === 'signup'
          ? t('signUpDesc')
          : t('signInDesc');

    const submitText =
      authMode === 'forgot'
        ? t('sendResetLinkBtn')
        : authMode === 'signup'
          ? t('signUp')
          : t('signIn');

    return (
      <main className="min-h-screen bg-[#09090b] text-white flex flex-col items-center justify-center p-4 relative overflow-hidden selection:bg-white selection:text-black">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_65%,transparent_100%)] pointer-events-none" />

        <div className="fixed top-4 left-4 z-40">
          <DropperBrandLogo size="sm" />
        </div>

        <div className="w-full max-w-md bg-zinc-900/75 backdrop-blur-2xl border border-white/10 p-8 rounded-[32px] shadow-[0_24px_80px_rgba(0,0,0,0.85)] relative z-10">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
              {t('artistAccess')}
            </span>
          </div>

          <h1 className="text-2xl font-bold mb-1.5 text-white tracking-tight">{headingText}</h1>
          <p className="text-xs text-zinc-400 mb-6">{descText}</p>

          {errorMsg && (
            <p className="mb-4 text-xs text-red-300 bg-red-500/10 p-3.5 rounded-xl border border-red-500/30">
              {errorMsg}
            </p>
          )}
          {successMsg && (
            <p className="mb-4 text-xs text-emerald-300 bg-emerald-500/10 p-3.5 rounded-xl border border-emerald-500/30">
              {successMsg}
            </p>
          )}

          <form onSubmit={handleAuth} className="space-y-4">
            <div>
              <label className="text-[11px] text-zinc-400 font-semibold uppercase tracking-[0.14em]">
                {t('emailLabel')}
              </label>
              <input
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full mt-1.5 bg-zinc-950/90 border border-white/15 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-white/50 transition-colors"
              />
            </div>

            {authMode !== 'forgot' && (
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-[11px] text-zinc-400 font-semibold uppercase tracking-[0.14em]">
                    {t('passwordLabel')}
                  </label>
                  {authMode === 'signin' && (
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('forgot');
                        setErrorMsg('');
                        setSuccessMsg('');
                      }}
                      className="text-[11px] text-zinc-400 hover:text-white transition-colors cursor-pointer"
                    >
                      {t('forgotPasswordBtn')}
                    </button>
                  )}
                </div>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full mt-1.5 bg-zinc-950/90 border border-white/15 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-white/50 transition-colors"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full py-3.5 mt-2 bg-white text-black hover:bg-zinc-200 active:scale-[0.99] disabled:bg-white/10 disabled:text-zinc-500 font-bold text-xs uppercase tracking-[0.16em] rounded-xl shadow-[0_8px_24px_rgba(255,255,255,0.12)] transition-all cursor-pointer"
            >
              {authLoading ? '...' : submitText}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-white/10 text-center">
            {authMode === 'forgot' ? (
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signin');
                  setErrorMsg('');
                  setSuccessMsg('');
                }}
                className="text-xs text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                {t('backToSignIn')}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setAuthMode(authMode === 'signup' ? 'signin' : 'signup');
                  setErrorMsg('');
                  setSuccessMsg('');
                }}
                className="text-xs text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                {authMode === 'signup' ? t('alreadyHaveAccount') : t('noAccountYet')}
              </button>
            )}
          </div>
        </div>

        <footer className="mt-8 relative z-10 flex flex-wrap items-center justify-center gap-3 text-[11px] font-medium tracking-wider text-zinc-500">
          <TermsLinkButton />
          <span className="text-zinc-700">•</span>
          <span>By: Andrew Jester from Pool Team</span>
        </footer>
      </main>
    );
  }

  const isOwner = session?.user?.email?.toLowerCase() === OWNER_EMAIL.toLowerCase();

  return (
    <main className="min-h-screen bg-[#09090b] text-zinc-100 p-5 sm:p-8 md:p-12 pt-16 sm:pt-16 relative overflow-hidden selection:bg-white selection:text-black">
      <div className="fixed inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_60%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-white/[0.025] rounded-full blur-[130px] pointer-events-none" />

      <div className="fixed top-4 left-4 z-40 bg-zinc-950/70 backdrop-blur-md px-2.5 py-1.5 rounded-xl border border-white/[0.08]">
        <DropperBrandLogo size="sm" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10 pt-2">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-8 border-b border-white/10">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {t('artistPortal')}
            </h1>
            <p className="text-xs text-zinc-400 mt-0.5 font-mono">{session.user.email}</p>
          </div>

          <div className="flex items-center gap-2.5">
            {isOwner && (
              <Link
                href="/studio-8f4k9x/vault-3m7p2q"
                className="px-4 py-2.5 text-xs font-bold bg-white text-black hover:bg-zinc-200 active:scale-[0.98] rounded-xl shadow-[0_4px_20px_rgba(255,255,255,0.12)] transition-all cursor-pointer"
              >
                ★ {t('masterDashboard')}
              </Link>
            )}
            <SupportWidget />
            <button
              onClick={handleLogout}
              className="px-4 py-2.5 text-xs font-semibold bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 hover:border-white/25 rounded-xl transition-all text-zinc-200 cursor-pointer"
            >
              {t('signOut')}
            </button>
          </div>
        </header>

        {errorMsg && (
          <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs">
            {errorMsg}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-zinc-900/70 backdrop-blur-2xl border border-white/10 rounded-[28px] p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
            <div className="flex items-center justify-between gap-3 mb-6">
              <h2 className="text-base font-bold text-white tracking-tight">
                {editingRelease ? t('editReleaseTitle') : t('createSmartLink')}
              </h2>

              {editingRelease ? (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-[11px] font-semibold text-zinc-400 hover:text-white bg-white/[0.06] hover:bg-white/[0.12] px-3 py-1 rounded-lg border border-white/10 transition-colors cursor-pointer"
                >
                  ✕ {t('cancelEditBtn')}
                </button>
              ) : (
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-500 bg-white/[0.04] px-2.5 py-1 rounded-lg border border-white/10">
                  {t('newReleaseBadge')}
                </span>
              )}
            </div>

            <form onSubmit={handleSubmitRelease} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
                    {t('trackTitleLabel')}
                  </label>
                  <input
                    type="text"
                    placeholder="Midnight Drive"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    className="w-full mt-1.5 bg-zinc-950/90 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-white/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
                    {t('artistLabel')}
                  </label>
                  <input
                    type="text"
                    placeholder="Andrew Jester"
                    value={artist}
                    onChange={(e) => setArtist(e.target.value)}
                    required
                    className="w-full mt-1.5 bg-zinc-950/90 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-white/50 transition-colors"
                  />
                </div>
              </div>

              <div className="p-4 bg-zinc-950/70 rounded-2xl border border-white/10 space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-300">
                    {editingRelease ? t('replaceCoverLabel') : t('coverArtworkLabel')}
                  </label>
                  <span className="text-[10px] font-mono text-zinc-400 bg-white/[0.05] px-2 py-0.5 rounded border border-white/10">
                    {t('maxSizeBadge')}
                  </span>
                </div>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/jpg"
                  onChange={handleCoverChange}
                  className="w-full text-xs text-zinc-400 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-white file:text-black file:text-xs file:font-bold hover:file:bg-zinc-200 file:transition-colors file:cursor-pointer"
                />
                {editingRelease?.cover_url && !coverFile && (
                  <p className="text-[11px] text-zinc-500">{t('keepCurrentCoverHint')}</p>
                )}
              </div>

              <div>
                <label className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
                  {t('downloadUrlLabel')}
                </label>
                <input
                  type="url"
                  placeholder="https://drive.google.com/..."
                  value={downloadUrl}
                  onChange={(e) => setDownloadUrl(e.target.value)}
                  className="w-full mt-1.5 bg-zinc-950/90 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-white/50 transition-colors"
                />
              </div>

              <div className="pt-2 border-t border-white/10">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500 mb-3">
                  {t('streamingPlatformsSection')}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-medium text-zinc-400">{t('spotifyUrlLabel')}</label>
                    <input
                      type="url"
                      placeholder="https://open.spotify.com/..."
                      value={spotifyUrl}
                      onChange={(e) => setSpotifyUrl(e.target.value)}
                      className="w-full mt-1.5 bg-zinc-950/90 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-white/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-medium text-zinc-400">{t('appleMusicUrlLabel')}</label>
                    <input
                      type="url"
                      placeholder="https://music.apple.com/..."
                      value={appleMusicUrl}
                      onChange={(e) => setAppleMusicUrl(e.target.value)}
                      className="w-full mt-1.5 bg-zinc-950/90 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-white/50 transition-colors"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="text-[11px] font-medium text-zinc-400">{t('soundcloudUrlLabel')}</label>
                  <input
                    type="url"
                    placeholder="https://soundcloud.com/..."
                    value={soundcloudUrl}
                    onChange={(e) => setSoundcloudUrl(e.target.value)}
                    className="w-full mt-1.5 bg-zinc-950/90 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-white/50 transition-colors"
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-white/10">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500 mb-3">
                  {t('socialChannelsSection')}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-medium text-zinc-400">{t('instagramUrlLabel')}</label>
                    <input
                      type="url"
                      placeholder="https://instagram.com/..."
                      value={instagramUrl}
                      onChange={(e) => setInstagramUrl(e.target.value)}
                      className="w-full mt-1.5 bg-zinc-950/90 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-white/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-medium text-zinc-400">{t('telegramUrlLabel')}</label>
                    <input
                      type="url"
                      placeholder="https://t.me/..."
                      value={telegramUrl}
                      onChange={(e) => setTelegramUrl(e.target.value)}
                      className="w-full mt-1.5 bg-zinc-950/90 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-white/50 transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                {editingRelease && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="w-1/3 py-4 bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-zinc-200 font-bold text-xs uppercase tracking-[0.14em] rounded-2xl transition-all cursor-pointer"
                  >
                    {t('cancelEditBtn')}
                  </button>
                )}
                <button
                  type="submit"
                  disabled={uploading}
                  className="w-full py-4 bg-white text-black hover:bg-zinc-200 active:scale-[0.99] disabled:bg-white/10 disabled:text-zinc-500 font-bold text-xs uppercase tracking-[0.16em] rounded-2xl shadow-[0_10px_30px_rgba(255,255,255,0.12)] transition-all cursor-pointer disabled:cursor-not-allowed"
                >
                  {uploading
                    ? t('uploadingArtwork')
                    : editingRelease
                      ? t('saveChangesBtn')
                      : t('createSmartLinkBtn')}
                </button>
              </div>
            </form>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-zinc-900/70 backdrop-blur-2xl border border-white/10 rounded-[28px] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-base font-bold text-white tracking-tight">{t('myReleases')}</h2>
                <span className="text-xs text-zinc-300 bg-white/[0.06] px-2.5 py-1 rounded-lg border border-white/10 font-mono">
                  {releases.length}
                </span>
              </div>

              <div className="space-y-2.5 max-h-[560px] overflow-y-auto pr-1">
                {releases.length === 0 ? (
                  <p className="text-xs text-zinc-500 py-4 text-center">{t('noReleasesYet')}</p>
                ) : (
                  releases.map((rel) => {
                    const isBeingEdited = editingRelease?.id === rel.id;
                    return (
                      <div
                        key={rel.id}
                        className={`p-3 bg-zinc-950/80 border rounded-2xl flex items-center justify-between gap-2.5 transition-colors ${
                          isBeingEdited
                            ? 'border-white/50 bg-white/[0.04]'
                            : 'border-white/10 hover:border-white/20'
                        }`}
                      >
                        <div className="flex items-center gap-3 overflow-hidden">
                          <div className="w-10 h-10 rounded-xl bg-zinc-800 border border-white/10 overflow-hidden shrink-0 flex items-center justify-center">
                            {rel.cover_url ? (
                              <img
                                src={rel.cover_url}
                                alt={rel.title}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <span className="text-xs text-zinc-500">♪</span>
                            )}
                          </div>
                          <div className="overflow-hidden">
                            <p className="font-semibold text-sm text-white truncate">{rel.title}</p>
                            <p className="text-[11px] text-zinc-400 truncate">
                              {rel.artist}
                              {typeof rel.views_count === 'number'
                                ? ` · ${rel.views_count} ${t('viewsText')}`
                                : ''}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => startEditingRelease(rel)}
                            className="text-[11px] font-semibold px-2 py-1.5 bg-white/[0.06] hover:bg-white/[0.14] text-zinc-200 rounded-lg border border-white/10 transition-all cursor-pointer"
                            title={t('editBtn')}
                          >
                            {t('editBtn')}
                          </button>
                          <button
                            type="button"
                            onClick={() => copyToClipboard(rel.slug, rel.id)}
                            className="text-[11px] font-semibold px-2 py-1.5 bg-white/[0.06] hover:bg-white/[0.12] text-zinc-200 rounded-lg border border-white/10 transition-all cursor-pointer"
                          >
                            {copiedId === rel.id ? t('copied') : t('copy')}
                          </button>
                          <a
                            href={`/${rel.slug}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[11px] font-bold px-2.5 py-1.5 bg-white text-black hover:bg-zinc-200 rounded-lg transition-all"
                          >
                            {t('openBtn')} ↗
                          </a>
                          <button
                            type="button"
                            onClick={() => handleDeleteRelease(rel.id)}
                            className="text-xs text-zinc-500 hover:text-red-400 p-1.5 transition-colors cursor-pointer"
                            title={t('deleteReleaseTitle')}
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>

        <footer className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-zinc-500">
          <span className="uppercase tracking-[0.18em] text-zinc-600">Dropper Studio</span>
          <div className="flex items-center gap-3">
            <TermsLinkButton />
            <span className="text-zinc-700">•</span>
            <span>By: Andrew Jester from Pool Team</span>
          </div>
        </footer>
      </div>
    </main>
  );
}