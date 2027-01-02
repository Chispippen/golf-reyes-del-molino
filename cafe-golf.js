// Golf Reyes del Molino — Café Golf 3D (Club de Golf El Molino, León, Gto.)
// - Hoyos largos reales (incl. hoyos en forma de L con vacío '.' = Out of Bounds si cortas recto)
// - Desniveles y montañitas en el fairway ('1','2','3','V') con física real de pendiente (green 'P' plano)
// - Bola mate con hoyitos y Pinus torreyana 2x, árboles frondosos, agua azul intenso, -60% en arena, putt <3 cuadros

(() => {
  const RECORDS_KEY = 'golf_reyes_molino_cafe_records_v1';
  const BOSQUE_RECORDS_KEY = 'golf_reyes_molino_bosque_records_v1';
  let currentCourseId = 'molino'; // 'molino' | 'bosque'
  function getActiveHoles() {
    return currentCourseId === 'bosque' && Array.isArray(window.EL_BOSQUE_3D_HOLES)
      ? window.EL_BOSQUE_3D_HOLES
      : EL_MOLINO_3D_HOLES;
  }
  function getCourseLabel() {
    return currentCourseId === 'bosque' ? 'El Bosque' : 'El Molino';
  }
  function getRecordsStorageKey() {
    return currentCourseId === 'bosque' ? BOSQUE_RECORDS_KEY : RECORDS_KEY;
  }

  // 18 Hoyos 3D inspirados en Club de Golf El Molino (León, Gto.)
  // Leyenda extra: 'A' = Trampa de arena LEVANTADA | 's' = Trampa chiquita | 'L' = Fairway un piso abajo (-0.55)
  const EL_MOLINO_3D_HOLES = [
    {
      // Hoyo 1 (Par 4 · 416 yds): Fairway MÁS ANGOSTO, trampas LEVANTADAS ('A') en caída y green con trampa izq.
      num: 1, par: 4, yards: 416, si: 17, zone: 'Par 4 · 416 yds',
      grid: [
        '...GPPPP...',
        '..AGPPPP...',
        '..AGPPPP...',
        '...G1GG....',
        '...G1AA....',
        '...GAA1....',
        '...G1AA....',
        '...G121T...',
        '...G1GG....',
        '..TGVGGG...',
        '..TG1GGG...',
        '...GGGGG...',
        '...GGBGG...',
        '....GGG....'
      ]
    },
    {
      // Hoyo 2 (Par 5 · 569 yds · GRAN L HACIA LA IZQUIERDA CON DESNIVEL MARCADO):
      // Salida y 1er fairway MUCHO MÁS ALTO ('2'/'3' arriba a la derecha) que el 2do fairway abajo ('L');
      // 3 golpes reales, MUCHAS trampas izq. + letrero "Torreón" en la más a la izquierda, río largo hasta el green
      num: 2, par: 5, yards: 569, si: 9, zone: 'Par 5 en L · Desnivel y Río',
      teeElev: 1.05,
      grid: [
        '.WSPPPPGG........',
        '.WSPPPPGG........',
        '.WSPPPPGG........',
        '.WLLLLLLG........',
        '.WLLLLLLGG.......',
        '..WLLLLLLGG......',
        '...WLLLLLLGG.....',
        '....WLLLLLLGG....',
        '.....WLLLLLLGG...',
        '......WLLLLLLGG..',
        '.......WLLL1221..',
        '......sWLL23322..',
        '.....ssWss23322..',
        '.....sssss23322..',
        '......ssss23322..',
        '.......sss23322..',
        '........ss23322..',
        '........s223322..',
        '.........223322..',
        '.........2B332R..',
        '..........2222R..'
      ]
    },
    {
      // Hoyo 3 (Par 4 · 325 yds): Fairway muy angosto entre río angosto a la IZQUIERDA y lago a la DERECHA que cubre el green;
      // Trampas atrás del green, green más grande con entrada SOLO por la IZQUIERDA
      num: 3, par: 4, yards: 325, si: 11, zone: 'Par 4 · Río Izq. y Lago Der.',
      grid: [
        '....SSSSSS...',
        '..GGSSPPPPW..',
        '.GGGGPPPPPWW.',
        '.WGG1PPPPWWW.',
        '.WG12GWWWWWW.',
        '.WG11GWWWWWW.',
        '.WG12GWWWWW..',
        '.WGG1GWWWW...',
        '.WGGGGWWW....',
        '..WGG1GGW....',
        '..WGGGGGG....',
        '...WGGGBG....',
        '....GGGGG....'
      ]
    },
    {
      // Hoyo 4 (Par 3 · 159 yds): Par 3 con green elevado más grande y protegido por muchas trampas de arena
      num: 4, par: 3, yards: 159, si: 15, zone: 'Par 3 · Green Alto y Trampas',
      greenElev: 0.42,
      grid: [
        '.GSSSSSG..',
        '.SPPPPS...',
        '.APPPPA...',
        '.SPPPPS...',
        '.GGSASG...',
        '.GG1SSAG..',
        '.G121SSG..',
        '.G1GGWWW..',
        '.GGGGWWW..',
        '.GGGBWWW..',
        '..GGGWW...'
      ]
    },
    {
      // Hoyo 5 (Par 4 · 441 yds · Hcp 1 · MÁS LARGO, MÁS ANGOSTO Y PELIGRO REAL CON LOS COCHES):
      // Imposible llegar de 1 tiro: salida muy alta ('D' = 2.35), fairway súper angosto pegado a la calle ('CC' = OB)
      // con coches a los que se les sale una llanta, cae una polvera o se rompe el vidrio si les pegas!
      num: 5, par: 4, yards: 441, si: 1, zone: 'Hcp 1 · Largo, Angosto y Coches OB',
      teeElev: 2.35,
      greenElev: 0.55,
      grid: [
        'WWGPPPPCC',
        'WWGPPPPCC',
        'WWGPPPPCC',
        'WWWWWWWCC',
        'WWWG1GGCC',
        'WWWG12GCC',
        'WWWG1GGCC',
        'WWWG21GCC',
        'WWWG1GGCC',
        'WWWG12GCC',
        'WWWG1GGCC',
        'WWWG21GCC',
        'WWGG1GGCC',
        'WWG333GCC',
        'WWGHHHGCC',
        'WWGDDDGCC',
        'WWGDBDGCC',
        'WWGDDDGCC',
        'WWGHHHGCC'
      ]
    },
    {
      // Hoyo 6 (Par 4 · 435 yds): Río pasando por toda la izq. ('WW'), al principio a la der. edificio BLANCO alto alto
      // y después edificio CAFÉ (ambos con ventanas y balcones), y declive continuo de derecha a izquierda a partir de los edificios
      num: 6, par: 4, yards: 435, si: 7, zone: 'Par 4 · Edificios Der., Río Izq. y Declive',
      grid: [
        'WWPPPPSS',
        'WWPPPPSS',
        'WWPPPPSS',
        'WWGGGGEE',
        'WWGGGGEE',
        'WWGGGGEE',
        'WWGGGGEE',
        'WWGGGGE.',
        'WWGGGGE.',
        'WWGGGGE.',
        'WWGGGGE.',
        'WWGGGGE.',
        'WWGGGGE.',
        'WWGGBGG.',
        'WWGGGGG.'
      ]
    },
    {
      // Hoyo 7 (Par 4 · 415 yds · Hcp 3 · MÁS ANGOSTO Y GREEN ARRIBA DE UNA MONTAÑITA DE PASTO):
      // Tee 1 piso arriba ('U'), fairway más angosto con trampas al centro, subida ('2','3') hacia green en la cima ('greenElev: 1.35')
      num: 7, par: 4, yards: 415, si: 3, zone: 'Hcp 3 · Angosto y Green en Montaña',
      teeElev: 0.55,
      greenElev: 1.35,
      grid: [
        'TTTTTTTTTTT',
        'TTSSSSSSTTT',
        '..TGPPPGT..',
        '...GPPPG...',
        '...G333G...',
        '...G232G...',
        '...G121G...',
        '...GSAAG...',
        '...GS1SG...',
        '...G1ASG...',
        '...GG1GG...',
        '...GSS1G...',
        '...GAA1G...',
        '...G121G...',
        '...GG1GG...',
        '...GUUUG...',
        '...GUBUG...',
        '...GUUUG...'
      ]
    },
    {
      // Hoyo 8 (Par 3 · 185 yds): Par 3 cruzando un río angosto ('W') antes del green de 2 pisos más compacto ('Q' + 'P')
      // con trampa de arena pegada del lado izquierdo del green
      num: 8, par: 3, yards: 185, si: 5, zone: 'Par 3 · Río y Green 2 Pisos',
      twoTierGreen: true,
      grid: [
        '.GGQQQGGG.',
        '.SSQQQGGG.',
        '.SSPPPGGG.',
        '.SSPPPGGG.',
        'WWWWWWWWWW',
        '.GG1111GG.',
        '.GGGGGGGG.',
        '.GGGBGGGG.',
        '..GGGGGG..'
      ]
    },
    {
      // Hoyo 9 (Par 5 · 513 yds · TRAMPA CENTRAL ANTES DEL GREEN + BAJADOTOTA DERECHA CON TRAMPAS CUBRIENDO EL GREEN):
      // Imposible llegar de 2 golpes por la longitud + gran trampa central antes del green;
      // del lado derecho del green hay una bajada muy pronunciada ('3','2','E') con trampas de arena ('S','A') cubriendo el green!
      num: 9, par: 5, yards: 513, si: 13, zone: 'Par 5 · Trampa Centro y Bajadota Der.',
      grid: [
        '.WGPPPPAS33E',
        '.WGPPPPSA33E',
        '.WGPPPPAS23E',
        '.WGG11GGS23E',
        '.WGGSSAG22EE',
        '.WGGASSG12EE',
        '.WGGSSAG1EEE',
        '.WGG121GGEE.',
        '.WGG11GGEEE.',
        '.WGGG1GGEEE.',
        '.WGG12GGEEE.',
        '.WGG11GGEEE.',
        '.WGG1GSSAE..',
        '.WGG1GSSAE..',
        '.WGG1GSSAE..',
        '.WGG1GSSAE..',
        '.WGG1GGEEE..',
        '.WGG12GEEE..',
        '.WGG11GEEE..',
        '.WGGGGGEE...',
        '.WGGBGGG....',
        '.WGGGGG.....'
      ]
    },
    {
      // Hoyo 10 (Par 4 · 392 yds · Hcp 6 · DE LOS MÁS COMPLICADOS): Tee 3 pisos arriba ('H'),
      // acantilados OB a la IZQUIERDA ('.' + 'K'), fairway muy angosto con trampa chiquita ('s'),
      // rough derecho inclinado ('E'), green más grande con acantilado + trampa izq. y der.
      num: 10, par: 4, yards: 392, si: 6, zone: 'Hcp 6 · Acantilado 3 Pisos',
      teeElev: 1.5,
      grid: [
        '.KSPPPPSG....',
        '.KSPPPPSGE...',
        '.KSPPPPSGE...',
        '..KG1sGGEE...',
        '...KG1GEE....',
        '...KG1GEEE...',
        '....KG1GEE...',
        '....KG1GEE...',
        '....KG12GE...',
        '....KG23GE...',
        '....KHHHHG...',
        '....KHHBHG...',
        '....KHHHHG...'
      ]
    },
    {
      // Hoyo 11 (Par 5 · 559 yds): Fairway angosto con trampas; 2do tiro con 2 rutas:
      // cruzar acantilado con río angosto ('K'/'W') al fairway izq., o pasillo entre MUCHAS trampas;
      // Green MUY LARGO Y ANGOSTO (más largo y jugable)
      num: 11, par: 5, yards: 559, si: 12, zone: 'Par 5 · 2 Rutas y Green Largo',
      grid: [
        '...GPPPG.......',
        '...GPPPG.......',
        '...GPPPG.......',
        '...GPPPG.......',
        '...GPPPG.......',
        '..GG11GG.......',
        '.GGG1KWGS1SG...',
        '.GGG1KWGSAAG...',
        '.GGG1KWGS1SG...',
        '..GGGKWGSAAG...',
        '....KKWGS1SG...',
        '.....KWGS1SG...',
        '.....KWG11G....',
        '......KWG12G...',
        '......KGS1SG...',
        '......KGG1G....',
        '......KGGGGG...',
        '......KGGBGG...',
        '.......GGGG....'
      ]
    },
    {
      // Hoyo 12 (Par 3 · 165 yds · SUBIDA, GREEN 3 PISOS Y MURO DE PIEDRAS MUY ALTAS ATRÁS):
      // Subida fuerte, muchísimas trampas izq., GREEN DE 3 PISOS ('P'/'Q'/'Z') y muchas piedras MUY ALTAS atrás del green
      num: 12, par: 3, yards: 165, si: 18, zone: 'Par 3 · Subida y Green 3 Pisos',
      greenElev: 0.95,
      twoTierGreen: true,
      tallBackRocks: true,
      grid: [
        'KKKKKKKKKKK',
        '.KKKKKKKKK.',
        '.SSZZZZZZG.',
        '.SSZZZZZZG.',
        '.ASQQQQQQG.',
        '.SSQQQQQQG.',
        '.ASPPPPPPG.',
        '.SSPPPPPPG.',
        '.SS33333GG.',
        '.SS22222GG.',
        '.GG11111GG.',
        '.GGGGGGGGG.',
        '.GGGGGGGGG.',
        '.GGGGBGGGG.',
        '..GGGGGGG..'
      ]
    },
    {
      // Hoyo 13 (Par 5 · 575 yds · MÁS LARGO, TRAMPAS AL CENTRO Y 2 ÁGUILAS VOLANDO BAJO):
      // Salida más atrás (22 filas), trampas de arena metidas al centro del fairway para estorbar tus tiros, viento en contra moderado
      num: 13, par: 5, yards: 575, si: 14, zone: 'Par 5 Largo · Trampas al Centro',
      headwindKmh: 11,
      grid: [
        '...GPPPPGG..',
        '...GPPPPGG..',
        '...GPPPPGG..',
        '..GG121GG...',
        '..GGSSA1G...',
        '..GG1ASGG...',
        '..GGSSA1G...',
        '..GGG121G...',
        '..GGG11GG...',
        '..GG1SS1G...',
        '..GGAS1GG...',
        '..GG1SS1G...',
        '..GGG121G...',
        '..GGG11GG...',
        '..GGSSA1G...',
        '..GG1ASGG...',
        '..GGG11GG...',
        '..GGG1GGG...',
        '..GGGGGGG...',
        '..GGGGGGG...',
        '..GGGBGGG...',
        '...GGGGG....'
      ]
    },
    {
      // Hoyo 14 (Par 4 · 455 yds · Hcp 2 · BAJADA IMPRESIONANTE + VIENTO 15 KM/H A LA DERECHA):
      // Hoyo 14 (Par 4 · 455 yds · Hcp 2 · GRAN BAJADA, ABRE MUCHO A LA DERECHA TRAS 6 CUADROS Y SE UNE AL LAGO + VIENTO ADELANTE Y DERECHA):
      num: 14, par: 4, yards: 455, si: 2, zone: 'Hcp 2 · Gran Bajada y Viento Der.',
      teeElev: 1.85,
      wavyGreen: true,
      fixedWind: { angle: -Math.PI / 4, speedKmh: 12 },
      grid: [
        '.SPPPPPS.......',
        '.SPPPPPS.......',
        '.SPPPPPS.......',
        '.WWWWWWWWWWWWWW',
        '.LLLLGGGGGGGGWW',
        '.LLsGGGGGGGGGWW',
        '.LLG1sGGGGGGGW.',
        '.LLG1sGGGG.....',
        '.LLG1sGG.......',
        '.GG11GG........',
        '.GG22GG........',
        '.GG22GG........',
        '.GG33GG........',
        '.GHHHHGG.......',
        '.GHHBHGG.......',
        '.GHHHHGG.......'
      ]
    },
    {
      // Hoyo 15 (Par 4 · 420 yds · Hcp 4 · FAIRWAY CADA VEZ MÁS ANGOSTO + PANTANO CON PLANTAS Y GARZAS A LA IZQ. DEL GREEN):
      // Fairway se va cerrando más y más conforme se acerca a la bandera; pantano con tules/plantas y garzas del lado izquierdo del green
      num: 15, par: 4, yards: 420, si: 4, zone: 'Hcp 4 · Angosto y Pantano con Garzas',
      greenElev: 0.55,
      fixedWind: { angle: -Math.PI / 4, speedKmh: 10 },
      grid: [
        'WWWWPPPE....',
        'WWWWPPPE....',
        'WWWWPPPE....',
        'WWWWG1EE....',
        'WWWWG2EE....',
        'WWWG1GEE....',
        'WWWG2GEE....',
        'WWGG1GEE....',
        'WWG21GEE....',
        '.WG12GEE....',
        '.WG21GEE....',
        '.WG12GEE....',
        '.WGG1GEE....',
        '.WGG1GGEE...',
        '.WGG1GGEE...',
        '.WGGGGGEE...',
        '.WGGBGGG....',
        '.WGGGGG.....'
      ]
    },
    {
      // Hoyo 16 (Par 3 · 179 yds): Salida 3 pisos arriba ('H'), río más angosto ('W'),
      // green más grande y trampa de arena MUY GRANDE y ondulada del lado izquierdo
      num: 16, par: 3, yards: 179, si: 16, zone: 'Par 3 · 3 Pisos y Gran Trampa',
      teeElev: 1.50,
      grid: [
        '.SSGPPPPG.',
        'ASSSPPPPG.',
        'SASSPPPPG.',
        '.ASSSGGG..',
        '..SSGGGG..',
        'WWWWWWWWWW',
        'WWWWWWWWWW',
        '.G333333G.',
        '.GHHHHHHG.',
        '.GHHBHHHG.',
        '..GHHHHG..'
      ]
    },
    {
      // Hoyo 17 (Par 4 · 455 yds · BAJADA BRUTAL DE SALIDA MUY ALTA):
      // Salida muy alta ('F' = 3.15) con OB ('.') + trampa izq. y montaña der.; bajada brutal hacia green abajo (-0.52)
      // con trampas izq. y acantilado OB atrás del green
      num: 17, par: 4, yards: 455, si: 8, zone: 'Par 4 · Gran Bajada y Acantilado',
      teeElev: 3.15,
      greenElev: -0.52,
      grid: [
        '............',
        '..KKKKKKK...',
        '.SSPPPPPG...',
        '.SSPPPPPG...',
        '.SSPPPPPG...',
        '..GLLLLG....',
        '..G1111G....',
        '..G2222G....',
        '..G3333GM...',
        '..GHHHHGM...',
        '..SDDDDGM...',
        '..SFFFFGKM..',
        '..SFFFFGKM..',
        '...FFFFGKM..',
        '...FFFFGKM..',
        '...FFBFFGM..',
        '....FFFFG...'
      ]
    },
    {
      // Hoyo 18 (Par 4 · 397 yds · CIERRE ESPECTACULAR MÁS LARGO — IMPOSIBLE LLEGAR DE 1 TIRO):
      // Tee ~7 pisos arriba ('X' = 4.15) mucho más atrás, primer río angosto, fairway largo con acantilado/cañón a la izq.,
      // segundo río angosto enfrente del green grande rodeado en U por enorme trampa de arena + bosque de árboles atrás
      num: 18, par: 4, yards: 397, si: 10, zone: 'Cierre · 7 Pisos y Bunker en U',
      teeElev: 4.15,
      grid: [
        'TTTTTTTTTTTT',
        'TTSTTTTTTSTT',
        'TSSSSSSSSSST',
        'TSSASSSSASS.',
        '.SSPPPPPPSS.',
        '.SSPPPPPPSS.',
        '.SSPPPPPPSS.',
        '.WWWWWWWWWW.',
        '..KG1GG.....',
        '..KG12G.....',
        '..KG11G.....',
        '..KG12G.....',
        '..KG11G.....',
        '..KG1GG.....',
        '..KG12G.....',
        '..KG11G.....',
        '..KGGGG.....',
        '.WWWWWWWWWW.',
        '..GGXXXXGG..',
        '...GXXXXG...',
        '...GXXXXG...',
        '...GXBXXG...',
        '...GXXXXG...'
      ]
    }
  ];

  // ==================== DOM ====================
  const btnOpenCafe = document.getElementById('btn-coffee-golf');
  const btnPickMolino = document.getElementById('cafe-pick-molino');
  const btnPickBosque = document.getElementById('cafe-pick-bosque');
  const btnDownloadOffline = document.getElementById('cafe-btn-download-offline');
  const offlineStatusEl = document.getElementById('cafe-offline-status');
  const btnHome = document.getElementById('cafe-btn-home');
  const btnPrev = document.getElementById('cafe-btn-prev');
  const btnNext = document.getElementById('cafe-btn-next');
  const holeDotsEl = document.getElementById('cafe-hole-dots');
  const btnRanking = document.getElementById('cafe-btn-ranking');
  const btnTop5 = document.getElementById('cafe-btn-top5');
  const top5RowsEl = document.getElementById('cafe-top5-rows');
  const totalStarsEl = document.getElementById('cafe-total-stars');
  const strokesNumEl = document.getElementById('cafe-strokes-num');
  const windArrowEl = document.getElementById('cafe-wind-arrow');
  const windKmhEl = document.getElementById('cafe-wind-kmh');
  const btnZoomIn = document.getElementById('cafe-zoom-in');
  const btnZoomOut = document.getElementById('cafe-zoom-out');
  const btnMode = document.getElementById('cafe-btn-mode');
  const btnRetry = document.getElementById('cafe-btn-retry');
  const clubsBarEl = document.getElementById('cafe-clubs-bar');
  const clubTogglePill = document.getElementById('cafe-club-toggle-pill');
  const clubBtns = document.querySelectorAll('.cafe3d-club-btn');
  const holeTitleEl = document.getElementById('cafe-hole-title');
  const holeParEl = document.getElementById('cafe-hole-par');
  const bestTextEl = document.getElementById('cafe-best-text');
  const holeStarsEl = document.getElementById('cafe-hole-stars');
  const hintEl = document.getElementById('cafe-hint');
  const calloutEl = document.getElementById('cafe-callout');
  const canvasWrap = document.getElementById('cafe-canvas-wrap');
  const canvas = document.getElementById('cafe-canvas');

  const rankingListEl = document.getElementById('cafe-ranking-list');
  const btnShareRecord = document.getElementById('cafe-btn-share-record');

  const winSpotlight = document.getElementById('cafe-win-spotlight');
  const winGrid = document.getElementById('cafe-win-grid');
  const btnWa = document.getElementById('cafe-btn-wa');
  const btnWinChallenge = document.getElementById('cafe-btn-win-challenge');
  const btnReplay = document.getElementById('cafe-btn-replay');
  const btnNewCourse = document.getElementById('cafe-btn-new-course');
  const btnBackMenu = document.getElementById('cafe-btn-back-menu');

  const btnChallenge = document.getElementById('cafe-btn-challenge');
  const challengeBanner = document.getElementById('cafe-challenge-banner');
  const chVsEl = document.getElementById('cafe-ch-vs');
  const chScoreEl = document.getElementById('cafe-ch-score');
  const btnGhostReplay = document.getElementById('cafe-btn-ghost-replay');
  const chSummaryEl = document.getElementById('cafe-ch-summary');
  const chPhoneInput = document.getElementById('cafe-ch-phone');
  const btnSendChallengeWa = document.getElementById('cafe-btn-send-challenge-wa');
  const btnCopyChallenge = document.getElementById('cafe-btn-copy-challenge');
  const chResSpotlight = document.getElementById('cafe-ch-res-spotlight');
  const chResTable = document.getElementById('cafe-ch-res-table');
  const btnChSendBoth = document.getElementById('cafe-btn-ch-send-both');
  const btnChRevenge = document.getElementById('cafe-btn-ch-revenge');
  const chHistoryEl = document.getElementById('cafe-ch-history');

  // ==================== ⚔️ MODO RETO 1v1 WHATSAPP + SOMBRA DIFUMINADA + SEGUIMIENTO ====================
  const GLOBAL_SCORES_URLS = {
    molino: 'https://textdb.dev/api/data/golfreyesmolino2027',
    bosque: 'https://textdb.dev/api/data/golfreyesbosque2027'
  };
  function getGlobalScoresUrl(courseId = currentCourseId) {
    return GLOBAL_SCORES_URLS[courseId === 'bosque' ? 'bosque' : 'molino'];
  }
  const CH_PHONE_KEY = 'golf_reyes_molino_challenge_phone_v1';
  const SENT_CHALLENGES_KEY = 'golf_reyes_molino_sent_challenges_v1';
  let globalSyncInFlight = false;

  function mergePlayerRecords(localRecs, remotePlayers) {
    if (!remotePlayers || typeof remotePlayers !== 'object') return localRecs;
    const merged = { ...localRecs };
    for (const [key, rPlayer] of Object.entries(remotePlayers)) {
      if (!rPlayer || !rPlayer.name || !rPlayer.holes) continue;
      const remBest18 = typeof rPlayer.best18 === 'number' && rPlayer.best18 > 0 ? rPlayer.best18 : null;
      if (!merged[key]) {
        merged[key] = {
          name: String(rPlayer.name).slice(0, 40),
          holes: { ...rPlayer.holes },
          best18: remBest18,
          updatedAt: rPlayer.updatedAt || Date.now()
        };
      } else {
        const curHoles = { ...(merged[key].holes || {}) };
        for (const [hNum, sc] of Object.entries(rPlayer.holes)) {
          if (typeof sc === 'number' && sc > 0 && (typeof curHoles[hNum] !== 'number' || sc < curHoles[hNum])) {
            curHoles[hNum] = sc;
          }
        }
        const prevBest18 = typeof merged[key].best18 === 'number' && merged[key].best18 > 0 ? merged[key].best18 : null;
        const best18 = (prevBest18 && remBest18) ? Math.min(prevBest18, remBest18) : (remBest18 || prevBest18 || null);
        merged[key] = {
          ...merged[key],
          name: merged[key].name || String(rPlayer.name).slice(0, 40),
          holes: curHoles,
          best18,
          updatedAt: Math.max(merged[key].updatedAt || 0, rPlayer.updatedAt || 0)
        };
      }
    }
    return merged;
  }

  function hasLocalScoreAheadOfRemote(localMe, remoteMe) {
    if (!localMe || !localMe.holes) return false;
    const localStats = calcBestTotalScore(localMe);
    if (localStats.played <= 0) return false;
    if (!remoteMe || !remoteMe.holes) return true;
    for (const [hNum, sc] of Object.entries(localMe.holes)) {
      if (typeof sc === 'number' && sc > 0) {
        const rSc = remoteMe.holes[hNum];
        if (typeof rSc !== 'number' || sc < rSc) return true;
      }
    }
    if (typeof localMe.best18 === 'number' && localMe.best18 > 0) {
      if (typeof remoteMe.best18 !== 'number' || localMe.best18 < remoteMe.best18) return true;
    }
    return false;
  }

  async function fetchGlobalRecords(refreshUI = true) {
    const targetCourse = currentCourseId;
    const url = getGlobalScoresUrl(targetCourse);
    try {
      const ctrl = new AbortController();
      const tid = setTimeout(() => ctrl.abort(), 5500);
      const res = await fetch(url, { signal: ctrl.signal, cache: 'no-store' });
      clearTimeout(tid);
      if (!res.ok) return;
      const rawText = await res.text();
      let json = {};
      if (rawText && rawText.trim().startsWith('{')) {
        try { json = JSON.parse(rawText); } catch { json = {}; }
      }
      const remotePlayers = json && json.players && typeof json.players === 'object' ? json.players : {};
      if (currentCourseId !== targetCourse) return;
      const localRecs = loadRecords();
      const myKey = getUserKey();
      const localMe = localRecs[myKey];
      const needsAutoPush = hasLocalScoreAheadOfRemote(localMe, remotePlayers[myKey]);
      const merged = mergePlayerRecords(localRecs, remotePlayers);
      saveRecords(merged);
      if (refreshUI) {
        renderHoleUI();
        const rModal = document.getElementById('cafe-ranking-modal');
        if (rModal && rModal.classList.contains('open')) renderRankingModal();
      }
      if (needsAutoPush && merged[myKey]) {
        pushMyScoreToGlobal(merged[myKey]);
      }
    } catch {
      // offline / network fallback: keep local records seamlessly
    }
  }

  async function pushMyScoreToGlobal(meRecord) {
    if (!meRecord || !meRecord.name || globalSyncInFlight) return;
    globalSyncInFlight = true;
    const targetCourse = currentCourseId;
    const url = getGlobalScoresUrl(targetCourse);
    try {
      const key = getUserKey();
      let remotePlayers = {};
      const ctrlGet = new AbortController();
      const tidGet = setTimeout(() => ctrlGet.abort(), 5000);
      try {
        const resGet = await fetch(url, { signal: ctrlGet.signal, cache: 'no-store' });
        clearTimeout(tidGet);
        if (resGet.ok) {
          const rawText = await resGet.text();
          if (rawText && rawText.trim().startsWith('{')) {
            const json = JSON.parse(rawText);
            if (json && json.players && typeof json.players === 'object') {
              remotePlayers = json.players;
            }
          }
        }
      } catch {
        clearTimeout(tidGet);
      }

      const prevRemote = remotePlayers[key] || { name: meRecord.name, holes: {}, best18: null, updatedAt: 0 };
      const mergedHoles = { ...(prevRemote.holes || {}) };
      for (const [hNum, sc] of Object.entries(meRecord.holes || {})) {
        if (typeof sc === 'number' && sc > 0 && (typeof mergedHoles[hNum] !== 'number' || sc < mergedHoles[hNum])) {
          mergedHoles[hNum] = sc;
        }
      }
      const prevBest18 = typeof prevRemote.best18 === 'number' && prevRemote.best18 > 0 ? prevRemote.best18 : null;
      const myBest18 = typeof meRecord.best18 === 'number' && meRecord.best18 > 0 ? meRecord.best18 : null;
      const best18 = (prevBest18 && myBest18) ? Math.min(prevBest18, myBest18) : (myBest18 || prevBest18 || null);
      remotePlayers[key] = {
        name: String(meRecord.name).slice(0, 40),
        holes: mergedHoles,
        best18,
        updatedAt: Date.now()
      };

      // Actualizar localStorage con los scores de TODOS los demás jugadores
      if (currentCourseId === targetCourse) {
        const localRecs = loadRecords();
        saveRecords(mergePlayerRecords(localRecs, remotePlayers));
      }

      const ctrlPut = new AbortController();
      const tidPut = setTimeout(() => ctrlPut.abort(), 5500);
      await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify({ players: remotePlayers }),
        signal: ctrlPut.signal
      });
      clearTimeout(tidPut);

      if (currentCourseId === targetCourse) {
        renderHoleUI();
        const rModal = document.getElementById('cafe-ranking-modal');
        if (rModal && rModal.classList.contains('open')) renderRankingModal();
      }
    } catch {
      // ignore offline errors
    } finally {
      globalSyncInFlight = false;
    }
  }

  function getCurrentUserName() {
    return (window.GolfApp && window.GolfApp.getUserName ? window.GolfApp.getUserName() : '') || 'Jugador';
  }

  function loadSentChallenges() {
    try {
      const raw = localStorage.getItem(SENT_CHALLENGES_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  }

  function saveSentChallenges(list) {
    try {
      localStorage.setItem(SENT_CHALLENGES_KEY, JSON.stringify(list.slice(0, 15)));
    } catch {
      // ignore storage errors
    }
  }

  function renderSentChallengesHistory() {
    if (!chHistoryEl) return;
    const list = loadSentChallenges();
    if (list.length === 0) {
      chHistoryEl.innerHTML = '';
      return;
    }
    const items = list.slice(0, 5).map((item) => {
      const statusBadge = item.done
        ? `<span style="color:#059669;font-weight:800;">${window.GolfApp.escapeHtml(item.resultSummary || '✅ Completado')}</span>`
        : '<span style="color:#d97706;font-weight:800;">⏳ Esperando rival</span>';
      return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 8px;border-radius:8px;background:#f8fafc;border:1px solid #e2e8f0;font-size:11.5px;margin-top:4px;">
        <span><strong>${item.holesCount} hoyo${item.holesCount === 1 ? '' : 's'}</strong> (${item.myTotal} golpes)</span>
        ${statusBadge}
      </div>`;
    }).join('');
    chHistoryEl.innerHTML = `<div style="font-size:11.5px;font-weight:800;color:#0f172a;margin-bottom:2px;">📊 Seguimiento de tus retos enviados:</div>${items}`;
  }
  const recordedHoles = {}; // { [holeNum]: { h, s, t: [ [ [x10,y10,z10], ... ] ] } }
  let currentHoleShotLog = [];
  let currentShotSamples = null;
  let shotSampleTick = 0;
  let activeChallenge = null; // { name, phone, holes: [{h,s,t}], idx, myScores: {}, wins, losses, ties }
  let pendingChallengeFromUrl = null;
  let cachedShortChallengeUrl = null;
  let cachedShortResultUrl = null;
  let ghostBallMesh = null;

  async function shortenUrlForWhatsApp(longUrl) {
    if (!longUrl) return longUrl;
    const endpoints = [
      `https://is.gd/create.php?format=json&url=${encodeURIComponent(longUrl)}`,
      `https://v.gd/create.php?format=json&url=${encodeURIComponent(longUrl)}`
    ];
    for (const ep of endpoints) {
      try {
        const ctrl = new AbortController();
        const tid = setTimeout(() => ctrl.abort(), 4500);
        const res = await fetch(ep, { signal: ctrl.signal });
        clearTimeout(tid);
        if (!res.ok) continue;
        const data = await res.json();
        if (data && data.shorturl && /^https?:\/\//.test(data.shorturl)) {
          return data.shorturl;
        }
      } catch {
        // try next shortener
      }
    }
    return longUrl;
  }
  let ghostHaloMesh = null;
  let ghostLandingRing = null;
  let ghostTrailMeshes = [];
  let ghostReplay = { active: false, shots: [], shotIdx: 0, ptIdx: 0, ptT: 0, speed: 0.14, trailHistory: [], onDoneMsg: '' };

  function toBase64Url(str) {
    const b64 = btoa(unescape(encodeURIComponent(str)));
    return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function fromBase64Url(str) {
    let b64 = str.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    return decodeURIComponent(escape(atob(b64)));
  }

  function decimateShotPoints(pts, maxPts) {
    if (!pts || pts.length === 0) return [];
    if (pts.length <= maxPts) return pts;
    const out = [];
    for (let i = 0; i < maxPts; i++) {
      const idx = Math.round((i / (maxPts - 1)) * (pts.length - 1));
      out.push(pts[idx]);
    }
    return out;
  }

  function finishCurrentShotSample() {
    if (!currentShotSamples) return;
    currentShotSamples.push([Math.round(ball.x * 10), Math.round(ball.y * 10), Math.round(ball.z * 10)]);
    currentHoleShotLog.push(decimateShotPoints(currentShotSamples, 9));
    currentShotSamples = null;
  }

  function ensureGhostMeshes() {
    if (!scene || ghostBallMesh) return;
    const gBallMat = new THREE.MeshBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.36,
      depthWrite: false
    });
    ghostBallMesh = new THREE.Mesh(new THREE.SphereGeometry(0.135, 14, 12), gBallMat);
    ghostBallMesh.visible = false;
    scene.add(ghostBallMesh);

    const gHaloMat = new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.16,
      depthWrite: false
    });
    ghostHaloMesh = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), gHaloMat);
    ghostHaloMesh.visible = false;
    scene.add(ghostHaloMesh);

    const gRingGeo = new THREE.RingGeometry(0.20, 0.31, 20);
    gRingGeo.rotateX(-Math.PI / 2);
    ghostLandingRing = new THREE.Mesh(
      gRingGeo,
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false })
    );
    ghostLandingRing.visible = false;
    scene.add(ghostLandingRing);

    ghostTrailMeshes = [];
    const trailGeo = new THREE.SphereGeometry(0.13, 8, 8);
    for (let i = 0; i < 14; i++) {
      const frac = 1 - i / 14;
      const tm = new THREE.Mesh(
        trailGeo,
        new THREE.MeshBasicMaterial({
          color: 0xbae6fd,
          transparent: true,
          opacity: 0.22 * frac,
          depthWrite: false
        })
      );
      tm.scale.setScalar(0.45 + 0.55 * frac);
      tm.visible = false;
      scene.add(tm);
      ghostTrailMeshes.push(tm);
    }
  }

  function hideGhostMeshes(keepLandingRing = false) {
    ghostReplay.active = false;
    if (ghostBallMesh) ghostBallMesh.visible = false;
    if (ghostHaloMesh) ghostHaloMesh.visible = false;
    if (ghostLandingRing && !keepLandingRing) ghostLandingRing.visible = false;
    for (const tm of ghostTrailMeshes) tm.visible = false;
  }

  function getActiveChallengeHoleData(holeNum) {
    if (!activeChallenge || !activeChallenge.holes) return null;
    return activeChallenge.holes.find((h) => h.h === holeNum) || null;
  }

  function startGhostReplayForHole(holeNum, onlyShotIdx = -1, onDoneMsg = '') {
    const hData = getActiveChallengeHoleData(holeNum);
    if (!hData || !hData.t || hData.t.length === 0) {
      hideGhostMeshes();
      return false;
    }
    ensureGhostMeshes();
    let shotsToPlay = [];
    if (onlyShotIdx >= 0 && hData.t[onlyShotIdx]) {
      shotsToPlay = [hData.t[onlyShotIdx]];
    } else if (onlyShotIdx >= 0) {
      return false;
    } else {
      shotsToPlay = hData.t.filter((s) => s && s.length >= 2);
    }
    if (shotsToPlay.length === 0) {
      hideGhostMeshes();
      return false;
    }
    if (ghostLandingRing) ghostLandingRing.visible = false;
    ghostReplay = {
      active: true,
      shots: shotsToPlay,
      shotIdx: 0,
      ptIdx: 0,
      ptT: 0,
      speed: 0.14,
      trailHistory: [],
      onDoneMsg
    };
    return true;
  }

  function previewChallengerShotBeforeTurn(holeNum, shotIndexZeroBased) {
    if (!activeChallenge) return;
    const shotNum = shotIndexZeroBased + 1;
    const started = startGhostReplayForHole(
      holeNum,
      shotIndexZeroBased,
      `🏌️ ¡Tu turno! Golpe #${shotNum}`
    );
    if (started) {
      showCallout(`👻 Mira el golpe #${shotNum} de ${activeChallenge.name}...`, 2200);
    }
  }

  function updateGhostReplay3D() {
    if (!ghostReplay.active || !ghostBallMesh) return;
    const shot = ghostReplay.shots[ghostReplay.shotIdx];
    if (!shot || shot.length < 2) {
      hideGhostMeshes();
      return;
    }
    const pA = shot[ghostReplay.ptIdx];
    const pB = shot[Math.min(shot.length - 1, ghostReplay.ptIdx + 1)];
    const t = ghostReplay.ptT;
    const gx = (pA[0] + (pB[0] - pA[0]) * t) / 10;
    const gy = (pA[1] + (pB[1] - pA[1]) * t) / 10;
    const gz = (pA[2] + (pB[2] - pA[2]) * t) / 10;

    ghostBallMesh.visible = true;
    ghostHaloMesh.visible = true;
    ghostBallMesh.position.set(gx, gy, gz);
    ghostHaloMesh.position.set(gx, gy, gz);
    ghostHaloMesh.scale.setScalar(1 + Math.sin(clockTime * 7) * 0.12);

    ghostReplay.trailHistory.unshift({ x: gx, y: gy, z: gz });
    if (ghostReplay.trailHistory.length > ghostTrailMeshes.length * 2) {
      ghostReplay.trailHistory.pop();
    }
    for (let i = 0; i < ghostTrailMeshes.length; i++) {
      const hist = ghostReplay.trailHistory[i * 2];
      if (hist) {
        ghostTrailMeshes[i].visible = true;
        ghostTrailMeshes[i].position.set(hist.x, hist.y, hist.z);
      } else {
        ghostTrailMeshes[i].visible = false;
      }
    }

    ghostReplay.ptT += ghostReplay.speed;
    if (ghostReplay.ptT >= 1) {
      ghostReplay.ptT = 0;
      ghostReplay.ptIdx++;
      if (ghostReplay.ptIdx >= shot.length - 1) {
        ghostReplay.shotIdx++;
        ghostReplay.ptIdx = 0;
        ghostReplay.trailHistory = [];
        if (ghostReplay.shotIdx >= ghostReplay.shots.length) {
          // Dejar un arito azul difuminado en el punto donde cayó el golpe del retador
          const lastPt = shot[shot.length - 1];
          if (ghostLandingRing && lastPt) {
            ghostLandingRing.position.set(lastPt[0] / 10, (lastPt[1] / 10) + 0.04, lastPt[2] / 10);
            ghostLandingRing.visible = true;
          }
          const doneMsg = ghostReplay.onDoneMsg;
          hideGhostMeshes(true);
          if (doneMsg) showCallout(doneMsg, 1500);
        }
      }
    }
  }

  function renderChallengeBanner() {
    if (!challengeBanner) return;
    if (!activeChallenge) {
      challengeBanner.classList.add('hidden');
      return;
    }
    const meta = getActiveHoles()[currentHoleIdx];
    const hData = getActiveChallengeHoleData(meta.num);
    challengeBanner.classList.remove('hidden');
    chVsEl.textContent = `⚔️ RETO vs ${activeChallenge.name}`;
    const rivalHoleStr = hData ? `Rival en H${meta.num}: ${hData.s} golpe${hData.s === 1 ? '' : 's'}` : `Hoyo ${meta.num}`;
    chScoreEl.textContent = `Tú ${activeChallenge.wins} - ${activeChallenge.losses} ${activeChallenge.name} · ${rivalHoleStr}`;
  }

  function buildChallengePayloadUrl() {
    const holeList = Object.values(recordedHoles).sort((a, b) => a.h - b.h);
    if (holeList.length === 0) return null;
    const maxPtsPerShot = holeList.length > 9 ? 6 : 9;
    const compactHoles = holeList.map((hd) => ({
      h: hd.h,
      s: hd.s,
      t: (hd.t || []).slice(0, 8).map((shot) => decimateShotPoints(shot, maxPtsPerShot))
    }));
    const rawPhone = (chPhoneInput && chPhoneInput.value ? chPhoneInput.value : localStorage.getItem(CH_PHONE_KEY) || '').replace(/\D/g, '');
    if (rawPhone) {
      try { localStorage.setItem(CH_PHONE_KEY, rawPhone); } catch {}
    }
    const cid = 'c' + Date.now().toString(36);
    const payload = {
      id: cid,
      c: currentCourseId,
      n: getCurrentUserName(),
      p: rawPhone.slice(-12),
      h: compactHoles
    };
    const totalStrokes = holeList.reduce((acc, item) => acc + item.s, 0);
    const sent = loadSentChallenges();
    sent.unshift({
      id: cid,
      createdAt: Date.now(),
      holesCount: holeList.length,
      myTotal: totalStrokes,
      done: false,
      resultSummary: ''
    });
    saveSentChallenges(sent);
    renderSentChallengesHistory();

    const encoded = toBase64Url(JSON.stringify(payload));
    const base = window.location.href.split('?')[0].split('#')[0];
    return `${base}?v=96&reto=${encoded}`;
  }

  function buildChallengeInviteText(url) {
    const holeList = Object.values(recordedHoles).sort((a, b) => a.h - b.h);
    const totalStrokes = holeList.reduce((acc, item) => acc + item.s, 0);
    const holeNums = holeList.map((item) => item.h).join(', ');
    return [
      `⚔️ *¡TE RETO EN ${getCourseLabel().toUpperCase()} · CAFÉ GOLF 3D!* ⛳`,
      `*${getCurrentUserName()}* te comparte la app Golf Reyes del Molino y te reta 1 vs 1:`,
      `🏌️ Campo: *${getCourseLabel()}* · Hoyos: *${holeNums}*`,
      `🎯 Mi score: *${totalStrokes} golpes*`,
      `👻 Verás cada golpe mío en sombra difuminada antes de tirar. ¡Al final nos llega el ganador a los dos!`,
      '',
      '📲 Toca aquí para aceptar el reto:',
      url
    ].join('\n');
  }

  function openChallengeShareModal() {
    if (!chSummaryEl) return;
    const holeList = Object.values(recordedHoles).sort((a, b) => a.h - b.h);
    if (chPhoneInput) {
      try { chPhoneInput.value = localStorage.getItem(CH_PHONE_KEY) || ''; } catch {}
    }
    if (holeList.length === 0) {
      chSummaryEl.innerHTML = '⚠️ <strong>Aún no completas ningún hoyo.</strong><br/>Termina al menos 1 hoyo en Café Golf para grabar tus golpes y poder retar a un amigo por WhatsApp.';
      if (btnSendChallengeWa) btnSendChallengeWa.disabled = true;
      if (btnCopyChallenge) btnCopyChallenge.disabled = true;
    } else {
      const totalStrokes = holeList.reduce((acc, item) => acc + item.s, 0);
      const holeNums = holeList.map((item) => `H${item.h} (${item.s})`).join(' · ');
      chSummaryEl.innerHTML = `✅ <strong>${holeList.length} hoyo${holeList.length === 1 ? '' : 's'} grabado${holeList.length === 1 ? '' : 's'}</strong> · Total: <strong>${totalStrokes} golpes</strong><br/><span style="font-size:11.5px;color:#475569;">${holeNums}</span>`;
      if (btnSendChallengeWa) btnSendChallengeWa.disabled = false;
      if (btnCopyChallenge) btnCopyChallenge.disabled = false;
      // Pre-acortar el link en segundo plano para que WhatsApp se vea súper limpio sin códigos largos
      cachedShortChallengeUrl = null;
      const longUrl = buildChallengePayloadUrl();
      if (longUrl) {
        shortenUrlForWhatsApp(longUrl).then((shortUrl) => {
          cachedShortChallengeUrl = shortUrl;
        });
      }
    }
    renderSentChallengesHistory();
    window.GolfApp.openModal('cafe-challenge-modal');
  }

  function buildFinalChallengeResultText() {
    if (!activeChallenge) return '';
    const myName = getCurrentUserName();
    const rival = activeChallenge.name;
    let myTotal = 0;
    let rivalTotal = 0;
    const lines = [];
    for (const h of activeChallenge.holes) {
      const ms = activeChallenge.myScores[h.h];
      const rs = h.s;
      if (typeof ms === 'number') {
        myTotal += ms;
        rivalTotal += rs;
        const badge = ms < rs ? `✅ Ganó ${myName}` : ms > rs ? `❌ Ganó ${rival}` : '🤝 Empate';
        lines.push(`• Hoyo ${h.h}: ${myName} *${ms}* vs ${rival} *${rs}* (${badge})`);
      }
    }
    const winnerLine =
      myTotal < rivalTotal
        ? `🏆 *GANADOR DEL RETO: ${myName.toUpperCase()}!* (${myTotal} vs ${rivalTotal})`
        : myTotal > rivalTotal
          ? `🏆 *GANADOR DEL RETO: ${rival.toUpperCase()}!* (${rivalTotal} vs ${myTotal})`
          : `🤝 *¡EMPATE OFICIAL!* (${myTotal} vs ${rivalTotal})`;

    const resPayload = {
      id: activeChallenge.id || '',
      c: rival,
      o: myName,
      ct: rivalTotal,
      ot: myTotal,
      cw: activeChallenge.losses,
      ow: activeChallenge.wins,
      ti: activeChallenge.ties,
      r: activeChallenge.holes.map((h) => [h.h, activeChallenge.myScores[h.h] || 0, h.s])
    };
    const base = window.location.href.split('?')[0].split('#')[0];
    const longResultLink = `${base}?v=87&reto_res=${toBase64Url(JSON.stringify(resPayload))}`;
    const resultLink = cachedShortResultUrl || longResultLink;

    return [
      '⛳ *RESULTADO FINAL · RETO CAFÉ GOLF EL MOLINO*',
      winnerLine,
      `📊 Hoyos ganados: ${myName} *${activeChallenge.wins}* · ${rival} *${activeChallenge.losses}* · Empates *${activeChallenge.ties}*`,
      '',
      ...lines,
      '',
      '📲 Abre el resultado oficial aquí:',
      resultLink
    ].join('\n');
  }

  function openChallengeResultModal() {
    if (!activeChallenge || !chResSpotlight || !chResTable) return;
    const myName = getCurrentUserName();
    const rival = activeChallenge.name;
    let myTotal = 0;
    let rivalTotal = 0;

    const rowsHtml = [
      `<div class="cafe-ch-res-row header"><span>Hoyo</span><span>${window.GolfApp.escapeHtml(myName)}</span><span>${window.GolfApp.escapeHtml(rival)}</span><span>Resultado</span></div>`
    ];

    for (const h of activeChallenge.holes) {
      const ms = activeChallenge.myScores[h.h];
      const rs = h.s;
      if (typeof ms === 'number') {
        myTotal += ms;
        rivalTotal += rs;
        const cls = ms < rs ? 'win' : ms > rs ? 'loss' : '';
        const resLabel = ms < rs ? '🏆 Ganaste' : ms > rs ? '😤 Perdiste' : '🤝 Empate';
        rowsHtml.push(`<div class="cafe-ch-res-row ${cls}"><span>Hoyo ${h.h}</span><span>${ms} golpes</span><span>${rs} golpes</span><span>${resLabel}</span></div>`);
      }
    }

    const titleBadge =
      myTotal < rivalTotal
        ? '🏆 ¡GANASTE EL RETO!'
        : myTotal > rivalTotal
          ? `😤 GANÓ ${rival.toUpperCase()}`
          : '🤝 ¡EMPATE EN EL RETO!';

    chResSpotlight.innerHTML = `
      <span class="winner-spotlight-badge">⚔️ RETO 1 VS 1 · EL MOLINO</span>
      <div class="winner-spotlight-name">${window.GolfApp.escapeHtml(titleBadge)}</div>
      <div class="winner-spotlight-stats">${window.GolfApp.escapeHtml(myName)}: ${myTotal} golpes (${activeChallenge.wins} hoyos) vs ${window.GolfApp.escapeHtml(rival)}: ${rivalTotal} golpes (${activeChallenge.losses} hoyos)</div>
    `;
    chResTable.innerHTML = rowsHtml.join('');
    // Pre-acortar el link del resultado final para que el mensaje de WhatsApp también sea súper limpio
    cachedShortResultUrl = null;
    const resPayloadPre = {
      id: activeChallenge.id || '',
      c: rival,
      o: myName,
      ct: rivalTotal,
      ot: myTotal,
      cw: activeChallenge.losses,
      ow: activeChallenge.wins,
      ti: activeChallenge.ties,
      r: activeChallenge.holes.map((h) => [h.h, activeChallenge.myScores[h.h] || 0, h.s])
    };
    const baseRes = window.location.href.split('?')[0].split('#')[0];
    const longResUrl = `${baseRes}?v=87&reto_res=${toBase64Url(JSON.stringify(resPayloadPre))}`;
    shortenUrlForWhatsApp(longResUrl).then((shortU) => {
      cachedShortResultUrl = shortU;
    });
    window.GolfApp.openModal('cafe-challenge-result-modal');
  }

  function parseIncomingChallengeFromUrl() {
    try {
      const params = new URLSearchParams(window.location.search);
      const resParam = params.get('reto_res');
      if (resParam) {
        const res = JSON.parse(fromBase64Url(resParam));
        if (res && res.c && res.o && Array.isArray(res.r)) {
          // Actualizar el seguimiento del reto en localStorage del retador
          const sent = loadSentChallenges();
          const idx = sent.findIndex((s) => s.id === res.id);
          const summary = res.ct < res.ot
            ? `🏆 Ganaste (${res.ct} vs ${res.ot})`
            : res.ct > res.ot
              ? `😤 Ganó ${res.o} (${res.ot} vs ${res.ct})`
              : `🤝 Empate (${res.ct} vs ${res.ot})`;
          if (idx >= 0) {
            sent[idx].done = true;
            sent[idx].resultSummary = summary;
            saveSentChallenges(sent);
          }
          // Mostrar modal oficial con el resultado final que regresó el rival
          setTimeout(() => {
            if (!chResSpotlight || !chResTable) return;
            const winnerTitle = res.ct < res.ot
              ? `🏆 ¡GANÓ ${res.c.toUpperCase()}!`
              : res.ct > res.ot
                ? `🏆 ¡GANÓ ${res.o.toUpperCase()}!`
                : '🤝 ¡EMPATE OFICIAL!';
            chResSpotlight.innerHTML = `
              <span class="winner-spotlight-badge">⚔️ SEGUIMIENTO DE RETO · RESULTADO FINAL</span>
              <div class="winner-spotlight-name">${window.GolfApp.escapeHtml(winnerTitle)}</div>
              <div class="winner-spotlight-stats">${window.GolfApp.escapeHtml(res.c)}: ${res.ct} golpes vs ${window.GolfApp.escapeHtml(res.o)}: ${res.ot} golpes</div>
            `;
            const rows = [
              `<div class="cafe-ch-res-row header"><span>Hoyo</span><span>${window.GolfApp.escapeHtml(res.o)}</span><span>${window.GolfApp.escapeHtml(res.c)}</span><span>Resultado</span></div>`
            ];
            for (const [hNum, oSc, cSc] of res.r) {
              const cls = cSc < oSc ? 'win' : cSc > oSc ? 'loss' : '';
              const badge = cSc < oSc ? `✅ ${res.c}` : cSc > oSc ? `✅ ${res.o}` : '🤝 Empate';
              rows.push(`<div class="cafe-ch-res-row ${cls}"><span>Hoyo ${hNum}</span><span>${oSc}</span><span>${cSc}</span><span>${window.GolfApp.escapeHtml(badge)}</span></div>`);
            }
            chResTable.innerHTML = rows.join('');
            window.GolfApp.openModal('cafe-challenge-result-modal');
          }, 450);
          return;
        }
      }

      const retoParam = params.get('reto');
      if (!retoParam) return;
      const decoded = JSON.parse(fromBase64Url(retoParam));
      if (!decoded || !decoded.n || !Array.isArray(decoded.h) || decoded.h.length === 0) return;
      pendingChallengeFromUrl = {
        id: String(decoded.id || ''),
        course: decoded.c === 'bosque' ? 'bosque' : 'molino',
        name: String(decoded.n).slice(0, 32),
        phone: String(decoded.p || '').replace(/\D/g, ''),
        holes: decoded.h,
        idx: 0,
        myScores: {},
        wins: 0,
        losses: 0,
        ties: 0
      };
    } catch {
      // ignore invalid challenge param
    }
  }
  parseIncomingChallengeFromUrl();

  // ==================== RÉCORDS Y RANKING ====================
  function loadRecords() {
    try {
      const raw = localStorage.getItem(getRecordsStorageKey());
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveRecords(recs) {
    try {
      localStorage.setItem(getRecordsStorageKey(), JSON.stringify(recs));
    } catch {
      // ignore
    }
  }

  function getUserKey() {
    const email = window.GolfApp && window.GolfApp.getUserEmail ? window.GolfApp.getUserEmail() : '';
    const name = window.GolfApp && window.GolfApp.getUserName ? window.GolfApp.getUserName() : 'Jugador';
    return (email || name).toLowerCase().trim();
  }

  function getOrCreateUserRecord(recs) {
    const key = getUserKey();
    const name = window.GolfApp && window.GolfApp.getUserName ? window.GolfApp.getUserName() : 'Jugador';
    if (!recs[key]) {
      recs[key] = { name, holes: {}, bestRound: null, updatedAt: Date.now() };
    } else {
      recs[key].name = name;
    }
    return recs[key];
  }

  function calcStarsForHole(strokes, par) {
    if (strokes === null || strokes === undefined) return 0;
    if (strokes <= par - 1 || strokes === 1) return 3;
    if (strokes === par) return 2;
    if (strokes === par + 1) return 1;
    return 0;
  }

  function calcTotalStars(userRec) {
    if (!userRec || !userRec.holes) return 0;
    const activeHoles = getActiveHoles();
    let sum = 0;
    for (let i = 0; i < 18; i++) {
      const sc = userRec.holes[i + 1];
      if (typeof sc === 'number') sum += calcStarsForHole(sc, activeHoles[i].par);
    }
    return sum;
  }

  function calcBestTotalScore(userRec) {
    if (!userRec || !userRec.holes) return { played: 0, total: 0, parSum: 0 };
    const activeHoles = getActiveHoles();
    let played = 0, total = 0, parSum = 0;
    for (let i = 0; i < 18; i++) {
      const sc = userRec.holes[i + 1];
      if (typeof sc === 'number') {
        played++;
        total += sc;
        parSum += activeHoles[i].par;
      }
    }
    return { played, total, parSum };
  }

  function importSharedRecordFromUrl() {
    try {
      const params = new URLSearchParams(window.location.search);
      const recParam = params.get('rec');
      if (!recParam) return;
      const decoded = JSON.parse(decodeURIComponent(atob(recParam)));
      if (!decoded || !decoded.n || !decoded.h) return;
      const recs = loadRecords();
      const key = 'shared_' + decoded.n.toLowerCase().replace(/[^a-z0-9]/g, '_');
      recs[key] = { name: decoded.n, holes: decoded.h, updatedAt: Date.now() };
      saveRecords(recs);
    } catch {
      // ignore
    }
  }
  importSharedRecordFromUrl();

  function buildShareRecordUrl() {
    const recs = loadRecords();
    const me = getOrCreateUserRecord(recs);
    const payload = { n: me.name, h: me.holes };
    const encoded = btoa(encodeURIComponent(JSON.stringify(payload)));
    const base = window.GolfApp.getShareUrl().split('?')[0];
    return `${base}?rec=${encoded}`;
  }

  function renderRankingModal() {
    const recs = loadRecords();
    getOrCreateUserRecord(recs);
    saveRecords(recs);

    const modalTitleEl = document.querySelector('#cafe-ranking-modal .modal-title');
    if (modalTitleEl) {
      modalTitleEl.textContent = `🏆 Top 10 · ${getCourseLabel()}`;
    }
    const helperEl = document.querySelector('#cafe-ranking-modal .helper-text');
    if (helperEl) {
      helperEl.textContent = `Los 10 mejores scores registrados en ${getCourseLabel()}. Se sincroniza automáticamente en la nube para que todos vean lo que tiró cada jugador.`;
    }

    const list = Object.values(recs)
      .map((r) => {
        const stats = calcBestTotalScore(r);
        const stars = calcTotalStars(r);
        const hasFull18 = typeof r.best18 === 'number' || stats.played === 18;
        const score18 = typeof r.best18 === 'number' ? r.best18 : stats.total;
        const played = hasFull18 ? 18 : stats.played;
        const diff = hasFull18 ? (score18 - 72) : (stats.total - stats.parSum);
        return { ...r, played, total: score18, stars, diff, hasFull18 };
      })
      .filter((item) => item.played > 0)
      .sort((a, b) => {
        if (a.hasFull18 !== b.hasFull18) return a.hasFull18 ? -1 : 1;
        if (b.played !== a.played) return b.played - a.played;
        if (a.total !== b.total) return a.total - b.total;
        return b.stars - a.stars;
      })
      .slice(0, 10); // Mostrar del 1° al 10° lugar en cada campo!

    const medals = ['🥇', '🥈', '🥉', '4°', '5°', '6°', '7°', '8°', '9°', '10°'];
    rankingListEl.innerHTML = '';
    if (list.length === 0) {
      const emptyCard = document.createElement('div');
      emptyCard.className = 'summary-card';
      emptyCard.innerHTML = `
        <div>
          <div class="summary-name">Aún no hay scores en ${window.GolfApp.escapeHtml(getCourseLabel())}</div>
          <div class="summary-sub">Juega el Hoyo 1 para inaugurar el Top 10</div>
        </div>
        <div class="summary-balance">—</div>
      `;
      rankingListEl.appendChild(emptyCard);
      return;
    }
    list.forEach((item, idx) => {
      const diffStr = item.played === 0 ? '—' : item.diff === 0 ? 'E' : item.diff > 0 ? `+${item.diff}` : String(item.diff);
      const card = document.createElement('div');
      card.className = 'summary-card';
      card.innerHTML = `
        <div>
          <div class="summary-name">${medals[idx]} ${window.GolfApp.escapeHtml(item.name)}</div>
          <div class="summary-sub">${item.played}/18 hoyos · ${item.stars} ★ estrellas</div>
        </div>
        <div class="summary-balance ${item.played > 0 && item.diff <= 0 ? 'pos' : ''}">
          ${item.played > 0 ? `${item.total} (${diffStr})` : 'Sin jugar'}
        </div>
      `;
      rankingListEl.appendChild(card);
    });
  }

  let molinoBallTex = null;
  let bosqueBallTex = null;

  function createBosqueBallColorTex() {
    const W = 512, H = 256;
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);
    // Hoyitos sutiles de bola de golf blanca
    for (let row = 1; row < 12; row++) {
      const y = (row / 12) * H;
      const count = Math.max(8, Math.round(28 * Math.sin((row / 12) * Math.PI)));
      const off = (row % 2) * 0.5;
      for (let i = 0; i < count; i++) {
        const x = ((i + off) / count) * W;
        ctx.fillStyle = 'rgba(100,116,139,0.22)';
        ctx.beginPath();
        ctx.arc(x, y, 5.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    // Logo "EL BOSQUE" súper nítido en ambos costados de la bola blanca
    for (const cx of [W * 0.25, W * 0.75]) {
      ctx.fillStyle = '#14532d';
      ctx.font = '900 32px Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('EL BOSQUE', cx, H * 0.50);
      ctx.fillStyle = '#111827';
      ctx.fillRect(cx - 56, H * 0.50 + 20, 112, 4);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  // ==================== TEXTURA DE BOLA MATE CON HOYITOS Y PINUS TORREYANA 2X ====================
  function createGolfBallTextures() {
    const W = 512, H = 256;
    const colorCanvas = document.createElement('canvas');
    colorCanvas.width = W;
    colorCanvas.height = H;
    const cctx = colorCanvas.getContext('2d');

    cctx.fillStyle = '#f3f4f1';
    cctx.fillRect(0, 0, W, H);

    const bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = W;
    bumpCanvas.height = H;
    const bctx = bumpCanvas.getContext('2d');
    bctx.fillStyle = '#ffffff';
    bctx.fillRect(0, 0, W, H);

    const rows = 14, cols = 28;
    for (let r = 1; r < rows; r++) {
      const y = (r / rows) * H;
      const offset = (r % 2) * (W / cols / 2);
      const latScale = Math.sin((r / rows) * Math.PI);
      const rx = 5.4;
      const ry = Math.max(2.6, 5.4 * latScale);

      for (let c = 0; c < cols; c++) {
        const x = (c / cols) * W + offset;

        const cg = cctx.createRadialGradient(x - 1, y - 1, 0.5, x, y, rx);
        cg.addColorStop(0, '#d9ddd8');
        cg.addColorStop(0.75, '#e8ebe6');
        cg.addColorStop(1, '#f3f4f1');
        cctx.fillStyle = cg;
        cctx.beginPath();
        cctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
        cctx.fill();

        const bg = bctx.createRadialGradient(x, y, 0.5, x, y, rx);
        bg.addColorStop(0, '#444444');
        bg.addColorStop(0.72, '#999999');
        bg.addColorStop(1, '#ffffff');
        bctx.fillStyle = bg;
        bctx.beginPath();
        bctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
        bctx.fill();
      }
    }

    function drawTorreyPineMark(cx, cy, s) {
      cctx.save();
      cctx.translate(cx, cy);
      cctx.scale(s, s);

      cctx.strokeStyle = '#3f2e1e';
      cctx.lineWidth = 3.2;
      cctx.lineCap = 'round';
      cctx.beginPath();
      cctx.moveTo(-2, 16);
      cctx.quadraticCurveTo(-5, 5, 2, -6);
      cctx.stroke();

      cctx.lineWidth = 2.0;
      cctx.beginPath();
      cctx.moveTo(-1, 3);
      cctx.lineTo(-10, -2);
      cctx.moveTo(1, -1);
      cctx.lineTo(11, -5);
      cctx.stroke();

      cctx.fillStyle = '#0f5132';
      cctx.beginPath();
      cctx.ellipse(0, -10, 15, 6.5, -0.1, 0, Math.PI * 2);
      cctx.fill();

      cctx.fillStyle = '#157347';
      cctx.beginPath();
      cctx.ellipse(-9, -4, 9.5, 4.5, -0.15, 0, Math.PI * 2);
      cctx.ellipse(10, -6, 10, 4.8, 0.1, 0, Math.PI * 2);
      cctx.fill();

      cctx.strokeStyle = '#157347';
      cctx.lineWidth = 2;
      cctx.beginPath();
      cctx.moveTo(-9, 17);
      cctx.lineTo(9, 17);
      cctx.stroke();

      cctx.restore();
    }

    drawTorreyPineMark(W * 0.25, H * 0.5, 1.85);
    drawTorreyPineMark(W * 0.75, H * 0.5, 1.85);

    const colorTex = new THREE.CanvasTexture(colorCanvas);
    colorTex.colorSpace = THREE.SRGBColorSpace;
    const bumpTex = new THREE.CanvasTexture(bumpCanvas);
    return { colorTex, bumpTex };
  }

  // ==================== THREE.JS 3D ENGINE ====================
  // Hoyos más largos y amplios (TILE_SIZE 1.72) + terreno continuo suave sin escalones pixelados
  const TILE_SIZE = 1.72;
  let renderer = null;
  let scene = null;
  let camera = null;
  let courseGroup = null;
  let ballMesh = null;
  let shadowMesh = null;
  let flagMesh = null;
  let aimLine = null;
  let aimDots = [];
  let aimRing = null;
  let particles3D = [];

  let camAzimuth = Math.PI * 0.26;
  let camPolar = 0.88;
  let camRadius = 25.0;
  let camTarget = { x: 0, y: 0.3, z: 0 };
  let desiredTarget = { x: 0, y: 0.3, z: 0 };
  let camPanState = { active: false, targetAzimuth: Math.PI * 0.5, targetPolar: 1.04, targetRadius: 20.0 };

  function startShotCameraPan(withIntroOffset = false) {
    const dx = cupPos.x - ball.x;
    const dz = cupPos.z - ball.z;
    const dist = Math.max(0.5, Math.hypot(dx, dz));
    const dirX = dx / dist;
    const dirZ = dz / dist;

    // Ángulo exacto detrás de la bola apuntando directo hacia la bandera
    const isHole6Tee = withIntroOffset && currentCourseId === 'molino' && getActiveHoles()[currentHoleIdx] && getActiveHoles()[currentHoleIdx].num === 6;
    const extraRad = isHole6Tee ? 2.8 : 0;
    const targetAz = Math.atan2(ball.z - cupPos.z, ball.x - cupPos.x);
    const targetPol = dist < 5.5 ? 0.96 : 1.06;
    const targetRad = Math.max(9.8, Math.min(23.5 + extraRad, dist * 1.1 + 7.2 + extraRad));

    const lookAhead = Math.min(dist * 0.36, 4.0);
    desiredTarget = {
      x: isHole6Tee ? (ball.x + dirX * lookAhead) * 0.45 : ball.x + dirX * lookAhead,
      y: Math.max(0.25, ball.y + 0.15),
      z: ball.z + dirZ * lookAhead
    };

    if (withIntroOffset) {
      // Inicia un poco de lado y ligeramente arriba para hacer el paneo cinematográfico en cámara lenta hasta alinear con la bandera
      camAzimuth = targetAz - 0.52;
      camPolar = 0.74;
      camRadius = Math.min(29.0, targetRad + 5.0);
      camTarget = { x: desiredTarget.x, y: desiredTarget.y + 0.35, z: desiredTarget.z };
    }

    camPanState = {
      active: true,
      targetAzimuth: targetAz,
      targetPolar: targetPol,
      targetRadius: targetRad
    };
  }

  let currentHoleIdx = 0;
  let currentRoundScores = new Array(18).fill(null);
  let holeStrokes = 0;
  let consecutiveBirdies = 0; // 2 birdies seguidos -> +10% potencia con fuego en siguiente Driver
  let consecutivePars = 0;    // 3 pares seguidos -> +10% potencia con fuego en siguiente Driver
  let fireDriveReady = false; // Bono activo para el próximo tiro de salida con Driver
  let ballOnFire = false;     // Estela de fuego amarillo/naranja activa en el vuelo de la bola
  let interactMode = 'shoot';
  let selectedClub = 'driver'; // 'driver' | 'iron' | 'putter'
  let swayPhase = 0;
  let currentSwayAngle = 0;
  let wind = { angle: 0, speedKmh: 8, vx: 0, vz: 0 };
  let animId = null;
  let clockTime = 0;
  let calloutTimer = null;

  let gridRows = 15;
  let gridCols = 11;
  let holeGrid = [];
  let vertexHeights = []; // Matriz (gridRows+1) x (gridCols+1) para terreno continuo sin cuadros salidos
  let currentGreenElev = 0; // Altura del green (0 normal, >0 para greens elevados como Hoyo 4, 5 y 15)
  let currentTeeElev = 0;   // Altura del tee de salida (ej. 1.5 en Hoyo 5, 1.85 en Hoyo 14)
  let currentTwoTier = false;
  let currentWavyGreen = false;
  let sandCenters = [];   // Centros de trampas ampliadas
  let edgeRoughSet = new Set(); // Orillas con pasto largo que frenan la bola antes de salirse del campo
  let greenSlopeDots = []; // Puntitos amarillos muy tenues en el green indicando hacia dónde cae la bola
  let roadCars = [];      // Coches animados en sentido contrario (Hoyo 5)
  let carDebris3D = [];   // Piezas desprendidas al pegarle a un coche (llanta, polvera, vidrios rotos)
  let skyBalloons = [];   // Globos aerostáticos de colores en movimiento (incl. amarillo "EL MOLINO")
  let skyBlimp = null;    // Zepelín amarillo cada 2 hoyos ("tu madre castor!")
  let skyPlane = null;    // Avioncito en Hoyos 1, 9 y 11 (solo castorcito atrás)
  let courseEagles = [];  // Dos águilas volando bajo de repente en el Hoyo 13 (y en El Bosque)
  let courseHerons = [];  // Garzas blancas paradas en el pantano a la izquierda del green del Hoyo 15
  let courseDucks = [];   // Patos nadando en los lagos de El Bosque
  let courseParrots = []; // Pericos verdes volando en El Bosque
  let bosqueCarts = [];   // 3 a 6 carritos de golf llenos de gente (amarillo, blanco, rojo, negro, azul, naranja) yendo a otro hoyo en El Bosque
  let bosqueWaterfallFX = []; // Espuma/gotas animadas de la cascada sobre piedras negras en El Bosque Hoyo 13
  let courseDeers = [];   // Venados chiquitos del Molino (pasando cada 2 hoyos, corriendo cada 5 dejando marcas, y comiendo hierba)
  let courseTorero = null; // Torerito chiquitito con capote toreando cerca del green (Hoyos 7, 9, 12 y 14)
  let partyCarts = [];     // Carritos de golf fiesteros (1 o 2 juntos, blanco/negro) pasando por el rough con música y amigos!
  let courseSpectators = []; // Galería de espectadores esperando el tiro para aplaudir (Hoyos 1, 9 y 18)
  let spectatorsClapUntil = 0;
  let deerTrackCount = 0;
  let cupPos = { x: 0, y: 0, z: 0 };
  let teePos = { x: 0, y: 0, z: 0 };
  let treeObstacles = [];
  let rockObstacles = [];
  let buildingObstacles = []; // Edificios residenciales 3D a la derecha del Hoyo 6 (blanco alto alto + café)
  let riverFlowStreaks = [];  // Corriente animada de agua y espuma en el río izquierdo
  let leftCanyonWall = null; // Pared rocosa espectacular tipo cañón a la izquierda del Hoyo 18 (rebota hacia la derecha)

  let ball = {
    x: 0, y: 0, z: 0,
    vx: 0, vy: 0, vz: 0,
    lastSafeX: 0, lastSafeY: 0, lastSafeZ: 0,
    moving: false, inAir: false
  };

  let activePointers = new Map();
  let dragState = { mode: null, startX: 0, startY: 0, curX: 0, curY: 0, lastPinch: 0 };

  function initThree() {
    if (renderer || typeof THREE === 'undefined' || !canvas) return;
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(37, 1, 0.1, 140);

    const hemi = new THREE.HemisphereLight(0xffffff, 0x7c8ea0, 0.92);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfffaf0, 1.05);
    sun.position.set(14, 26, 16);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 1024;
    sun.shadow.mapSize.height = 1024;
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 75;
    sun.shadow.camera.left = -20;
    sun.shadow.camera.right = 20;
    sun.shadow.camera.top = 20;
    sun.shadow.camera.bottom = -20;
    scene.add(sun);

    const fill = new THREE.DirectionalLight(0xdbeafe, 0.35);
    fill.position.set(-14, 12, -12);
    scene.add(fill);

    const { colorTex, bumpTex } = createGolfBallTextures();
    molinoBallTex = colorTex;
    bosqueBallTex = createBosqueBallColorTex();
    const ballGeo = new THREE.SphereGeometry(0.135, 28, 24);
    const ballMat = new THREE.MeshStandardMaterial({
      map: currentCourseId === 'bosque' ? bosqueBallTex : molinoBallTex,
      bumpMap: bumpTex,
      bumpScale: 0.035,
      roughness: 0.82,
      metalness: 0.0
    });
    ballMesh = new THREE.Mesh(ballGeo, ballMat);
    ballMesh.castShadow = true;
    scene.add(ballMesh);

    const shGeo = new THREE.CircleGeometry(0.15, 16);
    const shMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.28, depthWrite: false });
    shadowMesh = new THREE.Mesh(shGeo, shMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    scene.add(shadowMesh);

    // Línea de puntos 3D MUY DELGADA y sutil para mostrar la trayectoria parabólica antes de soltar el tiro
    aimDots = [];
    const dotGeo = new THREE.SphereGeometry(0.042, 8, 8);
    for (let i = 0; i < 26; i++) {
      const t = i / 25;
      const dotMat = new THREE.MeshBasicMaterial({
        color: i === 25 ? 0xfde047 : 0xffffff,
        transparent: true,
        opacity: 0.72 - t * 0.22
      });
      const dot = new THREE.Mesh(dotGeo, dotMat);
      dot.visible = false;
      scene.add(dot);
      aimDots.push(dot);
    }

    const lineGeo = new THREE.BufferGeometry();
    const lineMat = new THREE.LineDashedMaterial({ color: 0xffffff, dashSize: 0.2, gapSize: 0.16, transparent: true, opacity: 0.12 });
    aimLine = new THREE.Line(lineGeo, lineMat);
    aimLine.visible = false;
    scene.add(aimLine);

    const ringGeo = new THREE.RingGeometry(0.18, 0.24, 24);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.78, side: THREE.DoubleSide });
    aimRing = new THREE.Mesh(ringGeo, ringMat);
    aimRing.rotation.x = -Math.PI / 2;
    aimRing.visible = false;
    scene.add(aimRing);

    resize3D();
  }

  function resize3D() {
    if (!renderer || !camera || !canvasWrap) return;
    const rect = canvasWrap.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    renderer.setSize(rect.width, rect.height, false);
    camera.aspect = rect.width / rect.height;
    camera.updateProjectionMatrix();
  }

  function updateCameraTransform() {
    if (!camera) return;
    camPolar = Math.max(0.28, Math.min(1.24, camPolar));
    camRadius = Math.max(7.5, Math.min(44.0, camRadius));

    const sinP = Math.sin(camPolar);
    camera.position.set(
      camTarget.x + camRadius * sinP * Math.cos(camAzimuth),
      camTarget.y + camRadius * Math.cos(camPolar),
      camTarget.z + camRadius * sinP * Math.sin(camAzimuth)
    );
    camera.lookAt(camTarget.x, camTarget.y, camTarget.z);
  }

  function gridToWorld(r, c) {
    const x = (c - (gridCols - 1) / 2) * TILE_SIZE;
    const z = (r - (gridRows - 1) / 2) * TILE_SIZE;
    return { x, z };
  }

  function tileHeightForChar(ch) {
    // Alturas suaves que se promedian con los vecinos en cada vértice (terreno continuo sin escalones!)
    if (ch === 'P') return currentGreenElev;
    if (ch === 'Q') return currentGreenElev + 0.42; // 2do piso del green (Hoyos 8 y 12)
    if (ch === 'Z') return currentGreenElev + 0.80; // 3er piso del green (Hoyo 12)
    if (ch === 'B') return currentTeeElev;
    if (ch === 'X') return 4.15;   // Tee espectacular súper alto ~7 pisos (Hoyo 18)
    if (ch === 'F') return 3.15;   // Tee muy alto (Hoyo 17)
    if (ch === 'M') return 3.45;   // Montaña lateral alta (Hoyo 17)
    if (ch === 'D') return 2.35;   // Meseta muy alta (Hoyo 5 y 17)
    if (ch === 'H') return 1.50;   // Tee / plataforma 3 pisos arriba (Hoyos 5, 10, 16, 17)
    if (ch === 'U') return 0.55;   // Tee / plataforma 1 piso arriba (Hoyo 7)
    if (ch === 'E') return 0.88;   // Rough en pendiente marcada hacia el fairway (Hoyos 6 y 9)
    if (ch === '1') return 0.28;
    if (ch === '2') return 0.68;
    if (ch === '3') return 1.08;
    if (ch === 'A') return 0.48;   // Trampa de arena LEVANTADA
    if (ch === 'L') return -0.65;  // Fairway un piso abajo (como Hoyo 2)
    if (ch === 'V') return -0.18;
    if (ch === 'S' || ch === 's') return -0.16; // Trampa de arena hundida naturalmente en el terreno (sin platos)
    if (ch === 'C') return 0.04;   // Calle con tráfico (OB)
    if (ch === 'W') return -0.58;
    return 0;
  }

  function computeVertexHeights() {
    vertexHeights = [];
    for (let vr = 0; vr <= gridRows; vr++) {
      const row = [];
      for (let vc = 0; vc <= gridCols; vc++) {
        // Promediar las 4 celdas adyacentes que comparten este vértice
        let sum = 0;
        let count = 0;
        let touchesP = false;
        let touchesQ = false;
        let touchesZ = false;
        const cells = [
          [vr - 1, vc - 1],
          [vr - 1, vc],
          [vr, vc - 1],
          [vr, vc]
        ];
        for (const [r, c] of cells) {
          if (r >= 0 && r < gridRows && c >= 0 && c < gridCols) {
            const ch = holeGrid[r][c];
            if (ch && ch !== '.' && ch !== 'W') {
              if (ch === 'P') touchesP = true;
              if (ch === 'Q') touchesQ = true;
              if (ch === 'Z') touchesZ = true;
              sum += tileHeightForChar(ch);
              count++;
            }
          }
        }
        // Green con desniveles naturales en TODOS los hoyos (+ pisos 'Q'/'Z' en greens multi-piso)
        const gWave = (Math.sin(vr * 1.15 + vc * 0.95 + currentHoleIdx * 1.7) * 0.11 +
          Math.cos(vr * 0.75 - vc * 1.1 + currentHoleIdx * 1.1) * 0.07) * (currentWavyGreen ? 1.45 : 1.0);
        const activeHole = getActiveHoles()[currentHoleIdx];
        const isHole6 = currentCourseId === 'molino' && activeHole && activeHole.num === 6;
        const isBosqueHole5 = currentCourseId === 'bosque' && activeHole && activeHole.num === 5;
        if (touchesZ && touchesQ) {
          row.push(currentGreenElev + 0.61 + gWave * 0.5);
        } else if (touchesZ) {
          row.push(currentGreenElev + 0.80 + gWave * 0.65);
        } else if (touchesP && touchesQ) {
          row.push(currentGreenElev + 0.21 + gWave * 0.5);
        } else if (touchesQ) {
          row.push(currentGreenElev + 0.42 + gWave * 0.65);
        } else if (touchesP) {
          row.push(currentGreenElev + gWave);
        } else if (isHole6) {
          // Hoyo 6: Declive continuo de derecha (edificios, vc alto) a izquierda (río, vc=2) a partir de los edificios
          const hByCol = [0.0, 0.0, 0.02, 0.11, 0.22, 0.46, 0.84, 1.38, 1.94];
          const crossH = hByCol[Math.min(hByCol.length - 1, vc)];
          if (vr >= 13) {
            // Salida plana alrededor del tee 'B' para que la bola repose firme, subiendo solo en la base derecha del edificio blanco
            row.push(vc >= 6 ? crossH * (vr === 13 ? 0.88 : 0.60) : 0.0);
          } else if (vr === 12) {
            // Inicio de los edificios: comienza a inclinarse de derecha a izquierda
            row.push(crossH * (vc >= 6 ? 1.0 : 0.65));
          } else if (vr >= 5 && vr <= 11) {
            // Zona completa a partir de los edificios y todo el fairway: declive franco de derecha a izquierda
            row.push(crossH);
          } else if (vr === 4) {
            // Transición suave llegando al green
            row.push(crossH * 0.62);
          } else {
            row.push(count === 0 ? 0 : sum / count);
          }
        } else if (isBosqueHole5 && vr >= 3 && vr <= 21) {
          // El Bosque Hoyo 5: inclinación suave de izquierda a derecha hacia el lago protector
          const baseH = count === 0 ? 0 : sum / count;
          const rightTilt = Math.max(0, (8 - vc) * 0.095);
          row.push(baseH + rightTilt);
        } else {
          row.push(count === 0 ? 0 : sum / count);
        }
      }
      vertexHeights.push(row);
    }
  }

  // Interpolación bilineal continua de la altura del terreno en cualquier punto (x, z)
  function getContinuousHeight(x, z) {
    if (!vertexHeights.length) return 0;
    const fx = x / TILE_SIZE + gridCols / 2;
    const fz = z / TILE_SIZE + gridRows / 2;
    const c0 = Math.floor(fx);
    const r0 = Math.floor(fz);
    if (r0 < 0 || r0 >= gridRows || c0 < 0 || c0 >= gridCols) return 0;
    const tx = Math.max(0, Math.min(1, fx - c0));
    const tz = Math.max(0, Math.min(1, fz - r0));

    const h00 = vertexHeights[r0][c0];
    const h10 = vertexHeights[r0][c0 + 1];
    const h01 = vertexHeights[r0 + 1][c0];
    const h11 = vertexHeights[r0 + 1][c0 + 1];

    const hx0 = h00 * (1 - tx) + h10 * tx;
    const hx1 = h01 * (1 - tx) + h11 * tx;
    return hx0 * (1 - tz) + hx1 * tz;
  }

  function isPointInEnlargedSand(x, z) {
    for (const sc of sandCenters) {
      if (Math.hypot(x - sc.x, z - sc.z) < sc.r) return true;
    }
    return false;
  }

  function worldToTile(x, z) {
    const c = Math.round(x / TILE_SIZE + (gridCols - 1) / 2);
    const r = Math.round(z / TILE_SIZE + (gridRows - 1) / 2);
    if (r < 0 || r >= gridRows || c < 0 || c >= gridCols) return { type: 'O', h: 0 };
    const ch = holeGrid[r][c];
    if (!ch || ch === '.') return { type: 'O', h: 0 };
    const h = ch === 'W' ? -0.58 : getContinuousHeight(x, z);
    // Green de 2 o 3 pisos ('Q', 'Z') y green normal ('P') cuentan todos como 'P' (solo Putter)
    if (ch === 'Q' || ch === 'Z') {
      return { type: 'P', h, r, c, raw: ch };
    }
    // Trampas de arena puras del terreno (normal 'S', levantada 'A', chiquita 's', sin platos encima)
    if (ch === 'S' || ch === 'A' || ch === 's') {
      return { type: 'S', h, r, c };
    }
    return { type: ch, h, r, c };
  }

  function getSmoothHeight(x, z) {
    return getContinuousHeight(x, z);
  }

  // ==================== CONSTRUIR DIORAMA 3D (CON HOYOS EN L Y DESNIVELES) ====================
  function build3DHole(idx) {
    if (!scene) return;
    if (courseGroup) {
      scene.remove(courseGroup);
      courseGroup.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
    }

    courseGroup = new THREE.Group();
    treeObstacles = [];
    rockObstacles = [];
    buildingObstacles = [];
    riverFlowStreaks = [];
    leftCanyonWall = null;
    sandCenters = [];
    edgeRoughSet = new Set();
    greenSlopeDots = [];
    roadCars = [];
    carDebris3D = [];
    skyBalloons = [];
    skyBlimp = null;
    skyPlane = null;
    courseEagles = [];
    courseHerons = [];
    courseDucks = [];
    courseParrots = [];
    bosqueCarts = [];
    bosqueWaterfallFX = [];
    courseDeers = [];
    courseTorero = null;
    partyCarts = [];
    courseSpectators = [];
    spectatorsClapUntil = 0;
    deerTrackCount = 0;
    flagMesh = null;

    const isBosque = currentCourseId === 'bosque';
    if (ballMesh && ballMesh.material && molinoBallTex && bosqueBallTex) {
      ballMesh.material.map = isBosque ? bosqueBallTex : molinoBallTex;
      ballMesh.material.needsUpdate = true;
    }
    const meta = getActiveHoles()[idx];
    currentGreenElev = typeof meta.greenElev === 'number' ? meta.greenElev : 0;
    currentTeeElev = typeof meta.teeElev === 'number' ? meta.teeElev : 0;
    currentTwoTier = !!meta.twoTierGreen;
    currentWavyGreen = !!meta.wavyGreen;
    holeGrid = meta.grid.map((row) => row.split(''));
    gridRows = holeGrid.length;
    gridCols = holeGrid[0].length;
    computeVertexHeights();

    // Helper para construir un bloque 3D con la cara superior suavemente inclinada y paredes de tierra rojiza solo en bordes exteriores (sin líneas de cuadrícula!)
    function createSlopedTileGeometry(x, z, hNW, hNE, hSE, hSW, bottomY, expN, expS, expW, expE) {
      const half = TILE_SIZE * 0.502;
      const x0 = x - half, x1 = x + half;
      const z0 = z - half, z1 = z + half;

      // Top (2 triángulos: NW-SW-SE y NW-SE-NE) con UVs para texturas sutiles (ej. cuadrícula de lectura en el green)
      const positions = new Float32Array([
        x0, hNW, z0,  x0, hSW, z1,  x1, hSE, z1,
        x0, hNW, z0,  x1, hSE, z1,  x1, hNE, z0
      ]);
      const topUVs = new Float32Array([
        0, 1,  0, 0,  1, 0,
        0, 1,  1, 0,  1, 1
      ]);
      const topGeo = new THREE.BufferGeometry();
      topGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      topGeo.setAttribute('uv', new THREE.BufferAttribute(topUVs, 2));
      topGeo.computeVertexNormals();

      // Paredes exteriores de tierra rojiza + tapa inferior sólida (sin líneas de cuadrícula internas!)
      const sp = [];
      const suv = [];
      const pushQuad = (ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz) => {
        sp.push(ax, ay, az, bx, by, bz, cx, cy, cz, ax, ay, az, cx, cy, cz, dx, dy, dz);
        suv.push(0, 1, 1, 1, 1, 0, 0, 1, 1, 0, 0, 0);
      };
      if (expN) pushQuad(x1, hNE, z0, x0, hNW, z0, x0, bottomY, z0, x1, bottomY, z0);
      if (expS) pushQuad(x0, hSW, z1, x1, hSE, z1, x1, bottomY, z1, x0, bottomY, z1);
      if (expW) pushQuad(x0, hNW, z0, x0, hSW, z1, x0, bottomY, z1, x0, bottomY, z0);
      if (expE) pushQuad(x1, hSE, z1, x1, hNE, z0, x1, bottomY, z0, x1, bottomY, z1);

      // Tapa inferior sólida de tierra rojiza (sin líneas)
      pushQuad(x0, bottomY, z0, x1, bottomY, z0, x1, bottomY, z1, x0, bottomY, z1);

      const sideGeo = new THREE.BufferGeometry();
      sideGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(sp), 3));
      sideGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(suv), 2));
      sideGeo.computeVertexNormals();

      return { topGeo, sideGeo };
    }

    // Textura cálida de tierra rojiza estratificada para la base y costados del hoyo
    const earthCanvas = document.createElement('canvas');
    earthCanvas.width = 256;
    earthCanvas.height = 128;
    const ectx = earthCanvas.getContext('2d');
    const eg = ectx.createLinearGradient(0, 0, 0, 128);
    eg.addColorStop(0, '#9d4429');
    eg.addColorStop(0.38, '#87361f');
    eg.addColorStop(0.75, '#722c18');
    eg.addColorStop(1, '#5e2212');
    ectx.fillStyle = eg;
    ectx.fillRect(0, 0, 256, 128);
    ectx.strokeStyle = 'rgba(196, 108, 72, 0.28)';
    ectx.lineWidth = 5;
    for (let ly = 22; ly <= 104; ly += 26) {
      ectx.beginPath();
      for (let lx = 0; lx <= 256; lx += 16) {
        const wy = ly + Math.sin(lx * 0.05 + ly) * 4;
        if (lx === 0) ectx.moveTo(lx, wy);
        else ectx.lineTo(lx, wy);
      }
      ectx.stroke();
    }
    const redEarthTex = new THREE.CanvasTexture(earthCanvas);
    redEarthTex.colorSpace = THREE.SRGBColorSpace;
    redEarthTex.wrapS = THREE.RepeatWrapping;
    redEarthTex.wrapT = THREE.ClampToEdgeWrapping;

    const matDirtSide = new THREE.MeshStandardMaterial({ map: redEarthTex, roughness: 0.94, side: THREE.DoubleSide });
    const matWaterBed = new THREE.MeshStandardMaterial({ color: 0x722c18, roughness: 0.95 });

    // Textura del GREEN con color distinto (verde esmeralda claro) y cuadrícula muy fina apenas perceptible para leer caídas
    function makeGreenGridMat(baseHex) {
      const gc = document.createElement('canvas');
      gc.width = 128;
      gc.height = 128;
      const gctx = gc.getContext('2d');
      gctx.fillStyle = baseHex;
      gctx.fillRect(0, 0, 128, 128);
      // Mini cuadrícula 3x3 ultra sutil para percibir los desniveles y caídas del green
      gctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      gctx.lineWidth = 1.25;
      for (let i = 0; i <= 3; i++) {
        const p = Math.round((i / 3) * 128) + 0.5;
        gctx.beginPath(); gctx.moveTo(p, 0); gctx.lineTo(p, 128); gctx.stroke();
        gctx.beginPath(); gctx.moveTo(0, p); gctx.lineTo(128, p); gctx.stroke();
      }
      gctx.strokeStyle = 'rgba(10, 60, 28, 0.08)';
      gctx.lineWidth = 1;
      for (let i = 1; i < 3; i++) {
        const p = Math.round((i / 3) * 128) + 2;
        gctx.beginPath(); gctx.moveTo(p, 0); gctx.lineTo(p, 128); gctx.stroke();
        gctx.beginPath(); gctx.moveTo(0, p); gctx.lineTo(128, p); gctx.stroke();
      }
      const gTex = new THREE.CanvasTexture(gc);
      gTex.colorSpace = THREE.SRGBColorSpace;
      return new THREE.MeshStandardMaterial({ map: gTex, roughness: 0.76, flatShading: false });
    }
    const matGreenP = makeGreenGridMat('#9af282');
    const matGreenQ = makeGreenGridMat('#a8f792');
    const matGreenZ = makeGreenGridMat('#b7fca4');
    const matWater = new THREE.MeshStandardMaterial({
      color: 0x0e63c2,
      roughness: 0.16,
      metalness: 0.14,
      transparent: true,
      opacity: 0.92
    });
    const matSand = new THREE.MeshStandardMaterial({ color: 0xf4df8c, roughness: 0.9 });
    const matTreeDirt = new THREE.MeshStandardMaterial({ color: 0x6f4d2d, roughness: 0.95 });
    const matTrunk = new THREE.MeshStandardMaterial({ color: 0x4a2c16, roughness: 0.9 });
    const matLeaves1 = new THREE.MeshStandardMaterial({ color: 0x77b832, roughness: 0.72, flatShading: true });
    const matLeaves2 = new THREE.MeshStandardMaterial({ color: 0x5ea328, roughness: 0.72, flatShading: true });
    const matRoughTuft = new THREE.MeshStandardMaterial({ color: isBosque ? 0xc9be3c : 0x3d8b27, roughness: 0.85, flatShading: true });
    const matSpikyYellow1 = new THREE.MeshStandardMaterial({ color: 0xe6c838, roughness: 0.78, flatShading: true });
    const matSpikyYellow2 = new THREE.MeshStandardMaterial({ color: 0xd1af24, roughness: 0.82, flatShading: true });
    const matBlackLakeRock1 = new THREE.MeshStandardMaterial({ color: 0x16161a, roughness: 0.9, metalness: 0.05, flatShading: true });
    const matBlackLakeRock2 = new THREE.MeshStandardMaterial({ color: 0x26262b, roughness: 0.88, metalness: 0.06, flatShading: true });
    const spikyBladeTallGeo = new THREE.ConeGeometry(0.042, 0.74, 4);
    const spikyBladeMidGeo = new THREE.ConeGeometry(0.036, 0.56, 4);
    const lakeRockGeo = new THREE.DodecahedronGeometry(0.19, 0);

    function addBosqueSpikyPlant(px, py, pz, seed) {
      const grp = new THREE.Group();
      const blades = 6 + (seed % 3);
      for (let b = 0; b < blades; b++) {
        const isTall = b % 2 === 0;
        const blade = new THREE.Mesh(
          isTall ? spikyBladeTallGeo : spikyBladeMidGeo,
          (b + seed) % 2 === 0 ? matSpikyYellow1 : matSpikyYellow2
        );
        const ang = (b / blades) * Math.PI * 2 + (seed % 5) * 0.25;
        const tilt = isTall ? 0.16 + ((seed + b) % 3) * 0.06 : 0.32 + ((seed + b) % 3) * 0.07;
        const hBlade = isTall ? 0.74 : 0.56;
        const scY = 0.88 + ((seed * 7 + b * 11) % 5) * 0.08;
        blade.scale.set(1, scY, 1);
        blade.position.set(Math.cos(ang) * 0.07, (hBlade * scY) * 0.44, Math.sin(ang) * 0.07);
        blade.rotation.z = -Math.cos(ang) * tilt;
        blade.rotation.x = Math.sin(ang) * tilt;
        blade.rotation.y = ang;
        grp.add(blade);
      }
      grp.position.set(px, py, pz);
      courseGroup.add(grp);
    }
    const matRockMain = new THREE.MeshStandardMaterial({ color: 0x7b523b, roughness: 0.94, metalness: 0.02, flatShading: true });
    const matRockDark = new THREE.MeshStandardMaterial({ color: 0x5c3d2e, roughness: 0.96, metalness: 0.02, flatShading: true });
    const matRockLight = new THREE.MeshStandardMaterial({ color: 0x947058, roughness: 0.92, metalness: 0.02, flatShading: true });
    const matRoad = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.88 });
    const matRoadLine = new THREE.MeshBasicMaterial({ color: 0xfacc15 });

    let pSumX = 0, pSumZ = 0, pCount = 0;
    let qSumX = 0, qSumZ = 0, qCount = 0;
    let zSumX = 0, zSumZ = 0, zCount = 0;
    let roadMinZ = Infinity, roadMaxZ = -Infinity, roadSumX = 0, roadCount = 0;
    for (let r = 0; r < gridRows; r++) {
      for (let c = 0; c < gridCols; c++) {
        const cell = holeGrid[r][c];
        if (cell === 'P') {
          const w = gridToWorld(r, c);
          pSumX += w.x;
          pSumZ += w.z;
          pCount++;
        } else if (cell === 'Q') {
          const w = gridToWorld(r, c);
          qSumX += w.x;
          qSumZ += w.z;
          qCount++;
        } else if (cell === 'Z') {
          const w = gridToWorld(r, c);
          zSumX += w.x;
          zSumZ += w.z;
          zCount++;
        } else if (cell === 'C') {
          const w = gridToWorld(r, c);
          roadSumX += w.x;
          roadCount++;
          if (w.z < roadMinZ) roadMinZ = w.z;
          if (w.z > roadMaxZ) roadMaxZ = w.z;
        }
      }
    }
    // En green multi-piso, la bandera va en el piso más alto ('Z' > 'Q' > 'P')
    const avgPX = zCount ? zSumX / zCount : qCount ? qSumX / qCount : pCount ? pSumX / pCount : 0;
    const avgPZ = zCount ? zSumZ / zCount : qCount ? qSumZ / qCount : pCount ? pSumZ / pCount : -4;

    let foundTee = false;

    for (let r = 0; r < gridRows; r++) {
      for (let c = 0; c < gridCols; c++) {
        const ch = holeGrid[r][c];
        // '.' = vacío fuera de la cuadrícula (forma real de L -> Out of Bounds!)
        if (!ch || ch === '.') continue;

        const { x, z } = gridToWorld(r, c);
        const checker = (r + c) % 2 === 0;

        if (ch === 'W') {
          const baseGeo = new THREE.BoxGeometry(TILE_SIZE, 0.55, TILE_SIZE);
          const base = new THREE.Mesh(baseGeo, matWaterBed);
          base.position.set(x, -0.85, z);
          courseGroup.add(base);

          const wGeo = new THREE.BoxGeometry(TILE_SIZE, 0.44, TILE_SIZE);
          const wMesh = new THREE.Mesh(wGeo, matWater);
          wMesh.position.set(x, -0.36, z);
          wMesh.receiveShadow = true;
          courseGroup.add(wMesh);

          // Piedras negras volcánicas en las orillas de TODOS los lagos de El Bosque
          if (isBosque) {
            const lakeShoreDirs = [
              { dr: -1, dc: 0, ax: 0, az: -1 },
              { dr: 1, dc: 0, ax: 0, az: 1 },
              { dr: 0, dc: -1, ax: -1, az: 0 },
              { dr: 0, dc: 1, ax: 1, az: 0 }
            ];
            lakeShoreDirs.forEach((d, dIdx) => {
              const nr = r + d.dr;
              const nc = c + d.dc;
              const nch = (nr >= 0 && nr < gridRows && nc >= 0 && nc < gridCols) ? holeGrid[nr][nc] : '.';
              if (nch !== 'W') {
                for (let rk = 0; rk < 3; rk++) {
                  const seed = r * 31 + c * 17 + dIdx * 13 + rk * 7;
                  const along = ((rk - 1) * 0.34 + ((seed % 5) - 2) * 0.03) * TILE_SIZE;
                  const inset = TILE_SIZE * 0.46 + ((seed % 3) - 1) * 0.04;
                  const rx = x + d.ax * inset + (d.az !== 0 ? along : 0);
                  const rz = z + d.az * inset + (d.ax !== 0 ? along : 0);
                  const rock = new THREE.Mesh(lakeRockGeo, seed % 2 === 0 ? matBlackLakeRock1 : matBlackLakeRock2);
                  const sx = 0.85 + (seed % 5) * 0.14;
                  const sy = 0.55 + ((seed * 3) % 4) * 0.14;
                  const sz = 0.85 + ((seed * 5) % 5) * 0.13;
                  rock.scale.set(sx, sy, sz);
                  rock.position.set(rx, -0.14 + sy * 0.08, rz);
                  rock.rotation.set((seed % 7) * 0.4, (seed % 11) * 0.55, (seed % 5) * 0.35);
                  rock.castShadow = true;
                  rock.receiveShadow = true;
                  courseGroup.add(rock);
                }
              }
            });
          }
          continue;
        }

        const hNW = vertexHeights[r][c];
        const hNE = vertexHeights[r][c + 1];
        const hSW = vertexHeights[r + 1][c];
        const hSE = vertexHeights[r + 1][c + 1];
        const extraH = (hNW + hNE + hSW + hSE) * 0.25;
        const slabBottom = -1.15;

        let topColor = isBosque
          ? (checker ? 0xb4d147 : 0xa1be3b)
          : (checker ? 0x87d446 : 0x72c23c);
        const isSandTile = ch === 'S' || ch === 'A' || ch === 's';
        if (ch === 'P') topColor = 0x9af282;
        else if (ch === 'Q') topColor = 0xa8f792;
        else if (ch === 'Z') topColor = 0xb7fca4;
        else if (ch === 'B') topColor = isBosque ? 0xc2dc59 : 0x96ef7d;
        else if (ch === 'H' || ch === 'U' || ch === 'D' || ch === 'F' || ch === 'X') {
          topColor = isBosque ? (checker ? 0xc4de5a : 0xb1cc4a) : (checker ? 0x9ee258 : 0x89d14a);
        } else if (ch === 'M') topColor = checker ? 0x5d6e3f : 0x4f5f35;
        else if (ch === '1') topColor = isBosque ? (checker ? 0xbcd74f : 0xa9c542) : (checker ? 0x8fd94c : 0x7ac740);
        else if (ch === '2' || ch === '3') topColor = isBosque ? (checker ? 0xc5df58 : 0xb2cd49) : (checker ? 0x97df54 : 0x82cd47);
        else if (ch === 'L') topColor = isBosque ? (checker ? 0x9cb838 : 0x8ca82e) : (checker ? 0x6fb83b : 0x5ea831);
        else if (ch === 'V') topColor = isBosque ? (checker ? 0xa3bf3d : 0x92ae33) : (checker ? 0x74be3e : 0x64ae33);
        else if (ch === 'R' || ch === 'E') topColor = isBosque ? (checker ? 0xcbc242 : 0xbdb336) : (checker ? 0x5ea432 : 0x51942a);
        else if (isSandTile) topColor = 0xf4df8c;
        else if (ch === 'C') topColor = 0x334155;
        else if (ch === 'T' || ch === 'K') topColor = 0x6f4d2d;

        const isEmptyOB = (nr, nc) => {
          if (nr < 0 || nr >= gridRows || nc < 0 || nc >= gridCols) return true;
          const nch = holeGrid[nr][nc];
          return !nch || nch === '.';
        };
        const isFairwayLike = ch === 'G' || ch === '1' || ch === '2' || ch === '3' || ch === 'V' || ch === 'L';
        const isEdgeRough = isFairwayLike && (isEmptyOB(r, c - 1) || isEmptyOB(r, c + 1) || isEmptyOB(r - 1, c) || isEmptyOB(r + 1, c));
        if (isEdgeRough) {
          edgeRoughSet.add(`${r},${c}`);
          topColor = isBosque ? (checker ? 0xc7bd3a : 0xbab032) : (checker ? 0x579e2e : 0x4d9027);
        }

        const isExposed = (nr, nc) => {
          if (nr < 0 || nr >= gridRows || nc < 0 || nc >= gridCols) return true;
          const nch = holeGrid[nr][nc];
          return !nch || nch === '.' || nch === 'W';
        };
        const topMat = new THREE.MeshStandardMaterial({ color: topColor, roughness: 0.82, flatShading: false });
        const { topGeo, sideGeo } = createSlopedTileGeometry(
          x, z, hNW, hNE, hSE, hSW, slabBottom,
          isExposed(r - 1, c), isExposed(r + 1, c), isExposed(r, c - 1), isExposed(r, c + 1)
        );

        const topMesh = new THREE.Mesh(
          topGeo,
          ch === 'P'
            ? matGreenP
            : ch === 'Q'
              ? matGreenQ
              : ch === 'Z'
                ? matGreenZ
                : isSandTile
                  ? matSand
                  : ch === 'C'
                    ? matRoad
                    : ch === 'T' || ch === 'K'
                      ? matTreeDirt
                      : topMat
        );
        topMesh.receiveShadow = true;
        courseGroup.add(topMesh);

        // Línea divisoria amarilla en la calle de coches ('C')
        if (ch === 'C' && c > 0 && holeGrid[r][c - 1] === 'C') {
          const dashGeo = new THREE.BoxGeometry(0.08, 0.02, TILE_SIZE * 0.48);
          const dash = new THREE.Mesh(dashGeo, matRoadLine);
          dash.position.set(x - TILE_SIZE * 0.5, extraH + 0.03, z);
          courseGroup.add(dash);
        }

        const sideMesh = new THREE.Mesh(sideGeo, matDirtSide);
        sideMesh.receiveShadow = true;
        sideMesh.castShadow = true;
        courseGroup.add(sideMesh);

        // Pasto un poco más largo en los cuadros de la orilla antes de salir del campo (detiene la bola!)
        if (isEdgeRough) {
          for (let k = 0; k < 4; k++) {
            const tuftGeo = new THREE.ConeGeometry(0.11, 0.30, 4);
            const tuft = new THREE.Mesh(tuftGeo, matRoughTuft);
            const ox = ((k * 41 + r * 13) % 10 - 5) * 0.11;
            const oz = ((k * 59 + c * 17) % 10 - 5) * 0.11;
            tuft.position.set(x + ox, extraH + 0.14, z + oz);
            courseGroup.add(tuft);
          }
          // En El Bosque: plantas altas y picudas amarillas en el rough lateral
          if (isBosque) {
            const pCountSpiky = ((r + c) % 2 === 0) ? 2 : 1;
            for (let sp = 0; sp < pCountSpiky; sp++) {
              const seedSp = r * 29 + c * 19 + sp * 11;
              const ox = ((seedSp * 13) % 10 - 5) * 0.13;
              const oz = ((seedSp * 23) % 10 - 5) * 0.13;
              addBosqueSpikyPlant(x + ox, extraH + 0.01, z + oz, seedSp);
            }
          }
        }

        // Líneas amarillas en SIMETRÍA EXACTA sobre las rayitas difuminadas de la cuadrícula 3x3 del green (ambos campos!)
        if (ch === 'P' || ch === 'Q' || ch === 'Z') {
          const sx = ((hNE + hSE) - (hNW + hSW)) * 0.5;
          const sz = ((hSW + hSE) - (hNW + hNE)) * 0.5;
          const lineMatS = new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.52 });
          const gridLineOff = TILE_SIZE / 6; // Posición exacta de las 2 líneas internas de la cuadrícula 3x3 (1/3 y 2/3 del cuadro)

          // 1) Caída lateral (Eje X) fluyendo exactamente sobre las 2 rayas horizontales de la cuadrícula
          if (Math.abs(sx) > 0.015) {
            const dirX = sx > 0 ? -1 : 1;
            const spdX = Math.min(0.013, 0.0032 + Math.abs(sx) * 0.025);
            const lineGeoX = new THREE.BoxGeometry(0.24, 0.007, 0.018);
            for (const zOff of [-gridLineOff, gridLineOff]) {
              const lm = new THREE.Mesh(lineGeoX, lineMatS);
              courseGroup.add(lm);
              greenSlopeDots.push({
                mesh: lm,
                cx: x,
                cz: z + zOff,
                dirX,
                dirZ: 0,
                phase: 0, // Sincronizadas en simetría perfecta (nada aleatorio!)
                speed: spdX
              });
            }
          }

          // 2) Caída frontal/trasera (Eje Z) fluyendo exactamente sobre las 2 rayas verticales de la cuadrícula
          if (Math.abs(sz) > 0.015) {
            const dirZ = sz > 0 ? -1 : 1;
            const spdZ = Math.min(0.013, 0.0032 + Math.abs(sz) * 0.025);
            const lineGeoZ = new THREE.BoxGeometry(0.018, 0.007, 0.24);
            for (const xOff of [-gridLineOff, gridLineOff]) {
              const lm = new THREE.Mesh(lineGeoZ, lineMatS);
              courseGroup.add(lm);
              greenSlopeDots.push({
                mesh: lm,
                cx: x + xOff,
                cz: z,
                dirX: 0,
                dirZ,
                phase: 0, // Sincronizadas en simetría perfecta sobre la cuadrícula
                speed: spdZ
              });
            }
          }
        }

        // En Hoyo 6 de El Molino, líneas muy sutiles en el fairway a partir de los edificios indicando el declive de derecha a izquierda
        if (!isBosque && meta.num === 6 && r >= 3 && r <= 11 && c >= 3 && c <= 6) {
          const lineGeoF = new THREE.BoxGeometry(0.28, 0.007, 0.02);
          const lineMatF = new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.34 });
          for (let k = 0; k < 2; k++) {
            const lm = new THREE.Mesh(lineGeoF, lineMatF);
            courseGroup.add(lm);
            const laneZ = (k - 0.5) * (TILE_SIZE * 0.44);
            greenSlopeDots.push({
              mesh: lm,
              cx: x,
              cz: z + laneZ,
              dirX: -1,
              dirZ: 0,
              phase: (k * 0.5 + r * 0.19 + c * 0.27) % 1,
              speed: 0.0095
            });
          }
        }

        if (ch === 'T') {
          // Árboles variados (altos que estorban el vuelo, medianos frondosos y bajos)
          // Materiales propios por árbol para poder volverlo transparente solo cuando estorbe la bola
          const variant = (r * 7 + c * 13 + idx) % 3;
          const isBosque18TallLeft = isBosque && meta.num === 18 && c <= 2;
          const heightScale = isBosque18TallLeft
            ? (1.75 + variant * 0.22)
            : (variant === 0 ? 1.55 : variant === 1 ? 1.15 : 0.85);
          const trunkH = 0.72 * heightScale;

          const tTrunkMat = matTrunk.clone();
          const tLeaf1Mat = matLeaves1.clone();
          const tLeaf2Mat = matLeaves2.clone();
          const treeMats = [tTrunkMat, tLeaf1Mat, tLeaf2Mat];

          const treeGroup = new THREE.Group();
          const trunkGeo = new THREE.CylinderGeometry(0.09, 0.16, trunkH, 7);
          const trunk = new THREE.Mesh(trunkGeo, tTrunkMat);
          trunk.position.set(0, trunkH / 2, 0);
          trunk.castShadow = true;
          treeGroup.add(trunk);

          const crownGroup = new THREE.Group();
          const mainCrownGeo = new THREE.DodecahedronGeometry(0.64, 0);
          const mainCrown = new THREE.Mesh(mainCrownGeo, checker ? tLeaf1Mat : tLeaf2Mat);
          mainCrown.position.set(0, trunkH + 0.55, 0);
          mainCrown.scale.set(1.08, heightScale * 0.95, 1.08);
          mainCrown.castShadow = true;
          mainCrown.receiveShadow = true;
          crownGroup.add(mainCrown);

          const side1Geo = new THREE.DodecahedronGeometry(0.45, 0);
          const side1 = new THREE.Mesh(side1Geo, tLeaf2Mat);
          side1.position.set(0.35, trunkH + 0.36, 0.24);
          side1.castShadow = true;
          crownGroup.add(side1);

          const side2Geo = new THREE.DodecahedronGeometry(0.42, 0);
          const side2 = new THREE.Mesh(side2Geo, tLeaf1Mat);
          side2.position.set(-0.32, trunkH + 0.42, -0.22);
          side2.castShadow = true;
          crownGroup.add(side2);

          if (variant === 0) {
            const topGeo = new THREE.DodecahedronGeometry(0.46, 0);
            const topM = new THREE.Mesh(topGeo, tLeaf1Mat);
            topM.position.set(0.06, trunkH + 1.25, -0.05);
            topM.castShadow = true;
            crownGroup.add(topM);
          }

          crownGroup.rotation.y = (r * 0.7 + c * 1.1) % Math.PI;
          treeGroup.add(crownGroup);
          treeGroup.position.set(x, extraH, z);
          courseGroup.add(treeGroup);

          treeObstacles.push({
            x,
            y: extraH + trunkH * 0.9,
            z,
            r: 0.46,
            h: extraH + trunkH + 1.35 * heightScale,
            mats: treeMats
          });
        }

        if (ch === 'K') {
          const rockGroup = new THREE.Group();
          const seed = (r * 31 + c * 17) % 10;
          const rMainMat = (seed % 2 === 0 ? matRockMain : matRockDark).clone();
          const rLightMat = matRockLight.clone();
          const rDarkMat = matRockDark.clone();
          const rockMats = [rMainMat, rLightMat, rDarkMat];

          const mainGeo = new THREE.DodecahedronGeometry(0.56, 0);
          const posAttr = mainGeo.attributes.position;
          for (let vi = 0; vi < posAttr.count; vi++) {
            const vx = posAttr.getX(vi);
            const vy = posAttr.getY(vi);
            const vz = posAttr.getZ(vi);
            const jitter = 0.86 + (((vi * 13 + seed * 7) % 11) / 11) * 0.28;
            posAttr.setXYZ(vi, vx * jitter, vy * (vy > 0 ? 1.15 : 0.72), vz * jitter);
          }
          mainGeo.computeVertexNormals();

          const mainRock = new THREE.Mesh(mainGeo, rMainMat);
          mainRock.position.set(0, 0.36, 0);
          mainRock.scale.set(1.18, 0.95 + (seed % 3) * 0.14, 1.05);
          mainRock.rotation.set(0.15, (r * 0.6 + c * 0.9), 0.1);
          mainRock.castShadow = true;
          mainRock.receiveShadow = true;
          rockGroup.add(mainRock);

          const subGeo = new THREE.DodecahedronGeometry(0.32, 0);
          const subRock = new THREE.Mesh(subGeo, rLightMat);
          subRock.position.set(0.32 * (seed % 2 === 0 ? 1 : -1), 0.18, 0.26);
          subRock.scale.set(1.25, 0.72, 0.95);
          subRock.rotation.set(0.3, seed * 0.5, -0.2);
          subRock.castShadow = true;
          subRock.receiveShadow = true;
          rockGroup.add(subRock);

          const smGeo = new THREE.DodecahedronGeometry(0.20, 0);
          const smRock = new THREE.Mesh(smGeo, rDarkMat);
          smRock.position.set(-0.34, 0.11, -0.22);
          smRock.scale.set(1.3, 0.65, 1.1);
          smRock.castShadow = true;
          smRock.receiveShadow = true;
          rockGroup.add(smRock);

          if (meta.tallBackRocks) {
            // Piedras MUY ALTAS atrás del green del Hoyo 12
            rockGroup.scale.set(1.22, 2.55 + (seed % 3) * 0.55, 1.22);
          }
          rockGroup.position.set(x, extraH, z);
          courseGroup.add(rockGroup);

          rockObstacles.push({ x, y: extraH + 0.35, z, r: 0.58, mats: rockMats });
        }

        if (ch === 'R' || ch === 'E') {
          for (let k = 0; k < 5; k++) {
            const tuftGeo = new THREE.ConeGeometry(0.12, 0.38, 4);
            const tuft = new THREE.Mesh(tuftGeo, matRoughTuft);
            const ox = ((k * 37) % 10 - 5) * 0.08;
            const oz = ((k * 53) % 10 - 5) * 0.08;
            tuft.position.set(x + ox, extraH + 0.18, z + oz);
            courseGroup.add(tuft);
          }
          if (isBosque) {
            for (let sp = 0; sp < 2; sp++) {
              const seedSp = r * 37 + c * 23 + sp * 17;
              const ox = ((seedSp * 19) % 10 - 5) * 0.12;
              const oz = ((seedSp * 29) % 10 - 5) * 0.12;
              addBosqueSpikyPlant(x + ox, extraH + 0.01, z + oz, seedSp);
            }
          }
        }

        if (ch === 'B' && !foundTee) {
          foundTee = true;
          teePos = { x, y: extraH + 0.19, z };
          // Pequeño parche/punto verde claro tipo tee-box + dos marquitas blancas de salida
          const teePadGeo = new THREE.CylinderGeometry(TILE_SIZE * 0.44, TILE_SIZE * 0.46, 0.03, 18);
          const teePadMat = new THREE.MeshStandardMaterial({ color: 0x9df486, roughness: 0.78 });
          const teePad = new THREE.Mesh(teePadGeo, teePadMat);
          teePad.position.set(x, extraH + 0.02, z);
          teePad.receiveShadow = true;
          courseGroup.add(teePad);

          const markerGeo = new THREE.SphereGeometry(0.068, 8, 8);
          // Marcas de salida NEGRAS en El Bosque (salidas de campeonato), blancas en El Molino
          const markerMat = new THREE.MeshStandardMaterial({ color: isBosque ? 0x111827 : 0xf8fafc, roughness: 0.35 });
          const mL = new THREE.Mesh(markerGeo, markerMat);
          mL.position.set(x - 0.56, extraH + 0.07, z);
          const mR = mL.clone();
          mR.position.x = x + 0.56;
          courseGroup.add(mL, mR);

          // Basurero chiquito de reja verde a un costado de la salida (izq. o der.), a veces con latitas y platos desechables!
          const sideSign = idx % 2 === 0 ? 1 : -1;
          const bx = x + sideSign * 0.92;
          const bz = z + 0.14;
          const by = getContinuousHeight(bx, bz);

          const meshCanvas = document.createElement('canvas');
          meshCanvas.width = 64;
          meshCanvas.height = 64;
          const mctx = meshCanvas.getContext('2d');
          mctx.clearRect(0, 0, 64, 64);
          mctx.strokeStyle = '#15803d';
          mctx.lineWidth = 3.2;
          for (let i = 0; i <= 64; i += 10) {
            mctx.beginPath(); mctx.moveTo(i, 0); mctx.lineTo(i, 64); mctx.stroke();
            mctx.beginPath(); mctx.moveTo(0, i); mctx.lineTo(64, i); mctx.stroke();
          }
          const wireTex = new THREE.CanvasTexture(meshCanvas);
          wireTex.colorSpace = THREE.SRGBColorSpace;
          wireTex.wrapS = THREE.RepeatWrapping;
          wireTex.wrapT = THREE.RepeatWrapping;
          wireTex.repeat.set(3, 2);

          const binGroup = new THREE.Group();
          const binWall = new THREE.Mesh(
            new THREE.CylinderGeometry(0.16, 0.14, 0.34, 14, 1, true),
            new THREE.MeshStandardMaterial({ map: wireTex, transparent: true, alphaTest: 0.25, side: THREE.DoubleSide, roughness: 0.6 })
          );
          binWall.position.y = 0.17;
          binWall.castShadow = true;
          binGroup.add(binWall);

          const rimMat = new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.5, metalness: 0.2 });
          const topRim = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.014, 6, 16), rimMat);
          topRim.rotation.x = Math.PI / 2;
          topRim.position.y = 0.34;
          const botBase = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.025, 14), rimMat);
          botBase.position.y = 0.012;
          binGroup.add(topRim, botBase);

          // En algunos hoyos (2 de cada 3), agregar pequeñas latas y platos desechables sucios adentro
          if (idx % 3 !== 2) {
            const can1 = new THREE.Mesh(
              new THREE.CylinderGeometry(0.036, 0.036, 0.11, 8),
              new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35, metalness: 0.4 })
            );
            can1.position.set(-0.04, 0.10, 0.02);
            can1.rotation.set(0.35, 0.2, 0.4);
            binGroup.add(can1);

            const can2 = new THREE.Mesh(
              new THREE.CylinderGeometry(0.036, 0.036, 0.11, 8),
              new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.35, metalness: 0.4 })
            );
            can2.position.set(0.05, 0.14, -0.03);
            can2.rotation.set(-0.4, 0.5, -0.3);
            binGroup.add(can2);

            // Platito desechable blanco con una manchita sucia
            const plateGeo = new THREE.CylinderGeometry(0.085, 0.065, 0.014, 12);
            const plateMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.85 });
            const plate = new THREE.Mesh(plateGeo, plateMat);
            plate.position.set(0.0, 0.22, 0.01);
            plate.rotation.set(0.55, 0.4, 0.3);
            binGroup.add(plate);

            const stain = new THREE.Mesh(
              new THREE.CircleGeometry(0.035, 8),
              new THREE.MeshBasicMaterial({ color: 0xb45309, side: THREE.DoubleSide })
            );
            stain.position.set(0.01, 0.228, 0.015);
            stain.rotation.set(-Math.PI / 2 + 0.55, 0.4, 0.3);
            binGroup.add(stain);
          }

          binGroup.position.set(bx, by, bz);
          courseGroup.add(binGroup);

          // Carrito de tacos al pastor con trompo naranja + cliente gordito de barba, bigote, gorra negra y vestido de negro (solo El Molino)
          if (!isBosque && [3, 9, 12, 16].includes(meta.num)) {
            const tacoSide = -sideSign;
            const tx = x + tacoSide * 1.18;
            const tz = z + 0.08;
            const ty = getContinuousHeight(tx, tz);

            const tacoGroup = new THREE.Group();
            const matSteel = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.35, metalness: 0.55 });
            const matRed = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.6 });
            const matWhite = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 });
            const matBlack = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85 });
            const matSkin = new THREE.MeshStandardMaterial({ color: 0xf1c27d, roughness: 0.75 });
            const matBeard = new THREE.MeshStandardMaterial({ color: 0x1c120c, roughness: 0.9 });
            const matPastor = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.55 });
            const matPinia = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.5 });

            // Cuerpo metálico del carrito de tacos
            const cartBody = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.34, 0.36), matSteel);
            cartBody.position.set(0, 0.25, 0);
            cartBody.castShadow = true;
            tacoGroup.add(cartBody);

            // Rueditas negras del carrito
            const whGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.05, 10);
            whGeo.rotateX(Math.PI / 2);
            const wh1 = new THREE.Mesh(whGeo, matBlack);
            wh1.position.set(-0.20, 0.08, 0.19);
            const wh2 = wh1.clone(); wh2.position.set(0.20, 0.08, 0.19);
            const wh3 = wh1.clone(); wh3.position.set(-0.20, 0.08, -0.19);
            const wh4 = wh1.clone(); wh4.position.set(0.20, 0.08, -0.19);
            tacoGroup.add(wh1, wh2, wh3, wh4);

            // 4 postecitos y toldo rayado rojo/blanco
            for (const [px, pz] of [[-0.28, -0.15], [0.28, -0.15], [-0.28, 0.15], [0.28, 0.15]]) {
              const post = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.44, 6), matSteel);
              post.position.set(px, 0.62, pz);
              tacoGroup.add(post);
            }
            for (let si = 0; si < 5; si++) {
              const stripe = new THREE.Mesh(
                new THREE.BoxGeometry(0.14, 0.04, 0.44),
                si % 2 === 0 ? matRed : matWhite
              );
              stripe.position.set(-0.28 + si * 0.14, 0.85, 0);
              stripe.castShadow = true;
              tacoGroup.add(stripe);
            }

            // Letrero "Meño" súper legible en el techo del carrito de tacos (arriba y al frente del toldo!)
            const menoCanvas = document.createElement('canvas');
            menoCanvas.width = 256;
            menoCanvas.height = 112;
            const mctx = menoCanvas.getContext('2d');
            mctx.fillStyle = '#fef08a';
            mctx.fillRect(0, 0, 256, 112);
            mctx.strokeStyle = '#b91c1c';
            mctx.lineWidth = 10;
            mctx.strokeRect(5, 5, 246, 102);
            mctx.fillStyle = '#b91c1c';
            mctx.font = 'bold 68px Arial, sans-serif';
            mctx.textAlign = 'center';
            mctx.textBaseline = 'middle';
            mctx.fillText('Meño', 128, 58);

            const menoTex = new THREE.CanvasTexture(menoCanvas);
            menoTex.colorSpace = THREE.SRGBColorSpace;
            const menoMat = new THREE.MeshBasicMaterial({ map: menoTex });

            // Placa sobre el techo (se lee perfecto desde arriba en vista isométrica)
            const roofSignTop = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.30), menoMat);
            roofSignTop.rotation.x = -Math.PI / 2;
            roofSignTop.position.set(0, 0.875, 0);
            tacoGroup.add(roofSignTop);

            // Letrerito vertical encima del borde del techo para leerlo también de frente
            const roofSignFront = new THREE.Mesh(
              new THREE.BoxGeometry(0.62, 0.24, 0.03),
              [matRed, matRed, matRed, matRed, menoMat, menoMat]
            );
            roofSignFront.position.set(0, 0.99, 0);
            tacoGroup.add(roofSignFront);

            // Trompo de pastor color naranja brillante + varilla + piña amarilla arriba!
            const spit = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.38, 6), matSteel);
            spit.position.set(-0.14, 0.58, 0);
            tacoGroup.add(spit);

            const trompo = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.045, 0.24, 12), matPastor);
            trompo.position.set(-0.14, 0.57, 0);
            trompo.castShadow = true;
            tacoGroup.add(trompo);

            const pinia = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.08, 0.045, 10), matPinia);
            pinia.position.set(-0.14, 0.71, 0);
            tacoGroup.add(pinia);

            // Comal y mini tortillitas al lado del trompo
            const comal = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.025, 12), matBlack);
            comal.position.set(0.14, 0.43, 0);
            tacoGroup.add(comal);

            // Persona formada frente al carrito: gordito de barba y bigote, gorra negra y vestido de negro
            const person = new THREE.Group();
            // Piernas negras
            const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.034, 0.18, 8), matBlack);
            legL.position.set(-0.045, 0.09, 0);
            const legR = legL.clone();
            legR.position.x = 0.045;
            person.add(legL, legR);

            // Torso gordito vestido de negro
            const belly = new THREE.Mesh(new THREE.SphereGeometry(0.125, 12, 10), matBlack);
            belly.scale.set(1.08, 1.12, 1.05);
            belly.position.set(0, 0.27, 0);
            belly.castShadow = true;
            person.add(belly);

            // Bracitos vestidos de negro
            const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.026, 0.16, 7), matBlack);
            armL.position.set(-0.135, 0.27, 0.02);
            armL.rotation.z = 0.28;
            const armR = armL.clone();
            armR.position.x = 0.135;
            armR.rotation.z = -0.28;
            person.add(armL, armR);

            // Cabeza
            const head = new THREE.Mesh(new THREE.SphereGeometry(0.082, 12, 10), matSkin);
            head.position.set(0, 0.45, 0);
            head.castShadow = true;
            person.add(head);

            // Barba y bigote oscuros bien marcados
            const beard = new THREE.Mesh(new THREE.SphereGeometry(0.072, 10, 8), matBeard);
            beard.scale.set(1.02, 0.72, 0.92);
            beard.position.set(0, 0.415, -0.028);
            person.add(beard);

            const mustache = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.022, 0.03), matBeard);
            mustache.position.set(0, 0.442, -0.072);
            person.add(mustache);

            // Gorra negra + visera negra
            const capDome = new THREE.Mesh(new THREE.SphereGeometry(0.086, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), matBlack);
            capDome.position.set(0, 0.468, 0);
            const capVisor = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.016, 0.08), matBlack);
            capVisor.position.set(0, 0.482, -0.075);
            person.add(capDome, capVisor);

            // Formado enfrente del carrito mirando hacia el trompo
            person.position.set(0.02, 0, 0.38);
            tacoGroup.add(person);

            tacoGroup.position.set(tx, ty, tz);
            tacoGroup.rotation.y = tacoSide > 0 ? -0.35 : 0.35;
            courseGroup.add(tacoGroup);
          }

          // Letrero oficial vistoso y legible a un lado de cada salida: arriba Hoyo/Par/Yardas y abajo 1 marca (sin El Molino ni Club León)
          const spx = x + sideSign * 1.18;
          const spz = z - 0.56;
          const spy = getContinuousHeight(spx, spz);

          const sponsorEntries = [
            { text: "chula's", bg: '#111827', color: '#ffffff', border: '#f59e0b' },
            { text: 'seddutti', bg: '#dc2626', color: '#ffffff', border: '#fef08a' },
            { text: 'AGAZUL', bg: '#1d4ed8', color: '#ffffff', border: '#93c5fd' },
            { text: 'Selecta imprenta', bg: '#ffffff', color: '#0f172a', border: '#1e293b' },
            { text: 'Castores', bg: '#ffffff', color: '#111827', border: '#dc2626' },
            { text: 'Green Roads', bg: '#ffffff', color: '#15803d', border: '#15803d' },
            { text: 'Express MG', bg: '#ffffff', color: '#7f1d1d', border: '#7f1d1d' },
            { text: 'WOKI TOKEE', bg: '#ffffff', color: '#d9534f', border: '#d9534f' },
            { text: 'crescere tu crédito', bg: '#f97316', color: '#111827', border: '#fef08a' },
            { text: 'Chukapital', bg: '#111827', color: '#0f172a', border: '#ffffff', whiteBox: true },
            { text: 'Visconti', bg: '#ffffff', color: '#6b3e26', border: '#6b3e26' },
            { text: 'GAMA', bg: '#0f172a', color: '#ffffff', border: '#facc15' }
          ];
          const pickedSponsor = (isBosque && [1, 4, 8, 12, 16].includes(meta.num))
            ? { text: 'Pocket Coach', bg: '#ffffff', color: '#dc2626', border: '#dc2626' }
            : sponsorEntries[Math.floor(Math.random() * sponsorEntries.length)];

          const spCanvas = document.createElement('canvas');
          spCanvas.width = isBosque ? 420 : 640;
          spCanvas.height = isBosque ? 560 : 360;
          const spCtx = spCanvas.getContext('2d');
          const cw = spCanvas.width;
          const chS = spCanvas.height;
          spCtx.fillStyle = pickedSponsor.bg;
          spCtx.fillRect(0, 0, cw, chS);

          // Franja superior compacta con Hoyo, Par y Yardas del hoyo actual
          spCtx.fillStyle = isBosque ? '#0f172a' : '#0b3d28';
          const headH = isBosque ? 132 : 92;
          spCtx.fillRect(0, 0, cw, headH);
          spCtx.fillStyle = '#fde047';
          spCtx.textAlign = 'center';
          spCtx.textBaseline = 'middle';
          if (isBosque) {
            spCtx.font = '900 44px Arial, sans-serif';
            spCtx.fillText(`HOYO ${meta.num}`, cw / 2, 46, cw - 34);
            spCtx.font = '800 30px Arial, sans-serif';
            spCtx.fillStyle = '#ffffff';
            spCtx.fillText(`PAR ${meta.par} · ${meta.yards} YDS`, cw / 2, 98, cw - 34);
          } else {
            spCtx.font = '900 38px Arial, sans-serif';
            spCtx.fillText(`HOYO ${meta.num} · PAR ${meta.par} · ${meta.yards} YDS`, cw / 2, 47, cw - 36);
          }

          // Marco vistoso de alto contraste
          spCtx.strokeStyle = pickedSponsor.border;
          spCtx.lineWidth = 18;
          spCtx.strokeRect(9, 9, cw - 18, chS - 18);

          // Línea dorada divisoria entre encabezado y marca publicitada
          spCtx.fillStyle = '#fde047';
          spCtx.fillRect(18, headH - 4, cw - 36, 7);

          if (pickedSponsor.whiteBox) {
            spCtx.fillStyle = '#ffffff';
            spCtx.fillRect(28, headH + 22, cw - 56, chS - headH - 46);
          }

          // Marca publicitada EN GRANDE y súper vistosa para leerse sin hacer zoom
          spCtx.fillStyle = pickedSponsor.color;
          spCtx.textAlign = 'center';
          spCtx.textBaseline = 'middle';
          const spWords = pickedSponsor.text.split(' ');
          const brandCenterY = headH + (chS - headH) * 0.52;
          if (isBosque && spWords.length >= 2) {
            const line1 = spWords[0];
            const line2 = spWords.slice(1).join(' ');
            const fs1 = line1.length > 9 ? 54 : 68;
            const fs2 = line2.length > 9 ? 46 : 62;
            spCtx.font = `900 ${fs1}px Arial, sans-serif`;
            spCtx.fillText(line1, cw / 2, brandCenterY - 46, cw - 52);
            spCtx.font = `900 ${fs2}px Arial, sans-serif`;
            spCtx.fillText(line2, cw / 2, brandCenterY + 38, cw - 52);
          } else if (!isBosque && pickedSponsor.text.length > 13 && spWords.length >= 2) {
            const line1 = spWords[0];
            const line2 = spWords.slice(1).join(' ');
            spCtx.font = '900 72px Arial, sans-serif';
            spCtx.fillText(line1, cw / 2, brandCenterY - 44, cw - 56);
            spCtx.font = '900 66px Arial, sans-serif';
            spCtx.fillText(line2, cw / 2, brandCenterY + 42, cw - 56);
          } else {
            const spFontSize = isBosque
              ? (pickedSponsor.text.length > 9 ? 56 : 74)
              : (pickedSponsor.text.length > 10 ? 78 : 104);
            spCtx.font = `900 ${spFontSize}px Arial, sans-serif`;
            spCtx.fillText(pickedSponsor.text, cw / 2, brandCenterY, cw - 52);
          }

          const spTex = new THREE.CanvasTexture(spCanvas);
          spTex.colorSpace = THREE.SRGBColorSpace;
          spTex.anisotropy = 4;
          const spFaceMat = new THREE.MeshBasicMaterial({ map: spTex });
          const spEdgeMat = new THREE.MeshStandardMaterial({ color: isBosque ? 0x0f172a : 0x0b3d28, roughness: 0.55, metalness: 0.25 });
          const spLegMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.35 });

          const spBoardGroup = new THREE.Group();
          // Letreros más grandes y vistosos para leerse desde la vista normal sin zoom (en El Bosque mantiene proporción vertical tótem)
          const spBoard = new THREE.Mesh(
            new THREE.BoxGeometry(isBosque ? 0.88 : 1.38, isBosque ? 1.18 : 0.76, 0.065),
            [spEdgeMat, spEdgeMat, spEdgeMat, spEdgeMat, spFaceMat, spFaceMat]
          );
          spBoard.position.y = isBosque ? 0.84 : 0.64;
          spBoard.rotation.x = isBosque ? -0.12 : -0.18;
          spBoard.castShadow = true;
          spBoardGroup.add(spBoard);

          const spLeg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, isBosque ? 0.42 : 0.36, 8), spLegMat);
          spLeg1.position.set(isBosque ? -0.26 : -0.46, isBosque ? 0.21 : 0.18, 0);
          const spLeg2 = spLeg1.clone();
          spLeg2.position.x = isBosque ? 0.26 : 0.46;
          spBoardGroup.add(spLeg1, spLeg2);

          spBoardGroup.position.set(spx, spy, spz);
          spBoardGroup.rotation.y = sideSign > 0 ? -0.46 : 0.46; // Orientado hacia la cámara de salida para leerse al instante!
          courseGroup.add(spBoardGroup);
        }
      }
    }

    // Si el hoyo tiene calle ('C', como Hoyo 5), generar coches 3D pasando en sentido contrario (+Z)
    if (roadCount > 0) {
      const roadCenterX = roadSumX / roadCount;
      const spanZ = Math.max(4, roadMaxZ - roadMinZ);
      const carColors = [0xdc2626, 0xf8fafc, 0x2563eb, 0xeab308, 0x94a3b8, 0x16a34a, 0xf97316];
      const matGlass = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.25, metalness: 0.5 });
      const matWheel = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.9 });
      const matHubcap = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.25, metalness: 0.75 });
      const matHeadlight = new THREE.MeshBasicMaterial({ color: 0xfef08a });

      for (let i = 0; i < 9; i++) {
        const carGroup = new THREE.Group();
        const bodyMat = new THREE.MeshStandardMaterial({ color: carColors[i % carColors.length], roughness: 0.4, metalness: 0.25 });
        const carGlassMat = matGlass.clone();

        const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.30, 1.48), bodyMat);
        chassis.position.set(0, 0.26, 0);
        chassis.castShadow = true;
        carGroup.add(chassis);

        const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.26, 0.78), carGlassMat);
        cabin.position.set(0, 0.52, -0.06);
        cabin.castShadow = true;
        carGroup.add(cabin);

        // Polvera / defensa plateada desmontable al frente
        const bumper = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.09, 0.08), matHubcap);
        bumper.position.set(0, 0.16, 0.76);
        carGroup.add(bumper);

        // Faros delanteros apuntando hacia +Z (sentido contrario hacia el tee)
        const hl1 = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.05), matHeadlight);
        hl1.position.set(-0.22, 0.26, 0.75);
        const hl2 = hl1.clone();
        hl2.position.x = 0.22;
        carGroup.add(hl1, hl2);

        const wheelGeo = new THREE.CylinderGeometry(0.13, 0.13, 0.1, 10);
        wheelGeo.rotateZ(Math.PI / 2);
        const carWheels = [];
        [[-0.38, 0.13, 0.46], [0.38, 0.13, 0.46], [-0.38, 0.13, -0.46], [0.38, 0.13, -0.46]].forEach(([wx, wy, wz]) => {
          const wh = new THREE.Mesh(wheelGeo, matWheel);
          wh.position.set(wx, wy, wz);
          carGroup.add(wh);
          carWheels.push(wh);
        });

        const laneOffset = i % 2 === 0 ? -TILE_SIZE * 0.58 : TILE_SIZE * 0.08;
        const startZ = roadMinZ + (i / 9) * spanZ;
        carGroup.position.set(roadCenterX + laneOffset, 0.06, startZ);
        courseGroup.add(carGroup);
        roadCars.push({
          mesh: carGroup,
          cabin,
          bumper,
          wheels: carWheels,
          x: roadCenterX + laneOffset,
          z: startZ,
          minZ: roadMinZ - 0.6,
          maxZ: roadMaxZ + 0.6,
          speed: 0.075 + (i % 3) * 0.022
        });
      }
    }

    // Hoyo y bandera exactos sobre la superficie ondulada 3D de cada green (sin disco plano que tape los desniveles!)
    const cupBaseH = getContinuousHeight(avgPX, avgPZ);
    cupPos = { x: avgPX, y: cupBaseH + 0.03, z: avgPZ };

    const cupGeo = new THREE.CylinderGeometry(0.175, 0.175, 0.04, 20);
    const cupMat = new THREE.MeshBasicMaterial({ color: 0x111827 });
    const cup = new THREE.Mesh(cupGeo, cupMat);
    cup.position.set(cupPos.x, cupBaseH + 0.028, cupPos.z);
    courseGroup.add(cup);

    const poleGeo = new THREE.CylinderGeometry(0.032, 0.032, 1.95, 8);
    const poleMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.3, roughness: 0.3 });
    const pole = new THREE.Mesh(poleGeo, poleMat);
    pole.position.set(cupPos.x, cupBaseH + 0.97, cupPos.z);
    pole.castShadow = true;
    courseGroup.add(pole);

    const flagGeo = new THREE.BoxGeometry(0.58, 0.32, 0.04);
    flagGeo.translate(0.29, 0, 0);
    const flagMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.5 });
    flagMesh = new THREE.Mesh(flagGeo, flagMat);
    flagMesh.position.set(cupPos.x, cupBaseH + 1.76, cupPos.z);
    flagMesh.castShadow = true;
    courseGroup.add(flagMesh);

    // Globos aerostáticos de colores en el cielo (Festival del Globo sobre El Molino, sin estorbar el juego!)
    function createBalloonTexture(cfg) {
      const bc = document.createElement('canvas');
      bc.width = 512;
      bc.height = 256;
      const bctx = bc.getContext('2d');
      if (cfg.isVisconti) {
        // Globo blanco "Visconti" en letras color café + bota vaquera/de vestir pequeña dibujada en ambos lados
        bctx.fillStyle = '#f8fafc';
        bctx.fillRect(0, 0, 512, 256);
        bctx.fillStyle = '#6b3e26';
        bctx.fillRect(0, 74, 512, 5);
        bctx.fillRect(0, 184, 512, 5);

        const drawViscontiSide = (cx) => {
          bctx.fillStyle = '#6b3e26';
          bctx.font = 'bold 42px Georgia, serif';
          bctx.textAlign = 'center';
          bctx.textBaseline = 'middle';
          bctx.fillText('Visconti', cx, 108);

          // Bota pequeña color café dibujada debajo de "Visconti"
          bctx.save();
          bctx.translate(cx - 12, 134);
          bctx.fillStyle = '#6b3e26';
          bctx.beginPath();
          bctx.moveTo(0, 0);
          bctx.lineTo(14, 0);
          bctx.lineTo(14, 24);
          bctx.lineTo(30, 26);
          bctx.quadraticCurveTo(35, 31, 30, 36);
          bctx.lineTo(0, 36);
          bctx.closePath();
          bctx.fill();
          // Tacón y costura sutil
          bctx.fillStyle = '#3f200c';
          bctx.fillRect(0, 34, 11, 5);
          bctx.strokeStyle = '#d4a373';
          bctx.lineWidth = 1.6;
          bctx.beginPath();
          bctx.moveTo(3, 6);
          bctx.lineTo(11, 6);
          bctx.stroke();
          bctx.restore();
        };
        drawViscontiSide(128);
        drawViscontiSide(384);
      } else if (cfg.isCowboysDeflating) {
        // Globo de los Cowboys desinflándose con la estrella azul marino YA CHUECA y arrugada!
        bctx.fillStyle = '#cbd5e1'; // Plateado Cowboys
        bctx.fillRect(0, 0, 512, 256);
        bctx.fillStyle = '#002244'; // Franjas azul marino
        bctx.fillRect(0, 0, 512, 34);
        bctx.fillRect(0, 220, 512, 36);
        bctx.strokeStyle = 'rgba(15, 23, 42, 0.28)';
        bctx.lineWidth = 4;
        for (let ar = 30; ar < 500; ar += 48) {
          bctx.beginPath(); bctx.moveTo(ar, 40); bctx.quadraticCurveTo(ar + 16, 128, ar - 10, 214); bctx.stroke();
        }
        const drawCrookedStar = (cx, cy) => {
          bctx.save();
          bctx.translate(cx, cy);
          bctx.rotate(0.42); // Bien chueca!
          bctx.scale(1.15, 0.78); // Aplastada por desinflado
          bctx.beginPath();
          for (let i = 0; i < 10; i++) {
            const r = i % 2 === 0 ? 58 : 24;
            const ang = (i * Math.PI) / 5 - Math.PI / 2 + (i === 2 ? 0.18 : 0);
            const sx = Math.cos(ang) * r;
            const sy = Math.sin(ang) * r;
            if (i === 0) bctx.moveTo(sx, sy);
            else bctx.lineTo(sx, sy);
          }
          bctx.closePath();
          bctx.fillStyle = '#002244';
          bctx.fill();
          bctx.lineWidth = 6;
          bctx.strokeStyle = '#ffffff';
          bctx.stroke();
          bctx.restore();
        };
        drawCrookedStar(128, 130);
        drawCrookedStar(384, 130);
      } else if (cfg.isSimiStyle) {
        // Globo aerostático caricaturesco estilo doctor simpático (similar al Dr. Simi, SIN bigote!)
        bctx.fillStyle = '#fde0c2';
        bctx.fillRect(0, 0, 512, 256);

        // Pelo blanco canoso en la parte trasera y costados (calvita simpática arriba)
        bctx.fillStyle = '#f8fafc';
        bctx.fillRect(230, 56, 282, 130);
        bctx.beginPath();
        bctx.arc(62, 118, 34, 0, Math.PI * 2);
        bctx.arc(194, 118, 34, 0, Math.PI * 2);
        bctx.fill();

        // Cejas blancas gruesas y alegres
        bctx.strokeStyle = '#ffffff';
        bctx.lineWidth = 11;
        bctx.lineCap = 'round';
        bctx.beginPath(); bctx.moveTo(80, 94); bctx.quadraticCurveTo(98, 82, 114, 94); bctx.stroke();
        bctx.beginPath(); bctx.moveTo(142, 94); bctx.quadraticCurveTo(158, 82, 176, 94); bctx.stroke();

        // Ojos grandes alegres y brillantes
        bctx.fillStyle = '#ffffff';
        bctx.beginPath(); bctx.ellipse(98, 120, 15, 18, 0, 0, Math.PI * 2); bctx.fill();
        bctx.beginPath(); bctx.ellipse(158, 120, 15, 18, 0, 0, Math.PI * 2); bctx.fill();
        bctx.fillStyle = '#1e293b';
        bctx.beginPath(); bctx.arc(100, 122, 8, 0, Math.PI * 2); bctx.fill();
        bctx.beginPath(); bctx.arc(156, 122, 8, 0, Math.PI * 2); bctx.fill();
        bctx.fillStyle = '#ffffff';
        bctx.beginPath(); bctx.arc(97, 118, 2.8, 0, Math.PI * 2); bctx.fill();
        bctx.beginPath(); bctx.arc(153, 118, 2.8, 0, Math.PI * 2); bctx.fill();

        // Mejillas rosadas regordetas
        bctx.fillStyle = 'rgba(244, 114, 182, 0.34)';
        bctx.beginPath(); bctx.arc(74, 150, 16, 0, Math.PI * 2); bctx.fill();
        bctx.beginPath(); bctx.arc(182, 150, 16, 0, Math.PI * 2); bctx.fill();

        // Gran sonrisa alegre (SIN bigote!)
        bctx.strokeStyle = '#9a3412';
        bctx.lineWidth = 6;
        bctx.beginPath();
        bctx.moveTo(88, 162);
        bctx.quadraticCurveTo(128, 202, 168, 162);
        bctx.stroke();
        bctx.fillStyle = '#ffffff';
        bctx.beginPath();
        bctx.moveTo(96, 165);
        bctx.quadraticCurveTo(128, 192, 160, 165);
        bctx.closePath();
        bctx.fill();

        // Cuello de bata blanca con corbata roja abajo
        bctx.fillStyle = '#ffffff';
        bctx.fillRect(0, 214, 512, 42);
        bctx.fillStyle = '#dc2626';
        bctx.beginPath();
        bctx.moveTo(114, 216);
        bctx.lineTo(142, 216);
        bctx.lineTo(134, 254);
        bctx.lineTo(122, 254);
        bctx.closePath();
        bctx.fill();
      } else if (cfg.isCartoonHead) {
        // Cabeza caricaturesca graciosa: piel cálida, frente amplia con 3 arrugas, pelo peinado hacia atrás, cejas/ojos/sonrisa
        bctx.fillStyle = '#f6c79c';
        bctx.fillRect(0, 0, 512, 256);

        // Cabello castaño oscuro peinado hacia atrás (empieza más arriba para dejar frente amplia y cubre la parte trasera)
        bctx.fillStyle = '#2b1b12';
        bctx.fillRect(0, 0, 512, 54); // Parte superior de la cabeza
        // Parte trasera de la cabeza cubierta de pelo largo (x: 240..512 y laterales)
        bctx.fillRect(235, 34, 277, 175);
        // Rayitas de peinado hacia atrás
        bctx.strokeStyle = '#4a3122';
        bctx.lineWidth = 4;
        for (let hx = 10; hx < 512; hx += 18) {
          bctx.beginPath(); bctx.moveTo(hx, 6); bctx.lineTo(hx + 16, 48); bctx.stroke();
        }
        // Entradas pronunciadas (frente amplia caricaturesca en la cara x = 128)
        bctx.fillStyle = '#f6c79c';
        bctx.beginPath();
        bctx.ellipse(128, 72, 76, 38, 0, 0, Math.PI * 2);
        bctx.fill();

        // 3 arrugas graciosas en la frente amplia
        bctx.strokeStyle = '#b97b4c';
        bctx.lineWidth = 4;
        bctx.lineCap = 'round';
        for (let wi = 0; wi < 3; wi++) {
          const wy = 66 + wi * 13;
          bctx.beginPath();
          bctx.moveTo(84 + wi * 4, wy);
          bctx.quadraticCurveTo(128, wy - 7, 172 - wi * 4, wy);
          bctx.stroke();
        }

        // Cejas arqueadas graciosas
        bctx.strokeStyle = '#2b1b12';
        bctx.lineWidth = 7;
        bctx.beginPath(); bctx.moveTo(82, 114); bctx.quadraticCurveTo(100, 102, 116, 114); bctx.stroke();
        bctx.beginPath(); bctx.moveTo(140, 114); bctx.quadraticCurveTo(156, 102, 174, 114); bctx.stroke();

        // Ojos caricaturescos grandes
        bctx.fillStyle = '#ffffff';
        bctx.beginPath(); bctx.ellipse(100, 134, 15, 17, 0, 0, Math.PI * 2); bctx.fill();
        bctx.beginPath(); bctx.ellipse(156, 134, 15, 17, 0, 0, Math.PI * 2); bctx.fill();
        bctx.fillStyle = '#111827';
        bctx.beginPath(); bctx.arc(102, 136, 7, 0, Math.PI * 2); bctx.fill();
        bctx.beginPath(); bctx.arc(154, 136, 7, 0, Math.PI * 2); bctx.fill();

        // Sonrisa caricaturesca pícara + mejillas sonrojadas
        bctx.fillStyle = 'rgba(239, 68, 68, 0.25)';
        bctx.beginPath(); bctx.arc(76, 162, 14, 0, Math.PI * 2); bctx.fill();
        bctx.beginPath(); bctx.arc(180, 162, 14, 0, Math.PI * 2); bctx.fill();

        bctx.strokeStyle = '#7c2d12';
        bctx.lineWidth = 6;
        bctx.beginPath();
        bctx.moveTo(92, 178);
        bctx.quadraticCurveTo(128, 206, 164, 176);
        bctx.stroke();
        bctx.fillStyle = '#ffffff';
        bctx.beginPath();
        bctx.moveTo(100, 180);
        bctx.quadraticCurveTo(128, 198, 156, 179);
        bctx.closePath();
        bctx.fill();
      } else if (cfg.label) {
        bctx.fillStyle = cfg.bg;
        bctx.fillRect(0, 0, 512, 256);
        if (cfg.band) {
          bctx.fillStyle = cfg.band;
          bctx.fillRect(0, 86, 512, 80);
        }
        if (cfg.trim) {
          bctx.fillStyle = cfg.trim;
          bctx.fillRect(0, 80, 512, 6);
          bctx.fillRect(0, 166, 512, 6);
        }
        bctx.fillStyle = cfg.fg;
        bctx.textAlign = 'center';
        bctx.textBaseline = 'middle';
        if (cfg.label2) {
          // Dos líneas limpias (ej. "Selecta" / "imprenta")
          bctx.font = 'bold 34px Arial, sans-serif';
          bctx.fillText(cfg.label, 128, 110);
          bctx.fillText(cfg.label, 384, 110);
          bctx.font = 'bold 28px Arial, sans-serif';
          bctx.fillText(cfg.label2, 128, 146);
          bctx.fillText(cfg.label2, 384, 146);
        } else {
          bctx.font = `bold ${cfg.fontSize || 42}px Arial, sans-serif`;
          bctx.fillText(cfg.label, 128, 128);
          bctx.fillText(cfg.label, 384, 128);
        }
      } else {
        const stripes = cfg.colors;
        const sw = 512 / (stripes.length * 2);
        for (let i = 0; i < stripes.length * 2; i++) {
          bctx.fillStyle = stripes[i % stripes.length];
          bctx.fillRect(i * sw, 0, sw + 1, 256);
        }
        // Banda horizontal de contraste al centro
        bctx.fillStyle = 'rgba(255,255,255,0.28)';
        bctx.fillRect(0, 108, 512, 34);
      }
      const bTex = new THREE.CanvasTexture(bc);
      bTex.colorSpace = THREE.SRGBColorSpace;
      return bTex;
    }

    // Pool de globos especiales que aparecen de repente / aleatoriamente en cada hoyo
    const specialBalloons = [
      { bg: '#111827', band: '#000000', trim: '#e5e7eb', fg: '#ffffff', label: "chula's", fontSize: 44 },
      { bg: '#dc2626', band: '#b91c1c', trim: '#fecaca', fg: '#ffffff', label: 'seddutti', fontSize: 40 },
      { bg: '#1d4ed8', band: '#1e40af', trim: '#93c5fd', fg: '#ffffff', label: 'AGAZUL', fontSize: 42 },
      { bg: '#f8fafc', band: '#ffffff', trim: '#1e293b', fg: '#0f172a', label: 'Selecta', label2: 'imprenta' },
      { bg: '#f8fafc', band: '#ffffff', trim: '#111827', fg: '#0f172a', label: 'Castores', fontSize: 40 },
      { bg: '#f8fafc', band: '#ffffff', trim: '#15803d', fg: '#15803d', label: 'Green', label2: 'Roads' },
      { bg: '#f8fafc', band: '#ffffff', trim: '#7f1d1d', fg: '#7f1d1d', label: 'Express', label2: 'MG' },
      { bg: '#f8fafc', band: '#ffffff', trim: '#e05a5a', fg: '#d9534f', label: 'WOKI', label2: 'TOKEE' },
      { bg: '#15803d', band: '#166534', trim: '#ffffff', fg: '#ffffff', label: 'Club', label2: 'León' },
      { bg: '#f97316', band: '#fb923c', trim: '#111827', fg: '#0f172a', label: 'crescere', label2: 'tu crédito' },
      { bg: '#0b0f19', band: '#ffffff', trim: '#e5e7eb', fg: '#0f172a', label: 'Chukapital', fontSize: 36 },
      { bg: '#0f172a', band: '#1d4ed8', trim: '#facc15', fg: '#ffffff', label: 'GAMA', fontSize: 48 },
      { isVisconti: true },
      { isCartoonHead: true },
      { isSimiStyle: true },
      { isHouseBalloon: true },
      { isVaderBalloon: true }
    ];
    // Barajar aleatoriamente y elegir entre 2 y máximo 4 globos aerostáticos por hoyo, volando con mucha lentitud!
    const shuffledSpecials = [...specialBalloons].sort(() => Math.random() - 0.5);
    const sp1 = shuffledSpecials[0];
    const sp2 = shuffledSpecials[1];
    const sp3 = shuffledSpecials[2];
    const spLand = shuffledSpecials[3];

    const isSpecialShape = (c) => c.isCartoonHead || c.isSimiStyle || c.isHouseBalloon || c.isVaderBalloon;
    const allFlyingPool = [
      { bg: '#facc15', band: '#14532d', trim: '#fde047', fg: '#ffffff', label: isBosque ? 'EL BOSQUE' : 'EL MOLINO', fontSize: 38, x: -8, y: 3.1, z: -5, vx: 0.0042, vz: 0.0012, scale: 0.64 },
      { ...sp1, x: 9, y: 2.6, z: -1, vx: -0.0038, vz: 0.0010, scale: isSpecialShape(sp1) ? 0.72 : 0.62 },
      { ...sp2, x: -10, y: 3.7, z: 4, vx: 0.0035, vz: -0.0012, scale: isSpecialShape(sp2) ? 0.72 : 0.60 },
      { ...sp3, x: 7, y: 4.3, z: -9, vx: -0.0032, vz: 0.0014, scale: isSpecialShape(sp3) ? 0.72 : 0.60 }
    ];
    // Total por hoyo: en El Molino 2 a 4 globos; en El Bosque CERO globos aerostáticos
    const maxBalloonsThisHole = isBosque ? 0 : 2 + Math.floor(Math.random() * 3);
    const wantLanded = isBosque ? false : Math.random() < 0.65;
    const flyingCount = maxBalloonsThisHole === 0 ? 0 : Math.max(1, wantLanded ? maxBalloonsThisHole - 1 : maxBalloonsThisHole);
    const balloonConfigs = allFlyingPool.slice(0, flyingCount);

    const matBasket = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.9 });
    const matRope = new THREE.MeshBasicMaterial({ color: 0x451a03 });
    const matFlame = new THREE.MeshBasicMaterial({ color: 0xf97316 });

    function createBalloonMesh(cfg) {
      const bg = new THREE.Group();

      if (cfg.isHouseBalloon) {
        const wallMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.65 });
        const roofMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.6 });
        const winMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
        const doorMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.8 });

        const houseBody = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.35, 1.55), wallMat);
        houseBody.position.y = 1.35;
        bg.add(houseBody);

        const roof = new THREE.Mesh(new THREE.ConeGeometry(1.52, 1.05, 4), roofMat);
        roof.rotation.y = Math.PI / 4;
        roof.position.y = 2.52;
        bg.add(roof);

        const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.55, 0.28), doorMat);
        chimney.position.set(0.45, 2.65, -0.25);
        bg.add(chimney);

        for (const sz of [0.79, -0.79]) {
          const door = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.58, 0.04), doorMat);
          door.position.set(0, 0.96, sz);
          const wL = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.04), winMat);
          wL.position.set(-0.50, 1.45, sz);
          const wR = wL.clone();
          wR.position.x = 0.50;
          bg.add(door, wL, wR);
        }
      } else if (cfg.isVaderBalloon) {
        const vaderBlack = new THREE.MeshStandardMaterial({ color: 0x0b0f19, roughness: 0.22, metalness: 0.45 });
        const vaderSilver = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.3, metalness: 0.7 });
        const vaderEye = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.1, metalness: 0.8 });

        const dome = new THREE.Mesh(new THREE.SphereGeometry(1.08, 18, 14), vaderBlack);
        dome.scale.set(1.05, 1.05, 1.08);
        dome.position.y = 1.92;
        bg.add(dome);

        const flare = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.42, 1.15, 16), vaderBlack);
        flare.position.y = 1.28;
        bg.add(flare);

        const brow = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.18, 0.35), vaderBlack);
        brow.position.set(0, 1.72, 0.92);
        bg.add(brow);

        const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), vaderEye);
        eyeL.scale.set(1.2, 0.8, 0.5);
        eyeL.position.set(-0.34, 1.54, 1.02);
        const eyeR = eyeL.clone();
        eyeR.position.x = 0.34;
        bg.add(eyeL, eyeR);

        const grille = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.52, 3), vaderSilver);
        grille.position.set(0, 1.12, 1.12);
        grille.rotation.x = -0.18;
        bg.add(grille);
      } else {
        const bTex = createBalloonTexture(cfg);
        const envMat = new THREE.MeshStandardMaterial({ map: bTex, roughness: 0.55 });

        const envTop = new THREE.Mesh(new THREE.SphereGeometry(1.15, 20, 16), envMat);
        if (cfg.isCowboysDeflating) {
          envTop.scale.set(1.18, 0.72, 0.84);
          envTop.rotation.z = 0.35;
        } else {
          envTop.scale.set(1, cfg.isCartoonHead ? 1.18 : 1.12, 1);
        }
        envTop.position.y = 1.65;
        bg.add(envTop);

        if (cfg.isSimiStyle) {
          const simiSkin = new THREE.MeshStandardMaterial({ color: 0xfde0c2, roughness: 0.68 });
          const simiHair = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.75 });

          const nose = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), simiSkin);
          nose.position.set(0, 1.54, 1.15);
          bg.add(nose);

          const earL = new THREE.Mesh(new THREE.SphereGeometry(0.21, 8, 8), simiSkin);
          earL.position.set(-1.12, 1.58, 0.04);
          const earR = earL.clone();
          earR.position.x = 1.12;
          bg.add(earL, earR);

          const tuftL = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), simiHair);
          tuftL.scale.set(0.65, 1.1, 0.95);
          tuftL.position.set(-1.02, 1.95, -0.15);
          const tuftR = tuftL.clone();
          tuftR.position.x = 1.02;
          bg.add(tuftL, tuftR);
        } else if (cfg.isCartoonHead) {
          const skinMat3D = new THREE.MeshStandardMaterial({ color: 0xf6c79c, roughness: 0.7 });
          const hairMat3D = new THREE.MeshStandardMaterial({ color: 0x2b1b12, roughness: 0.8 });

          const nose = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), skinMat3D);
          nose.scale.set(0.85, 1.1, 1.25);
          nose.position.set(0, 1.48, 1.14);
          bg.add(nose);

          const earL = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), skinMat3D);
          earL.scale.set(0.55, 1.15, 0.75);
          earL.position.set(-1.12, 1.55, 0.05);
          const earR = earL.clone();
          earR.position.x = 1.12;
          bg.add(earL, earR);

          const slickTop = new THREE.Mesh(new THREE.SphereGeometry(0.88, 12, 10), hairMat3D);
          slickTop.scale.set(1.05, 0.45, 1.08);
          slickTop.position.set(0, 2.68, -0.25);
          bg.add(slickTop);

          for (let hi = -2; hi <= 2; hi++) {
            const strand = new THREE.Mesh(new THREE.ConeGeometry(0.26, 1.15, 7), hairMat3D);
            strand.rotation.x = Math.PI + 0.18;
            strand.position.set(hi * 0.34, 0.92, -0.92 + Math.abs(hi) * 0.12);
            bg.add(strand);
          }
        }

        const envNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.30, 0.85, 16), envMat);
        envNeck.position.y = 0.62;
        bg.add(envNeck);
      }

      const flame = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), matFlame);
      flame.position.y = 0.14;
      bg.add(flame);

      const basket = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.34, 0.42), matBasket);
      basket.position.y = -0.35;
      bg.add(basket);

      for (const [rx, rz] of [[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]]) {
        const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.52, 4), matRope);
        rope.position.set(rx, -0.02, rz);
        bg.add(rope);
      }

      bg.scale.setScalar(cfg.scale);
      return bg;
    }

    balloonConfigs.forEach((cfg, bi) => {
      const bg = createBalloonMesh(cfg);
      bg.position.set(cfg.x, cfg.y, cfg.z);
      courseGroup.add(bg);
      skyBalloons.push({
        mesh: bg,
        x: cfg.x,
        baseY: cfg.y,
        z: cfg.z,
        vx: cfg.vx,
        vz: cfg.vz,
        scale: cfg.scale,
        landed: false,
        phase: bi * 1.3
      });
    });

    // Aleatoriamente, agregar 1 globo aerostático volando MUY BAJO sobre el campo (NUNCA cae ni aterriza en el agua!)
    if (wantLanded) {
      const lowCfg = Math.random() < 0.6
        ? { ...spLand, scale: 0.56 }
        : { colors: ['#f97316', '#facc15', '#ffffff', '#0ea5e9'], scale: 0.54 };
      const lowBg = createBalloonMesh(lowCfg);
      const startX = Math.random() < 0.5 ? -8.5 : 8.5;
      const startZ = (Math.random() - 0.5) * 10;
      const lowY = 1.65 + Math.random() * 0.45;
      lowBg.position.set(startX, lowY, startZ);
      courseGroup.add(lowBg);
      skyBalloons.push({
        mesh: lowBg,
        x: startX,
        baseY: lowY,
        z: startZ,
        vx: startX < 0 ? 0.0032 : -0.0032,
        vz: (Math.random() - 0.5) * 0.0022,
        scale: lowCfg.scale,
        landed: false,
        phase: 2.5
      });
    }

    // Cada 2 hoyos (solo El Molino), pasa el zepelín amarillo GRANDE y MUY LENTO con letrero "tu madre castor!" a los lados
    if (!isBosque && meta.num % 2 === 0) {
      const zc = document.createElement('canvas');
      zc.width = 1024;
      zc.height = 256;
      const zctx = zc.getContext('2d');
      zctx.fillStyle = '#facc15';
      zctx.fillRect(0, 0, 1024, 256);
      // Franja lateral oscura bien ancha y letrero súper nítido en ambos costados del zepelín
      zctx.fillStyle = '#111827';
      zctx.fillRect(0, 78, 1024, 100);
      zctx.fillStyle = '#fde047';
      zctx.fillRect(0, 72, 1024, 6);
      zctx.fillRect(0, 178, 1024, 6);
      zctx.fillStyle = '#ffffff';
      zctx.font = 'bold 34px Arial, sans-serif';
      zctx.textAlign = 'center';
      zctx.textBaseline = 'middle';
      zctx.fillText('tu madre castor!', 256, 128);
      zctx.fillText('tu madre castor!', 768, 128);

      const zTex = new THREE.CanvasTexture(zc);
      zTex.colorSpace = THREE.SRGBColorSpace;

      const blimpGroup = new THREE.Group();
      const bodyGeo = new THREE.SphereGeometry(0.62, 24, 16);
      bodyGeo.scale(2.65, 0.88, 0.88);
      const bodyMesh = new THREE.Mesh(bodyGeo, new THREE.MeshStandardMaterial({ map: zTex, roughness: 0.45 }));
      blimpGroup.add(bodyMesh);

      // 4 aletas de cola amarillas
      const finMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.5 });
      const finV = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.92, 0.05), finMat);
      finV.position.set(-1.38, 0, 0);
      const finH = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.05, 0.92), finMat);
      finH.position.set(-1.38, 0, 0);
      blimpGroup.add(finV, finH);

      // Góndola debajo del zepelín
      const gondola = new THREE.Mesh(
        new THREE.BoxGeometry(0.68, 0.24, 0.28),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 })
      );
      gondola.position.set(0.08, -0.58, 0);
      blimpGroup.add(gondola);

      // Zepelín aún más grande (2.35x) y muy lento (0.011) para que se lea clarito "tu madre castor!"
      blimpGroup.scale.setScalar(2.35);
      blimpGroup.position.set(-12, 5.4, -5.2);
      courseGroup.add(blimpGroup);
      skyBlimp = { mesh: blimpGroup, x: -12, baseY: 5.4, z: -5.2, vx: 0.011 };
    }

    // Letrero TODO NEGRO con letras BLANCAS "Doble o Nada" en todos los Par 3 (estilo Torreón)
    if (meta.par === 3) {
      const dnCanvas = document.createElement('canvas');
      dnCanvas.width = 512;
      dnCanvas.height = 192;
      const dctx = dnCanvas.getContext('2d');
      dctx.fillStyle = '#09090b';
      dctx.fillRect(0, 0, 512, 192);
      dctx.strokeStyle = '#27272a';
      dctx.lineWidth = 10;
      dctx.strokeRect(5, 5, 502, 182);
      dctx.fillStyle = '#ffffff';
      dctx.font = '900 68px Arial, sans-serif';
      dctx.textAlign = 'center';
      dctx.textBaseline = 'middle';
      dctx.fillText('Doble o Nada', 256, 98, 468);

      const dnTex = new THREE.CanvasTexture(dnCanvas);
      dnTex.colorSpace = THREE.SRGBColorSpace;
      dnTex.anisotropy = 4;
      const dnBlackMat = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.75 });
      const dnFaceMat = new THREE.MeshBasicMaterial({ map: dnTex });

      const dnGroup = new THREE.Group();
      const dnPost = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, 0.74, 8), dnBlackMat);
      dnPost.position.y = 0.37;
      dnPost.castShadow = true;
      dnGroup.add(dnPost);

      const dnBoard = new THREE.Mesh(
        new THREE.BoxGeometry(1.12, 0.42, 0.06),
        [dnBlackMat, dnBlackMat, dnBlackMat, dnBlackMat, dnFaceMat, dnFaceMat]
      );
      dnBoard.position.y = 0.74;
      dnBoard.castShadow = true;
      dnGroup.add(dnBoard);

      // Colocar a un costado visible de la salida del Par 3 (lado opuesto al letrero de salida)
      const dnSide = idx % 2 === 0 ? -1 : 1;
      const dnx = teePos.x + dnSide * 1.15;
      const dnz = teePos.z - 0.52;
      const dny = getContinuousHeight(dnx, dnz);
      dnGroup.position.set(dnx, Math.max(0.02, dny), dnz);
      dnGroup.rotation.y = dnSide > 0 ? -0.35 : 0.35;
      courseGroup.add(dnGroup);
    }

    // Letreritos de madera "Torreón" en las trampas de arena (solo en El Molino, NO en El Bosque)
    if (!isBosque && [1, 2, 3, 4, 6, 7, 9, 10, 11, 12, 13, 14, 16, 17, 18].includes(meta.num)) {
      const sandList = [];
      for (let r = 0; r < gridRows; r++) {
        for (let c = 0; c < gridCols; c++) {
          const cell = holeGrid[r][c];
          if (cell === 'S' || cell === 's' || cell === 'A') {
            sandList.push({ r, c });
          }
        }
      }
      if (sandList.length > 0) {
        // Solo UN letrerito de madera "Torreón" por hoyo, con letras BLANCAS nítidas y muy fáciles de leer
        let pick = sandList[0];
        if (meta.num === 2 || meta.num === 16) {
          sandList.sort((a, b) => a.c - b.c || b.r - a.r);
          pick = sandList[0];
        } else {
          pick = sandList[Math.floor(sandList.length / 2)];
        }

        const woodCanvas = document.createElement('canvas');
        woodCanvas.width = 512;
        woodCanvas.height = 192;
        const wctx = woodCanvas.getContext('2d');
        // Madera oscura de alto contraste para que las letras blancas resalten al máximo
        wctx.fillStyle = '#3f200c';
        wctx.fillRect(0, 0, 512, 192);
        wctx.strokeStyle = 'rgba(130, 74, 34, 0.40)';
        wctx.lineWidth = 4;
        for (let wy = 24; wy < 176; wy += 28) {
          wctx.beginPath(); wctx.moveTo(0, wy); wctx.lineTo(512, wy + 2); wctx.stroke();
        }
        wctx.strokeStyle = '#d4a373';
        wctx.lineWidth = 12;
        wctx.strokeRect(8, 8, 496, 176);

        wctx.font = 'bold 104px Arial, sans-serif';
        wctx.textAlign = 'center';
        wctx.textBaseline = 'middle';
        wctx.lineWidth = 10;
        wctx.strokeStyle = '#1c0d04';
        wctx.strokeText('Torreón', 256, 98);
        wctx.fillStyle = '#ffffff';
        wctx.fillText('Torreón', 256, 98);

        const woodTex = new THREE.CanvasTexture(woodCanvas);
        woodTex.colorSpace = THREE.SRGBColorSpace;
        woodTex.anisotropy = 4;
        const postMat = new THREE.MeshStandardMaterial({ color: 0x5c3116, roughness: 0.9 });
        const boardSideMat = new THREE.MeshStandardMaterial({ color: 0x4a250e, roughness: 0.85 });
        // MeshBasicMaterial para que el texto blanco siempre brille nítido sin oscurecerse por sombras
        const boardFaceMat = new THREE.MeshBasicMaterial({ map: woodTex });

        const sw = gridToWorld(pick.r, pick.c);
        const sy = getContinuousHeight(sw.x, sw.z);
        const signGroup = new THREE.Group();
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.075, 1.32, 8), postMat);
        post.position.y = 0.66;
        post.castShadow = true;
        signGroup.add(post);

        const board = new THREE.Mesh(
          new THREE.BoxGeometry(1.75, 0.66, 0.09),
          [boardSideMat, boardSideMat, boardSideMat, boardSideMat, boardFaceMat, boardFaceMat]
        );
        board.position.y = 1.18;
        board.castShadow = true;
        signGroup.add(board);

        signGroup.position.set(sw.x, sy, sw.z);
        signGroup.rotation.y = 0.18;
        courseGroup.add(signGroup);
      }
    }

    // Cada 3 hoyos (Hoyos 1, 4, 7, 10, 13 y 16): globo aerostático NEGRO con "Pocket Coach" en ROJO volando bajito y lento!
    if (meta.num % 3 === 1) {
      const pcCfg = {
        bg: '#09090b',
        band: '#09090b',
        trim: '#ef4444',
        fg: '#ff2424',
        label: 'Pocket',
        label2: 'Coach',
        scale: 0.70
      };
      const pcBg = createBalloonMesh(pcCfg);
      const pcStartX = -7.5;
      const pcStartY = 2.35;
      const pcStartZ = -3.8;
      pcBg.position.set(pcStartX, pcStartY, pcStartZ);
      courseGroup.add(pcBg);
      skyBalloons.push({
        mesh: pcBg,
        x: pcStartX,
        baseY: pcStartY,
        z: pcStartZ,
        vx: 0.0022,
        vz: 0.0006,
        scale: pcCfg.scale,
        landed: false,
        phase: 0.8
      });
    }

    // Cada 6 hoyos (Hoyos 6, 12 y 18 — solo El Molino): globo de los Cowboys desinflándose lentamente con la estrella chueca!
    if (!isBosque && meta.num % 6 === 0) {
      const cbCfg = { isCowboysDeflating: true, scale: 0.74 };
      const cbBg = createBalloonMesh(cbCfg);
      cbBg.position.set(6.5, 4.8, -3.5);
      courseGroup.add(cbBg);
      skyBalloons.push({
        mesh: cbBg,
        x: 6.5,
        baseY: 4.8,
        z: -3.5,
        vx: -0.0045,
        vz: 0.0015,
        scale: cbCfg.scale,
        deflating: true,
        deflateT: 0,
        landed: false,
        phase: 1.7
      });
    }

    // ==================== 🦌 VENADOS CHIQUITOS DE EL MOLINO ====================
    function createDeerMesh() {
      const dg = new THREE.Group();
      const furMat = new THREE.MeshStandardMaterial({ color: 0x9c6644, roughness: 0.85 });
      const bellyMat = new THREE.MeshStandardMaterial({ color: 0xe6ccb2, roughness: 0.9 });
      const antlerMat = new THREE.MeshStandardMaterial({ color: 0x4a2c16, roughness: 0.85 });
      const tailMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.8 });

      const body = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.15, 0.34), furMat);
      body.position.set(0, 0.25, 0);
      body.castShadow = true;
      dg.add(body);

      const belly = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.05, 0.26), bellyMat);
      belly.position.set(0, 0.18, 0);
      dg.add(belly);

      const tail = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 6), tailMat);
      tail.position.set(0, 0.29, -0.18);
      dg.add(tail);

      const legs = [];
      const legGeo = new THREE.CylinderGeometry(0.022, 0.018, 0.20, 6);
      for (const [lx, lz] of [[-0.06, 0.11], [0.06, 0.11], [-0.06, -0.11], [0.06, -0.11]]) {
        const leg = new THREE.Mesh(legGeo, furMat);
        leg.position.set(lx, 0.10, lz);
        leg.castShadow = true;
        dg.add(leg);
        legs.push(leg);
      }

      const neckGroup = new THREE.Group();
      neckGroup.position.set(0, 0.30, 0.14);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.058, 0.16, 7), furMat);
      neck.position.set(0, 0.07, 0.03);
      neck.rotation.x = 0.28;
      neckGroup.add(neck);

      const head = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.09, 0.16), furMat);
      head.position.set(0, 0.16, 0.08);
      neckGroup.add(head);

      const earL = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.07, 5), furMat);
      earL.position.set(-0.055, 0.21, 0.04); earL.rotation.z = 0.4;
      const earR = earL.clone(); earR.position.x = 0.055; earR.rotation.z = -0.4;
      neckGroup.add(earL, earR);

      const antL = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.012, 0.11, 5), antlerMat);
      antL.position.set(-0.03, 0.24, 0.05); antL.rotation.z = 0.3;
      const antR = antL.clone(); antR.position.x = 0.03; antR.rotation.z = -0.3;
      neckGroup.add(antL, antR);

      dg.add(neckGroup);
      return { group: dg, legs, neckGroup };
    }

    const halfW = (gridCols * TILE_SIZE) * 0.46;
    if (!isBosque && meta.num % 5 === 0) {
      // Cada 5 hoyos: 5 venados CORRIENDO rápido cruzando por el green y trampas dejando huellas!
      for (let di = 0; di < 5; di++) {
        const dObj = createDeerMesh();
        const sx = -halfW - 1.2 - di * 1.1;
        const sz = cupPos.z + (di - 2) * 0.72;
        const sy = getContinuousHeight(sx, sz);
        dObj.group.position.set(sx, sy, sz);
        dObj.group.rotation.y = Math.PI / 2;
        courseGroup.add(dObj.group);
        courseDeers.push({
          ...dObj,
          mode: 'run',
          x: sx,
          z: sz,
          vx: 0.055 + (di % 2) * 0.012,
          vz: (di - 2) * 0.003,
          minX: -halfW - 3.5,
          maxX: halfW + 3.5,
          phase: di * 0.9,
          stepAccum: 0
        });
      }
    } else if (!isBosque && meta.num % 2 === 0) {
      // Cada 2 hoyos: 2 a 5 venados pasando tranquilos caminando por el campo
      const deerCount = 2 + Math.floor(Math.random() * 4);
      const crossZ = meta.num === 6 ? cupPos.z * 0.48 : (teePos.z + cupPos.z) * 0.5;
      for (let di = 0; di < deerCount; di++) {
        const dObj = createDeerMesh();
        const dirSign = di % 2 === 0 ? 1 : -1;
        const sx = (Math.random() - 0.5) * halfW * 1.4;
        const sz = crossZ + (di - deerCount / 2) * 1.15;
        const sy = getContinuousHeight(sx, sz);
        dObj.group.position.set(sx, sy, sz);
        dObj.group.rotation.y = dirSign > 0 ? Math.PI / 2 : -Math.PI / 2;
        courseGroup.add(dObj.group);
        courseDeers.push({
          ...dObj,
          mode: 'walk',
          x: sx,
          z: sz,
          vx: dirSign * (0.014 + Math.random() * 0.006),
          vz: 0,
          minX: -halfW - 2.0,
          maxX: halfW + 2.0,
          phase: di * 1.2,
          stepAccum: 0
        });
      }
    }

    // De repente (~68% de los hoyos, solo El Molino), 1 o 2 venados comiendo hierba / plantas cerca de árboles o en el rough
    if (!isBosque && Math.random() < 0.68) {
      const grazeSpots = [];
      if (treeObstacles.length) {
        treeObstacles.forEach((t) => grazeSpots.push({ x: t.x + 0.72, z: t.z + 0.45 }));
      }
      for (let r = 2; r < gridRows - 2; r++) {
        for (let c = 0; c < gridCols; c++) {
          const cell = holeGrid[r][c];
          if (cell === 'R' || cell === 'E') {
            const w = gridToWorld(r, c);
            grazeSpots.push({ x: w.x, z: w.z });
          }
        }
      }
      if (grazeSpots.length) {
        const gCount = Math.min(2, Math.max(1, Math.floor(Math.random() * 2) + 1));
        for (let gi = 0; gi < gCount; gi++) {
          const sp = grazeSpots[Math.floor(Math.random() * grazeSpots.length)];
          const dObj = createDeerMesh();
          const sy = getContinuousHeight(sp.x, sp.z);
          dObj.group.position.set(sp.x, sy, sp.z);
          dObj.group.rotation.y = Math.random() * Math.PI * 2;
          courseGroup.add(dObj.group);
          courseDeers.push({
            ...dObj,
            mode: 'graze',
            x: sp.x,
            z: sp.z,
            vx: 0,
            vz: 0,
            phase: gi * 2.1
          });
        }
      }
    }

    // ==================== ⛳ CARRITOS DE GOLF CHIQUITOS (DE REPENTE A LA DERECHA DE TRAMPAS O AL FINAL DEL HOYO) ====================
    if (Math.random() < 0.75) {
      function createGolfCartMesh(bodyColorHex) {
        const cg = new THREE.Group();
        const bodyMat = new THREE.MeshStandardMaterial({ color: bodyColorHex, roughness: 0.45, metalness: 0.15 });
        const roofMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6 });
        const seatMat = new THREE.MeshStandardMaterial({ color: 0xd6bfa2, roughness: 0.85 });
        const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 });
        const glassMat = new THREE.MeshStandardMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.55, roughness: 0.2 });
        const bagMat = new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.8 });

        // Base del carrito
        const base = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.52), bodyMat);
        base.position.set(0, 0.12, 0);
        base.castShadow = true;
        cg.add(base);

        // Asiento beige
        const seat = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.11, 0.18), seatMat);
        seat.position.set(0, 0.22, -0.02);
        cg.add(seat);

        // 4 rueditas negras
        const wg = new THREE.CylinderGeometry(0.065, 0.065, 0.045, 10);
        wg.rotateZ(Math.PI / 2);
        for (const [wx, wz] of [[-0.17, 0.16], [0.17, 0.16], [-0.17, -0.16], [0.17, -0.16]]) {
          const wh = new THREE.Mesh(wg, darkMat);
          wh.position.set(wx, 0.065, wz);
          cg.add(wh);
        }

        // 4 postes finos + techo blanco + parabrisas
        for (const [px, pz] of [[-0.14, 0.14], [0.14, 0.14], [-0.14, -0.18], [0.14, -0.18]]) {
          const p = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.30, 5), darkMat);
          p.position.set(px, 0.33, pz);
          cg.add(p);
        }
        const roof = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.035, 0.44), roofMat);
        roof.position.set(0, 0.49, -0.02);
        roof.castShadow = true;
        cg.add(roof);

        const shield = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.18, 0.015), glassMat);
        shield.position.set(0, 0.35, 0.14);
        shield.rotation.x = -0.15;
        cg.add(shield);

        // 2 bolsitas de palos atrás del carrito
        const bag1 = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.042, 0.24, 8), bagMat);
        bag1.position.set(-0.065, 0.26, -0.22);
        bag1.rotation.x = -0.22;
        const bag2 = bag1.clone();
        bag2.position.x = 0.065;
        cg.add(bag1, bag2);

        return cg;
      }

      // Buscar un punto seguro a la derecha de una trampa o junto al borde derecho al final del hoyo
      const cartSpots = [];
      for (let r = 0; r < Math.min(gridRows - 2, 7); r++) {
        for (let c = gridCols - 1; c >= 0; c--) {
          const ch = holeGrid[r][c];
          if (ch && ch !== '.' && ch !== 'W' && ch !== 'P' && ch !== 'Q' && ch !== 'Z' && ch !== 'C' && ch !== 'T' && ch !== 'K') {
            const w = gridToWorld(r, c);
            if (Math.hypot(w.x - cupPos.x, w.z - cupPos.z) > 2.2) {
              cartSpots.push({ x: w.x + 0.35, z: w.z });
              break; // solo el borde más a la derecha de esa fila
            }
          }
        }
      }
      if (cartSpots.length) {
        const numCarts = Math.random() < 0.5 ? 2 : 1;
        const cartColors = [0xf8fafc, 0x166534, 0x1e3a8a, 0xdc2626];
        for (let ci = 0; ci < numCarts; ci++) {
          const sp = cartSpots[Math.min(cartSpots.length - 1, Math.floor(Math.random() * cartSpots.length))];
          const cx = sp.x + ci * 0.45;
          const cz = sp.z + ci * 0.38;
          const cy = getContinuousHeight(cx, cz);
          const cart = createGolfCartMesh(cartColors[(meta.num + ci) % cartColors.length]);
          cart.position.set(cx, cy, cz);
          cart.rotation.y = -0.4 + ci * 0.35;
          courseGroup.add(cart);
        }
      }
    }

    // ==================== ✈️ AVIÓN REALISTA CON VENTANITAS EN HOYOS 1, 9 Y 11 (SOLO EL MOLINO) ====================
    if (!isBosque && [1, 9, 11].includes(meta.num)) {
      const planeGroup = new THREE.Group();
      const matPlaneWhite = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3, metalness: 0.12 });
      const matPlaneBlue = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.35, metalness: 0.15 });
      const matPlaneDark = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 });
      const matPlaneWindow = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.15, metalness: 0.55 });
      const matPlaneEngine = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.35, metalness: 0.45 });

      // Fuselaje cilíndrico aerodinámico (ya NO cuadrado!)
      const fuseBody = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.24, 2.35, 20), matPlaneWhite);
      fuseBody.rotation.z = -Math.PI / 2; // +Y apunta a +X (nariz)
      planeGroup.add(fuseBody);

      // Nariz aerodinámica redondeada
      const noseDome = new THREE.Mesh(new THREE.SphereGeometry(0.28, 18, 12), matPlaneWhite);
      noseDome.scale.set(1.75, 0.98, 0.98);
      noseDome.position.set(1.16, 0, 0);
      planeGroup.add(noseDome);

      // Punta azul en la nariz + hélice giratoria
      const noseTip = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.18, 12), matPlaneBlue);
      noseTip.rotation.z = -Math.PI / 2;
      noseTip.position.set(1.68, 0, 0);
      planeGroup.add(noseTip);

      const propGroup = new THREE.Group();
      propGroup.position.set(1.76, 0, 0);
      const blade1 = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.68, 0.075), matPlaneDark);
      const blade2 = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.075, 0.68), matPlaneDark);
      propGroup.add(blade1, blade2);
      planeGroup.add(propGroup);

      // Cono trasero estilizado de cola
      const tailCone = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.07, 1.02, 18), matPlaneWhite);
      tailCone.rotation.z = -Math.PI / 2;
      tailCone.position.set(-1.68, 0.02, 0);
      planeGroup.add(tailCone);

      // Parabrisas curvo de cabina de pilotos al frente
      const cockpitGlass = new THREE.Mesh(
        new THREE.SphereGeometry(0.255, 14, 10, -Math.PI * 0.32, Math.PI * 0.64, Math.PI * 0.18, Math.PI * 0.28),
        matPlaneWindow
      );
      cockpitGlass.scale.set(1.45, 0.95, 1.02);
      cockpitGlass.position.set(1.12, 0.03, 0);
      planeGroup.add(cockpitGlass);

      // Fila de 8 ventanitas ovaladas de pasajeros en AMBOS lados del fuselaje
      const winGeo = new THREE.SphereGeometry(0.044, 10, 8);
      for (let wi = 0; wi < 8; wi++) {
        const wx = 0.84 - wi * 0.25;
        const rAtX = 0.24 + ((wx + 1.175) / 2.35) * 0.04;
        for (const sideZ of [-1, 1]) {
          const win = new THREE.Mesh(winGeo, matPlaneWindow);
          win.scale.set(1.25, 0.92, 0.32);
          win.position.set(wx, 0.105, sideZ * (rAtX - 0.008));
          planeGroup.add(win);
        }
      }

      // Franja azul limpia de aerolínea debajo de las ventanitas (sin texto, solo el castorcito en el ala trasera!)
      const stripeR = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.045, 0.02), matPlaneBlue);
      stripeR.position.set(-0.04, 0.015, 0.258);
      const stripeL = stripeR.clone();
      stripeL.position.z = -0.258;
      planeGroup.add(stripeR, stripeL);

      // Alas principales estilizadas en flecha en la PARTE INFERIOR del fuselaje + motores bajo las alas
      const wingL = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.055, 1.65), matPlaneWhite);
      wingL.position.set(0.05, -0.21, -0.82);
      wingL.rotation.y = -0.22;
      const wingR = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.055, 1.65), matPlaneWhite);
      wingR.position.set(0.05, -0.21, 0.82);
      wingR.rotation.y = 0.22;

      const tipL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.06, 0.14), matPlaneBlue);
      tipL.position.set(-0.14, -0.20, -1.64);
      tipL.rotation.y = -0.22;
      const tipR = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.06, 0.14), matPlaneBlue);
      tipR.position.set(-0.14, -0.20, 1.64);
      tipR.rotation.y = 0.22;

      // Dos pequeñas turbinas debajo de las alas para look realista
      const engGeo = new THREE.CylinderGeometry(0.095, 0.085, 0.44, 12);
      engGeo.rotateZ(Math.PI / 2);
      const engL = new THREE.Mesh(engGeo, matPlaneEngine);
      engL.position.set(0.14, -0.30, -0.68);
      const engR = new THREE.Mesh(engGeo, matPlaneEngine);
      engR.position.set(0.14, -0.30, 0.68);

      // Estabilizadores horizontales traseros en flecha (parte baja de la cola)
      const tailHL = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.045, 0.72), matPlaneBlue);
      tailHL.position.set(-1.76, -0.05, -0.36);
      tailHL.rotation.y = -0.25;
      const tailHR = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.045, 0.72), matPlaneBlue);
      tailHR.position.set(-1.76, -0.05, 0.36);
      tailHR.rotation.y = 0.25;

      planeGroup.add(wingL, wingR, tipL, tipR, engL, engR, tailHL, tailHR);

      // Dibujito simpático de la cara de un CASTOR directamente pintado en el ALA TRASERA VERTICAL del avión!
      const bCanvas = document.createElement('canvas');
      bCanvas.width = 256;
      bCanvas.height = 192;
      const cctx = bCanvas.getContext('2d');
      cctx.fillStyle = '#fef3c7';
      cctx.fillRect(0, 0, 256, 192);
      cctx.strokeStyle = '#1d4ed8';
      cctx.lineWidth = 12;
      cctx.strokeRect(6, 6, 244, 180);

      // Orejitas redondas de castor
      cctx.fillStyle = '#78350f';
      cctx.beginPath(); cctx.arc(82, 52, 20, 0, Math.PI * 2); cctx.fill();
      cctx.beginPath(); cctx.arc(174, 52, 20, 0, Math.PI * 2); cctx.fill();
      cctx.fillStyle = '#d97706';
      cctx.beginPath(); cctx.arc(82, 52, 10, 0, Math.PI * 2); cctx.fill();
      cctx.beginPath(); cctx.arc(174, 52, 10, 0, Math.PI * 2); cctx.fill();

      // Cabeza café regordeta del castor
      cctx.fillStyle = '#92400e';
      cctx.beginPath(); cctx.ellipse(128, 98, 62, 54, 0, 0, Math.PI * 2); cctx.fill();

      // Ojos simpáticos
      cctx.fillStyle = '#ffffff';
      cctx.beginPath(); cctx.arc(104, 84, 12, 0, Math.PI * 2); cctx.fill();
      cctx.beginPath(); cctx.arc(152, 84, 12, 0, Math.PI * 2); cctx.fill();
      cctx.fillStyle = '#111827';
      cctx.beginPath(); cctx.arc(106, 84, 6, 0, Math.PI * 2); cctx.fill();
      cctx.beginPath(); cctx.arc(150, 84, 6, 0, Math.PI * 2); cctx.fill();

      // Hocico claro + nariz negra + 2 DIENTOTES BLANCOS de castor!
      cctx.fillStyle = '#e6ccb2';
      cctx.beginPath(); cctx.ellipse(112, 114, 22, 16, 0, 0, Math.PI * 2); cctx.fill();
      cctx.beginPath(); cctx.ellipse(144, 114, 22, 16, 0, 0, Math.PI * 2); cctx.fill();
      cctx.fillStyle = '#1f2937';
      cctx.beginPath(); cctx.ellipse(128, 102, 14, 10, 0, 0, Math.PI * 2); cctx.fill();

      cctx.fillStyle = '#ffffff';
      cctx.strokeStyle = '#1f2937';
      cctx.lineWidth = 3;
      cctx.fillRect(114, 124, 13, 24);
      cctx.strokeRect(114, 124, 13, 24);
      cctx.fillRect(129, 124, 13, 24);
      cctx.strokeRect(129, 124, 13, 24);

      const beaverTex = new THREE.CanvasTexture(bCanvas);
      beaverTex.colorSpace = THREE.SRGBColorSpace;
      const beaverMat = new THREE.MeshBasicMaterial({ map: beaverTex });

      // Ala trasera vertical ligeramente inclinada hacia atrás con la cara del castor integrada
      const tailV = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.86, 0.065),
        [matPlaneBlue, matPlaneBlue, matPlaneBlue, matPlaneBlue, beaverMat, beaverMat]
      );
      tailV.position.set(-1.68, 0.48, 0);
      tailV.rotation.z = 0.20;
      planeGroup.add(tailV);

      // Avión realista, chiquito (0.85), alas abajo y pasando SOLO UNA VEZ en Hoyos 1, 9 y 11
      planeGroup.scale.setScalar(0.85);
      planeGroup.position.set(-10, 2.05, -1.6);
      courseGroup.add(planeGroup);
      skyPlane = { mesh: planeGroup, prop: propGroup, x: -10, baseY: 2.05, z: -1.6, vx: 0.075, done: false };
    }

    // ==================== 🦅 DOS ÁGUILAS VOLANDO BAJO (HOYO 13 EL MOLINO + EL BOSQUE) ====================
    if ((!isBosque && meta.num === 13) || (isBosque && meta.num % 3 === 1)) {
      const matEagleBody = new THREE.MeshStandardMaterial({ color: 0x3b2314, roughness: 0.85 });
      const matEagleWing = new THREE.MeshStandardMaterial({ color: 0x29180d, roughness: 0.85, side: THREE.DoubleSide });
      const matEagleWhite = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 });
      const matEagleBeak = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.45 });

      for (let ei = 0; ei < 2; ei++) {
        const eg = new THREE.Group();
        // Cuerpo aerodinámico café oscuro
        const bodyE = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), matEagleBody);
        bodyE.scale.set(1.65, 0.75, 0.85);
        eg.add(bodyE);

        // Cabeza blanca de águila + pico amarillo curvo
        const headE = new THREE.Mesh(new THREE.SphereGeometry(0.10, 9, 7), matEagleWhite);
        headE.position.set(0.28, 0.04, 0);
        const beakE = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.12, 6), matEagleBeak);
        beakE.rotation.z = -Math.PI / 2;
        beakE.position.set(0.39, 0.02, 0);
        eg.add(headE, beakE);

        // Cola blanca en abanico
        const tailE = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.025, 0.22), matEagleWhite);
        tailE.position.set(-0.30, 0.01, 0);
        eg.add(tailE);

        // Alas anchas articuladas (izquierda y derecha) para aleteo real
        const wingLPivot = new THREE.Group();
        wingLPivot.position.set(0.02, 0.03, -0.10);
        const wLInner = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.028, 0.56), matEagleWing);
        wLInner.position.set(0, 0, -0.28);
        const wLTip = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.022, 0.34), matEagleWing);
        wLTip.position.set(-0.04, 0.01, -0.68);
        wingLPivot.add(wLInner, wLTip);

        const wingRPivot = new THREE.Group();
        wingRPivot.position.set(0.02, 0.03, 0.10);
        const wRInner = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.028, 0.56), matEagleWing);
        wRInner.position.set(0, 0, 0.28);
        const wRTip = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.022, 0.34), matEagleWing);
        wRTip.position.set(-0.04, 0.01, 0.68);
        wingRPivot.add(wRInner, wRTip);

        eg.add(wingLPivot, wingRPivot);
        eg.scale.setScalar(1.08);
        eg.visible = false;
        courseGroup.add(eg);

        courseEagles.push({
          mesh: eg,
          wingL: wingLPivot,
          wingR: wingRPivot,
          offsetX: ei === 0 ? 0 : -1.55,
          offsetZ: ei === 0 ? -1.2 : 1.15,
          baseY: ei === 0 ? 2.15 : 2.55,
          phase: ei * 1.1
        });
      }
    }

    // ==================== 🏌️ HOYO 1 LADO IZQUIERDO: ZONA DE PRÁCTICA (DRIVING RANGE) (SOLO EL MOLINO) ====================
    if (!isBosque && meta.num === 1) {
      const rangeGroup = new THREE.Group();
      const rangeCenterX = -5.45;
      const rangeWidth = 3.6;
      const rangeLenZ = (teePos.z - cupPos.z) + 1.8;
      const rangeMidZ = (teePos.z + cupPos.z) * 0.5;

      const matRangeGrass = new THREE.MeshStandardMaterial({ color: 0x4ca64c, roughness: 0.88 });
      const matRangeStripe = new THREE.MeshStandardMaterial({ color: 0x5ab854, roughness: 0.88 });
      const matRangeEarth = new THREE.MeshStandardMaterial({ color: 0x8b4a2b, roughness: 0.95 });
      const matMatPad = new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.78 });
      const matWhiteBall = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const matRangePost = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });

      // Base de tierra rojiza + pasto del campo de práctica muy pegado al borde izquierdo del Hoyo 1
      const rangeEarth = new THREE.Mesh(new THREE.BoxGeometry(rangeWidth, 0.72, rangeLenZ), matRangeEarth);
      rangeEarth.position.set(rangeCenterX, -0.38, rangeMidZ);
      rangeGroup.add(rangeEarth);

      const rangeGrass = new THREE.Mesh(new THREE.BoxGeometry(rangeWidth, 0.08, rangeLenZ), matRangeGrass);
      rangeGrass.position.set(rangeCenterX, 0.0, rangeMidZ);
      rangeGrass.receiveShadow = true;
      rangeGroup.add(rangeGrass);

      // Franjas de corte de pasto en el driving range
      for (let si = 0; si < 6; si++) {
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(rangeWidth - 0.12, 0.015, 0.85), matRangeStripe);
        stripe.position.set(rangeCenterX, 0.048, teePos.z - 1.2 - si * 2.1);
        rangeGroup.add(stripe);
      }

      // 4 tapetes de práctica con cubetitas de bolas al principio del driving range (cerca de la salida del Hoyo 1)
      const matGeo = new THREE.BoxGeometry(0.55, 0.03, 0.45);
      const bucketMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.6 });
      for (let mi = 0; mi < 4; mi++) {
        const mx = rangeCenterX - 1.15 + mi * 0.76;
        const mz = teePos.z + 0.15;
        const pad = new THREE.Mesh(matGeo, matMatPad);
        pad.position.set(mx, 0.055, mz);
        const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.14, 8), bucketMat);
        bucket.position.set(mx + 0.24, 0.11, mz + 0.12);
        const pBall = new THREE.Mesh(new THREE.SphereGeometry(0.045, 7, 6), matWhiteBall);
        pBall.position.set(mx, 0.10, mz);
        rangeGroup.add(pad, bucket, pBall);
      }

      // 5 marcas oficiales de yardas (50, 100, 150, 200, 250 YDS) con letreros legibles + banderines de objetivo
      const yardMarks = [
        { yds: '50', color: '#ef4444', zFrac: 0.16 },
        { yds: '100', color: '#f59e0b', zFrac: 0.34 },
        { yds: '150', color: '#22c55e', zFrac: 0.52 },
        { yds: '200', color: '#3b82f6', zFrac: 0.70 },
        { yds: '250', color: '#111827', zFrac: 0.88 }
      ];
      const rangeSpan = teePos.z - cupPos.z;
      yardMarks.forEach((ym, yi) => {
        const yz = teePos.z - ym.zFrac * rangeSpan;
        const yx = rangeCenterX + (yi % 2 === 0 ? 0.55 : -0.45);

        // Letrero de yardas súper nítido
        const yc = document.createElement('canvas');
        yc.width = 256;
        yc.height = 128;
        const yctx = yc.getContext('2d');
        yctx.fillStyle = '#ffffff';
        yctx.fillRect(0, 0, 256, 128);
        yctx.strokeStyle = ym.color;
        yctx.lineWidth = 14;
        yctx.strokeRect(7, 7, 242, 114);
        yctx.fillStyle = '#0f172a';
        yctx.font = '900 58px Arial, sans-serif';
        yctx.textAlign = 'center';
        yctx.textBaseline = 'middle';
        yctx.fillText(ym.yds, 128, 52);
        yctx.fillStyle = ym.color;
        yctx.font = '900 28px Arial, sans-serif';
        yctx.fillText('YDS', 128, 98);
        const yTex = new THREE.CanvasTexture(yc);
        yTex.colorSpace = THREE.SRGBColorSpace;
        const yFace = new THREE.MeshBasicMaterial({ map: yTex });

        const signG = new THREE.Group();
        const board = new THREE.Mesh(
          new THREE.BoxGeometry(0.76, 0.38, 0.04),
          [matRangePost, matRangePost, matRangePost, matRangePost, yFace, yFace]
        );
        board.position.y = 0.34;
        board.rotation.x = -0.22;
        const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.22, 6), matRangePost);
        postL.position.set(-0.24, 0.11, 0);
        const postR = postL.clone();
        postR.position.x = 0.24;
        // Banderín chiquito de objetivo junto a la marca de yardas
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.72, 6), matRangePost);
        pole.position.set(0.48, 0.36, 0);
        const flag = new THREE.Mesh(
          new THREE.BoxGeometry(0.24, 0.14, 0.015),
          new THREE.MeshBasicMaterial({ color: ym.color })
        );
        flag.position.set(0.60, 0.64, 0);
        signG.add(board, postL, postR, pole, flag);
        signG.position.set(yx, 0.04, yz);
        signG.rotation.y = 0.28;
        rangeGroup.add(signG);
      });

      // Bolitas blancas de práctica regadas en el pasto del driving range
      const pBallGeo = new THREE.SphereGeometry(0.036, 6, 5);
      for (let bi = 0; bi < 22; bi++) {
        const bx = rangeCenterX + (((bi * 37) % 100) / 100 - 0.5) * (rangeWidth - 0.6);
        const bz = teePos.z - 1.1 - (((bi * 61) % 100) / 100) * (rangeSpan - 1.5);
        const b = new THREE.Mesh(pBallGeo, matWhiteBall);
        b.position.set(bx, 0.075, bz);
        rangeGroup.add(b);
      }

      courseGroup.add(rangeGroup);
    }

    // ==================== 🌿🦢 HOYO 15 LADO IZQUIERDO DEL GREEN: PANTANO CON PLANTAS SALIENDO Y GARZAS (SOLO EL MOLINO) ====================
    if (!isBosque && meta.num === 15) {
      const swampGroup = new THREE.Group();
      const matSwampMoss = new THREE.MeshStandardMaterial({ color: 0x2f4f24, roughness: 0.92, transparent: true, opacity: 0.88 });
      const matLilyPad = new THREE.MeshStandardMaterial({ color: 0x4d7c0f, roughness: 0.78 });
      const matLilyFlower = new THREE.MeshBasicMaterial({ color: 0xfbcfe8 });
      const matReedStem = new THREE.MeshStandardMaterial({ color: 0x3f6212, roughness: 0.82 });
      const matCattail = new THREE.MeshStandardMaterial({ color: 0x5c3317, roughness: 0.95 });
      const matHeronWhite = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.55 });
      const matHeronLeg = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.8 });
      const matHeronBeak = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.45 });

      // Recolectar celdas de agua ('W') a la izquierda del green y zona de aproximación (filas 0..6)
      const swampTiles = [];
      for (let r = 0; r <= 6; r++) {
        for (let c = 0; c <= 3; c++) {
          if (holeGrid[r] && holeGrid[r][c] === 'W') {
            swampTiles.push(gridToWorld(r, c));
          }
        }
      }

      // Parches de pantano verdoso, nenúfares flotantes y plantas/tules saliendo del agua
      const reedGeo = new THREE.CylinderGeometry(0.014, 0.022, 0.68, 5);
      const catGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.14, 6);
      const padGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.02, 10);

      swampTiles.forEach((st, idxS) => {
        // Parche oscuro pantanoso sobre la superficie del agua
        const moss = new THREE.Mesh(new THREE.CircleGeometry(0.46 + (idxS % 3) * 0.10, 9), matSwampMoss);
        moss.rotation.x = -Math.PI / 2;
        moss.position.set(st.x, 0.025, st.z);
        swampGroup.add(moss);

        // Nenúfar flotante con flor rosita en varios cuadros
        if (idxS % 2 === 0) {
          const pad = new THREE.Mesh(padGeo, matLilyPad);
          pad.position.set(st.x + ((idxS % 3) - 1) * 0.22, 0.032, st.z + 0.18);
          swampGroup.add(pad);
          if (idxS % 4 === 0) {
            const fl = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 5), matLilyFlower);
            fl.position.set(pad.position.x, 0.06, pad.position.z);
            swampGroup.add(fl);
          }
        }

        // Manojo de plantas acuáticas y tules saliendo del pantano
        const reedCount = 3 + (idxS % 3);
        for (let ri = 0; ri < reedCount; ri++) {
          const rx = st.x + (((idxS * 17 + ri * 31) % 100) / 100 - 0.5) * 0.78;
          const rz = st.z + (((idxS * 29 + ri * 43) % 100) / 100 - 0.5) * 0.78;
          const hScale = 0.75 + (ri % 3) * 0.28;
          const stem = new THREE.Mesh(reedGeo, matReedStem);
          stem.scale.y = hScale;
          stem.position.set(rx, 0.02 + 0.34 * hScale, rz);
          stem.rotation.z = ((ri % 2 === 0 ? 1 : -1) * 0.12);
          stem.rotation.x = ((idxS % 2 === 0 ? 1 : -1) * 0.08);
          swampGroup.add(stem);

          if (ri % 2 === 0) {
            const cat = new THREE.Mesh(catGeo, matCattail);
            cat.position.set(rx + (ri % 2 === 0 ? 0.04 : -0.04), 0.02 + 0.56 * hScale, rz);
            swampGroup.add(cat);
          }
        }
      });

      // 4 GARZAS BLANCAS elegantes paradas en el pantano a la izquierda del green!
      const heronIndices = [1, 5, 10, 15];
      heronIndices.forEach((hi, k) => {
        const spot = swampTiles[hi % Math.max(1, swampTiles.length)];
        if (!spot) return;
        const hg = new THREE.Group();

        // Patas largas y delgadas metidas en el agua
        const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.010, 0.42, 5), matHeronLeg);
        legL.position.set(-0.04, 0.21, 0);
        const legR = legL.clone();
        legR.position.x = 0.04;
        hg.add(legL, legR);

        // Cuerpo blanco estilizado
        const bodyH = new THREE.Mesh(new THREE.SphereGeometry(0.11, 9, 8), matHeronWhite);
        bodyH.scale.set(0.85, 0.78, 1.45);
        bodyH.position.set(0, 0.44, 0);
        bodyH.castShadow = true;
        hg.add(bodyH);

        // Cuello largo y cabeza articulada (pescando suavemente en el pantano)
        const neckPivot = new THREE.Group();
        neckPivot.position.set(0, 0.48, 0.11);
        const neckLower = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.24, 6), matHeronWhite);
        neckLower.position.set(0, 0.11, 0.02);
        neckLower.rotation.x = -0.18;
        const headH = new THREE.Mesh(new THREE.SphereGeometry(0.048, 8, 7), matHeronWhite);
        headH.position.set(0, 0.24, 0.05);
        const beakH = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.16, 6), matHeronBeak);
        beakH.rotation.x = Math.PI / 2;
        beakH.position.set(0, 0.235, 0.15);
        neckPivot.add(neckLower, headH, beakH);
        hg.add(neckPivot);

        hg.position.set(spot.x + (k % 2 === 0 ? 0.15 : -0.15), 0.02, spot.z);
        hg.rotation.y = 0.55 + k * 0.9;
        swampGroup.add(hg);
        courseHerons.push({ neck: neckPivot, phase: k * 1.4 });
      });

      courseGroup.add(swampGroup);
    }

    // ==================== 🏢🌊 HOYO 6: RÍO PASANDO A LA IZQUIERDA + EDIFICIO BLANCO ALTO ALTO Y EDIFICIO CAFÉ A LA DERECHA (SOLO EL MOLINO) ====================
    if (!isBosque && meta.num === 6) {
      const h6Group = new THREE.Group();

      // 1) Río pasando por todo el lado izquierdo con corriente de agua animada, espuma y orilla exterior con piedras
      const riverMinZ = gridToWorld(0, 0).z - TILE_SIZE * 0.5;
      const riverMaxZ = gridToWorld(gridRows - 1, 0).z + TILE_SIZE * 0.5;
      const riverLeftX = gridToWorld(0, 0).x - TILE_SIZE * 0.5;
      const riverRightX = gridToWorld(0, 1).x + TILE_SIZE * 0.5;
      const riverCenterX = (riverLeftX + riverRightX) * 0.5;

      // Ribera exterior izquierda con pasto y piedras de río para enmarcar el cauce
      const outerBankW = 0.75;
      const matOuterGrass = new THREE.MeshStandardMaterial({ color: 0x4d9027, roughness: 0.86 });
      const outerBankTop = new THREE.Mesh(
        new THREE.BoxGeometry(outerBankW, 0.28, riverMaxZ - riverMinZ),
        matOuterGrass
      );
      outerBankTop.position.set(riverLeftX - outerBankW * 0.5, -0.02, (riverMinZ + riverMaxZ) * 0.5);
      outerBankTop.receiveShadow = true;
      h6Group.add(outerBankTop);

      const outerBankBase = new THREE.Mesh(
        new THREE.BoxGeometry(outerBankW, 1.02, riverMaxZ - riverMinZ),
        matDirtSide
      );
      outerBankBase.position.set(riverLeftX - outerBankW * 0.5, -0.66, (riverMinZ + riverMaxZ) * 0.5);
      h6Group.add(outerBankBase);

      const riverStoneGeo = new THREE.DodecahedronGeometry(0.22, 0);
      const matRiverStone = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.88, flatShading: true });
      for (let ri = 0; ri < 12; ri++) {
        const st = new THREE.Mesh(riverStoneGeo, matRiverStone);
        const rz = riverMinZ + 1.1 + (ri / 11) * (riverMaxZ - riverMinZ - 2.2);
        st.scale.set(1.1, 0.62, 1.25);
        st.position.set(riverLeftX + (ri % 2 === 0 ? 0.14 : -0.16), -0.08, rz);
        st.rotation.y = ri * 0.8;
        h6Group.add(st);
      }

      // Estelas de corriente y espuma animadas deslizándose continuamente a lo largo del río ("río pasando")
      const streakGeo1 = new THREE.BoxGeometry(0.11, 0.025, 1.35);
      const streakGeo2 = new THREE.BoxGeometry(0.07, 0.025, 0.85);
      const matFoam = new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.72 });
      const matCyanRipple = new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.55 });
      const laneXs = [
        riverCenterX - 1.05,
        riverCenterX - 0.52,
        riverCenterX + 0.02,
        riverCenterX + 0.58,
        riverCenterX + 1.08
      ];
      for (let si = 0; si < 26; si++) {
        const isFoam = si % 2 === 0;
        const sm = new THREE.Mesh(isFoam ? streakGeo1 : streakGeo2, isFoam ? matFoam : matCyanRipple);
        const lx = laneXs[si % laneXs.length] + ((si * 17) % 7 - 3) * 0.05;
        const sz = riverMinZ + ((si / 26) * (riverMaxZ - riverMinZ));
        sm.position.set(lx, -0.125, sz);
        h6Group.add(sm);
        riverFlowStreaks.push({
          mesh: sm,
          baseX: lx,
          z: sz,
          minZ: riverMinZ + 0.7,
          maxZ: riverMaxZ - 0.7,
          speed: 0.055 + (si % 4) * 0.012,
          phase: si * 0.6
        });
      }

      // 2) Terraza lateral derecha donde se desplantan los dos edificios residenciales (y desde donde nace el declive der -> izq)
      const rightTileEdgeX = gridToWorld(0, 6).x + TILE_SIZE * 0.5; // +5.16
      const bldLeftWallX = 4.02;
      const bldDepthX = 1.92;
      const bldCenterX = bldLeftWallX + bldDepthX * 0.5;

      // Plataforma/jardín elevado continuo bajo los edificios para que asienten con solidez desde cualquier ángulo 3D
      const plinthMinZ = -0.35;
      const plinthMaxZ = 9.65;
      const plinthLenZ = plinthMaxZ - plinthMinZ;
      const plinthCenterZ = (plinthMinZ + plinthMaxZ) * 0.5;
      const plinthW = 2.45;
      const plinthCenterX = bldLeftWallX + plinthW * 0.5 - 0.12;
      const plinthTopY = 1.24;

      const matPlinthGrass = new THREE.MeshStandardMaterial({ color: 0x4d9027, roughness: 0.85 });
      const plinthTop = new THREE.Mesh(new THREE.BoxGeometry(plinthW, 0.22, plinthLenZ), matPlinthGrass);
      plinthTop.position.set(plinthCenterX, plinthTopY - 0.11, plinthCenterZ);
      plinthTop.receiveShadow = true;
      h6Group.add(plinthTop);

      const plinthEarth = new THREE.Mesh(
        new THREE.BoxGeometry(plinthW, plinthTopY - (-1.15), plinthLenZ),
        matDirtSide
      );
      plinthEarth.position.set(plinthCenterX, (-1.15 + plinthTopY - 0.22) * 0.5, plinthCenterZ);
      plinthEarth.castShadow = true;
      plinthEarth.receiveShadow = true;
      h6Group.add(plinthEarth);

      // Helper para crear textura arquitectónica nítida con ventanas y puertas corredizas de balcón en cada piso
      const makeBuildingFacadeTexture = (opts) => {
        const cv = document.createElement('canvas');
        cv.width = 512;
        cv.height = 1024;
        const ctx = cv.getContext('2d');

        ctx.fillStyle = opts.wallHex;
        ctx.fillRect(0, 0, 512, 1024);

        const floorH = 1024 / opts.floors;
        for (let f = 0; f < opts.floors; f++) {
          const y0 = f * floorH;
          // Losa / franja horizontal entre pisos
          ctx.fillStyle = opts.slabHex;
          ctx.fillRect(0, y0, 512, Math.max(5, floorH * 0.09));

          // Columnas arquitectónicas verticales en esquinas y centro
          ctx.fillStyle = opts.trimHex;
          ctx.fillRect(0, y0, 20, floorH);
          ctx.fillRect(492, y0, 20, floorH);
          ctx.fillRect(248, y0, 16, floorH);

          // Ventanas / ventanales de piso a techo con marcos definidos en cada departamento
          const cols = opts.winCols || 4;
          const marginX = 34;
          const usableW = 512 - marginX * 2;
          const cellW = usableW / cols;

          for (let c = 0; c < cols; c++) {
            const wx = marginX + c * cellW + 8;
            const ww = cellW - 16;
            const wy = y0 + floorH * 0.17;
            const wh = floorH * 0.72;

            // Marco exterior de la ventana
            ctx.fillStyle = opts.frameHex;
            ctx.fillRect(wx - 4, wy - 4, ww + 8, wh + 8);

            // Cristal (algunas ventanas cálidas iluminadas, la mayoría cristal azulado reflectivo con brillo diagonal)
            const warmLit = ((f * 7 + c * 5) % 11 === 0);
            const gGrad = ctx.createLinearGradient(wx, wy, wx + ww, wy + wh);
            if (warmLit) {
              gGrad.addColorStop(0, '#fef08a');
              gGrad.addColorStop(1, '#f59e0b');
            } else {
              gGrad.addColorStop(0, '#1e3a8a');
              gGrad.addColorStop(0.48, '#38bdf8');
              gGrad.addColorStop(1, '#0f172a');
            }
            ctx.fillStyle = gGrad;
            ctx.fillRect(wx, wy, ww, wh);

            // Cancel central de ventana corrediza + travesaño horizontal
            ctx.fillStyle = opts.frameHex;
            ctx.fillRect(wx + ww * 0.48, wy, 3.5, wh);
            ctx.fillRect(wx, wy + wh * 0.34, ww, 2.8);
          }
        }

        const tex = new THREE.CanvasTexture(cv);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        return tex;
      };

      // Helper para construir un edificio residencial completo con ventanas y balcones 3D salientes en todos sus niveles
      const createResidentialBuilding = (cfg) => {
        const bg = new THREE.Group();
        const facadeTexSide = makeBuildingFacadeTexture({ ...cfg, winCols: 4 });
        const facadeTexFront = makeBuildingFacadeTexture({ ...cfg, winCols: 3 });

        const matWallPlain = new THREE.MeshStandardMaterial({ color: cfg.wallColorNum, roughness: 0.62 });
        const matFacadeZ = new THREE.MeshStandardMaterial({ map: facadeTexSide, roughness: 0.48 });
        const matFacadeX = new THREE.MeshStandardMaterial({ map: facadeTexFront, roughness: 0.48 });
        const matSlab = new THREE.MeshStandardMaterial({ color: cfg.slabColorNum, roughness: 0.65 });
        const matRail = new THREE.MeshStandardMaterial({ color: cfg.railColorNum, roughness: 0.45, metalness: 0.35 });
        const matBalcGlass = new THREE.MeshStandardMaterial({
          color: cfg.glassColorNum,
          transparent: true,
          opacity: 0.52,
          roughness: 0.15,
          metalness: 0.25
        });

        // Cuerpo principal con texturas de ventanas en las 4 caras (+X, -X, +Y techo, -Y base, +Z hacia tee, -Z hacia green)
        const bodyGeo = new THREE.BoxGeometry(cfg.widthX, cfg.heightY, cfg.lengthZ);
        const bodyMats = [matFacadeZ, matFacadeZ, matWallPlain, matWallPlain, matFacadeX, matFacadeX];
        const bodyMesh = new THREE.Mesh(bodyGeo, bodyMats);
        bodyMesh.position.y = cfg.heightY * 0.5;
        bodyMesh.castShadow = true;
        bodyMesh.receiveShadow = true;
        bg.add(bodyMesh);

        // Cornisa / pretil de azotea + caseta penthouse arquitectónica arriba
        const roofRim = new THREE.Mesh(
          new THREE.BoxGeometry(cfg.widthX + 0.14, 0.18, cfg.lengthZ + 0.14),
          matSlab
        );
        roofRim.position.y = cfg.heightY + 0.09;
        roofRim.castShadow = true;
        bg.add(roofRim);

        const penthouse = new THREE.Mesh(
          new THREE.BoxGeometry(cfg.widthX * 0.62, cfg.crownH, cfg.lengthZ * 0.56),
          matWallPlain
        );
        penthouse.position.y = cfg.heightY + 0.18 + cfg.crownH * 0.5;
        penthouse.castShadow = true;
        bg.add(penthouse);

        const penthouseRoof = new THREE.Mesh(
          new THREE.BoxGeometry(cfg.widthX * 0.70, 0.09, cfg.lengthZ * 0.64),
          matSlab
        );
        penthouseRoof.position.y = cfg.heightY + 0.18 + cfg.crownH + 0.045;
        bg.add(penthouseRoof);

        // Balcones 3D reales sobresaliendo en cada piso hacia el fairway (-X) y en las fachadas frontal (+Z) y trasera (-Z)
        const floorH = cfg.heightY / cfg.floors;
        const balcDepth = 0.30;
        const balcW_Z = cfg.lengthZ * 0.38;
        const balcSlabGeoZ = new THREE.BoxGeometry(balcDepth, 0.055, balcW_Z);
        const balcGlassGeoZ = new THREE.BoxGeometry(0.025, floorH * 0.34, balcW_Z - 0.04);
        const balcRailGeoZ = new THREE.BoxGeometry(0.04, 0.028, balcW_Z);
        const balcSideGlassGeoZ = new THREE.BoxGeometry(balcDepth, floorH * 0.34, 0.025);

        const balcW_X = cfg.widthX * 0.56;
        const balcSlabGeoX = new THREE.BoxGeometry(balcW_X, 0.055, balcDepth);
        const balcGlassGeoX = new THREE.BoxGeometry(balcW_X - 0.04, floorH * 0.34, 0.025);
        const balcRailGeoX = new THREE.BoxGeometry(balcW_X, 0.028, 0.04);

        for (let f = 1; f < cfg.floors; f++) {
          const fy = f * floorH + 0.03;

          // 2 columnas de balcones mirando directo hacia el fairway (-X)
          for (const zOff of [-cfg.lengthZ * 0.25, cfg.lengthZ * 0.25]) {
            const slab = new THREE.Mesh(balcSlabGeoZ, matSlab);
            slab.position.set(-cfg.widthX * 0.5 - balcDepth * 0.5, fy, zOff);
            slab.castShadow = true;

            const glFront = new THREE.Mesh(balcGlassGeoZ, matBalcGlass);
            glFront.position.set(-cfg.widthX * 0.5 - balcDepth + 0.015, fy + floorH * 0.19, zOff);

            const railTop = new THREE.Mesh(balcRailGeoZ, matRail);
            railTop.position.set(-cfg.widthX * 0.5 - balcDepth + 0.015, fy + floorH * 0.36, zOff);

            const glSide1 = new THREE.Mesh(balcSideGlassGeoZ, matBalcGlass);
            glSide1.position.set(-cfg.widthX * 0.5 - balcDepth * 0.5, fy + floorH * 0.19, zOff - balcW_Z * 0.5 + 0.015);
            const glSide2 = glSide1.clone();
            glSide2.position.z = zOff + balcW_Z * 0.5 - 0.015;

            bg.add(slab, glFront, railTop, glSide1, glSide2);
          }

          // Balcones en la cara hacia el tee (+Z, súper visibles desde la salida!) y cara hacia el green (-Z)
          for (const zSign of [1, -1]) {
            const bz = zSign * (cfg.lengthZ * 0.5 + balcDepth * 0.5);
            const edgeZ = zSign * (cfg.lengthZ * 0.5 + balcDepth - 0.015);

            const slabF = new THREE.Mesh(balcSlabGeoX, matSlab);
            slabF.position.set(0, fy, bz);
            slabF.castShadow = true;

            const glF = new THREE.Mesh(balcGlassGeoX, matBalcGlass);
            glF.position.set(0, fy + floorH * 0.19, edgeZ);

            const railF = new THREE.Mesh(balcRailGeoX, matRail);
            railF.position.set(0, fy + floorH * 0.36, edgeZ);

            bg.add(slabF, glF, railF);
          }
        }

        return bg;
      };

      // A) AL PRINCIPIO DEL HOYO (lado derecho): EDIFICIO BLANCO ALTO ALTO con ventanas y balcones (13 pisos!)
      const whiteTowerZ = 7.45;
      const whiteTowerLenZ = 3.25;
      const whiteTowerH = 7.95;
      const whiteTower = createResidentialBuilding({
        widthX: bldDepthX,
        heightY: whiteTowerH,
        lengthZ: whiteTowerLenZ,
        floors: 13,
        crownH: 0.48,
        wallHex: '#ffffff',
        slabHex: '#e2e8f0',
        trimHex: '#f1f5f9',
        frameHex: '#cbd5e1',
        wallColorNum: 0xf8fafc,
        slabColorNum: 0xe2e8f0,
        railColorNum: 0x334155,
        glassColorNum: 0x93c5fd
      });
      whiteTower.position.set(bldCenterX, plinthTopY, whiteTowerZ);
      h6Group.add(whiteTower);

      buildingObstacles.push({
        minX: bldLeftWallX - 0.32,
        maxX: bldLeftWallX + bldDepthX + 0.15,
        minZ: whiteTowerZ - whiteTowerLenZ * 0.5 - 0.30,
        maxZ: whiteTowerZ + whiteTowerLenZ * 0.5 + 0.30,
        maxY: plinthTopY + whiteTowerH + 0.75
      });

      // B) DESPUÉS DEL EDIFICIO BLANCO (lado derecho): EDIFICIO CAFÉ con ventanas y balcones (7 pisos)
      const brownBldZ = 2.15;
      const brownBldLenZ = 3.15;
      const brownBldH = 4.45;
      const brownBuilding = createResidentialBuilding({
        widthX: bldDepthX,
        heightY: brownBldH,
        lengthZ: brownBldLenZ,
        floors: 7,
        crownH: 0.32,
        wallHex: '#7c4a2d',
        slabHex: '#d6bfa2',
        trimHex: '#5c341d',
        frameHex: '#e6ccb2',
        wallColorNum: 0x7c4a2d,
        slabColorNum: 0xd6bfa2,
        railColorNum: 0x3f200c,
        glassColorNum: 0xbae6fd
      });
      brownBuilding.position.set(bldCenterX, plinthTopY, brownBldZ);
      h6Group.add(brownBuilding);

      buildingObstacles.push({
        minX: bldLeftWallX - 0.32,
        maxX: bldLeftWallX + bldDepthX + 0.15,
        minZ: brownBldZ - brownBldLenZ * 0.5 - 0.30,
        maxZ: brownBldZ + brownBldLenZ * 0.5 + 0.30,
        maxY: plinthTopY + brownBldH + 0.55
      });

      // Pequeños arbustos ornamentales entre el edificio blanco y el edificio café
      for (const bz of [4.35, 5.15]) {
        const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 0), matLeaves1);
        bush.position.set(bldLeftWallX + 0.22, plinthTopY + 0.22, bz);
        bush.castShadow = true;
        h6Group.add(bush);
      }

      courseGroup.add(h6Group);
    }

    // ==================== ⛳ HOYO 8: CARRITO DE GOLF PARA 8 PERSONAS + LLANTA DE PIEDRA A LA IZQUIERDA DEL GREEN (SOLO EL MOLINO) ====================
    if (!isBosque && meta.num === 8) {
      const lx = cupPos.x - TILE_SIZE * 3.1;
      const lz = cupPos.z - 0.1;
      const ly = getContinuousHeight(lx, lz);

      // Carrito de golf chiquito alargado para 8 personas (4 filas de asientos)
      const limoCart = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45, metalness: 0.15 });
      const roofMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 });
      const seatMat = new THREE.MeshStandardMaterial({ color: 0xd6bfa2, roughness: 0.85 });
      const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 });
      const glassMat = new THREE.MeshStandardMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.55, roughness: 0.2 });

      // Chasis largo para 8 pasajeros
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 1.05), bodyMat);
      base.position.set(0, 0.12, 0);
      base.castShadow = true;
      limoCart.add(base);

      // 4 bancas/filas de asientos (2 personas x 4 filas = 8 personas!)
      for (let si = 0; si < 4; si++) {
        const seat = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.10, 0.14), seatMat);
        seat.position.set(0, 0.21, 0.32 - si * 0.22);
        limoCart.add(seat);
      }

      // 4 rueditas negras
      const wg = new THREE.CylinderGeometry(0.068, 0.068, 0.05, 10);
      wg.rotateZ(Math.PI / 2);
      for (const [wx, wz] of [[-0.19, 0.36], [0.19, 0.36], [-0.19, -0.36], [0.19, -0.36]]) {
        const wh = new THREE.Mesh(wg, darkMat);
        wh.position.set(wx, 0.068, wz);
        limoCart.add(wh);
      }

      // 6 postecitos + techo largo blanco + parabrisas
      for (const [px, pz] of [[-0.16, 0.38], [0.16, 0.38], [-0.16, 0], [0.16, 0], [-0.16, -0.40], [0.16, -0.40]]) {
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.32, 5), darkMat);
        p.position.set(px, 0.34, pz);
        limoCart.add(p);
      }
      const roof = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.036, 0.96), roofMat);
      roof.position.set(0, 0.50, -0.02);
      roof.castShadow = true;
      limoCart.add(roof);

      const shield = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.19, 0.018), glassMat);
      shield.position.set(0, 0.36, 0.38);
      shield.rotation.x = -0.15;
      limoCart.add(shield);

      limoCart.position.set(lx, ly, lz);
      limoCart.rotation.y = 0.25;
      courseGroup.add(limoCart);

      // Llanta de piedra del tamaño del carrito justo a un lado!
      const stoneWheelGroup = new THREE.Group();
      const stoneMat = new THREE.MeshStandardMaterial({ color: 0x78716c, roughness: 0.95, flatShading: true });
      const stoneDarkMat = new THREE.MeshStandardMaterial({ color: 0x57534e, roughness: 0.96, flatShading: true });

      const stoneTire = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.15, 9, 16), stoneMat);
      stoneTire.castShadow = true;
      stoneTire.receiveShadow = true;
      stoneWheelGroup.add(stoneTire);

      // Aro interior de piedra con centro hueco
      const stoneHub = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.06, 7, 12), stoneDarkMat);
      stoneWheelGroup.add(stoneHub);

      stoneWheelGroup.position.set(lx - 0.62, ly + 0.52, lz + 0.18);
      stoneWheelGroup.rotation.y = 0.55;
      courseGroup.add(stoneWheelGroup);
    }

    // ==================== 🐂 TORERITO CHIQUITITO CON CAPOTE ESTÉTICO CERCA DEL GREEN (SOLO EL MOLINO) ====================
    if (!isBosque && [7, 9, 12, 14].includes(meta.num)) {
      const torGroup = new THREE.Group();
      const matBlackT = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.7 });
      const matGoldT = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35, metalness: 0.55 });
      const matSuitT = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.5 });
      const matPinkStock = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.8 });
      const matSkinT = new THREE.MeshStandardMaterial({ color: 0xf1c27d, roughness: 0.75 });
      const matCapoteOut = new THREE.MeshStandardMaterial({ color: 0xec4899, roughness: 0.65, side: THREE.DoubleSide });
      const matCapoteIn = new THREE.MeshStandardMaterial({ color: 0xfde047, roughness: 0.65, side: THREE.DoubleSide });

      // Piernas con medias rosas y zapatillas negras
      const tLegL = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.022, 0.22, 8), matPinkStock);
      tLegL.position.set(-0.04, 0.11, 0);
      const tLegR = tLegL.clone(); tLegR.position.x = 0.04;
      const shoeL = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.028, 0.08), matBlackT);
      shoeL.position.set(-0.04, 0.015, 0.02);
      const shoeR = shoeL.clone(); shoeR.position.x = 0.04;
      torGroup.add(tLegL, tLegR, shoeL, shoeR);

      // Torso giratorio (chaquetilla de luces + cabeza + montera + brazos + capote)
      const upper = new THREE.Group();
      upper.position.set(0, 0.22, 0);

      const jacket = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.055, 0.20, 10), matSuitT);
      jacket.position.y = 0.10;
      jacket.castShadow = true;
      upper.add(jacket);

      // Hombreras doradas de traje de luces
      const shL = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), matGoldT);
      shL.position.set(-0.085, 0.18, 0);
      const shR = shL.clone(); shR.position.x = 0.085;
      upper.add(shL, shR);

      // Cabeza + montera negra de torero
      const headT = new THREE.Mesh(new THREE.SphereGeometry(0.058, 10, 8), matSkinT);
      headT.position.y = 0.26;
      upper.add(headT);

      const montera = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.045, 0.085), matBlackT);
      montera.position.y = 0.31;
      const montL = new THREE.Mesh(new THREE.SphereGeometry(0.032, 7, 7), matBlackT);
      montL.position.set(-0.078, 0.305, 0);
      const montR = montL.clone(); montR.position.x = 0.078;
      upper.add(montera, montL, montR);

      // Brazos extendidos sosteniendo el capote
      const armGeoT = new THREE.CylinderGeometry(0.02, 0.018, 0.18, 7);
      const tArmL = new THREE.Mesh(armGeoT, matSuitT);
      tArmL.position.set(-0.12, 0.15, 0.08);
      tArmL.rotation.set(0.95, 0, 0.35);
      const tArmR = new THREE.Mesh(armGeoT, matSuitT);
      tArmR.position.set(0.12, 0.15, 0.08);
      tArmR.rotation.set(0.95, 0, -0.35);
      upper.add(tArmL, tArmR);

      // Capote estético semicircular (media luna con caída elegante, fucsia por fuera, amarillo por dentro y esclavina!)
      const capotePivot = new THREE.Group();
      capotePivot.position.set(0, 0.16, 0.15);
      const capeGeoOut = new THREE.CircleGeometry(0.28, 18, Math.PI, Math.PI);
      const capeGeoIn = new THREE.CircleGeometry(0.275, 18, Math.PI, Math.PI);
      const capoteOut = new THREE.Mesh(capeGeoOut, matCapoteOut);
      capoteOut.position.set(0, 0, 0.005);
      const capoteIn = new THREE.Mesh(capeGeoIn, matCapoteIn);
      capoteIn.position.set(0, 0, -0.005);
      // Esclavina superior (cuello del capote con filo dorado)
      const collar = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.045, 0.025), matCapoteOut);
      collar.position.set(0, 0.01, 0);
      const collarTrim = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.014, 0.028), matGoldT);
      collarTrim.position.set(0, -0.01, 0);
      capotePivot.add(capoteOut, capoteIn, collar, collarTrim);
      upper.add(capotePivot);

      torGroup.add(upper);

      // Posición cerca del green (orilla segura sin estorbar la bandera)
      const onRightSide = meta.num === 9 || meta.num === 12;
      const tx = onRightSide ? cupPos.x + TILE_SIZE * 2.15 : cupPos.x - TILE_SIZE * 2.15;
      const tz = cupPos.z + 0.55;
      const ty = getContinuousHeight(tx, tz);
      torGroup.position.set(tx, ty, tz);
      torGroup.rotation.y = onRightSide ? -0.55 : 0.55;
      courseGroup.add(torGroup);
      courseTorero = { group: torGroup, upper, capotePivot };
    }

    // ==================== 🎉 CARRITOS DE GOLF FIESTEROS EN EL ROUGH (SOLO EL MOLINO) ====================
    if (!isBosque && meta.num % 2 === 1) {
      const buildPartyCartMesh = (isBlackCart) => {
        const pcGroup = new THREE.Group();
        const bodyMat = new THREE.MeshStandardMaterial({ color: isBlackCart ? 0x111827 : 0xf8fafc, roughness: 0.35, metalness: 0.25 });
        const roofMat = new THREE.MeshStandardMaterial({ color: isBlackCart ? 0x1f2937 : 0xffffff, roughness: 0.55 });
        const seatMat = new THREE.MeshStandardMaterial({ color: 0xd6bfa2, roughness: 0.85 });
        const wheelMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
        const glassMat = new THREE.MeshStandardMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.5, roughness: 0.2 });
        const skinMatP = new THREE.MeshStandardMaterial({ color: 0xf1c27d, roughness: 0.75 });

        const base = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.14, 0.72), bodyMat);
        base.position.set(0, 0.14, 0);
        base.castShadow = true;
        pcGroup.add(base);

        const seat = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.12, 0.22), seatMat);
        seat.position.set(0, 0.24, -0.02);
        pcGroup.add(seat);

        const wgP = new THREE.CylinderGeometry(0.08, 0.08, 0.055, 10);
        wgP.rotateZ(Math.PI / 2);
        const pcWheels = [];
        for (const [wx, wz] of [[-0.23, 0.22], [0.23, 0.22], [-0.23, -0.22], [0.23, -0.22]]) {
          const wh = new THREE.Mesh(wgP, wheelMat);
          wh.position.set(wx, 0.08, wz);
          pcGroup.add(wh);
          pcWheels.push(wh);
        }

        for (const [px, pz] of [[-0.19, 0.20], [0.19, 0.20], [-0.19, -0.24], [0.19, -0.24]]) {
          const p = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.40, 5), wheelMat);
          p.position.set(px, 0.41, pz);
          pcGroup.add(p);
        }
        const roof = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.04, 0.56), roofMat);
        roof.position.set(0, 0.62, -0.02);
        roof.castShadow = true;
        pcGroup.add(roof);

        const shield = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.22, 0.018), glassMat);
        shield.position.set(0, 0.42, 0.20);
        shield.rotation.x = -0.14;
        pcGroup.add(shield);

        const speaker = new THREE.Mesh(
          new THREE.BoxGeometry(0.14, 0.07, 0.07),
          new THREE.MeshBasicMaterial({ color: 0xec4899 })
        );
        speaker.position.set(0, 0.26, 0.20);
        pcGroup.add(speaker);

        const shirtColors = [0xef4444, 0x3b82f6, 0x22c55e];
        const riders = [];
        const riderPositions = [
          [-0.09, 0.28, 0.02],
          [0.09, 0.28, 0.02],
          [0.0, 0.30, -0.26]
        ];
        riderPositions.forEach(([rx, ry, rz], ri) => {
          const rg = new THREE.Group();
          const shirtMat = new THREE.MeshStandardMaterial({ color: shirtColors[ri], roughness: 0.7 });
          const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.055, 0.16, 8), shirtMat);
          torso.position.y = 0.08;
          const head = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 8), skinMatP);
          head.position.y = 0.20;
          const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.015, 0.13, 6), shirtMat);
          armL.position.set(-0.075, 0.17, 0);
          armL.rotation.z = 0.65;
          const armR = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.015, 0.13, 6), shirtMat);
          armR.position.set(0.075, 0.17, 0);
          armR.rotation.z = -0.65;
          rg.add(torso, head, armL, armR);
          rg.position.set(rx, ry, rz);
          pcGroup.add(rg);
          riders.push({ group: rg, armL, armR, baseY: ry, phase: ri * 1.4 });
        });

        const notes = [];
        const noteChars = ['♪', '♫', '♪'];
        const noteColors = ['#fde047', '#f472b6', '#38bdf8'];
        for (let ni = 0; ni < 3; ni++) {
          const nc = document.createElement('canvas');
          nc.width = 64;
          nc.height = 64;
          const nctx = nc.getContext('2d');
          nctx.font = 'bold 52px Arial, sans-serif';
          nctx.textAlign = 'center';
          nctx.textBaseline = 'middle';
          nctx.fillStyle = noteColors[ni];
          nctx.fillText(noteChars[ni], 32, 34);
          const nTex = new THREE.CanvasTexture(nc);
          nTex.colorSpace = THREE.SRGBColorSpace;
          const nSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: nTex, transparent: true }));
          nSprite.scale.set(0.32, 0.32, 1);
          pcGroup.add(nSprite);
          notes.push({ sprite: nSprite, phase: ni * 0.33 });
        }

        return { mesh: pcGroup, wheels: pcWheels, riders, notes };
      };

      // Ruta segura por el ROUGH (orillas de pasto / 'E') rodeando SIEMPRE el agua ('W') y las trampas de arena ('S','s','A')!
      const isCartSafeTile = (ch) =>
        ch === 'G' || ch === 'E' || ch === '1' || ch === '2' || ch === '3' ||
        ch === 'V' || ch === 'L' || ch === 'H' || ch === 'B' || ch === 'X' || ch === 'U';
      const tileCartCost = (r, c, ch, preferRight) => {
        const isRoughEdge = ch === 'E' || edgeRoughSet.has(`${r},${c}`);
        const roughCost = isRoughEdge ? 1 : 5;
        const sideBias = preferRight ? (gridCols - 1 - c) * 0.35 : c * 0.35;
        return roughCost + sideBias;
      };

      const findSafeRoughPath = (preferRight) => {
        let startCell = null;
        let endCell = null;
        // Buscar celda de pasto/rough segura cerca del inicio (abajo) y cerca del final (arriba)
        for (let r = gridRows - 1; r >= Math.floor(gridRows * 0.55) && !startCell; r--) {
          for (let i = 0; i < gridCols; i++) {
            const c = preferRight ? (gridCols - 1 - i) : i;
            if (isCartSafeTile(holeGrid[r][c])) { startCell = { r, c }; break; }
          }
        }
        for (let r = 0; r <= Math.floor(gridRows * 0.45) && !endCell; r++) {
          for (let i = 0; i < gridCols; i++) {
            const c = preferRight ? (gridCols - 1 - i) : i;
            if (isCartSafeTile(holeGrid[r][c])) { endCell = { r, c }; break; }
          }
        }
        if (!startCell || !endCell) return null;

        // Dijkstra evitando agua ('W'), trampas ('S','s','A'), árboles ('T'), acantilados ('K'), calle ('C') y green ('P','Q','Z')
        const distMap = Array.from({ length: gridRows }, () => Array(gridCols).fill(Infinity));
        const prevMap = Array.from({ length: gridRows }, () => Array(gridCols).fill(null));
        const visited = Array.from({ length: gridRows }, () => Array(gridCols).fill(false));
        distMap[startCell.r][startCell.c] = 0;
        const queue = [{ r: startCell.r, c: startCell.c, d: 0 }];
        const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];

        while (queue.length > 0) {
          queue.sort((a, b) => a.d - b.d);
          const cur = queue.shift();
          if (visited[cur.r][cur.c]) continue;
          visited[cur.r][cur.c] = true;
          if (cur.r === endCell.r && cur.c === endCell.c) break;

          for (const [dr, dc] of dirs) {
            const nr = cur.r + dr;
            const nc = cur.c + dc;
            if (nr < 0 || nr >= gridRows || nc < 0 || nc >= gridCols || visited[nr][nc]) continue;
            const ch = holeGrid[nr][nc];
            if (!isCartSafeTile(ch)) continue;
            const nd = cur.d + tileCartCost(nr, nc, ch, preferRight);
            if (nd < distMap[nr][nc]) {
              distMap[nr][nc] = nd;
              prevMap[nr][nc] = { r: cur.r, c: cur.c };
              queue.push({ r: nr, c: nc, d: nd });
            }
          }
        }

        if (!visited[endCell.r][endCell.c]) return null;
        const cells = [];
        let p = endCell;
        while (p) {
          cells.push(p);
          p = prevMap[p.r][p.c];
        }
        cells.reverse();
        return cells.map((cell) => gridToWorld(cell.r, cell.c));
      };

      const roughWaypoints = findSafeRoughPath(true) || findSafeRoughPath(false);

      if (roughWaypoints && roughWaypoints.length >= 2) {
        // Calcular longitud acumulada de la ruta en el rough para mantener 2 carritos bien separados en convoy
        const segLens = [];
        let totalPathLen = 0;
        for (let i = 0; i < roughWaypoints.length - 1; i++) {
          const d = Math.max(0.05, Math.hypot(roughWaypoints[i + 1].x - roughWaypoints[i].x, roughWaypoints[i + 1].z - roughWaypoints[i].z));
          segLens.push(d);
          totalPathLen += d;
        }

        // A veces pasan 2 carritos juntos (en convoy), a veces 1 solo!
        const cartCount = (meta.num % 4 === 1 || Math.random() < 0.45) ? 2 : 1;
        const firstIsBlack = Math.random() < 0.5;
        for (let ci = 0; ci < cartCount; ci++) {
          const isBlackCart = ci === 0 ? firstIsBlack : (Math.random() < 0.65 ? !firstIsBlack : firstIsBlack);
          const built = buildPartyCartMesh(isBlackCart);
          const startDist = ci === 0 ? Math.min(1.05, totalPathLen * 0.25) : 0;
          const startPt = roughWaypoints[0];
          built.mesh.position.set(startPt.x, Math.max(0.02, getContinuousHeight(startPt.x, startPt.z)), startPt.z);
          courseGroup.add(built.mesh);
          partyCarts.push({
            ...built,
            waypoints: roughWaypoints,
            segLens,
            totalLen: Math.max(0.2, totalPathLen),
            dist: startDist,
            speed: 0.024
          });
        }
      }
    }

    // ==================== 🥤🍿 CARRITO DE SERVICIO (SNACKS EN TECHO + REFRESCOS DETALLADOS) CADA 3 HOYOS EN AMBOS CAMPOS ====================
    if (meta.num % 3 === 0) {
      const bevGroup = new THREE.Group();
      const matWhiteB = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.42 });
      const matGreenB = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.52 });
      const matRedB = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.45 });
      const matDarkB = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 });
      const matSkinB = new THREE.MeshStandardMaterial({ color: 0xf1c27d, roughness: 0.75 });
      const matMustacheB = new THREE.MeshStandardMaterial({ color: 0x1c120c, roughness: 0.9 });
      const matKhaki = new THREE.MeshStandardMaterial({ color: 0xb08968, roughness: 0.85 });
      const matIceB = new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.18, metalness: 0.15 });

      // Textura detallada "REFRESCOS" con latas y botellas dibujadas para los costados y frente del carrito/hielera
      const refCanv = document.createElement('canvas');
      refCanv.width = 256;
      refCanv.height = 128;
      const rCtx = refCanv.getContext('2d');
      rCtx.fillStyle = '#dc2626';
      rCtx.fillRect(0, 0, 256, 128);
      rCtx.fillStyle = '#ffffff';
      rCtx.fillRect(8, 10, 240, 108);
      rCtx.fillStyle = '#dc2626';
      rCtx.fillRect(14, 16, 228, 52);
      rCtx.fillStyle = '#ffffff';
      rCtx.font = '900 32px Arial, sans-serif';
      rCtx.textAlign = 'center';
      rCtx.textBaseline = 'middle';
      rCtx.fillText('REFRESCOS', 128, 43, 214);
      // Mini latas de refresco de colores dibujadas abajo
      const canCols = ['#ef4444', '#22c55e', '#f97316', '#2563eb', '#eab308'];
      canCols.forEach((col, ci) => {
        const cx = 42 + ci * 42;
        rCtx.fillStyle = col;
        rCtx.fillRect(cx - 10, 76, 20, 34);
        rCtx.fillStyle = '#e2e8f0';
        rCtx.fillRect(cx - 10, 73, 20, 5);
        rCtx.fillStyle = '#ffffff';
        rCtx.fillRect(cx - 7, 88, 14, 8);
      });
      const refTex = new THREE.CanvasTexture(refCanv);
      refTex.colorSpace = THREE.SRGBColorSpace;
      const matRefrescos = new THREE.MeshBasicMaterial({ map: refTex });

      // Textura del techo con letrero claro "SNACKS"
      const snkTopCanv = document.createElement('canvas');
      snkTopCanv.width = 256;
      snkTopCanv.height = 128;
      const stCtx = snkTopCanv.getContext('2d');
      stCtx.fillStyle = '#15803d';
      stCtx.fillRect(0, 0, 256, 128);
      stCtx.strokeStyle = '#facc15';
      stCtx.lineWidth = 10;
      stCtx.strokeRect(5, 5, 246, 118);
      stCtx.fillStyle = '#fde047';
      stCtx.font = '900 54px Arial, sans-serif';
      stCtx.textAlign = 'center';
      stCtx.textBaseline = 'middle';
      stCtx.fillText('SNACKS', 128, 66, 224);
      const snkTex = new THREE.CanvasTexture(snkTopCanv);
      snkTex.colorSpace = THREE.SRGBColorSpace;
      const matSnacksSign = new THREE.MeshBasicMaterial({ map: snkTex });

      // Carrito de servicio (chasis blanco + caja refrigeradora detallada de REFRESCOS + techo SNACKS)
      const baseB = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.80), matWhiteB);
      baseB.position.set(0, 0.14, 0);
      baseB.castShadow = true;
      bevGroup.add(baseB);

      // Caja refrigeradora / hielera con letrero detallado "REFRESCOS" en ambos costados y atrás
      const cooler = new THREE.Mesh(
        new THREE.BoxGeometry(0.44, 0.30, 0.42),
        [matRefrescos, matRefrescos, matIceB, matRedB, matRefrescos, matRefrescos]
      );
      cooler.position.set(0, 0.34, -0.17);
      cooler.castShadow = true;
      bevGroup.add(cooler);

      // Botellas, latas de refresco de colores y bolsitas de snacks exhibidas encima de la hielera
      const drinkCols = [0xdc2626, 0x22c55e, 0xf97316, 0x2563eb, 0xfacc15, 0xef4444];
      for (let di = 0; di < drinkCols.length; di++) {
        const rowZ = di < 3 ? -0.06 : -0.22;
        const colX = -0.12 + (di % 3) * 0.12;
        const bottle = new THREE.Mesh(
          new THREE.CylinderGeometry(0.022, 0.025, 0.105, 8),
          new THREE.MeshStandardMaterial({ color: drinkCols[di], roughness: 0.25, metalness: 0.35 })
        );
        bottle.position.set(colX, 0.54, rowZ);
        bevGroup.add(bottle);
        // Tapita plateada / blanca de refresco
        const capB = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.018, 7), matWhiteB);
        capB.position.set(colX, 0.60, rowZ);
        bevGroup.add(capB);
      }
      // Bolsitas de botanas/snacks junto a los refrescos
      const snackCols = [0xfacc15, 0x3b82f6, 0xf97316];
      snackCols.forEach((sc, si) => {
        const bagS = new THREE.Mesh(
          new THREE.BoxGeometry(0.075, 0.09, 0.03),
          new THREE.MeshStandardMaterial({ color: sc, roughness: 0.55 })
        );
        bagS.position.set(-0.11 + si * 0.11, 0.535, -0.32);
        bagS.rotation.x = -0.22;
        bevGroup.add(bagS);
      });

      // 4 rueditas negras
      const wgB = new THREE.CylinderGeometry(0.08, 0.08, 0.055, 10);
      wgB.rotateZ(Math.PI / 2);
      for (const [wx, wz] of [[-0.24, 0.24], [0.24, 0.24], [-0.24, -0.24], [0.24, -0.24]]) {
        const wh = new THREE.Mesh(wgB, matDarkB);
        wh.position.set(wx, 0.08, wz);
        bevGroup.add(wh);
      }

      // 4 postes + toldo con "SNACKS" arriba y letrero doble cara "SNACKS" sobre el techo
      for (const [px, pz] of [[-0.20, 0.24], [0.20, 0.24], [-0.20, -0.34], [0.20, -0.34]]) {
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.48, 5), matDarkB);
        p.position.set(px, 0.45, pz);
        bevGroup.add(p);
      }
      const roofB = new THREE.Mesh(
        new THREE.BoxGeometry(0.50, 0.045, 0.68),
        [matGreenB, matGreenB, matSnacksSign, matGreenB, matGreenB, matGreenB]
      );
      roofB.position.set(0, 0.70, -0.04);
      roofB.castShadow = true;
      bevGroup.add(roofB);

      // Copete luminoso en el techo que dice claramente "SNACKS" legible desde todos los ángulos!
      const roofTopper = new THREE.Mesh(
        new THREE.BoxGeometry(0.52, 0.20, 0.06),
        [matGreenB, matGreenB, matGreenB, matGreenB, matSnacksSign, matSnacksSign]
      );
      roofTopper.position.set(0, 0.82, -0.04);
      roofTopper.castShadow = true;
      bevGroup.add(roofTopper);

      // Persona de servicio a un lado del carrito: con BIGOTE bien marcado y GORRA VERDE!
      const attendant = new THREE.Group();
      const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.026, 0.20, 7), matKhaki);
      legL.position.set(-0.04, 0.10, 0);
      const legR = legL.clone(); legR.position.x = 0.04;
      const torsoA = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.064, 0.20, 9), matWhiteB);
      torsoA.position.y = 0.29;
      torsoA.castShadow = true;
      const headA = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 8), matSkinB);
      headA.position.y = 0.45;
      headA.castShadow = true;

      // Bigote oscuro bien visible
      const mustA = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.022, 0.03), matMustacheB);
      mustA.position.set(0, 0.432, 0.062);

      // Gorra VERDE con visera verde
      const capDomG = new THREE.Mesh(new THREE.SphereGeometry(0.072, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), matGreenB);
      capDomG.position.y = 0.468;
      const capVisG = new THREE.Mesh(new THREE.BoxGeometry(0.098, 0.015, 0.075), matGreenB);
      capVisG.position.set(0, 0.48, 0.068);

      attendant.add(legL, legR, torsoA, headA, mustA, capDomG, capVisG);
      attendant.position.set(0.45, 0, -0.05);
      bevGroup.add(attendant);

      // Posición segura junto al green o salida sin estorbar el juego ni meterse al agua
      let bx = cupPos.x + TILE_SIZE * 2.15;
      let bz = cupPos.z - 0.35;
      if (meta.num === 9 && !isBosque) {
        bx = cupPos.x + TILE_SIZE * 1.45;
        bz = cupPos.z - TILE_SIZE * 1.65;
      } else if (isBosque) {
        // En El Bosque ubicarlo del lado izquierdo o derecho seguro junto al green
        bx = cupPos.x - TILE_SIZE * 2.05;
        bz = cupPos.z + TILE_SIZE * 0.55;
      }
      const by = getContinuousHeight(bx, bz);
      bevGroup.scale.setScalar(1.16);
      bevGroup.position.set(bx, Math.max(0.02, by), bz);
      bevGroup.rotation.y = isBosque ? 0.38 : -0.35;
      courseGroup.add(bevGroup);
    }

    // ==================== 👏 GALERÍA DE ESPECTADORES ESPERANDO EL TIRO PARA APLAUDIR (SOLO EL MOLINO) ====================
    if (!isBosque && [1, 9, 18].includes(meta.num)) {
      const matWhiteCap = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45 });
      const matPantsSpec = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85 });
      const matKhakiSpec = new THREE.MeshStandardMaterial({ color: 0xb08968, roughness: 0.85 });
      const matGlasses = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3, metalness: 0.4 });
      const matLens = new THREE.MeshStandardMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.55, roughness: 0.15 });

      const makeClapSprite = () => {
        const cc = document.createElement('canvas');
        cc.width = 64;
        cc.height = 64;
        const cctx = cc.getContext('2d');
        cctx.font = '46px Arial, sans-serif';
        cctx.textAlign = 'center';
        cctx.textBaseline = 'middle';
        cctx.fillText('👏', 32, 34);
        const cTex = new THREE.CanvasTexture(cc);
        cTex.colorSpace = THREE.SRGBColorSpace;
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: cTex, transparent: true, opacity: 0 }));
        sp.scale.set(0.32, 0.32, 1);
        return sp;
      };

      const specProfiles = [
        // 1. Pelirroja con gorra blanca
        {
          skin: 0xfde2c8, hair: 0xd9480f, shirt: 0x16a34a, pants: matKhakiSpec,
          whiteCap: true, redheadLong: true, glasses: false, scale: 1.0
        },
        // 2. Morenita con gorra blanca
        {
          skin: 0x8d5524, hair: 0x1c1917, shirt: 0xf59e0b, pants: matPantsSpec,
          whiteCap: true, redheadLong: false, glasses: false, scale: 1.0
        },
        // 3. Viejita con lentes y gorra blanca
        {
          skin: 0xf1c8a8, hair: 0xe2e8f0, shirt: 0x6366f1, pants: matKhakiSpec,
          whiteCap: true, redheadLong: false, elderlyHair: true, glasses: true, scale: 0.96
        },
        // 4. Muñequito chiquito 1
        {
          skin: 0xf1c27d, hair: 0x451a03, shirt: 0xef4444, pants: matPantsSpec,
          whiteCap: false, redheadLong: false, glasses: false, scale: 0.78
        },
        // 5. Muñequito chiquito 2
        {
          skin: 0xd9a066, hair: 0x1e293b, shirt: 0x0ea5e9, pants: matKhakiSpec,
          whiteCap: false, redheadLong: false, glasses: false, scale: 0.75
        }
      ];

      if (meta.num === 18) {
        // Hoyo 18: 20 personas juntas en primera fila + 40 más atrás (= 60 personas) pegadas entre la trampa de arena y los árboles atrás del green!
        const sharedLegGeo = new THREE.CylinderGeometry(0.026, 0.022, 0.21, 6);
        const sharedTorsoGeo = new THREE.CylinderGeometry(0.07, 0.06, 0.21, 7);
        const sharedHeadGeo = new THREE.SphereGeometry(0.065, 8, 7);
        const sharedArmGeo = new THREE.CylinderGeometry(0.017, 0.015, 0.15, 5);
        const sharedHandGeo = new THREE.SphereGeometry(0.02, 5, 5);
        const sharedCapGeo = new THREE.SphereGeometry(0.07, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.54);
        const sharedVisorGeo = new THREE.BoxGeometry(0.095, 0.015, 0.072);

        const skinPalette = [0xfde2c8, 0xf1c27d, 0xd9a066, 0x8d5524, 0xf1c8a8].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.75 }));
        const hairPalette = [0x1c1917, 0x451a03, 0xd9480f, 0xe2e8f0, 0x78350f].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85 }));
        const shirtPalette = [0x16a34a, 0xf59e0b, 0x6366f1, 0xef4444, 0x0ea5e9, 0xec4899, 0x14b8a6, 0xf97316, 0x8b5cf6, 0xfacc15, 0xffffff, 0x1e293b].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.65 }));
        const capPalette = [matWhiteCap, new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.5 }), new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.5 }), new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.5 })];

        // 3 filas compactas de 20 personas cada una (20 adelante + 40 atrás = 60 personas pegadas entre trampa y árboles)
        const crowdRows = [
          { count: 20, zOff: -2.28, spanX: 7.4 },
          { count: 20, zOff: -2.74, spanX: 7.8 },
          { count: 20, zOff: -3.20, spanX: 8.2 }
        ];
        let personIdx = 0;
        crowdRows.forEach((rowCfg, ri) => {
          for (let i = 0; i < rowCfg.count; i++) {
            const t = i / (rowCfg.count - 1);
            const sx = cupPos.x + (t - 0.5) * rowCfg.spanX + ((ri % 2) * 0.14 - 0.07);
            const sz = cupPos.z + rowCfg.zOff + Math.sin(t * Math.PI) * -0.28;
            const sy = Math.max(0.02, getContinuousHeight(sx, sz));

            const sg = new THREE.Group();
            const isRedhead = personIdx === 8;
            const isMorena = personIdx === 9;
            const isElderly = personIdx === 10;
            const isMini = personIdx === 11 || personIdx === 12;

            const skinM = isRedhead ? skinPalette[0] : isMorena ? skinPalette[3] : isElderly ? skinPalette[4] : skinPalette[personIdx % skinPalette.length];
            const hairM = isRedhead ? hairPalette[2] : isElderly ? hairPalette[3] : hairPalette[personIdx % hairPalette.length];
            const shirtM = shirtPalette[personIdx % shirtPalette.length];
            const pantsM = personIdx % 2 === 0 ? matKhakiSpec : matPantsSpec;

            const legL = new THREE.Mesh(sharedLegGeo, pantsM);
            legL.position.set(-0.038, 0.105, 0);
            const legR = new THREE.Mesh(sharedLegGeo, pantsM);
            legR.position.set(0.038, 0.105, 0);
            const torso = new THREE.Mesh(sharedTorsoGeo, shirtM);
            torso.position.y = 0.30;
            const head = new THREE.Mesh(sharedHeadGeo, skinM);
            head.position.y = 0.465;
            sg.add(legL, legR, torso, head);

            if (isRedhead || isMorena || isElderly || personIdx % 3 === 0) {
              const capM = (isRedhead || isMorena || isElderly) ? matWhiteCap : capPalette[personIdx % capPalette.length];
              const capD = new THREE.Mesh(sharedCapGeo, capM);
              capD.position.y = 0.482;
              const capV = new THREE.Mesh(sharedVisorGeo, capM);
              capV.position.set(0, 0.492, 0.065);
              sg.add(capD, capV);
            } else {
              const hCap = new THREE.Mesh(sharedCapGeo, hairM);
              hCap.position.y = 0.472;
              sg.add(hCap);
            }

            if (isElderly) {
              const rimGeo = new THREE.TorusGeometry(0.021, 0.005, 5, 10);
              const rL = new THREE.Mesh(rimGeo, matGlasses); rL.position.set(-0.025, 0.466, 0.065);
              const rR = new THREE.Mesh(rimGeo, matGlasses); rR.position.set(0.025, 0.466, 0.065);
              sg.add(rL, rR);
            }

            const armLPivot = new THREE.Group();
            armLPivot.position.set(-0.082, 0.36, 0.01);
            const aLM = new THREE.Mesh(sharedArmGeo, shirtM); aLM.position.y = -0.065;
            const hL = new THREE.Mesh(sharedHandGeo, skinM); hL.position.y = -0.14;
            armLPivot.add(aLM, hL);

            const armRPivot = new THREE.Group();
            armRPivot.position.set(0.082, 0.36, 0.01);
            const aRM = new THREE.Mesh(sharedArmGeo, shirtM); aRM.position.y = -0.065;
            const hR = new THREE.Mesh(sharedHandGeo, skinM); hR.position.y = -0.14;
            armRPivot.add(aRM, hR);
            sg.add(armLPivot, armRPivot);

            // Sprite 👏 en 1 de cada 5 espectadores para mantener 60 FPS fluidos en celular
            let clapSprite = null;
            if (personIdx % 5 === 0) {
              clapSprite = makeClapSprite();
              clapSprite.position.set(0, 0.80, 0);
              sg.add(clapSprite);
            }

            const sc = isMini ? 0.78 : (0.92 + (personIdx % 4) * 0.04);
            sg.scale.setScalar(sc);
            sg.position.set(sx, sy, sz);
            sg.rotation.y = Math.atan2(cupPos.x - sx, cupPos.z - sz);
            courseGroup.add(sg);

            courseSpectators.push({
              group: sg,
              armL: armLPivot,
              armR: armRPivot,
              clapSprite,
              baseY: sy,
              phase: personIdx * 0.65
            });
            personIdx++;
          }
        });

        // ==================== 🎾 HOYO 18 LADO DERECHO: ACANTILADO + 2 CANCHAS DE PÁDEL (CERCA DEL TEE) + 10 CANCHAS DE TENIS ====================
        const clubGroup = new THREE.Group();
        const rightEdgeX = (gridCols * TILE_SIZE) * 0.50;
        const matCliffSide = new THREE.MeshStandardMaterial({ color: 0x78716c, roughness: 0.92 });
        const matCliffDark = new THREE.MeshStandardMaterial({ color: 0x57534e, roughness: 0.95 });
        const matTerrace = new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.85 });
        const matNet = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6, side: THREE.DoubleSide });
        const matFence = new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.8, transparent: true, opacity: 0.65 });
        const matPadelGlass = new THREE.MeshStandardMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.42, roughness: 0.15, metalness: 0.2 });

        // Acantilado rocoso del lado derecho PEGADO al borde del fairway del hoyo 18
        const fairwayRightX = 1.95;
        for (let ci = 0; ci < 9; ci++) {
          const cz = teePos.z - 0.5 - ci * 1.65;
          const rockH = 1.45 + (ci % 3) * 0.42;
          const rock = new THREE.Mesh(
            new THREE.DodecahedronGeometry(0.75 + (ci % 2) * 0.18, 0),
            ci % 2 === 0 ? matCliffSide : matCliffDark
          );
          rock.scale.set(0.85, rockH * 0.52, 1.05);
          rock.position.set(fairwayRightX + 0.72, 0.22, cz);
          clubGroup.add(rock);
        }

        // Plataforma deportiva MUCHO MÁS PEGADA al campo del lado derecho (justo pasando el acantilado)
        const clubBaseX = fairwayRightX + 4.35;
        const clubSpanZ = (teePos.z - cupPos.z) + 2.6;
        const clubMidZ = (teePos.z + cupPos.z) * 0.5;
        const terrace = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.45, clubSpanZ), matTerrace);
        terrace.position.set(clubBaseX, -0.22, clubMidZ);
        clubGroup.add(terrace);

        // Textura compartida de cancha de TENIS (azul/verde estilo club con líneas blancas nítidas)
        const tCanvas = document.createElement('canvas');
        tCanvas.width = 256;
        tCanvas.height = 128;
        const tctx = tCanvas.getContext('2d');
        tctx.fillStyle = '#15803d';
        tctx.fillRect(0, 0, 256, 128);
        tctx.fillStyle = '#2563eb';
        tctx.fillRect(18, 12, 220, 104);
        tctx.strokeStyle = '#ffffff';
        tctx.lineWidth = 3;
        tctx.strokeRect(18, 12, 220, 104);
        tctx.strokeRect(18, 24, 220, 80); // líneas de singles
        tctx.beginPath();
        tctx.moveTo(128, 12); tctx.lineTo(128, 116); // línea central/red
        tctx.moveTo(70, 24); tctx.lineTo(70, 104);   // cuadros de saque
        tctx.moveTo(186, 24); tctx.lineTo(186, 104);
        tctx.moveTo(70, 64); tctx.lineTo(186, 64);
        tctx.stroke();
        const tennisTex = new THREE.CanvasTexture(tCanvas);
        tennisTex.colorSpace = THREE.SRGBColorSpace;
        const matTennisCourt = new THREE.MeshStandardMaterial({ map: tennisTex, roughness: 0.78 });

        // Textura compartida de cancha de PÁDEL (azul vibrante con líneas blancas)
        const pCanvas = document.createElement('canvas');
        pCanvas.width = 256;
        pCanvas.height = 128;
        const pctx = pCanvas.getContext('2d');
        pctx.fillStyle = '#1d4ed8';
        pctx.fillRect(0, 0, 256, 128);
        pctx.strokeStyle = '#ffffff';
        pctx.lineWidth = 4;
        pctx.strokeRect(10, 10, 236, 108);
        pctx.beginPath();
        pctx.moveTo(128, 10); pctx.lineTo(128, 118);
        pctx.moveTo(56, 10); pctx.lineTo(56, 118);
        pctx.moveTo(200, 10); pctx.lineTo(200, 118);
        pctx.moveTo(56, 64); pctx.lineTo(200, 64);
        pctx.stroke();
        const padelTex = new THREE.CanvasTexture(pCanvas);
        padelTex.colorSpace = THREE.SRGBColorSpace;
        const matPadelCourt = new THREE.MeshStandardMaterial({ map: padelTex, roughness: 0.72 });

        // 2 CANCHAS DE PÁDEL más cerca del hoyo de salida (teePos.z)
        const padelGeo = new THREE.BoxGeometry(2.35, 0.05, 1.35);
        for (let pi = 0; pi < 2; pi++) {
          const px = clubBaseX - 1.55 + pi * 3.1;
          const pz = teePos.z - 0.55;
          const pg = new THREE.Group();
          const floorP = new THREE.Mesh(padelGeo, matPadelCourt);
          pg.add(floorP);
          // Paredes de cristal panorámico alrededor de la cancha de pádel
          const wallBackL = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.42, 1.36), matPadelGlass);
          wallBackL.position.set(-1.18, 0.22, 0);
          const wallBackR = wallBackL.clone(); wallBackR.position.x = 1.18;
          const wallSideF = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.34, 0.04), matPadelGlass);
          wallSideF.position.set(0, 0.18, 0.68);
          const wallSideB = wallSideF.clone(); wallSideB.position.z = -0.68;
          // Red central de pádel
          const netP = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.16, 1.28), matNet);
          netP.position.set(0, 0.10, 0);
          pg.add(wallBackL, wallBackR, wallSideF, wallSideB, netP);
          pg.position.set(px, 0.03, pz);
          clubGroup.add(pg);
        }

        // 10 CANCHAS DE TENIS (2 columnas x 5 filas) a lo largo del lado derecho del Hoyo 18
        const tennisGeo = new THREE.BoxGeometry(2.65, 0.05, 1.48);
        const tennisNetGeo = new THREE.BoxGeometry(0.03, 0.14, 1.32);
        const tennisStartZ = teePos.z - 2.65;
        const tennisStepZ = Math.max(1.85, (teePos.z - cupPos.z - 2.2) / 5);
        for (let rowT = 0; rowT < 5; rowT++) {
          for (let colT = 0; colT < 2; colT++) {
            const tx = clubBaseX - 1.55 + colT * 3.1;
            const tz = tennisStartZ - rowT * tennisStepZ;
            const tg = new THREE.Group();
            const floorT = new THREE.Mesh(tennisGeo, matTennisCourt);
            const netT = new THREE.Mesh(tennisNetGeo, matNet);
            netT.position.set(0, 0.09, 0);
            const fenceTop = new THREE.Mesh(new THREE.BoxGeometry(2.70, 0.18, 0.03), matFence);
            fenceTop.position.set(0, 0.10, -0.76);
            tg.add(floorT, netT, fenceTop);
            tg.position.set(tx, 0.03, tz);
            clubGroup.add(tg);
          }
        }

        courseGroup.add(clubGroup);

        // ==================== 🏜️ HOYO 18 LADO IZQUIERDO: PARED ROCOSA ESPECTACULAR TIPO CAÑÓN CON ÁRBOLES (REBOTA A LA DERECHA) ====================
        const canyonGroup = new THREE.Group();
        const wallX = -3.85;
        const wallMinZ = cupPos.z + 1.2;
        const wallMaxZ = teePos.z - 0.6;
        const matWallRock1 = new THREE.MeshStandardMaterial({ color: 0x7c6a58, roughness: 0.92, flatShading: true });
        const matWallRock2 = new THREE.MeshStandardMaterial({ color: 0x5c4f43, roughness: 0.95, flatShading: true });
        const matWallRock3 = new THREE.MeshStandardMaterial({ color: 0x947e67, roughness: 0.88, flatShading: true });
        const matCanyonTrunk = new THREE.MeshStandardMaterial({ color: 0x4b2e19, roughness: 0.92 });
        const matCanyonLeaf = new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.82, flatShading: true });
        const matCanyonLeaf2 = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.80, flatShading: true });

        const slabCount = 13;
        for (let si = 0; si < slabCount; si++) {
          const frac = si / (slabCount - 1);
          const sz = wallMaxZ - frac * (wallMaxZ - wallMinZ);
          const hWall = 3.6 + Math.sin(si * 1.4) * 1.1 + (si % 3) * 0.45;
          const rMat = si % 3 === 0 ? matWallRock1 : si % 3 === 1 ? matWallRock2 : matWallRock3;

          // Gran columna / pared vertical de piedra
          const slab = new THREE.Mesh(new THREE.DodecahedronGeometry(1.05, 0), rMat);
          slab.scale.set(0.95, hWall * 0.55, 1.15);
          slab.position.set(wallX - 0.65, hWall * 0.42, sz);
          slab.rotation.set(0.08 * (si % 2 ? 1 : -1), si * 0.5, 0.05);
          slab.castShadow = true;
          slab.receiveShadow = true;
          canyonGroup.add(slab);

          // Repisa rocosa escalonada al frente de la pared para efecto cañón dramático
          const ledge = new THREE.Mesh(new THREE.DodecahedronGeometry(0.68, 0), matWallRock3);
          ledge.scale.set(0.85, hWall * 0.30, 0.95);
          ledge.position.set(wallX - 0.12, hWall * 0.22, sz + 0.22);
          canyonGroup.add(ledge);

          // Árboles frondosos brotando sobre las repisas y la cima de la pared del cañón
          if (si % 2 === 0) {
            const ct = new THREE.Group();
            const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.65, 6), matCanyonTrunk);
            tr.position.y = 0.32;
            const c1 = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.85, 7), matCanyonLeaf);
            c1.position.y = 0.85;
            const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.72, 7), matCanyonLeaf2);
            c2.position.y = 1.28;
            ct.add(tr, c1, c2);
            ct.position.set(wallX - 0.58 + (si % 4 === 0 ? 0.25 : -0.15), hWall * 0.88, sz);
            canyonGroup.add(ct);
          }
        }
        courseGroup.add(canyonGroup);

        // Colisionador físico de la pared del cañón (rebota la bola hacia el lado derecho +X)
        leftCanyonWall = {
          x: wallX + 0.32,
          minZ: wallMinZ - 0.8,
          maxZ: wallMaxZ + 0.8,
          maxY: 5.8
        };
      } else {
        // Posiciones seguras: muy juntitas casi hombro con hombro en Hoyos 1 y 9
        let anchorX = teePos.x;
        let anchorZ = teePos.z;
        let offsets = [
          [-0.56, 1.06],
          [-0.28, 1.15],
          [0.0, 1.18],
          [0.28, 1.15],
          [0.56, 1.06]
        ];
        if (meta.num === 9) {
          offsets = [
            [-0.56, 1.18],
            [-0.28, 1.26],
            [0.0, 1.28],
            [0.28, 1.26],
            [0.56, 1.18]
          ];
        }

        specProfiles.forEach((prof, si) => {
          const sg = new THREE.Group();
          const skinM = new THREE.MeshStandardMaterial({ color: prof.skin, roughness: 0.75 });
          const hairM = new THREE.MeshStandardMaterial({ color: prof.hair, roughness: 0.85 });
          const shirtM = new THREE.MeshStandardMaterial({ color: prof.shirt, roughness: 0.65 });

          // Piernas
          const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.024, 0.21, 7), prof.pants);
          legL.position.set(-0.04, 0.105, 0);
          const legR = legL.clone();
          legR.position.x = 0.04;
          sg.add(legL, legR);

          // Torso
          const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.062, 0.21, 9), shirtM);
          torso.position.y = 0.30;
          torso.castShadow = true;
          sg.add(torso);

          // Cabeza
          const head = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 8), skinM);
          head.position.y = 0.465;
          head.castShadow = true;
          sg.add(head);

          // Cabello característico (pelirroja con melena roja visible, canas en viejita, o pelito en muñequitos)
          if (prof.redheadLong) {
            const hairBack = new THREE.Mesh(new THREE.SphereGeometry(0.072, 9, 8), hairM);
            hairBack.scale.set(1.06, 1.12, 0.92);
            hairBack.position.set(0, 0.455, -0.028);
            const hairL = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.095, 0.055), hairM);
            hairL.position.set(-0.065, 0.435, -0.005);
            const hairR = hairL.clone();
            hairR.position.x = 0.065;
            sg.add(hairBack, hairL, hairR);
          } else if (prof.elderlyHair) {
            // Canitas blancas/grises a los lados y atrás (moño de viejita)
            const bun = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 7), hairM);
            bun.position.set(0, 0.455, -0.072);
            const sideL = new THREE.Mesh(new THREE.SphereGeometry(0.036, 7, 6), hairM);
            sideL.position.set(-0.058, 0.458, -0.01);
            const sideR = sideL.clone();
            sideR.position.x = 0.058;
            sg.add(bun, sideL, sideR);
          } else {
            const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.070, 9, 7, 0, Math.PI * 2, 0, Math.PI * 0.58), hairM);
            hairCap.position.y = 0.472;
            sg.add(hairCap);
          }

          // Gorra BLANCA con visera blanca para las 3 personas indicadas
          if (prof.whiteCap) {
            const capDom = new THREE.Mesh(new THREE.SphereGeometry(0.074, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.54), matWhiteCap);
            capDom.position.y = 0.482;
            const capVis = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.016, 0.078), matWhiteCap);
            capVis.position.set(0, 0.492, 0.068);
            sg.add(capDom, capVis);
          }

          // Lentes bien visibles para la persona viejita
          if (prof.glasses) {
            const rimGeo = new THREE.TorusGeometry(0.022, 0.0055, 6, 12);
            const rimL = new THREE.Mesh(rimGeo, matGlasses);
            rimL.position.set(-0.026, 0.466, 0.067);
            const rimR = rimL.clone();
            rimR.position.x = 0.026;
            const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.006, 0.006), matGlasses);
            bridge.position.set(0, 0.468, 0.067);
            const lensGeo = new THREE.CircleGeometry(0.019, 10);
            const lensL = new THREE.Mesh(lensGeo, matLens);
            lensL.position.set(-0.026, 0.466, 0.066);
            const lensR = lensL.clone();
            lensR.position.x = 0.026;
            sg.add(rimL, rimR, bridge, lensL, lensR);
          }

          // Brazos articulados para aplaudir al momento del tiro
          const armGeoS = new THREE.CylinderGeometry(0.018, 0.016, 0.16, 7);
          const armLPivot = new THREE.Group();
          armLPivot.position.set(-0.085, 0.36, 0.01);
          const armLMesh = new THREE.Mesh(armGeoS, shirtM);
          armLMesh.position.set(0, -0.065, 0);
          const handL = new THREE.Mesh(new THREE.SphereGeometry(0.022, 7, 6), skinM);
          handL.position.set(0, -0.145, 0);
          armLPivot.add(armLMesh, handL);

          const armRPivot = new THREE.Group();
          armRPivot.position.set(0.085, 0.36, 0.01);
          const armRMesh = new THREE.Mesh(armGeoS, shirtM);
          armRMesh.position.set(0, -0.065, 0);
          const handR = new THREE.Mesh(new THREE.SphereGeometry(0.022, 7, 6), skinM);
          handR.position.set(0, -0.145, 0);
          armRPivot.add(armRMesh, handR);

          sg.add(armLPivot, armRPivot);

          // Sprite sutil de aplausos 👏 que aparece mientras aplauden
          const clapSprite = makeClapSprite();
          clapSprite.position.set(0, 0.78, 0);
          sg.add(clapSprite);

          sg.scale.setScalar(prof.scale);

          const [ox, oz] = offsets[si];
          const sx = anchorX + ox;
          const sz = anchorZ + oz;
          const sy = Math.max(0.02, getContinuousHeight(sx, sz));
          sg.position.set(sx, sy, sz);
          sg.rotation.y = Math.atan2(anchorX - sx, anchorZ - sz);
          courseGroup.add(sg);

          courseSpectators.push({
            group: sg,
            armL: armLPivot,
            armR: armRPivot,
            clapSprite,
            baseY: sy,
            phase: si * 0.9
          });
        });
      }
    }

    // ==================== 🦆🦜 EL BOSQUE: PATOS EN LOS LAGOS Y PERICOS VERDES VOLANDO ====================
    if (isBosque) {
      // 1) Patos nadando en TODOS los lagos ('W') de El Bosque!
      const lakeSpots = [];
      for (let r = 0; r < gridRows; r++) {
        for (let c = 0; c < gridCols; c++) {
          if (holeGrid[r][c] === 'W') lakeSpots.push(gridToWorld(r, c));
        }
      }
      if (lakeSpots.length > 0) {
        const duckCount = Math.min(5, Math.max(2, Math.floor(lakeSpots.length / 4)));
        const matDuckBody = new THREE.MeshStandardMaterial({ color: 0xa16207, roughness: 0.75 });
        const matDuckWhite = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 });
        const matDuckHead = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.45, metalness: 0.15 });
        const matDuckBill = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.5 });

        for (let di = 0; di < duckCount; di++) {
          const spot = lakeSpots[Math.floor((di / duckCount) * lakeSpots.length)];
          const dg = new THREE.Group();
          const bodyD = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 7), di % 2 === 0 ? matDuckBody : matDuckWhite);
          bodyD.scale.set(0.85, 0.72, 1.38);
          bodyD.position.y = 0.06;
          const headD = new THREE.Mesh(new THREE.SphereGeometry(0.062, 8, 7), di % 2 === 0 ? matDuckHead : matDuckWhite);
          headD.position.set(0, 0.15, 0.10);
          const billD = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.024, 0.085), matDuckBill);
          billD.position.set(0, 0.14, 0.175);
          const tailD = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.09, 5), di % 2 === 0 ? matDuckBody : matDuckWhite);
          tailD.rotation.x = -Math.PI / 3;
          tailD.position.set(0, 0.09, -0.14);
          dg.add(bodyD, headD, billD, tailD);
          dg.position.set(spot.x, 0.015, spot.z);
          courseGroup.add(dg);
          courseDucks.push({
            mesh: dg,
            cx: spot.x,
            cz: spot.z,
            radius: 0.28 + (di % 3) * 0.12,
            speed: 0.55 + (di % 3) * 0.18,
            phase: di * 1.7
          });
        }
      }

      // 2) Parvada de 3 PERICOS verdes/amarillos/rojos volando alegremente en El Bosque!
      if (meta.num % 2 === 0) {
        const matParrotGreen = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.6 });
        const matParrotWing = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.6, side: THREE.DoubleSide });
        const matParrotYellow = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.5 });
        const matParrotRed = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.55 });

        for (let pi = 0; pi < 3; pi++) {
          const pg = new THREE.Group();
          const bodyP = new THREE.Mesh(new THREE.SphereGeometry(0.095, 8, 7), matParrotGreen);
          bodyP.scale.set(1.5, 0.8, 0.85);
          const headP = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 7), matParrotYellow);
          headP.position.set(0.16, 0.03, 0);
          const beakP = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.07, 5), matParrotRed);
          beakP.rotation.z = -Math.PI / 2;
          beakP.position.set(0.23, 0.015, 0);
          const tailP = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.02, 0.07), matParrotRed);
          tailP.position.set(-0.22, 0, 0);

          const wLP = new THREE.Group();
          wLP.position.set(0, 0.02, -0.06);
          const wLM = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.02, 0.34), matParrotWing);
          wLM.position.set(0, 0, -0.17);
          wLP.add(wLM);

          const wRP = new THREE.Group();
          wRP.position.set(0, 0.02, 0.06);
          const wRM = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.02, 0.34), matParrotWing);
          wRM.position.set(0, 0, 0.17);
          wRP.add(wRM);

          pg.add(bodyP, headP, beakP, tailP, wLP, wRP);
          pg.scale.setScalar(1.05);
          courseGroup.add(pg);
          courseParrots.push({
            mesh: pg,
            wingL: wLP,
            wingR: wRP,
            offsetX: -pi * 0.95,
            offsetZ: (pi - 1) * 0.9,
            baseY: 2.35 + (pi % 2) * 0.35,
            phase: pi * 1.15
          });
        }
      }
      // 3) 3 a 6 CARRITOS DE GOLF llenos de gente (amarillo, blanco, rojo, negro, azul, naranja) yendo hacia otro hoyo
      //    por caminos pegados a la orilla del campo (en zona Out of Bounds, siguiendo el contorno exacto de cada hoyo!)
      const bosqueCartColors = [0xfacc15, 0xf8fafc, 0xdc2626, 0x111827, 0x2563eb, 0xf97316].sort(() => Math.random() - 0.5);
      const bCartCount = meta.num === 18 ? 8 : (3 + Math.floor(Math.random() * 4)); // En Hoyo 18 muchos carritos (8), resto 3 a 6
      const matSeatBC = new THREE.MeshStandardMaterial({ color: 0xd6bfa2, roughness: 0.85 });
      const matWheelBC = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
      const matGlassBC = new THREE.MeshStandardMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.5, roughness: 0.2 });
      const matSkinBC = new THREE.MeshStandardMaterial({ color: 0xf1c27d, roughness: 0.75 });
      const matRoofBC = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.55 });
      const matBagBC = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 });
      const matCartPathOB = new THREE.MeshStandardMaterial({ color: 0xb8b5a6, roughness: 0.92 });
      const matCartPathEdge = new THREE.MeshStandardMaterial({ color: 0x7c7869, roughness: 0.95 });
      const poloColorsBC = [0x16a34a, 0x3b82f6, 0xef4444, 0xf59e0b, 0x8b5cf6, 0xffffff, 0x0ea5e9];
      const wheelGeoBC = new THREE.CylinderGeometry(0.08, 0.08, 0.055, 8);
      wheelGeoBC.rotateZ(Math.PI / 2);

      // Calcular el borde exacto izquierdo y derecho del campo en cada fila para pegar los carritos al campo (en OB)
      const rawLeftEdge = [];
      const rawRightEdge = [];
      for (let r = 0; r < gridRows; r++) {
        let minC = gridCols - 1;
        let maxC = 0;
        let foundAny = false;
        for (let c = 0; c < gridCols; c++) {
          const chCell = holeGrid[r][c];
          if (chCell && chCell !== '.') {
            if (!foundAny) { minC = c; maxC = c; foundAny = true; }
            else {
              if (c < minC) minC = c;
              if (c > maxC) maxC = c;
            }
          }
        }
        if (!foundAny) { minC = 0; maxC = gridCols - 1; }
        const wL = gridToWorld(r, minC);
        const wR = gridToWorld(r, maxC);
        const hL = holeGrid[r][minC] === 'W' ? 0.02 : Math.max(0.02, getContinuousHeight(wL.x, wL.z));
        const hR = holeGrid[r][maxC] === 'W' ? 0.02 : Math.max(0.02, getContinuousHeight(wR.x, wR.z));
        rawLeftEdge.push({ x: wL.x - TILE_SIZE * 0.5 - 0.62, y: hL, z: wL.z, boundX: wL.x - TILE_SIZE * 0.5 - 0.52 });
        rawRightEdge.push({ x: wR.x + TILE_SIZE * 0.5 + 0.62, y: hR, z: wR.z, boundX: wR.x + TILE_SIZE * 0.5 + 0.52 });
      }

      // Suavizar ligeramente los caminos OB sin jamás meterse al campo jugable
      const buildSmoothOBPath = (rawPts, isRight) => {
        const pts = rawPts.map((p, idx) => {
          const pPrev = rawPts[Math.max(0, idx - 1)];
          const pNext = rawPts[Math.min(rawPts.length - 1, idx + 1)];
          let sx = (pPrev.x + p.x * 2 + pNext.x) * 0.25;
          sx = isRight ? Math.max(sx, p.boundX) : Math.min(sx, p.boundX);
          const sy = (pPrev.y + p.y * 2 + pNext.y) * 0.25;
          return { x: sx, y: sy, z: p.z };
        });
        // Dibujar camino angosto de concreto en zona OB pegado al campo para que los carritos rueden sobre suelo real
        for (let i = 0; i < pts.length - 1; i++) {
          const a = pts[i];
          const b = pts[i + 1];
          const dx = b.x - a.x;
          const dz = b.z - a.z;
          const segLen = Math.hypot(dx, dz);
          if (segLen < 0.01) continue;
          const slab = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.14, segLen + 0.18), matCartPathOB);
          slab.position.set((a.x + b.x) * 0.5, (a.y + b.y) * 0.5 - 0.07, (a.z + b.z) * 0.5);
          slab.rotation.y = Math.atan2(dx, dz);
          slab.receiveShadow = true;
          courseGroup.add(slab);

          const curb = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.08, segLen + 0.16), matCartPathEdge);
          curb.position.set((a.x + b.x) * 0.5, (a.y + b.y) * 0.5 - 0.11, (a.z + b.z) * 0.5);
          curb.rotation.y = Math.atan2(dx, dz);
          courseGroup.add(curb);
        }
        // Precalcular longitudes para recorrido suave
        const segLens = [];
        let totalLen = 0;
        for (let i = 0; i < pts.length - 1; i++) {
          const l = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].z - pts[i].z);
          segLens.push(l);
          totalLen += l;
        }
        return { pts, segLens, totalLen: Math.max(1, totalLen) };
      };

      const rightOBPath = buildSmoothOBPath(rawRightEdge, true);
      const leftOBPath = buildSmoothOBPath(rawLeftEdge, false);

      for (let bi = 0; bi < bCartCount; bi++) {
        const cHex = bosqueCartColors[bi % bosqueCartColors.length];
        const cg = new THREE.Group();
        const bodyM = new THREE.MeshStandardMaterial({ color: cHex, roughness: 0.35, metalness: 0.2 });

        const baseM = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.80), bodyM);
        baseM.position.set(0, 0.14, 0);
        baseM.castShadow = true;
        cg.add(baseM);

        // 2 filas de asientos (para 4 golfistas)
        const sFront = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.11, 0.20), matSeatBC);
        sFront.position.set(0, 0.24, 0.10);
        const sBack = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.11, 0.20), matSeatBC);
        sBack.position.set(0, 0.24, -0.18);
        cg.add(sFront, sBack);

        // 4 rueditas giratorias
        const bWheels = [];
        for (const [wx, wz] of [[-0.24, 0.25], [0.24, 0.25], [-0.24, -0.25], [0.24, -0.25]]) {
          const wh = new THREE.Mesh(wheelGeoBC, matWheelBC);
          wh.position.set(wx, 0.08, wz);
          cg.add(wh);
          bWheels.push(wh);
        }

        // Postes, parabrisas y toldo
        for (const [px, pz] of [[-0.20, 0.24], [0.20, 0.24], [-0.20, -0.26], [0.20, -0.26]]) {
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.42, 5), matWheelBC);
          post.position.set(px, 0.42, pz);
          cg.add(post);
        }
        const roofM = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.038, 0.62), matRoofBC);
        roofM.position.set(0, 0.63, -0.02);
        const shieldM = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.22, 0.016), matGlassBC);
        shieldM.position.set(0, 0.43, 0.24);
        shieldM.rotation.x = -0.14;
        // Bolsas de golf atrás
        const bag1 = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.045, 0.28, 6), matBagBC);
        bag1.position.set(-0.09, 0.30, -0.36);
        bag1.rotation.x = -0.2;
        const bag2 = bag1.clone();
        bag2.position.x = 0.09;
        cg.add(roofM, shieldM, bag1, bag2);

        // 4 personas sentadas llenando el carrito rumbo al siguiente hoyo
        const seatCoords = [[-0.10, 0.29, 0.10], [0.10, 0.29, 0.10], [-0.10, 0.29, -0.18], [0.10, 0.29, -0.18]];
        seatCoords.forEach(([rx, ry, rz], ri) => {
          const pMat = new THREE.MeshStandardMaterial({ color: poloColorsBC[(bi * 3 + ri) % poloColorsBC.length], roughness: 0.7 });
          const torsoP = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.052, 0.15, 7), pMat);
          torsoP.position.set(rx, ry + 0.07, rz);
          const headP = new THREE.Mesh(new THREE.SphereGeometry(0.048, 7, 6), matSkinBC);
          headP.position.set(rx, ry + 0.185, rz);
          const capP = new THREE.Mesh(new THREE.SphereGeometry(0.051, 7, 5, 0, Math.PI * 2, 0, Math.PI * 0.52), matRoofBC);
          capP.position.set(rx, ry + 0.198, rz);
          cg.add(torsoP, headP, capP);
        });

        // En Hoyo 18 de El Bosque: muchos carritos pasando por el lado izquierdo (6 por izq. y 2 por der.)
        const onRightLane = meta.num === 18 ? (bi >= 6) : (bi % 2 === 0);
        const basePath = onRightLane ? rightOBPath : leftOBPath;
        // En el camino derecho van de tee a green (pts invertidos: row alto -> row 0), en el izquierdo al revés
        const pathPts = onRightLane ? [...basePath.pts].reverse() : basePath.pts;
        const segLens = onRightLane ? [...basePath.segLens].reverse() : basePath.segLens;
        const startDist = ((bi + 0.35) / bCartCount) * basePath.totalLen;
        cg.position.set(pathPts[0].x, pathPts[0].y + 0.02, pathPts[0].z);
        courseGroup.add(cg);

        bosqueCarts.push({
          mesh: cg,
          wheels: bWheels,
          pts: pathPts,
          segLens,
          totalLen: basePath.totalLen,
          dist: startDist,
          speed: 0.022 + (bi % 3) * 0.0055,
          phase: bi * 1.3
        });
      }
    }

    // ==================== 🌉 EL BOSQUE HOYO 6: PUENTE DE PIEDRA MÁS ANGOSTO Y UN POCO LEVANTADO ENTRE AMBOS LAGOS ====================
    if (isBosque && meta.num === 6) {
      const bridgeGroup = new THREE.Group();
      const matStoneDeck = new THREE.MeshStandardMaterial({ color: 0x9ca3af, roughness: 0.92, flatShading: true });
      const matStoneWall = new THREE.MeshStandardMaterial({ color: 0x6b7280, roughness: 0.95, flatShading: true });
      const matStoneCap = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.85, flatShading: true });
      const matStoneArch = new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.96, flatShading: true });

      const bCenter = gridToWorld(10, 4); // Centro del paso entre lago izq. y lago der. en filas 9-11
      const bridgeLenZ = TILE_SIZE * 2.95;
      const bridgeW = TILE_SIZE * 1.48; // Más angosto, justo para carritos de golf
      const baseGroundY = getContinuousHeight(bCenter.x, bCenter.z);
      const deckY = baseGroundY + 0.34; // Un poco levantado sobre los lagos

      // Base arqueada de piedra debajo del puente levantado
      const underBase = new THREE.Mesh(new THREE.BoxGeometry(bridgeW - 0.06, 0.34, bridgeLenZ * 0.84), matStoneArch);
      underBase.position.set(bCenter.x, baseGroundY + 0.16, bCenter.z);
      underBase.castShadow = true;
      bridgeGroup.add(underBase);

      // Tablero empedrado levantado
      const deck = new THREE.Mesh(new THREE.BoxGeometry(bridgeW, 0.10, bridgeLenZ * 0.78), matStoneDeck);
      deck.position.set(bCenter.x, deckY, bCenter.z);
      deck.castShadow = true;
      deck.receiveShadow = true;
      bridgeGroup.add(deck);

      // Rampas de piedra de subida y bajada en ambos extremos del puente
      for (const zDir of [-1, 1]) {
        const ramp = new THREE.Mesh(new THREE.BoxGeometry(bridgeW, 0.10, 0.72), matStoneDeck);
        ramp.position.set(bCenter.x, baseGroundY + 0.18, bCenter.z + zDir * (bridgeLenZ * 0.39 + 0.28));
        ramp.rotation.x = zDir * 0.44;
        ramp.castShadow = true;
        ramp.receiveShadow = true;
        bridgeGroup.add(ramp);
      }

      // Lajas de piedra transversales sobre el puente
      for (let li = -3; li <= 3; li++) {
        const plank = new THREE.Mesh(new THREE.BoxGeometry(bridgeW - 0.14, 0.025, 0.22), matStoneCap);
        plank.position.set(bCenter.x, deckY + 0.055, bCenter.z + li * 0.32);
        plank.receiveShadow = true;
        bridgeGroup.add(plank);
      }

      // Pretiles bajos de piedra con pilares a ambos costados
      for (const side of [-1, 1]) {
        const wx = bCenter.x + side * (bridgeW * 0.5 - 0.10);
        const wall = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.32, bridgeLenZ * 0.80), matStoneWall);
        wall.position.set(wx, deckY + 0.18, bCenter.z);
        wall.castShadow = true;
        wall.receiveShadow = true;
        bridgeGroup.add(wall);

        const cap = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, bridgeLenZ * 0.82), matStoneCap);
        cap.position.set(wx, deckY + 0.35, bCenter.z);
        cap.castShadow = true;
        bridgeGroup.add(cap);

        for (const pzOff of [-bridgeLenZ * 0.38, 0, bridgeLenZ * 0.38]) {
          const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.46, 0.25), matStoneWall);
          pillar.position.set(wx, deckY + 0.23, bCenter.z + pzOff);
          pillar.castShadow = true;
          bridgeGroup.add(pillar);
          const pCap = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.07, 0.29), matStoneCap);
          pCap.position.set(wx, deckY + 0.47, bCenter.z + pzOff);
          bridgeGroup.add(pCap);
        }
      }
      courseGroup.add(bridgeGroup);
    }

    // ==================== 🌊🪨 EL BOSQUE HOYO 13: CASCADA DEL LADO IZQUIERDO CAYENDO EN PIEDRAS NEGRAS ====================
    if (isBosque && meta.num === 13) {
      const wfGroup = new THREE.Group();
      const matBlackCliff1 = new THREE.MeshStandardMaterial({ color: 0x141418, roughness: 0.90, metalness: 0.08, flatShading: true });
      const matBlackCliff2 = new THREE.MeshStandardMaterial({ color: 0x26262c, roughness: 0.86, metalness: 0.10, flatShading: true });
      const matFallWater = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.25,
        roughness: 0.15,
        transparent: true,
        opacity: 0.82
      });
      const matFallFoam = new THREE.MeshBasicMaterial({ color: 0xf0f9ff, transparent: true, opacity: 0.88 });

      const wfAnchor = gridToWorld(9, 0); // Orilla izquierda del lago en la zona del 2do tiro (filas 7-11)
      const cliffX = wfAnchor.x - 0.55;
      const cliffZ = wfAnchor.z;

      // Acantilado escalonado de piedras negras volcánicas de donde cae la cascada
      const cliffRocks = [
        { x: -0.65, y: 1.35, z: -1.1, sx: 1.4, sy: 1.8, sz: 1.5 },
        { x: -0.55, y: 1.65, z: 0.0,  sx: 1.6, sy: 2.2, sz: 1.8 },
        { x: -0.62, y: 1.30, z: 1.15, sx: 1.4, sy: 1.7, sz: 1.5 },
        { x: -0.10, y: 0.92, z: -0.55, sx: 1.1, sy: 1.1, sz: 1.1 },
        { x: -0.05, y: 0.88, z: 0.55,  sx: 1.1, sy: 1.05, sz: 1.15 }
      ];
      const cliffGeo = new THREE.DodecahedronGeometry(0.68, 0);
      cliffRocks.forEach((cr, idx) => {
        const rm = new THREE.Mesh(cliffGeo, idx % 2 === 0 ? matBlackCliff1 : matBlackCliff2);
        rm.scale.set(cr.sx, cr.sy, cr.sz);
        rm.position.set(cliffX + cr.x, cr.y, cliffZ + cr.z);
        rm.rotation.set(idx * 0.4, idx * 0.7, idx * 0.25);
        rm.castShadow = true;
        rm.receiveShadow = true;
        wfGroup.add(rm);
      });

      // Cama de piedras negras en la base del agua donde golpea la cascada
      const baseRockGeo = new THREE.DodecahedronGeometry(0.32, 0);
      for (let br = 0; br < 14; br++) {
        const rMesh = new THREE.Mesh(baseRockGeo, br % 2 === 0 ? matBlackCliff1 : matBlackCliff2);
        const bzOff = -1.65 + (br / 13) * 3.3;
        const bxOff = 0.55 + ((br * 7) % 5) * 0.22;
        rMesh.scale.set(1.1 + (br % 3) * 0.28, 0.55 + (br % 4) * 0.16, 1.0 + ((br * 3) % 3) * 0.26);
        rMesh.position.set(cliffX + bxOff, -0.08 + (br % 3) * 0.08, cliffZ + bzOff);
        rMesh.rotation.set(br * 0.5, br * 0.8, br * 0.3);
        rMesh.castShadow = true;
        rMesh.receiveShadow = true;
        wfGroup.add(rMesh);
      }

      // 3 cortinas de agua cayendo desde lo alto de las piedras negras hacia el lago
      const fallSpecs = [
        { zOff: -0.78, w: 0.78, h: 2.35, topX: 0.05 },
        { zOff: 0.0,   w: 1.05, h: 2.65, topX: 0.16 },
        { zOff: 0.82,  w: 0.74, h: 2.25, topX: 0.04 }
      ];
      fallSpecs.forEach((fs, fi) => {
        const stream = new THREE.Mesh(new THREE.BoxGeometry(0.16, fs.h, fs.w), matFallWater);
        stream.position.set(cliffX + fs.topX + 0.32, fs.h * 0.44 - 0.12, cliffZ + fs.zOff);
        stream.rotation.z = 0.24; // Inclinación natural de caída hacia el lago derecho
        wfGroup.add(stream);

        // Vetas blancas brillantes cayendo por la cortina de agua (animadas en el loop)
        for (let st = 0; st < 3; st++) {
          const streak = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.45, fs.w * 0.28), matFallFoam);
          const baseY = 0.15 + st * 0.72;
          streak.position.set(cliffX + fs.topX + 0.42, baseY, cliffZ + fs.zOff + (st - 1) * (fs.w * 0.26));
          streak.rotation.z = 0.24;
          wfGroup.add(streak);
          bosqueWaterfallFX.push({
            mesh: streak,
            type: 'streak',
            minY: -0.05,
            maxY: fs.h * 0.85,
            y: baseY,
            speed: 0.045 + (fi + st) * 0.008
          });
        }

        // Espuma blanca salpicando sobre las piedras negras al caer el agua
        for (let sp = 0; sp < 4; sp++) {
          const foam = new THREE.Mesh(new THREE.SphereGeometry(0.14 + (sp % 2) * 0.06, 7, 6), matFallFoam);
          const fx = cliffX + 0.65 + (sp % 3) * 0.20;
          const fz = cliffZ + fs.zOff + (sp - 1.5) * 0.24;
          foam.position.set(fx, -0.04, fz);
          foam.scale.set(1.2, 0.45, 1.2);
          wfGroup.add(foam);
          bosqueWaterfallFX.push({
            mesh: foam,
            type: 'foam',
            baseY: -0.04,
            phase: fi * 1.4 + sp * 0.9
          });
        }
      });

      courseGroup.add(wfGroup);
    }

    // ==================== 🏙️ PAISAJE A LO LEJOS: 5 TORRES DE DEPARTAMENTOS (1 CON TRIÁNGULO ARRIBA) DE REPENTE ====================
    if (meta.num % 3 === 1 || Math.random() < 0.45) {
      const skylineGroup = new THREE.Group();
      const skyZ = -(gridRows * TILE_SIZE) * 0.5 - 10.5;
      const skyXCenter = (meta.num % 2 === 0 ? 1.8 : -1.8);

      // Silueta suave de lomas/cerros lejanos donde descansan las 5 torres en el horizonte
      const matHillFar = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.95, transparent: true, opacity: 0.65, flatShading: true });
      for (let hi = 0; hi < 4; hi++) {
        const hill = new THREE.Mesh(new THREE.ConeGeometry(4.8 + (hi % 2) * 1.4, 2.8 + (hi % 3) * 0.6, 6), matHillFar);
        hill.scale.set(1.6, 0.7, 0.65);
        hill.position.set(skyXCenter - 6.5 + hi * 4.4, -0.35, skyZ - 1.4);
        skylineGroup.add(hill);
      }

      const makeSkylineTowerTex = (wallHex, winHex, floors) => {
        const tc = document.createElement('canvas');
        tc.width = 128;
        tc.height = 256;
        const tctx = tc.getContext('2d');
        tctx.fillStyle = wallHex;
        tctx.fillRect(0, 0, 128, 256);
        const rowH = 232 / floors;
        for (let f = 0; f < floors; f++) {
          const wy = 14 + f * rowH;
          for (let col = 0; col < 4; col++) {
            tctx.fillStyle = (f + col) % 5 === 0 ? '#fef08a' : winHex;
            tctx.fillRect(12 + col * 28, wy, 18, Math.max(5, rowH * 0.55));
          }
        }
        const tex = new THREE.CanvasTexture(tc);
        tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      };

      // 5 torres de departamentos a lo lejos (la torre #3 al centro lleva el TRIÁNGULO peculiar arriba!)
      const towerSpecs = [
        { dx: -5.4, dz: -0.8, w: 1.55, d: 1.35, h: 5.6, wall: '#e2e8f0', win: '#64748b', floors: 12, triangleTop: false },
        { dx: -2.9, dz: -0.3, w: 1.75, d: 1.45, h: 6.9, wall: '#d6d3d1', win: '#475569', floors: 15, triangleTop: false },
        { dx: 0.0,  dz:  0.0, w: 2.05, d: 1.55, h: 8.2, wall: '#f1f5f9', win: '#38bdf8', floors: 18, triangleTop: true  },
        { dx: 2.9,  dz: -0.4, w: 1.65, d: 1.40, h: 6.3, wall: '#cbd5e1', win: '#475569', floors: 14, triangleTop: false },
        { dx: 5.3,  dz: -0.9, w: 1.50, d: 1.30, h: 5.1, wall: '#e5e7eb', win: '#64748b', floors: 11, triangleTop: false }
      ];

      towerSpecs.forEach((ts) => {
        const tg = new THREE.Group();
        const tTex = makeSkylineTowerTex(ts.wall, ts.win, ts.floors);
        const sideMat = new THREE.MeshStandardMaterial({ map: tTex, roughness: 0.72, transparent: true, opacity: 0.88 });
        const topMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.8, transparent: true, opacity: 0.88 });

        const body = new THREE.Mesh(
          new THREE.BoxGeometry(ts.w, ts.h, ts.d),
          [sideMat, sideMat, topMat, topMat, sideMat, sideMat]
        );
        body.position.y = ts.h * 0.5;
        tg.add(body);

        if (ts.triangleTop) {
          // Corona arquitectónica en forma de TRIÁNGULO muy peculiar en la parte superior de la torre central!
          const triShape = new THREE.Shape();
          triShape.moveTo(-ts.w * 0.56, 0);
          triShape.lineTo(ts.w * 0.56, 0);
          triShape.lineTo(0, 2.35);
          triShape.closePath();
          const triGeo = new THREE.ExtrudeGeometry(triShape, { depth: ts.d * 0.92, bevelEnabled: false });
          triGeo.translate(0, 0, -ts.d * 0.46);
          const triMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.55, transparent: true, opacity: 0.92 });
          const triMesh = new THREE.Mesh(triGeo, triMat);
          triMesh.position.y = ts.h;
          tg.add(triMesh);

          // Marco de cristal triangular interno para que se distinga el triángulo clarísimo desde lejos
          const innerShape = new THREE.Shape();
          innerShape.moveTo(-ts.w * 0.36, 0.25);
          innerShape.lineTo(ts.w * 0.36, 0.25);
          innerShape.lineTo(0, 1.82);
          innerShape.closePath();
          const innerGeo = new THREE.ShapeGeometry(innerShape);
          const innerMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.78, side: THREE.DoubleSide });
          const innerF = new THREE.Mesh(innerGeo, innerMat);
          innerF.position.set(0, ts.h, ts.d * 0.47);
          const innerB = innerF.clone();
          innerB.position.z = -ts.d * 0.47;
          tg.add(innerF, innerB);
        }

        tg.position.set(skyXCenter + ts.dx, -0.6, skyZ + ts.dz);
        skylineGroup.add(tg);
      });

      courseGroup.add(skylineGroup);
    }

    scene.add(courseGroup);
  }

  // ==================== CARGAR HOYO ====================
  function generateWind(meta) {
    let angle = Math.random() * Math.PI * 2;
    let speedKmh = Math.round((meta.num >= 10 ? 5 : 3) + Math.random() * 9);
    if (meta.fixedWind) {
      angle = meta.fixedWind.angle;
      speedKmh = meta.fixedWind.speedKmh;
    } else if (typeof meta.headwindKmh === 'number') {
      // Viento en contra moderado (+Z hacia el tee, como en Hoyo 13)
      angle = Math.PI / 2 + (Math.random() - 0.5) * 0.18;
      speedKmh = meta.headwindKmh + Math.round(Math.random() * 2);
    }
    const force = speedKmh * 0.000075;
    wind = {
      angle,
      speedKmh,
      vx: Math.cos(angle) * force,
      vz: Math.sin(angle) * force
    };
    if (windKmhEl) windKmhEl.textContent = `${speedKmh} km/h`;
    if (windArrowEl) {
      const deg = (angle * 180) / Math.PI;
      windArrowEl.style.transform = `rotate(${deg}deg)`;
    }
  }

  function loadHole(idx) {
    currentHoleIdx = Math.max(0, Math.min(17, idx));
    const meta = getActiveHoles()[currentHoleIdx];
    build3DHole(currentHoleIdx);
    generateWind(meta);
    holeStrokes = 0;
    ballOnFire = false;
    currentHoleShotLog = [];
    currentShotSamples = null;
    shotSampleTick = 0;
    hideGhostMeshes();

    ball = {
      x: teePos.x,
      y: teePos.y,
      z: teePos.z,
      vx: 0, vy: 0, vz: 0,
      lastSafeX: teePos.x,
      lastSafeY: teePos.y,
      lastSafeZ: teePos.z,
      moving: false,
      inAir: false
    };

    setSelectedClub(meta.par === 3 ? 'iron' : 'driver');
    showClubSelector(true);
    updateBallVisuals();
    startShotCameraPan(true);
    updateCameraTransform();
    renderHoleUI();
    renderChallengeBanner();
    if (activeChallenge) {
      const hData = getActiveChallengeHoleData(meta.num);
      if (hData) {
        showCallout(`⚔️ Reto vs ${activeChallenge.name} · Hoyo ${meta.num} (Rival: ${hData.s})`, 1900);
        // Mostrar el golpe #1 del retador ANTES de que tú pegues tu primer golpe!
        setTimeout(() => {
          if (activeChallenge && holeStrokes === 0 && !ball.moving) {
            previewChallengerShotBeforeTurn(meta.num, 0);
          }
        }, 1250);
      }
    }
    if (fireDriveReady) {
      showCallout('🔥 ¡RACHA ACTIVA! +10% potencia en tu salida con Driver', 2100);
    }
  }

  function isOnGreen() {
    return worldToTile(ball.x, ball.z).type === 'P';
  }

  const CLUB_LABELS = {
    driver: '🪵 Driver ▾',
    iron: '🏌️ Fierro ▾',
    putter: '⛳ Putter ▾'
  };

  function showClubSelector(open) {
    if (!clubsBarEl || !clubTogglePill) return;
    if (open) {
      clubsBarEl.classList.remove('hidden');
      clubTogglePill.classList.add('hidden');
    } else {
      clubsBarEl.classList.add('hidden');
      clubTogglePill.textContent = CLUB_LABELS[selectedClub] || '🪵 Driver ▾';
      clubTogglePill.classList.remove('hidden');
    }
  }

  function hideAllClubUI() {
    if (clubsBarEl) clubsBarEl.classList.add('hidden');
    if (clubTogglePill) clubTogglePill.classList.add('hidden');
  }

  function isInBunker() {
    return worldToTile(ball.x, ball.z).type === 'S';
  }

  function syncBunkerClubLock() {
    const inSand = isInBunker();
    const onGreen = isOnGreen();
    if (onGreen) {
      selectedClub = 'putter';
    } else if (inSand && selectedClub !== 'iron') {
      selectedClub = 'iron';
    }
    clubBtns.forEach((b) => {
      const id = b.getAttribute('data-club');
      b.disabled = (inSand && id !== 'iron') || (onGreen && id !== 'putter');
      b.classList.toggle('active', id === selectedClub);
    });
    if (clubTogglePill) {
      if (onGreen) clubTogglePill.textContent = '⛳ En el Green · Putter';
      else if (inSand) clubTogglePill.textContent = '🏌️ Fierro (Arena)';
      else clubTogglePill.textContent = CLUB_LABELS[selectedClub] || '🪵 Driver ▾';
    }
  }

  function setSelectedClub(clubId) {
    if (isOnGreen()) clubId = 'putter';
    else if (isInBunker()) clubId = 'iron';
    selectedClub = clubId;
    syncBunkerClubLock();
  }

  clubBtns.forEach((b) => {
    b.addEventListener('click', () => {
      if (ball.moving || b.disabled) return;
      const clubId = b.getAttribute('data-club');
      if (isInBunker() && clubId !== 'iron') {
        window.GolfApp.showToast('En trampa de arena solo puedes usar Fierro');
        return;
      }
      setSelectedClub(clubId);
      // Al elegir el bastón, se ocultan las opciones para dejar la pantalla limpia al tirar
      showClubSelector(false);
      renderHoleUI();
    });
  });

  if (clubTogglePill) {
    clubTogglePill.addEventListener('click', () => {
      if (ball.moving) return;
      // En el green solo se utiliza Putter (no abre selector de otros palos)
      if (isOnGreen()) {
        window.GolfApp.showToast('En el green solo se usa Putter');
        return;
      }
      syncBunkerClubLock();
      showClubSelector(true);
    });
  }

  function isWithinPuttRange() {
    const tile = worldToTile(ball.x, ball.z);
    if (tile.type === 'P') return true;
    const distTiles = Math.hypot(ball.x - cupPos.x, ball.z - cupPos.z) / TILE_SIZE;
    return distTiles < 3.0;
  }

  function renderHoleUI() {
    const meta = getActiveHoles()[currentHoleIdx];
    const recs = loadRecords();
    const me = getOrCreateUserRecord(recs);
    const best = me.holes[meta.num];
    const stars = calcStarsForHole(best, meta.par);
    const curTile = worldToTile(ball.x, ball.z);
    let stateTag = '';
    if (curTile.type === 'S') stateTag = ' · 🏖️ Arena (Solo Fierro · -60%)';
    else if (fireDriveReady && holeStrokes === 0) stateTag = ' · 🔥 Driver +10% Fuego';
    else if (isWithinPuttRange()) stateTag = ' · 🏌️ Putt raso';

    holeTitleEl.textContent = `Hoyo ${meta.num} · ${getCourseLabel()}`;
    holeParEl.textContent = `Par ${meta.par} · ${meta.yards} yds · ${meta.zone}${stateTag}`;
    bestTextEl.textContent = `Mejor puntuación: ${typeof best === 'number' ? best : '—'}`;
    holeStarsEl.textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    strokesNumEl.textContent = String(holeStrokes);
    totalStarsEl.textContent = String(calcTotalStars(me));
    if (btnTop5) {
      // Tarjeta en vivo "🏆 TOP 10" arriba a la derecha al inicio de Café Golf (prioriza quienes terminan los 18 hoyos!)
      const showTop5Card = currentHoleIdx === 0 && holeStrokes === 0 && !ball.moving;
      btnTop5.classList.toggle('hidden', !showTop5Card);
      const headEl = btnTop5.querySelector('.cafe3d-top5-head');
      if (headEl) headEl.textContent = `🏆 TOP 10 · ${getCourseLabel().toUpperCase()}`;
      if (showTop5Card && top5RowsEl) {
        const sortedTop10 = Object.values(recs)
          .map((r) => {
            const st = calcBestTotalScore(r);
            const hasFull18 = typeof r.best18 === 'number' || st.played === 18;
            const score18 = typeof r.best18 === 'number' ? r.best18 : st.total;
            const diffVal = hasFull18 ? (score18 - 72) : (st.total - st.parSum);
            return { name: r.name || 'Jugador', played: hasFull18 ? 18 : st.played, total: score18, diff: diffVal, hasFull18 };
          })
          .filter((item) => item.played > 0)
          .sort((a, b) => {
            if (a.hasFull18 !== b.hasFull18) return a.hasFull18 ? -1 : 1;
            if (b.played !== a.played) return b.played - a.played;
            return a.total - b.total;
          })
          .slice(0, 10);
        const rowsHtml = [];
        for (let i = 0; i < 10; i++) {
          const item = sortedTop10[i];
          if (item) {
            const diffTxt = item.diff === 0 ? 'E' : item.diff > 0 ? `+${item.diff}` : String(item.diff);
            const tag18 = item.hasFull18 ? '' : ` · ${item.played}h`;
            rowsHtml.push(
              `<div class="cafe3d-top5-row"><span class="cafe3d-top5-rank">${i + 1}°</span><span class="cafe3d-top5-name">${window.GolfApp.escapeHtml(item.name)}</span><span class="cafe3d-top5-score">${item.total} (${diffTxt})${tag18}</span></div>`
            );
          } else {
            rowsHtml.push(
              `<div class="cafe3d-top5-row"><span class="cafe3d-top5-rank">${i + 1}°</span><span class="cafe3d-top5-name" style="opacity:0.55;">Disponible</span><span class="cafe3d-top5-score" style="opacity:0.55;">—</span></div>`
            );
          }
        }
        top5RowsEl.innerHTML = rowsHtml.join('');
      }
    }

    const startDot = currentHoleIdx < 9 ? 0 : 9;
    holeDotsEl.innerHTML = '';
    for (let i = startDot; i < startDot + 9; i++) {
      const dot = document.createElement('span');
      const played = typeof me.holes[i + 1] === 'number';
      dot.className = 'cafe3d-dot' + (played ? ' played' : '') + (i === currentHoleIdx ? ' active' : '');
      dot.title = `Hoyo ${i + 1}`;
      dot.addEventListener('click', () => loadHole(i));
      holeDotsEl.appendChild(dot);
    }
  }

  function showCallout(text, ms = 1400) {
    calloutEl.textContent = text;
    calloutEl.classList.remove('hidden');
    clearTimeout(calloutTimer);
    calloutTimer = setTimeout(() => calloutEl.classList.add('hidden'), ms);
  }

  function spawn3DParticles(x, y, z, colorHex, count = 16) {
    if (!scene) return;
    const geo = new THREE.SphereGeometry(0.08, 6, 6);
    const mat = new THREE.MeshBasicMaterial({ color: colorHex });
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      const ang = Math.random() * Math.PI * 2;
      const spd = 0.04 + Math.random() * 0.09;
      scene.add(m);
      particles3D.push({
        mesh: m,
        vx: Math.cos(ang) * spd,
        vy: 0.08 + Math.random() * 0.1,
        vz: Math.sin(ang) * spd,
        life: 1
      });
    }
  }

  // Estela de fuego amarillo y naranja detrás de la bola (cuando el Driver tiene el bono de +10%)
  const FIRE_COLORS = [0xfde047, 0xfacc15, 0xfb923c, 0xf97316, 0xea580c];
  function spawnFireTrail(x, y, z, vx, vz, count = 3) {
    if (!scene) return;
    const spd = Math.hypot(vx, vz) || 0.01;
    const backX = -vx / spd;
    const backZ = -vz / spd;
    for (let i = 0; i < count; i++) {
      const r = 0.09 + Math.random() * 0.08;
      const geo = new THREE.SphereGeometry(r, 7, 7);
      const col = FIRE_COLORS[Math.floor(Math.random() * FIRE_COLORS.length)];
      const mat = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.92 });
      const m = new THREE.Mesh(geo, mat);
      const spread = 0.12;
      m.position.set(
        x + backX * (0.20 + Math.random() * 0.22) + (Math.random() - 0.5) * spread,
        y + (Math.random() - 0.35) * 0.10,
        z + backZ * (0.20 + Math.random() * 0.22) + (Math.random() - 0.5) * spread
      );
      scene.add(m);
      particles3D.push({
        mesh: m,
        vx: backX * (0.02 + Math.random() * 0.03) + (Math.random() - 0.5) * 0.025,
        vy: 0.02 + Math.random() * 0.04,
        vz: backZ * (0.02 + Math.random() * 0.03) + (Math.random() - 0.5) * 0.025,
        life: 0.65 + Math.random() * 0.3,
        isFire: true
      });
    }
  }

  // ==================== DISPARO Y FÍSICA 3D CON PENDIENTES ====================
  function getShotDirectionFromDrag(dxScreen, dyScreen) {
    const forward = new THREE.Vector3();
    camera.getWorldDirection(forward);
    forward.y = 0;
    forward.normalize();
    const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();

    const dir = new THREE.Vector3()
      .addScaledVector(right, -dxScreen)
      .addScaledVector(forward, dyScreen);

    const len = dir.length();
    if (len < 0.001) return { dirX: 0, dirZ: 0, power: 0 };
    dir.divideScalar(len);
    const power = Math.min(1, len / 130);
    return { dirX: dir.x, dirZ: dir.z, power };
  }

  function getMaxPowerForHole() {
    const meta = getActiveHoles()[currentHoleIdx];
    const tile = worldToTile(ball.x, ball.z);
    const inSand = tile.type === 'S';
    // Si cae en trampa de arena, pierde ~60% de potencia (queda al 40%)
    const sandMult = inSand ? 0.42 : 1.0;

    if (selectedClub === 'putter') {
      return {
        speed: 0.275 * (inSand ? 0.55 : 1.0),
        loft: 0.0,
        isPutt: true,
        inSand,
        swayAmp: 0.0,      // Putter: máxima exactitud
        swayFreq: 0.0
      };
    }

    if (selectedClub === 'iron') {
      // Fierro: trayectoria alta y buen alcance (no tan cortito), pero siempre claramente menos potente que el Driver
      const baseSpeed = meta.par === 3 ? 0.205 : 0.175;
      return {
        speed: baseSpeed * sandMult,
        loft: inSand ? 0.25 : 0.31,
        isPutt: false,
        inSand,
        swayAmp: 0.032,    // Movimiento lateral reducido (muy preciso)
        swayFreq: 1.5
      };
    }

    // Driver: calibrado para NO llegar de 1 golpe al green en un Par 4 normal (solo como hazaña con gran bajada/viento/fuego!)
    // Si tiene racha activa (2 birdies seguidos o 3 pares seguidos), +10% potencia extra en salida!
    const isFireDriver = fireDriveReady && holeStrokes === 0 && !inSand;
    const fireMult = isFireDriver ? 1.10 : 1.0;
    const driverBase = meta.par === 3 ? 0.235 : 0.205;
    return {
      speed: driverBase * sandMult * fireMult,
      loft: inSand ? 0.20 : 0.24 * (isFireDriver ? 1.04 : 1.0),
      isPutt: false,
      inSand,
      isFireDriver,
      swayAmp: 0.105,      // Intensidad de movimiento lateral reducida
      swayFreq: 2.0
    };
  }

  function applyAimSway(dirX, dirZ, power) {
    const prof = getMaxPowerForHole();
    if (prof.swayAmp <= 0 || power < 0.08) {
      currentSwayAngle = 0;
      return { dirX, dirZ };
    }
    const ang = Math.sin(swayPhase) * prof.swayAmp * (0.40 + 0.60 * power);
    currentSwayAngle = ang;
    const cos = Math.cos(ang);
    const sin = Math.sin(ang);
    return {
      dirX: dirX * cos - dirZ * sin,
      dirZ: dirX * sin + dirZ * cos
    };
  }

  function shoot3D(dirX, dirZ, power) {
    if (ball.moving || power < 0.08) return;
    const prof = getMaxPowerForHole();
    ball.lastSafeX = ball.x;
    ball.lastSafeY = ball.y;
    ball.lastSafeZ = ball.z;

    if (prof.inSand) {
      spawn3DParticles(ball.x, ball.y, ball.z, 0xf4df8c, 14);
    }
    if (prof.isFireDriver) {
      fireDriveReady = false;
      ballOnFire = true;
      spawnFireTrail(ball.x, ball.y, ball.z, dirX, dirZ, 12);
      showCallout('🔥 ¡DRIVER DE FUEGO! +10% potencia', 1400);
    } else {
      ballOnFire = false;
    }

    ball.vx = dirX * prof.speed * power;
    ball.vz = dirZ * prof.speed * power;
    ball.vy = prof.loft * (0.45 + 0.55 * power);
    ball.inAir = prof.loft > 0.01 && power > 0.14;
    ball.moving = true;
    spectatorsClapUntil = clockTime + 4.8;

    // Grabar trayectoria real de este golpe para poder retar por WhatsApp
    currentShotSamples = [[Math.round(ball.x * 10), Math.round(ball.y * 10), Math.round(ball.z * 10)]];
    shotSampleTick = 0;

    holeStrokes++;
    strokesNumEl.textContent = String(holeStrokes);
    if (btnTop5) btnTop5.classList.add('hidden');
    hintEl.classList.add('hidden');
    hideGhostMeshes(false);
  }

  function hideAimPreview() {
    if (aimLine) aimLine.visible = false;
    if (aimRing) aimRing.visible = false;
    for (const d of aimDots) d.visible = false;
  }

  function updateAimPreview(dirX, dirZ, power) {
    if (!aimLine || !aimRing) return;
    if (power < 0.15) {
      hideAimPreview();
      return;
    }
    const prof = getMaxPowerForHole();
    const pts = [];
    let sx = ball.x, sy = ball.y, sz = ball.z;
    let svx = dirX * prof.speed * power;
    let svz = dirZ * prof.speed * power;
    let svy = prof.loft * (0.45 + 0.55 * power);
    let inAirSim = prof.loft > 0.01 && power > 0.15;

    const maxSteps = prof.isPutt ? 44 : 95;
    pts.push(new THREE.Vector3(sx, sy, sz));
    for (let i = 1; i <= maxSteps; i++) {
      if (inAirSim) {
        svx += wind.vx;
        svz += wind.vz;
      }
      sx += svx;
      sz += svz;
      const gY = getContinuousHeight(sx, sz) + 0.19;
      if (inAirSim) {
        sy += svy;
        svy -= 0.012;
        if (sy <= gY) {
          sy = gY;
          pts.push(new THREE.Vector3(sx, sy, sz));
          break; // Termina la curva de vuelo justo en el punto de caída!
        }
      } else {
        sy = gY;
        svx *= 0.922;
        svz *= 0.922;
        if (Math.hypot(svx, svz) < 0.014) {
          pts.push(new THREE.Vector3(sx, sy, sz));
          break;
        }
      }
      pts.push(new THREE.Vector3(sx, sy, sz));
    }

    // Colocar línea de puntos 3D delgados (en ROJO muy delgado para Putter, blanco/amarillo para Driver/Fierro)
    const dotCount = aimDots.length;
    for (let di = 0; di < dotCount; di++) {
      const dot = aimDots[di];
      const frac = (di + 1) / dotCount;
      const exactIdx = frac * (pts.length - 1);
      const i0 = Math.floor(exactIdx);
      const i1 = Math.min(pts.length - 1, i0 + 1);
      const alpha = exactIdx - i0;
      const p0 = pts[i0];
      const p1 = pts[i1];
      dot.position.set(
        p0.x + (p1.x - p0.x) * alpha,
        p0.y + (p1.y - p0.y) * alpha + 0.04,
        p0.z + (p1.z - p0.z) * alpha
      );
      if (prof.isPutt) {
        dot.material.color.setHex(di === dotCount - 1 ? 0xdc2626 : 0xef4444);
        dot.scale.setScalar(di === dotCount - 1 ? 0.85 : 0.62);
      } else {
        dot.material.color.setHex(di === dotCount - 1 ? 0xfde047 : 0xffffff);
        dot.scale.setScalar(di === dotCount - 1 ? 1.15 : 0.78 + Math.sin(frac * Math.PI) * 0.25);
      }
      dot.visible = true;
    }

    aimLine.geometry.setFromPoints(pts);
    aimLine.computeLineDistances();
    aimLine.visible = false; // Solo los puntitos delgados, sin línea gruesa encima

    const last = pts[pts.length - 1];
    aimRing.material.color.setHex(prof.isPutt ? 0xef4444 : 0xfde047);
    aimRing.position.set(last.x, last.y + 0.05, last.z);
    aimRing.visible = true;
  }

  function stepPhysics3D() {
    clockTime += 0.03;

    if (flagMesh) {
      flagMesh.rotation.y = -wind.angle + Math.sin(clockTime * 3) * 0.14;
    }

    // Animar globos aerostáticos volando bajito sobre el campo (y el aterrizado + el de Cowboys desinflándose!)
    for (const bl of skyBalloons) {
      if (bl.landed) {
        bl.mesh.position.y = bl.baseY + Math.sin(clockTime * 1.4 + bl.phase) * 0.06;
        bl.mesh.rotation.z = 0.10 + Math.sin(clockTime * 0.9 + bl.phase) * 0.06;
        bl.mesh.rotation.y += 0.002;
      } else if (bl.deflating) {
        // Globo de los Cowboys perdiendo aire y cayendo: al desinflarse y caer ya NO sale otro!
        if (!bl.deflatedDone) {
          bl.deflateT = Math.min(1, bl.deflateT + 0.0022);
          bl.x += bl.vx;
          const dropY = bl.baseY - bl.deflateT * 4.25;
          const squashY = Math.max(0.32, 1.0 - bl.deflateT * 0.68);
          bl.mesh.position.set(bl.x, Math.max(0.35, dropY), bl.z);
          bl.mesh.scale.set(bl.scale * (1 + bl.deflateT * 0.22), bl.scale * squashY, bl.scale);
          bl.mesh.rotation.z = 0.30 + bl.deflateT * 0.85 + Math.sin(clockTime * 3.2) * (1 - bl.deflateT) * 0.16;
          bl.mesh.rotation.y += 0.008 * (1 - bl.deflateT);
          if (bl.deflateT >= 1) bl.deflatedDone = true;
        }
      } else {
        bl.x += bl.vx;
        bl.z += bl.vz;
        if (bl.x > 16) bl.x = -16;
        if (bl.x < -16) bl.x = 16;
        if (bl.z > 13) bl.z = -15;
        if (bl.z < -15) bl.z = 13;
        bl.mesh.position.set(bl.x, bl.baseY + Math.sin(clockTime * 0.8 + bl.phase) * 0.28, bl.z);
        bl.mesh.rotation.y += 0.005;
      }
    }

    // Animar venados del Molino (caminando, corriendo dejando huellas en green/arena, o comiendo hierba)
    for (const d of courseDeers) {
      if (d.mode === 'graze') {
        d.neckGroup.rotation.x = 0.82 + Math.sin(clockTime * 2.2 + d.phase) * 0.22;
      } else {
        d.x += d.vx;
        d.z += d.vz;
        if (d.x > d.maxX) d.x = d.minX;
        if (d.x < d.minX) d.x = d.maxX;
        const tInfo = worldToTile(d.x, d.z);
        const dy = tInfo.type === 'W' || tInfo.type === 'O' ? 0.02 : getContinuousHeight(d.x, d.z);
        const bounce = d.mode === 'run' ? Math.abs(Math.sin(clockTime * 9 + d.phase)) * 0.14 : Math.abs(Math.sin(clockTime * 4 + d.phase)) * 0.03;
        d.group.position.set(d.x, dy + bounce, d.z);
        const legSwing = Math.sin(clockTime * (d.mode === 'run' ? 11 : 5) + d.phase) * (d.mode === 'run' ? 0.65 : 0.35);
        d.legs[0].rotation.x = legSwing;
        d.legs[3].rotation.x = legSwing;
        d.legs[1].rotation.x = -legSwing;
        d.legs[2].rotation.x = -legSwing;

        if (d.mode === 'run' && (tInfo.type === 'P' || tInfo.type === 'S') && deerTrackCount < 65) {
          d.stepAccum += Math.abs(d.vx);
          if (d.stepAccum > 0.65) {
            d.stepAccum = 0;
            deerTrackCount++;
            const trackGeo = new THREE.CircleGeometry(0.065, 6);
            const trackMat = new THREE.MeshBasicMaterial({
              color: tInfo.type === 'P' ? 0x3f6212 : 0xb48a4e,
              transparent: true,
              opacity: 0.72,
              side: THREE.DoubleSide
            });
            const track = new THREE.Mesh(trackGeo, trackMat);
            track.rotation.x = -Math.PI / 2;
            track.position.set(d.x, dy + 0.038, d.z);
            courseGroup.add(track);
          }
        }
      }
    }

    // Animar zepelín amarillo cada 2 hoyos cruzando el cielo
    if (skyBlimp) {
      skyBlimp.x += skyBlimp.vx;
      if (skyBlimp.x > 22) skyBlimp.x = -22;
      skyBlimp.mesh.position.set(skyBlimp.x, skyBlimp.baseY + Math.sin(clockTime * 1.1) * 0.22, skyBlimp.z);
    }

    // Animar avioncito en Hoyos 1, 9 y 11 (SOLO UNA VEZ por hoyo, sin texto, con castorcito en el ala trasera)
    if (skyPlane && !skyPlane.done) {
      skyPlane.x += skyPlane.vx;
      if (skyPlane.x > 20) {
        skyPlane.done = true;
        skyPlane.mesh.visible = false;
      } else {
        skyPlane.mesh.position.set(skyPlane.x, skyPlane.baseY + Math.sin(clockTime * 1.6) * 0.16, skyPlane.z);
        skyPlane.prop.rotation.x += 0.55;
      }
    }

    // Animar las 2 águilas volando bajo de repente en el Hoyo 13 (pasan en pareja cada ~14 segundos!)
    if (courseEagles.length > 0) {
      const eagleCycle = clockTime % 15.0;
      const inPass = eagleCycle >= 2.0 && eagleCycle <= 9.5;
      const passFrac = inPass ? (eagleCycle - 2.0) / 7.5 : 0; // 0..1 cruzando el hoyo
      for (const eg of courseEagles) {
        eg.mesh.visible = inPass;
        if (!inPass) continue;
        const ex = -14 + passFrac * 28 + eg.offsetX;
        const ez = eg.offsetZ + Math.sin(passFrac * Math.PI * 2 + eg.phase) * 1.6;
        const ey = eg.baseY + Math.sin(clockTime * 2.2 + eg.phase) * 0.22;
        eg.mesh.position.set(ex, ey, ez);
        const flap = Math.sin(clockTime * 8.5 + eg.phase) * 0.58;
        eg.wingL.rotation.x = flap;
        eg.wingR.rotation.x = -flap;
        eg.mesh.rotation.y = Math.cos(passFrac * Math.PI * 2 + eg.phase) * -0.18;
      }
    }

    // Animar garzas en el pantano del Hoyo 15 inclinando suavemente el cuello para pescar
    for (const hr of courseHerons) {
      hr.neck.rotation.x = 0.18 + Math.sin(clockTime * 1.8 + hr.phase) * 0.24;
    }

    // Animar patos nadando suavemente en los lagos de El Bosque
    for (const dk of courseDucks) {
      const ang = clockTime * dk.speed + dk.phase;
      const dx = dk.cx + Math.cos(ang) * dk.radius;
      const dz = dk.cz + Math.sin(ang) * dk.radius;
      dk.mesh.position.set(dx, 0.015 + Math.sin(clockTime * 3.5 + dk.phase) * 0.012, dz);
      dk.mesh.rotation.y = Math.atan2(-Math.sin(ang), Math.cos(ang));
    }

    // Animar pericos verdes volando en parvada sobre El Bosque
    if (courseParrots.length > 0) {
      const pCycle = (clockTime + 4.5) % 13.0;
      const inP = pCycle >= 1.5 && pCycle <= 8.5;
      const pFrac = inP ? (pCycle - 1.5) / 7.0 : 0;
      for (const pr of courseParrots) {
        pr.mesh.visible = inP;
        if (!inP) continue;
        const px = 13 - pFrac * 26 + pr.offsetX;
        const pz = pr.offsetZ + Math.sin(pFrac * Math.PI * 3 + pr.phase) * 1.25;
        const py = pr.baseY + Math.sin(clockTime * 3.8 + pr.phase) * 0.18;
        pr.mesh.position.set(px, py, pz);
        pr.mesh.rotation.y = Math.PI + Math.cos(pFrac * Math.PI * 3 + pr.phase) * 0.16;
        const pFlap = Math.sin(clockTime * 13.5 + pr.phase) * 0.68;
        pr.wingL.rotation.x = pFlap;
        pr.wingR.rotation.x = -pFlap;
      }
    }

    // Animar carritos de golf llenos de gente pegados al campo (en camino OB) en El Bosque (3 a 6 por hoyo)
    for (const bc of bosqueCarts) {
      bc.dist = (bc.dist + bc.speed) % bc.totalLen;
      let rem = bc.dist;
      let seg = 0;
      while (seg < bc.segLens.length - 1 && rem > bc.segLens[seg]) {
        rem -= bc.segLens[seg];
        seg++;
      }
      const p0 = bc.pts[seg];
      const p1 = bc.pts[Math.min(seg + 1, bc.pts.length - 1)];
      const segL = Math.max(0.001, bc.segLens[seg] || 0.001);
      const frac = Math.min(1, Math.max(0, rem / segL));
      const cx = p0.x + (p1.x - p0.x) * frac;
      const cy = p0.y + (p1.y - p0.y) * frac;
      const cz = p0.z + (p1.z - p0.z) * frac;
      const bounceB = Math.abs(Math.sin(clockTime * 6.5 + bc.phase)) * 0.018;
      bc.mesh.position.set(cx, cy + 0.02 + bounceB, cz);
      bc.mesh.rotation.y = Math.atan2(p1.x - p0.x, p1.z - p0.z);
      for (const w of bc.wheels) w.rotation.x += 0.16;
    }

    // Animar cascada cayendo sobre piedras negras en El Bosque Hoyo 13
    for (const wf of bosqueWaterfallFX) {
      if (wf.type === 'streak') {
        wf.y -= wf.speed;
        if (wf.y < wf.minY) wf.y = wf.maxY;
        wf.mesh.position.y = wf.y;
      } else {
        const pulse = 0.82 + Math.sin(clockTime * 7.5 + wf.phase) * 0.32;
        wf.mesh.scale.set(1.15 * pulse, 0.45 * pulse, 1.15 * pulse);
        wf.mesh.position.y = wf.baseY + Math.abs(Math.sin(clockTime * 6.0 + wf.phase)) * 0.08;
      }
    }

    // Animar torerito SIEMPRE toreando de forma continua con pases elegantes del capote!
    if (courseTorero) {
      const sway = Math.sin(clockTime * 3.1);
      const flourish = Math.sin(clockTime * 6.2);
      courseTorero.upper.rotation.y = sway * 0.72;
      courseTorero.capotePivot.rotation.z = sway * 0.48;
      courseTorero.capotePivot.rotation.x = -0.14 + Math.abs(sway) * 0.46 + flourish * 0.08;
    }

    // Animar carritos de golf fiesteros (1 o 2 juntos en convoy) pasando por el ROUGH a un costado del campo!
    for (const pc of partyCarts) {
      pc.dist = (pc.dist + pc.speed) % pc.totalLen;
      let rem = pc.dist;
      let seg = 0;
      while (seg < pc.segLens.length - 1 && rem > pc.segLens[seg]) {
        rem -= pc.segLens[seg];
        seg++;
      }
      const cA = pc.waypoints[seg];
      const cB = pc.waypoints[seg + 1];
      const t = Math.min(1, rem / Math.max(0.05, pc.segLens[seg]));
      const cx = cA.x + (cB.x - cA.x) * t;
      const cz = cA.z + (cB.z - cA.z) * t;
      const py = getContinuousHeight(cx, cz);
      const bounceP = Math.abs(Math.sin(clockTime * 7.5)) * 0.032;
      pc.mesh.position.set(cx, Math.max(0.02, py) + bounceP, cz);
      pc.mesh.rotation.y = Math.atan2(cB.x - cA.x, cB.z - cA.z);
      for (const w of pc.wheels) w.rotation.x += 0.16;
      for (const r of pc.riders) {
        const beat = Math.sin(clockTime * 8.5 + r.phase);
        r.group.position.y = r.baseY + Math.abs(beat) * 0.04;
        r.armL.rotation.z = 0.65 + beat * 0.45;
        r.armR.rotation.z = -0.65 - beat * 0.45;
      }
      for (const n of pc.notes) {
        n.phase = (n.phase + 0.014) % 1;
        n.sprite.position.set(
          Math.sin(n.phase * Math.PI * 2 + clockTime) * 0.22,
          0.74 + n.phase * 0.85,
          -0.10 + Math.cos(n.phase * Math.PI * 2) * 0.14
        );
        n.sprite.material.opacity = Math.sin(n.phase * Math.PI);
      }
    }

    // Animar coches en sentido contrario (+Z) en la calle del Hoyo 5
    for (const car of roadCars) {
      car.z += car.speed;
      if (car.z > car.maxZ) car.z = car.minZ;
      car.mesh.position.z = car.z;
    }

    // Animar piezas salidas de los coches al golpearlos (llanta, polvera, vidrios rotos)
    for (let i = carDebris3D.length - 1; i >= 0; i--) {
      const db = carDebris3D[i];
      db.mesh.position.x += db.vx;
      db.mesh.position.y += db.vy;
      db.mesh.position.z += db.vz;
      db.vy -= 0.011;
      db.mesh.rotation.x += db.rx;
      db.mesh.rotation.y += db.ry;
      db.mesh.rotation.z += db.rz;
      if (db.mesh.position.y < 0.10) {
        db.mesh.position.y = 0.10;
        db.vy = Math.abs(db.vy) * 0.52;
        db.vx *= 0.84;
        db.vz *= 0.84;
      }
      db.life -= 0.012;
      if (db.life <= 0) {
        courseGroup.remove(db.mesh);
        carDebris3D.splice(i, 1);
      }
    }

    // Animar corriente del río pasando por el lado izquierdo (Hoyo 6)
    for (const rf of riverFlowStreaks) {
      rf.z -= rf.speed;
      if (rf.z < rf.minZ) rf.z = rf.maxZ;
      rf.mesh.position.z = rf.z;
      rf.mesh.position.x = rf.baseX + Math.sin(clockTime * 2.4 + rf.phase) * 0.06;
    }

    // Animar galería de espectadores esperando el tiro y aplaudiendo al momento del golpe (Hoyos 1, 9 y 18)
    if (courseSpectators.length > 0) {
      const isClapping = ball.moving || clockTime < spectatorsClapUntil;
      for (const sp of courseSpectators) {
        if (isClapping) {
          const clapCycle = Math.sin(clockTime * 19 + sp.phase);
          const clapClose = (clapCycle + 1) * 0.5; // 0 abierto .. 1 palmas juntas
          // Brazos al frente aplaudiendo con entusiasmo
          sp.armL.rotation.x = -1.35;
          sp.armR.rotation.x = -1.35;
          sp.armL.rotation.z = 0.08 + clapClose * 0.42;
          sp.armR.rotation.z = -0.08 - clapClose * 0.42;
          sp.group.position.y = sp.baseY + Math.abs(Math.sin(clockTime * 9 + sp.phase)) * 0.05;
          if (sp.clapSprite) {
            sp.clapSprite.material.opacity = 0.65 + 0.35 * clapClose;
            sp.clapSprite.position.y = 0.78 + clapClose * 0.10;
          }
        } else {
          // Esperando atentos el tiro con respiración/movimiento suave
          sp.armL.rotation.x += (0 - sp.armL.rotation.x) * 0.12;
          sp.armR.rotation.x += (0 - sp.armR.rotation.x) * 0.12;
          sp.armL.rotation.z += (0.06 - sp.armL.rotation.z) * 0.12;
          sp.armR.rotation.z += (-0.06 - sp.armR.rotation.z) * 0.12;
          sp.group.position.y = sp.baseY + Math.sin(clockTime * 2.2 + sp.phase) * 0.008;
          if (sp.clapSprite) sp.clapSprite.material.opacity *= 0.85;
        }
      }
    }

    // Animar puntitos amarillos muy tenues en el green fluyendo suavemente hacia la caída
    for (const gd of greenSlopeDots) {
      gd.phase = (gd.phase + gd.speed) % 1;
      const span = TILE_SIZE * 0.76;
      const off = (gd.phase - 0.5) * span;
      const gx = gd.cx + gd.dirX * off;
      const gz = gd.cz + gd.dirZ * off;
      const gy = getContinuousHeight(gx, gz) + 0.045;
      gd.mesh.position.set(gx, gy, gz);
    }

    // Paneo suave en cámara lenta (no tan lenta) hasta quedar detrás del tiro viendo hacia la bandera
    if (camPanState.active && !ball.moving) {
      const panLerp = 0.048;
      const dAz = Math.atan2(Math.sin(camPanState.targetAzimuth - camAzimuth), Math.cos(camPanState.targetAzimuth - camAzimuth));
      const dPol = camPanState.targetPolar - camPolar;
      const dRad = camPanState.targetRadius - camRadius;
      camAzimuth += dAz * panLerp;
      camPolar += dPol * panLerp;
      camRadius += dRad * panLerp;
      if (Math.abs(dAz) < 0.006 && Math.abs(dPol) < 0.006 && Math.abs(dRad) < 0.06) {
        camAzimuth = camPanState.targetAzimuth;
        camPolar = camPanState.targetPolar;
        camRadius = camPanState.targetRadius;
        camPanState.active = false;
      }
    }

    // Seguimiento suave de cámara hacia el objetivo (útil en hoyos largos en L)
    camTarget.x += (desiredTarget.x - camTarget.x) * 0.06;
    camTarget.y += (desiredTarget.y - camTarget.y) * 0.06;
    camTarget.z += (desiredTarget.z - camTarget.z) * 0.06;
    updateCameraTransform();

    for (let i = particles3D.length - 1; i >= 0; i--) {
      const p = particles3D[i];
      p.mesh.position.x += p.vx;
      p.mesh.position.y += p.vy;
      p.mesh.position.z += p.vz;
      if (p.isFire) {
        p.vy += 0.002;
        p.life -= 0.045;
      } else {
        p.vy -= 0.008;
        p.life -= 0.025;
      }
      p.mesh.scale.setScalar(Math.max(0.01, p.life));
      if (p.life <= 0) {
        scene.remove(p.mesh);
        particles3D.splice(i, 1);
      }
    }

    // Actualizar repetición en sombra difuminada del retador (no interfiere con la bola real)
    updateGhostReplay3D();

    if (!ball.moving) return;

    // Muestrear la trayectoria del tiro actual cada 5 cuadros para el reto por WhatsApp
    if (currentShotSamples) {
      shotSampleTick++;
      if (shotSampleTick % 5 === 0) {
        currentShotSamples.push([Math.round(ball.x * 10), Math.round(ball.y * 10), Math.round(ball.z * 10)]);
      }
    }

    // Cámara ligeramente lenta y fluida (dt = 0.65) para disfrutar vuelo y rodado sin sentirse demasiado lento
    const dt = 0.65;

    // La cámara sigue suavemente la bola en vuelo y bajadas para apreciar todo el rodado
    desiredTarget = { x: ball.x * 0.78, y: Math.max(0.2, ball.y * 0.45), z: ball.z * 0.78 };

    if (ball.inAir) {
      ball.vx += wind.vx * dt;
      ball.vz += wind.vz * dt;
    }

    ball.x += ball.vx * dt;
    ball.z += ball.vz * dt;

    // Rebote espectacular en la pared rocosa tipo cañón del lado izquierdo del Hoyo 18 (lanza la bola hacia la derecha +X!)
    if (leftCanyonWall && ball.x < leftCanyonWall.x && ball.z >= leftCanyonWall.minZ && ball.z <= leftCanyonWall.maxZ && ball.y <= leftCanyonWall.maxY) {
      ball.x = leftCanyonWall.x + 0.14;
      ball.vx = Math.max(0.075, Math.abs(ball.vx) * 0.76 + 0.06);
      ball.vz *= 0.85;
      spawn3DParticles(ball.x, ball.y + 0.08, ball.z, 0xd6c7b2, 10);
    }

    // Colisión directa con los coches del Hoyo 5: se les sale una llanta, se les cae la polvera o se les rompe el vidrio!
    if (roadCars.length > 0 && ball.y < 1.05) {
      for (const car of roadCars) {
        if (Math.abs(ball.x - car.x) < 0.65 && Math.abs(ball.z - car.z) < 0.98) {
          const dmgType = Math.floor(Math.random() * 3); // 0=llanta, 1=polvera, 2=vidrio roto
          let customMsg = '🚗💥 ¡Le pegaste a un coche! Out of Bounds (+1)';
          if (dmgType === 0 && car.wheels && car.wheels.length) {
            // Se le sale una llanta rodando y brincando
            const wObj = car.wheels.find((w) => w.visible) || car.wheels[0];
            wObj.visible = false;
            const tireG = new THREE.CylinderGeometry(0.14, 0.14, 0.11, 10);
            tireG.rotateZ(Math.PI / 2);
            const flyingTire = new THREE.Mesh(tireG, new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.9 }));
            flyingTire.position.set(car.x - 0.35, 0.25, car.z + 0.2);
            courseGroup.add(flyingTire);
            carDebris3D.push({ mesh: flyingTire, vx: -0.09, vy: 0.18, vz: 0.06, rx: 0.25, ry: 0.14, rz: 0.12, life: 1.5 });
            customMsg = '🚗💥 ¡Le sacaste una LLANTA al coche! (+1 golpe)';
          } else if (dmgType === 1) {
            // Se le cae la polvera / defensa volando
            if (car.bumper) car.bumper.visible = false;
            const hubG = new THREE.CylinderGeometry(0.11, 0.11, 0.04, 12);
            const flyingHub = new THREE.Mesh(hubG, new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.8, roughness: 0.2 }));
            flyingHub.position.set(car.x - 0.25, 0.26, car.z + 0.4);
            courseGroup.add(flyingHub);
            carDebris3D.push({ mesh: flyingHub, vx: -0.11, vy: 0.16, vz: 0.09, rx: 0.22, ry: 0.30, rz: 0.18, life: 1.5 });
            customMsg = '🚗💥 ¡Se le cayó la POLVERA al coche! (+1 golpe)';
          } else {
            // Se le rompe el vidrio (parabrisas estrellado + cristales volando!)
            if (car.cabin && car.cabin.material) {
              car.cabin.material.color.setHex(0xe0f2fe);
            }
            const shardGeo = new THREE.BoxGeometry(0.08, 0.08, 0.02);
            const shardMat = new THREE.MeshBasicMaterial({ color: 0xbae6fd });
            for (let si = 0; si < 12; si++) {
              const sh = new THREE.Mesh(shardGeo, shardMat);
              sh.position.set(car.x, 0.55, car.z);
              courseGroup.add(sh);
              carDebris3D.push({
                mesh: sh,
                vx: (Math.random() - 0.65) * 0.16,
                vy: 0.10 + Math.random() * 0.14,
                vz: (Math.random() - 0.5) * 0.16,
                rx: 0.3, ry: 0.3, rz: 0.3,
                life: 1.2
              });
            }
            customMsg = '🚗💥 ¡Le rompiste el VIDRIO al coche! (+1 golpe)';
          }
          handleHazard3D('C', customMsg);
          return;
        }
      }
    }

    // Colisión 3D con los edificios del lado derecho del Hoyo 6 (rebota la bola hacia la izquierda sobre el declive!)
    for (const bld of buildingObstacles) {
      const rBall = 0.20;
      if (
        ball.y <= bld.maxY &&
        ball.x + rBall > bld.minX &&
        ball.x - rBall < bld.maxX &&
        ball.z + rBall > bld.minZ &&
        ball.z - rBall < bld.maxZ
      ) {
        const dLeft = Math.abs((ball.x + rBall) - bld.minX);
        const dFront = Math.abs((ball.z - rBall) - bld.maxZ);
        const dBack = Math.abs((ball.z + rBall) - bld.minZ);
        if (dLeft <= dFront && dLeft <= dBack) {
          ball.x = bld.minX - rBall - 0.04;
          ball.vx = -Math.max(0.055, Math.abs(ball.vx) * 0.62);
          ball.vz *= 0.82;
        } else if (dFront < dBack) {
          ball.z = bld.maxZ + rBall + 0.04;
          ball.vz = Math.abs(ball.vz) * 0.58;
          ball.vx -= 0.03;
        } else {
          ball.z = bld.minZ - rBall - 0.04;
          ball.vz = -Math.abs(ball.vz) * 0.58;
          ball.vx -= 0.03;
        }
        spawn3DParticles(ball.x, ball.y + 0.08, ball.z, 0xe2e8f0, 10);
        showCallout('🏢 ¡Rebotó en el edificio!', 1300);
      }
    }

    // Estela continua de fueguito amarillo y naranja detrás de la bola en Driver de Fuego
    if (ballOnFire && Math.hypot(ball.vx, ball.vz) > 0.025) {
      spawnFireTrail(ball.x, ball.y, ball.z, ball.vx, ball.vz, ball.inAir ? 3 : 2);
    }

    if (ballMesh) {
      ballMesh.rotation.x += ball.vz * 4.2 * dt;
      ballMesh.rotation.z -= ball.vx * 4.2 * dt;
    }

    const tile = worldToTile(ball.x, ball.z);
    const groundY = tile.h + 0.19;

    // Colisión con venados: si la bola le pega a un venado, se detiene EN SECO justo ahí y ya no avanza!
    for (const d of courseDeers) {
      const dx = ball.x - d.group.position.x;
      const dz = ball.z - d.group.position.z;
      const dy = ball.y - d.group.position.y;
      if (Math.hypot(dx, dz) < 0.42 && dy >= -0.25 && dy <= 0.62) {
        ball.y = Math.max(groundY, d.group.position.y + 0.19);
        ball.vx = 0;
        ball.vy = 0;
        ball.vz = 0;
        ball.inAir = false;
        ball.moving = false;
        ballOnFire = false;
        finishCurrentShotSample();
        startShotCameraPan(false);
        spawn3DParticles(ball.x, ball.y + 0.12, ball.z, 0xe6ccb2, 10);
        if (isOnGreen()) {
          setSelectedClub('putter');
          hideAllClubUI();
          if (clubTogglePill) {
            clubTogglePill.textContent = '⛳ En el Green · Putter';
            clubTogglePill.classList.remove('hidden');
          }
        } else if (isInBunker()) {
          setSelectedClub('iron');
          showClubSelector(true);
        } else {
          if (isWithinPuttRange()) setSelectedClub('putter');
          else syncBunkerClubLock();
          showClubSelector(true);
        }
        updateBallVisuals();
        renderHoleUI();
        showCallout('🦌 ¡Le pegaste a un venado! La bola se quedó ahí', 1600);
        return;
      }
    }

    if (ball.inAir) {
      ball.y += ball.vy * dt;
      ball.vy -= 0.012 * dt;
      // Colisión aérea con árboles altos que estorban el paso
      for (const obs of treeObstacles) {
        const treeTop = obs.h || 2.1;
        if (ball.y < treeTop) {
          const dx = ball.x - obs.x;
          const dz = ball.z - obs.z;
          const d = Math.hypot(dx, dz);
          const minD = obs.r + 0.19;
          if (d < minD && d > 0.001) {
            const nx = dx / d;
            const nz = dz / d;
            ball.x = obs.x + nx * minD;
            ball.z = obs.z + nz * minD;
            ball.vx = -ball.vx * 0.35 + nx * 0.04;
            ball.vz = -ball.vz * 0.35 + nz * 0.04;
            ball.vy = Math.min(ball.vy, 0.02);
            spawn3DParticles(ball.x, ball.y, ball.z, 0x77b832, 10);
          }
        }
      }
      // Colisión aérea con globos aerostáticos volando bajito (de repente pueden estorbar tu tiro!)
      for (const bl of skyBalloons) {
        if (bl.landed) continue;
        const bx = bl.mesh.position.x;
        const by = bl.mesh.position.y + 1.45 * bl.scale;
        const bz = bl.mesh.position.z;
        const dx = ball.x - bx;
        const dy = ball.y - by;
        const dz = ball.z - bz;
        const d3 = Math.hypot(dx, dy, dz);
        const minD = 1.12 * bl.scale + 0.20;
        if (d3 < minD && d3 > 0.001) {
          const nx = dx / d3, ny = dy / d3, nz = dz / d3;
          ball.x = bx + nx * minD;
          ball.y = by + ny * minD;
          ball.z = bz + nz * minD;
          ball.vx = -ball.vx * 0.45 + nx * 0.06;
          ball.vz = -ball.vz * 0.45 + nz * 0.06;
          ball.vy = Math.min(ball.vy, 0.02);
          spawn3DParticles(ball.x, ball.y, ball.z, 0xfacc15, 14);
          showCallout('🎈 ¡Le pegaste a un globo aerostático!', 1400);
        }
      }
      if (ball.y <= groundY) {
        ball.y = groundY;
        if (tile.type === 'W' || tile.type === 'O' || tile.type === 'C') {
          handleHazard3D(tile.type);
          return;
        }
        if (Math.abs(ball.vy) > 0.045 && tile.type !== 'S') {
          const isBosqueFirm = currentCourseId === 'bosque';
          // En El Bosque: bota mucho en fairway, pero en los GREENS ('P') es suave y NO bota tanto!
          ball.vy = -ball.vy * (tile.type === 'P' ? (isBosqueFirm ? 0.16 : 0.28) : (isBosqueFirm ? 0.56 : 0.40));
          const bounceDrag = tile.type === 'P'
            ? (isBosqueFirm ? 0.48 : 0.60)
            : (isBosqueFirm ? 0.93 : 0.78);
          ball.vx *= bounceDrag;
          ball.vz *= bounceDrag;
        } else {
          ball.vy = 0;
          ball.inAir = false;
          if (tile.type === 'S') {
            ball.vx *= 0.25;
            ball.vz *= 0.25;
            spawn3DParticles(ball.x, ball.y, ball.z, 0xf4df8c, 8);
          } else if (tile.type === 'P') {
            // Al caer en el green frena suavemente (más receptivo en El Bosque para que no se pase del green!)
            const greenBite = currentCourseId === 'bosque' ? 0.50 : 0.65;
            ball.vx *= greenBite;
            ball.vz *= greenBite;
          }
        }
      }
    } else {
      if (tile.type === 'W' || tile.type === 'O' || tile.type === 'C') {
        handleHazard3D(tile.type);
        return;
      }

      const onEdgeRough = typeof tile.r === 'number' && edgeRoughSet.has(`${tile.r},${tile.c}`);

      // Física equilibrada de desniveles (se sienten las bajadas, pero sin aventar la bola fuera del campo en lomas suaves)
      let slopeMag = 0;
      if (tile.type !== 'S') {
        const eps = 0.45;
        const hx1 = getSmoothHeight(ball.x + eps, ball.z);
        const hx0 = getSmoothHeight(ball.x - eps, ball.z);
        const hz1 = getSmoothHeight(ball.x, ball.z + eps);
        const hz0 = getSmoothHeight(ball.x, ball.z - eps);
        const slopeX = (hx1 - hx0) / (2 * eps);
        const slopeZ = (hz1 - hz0) / (2 * eps);
        slopeMag = Math.hypot(slopeX, slopeZ);
        let slopeGain = tile.type === 'E' ? 0.0085 : tile.type === 'P' ? 0.0018 : 0.0046;
        if (onEdgeRough) slopeGain *= 0.35; // El pasto largo de la orilla frena el deslizamiento lateral
        ball.vx -= slopeX * slopeGain * dt;
        ball.vz -= slopeZ * slopeGain * dt;
      }

      ball.y += (groundY - ball.y) * 0.38;

      for (const obs of [...treeObstacles, ...rockObstacles]) {
        const dx = ball.x - obs.x;
        const dz = ball.z - obs.z;
        const d = Math.hypot(dx, dz);
        const minD = obs.r + 0.19;
        if (d < minD && d > 0.001) {
          const nx = dx / d;
          const nz = dz / d;
          ball.x = obs.x + nx * minD;
          ball.z = obs.z + nz * minD;
          const dot = ball.vx * nx + ball.vz * nz;
          ball.vx = (ball.vx - 2 * dot * nx) * 0.65;
          ball.vz = (ball.vz - 2 * dot * nz) * 0.65;
        }
      }

      const isBosqueFast = currentCourseId === 'bosque';
      let fric = isBosqueFast ? 0.976 : 0.960;
      if (tile.type === 'S') fric = 0.85;
      else if (onEdgeRough) fric = 0.79; // Pasto largo de la orilla detiene la bola antes de salirse del campo!
      else if (tile.type === 'R') fric = isBosqueFast ? 0.925 : 0.89;
      else if (tile.type === 'E') fric = isBosqueFast ? 0.962 : 0.945;
      else if (tile.type === 'P') fric = isBosqueFast ? 0.916 : 0.922;
      const fricDt = Math.pow(fric, dt);
      ball.vx *= fricDt;
      ball.vz *= fricDt;

      // En el green y en el pasto largo de la orilla se detiene limpio; en bajadas fuertes del fairway sigue rodando hasta abajo
      const curSpd = Math.hypot(ball.vx, ball.vz);
      const shouldStop =
        ((tile.type === 'P' || onEdgeRough) && curSpd < 0.010) ||
        (tile.type !== 'P' && !onEdgeRough && curSpd < 0.0068 && slopeMag < 0.28);
      if (shouldStop) {
        ball.vx = 0;
        ball.vz = 0;
        ball.moving = false;
        ballOnFire = false;
        finishCurrentShotSample();
        startShotCameraPan(false);
        if (activeChallenge) {
          const metaNext = EL_MOLINO_3D_HOLES[currentHoleIdx];
          setTimeout(() => {
            if (activeChallenge && !ball.moving) previewChallengerShotBeforeTurn(metaNext.num, holeStrokes);
          }, 950);
        }

        if (isOnGreen()) {
          setSelectedClub('putter');
          hideAllClubUI();
          if (clubTogglePill) {
            clubTogglePill.textContent = '⛳ En el Green · Putter';
            clubTogglePill.classList.remove('hidden');
          }
        } else if (isInBunker()) {
          setSelectedClub('iron');
          showClubSelector(true);
          showCallout('🏖️ Trampa de arena · Solo Fierro (-60%)', 1300);
        } else {
          if (isWithinPuttRange()) setSelectedClub('putter');
          else syncBunkerClubLock();
          showClubSelector(true);
        }
        renderHoleUI();
      }
    }

    const spd = Math.hypot(ball.vx, ball.vz);
    const dCup = Math.hypot(ball.x - cupPos.x, ball.z - cupPos.z);
    if (dCup < 0.23 && Math.abs(ball.y - (cupPos.y + 0.12)) < 0.32 && spd < 0.155) {
      completeHole3D();
      return;
    }

    updateBallVisuals();
  }

  function updateBallVisuals() {
    if (!ballMesh || !shadowMesh) return;
    ballMesh.position.set(ball.x, ball.y, ball.z);
    const tile = worldToTile(ball.x, ball.z);
    shadowMesh.position.set(ball.x, tile.h + 0.035, ball.z);
  }

  function handleHazard3D(type, customCallout = '') {
    spawn3DParticles(ball.x, ball.y, ball.z, type === 'W' ? 0x60a5fa : 0xfecaca, 14);
    holeStrokes++;
    ball.x = ball.lastSafeX;
    ball.y = ball.lastSafeY;
    ball.z = ball.lastSafeZ;
    ball.vx = 0; ball.vy = 0; ball.vz = 0;
    ball.moving = false;
    ball.inAir = false;
    ballOnFire = false;
    finishCurrentShotSample();
    strokesNumEl.textContent = String(holeStrokes);
    updateBallVisuals();
    startShotCameraPan(false);
    syncBunkerClubLock();
    showClubSelector(!isOnGreen());
    renderHoleUI();
    showCallout(
      customCallout || (
        type === 'W'
          ? '💧 ¡Al agua! +1 golpe'
          : type === 'C'
            ? '🚗 ¡Calle / Coches! Out of Bounds (+1 golpe)'
            : '🚩 ¡Out of Bounds! +1 golpe'
      ),
      customCallout ? 2100 : 1400
    );
  }

  function completeHole3D() {
    const meta = getActiveHoles()[currentHoleIdx];
    ball.x = cupPos.x;
    ball.y = cupPos.y;
    ball.z = cupPos.z;
    ball.vx = 0; ball.vy = 0; ball.vz = 0;
    ball.moving = false;
    ball.inAir = false;
    finishCurrentShotSample();
    updateBallVisuals();

    // Guardar jugada grabada de este hoyo para poder retar por WhatsApp
    recordedHoles[meta.num] = {
      h: meta.num,
      s: holeStrokes,
      t: currentHoleShotLog.slice()
    };

    currentRoundScores[currentHoleIdx] = holeStrokes;
    const recs = loadRecords();
    const me = getOrCreateUserRecord(recs);
    const prevBest = me.holes[meta.num];
    const isNewRecord = typeof prevBest !== 'number' || holeStrokes < prevBest;
    if (isNewRecord) {
      me.holes[meta.num] = holeStrokes;
      me.updatedAt = Date.now();
    }
    // Si el jugador completó los 18 hoyos, guardar oficialmente su mejor score de 18 hoyos en el Top 5!
    const all18Stats = calcBestTotalScore(me);
    if (all18Stats.played === 18) {
      const roundSum = currentRoundScores.every((s) => typeof s === 'number')
        ? currentRoundScores.reduce((a, b) => a + b, 0)
        : all18Stats.total;
      if (typeof me.best18 !== 'number' || roundSum < me.best18) {
        me.best18 = roundSum;
      }
    }
    saveRecords(recs);
    // Guardar y sincronizar el score en la nube global para que todos los usuarios vean quién ha jugado y su score!
    pushMyScoreToGlobal(me);

    spawn3DParticles(cupPos.x, cupPos.y + 0.2, cupPos.z, 0xfde047, 22);
    renderHoleUI();

    const diff = holeStrokes - meta.par;
    // Racha: 2 birdies (o mejores) seguidos O 3 pares seguidos activan +10% potencia con fuego en el siguiente Driver
    if (diff <= -1) {
      consecutiveBirdies++;
      consecutivePars = 0;
    } else if (diff === 0) {
      consecutivePars++;
      consecutiveBirdies = 0;
    } else {
      consecutiveBirdies = 0;
      consecutivePars = 0;
    }

    let streakMsg = '';
    if (consecutiveBirdies >= 2) {
      fireDriveReady = true;
      streakMsg = ' · 🔥 ¡2 BIRDIES! +10% Driver';
      consecutiveBirdies = 0;
    } else if (consecutivePars >= 3) {
      fireDriveReady = true;
      streakMsg = ' · 🔥 ¡3 PARES! +10% Driver';
      consecutivePars = 0;
    }

    let label = `Hoyo ${meta.num}: ${holeStrokes}`;
    if (holeStrokes === 1) label = '⭐ ¡HOYO EN UNO!';
    else if (diff <= -2) label = '🦅 ¡EAGLE!';
    else if (diff === -1) label = '🐦 ¡BIRDIE!';
    else if (diff === 0) label = '⛳ ¡PAR!';
    else if (diff === 1) label = 'Bogey (+1)';
    if (isNewRecord) label += ' · ¡RÉCORD!';
    if (streakMsg) label += streakMsg;

    if (activeChallenge) {
      const hData = getActiveChallengeHoleData(meta.num);
      if (hData) {
        activeChallenge.myScores[meta.num] = holeStrokes;
        let chResultMsg = '';
        if (holeStrokes < hData.s) {
          activeChallenge.wins++;
          chResultMsg = `🏆 ¡GANASTE EL HOYO! (Tú ${holeStrokes} vs ${activeChallenge.name} ${hData.s})`;
        } else if (holeStrokes > hData.s) {
          activeChallenge.losses++;
          chResultMsg = `😤 ${activeChallenge.name} te ganó el hoyo (Tú ${holeStrokes} vs ${hData.s})`;
        } else {
          activeChallenge.ties++;
          chResultMsg = `🤝 ¡HOYO EMPATADO! (Ambos: ${holeStrokes})`;
        }
        renderChallengeBanner();
        showCallout(chResultMsg, 2400);

        setTimeout(() => {
          activeChallenge.idx++;
          if (activeChallenge.idx < activeChallenge.holes.length) {
            const nextH = activeChallenge.holes[activeChallenge.idx].h;
            loadHole(nextH - 1);
          } else {
            openChallengeResultModal();
          }
        }, 2100);
        return;
      }
    }

    showCallout(label, streakMsg ? 2000 : 1500);

    setTimeout(() => {
      if (currentHoleIdx < 17) {
        loadHole(currentHoleIdx + 1);
      } else {
        openWinModal3D();
      }
    }, 1450);
  }

  function openWinModal3D() {
    const recs = loadRecords();
    const me = getOrCreateUserRecord(recs);
    const stats = calcBestTotalScore(me);
    const stars = calcTotalStars(me);
    const diff = stats.total - stats.parSum;
    const diffStr = diff === 0 ? 'E' : diff > 0 ? `+${diff}` : String(diff);

    winSpotlight.innerHTML = `
      <span class="winner-spotlight-badge">⛳ ${getCourseLabel().toUpperCase()} · 18 HOYOS COMPLETOS</span>
      <div class="winner-spotlight-name">${stats.total} Golpes (${diffStr})</div>
      <div class="winner-spotlight-stats">${window.GolfApp.escapeHtml(me.name)} · ${stars} ★ estrellas</div>
    `;

    winGrid.innerHTML = getActiveHoles().map((m) => {
      const sc = me.holes[m.num];
      return `
        <div class="cafe-win-badge">
          <span>H${m.num}</span>
          <strong>${typeof sc === 'number' ? sc : '—'}</strong>
        </div>
      `;
    }).join('');

    window.GolfApp.openModal('cafe-win-modal');
  }

  async function shareRecordWhatsApp() {
    const recs = loadRecords();
    const me = getOrCreateUserRecord(recs);
    const stats = calcBestTotalScore(me);
    const stars = calcTotalStars(me);
    const diff = stats.total - stats.parSum;
    const diffStr = stats.played === 0 ? '—' : diff === 0 ? 'E' : diff > 0 ? `+${diff}` : String(diff);
    const cleanUrl = await shortenUrlForWhatsApp(buildShareRecordUrl());

    const text = [
      '⛳ *Golf Reyes del Molino — Café Golf 3D (El Molino)*',
      `🏆 Récord de *${me.name}*: *${stats.total} golpes (${diffStr})* en ${stats.played}/18 hoyos · ${stars} ★`,
      '',
      'Abre este link para cargar mi récord en tu tabla y tratar de ganarme:',
      cleanUrl
    ].join('\n');
    const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    const w = window.open(waUrl, '_blank', 'noopener');
    if (!w) window.location.href = waUrl;
  }

  // Transparencia inteligente: si un árbol o piedra tapa la bola desde la cámara (o está muy cerca), se vuelve semitransparente
  function updateObstacleTransparency() {
    if (!camera) return;
    const camPos = camera.position;
    const bx = ball.x, by = ball.y + 0.15, bz = ball.z;
    const vx = bx - camPos.x;
    const vy = by - camPos.y;
    const vz = bz - camPos.z;
    const segLenSq = vx * vx + vy * vy + vz * vz || 1;

    const allObs = [...treeObstacles, ...rockObstacles];
    for (const obs of allObs) {
      if (!obs.mats) continue;
      const distBall = Math.hypot(obs.x - bx, obs.z - bz);

      // Distancia del obstáculo al rayo cámara -> bola
      const ox = obs.x - camPos.x;
      const oy = (obs.y || 0.9) - camPos.y;
      const oz = obs.z - camPos.z;
      let t = (ox * vx + oy * vy + oz * vz) / segLenSq;
      let blocking = false;
      if (t > 0.05 && t < 1.02) {
        const px = camPos.x + vx * t;
        const py = camPos.y + vy * t;
        const pz = camPos.z + vz * t;
        const rayDist = Math.hypot(obs.x - px, (obs.y || 0.9) - py, obs.z - pz);
        if (rayDist < 1.35) blocking = true;
      }

      const shouldFade = blocking || distBall < 1.95;
      const targetOpacity = shouldFade ? 0.28 : 1.0;

      for (const m of obs.mats) {
        const nextOp = m.opacity + (targetOpacity - m.opacity) * 0.18;
        m.transparent = nextOp < 0.98;
        m.opacity = nextOp;
        m.depthWrite = nextOp >= 0.98;
      }
    }
  }

  // ==================== LOOP 3D ====================
  function animate3D() {
    stepPhysics3D();
    updateObstacleTransparency();

    // Velocidad de oscilación dinámica: en Driver se mueve más vivo si estiras más; si regresas a la bola se oculta la trayectoria (cancelar tiro)
    if (dragState.mode === 'shoot' && !ball.moving) {
      const bScreen = getBallScreenPos();
      const distToBallNow = Math.hypot(dragState.curX - bScreen.x, dragState.curY - bScreen.y);
      const base = getShotDirectionFromDrag(
        dragState.curX - dragState.startX,
        dragState.curY - dragState.startY
      );
      if (distToBallNow < 36 || base.power < 0.15) {
        hideAimPreview();
      } else {
        if (selectedClub === 'driver') {
          swayPhase += 0.02 + Math.pow(base.power, 1.5) * 0.095;
        } else if (selectedClub === 'iron') {
          swayPhase += 0.018 + base.power * 0.032;
        }
        const swayed = applyAimSway(base.dirX, base.dirZ, base.power);
        updateAimPreview(swayed.dirX, swayed.dirZ, base.power);
      }
    } else {
      swayPhase += 0.03;
    }

    if (renderer && scene && camera) {
      renderer.render(scene, camera);
    }
    animId = requestAnimationFrame(animate3D);
  }

  function startLoop() {
    if (!animId) animId = requestAnimationFrame(animate3D);
  }

  function stopLoop() {
    if (animId) {
      cancelAnimationFrame(animId);
      animId = null;
    }
  }

  // ==================== CONTROLES 3D ====================
  function getBallScreenPos() {
    if (!camera || !canvas) return { x: 0, y: 0 };
    const v = new THREE.Vector3(ball.x, ball.y, ball.z).project(camera);
    const rect = canvas.getBoundingClientRect();
    return {
      x: rect.left + ((v.x + 1) / 2) * rect.width,
      y: rect.top + ((-v.y + 1) / 2) * rect.height
    };
  }

  if (canvas) {
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    canvas.addEventListener('pointerdown', (e) => {
      canvas.setPointerCapture(e.pointerId);
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (activePointers.size === 2) {
        const pts = [...activePointers.values()];
        dragState.mode = 'pinch';
        dragState.lastPinch = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        hideAimPreview();
        return;
      }

      const bScreen = getBallScreenPos();
      const distToBall = Math.hypot(e.clientX - bScreen.x, e.clientY - bScreen.y);

      if (e.button === 2 || interactMode === 'camera' || ball.moving || distToBall > 96) {
        dragState = { mode: 'orbit', startX: e.clientX, startY: e.clientY, curX: e.clientX, curY: e.clientY, lastPinch: 0 };
      } else {
        // Al estar a punto de golpear la bola, ocultar todas las opciones de bastón
        hideAllClubUI();
        dragState = { mode: 'shoot', startX: e.clientX, startY: e.clientY, curX: e.clientX, curY: e.clientY, lastPinch: 0 };
      }
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!activePointers.has(e.pointerId)) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (dragState.mode === 'pinch' && activePointers.size === 2) {
        camPanState.active = false;
        const pts = [...activePointers.values()];
        const d = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        const delta = dragState.lastPinch - d;
        camRadius += delta * 0.04;
        dragState.lastPinch = d;
        updateCameraTransform();
        return;
      }

      if (dragState.mode === 'orbit') {
        camPanState.active = false;
        const dx = e.clientX - dragState.curX;
        const dy = e.clientY - dragState.curY;
        camAzimuth += dx * 0.008;
        camPolar -= dy * 0.007;
        dragState.curX = e.clientX;
        dragState.curY = e.clientY;
        updateCameraTransform();
      } else if (dragState.mode === 'shoot') {
        dragState.curX = e.clientX;
        dragState.curY = e.clientY;
        const bScreen = getBallScreenPos();
        const distToBallNow = Math.hypot(dragState.curX - bScreen.x, dragState.curY - bScreen.y);
        const base = getShotDirectionFromDrag(
          dragState.curX - dragState.startX,
          dragState.curY - dragState.startY
        );
        if (distToBallNow < 36 || base.power < 0.15) {
          hideAimPreview();
        } else {
          const swayed = applyAimSway(base.dirX, base.dirZ, base.power);
          updateAimPreview(swayed.dirX, swayed.dirZ, base.power);
        }
      }
    });

    const endPointer = (e) => {
      activePointers.delete(e.pointerId);
      if (dragState.mode === 'shoot') {
        const bScreen = getBallScreenPos();
        const distToBallNow = Math.hypot(dragState.curX - bScreen.x, dragState.curY - bScreen.y);
        const base = getShotDirectionFromDrag(
          dragState.curX - dragState.startX,
          dragState.curY - dragState.startY
        );
        const swayed = applyAimSway(base.dirX, base.dirZ, base.power);
        hideAimPreview();
        // Si regresó el dedo/clic hacia la bola (o potencia muy baja), se cancela el tiro limpiamente!
        if (distToBallNow >= 36 && base.power >= 0.15) {
          shoot3D(swayed.dirX, swayed.dirZ, base.power);
        } else {
          // Tiro cancelado: volver a mostrar el botón discreto del bastón para volver a apuntar o mover cámara
          showClubSelector(false);
        }
      }
      if (activePointers.size === 0) {
        dragState.mode = null;
      }
    };

    canvas.addEventListener('pointerup', endPointer);
    canvas.addEventListener('pointercancel', endPointer);

    canvas.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        camRadius += e.deltaY * 0.014;
        updateCameraTransform();
      },
      { passive: false }
    );
  }

  window.addEventListener('resize', resize3D);

  // ==================== BOTONES UI ====================
  function launchCafeScreen(startHoleIdx = 0, courseId = null) {
    if (courseId === 'molino' || courseId === 'bosque') {
      currentCourseId = courseId;
    }
    window.GolfApp.showScreen('cafe');
    setTimeout(() => {
      initThree();
      resize3D();
      if (pendingChallengeFromUrl) {
        activeChallenge = pendingChallengeFromUrl;
        if (activeChallenge.course === 'bosque' || activeChallenge.course === 'molino') {
          currentCourseId = activeChallenge.course;
        }
        pendingChallengeFromUrl = null;
        const firstHole = activeChallenge.holes[0].h;
        loadHole(firstHole - 1);
      } else {
        loadHole(startHoleIdx);
      }
      startLoop();
      fetchGlobalRecords(true);
    }, 40);
  }

  // ==================== 📥 DESCARGA OFFLINE DE AMBOS CAMPOS (EL MOLINO + EL BOSQUE + MOTOR 3D) ====================
  const OFFLINE_FLAG_KEY = 'golf_reyes_molino_offline_ready_v122';
  const OFFLINE_CACHE_NAME = 'golf-reyes-molino-offline-v122';

  function refreshOfflineStatusUI() {
    if (!offlineStatusEl || !btnDownloadOffline) return;
    let savedAt = null;
    try { savedAt = localStorage.getItem(OFFLINE_FLAG_KEY); } catch {}
    if (savedAt) {
      offlineStatusEl.classList.add('ready');
      offlineStatusEl.textContent = `✅ ¡Campos descargados! El Molino y El Bosque listos para jugar sin internet (${savedAt}).`;
      btnDownloadOffline.classList.add('downloaded');
      btnDownloadOffline.textContent = '🔄 Actualizar descarga Offline (2 campos)';
    } else {
      offlineStatusEl.classList.remove('ready');
      offlineStatusEl.textContent = '✈️ ¿Vas a jugar sin señal o en avión? Descarga El Molino y El Bosque en tu celular:';
      btnDownloadOffline.classList.remove('downloaded');
      btnDownloadOffline.textContent = '📥 Descargar campos para jugar Offline (sin internet)';
    }
  }

  async function downloadCoursesForOffline() {
    if (!btnDownloadOffline || !offlineStatusEl) return;
    if (!('caches' in window)) {
      window.GolfApp.showToast('Tu navegador no permite caché offline');
      return;
    }
    btnDownloadOffline.disabled = true;
    const assetsToCache = [
      './',
      './index.html',
      './styles.css?v=100',
      './app.js?v=122',
      './chips.js?v=122',
      './skins.js?v=122',
      './club-steal.js?v=122',
      './rayitas.js?v=122',
      './el-bosque-holes.js?v=122',
      './cafe-golf.js?v=122',
      './manifest.json?v=89',
      './assets/icon-192.png?v=7',
      './assets/icon-512.png?v=7',
      'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js'
    ];
    try {
      const cache = await caches.open(OFFLINE_CACHE_NAME);
      let done = 0;
      for (const url of assetsToCache) {
        try {
          const isCrossOrigin = url.startsWith('http');
          const req = new Request(url, isCrossOrigin ? { mode: 'cors' } : { cache: 'reload' });
          const res = await fetch(req);
          if (res && (res.ok || res.type === 'opaque')) {
            await cache.put(url, res.clone());
          }
        } catch {
          // Intentar no-cors para CDN si falló cors
          if (url.startsWith('http')) {
            try {
              const res2 = await fetch(new Request(url, { mode: 'no-cors' }));
              if (res2) await cache.put(url, res2.clone());
            } catch {}
          }
        }
        done++;
        const pct = Math.round((done / assetsToCache.length) * 100);
        btnDownloadOffline.textContent = `⏳ Descargando campos y motor 3D... ${pct}%`;
      }
      const nowLabel = new Date().toLocaleDateString('es-MX', { day: '2-digit', month: 'short' });
      try { localStorage.setItem(OFFLINE_FLAG_KEY, nowLabel); } catch {}
      refreshOfflineStatusUI();
      window.GolfApp.showToast('✅ ¡El Molino y El Bosque listos para jugar sin internet!');
    } catch {
      offlineStatusEl.textContent = '⚠️ Conéctate a internet para completar la descarga de los campos.';
      btnDownloadOffline.textContent = '📥 Reintentar descarga Offline';
    } finally {
      btnDownloadOffline.disabled = false;
    }
  }

  if (btnDownloadOffline) {
    btnDownloadOffline.addEventListener('click', downloadCoursesForOffline);
  }

  if (btnOpenCafe) {
    btnOpenCafe.addEventListener('click', () => {
      const reg = window.GolfApp.validateUserRegistration();
      if (!reg) return;
      refreshOfflineStatusUI();
      window.GolfApp.openModal('cafe-course-modal');
    });
  }

  if (btnPickMolino) {
    btnPickMolino.addEventListener('click', () => {
      window.GolfApp.closeModal('cafe-course-modal');
      activeChallenge = null;
      currentRoundScores = new Array(18).fill(null);
      launchCafeScreen(0, 'molino');
    });
  }

  if (btnPickBosque) {
    btnPickBosque.addEventListener('click', () => {
      window.GolfApp.closeModal('cafe-course-modal');
      activeChallenge = null;
      currentRoundScores = new Array(18).fill(null);
      launchCafeScreen(0, 'bosque');
    });
  }

  // Si alguien abre un link de RETO (?reto=...), abrir DIRECTO en Café Golf en el hoyo retado (sin pasar por la pantalla de inicio!)
  if (pendingChallengeFromUrl) {
    window.GolfApp.showScreen('cafe');
    setTimeout(() => {
      launchCafeScreen(pendingChallengeFromUrl.holes[0].h - 1);
    }, 60);
  }

  if (btnChallenge) {
    btnChallenge.addEventListener('click', openChallengeShareModal);
  }
  if (btnWinChallenge) {
    btnWinChallenge.addEventListener('click', () => {
      window.GolfApp.closeModal('cafe-win-modal');
      openChallengeShareModal();
    });
  }
  if (btnGhostReplay) {
    btnGhostReplay.addEventListener('click', () => {
      if (!activeChallenge) return;
      const metaNow = EL_MOLINO_3D_HOLES[currentHoleIdx];
      startGhostReplayForHole(metaNow.num, -1);
      window.GolfApp.showToast(`👻 Repitiendo jugada de ${activeChallenge.name}...`);
    });
  }
  if (chPhoneInput) {
    chPhoneInput.addEventListener('change', () => {
      cachedShortChallengeUrl = null;
      const longUrl = buildChallengePayloadUrl();
      if (longUrl) {
        shortenUrlForWhatsApp(longUrl).then((shortUrl) => {
          cachedShortChallengeUrl = shortUrl;
        });
      }
    });
  }
  if (btnSendChallengeWa) {
    btnSendChallengeWa.addEventListener('click', async () => {
      let url = cachedShortChallengeUrl;
      if (!url) {
        const longUrl = buildChallengePayloadUrl();
        if (!longUrl) return;
        btnSendChallengeWa.textContent = '⏳ Generando link limpio...';
        url = await shortenUrlForWhatsApp(longUrl);
        cachedShortChallengeUrl = url;
        btnSendChallengeWa.textContent = '💬 Enviar Reto por WhatsApp (comparte app + tu jugada)';
      }
      const text = buildChallengeInviteText(url);
      const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
      const w = window.open(waUrl, '_blank', 'noopener');
      if (!w) window.location.href = waUrl;
    });
  }
  if (btnCopyChallenge) {
    btnCopyChallenge.addEventListener('click', async () => {
      let url = cachedShortChallengeUrl;
      if (!url) {
        const longUrl = buildChallengePayloadUrl();
        if (!longUrl) return;
        url = await shortenUrlForWhatsApp(longUrl);
        cachedShortChallengeUrl = url;
      }
      const text = buildChallengeInviteText(url);
      try {
        await navigator.clipboard.writeText(text);
        window.GolfApp.showToast('📋 Link limpio del reto copiado');
      } catch {
        window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      }
    });
  }
  if (btnChSendBoth) {
    btnChSendBoth.addEventListener('click', async () => {
      if (!activeChallenge) return;
      if (!cachedShortResultUrl) {
        const myName = getCurrentUserName();
        const rival = activeChallenge.name;
        let myTotal = 0;
        let rivalTotal = 0;
        for (const h of activeChallenge.holes) {
          const ms = activeChallenge.myScores[h.h];
          if (typeof ms === 'number') { myTotal += ms; rivalTotal += h.s; }
        }
        const resPayload = {
          id: activeChallenge.id || '',
          c: rival,
          o: myName,
          ct: rivalTotal,
          ot: myTotal,
          cw: activeChallenge.losses,
          ow: activeChallenge.wins,
          ti: activeChallenge.ties,
          r: activeChallenge.holes.map((h) => [h.h, activeChallenge.myScores[h.h] || 0, h.s])
        };
        const base = window.location.href.split('?')[0].split('#')[0];
        const longResUrl = `${base}?v=87&reto_res=${toBase64Url(JSON.stringify(resPayload))}`;
        cachedShortResultUrl = await shortenUrlForWhatsApp(longResUrl);
      }
      const text = buildFinalChallengeResultText();
      const rawPhone = activeChallenge.phone || '';
      const waPhone = rawPhone.length === 10 ? `52${rawPhone}` : rawPhone;
      const waUrl = waPhone
        ? `https://wa.me/${waPhone}?text=${encodeURIComponent(text)}`
        : `https://wa.me/?text=${encodeURIComponent(text)}`;
      const w = window.open(waUrl, '_blank', 'noopener');
      if (!w) window.location.href = waUrl;
    });
  }
  if (btnChRevenge) {
    btnChRevenge.addEventListener('click', () => {
      window.GolfApp.closeModal('cafe-challenge-result-modal');
      openChallengeShareModal();
    });
  }

  btnHome.addEventListener('click', () => {
    stopLoop();
    window.GolfApp.showScreen('cover');
  });

  btnPrev.addEventListener('click', () => loadHole((currentHoleIdx + 17) % 18));
  btnNext.addEventListener('click', () => loadHole((currentHoleIdx + 1) % 18));
  btnRetry.addEventListener('click', () => {
    loadHole(currentHoleIdx);
    window.GolfApp.showToast(`Hoyo ${currentHoleIdx + 1} reiniciado`);
  });

  btnZoomIn.addEventListener('click', () => {
    camRadius -= 2.2;
    updateCameraTransform();
  });

  btnZoomOut.addEventListener('click', () => {
    camRadius += 2.2;
    updateCameraTransform();
  });

  btnMode.addEventListener('click', () => {
    interactMode = interactMode === 'shoot' ? 'camera' : 'shoot';
    btnMode.textContent = interactMode === 'shoot' ? '🎯' : '🎥';
    btnMode.classList.toggle('active', interactMode === 'shoot');
    window.GolfApp.showToast(
      interactMode === 'shoot'
        ? 'Modo Tirar (arrastra desde la bola)'
        : 'Modo Cámara 3D (arrastra para girar y subir/bajar)'
    );
  });

  btnRanking.addEventListener('click', () => {
    renderRankingModal();
    window.GolfApp.openModal('cafe-ranking-modal');
    fetchGlobalRecords(true);
  });

  if (btnTop5) {
    btnTop5.addEventListener('click', () => {
      renderRankingModal();
      window.GolfApp.openModal('cafe-ranking-modal');
      fetchGlobalRecords(true);
    });
  }

  btnShareRecord.addEventListener('click', shareRecordWhatsApp);
  btnWa.addEventListener('click', shareRecordWhatsApp);

  btnReplay.addEventListener('click', () => {
    window.GolfApp.closeModal('cafe-win-modal');
    loadHole(0);
  });

  if (btnNewCourse) {
    btnNewCourse.textContent = '🏆 Ver Top 10 de Jugadores';
    btnNewCourse.addEventListener('click', () => {
      window.GolfApp.closeModal('cafe-win-modal');
      renderRankingModal();
      window.GolfApp.openModal('cafe-ranking-modal');
      fetchGlobalRecords(true);
    });
  }

  btnBackMenu.addEventListener('click', () => {
    window.GolfApp.closeModal('cafe-win-modal');
    stopLoop();
    window.GolfApp.showScreen('cover');
  });
})();
