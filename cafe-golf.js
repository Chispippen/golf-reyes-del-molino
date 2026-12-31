// Golf Reyes del Molino — Café Golf 3D (Diorama Low-Poly · Club de Golf El Molino, León, Gto.)
// - Bola mate con hoyitos (bumpMap) y marca de arbolito Pinus torreyana
// - Agua azul más intenso
// - Putt raso automático a menos de 3 cuadros de la bandera
// - Hoyos más grandes y alargados (Par 3: 11x8, Par 4: 13x9, Par 5: 15x9)

(() => {
  const RECORDS_KEY = 'golf_reyes_molino_cafe_records_v1';

  // 18 Hoyos 3D inspirados directamente en los mapas reales de Club de Golf El Molino (León, Gto.)
  // Leyenda: B = Tee | P = Green + Hoyo | G = Fairway | H = Fairway elevado
  //          S = Bunker arena | R = Rough/cañada | T = Árbol | W = Agua azul | K = Peñasco/Roca
  const EL_MOLINO_3D_HOLES = [
    {
      // Hoyo 1 real: Recto con árboles abajo-izq, 3 bunkers al centro-izq, ligera curva izq al green
      num: 1, par: 4, yards: 416, si: 17, zone: 'Par 4 · 416 yds',
      grid: [
        'TTRPPPGTT',
        'TRGPPPSTT',
        'RGGGGGGGT',
        'RGGGGGGGT',
        'RGGSGGGGT',
        'RGSSGGGGT',
        'RGGGGGGGT',
        'RGGGGGGGT',
        'TTGGGGGGT',
        'TTGGGGGGT',
        'TTGBGGGRT',
        'TTTGGGGTT',
        'TTTTGGTTT'
      ]
    },
    {
      // Hoyo 2 real (Par 5 · 569 yds): Gran cadena de bunkers al centro-izq, giro a la izq pegado al lago largo arriba-izq y bunker junto al green
      num: 2, par: 5, yards: 569, si: 9, zone: 'Par 5 · Lago y Bunkers',
      grid: [
        'TWWSPPPTT',
        'TWWSPPPGT',
        'WWWGGGGGT',
        'WWWGGGGGT',
        'TWWGGGGGT',
        'TWWGGGGGT',
        'TTSSGGGGT',
        'TTSSGGGGT',
        'TTSSSGGGT',
        'TTSSGGGGT',
        'TTSSGGGGT',
        'TGGGGGGGT',
        'TGBGGGGRT',
        'TTGGGGGRT',
        'TTTGGGTTT'
      ]
    },
    {
      // Hoyo 3 real (Par 4 · 325 yds): Dogleg fuerte a la DERECHA rodeando gran lago derecho, 2 bunkers esquina izq y 3 bunkers atrás del green
      num: 3, par: 4, yards: 325, si: 11, zone: 'Par 4 · Dogleg Der.',
      grid: [
        'TTTSSSSST',
        'TTGGPPPGT',
        'TGGGPPPGW',
        'TSGGGGWWW',
        'TSGGGWWWW',
        'TGGGGWWWW',
        'TGGGGWWWW',
        'TGGGGWWWW',
        'TGGGGGWWG',
        'TGGGGGGGT',
        'TGGGGGGRT',
        'TGGGGGBGT',
        'TTTGGGTTT'
      ]
    },
    {
      // Hoyo 4 real (Par 3 · 159 yds): Lago abajo-der, racimo de 4-5 bunkers frente-der del green y bunker atrás-izq del green
      num: 4, par: 3, yards: 159, si: 15, zone: 'Par 3 · 159 yds',
      grid: [
        'TTSSPPPT',
        'TTGPPPGT',
        'TGGGSGGT',
        'TGGSSGGT',
        'TGGSSSGT',
        'TGGGGGGT',
        'TGGGGWWW',
        'TGGGGWWW',
        'TGGGBWWW',
        'TTGGGWWW',
        'TTTGGTTT'
      ]
    },
    {
      // Hoyo 5 real (Hcp 1): Lago continuo a lo largo de TODO el lado izquierdo + fairway angosto a la derecha
      num: 5, par: 4, yards: 441, si: 1, zone: 'Hcp 1 · Gran Lago Izq.',
      grid: [
        'TTGGPPPTT',
        'TRGGPPSTT',
        'WWGGGGGGT',
        'WWGGGGGGT',
        'WWWGGGGGT',
        'WWWGGGGGT',
        'WWWGGGGGT',
        'WWWGGGGGT',
        'WWGGGGGGT',
        'WWGGGGGRT',
        'TTGBGGGRT',
        'TTTGGGGTT',
        'TTTGGGTTT'
      ]
    },
    {
      // Hoyo 6 real: Recto con árboles densos a la izquierda, ensanche al centro y bunker a la derecha del green
      num: 6, par: 4, yards: 435, si: 7, zone: 'Par 4 · 435 yds',
      grid: [
        'TTTPPPSTT',
        'TTGPPPSGT',
        'TTGGGGGGT',
        'TTGGGGGGT',
        'TTGGGGGGT',
        'TGGGGGGGT',
        'RGGGGGGGT',
        'RGGGGGGGT',
        'TTGGGGGGT',
        'TTGGGGGGT',
        'TTGBGGGRT',
        'TTTGGGGTT',
        'TTTTGGTTT'
      ]
    },
    {
      // Hoyo 7 real: Dogleg ligero izquierda, bunkers al centro-izq y centro-der, green rodeado de bunkers
      num: 7, par: 4, yards: 415, si: 3, zone: 'Hcp 3 · Bunkers',
      grid: [
        'TTSPPPSTT',
        'TSGPPPGGT',
        'RGGGGGGGT',
        'RGGGGGGGT',
        'RGGSGGSGT',
        'RGGSGGSST',
        'RGGGGGGGT',
        'TGGGGGGGT',
        'TGGGGGGGT',
        'TTGGGGGRT',
        'TTGBGGGRT',
        'TTTGGGGTT',
        'TTTGGGTTT'
      ]
    },
    {
      // Hoyo 8 real: Par 3 recto sobre barranca rocosa (peñascos), bunker izq y bunker grande derecha
      num: 8, par: 3, yards: 185, si: 5, zone: 'Par 3 · Barranca',
      grid: [
        'TTRPPSTT',
        'TSGPPSTT',
        'KKKKKKKK',
        'RRRRRRRR',
        'RGGGGGGR',
        'RGGGGGGR',
        'RGGGGGGR',
        'TGGGGGGR',
        'TGRBGRGT',
        'TTGGGGTT',
        'TTTGGTTT'
      ]
    },
    {
      // Hoyo 9 real: Par 5 largo con barranca/árboles a la izq, 3 bunkers derecha en medio y bunkers derecha del green
      num: 9, par: 5, yards: 513, si: 13, zone: 'Par 5 · 513 yds',
      grid: [
        'KKTPPPSTT',
        'KRGPPPSGT',
        'KRGGGGGGT',
        'KRGGGGGGT',
        'KRGGGGGGT',
        'KRGGGGSGT',
        'KRGGGGSST',
        'KRGGGGGGT',
        'KRGGGGGGT',
        'KRGGGGGGT',
        'KRGGGGGGT',
        'KRGGGGGGT',
        'KRGBGGGRT',
        'KKGGGGGRT',
        'KKKGGGTTT'
      ]
    },
    {
      // Hoyo 10 real: Dogleg izquierda sobre gran cañada arbolada izquierda, bunker frente-izq del green
      num: 10, par: 4, yards: 392, si: 6, zone: 'Cañada · Dogleg Izq.',
      grid: [
        'KKTPPPKTT',
        'KKSPPPGGT',
        'KKGGGGGGT',
        'KKGGGGGGT',
        'KKKGGGGGT',
        'KKKGGGGGT',
        'KKKKGGGGT',
        'KKKKGGGGT',
        'KKKGGGGGT',
        'KKKGGGGGT',
        'KKKGBGGKT',
        'KKKGGGGKK',
        'KKKKGGKKK'
      ]
    },
    {
      // Hoyo 11 real: Par 5 largo bordeando cañada a la izquierda y giro fuerte a la izq con bunkers protegiendo green
      num: 11, par: 5, yards: 559, si: 12, zone: 'Par 5 · Cañada Izq.',
      grid: [
        'KKKSSPPKK',
        'KKKPPPGKT',
        'KKGSGGSKT',
        'KKKGGGSGT',
        'KKKKGGGGT',
        'KKKKGGGGT',
        'KKKKGGGGT',
        'KKKKGGGGT',
        'KKKKGGGGT',
        'KKKKGGGGT',
        'KKKGGGGGT',
        'KKKGGGGGT',
        'KKKGBGGKT',
        'KKKGGGGKK',
        'KKKKGGKKK'
      ]
    },
    {
      // Hoyo 12 real: Par 3 recto con dos bunkers grandes protegiendo la izquierda del green
      num: 12, par: 3, yards: 165, si: 18, zone: 'Par 3 · Bunkers Izq.',
      grid: [
        'TTSSPPPT',
        'TTSSPPPT',
        'TGGGGGGT',
        'TGGGGGGT',
        'TGGGGGGT',
        'TGGGGGGT',
        'TGGGGGGT',
        'TGGGGGGT',
        'TGRBGRGT',
        'TTGGGGTT',
        'TTTGGTTT'
      ]
    },
    {
      // Hoyo 13 real: Par 5 más largo (575 yds), bunker izq a mitad, giro ligero a la derecha al green con bunkers izq y der
      num: 13, par: 5, yards: 575, si: 14, zone: 'Par 5 · 575 yds',
      grid: [
        'KKKSPPSTK',
        'KKKGPPPGK',
        'KKKGGGGGK',
        'KKGGGGGGK',
        'KKGGGGGGK',
        'KGGGGGGKK',
        'KGGGGGGKK',
        'KSGGGGKKK',
        'KSGGGGKKK',
        'KGGGGGGKK',
        'KGGGGGGKK',
        'KGGGGGGKK',
        'KKGBGGGKK',
        'KKGGGGGKK',
        'KKKGGGKKK'
      ]
    },
    {
      // Hoyo 14 real (Hcp 2): 3 bunkers escalonados al centro-der, LAGO a la derecha antes del green, bunkers izq/der green
      num: 14, par: 4, yards: 455, si: 2, zone: 'Hcp 2 · Lago Der.',
      grid: [
        'KKSPPPSTK',
        'KKGPPPGKK',
        'KKGGGGGWW',
        'KKGGGGWWW',
        'KGGGGGGWW',
        'KGGGSGGKK',
        'KGGGGSGKK',
        'KGGGGSGKK',
        'KGGGGGGKK',
        'KGGGGGGKK',
        'KKGBGGGKK',
        'KKGGGGGKK',
        'KKKGGGKKK'
      ]
    },
    {
      // Hoyo 15 real: Dogleg izquierda con LAGO a la derecha en la salida y GRAN LAGO oscuro pegado al green a la izquierda
      num: 15, par: 4, yards: 420, si: 4, zone: 'Hcp 4 · Doble Lago',
      grid: [
        'WWWGPPPKK',
        'WWWGPPPGK',
        'WWWGGGGGK',
        'WWGGGGGGK',
        'KKGGGGGGK',
        'KKGGGGGGK',
        'KKKGGGGGK',
        'KKKGGGGWW',
        'KKKGGGGWW',
        'KKGGGGWWW',
        'KKGBGGGKK',
        'KKGGGGGKK',
        'KKKGGGKKK'
      ]
    },
    {
      // Hoyo 16 real: Par 3 sobre cañada con GRAN BUNKER a la frente-izquierda del green y bunker chico derecha
      num: 16, par: 3, yards: 179, si: 16, zone: 'Par 3 · Gran Bunker',
      grid: [
        'KKGPPPSK',
        'KSSPPPGK',
        'KSSGGGGK',
        'KSSGGGGK',
        'KKKKKKKK',
        'KRRRRRRK',
        'KGGGGGGK',
        'KGGGGGGK',
        'KGRBGRGK',
        'KKGGGGKK',
        'KKKGGKKK'
      ]
    },
    {
      // Hoyo 17 real: Par 4 largo en cañada, bunker alargado a la izq + chico der, bunker frente-izq del green
      num: 17, par: 4, yards: 455, si: 8, zone: 'Par 4 · 455 yds',
      grid: [
        'KKKPPPKKK',
        'KKSPPPGGK',
        'KKGGGGGGK',
        'KKGGGGGGK',
        'KKGGGGGGK',
        'KKGGGGSGK',
        'KKSGGGGGK',
        'KKSGGGGGK',
        'KKGGGGGGK',
        'KKGGGGGGK',
        'KKGBGGGKK',
        'KKGGGGGKK',
        'KKKGGGKKK'
      ]
    },
    {
      // Hoyo 18 real: Salida sobre cañada, ligera curva a la derecha hacia green rodeado por enorme bunker en herradura atrás
      num: 18, par: 4, yards: 397, si: 10, zone: 'Cierre · Bunker Herradura',
      grid: [
        'KKSSSSSKK',
        'KSSPPPSSK',
        'KKGPPPGKK',
        'KKGGGGGGK',
        'KKGGGGGGK',
        'KGGGGGGKK',
        'KGGGGGGKK',
        'KGGGGGGKK',
        'KKKKKKKKK',
        'KKRRRRRKK',
        'KKGBGGGKK',
        'KKGGGGGKK',
        'KKKGGGKKK'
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

  // ==================== TEXTURA DE BOLA MATE CON HOYITOS Y PINUS TORREYANA ====================
  function createGolfBallTextures() {
    const W = 512, H = 256;

    // 1. Color map (blanco mate + hoyitos suaves + marca pequeña Pinus torreyana)
    const colorCanvas = document.createElement('canvas');
    colorCanvas.width = W;
    colorCanvas.height = H;
    const cctx = colorCanvas.getContext('2d');

    cctx.fillStyle = '#f3f4f1';
    cctx.fillRect(0, 0, W, H);

    // 2. Bump map (hoyitos 3D reales en relieve)
    const bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = W;
    bumpCanvas.height = H;
    const bctx = bumpCanvas.getContext('2d');

    bctx.fillStyle = '#ffffff';
    bctx.fillRect(0, 0, W, H);

    // Dibujar patrón de hoyitos (dimples) en cuadrícula hexagonal
    const rows = 14;
    const cols = 28;
    for (let r = 1; r < rows; r++) {
      const y = (r / rows) * H;
      const offset = (r % 2) * (W / cols / 2);
      const latScale = Math.sin((r / rows) * Math.PI);
      const rx = 5.4;
      const ry = Math.max(2.6, 5.4 * latScale);

      for (let c = 0; c < cols; c++) {
        const x = (c / cols) * W + offset;

        // Sombreado sutil del hoyito en mapa de color
        const cg = cctx.createRadialGradient(x - 1, y - 1, 0.5, x, y, rx);
        cg.addColorStop(0, '#d9ddd8');
        cg.addColorStop(0.75, '#e8ebe6');
        cg.addColorStop(1, '#f3f4f1');
        cctx.fillStyle = cg;
        cctx.beginPath();
        cctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
        cctx.fill();

        // Profundidad en bump map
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

    // Marca pequeña de arbolito tipo Pinus torreyana (en ambos hemisferios de la bola)
    function drawTorreyPineMark(cx, cy, s) {
      cctx.save();
      cctx.translate(cx, cy);
      cctx.scale(s, s);

      // Tronco curvado icónico del Pinus torreyana (inclinado por el viento)
      cctx.strokeStyle = '#3f2e1e';
      cctx.lineWidth = 3.2;
      cctx.lineCap = 'round';
      cctx.beginPath();
      cctx.moveTo(-2, 16);
      cctx.quadraticCurveTo(-5, 5, 2, -6);
      cctx.stroke();

      // Ramas laterales
      cctx.lineWidth = 2.0;
      cctx.beginPath();
      cctx.moveTo(-1, 3);
      cctx.lineTo(-10, -2);
      cctx.moveTo(1, -1);
      cctx.lineTo(11, -5);
      cctx.stroke();

      // Copa amplia en capas tipo pino torreyana (verde bosque oscuro)
      cctx.fillStyle = '#0f5132';
      cctx.beginPath();
      cctx.ellipse(0, -10, 15, 6.5, -0.1, 0, Math.PI * 2);
      cctx.fill();

      cctx.fillStyle = '#157347';
      cctx.beginPath();
      cctx.ellipse(-9, -4, 9.5, 4.5, -0.15, 0, Math.PI * 2);
      cctx.ellipse(10, -6, 10, 4.8, 0.1, 0, Math.PI * 2);
      cctx.fill();

      // Línea base de pasto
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
  const TILE_SIZE = 1.45;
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

  // Cámara orbital 3D (izq/der + arriba/abajo + zoom)
  let camAzimuth = Math.PI * 0.26;
  let camPolar = 0.88;
  let camRadius = 19.5;
  let camTarget = { x: 0, y: 0.3, z: 0 };

  let currentHoleIdx = 0;
  let currentRoundScores = new Array(18).fill(null);
  let holeStrokes = 0;
  let interactMode = 'shoot';
  let wind = { angle: 0, speedKmh: 10, vx: 0, vz: 0 };
  let animId = null;
  let clockTime = 0;
  let calloutTimer = null;

  let gridRows = 13;
  let gridCols = 9;
  let holeGrid = [];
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
    camera = new THREE.PerspectiveCamera(37, 1, 0.1, 120);

    const hemi = new THREE.HemisphereLight(0xffffff, 0x7c8ea0, 0.92);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfffaf0, 1.05);
    sun.position.set(12, 22, 14);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 1024;
    sun.shadow.mapSize.height = 1024;
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 60;
    sun.shadow.camera.left = -15;
    sun.shadow.camera.right = 15;
    sun.shadow.camera.top = 15;
    sun.shadow.camera.bottom = -15;
    scene.add(sun);

    const fill = new THREE.DirectionalLight(0xdbeafe, 0.35);
    fill.position.set(-12, 10, -10);
    scene.add(fill);

    // Bola de golf 3D mate con hoyitos y marca Pinus torreyana
    const { colorTex, bumpTex } = createGolfBallTextures();
    const ballGeo = new THREE.SphereGeometry(0.19, 28, 24);
    const ballMat = new THREE.MeshStandardMaterial({
      map: colorTex,
      bumpMap: bumpTex,
      bumpScale: 0.035,
      roughness: 0.82,   // Acabado mate (menos brillosa)
      metalness: 0.0
    });
    ballMesh = new THREE.Mesh(ballGeo, ballMat);
    ballMesh.castShadow = true;
    scene.add(ballMesh);

    // Sombra bajo la pelota
    const shGeo = new THREE.CircleGeometry(0.21, 16);
    const shMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.28, depthWrite: false });
    shadowMesh = new THREE.Mesh(shGeo, shMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    scene.add(shadowMesh);

    // Guía 3D de tiro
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
    camRadius = Math.max(6.5, Math.min(32.0, camRadius));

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

  function worldToTile(x, z) {
    const c = Math.round(x / TILE_SIZE + (gridCols - 1) / 2);
    const r = Math.round(z / TILE_SIZE + (gridRows - 1) / 2);
    if (r < 0 || r >= gridRows || c < 0 || c >= gridCols) return { type: 'O', h: 0 };
    const ch = holeGrid[r][c];
    const h = ch === 'H' ? 0.40 : ch === 'S' ? -0.05 : ch === 'W' ? -0.22 : 0;
    return { type: ch, h, r, c };
  }

  // ==================== CONSTRUIR DIORAMA 3D ====================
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
    flagMesh = null;

    const meta = EL_MOLINO_3D_HOLES[idx];
    holeGrid = meta.grid.map((row) => row.split(''));
    gridRows = holeGrid.length;
    gridCols = holeGrid[0].length;

    const matDirtSide = new THREE.MeshStandardMaterial({ color: 0x7a4b2a, roughness: 0.92 });
    const matWaterBed = new THREE.MeshStandardMaterial({ color: 0x0a3b6e, roughness: 0.95 });
    // Azul mucho más intenso y profundo para lagos/aguas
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
    // Materiales de piedra 3D natural (arenisca, cantera y basalto cálido de León, sin aspecto caricatura)
    const matRockMain = new THREE.MeshStandardMaterial({ color: 0x7b523b, roughness: 0.94, metalness: 0.02, flatShading: true });
    const matRockDark = new THREE.MeshStandardMaterial({ color: 0x5c3d2e, roughness: 0.96, metalness: 0.02, flatShading: true });
    const matRockLight = new THREE.MeshStandardMaterial({ color: 0x947058, roughness: 0.92, metalness: 0.02, flatShading: true });

    // Calcular centro del green (promedio de tiles 'P') para colocar la bandera bien centrada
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

        const extraH = ch === 'H' ? 0.40 : 0;
        const slabH = 1.05 + extraH;

        let topColor = checker ? 0x87d446 : 0x72c23c;
        if (ch === 'P') topColor = checker ? 0xa5ea5c : 0x93de4d;
        else if (ch === 'R') topColor = checker ? 0x5ea432 : 0x51942a;
        else if (ch === 'S') topColor = 0xf4df8c;
        else if (ch === 'T' || ch === 'K') topColor = 0x6f4d2d;

        const topMat = new THREE.MeshStandardMaterial({ color: topColor, roughness: 0.82 });

        const dirtGeo = new THREE.BoxGeometry(TILE_SIZE, slabH - 0.14, TILE_SIZE);
        const dirt = new THREE.Mesh(dirtGeo, matDirtSide);
        dirt.position.set(x, (extraH - 1.05) / 2 - 0.07, z);
        dirt.receiveShadow = true;
        dirt.castShadow = true;
        courseGroup.add(dirt);

        const capH = ch === 'S' ? 0.11 : 0.16;
        const capW = ch === 'S' ? TILE_SIZE * 1.16 : TILE_SIZE + 0.005;
        const capGeo = new THREE.BoxGeometry(capW, capH, capW);
        const cap = new THREE.Mesh(capGeo, ch === 'S' ? matSand : ch === 'T' || ch === 'K' ? matTreeDirt : topMat);
        cap.position.set(x, extraH - capH / 2 + (ch === 'S' ? 0.035 : 0.02), z);
        cap.receiveShadow = true;
        courseGroup.add(cap);

        if (ch === 'T') {
          // Árbol 3D frondoso con copa amplia en múltiples capas
          const trunkGeo = new THREE.CylinderGeometry(0.10, 0.16, 0.65, 7);
          const trunk = new THREE.Mesh(trunkGeo, matTrunk);
          trunk.position.set(x, extraH + 0.32, z);
          trunk.castShadow = true;
          courseGroup.add(trunk);

          const crownGroup = new THREE.Group();
          const mainCrownGeo = new THREE.DodecahedronGeometry(0.68, 0);
          const mainCrown = new THREE.Mesh(mainCrownGeo, checker ? matLeaves1 : matLeaves2);
          mainCrown.position.set(0, 1.15, 0);
          mainCrown.scale.set(1.12, 1.08, 1.12);
          mainCrown.castShadow = true;
          mainCrown.receiveShadow = true;
          crownGroup.add(mainCrown);

          const side1Geo = new THREE.DodecahedronGeometry(0.46, 0);
          const side1 = new THREE.Mesh(side1Geo, matLeaves2);
          side1.position.set(0.34, 0.96, 0.24);
          side1.castShadow = true;
          crownGroup.add(side1);

          const side2Geo = new THREE.DodecahedronGeometry(0.44, 0);
          const side2 = new THREE.Mesh(side2Geo, matLeaves1);
          side2.position.set(-0.32, 1.02, -0.22);
          side2.castShadow = true;
          crownGroup.add(side2);

          const topCrownGeo = new THREE.DodecahedronGeometry(0.42, 0);
          const topCrown = new THREE.Mesh(topCrownGeo, matLeaves1);
          topCrown.position.set(0.05, 1.62, -0.04);
          topCrown.castShadow = true;
          crownGroup.add(topCrown);

          crownGroup.position.set(x, extraH, z);
          crownGroup.rotation.y = (r * 0.7 + c * 1.1) % Math.PI;
          courseGroup.add(crownGroup);

          treeObstacles.push({ x, z, r: 0.42 });
        }

        if (ch === 'K') {
          // Formación de piedras 3D facetadas estilo realista (peñasco principal + rocas secundarias encajadas)
          const rockGroup = new THREE.Group();
          const seed = (r * 31 + c * 17) % 10;

          // Peñasco principal angular (poliedro irregular facetado)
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

          const mainRock = new THREE.Mesh(mainGeo, seed % 2 === 0 ? matRockMain : matRockDark);
          mainRock.position.set(0, 0.36, 0);
          mainRock.scale.set(1.18, 0.95 + (seed % 3) * 0.14, 1.05);
          mainRock.rotation.set(0.15, (r * 0.6 + c * 0.9), 0.1);
          mainRock.castShadow = true;
          mainRock.receiveShadow = true;
          rockGroup.add(mainRock);

          // Roca secundaria apoyada en la base
          const subGeo = new THREE.DodecahedronGeometry(0.32, 0);
          const subRock = new THREE.Mesh(subGeo, matRockLight);
          subRock.position.set(0.32 * (seed % 2 === 0 ? 1 : -1), 0.18, 0.26);
          subRock.scale.set(1.25, 0.72, 0.95);
          subRock.rotation.set(0.3, seed * 0.5, -0.2);
          subRock.castShadow = true;
          subRock.receiveShadow = true;
          rockGroup.add(subRock);

          // Piedra pequeña complementaria
          const smGeo = new THREE.DodecahedronGeometry(0.20, 0);
          const smRock = new THREE.Mesh(smGeo, matRockDark);
          smRock.position.set(-0.34, 0.11, -0.22);
          smRock.scale.set(1.3, 0.65, 1.1);
          smRock.castShadow = true;
          smRock.receiveShadow = true;
          rockGroup.add(smRock);

          rockGroup.position.set(x, extraH, z);
          courseGroup.add(rockGroup);

          rockObstacles.push({ x, z, r: 0.58 });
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

    // Colocar el hoyo y bandera centrados en el green
    cupPos = { x: avgPX, y: 0.03, z: avgPZ };

    const cupGeo = new THREE.CylinderGeometry(0.25, 0.25, 0.04, 20);
    const cupMat = new THREE.MeshBasicMaterial({ color: 0x111827 });
    const cup = new THREE.Mesh(cupGeo, cupMat);
    cup.position.set(cupPos.x, 0.015, cupPos.z);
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
    // Viento moderado y jugable (3 a 14 km/h)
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

    camTarget = { x: 0, y: 0.3, z: 0 };
    camRadius = meta.par === 5 ? 23.0 : meta.par === 3 ? 17.5 : 20.5;
    updateBallVisuals();
    updateCameraTransform();
    renderHoleUI();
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
    if (curTile.type === 'S') stateTag = ' · 🏖️ Arena (-60% potencia)';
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

  // ==================== DISPARO Y FÍSICA 3D ====================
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

    // 1) Si cae en trampa de arena ('S'): pierde ~60% de potencia (queda al 40% con vuelo alto de sand)
    if (tile.type === 'S') {
      return { speed: 0.115, loft: 0.17, isPutt: false, inSand: true };
    }

    // 2) A menos de 3 cuadros de la bandera (o en green): golpe raso por debajo tipo Putter
    if (isWithinPuttRange()) {
      return { speed: 0.19, loft: 0.0, isPutt: true, inSand: false };
    }

    // 3) Par 3: permite llegar directo a la bandera desde la salida
    if (meta.par === 3) {
      return { speed: 0.255, loft: 0.20, isPutt: false, inSand: false };
    }

    // 4) Par 4 y Par 5: potencia calibrada para que NO se pueda llegar en 1 tiro directo a la bandera desde la salida
    //    (exige jugar a fairway y luego atacar el green en 2 o 3 tiros reales)
    if (meta.par === 5) {
      return { speed: 0.245, loft: 0.20, isPutt: false, inSand: false };
    }
    return { speed: 0.23, loft: 0.19, isPutt: false, inSand: false };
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

    // Rotación realista de la bola para que se noten los hoyitos y el arbolito Pinus torreyana rodando
    if (ballMesh) {
      ballMesh.rotation.x += ball.vz * 4.2;
      ballMesh.rotation.z -= ball.vx * 4.2;
    }

    const tile = worldToTile(ball.x, ball.z);
    const groundY = tile.h + 0.19;

    if (ball.inAir) {
      ball.y += ball.vy;
      ball.vy -= 0.012;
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

    if (!ball.inAir && spd < 0.004) {
      ball.vx = 0;
      ball.vz = 0;
      ball.moving = false;
      renderHoleUI(); // Actualiza si ya entró a rango de Putt (< 3 cuadros)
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
    renderHoleUI();
    showCallout(type === 'W' ? '💧 ¡Al agua! +1 golpe' : '🚩 ¡Fuera! +1 golpe', 1200);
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

  // ==================== LOOP 3D ====================
  function animate3D() {
    stepPhysics3D();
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
        const { dirX, dirZ, power } = getShotDirectionFromDrag(
          dragState.curX - dragState.startX,
          dragState.curY - dragState.startY
        );
        if (aimLine) aimLine.visible = false;
        if (aimRing) aimRing.visible = false;
        if (power >= 0.08) shoot3D(dirX, dirZ, power);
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
