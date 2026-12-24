/* ==================== ARTICLE VIEW & COMMENTS INTEGRATION ==================== */
let commentsWidgetHandle = null;
let articleActionsHandle = null;

const ARTICLE_CONTENTS = {
  'a-intel': {
    clubId: 'chip',
    date: '5 д.',
    readTime: '4 мин чтения',
    views: '14.2k',
    caption: 'Концептуальный рендер десктопных процессоров Intel Nova Lake-S с увеличенным кешем bLLC.',
    lead: 'По данным инсайдеров Wccftech, Intel планирует выпустить игровые процессоры линейки Nova Lake-S с расширенным кешем bLLC объёмом до 144 МБ раньше остальных конфигураций — в качестве прямого ответа на линейку AMD Ryzen X3D.',
    tags: ['#Intel', '#Nova Lake-S', '#Процессоры', '#Кеш bLLC', '#Железо'],
    specs: [
      { label: 'Объём bLLC', value: 'до 144 МБ', note: 'игровые SKU' },
      { label: 'Архитектура', value: 'Coyote Cove', note: '+ E-ядра Arctic Wolf' },
      { label: 'Платформа', value: 'LGA 1954', note: 'поддержка DDR5-8000+' }
    ],
    bodyHtml: `
      <p>Речь идёт о стартовых игровых модификациях, в которых дополнительный уровень последнего кеша (big Last Level Cache) должен резко снизить задержки обращения к памяти в процессорозависимых играх и симуляторах. В утечке утверждается, что первые инженерные образцы уже проходят внутреннюю валидацию у партнёров по материнским платам.</p>
      <h2>Что известно о конфигурациях ядер</h2>
      <p>Ожидается, что флагманские игровые модели получат гибридную компоновку с упором на высокочастотные производительные ядра, при этом наиболее востребованным у геймеров может стать средний SKU с одним вычислительным тайлом и увеличенным кешем — без лишнего энергопотребления и перегрева под воздухом.</p>
      <blockquote class="article-quote">Какого-то заметного прироста стоит ждать только от процессоров Razor Lake и P-ядер Griffin Cove.</blockquote>
      <p>При этом ряд аналитиков настроены скептически: часть энтузиастов считает, что реальный скачок однопоточной производительности принесёт лишь следующее поколение после Nova Lake-S. Пока же открытым остаётся вопрос цены, доступности новых плат LGA 1954 и того, сможет ли Intel удержать теплопакет в разумных рамках.</p>
      <h2>Чего ждать игрокам и сборщикам</h2>
      <p>Если утечка подтвердится, в конце следующего цикла нас ждёт серьёзная конкуренция в сегменте игровых ПК. Пользователям на текущих платформах вряд ли стоит спешить с апгрейдом до первых независимых тестов в играх с высоким FPS и рабочих задачах — именно они покажут, насколько эффективно работает bLLC вне синтетических бенчмарков.</p>
    `
  }
};

function findLinkedClubPost(authorPost) {
  if (!authorPost) return null;
  for (const club of CLUBS) {
    const match = club.posts.find(
      cp => cp.title === authorPost.title || (authorPost.id === 'a-intel' && cp.id === 'intel')
    );
    if (match) return { club, post: match };
  }
  return null;
}

function getArticlePost(postId = state.activeArticleId) {
  return AUTHOR_POSTS.find(p => p.id === postId) || AUTHOR_POSTS[0];
}

function renderArticleReactionsListHtml(post) {
  const emojis = ensurePostEmojis(post);
  const activeList = emojis.filter(e => (e.count || 0) >= 1);
  const chipsHtml = activeList.map(item => {
    const art = DNS_EMOJI_ART_MAP[item.emoji];
    const iconHtml = art
      ? `<span class="article-react-icon${art.isLike ? ' is-like-thumb' : ''}"><img src="${art.src}" alt="${escapeHtml(art.label)}" /></span>`
      : `<span class="article-react-icon">${escapeHtml(item.emoji)}</span>`;
    const label = art ? art.label : item.emoji;
    return `<button type="button" class="react article-react-chip${item.active ? ' is-user-active' : ''}" data-article-emoji-toggle="${escapeHtml(item.emoji)}" aria-pressed="${item.active ? 'true' : 'false'}" aria-label="${escapeHtml(label)}: ${item.count}" title="${escapeHtml(label)}">${iconHtml}<span class="article-react-count">${formatCompact(item.count)}</span></button>`;
  }).join('');

  return `${chipsHtml}${renderEmptyReactionButtonHtml(`data-widget-react="article:${post.id}"`)}`;
}

function renderArticleActionsMarkup(post) {
  return `
    <div class="actions">
      ${renderArticleReactionsListHtml(post)}
      <button type="button" class="react" data-scroll-comments="1" aria-label="Перейти к комментариям">
        <img src="assets/chat.svg" alt="" width="20" height="20" />
        <span data-article-comment-count>${formatCompact(post.comments)}</span>
      </button>
    </div>
  `;
}

const reactionWallet = {
  coins: 1200,
  ownedPackIds: new Set(),
  activePack: 'all',
  justBoughtPackId: null
};

const DNS_WIDGET_EMOJIS = [
  { id: 'cool', emoji: '😎', name: 'Круто', src: 'assets/emojis/emoji-like.svg', isLike: true, pack: 'base' },
  { id: 'laugh', emoji: '😄', name: 'Смешно', src: 'assets/emojis/emoji-lol.png', isLike: false, pack: 'base' },
  { id: 'sad', emoji: '😢', name: 'Грустно', src: 'assets/emojis/emoji-sad.png', isLike: false, pack: 'base' },
  { id: 'shock', emoji: '😮', name: 'Удивление', src: 'assets/emojis/emoji-amaze.png', isLike: false, pack: 'base' },
  { id: 'angry', emoji: '😡', name: 'Злость', src: 'assets/emojis/emoji-angry.png', isLike: false, pack: 'base' },
  { id: 'goose', emoji: '🪿', name: 'Ну такое', src: 'assets/emojis/emoji-facepalm.png', isLike: false, pack: 'base' },
  { id: 'thumb', emoji: '👍', name: 'Лайк', pack: 'base' },
  { id: 'heart', emoji: '❤️', name: 'Нравится', pack: 'base' },
  { id: 'fire_base', emoji: '🔥', name: 'Огонь', pack: 'base' }
];

const DNS_AWARD_REACTIONS = [
  { id: 'aw_keyboard', emoji: '❤️‍🔥', name: 'Жар', awardId: 'keyboard', pack: 'awards' },
  { id: 'aw_feed_king', emoji: '👑', name: 'Корона', awardId: 'feed_king', pack: 'awards' },
  { id: 'aw_archmage', emoji: '🔮', name: 'Магия', awardId: 'archmage', pack: 'awards' },
  { id: 'aw_helper', emoji: '🛡️', name: 'Помощь', awardId: 'helper', pack: 'awards' },
  { id: 'aw_twilight', emoji: '🌙', name: 'Сумерки', awardId: 'twilight', pack: 'awards' },
  { id: 'aw_editor', emoji: '✍️', name: 'Перо', awardId: 'editor', pack: 'awards' },
  { id: 'aw_overclock', emoji: '🚀', name: 'Разгон', awardId: 'overclock', pack: 'awards' },
  { id: 'aw_oracle', emoji: '💎', name: 'Оракул', awardId: 'hardware_oracle', pack: 'awards' },
  { id: 'aw_ten', emoji: '🏆', name: 'Легенда', awardId: 'ten', pack: 'awards' },
  { id: 'aw_jack', emoji: '⚡', name: 'Искра', awardId: 'jack_of_all', pack: 'awards' }
];

