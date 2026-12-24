/* ==================== NOTIFICATIONS CENTER ==================== */
const NOTIFICATIONS_SEED = [
  {
    id: 'n1',
    source: 'club',
    kind: 'likes',
    group: 'today',
    time: '12 мин назад',
    read: false,
    actors: [
      { name: 'Мастер Йода', avatar: 'assets/avatars/alien.png' },
      { name: 'Just Krc', avatar: 'assets/avatars/just-krc.jpg' },
      { name: 'Splash Attack', avatar: 'assets/avatars/splash-attack.jpg' }
    ],
    othersCount: 48,
    actionVerb: 'лайкнули вашу статью',
    title: 'Мастер Йода и ещё 48 человек лайкнули вашу статью',
    desc: '«Первыми в линейке Intel Nova Lake-S выйдут игровые процессоры с кешем до 144 МБ»',
    thumb: 'assets/post-intel.png',
    action: { type: 'club', clubId: 'chip' }
  },
  {
    id: 'n5',
    source: 'club',
    kind: 'comments',
    group: 'today',
    time: '25 мин назад',
    read: false,
    actors: [{ name: 'Splash Attack', avatar: 'assets/avatars/splash-attack.jpg' }],
    actionVerb: 'прокомментировал вашу статью',
    title: 'Splash Attack прокомментировал вашу статью',
    quote: 'Отличный разбор по фазам питания, как раз присматриваю плату под апгрейд!',
    desc: '«ASRock начала готовить платы LGA 1700 к выходу новых процессоров Intel Raptor Lake NEXT»',
    thumb: 'assets/post-asrock.png',
    action: { type: 'club', clubId: 'chip' }
  },
  {
    id: 'n2',
    source: 'shop',
    kind: 'order',
    group: 'today',
    time: '38 мин назад',
    read: false,
    title: 'Заказ № Д-482910 готов к выдаче',
    desc: 'Ждёт вас в DNS на ул. Светланской, 56 до 25 декабря',
    chips: [
      { label: 'Код: 7491', tone: 'code', copyCode: '7491' }
    ],
    action: {
      type: 'shopOrder',
      orderId: 'Д-482910',
      code: '7491',
      address: 'ул. Светланская, 56',
      storeHours: 'ежедневно, 10:00–21:00',
      deadline: 'до 25 декабря',
      items: 'Механическая клавиатура Keychron Q1 Pro RGB, коврик Ardor'
    }
  },
  {
    id: 'n_follow',
    source: 'club',
    kind: 'follow',
    group: 'today',
    time: '1 ч назад',
    read: false,
    actors: [{ name: 'bcarmack', avatar: 'assets/avatars/spock.jpg' }],
    actionVerb: 'подписался на ваш блог',
    title: 'bcarmack подписался на ваш блог',
    desc: 'Куратор «Warhamer 40 000» · 42 публикации',
    followedBack: false,
    action: { type: 'club', clubId: 'wh40k' }
  },
  {
    id: 'n3',
    source: 'club',
    kind: 'award',
    group: 'today',
    time: '2 ч назад',
    read: false,
    title: 'Новая награда «Сумеречный воин»',
    desc: 'Эпическая карточка добавлена в ваш профиль и бестиарий',
    chips: [{ label: '+300 кармы', tone: 'karma' }],
    thumb: 'assets/card/twilight-art.png',
    thumbPortrait: true,
    action: { type: 'award', awardId: 'twilight' }
  },
  {
    id: 'n4',
    source: 'shop',
    kind: 'promo',
    group: 'today',
    time: '3 ч назад',
    read: false,
    title: 'Снизилась цена на товар из избранного',
    desc: 'Механическая клавиатура Keychron Q1 Pro RGB',
    price: { old: '18 999 ₽', now: '15 499 ₽', discount: '−18%' },
    action: { type: 'shopPromo', title: 'Keychron Q1 Pro RGB', price: '15 499 ₽' }
  },
  {
    id: 'n_reply',
    source: 'club',
    kind: 'comments',
    group: 'yesterday',
    time: 'Вчера, 21:10',
    read: true,
    actors: [
      { name: 'Just Krc', avatar: 'assets/avatars/just-krc.jpg' },
      { name: 'Calik', avatar: 'assets/avatars/alien.png' }
    ],
    othersCount: 2,
    actionVerb: 'ответили на ваш комментарий',
    title: 'Just Krc и ещё 2 человека ответили на ваш комментарий',
    quote: 'После обновления с облачным стримингом консоль реально раскрылась',
    desc: '«У новой PlayStation Portal оказалось 128 ГБ памяти для будущих функций»',
    thumb: 'assets/post-portal.png',
    action: { type: 'club', clubId: 'chip' }
  },
  {
    id: 'n6',
    source: 'club',
    kind: 'bonus',
    group: 'yesterday',
    time: 'Вчера, 19:40',
    read: true,
    title: 'Начислено 850 клубкоинов',
    desc: 'За статью «Первыми в линейке Intel Nova Lake-S выйдут игровые процессоры с кешем до 144 МБ»',
    chips: [{ label: '+850 клубкоинов', tone: 'coin' }],
    thumb: 'assets/post-intel.png',
    action: { type: 'shopBonus', amount: 850 }
  },
  {
    id: 'n7',
    source: 'club',
    kind: 'likes',
    group: 'yesterday',
    time: 'Вчера, 16:15',
    read: true,
    actors: [
      { name: 'Dmitrox', avatar: 'assets/avatars/dmitrox.jpg' },
      { name: 'Геральт из Ривии', avatar: 'assets/avatars/alien.png' }
    ],
    othersCount: 110,
    actionVerb: 'лайкнули вашу публикацию',
    title: 'Dmitrox и ещё 110 человек лайкнули вашу публикацию',
    desc: '«Почему коты так любят тёплые верхние крышки системных блоков и как защитить ПК от шерсти»',
    thumb: 'assets/post-inwin.png',
    action: { type: 'club', clubId: 'cat' }
  },
  {
    id: 'n9',
    source: 'shop',
    kind: 'review',
    group: 'yesterday',
    time: 'Вчера, 09:05',
    read: true,
    title: 'Оцените покупку и получите бонусы',
    desc: 'ПК-корпус InWin PRISM — поделитесь отзывом с фото и получите +150 бонусов',
    chips: [{ label: '+150 бонусов', tone: 'brand' }],
    thumb: 'assets/post-inwin.png',
    action: { type: 'write' }
  },
  {
    id: 'n10',
    source: 'club',
    kind: 'likes',
    group: 'earlier',
    time: '18 дек',
    read: true,
    actors: [
      { name: 'Комиссар Яррик', avatar: 'assets/avatars/alien.png' },
      { name: 'bcarmack', avatar: 'assets/avatars/spock.jpg' }
    ],
    othersCount: 62,
    actionVerb: 'лайкнули ваш гайд',
    title: 'Комиссар Яррик и ещё 62 человека лайкнули ваш гайд',
    desc: '«Гайд по быстрому покрасу отряда космодесанта методом Slapchop за один вечер»',
    thumb: 'assets/post-witch.png',
    action: { type: 'club', clubId: 'wh40k' }
  },
  {
    id: 'n11',
    source: 'shop',
    kind: 'stock',
    group: 'earlier',
    time: '17 дек',
    read: true,
    title: 'Товар снова в наличии',
    desc: 'Видеокарта MSI GeForce RTX 5070 Ti Gaming Trio — доступна к заказу с доставкой завтра',
    chips: [{ label: 'В наличии', tone: 'status' }],
    action: { type: 'shopPromo', title: 'MSI GeForce RTX 5070 Ti Gaming Trio' }
  },
  {
    id: 'n12',
    source: 'club',
    kind: 'qa',
    group: 'earlier',
    time: '16 дек',
    read: true,
    actors: [{ name: 'Calik', avatar: 'assets/avatars/alien.png' }],
    actionVerb: 'отметил ваш ответ как решение',
    title: 'Calik отметил ваш ответ как решение',
    desc: '«У новой PlayStation Portal оказалось 128 ГБ памяти для будущих функций»',
    chips: [{ label: '+25 кармы', tone: 'karma' }],
    thumb: 'assets/post-portal.png',
    action: { type: 'author' }
  }
];

