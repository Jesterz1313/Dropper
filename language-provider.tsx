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
    termsTitle: 'Terms and Conditions of Use',
    termsUpdated: 'Last updated: December 2026 • Dropper Platform (Pool Team)',
    termsS1Title: '1. Acceptance of Terms',
    termsS1Text: 'By accessing, browsing, registering an account, creating smart links, or downloading content through the Dropper platform ("Service"), you acknowledge that you have read, understood, and agree to be legally bound by these Terms and Conditions of Use. If you do not agree with any part of these Terms, you must immediately discontinue use of the Service.',
    termsS2Title: '2. Description of the Service',
    termsS2Text: 'Dropper is an online promotional tool that enables music creators, producers, DJs, and record labels ("Artists") to generate Smart Links and promotional Download Gates. Dropper acts solely as a technical intermediary providing landing pages that link to third-party streaming platforms, social media channels, and external file-hosting services.',
    termsS3Title: '3. Artist Accounts & Security',
    termsS3Text: 'To create releases, Artists must register using a valid email address and password. You are strictly responsible for maintaining the confidentiality of your login credentials and for all activities occurring under your account. You agree to notify Dropper Support immediately of any unauthorized use of your account.',
    termsS4Title: '4. Intellectual Property & Copyright Responsibility',
    termsS4Text: 'Artists retain ownership of their original works. By publishing a release on Dropper, the Artist represents and warrants that they own or control 100% of the necessary copyrights, master rights, publishing rights, and third-party clearances (including samples, vocals, and remix permissions) for all uploaded cover artwork and linked audio files. Dropper does not verify copyright ownership and assumes no liability for copyright infringement committed by users.',
    termsS5Title: '5. Copyright Complaints & Content Removal',
    termsS5Text: 'Dropper respects the intellectual property rights of others. If you are a copyright owner or authorized agent and believe that any release page on Dropper infringes your copyright, please contact us via Support (@Andrew_Jester or niknesvet@gmail.com) with the release URL and proof of ownership. Upon receiving a valid notice, we will promptly remove or disable access to the infringing page.',
    termsS6Title: '6. Prohibited Content & Conduct',
    termsS6Text: 'You agree not to use Dropper to host, link, or distribute: (a) unlawful, defamatory, harassing, or abusive material; (b) malware, viruses, phishing pages, or deceptive redirects; (c) spam, automated bot traffic, or artificial manipulation of views; or (d) unauthorized leaks of unreleased commercial music. Administration reserves the right to suspend accounts and delete any release at its sole discretion without prior notice.',
    termsS7Title: '7. Third-Party Links & External Platforms',
    termsS7Text: 'Dropper integrates links to external services (such as Spotify, Apple Music, SoundCloud, Instagram, Telegram, Google Drive, and Dropbox). Dropper does not host audio files on its own servers and has no control over the availability, security, privacy policies, or terms of third-party websites. Accessing external links and downloading files is done entirely at your own risk.',
    termsS8Title: '8. Disclaimer of Warranties & Limitation of Liability',
    termsS8Text: 'THE SERVICE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED. TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, DROPPER AND POOL TEAM SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, LOSS OF DATA, LOSS OF PROFITS, OR CLAIMS ARISING FROM USER-GENERATED CONTENT OR THIRD-PARTY DOWNLOADS.',
    termsS9Title: '9. Modifications & Contact Information',
    termsS9Text: 'We reserve the right to update or modify these Terms at any time. Continued use of Dropper after changes constitutes acceptance of the revised Terms. For legal inquiries, copyright notices, or support, contact Andrew Jester (Pool Team) at niknesvet@gmail.com or Telegram @Andrew_Jester.',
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
    signOut: 'Sign Out',
    createSmartLink: 'Create Smart Link',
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
    uploadingArtwork: 'Uploading Artwork...',
    createSmartLinkBtn: '+ Create Smart Link',
    myReleases: 'My Releases',
    noReleasesYet: 'No releases created yet.',
    viewsText: 'views',
    openBtn: 'Open',
    deleteReleaseTitle: 'Delete release',
    confirmDeleteRelease: 'Are you sure you want to delete this release?',
    errLoadDb: 'Failed to load data from database.',
    errCreatingRelease: 'Error creating release',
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
    termsTitle: 'Пользовательское соглашение',
    termsUpdated: 'Последнее обновление: декабрь 2026 • Платформа Dropper (Pool Team)',
    termsS1Title: '1. Принятие условий',
    termsS1Text: 'Получая доступ к сайту, регистрируя аккаунт, создавая смарт-линки или скачивая материалы через платформу Dropper («Сервис»), вы подтверждаете, что ознакомились с настоящим Пользовательским соглашением, понимаете его и обязуетесь его соблюдать. Если вы не согласны с какими-либо положениями, немедленно прекратите использование Сервиса.',
    termsS2Title: '2. Описание Сервиса',
    termsS2Text: 'Dropper представляет собой онлайн-инструмент продвижения, позволяющий музыкантам, продюсерам, диджеям и лейблам («Артистам») создавать единые музыкальные ссылки (Smart Links) и промо-страницы для скачивания (Download Gates). Сервис выступает исключительно техническим посредником, объединяющим ссылки на стриминговые площадки, социальные сети и внешние файлообменники.',
    termsS3Title: '3. Аккаунты артистов и безопасность',
    termsS3Text: 'Для публикации релизов Артист проходит регистрацию с указанием действующего email и пароля. Вы несёте полную ответственность за сохранность своих учётных данных и за все действия, совершённые под вашим аккаунтом. При подозрении на несанкционированный доступ вы обязаны незамедлительно уведомить службу поддержки Dropper.',
    termsS4Title: '4. Интеллектуальная собственность и авторские права',
    termsS4Text: 'Все права на оригинальные произведения сохраняются за их авторами. Размещая релиз на Dropper, Артист гарантирует, что обладает 100% необходимых авторских и смежных прав, прав на фонограмму и разрешений от третьих лиц (включая очистку сэмплов, вокальных партий и прав на ремиксы) в отношении загружаемых обложек и прикрепляемых аудиофайлов. Администрация Dropper не проверяет правовой статус контента и не несёт ответственности за нарушения авторских прав, допущенные пользователями.',
    termsS5Title: '5. Жалобы правообладателей и удаление контента',
    termsS5Text: 'Dropper уважает интеллектуальную собственность правообладателей. Если вы являетесь правообладателем или его официальным представителем и считаете, что страница релиза на Dropper нарушает ваши права, направьте обращение в поддержку (@Andrew_Jester или niknesvet@gmail.com) с указанием прямой ссылки на страницу и подтверждением прав. После проверки обращения доступ к спорной странице будет оперативно заблокирован.',
    termsS6Title: '6. Запрещённый контент и правила поведения',
    termsS6Text: 'При использовании Сервиса строго запрещается размещать или распространять: (а) материалы, нарушающие действующее законодательство, содержащие клевету или оскорбления; (б) вредоносное ПО, вирусы, фишинговые ссылки и скрытые редиректы; (в) спам и искусственную накрутку просмотров; (г) нелегальные сливы неизданных коммерческих релизов. Администрация вправе удалить любой релиз или заблокировать аккаунт при нарушении правил без предварительного уведомления.',
    termsS7Title: '7. Сторонние ссылки и внешние площадки',
    termsS7Text: 'Страницы Dropper содержат ссылки на внешние ресурсы (Spotify, Apple Music, SoundCloud, Instagram, Telegram, Google Drive, Dropbox и др.). Сервис не хранит аудиофайлы на собственных серверах и не контролирует доступность, безопасность или политику конфиденциальности сторонних сайтов. Переход по внешним ссылкам и скачивание файлов осуществляются пользователем на свой собственный риск.',
    termsS8Title: '8. Отказ от гарантий и ограничение ответственности',
    termsS8Text: 'СЕРВИС ПРЕДОСТАВЛЯЕТСЯ НА УСЛОВИЯХ «КАК ЕСТЬ» (AS IS) И «ПО МЕРЕ ДОСТУПНОСТИ» БЕЗ КАКИХ-ЛИБО ПРЯМЫХ ИЛИ КОСВЕННЫХ ГАРАНТИЙ. В МАКСИМАЛЬНОЙ СТЕПЕНИ, ДОПУСТИМОЙ ЗАКОНОМ, DROPPER И POOL TEAM НЕ НЕСУТ ОТВЕТСТВЕННОСТИ ЗА ЛЮБЫЕ ПРЯМЫЕ ИЛИ КОСВЕННЫЕ УБЫТКИ, УПУЩЕННУЮ ВЫГОДУ, ПОТЕРЮ ДАННЫХ ИЛИ ПРЕТЕНЗИИ, СВЯЗАННЫЕ С КОНТЕНТОМ ПОЛЬЗОВАТЕЛЕЙ ИЛИ СКАЧИВАНИЕМ ФАЙЛОВ СО СТОРОННИХ РЕСУРСОВ.',
    termsS9Title: '9. Изменение условий и контакты',
    termsS9Text: 'Администрация оставляет за собой право обновлять настоящее Соглашение в любое время. Продолжение использования Сервиса после публикации изменений означает ваше согласие с новой редакцией. По юридическим вопросам, жалобам правообладателей и вопросам поддержки обращайтесь к Andrew Jester (Pool Team): niknesvet@gmail.com или Telegram @Andrew_Jester.',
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
    signOut: 'Выйти',
    createSmartLink: 'Создать смарт-линк',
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
    uploadingArtwork: 'Загрузка обложки...',
    createSmartLinkBtn: '+ Создать смарт-линк',
    myReleases: 'Мои релизы',
    noReleasesYet: 'Релизов пока нет.',
    viewsText: 'просм.',
    openBtn: 'Открыть',
    deleteReleaseTitle: 'Удалить релиз',
    confirmDeleteRelease: 'Вы уверены, что хотите удалить этот релиз?',
    errLoadDb: 'Не удалось загрузить данные из базы.',
    errCreatingRelease: 'Ошибка при создании релиза',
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
    termsTitle: 'Términos y Condiciones de Uso',
    termsUpdated: 'Última actualización: Diciembre 2026 • Plataforma Dropper (Pool Team)',
    termsS1Title: '1. Aceptación de los Términos',
    termsS1Text: 'Al acceder, navegar, registrar una cuenta, crear smart links o descargar contenido a través de Dropper ("Servicio"), reconoces que has leído, comprendido y aceptas estar legalmente sujeto a estos Términos y Condiciones de Uso.',
    termsS2Title: '2. Descripción del Servicio',
    termsS2Text: 'Dropper es una herramienta promocional en línea que permite a artistas, productores, DJs y sellos discográficos ("Artistas") generar Smart Links y páginas de descarga promocional (Download Gates). Dropper actúa únicamente como intermediario técnico que enlaza plataformas de streaming y almacenamiento externo.',
    termsS3Title: '3. Cuentas de Artistas y Seguridad',
    termsS3Text: 'Para publicar lanzamientos, los Artistas deben registrarse con un correo electrónico válido. Eres responsable de mantener la confidencialidad de tus credenciales y de toda actividad realizada bajo tu cuenta.',
    termsS4Title: '4. Propiedad Intelectual y Derechos de Autor',
    termsS4Text: 'Los Artistas conservan la titularidad de sus obras originales. Al publicar un lanzamiento en Dropper, el Artista garantiza que posee el 100% de los derechos de autor, derechos fonográficos y licencias necesarias (incluidos samples, voces y permisos de remix) para las portadas y archivos de audio enlazados.',
    termsS5Title: '5. Reclamaciones de Copyright y Retirada',
    termsS5Text: 'Dropper respeta los derechos de propiedad intelectual. Si eres titular de derechos y consideras que una página infringe tu copyright, contáctanos vía Soporte (@Andrew_Jester o niknesvet@gmail.com) con la URL y prueba de titularidad para proceder a su retirada inmediata.',
    termsS6Title: '6. Contenido y Conducta Prohibidos',
    termsS6Text: 'Queda estrictamente prohibido utilizar Dropper para distribuir contenido ilegal, malware, phishing, spam, manipulación artificial de visitas o filtraciones no autorizadas de música comercial. La administración podrá eliminar lanzamientos o suspender cuentas sin previo aviso.',
    termsS7Title: '7. Enlaces de Terceros',
    termsS7Text: 'Dropper enlaza servicios externos (Spotify, Apple Music, SoundCloud, Instagram, Telegram, Google Drive, Dropbox). Dropper no aloja archivos de audio en sus servidores y no se responsabiliza por la disponibilidad o seguridad de sitios externos.',
    termsS8Title: '8. Exención de Garantías y Limitación de Responsabilidad',
    termsS8Text: 'EL SERVICIO SE PROPORCIONA "TAL CUAL" Y "SEGÚN DISPONIBILIDAD" SIN GARANTÍAS DE NINGÚN TIPO. EN LA MÁXIMA MEDIDA PERMITIDA POR LA LEY, DROPPER Y POOL TEAM NO SERÁN RESPONSABLES POR DAÑOS INDIRECTOS, PÉRDIDA DE DATOS O RECLAMACIONES DERIVADAS DEL CONTENIDO DE USUARIOS.',
    termsS9Title: '9. Modificaciones y Contacto',
    termsS9Text: 'Nos reservamos el derecho de actualizar estos Términos en cualquier momento. Para consultas legales o soporte, contacta a Andrew Jester (Pool Team) en niknesvet@gmail.com o Telegram @Andrew_Jester.',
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
    signOut: 'Salir',
    createSmartLink: 'Crear Smart Link',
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
    uploadingArtwork: 'Subiendo portada...',
    createSmartLinkBtn: '+ Crear Smart Link',
    myReleases: 'Mis Lanzamientos',
    noReleasesYet: 'Aún no hay lanzamientos.',
    viewsText: 'vistas',
    openBtn: 'Abrir',
    deleteReleaseTitle: 'Eliminar lanzamiento',
    confirmDeleteRelease: '¿Estás seguro de que quieres eliminar este lanzamiento?',
    errLoadDb: 'Error al cargar datos de la base.',
    errCreatingRelease: 'Error al crear el lanzamiento',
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
    stepOf: '第 {current} 步，共 {total} 步',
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
    termsTitle: '用户使用条款与条件',
    termsUpdated: '最后更新：2026年12月 • Dropper 平台 (Pool Team)',
    termsS1Title: '1. 条款的接受',
    termsS1Text: '通过访问、浏览、注册账户、创建智能链接或通过 Dropper 平台（“服务”）下载内容，即表示您已阅读、理解并同意受本使用条款和条件的法律约束。如果您不同意本条款的任何部分，请立即停止使用本服务。',
    termsS2Title: '2. 服务说明',
    termsS2Text: 'Dropper 是一款在线推广工具，使音乐创作者、制作人、DJ 和唱片公司（“艺术家”）能够生成智能链接（Smart Links）和推广下载页面（Download Gates）。Dropper 仅作为技术中介，提供指向第三方流媒体平台、社交频道和外部文件托管服务的着陆页。',
    termsS3Title: '3. 艺术家账户与安全',
    termsS3Text: '要发布作品，艺术家必须使用有效的电子邮件地址和密码注册。您对维护登录凭据的机密性以及您账户下发生的所有活动负全部责任。',
    termsS4Title: '4. 知识产权与版权责任',
    termsS4Text: '艺术家保留其原创作品的所有权。在 Dropper 上发布作品即表示艺术家声明并保证其拥有或控制所上传封面和链接音频文件的 100% 必要版权、母带权及第三方授权（包括采样、人声和混音许可）。Dropper 不核实版权归属，也不对用户的版权侵权行为承担任何责任。',
    termsS5Title: '5. 版权投诉与内容移除',
    termsS5Text: 'Dropper 尊重他人的知识产权。如果您是版权所有者或授权代理人，认为 Dropper 上的任何发行页面侵犯了您的版权，请通过客服支持（@Andrew_Jester 或 niknesvet@gmail.com）联系我们并提供链接及权属证明，我们将及时移除相关页面。',
    termsS6Title: '6. 禁止的内容与行为',
    termsS6Text: '严禁利用 Dropper 传播非法、诽谤性内容、恶意软件、钓鱼链接、垃圾信息、虚假刷量或未经授权泄露的商业音乐。管理员有权在不事先通知的情况下删除违规内容或封禁账户。',
    termsS7Title: '7. 第三方链接与外部平台',
    termsS7Text: 'Dropper 集成了指向外部服务（如 Spotify、Apple Music、SoundCloud、Instagram、Telegram、Google Drive 和 Dropbox）的链接。Dropper 不在自有服务器上托管音频文件，也不对第三方网站的可用性或安全性负责。',
    termsS8Title: '8. 免责声明与责任限制',
    termsS8Text: '本服务按“现状”和“可用”基础提供，不附带任何明示或暗示的保证。在适用法律允许的最大范围内，DROPPER 和 POOL TEAM 不对因用户生成内容或第三方下载引起的任何间接、附带或惩罚性损害承担责任。',
    termsS9Title: '9. 条款修改与联系方式',
    termsS9Text: '我们保留随时更新或修改本条款的权利。修改后继续使用 Dropper 即表示接受修订后的条款。如有法律咨询或支持需求，请联系 Andrew Jester (Pool Team)：niknesvet@gmail.com 或 Telegram @Andrew_Jester。',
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
    signOut: '退出登录',
    createSmartLink: '创建智能链接',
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
    uploadingArtwork: '正在上传封面...',
    createSmartLinkBtn: '+ 创建智能链接',
    myReleases: '我的发行',
    noReleasesYet: '暂无发行作品。',
    viewsText: '次浏览',
    openBtn: '打开',
    deleteReleaseTitle: '删除发行',
    confirmDeleteRelease: '确定要删除此发行吗？',
    errLoadDb: '从数据库加载数据失败。',
    errCreatingRelease: '创建发行时出错',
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
  const [open, setOpen] = useState(false);

  const sections = [
    { title: t('termsS1Title'), text: t('termsS1Text') },
    { title: t('termsS2Title'), text: t('termsS2Text') },
    { title: t('termsS3Title'), text: t('termsS3Text') },
    { title: t('termsS4Title'), text: t('termsS4Text') },
    { title: t('termsS5Title'), text: t('termsS5Text') },
    { title: t('termsS6Title'), text: t('termsS6Text') },
    { title: t('termsS7Title'), text: t('termsS7Text') },
    { title: t('termsS8Title'), text: t('termsS8Text') },
    { title: t('termsS9Title'), text: t('termsS9Text') },
  ];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-[11px] font-medium tracking-wider text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
      >
        {t('termsBtn')}
      </button>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md text-left"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-zinc-900 border border-white/15 rounded-[28px] p-6 md:p-8 max-w-2xl w-full max-h-[85vh] flex flex-col shadow-[0_24px_90px_rgba(0,0,0,0.95)] text-zinc-200"
          >
            <div className="flex items-start justify-between gap-4 pb-4 mb-4 border-b border-white/10">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  {t('termsTitle')}
                </h2>
                <p className="text-[11px] text-zinc-500 mt-1">{t('termsUpdated')}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-8 h-8 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer shrink-0"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs leading-relaxed overflow-y-auto pr-2 text-zinc-400">
              {sections.map((sec, idx) => (
                <div key={idx} className="space-y-1">
                  <h3 className="text-zinc-100 font-bold text-[13px]">{sec.title}</h3>
                  <p>{sec.text}</p>
                </div>
              ))}
            </div>

            <div className="pt-4 mt-4 flex justify-end border-t border-white/10">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-xs bg-white text-black hover:bg-zinc-200 font-bold px-5 py-2.5 rounded-xl transition-all cursor-pointer"
              >
                {t('close')}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}