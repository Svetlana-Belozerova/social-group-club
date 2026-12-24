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
  navCommunities: document.getElementById('navCommunities'),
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

function getSidebarClubsList() {
  const baseIds = new Set(SIDEBAR_CLUBS.map(c => c.id));
  const extraJoined = (typeof CLUBS !== 'undefined' ? CLUBS : [])
    .filter(c => c.joined && !baseIds.has(c.id))
    .map(c => ({
      id: c.id,
      label: c.title,
      avatar: c.customAvatar || c.avatar || '',
      avatarBg: c.bgSvg || c.avatarBg || '',
      avatarIcon: c.iconSvg || c.avatarIcon || '',
      emoji: c.icon || ''
    }));
  return [...SIDEBAR_CLUBS, ...extraJoined];
}

function renderSidebarNav(options = {}) {
  el.navList.innerHTML = NAV_ITEMS.map(([label, icon, active]) => `
    <button type="button" class="nav-item${active ? ' active' : ''}" data-nav-label="${label}">
      <img src="${icon}" alt="" width="24" height="24" />
      <span class="nav-label">${label}</span>
    </button>
  `).join('');

  const items = getSidebarClubsList();
  el.navCommunities.innerHTML = items.map(club => {
    let avatar;
    if (club.avatar) {
      avatar = `<img src="${club.avatar}" alt="" width="28" height="28" />`;
    } else if (club.avatarBg) {
      avatar = `<span class="nav-club-avatar">
          <img src="${club.avatarBg}" alt="" width="28" height="28" />
          <img class="nav-club-avatar-icon" src="${club.avatarIcon}" alt="" width="16.4706" height="16.4706" />
        </span>`;
    } else {
      avatar = `<span class="nav-club-avatar nav-club-avatar-fallback" aria-hidden="true">${club.emoji || club.label.charAt(0)}</span>`;
    }
    const isEntering = options.animateClubId && options.animateClubId === club.id;
    return `
      <button type="button" class="nav-community${isEntering ? ' is-dock-entering' : ''}" data-open-club="${club.id}">
        ${avatar}
        <span class="nav-label">${club.label}</span>
      </button>
    `;
  }).join('') + `
    <button type="button" class="nav-see-all" data-nav-see-all>
      <span class="nav-label">Смотреть все</span>
      <img src="assets/nav-arrow-right.svg" alt="" width="24" height="24" />
    </button>
  `;
}

function flyClubCardToSidebar(club, sourceEl) {
  const sourceRect = sourceEl ? sourceEl.getBoundingClientRect() : null;
  renderSidebarNav({ animateClubId: club.id });

  const targetBtn = el.navCommunities.querySelector(`[data-open-club="${club.id}"]`);
  if (!targetBtn) return;

  if (!sourceRect || !sourceRect.width || !sourceRect.height) {
    targetBtn.classList.remove('is-dock-entering');
    targetBtn.classList.add('is-dock-landed');
    setTimeout(() => targetBtn.classList.remove('is-dock-landed'), 900);
    return;
  }

  // Clone the card as a fixed flying "genie" ghost
  const ghost = sourceEl.cloneNode(true);
  ghost.classList.add('club-genie-ghost');
  ghost.removeAttribute('data-open-club');
  ghost.style.left = `${sourceRect.left}px`;
  ghost.style.top = `${sourceRect.top}px`;
  ghost.style.width = `${sourceRect.width}px`;
  ghost.style.height = `${sourceRect.height}px`;
  ghost.style.margin = '0';
  document.body.appendChild(ghost);

  const targetRect = targetBtn.getBoundingClientRect();
  const endX = targetRect.left + Math.min(28, targetRect.width * 0.25) - (sourceRect.left + sourceRect.width * 0.5);
  const endY = targetRect.top + Math.max(18, targetRect.height * 0.5) - (sourceRect.top + sourceRect.height * 0.5);
  const scaleX = Math.max(0.08, 36 / sourceRect.width);
  const scaleY = Math.max(0.08, 36 / sourceRect.height);

  if (typeof ghost.animate === 'function') {
    const anim = ghost.animate([
      {
        transform: 'translate3d(0, 0, 0) scale(1, 1) skewY(0deg)',
        borderRadius: '20px',
        opacity: 1,
        filter: 'brightness(1)'
      },
      {
        offset: 0.32,
        transform: `translate3d(${endX * 0.28}px, ${endY * 0.16 - 22}px, 0) scale(0.66, 0.52) skewY(-5deg)`,
        borderRadius: '24px',
        opacity: 0.96,
        filter: 'brightness(1.03)'
      },
      {
        offset: 0.72,
        transform: `translate3d(${endX * 0.86}px, ${endY * 0.82}px, 0) scale(0.24, 0.22) skewY(-8deg)`,
        borderRadius: '999px',
        opacity: 0.88,
        filter: 'brightness(1.08)'
      },
      {
        transform: `translate3d(${endX}px, ${endY}px, 0) scale(${scaleX}, ${scaleY}) skewY(-4deg)`,
        borderRadius: '999px',
        opacity: 0,
        filter: 'brightness(1.12)'
      }
    ], {
      duration: 540,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      fill: 'forwards'
    });
    anim.onfinish = () => ghost.remove();
  } else {
    ghost.remove();
  }

  // Spring-open the sidebar item right as the ghost lands
  setTimeout(() => {
    targetBtn.classList.remove('is-dock-entering');
    targetBtn.classList.add('is-dock-landed');
    setTimeout(() => targetBtn.classList.remove('is-dock-landed'), 900);
  }, 360);
}

