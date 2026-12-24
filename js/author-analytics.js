/* ==================== AUTHOR ANALYTICS PAGE ==================== */
const authorAnalyticsState = {
  period: '30d',
  metric: 'views',
  sortBy: 'views'
};

const AUTHOR_ANALYTICS_DATA = {
  '7d': {
    label: '7 дней',
    kpis: {
      views: { value: 4820, delta: '+18%', up: true },
      likes: { value: 312, delta: '+12%', up: true },
      comments: { value: 64, delta: '+9%', up: true },
      subs: { value: 9, delta: '+28%', up: true, subNote: 'Всего: 71' }
    },
    funnel: { impressions: 32400, views: 4820, reads: 3180 },
    reactions: { up: 294, down: 18, shares: 41, bookmarks: 58 },
    audience: { subsPct: 38, newPct: 62 },
    karmaEarned: 185,
    labels: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
    series: {
      views: [490, 620, 740, 810, 690, 760, 710],
      likes: [34, 42, 48, 56, 44, 46, 42],
      comments: [6, 9, 11, 13, 8, 9, 8]
    },
    er: '7.8%',
    readTime: '3 мин 40 сек',
    postMult: 1,
    sources: [
      { name: 'Обзоры техники', pct: 46, color: '#fc8507' },
      { name: 'Игры и настолки', pct: 24, color: '#449aff' },
      { name: 'Warhammer 40 000', pct: 18, color: '#9c72ff' },
      { name: 'Коточетверг', pct: 12, color: '#3dbe8c' }
    ]
  },
  '30d': {
    label: '30 дней',
    kpis: {
      views: { value: 18450, delta: '+24%', up: true },
      likes: { value: 1248, delta: '+19%', up: true },
      comments: { value: 286, delta: '+15%', up: true },
      subs: { value: 27, delta: '+35%', up: true, subNote: 'Всего: 71' }
    },
    funnel: { impressions: 118500, views: 18450, reads: 12690 },
    reactions: { up: 1168, down: 80, shares: 164, bookmarks: 214 },
    audience: { subsPct: 34, newPct: 66 },
    karmaEarned: 640,
    labels: ['1–5', '6–10', '11–15', '16–20', '21–25', '26–30'],
    series: {
      views: [2410, 2980, 3420, 3190, 3640, 2810],
      likes: [162, 204, 238, 211, 249, 184],
      comments: [36, 45, 58, 49, 56, 42]
    },
    er: '8.3%',
    readTime: '4 мин 05 сек',
    postMult: 2.6,
    sources: [
      { name: 'Обзоры техники', pct: 49, color: '#fc8507' },
      { name: 'Игры и настолки', pct: 22, color: '#449aff' },
      { name: 'Warhammer 40 000', pct: 17, color: '#9c72ff' },
      { name: 'Коточетверг', pct: 12, color: '#3dbe8c' }
    ]
  },
  '90d': {
    label: '90 дней',
    kpis: {
      views: { value: 52900, delta: '+31%', up: true },
      likes: { value: 3680, delta: '+22%', up: true },
      comments: { value: 842, delta: '-4%', up: false },
      subs: { value: 54, delta: '+41%', up: true, subNote: 'Всего: 71' }
    },
    funnel: { impressions: 342000, views: 52900, reads: 37560 },
    reactions: { up: 3412, down: 268, shares: 472, bookmarks: 589 },
    audience: { subsPct: 29, newPct: 71 },
    karmaEarned: 1490,
    labels: ['Окт 1', 'Окт 2', 'Ноя 1', 'Ноя 2', 'Дек 1', 'Дек 2'],
    series: {
      views: [7200, 8150, 9300, 8950, 10200, 9100],
      likes: [490, 560, 645, 610, 725, 650],
      comments: [122, 134, 152, 146, 158, 130]
    },
    er: '8.5%',
    readTime: '4 мин 18 сек',
    postMult: 5.4,
    sources: [
      { name: 'Обзоры техники', pct: 52, color: '#fc8507' },
      { name: 'Игры и настолки', pct: 20, color: '#449aff' },
      { name: 'Warhammer 40 000', pct: 16, color: '#9c72ff' },
      { name: 'Коточетверг', pct: 12, color: '#3dbe8c' }
    ]
  },
  all: {
    label: 'Всё время',
    kpis: {
      views: { value: 148200, delta: '+112%', up: true },
      likes: { value: 9840, delta: '+88%', up: true },
      comments: { value: 2340, delta: '+64%', up: true },
      subs: { value: 71, delta: '+100%', up: true, subNote: 'За всё время' }
    },
    funnel: { impressions: 964000, views: 148200, reads: 103740 },
    reactions: { up: 9120, down: 720, shares: 1290, bookmarks: 1460 },
    audience: { subsPct: 26, newPct: 74 },
    karmaEarned: 2345,
    labels: ['Кв 1', 'Кв 2', 'Кв 3', 'Кв 4'],
    series: {
      views: [26400, 34800, 41200, 45800],
      likes: [1790, 2320, 2710, 3020],
      comments: [430, 550, 640, 720]
    },
    er: '8.2%',
    readTime: '4 мин 12 сек',
    postMult: 11.2,
    sources: [
      { name: 'Обзоры техники', pct: 51, color: '#fc8507' },
      { name: 'Игры и настолки', pct: 21, color: '#449aff' },
      { name: 'Warhammer 40 000', pct: 17, color: '#9c72ff' },
      { name: 'Коточетверг', pct: 11, color: '#3dbe8c' }
    ]
  }
};

