/* ==================== AUTHOR PROFILE & COLLECTIBLE AWARD CARDS ==================== */
const AUTHOR_RING_PALETTE = [
  { id: 'fire', value: '#FC8507', label: 'Огненный DNS', unlockBy: null },
  { id: 'teal_base', value: '#51BCB6', label: 'Бирюзовый (базовый)', unlockBy: null },
  { id: 'blue_base', value: '#449AFF', label: 'Синий (базовый)', unlockBy: 'first_build' },
  { id: 'slate_base', value: '#64748B', label: 'Графитовый (базовый)', unlockBy: 'first_build' },
  { id: 'amber_base', value: '#F59E0B', label: 'Янтарный (базовый)', unlockBy: 'first_build' },
  { id: 'violet', value: '#9C72FF', label: 'Ночной фиолетовый', unlockBy: 'twilight' },
  { id: 'coral', value: '#E85D4C', label: 'Коралловый', unlockBy: 'archmage' },
  { id: 'emerald', value: '#3DBE8C', label: 'Неоново-зелёный', unlockBy: 'no_reboot' },
  { id: 'gold', value: '#F5B400', label: 'Золотой оракул', unlockBy: 'hardware_oracle' },
  { id: 'hit_grad', value: 'linear-gradient(135deg, #FC8507 0%, #F43F5E 100%)', label: 'Градиент «Хит»', unlockBy: 'feed_king' },
  { id: 'vet_grad', value: 'linear-gradient(135deg, #FDE047 0%, #EA580C 100%)', label: 'Золотой градиент ветерана', unlockBy: 'ten' },
  { id: 'rgb_grad', value: 'conic-gradient(from 0deg, #ff5e5e, #ffbd2e, #34d399, #38bdf8, #a855f7, #ff5e5e)', label: 'RGB-перелив', unlockBy: 'jack_of_all' }
];
const AUTHOR_RING_COLORS = AUTHOR_RING_PALETTE.map(r => r.value);

const AWARD_BRANCHES = [
  { id: 'all', label: 'Все' },
  { id: 'start', label: 'Старт' },
  { id: 'authors', label: 'Авторы' },
  { id: 'comments', label: 'Комментарии' },
  { id: 'qa', label: 'Вопрос-ответ' },
  { id: 'veterans', label: 'Ветераны' },
  { id: 'fun', label: 'Фан' }
];

