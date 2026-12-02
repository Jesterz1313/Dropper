'use client';

import React, { useState } from 'react';

const SUPPORT_TELEGRAM = 'Andrew_Jester';
const SUPPORT_EMAIL = 'niknesvet@gmail.com';

export default function SupportWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<'tg' | 'email' | null>(null);

  const handleCopy = (text: string, field: 'tg' | 'email') => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <>
      {/* Плавающая кнопка поддержки в нижнем левом углу */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-zinc-900/90 hover:bg-zinc-800 border border-white/15 hover:border-white/30 backdrop-blur-xl text-xs font-semibold text-zinc-200 hover:text-white shadow-[0_8px_30px_rgba(0,0,0,0.75)] transition-all cursor-pointer active:scale-[0.98]"
      >
        <span className="w-2 h-2 rounded-full bg-white" />
        <span>Support</span>
      </button>

      {/* Модальное окно с контактами */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-zinc-900 border border-white/15 rounded-[28px] p-6 sm:p-7 shadow-[0_24px_80px_rgba(0,0,0,0.9)] text-white"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
                  Dropper Support
                </span>
                <h2 className="text-xl font-bold text-white mt-1 tracking-tight">
                  Need Help?
                </h2>
                <p className="text-xs text-zinc-400 mt-1">
                  Contact Andrew Jester directly for platform support, release issues, or account questions.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close support modal"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              {/* Telegram */}
              <div className="p-4 rounded-2xl bg-zinc-950/90 border border-white/10 flex items-center justify-between gap-3">
                <div className="overflow-hidden">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
                    Telegram (Fastest)
                  </p>
                  <p className="text-sm font-bold text-white mt-0.5 truncate">
                    @{SUPPORT_TELEGRAM}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy(`@${SUPPORT_TELEGRAM}`, 'tg')}
                    className="px-2.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-[11px] font-semibold text-zinc-200 transition-all cursor-pointer"
                  >
                    {copiedField === 'tg' ? 'Copied' : 'Copy'}
                  </button>
                  <a
                    href={`https://t.me/${SUPPORT_TELEGRAM}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-white text-black hover:bg-zinc-200 text-xs font-bold transition-all"
                  >
                    Message ↗
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="p-4 rounded-2xl bg-zinc-950/90 border border-white/10 flex items-center justify-between gap-3">
                <div className="overflow-hidden">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
                    Direct Email
                  </p>
                  <p className="text-sm font-mono font-semibold text-white mt-0.5 truncate">
                    {SUPPORT_EMAIL}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy(SUPPORT_EMAIL, 'email')}
                    className="px-2.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-[11px] font-semibold text-zinc-200 transition-all cursor-pointer"
                  >
                    {copiedField === 'email' ? 'Copied' : 'Copy'}
                  </button>
                  <a
                    href={`mailto:${SUPPORT_EMAIL}?subject=Dropper%20Support`}
                    className="px-3.5 py-2 rounded-xl bg-white text-black hover:bg-zinc-200 text-xs font-bold transition-all"
                  >
                    Email ↗
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-zinc-500">
              <span>Pool Team Support</span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-zinc-300 hover:text-white font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}