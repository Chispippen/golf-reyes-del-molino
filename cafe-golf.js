// Golf Reyes del Molino — Café Golf 3D (Diorama Low-Poly estilo OK Golf / Vista Golf)
// 18 Hoyos inspirados en Club de Golf El Molino (León, Guanajuato)
// Cámara 3D orbital (izq/der/arriba/abajo) + Zoom + Viento + Ranking de Mejores Puntuaciones

(() => {
  const RECORDS_KEY = 'golf_reyes_molino_cafe_records_v1';

  // Leyenda de mapa 3D (8x8 o 9x9 tiles):
  // B = Tee (salida) | P = Green + Hoyo | G = Fairway | H = Fairway elevado
  // S = Bunker arena | R = Rough alto   | T = Árbol   | W = Agua | K = Peñasco (roca)
  const EL_MOLINO_3D_HOLES = [
    {
      num: 1, par: 4, yards: 416, si: 17, zone: 'Lagos',
      grid: [
        'TTRPPSTT',
        'TRGPPGGT',
        'RGGGGGRT',
        'WGGSGGGW',
        'RGGGGGRT',
        'TGGGGGGT',
        'TGRBGRGT',
        'TTGGGGTT'
      ]
    },
    {
      num: 2, par: 5, yards: 569, si: 9, zone: 'Lagos',
      grid: [
        'TTWWTPPT',
        'TRWGGPGT',
        'RRGGGSGT',
        'WGGHTGGT',
        'WGGHGGRW',
        'RGGHGGTW',
        'TRBGGGRT',
        'TTGGGRTT'
      ]
    },
    {
      num: 3, par: 4, yards: 325, si: 11, zone: 'Lagos',
      grid: [
        'TPPTRWWT',
        'TPGGWWGT',
        'TGSGGGGT',
        'RGGSGGWT',
        'WGGHTGWT',
        'WGGHGGGT',
        'TGGGBGRT',
        'TTGGGTTT'
      ]
    },
    {
      num: 4, par: 3, yards: 159, si: 15, zone: 'Lagos',
      grid: [
        'TTRPPSTT',
        'TRGPPGGT',
        'WWSGGSWW',
        'WWWWWWWW',
        'WWGGGGWW',
        'TRGGGGGT',
        'TGRBGRGT',
        'TTGGGGTT'
      ]
    },
    {
      num: 5, par: 4, yards: 441, si: 1, zone: 'Hcp 1 · Agua y OB',
      grid: [
        'TWWGPPST',
        'WWGGPPGT',
        'WWGGSGGT',
        'WWGGHTGT',
        'WWGGHGGT',
        'WWGGGGGT',
        'WRGBGGRT',
        'TTGGGTTT'
      ]
    },
    {
      num: 6, par: 4, yards: 435, si: 7, zone: 'Lagos',
      grid: [
        'TPPSTWWT',
        'TPGGWWGT',
        'TGGSGGGT',
        'WWGHTGGT',
        'WWGHGGGT',
        'RGGGGGWT',
        'TGGGBGRT',
        'TTGGGTTT'
      ]
    },
    {
      num: 7, par: 4, yards: 415, si: 3, zone: 'Lagos',
      grid: [
        'TTRPPSTT',
        'WGGPPGGW',
        'WGGSGGGW',
        'RGGGGGRT',
        'WGGHTGGW',
        'WGGHGGGW',
        'TGRBGRGT',
        'TTGGGGTT'
      ]
    },
    {
      num: 8, par: 3, yards: 185, si: 5, zone: 'Isla de Agua',
      grid: [
        'WWWWWWWW',
        'WWGPPGWW',
        'WWGPPGWW',
        'WWGSSGWW',
        'WWWWWWWW',
        'WWGGGGWW',
        'TGRBGRGT',
        'TTGGGGTT'
      ]
    },
    {
      num: 9, par: 5, yards: 513, si: 13, zone: 'Lagos · Curva S',
      grid: [
        'TTWSPPTT',
        'TRWGGPGT',
        'RRGGGSGT',
        'GGGHWWGT',
        'WGGHWWGT',
        'WGGGGGGT',
        'TRBGGGRT',
        'TTGGGTTT'
      ]
    },
    // ==================== SEGUNDA VUELTA: CAÑADAS Y PEÑASCOS ====================
    {
      num: 10, par: 4, yards: 392, si: 6, zone: 'Cañadas',
      grid: [
        'KPPSTWWK',
        'KPGGWWGK',
        'KGGSGGGK',
        'WWGHTGGK',
        'KRGHGGGK',
        'KGGGGGWT',
        'KGGGBGRK',
        'KKGGGKKK'
      ]
    },
    {
      num: 11, par: 5, yards: 559, si: 12, zone: 'Cañadas',
      grid: [
        'KKWWSPPK',
        'KRWGGPGK',
        'KRGGGSGK',
        'WGGHTGGK',
        'WGGHGGRW',
        'KGGHGGKW',
        'KRBGGGRK',
        'KKGGGKKK'
      ]
    },
    {
      num: 12, par: 3, yards: 165, si: 18, zone: 'Cañadas',
      grid: [
        'KKSPPPKK',
        'KRGPPGGK',
        'WWSGGSWW',
        'KWWWWWWK',
        'WWGGGGWW',
        'KRGGGGGK',
        'KGRBGRGK',
        'KKGGGGKK'
      ]
    },
    {
      num: 13, par: 5, yards: 575, si: 14, zone: 'Cañadas · 575 yds',
      grid: [
        'KKWSPPKK',
        'KRWGGPGK',
        'KRGGGSGK',
        'GGGHWWGK',
        'WGGHWWGK',
        'WGGGGGGK',
        'KRBGGGRK',
        'KKGGGKKK'
      ]
    },
    {
      num: 14, par: 4, yards: 455, si: 2, zone: 'Hcp 2 · Cañada',
      grid: [
        'KPPSTKKK',
        'KPGGWWGK',
        'KGGSGGGK',
        'WWGHTGGK',
        'WWGHGGGK',
        'KGGGGGKK',
        'KGGGBGRK',
        'KKGGGKKK'
      ]
    },
    {
      num: 15, par: 4, yards: 420, si: 4, zone: 'Cañadas',
      grid: [
        'KKWWSPPK',
        'KRWGGPGK',
        'KRGGSGGK',
        'KGGHTWWK',
        'KGGHGWWK',
        'KGGGGGGK',
        'KRBGGGRK',
        'KKGGGKKK'
      ]
    },
    {
      num: 16, par: 3, yards: 179, si: 16, zone: 'Cañada · Isla',
      grid: [
        'KWWWWWWK',
        'WWGPPGWW',
        'WWGPPGWW',
        'WWGSSGWW',
        'KWWWWWWK',
        'WWGGGGWW',
        'KGRBGRGK',
        'KKGGGGKK'
      ]
    },
    {
      num: 17, par: 4, yards: 455, si: 8, zone: 'Cañadas',
      grid: [
        'KKRPPSTK',
        'WGGPPGGW',
        'WGGSGGGW',
        'KGGHHGGK',
        'WGGHHGGW',
        'KGGGGGGK',
        'KGRBGRGK',
        'KKGGGGKK'
      ]
    },
    {
      num: 18, par: 4, yards: 397, si: 10, zone: 'Cierre · Peñascos',
      grid: [
        'KKSSSSKK',
        'KWGPPGWK',
        'KGGPPGGK',
        'KGGHHGGK',
        'WGGHHGGW',
        'KGGGGGGK',
        'KGRBGRGK',
        'KKGGGGKK'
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

  // ==================== RÉCORDS Y RANKING DE JUGADORES ====================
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

  // Importar récord compartido desde enlace de WhatsApp (?rec=...)
  function importSharedRecordFromUrl() {
    try {
      const params = new URLSearchParams(window.location.search);
      const recParam = params.get('rec');
      if (!recParam) return;
      const decoded = JSON.parse(decodeURIComponent(atob(recParam)));
      if (!decoded || !decoded.n || !decoded.h) return;
      const recs = loadRecords();
      const key = 'shared_' + decoded.n.toLowerCase().replace(/[^a-z0-9]/g, '_');
      recs[key] = {
        name: decoded.n,
        holes: decoded.h,
        updatedAt: Date.now()
      };
      saveRecords(recs);
    } catch {
      // ignore invalid share payload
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
    if (list.length === 0) {
      rankingListEl.innerHTML = `<p class="helper-text">Aún no hay puntuaciones registradas.</p>`;
      return;
    }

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

  // ==================== THREE.JS 3D ENGINE ====================
  const TILE_SIZE = 1.4;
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
  let camAzimuth = Math.PI * 0.25;  // 45° isométrico clásico
  let camPolar = 0.92;              // inclinación arriba/abajo
  let camRadius = 15.5;             // zoom
  let camTarget = { x: 0, y: 0.4, z: 0 };

  let currentHoleIdx = 0;
  let currentRoundScores = new Array(18).fill(null);
  let holeStrokes = 0;
  let interactMode = 'shoot'; // 'shoot' | 'camera'
  let wind = { angle: 0, speedKmh: 10, vx: 0, vz: 0 };
  let animId = null;
  let clockTime = 0;
  let calloutTimer = null;

  // Datos del hoyo 3D actual
  let gridRows = 8;
  let gridCols = 8;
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

  // Interacción táctil / mouse (1 dedo tirar o girar, 2 dedos pinch-zoom)
  let activePointers = new Map();
  let dragState = { mode: null, startX: 0, startY: 0, curX: 0, curY: 0, lastPinch: 0 };

  function initThree() {
    if (renderer || typeof THREE === 'undefined' || !canvas) return;
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);

    // Iluminación limpia de estudio (como tus capturas!)
    const hemi = new THREE.HemisphereLight(0xffffff, 0x7c8ea0, 0.95);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfffaf0, 1.05);
    sun.position.set(10, 18, 12);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 1024;
    sun.shadow.mapSize.height = 1024;
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 45;
    sun.shadow.camera.left = -10;
    sun.shadow.camera.right = 10;
    sun.shadow.camera.top = 10;
    sun.shadow.camera.bottom = -10;
    scene.add(sun);

    const fill = new THREE.DirectionalLight(0xdbeafe, 0.35);
    fill.position.set(-10, 8, -8);
    scene.add(fill);

    // Pelota 3D blanca
    const ballGeo = new THREE.SphereGeometry(0.16, 20, 20);
    const ballMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25, metalness: 0.05 });
    ballMesh = new THREE.Mesh(ballGeo, ballMat);
    ballMesh.castShadow = true;
    scene.add(ballMesh);

    // Sombra bajo la pelota
    const shGeo = new THREE.CircleGeometry(0.18, 16);
    const shMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.28, depthWrite: false });
    shadowMesh = new THREE.Mesh(shGeo, shMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    scene.add(shadowMesh);

    // Guía 3D de tiro (línea punteada + aro objetivo)
    const lineGeo = new THREE.BufferGeometry();
    const lineMat = new THREE.LineDashedMaterial({ color: 0xffffff, dashSize: 0.22, gapSize: 0.14 });
    aimLine = new THREE.Line(lineGeo, lineMat);
    aimLine.visible = false;
    scene.add(aimLine);

    const ringGeo = new THREE.RingGeometry(0.22, 0.30, 24);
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
    camPolar = Math.max(0.30, Math.min(1.22, camPolar));
    camRadius = Math.max(7.2, Math.min(24.0, camRadius));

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
    const h = ch === 'H' ? 0.38 : ch === 'S' ? -0.05 : ch === 'W' ? -0.22 : 0;
    return { type: ch, h, r, c };
  }

  // ==================== CONSTRUIR DIORAMA 3D DEL HOYO ====================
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
    const matDirtDark = new THREE.MeshStandardMaterial({ color: 0x5c361c, roughness: 0.95 });
    const matWater = new THREE.MeshStandardMaterial({
      color: 0x3a94cc,
      roughness: 0.15,
      metalness: 0.12,
      transparent: true,
      opacity: 0.88
    });
    const matSand = new THREE.MeshStandardMaterial({ color: 0xf4df8c, roughness: 0.9 });
    const matTreeDirt = new THREE.MeshStandardMaterial({ color: 0x6f4d2d, roughness: 0.95 });
    const matTrunk = new THREE.MeshStandardMaterial({ color: 0x4a2c16, roughness: 0.9 });
    const matLeaves1 = new THREE.MeshStandardMaterial({ color: 0x77b832, roughness: 0.72, flatShading: true });
    const matLeaves2 = new THREE.MeshStandardMaterial({ color: 0x5ea328, roughness: 0.72, flatShading: true });
    const matRoughTuft = new THREE.MeshStandardMaterial({ color: 0x3d8b27, roughness: 0.85, flatShading: true });
    const matRock = new THREE.MeshStandardMaterial({ color: 0x8c8478, roughness: 0.9, flatShading: true });

    let foundCup = false;
    let foundTee = false;

    for (let r = 0; r < gridRows; r++) {
      for (let c = 0; c < gridCols; c++) {
        const ch = holeGrid[r][c];
        const { x, z } = gridToWorld(r, c);
        const checker = (r + c) % 2 === 0;

        if (ch === 'W') {
          // Canal de agua cortado en el diorama
          const baseGeo = new THREE.BoxGeometry(TILE_SIZE, 0.55, TILE_SIZE);
          const base = new THREE.Mesh(baseGeo, matDirtDark);
          base.position.set(x, -0.85, z);
          courseGroup.add(base);

          const wGeo = new THREE.BoxGeometry(TILE_SIZE, 0.42, TILE_SIZE);
          const wMesh = new THREE.Mesh(wGeo, matWater);
          wMesh.position.set(x, -0.38, z);
          wMesh.receiveShadow = true;
          courseGroup.add(wMesh);
          continue;
        }

        const extraH = ch === 'H' ? 0.38 : 0;
        const slabH = 1.05 + extraH;

        let topColor = checker ? 0x87d446 : 0x72c23c;
        if (ch === 'P') topColor = checker ? 0xa5ea5c : 0x93de4d;
        else if (ch === 'R') topColor = checker ? 0x5ea432 : 0x51942a;
        else if (ch === 'S') topColor = 0xf4df8c;
        else if (ch === 'T' || ch === 'K') topColor = 0x6f4d2d;

        const topMat = new THREE.MeshStandardMaterial({ color: topColor, roughness: 0.8 });

        // Bloque de tierra + capa superior de pasto
        const dirtGeo = new THREE.BoxGeometry(TILE_SIZE, slabH - 0.14, TILE_SIZE);
        const dirt = new THREE.Mesh(dirtGeo, matDirtSide);
        dirt.position.set(x, (extraH - 1.05) / 2 - 0.07, z);
        dirt.receiveShadow = true;
        dirt.castShadow = true;
        courseGroup.add(dirt);

        const capH = ch === 'S' ? 0.10 : 0.16;
        const capGeo = new THREE.BoxGeometry(TILE_SIZE + 0.005, capH, TILE_SIZE + 0.005);
        const cap = new THREE.Mesh(capGeo, ch === 'S' ? matSand : ch === 'T' || ch === 'K' ? matTreeDirt : topMat);
        cap.position.set(x, extraH - capH / 2 + 0.02, z);
        cap.receiveShadow = true;
        courseGroup.add(cap);

        // Árbol low-poly estilizado (como en tus fotos!)
        if (ch === 'T') {
          const trunkGeo = new THREE.CylinderGeometry(0.08, 0.13, 0.55, 6);
          const trunk = new THREE.Mesh(trunkGeo, matTrunk);
          trunk.position.set(x, extraH + 0.27, z);
          trunk.castShadow = true;
          courseGroup.add(trunk);

          // Copa alargada low-poly (tronco de pirámide suavizado)
          const crownGeo = new THREE.CylinderGeometry(0.18, 0.42, 1.45, 6);
          const crown = new THREE.Mesh(crownGeo, checker ? matLeaves1 : matLeaves2);
          crown.position.set(x, extraH + 1.18, z);
          crown.rotation.y = (r * 0.7 + c * 1.1) % Math.PI;
          crown.castShadow = true;
          courseGroup.add(crown);

          treeObstacles.push({ x, z, r: 0.32 });
        }

        // Peñasco / roca low-poly (Segunda vuelta El Molino)
        if (ch === 'K') {
          const rockGeo = new THREE.DodecahedronGeometry(0.48, 0);
          const rock = new THREE.Mesh(rockGeo, matRock);
          rock.position.set(x, extraH + 0.28, z);
          rock.scale.set(1.1, 0.85, 0.95);
          rock.rotation.set(r * 0.5, c * 0.8, 0.2);
          rock.castShadow = true;
          rock.receiveShadow = true;
          courseGroup.add(rock);

          rockObstacles.push({ x, z, r: 0.48 });
        }

        // Mechones de pasto alto (Rough)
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

        // Hoyo y bandera roja (primer tile 'P' que encontremos con posición centrada)
        if (ch === 'P' && !foundCup) {
          foundCup = true;
          cupPos = { x, y: extraH + 0.03, z };

          const cupGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.04, 20);
          const cupMat = new THREE.MeshBasicMaterial({ color: 0x111827 });
          const cup = new THREE.Mesh(cupGeo, cupMat);
          cup.position.set(x, extraH + 0.015, z);
          courseGroup.add(cup);

          const poleGeo = new THREE.CylinderGeometry(0.03, 0.03, 1.85, 8);
          const poleMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.3, roughness: 0.3 });
          const pole = new THREE.Mesh(poleGeo, poleMat);
          pole.position.set(x, extraH + 0.92, z);
          pole.castShadow = true;
          courseGroup.add(pole);

          const flagGeo = new THREE.BoxGeometry(0.55, 0.30, 0.04);
          flagGeo.translate(0.27, 0, 0);
          const flagMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.5 });
          flagMesh = new THREE.Mesh(flagGeo, flagMat);
          flagMesh.position.set(x, extraH + 1.68, z);
          flagMesh.castShadow = true;
          courseGroup.add(flagMesh);
        }

        // Tee de salida
        if (ch === 'B' && !foundTee) {
          foundTee = true;
          teePos = { x, y: extraH + 0.16, z };
        }
      }
    }

    scene.add(courseGroup);
  }

  // ==================== CARGAR HOYO ====================
  function generateWind(meta) {
    const angle = Math.random() * Math.PI * 2;
    const speedKmh = Math.round((meta.num >= 10 ? 8 : 5) + Math.random() * 14);
    const force = speedKmh * 0.00014;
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
    updateBallVisuals();
    updateCameraTransform();
    renderHoleUI();
  }

  function renderHoleUI() {
    const meta = EL_MOLINO_3D_HOLES[currentHoleIdx];
    const recs = loadRecords();
    const me = getOrCreateUserRecord(recs);
    const best = me.holes[meta.num];
    const stars = calcStarsForHole(best, meta.par);

    holeTitleEl.textContent = `Hoyo ${meta.num}`;
    holeParEl.textContent = `Par ${meta.par} · ${meta.yards} yds · ${meta.zone}`;
    bestTextEl.textContent = `Mejor puntuación: ${typeof best === 'number' ? best : '—'}`;
    holeStarsEl.textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    strokesNumEl.textContent = String(holeStrokes);
    totalStarsEl.textContent = String(calcTotalStars(me));

    // Puntos de los 18 hoyos (mostramos una ventana limpia de 9 puntos centrada o todos compactos)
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
    // Convierte el arrastre de pantalla a vector XZ relativo al ángulo actual de la cámara 3D
    const forward = new THREE.Vector3();
    camera.getWorldDirection(forward);
    forward.y = 0;
    forward.normalize();
    const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();

    // Al jalar el dedo hacia abajo/atrás, disparamos hacia adelante
    const dir = new THREE.Vector3()
      .addScaledVector(right, -dxScreen)
      .addScaledVector(forward, dyScreen);

    const len = dir.length();
    if (len < 0.001) return { dirX: 0, dirZ: 0, power: 0 };
    dir.divideScalar(len);
    const power = Math.min(1, len / 135);
    return { dirX: dir.x, dirZ: dir.z, power };
  }

  function getMaxPowerForHole() {
    const meta = EL_MOLINO_3D_HOLES[currentHoleIdx];
    const tile = worldToTile(ball.x, ball.z);
    if (tile.type === 'P') return { speed: 0.17, loft: 0.0, isPutt: true };
    if (meta.par === 3) return { speed: 0.25, loft: 0.20, isPutt: false };
    if (meta.par === 5) return { speed: 0.30, loft: 0.22, isPutt: false };
    return { speed: 0.27, loft: 0.20, isPutt: false };
  }

  function shoot3D(dirX, dirZ, power) {
    if (ball.moving || power < 0.08) return;
    const prof = getMaxPowerForHole();
    ball.lastSafeX = ball.x;
    ball.lastSafeY = ball.y;
    ball.lastSafeZ = ball.z;

    ball.vx = dirX * prof.speed * power;
    ball.vz = dirZ * prof.speed * power;
    ball.vy = prof.loft * (0.45 + 0.55 * power);
    ball.inAir = prof.loft > 0.01 && power > 0.15;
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

    const steps = prof.isPutt ? 18 : 26;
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

    // Bandera ondeando en la dirección del viento
    if (flagMesh) {
      flagMesh.rotation.y = -wind.angle + Math.sin(clockTime * 3) * 0.14;
    }

    // Partículas 3D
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

    // Viento empuja la bola mientras vuela
    if (ball.inAir) {
      ball.vx += wind.vx;
      ball.vz += wind.vz;
    }

    ball.x += ball.vx;
    ball.z += ball.vz;

    const tile = worldToTile(ball.x, ball.z);
    const groundY = tile.h + 0.16;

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

      // Ajuste suave de altura si sube/baja terraza
      ball.y += (groundY - ball.y) * 0.35;

      // Colisiones con árboles y rocas
      for (const obs of [...treeObstacles, ...rockObstacles]) {
        const dx = ball.x - obs.x;
        const dz = ball.z - obs.z;
        const d = Math.hypot(dx, dz);
        const minD = obs.r + 0.16;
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

    // Revisar si emboca en el hoyo
    const spd = Math.hypot(ball.vx, ball.vz);
    const dCup = Math.hypot(ball.x - cupPos.x, ball.z - cupPos.z);
    if (dCup < 0.34 && Math.abs(ball.y - (cupPos.y + 0.13)) < 0.45 && spd < 0.20) {
      completeHole3D();
      return;
    }

    if (!ball.inAir && spd < 0.004) {
      ball.vx = 0;
      ball.vz = 0;
      ball.moving = false;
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
    spawn3DParticles(ball.x, ball.y, ball.z, type === 'W' ? 0xbae6fd : 0xfecaca, 14);
    holeStrokes++;
    ball.x = ball.lastSafeX;
    ball.y = ball.lastSafeY;
    ball.z = ball.lastSafeZ;
    ball.vx = 0; ball.vy = 0; ball.vz = 0;
    ball.moving = false;
    ball.inAir = false;
    strokesNumEl.textContent = String(holeStrokes);
    updateBallVisuals();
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

    // Guardar mejor puntuación del usuario en este hoyo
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

  // ==================== CONTROLES 3D (TIRAR + GIRAR CÁMARA + ZOOM) ====================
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
        // Pinch-to-zoom con 2 dedos
        const pts = [...activePointers.values()];
        dragState.mode = 'pinch';
        dragState.lastPinch = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        if (aimLine) aimLine.visible = false;
        if (aimRing) aimRing.visible = false;
        return;
      }

      const bScreen = getBallScreenPos();
      const distToBall = Math.hypot(e.clientX - bScreen.x, e.clientY - bScreen.y);

      if (e.button === 2 || interactMode === 'camera' || ball.moving || distToBall > 92) {
        // Mover cámara 3D (izquierda/derecha y arriba/abajo)
        dragState = { mode: 'orbit', startX: e.clientX, startY: e.clientY, curX: e.clientX, curY: e.clientY, lastPinch: 0 };
      } else {
        // Apuntar y jalar desde la pelota para tirar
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
        camRadius += delta * 0.035;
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

    // Zoom con rueda del mouse en PC
    canvas.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        camRadius += e.deltaY * 0.012;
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
    camRadius -= 2.0;
    updateCameraTransform();
  });

  btnZoomOut.addEventListener('click', () => {
    camRadius += 2.0;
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
