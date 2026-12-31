// Golf Reyes del Molino — Minijuego integrado: Café Golf · 18 Hoyos Club de Golf El Molino (León, Gto.)
// Con viento real (dirección y km/h), múltiples lagos/arroyos y potencia mejorada

(() => {
  const WORLD_W = 600;
  const WORLD_H = 820;

  // Datos oficiales de los 18 hoyos de Club de Golf El Molino (León, Guanajuato)
  const EL_MOLINO_HOLES = [
    { num: 1,  par: 4, yards: 416, si: 17, shape: 'straight',    water: 'right',  bunkers: 3, trees: 10 },
    { num: 2,  par: 5, yards: 569, si: 9,  shape: 'doglegRight', water: 'left',   bunkers: 4, trees: 11 },
    { num: 3,  par: 4, yards: 325, si: 11, shape: 'doglegLeft',  water: 'front',  bunkers: 3, trees: 10 },
    { num: 4,  par: 3, yards: 159, si: 15, shape: 'par3Water',   water: 'front',  bunkers: 3, trees: 8  },
    { num: 5,  par: 4, yards: 441, si: 1,  shape: 'doglegRight', water: 'right',  bunkers: 4, trees: 11 },
    { num: 6,  par: 4, yards: 435, si: 7,  shape: 'doglegLeft',  water: 'left',   bunkers: 4, trees: 10 },
    { num: 7,  par: 4, yards: 415, si: 3,  shape: 'straight',    water: 'right',  bunkers: 4, trees: 11 },
    { num: 8,  par: 3, yards: 185, si: 5,  shape: 'par3Island',  water: 'around', bunkers: 2, trees: 7  },
    { num: 9,  par: 5, yards: 513, si: 13, shape: 'sCurve',      water: 'left',   bunkers: 4, trees: 11 },
    { num: 10, par: 4, yards: 392, si: 6,  shape: 'doglegLeft',  water: 'right',  bunkers: 4, trees: 10 },
    { num: 11, par: 5, yards: 559, si: 12, shape: 'doglegRight', water: 'right',  bunkers: 4, trees: 11 },
    { num: 12, par: 3, yards: 165, si: 18, shape: 'par3Water',   water: 'left',   bunkers: 3, trees: 8  },
    { num: 13, par: 5, yards: 575, si: 14, shape: 'sCurve',      water: 'right',  bunkers: 4, trees: 11 },
    { num: 14, par: 4, yards: 455, si: 2,  shape: 'doglegLeft',  water: 'left',   bunkers: 4, trees: 11 },
    { num: 15, par: 4, yards: 420, si: 4,  shape: 'doglegRight', water: 'front',  bunkers: 4, trees: 10 },
    { num: 16, par: 3, yards: 179, si: 16, shape: 'par3Island',  water: 'around', bunkers: 2, trees: 7  },
    { num: 17, par: 4, yards: 455, si: 8,  shape: 'straight',    water: 'left',   bunkers: 4, trees: 11 },
    { num: 18, par: 4, yards: 397, si: 10, shape: 'doglegRight', water: 'front',  bunkers: 4, trees: 10 }
  ];

  // Potencia mejorada y vuelo automático según el Par del hoyo y la superficie
  function getAutoShotProfile() {
    if (!holeData) {
      return { maxDist: 420, flightRatio: 0.68, maxHeight: 78, friction: 0.962, isPutt: false };
    }
    const surf = getSurface(ball.x, ball.y);
    const distToGreen = dist(ball.x, ball.y, holeData.green.x, holeData.green.y);

    // En el green: tiro raso preciso para embocar
    if (surf === 'green') {
      return { maxDist: 190, flightRatio: 0, maxHeight: 0, friction: 0.974, isPutt: true };
    }

    // Aproximación corta fuera del green: chip controlado
    if (distToGreen < 145) {
      return { maxDist: 245, flightRatio: 0.80, maxHeight: 70, friction: 0.93, isPutt: false };
    }

    // Potencia reforzada según el Par del hoyo para superar lagos y viento en contra
    const par = holeData.meta.par;
    if (par === 3) {
      return { maxDist: 400, flightRatio: 0.78, maxHeight: 84, friction: 0.94, isPutt: false };
    }
    if (par === 5) {
      return { maxDist: 490, flightRatio: 0.70, maxHeight: 84, friction: 0.968, isPutt: false };
    }
    // Par 4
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
  let currentHoleIdx = 0; // 0..17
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

  // ==================== GENERADOR DE VIENTO ====================
  function generateWindForHole(meta) {
    // Viento dinámico pero divertido en cada hoyo (6 a 22 km/h)
    const angle = Math.random() * Math.PI * 2;
    const base = meta.shape === 'par3Island' ? 10 : 6;
    const speedKmh = Math.round(base + Math.random() * 14); // 6–24 km/h
    // Fuerza que empuja la bola en el aire cada frame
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

  // ==================== GENERADOR DE CADA HOYO DE EL MOLINO (CON MUCHAS MÁS AGUAS) ====================
  function buildElMolinoHole(meta) {
    const rand = mulberry32(meta.num * 7919 + meta.yards * 31);

    let tee = { x: 300, y: 725 };
    let green = { x: 300, y: 135, r: 46, cupR: 11 };
    let fairwayPts = [];
    let lakes = [];

    if (meta.shape === 'par3Island') {
      // Par 3 isla rodeado de agua por todos lados
      tee = { x: 300, y: 660 };
      green = { x: 300 + (rand() - 0.5) * 70, y: 220, r: 58, cupR: 11 };
      fairwayPts = [
        { x: 235, y: 730 }, { x: 365, y: 730 }, { x: 380, y: 595 }, { x: 220, y: 595 }
      ];
      lakes.push({ x: 300, y: 390, rx: 265, ry: 235, rot: 0, isIslandSea: true });
    } else if (meta.shape === 'par3Water') {
      // Par 3 con lago frontal y lagos laterales vigilando el green
      tee = { x: 300, y: 665 };
      green = { x: meta.water === 'left' ? 355 : 275, y: 210, r: 50, cupR: 11 };
      fairwayPts = [
        { x: 185, y: 735 }, { x: 415, y: 735 }, { x: 440, y: 520 },
        { x: 465, y: 145 }, { x: 155, y: 145 }, { x: 165, y: 520 }
      ];
      lakes.push({ x: 300, y: 425, rx: 165, ry: 82, rot: (rand() - 0.5) * 0.25 });
      lakes.push({ x: meta.water === 'left' ? 140 : 465, y: 230, rx: 88, ry: 85, rot: 0.2 });
      lakes.push({ x: meta.water === 'left' ? 495 : 115, y: 520, rx: 75, ry: 70, rot: -0.2 });
    } else if (meta.shape === 'doglegRight') {
      tee = { x: 215, y: 725 };
      green = { x: 415, y: 145, r: 46, cupR: 11 };
      fairwayPts = [
        { x: 140, y: 760 }, { x: 295, y: 760 }, { x: 315, y: 470 },
        { x: 495, y: 230 }, { x: 480, y: 85 }, { x: 325, y: 95 },
        { x: 175, y: 380 }, { x: 130, y: 580 }
      ];
      // Lago interior del dogleg + lago protegiendo el green + lago izquierdo
      lakes.push({ x: 445, y: 495, rx: 98, ry: 88, rot: -0.2 });
      lakes.push({ x: 310, y: 255, rx: 72, ry: 52, rot: 0.3 });
      lakes.push({ x: 105, y: 345, rx: 74, ry: 84, rot: 0.15 });
      lakes.push({ x: 525, y: 215, rx: 62, ry: 76, rot: -0.1 });
    } else if (meta.shape === 'doglegLeft') {
      tee = { x: 385, y: 725 };
      green = { x: 185, y: 145, r: 46, cupR: 11 };
      fairwayPts = [
        { x: 305, y: 760 }, { x: 460, y: 760 }, { x: 470, y: 560 },
        { x: 425, y: 375 }, { x: 275, y: 95 }, { x: 115, y: 90 },
        { x: 105, y: 245 }, { x: 285, y: 475 }
      ];
      // Múltiples lagos en el quiebre, frente al green y costado derecho
      lakes.push({ x: 155, y: 495, rx: 98, ry: 88, rot: 0.2 });
      lakes.push({ x: 295, y: 265, rx: 72, ry: 52, rot: -0.3 });
      lakes.push({ x: 495, y: 340, rx: 74, ry: 86, rot: -0.15 });
      lakes.push({ x: 80, y: 210, rx: 58, ry: 72, rot: 0.1 });
    } else if (meta.shape === 'sCurve') {
      // Par 5 tipo S con arroyo cruzando y lagos en ambas curvas
      tee = { x: 240, y: 740 };
      green = { x: 350, y: 120, r: 45, cupR: 11 };
      fairwayPts = [
        { x: 155, y: 770 }, { x: 330, y: 770 }, { x: 430, y: 540 },
        { x: 330, y: 330 }, { x: 460, y: 165 }, { x: 430, y: 70 },
        { x: 245, y: 75 }, { x: 175, y: 305 }, { x: 265, y: 520 }, { x: 145, y: 635 }
      ];
      lakes.push({ x: 145, y: 485, rx: 88, ry: 74, rot: 0.2 });
      lakes.push({ x: 465, y: 335, rx: 86, ry: 72, rot: -0.2 });
      lakes.push({ x: 225, y: 205, rx: 68, ry: 48, rot: 0.25 });
      lakes.push({ x: 485, y: 605, rx: 76, ry: 66, rot: -0.15 });
    } else {
      // Recto con agua a ambos lados y lago protegiendo el green
      tee = { x: 300, y: 730 };
      green = { x: 300 + (rand() - 0.5) * 60, y: 135, r: 46, cupR: 11 };
      fairwayPts = [
        { x: 195, y: 765 }, { x: 405, y: 765 }, { x: 430, y: 440 },
        { x: 410, y: 85 }, { x: 190, y: 85 }, { x: 170, y: 440 }
      ];
      lakes.push({ x: 115, y: 490, rx: 84, ry: 105, rot: 0.1 });
      lakes.push({ x: 485, y: 325, rx: 86, ry: 105, rot: -0.1 });
      lakes.push({ x: green.x > 300 ? 185 : 415, y: 215, rx: 68, ry: 52, rot: 0 });
    }

    // Bunkers estilo von Hagge
    const bunkers = [];
    for (let i = 0; i < meta.bunkers; i++) {
      for (let tries = 0; tries < 25; tries++) {
        const nearGreen = i < 2;
        const bx = nearGreen
          ? green.x + (rand() - 0.5) * 145
          : 110 + rand() * 380;
        const by = nearGreen
          ? green.y + (rand() - 0.5) * 120
          : 230 + rand() * 410;
        const brx = 23 + rand() * 13;
        const bry = 15 + rand() * 10;
        const bad =
          dist(bx, by, tee.x, tee.y) < 75 ||
          dist(bx, by, green.x, green.y) < green.r + brx - 4 ||
          lakes.some((l) => !l.isIslandSea && pointInEllipse(bx, by, l.x, l.y, l.rx + brx + 6, l.ry + bry + 6, l.rot)) ||
          (meta.shape === 'par3Island' && dist(bx, by, green.x, green.y) > green.r + 18) ||
          bunkers.some((b) => dist(bx, by, b.x, b.y) < 58);
        if (!bad) {
          bunkers.push({ x: bx, y: by, rx: brx, ry: bry, rot: rand() * Math.PI });
          break;
        }
      }
    }

    // Árboles
    const trees = [];
    for (let i = 0; i < meta.trees; i++) {
      for (let tries = 0; tries < 30; tries++) {
        const side = i % 2 === 0 ? 55 + rand() * 115 : 430 + rand() * 115;
        const ty = 110 + rand() * 610;
        const tr = 15 + rand() * 9;
        const bad =
          dist(side, ty, tee.x, tee.y) < 75 ||
          dist(side, ty, green.x, green.y) < green.r + tr + 18 ||
          lakes.some((l) => pointInEllipse(side, ty, l.x, l.y, l.rx + tr + 8, l.ry + tr + 8, l.rot)) ||
          bunkers.some((b) => dist(side, ty, b.x, b.y) < Math.max(b.rx, b.ry) + tr + 8) ||
          trees.some((t) => dist(side, ty, t.x, t.y) < t.r + tr + 10);
        if (!bad) {
          trees.push({ x: side, y: ty, r: tr, shade: rand() > 0.45 ? '#156b42' : '#1e7f4e' });
          break;
        }
      }
    }

    return { meta, tee, green, fairwayPts, lakes, bunkers, trees };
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
    if (dist(x, y, holeData.green.x, holeData.green.y) <= holeData.green.r) return 'green';
    for (const b of holeData.bunkers) {
      if (pointInEllipse(x, y, b.x, b.y, b.rx, b.ry, b.rot)) return 'bunker';
    }
    // Primero revisamos los lagos normales (pueden morder el fairway para hacerlo más retador!)
    for (const l of holeData.lakes) {
      if (!l.isIslandSea && pointInEllipse(x, y, l.x, l.y, l.rx, l.ry, l.rot)) return 'water';
    }
    if (pointInPoly(x, y, holeData.fairwayPts)) return 'fairway';
    for (const l of holeData.lakes) {
      if (l.isIslandSea && pointInEllipse(x, y, l.x, l.y, l.rx, l.ry, l.rot)) return 'water';
    }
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

    subtitleEl.textContent = `Hoyo ${meta.num}/18 · Par ${meta.par} · ${meta.yards} yds · 💨 ${wind.speedKmh} km/h`;
    parLabelEl.textContent = `PAR ${meta.par}`;
    renderHud();
    hintEl.classList.remove('hidden');
  }

  function getTotalVsPar() {
    let strokes = 0;
    let parSum = 0;
    let played = 0;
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
      <span class="cafe-flag-pill done">⛳ H${meta.num}/18</span>
      <span class="cafe-flag-pill">💨 ${wind.speedKmh} km/h</span>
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

  // ==================== FÍSICA CON VIENTO REAL ====================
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

    // Mover ráfagas visuales de viento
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
      // ¡El viento empuja la pelota mientras vuela!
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
      'Juega los 18 hoyos de El Molino (con viento y lagos) aquí:',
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
    // Brújula visual de viento en la esquina superior derecha
    const cx = w - 46;
    const cy = 46;
    const r = 30;

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(7, 38, 25, 0.82)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#eab308';
    ctx.stroke();

    // Flecha girada hacia la dirección real del viento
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

    // Etiqueta km/h debajo de la brújula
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

    // Rough exterior
    const roughGrad = ctx.createLinearGradient(0, 0, 0, h);
    roughGrad.addColorStop(0, '#2a7d46');
    roughGrad.addColorStop(1, '#1e6336');
    ctx.fillStyle = roughGrad;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.translate(view.offsetX, view.offsetY);
    ctx.scale(view.scale, view.scale);

    // Lagos isla (debajo del fairway)
    for (const l of holeData.lakes) {
      if (!l.isIslandSea) continue;
      drawLake(l);
    }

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

    // Lagos y arroyos adicionales (visibles y retadores alrededor y mordiendo el fairway)
    for (const l of holeData.lakes) {
      if (l.isIslandSea) continue;
      drawLake(l);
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

    // Green y bandera ondeando según dirección del viento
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

    // Guía de tiro (más responsiva: maxPull = 125)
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

    // Ráfagas visuales de viento cruzando el campo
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

    // Brújula de viento fija en pantalla
    drawWindCompass(ctx, w);

    ctx.restore();
  }

  function drawLake(l) {
    ctx.save();
    ctx.translate(l.x, l.y);
    ctx.rotate(l.rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, l.rx + 7, l.ry + 7, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0, 0, l.rx, l.ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#1898c0';
    ctx.fill();
    // Brillo suave de agua
    ctx.beginPath();
    const waveOff = Math.sin(waterTime + l.x) * 6;
    ctx.ellipse(-l.rx * 0.2 + waveOff, -l.ry * 0.18, l.rx * 0.45, l.ry * 0.2, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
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
    btnPrev.addEventListener('click', () => {
      loadHole((currentHoleIdx + 17) % 18);
    });
  }

  if (btnNext) {
    btnNext.addEventListener('click', () => {
      loadHole((currentHoleIdx + 1) % 18);
    });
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