const DEMO_NEXT_LIKERS = [
  { name: 'Геральт из Ривии', avatar: 'assets/avatars/alien.png' },
  { name: 'Dmitrox', avatar: 'assets/avatars/dmitrox.jpg' },
  { name: 'Гордон Фримен', avatar: 'assets/avatars/alien.png' },
  { name: 'Splash Attack', avatar: 'assets/avatars/splash-attack.jpg' },
  { name: 'Думгай', avatar: 'assets/avatars/alien.png' }
];
const DEMO_LIKE_ARTICLES = [
  { title: '«В DNS появились новые ПК-корпуса InWin DLITE, PRISM, COVALENT и W50»', thumb: 'assets/post-inwin.png', clubId: 'chip', othersCount: 6 },
  { title: '«Гайд по быстрому покрасу отряда космодесанта методом Slapchop за один вечер»', thumb: 'assets/post-witch.png', clubId: 'wh40k', othersCount: 14 },
  { title: '«Консоль NEX Playground опять обошла Xbox по продажам в США на Черную пятницу»', thumb: 'assets/post-nex.png', clubId: 'chip', othersCount: 9 },
  { title: '«У новой PlayStation Portal оказалось 128 ГБ памяти для будущих функций»', thumb: 'assets/post-portal.png', clubId: 'chip', othersCount: 4 }
];
const DEMO_INCOMING_COMMENTS = [
  {
    actor: { name: 'Dmitrox', avatar: 'assets/avatars/dmitrox.jpg' },
    actionVerb: 'прокомментировала вашу статью',
    quote: 'Спасибо за сравнение температур, беру себе такой корпус на следующую сборку!',
    desc: '«В DNS появились новые ПК-корпуса InWin DLITE, PRISM, COVALENT и W50»',
    thumb: 'assets/post-inwin.png',
    clubId: 'chip'
  },
  {
    actor: { name: 'Гордон Фримен', avatar: 'assets/avatars/alien.png' },
    actionVerb: 'ответил на ваш комментарий',
    quote: 'С таким кешем в стратегиях и MMO прирост должен быть ощутимым.',
    desc: '«Первыми в линейке Intel Nova Lake-S выйдут игровые процессоры с кешем до 144 МБ»',
    thumb: 'assets/post-intel.png',
    clubId: 'chip'
  },
  {
    actor: { name: 'Just Krc', avatar: 'assets/avatars/just-krc.jpg' },
    actionVerb: 'прокомментировала ваш гайд',
    quote: 'Slapchop реально спасает, за вечер успела загрунтовать и покрасить целый отряд.',
    desc: '«Гайд по быстрому покрасу отряда космодесанта методом Slapchop за один вечер»',
    thumb: 'assets/post-witch.png',
    clubId: 'wh40k'
  },
  {
    actor: { name: 'Геральт из Ривии', avatar: 'assets/avatars/alien.png' },
    actionVerb: 'прокомментировал вашу публикацию',
    quote: 'Любопытно, обновят ли поддержку облачных сохранений в ближайшем патче.',
    desc: '«У новой PlayStation Portal оказалось 128 ГБ памяти для будущих функций»',
    thumb: 'assets/post-portal.png',
    clubId: 'chip'
  },
  {
    actor: { name: 'Комиссар Яррик', avatar: 'assets/avatars/alien.png' },
    actionVerb: 'прокомментировал вашу статью',
    quote: 'Интересно, какие будут цены на платы с новым BIOS на старте продаж.',
    desc: '«ASRock начала готовить платы LGA 1700 к выходу новых процессоров Intel Raptor Lake NEXT»',
    thumb: 'assets/post-asrock.png',
    clubId: 'chip'
  }
];
const MAX_NOTIFICATIONS = 15;
let demoLikerCursor = 0;
let demoLikeArticleCursor = 0;
let demoCommentCursor = 0;
let incomingNotifTimer = null;
let incomingSentCount = 0;
let incomingInFlight = 0;
let notifLimitReached = false;
let nextIncomingKind = 'likes';
let notifBadgeFlipTimer = null;
let notifIdSeq = 1;