const AUTHOR_AWARDS = [
  {
    id: 'first_contact',
    code: '#001',
    branch: 'start',
    branchLabel: 'Старт',
    title: 'Первый контакт',
    image: 'assets/awards/first_contact.png',
    description: 'Заполнил профиль и оставил первый отклик на Клубе.',
    date: '14 января 2024',
    rarity: 'common',
    rarityLabel: 'ОБЫЧНАЯ',
    holdersPct: '64%',
    karma: 10,
    secret: false,
    perks: [],
    earned: true
  },
  {
    id: 'first_build',
    code: '#002',
    branch: 'start',
    branchLabel: 'Старт',
    title: 'Первая сборка',
    image: 'assets/awards/first_build.png',
    description: 'Опубликовал свой первый пост — начало положено.',
    date: '19 января 2024',
    rarity: 'common',
    rarityLabel: 'ОБЫЧНАЯ',
    holdersPct: '31%',
    karma: 25,
    secret: false,
    perks: [{ type: 'ring', label: 'Смена обводки (4 цвета)', color: '#449AFF' }],
    earned: true
  },
  {
    id: 'overclock',
    code: '#003',
    branch: 'start',
    branchLabel: 'Старт',
    title: 'Разгон пошёл',
    image: 'assets/awards/overclock.png',
    description: 'Заходил на DNS Клуб 7 дней подряд без пропусков.',
    date: '28 января 2024',
    rarity: 'rare',
    rarityLabel: 'РЕДКАЯ',
    holdersPct: '18%',
    karma: 50,
    secret: false,
    perks: [{ type: 'cover_icon', label: 'Иконка фона: Очки' }, { type: 'reaction', label: 'Реакция: Разгон', emoji: '🚀' }],
    earned: true
  },
  {
    id: 'editor',
    code: '#004',
    branch: 'authors',
    branchLabel: 'Авторы',
    title: 'Редактор',
    image: 'assets/awards/editor.png',
    description: 'Опубликовал 5 авторских статей, обзоров или постов в блоге.',
    date: '22 февраля 2025',
    rarity: 'rare',
    rarityLabel: 'РЕДКАЯ',
    holdersPct: '11%',
    karma: 75,
    secret: false,
    perks: [{ type: 'nick_badge', label: 'Значок у ника' }, { type: 'reaction', label: 'Реакция: Перо', emoji: '✍️' }],
    earned: true
  },
  {
    id: 'keyboard',
    code: '#005',
    branch: 'authors',
    branchLabel: 'Авторы',
    title: 'Горящая клавиатура',
    image: 'assets/awards/keyboard.png',
    description: 'Держал авторский ритм: выпускал публикации 4 недели подряд.',
    date: '12 марта 2024',
    rarity: 'epic',
    rarityLabel: 'ЭПИЧЕСКАЯ',
    holdersPct: '3,2%',
    karma: 150,
    secret: false,
    perks: [
      { type: 'nick_badge', label: 'Значок у ника' },
      { type: 'ring', label: 'Обводка: Огненная', color: '#FC8507', ringValue: '#FC8507' },
      { type: 'reaction', label: 'Реакция: Жар', emoji: '❤️‍🔥' }
    ],
    earned: true
  },
  {
    id: 'feed_king',
    code: '#006',
    branch: 'authors',
    branchLabel: 'Авторы',
    title: 'Повелитель ленты',
    image: 'assets/awards/feed_king.png',
    description: 'Собрал 100+ реакций на одной публикации и вывел её в топ.',
    rarity: 'legendary',
    rarityLabel: 'ЛЕГЕНДАРНАЯ',
    holdersPct: '1,1%',
    karma: 300,
    secret: false,
    perks: [
      { type: 'nick_badge', label: 'Значок у ника' },
      { type: 'ring', label: 'Градиент «Хит»', color: 'linear-gradient(135deg, #FC8507, #F43F5E)', ringValue: 'linear-gradient(135deg, #FC8507 0%, #F43F5E 100%)' },
      { type: 'reaction', label: 'Реакция: Корона', emoji: '👑' }
    ],
    earned: false,
    progress: { current: 74, total: 100 }
  },
  {
    id: 'thread_spark',
    code: '#007',
    branch: 'comments',
    branchLabel: 'Комментарии',
    title: 'Искра в треде',
    image: 'assets/awards/thread_spark.png',
    description: 'Оставил 10 комментариев, которые получили лайки сообщества.',
    rarity: 'common',
    rarityLabel: 'ОБЫЧНАЯ',
    holdersPct: '42%',
    karma: 15,
    secret: false,
    perks: [],
    earned: false,
    progress: { current: 7, total: 10 }
  },
  {
    id: 'thread_soul',
    code: '#008',
    branch: 'comments',
    branchLabel: 'Комментарии',
    title: 'Душа треда',
    image: '',
    description: 'Написал комментарий, собравший 25+ лайков участников.',
    rarity: 'rare',
    rarityLabel: 'РЕДКАЯ',
    holdersPct: '14%',
    karma: 60,
    secret: false,
    perks: [],
    earned: false,
    progress: { current: 18, total: 25 }
  },
  {
    id: 'archmage',
    code: '#009',
    branch: 'comments',
    branchLabel: 'Комментарии',
    title: 'Архимаг дискуссий',
    image: 'assets/awards/archmage.png',
    description: 'Написал 250 комментариев с положительным рейтингом в разных темах.',
    rarity: 'epic',
    rarityLabel: 'ЭПИЧЕСКАЯ',
    holdersPct: '4,5%',
    karma: 120,
    secret: false,
    perks: [
      { type: 'nick_badge', label: 'Значок у ника' },
      { type: 'ring', label: 'Обводка: Коралловая', color: '#E85D4C', ringValue: '#E85D4C' },
      { type: 'reaction', label: 'Реакция: Магия', emoji: '🔮' }
    ],
    earned: false,
    progress: { current: 184, total: 250 }
  },
  {
    id: 'first_aid',
    code: '#010',
    branch: 'qa',
    branchLabel: 'Вопрос-ответ',
    title: 'Скорая техпомощь',
    image: 'assets/awards/first_aid.png',
    description: 'Дал первый полезный ответ в разделе «Вопрос-ответ».',
    date: '9 мая 2024',
    rarity: 'common',
    rarityLabel: 'ОБЫЧНАЯ',
    holdersPct: '28%',
    karma: 20,
    secret: false,
    perks: [],
    earned: true
  },
  {
    id: 'helper',
    code: '#011',
    branch: 'qa',
    branchLabel: 'Вопрос-ответ',
    title: 'Хелпер',
    image: 'assets/awards/helper.png',
    description: '25 ответов в «Вопрос-ответ» отмечены авторами как «Решение».',
    date: '18 января 2025',
    rarity: 'rare',
    rarityLabel: 'РЕДКАЯ',
    holdersPct: '8,7%',
    karma: 75,
    secret: false,
    perks: [
      { type: 'nick_badge', label: 'Значок у ника' },
      { type: 'ring', label: 'Обводка: Бирюзовая', color: '#51BCB6', ringValue: '#51BCB6' },
      { type: 'reaction', label: 'Реакция: Помощь', emoji: '🛡️' }
    ],
    earned: true
  },
  {
    id: 'hardware_oracle',
    code: '#012',
    branch: 'qa',
    branchLabel: 'Вопрос-ответ',
    title: 'Оракул железа',
    image: 'assets/awards/hardware_oracle.png',
    description: '100 ответов со статусом «Решение» — главный эксперт по технике.',
    rarity: 'legendary',
    rarityLabel: 'ЛЕГЕНДАРНАЯ',
    holdersPct: '0,6%',
    karma: 350,
    secret: false,
    perks: [
      { type: 'nick_badge', label: 'Значок у ника' },
      { type: 'ring', label: 'Обводка: Золотая', color: '#F5B400', ringValue: '#F5B400' },
      { type: 'reaction', label: 'Реакция: Оракул', emoji: '💎' }
    ],
    earned: false,
    progress: { current: 64, total: 100 }
  },
  {
    id: 'club_year',
    code: '#013',
    branch: 'veterans',
    branchLabel: 'Ветераны',
    title: 'Свой в доску',
    image: 'assets/awards/club_year.png',
    description: 'Провёл первый год на DNS Клубе вместе с сообществом.',
    date: '15 июня 2024',
    rarity: 'rare',
    rarityLabel: 'РЕДКАЯ',
    holdersPct: '22%',
    karma: 50,
    secret: false,
    perks: [],
    earned: true
  },
  {
    id: 'lore_keeper',
    code: '#014',
    branch: 'veterans',
    branchLabel: 'Ветераны',
    title: 'Хранитель лора',
    image: 'assets/awards/lore_keeper.png',
    description: '5 лет на DNS Клубе: помнит все главные релизы и баталии.',
    rarity: 'epic',
    rarityLabel: 'ЭПИЧЕСКАЯ',
    holdersPct: '5,4%',
    karma: 150,
    secret: false,
    perks: [{ type: 'cover_presets', label: 'Набор фирменных фонов' }],
    earned: false,
    progress: { current: 3, total: 5 }
  },
  {
    id: 'ten',
    code: '#015',
    branch: 'veterans',
    branchLabel: 'Ветераны',
    title: '10 лет на Клубе',
    image: 'assets/awards/ten.png',
    description: 'Десять лет с DNS Клубом — живая легенда сообщества.',
    date: '4 июня 2025',
    rarity: 'legendary',
    rarityLabel: 'ЛЕГЕНДАРНАЯ',
    holdersPct: '0,3%',
    karma: 500,
    secret: false,
    perks: [
      { type: 'nick_badge', label: 'Значок у ника' },
      { type: 'ring', label: 'Золотой градиент ветерана', color: 'linear-gradient(135deg, #FDE047, #EA580C)', ringValue: 'linear-gradient(135deg, #FDE047 0%, #EA580C 100%)' },
      { type: 'reaction', label: 'Реакция: Легенда', emoji: '🏆' }
    ],
    earned: true
  },
  {
    id: 'twilight',
    code: '#016',
    branch: 'fun',
    branchLabel: 'Фан',
    title: 'Сумеречный воин',
    image: 'assets/card/twilight-art.png',
    isFullBleedArt: true,
    description: 'Был на посту ночью: проявлял активность с 02:00 до 05:00 в 3 разные ночи.',
    date: '31 октября 2024',
    rarity: 'epic',
    rarityLabel: 'ЭПИЧЕСКАЯ',
    holdersPct: '6,1%',
    karma: 100,
    secret: false,
    perks: [
      { type: 'nick_badge', label: 'Значок у ника' },
      { type: 'ring', label: 'Обводка: Ночная фиолетовая', color: '#9C72FF', ringValue: '#9C72FF' },
      { type: 'reaction', label: 'Реакция: Сумерки', emoji: '🌙' }
    ],
    earned: true
  },
  {
    id: 'no_reboot',
    code: '#017',
    branch: 'fun',
    branchLabel: 'Фан',
    title: 'Без перезагрузки',
    image: 'assets/awards/no_reboot.png',
    description: 'Провёл на Клубе 10 активных часов за одну неделю.',
    date: '8 ноября 2025',
    rarity: 'epic',
    rarityLabel: 'ЭПИЧЕСКАЯ',
    holdersPct: '2,8%',
    karma: 120,
    secret: true,
    perks: [{ type: 'ring', label: 'Обводка: Неоново-зелёная', color: '#3DBE8C', ringValue: '#3DBE8C' }],
    earned: true
  },
  {
    id: 'jack_of_all',
    code: '#018',
    branch: 'fun',
    branchLabel: 'Фан',
    title: 'Мастер на все руки',
    image: '',
    description: 'За одну неделю написал пост, помог в «Вопрос-ответ» и зажёг в комментариях.',
    rarity: 'legendary',
    rarityLabel: 'ЛЕГЕНДАРНАЯ',
    holdersPct: '0,9%',
    karma: 250,
    secret: true,
    perks: [
      { type: 'nick_badge', label: 'Значок у ника' },
      { type: 'ring', label: 'RGB-обводка', color: 'conic-gradient(#ff5e5e, #ffbd2e, #34d399, #38bdf8, #a855f7, #ff5e5e)', ringValue: 'conic-gradient(from 0deg, #ff5e5e, #ffbd2e, #34d399, #38bdf8, #a855f7, #ff5e5e)' },
      { type: 'reaction', label: 'Реакция: Искра', emoji: '⚡' }
    ],
    earned: false
  },
  {
    id: 'first_read',
    code: '#019',
    branch: 'start',
    branchLabel: 'Старт',
    title: 'Первопроходец Клуба',
    image: 'assets/awards/first_read.jpg',
    description: 'Дочитал свою первую статью на DNS Клубе до самого конца.',
    date: 'только что',
    rarity: 'common',
    rarityLabel: 'ОБЫЧНАЯ',
    holdersPct: '78%',
    karma: 15,
    secret: false,
    perks: [],
    earned: false
  }
];

