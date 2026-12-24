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
    reactions: 19,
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
    id: 'a-video',
    title: '',
    excerpt: '',
    image: 'assets/post-nex.png',
    videoOnly: true,
    videoPoster: 'https://i.ytimg.com/vi/qtQwlaqkmTo/hqdefault.jpg',
    videoDuration: '02:14',
    videoUrl: 'https://www.youtube.com/embed/qtQwlaqkmTo?autoplay=1',
    type: 'Посты',
    tag: 'Железо и ПК',
    clubId: 'chip',
    votes: 45,
    comments: 8,
    reactions: 21,
    userVote: 0,
    pinned: false
  },
  {
    id: 'a-witch',
    title: 'Вернусь к обсуждению фильмов/мультфильмов',
    excerpt: 'Сходил сегодня на «Ведьмин лес», легкое приятное фэнтези, хоть и 18+. Выбрал я его совершенно спонтанно, просто увидел в прокате, купил билет и поехал.',
    moreParagraphs: [
      'Сюжет развивается неспешно, но визуально картина сделана очень аккуратно: работа со светом в лесных сценах, музыкальное сопровождение и костюмы действительно создают атмосферу сказки.',
      'Если хочется отдохнуть вечером без тяжёлой драмы и перегруженных твистов — отличный вариант на пару часов. Единственное, финал показался чуть скомканным, но общее впечатление всё равно тёплое.'
    ],
    image: 'assets/post-witch.png',
    type: 'Посты',
    tag: 'Кино и сериалы',
    votes: 9,
    comments: 17,
    reactions: null,
    userVote: 0,
    pinned: false
  },
  {
    id: 'a-portal',
    title: 'У новой PlayStation Portal оказалось 128 ГБ памяти для «будущих функций»',
    excerpt: 'Sony 10 декабря выпустила на японском рынке обновленную версию PlayStation Portal, которая отличается от первой модели наличием встроенного накопителя.',
    moreParagraphs: [
      'По данным разборки устройства энтузиастами, внутри установлена флеш-память объёмом 128 ГБ, хотя в стандартной прошивке пользователь напрямую с ней не взаимодействует. Инженеры предполагают, что запас нужен под локальное кэширование облачных стримов и будущие автономные функции.',
      'Кроме накопителя, обновили и модуль беспроводной связи: задержка при работе через Wi-Fi 6 стала стабильнее, а автономность выросла примерно на 40 минут. Официальных комментариев о сроках выхода глобальной ревизии Sony пока не давала.'
    ],
    image: 'assets/post-portal.png',
    type: 'Новости',
    tag: 'Игры и настолки',
    clubId: 'cat',
    votes: 23,
    comments: 2,
    reactions: 14,
    userVote: 0,
    pinned: false
  },
  {
    id: 'a-nex',
    title: 'Консоль NEX Playground опять обошла Xbox по продажам в США на «Черную пятницу» — Circana',
    excerpt: 'Аналитик Мэт Пискателла из Circana предоставил данные о продажах игровых консолей за ноябрь.',
    image: 'assets/post-nex.png',
    type: 'Новости',
    tag: 'Железо и ПК',
    clubId: 'chip',
    votes: 23,
    comments: 2,
    reactions: null,
    userVote: 0,
    pinned: false
  }
];

const AUTHOR_TABS = ['Лента 258', 'Вопросы-ответы 12', 'Комментарии 134'];
const AUTHOR_TAGS = ['Все', 'Новости', 'Обзоры', 'Посты'];