function formatNumberSpaced(n) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function renderAuthorAnalyticsPage() {
  const container = el.viewAuthorAnalytics;
  if (!container) return;
  const isAuthor = authorState.mode === 'author';

  const data = AUTHOR_ANALYTICS_DATA[authorAnalyticsState.period] || AUTHOR_ANALYTICS_DATA['30d'];
  const metric = authorAnalyticsState.metric || 'views';
  const sortBy = authorAnalyticsState.sortBy || 'views';
  const metricLabels = {
    views: 'Просмотры',
    likes: 'Лайки',
    comments: 'Комментарии'
  };
  const metricColors = {
    views: 'linear-gradient(180deg, #ffab3b 0%, #fc8507 100%)',
    likes: 'linear-gradient(180deg, #fb7185 0%, #f43f5e 100%)',
    comments: 'linear-gradient(180deg, #60a5fa 0%, #3b82f6 100%)'
  };

  const series = data.series[metric] || data.series.views;
  const maxVal = Math.max(...series, 1);

  const ctrPct = ((data.funnel.views / Math.max(data.funnel.impressions, 1)) * 100).toFixed(1);
  const readRatioPct = Math.round((data.funnel.reads / Math.max(data.funnel.views, 1)) * 100);
  const totalReactions = data.reactions.up + data.reactions.down;
  const posPct = Math.round((data.reactions.up / Math.max(totalReactions, 1)) * 100);
  const negPct = 100 - posPct;

  const backIconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>`;

  const sortKeys = {
    views: '_views',
    likes: '_likes',
    comments: '_comments',
    bookmarks: '_bookmarks',
    readRatio: '_readRatio'
  };
  const postsList = [...AUTHOR_POSTS]
    .map((p, i) => {
      const likes = Math.round((p.votes + (p.reactions || 10)) * data.postMult);
      const comments = Math.round(p.comments * data.postMult);
      const views = Math.round((likes * 11.5 + comments * 18) * (p.pinned ? 1.35 : 1));
      const bookmarks = Math.round((likes * 0.18 + (p.pinned ? 12 : 4)) * (data.postMult * 0.65 + 0.35));
      const readRatio = Math.min(89, Math.max(54, 64 + (p.pinned ? 12 : 0) + ((i * 7) % 13)));
      const upRatio = Math.min(97, Math.max(82, 89 + ((i * 5) % 8)));
      return {
        ...p,
        _views: views,
        _likes: likes,
        _comments: comments,
        _bookmarks: bookmarks,
        _readRatio: readRatio,
        _upRatio: upRatio
      };
    })
    .sort((a, b) => (b[sortKeys[sortBy] || '_views'] || 0) - (a[sortKeys[sortBy] || '_views'] || 0));

  const nearAwards = AUTHOR_AWARDS
    .filter(a => !a.earned && !a.secret && a.progress && a.progress.total > 0)
    .map(a => ({ ...a, _pct: Math.round((a.progress.current / a.progress.total) * 100) }))
    .sort((a, b) => b._pct - a._pct)
    .slice(0, 3);

  const periods = [
    ['7d', '7 дней'],
    ['30d', '30 дней'],
    ['90d', '90 дней'],
    ['all', 'Всё время']
  ];

  const sortOptions = isAuthor
    ? [
      ['views', 'Просмотры'],
      ['likes', 'Лайки'],
      ['comments', 'Комментарии'],
      ['bookmarks', 'Закладки'],
      ['readRatio', 'Дочитывания']
    ]
    : [
      ['views', 'Просмотры'],
      ['likes', 'Лайки'],
      ['comments', 'Комментарии']
    ];
  if (!isAuthor && !sortOptions.some(([id]) => id === authorAnalyticsState.sort)) {
    authorAnalyticsState.sort = 'views';
  }

  container.innerHTML = `
    <div class="an-topbar">
      <div class="an-title-group">
        <button type="button" class="icon-btn an-back-btn" id="anBackToAuthorBtn" title="Назад к профилю" aria-label="Назад к профилю">
          ${backIconSvg}
        </button>
        <h1 class="an-title">Аналитика</h1>
        ${!isAuthor ? '<span class="an-public-badge">Публичная статистика</span>' : ''}
      </div>

      <div class="an-periods" role="group" aria-label="Период статистики">
        ${periods.map(([id, label]) => `
          <button type="button" class="an-period-btn${authorAnalyticsState.period === id ? ' active' : ''}" data-an-period="${id}">${label}</button>
        `).join('')}
      </div>
    </div>

    <section class="an-kpi-grid${isAuthor ? '' : ' is-public'}" aria-label="Ключевые показатели">
      <article class="an-kpi-card">
        <div class="an-kpi-head">
          <span>Просмотры</span>
          <span class="an-delta ${data.kpis.views.up ? 'is-up' : 'is-down'}">${data.kpis.views.delta}</span>
        </div>
        <strong class="an-kpi-val">${formatNumberSpaced(data.kpis.views.value)}</strong>
        ${isAuthor ? `<span class="an-kpi-sub">Уникальных читателей: ${formatNumberSpaced(data.kpis.views.value * 0.74)}</span>` : ''}
      </article>

      <article class="an-kpi-card">
        <div class="an-kpi-head">
          <span>Лайки и реакции</span>
          <span class="an-delta ${data.kpis.likes.up ? 'is-up' : 'is-down'}">${data.kpis.likes.delta}</span>
        </div>
        <strong class="an-kpi-val">${formatNumberSpaced(data.kpis.likes.value)}</strong>
        <span class="an-kpi-sub">Позитивных оценок: ${posPct}%</span>
      </article>

      <article class="an-kpi-card">
        <div class="an-kpi-head">
          <span>Комментарии</span>
          <span class="an-delta ${data.kpis.comments.up ? 'is-up' : 'is-down'}">${data.kpis.comments.delta}</span>
        </div>
        <strong class="an-kpi-val">${formatNumberSpaced(data.kpis.comments.value)}</strong>
        ${isAuthor ? `<span class="an-kpi-sub">В закладках: ${formatNumberSpaced(data.reactions.bookmarks)}</span>` : ''}
      </article>

      ${isAuthor ? `
      <article class="an-kpi-card">
        <div class="an-kpi-head">
          <span>Подписчики</span>
          <span class="an-delta ${data.kpis.subs.up ? 'is-up' : 'is-down'}">${data.kpis.subs.delta}</span>
        </div>
        <strong class="an-kpi-val">+${formatNumberSpaced(data.kpis.subs.value)}</strong>
        <span class="an-kpi-sub">${data.kpis.subs.subNote}</span>
      </article>
      ` : ''}
    </section>

    ${isAuthor ? `
    <section class="panel an-funnel-panel" aria-label="Воронка охвата">
      <div class="an-panel-head">
        <div>
          <h2>Воронка охвата</h2>
          <p>Как читатели доходят от показа в ленте до дочитывания статьи</p>
        </div>
      </div>
      <div class="an-funnel">
        <div class="an-funnel-step">
          <div class="an-funnel-label">Показы в ленте</div>
          <strong class="an-funnel-val">${formatNumberSpaced(data.funnel.impressions)}</strong>
          <div class="an-funnel-bar"><span style="width:100%;background:#94a3b8;"></span></div>
          <span class="an-funnel-note">100% охвата</span>
        </div>
        <div class="an-funnel-arrow" aria-hidden="true">→</div>
        <div class="an-funnel-step">
          <div class="an-funnel-label">Просмотры</div>
          <strong class="an-funnel-val">${formatNumberSpaced(data.funnel.views)}</strong>
          <div class="an-funnel-bar"><span style="width:${Math.min(100, Math.max(18, Number(ctrPct) * 2.5))}%;background:#fc8507;"></span></div>
          <span class="an-funnel-note is-accent">CTR ${ctrPct}%</span>
        </div>
        <div class="an-funnel-arrow" aria-hidden="true">→</div>
        <div class="an-funnel-step">
          <div class="an-funnel-label">Дочитывания</div>
          <strong class="an-funnel-val">${formatNumberSpaced(data.funnel.reads)}</strong>
          <div class="an-funnel-bar"><span style="width:${readRatioPct}%;background:#3dbe8c;"></span></div>
          <span class="an-funnel-note is-good">${readRatioPct}% дочитали</span>
        </div>
      </div>
    </section>

    <section class="panel an-chart-panel">
      <div class="an-panel-head">
        <div>
          <h2>Динамика охвата</h2>
          <p>Распределение показателя «${metricLabels[metric]}» за ${data.label.toLowerCase()}</p>
        </div>
        <div class="an-metric-switch" role="tablist" aria-label="Метрика графика">
          ${Object.entries(metricLabels).map(([id, label]) => `
            <button type="button" role="tab" aria-selected="${metric === id}" class="an-metric-btn${metric === id ? ' active' : ''}" data-an-metric="${id}">${label}</button>
          `).join('')}
        </div>
      </div>

      <div class="an-chart" role="img" aria-label="График: ${metricLabels[metric]}">
        <div class="an-bars" style="grid-template-columns: repeat(${series.length}, minmax(0, 1fr));">
          ${series.map((val, i) => {
            const hPct = Math.max(10, Math.round((val / maxVal) * 100));
            return `
              <div class="an-bar-col">
                <div class="an-bar-track">
                  <div class="an-bar-fill" style="height:${hPct}%;background:${metricColors[metric]};" title="${data.labels[i]}: ${formatNumberSpaced(val)}">
                    <span class="an-bar-val">${formatCompact(val)}</span>
                  </div>
                </div>
                <span class="an-bar-label">${data.labels[i]}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </section>
    ` : ''}

    <section class="panel an-table-panel">
      <div class="an-panel-head">
        <div>
          <h2>Публикации</h2>
          <p>Сравнение материалов за ${data.label.toLowerCase()}</p>
        </div>
        <div class="an-sort-pills" role="group" aria-label="Сортировка публикаций">
          ${sortOptions.map(([id, label]) => `
            <button type="button" class="an-sort-pill${sortBy === id ? ' active' : ''}" data-an-sort="${id}">${label}</button>
          `).join('')}
        </div>
      </div>

      <div class="an-table-wrap">
        <table class="an-table">
          <thead>
            <tr>
              <th>Материал</th>
              <th>Просмотры</th>
              ${isAuthor ? '<th>Дочитыв.</th>' : ''}
              <th>Лайки</th>
              <th>Коммент.</th>
              ${isAuthor ? '<th>Закладки</th>' : ''}
              <th>Рейтинг</th>
            </tr>
          </thead>
          <tbody>
            ${postsList.map(p => `
              <tr>
                <td>
                  <div class="an-table-post">
                    <img src="${p.image}" alt="" />
                    <div>
                      <strong>${escapeHtml(p.title)}</strong>
                      <span>${escapeHtml(p.tag)}</span>
                    </div>
                  </div>
                </td>
                <td class="an-num${sortBy === 'views' ? ' is-sorted' : ''}">${formatCompact(p._views)}</td>
                ${isAuthor ? `<td class="an-num${sortBy === 'readRatio' ? ' is-sorted' : ''}">${p._readRatio}%</td>` : ''}
                <td class="an-num${sortBy === 'likes' ? ' is-sorted' : ''}">${formatCompact(p._likes)}</td>
                <td class="an-num${sortBy === 'comments' ? ' is-sorted' : ''}">${formatCompact(p._comments)}</td>
                ${isAuthor ? `<td class="an-num${sortBy === 'bookmarks' ? ' is-sorted' : ''}">${formatCompact(p._bookmarks)}</td>` : ''}
                <td class="an-num"><span class="an-ratio-pill">${p._upRatio}%</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </section>

    ${isAuthor ? `
    <div class="split">
      <section class="panel an-list-panel">
        <div class="section-head">
          <h2>Реакции и вовлечённость</h2>
        </div>
        <div class="an-mini-stats">
          <div class="an-mini-stat">
            <span>ER</span>
            <strong>${data.er}</strong>
          </div>
          <div class="an-mini-stat">
            <span>Время чтения</span>
            <strong>${data.readTime}</strong>
          </div>
          <div class="an-mini-stat">
            <span>Репосты</span>
            <strong>${formatNumberSpaced(data.reactions.shares)}</strong>
          </div>
        </div>
        <div class="an-ratio-block">
          <div class="an-source-top">
            <span>Апвоуты: <strong>${formatNumberSpaced(data.reactions.up)}</strong> (${posPct}%)</span>
            <span>Даунвоуты: <strong>${formatNumberSpaced(data.reactions.down)}</strong> (${negPct}%)</span>
          </div>
          <div class="an-split-bar">
            <span class="is-pos" style="width:${posPct}%;"></span>
            <span class="is-neg" style="width:${negPct}%;"></span>
          </div>
        </div>
        <div class="an-awards-progress">
          <div class="an-awards-head">
            <h3>Ближайшие награды</h3>
            <span class="an-karma-pill">
              <img src="assets/diamond.svg" alt="" width="14" height="14" />
              +${formatNumberSpaced(data.karmaEarned)} за период
            </span>
          </div>
          ${nearAwards.length ? nearAwards.map(a => `
            <button type="button" class="an-award-row" data-open-award="${a.id}">
              ${NICK_BADGE_ICONS[a.id] ? renderNickBadgeIcon(a.id, 'is-xs') : ''}
              <div class="an-award-meta">
                <div class="an-source-top">
                  <strong>${escapeHtml(a.title)}</strong>
                  <span>${a.progress.current} / ${a.progress.total}</span>
                </div>
                <div class="an-source-bar">
                  <span style="width:${a._pct}%;background:#9c72ff;"></span>
                </div>
              </div>
            </button>
          `).join('') : `<span class="an-kpi-sub">Все награды с прогрессом уже получены!</span>`}
        </div>
      </section>

      <section class="panel an-list-panel">
        <div class="section-head">
          <h2>Аудитория</h2>
        </div>
        <div class="an-ratio-block">
          <div class="an-source-top">
            <span>Новые читатели: <strong>${data.audience.newPct}%</strong></span>
            <span>Подписчики: <strong>${data.audience.subsPct}%</strong></span>
          </div>
          <div class="an-split-bar">
            <span class="is-new" style="width:${data.audience.newPct}%;"></span>
            <span class="is-subs" style="width:${data.audience.subsPct}%;"></span>
          </div>
        </div>
        <div class="an-sources">
          <h3>Откуда приходят читатели</h3>
          ${data.sources.map(s => `
            <div class="an-source-row">
              <div class="an-source-top">
                <span>${s.name}</span>
                <strong>${s.pct}%</strong>
              </div>
              <div class="an-source-bar">
                <span style="width:${s.pct}%;background:${s.color};"></span>
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    </div>
    ` : ''}
  `;

  document.getElementById('anBackToAuthorBtn').addEventListener('click', () => {
    setView('author');
  });
  container.querySelectorAll('[data-an-period]').forEach(btn => {
    btn.addEventListener('click', () => {
      authorAnalyticsState.period = btn.dataset.anPeriod;
      renderAuthorAnalyticsPage();
    });
  });
  container.querySelectorAll('[data-an-metric]').forEach(btn => {
    btn.addEventListener('click', () => {
      authorAnalyticsState.metric = btn.dataset.anMetric;
      renderAuthorAnalyticsPage();
    });
  });
  container.querySelectorAll('[data-an-sort]').forEach(btn => {
    btn.addEventListener('click', () => {
      authorAnalyticsState.sortBy = btn.dataset.anSort;
      renderAuthorAnalyticsPage();
    });
  });
}
