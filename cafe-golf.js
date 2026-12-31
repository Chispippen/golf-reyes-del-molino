// Golf Reyes del Molino — Café Golf 3D (Club de Golf El Molino, León, Gto.)
// - Hoyos largos reales (incl. hoyos en forma de L con vacío '.' = Out of Bounds si cortas recto)
// - Desniveles y montañitas en el fairway ('1','2','3','V') con física real de pendiente (green 'P' plano)
// - Bola mate con hoyitos y Pinus torreyana 2x, árboles frondosos, agua azul intenso, -60% en arena, putt <3 cuadros

(() => {
  const RECORDS_KEY = 'golf_reyes_molino_cafe_records_v1';

  // 18 Hoyos 3D inspirados en Club de Golf El Molino (León, Gto.)
  // Leyenda extra: 'A' = Trampa de arena LEVANTADA | 's' = Trampa chiquita | 'L' = Fairway un piso abajo (-0.55)
  const EL_MOLINO_3D_HOLES = [
    {
      // Hoyo 1 (Par 4 · 416 yds): Trampas de arena LEVANTADAS ('A') justo donde cae el Driver y trampa levantada a la IZQUIERDA del green
      num: 1, par: 4, yards: 416, si: 17, zone: 'Par 4 · 416 yds',
      grid: [
        '..GGPPPGG..',
        '.AAGPPPGG..',
        '.AAGGGGGGG.',
        '..GGGGGGG..',
        '..G1AA1GG..',
        '..GAA1GGG..',
        '..G1AA1GG..',
        '..G1121GGT.',
        '..G1GGGGG..',
        '.TGGVGGGGG.',
        '.TGGG1GGGG.',
        '..GGGGGGGG.',
        '..GGBGGGGG.',
        '...GGGGGG..'
      ]
    },
    {
      // Hoyo 2 (Par 5 · 569 yds · EN FORMA DE L CON DESNIVEL DE 1 PISO ABAJO):
      // Salida y fairway alto ('2'/'1') con ~10 trampas chiquitas ('s') a la izquierda;
      // 2do tiro baja UN PISO ABAJO ('L') pegado a un lago largo tipo río ('W') por toda la izquierda hasta el green
      num: 2, par: 5, yards: 569, si: 9, zone: 'Par 5 · Desnivel y Río Izq.',
      grid: [
        'WWLSPPPGG....',
        'WWLSPPPGG....',
        'WWLLLLGGG....',
        'WWLLLLLGG....',
        'WWLLLLLGG....',
        'WWLLLLLGG....',
        '.WWLLLLLGG...',
        '.WWLLLLGG1...',
        '..WWss1221G..',
        '...sss1221G..',
        '...sss1221G..',
        '...ss12221G..',
        '....s1221GG..',
        '....G121GGG..',
        '....G11GGGG..',
        '....GBGGGGR..',
        '....GGGGGR...',
        '.....GGGG....'
      ]
    },
    {
      // Hoyo 3 (Par 4 · 325 yds): Fairway angosto entre río a la IZQUIERDA y lago a la DERECHA que cubre el green;
      // Trampas de arena atrás del green, agua rodeando el resto del green; SOLO se entra por el lado IZQUIERDO del green
      num: 3, par: 4, yards: 325, si: 11, zone: 'Par 4 · Río Izq. y Lago Der.',
      grid: [
        '.....SSSSSS..',
        '...GGSSPPPWW.',
        '..GGGGPPPPWW.',
        '.WGG11GWWWWW.',
        '.WGG12GWWWWW.',
        '.WG11GWWWWWW.',
        '.WG12GWWWWW..',
        '.WGG1GGWWWW..',
        '.WWGGGGWWW...',
        '.WWGG1GGW....',
        '..WWGGGGGG...',
        '...WGGGBGG...',
        '....GGGGGG...'
      ]
    },
    {
      // Hoyo 4 (Par 3 · 159 yds): Par 3 de un golpe con green un poco elevado (greenElev: 0.42)
      // y protegido por muchas trampas de arena alrededor (frente, derecha, izquierda y atrás)
      num: 4, par: 3, yards: 159, si: 15, zone: 'Par 3 · Green Alto y Trampas',
      greenElev: 0.42,
      grid: [
        '.GSSSSSG..',
        '.SSPPPSS..',
        '.ASPPPSA..',
        '.GGSASGG..',
        '.GG1SSAG..',
        '.G121SSG..',
        '.G1GGWWWW.',
        '.GGGGWWWW.',
        '.GGGBWWWW.',
        '..GGGGWW..'
      ]
    },
    {
      // Hoyo 5 (Par 4 · 441 yds · Hcp 1): Tee 3 pisos arriba ('H'), lago/río amplio a la IZQUIERDA,
      // calle con coches en sentido contrario a la DERECHA ('C' = OB), río cruzando antes del green y green 1 piso arriba
      num: 5, par: 4, yards: 441, si: 1, zone: 'Hcp 1 · 3 Pisos y Calle OB',
      teeElev: 1.5,
      greenElev: 0.55,
      grid: [
        'WWWGPPPGGGRCC',
        'WWWGPPPGGGRCC',
        'WWWGGGGGGGRCC',
        'WWWWWWWWWWWCC',
        'WWWWWWWWWWWCC',
        'WWWGG1GGGGRCC',
        'WWWGG121GGRCC',
        'WWWGG1GGGGRCC',
        'WWWGGGGGGGRCC',
        'WWWGG11GGGRCC',
        'WWGG1221GGRCC',
        'WWGG2332GGRCC',
        'WWGGHHHHGGRCC',
        'WWGGHBHHGGRCC',
        'WWGGHHHHGGRCC'
      ]
    },
    {
      // Hoyo 6 (Par 4 · 435 yds): Fairway muy angosto, río por TODA la izquierda hasta el green,
      // rough derecho en declive ('E') que regresa la bola al fairway, trampas solo a la derecha del green
      num: 6, par: 4, yards: 435, si: 7, zone: 'Par 4 · Río Izq. y Declive Der.',
      grid: [
        'WWGGPPPGSS.',
        'WWGGPPPGSS.',
        'WWGGG1GGEE.',
        'WWGGG1GEEE.',
        'WWGG1GGEEE.',
        'WWGG1GGEEE.',
        'WWGGG1GEEE.',
        'WWGG1GGEEE.',
        'WWGG1GGEEE.',
        'WWGGG1GEEE.',
        'WWGG1GGEE..',
        'WWGGGGGG...',
        'WWGGBGGG...',
        'WWGGGGGG...'
      ]
    },
    {
      // Hoyo 7 (Par 4 · 415 yds · Hcp 3): Tee 1 piso arriba ('U'), Driver protegido por trampas izq. y der.,
      // green MUY PEQUEÑO con trampas SOLO atrás del green
      num: 7, par: 4, yards: 415, si: 3, zone: 'Hcp 3 · Green Pequeño',
      teeElev: 0.55,
      greenScale: 0.58,
      grid: [
        '..GSSSSSG..',
        '..GSSSSSG..',
        '...GGPGG...',
        '...GGPGG...',
        '..GGG1GGG..',
        '.GG121GGG..',
        '.SSG11GSS..',
        '.AAG12GAA..',
        '.SSG11GSS..',
        '..GG1GGGG..',
        '..GGGGGGG..',
        '..GUUUUGG..',
        '..GUUBUGG..',
        '..GUUUUGG..'
      ]
    },
    {
      // Hoyo 8 (Par 3 · 185 yds): Par 3 de 1 golpe cruzando un río antes del green,
      // y GREEN DE DOS PISOS ('Q' piso alto atrás + 'P' piso bajo adelante)
      num: 8, par: 3, yards: 185, si: 5, zone: 'Par 3 · Río y Green 2 Pisos',
      twoTierGreen: true,
      grid: [
        '.GGQQQQGG.',
        '.GGQQQQGG.',
        '.GGPPPPGG.',
        '.GGPPPPGG.',
        'WWWWWWWWWW',
        'WWWWWWWWWW',
        '.GG1111GG.',
        '.GGGGGGGG.',
        '.GGGBGGGG.',
        '..GGGGGG..'
      ]
    },
    {
      // Hoyo 9 (Par 5 · 513 yds · UNO DE LOS MÁS LARGOS): 3 golpes (o 2 drivers perfectos),
      // río por TODA la izquierda, rough derecho muy inclinado ('E') hacia el fairway,
      // y zona de driver con río izquierda + muchas trampas de arena a la derecha
      num: 9, par: 5, yards: 513, si: 13, zone: 'Par 5 Largo · Río y Declive',
      grid: [
        'WWGGPPPGGEE.',
        'WWGGPPPGGEE.',
        'WWGGG1GGGEE.',
        'WWGG121GGEE.',
        'WWGG11GGEEE.',
        'WWGGG1GGEEE.',
        'WWGG12GGEEE.',
        'WWGG11GGEEE.',
        'WWGG1GGSSAE.',
        'WWGG1GGSSAE.',
        'WWGG12GSSAE.',
        'WWGG11GSSAE.',
        'WWGG1GGSSAE.',
        'WWGG1GGGEEE.',
        'WWGG12GGEEE.',
        'WWGG11GGEEE.',
        'WWGGGGGGEE..',
        'WWGGGGGGG...',
        'WWGGBGGGG...',
        'WWGGGGGG....'
      ]
    },
    {
      // Hoyo 10 (Par 4 · 392 yds · Hcp 6 · DE LOS MÁS COMPLICADOS): Tee 3 pisos arriba ('H'),
      // acantilados OB a la IZQUIERDA ('.' + 'K'), caída angosta con trampa chiquita ('s'),
      // rough derecho muy inclinado ('E') hacia el fairway, green con acantilado + 1 trampa izq. y 1 trampa der.
      num: 10, par: 4, yards: 392, si: 6, zone: 'Hcp 6 · Acantilado 3 Pisos',
      teeElev: 1.5,
      grid: [
        '.KSPPPSG.....',
        '.KSPPPSGE....',
        '..KGG1GGE....',
        '..KG1sGGEE...',
        '...KG1GGEE...',
        '...KGG1GEEE..',
        '....KG1GEEE..',
        '....KGG1GEE..',
        '....KG121GE..',
        '....KG232GE..',
        '....KHHHHG...',
        '....KHHBHG...',
        '....KHHHHG...'
      ]
    },
    {
      // Hoyo 11 (Par 5 · 559 yds): Salida derecha con trampas; 2do tiro con 2 rutas:
      // cruzar el acantilado con agua ('K'/'W') hacia el fairway izquierdo, o irse derecho por pasillo entre MUCHAS trampas;
      // Green MUY LARGO Y ANGOSTO
      num: 11, par: 5, yards: 559, si: 12, zone: 'Par 5 · 2 Rutas y Green Largo',
      greenScaleX: 0.56,
      greenScaleZ: 1.65,
      grid: [
        '...GGPPGG......',
        '...GGPPGG......',
        '...GGPPGG......',
        '...GGPPGG......',
        '..GG11GGG......',
        '.GGG1KWWGS1SG..',
        '.GGG1KWWGSAAG..',
        '.GGG1KWWGS1SG..',
        '..GGGKWWGSAAG..',
        '....KKWWGS1SG..',
        '.....KWWGS1SG..',
        '.....KWWG11GG..',
        '......KWG121G..',
        '......KGS11SG..',
        '......KGG1GGG..',
        '......KGGGGGG..',
        '......KGGBGGG..',
        '.......GGGGG...'
      ]
    },
    {
      // Hoyo 12 (Par 3 · 165 yds · SUBIDA Y GREEN DE 3 PISOS):
      // Subida fuerte (si te quedas corto, la bola rueda hacia atrás), MUCHÍSIMAS trampas a la izquierda,
      // y GREEN DE 3 PISOS: 1ro abajo ('P'), 2do en medio ('Q'), 3ro hasta arriba ('Z', complicado llegar)
      num: 12, par: 3, yards: 165, si: 18, zone: 'Par 3 · Subida y Green 3 Pisos',
      greenElev: 0.95,
      twoTierGreen: true,
      grid: [
        '.SSZZZZZGG.',
        '.SSZZZZZGG.',
        '.ASQQQQQGG.',
        '.SSQQQQQGG.',
        '.ASPPPPPGG.',
        '.SSPPPPPGG.',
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
      // Hoyo 13 (Par 5 · 575 yds · MUCHO VIENTO EN CONTRA):
      // Viento fuerte en contra (24-29 km/h) que obliga a llegar en 3 golpes, trampas a la IZQUIERDA en 1ro y 2do tiro
      num: 13, par: 5, yards: 575, si: 14, zone: 'Par 5 · Viento Fuerte en Contra',
      headwindKmh: 24,
      grid: [
        '...GGPPPGG..',
        '...GGPPPGG..',
        '...GG11GGG..',
        '..SSG121GG..',
        '..SSG11GGG..',
        '..ASG121GG..',
        '..SSG11GGG..',
        '..GGG121GG..',
        '..GGG11GGG..',
        '..GGG1GGGG..',
        '..SSG121GG..',
        '..ASG11GGG..',
        '..SSG121GG..',
        '..GGG11GGG..',
        '..GGG1GGGG..',
        '..GGGGGGGG..',
        '..GGGBGGGG..',
        '...GGGGGG...'
      ]
    },
    {
      // Hoyo 14 (Par 4 · 455 yds · Hcp 2 · BAJADA IMPRESIONANTE):
      // Bajada completa (tee muy alto), río antes del green (Driver largo llega al río), lago grande a la derecha,
      // fairway angosto (1 trampa izq. y 3 trampas der.), green ondulado protegido con trampas izq. y der.
      num: 14, par: 4, yards: 455, si: 2, zone: 'Hcp 2 · Gran Bajada y Río',
      teeElev: 1.85,
      wavyGreen: true,
      grid: [
        '..SPPPPS.....',
        '..SPPPPS.....',
        '..GGGGGG.....',
        '.WWWWWWWWWW..',
        '.LLLLLGGWWWW.',
        '.LLsGGsGWWWW.',
        '.LLLG1sGWWWW.',
        '.LLGG1sGWWWW.',
        '.GG111GGWWWW.',
        '.GG222GGWWW..',
        '.GG333GGWW...',
        '.GHHHHHGG....',
        '.GHHBHHGG....',
        '.GHHHHHGG....'
      ]
    },
    {
      // Hoyo 15 (Par 4 · 420 yds · Hcp 4 · MUY COMPLICADO):
      // Río continuo por TODA la izquierda hasta lago más grande junto al green, fairway muy angosto,
      // muchos desniveles + rough inclinado a la derecha ('E') que baja la bola al fairway,
      // green MUY ANGOSTO y 1 piso arriba (greenElev: 0.55)
      num: 15, par: 4, yards: 420, si: 4, zone: 'Hcp 4 · Río, Lago y Green Alto',
      greenElev: 0.55,
      greenScaleX: 0.52,
      greenScaleZ: 1.15,
      grid: [
        'WWWWPPGGEE..',
        'WWWWPPGGEE..',
        'WWWWGG1GEE..',
        'WWWGG12GEEE.',
        'WWGG121GEEE.',
        'WWGG212GEEE.',
        'WWGG121GEEE.',
        'WWGG212GEEE.',
        'WWGG121GEEE.',
        'WWGG11GGEE..',
        'WWGG1GGGEE..',
        'WWGGGGGGEE..',
        'WWGGBGGGG...',
        'WWGGGGGG....'
      ]
    },
    {
      // Hoyo 16 (Par 3 · 179 yds): Salida 3 pisos arriba ('H'), cruzas un río con Driver perfecto de 1 golpe,
      // y trampa de arena MUY GRANDE y ondulada del lado izquierdo
      num: 16, par: 3, yards: 179, si: 16, zone: 'Par 3 · 3 Pisos y Gran Trampa',
      teeElev: 1.50,
      grid: [
        '.SSGPPPG..',
        'ASSSPPPG..',
        'SASS1GGG..',
        '.ASSSGGG..',
        '..SSGGGG..',
        'WWWWWWWWWW',
        'WWWWWWWWWW',
        'WWWWWWWWWW',
        '.G333333G.',
        '.GHHHHHHG.',
        '.GHHBHHHG.',
        '..GHHHHG..'
      ]
    },
    {
      // Hoyo 17 (Par 4 · 455 yds · BAJADA DE 4-5 PISOS):
      // Salida protegida con OB ('.') + trampa a la IZQUIERDA y MONTAÑA ('M'/'K') a la DERECHA;
      // 2do tiro con bajada brutal de ~5 pisos ('D'->'H'->'3'->'2'->'1'->'L') que ayuda a que la bola ruede hasta el green;
      // Green abajo con trampas a la IZQUIERDA y ACANTILADO OB atrás del green ('.' + 'K')
      num: 17, par: 4, yards: 455, si: 8, zone: 'Par 4 · Bajada 5 Pisos y Acantilado',
      teeElev: 2.35,
      greenElev: -0.52,
      grid: [
        '............',
        '...KKKKKK...',
        '..SSPPPPG...',
        '..SSPPPPG...',
        '..GGLLLLG...',
        '..GLLLLLG...',
        '..G11111G...',
        '..G22222G...',
        '..G33333GM..',
        '..GHHHHHGM..',
        '..SDDDDDGM..',
        '..SDDDDDGKM.',
        '..SDDDDDGKM.',
        '...DDDDDGKM.',
        '...DDDDDGKM.',
        '...DDBDDGM..',
        '....DDDDG...'
      ]
    },
    {
      // Hoyo 18 (Par 4 · 397 yds · CIERRE ESPECTACULAR):
      // Tee ~7 pisos arriba ('F') cruzando un río y acantilado a la IZQUIERDA;
      // Fairway muy angosto con acantilado de piedras ('K') a la izquierda donde rebota la bola;
      // 2do tiro cruza otro río justo enfrente del green; Green protegido por enorme trampa en U atrás y lados
      num: 18, par: 4, yards: 397, si: 10, zone: 'Cierre · 7 Pisos y Bunker en U',
      teeElev: 3.15,
      grid: [
        '..SSSSSSSS..',
        '.SSASSSASS..',
        '.SSPPPPSS...',
        '.SSPPPPSS...',
        '.WWWWWWWWWW.',
        '.WWWWWWWWWW.',
        '..KGG1GG....',
        '..KGG12G....',
        '..KG11GG....',
        '..KGG1GG....',
        '..KGGGGG....',
        '.WWWWWWWWWW.',
        '.WWWWWWWWWW.',
        '...GFFFFG...',
        '...GFBFGG...',
        '...GFFFFG...'
      ]
    }
  ];

  // ==================== DOM ====================
  const btnOpenCafe = document.getElementById('btn-coffee-golf');
  const btnHome = document.getElementById('cafe-btn-home');
  const btnPrev = document.getElementById('cafe-btn-prev');
  const btnNext = document.getElementById('cafe-btn-next');
  const holeDotsEl = document.getElementById('cafe-hole-dots');
  const btnRanking = document.getElementById('cafe-btn-ranking');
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
  const btnReplay = document.getElementById('cafe-btn-replay');
  const btnNewCourse = document.getElementById('cafe-btn-new-course');
  const btnBackMenu = document.getElementById('cafe-btn-back-menu');

  // ==================== RÉCORDS Y RANKING ====================
  function loadRecords() {
    try {
      const raw = localStorage.getItem(RECORDS_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveRecords(recs) {
    try {
      localStorage.setItem(RECORDS_KEY, JSON.stringify(recs));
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
    let sum = 0;
    for (let i = 0; i < 18; i++) {
      const sc = userRec.holes[i + 1];
      if (typeof sc === 'number') sum += calcStarsForHole(sc, EL_MOLINO_3D_HOLES[i].par);
    }
    return sum;
  }

  function calcBestTotalScore(userRec) {
    if (!userRec || !userRec.holes) return { played: 0, total: 0, parSum: 0 };
    let played = 0, total = 0, parSum = 0;
    for (let i = 0; i < 18; i++) {
      const sc = userRec.holes[i + 1];
      if (typeof sc === 'number') {
        played++;
        total += sc;
        parSum += EL_MOLINO_3D_HOLES[i].par;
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

    const list = Object.values(recs)
      .map((r) => {
        const stats = calcBestTotalScore(r);
        const stars = calcTotalStars(r);
        const diff = stats.total - stats.parSum;
        return { ...r, ...stats, stars, diff };
      })
      .sort((a, b) => {
        if (b.played !== a.played) return b.played - a.played;
        if (a.played > 0 && a.total !== b.total) return a.total - b.total;
        return b.stars - a.stars;
      });

    rankingListEl.innerHTML = '';
    list.forEach((item, idx) => {
      const diffStr = item.played === 0 ? '—' : item.diff === 0 ? 'E' : item.diff > 0 ? `+${item.diff}` : String(item.diff);
      const card = document.createElement('div');
      card.className = 'summary-card';
      card.innerHTML = `
        <div>
          <div class="summary-name">${idx + 1}. ${window.GolfApp.escapeHtml(item.name)}</div>
          <div class="summary-sub">${item.played}/18 hoyos · ${item.stars} ★ estrellas</div>
        </div>
        <div class="summary-balance ${item.played > 0 && item.diff <= 0 ? 'pos' : ''}">
          ${item.played > 0 ? `${item.total} (${diffStr})` : 'Sin jugar'}
        </div>
      `;
      rankingListEl.appendChild(card);
    });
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
  let roadCars = [];      // Coches animados en sentido contrario (Hoyo 5)
  let cupPos = { x: 0, y: 0, z: 0 };
  let teePos = { x: 0, y: 0, z: 0 };
  let treeObstacles = [];
  let rockObstacles = [];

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
    const ballGeo = new THREE.SphereGeometry(0.19, 28, 24);
    const ballMat = new THREE.MeshStandardMaterial({
      map: colorTex,
      bumpMap: bumpTex,
      bumpScale: 0.035,
      roughness: 0.82,
      metalness: 0.0
    });
    ballMesh = new THREE.Mesh(ballGeo, ballMat);
    ballMesh.castShadow = true;
    scene.add(ballMesh);

    const shGeo = new THREE.CircleGeometry(0.21, 16);
    const shMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.28, depthWrite: false });
    shadowMesh = new THREE.Mesh(shGeo, shMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    scene.add(shadowMesh);

    // Línea de puntos 3D (esferas brillantes) para mostrar la trayectoria parabólica real antes de soltar el tiro
    aimDots = [];
    const dotGeo = new THREE.SphereGeometry(0.115, 10, 10);
    for (let i = 0; i < 24; i++) {
      const t = i / 23;
      const dotMat = new THREE.MeshBasicMaterial({
        color: i === 23 ? 0xfde047 : 0xffffff,
        transparent: true,
        opacity: 0.95 - t * 0.25
      });
      const dot = new THREE.Mesh(dotGeo, dotMat);
      dot.visible = false;
      scene.add(dot);
      aimDots.push(dot);
    }

    const lineGeo = new THREE.BufferGeometry();
    const lineMat = new THREE.LineDashedMaterial({ color: 0xffffff, dashSize: 0.24, gapSize: 0.14, transparent: true, opacity: 0.35 });
    aimLine = new THREE.Line(lineGeo, lineMat);
    aimLine.visible = false;
    scene.add(aimLine);

    const ringGeo = new THREE.RingGeometry(0.28, 0.42, 24);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xfde047, side: THREE.DoubleSide });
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
    if (ch === 'F') return 3.15;   // Tee espectacular 7 pisos arriba (Hoyo 18)
    if (ch === 'M') return 2.85;   // Montaña lateral alta (Hoyo 17)
    if (ch === 'D') return 2.35;   // Meseta muy alta 4-5 pisos arriba (Hoyo 17)
    if (ch === 'H') return 1.50;   // Tee / plataforma 3 pisos arriba (Hoyos 5, 10, 16, 17)
    if (ch === 'U') return 0.55;   // Tee / plataforma 1 piso arriba (Hoyo 7)
    if (ch === 'E') return 0.88;   // Rough en pendiente marcada hacia el fairway (Hoyos 6 y 9)
    if (ch === '1') return 0.26;
    if (ch === '2') return 0.56;
    if (ch === '3') return 0.88;
    if (ch === 'A') return 0.48;   // Trampa de arena LEVANTADA
    if (ch === 'L') return -0.52;  // Fairway un piso abajo (como Hoyo 2)
    if (ch === 'V') return -0.18;
    if (ch === 'S' || ch === 's') return -0.05;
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
        // Green de 2 o 3 pisos: 'P' piso 1, 'Q' piso 2, 'Z' piso 3 con transiciones inclinadas entre pisos
        if (touchesZ && touchesQ) {
          row.push(currentGreenElev + 0.61);
        } else if (touchesZ) {
          row.push(currentGreenElev + 0.80);
        } else if (touchesP && touchesQ) {
          row.push(currentGreenElev + 0.21);
        } else if (touchesQ) {
          row.push(currentGreenElev + 0.42);
        } else if (touchesP) {
          const wave = currentWavyGreen ? Math.sin(vr * 1.45 + vc * 1.15) * 0.13 : 0;
          row.push(currentGreenElev + wave);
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
    // Trampas de arena (normal 'S', levantada 'A', chiquita 's', o borde ampliado) cuentan como 'S'
    if (ch === 'S' || ch === 'A' || ch === 's') {
      return { type: 'S', h, r, c };
    }
    if (ch !== 'P' && ch !== 'W' && ch !== 'C' && isPointInEnlargedSand(x, z)) {
      return { type: 'S', h, r, c };
    }
    return { type: ch, h, r, c };
  }

  function getSmoothHeight(x, z) {
    const t = worldToTile(x, z);
    if (t.type === 'P' && !currentTwoTier && !currentWavyGreen) return currentGreenElev;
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
    sandCenters = [];
    roadCars = [];
    flagMesh = null;

    const meta = EL_MOLINO_3D_HOLES[idx];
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

      // Top (2 triángulos: NW-SW-SE y NW-SE-NE)
      const positions = new Float32Array([
        x0, hNW, z0,  x0, hSW, z1,  x1, hSE, z1,
        x0, hNW, z0,  x1, hSE, z1,  x1, hNE, z0
      ]);
      const topGeo = new THREE.BufferGeometry();
      topGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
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
    const matRoughTuft = new THREE.MeshStandardMaterial({ color: 0x3d8b27, roughness: 0.85, flatShading: true });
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
          continue;
        }

        const hNW = vertexHeights[r][c];
        const hNE = vertexHeights[r][c + 1];
        const hSW = vertexHeights[r + 1][c];
        const hSE = vertexHeights[r + 1][c + 1];
        const extraH = (hNW + hNE + hSW + hSE) * 0.25;
        const slabBottom = -1.15;

        let topColor = checker ? 0x87d446 : 0x72c23c;
        const isSandTile = ch === 'S' || ch === 'A' || ch === 's';
        if (ch === 'P') topColor = 0x9ce755;
        else if (ch === 'Q') topColor = 0xa8f062;
        else if (ch === 'Z') topColor = 0xb4f86d;
        else if (ch === 'H' || ch === 'U' || ch === 'D' || ch === 'F') topColor = checker ? 0x9ee258 : 0x89d14a;
        else if (ch === 'M') topColor = checker ? 0x5d6e3f : 0x4f5f35;
        else if (ch === '1') topColor = checker ? 0x8fd94c : 0x7ac740;
        else if (ch === '2' || ch === '3') topColor = checker ? 0x97df54 : 0x82cd47;
        else if (ch === 'L') topColor = checker ? 0x6fb83b : 0x5ea831;
        else if (ch === 'V') topColor = checker ? 0x74be3e : 0x64ae33;
        else if (ch === 'R' || ch === 'E') topColor = checker ? 0x5ea432 : 0x51942a;
        else if (isSandTile) topColor = 0xf4df8c;
        else if (ch === 'C') topColor = 0x334155;
        else if (ch === 'T' || ch === 'K') topColor = 0x6f4d2d;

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
          isSandTile ? matSand : ch === 'C' ? matRoad : ch === 'T' || ch === 'K' ? matTreeDirt : topMat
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

        // Trampas de arena: 'S' (grande), 'A' (levantada grande), 's' (chiquita estilo Hoyo 2)
        if (isSandTile) {
          const sandR = ch === 's' ? TILE_SIZE * 0.44 : TILE_SIZE * 0.84;
          sandCenters.push({ x, z, r: sandR * 0.92 });
          const sandDiskGeo = new THREE.CylinderGeometry(sandR, sandR * 0.92, ch === 'A' ? 0.14 : 0.06, 16);
          const sandDisk = new THREE.Mesh(sandDiskGeo, matSand);
          sandDisk.position.set(x, extraH + (ch === 'A' ? 0.06 : 0.015), z);
          sandDisk.scale.set(1.12, 1, 0.95);
          sandDisk.rotation.y = (r * 0.6 + c * 0.9);
          sandDisk.receiveShadow = true;
          courseGroup.add(sandDisk);
        }

        if (ch === 'T') {
          // Árboles variados (altos que estorban el vuelo, medianos frondosos y bajos)
          // Materiales propios por árbol para poder volverlo transparente solo cuando estorbe la bola
          const variant = (r * 7 + c * 13 + idx) % 3;
          const heightScale = variant === 0 ? 1.55 : variant === 1 ? 1.15 : 0.85;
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
        }

        if (ch === 'B' && !foundTee) {
          foundTee = true;
          teePos = { x, y: extraH + 0.19, z };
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
      const matHeadlight = new THREE.MeshBasicMaterial({ color: 0xfef08a });

      for (let i = 0; i < 7; i++) {
        const carGroup = new THREE.Group();
        const bodyMat = new THREE.MeshStandardMaterial({ color: carColors[i % carColors.length], roughness: 0.4, metalness: 0.25 });

        const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.30, 1.48), bodyMat);
        chassis.position.set(0, 0.26, 0);
        chassis.castShadow = true;
        carGroup.add(chassis);

        const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.26, 0.78), matGlass);
        cabin.position.set(0, 0.52, -0.06);
        cabin.castShadow = true;
        carGroup.add(cabin);

        // Faros delanteros apuntando hacia +Z (sentido contrario hacia el tee)
        const hl1 = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.05), matHeadlight);
        hl1.position.set(-0.22, 0.26, 0.75);
        const hl2 = hl1.clone();
        hl2.position.x = 0.22;
        carGroup.add(hl1, hl2);

        const wheelGeo = new THREE.CylinderGeometry(0.13, 0.13, 0.1, 10);
        wheelGeo.rotateZ(Math.PI / 2);
        [[-0.38, 0.13, 0.46], [0.38, 0.13, 0.46], [-0.38, 0.13, -0.46], [0.38, 0.13, -0.46]].forEach(([wx, wy, wz]) => {
          const wh = new THREE.Mesh(wheelGeo, matWheel);
          wh.position.set(wx, wy, wz);
          carGroup.add(wh);
        });

        const laneOffset = i % 2 === 0 ? -TILE_SIZE * 0.42 : TILE_SIZE * 0.42;
        const startZ = roadMinZ + (i / 7) * spanZ;
        carGroup.position.set(roadCenterX + laneOffset, 0.06, startZ);
        courseGroup.add(carGroup);
        roadCars.push({
          mesh: carGroup,
          x: roadCenterX + laneOffset,
          z: startZ,
          minZ: roadMinZ - 0.6,
          maxZ: roadMaxZ + 0.6,
          speed: 0.075 + (i % 3) * 0.022
        });
      }
    }

    const cupBaseH = zCount ? currentGreenElev + 0.80 : qCount ? currentGreenElev + 0.42 : currentGreenElev;
    cupPos = { x: avgPX, y: cupBaseH + 0.03, z: avgPZ };

    // Green orgánico ovalado (en greens multi-piso u ondulados omitimos el disco plano para ver el relieve 3D real)
    if (!currentTwoTier && !currentWavyGreen) {
      const greenShape = new THREE.Shape();
      const gPts = 22;
      const gSeed = (idx + 1) * 2.3;
      const gScale = typeof meta.greenScale === 'number' ? meta.greenScale : 1.0;
      const gScaleX = typeof meta.greenScaleX === 'number' ? meta.greenScaleX : gScale;
      const gScaleZ = typeof meta.greenScaleZ === 'number' ? meta.greenScaleZ : gScale;
      const rxBase = TILE_SIZE * 1.55 * gScaleX;
      const rzBase = TILE_SIZE * 1.18 * gScaleZ;
      for (let i = 0; i <= gPts; i++) {
        const a = (i / gPts) * Math.PI * 2;
        // Deformación suave asimétrica (óvalo chueco natural tipo green de golf)
        const wobble = 1 + 0.14 * Math.sin(2 * a + gSeed) + 0.09 * Math.cos(3 * a - gSeed * 0.7);
        const px = Math.cos(a) * rxBase * wobble;
        const py = Math.sin(a) * rzBase * wobble;
        if (i === 0) greenShape.moveTo(px, py);
        else greenShape.lineTo(px, py);
      }
      const greenOvalGeo = new THREE.ShapeGeometry(greenShape);
      const greenOvalMat = new THREE.MeshStandardMaterial({ color: 0x9ce755, roughness: 0.76 });
      const greenOval = new THREE.Mesh(greenOvalGeo, greenOvalMat);
      greenOval.rotation.x = -Math.PI / 2;
      greenOval.position.set(cupPos.x, cupBaseH + 0.032, cupPos.z);
      greenOval.receiveShadow = true;
      courseGroup.add(greenOval);
    }

    const cupGeo = new THREE.CylinderGeometry(0.25, 0.25, 0.04, 20);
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

    scene.add(courseGroup);
  }

  // ==================== CARGAR HOYO ====================
  function generateWind(meta) {
    let angle = Math.random() * Math.PI * 2;
    let speedKmh = Math.round((meta.num >= 10 ? 5 : 3) + Math.random() * 9);
    if (typeof meta.headwindKmh === 'number') {
      // Viento fuerte en contra (+Z hacia el tee, como en Hoyo 13)
      angle = Math.PI / 2 + (Math.random() - 0.5) * 0.22;
      speedKmh = meta.headwindKmh + Math.round(Math.random() * 5);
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
    const meta = EL_MOLINO_3D_HOLES[currentHoleIdx];
    build3DHole(currentHoleIdx);
    generateWind(meta);
    holeStrokes = 0;
    ballOnFire = false;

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

    desiredTarget = { x: teePos.x * 0.45, y: 0.3, z: teePos.z * 0.45 };
    camTarget = { ...desiredTarget };
    camRadius = meta.par === 5 ? 28.5 : meta.par === 3 ? 20.5 : 25.0;
    setSelectedClub(meta.par === 3 ? 'iron' : 'driver');
    showClubSelector(true);
    updateBallVisuals();
    updateCameraTransform();
    renderHoleUI();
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
    const meta = EL_MOLINO_3D_HOLES[currentHoleIdx];
    const recs = loadRecords();
    const me = getOrCreateUserRecord(recs);
    const best = me.holes[meta.num];
    const stars = calcStarsForHole(best, meta.par);
    const curTile = worldToTile(ball.x, ball.z);
    let stateTag = '';
    if (curTile.type === 'S') stateTag = ' · 🏖️ Arena (Solo Fierro · -60%)';
    else if (fireDriveReady && holeStrokes === 0) stateTag = ' · 🔥 Driver +10% Fuego';
    else if (isWithinPuttRange()) stateTag = ' · 🏌️ Putt raso';

    holeTitleEl.textContent = `Hoyo ${meta.num}`;
    holeParEl.textContent = `Par ${meta.par} · ${meta.yards} yds · ${meta.zone}${stateTag}`;
    bestTextEl.textContent = `Mejor puntuación: ${typeof best === 'number' ? best : '—'}`;
    holeStarsEl.textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    strokesNumEl.textContent = String(holeStrokes);
    totalStarsEl.textContent = String(calcTotalStars(me));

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
    const meta = EL_MOLINO_3D_HOLES[currentHoleIdx];
    const tile = worldToTile(ball.x, ball.z);
    const inSand = tile.type === 'S';
    // Si cae en trampa de arena, pierde ~60% de potencia (queda al 40%)
    const sandMult = inSand ? 0.42 : 1.0;

    if (selectedClub === 'putter') {
      return {
        speed: 0.185 * (inSand ? 0.55 : 1.0),
        loft: 0.0,
        isPutt: true,
        inSand,
        swayAmp: 0.0,      // Putter: máxima exactitud
        swayFreq: 0.0
      };
    }

    if (selectedClub === 'iron') {
      // Fierro: trayectoria MÁS ALTA que el Driver y movimiento lateral muy suave y controlable
      const baseSpeed = meta.par === 3 ? 0.25 : 0.205;
      return {
        speed: baseSpeed * sandMult,
        loft: inSand ? 0.24 : 0.34,
        isPutt: false,
        inSand,
        swayAmp: 0.032,    // Movimiento lateral reducido (muy preciso)
        swayFreq: 1.5
      };
    }

    // Driver: más potente, un poco más alto y movimiento lateral mucho más controlable
    // Si tiene racha activa (2 birdies seguidos o 3 pares seguidos), +10% potencia extra en salida!
    const isFireDriver = fireDriveReady && holeStrokes === 0 && !inSand;
    const fireMult = isFireDriver ? 1.10 : 1.0;
    const driverBase = meta.par === 3 ? 0.285 : 0.268;
    return {
      speed: driverBase * sandMult * fireMult,
      loft: inSand ? 0.21 : 0.265 * (isFireDriver ? 1.04 : 1.0),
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

    holeStrokes++;
    strokesNumEl.textContent = String(holeStrokes);
    hintEl.classList.add('hidden');
  }

  function hideAimPreview() {
    if (aimLine) aimLine.visible = false;
    if (aimRing) aimRing.visible = false;
    for (const d of aimDots) d.visible = false;
  }

  function updateAimPreview(dirX, dirZ, power) {
    if (!aimLine || !aimRing) return;
    if (power < 0.08) {
      hideAimPreview();
      return;
    }
    const prof = getMaxPowerForHole();
    const pts = [];
    let sx = ball.x, sy = ball.y, sz = ball.z;
    let svx = dirX * prof.speed * power;
    let svz = dirZ * prof.speed * power;
    let svy = prof.loft * (0.45 + 0.55 * power);
    let inAirSim = prof.loft > 0.01 && power > 0.14;

    const maxSteps = prof.isPutt ? 36 : 95;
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
        svx *= 0.945;
        svz *= 0.945;
        if (Math.hypot(svx, svz) < 0.018) {
          pts.push(new THREE.Vector3(sx, sy, sz));
          break;
        }
      }
      pts.push(new THREE.Vector3(sx, sy, sz));
    }

    // Colocar línea de puntos 3D bien visibles a lo largo de toda la trayectoria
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
      const scale = di === dotCount - 1 ? 1.25 : 0.72 + Math.sin(frac * Math.PI) * 0.35;
      dot.scale.setScalar(scale);
      dot.visible = true;
    }

    aimLine.geometry.setFromPoints(pts);
    aimLine.computeLineDistances();
    aimLine.visible = true;

    const last = pts[pts.length - 1];
    aimRing.position.set(last.x, last.y + 0.05, last.z);
    aimRing.visible = true;
  }

  function stepPhysics3D() {
    clockTime += 0.03;

    if (flagMesh) {
      flagMesh.rotation.y = -wind.angle + Math.sin(clockTime * 3) * 0.14;
    }

    // Animar coches en sentido contrario (+Z) en la calle del Hoyo 5
    for (const car of roadCars) {
      car.z += car.speed;
      if (car.z > car.maxZ) car.z = car.minZ;
      car.mesh.position.z = car.z;
    }

    // Seguimiento suave de cámara hacia el objetivo (útil en hoyos largos en L)
    camTarget.x += (desiredTarget.x - camTarget.x) * 0.06;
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

    if (!ball.moving) return;

    // Velocidad ligeramente más lenta (dt = 0.66) para apreciar claramente la trayectoria parabólica y el fuego
    const dt = 0.66;

    if (ball.inAir) {
      ball.vx += wind.vx * dt;
      ball.vz += wind.vz * dt;
    }

    ball.x += ball.vx * dt;
    ball.z += ball.vz * dt;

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
      if (ball.y <= groundY) {
        ball.y = groundY;
        if (tile.type === 'W' || tile.type === 'O' || tile.type === 'C') {
          handleHazard3D(tile.type);
          return;
        }
        if (Math.abs(ball.vy) > 0.045 && tile.type !== 'S') {
          ball.vy = -ball.vy * 0.36;
          ball.vx *= 0.72;
          ball.vz *= 0.72;
        } else {
          ball.vy = 0;
          ball.inAir = false;
          if (tile.type === 'S') {
            ball.vx *= 0.25;
            ball.vz *= 0.25;
            spawn3DParticles(ball.x, ball.y, ball.z, 0xf4df8c, 8);
          }
        }
      }
    } else {
      if (tile.type === 'W' || tile.type === 'O' || tile.type === 'C') {
        handleHazard3D(tile.type);
        return;
      }

      // Física de desniveles / montañitas en el fairway, rough en declive ('E'), green de 2-3 pisos u ondulado
      if ((tile.type !== 'P' || currentTwoTier || currentWavyGreen) && tile.type !== 'S') {
        const eps = 0.45;
        const hx1 = getSmoothHeight(ball.x + eps, ball.z);
        const hx0 = getSmoothHeight(ball.x - eps, ball.z);
        const hz1 = getSmoothHeight(ball.x, ball.z + eps);
        const hz0 = getSmoothHeight(ball.x, ball.z - eps);
        const slopeX = (hx1 - hx0) / (2 * eps);
        const slopeZ = (hz1 - hz0) / (2 * eps);
        // En rough inclinado ('E') el declive empuja con más fuerza de vuelta hacia el fairway
        const slopeGain = tile.type === 'E' ? 0.0072 : tile.type === 'P' ? 0.0036 : 0.0042;
        ball.vx -= slopeX * slopeGain * dt;
        ball.vz -= slopeZ * slopeGain * dt;
      }

      ball.y += (groundY - ball.y) * 0.35;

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

      let fric = 0.962;
      if (tile.type === 'S') fric = 0.84;
      else if (tile.type === 'R') fric = 0.91;
      else if (tile.type === 'E') fric = 0.945; // Rough en declive permite que la bola ruede de vuelta al fairway
      else if (tile.type === 'P') fric = 0.974;
      const fricDt = Math.pow(fric, dt);
      ball.vx *= fricDt;
      ball.vz *= fricDt;
    }

    const spd = Math.hypot(ball.vx, ball.vz);
    const dCup = Math.hypot(ball.x - cupPos.x, ball.z - cupPos.z);
    if (dCup < 0.36 && Math.abs(ball.y - (cupPos.y + 0.16)) < 0.45 && spd < 0.22) {
      completeHole3D();
      return;
    }

    if (!ball.inAir && spd < 0.0045) {
      ball.vx = 0;
      ball.vz = 0;
      ball.moving = false;
      ballOnFire = false;
      desiredTarget = { x: ball.x * 0.72, y: 0.3, z: ball.z * 0.72 };

      // En el GREEN: quitar opciones y usar SOLO Putter
      if (isOnGreen()) {
        setSelectedClub('putter');
        hideAllClubUI();
        if (clubTogglePill) {
          clubTogglePill.textContent = '⛳ En el Green · Putter';
          clubTogglePill.classList.remove('hidden');
        }
      } else if (isInBunker()) {
        // En TRAMPA: abrir selector con Fierro como única opción
        setSelectedClub('iron');
        showClubSelector(true);
        showCallout('🏖️ Trampa de arena · Solo Fierro (-60%)', 1300);
      } else {
        // En CUALQUIER OTRO TIRO (fairway/rough): volver a mostrar las 3 opciones (Driver, Fierro, Putter)
        if (isWithinPuttRange()) setSelectedClub('putter');
        else syncBunkerClubLock();
        showClubSelector(true);
      }
      renderHoleUI();
    }

    updateBallVisuals();
  }

  function updateBallVisuals() {
    if (!ballMesh || !shadowMesh) return;
    ballMesh.position.set(ball.x, ball.y, ball.z);
    const tile = worldToTile(ball.x, ball.z);
    shadowMesh.position.set(ball.x, tile.h + 0.035, ball.z);
  }

  function handleHazard3D(type) {
    spawn3DParticles(ball.x, ball.y, ball.z, type === 'W' ? 0x60a5fa : 0xfecaca, 14);
    holeStrokes++;
    ball.x = ball.lastSafeX;
    ball.y = ball.lastSafeY;
    ball.z = ball.lastSafeZ;
    ball.vx = 0; ball.vy = 0; ball.vz = 0;
    ball.moving = false;
    ball.inAir = false;
    ballOnFire = false;
    strokesNumEl.textContent = String(holeStrokes);
    updateBallVisuals();
    syncBunkerClubLock();
    showClubSelector(!isOnGreen());
    renderHoleUI();
    showCallout(
      type === 'W'
        ? '💧 ¡Al agua! +1 golpe'
        : type === 'C'
          ? '🚗 ¡Calle / Coches! Out of Bounds (+1 golpe)'
          : '🚩 ¡Out of Bounds! +1 golpe',
      1400
    );
  }

  function completeHole3D() {
    const meta = EL_MOLINO_3D_HOLES[currentHoleIdx];
    ball.x = cupPos.x;
    ball.y = cupPos.y;
    ball.z = cupPos.z;
    ball.vx = 0; ball.vy = 0; ball.vz = 0;
    ball.moving = false;
    ball.inAir = false;
    updateBallVisuals();

    currentRoundScores[currentHoleIdx] = holeStrokes;
    const recs = loadRecords();
    const me = getOrCreateUserRecord(recs);
    const prevBest = me.holes[meta.num];
    const isNewRecord = typeof prevBest !== 'number' || holeStrokes < prevBest;
    if (isNewRecord) {
      me.holes[meta.num] = holeStrokes;
      me.updatedAt = Date.now();
      saveRecords(recs);
    }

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
      <span class="winner-spotlight-badge">⛳ EL MOLINO · 18 HOYOS COMPLETOS</span>
      <div class="winner-spotlight-name">${stats.total} Golpes (${diffStr})</div>
      <div class="winner-spotlight-stats">${window.GolfApp.escapeHtml(me.name)} · ${stars} ★ estrellas</div>
    `;

    winGrid.innerHTML = EL_MOLINO_3D_HOLES.map((m) => {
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

  function shareRecordWhatsApp() {
    const recs = loadRecords();
    const me = getOrCreateUserRecord(recs);
    const stats = calcBestTotalScore(me);
    const stars = calcTotalStars(me);
    const diff = stats.total - stats.parSum;
    const diffStr = stats.played === 0 ? '—' : diff === 0 ? 'E' : diff > 0 ? `+${diff}` : String(diff);

    const text = [
      '⛳ *Golf Reyes del Molino — Café Golf 3D (El Molino)*',
      `🏆 Récord de *${me.name}*: *${stats.total} golpes (${diffStr})* en ${stats.played}/18 hoyos · ${stars} ★`,
      '',
      'Abre este link para cargar mi récord en tu tabla y tratar de ganarme:',
      buildShareRecordUrl()
    ].join('\n');
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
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

    // Velocidad de oscilación dinámica: en Driver se mueve RÁPIDO si estiras más el tiro y LENTO si estiras menos
    if (dragState.mode === 'shoot' && !ball.moving) {
      const base = getShotDirectionFromDrag(
        dragState.curX - dragState.startX,
        dragState.curY - dragState.startY
      );
      const prof = getMaxPowerForHole();
      if (selectedClub === 'driver') {
        // Más estirado = oscilación más viva, menos estirado = más lenta; intensidad reducida para mejor control
        swayPhase += 0.02 + Math.pow(base.power, 1.5) * 0.095;
      } else if (selectedClub === 'iron') {
        swayPhase += 0.018 + base.power * 0.032;
      }
      const swayed = applyAimSway(base.dirX, base.dirZ, base.power);
      updateAimPreview(swayed.dirX, swayed.dirZ, base.power);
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
        const pts = [...activePointers.values()];
        const d = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        const delta = dragState.lastPinch - d;
        camRadius += delta * 0.04;
        dragState.lastPinch = d;
        updateCameraTransform();
        return;
      }

      if (dragState.mode === 'orbit') {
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
        const base = getShotDirectionFromDrag(
          dragState.curX - dragState.startX,
          dragState.curY - dragState.startY
        );
        const swayed = applyAimSway(base.dirX, base.dirZ, base.power);
        updateAimPreview(swayed.dirX, swayed.dirZ, base.power);
      }
    });

    const endPointer = (e) => {
      activePointers.delete(e.pointerId);
      if (dragState.mode === 'shoot') {
        const base = getShotDirectionFromDrag(
          dragState.curX - dragState.startX,
          dragState.curY - dragState.startY
        );
        const swayed = applyAimSway(base.dirX, base.dirZ, base.power);
        hideAimPreview();
        if (base.power >= 0.08) {
          shoot3D(swayed.dirX, swayed.dirZ, base.power);
        } else {
          // Si canceló el tiro, mostrar solo la pastilla discreta del bastón activo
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
  if (btnOpenCafe) {
    btnOpenCafe.addEventListener('click', () => {
      const reg = window.GolfApp.validateUserRegistration();
      if (!reg) return;
      window.GolfApp.showScreen('cafe');
      setTimeout(() => {
        initThree();
        resize3D();
        if (!courseGroup) loadHole(0);
        else renderHoleUI();
        startLoop();
      }, 40);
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
  });

  btnShareRecord.addEventListener('click', shareRecordWhatsApp);
  btnWa.addEventListener('click', shareRecordWhatsApp);

  btnReplay.addEventListener('click', () => {
    window.GolfApp.closeModal('cafe-win-modal');
    loadHole(0);
  });

  if (btnNewCourse) {
    btnNewCourse.textContent = '🏆 Ver Ranking de Jugadores';
    btnNewCourse.addEventListener('click', () => {
      window.GolfApp.closeModal('cafe-win-modal');
      renderRankingModal();
      window.GolfApp.openModal('cafe-ranking-modal');
    });
  }

  btnBackMenu.addEventListener('click', () => {
    window.GolfApp.closeModal('cafe-win-modal');
    stopLoop();
    window.GolfApp.showScreen('cover');
  });
})();
