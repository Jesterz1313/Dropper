'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage, Lang } from '../../language-provider';

interface TermsSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

interface TermsDocument {
  badge: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  effectiveDate: string;
  tocTitle: string;
  sections: TermsSection[];
  contactBoxTitle: string;
  contactBoxDesc: string;
  backHome: string;
}

const TERMS_CONTENT: Record<Lang, TermsDocument> = {
  en: {
    badge: 'LEGAL AGREEMENT',
    title: 'Terms and Conditions of Use',
    subtitle: 'Dropper Music Promotion, Smart Links & Social Download Gates Platform',
    lastUpdated: 'Last Updated: December 2, 2026',
    effectiveDate: 'Effective Date: December 2, 2026',
    tocTitle: 'Table of Contents',
    backHome: '← Back to Dropper',
    contactBoxTitle: 'Legal & Copyright Inquiries',
    contactBoxDesc:
      'For DMCA/copyright takedown notices, legal questions, or account appeals, contact the Dropper Administration (Pool Team):',
    sections: [
      {
        id: 'acceptance',
        title: '1. Acceptance of Terms & Scope',
        paragraphs: [
          'Welcome to Dropper ("Dropper", "Platform", "we", "us", or "our"), operated by Pool Team. These Terms and Conditions of Use ("Terms") govern your access to and use of the Dropper website, artist dashboard, smart links, social download gates, and all related tools (collectively, the "Service").',
          'By accessing any release page, clicking external streaming or social links, registering an Artist Account, or publishing a Smart Link / Download Gate, you acknowledge that you have read, understood, and agree to be legally bound by these Terms. If you do not agree with any provision herein, you must immediately cease using the Service.',
        ],
      },
      {
        id: 'service-nature',
        title: '2. Nature of the Service & Technical Intermediary Status',
        paragraphs: [
          'Dropper is an automated promotional landing-page generator designed for independent musicians, producers, DJs, and record labels ("Artists") to share music releases and grow their social audience.',
          'Dropper acts strictly as a technical intermediary (information service provider):',
        ],
        bullets: [
          'Dropper does NOT host, store, transcode, or stream audio files on its own servers. All downloadable tracks are hosted on external third-party cloud storage services (such as Google Drive, Dropbox, or artist-owned servers) linked directly by the Artist.',
          'Dropper does NOT process payments, sell music, or act as a digital distributor to DSPs.',
          'Dropper provides an optional multi-step promotional interface ("Download Gate") allowing listeners ("Fans") to support Artists via social platforms (such as Spotify, SoundCloud, Instagram, or Telegram) before accessing the Artist’s external download link.',
        ],
      },
      {
        id: 'privacy-no-fan-data',
        title: '3. Listener Privacy & Zero Fan Data Collection',
        paragraphs: [
          'Unlike traditional marketing gates, Dropper is engineered with a strict privacy-first architecture for listeners:',
        ],
        bullets: [
          'Dropper does NOT request, collect, store, or monetize email addresses, phone numbers, real names, or personal data from listeners who visit release pages or unlock downloads.',
          'Social action steps redirect users directly to official third-party platforms in a new browser window; Dropper does not request OAuth write permissions to listener social accounts.',
          'Only anonymous aggregate page-view counters and local browser interface preferences (such as selected UI language) are utilized.',
        ],
      },
      {
        id: 'artist-accounts',
        title: '4. Artist Accounts & Security Responsibilities',
        paragraphs: [
          'To create and manage Smart Links, Artists must register an account using a valid email address and secure password. Artist email addresses are used solely for authentication, account recovery, and administrative communication.',
          'You represent that you are at least 16 years of age (or the age of digital consent in your jurisdiction) and possess the legal capacity to enter into these Terms. You are solely responsible for safeguarding your login credentials and for all releases, links, and artwork published through your account.',
        ],
      },
      {
        id: 'copyright-ip',
        title: '5. Intellectual Property, Samples & Remix Clearances',
        paragraphs: [
          'Artists retain 100% of the ownership and intellectual property rights to their original musical compositions, master recordings, and cover artwork.',
          'However, by creating a release page on Dropper, you expressly represent, warrant, and covenant that:',
        ],
        bullets: [
          'You own or control all necessary master rights, publishing rights, synchronization rights, and distribution permissions for the linked audio file and uploaded cover artwork.',
          'If your release is a remix, bootleg, edit, mashup, or contains third-party vocal stems or samples, you have obtained all required written clearances and licenses from the original copyright holders.',
          'Your release metadata (title, artist name, artwork) does not infringe upon any registered trademark, right of publicity, or moral rights of any third party.',
          'You grant Dropper a non-exclusive, worldwide, royalty-free technical license to display your uploaded cover artwork and release metadata solely for the purpose of operating and displaying your Smart Link page.',
        ],
      },
      {
        id: 'dmca-takedowns',
        title: '6. Copyright Infringement Claims & Takedown Procedure',
        paragraphs: [
          'Dropper respects the intellectual property rights of artists, labels, and publishers worldwide and enforces a strict zero-tolerance policy toward copyright infringement.',
          'If you are a copyright owner or an authorized representative and believe that a release page on Dropper links to unauthorized material or infringes your rights, please submit a written takedown request to niknesvet@gmail.com or via Telegram @Andrew_Jester containing:',
        ],
        bullets: [
          'The exact Dropper URL(s) of the allegedly infringing release page(s);',
          'Identification of the copyrighted work claimed to have been infringed;',
          'Reasonable proof of copyright ownership or authority to act on behalf of the owner;',
          'Your contact information for follow-up communication.',
        ],
      },
      {
        id: 'prohibited-conduct',
        title: '7. Prohibited Content & Acceptable Use Policy',
        paragraphs: [
          'You agree not to misuse the Dropper platform. Strictly prohibited activities include:',
        ],
        bullets: [
          'Linking to viruses, trojans, malware, spyware, password-protected malicious archives, or phishing websites;',
          'Distributing pirated commercial software, cracked VST plugins, stolen sample packs, or leaked unreleased commercial music;',
          'Publishing hate speech, defamatory content, extremist propaganda, pornography, or content promoting violence or illegal acts;',
          'Using automated bots, scripts, or traffic-exchange farms to artificially inflate page view metrics or overload infrastructure;',
          'Attempting to reverse-engineer, scrape, bypass authentication, or exploit vulnerabilities in Dropper’s codebase or database.',
        ],
      },
      {
        id: 'third-party',
        title: '8. Third-Party Platforms & External Downloads',
        paragraphs: [
          'Dropper pages contain outbound hyperlinks to third-party services including Spotify, Apple Music, SoundCloud, Instagram, Telegram, Google Drive, Dropbox, and other external domains.',
          'We do not audit, endorse, or control the content, availability, virus safety, or privacy practices of external file-hosting links provided by Artists. Listeners download external files entirely at their own discretion and risk.',
        ],
      },
      {
        id: 'termination',
        title: '9. Suspension & Termination of Access',
        paragraphs: [
          'Dropper Administration reserves the right, at its sole discretion and without prior notice or liability, to remove any release page, delete uploaded artwork, or permanently suspend any Artist Account that violates these Terms, triggers repeated copyright complaints, or poses a security or legal risk to the Platform.',
        ],
      },
      {
        id: 'disclaimer-liability',
        title: '10. Disclaimer of Warranties & Limitation of Liability',
        paragraphs: [
          'THE SERVICE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, NON-INFRINGEMENT, OR UNINTERRUPTED AVAILABILITY.',
          'TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW, DROPPER, POOL TEAM, AND ITS ADMINISTRATORS SHALL NOT BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR EXEMPLARY DAMAGES, INCLUDING LOSS OF PROFITS, DATA, GOODWILL, OR CLAIMS ARISING FROM ARTIST-LINKED FILES OR THIRD-PARTY DOWNLOADS.',
        ],
      },
      {
        id: 'changes',
        title: '11. Amendments to These Terms',
        paragraphs: [
          'We reserve the right to revise, update, or replace any part of these Terms at any time by posting the updated document on this page with a revised "Last Updated" date. Continued use of Dropper following the posting of changes constitutes binding acceptance of the revised Terms.',
        ],
      },
    ],
  },
  ru: {
    badge: 'ЮРИДИЧЕСКОЕ СОГЛАШЕНИЕ',
    title: 'Пользовательское соглашение (Terms of Use)',
    subtitle: 'Платформа музыкального продвижения, смарт-линков и социальных гейтов Dropper',
    lastUpdated: 'Последнее обновление: 2 декабря 2026 г.',
    effectiveDate: 'Дата вступления в силу: 2 декабря 2026 г.',
    tocTitle: 'Содержание документа',
    backHome: '← На главную Dropper',
    contactBoxTitle: 'Юридические вопросы и жалобы правообладателей',
    contactBoxDesc:
      'Для направления уведомлений о нарушении авторских прав (DMCA), юридических запросов и обращений по блокировкам свяжитесь с администрацией Dropper (Pool Team):',
    sections: [
      {
        id: 'acceptance',
        title: '1. Принятие условий и сфера действия',
        paragraphs: [
          'Добро пожаловать на платформу Dropper («Dropper», «Платформа», «Сервис»), администрируемую командой Pool Team. Настоящее Пользовательское соглашение («Соглашение») регулирует порядок доступа и использования веб-сайта Dropper, личного кабинета артиста, смарт-линков, социальных download-гейтов и всех сопутствующих инструментов.',
          'Открывая любую страницу релиза, переходя по внешним ссылкам, регистрируя аккаунт артиста или создавая смарт-линк, вы подтверждаете, что полностью прочитали, поняли и безоговорочно принимаете условия настоящего Соглашения. Если вы не согласны с каким-либо пунктом, вы обязаны немедленно прекратить использование Сервиса.',
        ],
      },
      {
        id: 'service-nature',
        title: '2. Характер Сервиса и статус информационного посредника',
        paragraphs: [
          'Dropper представляет собой автоматизированный онлайн-инструмент для создания промо-страниц, предназначенный для независимых музыкантов, продюсеров, диджеев и музыкальных лейблов («Артистов»).',
          'Платформа выступает исключительно в роли технического информационного посредника:',
        ],
        bullets: [
          'Dropper НЕ хранит, не размещает на своих серверах, не транскодирует и не раздаёт аудиофайлы. Все скачиваемые треки размещаются самими Артистами на сторонних облачных хранилищах (Google Drive, Dropbox и аналогичных сервисах).',
          'Dropper НЕ осуществляет приём платежей, продажу музыки и цифровую дистрибуцию на стриминговые площадки.',
          'Платформа предоставляет пошаговый промо-интерфейс («Download Gate»), позволяющий слушателям поддержать Артиста подпиской в социальных сетях (Spotify, SoundCloud, Instagram, Telegram) перед переходом к внешней ссылке на скачивание, указанной Артистом.',
        ],
      },
      {
        id: 'privacy-no-fan-data',
        title: '3. Конфиденциальность слушателей и отказ от сбора персональных данных',
        paragraphs: [
          'В отличие от классических маркетинговых гейтов, архитектура Dropper построена по принципу полного отсутствия сбора персональных данных слушателей:',
        ],
        bullets: [
          'Dropper НЕ запрашивает, НЕ собирает, НЕ хранит и НЕ передаёт третьим лицам адреса электронной почты, номера телефонов, имена или иные персональные данные слушателей, открывающих релизы или скачивающих треки.',
          'Шаги поддержки в соцсетях открывают официальные страницы Артиста в новой вкладке браузера; Сервис не запрашивает доступ к управлению аккаунтами слушателей.',
          'На страницах релизов используется исключительно обезличенный счётчик просмотров и локальное хранилище браузера (localStorage) для сохранения выбранного языка интерфейса.',
        ],
      },
      {
        id: 'artist-accounts',
        title: '4. Аккаунты артистов и безопасность',
        paragraphs: [
          'Для создания и управления смарт-линками Артист регистрирует учётную запись с указанием действующего адреса электронной почты и пароля. Email Артиста используется исключительно для авторизации в личном кабинете, восстановления доступа и связи по вопросам работы аккаунта.',
          'Регистрируясь на Платформе, вы подтверждаете достижение возраста 16 лет (или возраста дееспособности согласно законодательству вашей страны) и несёте полную ответственность за сохранность своего пароля, а также за все релизы, обложки и ссылки, опубликованные через ваш аккаунт.',
        ],
      },
      {
        id: 'copyright-ip',
        title: '5. Интеллектуальная собственность, сэмплы и права на ремиксы',
        paragraphs: [
          'Артисты сохраняют 100% авторских и смежных прав на свои оригинальные музыкальные произведения, фонограммы и графические материалы.',
          'Публикуя страницу релиза на Dropper, Артист официально заявляет и гарантирует, что:',
        ],
        bullets: [
          'Он обладает всеми необходимыми исключительными правами или лицензиями на фонограмму, музыкальное произведение и загружаемую обложку.',
          'Если релиз является ремиксом, бутлегом, эдитом, мэшапом либо содержит сторонние вокальные партии или сэмплы, Артист предварительно получил все необходимые письменные разрешения от правообладателей оригинальных произведений.',
          'Название релиза, псевдоним артиста и обложка не нарушают права на товарные знаки, коммерческие обозначения и личные неимущественные права третьих лиц.',
          'Артист предоставляет Dropper простую (неисключительную), безвозмездную техническую лицензию на отображение загруженной обложки и метаданных исключительно в целях функционирования созданной страницы релиза.',
        ],
      },
      {
        id: 'dmca-takedowns',
        title: '6. Жалобы правообладателей и порядок удаления контента',
        paragraphs: [
          'Администрация Dropper уважает интеллектуальную собственность музыкантов, лейблов и издательств по всему миру и придерживается политики нулевой терпимости к нарушению авторских прав.',
          'Если вы являетесь правообладателем или его уполномоченным представителем и считаете, что страница релиза на Dropper нарушает ваши права или ведёт на нелегальную копию произведения, направьте обращение на niknesvet@gmail.com или в Telegram @Andrew_Jester с указанием:',
        ],
        bullets: [
          'Прямой ссылки (URL) на спорную страницу релиза на Dropper;',
          'Описания объекта авторского или смежного права, которое было нарушено;',
          'Документального подтверждения ваших прав либо полномочий действовать от имени правообладателя;',
          'Контактных данных для обратной связи.',
        ],
      },
      {
        id: 'prohibited-conduct',
        title: '7. Запрещённый контент и правила использования',
        paragraphs: [
          'При работе с Платформой строго запрещается:',
        ],
        bullets: [
          'Размещать ссылки на вирусы, трояны, вредоносное ПО, шпионские программы, запароленные вредоносные архивы или фишинговые сайты;',
          'Распространять пиратское программное обеспечение, взломанные VST-плагины, ворованные сэмпл-паки или нелегальные сливы неизданной коммерческой музыки;',
          'Публиковать материалы, нарушающие законодательство, содержащие клевету, экстремизм, порнографию, призывы к насилию или оскорбления;',
          'Использовать ботов, скрипты и сервисы накрутки для искусственного увеличения счётчиков просмотров или создания нагрузки на инфраструктуру;',
          'Предпринимать попытки взлома, парсинга базы данных, обхода авторизации или эксплуатации уязвимостей Сервиса.',
        ],
      },
      {
        id: 'third-party',
        title: '8. Сторонние сайты и внешние скачивания',
        paragraphs: [
          'Страницы Dropper содержат внешние гиперссылки на сторонние платформы (Spotify, Apple Music, SoundCloud, Instagram, Telegram, Google Drive, Dropbox и др.).',
          'Администрация не проверяет, не контролирует и не гарантирует работоспособность, безопасность или отсутствие вредоносного кода в файлах, размещённых Артистами на сторонних облачных дисках. Переход по внешним ссылкам и скачивание файлов осуществляются пользователем исключительно на свой страх и риск.',
        ],
      },
      {
        id: 'termination',
        title: '9. Блокировка и удаление контента администрацией',
        paragraphs: [
          'Администрация Dropper оставляет за собой право в любое время по собственному усмотрению и без предварительного уведомления удалить любую страницу релиза, стереть загруженную обложку или заблокировать аккаунт Артиста при нарушении настоящего Соглашения, поступлении обоснованной жалобы правообладателя либо угрозе безопасности Платформы.',
        ],
      },
      {
        id: 'disclaimer-liability',
        title: '10. Отказ от гарантий и ограничение ответственности',
        paragraphs: [
          'СЕРВИС ПРЕДОСТАВЛЯЕТСЯ НА УСЛОВИЯХ «КАК ЕСТЬ» (AS IS) И «ПО МЕРЕ ДОСТУПНОСТИ» БЕЗ КАКИХ-ЛИБО ПРЯМЫХ ИЛИ КОСВЕННЫХ ГАРАНТИЙ, ВКЛЮЧАЯ ГАРАНТИИ БЕСПЕРЕБОЙНОЙ РАБОТЫ, ПРИГОДНОСТИ ДЛЯ КОНКРЕТНЫХ ЦЕЛЕЙ ИЛИ ОТСУТСТВИЯ ОШИБОК.',
          'В МАКСИМАЛЬНОЙ СТЕПЕНИ, ДОПУСТИМОЙ ПРИМЕНИМЫМ ЗАКОНОДАТЕЛЬСТВОМ, DROPPER, КОМАНДА POOL TEAM И АДМИНИСТРАЦИЯ НЕ НЕСУТ ОТВЕТСТВЕННОСТИ ЗА ЛЮБЫЕ ПРЯМЫЕ, КОСВЕННЫЕ, СЛУЧАЙНЫЕ ИЛИ ШТРАФНЫЕ УБЫТКИ, УПУЩЕННУЮ ВЫГОДУ, ПОТЕРЮ ДАННЫХ ИЛИ ПРЕТЕНЗИИ ТРЕТЬИХ ЛИЦ, ВОЗНИКШИЕ В СВЯЗИ С КОНТЕНТОМ ПОЛЬЗОВАТЕЛЕЙ ИЛИ СКАЧИВАНИЕМ ФАЙЛОВ СО СТОРОННИХ РЕСУРСОВ.',
        ],
      },
      {
        id: 'changes',
        title: '11. Изменение условий Соглашения',
        paragraphs: [
          'Администрация вправе в одностороннем порядке обновлять и дополнять настоящее Соглашение путём публикации новой редакции на данной странице с обновлением даты вверху документа. Продолжение использования Сервиса после внесения изменений означает ваше полное согласие с актуальной редакцией Соглашения.',
        ],
      },
    ],
  },
  es: {
    badge: 'ACUERDO LEGAL',
    title: 'Términos y Condiciones de Uso',
    subtitle: 'Plataforma de Promoción Musical, Smart Links y Download Gates Dropper',
    lastUpdated: 'Última actualización: 2 de diciembre de 2026',
    effectiveDate: 'Fecha de entrada en vigor: 2 de diciembre de 2026',
    tocTitle: 'Índice de Contenidos',
    backHome: '← Volver a Dropper',
    contactBoxTitle: 'Consultas Legales y Derechos de Autor',
    contactBoxDesc:
      'Para notificaciones DMCA, reclamaciones de copyright o soporte legal, contacta a la Administración de Dropper (Pool Team):',
    sections: [
      {
        id: 'acceptance',
        title: '1. Aceptación de los Términos',
        paragraphs: [
          'Bienvenido a Dropper ("Dropper", "Plataforma", "Servicio"), operado por Pool Team. Estos Términos y Condiciones de Uso ("Términos") rigen el acceso y uso del sitio web de Dropper, el portal de artistas, los Smart Links y los Download Gates.',
          'Al acceder a cualquier página de lanzamiento, hacer clic en enlaces externos, registrar una cuenta o publicar un Smart Link, aceptas estar legalmente sujeto a estos Términos. Si no estás de acuerdo, debes dejar de utilizar el Servicio de inmediato.',
        ],
      },
      {
        id: 'service-nature',
        title: '2. Naturaleza del Servicio e Intermediación Técnica',
        paragraphs: [
          'Dropper es una herramienta promocional diseñada para músicos, productores, DJs y sellos discográficos ("Artistas") para compartir lanzamientos y aumentar su audiencia.',
          'Dropper actúa estrictamente como intermediario técnico:',
        ],
        bullets: [
          'Dropper NO aloja, almacena ni transmite archivos de audio en sus propios servidores. Todos los archivos descargables se alojan en servicios externos de terceros (como Google Drive o Dropbox) enlazados por el Artista.',
          'Dropper NO procesa pagos ni actúa como distribuidora digital.',
          'La plataforma ofrece un flujo promocional ("Download Gate") para que los oyentes apoyen al Artista en redes sociales antes de acceder al enlace externo de descarga.',
        ],
      },
      {
        id: 'privacy-no-fan-data',
        title: '3. Privacidad de los Oyentes y Cero Recopilación de Datos',
        paragraphs: [
          'Dropper está diseñado bajo una arquitectura estricta de privacidad para los oyentes:',
        ],
        bullets: [
          'Dropper NO solicita, recopila, almacena ni vende correos electrónicos, números de teléfono ni datos personales de los oyentes que visitan páginas o descargan música.',
          'Los pasos sociales redirigen directamente a las plataformas oficiales en una nueva pestaña; Dropper no solicita permisos sobre las cuentas sociales de los oyentes.',
          'Solo se utilizan contadores anónimos de visitas y preferencias locales de idioma en el navegador.',
        ],
      },
      {
        id: 'artist-accounts',
        title: '4. Cuentas de Artistas y Seguridad',
        paragraphs: [
          'Para crear Smart Links, los Artistas deben registrarse con un correo electrónico válido y contraseña, utilizados exclusivamente para la autenticación y gestión de su cuenta.',
          'Declaras tener al menos 16 años y eres el único responsable de la seguridad de tus credenciales y de todo el contenido publicado bajo tu cuenta.',
        ],
      },
      {
        id: 'copyright-ip',
        title: '5. Propiedad Intelectual, Samples y Licencias de Remix',
        paragraphs: [
          'Los Artistas conservan el 100% de la propiedad intelectual de sus obras originales. Al publicar un lanzamiento en Dropper, el Artista garantiza que:',
        ],
        bullets: [
          'Posee o controla todos los derechos fonográficos, editoriales y permisos necesarios sobre el audio enlazado y la portada subida.',
          'Si el lanzamiento es un remix, bootleg, edit o contiene samples o vocales de terceros, cuenta con todas las licencias escritas de los titulares originales.',
          'Los metadatos y portadas no infringen marcas registradas ni derechos de terceros.',
          'Otorga a Dropper una licencia técnica no exclusiva y gratuita para mostrar la portada y metadatos en la página del Smart Link.',
        ],
      },
      {
        id: 'dmca-takedowns',
        title: '6. Reclamaciones de Copyright y Procedimiento de Retirada',
        paragraphs: [
          'Dropper respeta los derechos de propiedad intelectual y mantiene tolerancia cero ante infracciones de copyright.',
          'Si eres titular de derechos y consideras que una página infringe tu copyright, envía una notificación a niknesvet@gmail.com o Telegram @Andrew_Jester incluyendo:',
        ],
        bullets: [
          'La URL exacta de la página en Dropper;',
          'Identificación de la obra protegida;',
          'Prueba razonable de titularidad o autorización legal;',
          'Tus datos de contacto.',
        ],
      },
      {
        id: 'prohibited-conduct',
        title: '7. Contenido y Conducta Prohibidos',
        paragraphs: [
          'Queda estrictamente prohibido utilizar Dropper para:',
        ],
        bullets: [
          'Enlazar virus, malware, troyanos o sitios de phishing;',
          'Distribuir software pirata, plugins crackeados o filtraciones no autorizadas de música comercial;',
          'Publicar contenido ilegal, difamatorio, violento o de odio;',
          'Utilizar bots o tráfico automatizado para manipular métricas de visitas;',
          'Intentar vulnerar la seguridad o extraer datos de la plataforma.',
        ],
      },
      {
        id: 'third-party',
        title: '8. Plataformas de Terceros y Descargas Externas',
        paragraphs: [
          'Las páginas de Dropper enlazan servicios externos (Spotify, Apple Music, SoundCloud, Instagram, Telegram, Google Drive, Dropbox). Dropper no controla ni garantiza la disponibilidad o seguridad de sitios externos; la descarga de archivos se realiza bajo tu propio riesgo.',
        ],
      },
      {
        id: 'termination',
        title: '9. Suspensión y Terminación',
        paragraphs: [
          'La Administración se reserva el derecho de eliminar cualquier lanzamiento o suspender cuentas de Artistas sin previo aviso ante cualquier incumplimiento de estos Términos o queja de copyright.',
        ],
      },
      {
        id: 'disclaimer-liability',
        title: '10. Exención de Garantías y Limitación de Responsabilidad',
        paragraphs: [
          'EL SERVICIO SE PROPORCIONA "TAL CUAL" Y "SEGÚN DISPONIBILIDAD" SIN GARANTÍAS DE NINGÚN TIPO. EN LA MÁXIMA MEDIDA PERMITIDA POR LA LEY, DROPPER Y POOL TEAM NO SERÁN RESPONSABLES POR DAÑOS DIRECTOS, INDIRECTOS, INCIDENTALES O CONSECUENTES DERIVADOS DEL CONTENIDO DE USUARIOS O DESCARGAS DE TERCEROS.',
        ],
      },
      {
        id: 'changes',
        title: '11. Modificaciones de los Términos',
        paragraphs: [
          'Podemos actualizar estos Términos en cualquier momento publicando la nueva versión en esta página. El uso continuado de Dropper implica la aceptación de los Términos revisados.',
        ],
      },
    ],
  },
  zh: {
    badge: '法律协议',
    title: '用户使用条款与条件 (Terms of Use)',
    subtitle: 'Dropper 音乐推广、智能链接与社交下载门户平台',
    lastUpdated: '最后更新日期：2026年12月2日',
    effectiveDate: '生效日期：2026年12月2日',
    tocTitle: '目录',
    backHome: '← 返回 Dropper 首页',
    contactBoxTitle: '法律事务与版权投诉',
    contactBoxDesc:
      '如需提交 DMCA 版权删除通知、法律咨询或账户申诉，请联系 Dropper 管理团队 (Pool Team)：',
    sections: [
      {
        id: 'acceptance',
        title: '1. 条款的接受与适用范围',
        paragraphs: [
          '欢迎使用由 Pool Team 运营的 Dropper 平台（“Dropper”、“平台”或“服务”）。本使用条款与条件（“条款”）规范您对 Dropper 网站、艺术家门户、智能链接及社交下载门户的访问与使用。',
          '访问任何发行页面、点击外部链接、注册艺术家账户或创建智能链接，即表示您已阅读、理解并同意受本条款的法律约束。如果您不同意本条款的任何内容，请立即停止使用本服务。',
        ],
      },
      {
        id: 'service-nature',
        title: '2. 服务性质与技术中介地位',
        paragraphs: [
          'Dropper 是专为独立音乐人、制作人、DJ 和唱片公司（“艺术家”）设计的自动化音乐推广着陆页生成工具。',
          'Dropper 仅作为技术信息中介提供服务：',
        ],
        bullets: [
          'Dropper 不在自有服务器上托管、存储、转码或传输音频文件。所有可下载曲目均由艺术家自行托管在外部第三方云存储服务（如 Google Drive、Dropbox 等）上。',
          'Dropper 不处理任何付款、不销售音乐，也不充当数字音乐发行商。',
          '平台提供可选的多步骤推广界面（“Download Gate”），允许听众在访问艺术家提供的外部下载链接之前，在社交平台（如 Spotify、SoundCloud、Instagram、Telegram）上支持艺术家。',
        ],
      },
      {
        id: 'privacy-no-fan-data',
        title: '3. 听众隐私与零粉丝数据收集原则',
        paragraphs: [
          '与传统营销门户不同，Dropper 采用严格的听众隐私优先架构：',
        ],
        bullets: [
          'Dropper 不向访问发行页面或解锁下载的听众索取、收集、存储或出售电子邮件地址、电话号码、真实姓名或任何个人数据。',
          '社交关注步骤仅在新浏览器标签页中打开官方第三方页面；Dropper 不请求听众社交账户的任何授权权限。',
          '平台仅使用匿名的页面浏览量统计和本地浏览器界面偏好设置（如所选语言）。',
        ],
      },
      {
        id: 'artist-accounts',
        title: '4. 艺术家账户与安全责任',
        paragraphs: [
          '要创建和管理智能链接，艺术家必须使用有效的电子邮箱地址和密码注册账户。艺术家邮箱仅用于身份验证、账户恢复及管理通知。',
          '您声明您已年满 16 周岁（或达到所在司法管辖区的法定数字同意年龄），并对登录凭据的保密性以及您账户下发布的所有内容负全部责任。',
        ],
      },
      {
        id: 'copyright-ip',
        title: '5. 知识产权、采样与混音授权',
        paragraphs: [
          '艺术家保留其原创音乐作品、录音母带及封面设计的 100% 所有权和知识产权。在 Dropper 上发布发行页面即表示您保证：',
        ],
        bullets: [
          '您拥有或控制所链接音频文件及上传封面的全部必要母带权、词曲版权及传播许可。',
          '如果您的作品属于 Remix、Bootleg、Edit、Mashup 或包含第三方人声或采样，您已获得原版权所有者的全部书面许可与授权。',
          '发行元数据与封面不侵犯任何第三方的注册商标或合法权益。',
          '您授予 Dropper 非排他性、全球性、免版税的技术许可，仅用于在您的智能链接页面上展示封面和作品信息。',
        ],
      },
      {
        id: 'dmca-takedowns',
        title: '6. 版权侵权投诉与删除流程',
        paragraphs: [
          'Dropper 尊重全球音乐人与版权方的知识产权，对版权侵权行为采取零容忍政策。',
          '如果您是版权所有者或授权代理人，认为 Dropper 上的某个发行页面侵犯了您的权利，请发送书面通知至 niknesvet@gmail.com 或 Telegram @Andrew_Jester，并提供以下信息：',
        ],
        bullets: [
          '涉嫌侵权的 Dropper 页面完整 URL；',
          '被侵权作品的详细说明；',
          '版权归属证明或合法授权文件；',
          '您的有效联系方式。',
        ],
      },
      {
        id: 'prohibited-conduct',
        title: '7. 禁止内容与行为规范',
        paragraphs: [
          '严禁利用 Dropper 从事以下行为：',
        ],
        bullets: [
          '链接包含病毒、木马、恶意软件、间谍软件或钓鱼网站的页面；',
          '传播盗版软件、破解 VST 插件、盗用采样包或未经授权泄露的商业未发行音乐；',
          '发布违法、诽谤、暴力、仇恨言论或色情内容；',
          '使用自动化机器人或刷量工具人为操纵页面浏览量数据；',
          '试图逆向工程、抓取数据库、绕过身份验证或利用平台漏洞。',
        ],
      },
      {
        id: 'third-party',
        title: '8. 第三方平台与外部下载风险',
        paragraphs: [
          'Dropper 页面包含指向 Spotify、Apple Music、SoundCloud、Instagram、Telegram、Google Drive、Dropbox 等外部服务的链接。我们无法审核或控制艺术家提供的外部文件链接的可用性或安全性，听众下载外部文件需自行承担全部风险。',
        ],
      },
      {
        id: 'termination',
        title: '9. 账户暂停与内容终止',
        paragraphs: [
          'Dropper 管理团队保留在不事先通知的情况下，自行决定删除任何违规发行页面、清除封面文件或永久封禁违规艺术家账户的权利。',
        ],
      },
      {
        id: 'disclaimer-liability',
        title: '10. 免责声明与责任限制',
        paragraphs: [
          '本服务按“现状”和“可用”基础提供，不附带任何明示或暗示的保证。在适用法律允许的最大范围内，DROPPER、POOL TEAM 及其管理员不对因用户生成内容或第三方下载引起的任何直接、间接、附带或惩罚性损害承担责任。',
        ],
      },
      {
        id: 'changes',
        title: '11. 条款修订',
        paragraphs: [
          '我们保留随时修改或更新本条款的权利，修订后的内容将在本页面公布并更新顶部日期。继续使用 Dropper 即表示您接受修订后的条款。',
        ],
      },
    ],
  },
};

