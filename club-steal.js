// Golf Reyes del Molino — Juego: CLUB STEAL (1 vs 1 Match Play · Robo y Recuperación de Bastones)

(() => {
  const STEAL_STORAGE_KEY = 'golf_reyes_molino_steal_v1';

  const STANDARD_CLUBS = [
    'Driver',
    'Madera 3',
    'Híbrido',
    'Hierro 4',
    'Hierro 5',
    'Hierro 6',
    'Hierro 7',
    'Hierro 8',
    'Hierro 9',
    'PW',
    'GW',
    'SW',
    'LW',
    'Putter'
  ];

  let stealState = loadStealState();
  let activeCell = { playerIdx: null, hole: null };
  let activeStealHole = null;
  let editingPlayerIdx = null;
  let winnerAutoShown = false;

  function createDefaultStealState() {
    return {
      settings: {
        holes: 18,                  // 18 | 9
        variant: 'winner_steals',   // 'winner_steals' | 'loser_steals'
        protectedEnabled: true,
        bagLimit14: true
      },
      players: [
        { name: 'Jugador 1', protectedClub: 'Putter' },
        { name: 'Rival', protectedClub: 'Putter' }
      ],
      // scores[0][hole] = gross, scores[1][hole] = gross
      scores: [{}, {}],
      // actions[hole] = { type: 'steal'|'recover', club: string, by: 0|1 }
      actions: {}
    };
  }

  function loadStealState() {
    try {
      const raw = localStorage.getItem(STEAL_STORAGE_KEY);
      if (!raw) return createDefaultStealState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.players) || parsed.players.length < 2) {
        return createDefaultStealState();
      }
      return {
        ...createDefaultStealState(),
        ...parsed,
        settings: { ...createDefaultStealState().settings, ...(parsed.settings || {}) }
      };
    } catch {
      return createDefaultStealState();
    }
  }

  function saveStealState() {
    try {
      localStorage.setItem(STEAL_STORAGE_KEY, JSON.stringify(stealState));
    } catch {
      // ignore
    }
  }

  // ==================== DOM REFS ====================
  const btnGameSteal = document.getElementById('btn-game-steal');
  const btnHome = document.getElementById('steal-btn-home');
  const btnBags = document.getElementById('steal-btn-bags');
  const btnSettings = document.getElementById('steal-btn-settings');
  const btnShare = document.getElementById('steal-btn-share');
  const btnSummary = document.getElementById('steal-btn-summary');
  const topbarSub = document.getElementById('steal-topbar-sub');
  const progressLabel = document.getElementById('steal-progress-label');
  const matchStrip = document.getElementById('steal-match-strip');
  const winnerBanner = document.getElementById('steal-winner-banner');
  const winnerKicker = document.getElementById('steal-winner-kicker');
  const winnerName = document.getElementById('steal-winner-name');
  const btnOpenWinner = document.getElementById('steal-btn-open-winner');
  const thead = document.getElementById('steal-thead');
  const tbody = document.getElementById('steal-tbody');

  // Numpad modal
  const scoreHoleEl = document.getElementById('steal-score-hole');
  const scorePlayerEl = document.getElementById('steal-score-player');
  const numpadEl = document.getElementById('steal-numpad');
  const btnClearScore = document.getElementById('steal-btn-clear-score');

  // Club picker modal
  const clubKicker = document.getElementById('steal-club-kicker');
  const clubTitle = document.getElementById('steal-club-title');
  const clubDesc = document.getElementById('steal-club-desc');
  const recoverSection = document.getElementById('steal-recover-section');
  const recoverGrid = document.getElementById('steal-recover-grid');
  const takeGrid = document.getElementById('steal-take-grid');

  // Bags modal
  const bagsContent = document.getElementById('steal-bags-content');

  // Settings modal
  const settingsForm = document.getElementById('steal-settings-form');
  const holesSelect = document.getElementById('steal-holes-select');
  const variantSelect = document.getElementById('steal-variant-select');
  const protectedToggle = document.getElementById('steal-protected-toggle');
  const protectedPickers = document.getElementById('steal-protected-pickers');
  const protP1Label = document.getElementById('steal-prot-p1-label');
  const protP2Label = document.getElementById('steal-prot-p2-label');
  const protP1Select = document.getElementById('steal-prot-p1');
  const protP2Select = document.getElementById('steal-prot-p2');
  const bagLimitToggle = document.getElementById('steal-baglimit-toggle');

  // Player modal
  const playerModalTitle = document.getElementById('steal-player-modal-title');
  const playerForm = document.getElementById('steal-player-form');
  const playerNameInput = document.getElementById('steal-player-name');

  // Summary modal
  const summaryTitle = document.getElementById('steal-summary-title');
  const winnerSpotlight = document.getElementById('steal-winner-spotlight');
  const summaryList = document.getElementById('steal-summary-list');
  const btnWaResult = document.getElementById('steal-btn-wa-result');
  const btnNewRound = document.getElementById('steal-btn-new-round');
  const btnBackCover = document.getElementById('steal-btn-back-cover');

  // ==================== MOTOR DE CÁLCULO CLUB STEAL ====================
  function evaluateSteal(upToHole = null) {
    const totalHoles = stealState.settings.holes || 18;
    const limitHole = upToHole ? Math.min(upToHole, totalHoles) : totalHoles;
    const variant = stealState.settings.variant;

    // Cada jugador inicia con sus 14 bastones propios:
    // bags[0] = { own: [...], stolenFromRival: [...] }
    const bags = [
      { own: [...STANDARD_CLUBS], stolenFromRival: [] },
      { own: [...STANDARD_CLUBS], stolenFromRival: [] }
    ];

    const holesWon = [0, 0];
    const grossOut = [0, 0];
    const grossIn = [0, 0];
    const grossAll = [0, 0];
    let completedHoles = 0;
    const holeInfo = {};

    for (let h = 1; h <= limitHole; h++) {
      const s0 = stealState.scores[0][h];
      const s1 = stealState.scores[1][h];

      if (typeof s0 === 'number' && s0 > 0) {
        if (h <= 9) grossOut[0] += s0;
        else grossIn[0] += s0;
        grossAll[0] += s0;
      }
      if (typeof s1 === 'number' && s1 > 0) {
        if (h <= 9) grossOut[1] += s1;
        else grossIn[1] += s1;
        grossAll[1] += s1;
      }

      if (typeof s0 !== 'number' || typeof s1 !== 'number' || s0 <= 0 || s1 <= 0) {
        holeInfo[h] = { status: 'pending', winner: null, thief: null, action: null };
        continue;
      }

      completedHoles++;
      if (s0 === s1) {
        holeInfo[h] = { status: 'tie', winner: null, thief: null, action: null };
        continue;
      }

      const winner = s0 < s1 ? 0 : 1;
      const loser = winner === 0 ? 1 : 0;
      holesWon[winner]++;

      const thief = variant === 'winner_steals' ? winner : loser;
      const victim = thief === 0 ? 1 : 0;
      const action = stealState.actions[h];

      let validAction = null;
      if (action && action.by === thief) {
        if (action.type === 'steal') {
          const idx = bags[victim].own.indexOf(action.club);
          const isProtected =
            stealState.settings.protectedEnabled &&
            stealState.players[victim].protectedClub === action.club;
          if (idx !== -1 && !isProtected) {
            bags[victim].own.splice(idx, 1);
            bags[thief].stolenFromRival.push(action.club);
            validAction = action;
          }
        } else if (action.type === 'recover') {
          const idx = bags[victim].stolenFromRival.indexOf(action.club);
          if (idx !== -1) {
            bags[victim].stolenFromRival.splice(idx, 1);
            bags[thief].own.push(action.club);
            validAction = action;
          }
        }
      }

      holeInfo[h] = { status: 'decided', winner, thief, victim, action: validAction };
    }

    const diff = holesWon[0] - holesWon[1];
    return {
      totalHoles,
      bags,
      holesWon,
      grossOut,
      grossIn,
      grossAll,
      completedHoles,
      holeInfo,
      diff
    };
  }

  function matchStatusText(diff, idx) {
    const val = idx === 0 ? diff : -diff;
    if (val === 0) return 'AS';
    return val > 0 ? `${val} UP` : `${Math.abs(val)} DN`;
  }

  // ==================== RENDERIZADO ====================
  function renderSteal() {
    const { escapeHtml } = window.GolfApp;
    const data = evaluateSteal();
    const { holes, variant, protectedEnabled, bagLimit14 } = stealState.settings;
    const p0 = stealState.players[0];
    const p1 = stealState.players[1];

    const varText = variant === 'winner_steals' ? 'Gana y roba' : 'Pierde y roba';
    topbarSub.textContent = `1 vs 1 · ${varText} · ${holes} hoyos`;

    let statusShort = 'ALL SQUARE';
    if (data.diff > 0) statusShort = `${p0.name} ${data.diff} UP`;
    else if (data.diff < 0) statusShort = `${p1.name} ${Math.abs(data.diff)} UP`;
    progressLabel.textContent = `🎒 CLUB STEAL · ${data.completedHoles}/${holes} HOYOS · ${statusShort}`;

    // Strip superior 1 vs 1 + conteo de bolsas
    matchStrip.innerHTML = [0, 1]
      .map((i) => {
        const p = stealState.players[i];
        const totalInBag = data.bags[i].own.length + data.bags[i].stolenFromRival.length;
        const val = i === 0 ? data.diff : -data.diff;
        const badgeCls = val > 0 ? 'up' : val < 0 ? 'dn' : '';
        const over14 = bagLimit14 && totalInBag > 14 ? ' · ⚠️>14' : '';
        const protTag = protectedEnabled ? ` · 🛡️${p.protectedClub}` : '';
        return `
          <div class="steal-strip-card">
            <div style="min-width:0;">
              <div class="steal-strip-name">${escapeHtml(p.name)}</div>
              <div class="steal-strip-meta">🎒 ${totalInBag} palos${over14}${protTag}</div>
            </div>
            <span class="steal-strip-badge ${badgeCls}">${matchStatusText(data.diff, i)}</span>
          </div>
        `;
      })
      .join('');

    // Encabezados de tabla
    thead.innerHTML = '';
    const rowH = document.createElement('tr');
    rowH.innerHTML = `<th class="col-player">HOYO #</th>`;
    const firstLoopEnd = Math.min(9, holes);
    for (let h = 1; h <= firstLoopEnd; h++) rowH.innerHTML += `<th>${h}</th>`;
    rowH.innerHTML += `<th class="col-sub">OUT</th>`;
    if (holes === 18) {
      for (let h = 10; h <= 18; h++) rowH.innerHTML += `<th>${h}</th>`;
      rowH.innerHTML += `<th class="col-sub">IN</th>`;
    }
    rowH.innerHTML += `<th class="col-total-box">MATCH</th>`;
    thead.appendChild(rowH);

    // Fila 2: Robo / Recuperación en cada hoyo
    const rowAct = document.createElement('tr');
    rowAct.className = 'steal-action-row';
    const thActTitle = document.createElement('th');
    thActTitle.className = 'col-player';
    thActTitle.textContent = 'BASTÓN';
    rowAct.appendChild(thActTitle);

    for (let h = 1; h <= holes; h++) {
      if (h === 10) {
        const thMid = document.createElement('th');
        thMid.textContent = '1-9';
        rowAct.appendChild(thMid);
      }
      const th = document.createElement('th');
      const hi = data.holeInfo[h];
      if (hi.status === 'tie') {
        th.innerHTML = `<span class="steal-action-btn tie">EMP</span>`;
      } else if (hi.status === 'decided') {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'steal-action-btn' + (hi.action ? ' done' : '');
        if (hi.action) {
          const prefix = hi.action.type === 'recover' ? '↩' : '🎒';
          btn.textContent = `${prefix} ${hi.action.club}`;
        } else {
          btn.textContent = 'Elegir 🎒';
        }
        btn.addEventListener('click', () => openStealClubModal(h));
        th.appendChild(btn);
      } else {
        th.textContent = '—';
      }
      rowAct.appendChild(th);
    }

    if (holes === 18) {
      const thIn = document.createElement('th');
      thIn.textContent = '10-18';
      rowAct.appendChild(thIn);
    }
    const thEnd = document.createElement('th');
    thEnd.textContent = 'HOYOS';
    rowAct.appendChild(thEnd);
    thead.appendChild(rowAct);

    // Filas de los 2 jugadores
    tbody.innerHTML = '';
    [0, 1].forEach((idx) => {
      const p = stealState.players[idx];
      const tr = document.createElement('tr');

      const tdName = document.createElement('td');
      tdName.className = 'col-player';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'player-row-btn';
      btn.innerHTML = `
        <span class="player-num-badge">${idx + 1}</span>
        <span class="player-row-info">
          <span class="player-row-name">${escapeHtml(p.name)}</span>
          <span class="player-row-edit">tocar para editar</span>
        </span>
      `;
      btn.addEventListener('click', () => openStealPlayerModal(idx));
      tdName.appendChild(btn);
      tr.appendChild(tdName);

      for (let h = 1; h <= firstLoopEnd; h++) {
        tr.appendChild(createStealCell(idx, h, data.holeInfo[h]));
      }

      const tdOut = document.createElement('td');
      tdOut.className = 'col-sub';
      tdOut.textContent = data.grossOut[idx] || '—';
      tr.appendChild(tdOut);

      if (holes === 18) {
        for (let h = 10; h <= 18; h++) {
          tr.appendChild(createStealCell(idx, h, data.holeInfo[h]));
        }
        const tdIn = document.createElement('td');
        tdIn.className = 'col-sub';
        tdIn.textContent = data.grossIn[idx] || '—';
        tr.appendChild(tdIn);
      }

      const tdTot = document.createElement('td');
      tdTot.className = 'col-total-box';
      const totalBag = data.bags[idx].own.length + data.bags[idx].stolenFromRival.length;
      tdTot.innerHTML = `
        <div class="skins-total-box">
          <span class="skins-total-count">${data.holesWon[idx]} H</span>
          <span class="skins-total-money">${matchStatusText(data.diff, idx)} · 🎒${totalBag}</span>
        </div>
      `;
      tr.appendChild(tdTot);

      tbody.appendChild(tr);
    });

    // Banner automático de ganador cuando se completan los hoyos
    if (data.completedHoles >= holes) {
      if (data.diff === 0) {
        winnerKicker.textContent = 'EMPATE FINAL · ALL SQUARE';
        winnerName.textContent = `${p0.name} y ${p1.name} (${data.holesWon[0]} - ${data.holesWon[1]})`;
      } else {
        const wIdx = data.diff > 0 ? 0 : 1;
        winnerKicker.textContent = 'GANADOR DE CLUB STEAL';
        winnerName.textContent = `${stealState.players[wIdx].name} (${data.holesWon[wIdx]} - ${data.holesWon[1 - wIdx]} · ${Math.abs(data.diff)} UP)`;
      }
      winnerBanner.classList.remove('hidden');

      if (!winnerAutoShown) {
        winnerAutoShown = true;
        renderStealSummary(data);
        window.GolfApp.openModal('steal-summary-modal');
      }
    } else {
      winnerBanner.classList.add('hidden');
      winnerAutoShown = false;
    }
  }

  function createStealCell(playerIdx, hole, hi) {
    const td = document.createElement('td');
    const gross = stealState.scores[playerIdx][hole];
    const won = hi && hi.status === 'decided' && hi.winner === playerIdx;
    td.className = 'score-cell' + (won ? ' skins-won-cell' : '');

    const box = document.createElement('div');
    box.className = 'skins-cell-box';

    if (typeof gross === 'number' && gross > 0) {
      const num = document.createElement('span');
      num.className = 'skins-gross-num';
      num.textContent = gross;
      box.appendChild(num);

      if (won) {
        const pill = document.createElement('span');
        pill.className = 'skins-win-pill';
        pill.textContent = 'GANÓ';
        box.appendChild(pill);
      }
    } else {
      box.innerHTML = `<span class="cell-empty">+</span>`;
    }

    td.appendChild(box);
    td.addEventListener('click', () => openStealScoreModal(playerIdx, hole));
    return td;
  }

  // ==================== CAPTURA DE GOLPES ====================
  function openStealScoreModal(playerIdx, hole) {
    activeCell = { playerIdx, hole };
    const current = stealState.scores[playerIdx][hole];
    scoreHoleEl.textContent = `HOYO ${hole}`;
    scorePlayerEl.textContent = stealState.players[playerIdx].name;

    numpadEl.innerHTML = '';
    for (let g = 1; g <= 10; g++) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'numpad-btn' + (current === g ? ' active' : '');
      b.textContent = String(g);
      b.addEventListener('click', () => {
        stealState.scores[playerIdx][hole] = g;
        // Si cambia el resultado del hoyo, limpiar acción previa si ya no aplica
        const s0 = stealState.scores[0][hole];
        const s1 = stealState.scores[1][hole];
        if (s0 === s1) {
          delete stealState.actions[hole];
        }
        saveStealState();
        window.GolfApp.closeModal('steal-score-modal');
        renderSteal();

        // Si ambos jugadores ya tienen golpe y NO fue empate, abrir selector de bastón
        if (typeof s0 === 'number' && typeof s1 === 'number' && s0 !== s1) {
          const evalNow = evaluateSteal();
          const hi = evalNow.holeInfo[hole];
          if (hi && hi.status === 'decided' && !hi.action) {
            openStealClubModal(hole);
          }
        }
      });
      numpadEl.appendChild(b);
    }
    window.GolfApp.openModal('steal-score-modal');
  }

  btnClearScore.addEventListener('click', () => {
    const { playerIdx, hole } = activeCell;
    if (playerIdx !== null && hole) {
      delete stealState.scores[playerIdx][hole];
      delete stealState.actions[hole];
      saveStealState();
      renderSteal();
    }
    window.GolfApp.closeModal('steal-score-modal');
  });

  // ==================== ROBAR O RECUPERAR BASTÓN ====================
  function openStealClubModal(hole) {
    // Evaluamos el estado de las bolsas justo ANTES de este hoyo
    const before = evaluateSteal(hole - 1);
    const currentEval = evaluateSteal();
    const hi = currentEval.holeInfo[hole];
    if (!hi || hi.status !== 'decided') return;

    activeStealHole = hole;
    const thief = hi.thief;
    const victim = hi.victim;
    const thiefName = stealState.players[thief].name;
    const victimName = stealState.players[victim].name;

    clubKicker.textContent = `HOYO ${hole} · ${stealState.settings.variant === 'winner_steals' ? 'GANA Y ROBA' : 'PIERDE Y ROBA'}`;
    clubTitle.textContent = `${thiefName} elige bastón`;

    const thiefTotal = before.bags[thief].own.length + before.bags[thief].stolenFromRival.length;
    const limitMsg =
      stealState.settings.bagLimit14 && thiefTotal >= 14
        ? ` (Límite 14 palos: al robar deja 1 fuera temporalmente).`
        : '';
    clubDesc.textContent = `Quita un bastón de la bolsa de ${victimName} o recupera uno de los tuyos.${limitMsg}`;

    // Sección 1: Recuperar uno de tus bastones que tiene el rival
    const stolenMine = before.bags[victim].stolenFromRival;
    if (stolenMine.length > 0) {
      recoverSection.classList.remove('hidden');
      recoverGrid.innerHTML = '';
      stolenMine.forEach((club) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'club-pick-btn recover';
        b.innerHTML = `<span>↩️ ${club}</span>`;
        b.addEventListener('click', () => {
          stealState.actions[hole] = { type: 'recover', club, by: thief };
          saveStealState();
          window.GolfApp.closeModal('steal-club-modal');
          renderSteal();
          window.GolfApp.showToast(`${thiefName} recuperó su ${club}`);
        });
        recoverGrid.appendChild(b);
      });
    } else {
      recoverSection.classList.add('hidden');
    }

    // Sección 2: Robar un bastón propio del rival
    takeGrid.innerHTML = '';
    before.bags[victim].own.forEach((club) => {
      const isProtected =
        stealState.settings.protectedEnabled &&
        stealState.players[victim].protectedClub === club;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'club-pick-btn' + (isProtected ? ' protected' : '');
      b.disabled = isProtected;
      b.innerHTML = isProtected
        ? `<span>🛡️ ${club}</span><small style="font-size:9px;">Protegido</small>`
        : `<span>🎒 ${club}</span>`;
      if (!isProtected) {
        b.addEventListener('click', () => {
          stealState.actions[hole] = { type: 'steal', club, by: thief };
          saveStealState();
          window.GolfApp.closeModal('steal-club-modal');
          renderSteal();
          window.GolfApp.showToast(`${thiefName} robó el ${club} de ${victimName}`);
        });
      }
      takeGrid.appendChild(b);
    });

    window.GolfApp.openModal('steal-club-modal');
  }

  // ==================== VER BOLSAS ====================
  btnBags.addEventListener('click', () => {
    const { escapeHtml } = window.GolfApp;
    const data = evaluateSteal();
    bagsContent.innerHTML = [0, 1]
      .map((i) => {
        const p = stealState.players[i];
        const rival = 1 - i;
        const own = data.bags[i].own;
        const stolenFromRival = data.bags[i].stolenFromRival;
        const lostToRival = data.bags[rival].stolenFromRival;
        const total = own.length + stolenFromRival.length;
        const prot = stealState.settings.protectedEnabled ? p.protectedClub : null;

        const pills = [
          ...own.map(
            (c) =>
              `<span class="bag-pill ${prot === c ? 'protected-club' : ''}">${prot === c ? '🛡️ ' : ''}${c}</span>`
          ),
          ...stolenFromRival.map(
            (c) => `<span class="bag-pill stolen-from-rival">🎒 ${c} (robado)</span>`
          ),
          ...lostToRival.map(
            (c) => `<span class="bag-pill lost-club">${c} (perdido)</span>`
          )
        ].join('');

        return `
          <div class="bag-card">
            <div class="bag-card-head">
              <span>${escapeHtml(p.name)}</span>
              <span>🎒 ${total} palos disponibles</span>
            </div>
            <div class="bag-clubs-wrap">${pills}</div>
          </div>
        `;
      })
      .join('');
    window.GolfApp.openModal('steal-bags-modal');
  });

  // ==================== REGLAS ====================
  function populateProtectedSelects() {
    [protP1Select, protP2Select].forEach((sel, idx) => {
      sel.innerHTML = STANDARD_CLUBS.map(
        (c) =>
          `<option value="${c}" ${stealState.players[idx].protectedClub === c ? 'selected' : ''}>${c}</option>`
      ).join('');
    });
    protP1Label.textContent = `🛡️ Protegido (${stealState.players[0].name})`;
    protP2Label.textContent = `🛡️ Protegido (${stealState.players[1].name})`;
  }

  btnSettings.addEventListener('click', () => {
    holesSelect.value = String(stealState.settings.holes);
    variantSelect.value = stealState.settings.variant;
    protectedToggle.value = stealState.settings.protectedEnabled ? 'on' : 'off';
    bagLimitToggle.value = stealState.settings.bagLimit14 ? 'on' : 'off';
    populateProtectedSelects();
    protectedPickers.classList.toggle('hidden', protectedToggle.value !== 'on');
    window.GolfApp.openModal('steal-settings-modal');
  });

  protectedToggle.addEventListener('change', () => {
    protectedPickers.classList.toggle('hidden', protectedToggle.value !== 'on');
  });

  settingsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    stealState.settings.holes = parseInt(holesSelect.value, 10) === 9 ? 9 : 18;
    stealState.settings.variant = variantSelect.value;
    stealState.settings.protectedEnabled = protectedToggle.value === 'on';
    stealState.settings.bagLimit14 = bagLimitToggle.value === 'on';
    stealState.players[0].protectedClub = protP1Select.value;
    stealState.players[1].protectedClub = protP2Select.value;
    saveStealState();
    window.GolfApp.closeModal('steal-settings-modal');
    renderSteal();
    window.GolfApp.showToast('Reglas de CLUB STEAL guardadas');
  });

  // ==================== EDITAR NOMBRE JUGADOR ====================
  function openStealPlayerModal(idx) {
    editingPlayerIdx = idx;
    playerModalTitle.textContent = `Editar Jugador ${idx + 1}`;
    playerNameInput.value = stealState.players[idx].name;
    window.GolfApp.openModal('steal-player-modal');
    setTimeout(() => playerNameInput.focus(), 80);
  }

  playerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = playerNameInput.value.trim();
    if (!name || editingPlayerIdx === null) return;
    stealState.players[editingPlayerIdx].name = name;
    saveStealState();
    window.GolfApp.closeModal('steal-player-modal');
    renderSteal();
  });

  // ==================== RESUMEN Y WHATSAPP ====================
  function renderStealSummary(data = evaluateSteal()) {
    const { escapeHtml } = window.GolfApp;
    const p0 = stealState.players[0];
    const p1 = stealState.players[1];

    summaryTitle.textContent =
      data.completedHoles >= data.totalHoles
        ? `🏁 CLUB STEAL (${data.totalHoles} Hoyos)`
        : 'Resumen · CLUB STEAL';

    if (data.completedHoles > 0) {
      winnerSpotlight.classList.remove('hidden');
      if (data.diff === 0) {
        winnerSpotlight.innerHTML = `
          <span class="winner-spotlight-badge">🤝 EMPATE · ALL SQUARE</span>
          <div class="winner-spotlight-name">${escapeHtml(p0.name)} vs ${escapeHtml(p1.name)}</div>
          <div class="winner-spotlight-stats">Hoyos ganados: ${data.holesWon[0]} - ${data.holesWon[1]}</div>
        `;
      } else {
        const w = data.diff > 0 ? 0 : 1;
        winnerSpotlight.innerHTML = `
          <span class="winner-spotlight-badge">🏆 GANADOR DE CLUB STEAL</span>
          <div class="winner-spotlight-name">${escapeHtml(stealState.players[w].name)}</div>
          <div class="winner-spotlight-stats">Hoyos ganados: ${data.holesWon[w]} a ${data.holesWon[1 - w]} (${Math.abs(data.diff)} UP)</div>
        `;
      }
    } else {
      winnerSpotlight.classList.add('hidden');
    }

    summaryList.innerHTML = [0, 1]
      .map((i) => {
        const p = stealState.players[i];
        const stolen = data.bags[i].stolenFromRival;
        const total = data.bags[i].own.length + stolen.length;
        return `
          <div class="summary-card">
            <div>
              <div class="summary-name">${escapeHtml(p.name)}</div>
              <div class="summary-sub">🎒 ${total} palos · Robados al rival: ${stolen.length > 0 ? stolen.join(', ') : 'Ninguno'}</div>
            </div>
            <div class="summary-balance ${i === 0 ? (data.diff > 0 ? 'pos' : data.diff < 0 ? 'neg' : '') : (data.diff < 0 ? 'pos' : data.diff > 0 ? 'neg' : '')}">
              ${data.holesWon[i]} H (${matchStatusText(data.diff, i)})
            </div>
          </div>
        `;
      })
      .join('');
  }

  function shareStealWhatsApp() {
    const data = evaluateSteal();
    const p0 = stealState.players[0];
    const p1 = stealState.players[1];
    const lines = [
      `🎒 *Golf Reyes del Molino — CLUB STEAL (${data.totalHoles} hoyos)*`,
      '',
      `• *${p0.name}*: ${data.holesWon[0]} hoyos (${matchStatusText(data.diff, 0)}) · 🎒 ${data.bags[0].own.length + data.bags[0].stolenFromRival.length} palos`,
      `• *${p1.name}*: ${data.holesWon[1]} hoyos (${matchStatusText(data.diff, 1)}) · 🎒 ${data.bags[1].own.length + data.bags[1].stolenFromRival.length} palos`,
      '',
      `🔗 App: ${window.GolfApp.getShareUrl()}`
    ];
    window.open(`https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  }

  btnSummary.addEventListener('click', () => {
    renderStealSummary();
    window.GolfApp.openModal('steal-summary-modal');
  });

  btnOpenWinner.addEventListener('click', () => {
    renderStealSummary();
    window.GolfApp.openModal('steal-summary-modal');
  });

  btnWaResult.addEventListener('click', shareStealWhatsApp);

  btnShare.addEventListener('click', () => {
    const shareInput = document.getElementById('share-url-input');
    if (shareInput) shareInput.value = window.GolfApp.getShareUrl();
    window.GolfApp.openModal('share-modal');
  });

  btnNewRound.addEventListener('click', () => {
    if (!confirm('¿Reiniciar los hoyos y devolver todos los bastones para una nueva partida de CLUB STEAL?')) return;
    stealState.scores = [{}, {}];
    stealState.actions = {};
    winnerAutoShown = false;
    saveStealState();
    window.GolfApp.closeModal('steal-summary-modal');
    renderSteal();
    window.GolfApp.showToast('Nueva partida de CLUB STEAL lista');
  });

  btnBackCover.addEventListener('click', () => {
    window.GolfApp.closeModal('steal-summary-modal');
    window.GolfApp.showScreen('cover');
  });

  btnHome.addEventListener('click', () => {
    window.GolfApp.showScreen('cover');
  });

  // ==================== ENTRAR DESDE LA PRESENTACIÓN ====================
  btnGameSteal.addEventListener('click', () => {
    const nameInput = document.getElementById('player-name-input');
    const name = nameInput ? nameInput.value.trim() : '';
    if (!name) {
      if (nameInput) nameInput.focus();
      window.GolfApp.showToast('Escribe tu nombre primero');
      return;
    }
    window.GolfApp.setUserName(name);
    stealState.players[0].name = name;
    saveStealState();
    renderSteal();
    window.GolfApp.showScreen('steal');
  });
})();
