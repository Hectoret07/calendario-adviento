/**
 * CONFIGURACIÓN PERSONALIZABLE DE TU CALENDARIO DE ADVIENTO
 * ---------------------------------------------------------
 * Puedes editar fácilmente los textos, los nombres, los vales y las rutas de las fotos.
 * Las fotos se guardan en la carpeta: assets/fotos/
 */
window.ADVENT_CONFIG = {
  // Año del calendario (2026)
  year: 2026,
  // Título principal
  title: 'Super calendario de adviento para mi amorchitoooo',
  // Subtítulo debajo del título
  subtitle:
    'Bueno amooor, another surprise eh, esto si que me ha costado bastante eh, pero vale muchisimo la penaaa',
  // Firma al pie de la página
  signature: 'Para la mejor novia del mundooo 💗💗💗',
  // Tu número de WhatsApp con prefijo de país (sin + ni espacios, ej: '34612345678')
  whatsappPhone: '34622386890',
  // Fotos para el menú de bienvenida antes de entrar al calendario
  welcomePhotos: [
    { src: 'assets/fotos/portada-1.jpg', caption: 'Dias super guays en el brosquiiiil 💗' },
    { src: 'assets/fotos/portada-2.jpg', caption: 'Siempre juntos, amorchitooo 💗' },
    { src: 'assets/fotos/portada-3.jpg', caption: 'Recordemos madrid amooor ☀️' },
    { src: 'assets/fotos/portada-4.jpg', caption: 'Super Graduaciiioooon 💐💗' },
  ],
};

/**
 * LOS 24 DÍAS
 * Tipos disponibles:
 * - "letter"    -> Carta o mensaje romántico
 * - "voucher"   -> Vale / cupón canjeable
 * - "photo"     -> Foto estilo Polaroid con recuerdo (usa imageUrl)
 * - "quiz"      -> Minijuego de pregunta con opciones
 * - "scratch"   -> Tarjeta "Rasca y gana" interactiva
 * - "riddle"    -> Acertijo con pista y respuesta
 * - "challenge" -> Reto bonito del día para hacer juntos
 */