export default function TermsOfUsePage() {
  const { lang } = useLanguage();
  const doc = TERMS_CONTENT[lang] || TERMS_CONTENT.en;

  return (
    <main className="min-h-screen bg-[#09090b] text-zinc-200 p-5 sm:p-8 md:p-12 pt-16 sm:pt-16 relative overflow-hidden selection:bg-white selection:text-black">
      {/* Фирменная архитектурная сетка на фоне */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_25%,#000_60%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[280px] bg-white/[0.025] rounded-full blur-[130px] pointer-events-none" />

      {/* Логотип в верхнем левом углу */}
      <div className="fixed top-4 left-4 z-40 bg-zinc-950/70 backdrop-blur-md px-2.5 py-1.5 rounded-xl border border-white/[0.08]">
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

      <div className="max-w-4xl mx-auto relative z-10 pt-4">
        {/* Заголовок документа */}
        <header className="pb-8 mb-8 border-b border-white/10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[10px] font-bold tracking-[0.2em] text-zinc-400 uppercase mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            <span>{doc.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
            {doc.title}
          </h1>

          <p className="text-sm sm:text-base text-zinc-400 mt-3 max-w-2xl">
            {doc.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-5 text-[11px] font-mono text-zinc-500">
            <span>{doc.lastUpdated}</span>
            <span className="text-zinc-700">•</span>
            <span>{doc.effectiveDate}</span>
          </div>
        </header>

        {/* Оглавление для быстрой навигации */}
        <nav
          aria-label="Table of contents"
          className="mb-8 p-5 sm:p-6 bg-zinc-900/60 backdrop-blur-xl border border-white/10 rounded-2xl"
        >
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-400 mb-3">
            {doc.tocTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {doc.sections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="text-xs text-zinc-300 hover:text-white hover:translate-x-0.5 transition-all truncate"
              >
                {sec.title}
              </a>
            ))}
          </div>
        </nav>

        {/* Основной текст соглашения */}
        <article className="bg-zinc-900/70 backdrop-blur-2xl border border-white/10 rounded-[28px] p-6 sm:p-8 md:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.6)] space-y-8">
          {doc.sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="scroll-mt-20 space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                {sec.title}
              </h2>

              {sec.paragraphs.map((p, idx) => (
                <p key={idx} className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {p}
                </p>
              ))}

              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="space-y-2 pt-1 pl-4 border-l border-white/15">
                  {sec.bullets.map((b, bIdx) => (
                    <li
                      key={bIdx}
                      className="text-xs sm:text-sm text-zinc-400 leading-relaxed"
                    >
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* Блок контактов в конце документа */}
          <div className="pt-6 border-t border-white/10">
            <div className="p-5 rounded-2xl bg-zinc-950/90 border border-white/10 space-y-2">
              <h3 className="text-sm font-bold text-white">{doc.contactBoxTitle}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">{doc.contactBoxDesc}</p>
              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono">
                <a
                  href="mailto:niknesvet@gmail.com"
                  className="text-white underline underline-offset-4 hover:text-zinc-300"
                >
                  niknesvet@gmail.com
                </a>
                <a
                  href="https://t.me/Andrew_Jester"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white underline underline-offset-4 hover:text-zinc-300"
                >
                  Telegram: @Andrew_Jester ↗
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* Нижний футер */}
        <footer className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-zinc-500">
          <Link
            href="/"
            className="text-zinc-400 hover:text-white font-semibold transition-colors"
          >
            {doc.backHome}
          </Link>
          <span>By: Andrew Jester from Pool Team</span>
        </footer>
      </div>
    </main>
  );
}