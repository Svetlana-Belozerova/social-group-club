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
