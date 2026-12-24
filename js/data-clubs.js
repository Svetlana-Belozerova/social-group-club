const NAV_ITEMS = [
  ['Лента', 'assets/nav-feed.svg', false],
  ['Новости', 'assets/nav-news.svg', false],
  ['Комьюнити', 'assets/nav-community.svg', false],
  ['Закладки', 'assets/nav-bookmark.svg', false],
  ['Калькулятор БП', 'assets/nav-calc.svg', false]
];

const SIDEBAR_CLUBS = [
  { id: 'smarthome', label: 'Умный дом', avatar: 'assets/nav-club-smarthome.svg' },
  { id: 'diy3d', label: 'DIY', avatar: 'assets/nav-club-diy.svg' },
  { id: 'cat', label: 'Гейминг', avatar: 'assets/nav-club-gaming.svg' },
  {
    id: 'chip',
    label: 'Любители железа',
    avatarBg: 'assets/nav-club-hardware-bg.svg',
    avatarIcon: 'assets/nav-club-hardware-icon.svg'
  }
];

const CATEGORIES = ['Все', 'Игры и настолки', 'Железо и ПК', 'Хобби', 'Научпоп', 'Кулинария'];
const EXTRA_CATEGORIES = ['Смартфоны и гаджеты', 'Аудио и Hi-Fi', 'Авто и мото', 'Кино и сериалы', 'Творчество и дизайн', 'Спорт и туризм'];