function isRingUnlocked(ringItem) {
  if (!ringItem || !ringItem.unlockBy) return true;
  return Boolean(AUTHOR_AWARDS.find(a => a.id === ringItem.unlockBy && a.earned));
}

function getAwardPerkRingValue(award) {
  const ringPerk = (award?.perks || []).find(p => p.type === 'ring' && p.ringValue);
  return ringPerk ? ringPerk.ringValue : null;
}

function hasNickBadgePerk(award) {
  return Boolean((award?.perks || []).some(p => p.type === 'nick_badge'));
}

const NICK_BADGE_ICONS = {
  // Редактор — бирюзово-фиолетовый медальон с пером/клинком и искрами
  editor: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="10" y1="8" x2="30" y2="30" gradientUnits="userSpaceOnUse">
        <stop stop-color="#bae6fd"/><stop offset="0.55" stop-color="#38bdf8"/><stop offset="1" stop-color="#6366f1"/>
      </linearGradient>
      <linearGradient id="${uid}-b" x1="9" y1="22" x2="18" y2="31" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fde047"/><stop offset="1" stop-color="#d97706"/>
      </linearGradient>
    </defs>
    <path d="M9 12l2-1-1 2zM31 28l-2 1 1-2zM29 11l1.5.5-1.5.5-.5 1.5-.5-1.5-1.5-.5 1.5-.5.5-1.5z" fill="#e0f2fe" fill-opacity="0.75"/>
    <path d="M17.5 18.5L26.8 9.2l4.4.4-.4 4.4-9.3 9.3-4-4.8Z" fill="url(#${uid}-a)"/>
    <path d="M17.5 18.5l9.3-9.3 2.1 2.1-9.3 9.3-2.1-2.1Z" fill="#fff" fill-opacity="0.45"/>
    <path d="M14.2 15.8l10 10-2.1 2.1-2.6-1.8-6 6-4.2-4.2 6-6-1.8-2.6.7-3.5Z" fill="url(#${uid}-b)"/>
    <circle cx="15.8" cy="24.2" r="2.1" fill="#a855f7" stroke="#fef08a" stroke-width="1"/>
  </svg>`,

  // Горящая клавиатура — красно-бордовое ядро с многослойным огнём
  keyboard: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="20" y1="6" x2="20" y2="33" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fde047"/><stop offset="0.45" stop-color="#fb923c"/><stop offset="1" stop-color="#dc2626"/>
      </linearGradient>
      <linearGradient id="${uid}-b" x1="20" y1="15" x2="20" y2="32" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fef9c3"/><stop offset="0.65" stop-color="#fbbf24"/><stop offset="1" stop-color="#f97316"/>
      </linearGradient>
    </defs>
    <path d="M21.8 6.5c.8 4.4-2.5 6.8-3.8 9.2-1-2.2-1.2-4-1.1-5.6-3.4 2.7-6.9 7.2-6.9 12.6a10 10 0 0 0 20 0c0-5.8-3.7-11.5-8.2-16.2Z" fill="url(#${uid}-a)"/>
    <path d="M21.1 15.8c.7 2.8-1 4.6-2.1 6-.7-1.3-.9-2.2-.8-3.4-2.1 1.7-3.9 4.2-3.9 7.3a5.7 5.7 0 0 0 11.4 0c0-3.6-2-7-4.6-9.9Z" fill="url(#${uid}-b)"/>
    <path d="M20 22.8c.4 1.3-.6 2.5-.6 3.7a2.6 2.6 0 0 0 5.2 0c0-1.6-1.4-2.8-2.6-3.7-.6-.4-1.5-.3-2 0Z" fill="#fff" fill-opacity="0.82"/>
    <path d="M11 11l1.2 2-2-.6zM30 13l1.4-.4-.9 1.6z" fill="#fde68a" fill-opacity="0.85"/>
  </svg>`,

  // Повелитель ленты — огненно-золотая корона на вишнёво-фиолетовом ядре
  feed_king: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="8" y1="10" x2="32" y2="30" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fef08a"/><stop offset="0.52" stop-color="#f59e0b"/><stop offset="1" stop-color="#be123c"/>
      </linearGradient>
    </defs>
    <path d="M9 11l1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6.6-1.6zM31 12l1.2.4-1.2.4-.4 1.2-.4-1.2-1.2-.4 1.2-.4.4-1.2z" fill="#fef08a" fill-opacity="0.85"/>
    <path d="M8.2 26.8L10.4 14l6.2 5.4L20 10.6l3.4 8.8 6.2-5.4 2.2 12.8H8.2Z" fill="url(#${uid}-a)"/>
    <path d="M11.6 25l1.2-7 4.4 3.9L20 14.5l2.8 7.4 4.4-3.9 1.2 7H11.6Z" fill="#fef9c3" fill-opacity="0.35"/>
    <rect x="9" y="27.4" width="22" height="3.2" rx="1.6" fill="#fde047"/>
    <circle cx="20" cy="9.6" r="2" fill="#fff"/>
    <circle cx="9.8" cy="13.2" r="1.7" fill="#fef08a"/>
    <circle cx="30.2" cy="13.2" r="1.7" fill="#fef08a"/>
    <path d="M20 20.5l1.6 2.5-1.6 2.5-1.6-2.5 1.6-2.5Z" fill="#fff"/>
  </svg>`,

  // Архимаг дискуссий — яркая неоновая молния с осколками (как 3-й значок в референсе!)
  archmage: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="20" y1="6" x2="20" y2="34" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fff"/><stop offset="0.5" stop-color="#f5d0fe"/><stop offset="1" stop-color="#d946ef"/>
      </linearGradient>
    </defs>
    <path d="M10.5 13l3.2 1-1.2 2.4zM29 12.5l-3 .9 1 2.2zM9.8 25l3.1-.8-1-2.2zM29.6 25.5l-2.8-1.4.8-2.2zM20 6.5l1.4 3h-2.8z" fill="#fde68a" fill-opacity="0.88"/>
    <path d="M26.5 7.5L12.8 21.2h6.8l-5.8 11.6L28.5 18h-7l5-10.5Z" fill="url(#${uid}-a)"/>
    <path d="M26.5 7.5L12.8 21.2h6.8l-5.8 11.6L28.5 18h-7l5-10.5Z" stroke="#e879f9" stroke-width="1.4" stroke-linejoin="round" stroke-opacity="0.75"/>
  </svg>`,

  // Хелпер — сияющий щит с золотой каймой и ромбом (как центральный щит в референсе!)
  helper: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-rim" x1="10" y1="7" x2="30" y2="33" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fef08a"/><stop offset="0.55" stop-color="#f59e0b"/><stop offset="1" stop-color="#b45309"/>
      </linearGradient>
      <linearGradient id="${uid}-core" x1="20" y1="9" x2="20" y2="31" gradientUnits="userSpaceOnUse">
        <stop stop-color="#c084fc"/><stop offset="0.55" stop-color="#7c3aed"/><stop offset="1" stop-color="#4c1d95"/>
      </linearGradient>
      <linearGradient id="${uid}-gem" x1="16" y1="15" x2="24" y2="25" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fef9c3"/><stop offset="1" stop-color="#f59e0b"/>
      </linearGradient>
    </defs>
    <path d="M20 6.5l11.2 4.3v8.4c0 6.7-4.5 12-11.2 14.3C13.3 31.2 8.8 25.9 8.8 19.2v-8.4L20 6.5Z" fill="url(#${uid}-rim)"/>
    <path d="M20 9.4l8.4 3.2v6.5c0 5.1-3.4 9.1-8.4 10.9-5-1.8-8.4-5.8-8.4-10.9v-6.5L20 9.4Z" fill="url(#${uid}-core)"/>
    <path d="M20 13.8l2 4.2 4.2 2-4.2 2-2 4.2-2-4.2-4.2-2 4.2-2 2-4.2Z" fill="url(#${uid}-gem)"/>
  </svg>`,

  // Оракул железа — золотые лучи / солнечный чип на бордово-пурпурном ядре
  hardware_oracle: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="8" y1="8" x2="32" y2="32" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fef9c3"/><stop offset="0.55" stop-color="#fbbf24"/><stop offset="1" stop-color="#ea580c"/>
      </linearGradient>
    </defs>
    <path d="M20 7.2v4.6M20 28.2v4.6M7.2 20h4.6M28.2 20h4.6M11 11l3.2 3.2M25.8 25.8L29 29M29 11l-3.2 3.2M14.2 25.8L11 29" stroke="url(#${uid}-a)" stroke-width="2.6" stroke-linecap="round"/>
    <rect x="12.8" y="12.8" width="14.4" height="14.4" rx="3.8" fill="url(#${uid}-a)"/>
    <rect x="16.2" y="16.2" width="7.6" height="7.6" rx="2" fill="#451a03"/>
    <circle cx="20" cy="20" r="2.1" fill="#fef08a"/>
  </svg>`,

  // 10 лет на Клубе — ветеранский золотой медальон со щитом и цифрой 10
  ten: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="20" y1="7" x2="20" y2="33" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fef9c3"/><stop offset="0.5" stop-color="#fbbf24"/><stop offset="1" stop-color="#ea580c"/>
      </linearGradient>
    </defs>
    <path d="M20 6.8l10.6 4.2v7.8c0 6.5-4.3 11.7-10.6 13.8C13.7 30.5 9.4 25.3 9.4 18.8V11L20 6.8Z" fill="url(#${uid}-a)" fill-opacity="0.28" stroke="url(#${uid}-a)" stroke-width="2.2"/>
    <path d="M20 9.6l1.1 2.2 2.4.4-1.7 1.7.4 2.4-2.2-1.1-2.2 1.1.4-2.4-1.7-1.7 2.4-.4 1.1-2.2Z" fill="#fef08a"/>
    <text x="20" y="26.4" text-anchor="middle" fill="#fef9c3" font-family="PT Sans, sans-serif" font-size="14" font-weight="700" letter-spacing="-0.6">10</text>
  </svg>`,

  // Сумеречный воин — энергетический полумесяц / вихрь (как правый нижний в референсе!)
  twilight: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="10" y1="8" x2="31" y2="31" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fef08a"/><stop offset="0.45" stop-color="#c084fc"/><stop offset="1" stop-color="#38bdf8"/>
      </linearGradient>
    </defs>
    <path d="M29.8 25.6A11.5 11.5 0 1 1 20.4 8.2a13.5 13.5 0 0 0 9.4 17.4Z" fill="url(#${uid}-a)"/>
    <circle cx="20.4" cy="20" r="8.2" stroke="#e9d5ff" stroke-width="1.4" stroke-opacity="0.45" stroke-dasharray="10 6"/>
    <path d="M26.5 10l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2 1.2-3Z" fill="#fff"/>
  </svg>`,

  // Мастер на все руки — ледяная S-молния / вихрь (как левый нижний в референсе!)
  jack_of_all: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="10" y1="7" x2="30" y2="33" gradientUnits="userSpaceOnUse">
        <stop stop-color="#e0f2fe"/><stop offset="0.5" stop-color="#22d3ee"/><stop offset="1" stop-color="#6366f1"/>
      </linearGradient>
    </defs>
    <path d="M24.2 7.5c-5.8.6-9.8 4.4-9.8 8.3 0 3.7 3.8 5.2 7.4 6.2 2.4.7 3.7 1.8 3.1 3.7-.7 2.2-3.4 4.2-8.4 4.7 6.8.5 12-3 12-7.8 0-4-3.7-5.6-7.3-6.6-2.5-.7-3.7-1.6-3.2-3.5.6-2 2.8-3.8 6.2-5Z" fill="url(#${uid}-a)"/>
    <path d="M10.5 14l2.2-1.2-.8 2.4zM29.8 26.8l-2.3 1.1.9-2.3zM28 11l1.5.5-1.5.5-.5 1.5-.5-1.5-1.5-.5 1.5-.5.5-1.5z" fill="#cffafe" fill-opacity="0.88"/>
  </svg>`,

  // Первый контакт — светящийся бабл приветствия и искра сигнала
  first_contact: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="8" y1="9" x2="32" y2="31" gradientUnits="userSpaceOnUse">
        <stop stop-color="#bae6fd"/><stop offset="0.55" stop-color="#38bdf8"/><stop offset="1" stop-color="#0284c7"/>
      </linearGradient>
    </defs>
    <path d="M10 13.5C10 11 12 9 14.5 9h11C28 9 30 11 30 13.5v8.2c0 2.5-2 4.5-4.5 4.5H17l-5.2 4.1c-.7.6-1.8.1-1.8-.8V13.5Z" fill="url(#${uid}-a)"/>
    <circle cx="15.5" cy="17.6" r="1.8" fill="#fff"/>
    <circle cx="20" cy="17.6" r="1.8" fill="#fef08a"/>
    <circle cx="24.5" cy="17.6" r="1.8" fill="#fff"/>
    <path d="M29.5 7.5l1.2 2.4 2.4 1.2-2.4 1.2-1.2 2.4-1.2-2.4-2.4-1.2 2.4-1.2 1.2-2.4Z" fill="#fef08a"/>
  </svg>`,

  // Первая сборка — стилизованный системный блок / куб сборки с неоновым окном
  first_build: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="10" y1="7" x2="30" y2="33" gradientUnits="userSpaceOnUse">
        <stop stop-color="#93c5fd"/><stop offset="0.55" stop-color="#3b82f6"/><stop offset="1" stop-color="#1d4ed8"/>
      </linearGradient>
    </defs>
    <rect x="10.5" y="7.8" width="19" height="24.4" rx="3.8" fill="url(#${uid}-a)"/>
    <rect x="13.5" y="11" width="13" height="12.5" rx="2.2" fill="#0f172a"/>
    <path d="M16.4 17.2l2.3 2.4 4.9-5" stroke="#5eead4" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="20" cy="27.4" r="2.1" fill="#fde047"/>
  </svg>`,

  // Разгон пошёл — спидометр / тахометр с огненной стрелкой
  overclock: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="7" y1="24" x2="33" y2="12" gradientUnits="userSpaceOnUse">
        <stop stop-color="#34d399"/><stop offset="0.5" stop-color="#fde047"/><stop offset="1" stop-color="#ef4444"/>
      </linearGradient>
    </defs>
    <path d="M9.2 26.2a11.8 11.8 0 1 1 21.6 0" stroke="url(#${uid}-a)" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M20 22.8l7.2-8.2" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="20" cy="23.2" r="3" fill="#fde047" stroke="#7c2d12" stroke-width="1"/>
    <path d="M14 28.5h12" stroke="#fed7aa" stroke-width="2" stroke-linecap="round" stroke-opacity="0.7"/>
  </svg>`,

  // Искра в треде — яркая вспышка диалога
  thread_spark: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="9" y1="7" x2="31" y2="33" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fef08a"/><stop offset="0.5" stop-color="#fb923c"/><stop offset="1" stop-color="#f43f5e"/>
      </linearGradient>
    </defs>
    <path d="M20 6.5l3.2 8.2 8.3 3.3-8.3 3.3L20 29.5l-3.2-8.2L8.5 18l8.3-3.3L20 6.5Z" fill="url(#${uid}-a)"/>
    <path d="M20 12.2l1.4 3.8 3.8 1.5-3.8 1.5L20 22.8l-1.4-3.8-3.8-1.5 3.8-1.5L20 12.2Z" fill="#fff"/>
    <circle cx="28.5" cy="9.5" r="1.5" fill="#fef08a"/>
    <circle cx="10.8" cy="27.5" r="1.3" fill="#fda4af"/>
  </svg>`,

  // Душа треда — сияющее сердце с аурой
  thread_soul: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="8" y1="10" x2="32" y2="31" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fda4af"/><stop offset="0.48" stop-color="#ec4899"/><stop offset="1" stop-color="#9333ea"/>
      </linearGradient>
    </defs>
    <path d="M20 31.2S8.2 23.9 8.2 15.8A6.3 6.3 0 0 1 20 12.9a6.3 6.3 0 0 1 11.8 2.9c0 8.1-11.8 15.4-11.8 15.4Z" fill="url(#${uid}-a)"/>
    <path d="M13.6 13.8a3.2 3.2 0 0 1 3.6-1.2" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-opacity="0.78"/>
    <path d="M29.2 9l1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1 1-2.2Z" fill="#fef08a"/>
  </svg>`,

  // Скорая техпомощь — светящийся крест помощи в ромбе/щитке
  first_aid: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="9" y1="9" x2="31" y2="31" gradientUnits="userSpaceOnUse">
        <stop stop-color="#a7f3d0"/><stop offset="0.52" stop-color="#10b981"/><stop offset="1" stop-color="#047857"/>
      </linearGradient>
    </defs>
    <circle cx="20" cy="20" r="11.5" fill="url(#${uid}-a)"/>
    <path d="M17.2 12.2h5.6v5h5v5.6h-5v5h-5.6v-5h-5v-5.6h5v-5Z" fill="#fff"/>
    <path d="M29.5 8.5l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2Z" fill="#fef08a"/>
  </svg>`,

  // Свой в доску — праздничная медаль-звезда со свечением
  club_year: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="9" y1="7" x2="31" y2="32" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fef08a"/><stop offset="0.5" stop-color="#f59e0b"/><stop offset="1" stop-color="#d97706"/>
      </linearGradient>
    </defs>
    <path d="M20 7.2l3.8 7.8 8.6 1.2-6.2 6 1.5 8.6L20 26.8l-7.7 4 1.5-8.6-6.2-6 8.6-1.2L20 7.2Z" fill="url(#${uid}-a)"/>
    <path d="M20 12.4l1.9 3.9 4.3.6-3.1 3 .7 4.3-3.8-2-3.8 2 .7-4.3-3.1-3 4.3-.6 1.9-3.9Z" fill="#fff" fill-opacity="0.55"/>
  </svg>`,

  // Хранитель лора — сияющая раскрытая книга с магической искрой
  lore_keeper: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="7" y1="14" x2="33" y2="30" gradientUnits="userSpaceOnUse">
        <stop stop-color="#ddd6fe"/><stop offset="0.55" stop-color="#a78bfa"/><stop offset="1" stop-color="#6d28d9"/>
      </linearGradient>
    </defs>
    <path d="M20 14.5c-3-2.4-7.5-2.8-11.2-1.8v14.8c3.7-1 8.2-.6 11.2 1.8 3-2.4 7.5-2.8 11.2-1.8V12.7c-3.7-1-8.2-.6-11.2 1.8Z" fill="url(#${uid}-a)"/>
    <path d="M20 14.5v14.8" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M20 6.5l1.4 3 3 1.4-3 1.4L20 15.3l-1.4-3-3-1.4 3-1.4L20 6.5Z" fill="#fde047"/>
  </svg>`,

  // Без перезагрузки — неоновый знак бесконечности / цикл аптайма
  no_reboot: uid => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-a" x1="6" y1="14" x2="34" y2="26" gradientUnits="userSpaceOnUse">
        <stop stop-color="#5eead4"/><stop offset="0.5" stop-color="#34d399"/><stop offset="1" stop-color="#38bdf8"/>
      </linearGradient>
    </defs>
    <path d="M13.5 14.5c-3 0-5.5 2.4-5.5 5.5s2.5 5.5 5.5 5.5c4.2 0 8.8-11 13-11 3 0 5.5 2.4 5.5 5.5s-2.5 5.5-5.5 5.5c-4.2 0-8.8-11-13-11Z" stroke="url(#${uid}-a)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="13.5" cy="20" r="1.4" fill="#fef08a"/>
    <circle cx="26.5" cy="20" r="1.4" fill="#fff"/>
  </svg>`
};

