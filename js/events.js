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
