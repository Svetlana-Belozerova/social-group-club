function openAuthorEditModal() {
  closeModal();
  el.modalBackdrop.hidden = false;
  syncOverlayScrollLock();
  el.modalDialog.className = 'modal profile-edit-modal';
  el.modalDefaultHead.hidden = true;

  const DEFAULT_NAME = 'Isaac Clarke';
  const DEFAULT_AVATAR = 'assets/avatar-overlay.png';
  const DEFAULT_COVER_FILL = 'blur_indigo';
  const DEFAULT_COVER_ICON = 'alien';
  const NAME_MAX = 32;
  const BIO_MAX = 220;

  let draftName = authorState.name || DEFAULT_NAME;
  let draftAvatar = authorState.avatar || DEFAULT_AVATAR;
  let draftRing = authorState.ring;
  let draftCoverFill = authorState.coverFill || DEFAULT_COVER_FILL;
  let draftCoverIcon = authorState.coverIcon || DEFAULT_COVER_ICON;
  let draftBadge = authorState.badgeId;
  let draftBio = authorState.bio || '';

  const badgeAwards = AUTHOR_AWARDS.filter(a => a.earned && hasNickBadgePerk(a));

  const lockIconSvg = `<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="2"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>`;
  const cameraIconSvg = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`;
  const uploadIconSvg = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`;
  const checkIconSvg = `<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3.5 8.5 6.5 11.5 12.5 4.5"/></svg>`;
  const noneBadgeSvg = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><line x1="5.7" y1="5.7" x2="18.3" y2="18.3"/></svg>`;

  function isDirty() {
    return (
      draftName.trim() !== (authorState.name || DEFAULT_NAME) ||
      draftAvatar !== (authorState.avatar || DEFAULT_AVATAR) ||
      draftRing !== authorState.ring ||
      draftCoverFill !== (authorState.coverFill || DEFAULT_COVER_FILL) ||
      (draftCoverIcon || 'none') !== (authorState.coverIcon || DEFAULT_COVER_ICON) ||
      draftBadge !== authorState.badgeId ||
      draftBio !== (authorState.bio || '')
    );
  }

  function updateFooterStatus() {
    const statusEl = document.getElementById('peDirtyStatus');
    if (!statusEl) return;
    if (isDirty()) {
      statusEl.innerHTML = `<span class="pe-dirty-dot"></span>Есть несохранённые изменения`;
      statusEl.classList.add('is-dirty');
    } else {
      statusEl.textContent = 'Изменения сразу видны в превью';
      statusEl.classList.remove('is-dirty');
    }
  }

  function getRingUnlockInfo(ringItem) {
    if (!ringItem.unlockBy) return { unlocked: true, reason: 'Доступно всем' };
    const reqAward = AUTHOR_AWARDS.find(a => a.id === ringItem.unlockBy);
    const unlocked = isRingUnlocked(ringItem);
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

  function renderEditBody() {
    const prevBody = el.modalBody.querySelector('.pe-body');
    const prevScrollTop = prevBody ? prevBody.scrollTop : 0;

    const selBadge = badgeAwards.find(a => a.id === draftBadge) || null;
    const isCustomCover = draftCoverFill !== DEFAULT_COVER_FILL || (draftCoverIcon || 'none') !== DEFAULT_COVER_ICON;
    const isCustomAvatar = draftAvatar !== DEFAULT_AVATAR;
    const currentRingItem = AUTHOR_RING_PALETTE.find(r => r.value === draftRing);
    const currentCoverFill = getAuthorCoverFill(draftCoverFill);
    const currentCoverIcon = getAuthorCoverIcon(draftCoverIcon);

    el.modalBody.innerHTML = `
      <div class="pe-head">
        <div>
          <h3>Редактирование профиля</h3>
          <p>Мини-превью сверху обновляется сразу при изменениях</p>
        </div>
        <button type="button" class="close" id="peCloseBtn" aria-label="Закрыть">×</button>
      </div>

      <div class="pe-preview-wrap">
        <div class="pe-preview-grid">
          <div class="pe-preview-hero" id="pePreviewCoverRoot">
            <div class="pe-preview-cover-fill" data-cover-fill></div>
            <div class="pe-preview-dim"></div>
            <div class="pe-cover-icons" data-cover-icons aria-hidden="true"></div>
              <div class="cover-blur" aria-hidden="true"></div>
            <div class="pe-preview-card">
              <div class="pe-preview-hero-top">
                <label class="pe-preview-avatar-btn" title="Сменить аватарку">
                  ${renderAuthorMiniAvatar(44, draftRing, draftAvatar)}
                  <span class="pe-preview-avatar-overlay">${cameraIconSvg}</span>
                  <input type="file" accept="image/*" id="authorAvatarFileInputHero" hidden />
                </label>
                <div class="pe-preview-name-row">
                  <strong data-pe-live-name>${escapeHtml(draftName.trim() || DEFAULT_NAME)}</strong>
                  ${selBadge ? `<span class="pe-preview-badge" title="${escapeHtml(selBadge.title)}">${renderNickBadgeIcon(selBadge.id, 'is-xs')}</span>` : ''}
                </div>
              </div>
              <div class="pe-skel-block" aria-hidden="true">
                <span class="pe-skel" style="width:94%"></span>
                <span class="pe-skel" style="width:68%"></span>
              </div>
            </div>
          </div>

          <div class="pe-mini-tile">
            <span class="pe-mini-tile-label">В комментариях</span>
            <div class="pe-mini-comment">
              ${renderAuthorMiniAvatar(32, draftRing, draftAvatar)}
              <div class="pe-mini-tile-body">
                <div class="pe-preview-name-row is-sm">
                  <strong data-pe-live-name>${escapeHtml(draftName.trim() || DEFAULT_NAME)}</strong>
                  ${selBadge ? `<span class="pe-preview-badge is-sm" title="${escapeHtml(selBadge.title)}">${renderNickBadgeIcon(selBadge.id, 'is-xxs')}</span>` : ''}
                </div>
                <span class="pe-skel" style="width:92%"></span>
                <span class="pe-skel" style="width:62%"></span>
              </div>
            </div>
          </div>

          <div class="pe-mini-tile">
            <span class="pe-mini-tile-label">У статьи</span>
            <div class="pe-mini-byline">
              ${renderAuthorMiniAvatar(32, draftRing, draftAvatar)}
              <div class="pe-mini-tile-body">
                <div class="pe-preview-name-row is-sm">
                  <strong data-pe-live-name>${escapeHtml(draftName.trim() || DEFAULT_NAME)}</strong>
                  ${selBadge ? `<span class="pe-preview-badge is-sm" title="${escapeHtml(selBadge.title)}">${renderNickBadgeIcon(selBadge.id, 'is-xxs')}</span>` : ''}
                </div>
                <span class="pe-mini-meta">автор · 2 мин назад</span>
              </div>
            </div>
            <div class="pe-skel-block is-article" aria-hidden="true">
              <span class="pe-skel is-title" style="width:88%"></span>
              <span class="pe-skel" style="width:54%"></span>
            </div>
          </div>
        </div>
      </div>

      <div class="pe-body">
        <section class="pe-card">
          <div class="pe-text-fields">
            <div class="pe-field">
              <div class="pe-group-head">
                <label for="authorNameInput">Ник</label>
                <span class="pe-char-count" id="authorNameCount">${draftName.length}/${NAME_MAX}</span>
              </div>
              <input id="authorNameInput" type="text" class="pe-input" maxlength="${NAME_MAX}" value="${escapeHtml(draftName)}" placeholder="Введите никнейм" />
            </div>
            <div class="pe-field">
              <div class="pe-group-head">
                <label for="authorBioInput">Об авторе</label>
                <span class="pe-char-count" id="authorBioCount">${draftBio.length}/${BIO_MAX}</span>
              </div>
              <textarea id="authorBioInput" class="pe-bio-input" maxlength="${BIO_MAX}" rows="3" placeholder="Расскажите о себе, своих темах и интересах в DNS Клубе...">${escapeHtml(draftBio)}</textarea>
            </div>
          </div>
        </section>

        <section class="pe-card">
          <div class="pe-group-head">
            <h4>Значок у ника</h4>
            <span class="pe-group-hint">${badgeAwards.length} доступно</span>
          </div>
          <div class="pe-badge-grid">
            <button type="button" class="pe-badge-card pe-badge-none${draftBadge == null ? ' is-selected' : ''}" data-pick-badge="">
              <span class="pe-badge-thumb is-none">${noneBadgeSvg}</span>
              <span class="pe-badge-title">Без значка</span>
            </button>
            ${badgeAwards.map(a => {
              const isSelected = draftBadge === a.id;
              return `
                <button type="button" class="pe-badge-card${isSelected ? ' is-selected' : ''}" data-pick-badge="${a.id}" title="${escapeHtml(`${a.title}. ${a.description || ''}`)}">
                  <span class="pe-badge-thumb is-icon">
                    ${renderNickBadgeIcon(a.id, 'is-lg')}
                  </span>
                  <span class="pe-badge-title">${escapeHtml(a.title)}</span>
                </button>
              `;
            }).join('')}
          </div>
        </section>

        <div class="pe-avatar-ring-grid">
          <section class="pe-card">
            <div class="pe-group-head">
              <h4>Аватарка</h4>
            </div>
            <div class="pe-avatar-box">
              ${renderAuthorMiniAvatar(68, draftRing, draftAvatar)}
              <div class="pe-avatar-box-info">
                <span class="pe-avatar-box-title">JPG, PNG или WebP</span>
                <span class="pe-avatar-box-sub">Можно кликнуть и на аватар в превью сверху</span>
              </div>
            </div>
            <div class="pe-card-actions">
              <label class="secondary-btn pe-upload-btn">
                ${uploadIconSvg}
                <span>Загрузить фото</span>
                <input type="file" accept="image/*" id="authorAvatarFileInputCard" hidden />
              </label>
              ${isCustomAvatar ? `<button type="button" class="text-btn pe-reset-btn" id="authorResetAvatarBtn">Сбросить</button>` : ''}
            </div>
          </section>

          <section class="pe-card">
            <div class="pe-group-head">
              <h4>Цвет обводки</h4>
              <span class="pe-group-hint">${currentRingItem ? escapeHtml(currentRingItem.label) : 'Наведите на замок, чтобы узнать условие'}</span>
            </div>
            <div class="pe-swatch-grid">
              ${AUTHOR_RING_PALETTE.map(r => {
                const info = getRingUnlockInfo(r);
                const isSelected = info.unlocked && r.value === draftRing;
                return `
                  <button type="button"
                    class="pe-swatch${isSelected ? ' is-selected' : ''}${info.unlocked ? '' : ' is-locked'}"
                    style="--sw-bg:${r.value}"
                    data-pick-ring="${info.unlocked ? r.value : ''}"
                    data-locked-tip="${escapeHtml(`${r.label}: ${info.reason}`)}"
                    aria-label="${escapeHtml(`${r.label}. ${info.reason}`)}">
                    <span class="pe-swatch-fill"></span>
                    ${isSelected ? `<span class="pe-swatch-check">${checkIconSvg}</span>` : ''}
                    ${!info.unlocked ? `<span class="pe-swatch-lock">${lockIconSvg}</span>` : ''}
                    <span class="pe-swatch-tip" role="tooltip">
                      <strong>${escapeHtml(r.label)}</strong>
                      <span>${escapeHtml(info.reason)}</span>
                    </span>
                  </button>
                `;
              }).join('')}
            </div>
          </section>
        </div>

        <section class="pe-card pe-cover-card">
          <div class="pe-group-head">
            <h4>Цвет фона</h4>
            <span class="pe-group-hint">${escapeHtml(currentCoverFill.label)}${currentCoverIcon && currentCoverIcon.id !== 'none' ? ` · ${escapeHtml(currentCoverIcon.label)}` : ''}</span>
          </div>
          <div class="pe-swatch-grid">
            ${AUTHOR_COVER_FILLS.map(fill => {
              const info = getCoverUnlockInfo(fill);
              const isSelected = info.unlocked && fill.id === draftCoverFill;
              const swatchBg = fill.value;
              return `
                <button type="button"
                  class="pe-swatch${isSelected ? ' is-selected' : ''}${info.unlocked ? '' : ' is-locked'}"
                  style="--sw-bg:${swatchBg}"
                  data-pick-cover-fill="${info.unlocked ? fill.id : ''}"
                  data-locked-tip="${escapeHtml(`${fill.label}: ${info.reason}`)}"
                  aria-label="${escapeHtml(`${fill.label}. ${info.reason}`)}">
                  <span class="pe-swatch-fill"></span>
                  ${isSelected ? `<span class="pe-swatch-check">${checkIconSvg}</span>` : ''}
                  ${!info.unlocked ? `<span class="pe-swatch-lock">${lockIconSvg}</span>` : ''}
                  <span class="pe-swatch-tip" role="tooltip">
                    <strong>${escapeHtml(fill.label)}</strong>
                    <span>${escapeHtml(info.reason)}</span>
                  </span>
                </button>
              `;
            }).join('')}
          </div>
          <div class="pe-group-head">
            <h4>Иконки на фоне</h4>
            <span class="pe-group-hint">Наведите, чтобы узнать условие</span>
          </div>
          <div class="pe-cover-icon-grid">
            ${AUTHOR_COVER_ICONS.map(icon => {
              const info = getCoverUnlockInfo(icon);
              const isSelected = info.unlocked && icon.id === draftCoverIcon;
              return `
                <button type="button"
                  class="pe-swatch pe-cover-icon${isSelected ? ' is-selected' : ''}${info.unlocked ? '' : ' is-locked'}"
                  data-pick-cover-icon="${info.unlocked ? icon.id : ''}"
                  data-locked-tip="${escapeHtml(`${icon.label}: ${info.reason}`)}"
                  aria-label="${escapeHtml(`${icon.label}. ${info.reason}`)}">
                  <span class="pe-swatch-fill pe-cover-icon-fill">
                    ${icon.src ? `<img src="${icon.src}" alt="" />` : noneBadgeSvg}
                  </span>
                  ${isSelected ? `<span class="pe-swatch-check">${checkIconSvg}</span>` : ''}
                  ${!info.unlocked ? `<span class="pe-swatch-lock">${lockIconSvg}</span>` : ''}
                  <span class="pe-swatch-tip" role="tooltip">
                    <strong>${escapeHtml(icon.label)}</strong>
                    <span>${escapeHtml(info.reason)}</span>
                  </span>
                </button>
              `;
            }).join('')}
          </div>
          <div class="pe-card-actions">
            ${isCustomCover ? `<button type="button" class="text-btn pe-reset-btn" id="authorResetCoverBtn">Сбросить</button>` : ''}
          </div>
        </section>
      </div>

      <div class="pe-footer">
        <span class="pe-dirty-status" id="peDirtyStatus"></span>
        <div class="pe-footer-actions">
          <button type="button" class="secondary-btn" id="peCancelBtn">Отмена</button>
          <button type="button" class="primary-btn" id="authorSaveEditBtn">Сохранить</button>
        </div>
      </div>
    `;

    const nextBody = el.modalBody.querySelector('.pe-body');
    if (nextBody && prevScrollTop > 0) {
      nextBody.scrollTop = prevScrollTop;
    }

    updateFooterStatus();
    applyAuthorCoverView(document.getElementById('pePreviewCoverRoot'), {
      fillId: draftCoverFill,
      iconId: draftCoverIcon
    }, 16);

    document.getElementById('peCloseBtn').addEventListener('click', closeModal);
    document.getElementById('peCancelBtn').addEventListener('click', closeModal);

    const handleAvatarChange = e => {
      const f = e.target.files?.[0];
      if (!f) return;
      draftAvatar = URL.createObjectURL(f);
      renderEditBody();
    };
    const heroAvatarInput = document.getElementById('authorAvatarFileInputHero');
    if (heroAvatarInput) heroAvatarInput.addEventListener('change', handleAvatarChange);
    const cardAvatarInput = document.getElementById('authorAvatarFileInputCard');
    if (cardAvatarInput) cardAvatarInput.addEventListener('change', handleAvatarChange);

    const resetAvatarBtn = document.getElementById('authorResetAvatarBtn');
    if (resetAvatarBtn) {
      resetAvatarBtn.addEventListener('click', () => {
        draftAvatar = DEFAULT_AVATAR;
        renderEditBody();
      });
    }

    const nameInput = document.getElementById('authorNameInput');
    if (nameInput) {
      nameInput.addEventListener('input', () => {
        draftName = nameInput.value;
        const countEl = document.getElementById('authorNameCount');
        if (countEl) countEl.textContent = `${draftName.length}/${NAME_MAX}`;
        const display = draftName.trim() || DEFAULT_NAME;
        el.modalBody.querySelectorAll('[data-pe-live-name]').forEach(node => {
          node.textContent = display;
        });
        updateFooterStatus();
      });
    }

    const bioInput = document.getElementById('authorBioInput');
    if (bioInput) {
      bioInput.addEventListener('input', () => {
        draftBio = bioInput.value;
        const countEl = document.getElementById('authorBioCount');
        if (countEl) countEl.textContent = `${draftBio.length}/${BIO_MAX}`;
        updateFooterStatus();
      });
    }

    el.modalBody.querySelectorAll('[data-pick-cover-fill]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!btn.dataset.pickCoverFill) {
          showToast(btn.dataset.lockedTip || 'Этот фон пока закрыт');
          return;
        }
        draftCoverFill = btn.dataset.pickCoverFill;
        renderEditBody();
      });
    });

    el.modalBody.querySelectorAll('[data-pick-cover-icon]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!btn.dataset.pickCoverIcon) {
          showToast(btn.dataset.lockedTip || 'Эта иконка пока закрыта');
          return;
        }
        draftCoverIcon = btn.dataset.pickCoverIcon;
        renderEditBody();
      });
    });

    el.modalBody.querySelectorAll('[data-pick-ring]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!btn.dataset.pickRing) {
          showToast(btn.dataset.lockedTip || 'Этот стиль обводки пока закрыт');
          return;
        }
        draftRing = btn.dataset.pickRing;
        renderEditBody();
      });
    });

    el.modalBody.querySelectorAll('[data-pick-badge]').forEach(btn => {
      btn.addEventListener('click', () => {
        draftBadge = btn.dataset.pickBadge || null;
        renderEditBody();
      });
    });

    const resetCoverBtn = document.getElementById('authorResetCoverBtn');
    if (resetCoverBtn) {
      resetCoverBtn.addEventListener('click', () => {
        draftCoverFill = DEFAULT_COVER_FILL;
        draftCoverIcon = DEFAULT_COVER_ICON;
        renderEditBody();
      });
    }

    document.getElementById('authorSaveEditBtn').addEventListener('click', () => {
      const nextName = draftName.trim() || DEFAULT_NAME;
      authorState.name = nextName;
      authorState.avatar = draftAvatar;
      authorState.ring = draftRing;
      authorState.coverFill = draftCoverFill;
      authorState.coverIcon = draftCoverIcon === 'none' ? null : draftCoverIcon;
      authorState.badgeId = draftBadge;
      authorState.bio = draftBio.trim();
      closeModal();
      renderAuthorPage();
      showToast('Профиль обновлён');
    });
  }

  renderEditBody();
}