const DNS_SHOP_PACKS = [
  {
    id: 'pack_hardware',
    title: 'Железо и ПК',
    icon: '🖥️',
    subtitle: 'Сборки, тесты и разгон',
    price: 320,
    emojis: [
      { id: 'hw_pc', emoji: '🖥️', name: 'Сборка' },
      { id: 'hw_gear', emoji: '⚙️', name: 'Настройка' },
      { id: 'hw_ice', emoji: '🧊', name: 'Ледяной охлад' },
      { id: 'hw_temp', emoji: '🌡️', name: 'Перегрев' },
      { id: 'hw_plug', emoji: '🔌', name: 'Питание' },
      { id: 'hw_floppy', emoji: '💾', name: 'Олдскул' },
      { id: 'hw_fps', emoji: '📈', name: 'Прирост FPS' },
      { id: 'hw_tool', emoji: '🛠️', name: 'Апгрейд' }
    ]
  },
  {
    id: 'pack_gaming',
    title: 'Гейминг',
    icon: '🎮',
    subtitle: 'Катки, стримы и хайлайты',
    price: 350,
    emojis: [
      { id: 'gm_pad', emoji: '🎮', name: 'GG WP' },
      { id: 'gm_joy', emoji: '🕹️', name: 'Аркада' },
      { id: 'gm_boss', emoji: '👾', name: 'Боссфайт' },
      { id: 'gm_aim', emoji: '🎯', name: 'Хэдшот' },
      { id: 'gm_bomb', emoji: '💣', name: 'Имба' },
      { id: 'gm_salute', emoji: '🫡', name: 'Press F' },
      { id: 'gm_skull', emoji: '💀', name: 'Рип' },
      { id: 'gm_popcorn', emoji: '🍿', name: 'Смотрю стрим' }
    ]
  },
  {
    id: 'pack_cats',
    title: 'Коточетверг',
    icon: '🐱',
    subtitle: 'Пушистая инспекция Клуба',
    price: 300,
    emojis: [
      { id: 'ct_cat', emoji: '🐱', name: 'Мурлык' },
      { id: 'ct_smile', emoji: '😺', name: 'Довольный кот' },
      { id: 'ct_love', emoji: '😻', name: 'Котолюбовь' },
      { id: 'ct_shock', emoji: '🙀', name: 'Тыгыдык' },
      { id: 'ct_grump', emoji: '😾', name: 'Кусь' },
      { id: 'ct_paws', emoji: '🐾', name: 'Лапки' },
      { id: 'ct_yarn', emoji: '🧶', name: 'Клубок' },
      { id: 'ct_fish', emoji: '🐟', name: 'Вкусняшка' }
    ]
  },
  {
    id: 'pack_space',
    title: 'Киберкосмос',
    icon: '🛸',
    subtitle: 'Sci-Fi, нейросети и будущее',
    price: 400,
    emojis: [
      { id: 'sp_ufo', emoji: '🛸', name: 'НЛО' },
      { id: 'sp_bot', emoji: '🤖', name: 'Киборг' },
      { id: 'sp_alien', emoji: '👽', name: 'Пришелец' },
      { id: 'sp_planet', emoji: '🪐', name: 'Орбита' },
      { id: 'sp_galaxy', emoji: '🌌', name: 'Космос' },
      { id: 'sp_dna', emoji: '🧬', name: 'Технологии' },
      { id: 'sp_brain', emoji: '🧠', name: 'Мегамозг' },
      { id: 'sp_mind', emoji: '🤯', name: 'Взрыв мозга' }
    ]
  },
  {
    id: 'pack_tabletop',
    title: 'Варгеймы и лор',
    icon: '🎲',
    subtitle: 'Настолки, покрас и фэнтези',
    price: 380,
    emojis: [
      { id: 'tb_dice', emoji: '🎲', name: 'Критический 20' },
      { id: 'tb_swords', emoji: '⚔️', name: 'В бой' },
      { id: 'tb_dragon', emoji: '🐉', name: 'Дракон' },
      { id: 'tb_mage', emoji: '🧙', name: 'Магистр' },
      { id: 'tb_paint', emoji: '🎨', name: 'Покрас минек' },
      { id: 'tb_scroll', emoji: '📜', name: 'Знаток лора' },
      { id: 'tb_castle', emoji: '🏰', name: 'Крепость' },
      { id: 'tb_cheers', emoji: '🍻', name: 'Таверна' }
    ]
  }
];

const DNS_EMOJI_ART_MAP = {
  '😎': { src: 'assets/emojis/emoji-like.svg', isLike: true, label: 'Круто' },
  '😮': { src: 'assets/emojis/emoji-amaze.png', isLike: false, label: 'Удивление' },
  '😡': { src: 'assets/emojis/emoji-angry.png', isLike: false, label: 'Злость' },
  '😢': { src: 'assets/emojis/emoji-sad.png', isLike: false, label: 'Грустно' },
  '😄': { src: 'assets/emojis/emoji-lol.png', isLike: false, label: 'Смешно' },
  '🪿': { src: 'assets/emojis/emoji-facepalm.png', isLike: false, label: 'Ну такое' },
  '😒': { src: 'assets/emojis/emoji-facepalm.png', isLike: false, label: 'Ну такое' }
};

function isAwardReactionUnlocked(awardId) {
  const award = AUTHOR_AWARDS.find(a => a.id === awardId);
  return Boolean(award && award.earned);
}

function findLinkedAuthorPost(clubPost) {
  if (!clubPost) return null;
  return AUTHOR_POSTS.find(
    ap => ap.title === clubPost.title || (clubPost.id === 'intel' && ap.id === 'a-intel') || (clubPost.id === 'inwin' && ap.id === 'a-inwin') || (clubPost.id === 'asrock' && ap.id === 'a-asrock')
  ) || null;
}

function findWidgetPostByScope(scope, postId) {
  if (scope === 'author' || scope === 'article') {
    return AUTHOR_POSTS.find(p => p.id === postId) || null;
  }
  const club = getActiveClub();
  return club?.posts?.find(p => p.id === postId) || CLUBS.flatMap(c => c.posts).find(p => p.id === postId) || null;
}

function syncPostReactionsAcrossViews(sourcePost, emojis) {
  const total = emojis.reduce((sum, e) => sum + ((e.count || 0) > 0 ? e.count : 0), 0);
  sourcePost.emojis = emojis;
  sourcePost.reactions = total > 0 ? total : null;

  const linkedClub = findLinkedClubPost(sourcePost);
  if (linkedClub?.post && linkedClub.post !== sourcePost) {
    linkedClub.post.emojis = emojis.map(e => ({ ...e }));
    linkedClub.post.reactions = sourcePost.reactions;
  }
  const linkedAuthor = findLinkedAuthorPost(sourcePost);
  if (linkedAuthor && linkedAuthor !== sourcePost) {
    linkedAuthor.emojis = emojis.map(e => ({ ...e }));
    linkedAuthor.reactions = sourcePost.reactions;
  }
}

function ensurePostEmojis(post) {
  if (!post) return [];
  if (Array.isArray(post.emojis)) return post.emojis;

  // Check if linked post already initialized its emojis
  const linkedClub = findLinkedClubPost(post);
  if (linkedClub?.post && linkedClub.post !== post && Array.isArray(linkedClub.post.emojis)) {
    post.emojis = linkedClub.post.emojis.map(e => ({ ...e }));
    return post.emojis;
  }
  const linkedAuthor = findLinkedAuthorPost(post);
  if (linkedAuthor && linkedAuthor !== post && Array.isArray(linkedAuthor.emojis)) {
    post.emojis = linkedAuthor.emojis.map(e => ({ ...e }));
    return post.emojis;
  }

  if (post.id === 'a-intel' || post.id === 'intel') {
    post.emojis = [
      { id: 'ae_cool', emoji: '😎', count: 54, active: false },
      { id: 'ae_shock', emoji: '😮', count: 42, active: false },
      { id: 'ae_angry', emoji: '😡', count: 25, active: false }
    ];
    return post.emojis;
  }

  const total = Number(post.reactions) || 0;
  if (total >= 40) {
    const c1 = Math.ceil(total * 0.45);
    const c2 = Math.ceil(total * 0.35);
    const c3 = Math.max(1, total - c1 - c2);
    post.emojis = [
      { id: `ae_${post.id}_cool`, emoji: '😎', count: c1, active: false },
      { id: `ae_${post.id}_shock`, emoji: '😮', count: c2, active: false },
      { id: `ae_${post.id}_angry`, emoji: '😡', count: c3, active: false }
    ];
  } else if (total >= 25) {
    const c1 = Math.ceil(total * 0.6);
    const c2 = total - c1;
    post.emojis = [
      { id: `ae_${post.id}_cool`, emoji: '😎', count: c1, active: false },
      { id: `ae_${post.id}_shock`, emoji: '😮', count: c2, active: false }
    ];
  } else if (total > 0) {
    post.emojis = [
      { id: `ae_${post.id}_cool`, emoji: '😎', count: total, active: false }
    ];
  } else {
    post.emojis = [];
  }
  return post.emojis;
}

