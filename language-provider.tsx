'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Lang = 'en' | 'ru' | 'es' | 'zh';

const TRANSLATIONS: Record<Lang, Record<string, string>> = {
  en: {
    // Home
    heroSubtitle: 'Drop Your Music To Everyone',
    artistPortal: 'Artist Portal',
    // Gate
    downloadBtn: 'Download',
    loadingRelease: 'Loading release...',
    releaseNotFound: 'Release not found',
    orStreamOn: 'Or Stream On',
    play: 'Play',
    unlocked: 'Unlocked',
    stepOf: 'Step {current} of {total}',
    supportArtist: 'Support Artist',
    completeStepToUnlock: 'Complete this step to unlock',
    gateTermsShort: 'By accessing or downloading this content, you agree to support the artist.',
    almostDone: 'Almost Done',
    enterYourEmail: 'Enter Your Email',
    enterEmailDesc: 'Enter your email address to unlock the direct download button.',
    continueBtn: 'Continue',
    unlocking: 'Unlocking...',
    thankYouTitle: 'THANK YOU FOR YOUR SUPPORT!',
    exploreMore: 'Explore More on Dropper',
    gateTermsFull: 'By accessing or downloading this content, you agree to be bound by our Terms and Conditions of Use.',
    followOn: 'Follow on',
    joinTelegram: 'Join Telegram Channel',
    // Support
    supportBtn: 'Support',
    supportTag: 'Dropper Support',
    needHelp: 'Need Help?',
    supportDesc: 'Contact Andrew Jester directly for platform support, release issues, or account questions.',
    tgFastest: 'Telegram (Fastest)',
    directEmail: 'Direct Email',
    copy: 'Copy',
    copied: 'Copied',
    message: 'Message',
    emailAction: 'Email',
    close: 'Close',
    // Privacy
    privacyText: 'We collect only essential data (email, social clicks) to unlock downloads and provide release analytics.',
    privacyMore: 'Details',
    privacyAccept: 'Accept',
    privacyTitle: 'Privacy Policy',
    privacyAcceptClose: 'Accept & Close',
    // Admin
    artistAccess: 'Artist Access',
    welcomeBack: 'Welcome Back',
    createAccount: 'Create Account',
    signInDesc: 'Sign in to manage your releases and fan leads.',
    signUpDesc: 'Register to launch smart links and download gates.',
    password: 'Password',
    signIn: 'Sign In',
    signUp: 'Sign Up',
    signOut: 'Sign Out',
    createSmartLink: 'Create Smart Link',
    myReleases: 'My Releases',
    fanContacts: 'Fan Contacts',
  },
  ru: {
    heroSubtitle: 'Делись своей музыкой со всем миром',
    artistPortal: 'Портал артиста',
    downloadBtn: 'Скачать',
    loadingRelease: 'Загрузка релиза...',
    releaseNotFound: 'Релиз не найден',
    orStreamOn: 'Или слушать на площадках',
    play: 'Слушать',
    unlocked: 'Открыто',
    stepOf: 'Шаг {current} из {total}',
    supportArtist: 'Поддержать артиста',
    completeStepToUnlock: 'Выполните этот шаг, чтобы открыть',
    gateTermsShort: 'Скачивая этот материал, вы соглашаетесь поддержать артиста.',
    almostDone: 'Почти готово',
    enterYourEmail: 'Введите ваш Email',
    enterEmailDesc: 'Укажите почту, чтобы разблокировать прямую ссылку на скачивание.',
    continueBtn: 'Продолжить',
    unlocking: 'Разблокировка...',
    thankYouTitle: 'СПАСИБО ЗА ПОДДЕРЖКУ!',
    exploreMore: 'Другие релизы на Dropper',
    gateTermsFull: 'Скачивая этот контент, вы соглашаетесь с Условиями использования сервиса.',
    followOn: 'Подписаться в',
    joinTelegram: 'Подписаться на Telegram',
    supportBtn: 'Поддержка',
    supportTag: 'Поддержка Dropper',
    needHelp: 'Нужна помощь?',
    supportDesc: 'Свяжитесь с Andrew Jester напрямую по вопросам работы платформы, релизов или аккаунта.',
    tgFastest: 'Telegram (быстрее всего)',
    directEmail: 'Электронная почта',
    copy: 'Копировать',
    copied: 'Скопировано',
    message: 'Написать',
    emailAction: 'Письмо',
    close: 'Закрыть',
    privacyText: 'Мы собираем только необходимые данные (email, клики по соцсетям) для доступа к загрузкам и аналитики релизов.',
    privacyMore: 'Подробнее',
    privacyAccept: 'Принять',
    privacyTitle: 'Политика конфиденциальности',
    privacyAcceptClose: 'Принять и закрыть',
    artistAccess: 'Вход для артистов',
    welcomeBack: 'С возвращением',
    createAccount: 'Создать аккаунт',
    signInDesc: 'Войдите, чтобы управлять релизами и базой слушателей.',
    signUpDesc: 'Зарегистрируйтесь для создания смарт-линков и гейтов.',
    password: 'Пароль',
    signIn: 'Войти',
    signUp: 'Зарегистрироваться',
    signOut: 'Выйти',
    createSmartLink: 'Создать смарт-линк',
    myReleases: 'Мои релизы',
    fanContacts: 'Контакты фанатов',
  },
  es: {
    heroSubtitle: 'Comparte Tu Música Con Todos',
    artistPortal: 'Portal de Artistas',
    downloadBtn: 'Descargar',
    loadingRelease: 'Cargando lanzamiento...',
    releaseNotFound: 'Lanzamiento no encontrado',
    orStreamOn: 'O Escuchar En',
    play: 'Escuchar',
    unlocked: 'Desbloqueado',
    stepOf: 'Paso {current} de {total}',
    supportArtist: 'Apoyar al Artista',
    completeStepToUnlock: 'Completa este paso para desbloquear',
    gateTermsShort: 'Al acceder o descargar este contenido, aceptas apoyar al artista.',
    almostDone: 'Casi Listo',
    enterYourEmail: 'Ingresa Tu Correo',
    enterEmailDesc: 'Ingresa tu correo electrónico para desbloquear la descarga directa.',
    continueBtn: 'Continuar',
    unlocking: 'Desbloqueando...',
    thankYouTitle: '¡GRACIAS POR TU APOYO!',
    exploreMore: 'Explorar Más en Dropper',
    gateTermsFull: 'Al acceder o descargar este contenido, aceptas nuestros Términos y Condiciones de Uso.',
    followOn: 'Seguir en',
    joinTelegram: 'Unirse a Telegram',
    supportBtn: 'Soporte',
    supportTag: 'Soporte Dropper',
    needHelp: '¿Necesitas Ayuda?',
    supportDesc: 'Contacta directamente a Andrew Jester para soporte de la plataforma o consultas de cuenta.',
    tgFastest: 'Telegram (Más rápido)',
    directEmail: 'Correo Directo',
    copy: 'Copiar',
    copied: 'Copiado',
    message: 'Mensaje',
    emailAction: 'Correo',
    close: 'Cerrar',
    privacyText: 'Recopilamos solo datos esenciales (correo y clics sociales) para desbloquear descargas y analíticas.',
    privacyMore: 'Detalles',
    privacyAccept: 'Aceptar',
    privacyTitle: 'Política de Privacidad',
    privacyAcceptClose: 'Aceptar y Cerrar',
    artistAccess: 'Acceso Artistas',
    welcomeBack: 'Bienvenido',
    createAccount: 'Crear Cuenta',
    signInDesc: 'Inicia sesión para gestionar tus lanzamientos y contactos.',
    signUpDesc: 'Regístrate para crear smart links y download gates.',
    password: 'Contraseña',
    signIn: 'Iniciar Sesión',
    signUp: 'Registrarse',
    signOut: 'Salir',
    createSmartLink: 'Crear Smart Link',
    myReleases: 'Mis Lanzamientos',
    fanContacts: 'Contactos de Fans',
  },
  zh: {
    heroSubtitle: '向全世界发布你的音乐',
    artistPortal: '艺术家门户',
    downloadBtn: '下载',
    loadingRelease: '正在加载发行...',
    releaseNotFound: '未找到该发行',
    orStreamOn: '或在线收听',
    play: '播放',
    unlocked: '已解锁',
    stepOf: '第 {current} 步，共 {total} 步',
    supportArtist: '支持艺术家',
    completeStepToUnlock: '完成此步骤以解锁',
    gateTermsShort: '访问或下载此内容即表示您同意支持该艺术家。',
    almostDone: '即将完成',
    enterYourEmail: '输入您的邮箱',
    enterEmailDesc: '输入您的电子邮箱地址以解锁直接下载按钮。',
    continueBtn: '继续',
    unlocking: '正在解锁...',
    thankYouTitle: '感谢您的支持！',
    exploreMore: '在 Dropper 探索更多',
    gateTermsFull: '访问或下载此内容即表示您同意受我们的使用条款和条件约束。',
    followOn: '关注',
    joinTelegram: '加入 Telegram 频道',
    supportBtn: '客服支持',
    supportTag: 'Dropper 支持',
    needHelp: '需要帮助？',
    supportDesc: '直接联系 Andrew Jester 获取平台支持、发行问题或账户帮助。',
    tgFastest: 'Telegram（最快）',
    directEmail: '直接邮件',
    copy: '复制',
    copied: '已复制',
    message: '发消息',
    emailAction: '发邮件',
    close: '关闭',
    privacyText: '我们仅收集必要数据（邮箱、社交点击）以解锁下载并提供发行分析。',
    privacyMore: '详情',
    privacyAccept: '接受',
    privacyTitle: '隐私政策',
    privacyAcceptClose: '接受并关闭',
    artistAccess: '艺术家登录',
    welcomeBack: '欢迎回来',
    createAccount: '创建账户',
    signInDesc: '登录以管理您的音乐发行和粉丝数据。',
    signUpDesc: '注册以创建智能链接和下载门户。',
    password: '密码',
    signIn: '登录',
    signUp: '注册',
    signOut: '退出',
    createSmartLink: '创建智能链接',
    myReleases: '我的发行',
    fanContacts: '粉丝联系方式',
  },
};

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  t: (key) => key,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');

  useEffect(() => {
    const saved = localStorage.getItem('dropper_lang') as Lang | null;
    if (saved && ['en', 'ru', 'es', 'zh'].includes(saved)) {
      setLangState(saved);
    }
  }, []);

  const setLang = (newLang: Lang) => {
    setLangState(newLang);
    localStorage.setItem('dropper_lang', newLang);
  };

  const t = (key: string, vars?: Record<string, string | number>) => {
    let str = TRANSLATIONS[lang]?.[key] || TRANSLATIONS.en[key] || key;
    if (vars) {
      Object.entries(vars).forEach(([k, v]) => {
        str = str.replace(`{${k}}`, String(v));
      });
    }
    return str;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);

const LANGUAGES: { code: Lang; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'ru', label: 'RU' },
  { code: 'es', label: 'ES' },
  { code: 'zh', label: '中文' },
];

export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="fixed top-4 right-4 z-40 inline-flex items-center bg-zinc-900/90 border border-white/15 backdrop-blur-xl rounded-full p-1 shadow-[0_8px_30px_rgba(0,0,0,0.75)]">
      {LANGUAGES.map((item) => {
        const active = lang === item.code;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => setLang(item.code)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
              active
                ? 'bg-white text-black shadow-sm'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}