// Golf Reyes del Molino — Café Golf · 18 Hoyos Club de Golf El Molino (León, Gto.)
// Diseño inspirado en Von Hagge, Smelek & Baril:
// - Primera Vuelta (1–9): Zona de múltiples lagos compactos y fairways abiertos (incl. Hoyo 5 SI 1 con OB derecho)
// - Segunda Vuelta (10–18): Cañadas, peñascos/riscos, arroyos compactos y Hoyo 18 con peñascos y bunker trasero

(() => {
  const WORLD_W = 600;
  const WORLD_H = 820;

  // 18 hoyos individuales inspirados en Club de Golf El Molino (León, Guanajuato · Par 72 · Blancas 7,055 yds)
  const EL_MOLINO_HOLES = [
    {
      num: 1, par: 4, yards: 416, si: 17, zone: 'Lagos',
      note: 'Green con bunker de arena y pasto',
      tee: { x: 300, y: 735 }, green: { x: 315, y: 145, r: 46 },
      fw: [[200,765],[400,765],[420,440],[395,95],[220,95],[185,440]],
      lakes: [[135,540,42,32,0.2],[465,460,44,30,-0.15],[150,285,38,28,0.1],[450,240,36,26,-0.2]],
      bunkers: [[255,155,24,15,0.4],[370,130,26,16,-0.3],[225,430,22,14,0.2]],
      rocks: [], trees: 10, obRight: false
    },
    {
      num: 2, par: 5, yards: 569, si: 9, zone: 'Lagos',
      note: 'Par 5 largo con lagunas encadenadas',
      tee: { x: 235, y: 740 }, green: { x: 395, y: 130, r: 46 },
      fw: [[155,770],[315,770],[355,470],[475,205],[455,80],[325,85],[215,390],[145,595]],
      lakes: [[130,455,44,30,0.25],[435,520,46,32,-0.2],[245,250,40,26,0.15],[485,310,38,28,-0.1],[315,175,32,22,0.3]],
      bunkers: [[340,120,24,14,0.2],[445,165,24,15,-0.4],[290,465,22,14,0.1]],
      rocks: [], trees: 11, obRight: false
    },
    {
      num: 3, par: 4, yards: 325, si: 11, zone: 'Lagos',
      note: 'Par 4 corto técnico con agua al frente',
      tee: { x: 375, y: 725 }, green: { x: 205, y: 165, r: 46 },
      fw: [[295,755],[455,755],[455,515],[340,320],[275,110],[135,115],[140,260],[285,495]],
      lakes: [[235,515,44,28,0.2],[145,380,42,30,-0.2],[275,260,38,24,0.15],[455,345,40,28,-0.1]],
      bunkers: [[150,145,24,14,-0.3],[255,135,22,14,0.3],[355,470,22,14,0]],
      rocks: [], trees: 10, obRight: false
    },
    {
      num: 4, par: 3, yards: 159, si: 15, zone: 'Lagos',
      note: 'Par 3 sobre lagunas compactas',
      tee: { x: 300, y: 660 }, green: { x: 295, y: 215, r: 50 },
      fw: [[210,720],[390,720],[425,490],[420,145],[175,145],[180,490]],
      lakes: [[225,430,46,30,0.15],[375,420,46,30,-0.15],[165,255,38,26,0.2],[435,265,38,26,-0.2]],
      bunkers: [[230,205,24,15,0.4],[360,195,24,15,-0.3],[295,145,26,14,0]],
      rocks: [], trees: 8, obRight: false
    },
    {
      num: 5, par: 4, yards: 441, si: 1, zone: 'Lagos · OB Der.',
      note: 'Hándicap 1 · Cadena de agua y OB derecho',
      tee: { x: 255, y: 735 }, green: { x: 350, y: 135, r: 44 },
      fw: [[175,765],[340,765],[385,460],[425,175],[405,85],[275,90],[215,390],[165,585]],
      lakes: [[155,585,44,30,0.2],[145,420,46,32,-0.1],[185,270,42,28,0.15],[260,185,36,24,-0.2],[435,360,36,26,0]],
      bunkers: [[295,120,24,14,0.3],[405,155,24,15,-0.3],[265,455,22,14,0.1]],
      rocks: [], trees: 10, obRight: true
    },
    {
      num: 6, par: 4, yards: 435, si: 7, zone: 'Lagos',
      note: 'Dogleg izquierda con espejos de agua',
      tee: { x: 385, y: 730 }, green: { x: 195, y: 145, r: 46 },
      fw: [[305,760],[465,760],[470,520],[385,330],[265,95],[125,95],[120,240],[295,480]],
      lakes: [[180,530,44,30,0.2],[145,365,42,28,-0.15],[295,250,38,24,0.2],[465,365,38,26,-0.15]],
      bunkers: [[135,140,24,14,-0.2],[245,125,24,14,0.3],[355,445,22,14,0]],
      rocks: [], trees: 10, obRight: false
    },
    {
      num: 7, par: 4, yards: 415, si: 3, zone: 'Lagos',
      note: 'Fairway estrecho entre lagunas',
      tee: { x: 300, y: 735 }, green: { x: 280, y: 135, r: 45 },
      fw: [[205,765],[395,765],[405,440],[375,85],[200,85],[185,440]],
      lakes: [[135,565,42,30,0.1],[465,520,42,30,-0.1],[140,340,40,28,0.2],[455,280,42,28,-0.2],[355,195,34,22,0.1]],
      bunkers: [[220,145,24,14,0.3],[335,115,24,14,-0.2],[255,420,22,14,0]],
      rocks: [], trees: 11, obRight: false
    },
    {
      num: 8, par: 3, yards: 185, si: 5, zone: 'Lagos',
      note: 'Par 3 exigente rodeado de lagunas',
      tee: { x: 300, y: 660 }, green: { x: 315, y: 215, r: 50 },
      fw: [[215,720],[385,720],[400,545],[395,145],[220,145],[200,545]],
      lakes: [[225,455,46,32,0.15],[380,450,46,32,-0.15],[175,260,42,28,0.2],[445,255,42,28,-0.2],[315,345,38,24,0]],
      bunkers: [[250,190,24,14,0.3],[375,185,24,14,-0.3]],
      rocks: [], trees: 8, obRight: false
    },
    {
      num: 9, par: 5, yards: 513, si: 13, zone: 'Lagos',
      note: 'Cierre de primera vuelta en S con agua',
      tee: { x: 240, y: 740 }, green: { x: 350, y: 125, r: 46 },
      fw: [[160,770],[325,770],[425,535],[335,330],[455,165],[425,75],[255,80],[180,305],[260,520],[150,635]],
      lakes: [[155,485,44,30,0.2],[455,390,44,30,-0.2],[225,215,40,26,0.15],[455,610,40,28,-0.15],[425,215,34,24,0.2]],
      bunkers: [[290,115,24,14,0.2],[410,145,24,14,-0.3],[320,490,22,14,0]],
      rocks: [], trees: 10, obRight: false
    },
    // ==================== SEGUNDA VUELTA: CAÑADAS, PEÑASCOS Y ARROYOS ====================
    {
      num: 10, par: 4, yards: 392, si: 6, zone: 'Cañadas',
      note: 'Entrada a cañadas con peñascos y arroyos',
      tee: { x: 375, y: 730 }, green: { x: 205, y: 150, r: 46 },
      fw: [[295,760],[455,760],[460,525],[375,335],[275,95],[135,95],[130,245],[290,485]],
      lakes: [[180,520,42,26,0.25],[285,275,38,24,-0.2],[445,355,38,26,0.15],[135,355,36,24,-0.1]],
      bunkers: [[150,145,24,14,-0.2],[260,130,24,14,0.3],[350,455,22,14,0]],
      rocks: [[95,435,28,20],[495,470,30,22],[105,225,26,18],[475,210,28,20]],
      trees: 9, obRight: false
    },
    {
      num: 11, par: 5, yards: 559, si: 12, zone: 'Cañadas',
      note: 'Par 5 entre riscos y lagunas chicas',
      tee: { x: 225, y: 740 }, green: { x: 405, y: 130, r: 46 },
      fw: [[145,770],[305,770],[345,480],[475,215],[460,80],[330,85],[215,385],[140,590]],
      lakes: [[415,530,44,28,-0.2],[150,440,40,26,0.2],[265,255,38,24,0.15],[475,335,38,26,-0.15]],
      bunkers: [[345,120,24,14,0.2],[455,165,24,14,-0.3],[280,470,22,14,0]],
      rocks: [[95,555,30,20],[505,445,32,22],[195,180,26,18],[510,165,26,18]],
      trees: 10, obRight: false
    },
    {
      num: 12, par: 3, yards: 165, si: 18, zone: 'Cañadas',
      note: 'Par 3 escénico entre riscos y arroyo',
      tee: { x: 300, y: 660 }, green: { x: 345, y: 210, r: 48 },
      fw: [[210,720],[390,720],[425,495],[435,145],[220,145],[195,495]],
      lakes: [[215,435,44,28,0.2],[355,425,42,26,-0.2],[205,245,38,26,0.15],[455,275,36,24,-0.15]],
      bunkers: [[280,200,24,14,0.3],[405,195,24,14,-0.3],[345,145,26,14,0]],
      rocks: [[110,360,30,22],[505,390,30,22],[135,175,26,18]],
      trees: 8, obRight: false
    },
    {
      num: 13, par: 5, yards: 575, si: 14, zone: 'Cañadas',
      note: 'El más largo de El Molino (575 yds)',
      tee: { x: 245, y: 745 }, green: { x: 345, y: 120, r: 45 },
      fw: [[165,775],[325,775],[430,545],[335,335],[455,165],[425,70],[250,75],[175,305],[260,525],[155,640]],
      lakes: [[155,495,44,28,0.2],[455,405,42,28,-0.2],[215,215,38,24,0.15],[445,235,36,24,-0.15],[465,615,38,26,0]],
      bunkers: [[285,115,24,14,0.2],[405,135,24,14,-0.3],[315,495,22,14,0]],
      rocks: [[95,385,30,22],[515,505,30,22],[120,165,26,18],[510,150,26,18]],
      trees: 10, obRight: false
    },
    {
      num: 14, par: 4, yards: 455, si: 2, zone: 'Cañadas',
      note: 'Hándicap 2 · Cañada con peñascos y agua',
      tee: { x: 380, y: 735 }, green: { x: 195, y: 140, r: 45 },
      fw: [[300,765],[460,765],[465,515],[380,325],[265,90],[125,90],[120,240],[290,485]],
      lakes: [[170,535,44,28,0.2],[140,365,42,26,-0.15],[295,250,38,24,0.2],[465,360,38,26,-0.15]],
      bunkers: [[135,145,24,14,-0.2],[250,120,24,14,0.3],[355,440,22,14,0]],
      rocks: [[510,490,32,22],[505,255,30,20],[90,455,28,20],[95,245,26,18]],
      trees: 9, obRight: false
    },
    {
      num: 15, par: 4, yards: 420, si: 4, zone: 'Cañadas',
      note: 'Dogleg derecha hacia green con agua',
      tee: { x: 220, y: 730 }, green: { x: 405, y: 145, r: 46 },
      fw: [[145,760],[300,760],[325,475],[485,220],[470,85],[330,90],[185,380],[135,585]],
      lakes: [[430,505,44,28,-0.2],[315,265,40,26,0.25],[135,365,38,26,0.1],[485,285,36,24,-0.2]],
      bunkers: [[345,130,24,14,0.2],[460,170,24,14,-0.3],[275,455,22,14,0]],
      rocks: [[95,480,30,20],[510,400,30,22],[210,165,26,18]],
      trees: 9, obRight: false
    },
    {
      num: 16, par: 3, yards: 179, si: 16, zone: 'Cañadas',
      note: 'Par 3 entre riscos y 4 lagunas',
      tee: { x: 300, y: 660 }, green: { x: 285, y: 215, r: 50 },
      fw: [[215,720],[385,720],[400,545],[395,145],[195,145],[200,545]],
      lakes: [[215,450,44,28,0.15],[385,445,44,28,-0.15],[165,255,40,26,0.2],[425,250,40,26,-0.2],[300,340,36,22,0]],
      bunkers: [[225,195,24,14,0.3],[350,190,24,14,-0.3]],
      rocks: [[105,375,30,22],[505,365,30,22],[130,155,26,18],[480,155,26,18]],
      trees: 7, obRight: false
    },
    {
      num: 17, par: 4, yards: 455, si: 8, zone: 'Cañadas',
      note: 'Penúltimo hoyo largo entre cañada y agua',
      tee: { x: 300, y: 735 }, green: { x: 315, y: 135, r: 45 },
      fw: [[205,765],[395,765],[405,440],[390,85],[215,85],[190,440]],
      lakes: [[140,550,42,28,0.1],[460,505,42,28,-0.1],[145,320,40,26,0.2],[460,265,40,26,-0.2]],
      bunkers: [[255,140,24,14,0.3],[375,130,24,14,-0.2],[270,435,22,14,0]],
      rocks: [[95,435,30,20],[505,390,30,20],[105,195,26,18],[505,180,26,18]],
      trees: 9, obRight: false
    },
    {
      num: 18, par: 4, yards: 397, si: 10, zone: 'Cierre · Peñascos',
      note: 'Cierre icónico: peñascos y gran bunker atrás',
      tee: { x: 255, y: 735 }, green: { x: 350, y: 165, r: 46 },
      fw: [[175,765],[340,765],[375,470],[455,215],[435,105],[265,110],[195,395],[160,585]],
      lakes: [[155,480,42,28,0.2],[445,465,42,28,-0.2],[245,275,38,24,0.15],[465,270,36,24,-0.15]],
      // Gran bunker trasero icónico del Hoyo 18 de El Molino + laterales
      bunkers: [[350,96,52,18,0],[285,175,24,14,0.3],[415,180,24,14,-0.3]],
      rocks: [[105,610,34,24],[495,585,34,24],[110,335,34,24],[505,365,34,24],[150,155,30,22],[495,140,30,22]],
      trees: 8, obRight: false
    }
  ];

  // Potencia mejorada y vuelo automático según el Par del hoyo y la superficie
  function getAutoShotProfile() {
    if (!holeData) {
      return { maxDist: 420, flightRatio: 0.68, maxHeight: 78, friction: 0.962, isPutt: false };
    }
    const surf = getSurface(ball.x, ball.y);
    const distToGreen = dist(ball.x, ball.y, holeData.green.x, holeData.green.y);

    if (surf === 'green') {
      return { maxDist: 190, flightRatio: 0, maxHeight: 0, friction: 0.974, isPutt: true };
    }
    if (distToGreen < 145) {
      return { maxDist: 245, flightRatio: 0.80, maxHeight: 70, friction: 0.93, isPutt: false };
    }

    const par = holeData.meta.par;
    if (par === 3) {
      return { maxDist: 400, flightRatio: 0.78, maxHeight: 84, friction: 0.94, isPutt: false };
    }
    if (par === 5) {
      return { maxDist: 490, flightRatio: 0.70, maxHeight: 84, friction: 0.968, isPutt: false };
    }
    return { maxDist: 445, flightRatio: 0.72, maxHeight: 80, friction: 0.96, isPutt: false };
  }

  // ==================== DOM ====================
  const btnOpenCafe = document.getElementById('btn-coffee-golf');
  const btnHome = document.getElementById('cafe-btn-home');
  const btnPrev = document.getElementById('cafe-btn-prev');
  const btnNext = document.getElementById('cafe-btn-next');
  const btnRetry = document.getElementById('cafe-btn-retry');
  const subtitleEl = document.getElementById('cafe-subtitle');
  const flagsBarEl = document.getElementById('cafe-flags-bar');
  const parLabelEl = document.getElementById('cafe-par-label');
  const strokesNumEl = document.getElementById('cafe-strokes-num');
  const canvasWrap = document.getElementById('cafe-canvas-wrap');
  const canvas = document.getElementById('cafe-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const calloutEl = document.getElementById('cafe-callout');
  const hintEl = document.getElementById('cafe-hint');

  const winSpotlight = document.getElementById('cafe-win-spotlight');
  const winGrid = document.getElementById('cafe-win-grid');
  const btnWa = document.getElementById('cafe-btn-wa');
  const btnReplay = document.getElementById('cafe-btn-replay');
  const btnNewCourse = document.getElementById('cafe-btn-new-course');
  const btnBackMenu = document.getElementById('cafe-btn-back-menu');

  // ==================== PRNG ====================
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // ==================== ESTADO ====================
  let currentHoleIdx = 0;
  let holeScores = new Array(18).fill(null);
  let holeStrokes = 0;
  let holeData = null;
  let currentShotProfile = null;
  let wind = { angle: 0, speedKmh: 12, vx: 0, vy: 0 };
  let windStreaks = [];
  let particles = [];
  let waterTime = 0;
  let animId = null;
  let calloutTimer = null;

  let ball = {
    x: 300, y: 710, z: 0,
    vx: 0, vy: 0, vz: 0,
    lastSafeX: 300, lastSafeY: 710,
    moving: false, inAir: false
  };

  let drag = { active: false, startX: 0, startY: 0, curX: 0, curY: 0 };
  let view = { scale: 1, offsetX: 0, offsetY: 0, dpr: 1 };

  // ==================== VIENTO ====================
  function generateWindForHole(meta) {
    const angle = Math.random() * Math.PI * 2;
    const base = meta.num >= 10 ? 9 : 6; // En las cañadas (10–18) sopla un poco más
    const speedKmh = Math.round(base + Math.random() * 14);
    const force = speedKmh * 0.0044;
    wind = {
      angle,
      speedKmh,
      vx: Math.cos(angle) * force,
      vy: Math.sin(angle) * force
    };

    windStreaks = [];
    for (let i = 0; i < 14; i++) {
      windStreaks.push({
        x: Math.random() * WORLD_W,
        y: Math.random() * WORLD_H,
        len: 26 + Math.random() * 34,
        alpha: 0.14 + Math.random() * 0.22
      });
    }
  }

  // ==================== CONSTRUCCIÓN DE CADA HOYO ====================
  function buildElMolinoHole(meta) {
    const rand = mulberry32(meta.num * 9137 + meta.yards * 17);
    const tee = { ...meta.tee };
    const green = { ...meta.green, cupR: 11 };
    const fairwayPts = meta.fw.map(([x, y]) => ({ x, y }));
    const lakes = meta.lakes.map(([x, y, rx, ry, rot]) => ({ x, y, rx, ry, rot }));
    const bunkers = meta.bunkers.map(([x, y, rx, ry, rot]) => ({ x, y, rx, ry, rot }));
    const rocks = meta.rocks.map(([x, y, rx, ry]) => ({ x, y, rx, ry }));

    const trees = [];
    for (let i = 0; i < meta.trees; i++) {
      for (let tries = 0; tries < 30; tries++) {
        const tx = i % 2 === 0 ? 45 + rand() * 110 : 445 + rand() * 110;
        const ty = 95 + rand() * 640;
        const tr = 14 + rand() * 8;
        const bad =
          dist(tx, ty, tee.x, tee.y) < 70 ||
          dist(tx, ty, green.x, green.y) < green.r + tr + 16 ||
          lakes.some((l) => pointInEllipse(tx, ty, l.x, l.y, l.rx + tr + 6, l.ry + tr + 6, l.rot)) ||
          bunkers.some((b) => dist(tx, ty, b.x, b.y) < Math.max(b.rx, b.ry) + tr + 6) ||
          rocks.some((r) => dist(tx, ty, r.x, r.y) < Math.max(r.rx, r.ry) + tr + 6) ||
          trees.some((t) => dist(tx, ty, t.x, t.y) < t.r + tr + 10);
        if (!bad) {
          trees.push({ x: tx, y: ty, r: tr, shade: rand() > 0.45 ? '#156b42' : '#1e7f4e' });
          break;
        }
      }
    }

    return { meta, tee, green, fairwayPts, lakes, bunkers, rocks, trees };
  }

  function dist(x1, y1, x2, y2) {
    return Math.hypot(x2 - x1, y2 - y1);
  }

  function pointInPoly(x, y, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i].x, yi = poly[i].y;
      const xj = poly[j].x, yj = poly[j].y;
      const intersect = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-9) + xi;
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function pointInEllipse(x, y, cx, cy, rx, ry, rot = 0) {
    const dx = x - cx;
    const dy = y - cy;
    const cos = Math.cos(-rot);
    const sin = Math.sin(-rot);
    const lx = dx * cos - dy * sin;
    const ly = dx * sin + dy * cos;
    return (lx * lx) / (rx * rx) + (ly * ly) / (ry * ry) <= 1;
  }

  function getSurface(x, y) {
    if (!holeData) return 'rough';
    if (x < 12 || x > WORLD_W - 12 || y < 12 || y > WORLD_H - 12) return 'ob';
    // Hoyo 5 de El Molino: O.B. oficial en el costado derecho
    if (holeData.meta.obRight && x > WORLD_W - 58) return 'ob';
    if (dist(x, y, holeData.green.x, holeData.green.y) <= holeData.green.r) return 'green';
    for (const b of holeData.bunkers) {
      if (pointInEllipse(x, y, b.x, b.y, b.rx, b.ry, b.rot)) return 'bunker';
    }
    for (const l of holeData.lakes) {
      if (pointInEllipse(x, y, l.x, l.y, l.rx, l.ry, l.rot)) return 'water';
    }
    if (pointInPoly(x, y, holeData.fairwayPts)) return 'fairway';
    return 'rough';
  }

  // ==================== CONTROL DE HOYOS ====================
  function loadHole(idx) {
    currentHoleIdx = Math.max(0, Math.min(17, idx));
    const meta = EL_MOLINO_HOLES[currentHoleIdx];
    holeData = buildElMolinoHole(meta);
    generateWindForHole(meta);
    holeStrokes = 0;
    particles = [];

    ball = {
      x: holeData.tee.x,
      y: holeData.tee.y,
      z: 0,
      vx: 0, vy: 0, vz: 0,
      lastSafeX: holeData.tee.x,
      lastSafeY: holeData.tee.y,
      moving: false,
      inAir: false
    };

    subtitleEl.textContent = `Hoyo ${meta.num}/18 · Par ${meta.par} · ${meta.yards} yds · ${meta.note}`;
    parLabelEl.textContent = `PAR ${meta.par}`;
    renderHud();
    hintEl.classList.remove('hidden');
  }

  function getTotalVsPar() {
    let strokes = 0, parSum = 0, played = 0;
    for (let i = 0; i < 18; i++) {
      if (holeScores[i] !== null) {
        strokes += holeScores[i];
        parSum += EL_MOLINO_HOLES[i].par;
        played++;
      }
    }
    return { strokes, parSum, diff: strokes - parSum, played };
  }

  function formatVsPar(diff) {
    if (diff === 0) return 'E';
    return diff > 0 ? `+${diff}` : String(diff);
  }

  function renderHud() {
    strokesNumEl.textContent = String(holeStrokes);
    const tot = getTotalVsPar();
    const meta = EL_MOLINO_HOLES[currentHoleIdx];
    flagsBarEl.innerHTML = `
      <span class="cafe-flag-pill done">⛳ H${meta.num}/18 · SI ${meta.si}</span>
      <span class="cafe-flag-pill">${meta.zone}</span>
      <span class="cafe-flag-pill">Ronda: ${tot.played}/18 (${formatVsPar(tot.diff)})</span>
    `;
  }

  function showCallout(text, duration = 1400) {
    calloutEl.textContent = text;
    calloutEl.classList.remove('hidden');
    clearTimeout(calloutTimer);
    calloutTimer = setTimeout(() => calloutEl.classList.add('hidden'), duration);
  }

  function spawnParticles(x, y, color, count = 18) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 1.5 + Math.random() * 4.2;
      particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 1,
        color,
        r: 2.5 + Math.random() * 3.5
      });
    }
  }

  // ==================== FÍSICA ====================
  function shoot(dx, dy, power) {
    if (ball.moving || power < 0.08) return;
    const profile = getAutoShotProfile();
    currentShotProfile = profile;
    const len = Math.hypot(dx, dy) || 1;
    const nx = dx / len;
    const ny = dy / len;

    ball.lastSafeX = ball.x;
    ball.lastSafeY = ball.y;

    const targetDist = profile.maxDist * power;
    if (profile.flightRatio > 0) {
      const airTime = 24 + power * 26;
      const airDist = targetDist * profile.flightRatio;
      const speed = airDist / airTime;
      ball.vx = nx * speed;
      ball.vy = ny * speed;
      ball.vz = (profile.maxHeight * (0.55 + 0.45 * power)) / (airTime * 0.25);
      ball.z = 1;
      ball.inAir = true;
    } else {
      const speed = targetDist * (1 - profile.friction) * 1.22;
      ball.vx = nx * speed;
      ball.vy = ny * speed;
      ball.vz = 0;
      ball.z = 0;
      ball.inAir = false;
    }

    ball.moving = true;
    holeStrokes++;
    hintEl.classList.add('hidden');
    renderHud();
  }

  function stepPhysics() {
    waterTime += 0.025;

    const wsSpeed = Math.max(0.8, wind.speedKmh * 0.14);
    const wdx = Math.cos(wind.angle) * wsSpeed;
    const wdy = Math.sin(wind.angle) * wsSpeed;
    for (const s of windStreaks) {
      s.x += wdx;
      s.y += wdy;
      if (s.x < -50) s.x = WORLD_W + 40;
      if (s.x > WORLD_W + 50) s.x = -40;
      if (s.y < -50) s.y = WORLD_H + 40;
      if (s.y > WORLD_H + 50) s.y = -40;
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.94;
      p.vy *= 0.94;
      p.life -= 0.032;
      if (p.life <= 0) particles.splice(i, 1);
    }

    if (!ball.moving || !holeData) return;

    const profile = currentShotProfile || getAutoShotProfile();

    if (ball.inAir) {
      const heightFactor = 0.65 + Math.min(1.2, ball.z / 55);
      ball.vx += wind.vx * heightFactor;
      ball.vy += wind.vy * heightFactor;
    }

    ball.x += ball.vx;
    ball.y += ball.vy;

    if (ball.inAir) {
      ball.z += ball.vz;
      ball.vz -= 0.62;
      if (ball.z <= 0) {
        ball.z = 0;
        ball.inAir = false;
        const surf = getSurface(ball.x, ball.y);
        if (surf === 'water' || surf === 'ob') {
          handleHazard(surf);
          return;
        }
        const damp = profile.flightRatio >= 0.8 ? 0.38 : 0.64;
        ball.vx *= damp;
        ball.vy *= damp;
        if (surf === 'bunker') {
          ball.vx *= 0.24;
          ball.vy *= 0.24;
          spawnParticles(ball.x, ball.y, '#fcd34d', 10);
        } else {
          spawnParticles(ball.x, ball.y, '#ffffff', 6);
        }
      }
    } else {
      const surf = getSurface(ball.x, ball.y);
      if (surf === 'water' || surf === 'ob') {
        handleHazard(surf);
        return;
      }

      // Rebote en árboles
      for (const t of holeData.trees) {
        const d = dist(ball.x, ball.y, t.x, t.y);
        const minD = t.r * 0.72 + 5;
        if (d < minD && d > 0.01) {
          const nx = (ball.x - t.x) / d;
          const ny = (ball.y - t.y) / d;
          ball.x = t.x + nx * minD;
          ball.y = t.y + ny * minD;
          const dot = ball.vx * nx + ball.vy * ny;
          ball.vx = (ball.vx - 2 * dot * nx) * 0.58;
          ball.vy = (ball.vy - 2 * dot * ny) * 0.58;
          spawnParticles(ball.x, ball.y, '#4ade80', 7);
        }
      }

      // Rebote en peñascos / rocas (Segunda vuelta de El Molino)
      for (const r of holeData.rocks) {
        const rr = (r.rx + r.ry) * 0.48;
        const d = dist(ball.x, ball.y, r.x, r.y);
        const minD = rr + 5;
        if (d < minD && d > 0.01) {
          const nx = (ball.x - r.x) / d;
          const ny = (ball.y - r.y) / d;
          ball.x = r.x + nx * minD;
          ball.y = r.y + ny * minD;
          const dot = ball.vx * nx + ball.vy * ny;
          ball.vx = (ball.vx - 2 * dot * nx) * 0.75;
          ball.vy = (ball.vy - 2 * dot * ny) * 0.75;
          spawnParticles(ball.x, ball.y, '#cbd5e1', 8);
        }
      }

      let fric = profile.friction;
      if (surf === 'bunker') fric = 0.84;
      else if (surf === 'rough') fric = 0.915;
      else if (surf === 'green') fric = 0.972;
      else fric = 0.955;

      ball.vx *= fric;
      ball.vy *= fric;
    }

    const speed = Math.hypot(ball.vx, ball.vy);
    const dCup = dist(ball.x, ball.y, holeData.green.x, holeData.green.y);
    if (ball.z < 10 && dCup < holeData.green.cupR + 6 && speed < 7.2) {
      completeCurrentHole();
      return;
    }

    if (!ball.inAir && speed < 0.14) {
      ball.vx = 0;
      ball.vy = 0;
      ball.moving = false;
    }
  }

  function handleHazard(surf) {
    spawnParticles(ball.x, ball.y, surf === 'water' ? '#e0f2fe' : '#fecaca', 18);
    holeStrokes++;
    ball.x = ball.lastSafeX;
    ball.y = ball.lastSafeY;
    ball.z = 0;
    ball.vx = 0; ball.vy = 0; ball.vz = 0;
    ball.moving = false;
    ball.inAir = false;
    renderHud();
    showCallout(surf === 'water' ? '💧 ¡Al agua! +1 golpe' : '🚩 ¡OB! +1 golpe', 1200);
  }

  function completeCurrentHole() {
    const meta = holeData.meta;
    holeScores[currentHoleIdx] = holeStrokes;
    ball.x = holeData.green.x;
    ball.y = holeData.green.y;
    ball.z = 0;
    ball.vx = 0; ball.vy = 0; ball.vz = 0;
    ball.moving = false;
    ball.inAir = false;

    spawnParticles(holeData.green.x, holeData.green.y, '#fde047', 26);
    spawnParticles(holeData.green.x, holeData.green.y, '#22c55e', 18);
    renderHud();

    const diff = holeStrokes - meta.par;
    let label = `Hoyo ${meta.num}: ${holeStrokes}`;
    if (holeStrokes === 1) label = '⭐ ¡HOYO EN UNO!';
    else if (diff <= -2) label = '🦅 ¡EAGLE!';
    else if (diff === -1) label = '🐦 ¡BIRDIE!';
    else if (diff === 0) label = '⛳ ¡PAR!';
    else if (diff === 1) label = `Bogey (+1)`;
    else label = `+${diff} (${holeStrokes} golpes)`;

    showCallout(label, 1400);

    setTimeout(() => {
      if (currentHoleIdx < 17) {
        loadHole(currentHoleIdx + 1);
      } else {
        openWinModal();
      }
    }, 1350);
  }

  function openWinModal() {
    const user = window.GolfApp ? window.GolfApp.getUserName() : 'Jugador';
    const tot = getTotalVsPar();
    winSpotlight.innerHTML = `
      <span class="winner-spotlight-badge">⛳ CLUB DE GOLF EL MOLINO · LEÓN, GTO.</span>
      <div class="winner-spotlight-name">${tot.strokes} Golpes (${formatVsPar(tot.diff)})</div>
      <div class="winner-spotlight-stats">${window.GolfApp.escapeHtml(user)} · ${tot.played}/18 hoyos (Par ${tot.parSum})</div>
    `;

    winGrid.innerHTML = EL_MOLINO_HOLES.map((m, i) => {
      const sc = holeScores[i];
      return `
        <div class="cafe-win-badge">
          <span>H${m.num} (P${m.par})</span>
          <strong>${sc !== null ? sc : '—'}</strong>
        </div>
      `;
    }).join('');

    window.GolfApp.openModal('cafe-win-modal');
  }

  btnWa.addEventListener('click', () => {
    const user = window.GolfApp ? window.GolfApp.getUserName() : '';
    const tot = getTotalVsPar();
    const text = [
      '☕ *Café Golf · Club de Golf El Molino (León, Gto.)*',
      user ? `Jugador: *${user}*` : '',
      `Resultado: *${tot.strokes} golpes (${formatVsPar(tot.diff)})* en ${tot.played} hoyos`,
      '',
      'Juega los 18 hoyos de El Molino aquí:',
      window.GolfApp.getShareUrl()
    ]
      .filter(Boolean)
      .join('\n');
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });

  // ==================== RENDERIZADO ====================
  function resizeCanvas() {
    if (!canvas || !canvasWrap) return;
    const rect = canvasWrap.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);

    const scale = Math.min(rect.width / WORLD_W, rect.height / WORLD_H);
    view = {
      scale,
      offsetX: (rect.width - WORLD_W * scale) / 2,
      offsetY: (rect.height - WORLD_H * scale) / 2,
      dpr
    };
  }

  function screenToWorld(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (clientX - rect.left - view.offsetX) / view.scale,
      y: (clientY - rect.top - view.offsetY) / view.scale
    };
  }

  function drawWindCompass(ctx, w) {
    const cx = w - 46;
    const cy = 46;
    const r = 30;

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(7, 38, 25, 0.84)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#eab308';
    ctx.stroke();

    ctx.translate(cx, cy);
    ctx.rotate(wind.angle);
    ctx.beginPath();
    ctx.moveTo(-14, 0);
    ctx.lineTo(13, 0);
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(15, 0);
    ctx.lineTo(6, -6);
    ctx.lineTo(6, 6);
    ctx.closePath();
    ctx.fillStyle = '#fde047';
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`💨 ${wind.speedKmh} km/h`, cx, cy + r + 14);
    ctx.restore();
  }

  function draw() {
    if (!ctx || !holeData) return;
    const w = canvas.width / view.dpr;
    const h = canvas.height / view.dpr;

    ctx.save();
    ctx.scale(view.dpr, view.dpr);

    // Fondo rough (más cálido/cañada en la segunda vuelta 10–18)
    const roughGrad = ctx.createLinearGradient(0, 0, 0, h);
    if (holeData.meta.num >= 10) {
      roughGrad.addColorStop(0, '#2a6f41');
      roughGrad.addColorStop(1, '#235933');
    } else {
      roughGrad.addColorStop(0, '#2a7d46');
      roughGrad.addColorStop(1, '#1e6336');
    }
    ctx.fillStyle = roughGrad;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.translate(view.offsetX, view.offsetY);
    ctx.scale(view.scale, view.scale);

    // Fairway moldeado
    drawPolyPath(holeData.fairwayPts);
    const fwGrad = ctx.createLinearGradient(0, 80, 0, WORLD_H - 60);
    fwGrad.addColorStop(0, '#58c769');
    fwGrad.addColorStop(1, '#3fa853');
    ctx.fillStyle = fwGrad;
    ctx.fill();

    ctx.save();
    drawPolyPath(holeData.fairwayPts);
    ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    for (let sy = 40; sy < WORLD_H; sy += 42) {
      ctx.fillRect(0, sy, WORLD_W, 21);
    }
    ctx.restore();

    drawPolyPath(holeData.fairwayPts);
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#2d8841';
    ctx.stroke();

    // Estacas blancas de O.B. en el costado derecho del Hoyo 5 (como en El Molino real)
    if (holeData.meta.obRight) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx.setLineDash([8, 8]);
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(WORLD_W - 58, 60);
      ctx.lineTo(WORLD_W - 58, WORLD_H - 40);
      ctx.stroke();
      ctx.setLineDash([]);
      for (let sy = 90; sy < WORLD_H - 50; sy += 75) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(WORLD_W - 62, sy, 8, 14);
      }
      ctx.fillStyle = '#fecaca';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText('O.B.', WORLD_W - 44, 410);
      ctx.restore();
    }

    // Múltiples lagos compactos
    for (const l of holeData.lakes) {
      drawLake(l);
    }

    // Peñascos / Riscos (Segunda vuelta y cierre Hoyo 18 de El Molino)
    for (const r of holeData.rocks) {
      ctx.save();
      ctx.translate(r.x, r.y);
      ctx.beginPath();
      ctx.ellipse(3, 5, r.rx, r.ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(0, 0, r.rx, r.ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#8b8378';
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = '#57534e';
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(-r.rx * 0.2, -r.ry * 0.2, r.rx * 0.52, r.ry * 0.42, -0.2, 0, Math.PI * 2);
      ctx.fillStyle = '#a8a29e';
      ctx.fill();
      ctx.restore();
    }

    // Bunkers
    for (const b of holeData.bunkers) {
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, b.rx, b.ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#f8e2a8';
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = '#d4ae5e';
      ctx.stroke();
      ctx.restore();
    }

    // Green y bandera
    const g = holeData.green;
    ctx.beginPath();
    ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
    ctx.fillStyle = '#80e580';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#44b556';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(g.x, g.y, g.cupR, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();

    const flagDir = Math.cos(wind.angle) >= 0 ? 1 : -1;
    const flutter = Math.sin(waterTime * (2 + wind.speedKmh * 0.15)) * (2 + wind.speedKmh * 0.12);
    ctx.beginPath();
    ctx.moveTo(g.x, g.y);
    ctx.lineTo(g.x, g.y - 40);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(g.x, g.y - 40);
    ctx.lineTo(g.x + 27 * flagDir, g.y - 32 + flutter);
    ctx.lineTo(g.x, g.y - 22);
    ctx.closePath();
    ctx.fillStyle = '#ef4444';
    ctx.fill();

    // Tee box
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fillRect(holeData.tee.x - 22, holeData.tee.y - 8, 44, 16);

    // Guía de tiro
    if (drag.active && !ball.moving) {
      const pullX = drag.startX - drag.curX;
      const pullY = drag.startY - drag.curY;
      const pullLen = Math.hypot(pullX, pullY);
      const power = Math.min(1, pullLen / 125);
      if (power >= 0.08) {
        const profile = getAutoShotProfile();
        const aimDist = profile.maxDist * power;
        const nx = pullX / (pullLen || 1);
        const ny = pullY / (pullLen || 1);
        const endX = ball.x + nx * aimDist;
        const endY = ball.y + ny * aimDist;

        ctx.save();
        ctx.setLineDash([7, 7]);
        ctx.beginPath();
        ctx.moveTo(ball.x, ball.y);
        ctx.lineTo(endX, endY);
        ctx.strokeStyle = power > 0.8 ? '#fde047' : '#ffffff';
        ctx.lineWidth = 3.5;
        ctx.stroke();
        ctx.restore();

        ctx.beginPath();
        ctx.arc(endX, endY, 10 + power * 6, 0, Math.PI * 2);
        ctx.strokeStyle = power > 0.8 ? '#fde047' : '#ffffff';
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }
    }

    // Pelota y sombra
    ctx.beginPath();
    ctx.ellipse(ball.x + 2, ball.y + 4, 6.5, 4.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,0.34)';
    ctx.fill();

    const bs = 1 + ball.z * 0.011;
    ctx.beginPath();
    ctx.arc(ball.x, ball.y - ball.z, 6.5 * bs, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = '#334155';
    ctx.stroke();

    // Árboles
    for (const t of holeData.trees) {
      ctx.beginPath();
      ctx.arc(t.x + 4, t.y + 6, t.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2);
      ctx.fillStyle = t.shade;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(t.x - t.r * 0.25, t.y - t.r * 0.25, t.r * 0.55, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      ctx.fill();
    }

    // Ráfagas de viento
    ctx.save();
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    const cosW = Math.cos(wind.angle);
    const sinW = Math.sin(wind.angle);
    for (const s of windStreaks) {
      ctx.strokeStyle = `rgba(255, 255, 255, ${s.alpha})`;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x + cosW * s.len, s.y + sinW * s.len);
      ctx.stroke();
    }
    ctx.restore();

    for (const p of particles) {
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.restore();

    drawWindCompass(ctx, w);
    ctx.restore();
  }

  function drawLake(l) {
    ctx.save();
    ctx.translate(l.x, l.y);
    ctx.rotate(l.rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, l.rx + 5, l.ry + 5, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0, 0, l.rx, l.ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#1898c0';
    ctx.fill();
    ctx.beginPath();
    const waveOff = Math.sin(waterTime + l.x) * 4;
    ctx.ellipse(-l.rx * 0.18 + waveOff, -l.ry * 0.18, l.rx * 0.42, l.ry * 0.2, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    ctx.fill();
    ctx.restore();
  }

  function drawPolyPath(pts) {
    ctx.beginPath();
    for (let i = 0; i < pts.length; i++) {
      const p0 = pts[i];
      const p1 = pts[(i + 1) % pts.length];
      const mx = (p0.x + p1.x) / 2;
      const my = (p0.y + p1.y) / 2;
      if (i === 0) ctx.moveTo(mx, my);
      else ctx.quadraticCurveTo(p0.x, p0.y, mx, my);
    }
    const firstMidX = (pts[0].x + pts[1].x) / 2;
    const firstMidY = (pts[0].y + pts[1].y) / 2;
    ctx.quadraticCurveTo(pts[0].x, pts[0].y, firstMidX, firstMidY);
    ctx.closePath();
  }

  function loop() {
    stepPhysics();
    draw();
    animId = requestAnimationFrame(loop);
  }

  function startLoop() {
    if (!animId) animId = requestAnimationFrame(loop);
  }

  function stopLoop() {
    if (animId) {
      cancelAnimationFrame(animId);
      animId = null;
    }
  }

  // ==================== CONTROLES ====================
  if (canvas) {
    canvas.addEventListener('pointerdown', (e) => {
      if (ball.moving) return;
      canvas.setPointerCapture(e.pointerId);
      const pt = screenToWorld(e.clientX, e.clientY);
      drag.active = true;
      drag.startX = pt.x;
      drag.startY = pt.y;
      drag.curX = pt.x;
      drag.curY = pt.y;
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!drag.active) return;
      const pt = screenToWorld(e.clientX, e.clientY);
      drag.curX = pt.x;
      drag.curY = pt.y;
    });

    const releaseShot = () => {
      if (!drag.active) return;
      drag.active = false;
      const pullX = drag.startX - drag.curX;
      const pullY = drag.startY - drag.curY;
      const power = Math.min(1, Math.hypot(pullX, pullY) / 125);
      if (power >= 0.08) shoot(pullX, pullY, power);
    };

    canvas.addEventListener('pointerup', releaseShot);
    canvas.addEventListener('pointercancel', () => {
      drag.active = false;
    });
  }

  window.addEventListener('resize', resizeCanvas);

  // ==================== BOTONES ====================
  if (btnOpenCafe) {
    btnOpenCafe.addEventListener('click', () => {
      const reg = window.GolfApp.validateUserRegistration();
      if (!reg) return;
      window.GolfApp.showScreen('cafe');
      setTimeout(() => {
        resizeCanvas();
        if (!holeData) loadHole(0);
        startLoop();
      }, 30);
    });
  }

  btnHome.addEventListener('click', () => {
    stopLoop();
    window.GolfApp.showScreen('cover');
  });

  if (btnPrev) {
    btnPrev.addEventListener('click', () => loadHole((currentHoleIdx + 17) % 18));
  }

  if (btnNext) {
    btnNext.addEventListener('click', () => loadHole((currentHoleIdx + 1) % 18));
  }

  btnRetry.addEventListener('click', () => {
    loadHole(currentHoleIdx);
    window.GolfApp.showToast(`Hoyo ${currentHoleIdx + 1} reiniciado`);
  });

  btnReplay.addEventListener('click', () => {
    window.GolfApp.closeModal('cafe-win-modal');
    holeScores = new Array(18).fill(null);
    loadHole(0);
  });

  if (btnNewCourse) {
    btnNewCourse.textContent = '⛳ Volver al Hoyo 1';
    btnNewCourse.addEventListener('click', () => {
      window.GolfApp.closeModal('cafe-win-modal');
      holeScores = new Array(18).fill(null);
      loadHole(0);
    });
  }

  btnBackMenu.addEventListener('click', () => {
    window.GolfApp.closeModal('cafe-win-modal');
    stopLoop();
    window.GolfApp.showScreen('cover');
  });
})();
