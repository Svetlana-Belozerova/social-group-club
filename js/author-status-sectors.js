/* ==================== AUTHOR STATUSES & SECTORS (WEEKLY RATING) ==================== */
const AUTHOR_STATUSES = [
  {
    level: 1,
    title: 'Наблюдатель',
    minKarma: 0,
    condition: 'Регистрация на DNS Клубе',
    perk: 'Базовый профиль, комментарии и вопросы'
  },
  {
    level: 2,
    title: 'Участник',
    minKarma: 50,
    condition: '1+ пост или 3+ полезных ответа',
    perk: 'Реакции и голосование за публикации'
  },
  {
    level: 3,
    title: 'Энтузиаст',
    minKarma: 250,
    condition: '3+ публикации или 10+ решений в Q&A',
    perk: 'Отображение статуса в профиле и тредах'
  },
  {
    level: 4,
    title: 'Автор Клуба',
    minKarma: 800,
    condition: '10+ публикаций (статьи и обзоры)',
    perk: 'Приоритетная модерация и закрепление постов'
  },
  {
    level: 5,
    title: 'Активист',
    minKarma: 2000,
    condition: '25+ публикаций или 50+ решений в Q&A',
    perk: 'Повышенный вес голоса и метка «Активист»'
  },
  {
    level: 6,
    title: 'Мастер железа',
    minKarma: 5000,
    condition: '50+ публикаций и высокий рейтинг',
    perk: 'Доступ к закрытым тестам и прямым эфирам'
  },
  {
    level: 7,
    title: 'Легенда Клуба',
    minKarma: 12000,
    condition: '100+ публикаций / ветеран сообщества',
    perk: 'Золотая плашка и участие в совете Клуба'
  }
];

const CLUB_SECTORS = [
  {
    id: 'start',
    shortName: 'Старт',
    fullName: 'Стартовый сектор',
    material: 'Медь',
    accent: '#cd7f32',
    promoteTop: 10,
    demoteBottom: 0,
    rewardKarma: 25,
    rewardNote: '+25 кармы за топ-3'
  },
  {
    id: 'silicon',
    shortName: 'Кремний',
    fullName: 'Сектор «Кремний»',
    material: 'Сталь',
    accent: '#64748b',
    promoteTop: 7,
    demoteBottom: 5,
    rewardKarma: 50,
    rewardNote: '+50 кармы за топ-3'
  },
  {
    id: 'titan',
    shortName: 'Титан',
    fullName: 'Сектор «Титан»',
    material: 'Бирюза',
    accent: '#51BCB6',
    promoteTop: 5,
    demoteBottom: 5,
    rewardKarma: 100,
    rewardNote: '+100 кармы и рамка сектора'
  },
  {
    id: 'platinum',
    shortName: 'Платина',
    fullName: 'Сектор «Платина»',
    material: 'Индиго',
    accent: '#449AFF',
    promoteTop: 5,
    demoteBottom: 5,
    rewardKarma: 150,
    rewardNote: '+150 кармы и значок недели'
  },
  {
    id: 'quantum',
    shortName: 'Квант',
    fullName: 'Сектор «Квант»',
    material: 'Фиолет',
    accent: '#9C72FF',
    promoteTop: 3,
    demoteBottom: 5,
    rewardKarma: 250,
    rewardNote: '+250 кармы и сияние в топе'
  },
  {
    id: 'boost',
    shortName: 'Буст',
    fullName: 'Сектор «Буст»',
    material: 'Золото DNS',
    accent: '#FC8507',
    promoteTop: 0,
    demoteBottom: 5,
    rewardKarma: 400,
    rewardNote: '+400 кармы и карточка «Чемпион»'
  }
];

const authorProgression = {
  karma: 2345,
  publications: 34,
  qaSolutions: 25,
  streakDays: 7,
  sectorId: 'titan',
  weeklyPoints: 420
};

