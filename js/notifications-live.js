function getNotifFxLayer() {
  let layer = document.getElementById('notifFxLayer');
  if (!layer) {
    layer = document.createElement('div');
    layer.id = 'notifFxLayer';
    layer.className = 'notif-fx-layer';
    document.body.appendChild(layer);
  }
  return layer;
}

function getNotifBadgeTargetPoint() {
  if (el.notifBellBadge && !el.notifBellBadge.hidden) {
    const r = el.notifBellBadge.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }
  }
  if (el.notifBellBtn) {
    const r = el.notifBellBtn.getBoundingClientRect();
    return { x: r.right - 7, y: r.top + 9 };
  }
  return { x: window.innerWidth - 96, y: 24 };
}

function spawnNotifImpactBurst(layer, x, y) {
  const ripple = document.createElement('div');
  ripple.className = 'notif-fx-ripple';
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;
  layer.appendChild(ripple);
  setTimeout(() => ripple.remove(), 560);

  const count = 5;
  for (let i = 0; i < count; i += 1) {
    const spark = document.createElement('div');
    spark.className = 'notif-fx-spark';
    spark.style.left = `${x - 2.5}px`;
    spark.style.top = `${y - 2.5}px`;
    layer.appendChild(spark);
    const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
    const dist = 16 + Math.random() * 10;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist;
    const start = performance.now();
    const dur = 420;
    const step = now => {
      const t = Math.min(1, (now - start) / dur);
      const ease = 1 - Math.pow(1 - t, 3);
      spark.style.transform = `translate3d(${dx * ease}px, ${dy * ease}px, 0) scale(${1 - ease * 0.7})`;
      spark.style.opacity = String(1 - t);
      if (t < 1) requestAnimationFrame(step);
      else spark.remove();
    };
    requestAnimationFrame(step);
  }
}

function playIncomingNotifFX(kind, onImpact) {
  if (!el.notifBellBtn) {
    onImpact();
    return;
  }
  const layer = getNotifFxLayer();
  const initialTarget = getNotifBadgeTargetPoint();
  const flyEl = document.createElement('div');
  const isLike = kind === 'likes';

  if (isLike) {
    flyEl.className = 'notif-fx-heart';
    flyEl.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
  } else {
    flyEl.className = 'notif-fx-comment';
    flyEl.innerHTML = '<span></span><span></span><span></span>';
  }
  layer.appendChild(flyEl);

  const halfW = isLike ? 15 : 19;
  const halfH = isLike ? 15 : 14;
  const sx = initialTarget.x + (isLike ? -74 : -82);
  const sy = initialTarget.y + (isLike ? 58 : 62);
  const cx = initialTarget.x + (isLike ? -94 : 24);
  const cy = initialTarget.y + (isLike ? -18 : 22);

  const popMs = isLike ? 190 : 480;
  const flyMs = isLike ? 540 : 480;
  const totalMs = popMs + flyMs;
  const startTime = performance.now();

  const easeInOut = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const easeOutBack = t => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  };

  const frame = now => {
    const elapsed = now - startTime;
    const tgt = getNotifBadgeTargetPoint();
    let x = sx;
    let y = sy;
    let scale = 1;
    let rot = 0;
    let opacity = 1;

    if (elapsed < popMs) {
      const p = elapsed / popMs;
      if (isLike) {
        scale = 0.2 + 0.95 * easeOutBack(p);
        rot = -14 * Math.min(1, p);
      } else {
        const popT = Math.min(1, p / 0.45);
        scale = 0.3 + 0.7 * easeOutBack(popT);
        y = sy + Math.sin(p * Math.PI * 2.5) * 3;
      }
      opacity = Math.min(1, p * 4);
    } else {
      const u = Math.min(1, (elapsed - popMs) / flyMs);
      const t = easeInOut(u);
      const inv = 1 - t;
      x = inv * inv * sx + 2 * inv * t * cx + t * t * tgt.x;
      y = inv * inv * sy + 2 * inv * t * cy + t * t * tgt.y;
      if (isLike) {
        scale = 1.15 - 0.6 * t;
        rot = -14 + 22 * t;
      } else {
        scale = 1 - 0.52 * t;
        rot = -10 * t;
      }
      opacity = u > 0.85 ? (1 - u) / 0.15 : 1;
    }

    flyEl.style.transform = `translate3d(${x - halfW}px, ${y - halfH}px, 0) scale(${scale}) rotate(${rot}deg)`;
    flyEl.style.opacity = String(opacity);

    if (elapsed < totalMs) {
      requestAnimationFrame(frame);
    } else {
      flyEl.remove();
      spawnNotifImpactBurst(layer, tgt.x, tgt.y);
      onImpact();
    }
  };
  requestAnimationFrame(frame);
}

