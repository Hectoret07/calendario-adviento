(function () {
  const config = window.ADVENT_CONFIG;
  const days = window.ADVENT_DAYS;

  const STORAGE_KEYS = {
    opened: `advent_opened_${config.year}`,
    redeemed: `advent_redeemed_${config.year}`,
    challenges: `advent_challenges_${config.year}`,
    zombies: `advent_zombies_${config.year}`,
  };

  const urlParams = new URLSearchParams(window.location.search);
  const isPreview = urlParams.get('preview') === '1';

  const gridEl = document.getElementById('calendar-grid');
  const progressEl = document.getElementById('progress-text');
  const countdownEl = document.getElementById('countdown-pill');
  const modalBackdrop = document.getElementById('day-modal');
  const modalCard = modalBackdrop.querySelector('.modal-card');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalDayLabel = document.getElementById('modal-day-label');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const toastEl = document.getElementById('toast');
  const previewBanner = document.getElementById('preview-banner');
  const exitPreviewBtn = document.getElementById('exit-preview-btn');
  const toggleSnowBtn = document.getElementById('toggle-snow-btn');
  const resetProgressBtn = document.getElementById('reset-progress-btn');
  const welcomeScreen = document.getElementById('welcome-screen');
  const calendarView = document.getElementById('calendar-view');
  const welcomeGallery = document.getElementById('welcome-gallery');
  const enterCalendarBtn = document.getElementById('enter-calendar-btn');
  const backToWelcomeBtn = document.getElementById('back-to-welcome-btn');

  // Aplicar textos configurables
  document.getElementById('welcome-year-badge').textContent = `Adviento ${config.year}`;
  document.getElementById('welcome-title').textContent = config.title;
  document.getElementById('welcome-subtitle').textContent = config.subtitle;
  document.getElementById('calendar-year-badge').textContent = `Adviento ${config.year}`;
  document.getElementById('calendar-title').textContent = config.title;
  document.getElementById('calendar-subtitle').textContent = config.subtitle;
  document.getElementById('footer-signature').textContent = config.signature;

  function renderWelcomeGallery() {
    const photos =
      Array.isArray(config.welcomePhotos) && config.welcomePhotos.length > 0
        ? config.welcomePhotos
        : days
            .filter((d) => d.type === 'photo' && d.imageUrl)
            .map((d) => ({ src: d.imageUrl, caption: d.caption || d.title }));

    welcomeGallery.innerHTML = '';
    photos.forEach((photo) => {
      const card = document.createElement('figure');
      card.className = 'welcome-polaroid';

      const img = document.createElement('img');
      img.src = photo.src;
      img.alt = photo.caption || 'Recuerdo nuestro';
      img.loading = 'lazy';

      const cap = document.createElement('figcaption');
      cap.textContent = photo.caption || '';

      card.appendChild(img);
      card.appendChild(cap);
      welcomeGallery.appendChild(card);
    });
  }

  enterCalendarBtn.addEventListener('click', () => {
    welcomeScreen.hidden = true;
    calendarView.hidden = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  backToWelcomeBtn.addEventListener('click', () => {
    calendarView.hidden = true;
    welcomeScreen.hidden = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  renderWelcomeGallery();

  if (isPreview) {
    previewBanner.hidden = false;
  }

  exitPreviewBtn.addEventListener('click', () => {
    const url = new URL(window.location.href);
    url.searchParams.delete('preview');
    window.location.href = url.toString();
  });

  function loadSet(key) {
    try {
      const raw = localStorage.getItem(key);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch {
      return new Set();
    }
  }

  function saveSet(key, set) {
    localStorage.setItem(key, JSON.stringify([...set]));
  }

  const openedDays = loadSet(STORAGE_KEYS.opened);
  const redeemedVouchers = loadSet(STORAGE_KEYS.redeemed);
  const completedChallenges = loadSet(STORAGE_KEYS.challenges);
  const completedZombies = loadSet(STORAGE_KEYS.zombies);
  let activeModalCleanup = null;

  let toastTimer = null;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  function getUnlockedMaxDay() {
    if (isPreview) return 24;
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth(); // 0 = enero, 10 = nov, 11 = dic
    const date = now.getDate();

    if (year > config.year) return 24;
    if (year < config.year) return 0;
    if (month === 11) return Math.min(date, 24);
    return 0;
  }

  function updateCountdown() {
    if (isPreview) {
      countdownEl.textContent = 'Vista previa · 24 días activos';
      return;
    }

    const now = new Date();
    const startOfDec = new Date(config.year, 11, 1, 0, 0, 0);
    const christmas = new Date(config.year, 11, 25, 0, 0, 0);

    if (now < startOfDec) {
      const diff = startOfDec - now;
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);
      countdownEl.textContent =
        hours > 24
          ? `Faltan ${Math.ceil(hours / 24)} días para el 1 de dic.`
          : `Día 1 en ${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      return;
    }

    if (now < christmas) {
      const daysLeft = 24 - now.getDate();
      countdownEl.textContent =
        daysLeft === 0 ? '¡Hoy es Nochebuena! 🎄' : `Faltan ${daysLeft} días para Nochebuena`;
      return;
    }

    countdownEl.textContent = '¡Feliz Navidad! 🎄❤️';
  }

  function renderGrid() {
    const unlockedMax = getUnlockedMaxDay();
    gridEl.innerHTML = '';

    days.forEach((item) => {
      const isUnlocked = item.day <= unlockedMax;
      const isOpened = (!item.unavailable || isPreview) && openedDays.has(item.day);
      const isToday = !isPreview && item.day === unlockedMax && unlockedMax > 0 && !isOpened;

      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'day-card';
      if (!isUnlocked) card.classList.add('day-card--locked');
      if (isOpened) card.classList.add('day-card--opened');
      if (isToday) card.classList.add('day-card--today');

      let statusLabel = 'Bloqueado';
      if (isOpened) statusLabel = 'Abierto ✓';
      else if (isToday) statusLabel = '¡Abrir hoy!';
      else if (isUnlocked) statusLabel = 'Disponible';

      card.innerHTML = `
        <div class="day-card__top">
          <span>Dic</span>
          <span>${isUnlocked ? item.icon : '🔒'}</span>
        </div>
        <div class="day-card__number">${item.day}</div>
        <div class="day-card__status">${statusLabel}</div>
      `;

      card.addEventListener('click', () => {
        if (!isUnlocked) {
          card.classList.remove('day-card--shake');
          void card.offsetWidth;
          card.classList.add('day-card--shake');
          showToast(`¡Eh tonti, sin hacer trampas! El día ${item.day} se abre el ${item.day} de diciembre 💗`);
          return;
        }
        openDayModal(item);
      });

      gridEl.appendChild(card);
    });

    progressEl.textContent = `${openedDays.size} de 24 abiertos`;
  }

  function cleanupActiveModal() {
    if (typeof activeModalCleanup === 'function') {
      activeModalCleanup();
      activeModalCleanup = null;
    }
    modalCard.classList.remove('modal-card--game', 'modal-card--doomsday', 'modal-card--error');
  }

  function openDayModal(item) {
    cleanupActiveModal();

    if (item.unavailable && !isPreview) {
      renderUnavailableDay(item);
      modalBackdrop.hidden = false;
      document.body.style.overflow = 'hidden';
      return;
    }

    openedDays.add(item.day);
    saveSet(STORAGE_KEYS.opened, openedDays);
    renderGrid();

    modalDayLabel.textContent = `Día ${item.day} de diciembre`;
    modalTitle.textContent = item.title;
    modalBody.innerHTML = '';

    // Contenido principal
    if (item.type === 'zombies') {
      renderZombiesDay(item, false);
    } else if (item.type === 'doomsday') {
      renderDoomsdayDay(item);
    } else if (item.type === 'letter') {
      renderLetterDay(item);
    } else {
      if (item.type === 'photo') {
        renderPhotoDay(item);
      }

      const textEl = document.createElement('p');
      textEl.textContent = item.content;
      modalBody.appendChild(textEl);

      if (item.note) {
        const noteEl = document.createElement('div');
        noteEl.className = 'modal-note';
        noteEl.textContent = item.note;
        modalBody.appendChild(noteEl);
      }

      if (item.type === 'voucher') renderVoucherDay(item);
      if (item.type === 'ticket') renderTicketDay(item);
      if (item.type === 'quiz') renderQuizDay(item);
      if (item.type === 'scratch') renderScratchDay(item);
      if (item.type === 'riddle') renderRiddleDay(item);
      if (item.type === 'challenge') renderChallengeDay(item);
    }

    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function renderUnavailableDay(item) {
    let attempt = 0;
    let timerId = null;

    const clearPendingTimer = () => {
      if (timerId !== null) {
        clearTimeout(timerId);
        timerId = null;
      }
    };

    activeModalCleanup = clearPendingTimer;
    modalCard.classList.add('modal-card--error');

    const generateRef = () =>
      `ADV-${config.year}-${String(item.day).padStart(2, '0')}-${Math.random()
        .toString(16)
        .slice(2, 8)
        .toUpperCase()}`;

    const showLoadingThenError = (delayMs) => {
      clearPendingTimer();
      attempt += 1;
      modalDayLabel.textContent = `Día ${item.day} de diciembre`;
      modalTitle.textContent = attempt > 1 ? 'Reintentando conexión...' : 'Cargando contenido...';
      modalBody.innerHTML = `
        <div class="fake-error-loading">
          <div class="fake-error-spinner" aria-hidden="true"></div>
          <p>${attempt > 1 ? 'Intentando recuperar el contenido del día...' : 'Cargando recursos del día...'}</p>
        </div>
      `;

      timerId = setTimeout(() => {
        timerId = null;
        const now = new Date();
        const timeStr = now.toLocaleTimeString('es-ES', { hour12: false });
        const refId = generateRef();

        modalDayLabel.textContent = `Error 503 · Día ${item.day}`;
        modalTitle.textContent = `No se pudo cargar el Día ${item.day}`;
        modalBody.innerHTML = '';

        const box = document.createElement('div');
        box.className = 'fake-error-box';
        box.innerHTML = `
          <div class="fake-error-banner" role="alert">
            <span class="fake-error-icon" aria-hidden="true">⚠️</span>
            <div>
              <strong>Error al cargar esta casilla</strong>
              <p>Ha ocurrido un problema inesperado al obtener el contenido del Día ${item.day}. El recurso no está disponible temporalmente.</p>
            </div>
          </div>
          <div class="fake-error-details" aria-label="Detalles técnicos del error">
            <div><span>Código:</span> ERR_CONTENT_UNAVAILABLE (503)</div>
            <div><span>Recurso:</span> /days/day-${item.day}/bundle.json</div>
            <div><span>Hora:</span> ${timeStr}</div>
            <div><span>Referencia:</span> #${refId}</div>
          </div>
          ${
            attempt > 1
              ? `<p class="fake-error-retry-msg">Reintento #${attempt} fallido: el servidor sigue sin responder. Inténtalo de nuevo más tarde.</p>`
              : '<p class="fake-error-hint">Por favor, inténtalo de nuevo más tarde.</p>'
          }
          <div class="fake-error-actions">
            <button type="button" class="primary-btn" data-action="retry">Reintentar</button>
            <button type="button" class="secondary-btn" data-action="close">Volver al calendario</button>
          </div>
        `;

        box.querySelector('[data-action="retry"]').addEventListener('click', () => {
          showLoadingThenError(700);
        });
        box.querySelector('[data-action="close"]').addEventListener('click', closeModal);

        modalBody.appendChild(box);
      }, delayMs);
    };

    showLoadingThenError(450);
  }

  function renderZombiesDay(item, forcePlay) {
    cleanupActiveModal();
    modalBody.innerHTML = '';

    const isUnlocked = completedZombies.has(item.day) && !forcePlay;
    if (isUnlocked) {
      modalTitle.textContent = item.title;
      const replayWrap = document.createElement('div');
      replayWrap.style.marginTop = '1.25rem';
      const replayBtn = document.createElement('button');
      replayBtn.type = 'button';
      replayBtn.className = 'text-btn';
      replayBtn.style.color = '#9e2a34';
      replayBtn.style.fontWeight = '600';
      replayBtn.textContent = '🧟 Volver a jugar al Modo Zombis';
      replayBtn.addEventListener('click', () => {
        renderZombiesDay(item, true);
      });
      replayWrap.appendChild(replayBtn);

      renderLetterDay(item, {
        hintText: 'Toca el sobre para abrir tu sorpresa ✨',
        includePhoto: Boolean(item.imageUrl),
        extraFooter: replayWrap,
      });
      return;
    }

    modalCard.classList.add('modal-card--game');
    modalTitle.textContent = item.missionTitle || 'Misión Secreta · Modo Zombis 🧟';

    const gameHost = document.createElement('div');
    gameHost.className = 'zombies-host';
    modalBody.appendChild(gameHost);

    if (typeof window.mountZombiesGame === 'function') {
      const fallbackBonusPhotos = [
        ...(Array.isArray(config.welcomePhotos) ? config.welcomePhotos : []),
        ...days
          .filter((d) => d.day < item.day && d.imageUrl)
          .map((d) => ({ src: d.imageUrl })),
      ];
      activeModalCleanup = window.mountZombiesGame(gameHost, {
        targetRound: item.targetRound || 10,
        isPreview,
        bonusPhotos:
          Array.isArray(item.bonusPhotos) && item.bonusPhotos.length > 0
            ? item.bonusPhotos
            : fallbackBonusPhotos,
        onWin: () => {
          completedZombies.add(item.day);
          saveSet(STORAGE_KEYS.zombies, completedZombies);
          showToast('¡Sorpresa del Día 10 desbloqueada amorchitooo! 💗');
          renderZombiesDay(item, false);
        },
      });
    }
  }

  function renderLetterDay(item, options) {
    const opts = options || {};
    const stage = document.createElement('div');
    stage.className = 'letter-stage';

    const envelopeWrap = document.createElement('div');
    envelopeWrap.className = 'envelope-wrap';

    const envelope = document.createElement('button');
    envelope.type = 'button';
    envelope.className = 'envelope';
    envelope.setAttribute('aria-label', 'Abrir sobre de la carta');
    envelope.innerHTML = `
      <span class="envelope__back"></span>
      <span class="envelope__sheet">
        <span class="envelope__sheet-line"></span>
        <span class="envelope__sheet-line envelope__sheet-line--short"></span>
        <span class="envelope__sheet-heart">💗</span>
      </span>
      <span class="envelope__pocket"></span>
      <span class="envelope__flap"></span>
      <span class="envelope__seal" aria-hidden="true">💌</span>
    `;

    const hint = document.createElement('p');
    hint.className = 'envelope__hint';
    hint.textContent = opts.hintText || 'Toca el sobre para abrir tu carta ✨';

    envelopeWrap.appendChild(envelope);
    envelopeWrap.appendChild(hint);

    const paper = document.createElement('div');
    paper.className = 'letter-paper';
    paper.hidden = true;

    if (opts.includePhoto && item.imageUrl) {
      renderPhotoDay(item, paper);
    }

    const textEl = document.createElement('p');
    textEl.textContent = item.content;
    paper.appendChild(textEl);

    if (item.note) {
      const noteEl = document.createElement('div');
      noteEl.className = 'modal-note';
      noteEl.textContent = item.note;
      paper.appendChild(noteEl);
    }

    if (opts.extraFooter) {
      paper.appendChild(opts.extraFooter);
    }

    let opened = false;
    let t1 = null;
    let t2 = null;
    activeModalCleanup = () => {
      if (t1) clearTimeout(t1);
      if (t2) clearTimeout(t2);
    };

    envelope.addEventListener('click', () => {
      if (opened) return;
      opened = true;
      envelope.classList.add('envelope--open');
      hint.style.opacity = '0';

      t1 = setTimeout(() => {
        envelopeWrap.classList.add('envelope-wrap--leaving');
        t2 = setTimeout(() => {
          envelopeWrap.hidden = true;
          paper.hidden = false;
          paper.classList.add('letter-paper--reveal');
        }, 320);
      }, 780);
    });

    stage.appendChild(envelopeWrap);
    stage.appendChild(paper);
    modalBody.appendChild(stage);
  }

  function renderPhotoDay(item, targetContainer) {
    const host = targetContainer || modalBody;
    const polaroid = document.createElement('div');
    polaroid.className = 'polaroid';

    const wrap = document.createElement('div');
    wrap.className = 'polaroid__img-wrap';

    const img = document.createElement('img');
    img.className = 'polaroid__img';
    img.src = item.imageUrl;
    img.alt = item.caption || item.title;

    img.onerror = () => {
      wrap.innerHTML = `
        <div class="polaroid__placeholder">
          📷 <strong>Espacio para vuestra foto</strong><br/>
          Guarda una imagen en <code>${item.imageUrl}</code> para verla aquí.
        </div>
      `;
    };

    wrap.appendChild(img);
    polaroid.appendChild(wrap);

    if (item.caption) {
      const cap = document.createElement('div');
      cap.className = 'polaroid__caption';
      cap.textContent = item.caption;
      polaroid.appendChild(cap);
    }

    host.appendChild(polaroid);
  }

  function buildWhatsAppUrl(item) {
    const phone = String(config.whatsappPhone || '').replace(/\D/g, '');
    const message = `¡Hola amorchitooo! 💗 Quiero canjear mi vale del Día ${item.day}: "${item.voucherTitle}" — ${item.voucherDesc}`;
    const encoded = encodeURIComponent(message);
    return phone ? `https://wa.me/${phone}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
  }

  function renderVoucherDay(item) {
    const isRedeemed = redeemedVouchers.has(item.day);
    const box = document.createElement('div');
    box.className = 'voucher-box';
    box.innerHTML = `
      <div class="voucher-box__tag">Vale especial · Sin fecha de caducidad</div>
      <div class="voucher-box__reward">${item.voucherTitle}</div>
      <div class="voucher-box__desc">${item.voucherDesc}</div>
      <button type="button" class="primary-btn ${isRedeemed ? 'primary-btn--redeemed' : ''}">
        ${isRedeemed ? 'Vale canjeado ✓ · Enviar por WhatsApp 💬' : 'Canjear y enviar por WhatsApp 💬'}
      </button>
    `;

    const btn = box.querySelector('button');
    btn.addEventListener('click', () => {
      if (!redeemedVouchers.has(item.day)) {
        redeemedVouchers.add(item.day);
        saveSet(STORAGE_KEYS.redeemed, redeemedVouchers);
        btn.classList.add('primary-btn--redeemed');
        btn.textContent = 'Vale canjeado ✓ · Enviar por WhatsApp 💬';
        showToast('¡Vale canjeado! Abriendo WhatsApp para enviármelo 💗');
      } else {
        showToast('Abriendo WhatsApp para enviarme el vale 💗');
      }
      window.open(buildWhatsAppUrl(item), '_blank', 'noopener');
    });

    modalBody.appendChild(box);
  }

  function buildTicketWhatsAppUrl(item) {
    const phone = String(config.whatsappPhone || '').replace(/\D/g, '');
    const message =
      item.ticketWhatsAppMsg ||
      `¡Hola amorchitooo! 🎬💗 Quiero canjear mi entrada de cine del Día ${item.day}: "${item.ticketRoom}" (Fila ${item.ticketRow} · Butacas ${item.ticketSeats}) 🍿`;
    const encoded = encodeURIComponent(message);
    return phone ? `https://wa.me/${phone}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
  }

  function renderTicketDay(item) {
    const isRedeemed = redeemedVouchers.has(item.day);
    const wrap = document.createElement('div');
    wrap.className = 'cinema-ticket-wrap';
    const themeClass = item.ticketTheme ? `cinema-ticket--${item.ticketTheme}` : '';
    const defaultBtnLabel = item.ticketBtnText || 'Canjear entrada por WhatsApp 🎬💬';

    wrap.innerHTML = `
      <div class="cinema-ticket ${themeClass}" role="region" aria-label="Entrada de cine">
        <div class="cinema-ticket__main">
          <div class="cinema-ticket__top">
            <span class="cinema-ticket__stars">★ ★ ★</span>
            <span class="cinema-ticket__brand">${item.ticketBrand || 'ENTRADA DE CINE · VIP'}</span>
            <span class="cinema-ticket__stars">★ ★ ★</span>
          </div>
          <div class="cinema-ticket__movie">${item.ticketMovie || item.title}</div>
          <div class="cinema-ticket__room">
            <span class="cinema-ticket__label">${item.ticketRoomLabel || 'SALA'}</span>
            <span class="cinema-ticket__room-name">${item.ticketRoom}</span>
          </div>
          <div class="cinema-ticket__meta">
            <div class="cinema-ticket__cell">
              <span class="cinema-ticket__label">${item.ticketRowLabel || 'FILA'}</span>
              <span class="cinema-ticket__value">${item.ticketRow}</span>
            </div>
            <div class="cinema-ticket__cell">
              <span class="cinema-ticket__label">${item.ticketSeatsLabel || 'BUTACAS'}</span>
              <span class="cinema-ticket__value">${item.ticketSeats}</span>
            </div>
            <div class="cinema-ticket__cell">
              <span class="cinema-ticket__label">${item.ticketValidityLabel || 'VALIDEZ'}</span>
              <span class="cinema-ticket__value">${item.ticketValidity || 'Siempre ♾️'}</span>
            </div>
          </div>
          ${item.ticketExtras ? `<div class="cinema-ticket__extras">${item.ticketExtras}</div>` : ''}
        </div>
        <div class="cinema-ticket__divider" aria-hidden="true"></div>
        <div class="cinema-ticket__stub">
          <div class="cinema-ticket__stub-tag">${item.ticketStubTag || 'ENTRADA DOBLE'}</div>
          <div class="cinema-ticket__stub-code">${item.ticketStubCode || `F${item.ticketRow} · B${item.ticketSeats}`}</div>
          <div class="cinema-ticket__barcode" aria-hidden="true"></div>
          <div class="cinema-ticket__serial">${item.ticketSerial || 'NO. 10-05-2025 · VIP'}</div>
        </div>
      </div>
      <button type="button" class="primary-btn cinema-ticket__btn ${item.ticketTheme === 'doomsday' ? 'cinema-ticket__btn--doomsday' : ''} ${isRedeemed ? 'primary-btn--redeemed' : ''}">
        ${isRedeemed ? 'Entrada canjeada ✓ · Enviar por WhatsApp 💬' : defaultBtnLabel}
      </button>
    `;

    const btn = wrap.querySelector('.cinema-ticket__btn');
    btn.addEventListener('click', () => {
      if (!redeemedVouchers.has(item.day)) {
        redeemedVouchers.add(item.day);
        saveSet(STORAGE_KEYS.redeemed, redeemedVouchers);
        btn.classList.add('primary-btn--redeemed');
        btn.textContent = 'Entrada canjeada ✓ · Enviar por WhatsApp 💬';
        showToast('¡Entradas reservadas amorchitooo! Abriendo WhatsApp 🎬💗');
      } else {
        showToast('Abriendo WhatsApp para enviarme la entrada 🎬💗');
      }
      window.open(buildTicketWhatsAppUrl(item), '_blank', 'noopener');
    });

    modalBody.appendChild(wrap);
  }

  function renderDoomsdayDay(item) {
    modalCard.classList.add('modal-card--doomsday');
    const host = document.createElement('div');
    modalBody.appendChild(host);

    if (typeof window.mountDoomsdayBriefing === 'function') {
      activeModalCleanup = window.mountDoomsdayBriefing(host, {
        item,
        isRedeemed: redeemedVouchers.has(item.day),
        onRedeem: () => {
          if (!redeemedVouchers.has(item.day)) {
            redeemedVouchers.add(item.day);
            saveSet(STORAGE_KEYS.redeemed, redeemedVouchers);
          }
          showToast('¡Planazo confirmado! Abriendo WhatsApp 💚🎬');
          window.open(buildTicketWhatsAppUrl(item), '_blank', 'noopener');
        },
      });
    }
  }

  function renderQuizDay(item) {
    const q = document.createElement('p');
    q.style.marginTop = '1rem';
    q.style.fontWeight = '600';
    q.textContent = item.question;
    modalBody.appendChild(q);

    const optionsWrap = document.createElement('div');
    optionsWrap.className = 'quiz-options';

    const feedback = document.createElement('div');
    feedback.className = 'quiz-feedback';

    item.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option';
      btn.textContent = optText;
      btn.addEventListener('click', () => {
        optionsWrap.querySelectorAll('button').forEach((b) => {
          b.classList.remove('quiz-option--wrong', 'quiz-option--correct');
        });
        if (idx === item.correctIndex) {
          btn.classList.add('quiz-option--correct');
          feedback.textContent = item.successMsg;
          feedback.style.color = '#1c4a32';
        } else {
          btn.classList.add('quiz-option--wrong');
          feedback.textContent = 'Casi... ¡prueba otra respuesta! 😉';
          feedback.style.color = '#9e2a34';
        }
      });
      optionsWrap.appendChild(btn);
    });

    modalBody.appendChild(optionsWrap);
    modalBody.appendChild(feedback);
  }

  function renderScratchDay(item) {
    const container = document.createElement('div');
    container.className = 'scratch-container';

    const prize = document.createElement('div');
    prize.className = 'scratch-prize';
    prize.textContent = item.prize;
    container.appendChild(prize);

    const canvas = document.createElement('canvas');
    canvas.className = 'scratch-canvas';
    container.appendChild(canvas);
    modalBody.appendChild(container);

    requestAnimationFrame(() => {
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width || 440;
      canvas.height = rect.height || 150;
      const ctx = canvas.getContext('2d');

      const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0, '#d9a441');
      grad.addColorStop(0.5, '#f2d08a');
      grad.addColorStop(1, '#c8902e');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#5a3c0c';
      ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('✨ Rasca aquí para descubrir tu sorpresa ✨', canvas.width / 2, canvas.height / 2);

      let scratching = false;
      ctx.globalCompositeOperation = 'destination-out';

      const scratchAt = (clientX, clientY) => {
        const bounds = canvas.getBoundingClientRect();
        const x = ((clientX - bounds.left) / bounds.width) * canvas.width;
        const y = ((clientY - bounds.top) / bounds.height) * canvas.height;
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.fill();
      };

      canvas.addEventListener('pointerdown', (e) => {
        scratching = true;
        scratchAt(e.clientX, e.clientY);
      });
      window.addEventListener('pointerup', () => {
        scratching = false;
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!scratching) return;
        scratchAt(e.clientX, e.clientY);
      });
    });
  }

  function renderRiddleDay(item) {
    const q = document.createElement('div');
    q.className = 'modal-note';
    q.textContent = item.riddleQuestion;
    modalBody.appendChild(q);

    const form = document.createElement('form');
    form.className = 'riddle-form';
    form.innerHTML = `
      <input type="text" class="riddle-input" placeholder="Escribe tu respuesta..." />
      <button type="submit" class="primary-btn">Comprobar</button>
    `;

    const result = document.createElement('div');
    result.className = 'riddle-reveal';
    result.hidden = true;

    const hintBtn = document.createElement('button');
    hintBtn.type = 'button';
    hintBtn.className = 'text-btn';
    hintBtn.style.marginTop = '0.65rem';
    hintBtn.style.color = '#9e2a34';
    hintBtn.textContent = 'Ver respuesta';
    hintBtn.addEventListener('click', () => {
      result.hidden = false;
      result.textContent = item.revealText;
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = form.querySelector('input').value.trim().toLowerCase();
      if (!val) return;
      const matched = item.acceptedAnswers.some((ans) => val.includes(ans.toLowerCase()));
      result.hidden = false;
      if (matched) {
        result.textContent = `¡Acertaste! ${item.revealText}`;
      } else {
        result.textContent = 'Mmm casi, inténtalo otra vez o pulsa "Ver respuesta" 😉';
      }
    });

    modalBody.appendChild(form);
    modalBody.appendChild(hintBtn);
    modalBody.appendChild(result);
  }

  function renderChallengeDay(item) {
    const done = completedChallenges.has(item.day);
    const wrap = document.createElement('div');
    wrap.style.marginTop = '1.2rem';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `primary-btn ${done ? 'primary-btn--redeemed' : ''}`;
    btn.textContent = done ? 'Reto cumplido ✓ ❤️' : item.challengeBtn || 'Aceptar reto';

    btn.addEventListener('click', () => {
      if (completedChallenges.has(item.day)) return;
      completedChallenges.add(item.day);
      saveSet(STORAGE_KEYS.challenges, completedChallenges);
      btn.classList.add('primary-btn--redeemed');
      btn.textContent = 'Reto cumplido ✓ 💗';
      showToast('¡Oleee! Me encanta hacer estas cosas contigooo 💗');
    });

    wrap.appendChild(btn);
    modalBody.appendChild(wrap);
  }

  function closeModal() {
    cleanupActiveModal();
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  modalCloseBtn.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modalBackdrop.hidden) closeModal();
  });

  resetProgressBtn.addEventListener('click', () => {
    if (!confirm('¿Seguro que quieres reiniciar todas las casillas abiertas?')) return;
    openedDays.clear();
    redeemedVouchers.clear();
    completedChallenges.clear();
    completedZombies.clear();
    localStorage.removeItem(STORAGE_KEYS.opened);
    localStorage.removeItem(STORAGE_KEYS.redeemed);
    localStorage.removeItem(STORAGE_KEYS.challenges);
    localStorage.removeItem(STORAGE_KEYS.zombies);
    renderGrid();
    showToast('Progreso reiniciado');
  });

  // Animación suave de nieve
  const snowCanvas = document.getElementById('snow-canvas');
  const snowCtx = snowCanvas.getContext('2d');
  let snowEnabled = true;
  let flakes = [];

  function initSnow() {
    snowCanvas.width = window.innerWidth;
    snowCanvas.height = window.innerHeight;
    const count = Math.min(75, Math.floor(window.innerWidth / 18));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * snowCanvas.width,
      y: Math.random() * snowCanvas.height,
      r: Math.random() * 2.4 + 1,
      speedY: Math.random() * 0.8 + 0.35,
      speedX: (Math.random() - 0.5) * 0.4,
      opacity: Math.random() * 0.55 + 0.25,
    }));
  }

  function animateSnow() {
    snowCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
    if (snowEnabled) {
      for (const f of flakes) {
        f.y += f.speedY;
        f.x += f.speedX;
        if (f.y > snowCanvas.height) {
          f.y = -5;
          f.x = Math.random() * snowCanvas.width;
        }
        if (f.x > snowCanvas.width) f.x = 0;
        if (f.x < 0) f.x = snowCanvas.width;

        snowCtx.beginPath();
        snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        snowCtx.fillStyle = `rgba(255, 250, 240, ${f.opacity})`;
        snowCtx.fill();
      }
    }
    requestAnimationFrame(animateSnow);
  }

  toggleSnowBtn.addEventListener('click', () => {
    snowEnabled = !snowEnabled;
    toggleSnowBtn.textContent = snowEnabled ? 'Pausar nieve' : 'Activar nieve';
  });

  window.addEventListener('resize', initSnow);

  initSnow();
  animateSnow();
  renderGrid();
  updateCountdown();
  setInterval(() => {
    updateCountdown();
    // Si cambia de día a medianoche, refrescar la cuadrícula automáticamente
    if (!isPreview) renderGrid();
  }, 1000);
})();
