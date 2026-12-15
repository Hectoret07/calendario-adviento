(function () {
  const SLIDES = [
    {
      tag: 'CAPÍTULO 1 · LÍNEAS TEMPORALES Y AVT',
      title: 'La Sagrada Línea Temporal y Loki',
      scene: 'lokiTree',
      text: 'Al principio del UCM, una organización fuera del tiempo llamada la AVT (Autoridad de Variación Temporal) vigilaba que solo existiera UNA única línea temporal («la Sagrada Línea Temporal», nuestra Tierra-616). Cualquier desvío se borraba al instante.',
      highlights: [
        '✂️ Antes: si alguien cambiaba el pasado, nacía una rama y la AVT la «podaba» para evitar guerras entre universos.',
        '🌿 El cambio (serie Loki): la línea se rompió y Loki se sacrificó sentándose en el fin de los tiempos para sostener todas las ramas vivas como un gran Árbol del Multiverso.',
        '🌌 Resultado: ahora existen infinitos universos paralelos coexistiendo a la vez.',
      ],
    },
    {
      tag: 'CAPÍTULO 2 · VARIANTES E INCURSIONES',
      title: '¿Qué es una Variante y qué es una Incursión?',
      scene: 'incursion',
      text: 'Con el Multiverso abierto aparecieron dos reglas clave que explican toda la película de Avengers: Doomsday:',
      highlights: [
        '🪞 Variantes: son versiones alternativas de una misma persona en otros universos. Pueden tener distinta historia, distinta cara… ¡o ser villanos en vez de héroes!',
        '💥 Incursiones: cuando alguien viaja demasiado entre universos o altera otra realidad, las fronteras entre dos Tierras se rompen y empiezan a chocar.',
        '⏳ El peligro real: cuando dos universos chocan en una Incursión, al menos uno (o los dos) queda borrado para siempre.',
      ],
    },
    {
      tag: 'CAPÍTULO 3 · EQUIPO 1 (TIERRA-616)',
      title: 'Los Vengadores actuales',
      scene: 'avengers',
      text: 'Tras Endgame (con Tony Stark muerto y Steve Rogers retirado), el equipo se ha renovado. Sam Wilson ha heredado el escudo del Capitán América y le toca liderar a los Vengadores frente a la mayor amenaza de la historia:',
      cards: [
        { name: 'Sam Wilson · Capitán América', desc: 'Nuevo líder de los Vengadores. Vuela con alas de vibranium y lleva el escudo clásico.' },
        { name: 'Thor', desc: 'Dios del Trueno de Asgard. Uno de los veteranos más poderosos que siguen en activo.' },
        { name: 'Shuri · Black Panther', desc: 'Genio tecnológica y protectora de Wakanda con traje de vibranium cinético.' },
        { name: 'Doctor Strange', desc: 'Hechicero experto en el Multiverso; ya provocó y vio Incursiones en su última peli.' },
      ],
    },
    {
      tag: 'CAPÍTULO 4 · EQUIPO 2 (TIERRA-828)',
      title: 'Los 4 Fantásticos',
      scene: 'f4',
      text: '¡Ojo con este detalle! Los 4 Fantásticos NO viven en nuestra Tierra-616, sino en un universo paralelo retro-futurista (Tierra-828). Llegan a nuestra realidad huyendo de una crisis cósmica y su nave ya se dejó ver entrando en nuestro universo:',
      cards: [
        { name: 'Reed Richards · Mr. Fantastic', desc: 'El hombre más inteligente de su mundo; estira su cuerpo y es el rival intelectual de Doom.' },
        { name: 'Sue Storm · Mujer Invisible', desc: 'Crea campos de fuerza indestructibles y puede volverse invisible. El corazón del equipo.' },
        { name: 'Johnny Storm · Antorcha Humana', desc: 'Vuela envuelto en llamas solares y lanza ráfagas de fuego («¡Llamas a mí!»).' },
        { name: 'Ben Grimm · La Cosa', desc: 'Cuerpo de roca naranja con fuerza descomunal y un corazón enorme.' },
      ],
    },
    {
      tag: 'CAPÍTULO 5 · EQUIPO 3 (NUEVOS VENGADORES)',
      title: 'Los Thunderbolts*',
      scene: 'thunderbolts',
      text: 'Mientras los Vengadores estaban dispersos, un grupo de antihéroes y ex-espías se unió casi por accidente, salvó Nueva York y acabó siendo presentado como «Los Nuevos Vengadores»:',
      cards: [
        { name: 'Yelena Belova', desc: 'Hermana de Natasha (Viuda Negra). Espía letal, sarcástica y líder emocional del grupo.' },
        { name: 'Bucky Barnes', desc: 'El Soldado de Invierno, mejor amigo de Steve Rogers, con brazo biónico de vibranium.' },
        { name: 'Red Guardian', desc: 'El supersoldado ruso (padre adoptivo de Yelena), fuerte, ruidoso y divertidísimo.' },
        { name: 'Bob · Sentry / El Vacío', desc: 'El comodín más loco: tiene el poder de «un millón de soles explotando», pero un lado oscuro aterrador.' },
      ],
    },
    {
      tag: 'CAPÍTULO 6 · EQUIPO 4 (OTRO UNIVERSO)',
      title: 'Los X-Men clásicos',
      scene: 'xmen',
      text: 'En otro universo paralelo (el que ya vimos brevemente en The Marvels y Deadpool & Wolverine) viven los mutantes clásicos. Al chocar los universos, los X-Men se cruzan por fin con los Vengadores:',
      cards: [
        { name: 'Profesor X (Charles Xavier)', desc: 'El telépata más poderoso del planeta y mentor de los X-Men.' },
        { name: 'Magneto', desc: 'Controla cualquier metal con su mente. A veces villano, a veces aliado imparable.' },
        { name: 'Cíclope', desc: 'Líder táctico de campo; dispara rayos ópticos devastadores por su visor de rubí.' },
        { name: 'Wolverine (Lobezno)', desc: 'Garras de adamantium y factor curativo infinito. ¡Nunca se rinde!' },
      ],
    },
    {
      tag: 'CAPÍTULO 7 · EL GRAN VILLANO',
      title: 'Doctor Doom · Victor Von Doom',
      scene: 'doom',
      text: 'Olvídate de Thanos: Doctor Doom es el villano más icónico de Marvel. Gobernante de Latveria, combina una mente más brillante que la de Tony Stark con magia oscura al nivel de Doctor Strange… y esconde el mayor giro del cine:',
      highlights: [
        '🎭 Armadura + Magia + Ciencia: lleva una máscara de hierro, capa verde esmeralda y busca «arreglar» el Multiverso colapsado a su manera.',
        '🤯 EL BOMBAZO: ¡Lo interpreta Robert Downey Jr. (el mismo actor que fue Iron Man)!',
        '💔 Por qué duele tanto: para todos los Vengadores, ver la cara de su amigo caído en el hombre que viene a destruir o conquistar sus mundos va a ser un shock brutal.',
      ],
    },
    {
      tag: 'CAPÍTULO 8 · TODO CONECTADO',
      title: 'La ruta directa hasta Doomsday',
      scene: 'recap',
      text: 'Si conectas estos 4 puntos ya tienes el mapa entero en la cabeza (sin tener que verte 35 pelis):',
      highlights: [
        '1️⃣ Endgame → Tony Stark muere salvando el universo (por eso el rostro de Doom impacta tanto).',
        '2️⃣ Loki + Doctor Strange 2 → Se abre el Multiverso y descubrimos que las Incursiones destruyen mundos.',
        '3️⃣ Thunderbolts* + Los 4 Fantásticos → La nave de los 4F llega a Tierra-616 y los equipos descubren la crisis.',
        '4️⃣ Avengers: Doomsday → Vengadores, 4F, Thunderbolts y X-Men se enfrentan a Doctor Doom para salvar el Multiverso.',
      ],
    },
    {
      tag: 'MISIÓN FINAL · DÍA 17',
      title: '¡Ya eres experta en el Multiverso! 🎬',
      scene: 'finale',
      text: 'Ahora sí amorchitooo, llegas al cine sabiéndolo absolutamente todo (¡hasta quién es cada equipo y por qué Doom tiene la cara de Iron Man!). Solo queda pillar palomitas grandes, Coca-Cola y disfrutar juntitos 💚🍿',
      isFinale: true,
    },
  ];

  window.mountDoomsdayBriefing = function mountDoomsdayBriefing(container, options) {
    const item = (options && options.item) || {};
    const onRedeem = (options && options.onRedeem) || (() => {});
    const isAlreadyRedeemed = Boolean(options && options.isRedeemed);

    let currentIdx = 0;
    let autoPlay = true;
    let autoProgress = 0;
    const SLIDE_DURATION = 14;
    let rafId = null;
    let lastTs = 0;
    let sceneTime = 0;
    let redeemed = isAlreadyRedeemed;

    container.innerHTML = `
      <div class="dd-root">
        <div class="dd-progress-bars" id="dd-progress-bars" style="grid-template-columns: repeat(${SLIDES.length}, 1fr)">
          ${SLIDES.map(
            (_, idx) => `
            <button type="button" class="dd-prog-seg" data-idx="${idx}" aria-label="Capítulo ${idx + 1}">
              <span class="dd-prog-fill"></span>
            </button>
          `
          ).join('')}
        </div>

        <div class="dd-stage">
          <canvas class="dd-canvas" id="dd-canvas" width="760" height="290"></canvas>
          <div class="dd-stage-badge" id="dd-stage-badge">CAPÍTULO 1 / ${SLIDES.length}</div>
          <button type="button" class="dd-auto-btn" id="dd-auto-btn" title="Pausar / Reanudar animación automática">
            ⏸ Auto
          </button>
        </div>

        <div class="dd-content" id="dd-content"></div>

        <div class="dd-nav">
          <button type="button" class="dd-nav-btn" id="dd-prev-btn">← Anterior</button>
          <span class="dd-step-counter" id="dd-step-counter">1 / ${SLIDES.length}</span>
          <button type="button" class="dd-nav-btn dd-nav-btn--primary" id="dd-next-btn">Siguiente →</button>
        </div>
      </div>
    `;

    const canvas = container.querySelector('#dd-canvas');
    const ctx = canvas.getContext('2d');
    const contentEl = container.querySelector('#dd-content');
    const stageBadge = container.querySelector('#dd-stage-badge');
    const stepCounter = container.querySelector('#dd-step-counter');
    const prevBtn = container.querySelector('#dd-prev-btn');
    const nextBtn = container.querySelector('#dd-next-btn');
    const autoBtn = container.querySelector('#dd-auto-btn');
    const progFills = [...container.querySelectorAll('.dd-prog-fill')];
    const progSegs = [...container.querySelectorAll('.dd-prog-seg')];

    const stars = Array.from({ length: 64 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.4,
      sp: Math.random() * 0.6 + 0.25,
      ph: Math.random() * Math.PI * 2,
    }));

    function updateProgressBars() {
      progFills.forEach((fill, idx) => {
        if (idx < currentIdx) {
          fill.style.width = '100%';
        } else if (idx === currentIdx) {
          const pct = SLIDES[currentIdx].isFinale ? 100 : Math.min(100, (autoProgress / SLIDE_DURATION) * 100);
          fill.style.width = `${autoPlay ? pct : 100}%`;
        } else {
          fill.style.width = '0%';
        }
      });
    }

    function renderSlideContent() {
      const slide = SLIDES[currentIdx];
      stageBadge.textContent = slide.tag;
      stepCounter.textContent = `${currentIdx + 1} / ${SLIDES.length}`;
      prevBtn.disabled = currentIdx === 0;
      nextBtn.textContent = currentIdx === SLIDES.length - 1 ? 'Ver desde el inicio ↺' : 'Siguiente →';

      let bodyHtml = `
        <div class="dd-slide-anim">
          <h3 class="dd-slide-title">${slide.title}</h3>
          <p class="dd-slide-text">${slide.text}</p>
      `;

      if (slide.cards && slide.cards.length > 0) {
        bodyHtml += `<div class="dd-char-grid">`;
        slide.cards.forEach((c, i) => {
          bodyHtml += `
            <div class="dd-char-card" style="animation-delay: ${0.08 + i * 0.1}s">
              <strong>${c.name}</strong>
              <span>${c.desc}</span>
            </div>
          `;
        });
        bodyHtml += `</div>`;
      }

      if (slide.highlights && slide.highlights.length > 0) {
        bodyHtml += `<ul class="dd-highlights">`;
        slide.highlights.forEach((h, i) => {
          bodyHtml += `<li style="animation-delay: ${0.1 + i * 0.12}s">${h}</li>`;
        });
        bodyHtml += `</ul>`;
      }

      if (slide.isFinale) {
        bodyHtml += `
          <div class="dd-finale-pass">
            <div class="dd-finale-pass__info">
              <span class="dd-finale-pass__tag">PASE VIP · TIERRA-616</span>
              <strong>AVENGERS: DOOMSDAY · 2 ENTRADAS 🍿💚</strong>
              <span>Incluye palomitas, Coca-Cola y teorías al salir</span>
            </div>
            <button type="button" class="primary-btn cinema-ticket__btn cinema-ticket__btn--doomsday ${
              redeemed ? 'primary-btn--redeemed' : ''
            }" id="dd-redeem-btn">
              ${
                redeemed
                  ? '¡Plan confirmado ✓ · Enviar por WhatsApp 💬'
                  : item.ticketBtnText || '¡Siii, vamos a ver Doomsday! 💬💚'
              }
            </button>
          </div>
        `;
      }

      bodyHtml += `</div>`;
      contentEl.innerHTML = bodyHtml;

      if (slide.isFinale) {
        const btn = contentEl.querySelector('#dd-redeem-btn');
        if (btn) {
          btn.addEventListener('click', () => {
            redeemed = true;
            btn.classList.add('primary-btn--redeemed');
            btn.textContent = '¡Plan confirmado ✓ · Enviar por WhatsApp 💬';
            onRedeem();
          });
        }
      }

      updateProgressBars();
    }

    function goToSlide(idx) {
      currentIdx = Math.max(0, Math.min(SLIDES.length - 1, idx));
      autoProgress = 0;
      sceneTime = 0;
      renderSlideContent();
    }

    prevBtn.addEventListener('click', () => {
      if (currentIdx > 0) goToSlide(currentIdx - 1);
    });

    nextBtn.addEventListener('click', () => {
      if (currentIdx === SLIDES.length - 1) goToSlide(0);
      else goToSlide(currentIdx + 1);
    });

    progSegs.forEach((seg) => {
      seg.addEventListener('click', () => {
        const idx = Number(seg.dataset.idx);
        if (!Number.isNaN(idx)) goToSlide(idx);
      });
    });

    autoBtn.addEventListener('click', () => {
      autoPlay = !autoPlay;
      autoBtn.textContent = autoPlay ? '⏸ Auto' : '▶ Auto';
      updateProgressBars();
    });

    // === SHARED DRAWING HELPERS ===
    function drawBackground(t, accentRgb) {
      const W = canvas.width;
      const H = canvas.height;
      const bg = ctx.createRadialGradient(W / 2, H / 2, 16, W / 2, H / 2, W * 0.65);
      bg.addColorStop(0, `rgba(${accentRgb}, 0.25)`);
      bg.addColorStop(1, '#050a08');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      for (const s of stars) {
        const a = 0.22 + 0.55 * (0.5 + 0.5 * Math.sin(t * s.sp * 3 + s.ph));
        ctx.fillStyle = `rgba(220, 255, 236, ${a})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function drawPortraitFrame(cx, cy, accentColor, label, t, idx) {
      const bob = Math.sin(t * 2.2 + idx * 1.1) * 4;
      const y = cy + bob;
      ctx.save();
      ctx.shadowColor = accentColor;
      ctx.shadowBlur = 16;
      ctx.fillStyle = '#0a1412';
      ctx.beginPath();
      ctx.arc(cx, y, 52, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = '#f0fbf4';
      ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(label, cx, y + 72);
      return y;
    }

    // === CHARACTER PORTRAITS (STYLIZED FACES / HELMETS) ===
    function drawCapSam(cx, cy, t) {
      const y = drawPortraitFrame(cx, cy, '#3b82f6', 'CAP. AMÉRICA', t, 0);
      ctx.save();
      // Vibranium shield halo behind head
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(cx, y + 4, 38, Math.PI * 0.85, Math.PI * 2.15);
      ctx.stroke();
      ctx.strokeStyle = '#e5e7eb';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, y + 4, 32, Math.PI * 0.9, Math.PI * 2.1);
      ctx.stroke();

      // Head
      ctx.fillStyle = '#6f422b';
      ctx.beginPath();
      ctx.ellipse(cx, y + 4, 21, 26, 0, 0, Math.PI * 2);
      ctx.fill();
      // Cowl / neck
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.moveTo(cx - 24, y + 34);
      ctx.lineTo(cx - 18, y + 12);
      ctx.lineTo(cx, y + 26);
      ctx.lineTo(cx + 18, y + 12);
      ctx.lineTo(cx + 24, y + 34);
      ctx.closePath();
      ctx.fill();
      // Hair
      ctx.fillStyle = '#1c1512';
      ctx.beginPath();
      ctx.arc(cx, y - 4, 21, Math.PI, Math.PI * 2);
      ctx.fill();
      // Red tactical goggles
      ctx.fillStyle = '#ef4444';
      ctx.shadowColor = '#ef4444';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.roundRect(cx - 18, y - 6, 15, 9, 3);
      ctx.roundRect(cx + 3, y - 6, 15, 9, 3);
      ctx.fill();
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }

    function drawThor(cx, cy, t) {
      const y = drawPortraitFrame(cx, cy, '#38bdf8', 'THOR', t, 1);
      ctx.save();
      // Flowing blonde hair
      ctx.fillStyle = '#d4a24c';
      ctx.beginPath();
      ctx.ellipse(cx, y + 2, 27, 30, 0, 0, Math.PI * 2);
      ctx.fill();
      // Face
      ctx.fillStyle = '#efc09b';
      ctx.beginPath();
      ctx.ellipse(cx, y + 4, 19, 23, 0, 0, Math.PI * 2);
      ctx.fill();
      // Beard
      ctx.fillStyle = '#b98332';
      ctx.beginPath();
      ctx.arc(cx, y + 10, 18, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.fill();
      // Glowing lightning eyes
      ctx.fillStyle = '#7dd3fc';
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(cx - 7, y, 3, 0, Math.PI * 2);
      ctx.arc(cx + 7, y, 3, 0, Math.PI * 2);
      ctx.fill();
      // Animated lightning bolt
      if (Math.sin(t * 7) > 0.2) {
        ctx.strokeStyle = '#bae6fd';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx - 32, y - 24);
        ctx.lineTo(cx - 22, y - 8);
        ctx.lineTo(cx - 28, y - 4);
        ctx.lineTo(cx - 18, y + 10);
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawShuriPanther(cx, cy, t) {
      const y = drawPortraitFrame(cx, cy, '#a855f7', 'BLACK PANTHER', t, 2);
      ctx.save();
      // Panther mask + ears
      ctx.fillStyle = '#18181b';
      ctx.strokeStyle = '#c084fc';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx - 20, y - 16);
      ctx.lineTo(cx - 22, y - 34);
      ctx.lineTo(cx - 7, y - 22);
      ctx.lineTo(cx + 7, y - 22);
      ctx.lineTo(cx + 22, y - 34);
      ctx.lineTo(cx + 20, y - 16);
      ctx.lineTo(cx + 22, y + 12);
      ctx.lineTo(cx, y + 32);
      ctx.lineTo(cx - 22, y + 12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Gold Wakanda accents
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx - 12, y - 14);
      ctx.lineTo(cx, y - 6);
      ctx.lineTo(cx + 12, y - 14);
      ctx.stroke();

      // Glowing purple-white eyes
      ctx.fillStyle = '#e9d5ff';
      ctx.shadowColor = '#a855f7';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(cx - 16, y - 2);
      ctx.lineTo(cx - 5, y + 1);
      ctx.lineTo(cx - 13, y + 4);
      ctx.closePath();
      ctx.moveTo(cx + 16, y - 2);
      ctx.lineTo(cx + 5, y + 1);
      ctx.lineTo(cx + 13, y + 4);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function drawDoctorStrange(cx, cy, t) {
      const y = drawPortraitFrame(cx, cy, '#f59e0b', 'DR. STRANGE', t, 3);
      ctx.save();
      // High red Cloak collar
      ctx.fillStyle = '#b91c1c';
      ctx.beginPath();
      ctx.moveTo(cx - 32, y + 32);
      ctx.lineTo(cx - 26, y - 14);
      ctx.lineTo(cx, y + 14);
      ctx.lineTo(cx + 26, y - 14);
      ctx.lineTo(cx + 32, y + 32);
      ctx.closePath();
      ctx.fill();
      // Face
      ctx.fillStyle = '#ecc0a1';
      ctx.beginPath();
      ctx.ellipse(cx, y + 2, 18, 23, 0, 0, Math.PI * 2);
      ctx.fill();
      // Hair + silver temples
      ctx.fillStyle = '#1f2937';
      ctx.beginPath();
      ctx.arc(cx, y - 6, 19, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e5e7eb';
      ctx.fillRect(cx - 19, y - 8, 4, 10);
      ctx.fillRect(cx + 15, y - 8, 4, 10);
      // Goatee
      ctx.strokeStyle = '#1f2937';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(cx, y + 15, 7, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
      // Spinning Eldritch ring
      ctx.strokeStyle = '#fbbf24';
      ctx.shadowColor = '#f59e0b';
      ctx.shadowBlur = 10;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx + 26, y + 16, 12, t * 2, t * 2 + Math.PI * 1.5);
      ctx.stroke();
      ctx.restore();
    }

    function drawReed(cx, cy, t) {
      const y = drawPortraitFrame(cx, cy, '#38bdf8', 'MR. FANTASTIC', t, 0);
      ctx.save();
      ctx.fillStyle = '#2563eb';
      ctx.beginPath();
      ctx.arc(cx, y + 36, 26, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#efc2a0';
      ctx.beginPath();
      ctx.ellipse(cx, y + 2, 19, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      // Brown hair + signature white streaks
      ctx.fillStyle = '#3b271c';
      ctx.beginPath();
      ctx.arc(cx, y - 6, 20, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(cx - 20, y - 7, 5, 11);
      ctx.fillRect(cx + 15, y - 7, 5, 11);
      // Mustache/stubble + eyes
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(cx - 6, y, 2.3, 0, Math.PI * 2);
      ctx.arc(cx + 6, y, 2.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#5c4033';
      ctx.fillRect(cx - 8, y + 10, 16, 3);
      // Blue "4" badge
      ctx.fillStyle = '#fff';
      ctx.font = '800 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('4', cx, y + 34);
      ctx.restore();
    }

    function drawSue(cx, cy, t) {
      const y = drawPortraitFrame(cx, cy, '#7dd3fc', 'MUJER INVISIBLE', t, 1);
      ctx.save();
      // Blonde hair
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.ellipse(cx, y + 3, 25, 28, 0, 0, Math.PI * 2);
      ctx.fill();
      // Face
      ctx.fillStyle = '#f6cfb2';
      ctx.beginPath();
      ctx.ellipse(cx, y + 3, 18, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      // Eyes
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.arc(cx - 6, y, 2.4, 0, Math.PI * 2);
      ctx.arc(cx + 6, y, 2.4, 0, Math.PI * 2);
      ctx.fill();
      // Glowing translucent force field ripple
      const r = 34 + Math.sin(t * 3.5) * 4;
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.85)';
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 12;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, y + 2, r, -Math.PI * 0.4, Math.PI * 0.4);
      ctx.stroke();
      ctx.restore();
    }

    function drawJohnny(cx, cy, t) {
      const y = drawPortraitFrame(cx, cy, '#fb923c', 'ANTORCHA HUMANA', t, 2);
      ctx.save();
      // Animated flame aura
      ctx.shadowColor = '#f97316';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + t * 2.5;
        const fr = 28 + Math.sin(t * 9 + i * 2) * 6;
        const fx = cx + Math.cos(a) * fr * 0.85;
        const fy = y - 2 + Math.sin(a) * fr;
        if (i === 0) ctx.moveTo(fx, fy);
        else ctx.lineTo(fx, fy);
      }
      ctx.closePath();
      ctx.fill();
      // Burning yellow face
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.ellipse(cx, y + 3, 18, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      // Bright white fire eyes
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(cx - 6, y, 3, 0, Math.PI * 2);
      ctx.arc(cx + 6, y, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawThing(cx, cy, t) {
      const y = drawPortraitFrame(cx, cy, '#ea580c', 'LA COSA', t, 3);
      ctx.save();
      // Blocky orange rock head
      ctx.fillStyle = '#d97706';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(cx - 24, y - 22, 48, 48, 12);
      ctx.fill();
      ctx.stroke();
      // Heavy rock brow + cracks
      ctx.fillStyle = '#b45309';
      ctx.fillRect(cx - 23, y - 12, 46, 9);
      ctx.beginPath();
      ctx.moveTo(cx - 10, y - 22);
      ctx.lineTo(cx - 4, y - 12);
      ctx.moveTo(cx + 12, y - 22);
      ctx.lineTo(cx + 6, y - 12);
      ctx.stroke();
      // Expressive blue eyes
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(cx - 9, y, 3.2, 0, Math.PI * 2);
      ctx.arc(cx + 9, y, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawYelena(cx, cy, t) {
      const y = drawPortraitFrame(cx, cy, '#22c55e', 'YELENA BELOVA', t, 0);
      ctx.save();
      ctx.fillStyle = '#e5c678';
      ctx.beginPath();
      ctx.ellipse(cx, y + 2, 24, 26, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f5cfb4';
      ctx.beginPath();
      ctx.ellipse(cx, y + 4, 18, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      // Dark tactical collar + Widow bite green glow
      ctx.fillStyle = '#1f2937';
      ctx.fillRect(cx - 20, y + 24, 40, 12);
      ctx.fillStyle = '#4ade80';
      ctx.shadowColor = '#22c55e';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(cx - 6, y + 1, 2.3, 0, Math.PI * 2);
      ctx.arc(cx + 6, y + 1, 2.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawBucky(cx, cy, t) {
      const y = drawPortraitFrame(cx, cy, '#94a3b8', 'BUCKY BARNES', t, 1);
      ctx.save();
      // Long dark hair
      ctx.fillStyle = '#1e1b18';
      ctx.beginPath();
      ctx.ellipse(cx, y + 4, 25, 28, 0, 0, Math.PI * 2);
      ctx.fill();
      // Face
      ctx.fillStyle = '#e8bda0';
      ctx.beginPath();
      ctx.ellipse(cx, y + 3, 18, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      // Stubble + intense eyes
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(cx - 6, y, 2.4, 0, Math.PI * 2);
      ctx.arc(cx + 6, y, 2.4, 0, Math.PI * 2);
      ctx.fill();
      // Vibranium shoulder with gold star hint
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.arc(cx - 26, y + 26, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#facc15';
      ctx.font = '700 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('★', cx - 26, y + 30);
      ctx.restore();
    }

    function drawRedGuardian(cx, cy, t) {
      const y = drawPortraitFrame(cx, cy, '#ef4444', 'RED GUARDIAN', t, 2);
      ctx.save();
      // Red helmet
      ctx.fillStyle = '#b91c1c';
      ctx.beginPath();
      ctx.arc(cx, y - 2, 23, Math.PI * 0.95, Math.PI * 2.05);
      ctx.fill();
      // Face + big beard
      ctx.fillStyle = '#efc0a0';
      ctx.beginPath();
      ctx.ellipse(cx, y + 5, 19, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#6b4423';
      ctx.beginPath();
      ctx.arc(cx, y + 10, 19, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.fill();
      // White star on helmet
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('★', cx, y - 11);
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(cx - 6, y + 1, 2.3, 0, Math.PI * 2);
      ctx.arc(cx + 6, y + 1, 2.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawSentry(cx, cy, t) {
      const y = drawPortraitFrame(cx, cy, '#fbbf24', 'SENTRY / VACÍO', t, 3);
      ctx.save();
      // Split golden aura vs dark Void shadow
      const pulse = 0.5 + 0.5 * Math.sin(t * 3);
      ctx.fillStyle = '#facc15';
      ctx.shadowColor = '#facc15';
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.arc(cx, y + 2, 24, Math.PI / 2, (3 * Math.PI) / 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#09090b';
      ctx.beginPath();
      ctx.arc(cx, y + 2, 24, -Math.PI / 2, Math.PI / 2);
      ctx.fill();
      // Glowing eyes (gold left, eerie white Void right)
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(cx - 8, y, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = `rgba(255, 255, 255, ${0.55 + pulse * 0.45})`;
      ctx.shadowColor = '#ffffff';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(cx + 8, y, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawProfX(cx, cy, t) {
      const y = drawPortraitFrame(cx, cy, '#60a5fa', 'PROFESOR X', t, 0);
      ctx.save();
      // Psychic telepathy waves
      const waveR = 26 + ((t * 28) % 24);
      ctx.strokeStyle = `rgba(96, 165, 250, ${Math.max(0, 1 - (waveR - 26) / 24)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, y - 4, waveR, -Math.PI * 0.85, -Math.PI * 0.15);
      ctx.stroke();
      // Smooth head
      ctx.fillStyle = '#eec2a4';
      ctx.beginPath();
      ctx.ellipse(cx, y + 3, 19, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1e3a8a';
      ctx.beginPath();
      ctx.arc(cx - 6, y + 1, 2.3, 0, Math.PI * 2);
      ctx.arc(cx + 6, y + 1, 2.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawMagneto(cx, cy, t) {
      const y = drawPortraitFrame(cx, cy, '#e11d48', 'MAGNETO', t, 1);
      ctx.save();
      // Iconic crimson-purple helmet
      ctx.fillStyle = '#9f1239';
      ctx.strokeStyle = '#c084fc';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, y + 2, 24, Math.PI * 0.78, Math.PI * 2.22);
      ctx.lineTo(cx + 16, y + 24);
      ctx.lineTo(cx + 10, y + 6);
      ctx.lineTo(cx, y - 4);
      ctx.lineTo(cx - 10, y + 6);
      ctx.lineTo(cx - 16, y + 24);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Face inside helmet
      ctx.fillStyle = '#e5bfa5';
      ctx.beginPath();
      ctx.moveTo(cx - 12, y - 2);
      ctx.lineTo(cx, y - 6);
      ctx.lineTo(cx + 12, y - 2);
      ctx.lineTo(cx + 11, y + 22);
      ctx.lineTo(cx - 11, y + 22);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.arc(cx - 5, y + 4, 2.2, 0, Math.PI * 2);
      ctx.arc(cx + 5, y + 4, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawCyclops(cx, cy, t) {
      const y = drawPortraitFrame(cx, cy, '#ef4444', 'CÍCLOPE', t, 2);
      ctx.save();
      ctx.fillStyle = '#1d4ed8';
      ctx.beginPath();
      ctx.ellipse(cx, y + 4, 20, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      // Lower face exposed
      ctx.fillStyle = '#eec2a4';
      ctx.beginPath();
      ctx.arc(cx, y + 10, 17, 0.05 * Math.PI, 0.95 * Math.PI);
      ctx.fill();
      // Hair on top
      ctx.fillStyle = '#5c3a21';
      ctx.beginPath();
      ctx.arc(cx, y - 12, 18, Math.PI, Math.PI * 2);
      ctx.fill();
      // Ruby-quartz visor + animated optic beam glow
      ctx.fillStyle = '#facc15';
      ctx.fillRect(cx - 22, y - 6, 44, 11);
      ctx.fillStyle = '#ff1e2d';
      ctx.shadowColor = '#ff1e2d';
      ctx.shadowBlur = 12 + Math.sin(t * 6) * 5;
      ctx.fillRect(cx - 19, y - 3, 38, 5);
      ctx.restore();
    }

    function drawWolverine(cx, cy, t) {
      const y = drawPortraitFrame(cx, cy, '#facc15', 'WOLVERINE', t, 3);
      ctx.save();
      // Iconic yellow mask + black fins
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.ellipse(cx, y + 2, 20, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      // Black winged ear-fins
      ctx.fillStyle = '#111827';
      ctx.beginPath();
      ctx.moveTo(cx - 17, y - 6);
      ctx.lineTo(cx - 32, y - 28);
      ctx.lineTo(cx - 6, y - 14);
      ctx.closePath();
      ctx.moveTo(cx + 17, y - 6);
      ctx.lineTo(cx + 32, y - 28);
      ctx.lineTo(cx + 6, y - 14);
      ctx.closePath();
      ctx.fill();
      // Lower face
      ctx.fillStyle = '#e7ba98';
      ctx.beginPath();
      ctx.arc(cx, y + 10, 16, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.fill();
      // White fierce mask eyes
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(cx - 15, y - 4);
      ctx.lineTo(cx - 4, y);
      ctx.lineTo(cx - 12, y + 3);
      ctx.closePath();
      ctx.moveTo(cx + 15, y - 4);
      ctx.lineTo(cx + 4, y);
      ctx.lineTo(cx + 12, y + 3);
      ctx.closePath();
      ctx.fill();
      // 3 shining adamantium claws on side
      ctx.strokeStyle = '#e2e8f0';
      ctx.shadowColor = '#ffffff';
      ctx.shadowBlur = 6;
      ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(cx + 24 + i * 4, y + 30);
        ctx.lineTo(cx + 34 + i * 4, y + 6);
        ctx.stroke();
      }
      ctx.restore();
    }

    // === ANIMATED CHAPTER SCENES ===
    function drawLokiTreeScene(t) {
      const W = canvas.width;
      const H = canvas.height;
      drawBackground(t, '34, 197, 122');

      const cx = W / 2;
      ctx.save();
      // Glowing green Multiverse Tree (Yggdrasil)
      const trunkGrad = ctx.createLinearGradient(cx, H - 30, cx, 36);
      trunkGrad.addColorStop(0, '#ffd86b');
      trunkGrad.addColorStop(0.5, '#36d98c');
      trunkGrad.addColorStop(1, '#7dffbe');
      ctx.strokeStyle = trunkGrad;
      ctx.shadowColor = '#36d98c';
      ctx.shadowBlur = 16;
      ctx.lineWidth = 4;

      const branches = [-250, -165, -90, 0, 90, 165, 250];
      branches.forEach((bx, idx) => {
        const sway = Math.sin(t * 2 + idx) * 7;
        ctx.beginPath();
        ctx.moveTo(cx, H - 38);
        ctx.bezierCurveTo(cx, H / 2 + 20, cx + bx * 0.45, H / 2 - 20, cx + bx + sway, 46 + Math.abs(bx) * 0.14);
        ctx.stroke();
      });

      // Loki horned crown silhouette at the base holding the timelines
      ctx.shadowColor = '#ffd86b';
      ctx.shadowBlur = 12;
      ctx.fillStyle = '#0e3b26';
      ctx.strokeStyle = '#ffd86b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, H - 50, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Loki horns
      ctx.beginPath();
      ctx.moveTo(cx - 10, H - 62);
      ctx.quadraticCurveTo(cx - 26, H - 82, cx - 18, H - 96);
      ctx.moveTo(cx + 10, H - 62);
      ctx.quadraticCurveTo(cx + 26, H - 82, cx + 18, H - 96);
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.fillStyle = '#ffe9a8';
      ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('LOKI SOSTENIENDO LAS RAMAS DEL MULTIVERSO', cx, H - 14);
      ctx.fillStyle = '#7dffbe';
      ctx.fillText('TIERRA-616 · TIERRA-828 (4F) · X-MEN · INFINITAS RAMAS', cx, 50);
      ctx.restore();
    }

    function drawIncursionScene(t) {
      const W = canvas.width;
      const H = canvas.height;
      drawBackground(t, '220, 68, 55');

      const cycle = 0.5 + 0.5 * Math.sin(t * 1.4 - Math.PI / 2);
      const offset = 165 - cycle * 95;
      const cx = W / 2;
      const cy = H / 2 + 4;

      if (cycle > 0.62) {
        const ringR = 25 + ((t * 95) % 140);
        ctx.strokeStyle = `rgba(54, 217, 140, ${Math.max(0, 1 - ringR / 165)})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Left Earth
      ctx.save();
      ctx.shadowColor = '#56ccf2';
      ctx.shadowBlur = 24;
      const g1 = ctx.createRadialGradient(cx - offset - 15, cy - 15, 8, cx - offset, cy, 58);
      g1.addColorStop(0, '#8fe3ff');
      g1.addColorStop(1, '#154d70');
      ctx.fillStyle = g1;
      ctx.beginPath();
      ctx.arc(cx - offset, cy, 56, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Right Earth
      ctx.save();
      ctx.shadowColor = '#36d98c';
      ctx.shadowBlur = 24;
      const g2 = ctx.createRadialGradient(cx + offset + 15, cy - 15, 8, cx + offset, cy, 58);
      g2.addColorStop(0, '#72ffb8');
      g2.addColorStop(1, '#125438');
      ctx.fillStyle = g2;
      ctx.beginPath();
      ctx.arc(cx + offset, cy, 56, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (cycle > 0.7) {
        ctx.save();
        ctx.shadowColor = '#fff';
        ctx.shadowBlur = 26;
        ctx.fillStyle = '#eafff4';
        ctx.beginPath();
        ctx.arc(cx, cy, 11 + Math.sin(t * 16) * 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.fillStyle = '#ffe5b4';
      ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('TIERRA-616 (Vengadores)', cx - offset, cy + 78);
      ctx.fillText('OTRO UNIVERSO (Variantes)', cx + offset, cy + 78);
      ctx.fillStyle = '#ff7b7b';
      ctx.font = '800 14px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('⚠️ INCURSIÓN: CHOQUE DE REALIDADES', cx, 52);
    }

    function drawAvengersScene(t) {
      drawBackground(t, '59, 130, 246');
      const xs = [115, 292, 468, 645];
      drawCapSam(xs[0], 145, t);
      drawThor(xs[1], 145, t);
      drawShuriPanther(xs[2], 145, t);
      drawDoctorStrange(xs[3], 145, t);
    }

    function drawF4Scene(t) {
      drawBackground(t, '56, 189, 248');
      const xs = [115, 292, 468, 645];
      drawReed(xs[0], 145, t);
      drawSue(xs[1], 145, t);
      drawJohnny(xs[2], 145, t);
      drawThing(xs[3], 145, t);
    }

    function drawThunderboltsScene(t) {
      drawBackground(t, '234, 179, 8');
      const xs = [115, 292, 468, 645];
      drawYelena(xs[0], 145, t);
      drawBucky(xs[1], 145, t);
      drawRedGuardian(xs[2], 145, t);
      drawSentry(xs[3], 145, t);
    }

    function drawXmenScene(t) {
      drawBackground(t, '250, 204, 21');
      const xs = [115, 292, 468, 645];
      drawProfX(xs[0], 145, t);
      drawMagneto(xs[1], 145, t);
      drawCyclops(xs[2], 145, t);
      drawWolverine(xs[3], 145, t);
    }

    function drawDoomScene(t) {
      const W = canvas.width;
      const H = canvas.height;
      drawBackground(t, '25, 195, 115');

      const cx = W / 2;
      const cy = H / 2 + 10;
      const pulse = 0.5 + 0.5 * Math.sin(t * 3.5);

      ctx.save();
      for (let i = 0; i < 3; i++) {
        const r = 72 + i * 24 + Math.sin(t * 2.5 + i) * 6;
        ctx.strokeStyle = `rgba(54, 217, 140, ${0.34 - i * 0.09})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Faint red-gold Iron Man echo on left vs emerald Doom energy on right
      ctx.fillStyle = 'rgba(239, 68, 68, 0.14)';
      ctx.beginPath();
      ctx.arc(cx - 190, cy, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.55)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = '#fde68a';
      ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('ANTES: IRON MAN', cx - 190, cy - 4);
      ctx.fillStyle = '#fca5a5';
      ctx.fillText('(Robert Downey Jr.)', cx - 190, cy + 14);

      ctx.fillStyle = 'rgba(54, 217, 140, 0.16)';
      ctx.beginPath();
      ctx.arc(cx + 190, cy, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(54, 217, 140, 0.65)';
      ctx.stroke();
      ctx.fillStyle = '#7dffbe';
      ctx.fillText('AHORA: DR. DOOM', cx + 190, cy - 4);
      ctx.fillStyle = '#d1fae5';
      ctx.fillText('Magia + Ciencia', cx + 190, cy + 14);

      // Hood silhouette
      ctx.fillStyle = '#0c4028';
      ctx.strokeStyle = '#36d98c';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 90);
      ctx.bezierCurveTo(cx + 78, cy - 70, cx + 84, cy + 48, cx + 64, cy + 90);
      ctx.lineTo(cx - 64, cy + 90);
      ctx.bezierCurveTo(cx - 84, cy + 48, cx - 78, cy - 70, cx, cy - 90);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Brushed steel Doom mask
      const metal = ctx.createLinearGradient(cx - 42, cy - 55, cx + 42, cy + 55);
      metal.addColorStop(0, '#cfd8dc');
      metal.addColorStop(0.5, '#78909c');
      metal.addColorStop(1, '#455a64');
      ctx.fillStyle = metal;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 58);
      ctx.lineTo(cx + 42, cy - 36);
      ctx.lineTo(cx + 36, cy + 36);
      ctx.lineTo(cx, cy + 62);
      ctx.lineTo(cx - 36, cy + 36);
      ctx.lineTo(cx - 42, cy - 36);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#eceff1';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Glowing emerald eyes
      ctx.shadowColor = '#39ff9c';
      ctx.shadowBlur = 14 + pulse * 10;
      ctx.fillStyle = '#7dffbe';
      ctx.beginPath();
      ctx.moveTo(cx - 28, cy - 12);
      ctx.lineTo(cx - 8, cy - 6);
      ctx.lineTo(cx - 12, cy - 1);
      ctx.lineTo(cx - 26, cy - 4);
      ctx.closePath();
      ctx.moveTo(cx + 28, cy - 12);
      ctx.lineTo(cx + 8, cy - 6);
      ctx.lineTo(cx + 12, cy - 1);
      ctx.lineTo(cx + 26, cy - 4);
      ctx.closePath();
      ctx.fill();

      // Mask mouth vents
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#1b262c';
      ctx.lineWidth = 2.5;
      for (let vx = -18; vx <= 18; vx += 9) {
        ctx.beginPath();
        ctx.moveTo(cx + vx, cy + 22);
        ctx.lineTo(cx + vx, cy + 40);
        ctx.stroke();
      }

      ctx.fillStyle = '#b7ffda';
      ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('VICTOR VON DOOM · EL SEÑOR DE LATVERIA', cx, H - 10);
      ctx.restore();
    }

    function drawRecapScene(t) {
      const W = canvas.width;
      const H = canvas.height;
      drawBackground(t, '230, 184, 101');

      const steps = [
        { x: 105, icon: '❤️‍🔥', title: 'ENDGAME', sub: 'Legado Tony', color: '#ff6b6b' },
        { x: 285, icon: '🌿', title: 'LOKI', sub: 'Multiverso', color: '#36d98c' },
        { x: 465, icon: '🚀', title: '4F + TB*', sub: 'Se cruzan', color: '#56ccf2' },
        { x: 648, icon: '💚', title: 'DOOMSDAY', sub: 'Batalla final', color: '#ffd86b' },
      ];

      ctx.strokeStyle = 'rgba(230, 184, 101, 0.5)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(105, H / 2);
      ctx.lineTo(648, H / 2);
      ctx.stroke();

      steps.forEach((c, i) => {
        const bob = Math.sin(t * 2.5 + i * 1.2) * 5;
        const y = H / 2 + bob;
        ctx.save();
        ctx.shadowColor = c.color;
        ctx.shadowBlur = 14;
        ctx.fillStyle = '#0f1c18';
        ctx.strokeStyle = c.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(c.x - 68, y - 50, 136, 100, 14);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        ctx.font = '24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(c.icon, c.x, y - 12);
        ctx.fillStyle = c.color;
        ctx.font = '800 13px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(c.title, c.x, y + 14);
        ctx.fillStyle = '#e6eee9';
        ctx.font = '500 11px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(c.sub, c.x, y + 32);
      });
    }

    function drawFinaleScene(t) {
      const W = canvas.width;
      const H = canvas.height;
      drawBackground(t, '34, 210, 130');

      const cx = W / 2;
      const cy = H / 2;
      ctx.save();
      for (let i = 0; i < 46; i++) {
        const a = (i / 46) * Math.PI * 2 + t * 1.8;
        const r = 78 + Math.sin(t * 4 + i) * 5;
        const x = cx + Math.cos(a) * r * 1.7;
        const y = cy + Math.sin(a) * r * 0.85;
        ctx.fillStyle = i % 2 === 0 ? '#ffd86b' : '#36d98c';
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(x, y, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      ctx.save();
      ctx.shadowColor = '#36d98c';
      ctx.shadowBlur = 20;
      ctx.fillStyle = '#e8fff4';
      ctx.font = '700 36px "Cormorant Garamond", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('AVENGERS: DOOMSDAY', cx, cy - 6);
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#ffd86b';
      ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('🍿 NOS VAMOS AL CINE JUNTITOS 💗', cx, cy + 28);
      ctx.restore();
    }

    function loop(ts) {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      sceneTime += dt;

      const slide = SLIDES[currentIdx];
      if (autoPlay && !slide.isFinale) {
        autoProgress += dt;
        updateProgressBars();
        if (autoProgress >= SLIDE_DURATION) {
          goToSlide(currentIdx + 1);
        }
      }

      if (slide.scene === 'lokiTree') drawLokiTreeScene(sceneTime);
      else if (slide.scene === 'incursion') drawIncursionScene(sceneTime);
      else if (slide.scene === 'avengers') drawAvengersScene(sceneTime);
      else if (slide.scene === 'f4') drawF4Scene(sceneTime);
      else if (slide.scene === 'thunderbolts') drawThunderboltsScene(sceneTime);
      else if (slide.scene === 'xmen') drawXmenScene(sceneTime);
      else if (slide.scene === 'doom') drawDoomScene(sceneTime);
      else if (slide.scene === 'recap') drawRecapScene(sceneTime);
      else drawFinaleScene(sceneTime);

      rafId = requestAnimationFrame(loop);
    }

    renderSlideContent();
    rafId = requestAnimationFrame(loop);

    return function destroy() {
      if (rafId) cancelAnimationFrame(rafId);
    };
  };
})();
