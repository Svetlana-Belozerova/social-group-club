/* ==================== CATALOG ==================== */
function renderCategoryTabs() {
  const mainHtml = CATEGORIES.map(cat => {
    const count = cat === 'Все'
      ? CLUBS.length
      : CLUBS.filter(c => (c.categories ? c.categories.includes(cat) : c.category === cat)).length;
    return `
      <button type="button" class="tag${state.category === cat ? ' active' : ''}" data-cat="${cat}">
        ${cat}<span class="tab-count">${count}</span>
      </button>
    `;
  }).join('');

  const isExtraActive = typeof EXTRA_CATEGORIES !== 'undefined' && EXTRA_CATEGORIES.includes(state.category);
  const extraHtml = typeof EXTRA_CATEGORIES !== 'undefined' && EXTRA_CATEGORIES.length ? `
    <div class="cat-more-wrap">
      <button type="button" class="tag cat-more-btn${isExtraActive ? ' active' : ''}" id="catMoreBtn" aria-haspopup="true" aria-expanded="false">
        <span>${isExtraActive ? state.category : 'Ещё'}</span>
        <img src="assets/sort-chevron.svg" alt="" width="14" height="14" />
      </button>
      <div class="sort-menu sort-menu--left cat-more-menu" id="catMoreMenu" hidden>
        ${EXTRA_CATEGORIES.map(cat => {
          const count = CLUBS.filter(c => (c.categories ? c.categories.includes(cat) : c.category === cat)).length;
          return `<button type="button" class="${state.category === cat ? 'active' : ''}" data-cat="${cat}">${cat}<span class="tab-count">${count}</span></button>`;
        }).join('')}
      </div>
    </div>
  ` : '';

  el.categoryTabs.innerHTML = mainHtml + extraHtml;
}