function trimNotifHistory() {
  if (notifState.items.length <= MAX_NOTIFICATIONS) return;
  for (let i = notifState.items.length - 1; i >= 0 && notifState.items.length > MAX_NOTIFICATIONS; i -= 1) {
    if (notifState.items[i].read) {
      notifState.items.splice(i, 1);
    }
  }
  if (notifState.items.length > MAX_NOTIFICATIONS) {
    notifState.items.length = MAX_NOTIFICATIONS;
  }
}

function stopIncomingNotifTimer() {
  clearInterval(incomingNotifTimer);
  incomingNotifTimer = null;
}

function canReceiveMoreNotifications() {
  if (notifLimitReached) return false;
  if (incomingSentCount + incomingInFlight >= MAX_NOTIFICATIONS) return false;
  if (getNotifUnreadCount('all') + incomingInFlight >= MAX_NOTIFICATIONS) return false;
  return true;
}

function clearJustArrivedFlag(item) {
  setTimeout(() => {
    item.justArrived = false;
  }, 620);
}

function applyIncomingLike() {
  const prevUnread = getNotifUnreadCount('all');
  const liker = DEMO_NEXT_LIKERS[demoLikerCursor % DEMO_NEXT_LIKERS.length];
  demoLikerCursor += 1;

  const readLikeIdx = notifState.items.findIndex(n => n.kind === 'likes' && n.read);
  let target;
  if (readLikeIdx !== -1) {
    target = notifState.items[readLikeIdx];
    const existing = (target.actors || []).filter(a => a.name !== liker.name);
    target.actors = [{ ...liker }, ...existing].slice(0, 3);
    target.othersCount = (target.othersCount || 0) + 1;
    target.actionVerb = 'лайкнули вашу статью';
    target.title = `${liker.name} и ещё ${target.othersCount} ${pluralRu(target.othersCount, 'человек', 'человека', 'человек')} ${target.actionVerb}`;
    target.time = 'Только что';
    target.group = 'today';
    target.read = false;
    target.justArrived = true;
    notifState.items.splice(readLikeIdx, 1);
    notifState.items.unshift(target);
  } else {
    const art = DEMO_LIKE_ARTICLES[demoLikeArticleCursor % DEMO_LIKE_ARTICLES.length];
    demoLikeArticleCursor += 1;
    const prevActor = DEMO_NEXT_LIKERS[demoLikerCursor % DEMO_NEXT_LIKERS.length];
    target = {
      id: `live-like-${notifIdSeq++}`,
      source: 'club',
      kind: 'likes',
      group: 'today',
      time: 'Только что',
      read: false,
      justArrived: true,
      actors: [{ ...liker }, { ...prevActor }],
      othersCount: art.othersCount,
      actionVerb: 'лайкнули вашу статью',
      title: `${liker.name} и ещё ${art.othersCount} ${pluralRu(art.othersCount, 'человек', 'человека', 'человек')} лайкнули вашу статью`,
      desc: art.title,
      thumb: art.thumb,
      action: { type: 'club', clubId: art.clubId }
    };
    notifState.items.unshift(target);
    trimNotifHistory();
  }

  clearJustArrivedFlag(target);
  syncNotifUI({ flipFrom: prevUnread });
}

function applyIncomingComment() {
  const prevUnread = getNotifUnreadCount('all');
  const tpl = DEMO_INCOMING_COMMENTS[demoCommentCursor % DEMO_INCOMING_COMMENTS.length];
  demoCommentCursor += 1;

  const target = {
    id: `live-comm-${notifIdSeq++}`,
    source: 'club',
    kind: 'comments',
    group: 'today',
    time: 'Только что',
    read: false,
    justArrived: true,
    actors: [{ ...tpl.actor }],
    actionVerb: tpl.actionVerb,
    title: `${tpl.actor.name} ${tpl.actionVerb}`,
    quote: tpl.quote,
    desc: tpl.desc,
    thumb: tpl.thumb,
    action: { type: 'club', clubId: tpl.clubId }
  };

  notifState.items.unshift(target);
  trimNotifHistory();
  clearJustArrivedFlag(target);
  syncNotifUI({ flipFrom: prevUnread });
}

