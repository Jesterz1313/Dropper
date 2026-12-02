'use client';

import React, { useState, useEffect } from 'react';

export default function PrivacyBanner() {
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
          <p className="leading-relaxed">
            Мы собираем только необходимые данные (email, клики по соцсетям) для доступа к загрузкам и аналитики релизов.
          </p>
          <div className="flex items-center justify-between pt-0.5">
            <button
              type="button"
              onClick={() => setShowModal(true)}
              className="text-zinc-400 hover:text-white underline underline-offset-4 font-medium transition-colors cursor-pointer"
            >
              Подробнее
            </button>
            <button
              type="button"
              onClick={handleAccept}
              className="bg-white text-black hover:bg-zinc-200 active:scale-[0.98] font-bold px-4 py-1.5 rounded-xl transition-all cursor-pointer"
            >
              Принять
            </button>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-zinc-900 border border-white/15 rounded-[28px] p-6 md:p-8 max-w-lg w-full max-h-[80vh] flex flex-col shadow-2xl text-zinc-200">
            <h2 className="text-lg font-bold text-white mb-4 tracking-tight">
              Политика конфиденциальности
            </h2>

            <div className="space-y-3 text-xs leading-relaxed overflow-y-auto pr-2 text-zinc-400">
              <p>
                <strong className="text-zinc-200">1. Сбор данных:</strong> Сервис Dropper собирает адреса электронной почты и данные о подтверждении подписок на социальные платформы (Spotify, SoundCloud, Instagram, Telegram) исключительно в целях предоставления доступа к файлам для скачивания.
              </p>
              <p>
                <strong className="text-zinc-200">2. Использование:</strong> Полученные контактные данные могут использоваться создателями релизов для информирования о новых музыкальных треках и мероприятиях.
              </p>
              <p>
                <strong className="text-zinc-200">3. Безопасность:</strong> Мы не передаем ваши данные третьим лицам и обеспечиваем их сохранность в зашифрованных базах данных.
              </p>
              <p>
                <strong className="text-zinc-200">4. Ваши права:</strong> Вы можете запросить удаление своего адреса электронной почты из базы в любой момент, обратившись к администратору сервиса.
              </p>
            </div>

            <div className="pt-6 mt-auto flex justify-end gap-3 border-t border-white/10">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-xs text-zinc-400 hover:text-white px-4 py-2 transition-colors cursor-pointer"
              >
                Закрыть
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowModal(false);
                  handleAccept();
                }}
                className="text-xs bg-white text-black hover:bg-zinc-200 font-bold px-4 py-2 rounded-xl transition-all cursor-pointer"
              >
                Принять и закрыть
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}