const NOTIF_GROUP_LABELS = {
  today: 'Сегодня',
  yesterday: 'Вчера',
  earlier: 'Ранее на этой неделе'
};

const NOTIF_ICONS = {
  likes: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
  comments: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  award: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
  event: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><circle cx="12" cy="16" r="2" fill="currentColor" stroke="none"/></svg>',
  qa: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>',
  order: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
  promo: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1.5" fill="currentColor" stroke="none"/></svg>',
  bonus: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5a2.5 2.5 0 0 1 5 0c0 1.5-2.5 2-2.5 2s-2.5.5-2.5 2a2.5 2.5 0 0 0 5 0"/></svg>',
  review: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  stock: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>',
  checkAll: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/></svg>',
  trash: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>',
  copy: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  heartMini: '<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
  close: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  dotCheck: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  dotUnread: '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="6"/></svg>',
  bellEmpty: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
  arrowRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
  more: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',
  settings: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>'
};

const NOTIF_PAGE_TYPE_TAGS = [
  { id: 'all', label: 'Все типы' },
  { id: 'unread', label: 'Непрочитанные' },
  { id: 'likes', label: 'Лайки' },
  { id: 'comments', label: 'Комментарии' },
  { id: 'follow', label: 'Подписчики' },
  { id: 'award', label: 'Награды' },
  { id: 'shop_ops', label: 'Заказы и скидки' }
];

function cloneNotificationsSeed() {
  return NOTIFICATIONS_SEED.map(item => ({
    ...item,
    actors: item.actors ? item.actors.map(a => ({ ...a })) : undefined,
    chips: item.chips ? item.chips.map(c => ({ ...c })) : undefined,
    price: item.price ? { ...item.price } : undefined,
    action: item.action ? { ...item.action } : undefined
  }));
}

const notifState = {
  items: cloneNotificationsSeed(),
  open: false,
  sourceFilter: 'all', // 'all' | 'club' | 'shop'
  unreadOnly: false,
  confirmClear: false,
  menuOpen: false,
  pageSource: 'all', // 'all' | 'club' | 'shop'
  pageType: 'all', // 'all' | 'unread' | 'likes' | 'comments' | 'award' | 'shop_ops'
  pageSearch: '',
  pageConfirmClear: false,
  pageMenuOpen: false
};

