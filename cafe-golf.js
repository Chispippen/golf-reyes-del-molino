// Golf Reyes del Molino — Café Golf 3D (Club de Golf El Molino, León, Gto.)
// - Hoyos largos reales (incl. hoyos en forma de L con vacío '.' = Out of Bounds si cortas recto)
// - Desniveles y montañitas en el fairway ('1','2','3','V') con física real de pendiente (green 'P' plano)
// - Bola mate con hoyitos y Pinus torreyana 2x, árboles frondosos, agua azul intenso, -60% en arena, putt <3 cuadros

(() => {
  const RECORDS_KEY = 'golf_reyes_molino_cafe_records_v1';

  // 18 Hoyos 3D inspirados en Club de Golf El Molino (León, Gto.)
  // Formas geométricas variadas (L, U, S), menos árboles y más estratégicos, desniveles en fairway, green orgánico plano
  const EL_MOLINO_3D_HOLES = [
    {
      // Hoyo 1 (Par 4 · 416 yds): Salida franca, ligero quiebre izq, 3 bunkers centro-izq, pocos árboles estratégicos
      num: 1, par: 4, yards: 416, si: 17, zone: 'Par 4 · 416 yds',
      grid: [
        '..GGPPPGG..',
        '..GGPPPSS..',
        '..GGGGGGG..',
        '..G11G1GG..',
        '..G12G1GG..',
        '..GGS1GGG..',
        '..GSS11GG..',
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
      // Hoyo 2 (Par 5 · 569 yds · FORMA DE L MARCADA):
      // Pierna larga hacia arriba bordeando bunkers y lomas, luego giro fuerte a la izquierda junto al lago
      num: 2, par: 5, yards: 569, si: 9, zone: 'Par 5 en L · 569 yds',
      grid: [
        'WWSSPPPGG....',
        'WWSSPPPGG....',
        'WWWGG1GGG....',
        'WWWGG121G....',
        '.WWGG121G....',
        '.WWGG111GT...',
        '....TSS11GGG.',
        '....GSS121GG.',
        '....GSSS1GGG.',
        '.....SS11GGG.',
        '.....GG121GG.',
        '.....GG11GGG.',
        '.....GV1GGGG.',
        '.....GG1GGGG.',
        '.....GGGGGGG.',
        '.....GBGGGGR.',
        '.....GGGGGR..',
        '......GGGG...'
      ]
    },
    {
      // Hoyo 3 (Par 4 · 325 yds · FORMA DE U / GANCHO A LA DERECHA rodeando el lago)
      num: 3, par: 4, yards: 325, si: 11, zone: 'Par 4 en U · Dogleg Der.',
      grid: [
        '....GGSSSSS..',
        '...GGGGPPPGG.',
        '..GGGGPPPGGW.',
        '.GSSG11GGWWW.',
        '.GSSG121GWWW.',
        '.GGG111GWW...',
        '.GGG121GW....',
        '.GGG11GGW....',
        '.GGGVGGGT....',
        '.GGG1GGG.....',
        '.GGGGGGG.....',
        '..GGGGGGBG...',
        '...GGGGGGG...'
      ]
    },
    {
      // Hoyo 4 (Par 3 · 159 yds): Lago abajo-der, racimo de bunkers frente-der, loma central
      num: 4, par: 3, yards: 159, si: 15, zone: 'Par 3 · 159 yds',
      grid: [
        '.GSSPPPG.',
        '.GGPPPGG.',
        '.GGGGSGG.',
        '.GGGSSGG.',
        '.G1SSSG..',
        '.G121GG..',
        '.G1GGWWW.',
        '.GGGGWWW.',
        '.GGGBWWW.',
        '..GGGWW..'
      ]
    },
    {
      // Hoyo 5 (Par 4 · 441 yds · Hcp 1): Lago continuo a lo largo de la izquierda, fairway angosto con lomas
      num: 5, par: 4, yards: 441, si: 1, zone: 'Hcp 1 · Lago Izq.',
      grid: [
        '..GGPPPGG.',
        '..GGPPPSS.',
        'WWGG1GGGG.',
        'WWGG121GG.',
        'WWWGG11GG.',
        'WWWGG121G.',
        'WWWGG11GG.',
        'WWWGGVGGG.',
        'WWWGG11GT.',
        'WWGGG1GGG.',
        'WWGGGGGGG.',
        '.TGBGGGGG.',
        '..GGGGGG..'
      ]
    },
    {
      // Hoyo 6 (Par 4 · 435 yds): Pasillo con pocos árboles estratégicos a la izquierda y bunker derecha del green
      num: 6, par: 4, yards: 435, si: 7, zone: 'Par 4 · 435 yds',
      grid: [
        '..GGPPPSS.',
        '..GGPPPSG.',
        '..TGG1GGG.',
        '..GGG121G.',
        '..GGG11GG.',
        '.GGGG121G.',
        '.RGG11GGG.',
        '.RGGVGGGG.',
        '.TGG11GGG.',
        '..GGG1GGG.',
        '..GGGGGGG.',
        '..GGBGGGG.',
        '...GGGGG..'
      ]
    },
    {
      // Hoyo 7 (Par 4 · 415 yds · Forma de L suave a la izq con bunkers en el centro)
      num: 7, par: 4, yards: 415, si: 3, zone: 'Hcp 3 · Bunkers',
      grid: [
        'GGSPPPSS..',
        'GSGPPPGG..',
        'RGG1GGGG..',
        'RGG121GG..',
        '.GGS11SG..',
        '.GGS12SSG.',
        '.GG11GGGG.',
        '..G121GGG.',
        '..G1GGGGG.',
        '..GVGGGGG.',
        '..GG1GGGG.',
        '..TGBGGGG.',
        '...GGGGG..'
      ]
    },
    {
      // Hoyo 8 (Par 3 · 185 yds): Par 3 sobre barranca de piedras 3D
      num: 8, par: 3, yards: 185, si: 5, zone: 'Par 3 · Barranca',
      grid: [
        '.GGPPSS.',
        '.SGPPSS.',
        'KKKKKKKK',
        'RRRRRRRR',
        '.G1111G.',
        '.G1221G.',
        '.G1111G.',
        '.GGGGGG.',
        '.GGBGGG.',
        '..GGGG..'
      ]
    },
    {
      // Hoyo 9 (Par 5 · 513 yds · Forma alargada en S suave con barranca izq y bunkers derecha)
      num: 9, par: 5, yards: 513, si: 13, zone: 'Par 5 · 513 yds',
      grid: [
        'KKGGPPPSS..',
        'KGGPPPSSG..',
        'KGGG1GGGG..',
        'KGGG121GG..',
        '.KGG11GGG..',
        '.KGG12SGG..',
        '.KGG11SSG..',
        '.KGGVGGGG..',
        '..KGG121GG.',
        '..KGG11GGG.',
        '..KGG1GGGG.',
        '..KGG121GG.',
        '..KGG11GGG.',
        '..KGGGGGGG.',
        '..KGBGGGGG.',
        '...GGGGGG..'
      ]
    },
    {
      // Hoyo 10 (Par 4 · 392 yds · FORMA DE L IZQUIERDA sobre cañada con piedras 3D)
      num: 10, par: 4, yards: 392, si: 6, zone: 'Cañada en L · Izq.',
      grid: [
        'KKGPPPG......',
        'KSSPPPGG.....',
        'KGGG11GG.....',
        '.KKG121GG....',
        '..KKG11GGG...',
        '...KKG121GG..',
        '....KKG11GGG.',
        '....KKGVGGGG.',
        '....KKG121GG.',
        '....KKG11GGG.',
        '....KKGGGGGG.',
        '....KKGBGGGG.',
        '.....KGGGGG..'
      ]
    },
    {
      // Hoyo 11 (Par 5 · 559 yds · GRAN L sobre cañada izquierda)
      num: 11, par: 5, yards: 559, si: 12, zone: 'Par 5 en L · 559 yds',
      grid: [
        'KKSSPPPG......',
        'KGGPPPGG......',
        'GGGS11SGG.....',
        '.KKG121SGG....',
        '..KKG11GGG....',
        '....KG121GG...',
        '.....KG11GGG..',
        '.....KG121GG..',
        '.....KG11GGG..',
        '.....KGVGGGG..',
        '.....KG121GG..',
        '.....KG11GGG..',
        '.....KG1GGGG..',
        '.....KGGGGGG..',
        '.....KGBGGGG..',
        '......GGGGG...'
      ]
    },
    {
      // Hoyo 12 (Par 3 · 165 yds): Doble bunker izquierda y loma central
      num: 12, par: 3, yards: 165, si: 18, zone: 'Par 3 · Bunkers Izq.',
      grid: [
        '.SSPPPG.',
        '.SSPPPG.',
        '.GG1GGG.',
        '.G121GG.',
        '.GG1GGG.',
        '.GVGGGG.',
        '.GGGGGG.',
        '.GGBGGG.',
        '..GGGG..'
      ]
    },
    {
      // Hoyo 13 (Par 5 · 575 yds · FORMA DE S / L DERECHA AL FINAL)
      num: 13, par: 5, yards: 575, si: 14, zone: 'Par 5 en S · 575 yds',
      grid: [
        '....KKSPPSS.',
        '....KGGPPPG.',
        '....KGG11GG.',
        '...KGG121GG.',
        '..KGGG11GGG.',
        '.KGGG121GG..',
        '.KGGG11GGK..',
        '.KSGG121GK..',
        '.KSGG11GGK..',
        '.KGGGVGGGK..',
        '.KGGG121GK..',
        '.KGGG11GGK..',
        '.KGGGGGGGK..',
        '..KGBGGGGK..',
        '...GGGGGG...'
      ]
    },
    {
      // Hoyo 14 (Par 4 · 455 yds · Hcp 2): Bunkers escalonados y lago a la derecha antes del green
      num: 14, par: 4, yards: 455, si: 2, zone: 'Hcp 2 · Lago Der.',
      grid: [
        '.KSPPPSG..',
        '.KGPPPGG..',
        '.KGG1GGWW.',
        '.KGG12WWW.',
        '.GGG11GWW.',
        '.GGGS1GG..',
        '.GG12SGG..',
        '.GG11SGG..',
        '.GGVGGGG..',
        '.GG121GG..',
        '.GG11GGG..',
        '.KGBGGGG..',
        '..GGGGG...'
      ]
    },
    {
      // Hoyo 15 (Par 4 · 420 yds · FORMA DE U / C rodeando dos lagos)
      num: 15, par: 4, yards: 420, si: 4, zone: 'Hcp 4 · Doble Lago',
      grid: [
        'WWWGPPPGG...',
        'WWWGPPPGG...',
        'WWWGG1GGG...',
        '.WGG121GG...',
        '..KG11GGGG..',
        '...KG121GGG.',
        '...KG11GGGW.',
        '...KGVGGWW..',
        '...KG121WW..',
        '...KG11WWW..',
        '...KGGGWWW..',
        '...KGBGGGG..',
        '....GGGGG...'
      ]
    },
    {
      // Hoyo 16 (Par 3 · 179 yds): Par 3 sobre barranca de piedras 3D con gran bunker frente-izq
      num: 16, par: 3, yards: 179, si: 16, zone: 'Par 3 · Gran Bunker',
      grid: [
        '.GGPPPS.',
        'GSSPPPG.',
        'GSSG1GG.',
        'GSSG12G.',
        'KKKKKKKK',
        '.RRRRRR.',
        '.G1111G.',
        '.GGGGGG.',
        '.GGBGGG.',
        '..GGGG..'
      ]
    },
    {
      // Hoyo 17 (Par 4 · 455 yds): Largo con desniveles y bunkers alternados
      num: 17, par: 4, yards: 455, si: 8, zone: 'Par 4 · 455 yds',
      grid: [
        '..GGPPPGG.',
        '.KSSPPPGG.',
        '.KGG1GGGG.',
        '.KGG121GG.',
        '.KGG11GGG.',
        '.KGG12SGG.',
        '.KSG11GGG.',
        '.KSGVGGGG.',
        '.KGG121GG.',
        '.KGG11GGG.',
        '.KGGGGGGG.',
        '.KGBGGGGG.',
        '..GGGGGG..'
      ]
    },
    {
      // Hoyo 18 (Par 4 · 397 yds · Cierre sobre cañada con piedras y gran bunker en herradura)
      num: 18, par: 4, yards: 397, si: 10, zone: 'Cierre · Bunker Herradura',
      grid: [
        '..KSSSSSK..',
        '.KSSPPPSSK.',
        '..GGPPPGG..',
        '..GGG1GGG..',
        '.KGG121GG..',
        '.GGG11GGG..',
        '.GG121GGK..',
        '.GG11GGGK..',
        '.GGVGGGGK..',
        '.KKKKKKKK..',
        '..RRRRRR...',
        '..GG1GGG...',
        '..GBGGGG...',
        '...GGGG....'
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
  let sandCenters = [];   // Centros de trampas ampliadas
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

    const lineGeo = new THREE.BufferGeometry();
    const lineMat = new THREE.LineDashedMaterial({ color: 0xffffff, dashSize: 0.24, gapSize: 0.14 });
    aimLine = new THREE.Line(lineGeo, lineMat);
    aimLine.visible = false;
    scene.add(aimLine);

    const ringGeo = new THREE.RingGeometry(0.24, 0.33, 24);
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
    if (ch === '1') return 0.24;
    if (ch === '2') return 0.52;
    if (ch === '3') return 0.78;
    if (ch === 'V') return -0.18;
    if (ch === 'S') return -0.06;
    if (ch === 'W') return -0.26;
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
        let touchesGreen = false;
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
              if (ch === 'P') touchesGreen = true;
              sum += tileHeightForChar(ch);
              count++;
            }
          }
        }
        // Si toca el green ('P'), mantenerlo completamente plano (h = 0)
        row.push(touchesGreen || count === 0 ? 0 : sum / count);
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
    const h = ch === 'W' ? -0.26 : getContinuousHeight(x, z);
    // Trampas de arena ampliadas: si cae en el borde ampliado de un bunker (y no es agua ni green), cuenta como arena
    if (ch !== 'P' && ch !== 'W' && isPointInEnlargedSand(x, z)) {
      return { type: 'S', h, r, c };
    }
    return { type: ch, h, r, c };
  }

  function getSmoothHeight(x, z) {
    const t = worldToTile(x, z);
    if (t.type === 'P') return 0;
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
    flagMesh = null;

    const meta = EL_MOLINO_3D_HOLES[idx];
    holeGrid = meta.grid.map((row) => row.split(''));
    gridRows = holeGrid.length;
    gridCols = holeGrid[0].length;
    computeVertexHeights();

    // Helper para construir un bloque 3D con la cara superior suavemente inclinada (conectada sin escalones con los vecinos!)
    function createSlopedTileGeometry(x, z, hNW, hNE, hSE, hSW, bottomY) {
      const half = TILE_SIZE * 0.502;
      const x0 = x - half, x1 = x + half;
      const z0 = z - half, z1 = z + half;

      // 8 vértices: 4 arriba con alturas compartidas + 4 abajo en bottomY
      const positions = new Float32Array([
        // Top (2 triángulos: NW-SW-SE y NW-SE-NE)
        x0, hNW, z0,  x0, hSW, z1,  x1, hSE, z1,
        x0, hNW, z0,  x1, hSE, z1,  x1, hNE, z0
      ]);
      const topGeo = new THREE.BufferGeometry();
      topGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      topGeo.computeVertexNormals();

      // Paredes laterales de tierra café siguiendo exactamente las alturas de las esquinas
      const sidePos = new Float32Array([
        // Norte (z0)
        x1, hNE, z0,  x0, hNW, z0,  x0, bottomY, z0,
        x1, hNE, z0,  x0, bottomY, z0,  x1, bottomY, z0,
        // Sur (z1)
        x0, hSW, z1,  x1, hSE, z1,  x1, bottomY, z1,
        x0, hSW, z1,  x1, bottomY, z1,  x0, bottomY, z1,
        // Oeste (x0)
        x0, hNW, z0,  x0, hSW, z1,  x0, bottomY, z1,
        x0, hNW, z0,  x0, bottomY, z1,  x0, bottomY, z0,
        // Este (x1)
        x1, hSE, z1,  x1, hNE, z0,  x1, bottomY, z0,
        x1, hSE, z1,  x1, bottomY, z0,  x1, bottomY, z1
      ]);
      const sideGeo = new THREE.BufferGeometry();
      sideGeo.setAttribute('position', new THREE.BufferAttribute(sidePos, 3));
      sideGeo.computeVertexNormals();

      return { topGeo, sideGeo };
    }

    const matDirtSide = new THREE.MeshStandardMaterial({ color: 0x7a4b2a, roughness: 0.92 });
    const matWaterBed = new THREE.MeshStandardMaterial({ color: 0x0a3b6e, roughness: 0.95 });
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

    let pSumX = 0, pSumZ = 0, pCount = 0;
    for (let r = 0; r < gridRows; r++) {
      for (let c = 0; c < gridCols; c++) {
        if (holeGrid[r][c] === 'P') {
          const w = gridToWorld(r, c);
          pSumX += w.x;
          pSumZ += w.z;
          pCount++;
        }
      }
    }
    const avgPX = pCount ? pSumX / pCount : 0;
    const avgPZ = pCount ? pSumZ / pCount : -4;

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
        // Los 6 cuadros del green ('P') del MISMO color uniforme (sin tablero)
        if (ch === 'P') topColor = 0x9ce755;
        else if (ch === '1') topColor = checker ? 0x8fd94c : 0x7ac740;
        else if (ch === '2' || ch === '3') topColor = checker ? 0x97df54 : 0x82cd47;
        else if (ch === 'V') topColor = checker ? 0x74be3e : 0x64ae33;
        else if (ch === 'R') topColor = checker ? 0x5ea432 : 0x51942a;
        else if (ch === 'S') topColor = 0xf4df8c;
        else if (ch === 'T' || ch === 'K') topColor = 0x6f4d2d;

        const topMat = new THREE.MeshStandardMaterial({ color: topColor, roughness: 0.82, flatShading: false });
        const { topGeo, sideGeo } = createSlopedTileGeometry(x, z, hNW, hNE, hSE, hSW, slabBottom);

        const topMesh = new THREE.Mesh(topGeo, ch === 'S' ? matSand : ch === 'T' || ch === 'K' ? matTreeDirt : topMat);
        topMesh.receiveShadow = true;
        courseGroup.add(topMesh);

        const sideMesh = new THREE.Mesh(sideGeo, matDirtSide);
        sideMesh.receiveShadow = true;
        sideMesh.castShadow = true;
        courseGroup.add(sideMesh);

        // Trampas de arena exageradas / más grandes: óvalo orgánico amplio de arena sobre la pendiente
        if (ch === 'S') {
          const sandR = TILE_SIZE * 0.84;
          sandCenters.push({ x, z, r: sandR * 0.92 });
          const sandDiskGeo = new THREE.CylinderGeometry(sandR, sandR * 0.92, 0.06, 16);
          const sandDisk = new THREE.Mesh(sandDiskGeo, matSand);
          sandDisk.position.set(x, extraH + 0.015, z);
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

        if (ch === 'R') {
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

    cupPos = { x: avgPX, y: 0.03, z: avgPZ };

    // Green orgánico ovalado (ligeramente chueco/arriñonado, del mismo color uniforme) alrededor de la bandera
    const greenShape = new THREE.Shape();
    const gPts = 22;
    const gSeed = (idx + 1) * 2.3;
    const rxBase = TILE_SIZE * 1.55;
    const rzBase = TILE_SIZE * 1.18;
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
    greenOval.position.set(cupPos.x, 0.032, cupPos.z);
    greenOval.receiveShadow = true;
    courseGroup.add(greenOval);

    const cupGeo = new THREE.CylinderGeometry(0.25, 0.25, 0.04, 20);
    const cupMat = new THREE.MeshBasicMaterial({ color: 0x111827 });
    const cup = new THREE.Mesh(cupGeo, cupMat);
    cup.position.set(cupPos.x, 0.028, cupPos.z);
    courseGroup.add(cup);

    const poleGeo = new THREE.CylinderGeometry(0.032, 0.032, 1.95, 8);
    const poleMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.3, roughness: 0.3 });
    const pole = new THREE.Mesh(poleGeo, poleMat);
    pole.position.set(cupPos.x, 0.97, cupPos.z);
    pole.castShadow = true;
    courseGroup.add(pole);

    const flagGeo = new THREE.BoxGeometry(0.58, 0.32, 0.04);
    flagGeo.translate(0.29, 0, 0);
    const flagMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.5 });
    flagMesh = new THREE.Mesh(flagGeo, flagMat);
    flagMesh.position.set(cupPos.x, 1.76, cupPos.z);
    flagMesh.castShadow = true;
    courseGroup.add(flagMesh);

    scene.add(courseGroup);
  }

  // ==================== CARGAR HOYO ====================
  function generateWind(meta) {
    const angle = Math.random() * Math.PI * 2;
    const speedKmh = Math.round((meta.num >= 10 ? 5 : 3) + Math.random() * 9);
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
      // Fierro: alcance medio-alto y buena exactitud (oscilación ligera)
      const baseSpeed = meta.par === 3 ? 0.245 : 0.195;
      return {
        speed: baseSpeed * sandMult,
        loft: inSand ? 0.17 : 0.19,
        isPutt: false,
        inSand,
        swayAmp: 0.075,    // Oscilación pequeña (~0.5 cuadros)
        swayFreq: 2.2
      };
    }

    // Driver: el más largo, pero impreciso (oscila 2 a 3 cuadros hacia los lados al jalar el tiro!)
    const driverBase = meta.par === 3 ? 0.26 : 0.235;
    return {
      speed: driverBase * sandMult,
      loft: inSand ? 0.17 : 0.20,
      isPutt: false,
      inSand,
      swayAmp: 0.26,       // Oscilación amplia (~2 a 3 cuadros a los lados)
      swayFreq: 3.1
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

    ball.vx = dirX * prof.speed * power;
    ball.vz = dirZ * prof.speed * power;
    ball.vy = prof.loft * (0.45 + 0.55 * power);
    ball.inAir = prof.loft > 0.01 && power > 0.14;
    ball.moving = true;

    holeStrokes++;
    strokesNumEl.textContent = String(holeStrokes);
    hintEl.classList.add('hidden');
  }

  function updateAimPreview(dirX, dirZ, power) {
    if (!aimLine || !aimRing) return;
    if (power < 0.08) {
      aimLine.visible = false;
      aimRing.visible = false;
      return;
    }
    const prof = getMaxPowerForHole();
    const pts = [];
    let sx = ball.x, sy = ball.y, sz = ball.z;
    let svx = dirX * prof.speed * power;
    let svz = dirZ * prof.speed * power;
    let svy = prof.loft * (0.45 + 0.55 * power);

    const steps = prof.isPutt ? 20 : 28;
    for (let i = 0; i <= steps; i++) {
      pts.push(new THREE.Vector3(sx, Math.max(ball.y, sy), sz));
      sx += svx;
      sz += svz;
      if (!prof.isPutt) {
        sy += svy;
        svy -= 0.012;
        if (sy <= ball.y) {
          sy = ball.y;
          svy = 0;
          svx *= 0.86;
          svz *= 0.86;
        }
      } else {
        svx *= 0.94;
        svz *= 0.94;
      }
    }

    aimLine.geometry.setFromPoints(pts);
    aimLine.computeLineDistances();
    aimLine.visible = true;

    const last = pts[pts.length - 1];
    aimRing.position.set(last.x, last.y + 0.04, last.z);
    aimRing.visible = true;
  }

  function stepPhysics3D() {
    clockTime += 0.03;

    if (flagMesh) {
      flagMesh.rotation.y = -wind.angle + Math.sin(clockTime * 3) * 0.14;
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
      p.vy -= 0.008;
      p.life -= 0.025;
      p.mesh.scale.setScalar(Math.max(0.01, p.life));
      if (p.life <= 0) {
        scene.remove(p.mesh);
        particles3D.splice(i, 1);
      }
    }

    if (!ball.moving) return;

    if (ball.inAir) {
      ball.vx += wind.vx;
      ball.vz += wind.vz;
    }

    ball.x += ball.vx;
    ball.z += ball.vz;

    if (ballMesh) {
      ballMesh.rotation.x += ball.vz * 4.2;
      ballMesh.rotation.z -= ball.vx * 4.2;
    }

    const tile = worldToTile(ball.x, ball.z);
    const groundY = tile.h + 0.19;

    if (ball.inAir) {
      ball.y += ball.vy;
      ball.vy -= 0.012;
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
        if (tile.type === 'W' || tile.type === 'O') {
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
      if (tile.type === 'W' || tile.type === 'O') {
        handleHazard3D(tile.type);
        return;
      }

      // Física de desniveles / montañitas en el fairway (el green 'P' es plano sin desnivel)
      if (tile.type !== 'P' && tile.type !== 'S') {
        const eps = 0.45;
        const hx1 = getSmoothHeight(ball.x + eps, ball.z);
        const hx0 = getSmoothHeight(ball.x - eps, ball.z);
        const hz1 = getSmoothHeight(ball.x, ball.z + eps);
        const hz0 = getSmoothHeight(ball.x, ball.z - eps);
        const slopeX = (hx1 - hx0) / (2 * eps);
        const slopeZ = (hz1 - hz0) / (2 * eps);
        // Empuja suavemente cuesta abajo y frena cuesta arriba
        ball.vx -= slopeX * 0.0042;
        ball.vz -= slopeZ * 0.0042;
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
      else if (tile.type === 'P') fric = 0.974;
      ball.vx *= fric;
      ball.vz *= fric;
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
    strokesNumEl.textContent = String(holeStrokes);
    updateBallVisuals();
    syncBunkerClubLock();
    showClubSelector(!isOnGreen());
    renderHoleUI();
    showCallout(type === 'W' ? '💧 ¡Al agua! +1 golpe' : '🚩 ¡Out of Bounds! +1 golpe', 1300);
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
    let label = `Hoyo ${meta.num}: ${holeStrokes}`;
    if (holeStrokes === 1) label = '⭐ ¡HOYO EN UNO!';
    else if (diff <= -2) label = '🦅 ¡EAGLE!';
    else if (diff === -1) label = '🐦 ¡BIRDIE!';
    else if (diff === 0) label = '⛳ ¡PAR!';
    else if (diff === 1) label = 'Bogey (+1)';
    if (isNewRecord) label += ' · ¡RÉCORD!';

    showCallout(label, 1500);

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
        // Más estirado = oscilación mucho más rápida; menos estirado = más lenta y controlable
        swayPhase += 0.032 + Math.pow(base.power, 1.5) * 0.19;
      } else if (selectedClub === 'iron') {
        swayPhase += 0.03 + base.power * 0.07;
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
        if (aimLine) aimLine.visible = false;
        if (aimRing) aimRing.visible = false;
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
        const { dirX, dirZ, power } = getShotDirectionFromDrag(
          dragState.curX - dragState.startX,
          dragState.curY - dragState.startY
        );
        updateAimPreview(dirX, dirZ, power);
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
        if (aimLine) aimLine.visible = false;
        if (aimRing) aimRing.visible = false;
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
