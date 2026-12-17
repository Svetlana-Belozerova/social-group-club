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
  { id: 'review', label: 'Обзор', tag: 'Обзоры', hint: 'Тесты, сравнения и разбор устройств' },
  { id: 'news', label: 'Новость', tag: 'Новости', hint: 'Анонсы, релизы и свежие события' },
  { id: 'blog', label: 'Блог', tag: 'Блоги', hint: 'Личный опыт, гайд или история' },
  { id: 'short', label: 'Небольшой пост', tag: 'Пост', hint: 'Быстрая заметка, вопрос или мысль' }
];

let postEditorInstance = null;
let pickerOutsideHandler = null;

function closeModal() {
  if (postEditorInstance && typeof postEditorInstance.destroy === 'function') {
    try { postEditorInstance.destroy(); } catch {}
  }
  postEditorInstance = null;
  if (pickerOutsideHandler) {
    document.removeEventListener('click', pickerOutsideHandler);
    pickerOutsideHandler = null;
  }
  el.modalBackdrop.hidden = true;
  el.modalBackdrop.classList.remove('is-fullscreen-backdrop');
  el.modalDialog.className = 'modal narrow';
  el.modalDefaultHead.hidden = false;
  el.modalBody.innerHTML = '';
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
      : 'review';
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

      <div class="editor-footer">
        <div class="editor-footer-inner">
          <div class="editor-footer-left">
            <span class="editor-autosave" id="editorAutosaveLabel">${savedDraft ? 'Черновик восстановлен' : ''}</span>
          </div>

          <div class="editor-footer-right">
            <label class="editor-tool-btn" id="editorCoverBtn" title="Обложка публикации" aria-label="Обложка публикации">
              <input type="file" accept="image/*" id="postCoverInput" />
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2.5"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
              <span class="editor-dot" id="editorCoverDot" hidden></span>
            </label>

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
      coverInput.value = '';
      coverPreview.hidden = true;
      document.getElementById('editorCoverDot').hidden = true;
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

    coverInput.addEventListener('change', e => {
      const file = e.target.files?.[0];
      if (!file) return;
      draftCoverUrl = URL.createObjectURL(file);
      coverImg.src = draftCoverUrl;
      coverPreview.hidden = false;
      document.getElementById('editorCoverDot').hidden = false;
    });
    document.getElementById('editorCoverRemoveBtn').addEventListener('click', () => {
      draftCoverUrl = '';
      coverImg.src = '';
      coverInput.value = '';
      coverPreview.hidden = true;
      document.getElementById('editorCoverDot').hidden = true;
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
        showToast('Публикация отправлена в общую ленту');
      }
    });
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
document.getElementById('closeModalBtn').addEventListener('click', closeModal);
el.modalBackdrop.addEventListener('click', e => { if (e.target === el.modalBackdrop) closeModal(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !el.modalBackdrop.hidden) {
    closeModal();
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
});
document.getElementById('closeNavBtn').addEventListener('click', closeMobileMenu);
el.navScrim.addEventListener('click', closeMobileMenu);

/* ==================== INIT ==================== */
renderSidebarNav();
renderCategoryTabs();
renderCatalog();