let nickBadgeUidCounter = 0;
function renderNickBadgeIcon(awardOrId, extraClass = '') {
  const id = typeof awardOrId === 'string' ? awardOrId : awardOrId?.id;
  const builder = NICK_BADGE_ICONS[id];
  if (!builder) return '';
  nickBadgeUidCounter += 1;
  return `<span class="nb-icon nb-${id}${extraClass ? ` ${extraClass}` : ''}" aria-hidden="true"><span class="nb-core">${builder(`nbg${nickBadgeUidCounter}`)}</span></span>`;
}

const AUTHOR_COVER_FILLS = [
  { id: 'ghost_night', kind: 'color', value: '#29185e', label: 'Ночной призрак', unlockBy: null, tone: 'dark' },
  { id: 'alien_violet', kind: 'color', value: '#4d3692', label: 'Фиолетовый пришелец', unlockBy: null, tone: 'dark' },
  { id: 'dns_orange', kind: 'color', value: '#FC8507', label: 'Оранжевый DNS', unlockBy: 'first_build', tone: 'light' },
  { id: 'teal', kind: 'color', value: '#0f766e', label: 'Бирюзовый', unlockBy: 'first_build', tone: 'dark' },
  { id: 'slate', kind: 'color', value: '#334155', label: 'Графитовый', unlockBy: 'first_build', tone: 'dark' },
  { id: 'twilight_grad', kind: 'gradient', value: 'linear-gradient(135deg, #1e1b4b 0%, #7c3aed 55%, #db2777 100%)', label: 'Сумеречный градиент', unlockBy: 'twilight', tone: 'dark' },
  { id: 'hit_grad', kind: 'gradient', value: 'linear-gradient(135deg, #FC8507 0%, #F43F5E 100%)', label: 'Градиент «Хит»', unlockBy: 'feed_king', tone: 'light' },
  { id: 'vet_grad', kind: 'gradient', value: 'linear-gradient(135deg, #FDE047 0%, #EA580C 100%)', label: 'Золотой градиент', unlockBy: 'ten', tone: 'light' },
  { id: 'coral', kind: 'color', value: '#E85D4C', label: 'Коралловый', unlockBy: 'archmage', tone: 'light' },
  { id: 'emerald', kind: 'color', value: '#047857', label: 'Изумрудный', unlockBy: 'no_reboot', tone: 'dark' },
  { id: 'rgb_grad', kind: 'gradient', value: 'conic-gradient(from 180deg, #ff5e5e, #ffbd2e, #34d399, #38bdf8, #a855f7, #ff5e5e)', label: 'RGB-перелив', unlockBy: 'jack_of_all', tone: 'dark' },
  /* Размытые фото-фоны (assets/cover-fills). value — CSS-шорткат background, без кавычек внутри url(). */
  { id: 'blur_amethyst', kind: 'image', value: 'url(assets/cover-fills/blur-amethyst.png) center / cover no-repeat, #4a2f7a', label: 'Аметистовая дымка', unlockBy: null, tone: 'dark' },
  { id: 'blur_indigo', kind: 'image', value: 'url(assets/cover-fills/blur-indigo.png) center / cover no-repeat, #3f3477', label: 'Индиго', unlockBy: null, tone: 'dark' },
  { id: 'blur_mist', kind: 'image', value: 'url(assets/cover-fills/blur-mist.png) center / cover no-repeat, #6f7898', label: 'Утренний туман', unlockBy: null, tone: 'dark' },
  { id: 'blur_aurora', kind: 'image', value: 'url(assets/cover-fills/blur-aurora.png) center / cover no-repeat, #2a6a5e', label: 'Аврора', unlockBy: null, tone: 'dark' },
  { id: 'blur_sunset', kind: 'image', value: 'url(assets/cover-fills/blur-sunset.png) center / cover no-repeat, #8a5a6e', label: 'Закат', unlockBy: null, tone: 'dark' },
  { id: 'blur_neon', kind: 'image', value: 'url(assets/cover-fills/blur-neon.png) center / cover no-repeat, #2b3a5c', label: 'Неоновая ночь', unlockBy: null, tone: 'dark' }
];