const authorState = {
  mode: 'visitor',
  name: 'Isaac Clarke',
  avatar: 'assets/avatar-overlay.png',
  ring: AUTHOR_RING_COLORS[0],
  coverFill: 'blur_indigo',
  coverIcon: 'alien',
  badgeId: null,
  tab: 'Лента 258',
  tag: 'Все',
  sections: [],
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

  applyAuthorCoverView(document.getElementById('authorHero'), {
    fillId: authorState.coverFill,
    iconId: authorState.coverIcon
  }, 42);
  const authorNameEl = document.querySelector('#viewAuthor .author-name');
  if (authorNameEl) authorNameEl.textContent = authorState.name || 'Isaac Clarke';
  const authorAvatarImg = document.querySelector('#authorAvatarWrap .avatar-photo');
  if (authorAvatarImg) {
    authorAvatarImg.src = authorState.avatar;
    authorAvatarImg.alt = authorState.name || 'Isaac Clarke';
  }
  document.getElementById('authorAvatarWrap').style.setProperty('--ring', authorState.ring);
  document.getElementById('authorBio').textContent = authorState.bio;

  const { current: authorStatus, next: nextStatus } = getCurrentAuthorStatus();
  const levelProgressPct = nextStatus
    ? Math.max(0, Math.min(100, Math.round(((authorProgression.karma - authorStatus.minKarma) / (nextStatus.minKarma - authorStatus.minKarma)) * 100)))
    : 100;
  const currentSector = getCurrentSector();
  const { myRank } = getSortedSectorLeaderboard();
  const karmaLabelEl = document.getElementById('authorKarmaLabel');
  if (karmaLabelEl) {
    karmaLabelEl.textContent = authorStatus.title;
  }
  const karmaIconSlot = document.getElementById('authorKarmaIconSlot');
  if (karmaIconSlot && typeof renderKarmaStatusIconHtml === 'function') {
    karmaIconSlot.innerHTML = renderKarmaStatusIconHtml(authorStatus.title);
  }
  const sectorLabelEl = document.getElementById('authorSectorLabel');
  if (sectorLabelEl) {
    sectorLabelEl.textContent = currentSector.shortName;
  }

  const asideStatusBody = document.getElementById('authorAsideStatusBody');
  if (asideStatusBody) {
    const statusIcon = typeof renderKarmaStatusIconHtml === 'function'
      ? renderKarmaStatusIconHtml(authorStatus.title)
      : '';
    asideStatusBody.innerHTML = `
      <div class="author-aside-highlight">
        <div class="author-aside-main-left">
          <div class="author-aside-title-row">
            ${statusIcon}
            <strong>${authorStatus.title}</strong>
          </div>
          <span class="author-aside-meta">Уровень ${authorStatus.level} из ${AUTHOR_STATUSES.length}</span>
        </div>
        <div class="author-aside-kpi">
          <strong>${formatSpacedNumber(authorProgression.karma)}</strong>
          <span>кармы</span>
        </div>
      </div>
      <div class="author-aside-prog-wrap">
        <div class="author-aside-prog-head">
          <span>${nextStatus ? `До «${nextStatus.title}»` : 'Максимальный статус'}</span>
          <strong>${nextStatus ? `осталось ${formatSpacedNumber(nextStatus.minKarma - authorProgression.karma)}` : '100%'}</strong>
        </div>
        <div class="author-aside-progress"><span style="width:${levelProgressPct}%"></span></div>
      </div>
    `;
  }

  const asideSectorBody = document.getElementById('authorAsideSectorBody');
  if (asideSectorBody) {
    const { rows: sectorBoard } = getSortedSectorLeaderboard();
    const aboveMe = myRank > 1 && Array.isArray(sectorBoard) ? sectorBoard[myRank - 2] : null;
    const myPoints = authorProgression.weeklyPoints || 0;
    const ptsToUp = aboveMe ? Math.max(1, aboveMe.points - myPoints) : 0;
    asideSectorBody.innerHTML = `
      <div class="author-aside-highlight is-sector">
        <div class="author-aside-main-left">
          <div class="author-aside-title-row">
            <span class="author-aside-sector-dot" style="background:${currentSector.color || '#7c3aed'}"></span>
            <strong>${currentSector.shortName}</strong>
          </div>
          <span class="author-aside-meta">Недельный рейтинг</span>
        </div>
        <span class="author-aside-rank-badge">#${myRank}</span>
      </div>
      <div class="author-aside-metrics">
        <div class="author-aside-metric">
          <span>Баллы</span>
          <strong>${myPoints}</strong>
        </div>
        <div class="author-aside-metric">
          <span>${aboveMe ? `До #${myRank - 1}` : 'Лидер'}</span>
          <strong>${aboveMe ? `+${ptsToUp}` : 'Топ-1'}</strong>
        </div>
      </div>
    `;
  }

  const badge = AUTHOR_AWARDS.find(a => a.earned && hasNickBadgePerk(a) && a.id === authorState.badgeId);
  document.getElementById('authorNickBadgeSlot').innerHTML = badge
    ? `<button type="button" class="nick-badge" data-open-award="${badge.id}" aria-label="${badge.title}">
         ${renderNickBadgeIcon(badge.id, 'is-profile')}
         <span class="tip">${badge.title}. ${badge.description}</span>
       </button>`
    : '';

  const analyticsIconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="M7 16v-5"/><path d="M12 16V8"/><path d="M17 16v-3"/></svg>`;
  const editIconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`;
  document.getElementById('authorHeroActions').innerHTML = isAuthor
    ? `<button type="button" class="icon-btn" id="authorAnalyticsBtn" title="Аналитика" aria-label="Аналитика">${analyticsIconSvg}</button>
       <button type="button" class="icon-btn author-edit-icon-btn" id="authorEditBtn" title="Редактировать" aria-label="Редактировать">${editIconSvg}</button>`
    : `<button type="button" class="icon-btn" id="authorAnalyticsBtn" title="Аналитика автора" aria-label="Аналитика автора">${analyticsIconSvg}</button>
       <button type="button" class="secondary-btn author-ask-pill" id="authorAskBtn">Задать вопрос</button>
       <button type="button" class="primary-btn author-follow-btn" id="authorFollowBtn">Подписаться</button>`;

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
    </button>`;
  }).join('');

  const authorCommunityIds = ['chip', 'smarthome', 'diy3d'];
  const authorCommunityOverrides = {
    smarthome: { title: 'Умный дом', avatar: 'assets/nav-club-smarthome.svg' },
    diy3d: { title: 'DIY', avatar: 'assets/nav-club-diy.svg' }
  };
  const fallbackContrib = {
    chip: { share: 18, posts: 14 },
    smarthome: { share: 24, posts: 11 },
    diy3d: { share: 15, posts: 8 }
  };
  document.getElementById('authorCommunitiesList').innerHTML = authorCommunityIds.map(id => {
    const club = CLUBS.find(item => item.id === id);
    if (!club) return '';
    const override = authorCommunityOverrides[id];
    const title = override?.title || club.title;
    const customImg = override?.avatar || club.customAvatar;
    const avatar = customImg
      ? `<img class="bg" src="${customImg}" alt="" width="34" height="34" />`
      : `<img class="bg" src="${club.bgSvg}" alt="" width="34" height="34" />
         <img class="fg" src="${club.iconSvg}" alt="" />`;
    const authorEntry = typeof getClubTopAuthors === 'function'
      ? getClubTopAuthors(club).find(a => a.name === (authorState.name || 'Isaac Clarke'))
      : null;
    const share = authorEntry ? authorEntry.share : (fallbackContrib[id]?.share || 12);
    const posts = authorEntry ? authorEntry.communityPosts : (fallbackContrib[id]?.posts || 6);
    return `
    <button type="button" class="community author-comm-row" data-open-club="${club.id}">
      <span class="comm-avatar">${avatar}</span>
      <span class="author-comm-info">
        <span class="author-comm-top">
          <span class="author-comm-title">${title}</span>
          <span class="author-comm-share">${share}%</span>
        </span>
        <span class="author-comm-sub">Вклад · ${posts} постов</span>
        <span class="author-comm-bar"><span style="width:${share}%"></span></span>
      </span>
    </button>`;
  }).join('');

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

  const feedTagsEl = document.getElementById('authorFeedTags');
  const isFeedTab = authorState.tab.startsWith('Лента');
  feedTagsEl.hidden = !isFeedTab;
  if (isFeedTab) {
    const allSections = [...new Set(AUTHOR_POSTS.filter(p => !p.pinned).map(p => p.tag).filter(Boolean))];
    const secCount = authorState.sections.length;
    const filterIconSvg = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="7" y1="12" x2="17" y2="12"/><line x1="10" y1="18" x2="14" y2="18"/></svg>';
    const checkSvg = '<svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2.5 7.2 5.6 10.2 11.5 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

    feedTagsEl.innerHTML = AUTHOR_TAGS.map(t => `
      <button type="button" class="tag${authorState.tag === t ? ' active' : ''}" data-author-tag="${t}">${t}</button>
    `).join('') + `
      <div class="author-filters-wrap">
        <button type="button" class="tag author-filters-btn${secCount > 0 ? ' active' : ''}" id="authorFiltersBtn" aria-haspopup="true" aria-expanded="false">
          ${filterIconSvg}
          <span>${secCount > 0 ? `Разделы · ${secCount}` : 'Разделы'}</span>
        </button>
        <div class="sort-menu sort-menu--left author-filters-menu" id="authorFiltersMenu" hidden>
          <div class="author-filters-head">
            <span>Разделы</span>
            ${secCount > 0 ? '<button type="button" class="text-btn" id="authorFiltersReset">Сбросить</button>' : ''}
          </div>
          ${allSections.map(sec => {
            const active = authorState.sections.includes(sec);
            return `
              <button type="button" class="cc-multiselect-opt${active ? ' is-selected' : ''}" data-author-section="${sec}">
                <span class="cc-multiselect-check">${checkSvg}</span>
                <span>${sec}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  const askBoxEl = document.getElementById('authorAskBox');
  if (askBoxEl) askBoxEl.hidden = isAuthor;

  renderAuthorFeed();
}

