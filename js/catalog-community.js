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
      ${renderWidgetReactionPillHtml(p, 'club')}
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