const AUTHOR_COVER_ICONS = [
  { id: 'none', label: 'Без иконок', src: null, unlockBy: null },
  { id: 'ghost', label: 'Призрак', src: 'assets/cover-icons/ghost.svg', unlockBy: null },
  { id: 'alien', label: 'Пришелец', src: 'assets/cover-icons/alien.svg', unlockBy: null },
  { id: 'star', label: 'Звезда', src: 'assets/cover-icons/star.svg', unlockBy: 'first_build' },
  { id: 'star_four', label: 'Искра', src: 'assets/cover-icons/star-four.svg', unlockBy: 'first_build' },
  { id: 'sunglasses', label: 'Очки', src: 'assets/cover-icons/sunglasses.svg', unlockBy: 'overclock' },
  { id: 'game', label: 'Геймпад', src: 'assets/cover-icons/game-controller.svg', unlockBy: 'keyboard' },
  { id: 'sword', label: 'Меч', src: 'assets/cover-icons/sword.svg', unlockBy: 'twilight' },
  { id: 'bug', label: 'Жук', src: 'assets/cover-icons/bug.svg', unlockBy: 'editor' },
  { id: 'puzzle', label: 'Пазл', src: 'assets/cover-icons/puzzle.svg', unlockBy: 'helper' },
  { id: 'flower', label: 'Цветок', src: 'assets/cover-icons/flower.svg', unlockBy: 'first_aid' },
  { id: 'cat', label: 'Кот', src: 'assets/cover-icons/cat.svg', unlockBy: 'club_year' },
  { id: 'snowflake', label: 'Снежинка', src: 'assets/cover-icons/snowflake.svg', unlockBy: 'no_reboot' },
  { id: 'shooting_star', label: 'Падающая звезда', src: 'assets/cover-icons/shooting-star.svg', unlockBy: 'ten' },
  { id: 'basketball', label: 'Баскетбол', src: 'assets/cover-icons/basketball.svg', unlockBy: 'lore_keeper' },
  { id: 'soccer', label: 'Футбол', src: 'assets/cover-icons/soccer.svg', unlockBy: 'feed_king' },
  { id: 'coins', label: 'Монеты', src: 'assets/cover-icons/coins.svg', unlockBy: 'hardware_oracle' },
  { id: 'virus', label: 'Вирус', src: 'assets/cover-icons/virus.svg', unlockBy: 'archmage' },
  { id: 'biohazard', label: 'Биоугроза', src: 'assets/cover-icons/biohazard.svg', unlockBy: 'archmage' },
  { id: 'eyes', label: 'Глаза', src: 'assets/cover-icons/eyes.svg', unlockBy: 'thread_soul' },
  { id: 'confetti', label: 'Конфетти', src: 'assets/cover-icons/confetti.svg', unlockBy: 'feed_king' },
  { id: 'checkerboard', label: 'Шахматка', src: 'assets/cover-icons/checkerboard.svg', unlockBy: 'thread_spark' },
  { id: 'orange_slice', label: 'Апельсин', src: 'assets/cover-icons/orange-slice.svg', unlockBy: 'lore_keeper' },
  { id: 'tree_palm', label: 'Пальма', src: 'assets/cover-icons/tree-palm.svg', unlockBy: 'jack_of_all' }
];