function triggerIncomingNotification(kind = 'likes', { isManual = false } = {}) {
  if (!canReceiveMoreNotifications()) {
    notifLimitReached = true;
    stopIncomingNotifTimer();
    if (isManual) showToast(`Достигнут лимит: ${MAX_NOTIFICATIONS} уведомлений`);
    return;
  }
  incomingInFlight += 1;
  playIncomingNotifFX(kind, () => {
    incomingInFlight = Math.max(0, incomingInFlight - 1);
    incomingSentCount += 1;
    if (kind === 'likes') applyIncomingLike();
    else applyIncomingComment();
    if (incomingSentCount >= MAX_NOTIFICATIONS || getNotifUnreadCount('all') >= MAX_NOTIFICATIONS) {
      notifLimitReached = true;
      stopIncomingNotifTimer();
    }
  });
}

function restartIncomingNotifTimer() {
  stopIncomingNotifTimer();
  if (!canReceiveMoreNotifications()) {
    notifLimitReached = true;
    return;
  }
  incomingNotifTimer = setInterval(() => {
    if (document.hidden) return;
    if (!canReceiveMoreNotifications()) {
      notifLimitReached = true;
      stopIncomingNotifTimer();
      return;
    }
    const kind = nextIncomingKind;
    nextIncomingKind = kind === 'likes' ? 'comments' : 'likes';
    triggerIncomingNotification(kind);
  }, 30000);
}

function simulateIncomingLike() {
  notifState.menuOpen = false;
  notifState.pageMenuOpen = false;
  if (notifState.open) renderNotifPopover();
  if (state.view === 'notifications') renderNotificationsPage();
  triggerIncomingNotification('likes', { isManual: true });
  restartIncomingNotifTimer();
}

function simulateIncomingComment() {
  notifState.menuOpen = false;
  notifState.pageMenuOpen = false;
  if (notifState.open) renderNotifPopover();
  if (state.view === 'notifications') renderNotificationsPage();
  triggerIncomingNotification('comments', { isManual: true });
  restartIncomingNotifTimer();
}