const PIN_ICON_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>';

function renderAuthorActionsHtml(p, options = {}) {
  const commentAttr = options.clickableComments ? ` data-open-article-comments="${p.id}"` : '';
  return `
    <div class="actions">
      ${renderWidgetReactionPillHtml(p, 'author')}
      <button type="button" class="react"${commentAttr} aria-label="Комментарии">
        <img src="assets/chat.svg" alt="" width="20" height="20" />
        <span>${formatCompact(p.comments)}</span>
      </button>
    </div>
  `;
}

const AUTHOR_COMMENTS = [
  {
    id: 'ac-1',
    postId: 'a-intel',
    postTitle: 'Первыми в линейке Intel Nova Lake-S выйдут игровые процессоры с кешем до 144 МБ — Wccftech',
    time: '2 часа назад',
    text: 'Если 144 МБ кеша действительно появятся уже в стартовых моделях без наценки уровня X3D, конкуренция в среднем игровом сегменте станет заметно интереснее.',
    votes: 18
  },
  {
    id: 'ac-2',
    postId: 'a-portal',
    postTitle: 'У новой PlayStation Portal оказалось 128 ГБ памяти для «будущих функций»',
    time: 'Вчера в 19:40',
    text: 'Скорее всего, Sony тестирует локальное кэширование или оффлайн-мини-игры. Для чистого стриминга 128 ГБ точно избыточны.',
    votes: 11
  },
  {
    id: 'ac-3',
    postId: 'a-inwin',
    postTitle: 'В DNS появились новые ПК-корпуса InWin DLITE, PRISM, COVALENT и W50',
    time: '3 дня назад',
    text: 'У PRISM очень удачная перфорация спереди — при установке трёх 140-мм вертушек температуры видеокарты держатся на 4–5 градусов ниже, чем в глухих корпусах.',
    votes: 7
  },
  {
    id: 'ac-4',
    postId: 'a-asrock',
    postTitle: 'ASRock начала готовить платы LGA 1700 к выходу новых процессоров Intel Raptor Lake NEXT',
    time: '5 дней назад',
    text: 'Отличная новость для тех, кто уже сидит на DDR4 и не планирует менять всю платформу ради одного апгрейда процессора.',
    votes: 14
  }
];

