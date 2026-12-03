'use client';

import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

export type Lang = 'en' | 'ru' | 'es' | 'zh';

const TRANSLATIONS: Record<Lang, Record<string, string>> = {
  en: {
    heroSubtitle: 'Drop Your Music To Everyone',
    artistPortal: 'Artist Portal',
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
    thankYouTitle: 'THANK YOU FOR YOUR SUPPORT!',
    exploreMore: 'Explore More on Dropper',
    gateTermsFull: 'By accessing or downloading this content, you agree to be bound by our Terms and Conditions of Use.',
    followOn: 'Follow on',
    joinTelegram: 'Join Telegram Channel',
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
    privacyText: 'We use local browser storage for language and interface settings, and collect anonymous page view counts.',
    privacyMore: 'Details',
    privacyAccept: 'Accept',
    privacyTitle: 'Privacy Policy',
    privacyAcceptClose: 'Accept & Close',
    privacyP1Title: '1. Listener Privacy:',
    privacyP1Text: 'Dropper does not collect or store email addresses or personal data from listeners downloading tracks.',
    privacyP2Title: '2. Artist Accounts:',
    privacyP2Text: 'Email addresses are used exclusively for artist authentication and access to the Artist Portal.',
    privacyP3Title: '3. Technical Data:',
    privacyP3Text: 'We store language preferences locally in your browser and count anonymous release page views.',
    privacyP4Title: '4. Support:',
    privacyP4Text: 'For any questions regarding your artist account or releases, contact Dropper Support.',
    termsBtn: 'Terms of Use',
    artistAccess: 'Artist Access',
    welcomeBack: 'Welcome Back',
    createAccount: 'Create Account',
    signInDesc: 'Sign in to manage your releases and smart links.',
    signUpDesc: 'Register to launch smart links and download gates.',
    emailLabel: 'Email',
    passwordLabel: 'Password',
    signIn: 'Sign In',
    signUp: 'Create Account',
    alreadyHaveAccount: 'Already have an account? Sign In',
    noAccountYet: "Don't have an account? Sign Up",
    accountCreatedLogin: 'Account created! You can now log in.',
    accountCreatedSuccess: 'Account created successfully!',
    forgotPasswordBtn: 'Forgot password?',
    resetPasswordTitle: 'Reset Password',
    resetPasswordDesc: 'Enter your account email and we will send you a password recovery link.',
    sendResetLinkBtn: 'Send Recovery Link',
    resetLinkSent: 'Recovery link sent! Check your email inbox (and Spam folder).',
    backToSignIn: '← Back to Sign In',
    setNewPasswordTitle: 'Set New Password',
    setNewPasswordDesc: 'Enter a new password for your Dropper artist account.',
    newPasswordLabel: 'New Password',
    confirmPasswordLabel: 'Confirm Password',
    saveNewPasswordBtn: 'Update Password',
    savingPassword: 'Updating...',
    passwordUpdatedSuccess: 'Password updated! Redirecting to Artist Portal...',
    errPasswordShort: 'Password must be at least 6 characters long.',
    errPasswordsMismatch: 'Passwords do not match.',
    verifyingResetLink: 'Verifying recovery link... If you opened this page directly, please request a new reset link from the sign-in screen.',
    signOut: 'Sign Out',
    createSmartLink: 'Create Smart Link',
    editReleaseTitle: 'Edit Release',
    replaceCoverLabel: 'Replace Cover Artwork (Optional)',
    keepCurrentCoverHint: 'Current cover will be kept unless you choose a new file.',
    cancelEditBtn: 'Cancel',
    saveChangesBtn: 'Save Changes',
    editBtn: 'Edit',
    newReleaseBadge: 'New Release',
    trackTitleLabel: 'Track Title *',
    artistLabel: 'Artist *',
    coverArtworkLabel: 'Cover Artwork (JPG, PNG, WEBP)',
    maxSizeBadge: 'Max 5 MB',
    downloadUrlLabel: 'Download Gate URL (Google Drive / Dropbox)',
    streamingPlatformsSection: 'Streaming Platforms',
    spotifyUrlLabel: 'Spotify URL',
    appleMusicUrlLabel: 'Apple Music URL',
    soundcloudUrlLabel: 'SoundCloud URL',
    socialChannelsSection: 'Social Channels (Gate Steps)',
    instagramUrlLabel: 'Instagram URL',
    telegramUrlLabel: 'Telegram URL',
    uploadingArtwork: 'Saving...',
    createSmartLinkBtn: '+ Create Smart Link',
    myReleases: 'My Releases',
    noReleasesYet: 'No releases created yet.',
    viewsText: 'views',
    openBtn: 'Open',
    deleteReleaseTitle: 'Delete release',
    confirmDeleteRelease: 'Are you sure you want to delete this release?',
    errLoadDb: 'Failed to load data from database.',
    errCreatingRelease: 'Error saving release',
    errArtworkLimit: 'Artwork file exceeds the 5 MB limit.',
    verifyingMaster: 'Verifying Master Access...',
    systemControl: 'DROPPER SYSTEM CONTROL',
    masterDashboard: 'Master Dashboard',
    masterSubtitle: 'Global metrics & direct file access • Andrew Jester from Pool Team',
    backToPortal: '← Back to Portal',
    storageCapacity: 'Storage Capacity (Covers Bucket)',
    highUsage: 'High Usage',
    storageUsedText: '{used} of 1 GB used ({percent}%)',
    totalTraffic: 'Total Traffic',
    pageViews: 'Page views',
    allPlatformReleasesKpi: 'All Platform Releases',
    uploadedByAllUsers: 'Uploaded by all users',
    allPlatformReleasesTitle: 'All Platform Releases ({count})',
    directDownloadHint: 'Direct download bypasses all social gate steps',
    searchPlaceholder: 'Search track, artist, or slug...',
    colRelease: 'Release',
    colViews: 'Views',
    colCreated: 'Created',
    colActions: 'Admin Actions',
    noReleasesFound: 'No releases found.',
    downloadFileBtn: 'Download File ↘',
    noFileBadge: 'No File',
    gateBtn: 'Gate ↗',
    storageAlertTitle: 'Storage Capacity Alert',
    storageAlertDesc: 'Your storage bucket is at {percent}% capacity ({used} / 1 GB).',
    acknowledgeBtn: 'Acknowledge',
    supabaseCleanBtn: 'Supabase Clean ↗',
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
    privacyText: 'Мы сохраняем только выбранный язык в памяти браузера и ведём обезличенный подсчёт просмотров страниц.',
    privacyMore: 'Подробнее',
    privacyAccept: 'Принять',
    privacyTitle: 'Политика конфиденциальности',
    privacyAcceptClose: 'Принять и закрыть',
    privacyP1Title: '1. Конфиденциальность слушателей:',
    privacyP1Text: 'Сервис Dropper не запрашивает, не собирает и не хранит email-адреса или персональные данные слушателей при скачивании треков.',
    privacyP2Title: '2. Аккаунты артистов:',
    privacyP2Text: 'Электронная почта используется исключительно для авторизации артистов в личном кабинете.',
    privacyP3Title: '3. Технические данные:',
    privacyP3Text: 'Выбранный язык интерфейса хранится локально в вашем браузере, а просмотры страниц учитываются анонимно.',
    privacyP4Title: '4. Поддержка:',
    privacyP4Text: 'По любым вопросам работы аккаунта или релизов вы можете обратиться в поддержку Dropper.',
    termsBtn: 'Пользовательское соглашение',
    artistAccess: 'Вход для артистов',
    welcomeBack: 'С возвращением',
    createAccount: 'Создать аккаунт',
    signInDesc: 'Войдите, чтобы управлять релизами и смарт-линками.',
    signUpDesc: 'Зарегистрируйтесь для создания смарт-линков и гейтов.',
    emailLabel: 'Email',
    passwordLabel: 'Пароль',
    signIn: 'Войти',
    signUp: 'Зарегистрироваться',
    alreadyHaveAccount: 'Уже есть аккаунт? Войти',
    noAccountYet: 'Нет аккаунта? Зарегистрироваться',
    accountCreatedLogin: 'Аккаунт создан! Теперь вы можете войти.',
    accountCreatedSuccess: 'Аккаунт успешно создан!',
    forgotPasswordBtn: 'Забыл пароль?',
    resetPasswordTitle: 'Восстановление пароля',
    resetPasswordDesc: 'Укажите почту от вашего аккаунта — мы отправим ссылку для сброса пароля.',
    sendResetLinkBtn: 'Отправить ссылку',
    resetLinkSent: 'Письмо отправлено! Проверьте входящие сообщения (и папку «Спам»).',
    backToSignIn: '← Вернуться ко входу',
    setNewPasswordTitle: 'Новый пароль',
    setNewPasswordDesc: 'Придумайте новый пароль для входа в портал артиста Dropper.',
    newPasswordLabel: 'Новый пароль',
    confirmPasswordLabel: 'Повторите пароль',
    saveNewPasswordBtn: 'Сохранить пароль',
    savingPassword: 'Сохранение...',
    passwordUpdatedSuccess: 'Пароль обновлён! Переходим в кабинет...',
    errPasswordShort: 'Пароль должен содержать минимум 6 символов.',
    errPasswordsMismatch: 'Пароли не совпадают.',
    verifyingResetLink: 'Проверка ссылки восстановления... Если вы открыли страницу напрямую, запросите новую ссылку на экране входа.',
    signOut: 'Выйти',
    createSmartLink: 'Создать смарт-линк',
    editReleaseTitle: 'Редактировать релиз',
    replaceCoverLabel: 'Заменить обложку (необязательно)',
    keepCurrentCoverHint: 'Текущая обложка сохранится, если не выбирать новый файл.',
    cancelEditBtn: 'Отмена',
    saveChangesBtn: 'Сохранить изменения',
    editBtn: 'Изм.',
    newReleaseBadge: 'Новый релиз',
    trackTitleLabel: 'Название трека *',
    artistLabel: 'Артист *',
    coverArtworkLabel: 'Обложка (JPG, PNG, WEBP)',
    maxSizeBadge: 'Макс. 5 МБ',
    downloadUrlLabel: 'Ссылка на скачивание файла (Google Drive / Dropbox)',
    streamingPlatformsSection: 'Стриминговые площадки',
    spotifyUrlLabel: 'Ссылка Spotify',
    appleMusicUrlLabel: 'Ссылка Apple Music',
    soundcloudUrlLabel: 'Ссылка SoundCloud',
    socialChannelsSection: 'Соцсети (шаги для скачивания)',
    instagramUrlLabel: 'Ссылка Instagram',
    telegramUrlLabel: 'Ссылка Telegram',
    uploadingArtwork: 'Сохранение...',
    createSmartLinkBtn: '+ Создать смарт-линк',
    myReleases: 'Мои релизы',
    noReleasesYet: 'Релизов пока нет.',
    viewsText: 'просм.',
    openBtn: 'Открыть',
    deleteReleaseTitle: 'Удалить релиз',
    confirmDeleteRelease: 'Вы уверены, что хотите удалить этот релиз?',
    errLoadDb: 'Не удалось загрузить данные из базы.',
    errCreatingRelease: 'Ошибка при сохранении релиза',
    errArtworkLimit: 'Размер обложки превышает лимит 5 МБ.',
    verifyingMaster: 'Проверка прав доступа...',
    systemControl: 'УПРАВЛЕНИЕ СИСТЕМОЙ DROPPER',
    masterDashboard: 'Мастер-панель',
    masterSubtitle: 'Глобальная статистика и прямой доступ к файлам • Andrew Jester from Pool Team',
    backToPortal: '← В портал артиста',
    storageCapacity: 'Хранилище (обложки)',
    highUsage: 'Высокая загрузка',
    storageUsedText: 'Использовано {used} из 1 ГБ ({percent}%)',
    totalTraffic: 'Общий трафик',
    pageViews: 'Просмотры страниц',
    allPlatformReleasesKpi: 'Все релизы платформы',
    uploadedByAllUsers: 'Загружено всеми авторами',
    allPlatformReleasesTitle: 'Все релизы на платформе ({count})',
    directDownloadHint: 'Прямое скачивание в обход всех подписок',
    searchPlaceholder: 'Поиск по треку, артисту или ссылке...',
    colRelease: 'Релиз',
    colViews: 'Просмотры',
    colCreated: 'Дата',
    colActions: 'Действия админа',
    noReleasesFound: 'Релизы не найдены.',
    downloadFileBtn: 'Скачать файл ↘',
    noFileBadge: 'Нет файла',
    gateBtn: 'Гейт ↗',
    storageAlertTitle: 'Предупреждение о памяти',
    storageAlertDesc: 'Хранилище заполнено на {percent}% ({used} / 1 ГБ).',
    acknowledgeBtn: 'Понятно',
    supabaseCleanBtn: 'Очистить в Supabase ↗',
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
    privacyText: 'Guardamos solo tus preferencias de idioma en tu navegador y contamos visitas anónimas a las páginas.',
    privacyMore: 'Detalles',
    privacyAccept: 'Aceptar',
    privacyTitle: 'Política de Privacidad',
    privacyAcceptClose: 'Aceptar y Cerrar',
    privacyP1Title: '1. Privacidad de los oyentes:',
    privacyP1Text: 'Dropper no recopila ni almacena correos electrónicos ni datos personales de los oyentes que descargan música.',
    privacyP2Title: '2. Cuentas de artistas:',
    privacyP2Text: 'Los correos electrónicos se utilizan exclusivamente para el inicio de sesión de los artistas.',
    privacyP3Title: '3. Datos técnicos:',
    privacyP3Text: 'La selección de idioma se guarda localmente en tu navegador y las visitas se cuentan de forma anónima.',
    privacyP4Title: '4. Soporte:',
    privacyP4Text: 'Para cualquier consulta sobre tu cuenta o lanzamientos, contacta al Soporte de Dropper.',
    termsBtn: 'Términos de Uso',
    artistAccess: 'Acceso Artistas',
    welcomeBack: 'Bienvenido',
    createAccount: 'Crear Cuenta',
    signInDesc: 'Inicia sesión para gestionar tus lanzamientos y smart links.',
    signUpDesc: 'Regístrate para crear smart links y download gates.',
    emailLabel: 'Correo electrónico',
    passwordLabel: 'Contraseña',
    signIn: 'Iniciar Sesión',
    signUp: 'Registrarse',
    alreadyHaveAccount: '¿Ya tienes cuenta? Inicia sesión',
    noAccountYet: '¿No tienes cuenta? Regístrate',
    accountCreatedLogin: '¡Cuenta creada! Ya puedes iniciar sesión.',
    accountCreatedSuccess: '¡Cuenta creada con éxito!',
    forgotPasswordBtn: '¿Olvidaste tu contraseña?',
    resetPasswordTitle: 'Recuperar Contraseña',
    resetPasswordDesc: 'Ingresa el correo de tu cuenta y te enviaremos un enlace de recuperación.',
    sendResetLinkBtn: 'Enviar Enlace',
    resetLinkSent: '¡Enlace enviado! Revisa tu bandeja de entrada (y la carpeta de Spam).',
    backToSignIn: '← Volver a Iniciar Sesión',
    setNewPasswordTitle: 'Nueva Contraseña',
    setNewPasswordDesc: 'Ingresa una nueva contraseña para tu cuenta de artista.',
    newPasswordLabel: 'Nueva Contraseña',
    confirmPasswordLabel: 'Confirmar Contraseña',
    saveNewPasswordBtn: 'Actualizar Contraseña',
    savingPassword: 'Actualizando...',
    passwordUpdatedSuccess: '¡Contraseña actualizada! Redirigiendo al portal...',
    errPasswordShort: 'La contraseña debe tener al menos 6 caracteres.',
    errPasswordsMismatch: 'Las contraseñas no coinciden.',
    verifyingResetLink: 'Verificando enlace... Si abriste esta página directamente, solicita un nuevo enlace desde el inicio de sesión.',
    signOut: 'Salir',
    createSmartLink: 'Crear Smart Link',
    editReleaseTitle: 'Editar Lanzamiento',
    replaceCoverLabel: 'Cambiar Portada (Opcional)',
    keepCurrentCoverHint: 'Se mantendrá la portada actual si no eliges un archivo nuevo.',
    cancelEditBtn: 'Cancelar',
    saveChangesBtn: 'Guardar Cambios',
    editBtn: 'Editar',
    newReleaseBadge: 'Nuevo Lanzamiento',
    trackTitleLabel: 'Título del Track *',
    artistLabel: 'Artista *',
    coverArtworkLabel: 'Portada (JPG, PNG, WEBP)',
    maxSizeBadge: 'Máx. 5 MB',
    downloadUrlLabel: 'URL de Descarga (Google Drive / Dropbox)',
    streamingPlatformsSection: 'Plataformas de Streaming',
    spotifyUrlLabel: 'URL de Spotify',
    appleMusicUrlLabel: 'URL de Apple Music',
    soundcloudUrlLabel: 'URL de SoundCloud',
    socialChannelsSection: 'Redes Sociales (Pasos del Gate)',
    instagramUrlLabel: 'URL de Instagram',
    telegramUrlLabel: 'URL de Telegram',
    uploadingArtwork: 'Guardando...',
    createSmartLinkBtn: '+ Crear Smart Link',
    myReleases: 'Mis Lanzamientos',
    noReleasesYet: 'Aún no hay lanzamientos.',
    viewsText: 'vistas',
    openBtn: 'Abrir',
    deleteReleaseTitle: 'Eliminar lanzamiento',
    confirmDeleteRelease: '¿Estás seguro de que quieres eliminar este lanzamiento?',
    errLoadDb: 'Error al cargar datos de la base.',
    errCreatingRelease: 'Error al guardar el lanzamiento',
    errArtworkLimit: 'La portada supera el límite de 5 MB.',
    verifyingMaster: 'Verificando acceso maestro...',
    systemControl: 'CONTROL DEL SISTEMA DROPPER',
    masterDashboard: 'Panel Maestro',
    masterSubtitle: 'Métricas globales y acceso directo a archivos • Andrew Jester from Pool Team',
    backToPortal: '← Volver al Portal',
    storageCapacity: 'Capacidad de Almacenamiento',
    highUsage: 'Uso Alto',
    storageUsedText: '{used} de 1 GB usado ({percent}%)',
    totalTraffic: 'Tráfico Total',
    pageViews: 'Visitas',
    allPlatformReleasesKpi: 'Todos los Lanzamientos',
    uploadedByAllUsers: 'Subidos por todos los usuarios',
    allPlatformReleasesTitle: 'Todos los Lanzamientos ({count})',
    directDownloadHint: 'La descarga directa omite todos los pasos sociales',
    searchPlaceholder: 'Buscar track, artista o enlace...',
    colRelease: 'Lanzamiento',
    colViews: 'Visitas',
    colCreated: 'Creado',
    colActions: 'Acciones Admin',
    noReleasesFound: 'No se encontraron lanzamientos.',
    downloadFileBtn: 'Descargar Archivo ↘',
    noFileBadge: 'Sin archivo',
    gateBtn: 'Gate ↗',
    storageAlertTitle: 'Alerta de Almacenamiento',
    storageAlertDesc: 'Tu almacenamiento está al {percent}% ({used} / 1 GB).',
    acknowledgeBtn: 'Entendido',
    supabaseCleanBtn: 'Limpiar en Supabase ↗',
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
    stepOf: '第 {current} 步，共 {total}',
    supportArtist: '支持艺术家',
    completeStepToUnlock: '完成此步骤以解锁',
    gateTermsShort: '访问或下载此内容即表示您同意支持该艺术家。',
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
    privacyText: '我们仅在浏览器本地保存语言设置，并统计匿名的页面浏览量。',
    privacyMore: '详情',
    privacyAccept: '接受',
    privacyTitle: '隐私政策',
    privacyAcceptClose: '接受并关闭',
    privacyP1Title: '1. 听众隐私：',
    privacyP1Text: 'Dropper 在听众下载曲目时不收集也不存储任何电子邮件地址或个人数据。',
    privacyP2Title: '2. 艺术家账户：',
    privacyP2Text: '电子邮件地址仅用于艺术家登录和管理发行门户。',
    privacyP3Title: '3. 技术数据：',
    privacyP3Text: '界面语言偏好保存在您的浏览器本地，页面浏览量为匿名统计。',
    privacyP4Title: '4. 客户支持：',
    privacyP4Text: '如有任何关于账户或发行的疑问，请联系 Dropper 支持团队。',
    termsBtn: '用户使用条款',
    artistAccess: '艺术家登录',
    welcomeBack: '欢迎回来',
    createAccount: '创建账户',
    signInDesc: '登录以管理您的音乐发行和智能链接。',
    signUpDesc: '注册以创建智能链接和下载门户。',
    emailLabel: '电子邮箱',
    passwordLabel: '密码',
    signIn: '登录',
    signUp: '注册',
    alreadyHaveAccount: '已有账户？立即登录',
    noAccountYet: '还没有账户？立即注册',
    accountCreatedLogin: '账户已创建！现在可以登录了。',
    accountCreatedSuccess: '账户创建成功！',
    forgotPasswordBtn: '忘记密码？',
    resetPasswordTitle: '重置密码',
    resetPasswordDesc: '输入您的账户邮箱，我们将向您发送密码重置链接。',
    sendResetLinkBtn: '发送重置链接',
    resetLinkSent: '重置链接已发送！请检查您的收件箱（以及垃圾邮件文件夹）。',
    backToSignIn: '← 返回登录',
    setNewPasswordTitle: '设置新密码',
    setNewPasswordDesc: '请为您的 Dropper 艺术家账户输入新密码。',
    newPasswordLabel: '新密码',
    confirmPasswordLabel: '确认新密码',
    saveNewPasswordBtn: '更新密码',
    savingPassword: '正在更新...',
    passwordUpdatedSuccess: '密码已更新！正在跳转至门户...',
    errPasswordShort: '密码长度至少为 6 个字符。',
    errPasswordsMismatch: '两次输入的密码不一致。',
    verifyingResetLink: '正在验证重置链接... 如果您是直接打开此页面，请返回登录页面重新请求重置链接。',
    signOut: '退出登录',
    createSmartLink: '创建智能链接',
    editReleaseTitle: '编辑发行',
    replaceCoverLabel: '更换封面图片（可选）',
    keepCurrentCoverHint: '如果未选择新文件，将保留当前封面。',
    cancelEditBtn: '取消',
    saveChangesBtn: '保存更改',
    editBtn: '编辑',
    newReleaseBadge: '新发行',
    trackTitleLabel: '曲目名称 *',
    artistLabel: '艺术家 *',
    coverArtworkLabel: '封面图片 (JPG, PNG, WEBP)',
    maxSizeBadge: '最大 5 MB',
    downloadUrlLabel: '文件下载链接 (Google Drive / Dropbox)',
    streamingPlatformsSection: '流媒体平台',
    spotifyUrlLabel: 'Spotify 链接',
    appleMusicUrlLabel: 'Apple Music 链接',
    soundcloudUrlLabel: 'SoundCloud 链接',
    socialChannelsSection: '社交频道（解锁步骤）',
    instagramUrlLabel: 'Instagram 链接',
    telegramUrlLabel: 'Telegram 链接',
    uploadingArtwork: '正在保存...',
    createSmartLinkBtn: '+ 创建智能链接',
    myReleases: '我的发行',
    noReleasesYet: '暂无发行作品。',
    viewsText: '次浏览',
    openBtn: '打开',
    deleteReleaseTitle: '删除发行',
    confirmDeleteRelease: '确定要删除此发行吗？',
    errLoadDb: '从数据库加载数据失败。',
    errCreatingRelease: '保存发行时出错',
    errArtworkLimit: '封面文件超过 5 MB 限制。',
    verifyingMaster: '正在验证管理员权限...',
    systemControl: 'DROPPER 系统控制',
    masterDashboard: '主控面板',
    masterSubtitle: '全局数据与文件直接访问 • Andrew Jester from Pool Team',
    backToPortal: '← 返回门户',
    storageCapacity: '存储容量（封面库）',
    highUsage: '高使用率',
    storageUsedText: '已使用 {used} / 1 GB ({percent}%)',
    totalTraffic: '总流量',
    pageViews: '页面浏览量',
    allPlatformReleasesKpi: '全平台发行总数',
    uploadedByAllUsers: '所有用户上传',
    allPlatformReleasesTitle: '所有平台发行 ({count})',
    directDownloadHint: '直接下载可跳过所有社交关注步骤',
    searchPlaceholder: '搜索曲目、艺术家或链接...',
    colRelease: '发行作品',
    colViews: '浏览量',
    colCreated: '创建时间',
    colActions: '管理员操作',
    noReleasesFound: '未找到相关发行。',
    downloadFileBtn: '直接下载 ↘',
    noFileBadge: '无文件',
    gateBtn: '页面 ↗',
    storageAlertTitle: '存储空间警报',
    storageAlertDesc: '您的存储空间已达到 {percent}% ({used} / 1 GB)。',
    acknowledgeBtn: '知道了',
    supabaseCleanBtn: '前往 Supabase 清理 ↗',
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

const LANGUAGES: { code: Lang; short: string; native: string }[] = [
  { code: 'en', short: 'EN', native: 'English' },
  { code: 'ru', short: 'RU', native: 'Русский' },
  { code: 'es', short: 'ES', native: 'Español' },
  { code: 'zh', short: '中文', native: '中文' },
];

export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentLang = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  return (
    <div ref={dropdownRef} className="fixed top-4 right-4 z-40">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Select language"
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-zinc-950/60 hover:bg-zinc-900/90 border border-white/[0.08] hover:border-white/20 backdrop-blur-md text-[11px] font-medium text-zinc-400 hover:text-zinc-200 transition-all cursor-pointer"
      >
        <svg
          className="w-3.5 h-3.5 text-zinc-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
            d="M12 21a9 9 0 100-18 9 9 0 000 18zm0 0c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m-8.485 6h16.97m-16.97 6h16.97"
          />
        </svg>
        <span>{currentLang.short}</span>
        <span className="text-[9px] text-zinc-500">{open ? '▴' : '▾'}</span>
      </button>

      {open && (
        <div className="absolute right-0 mt-1.5 w-36 bg-zinc-900/95 border border-white/15 backdrop-blur-xl rounded-xl p-1 shadow-[0_16px_40px_rgba(0,0,0,0.85)]">
          {LANGUAGES.map((item) => {
            const active = lang === item.code;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => {
                  setLang(item.code);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-black font-bold'
                    : 'text-zinc-300 hover:bg-white/[0.08] hover:text-white'
                }`}
              >
                <span>{item.native}</span>
                {active && <span className="text-[10px]">✓</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function TermsLinkButton() {
  const { t } = useLanguage();

  return (
    <a
      href="/terms"
      target="_blank"
      rel="noopener noreferrer"
      className="text-[11px] font-medium tracking-wider text-zinc-500 hover:text-zinc-300 transition-colors"
    >
      {t('termsBtn')}
    </a>
  );
}