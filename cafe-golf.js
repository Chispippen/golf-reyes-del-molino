// Golf Reyes del Molino — Minijuego integrado: Café Golf (5 hoyos diarios, cualquier orden)

(() => {
  const WORLD_W = 600;
  const WORLD_H = 820;

  const FLAG_COLORS = [
    { id: 'blue',   name: 'Azul',     hex: '#3b82f6', emoji: '🟦' },
    { id: 'yellow', name: 'Amarillo', hex: '#eab308', emoji: '🟨' },
    { id: 'red',    name: 'Rojo',     hex: '#ef4444', emoji: '🟥' },
    { id: 'purple', name: 'Morado',   hex: '#a855f7', emoji: '🟪' },
    { id: 'green',  name: 'Verde',    hex: '#10b981', emoji: '🟩' }
  ];

  const CLUBS = {
    driver: { name: 'Driver', maxDist: 360, flightRatio: 0.66, maxHeight: 72, friction: 0.968 },
    wedge:  { name: 'Wedge',  maxDist: 215, flightRatio: 0.86, maxHeight: 86, friction: 0.925 },
    putter: { name: 'Putter', maxDist: 165, flightRatio: 0.0,  maxHeight: 0,  friction: 0.974 }
  };

  // ==================== DOM ====================
  const btnOpenCafe = document.getElementById('btn-coffee-golf');
  const btnHome = document.getElementById('cafe-btn-home');
  const btnRetry = document.getElementById('cafe-btn-retry');
  const btnRandom = document.getElementById('cafe-btn-random');
  const subtitleEl = document.getElementById('cafe-subtitle');
  const flagsBarEl = document.getElementById('cafe-flags-bar');
  const strokesNumEl = document.getElementById('cafe-strokes-num');
  const canvasWrap = document.getElementById('cafe-canvas-wrap');
  const canvas = document.getElementById('cafe-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const calloutEl = document.getElementById('cafe-callout');
  const hintEl = document.getElementById('cafe-hint');
  const clubBtns = document.querySelectorAll('.cafe-club-btn');

  const winSpotlight = document.getElementById('cafe-win-spotlight');
  const winGrid = document.getElementById('cafe-win-grid');
  const btnWa = document.getElementById('cafe-btn-wa');
  const btnReplay = document.getElementById('cafe-btn-replay');
  const btnNewCourse = document.getElementById('cafe-btn-new-course');
  const btnBackMenu = document.getElementById('cafe-btn-back-menu');

  // ==================== SEEDED PRNG ====================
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

  function getTodaySeed() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return {
      label: `${d}/${m}/${y}`,
      seed: parseInt(`${y}${m}${d}`, 10)
    };
  }

  // ==================== ESTADO DEL JUEGO ====================
  let currentSeed = getTodaySeed().seed;
  let isDailyCourse = true;
  let dailyLabel = getTodaySeed().label;
  let course = null;
  let selectedClub = 'driver';
  let totalStrokes = 0;
  let strokesSinceLastHole = 0;
  let completionOrder = []; // [{ flagIdx, strokes }]
  let particles = [];
  let waterTime = 0;
  let animId = null;
  let calloutTimer = null;

  let ball = {
    x: 300,
    y: 680,
    z: 0,
    vx: 0,
    vy: 0,
    vz: 0,
    lastSafeX: 300,
    lastSafeY: 680,
    moving: false,
    inAir: false
  };

  let drag = {
    active: false,
    startX: 0,
    startY: 0,
    curX: 0,
    curY: 0
  };

  let view = { scale: 1, offsetX: 0, offsetY: 0, dpr: 1 };

  // ==================== GENERACIÓN DEL CAMPO (ISLA 5 HOYOS) ====================
  function generateCourse(seed) {
    const rand = mulberry32(seed);

    // Isla orgánica (polígono suave en el centro)
    const cx = WORLD_W / 2;
    const cy = WORLD_H / 2;
    const islandPts = [];
    const numPts = 28;
    for (let i = 0; i < numPts; i++) {
      const ang = (i / numPts) * Math.PI * 2;
      const rx = 248 + (rand() - 0.5) * 44;
      const ry = 355 + (rand() - 0.5) * 52;
      islandPts.push({
        x: cx + Math.cos(ang) * rx,
        y: cy + Math.sin(ang) * ry
      });
    }

    // Tee de salida abajo al centro
    const tee = {
      x: cx + (rand() - 0.5) * 70,
      y: 675 + (rand() - 0.5) * 35
    };

    // 5 zonas distribuidas en la isla para las 5 banderas de colores
    const zones = [
      { x: 155, y: 205 }, // Arriba izquierda
      { x: 445, y: 195 }, // Arriba derecha
      { x: 300, y: 345 }, // Centro
      { x: 145, y: 495 }, // Medio izquierda
      { x: 455, y: 505 }  // Medio derecha
    ];
    // Mezclar ligeramente las zonas con la semilla
    for (let i = zones.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [zones[i], zones[j]] = [zones[j], zones[i]];
    }

    const holes = FLAG_COLORS.map((fc, idx) => {
      const z = zones[idx];
      const hx = Math.max(115, Math.min(WORLD_W - 115, z.x + (rand() - 0.5) * 70));
      const hy = Math.max(125, Math.min(585, z.y + (rand() - 0.5) * 65));
      return {
        ...fc,
        x: hx,
        y: hy,
        greenR: 42 + rand() * 8,
        cupR: 11,
        sunk: false,
        strokes: 0
      };
    });

    // Lago interior (obstáculo de agua divertido)
    let pond = null;
    for (let attempt = 0; attempt < 25; attempt++) {
      const px = 190 + rand() * 220;
      const py = 250 + rand() * 280;
      const prx = 46 + rand() * 26;
      const pry = 32 + rand() * 22;
      const tooClose =
        dist(px, py, tee.x, tee.y) < 110 ||
        holes.some((h) => dist(px, py, h.x, h.y) < h.greenR + Math.max(prx, pry) + 22);
      if (!tooClose) {
        pond = { x: px, y: py, rx: prx, ry: pry, rot: (rand() - 0.5) * 0.8 };
        break;
      }
    }

    // Trampas de arena (bunkers)
    const bunkers = [];
    for (let i = 0; i < 4; i++) {
      for (let attempt = 0; attempt < 25; attempt++) {
        const bx = 120 + rand() * (WORLD_W - 240);
        const by = 140 + rand() * (WORLD_H - 290);
        const brx = 26 + rand() * 16;
        const bry = 18 + rand() * 12;
        const bad =
          dist(bx, by, tee.x, tee.y) < 75 ||
          (pond && dist(bx, by, pond.x, pond.y) < Math.max(pond.rx, pond.ry) + brx + 15) ||
          holes.some((h) => dist(bx, by, h.x, h.y) < h.greenR + brx - 4) ||
          bunkers.some((b) => dist(bx, by, b.x, b.y) < 65);
        if (!bad) {
          bunkers.push({ x: bx, y: by, rx: brx, ry: bry, rot: rand() * Math.PI });
          break;
        }
      }
    }

    // Árboles estilizados
    const trees = [];
    for (let i = 0; i < 12; i++) {
      for (let attempt = 0; attempt < 25; attempt++) {
        const tx = 105 + rand() * (WORLD_W - 210);
        const ty = 120 + rand() * (WORLD_H - 240);
        const tr = 15 + rand() * 8;
        const bad =
          !pointInPoly(tx, ty, islandPts) ||
          dist(tx, ty, tee.x, tee.y) < 70 ||
          (pond && pointInEllipse(tx, ty, pond.x, pond.y, pond.rx + 18, pond.ry + 18, pond.rot)) ||
          holes.some((h) => dist(tx, ty, h.x, h.y) < h.greenR + tr + 14) ||
          bunkers.some((b) => dist(tx, ty, b.x, b.y) < Math.max(b.rx, b.ry) + tr + 10) ||
          trees.some((t) => dist(tx, ty, t.x, t.y) < t.r + tr + 14);
        if (!bad) {
          trees.push({ x: tx, y: ty, r: tr, shade: rand() > 0.5 ? '#156b42' : '#1b804f' });
          break;
        }
      }
    }

    return { islandPts, tee, holes, pond, bunkers, trees };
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
    if (!course) return 'water';
    if (!pointInPoly(x, y, course.islandPts)) return 'water';
    if (course.pond && pointInEllipse(x, y, course.pond.x, course.pond.y, course.pond.rx, course.pond.ry, course.pond.rot)) {
      return 'water';
    }
    for (const h of course.holes) {
      if (dist(x, y, h.x, h.y) <= h.greenR) return 'green';
    }
    for (const b of course.bunkers) {
      if (pointInEllipse(x, y, b.x, b.y, b.rx, b.ry, b.rot)) return 'bunker';
    }
    return 'fairway';
  }

  // ==================== INICIAR / REINICIAR ====================
  function startCourse(seed, daily) {
    currentSeed = seed;
    isDailyCourse = daily;
    course = generateCourse(seed);
    totalStrokes = 0;
    strokesSinceLastHole = 0;
    completionOrder = [];
    particles = [];

    ball = {
      x: course.tee.x,
      y: course.tee.y,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      lastSafeX: course.tee.x,
      lastSafeY: course.tee.y,
      moving: false,
      inAir: false
    };

    subtitleEl.textContent = daily
      ? `Campo del día (${dailyLabel}) · Mete los 5 hoyos en cualquier orden`
      : 'Campo aleatorio · Mete los 5 hoyos en cualquier orden';

    autoSelectBestClub();
    renderHud();
    hintEl.classList.remove('hidden');
  }

  function autoSelectBestClub() {
    if (!course) return;
    const surf = getSurface(ball.x, ball.y);
    if (surf === 'green') {
      setClub('putter');
      return;
    }
    const remaining = course.holes.filter((h) => !h.sunk);
    if (remaining.length === 0) return;
    const nearest = Math.min(...remaining.map((h) => dist(ball.x, ball.y, h.x, h.y)));
    if (nearest < 130) setClub('putter');
    else if (nearest < 230) setClub('wedge');
    else setClub('driver');
  }

  function setClub(clubId) {
    selectedClub = clubId;
    clubBtns.forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-club') === clubId);
    });
  }

  clubBtns.forEach((b) => {
    b.addEventListener('click', () => {
      if (ball.moving) return;
      setClub(b.getAttribute('data-club'));
    });
  });

  function renderHud() {
    strokesNumEl.textContent = String(totalStrokes);
    flagsBarEl.innerHTML = course.holes
      .map(
        (h) => `
          <span class="cafe-flag-pill ${h.sunk ? 'done' : ''}">
            <span class="cafe-flag-dot" style="background:${h.hex}"></span>
            <span>${h.sunk ? h.strokes : '•'}</span>
          </span>
        `
      )
      .join('');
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
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 1,
        color,
        r: 2.5 + Math.random() * 3.5
      });
    }
  }

  // ==================== DISPARO Y FÍSICA ====================
  function shoot(dx, dy, power) {
    if (ball.moving || power < 0.08) return;
    const club = CLUBS[selectedClub];
    const len = Math.hypot(dx, dy) || 1;
    const nx = dx / len;
    const ny = dy / len;

    ball.lastSafeX = ball.x;
    ball.lastSafeY = ball.y;

    const targetDist = club.maxDist * power;
    // Velocidad inicial calibrada al coeficiente de fricción / vuelo
    if (club.flightRatio > 0) {
      const airTime = 24 + power * 24; // frames en el aire
      const airDist = targetDist * club.flightRatio;
      const speed = airDist / airTime;
      ball.vx = nx * speed;
      ball.vy = ny * speed;
      ball.vz = (club.maxHeight * (0.55 + 0.45 * power)) / (airTime * 0.25);
      ball.z = 1;
      ball.inAir = true;
    } else {
      // Putter: raso
      const speed = targetDist * (1 - club.friction) * 1.18;
      ball.vx = nx * speed;
      ball.vy = ny * speed;
      ball.vz = 0;
      ball.z = 0;
      ball.inAir = false;
    }

    ball.moving = true;
    totalStrokes++;
    strokesSinceLastHole++;
    hintEl.classList.add('hidden');
    renderHud();
  }

  function stepPhysics() {
    waterTime += 0.025;

    // Actualizar partículas
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.94;
      p.vy *= 0.94;
      p.life -= 0.032;
      if (p.life <= 0) particles.splice(i, 1);
    }

    if (!ball.moving || !course) return;

    const club = CLUBS[selectedClub];
    ball.x += ball.vx;
    ball.y += ball.vy;

    if (ball.inAir) {
      ball.z += ball.vz;
      ball.vz -= 0.62; // gravedad
      if (ball.z <= 0) {
        ball.z = 0;
        ball.inAir = false;
        const surf = getSurface(ball.x, ball.y);
        if (surf === 'water') {
          handleWaterHazard();
          return;
        }
        // Aterrizaje: reducir velocidad según palo y superficie
        if (selectedClub === 'wedge') {
          ball.vx *= 0.36;
          ball.vy *= 0.36;
        } else {
          ball.vx *= 0.68;
          ball.vy *= 0.68;
        }
        if (surf === 'bunker') {
          ball.vx *= 0.25;
          ball.vy *= 0.25;
          spawnParticles(ball.x, ball.y, '#fcd34d', 10);
        } else {
          spawnParticles(ball.x, ball.y, '#ffffff', 6);
        }
      }
    } else {
      // Rodando sobre el terreno
      const surf = getSurface(ball.x, ball.y);
      if (surf === 'water') {
        handleWaterHazard();
        return;
      }

      // Colisión con árboles si la pelota está baja
      for (const t of course.trees) {
        const d = dist(ball.x, ball.y, t.x, t.y);
        const minD = t.r * 0.72 + 5;
        if (d < minD && d > 0.01) {
          const nx = (ball.x - t.x) / d;
          const ny = (ball.y - t.y) / d;
          ball.x = t.x + nx * minD;
          ball.y = t.y + ny * minD;
          const dot = ball.vx * nx + ball.vy * ny;
          ball.vx = (ball.vx - 2 * dot * nx) * 0.6;
          ball.vy = (ball.vy - 2 * dot * ny) * 0.6;
          spawnParticles(ball.x, ball.y, '#4ade80', 7);
        }
      }

      let fric = club.friction;
      if (surf === 'bunker') fric = 0.84;
      else if (surf === 'green') fric = 0.972;
      else fric = 0.955;

      ball.vx *= fric;
      ball.vy *= fric;
    }

    // Revisar si entra en alguna de las 5 banderas pendientes
    const speed = Math.hypot(ball.vx, ball.vy);
    if (ball.z < 10) {
      for (let i = 0; i < course.holes.length; i++) {
        const h = course.holes[i];
        if (h.sunk) continue;
        const d = dist(ball.x, ball.y, h.x, h.y);
        // Atracción suave del hoyo si pasa despacio cerca del borde
        if (d < h.cupR + 6 && speed < 6.8) {
          sinkHole(i);
          return;
        }
      }
    }

    // Detener pelota si va muy lento
    if (!ball.inAir && speed < 0.14) {
      ball.vx = 0;
      ball.vy = 0;
      ball.moving = false;
      autoSelectBestClub();
    }
  }

  function handleWaterHazard() {
    spawnParticles(ball.x, ball.y, '#e0f2fe', 16);
    totalStrokes++;
    strokesSinceLastHole++;
    ball.x = ball.lastSafeX;
    ball.y = ball.lastSafeY;
    ball.z = 0;
    ball.vx = 0;
    ball.vy = 0;
    ball.vz = 0;
    ball.moving = false;
    ball.inAir = false;
    renderHud();
    showCallout('💧 ¡Agua! +1 golpe', 1200);
    autoSelectBestClub();
  }

  function sinkHole(idx) {
    const h = course.holes[idx];
    h.sunk = true;
    h.strokes = strokesSinceLastHole;
    completionOrder.push({ idx, strokes: strokesSinceLastHole });
    strokesSinceLastHole = 0;

    ball.x = h.x;
    ball.y = h.y;
    ball.z = 0;
    ball.vx = 0;
    ball.vy = 0;
    ball.vz = 0;
    ball.moving = false;
    ball.inAir = false;
    ball.lastSafeX = h.x;
    ball.lastSafeY = h.y;

    spawnParticles(h.x, h.y, h.hex, 24);
    spawnParticles(h.x, h.y, '#fde047', 16);
    renderHud();

    const msg =
      h.strokes === 1
        ? `⭐ ¡HOYO EN UNO! (${h.name})`
        : `${h.emoji} ¡${h.name} en ${h.strokes}!`;
    showCallout(msg, 1500);

    const remaining = course.holes.filter((x) => !x.sunk).length;
    if (remaining === 0) {
      setTimeout(openWinModal, 750);
    } else {
      autoSelectBestClub();
    }
  }

  // ==================== MODAL VICTORIA + WHATSAPP ====================
  function openWinModal() {
    const user = window.GolfApp ? window.GolfApp.getUserName() : 'Jugador';
    const rating =
      totalStrokes <= 8
        ? '🏆 ¡NIVEL PRO!'
        : totalStrokes <= 11
          ? '🔥 ¡GRAN RONDA!'
          : totalStrokes <= 14
            ? '⛳ ¡BUEN JUEGO!'
            : '☕ ¡CAMPO COMPLETADO!';

    winSpotlight.innerHTML = `
      <span class="winner-spotlight-badge">${rating}</span>
      <div class="winner-spotlight-name">${totalStrokes} Golpes</div>
      <div class="winner-spotlight-stats">${window.GolfApp.escapeHtml(user)} · ${isDailyCourse ? `Campo del ${dailyLabel}` : 'Campo aleatorio'}</div>
    `;

    winGrid.innerHTML = completionOrder
      .map((item) => {
        const h = course.holes[item.idx];
        return `
          <div class="cafe-win-badge">
            <div>${h.emoji}</div>
            <strong>${item.strokes}</strong>
            <span>${h.name}</span>
          </div>
        `;
      })
      .join('');

    window.GolfApp.openModal('cafe-win-modal');
  }

  btnWa.addEventListener('click', () => {
    const user = window.GolfApp ? window.GolfApp.getUserName() : '';
    const lineEmojis = completionOrder
      .map((item) => `${course.holes[item.idx].emoji}${item.strokes}`)
      .join(' ');
    const title = isDailyCourse
      ? `☕ *Golf Reyes del Molino — Café Golf (${dailyLabel})*`
      : `☕ *Golf Reyes del Molino — Café Golf*`;
    const text = [
      title,
      user ? `Jugador: *${user}*` : '',
      `Resultado: *${totalStrokes} golpes*`,
      lineEmojis,
      '',
      `¿Puedes ganarme hoy? Juega directo aquí:`,
      window.GolfApp.getShareUrl()
    ]
      .filter(Boolean)
      .join('\n');
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });

  // ==================== RENDERIZADO CANVAS ====================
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

  function draw() {
    if (!ctx || !course) return;
    const w = canvas.width / view.dpr;
    const h = canvas.height / view.dpr;

    ctx.save();
    ctx.scale(view.dpr, view.dpr);

    // 1. Mar turquesa con suaves ondas animadas
    const seaGrad = ctx.createLinearGradient(0, 0, 0, h);
    seaGrad.addColorStop(0, '#1fa2c9');
    seaGrad.addColorStop(1, '#147ea6');
    ctx.fillStyle = seaGrad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.lineWidth = 2;
    for (let y = 30; y < h; y += 56) {
      ctx.beginPath();
      const shift = Math.sin(waterTime + y * 0.04) * 14;
      ctx.moveTo(20 + shift, y);
      ctx.quadraticCurveTo(w * 0.5 + shift, y - 8, w - 20 + shift, y);
      ctx.stroke();
    }

    ctx.translate(view.offsetX, view.offsetY);
    ctx.scale(view.scale, view.scale);

    // 2. Borde de espuma y tierra de la isla
    drawPolyPath(course.islandPts);
    ctx.lineWidth = 20;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.38)';
    ctx.stroke();

    // Sombra bajo la isla (efecto isla flotante)
    ctx.save();
    ctx.translate(0, 12);
    drawPolyPath(course.islandPts);
    ctx.fillStyle = 'rgba(6, 52, 68, 0.35)';
    ctx.fill();
    ctx.restore();

    // Relleno verde fairway de la isla
    drawPolyPath(course.islandPts);
    const grassGrad = ctx.createLinearGradient(0, 60, 0, WORLD_H - 60);
    grassGrad.addColorStop(0, '#58c468');
    grassGrad.addColorStop(1, '#3da854');
    ctx.fillStyle = grassGrad;
    ctx.fill();

    // Franjas sutiles de pasto cortado dentro de la isla
    ctx.save();
    drawPolyPath(course.islandPts);
    ctx.clip();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.07)';
    for (let sy = 40; sy < WORLD_H; sy += 46) {
      ctx.fillRect(0, sy, WORLD_W, 23);
    }
    ctx.restore();

    // Borde de arena / costa
    drawPolyPath(course.islandPts);
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#2d8a42';
    ctx.stroke();

    // 3. Lago interior
    if (course.pond) {
      const p = course.pond;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, p.rx + 5, p.ry + 5, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#1c97bd';
      ctx.fill();
      ctx.restore();
    }

    // 4. Trampas de arena (bunkers)
    for (const b of course.bunkers) {
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, b.rx, b.ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#f6dc9b';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#d9b566';
      ctx.stroke();
      ctx.restore();
    }

    // 5. Greens y los 5 hoyos con banderas de colores
    for (const hole of course.holes) {
      // Green
      ctx.beginPath();
      ctx.arc(hole.x, hole.y, hole.greenR, 0, Math.PI * 2);
      ctx.fillStyle = '#7be07b';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#48b85a';
      ctx.stroke();

      // Hoyo
      ctx.beginPath();
      ctx.arc(hole.x, hole.y, hole.cupR, 0, Math.PI * 2);
      ctx.fillStyle = hole.sunk ? '#14532d' : '#0f172a';
      ctx.fill();

      if (!hole.sunk) {
        // Asta y bandera ondeando
        const wave = Math.sin(waterTime * 2 + hole.x) * 3;
        ctx.beginPath();
        ctx.moveTo(hole.x, hole.y);
        ctx.lineTo(hole.x, hole.y - 38);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(hole.x, hole.y - 38);
        ctx.lineTo(hole.x + 24, hole.y - 31 + wave);
        ctx.lineTo(hole.x, hole.y - 22);
        ctx.closePath();
        ctx.fillStyle = hole.hex;
        ctx.fill();
      } else {
        // Palomita en hoyos ya metidos
        ctx.fillStyle = '#fde047';
        ctx.font = 'bold 14px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('✓', hole.x, hole.y + 5);
      }
    }

    // 6. Tee de salida
    ctx.beginPath();
    ctx.arc(course.tee.x, course.tee.y, 13, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.32)';
    ctx.fill();

    // 7. Guía de apuntado (cuando el jugador arrastra)
    if (drag.active && !ball.moving) {
      const pullX = drag.startX - drag.curX;
      const pullY = drag.startY - drag.curY;
      const pullLen = Math.hypot(pullX, pullY);
      const maxPull = 140;
      const power = Math.min(1, pullLen / maxPull);

      if (power >= 0.08) {
        const club = CLUBS[selectedClub];
        const aimDist = club.maxDist * power;
        const nx = pullX / (pullLen || 1);
        const ny = pullY / (pullLen || 1);
        const endX = ball.x + nx * aimDist;
        const endY = ball.y + ny * aimDist;

        // Línea punteada de trayectoria
        ctx.save();
        ctx.setLineDash([7, 7]);
        ctx.beginPath();
        ctx.moveTo(ball.x, ball.y);
        ctx.lineTo(endX, endY);
        ctx.strokeStyle = power > 0.82 ? '#fde047' : '#ffffff';
        ctx.lineWidth = 3.5;
        ctx.stroke();
        ctx.restore();

        // Círculo objetivo donde aterriza / llega la pelota
        ctx.beginPath();
        ctx.arc(endX, endY, 10 + power * 6, 0, Math.PI * 2);
        ctx.strokeStyle = power > 0.82 ? '#fde047' : '#ffffff';
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }
    }

    // 8. Pelota y su sombra (da sensación real de vuelo sobre árboles y agua)
    ctx.beginPath();
    ctx.ellipse(ball.x + 2, ball.y + 4, 6.5, 4.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
    ctx.fill();

    const ballScale = 1 + ball.z * 0.011;
    ctx.beginPath();
    ctx.arc(ball.x, ball.y - ball.z, 6.5 * ballScale, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = '#334155';
    ctx.stroke();

    // 9. Árboles (dibujados después de la pelota baja para profundidad real)
    for (const t of course.trees) {
      ctx.beginPath();
      ctx.arc(t.x + 4, t.y + 6, t.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2);
      ctx.fillStyle = t.shade;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(t.x - t.r * 0.25, t.y - t.r * 0.25, t.r * 0.55, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.fill();
    }

    // 10. Partículas (agua, arena, confeti al embocar)
    for (const p of particles) {
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    }
    ctx.globalAlpha = 1;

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

  // ==================== CONTROLES TÁCTILES Y MOUSE ====================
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
      const power = Math.min(1, Math.hypot(pullX, pullY) / 140);
      if (power >= 0.08) {
        shoot(pullX, pullY, power);
      }
    };

    canvas.addEventListener('pointerup', releaseShot);
    canvas.addEventListener('pointercancel', () => {
      drag.active = false;
    });
  }

  window.addEventListener('resize', resizeCanvas);

  // ==================== NAVEGACIÓN ====================
  if (btnOpenCafe) {
    btnOpenCafe.addEventListener('click', () => {
      const reg = window.GolfApp.validateUserRegistration();
      if (!reg) return;
      window.GolfApp.showScreen('cafe');
      setTimeout(() => {
        resizeCanvas();
        if (!course) {
          const today = getTodaySeed();
          dailyLabel = today.label;
          startCourse(today.seed, true);
        }
        startLoop();
      }, 30);
    });
  }

  btnHome.addEventListener('click', () => {
    stopLoop();
    window.GolfApp.showScreen('cover');
  });

  btnRetry.addEventListener('click', () => {
    startCourse(currentSeed, isDailyCourse);
    window.GolfApp.showToast('Campo reiniciado');
  });

  btnRandom.addEventListener('click', () => {
    const newSeed = Math.floor(Math.random() * 99999999);
    startCourse(newSeed, false);
    window.GolfApp.showToast('Nuevo campo listo');
  });

  btnReplay.addEventListener('click', () => {
    window.GolfApp.closeModal('cafe-win-modal');
    startCourse(currentSeed, isDailyCourse);
  });

  btnNewCourse.addEventListener('click', () => {
    window.GolfApp.closeModal('cafe-win-modal');
    startCourse(Math.floor(Math.random() * 99999999), false);
  });

  btnBackMenu.addEventListener('click', () => {
    window.GolfApp.closeModal('cafe-win-modal');
    stopLoop();
    window.GolfApp.showScreen('cover');
  });
})();