function isCoverUnlockOpen(item) {
  if (!item || !item.unlockBy) return true;
  return Boolean(AUTHOR_AWARDS.find(a => a.id === item.unlockBy && a.earned));
}

function getCoverUnlockInfo(item) {
  if (!item || !item.unlockBy) return { unlocked: true, reason: 'Доступно всем' };
  const reqAward = AUTHOR_AWARDS.find(a => a.id === item.unlockBy);
  const unlocked = isCoverUnlockOpen(item);
  if (unlocked) {
    return {
      unlocked: true,
      reason: reqAward && !reqAward.secret ? `Открыто за «${reqAward.title}»` : 'Открыто'
    };
  }
  const awardTitle = reqAward && !reqAward.secret ? `«${reqAward.title}»` : 'секретную награду';
  const descPart = reqAward && !reqAward.secret && reqAward.description ? ` — ${reqAward.description}` : '';
  return {
    unlocked: false,
    reason: `Откроется за награду ${awardTitle}${descPart}`
  };
}

function getAuthorCoverFill(fillId) {
  return AUTHOR_COVER_FILLS.find(f => f.id === fillId) || AUTHOR_COVER_FILLS[0];
}

function getAuthorCoverIcon(iconId) {
  return AUTHOR_COVER_ICONS.find(i => i.id === iconId) || AUTHOR_COVER_ICONS[0];
}