function pluralRu(n, one, few, many) {
  const abs = Math.abs(n) % 100;
  const mod10 = abs % 10;
  if (abs > 10 && abs < 20) return many;
  if (mod10 > 1 && mod10 < 5) return few;
  if (mod10 === 1) return one;
  return many;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getNotifUnreadCount(source = 'all') {
  return notifState.items.filter(n => !n.read && (source === 'all' || n.source === source)).length;
}

function getNotifSearchText(item) {
  const actorNames = item.actors ? item.actors.map(a => a.name).join(' ') : '';
  return `${item.title || ''} ${actorNames} ${item.actionVerb || ''} ${item.quote || ''} ${item.desc || ''} ${item.clubName || ''}`.toLowerCase();
}

function getFilteredNotifications(items, { source = 'all', unreadOnly = false, type = 'all', search = '' } = {}) {
  const q = search.trim().toLowerCase();
  return items.filter(n => {
    if (source !== 'all' && n.source !== source) return false;
    if (unreadOnly && n.read) return false;
    if (type === 'unread' && n.read) return false;
    if (type === 'likes' && n.kind !== 'likes') return false;
    if (type === 'comments' && n.kind !== 'comments' && n.kind !== 'qa') return false;
    if (type === 'follow' && n.kind !== 'follow') return false;
    if (type === 'award' && n.kind !== 'award') return false;
    if (type === 'shop_ops' && n.source !== 'shop') return false;
    if (q && !getNotifSearchText(n).includes(q)) return false;
    return true;
  });
}

function updateNotifBadge({ flipFrom = null } = {}) {
  if (!el.notifBellBadge) return;
  const unread = getNotifUnreadCount('all');
  const nextLabel = unread > 99 ? '99+' : String(unread);
  if (el.notifBellBtn) {
    el.notifBellBtn.setAttribute('aria-label', unread > 0 ? `Уведомления (${unread} новых)` : 'Уведомления');
  }
  if (unread === 0) {
    clearTimeout(notifBadgeFlipTimer);
    notifBadgeFlipTimer = null;
    el.notifBellBadge.classList.remove('is-bumping');
    el.notifBellBadge.hidden = true;
    return;
  }
  el.notifBellBadge.hidden = false;

  if (flipFrom !== null && flipFrom !== unread) {
    const prevLabel = flipFrom > 99 ? '99+' : String(flipFrom);
    clearTimeout(notifBadgeFlipTimer);
    el.notifBellBadge.innerHTML = `<span class="notif-badge-reel"><span class="notif-badge-old">${prevLabel}</span><span class="notif-badge-new">${nextLabel}</span></span>`;
    el.notifBellBadge.classList.remove('is-bumping');
    void el.notifBellBadge.offsetWidth;
    el.notifBellBadge.classList.add('is-bumping');
    if (el.notifBellBtn) {
      el.notifBellBtn.classList.remove('is-ringing');
      void el.notifBellBtn.offsetWidth;
      el.notifBellBtn.classList.add('is-ringing');
    }
    notifBadgeFlipTimer = setTimeout(() => {
      notifBadgeFlipTimer = null;
      if (el.notifBellBadge) {
        const cur = getNotifUnreadCount('all');
        el.notifBellBadge.innerHTML = `<span class="notif-badge-num">${cur > 99 ? '99+' : String(cur)}</span>`;
        el.notifBellBadge.classList.remove('is-bumping');
      }
    }, 430);
    return;
  }

  if (!notifBadgeFlipTimer) {
    el.notifBellBadge.innerHTML = `<span class="notif-badge-num">${nextLabel}</span>`;
  }
}

function copyTextSafe(text, toastMsg) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    navigator.clipboard.writeText(text).then(() => showToast(toastMsg)).catch(() => showToast(toastMsg));
  } else {
    showToast(toastMsg);
  }
}

function renderActorCircleHtml(actor, extraClass = '') {
  const cls = `notif-actor-ava${extraClass ? ` ${extraClass}` : ''}`;
  if (actor.avatar) {
    return `<img class="${cls}" src="${escapeHtml(actor.avatar)}" alt="" />`;
  }
  const initials = actor.initials || actor.name.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  return `<span class="${cls} is-initials">${escapeHtml(initials)}</span>`;
}

function renderActorsVisualHtml(item) {
  if (item.actors.length >= 2) {
    return `${renderActorCircleHtml(item.actors[1], 'is-pair-back')}${renderActorCircleHtml(item.actors[0], 'is-pair-front')}`;
  }
  if (item.othersCount > 0) {
    const moreText = `+${Math.min(99, item.othersCount)}`;
    return `<span class="notif-actor-ava is-initials is-pair-back">${moreText}</span>${renderActorCircleHtml(item.actors[0], 'is-pair-front')}`;
  }
  return renderActorCircleHtml(item.actors[0], 'is-single');
}

function formatSocialHeadlineHtml(item) {
  if (!item.actors || !item.actors.length) {
    return escapeHtml(item.title);
  }
  const first = `<strong>${escapeHtml(item.actors[0].name)}</strong>`;
  const verb = escapeHtml(item.actionVerb || '');
  if (item.othersCount > 0) {
    const word = pluralRu(item.othersCount, 'человек', 'человека', 'человек');
    return `${first} и ещё ${item.othersCount}\u00A0${word} ${verb}`;
  }
  if (item.actors.length === 2) {
    const second = `<strong>${escapeHtml(item.actors[1].name)}</strong>`;
    return `${first} и ${second} ${verb}`;
  }
  return `${first} ${verb}`;
}

