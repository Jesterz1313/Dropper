'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { useLanguage } from '../../language-provider';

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
  const { t } = useLanguage();

  // Состояние запуска гейта: false -> видна только кнопка "Download" как на скриншоте Hypeddit
  const [hasStarted, setHasStarted] = useState(false);

  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [completedSocialIds, setCompletedSocialIds] = useState<string[]>([]);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const emailStepIndex = socialSteps.length;
  const finalStepIndex = socialSteps.length + 1;
  const totalDots = socialSteps.length + 2;

  const isSocialStep = currentStepIndex < emailStepIndex;
  const isEmailStep = currentStepIndex === emailStepIndex;
  const isFinalStep = currentStepIndex >= finalStepIndex;

  const activeSocial = isSocialStep ? socialSteps[currentStepIndex] : null;

  // Стартовый экран: только одна большая кнопка Download (как на скриншоте Hypeddit)
  if (!hasStarted) {
    return (
      <div className="w-full">
        <button
          type="button"
          onClick={() => setHasStarted(true)}
          className="w-full py-4 px-6 bg-white text-black hover:bg-zinc-200 active:scale-[0.99] font-bold text-sm sm:text-base rounded-lg shadow-[0_10px_30px_rgba(255,255,255,0.14)] transition-all cursor-pointer"
        >
          {t('downloadBtn')}
        </button>
      </div>
    );
  }

  const handleSocialAction = (step: SocialStep) => {
    window.open(step.url, '_blank', 'noopener,noreferrer');

    if (!completedSocialIds.includes(step.id)) {
      setCompletedSocialIds((prev) => [...prev, step.id]);
    }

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
      {/* Точки этапов сверху */}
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
          {isFinalStep
            ? t('unlocked')
            : t('stepOf', { current: currentStepIndex + 1, total: totalDots - 1 })}
        </span>
      </div>

      {errorMsg && (
        <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-300 text-xs">
          {errorMsg}
        </div>
      )}

      {/* ЭТАП 1..N: Пошаговая подписка */}
      {isSocialStep && activeSocial && (
        <div className="space-y-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400">
              {activeSocial.platform || t('supportArtist')}
            </p>
            <h2 className="text-base font-bold text-white uppercase tracking-wide mt-1">
              {activeSocial.id === 'telegram'
                ? t('joinTelegram')
                : `${t('followOn')} ${activeSocial.platform}`}
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              {t('completeStepToUnlock')} <span className="text-zinc-200">{trackTitle}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleSocialAction(activeSocial)}
            className="w-full py-3.5 px-4 bg-white text-black hover:bg-zinc-200 active:scale-[0.99] font-bold text-xs uppercase tracking-[0.14em] rounded-lg transition-all cursor-pointer shadow-[0_6px_20px_rgba(255,255,255,0.12)]"
          >
            {activeSocial.id === 'telegram'
              ? `${t('joinTelegram')} ↗`
              : `${t('followOn')} ${activeSocial.platform} ↗`}
          </button>

          <p className="text-[11px] text-zinc-500 leading-relaxed pt-1">
            {t('gateTermsShort')}
          </p>
        </div>
      )}

      {/* ЭТАП EMAIL */}
      {isEmailStep && (
        <form onSubmit={handleEmailSubmit} className="space-y-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400">
              {t('almostDone')}
            </p>
            <h2 className="text-base font-bold text-white uppercase tracking-wide mt-1">
              {t('enterYourEmail')}
            </h2>
            <p className="text-xs text-zinc-400 mt-1">{t('enterEmailDesc')}</p>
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
            {loading ? t('unlocking') : t('continueBtn')}
          </button>
        </form>
      )}

      {/* ФИНАЛЬНЫЙ ЭКРАН */}
      {isFinalStep && (
        <div className="space-y-4">
          <h2 className="text-sm sm:text-base font-extrabold text-white uppercase tracking-wide">
            {t('thankYouTitle')}
          </h2>

          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={handleDownloadFile}
              className="w-full py-3.5 px-4 bg-white text-black hover:bg-zinc-200 active:scale-[0.99] font-bold text-sm rounded-lg transition-all cursor-pointer shadow-[0_8px_24px_rgba(255,255,255,0.14)]"
            >
              {t('downloadBtn')}
            </button>

            <Link
              href="/"
              className="w-full py-3 px-4 bg-zinc-700/80 hover:bg-zinc-700 text-zinc-100 font-semibold text-xs rounded-lg transition-colors flex items-center justify-center"
            >
              {t('exploreMore')}
            </Link>
          </div>

          <p className="text-[11px] text-zinc-400 leading-relaxed pt-1">
            {t('gateTermsFull')}
          </p>
        </div>
      )}
    </div>
  );
}