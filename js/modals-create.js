/* ==================== MODALS ==================== */
const POST_TYPES = [
  { id: 'short', label: 'Небольшой пост', tag: 'Пост', hint: 'Быстрая заметка, вопрос или мысль' },
  { id: 'review', label: 'Обзор', tag: 'Обзоры', hint: 'Тесты, сравнения и разбор устройств' },
  { id: 'news', label: 'Новость', tag: 'Новости', hint: 'Анонсы, релизы и свежие события' },
  { id: 'blog', label: 'Блог', tag: 'Блоги', hint: 'Личный опыт, гайд или история' }
];

let postEditorInstance = null;
let pickerOutsideHandler = null;
let activeCardCleanup = null;

function closeModal() {
  if (activeCardCleanup) {
    try { activeCardCleanup(); } catch {}
    activeCardCleanup = null;
  }
  if (postEditorInstance && typeof postEditorInstance.destroy === 'function') {
    try { postEditorInstance.destroy(); } catch {}
  }
  postEditorInstance = null;
  if (pickerOutsideHandler) {
    document.removeEventListener('click', pickerOutsideHandler);
    pickerOutsideHandler = null;
  }
  el.modalBackdrop.hidden = true;
  el.modalBackdrop.classList.remove('is-fullscreen-backdrop', 'is-award-showcase');
  el.modalDialog.className = 'modal narrow';
  el.modalDefaultHead.hidden = false;
  el.modalBody.innerHTML = '';
  syncOverlayScrollLock();
}

function renderClubMiniAvatarHtml(club) {
  if (!club) {
    return `<span class="comm-picker-avatar-none"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></span>`;
  }
  if (club.customAvatar) {
    return `<img class="bg" src="${club.customAvatar}" alt="" />`;
  }
  return `<img class="bg" src="${club.bgSvg}" alt="" /><img class="fg" src="${club.iconSvg}" alt="" />`;
}

function buildEditorJsTools() {
  const tools = {};
  if (window.Header) {
    tools.header = {
      class: window.Header,
      inlineToolbar: true,
      config: { placeholder: 'Заголовок раздела', levels: [2, 3], defaultLevel: 2 }
    };
  }
  const ListClass = window.List || window.EditorjsList;
  if (ListClass) {
    tools.list = { class: ListClass, inlineToolbar: true };
  }
  if (window.Quote) {
    tools.quote = {
      class: window.Quote,
      inlineToolbar: true,
      config: { quotePlaceholder: 'Текст цитаты', captionPlaceholder: 'Автор или источник' }
    };
  }
  if (window.CodeTool) {
    tools.code = {
      class: window.CodeTool,
      config: { placeholder: 'Вставьте фрагмент кода...' }
    };
  }
  if (window.Delimiter) {
    tools.delimiter = window.Delimiter;
  }
  if (window.ImageTool) {
    tools.image = {
      class: window.ImageTool,
      config: {
        uploader: {
          uploadByFile(file) {
            return Promise.resolve({ success: 1, file: { url: URL.createObjectURL(file) } });
          },
          uploadByUrl(url) {
            return Promise.resolve({ success: 1, file: { url } });
          }
        }
      }
    };
  }
  return tools;
}

function stripHtmlTags(html) {
  const tmp = document.createElement('div');
  tmp.innerHTML = String(html || '');
  return (tmp.textContent || tmp.innerText || '').replace(/\s+/g, ' ').trim();
}

function extractPostSummary(blocks) {
  let excerpt = '';
  let firstImage = '';
  for (const block of blocks || []) {
    if (!excerpt && (block.type === 'paragraph' || block.type === 'header' || block.type === 'quote')) {
      const text = stripHtmlTags(block.data?.text);
      if (text) excerpt = text;
    }
    if (!firstImage && block.type === 'image' && block.data?.file?.url) {
      firstImage = block.data.file.url;
    }
    if (excerpt && firstImage) break;
  }
  return { excerpt, firstImage };
}