function renderNotifCardHtml(item, { compact = true } = {}) {
  const isSocial = Boolean(item.actors && item.actors.length);
  const isMultiActors = isSocial && (item.actors.length >= 2 || item.othersCount > 0);
  const iconSvg = NOTIF_ICONS[item.kind] || NOTIF_ICONS.bellEmpty;

  let visualClass = 'notif-visual';
  let visualInnerHtml = iconSvg;
  if (isSocial) {
    visualClass += ` is-actors${isMultiActors ? ' is-pair' : ''}`;
    visualInnerHtml = renderActorsVisualHtml(item);
  } else if (item.thumb) {
    visualClass += ` is-thumb${item.isAvatarVisual ? ' is-avatar' : ''}`;
    visualInnerHtml = `<img class="notif-visual-img${item.thumbPortrait ? ' is-portrait' : ''}" src="${escapeHtml(item.thumb)}" alt="" width="44" height="44" />`;
  }

  const priceHtml = item.price
    ? `<div class="notif-price-row">
         <span class="notif-price-now">${escapeHtml(item.price.now)}</span>
         <span class="notif-price-old">${escapeHtml(item.price.old)}</span>
         <span class="notif-price-off">${escapeHtml(item.price.discount)}</span>
       </div>`
    : '';

  const quoteHtml = item.quote
    ? `<div class="notif-quote">${escapeHtml(item.quote)}</div>`
    : '';

  const chipsItems = [];
  if (item.kind === 'follow') {
    chipsItems.push(
      `<button type="button" class="notif-follow-btn${item.followedBack ? ' is-following' : ''}" data-notif-follow="${escapeHtml(item.id)}">${item.followedBack ? '✓ Вы подписаны' : 'Подписаться в ответ'}</button>`
    );
  }
  if (item.chips && item.chips.length) {
    item.chips.forEach(ch => {
      if (ch.copyCode) {
        chipsItems.push(
          `<button type="button" class="notif-code-btn" data-copy-code="${escapeHtml(ch.copyCode)}" title="Нажмите, чтобы скопировать код">${escapeHtml(ch.label)}${NOTIF_ICONS.copy}</button>`
        );
      } else {
        const iconPrefix = ch.tone === 'karma'
          ? '<img src="assets/diamond.svg" alt="" width="14" height="14" />'
          : ch.tone === 'coin'
            ? '<img src="assets/coin.svg" alt="" width="14" height="14" />'
            : ch.tone === 'status'
              ? '<span class="notif-status-dot" aria-hidden="true"></span>'
              : '';
        chipsItems.push(`<span class="notif-chip${ch.tone ? ` tone-${ch.tone}` : ''}">${iconPrefix}${escapeHtml(ch.label)}</span>`);
      }
    });
  }
  const chipsHtml = chipsItems.length ? `<div class="notif-chips">${chipsItems.join('')}</div>` : '';

  return `
    <div class="notif-item${item.read ? '' : ' is-unread'}${item.justArrived ? ' is-just-arrived' : ''}${compact ? '' : ' is-page'}" role="button" tabindex="0" data-notif-open="${escapeHtml(item.id)}">
      <div class="${visualClass}">
        ${visualInnerHtml}
        ${item.read ? '' : '<span class="notif-unread-dot" aria-hidden="true"></span>'}
      </div>
      <div class="notif-body">
        <div class="notif-title${isSocial ? ' is-social' : ''}">${formatSocialHeadlineHtml(item)}</div>
        ${quoteHtml}
        ${item.desc ? `<div class="notif-desc${item.quote ? ' is-context' : ''}">${escapeHtml(item.desc)}</div>` : ''}
        ${priceHtml}
        ${chipsHtml}
        <div class="notif-time">${escapeHtml(item.time)}</div>
      </div>
      <button type="button" class="notif-del-btn" data-notif-delete="${escapeHtml(item.id)}" title="Удалить" aria-label="Удалить уведомление">${NOTIF_ICONS.close}</button>
    </div>
  `;
}

function renderNotifGroupsHtml(items, { compact = true } = {}) {
  const order = ['today', 'yesterday', 'earlier'];
  return order.map(groupKey => {
    const groupItems = items.filter(i => i.group === groupKey);
    if (!groupItems.length) return '';
    return `
      <div class="notif-group-label${compact ? '' : ' is-page'}">${NOTIF_GROUP_LABELS[groupKey]}</div>
      ${groupItems.map(item => renderNotifCardHtml(item, { compact })).join('')}
    `;
  }).join('');
}

function renderNotifEmptyHtml({ isAllCleared, isUnreadOnly, source, hasSearch = false, isPage = false }) {
  let title = 'Пока всё тихо';
  let desc = 'Когда в клубе или магазине появятся новости, они сразу окажутся здесь.';
  let actionsHtml = '';

  if (isAllCleared) {
    title = 'Все уведомления удалены';
    desc = 'Лента полностью очищена. Новые лайки по статьям, ответы и статусы заказов DNS появятся здесь.';
    actionsHtml = `<button type="button" class="secondary-btn" data-notif-restore="1">Восстановить демо-уведомления</button>`;
  } else if (hasSearch) {
    title = 'Ничего не нашлось';
    desc = 'Попробуйте изменить запрос или сбросить фильтры.';
    actionsHtml = `<button type="button" class="ghost-pill" data-notif-reset-filters="1">Сбросить фильтры</button>`;
  } else if (isUnreadOnly) {
    title = 'Вы всё прочитали!';
    desc = source === 'club'
      ? 'Непрочитанных уведомлений из клуба не осталось.'
      : source === 'shop'
        ? 'Все уведомления из магазина DNS уже просмотрены.'
        : 'Новых непрочитанных уведомлений сейчас нет.';
    actionsHtml = `<button type="button" class="ghost-pill" data-notif-show-all-read="1">Показать прочитанные</button>`;
  } else if (source === 'club') {
    title = 'В клубе пока нет уведомлений';
    desc = 'Здесь собираются сводки по лайкам на статьях, комментарии, награды и анонсы эфиров.';
    actionsHtml = `<button type="button" class="ghost-pill" data-notif-switch-source="all">Показать все</button>`;
  } else if (source === 'shop') {
    title = 'Из магазина пока нет уведомлений';
    desc = 'Здесь приходят статусы заказов DNS, коды получения, скидки и начисления бонусов.';
    actionsHtml = `<button type="button" class="ghost-pill" data-notif-switch-source="all">Показать все</button>`;
  }

  return `
    <div class="notif-empty${isPage ? ' notif-page-empty' : ''}">
      <div class="notif-empty-icon">${NOTIF_ICONS.bellEmpty}</div>
      <h4>${title}</h4>
      <p>${desc}</p>
      ${actionsHtml ? `<div class="notif-empty-actions">${actionsHtml}</div>` : ''}
    </div>
  `;
}