const SECTOR_PEERS = [
  { name: 'Максим Ветров', status: 'Мастер железа', avatar: 'assets/header-avatar.png', ring: '#FC8507', points: 615 },
  { name: 'Алина Громова', status: 'Активист', avatar: 'assets/avatar.png', ring: '#9C72FF', points: 540 },
  { name: 'Сергей Волков', status: 'Автор Клуба', avatar: 'assets/header-avatar.png', ring: '#51BCB6', points: 465 },
  { name: 'Дарья Ким', status: 'Активист', avatar: 'assets/avatar.png', ring: '#FC8507', points: 390 },
  { name: 'Егор Соколов', status: 'Автор Клуба', avatar: 'assets/header-avatar.png', ring: '#449AFF', points: 345 },
  { name: 'Ольга Белова', status: 'Энтузиаст', avatar: 'assets/avatar.png', ring: '#3DBE8C', points: 290 },
  { name: 'Илья Новиков', status: 'Автор Клуба', avatar: 'assets/header-avatar.png', ring: '#E85D4C', points: 260 },
  { name: 'Кирилл Савин', status: 'Энтузиаст', avatar: 'assets/header-avatar.png', ring: '#51BCB6', points: 215 },
  { name: 'Анна Лебедева', status: 'Участник', avatar: 'assets/avatar.png', ring: '#9C72FF', points: 180 },
  { name: 'Денис Орлов', status: 'Энтузиаст', avatar: 'assets/header-avatar.png', ring: '#449AFF', points: 140 },
  { name: 'Никита Громов', status: 'Участник', avatar: 'assets/header-avatar.png', ring: '#64748B', points: 110 },
  { name: 'Павел Тарасов', status: 'Участник', avatar: 'assets/header-avatar.png', ring: '#51BCB6', points: 85 },
  { name: 'Вероника Ли', status: 'Участник', avatar: 'assets/avatar.png', ring: '#3DBE8C', points: 60 },
  { name: 'Артём Беляев', status: 'Наблюдатель', avatar: 'assets/header-avatar.png', ring: '#64748B', points: 35 }
];

