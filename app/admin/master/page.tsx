'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

const OWNER_EMAIL = 'niknesvet@gmail.com';
const STORAGE_LIMIT_BYTES = 1024 * 1024 * 1024; // 1 GB
const WARNING_THRESHOLD_PERCENT = 80;

export default function MasterDashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);

  const [storageUsedBytes, setStorageUsedBytes] = useState(0);
  const [totalReleases, setTotalReleases] = useState(0);
  const [totalContacts, setTotalContacts] = useState(0);
  const [totalViews, setTotalViews] = useState(0);
  const [allReleases, setAllReleases] = useState<any[]>([]);
  const [allContacts, setAllContacts] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showWarningModal, setShowWarningModal] = useState(false);

  useEffect(() => {
    checkOwnerAuth();
  }, []);

  const checkOwnerAuth = async () => {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session || session.user.email?.toLowerCase() !== OWNER_EMAIL.toLowerCase()) {
      router.push('/admin');
      return;
    }

    setIsAuthorized(true);
    await loadMasterStats();
    setLoading(false);
  };

  const loadMasterStats = async () => {
    const { data: bytesData } = await supabase.rpc('get_storage_usage');
    const bytes = Number(bytesData || 0);
    setStorageUsedBytes(bytes);

    const percentUsed = (bytes / STORAGE_LIMIT_BYTES) * 100;
    if (percentUsed >= WARNING_THRESHOLD_PERCENT) {
      setShowWarningModal(true);
    }

    const { data: rels } = await supabase
      .from('releases')
      .select('*')
      .order('created_at', { ascending: false });

    const releasesList = rels || [];
    setAllReleases(releasesList);
    setTotalReleases(releasesList.length);

    const viewsSum = releasesList.reduce((acc, r) => acc + (r.views_count || 0), 0);
    setTotalViews(viewsSum);

    const { data: conts } = await supabase
      .from('contacts')
      .select('*')
      .order('created_at', { ascending: false });

    const contactsList = conts || [];
    setAllContacts(contactsList);
    setTotalContacts(contactsList.length);
  };

  const handleAdminDeleteRelease = async (id: string, title: string) => {
    if (!confirm(`Delete release "${title}" permanently?`)) return;
    const { error } = await supabase.from('releases').delete().eq('id', id);
    if (!error) {
      await loadMasterStats();
    }
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 MB';
    const mb = bytes / (1024 * 1024);
    if (mb < 1000) return `${mb.toFixed(2)} MB`;
    return `${(mb / 1024).toFixed(2)} GB`;
  };

  const exportAllPlatformCSV = () => {
    if (allContacts.length === 0) return;
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      ['Email,Date,ReleaseID']
        .concat(
          allContacts.map((c) => `${c.email},${new Date(c.created_at).toISOString()},${c.release_id}`)
        )
        .join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `dropper_master_contacts_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading || !isAuthorized) {
    return (
      <main className="min-h-screen bg-[#09090b] flex items-center justify-center text-zinc-500 font-mono text-xs uppercase tracking-[0.2em]">
        Verifying Master Access...
      </main>
    );
  }

  const percentUsed = Math.min(100, Math.round((storageUsedBytes / STORAGE_LIMIT_BYTES) * 100));
  const isCritical = percentUsed >= 90;
  const isWarning = percentUsed >= WARNING_THRESHOLD_PERCENT;
  const conversionRate = totalViews > 0 ? ((totalContacts / totalViews) * 100).toFixed(1) : '0';

  const filteredReleases = allReleases.filter((rel) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      rel.title?.toLowerCase().includes(q) ||
      rel.artist?.toLowerCase().includes(q) ||
      rel.slug?.toLowerCase().includes(q)
    );
  });

  return (
    <main className="min-h-screen bg-[#09090b] text-zinc-100 p-5 sm:p-8 md:p-12 relative overflow-hidden selection:bg-white selection:text-black">
      <div className="absolute top-0 right-1/4 w-[500px] h-[300px] bg-white/[0.025] rounded-full blur-[140px] pointer-events-none" />

      {showWarningModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="max-w-md w-full bg-zinc-900 border border-red-500/40 p-6 md:p-8 rounded-[28px] shadow-2xl text-center">
            <div className="w-12 h-12 bg-red-500/15 text-red-400 rounded-2xl flex items-center justify-center mx-auto mb-4 text-xl font-bold border border-red-500/30">
              !
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Storage Capacity Alert</h3>
            <p className="text-xs text-zinc-400 leading-relaxed mb-6">
              Your storage bucket is at <span className="text-red-400 font-bold">{percentUsed}%</span> capacity (
              {formatBytes(storageUsedBytes)} / 1 GB).
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowWarningModal(false)}
                className="w-full py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-white transition-all cursor-pointer"
              >
                Acknowledge
              </button>
              <a
                href="https://supabase.com/dashboard"
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 rounded-xl bg-white text-black hover:bg-zinc-200 text-xs font-bold transition-all flex items-center justify-center"
              >
                Supabase Clean ↗
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-8 mb-8 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-white" />
              <span className="text-[11px] font-black tracking-[0.22em] text-zinc-400 uppercase">
                DROPPER SYSTEM CONTROL
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Master Dashboard
            </h1>
            <p className="text-xs text-zinc-400 mt-0.5">
              Global metrics & direct file access • Andrew Jester from Pool Team
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={exportAllPlatformCSV}
              className="px-4 py-2.5 text-xs font-bold bg-white text-black hover:bg-zinc-200 active:scale-[0.98] rounded-xl shadow-[0_4px_20px_rgba(255,255,255,0.12)] transition-all cursor-pointer"
            >
              Export Global DB (.CSV)
            </button>
            <Link
              href="/admin"
              className="px-4 py-2.5 text-xs font-semibold bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 hover:border-white/25 rounded-xl transition-all text-zinc-200"
            >
              ← Back to Portal
            </Link>
          </div>
        </header>

        {/* Storage Capacity Bar */}
        <div className="mb-8 p-6 bg-zinc-900/70 backdrop-blur-2xl border border-white/10 rounded-[28px] shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="text-sm font-bold text-white">Storage Capacity (Covers Bucket)</span>
                {isWarning && (
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-red-500/15 border border-red-500/30 text-red-400">
                    High Usage
                  </span>
                )}
              </div>
              <p className="text-xs text-zinc-400 mt-1">
                {formatBytes(storageUsedBytes)} of 1 GB used ({percentUsed}%)
              </p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold font-mono text-white">{percentUsed}%</span>
            </div>
          </div>

          <div className="w-full h-2.5 bg-zinc-950 rounded-full overflow-hidden border border-white/10 p-0.5">
            <div
              className={`h-full rounded-full transition-all duration-700 ${
                isCritical ? 'bg-red-500' : isWarning ? 'bg-amber-400' : 'bg-white'
              }`}
              style={{ width: `${Math.max(3, percentUsed)}%` }}
            />
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="p-5 bg-zinc-900/70 border border-white/10 rounded-2xl">
            <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-[0.16em] block mb-1.5">
              Total Traffic
            </span>
            <p className="text-3xl font-bold text-white font-mono">{totalViews}</p>
            <span className="text-[11px] text-zinc-400 mt-1 block">Page views</span>
          </div>

          <div className="p-5 bg-zinc-900/70 border border-white/10 rounded-2xl">
            <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-[0.16em] block mb-1.5">
              Global Leads
            </span>
            <p className="text-3xl font-bold text-white font-mono">{totalContacts}</p>
            <span className="text-[11px] text-zinc-400 mt-1 block">Fan emails</span>
          </div>

          <div className="p-5 bg-zinc-900/70 border border-white/10 rounded-2xl">
            <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-[0.16em] block mb-1.5">
              Conversion
            </span>
            <p className="text-3xl font-bold text-white font-mono">{conversionRate}%</p>
            <span className="text-[11px] text-zinc-400 mt-1 block">Views to email</span>
          </div>

          <div className="p-5 bg-zinc-900/70 border border-white/10 rounded-2xl">
            <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-[0.16em] block mb-1.5">
              All Platform Releases
            </span>
            <p className="text-3xl font-bold text-white font-mono">{totalReleases}</p>
            <span className="text-[11px] text-zinc-400 mt-1 block">Uploaded by all users</span>
          </div>
        </div>

        {/* All Platform Releases Table with Direct Download */}
        <div className="bg-zinc-900/70 backdrop-blur-2xl border border-white/10 rounded-[28px] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">
                All Platform Releases ({filteredReleases.length})
              </h2>
              <p className="text-[11px] text-zinc-400 mt-0.5">
                Direct download bypasses all social gates & email steps
              </p>
            </div>

            <input
              type="text"
              placeholder="Search track, artist, or slug..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-64 bg-zinc-950/90 border border-white/15 rounded-xl px-3.5 py-2 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-white/50 transition-colors"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-zinc-500 uppercase tracking-[0.14em] text-[10px]">
                  <th className="pb-3 font-semibold">Release</th>
                  <th className="pb-3 font-semibold text-center">Views</th>
                  <th className="pb-3 font-semibold text-center">Created</th>
                  <th className="pb-3 font-semibold text-right">Admin Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {filteredReleases.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-zinc-500">
                      No releases found.
                    </td>
                  </tr>
                ) : (
                  filteredReleases.map((rel) => (
                    <tr key={rel.id} className="hover:bg-white/[0.03] transition-colors">
                      <td className="py-3.5 pr-4">
                        <div className="flex items-center gap-3">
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
                          <div>
                            <p className="font-semibold text-white">{rel.title}</p>
                            <p className="text-[11px] text-zinc-400">
                              {rel.artist} <span className="text-zinc-600">• /{rel.slug}</span>
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 text-center font-mono font-semibold text-zinc-200">
                        {rel.views_count || 0}
                      </td>

                      <td className="py-3.5 text-center text-zinc-500">
                        {new Date(rel.created_at).toLocaleDateString()}
                      </td>

                      <td className="py-3.5 text-right">
                        <div className="inline-flex items-center justify-end gap-2">
                          {rel.download_url ? (
                            <a
                              href={rel.download_url}
                              target="_blank"
                              rel="noreferrer"
                              className="px-3 py-1.5 rounded-lg bg-white text-black hover:bg-zinc-200 font-bold text-[11px] transition-all"
                              title="Download track directly without gate"
                            >
                              Download File ↘
                            </a>
                          ) : (
                            <span className="px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/10 text-zinc-600 text-[11px]">
                              No File
                            </span>
                          )}

                          <a
                            href={`/${rel.slug}`}
                            target="_blank"
                            rel="noreferrer"
                            className="px-2.5 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 text-zinc-200 font-semibold text-[11px] transition-all"
                          >
                            Gate ↗
                          </a>

                          <button
                            onClick={() => handleAdminDeleteRelease(rel.id, rel.title)}
                            className="px-2 py-1.5 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                            title="Delete release"
                          >
                            ✕
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-zinc-500">
          <span className="uppercase tracking-[0.18em] text-zinc-600">Dropper Master Control</span>
          <span>By: Andrew Jester from Pool Team</span>
        </footer>
      </div>
    </main>
  );
}