function renderAuthorCommentCardHtml(c) {
  const canOpen = c.postId === 'a-intel';
  return `
    <article class="author-comment-card">
      <div class="author-comment-context">
        <span class="author-comment-label">Комментарий к посту</span>
        <span class="author-comment-time">${c.time}</span>
      </div>
      <h3 class="author-comment-post${canOpen ? ' is-clickable' : ''}"${canOpen ? ` data-open-article="${c.postId}"` : ''}>${c.postTitle}</h3>
      <div class="author-comment-quote">
        <p>${c.text}</p>
      </div>
    </article>
  `;
}

function renderAuthorFeed() {
  const isAuthor = authorState.mode === 'author';
  if (authorState.tab.startsWith('Вопросы')) {
    document.getElementById('authorFeedList').innerHTML = CLUB_QA_QUESTIONS.map(renderQuestionCardHtml).join('');
    return;
  }
  if (authorState.tab.startsWith('Комментарии')) {
    document.getElementById('authorFeedList').innerHTML = AUTHOR_COMMENTS.map(renderAuthorCommentCardHtml).join('');
    return;
  }

  let list = AUTHOR_POSTS.filter(p => !p.pinned);
  if (authorState.tag !== 'Все') {
    list = list.filter(p => p.type === authorState.tag);
  }
  if (authorState.sections.length > 0) {
    list = list.filter(p => authorState.sections.includes(p.tag));
  }
  if (authorState.sort === 'Сначала старые') {
    list = [...list].reverse();
  } else if (authorState.sort === 'По популярности') {
    list = [...list].sort((a, b) => b.votes - a.votes);
  }

  document.getElementById('authorFeedList').innerHTML = list.length
    ? list.map(p => renderFeedPostCardHtml(p, {
      scope: 'author',
      authorName: authorState.name || 'Isaac Clarke',
      authorAvatar: authorState.avatar,
      authorRing: authorState.ring,
      authorBadgeId: authorState.badgeId,
      authorStatus: getCurrentAuthorStatus().current.title,
      showPin: isAuthor
    })).join('')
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
        ${isUnlockMode ? `
          <div class="top-badge-wrap">
            <div class="top-badge">${topBadgeText}</div>
          </div>
        ` : ''}

        <div class="card-3d-stage" id="card3dStage">
          <div class="card-motion-rig" id="cardMotionRig">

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
            ? `<button type="button" class="card-below-btn is-primary" id="pixelActionBtn">${options.claimLabel || 'Забрать'}</button>
               ${options.hideShare ? '' : `<button type="button" class="card-below-btn" id="pixelShareBtn">${shareIconSvg}<span>Поделиться</span></button>`}`
            : `<button type="button" class="card-below-btn" id="pixelActionBtn">${shareIconSvg}<span>Поделиться</span></button>`}
          ${award.earned && authorState.mode === 'author' && hasApplicablePerk && !options.onClaim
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
      if (typeof options.onClaim === 'function') {
        options.onClaim();
        return;
      }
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