function handleNotifContainerClick(e, isPage = false) {
  const moreToggle = e.target.closest('[data-notif-more-toggle]');
  if (moreToggle) {
    e.stopPropagation();
    if (isPage) {
      notifState.pageMenuOpen = !notifState.pageMenuOpen;
      renderNotificationsPage();
    } else {
      notifState.menuOpen = !notifState.menuOpen;
      renderNotifPopover();
    }
    return;
  }

  if (e.target.closest('[data-notif-sim-like]')) {
    e.stopPropagation();
    simulateIncomingLike();
    return;
  }

  if (e.target.closest('[data-notif-sim-comment]')) {
    e.stopPropagation();
    simulateIncomingComment();
    return;
  }

  if (e.target.closest('[data-notif-settings]')) {
    e.stopPropagation();
    if (isPage) {
      notifState.pageMenuOpen = false;
      renderNotificationsPage();
    } else {
      closeNotifPopover();
    }
    showToast('Переход в настройки уведомлений');
    return;
  }

  const followBtn = e.target.closest('[data-notif-follow]');
  if (followBtn) {
    e.stopPropagation();
    const item = notifState.items.find(n => n.id === followBtn.dataset.notifFollow);
    if (item) {
      item.followedBack = !item.followedBack;
      item.read = true;
      syncNotifUI();
      const who = item.actors && item.actors[0] ? item.actors[0].name : 'автора';
      showToast(item.followedBack ? `Вы подписались на ${who}` : `Вы отписались от ${who}`);
    }
    return;
  }

  if (isPage && notifState.pageMenuOpen && !e.target.closest('.notif-more-wrap')) {
    notifState.pageMenuOpen = false;
    renderNotificationsPage();
  } else if (!isPage && notifState.menuOpen && !e.target.closest('.notif-more-wrap')) {
    notifState.menuOpen = false;
    renderNotifPopover();
  }

  const copyBtn = e.target.closest('[data-copy-code]');
  if (copyBtn) {
    e.stopPropagation();
    const code = copyBtn.dataset.copyCode;
    copyTextSafe(code, `Код получения ${code} скопирован`);
    return;
  }

  const toggleReadBtn = e.target.closest('[data-notif-toggle-read]');
  if (toggleReadBtn) {
    e.stopPropagation();
    const item = notifState.items.find(n => n.id === toggleReadBtn.dataset.notifToggleRead);
    if (item) {
      item.read = !item.read;
      syncNotifUI();
      showToast(item.read ? 'Отмечено прочитанным' : 'Отмечено непрочитанным');
    }
    return;
  }

  const delBtn = e.target.closest('[data-notif-delete]');
  if (delBtn) {
    e.stopPropagation();
    const id = delBtn.dataset.notifDelete;
    notifState.items = notifState.items.filter(n => n.id !== id);
    syncNotifUI();
    showToast('Уведомление удалено');
    return;
  }

  if (e.target.closest('[data-notif-read-all]')) {
    markAllNotificationsRead('all');
    return;
  }
  if (e.target.closest('[data-notif-ask-clear]')) {
    if (isPage) {
      notifState.pageMenuOpen = false;
      notifState.pageConfirmClear = true;
      renderNotificationsPage();
    } else {
      notifState.menuOpen = false;
      notifState.confirmClear = true;
      renderNotifPopover();
    }
    return;
  }
  if (e.target.closest('[data-notif-confirm-clear]')) {
    clearAllNotifications();
    return;
  }
  if (e.target.closest('[data-notif-cancel-clear]')) {
    if (isPage) {
      notifState.pageConfirmClear = false;
      renderNotificationsPage();
    } else {
      notifState.confirmClear = false;
      renderNotifPopover();
    }
    return;
  }
  if (e.target.closest('[data-notif-restore]')) {
    restoreDemoNotifications();
    return;
  }
  if (e.target.closest('[data-notif-reset-filters]')) {
    notifState.pageSource = 'all';
    notifState.pageType = 'all';
    notifState.pageSearch = '';
    renderNotificationsPage();
    return;
  }
  if (e.target.closest('[data-notif-show-all-read]')) {
    if (isPage) {
      notifState.pageType = 'all';
      renderNotificationsPage();
    } else {
      notifState.unreadOnly = false;
      renderNotifPopover();
    }
    return;
  }
  const switchSourceBtn = e.target.closest('[data-notif-switch-source]');
  if (switchSourceBtn) {
    if (isPage) {
      notifState.pageSource = switchSourceBtn.dataset.notifSwitchSource;
      renderNotificationsPage();
    } else {
      notifState.sourceFilter = switchSourceBtn.dataset.notifSwitchSource;
      renderNotifPopover();
    }
    return;
  }

  const srcTab = e.target.closest('[data-notif-source]');
  if (srcTab) {
    notifState.sourceFilter = srcTab.dataset.notifSource;
    notifState.confirmClear = false;
    renderNotifPopover();
    return;
  }
  if (e.target.closest('[data-notif-unread-toggle]')) {
    notifState.unreadOnly = !notifState.unreadOnly;
    renderNotifPopover();
    return;
  }
  if (e.target.closest('[data-notif-open-page]')) {
    setView('notifications');
    return;
  }
  if (e.target.closest('[data-notif-back]')) {
    setView(state.prevView || 'catalog');
    return;
  }
  const pageSrcTab = e.target.closest('[data-notif-page-source]');
  if (pageSrcTab) {
    notifState.pageSource = pageSrcTab.dataset.notifPageSource;
    renderNotificationsPage();
    return;
  }
  const pageTypeTag = e.target.closest('[data-notif-page-type]');
  if (pageTypeTag) {
    notifState.pageType = pageTypeTag.dataset.notifPageType;
    renderNotificationsPage();
    return;
  }

  const card = e.target.closest('[data-notif-open]');
  if (card) {
    const item = notifState.items.find(n => n.id === card.dataset.notifOpen);
    handleNotifAction(item);
  }
}

if (el.notifBellBtn) {
  el.notifBellBtn.addEventListener('click', e => {
    e.stopPropagation();
    toggleNotifPopover();
  });
}
if (el.notifPopover) {
  el.notifPopover.addEventListener('click', e => handleNotifContainerClick(e, false));
  el.notifPopover.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-notif-open]')) {
      e.preventDefault();
      const item = notifState.items.find(n => n.id === e.target.dataset.notifOpen);
      handleNotifAction(item);
    }
  });
}
if (el.viewNotifications) {
  el.viewNotifications.addEventListener('click', e => handleNotifContainerClick(e, true));
  el.viewNotifications.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-notif-open]')) {
      e.preventDefault();
      const item = notifState.items.find(n => n.id === e.target.dataset.notifOpen);
      handleNotifAction(item);
    }
  });
}
document.addEventListener('click', e => {
  const path = e.composedPath();
  if (notifState.pageMenuOpen && !path.some(node => node.classList && node.classList.contains('notif-more-wrap'))) {
    notifState.pageMenuOpen = false;
    if (state.view === 'notifications') renderNotificationsPage();
  }
  if (!notifState.open || !el.notifAnchor) return;
  if (!el.notifAnchor.contains(e.target) && !path.includes(el.notifAnchor)) {
    closeNotifPopover();
  }
});
