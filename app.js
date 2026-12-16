const NAV_ITEMS = [
  ['Новости', '/assets/nav-news.svg', false],
  ['Обзоры', '/assets/nav-review.svg', false],
  ['Блоги', '/assets/nav-blog.svg', false],
  ['Поток', '/assets/nav-flow.svg', false],
  ['Вопрос-ответ', '/assets/nav-qa.svg', false],
  ['База знаний', '/assets/nav-kb.svg', false],
  ['Комьюнити', '/assets/nav-community.svg', true],
  ['Закладки', '/assets/nav-bookmark.svg', false],
  ['Калькулятор БП', '/assets/nav-calc.svg', false]
];

const CATEGORIES = ['Все', 'Игры и настолки', 'Железо и ПК', 'Хобби', 'Научпоп', 'Кулинария'];

const CLUBS = [
  {
    id: 'chip',
    title: 'Обзоры техники',
    category: 'Железо и ПК',
    bgSvg: '/assets/c-chip-bg.svg',
    iconSvg: '/assets/c-chip-icon.svg',
    coverImg: '/assets/post-intel.png',
    ringColor: '#51BCB6',
    access: 'open',
    accessLabel: 'Открытое',
    members: 24800,
    membersLabel: '24 800',
    online: 312,
    postsCount: '3 410',
    rankLabel: 'Топ-1 раздела',
    joined: true,
    createdOrder: 6,
    bio: 'Крупнейшее сообщество DNS Клуба о процессорах, видеокартах, ноутбуках и сборках ПК. Публикуем реальные тесты, обзоры новинок и помогаем с подбором комплектующих.',
    curators: [
      { name: 'Isaac Clarke', role: 'Админ', avatar: '/assets/avatar-overlay.png', ring: '#51BCB6' },
      { name: 'Максим Ветров', role: 'Модератор', avatar: '/assets/header-avatar.png', ring: '#FC8507' },
      { name: 'Алина Громова', role: 'Модератор', avatar: '/assets/avatar.png', ring: '#9C72FF' }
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
        image: '/assets/post-intel.png',
        author: 'Isaac Clarke',
        tag: 'Новости',
        votes: 48,
        comments: 107,
        reactions: 121,
        userVote: 0,
        pinned: true,
        type: 'feed'
      },
      {
        id: 'inwin',
        title: 'В DNS появились новые ПК-корпуса InWin DLITE, PRISM, COVALENT и W50',
        excerpt: 'Подробный разбор продуваемости, совместимости с длинными видеокартами и качества металла.',
        image: '/assets/post-inwin.png',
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
        image: '/assets/post-asrock.png',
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
        image: '/assets/post-portal.png',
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
        image: '/assets/post-nex.png',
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
    bgSvg: '/assets/c-wh-bg.svg',
    iconSvg: '/assets/c-wh-icon.svg',
    coverImg: '/assets/cover.png',
    ringColor: '#9C72FF',
    access: 'open',
    accessLabel: 'Открытое',
    members: 18400,
    membersLabel: '18 400',
    online: 240,
    postsCount: '1 420',
    rankLabel: 'Топ-2 раздела',
    joined: true,
    createdOrder: 5,
    bio: 'Лор, покрас миниатюр, обзоры книг Black Library, турнирные ростеры и обсуждение видеоигр по вселенной Warhammer 40 000.',
    curators: [
      { name: 'Isaac Clarke', role: 'Админ', avatar: '/assets/avatar-overlay.png', ring: '#9C72FF' },
      { name: 'Сергей Волков', role: 'Модератор', avatar: '/assets/header-avatar.png', ring: '#51BCB6' }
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
        image: '/assets/post-witch.png',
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
    bgSvg: '/assets/c-cat-bg.svg',
    iconSvg: '/assets/c-cat-icon.svg',
    coverImg: '/assets/post-witch.png',
    ringColor: '#FC8507',
    access: 'open',
    accessLabel: 'Открытое',
    members: 31200,
    membersLabel: '31 200',
    online: 418,
    postsCount: '5 890',
    rankLabel: 'Хит Клуба',
    joined: true,
    createdOrder: 1,
    bio: 'Тёплое ламповое сообщество DNS Клуба: делимся фотографиями своих питомцев, обсуждаем уход, корма и забавные истории каждый четверг и не только.',
    curators: [
      { name: 'Дарья Ким', role: 'Админ', avatar: '/assets/avatar.png', ring: '#FC8507' }
    ],
    rules: [
      { title: '1. Только свои фото или указание источника', body: 'Публикуйте истории про своих питомцев.' }
    ],
    posts: [
      {
        id: 'c1',
        title: 'Почему коты так любят тёплые верхние крышки системных блоков и как защитить ПК от шерсти',
        excerpt: 'Подборка пылевых фильтров и рабочих лайфхаков от участников сообщества.',
        image: '/assets/post-inwin.png',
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
    bgSvg: '/assets/c-dice-bg.svg',
    iconSvg: '/assets/c-dice-icon.svg',
    coverImg: '/assets/post-nex.png',
    ringColor: '#449AFF',
    access: 'open',
    accessLabel: 'Открытое',
    members: 15900,
    membersLabel: '15 900',
    online: 185,
    postsCount: '2 110',
    rankLabel: 'Топ-4 раздела',
    joined: false,
    createdOrder: 3,
    bio: 'Обзоры видеоигр, настольных игр, поиск пати на вечер и обсуждение инди-релизов.',
    curators: [
      { name: 'Isaac Clarke', role: 'Админ', avatar: '/assets/avatar-overlay.png', ring: '#449AFF' }
    ],
    rules: [
      { title: '1. Без спойлеров к сюжетам новинок', body: 'Помечайте сюжетные разборы тегом.' }
    ],
    posts: [
      {
        id: 'd1',
        title: 'Вернусь к обсуждению фильмов/мультфильмов и игровых экранизаций',
        excerpt: 'Сходил сегодня на «Ведьмин лес», легкое приятное фэнтези, хоть и 18+. Делюсь впечатлениями без спойлеров.',
        image: '/assets/post-witch.png',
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
    bgSvg: '/assets/c-pot-bg.svg',
    iconSvg: '/assets/c-pot-icon.svg',
    coverImg: '/assets/cover.png',
    ringColor: '#3DBE8C',
    access: 'open',
    accessLabel: 'Открытое',
    members: 9400,
    membersLabel: '9 400',
    online: 76,
    postsCount: '740',
    rankLabel: 'Активный рост',
    joined: false,
    createdOrder: 4,
    bio: 'Проверенные рецепты, обзоры кухонной техники (мультиварки, грили, кофемашины) и кулинарные эксперименты.',
    curators: [
      { name: 'Ольга Белова', role: 'Админ', avatar: '/assets/avatar.png', ring: '#3DBE8C' }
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
    bgSvg: '/assets/c-atom-bg.svg',
    iconSvg: '/assets/c-atom-icon.svg',
    coverImg: '/assets/post-portal.png',
    ringColor: '#E85D4C',
    access: 'private',
    accessLabel: 'Закрытое',
    members: 12300,
    membersLabel: '12 300',
    online: 142,
    postsCount: '1 050',
    rankLabel: 'Выбор редакции',
    joined: false,
    createdOrder: 2,
    bio: 'Космос, физика, биология, нейротехнологии и разборы научных открытий понятным языком.',
    curators: [
      { name: 'Илья Новиков', role: 'Админ', avatar: '/assets/header-avatar.png', ring: '#E85D4C' }
    ],
    rules: [
      { title: '1. Ссылки на первоисточники', body: 'Добавляйте ссылку на статью или исследование.' }
    ],
    posts: [],
    events: []
  }
];

const state = {
  view: 'catalog',
  activeClubId: 'chip',
  category: 'Все',
  access: 'all',
  sort: 'popular',
  catalogLayout: 'grid',
  search: '',
  clubTab: 'feed',
  clubTag: 'Все',
  clubSort: 'popular'
};

const el = {
  appRoot: document.getElementById('appRoot'),
  sideNav: document.getElementById('sideNav'),
  navScrim: document.getElementById('navScrim'),
  navList: document.getElementById('navList'),
  viewCatalog: document.getElementById('viewCatalog'),
  viewCommunity: document.getElementById('viewCommunity'),
  categoryTabs: document.getElementById('categoryTabs'),
  accessTags: document.getElementById('accessTags'),
  clubsGrid: document.getElementById('clubsGrid'),
  catalogEmpty: document.getElementById('catalogEmpty'),
  catalogSearchInput: document.getElementById('catalogSearchInput'),
  catalogSortBtn: document.getElementById('catalogSortBtn'),
  catalogSortMenu: document.getElementById('catalogSortMenu'),
  catalogSortLabel: document.getElementById('catalogSortLabel'),
  modalBackdrop: document.getElementById('modalBackdrop'),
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
  state.view = view;
  if (clubId) state.activeClubId = clubId;

  el.viewCatalog.classList.toggle('is-active', view === 'catalog');
  el.viewCommunity.classList.toggle('is-active', view === 'community');

  document.querySelectorAll('.view-switch button').forEach(b => {
    b.classList.toggle('active', b.dataset.viewTarget === view);
  });

  if (view === 'catalog') {
    renderCatalog();
  } else {
    renderCommunityPage();
  }
  closeMobileMenu();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeMobileMenu() {
  el.appRoot.classList.remove('menu-open');
  el.sideNav.classList.remove('open');
  el.navScrim.hidden = true;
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
  el.clubsGrid.classList.toggle('is-list', state.catalogLayout === 'list');

  if (state.catalogLayout === 'list') {
    el.clubsGrid.innerHTML = list.map(club => `
      <article class="club-row-card" data-open-club="${club.id}">
        <div class="club-row-avatar">
          ${club.customAvatar
            ? `<img class="club-custom-avatar" src="${club.customAvatar}" alt="${club.title}" />`
            : `<img class="bg" src="${club.bgSvg}" alt="" /><img class="fg" src="${club.iconSvg}" alt="" />`}
        </div>
        <div class="club-row-info">
          <div class="club-row-head">
            <h3 class="club-card-title">${club.title}</h3>
            <span class="club-row-cat">${club.category}</span>
          </div>
          <p class="club-card-desc" style="-webkit-line-clamp: 1;">${club.bio}</p>
        </div>
        <div class="club-row-meta">
          <span>${formatCompact(club.members)} участников</span>
          <span>${formatCompact(club.postsCount)} публикаций</span>
          <button type="button" class="club-join-mini${club.joined ? ' is-joined' : ''}" data-join-club="${club.id}">
            ${club.joined ? 'Отписаться' : 'Подписаться'}
          </button>
        </div>
      </article>
    `).join('');
    return;
  }

  el.clubsGrid.innerHTML = list.map(club => `
    <article class="club-card" data-open-club="${club.id}">
      <div class="club-card-cover">
        <img class="bg-photo" src="${club.coverImg}" alt="" />
        <span class="club-badge">${club.category}</span>
      </div>
      <div class="club-card-body">
        <div class="club-card-top">
          <div class="comm-avatar-lg">
            ${club.customAvatar
              ? `<img class="club-custom-avatar" src="${club.customAvatar}" alt="${club.title}" />`
              : `<img class="bg" src="${club.bgSvg}" alt="" /><img class="fg" src="${club.iconSvg}" alt="" />`}
          </div>
          <button type="button" class="club-join-mini${club.joined ? ' is-joined' : ''}" data-join-club="${club.id}">
            ${club.joined ? 'Отписаться' : 'Подписаться'}
          </button>
        </div>
        <h3 class="club-card-title">${club.title}</h3>
        <p class="club-card-desc">${club.bio}</p>
        <div class="club-card-stats">
          <span>${formatCompact(club.members)} участников</span>
          <span>${formatCompact(club.postsCount)} публикаций</span>
        </div>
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
          <button type="button" class="pin-btn on" data-pin-post="${p.id}" title="Открепить">📌</button>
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
          <img src="/assets/chevron-up.svg" alt="" width="20" height="20" />
        </button>
        <span>${formatCompact(p.votes)}</span>
        <button type="button" class="${p.userVote === -1 ? 'on-down' : ''}" data-vote="${p.id}:-1" aria-label="Минус">
          <img src="/assets/chevron-down.svg" alt="" width="20" height="20" />
        </button>
      </div>
      <button type="button" class="react" aria-label="Комментарии">
        <img src="/assets/chat.svg" alt="" width="20" height="20" />
        <span>${formatCompact(p.comments)}</span>
      </button>
      ${p.reactions != null
        ? `<button type="button" class="react" aria-label="Реакции"><img src="/assets/emoji.png" alt="" width="20" height="20" /><span>${formatCompact(p.reactions)}</span></button>`
        : `<button type="button" class="react icon-only" aria-label="Реакции"><img src="/assets/smile.svg" alt="" width="20" height="20" /></button>`}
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
function openCreateModal(mode) {
  el.modalBackdrop.hidden = false;
  if (mode === 'club') {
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
        bgSvg: '/assets/c-chip-bg.svg',
        iconSvg: '/assets/c-chip-icon.svg',
        customAvatar: draftAvatarUrl || null,
        coverImg: draftCoverUrl || '/assets/cover.png',
        ringColor: '#FC8507',
        members: 1,
        membersLabel: '1',
        postsCount: '0',
        rankLabel: 'Новое',
        joined: true,
        createdOrder: 99,
        bio: fd.get('bio').toString().trim(),
        curators: [{ name: 'Вы', role: 'Основатель', avatar: '/assets/header-avatar.png', ring: '#FC8507' }],
        rules: [{ title: '1. Уважительное общение', body: 'Базовое правило сообщества.' }],
        posts: [],
        events: []
      });
      el.modalBackdrop.hidden = true;
      renderCategoryTabs();
      setView('community', id);
      showToast(`Сообщество «${title}» создано`);
    };
  } else {
    const club = getActiveClub();
    el.modalTitle.textContent = 'Новая публикация';
    el.modalSubtitle.textContent = `В сообщество «${club.title}»`;
    el.modalBody.innerHTML = `
      <form id="createPostForm">
        <div class="field">
          <label>Заголовок</label>
          <input required name="title" placeholder="Тема поста или вопроса..." />
        </div>
        <div class="field">
          <label>Текст</label>
          <textarea required name="excerpt" rows="3" placeholder="Расскажите подробнее..."></textarea>
        </div>
        <button type="submit" class="primary-btn" style="width:100%;justify-content:center;">Опубликовать</button>
      </form>
    `;
    document.getElementById('createPostForm').onsubmit = e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      club.posts.unshift({
        id: 'p-' + Date.now(),
        title: fd.get('title').toString().trim(),
        excerpt: fd.get('excerpt').toString().trim(),
        image: club.coverImg,
        author: 'Isaac Clarke',
        tag: 'Обсуждения',
        votes: 1,
        comments: 0,
        reactions: null,
        userVote: 1,
        pinned: false,
        type: 'feed'
      });
      el.modalBackdrop.hidden = true;
      renderCommunityPage();
      showToast('Пост опубликован');
    };
  }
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

  const layoutBtn = e.target.closest('[data-layout]');
  if (layoutBtn) {
    state.catalogLayout = layoutBtn.dataset.layout;
    document.querySelectorAll('[data-layout]').forEach(b => b.classList.toggle('active', b === layoutBtn));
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

document.getElementById('openCreateClubBtn').addEventListener('click', () => openCreateModal('club'));
document.getElementById('headerWriteBtn').addEventListener('click', () => openCreateModal('post'));
document.getElementById('clubAskBtn').addEventListener('click', () => openCreateModal('post'));
document.getElementById('closeModalBtn').addEventListener('click', () => { el.modalBackdrop.hidden = true; });
el.modalBackdrop.addEventListener('click', e => { if (e.target === el.modalBackdrop) el.modalBackdrop.hidden = true; });

document.getElementById('collapseNavBtn').addEventListener('click', () => {
  el.sideNav.classList.toggle('collapsed');
});

document.getElementById('menuBtn').addEventListener('click', () => {
  const open = !el.sideNav.classList.contains('open');
  el.appRoot.classList.toggle('menu-open', open);
  el.sideNav.classList.toggle('open', open);
  el.navScrim.hidden = !open;
});
document.getElementById('closeNavBtn').addEventListener('click', closeMobileMenu);
el.navScrim.addEventListener('click', closeMobileMenu);

/* ==================== INIT ==================== */
renderSidebarNav();
renderCategoryTabs();
renderCatalog();
