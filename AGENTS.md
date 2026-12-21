# AGENTS.md — правила работы с репозиторием

## Экономия контекста (обязательно)
- **НЕ читать и НЕ искать внутри `vendor/comments-widget.js` и `vendor/comments-widget.css`** (~600 КБ минифицированного кода виджета комментариев), если пользователь прямо не попросил править сам виджет.
- Открывать только целевые файлы из карты ниже, а не читать все модули подряд.
- Проект работает без сборщика: все скрипты подключаются в `index.html` классическими тегами `<script src="...">` в строгом порядке (глобальная область видимости общая; `js/init.js` всегда последний). Не переводить на `type="module"`, чтобы не сломать работу с `file://`.
- При добавлении нового JS/CSS модуля обязательно подключать его в `index.html` и обновлять эту карту.

## Карта файлов

### Точка входа и сторонние файлы
- `index.html` — разметка всех экранов (`viewCatalog`, `viewCommunity`, `viewAuthor`, `viewNotifications`, `viewAuthorAnalytics`, `viewArticle`) и порядок подключения CSS/JS.
- `vendor/comments-widget.js`, `vendor/comments-widget.css` — минифицированный виджет комментариев (не трогать без прямого запроса).
- `assets/` — SVG/PNG иконки, обложки, аватары, иллюстрации.

### JavaScript (`js/`)
1. `js/card-sfx.js` — звуковые эффекты карточек наград.
2. `js/card-fx.js` — визуальные 3D/голографические эффекты карточек наград.
3. `js/data-clubs.js` — `NAV_ITEMS`, `CATEGORIES`, `CLUBS` (данные сообществ и постов).
4. `js/core.js` — `state`, `el`, `formatCompact`, `showToast`, `getActiveClub`, `renderSidebarNav`, `setView`, блокировка скролла и мобильное меню.
5. `js/catalog-community.js` — каталог сообществ и страница клуба (`renderCategoryTabs`, `renderCatalog`, `renderCommunityPage`, `renderActionsHtml`, `renderClubFeed`).
6. `js/modals-create.js` — `POST_TYPES`, `closeModal`, инструменты Editor.js, `openCreateModal` (создание клуба и редактор поста).
7. `js/author-status-sectors.js` — статусы автора, сектора, `authorProgression`, `SECTOR_PEERS`, модалки статуса и рейтинга сектора.
8. `js/author-awards-data.js` — палитра рамок (`AUTHOR_RING_PALETTE`), ветки и список наград (`AUTHOR_AWARDS`), медальоны у ника (`NICK_BADGE_ICONS`).
9. `js/author-profile.js` — `AUTHOR_POSTS`, `authorState`, `renderAuthorPage`, `renderAuthorFeed`, `openBestiaryAwardCard`, `openAllAwardsModal`.
10. `js/author-analytics.js` — состояние, данные и рендер страницы аналитики автора (`renderAuthorAnalyticsPage`).
11. `js/author-edit-modal.js` — модальное окно редактирования профиля автора (`openAuthorEditModal`).
12. `js/events.js` — глобальные обработчики click/input/keydown/nav/overlay.
13. `js/notifications.js` — `NOTIFICATIONS_SEED`, `notifState`, поповер и страница уведомлений, `openShopOrderModal`, действия.
14. `js/notifications-live.js` — летающие эффекты уведомлений, симуляция входящих уведомлений и обработчики кликов по уведомлениям.
15. `js/article.js` — `ARTICLE_CONTENTS`, поповер реакций-эмодзи, `renderArticlePage`, `openArticle`, действия статьи.
16. `js/init.js` — стартовые вызовы инициализации (должен подключаться последним).

### Стили (`css/`)
- `css/base-layout.css` — `:root`, базовый сброс, шапка, сайдбар, основная колонка, hero, панели.
- `css/catalog-community.css` — каталог, карточки клубов, страница сообщества, закреплённые посты, лента, табы/теги, стековые эмодзи-реакции, события и участники.
- `css/modals-editor.css` — фон модалок, тосты, базовый адаптив, редактор поста в стиле DTF.
- `css/author-profile.css` — экран профиля автора, пилюли, полка наград, список сообществ.
- `css/award-card-3d.css` — 3D-просмотрщик коллекционных карточек наград (блик, фольга, глиттер, закрытая карточка).
- `css/notifications.css` — колокольчик, летающие FX, поповер и центр уведомлений, модалка заказа магазина.
- `css/author-edit-modal.css` — модальное окно редактирования профиля автора.
- `css/medallions.css` — иконки-медальоны у ника, полка медальонов и арт внутри 3D-карточек.
- `css/status-sector-modals.css` — модалки статуса автора и рейтинга сектора.
- `css/author-analytics.css` — KPI, графики, воронка, таблица публикаций и аудитория.
- `css/article.css` — кликабельная закреплённая карточка и экран статьи.