function renderCatalog() {
  const q = state.search.trim().toLowerCase();
  let list = CLUBS.filter(c => {
    if (state.category !== 'Все' && !(c.categories ? c.categories.includes(state.category) : c.category === state.category)) return false;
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
        ${renderClubCoverHtml(club, 8)}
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
        <button type="button" class="club-card-join${club.joined ? ' is-joined' : ''}" data-join-club="${club.id}" aria-label="${club.joined ? 'Отписаться' : 'Подписаться'}" title="${club.joined ? 'Отписаться' : 'Подписаться'}">
          <img src="${club.joined ? 'assets/check.svg' : 'assets/plus.svg'}" alt="" width="16" height="16" />
        </button>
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
      </div>
    </article>
  `).join('');

  el.clubsListGrid.innerHTML = otherList.map(club => `
    <article class="club-row-card" data-open-club="${club.id}">
      <div class="club-row-head">
        <div class="club-row-top">
          <div class="club-row-avatar">
            ${club.customAvatar
              ? `<img class="club-custom-avatar" src="${club.customAvatar}" alt="${club.title}" />`
              : `<img class="bg" src="${club.bgSvg}" alt="" /><img class="fg" src="${club.iconSvg}" alt="" />`}
          </div>
          <div class="club-row-info">
            <h3 class="club-row-title">${club.title}</h3>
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
          </div>
        </div>
        <button type="button" class="club-card-join club-row-join${club.joined ? ' is-joined' : ''}" data-join-club="${club.id}" aria-label="${club.joined ? 'Отписаться' : 'Подписаться'}" title="${club.joined ? 'Отписаться' : 'Подписаться'}">
          <img src="${club.joined ? 'assets/check.svg' : 'assets/plus.svg'}" alt="" width="16" height="16" />
        </button>
      </div>
      <div class="club-row-desc-box">
        <p class="club-row-desc">${club.bio}</p>
      </div>
    </article>
  `).join('');
}

/* ==================== COMMUNITY PAGE ==================== */
const CLUB_AUTHOR_FACES = [
  { name: 'Isaac Clarke', avatar: 'assets/avatar-overlay.png', ring: '#51BCB6' },
  { name: 'Splash Attack', avatar: 'assets/avatars/splash-attack.jpg', ring: '#E85D4C' },
  { name: 'Just Krc', avatar: 'assets/avatars/just-krc.jpg', ring: '#64748B' },
  { name: 'bcarmack', avatar: 'assets/avatars/spock.jpg', ring: '#3DBE8C' },
  { name: 'Dmitrox', avatar: 'assets/avatars/dmitrox.jpg', ring: '#FC8507' },
  { name: 'Calik', avatar: 'assets/avatars/calik.jpg', ring: '#449AFF' },
  { name: 'fera2k', avatar: 'assets/avatars/house.jpg', ring: '#65A30D' },
  { name: 'candlekeep', avatar: 'assets/avatars/raccoon.png', ring: '#9C72FF' },
  { name: 'Alex_Esh', avatar: 'assets/avatars/ggid.jpg', ring: '#0284C7' },
  { name: 'geramorales', avatar: 'assets/avatars/geramorales.jpg', ring: '#334155' },
  { name: 'Carlos Oliveira', avatar: 'assets/avatars/blue-glow.jpg', ring: '#DC2626' },
  { name: 'ТехПросто', avatar: 'assets/avatars/techprosto.jpg', ring: '#0EA5E9' },
  { name: 'GPlus', avatar: 'assets/avatars/g-plus.jpg', ring: '#14B8A6' },
  { name: 'Пришелец-4821', avatar: 'assets/avatars/alien.png', ring: '#FC8507' },
  { name: 'Пришелец-9012', avatar: 'assets/avatars/alien.png', ring: '#94A3B8' }
];

function parseClubCount(value) {
  if (typeof value === 'number') return value;
  return Number(String(value || '0').replace(/\s+/g, '')) || 0;
}

function hashClubSeed(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  return hash;
}

function pluralClubRu(n, one, few, many) {
  const abs = Math.abs(n) % 100;
  const last = abs % 10;
  if (abs > 10 && abs < 20) return many;
  if (last === 1) return one;
  if (last >= 2 && last <= 4) return few;
  return many;
}

function getClubTopAuthors(club, limit = 3) {
  const byName = new Map();
  const ensure = (name, avatar, ring) => {
    if (!byName.has(name)) {
      byName.set(name, {
        name,
        avatar: avatar || 'assets/header-avatar.png',
        ring: ring || club.ringColor || '#FC8507',
        posts: 0,
        votes: 0
      });
    }
    return byName.get(name);
  };

  (club.curators || []).forEach(cur => ensure(cur.name, cur.avatar, cur.ring));
  (club.posts || []).forEach(post => {
    const row = ensure(post.author);
    row.posts += 1;
    row.votes += Number(post.votes) || 0;
  });

  CLUB_AUTHOR_FACES
    .filter(face => !byName.has(face.name))
    .sort((a, b) => hashClubSeed(`${club.id}:${a.name}`) - hashClubSeed(`${club.id}:${b.name}`))
    .forEach(face => {
      if (byName.size >= limit) return;
      ensure(face.name, face.avatar, face.ring);
    });

  const clubPosts = Math.max(parseClubCount(club.postsCount), (club.posts || []).length, 1);
  const authors = [...byName.values()].map(author => {
    const curatorIndex = (club.curators || []).findIndex(cur => cur.name === author.name);
    const roleBoost = curatorIndex === 0 ? 1.42 : curatorIndex > 0 ? 1.18 : 1;
    const activity = 48 + (hashClubSeed(`${club.id}:${author.name}`) % 46);
    const communityPosts = Math.max(
      author.posts,
      Math.round(clubPosts * 0.038 * roleBoost * (activity / 72))
    );
    const communityViews = communityPosts * (820 + (activity % 17) * 40) + author.votes * 35;
    return {
      ...author,
      communityPosts,
      communityViews,
      score: communityPosts * 10 + Math.round(communityViews / 80)
    };
  });

  authors.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, 'ru'));
  const top = authors.slice(0, Math.min(limit, authors.length));
  const total = top.reduce((sum, author) => sum + author.score, 0) || 1;
  let allocated = 0;
  top.forEach((author, index) => {
    if (index === top.length - 1) {
      author.share = Math.max(1, 100 - allocated);
    } else {
      author.share = Math.max(1, Math.round((author.score / total) * 100));
      allocated += author.share;
    }
  });
  return top;
}

function formatClubMetric(n, one, few, many) {
  const label = n >= 1000 ? many : pluralClubRu(n, one, few, many);
  return `${formatCompact(n)} ${label}`;
}

function getClubCreator(club) {
  if (club.creator) return club.creator;
  const founder = (club.curators || []).find(cur => cur.role === 'Основатель' || cur.role === 'Создатель');
  return founder || (club.curators || [])[0] || null;
}

function getClubStaffMembers(club) {
  const creator = getClubCreator(club);
  const staff = [];
  if (creator) {
    const creatorCurator = (club.curators || []).find(cur => cur.name === creator.name);
    const extraRole = creatorCurator && creatorCurator.role !== 'Основатель' && creatorCurator.role !== 'Создатель'
      ? creatorCurator.role
      : '';
    staff.push({
      ...creator,
      role: extraRole ? `Создатель · ${extraRole}` : 'Создатель'
    });
  }
  (club.curators || []).forEach(cur => {
    if (creator && cur.name === creator.name) return;
    if (cur.role === 'Основатель' || cur.role === 'Создатель') return;
    staff.push(cur);
  });
  return staff;
}

function renderClubStaffCardHtml(member) {
  return `
    <div class="panel top-author-member-card">
      <div class="curator-row">
        <span class="mini-ring" style="background:${member.ring}">
          <img class="mini-avatar" src="${member.avatar}" alt="${member.name}" width="32" height="32" />
        </span>
        <div>
          <div class="curator-name">${member.name}</div>
          <div class="curator-role">${member.role}</div>
        </div>
      </div>
    </div>
  `;
}

function renderTopAuthorRowHtml(author, rank) {
  return `
    <div class="top-author-row">
      <span class="top-author-avatar-wrap">
        <span class="mini-ring" style="background:${author.ring}">
          <img class="mini-avatar" src="${author.avatar}" alt="${author.name}" width="32" height="32" />
        </span>
        <span class="top-author-rank${rank === 1 ? ' is-lead' : ''}">${rank}</span>
      </span>
      <div class="top-author-body">
        <div class="top-author-head">
          <div class="curator-name">${author.name}</div>
          <span class="top-author-share" tabindex="0" aria-label="Доля вклада в активность сообщества: ${author.share}%">
            ${author.share}%
            <span class="top-author-share-tip" role="tooltip">Доля вклада в общую активность сообщества (публикации и просмотры)</span>
          </span>
        </div>
        <div class="top-author-meta">
          <span class="top-author-stat" title="Постов"><img src="assets/blog.svg" alt="" width="13" height="13" /><span>${formatCompact(author.communityPosts)}</span></span>
          <span class="top-author-stat" title="Просмотров"><img src="assets/eye-visible.svg" alt="" width="13" height="13" /><span>${formatCompact(author.communityViews)}</span></span>
        </div>
        <div class="top-author-track" aria-hidden="true"><span style="width:${author.share}%"></span></div>
      </div>
    </div>
  `;
}

const CLUB_EVENT_MONTHS = {
  ЯНВ: 0, ФЕВ: 1, МАР: 2, АПР: 3, МАЙ: 4, ИЮН: 5,
  ИЮЛ: 6, АВГ: 7, СЕН: 8, ОКТ: 9, НОЯ: 10, ДЕК: 11
};
const CLUB_EVENT_MONTH_LABELS = ['ЯНВ', 'ФЕВ', 'МАР', 'АПР', 'МАЙ', 'ИЮН', 'ИЮЛ', 'АВГ', 'СЕН', 'ОКТ', 'НОЯ', 'ДЕК'];

function getClubEventDate(ev, year = 2026) {
  const month = CLUB_EVENT_MONTHS[ev.month];
  const day = Number(ev.day);
  if (month == null || !Number.isFinite(day)) return null;
  return new Date(year, month, day);
}

function ensureClubPinnedPoll(club) {
  if (club.pinnedPoll && Array.isArray(club.pinnedPoll.options) && club.pinnedPoll.options.length) {
    return club.pinnedPoll;
  }
  club.pinnedPoll = {
    question: `Какая тема в сообществе «${club.title}» вам интереснее всего?`,
    options: [
      { id: 'reviews', label: 'Подробные обзоры и тесты', votes: 42 },
      { id: 'guides', label: 'Гайды и советы для новичков', votes: 35 },
      { id: 'news', label: 'Свежие новости и обсуждения', votes: 28 }
    ],
    votedId: null
  };
  return club.pinnedPoll;
}

function renderClubPinnedPoll(club) {
  const container = document.getElementById('clubPinnedPoll');
  if (!container) return;
  const poll = ensureClubPinnedPoll(club);
  const totalVotes = poll.options.reduce((sum, opt) => sum + (opt.votes || 0), 0);
  const hasVoted = Boolean(poll.votedId);

  container.innerHTML = `
    <div class="club-poll-question">${poll.question}</div>
    <div class="club-poll-options">
      ${poll.options.map(opt => {
        const pct = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
        const isSelected = poll.votedId === opt.id;
        return `
          <button type="button" class="club-poll-opt${isSelected ? ' is-selected' : ''}${hasVoted ? ' is-voted' : ''}" data-club-poll-opt="${opt.id}">
            <span class="club-poll-bar" style="width:${hasVoted ? pct : 0}%"></span>
            <span class="club-poll-opt-text">${opt.label}</span>
            ${hasVoted ? `<span class="club-poll-pct">${pct}%</span>` : ''}
          </button>
        `;
      }).join('')}
    </div>
    <div class="club-poll-total">Проголосовало: ${formatCompact(totalVotes)}</div>
  `;
}
function ensureClubEvents(club) {
  if (Array.isArray(club.events) && club.events.length) return club.events;
  const seed = hashClubSeed(club.id || club.title || 'club');
  const first = new Date(2026, 11, 26 + (seed % 3));
  const second = new Date(2026, 11, 30 + (seed % 4));
  club.events = [
    {
      day: String(first.getDate()),
      month: CLUB_EVENT_MONTH_LABELS[first.getMonth()],
      title: `Встреча сообщества «${club.title}»`,
      meta: 'Онлайн · 19:00 МСК',
      going: false
    },
    {
      day: String(second.getDate()),
      month: CLUB_EVENT_MONTH_LABELS[second.getMonth()],
      title: `Разбор вопросов участников «${club.title}»`,
      meta: 'Онлайн · 18:30 МСК',
      going: false
    }
  ];
  return club.events;
}

function getClubUpcomingEvents(club, limit = 3) {
  const today = new Date(2026, 11, 24);
  today.setHours(0, 0, 0, 0);
  return ensureClubEvents(club)
    .map((ev, index) => ({ ev, index, date: getClubEventDate(ev) }))
    .filter(item => !item.date || item.date >= today)
    .sort((a, b) => (a.date?.getTime() || 0) - (b.date?.getTime() || 0))
    .slice(0, limit);
}

function renderClubEventRowHtml(ev, index, compact = false) {
  return `
    <div class="${compact ? 'club-event-row' : 'event-row'}">
      <div class="${compact ? 'club-event-date' : 'event-date'}"><strong>${ev.day}</strong><span>${ev.month}</span></div>
      <div class="club-event-body">
        <h3>${ev.title}</h3>
        <div class="club-event-meta">${ev.meta}</div>
      </div>
      <button type="button" class="primary-btn${ev.going ? ' is-joined' : ''}" data-toggle-ev="${index}">
        ${ev.going ? 'Вы идёте' : 'Пойду'}
      </button>
    </div>
  `;
}

function renderCommunityPage() {
  const club = getActiveClub();
  document.getElementById('crumbCategory').textContent = club.category;
  document.getElementById('crumbTitle').textContent = club.title;
  const clubCover = getClubCover(club);
  const clubHeroFill = document.getElementById('clubHeroFill');
  const clubHeroIcons = document.getElementById('clubHeroIcons');
  if (clubHeroFill) clubHeroFill.style.background = clubCover.fill;
  if (clubHeroIcons) {
    clubHeroIcons.className = `hero-cover-icons is-${clubCover.tone}`;
    clubHeroIcons.innerHTML = renderScatteredIconsHtml(clubCover.icon, 28);
  }
  document.getElementById('clubHeroRing').style.background = 'var(--surface)';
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

  const topAuthors = getClubTopAuthors(club);
  document.getElementById('clubTopAuthorsList').innerHTML = topAuthors.length
    ? topAuthors.map((author, index) => renderTopAuthorRowHtml(author, index + 1)).join('')
    : '<div class="empty">Пока нет авторов с вкладом в сообщество.</div>';

  renderClubPinnedPoll(club);

  const pinnedGridEl = document.getElementById('pinnedGrid');
  if (pinnedGridEl) {
    const pinned = club.posts.filter(p => p.pinned);
    pinnedGridEl.innerHTML = pinned.length
      ? pinned.map(p => `
        <article class="card">
          <div class="card-photo">
            <img src="${p.image}" alt="" />
          </div>
          <div class="card-body">
            <h3>${p.title}</h3>
            ${renderActionsHtml(p)}
          </div>
        </article>
      `).join('')
      : '<div class="empty">Свежих публикаций пока нет.</div>';
  }

  renderClubTopicTags(club);
  renderClubAsideWidgets(club);
  updateClubUnansweredBadge(club);

  renderClubFeed(club);
}

function renderClubAsideWidgets(club) {
  const hotEl = document.getElementById('clubHotTopicsList');
  if (hotEl) {
    const hotPosts = [...(club.posts || [])]
      .filter(p => p.title)
      .sort((a, b) => (b.comments || 0) - (a.comments || 0))
      .slice(0, 3);
    hotEl.innerHTML = hotPosts.length
      ? hotPosts.map(p => {
        const canOpen = p.id === 'intel' || p.id === 'a-intel';
        const targetId = p.id === 'intel' ? 'a-intel' : p.id;
        return `
        <div class="club-hot-item"${canOpen ? ` data-open-article="${targetId}"` : ''}>
          <div class="club-hot-title">${p.title}</div>
          <span class="club-hot-comments">
            <img src="assets/chat.svg" alt="" width="14" height="14" />
            <span>${formatCompact(p.comments || 0)}</span>
          </span>
        </div>
      `;
      }).join('')
      : '<div class="club-aside-empty">Пока нет активных обсуждений.</div>';
  }

  const bestEl = document.getElementById('clubBestCommentsList');
  if (bestEl) {
    const bestComments = [
      { author: 'Isaac Clarke', avatar: 'assets/avatar-overlay.png', ring: '#51BCB6', text: 'Главное — не экономить на блоке питания и обязательно проверять реальные тесты VRM перед покупкой платы под мощный процессор.', votes: 24 },
      { author: 'Splash Attack', avatar: 'assets/avatars/splash-attack.jpg', ring: '#FC8507', text: 'После лёгкого андервольтинга температуры под нагрузкой упали на 9 градусов без потери FPS и лишнего шума.', votes: 17 }
    ];
    bestEl.innerHTML = bestComments.map(c => `
      <div class="club-best-comment">
        <p class="club-best-text">${c.text}</p>
        <div class="club-best-head">
          <span class="mini-ring" style="background:${c.ring}">
            <img class="mini-avatar" src="${c.avatar}" alt="${c.author}" width="20" height="20" />
          </span>
          <span class="club-best-author">${c.author}</span>
        </div>
      </div>
    `).join('');
  }

  const newcomersEl = document.getElementById('clubNewcomersList');
  if (newcomersEl) {
    const newcomers = [
      { name: 'Dmitrox', avatar: 'assets/avatars/dmitrox.jpg', ring: '#FC8507', joined: 'сегодня', postTitle: 'Первый опыт сборки на AM5: как я сэкономила 15 000 ₽ без потери FPS' },
      { name: 'Calik', avatar: 'assets/avatars/calik.jpg', ring: '#449AFF', joined: 'сегодня', postTitle: 'Сравнение трёх бюджетных термопаст после полугода работы' },
      { name: 'fera2k', avatar: 'assets/avatars/house.jpg', ring: '#3DBE8C', joined: 'вчера', postTitle: 'Как настроить тихую кривую вентиляторов в корпусе за 10 минут' }
    ];
    newcomersEl.innerHTML = newcomers.map(u => `
      <div class="club-newcomer-item">
        <div class="club-newcomer-row">
          <span class="mini-ring" style="background:${u.ring}">
            <img class="mini-avatar" src="${u.avatar}" alt="${u.name}" width="22" height="22" />
          </span>
          <span class="club-newcomer-name">${u.name}</span>
          <span class="club-newcomer-time">${u.joined}</span>
        </div>
        <div class="club-newcomer-post">${u.postTitle}</div>
      </div>
    `).join('');
  }
}

function renderClubTopicTags(club) {
  const tagsEl = document.getElementById('clubTopicTags');
  if (!tagsEl) return;

  if (state.clubTab === 'answers' || state.clubTab === 'unanswered') {
    const tabQuestions = CLUB_QA_QUESTIONS.filter(q => state.clubTab === 'answers' ? Boolean(q.clubAnswer) : !q.clubAnswer);
    const availableCats = new Set(tabQuestions.map(q => q.category).filter(Boolean));
    const activeCat = state.clubQaCat || 'Все';
    if (activeCat !== 'Все' && !availableCats.has(activeCat)) {
      state.clubQaCat = 'Все';
    }
    const currentCat = state.clubQaCat || 'Все';
    const visibleMainCats = CATEGORIES.filter(cat => cat === 'Все' || availableCats.has(cat));
    const visibleExtraCats = typeof EXTRA_CATEGORIES !== 'undefined'
      ? EXTRA_CATEGORIES.filter(cat => availableCats.has(cat))
      : [];
    const isExtraActive = visibleExtraCats.includes(currentCat);

    const mainHtml = visibleMainCats.map(cat => `
      <button type="button" class="tag${currentCat === cat ? ' active' : ''}" data-club-qa-cat="${cat}">${cat}</button>
    `).join('');
    const extraHtml = visibleExtraCats.length ? `
      <div class="cat-more-wrap club-qa-more-wrap">
        <button type="button" class="tag cat-more-btn${isExtraActive ? ' active' : ''}" id="clubQaMoreBtn" aria-haspopup="true" aria-expanded="false">
          <span>${isExtraActive ? currentCat : 'Ещё'}</span>
          <img src="assets/sort-chevron.svg" alt="" width="14" height="14" />
        </button>
        <div class="sort-menu sort-menu--left cat-more-menu" id="clubQaMoreMenu" hidden>
          ${visibleExtraCats.map(cat => `
            <button type="button" class="${currentCat === cat ? 'active' : ''}" data-club-qa-cat="${cat}">${cat}</button>
          `).join('')}
        </div>
      </div>
    ` : '';
    tagsEl.innerHTML = mainHtml + extraHtml;
    return;
  }

  const topicTags = ['Все', ...new Set(club.posts.map(p => p.tag))];
  tagsEl.innerHTML = topicTags.map(t => `
    <button type="button" class="tag${state.clubTag === t ? ' active' : ''}" data-club-tag="${t}">${t}</button>
  `).join('');
}

function renderActionsHtml(p) {
  return `
    <div class="actions">
      ${renderWidgetReactionPillHtml(p, 'club')}
      <button type="button" class="react" aria-label="Комментарии">
        <img src="assets/chat.svg" alt="" width="20" height="20" />
        <span>${formatCompact(p.comments)}</span>
      </button>
    </div>
  `;
}

function normalizePostTypeLabel(rawType) {
  if (!rawType) return 'Пост';
  const t = String(rawType).toLowerCase();
  if (t.includes('новост') || t === 'news') return 'Новость';
  if (t.includes('обзор') || t === 'review' || t === 'guides') return 'Обзор';
  return 'Пост';
}

function renderKarmaStatusIconHtml(statusTitle) {
  const icons = {
    'Наблюдатель': { color: '#8E939E', inner: '<circle cx="12" cy="12" r="3" fill="#fff"/>' },
    'Участник': { color: '#51BCB6', inner: '<path d="M8.5 12.2l2.3 2.3 4.8-4.8" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' },
    'Энтузиаст': { color: '#449AFF', inner: '<path d="M12.8 6.5L8.2 12.6h3.4l-.8 4.9 4.8-6.1h-3.4l.6-4.9z" fill="#fff"/>' },
    'Автор Клуба': { color: '#9C72FF', inner: '<path d="M12 6.8l1.55 3.15 3.45.5-2.5 2.45.6 3.45L12 14.7l-3.1 1.65.6-3.45-2.5-2.45 3.45-.5L12 6.8z" fill="#fff"/>' },
    'Активист': { color: '#FC8507', inner: '<path d="M12 6.5l4.5 5.5-4.5 5.5L7.5 12 12 6.5z" fill="#fff"/>' },
    'Мастер железа': { color: '#EAB308', inner: '<path d="M7.5 15.5l.8-5.5 2.5 2.2L12 8.2l1.2 4 2.5-2.2.8 5.5h-9z" fill="#fff"/>' }
  };
  const cfg = icons[statusTitle] || icons['Автор Клуба'];
  return `<span class="post-wide-status-icon" style="color:${cfg.color}" title="Рейтинг: ${statusTitle}" aria-label="Рейтинг: ${statusTitle}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/>${cfg.inner}</svg></span>`;
}

function renderFeedPostCardHtml(p, options = {}) {
  const scope = options.scope || 'club';
  const authorName = options.authorName || p.author || 'Участник клуба';
  const isSelfAuthor = typeof authorState !== 'undefined' && authorName === (authorState.name || 'Isaac Clarke');
  const face = !isSelfAuthor && typeof CLUB_AUTHOR_FACES !== 'undefined'
    ? CLUB_AUTHOR_FACES.find(f => f.name === authorName)
    : null;
  const authorAvatar = options.authorAvatar || p.avatar || (isSelfAuthor ? authorState.avatar : face?.avatar) || 'assets/header-avatar.png';
  const authorRing = options.authorRing || (isSelfAuthor ? authorState.ring : face?.ring) || '#FC8507';
  const authorBadgeId = options.authorBadgeId !== undefined
    ? options.authorBadgeId
    : (isSelfAuthor && typeof authorState !== 'undefined' ? authorState.badgeId : null);
  const badgeHtml = authorBadgeId && typeof renderNickBadgeIcon === 'function'
    ? `<span class="post-wide-badge">${renderNickBadgeIcon(authorBadgeId, 'is-xs')}</span>`
    : '';
  const statusTitle = options.authorStatus
    || (isSelfAuthor && typeof getCurrentAuthorStatus === 'function' ? getCurrentAuthorStatus().current.title : 'Автор Клуба');
  const clubObj = options.clubId
    ? CLUBS.find(c => c.id === options.clubId)
    : (p.clubId ? CLUBS.find(c => c.id === p.clubId) : null);
  const clubName = options.clubTitle || clubObj?.title || '';
  const clubId = options.clubId || clubObj?.id || '';
  const clubBadgeHtml = clubObj
    ? `<span class="post-wide-club-avatar" title="${clubName}">
         ${clubObj.customAvatar
           ? `<img class="bg" src="${clubObj.customAvatar}" alt="" />`
           : `<img class="bg" src="${clubObj.bgSvg}" alt="" /><img class="fg" src="${clubObj.iconSvg}" alt="" />`}
       </span>`
    : '';
  const timeLabel = options.timeLabel || p.time || '12 мин';
  const views = p.views != null ? p.views : (37 + ((p.votes || 0) * 19));
  const editPostSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>';
  const ownerActionsHtml = options.showPin
    ? `<div class="post-wide-owner-actions">
         <button type="button" class="post-wide-owner-btn${p.pinned ? ' is-pinned' : ''}" data-author-pin="${p.id}" title="${p.pinned ? 'Открепить' : 'Закрепить'}" aria-label="${p.pinned ? 'Открепить' : 'Закрепить'}">${PIN_ICON_SVG}</button>
         <button type="button" class="post-wide-owner-btn" data-author-edit-post="${p.id}" title="Редактировать пост" aria-label="Редактировать пост">${editPostSvg}</button>
       </div>`
    : '';
  const canOpenArticle = p.id === 'a-intel' || p.id === 'intel';
  const articleTargetId = p.id === 'intel' ? 'a-intel' : p.id;
  const avatarHtml = typeof renderAuthorMiniAvatar === 'function'
    ? renderAuthorMiniAvatar(40, authorRing, authorAvatar)
    : `<img class="post-wide-avatar" src="${authorAvatar}" alt="" width="40" height="40" style="box-shadow:0 0 0 2px ${authorRing}" />`;

  return `
    <article class="post-wide${canOpenArticle ? ' is-clickable' : ''}"${canOpenArticle ? ` data-open-article="${articleTargetId}"` : ''}>
      <div class="post-wide-head">
        <div class="post-wide-avatar-wrap">${avatarHtml}${clubBadgeHtml}</div>
        <div class="post-wide-author-meta">
          <div class="post-wide-author-row">
            <span class="post-wide-author">${authorName}</span>
            ${badgeHtml}
            ${renderKarmaStatusIconHtml(statusTitle)}
          </div>
          <div class="post-wide-sub-row">
            ${clubName ? `<button type="button" class="post-wide-club" data-open-club="${clubId}">${clubName}</button>` : ''}
            <span class="post-wide-time">${timeLabel}</span>
          </div>
        </div>
        ${ownerActionsHtml}
      </div>
      ${!p.videoOnly && (p.title || p.excerpt) ? `
        <div class="post-wide-text">
          ${p.title ? `<h3 class="post-wide-title">${p.title}</h3>` : ''}
          ${p.excerpt ? `<p class="post-wide-excerpt">${p.excerpt}</p>` : ''}
        </div>
      ` : ''}
      ${p.videoOnly ? `
        <div class="post-wide-video" data-video-id="${p.id}" data-video-url="${p.videoUrl || ''}" data-video-poster="${p.videoPoster || p.image || ''}">
          <img src="${p.videoPoster || p.image}" alt="" />
          ${p.videoDuration ? `<span class="post-wide-duration">${p.videoDuration}</span>` : ''}
          <button type="button" class="post-wide-play-btn" data-play-video="${p.id}" aria-label="Воспроизвести видео">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5z"/></svg>
          </button>
        </div>
      ` : (p.image ? `
        <div class="post-wide-image">
          <img src="${p.image}" alt="" />
        </div>
      ` : '')}
      ${Array.isArray(p.moreParagraphs) && p.moreParagraphs.length ? `
        <div class="post-wide-more-body" hidden>
          ${p.moreParagraphs.map(text => `<p>${text}</p>`).join('')}
        </div>
        <button type="button" class="post-wide-more-btn" data-toggle-post-more aria-expanded="false">Показать ещё</button>
      ` : ''}
      <div class="post-wide-actions">
        <div class="actions">
          ${renderWidgetReactionPillHtml(p, scope)}
          <button type="button" class="react" aria-label="Комментарии">
            <img src="assets/chat.svg" alt="" width="20" height="20" />
            <span>${formatCompact(p.comments)}</span>
          </button>
          <button type="button" class="react post-bookmark-btn${p.bookmarked ? ' is-active' : ''}" data-bookmark-post="${p.id}" aria-label="В закладки" title="В закладки">
            <img src="assets/nav-bookmark.svg" alt="" width="20" height="20" />
          </button>
        </div>
        <div class="post-wide-views" title="Просмотры">
          <img src="assets/eye-visible.svg" alt="" width="20" height="20" />
          <span>${formatCompact(views)}</span>
        </div>
      </div>
    </article>
  `;
}

const CLUB_QA_QUESTIONS = [
  {
    id: 'qa-vorkuta',
    title: 'Нормальная ли сборка? (Воркута)',
    body: 'Здравствуйте! Собираю пк за 100к (может быть чуть больше). Хотелось бы спросить. Нормальная ли сборка? Собираю пк впервые. Такая сборка благодаря обзорам и помощи друзьям, но на всякий хочу ещё тут спросить. Прошу нормальных ответов! Всем спасибо кто поможет :)',
    section: 'Сборка компьютера, апгрейд',
    category: 'Железо и ПК',
    time: '8 минут назад',
    answers: 14,
    views: 37,
    image: 'assets/post-inwin.png',
    clubAnswer: null
  },
  {
    id: 'qa-psu',
    title: 'Какой БП на 750–850 Вт лучше взять под RTX 5070 Ti с запасом на апгрейд?',
    body: 'Подбираю блок питания формата ATX 3.1 с нативным кабелем 12V-2x6. Важно, чтобы вентилятор не шумел в простое и были японские конденсаторы. Бюджет до 14 000 ₽.',
    section: 'Блоки питания и корпуса',
    category: 'Железо и ПК',
    time: '18 минут назад',
    answers: 2,
    views: 64,
    image: 'assets/post-intel.png',
    clubAnswer: null
  },
  {
    id: 'qa-ddr5',
    title: 'Стоит ли переплачивать за DDR5-6400 CL32 против 6000 CL30 на AM5?',
    body: 'Процессор Ryzen 7 7700, материнская плата на B650. Насколько заметна разница в играх в 2K и заведётся ли 6400 МГц в режиме 1:1 без ручного подбора таймингов?',
    section: 'Оперативная память',
    category: 'Железо и ПК',
    time: '42 минуты назад',
    answers: 0,
    views: 29,
    image: 'assets/post-asrock.png',
    clubAnswer: null
  },
  {
    id: 'qa-m2',
    title: 'Не определяется второй M.2 NVMe накопитель на плате B650 после установки видеокарты',
    body: 'Первый слот под радиатором работает отлично, а второй диск не виден ни в BIOS, ни в управлении дисками. Может ли он делить линии PCIe с нижним разъёмом?',
    section: 'Накопители SSD',
    category: 'Железо и ПК',
    time: '1 час назад',
    answers: 5,
    views: 112,
    image: '',
    clubAnswer: {
      author: 'Isaac Clarke',
      avatar: 'assets/avatar-overlay.png',
      ring: '#51BCB6',
      status: 'Активист',
      time: '14 минут назад',
      text: 'На большинстве плат B650 второй слот M.2 не отключается видеокартой, но может конфликтовать со вторым слотом PCIe x16 или двумя портами SATA. Проверьте в BIOS, не переключён ли слот в режим SATA, и обновите прошивку — на ранних версиях AGESA бывали сбои инициализации Gen4-накопителей.',
      helpful: 12
    }
  },
  {
    id: 'qa-cooler',
    title: 'Посоветуйте тихий кулер для Ryzen 7 7800X3D в компактный корпус до 155 мм',
    body: 'Собираю систему в mATX-корпусе с ограничением по высоте башни 155 мм. Хочется уложиться до 5 000 ₽ и сохранить комфортные температуры под нагрузкой.',
    section: 'Охлаждение ПК',
    category: 'Железо и ПК',
    time: '2 часа назад',
    answers: 3,
    views: 48,
    image: '',
    clubAnswer: {
      author: 'Splash Attack',
      avatar: 'assets/header-avatar.png',
      ring: '#FC8507',
      status: 'Автор Клуба',
      time: '1 час назад',
      text: 'Для 7800X3D отлично подойдёт компактная двухсекционная башня высотой 148–152 мм на 6 теплотрубках (например, с 120-мм вентиляторами). Обязательно выставьте в BIOS лимит Curve Optimizer -20 — температуры упадут на 8–10 °C, а обороты можно будет зажать до 900–1000 об/мин.',
      helpful: 9
    }
  }
];

function getClubQuestionsByTab(club, tabMode) {
  const selected = state.clubQaCat || 'Все';
  const sections = Array.isArray(club?.categories) && club.categories.length
    ? club.categories
    : [club?.category || 'Железо и ПК'];

  let list = CLUB_QA_QUESTIONS.filter(q => {
    if (tabMode === 'answers') return Boolean(q.clubAnswer);
    if (tabMode === 'unanswered') return !q.clubAnswer;
    return true;
  });

  if (selected !== 'Все') {
    list = list.filter(q => q.category === selected);
  } else {
    const matched = list.filter(q => sections.includes(q.category));
    if (matched.length) list = matched;
  }
  return list;
}

function updateClubUnansweredBadge(club) {
  const badge = document.getElementById('clubUnansweredBadge');
  if (!badge) return;
  const count = getClubQuestionsByTab(club, 'unanswered').length;
  badge.textContent = String(count);
  badge.hidden = count === 0;
}

function renderClubAnswerCardHtml(q) {
  const ans = q.clubAnswer;
  if (!ans) return '';
  const avatarHtml = typeof renderAuthorMiniAvatar === 'function'
    ? renderAuthorMiniAvatar(36, ans.ring || '#FC8507', ans.avatar || 'assets/header-avatar.png')
    : `<img src="${ans.avatar || 'assets/header-avatar.png'}" alt="" width="36" height="36" style="border-radius:50%" />`;
  const statusIcon = typeof renderKarmaStatusIconHtml === 'function'
    ? renderKarmaStatusIconHtml(ans.status || 'Автор Клуба')
    : '';
  return `
    <article class="qa-answer-card">
      <div class="qa-answer-q-head">
        <span class="qa-card-badge">${q.section}</span>
        <span class="qa-card-time">${q.time}</span>
      </div>
      <h3 class="qa-answer-q-title">${q.title}</h3>
      <div class="qa-answer-box">
        <div class="qa-answer-author">
          ${avatarHtml}
          <div class="qa-answer-author-info">
            <div class="qa-answer-author-row">
              <strong>${ans.author}</strong>
              ${statusIcon}
              <span class="qa-answer-club-tag">Ответ участника</span>
            </div>
            <span class="qa-answer-time">${ans.time}</span>
          </div>
        </div>
        <p class="qa-answer-text">${ans.text}</p>
        <div class="qa-answer-foot">
          <span class="qa-answer-helpful">Полезно: <strong>${ans.helpful || 1}</strong></span>
          <span class="qa-card-views"><img src="assets/eye-visible.svg" alt="" width="18" height="18" /> ${formatCompact(q.views)}</span>
        </div>
      </div>
    </article>
  `;
}

function renderQuestionCardHtml(q) {
  return `
    <article class="qa-card" data-aq-id="${q.id}">
      <div class="qa-card-info">
        <div class="qa-card-meta">
          <span class="qa-card-badge">${q.section}</span>
          <span class="qa-card-time">${q.time}</span>
        </div>
        <div class="qa-card-text">
          <h3 class="qa-card-title">${q.title}</h3>
          <p class="qa-card-body">${q.body}</p>
        </div>
        <div class="qa-card-actions">
          <div class="qa-card-btns">
            <button type="button" class="qa-card-btn" data-aq-toggle="${q.id}" aria-label="Ответы">
              <img src="assets/chat.svg" alt="" width="20" height="20" />
              <span>${formatCompact(q.answers)}</span>
            </button>
            <button type="button" class="qa-card-btn qa-card-reply-btn" data-aq-toggle="${q.id}">Ответить</button>
          </div>
          <div class="qa-card-views" title="Просмотры">
            <img src="assets/eye-visible.svg" alt="" width="20" height="20" />
            <span>${formatCompact(q.views)}</span>
          </div>
        </div>
        <form class="club-aq-reply-form" data-aq-form="${q.id}" hidden>
          <input type="text" placeholder="Напишите ваш ответ..." maxlength="300" />
          <button type="submit" class="primary-btn">Отправить</button>
        </form>
      </div>
      ${q.image ? `
        <div class="qa-card-photo">
          <img src="${q.image}" alt="" />
        </div>
      ` : ''}
    </article>
  `;
}

function renderClubAnswersHtml(club) {
  const items = getClubQuestionsByTab(club, 'answers');
  return `
    <div class="qa-cards-list" aria-label="Ответы сообщества">
      ${items.length ? items.map(renderClubAnswerCardHtml).join('') : '<div class="empty">По выбранному разделу ответов сообщества пока нет.</div>'}
    </div>
  `;
}

function renderClubActualQuestionsHtml(club) {
  const questions = getClubQuestionsByTab(club, 'unanswered');
  return `
    <div class="qa-cards-list" aria-label="Вопросы, ждущие ответа">
      ${questions.length ? questions.map(renderQuestionCardHtml).join('') : '<div class="empty">Все вопросы по выбранному разделу уже получили ответ!</div>'}
    </div>
  `;
}

function renderClubFeed(club) {
  const container = document.getElementById('clubFeedList');
  if (state.clubTab === 'events') {
    const events = getClubUpcomingEvents(club, 12);
    container.innerHTML = events.length
      ? events.map(item => renderClubEventRowHtml(item.ev, item.index)).join('')
      : '<div class="empty">Ближайших событий пока нет.</div>';
    return;
  }

  if (state.clubTab === 'members') {
    const staff = getClubStaffMembers(club);
    const members = getClubTopAuthors(club, 15);
    const podiumEntries = [
      members[1] ? { author: members[1], rank: 2, cls: 'is-silver' } : null,
      members[0] ? { author: members[0], rank: 1, cls: 'is-gold' } : null,
      members[2] ? { author: members[2], rank: 3, cls: 'is-bronze' } : null
    ].filter(Boolean);
    const restMembers = members.slice(3);

    const renderMedalSvg = (r) => {
      const palette = {
        1: { main: '#F6C344', shade: '#D99B16', rim: '#FFE38A', ribbonA: '#FC8507', ribbonB: '#E05A00', text: '#7A4B00' },
        2: { main: '#CFD6E0', shade: '#94A3B8', rim: '#EEF2F7', ribbonA: '#64748B', ribbonB: '#475569', text: '#334155' },
        3: { main: '#E09B64', shade: '#B86E38', rim: '#F4C7A1', ribbonA: '#9A5B2C', ribbonB: '#7C451D', text: '#5E2F0E' }
      }[r];
      return `
        <svg class="podium-medal" width="28" height="33" viewBox="0 0 28 33" fill="none" aria-label="${r} место">
          <path d="M7.5 0h5.5L15 10h-4.6L7.5 0Z" fill="${palette.ribbonA}"/>
          <path d="M20.5 0H15l-2 10h4.6L20.5 0Z" fill="${palette.ribbonB}"/>
          <circle cx="14" cy="19.5" r="10.5" fill="${palette.shade}"/>
          <circle cx="14" cy="18.8" r="9.6" fill="${palette.main}" stroke="${palette.rim}" stroke-width="1.2"/>
          <circle cx="14" cy="18.8" r="7.2" fill="none" stroke="${palette.shade}" stroke-opacity="0.45" stroke-width="1"/>
          <text x="14" y="22.7" text-anchor="middle" fill="${palette.text}" font-size="11.5" font-weight="800" font-family="PT Sans, Arial, sans-serif">${r}</text>
        </svg>`;
    };

    const renderPodiumCard = ({ author, rank, cls }) => {
      const sharePct = author.share != null ? `${author.share}%` : '';
      const viewsLabel = typeof formatCompact === 'function' ? formatCompact(author.communityViews) : author.communityViews;
      const postsIcon = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg>';
      const viewsIcon = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>';
      return `
        <div class="podium-card ${cls}">
          <div class="podium-medal-wrap">${renderMedalSvg(rank)}</div>
          <div class="podium-avatar-wrap">
            <img class="podium-avatar" src="${author.avatar}" alt="${author.name}" style="box-shadow:0 0 0 3px ${author.ring}" />
          </div>
          <strong class="podium-name">${author.name}</strong>
          ${sharePct ? `<span class="podium-share" title="Доля вклада в сообщество">${sharePct} вклада</span>` : ''}
          <div class="podium-metrics">
            <span title="Публикации">${postsIcon} ${author.communityPosts}</span>
            <span title="Просмотры">${viewsIcon} ${viewsLabel}</span>
          </div>
        </div>
      `;
    };

    container.innerHTML = `
      <div class="members-board">
        ${staff.length ? `
          <section class="members-section">
            <h3 class="members-section-title">Команда клуба</h3>
            <div class="members-grid">
              ${staff.map(renderClubStaffCardHtml).join('')}
            </div>
          </section>
        ` : ''}
        ${members.length ? `
          <section class="members-section">
            <h3 class="members-section-title">Авторы <span class="section-count">${members.length}</span></h3>
            ${podiumEntries.length ? `<div class="members-podium">${podiumEntries.map(renderPodiumCard).join('')}</div>` : ''}
            ${restMembers.length ? `
              <div class="members-grid members-grid-cols" style="--members-rows:${Math.ceil(restMembers.length / 2)}">
                ${restMembers.map((author, index) => `
                  <div class="panel top-author-member-card">
                    ${renderTopAuthorRowHtml(author, index + 4)}
                  </div>
                `).join('')}
              </div>
            ` : ''}
          </section>
        ` : '<div class="empty">Пока нет авторов с вкладом в сообщество.</div>'}
      </div>
    `;
    return;
  }

  if (state.clubTab === 'answers') {
    container.innerHTML = renderClubAnswersHtml(club);
    return;
  }

  if (state.clubTab === 'unanswered') {
    container.innerHTML = renderClubActualQuestionsHtml(club);
    return;
  }

  let posts = club.posts.filter(p => {
    if (state.clubTag !== 'Все' && p.tag !== state.clubTag) return false;
    return true;
  });
  if (state.clubSort === 'popular') posts = [...posts].sort((a, b) => b.votes - a.votes);

  container.innerHTML = posts.length
    ? posts.map(p => renderFeedPostCardHtml(p, { scope: 'club', clubId: club.id, clubTitle: club.title })).join('')
    : '<div class="empty">По выбранным фильтрам публикаций пока нет.</div>';
}
