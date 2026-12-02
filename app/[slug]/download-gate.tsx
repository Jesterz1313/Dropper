'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

interface SocialStep {
  id: string;
  platform?: string;
  label: string;
  url: string;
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
  // Индекс текущего шага:
  // 0 .. socialSteps.length - 1 -> шаги подписок
  // socialSteps.length -> ввод Email
  // socialSteps.length + 1 -> финальный экран "THANK YOU FOR YOUR SUPPORT!"
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [completedSocialIds, setCompletedSocialIds] = useState<string[]>([]);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const emailStepIndex = socialSteps.length;
  const finalStepIndex = socialSteps.length + 1;
  const totalDots = socialSteps.length + 2; // все шаги + email + финал

  const isSocialStep = currentStepIndex < emailStepIndex;
  const isEmailStep = currentStepIndex === emailStepIndex;
  const isFinalStep = currentStepIndex >= finalStepIndex;

  const activeSocial = isSocialStep ? socialSteps[currentStepIndex] : null;

  const handleSocialAction = (step: SocialStep) => {
    window.open(step.url, '_blank', 'noopener,noreferrer');

    if (!completedSocialIds.includes(step.id)) {
      setCompletedSocialIds((prev) => [...prev, step.id]);
    }

    // Плавно переходим к следующему этапу
    setCurrentStepIndex((prev) => Math.min(finalStepIndex, prev + 1));
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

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

      setCurrentStepIndex(finalStepIndex);
    } catch (err: any) {
      setErrorMsg(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadFile = () => {
    window.open(downloadUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="w-full bg-[#111114] border border-white/10 rounded-xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
      {/* Точки этапов сверху (как в Hypeddit) */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-1.5">
          {Array.from({ length: totalDots }).map((_, idx) => {
            const isCompletedOrCurrent = idx <= currentStepIndex;
            const canClickBack = idx < currentStepIndex && !isFinalStep;
            return (
              <button
                key={idx}
                type="button"
                disabled={!canClickBack}
                onClick={() => canClickBack && setCurrentStepIndex(idx)}
                aria-label={`Step ${idx + 1}`}
                className={`w-2 h-2 rounded-full transition-all ${
                  isCompletedOrCurrent ? 'bg-white' : 'bg-zinc-700'
                } ${canClickBack ? 'cursor-pointer hover:scale-125' : 'cursor-default'}`}
              />
            );
          })}
        </div>

        <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-500">
          {isFinalStep ? 'Unlocked' : `Step ${currentStepIndex + 1} of ${totalDots - 1}`}
        </span>
      </div>

      {errorMsg && (
        <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-300 text-xs">
          {errorMsg}
        </div>
      )}

      {/* ЭТАП 1..N: Пошаговая подписка на соцсети */}
      {isSocialStep && activeSocial && (
        <div className="space-y-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400">
              {activeSocial.platform || 'Support Artist'}
            </p>
            <h2 className="text-base font-bold text-white uppercase tracking-wide mt-1">
              {activeSocial.label}
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Complete this step to unlock <span className="text-zinc-200">{trackTitle}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleSocialAction(activeSocial)}
            className="w-full py-3.5 px-4 bg-white text-black hover:bg-zinc-200 active:scale-[0.99] font-bold text-xs uppercase tracking-[0.14em] rounded-lg transition-all cursor-pointer shadow-[0_6px_20px_rgba(255,255,255,0.12)]"
          >
            {activeSocial.label} ↗
          </button>

          <p className="text-[11px] text-zinc-500 leading-relaxed pt-1">
            By accessing or downloading this content, you agree to support the artist.
          </p>
        </div>
      )}

      {/* ЭТАП EMAIL: Ввод почты перед скачиванием */}
      {isEmailStep && (
        <form onSubmit={handleEmailSubmit} className="space-y-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400">
              Almost Done
            </p>
            <h2 className="text-base font-bold text-white uppercase tracking-wide mt-1">
              Enter Your Email
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Enter your email address to unlock the direct download button.
            </p>
          </div>

          <input
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-zinc-950 border border-white/15 rounded-lg px-3.5 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-white/50 transition-colors"
          />

          <button
            type="submit"
            disabled={!email.trim() || loading}
            className="w-full py-3.5 px-4 bg-white text-black hover:bg-zinc-200 active:scale-[0.99] disabled:bg-white/10 disabled:text-zinc-500 font-bold text-xs uppercase tracking-[0.14em] rounded-lg transition-all cursor-pointer disabled:cursor-not-allowed"
          >
            {loading ? 'Unlocking...' : 'Continue'}
          </button>
        </form>
      )}

      {/* ФИНАЛЬНЫЙ ЭКРАН: Точно как на скриншоте Hypeddit */}
      {isFinalStep && (
        <div className="space-y-4">
          <h2 className="text-sm sm:text-base font-extrabold text-white uppercase tracking-wide">
            THANK YOU FOR YOUR SUPPORT!
          </h2>

          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={handleDownloadFile}
              className="w-full py-3.5 px-4 bg-white text-black hover:bg-zinc-200 active:scale-[0.99] font-bold text-sm rounded-lg transition-all cursor-pointer shadow-[0_8px_24px_rgba(255,255,255,0.14)]"
            >
              Download
            </button>

            <Link
              href="/"
              className="w-full py-3 px-4 bg-zinc-700/80 hover:bg-zinc-700 text-zinc-100 font-semibold text-xs rounded-lg transition-colors flex items-center justify-center"
            >
              Explore More on Dropper
            </Link>
          </div>

          <p className="text-[11px] text-zinc-400 leading-relaxed pt-1">
            By accessing or downloading this content, you agree to be bound by our Terms and Conditions of Use.
          </p>
        </div>
      )}
    </div>
  );
}