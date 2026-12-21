const NAV_ITEMS = [
  ['Новости', 'assets/nav-news.svg', false],
  ['Обзоры', 'assets/nav-review.svg', false],
  ['Блоги', 'assets/nav-blog.svg', false],
  ['Поток', 'assets/nav-flow.svg', false],
  ['Вопрос-ответ', 'assets/nav-qa.svg', false],
  ['База знаний', 'assets/nav-kb.svg', false],
  ['Комьюнити', 'assets/nav-community.svg', true],
  ['Закладки', 'assets/nav-bookmark.svg', false],
  ['Калькулятор БП', 'assets/nav-calc.svg', false]
];

const CATEGORIES = ['Все', 'Игры и настолки', 'Железо и ПК', 'Хобби', 'Научпоп', 'Кулинария'];

const CLUBS = [
  {
    id: 'chip',
    title: 'Обзоры техники',
    category: 'Железо и ПК',
    bgSvg: 'assets/c-chip-bg.svg',
    iconSvg: 'assets/c-chip-icon.svg',
    coverImg: 'assets/post-intel.png',
    ringColor: '#51BCB6',
    access: 'open',
    accessLabel: 'Открытое',
    members: 24800,
    membersLabel: '24 800',
    online: 312,
    postsCount: '3 410',
    rankLabel: 'Топ-1 раздела',
    joined: true,
    popular: true,
    createdOrder: 6,
    bio: 'Крупнейшее сообщество DNS Клуба о процессорах, видеокартах, ноутбуках и сборках ПК. Публикуем реальные тесты, обзоры новинок и помогаем с подбором комплектующих.',
    curators: [
      { name: 'Isaac Clarke', role: 'Админ', avatar: 'assets/avatar-overlay.png', ring: '#51BCB6' },
      { name: 'Максим Ветров', role: 'Модератор', avatar: 'assets/header-avatar.png', ring: '#FC8507' },
      { name: 'Алина Громова', role: 'Модератор', avatar: 'assets/avatar.png', ring: '#9C72FF' }
    ],
    rules: [
      { title: '1. Подкрепляйте тесты скриншотами', body: 'При публикации результатов бенчмарков прикладывайте конфигурацию стенда и условия замера.' },
      { title: '2. Аргументированные споры без флейма', body: 'Сравнивайте железо по цене, производительности и задачам, без переходов на личности.' },
      { title: '3. Помощь новичкам в теге #сборка', body: 'Указывайте бюджет, город и задачи ПК, чтобы участники могли дать точный совет.' }
    ],
    posts: [
      {
        id: 'intel',
        title: 'Первыми в линейке Intel Nova Lake-S выйдут игровые процессоры с кешем до 144 МБ — Wccftech',
        excerpt: 'Разбираем утечку характеристик новой десктопной линейки и сравниваем ожидаемый прирост в играх.',
        image: 'assets/post-intel.png',
        author: 'Isaac Clarke',
        tag: 'Новости',
        votes: 48,
        comments: 120,
        reactions: 121,
        userVote: 0,
        pinned: true,
        type: 'feed'
      },
      {
        id: 'inwin',
        title: 'В DNS появились новые ПК-корпуса InWin DLITE, PRISM, COVALENT и W50',
        excerpt: 'Подробный разбор продуваемости, совместимости с длинными видеокартами и качества металла.',
        image: 'assets/post-inwin.png',
        author: 'Максим Ветров',
        tag: 'Обзоры',
        votes: 24,
        comments: 12,
        reactions: 19,
        userVote: 0,
        pinned: true,
        type: 'feed'
      },
      {
        id: 'asrock',
        title: 'ASRock начала готовить платы LGA 1700 к выходу новых процессоров Intel Raptor Lake NEXT',
        excerpt: 'Какие модели материнских плат получат обновление BIOS и стоит ли ждать апгрейд.',
        image: 'assets/post-asrock.png',
        author: 'Isaac Clarke',
        tag: 'Новости',
        votes: 31,
        comments: 17,
        reactions: 28,
        userVote: 0,
        pinned: true,
        type: 'feed'
      },
      {
        id: 'portal',
        title: 'У новой PlayStation Portal оказалось 128 ГБ памяти для «будущих функций»',
        excerpt: 'Sony 10 декабря выпустила на японском рынке обновленную версию PlayStation Portal, которая отличается от первой модели наличием встроенного накопителя...',
        image: 'assets/post-portal.png',
        author: 'Егор Соколов',
        tag: 'Вопросы',
        votes: 23,
        comments: 14,
        reactions: null,
        userVote: 0,
        pinned: false,
        type: 'discussions'
      },
      {
        id: 'nex',
        title: 'Консоль NEX Playground опять обошла Xbox по продажам в США на «Черную пятницу» — Circana',
        excerpt: 'Аналитик Мэт Пискателла из Circana предоставил данные о продажах игровых систем за прошлый месяц.',
        image: 'assets/post-nex.png',
        author: 'Алина Громова',
        tag: 'Новости',
        votes: 19,
        comments: 8,
        reactions: 11,
        userVote: 0,
        pinned: false,
        type: 'feed'
      }
    ],
    events: [
      { day: '18', month: 'ДЕК', title: 'Прямой эфир: Итоги года в мире видеокарт и процессоров', meta: 'Онлайн · 19:00 МСК · Ведущий: Isaac Clarke', going: true },
      { day: '24', month: 'ДЕК', title: 'Разбор пользовательских сборок до 100 000 ₽', meta: 'Онлайн · 18:30 МСК', going: false }
    ]
  },
  {
    id: 'wh40k',
    title: 'Warhamer 40 000',
    category: 'Игры и настолки',
    bgSvg: 'assets/c-wh-bg.svg',
    iconSvg: 'assets/c-wh-icon.svg',
    coverImg: 'assets/cover.png',
    ringColor: '#9C72FF',
    access: 'open',
    accessLabel: 'Открытое',
    members: 18400,
    membersLabel: '18 400',
    online: 240,
    postsCount: '1 420',
    rankLabel: 'Топ-2 раздела',
    joined: true,
    popular: true,
    createdOrder: 5,
    bio: 'Лор, покрас миниатюр, обзоры книг Black Library, турнирные ростеры и обсуждение видеоигр по вселенной Warhammer 40 000.',
    curators: [
      { name: 'Isaac Clarke', role: 'Админ', avatar: 'assets/avatar-overlay.png', ring: '#9C72FF' },
      { name: 'Сергей Волков', role: 'Модератор', avatar: 'assets/header-avatar.png', ring: '#51BCB6' }
    ],
    rules: [
      { title: '1. Спойлеры к новым книгам под тег', body: 'Используйте предупреждение о спойлерах в заголовке в первые 2 недели после релиза.' },
      { title: '2. Указывайте масштаб и краски в работах', body: 'Помогает новичкам повторять приёмы покраса.' }
    ],
    posts: [
      {
        id: 'wh1',
        title: 'Гайд по быстрому покрасу отряда космодесанта методом Slapchop за один вечер',
        excerpt: 'Пошаговый разбор грунтов, контрастных красок и финальных высветлений для новичков.',
        image: 'assets/post-witch.png',
        author: 'Сергей Волков',
        tag: 'Гайды',
        votes: 64,
        comments: 29,
        reactions: 45,
        userVote: 1,
        pinned: true,
        type: 'feed'
      }
    ],
    events: [
      { day: '20', month: 'ДЕК', title: 'Онлайн-конкурс покраса миниатюр «Зимний рубеж»', meta: 'Приём работ до 20 декабря', going: false }
    ]
  },
  {
    id: 'cat',
    title: 'Коточетверг',
    category: 'Хобби',
    bgSvg: 'assets/c-cat-bg.svg',
    iconSvg: 'assets/c-cat-icon.svg',
    coverImg: 'assets/post-witch.png',
    ringColor: '#FC8507',
    access: 'open',
    accessLabel: 'Открытое',
    members: 31200,
    membersLabel: '31 200',
    online: 418,
    postsCount: '5 890',
    rankLabel: 'Хит Клуба',
    joined: true,
    popular: true,
    createdOrder: 1,
    bio: 'Тёплое ламповое сообщество DNS Клуба: делимся фотографиями своих питомцев, обсуждаем уход, корма и забавные истории каждый четверг и не только.',
    curators: [
      { name: 'Дарья Ким', role: 'Админ', avatar: 'assets/avatar.png', ring: '#FC8507' }
    ],
    rules: [
      { title: '1. Только свои фото или указание источника', body: 'Публикуйте истории про своих питомцев.' }
    ],
    posts: [
      {
        id: 'c1',
        title: 'Почему коты так любят тёплые верхние крышки системных блоков и как защитить ПК от шерсти',
        excerpt: 'Подборка пылевых фильтров и рабочих лайфхаков от участников сообщества.',
        image: 'assets/post-inwin.png',
        author: 'Дарья Ким',
        tag: 'Подборки',
        votes: 112,
        comments: 44,
        reactions: 89,
        userVote: 0,
        pinned: true,
        type: 'feed'
      }
    ],
    events: []
  },
  {
    id: 'dice',
    title: 'Игры и настолки',
    category: 'Игры и настолки',
    bgSvg: 'assets/c-dice-bg.svg',
    iconSvg: 'assets/c-dice-icon.svg',
    coverImg: 'assets/post-nex.png',
    ringColor: '#449AFF',
    access: 'open',
    accessLabel: 'Открытое',
    members: 15900,
    membersLabel: '15 900',
    online: 185,
    postsCount: '2 110',
    rankLabel: 'Топ-4 раздела',
    joined: false,
    popular: true,
    createdOrder: 3,
    bio: 'Обзоры видеоигр, настольных игр, поиск пати на вечер и обсуждение инди-релизов.',
    curators: [
      { name: 'Isaac Clarke', role: 'Админ', avatar: 'assets/avatar-overlay.png', ring: '#449AFF' }
    ],
    rules: [
      { title: '1. Без спойлеров к сюжетам новинок', body: 'Помечайте сюжетные разборы тегом.' }
    ],
    posts: [
      {
        id: 'd1',
        title: 'Вернусь к обсуждению фильмов/мультфильмов и игровых экранизаций',
        excerpt: 'Сходил сегодня на «Ведьмин лес», легкое приятное фэнтези, хоть и 18+. Делюсь впечатлениями без спойлеров.',
        image: 'assets/post-witch.png',
        author: 'Isaac Clarke',
        tag: 'Обзоры',
        votes: 19,
        comments: 17,
        reactions: 14,
        userVote: 0,
        pinned: true,
        type: 'feed'
      }
    ],
    events: []
  },
  {
    id: 'pot',
    title: 'Рецепты',
    category: 'Кулинария',
    bgSvg: 'assets/c-pot-bg.svg',
    iconSvg: 'assets/c-pot-icon.svg',
    coverImg: 'assets/cover.png',
    ringColor: '#3DBE8C',
    access: 'open',
    accessLabel: 'Открытое',
    members: 9400,
    membersLabel: '9 400',
    online: 76,
    postsCount: '740',
    rankLabel: 'Активный рост',
    joined: false,
    popular: true,
    createdOrder: 4,
    bio: 'Проверенные рецепты, обзоры кухонной техники (мультиварки, грили, кофемашины) и кулинарные эксперименты.',
    curators: [
      { name: 'Ольга Белова', role: 'Админ', avatar: 'assets/avatar.png', ring: '#3DBE8C' }
    ],
    rules: [
      { title: '1. Указывайте граммовки и время готовки', body: 'Так рецепт легко повторить.' }
    ],
    posts: [],
    events: []
  },
  {
    id: 'atom',
    title: 'Научпоп',
    category: 'Научпоп',
    bgSvg: 'assets/c-atom-bg.svg',
    iconSvg: 'assets/c-atom-icon.svg',
    coverImg: 'assets/post-portal.png',
    ringColor: '#E85D4C',
    access: 'private',
    accessLabel: 'Закрытое',
    members: 12300,
    membersLabel: '12 300',
    online: 142,
    postsCount: '1 050',
    rankLabel: 'Выбор редакции',
    joined: false,
    popular: true,
    createdOrder: 2,
    bio: 'Космос, физика, биология, нейротехнологии и разборы научных открытий понятным языком.',
    curators: [
      { name: 'Илья Новиков', role: 'Админ', avatar: 'assets/header-avatar.png', ring: '#E85D4C' }
    ],
    rules: [
      { title: '1. Ссылки на первоисточники', body: 'Добавляйте ссылку на статью или исследование.' }
    ],
    posts: [],
    events: []
  },
  {
    id: 'overclock',
    title: 'Разгон и моддинг',
    category: 'Железо и ПК',
    bgSvg: 'assets/c-chip-bg.svg',
    iconSvg: 'assets/c-chip-icon.svg',
    coverImg: 'assets/post-asrock.png',
    ringColor: '#FC8507',
    access: 'open',
    accessLabel: 'Открытое',
    members: 8900,
    membersLabel: '8 900',
    online: 94,
    postsCount: '1 120',
    rankLabel: 'Топ-3 раздела',
    joined: false,
    popular: false,
    createdOrder: 7,
    bio: 'Кастомное СЖО, тайминги оперативной памяти, андервольтинг видеокарт и аккуратный кабель-менеджмент в любых корпусах.',
    curators: [
      { name: 'Максим Ветров', role: 'Админ', avatar: 'assets/header-avatar.png', ring: '#FC8507' }
    ],
    rules: [
      { title: '1. Указывайте напряжения и температуры', body: 'Так проще оценить безопасность настроек.' }
    ],
    posts: [],
    events: []
  },
  {
    id: 'laptops',
    title: 'Ноутбуки и портатив',
    category: 'Железо и ПК',
    bgSvg: 'assets/c-chip-bg.svg',
    iconSvg: 'assets/c-chip-icon.svg',
    coverImg: 'assets/post-inwin.png',
    ringColor: '#449AFF',
    access: 'open',
    accessLabel: 'Открытое',
    members: 7600,
    membersLabel: '7 600',
    online: 68,
    postsCount: '890',
    rankLabel: 'Активный рост',
    joined: true,
    popular: false,
    createdOrder: 8,
    bio: 'Выбор игровых и рабочих ноутбуков, мини-ПК, портативных консолей, зарядных станций и внешних видеокарт.',
    curators: [
      { name: 'Алина Громова', role: 'Админ', avatar: 'assets/avatar.png', ring: '#449AFF' }
    ],
    rules: [
      { title: '1. Пишите задачи и бюджет', body: 'Уточняйте вес, автономность и нужную диагональ экрана.' }
    ],
    posts: [],
    events: []
  },
  {
    id: 'indie',
    title: 'Инди-игры и ретро',
    category: 'Игры и настолки',
    bgSvg: 'assets/c-dice-bg.svg',
    iconSvg: 'assets/c-dice-icon.svg',
    coverImg: 'assets/post-portal.png',
    ringColor: '#9C72FF',
    access: 'open',
    accessLabel: 'Открытое',
    members: 6800,
    membersLabel: '6 800',
    online: 82,
    postsCount: '940',
    rankLabel: 'Выбор редакции',
    joined: false,
    popular: false,
    createdOrder: 9,
    bio: 'Пиксель-арт, рогалики, метроидвании, классика 90-х и 2000-х, эмуляция и находки с инди-фестивалей.',
    curators: [
      { name: 'Сергей Волков', role: 'Админ', avatar: 'assets/header-avatar.png', ring: '#9C72FF' }
    ],
    rules: [
      { title: '1. Без ссылок на пиратские ресурсы', body: 'Обсуждаем игры, обзоры и легальные способы запуска.' }
    ],
    posts: [],
    events: []
  },
  {
    id: 'esports',
    title: 'Киберспорт и турниры',
    category: 'Игры и настолки',
    bgSvg: 'assets/c-wh-bg.svg',
    iconSvg: 'assets/c-wh-icon.svg',
    coverImg: 'assets/post-nex.png',
    ringColor: '#E85D4C',
    access: 'open',
    accessLabel: 'Открытое',
    members: 11200,
    membersLabel: '11 200',
    online: 165,
    postsCount: '1 340',
    rankLabel: 'Топ-5 раздела',
    joined: false,
    popular: false,
    createdOrder: 10,
    bio: 'Расписание мейджоров, разборы матчей по CS2, Dota 2 и Valorant, обсуждение киберспортивных девайсов и команд.',
    curators: [
      { name: 'Егор Соколов', role: 'Админ', avatar: 'assets/avatar-overlay.png', ring: '#E85D4C' }
    ],
    rules: [
      { title: '1. Уважайте чужие команды', body: 'Болеем эмоционально, но без оскорблений.' }
    ],
    posts: [],
    events: []
  },
  {
    id: 'diy3d',
    title: '3D-печать и DIY',
    category: 'Хобби',
    bgSvg: 'assets/c-atom-bg.svg',
    iconSvg: 'assets/c-atom-icon.svg',
    coverImg: 'assets/post-inwin.png',
    ringColor: '#3DBE8C',
    access: 'open',
    accessLabel: 'Открытое',
    members: 5400,
    membersLabel: '5 400',
    online: 51,
    postsCount: '620',
    rankLabel: 'Новинка',
    joined: true,
    popular: false,
    createdOrder: 11,
    bio: 'Настройка FDM и фотополимерных принтеров, выбор пластика, полезные модели для дома и пайка электроники.',
    curators: [
      { name: 'Илья Новиков', role: 'Админ', avatar: 'assets/header-avatar.png', ring: '#3DBE8C' }
    ],
    rules: [
      { title: '1. Делитесь профилем печати', body: 'Прикладывайте сопло, слой и тип филамента.' }
    ],
    posts: [],
    events: []
  },
  {
    id: 'photo',
    title: 'Фото и видеосъёмка',
    category: 'Хобби',
    bgSvg: 'assets/c-cat-bg.svg',
    iconSvg: 'assets/c-cat-icon.svg',
    coverImg: 'assets/post-witch.png',
    ringColor: '#51BCB6',
    access: 'open',
    accessLabel: 'Открытое',
    members: 6100,
    membersLabel: '6 100',
    online: 47,
    postsCount: '780',
    rankLabel: 'Активный рост',
    joined: false,
    popular: false,
    createdOrder: 12,
    bio: 'Обзоры беззеркалок, объективов, света и микрофонов. Разбираем композицию, цветокоррекцию и монтаж.',
    curators: [
      { name: 'Дарья Ким', role: 'Админ', avatar: 'assets/avatar.png', ring: '#51BCB6' }
    ],
    rules: [
      { title: '1. Указывайте камеру и EXIF', body: 'Так другим проще учиться на ваших снимках.' }
    ],
    posts: [],
    events: []
  },
  {
    id: 'coffee',
    title: 'Кофе и бариста',
    category: 'Кулинария',
    bgSvg: 'assets/c-pot-bg.svg',
    iconSvg: 'assets/c-pot-icon.svg',
    coverImg: 'assets/cover.png',
    ringColor: '#FC8507',
    access: 'open',
    accessLabel: 'Открытое',
    members: 4900,
    membersLabel: '4 900',
    online: 38,
    postsCount: '510',
    rankLabel: 'Уютный клуб',
    joined: false,
    popular: false,
    createdOrder: 13,
    bio: 'Рожковые и автоматические кофемашины, воронка V60, выбор зерна, помол и рецепты сезонных напитков дома.',
    curators: [
      { name: 'Ольга Белова', role: 'Админ', avatar: 'assets/avatar.png', ring: '#FC8507' }
    ],
    rules: [
      { title: '1. Делитесь параметрами заваривания', body: 'Помол, температура воды и соотношение кофе к воде.' }
    ],
    posts: [],
    events: []
  },
  {
    id: 'smarthome',
    title: 'Умный дом и IoT',
    category: 'Научпоп',
    bgSvg: 'assets/c-atom-bg.svg',
    iconSvg: 'assets/c-atom-icon.svg',
    coverImg: 'assets/post-intel.png',
    ringColor: '#449AFF',
    access: 'open',
    accessLabel: 'Открытое',
    members: 8200,
    membersLabel: '8 200',
    online: 73,
    postsCount: '960',
    rankLabel: 'Топ-2 раздела',
    joined: true,
    popular: false,
    createdOrder: 14,
    bio: 'Home Assistant, Zigbee-датчики, сценарии освещения, автоматизация климата и голосовые помощники без облаков.',
    curators: [
      { name: 'Isaac Clarke', role: 'Админ', avatar: 'assets/avatar-overlay.png', ring: '#449AFF' }
    ],
    rules: [
      { title: '1. Схемы и YAML под спойлер', body: 'Прикрепляйте понятные комментарии к сценариям.' }
    ],
    posts: [],
    events: []
  },
  {
    id: 'space',
    title: 'Космос и астрономия',
    category: 'Научпоп',
    bgSvg: 'assets/c-atom-bg.svg',
    iconSvg: 'assets/c-atom-icon.svg',
    coverImg: 'assets/cover.png',
    ringColor: '#9C72FF',
    access: 'open',
    accessLabel: 'Открытое',
    members: 5700,
    membersLabel: '5 700',
    online: 44,
    postsCount: '430',
    rankLabel: 'Новинка',
    joined: false,
    popular: false,
    createdOrder: 15,
    bio: 'Запуски ракет, телескопы, астрофотография ночного неба, миссии на Луну и Марс, разборы свежих данных с орбиты.',
    curators: [
      { name: 'Илья Новиков', role: 'Админ', avatar: 'assets/header-avatar.png', ring: '#9C72FF' }
    ],
    rules: [
      { title: '1. Указывайте источник новости', body: 'Ссылки на NASA, ESA, Роскосмос или научные публикации.' }
    ],
    posts: [],
    events: []
  }
];

const state = {
  view: 'catalog',
  prevView: 'catalog',
  activeClubId: 'chip',
  category: 'Все',
  access: 'all',
  sort: 'popular',
  search: '',
  clubTab: 'feed',
  clubTag: 'Все',
  clubSort: 'popular',
  activeArticleId: 'a-intel',
  articlePrevView: 'author'
};

const el = {
  appRoot: document.getElementById('appRoot'),
  sideNav: document.getElementById('sideNav'),
  navScrim: document.getElementById('navScrim'),
  navList: document.getElementById('navList'),
  viewCatalog: document.getElementById('viewCatalog'),
  viewCommunity: document.getElementById('viewCommunity'),
  viewAuthor: document.getElementById('viewAuthor'),
  viewAuthorAnalytics: document.getElementById('viewAuthorAnalytics'),
  viewNotifications: document.getElementById('viewNotifications'),
  viewArticle: document.getElementById('viewArticle'),
  articleContentSlot: document.getElementById('articleContentSlot'),
  articleCommentsRoot: document.getElementById('articleCommentsRoot'),
  notifAnchor: document.getElementById('notifAnchor'),
  notifBellBtn: document.getElementById('notifBellBtn'),
  notifBellBadge: document.getElementById('notifBellBadge'),
  notifPopover: document.getElementById('notifPopover'),
  headerAvatarBtn: document.getElementById('headerAvatarBtn'),
  categoryTabs: document.getElementById('categoryTabs'),
  accessTags: document.getElementById('accessTags'),
  popularClubsSection: document.getElementById('popularClubsSection'),
  otherClubsSection: document.getElementById('otherClubsSection'),
  clubsPopularGrid: document.getElementById('clubsPopularGrid'),
  clubsListGrid: document.getElementById('clubsListGrid'),
  catalogEmpty: document.getElementById('catalogEmpty'),
  catalogSearchInput: document.getElementById('catalogSearchInput'),
  catalogSortBtn: document.getElementById('catalogSortBtn'),
  catalogSortMenu: document.getElementById('catalogSortMenu'),
  catalogSortLabel: document.getElementById('catalogSortLabel'),
  modalBackdrop: document.getElementById('modalBackdrop'),
  modalDialog: document.getElementById('modalDialog'),
  modalDefaultHead: document.getElementById('modalDefaultHead'),
  modalTitle: document.getElementById('modalTitle'),
  modalSubtitle: document.getElementById('modalSubtitle'),
  modalBody: document.getElementById('modalBody'),
  toast: document.getElementById('toast')
};

function formatCompact(n) {
  const val = typeof n === 'string' ? Number(n.replace(/\s+/g, '')) : Number(n);
  if (!Number.isFinite(val)) return String(n);
  if (val >= 1000) {
    const rounded = Math.round((val / 1000) * 10) / 10;
    return `${rounded % 1 === 0 ? rounded.toFixed(0) : rounded.toFixed(1)}k`;
  }
  return String(val);
}

function showToast(msg) {
  el.toast.textContent = msg;
  el.toast.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.toast.classList.remove('show'), 2400);
}

function getActiveClub() {
  return CLUBS.find(c => c.id === state.activeClubId) || CLUBS[0];
}

function renderSidebarNav() {
  el.navList.innerHTML = NAV_ITEMS.map(([label, icon, active]) => `
    <button type="button" class="nav-item${active ? ' active' : ''}" data-nav-label="${label}">
      <img src="${icon}" alt="" width="24" height="24" />
      <span class="nav-label">${label}</span>
    </button>
  `).join('');
}