const EMPTY_REACTION_FACE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" class="rx-face react-empty-icon" aria-hidden="true"><g opacity="0.3" fill="#32353E"><circle cx="12" cy="11.75" r="9" stroke="#32353E" stroke-width="1.5" fill="none"/><circle cx="8.7" cy="9.89" r="1.26"/><circle cx="15.3" cy="9.89" r="1.26"/><path class="rx-mouth" d="M8.208 14.558 C7.608 13.55 9.024 12.722 9.672 13.622 C10.668 15.122 13.332 15.122 14.328 13.622 C14.976 12.722 16.392 13.55 15.792 14.558 C14.124 17.126 9.876 17.126 8.208 14.558 Z"/><path class="rx-fallback" display="none" d="M7.056 13.202 C7.008 12.83 7.188 12.614 7.572 12.614 C10.524 12.614 13.476 12.614 16.428 12.614 C16.812 12.614 16.992 12.83 16.944 13.202 C16.248 19.622 7.752 19.622 7.056 13.202 Z"/></g></svg>`;

function renderEmptyReactionButtonHtml(attrs) {
  return `<button type="button" class="react icon-only" ${attrs} aria-label="Добавить реакцию">${EMPTY_REACTION_FACE_SVG}</button>`;
}

function renderWidgetReactionPillHtml(post, scopePrefix) {
  const emojis = ensurePostEmojis(post);
  const activeList = emojis.filter(e => (e.count || 0) >= 1);
  if (!activeList.length) {
    return renderEmptyReactionButtonHtml(`data-widget-react="${scopePrefix}:${post.id}"`);
  }
  const total = activeList.reduce((sum, e) => sum + e.count, 0);
  const hasUserActive = activeList.some(e => e.active);
  const top3 = [...activeList].sort((a, b) => b.count - a.count).slice(0, 3);
  const iconsHtml = top3.map((item, idx) => {
    const art = DNS_EMOJI_ART_MAP[item.emoji];
    const emojiAttr = `data-emoji="${escapeHtml(item.emoji)}" style="--emoji-idx:${idx}"`;
    if (art) {
      return `<span class="react-emoji-item${art.isLike ? ' is-like-thumb' : ''}" ${emojiAttr}><img src="${art.src}" alt="${art.label}" /></span>`;
    }
    return `<span class="react-emoji-item" ${emojiAttr}>${escapeHtml(item.emoji)}</span>`;
  }).join('');

  return `<button type="button" class="react react-emoji-stack${hasUserActive ? ' is-user-active' : ''}" data-widget-react="${scopePrefix}:${post.id}" aria-label="Реакции: ${total}" title="Выбрать реакцию (${total})"><span class="react-emoji-icons">${iconsHtml}</span></button>`;
}

let cardEmojiPopoverEl = null;
let cardEmojiActiveTarget = null;
let cardEmojiAnchorBtn = null;

/* ==================== WIDGET REACTION FX (DNS CLUB STYLE) ==================== */
const widgetParticleState = {
  canvas: null,
  ctx: null,
  particles: [],
  animFrameId: null,
  resizeBound: false,
  artCache: new Map(),
  artPreloaded: false
};

function preloadWidgetEmojiArt(src) {
  if (!src) return null;
  if (widgetParticleState.artCache.has(src)) {
    return widgetParticleState.artCache.get(src);
  }
  const img = new Image();
  img.decoding = 'async';
  img.src = src;
  widgetParticleState.artCache.set(src, img);
  return img;
}

function preloadAllWidgetEmojiArt() {
  if (widgetParticleState.artPreloaded) return;
  widgetParticleState.artPreloaded = true;
  Object.values(DNS_EMOJI_ART_MAP).forEach(entry => {
    if (entry && entry.src) preloadWidgetEmojiArt(entry.src);
  });
}

function initWidgetParticlesCanvas() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  if (!widgetParticleState.canvas || !widgetParticleState.canvas.isConnected) {
    let canvas = document.getElementById('dns-widget-particles-canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'dns-widget-particles-canvas';
      canvas.className = 'dns-widget-particles-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(canvas);
    }
    widgetParticleState.canvas = canvas;
    widgetParticleState.ctx = canvas.getContext('2d');
    const resize = () => {
      if (!widgetParticleState.canvas) return;
      widgetParticleState.canvas.width = window.innerWidth;
      widgetParticleState.canvas.height = window.innerHeight;
    };
    if (!widgetParticleState.resizeBound) {
      window.addEventListener('resize', resize, { passive: true });
      widgetParticleState.resizeBound = true;
    }
    resize();
  }
  return Boolean(widgetParticleState.canvas && widgetParticleState.ctx);
}

