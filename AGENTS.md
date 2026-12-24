# AGENTS.md — правила работы с репозиторием

## Экономия контекста (обязательно)
- **НЕ перечитывать весь проект и уже прочитанные файлы**: перед началом работы не делать полный обзор репозитория и не читать повторно уже просмотренные участки, если файл не менялся.
- **Читать только нужные файлы и только нужные функции**: сначала выбрать зону по таблице маршрутов, найти нужную функцию/блок поиском (по имени символа или селектора) и читать только её диапазон строк (`StartLine`/`EndLine`), а не файл целиком.
- **НЕ читать и НЕ искать внутри `vendor/comments-widget.js` и `vendor/comments-widget.css`** (~600 КБ минифицированного кода виджета комментариев), если пользователь прямо не попросил править сам виджет. Эти файлы и растровые картинки закрыты в `.cursorignore`.
- **НЕ читать PNG/JPG/WebP/GIF** из `assets/`: для правок кода они не нужны. SVG можно открывать точечно, если меняется конкретная иконка.
- Открывать **только** файлы выбранной зоны из таблицы маршрутов. Не читать все модули `js/` и `css/` подряд для точечной правки.
- `index.html` открывать, только если меняется разметка, `id` или порядок CSS/JS. Для одного экрана читать соответствующий блок (`viewCatalog`, `viewCommunity`, `viewAuthor`, `viewNotifications`, `viewAuthorAnalytics`, `viewArticle`).
- `js/events.js` открывать, только если меняется обработчик click/input/keydown. `js/core.js` — только если меняется `state`, `setView`, тост, сайдбар или мобильное меню.
- Проект работает без сборщика: все скрипты подключаются в `index.html` классическими тегами `<script src="...">` в строгом порядке (глобальная область видимости общая; `js/init.js` всегда последний). Не переводить на `type="module"`, чтобы не сломать работу с `file://`.
- При добавлении нового JS/CSS модуля обязательно подключать его в `index.html` и обновлять карту файлов и таблицу маршрутов.

## Маршруты: задача → файлы

| Задача | Открыть | Не открывать без нужды |
|---|---|---|
| Шапка, сайдбар, сетка, тема, мобильное меню | `css/base-layout.css`, `js/core.js`, блок шапки/сайдбара в `index.html` | экраны автора, статьи, уведомлений |
| Каталог сообществ | `js/catalog-community.js`, `js/data-clubs.js`, `css/catalog-community.css`, блок `viewCatalog` | `js/author-*.js`, `js/article.js`, `js/notifications*.js` |
| Страница клуба, лента, закрепы | `js/catalog-community.js`, `js/data-clubs.js`, `css/catalog-community.css`, блок `viewCommunity` | профиль автора, аналитика, статья |
| Создание клуба / редактор поста | `js/modals-create.js`, `css/modals-editor.css` | ленты, награды, уведомления |
| Профиль автора, лента автора | `js/author-profile.js`, `css/author-profile.css`, блок `viewAuthor` | каталог, статья, аналитика |
| Награды, 3D-карточка, медальоны, рамки | `js/author-awards-data.js`, `js/author-profile.js`, `js/card-fx.js`, `js/card-sfx.js`, `css/award-card-3d.css`, `css/medallions.css` | каталог, уведомления, статья |
| Статус автора и рейтинг сектора | `js/author-status-sectors.js`, `css/status-sector-modals.css` | остальные author-модули |
| Редактирование профиля | `js/author-edit-modal.js`, `css/author-edit-modal.css` | аналитика, статья |
| Аналитика автора | `js/author-analytics.js`, `css/author-analytics.css` | профиль, награды |
| Уведомления, колокольчик, магазин | `js/notifications.js`, `js/notifications-live.js`, `css/notifications.css` | каталог, автор, статья |
| Статья, реакции, комментарии на странице статьи | `js/article.js`, `css/article.css`, блок `viewArticle` | виджет `vendor/`, каталог |
| Общие клики, Escape, оверлеи | `js/events.js` + модуль экрана, к которому относится действие | все остальные экраны |
| Старт приложения | `js/init.js` | UI-модули, если баг не в инициализации |

Если задача затрагивает две зоны (например клик в ленте открывает статью), открыть обе строки таблицы и больше ничего.

## Карта файлов

### Точка входа и сторонние файлы
- `index.html` — разметка всех экранов (`viewCatalog`, `viewCommunity`, `viewAuthor`, `viewNotifications`, `viewAuthorAnalytics`, `viewArticle`) и порядок подключения CSS/JS.
- `vendor/comments-widget.js`, `vendor/comments-widget.css` — минифицированный виджет комментариев (не трогать без прямого запроса).
- `assets/` — SVG/PNG иконки, обложки, аватары, иллюстрации. Растры (`png/jpg/webp/gif`) закрыты ignore-файлами; для кода открывать только нужный SVG.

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