function openCreateModal(mode) {
  closeModal();
  el.modalBackdrop.hidden = false;
  syncOverlayScrollLock();
  if (mode === 'club') {
    el.modalDialog.className = 'modal profile-edit-modal cc-modal';
    el.modalDefaultHead.hidden = true;

    const sectionAvatarMap = {
      'Железо и ПК': { bgSvg: 'assets/c-chip-bg.svg', iconSvg: 'assets/c-chip-icon.svg' },
      'Игры и настолки': { bgSvg: 'assets/c-dice-bg.svg', iconSvg: 'assets/c-dice-icon.svg' },
      'Хобби': { bgSvg: 'assets/c-cat-bg.svg', iconSvg: 'assets/c-cat-icon.svg' },
      'Кулинария': { bgSvg: 'assets/c-pot-bg.svg', iconSvg: 'assets/c-pot-icon.svg' },
      'Научпоп': { bgSvg: 'assets/c-atom-bg.svg', iconSvg: 'assets/c-atom-icon.svg' }
    };
    const availableSections = [
      ...CATEGORIES.filter(c => c !== 'Все'),
      ...(typeof EXTRA_CATEGORIES !== 'undefined' ? EXTRA_CATEGORIES : [])
    ];
    let draftTitle = '';
    let draftBio = '';
    let draftSections = [availableSections[0] || 'Железо и ПК'];
    let draftCoverFillId = AUTHOR_COVER_FILLS[0].id;
    let draftCoverIconId = 'star_four';

    const checkIconSvg = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2.5 7.2 5.6 10.2 11.5 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const noneBadgeSvg = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="5.5" stroke="currentColor" stroke-width="1.5"/><path d="M4.2 11.8 11.8 4.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';

    const getFillObj = () => AUTHOR_COVER_FILLS.find(f => f.id === draftCoverFillId) || AUTHOR_COVER_FILLS[0];
    const getIconObj = () => AUTHOR_COVER_ICONS.find(i => i.id === draftCoverIconId) || AUTHOR_COVER_ICONS[0];
    const getAvatarPair = () => sectionAvatarMap[draftSections[0]] || sectionAvatarMap['Железо и ПК'];

    el.modalBody.innerHTML = `
      <div class="pe-head">
        <div>
          <h3>Создать сообщество</h3>
          <p>Превью большого и маленького виджетов обновляется сразу при изменениях</p>
        </div>
        <button type="button" class="close" id="ccCloseBtn" aria-label="Закрыть">×</button>
      </div>

      <div class="pe-preview-wrap">
        <div class="cc-preview-grid">
          <div class="cc-preview-col">
            <span class="cc-preview-label">Большой виджет</span>
            <div id="ccPreviewBig"></div>
          </div>
          <div class="cc-preview-col">
            <span class="cc-preview-label">Маленький виджет</span>
            <div id="ccPreviewSmall"></div>
          </div>
        </div>
      </div>

      <div class="pe-body">
        <section class="pe-card">
          <div class="pe-field">
            <label for="ccTitleInput">Название сообщества</label>
            <input id="ccTitleInput" class="cc-text-input" type="text" maxlength="48" placeholder="Например: Аудиофилы и Hi-Fi" />
          </div>
          <div class="pe-field">
            <label for="ccBioInput">Описание</label>
            <textarea id="ccBioInput" class="pe-bio-input cc-textarea" rows="2" maxlength="220" placeholder="О чём ваше сообщество?"></textarea>
          </div>
          <div class="cc-avatar-note">
            Аватарка не загружается вручную — иконка будет автоматически сгенерирована исходя из выбранной тематики.
          </div>
        </section>

        <section class="pe-card">
          <div class="pe-group-head">
            <h4>Разделы</h4>
            <span class="pe-group-hint">Можно выбрать несколько</span>
          </div>
          <div class="cc-multiselect" id="ccSectionsSelect">
            <button type="button" class="cc-multiselect-btn" id="ccSectionsBtn" aria-haspopup="listbox" aria-expanded="false">
              <span class="cc-multiselect-value" id="ccSectionsValue">${draftSections.join(', ')}</span>
              <img src="assets/sort-chevron.svg" alt="" width="18" height="18" />
            </button>
            <div class="cc-multiselect-menu" id="ccSectionsMenu" role="listbox" aria-multiselectable="true" hidden>
              ${availableSections.map(sec => {
                const active = draftSections.includes(sec);
                return `
                  <button type="button" class="cc-multiselect-opt${active ? ' is-selected' : ''}" data-cc-section="${sec}" role="option" aria-selected="${active}">
                    <span class="cc-multiselect-check">${checkIconSvg}</span>
                    <span>${sec}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        </section>

        <section class="pe-card">
          <div class="pe-group-head">
            <h4>Фон сообщества</h4>
            <span class="pe-group-hint" id="ccCoverHint"></span>
          </div>
          <div class="pe-swatch-grid" id="ccCoverFills">
            ${AUTHOR_COVER_FILLS.map(fill => `
              <button type="button"
                class="pe-swatch${fill.id === draftCoverFillId ? ' is-selected' : ''}"
                style="--sw-bg:${fill.value}"
                data-cc-fill="${fill.id}"
                title="${fill.label}"
                aria-label="${fill.label}">
                <span class="pe-swatch-fill"></span>
                <span class="pe-swatch-check">${checkIconSvg}</span>
              </button>
            `).join('')}
          </div>
          <div class="pe-group-head">
            <h4>Иконки на фоне</h4>
          </div>
          <div class="pe-cover-icon-grid" id="ccCoverIcons">
            ${AUTHOR_COVER_ICONS.map(icon => `
              <button type="button"
                class="pe-swatch pe-cover-icon${icon.id === draftCoverIconId ? ' is-selected' : ''}"
                data-cc-icon="${icon.id}"
                title="${icon.label}"
                aria-label="${icon.label}">
                <span class="pe-swatch-fill pe-cover-icon-fill">
                  ${icon.src ? `<img src="${icon.src}" alt="" />` : noneBadgeSvg}
                </span>
                <span class="pe-swatch-check">${checkIconSvg}</span>
              </button>
            `).join('')}
          </div>
        </section>
      </div>

      <div class="pe-footer">
        <span class="pe-dirty-status"></span>
        <div class="pe-footer-actions">
          <button type="button" class="secondary-btn" id="ccCancelBtn">Отмена</button>
          <button type="button" class="primary-btn" id="ccSubmitBtn">Создать сообщество</button>
        </div>
      </div>
    `;

    const renderClubPreviews = () => {
      const fillObj = getFillObj();
      const iconObj = getIconObj();
      const av = getAvatarPair();
      const titleText = draftTitle.trim() || 'Название сообщества';
      const bioText = draftBio.trim() || 'Краткое описание сообщества появится здесь.';
      const previewClub = {
        coverFill: fillObj.value,
        coverTone: fillObj.tone || 'dark',
        coverIcon: iconObj.src || ''
      };

      document.getElementById('ccCoverHint').textContent = `${fillObj.label}${iconObj.src ? ` · ${iconObj.label}` : ''}`;

      document.getElementById('ccPreviewBig').innerHTML = `
        <article class="club-card cc-preview-card">
          <div class="club-card-cover">
            ${renderClubCoverHtml(previewClub, 8)}
            <div class="club-cover-stats">
              <span class="club-stat-badge"><img src="assets/users.svg" alt="" width="14" height="14" /><span>1</span></span>
              <span class="club-stat-badge"><img src="assets/blog.svg" alt="" width="14" height="14" /><span>0</span></span>
            </div>
            <span class="club-card-join"><img src="assets/plus.svg" alt="" width="16" height="16" /></span>
          </div>
          <div class="club-card-body">
            <div class="club-card-top">
              <div class="comm-avatar-lg">
                <img class="bg" src="${av.bgSvg}" alt="" /><img class="fg" src="${av.iconSvg}" alt="" />
              </div>
              <h3 class="club-card-title">${titleText}</h3>
            </div>
            <p class="club-card-desc">${bioText}</p>
          </div>
        </article>
      `;

      document.getElementById('ccPreviewSmall').innerHTML = `
        <article class="club-row-card cc-preview-card">
          <div class="club-row-head">
            <div class="club-row-top">
              <div class="club-row-avatar">
                <img class="bg" src="${av.bgSvg}" alt="" /><img class="fg" src="${av.iconSvg}" alt="" />
              </div>
              <div class="club-row-info">
                <h3 class="club-row-title">${titleText}</h3>
                <div class="club-row-stats">
                  <span class="club-row-stat"><img src="assets/users.svg" alt="" width="14" height="14" /><span>1</span></span>
                  <span class="club-row-stat"><img src="assets/blog.svg" alt="" width="14" height="14" /><span>0</span></span>
                </div>
              </div>
            </div>
            <span class="club-card-join club-row-join"><img src="assets/plus.svg" alt="" width="16" height="16" /></span>
          </div>
          <div class="club-row-desc-box">
            <p class="club-row-desc">${bioText}</p>
          </div>
        </article>
      `;
    };

    renderClubPreviews();

    document.getElementById('ccCloseBtn').onclick = closeModal;
    document.getElementById('ccCancelBtn').onclick = closeModal;

    document.getElementById('ccTitleInput').oninput = e => {
      draftTitle = e.target.value;
      renderClubPreviews();
    };
    document.getElementById('ccBioInput').oninput = e => {
      draftBio = e.target.value;
      renderClubPreviews();
    };

    const sectionsSelect = document.getElementById('ccSectionsSelect');
    const sectionsBtn = document.getElementById('ccSectionsBtn');
    const sectionsMenu = document.getElementById('ccSectionsMenu');
    const sectionsValue = document.getElementById('ccSectionsValue');

    sectionsBtn.onclick = e => {
      e.stopPropagation();
      const willOpen = sectionsMenu.hidden;
      sectionsMenu.hidden = !willOpen;
      sectionsBtn.setAttribute('aria-expanded', String(willOpen));
    };

    sectionsMenu.onclick = e => {
      e.stopPropagation();
      const opt = e.target.closest('[data-cc-section]');
      if (!opt) return;
      const sec = opt.dataset.ccSection;
      if (draftSections.includes(sec)) {
        if (draftSections.length === 1) return;
        draftSections = draftSections.filter(s => s !== sec);
      } else {
        draftSections = [...draftSections, sec];
      }
      sectionsValue.textContent = draftSections.join(', ');
      sectionsMenu.querySelectorAll('[data-cc-section]').forEach(node => {
        const active = draftSections.includes(node.dataset.ccSection);
        node.classList.toggle('is-selected', active);
        node.setAttribute('aria-selected', String(active));
      });
      renderClubPreviews();
    };

    el.modalBody.onclick = e => {
      if (!e.target.closest('#ccSectionsSelect')) {
        sectionsMenu.hidden = true;
        sectionsBtn.setAttribute('aria-expanded', 'false');
      }
    };

    document.getElementById('ccCoverFills').onclick = e => {
      const btn = e.target.closest('[data-cc-fill]');
      if (!btn) return;
      draftCoverFillId = btn.dataset.ccFill;
      document.querySelectorAll('#ccCoverFills [data-cc-fill]').forEach(node => {
        node.classList.toggle('is-selected', node.dataset.ccFill === draftCoverFillId);
      });
      renderClubPreviews();
    };

    document.getElementById('ccCoverIcons').onclick = e => {
      const btn = e.target.closest('[data-cc-icon]');
      if (!btn) return;
      draftCoverIconId = btn.dataset.ccIcon;
      document.querySelectorAll('#ccCoverIcons [data-cc-icon]').forEach(node => {
        node.classList.toggle('is-selected', node.dataset.ccIcon === draftCoverIconId);
      });
      renderClubPreviews();
    };

    document.getElementById('ccSubmitBtn').onclick = () => {
      const title = draftTitle.trim();
      const bio = draftBio.trim();
      if (!title) {
        document.getElementById('ccTitleInput').focus();
        showToast('Введите название сообщества');
        return;
      }
      if (!bio) {
        document.getElementById('ccBioInput').focus();
        showToast('Добавьте описание сообщества');
        return;
      }
      const fillObj = getFillObj();
      const iconObj = getIconObj();
      const av = getAvatarPair();
      const id = 'club-' + Date.now();
      CLUBS.unshift({
        id,
        title,
        category: draftSections[0],
        categories: [...draftSections],
        bgSvg: av.bgSvg,
        iconSvg: av.iconSvg,
        customAvatar: null,
        coverFill: fillObj.value,
        coverTone: fillObj.tone || 'dark',
        coverIcon: iconObj.src || '',
        ringColor: null,
        members: 1,
        membersLabel: '1',
        postsCount: '0',
        rankLabel: 'Новое',
        joined: true,
        createdOrder: 99,
        bio,
        curators: [{ name: 'Вы', role: 'Основатель', avatar: 'assets/header-avatar.png', ring: draftRing }],
        rules: [{ title: '1. Уважительное общение', body: 'Базовое правило сообщества.' }],
        posts: [],
        events: []
      });
      closeModal();
      renderCategoryTabs();
      setView('community', id);
      showToast(`Сообщество «${title}» создано`);
    };
  } else {
    el.modalDialog.className = 'modal editor-modal';
    el.modalDefaultHead.hidden = true;

    const currentClub = getActiveClub();
    const DRAFT_KEY = 'dns_club_post_draft_v1';
    let savedDraft = null;
    try { savedDraft = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null'); } catch {}

    let selectedClubId = state.view === 'community'
      ? currentClub.id
      : (savedDraft?.clubId && (savedDraft.clubId === 'none' || CLUBS.some(c => c.id === savedDraft.clubId))
        ? savedDraft.clubId
        : 'none');
    let selectedTypeId = savedDraft?.typeId && POST_TYPES.some(t => t.id === savedDraft.typeId)
      ? savedDraft.typeId
      : 'short';
    let commentPolicy = savedDraft?.commentPolicy || 'all';
    let pinOnPublish = Boolean(savedDraft?.pinOnPublish);
    let markNsfw = Boolean(savedDraft?.markNsfw);
    let draftCoverUrl = '';
    let isFullscreen = false;

    const getSelectedClub = () => (selectedClubId === 'none' ? null : (CLUBS.find(c => c.id === selectedClubId) || null));
    const getSelectedType = () => POST_TYPES.find(t => t.id === selectedTypeId) || POST_TYPES[0];

    const expandSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`;
    const collapseSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`;

    const initialClub = getSelectedClub();
    const initialType = getSelectedType();

    el.modalBody.innerHTML = `
      <div class="editor-floating-controls">
        <button type="button" class="editor-circle-btn" id="editorFullscreenBtn" title="На весь экран" aria-label="На весь экран">
          ${expandSvg}
        </button>
        <button type="button" class="editor-circle-btn" id="editorCloseBtn" title="Закрыть" aria-label="Закрыть">×</button>
      </div>

      <div class="editor-stage">
        <div class="editor-scroll">
          <div class="editor-canvas">
            <div class="editor-top-meta">
              <div class="comm-picker" id="commPicker">
                <button type="button" class="comm-picker-btn" id="commPickerBtn" aria-expanded="false">
                  <span class="comm-picker-avatar" id="commPickerAvatar">${renderClubMiniAvatarHtml(initialClub)}</span>
                  <span class="comm-picker-name" id="commPickerName">${initialClub ? initialClub.title : 'Без сообщества'}</span>
                  <img class="comm-picker-chev" src="assets/sort-chevron.svg" alt="" />
                </button>
                <div class="comm-picker-menu" id="commPickerMenu" hidden>
                  <input type="text" class="comm-picker-search" id="commPickerSearch" placeholder="Найти сообщество..." />
                  <div class="comm-picker-list" id="commPickerList"></div>
                </div>
              </div>
            </div>

            <div class="post-type-row">
              <div class="post-type-pills" id="postTypePills">
                ${POST_TYPES.map(t => `
                  <button type="button" class="post-type-pill${t.id === selectedTypeId ? ' active' : ''}" data-post-type="${t.id}">
                    ${t.label}
                  </button>
                `).join('')}
              </div>
              <span class="post-type-hint" id="postTypeHint">${initialType.hint}</span>
            </div>

            <textarea id="postTitleInput" class="editor-title-input" rows="1" placeholder="Заголовок"></textarea>

            <div id="editorCoverPreview" class="editor-cover-preview" hidden>
              <img id="editorCoverImg" src="" alt="Обложка публикации" />
              <button type="button" class="editor-cover-remove" id="editorCoverRemoveBtn" aria-label="Удалить обложку">×</button>
            </div>

            <div id="editorjsHost" class="editorjs-wrap"></div>
          </div>
        </div>
      </div>

      <div class="editor-footer">
        <div class="editor-footer-inner">
          <div class="editor-footer-left">
            <div class="edit-panel" id="editPanel" role="toolbar" aria-label="Панель виджетов редактора">
              <button type="button" class="edit-panel-btn" id="epUndoBtn" title="Отменить (Ctrl+Z)" aria-label="Отменить" disabled>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>
              </button>
              <button type="button" class="edit-panel-btn" id="epRedoBtn" title="Повторить (Ctrl+Shift+Z)" aria-label="Повторить" disabled>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/></svg>
              </button>
              <span class="edit-panel-divider" aria-hidden="true"></span>
              <button type="button" class="edit-panel-btn" id="epAddBtn" title="Добавить блок" aria-label="Добавить блок">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
              </button>
              <button type="button" class="edit-panel-btn" id="epPhotoBtn" title="Фото или галерея" aria-label="Фото или галерея">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="14" height="12" rx="2.5"/><path d="m6 14 3-3 3 3 2-2 3 2"/><path d="M17 9h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-2"/></svg>
              </button>
              <button type="button" class="edit-panel-btn" id="epVideoBtn" title="Видео" aria-label="Видео">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="4"/><polygon points="10 9.5 15.5 12 10 14.5 10 9.5" fill="currentColor" stroke="none"/></svg>
              </button>
              <span class="edit-panel-divider" aria-hidden="true"></span>
              <button type="button" class="edit-panel-btn" id="epH2Btn" title="Заголовок H2" aria-label="Заголовок H2">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7v10M11 7v10M4 12h7"/><path d="M15 9.5a2.3 2.3 0 0 1 4.4.8c0 1.7-2.2 2.7-4.4 4.7H20"/></svg>
              </button>
              <button type="button" class="edit-panel-btn" id="epH3Btn" title="Заголовок H3" aria-label="Заголовок H3">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7v10M11 7v10M4 12h7"/><path d="M15 9h4.2l-2.3 3a2.5 2.5 0 1 1-1.9 4.2"/></svg>
              </button>
              <button type="button" class="edit-panel-btn" id="epQuoteBtn" title="Цитата" aria-label="Цитата">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 7H6.8A2.8 2.8 0 0 0 4 9.8V13a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-1.5a2 2 0 0 0-2-2H5.5"/><path d="M19.5 7h-2.7A2.8 2.8 0 0 0 14 9.8V13a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-1.5a2 2 0 0 0-2-2h-2.5"/></svg>
              </button>
              <input type="file" id="editPanelPhotoInput" accept="image/*" multiple hidden />
            </div>
          </div>

          <div class="editor-footer-right">
            <span class="editor-autosave" id="editorAutosaveLabel">${savedDraft ? 'Сохранено ✓' : ''}</span>

            <button type="button" class="editor-tool-btn" id="editorSettingsBtn" title="Настройки публикации" aria-label="Настройки публикации" aria-expanded="false">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
              <span class="editor-dot" id="editorSettingsDot" hidden></span>
            </button>

            <button type="button" class="primary-btn editor-publish-btn" id="editorPublishBtn">Опубликовать</button>

            <div class="editor-popover" id="editorSettingsMenu" hidden>
              <div class="editor-popover-title">Кто может комментировать</div>
              <button type="button" class="editor-popover-item${commentPolicy === 'all' ? ' active' : ''}" data-comment-policy="all">
                <span>Все пользователи</span>
                <span>${commentPolicy === 'all' ? '✓' : ''}</span>
              </button>
              <button type="button" class="editor-popover-item${commentPolicy === 'members' ? ' active' : ''}" data-comment-policy="members">
                <span>Только участники клуба</span>
                <span>${commentPolicy === 'members' ? '✓' : ''}</span>
              </button>
              <button type="button" class="editor-popover-item${commentPolicy === 'none' ? ' active' : ''}" data-comment-policy="none">
                <span>Никто</span>
                <span>${commentPolicy === 'none' ? '✓' : ''}</span>
              </button>
              <div class="editor-popover-divider"></div>
              <button type="button" class="editor-popover-item${pinOnPublish ? ' active' : ''}" id="togglePinOptBtn">
                <span>Закрепить в клубе</span>
                <span>${pinOnPublish ? '✓' : ''}</span>
              </button>
              <button type="button" class="editor-popover-item${markNsfw ? ' active' : ''}" id="toggleNsfwOptBtn">
                <span>Отметить 18+</span>
                <span>${markNsfw ? '✓' : ''}</span>
              </button>
              <div class="editor-popover-divider"></div>
              <button type="button" class="editor-popover-item danger" id="clearDraftOptBtn">
                <span>Очистить черновик</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    const commPickerBtn = document.getElementById('commPickerBtn');
    const commPickerMenu = document.getElementById('commPickerMenu');
    const commPickerSearch = document.getElementById('commPickerSearch');
    const commPickerList = document.getElementById('commPickerList');
    const commPickerAvatar = document.getElementById('commPickerAvatar');
    const commPickerName = document.getElementById('commPickerName');
    const titleInput = document.getElementById('postTitleInput');
    const fullscreenBtn = document.getElementById('editorFullscreenBtn');
    const coverInput = document.getElementById('postCoverInput');
    const coverPreview = document.getElementById('editorCoverPreview');
    const coverImg = document.getElementById('editorCoverImg');
    const publishBtn = document.getElementById('editorPublishBtn');
    const autosaveLabel = document.getElementById('editorAutosaveLabel');
    const settingsBtn = document.getElementById('editorSettingsBtn');
    const settingsDot = document.getElementById('editorSettingsDot');
    const settingsMenu = document.getElementById('editorSettingsMenu');

    function updateSettingsDot() {
      settingsDot.hidden = commentPolicy === 'all' && !pinOnPublish && !markNsfw;
    }
    updateSettingsDot();

    let autosaveTimer = null;
    async function saveDraftNow() {
      let editorData = savedDraft?.editorData || null;
      if (postEditorInstance?.save) {
        try { editorData = await postEditorInstance.save(); } catch {}
      } else {
        const fb = document.getElementById('editorFallbackText');
        if (fb) editorData = { blocks: fb.value.trim() ? [{ type: 'paragraph', data: { text: fb.value.trim() } }] : [] };
      }
      const payload = {
        clubId: selectedClubId,
        typeId: selectedTypeId,
        title: titleInput.value,
        commentPolicy,
        pinOnPublish,
        markNsfw,
        editorData
      };
      try { localStorage.setItem(DRAFT_KEY, JSON.stringify(payload)); } catch {}
      autosaveLabel.textContent = 'Сохранено ✓';
    }

    function scheduleDraftSave() {
      autosaveLabel.textContent = 'Сохранение...';
      clearTimeout(autosaveTimer);
      autosaveTimer = setTimeout(saveDraftNow, 500);
    }

    function renderCommPickerList(query = '') {
      const q = query.trim().toLowerCase();
      const showNone = !q || 'без сообщества'.includes(q) || 'личная лента'.includes(q);
      const filtered = CLUBS.filter(c =>
        !q || c.title.toLowerCase().includes(q) || c.category.toLowerCase().includes(q)
      );
      const noneHtml = showNone ? `
        <button type="button" class="comm-picker-item${selectedClubId === 'none' ? ' is-selected' : ''}" data-pick-club="none">
          <span class="comm-picker-avatar">${renderClubMiniAvatarHtml(null)}</span>
          <span class="comm-picker-item-meta">
            <span class="comm-picker-item-title">Без сообщества</span>
            <span class="comm-picker-item-sub">Опубликовать в общую ленту</span>
          </span>
          ${selectedClubId === 'none' ? '<span class="comm-picker-badge">Выбрано</span>' : ''}
        </button>
      ` : '';
      const clubsHtml = filtered.map(c => {
        const isSelected = c.id === selectedClubId;
        const isHere = state.view === 'community' && c.id === currentClub.id;
        return `
          <button type="button" class="comm-picker-item${isSelected ? ' is-selected' : ''}" data-pick-club="${c.id}">
            <span class="comm-picker-avatar">${renderClubMiniAvatarHtml(c)}</span>
            <span class="comm-picker-item-meta">
              <span class="comm-picker-item-title">${c.title}</span>
              <span class="comm-picker-item-sub">${c.category}</span>
            </span>
            ${isSelected ? '<span class="comm-picker-badge">Выбрано</span>' : (isHere ? '<span class="comm-picker-badge">Текущее</span>' : '')}
          </button>
        `;
      }).join('');
      commPickerList.innerHTML = (noneHtml + clubsHtml)
        || '<div style="padding:12px;font-size:13px;color:var(--text-secondary);text-align:center;">Сообщества не найдены</div>';
    }

    renderCommPickerList();

    commPickerBtn.addEventListener('click', e => {
      e.stopPropagation();
      settingsMenu.hidden = true;
      settingsBtn.setAttribute('aria-expanded', 'false');
      const nextHidden = !commPickerMenu.hidden;
      commPickerMenu.hidden = nextHidden;
      commPickerBtn.setAttribute('aria-expanded', String(!nextHidden));
      if (!nextHidden) {
        commPickerSearch.value = '';
        renderCommPickerList('');
        setTimeout(() => commPickerSearch.focus(), 0);
      }
    });

    commPickerSearch.addEventListener('input', e => renderCommPickerList(e.target.value));
    commPickerMenu.addEventListener('click', e => e.stopPropagation());

    commPickerList.addEventListener('click', e => {
      const item = e.target.closest('[data-pick-club]');
      if (!item) return;
      selectedClubId = item.dataset.pickClub;
      const club = getSelectedClub();
      commPickerAvatar.innerHTML = renderClubMiniAvatarHtml(club);
      commPickerName.textContent = club ? club.title : 'Без сообщества';
      commPickerMenu.hidden = true;
      commPickerBtn.setAttribute('aria-expanded', 'false');
      renderCommPickerList(commPickerSearch.value);
      scheduleDraftSave();
    });

    settingsBtn.addEventListener('click', e => {
      e.stopPropagation();
      commPickerMenu.hidden = true;
      commPickerBtn.setAttribute('aria-expanded', 'false');
      const nextHidden = !settingsMenu.hidden;
      settingsMenu.hidden = nextHidden;
      settingsBtn.setAttribute('aria-expanded', String(!nextHidden));
    });
    settingsMenu.addEventListener('click', e => {
      e.stopPropagation();
      const item = e.target.closest('[data-comment-policy]');
      if (!item) return;
      commentPolicy = item.dataset.commentPolicy;
      settingsMenu.querySelectorAll('[data-comment-policy]').forEach(btn => {
        const active = btn.dataset.commentPolicy === commentPolicy;
        btn.classList.toggle('active', active);
        btn.lastElementChild.textContent = active ? '✓' : '';
      });
      updateSettingsDot();
      scheduleDraftSave();
    });

    document.getElementById('togglePinOptBtn').addEventListener('click', e => {
      pinOnPublish = !pinOnPublish;
      e.currentTarget.classList.toggle('active', pinOnPublish);
      e.currentTarget.lastElementChild.textContent = pinOnPublish ? '✓' : '';
      updateSettingsDot();
      scheduleDraftSave();
    });
    document.getElementById('toggleNsfwOptBtn').addEventListener('click', e => {
      markNsfw = !markNsfw;
      e.currentTarget.classList.toggle('active', markNsfw);
      e.currentTarget.lastElementChild.textContent = markNsfw ? '✓' : '';
      updateSettingsDot();
      scheduleDraftSave();
    });
    document.getElementById('clearDraftOptBtn').addEventListener('click', () => {
      try { localStorage.removeItem(DRAFT_KEY); } catch {}
      titleInput.value = '';
      titleInput.style.height = 'auto';
      draftCoverUrl = '';
      coverImg.src = '';
      if (coverInput) coverInput.value = '';
      coverPreview.hidden = true;
      if (postEditorInstance?.clear) {
        postEditorInstance.clear();
      } else {
        const fb = document.getElementById('editorFallbackText');
        if (fb) fb.value = '';
      }
      settingsMenu.hidden = true;
      settingsBtn.setAttribute('aria-expanded', 'false');
      autosaveLabel.textContent = 'Черновик очищен';
    });

    pickerOutsideHandler = e => {
      if (!commPickerMenu.hidden && !e.target.closest('#commPicker')) {
        commPickerMenu.hidden = true;
        commPickerBtn.setAttribute('aria-expanded', 'false');
      }
      if (!settingsMenu.hidden && !e.target.closest('#editorSettingsBtn') && !e.target.closest('#editorSettingsMenu')) {
        settingsMenu.hidden = true;
        settingsBtn.setAttribute('aria-expanded', 'false');
      }
    };
    document.addEventListener('click', pickerOutsideHandler);

    document.getElementById('postTypePills').addEventListener('click', e => {
      const btn = e.target.closest('[data-post-type]');
      if (!btn) return;
      selectedTypeId = btn.dataset.postType;
      document.querySelectorAll('[data-post-type]').forEach(p => p.classList.toggle('active', p.dataset.postType === selectedTypeId));
      document.getElementById('postTypeHint').textContent = getSelectedType().hint;
      scheduleDraftSave();
    });

    fullscreenBtn.addEventListener('click', () => {
      isFullscreen = !isFullscreen;
      el.modalDialog.classList.toggle('is-fullscreen', isFullscreen);
      el.modalBackdrop.classList.toggle('is-fullscreen-backdrop', isFullscreen);
      fullscreenBtn.innerHTML = isFullscreen ? collapseSvg : expandSvg;
      fullscreenBtn.title = isFullscreen ? 'Свернуть' : 'На весь экран';
      fullscreenBtn.setAttribute('aria-label', fullscreenBtn.title);
    });

    document.getElementById('editorCloseBtn').addEventListener('click', closeModal);

    if (savedDraft?.title) {
      titleInput.value = savedDraft.title;
      titleInput.style.height = `${titleInput.scrollHeight}px`;
    }
    titleInput.addEventListener('input', () => {
      titleInput.style.height = 'auto';
      titleInput.style.height = `${titleInput.scrollHeight}px`;
      scheduleDraftSave();
    });
    titleInput.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        if (postEditorInstance?.focus) {
          postEditorInstance.focus();
        } else {
          document.getElementById('editorFallbackText')?.focus();
        }
      }
    });

    if (coverInput) {
      coverInput.addEventListener('change', e => {
        const file = e.target.files?.[0];
        if (!file) return;
        draftCoverUrl = URL.createObjectURL(file);
        coverImg.src = draftCoverUrl;
        coverPreview.hidden = false;
      });
    }
    document.getElementById('editorCoverRemoveBtn').addEventListener('click', () => {
      draftCoverUrl = '';
      coverImg.src = '';
      if (coverInput) coverInput.value = '';
      coverPreview.hidden = true;
    });

    const epUndoBtn = document.getElementById('epUndoBtn');
    const epRedoBtn = document.getElementById('epRedoBtn');
    const epPhotoInput = document.getElementById('editPanelPhotoInput');
    let editorHistory = [];
    let historyIndex = -1;
    let isRestoringHistory = false;

    function updateHistoryButtons() {
      epUndoBtn.disabled = historyIndex <= 0;
      epRedoBtn.disabled = historyIndex < 0 || historyIndex >= editorHistory.length - 1;
    }

    async function pushHistorySnapshot() {
      if (isRestoringHistory || !postEditorInstance?.save) return;
      try {
        const snap = await postEditorInstance.save();
        const serialized = JSON.stringify(snap.blocks || []);
        if (historyIndex >= 0 && editorHistory[historyIndex]?._sig === serialized) return;
        editorHistory = editorHistory.slice(0, historyIndex + 1);
        editorHistory.push({ ...snap, _sig: serialized });
        if (editorHistory.length > 40) editorHistory.shift();
        historyIndex = editorHistory.length - 1;
        updateHistoryButtons();
      } catch {}
    }

    if (window.EditorJS) {
      postEditorInstance = new window.EditorJS({
        holder: 'editorjsHost',
        placeholder: 'Нажмите + или Tab, чтобы добавить блок, или начните писать...',
        data: savedDraft?.editorData || undefined,
        tools: buildEditorJsTools(),
        onReady: () => { pushHistorySnapshot(); },
        onChange: () => {
          scheduleDraftSave();
          pushHistorySnapshot();
        },
        i18n: {
          messages: {
            ui: {
              blockTunes: { toggler: { 'Click to tune': 'Настроить блок', 'or drag to move': 'или перетащите' } },
              inlineToolbar: { converter: { 'Convert to': 'Преобразовать в' } },
              toolbar: { toolbox: { Add: 'Добавить блок' } },
              popover: { Filter: 'Поиск блока...', 'Nothing found': 'Ничего не найдено' }
            },
            toolNames: {
              Text: 'Текст',
              Heading: 'Заголовок',
              List: 'Список',
              Quote: 'Цитата',
              Code: 'Код',
              Delimiter: 'Разделитель',
              Image: 'Изображение',
              Bold: 'Жирный',
              Italic: 'Курсив',
              Link: 'Ссылка'
            },
            blockTunes: {
              delete: { Delete: 'Удалить', 'Click to delete': 'Нажмите для удаления' },
              moveUp: { 'Move up': 'Переместить вверх' },
              moveDown: { 'Move down': 'Переместить вниз' }
            }
          }
        }
      });
    } else {
      const fallbackText = savedDraft?.editorData?.blocks?.[0]?.data?.text || '';
      document.getElementById('editorjsHost').innerHTML = `
        <textarea id="editorFallbackText" class="editor-fallback-textarea" placeholder="Расскажите подробнее...">${fallbackText}</textarea>
      `;
      document.getElementById('editorFallbackText').addEventListener('input', scheduleDraftSave);
    }

    function insertEditorBlock(type, data) {
      if (!postEditorInstance?.blocks) return;
      const idx = postEditorInstance.blocks.getCurrentBlockIndex();
      const targetIdx = idx >= 0 ? idx + 1 : postEditorInstance.blocks.getBlocksCount();
      postEditorInstance.blocks.insert(type, data, {}, targetIdx, true);
      setTimeout(() => {
        try { postEditorInstance.caret.setToBlock(targetIdx, 'end'); } catch {}
      }, 20);
      scheduleDraftSave();
    }

    epUndoBtn.addEventListener('click', async () => {
      if (historyIndex <= 0 || !postEditorInstance?.render) return;
      isRestoringHistory = true;
      historyIndex -= 1;
      try {
        await postEditorInstance.render({ blocks: editorHistory[historyIndex].blocks || [] });
      } catch {}
      isRestoringHistory = false;
      updateHistoryButtons();
      scheduleDraftSave();
    });

    epRedoBtn.addEventListener('click', async () => {
      if (historyIndex >= editorHistory.length - 1 || !postEditorInstance?.render) return;
      isRestoringHistory = true;
      historyIndex += 1;
      try {
        await postEditorInstance.render({ blocks: editorHistory[historyIndex].blocks || [] });
      } catch {}
      isRestoringHistory = false;
      updateHistoryButtons();
      scheduleDraftSave();
    });

    document.getElementById('epAddBtn').addEventListener('click', () => {
      if (!postEditorInstance) return;
      const idx = postEditorInstance.blocks.getCurrentBlockIndex();
      const targetIdx = idx >= 0 ? idx : postEditorInstance.blocks.getBlocksCount() - 1;
      try { postEditorInstance.caret.setToBlock(Math.max(0, targetIdx), 'end'); } catch {}
      setTimeout(() => {
        const plusBtn = document.querySelector('#editorjsHost .ce-toolbar__plus');
        if (plusBtn) plusBtn.click();
        else if (postEditorInstance.toolbar?.open) postEditorInstance.toolbar.open();
      }, 20);
    });

    document.getElementById('epPhotoBtn').addEventListener('click', () => epPhotoInput.click());
    epPhotoInput.addEventListener('change', e => {
      const files = Array.from(e.target.files || []);
      if (!files.length) return;
      files.forEach(file => {
        insertEditorBlock('image', {
          file: { url: URL.createObjectURL(file) },
          caption: '',
          withBorder: false,
          withBackground: false,
          stretched: false
        });
      });
      epPhotoInput.value = '';
    });

    document.getElementById('epVideoBtn').addEventListener('click', () => {
      const url = window.prompt('Вставьте ссылку на видео (YouTube, VK, RuTube):');
      if (!url || !url.trim()) return;
      insertEditorBlock('paragraph', { text: `🎬 Видео: <a href="${url.trim()}" target="_blank" rel="noopener">${url.trim()}</a>` });
    });

    document.getElementById('epH2Btn').addEventListener('click', () => {
      insertEditorBlock('header', { text: '', level: 2 });
    });

    document.getElementById('epH3Btn').addEventListener('click', () => {
      insertEditorBlock('header', { text: '', level: 3 });
    });

    document.getElementById('epQuoteBtn').addEventListener('click', () => {
      insertEditorBlock('quote', { text: '', caption: '' });
    });

    setTimeout(() => titleInput.focus(), 40);

    publishBtn.addEventListener('click', async () => {
      const targetClub = getSelectedClub();
      const postType = getSelectedType();
      let title = titleInput.value.trim();

      let blocks = [];
      let excerpt = '';
      let firstImage = '';

      if (postEditorInstance) {
        try {
          const output = await postEditorInstance.save();
          blocks = output.blocks || [];
          const summary = extractPostSummary(blocks);
          excerpt = summary.excerpt;
          firstImage = summary.firstImage;
        } catch {
          showToast('Не удалось сохранить содержимое редактора');
          return;
        }
      } else {
        const raw = (document.getElementById('editorFallbackText')?.value || '').trim();
        excerpt = raw;
        if (raw) blocks = [{ type: 'paragraph', data: { text: raw } }];
      }

      if (!title && !excerpt && !firstImage && !draftCoverUrl) {
        showToast('Добавьте заголовок или текст публикации');
        titleInput.focus();
        return;
      }

      if (!title) {
        if (postType.id === 'short' && excerpt) {
          title = excerpt.length > 72 ? `${excerpt.slice(0, 72).trim()}…` : excerpt;
        } else {
          showToast('Введите заголовок публикации');
          titleInput.focus();
          return;
        }
      }

      const newPost = {
        id: 'p-' + Date.now(),
        title,
        excerpt,
        blocks,
        image: draftCoverUrl || firstImage || 'assets/cover.png',
        author: 'Isaac Clarke',
        tag: postType.tag,
        postType: postType.id,
        commentPolicy,
        nsfw: markNsfw,
        votes: 1,
        comments: 0,
        reactions: null,
        userVote: 1,
        pinned: Boolean(targetClub && pinOnPublish),
        type: 'feed'
      };

      try { localStorage.removeItem(DRAFT_KEY); } catch {}
      closeModal();

      if (targetClub) {
        targetClub.posts.unshift(newPost);
        state.clubTab = 'feed';
        state.clubTag = 'Все';
        if (state.view !== 'community' || state.activeClubId !== targetClub.id) {
          setView('community', targetClub.id);
        } else {
          renderCommunityPage();
        }
        showToast(`Опубликовано в «${targetClub.title}»`);
      } else {
        AUTHOR_POSTS.unshift({
          ...newPost,
          pinned: pinOnPublish
        });
        showToast('Публикация добавлена в профиль и общую ленту');
      }

      authorProgression.publications += 1;
      authorProgression.weeklyPoints += 100;
      if (!sessionStorage.getItem('dns_club_first_post_unlocked')) {
        sessionStorage.setItem('dns_club_first_post_unlocked', '1');
        const unlockTarget = AUTHOR_AWARDS.find(a => a.id === 'editor' && !a.earned)
          || AUTHOR_AWARDS.find(a => a.id === 'feed_king' && !a.earned)
          || AUTHOR_AWARDS.find(a => a.id === 'editor');
        if (unlockTarget) {
          if (!unlockTarget.earned) {
            authorProgression.karma += unlockTarget.karma || 0;
          }
          unlockTarget.earned = true;
          unlockTarget.date = 'только что';
          setTimeout(() => openBestiaryAwardCard(unlockTarget.id, { unlockedNow: true }), 260);
        }
      }
      renderAuthorPage();
    });
  }
}