function renderNotifPopover() {
  if (!el.notifPopover) return;
  const totalUnread = getNotifUnreadCount('all');
  const clubUnread = getNotifUnreadCount('club');
  const shopUnread = getNotifUnreadCount('shop');
  const filtered = getFilteredNotifications(notifState.items, {
    source: notifState.sourceFilter,
    unreadOnly: notifState.unreadOnly
  });
  const totalCount = notifState.items.length;

  const bodyHtml = filtered.length
    ? renderNotifGroupsHtml(filtered, { compact: true })
    : renderNotifEmptyHtml({
        isAllCleared: totalCount === 0,
        isUnreadOnly: notifState.unreadOnly,
        source: notifState.sourceFilter
      });

  const confirmHtml = notifState.confirmClear
    ? `<div class="notif-confirm-bar">
         <span>Удалить все уведомления (${totalCount})?</span>
         <div class="notif-confirm-btns">
           <button type="button" class="notif-confirm-del" data-notif-confirm-clear="1">Удалить</button>
           <button type="button" class="notif-confirm-cancel" data-notif-cancel-clear="1">Отмена</button>
         </div>
       </div>`
    : '';

  el.notifPopover.innerHTML = `
    <div class="notif-pop-head">
      <div class="notif-pop-title-wrap">
        <h3 class="notif-pop-title">Уведомления</h3>
      </div>
      <div class="notif-head-actions">
        <button type="button" class="notif-head-btn" data-notif-read-all="1" ${totalUnread === 0 ? 'disabled' : ''} title="Отметить все прочитанными">
          ${NOTIF_ICONS.checkAll}
          <span>Прочитать</span>
        </button>
        <div class="notif-more-wrap">
          <button type="button" class="notif-head-btn icon-only notif-more-btn${notifState.menuOpen ? ' is-open' : ''}" data-notif-more-toggle="1" aria-haspopup="menu" aria-expanded="${notifState.menuOpen}" aria-label="Ещё действия" title="Ещё">
            ${NOTIF_ICONS.more}
          </button>
          <div class="notif-more-menu" role="menu" ${notifState.menuOpen ? '' : 'hidden'}>
            <button type="button" class="notif-more-item" role="menuitem" data-notif-sim-like="1">
              ${NOTIF_ICONS.heartMini}
              <span>Тест: новый лайк</span>
            </button>
            <button type="button" class="notif-more-item" role="menuitem" data-notif-sim-comment="1">
              ${NOTIF_ICONS.comments}
              <span>Тест: комментарий</span>
            </button>
            <button type="button" class="notif-more-item" role="menuitem" data-notif-settings="1">
              ${NOTIF_ICONS.settings}
              <span>Настройки уведомлений</span>
            </button>
            <div class="notif-more-divider"></div>
            <button type="button" class="notif-more-item is-danger" role="menuitem" data-notif-ask-clear="1" ${totalCount === 0 ? 'disabled' : ''}>
              ${NOTIF_ICONS.trash}
              <span>Удалить все</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="notif-filter-bar">
      <div class="notif-seg-tabs" role="tablist" aria-label="Источник уведомлений">
        <button type="button" class="notif-seg-tab${notifState.sourceFilter === 'all' ? ' active' : ''}" role="tab" aria-selected="${notifState.sourceFilter === 'all'}" data-notif-source="all">
          Все${totalUnread > 0 ? `<span class="notif-seg-count">${totalUnread}</span>` : ''}
        </button>
        <button type="button" class="notif-seg-tab${notifState.sourceFilter === 'club' ? ' active' : ''}" role="tab" aria-selected="${notifState.sourceFilter === 'club'}" data-notif-source="club">
          Клуб${clubUnread > 0 ? `<span class="notif-seg-count">${clubUnread}</span>` : ''}
        </button>
        <button type="button" class="notif-seg-tab${notifState.sourceFilter === 'shop' ? ' active' : ''}" role="tab" aria-selected="${notifState.sourceFilter === 'shop'}" data-notif-source="shop">
          Магазин${shopUnread > 0 ? `<span class="notif-seg-count">${shopUnread}</span>` : ''}
        </button>
      </div>
      <button type="button" class="notif-unread-toggle${notifState.unreadOnly ? ' active' : ''}" data-notif-unread-toggle="1">
        <span class="notif-toggle-dot"></span>
        <span>Только новые</span>
      </button>
    </div>

    ${confirmHtml}

    <div class="notif-scroll">
      ${bodyHtml}
    </div>
  `;
}

