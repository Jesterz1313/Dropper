'use client';

import React, { useState } from 'react';
import { supabase } from '@/lib/supabase';

interface SocialStep {
  id: string;
  label: string;
  url: string;
  icon?: string;
}

interface DownloadGateProps {
  releaseId: string;
  downloadUrl: string;
  trackTitle: string;
  socialSteps?: SocialStep[];
}

export default function DownloadGate({
  releaseId,
  downloadUrl,
  trackTitle,
  socialSteps = [],
}: DownloadGateProps) {
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [email, setEmail] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const totalSteps = socialSteps.length;
  const isAllFollowed = completedSteps.length >= totalSteps;
  const canUnlock = isAllFollowed && email.trim().length > 0;
  const progressPercent =
    totalSteps > 0 ? Math.min(100, Math.round((completedSteps.length / totalSteps) * 100)) : 100;

  const handleStepClick = (step: SocialStep) => {
    window.open(step.url, '_blank', 'noopener,noreferrer');
    if (!completedSteps.includes(step.id)) {
      setCompletedSteps((prev) => [...prev, step.id]);
    }
  };

  const handleUnlockAndDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canUnlock) return;

    setLoading(true);
    setErrorMsg('');

    try {
      const { error } = await supabase.from('contacts').insert([
        {
          release_id: releaseId,
          email: email.trim(),
        },
      ]);

      if (error) {
        console.error('Supabase contact insert error:', error);
      }

      setIsUnlocked(true);
      window.open(downloadUrl, '_blank', 'noopener,noreferrer');
    } catch (err: any) {
      setErrorMsg(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full mt-4 bg-white/[0.03] border border-white/10 rounded-2xl p-5 text-left">
      {/* Заголовок гейта */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-white/[0.07] border border-white/10 flex items-center justify-center text-white shrink-0">
            {isUnlocked ? (
              <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-4 h-4 text-zinc-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            )}
          </div>
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-[0.14em]">
              Free Download
            </h3>
            <p className="text-[11px] text-zinc-400 truncate max-w-[210px]">
              {trackTitle}
            </p>
          </div>
        </div>

        {totalSteps > 0 && (
          <span className="text-[11px] font-mono font-semibold text-zinc-400 bg-white/[0.05] px-2.5 py-1 rounded-lg border border-white/10">
            {completedSteps.length}/{totalSteps}
          </span>
        )}
      </div>

      {/* Прогресс-бар */}
      {totalSteps > 0 && (
        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden mb-5">
          <div
            className="h-full bg-white transition-all duration-300 ease-out rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      )}

      {errorMsg && (
        <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-300 text-xs">
          {errorMsg}
        </div>
      )}

      {/* Шаг 1: Подписки */}
      {totalSteps > 0 && (
        <div className="mb-5">
          <div className="text-[10px] font-semibold tracking-[0.16em] text-zinc-500 uppercase mb-2.5">
            Step 1 — Support Artist
          </div>

          <div className="space-y-2">
            {socialSteps.map((step) => {
              const done = completedSteps.includes(step.id);
              return (
                <div
                  key={step.id}
                  className={`flex items-center justify-between p-2.5 pl-3.5 rounded-xl border transition-all gap-2 ${
                    done
                      ? 'bg-white/[0.02] border-white/10'
                      : 'bg-zinc-900/90 border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center gap-2.5 overflow-hidden">
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                        done ? 'bg-emerald-400' : 'bg-zinc-600'
                      }`}
                    />
                    <span
                      className={`text-xs font-medium truncate transition-colors ${
                        done ? 'text-zinc-400 line-through' : 'text-zinc-100'
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleStepClick(step)}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all shrink-0 cursor-pointer active:scale-[0.97] ${
                      done
                        ? 'bg-white/[0.06] text-zinc-300 border border-white/10 hover:bg-white/10'
                        : 'bg-white text-black hover:bg-zinc-200 shadow-sm'
                    }`}
                  >
                    {done ? 'Done ✓' : 'Follow ↗'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Шаг 2: Email и скачивание */}
      <form onSubmit={handleUnlockAndDownload} className="space-y-3">
        <div>
          <label className="block text-[10px] font-semibold tracking-[0.16em] text-zinc-500 uppercase mb-2">
            {totalSteps > 0 ? 'Step 2 — Enter Email' : 'Enter Email to Download'}
          </label>
          <input
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-zinc-950/90 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-white/50 transition-colors"
          />
        </div>

        <button
          type="submit"
          disabled={!canUnlock || loading}
          className="w-full py-3.5 bg-white text-black hover:bg-zinc-200 active:scale-[0.99] disabled:bg-white/10 disabled:text-zinc-500 disabled:hover:bg-white/10 font-bold text-xs uppercase tracking-[0.14em] rounded-xl transition-all cursor-pointer disabled:cursor-not-allowed shadow-[0_8px_24px_rgba(255,255,255,0.12)] disabled:shadow-none"
        >
          {loading
            ? 'Unlocking...'
            : isUnlocked
            ? 'Download Again ↗'
            : isAllFollowed
            ? 'Download Track'
            : `Complete ${totalSteps - completedSteps.length} More ${
                totalSteps - completedSteps.length === 1 ? 'Step' : 'Steps'
              }`}
        </button>
      </form>
    </div>
  );
}