/* Раскладка иконок фиксированная (COVER_ICON_LAYOUT в data-clubs.js), меняется только картинка. */
function renderAuthorCoverIconsHtml(iconId) {
  const icon = getAuthorCoverIcon(iconId);
  if (!icon || !icon.src) return '';
  return renderCoverPatternHtml(icon.src);
}

function applyAuthorCoverView(root, coverState, iconCount = 28) {
  if (!root) return;
  const fill = getAuthorCoverFill(coverState?.fillId);
  const icon = getAuthorCoverIcon(coverState?.iconId);
  const img = root.querySelector('[data-cover-img]');
  const fillEl = root.querySelector('[data-cover-fill]');
  const iconsEl = root.querySelector('[data-cover-icons]');
  if (img) img.hidden = true;
  /* Тип заливки на корне: для фото-фонов CSS отключает тёмную вуаль .hero-dim/.pe-preview-dim */
  root.dataset.coverKind = fill.kind || 'color';
  if (fillEl) {
    fillEl.hidden = false;
    fillEl.style.background = fill.value;
  }
  if (iconsEl) {
    const tone = fill.tone || 'dark';
    iconsEl.className = iconsEl.className.replace(/\bis-(dark|light)\b/g, '').trim() + ` is-${tone}`;
    iconsEl.innerHTML = renderAuthorCoverIconsHtml(icon?.id, iconCount);
  }
}
