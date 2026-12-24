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

function renderSidebarNav() {
  el.navList.innerHTML = NAV_ITEMS.map(([label, icon, active]) => `
    <button type="button" class="nav-item${active ? ' active' : ''}" data-nav-label="${label}">
      <img src="${icon}" alt="" width="24" height="24" />
      <span class="nav-label">${label}</span>
    </button>
  `).join('');

  el.navCommunities.innerHTML = SIDEBAR_CLUBS.map(club => {
    const avatar = club.avatar
      ? `<img src="${club.avatar}" alt="" width="28" height="28" />`
      : `<span class="nav-club-avatar">
          <img src="${club.avatarBg}" alt="" width="28" height="28" />
          <img class="nav-club-avatar-icon" src="${club.avatarIcon}" alt="" width="16.4706" height="16.4706" />
        </span>`;
    return `
      <button type="button" class="nav-community" data-open-club="${club.id}">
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
