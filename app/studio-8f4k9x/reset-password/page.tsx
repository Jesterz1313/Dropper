'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { useLanguage, TermsLinkButton } from '../../../language-provider';

export default function ResetPasswordPage() {
  const { t } = useLanguage();
  const router = useRouter();

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    // Supabase автоматически считывает токен восстановления из URL и создаёт сессию
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        setReady(true);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY' || session) {
        setReady(true);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (newPassword.length < 6) {
      setErrorMsg(t('errPasswordShort'));
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMsg(t('errPasswordsMismatch'));
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    });
    setLoading(false);

    if (error) {
      setErrorMsg(error.message);
    } else {
      setSuccessMsg(t('passwordUpdatedSuccess'));
      setTimeout(() => {
        router.push('/studio-8f4k9x');
      }, 1500);
    }
  };

  return (
    <main className="min-h-screen bg-[#09090b] text-white flex flex-col items-center justify-center p-4 relative overflow-hidden selection:bg-white selection:text-black">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_65%,transparent_100%)] pointer-events-none" />

      {/* Логотип в верхнем левом углу */}
      <div className="fixed top-4 left-4 z-40">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 group active:scale-[0.98] transition-transform"
        >
          <span className="w-7 h-7 rounded-lg text-sm bg-[#09090b] border border-white/20 flex items-center justify-center font-black text-white shadow-[0_4px_14px_rgba(0,0,0,0.6)] group-hover:border-white/40 transition-colors shrink-0">
            D
          </span>
          <span className="text-sm tracking-[0.14em] font-black text-white uppercase group-hover:text-zinc-200 transition-colors">
            DROPPER
          </span>
        </Link>
      </div>

      <div className="w-full max-w-md bg-zinc-900/75 backdrop-blur-2xl border border-white/10 p-8 rounded-[32px] shadow-[0_24px_80px_rgba(0,0,0,0.85)] relative z-10">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
            {t('artistAccess')}
          </span>
        </div>

        <h1 className="text-2xl font-bold mb-1.5 text-white tracking-tight">
          {t('setNewPasswordTitle')}
        </h1>
        <p className="text-xs text-zinc-400 mb-6">{t('setNewPasswordDesc')}</p>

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

        {!ready && !successMsg ? (
          <div className="space-y-4">
            <p className="text-xs text-zinc-400 bg-zinc-950/80 border border-white/10 rounded-xl p-4 leading-relaxed">
              {t('verifyingResetLink')}
            </p>
            <Link
              href="/studio-8f4k9x"
              className="block text-center text-xs text-zinc-400 hover:text-white transition-colors pt-2"
            >
              {t('backToSignIn')}
            </Link>
          </div>
        ) : (
          <form onSubmit={handleUpdatePassword} className="space-y-4">
            <div>
              <label className="text-[11px] text-zinc-400 font-semibold uppercase tracking-[0.14em]">
                {t('newPasswordLabel')}
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                minLength={6}
                className="w-full mt-1.5 bg-zinc-950/90 border border-white/15 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-white/50 transition-colors"
              />
            </div>

            <div>
              <label className="text-[11px] text-zinc-400 font-semibold uppercase tracking-[0.14em]">
                {t('confirmPasswordLabel')}
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={6}
                className="w-full mt-1.5 bg-zinc-950/90 border border-white/15 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-white/50 transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 mt-2 bg-white text-black hover:bg-zinc-200 active:scale-[0.99] disabled:bg-white/10 disabled:text-zinc-500 font-bold text-xs uppercase tracking-[0.16em] rounded-xl shadow-[0_8px_24px_rgba(255,255,255,0.12)] transition-all cursor-pointer"
            >
              {loading ? t('savingPassword') : t('saveNewPasswordBtn')}
            </button>
          </form>
        )}
      </div>

      <footer className="mt-8 relative z-10 flex flex-wrap items-center justify-center gap-3 text-[11px] font-medium tracking-wider text-zinc-500">
        <TermsLinkButton />
        <span className="text-zinc-700">•</span>
        <span>By: Andrew Jester from Pool Team</span>
      </footer>
    </main>
  );
}