/* ==================== EVENTS ==================== */
document.addEventListener('click', e => {
  if (!e.target.closest('.sort-wrap')) {
    el.catalogSortMenu.hidden = true;
    const clubSortMenu = document.getElementById('clubSortMenu');
    if (clubSortMenu) clubSortMenu.hidden = true;
    const authorSortMenu = document.getElementById('authorSortMenu');
    if (authorSortMenu) authorSortMenu.hidden = true;
  }

  if (!e.target.closest('.cat-more-wrap')) {
    const catMoreMenu = document.getElementById('catMoreMenu');
    const catMoreBtn = document.getElementById('catMoreBtn');
    if (catMoreMenu) catMoreMenu.hidden = true;
    if (catMoreBtn) catMoreBtn.setAttribute('aria-expanded', 'false');
  }

  if (!e.target.closest('.author-filters-wrap')) {
    const afMenu = document.getElementById('authorFiltersMenu');
    const afBtn = document.getElementById('authorFiltersBtn');
    if (afMenu) afMenu.hidden = true;
    if (afBtn) afBtn.setAttribute('aria-expanded', 'false');
  }

  if (!e.target.closest('.club-qa-more-wrap')) {
    const qaMoreMenu = document.getElementById('clubQaMoreMenu');
    const qaMoreBtn = document.getElementById('clubQaMoreBtn');
    if (qaMoreMenu) qaMoreMenu.hidden = true;
    if (qaMoreBtn) qaMoreBtn.setAttribute('aria-expanded', 'false');
  }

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

  const seeAllBtn = e.target.closest('[data-nav-see-all]');
  if (seeAllBtn) {
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const communityNav = document.querySelector('.nav-item[data-nav-label="Комьюнити"]');
    if (communityNav) communityNav.classList.add('active');
    state.category = 'Все';
    state.access = 'all';
    state.search = '';
    el.catalogSearchInput.value = '';
    el.accessTags.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.access === 'all'));
    renderCategoryTabs();
    setView('catalog');
    return;
  }

  const joinMini = e.target.closest('[data-join-club]');
  if (joinMini) {
    e.stopPropagation();
    const club = CLUBS.find(c => c.id === joinMini.dataset.joinClub);
    if (club) {
      const sourceCard = joinMini.closest('.club-card, .club-row');
      club.joined = !club.joined;
      if (club.joined && typeof flyClubCardToSidebar === 'function') {
        flyClubCardToSidebar(club, sourceCard);
      } else if (!club.joined && typeof flySidebarClubToCard === 'function') {
        flySidebarClubToCard(club, joinMini);
      } else if (typeof renderSidebarNav === 'function') {
        renderSidebarNav();
      }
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

  const catMoreBtn = e.target.closest('#catMoreBtn');
  if (catMoreBtn) {
    const menu = document.getElementById('catMoreMenu');
    if (menu) {
      const willOpen = menu.hidden;
      menu.hidden = !willOpen;
      catMoreBtn.setAttribute('aria-expanded', String(willOpen));
    }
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
    el.accessTags.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t === accBtn));
    renderCatalog();
    return;
  }

  const sortOpt = e.target.closest('[data-sort]');
  if (sortOpt) {
    state.sort = sortOpt.dataset.sort;
    el.catalogSortBtn.setAttribute('aria-label', sortOpt.textContent);
    el.catalogSortBtn.title = sortOpt.textContent;
    el.catalogSortMenu.querySelectorAll('button').forEach(b => b.classList.toggle('active', b === sortOpt));
    el.catalogSortMenu.hidden = true;
    renderCatalog();
    return;
  }

  const clubTab = e.target.closest('[data-club-tab]');
  if (clubTab) {
    state.clubTab = clubTab.dataset.clubTab;
    document.querySelectorAll('[data-club-tab]').forEach(b => b.classList.toggle('active', b === clubTab));
    const club = getActiveClub();
    renderClubTopicTags(club);
    renderClubFeed(club);
    return;
  }

  const clubQaMoreBtn = e.target.closest('#clubQaMoreBtn');
  if (clubQaMoreBtn) {
    const menu = document.getElementById('clubQaMoreMenu');
    if (menu) {
      const willOpen = menu.hidden;
      menu.hidden = !willOpen;
      clubQaMoreBtn.setAttribute('aria-expanded', String(willOpen));
    }
    return;
  }

  const clubQaCatBtn = e.target.closest('[data-club-qa-cat]');
  if (clubQaCatBtn) {
    state.clubQaCat = clubQaCatBtn.dataset.clubQaCat;
    const club = getActiveClub();
    renderClubTopicTags(club);
    renderClubFeed(club);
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
    const clubSortBtn = document.getElementById('clubSortBtn');
    clubSortBtn.setAttribute('aria-label', clubSortOpt.textContent);
    clubSortBtn.title = clubSortOpt.textContent;
    document.getElementById('clubSortMenu').querySelectorAll('button').forEach(b => b.classList.toggle('active', b === clubSortOpt));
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

  const aqToggleBtn = e.target.closest('[data-aq-toggle]');
  if (aqToggleBtn) {
    const qId = aqToggleBtn.dataset.aqToggle;
    const form = document.querySelector(`[data-aq-form="${qId}"]`);
    if (form) {
      form.hidden = !form.hidden;
      if (!form.hidden) form.querySelector('input')?.focus();
    }
    return;
  }

  const playVideoBtn = e.target.closest('[data-play-video]');
  if (playVideoBtn) {
    e.stopPropagation();
    const wrap = playVideoBtn.closest('.post-wide-video');
    if (!wrap) return;
    const url = (wrap.dataset.videoUrl || '').trim();
    const poster = wrap.dataset.videoPoster || '';
    if (url && /(youtube\.com|youtu\.be|vk\.com|rutube\.ru)/i.test(url)) {
      wrap.innerHTML = `<iframe src="${url}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    } else if (url) {
      wrap.innerHTML = `<video src="${url}" poster="${poster}" controls autoplay playsinline></video>`;
    } else {
      wrap.innerHTML = `
        <div class="post-wide-video-mock">
          <img src="${poster}" alt="" />
          <div class="post-wide-video-bar">
            <span>▶ Воспроизведение</span>
            <div class="post-wide-video-progress"><span></span></div>
            <span>00:01</span>
          </div>
        </div>
      `;
    }
    return;
  }

  const morePostBtn = e.target.closest('[data-toggle-post-more]');
  if (morePostBtn) {
    e.stopPropagation();
    const card = morePostBtn.closest('.post-wide');
    const body = card?.querySelector('.post-wide-more-body');
    if (body) {
      const willExpand = body.hidden;
      body.hidden = !willExpand;
      morePostBtn.textContent = willExpand ? 'Свернуть' : 'Показать ещё';
      morePostBtn.setAttribute('aria-expanded', String(willExpand));
    }
    return;
  }

  const bookmarkBtn = e.target.closest('[data-bookmark-post]');
  if (bookmarkBtn) {
    e.stopPropagation();
    const active = bookmarkBtn.classList.toggle('is-active');
    showToast(active ? 'Добавлено в закладки' : 'Удалено из закладок');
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

  const pollOpt = e.target.closest('[data-club-poll-opt]');
  if (pollOpt) {
    const club = getActiveClub();
    const poll = ensureClubPinnedPoll(club);
    const optId = pollOpt.dataset.clubPollOpt;
    if (poll.votedId === optId) {
      const prev = poll.options.find(o => o.id === optId);
      if (prev && prev.votes > 0) prev.votes -= 1;
      poll.votedId = null;
    } else {
      if (poll.votedId) {
        const prev = poll.options.find(o => o.id === poll.votedId);
        if (prev && prev.votes > 0) prev.votes -= 1;
      }
      const next = poll.options.find(o => o.id === optId);
      if (next) next.votes += 1;
      poll.votedId = optId;
    }
    renderClubPinnedPoll(club);
    return;
  }

  const evBtn = e.target.closest('[data-toggle-ev]');
  if (evBtn) {
    const club = getActiveClub();
    const ev = club.events[Number(evBtn.dataset.toggleEv)];
    if (ev) {
      ev.going = !ev.going;
      renderCommunityPage();
      showToast(ev.going ? 'Вы записались на событие' : 'Запись отменена');
    }
  }
});

function positionSwatchTooltip(swatch) {
  const tip = swatch?.querySelector('.pe-swatch-tip');
  if (!tip) return;
  const rect = swatch.getBoundingClientRect();
  const tipRect = tip.getBoundingClientRect();
  if (!tipRect.width || !tipRect.height) return;
  const pad = 12;
  const left = Math.max(pad, Math.min(rect.left + rect.width / 2 - tipRect.width / 2, window.innerWidth - tipRect.width - pad));
  const top = rect.top - tipRect.height - 8 >= pad
    ? rect.top - tipRect.height - 8
    : rect.bottom + 8;
  tip.style.left = `${Math.round(left)}px`;
  tip.style.top = `${Math.round(top)}px`;
}

document.addEventListener('mouseover', e => {
  const swatch = e.target.closest('.pe-swatch');
  if (swatch) positionSwatchTooltip(swatch);
});

document.addEventListener('focusin', e => {
  const swatch = e.target.closest('.pe-swatch');
  if (swatch) positionSwatchTooltip(swatch);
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
  el.accessTags.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.access === 'all'));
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
const showMembersTabBtn = document.getElementById('showMembersTabBtn');
if (showMembersTabBtn) {
  showMembersTabBtn.addEventListener('click', () => {
    state.clubTab = 'members';
    document.querySelectorAll('[data-club-tab]').forEach(b => b.classList.toggle('active', b.dataset.clubTab === 'members'));
    renderClubFeed(getActiveClub());
    document.getElementById('clubFeedTabs').scrollIntoView({ behavior: 'smooth' });
  });
}
const clubTopAuthorsAllBtn = document.getElementById('clubTopAuthorsAllBtn');
if (clubTopAuthorsAllBtn) {
  clubTopAuthorsAllBtn.addEventListener('click', () => {
    state.clubTab = 'members';
    document.querySelectorAll('[data-club-tab]').forEach(b => b.classList.toggle('active', b.dataset.clubTab === 'members'));
    renderClubFeed(getActiveClub());
    document.getElementById('clubFeedTabs').scrollIntoView({ behavior: 'smooth' });
  });
}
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
  const afBtn = e.target.closest('#authorFiltersBtn');
  if (afBtn) {
    const menu = document.getElementById('authorFiltersMenu');
    if (menu) {
      const willOpen = menu.hidden;
      menu.hidden = !willOpen;
      afBtn.setAttribute('aria-expanded', String(willOpen));
    }
    return;
  }
  const afSecBtn = e.target.closest('[data-author-section]');
  if (afSecBtn) {
    const sec = afSecBtn.dataset.authorSection;
    if (authorState.sections.includes(sec)) {
      authorState.sections = authorState.sections.filter(s => s !== sec);
    } else {
      authorState.sections = [...authorState.sections, sec];
    }
    renderAuthorPage();
    const menu = document.getElementById('authorFiltersMenu');
    const btn = document.getElementById('authorFiltersBtn');
    if (menu) menu.hidden = false;
    if (btn) btn.setAttribute('aria-expanded', 'true');
    return;
  }
  if (e.target.closest('#authorFiltersReset')) {
    authorState.sections = [];
    renderAuthorPage();
    return;
  }
  const sortBtn = e.target.closest('[data-author-sort]');
  if (sortBtn) {
    authorState.sort = sortBtn.dataset.authorSort;
    const authorSortBtn = document.getElementById('authorSortBtn');
    if (authorSortBtn) {
      authorSortBtn.setAttribute('aria-label', authorState.sort);
      authorSortBtn.title = authorState.sort;
    }
    document.getElementById('authorSortMenu').hidden = true;
    document.querySelectorAll('[data-author-sort]').forEach(b => b.classList.toggle('active', b === sortBtn));
    renderAuthorFeed();
    return;
  }
  const editPostBtn = e.target.closest('[data-author-edit-post]');
  if (editPostBtn) {
    e.stopPropagation();
    openCreateModal('post');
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
  if (e.target.closest('#authorAnalyticsBtn')) {
    setView('author-analytics');
    return;
  }
  if (e.target.closest('#authorEditBtn')) {
    openAuthorEditModal();
    return;
  }
  const followBtn = e.target.closest('#authorFollowBtn');
  if (followBtn) {
    const joined = followBtn.classList.toggle('is-joined');
    followBtn.textContent = joined ? 'Вы подписаны' : 'Подписаться';
    showToast(joined ? 'Вы подписались на Isaac Clarke' : 'Вы отписались от Isaac Clarke');
    return;
  }
});

document.addEventListener('submit', e => {
  const aqForm = e.target.closest('[data-aq-form]');
  if (!aqForm) return;
  e.preventDefault();
  const input = aqForm.querySelector('input');
  const text = input?.value.trim() || '';
  if (!text) {
    input?.focus();
    return;
  }
  const qId = aqForm.dataset.aqForm;
  const q = CLUB_QA_QUESTIONS.find(item => item.id === qId);
  if (q) {
    q.answers += 1;
    q.clubAnswer = {
      author: (typeof authorState !== 'undefined' && authorState.name) || 'Isaac Clarke',
      avatar: (typeof authorState !== 'undefined' && authorState.avatar) || 'assets/avatar-overlay.png',
      ring: (typeof authorState !== 'undefined' && authorState.ring) || '#51BCB6',
      status: typeof getCurrentAuthorStatus === 'function' ? getCurrentAuthorStatus().current.title : 'Активист',
      time: 'Только что',
      text,
      helpful: 1
    };
  }
  if (state.view === 'author') {
    renderAuthorFeed();
  } else {
    const club = getActiveClub();
    updateClubUnansweredBadge(club);
    renderClubFeed(club);
  }
  showToast('Ответ опубликован во вкладке «Ответы»');
  if (e.target.closest('#authorAskBtn')) {
    closeModal();
    el.modalBackdrop.hidden = false;
    syncOverlayScrollLock();
    el.modalDialog.className = 'modal narrow';
    el.modalDefaultHead.hidden = false;
    el.modalTitle.textContent = 'Задать вопрос автору';
    el.modalSubtitle.textContent = authorState.name || 'Isaac Clarke';
    el.modalBody.innerHTML = `
      <form id="authorAskModalForm">
        <div class="field">
          <label for="authorAskModalInput">Ваш вопрос</label>
          <textarea id="authorAskModalInput" rows="4" maxlength="500" placeholder="Задайте вопрос автору..." required></textarea>
        </div>
        <button type="submit" class="primary-btn" style="width:100%;justify-content:center;">Отправить вопрос</button>
      </form>
    `;
    const input = document.getElementById('authorAskModalInput');
    if (input) input.focus();
    document.getElementById('authorAskModalForm').onsubmit = ev => {
      ev.preventDefault();
      if (!input?.value.trim()) return;
      closeModal();
      showToast('Вопрос отправлен автору');
    };
    return;
  }
});

document.addEventListener('click', e => {
  if (e.target.closest('#authorAsideStatusMoreBtn')) {
    if (typeof openAuthorStatusModal === 'function') openAuthorStatusModal();
    return;
  }
  if (e.target.closest('#authorAsideSectorMoreBtn')) {
    if (typeof openSectorLeaderboardModal === 'function') openSectorLeaderboardModal();
    return;
  }

  const awardBtn = e.target.closest('[data-open-award]');
  if (awardBtn) {
    openBestiaryAwardCard(awardBtn.dataset.openAward);
    return;
  }
  const clubLinkBtn = e.target.closest('[data-open-club]');
  if (clubLinkBtn && !e.target.closest('[data-join-club]')) {
    setView('community', clubLinkBtn.dataset.openClub);
    return;
  }
  const commentOpenBtn = e.target.closest('[data-open-article-comments]');
  if (commentOpenBtn) {
    openArticle(commentOpenBtn.dataset.openArticleComments, { scrollToComments: true });
    return;
  }
  const articleCard = e.target.closest('[data-open-article]');
  if (articleCard && !e.target.closest('.pin-btn, .vote, .react, .post-wide-owner-btn, .post-wide-more-btn, [data-toggle-bookmark], [data-play-video]')) {
    openArticle(articleCard.dataset.openArticle);
    return;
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
  const collapsed = el.sideNav.classList.toggle('collapsed');
  const collapseBtn = document.getElementById('collapseNavBtn');
  const collapseLabel = collapseBtn.querySelector('.collapse-label');
  collapseBtn.setAttribute('aria-expanded', String(!collapsed));
  collapseBtn.setAttribute('aria-label', collapsed ? 'Развернуть' : 'Свернуть');
  if (collapseLabel) collapseLabel.textContent = collapsed ? 'Развернуть' : 'Свернуть';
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