function formatSpacedNumber(num) {
  return String(Math.round(num)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function getCurrentAuthorStatus() {
  let current = AUTHOR_STATUSES[0];
  for (const st of AUTHOR_STATUSES) {
    if (authorProgression.karma >= st.minKarma) current = st;
  }
  const next = AUTHOR_STATUSES.find(st => st.level === current.level + 1) || null;
  return { current, next };
}

function getCurrentSector() {
  return CLUB_SECTORS.find(s => s.id === authorProgression.sectorId) || CLUB_SECTORS[2];
}

function getSortedSectorLeaderboard() {
  const { current } = getCurrentAuthorStatus();
  const me = {
    name: authorState.name || 'Isaac Clarke',
    status: current.title,
    avatar: authorState.avatar || 'assets/avatar-overlay.png',
    ring: authorState.ring || '#FC8507',
    points: authorProgression.weeklyPoints,
    isMe: true
  };
  const rows = [...SECTOR_PEERS, me].sort((a, b) => b.points - a.points);
  const myRank = rows.findIndex(r => r.isMe) + 1;
  return { rows, myRank };
}

function openAuthorStatusModal() {
  closeModal();
  const { current, next } = getCurrentAuthorStatus();
  const prevMin = current.minKarma;
  const nextMin = next ? next.minKarma : current.minKarma;
  const span = Math.max(1, nextMin - prevMin);
  const pct = next ? Math.min(100, Math.max(0, Math.round(((authorProgression.karma - prevMin) / span) * 100))) : 100;
  const leftKarma = next ? Math.max(0, next.minKarma - authorProgression.karma) : 0;

  el.modalBackdrop.hidden = false;
  syncOverlayScrollLock();
  el.modalDialog.className = 'modal sector-rating-modal';
  el.modalDefaultHead.hidden = false;
  el.modalTitle.textContent = 'Рейтинг автора';
  el.modalSubtitle.textContent = 'Постоянный ранг за публикации, ответы в «Вопрос-ответ» и награды.';

  const stepsDotsHtml = AUTHOR_STATUSES.map(st =>
    `<i class="${st.level <= current.level ? 'is-lit' : ''}"></i>`
  ).join('');
  const pubLabel = pluralRu(authorProgression.publications, 'публикация', 'публикации', 'публикаций');
  const qaLabel = pluralRu(authorProgression.qaSolutions, 'решение Q&amp;A', 'решения Q&amp;A', 'решений Q&amp;A');
  const crestSvg = `
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="dnsStatusShieldGrad" x1="4" y1="2" x2="20" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#ffd27d"/>
          <stop offset="55%" stop-color="#ffa133"/>
          <stop offset="100%" stop-color="#fc8507"/>
        </linearGradient>
      </defs>
      <path d="M12 2.2L4.5 5.4v5.7c0 5.1 3.2 9.4 7.5 10.9 4.3-1.5 7.5-5.8 7.5-10.9V5.4L12 2.2Z" fill="url(#dnsStatusShieldGrad)" fill-opacity="0.22" stroke="url(#dnsStatusShieldGrad)" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M12 7.2l1.35 2.74 3.02.44-2.18 2.13.52 3.01L12 14.1l-2.71 1.42.52-3.01-2.18-2.13 3.02-.44L12 7.2Z" fill="url(#dnsStatusShieldGrad)"/>
    </svg>
  `;
  const pubIconSvg = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg>';
  const qaIconSvg = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/><path d="m9 10 2 2 4-4"/></svg>';
  const streakIconSvg = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>';

  el.modalBody.innerHTML = `
    <div class="dns-status-hero">
      <div class="dns-status-hero-top">
        <div class="dns-status-heading">
          <h4 class="dns-status-title">${current.title}</h4>
          <p class="dns-status-sub">${current.perk}</p>
        </div>
        <div class="dns-status-karma">
          <img src="assets/diamond.svg" alt="" width="18" height="18" />
          <strong>${formatSpacedNumber(authorProgression.karma)}</strong>
          <span>кармы</span>
        </div>
      </div>

      <div class="dns-status-progress">
        <div class="dns-status-progress-head">
          <span>${next ? `До рейтинга <b>«${next.title}»</b>` : 'Максимальный рейтинг достигнут'}</span>
          <strong>${next ? `ещё ${formatSpacedNumber(leftKarma)}` : '100%'}</strong>
        </div>
        <div class="dns-status-track"><i style="width:${Math.max(pct, next ? 6 : 100)}%"></i></div>
      </div>

      <div class="dns-status-stats">
        <div class="dns-status-stat">
          <span class="dns-status-stat-ico is-orange">${pubIconSvg}</span>
          <div class="dns-status-stat-txt">
            <strong>${authorProgression.publications}</strong>
            <span>${pubLabel}</span>
          </div>
        </div>
        <div class="dns-status-stat">
          <span class="dns-status-stat-ico is-teal">${qaIconSvg}</span>
          <div class="dns-status-stat-txt">
            <strong>${authorProgression.qaSolutions}</strong>
            <span>${qaLabel}</span>
          </div>
        </div>
        <div class="dns-status-stat">
          <span class="dns-status-stat-ico is-violet">${streakIconSvg}</span>
          <div class="dns-status-stat-txt">
            <strong>${authorProgression.streakDays} дн.</strong>
            <span>подряд в Клубе</span>
          </div>
        </div>
      </div>
    </div>

    <div class="dns-modal-scroll">
      <div class="status-tier-list">
        ${AUTHOR_STATUSES.map(st => {
          const isCurrent = st.level === current.level;
          const isUnlocked = authorProgression.karma >= st.minKarma;
          const badgeHtml = typeof renderKarmaStatusIconHtml === 'function'
            ? renderKarmaStatusIconHtml(st.title)
            : `<span class="dns-row-num">${st.level}</span>`;
          return `
            <div class="status-tier-card${isCurrent ? ' is-active' : ''}${isUnlocked ? ' is-unlocked' : ' is-locked'}">
              <div class="status-tier-badge">${badgeHtml}</div>
              <div class="status-tier-main">
                <div class="status-tier-head">
                  <div class="status-tier-title-row">
                    <strong>${st.title}</strong>
                    ${isCurrent ? '<span class="status-tier-current">Текущий</span>' : (isUnlocked ? '<span class="status-tier-done">Открыт</span>' : '')}
                  </div>
                  <span class="status-tier-karma">${formatSpacedNumber(st.minKarma)} кармы</span>
                </div>
                <p class="status-tier-cond">${st.condition}</p>
                <div class="status-tier-perk">${st.perk}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function openSectorLeaderboardModal() {
  closeModal();
  const sector = getCurrentSector();
  const sectorIdx = CLUB_SECTORS.findIndex(s => s.id === sector.id);
  const nextSector = CLUB_SECTORS[sectorIdx + 1] || null;
  const prevSector = CLUB_SECTORS[sectorIdx - 1] || null;
  const { rows, myRank } = getSortedSectorLeaderboard();

  el.modalBackdrop.hidden = false;
  syncOverlayScrollLock();
  el.modalDialog.className = 'modal sector-rating-modal';
  el.modalDefaultHead.hidden = false;
  el.modalTitle.textContent = sector.fullName;
  el.modalSubtitle.textContent = `Ваше место: #${myRank} · До конца недели: 2д 14ч`;

  const demoteStartRank = sector.demoteBottom > 0 ? rows.length - sector.demoteBottom + 1 : 999;
  let activeTab = 'board';

  function renderSectorModal() {
    const rewardExtra = sector.rewardNote.replace(/^\+\d+\s*кармы\s*(?:и\s*)?/i, '').trim();
    const boardHtml = `
      <div class="dns-sector-reward-bar">
        <div class="dns-reward-left">
          <span class="section-icon dns-reward-icon"><img src="assets/trophy.svg" alt="" width="18" height="18" /></span>
          <div>
            <strong>Награда за топ-3 недели</strong>
            <span>Начисляется в конце недели</span>
          </div>
        </div>
        <div class="dns-reward-right">
          <span class="points"><img src="assets/diamond.svg" alt="" width="16" height="16" />+${sector.rewardKarma}</span>
          ${rewardExtra ? `<span class="top-pill">${rewardExtra}</span>` : ''}
        </div>
      </div>
      <div class="dns-modal-scroll">
        <div class="dns-board-list">
          ${rows.map((r, i) => {
            const rank = i + 1;
            const isPromote = sector.promoteTop > 0 && rank <= sector.promoteTop;
            const isDemote = rank >= demoteStartRank;
            const showPromoteEnd = sector.promoteTop > 0 && rank === sector.promoteTop + 1;
            const showDemoteStart = sector.demoteBottom > 0 && rank === demoteStartRank;
            return `
              ${showPromoteEnd ? `<div class="dns-zone-note is-up">▲ Выше — зона перехода в «${nextSector.shortName}»</div>` : ''}
              ${showDemoteStart ? `<div class="dns-zone-note is-down">▼ Ниже — зона перехода в «${prevSector.shortName}»</div>` : ''}
              <div class="dns-board-row${r.isMe ? ' is-me' : ''}">
                <span class="dns-board-rank${isPromote ? ' is-up' : ''}${isDemote ? ' is-down' : ''}">${rank}</span>
                ${renderAuthorMiniAvatar(36, r.ring, r.avatar)}
                <div class="dns-board-user">
                  <strong>${r.name}${r.isMe ? ' (Вы)' : ''}</strong>
                  <span>${r.status}</span>
                </div>
                <span class="points dns-board-xp">${r.points} XP</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    const rulesHtml = `
      <div class="dns-modal-scroll">
        <div class="rules-list" style="margin-bottom:14px;">
          ${CLUB_SECTORS.map((s, idx) => {
            const isCurrent = s.id === sector.id;
            return `
              <div class="dns-list-row${isCurrent ? ' is-active' : ''}${idx > sectorIdx ? ' is-muted' : ''}">
                <span class="dns-sector-dot" style="background:${s.accent}"></span>
                <div class="dns-row-main">
                  <div class="dns-row-head">
                    <strong>${s.fullName}</strong>
                    <span class="ghost-pill">${s.rewardNote}</span>
                  </div>
                  <p class="dns-row-desc">${s.promoteTop ? `Топ-${s.promoteTop} вверх` : 'Высший сектор'} · ${s.demoteBottom ? `Нижние ${s.demoteBottom} вниз` : 'Без вылета'}</p>
                </div>
              </div>
            `;
          }).join('')}
        </div>
        <div class="dns-modal-summary" style="margin-bottom:0;">
          <strong style="font-size:14px;">Как начисляются очки недели (XP)</strong>
          <div class="tags" style="margin-top:8px;">
            <span class="tag">Обзор / статья · +100</span>
            <span class="tag">Пост · +40</span>
            <span class="tag">Решение в Q&amp;A · +60</span>
            <span class="tag">Комментарий с лайком · +10</span>
            <span class="tag">Серия заходов · +15/д</span>
          </div>
        </div>
      </div>
    `;

    el.modalBody.innerHTML = `
      <div class="tabs dns-modal-tabs" role="tablist">
        <button type="button" class="tab${activeTab === 'board' ? ' active' : ''}" data-sector-tab="board">Зачёт недели</button>
        <button type="button" class="tab${activeTab === 'rules' ? ' active' : ''}" data-sector-tab="rules">Секторы и правила</button>
      </div>
      ${activeTab === 'board' ? boardHtml : rulesHtml}
    `;

    el.modalBody.querySelectorAll('[data-sector-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.sectorTab;
        renderSectorModal();
      });
    });
  }

  renderSectorModal();
}