function flySidebarClubToCard(club, targetBtn) {
  const sidebarBtn = el.navCommunities.querySelector(`[data-open-club="${club.id}"]`);
  const btnRect = targetBtn ? targetBtn.getBoundingClientRect() : null;
  const isBaseClub = SIDEBAR_CLUBS.some(c => c.id === club.id);

  if (!sidebarBtn || !btnRect || !btnRect.width || !btnRect.height) {
    renderSidebarNav();
    return;
  }

  const sidebarAvatar = sidebarBtn.querySelector('.nav-club-avatar, img') || sidebarBtn;
  const startRect = sidebarAvatar.getBoundingClientRect();

  // Fly only the compact avatar icon smoothly from the sidebar into the join button
  const chip = document.createElement('span');
  chip.className = 'club-return-chip';
  if (club.customAvatar || club.avatar) {
    chip.innerHTML = `<img src="${club.customAvatar || club.avatar}" alt="" />`;
  } else if (club.bgSvg || club.avatarBg) {
    chip.innerHTML = `<img class="bg" src="${club.bgSvg || club.avatarBg}" alt="" /><img class="fg" src="${club.iconSvg || club.avatarIcon}" alt="" />`;
  } else {
    chip.textContent = club.icon || club.title.charAt(0);
  }
  const size = 28;
  chip.style.left = `${startRect.left + startRect.width * 0.5 - size * 0.5}px`;
  chip.style.top = `${startRect.top + startRect.height * 0.5 - size * 0.5}px`;
  document.body.appendChild(chip);

  const dx = (btnRect.left + btnRect.width * 0.5) - (startRect.left + startRect.width * 0.5);
  const dy = (btnRect.top + btnRect.height * 0.5) - (startRect.top + startRect.height * 0.5);
  const arcY = Math.min(-28, dy * 0.2 - 22);

  if (!isBaseClub) {
    sidebarBtn.classList.add('is-dock-leaving');
  }

  if (typeof chip.animate === 'function') {
    const anim = chip.animate([
      {
        transform: 'translate3d(0, 0, 0) scale(1) rotate(0deg)',
        opacity: 1
      },
      {
        offset: 0.42,
        transform: `translate3d(${dx * 0.46}px, ${dy * 0.34 + arcY}px, 0) scale(1.28) rotate(12deg)`,
        opacity: 1
      },
      {
        offset: 0.82,
        transform: `translate3d(${dx * 0.92}px, ${dy * 0.92}px, 0) scale(0.92) rotate(6deg)`,
        opacity: 0.92
      },
      {
        transform: `translate3d(${dx}px, ${dy}px, 0) scale(0.42) rotate(0deg)`,
        opacity: 0
      }
    ], {
      duration: 560,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      fill: 'forwards'
    });
    anim.onfinish = () => chip.remove();
  } else {
    chip.remove();
  }

  // Trigger smooth check -> plus pop on the freshly re-rendered join button as the chip arrives
  setTimeout(() => {
    const liveBtn = document.querySelector(`[data-join-club="${club.id}"]`);
    if (liveBtn) {
      liveBtn.classList.remove('is-unsub-pop');
      void liveBtn.offsetWidth;
      liveBtn.classList.add('is-unsub-pop');
      setTimeout(() => liveBtn.classList.remove('is-unsub-pop'), 480);
    }
  }, 390);

  setTimeout(() => {
    renderSidebarNav();
  }, isBaseClub ? 0 : 280);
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
    document.querySelectorAll('.nav-item.active').forEach(n => n.classList.remove('active'));
    renderCatalog();
  } else if (view === 'community') {
    document.querySelectorAll('.nav-item.active').forEach(n => n.classList.remove('active'));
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
