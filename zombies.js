(function () {
  const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

  const WEAPONS = [
    {
      id: 'mr6',
      name: 'MR6',
      magSize: 12,
      reserveMax: 96,
      fireRate: 210,
      damage: 38,
      pellets: 1,
      spread: 0.04,
      bulletSpeed: 760,
      reloadTime: 1150,
      color: '#ffd97d',
      pierce: 0,
      splash: 0,
      auto: true,
    },
    {
      id: 'vmp',
      name: 'VMP',
      magSize: 36,
      reserveMax: 216,
      fireRate: 95,
      damage: 28,
      pellets: 1,
      spread: 0.1,
      bulletSpeed: 820,
      reloadTime: 1350,
      color: '#ffe8a3',
      pierce: 0,
      splash: 0,
      auto: true,
    },
    {
      id: 'kn44',
      name: 'KN-44',
      magSize: 30,
      reserveMax: 180,
      fireRate: 130,
      damage: 46,
      pellets: 1,
      spread: 0.055,
      bulletSpeed: 900,
      reloadTime: 1450,
      color: '#ffbe55',
      pierce: 0,
      splash: 0,
      auto: true,
    },
    {
      id: 'haymaker',
      name: 'HAYMAKER 12',
      magSize: 12,
      reserveMax: 72,
      fireRate: 300,
      damage: 26,
      pellets: 5,
      spread: 0.24,
      bulletSpeed: 760,
      reloadTime: 1650,
      color: '#ff8a4c',
      pierce: 0,
      splash: 0,
      auto: true,
    },
    {
      id: 'drakon',
      name: 'DRAKON',
      magSize: 10,
      reserveMax: 60,
      fireRate: 260,
      damage: 125,
      pellets: 1,
      spread: 0.015,
      bulletSpeed: 1150,
      reloadTime: 1550,
      color: '#80e5ff',
      pierce: 3,
      splash: 0,
      auto: true,
    },
    {
      id: 'raygun',
      name: 'RAY GUN',
      magSize: 20,
      reserveMax: 120,
      fireRate: 240,
      damage: 145,
      pellets: 1,
      spread: 0.02,
      bulletSpeed: 720,
      reloadTime: 1600,
      color: '#39ff7a',
      pierce: 0,
      splash: 72,
      auto: true,
    },
  ];

  function createSoundEngine() {
    let ctx = null;
    let muted = false;

    function ensureCtx() {
      if (muted) return null;
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        ctx = new AudioCtx();
      }
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function playTone(freq, endFreq, duration, type, gainVal) {
      const ac = ensureCtx();
      if (!ac) return;
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type || 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
      gain.gain.setValueAtTime(gainVal || 0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + duration);
    }

    return {
      isMuted: () => muted,
      toggleMute: () => {
        muted = !muted;
        return muted;
      },
      shoot: (weaponId) => {
        if (weaponId === 'raygun') {
          playTone(880, 180, 0.14, 'sine', 0.09);
        } else if (weaponId === 'haymaker') {
          playTone(170, 45, 0.14, 'sawtooth', 0.11);
        } else if (weaponId === 'drakon') {
          playTone(320, 65, 0.16, 'triangle', 0.11);
        } else {
          playTone(260, 75, 0.08, 'square', 0.06);
        }
      },
      hit: () => playTone(140, 80, 0.05, 'triangle', 0.045),
      hurt: () => playTone(120, 50, 0.22, 'sawtooth', 0.12),
      reload: () => {
        playTone(420, 520, 0.08, 'triangle', 0.05);
      },
      buy: () => {
        playTone(523, 659, 0.12, 'sine', 0.08);
        setTimeout(() => playTone(784, 1046, 0.16, 'sine', 0.08), 90);
      },
      powerup: () => {
        playTone(440, 880, 0.15, 'sine', 0.09);
        setTimeout(() => playTone(660, 1320, 0.22, 'sine', 0.09), 110);
      },
      round: () => {
        // Eerie BO3-style low bell / chord
        playTone(196, 185, 0.65, 'triangle', 0.09);
        setTimeout(() => playTone(233, 220, 0.7, 'sine', 0.07), 220);
      },
      win: () => {
        [523, 659, 784, 1046].forEach((f, idx) => {
          setTimeout(() => playTone(f, f * 1.02, 0.28, 'sine', 0.09), idx * 120);
        });
      },
      bonusStart: () => {
        [440, 554, 659, 880].forEach((f, idx) => {
          setTimeout(() => playTone(f, f * 1.03, 0.26, 'sine', 0.085), idx * 95);
        });
      },
      heart: (combo) => {
        const notes = [523, 587, 659, 784, 880, 988, 1046, 1175];
        const f = notes[Math.min(notes.length - 1, Math.max(0, combo || 0))];
        playTone(f, f * 1.12, 0.14, 'sine', 0.075);
      },
      photo: () => {
        [587, 784, 1046, 1318].forEach((f, idx) => {
          setTimeout(() => playTone(f, f * 1.02, 0.2, 'triangle', 0.08), idx * 65);
        });
      },
      destroy: () => {
        if (ctx) {
          ctx.close().catch(() => {});
          ctx = null;
        }
      },
    };
  }

  function drawHeartShape(ctx, x, y, size) {
    const topCurveHeight = size * 0.3;
    ctx.beginPath();
    ctx.moveTo(x, y + topCurveHeight);
    ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + topCurveHeight);
    ctx.bezierCurveTo(
      x - size / 2,
      y + (size + topCurveHeight) / 2,
      x,
      y + (size + topCurveHeight) * 0.78,
      x,
      y + size
    );
    ctx.bezierCurveTo(
      x,
      y + (size + topCurveHeight) * 0.78,
      x + size / 2,
      y + (size + topCurveHeight) / 2,
      x + size / 2,
      y + topCurveHeight
    );
    ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + topCurveHeight);
    ctx.closePath();
  }

  function drawImageCover(ctx, img, x, y, w, h) {
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    if (!iw || !ih) return false;
    const imgRatio = iw / ih;
    const boxRatio = w / h;
    let sx = 0;
    let sy = 0;
    let sw = iw;
    let sh = ih;
    if (imgRatio > boxRatio) {
      sw = ih * boxRatio;
      sx = (iw - sw) / 2;
    } else {
      sh = iw / boxRatio;
      sy = (ih - sh) / 2;
    }
    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
    return true;
  }

  window.mountZombiesGame = function mountZombiesGame(container, options) {
    const targetRound = (options && options.targetRound) || 5;
    const isPreview = Boolean(options && options.isPreview);
    const onWin = (options && options.onWin) || (() => {});

    // Preload bonus photos (deduplicated by src)
    const rawBonusPhotos = options && Array.isArray(options.bonusPhotos) ? options.bonusPhotos : [];
    const seenSrc = new Set();
    const bonusPhotoAssets = [];
    for (const p of rawBonusPhotos) {
      if (!p || !p.src || seenSrc.has(p.src)) continue;
      seenSrc.add(p.src);
      const img = new Image();
      img.src = p.src;
      bonusPhotoAssets.push({
        id: bonusPhotoAssets.length,
        src: p.src,
        caption: p.caption || 'Recuerdo nuestro 💗',
        img,
      });
    }

    const W = 960;
    const H = 600;

    // Arena obstacles (pillars for kiting zombies)
    const PILLARS = [
      { x: 250, y: 185, w: 68, h: 68 },
      { x: 642, y: 185, w: 68, h: 68 },
      { x: 250, y: 347, w: 68, h: 68 },
      { x: 642, y: 347, w: 68, h: 68 },
    ];

    // Interactive stations
    const STATIONS = [
      {
        id: 'box',
        label: 'CAJA MISTERIOSA',
        shortLabel: 'CAJA',
        cost: 650,
        x: W / 2,
        y: 54,
        w: 96,
        h: 34,
        color: '#e6b865',
        accent: '#5ce1e6',
      },
      {
        id: 'jug',
        label: 'JUGGER-NOG (5 VIDAS)',
        shortLabel: 'JUG',
        cost: 900,
        x: 56,
        y: H / 2,
        w: 36,
        h: 72,
        color: '#e53935',
        accent: '#ff8a80',
      },
      {
        id: 'speed',
        label: 'SPEED COLA (RECARGA x2)',
        shortLabel: 'SPEED',
        cost: 700,
        x: W - 56,
        y: H / 2,
        w: 36,
        h: 72,
        color: '#2e9e5b',
        accent: '#80ffaa',
      },
      {
        id: 'ammo',
        label: 'MUNICIÓN COMPLETA',
        shortLabel: 'BALAS',
        cost: 350,
        x: W / 2,
        y: H - 52,
        w: 88,
        h: 32,
        color: '#9e8c6c',
        accent: '#ffe082',
      },
    ];

    // Spawn windows on the 4 walls
    const SPAWN_POINTS = [
      { x: 180, y: 24 },
      { x: W - 180, y: 24 },
      { x: 180, y: H - 24 },
      { x: W - 180, y: H - 24 },
      { x: 24, y: 135 },
      { x: 24, y: H - 135 },
      { x: W - 24, y: 135 },
      { x: W - 24, y: H - 135 },
    ];

    const isTouchDevice =
      'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth <= 900;

    container.innerHTML = `
      <div class="zmb-root ${isTouchDevice ? 'zmb-root--touch' : ''}">
        <div class="zmb-topbar">
          <div class="zmb-topbar__left">
            <span class="zmb-badge" id="zmb-badge">BLACK OPS III · ZOMBIS</span>
            <span class="zmb-goal" id="zmb-goal">Objetivo: Superar ${targetRound} rondas</span>
          </div>
          <div class="zmb-topbar__actions">
            ${
              isPreview
                ? `<button type="button" class="zmb-chip-btn zmb-chip-btn--preview" id="zmb-skip-bonus-btn" title="Solo visible en ?preview=1: saltar directo a la Ronda Bonus">
              ⏭️ Ir a Ronda Bonus
            </button>`
                : ''
            }
            <button type="button" class="zmb-chip-btn" id="zmb-toggle-touch" title="Mostrar/ocultar controles táctiles">
              🎮 Controles táctiles
            </button>
            <button type="button" class="zmb-chip-btn" id="zmb-mute-btn" title="Silenciar sonido">
              🔊
            </button>
          </div>
        </div>

        <div class="zmb-arena-wrap" id="zmb-arena-wrap">
          <canvas class="zmb-canvas" id="zmb-canvas" width="${W}" height="${H}"></canvas>

          <!-- Toast polaroid al recoger una foto en la ronda bonus -->
          <div class="zmb-photo-toast" id="zmb-photo-toast" hidden aria-live="polite">
            <div class="zmb-photo-toast__frame">
              <img class="zmb-photo-toast__img" id="zmb-photo-toast-img" src="" alt="" />
              <div class="zmb-photo-toast__caption" id="zmb-photo-toast-caption"></div>
            </div>
            <div class="zmb-photo-toast__badge" id="zmb-photo-toast-badge">📸 ¡Recuerdo recogido!</div>
          </div>

          <!-- Overlay inicial -->
          <div class="zmb-overlay" id="zmb-start-overlay">
            <div class="zmb-overlay__card">
              <div class="zmb-overlay__tag">MISIÓN SECRETA · DÍA 10</div>
              <h3 class="zmb-overlay__title">SUPERA LAS ${targetRound} RONDAS</h3>
              <p class="zmb-overlay__desc">
                Aguanta las oleadas de zombis para desbloquear la ronda bonus y la sorpresa de nuestro 10 de diciembre amooorchitoooo, 1 año y 7 meseees
              </p>
              <div class="zmb-controls-grid">
                <div class="zmb-controls-box">
                  <strong>💻 En ordenador</strong>
                  <span><code>WASD</code> / Flechas: moverse</span>
                  <span><code>Ratón + Clic</code>: apuntar y disparar</span>
                  <span><code>R</code> recargar · <code>E</code> comprar · <code>Espacio</code> dash</span>
                </div>
                <div class="zmb-controls-box">
                  <strong>📱 En móvil</strong>
                  <span>Joystick izquierdo: moverse</span>
                  <span>Botón rojo: disparar (auto-apuntado o arrastra)</span>
                  <span>Botones laterales: recargar, dash y comprar</span>
                </div>
              </div>
              <div class="zmb-tips">
                💡 Usa puntos en la <strong>Caja Misteriosa (650)</strong> para sacar la <strong>Ray Gun</strong>, y compra <strong>Jugger-Nog (900)</strong> para aguantar 5 golpes.
              </div>
              <div class="zmb-overlay__actions">
                <button type="button" class="zmb-play-btn" id="zmb-start-btn">▶ EMPEZAR PARTIDA</button>
                ${
                  isPreview
                    ? '<button type="button" class="zmb-play-btn zmb-play-btn--bonus" id="zmb-preview-bonus-btn">💗 PROBAR RONDA BONUS</button>'
                    : ''
                }
              </div>
            </div>
          </div>

          <!-- Overlay Game Over -->
          <div class="zmb-overlay" id="zmb-gameover-overlay" hidden>
            <div class="zmb-overlay__card zmb-overlay__card--danger">
              <div class="zmb-overlay__tag">FIN DE LA PARTIDA</div>
              <h3 class="zmb-overlay__title" id="zmb-gameover-title">HAS CAÍDO</h3>
              <p class="zmb-overlay__desc" id="zmb-gameover-stats">Sobreviviste hasta la Ronda 1</p>
              <button type="button" class="zmb-play-btn" id="zmb-retry-btn">🔄 VOLVER A INTENTARLO</button>
            </div>
          </div>

          <!-- Overlay Intro Ronda Bonus -->
          <div class="zmb-overlay" id="zmb-bonus-intro-overlay" hidden>
            <div class="zmb-overlay__card zmb-overlay__card--bonus">
              <div class="zmb-overlay__tag">✨ ¡ZOMBIS DERROTADOS! · RONDA BONUS ✨</div>
              <h3 class="zmb-overlay__title">💗 RECOLECCIÓN DE RECUERDOS</h3>
              <p class="zmb-overlay__desc" id="zmb-bonus-intro-desc">
                ¡Brutal amorchitooo! Has arrasado con las ${targetRound} oleadas. Ahora el búnker se llena de amor: muévete para recoger todos los <strong>corazones 💗</strong> y <strong>nuestras fotos 📸</strong> antes de que acabe el tiempo.
              </p>
              <div class="zmb-tips zmb-tips--bonus">
                💖 Pasa cerca de los corazones y polaroids para recogerlos · Pulsa <strong>Espacio / DASH</strong> para impulsarte y atraparlos más rápido.
              </div>
              <button type="button" class="zmb-play-btn zmb-play-btn--bonus" id="zmb-bonus-start-btn">
                💗 EMPEZAR RONDA BONUS
              </button>
            </div>
          </div>

          <!-- Overlay Victoria -->
          <div class="zmb-overlay" id="zmb-win-overlay" hidden>
            <div class="zmb-overlay__card zmb-overlay__card--win">
              <div class="zmb-overlay__tag">¡MISIÓN CUMPLIDA!</div>
              <h3 class="zmb-overlay__title">🏆 ¡SORPRESA DESBLOQUEADA!</h3>
              <p class="zmb-overlay__desc" id="zmb-win-stats">
                ¡Brutal amorchitooo! Has arrasado con las ${targetRound} oleadas y la ronda bonus 💗
              </p>
              <div class="zmb-win-gallery" id="zmb-win-gallery" hidden></div>
              <div class="zmb-overlay__actions">
                <button type="button" class="zmb-play-btn zmb-play-btn--gold" id="zmb-claim-btn">
                  🎁 ABRIR MI SORPRESA DEL DÍA 10
                </button>
                ${
                  isPreview
                    ? '<button type="button" class="zmb-play-btn zmb-play-btn--bonus" id="zmb-replay-bonus-btn">🔄 REPETIR BONUS</button>'
                    : ''
                }
              </div>
            </div>
          </div>
        </div>

        <!-- Controles táctiles para móvil (y activables en PC) -->
        <div class="zmb-touch-bar" id="zmb-touch-bar">
          <div class="zmb-joy-zone" id="zmb-joy-zone" aria-label="Joystick de movimiento">
            <div class="zmb-joy-base">
              <div class="zmb-joy-knob" id="zmb-joy-knob"></div>
            </div>
            <span class="zmb-touch-label">MOVER</span>
          </div>

          <div class="zmb-touch-mid">
            <button type="button" class="zmb-act-btn zmb-act-btn--use" id="zmb-btn-use" disabled>
              USAR (E)
            </button>
            <div class="zmb-touch-mid-row">
              <button type="button" class="zmb-act-btn" id="zmb-btn-reload">🔄 R</button>
              <button type="button" class="zmb-act-btn" id="zmb-btn-dash">⚡ DASH</button>
            </div>
          </div>

          <div class="zmb-fire-zone" id="zmb-fire-zone" aria-label="Disparar y apuntar">
            <div class="zmb-fire-pad" id="zmb-fire-pad">
              <span>🔥</span>
              <small>DISPARAR</small>
            </div>
          </div>
        </div>
      </div>
    `;

    const rootEl = container.querySelector('.zmb-root');
    const badgeEl = container.querySelector('#zmb-badge');
    const goalEl = container.querySelector('#zmb-goal');
    const canvas = container.querySelector('#zmb-canvas');
    const ctx = canvas.getContext('2d');
    const startOverlay = container.querySelector('#zmb-start-overlay');
    const gameOverOverlay = container.querySelector('#zmb-gameover-overlay');
    const gameOverStats = container.querySelector('#zmb-gameover-stats');
    const bonusIntroOverlay = container.querySelector('#zmb-bonus-intro-overlay');
    const bonusIntroDesc = container.querySelector('#zmb-bonus-intro-desc');
    const bonusStartBtn = container.querySelector('#zmb-bonus-start-btn');
    const winOverlay = container.querySelector('#zmb-win-overlay');
    const winStats = container.querySelector('#zmb-win-stats');
    const winGallery = container.querySelector('#zmb-win-gallery');
    const startBtn = container.querySelector('#zmb-start-btn');
    const retryBtn = container.querySelector('#zmb-retry-btn');
    const claimBtn = container.querySelector('#zmb-claim-btn');
    const muteBtn = container.querySelector('#zmb-mute-btn');
    const toggleTouchBtn = container.querySelector('#zmb-toggle-touch');
    const skipBonusBtn = container.querySelector('#zmb-skip-bonus-btn');
    const previewBonusBtn = container.querySelector('#zmb-preview-bonus-btn');
    const replayBonusBtn = container.querySelector('#zmb-replay-bonus-btn');

    const photoToast = container.querySelector('#zmb-photo-toast');
    const photoToastImg = container.querySelector('#zmb-photo-toast-img');
    const photoToastCaption = container.querySelector('#zmb-photo-toast-caption');
    const photoToastBadge = container.querySelector('#zmb-photo-toast-badge');

    const joyZone = container.querySelector('#zmb-joy-zone');
    const joyKnob = container.querySelector('#zmb-joy-knob');
    const fireZone = container.querySelector('#zmb-fire-zone');
    const firePad = container.querySelector('#zmb-fire-pad');
    const firePadIcon = firePad.querySelector('span');
    const firePadLabel = firePad.querySelector('small');
    const btnReload = container.querySelector('#zmb-btn-reload');
    const btnDash = container.querySelector('#zmb-btn-dash');
    const btnUse = container.querySelector('#zmb-btn-use');

    const sfx = createSoundEngine();

    toggleTouchBtn.addEventListener('click', () => {
      rootEl.classList.toggle('zmb-root--touch');
    });

    muteBtn.addEventListener('click', () => {
      const m = sfx.toggleMute();
      muteBtn.textContent = m ? '🔇' : '🔊';
    });

    // Game state
    let state = 'menu'; // menu | playing | bonus_intro | bonus | gameover | won
    let rafId = null;
    let lastTime = 0;

    let player = null;
    let zombies = [];
    let bullets = [];
    let particles = [];
    let powerups = [];
    let popups = [];

    let round = 1;
    let zombiesToSpawn = 0;
    let spawnTimer = 0;
    let roundDelayTimer = 0;
    let kills = 0;
    let points = 500;
    let bannerText = '';
    let bannerTimer = 0;
    let subBannerText = '';
    let subBannerTimer = 0;
    let nukeFlash = 0;
    let instaKillTimer = 0;
    let doublePointsTimer = 0;
    let screenShake = 0;

    // Bonus round state (hearts & couple photos collection)
    const BONUS_DURATION = 26;
    let bonusTimeLeft = BONUS_DURATION;
    let bonusElapsed = 0;
    let bonusHearts = [];
    let bonusPhotoPickups = [];
    let bonusPhotoQueue = [];
    let collectedPhotos = [];
    let bonusHeartsCollected = 0;
    let bonusHeartSpawnTimer = 0;
    let bonusPhotoSpawnTimer = 0;
    let bonusCombo = 0;
    let bonusComboTimer = 0;
    let bonusRush = false;
    let bonusSparkles = [];
    let bonusTrailTimer = 0;
    let skippedViaPreview = false;
    let photoToastTimer = null;

    function hidePhotoToast() {
      if (photoToastTimer) {
        clearTimeout(photoToastTimer);
        photoToastTimer = null;
      }
      photoToast.hidden = true;
      photoToast.classList.remove('zmb-photo-toast--visible');
    }

    function showPhotoToast(asset, count, total) {
      if (photoToastTimer) {
        clearTimeout(photoToastTimer);
        photoToastTimer = null;
      }
      photoToastImg.src = asset.src;
      photoToastImg.alt = asset.caption;
      photoToastCaption.textContent = asset.caption;
      photoToastBadge.textContent = `📸 Foto ${count} de ${total} · +500 pts`;
      photoToast.hidden = false;
      // Trigger reflow so animation replays cleanly
      photoToast.classList.remove('zmb-photo-toast--visible');
      void photoToast.offsetWidth;
      photoToast.classList.add('zmb-photo-toast--visible');
      photoToastTimer = setTimeout(() => {
        photoToast.classList.remove('zmb-photo-toast--visible');
        photoToastTimer = setTimeout(() => {
          photoToast.hidden = true;
          photoToastTimer = null;
        }, 260);
      }, 2500);
    }

    function setBonusChrome(active) {
      rootEl.classList.toggle('zmb-root--bonus', active);
      if (active) {
        badgeEl.textContent = '✨ RONDA BONUS · RECUERDOS';
        goalEl.textContent = 'Objetivo: Recoge corazones 💗 y nuestras fotos 📸';
        firePadIcon.textContent = '⚡';
        firePadLabel.textContent = 'IMPULSO';
      } else {
        badgeEl.textContent = 'BLACK OPS III · ZOMBIS';
        goalEl.textContent = `Objetivo: Superar ${targetRound} rondas`;
        firePadIcon.textContent = '🔥';
        firePadLabel.textContent = 'DISPARAR';
      }
    }

    function createStarterPlayer() {
      const starter = WEAPONS[0];
      return {
        x: W / 2,
        y: H / 2 + 40,
        r: 17,
        angle: -Math.PI / 2,
        speed: 225,
        hp: 3,
        maxHp: 3,
        regenTimer: 0,
        invulnTimer: 0,
        dashTimer: 0,
        dashCooldown: 0,
        dashVx: 0,
        dashVy: 0,
        weapon: starter,
        mag: starter.magSize,
        reserve: starter.reserveMax,
        fireCooldown: 0,
        reloading: false,
        reloadTimer: 0,
        muzzleFlash: 0,
        hasJug: false,
        hasSpeed: false,
      };
    }

    // Input state
    const keys = {};
    const mouse = { x: W / 2, y: H / 2, down: false, active: false };
    const touchMove = { active: false, id: null, dx: 0, dy: 0, cx: 0, cy: 0 };
    const touchFire = { active: false, id: null, dx: 0, dy: 0, cx: 0, cy: 0, manualAim: false };

    function resetGame() {
      hidePhotoToast();
      setBonusChrome(false);
      player = createStarterPlayer();
      zombies = [];
      bullets = [];
      particles = [];
      powerups = [];
      popups = [];

      round = 1;
      kills = 0;
      points = 600;
      skippedViaPreview = false;
      instaKillTimer = 0;
      doublePointsTimer = 0;
      nukeFlash = 0;
      screenShake = 0;
      startRound(1);

      state = 'playing';
      startOverlay.hidden = true;
      gameOverOverlay.hidden = true;
      bonusIntroOverlay.hidden = true;
      winOverlay.hidden = true;
    }

    function initBonusSparkles() {
      bonusSparkles = Array.from({ length: 40 }, () => ({
        x: 36 + Math.random() * (W - 72),
        y: 36 + Math.random() * (H - 72),
        vy: -14 - Math.random() * 24,
        vx: (Math.random() - 0.5) * 12,
        size: 1.5 + Math.random() * 3,
        phase: Math.random() * Math.PI * 2,
        color: Math.random() < 0.55 ? '#ff9ebb' : '#ffd86b',
      }));
    }

    function findBonusSpawnPos(minDistFromPlayer, avoidList, minDistAvoid) {
      const marginX = 76;
      const marginY = 86;
      for (let attempt = 0; attempt < 24; attempt++) {
        const x = marginX + Math.random() * (W - marginX * 2);
        const y = marginY + Math.random() * (H - marginY * 2);
        if (player && Math.hypot(x - player.x, y - player.y) < (minDistFromPlayer || 110)) {
          continue;
        }
        let tooClose = false;
        if (avoidList) {
          for (const other of avoidList) {
            if (Math.hypot(x - other.x, y - other.y) < (minDistAvoid || 80)) {
              tooClose = true;
              break;
            }
          }
        }
        if (!tooClose) return { x, y };
      }
      return {
        x: marginX + Math.random() * (W - marginX * 2),
        y: marginY + Math.random() * (H - marginY * 2),
      };
    }

    function spawnBonusHeart(x, y, forceKind) {
      let kind = forceKind;
      if (!kind) {
        const r = Math.random();
        kind = r < 0.16 ? 'gold' : r < 0.42 ? 'bright' : 'pink';
      }
      const pos = x !== undefined && y !== undefined ? { x, y } : findBonusSpawnPos(95, bonusHearts, 42);
      bonusHearts.push({
        x: pos.x,
        y: pos.y,
        kind,
        value: kind === 'gold' ? 300 : kind === 'bright' ? 150 : 100,
        size: kind === 'gold' ? 24 : kind === 'bright' ? 21 : 19,
        color: kind === 'gold' ? '#ffd86b' : kind === 'bright' ? '#ff85c0' : '#ff4d7d',
        glow: kind === 'gold' ? '#ffe58f' : '#ff6b9d',
        bob: Math.random() * Math.PI * 2,
        spawnScale: 0.05,
        life: 16,
      });
    }

    function spawnNextBonusPhoto() {
      if (bonusPhotoQueue.length === 0) return;
      const asset = bonusPhotoQueue.shift();
      const pos = findBonusSpawnPos(140, bonusPhotoPickups, 150);
      bonusPhotoPickups.push({
        asset,
        x: pos.x,
        y: pos.y,
        bob: Math.random() * Math.PI * 2,
        tilt: (Math.random() - 0.5) * 0.22,
        spawnScale: 0.05,
      });
      spawnParticles(pos.x, pos.y, '#ffd86b', 10, 95);
    }

    function enterBonusIntro(fromPreview) {
      hidePhotoToast();
      setBonusChrome(true);
      skippedViaPreview = Boolean(fromPreview);
      if (!player) {
        player = createStarterPlayer();
      }
      zombies = [];
      bullets = [];
      powerups = [];
      particles = [];
      popups = [];
      initBonusSparkles();

      state = 'bonus_intro';
      startOverlay.hidden = true;
      gameOverOverlay.hidden = true;
      winOverlay.hidden = true;

      const totalPhotos = bonusPhotoAssets.length;
      bonusIntroDesc.innerHTML = fromPreview
        ? `Modo prueba activo: muévete por la arena para recoger <strong>corazones 💗</strong> y nuestras <strong>${totalPhotos} fotos 📸</strong> antes de que acabe el tiempo.`
        : `¡Brutal amorchitooo! Has arrasado con las ${targetRound} oleadas (${kills} bajas). Ahora el búnker se llena de amor: recoge todos los <strong>corazones 💗</strong> y nuestras <strong>${totalPhotos} fotos 📸</strong> antes de que acabe el tiempo.`;
      bonusIntroOverlay.hidden = false;
      sfx.bonusStart();
    }

    function startBonusRound() {
      hidePhotoToast();
      setBonusChrome(true);
      if (!player) {
        player = createStarterPlayer();
      }
      player.x = W / 2;
      player.y = H / 2;
      player.hp = player.maxHp;
      player.dashTimer = 0;
      player.dashCooldown = 0;
      player.reloading = false;

      zombies = [];
      bullets = [];
      powerups = [];
      particles = [];
      popups = [];

      bonusTimeLeft = BONUS_DURATION;
      bonusElapsed = 0;
      bonusHearts = [];
      bonusPhotoPickups = [];
      bonusPhotoQueue = [...bonusPhotoAssets];
      collectedPhotos = [];
      bonusHeartsCollected = 0;
      bonusHeartSpawnTimer = 0.25;
      bonusPhotoSpawnTimer = 0;
      bonusCombo = 0;
      bonusComboTimer = 0;
      bonusRush = false;
      bonusTrailTimer = 0;
      initBonusSparkles();

      // Initial ring of hearts around the player
      const ringCount = 10;
      for (let i = 0; i < ringCount; i++) {
        const a = (i / ringCount) * Math.PI * 2;
        const rx = W / 2 + Math.cos(a) * 195;
        const ry = H / 2 + Math.sin(a) * 145;
        spawnBonusHeart(rx, ry, i % 3 === 0 ? 'gold' : 'pink');
      }

      // Spawn first 2 photo polaroids immediately
      spawnNextBonusPhoto();
      spawnNextBonusPhoto();

      bannerText = '💗 ¡RONDA BONUS! 💗';
      bannerTimer = 2.0;
      showSubBanner('¡Recoge todos los corazones y nuestras fotos! 📸✨');
      sfx.bonusStart();

      state = 'bonus';
      startOverlay.hidden = true;
      gameOverOverlay.hidden = true;
      bonusIntroOverlay.hidden = true;
      winOverlay.hidden = true;
    }

    function finishBonusRound() {
      hidePhotoToast();
      state = 'won';
      sfx.win();

      const totalPhotos = bonusPhotoAssets.length;
      const zombiePart = skippedViaPreview
        ? '¡Ronda bonus completada!'
        : `¡Brutal amorchitooo! Superaste las ${targetRound} rondas (${kills} zombis) y la ronda bonus.`;
      winStats.textContent = `${zombiePart} Recogiste ${bonusHeartsCollected} corazones 💗, ${collectedPhotos.length}/${totalPhotos} fotos nuestras 📸 y ${points} pts.`;

      winGallery.innerHTML = '';
      if (collectedPhotos.length > 0) {
        collectedPhotos.forEach((asset) => {
          const item = document.createElement('figure');
          item.className = 'zmb-win-polaroid';
          const img = document.createElement('img');
          img.src = asset.src;
          img.alt = asset.caption;
          const cap = document.createElement('figcaption');
          cap.textContent = asset.caption;
          item.appendChild(img);
          item.appendChild(cap);
          winGallery.appendChild(item);
        });
        winGallery.hidden = false;
      } else {
        winGallery.hidden = true;
      }

      winOverlay.hidden = false;
    }

    function startRound(r) {
      round = r;
      if (round > targetRound) {
        enterBonusIntro(false);
        return;
      }
      zombiesToSpawn = 4 + r * 4; // R1: 8, R2: 12, R3: 16, R4: 20, R5: 24
      spawnTimer = 0.55;
      roundDelayTimer = 0;
      bannerText = r === targetRound ? `RONDA ${ROMAN[r] || r} · ¡FINAL!` : `RONDA ${ROMAN[r] || r}`;
      bannerTimer = 2.4;
      if (r === targetRound) {
        showSubBanner('🔥 ¡Última oleada! Aguanta amorchitooo 💗');
      }
      sfx.round();
    }

    function addPoints(amount, x, y) {
      const gained = doublePointsTimer > 0 ? amount * 2 : amount;
      points += gained;
      if (x !== undefined && y !== undefined) {
        popups.push({
          text: `+${gained}`,
          x,
          y,
          vy: -36,
          life: 0.75,
          color: doublePointsTimer > 0 ? '#7dffb3' : '#ffd86b',
        });
      }
    }

    function showSubBanner(text) {
      subBannerText = text;
      subBannerTimer = 2.2;
    }

    function spawnParticles(x, y, color, count, speed) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = (0.3 + Math.random() * 0.7) * (speed || 120);
        particles.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          r: 2 + Math.random() * 3,
          color,
          life: 0.25 + Math.random() * 0.35,
          maxLife: 0.6,
        });
      }
    }

    function spawnZombie() {
      const sp = SPAWN_POINTS[Math.floor(Math.random() * SPAWN_POINTS.length)];
      const heavyChance = round >= 3 ? Math.min(0.24, 0.08 + (round - 3) * 0.07) : 0;
      const runnerChance = round >= 2 ? Math.min(0.5, 0.22 + (round - 2) * 0.09) : 0.1;
      const isHeavy = Math.random() < heavyChance;
      const isRunner = !isHeavy && Math.random() < runnerChance;
      const baseHp = 52 + round * 22;
      const baseSpeed = 76 + round * 12;

      zombies.push({
        x: sp.x + (Math.random() - 0.5) * 20,
        y: sp.y + (Math.random() - 0.5) * 20,
        r: isHeavy ? 22 : 16,
        hp: isHeavy ? baseHp * 2.1 : isRunner ? baseHp * 0.75 : baseHp,
        maxHp: isHeavy ? baseHp * 2.1 : isRunner ? baseHp * 0.75 : baseHp,
        speed: isHeavy ? baseSpeed * 0.78 : isRunner ? baseSpeed * 1.28 : baseSpeed,
        isHeavy,
        isRunner,
        hitFlash: 0,
        attackCooldown: 0,
        wobble: Math.random() * Math.PI * 2,
      });
    }

    function resolveCircleRect(ent, rect) {
      const closestX = Math.max(rect.x, Math.min(ent.x, rect.x + rect.w));
      const closestY = Math.max(rect.y, Math.min(ent.y, rect.y + rect.h));
      const dx = ent.x - closestX;
      const dy = ent.y - closestY;
      const distSq = dx * dx + dy * dy;
      if (distSq < ent.r * ent.r) {
        const dist = Math.sqrt(distSq) || 0.001;
        const overlap = ent.r - dist;
        ent.x += (dx / dist) * overlap;
        ent.y += (dy / dist) * overlap;
      }
    }

    function keepInsideArena(ent, margin) {
      const m = margin || 28;
      ent.x = Math.max(m + ent.r, Math.min(W - m - ent.r, ent.x));
      ent.y = Math.max(m + ent.r, Math.min(H - m - ent.r, ent.y));
      for (const p of PILLARS) {
        resolveCircleRect(ent, p);
      }
    }

    function getNearestStation() {
      if (!player) return null;
      let best = null;
      let bestDist = 78;
      for (const st of STATIONS) {
        const d = Math.hypot(player.x - st.x, player.y - st.y);
        if (d < bestDist) {
          bestDist = d;
          best = st;
        }
      }
      return best;
    }

    function interactWithStation() {
      if (state !== 'playing') return;
      const st = getNearestStation();
      if (!st) return;

      if (st.id === 'jug' && player.hasJug) {
        showSubBanner('Ya tienes Jugger-Nog ❤️');
        return;
      }
      if (st.id === 'speed' && player.hasSpeed) {
        showSubBanner('Ya tienes Speed Cola ⚡');
        return;
      }
      if (points < st.cost) {
        showSubBanner(`Necesitas ${st.cost} pts (tienes ${points})`);
        return;
      }

      points -= st.cost;
      sfx.buy();

      if (st.id === 'jug') {
        player.hasJug = true;
        player.maxHp = 5;
        player.hp = 5;
        showSubBanner('❤️ ¡JUGGER-NOG! Ahora aguantas 5 golpes');
      } else if (st.id === 'speed') {
        player.hasSpeed = true;
        showSubBanner('⚡ ¡SPEED COLA! Recarga y disparo mejorados');
      } else if (st.id === 'ammo') {
        player.mag = player.weapon.magSize;
        player.reserve = player.weapon.reserveMax;
        player.reloading = false;
        showSubBanner('🔫 ¡MUNICIÓN AL MÁXIMO!');
      } else if (st.id === 'box') {
        const pool = WEAPONS.filter((w) => w.id !== 'mr6' && w.id !== player.weapon.id);
        const chosen = pool[Math.floor(Math.random() * pool.length)] || WEAPONS[1];
        player.weapon = chosen;
        player.mag = chosen.magSize;
        player.reserve = chosen.reserveMax;
        player.reloading = false;
        showSubBanner(
          chosen.id === 'raygun'
            ? '🟢 ¡TE HA TOCADO LA RAY GUN!'
            : `🎁 ¡CAJA MISTERIOSA: ${chosen.name}!`
        );
      }
    }

    function startReload() {
      if (state !== 'playing' || !player) return;
      if (player.reloading) return;
      if (player.mag >= player.weapon.magSize || player.reserve <= 0) return;
      player.reloading = true;
      player.reloadTimer = (player.weapon.reloadTime / 1000) * (player.hasSpeed ? 0.52 : 1);
      sfx.reload();
    }

    function triggerDash() {
      if ((state !== 'playing' && state !== 'bonus') || !player) return;
      if (player.dashCooldown > 0) return;
      let dx = 0;
      let dy = 0;
      if (keys['KeyW'] || keys['ArrowUp']) dy -= 1;
      if (keys['KeyS'] || keys['ArrowDown']) dy += 1;
      if (keys['KeyA'] || keys['ArrowLeft']) dx -= 1;
      if (keys['KeyD'] || keys['ArrowRight']) dx += 1;
      if (touchMove.active) {
        dx += touchMove.dx;
        dy += touchMove.dy;
      }
      const len = Math.hypot(dx, dy);
      if (len > 0.05) {
        dx /= len;
        dy /= len;
      } else {
        dx = Math.cos(player.angle);
        dy = Math.sin(player.angle);
      }
      const isBonus = state === 'bonus';
      const dashSpeed = isBonus ? 640 : 560;
      player.dashVx = dx * dashSpeed;
      player.dashVy = dy * dashSpeed;
      player.dashTimer = isBonus ? 0.18 : 0.16;
      player.dashCooldown = isBonus ? 0.95 : 1.65;
      spawnParticles(player.x, player.y, isBonus ? '#ff85c0' : '#9be7ff', isBonus ? 12 : 8, 110);
    }

    function fireWeapon() {
      if (!player || player.reloading || player.fireCooldown > 0) return;
      if (player.mag <= 0) {
        startReload();
        return;
      }
      const w = player.weapon;
      player.mag -= 1;
      player.fireCooldown = (w.fireRate / 1000) * (player.hasSpeed ? 0.85 : 1);
      player.muzzleFlash = 0.07;
      screenShake = Math.max(screenShake, w.id === 'haymaker' || w.id === 'raygun' ? 4 : 1.8);
      sfx.shoot(w.id);

      const muzzleDist = player.r + 12;
      const sx = player.x + Math.cos(player.angle) * muzzleDist;
      const sy = player.y + Math.sin(player.angle) * muzzleDist;

      for (let i = 0; i < w.pellets; i++) {
        const a = player.angle + (Math.random() - 0.5) * w.spread;
        bullets.push({
          x: sx,
          y: sy,
          vx: Math.cos(a) * w.bulletSpeed,
          vy: Math.sin(a) * w.bulletSpeed,
          damage: w.damage,
          color: w.color,
          r: w.id === 'raygun' ? 6 : 3.5,
          pierce: w.pierce,
          splash: w.splash,
          hitIds: new Set(),
          life: 1.1,
        });
      }

      if (player.mag === 0 && player.reserve > 0) {
        startReload();
      }
    }

    function maybeDropPowerup(x, y) {
      if (Math.random() > 0.17) return;
      const types = ['ammo', 'insta', 'double', 'nuke'];
      const weights = [0.35, 0.25, 0.25, 0.15];
      let r = Math.random();
      let chosen = types[0];
      for (let i = 0; i < types.length; i++) {
        r -= weights[i];
        if (r <= 0) {
          chosen = types[i];
          break;
        }
      }
      powerups.push({
        x,
        y,
        type: chosen,
        life: 11,
        bob: Math.random() * Math.PI * 2,
      });
    }

    function collectPowerup(p) {
      sfx.powerup();
      spawnParticles(p.x, p.y, '#5cff8d', 16, 150);
      if (p.type === 'ammo') {
        player.mag = player.weapon.magSize;
        player.reserve = player.weapon.reserveMax;
        player.reloading = false;
        showSubBanner('🟢 ¡MAX AMMO!');
      } else if (p.type === 'insta') {
        instaKillTimer = 10;
        showSubBanner('💀 ¡INSTA-KILL! (10s)');
      } else if (p.type === 'double') {
        doublePointsTimer = 12;
        showSubBanner('✨ ¡DOBLE PUNTOS! (12s)');
      } else if (p.type === 'nuke') {
        nukeFlash = 0.7;
        screenShake = 10;
        for (const z of zombies) {
          spawnParticles(z.x, z.y, '#ff5555', 10, 140);
          kills += 1;
        }
        zombies = [];
        addPoints(400, player.x, player.y - 24);
        showSubBanner('☢️ ¡KABOOM! (+400 pts)');
      }
    }

    function killZombie(z, idx) {
      zombies.splice(idx, 1);
      kills += 1;
      addPoints(z.isHeavy ? 120 : 60, z.x, z.y - 10);
      spawnParticles(z.x, z.y, z.isHeavy ? '#ff5252' : '#8bc34a', 12, 130);
      maybeDropPowerup(z.x, z.y);
    }

    function updateBonus(dt) {
      bonusElapsed += dt;
      if (bannerTimer > 0) bannerTimer -= dt;
      if (subBannerTimer > 0) subBannerTimer -= dt;
      if (screenShake > 0) screenShake = Math.max(0, screenShake - dt * 22);
      if (bonusComboTimer > 0) {
        bonusComboTimer -= dt;
        if (bonusComboTimer <= 0) bonusCombo = 0;
      }

      // Ambient sparkles drift
      for (const sp of bonusSparkles) {
        sp.y += sp.vy * dt;
        sp.x += sp.vx * dt;
        sp.phase += dt * 3;
        if (sp.y < 24) {
          sp.y = H - 28;
          sp.x = 36 + Math.random() * (W - 72);
        }
        if (sp.x < 28) sp.x = W - 28;
        if (sp.x > W - 28) sp.x = 28;
      }

      if (state !== 'bonus') return;

      // Countdown timer
      bonusTimeLeft = Math.max(0, bonusTimeLeft - dt);
      if (!bonusRush && bonusTimeLeft <= 5.2) {
        bonusRush = true;
        showSubBanner('✨ ¡ÚLTIMOS 5 SEGUNDOS! ¡LLUVIA DE CORAZONES! 💗');
      }
      if (bonusTimeLeft <= 0) {
        finishBonusRound();
        return;
      }

      // Player timers & movement (faster & obstacle-free in bonus round)
      if (player.dashCooldown > 0) player.dashCooldown = Math.max(0, player.dashCooldown - dt);

      let moved = false;
      if (player.dashTimer > 0) {
        player.dashTimer -= dt;
        player.x += player.dashVx * dt;
        player.y += player.dashVy * dt;
        moved = true;
      } else {
        let mx = 0;
        let my = 0;
        if (keys['KeyW'] || keys['ArrowUp']) my -= 1;
        if (keys['KeyS'] || keys['ArrowDown']) my += 1;
        if (keys['KeyA'] || keys['ArrowLeft']) mx -= 1;
        if (keys['KeyD'] || keys['ArrowRight']) mx += 1;
        if (touchMove.active) {
          mx += touchMove.dx;
          my += touchMove.dy;
        }
        const len = Math.hypot(mx, my);
        if (len > 0.01) {
          const scale = len > 1 ? 1 / len : 1;
          const bonusSpeed = 280;
          player.x += mx * scale * bonusSpeed * dt;
          player.y += my * scale * bonusSpeed * dt;
          player.angle = Math.atan2(my, mx);
          moved = true;
        }
      }

      // Keep inside open bonus arena (no pillars)
      const margin = 30;
      player.x = Math.max(margin + player.r, Math.min(W - margin - player.r, player.x));
      player.y = Math.max(margin + player.r, Math.min(H - margin - player.r, player.y));

      // Subtle sparkle trail while moving
      bonusTrailTimer -= dt;
      if (moved && bonusTrailTimer <= 0) {
        bonusTrailTimer = player.dashTimer > 0 ? 0.02 : 0.065;
        particles.push({
          x: player.x + (Math.random() - 0.5) * 10,
          y: player.y + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 24,
          vy: (Math.random() - 0.5) * 24,
          r: player.dashTimer > 0 ? 3.5 : 2.3,
          color: Math.random() < 0.5 ? '#ff85c0' : '#ffd86b',
          life: 0.36,
          maxLife: 0.36,
        });
      }

      // Spawn hearts continuously (faster during final heart rush)
      bonusHeartSpawnTimer -= dt;
      const maxHearts = bonusRush ? 26 : 15;
      const heartInterval = bonusRush ? 0.18 : 0.48;
      if (bonusHeartSpawnTimer <= 0 && bonusHearts.length < maxHearts) {
        spawnBonusHeart(undefined, undefined, bonusRush && Math.random() < 0.35 ? 'gold' : undefined);
        bonusHeartSpawnTimer = heartInterval;
      }

      // Keep up to 2 photo polaroids on arena while queue has remaining photos
      if (bonusPhotoPickups.length < 2 && bonusPhotoQueue.length > 0) {
        bonusPhotoSpawnTimer -= dt;
        if (bonusPhotoSpawnTimer <= 0) {
          spawnNextBonusPhoto();
          bonusPhotoSpawnTimer = 0.35;
        }
      }

      // Update & collect hearts (with juicy magnetic pull!)
      const magnetRadius = player.dashTimer > 0 ? 145 : 95;
      for (let i = bonusHearts.length - 1; i >= 0; i--) {
        const h = bonusHearts[i];
        h.bob += dt * 4.5;
        h.life -= dt;
        if (h.spawnScale < 1) {
          h.spawnScale = Math.min(1, h.spawnScale + dt * 4.5);
        }

        const dx = player.x - h.x;
        const dy = player.y - h.y;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < magnetRadius) {
          const pull = (1 - dist / magnetRadius) * 420 + 140;
          h.x += (dx / dist) * pull * dt;
          h.y += (dy / dist) * pull * dt;
        }

        if (dist < player.r + 18) {
          bonusHearts.splice(i, 1);
          bonusHeartsCollected += 1;
          bonusCombo = Math.min(7, bonusCombo + 1);
          bonusComboTimer = 1.6;
          points += h.value;
          sfx.heart(bonusCombo - 1);
          spawnParticles(h.x, h.y, h.color, h.kind === 'gold' ? 14 : 9, 130);
          popups.push({
            text: `+${h.value} 💗`,
            x: h.x,
            y: h.y - 8,
            vy: -44,
            life: 0.78,
            color: h.kind === 'gold' ? '#ffe58f' : '#ff9ebb',
          });
          continue;
        }

        if (h.life <= 0) {
          bonusHearts.splice(i, 1);
        }
      }

      // Update & collect photo polaroids
      for (let i = bonusPhotoPickups.length - 1; i >= 0; i--) {
        const pp = bonusPhotoPickups[i];
        pp.bob += dt * 3.2;
        if (pp.spawnScale < 1) {
          pp.spawnScale = Math.min(1, pp.spawnScale + dt * 3.8);
        }

        const dx = player.x - pp.x;
        const dy = player.y - pp.y;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < 105) {
          const pull = (1 - dist / 105) * 240 + 80;
          pp.x += (dx / dist) * pull * dt;
          pp.y += (dy / dist) * pull * dt;
        }

        if (dist < player.r + 32) {
          bonusPhotoPickups.splice(i, 1);
          collectedPhotos.push(pp.asset);
          points += 500;
          sfx.photo();
          screenShake = 3.5;
          spawnParticles(pp.x, pp.y, '#ffd86b', 18, 165);
          spawnParticles(pp.x, pp.y, '#ff85c0', 12, 130);
          popups.push({
            text: '+500 📸',
            x: pp.x,
            y: pp.y - 16,
            vy: -46,
            life: 0.95,
            color: '#ffd86b',
          });
          showPhotoToast(pp.asset, collectedPhotos.length, bonusPhotoAssets.length);
          bonusPhotoSpawnTimer = 0.25;

          // If all photos collected, celebrate with a 5s final golden heart rush!
          if (
            bonusPhotoAssets.length > 0 &&
            collectedPhotos.length >= bonusPhotoAssets.length
          ) {
            bonusRush = true;
            if (bonusTimeLeft > 5.5) {
              bonusTimeLeft = 5.5;
            }
            showSubBanner('💖 ¡TODAS LAS FOTOS RECOGIDAS! ¡LLUVIA FINAL DE CORAZONES! ✨');
            for (let k = 0; k < 10; k++) {
              spawnBonusHeart(undefined, undefined, k % 2 === 0 ? 'gold' : 'bright');
            }
          }
        }
      }

      // Update particles & popups
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vx *= 0.92;
        pt.vy *= 0.92;
        pt.life -= dt;
        if (pt.life <= 0) particles.splice(i, 1);
      }

      for (let i = popups.length - 1; i >= 0; i--) {
        const pop = popups[i];
        pop.y += pop.vy * dt;
        pop.life -= dt;
        if (pop.life <= 0) popups.splice(i, 1);
      }
    }

    function update(dt) {
      if (state === 'bonus' || state === 'bonus_intro') {
        updateBonus(dt);
        return;
      }
      if (state !== 'playing') return;

      if (bannerTimer > 0) bannerTimer -= dt;
      if (subBannerTimer > 0) subBannerTimer -= dt;
      if (nukeFlash > 0) nukeFlash = Math.max(0, nukeFlash - dt * 1.4);
      if (instaKillTimer > 0) instaKillTimer = Math.max(0, instaKillTimer - dt);
      if (doublePointsTimer > 0) doublePointsTimer = Math.max(0, doublePointsTimer - dt);
      if (screenShake > 0) screenShake = Math.max(0, screenShake - dt * 22);

      // Player timers
      if (player.fireCooldown > 0) player.fireCooldown -= dt;
      if (player.muzzleFlash > 0) player.muzzleFlash -= dt;
      if (player.invulnTimer > 0) player.invulnTimer -= dt;
      if (player.dashCooldown > 0) player.dashCooldown = Math.max(0, player.dashCooldown - dt);

      // Health regen (BO3 style)
      if (player.hp < player.maxHp) {
        player.regenTimer += dt;
        if (player.regenTimer >= 3.2) {
          player.hp = player.maxHp;
          player.regenTimer = 0;
        }
      }

      // Reload timer
      if (player.reloading) {
        player.reloadTimer -= dt;
        if (player.reloadTimer <= 0) {
          const needed = player.weapon.magSize - player.mag;
          const taken = Math.min(needed, player.reserve);
          player.mag += taken;
          player.reserve -= taken;
          player.reloading = false;
        }
      }

      // Movement
      if (player.dashTimer > 0) {
        player.dashTimer -= dt;
        player.x += player.dashVx * dt;
        player.y += player.dashVy * dt;
      } else {
        let mx = 0;
        let my = 0;
        if (keys['KeyW'] || keys['ArrowUp']) my -= 1;
        if (keys['KeyS'] || keys['ArrowDown']) my += 1;
        if (keys['KeyA'] || keys['ArrowLeft']) mx -= 1;
        if (keys['KeyD'] || keys['ArrowRight']) mx += 1;
        if (touchMove.active) {
          mx += touchMove.dx;
          my += touchMove.dy;
        }
        const len = Math.hypot(mx, my);
        if (len > 0.01) {
          const scale = len > 1 ? 1 / len : 1;
          player.x += mx * scale * player.speed * dt;
          player.y += my * scale * player.speed * dt;
        }
      }
      keepInsideArena(player, 26);

      // Aiming: touch manual aim > touch auto-aim > mouse aim > movement direction
      if (touchFire.active && touchFire.manualAim) {
        player.angle = Math.atan2(touchFire.dy, touchFire.dx);
      } else if (touchFire.active && zombies.length > 0) {
        let nearest = zombies[0];
        let bestD = Infinity;
        for (const z of zombies) {
          const d = Math.hypot(z.x - player.x, z.y - player.y);
          if (d < bestD) {
            bestD = d;
            nearest = z;
          }
        }
        player.angle = Math.atan2(nearest.y - player.y, nearest.x - player.x);
      } else if (mouse.active) {
        player.angle = Math.atan2(mouse.y - player.y, mouse.x - player.x);
      } else if (touchMove.active && Math.hypot(touchMove.dx, touchMove.dy) > 0.15) {
        player.angle = Math.atan2(touchMove.dy, touchMove.dx);
      }

      // Firing
      if (mouse.down || touchFire.active) {
        fireWeapon();
      }

      // Update contextual USE button for mobile
      const nearSt = getNearestStation();
      if (nearSt) {
        btnUse.disabled = false;
        btnUse.textContent = `${nearSt.shortLabel} (${nearSt.cost})`;
        btnUse.classList.add('zmb-act-btn--ready');
      } else {
        btnUse.disabled = true;
        btnUse.textContent = 'USAR (E)';
        btnUse.classList.remove('zmb-act-btn--ready');
      }

      // Spawning zombies
      if (zombiesToSpawn > 0) {
        spawnTimer -= dt;
        const maxAlive = Math.min(26, 8 + round * 3);
        if (spawnTimer <= 0 && zombies.length < maxAlive) {
          spawnZombie();
          zombiesToSpawn -= 1;
          spawnTimer = Math.max(0.28, 0.92 - round * 0.13);
        }
      } else if (zombies.length === 0) {
        roundDelayTimer += dt;
        if (roundDelayTimer >= 1.35) {
          startRound(round + 1);
          if (state !== 'playing') return;
        }
      }

      // Update bullets
      for (let i = bullets.length - 1; i >= 0; i--) {
        const b = bullets[i];
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.life -= dt;

        let removeBullet = b.life <= 0 || b.x < 18 || b.x > W - 18 || b.y < 18 || b.y > H - 18;
        if (!removeBullet) {
          for (const p of PILLARS) {
            if (b.x > p.x && b.x < p.x + p.w && b.y > p.y && b.y < p.y + p.h) {
              removeBullet = true;
              spawnParticles(b.x, b.y, b.color, 4, 70);
              break;
            }
          }
        }

        if (!removeBullet) {
          for (let j = zombies.length - 1; j >= 0; j--) {
            const z = zombies[j];
            if (b.hitIds.has(z)) continue;
            const d = Math.hypot(b.x - z.x, b.y - z.y);
            if (d < z.r + b.r) {
              b.hitIds.add(z);
              const dmg = instaKillTimer > 0 ? 9999 : b.damage;
              z.hp -= dmg;
              z.hitFlash = 0.1;
              sfx.hit();
              addPoints(10);
              spawnParticles(b.x, b.y, b.splash > 0 ? '#39ff7a' : '#d84315', 5, 90);

              if (b.splash > 0) {
                spawnParticles(b.x, b.y, '#39ff7a', 14, 150);
                for (let k = zombies.length - 1; k >= 0; k--) {
                  const oz = zombies[k];
                  if (oz === z) continue;
                  if (Math.hypot(oz.x - b.x, oz.y - b.y) <= b.splash) {
                    oz.hp -= instaKillTimer > 0 ? 9999 : b.damage * 0.65;
                    oz.hitFlash = 0.1;
                    if (oz.hp <= 0) {
                      killZombie(oz, k);
                      if (k < j) j -= 1;
                    }
                  }
                }
              }

              if (z.hp <= 0) {
                killZombie(z, j);
              }

              if (b.pierce > 0) {
                b.pierce -= 1;
              } else {
                removeBullet = true;
                break;
              }
            }
          }
        }

        if (removeBullet) bullets.splice(i, 1);
      }

      // Update zombies
      for (let i = 0; i < zombies.length; i++) {
        const z = zombies[i];
        if (z.hitFlash > 0) z.hitFlash -= dt;
        if (z.attackCooldown > 0) z.attackCooldown -= dt;
        z.wobble += dt * 7;

        const dx = player.x - z.x;
        const dy = player.y - z.y;
        const dist = Math.hypot(dx, dy) || 1;
        z.angle = Math.atan2(dy, dx);

        let vx = (dx / dist) * z.speed;
        let vy = (dy / dist) * z.speed;

        // Soft separation from other zombies
        for (let j = 0; j < zombies.length; j++) {
          if (i === j) continue;
          const oz = zombies[j];
          const sx = z.x - oz.x;
          const sy = z.y - oz.y;
          const sd = Math.hypot(sx, sy);
          const minD = z.r + oz.r + 2;
          if (sd > 0 && sd < minD) {
            const push = ((minD - sd) / minD) * 110;
            vx += (sx / sd) * push;
            vy += (sy / sd) * push;
          }
        }

        z.x += vx * dt;
        z.y += vy * dt;
        keepInsideArena(z, 18);

        // Zombie hits player
        if (Math.hypot(player.x - z.x, player.y - z.y) < player.r + z.r + 3) {
          if (player.invulnTimer <= 0 && z.attackCooldown <= 0) {
            player.hp -= 1;
            player.regenTimer = 0;
            player.invulnTimer = 0.85;
            z.attackCooldown = 0.9;
            screenShake = 8;
            sfx.hurt();
            spawnParticles(player.x, player.y, '#ff3344', 12, 130);

            if (player.hp <= 0) {
              state = 'gameover';
              gameOverStats.textContent = `Sobreviviste hasta la Ronda ${round} · ${kills} zombis eliminados · ${points} pts`;
              gameOverOverlay.hidden = false;
              return;
            }
          }
        }
      }

      // Update powerups
      for (let i = powerups.length - 1; i >= 0; i--) {
        const p = powerups[i];
        p.life -= dt;
        p.bob += dt * 5;
        if (Math.hypot(player.x - p.x, player.y - p.y) < player.r + 20) {
          collectPowerup(p);
          powerups.splice(i, 1);
          continue;
        }
        if (p.life <= 0) powerups.splice(i, 1);
      }

      // Update particles & popups
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vx *= 0.92;
        pt.vy *= 0.92;
        pt.life -= dt;
        if (pt.life <= 0) particles.splice(i, 1);
      }

      for (let i = popups.length - 1; i >= 0; i--) {
        const pop = popups[i];
        pop.y += pop.vy * dt;
        pop.life -= dt;
        if (pop.life <= 0) popups.splice(i, 1);
      }
    }

    function drawBonus() {
      ctx.save();
      if (screenShake > 0.2) {
        ctx.translate((Math.random() - 0.5) * screenShake, (Math.random() - 0.5) * screenShake);
      }

      // Romantic velvet-plum background gradient
      const bg = ctx.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, W * 0.68);
      bg.addColorStop(0, '#361428');
      bg.addColorStop(0.55, '#220d1c');
      bg.addColorStop(1, '#140812');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Subtle rose-gold floor tiles
      ctx.strokeStyle = 'rgba(255, 190, 215, 0.05)';
      ctx.lineWidth = 1;
      for (let x = 28; x < W - 28; x += 48) {
        ctx.beginPath();
        ctx.moveTo(x, 28);
        ctx.lineTo(x, H - 28);
        ctx.stroke();
      }
      for (let y = 28; y < H - 28; y += 48) {
        ctx.beginPath();
        ctx.moveTo(28, y);
        ctx.lineTo(W - 28, y);
        ctx.stroke();
      }

      // Subtle decorative heart watermark in center
      ctx.save();
      ctx.translate(W / 2, H / 2);
      const centerPulse = 1 + Math.sin(bonusElapsed * 2.2) * 0.04;
      ctx.scale(centerPulse, centerPulse);
      ctx.fillStyle = 'rgba(255, 110, 158, 0.07)';
      drawHeartShape(ctx, 0, -90, 180);
      ctx.fill();
      ctx.restore();

      // Glowing rose-gold outer walls
      ctx.strokeStyle = '#4e1d36';
      ctx.lineWidth = 26;
      ctx.strokeRect(13, 13, W - 26, H - 26);
      ctx.save();
      ctx.shadowColor = '#ff85c0';
      ctx.shadowBlur = 14;
      ctx.strokeStyle = 'rgba(255, 200, 140, 0.6)';
      ctx.lineWidth = 2;
      ctx.strokeRect(27, 27, W - 54, H - 54);
      ctx.restore();

      // Ambient drifting sparkles
      for (const sp of bonusSparkles) {
        const alpha = 0.25 + (Math.sin(sp.phase) * 0.5 + 0.5) * 0.5;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = sp.color;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Collectible hearts
      for (const h of bonusHearts) {
        const bobY = Math.sin(h.bob) * 4;
        const pulse = (1 + Math.sin(h.bob * 1.4) * 0.1) * h.spawnScale;
        ctx.save();
        ctx.translate(h.x, h.y + bobY);
        ctx.scale(pulse, pulse);

        // Outer soft halo
        ctx.shadowColor = h.glow;
        ctx.shadowBlur = h.kind === 'gold' ? 20 : 14;
        ctx.fillStyle = h.color;
        drawHeartShape(ctx, 0, -h.size / 2, h.size);
        ctx.fill();

        // Highlight shine on heart
        ctx.shadowBlur = 0;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.beginPath();
        ctx.arc(-h.size * 0.18, -h.size * 0.14, h.size * 0.13, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Collectible Photo Polaroids
      for (const pp of bonusPhotoPickups) {
        const bobY = Math.sin(pp.bob) * 5;
        const rot = pp.tilt + Math.sin(pp.bob * 0.8) * 0.06;
        const sc = pp.spawnScale * (1 + Math.sin(pp.bob * 1.3) * 0.05);
        const cardW = 58;
        const cardH = 68;
        const imgPad = 5;
        const imgSize = cardW - imgPad * 2;

        ctx.save();
        ctx.translate(pp.x, pp.y + bobY);

        // Pulsing beacon ring behind Polaroid so it stands out
        const ringR = 42 + Math.sin(pp.bob * 1.8) * 5;
        ctx.strokeStyle = 'rgba(255, 216, 107, 0.55)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, ringR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.rotate(rot);
        ctx.scale(sc, sc);

        // White polaroid frame with warm glow
        ctx.shadowColor = '#ffd86b';
        ctx.shadowBlur = 22;
        ctx.fillStyle = '#fffdf7';
        ctx.fillRect(-cardW / 2, -cardH / 2, cardW, cardH);
        ctx.shadowBlur = 0;

        ctx.strokeStyle = 'rgba(230, 184, 101, 0.85)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(-cardW / 2, -cardH / 2, cardW, cardH);

        // Photo content inside Polaroid
        const imgX = -cardW / 2 + imgPad;
        const imgY = -cardH / 2 + imgPad;
        ctx.fillStyle = '#3a1a2a';
        ctx.fillRect(imgX, imgY, imgSize, imgSize);

        if (pp.asset.img && pp.asset.img.complete && pp.asset.img.naturalWidth > 0) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(imgX, imgY, imgSize, imgSize);
          ctx.clip();
          drawImageCover(ctx, pp.asset.img, imgX, imgY, imgSize, imgSize);
          ctx.restore();
        } else {
          ctx.fillStyle = '#ffd86b';
          ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('📸', 0, imgY + imgSize / 2);
        }

        // Mini heart accent at bottom chin of Polaroid
        ctx.fillStyle = '#e04f7b';
        drawHeartShape(ctx, 0, cardH / 2 - 12, 8);
        ctx.fill();

        ctx.restore();
      }

      // Player (romantic collector mode: aura + heart emblem, no gun)
      if (player) {
        ctx.save();
        ctx.translate(player.x, player.y);

        // Soft magnet ring
        ctx.strokeStyle =
          player.dashTimer > 0 ? 'rgba(255, 216, 107, 0.55)' : 'rgba(255, 158, 187, 0.28)';
        ctx.lineWidth = player.dashTimer > 0 ? 2.5 : 1.5;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, player.dashTimer > 0 ? 44 : 34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Survivor circle in rose-gold glow
        ctx.shadowColor = '#ff85c0';
        ctx.shadowBlur = 16;
        ctx.fillStyle = '#c23b68';
        ctx.beginPath();
        ctx.arc(0, 0, player.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffd86b';
        ctx.lineWidth = 2.8;
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Cute white heart center
        ctx.fillStyle = '#fff5f8';
        drawHeartShape(ctx, 0, -7, 14);
        ctx.fill();

        ctx.restore();
      }

      // Particles
      for (const pt of particles) {
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Popups
      for (const pop of popups) {
        ctx.globalAlpha = Math.max(0, pop.life / 0.85);
        ctx.fillStyle = pop.color;
        ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(pop.text, pop.x, pop.y);
      }
      ctx.globalAlpha = 1;

      // === BONUS HUD ===
      if (state === 'bonus') {
        // Top-left: Hearts & Photos counters
        ctx.fillStyle = 'rgba(24, 10, 20, 0.82)';
        ctx.fillRect(32, 30, 232, 42);
        ctx.strokeStyle = 'rgba(255, 158, 187, 0.65)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(32, 30, 232, 42);

        ctx.fillStyle = '#ff9ebb';
        ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`💗 ${bonusHeartsCollected}`, 46, 56);

        ctx.fillStyle = '#ffd86b';
        ctx.fillText(`📸 ${collectedPhotos.length} / ${bonusPhotoAssets.length} fotos`, 122, 56);

        // Top-center: Countdown timer pill
        const secs = Math.ceil(bonusTimeLeft);
        const urgent = bonusTimeLeft <= 5.2;
        ctx.save();
        ctx.fillStyle = urgent ? 'rgba(180, 32, 76, 0.9)' : 'rgba(24, 10, 20, 0.84)';
        ctx.fillRect(W / 2 - 64, 28, 128, 44);
        ctx.strokeStyle = urgent ? '#ffd86b' : '#ff9ebb';
        ctx.lineWidth = urgent ? 2.2 : 1.5;
        ctx.strokeRect(W / 2 - 64, 28, 128, 44);
        ctx.fillStyle = urgent ? '#ffe58f' : '#ffffff';
        ctx.font = '800 22px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`⏱ ${secs}s`, W / 2, 58);
        ctx.restore();

        // Top-right: Points box
        ctx.fillStyle = 'rgba(24, 10, 20, 0.82)';
        ctx.fillRect(W - 172, 30, 140, 42);
        ctx.strokeStyle = '#ffd86b';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(W - 172, 30, 140, 42);
        ctx.fillStyle = '#ffd86b';
        ctx.font = '700 19px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(`${points} pts`, W - 44, 57);

        // Bottom-left: Bonus badge
        ctx.save();
        ctx.shadowColor = '#ff6b9d';
        ctx.shadowBlur = 16;
        ctx.fillStyle = '#ff9ebb';
        ctx.font = '700 34px "Cormorant Garamond", Georgia, serif';
        ctx.textAlign = 'left';
        ctx.fillText('BONUS 💗', 36, H - 36);
        ctx.restore();

        ctx.fillStyle = 'rgba(255, 240, 246, 0.78)';
        ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('WASD / Joystick: moverte · Espacio / ⚡: impulso', 36, H - 18);

        // Center banner
        if (bannerTimer > 0) {
          ctx.save();
          ctx.globalAlpha = Math.min(1, bannerTimer);
          ctx.shadowColor = '#ff5c8a';
          ctx.shadowBlur = 24;
          ctx.fillStyle = '#ffd86b';
          ctx.font = '700 54px "Cormorant Garamond", Georgia, serif';
          ctx.textAlign = 'center';
          ctx.fillText(bannerText, W / 2, H / 2 - 12);
          ctx.restore();
        }

        // Sub-banner
        if (subBannerTimer > 0) {
          ctx.save();
          ctx.globalAlpha = Math.min(1, subBannerTimer);
          ctx.fillStyle = '#ffe5f0';
          ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(subBannerText, W / 2, 108);
          ctx.restore();
        }
      }

      ctx.restore();
    }

    function draw() {
      if (state === 'bonus' || state === 'bonus_intro' || state === 'won') {
        drawBonus();
        return;
      }
      ctx.save();
      if (screenShake > 0.2) {
        ctx.translate((Math.random() - 0.5) * screenShake, (Math.random() - 0.5) * screenShake);
      }

      // Bunker floor background
      ctx.fillStyle = '#121819';
      ctx.fillRect(0, 0, W, H);

      // Subtle floor tiles
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
      ctx.lineWidth = 1;
      for (let x = 24; x < W - 24; x += 48) {
        ctx.beginPath();
        ctx.moveTo(x, 24);
        ctx.lineTo(x, H - 24);
        ctx.stroke();
      }
      for (let y = 24; y < H - 24; y += 48) {
        ctx.beginPath();
        ctx.moveTo(24, y);
        ctx.lineTo(W - 24, y);
        ctx.stroke();
      }

      // Outer bunker walls
      ctx.strokeStyle = '#2c3538';
      ctx.lineWidth = 28;
      ctx.strokeRect(14, 14, W - 28, H - 28);
      ctx.strokeStyle = '#434f53';
      ctx.lineWidth = 2;
      ctx.strokeRect(27, 27, W - 54, H - 54);

      // Spawn windows (wooden barricade markers)
      for (const sp of SPAWN_POINTS) {
        ctx.fillStyle = '#3d2817';
        if (sp.y <= 30 || sp.y >= H - 30) {
          ctx.fillRect(sp.x - 28, sp.y - 10, 56, 20);
          ctx.strokeStyle = '#6e4a2b';
          ctx.strokeRect(sp.x - 28, sp.y - 10, 56, 20);
        } else {
          ctx.fillRect(sp.x - 10, sp.y - 28, 20, 56);
          ctx.strokeStyle = '#6e4a2b';
          ctx.strokeRect(sp.x - 10, sp.y - 28, 20, 56);
        }
      }

      // Stations (Mystery Box, Jugger-Nog, Speed Cola, Ammo)
      const nearSt = player ? getNearestStation() : null;
      for (const st of STATIONS) {
        const isNear = nearSt && nearSt.id === st.id;
        ctx.save();
        ctx.shadowColor = st.accent;
        ctx.shadowBlur = isNear ? 22 : 10;
        ctx.fillStyle = st.color;
        ctx.fillRect(st.x - st.w / 2, st.y - st.h / 2, st.w, st.h);
        ctx.strokeStyle = isNear ? '#ffffff' : st.accent;
        ctx.lineWidth = isNear ? 2.5 : 1.5;
        ctx.strokeRect(st.x - st.w / 2, st.y - st.h / 2, st.w, st.h);
        ctx.restore();

        ctx.fillStyle = '#f5f5f5';
        ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(st.shortLabel, st.x, st.y + 4);
      }

      // Pillars
      for (const p of PILLARS) {
        ctx.fillStyle = '#20292b';
        ctx.fillRect(p.x, p.y, p.w, p.h);
        ctx.strokeStyle = '#3d4c50';
        ctx.lineWidth = 2;
        ctx.strokeRect(p.x, p.y, p.w, p.h);
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.fillRect(p.x + 8, p.y + 8, p.w - 16, p.h - 16);
      }

      // Powerups
      for (const p of powerups) {
        const pulse = 1 + Math.sin(p.bob) * 0.14;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.scale(pulse, pulse);
        ctx.shadowColor = '#39ff7a';
        ctx.shadowBlur = 18;
        ctx.fillStyle = 'rgba(57, 255, 122, 0.22)';
        ctx.beginPath();
        ctx.arc(0, 0, 17, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#5cff8d';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#eafff0';
        ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const icon = p.type === 'ammo' ? '📦' : p.type === 'insta' ? '💀' : p.type === 'double' ? '2x' : '☢️';
        ctx.fillText(icon, 0, 1);
        ctx.restore();
      }

      // Flashlight cone for player
      if (player) {
        ctx.save();
        ctx.translate(player.x, player.y);
        ctx.rotate(player.angle);
        const cone = ctx.createRadialGradient(12, 0, 8, 120, 0, 220);
        cone.addColorStop(0, 'rgba(255, 245, 200, 0.16)');
        cone.addColorStop(1, 'rgba(255, 245, 200, 0)');
        ctx.fillStyle = cone;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, 230, -0.36, 0.36);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Bullets
      for (const b of bullets) {
        ctx.save();
        ctx.shadowColor = b.color;
        ctx.shadowBlur = 10;
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Zombies
      for (const z of zombies) {
        ctx.save();
        ctx.translate(z.x, z.y);
        ctx.rotate(z.angle);

        // Outstretched arms
        const armSwing = Math.sin(z.wobble) * 3;
        ctx.strokeStyle = z.hitFlash > 0 ? '#ffffff' : z.isHeavy ? '#5c2a2a' : '#4a6b48';
        ctx.lineWidth = z.isHeavy ? 7 : 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(4, -z.r * 0.65);
        ctx.lineTo(z.r + 7, -z.r * 0.4 + armSwing);
        ctx.moveTo(4, z.r * 0.65);
        ctx.lineTo(z.r + 7, z.r * 0.4 - armSwing);
        ctx.stroke();

        // Body
        ctx.fillStyle = z.hitFlash > 0 ? '#ffffff' : z.isHeavy ? '#6d2b2b' : z.isRunner ? '#3d6e4c' : '#4e6e48';
        ctx.beginPath();
        ctx.arc(0, 0, z.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#1b261b';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Glowing BO3 zombie eyes
        ctx.fillStyle = z.isHeavy ? '#ff3b3b' : '#ffcf33';
        ctx.shadowColor = z.isHeavy ? '#ff3b3b' : '#ffcf33';
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(z.r * 0.48, -4.5, 2.6, 0, Math.PI * 2);
        ctx.arc(z.r * 0.48, 4.5, 2.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Health bar for damaged heavy/zombies
        if (z.hp < z.maxHp) {
          const bw = z.r * 2;
          ctx.fillStyle = 'rgba(0,0,0,0.65)';
          ctx.fillRect(z.x - bw / 2, z.y - z.r - 9, bw, 4);
          ctx.fillStyle = '#e53935';
          ctx.fillRect(z.x - bw / 2, z.y - z.r - 9, bw * Math.max(0, z.hp / z.maxHp), 4);
        }
      }

      // Player
      if (player) {
        ctx.save();
        ctx.translate(player.x, player.y);
        ctx.rotate(player.angle);

        // Gun barrel
        ctx.fillStyle = player.weapon.id === 'raygun' ? '#e53935' : '#9aa6ab';
        ctx.fillRect(8, 3, 18, 6);
        if (player.weapon.id === 'raygun') {
          ctx.fillStyle = '#39ff7a';
          ctx.fillRect(22, 4, 5, 4);
        }

        // Muzzle flash
        if (player.muzzleFlash > 0) {
          ctx.fillStyle = player.weapon.color;
          ctx.shadowColor = player.weapon.color;
          ctx.shadowBlur = 14;
          ctx.beginPath();
          ctx.arc(30, 6, 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }

        // Survivor body
        ctx.fillStyle = player.invulnTimer > 0 && Math.floor(player.invulnTimer * 16) % 2 === 0 ? '#ff8a80' : '#2e6f95';
        ctx.beginPath();
        ctx.arc(0, 0, player.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#e6b865';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Visor / direction dot
        ctx.fillStyle = '#fdf6e9';
        ctx.beginPath();
        ctx.arc(7, 0, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      // Particles
      for (const pt of particles) {
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Score popups
      for (const pop of popups) {
        ctx.globalAlpha = Math.max(0, pop.life / 0.75);
        ctx.fillStyle = pop.color;
        ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(pop.text, pop.x, pop.y);
      }
      ctx.globalAlpha = 1;

      // Low-HP blood vignette (classic COD damage screen)
      if (player && player.hp < player.maxHp) {
        const intensity = (1 - player.hp / player.maxHp) * 0.55;
        const vig = ctx.createRadialGradient(W / 2, H / 2, H * 0.28, W / 2, H / 2, W * 0.65);
        vig.addColorStop(0, 'rgba(180, 0, 0, 0)');
        vig.addColorStop(1, `rgba(190, 15, 25, ${intensity})`);
        ctx.fillStyle = vig;
        ctx.fillRect(0, 0, W, H);
      }

      // Nuke flash
      if (nukeFlash > 0) {
        ctx.fillStyle = `rgba(255, 255, 255, ${nukeFlash})`;
        ctx.fillRect(0, 0, W, H);
      }

      // === BO3 ZOMBIES HUD ===
      if (player) {
        // Bottom-left: Roman Numeral Round Counter
        ctx.save();
        ctx.shadowColor = '#ff1e2d';
        ctx.shadowBlur = 16;
        ctx.fillStyle = '#d9212c';
        ctx.font = '700 54px "Cormorant Garamond", Georgia, serif';
        ctx.textAlign = 'left';
        ctx.fillText(ROMAN[round] || String(round), 34, H - 34);
        ctx.restore();

        ctx.fillStyle = 'rgba(255,255,255,0.75)';
        ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'left';
        const remaining = zombiesToSpawn + zombies.length;
        ctx.fillText(`RONDA ${round} / ${targetRound} · ${remaining} zombis`, 36, H - 16);

        // Hearts / Health pills top-left
        for (let i = 0; i < player.maxHp; i++) {
          ctx.fillStyle = i < player.hp ? '#e53935' : 'rgba(255,255,255,0.16)';
          ctx.beginPath();
          ctx.arc(46 + i * 20, 44, 6.5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Perk icons
        let perkX = 40;
        if (player.hasJug) {
          ctx.fillStyle = '#e53935';
          ctx.fillRect(perkX, 58, 42, 18);
          ctx.fillStyle = '#fff';
          ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('JUG', perkX + 21, 71);
          perkX += 48;
        }
        if (player.hasSpeed) {
          ctx.fillStyle = '#2e9e5b';
          ctx.fillRect(perkX, 58, 46, 18);
          ctx.fillStyle = '#fff';
          ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('SPEED', perkX + 23, 71);
        }

        // Top-right: BO3 Yellow Points Counter
        ctx.fillStyle = 'rgba(15, 22, 24, 0.82)';
        ctx.fillRect(W - 168, 30, 136, 36);
        ctx.strokeStyle = '#e6b865';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(W - 168, 30, 136, 36);
        ctx.fillStyle = '#ffd86b';
        ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(`${points} pts`, W - 44, 55);

        // Active Power-up timers top-center
        const activeTimers = [];
        if (instaKillTimer > 0) activeTimers.push(`💀 INSTA-KILL ${Math.ceil(instaKillTimer)}s`);
        if (doublePointsTimer > 0) activeTimers.push(`✨ 2X PUNTOS ${Math.ceil(doublePointsTimer)}s`);
        if (activeTimers.length > 0) {
          ctx.fillStyle = '#7dffb3';
          ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(activeTimers.join('  ·  '), W / 2, 102);
        }

        // Bottom-right: Weapon & Ammo
        ctx.fillStyle = 'rgba(15, 22, 24, 0.82)';
        ctx.fillRect(W - 210, H - 76, 178, 52);
        ctx.strokeStyle = 'rgba(230, 184, 101, 0.45)';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(W - 210, H - 76, 178, 52);

        ctx.fillStyle = player.weapon.id === 'raygun' ? '#39ff7a' : '#f9f3e8';
        ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(player.weapon.name, W - 44, H - 56);

        ctx.fillStyle = player.reloading ? '#ffd86b' : '#ffffff';
        ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(
          player.reloading ? 'RECARGANDO...' : `${player.mag} / ${player.reserve}`,
          W - 44,
          H - 32
        );

        // Contextual station prompt
        if (nearSt && state === 'playing') {
          ctx.fillStyle = 'rgba(10, 16, 18, 0.88)';
          ctx.fillRect(W / 2 - 190, H - 118, 380, 32);
          ctx.strokeStyle = '#e6b865';
          ctx.lineWidth = 1.2;
          ctx.strokeRect(W / 2 - 190, H - 118, 380, 32);
          ctx.fillStyle = '#fff5d6';
          ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(`[E] ${nearSt.label} — ${nearSt.cost} pts`, W / 2, H - 98);
        }
      }

      // Center Round Banner
      if (bannerTimer > 0 && state === 'playing') {
        ctx.save();
        ctx.globalAlpha = Math.min(1, bannerTimer);
        ctx.shadowColor = '#ff1e2d';
        ctx.shadowBlur = 24;
        ctx.fillStyle = '#f52b38';
        ctx.font = '700 58px "Cormorant Garamond", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText(bannerText, W / 2, H / 2 - 12);
        ctx.restore();
      }

      // Sub-banner (powerup / box)
      if (subBannerTimer > 0 && state === 'playing') {
        ctx.save();
        ctx.globalAlpha = Math.min(1, subBannerTimer);
        ctx.fillStyle = '#ffe58f';
        ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(subBannerText, W / 2, 134);
        ctx.restore();
      }

      ctx.restore();
    }

    function loop(ts) {
      if (!lastTime) lastTime = ts;
      const dt = Math.min(0.05, (ts - lastTime) / 1000);
      lastTime = ts;
      update(dt);
      draw();
      rafId = requestAnimationFrame(loop);
    }

    // === INPUT HANDLERS ===
    function canvasCoords(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((clientX - rect.left) / rect.width) * W,
        y: ((clientY - rect.top) / rect.height) * H,
      };
    }

    function onKeyDown(e) {
      keys[e.code] = true;
      if (state !== 'playing' && state !== 'bonus') return;
      if (
        e.code === 'Space' ||
        e.code === 'ArrowUp' ||
        e.code === 'ArrowDown' ||
        e.code === 'ArrowLeft' ||
        e.code === 'ArrowRight'
      ) {
        e.preventDefault();
      }
      if (state === 'playing') {
        if (e.code === 'KeyR') startReload();
        if (e.code === 'KeyE' || e.code === 'KeyF') interactWithStation();
      }
      if (e.code === 'Space') triggerDash();
    }

    function onKeyUp(e) {
      keys[e.code] = false;
    }

    function onCanvasMouseMove(e) {
      const pt = canvasCoords(e.clientX, e.clientY);
      mouse.x = pt.x;
      mouse.y = pt.y;
      mouse.active = true;
    }

    function onCanvasMouseDown(e) {
      if (e.button !== 0) return;
      const pt = canvasCoords(e.clientX, e.clientY);
      mouse.x = pt.x;
      mouse.y = pt.y;
      mouse.active = true;
      mouse.down = true;
    }

    function onWindowMouseUp() {
      mouse.down = false;
    }

    // Mobile Joystick (Pointer events for multi-touch + desktop testing)
    const JOY_MAX = 34;
    function updateJoyKnob(clientX, clientY) {
      const dx = clientX - touchMove.cx;
      const dy = clientY - touchMove.cy;
      const dist = Math.hypot(dx, dy);
      const clamped = Math.min(JOY_MAX, dist);
      const ang = Math.atan2(dy, dx);
      const kx = Math.cos(ang) * clamped;
      const ky = Math.sin(ang) * clamped;
      joyKnob.style.transform = `translate(${kx}px, ${ky}px)`;
      touchMove.dx = clamped / JOY_MAX * Math.cos(ang);
      touchMove.dy = clamped / JOY_MAX * Math.sin(ang);
    }

    function onJoyDown(e) {
      e.preventDefault();
      const rect = joyZone.getBoundingClientRect();
      touchMove.active = true;
      touchMove.id = e.pointerId;
      touchMove.cx = rect.left + rect.width / 2;
      touchMove.cy = rect.top + rect.height / 2;
      joyZone.setPointerCapture(e.pointerId);
      updateJoyKnob(e.clientX, e.clientY);
    }

    function onJoyMove(e) {
      if (!touchMove.active || e.pointerId !== touchMove.id) return;
      e.preventDefault();
      updateJoyKnob(e.clientX, e.clientY);
    }

    function onJoyUp(e) {
      if (!touchMove.active || e.pointerId !== touchMove.id) return;
      touchMove.active = false;
      touchMove.id = null;
      touchMove.dx = 0;
      touchMove.dy = 0;
      joyKnob.style.transform = 'translate(0px, 0px)';
    }

    // Mobile Fire / Aim Pad (acts as Dash/Boost pad during Bonus Round)
    function onFireDown(e) {
      e.preventDefault();
      if (state === 'bonus') {
        firePad.classList.add('zmb-fire-pad--active');
        triggerDash();
        return;
      }
      const rect = fireZone.getBoundingClientRect();
      touchFire.active = true;
      touchFire.id = e.pointerId;
      touchFire.cx = rect.left + rect.width / 2;
      touchFire.cy = rect.top + rect.height / 2;
      touchFire.manualAim = false;
      fireZone.setPointerCapture(e.pointerId);
      firePad.classList.add('zmb-fire-pad--active');
    }

    function onFireMove(e) {
      if (!touchFire.active || e.pointerId !== touchFire.id) return;
      e.preventDefault();
      const dx = e.clientX - touchFire.cx;
      const dy = e.clientY - touchFire.cy;
      if (Math.hypot(dx, dy) > 14) {
        touchFire.dx = dx;
        touchFire.dy = dy;
        touchFire.manualAim = true;
      }
    }

    function onFireUp(e) {
      if (state === 'bonus') {
        firePad.classList.remove('zmb-fire-pad--active');
        return;
      }
      if (!touchFire.active || e.pointerId !== touchFire.id) return;
      touchFire.active = false;
      touchFire.id = null;
      touchFire.manualAim = false;
      firePad.classList.remove('zmb-fire-pad--active');
    }

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('mouseup', onWindowMouseUp);
    canvas.addEventListener('mousemove', onCanvasMouseMove);
    canvas.addEventListener('mousedown', onCanvasMouseDown);

    joyZone.addEventListener('pointerdown', onJoyDown);
    joyZone.addEventListener('pointermove', onJoyMove);
    joyZone.addEventListener('pointerup', onJoyUp);
    joyZone.addEventListener('pointercancel', onJoyUp);

    fireZone.addEventListener('pointerdown', onFireDown);
    fireZone.addEventListener('pointermove', onFireMove);
    fireZone.addEventListener('pointerup', onFireUp);
    fireZone.addEventListener('pointercancel', onFireUp);

    btnReload.addEventListener('click', startReload);
    btnDash.addEventListener('click', triggerDash);
    btnUse.addEventListener('click', interactWithStation);

    startBtn.addEventListener('click', resetGame);
    retryBtn.addEventListener('click', resetGame);
    bonusStartBtn.addEventListener('click', startBonusRound);
    if (skipBonusBtn) {
      skipBonusBtn.addEventListener('click', () => {
        if (state === 'bonus_intro' || state === 'bonus' || state === 'won') {
          startBonusRound();
        } else {
          enterBonusIntro(true);
        }
      });
    }
    if (previewBonusBtn) {
      previewBonusBtn.addEventListener('click', () => {
        enterBonusIntro(true);
      });
    }
    if (replayBonusBtn) {
      replayBonusBtn.addEventListener('click', () => {
        startBonusRound();
      });
    }
    claimBtn.addEventListener('click', () => {
      onWin();
    });

    rafId = requestAnimationFrame(loop);

    return function destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      hidePhotoToast();
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('mouseup', onWindowMouseUp);
      sfx.destroy();
    };
  };
})();