function renderWidgetParticles() {
  const { canvas, ctx, particles } = widgetParticleState;
  if (!ctx || !canvas) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.rotation += p.vRot;
    p.life -= p.decay;

    if (p.life <= 0) {
      particles.splice(i, 1);
      continue;
    }

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);

    if (p.type === 'emoji') {
      const img = p.artSrc ? widgetParticleState.artCache.get(p.artSrc) : null;
      if (img && img.complete && img.naturalWidth > 0) {
        try {
          ctx.drawImage(img, -p.size / 2, -p.size / 2, p.size, p.size);
        } catch (_err) {
          ctx.font = `${p.size}px serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(p.char || '✨', 0, 0);
        }
      } else {
        ctx.font = `${p.size}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.char || '✨', 0, 0);
      }
    } else if (p.color) {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(0, 0, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  if (particles.length > 0) {
    widgetParticleState.animFrameId = requestAnimationFrame(renderWidgetParticles);
  } else {
    widgetParticleState.animFrameId = null;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

function launchWidgetReactionBurst(x, y, emojiChar, artSrc = null) {
  if (!initWidgetParticlesCanvas()) return;
  if (artSrc) preloadWidgetEmojiArt(artSrc);

  const colors = ['#FC8507', '#FFA319', '#06D6A0', '#118AB2', '#EF476F'];
  const { particles } = widgetParticleState;
  const wasEmpty = particles.length === 0;

  // 2-3 physics-driven mini-emojis
  const emojiCount = 2 + Math.floor(Math.random() * 2);
  for (let i = 0; i < emojiCount; i++) {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.6;
    const speed = 3.5 + Math.random() * 3.5;
    particles.push({
      type: 'emoji',
      char: emojiChar,
      artSrc,
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      gravity: 0.16,
      rotation: (Math.random() - 0.5) * 0.4,
      vRot: (Math.random() - 0.5) * 0.08,
      size: 16 + Math.random() * 5,
      life: 1,
      decay: 0.02 + Math.random() * 0.015
    });
  }

  // 6-7 colored sparks
  const sparkCount = 6 + Math.floor(Math.random() * 2);
  for (let i = 0; i < sparkCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 4;
    particles.push({
      type: 'dot',
      color: colors[Math.floor(Math.random() * colors.length)],
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1,
      gravity: 0.12,
      rotation: 0,
      vRot: 0,
      size: 2.5 + Math.random() * 2,
      life: 1,
      decay: 0.025 + Math.random() * 0.02
    });
  }

  if (wasEmpty && !widgetParticleState.animFrameId) {
    widgetParticleState.animFrameId = requestAnimationFrame(renderWidgetParticles);
  }
}

function triggerJellyAnimation(targetEl, cls = 'dns-widget-jelly', fallbackMs = 560) {
  if (!targetEl) return;
  targetEl.classList.remove(cls);
  void targetEl.offsetWidth;
  targetEl.classList.add(cls);
  const cleanup = () => targetEl.classList.remove(cls);
  targetEl.addEventListener('animationend', cleanup, { once: true });
  setTimeout(cleanup, fallbackMs);
}

function spawnWidgetShockwave(containerEl) {
  if (!containerEl) return;
  const ring = document.createElement('span');
  ring.className = 'dns-widget-shockwave-ring';
  ring.setAttribute('aria-hidden', 'true');
  containerEl.appendChild(ring);
  setTimeout(() => ring.remove(), 600);
}

function spawnWidgetGhostEmoji(centerX, centerY, emojiChar, artSrc = null) {
  if (typeof document === 'undefined') return;
  const ghost = document.createElement('div');
  ghost.className = 'dns-widget-ghost-emoji';
  ghost.setAttribute('aria-hidden', 'true');
  if (artSrc) {
    const img = document.createElement('img');
    img.src = artSrc;
    img.alt = '';
    ghost.appendChild(img);
  } else {
    ghost.textContent = emojiChar;
  }
  ghost.style.left = `${centerX}px`;
  ghost.style.top = `${centerY}px`;
  document.body.appendChild(ghost);
  setTimeout(() => ghost.remove(), 800);
}

function findWidgetReactButton(scope, postId) {
  const key = `${scope}:${postId}`;
  const nodes = document.querySelectorAll('[data-widget-react]');
  for (const node of nodes) {
    if (node.dataset.widgetReact === key) return node;
  }
  return null;
}

function playPillWaveAnimation(btn) {
  if (!btn) return;
  const items = btn.querySelectorAll('.react-emoji-item');
  if (items.length) {
    items.forEach(item => triggerJellyAnimation(item, 'dns-widget-jelly', 680));
    return;
  }
  const emptyIcon = btn.querySelector('.react-empty-icon');
  if (emptyIcon) {
    triggerJellyAnimation(emptyIcon, 'dns-widget-jelly', 560);
  }
}

function handlePostReactionAfterToggle(pop, post, scope, emojiChar, emojiId, clickOriginRect, activated) {
  renderCardEmojiPopoverContent(pop, post);

  const liveAnchor = findWidgetReactButton(scope, post.id);
  if (liveAnchor) {
    cardEmojiAnchorBtn = liveAnchor;
    liveAnchor.classList.add('is-open');
    positionCardEmojiPopover(pop, liveAnchor);
  }

  if (!activated) return;

  const artSrc = DNS_EMOJI_ART_MAP[emojiChar]?.src || null;

  // 1. Animate freshly rendered option inside popover
  const optButtons = pop.querySelectorAll('[data-card-emoji-pick]');
  let newOptBtn = null;
  for (const btn of optButtons) {
    if ((emojiId && btn.dataset.emojiId === emojiId) || btn.dataset.cardEmojiPick === emojiChar) {
      newOptBtn = btn;
      break;
    }
  }
  if (newOptBtn) {
    const newIcon = newOptBtn.querySelector('.card-emoji-opt-icon');
    const newCount = newOptBtn.querySelector('.cep-opt-count');
    triggerJellyAnimation(newIcon, 'dns-widget-jelly', 560);
    if (newCount) triggerJellyAnimation(newCount, 'dns-widget-count-bump', 420);
    spawnWidgetShockwave(newOptBtn);
  }

  // 2. Floating ghost emoji + canvas particle burst from clicked option origin
  const originRect = clickOriginRect || newOptBtn?.getBoundingClientRect();
  if (originRect) {
    const cx = originRect.left + originRect.width / 2;
    const cy = originRect.top + originRect.height / 2;
    spawnWidgetGhostEmoji(cx, cy, emojiChar, artSrc);
    launchWidgetReactionBurst(cx, cy, emojiChar, artSrc);
  }

  // 3. Animate the updated reaction pill on the article/post card
  if (liveAnchor) {
    const emojiItems = liveAnchor.querySelectorAll('.react-emoji-item');
    let matchingItem = null;
    for (const item of emojiItems) {
      if (item.dataset.emoji === emojiChar) {
        matchingItem = item;
        break;
      }
    }
    const targetForJelly = matchingItem || liveAnchor.querySelector('.react-emoji-icons') || liveAnchor;
    triggerJellyAnimation(targetForJelly, 'dns-widget-jelly', 680);
    spawnWidgetShockwave(matchingItem || liveAnchor);
  }
}

function applyEmojiToggleToPost(post, emojiChar, scope) {
  const list = ensurePostEmojis(post).map(item => ({ ...item }));
  const existing = list.find(item => item.emoji === emojiChar);
  let activated = false;
  if (existing) {
    existing.active = !existing.active;
    existing.count = Math.max(0, existing.count + (existing.active ? 1 : -1));
    activated = existing.active;
  } else {
    list.push({
      id: `ae_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      emoji: emojiChar,
      count: 1,
      active: true
    });
    activated = true;
  }
  const cleaned = list.filter(item => item.count > 0 || item.active);
  syncPostReactionsAcrossViews(post, cleaned);
  if (scope === 'author') {
    renderAuthorPage();
  } else if (state.view === 'community') {
    renderCommunityPage();
  }
  if (state.view === 'article' && post.id === getArticlePost().id) {
    const footerActionsEl = document.getElementById('articleFooterActions');
    if (footerActionsEl) footerActionsEl.innerHTML = renderArticleActionsMarkup(post);
  }
  return { activated, emojis: cleaned };
}

function renderCardEmojiPopoverContent(pop, post) {
  const prevScroll = pop.querySelector('.cep-scroll');
  const prevScrollTop = prevScroll ? prevScroll.scrollTop : 0;

  const emojis = ensurePostEmojis(post);
  let activePack = reactionWallet.activePack || 'all';
  const selectedOwnedPack = DNS_SHOP_PACKS.find(
    p => p.id === activePack && reactionWallet.ownedPackIds.has(p.id)
  );
  if (activePack !== 'all' && activePack !== 'base' && activePack !== 'awards' && activePack !== 'shop' && !selectedOwnedPack) {
    activePack = 'all';
    reactionWallet.activePack = 'all';
  }

  const lockSvg = `<svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="2"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>`;

  const renderOpt = (opt, status = 'unlocked', metaText = '', extraAttrs = '') => {
    const existing = emojis.find(e => e.emoji === opt.emoji);
    const count = existing ? existing.count : 0;
    const isActive = Boolean(existing && existing.active);
    const isLocked = status === 'locked';
    const isPackLocked = status === 'pack-locked';
    const iconHtml = opt.src
      ? `<img src="${opt.src}" alt="${escapeHtml(opt.name)}" />`
      : escapeHtml(opt.emoji);

    const badgeHtml = isLocked
      ? `<span class="cep-opt-lock">${lockSvg}</span>`
      : !isPackLocked && count > 0
        ? `<span class="cep-opt-count">${formatCompact(count)}</span>`
        : '';

    return `
      <button type="button"
        class="card-emoji-opt${isActive ? ' is-active' : ''}${isLocked ? ' is-locked' : ''}${isPackLocked ? ' is-pack-locked' : ''}"
        data-card-emoji-pick="${isLocked || isPackLocked ? '' : opt.emoji}"
        data-emoji-pack="${opt.pack}"
        data-emoji-id="${opt.id}"
        ${isLocked || isPackLocked ? `data-locked-title="${escapeHtml(opt.name)}" data-locked-tip="${escapeHtml(metaText)}"` : `title="${escapeHtml(metaText || opt.name)}"`}
        ${extraAttrs}
        aria-label="${escapeHtml(metaText || opt.name)}">
        <span class="card-emoji-opt-icon${opt.isLike ? ' is-like-thumb' : ''}">${iconHtml}</span>
        ${badgeHtml}
      </button>
    `;
  };

  const renderShopPackCard = pack => {
    const owned = reactionWallet.ownedPackIds.has(pack.id);
    const justBought = reactionWallet.justBoughtPackId === pack.id;
    const actionHtml = owned
      ? `<span class="cep-pack-owned-badge">✓ Куплен</span>`
      : `<button type="button" class="cep-pack-buy-btn" data-buy-emoji-pack="${pack.id}" title="Купить пак «${escapeHtml(pack.title)}» за ${pack.price} клубкоинов"><span>Купить</span><span class="cep-pack-buy-price"><img src="assets/coin.svg" alt="" width="13" height="13" />${pack.price}</span></button>`;

    return `
      <div class="cep-pack-card${owned ? ' is-owned-pack' : ' is-locked-pack'}${justBought ? ' is-just-bought' : ''}" data-pack-card="${pack.id}">
        <div class="cep-pack-head">
          <div class="cep-pack-info">
            <span class="cep-pack-icon" aria-hidden="true">${pack.icon}</span>
            <div class="cep-pack-meta">
              <div class="cep-pack-name">${escapeHtml(pack.title)}</div>
              <div class="cep-pack-sub">${escapeHtml(pack.subtitle)} · ${pack.emojis.length}</div>
            </div>
          </div>
          ${actionHtml}
        </div>
        <div class="cep-grid cep-pack-grid">
          ${pack.emojis.map(item => {
            const opt = { ...item, pack: pack.id };
            const tip = owned
              ? `${item.name} — из пака «${pack.title}»`
              : `Откроется при покупке пака «${pack.title}» за ${pack.price} клубкоинов`;
            return renderOpt(
              opt,
              owned ? 'unlocked' : 'pack-locked',
              tip,
              owned ? '' : `data-pack-locked="${pack.id}"`
            );
          }).join('')}
        </div>
      </div>
    `;
  };

  const awardItemsSorted = [...DNS_AWARD_REACTIONS].sort((a, b) => {
    return (isAwardReactionUnlocked(b.awardId) ? 1 : 0) - (isAwardReactionUnlocked(a.awardId) ? 1 : 0);
  });

  const ownedPacks = DNS_SHOP_PACKS.filter(p => reactionWallet.ownedPackIds.has(p.id));
  const sections = [];

  if (selectedOwnedPack) {
    sections.push(`
      <div class="cep-section">
        <div class="cep-section-title">${escapeHtml(selectedOwnedPack.subtitle)} <span class="cep-section-count">${selectedOwnedPack.emojis.length}</span></div>
        <div class="cep-grid">
          ${selectedOwnedPack.emojis.map(item => renderOpt({ ...item, pack: selectedOwnedPack.id }, 'unlocked', item.name)).join('')}
        </div>
      </div>
    `);
  } else {
    if (activePack === 'all' || activePack === 'base') {
      sections.push(`
        <div class="cep-section">
          <div class="cep-section-title">Стандартные</div>
          <div class="cep-grid">
            ${DNS_WIDGET_EMOJIS.map(opt => renderOpt(opt, 'unlocked', opt.name)).join('')}
          </div>
        </div>
      `);
    }
    if (activePack === 'all' || activePack === 'awards') {
      const unlockedCount = awardItemsSorted.filter(a => isAwardReactionUnlocked(a.awardId)).length;
      sections.push(`
        <div class="cep-section">
          <div class="cep-section-title">За награды <span class="cep-section-count">${unlockedCount}/${awardItemsSorted.length}</span></div>
          <div class="cep-grid">
            ${awardItemsSorted.map(opt => {
              const unlocked = isAwardReactionUnlocked(opt.awardId);
              const award = AUTHOR_AWARDS.find(a => a.id === opt.awardId);
              const tip = unlocked
                ? `${opt.name} — за «${award ? award.title : 'награду'}»`
                : `Откроется за награду «${award && !award.secret ? award.title : 'Секретная награда'}»`;
              return renderOpt(opt, unlocked ? 'unlocked' : 'locked', tip);
            }).join('')}
          </div>
        </div>
      `);
    }
    if (activePack === 'all' || activePack === 'shop') {
      const sectionTitle = activePack === 'shop' ? 'Тематические паки' : 'Паки за клубкоины';
      sections.push(`
        <div class="cep-section">
          <div class="cep-section-title">${sectionTitle} <span class="cep-section-count">${ownedPacks.length}/${DNS_SHOP_PACKS.length}</span></div>
          <div class="cep-packs-list">
            ${DNS_SHOP_PACKS.map(renderShopPackCard).join('')}
          </div>
        </div>
      `);
    }
  }

  const packTitles = {
    all: 'Реакции',
    base: 'Стандартные',
    awards: 'За награды',
    shop: 'Паки эмодзи'
  };
  const headTitle = selectedOwnedPack
    ? `Пак «${selectedOwnedPack.title}»`
    : (packTitles[activePack] || 'Реакции');

  const ownedPackTabsHtml = ownedPacks.map(pack => `
    <button type="button" role="tab" class="cep-pack-btn${activePack === pack.id ? ' is-active' : ''}" data-cep-pack="${pack.id}" title="Пак «${escapeHtml(pack.title)}»">${pack.icon}</button>
  `).join('');

  pop.innerHTML = `
    <div class="cep-head">
      <span class="cep-title">${escapeHtml(headTitle)}</span>
      <button type="button" class="cep-balance" data-cep-pack="shop" title="Ваш баланс клубкоинов — открыть магазин паков">
        <img src="assets/coin.svg" alt="" width="14" height="14" />
        <strong>${formatNumberSpaced(reactionWallet.coins)}</strong>
      </button>
    </div>
    <div class="cep-scroll">
      ${sections.join('')}
    </div>
    <div class="cep-packs" role="tablist" aria-label="Наборы реакций">
      <button type="button" role="tab" class="cep-pack-btn${activePack === 'all' ? ' is-active' : ''}" data-cep-pack="all" title="Все наборы">Все</button>
      <button type="button" role="tab" class="cep-pack-btn${activePack === 'base' ? ' is-active' : ''}" data-cep-pack="base" title="Стандартные">😎</button>
      <button type="button" role="tab" class="cep-pack-btn${activePack === 'awards' ? ' is-active' : ''}" data-cep-pack="awards" title="За награды">🏆</button>
      ${ownedPackTabsHtml}
      <button type="button" role="tab" class="cep-pack-btn cep-pack-btn--shop${activePack === 'shop' ? ' is-active' : ''}" data-cep-pack="shop" title="Паки за клубкоины">
        <img src="assets/coin.svg" alt="" width="16" height="16" />
      </button>
    </div>
  `;

  const nextScroll = pop.querySelector('.cep-scroll');
  if (nextScroll && prevScrollTop > 0) {
    nextScroll.scrollTop = prevScrollTop;
  }
}

function positionCardEmojiPopover(pop, anchorBtn) {
  if (!anchorBtn) return;
  const rect = anchorBtn.getBoundingClientRect();
  const popW = pop.offsetWidth || 336;
  const popH = pop.offsetHeight || 376;
  let left = rect.left + rect.width / 2 - popW / 2;
  left = Math.max(12, Math.min(window.innerWidth - popW - 12, left));
  let top = rect.top - popH - 8;
  if (top < 12) top = Math.min(window.innerHeight - popH - 12, rect.bottom + 8);
  pop.style.left = `${Math.round(left)}px`;
  pop.style.top = `${Math.round(top)}px`;
}

function ensureCardEmojiPopover() {
  if (cardEmojiPopoverEl) return cardEmojiPopoverEl;
  const pop = document.createElement('div');
  pop.id = 'cardEmojiPopover';
  pop.className = 'card-emoji-popover';
  pop.setAttribute('role', 'dialog');
  pop.setAttribute('aria-label', 'Выбрать реакцию');
  pop.hidden = true;
  document.body.appendChild(pop);

  pop.addEventListener('click', e => {
    e.stopPropagation();

    const packBtn = e.target.closest('[data-cep-pack]');
    if (packBtn && cardEmojiActiveTarget) {
      reactionWallet.activePack = packBtn.dataset.cepPack;
      reactionWallet.justBoughtPackId = null;
      const post = findWidgetPostByScope(cardEmojiActiveTarget.scope, cardEmojiActiveTarget.postId);
      if (post) {
        renderCardEmojiPopoverContent(pop, post);
        const scrollEl = pop.querySelector('.cep-scroll');
        if (scrollEl) scrollEl.scrollTop = 0;
      }
      return;
    }

    const buyBtn = e.target.closest('[data-buy-emoji-pack]');
    if (buyBtn && cardEmojiActiveTarget) {
      const pack = DNS_SHOP_PACKS.find(p => p.id === buyBtn.dataset.buyEmojiPack);
      const post = findWidgetPostByScope(cardEmojiActiveTarget.scope, cardEmojiActiveTarget.postId);
      if (!pack || !post || reactionWallet.ownedPackIds.has(pack.id)) return;

      if (reactionWallet.coins < pack.price) {
        const balanceEl = pop.querySelector('.cep-balance');
        if (balanceEl) {
          balanceEl.classList.remove('is-insufficient');
          void balanceEl.offsetWidth;
          balanceEl.classList.add('is-insufficient');
          clearTimeout(balanceEl._shakeT);
          balanceEl._shakeT = setTimeout(() => balanceEl.classList.remove('is-insufficient'), 450);
        }
        showToast(`Недостаточно клубкоинов для пака «${pack.title}» (нужно ${pack.price}, есть ${reactionWallet.coins})`);
        return;
      }

      reactionWallet.coins -= pack.price;
      reactionWallet.ownedPackIds.add(pack.id);
      reactionWallet.justBoughtPackId = pack.id;
      renderCardEmojiPopoverContent(pop, post);
      clearTimeout(pop._justBoughtT);
      pop._justBoughtT = setTimeout(() => {
        reactionWallet.justBoughtPackId = null;
      }, 600);
      showToast(`Куплен пак «${pack.title}» — открыто ${pack.emojis.length} реакций (−${pack.price} клубкоинов)`);
      return;
    }

    const optBtn = e.target.closest('[data-card-emoji-pick]');
    if (!optBtn || !cardEmojiActiveTarget) return;

    const post = findWidgetPostByScope(cardEmojiActiveTarget.scope, cardEmojiActiveTarget.postId);
    if (!post) {
      closeCardEmojiPopover();
      return;
    }

    // Locked award reaction
    if (optBtn.classList.contains('is-locked')) {
      triggerJellyAnimation(optBtn, 'dns-widget-shake', 320);
      showToast(optBtn.dataset.lockedTip || 'Реакция откроется за награду');
      return;
    }

    // Preview emoji inside an unpurchased pack
    if (optBtn.dataset.packLocked) {
      const pack = DNS_SHOP_PACKS.find(p => p.id === optBtn.dataset.packLocked);
      if (pack) {
        const cardEl = pop.querySelector(`[data-pack-card="${pack.id}"]`);
        const packBuyBtn = cardEl ? cardEl.querySelector('.cep-pack-buy-btn') : null;
        if (packBuyBtn) {
          packBuyBtn.classList.remove('is-attention');
          void packBuyBtn.offsetWidth;
          packBuyBtn.classList.add('is-attention');
          clearTimeout(packBuyBtn._attnT);
          packBuyBtn._attnT = setTimeout(() => packBuyBtn.classList.remove('is-attention'), 650);
        }
        showToast(`Реакция из пака «${pack.title}» — купите пак за ${pack.price} клубкоинов`);
      }
      return;
    }

    const originEl = optBtn.querySelector('.card-emoji-opt-icon') || optBtn;
    const clickOriginRect = originEl.getBoundingClientRect();
    const emojiId = optBtn.dataset.emojiId || '';
    const scope = cardEmojiActiveTarget.scope;

    const emojiChar = optBtn.dataset.cardEmojiPick;
    if (!emojiChar) return;
    const { activated } = applyEmojiToggleToPost(post, emojiChar, scope);
    handlePostReactionAfterToggle(pop, post, scope, emojiChar, emojiId, clickOriginRect, activated);
  });

  pop.addEventListener('scroll', hideLockedHoverTooltip, { capture: true, passive: true });

  cardEmojiPopoverEl = pop;
  return pop;
}

let lockedHoverTooltipEl = null;

function ensureLockedHoverTooltip() {
  if (lockedHoverTooltipEl) return lockedHoverTooltipEl;
  const tip = document.createElement('div');
  tip.className = 'locked-hover-tooltip';
  tip.setAttribute('role', 'tooltip');
  tip.hidden = true;
  tip.innerHTML = '<strong class="lht-title"></strong><span class="lht-desc"></span>';
  document.body.appendChild(tip);
  lockedHoverTooltipEl = tip;
  return tip;
}

const LOCKED_HOVER_SELECTOR = '.card-emoji-opt.is-locked, .card-emoji-opt.is-pack-locked, .pe-swatch';

function showLockedHoverTooltip(target) {
  const rawTip = target?.dataset?.lockedTip;
  if (!rawTip) return;
  let titleText = target.dataset.lockedTitle || '';
  let descText = rawTip;
  if (!titleText && rawTip.includes(': ')) {
    const idx = rawTip.indexOf(': ');
    titleText = rawTip.slice(0, idx);
    descText = rawTip.slice(idx + 2);
  }
  if (!titleText) titleText = 'Закрыто';

  const tip = ensureLockedHoverTooltip();
  tip.querySelector('.lht-title').textContent = titleText;
  tip.querySelector('.lht-desc').textContent = descText;
  tip.hidden = false;

  const rect = target.getBoundingClientRect();
  const tipRect = tip.getBoundingClientRect();
  const gap = 8;
  let left = rect.left + rect.width / 2 - tipRect.width / 2;
  left = Math.max(12, Math.min(window.innerWidth - tipRect.width - 12, left));
  let top = rect.top - tipRect.height - gap;
  if (top < 12) {
    top = rect.bottom + gap;
  }
  tip.style.left = `${Math.round(left)}px`;
  tip.style.top = `${Math.round(top)}px`;
}

function hideLockedHoverTooltip() {
  if (lockedHoverTooltipEl) {
    lockedHoverTooltipEl.hidden = true;
  }
}

document.addEventListener('mouseover', e => {
  const lockedEl = e.target.closest(LOCKED_HOVER_SELECTOR);
  if (lockedEl) {
    showLockedHoverTooltip(lockedEl);
  }
});
document.addEventListener('mouseout', e => {
  const lockedEl = e.target.closest(LOCKED_HOVER_SELECTOR);
  if (!lockedEl) return;
  if (e.relatedTarget && lockedEl.contains(e.relatedTarget)) return;
  hideLockedHoverTooltip();
});
document.addEventListener('focusin', e => {
  const lockedEl = e.target.closest(LOCKED_HOVER_SELECTOR);
  if (lockedEl) showLockedHoverTooltip(lockedEl);
});
document.addEventListener('focusout', e => {
  const lockedEl = e.target.closest(LOCKED_HOVER_SELECTOR);
  if (lockedEl) hideLockedHoverTooltip();
});
window.addEventListener('scroll', hideLockedHoverTooltip, { capture: true, passive: true });

function closeCardEmojiPopover() {
  hideLockedHoverTooltip();
  if (cardEmojiAnchorBtn) {
    cardEmojiAnchorBtn.classList.remove('is-open');
  }
  if (cardEmojiPopoverEl) {
    cardEmojiPopoverEl.hidden = true;
    cardEmojiPopoverEl.classList.remove('is-entering');
  }
  cardEmojiActiveTarget = null;
  cardEmojiAnchorBtn = null;
}

function openCardEmojiPopover(anchorBtn, scope, postId) {
  const post = findWidgetPostByScope(scope, postId);
  if (!post) return;
  preloadAllWidgetEmojiArt();
  playPillWaveAnimation(anchorBtn);
  const pop = ensureCardEmojiPopover();
  if (
    !pop.hidden &&
    cardEmojiActiveTarget &&
    cardEmojiActiveTarget.scope === scope &&
    cardEmojiActiveTarget.postId === postId
  ) {
    closeCardEmojiPopover();
    return;
  }
  if (cardEmojiAnchorBtn && cardEmojiAnchorBtn !== anchorBtn) {
    cardEmojiAnchorBtn.classList.remove('is-open');
  }
  cardEmojiActiveTarget = { scope, postId };
  cardEmojiAnchorBtn = anchorBtn;
  anchorBtn.classList.add('is-open');
  renderCardEmojiPopoverContent(pop, post);
  pop.hidden = false;
  positionCardEmojiPopover(pop, anchorBtn);
  pop.classList.remove('is-entering');
  void pop.offsetWidth;
  pop.classList.add('is-entering');
}

document.addEventListener('click', e => {
  const reactBtn = e.target.closest('[data-widget-react]');
  if (reactBtn) {
    e.stopPropagation();
    const [scope, postId] = reactBtn.dataset.widgetReact.split(':');
    openCardEmojiPopover(reactBtn, scope, postId);
    return;
  }
  if (cardEmojiPopoverEl && !cardEmojiPopoverEl.hidden && !cardEmojiPopoverEl.contains(e.target)) {
    closeCardEmojiPopover();
  }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && cardEmojiPopoverEl && !cardEmojiPopoverEl.hidden) {
    closeCardEmojiPopover();
  }
});
window.addEventListener('scroll', () => {
  if (cardEmojiPopoverEl && !cardEmojiPopoverEl.hidden && cardEmojiAnchorBtn && document.body.contains(cardEmojiAnchorBtn)) {
    positionCardEmojiPopover(cardEmojiPopoverEl, cardEmojiAnchorBtn);
  }
}, { passive: true });

function updateArticleCommentCountDOM(count) {
  if (articleActionsHandle) {
    articleActionsHandle.update({ commentsCount: count });
  }
  const countEl = el.articleContentSlot?.querySelector('[data-article-comment-count]');
  if (countEl) countEl.textContent = formatCompact(count);
}

function renderArticlePage() {
  if (!el.articleContentSlot || !el.articleCommentsRoot) return;
  const post = getArticlePost();
  const linked = findLinkedClubPost(post);
  const meta = ARTICLE_CONTENTS[post.id] || {
    clubId: linked?.club?.id || 'chip',
    date: '5 д.',
    readTime: '3 мин чтения',
    views: '4.8k',
    caption: post.title,
    lead: post.excerpt || 'Разбираем ключевые подробности материала и обсуждаем выводы вместе с участниками DNS Клуба.',
    tags: [`#${post.tag || 'Железо'}`, '#DNS Клуб', '#Обсуждение'],
    specs: null,
    bodyHtml: `
      <p>${escapeHtml(post.excerpt || 'Подробный разбор темы от автора DNS Клуба с наблюдениями, сравнениями и практическими рекомендациями.')}</p>
      <p>Делитесь своим опытом, замерами и вопросами в комментариях ниже — самые полезные ответы помогают сообществу разбираться в новых технологиях и выборе комплектующих.</p>
    `
  };

  const club = CLUBS.find(c => c.id === meta.clubId) || CLUBS[0];
  const { current: authorStatus } = getCurrentAuthorStatus();
  const badge = AUTHOR_AWARDS.find(a => a.earned && hasNickBadgePerk(a) && a.id === authorState.badgeId);
  const backLabel = state.articlePrevView === 'community'
    ? `← ${club.title}`
    : state.articlePrevView === 'catalog'
      ? '← К сообществам'
      : '← Профиль автора';

  if (articleActionsHandle) {
    articleActionsHandle.unmount();
    articleActionsHandle = null;
  }

  const clubBadgeHtml = club
    ? `<span class="post-wide-club-avatar" title="${escapeHtml(club.title)}">
         ${club.customAvatar
           ? `<img class="bg" src="${club.customAvatar}" alt="" />`
           : `<img class="bg" src="${club.bgSvg}" alt="" /><img class="fg" src="${club.iconSvg}" alt="" />`}
       </span>`
    : '';
  const badgeHtml = badge && typeof renderNickBadgeIcon === 'function'
    ? `<span class="post-wide-badge">${renderNickBadgeIcon(badge.id, 'is-xs')}</span>`
    : '';
  const statusIconHtml = typeof renderKarmaStatusIconHtml === 'function'
    ? renderKarmaStatusIconHtml(authorStatus.title)
    : `<span class="article-status-pill">${escapeHtml(authorStatus.title)}</span>`;

  el.articleContentSlot.innerHTML = `
    <div class="article-topbar">
      <div class="breadcrumbs">
        <button type="button" class="ghost-pill" id="articleBackBtn">${backLabel}</button>
        <span class="crumb-sep">/</span>
        <span class="crumb-muted">${escapeHtml(club.title)}</span>
        <span class="crumb-sep">/</span>
        <span class="crumb-curr">Статья</span>
      </div>
    </div>

    <article class="article-card">
      <div class="post-wide-head">
        <div class="post-wide-avatar-wrap article-author-trigger" data-article-author="1" title="Открыть профиль автора">${renderAuthorMiniAvatar(40, authorState.ring, authorState.avatar)}${clubBadgeHtml}</div>
        <div class="post-wide-author-meta">
          <div class="post-wide-author-row">
            <button type="button" class="article-author-link post-wide-author" data-article-author="1">${escapeHtml(authorState.name || 'Isaac Clarke')}</button>
            ${badgeHtml}
            ${statusIconHtml}
          </div>
          <div class="post-wide-sub-row">
            <button type="button" class="post-wide-club" data-open-club="${club.id}">${escapeHtml(club.title)}</button>
            <span class="post-wide-time">${meta.date} · ${meta.readTime}</span>
          </div>
        </div>
      </div>

      <h1 class="article-title">${escapeHtml(post.title)}</h1>
      <p class="article-lead">${escapeHtml(meta.lead)}</p>

      <figure class="article-hero-figure">
        <img src="${post.image}" alt="${escapeHtml(post.title)}" />
        <figcaption class="article-figcaption">${escapeHtml(meta.caption)}</figcaption>
      </figure>

      ${meta.specs ? `
        <div class="article-specs-grid">
          ${meta.specs.map(s => `
            <div class="article-spec-card">
              <span class="article-spec-label">${escapeHtml(s.label)}</span>
              <strong class="article-spec-value">${escapeHtml(s.value)}</strong>
              <span class="article-spec-note">${escapeHtml(s.note)}</span>
            </div>
          `).join('')}
        </div>
      ` : ''}

      <div class="article-prose">
        ${meta.bodyHtml}
      </div>

      <div class="article-tags">
        ${meta.tags.map(t => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
      </div>

      <div class="article-footer-bar">
        <div id="articleFooterActions" class="dns-comments-scope"></div>
        <button type="button" class="article-share-btn" data-article-share="1">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
          <span>Поделиться</span>
        </button>
      </div>
    </article>
    <div id="articleReadEndSentinel" aria-hidden="true"></div>
  `;

  setupFirstReadAwardObserver();

  const footerActionsEl = document.getElementById('articleFooterActions');
  if (footerActionsEl) {
    footerActionsEl.innerHTML = renderArticleActionsMarkup(post);
  }

  if (window.DnsCommentsWidget && typeof window.DnsCommentsWidget.mount === 'function') {
    if (!commentsWidgetHandle) {
      commentsWidgetHandle = window.DnsCommentsWidget.mount(el.articleCommentsRoot, {
        baseCount: Number(post.comments) || 120,
        isActive: true,
        getCurrentUser: () => ({
          id: 'me',
          name: authorState.name || 'Isaac Clarke',
          avatar: authorState.avatar || 'assets/avatar-overlay.png',
          isOnline: true,
          isVerified: true
        }),
        onCountChange: newCount => {
          post.comments = newCount;
          if (linked?.post) linked.post.comments = newCount;
          updateArticleCommentCountDOM(newCount);
        }
      });
    } else {
      commentsWidgetHandle.setActive(true);
    }
    if (commentsWidgetHandle) {
      const currentCount = commentsWidgetHandle.getCount();
      post.comments = currentCount;
      if (linked?.post) linked.post.comments = currentCount;
      updateArticleCommentCountDOM(currentCount);
    }
  }
}

let firstReadAwardObserver = null;
let firstReadAwardShown = false;

function openAuthClaimModal() {
  closeModal();
  el.modalBackdrop.hidden = false;
  syncOverlayScrollLock();
  el.modalDialog.className = 'modal auth-id-modal';
  el.modalDefaultHead.hidden = true;

  const mtsIcon = `<svg class="auth-id-icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="2" fill="#FF0032"/><text x="5.5" y="10.2" fill="#fff" font-size="7.5" font-weight="700" font-family="Arial, sans-serif">М</text><text x="14.2" y="10.2" fill="#fff" font-size="7.5" font-weight="700" font-family="Arial, sans-serif">Т</text><text x="5.5" y="19.2" fill="#fff" font-size="7.5" font-weight="700" font-family="Arial, sans-serif">С</text></svg>`;
  const sberIcon = `<svg class="auth-id-icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="none" stroke="#21A038" stroke-width="2.4"/><path d="M19.8 6.8L11.8 12.6 8.2 10.3" fill="none" stroke="#21A038" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const vkIcon = `<svg class="auth-id-icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#0077FF"/><path d="M12.7 16.5c-4.5 0-7.1-3.1-7.2-8.2h2.3c.1 3.8 1.7 5.4 3 5.7V8.3h2.1v3.2c1.3-.1 2.7-1.6 3.1-3.2h2.1c-.4 2-1.8 3.5-2.8 4.1 1 .5 2.6 1.8 3.2 4.1h-2.3c-.5-1.6-1.7-2.8-3.4-2.9v2.9h-.1z" fill="#fff"/></svg>`;
  const yandexIcon = `<svg class="auth-id-icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#FC3F1D"/><path d="M13.6 7.5h-.9c-1.5 0-2.3.8-2.3 2 0 1.4.6 2 1.8 2.8l1 .7-3 4.5H7.7l2.6-3.9c-1.5-1.1-2.4-2.1-2.4-4 0-2.3 1.6-3.9 4.7-3.9h3.1v11.8h-2.1V7.5z" fill="#fff"/></svg>`;

  el.modalBody.innerHTML = `
    <div class="auth-id-head">
      <h2 class="auth-id-title">Войти</h2>
      <button type="button" class="auth-id-close" id="authIdCloseBtn" aria-label="Закрыть">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18"/>
        </svg>
      </button>
    </div>

    <div class="auth-id-tabs" role="tablist" aria-label="Способ входа">
      <button type="button" class="auth-id-tab is-active" data-auth-tab="id" role="tab" aria-selected="true">Вход по ID</button>
      <button type="button" class="auth-id-tab" data-auth-tab="pass" role="tab" aria-selected="false">Код или пароль</button>
    </div>

    <div class="auth-id-panel" data-auth-panel="id">
      <div class="auth-id-providers">
        <button type="button" class="auth-id-provider" data-auth-provider="МТС ID">
          <span>Войти с</span>${mtsIcon}<span>ID</span>
        </button>
        <button type="button" class="auth-id-provider" data-auth-provider="Сбер ID">
          ${sberIcon}<span>Войти по Сбер ID</span>
        </button>
        <button type="button" class="auth-id-provider" data-auth-provider="VK ID">
          ${vkIcon}<span>Войти с VK ID</span>
        </button>
        <button type="button" class="auth-id-provider" data-auth-provider="Яндекс ID">
          ${yandexIcon}<span>Войти с Яндекс ID</span>
        </button>
      </div>
      <p class="auth-id-legal">
        Используя сторонние сервисы авторизации, вы даёте согласие на обработку своих персональных данных в соответствии с <a href="#" id="authLegalLink">Политикой в отношении обработки персональных данных.</a>
      </p>
    </div>

    <div class="auth-id-panel" data-auth-panel="pass" hidden>
      <form id="articleAuthForm" class="auth-id-form">
        <div class="field">
          <label for="authLoginInput">Телефон или e-mail</label>
          <input id="authLoginInput" type="text" placeholder="+7 (999) 000-00-00 или mail@example.ru" required />
        </div>
        <div class="field">
          <label for="authPassInput">Пароль</label>
          <input id="authPassInput" type="password" placeholder="Введите пароль" required />
        </div>
        <button type="submit" class="primary-btn auth-id-submit">Войти и забрать награду</button>
      </form>
    </div>
  `;

  document.getElementById('authIdCloseBtn').onclick = () => closeModal();
  const legalLink = document.getElementById('authLegalLink');
  if (legalLink) {
    legalLink.onclick = e => {
      e.preventDefault();
      showToast('Политика в отношении обработки персональных данных');
    };
  }

  el.modalBody.querySelectorAll('[data-auth-tab]').forEach(btn => {
    btn.onclick = () => {
      const tab = btn.dataset.authTab;
      el.modalBody.querySelectorAll('[data-auth-tab]').forEach(b => {
        const active = b.dataset.authTab === tab;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      el.modalBody.querySelectorAll('[data-auth-panel]').forEach(p => {
        p.hidden = p.dataset.authPanel !== tab;
      });
      if (tab === 'pass') {
        const loginInput = document.getElementById('authLoginInput');
        if (loginInput) loginInput.focus();
      }
    };
  });

  el.modalBody.querySelectorAll('[data-auth-provider]').forEach(btn => {
    btn.onclick = () => {
      closeModal();
      showToast(`Вход через ${btn.dataset.authProvider} выполнен — награда «Первопроходец Клуба» ваша!`);
    };
  });

  document.getElementById('articleAuthForm').onsubmit = e => {
    e.preventDefault();
    closeModal();
    showToast('Вы вошли и получили награду «Первопроходец Клуба»!');
  };
}

function showFirstReadAwardPopup() {
  if (firstReadAwardShown) return;
  firstReadAwardShown = true;

  const award = typeof AUTHOR_AWARDS !== 'undefined'
    ? AUTHOR_AWARDS.find(a => a.id === 'first_read')
    : null;
  if (award) {
    award.earned = true;
    award.date = 'только что';
  }
  if (typeof openBestiaryAwardCard === 'function') {
    openBestiaryAwardCard('first_read', {
      unlockedNow: true,
      claimLabel: 'Забрать награду',
      hideShare: true,
      onClaim: () => openAuthClaimModal()
    });
  }
}

function setupFirstReadAwardObserver() {
  if (firstReadAwardObserver) {
    firstReadAwardObserver.disconnect();
    firstReadAwardObserver = null;
  }
  const sentinel = document.getElementById('articleReadEndSentinel');
  if (!sentinel || firstReadAwardShown) return;
  firstReadAwardObserver = new IntersectionObserver(entries => {
    if (state.view !== 'article') return;
    if (entries.some(entry => entry.isIntersecting)) {
      firstReadAwardObserver.disconnect();
      firstReadAwardObserver = null;
      showFirstReadAwardPopup();
    }
  }, { threshold: 0.1 });
  firstReadAwardObserver.observe(sentinel);
}

function openArticle(postId, options = {}) {
  if (state.view && state.view !== 'article') {
    state.articlePrevView = state.view;
  }
  state.activeArticleId = postId || 'a-intel';
  setView('article');
  if (options.scrollToComments && el.articleCommentsRoot) {
    setTimeout(() => {
      el.articleCommentsRoot.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  }
}

if (el.articleContentSlot) {
  el.articleContentSlot.addEventListener('click', e => {
    if (e.target.closest('#articleBackBtn')) {
      setView(state.articlePrevView || 'author');
      return;
    }
    if (e.target.closest('[data-article-author]')) {
      setView('author');
      return;
    }
    const emojiToggleBtn = e.target.closest('[data-article-emoji-toggle]');
    if (emojiToggleBtn) {
      const emojiChar = emojiToggleBtn.dataset.articleEmojiToggle;
      if (!emojiChar) return;
      const post = getArticlePost();
      const originIcon = emojiToggleBtn.querySelector('.article-react-icon') || emojiToggleBtn;
      const originRect = originIcon.getBoundingClientRect();
      const { activated } = applyEmojiToggleToPost(post, emojiChar, 'article');
      if (activated) {
        const artSrc = DNS_EMOJI_ART_MAP[emojiChar]?.src || null;
        const cx = originRect.left + originRect.width / 2;
        const cy = originRect.top + originRect.height / 2;
        spawnWidgetGhostEmoji(cx, cy, emojiChar, artSrc);
        launchWidgetReactionBurst(cx, cy, emojiChar, artSrc);
        const updatedChip = [...document.querySelectorAll('#articleFooterActions [data-article-emoji-toggle]')]
          .find(btn => btn.dataset.articleEmojiToggle === emojiChar);
        if (updatedChip) {
          const updatedIcon = updatedChip.querySelector('.article-react-icon');
          const updatedCount = updatedChip.querySelector('.article-react-count');
          triggerJellyAnimation(updatedIcon, 'dns-widget-jelly', 560);
          if (updatedCount) triggerJellyAnimation(updatedCount, 'dns-widget-count-bump', 420);
          spawnWidgetShockwave(updatedChip);
        }
      }
      if (cardEmojiPopoverEl && !cardEmojiPopoverEl.hidden && cardEmojiActiveTarget?.postId === post.id) {
        renderCardEmojiPopoverContent(cardEmojiPopoverEl, post);
      }
      return;
    }
    if (e.target.closest('[data-scroll-comments]')) {
      el.articleCommentsRoot?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (e.target.closest('[data-article-share]')) {
      copyTextSafe(location.href, 'Ссылка на статью скопирована');
    }
  });
}