const CLUBS = [
  {
    id: 'chip',
    title: 'Любители железа',
    category: 'Железо и ПК',
    bgSvg: 'assets/c-chip-bg.svg',
    iconSvg: 'assets/c-chip-icon.svg',
    coverFill: '#233F69',
    coverTone: 'dark',
    coverIcon: 'assets/cover-icons/star-four.svg',
    ringColor: '#51BCB6',
    access: 'open',
    accessLabel: 'Открытое',
    members: 24800,
    membersLabel: '24 800',
    online: 312,
    postsCount: '3 410',
    rankLabel: 'Топ-1',
    joined: true,
    popular: true,
    createdOrder: 6,
    bio: 'Крупнейшее сообщество DNS Клуба о процессорах, видеокартах, ноутбуках и сборках ПК. Публикуем реальные тесты, обзоры новинок и помогаем с подбором комплектующих.',
    pinnedPoll: {
      question: 'Какую видеокарту вы бы выбрали для сборки в 2026 году?',
      options: [
        { id: 'rtx5070', label: 'NVIDIA GeForce RTX 5070 / 5070 Ti', votes: 148 },
        { id: 'rx9070', label: 'AMD Radeon RX 9070 XT', votes: 92 },
        { id: 'wait', label: 'Пока остаюсь на текущей карте', votes: 51 }
      ],
      votedId: null
    },
    curators: [
      { name: 'Isaac Clarke', role: 'Админ', avatar: 'assets/avatar-overlay.png', ring: '#51BCB6' },
      { name: 'Splash Attack', role: 'Модератор', avatar: 'assets/avatars/splash-attack.jpg', ring: '#FC8507' },
      { name: 'Just Krc', role: 'Модератор', avatar: 'assets/avatars/just-krc.jpg', ring: '#9C72FF' }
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
        author: 'Splash Attack',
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
        id: 'nex',
        title: '',
        excerpt: '',
        image: 'assets/post-nex.png',
        videoOnly: true,
        videoPoster: 'https://i.ytimg.com/vi/qtQwlaqkmTo/hqdefault.jpg',
        videoDuration: '02:14',
        videoUrl: 'https://www.youtube.com/embed/qtQwlaqkmTo?autoplay=1',
        author: 'Just Krc',
        tag: 'Новости',
        votes: 45,
        comments: 8,
        reactions: 11,
        userVote: 0,
        pinned: false,
        type: 'feed'
      },
      {
        id: 'portal',
        title: 'У новой PlayStation Portal оказалось 128 ГБ памяти для «будущих функций»',
        excerpt: 'Sony 10 декабря выпустила на японском рынке обновленную версию PlayStation Portal, которая отличается от первой модели наличием встроенного накопителя.',
        moreParagraphs: [
          'По данным разборки устройства энтузиастами, внутри установлена флеш-память объёмом 128 ГБ, хотя в стандартной прошивке пользователь напрямую с ней не взаимодействует. Инженеры предполагают, что запас нужен под локальное кэширование облачных стримов и будущие автономные функции.',
          'Кроме накопителя, обновили и модуль беспроводной связи: задержка при работе через Wi-Fi 6 стала стабильнее, а автономность выросла примерно на 40 минут. Официальных комментариев о сроках выхода глобальной ревизии Sony пока не давала.'
        ],
        image: 'assets/post-portal.png',
        author: 'Calik',
        tag: 'Вопросы',
        votes: 23,
        comments: 14,
        reactions: null,
        userVote: 0,
        pinned: false,
        type: 'discussions'
      }
    ],
    events: [
      { day: '24', month: 'ДЕК', title: 'Разбор пользовательских сборок до 100 000 ₽', meta: 'Онлайн · 18:30 МСК', going: false },
      { day: '28', month: 'ДЕК', title: 'Прямой эфир: Итоги года в мире видеокарт и процессоров', meta: 'Онлайн · 19:00 МСК · Ведущий: Isaac Clarke', going: true }
    ]
  },
  {
    id: 'wh40k',
    title: 'Настольные игры и шахматы',
    category: 'Игры и настолки',
    bgSvg: 'assets/c-dice-bg.svg',
    iconSvg: 'assets/c-dice-icon.svg',
    coverFill: '#2E4057',
    coverTone: 'dark',
    coverIcon: 'assets/cover-icons/checkerboard.svg',
    ringColor: '#9C72FF',
    access: 'open',
    accessLabel: 'Открытое',
    members: 18400,
    membersLabel: '18 400',
    online: 240,
    postsCount: '1 420',
    rankLabel: 'Топ-2',
    joined: false,
    popular: false,
    createdOrder: 5,
    bio: 'Классические шахматы, экономические и стратегические настольные игры для компании и семьи. Обзоры, разборы партий и подборки на вечер.',
    curators: [
      { name: 'Isaac Clarke', role: 'Админ', avatar: 'assets/avatar-overlay.png', ring: '#9C72FF' },
      { name: 'bcarmack', role: 'Модератор', avatar: 'assets/avatars/spock.jpg', ring: '#51BCB6' }
    ],
    rules: [
      { title: '1. Указывайте время партии и число игроков', body: 'В обзорах настольных игр помогайте читателям сразу понять формат.' },
      { title: '2. Разборы партий без спойлеров квестов', body: 'Для сюжетных кооперативных игр прячьте детали под спойлер.' }
    ],
    posts: [
      {
        id: 'wh1',
        title: 'Топ-7 стратегических настольных игр для семейного вечера и компании коллег',
        excerpt: 'Подборка проверенных игр с понятными правилами, где партия занимает от 40 минут до полутора часов.',
        image: 'assets/post-witch.png',
        author: 'bcarmack',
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
      { day: '27', month: 'ДЕК', title: 'Онлайн-турнир по быстрым шахматам Клуба DNS', meta: 'Начало в 19:00 МСК', going: false }
    ]
  },
  {
    id: 'cat',
    title: 'Гейминг',
    category: 'Игры и настолки',
    bgSvg: 'assets/c-dice-bg.svg',
    iconSvg: 'assets/c-dice-icon.svg',
    customAvatar: 'assets/nav-club-gaming.svg',
    coverFill: '#A54434',
    coverTone: 'dark',
    coverIcon: 'assets/cover-icons/game-controller.svg',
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
    bio: 'Обзоры видеоигр, киберспорт, поиск пати на вечер, игровое железо и обсуждение громких релизов.',
    curators: [
      { name: 'Dmitrox', role: 'Админ', avatar: 'assets/avatars/dmitrox.jpg', ring: '#FC8507' }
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
        author: 'Dmitrox',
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
    title: 'Охота и рыбалка',
    category: 'Хобби',
    bgSvg: 'assets/c-atom-bg.svg',
    iconSvg: 'assets/c-atom-icon.svg',
    customAvatar: 'assets/nav-club-hunting.svg',
    coverFill: '#1B4D3E',
    coverTone: 'dark',
    coverIcon: 'assets/cover-icons/tree-palm.svg',
    ringColor: '#3DBE8C',
    access: 'open',
    accessLabel: 'Открытое',
    members: 15900,
    membersLabel: '15 900',
    online: 185,
    postsCount: '2 110',
    rankLabel: 'Топ-4',
    joined: false,
    popular: true,
    createdOrder: 3,
    bio: 'Снаряжение для охоты и рыбалки, эхолоты, навигаторы, обзоры палаток, ножей и отчёты о трофейных выездах.',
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
    coverFill: '#A54434',
    coverTone: 'dark',
    coverIcon: 'assets/cover-icons/orange-slice.svg',
    ringColor: '#3DBE8C',
    access: 'open',
    accessLabel: 'Открытое',
    members: 9400,
    membersLabel: '9 400',
    online: 76,
    postsCount: '740',
    rankLabel: 'Активный рост',
    joined: false,
    popular: false,
    createdOrder: 4,
    bio: 'Проверенные рецепты, обзоры кухонной техники (мультиварки, грили, кофемашины) и кулинарные эксперименты.',
    curators: [
      { name: 'fera2k', role: 'Админ', avatar: 'assets/avatars/house.jpg', ring: '#3DBE8C' }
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
    coverFill: '#145B54',
    coverTone: 'dark',
    coverIcon: 'assets/cover-icons/shooting-star.svg',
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
      { name: 'candlekeep', role: 'Админ', avatar: 'assets/avatars/raccoon.png', ring: '#E85D4C' }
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
    coverFill: '#233F69',
    coverTone: 'dark',
    coverIcon: 'assets/cover-icons/star-four.svg',
    ringColor: '#FC8507',
    access: 'open',
    accessLabel: 'Открытое',
    members: 8900,
    membersLabel: '8 900',
    online: 94,
    postsCount: '1 120',
    rankLabel: 'Топ-3',
    joined: false,
    popular: false,
    createdOrder: 7,
    bio: 'Кастомное СЖО, тайминги оперативной памяти, андервольтинг видеокарт и аккуратный кабель-менеджмент в любых корпусах.',
    curators: [
      { name: 'Splash Attack', role: 'Админ', avatar: 'assets/avatars/splash-attack.jpg', ring: '#FC8507' }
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
    coverFill: '#233F69',
    coverTone: 'dark',
    coverIcon: 'assets/cover-icons/star-four.svg',
    ringColor: '#449AFF',
    access: 'open',
    accessLabel: 'Открытое',
    members: 7600,
    membersLabel: '7 600',
    online: 68,
    postsCount: '890',
    rankLabel: 'Активный рост',
    joined: false,
    popular: false,
    createdOrder: 8,
    bio: 'Выбор игровых и рабочих ноутбуков, мини-ПК, портативных консолей, зарядных станций и внешних видеокарт.',
    curators: [
      { name: 'Just Krc', role: 'Админ', avatar: 'assets/avatars/just-krc.jpg', ring: '#449AFF' }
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
    coverFill: '#5646AD',
    coverTone: 'dark',
    coverIcon: 'assets/cover-icons/game-controller.svg',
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
      { name: 'bcarmack', role: 'Админ', avatar: 'assets/avatars/spock.jpg', ring: '#9C72FF' }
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
    coverFill: '#542535',
    coverTone: 'dark',
    coverIcon: 'assets/cover-icons/basketball.svg',
    ringColor: '#E85D4C',
    access: 'open',
    accessLabel: 'Открытое',
    members: 11200,
    membersLabel: '11 200',
    online: 165,
    postsCount: '1 340',
    rankLabel: 'Топ-5',
    joined: false,
    popular: false,
    createdOrder: 10,
    bio: 'Расписание мейджоров, разборы матчей по CS2, Dota 2 и Valorant, обсуждение киберспортивных девайсов и команд.',
    curators: [
      { name: 'Calik', role: 'Админ', avatar: 'assets/avatars/calik.jpg', ring: '#E85D4C' }
    ],
    rules: [
      { title: '1. Уважайте чужие команды', body: 'Болеем эмоционально, но без оскорблений.' }
    ],
    posts: [],
    events: []
  },
  {
    id: 'diy3d',
    title: 'DIY',
    category: 'Хобби',
    bgSvg: 'assets/c-atom-bg.svg',
    iconSvg: 'assets/c-atom-icon.svg',
    customAvatar: 'assets/nav-club-diy.svg',
    coverFill: '#5646AD',
    coverTone: 'dark',
    coverIcon: 'assets/cover-icons/puzzle.svg',
    ringColor: '#3DBE8C',
    access: 'open',
    accessLabel: 'Открытое',
    members: 16800,
    membersLabel: '16 800',
    online: 164,
    postsCount: '1 620',
    rankLabel: 'Топ-3',
    joined: true,
    popular: true,
    createdOrder: 11,
    bio: 'Самоделки, 3D-печать, пайка электроники, моддинг гаджетов и полезные проекты для дома своими руками.',
    curators: [
      { name: 'candlekeep', role: 'Админ', avatar: 'assets/avatars/raccoon.png', ring: '#3DBE8C' }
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
    coverFill: '#F9C972',
    coverTone: 'light',
    coverIcon: 'assets/cover-icons/cat.svg',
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
      { name: 'Dmitrox', role: 'Админ', avatar: 'assets/avatars/dmitrox.jpg', ring: '#51BCB6' }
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
    coverFill: '#A54434',
    coverTone: 'dark',
    coverIcon: 'assets/cover-icons/confetti.svg',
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
      { name: 'fera2k', role: 'Админ', avatar: 'assets/avatars/house.jpg', ring: '#FC8507' }
    ],
    rules: [
      { title: '1. Делитесь параметрами заваривания', body: 'Помол, температура воды и соотношение кофе к воде.' }
    ],
    posts: [],
    events: []
  },
  {
    id: 'smarthome',
    title: 'Умный дом',
    category: 'Научпоп',
    bgSvg: 'assets/c-atom-bg.svg',
    iconSvg: 'assets/c-atom-icon.svg',
    customAvatar: 'assets/nav-club-smarthome.svg',
    coverFill: '#542535',
    coverTone: 'dark',
    coverIcon: 'assets/cover-icons/eyes.svg',
    ringColor: '#449AFF',
    access: 'open',
    accessLabel: 'Открытое',
    members: 18400,
    membersLabel: '18 400',
    online: 215,
    postsCount: '1 960',
    rankLabel: 'Топ-2',
    joined: true,
    popular: true,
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
    coverFill: '#29185e',
    coverTone: 'dark',
    coverIcon: 'assets/cover-icons/shooting-star.svg',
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
      { name: 'candlekeep', role: 'Админ', avatar: 'assets/avatars/raccoon.png', ring: '#9C72FF' }
    ],
    rules: [
      { title: '1. Указывайте источник новости', body: 'Ссылки на NASA, ESA, Роскосмос или научные публикации.' }
    ],
    posts: [],
    events: []
  }
];

const CLUB_COVER_PALETTE = [
  { id: 'hardware', fill: '#233F69', tone: 'dark', icon: 'assets/cover-icons/star-four.svg', label: 'Железо' },
  { id: 'games', fill: '#5646AD', tone: 'dark', icon: 'assets/cover-icons/game-controller.svg', label: 'Игры' },
  { id: 'hobby', fill: '#F9C972', tone: 'light', icon: 'assets/cover-icons/cat.svg', label: 'Хобби' },
  { id: 'food', fill: '#A54434', tone: 'dark', icon: 'assets/cover-icons/orange-slice.svg', label: 'Кухня' },
  { id: 'science', fill: '#145B54', tone: 'dark', icon: 'assets/cover-icons/shooting-star.svg', label: 'Наука' },
  { id: 'lore', fill: '#542535', tone: 'dark', icon: 'assets/cover-icons/sword.svg', label: 'Лор' },
  { id: 'night', fill: '#29185e', tone: 'dark', icon: 'assets/cover-icons/star.svg', label: 'Ночной' },
  { id: 'orange', fill: '#FC8507', tone: 'light', icon: 'assets/cover-icons/confetti.svg', label: 'Оранжевый' }
];

/* Фиксированная раскладка иконок обложки (Figma «Фон · Alien», node 116:1739).
   Артборд 924×330. Каждая запись: [centerX, centerY, iconFrame, rotateDeg] в px артборда.
   Меняется только картинка иконки, позиции/размеры/повороты всегда одинаковые. */
const COVER_PATTERN_W = 924;
const COVER_PATTERN_H = 330;
/* Иконки в проекте обрезаны по вектору, а в Figma фрейм иконки включает поля (вектор ≈ 28/32 фрейма). */
const COVER_PATTERN_GLYPH = 0.875;
const COVER_ICON_LAYOUT = [
  [610.1, 352.6, 35.5, -25.63], [39.5, 9.5, 37.8, 12.74], [853.4, -2, 32.4, 16.95],
  [456.1, -2.7, 34.6, 26.09], [212.6, 326.6, 39.4, 20.86], [885.2, 276.8, 30.1, 18.32],
  [665.6, 128.8, 33.1, -12.23], [268.9, 121.2, 38.9, -23.39], [39.3, 222.5, 41.4, -26.09],
  [447.4, 207.2, 31.7, -21.28], [830.4, 149.4, 39.9, 27.6], [623.1, 4.7, 40.8, 14.64],
  [182.6, 6.5, 39.2, -18.84], [776.9, 314.9, 42.1, 21.28], [398.5, 330.3, 41.2, -16.95],
  [107.5, 109.3, 40.1, -27.6], [325.8, 15.2, 34.9, -15.57], [61.1, 322.4, 30.8, 27.16],
  [587.5, 222.2, 33.3, -27.16], [305, 224.3, 31, -22.15], [737.7, 7.2, 35.1, 20.11],
  [521.3, 87.5, 40.5, 18.84], [193.3, 210.7, 36.5, 25.63], [305.3, 98.7, 40.3, 11.81],
  [728.2, 217.2, 32.1, 25.3], [503.2, 327.4, 30.6, -13.24], [888.1, 84.3, 31.2, -17.18],
  [32.8, 100.3, 34.2, -20.86], [818.8, 244.9, 39.6, 12.23], [303.6, 312.1, 34.4, 24.32],
  [668.6, 258.8, 41, 14.24], [141.8, 289.2, 29.9, -11.81], [887.2, 186, 36.2, -15.35],
  [99.1, 209.1, 34, -14.64], [759.8, 71.6, 33.7, -14.24], [868.2, 328.8, 37.4, -23.86],
  [388.5, 269.1, 32.8, -16.05], [185.8, 69.9, 35.3, -25.3], [510, 260.7, 31.9, 11.07],
  [450.2, 69.9, 36.7, -24.32], [368.2, 179.2, 38.5, 19.09], [98.2, 30, 37.1, -11.07],
  [268, 45.4, 38.7, 15.57], [527.6, 16.5, 31.5, 16.05], [681.8, 51.6, 41.9, -18.32],
  [515.3, 155.7, 38.3, -22.6], [591, 65.5, 35.8, 23.39], [746.1, 147.8, 37.6, 23.86],
  [227.5, 265.4, 33.5, -12.74], [384, 49.1, 30.3, 13.24], [697.7, 317.8, 38, 22.6],
  [580.5, 295.4, 41.7, -20.11], [825.4, 60.4, 32.6, 22.15], [194.7, 144.6, 36, 17.18],
  [609.4, 158, 36.9, -19.09]
];

/* Рендер паттерна обложки. Слой .cover-pattern масштабируется как background-size: cover,
   поэтому раскладка одинакова в героях профиля/клуба, карточках каталога и превью. */
function renderCoverPatternHtml(src) {
  if (!src) return '';
  const pct = (v, base) => +(v / base * 100).toFixed(3);
  const icons = COVER_ICON_LAYOUT.map(([cx, cy, frame, rot]) =>
    `<img src="${src}" alt="" style="left:${pct(cx, COVER_PATTERN_W)}%;top:${pct(cy, COVER_PATTERN_H)}%;width:${pct(frame * COVER_PATTERN_GLYPH, COVER_PATTERN_W)}%;transform:translate(-50%,-50%) rotate(${rot}deg)" />`
  ).join('');
  return `<div class="cover-pattern">${icons}</div>`;
}

/* Совместимость со старыми вызовами: count больше не влияет — раскладка фиксированная. */
function renderScatteredIconsHtml(src) {
  return renderCoverPatternHtml(src);
}

function getClubCover(club) {
  return {
    fill: club?.coverFill || '#233F69',
    tone: club?.coverTone || 'dark',
    icon: club?.coverIcon || club?.iconSvg || ''
  };
}

function renderClubCoverHtml(club, iconCount = 10) {
  const cover = getClubCover(club);
  return `
    <div class="club-cover-fill" style="background:${cover.fill}"></div>
    <div class="club-cover-icons is-${cover.tone}">${renderScatteredIconsHtml(cover.icon, iconCount)}</div>
    <div class="cover-blur" aria-hidden="true"></div>
  `;
}
