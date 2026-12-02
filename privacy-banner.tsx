'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from './language-provider';

export default function PrivacyBanner() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const consented = localStorage.getItem('dropper_privacy_consent');
    if (!consented) {
      setIsOpen(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('dropper_privacy_consent', 'true');
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-50 bg-zinc-900/90 border border-white/15 backdrop-blur-xl p-4 rounded-2xl shadow-[0_16px_48px_rgba(0,0,0,0.8)] transition-all">
        <div className="text-xs text-zinc-300 space-y-3">
          <p className="leading-relaxed">{t('privacyText')}</p>
          <div className="flex items-center justify-between pt-0.5">
            <button
              type="button"
              onClick={() => setShowModal(true)}
              className="text-zinc-400 hover:text-white underline underline-offset-4 font-medium transition-colors cursor-pointer"
            >
              {t('privacyMore')}
            </button>
            <button
              type="button"
              onClick={handleAccept}
              className="bg-white text-black hover:bg-zinc-200 active:scale-[0.98] font-bold px-4 py-1.5 rounded-xl transition-all cursor-pointer"
            >
              {t('privacyAccept')}
            </button>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-zinc-900 border border-white/15 rounded-[28px] p-6 md:p-8 max-w-lg w-full max-h-[80vh] flex flex-col shadow-2xl text-zinc-200">
            <h2 className="text-lg font-bold text-white mb-4 tracking-tight">
              {t('privacyTitle')}
            </h2>

            <div className="space-y-3 text-xs leading-relaxed overflow-y-auto pr-2 text-zinc-400">
              <p>
                <strong className="text-zinc-200">1. Data Collection:</strong> Dropper collects email addresses and social follow confirmations (Spotify, SoundCloud, Instagram, Telegram) solely to unlock downloadable audio files and provide release analytics.
              </p>
              <p>
                <strong className="text-zinc-200">2. Usage:</strong> Collected contacts may be used by release creators to notify fans about new music and events.
              </p>
              <p>
                <strong className="text-zinc-200">3. Security:</strong> We do not sell or share your personal data with third-party brokers.
              </p>
              <p>
                <strong className="text-zinc-200">4. Your Rights:</strong> You may request removal of your email address at any time via Dropper Support.
              </p>
            </div>

            <div className="pt-6 mt-auto flex justify-end gap-3 border-t border-white/10">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-xs text-zinc-400 hover:text-white px-4 py-2 transition-colors cursor-pointer"
              >
                {t('close')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowModal(false);
                  handleAccept();
                }}
                className="text-xs bg-white text-black hover:bg-zinc-200 font-bold px-4 py-2 rounded-xl transition-all cursor-pointer"
              >
                {t('privacyAcceptClose')}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}