function setView(view, clubId = null) {
  if (view === 'notifications' && state.view !== 'notifications') {
    state.prevView = state.view;
  }
  state.view = view;
  if (clubId) state.activeClubId = clubId;

  if (typeof closeNotifPopover === 'function') closeNotifPopover();

  el.viewCatalog.classList.toggle('is-active', view === 'catalog');
  el.viewCommunity.classList.toggle('is-active', view === 'community');
  el.viewAuthor.classList.toggle('is-active', view === 'author');
  if (el.viewAuthorAnalytics) {
    el.viewAuthorAnalytics.classList.toggle('is-active', view === 'author-analytics');
  }
  if (el.viewNotifications) {
    el.viewNotifications.classList.toggle('is-active', view === 'notifications');
  }
  if (el.viewArticle) {
    el.viewArticle.classList.toggle('is-active', view === 'article');
  }
  el.headerAvatarBtn.classList.toggle(
    'is-active',
    view === 'author' || view === 'author-analytics' || (view === 'article' && state.articlePrevView === 'author')
  );

  if (typeof commentsWidgetHandle !== 'undefined' && commentsWidgetHandle) {
    commentsWidgetHandle.setActive(view === 'article');
  }

  document.querySelectorAll('.view-switch button').forEach(b => {
    b.classList.toggle('active', b.dataset.viewTarget === view);
  });

  if (view === 'catalog') {
    renderCatalog();
  } else if (view === 'community') {
    renderCommunityPage();
  } else if (view === 'author-analytics') {
    if (typeof renderAuthorAnalyticsPage === 'function') renderAuthorAnalyticsPage();
  } else if (view === 'notifications') {
    if (typeof renderNotificationsPage === 'function') renderNotificationsPage();
  } else if (view === 'article') {
    if (typeof renderArticlePage === 'function') renderArticlePage();
  } else {
    renderAuthorPage();
  }
  closeMobileMenu();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

const WIDGET_OVERLAY_SELECTOR = '.dns-confirm-modal-overlay, .dns-photo-lightbox, .dns-sheet__veil';
let isPageScrollLocked = false;

function hasActiveOverlay() {
  const modalOpen = Boolean(el.modalBackdrop && !el.modalBackdrop.hidden);
  const mobileMenuOpen = Boolean(
    (el.navScrim && !el.navScrim.hidden) ||
    (el.sideNav && el.sideNav.classList.contains('open'))
  );
  const widgetOverlayOpen = Boolean(document.querySelector(WIDGET_OVERLAY_SELECTOR));
  return modalOpen || mobileMenuOpen || widgetOverlayOpen;
}

function syncOverlayScrollLock() {
  const shouldLock = hasActiveOverlay();
  if (shouldLock === isPageScrollLocked) return;
  isPageScrollLocked = shouldLock;

  if (shouldLock) {
    const scrollbarWidth = Math.max(0, window.innerWidth - document.documentElement.clientWidth);
    document.documentElement.style.setProperty('--scrollbar-comp', `${scrollbarWidth}px`);
    document.documentElement.classList.add('is-scroll-locked');
    document.body.classList.add('is-scroll-locked');
  } else {
    document.documentElement.classList.remove('is-scroll-locked');
    document.body.classList.remove('is-scroll-locked');
    document.documentElement.style.removeProperty('--scrollbar-comp');
  }
}

function closeMobileMenu() {
  el.appRoot.classList.remove('menu-open');
  el.sideNav.classList.remove('open');
  el.navScrim.hidden = true;
  syncOverlayScrollLock();
}

/* ==================== CATALOG ==================== */
function renderCategoryTabs() {
  el.categoryTabs.innerHTML = CATEGORIES.map(cat => {
    const count = cat === 'Все'
      ? CLUBS.length
      : CLUBS.filter(c => c.category === cat).length;
    return `
      <button type="button" class="tab${state.category === cat ? ' active' : ''}" data-cat="${cat}">
        ${cat}<span class="tab-count">${count}</span>
      </button>
    `;
  }).join('');
}

function renderCatalog() {
  const q = state.search.trim().toLowerCase();
  let list = CLUBS.filter(c => {
    if (state.category !== 'Все' && c.category !== state.category) return false;
    if (state.access === 'joined' && !c.joined) return false;
    if (q) {
      const hay = `${c.title} ${c.bio} ${c.category}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (state.sort === 'popular') list.sort((a, b) => b.members - a.members);
  if (state.sort === 'new') list.sort((a, b) => b.createdOrder - a.createdOrder);

  el.catalogEmpty.hidden = list.length > 0;

  const popularList = list.filter(c => c.popular);
  const otherList = list.filter(c => !c.popular);

  el.popularClubsSection.hidden = popularList.length === 0;
  el.otherClubsSection.hidden = otherList.length === 0;

  el.clubsPopularGrid.innerHTML = popularList.map(club => `
    <article class="club-card" data-open-club="${club.id}">
      <div class="club-card-cover">
        <img class="bg-photo" src="${club.coverImg}" alt="" />
        <span class="club-badge">${club.category}</span>
        <div class="club-cover-stats">
          <span class="club-stat-badge" title="Участников" aria-label="${formatCompact(club.members)} участников">
            <img src="assets/users.svg" alt="" width="14" height="14" />
            <span>${formatCompact(club.members)}</span>
          </span>
          <span class="club-stat-badge" title="Публикаций" aria-label="${formatCompact(club.postsCount)} публикаций">
            <img src="assets/blog.svg" alt="" width="14" height="14" />
            <span>${formatCompact(club.postsCount)}</span>
          </span>
        </div>
      </div>
      <div class="club-card-body">
        <div class="club-card-top">
          <div class="comm-avatar-lg">
            ${club.customAvatar
              ? `<img class="club-custom-avatar" src="${club.customAvatar}" alt="${club.title}" />`
              : `<img class="bg" src="${club.bgSvg}" alt="" /><img class="fg" src="${club.iconSvg}" alt="" />`}
          </div>
          <h3 class="club-card-title">${club.title}</h3>
        </div>
        <p class="club-card-desc">${club.bio}</p>
        <button type="button" class="club-join-mini club-card-join${club.joined ? ' is-joined' : ''}" data-join-club="${club.id}">
          ${club.joined ? 'Отписаться' : 'Подписаться'}
        </button>
      </div>
    </article>
  `).join('');

  el.clubsListGrid.innerHTML = otherList.map(club => `
    <article class="club-row-card" data-open-club="${club.id}">
      <div class="club-row-top">
        <div class="club-row-avatar">
          ${club.customAvatar
            ? `<img class="club-custom-avatar" src="${club.customAvatar}" alt="${club.title}" />`
            : `<img class="bg" src="${club.bgSvg}" alt="" /><img class="fg" src="${club.iconSvg}" alt="" />`}
        </div>
        <div class="club-row-info">
          <span class="club-row-cat">${club.category}</span>
          <h3 class="club-row-title">${club.title}</h3>
        </div>
      </div>
      <p class="club-row-desc">${club.bio}</p>
      <div class="club-row-meta">
        <div class="club-row-stats">
          <span class="club-row-stat" title="Участников" aria-label="${formatCompact(club.members)} участников">
            <img src="assets/users.svg" alt="" width="14" height="14" />
            <span>${formatCompact(club.members)}</span>
          </span>
          <span class="club-row-stat" title="Публикаций" aria-label="${formatCompact(club.postsCount)} публикаций">
            <img src="assets/blog.svg" alt="" width="14" height="14" />
            <span>${formatCompact(club.postsCount)}</span>
          </span>
        </div>
        <button type="button" class="club-join-mini${club.joined ? ' is-joined' : ''}" data-join-club="${club.id}">
          ${club.joined ? 'Отписаться' : 'Подписаться'}
        </button>
      </div>
    </article>
  `).join('');
}

/* ==================== COMMUNITY PAGE ==================== */
function renderCommunityPage() {
  const club = getActiveClub();
  document.getElementById('crumbCategory').textContent = club.category;
  document.getElementById('crumbTitle').textContent = club.title;
  document.getElementById('clubHeroCover').src = club.coverImg;
  document.getElementById('clubHeroRing').style.background = club.ringColor;
  document.getElementById('clubHeroAvatar').innerHTML = club.customAvatar
    ? `<img class="club-custom-avatar" src="${club.customAvatar}" alt="${club.title}" />`
    : `<img class="bg" src="${club.bgSvg}" alt="" /><img class="fg" src="${club.iconSvg}" alt="" />`;
  document.getElementById('clubTitle').textContent = club.title;
  document.getElementById('clubMembersVal').textContent = formatCompact(club.members);
  document.getElementById('clubPostsVal').textContent = formatCompact(club.postsCount);
  document.getElementById('clubRankVal').textContent = club.rankLabel;
  document.getElementById('clubBio').textContent = club.bio;

  const joinBtn = document.getElementById('clubJoinBtn');
  joinBtn.textContent = club.joined ? 'Отписаться' : 'Подписаться';
  joinBtn.classList.toggle('is-joined', club.joined);

  document.getElementById('curatorsList').innerHTML = club.curators.map(cur => `
    <div class="curator-row">
      <span class="mini-ring" style="background:${cur.ring}">
        <img class="mini-avatar" src="${cur.avatar}" alt="${cur.name}" width="32" height="32" />
      </span>
      <div>
        <div class="curator-name">${cur.name}</div>
        <div class="curator-role">${cur.role}</div>
      </div>
    </div>
  `).join('');

  document.getElementById('rulesCountPill').textContent = `${club.rules.length} правила`;
  document.getElementById('rulesList').innerHTML = club.rules.map((r, i) => `
    <div class="rule-item${i === 0 ? ' open' : ''}">
      <button type="button" class="rule-btn">
        <span>${r.title}</span>
        <span>▾</span>
      </button>
      <div class="rule-body">${r.body}</div>
    </div>
  `).join('');

  const pinned = club.posts.filter(p => p.pinned);
  document.getElementById('pinnedGrid').innerHTML = pinned.length
    ? pinned.map(p => `
      <article class="card">
        <div class="card-photo">
          <img src="${p.image}" alt="" />
          <button type="button" class="pin-btn on" data-pin-post="${p.id}" title="Открепить" aria-label="Открепить">${PIN_ICON_SVG}</button>
        </div>
        <div class="card-body">
          <h3>${p.title}</h3>
          ${renderActionsHtml(p)}
        </div>
      </article>
    `).join('')
    : '<div class="empty">Закреплённых публикаций пока нет.</div>';

  const topicTags = ['Все', ...new Set(club.posts.map(p => p.tag))];
  document.getElementById('clubTopicTags').innerHTML = topicTags.map(t => `
    <button type="button" class="tag${state.clubTag === t ? ' active' : ''}" data-club-tag="${t}">${t}</button>
  `).join('');

  renderClubFeed(club);
}

function renderActionsHtml(p) {
  return `
    <div class="actions">
      <div class="vote">
        <button type="button" class="${p.userVote === 1 ? 'on-up' : ''}" data-vote="${p.id}:1" aria-label="Плюс">
          <img src="assets/chevron-up.svg" alt="" width="20" height="20" />
        </button>
        <span>${formatCompact(p.votes)}</span>
        <button type="button" class="${p.userVote === -1 ? 'on-down' : ''}" data-vote="${p.id}:-1" aria-label="Минус">
          <img src="assets/chevron-down.svg" alt="" width="20" height="20" />
        </button>
      </div>
      <button type="button" class="react" aria-label="Комментарии">
        <img src="assets/chat.svg" alt="" width="20" height="20" />
        <span>${formatCompact(p.comments)}</span>
      </button>
      ${p.reactions != null
        ? `<button type="button" class="react" aria-label="Реакции"><img src="assets/emoji.png" alt="" width="20" height="20" /><span>${formatCompact(p.reactions)}</span></button>`
        : `<button type="button" class="react icon-only" aria-label="Реакции"><img src="assets/smile.svg" alt="" width="20" height="20" /></button>`}
    </div>
  `;
}

function renderClubFeed(club) {
  const container = document.getElementById('clubFeedList');
  if (state.clubTab === 'events') {
    container.innerHTML = club.events.length
      ? club.events.map((ev, i) => `
        <div class="event-row">
          <div class="event-date"><strong>${ev.day}</strong><span>${ev.month}</span></div>
          <div style="flex:1">
            <h3 style="margin:0 0 4px;font-size:18px;">${ev.title}</h3>
            <div style="font-size:14px;color:var(--text-secondary)">${ev.meta}</div>
          </div>
          <button type="button" class="primary-btn${ev.going ? ' is-joined' : ''}" data-toggle-ev="${i}">
            ${ev.going ? 'Вы идёте' : 'Пойду'}
          </button>
        </div>
      `).join('')
      : '<div class="empty">Ближайших событий пока нет.</div>';
    return;
  }

  if (state.clubTab === 'members') {
    container.innerHTML = `
      <div class="members-grid">
        ${club.curators.map(cur => `
          <div class="panel" style="padding:16px;">
            <div class="curator-row">
              <span class="mini-ring" style="background:${cur.ring}">
                <img class="mini-avatar" src="${cur.avatar}" alt="${cur.name}" width="32" height="32" />
              </span>
              <div>
                <div class="curator-name">${cur.name}</div>
                <div class="curator-role">${cur.role}</div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
    return;
  }

  let posts = club.posts.filter(p => {
    if (state.clubTab === 'discussions' && p.type !== 'discussions') return false;
    if (state.clubTag !== 'Все' && p.tag !== state.clubTag) return false;
    return true;
  });
  if (state.clubSort === 'popular') posts = [...posts].sort((a, b) => b.votes - a.votes);

  container.innerHTML = posts.length
    ? posts.map(p => `
      <article class="row">
        <div class="row-photo">
          <img src="${p.image}" alt="" />
        </div>
        <div class="row-body">
          <div class="post-meta-line">
            <strong>${p.author}</strong>
            <span class="post-tag-chip">${p.tag}</span>
          </div>
          <h3>${p.title}</h3>
          ${p.excerpt ? `<p>${p.excerpt}</p>` : ''}
          ${renderActionsHtml(p)}
        </div>
      </article>
    `).join('')
    : '<div class="empty">По выбранным фильтрам публикаций пока нет.</div>';
}

/* ==================== MODALS ==================== */
const POST_TYPES = [
  { id: 'short', label: 'Небольшой пост', tag: 'Пост', hint: 'Быстрая заметка, вопрос или мысль' },
  { id: 'review', label: 'Обзор', tag: 'Обзоры', hint: 'Тесты, сравнения и разбор устройств' },
  { id: 'news', label: 'Новость', tag: 'Новости', hint: 'Анонсы, релизы и свежие события' },
  { id: 'blog', label: 'Блог', tag: 'Блоги', hint: 'Личный опыт, гайд или история' }
];

let postEditorInstance = null;
let pickerOutsideHandler = null;
let activeCardCleanup = null;

function closeModal() {
  if (activeCardCleanup) {
    try { activeCardCleanup(); } catch {}
    activeCardCleanup = null;
  }
  if (postEditorInstance && typeof postEditorInstance.destroy === 'function') {
    try { postEditorInstance.destroy(); } catch {}
  }
  postEditorInstance = null;
  if (pickerOutsideHandler) {
    document.removeEventListener('click', pickerOutsideHandler);
    pickerOutsideHandler = null;
  }
  el.modalBackdrop.hidden = true;
  el.modalBackdrop.classList.remove('is-fullscreen-backdrop', 'is-award-showcase');
  el.modalDialog.className = 'modal narrow';
  el.modalDefaultHead.hidden = false;
  el.modalBody.innerHTML = '';
  syncOverlayScrollLock();
}

function renderClubMiniAvatarHtml(club) {
  if (!club) {
    return `<span class="comm-picker-avatar-none"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></span>`;
  }
  if (club.customAvatar) {
    return `<img class="bg" src="${club.customAvatar}" alt="" />`;
  }
  return `<img class="bg" src="${club.bgSvg}" alt="" /><img class="fg" src="${club.iconSvg}" alt="" />`;
}

function buildEditorJsTools() {
  const tools = {};
  if (window.Header) {
    tools.header = {
      class: window.Header,
      inlineToolbar: true,
      config: { placeholder: 'Заголовок раздела', levels: [2, 3], defaultLevel: 2 }
    };
  }
  const ListClass = window.List || window.EditorjsList;
  if (ListClass) {
    tools.list = { class: ListClass, inlineToolbar: true };
  }
  if (window.Quote) {
    tools.quote = {
      class: window.Quote,
      inlineToolbar: true,
      config: { quotePlaceholder: 'Текст цитаты', captionPlaceholder: 'Автор или источник' }
    };
  }
  if (window.CodeTool) {
    tools.code = {
      class: window.CodeTool,
      config: { placeholder: 'Вставьте фрагмент кода...' }
    };
  }
  if (window.Delimiter) {
    tools.delimiter = window.Delimiter;
  }
  if (window.ImageTool) {
    tools.image = {
      class: window.ImageTool,
      config: {
        uploader: {
          uploadByFile(file) {
            return Promise.resolve({ success: 1, file: { url: URL.createObjectURL(file) } });
          },
          uploadByUrl(url) {
            return Promise.resolve({ success: 1, file: { url } });
          }
        }
      }
    };
  }
  return tools;
}

function stripHtmlTags(html) {
  const tmp = document.createElement('div');
  tmp.innerHTML = String(html || '');
  return (tmp.textContent || tmp.innerText || '').replace(/\s+/g, ' ').trim();
}

function extractPostSummary(blocks) {
  let excerpt = '';
  let firstImage = '';
  for (const block of blocks || []) {
    if (!excerpt && (block.type === 'paragraph' || block.type === 'header' || block.type === 'quote')) {
      const text = stripHtmlTags(block.data?.text);
      if (text) excerpt = text;
    }
    if (!firstImage && block.type === 'image' && block.data?.file?.url) {
      firstImage = block.data.file.url;
    }
    if (excerpt && firstImage) break;
  }
  return { excerpt, firstImage };
}

function openCreateModal(mode) {
  closeModal();
  el.modalBackdrop.hidden = false;
  syncOverlayScrollLock();
  if (mode === 'club') {
    el.modalDialog.className = 'modal narrow';
    el.modalDefaultHead.hidden = false;
    el.modalTitle.textContent = 'Создать сообщество';
    el.modalSubtitle.textContent = 'Новый раздел на DNS Клубе';
    let draftAvatarUrl = '';
    let draftCoverUrl = '';
    el.modalBody.innerHTML = `
      <form id="createClubForm">
        <div class="upload-grid">
          <label class="upload-box" id="avatarUploadBox">
            <input type="file" accept="image/*" id="clubAvatarInput" />
            <div id="avatarPreviewWrap">
              <div class="upload-box-title">Аватарка</div>
              <div class="upload-box-hint">PNG, JPG или SVG</div>
            </div>
          </label>
          <label class="upload-box" id="coverUploadBox">
            <input type="file" accept="image/*" id="clubCoverInput" />
            <div id="coverPreviewWrap" style="width:100%">
              <div class="upload-box-title">Фон (обложка)</div>
              <div class="upload-box-hint">Рекомендуем 16:9</div>
            </div>
          </label>
        </div>
        <div class="field">
          <label>Название сообщества</label>
          <input required name="title" placeholder="Например: Аудиофилы и Hi-Fi" />
        </div>
        <div class="field">
          <label>Категория</label>
          <select name="category">
            ${CATEGORIES.filter(c => c !== 'Все').map(c => `<option>${c}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>Описание</label>
          <textarea required name="bio" rows="3" placeholder="О чём ваше сообщество?"></textarea>
        </div>
        <button type="submit" class="primary-btn" style="width:100%;justify-content:center;">Создать клуб</button>
      </form>
    `;
    document.getElementById('clubAvatarInput').onchange = e => {
      const file = e.target.files?.[0];
      if (!file) return;
      draftAvatarUrl = URL.createObjectURL(file);
      document.getElementById('avatarPreviewWrap').innerHTML = `
        <img class="upload-thumb-avatar" src="${draftAvatarUrl}" alt="Аватар" />
        <div class="upload-box-hint" style="margin-top:4px">${file.name}</div>
      `;
    };
    document.getElementById('clubCoverInput').onchange = e => {
      const file = e.target.files?.[0];
      if (!file) return;
      draftCoverUrl = URL.createObjectURL(file);
      document.getElementById('coverPreviewWrap').innerHTML = `
        <img class="upload-thumb-cover" src="${draftCoverUrl}" alt="Фон" />
        <div class="upload-box-hint" style="margin-top:4px">${file.name}</div>
      `;
    };
    document.getElementById('createClubForm').onsubmit = e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const id = 'club-' + Date.now();
      const title = fd.get('title').toString().trim();
      CLUBS.unshift({
        id,
        title,
        category: fd.get('category').toString(),
        bgSvg: 'assets/c-chip-bg.svg',
        iconSvg: 'assets/c-chip-icon.svg',
        customAvatar: draftAvatarUrl || null,
        coverImg: draftCoverUrl || 'assets/cover.png',
        ringColor: '#FC8507',
        members: 1,
        membersLabel: '1',
        postsCount: '0',
        rankLabel: 'Новое',
        joined: true,
        createdOrder: 99,
        bio: fd.get('bio').toString().trim(),
        curators: [{ name: 'Вы', role: 'Основатель', avatar: 'assets/header-avatar.png', ring: '#FC8507' }],
        rules: [{ title: '1. Уважительное общение', body: 'Базовое правило сообщества.' }],
        posts: [],
        events: []
      });
      closeModal();
      renderCategoryTabs();
      setView('community', id);
      showToast(`Сообщество «${title}» создано`);
    };
  } else {
    el.modalDialog.className = 'modal editor-modal';
    el.modalDefaultHead.hidden = true;

    const currentClub = getActiveClub();
    const DRAFT_KEY = 'dns_club_post_draft_v1';
    let savedDraft = null;
    try { savedDraft = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null'); } catch {}

    let selectedClubId = state.view === 'community'
      ? currentClub.id
      : (savedDraft?.clubId && (savedDraft.clubId === 'none' || CLUBS.some(c => c.id === savedDraft.clubId))
        ? savedDraft.clubId
        : 'none');
    let selectedTypeId = savedDraft?.typeId && POST_TYPES.some(t => t.id === savedDraft.typeId)
      ? savedDraft.typeId
      : 'short';
    let commentPolicy = savedDraft?.commentPolicy || 'all';
    let pinOnPublish = Boolean(savedDraft?.pinOnPublish);
    let markNsfw = Boolean(savedDraft?.markNsfw);
    let draftCoverUrl = '';
    let isFullscreen = false;

    const getSelectedClub = () => (selectedClubId === 'none' ? null : (CLUBS.find(c => c.id === selectedClubId) || null));
    const getSelectedType = () => POST_TYPES.find(t => t.id === selectedTypeId) || POST_TYPES[0];

    const expandSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`;
    const collapseSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`;

    const initialClub = getSelectedClub();
    const initialType = getSelectedType();

    el.modalBody.innerHTML = `
      <div class="editor-floating-controls">
        <button type="button" class="editor-circle-btn" id="editorFullscreenBtn" title="На весь экран" aria-label="На весь экран">
          ${expandSvg}
        </button>
        <button type="button" class="editor-circle-btn" id="editorCloseBtn" title="Закрыть" aria-label="Закрыть">×</button>
      </div>

      <div class="editor-stage">
        <div class="editor-scroll">
          <div class="editor-canvas">
            <div class="editor-top-meta">
              <div class="comm-picker" id="commPicker">
                <button type="button" class="comm-picker-btn" id="commPickerBtn" aria-expanded="false">
                  <span class="comm-picker-avatar" id="commPickerAvatar">${renderClubMiniAvatarHtml(initialClub)}</span>
                  <span class="comm-picker-name" id="commPickerName">${initialClub ? initialClub.title : 'Без сообщества'}</span>
                  <img class="comm-picker-chev" src="assets/sort-chevron.svg" alt="" />
                </button>
                <div class="comm-picker-menu" id="commPickerMenu" hidden>
                  <input type="text" class="comm-picker-search" id="commPickerSearch" placeholder="Найти сообщество..." />
                  <div class="comm-picker-list" id="commPickerList"></div>
                </div>
              </div>
            </div>

            <div class="post-type-row">
              <div class="post-type-pills" id="postTypePills">
                ${POST_TYPES.map(t => `
                  <button type="button" class="post-type-pill${t.id === selectedTypeId ? ' active' : ''}" data-post-type="${t.id}">
                    ${t.label}
                  </button>
                `).join('')}
              </div>
              <span class="post-type-hint" id="postTypeHint">${initialType.hint}</span>
            </div>

            <textarea id="postTitleInput" class="editor-title-input" rows="1" placeholder="Заголовок"></textarea>

            <div id="editorCoverPreview" class="editor-cover-preview" hidden>
              <img id="editorCoverImg" src="" alt="Обложка публикации" />
              <button type="button" class="editor-cover-remove" id="editorCoverRemoveBtn" aria-label="Удалить обложку">×</button>
            </div>

            <div id="editorjsHost" class="editorjs-wrap"></div>
          </div>
        </div>
      </div>

      <div class="editor-footer">
        <div class="editor-footer-inner">
          <div class="editor-footer-left">
            <div class="edit-panel" id="editPanel" role="toolbar" aria-label="Панель виджетов редактора">
              <button type="button" class="edit-panel-btn" id="epUndoBtn" title="Отменить (Ctrl+Z)" aria-label="Отменить" disabled>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>
              </button>
              <button type="button" class="edit-panel-btn" id="epRedoBtn" title="Повторить (Ctrl+Shift+Z)" aria-label="Повторить" disabled>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/></svg>
              </button>
              <span class="edit-panel-divider" aria-hidden="true"></span>
              <button type="button" class="edit-panel-btn" id="epAddBtn" title="Добавить блок" aria-label="Добавить блок">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
              </button>
              <button type="button" class="edit-panel-btn" id="epPhotoBtn" title="Фото или галерея" aria-label="Фото или галерея">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="14" height="12" rx="2.5"/><path d="m6 14 3-3 3 3 2-2 3 2"/><path d="M17 9h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-2"/></svg>
              </button>
              <button type="button" class="edit-panel-btn" id="epVideoBtn" title="Видео" aria-label="Видео">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="4"/><polygon points="10 9.5 15.5 12 10 14.5 10 9.5" fill="currentColor" stroke="none"/></svg>
              </button>
              <span class="edit-panel-divider" aria-hidden="true"></span>
              <button type="button" class="edit-panel-btn" id="epH2Btn" title="Заголовок H2" aria-label="Заголовок H2">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7v10M11 7v10M4 12h7"/><path d="M15 9.5a2.3 2.3 0 0 1 4.4.8c0 1.7-2.2 2.7-4.4 4.7H20"/></svg>
              </button>
              <button type="button" class="edit-panel-btn" id="epH3Btn" title="Заголовок H3" aria-label="Заголовок H3">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7v10M11 7v10M4 12h7"/><path d="M15 9h4.2l-2.3 3a2.5 2.5 0 1 1-1.9 4.2"/></svg>
              </button>
              <button type="button" class="edit-panel-btn" id="epQuoteBtn" title="Цитата" aria-label="Цитата">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 7H6.8A2.8 2.8 0 0 0 4 9.8V13a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-1.5a2 2 0 0 0-2-2H5.5"/><path d="M19.5 7h-2.7A2.8 2.8 0 0 0 14 9.8V13a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-1.5a2 2 0 0 0-2-2h-2.5"/></svg>
              </button>
              <input type="file" id="editPanelPhotoInput" accept="image/*" multiple hidden />
            </div>
          </div>

          <div class="editor-footer-right">
            <span class="editor-autosave" id="editorAutosaveLabel">${savedDraft ? 'Сохранено ✓' : ''}</span>

            <button type="button" class="editor-tool-btn" id="editorSettingsBtn" title="Настройки публикации" aria-label="Настройки публикации" aria-expanded="false">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
              <span class="editor-dot" id="editorSettingsDot" hidden></span>
            </button>

            <button type="button" class="primary-btn editor-publish-btn" id="editorPublishBtn">Опубликовать</button>

            <div class="editor-popover" id="editorSettingsMenu" hidden>
              <div class="editor-popover-title">Кто может комментировать</div>
              <button type="button" class="editor-popover-item${commentPolicy === 'all' ? ' active' : ''}" data-comment-policy="all">
                <span>Все пользователи</span>
                <span>${commentPolicy === 'all' ? '✓' : ''}</span>
              </button>
              <button type="button" class="editor-popover-item${commentPolicy === 'members' ? ' active' : ''}" data-comment-policy="members">
                <span>Только участники клуба</span>
                <span>${commentPolicy === 'members' ? '✓' : ''}</span>
              </button>
              <button type="button" class="editor-popover-item${commentPolicy === 'none' ? ' active' : ''}" data-comment-policy="none">
                <span>Никто</span>
                <span>${commentPolicy === 'none' ? '✓' : ''}</span>
              </button>
              <div class="editor-popover-divider"></div>
              <button type="button" class="editor-popover-item${pinOnPublish ? ' active' : ''}" id="togglePinOptBtn">
                <span>Закрепить в клубе</span>
                <span>${pinOnPublish ? '✓' : ''}</span>
              </button>
              <button type="button" class="editor-popover-item${markNsfw ? ' active' : ''}" id="toggleNsfwOptBtn">
                <span>Отметить 18+</span>
                <span>${markNsfw ? '✓' : ''}</span>
              </button>
              <div class="editor-popover-divider"></div>
              <button type="button" class="editor-popover-item danger" id="clearDraftOptBtn">
                <span>Очистить черновик</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    const commPickerBtn = document.getElementById('commPickerBtn');
    const commPickerMenu = document.getElementById('commPickerMenu');
    const commPickerSearch = document.getElementById('commPickerSearch');
    const commPickerList = document.getElementById('commPickerList');
    const commPickerAvatar = document.getElementById('commPickerAvatar');
    const commPickerName = document.getElementById('commPickerName');
    const titleInput = document.getElementById('postTitleInput');
    const fullscreenBtn = document.getElementById('editorFullscreenBtn');
    const coverInput = document.getElementById('postCoverInput');
    const coverPreview = document.getElementById('editorCoverPreview');
    const coverImg = document.getElementById('editorCoverImg');
    const publishBtn = document.getElementById('editorPublishBtn');
    const autosaveLabel = document.getElementById('editorAutosaveLabel');
    const settingsBtn = document.getElementById('editorSettingsBtn');
    const settingsDot = document.getElementById('editorSettingsDot');
    const settingsMenu = document.getElementById('editorSettingsMenu');

    function updateSettingsDot() {
      settingsDot.hidden = commentPolicy === 'all' && !pinOnPublish && !markNsfw;
    }
    updateSettingsDot();

    let autosaveTimer = null;
    async function saveDraftNow() {
      let editorData = savedDraft?.editorData || null;
      if (postEditorInstance?.save) {
        try { editorData = await postEditorInstance.save(); } catch {}
      } else {
        const fb = document.getElementById('editorFallbackText');
        if (fb) editorData = { blocks: fb.value.trim() ? [{ type: 'paragraph', data: { text: fb.value.trim() } }] : [] };
      }
      const payload = {
        clubId: selectedClubId,
        typeId: selectedTypeId,
        title: titleInput.value,
        commentPolicy,
        pinOnPublish,
        markNsfw,
        editorData
      };
      try { localStorage.setItem(DRAFT_KEY, JSON.stringify(payload)); } catch {}
      autosaveLabel.textContent = 'Сохранено ✓';
    }

    function scheduleDraftSave() {
      autosaveLabel.textContent = 'Сохранение...';
      clearTimeout(autosaveTimer);
      autosaveTimer = setTimeout(saveDraftNow, 500);
    }

    function renderCommPickerList(query = '') {
      const q = query.trim().toLowerCase();
      const showNone = !q || 'без сообщества'.includes(q) || 'личная лента'.includes(q);
      const filtered = CLUBS.filter(c =>
        !q || c.title.toLowerCase().includes(q) || c.category.toLowerCase().includes(q)
      );
      const noneHtml = showNone ? `
        <button type="button" class="comm-picker-item${selectedClubId === 'none' ? ' is-selected' : ''}" data-pick-club="none">
          <span class="comm-picker-avatar">${renderClubMiniAvatarHtml(null)}</span>
          <span class="comm-picker-item-meta">
            <span class="comm-picker-item-title">Без сообщества</span>
            <span class="comm-picker-item-sub">Опубликовать в общую ленту</span>
          </span>
          ${selectedClubId === 'none' ? '<span class="comm-picker-badge">Выбрано</span>' : ''}
        </button>
      ` : '';
      const clubsHtml = filtered.map(c => {
        const isSelected = c.id === selectedClubId;
        const isHere = state.view === 'community' && c.id === currentClub.id;
        return `
          <button type="button" class="comm-picker-item${isSelected ? ' is-selected' : ''}" data-pick-club="${c.id}">
            <span class="comm-picker-avatar">${renderClubMiniAvatarHtml(c)}</span>
            <span class="comm-picker-item-meta">
              <span class="comm-picker-item-title">${c.title}</span>
              <span class="comm-picker-item-sub">${c.category}</span>
            </span>
            ${isSelected ? '<span class="comm-picker-badge">Выбрано</span>' : (isHere ? '<span class="comm-picker-badge">Текущее</span>' : '')}
          </button>
        `;
      }).join('');
      commPickerList.innerHTML = (noneHtml + clubsHtml)
        || '<div style="padding:12px;font-size:13px;color:var(--text-secondary);text-align:center;">Сообщества не найдены</div>';
    }

    renderCommPickerList();

    commPickerBtn.addEventListener('click', e => {
      e.stopPropagation();
      settingsMenu.hidden = true;
      settingsBtn.setAttribute('aria-expanded', 'false');
      const nextHidden = !commPickerMenu.hidden;
      commPickerMenu.hidden = nextHidden;
      commPickerBtn.setAttribute('aria-expanded', String(!nextHidden));
      if (!nextHidden) {
        commPickerSearch.value = '';
        renderCommPickerList('');
        setTimeout(() => commPickerSearch.focus(), 0);
      }
    });

    commPickerSearch.addEventListener('input', e => renderCommPickerList(e.target.value));
    commPickerMenu.addEventListener('click', e => e.stopPropagation());

    commPickerList.addEventListener('click', e => {
      const item = e.target.closest('[data-pick-club]');
      if (!item) return;
      selectedClubId = item.dataset.pickClub;
      const club = getSelectedClub();
      commPickerAvatar.innerHTML = renderClubMiniAvatarHtml(club);
      commPickerName.textContent = club ? club.title : 'Без сообщества';
      commPickerMenu.hidden = true;
      commPickerBtn.setAttribute('aria-expanded', 'false');
      renderCommPickerList(commPickerSearch.value);
      scheduleDraftSave();
    });

    settingsBtn.addEventListener('click', e => {
      e.stopPropagation();
      commPickerMenu.hidden = true;
      commPickerBtn.setAttribute('aria-expanded', 'false');
      const nextHidden = !settingsMenu.hidden;
      settingsMenu.hidden = nextHidden;
      settingsBtn.setAttribute('aria-expanded', String(!nextHidden));
    });
    settingsMenu.addEventListener('click', e => {
      e.stopPropagation();
      const item = e.target.closest('[data-comment-policy]');
      if (!item) return;
      commentPolicy = item.dataset.commentPolicy;
      settingsMenu.querySelectorAll('[data-comment-policy]').forEach(btn => {
        const active = btn.dataset.commentPolicy === commentPolicy;
        btn.classList.toggle('active', active);
        btn.lastElementChild.textContent = active ? '✓' : '';
      });
      updateSettingsDot();
      scheduleDraftSave();
    });

    document.getElementById('togglePinOptBtn').addEventListener('click', e => {
      pinOnPublish = !pinOnPublish;
      e.currentTarget.classList.toggle('active', pinOnPublish);
      e.currentTarget.lastElementChild.textContent = pinOnPublish ? '✓' : '';
      updateSettingsDot();
      scheduleDraftSave();
    });
    document.getElementById('toggleNsfwOptBtn').addEventListener('click', e => {
      markNsfw = !markNsfw;
      e.currentTarget.classList.toggle('active', markNsfw);
      e.currentTarget.lastElementChild.textContent = markNsfw ? '✓' : '';
      updateSettingsDot();
      scheduleDraftSave();
    });
    document.getElementById('clearDraftOptBtn').addEventListener('click', () => {
      try { localStorage.removeItem(DRAFT_KEY); } catch {}
      titleInput.value = '';
      titleInput.style.height = 'auto';
      draftCoverUrl = '';
      coverImg.src = '';
      if (coverInput) coverInput.value = '';
      coverPreview.hidden = true;
      if (postEditorInstance?.clear) {
        postEditorInstance.clear();
      } else {
        const fb = document.getElementById('editorFallbackText');
        if (fb) fb.value = '';
      }
      settingsMenu.hidden = true;
      settingsBtn.setAttribute('aria-expanded', 'false');
      autosaveLabel.textContent = 'Черновик очищен';
    });

    pickerOutsideHandler = e => {
      if (!commPickerMenu.hidden && !e.target.closest('#commPicker')) {
        commPickerMenu.hidden = true;
        commPickerBtn.setAttribute('aria-expanded', 'false');
      }
      if (!settingsMenu.hidden && !e.target.closest('#editorSettingsBtn') && !e.target.closest('#editorSettingsMenu')) {
        settingsMenu.hidden = true;
        settingsBtn.setAttribute('aria-expanded', 'false');
      }
    };
    document.addEventListener('click', pickerOutsideHandler);

    document.getElementById('postTypePills').addEventListener('click', e => {
      const btn = e.target.closest('[data-post-type]');
      if (!btn) return;
      selectedTypeId = btn.dataset.postType;
      document.querySelectorAll('[data-post-type]').forEach(p => p.classList.toggle('active', p.dataset.postType === selectedTypeId));
      document.getElementById('postTypeHint').textContent = getSelectedType().hint;
      scheduleDraftSave();
    });

    fullscreenBtn.addEventListener('click', () => {
      isFullscreen = !isFullscreen;
      el.modalDialog.classList.toggle('is-fullscreen', isFullscreen);
      el.modalBackdrop.classList.toggle('is-fullscreen-backdrop', isFullscreen);
      fullscreenBtn.innerHTML = isFullscreen ? collapseSvg : expandSvg;
      fullscreenBtn.title = isFullscreen ? 'Свернуть' : 'На весь экран';
      fullscreenBtn.setAttribute('aria-label', fullscreenBtn.title);
    });

    document.getElementById('editorCloseBtn').addEventListener('click', closeModal);

    if (savedDraft?.title) {
      titleInput.value = savedDraft.title;
      titleInput.style.height = `${titleInput.scrollHeight}px`;
    }
    titleInput.addEventListener('input', () => {
      titleInput.style.height = 'auto';
      titleInput.style.height = `${titleInput.scrollHeight}px`;
      scheduleDraftSave();
    });
    titleInput.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        if (postEditorInstance?.focus) {
          postEditorInstance.focus();
        } else {
          document.getElementById('editorFallbackText')?.focus();
        }
      }
    });

    if (coverInput) {
      coverInput.addEventListener('change', e => {
        const file = e.target.files?.[0];
        if (!file) return;
        draftCoverUrl = URL.createObjectURL(file);
        coverImg.src = draftCoverUrl;
        coverPreview.hidden = false;
      });
    }
    document.getElementById('editorCoverRemoveBtn').addEventListener('click', () => {
      draftCoverUrl = '';
      coverImg.src = '';
      if (coverInput) coverInput.value = '';
      coverPreview.hidden = true;
    });

    const epUndoBtn = document.getElementById('epUndoBtn');
    const epRedoBtn = document.getElementById('epRedoBtn');
    const epPhotoInput = document.getElementById('editPanelPhotoInput');
    let editorHistory = [];
    let historyIndex = -1;
    let isRestoringHistory = false;

    function updateHistoryButtons() {
      epUndoBtn.disabled = historyIndex <= 0;
      epRedoBtn.disabled = historyIndex < 0 || historyIndex >= editorHistory.length - 1;
    }

    async function pushHistorySnapshot() {
      if (isRestoringHistory || !postEditorInstance?.save) return;
      try {
        const snap = await postEditorInstance.save();
        const serialized = JSON.stringify(snap.blocks || []);
        if (historyIndex >= 0 && editorHistory[historyIndex]?._sig === serialized) return;
        editorHistory = editorHistory.slice(0, historyIndex + 1);
        editorHistory.push({ ...snap, _sig: serialized });
        if (editorHistory.length > 40) editorHistory.shift();
        historyIndex = editorHistory.length - 1;
        updateHistoryButtons();
      } catch {}
    }

    if (window.EditorJS) {
      postEditorInstance = new window.EditorJS({
        holder: 'editorjsHost',
        placeholder: 'Нажмите + или Tab, чтобы добавить блок, или начните писать...',
        data: savedDraft?.editorData || undefined,
        tools: buildEditorJsTools(),
        onReady: () => { pushHistorySnapshot(); },
        onChange: () => {
          scheduleDraftSave();
          pushHistorySnapshot();
        },
        i18n: {
          messages: {
            ui: {
              blockTunes: { toggler: { 'Click to tune': 'Настроить блок', 'or drag to move': 'или перетащите' } },
              inlineToolbar: { converter: { 'Convert to': 'Преобразовать в' } },
              toolbar: { toolbox: { Add: 'Добавить блок' } },
              popover: { Filter: 'Поиск блока...', 'Nothing found': 'Ничего не найдено' }
            },
            toolNames: {
              Text: 'Текст',
              Heading: 'Заголовок',
              List: 'Список',
              Quote: 'Цитата',
              Code: 'Код',
              Delimiter: 'Разделитель',
              Image: 'Изображение',
              Bold: 'Жирный',
              Italic: 'Курсив',
              Link: 'Ссылка'
            },
            blockTunes: {
              delete: { Delete: 'Удалить', 'Click to delete': 'Нажмите для удаления' },
              moveUp: { 'Move up': 'Переместить вверх' },
              moveDown: { 'Move down': 'Переместить вниз' }
            }
          }
        }
      });
    } else {
      const fallbackText = savedDraft?.editorData?.blocks?.[0]?.data?.text || '';
      document.getElementById('editorjsHost').innerHTML = `
        <textarea id="editorFallbackText" class="editor-fallback-textarea" placeholder="Расскажите подробнее...">${fallbackText}</textarea>
      `;
      document.getElementById('editorFallbackText').addEventListener('input', scheduleDraftSave);
    }

    function insertEditorBlock(type, data) {
      if (!postEditorInstance?.blocks) return;
      const idx = postEditorInstance.blocks.getCurrentBlockIndex();
      const targetIdx = idx >= 0 ? idx + 1 : postEditorInstance.blocks.getBlocksCount();
      postEditorInstance.blocks.insert(type, data, {}, targetIdx, true);
      setTimeout(() => {
        try { postEditorInstance.caret.setToBlock(targetIdx, 'end'); } catch {}
      }, 20);
      scheduleDraftSave();
    }

    epUndoBtn.addEventListener('click', async () => {
      if (historyIndex <= 0 || !postEditorInstance?.render) return;
      isRestoringHistory = true;
      historyIndex -= 1;
      try {
        await postEditorInstance.render({ blocks: editorHistory[historyIndex].blocks || [] });
      } catch {}
      isRestoringHistory = false;
      updateHistoryButtons();
      scheduleDraftSave();
    });

    epRedoBtn.addEventListener('click', async () => {
      if (historyIndex >= editorHistory.length - 1 || !postEditorInstance?.render) return;
      isRestoringHistory = true;
      historyIndex += 1;
      try {
        await postEditorInstance.render({ blocks: editorHistory[historyIndex].blocks || [] });
      } catch {}
      isRestoringHistory = false;
      updateHistoryButtons();
      scheduleDraftSave();
    });

    document.getElementById('epAddBtn').addEventListener('click', () => {
      if (!postEditorInstance) return;
      const idx = postEditorInstance.blocks.getCurrentBlockIndex();
      const targetIdx = idx >= 0 ? idx : postEditorInstance.blocks.getBlocksCount() - 1;
      try { postEditorInstance.caret.setToBlock(Math.max(0, targetIdx), 'end'); } catch {}
      setTimeout(() => {
        const plusBtn = document.querySelector('#editorjsHost .ce-toolbar__plus');
        if (plusBtn) plusBtn.click();
        else if (postEditorInstance.toolbar?.open) postEditorInstance.toolbar.open();
      }, 20);
    });

    document.getElementById('epPhotoBtn').addEventListener('click', () => epPhotoInput.click());
    epPhotoInput.addEventListener('change', e => {
      const files = Array.from(e.target.files || []);
      if (!files.length) return;
      files.forEach(file => {
        insertEditorBlock('image', {
          file: { url: URL.createObjectURL(file) },
          caption: '',
          withBorder: false,
          withBackground: false,
          stretched: false
        });
      });
      epPhotoInput.value = '';
    });

    document.getElementById('epVideoBtn').addEventListener('click', () => {
      const url = window.prompt('Вставьте ссылку на видео (YouTube, VK, RuTube):');
      if (!url || !url.trim()) return;
      insertEditorBlock('paragraph', { text: `🎬 Видео: <a href="${url.trim()}" target="_blank" rel="noopener">${url.trim()}</a>` });
    });

    document.getElementById('epH2Btn').addEventListener('click', () => {
      insertEditorBlock('header', { text: '', level: 2 });
    });

    document.getElementById('epH3Btn').addEventListener('click', () => {
      insertEditorBlock('header', { text: '', level: 3 });
    });

    document.getElementById('epQuoteBtn').addEventListener('click', () => {
      insertEditorBlock('quote', { text: '', caption: '' });
    });

    setTimeout(() => titleInput.focus(), 40);

    publishBtn.addEventListener('click', async () => {
      const targetClub = getSelectedClub();
      const postType = getSelectedType();
      let title = titleInput.value.trim();

      let blocks = [];
      let excerpt = '';
      let firstImage = '';

      if (postEditorInstance) {
        try {
          const output = await postEditorInstance.save();
          blocks = output.blocks || [];
          const summary = extractPostSummary(blocks);
          excerpt = summary.excerpt;
          firstImage = summary.firstImage;
        } catch {
          showToast('Не удалось сохранить содержимое редактора');
          return;
        }
      } else {
        const raw = (document.getElementById('editorFallbackText')?.value || '').trim();
        excerpt = raw;
        if (raw) blocks = [{ type: 'paragraph', data: { text: raw } }];
      }

      if (!title && !excerpt && !firstImage && !draftCoverUrl) {
        showToast('Добавьте заголовок или текст публикации');
        titleInput.focus();
        return;
      }

      if (!title) {
        if (postType.id === 'short' && excerpt) {
          title = excerpt.length > 72 ? `${excerpt.slice(0, 72).trim()}…` : excerpt;
        } else {
          showToast('Введите заголовок публикации');
          titleInput.focus();
          return;
        }
      }

      const newPost = {
        id: 'p-' + Date.now(),
        title,
        excerpt,
        blocks,
        image: draftCoverUrl || firstImage || (targetClub ? targetClub.coverImg : 'assets/cover.png'),
        author: 'Isaac Clarke',
        tag: postType.tag,
        postType: postType.id,
        commentPolicy,
        nsfw: markNsfw,
        votes: 1,
        comments: 0,
        reactions: null,
        userVote: 1,
        pinned: Boolean(targetClub && pinOnPublish),
        type: 'feed'
      };

      try { localStorage.removeItem(DRAFT_KEY); } catch {}
      closeModal();

      if (targetClub) {
        targetClub.posts.unshift(newPost);
        state.clubTab = 'feed';
        state.clubTag = 'Все';
        if (state.view !== 'community' || state.activeClubId !== targetClub.id) {
          setView('community', targetClub.id);
        } else {
          renderCommunityPage();
        }
        showToast(`Опубликовано в «${targetClub.title}»`);
      } else {
        AUTHOR_POSTS.unshift({
          ...newPost,
          pinned: pinOnPublish
        });
        showToast('Публикация добавлена в профиль и общую ленту');
      }

      authorProgression.publications += 1;
      authorProgression.weeklyPoints += 100;
      if (!sessionStorage.getItem('dns_club_first_post_unlocked')) {
        sessionStorage.setItem('dns_club_first_post_unlocked', '1');
        const unlockTarget = AUTHOR_AWARDS.find(a => a.id === 'editor' && !a.earned)
          || AUTHOR_AWARDS.find(a => a.id === 'feed_king' && !a.earned)
          || AUTHOR_AWARDS.find(a => a.id === 'editor');
        if (unlockTarget) {
          if (!unlockTarget.earned) {
            authorProgression.karma += unlockTarget.karma || 0;
          }
          unlockTarget.earned = true;
          unlockTarget.date = 'только что';
          setTimeout(() => openBestiaryAwardCard(unlockTarget.id, { unlockedNow: true }), 260);
        }
      }
      renderAuthorPage();
    });
  }
}

/* ==================== AUTHOR STATUSES & SECTORS (WEEKLY RATING) ==================== */
const AUTHOR_STATUSES = [
  {
    level: 1,
    title: 'Наблюдатель',
    minKarma: 0,
    condition: 'Регистрация на DNS Клубе',
    perk: 'Базовый профиль, комментарии и вопросы'
  },
  {
    level: 2,
    title: 'Участник',
    minKarma: 50,
    condition: '1+ пост или 3+ полезных ответа',
    perk: 'Реакции и голосование за публикации'
  },
  {
    level: 3,
    title: 'Энтузиаст',
    minKarma: 250,
    condition: '3+ публикации или 10+ решений в Q&A',
    perk: 'Отображение статуса в профиле и тредах'
  },
  {
    level: 4,
    title: 'Автор Клуба',
    minKarma: 800,
    condition: '10+ публикаций (статьи и обзоры)',
    perk: 'Приоритетная модерация и закрепление постов'
  },
  {
    level: 5,
    title: 'Эксперт',
    minKarma: 2000,
    condition: '25+ публикаций или 50+ решений в Q&A',
    perk: 'Повышенный вес голоса и метка «Эксперт»'
  },
  {
    level: 6,
    title: 'Мастер железа',
    minKarma: 5000,
    condition: '50+ публикаций и высокий рейтинг',
    perk: 'Доступ к закрытым тестам и прямым эфирам'
  },
  {
    level: 7,
    title: 'Легенда Клуба',
    minKarma: 12000,
    condition: '100+ публикаций / ветеран сообщества',
    perk: 'Золотая плашка и участие в совете Клуба'
  }
];

const CLUB_SECTORS = [
  {
    id: 'start',
    shortName: 'Старт',
    fullName: 'Стартовый сектор',
    material: 'Медь',
    accent: '#cd7f32',
    promoteTop: 10,
    demoteBottom: 0,
    rewardKarma: 25,
    rewardNote: '+25 кармы за топ-3'
  },
  {
    id: 'silicon',
    shortName: 'Кремний',
    fullName: 'Сектор «Кремний»',
    material: 'Сталь',
    accent: '#64748b',
    promoteTop: 7,
    demoteBottom: 5,
    rewardKarma: 50,
    rewardNote: '+50 кармы за топ-3'
  },
  {
    id: 'titan',
    shortName: 'Титан',
    fullName: 'Сектор «Титан»',
    material: 'Бирюза',
    accent: '#51BCB6',
    promoteTop: 5,
    demoteBottom: 5,
    rewardKarma: 100,
    rewardNote: '+100 кармы и рамка сектора'
  },
  {
    id: 'platinum',
    shortName: 'Платина',
    fullName: 'Сектор «Платина»',
    material: 'Индиго',
    accent: '#449AFF',
    promoteTop: 5,
    demoteBottom: 5,
    rewardKarma: 150,
    rewardNote: '+150 кармы и значок недели'
  },
  {
    id: 'quantum',
    shortName: 'Квант',
    fullName: 'Сектор «Квант»',
    material: 'Фиолет',
    accent: '#9C72FF',
    promoteTop: 3,
    demoteBottom: 5,
    rewardKarma: 250,
    rewardNote: '+250 кармы и сияние в топе'
  },
  {
    id: 'boost',
    shortName: 'Буст',
    fullName: 'Сектор «Буст»',
    material: 'Золото DNS',
    accent: '#FC8507',
    promoteTop: 0,
    demoteBottom: 5,
    rewardKarma: 400,
    rewardNote: '+400 кармы и карточка «Чемпион»'
  }
];

const authorProgression = {
  karma: 2345,
  publications: 34,
  qaSolutions: 25,
  streakDays: 7,
  sectorId: 'titan',
  weeklyPoints: 420
};

const SECTOR_PEERS = [
  { name: 'Максим Ветров', status: 'Мастер железа', avatar: 'assets/header-avatar.png', ring: '#FC8507', points: 615 },
  { name: 'Алина Громова', status: 'Эксперт', avatar: 'assets/avatar.png', ring: '#9C72FF', points: 540 },
  { name: 'Сергей Волков', status: 'Автор Клуба', avatar: 'assets/header-avatar.png', ring: '#51BCB6', points: 465 },
  { name: 'Дарья Ким', status: 'Эксперт', avatar: 'assets/avatar.png', ring: '#FC8507', points: 390 },
  { name: 'Егор Соколов', status: 'Автор Клуба', avatar: 'assets/header-avatar.png', ring: '#449AFF', points: 345 },
  { name: 'Ольга Белова', status: 'Энтузиаст', avatar: 'assets/avatar.png', ring: '#3DBE8C', points: 290 },
  { name: 'Илья Новиков', status: 'Автор Клуба', avatar: 'assets/header-avatar.png', ring: '#E85D4C', points: 260 },
  { name: 'Кирилл Савин', status: 'Энтузиаст', avatar: 'assets/header-avatar.png', ring: '#51BCB6', points: 215 },
  { name: 'Анна Лебедева', status: 'Участник', avatar: 'assets/avatar.png', ring: '#9C72FF', points: 180 },
  { name: 'Денис Орлов', status: 'Энтузиаст', avatar: 'assets/header-avatar.png', ring: '#449AFF', points: 140 },
  { name: 'Никита Громов', status: 'Участник', avatar: 'assets/header-avatar.png', ring: '#64748B', points: 110 },
  { name: 'Павел Тарасов', status: 'Участник', avatar: 'assets/header-avatar.png', ring: '#51BCB6', points: 85 },
  { name: 'Вероника Ли', status: 'Участник', avatar: 'assets/avatar.png', ring: '#3DBE8C', points: 60 },
  { name: 'Артём Беляев', status: 'Наблюдатель', avatar: 'assets/header-avatar.png', ring: '#64748B', points: 35 }
];

function formatSpacedNumber(num) {
  return String(Math.round(num)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function getCurrentAuthorStatus() {
  let current = AUTHOR_STATUSES[0];
  for (const st of AUTHOR_STATUSES) {
    if (authorProgression.karma >= st.minKarma) current = st;
  }
  const next = AUTHOR_STATUSES.find(st => st.level === current.level + 1) || null;
  return { current, next };
}

function getCurrentSector() {
  return CLUB_SECTORS.find(s => s.id === authorProgression.sectorId) || CLUB_SECTORS[2];
}

function getSortedSectorLeaderboard() {
  const { current } = getCurrentAuthorStatus();
  const me = {
    name: authorState.name || 'Isaac Clarke',
    status: current.title,
    avatar: authorState.avatar || 'assets/avatar-overlay.png',
    ring: authorState.ring || '#FC8507',
    points: authorProgression.weeklyPoints,
    isMe: true
  };
  const rows = [...SECTOR_PEERS, me].sort((a, b) => b.points - a.points);
  const myRank = rows.findIndex(r => r.isMe) + 1;
  return { rows, myRank };
}

function openAuthorStatusModal() {
  closeModal();
  const { current, next } = getCurrentAuthorStatus();
  const prevMin = current.minKarma;
  const nextMin = next ? next.minKarma : current.minKarma;
  const span = Math.max(1, nextMin - prevMin);
  const pct = next ? Math.min(100, Math.max(0, Math.round(((authorProgression.karma - prevMin) / span) * 100))) : 100;
  const leftKarma = next ? Math.max(0, next.minKarma - authorProgression.karma) : 0;

  el.modalBackdrop.hidden = false;
  syncOverlayScrollLock();
  el.modalDialog.className = 'modal sector-rating-modal';
  el.modalDefaultHead.hidden = false;
  el.modalTitle.textContent = 'Статус автора';
  el.modalSubtitle.textContent = 'Постоянный ранг за публикации, ответы в «Вопрос-ответ» и награды.';

  const stepsDotsHtml = AUTHOR_STATUSES.map(st =>
    `<i class="${st.level <= current.level ? 'is-lit' : ''}"></i>`
  ).join('');
  const pubLabel = pluralRu(authorProgression.publications, 'публикация', 'публикации', 'публикаций');
  const qaLabel = pluralRu(authorProgression.qaSolutions, 'решение Q&amp;A', 'решения Q&amp;A', 'решений Q&amp;A');
  const crestSvg = `
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="dnsStatusShieldGrad" x1="4" y1="2" x2="20" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#ffd27d"/>
          <stop offset="55%" stop-color="#ffa133"/>
          <stop offset="100%" stop-color="#fc8507"/>
        </linearGradient>
      </defs>
      <path d="M12 2.2L4.5 5.4v5.7c0 5.1 3.2 9.4 7.5 10.9 4.3-1.5 7.5-5.8 7.5-10.9V5.4L12 2.2Z" fill="url(#dnsStatusShieldGrad)" fill-opacity="0.22" stroke="url(#dnsStatusShieldGrad)" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M12 7.2l1.35 2.74 3.02.44-2.18 2.13.52 3.01L12 14.1l-2.71 1.42.52-3.01-2.18-2.13 3.02-.44L12 7.2Z" fill="url(#dnsStatusShieldGrad)"/>
    </svg>
  `;
  const pubIconSvg = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg>';
  const qaIconSvg = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/><path d="m9 10 2 2 4-4"/></svg>';
  const streakIconSvg = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>';

  el.modalBody.innerHTML = `
    <div class="dns-status-hero">
      <div class="dns-status-hero-top">
        <div class="dns-status-heading">
          <div class="dns-status-eyebrow">
            <span class="dns-status-lvl-pill">Уровень ${current.level} из ${AUTHOR_STATUSES.length}</span>
            <span class="dns-status-steps" aria-hidden="true">${stepsDotsHtml}</span>
          </div>
          <h4 class="dns-status-title">${current.title}</h4>
          <p class="dns-status-sub">${current.perk}</p>
        </div>
        <div class="dns-status-karma">
          <img src="assets/diamond.svg" alt="" width="18" height="18" />
          <strong>${formatSpacedNumber(authorProgression.karma)}</strong>
          <span>кармы</span>
        </div>
      </div>

      <div class="dns-status-progress">
        <div class="dns-status-progress-head">
          <span>${next ? `До статуса <b>«${next.title}»</b>` : 'Максимальный статус достигнут'}</span>
          <strong>${next ? `ещё ${formatSpacedNumber(leftKarma)}` : '100%'}</strong>
        </div>
        <div class="dns-status-track"><i style="width:${Math.max(pct, next ? 6 : 100)}%"></i></div>
      </div>

      <div class="dns-status-stats">
        <div class="dns-status-stat">
          <span class="dns-status-stat-ico is-orange">${pubIconSvg}</span>
          <div class="dns-status-stat-txt">
            <strong>${authorProgression.publications}</strong>
            <span>${pubLabel}</span>
          </div>
        </div>
        <div class="dns-status-stat">
          <span class="dns-status-stat-ico is-teal">${qaIconSvg}</span>
          <div class="dns-status-stat-txt">
            <strong>${authorProgression.qaSolutions}</strong>
            <span>${qaLabel}</span>
          </div>
        </div>
        <div class="dns-status-stat">
          <span class="dns-status-stat-ico is-violet">${streakIconSvg}</span>
          <div class="dns-status-stat-txt">
            <strong>${authorProgression.streakDays} дн.</strong>
            <span>подряд в Клубе</span>
          </div>
        </div>
      </div>
    </div>

    <div class="dns-modal-scroll">
      <div class="rules-list">
        ${AUTHOR_STATUSES.map(st => {
          const isCurrent = st.level === current.level;
          const isUnlocked = authorProgression.karma >= st.minKarma;
          return `
            <div class="dns-list-row${isCurrent ? ' is-active' : ''}${isUnlocked ? '' : ' is-muted'}">
              <span class="dns-row-num">${st.level}</span>
              <div class="dns-row-main">
                <div class="dns-row-head">
                  <strong>${st.title}</strong>
                  <span class="ghost-pill">${formatSpacedNumber(st.minKarma)} кармы</span>
                </div>
                <p class="dns-row-desc">${st.condition} · <span class="dns-row-accent">${st.perk}</span></p>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function openSectorLeaderboardModal() {
  closeModal();
  const sector = getCurrentSector();
  const sectorIdx = CLUB_SECTORS.findIndex(s => s.id === sector.id);
  const nextSector = CLUB_SECTORS[sectorIdx + 1] || null;
  const prevSector = CLUB_SECTORS[sectorIdx - 1] || null;
  const { rows, myRank } = getSortedSectorLeaderboard();

  el.modalBackdrop.hidden = false;
  syncOverlayScrollLock();
  el.modalDialog.className = 'modal sector-rating-modal';
  el.modalDefaultHead.hidden = false;
  el.modalTitle.textContent = sector.fullName;
  el.modalSubtitle.textContent = `Ваше место: #${myRank} · До конца недели: 2д 14ч`;

  const demoteStartRank = sector.demoteBottom > 0 ? rows.length - sector.demoteBottom + 1 : 999;
  let activeTab = 'board';

  function renderSectorModal() {
    const rewardExtra = sector.rewardNote.replace(/^\+\d+\s*кармы\s*(?:и\s*)?/i, '').trim();
    const boardHtml = `
      <div class="dns-sector-reward-bar">
        <div class="dns-reward-left">
          <span class="section-icon dns-reward-icon"><img src="assets/trophy.svg" alt="" width="18" height="18" /></span>
          <div>
            <strong>Награда за топ-3 недели</strong>
            <span>Начисляется в конце недели</span>
          </div>
        </div>
        <div class="dns-reward-right">
          <span class="points"><img src="assets/diamond.svg" alt="" width="16" height="16" />+${sector.rewardKarma}</span>
          ${rewardExtra ? `<span class="top-pill">${rewardExtra}</span>` : ''}
        </div>
      </div>
      <div class="dns-modal-scroll">
        <div class="dns-board-list">
          ${rows.map((r, i) => {
            const rank = i + 1;
            const isPromote = sector.promoteTop > 0 && rank <= sector.promoteTop;
            const isDemote = rank >= demoteStartRank;
            const showPromoteEnd = sector.promoteTop > 0 && rank === sector.promoteTop + 1;
            const showDemoteStart = sector.demoteBottom > 0 && rank === demoteStartRank;
            return `
              ${showPromoteEnd ? `<div class="dns-zone-note is-up">▲ Выше — зона перехода в «${nextSector.shortName}»</div>` : ''}
              ${showDemoteStart ? `<div class="dns-zone-note is-down">▼ Ниже — зона перехода в «${prevSector.shortName}»</div>` : ''}
              <div class="dns-board-row${r.isMe ? ' is-me' : ''}">
                <span class="dns-board-rank${isPromote ? ' is-up' : ''}${isDemote ? ' is-down' : ''}">${rank}</span>
                ${renderAuthorMiniAvatar(36, r.ring, r.avatar)}
                <div class="dns-board-user">
                  <strong>${r.name}${r.isMe ? ' (Вы)' : ''}</strong>
                  <span>${r.status}</span>
                </div>
                <span class="points dns-board-xp">${r.points} XP</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    const rulesHtml = `
      <div class="dns-modal-scroll">
        <div class="rules-list" style="margin-bottom:14px;">
          ${CLUB_SECTORS.map((s, idx) => {
            const isCurrent = s.id === sector.id;
            return `
              <div class="dns-list-row${isCurrent ? ' is-active' : ''}${idx > sectorIdx ? ' is-muted' : ''}">
                <span class="dns-sector-dot" style="background:${s.accent}"></span>
                <div class="dns-row-main">
                  <div class="dns-row-head">
                    <strong>${s.fullName}</strong>
                    <span class="ghost-pill">${s.rewardNote}</span>
                  </div>
                  <p class="dns-row-desc">${s.promoteTop ? `Топ-${s.promoteTop} вверх` : 'Высший сектор'} · ${s.demoteBottom ? `Нижние ${s.demoteBottom} вниз` : 'Без вылета'}</p>
                </div>
              </div>
            `;
          }).join('')}
        </div>
        <div class="dns-modal-summary" style="margin-bottom:0;">
          <strong style="font-size:14px;">Как начисляются очки недели (XP)</strong>
          <div class="tags" style="margin-top:8px;">
            <span class="tag">Обзор / статья · +100</span>
            <span class="tag">Пост · +40</span>
            <span class="tag">Решение в Q&amp;A · +60</span>
            <span class="tag">Комментарий с лайком · +10</span>
            <span class="tag">Серия заходов · +15/д</span>
          </div>
        </div>
      </div>
    `;

    el.modalBody.innerHTML = `
      <div class="tabs dns-modal-tabs" role="tablist">
        <button type="button" class="tab${activeTab === 'board' ? ' active' : ''}" data-sector-tab="board">Зачёт недели</button>
        <button type="button" class="tab${activeTab === 'rules' ? ' active' : ''}" data-sector-tab="rules">Секторы и правила</button>
      </div>
      ${activeTab === 'board' ? boardHtml : rulesHtml}
    `;

    el.modalBody.querySelectorAll('[data-sector-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.sectorTab;
        renderSectorModal();
      });
    });
  }

  renderSectorModal();
}

/* ==================== AUTHOR PROFILE & COLLECTIBLE AWARD CARDS ==================== */
const AUTHOR_RING_PALETTE = [
  { id: 'fire', value: '#FC8507', label: 'Огненный DNS', unlockBy: null },
  { id: 'teal_base', value: '#51BCB6', label: 'Бирюзовый (базовый)', unlockBy: null },
  { id: 'blue_base', value: '#449AFF', label: 'Синий (базовый)', unlockBy: 'first_build' },
  { id: 'slate_base', value: '#64748B', label: 'Графитовый (базовый)', unlockBy: 'first_build' },
  { id: 'amber_base', value: '#F59E0B', label: 'Янтарный (базовый)', unlockBy: 'first_build' },
  { id: 'violet', value: '#9C72FF', label: 'Ночной фиолетовый', unlockBy: 'twilight' },
  { id: 'coral', value: '#E85D4C', label: 'Коралловый', unlockBy: 'archmage' },
  { id: 'emerald', value: '#3DBE8C', label: 'Неоново-зелёный', unlockBy: 'no_reboot' },
  { id: 'gold', value: '#F5B400', label: 'Золотой оракул', unlockBy: 'hardware_oracle' },
  { id: 'hit_grad', value: 'linear-gradient(135deg, #FC8507 0%, #F43F5E 100%)', label: 'Градиент «Хит»', unlockBy: 'feed_king' },
  { id: 'vet_grad', value: 'linear-gradient(135deg, #FDE047 0%, #EA580C 100%)', label: 'Золотой градиент ветерана', unlockBy: 'ten' },
  { id: 'rgb_grad', value: 'conic-gradient(from 0deg, #ff5e5e, #ffbd2e, #34d399, #38bdf8, #a855f7, #ff5e5e)', label: 'RGB-перелив', unlockBy: 'jack_of_all' }
];
const AUTHOR_RING_COLORS = AUTHOR_RING_PALETTE.map(r => r.value);

const AWARD_BRANCHES = [
  { id: 'all', label: 'Все' },
  { id: 'start', label: 'Старт' },
  { id: 'authors', label: 'Авторы' },
  { id: 'comments', label: 'Комментарии' },
  { id: 'qa', label: 'Вопрос-ответ' },
  { id: 'veterans', label: 'Ветераны' },
  { id: 'fun', label: 'Фан' }
];

const AUTHOR_AWARDS = [
  {
    id: 'first_contact',
    code: '#001',
    branch: 'start',
    branchLabel: 'Старт',
    title: 'Первый контакт',
    image: 'assets/awards/first_contact.png',
    description: 'Заполнил профиль и оставил первый отклик на Клубе.',
    date: '14 января 2024',
    rarity: 'common',
    rarityLabel: 'ОБЫЧНАЯ',
    holdersPct: '64%',
    karma: 10,
    secret: false,
    perks: [],
    earned: true
  },
  {
    id: 'first_build',
    code: '#002',
    branch: 'start',
    branchLabel: 'Старт',
    title: 'Первая сборка',
    image: 'assets/awards/first_build.png',
    description: 'Опубликовал свой первый пост — начало положено.',
    date: '19 января 2024',
    rarity: 'common',
    rarityLabel: 'ОБЫЧНАЯ',
    holdersPct: '31%',
    karma: 25,
    secret: false,
    perks: [{ type: 'ring', label: 'Смена обводки (4 цвета)', color: '#449AFF' }],
    earned: true
  },
  {
    id: 'overclock',
    code: '#003',
    branch: 'start',
    branchLabel: 'Старт',
    title: 'Разгон пошёл',
    image: 'assets/awards/overclock.png',
    description: 'Заходил на DNS Клуб 7 дней подряд без пропусков.',
    date: '28 января 2024',
    rarity: 'rare',
    rarityLabel: 'РЕДКАЯ',
    holdersPct: '18%',
    karma: 50,
    secret: false,
    perks: [{ type: 'cover_upload', label: 'Свой фон профиля' }],
    earned: true
  },
  {
    id: 'editor',
    code: '#004',
    branch: 'authors',
    branchLabel: 'Авторы',
    title: 'Редактор',
    image: 'assets/awards/editor.png',
    description: 'Опубликовал 5 авторских статей, обзоров или постов в блоге.',
    date: '22 февраля 2025',
    rarity: 'rare',
    rarityLabel: 'РЕДКАЯ',
    holdersPct: '11%',
    karma: 75,
    secret: false,
    perks: [{ type: 'nick_badge', label: 'Значок у ника' }],
    earned: true
  },
  {
    id: 'keyboard',
    code: '#005',
    branch: 'authors',
    branchLabel: 'Авторы',
    title: 'Горящая клавиатура',
    image: 'assets/awards/keyboard.png',
    description: 'Держал авторский ритм: выпускал публикации 4 недели подряд.',
    date: '12 марта 2024',
    rarity: 'epic',
    rarityLabel: 'ЭПИЧЕСКАЯ',
    holdersPct: '3,2%',
    karma: 150,
    secret: false,
    perks: [
      { type: 'nick_badge', label: 'Значок у ника' },
      { type: 'ring', label: 'Обводка: Огненная', color: '#FC8507', ringValue: '#FC8507' }
    ],
    earned: true
  },
  {
    id: 'feed_king',
    code: '#006',
    branch: 'authors',
    branchLabel: 'Авторы',
    title: 'Повелитель ленты',
    image: 'assets/awards/feed_king.png',
    description: 'Собрал 100+ реакций на одной публикации и вывел её в топ.',
    rarity: 'legendary',
    rarityLabel: 'ЛЕГЕНДАРНАЯ',
    holdersPct: '1,1%',
    karma: 300,
    secret: false,
    perks: [
      { type: 'nick_badge', label: 'Значок у ника' },
      { type: 'ring', label: 'Градиент «Хит»', color: 'linear-gradient(135deg, #FC8507, #F43F5E)', ringValue: 'linear-gradient(135deg, #FC8507 0%, #F43F5E 100%)' }
    ],
    earned: false,
    progress: { current: 74, total: 100 }
  },
  {
    id: 'thread_spark',
    code: '#007',
    branch: 'comments',
    branchLabel: 'Комментарии',
    title: 'Искра в треде',
    image: 'assets/awards/thread_spark.png',
    description: 'Оставил 10 комментариев, которые получили лайки сообщества.',
    rarity: 'common',
    rarityLabel: 'ОБЫЧНАЯ',
    holdersPct: '42%',
    karma: 15,
    secret: false,
    perks: [],
    earned: false,
    progress: { current: 7, total: 10 }
  },
  {
    id: 'thread_soul',
    code: '#008',
    branch: 'comments',
    branchLabel: 'Комментарии',
    title: 'Душа треда',
    image: '',
    description: 'Написал комментарий, собравший 25+ лайков участников.',
    rarity: 'rare',
    rarityLabel: 'РЕДКАЯ',
    holdersPct: '14%',
    karma: 60,
    secret: false,
    perks: [],
    earned: false,
    progress: { current: 18, total: 25 }
  },
  {
    id: 'archmage',
    code: '#009',
    branch: 'comments',
    branchLabel: 'Комментарии',
    title: 'Архимаг дискуссий',
    image: 'assets/awards/archmage.png',
    description: 'Написал 250 комментариев с положительным рейтингом в разных темах.',
    rarity: 'epic',
    rarityLabel: 'ЭПИЧЕСКАЯ',
    holdersPct: '4,5%',
    karma: 120,
    secret: false,
    perks: [
      { type: 'nick_badge', label: 'Значок у ника' },
      { type: 'ring', label: 'Обводка: Коралловая', color: '#E85D4C', ringValue: '#E85D4C' }
    ],
    earned: false,
    progress: { current: 184, total: 250 }
  },
  {
    id: 'first_aid',
    code: '#010',
    branch: 'qa',
    branchLabel: 'Вопрос-ответ',
    title: 'Скорая техпомощь',
    image: 'assets/awards/first_aid.png',
    description: 'Дал первый полезный ответ в разделе «Вопрос-ответ».',
    date: '9 мая 2024',
    rarity: 'common',
    rarityLabel: 'ОБЫЧНАЯ',
    holdersPct: '28%',
    karma: 20,
    secret: false,
    perks: [],
    earned: true
  },
  {
    id: 'helper',
    code: '#011',
    branch: 'qa',
    branchLabel: 'Вопрос-ответ',
    title: 'Хелпер',
    image: 'assets/awards/helper.png',
    description: '25 ответов в «Вопрос-ответ» отмечены авторами как «Решение».',
    date: '18 января 2025',
    rarity: 'rare',
    rarityLabel: 'РЕДКАЯ',
    holdersPct: '8,7%',
    karma: 75,
    secret: false,
    perks: [
      { type: 'nick_badge', label: 'Значок у ника' },
      { type: 'ring', label: 'Обводка: Бирюзовая', color: '#51BCB6', ringValue: '#51BCB6' }
    ],
    earned: true
  },
  {
    id: 'hardware_oracle',
    code: '#012',
    branch: 'qa',
    branchLabel: 'Вопрос-ответ',
    title: 'Оракул железа',
    image: 'assets/awards/hardware_oracle.png',
    description: '100 ответов со статусом «Решение» — главный эксперт по технике.',
    rarity: 'legendary',
    rarityLabel: 'ЛЕГЕНДАРНАЯ',
    holdersPct: '0,6%',
    karma: 350,
    secret: false,
    perks: [
      { type: 'nick_badge', label: 'Значок у ника' },
      { type: 'ring', label: 'Обводка: Золотая', color: '#F5B400', ringValue: '#F5B400' }
    ],
    earned: false,
    progress: { current: 64, total: 100 }
  },
  {
    id: 'club_year',
    code: '#013',
    branch: 'veterans',
    branchLabel: 'Ветераны',
    title: 'Свой в доску',
    image: 'assets/awards/club_year.png',
    description: 'Провёл первый год на DNS Клубе вместе с сообществом.',
    date: '15 июня 2024',
    rarity: 'rare',
    rarityLabel: 'РЕДКАЯ',
    holdersPct: '22%',
    karma: 50,
    secret: false,
    perks: [],
    earned: true
  },
  {
    id: 'lore_keeper',
    code: '#014',
    branch: 'veterans',
    branchLabel: 'Ветераны',
    title: 'Хранитель лора',
    image: 'assets/awards/lore_keeper.png',
    description: '5 лет на DNS Клубе: помнит все главные релизы и баталии.',
    rarity: 'epic',
    rarityLabel: 'ЭПИЧЕСКАЯ',
    holdersPct: '5,4%',
    karma: 150,
    secret: false,
    perks: [{ type: 'cover_presets', label: 'Набор фирменных фонов' }],
    earned: false,
    progress: { current: 3, total: 5 }
  },
  {
    id: 'ten',
    code: '#015',
    branch: 'veterans',
    branchLabel: 'Ветераны',
    title: '10 лет на Клубе',
    image: 'assets/awards/ten.png',
    description: 'Десять лет с DNS Клубом — живая легенда сообщества.',
    date: '4 июня 2025',
    rarity: 'legendary',
    rarityLabel: 'ЛЕГЕНДАРНАЯ',
    holdersPct: '0,3%',
    karma: 500,
    secret: false,
    perks: [
      { type: 'nick_badge', label: 'Значок у ника' },
      { type: 'ring', label: 'Золотой градиент ветерана', color: 'linear-gradient(135deg, #FDE047, #EA580C)', ringValue: 'linear-gradient(135deg, #FDE047 0%, #EA580C 100%)' }
    ],
    earned: true
  },
  {
    id: 'twilight',
    code: '#016',
    branch: 'fun',
    branchLabel: 'Фан',
    title: 'Сумеречный воин',
    image: 'assets/card/twilight-art.png',
    isFullBleedArt: true,
    description: 'Был на посту ночью: проявлял активность с 02:00 до 05:00 в 3 разные ночи.',
    date: '31 октября 2024',
    rarity: 'epic',
    rarityLabel: 'ЭПИЧЕСКАЯ',
    holdersPct: '6,1%',
    karma: 100,
    secret: false,
    perks: [
      { type: 'nick_badge', label: 'Значок у ника' },
      { type: 'ring', label: 'Обводка: Ночная фиолетовая', color: '#9C72FF', ringValue: '#9C72FF' }
    ],
    earned: true
  },
  {
    id: 'no_reboot',
    code: '#017',
    branch: 'fun',
    branchLabel: 'Фан',
    title: 'Без перезагрузки',
    image: 'assets/awards/no_reboot.png',
    description: 'Провёл на Клубе 10 активных часов за одну неделю.',
    date: '8 ноября 2025',
    rarity: 'epic',
    rarityLabel: 'ЭПИЧЕСКАЯ',
    holdersPct: '2,8%',
    karma: 120,
    secret: true,
    perks: [{ type: 'ring', label: 'Обводка: Неоново-зелёная', color: '#3DBE8C', ringValue: '#3DBE8C' }],
    earned: true
  },
  {
    id: 'jack_of_all',
    code: '#018',
    branch: 'fun',
    branchLabel: 'Фан',
    title: 'Мастер на все руки',
    image: '',
    description: 'За одну неделю написал пост, помог в «Вопрос-ответ» и зажёг в комментариях.',
    rarity: 'legendary',
    rarityLabel: 'ЛЕГЕНДАРНАЯ',
    holdersPct: '0,9%',
    karma: 250,
    secret: true,
    perks: [
      { type: 'nick_badge', label: 'Значок у ника' },
      { type: 'ring', label: 'RGB-обводка', color: 'conic-gradient(#ff5e5e, #ffbd2e, #34d399, #38bdf8, #a855f7, #ff5e5e)', ringValue: 'conic-gradient(from 0deg, #ff5e5e, #ffbd2e, #34d399, #38bdf8, #a855f7, #ff5e5e)' }
    ],
    earned: false
  }
];

function isRingUnlocked(ringItem) {
  if (!ringItem || !ringItem.unlockBy) return true;
  return Boolean(AUTHOR_AWARDS.find(a => a.id === ringItem.unlockBy && a.earned));
}

function getAwardPerkRingValue(award) {
  const ringPerk = (award?.perks || []).find(p => p.type === 'ring' && p.ringValue);
  return ringPerk ? ringPerk.ringValue : null;
}

function hasNickBadgePerk(award) {
  return Boolean((award?.perks || []).some(p => p.type === 'nick_badge'));
}

const NICK_BADGE_ICONS = {
  // Редактор — бирюзово-фиолетовый медальон с пером/клинком и искрами
  editor: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="10" y1="8" x2="30" y2="30" gradientUnits="userSpaceOnUse">
        <stop stop-color="#bae6fd"/><stop offset="0.55" stop-color="#38bdf8"/><stop offset="1" stop-color="#6366f1"/>
      </linearGradient>
      <linearGradient id="${uid}-b" x1="9" y1="22" x2="18" y2="31" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fde047"/><stop offset="1" stop-color="#d97706"/>
      </linearGradient>
    </defs>
    <path d="M9 12l2-1-1 2zM31 28l-2 1 1-2zM29 11l1.5.5-1.5.5-.5 1.5-.5-1.5-1.5-.5 1.5-.5.5-1.5z" fill="#e0f2fe" fill-opacity="0.75"/>
    <path d="M17.5 18.5L26.8 9.2l4.4.4-.4 4.4-9.3 9.3-4-4.8Z" fill="url(#${uid}-a)"/>
    <path d="M17.5 18.5l9.3-9.3 2.1 2.1-9.3 9.3-2.1-2.1Z" fill="#fff" fill-opacity="0.45"/>
    <path d="M14.2 15.8l10 10-2.1 2.1-2.6-1.8-6 6-4.2-4.2 6-6-1.8-2.6.7-3.5Z" fill="url(#${uid}-b)"/>
    <circle cx="15.8" cy="24.2" r="2.1" fill="#a855f7" stroke="#fef08a" stroke-width="1"/>
  </svg>`,

  // Горящая клавиатура — красно-бордовое ядро с многослойным огнём
  keyboard: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="20" y1="6" x2="20" y2="33" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fde047"/><stop offset="0.45" stop-color="#fb923c"/><stop offset="1" stop-color="#dc2626"/>
      </linearGradient>
      <linearGradient id="${uid}-b" x1="20" y1="15" x2="20" y2="32" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fef9c3"/><stop offset="0.65" stop-color="#fbbf24"/><stop offset="1" stop-color="#f97316"/>
      </linearGradient>
    </defs>
    <path d="M21.8 6.5c.8 4.4-2.5 6.8-3.8 9.2-1-2.2-1.2-4-1.1-5.6-3.4 2.7-6.9 7.2-6.9 12.6a10 10 0 0 0 20 0c0-5.8-3.7-11.5-8.2-16.2Z" fill="url(#${uid}-a)"/>
    <path d="M21.1 15.8c.7 2.8-1 4.6-2.1 6-.7-1.3-.9-2.2-.8-3.4-2.1 1.7-3.9 4.2-3.9 7.3a5.7 5.7 0 0 0 11.4 0c0-3.6-2-7-4.6-9.9Z" fill="url(#${uid}-b)"/>
    <path d="M20 22.8c.4 1.3-.6 2.5-.6 3.7a2.6 2.6 0 0 0 5.2 0c0-1.6-1.4-2.8-2.6-3.7-.6-.4-1.5-.3-2 0Z" fill="#fff" fill-opacity="0.82"/>
    <path d="M11 11l1.2 2-2-.6zM30 13l1.4-.4-.9 1.6z" fill="#fde68a" fill-opacity="0.85"/>
  </svg>`,

  // Повелитель ленты — огненно-золотая корона на вишнёво-фиолетовом ядре
  feed_king: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="8" y1="10" x2="32" y2="30" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fef08a"/><stop offset="0.52" stop-color="#f59e0b"/><stop offset="1" stop-color="#be123c"/>
      </linearGradient>
    </defs>
    <path d="M9 11l1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6.6-1.6zM31 12l1.2.4-1.2.4-.4 1.2-.4-1.2-1.2-.4 1.2-.4.4-1.2z" fill="#fef08a" fill-opacity="0.85"/>
    <path d="M8.2 26.8L10.4 14l6.2 5.4L20 10.6l3.4 8.8 6.2-5.4 2.2 12.8H8.2Z" fill="url(#${uid}-a)"/>
    <path d="M11.6 25l1.2-7 4.4 3.9L20 14.5l2.8 7.4 4.4-3.9 1.2 7H11.6Z" fill="#fef9c3" fill-opacity="0.35"/>
    <rect x="9" y="27.4" width="22" height="3.2" rx="1.6" fill="#fde047"/>
    <circle cx="20" cy="9.6" r="2" fill="#fff"/>
    <circle cx="9.8" cy="13.2" r="1.7" fill="#fef08a"/>
    <circle cx="30.2" cy="13.2" r="1.7" fill="#fef08a"/>
    <path d="M20 20.5l1.6 2.5-1.6 2.5-1.6-2.5 1.6-2.5Z" fill="#fff"/>
  </svg>`,

  // Архимаг дискуссий — яркая неоновая молния с осколками (как 3-й значок в референсе!)
  archmage: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="20" y1="6" x2="20" y2="34" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fff"/><stop offset="0.5" stop-color="#f5d0fe"/><stop offset="1" stop-color="#d946ef"/>
      </linearGradient>
    </defs>
    <path d="M10.5 13l3.2 1-1.2 2.4zM29 12.5l-3 .9 1 2.2zM9.8 25l3.1-.8-1-2.2zM29.6 25.5l-2.8-1.4.8-2.2zM20 6.5l1.4 3h-2.8z" fill="#fde68a" fill-opacity="0.88"/>
    <path d="M26.5 7.5L12.8 21.2h6.8l-5.8 11.6L28.5 18h-7l5-10.5Z" fill="url(#${uid}-a)"/>
    <path d="M26.5 7.5L12.8 21.2h6.8l-5.8 11.6L28.5 18h-7l5-10.5Z" stroke="#e879f9" stroke-width="1.4" stroke-linejoin="round" stroke-opacity="0.75"/>
  </svg>`,

  // Хелпер — сияющий щит с золотой каймой и ромбом (как центральный щит в референсе!)
  helper: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-rim" x1="10" y1="7" x2="30" y2="33" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fef08a"/><stop offset="0.55" stop-color="#f59e0b"/><stop offset="1" stop-color="#b45309"/>
      </linearGradient>
      <linearGradient id="${uid}-core" x1="20" y1="9" x2="20" y2="31" gradientUnits="userSpaceOnUse">
        <stop stop-color="#c084fc"/><stop offset="0.55" stop-color="#7c3aed"/><stop offset="1" stop-color="#4c1d95"/>
      </linearGradient>
      <linearGradient id="${uid}-gem" x1="16" y1="15" x2="24" y2="25" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fef9c3"/><stop offset="1" stop-color="#f59e0b"/>
      </linearGradient>
    </defs>
    <path d="M20 6.5l11.2 4.3v8.4c0 6.7-4.5 12-11.2 14.3C13.3 31.2 8.8 25.9 8.8 19.2v-8.4L20 6.5Z" fill="url(#${uid}-rim)"/>
    <path d="M20 9.4l8.4 3.2v6.5c0 5.1-3.4 9.1-8.4 10.9-5-1.8-8.4-5.8-8.4-10.9v-6.5L20 9.4Z" fill="url(#${uid}-core)"/>
    <path d="M20 13.8l2 4.2 4.2 2-4.2 2-2 4.2-2-4.2-4.2-2 4.2-2 2-4.2Z" fill="url(#${uid}-gem)"/>
  </svg>`,

  // Оракул железа — золотые лучи / солнечный чип на бордово-пурпурном ядре
  hardware_oracle: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="8" y1="8" x2="32" y2="32" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fef9c3"/><stop offset="0.55" stop-color="#fbbf24"/><stop offset="1" stop-color="#ea580c"/>
      </linearGradient>
    </defs>
    <path d="M20 7.2v4.6M20 28.2v4.6M7.2 20h4.6M28.2 20h4.6M11 11l3.2 3.2M25.8 25.8L29 29M29 11l-3.2 3.2M14.2 25.8L11 29" stroke="url(#${uid}-a)" stroke-width="2.6" stroke-linecap="round"/>
    <rect x="12.8" y="12.8" width="14.4" height="14.4" rx="3.8" fill="url(#${uid}-a)"/>
    <rect x="16.2" y="16.2" width="7.6" height="7.6" rx="2" fill="#451a03"/>
    <circle cx="20" cy="20" r="2.1" fill="#fef08a"/>
  </svg>`,

  // 10 лет на Клубе — ветеранский золотой медальон со щитом и цифрой 10
  ten: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="20" y1="7" x2="20" y2="33" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fef9c3"/><stop offset="0.5" stop-color="#fbbf24"/><stop offset="1" stop-color="#ea580c"/>
      </linearGradient>
    </defs>
    <path d="M20 6.8l10.6 4.2v7.8c0 6.5-4.3 11.7-10.6 13.8C13.7 30.5 9.4 25.3 9.4 18.8V11L20 6.8Z" fill="url(#${uid}-a)" fill-opacity="0.28" stroke="url(#${uid}-a)" stroke-width="2.2"/>
    <path d="M20 9.6l1.1 2.2 2.4.4-1.7 1.7.4 2.4-2.2-1.1-2.2 1.1.4-2.4-1.7-1.7 2.4-.4 1.1-2.2Z" fill="#fef08a"/>
    <text x="20" y="26.4" text-anchor="middle" fill="#fef9c3" font-family="PT Sans, sans-serif" font-size="14" font-weight="700" letter-spacing="-0.6">10</text>
  </svg>`,

  // Сумеречный воин — энергетический полумесяц / вихрь (как правый нижний в референсе!)
  twilight: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="10" y1="8" x2="31" y2="31" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fef08a"/><stop offset="0.45" stop-color="#c084fc"/><stop offset="1" stop-color="#38bdf8"/>
      </linearGradient>
    </defs>
    <path d="M29.8 25.6A11.5 11.5 0 1 1 20.4 8.2a13.5 13.5 0 0 0 9.4 17.4Z" fill="url(#${uid}-a)"/>
    <circle cx="20.4" cy="20" r="8.2" stroke="#e9d5ff" stroke-width="1.4" stroke-opacity="0.45" stroke-dasharray="10 6"/>
    <path d="M26.5 10l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2 1.2-3Z" fill="#fff"/>
  </svg>`,

  // Мастер на все руки — ледяная S-молния / вихрь (как левый нижний в референсе!)
  jack_of_all: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="10" y1="7" x2="30" y2="33" gradientUnits="userSpaceOnUse">
        <stop stop-color="#e0f2fe"/><stop offset="0.5" stop-color="#22d3ee"/><stop offset="1" stop-color="#6366f1"/>
      </linearGradient>
    </defs>
    <path d="M24.2 7.5c-5.8.6-9.8 4.4-9.8 8.3 0 3.7 3.8 5.2 7.4 6.2 2.4.7 3.7 1.8 3.1 3.7-.7 2.2-3.4 4.2-8.4 4.7 6.8.5 12-3 12-7.8 0-4-3.7-5.6-7.3-6.6-2.5-.7-3.7-1.6-3.2-3.5.6-2 2.8-3.8 6.2-5Z" fill="url(#${uid}-a)"/>
    <path d="M10.5 14l2.2-1.2-.8 2.4zM29.8 26.8l-2.3 1.1.9-2.3zM28 11l1.5.5-1.5.5-.5 1.5-.5-1.5-1.5-.5 1.5-.5.5-1.5z" fill="#cffafe" fill-opacity="0.88"/>
  </svg>`,

  // Первый контакт — светящийся бабл приветствия и искра сигнала
  first_contact: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="8" y1="9" x2="32" y2="31" gradientUnits="userSpaceOnUse">
        <stop stop-color="#bae6fd"/><stop offset="0.55" stop-color="#38bdf8"/><stop offset="1" stop-color="#0284c7"/>
      </linearGradient>
    </defs>
    <path d="M10 13.5C10 11 12 9 14.5 9h11C28 9 30 11 30 13.5v8.2c0 2.5-2 4.5-4.5 4.5H17l-5.2 4.1c-.7.6-1.8.1-1.8-.8V13.5Z" fill="url(#${uid}-a)"/>
    <circle cx="15.5" cy="17.6" r="1.8" fill="#fff"/>
    <circle cx="20" cy="17.6" r="1.8" fill="#fef08a"/>
    <circle cx="24.5" cy="17.6" r="1.8" fill="#fff"/>
    <path d="M29.5 7.5l1.2 2.4 2.4 1.2-2.4 1.2-1.2 2.4-1.2-2.4-2.4-1.2 2.4-1.2 1.2-2.4Z" fill="#fef08a"/>
  </svg>`,

  // Первая сборка — стилизованный системный блок / куб сборки с неоновым окном
  first_build: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="10" y1="7" x2="30" y2="33" gradientUnits="userSpaceOnUse">
        <stop stop-color="#93c5fd"/><stop offset="0.55" stop-color="#3b82f6"/><stop offset="1" stop-color="#1d4ed8"/>
      </linearGradient>
    </defs>
    <rect x="10.5" y="7.8" width="19" height="24.4" rx="3.8" fill="url(#${uid}-a)"/>
    <rect x="13.5" y="11" width="13" height="12.5" rx="2.2" fill="#0f172a"/>
    <path d="M16.4 17.2l2.3 2.4 4.9-5" stroke="#5eead4" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="20" cy="27.4" r="2.1" fill="#fde047"/>
  </svg>`,

  // Разгон пошёл — спидометр / тахометр с огненной стрелкой
  overclock: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="7" y1="24" x2="33" y2="12" gradientUnits="userSpaceOnUse">
        <stop stop-color="#34d399"/><stop offset="0.5" stop-color="#fde047"/><stop offset="1" stop-color="#ef4444"/>
      </linearGradient>
    </defs>
    <path d="M9.2 26.2a11.8 11.8 0 1 1 21.6 0" stroke="url(#${uid}-a)" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M20 22.8l7.2-8.2" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="20" cy="23.2" r="3" fill="#fde047" stroke="#7c2d12" stroke-width="1"/>
    <path d="M14 28.5h12" stroke="#fed7aa" stroke-width="2" stroke-linecap="round" stroke-opacity="0.7"/>
  </svg>`,

  // Искра в треде — яркая вспышка диалога
  thread_spark: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="9" y1="7" x2="31" y2="33" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fef08a"/><stop offset="0.5" stop-color="#fb923c"/><stop offset="1" stop-color="#f43f5e"/>
      </linearGradient>
    </defs>
    <path d="M20 6.5l3.2 8.2 8.3 3.3-8.3 3.3L20 29.5l-3.2-8.2L8.5 18l8.3-3.3L20 6.5Z" fill="url(#${uid}-a)"/>
    <path d="M20 12.2l1.4 3.8 3.8 1.5-3.8 1.5L20 22.8l-1.4-3.8-3.8-1.5 3.8-1.5L20 12.2Z" fill="#fff"/>
    <circle cx="28.5" cy="9.5" r="1.5" fill="#fef08a"/>
    <circle cx="10.8" cy="27.5" r="1.3" fill="#fda4af"/>
  </svg>`,

  // Душа треда — сияющее сердце с аурой
  thread_soul: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="8" y1="10" x2="32" y2="31" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fda4af"/><stop offset="0.48" stop-color="#ec4899"/><stop offset="1" stop-color="#9333ea"/>
      </linearGradient>
    </defs>
    <path d="M20 31.2S8.2 23.9 8.2 15.8A6.3 6.3 0 0 1 20 12.9a6.3 6.3 0 0 1 11.8 2.9c0 8.1-11.8 15.4-11.8 15.4Z" fill="url(#${uid}-a)"/>
    <path d="M13.6 13.8a3.2 3.2 0 0 1 3.6-1.2" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-opacity="0.78"/>
    <path d="M29.2 9l1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1 1-2.2Z" fill="#fef08a"/>
  </svg>`,

  // Скорая техпомощь — светящийся крест помощи в ромбе/щитке
  first_aid: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="9" y1="9" x2="31" y2="31" gradientUnits="userSpaceOnUse">
        <stop stop-color="#a7f3d0"/><stop offset="0.52" stop-color="#10b981"/><stop offset="1" stop-color="#047857"/>
      </linearGradient>
    </defs>
    <circle cx="20" cy="20" r="11.5" fill="url(#${uid}-a)"/>
    <path d="M17.2 12.2h5.6v5h5v5.6h-5v5h-5.6v-5h-5v-5.6h5v-5Z" fill="#fff"/>
    <path d="M29.5 8.5l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2Z" fill="#fef08a"/>
  </svg>`,

  // Свой в доску — праздничная медаль-звезда со свечением
  club_year: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="9" y1="7" x2="31" y2="32" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fef08a"/><stop offset="0.5" stop-color="#f59e0b"/><stop offset="1" stop-color="#d97706"/>
      </linearGradient>
    </defs>
    <path d="M20 7.2l3.8 7.8 8.6 1.2-6.2 6 1.5 8.6L20 26.8l-7.7 4 1.5-8.6-6.2-6 8.6-1.2L20 7.2Z" fill="url(#${uid}-a)"/>
    <path d="M20 12.4l1.9 3.9 4.3.6-3.1 3 .7 4.3-3.8-2-3.8 2 .7-4.3-3.1-3 4.3-.6 1.9-3.9Z" fill="#fff" fill-opacity="0.55"/>
  </svg>`,

  // Хранитель лора — сияющая раскрытая книга с магической искрой
  lore_keeper: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="7" y1="14" x2="33" y2="30" gradientUnits="userSpaceOnUse">
        <stop stop-color="#ddd6fe"/><stop offset="0.55" stop-color="#a78bfa"/><stop offset="1" stop-color="#6d28d9"/>
      </linearGradient>
    </defs>
    <path d="M20 14.5c-3-2.4-7.5-2.8-11.2-1.8v14.8c3.7-1 8.2-.6 11.2 1.8 3-2.4 7.5-2.8 11.2-1.8V12.7c-3.7-1-8.2-.6-11.2 1.8Z" fill="url(#${uid}-a)"/>
    <path d="M20 14.5v14.8" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M20 6.5l1.4 3 3 1.4-3 1.4L20 15.3l-1.4-3-3-1.4 3-1.4L20 6.5Z" fill="#fde047"/>
  </svg>`,

  // Без перезагрузки — неоновый знак бесконечности / цикл аптайма
  no_reboot: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="6" y1="14" x2="34" y2="26" gradientUnits="userSpaceOnUse">
        <stop stop-color="#5eead4"/><stop offset="0.5" stop-color="#34d399"/><stop offset="1" stop-color="#38bdf8"/>
      </linearGradient>
    </defs>
    <path d="M13.5 14.5c-3 0-5.5 2.4-5.5 5.5s2.5 5.5 5.5 5.5c4.2 0 8.8-11 13-11 3 0 5.5 2.4 5.5 5.5s-2.5 5.5-5.5 5.5c-4.2 0-8.8-11-13-11Z" stroke="url(#${uid}-a)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="13.5" cy="20" r="1.4" fill="#fef08a"/>
    <circle cx="26.5" cy="20" r="1.4" fill="#fff"/>
  </svg>`
};

let nickBadgeUidCounter = 0;
function renderNickBadgeIcon(awardOrId, extraClass = '') {
  const id = typeof awardOrId === 'string' ? awardOrId : awardOrId?.id;
  const builder = NICK_BADGE_ICONS[id];
  if (!builder) return '';
  nickBadgeUidCounter += 1;
  return `<span class="nb-icon nb-${id}${extraClass ? ` ${extraClass}` : ''}" aria-hidden="true"><span class="nb-core">${builder(`nbg${nickBadgeUidCounter}`)}</span></span>`;
}

function canUploadCustomCover() {
  return Boolean(AUTHOR_AWARDS.find(a => a.id === 'overclock' && a.earned));
}

const AUTHOR_POSTS = [
  {
    id: 'a-intel',
    title: 'Первыми в линейке Intel Nova Lake-S выйдут игровые процессоры с кешем до 144 МБ — Wccftech',
    image: 'assets/post-intel.png',
    tag: 'Обзоры техники',
    votes: 18,
    comments: 120,
    reactions: 121,
    userVote: 0,
    pinned: true
  },
  {
    id: 'a-inwin',
    title: 'В DNS появились новые ПК-корпуса InWin DLITE, PRISM, COVALENT и W50',
    image: 'assets/post-inwin.png',
    tag: 'Обзоры техники',
    votes: 4,
    comments: 12,
    reactions: null,
    userVote: 0,
    pinned: true
  },
  {
    id: 'a-asrock',
    title: 'ASRock начала готовить платы LGA 1700 к выходу новых процессоров Intel Raptor Lake NEXT',
    image: 'assets/post-asrock.png',
    tag: 'Обзоры техники',
    votes: 10,
    comments: 17,
    reactions: null,
    userVote: 0,
    pinned: true
  },
  {
    id: 'a-witch',
    title: 'Вернусь к обсуждению фильмов/мультфильмов',
    excerpt: 'Сходил сегодня на «Ведьмин лес», легкое приятное фэнтези, хоть и 18+. Выбрал я его совершенно спонтанно, просто увидел в прокате, купил билет и поехал...',
    image: 'assets/post-witch.png',
    tag: 'Игры и настолки',
    votes: 9,
    comments: 17,
    reactions: null,
    userVote: 0,
    pinned: false
  },
  {
    id: 'a-portal',
    title: 'У новой PlayStation Portal оказалось 128 ГБ памяти для «будущих функций»',
    excerpt: 'Sony 10 декабря выпустила на японском рынке обновленную версию PlayStation Portal, которая отличается от первой модели наличием встроенного накопителя...',
    image: 'assets/post-portal.png',
    tag: 'Игры и настолки',
    votes: 23,
    comments: 2,
    reactions: null,
    userVote: 0,
    pinned: false
  },
  {
    id: 'a-nex',
    title: 'Консоль NEX Playground опять обошла Xbox по продажам в США на «Черную пятницу» — Circana',
    excerpt: 'Аналитик Мэт Пискателла из Circana предоставил данные о продажах игровых консолей за ноябрь.',
    image: 'assets/post-nex.png',
    tag: 'Игры и настолки',
    votes: 23,
    comments: 2,
    reactions: null,
    userVote: 0,
    pinned: false
  }
];

const AUTHOR_TABS = ['Статьи 34', 'Вопрос-ответ 12', 'Лента 258', 'Комментарии 134'];
const AUTHOR_TAGS = ['Все', 'Обзоры техники', 'Игры и настолки', 'Warhammer 40 000', 'Коточетверг'];

const authorState = {
  mode: 'visitor',
  name: 'Isaac Clarke',
  avatar: 'assets/avatar-overlay.png',
  ring: AUTHOR_RING_COLORS[0],
  cover: 'assets/cover.png',
  badgeId: null,
  tab: 'Лента 258',
  tag: 'Все',
  sort: 'По популярности',
  bio: 'Автор проекта Tehprosto.Ru. Несколько лет работал в отделе рекламаций крупного ритейлера, подробно изучил особенности современной электроники.'
};

function renderLockedIconSvg(size, isSecret) {
  if (isSecret) {
    return `<span class="locked-q-mark" aria-hidden="true">?</span>`;
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;
}

function renderAuthorMiniAvatar(size, ring, src) {
  const ringWidth = Math.max(2, Math.round(size * 0.065));
  const white = Math.max(2, Math.round(size * 0.04));
  const photo = size - ringWidth * 2;
  return `
    <span class="author-mini-ring" style="width:${size}px;height:${size}px;background:${ring};padding:${ringWidth}px;">
      <img class="author-mini-avatar" src="${src}" alt="" width="${photo}" height="${photo}" style="width:${photo}px;height:${photo}px;border-width:${white}px;" />
    </span>
  `;
}

function renderAuthorPage() {
  const isAuthor = authorState.mode === 'author';
  document.querySelectorAll('[data-author-mode]').forEach(b => {
    b.classList.toggle('active', b.dataset.authorMode === authorState.mode);
  });

  document.getElementById('authorCoverImg').src = authorState.cover;
  const authorNameEl = document.querySelector('#viewAuthor .author-name');
  if (authorNameEl) authorNameEl.textContent = authorState.name || 'Isaac Clarke';
  const authorAvatarImg = document.querySelector('#authorAvatarWrap .avatar-photo');
  if (authorAvatarImg) {
    authorAvatarImg.src = authorState.avatar;
    authorAvatarImg.alt = authorState.name || 'Isaac Clarke';
  }
  document.getElementById('authorAvatarWrap').style.setProperty('--ring', authorState.ring);
  document.getElementById('authorBio').textContent = authorState.bio;

  const { current: authorStatus } = getCurrentAuthorStatus();
  const currentSector = getCurrentSector();
  const { myRank } = getSortedSectorLeaderboard();
  const karmaLabelEl = document.getElementById('authorKarmaLabel');
  if (karmaLabelEl) {
    karmaLabelEl.textContent = `${formatSpacedNumber(authorProgression.karma)} · ${authorStatus.title}`;
  }
  const sectorLabelEl = document.getElementById('authorSectorLabel');
  if (sectorLabelEl) {
    sectorLabelEl.textContent = `${currentSector.shortName} · #${myRank}`;
  }

  const badge = AUTHOR_AWARDS.find(a => a.earned && hasNickBadgePerk(a) && a.id === authorState.badgeId);
  document.getElementById('authorNickBadgeSlot').innerHTML = badge
    ? `<button type="button" class="nick-badge" data-open-award="${badge.id}" aria-label="${badge.title}">
         ${renderNickBadgeIcon(badge.id, 'is-profile')}
         <span class="tip">${badge.title}. ${badge.description}</span>
       </button>`
    : '';

  const analyticsIconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="M7 16v-5"/><path d="M12 16V8"/><path d="M17 16v-3"/></svg>`;
  document.getElementById('authorHeroActions').innerHTML = isAuthor
    ? `<button type="button" class="icon-btn" id="authorAnalyticsBtn" title="Аналитика" aria-label="Аналитика">${analyticsIconSvg}</button>
       <button type="button" class="primary-btn" id="authorEditBtn">Редактировать</button>`
    : `<button type="button" class="icon-btn" id="authorAskBtn" aria-label="Спросить"><img src="assets/ask.svg" alt="" width="20" height="20" /></button>
       <button type="button" class="primary-btn" id="authorFollowBtn">Подписаться</button>`;

  const earnedList = AUTHOR_AWARDS.filter(a => a.earned);
  const rarityRank = { legendary: 4, epic: 3, rare: 2, common: 1 };
  const sortedEarned = [...earnedList].sort((a, b) => (rarityRank[b.rarity] || 0) - (rarityRank[a.rarity] || 0));
  const visibleAwards = sortedEarned.slice(0, 3);

  const countEl = document.getElementById('authorAwardsCount');
  if (countEl) {
    countEl.textContent = String(earnedList.length);
  }

  document.getElementById('authorAwardsGrid').innerHTML = visibleAwards.map(a => {
    const medallionHtml = NICK_BADGE_ICONS[a.id]
      ? renderNickBadgeIcon(a.id, 'is-shelf')
      : `<span class="nb-icon is-shelf nb-rarity-${a.rarity || 'common'}" aria-hidden="true">
           <span class="nb-core nb-core-img">
             <img src="${a.image}" alt="" />
           </span>
         </span>`;

    return `<button type="button" class="award-shelf-item" data-open-award="${a.id}" data-rarity="${a.rarity || 'common'}" title="${escapeHtml(`${a.title}. ${a.description || ''}`)}">
      ${medallionHtml}
      <span class="award-shelf-title">${escapeHtml(a.title)}</span>
      <span class="award-shelf-rarity is-${a.rarity || 'common'}">${escapeHtml(a.rarityLabel)}</span>
    </button>`;
  }).join('');

  document.getElementById('authorCommunitiesList').innerHTML = CLUBS.slice(0, 6).map(club => `
    <button type="button" class="community" data-open-club="${club.id}">
      <span class="comm-avatar">
        <img class="bg" src="${club.bgSvg}" alt="" width="34" height="34" />
        <img class="fg" src="${club.iconSvg}" alt="" />
      </span>
      <span>${club.title}</span>
    </button>
  `).join('');

  const pinned = AUTHOR_POSTS.filter(p => p.pinned);
  document.getElementById('authorPinnedGrid').innerHTML = pinned.length
    ? pinned.map((p, idx) => {
      const canOpen = idx === 0 || p.id === 'a-intel';
      return `
      <article class="card${canOpen ? ' is-clickable' : ''}"${canOpen ? ` data-open-article="${p.id}"` : ''}>
        <div class="card-photo">
          <img src="${p.image}" alt="" />
          ${isAuthor ? `<button type="button" class="pin-btn on" data-author-pin="${p.id}" title="Открепить" aria-label="Открепить">${PIN_ICON_SVG}</button>` : ''}
        </div>
        <div class="card-body">
          <h3>${p.title}</h3>
          ${renderAuthorActionsHtml(p, { clickableComments: canOpen })}
        </div>
      </article>
    `;
    }).join('')
    : '<div class="empty">Закреплённых статей пока нет.</div>';

  document.getElementById('authorFeedTabs').innerHTML = AUTHOR_TABS.map(t => `
    <button type="button" class="tab${authorState.tab === t ? ' active' : ''}" data-author-tab="${t}">${t}</button>
  `).join('');

  document.getElementById('authorFeedTags').innerHTML = AUTHOR_TAGS.map(t => `
    <button type="button" class="tag${authorState.tag === t ? ' active' : ''}" data-author-tag="${t}">${t}</button>
  `).join('');

  renderAuthorFeed();
}

const PIN_ICON_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>';

function renderAuthorActionsHtml(p, options = {}) {
  const commentAttr = options.clickableComments ? ` data-open-article-comments="${p.id}"` : '';
  return `
    <div class="actions">
      <div class="vote">
        <button type="button" class="${p.userVote === 1 ? 'on-up' : ''}" data-author-vote="${p.id}:1" aria-label="Плюс">
          <img src="assets/chevron-up.svg" alt="" width="20" height="20" />
        </button>
        <span>${formatCompact(p.votes)}</span>
        <button type="button" class="${p.userVote === -1 ? 'on-down' : ''}" data-author-vote="${p.id}:-1" aria-label="Минус">
          <img src="assets/chevron-down.svg" alt="" width="20" height="20" />
        </button>
      </div>
      <button type="button" class="react"${commentAttr} aria-label="Комментарии">
        <img src="assets/chat.svg" alt="" width="20" height="20" />
        <span>${formatCompact(p.comments)}</span>
      </button>
      ${p.reactions != null
        ? `<button type="button" class="react" aria-label="Реакции"><img src="assets/emoji.png" alt="" width="20" height="20" /><span>${formatCompact(p.reactions)}</span></button>`
        : `<button type="button" class="react icon-only" aria-label="Реакции"><img src="assets/smile.svg" alt="" width="20" height="20" /></button>`}
    </div>
  `;
}

function renderAuthorFeed() {
  const isAuthor = authorState.mode === 'author';
  let list = AUTHOR_POSTS.filter(p => !p.pinned);
  if (authorState.tag !== 'Все') {
    list = list.filter(p => p.tag === authorState.tag);
  }
  if (authorState.sort === 'Сначала старые') {
    list = [...list].reverse();
  } else if (authorState.sort === 'По популярности') {
    list = [...list].sort((a, b) => b.votes - a.votes);
  }

  document.getElementById('authorFeedList').innerHTML = list.length
    ? list.map(p => `
      <article class="row">
        <div class="row-photo">
          <img src="${p.image}" alt="" />
          ${isAuthor ? `<button type="button" class="pin-btn" data-author-pin="${p.id}" title="Закрепить" aria-label="Закрепить">${PIN_ICON_SVG}</button>` : ''}
        </div>
        <div class="row-body">
          <h3>${p.title}</h3>
          ${p.excerpt ? `<p>${p.excerpt}</p>` : ''}
          ${renderAuthorActionsHtml(p)}
        </div>
      </article>
    `).join('')
    : '<div class="empty">По выбранному тегу публикаций пока нет.</div>';
}

const RU_MONTHS_GEN = {
  'января': '01', 'февраля': '02', 'марта': '03', 'апреля': '04',
  'мая': '05', 'июня': '06', 'июля': '07', 'августа': '08',
  'сентября': '09', 'октября': '10', 'ноября': '11', 'декабря': '12'
};

function formatCardShortDate(dateStr) {
  if (!dateStr) return '';
  if (dateStr === 'только что') {
    const now = new Date();
    const dd = String(now.getDate()).padStart(2, '0');
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    return `${dd}.${mm}.${now.getFullYear()}`;
  }
  const m = String(dateStr).trim().match(/^(\d{1,2})\s+([а-яё]+)\s+(\d{4})$/i);
  if (m) {
    const mm = RU_MONTHS_GEN[m[2].toLowerCase()];
    if (mm) return `${m[1].padStart(2, '0')}.${mm}.${m[3]}`;
  }
  return String(dateStr);
}

function openBestiaryAwardCard(awardId, options = {}) {
  closeModal();
  const isUnlockMode = Boolean(options.unlockedNow);
  const list = (authorState.mode === 'author' || isUnlockMode) ? AUTHOR_AWARDS : AUTHOR_AWARDS.filter(a => a.earned);
  const idx = Math.max(0, list.findIndex(a => a.id === awardId));
  const award = list[idx] || AUTHOR_AWARDS[0];
  const prevAward = list[(idx - 1 + list.length) % list.length];
  const nextAward = list[(idx + 1) % list.length];

  el.modalBackdrop.hidden = false;
  syncOverlayScrollLock();
  el.modalBackdrop.classList.add('is-award-showcase');
  el.modalDialog.className = 'modal pixel-card-modal';
  el.modalDefaultHead.hidden = true;

  const theme = window.AwardCardFX
    ? window.AwardCardFX.getTheme(award)
    : {
        beam: [248, 198, 72],
        glow: [224, 155, 24],
        accent: '#ffd86b',
        flash: '#fff9dc',
        rim: '#ffe484',
        frameBg: 'linear-gradient(148deg, #9C72FF 2.67%, #D9E1FF 51.34%, #449AFF 98.17%)',
        holdersColor: 'rgba(195, 169, 255, 0.69)',
        chipBg: 'rgba(156, 114, 255, 0.20)',
        svgFilter: 'none'
      };

  const isHiddenSecret = Boolean(award.secret && !award.earned);
  const displayTitle = isHiddenSecret ? 'Секретная награда' : award.title;
  const displayDesc = isHiddenSecret
    ? 'Секретное достижение — условие и бонусы откроются после получения.'
    : award.description;
  const displayRarity = isHiddenSecret ? 'СЕКРЕТНАЯ' : award.rarityLabel;
  const cardRarityAttr = award.earned ? award.rarity : 'locked';
  const pct = award.progress ? Math.round((award.progress.current / award.progress.total) * 100) : 100;
  const topBadgeText = 'ДОСТИЖЕНИЕ РАЗБЛОКИРОВАНО';
  const topDateLabel = award.earned
    ? formatCardShortDate(award.date)
    : (isHiddenSecret ? 'СКРЫТО' : 'В ПРОЦЕССЕ');
  const holdersLineText = isHiddenSecret
    ? 'редкая пасхалка клуба'
    : `есть у ${award.holdersPct} пользователей`;

  const rewardChips = [
    `<span class="card-reward-chip">
       <span class="card-chip-icon"><img src="assets/card/diamond-shine.svg" alt="" width="20" height="20" /></span>
       <span>+${award.karma} к карме</span>
     </span>`
  ];
  if (!isHiddenSecret && award.perks && award.perks.length) {
    award.perks.forEach(p => {
      const iconHtml = p.color
        ? `<i class="card-chip-dot" style="background:${p.color}"></i>`
        : `<img src="assets/card/star-mark.svg" alt="" width="20" height="20" />`;
      rewardChips.push(
        `<span class="card-reward-chip">
           <span class="card-chip-icon">${iconHtml}</span>
           <span>${p.label}</span>
         </span>`
      );
    });
  }
  const progressTrayHtml = (!award.earned && !isHiddenSecret && award.progress)
    ? `<div class="card-tray-progress">
         <div class="pixel-progress-track">
           <div class="pixel-progress-fill" style="width:${pct}%"></div>
         </div>
         <span class="pixel-progress-text">Прогресс: ${award.progress.current} из ${award.progress.total}</span>
       </div>`
    : '';
  const chipsTrayHtml = `<div class="card-chips-tray">${rewardChips.join('')}${progressTrayHtml}</div>`;

  let artLayerHtml;
  if (award.earned && award.id !== 'twilight' && NICK_BADGE_ICONS[award.id]) {
    artLayerHtml = `<div class="card-art-layer is-medallion">${renderNickBadgeIcon(award.id, 'is-card-hero')}</div>`;
  } else if (award.earned && award.image) {
    const modeClass = award.isFullBleedArt ? 'is-full-bleed' : 'is-standard';
    artLayerHtml = `<div class="card-art-layer ${modeClass}"><img src="${award.image}" alt="${displayTitle}" /></div>`;
  } else {
    artLayerHtml = `
      <div class="card-art-layer is-locked">
        ${award.image && !isHiddenSecret ? `<img class="award-art-full is-locked-art" src="${award.image}" alt="" />` : ''}
        <span class="pixel-locked-glyph">${renderLockedIconSvg(34, isHiddenSecret)}</span>
      </div>`;
  }

  const ringValue = getAwardPerkRingValue(award);
  const canApplyBadge = award.earned && hasNickBadgePerk(award);
  const hasApplicablePerk = Boolean(canApplyBadge || ringValue);

  const shareIconSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`;

  const backCrescentSvg = `
    <svg class="pixel-back-moon" width="60" height="60" viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="tarotMoonG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="48%" stop-color="${theme.accent}"/>
          <stop offset="100%" stop-color="${theme.rim}"/>
        </linearGradient>
      </defs>
      <path d="M32 6l20 11.5v29L32 58 12 46.5v-29z" fill="none" stroke="url(#tarotMoonG)" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M32 16l11 6.5v19L32 48l-11-6.5v-19z" fill="url(#tarotMoonG)" opacity="0.22" stroke="url(#tarotMoonG)" stroke-width="1.6"/>
      <circle cx="32" cy="32" r="5" fill="#ffffff" opacity="0.9"/>
    </svg>`;

  const cornerStarSvg = `
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/>
    </svg>`;

  const stageVars = [
    `--card-accent:${theme.accent}`,
    `--card-glow-rgb:${theme.glow.join(',')}`,
    `--card-beam-rgb:${theme.beam.join(',')}`,
    `--card-rim:${theme.rim}`,
    `--card-flash:${theme.flash}`,
    `--card-frame-bg:${theme.frameBg || 'linear-gradient(148deg, #9C72FF 2.67%, #D9E1FF 51.34%, #449AFF 98.17%)'}`,
    `--card-holders-color:${theme.holdersColor || 'rgba(195, 169, 255, 0.69)'}`,
    `--card-chip-bg:${theme.chipBg || 'rgba(156, 114, 255, 0.20)'}`,
    `--card-svg-filter:${theme.svgFilter || 'none'}`
  ].join(';');

  el.modalBody.innerHTML = `
    <div class="pixel-bestiary-stage" style="${stageVars}">
      <button type="button" class="pixel-nav-btn" id="pixelPrevCardBtn" title="Предыдущая карточка" aria-label="Предыдущая карточка">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>
      </button>

      <div class="card-stage-column">
        <div class="card-3d-stage" id="card3dStage">
          <div class="card-motion-rig" id="cardMotionRig">
            ${isUnlockMode ? `
              <div class="top-badge-wrap">
                <div class="top-badge">${topBadgeText}</div>
              </div>
            ` : ''}

            <div class="pixel-card" id="pixelBestiaryCard" data-rarity="${cardRarityAttr}">
              <div class="pixel-card-front">
                <div class="pixel-card-inner">
                  <div class="card-reveal-wash" id="cardRevealWash" aria-hidden="true"></div>
                  <div class="card-holo-foil" aria-hidden="true"></div>
                  <div class="card-holo-glitter" aria-hidden="true"></div>
                  <div class="card-specular-sheen" aria-hidden="true"></div>
                  <div class="card-rim-highlight" aria-hidden="true"></div>

                  <div class="card-bottom-glow" aria-hidden="true">
                    <div class="card-bottom-glow-inner">
                      <img class="card-bottom-glow-img" src="assets/card/glow-ellipse.svg" alt="" />
                    </div>
                  </div>

                  ${artLayerHtml}

                  <div class="card-content-overlay">
                    <div class="card-head-meta">
                      <h3 class="card-title">${displayTitle}</h3>
                      <div class="card-holders-line">${holdersLineText}</div>
                    </div>
                    <p class="pixel-card-desc">${displayDesc}</p>
                    ${chipsTrayHtml}
                  </div>

                  <div class="card-top-ribbon" aria-hidden="true">
                    <img src="assets/card/header-ribbon.svg" alt="" />
                  </div>
                  <div class="card-top-logo">
                    <img src="assets/card/logo-dns-club.svg" alt="DNS Клуб" />
                  </div>
                  <div class="card-top-meta">
                    <span>${displayRarity}</span>
                    <span>|</span>
                    <span>${topDateLabel}</span>
                  </div>
                </div>
              </div>

              <div class="pixel-card-back" aria-hidden="true">
                <div class="pixel-back-filigree">
                  <span class="pixel-back-corner tl">${cornerStarSvg}</span>
                  <span class="pixel-back-corner tr">${cornerStarSvg}</span>
                  <span class="pixel-back-corner bl">${cornerStarSvg}</span>
                  <span class="pixel-back-corner br">${cornerStarSvg}</span>
                  <div class="pixel-back-emblem">
                    ${backCrescentSvg}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="card-below-actions">
          ${isUnlockMode
            ? `<button type="button" class="card-below-btn is-primary" id="pixelActionBtn">Забрать</button>
               <button type="button" class="card-below-btn" id="pixelShareBtn">${shareIconSvg}<span>Поделиться</span></button>`
            : `<button type="button" class="card-below-btn" id="pixelActionBtn">${shareIconSvg}<span>Поделиться</span></button>`}
          ${award.earned && authorState.mode === 'author' && hasApplicablePerk
            ? `<button type="button" class="card-below-btn is-accent" id="pixelApplyPerkBtn">Применить в профиле</button>`
            : ''}
        </div>
      </div>

      <button type="button" class="pixel-nav-btn" id="pixelNextCardBtn" title="Следующая карточка" aria-label="Следующая карточка">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>
      </button>
    </div>
  `;

  const cardStage = document.getElementById('card3dStage');
  const cardRig = document.getElementById('cardMotionRig');
  const cardEl = document.getElementById('pixelBestiaryCard');
  const washEl = document.getElementById('cardRevealWash');

  const goPrev = () => openBestiaryAwardCard(prevAward.id, { quickReveal: true });
  const goNext = () => openBestiaryAwardCard(nextAward.id, { quickReveal: true });

  const onCardKey = e => {
    if (el.modalBackdrop.hidden) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); goPrev(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); goNext(); }
  };
  window.addEventListener('keydown', onCardKey);

  const soundOnSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
  const soundOffSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;

  const soundBtn = document.createElement('button');
  soundBtn.type = 'button';
  soundBtn.id = 'awardSoundBtn';
  soundBtn.className = 'award-sound-btn';
  soundBtn.style.setProperty('--card-accent', theme.accent);
  soundBtn.style.setProperty('--card-glow-rgb', theme.glow.join(','));

  const syncSoundBtn = () => {
    const isMuted = window.AwardCardSFX ? window.AwardCardSFX.isMuted() : false;
    soundBtn.classList.toggle('is-muted', isMuted);
    soundBtn.innerHTML = isMuted ? soundOffSvg : soundOnSvg;
    soundBtn.setAttribute('aria-label', isMuted ? 'Включить звук' : 'Выключить звук');
    soundBtn.title = isMuted ? 'Включить звук' : 'Выключить звук';
  };
  syncSoundBtn();

  soundBtn.addEventListener('click', e => {
    e.stopPropagation();
    if (!window.AwardCardSFX) return;
    const nowMuted = window.AwardCardSFX.toggleMuted();
    syncSoundBtn();
    if (!nowMuted) {
      window.AwardCardSFX.playToggleConfirm();
    }
  });
  el.modalBackdrop.appendChild(soundBtn);

  const fxHandle = window.AwardCardFX
    ? window.AwardCardFX.mount({
        backdrop: el.modalBackdrop,
        stage: cardStage,
        rig: cardRig,
        card: cardEl,
        washEl,
        award,
        isUnlockMode,
        quickReveal: Boolean(options.quickReveal),
        onSwipeNext: goNext,
        onSwipePrev: goPrev
      })
    : null;

  activeCardCleanup = () => {
    if (fxHandle && typeof fxHandle.destroy === 'function') {
      fxHandle.destroy();
    }
    if (soundBtn.parentNode) {
      soundBtn.parentNode.removeChild(soundBtn);
    }
    window.removeEventListener('keydown', onCardKey);
  };

  const copyAwardShare = () => {
    const shareText = `Награда DNS Клуба: ${displayTitle} — ${displayDesc}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(`${shareText} (${location.href})`).catch(() => {});
    }
    showToast(`Ссылка на награду «${displayTitle}» скопирована`);
  };

  document.getElementById('pixelActionBtn').addEventListener('click', () => {
    if (isUnlockMode) {
      closeModal();
      return;
    }
    copyAwardShare();
  });

  const shareBtn = document.getElementById('pixelShareBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', copyAwardShare);
  }

  const applyPerkBtn = document.getElementById('pixelApplyPerkBtn');
  if (applyPerkBtn) {
    applyPerkBtn.addEventListener('click', () => {
      const applied = [];
      if (canApplyBadge) {
        authorState.badgeId = award.id;
        applied.push('значок у ника');
      }
      if (ringValue) {
        authorState.ring = ringValue;
        applied.push('обводка аватарки');
      }
      renderAuthorPage();
      closeModal();
      showToast(`В профиле применено: ${applied.join(' и ')}`);
    });
  }

  document.getElementById('pixelPrevCardBtn').addEventListener('click', goPrev);
  document.getElementById('pixelNextCardBtn').addEventListener('click', goNext);
}

function openAllAwardsModal() {
  closeModal();
  const isAuthor = authorState.mode === 'author';
  const earnedCount = AUTHOR_AWARDS.filter(a => a.earned).length;
  el.modalBackdrop.hidden = false;
  syncOverlayScrollLock();
  el.modalDialog.className = 'modal awards-collection-modal';
  el.modalDefaultHead.hidden = false;
  el.modalTitle.textContent = isAuthor ? 'Мои награды' : 'Коллекция наград Isaac Clarke';
  el.modalSubtitle.textContent = `Открыто ${earnedCount} из ${AUTHOR_AWARDS.length} карточек — нажмите на любую для просмотра`;

  let activeBranch = 'all';

  function renderCollection() {
    const filtered = activeBranch === 'all'
      ? AUTHOR_AWARDS
      : AUTHOR_AWARDS.filter(a => a.branch === activeBranch);

    el.modalBody.innerHTML = `
      <div class="awards-filter-bar" role="tablist" aria-label="Фильтр наград по веткам">
        ${AWARD_BRANCHES.map(b => `
          <button type="button" class="tag${b.id === activeBranch ? ' active' : ''}" data-award-branch="${b.id}">${b.label}</button>
        `).join('')}
      </div>
      <div class="award-grid">
        ${filtered.map(a => {
          const isHiddenSecret = Boolean(a.secret && !a.earned);
          const title = isHiddenSecret ? 'Секретная награда' : a.title;
          const desc = isHiddenSecret ? 'Условие и бонусы откроются после получения.' : a.description;
          const pct = a.progress ? Math.round((a.progress.current / a.progress.total) * 100) : 0;
          const hasPerks = !isHiddenSecret && a.perks && a.perks.length > 0;

          return a.earned
            ? `<button type="button" class="collection-card" data-rarity="${a.rarity}" data-open-award="${a.id}">
                 <div class="collection-card-inner">
                   <div class="collection-card-scene${a.id !== 'twilight' && NICK_BADGE_ICONS[a.id] ? ' is-medallion' : ''}">
                     ${a.id !== 'twilight' && NICK_BADGE_ICONS[a.id]
                       ? renderNickBadgeIcon(a.id, 'is-collection')
                       : `<img src="${a.image}" alt="${title}" />`}
                     <span class="collection-rarity-pill">${a.rarityLabel}</span>
                   </div>
                   <div class="collection-card-banner">
                     <strong>${title}</strong>
                     <span class="collection-card-holders">Есть у ${a.holdersPct}</span>
                   </div>
                   <div class="collection-card-foot">
                     <div class="collection-card-meta">
                       <span class="collection-card-xp">
                         <img src="assets/diamond.svg" alt="" width="13" height="13" />
                         +${a.karma}
                       </span>
                       ${hasPerks ? `<span class="collection-perk-dot" title="Открывает бонус профиля">✦ Бонус</span>` : `<span>${a.branchLabel}</span>`}
                     </div>
                   </div>
                 </div>
               </button>`
            : `<button type="button" class="collection-card is-locked" data-rarity="locked" data-open-award="${a.id}">
                 <div class="collection-card-inner">
                   <div class="collection-card-scene">
                     <span class="collection-locked-q">${renderLockedIconSvg(26, isHiddenSecret)}</span>
                     <span class="collection-rarity-pill">${isHiddenSecret ? 'СЕКРЕТНАЯ' : a.rarityLabel}</span>
                   </div>
                   <div class="collection-card-banner">
                     <strong>${title}</strong>
                   </div>
                   <div class="collection-card-foot">
                     <span class="collection-card-desc">${desc}</span>
                     ${!isHiddenSecret && a.progress ? `
                       <div>
                         <div class="progress" aria-hidden="true">
                           <i style="width:${pct}%"></i>
                         </div>
                         <span class="progress-label">${a.progress.current} из ${a.progress.total}</span>
                       </div>
                     ` : `<div class="collection-card-meta">
                            <span class="collection-card-xp">+${a.karma}</span>
                            <span>${hasPerks ? '✦ Бонус' : a.branchLabel}</span>
                          </div>`}
                   </div>
                 </div>
               </button>`;
        }).join('')}
      </div>
    `;

    el.modalBody.querySelectorAll('[data-award-branch]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeBranch = btn.dataset.awardBranch;
        renderCollection();
      });
    });
  }

  renderCollection();
}

/* ==================== AUTHOR ANALYTICS PAGE ==================== */
const authorAnalyticsState = {
  period: '30d',
  metric: 'views',
  sortBy: 'views'
};

const AUTHOR_ANALYTICS_DATA = {
  '7d': {
    label: '7 дней',
    kpis: {
      views: { value: 4820, delta: '+18%', up: true },
      likes: { value: 312, delta: '+12%', up: true },
      comments: { value: 64, delta: '+9%', up: true },
      subs: { value: 9, delta: '+28%', up: true, subNote: 'Всего: 71' }
    },
    funnel: { impressions: 32400, views: 4820, reads: 3180 },
    reactions: { up: 294, down: 18, shares: 41, bookmarks: 58 },
    audience: { subsPct: 38, newPct: 62 },
    karmaEarned: 185,
    labels: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
    series: {
      views: [490, 620, 740, 810, 690, 760, 710],
      likes: [34, 42, 48, 56, 44, 46, 42],
      comments: [6, 9, 11, 13, 8, 9, 8]
    },
    er: '7.8%',
    readTime: '3 мин 40 сек',
    postMult: 1,
    sources: [
      { name: 'Обзоры техники', pct: 46, color: '#fc8507' },
      { name: 'Игры и настолки', pct: 24, color: '#449aff' },
      { name: 'Warhammer 40 000', pct: 18, color: '#9c72ff' },
      { name: 'Коточетверг', pct: 12, color: '#3dbe8c' }
    ]
  },
  '30d': {
    label: '30 дней',
    kpis: {
      views: { value: 18450, delta: '+24%', up: true },
      likes: { value: 1248, delta: '+19%', up: true },
      comments: { value: 286, delta: '+15%', up: true },
      subs: { value: 27, delta: '+35%', up: true, subNote: 'Всего: 71' }
    },
    funnel: { impressions: 118500, views: 18450, reads: 12690 },
    reactions: { up: 1168, down: 80, shares: 164, bookmarks: 214 },
    audience: { subsPct: 34, newPct: 66 },
    karmaEarned: 640,
    labels: ['1–5', '6–10', '11–15', '16–20', '21–25', '26–30'],
    series: {
      views: [2410, 2980, 3420, 3190, 3640, 2810],
      likes: [162, 204, 238, 211, 249, 184],
      comments: [36, 45, 58, 49, 56, 42]
    },
    er: '8.3%',
    readTime: '4 мин 05 сек',
    postMult: 2.6,
    sources: [
      { name: 'Обзоры техники', pct: 49, color: '#fc8507' },
      { name: 'Игры и настолки', pct: 22, color: '#449aff' },
      { name: 'Warhammer 40 000', pct: 17, color: '#9c72ff' },
      { name: 'Коточетверг', pct: 12, color: '#3dbe8c' }
    ]
  },
  '90d': {
    label: '90 дней',
    kpis: {
      views: { value: 52900, delta: '+31%', up: true },
      likes: { value: 3680, delta: '+22%', up: true },
      comments: { value: 842, delta: '-4%', up: false },
      subs: { value: 54, delta: '+41%', up: true, subNote: 'Всего: 71' }
    },
    funnel: { impressions: 342000, views: 52900, reads: 37560 },
    reactions: { up: 3412, down: 268, shares: 472, bookmarks: 589 },
    audience: { subsPct: 29, newPct: 71 },
    karmaEarned: 1490,
    labels: ['Окт 1', 'Окт 2', 'Ноя 1', 'Ноя 2', 'Дек 1', 'Дек 2'],
    series: {
      views: [7200, 8150, 9300, 8950, 10200, 9100],
      likes: [490, 560, 645, 610, 725, 650],
      comments: [122, 134, 152, 146, 158, 130]
    },
    er: '8.5%',
    readTime: '4 мин 18 сек',
    postMult: 5.4,
    sources: [
      { name: 'Обзоры техники', pct: 52, color: '#fc8507' },
      { name: 'Игры и настолки', pct: 20, color: '#449aff' },
      { name: 'Warhammer 40 000', pct: 16, color: '#9c72ff' },
      { name: 'Коточетверг', pct: 12, color: '#3dbe8c' }
    ]
  },
  all: {
    label: 'Всё время',
    kpis: {
      views: { value: 148200, delta: '+112%', up: true },
      likes: { value: 9840, delta: '+88%', up: true },
      comments: { value: 2340, delta: '+64%', up: true },
      subs: { value: 71, delta: '+100%', up: true, subNote: 'За всё время' }
    },
    funnel: { impressions: 964000, views: 148200, reads: 103740 },
    reactions: { up: 9120, down: 720, shares: 1290, bookmarks: 1460 },
    audience: { subsPct: 26, newPct: 74 },
    karmaEarned: 2345,
    labels: ['Кв 1', 'Кв 2', 'Кв 3', 'Кв 4'],
    series: {
      views: [26400, 34800, 41200, 45800],
      likes: [1790, 2320, 2710, 3020],
      comments: [430, 550, 640, 720]
    },
    er: '8.2%',
    readTime: '4 мин 12 сек',
    postMult: 11.2,
    sources: [
      { name: 'Обзоры техники', pct: 51, color: '#fc8507' },
      { name: 'Игры и настолки', pct: 21, color: '#449aff' },
      { name: 'Warhammer 40 000', pct: 17, color: '#9c72ff' },
      { name: 'Коточетверг', pct: 11, color: '#3dbe8c' }
    ]
  }
};

function formatNumberSpaced(n) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function renderAuthorAnalyticsPage() {
  const container = el.viewAuthorAnalytics;
  if (!container) return;

  const data = AUTHOR_ANALYTICS_DATA[authorAnalyticsState.period] || AUTHOR_ANALYTICS_DATA['30d'];
  const metric = authorAnalyticsState.metric || 'views';
  const sortBy = authorAnalyticsState.sortBy || 'views';
  const metricLabels = {
    views: 'Просмотры',
    likes: 'Лайки',
    comments: 'Комментарии'
  };
  const metricColors = {
    views: 'linear-gradient(180deg, #ffab3b 0%, #fc8507 100%)',
    likes: 'linear-gradient(180deg, #fb7185 0%, #f43f5e 100%)',
    comments: 'linear-gradient(180deg, #60a5fa 0%, #3b82f6 100%)'
  };

  const series = data.series[metric] || data.series.views;
  const maxVal = Math.max(...series, 1);

  const ctrPct = ((data.funnel.views / Math.max(data.funnel.impressions, 1)) * 100).toFixed(1);
  const readRatioPct = Math.round((data.funnel.reads / Math.max(data.funnel.views, 1)) * 100);
  const totalReactions = data.reactions.up + data.reactions.down;
  const posPct = Math.round((data.reactions.up / Math.max(totalReactions, 1)) * 100);
  const negPct = 100 - posPct;

  const backIconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>`;

  const sortKeys = {
    views: '_views',
    likes: '_likes',
    comments: '_comments',
    bookmarks: '_bookmarks',
    readRatio: '_readRatio'
  };
  const postsList = [...AUTHOR_POSTS]
    .map((p, i) => {
      const likes = Math.round((p.votes + (p.reactions || 10)) * data.postMult);
      const comments = Math.round(p.comments * data.postMult);
      const views = Math.round((likes * 11.5 + comments * 18) * (p.pinned ? 1.35 : 1));
      const bookmarks = Math.round((likes * 0.18 + (p.pinned ? 12 : 4)) * (data.postMult * 0.65 + 0.35));
      const readRatio = Math.min(89, Math.max(54, 64 + (p.pinned ? 12 : 0) + ((i * 7) % 13)));
      const upRatio = Math.min(97, Math.max(82, 89 + ((i * 5) % 8)));
      return {
        ...p,
        _views: views,
        _likes: likes,
        _comments: comments,
        _bookmarks: bookmarks,
        _readRatio: readRatio,
        _upRatio: upRatio
      };
    })
    .sort((a, b) => (b[sortKeys[sortBy] || '_views'] || 0) - (a[sortKeys[sortBy] || '_views'] || 0));

  const nearAwards = AUTHOR_AWARDS
    .filter(a => !a.earned && !a.secret && a.progress && a.progress.total > 0)
    .map(a => ({ ...a, _pct: Math.round((a.progress.current / a.progress.total) * 100) }))
    .sort((a, b) => b._pct - a._pct)
    .slice(0, 3);

  const periods = [
    ['7d', '7 дней'],
    ['30d', '30 дней'],
    ['90d', '90 дней'],
    ['all', 'Всё время']
  ];

  const sortOptions = [
    ['views', 'Просмотры'],
    ['likes', 'Лайки'],
    ['comments', 'Комментарии'],
    ['bookmarks', 'Закладки'],
    ['readRatio', 'Дочитывания']
  ];

  container.innerHTML = `
    <div class="an-topbar">
      <div class="an-title-group">
        <button type="button" class="icon-btn an-back-btn" id="anBackToAuthorBtn" title="Назад к профилю" aria-label="Назад к профилю">
          ${backIconSvg}
        </button>
        <h1 class="an-title">Аналитика</h1>
      </div>

      <div class="an-periods" role="group" aria-label="Период статистики">
        ${periods.map(([id, label]) => `
          <button type="button" class="an-period-btn${authorAnalyticsState.period === id ? ' active' : ''}" data-an-period="${id}">${label}</button>
        `).join('')}
      </div>
    </div>

    <section class="an-kpi-grid" aria-label="Ключевые показатели">
      <article class="an-kpi-card">
        <div class="an-kpi-head">
          <span>Просмотры</span>
          <span class="an-delta ${data.kpis.views.up ? 'is-up' : 'is-down'}">${data.kpis.views.delta}</span>
        </div>
        <strong class="an-kpi-val">${formatNumberSpaced(data.kpis.views.value)}</strong>
        <span class="an-kpi-sub">Уникальных читателей: ${formatNumberSpaced(data.kpis.views.value * 0.74)}</span>
      </article>

      <article class="an-kpi-card">
        <div class="an-kpi-head">
          <span>Лайки и реакции</span>
          <span class="an-delta ${data.kpis.likes.up ? 'is-up' : 'is-down'}">${data.kpis.likes.delta}</span>
        </div>
        <strong class="an-kpi-val">${formatNumberSpaced(data.kpis.likes.value)}</strong>
        <span class="an-kpi-sub">Позитивных оценок: ${posPct}%</span>
      </article>

      <article class="an-kpi-card">
        <div class="an-kpi-head">
          <span>Комментарии</span>
          <span class="an-delta ${data.kpis.comments.up ? 'is-up' : 'is-down'}">${data.kpis.comments.delta}</span>
        </div>
        <strong class="an-kpi-val">${formatNumberSpaced(data.kpis.comments.value)}</strong>
        <span class="an-kpi-sub">В закладках: ${formatNumberSpaced(data.reactions.bookmarks)}</span>
      </article>

      <article class="an-kpi-card">
        <div class="an-kpi-head">
          <span>Подписчики</span>
          <span class="an-delta ${data.kpis.subs.up ? 'is-up' : 'is-down'}">${data.kpis.subs.delta}</span>
        </div>
        <strong class="an-kpi-val">+${formatNumberSpaced(data.kpis.subs.value)}</strong>
        <span class="an-kpi-sub">${data.kpis.subs.subNote}</span>
      </article>
    </section>

    <section class="panel an-funnel-panel" aria-label="Воронка охвата">
      <div class="an-panel-head">
        <div>
          <h2>Воронка охвата</h2>
          <p>Как читатели доходят от показа в ленте до дочитывания статьи</p>
        </div>
      </div>
      <div class="an-funnel">
        <div class="an-funnel-step">
          <div class="an-funnel-label">Показы в ленте</div>
          <strong class="an-funnel-val">${formatNumberSpaced(data.funnel.impressions)}</strong>
          <div class="an-funnel-bar"><span style="width:100%;background:#94a3b8;"></span></div>
          <span class="an-funnel-note">100% охвата</span>
        </div>
        <div class="an-funnel-arrow" aria-hidden="true">→</div>
        <div class="an-funnel-step">
          <div class="an-funnel-label">Просмотры</div>
          <strong class="an-funnel-val">${formatNumberSpaced(data.funnel.views)}</strong>
          <div class="an-funnel-bar"><span style="width:${Math.min(100, Math.max(18, Number(ctrPct) * 2.5))}%;background:#fc8507;"></span></div>
          <span class="an-funnel-note is-accent">CTR ${ctrPct}%</span>
        </div>
        <div class="an-funnel-arrow" aria-hidden="true">→</div>
        <div class="an-funnel-step">
          <div class="an-funnel-label">Дочитывания</div>
          <strong class="an-funnel-val">${formatNumberSpaced(data.funnel.reads)}</strong>
          <div class="an-funnel-bar"><span style="width:${readRatioPct}%;background:#3dbe8c;"></span></div>
          <span class="an-funnel-note is-good">${readRatioPct}% дочитали</span>
        </div>
      </div>
    </section>

    <section class="panel an-chart-panel">
      <div class="an-panel-head">
        <div>
          <h2>Динамика охвата</h2>
          <p>Распределение показателя «${metricLabels[metric]}» за ${data.label.toLowerCase()}</p>
        </div>
        <div class="an-metric-switch" role="tablist" aria-label="Метрика графика">
          ${Object.entries(metricLabels).map(([id, label]) => `
            <button type="button" role="tab" aria-selected="${metric === id}" class="an-metric-btn${metric === id ? ' active' : ''}" data-an-metric="${id}">${label}</button>
          `).join('')}
        </div>
      </div>

      <div class="an-chart" role="img" aria-label="График: ${metricLabels[metric]}">
        <div class="an-bars" style="grid-template-columns: repeat(${series.length}, minmax(0, 1fr));">
          ${series.map((val, i) => {
            const hPct = Math.max(10, Math.round((val / maxVal) * 100));
            return `
              <div class="an-bar-col">
                <div class="an-bar-track">
                  <div class="an-bar-fill" style="height:${hPct}%;background:${metricColors[metric]};" title="${data.labels[i]}: ${formatNumberSpaced(val)}">
                    <span class="an-bar-val">${formatCompact(val)}</span>
                  </div>
                </div>
                <span class="an-bar-label">${data.labels[i]}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </section>

    <section class="panel an-table-panel">
      <div class="an-panel-head">
        <div>
          <h2>Публикации</h2>
          <p>Сравнение материалов за ${data.label.toLowerCase()}</p>
        </div>
        <div class="an-sort-pills" role="group" aria-label="Сортировка публикаций">
          ${sortOptions.map(([id, label]) => `
            <button type="button" class="an-sort-pill${sortBy === id ? ' active' : ''}" data-an-sort="${id}">${label}</button>
          `).join('')}
        </div>
      </div>

      <div class="an-table-wrap">
        <table class="an-table">
          <thead>
            <tr>
              <th>Материал</th>
              <th>Просмотры</th>
              <th>Дочитыв.</th>
              <th>Лайки</th>
              <th>Коммент.</th>
              <th>Закладки</th>
              <th>Рейтинг</th>
            </tr>
          </thead>
          <tbody>
            ${postsList.map(p => `
              <tr>
                <td>
                  <div class="an-table-post">
                    <img src="${p.image}" alt="" />
                    <div>
                      <strong>${escapeHtml(p.title)}</strong>
                      <span>${escapeHtml(p.tag)}</span>
                    </div>
                  </div>
                </td>
                <td class="an-num${sortBy === 'views' ? ' is-sorted' : ''}">${formatCompact(p._views)}</td>
                <td class="an-num${sortBy === 'readRatio' ? ' is-sorted' : ''}">${p._readRatio}%</td>
                <td class="an-num${sortBy === 'likes' ? ' is-sorted' : ''}">${formatCompact(p._likes)}</td>
                <td class="an-num${sortBy === 'comments' ? ' is-sorted' : ''}">${formatCompact(p._comments)}</td>
                <td class="an-num${sortBy === 'bookmarks' ? ' is-sorted' : ''}">${formatCompact(p._bookmarks)}</td>
                <td class="an-num"><span class="an-ratio-pill">${p._upRatio}%</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </section>

    <div class="split">
      <section class="panel an-list-panel">
        <div class="section-head">
          <h2>Реакции и вовлечённость</h2>
        </div>
        <div class="an-mini-stats">
          <div class="an-mini-stat">
            <span>ER</span>
            <strong>${data.er}</strong>
          </div>
          <div class="an-mini-stat">
            <span>Время чтения</span>
            <strong>${data.readTime}</strong>
          </div>
          <div class="an-mini-stat">
            <span>Репосты</span>
            <strong>${formatNumberSpaced(data.reactions.shares)}</strong>
          </div>
        </div>
        <div class="an-ratio-block">
          <div class="an-source-top">
            <span>Апвоуты: <strong>${formatNumberSpaced(data.reactions.up)}</strong> (${posPct}%)</span>
            <span>Даунвоуты: <strong>${formatNumberSpaced(data.reactions.down)}</strong> (${negPct}%)</span>
          </div>
          <div class="an-split-bar">
            <span class="is-pos" style="width:${posPct}%;"></span>
            <span class="is-neg" style="width:${negPct}%;"></span>
          </div>
        </div>
        <div class="an-awards-progress">
          <div class="an-awards-head">
            <h3>Ближайшие награды</h3>
            <span class="an-karma-pill">
              <img src="assets/diamond.svg" alt="" width="14" height="14" />
              +${formatNumberSpaced(data.karmaEarned)} за период
            </span>
          </div>
          ${nearAwards.length ? nearAwards.map(a => `
            <button type="button" class="an-award-row" data-open-award="${a.id}">
              ${NICK_BADGE_ICONS[a.id] ? renderNickBadgeIcon(a.id, 'is-xs') : ''}
              <div class="an-award-meta">
                <div class="an-source-top">
                  <strong>${escapeHtml(a.title)}</strong>
                  <span>${a.progress.current} / ${a.progress.total}</span>
                </div>
                <div class="an-source-bar">
                  <span style="width:${a._pct}%;background:#9c72ff;"></span>
                </div>
              </div>
            </button>
          `).join('') : `<span class="an-kpi-sub">Все награды с прогрессом уже получены!</span>`}
        </div>
      </section>

      <section class="panel an-list-panel">
        <div class="section-head">
          <h2>Аудитория</h2>
        </div>
        <div class="an-ratio-block">
          <div class="an-source-top">
            <span>Новые читатели: <strong>${data.audience.newPct}%</strong></span>
            <span>Подписчики: <strong>${data.audience.subsPct}%</strong></span>
          </div>
          <div class="an-split-bar">
            <span class="is-new" style="width:${data.audience.newPct}%;"></span>
            <span class="is-subs" style="width:${data.audience.subsPct}%;"></span>
          </div>
        </div>
        <div class="an-sources">
          <h3>Откуда приходят читатели</h3>
          ${data.sources.map(s => `
            <div class="an-source-row">
              <div class="an-source-top">
                <span>${s.name}</span>
                <strong>${s.pct}%</strong>
              </div>
              <div class="an-source-bar">
                <span style="width:${s.pct}%;background:${s.color};"></span>
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    </div>
  `;

  document.getElementById('anBackToAuthorBtn').addEventListener('click', () => {
    setView('author');
  });
  container.querySelectorAll('[data-an-period]').forEach(btn => {
    btn.addEventListener('click', () => {
      authorAnalyticsState.period = btn.dataset.anPeriod;
      renderAuthorAnalyticsPage();
    });
  });
  container.querySelectorAll('[data-an-metric]').forEach(btn => {
    btn.addEventListener('click', () => {
      authorAnalyticsState.metric = btn.dataset.anMetric;
      renderAuthorAnalyticsPage();
    });
  });
  container.querySelectorAll('[data-an-sort]').forEach(btn => {
    btn.addEventListener('click', () => {
      authorAnalyticsState.sortBy = btn.dataset.anSort;
      renderAuthorAnalyticsPage();
    });
  });
}

function openAuthorEditModal() {
  closeModal();
  el.modalBackdrop.hidden = false;
  syncOverlayScrollLock();
  el.modalDialog.className = 'modal profile-edit-modal';
  el.modalDefaultHead.hidden = true;

  const DEFAULT_NAME = 'Isaac Clarke';
  const DEFAULT_AVATAR = 'assets/avatar-overlay.png';
  const DEFAULT_COVER = 'assets/cover.png';
  const NAME_MAX = 32;
  const BIO_MAX = 220;

  let draftName = authorState.name || DEFAULT_NAME;
  let draftAvatar = authorState.avatar || DEFAULT_AVATAR;
  let draftRing = authorState.ring;
  let draftCover = authorState.cover || DEFAULT_COVER;
  let draftBadge = authorState.badgeId;
  let draftBio = authorState.bio || '';

  const badgeAwards = AUTHOR_AWARDS.filter(a => a.earned && hasNickBadgePerk(a));
  const coverAllowed = canUploadCustomCover();

  const lockIconSvg = `<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="2"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>`;
  const cameraIconSvg = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`;
  const uploadIconSvg = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`;
  const checkIconSvg = `<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3.5 8.5 6.5 11.5 12.5 4.5"/></svg>`;
  const noneBadgeSvg = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><line x1="5.7" y1="5.7" x2="18.3" y2="18.3"/></svg>`;

  function isDirty() {
    return (
      draftName.trim() !== (authorState.name || DEFAULT_NAME) ||
      draftAvatar !== (authorState.avatar || DEFAULT_AVATAR) ||
      draftRing !== authorState.ring ||
      draftCover !== (authorState.cover || DEFAULT_COVER) ||
      draftBadge !== authorState.badgeId ||
      draftBio !== (authorState.bio || '')
    );
  }

  function updateFooterStatus() {
    const statusEl = document.getElementById('peDirtyStatus');
    if (!statusEl) return;
    if (isDirty()) {
      statusEl.innerHTML = `<span class="pe-dirty-dot"></span>Есть несохранённые изменения`;
      statusEl.classList.add('is-dirty');
    } else {
      statusEl.textContent = 'Изменения сразу видны в превью';
      statusEl.classList.remove('is-dirty');
    }
  }

  function getRingUnlockInfo(ringItem) {
    if (!ringItem.unlockBy) return { unlocked: true, reason: 'Доступно всем' };
    const reqAward = AUTHOR_AWARDS.find(a => a.id === ringItem.unlockBy);
    const unlocked = isRingUnlocked(ringItem);
    if (unlocked) {
      return {
        unlocked: true,
        reason: reqAward && !reqAward.secret ? `Открыто за «${reqAward.title}»` : 'Открыто'
      };
    }
    const awardTitle = reqAward && !reqAward.secret ? `«${reqAward.title}»` : 'секретную награду';
    const descPart = reqAward && !reqAward.secret && reqAward.description ? ` — ${reqAward.description}` : '';
    return {
      unlocked: false,
      reason: `Откроется за награду ${awardTitle}${descPart}`
    };
  }

  function renderEditBody() {
    const prevBody = el.modalBody.querySelector('.pe-body');
    const prevScrollTop = prevBody ? prevBody.scrollTop : 0;

    const selBadge = badgeAwards.find(a => a.id === draftBadge) || null;
    const isCustomCover = draftCover !== DEFAULT_COVER;
    const isCustomAvatar = draftAvatar !== DEFAULT_AVATAR;
    const currentRingItem = AUTHOR_RING_PALETTE.find(r => r.value === draftRing);

    el.modalBody.innerHTML = `
      <div class="pe-head">
        <div>
          <h3>Редактирование профиля</h3>
          <p>Мини-превью сверху обновляется сразу при изменениях</p>
        </div>
        <button type="button" class="close" id="peCloseBtn" aria-label="Закрыть">×</button>
      </div>

      <div class="pe-preview-wrap">
        <div class="pe-preview-grid">
          <div class="pe-preview-hero">
            <img class="pe-preview-cover" src="${draftCover}" alt="" />
            <div class="pe-preview-dim"></div>
            <div class="pe-preview-card">
              <div class="pe-preview-hero-top">
                <label class="pe-preview-avatar-btn" title="Сменить аватарку">
                  ${renderAuthorMiniAvatar(44, draftRing, draftAvatar)}
                  <span class="pe-preview-avatar-overlay">${cameraIconSvg}</span>
                  <input type="file" accept="image/*" id="authorAvatarFileInputHero" hidden />
                </label>
                <div class="pe-preview-name-row">
                  <strong data-pe-live-name>${escapeHtml(draftName.trim() || DEFAULT_NAME)}</strong>
                  ${selBadge ? `<span class="pe-preview-badge" title="${escapeHtml(selBadge.title)}">${renderNickBadgeIcon(selBadge.id, 'is-xs')}</span>` : ''}
                </div>
              </div>
              <div class="pe-skel-block" aria-hidden="true">
                <span class="pe-skel" style="width:94%"></span>
                <span class="pe-skel" style="width:68%"></span>
              </div>
            </div>
          </div>

          <div class="pe-mini-tile">
            <span class="pe-mini-tile-label">В комментариях</span>
            <div class="pe-mini-comment">
              ${renderAuthorMiniAvatar(32, draftRing, draftAvatar)}
              <div class="pe-mini-tile-body">
                <div class="pe-preview-name-row is-sm">
                  <strong data-pe-live-name>${escapeHtml(draftName.trim() || DEFAULT_NAME)}</strong>
                  ${selBadge ? `<span class="pe-preview-badge is-sm" title="${escapeHtml(selBadge.title)}">${renderNickBadgeIcon(selBadge.id, 'is-xxs')}</span>` : ''}
                </div>
                <span class="pe-skel" style="width:92%"></span>
                <span class="pe-skel" style="width:62%"></span>
              </div>
            </div>
          </div>

          <div class="pe-mini-tile">
            <span class="pe-mini-tile-label">У статьи</span>
            <div class="pe-mini-byline">
              ${renderAuthorMiniAvatar(32, draftRing, draftAvatar)}
              <div class="pe-mini-tile-body">
                <div class="pe-preview-name-row is-sm">
                  <strong data-pe-live-name>${escapeHtml(draftName.trim() || DEFAULT_NAME)}</strong>
                  ${selBadge ? `<span class="pe-preview-badge is-sm" title="${escapeHtml(selBadge.title)}">${renderNickBadgeIcon(selBadge.id, 'is-xxs')}</span>` : ''}
                </div>
                <span class="pe-mini-meta">автор · 2 мин назад</span>
              </div>
            </div>
            <div class="pe-skel-block is-article" aria-hidden="true">
              <span class="pe-skel is-title" style="width:88%"></span>
              <span class="pe-skel" style="width:54%"></span>
            </div>
          </div>
        </div>
      </div>

      <div class="pe-body">
        <div class="pe-media-grid">
          <section class="pe-card">
            <div class="pe-group-head">
              <h4>Фон профиля</h4>
            </div>
            <div class="pe-cover-preview">
              <img src="${draftCover}" alt="Фон профиля" />
            </div>
            <div class="pe-card-actions">
              ${coverAllowed
                ? `<label class="secondary-btn pe-upload-btn">
                     ${uploadIconSvg}
                     <span>Загрузить фон</span>
                     <input type="file" accept="image/*" id="authorCoverFileInput" hidden />
                   </label>`
                : `<span class="pe-lock-pill">${lockIconSvg}<span>За награду «Разгон пошёл»</span></span>`}
              ${isCustomCover ? `<button type="button" class="text-btn pe-reset-btn" id="authorResetCoverBtn">Сбросить</button>` : ''}
            </div>
          </section>

          <section class="pe-card">
            <div class="pe-group-head">
              <h4>Аватарка</h4>
            </div>
            <div class="pe-avatar-box">
              ${renderAuthorMiniAvatar(68, draftRing, draftAvatar)}
              <div class="pe-avatar-box-info">
                <span class="pe-avatar-box-title">JPG, PNG или WebP</span>
                <span class="pe-avatar-box-sub">Можно кликнуть и на аватар в превью сверху</span>
              </div>
            </div>
            <div class="pe-card-actions">
              <label class="secondary-btn pe-upload-btn">
                ${uploadIconSvg}
                <span>Загрузить фото</span>
                <input type="file" accept="image/*" id="authorAvatarFileInputCard" hidden />
              </label>
              ${isCustomAvatar ? `<button type="button" class="text-btn pe-reset-btn" id="authorResetAvatarBtn">Сбросить</button>` : ''}
            </div>
          </section>
        </div>

        <section class="pe-card">
          <div class="pe-text-fields">
            <div class="pe-field">
              <div class="pe-group-head">
                <label for="authorNameInput">Ник</label>
                <span class="pe-char-count" id="authorNameCount">${draftName.length}/${NAME_MAX}</span>
              </div>
              <input id="authorNameInput" type="text" class="pe-input" maxlength="${NAME_MAX}" value="${escapeHtml(draftName)}" placeholder="Введите никнейм" />
            </div>
            <div class="pe-field">
              <div class="pe-group-head">
                <label for="authorBioInput">Об авторе</label>
                <span class="pe-char-count" id="authorBioCount">${draftBio.length}/${BIO_MAX}</span>
              </div>
              <textarea id="authorBioInput" class="pe-bio-input" maxlength="${BIO_MAX}" rows="3" placeholder="Расскажите о себе, своих темах и интересах в DNS Клубе...">${escapeHtml(draftBio)}</textarea>
            </div>
          </div>
        </section>

        <section class="pe-card">
          <div class="pe-group-head">
            <h4>Цвет обводки</h4>
            <span class="pe-group-hint">${currentRingItem ? escapeHtml(currentRingItem.label) : 'Наведите на замок, чтобы узнать условие'}</span>
          </div>
          <div class="pe-swatch-grid">
            ${AUTHOR_RING_PALETTE.map(r => {
              const info = getRingUnlockInfo(r);
              const isSelected = info.unlocked && r.value === draftRing;
              return `
                <button type="button"
                  class="pe-swatch${isSelected ? ' is-selected' : ''}${info.unlocked ? '' : ' is-locked'}"
                  style="--sw-bg:${r.value}"
                  data-pick-ring="${info.unlocked ? r.value : ''}"
                  data-locked-tip="${escapeHtml(`${r.label}: ${info.reason}`)}"
                  aria-label="${escapeHtml(`${r.label}. ${info.reason}`)}">
                  <span class="pe-swatch-fill"></span>
                  ${isSelected ? `<span class="pe-swatch-check">${checkIconSvg}</span>` : ''}
                  ${!info.unlocked ? `<span class="pe-swatch-lock">${lockIconSvg}</span>` : ''}
                  <span class="pe-swatch-tip" role="tooltip">
                    <strong>${escapeHtml(r.label)}</strong>
                    <span>${escapeHtml(info.reason)}</span>
                  </span>
                </button>
              `;
            }).join('')}
          </div>
        </section>

        <section class="pe-card">
          <div class="pe-group-head">
            <h4>Значок у ника</h4>
            <span class="pe-group-hint">${badgeAwards.length} доступно</span>
          </div>
          <div class="pe-badge-grid">
            <button type="button" class="pe-badge-card pe-badge-none${draftBadge == null ? ' is-selected' : ''}" data-pick-badge="">
              <span class="pe-badge-thumb is-none">${noneBadgeSvg}</span>
              <span class="pe-badge-title">Без значка</span>
            </button>
            ${badgeAwards.map(a => {
              const isSelected = draftBadge === a.id;
              return `
                <button type="button" class="pe-badge-card${isSelected ? ' is-selected' : ''}" data-pick-badge="${a.id}" title="${escapeHtml(`${a.title}. ${a.description || ''}`)}">
                  <span class="pe-badge-thumb is-icon">
                    ${renderNickBadgeIcon(a.id, 'is-lg')}
                  </span>
                  <span class="pe-badge-title">${escapeHtml(a.title)}</span>
                </button>
              `;
            }).join('')}
          </div>
        </section>
      </div>

      <div class="pe-footer">
        <span class="pe-dirty-status" id="peDirtyStatus"></span>
        <div class="pe-footer-actions">
          <button type="button" class="secondary-btn" id="peCancelBtn">Отмена</button>
          <button type="button" class="primary-btn" id="authorSaveEditBtn">Сохранить</button>
        </div>
      </div>
    `;

    const nextBody = el.modalBody.querySelector('.pe-body');
    if (nextBody && prevScrollTop > 0) {
      nextBody.scrollTop = prevScrollTop;
    }

    updateFooterStatus();

    document.getElementById('peCloseBtn').addEventListener('click', closeModal);
    document.getElementById('peCancelBtn').addEventListener('click', closeModal);

    const handleAvatarChange = e => {
      const f = e.target.files?.[0];
      if (!f) return;
      draftAvatar = URL.createObjectURL(f);
      renderEditBody();
    };
    const heroAvatarInput = document.getElementById('authorAvatarFileInputHero');
    if (heroAvatarInput) heroAvatarInput.addEventListener('change', handleAvatarChange);
    const cardAvatarInput = document.getElementById('authorAvatarFileInputCard');
    if (cardAvatarInput) cardAvatarInput.addEventListener('change', handleAvatarChange);

    const resetAvatarBtn = document.getElementById('authorResetAvatarBtn');
    if (resetAvatarBtn) {
      resetAvatarBtn.addEventListener('click', () => {
        draftAvatar = DEFAULT_AVATAR;
        renderEditBody();
      });
    }

    const nameInput = document.getElementById('authorNameInput');
    if (nameInput) {
      nameInput.addEventListener('input', () => {
        draftName = nameInput.value;
        const countEl = document.getElementById('authorNameCount');
        if (countEl) countEl.textContent = `${draftName.length}/${NAME_MAX}`;
        const display = draftName.trim() || DEFAULT_NAME;
        el.modalBody.querySelectorAll('[data-pe-live-name]').forEach(node => {
          node.textContent = display;
        });
        updateFooterStatus();
      });
    }

    const bioInput = document.getElementById('authorBioInput');
    if (bioInput) {
      bioInput.addEventListener('input', () => {
        draftBio = bioInput.value;
        const countEl = document.getElementById('authorBioCount');
        if (countEl) countEl.textContent = `${draftBio.length}/${BIO_MAX}`;
        updateFooterStatus();
      });
    }

    el.modalBody.querySelectorAll('[data-pick-ring]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!btn.dataset.pickRing) {
          showToast(btn.dataset.lockedTip || 'Этот стиль обводки пока закрыт');
          return;
        }
        draftRing = btn.dataset.pickRing;
        renderEditBody();
      });
    });

    el.modalBody.querySelectorAll('[data-pick-badge]').forEach(btn => {
      btn.addEventListener('click', () => {
        draftBadge = btn.dataset.pickBadge || null;
        renderEditBody();
      });
    });

    const coverInput = document.getElementById('authorCoverFileInput');
    if (coverInput) {
      coverInput.addEventListener('change', e => {
        const f = e.target.files?.[0];
        if (!f) return;
        draftCover = URL.createObjectURL(f);
        renderEditBody();
      });
    }

    const resetCoverBtn = document.getElementById('authorResetCoverBtn');
    if (resetCoverBtn) {
      resetCoverBtn.addEventListener('click', () => {
        draftCover = DEFAULT_COVER;
        renderEditBody();
      });
    }

    document.getElementById('authorSaveEditBtn').addEventListener('click', () => {
      const nextName = draftName.trim() || DEFAULT_NAME;
      authorState.name = nextName;
      authorState.avatar = draftAvatar;
      authorState.ring = draftRing;
      authorState.cover = draftCover;
      authorState.badgeId = draftBadge;
      authorState.bio = draftBio.trim();
      closeModal();
      renderAuthorPage();
      showToast('Профиль обновлён');
    });
  }

  renderEditBody();
}

/* ==================== EVENTS ==================== */
document.addEventListener('click', e => {
  const viewBtn = e.target.closest('[data-view-target]');
  if (viewBtn) {
    setView(viewBtn.dataset.viewTarget);
    return;
  }

  const navBtn = e.target.closest('[data-nav-label]');
  if (navBtn) {
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    navBtn.classList.add('active');
    if (navBtn.dataset.navLabel === 'Комьюнити') setView('catalog');
    closeMobileMenu();
    return;
  }

  const joinMini = e.target.closest('[data-join-club]');
  if (joinMini) {
    e.stopPropagation();
    const club = CLUBS.find(c => c.id === joinMini.dataset.joinClub);
    if (club) {
      club.joined = !club.joined;
      renderCatalog();
      showToast(club.joined ? `Вы подписались на «${club.title}»` : `Вы отписались от «${club.title}»`);
    }
    return;
  }

  const openCard = e.target.closest('[data-open-club]');
  if (openCard) {
    setView('community', openCard.dataset.openClub);
    return;
  }

  const catBtn = e.target.closest('[data-cat]');
  if (catBtn) {
    state.category = catBtn.dataset.cat;
    renderCategoryTabs();
    renderCatalog();
    return;
  }

  const accBtn = e.target.closest('[data-access]');
  if (accBtn) {
    state.access = accBtn.dataset.access;
    el.accessTags.querySelectorAll('.tag').forEach(t => t.classList.toggle('active', t === accBtn));
    renderCatalog();
    return;
  }

  const sortOpt = e.target.closest('[data-sort]');
  if (sortOpt) {
    state.sort = sortOpt.dataset.sort;
    el.catalogSortLabel.textContent = sortOpt.textContent;
    el.catalogSortMenu.querySelectorAll('button').forEach(b => b.classList.toggle('active', b === sortOpt));
    el.catalogSortMenu.hidden = true;
    renderCatalog();
    return;
  }

  const clubTab = e.target.closest('[data-club-tab]');
  if (clubTab) {
    state.clubTab = clubTab.dataset.clubTab;
    document.querySelectorAll('[data-club-tab]').forEach(b => b.classList.toggle('active', b === clubTab));
    renderClubFeed(getActiveClub());
    return;
  }

  const clubTag = e.target.closest('[data-club-tag]');
  if (clubTag) {
    state.clubTag = clubTag.dataset.clubTag;
    document.querySelectorAll('[data-club-tag]').forEach(b => b.classList.toggle('active', b === clubTag));
    renderClubFeed(getActiveClub());
    return;
  }

  const clubSortOpt = e.target.closest('[data-club-sort]');
  if (clubSortOpt) {
    state.clubSort = clubSortOpt.dataset.clubSort;
    document.getElementById('clubSortLabel').textContent = clubSortOpt.textContent;
    document.getElementById('clubSortMenu').hidden = true;
    renderClubFeed(getActiveClub());
    return;
  }

  const ruleBtn = e.target.closest('.rule-btn');
  if (ruleBtn) {
    ruleBtn.closest('.rule-item').classList.toggle('open');
    return;
  }

  const voteBtn = e.target.closest('[data-vote]');
  if (voteBtn) {
    const [id, dirStr] = voteBtn.dataset.vote.split(':');
    const dir = Number(dirStr);
    const club = getActiveClub();
    const post = club.posts.find(p => p.id === id);
    if (post) {
      if (post.userVote === dir) {
        post.votes -= dir;
        post.userVote = 0;
      } else {
        post.votes += dir - post.userVote;
        post.userVote = dir;
      }
      renderCommunityPage();
    }
    return;
  }

  const pinBtn = e.target.closest('[data-pin-post]');
  if (pinBtn) {
    const club = getActiveClub();
    const post = club.posts.find(p => p.id === pinBtn.dataset.pinPost);
    if (post) {
      post.pinned = !post.pinned;
      renderCommunityPage();
      showToast(post.pinned ? 'Закреплено' : 'Откреплено');
    }
    return;
  }

  const evBtn = e.target.closest('[data-toggle-ev]');
  if (evBtn) {
    const club = getActiveClub();
    const ev = club.events[Number(evBtn.dataset.toggleEv)];
    if (ev) {
      ev.going = !ev.going;
      renderClubFeed(club);
      showToast(ev.going ? 'Вы записались на событие' : 'Запись отменена');
    }
  }
});

el.catalogSearchInput.addEventListener('input', e => {
  state.search = e.target.value;
  renderCatalog();
});

el.catalogSortBtn.addEventListener('click', () => {
  el.catalogSortMenu.hidden = !el.catalogSortMenu.hidden;
});

document.getElementById('clubSortBtn').addEventListener('click', () => {
  const m = document.getElementById('clubSortMenu');
  m.hidden = !m.hidden;
});

document.getElementById('resetCatalogBtn').addEventListener('click', () => {
  state.category = 'Все';
  state.access = 'all';
  state.search = '';
  el.catalogSearchInput.value = '';
  el.accessTags.querySelectorAll('.tag').forEach(t => t.classList.toggle('active', t.dataset.access === 'all'));
  renderCategoryTabs();
  renderCatalog();
});

document.getElementById('backToCatalogBtn').addEventListener('click', () => setView('catalog'));
document.getElementById('logoHome').addEventListener('click', e => { e.preventDefault(); setView('catalog'); });
document.getElementById('clubJoinBtn').addEventListener('click', () => {
  const club = getActiveClub();
  club.joined = !club.joined;
  renderCommunityPage();
  showToast(club.joined ? `Вы подписались на «${club.title}»` : `Вы отписались от «${club.title}»`);
});
document.getElementById('showMembersTabBtn').addEventListener('click', () => {
  state.clubTab = 'members';
  document.querySelectorAll('[data-club-tab]').forEach(b => b.classList.toggle('active', b.dataset.clubTab === 'members'));
  renderClubFeed(getActiveClub());
  document.getElementById('clubFeedTabs').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('headerAvatarBtn').addEventListener('click', () => setView('author'));
document.getElementById('authorBackBtn').addEventListener('click', () => setView('catalog'));
document.getElementById('authorKarmaBtn').addEventListener('click', openAuthorStatusModal);
document.getElementById('authorSectorBtn').addEventListener('click', openSectorLeaderboardModal);
document.getElementById('authorAllAwardsBtn').addEventListener('click', openAllAwardsModal);
const authorAwardsDeckEl = document.getElementById('authorAwardsGrid');
if (authorAwardsDeckEl) {
  authorAwardsDeckEl.addEventListener('wheel', e => {
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    const maxScroll = authorAwardsDeckEl.scrollWidth - authorAwardsDeckEl.clientWidth;
    if (maxScroll <= 1) return;
    const canScrollRight = e.deltaY > 0 && authorAwardsDeckEl.scrollLeft < maxScroll - 1;
    const canScrollLeft = e.deltaY < 0 && authorAwardsDeckEl.scrollLeft > 1;
    if (canScrollRight || canScrollLeft) {
      e.preventDefault();
      authorAwardsDeckEl.scrollLeft += e.deltaY;
    }
  }, { passive: false });
}
document.getElementById('authorAllClubsBtn').addEventListener('click', () => setView('catalog'));
document.getElementById('authorSortBtn').addEventListener('click', () => {
  const m = document.getElementById('authorSortMenu');
  m.hidden = !m.hidden;
});
document.getElementById('viewAuthor').addEventListener('click', e => {
  const modeBtn = e.target.closest('[data-author-mode]');
  if (modeBtn) {
    authorState.mode = modeBtn.dataset.authorMode;
    renderAuthorPage();
    return;
  }
  const tabBtn = e.target.closest('[data-author-tab]');
  if (tabBtn) {
    authorState.tab = tabBtn.dataset.authorTab;
    renderAuthorPage();
    return;
  }
  const tagBtn = e.target.closest('[data-author-tag]');
  if (tagBtn) {
    authorState.tag = tagBtn.dataset.authorTag;
    renderAuthorPage();
    return;
  }
  const sortBtn = e.target.closest('[data-author-sort]');
  if (sortBtn) {
    authorState.sort = sortBtn.dataset.authorSort;
    document.getElementById('authorSortLabel').textContent = authorState.sort;
    document.getElementById('authorSortMenu').hidden = true;
    document.querySelectorAll('[data-author-sort]').forEach(b => b.classList.toggle('active', b === sortBtn));
    renderAuthorFeed();
    return;
  }
  const pinBtn = e.target.closest('[data-author-pin]');
  if (pinBtn) {
    const post = AUTHOR_POSTS.find(p => p.id === pinBtn.dataset.authorPin);
    if (post) {
      post.pinned = !post.pinned;
      renderAuthorPage();
      showToast(post.pinned ? 'Статья закреплена' : 'Статья откреплена');
    }
    return;
  }
  const voteBtn = e.target.closest('[data-author-vote]');
  if (voteBtn) {
    const [pid, dirStr] = voteBtn.dataset.authorVote.split(':');
    const dir = Number(dirStr);
    const post = AUTHOR_POSTS.find(p => p.id === pid);
    if (post) {
      post.votes += post.userVote === dir ? -dir : dir - post.userVote;
      post.userVote = post.userVote === dir ? 0 : dir;
      renderAuthorPage();
    }
    return;
  }
  const commentOpenBtn = e.target.closest('[data-open-article-comments]');
  if (commentOpenBtn) {
    openArticle(commentOpenBtn.dataset.openArticleComments, { scrollToComments: true });
    return;
  }
  const articleCard = e.target.closest('[data-open-article]');
  if (articleCard && !e.target.closest('.pin-btn, .vote, .react')) {
    openArticle(articleCard.dataset.openArticle);
    return;
  }
  if (e.target.closest('#authorAnalyticsBtn')) {
    setView('author-analytics');
    return;
  }
  if (e.target.closest('#authorEditBtn')) {
    openAuthorEditModal();
    return;
  }
  if (e.target.closest('#authorFollowBtn')) {
    showToast('Вы подписались на Isaac Clarke');
    return;
  }
  if (e.target.closest('#authorAskBtn')) {
    openCreateModal('post');
  }
});

document.addEventListener('click', e => {
  const awardBtn = e.target.closest('[data-open-award]');
  if (awardBtn) {
    openBestiaryAwardCard(awardBtn.dataset.openAward);
    return;
  }
  const clubLinkBtn = e.target.closest('[data-open-club]');
  if (clubLinkBtn) {
    setView('community', clubLinkBtn.dataset.openClub);
  }
});

document.getElementById('openCreateClubBtn').addEventListener('click', () => openCreateModal('club'));
document.getElementById('headerWriteBtn').addEventListener('click', () => openCreateModal('post'));
document.getElementById('clubAskBtn').addEventListener('click', () => openCreateModal('post'));
document.getElementById('closeModalBtn').addEventListener('click', closeModal);
el.modalBackdrop.addEventListener('click', e => { if (e.target === el.modalBackdrop) closeModal(); });
el.modalBackdrop.addEventListener('touchmove', e => {
  if (e.target === el.modalBackdrop) e.preventDefault();
}, { passive: false });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (!el.modalBackdrop.hidden) {
      closeModal();
    } else if (el.sideNav && el.sideNav.classList.contains('open')) {
      closeMobileMenu();
    } else if (typeof notifState !== 'undefined' && notifState.menuOpen) {
      notifState.menuOpen = false;
      renderNotifPopover();
    } else if (typeof notifState !== 'undefined' && notifState.pageMenuOpen) {
      notifState.pageMenuOpen = false;
      renderNotificationsPage();
    } else if (typeof notifState !== 'undefined' && notifState.open) {
      closeNotifPopover();
    }
  }
});

document.getElementById('collapseNavBtn').addEventListener('click', () => {
  el.sideNav.classList.toggle('collapsed');
});

document.getElementById('menuBtn').addEventListener('click', () => {
  const open = !el.sideNav.classList.contains('open');
  el.appRoot.classList.toggle('menu-open', open);
  el.sideNav.classList.toggle('open', open);
  el.navScrim.hidden = !open;
  syncOverlayScrollLock();
});
document.getElementById('closeNavBtn').addEventListener('click', closeMobileMenu);
el.navScrim.addEventListener('click', closeMobileMenu);

const desktopNavMq = window.matchMedia('(min-width: 821px)');
const handleDesktopNavChange = e => {
  if (e.matches && el.sideNav && el.sideNav.classList.contains('open')) {
    closeMobileMenu();
  }
};
if (typeof desktopNavMq.addEventListener === 'function') {
  desktopNavMq.addEventListener('change', handleDesktopNavChange);
} else if (typeof desktopNavMq.addListener === 'function') {
  desktopNavMq.addListener(handleDesktopNavChange);
}

const widgetOverlayObserver = new MutationObserver(() => {
  syncOverlayScrollLock();
});
widgetOverlayObserver.observe(document.body, { childList: true });
syncOverlayScrollLock();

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
      { name: 'Мастер Йода', initials: 'МЙ' },
      { name: 'Алина Громова', avatar: 'assets/avatar.png' },
      { name: 'Максим Ветров', avatar: 'assets/header-avatar.png' }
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
    actors: [{ name: 'Максим Ветров', avatar: 'assets/header-avatar.png' }],
    actionVerb: 'прокомментировал вашу статью',
    title: 'Максим Ветров прокомментировал вашу статью',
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
    actors: [{ name: 'Сергей Волков', avatar: 'assets/avatar-overlay.png' }],
    actionVerb: 'подписался на ваш блог',
    title: 'Сергей Волков подписался на ваш блог',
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
      { name: 'Алина Громова', avatar: 'assets/avatar.png' },
      { name: 'Егор Соколов', initials: 'ЕС' }
    ],
    othersCount: 2,
    actionVerb: 'ответили на ваш комментарий',
    title: 'Алина Громова и ещё 2 человека ответили на ваш комментарий',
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
      { name: 'Дарья Ким', avatar: 'assets/avatar.png' },
      { name: 'Геральт из Ривии', initials: 'ГР' }
    ],
    othersCount: 110,
    actionVerb: 'лайкнули вашу публикацию',
    title: 'Дарья Ким и ещё 110 человек лайкнули вашу публикацию',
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
      { name: 'Комиссар Яррик', initials: 'КЯ' },
      { name: 'Сергей Волков', avatar: 'assets/avatar-overlay.png' }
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
    actors: [{ name: 'Егор Соколов', initials: 'ЕС' }],
    actionVerb: 'отметил ваш ответ как решение',
    title: 'Егор Соколов отметил ваш ответ как решение',
    desc: '«У новой PlayStation Portal оказалось 128 ГБ памяти для будущих функций»',
    chips: [{ label: '+25 кармы', tone: 'karma' }],
    thumb: 'assets/post-portal.png',
    action: { type: 'author' }
  }
];

const DEMO_NEXT_LIKERS = [
  { name: 'Геральт из Ривии', initials: 'ГР' },
  { name: 'Дарья Ким', avatar: 'assets/avatar.png' },
  { name: 'Гордон Фримен', initials: 'ГФ' },
  { name: 'Максим Ветров', avatar: 'assets/header-avatar.png' },
  { name: 'Думгай', initials: 'ДГ' }
];
const DEMO_LIKE_ARTICLES = [
  { title: '«В DNS появились новые ПК-корпуса InWin DLITE, PRISM, COVALENT и W50»', thumb: 'assets/post-inwin.png', clubId: 'chip', othersCount: 6 },
  { title: '«Гайд по быстрому покрасу отряда космодесанта методом Slapchop за один вечер»', thumb: 'assets/post-witch.png', clubId: 'wh40k', othersCount: 14 },
  { title: '«Консоль NEX Playground опять обошла Xbox по продажам в США на Черную пятницу»', thumb: 'assets/post-nex.png', clubId: 'chip', othersCount: 9 },
  { title: '«У новой PlayStation Portal оказалось 128 ГБ памяти для будущих функций»', thumb: 'assets/post-portal.png', clubId: 'chip', othersCount: 4 }
];
const DEMO_INCOMING_COMMENTS = [
  {
    actor: { name: 'Дарья Ким', avatar: 'assets/avatar.png' },
    actionVerb: 'прокомментировала вашу статью',
    quote: 'Спасибо за сравнение температур, беру себе такой корпус на следующую сборку!',
    desc: '«В DNS появились новые ПК-корпуса InWin DLITE, PRISM, COVALENT и W50»',
    thumb: 'assets/post-inwin.png',
    clubId: 'chip'
  },
  {
    actor: { name: 'Гордон Фримен', initials: 'ГФ' },
    actionVerb: 'ответил на ваш комментарий',
    quote: 'С таким кешем в стратегиях и MMO прирост должен быть ощутимым.',
    desc: '«Первыми в линейке Intel Nova Lake-S выйдут игровые процессоры с кешем до 144 МБ»',
    thumb: 'assets/post-intel.png',
    clubId: 'chip'
  },
  {
    actor: { name: 'Алина Громова', avatar: 'assets/avatar.png' },
    actionVerb: 'прокомментировала ваш гайд',
    quote: 'Slapchop реально спасает, за вечер успела загрунтовать и покрасить целый отряд.',
    desc: '«Гайд по быстрому покрасу отряда космодесанта методом Slapchop за один вечер»',
    thumb: 'assets/post-witch.png',
    clubId: 'wh40k'
  },
  {
    actor: { name: 'Геральт из Ривии', initials: 'ГР' },
    actionVerb: 'прокомментировал вашу публикацию',
    quote: 'Любопытно, обновят ли поддержку облачных сохранений в ближайшем патче.',
    desc: '«У новой PlayStation Portal оказалось 128 ГБ памяти для будущих функций»',
    thumb: 'assets/post-portal.png',
    clubId: 'chip'
  },
  {
    actor: { name: 'Комиссар Яррик', initials: 'КЯ' },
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

function getNotifFxLayer() {
  let layer = document.getElementById('notifFxLayer');
  if (!layer) {
    layer = document.createElement('div');
    layer.id = 'notifFxLayer';
    layer.className = 'notif-fx-layer';
    document.body.appendChild(layer);
  }
  return layer;
}

function getNotifBadgeTargetPoint() {
  if (el.notifBellBadge && !el.notifBellBadge.hidden) {
    const r = el.notifBellBadge.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }
  }
  if (el.notifBellBtn) {
    const r = el.notifBellBtn.getBoundingClientRect();
    return { x: r.right - 7, y: r.top + 9 };
  }
  return { x: window.innerWidth - 96, y: 24 };
}

function spawnNotifImpactBurst(layer, x, y) {
  const ripple = document.createElement('div');
  ripple.className = 'notif-fx-ripple';
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;
  layer.appendChild(ripple);
  setTimeout(() => ripple.remove(), 560);

  const count = 5;
  for (let i = 0; i < count; i += 1) {
    const spark = document.createElement('div');
    spark.className = 'notif-fx-spark';
    spark.style.left = `${x - 2.5}px`;
    spark.style.top = `${y - 2.5}px`;
    layer.appendChild(spark);
    const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
    const dist = 16 + Math.random() * 10;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist;
    const start = performance.now();
    const dur = 420;
    const step = now => {
      const t = Math.min(1, (now - start) / dur);
      const ease = 1 - Math.pow(1 - t, 3);
      spark.style.transform = `translate3d(${dx * ease}px, ${dy * ease}px, 0) scale(${1 - ease * 0.7})`;
      spark.style.opacity = String(1 - t);
      if (t < 1) requestAnimationFrame(step);
      else spark.remove();
    };
    requestAnimationFrame(step);
  }
}

function playIncomingNotifFX(kind, onImpact) {
  if (!el.notifBellBtn) {
    onImpact();
    return;
  }
  const layer = getNotifFxLayer();
  const initialTarget = getNotifBadgeTargetPoint();
  const flyEl = document.createElement('div');
  const isLike = kind === 'likes';

  if (isLike) {
    flyEl.className = 'notif-fx-heart';
    flyEl.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
  } else {
    flyEl.className = 'notif-fx-comment';
    flyEl.innerHTML = '<span></span><span></span><span></span>';
  }
  layer.appendChild(flyEl);

  const halfW = isLike ? 15 : 19;
  const halfH = isLike ? 15 : 14;
  const sx = initialTarget.x + (isLike ? -74 : -82);
  const sy = initialTarget.y + (isLike ? 58 : 62);
  const cx = initialTarget.x + (isLike ? -94 : 24);
  const cy = initialTarget.y + (isLike ? -18 : 22);

  const popMs = isLike ? 190 : 480;
  const flyMs = isLike ? 540 : 480;
  const totalMs = popMs + flyMs;
  const startTime = performance.now();

  const easeInOut = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const easeOutBack = t => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  };

  const frame = now => {
    const elapsed = now - startTime;
    const tgt = getNotifBadgeTargetPoint();
    let x = sx;
    let y = sy;
    let scale = 1;
    let rot = 0;
    let opacity = 1;

    if (elapsed < popMs) {
      const p = elapsed / popMs;
      if (isLike) {
        scale = 0.2 + 0.95 * easeOutBack(p);
        rot = -14 * Math.min(1, p);
      } else {
        const popT = Math.min(1, p / 0.45);
        scale = 0.3 + 0.7 * easeOutBack(popT);
        y = sy + Math.sin(p * Math.PI * 2.5) * 3;
      }
      opacity = Math.min(1, p * 4);
    } else {
      const u = Math.min(1, (elapsed - popMs) / flyMs);
      const t = easeInOut(u);
      const inv = 1 - t;
      x = inv * inv * sx + 2 * inv * t * cx + t * t * tgt.x;
      y = inv * inv * sy + 2 * inv * t * cy + t * t * tgt.y;
      if (isLike) {
        scale = 1.15 - 0.6 * t;
        rot = -14 + 22 * t;
      } else {
        scale = 1 - 0.52 * t;
        rot = -10 * t;
      }
      opacity = u > 0.85 ? (1 - u) / 0.15 : 1;
    }

    flyEl.style.transform = `translate3d(${x - halfW}px, ${y - halfH}px, 0) scale(${scale}) rotate(${rot}deg)`;
    flyEl.style.opacity = String(opacity);

    if (elapsed < totalMs) {
      requestAnimationFrame(frame);
    } else {
      flyEl.remove();
      spawnNotifImpactBurst(layer, tgt.x, tgt.y);
      onImpact();
    }
  };
  requestAnimationFrame(frame);
}

function trimNotifHistory() {
  if (notifState.items.length <= MAX_NOTIFICATIONS) return;
  for (let i = notifState.items.length - 1; i >= 0 && notifState.items.length > MAX_NOTIFICATIONS; i -= 1) {
    if (notifState.items[i].read) {
      notifState.items.splice(i, 1);
    }
  }
  if (notifState.items.length > MAX_NOTIFICATIONS) {
    notifState.items.length = MAX_NOTIFICATIONS;
  }
}

function stopIncomingNotifTimer() {
  clearInterval(incomingNotifTimer);
  incomingNotifTimer = null;
}

function canReceiveMoreNotifications() {
  if (notifLimitReached) return false;
  if (incomingSentCount + incomingInFlight >= MAX_NOTIFICATIONS) return false;
  if (getNotifUnreadCount('all') + incomingInFlight >= MAX_NOTIFICATIONS) return false;
  return true;
}

function clearJustArrivedFlag(item) {
  setTimeout(() => {
    item.justArrived = false;
  }, 620);
}

function applyIncomingLike() {
  const prevUnread = getNotifUnreadCount('all');
  const liker = DEMO_NEXT_LIKERS[demoLikerCursor % DEMO_NEXT_LIKERS.length];
  demoLikerCursor += 1;

  const readLikeIdx = notifState.items.findIndex(n => n.kind === 'likes' && n.read);
  let target;
  if (readLikeIdx !== -1) {
    target = notifState.items[readLikeIdx];
    const existing = (target.actors || []).filter(a => a.name !== liker.name);
    target.actors = [{ ...liker }, ...existing].slice(0, 3);
    target.othersCount = (target.othersCount || 0) + 1;
    target.actionVerb = 'лайкнули вашу статью';
    target.title = `${liker.name} и ещё ${target.othersCount} ${pluralRu(target.othersCount, 'человек', 'человека', 'человек')} ${target.actionVerb}`;
    target.time = 'Только что';
    target.group = 'today';
    target.read = false;
    target.justArrived = true;
    notifState.items.splice(readLikeIdx, 1);
    notifState.items.unshift(target);
  } else {
    const art = DEMO_LIKE_ARTICLES[demoLikeArticleCursor % DEMO_LIKE_ARTICLES.length];
    demoLikeArticleCursor += 1;
    const prevActor = DEMO_NEXT_LIKERS[demoLikerCursor % DEMO_NEXT_LIKERS.length];
    target = {
      id: `live-like-${notifIdSeq++}`,
      source: 'club',
      kind: 'likes',
      group: 'today',
      time: 'Только что',
      read: false,
      justArrived: true,
      actors: [{ ...liker }, { ...prevActor }],
      othersCount: art.othersCount,
      actionVerb: 'лайкнули вашу статью',
      title: `${liker.name} и ещё ${art.othersCount} ${pluralRu(art.othersCount, 'человек', 'человека', 'человек')} лайкнули вашу статью`,
      desc: art.title,
      thumb: art.thumb,
      action: { type: 'club', clubId: art.clubId }
    };
    notifState.items.unshift(target);
    trimNotifHistory();
  }

  clearJustArrivedFlag(target);
  syncNotifUI({ flipFrom: prevUnread });
}

function applyIncomingComment() {
  const prevUnread = getNotifUnreadCount('all');
  const tpl = DEMO_INCOMING_COMMENTS[demoCommentCursor % DEMO_INCOMING_COMMENTS.length];
  demoCommentCursor += 1;

  const target = {
    id: `live-comm-${notifIdSeq++}`,
    source: 'club',
    kind: 'comments',
    group: 'today',
    time: 'Только что',
    read: false,
    justArrived: true,
    actors: [{ ...tpl.actor }],
    actionVerb: tpl.actionVerb,
    title: `${tpl.actor.name} ${tpl.actionVerb}`,
    quote: tpl.quote,
    desc: tpl.desc,
    thumb: tpl.thumb,
    action: { type: 'club', clubId: tpl.clubId }
  };

  notifState.items.unshift(target);
  trimNotifHistory();
  clearJustArrivedFlag(target);
  syncNotifUI({ flipFrom: prevUnread });
}

function triggerIncomingNotification(kind = 'likes', { isManual = false } = {}) {
  if (!canReceiveMoreNotifications()) {
    notifLimitReached = true;
    stopIncomingNotifTimer();
    if (isManual) showToast(`Достигнут лимит: ${MAX_NOTIFICATIONS} уведомлений`);
    return;
  }
  incomingInFlight += 1;
  playIncomingNotifFX(kind, () => {
    incomingInFlight = Math.max(0, incomingInFlight - 1);
    incomingSentCount += 1;
    if (kind === 'likes') applyIncomingLike();
    else applyIncomingComment();
    if (incomingSentCount >= MAX_NOTIFICATIONS || getNotifUnreadCount('all') >= MAX_NOTIFICATIONS) {
      notifLimitReached = true;
      stopIncomingNotifTimer();
    }
  });
}

function restartIncomingNotifTimer() {
  stopIncomingNotifTimer();
  if (!canReceiveMoreNotifications()) {
    notifLimitReached = true;
    return;
  }
  incomingNotifTimer = setInterval(() => {
    if (document.hidden) return;
    if (!canReceiveMoreNotifications()) {
      notifLimitReached = true;
      stopIncomingNotifTimer();
      return;
    }
    const kind = nextIncomingKind;
    nextIncomingKind = kind === 'likes' ? 'comments' : 'likes';
    triggerIncomingNotification(kind);
  }, 30000);
}

function simulateIncomingLike() {
  notifState.menuOpen = false;
  notifState.pageMenuOpen = false;
  if (notifState.open) renderNotifPopover();
  if (state.view === 'notifications') renderNotificationsPage();
  triggerIncomingNotification('likes', { isManual: true });
  restartIncomingNotifTimer();
}

function simulateIncomingComment() {
  notifState.menuOpen = false;
  notifState.pageMenuOpen = false;
  if (notifState.open) renderNotifPopover();
  if (state.view === 'notifications') renderNotificationsPage();
  triggerIncomingNotification('comments', { isManual: true });
  restartIncomingNotifTimer();
}

function handleNotifContainerClick(e, isPage = false) {
  const moreToggle = e.target.closest('[data-notif-more-toggle]');
  if (moreToggle) {
    e.stopPropagation();
    if (isPage) {
      notifState.pageMenuOpen = !notifState.pageMenuOpen;
      renderNotificationsPage();
    } else {
      notifState.menuOpen = !notifState.menuOpen;
      renderNotifPopover();
    }
    return;
  }

  if (e.target.closest('[data-notif-sim-like]')) {
    e.stopPropagation();
    simulateIncomingLike();
    return;
  }

  if (e.target.closest('[data-notif-sim-comment]')) {
    e.stopPropagation();
    simulateIncomingComment();
    return;
  }

  if (e.target.closest('[data-notif-settings]')) {
    e.stopPropagation();
    if (isPage) {
      notifState.pageMenuOpen = false;
      renderNotificationsPage();
    } else {
      closeNotifPopover();
    }
    showToast('Переход в настройки уведомлений');
    return;
  }

  const followBtn = e.target.closest('[data-notif-follow]');
  if (followBtn) {
    e.stopPropagation();
    const item = notifState.items.find(n => n.id === followBtn.dataset.notifFollow);
    if (item) {
      item.followedBack = !item.followedBack;
      item.read = true;
      syncNotifUI();
      const who = item.actors && item.actors[0] ? item.actors[0].name : 'автора';
      showToast(item.followedBack ? `Вы подписались на ${who}` : `Вы отписались от ${who}`);
    }
    return;
  }

  if (isPage && notifState.pageMenuOpen && !e.target.closest('.notif-more-wrap')) {
    notifState.pageMenuOpen = false;
    renderNotificationsPage();
  } else if (!isPage && notifState.menuOpen && !e.target.closest('.notif-more-wrap')) {
    notifState.menuOpen = false;
    renderNotifPopover();
  }

  const copyBtn = e.target.closest('[data-copy-code]');
  if (copyBtn) {
    e.stopPropagation();
    const code = copyBtn.dataset.copyCode;
    copyTextSafe(code, `Код получения ${code} скопирован`);
    return;
  }

  const toggleReadBtn = e.target.closest('[data-notif-toggle-read]');
  if (toggleReadBtn) {
    e.stopPropagation();
    const item = notifState.items.find(n => n.id === toggleReadBtn.dataset.notifToggleRead);
    if (item) {
      item.read = !item.read;
      syncNotifUI();
      showToast(item.read ? 'Отмечено прочитанным' : 'Отмечено непрочитанным');
    }
    return;
  }

  const delBtn = e.target.closest('[data-notif-delete]');
  if (delBtn) {
    e.stopPropagation();
    const id = delBtn.dataset.notifDelete;
    notifState.items = notifState.items.filter(n => n.id !== id);
    syncNotifUI();
    showToast('Уведомление удалено');
    return;
  }

  if (e.target.closest('[data-notif-read-all]')) {
    markAllNotificationsRead('all');
    return;
  }
  if (e.target.closest('[data-notif-ask-clear]')) {
    if (isPage) {
      notifState.pageMenuOpen = false;
      notifState.pageConfirmClear = true;
      renderNotificationsPage();
    } else {
      notifState.menuOpen = false;
      notifState.confirmClear = true;
      renderNotifPopover();
    }
    return;
  }
  if (e.target.closest('[data-notif-confirm-clear]')) {
    clearAllNotifications();
    return;
  }
  if (e.target.closest('[data-notif-cancel-clear]')) {
    if (isPage) {
      notifState.pageConfirmClear = false;
      renderNotificationsPage();
    } else {
      notifState.confirmClear = false;
      renderNotifPopover();
    }
    return;
  }
  if (e.target.closest('[data-notif-restore]')) {
    restoreDemoNotifications();
    return;
  }
  if (e.target.closest('[data-notif-reset-filters]')) {
    notifState.pageSource = 'all';
    notifState.pageType = 'all';
    notifState.pageSearch = '';
    renderNotificationsPage();
    return;
  }
  if (e.target.closest('[data-notif-show-all-read]')) {
    if (isPage) {
      notifState.pageType = 'all';
      renderNotificationsPage();
    } else {
      notifState.unreadOnly = false;
      renderNotifPopover();
    }
    return;
  }
  const switchSourceBtn = e.target.closest('[data-notif-switch-source]');
  if (switchSourceBtn) {
    if (isPage) {
      notifState.pageSource = switchSourceBtn.dataset.notifSwitchSource;
      renderNotificationsPage();
    } else {
      notifState.sourceFilter = switchSourceBtn.dataset.notifSwitchSource;
      renderNotifPopover();
    }
    return;
  }

  const srcTab = e.target.closest('[data-notif-source]');
  if (srcTab) {
    notifState.sourceFilter = srcTab.dataset.notifSource;
    notifState.confirmClear = false;
    renderNotifPopover();
    return;
  }
  if (e.target.closest('[data-notif-unread-toggle]')) {
    notifState.unreadOnly = !notifState.unreadOnly;
    renderNotifPopover();
    return;
  }
  if (e.target.closest('[data-notif-open-page]')) {
    setView('notifications');
    return;
  }
  if (e.target.closest('[data-notif-back]')) {
    setView(state.prevView || 'catalog');
    return;
  }
  const pageSrcTab = e.target.closest('[data-notif-page-source]');
  if (pageSrcTab) {
    notifState.pageSource = pageSrcTab.dataset.notifPageSource;
    renderNotificationsPage();
    return;
  }
  const pageTypeTag = e.target.closest('[data-notif-page-type]');
  if (pageTypeTag) {
    notifState.pageType = pageTypeTag.dataset.notifPageType;
    renderNotificationsPage();
    return;
  }

  const card = e.target.closest('[data-notif-open]');
  if (card) {
    const item = notifState.items.find(n => n.id === card.dataset.notifOpen);
    handleNotifAction(item);
  }
}

if (el.notifBellBtn) {
  el.notifBellBtn.addEventListener('click', e => {
    e.stopPropagation();
    toggleNotifPopover();
  });
}
if (el.notifPopover) {
  el.notifPopover.addEventListener('click', e => handleNotifContainerClick(e, false));
  el.notifPopover.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-notif-open]')) {
      e.preventDefault();
      const item = notifState.items.find(n => n.id === e.target.dataset.notifOpen);
      handleNotifAction(item);
    }
  });
}
if (el.viewNotifications) {
  el.viewNotifications.addEventListener('click', e => handleNotifContainerClick(e, true));
  el.viewNotifications.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-notif-open]')) {
      e.preventDefault();
      const item = notifState.items.find(n => n.id === e.target.dataset.notifOpen);
      handleNotifAction(item);
    }
  });
}
document.addEventListener('click', e => {
  const path = e.composedPath();
  if (notifState.pageMenuOpen && !path.some(node => node.classList && node.classList.contains('notif-more-wrap'))) {
    notifState.pageMenuOpen = false;
    if (state.view === 'notifications') renderNotificationsPage();
  }
  if (!notifState.open || !el.notifAnchor) return;
  if (!el.notifAnchor.contains(e.target) && !path.includes(el.notifAnchor)) {
    closeNotifPopover();
  }
});

/* ==================== ARTICLE VIEW & COMMENTS INTEGRATION ==================== */
let commentsWidgetHandle = null;
let articleActionsHandle = null;

const ARTICLE_CONTENTS = {
  'a-intel': {
    clubId: 'chip',
    date: '19 декабря 2026',
    readTime: '4 мин чтения',
    views: '14.2k',
    caption: 'Концептуальный рендер десктопных процессоров Intel Nova Lake-S с увеличенным кешем bLLC.',
    lead: 'По данным инсайдеров Wccftech, Intel планирует выпустить игровые процессоры линейки Nova Lake-S с расширенным кешем bLLC объёмом до 144 МБ раньше остальных конфигураций — в качестве прямого ответа на линейку AMD Ryzen X3D.',
    tags: ['#Intel', '#Nova Lake-S', '#Процессоры', '#Кеш bLLC', '#Железо'],
    specs: [
      { label: 'Объём bLLC', value: 'до 144 МБ', note: 'игровые SKU' },
      { label: 'Архитектура', value: 'Coyote Cove', note: '+ E-ядра Arctic Wolf' },
      { label: 'Платформа', value: 'LGA 1954', note: 'поддержка DDR5-8000+' }
    ],
    bodyHtml: `
      <p>Речь идёт о стартовых игровых модификациях, в которых дополнительный уровень последнего кеша (big Last Level Cache) должен резко снизить задержки обращения к памяти в процессорозависимых играх и симуляторах. В утечке утверждается, что первые инженерные образцы уже проходят внутреннюю валидацию у партнёров по материнским платам.</p>
      <h2>Что известно о конфигурациях ядер</h2>
      <p>Ожидается, что флагманские игровые модели получат гибридную компоновку с упором на высокочастотные производительные ядра, при этом наиболее востребованным у геймеров может стать средний SKU с одним вычислительным тайлом и увеличенным кешем — без лишнего энергопотребления и перегрева под воздухом.</p>
      <blockquote class="article-quote">Какого-то заметного прироста стоит ждать только от процессоров Razor Lake и P-ядер Griffin Cove.</blockquote>
      <p>При этом ряд аналитиков настроены скептически: часть энтузиастов считает, что реальный скачок однопоточной производительности принесёт лишь следующее поколение после Nova Lake-S. Пока же открытым остаётся вопрос цены, доступности новых плат LGA 1954 и того, сможет ли Intel удержать теплопакет в разумных рамках.</p>
      <h2>Чего ждать игрокам и сборщикам</h2>
      <p>Если утечка подтвердится, в конце следующего цикла нас ждёт серьёзная конкуренция в сегменте игровых ПК. Пользователям на текущих платформах вряд ли стоит спешить с апгрейдом до первых независимых тестов в играх с высоким FPS и рабочих задачах — именно они покажут, насколько эффективно работает bLLC вне синтетических бенчмарков.</p>
    `
  }
};

function findLinkedClubPost(authorPost) {
  if (!authorPost) return null;
  for (const club of CLUBS) {
    const match = club.posts.find(
      cp => cp.title === authorPost.title || (authorPost.id === 'a-intel' && cp.id === 'intel')
    );
    if (match) return { club, post: match };
  }
  return null;
}

function getArticlePost(postId = state.activeArticleId) {
  return AUTHOR_POSTS.find(p => p.id === postId) || AUTHOR_POSTS[0];
}

function renderArticleActionsMarkup(post) {
  return `
    <div class="actions">
      <div class="vote">
        <button type="button" class="${post.userVote === 1 ? 'on-up' : ''}" data-article-vote="1" aria-label="Плюс">
          <img src="assets/chevron-up.svg" alt="" width="20" height="20" />
        </button>
        <span data-article-vote-count>${formatCompact(post.votes)}</span>
        <button type="button" class="${post.userVote === -1 ? 'on-down' : ''}" data-article-vote="-1" aria-label="Минус">
          <img src="assets/chevron-down.svg" alt="" width="20" height="20" />
        </button>
      </div>
      <button type="button" class="react" data-scroll-comments="1" aria-label="Перейти к комментариям">
        <img src="assets/chat.svg" alt="" width="20" height="20" />
        <span data-article-comment-count>${formatCompact(post.comments)}</span>
      </button>
      ${post.reactions != null
        ? `<button type="button" class="react${post.userReacted ? ' on-up' : ''}" data-article-react="1" aria-label="Реакции"><img src="assets/emoji.png" alt="" width="20" height="20" /><span data-article-react-count>${formatCompact(post.reactions)}</span></button>`
        : `<button type="button" class="react icon-only" data-article-react="1" aria-label="Реакции"><img src="assets/smile.svg" alt="" width="20" height="20" /></button>`}
    </div>
  `;
}

function ensurePostEmojis(post) {
  if (Array.isArray(post.emojis)) return post.emojis;
  if (post.id === 'a-intel') {
    post.emojis = [
      { id: 'ae_shock', emoji: '😮', count: 54, active: false },
      { id: 'ae_laugh', emoji: '😄', count: 32, active: false },
      { id: 'ae_cool', emoji: '😎', count: 21, active: false },
      { id: 'ae_goose', emoji: '🪿', count: 14, active: false }
    ];
    return post.emojis;
  }
  const total = Number(post.reactions) || 0;
  if (total > 0) {
    const first = Math.ceil(total * 0.6);
    const second = Math.floor(total * 0.4);
    post.emojis = [
      { id: `ae_${post.id}_shock`, emoji: '😮', count: first, active: false },
      ...(second > 0 ? [{ id: `ae_${post.id}_cool`, emoji: '😎', count: second, active: false }] : [])
    ];
  } else {
    post.emojis = [];
  }
  return post.emojis;
}

function updateArticleCommentCountDOM(count) {
  if (articleActionsHandle) {
    articleActionsHandle.update({ commentsCount: count });
  }
  const countEl = el.articleContentSlot?.querySelector('[data-article-comment-count]');
  if (countEl) countEl.textContent = formatCompact(count);
}

function renderArticlePage() {
  if (!el.articleContentSlot || !el.articleCommentsRoot) return;
  const post = getArticlePost();
  const linked = findLinkedClubPost(post);
  const meta = ARTICLE_CONTENTS[post.id] || {
    clubId: linked?.club?.id || 'chip',
    date: '19 декабря 2026',
    readTime: '3 мин чтения',
    views: '4.8k',
    caption: post.title,
    lead: post.excerpt || 'Разбираем ключевые подробности материала и обсуждаем выводы вместе с участниками DNS Клуба.',
    tags: [`#${post.tag || 'Железо'}`, '#DNS Клуб', '#Обсуждение'],
    specs: null,
    bodyHtml: `
      <p>${escapeHtml(post.excerpt || 'Подробный разбор темы от автора DNS Клуба с наблюдениями, сравнениями и практическими рекомендациями.')}</p>
      <p>Делитесь своим опытом, замерами и вопросами в комментариях ниже — самые полезные ответы помогают сообществу разбираться в новых технологиях и выборе комплектующих.</p>
    `
  };

  const club = CLUBS.find(c => c.id === meta.clubId) || CLUBS[0];
  const { current: authorStatus } = getCurrentAuthorStatus();
  const badge = AUTHOR_AWARDS.find(a => a.earned && hasNickBadgePerk(a) && a.id === authorState.badgeId);
  const backLabel = state.articlePrevView === 'community'
    ? `← ${club.title}`
    : state.articlePrevView === 'catalog'
      ? '← К сообществам'
      : '← Профиль автора';

  if (articleActionsHandle) {
    articleActionsHandle.unmount();
    articleActionsHandle = null;
  }

  el.articleContentSlot.innerHTML = `
    <div class="article-topbar">
      <div class="breadcrumbs">
        <button type="button" class="ghost-pill" id="articleBackBtn">${backLabel}</button>
        <span class="crumb-sep">/</span>
        <span class="crumb-muted">${escapeHtml(club.title)}</span>
        <span class="crumb-sep">/</span>
        <span class="crumb-curr">Статья</span>
      </div>
    </div>

    <article class="article-card">
      <div class="article-meta-bar">
        <div class="article-author-group">
          <button type="button" class="article-author-btn" data-article-author="1">
            ${renderAuthorMiniAvatar(42, authorState.ring, authorState.avatar)}
            <span class="article-author-info">
              <span class="article-author-top">
                <span class="article-author-name">${escapeHtml(authorState.name || 'Isaac Clarke')}</span>
                ${badge ? renderNickBadgeIcon(badge.id, 'is-inline') : ''}
                <span class="article-status-pill">${escapeHtml(authorStatus.title)}</span>
              </span>
              <span class="article-submeta">${meta.date} · ${meta.readTime} · ${meta.views} просмотров</span>
            </span>
          </button>
        </div>

        <button type="button" class="article-club-pill" data-open-club="${club.id}">
          <span class="comm-avatar">
            <img class="bg" src="${club.bgSvg}" alt="" width="24" height="24" />
            <img class="fg" src="${club.iconSvg}" alt="" />
          </span>
          <span>${escapeHtml(club.title)}</span>
        </button>
      </div>

      <h1 class="article-title">${escapeHtml(post.title)}</h1>
      <p class="article-lead">${escapeHtml(meta.lead)}</p>

      <figure class="article-hero-figure">
        <img src="${post.image}" alt="${escapeHtml(post.title)}" />
        <figcaption class="article-figcaption">${escapeHtml(meta.caption)}</figcaption>
      </figure>

      ${meta.specs ? `
        <div class="article-specs-grid">
          ${meta.specs.map(s => `
            <div class="article-spec-card">
              <span class="article-spec-label">${escapeHtml(s.label)}</span>
              <strong class="article-spec-value">${escapeHtml(s.value)}</strong>
              <span class="article-spec-note">${escapeHtml(s.note)}</span>
            </div>
          `).join('')}
        </div>
      ` : ''}

      <div class="article-prose">
        ${meta.bodyHtml}
      </div>

      <div class="article-tags">
        ${meta.tags.map(t => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
      </div>

      <div class="article-footer-bar">
        <div id="articleFooterActions" class="dns-comments-scope"></div>
        <button type="button" class="article-share-btn" data-article-share="1">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
          <span>Поделиться</span>
        </button>
      </div>
    </article>
  `;

  const footerActionsEl = document.getElementById('articleFooterActions');
  if (footerActionsEl && window.DnsCommentsWidget && typeof window.DnsCommentsWidget.mountArticleActions === 'function') {
    articleActionsHandle = window.DnsCommentsWidget.mountArticleActions(footerActionsEl, {
      votes: post.votes,
      myVote: post.userVote === 1 ? 'up' : post.userVote === -1 ? 'down' : null,
      commentsCount: Number(post.comments) || 120,
      emojis: ensurePostEmojis(post),
      onVoteChange: (newVotes, newMyVote) => {
        post.votes = newVotes;
        post.userVote = newMyVote === 'up' ? 1 : newMyVote === 'down' ? -1 : 0;
        if (linked?.post) {
          linked.post.votes = post.votes;
          linked.post.userVote = post.userVote;
        }
      },
      onEmojisChange: (emojis, total) => {
        post.emojis = emojis;
        post.reactions = total > 0 ? total : null;
        if (linked?.post) {
          linked.post.reactions = post.reactions;
        }
      },
      onScrollComments: () => {
        el.articleCommentsRoot?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  } else if (footerActionsEl) {
    footerActionsEl.innerHTML = renderArticleActionsMarkup(post);
  }

  if (window.DnsCommentsWidget && typeof window.DnsCommentsWidget.mount === 'function') {
    if (!commentsWidgetHandle) {
      commentsWidgetHandle = window.DnsCommentsWidget.mount(el.articleCommentsRoot, {
        baseCount: Number(post.comments) || 120,
        isActive: true,
        getCurrentUser: () => ({
          id: 'me',
          name: authorState.name || 'Isaac Clarke',
          avatar: authorState.avatar || 'assets/avatar-overlay.png',
          isOnline: true,
          isVerified: true
        }),
        onCountChange: newCount => {
          post.comments = newCount;
          if (linked?.post) linked.post.comments = newCount;
          updateArticleCommentCountDOM(newCount);
        }
      });
    } else {
      commentsWidgetHandle.setActive(true);
    }
    if (commentsWidgetHandle) {
      const currentCount = commentsWidgetHandle.getCount();
      post.comments = currentCount;
      if (linked?.post) linked.post.comments = currentCount;
      updateArticleCommentCountDOM(currentCount);
    }
  }
}

function openArticle(postId, options = {}) {
  if (state.view && state.view !== 'article') {
    state.articlePrevView = state.view;
  }
  state.activeArticleId = postId || 'a-intel';
  setView('article');
  if (options.scrollToComments && el.articleCommentsRoot) {
    setTimeout(() => {
      el.articleCommentsRoot.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  }
}

if (el.articleContentSlot) {
  el.articleContentSlot.addEventListener('click', e => {
    if (e.target.closest('#articleBackBtn')) {
      setView(state.articlePrevView || 'author');
      return;
    }
    if (e.target.closest('[data-article-author]')) {
      setView('author');
      return;
    }
    const voteBtn = e.target.closest('[data-article-vote]');
    if (voteBtn) {
      const post = getArticlePost();
      const linked = findLinkedClubPost(post);
      const dir = Number(voteBtn.dataset.articleVote);
      post.votes += post.userVote === dir ? -dir : dir - post.userVote;
      post.userVote = post.userVote === dir ? 0 : dir;
      if (linked?.post) {
        linked.post.votes = post.votes;
        linked.post.userVote = post.userVote;
      }
      const actionsBox = document.getElementById('articleFooterActions');
      if (actionsBox) actionsBox.innerHTML = renderArticleActionsMarkup(post);
      return;
    }
    if (e.target.closest('[data-article-react]')) {
      const post = getArticlePost();
      const linked = findLinkedClubPost(post);
      if (post.reactions == null) post.reactions = 0;
      post.userReacted = !post.userReacted;
      post.reactions += post.userReacted ? 1 : -1;
      if (linked?.post) linked.post.reactions = post.reactions;
      const actionsBox = document.getElementById('articleFooterActions');
      if (actionsBox) actionsBox.innerHTML = renderArticleActionsMarkup(post);
      return;
    }
    if (e.target.closest('[data-scroll-comments]')) {
      el.articleCommentsRoot?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (e.target.closest('[data-article-share]')) {
      copyTextSafe(location.href, 'Ссылка на статью скопирована');
    }
  });
}

/* ==================== INIT ==================== */
renderSidebarNav();
renderCategoryTabs();
renderCatalog();
updateNotifBadge();
restartIncomingNotifTimer();
