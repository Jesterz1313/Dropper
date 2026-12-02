'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

const OWNER_EMAIL = 'niknesvet@gmail.com';
const MAX_COVER_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

interface Release {
  id: string;
  title: string;
  artist: string;
  slug: string;
  cover_url?: string;
  download_url?: string;
  created_at: string;
  user_id?: string;
  views_count?: number;
}

interface Contact {
  id: string;
  email: string;
  created_at: string;
  release_id: string;
}

export default function AdminPage() {
  const [session, setSession] = useState<any>(null);
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [releases, setReleases] = useState<Release[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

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
      setErrorMsg('Failed to load data from database.');
      return;
    }

    const currentReleases = rels || [];
    setReleases(currentReleases);

    if (currentReleases.length > 0) {
      const releaseIds = currentReleases.map((r) => r.id);
      const { data: conts } = await supabase
        .from('contacts')
        .select('*')
        .in('release_id', releaseIds)
        .order('created_at', { ascending: false });

      setContacts(conts || []);
    } else {
      setContacts([]);
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (isSignUp) {
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) {
        setErrorMsg(error.message);
      } else if (data?.user && !data?.session) {
        setSuccessMsg('Account created! You can now log in.');
        setIsSignUp(false);
      } else {
        setSuccessMsg('Account created successfully!');
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setErrorMsg(error.message);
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
      const fileSizeMb = (file.size / (1024 * 1024)).toFixed(1);
      setErrorMsg(`Artwork file is too large (${fileSizeMb} MB). Maximum allowed size is 5 MB.`);
      e.target.value = '';
      setCoverFile(null);
      return;
    }

    setErrorMsg('');
    setCoverFile(file);
  };

  const uploadFile = async (file: File, folder: string) => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${folder}/${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
    const { error } = await supabase.storage.from('tracks').upload(fileName, file);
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

  const handleCreateRelease = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session?.user?.id) return;

    if (coverFile && coverFile.size > MAX_COVER_SIZE_BYTES) {
      setErrorMsg('Artwork file exceeds the 5 MB limit.');
      return;
    }

    setUploading(true);
    setErrorMsg('');

    try {
      let finalCoverUrl = '';

      if (coverFile) {
        finalCoverUrl = await uploadFile(coverFile, 'covers');
      }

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

      setTitle('');
      setArtist('');
      setDownloadUrl('');
      setSpotifyUrl('');
      setAppleMusicUrl('');
      setTelegramUrl('');
      setSoundcloudUrl('');
      setInstagramUrl('');
      setCoverFile(null);
      loadUserData(session.user.id);
    } catch (err: any) {
      setErrorMsg(err.message || 'Error creating release');
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteRelease = async (id: string) => {
    if (!confirm('Are you sure you want to delete this release?')) return;
    const { error } = await supabase.from('releases').delete().eq('id', id);
    if (!error && session?.user?.id) {
      loadUserData(session.user.id);
    }
  };

  const copyToClipboard = (slug: string, id: string) => {
    const url = `${window.location.origin}/${slug}`;
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const exportContactsCSV = () => {
    if (contacts.length === 0) return;
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      ['Email,Date']
        .concat(contacts.map((c) => `${c.email},${new Date(c.created_at).toISOString()}`))
        .join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `dropper_contacts_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!session) {
    return (
      <main className="min-h-screen bg-[#09090b] text-white flex flex-col items-center justify-center p-4 relative overflow-hidden selection:bg-white selection:text-black">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_65%,transparent_100%)] pointer-events-none" />

        <div className="w-full max-w-md bg-zinc-900/75 backdrop-blur-2xl border border-white/10 p-8 rounded-[32px] shadow-[0_24px_80px_rgba(0,0,0,0.85)] relative z-10">
          <div className="flex items-center justify-between mb-6">
            <Link href="/" className="flex items-center gap-2 group">
              <span className="w-2 h-2 rounded-full bg-white" />
              <span className="text-xs font-black tracking-[0.22em] text-white uppercase">
                DROPPER
              </span>
            </Link>
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
              Artist Access
            </span>
          </div>

          <h1 className="text-2xl font-bold mb-1.5 text-white tracking-tight">
            {isSignUp ? 'Create Account' : 'Welcome Back'}
          </h1>
          <p className="text-xs text-zinc-400 mb-6">
            {isSignUp
              ? 'Register to launch smart links and download gates.'
              : 'Sign in to manage your releases and fan leads.'}
          </p>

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
                Email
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
            <div>
              <label className="text-[11px] text-zinc-400 font-semibold uppercase tracking-[0.14em]">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full mt-1.5 bg-zinc-950/90 border border-white/15 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-white/50 transition-colors"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 mt-2 bg-white text-black hover:bg-zinc-200 active:scale-[0.99] font-bold text-xs uppercase tracking-[0.16em] rounded-xl shadow-[0_8px_24px_rgba(255,255,255,0.12)] transition-all cursor-pointer"
            >
              {isSignUp ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-white/10 text-center">
            <button
              type="button"
              onClick={() => {
                setIsSignUp(!isSignUp);
                setErrorMsg('');
                setSuccessMsg('');
              }}
              className="text-xs text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
            </button>
          </div>
        </div>

        <footer className="mt-8 relative z-10 text-center">
          <p className="text-[11px] font-medium tracking-wider text-zinc-500">
            By: Andrew Jester from Pool Team
          </p>
        </footer>
      </main>
    );
  }

  const isOwner = session?.user?.email?.toLowerCase() === OWNER_EMAIL.toLowerCase();

  return (
    <main className="min-h-screen bg-[#09090b] text-zinc-100 p-5 sm:p-8 md:p-12 relative overflow-hidden selection:bg-white selection:text-black">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-white/[0.025] rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Top Navigation Bar */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-8 border-b border-white/10">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 mb-2 group">
              <span className="w-2 h-2 rounded-full bg-white" />
              <span className="text-[11px] font-black tracking-[0.22em] text-zinc-300 group-hover:text-white uppercase transition-colors">
                DROPPER
              </span>
            </Link>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Artist Portal
            </h1>
            <p className="text-xs text-zinc-400 mt-0.5 font-mono">{session.user.email}</p>
          </div>

          <div className="flex items-center gap-2.5">
            {isOwner && (
              <Link
                href="/admin/master"
                className="px-4 py-2.5 text-xs font-bold bg-white text-black hover:bg-zinc-200 active:scale-[0.98] rounded-xl shadow-[0_4px_20px_rgba(255,255,255,0.12)] transition-all cursor-pointer"
              >
                ★ Master Hub
              </Link>
            )}
            <button
              onClick={handleLogout}
              className="px-4 py-2.5 text-xs font-semibold bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 hover:border-white/25 rounded-xl transition-all text-zinc-200 cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </header>

        {errorMsg && (
          <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs">
            {errorMsg}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Create Release Form */}
          <div className="lg:col-span-7 bg-zinc-900/70 backdrop-blur-2xl border border-white/10 rounded-[28px] p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-base font-bold text-white tracking-tight">
                Create Smart Link
              </h2>
              <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-500 bg-white/[0.04] px-2.5 py-1 rounded-lg border border-white/10">
                New Release
              </span>
            </div>

            <form onSubmit={handleCreateRelease} className="space-y-5">
              {/* Track & Artist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
                    Track Title *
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
                    Artist *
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

              {/* Cover Artwork File */}
              <div className="p-4 bg-zinc-950/70 rounded-2xl border border-white/10 space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-300">
                    Cover Artwork (JPG, PNG, WEBP)
                  </label>
                  <span className="text-[10px] font-mono text-zinc-400 bg-white/[0.05] px-2 py-0.5 rounded border border-white/10">
                    Max 5 MB
                  </span>
                </div>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/jpg"
                  onChange={handleCoverChange}
                  className="w-full text-xs text-zinc-400 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-white file:text-black file:text-xs file:font-bold hover:file:bg-zinc-200 file:transition-colors file:cursor-pointer"
                />
              </div>

              {/* Download URL */}
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
                  Download Gate URL (Google Drive / Dropbox)
                </label>
                <input
                  type="url"
                  placeholder="https://drive.google.com/..."
                  value={downloadUrl}
                  onChange={(e) => setDownloadUrl(e.target.value)}
                  className="w-full mt-1.5 bg-zinc-950/90 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-white/50 transition-colors"
                />
              </div>

              {/* Streaming Links */}
              <div className="pt-2 border-t border-white/10">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500 mb-3">
                  Streaming Platforms
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-medium text-zinc-400">Spotify URL</label>
                    <input
                      type="url"
                      placeholder="https://open.spotify.com/..."
                      value={spotifyUrl}
                      onChange={(e) => setSpotifyUrl(e.target.value)}
                      className="w-full mt-1.5 bg-zinc-950/90 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-white/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-medium text-zinc-400">Apple Music URL</label>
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
                  <label className="text-[11px] font-medium text-zinc-400">SoundCloud URL</label>
                  <input
                    type="url"
                    placeholder="https://soundcloud.com/..."
                    value={soundcloudUrl}
                    onChange={(e) => setSoundcloudUrl(e.target.value)}
                    className="w-full mt-1.5 bg-zinc-950/90 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-white/50 transition-colors"
                  />
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-2 border-t border-white/10">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500 mb-3">
                  Social Channels (Gate Steps)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-medium text-zinc-400">Instagram URL</label>
                    <input
                      type="url"
                      placeholder="https://instagram.com/..."
                      value={instagramUrl}
                      onChange={(e) => setInstagramUrl(e.target.value)}
                      className="w-full mt-1.5 bg-zinc-950/90 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-white/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-medium text-zinc-400">Telegram URL</label>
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

              <button
                type="submit"
                disabled={uploading}
                className="w-full py-4 mt-2 bg-white text-black hover:bg-zinc-200 active:scale-[0.99] disabled:bg-white/10 disabled:text-zinc-500 font-bold text-xs uppercase tracking-[0.16em] rounded-2xl shadow-[0_10px_30px_rgba(255,255,255,0.12)] transition-all cursor-pointer disabled:cursor-not-allowed"
              >
                {uploading ? 'Uploading Artwork...' : '+ Create Smart Link'}
              </button>
            </form>
          </div>

          {/* Releases & Contacts */}
          <div className="lg:col-span-5 space-y-6">
            {/* My Releases */}
            <div className="bg-zinc-900/70 backdrop-blur-2xl border border-white/10 rounded-[28px] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-base font-bold text-white tracking-tight">My Releases</h2>
                <span className="text-xs text-zinc-300 bg-white/[0.06] px-2.5 py-1 rounded-lg border border-white/10 font-mono">
                  {releases.length}
                </span>
              </div>

              <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
                {releases.length === 0 ? (
                  <p className="text-xs text-zinc-500 py-4 text-center">No releases created yet.</p>
                ) : (
                  releases.map((rel) => (
                    <div
                      key={rel.id}
                      className="p-3 bg-zinc-950/80 border border-white/10 hover:border-white/20 rounded-2xl flex items-center justify-between gap-3 transition-colors"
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
                            {typeof rel.views_count === 'number' ? ` · ${rel.views_count} views` : ''}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => copyToClipboard(rel.slug, rel.id)}
                          className="text-[11px] font-semibold px-2.5 py-1.5 bg-white/[0.06] hover:bg-white/[0.12] text-zinc-200 rounded-lg border border-white/10 transition-all cursor-pointer"
                        >
                          {copiedId === rel.id ? 'Copied' : 'Copy'}
                        </button>
                        <a
                          href={`/${rel.slug}`}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[11px] font-bold px-2.5 py-1.5 bg-white text-black hover:bg-zinc-200 rounded-lg transition-all"
                        >
                          Open ↗
                        </a>
                        <button
                          onClick={() => handleDeleteRelease(rel.id)}
                          className="text-xs text-zinc-500 hover:text-red-400 p-1.5 transition-colors cursor-pointer"
                          title="Delete release"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Fan Contacts */}
            <div className="bg-zinc-900/70 backdrop-blur-2xl border border-white/10 rounded-[28px] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2.5">
                  <h2 className="text-base font-bold text-white tracking-tight">Fan Contacts</h2>
                  <span className="text-xs text-zinc-300 bg-white/[0.06] px-2.5 py-1 rounded-lg border border-white/10 font-mono">
                    {contacts.length}
                  </span>
                </div>
                {contacts.length > 0 && (
                  <button
                    onClick={exportContactsCSV}
                    className="text-[11px] font-bold px-3 py-1.5 bg-white text-black hover:bg-zinc-200 rounded-lg transition-all cursor-pointer"
                  >
                    Export .CSV
                  </button>
                )}
              </div>

              <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
                {contacts.length === 0 ? (
                  <p className="text-xs text-zinc-500 py-4 text-center">No contacts collected yet.</p>
                ) : (
                  contacts.map((c) => (
                    <div
                      key={c.id}
                      className="p-2.5 px-3.5 bg-zinc-950/70 border border-white/[0.07] rounded-xl flex justify-between items-center text-xs"
                    >
                      <span className="text-zinc-200 font-mono truncate mr-2">{c.email}</span>
                      <span className="text-zinc-500 text-[11px] shrink-0">
                        {new Date(c.created_at).toLocaleDateString('en-US')}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-zinc-500">
          <span className="uppercase tracking-[0.18em] text-zinc-600">Dropper Studio</span>
          <span>By: Andrew Jester from Pool Team</span>
        </footer>
      </div>
    </main>
  );
}