window.ADVENT_DAYS = [
  {
    day: 1,
    icon: '✨',
    type: 'letter',
    title: 'Empieza diciembre, amooorchitooo',
    content:
      'Bueno amoor, pues hoy empieza diciembre ya, que barbaridad lo rápido que pasa el tiempo contigo. Este año, porfin, queria hacer algo diferente, así que durante estos 24 días vas a tener tu propio calendario de advientooo, cada día una sorpresita nueva por aquí: cartitas, fotos nuestras, mimitos y algún que otro juegooo. Te lo digo enserio, estar contigo es lo mejor que me ha pasado en la vida y te mereces esto y muchísimo másss amooorchitoooo. Te quiero muchisimooooo 💗💗💗',
    note: 'Nada de hacer trampas intentando abrir los demás días antes de hora ehhh JAJSJA 💗, que te conozcooo',
  },
  {
    day: 2,
    icon: '🎟️',
    type: 'voucher',
    title: 'Planazo a tu gustoo 💗',
    content:
      'Amooorchitoooo, si activas este vale, puedes escoger el plan que mas te apetezca hacer, y yo tendre que acatarlo sin rechistaaar jijij, te quiero muchisimooo 💗',
    voucherTitle: 'Vale por lo que mas te apetezca',
    voucherDesc: 'Tu eliges el plan, y sea lo que sea, yo lo hagoo 💗',
  },
  {
    day: 3,
    icon: '📸',
    type: 'photo',
    title: 'Una de nuestras fotos más bonitas amorchitooo',
    imageUrl: 'assets/fotos/dia-3.jpg',
    caption: 'De mis fotos favoritas contigooo 💗',
    content:
      'Buah amor, mira que nos divertimos este dia eh, me acuerdo que habia una carretera cortada, y por eso tuvimos que dar una vuelta historica JASJJAS, pero valio muchisimo la pena la verdad te lo digo, yo creo que es la mejor ruta en moto que he hecho nunca, te quiero muchisisiiiimoooo amoooooorchitooooo 💗💗💗💗.',
  },
  {
    day: 4,
    icon: '🧩',
    type: 'quiz',
    title: 'Mini Quiz para mi amorchito',
    content: 'A ver a ver si aciertas esta a la primera eh, que es facilísima:',
    question: '¿Quién tiene siempre razón de los dooos amooorchitooo (aunque tú digas que no)?',
    options: [
      'Héctor, claramente (siempre tengo razón JAJSJA)',
      'Tú, pero porque estoy obligado a obecerte JAJSJA',
      'Tú, pero solo porque te quiero muchísimoooo y siempre quiero hacerte casoo porque eres la mejooooor 💗💗💗💗',
    ],
    correctIndex: 2,
    successMsg: 'Siii tonti, al final siempre ganas tú porque te quiero demasiadooo JAJSJA 💗',
  },
  {
    day: 5,
    icon: '🪙',
    type: 'scratch',
    title: 'Rasca y gana navideñooo',
    content: 'Vengaaa amorchitooo, rasca la tarjeta dorada con el dedo o el ratón a ver qué te toca hoy:',
    prize: '💆‍♀️ Vale por un masaje súper relajante de 20 minutazos (sin quejarme nada de que me duelen las manos JAJSJA)',
  },
  {
    day: 6,
    icon: '🕯️',
    type: 'challenge',
    title: 'Reto del día: 3 cositas',
    content:
      'Vaaa amor, reto fácil de hoy: cuando nos veamos hoy (o por WhatsApp), nos tenemos que decir 3 cosas que nos encantan del otro y que a veces se nos olvida decirnos. Y sin ponerse vergonzosa ehhh.',
    challengeBtn: 'Okiiis, reto aceptado 💗',
  },
  {
    day: 7,
    icon: '🎮',
    type: 'riddle',
    title: 'Acertijo del día 7',
    content: 'A ver si sacas este acertijo a la primera, amoooor:',
    note: 'Pista: el juego al que más juegas amoooor 😉',
    riddleQuestion:
      'Si para ganar has de acertar, para perder no has de acertar, si ganas, te recompensaré, y si pierdes te enfadarás, ¿qué juego soy?',
    acceptedAnswers: ['fortnite', 'fornite'],
    revealText: '¡Fortnite! 🎮💗',
  },
  {
    day: 8,
    icon: '💌',
    type: 'letter',
    title: 'Quiero recordarte una cosa amor...',
    content:
      'Amooooorchitooooo, solo queria recordarte hoy que eres la chica más guapa, cariñosa y divertida que conozco. Me encantas estés como estés: súper arreglada para salir, o en casa con mi camiseta sin maquillar y despeinada. Me flipa tenerte en mi vida y poder apoyarte en todo, saques las notas que saques y pase lo que pase, siempre voy a estar aquí contigo.',
    note: 'te quiero muchisimooooo amorchiiiitoooo, eres la mejoooor💗💗💗💗',
  },
  {
    day: 9,
    icon: '💌',
    type: 'letter',
    title: 'Perdón, amor...',
    content:
      'Hola amor, esto es muy improvisado, pero necesito hablar contigo, muy seriamente, de verdad, estoy muy arrepentido por todo lo que ha pasado, por eso quiero pedirte perdon amor, de verdad, quiero que sepas, que todo lo que hago es por nosotros, por nuestro futuro, por nuestra relación, pero a lo mejor deberia de empezar a hablar contigo mis planes, y no querer que todo sea sorpresa, porque al final se está viendo que estas cosas pocas veces salen bien, entonces amor, solo queria pedirte que me perdones de verdad, estoy muy arrepentido de lo que ha pasado estos dos dias de verdad, perdon amor.',
    note: 'Te quiero muuchiiisiiiimooooo💗💗💗💗',
  },
  {
    day: 10,
    icon: '🧟',
    type: 'zombies',
    targetRound: 5,
    missionTitle: 'Misión Secreta · Modo Zombis 🧟',
    title: '¡Felices 1 año y 7 meses, amoooor!',
    imageUrl: 'assets/fotos/dia-10.jpg',
    caption: '19 meses ya contigooo, qué barbaridad 💗💗💗',
    // Fotos para la ronda bonus (solo fotos ya vistas en el calendario + nuevas exclusivas del bonus)
    bonusPhotos: [
      { src: 'assets/fotos/bonus-1.jpg' },
      { src: 'assets/fotos/bonus-2.jpg' },
      { src: 'assets/fotos/bonus-3.jpg' },
      { src: 'assets/fotos/bonus-4.jpg' },
      { src: 'assets/fotos/bonus-5.jpg' },
      { src: 'assets/fotos/bonus-6.jpg' },
      { src: 'assets/fotos/bonus-7.jpg' },
      { src: 'assets/fotos/bonus-8.jpg' },
      { src: 'assets/fotos/bonus-9.jpg' },
      { src: 'assets/fotos/bonus-10.jpg' },
      { src: 'assets/fotos/bonus-11.jpg' },
      { src: 'assets/fotos/portada-1.jpg' },
      { src: 'assets/fotos/portada-2.jpg' },
      { src: 'assets/fotos/portada-3.jpg' },
      { src: 'assets/fotos/portada-4.jpg' },
      { src: 'assets/fotos/dia-3.jpg' },
    ],
    content:
      'Madre mía amorchitooo, 10 de diciembre ya… ¡1 año y 7 meses juntos! Ya no queda nada para los dos años eh. Te lo digo de verdad, estos meses contigo han sido los mejores de mi vida. Hemos reído muchísimo, hemos superado tonterías y cada día me gustas más. Ojalá seguir sumando meses y años así para siempre contigooo, porque para mi tu eres la personita mas importante en mi vida amor, de verdad te lo digo, cuando estoy contigo, noto una sensación de paz increible amor, de verdad, cuando digo que eres lo mejor que me ha pasado en la vida no exagero amor, te quiero muchisisisisimooooo amorchitooooo 💗💗💗💗',
    note: 'Vas a flipar con la sorpresa que te voy a dar en persona jejej',
  },
  {
    day: 11,
    icon: '👙',
    type: 'challenge',
    title: 'Reto: Desnudos en el Brosquil',
    content:
      'Hoy vamos a estar todo el rato en ropa interior en el brosquil, tranquila, que no vamos a tener frio, vamos a poner la calefacción a topeeeee, y vamos a estar con mantitaaas, no se puede decir que no JAJSJSAJ',
    challengeBtn: 'Acepto el reto 😏💗',
  },
  {
    day: 12,
    icon: '🎬',
    type: 'ticket',
    title: 'Entrada de cine VIP 🎬',
    content:
      'Hoy tienes reservadas tus entradas para la mejor sesión del mundo, con palomitas, mimos y la peli que tú elijas amooorchitooo 💗',
    ticketBrand: 'CINE AMORCHITO · ADMIT TWO',
    ticketMovie: 'Sesión Privada Juntitos',
    ticketRoom: 'Sala de mi corazón',
    ticketRow: '10',
    ticketSeats: '1 y 2',
    ticketExtras: 'Incluye palomitas, Coca-Cola y abrazos ilimitados 🍿💗',
  },
  {
    day: 13,
    icon: '🪙',
    type: 'scratch',
    title: 'Otro rasca y gana para tiii',
    content: 'A ver qué suerte tienes hoy amoorchitooo, rasca aquiiii:',
    prize: '🍫 Vale por tu dulce favorito: chocolate, helado, McFlurry o chuches amooooorchitoooo, cuando tu me lo digaaaas 💗💗💗💗',
  },
  {
    day: 14,
    icon: '💌',
    type: 'letter',
    title: 'Me encantas demasiado',
    content:
      'A veces me quedo mirándote y flipo de la suerte que tengo de salir con la mejor novia del mundo, osea, contigooo. Me encanta cuando nos quedamos hablando hasta súper tarde, cuando me mandas mil TikToks y te enfadas si tardo dos segundos en contestarlos JAJSJA, y como siempre me sacas una sonrisa, aunque tu dia no haya sido el mejor, es por eso por lo que me encantas amor, y de verdad te lo digo que he tenido mucha suerte, estoy muy agradecido con la vida amor, por darme la oportunidad de estar contigo 💗💗💗💗',
    note: 'Eres mi persona favorita y eso no va a cambiar nunca, amorchitooooo, te quiero muchisimoooooo💗💗💗💗',
  },
  {
    day: 15,
    icon: '📱',
    type: 'quiz',
    title: 'Pregunta súper seria',
    content: 'Responde con total sinceridad eh amorchitooo:',
    question: '¿Qué pasa si estoy en casa y me mandas 15 TikToks seguidos?',
    options: [
      'Los ignoro (imposible, me bloqueas al minuto JAJSJA)',
      'Me pongo a verlos y te contesto a todos uno por uno',
      'Me río muchísimo y te mando otros 15 de vuelta diciendo "nosotros"',
    ],
    correctIndex: 2,
    successMsg: 'Literaaal JAJSJA y aun así me dices que no te hago caso en TikTok tonti 💗',
  },
  {
    day: 16,
    icon: '🎟️',
    type: 'voucher',
    title: 'Vale comodín de mimos',
    content:
      'Este vale te sirve para cualquier dia que estes cansadita amoooor, si lo usas tendre que estar todo el rato super hiper mimosoooo, y te dare muchisimos abracitos y todo lo que quieras amoooorchitoooo, te quiero muchisimoooo 💗💗💗💗',
    voucherTitle: 'Comodín Anti-Estrés',
    voucherDesc: 'Incluye mimos infinitos, abrazos largos, besitos y cero agobios. Uso inmediato 💗',
  },
  {
    day: 17,
    icon: '⚡',
    type: 'doomsday',
    title: 'Guía animada · Avengers: Doomsday 🎬',
    content: '',
    ticketBtnText: '¡Siii, vamos a ver Doomsday! 💬💚',
    ticketWhatsAppMsg:
      '¡Amoooor! 💚🎬 ¡Ya me he visto la guía animada del Día 17 y estoy lista para ir a ver Avengers: Doomsday juntitos! 🍿⚡',
  },
  {
    day: 18,
    icon: '📸',
    type: 'photo',
    title: 'La mas guapaaa',
    imageUrl: 'assets/fotos/dia-17.jpg',
    caption: 'La chica más guapa del mundo entero 💗',
    content:
      'No sé si tú te das cuenta, pero cuando pones esa carita pfff, es que no puedo amooorchitooo. Guárdate siempre esta foto amoooor porque sales increíble.',
  },
  {
    day: 19,
    icon: '💌',
    type: 'letter',
    title: 'Siempre contigo, mi vida',
    content:
      'Quería aprovechar el día 19 para decirte que estoy súper orgulloso de ti. De todo lo que te esfuerzas con las clases, los exámenes, y en todo lo que haces. Ya sabes que a veces soy un cabezón y me equivoco en tonterías, pero quiero que tengas clarísimo que voy a luchar por estar contigo siempre, cueste lo que cueste.',
    note: 'Tú puedeeees con todo amorchitooo, y aquí me tienes siempreeeee, te quiero muchisisisimooooo amooor 💗',
  },
  {
    day: 20,
    icon: '✈️',
    type: 'challenge',
    title: 'Reto: Planes y viajes 2027',
    content:
      'Vengaaa amor, que se acaba el año: piensa 3 sitios a los que quieras viajar conmigo o 3 planazos que tengamos que hacer si o si en 2027 y me los dices hoy.',
    challengeBtn: '¡Apuntado! A por 2027 ✈️💗',
  },
  {
    day: 21,
    icon: '🪙',
    type: 'scratch',
    title: 'Último rasca y gana del calendario',
    content: 'Ya no queda nada para Nochebuena amoorchitooo… ¡rasca aquí!',
    prize: '🚗 Vale por una cita sorpresa completa (yo conduzco, yo organizo todo y tú solo disfrutas 💗)',
  },
  {
    day: 22,
    icon: '📸',
    type: 'photo',
    title: 'El mejor equipo',
    imageUrl: 'assets/fotos/dia-22.jpg',
    caption: 'Tú y yo contra el mundo si o si 💗',
    content:
      'Contigo todo es mucho mejor, de verdad. Gracias por aguantar mis tonterías, por hacerme reír tanto y por hacerme sentir tan feliz cada día.',
  },
  {
    day: 23,
    icon: '🎟️',
    type: 'voucher',
    title: 'Vale por un deseo libre',
    content:
      'Mañana ya es Nochebuena, así que el penúltimo día viene con el vale más top de todos.',
    voucherTitle: 'Deseo Libre para Mi Amorchito',
    voucherDesc: 'Pide lo que tú quieras: un plan, un capricho o que te haga caso en absolutamente todo un día entero JAJSJA 💗',
  },
  {
    day: 24,
    icon: '🎁',
    type: 'letter',
    title: '¡Feliz Nochebuena, amoooorchitoooo!',
    content:
      'Bueno amoor, pues llegamos al día 24 ya!! Espero que te haya gustado muchísimo este calendario y que te haya sacado una sonrisa cada mañana de diciembre. Te lo digo con todo el corazón: eres lo mejor que tengo, te quiero muchísimo y espero pasar todas las Navidades de mi vida contigooo. ¡Feliz Navidad mi vidaaa, te quiero muchisisisismooooo eres la mejoooor!',
    note: 'PD: espero que disfrutes de tu super regalitooooo 💗💗💗',
  },
];