function renderNotificationsPage() {
  if (!el.viewNotifications) return;
  const totalCount = notifState.items.length;
  const totalUnread = getNotifUnreadCount('all');
  const clubCount = notifState.items.filter(n => n.source === 'club').length;
  const shopCount = notifState.items.filter(n => n.source === 'shop').length;

  const filtered = getFilteredNotifications(notifState.items, {
    source: notifState.pageSource,
    type: notifState.pageType,
    search: notifState.pageSearch
  });

  const confirmHtml = notifState.pageConfirmClear
    ? `<div class="notif-confirm-bar is-page">
         <span>Точно удалить все уведомления (${totalCount})? Действие очистит всю ленту.</span>
         <div class="notif-confirm-btns">
           <button type="button" class="notif-confirm-del" data-notif-confirm-clear="1">Удалить все</button>
           <button type="button" class="notif-confirm-cancel" data-notif-cancel-clear="1">Отмена</button>
         </div>
       </div>`
    : '';

  const listHtml = filtered.length
    ? `<div class="notif-page-list">${renderNotifGroupsHtml(filtered, { compact: false })}</div>`
    : renderNotifEmptyHtml({
        isAllCleared: totalCount === 0,
        isUnreadOnly: notifState.pageType === 'unread',
        source: notifState.pageSource,
        hasSearch: Boolean(notifState.pageSearch.trim()),
        isPage: true
      });

  const prevLabel = state.prevView === 'community'
    ? 'К сообществу'
    : state.prevView === 'author'
      ? 'К профилю'
      : 'К сообществам';

  el.viewNotifications.innerHTML = `
    <div class="breadcrumbs">
      <button type="button" class="ghost-pill" data-notif-back="1">← ${prevLabel}</button>
      <span class="crumb-sep">/</span>
      <span class="crumb-curr">Уведомления</span>
    </div>

    <div class="section-head" style="margin-bottom: -8px;">
      <span class="section-icon"><img src="assets/bell.svg" alt="" width="20" height="20" style="filter: invert(55%) sepia(86%) saturate(1635%) hue-rotate(360deg);" /></span>
      <h2>Центр уведомлений</h2>
      <div class="notif-page-head-actions">
        <button type="button" class="secondary-btn" data-notif-read-all="1" ${totalUnread === 0 ? 'disabled' : ''}>
          ${NOTIF_ICONS.checkAll}
          <span>Прочитать все</span>
        </button>
        <div class="notif-more-wrap">
          <button type="button" class="notif-head-btn icon-only notif-more-btn${notifState.pageMenuOpen ? ' is-open' : ''}" data-notif-more-toggle="1" aria-haspopup="menu" aria-expanded="${notifState.pageMenuOpen}" aria-label="Ещё действия" title="Ещё">
            ${NOTIF_ICONS.more}
          </button>
          <div class="notif-more-menu" role="menu" ${notifState.pageMenuOpen ? '' : 'hidden'}>
            <button type="button" class="notif-more-item" role="menuitem" data-notif-sim-like="1">
              ${NOTIF_ICONS.heartMini}
              <span>Тест: новый лайк</span>
            </button>
            <button type="button" class="notif-more-item" role="menuitem" data-notif-sim-comment="1">
              ${NOTIF_ICONS.comments}
              <span>Тест: комментарий</span>
            </button>
            <button type="button" class="notif-more-item" role="menuitem" data-notif-settings="1">
              ${NOTIF_ICONS.settings}
              <span>Настройки уведомлений</span>
            </button>
            <div class="notif-more-divider"></div>
            <button type="button" class="notif-more-item is-danger" role="menuitem" data-notif-ask-clear="1" ${totalCount === 0 ? 'disabled' : ''}>
              ${NOTIF_ICONS.trash}
              <span>Удалить все</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    ${confirmHtml}

    <section class="panel filter-panel">
      <div class="search-row">
        <div class="search-box">
          <img src="assets/search.svg" alt="" width="18" height="18" class="search-box-icon" />
          <input type="text" id="notifPageSearchInput" value="${escapeHtml(notifState.pageSearch)}" placeholder="Поиск по заголовку, статье или сообществу..." />
        </div>
      </div>

      <div class="tabs">
        <button type="button" class="tab${notifState.pageSource === 'all' ? ' active' : ''}" data-notif-page-source="all">
          Все<span class="tab-count">${totalCount}</span>
        </button>
        <button type="button" class="tab${notifState.pageSource === 'club' ? ' active' : ''}" data-notif-page-source="club">
          Клуб<span class="tab-count">${clubCount}</span>
        </button>
        <button type="button" class="tab${notifState.pageSource === 'shop' ? ' active' : ''}" data-notif-page-source="shop">
          Магазин<span class="tab-count">${shopCount}</span>
        </button>
      </div>

      <div class="tags">
        ${NOTIF_PAGE_TYPE_TAGS.map(t => `
          <button type="button" class="tag${notifState.pageType === t.id ? ' active' : ''}" data-notif-page-type="${t.id}">${t.label}</button>
        `).join('')}
      </div>
    </section>

    ${listHtml}
  `;

  const searchInput = document.getElementById('notifPageSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      const pos = e.target.selectionStart;
      notifState.pageSearch = e.target.value;
      renderNotificationsPage();
      const refocused = document.getElementById('notifPageSearchInput');
      if (refocused) {
        refocused.focus();
        try { refocused.setSelectionRange(pos, pos); } catch {}
      }
    });
  }
}

function openNotifPopover() {
  notifState.open = true;
  notifState.confirmClear = false;
  notifState.menuOpen = false;
  if (el.notifPopover) el.notifPopover.hidden = false;
  if (el.notifBellBtn) {
    el.notifBellBtn.classList.add('is-open');
    el.notifBellBtn.setAttribute('aria-expanded', 'true');
    if (getNotifUnreadCount('all') > 0) {
      el.notifBellBtn.classList.remove('is-ringing');
      void el.notifBellBtn.offsetWidth;
      el.notifBellBtn.classList.add('is-ringing');
    }
  }
  renderNotifPopover();
}

function closeNotifPopover() {
  if (!notifState.open && el.notifPopover && el.notifPopover.hidden) return;
  notifState.open = false;
  notifState.confirmClear = false;
  notifState.menuOpen = false;
  if (el.notifPopover) el.notifPopover.hidden = true;
  if (el.notifBellBtn) {
    el.notifBellBtn.classList.remove('is-open');
    el.notifBellBtn.setAttribute('aria-expanded', 'false');
  }
}

function toggleNotifPopover() {
  if (notifState.open) closeNotifPopover();
  else openNotifPopover();
}

function syncNotifUI({ flipFrom = null } = {}) {
  updateNotifBadge({ flipFrom });
  if (notifState.open) renderNotifPopover();
  if (state.view === 'notifications') renderNotificationsPage();
}

function markAllNotificationsRead(scopeSource = 'all') {
  let changed = 0;
  notifState.items.forEach(item => {
    if (!item.read && (scopeSource === 'all' || item.source === scopeSource)) {
      item.read = true;
      changed += 1;
    }
  });
  syncNotifUI();
  showToast(changed > 0 ? 'Все уведомления отмечены прочитанными' : 'Новых уведомлений нет');
}

function clearAllNotifications() {
  notifState.items = [];
  notifState.confirmClear = false;
  notifState.pageConfirmClear = false;
  notifState.menuOpen = false;
  notifState.pageMenuOpen = false;
  syncNotifUI();
  showToast('Все уведомления удалены');
}

function restoreDemoNotifications() {
  notifState.items = cloneNotificationsSeed();
  notifState.sourceFilter = 'all';
  notifState.unreadOnly = false;
  notifState.pageSource = 'all';
  notifState.pageType = 'all';
  notifState.pageSearch = '';
  notifState.confirmClear = false;
  notifState.pageConfirmClear = false;
  notifState.menuOpen = false;
  notifState.pageMenuOpen = false;
  incomingSentCount = 0;
  notifLimitReached = false;
  restartIncomingNotifTimer();
  syncNotifUI();
  showToast('Демо-уведомления восстановлены');
}

function openShopOrderModal(item) {
  closeModal();
  const act = item.action || {};
  el.modalBackdrop.classList.remove('is-fullscreen-backdrop', 'is-award-showcase');
  el.modalDialog.className = 'modal narrow';
  el.modalDefaultHead.hidden = false;
  el.modalTitle.textContent = `Заказ № ${act.orderId || ''}`;
  el.modalSubtitle.textContent = 'Магазин DNS · Самовывоз';
  el.modalBody.innerHTML = `
    <div class="shop-order-card">
      <div class="shop-order-status">
        ${NOTIF_ICONS.qa}
        <span>Заказ готов к выдаче ${escapeHtml(act.deadline || '')}</span>
      </div>
      <div class="shop-order-code-box">
        <div>
          <div class="shop-order-code-label">Код получения</div>
          <div class="shop-order-code-val">${escapeHtml(act.code || '')}</div>
        </div>
        <button type="button" class="primary-btn" id="copyOrderCodeModalBtn">Скопировать</button>
      </div>
      <div class="shop-order-grid">
        <div class="shop-order-box">
          <span>Адрес магазина</span>
          <strong>${escapeHtml(act.address || '—')}</strong>
        </div>
        <div class="shop-order-box">
          <span>Режим работы</span>
          <strong>${escapeHtml(act.storeHours || '—')}</strong>
        </div>
      </div>
      <div class="shop-order-box">
        <span>Состав заказа</span>
        <strong>${escapeHtml(act.items || 'Товары DNS')}</strong>
      </div>
    </div>
  `;
  el.modalBackdrop.hidden = false;
  syncOverlayScrollLock();
  const copyBtn = document.getElementById('copyOrderCodeModalBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      copyTextSafe(act.code || '', `Код получения ${act.code || ''} скопирован`);
    });
  }
}

function handleNotifAction(item) {
  if (!item) return;
  item.read = true;
  closeNotifPopover();
  syncNotifUI();

  const act = item.action || {};
  if (act.type === 'club' && act.clubId) {
    setView('community', act.clubId);
    if (act.clubTab) {
      state.clubTab = act.clubTab;
      document.querySelectorAll('[data-club-tab]').forEach(b => b.classList.toggle('active', b.dataset.clubTab === act.clubTab));
      renderClubFeed(getActiveClub());
      setTimeout(() => {
        const tabsEl = document.getElementById('clubFeedTabs');
        if (tabsEl) tabsEl.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
    return;
  }
  if (act.type === 'award' && act.awardId) {
    openBestiaryAwardCard(act.awardId);
    return;
  }
  if (act.type === 'author') {
    setView('author');
    return;
  }
  if (act.type === 'write') {
    openCreateModal('post');
    return;
  }
  if (act.type === 'shopOrder') {
    openShopOrderModal(item);
    return;
  }
  if (act.type === 'shopPromo') {
    showToast(`Переход в магазин DNS: ${act.title || 'акция'}`);
    return;
  }
  if (act.type === 'shopBonus') {
    showToast(`Начислено +${act.amount || 850} клубкоинов за статью`);
  }
}
