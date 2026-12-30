// Golf Reyes del Molino — Juego: Skins (18 Hoyos, Carry-Over y Hándicap por Stroke Index)

(() => {
  const SKINS_STORAGE_KEY = 'golf_reyes_molino_skins_v1';
  const MAX_PLAYERS = 6;
  const TOTAL_HOLES = 18;
  // Stroke Index estándar (1 = hoyo más difícil, 18 = más fácil)
  const DEFAULT_SINDEX = [1, 11, 5, 15, 3, 13, 7, 17, 9, 2, 12, 6, 16, 4, 14, 8, 18, 10];

  let skinsState = loadSkinsState();
  let activeSkinsCell = { playerId: null, hole: null };
  let editingSkinsPlayerId = null;
  let skinsWinnerAutoShown = false;

  function createDefaultSkinsState() {
    return {
      settings: {
        skinValue: 100,
        mode: 'net',      // 'net' | 'gross'
        hcpPct: 100,      // 100 | 90 | 80
        carryLimit: 0,    // 0 = sin límite | 2 | 3
        tie18: 'split'    // 'split' | 'void' | 'playoff'
      },
      sindex: [...DEFAULT_SINDEX],
      players: [],        // [{ id, name, hcp }]
      scores: {}          // scores[playerId][hole] = gross integer
    };
  }

  function loadSkinsState() {
    try {
      const raw = localStorage.getItem(SKINS_STORAGE_KEY);
      if (!raw) return createDefaultSkinsState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.players)) return createDefaultSkinsState();
      return {
        ...createDefaultSkinsState(),
        ...parsed,
        settings: { ...createDefaultSkinsState().settings, ...(parsed.settings || {}) }
      };
    } catch {
      return createDefaultSkinsState();
    }
  }

  function saveSkinsState() {
    try {
      localStorage.setItem(SKINS_STORAGE_KEY, JSON.stringify(skinsState));
    } catch {
      // ignore
    }
  }

  function skinsUid() {
    return 'sp_' + Math.random().toString(36).slice(2, 9);
  }

  // ==================== DOM REFS ====================
  const btnGameSkins = document.getElementById('btn-game-skins');
  const btnHome = document.getElementById('skins-btn-home');
  const btnAddPlayer = document.getElementById('skins-btn-add-player');
  const btnSettings = document.getElementById('skins-btn-settings');
  const btnShare = document.getElementById('skins-btn-share');
  const btnSummary = document.getElementById('skins-btn-summary');
  const topbarSub = document.getElementById('skins-topbar-sub');
  const progressLabel = document.getElementById('skins-progress-label');
  const winnerBanner = document.getElementById('skins-winner-banner');
  const winnerKicker = document.getElementById('skins-winner-kicker');
  const winnerName = document.getElementById('skins-winner-name');
  const btnOpenWinner = document.getElementById('skins-btn-open-winner');
  const thead = document.getElementById('skins-thead');
  const tbody = document.getElementById('skins-tbody');

  // Numpad modal
  const scoreHoleLabel = document.getElementById('skins-score-hole');
  const scorePlayerLabel = document.getElementById('skins-score-player');
  const scoreHcpNote = document.getElementById('skins-score-hcp-note');
  const numpadEl = document.getElementById('skins-numpad');
  const btnClearScore = document.getElementById('skins-btn-clear-score');

  // Settings modal
  const settingsForm = document.getElementById('skins-settings-form');
  const valueInput = document.getElementById('skins-value-input');
  const modeSelect = document.getElementById('skins-mode-select');
  const hcpPctRow = document.getElementById('skins-hcp-pct-row');
  const hcpPctSelect = document.getElementById('skins-hcp-pct-select');
  const carrySelect = document.getElementById('skins-carry-select');
  const tie18Select = document.getElementById('skins-tie18-select');

  // Player modal
  const playerModalTitle = document.getElementById('skins-player-modal-title');
  const playerForm = document.getElementById('skins-player-form');
  const playerNameInput = document.getElementById('skins-player-name');
  const playerHcpInput = document.getElementById('skins-player-hcp');
  const btnDeletePlayer = document.getElementById('skins-btn-delete-player');

  // Summary modal
  const summaryTitle = document.getElementById('skins-summary-title');
  const winnerSpotlight = document.getElementById('skins-winner-spotlight');
  const summaryNote = document.getElementById('skins-summary-note');
  const summaryList = document.getElementById('skins-summary-list');
  const btnWaResult = document.getElementById('skins-btn-wa-result');
  const btnNewRound = document.getElementById('skins-btn-new-round');
  const btnBackCover = document.getElementById('skins-btn-back-cover');

  // ==================== MOTOR DE CÁLCULO SKINS ====================
  function getPlayingHcp(rawHcp) {
    if (skinsState.settings.mode !== 'net') return 0;
    const h = Math.max(0, Math.min(36, parseInt(rawHcp, 10) || 0));
    return Math.round((h * skinsState.settings.hcpPct) / 100);
  }

  function getStrokesOnHole(rawHcp, hole) {
    if (skinsState.settings.mode !== 'net') return 0;
    const playingHcp = getPlayingHcp(rawHcp);
    const si = skinsState.sindex[hole - 1] || hole;
    if (playingHcp <= 0) return 0;
    let strokes = Math.floor(playingHcp / 18);
    const rem = playingHcp % 18;
    if (si <= rem) strokes += 1;
    return strokes;
  }

  function evaluateSkins() {
    const players = skinsState.players;
    const { carryLimit, tie18 } = skinsState.settings;

    const playerSkins = {};
    const playerGrossOut = {};
    const playerGrossIn = {};
    const playerGrossAll = {};
    players.forEach((p) => {
      playerSkins[p.id] = 0;
      playerGrossOut[p.id] = 0;
      playerGrossIn[p.id] = 0;
      playerGrossAll[p.id] = 0;
    });

    const holeResults = {}; // hole -> { pot, status: 'pending'|'won'|'tie'|'void'|'split18'|'playoff18', winnerId, winners, awarded }
    let pot = 1;
    let consecutiveTies = 0;
    let completedHoles = 0;
    let hole18PendingPot = 0;

    for (let h = 1; h <= TOTAL_HOLES; h++) {
      // Sumar golpes brutos por vuelta
      players.forEach((p) => {
        const g = skinsState.scores[p.id] && skinsState.scores[p.id][h];
        if (typeof g === 'number' && g > 0) {
          if (h <= 9) playerGrossOut[p.id] += g;
          else playerGrossIn[p.id] += g;
          playerGrossAll[p.id] += g;
        }
      });

      const entries = players
        .map((p) => {
          const gross = skinsState.scores[p.id] && skinsState.scores[p.id][h];
          if (typeof gross !== 'number' || gross <= 0) return null;
          const strokes = getStrokesOnHole(p.hcp, h);
          return { playerId: p.id, gross, strokes, net: gross - strokes };
        })
        .filter(Boolean);

      // Todos los jugadores deben tener golpe en este hoyo para decidir el skin
      if (players.length === 0 || entries.length < players.length) {
        holeResults[h] = { pot, status: 'pending', winnerId: null, winners: [], awarded: 0 };
        // El pozo visible para hoyos futuros no se incrementa si este hoyo aún no se juega
        continue;
      }

      completedHoles++;
      const minNet = Math.min(...entries.map((e) => e.net));
      const tied = entries.filter((e) => e.net === minNet);

      if (tied.length === 1) {
        const winnerId = tied[0].playerId;
        playerSkins[winnerId] += pot;
        holeResults[h] = { pot, status: 'won', winnerId, winners: [winnerId], awarded: pot };
        pot = 1;
        consecutiveTies = 0;
      } else {
        // Empate en el hoyo
        consecutiveTies++;
        if (h === TOTAL_HOLES) {
          // Regla de empate en Hoyo 18
          if (tie18 === 'split') {
            const share = pot / tied.length;
            tied.forEach((t) => {
              playerSkins[t.playerId] += share;
            });
            holeResults[h] = {
              pot,
              status: 'split18',
              winnerId: null,
              winners: tied.map((t) => t.playerId),
              awarded: share
            };
          } else if (tie18 === 'void') {
            holeResults[h] = { pot, status: 'void', winnerId: null, winners: [], awarded: 0 };
          } else {
            hole18PendingPot = pot;
            holeResults[h] = {
              pot,
              status: 'playoff18',
              winnerId: null,
              winners: tied.map((t) => t.playerId),
              awarded: 0
            };
          }
          pot = 0;
        } else if (carryLimit > 0 && consecutiveTies > carryLimit) {
          // Se alcanzó el límite de carry-over: se anula el acumulado
          holeResults[h] = { pot, status: 'void', winnerId: null, winners: [], awarded: 0 };
          pot = 1;
          consecutiveTies = 0;
        } else {
          holeResults[h] = { pot, status: 'tie', winnerId: null, winners: [], awarded: 0 };
          pot += 1;
        }
      }
    }

    const ranked = players
      .map((p) => {
        const skins = Number(playerSkins[p.id].toFixed(2));
        const amount = Number((skins * skinsState.settings.skinValue).toFixed(2));
        return {
          ...p,
          skins,
          amount,
          grossOut: playerGrossOut[p.id],
          grossIn: playerGrossIn[p.id],
          grossAll: playerGrossAll[p.id]
        };
      })
      .sort((a, b) => b.skins - a.skins || a.grossAll - b.grossAll);

    return {
      holeResults,
      playerSkins,
      playerGrossOut,
      playerGrossIn,
      playerGrossAll,
      currentPot: pot,
      completedHoles,
      hole18PendingPot,
      ranked
    };
  }

  function formatSkinsNum(val) {
    return Number.isInteger(val) ? String(val) : val.toFixed(1);
  }

  function formatMoney(val) {
    return '$' + (Number.isInteger(val) ? val.toLocaleString('es-MX') : val.toFixed(1));
  }

  // ==================== RENDERIZADO ====================
  function renderSkins() {
    const { escapeHtml } = window.GolfApp;
    const evalData = evaluateSkins();
    const { skinValue, mode, hcpPct, carryLimit } = skinsState.settings;

    btnAddPlayer.disabled = skinsState.players.length >= MAX_PLAYERS;
    btnAddPlayer.textContent =
      skinsState.players.length >= MAX_PLAYERS
        ? '6/6'
        : `+ Jugador (${skinsState.players.length}/${MAX_PLAYERS})`;

    const modeText = mode === 'net' ? `Neto ${hcpPct}%` : 'Bruto';
    const carryText = carryLimit === 0 ? 'Carry libre' : `Máx ${carryLimit} carry`;
    topbarSub.textContent = `${formatMoney(skinValue)}/skin · ${modeText} · ${carryText}`;

    const potText =
      evalData.completedHoles >= TOTAL_HOLES
        ? 'RONDA COMPLETA'
        : `POZO ACTUAL: ${evalData.currentPot} ${evalData.currentPot === 1 ? 'SKIN' : 'SKINS'}`;
    progressLabel.textContent = `🎯 SKINS · ${evalData.completedHoles}/${TOTAL_HOLES} HOYOS · ${potText}`;

    // Encabezados
    thead.innerHTML = '';

    // Fila 1: HOYO #
    const rowHoles = document.createElement('tr');
    rowHoles.innerHTML = `<th class="col-player">HOYO #</th>`;
    for (let h = 1; h <= 9; h++) rowHoles.innerHTML += `<th>${h}</th>`;
    rowHoles.innerHTML += `<th class="col-sub">OUT</th>`;
    for (let h = 10; h <= 18; h++) rowHoles.innerHTML += `<th>${h}</th>`;
    rowHoles.innerHTML += `<th class="col-sub">IN</th><th class="col-total-box">SKINS</th>`;
    thead.appendChild(rowHoles);

    // Fila 2: VALOR DEL SKIN / CARRY-OVER EN CADA HOYO
    const rowPot = document.createElement('tr');
    rowPot.className = 'skins-pot-row';
    rowPot.innerHTML = `<th class="col-player">POZO SKIN</th>`;
    for (let h = 1; h <= 18; h++) {
      if (h === 10) rowPot.innerHTML += `<th>1-9</th>`;
      const hr = evalData.holeResults[h];
      let cls = '';
      let label = `${hr.pot} SK`;
      if (hr.status === 'won') {
        cls = 'pot-won';
        label = `✓ ${hr.awarded}`;
      } else if (hr.status === 'tie') {
        cls = 'pot-carry';
        label = `EMP →`;
      } else if (hr.status === 'void') {
        label = `NULO`;
      } else if (hr.status === 'split18') {
        cls = 'pot-won';
        label = `REP`;
      } else if (hr.status === 'playoff18') {
        cls = 'pot-carry';
        label = `DESEMP`;
      } else if (hr.pot > 1) {
        cls = 'pot-carry';
      }
      rowPot.innerHTML += `<th class="${cls}">${label}</th>`;
    }
    rowPot.innerHTML += `<th>10-18</th><th>TOTAL</th>`;
    thead.appendChild(rowPot);

    // Fila 3 (si es Neto): STROKE INDEX
    if (mode === 'net') {
      const rowSi = document.createElement('tr');
      rowSi.className = 'skins-sindex-row';
      rowSi.innerHTML = `<th class="col-player">S. INDEX</th>`;
      for (let h = 1; h <= 9; h++) rowSi.innerHTML += `<th>SI ${skinsState.sindex[h - 1]}</th>`;
      rowSi.innerHTML += `<th>—</th>`;
      for (let h = 10; h <= 18; h++) rowSi.innerHTML += `<th>SI ${skinsState.sindex[h - 1]}</th>`;
      rowSi.innerHTML += `<th>—</th><th>${hcpPct}%</th>`;
      thead.appendChild(rowSi);
    }

    // Filas de jugadores (hasta 6)
    tbody.innerHTML = '';
    skinsState.players.forEach((p, idx) => {
      const tr = document.createElement('tr');

      const tdPlayer = document.createElement('td');
      tdPlayer.className = 'col-player';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'player-row-btn';
      const hcpInfo = mode === 'net' ? `HCP ${p.hcp || 0}` : 'editar';
      btn.innerHTML = `
        <span class="player-num-badge">${idx + 1}</span>
        <span class="player-row-info">
          <span class="player-row-name">${escapeHtml(p.name)}</span>
          <span class="player-row-edit">${hcpInfo}</span>
        </span>
      `;
      btn.addEventListener('click', () => openSkinsPlayerModal(p.id));
      tdPlayer.appendChild(btn);
      tr.appendChild(tdPlayer);

      for (let h = 1; h <= 9; h++) {
        tr.appendChild(createSkinsCell(p, h, evalData.holeResults[h]));
      }

      const tdOut = document.createElement('td');
      tdOut.className = 'col-sub';
      tdOut.textContent = evalData.playerGrossOut[p.id] || '—';
      tr.appendChild(tdOut);

      for (let h = 10; h <= 18; h++) {
        tr.appendChild(createSkinsCell(p, h, evalData.holeResults[h]));
      }

      const tdIn = document.createElement('td');
      tdIn.className = 'col-sub';
      tdIn.textContent = evalData.playerGrossIn[p.id] || '—';
      tr.appendChild(tdIn);

      // Recuadro compacto final: Skins ganados y monto
      const pSkins = Number(evalData.playerSkins[p.id].toFixed(2));
      const pMoney = Number((pSkins * skinValue).toFixed(2));
      const tdTot = document.createElement('td');
      tdTot.className = 'col-total-box';
      tdTot.innerHTML = `
        <div class="skins-total-box">
          <span class="skins-total-count">${formatSkinsNum(pSkins)} SK</span>
          <span class="skins-total-money">${formatMoney(pMoney)}</span>
        </div>
      `;
      tr.appendChild(tdTot);

      tbody.appendChild(tr);
    });

    // Banner automático de ganador cuando se completan los 18 hoyos
    if (evalData.completedHoles >= TOTAL_HOLES && evalData.ranked.length > 0) {
      const top = evalData.ranked[0];
      const leaders = evalData.ranked.filter((r) => r.skins === top.skins);
      const names = leaders.map((l) => l.name).join(' y ');
      winnerKicker.textContent =
        leaders.length > 1 ? 'EMPATE EN 1ER LUGAR · SKINS' : 'GANADOR DE SKINS';
      winnerName.textContent = `${names} (${formatSkinsNum(top.skins)} skins · ${formatMoney(top.amount)})`;
      winnerBanner.classList.remove('hidden');

      if (!skinsWinnerAutoShown) {
        skinsWinnerAutoShown = true;
        renderSkinsSummary(evalData);
        window.GolfApp.openModal('skins-summary-modal');
      }
    } else {
      winnerBanner.classList.add('hidden');
      if (evalData.completedHoles < TOTAL_HOLES) skinsWinnerAutoShown = false;
    }
  }

  function createSkinsCell(player, hole, hr) {
    const td = document.createElement('td');
    const gross = skinsState.scores[player.id] && skinsState.scores[player.id][hole];
    const strokes = getStrokesOnHole(player.hcp, hole);
    const wonThisHole = hr && hr.status === 'won' && hr.winnerId === player.id;
    const splitThisHole = hr && hr.status === 'split18' && hr.winners.includes(player.id);

    td.className = 'score-cell' + (wonThisHole || splitThisHole ? ' skins-won-cell' : '');

    const box = document.createElement('div');
    box.className = 'skins-cell-box';

    if (strokes > 0) {
      const dots = document.createElement('span');
      dots.className = 'skins-stroke-dots';
      dots.textContent = '•'.repeat(Math.min(3, strokes));
      dots.title = `Recibe ${strokes} golpe(s) de hándicap`;
      box.appendChild(dots);
    }

    if (typeof gross === 'number' && gross > 0) {
      const num = document.createElement('span');
      num.className = 'skins-gross-num';
      num.textContent = gross;
      box.appendChild(num);

      if (strokes > 0) {
        const net = document.createElement('span');
        net.className = 'skins-net-tag';
        net.textContent = `Neto ${gross - strokes}`;
        box.appendChild(net);
      }

      if (wonThisHole) {
        const pill = document.createElement('span');
        pill.className = 'skins-win-pill';
        pill.textContent = `+${hr.awarded} SK`;
        box.appendChild(pill);
      } else if (splitThisHole) {
        const pill = document.createElement('span');
        pill.className = 'skins-win-pill';
        pill.textContent = `+${formatSkinsNum(hr.awarded)}`;
        box.appendChild(pill);
      }
    } else {
      box.innerHTML += `<span class="cell-empty">+</span>`;
    }

    td.appendChild(box);
    td.addEventListener('click', () => openSkinsScoreModal(player.id, hole));
    return td;
  }

  // ==================== MODAL CAPTURA DE GOLPES ====================
  function openSkinsScoreModal(playerId, hole) {
    const player = skinsState.players.find((p) => p.id === playerId);
    if (!player) return;
    activeSkinsCell = { playerId, hole };

    const strokes = getStrokesOnHole(player.hcp, hole);
    const current = skinsState.scores[playerId] && skinsState.scores[playerId][hole];

    scoreHoleLabel.textContent = `HOYO ${hole} · SI ${skinsState.sindex[hole - 1]}`;
    scorePlayerLabel.textContent = player.name;
    scoreHcpNote.textContent =
      strokes > 0
        ? `Recibe ${strokes} golpe(s) de hándicap en este hoyo. Elige golpes brutos:`
        : 'Elige los golpes brutos en este hoyo:';

    numpadEl.innerHTML = '';
    for (let g = 1; g <= 10; g++) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'numpad-btn' + (current === g ? ' active' : '');
      b.textContent = g === 10 ? '10' : String(g);
      b.addEventListener('click', () => {
        if (!skinsState.scores[playerId]) skinsState.scores[playerId] = {};
        skinsState.scores[playerId][hole] = g;
        saveSkinsState();
        window.GolfApp.closeModal('skins-score-modal');
        renderSkins();
      });
      numpadEl.appendChild(b);
    }

    window.GolfApp.openModal('skins-score-modal');
  }

  btnClearScore.addEventListener('click', () => {
    const { playerId, hole } = activeSkinsCell;
    if (playerId && hole && skinsState.scores[playerId]) {
      delete skinsState.scores[playerId][hole];
      saveSkinsState();
      renderSkins();
    }
    window.GolfApp.closeModal('skins-score-modal');
  });

  // ==================== MODAL REGLAS ====================
  btnSettings.addEventListener('click', () => {
    valueInput.value = skinsState.settings.skinValue;
    modeSelect.value = skinsState.settings.mode;
    hcpPctSelect.value = String(skinsState.settings.hcpPct);
    carrySelect.value = String(skinsState.settings.carryLimit);
    tie18Select.value = skinsState.settings.tie18;
    hcpPctRow.classList.toggle('hidden', modeSelect.value !== 'net');
    window.GolfApp.openModal('skins-settings-modal');
  });

  modeSelect.addEventListener('change', () => {
    hcpPctRow.classList.toggle('hidden', modeSelect.value !== 'net');
  });

  settingsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    skinsState.settings.skinValue = Math.max(1, parseInt(valueInput.value, 10) || 100);
    skinsState.settings.mode = modeSelect.value;
    skinsState.settings.hcpPct = parseInt(hcpPctSelect.value, 10) || 100;
    skinsState.settings.carryLimit = parseInt(carrySelect.value, 10) || 0;
    skinsState.settings.tie18 = tie18Select.value;
    saveSkinsState();
    window.GolfApp.closeModal('skins-settings-modal');
    renderSkins();
    window.GolfApp.showToast('Reglas de Skins actualizadas');
  });

  // ==================== MODAL JUGADORES SKINS ====================
  btnAddPlayer.addEventListener('click', () => {
    if (skinsState.players.length >= MAX_PLAYERS) return;
    openSkinsPlayerModal(null);
  });

  function openSkinsPlayerModal(playerId) {
    editingSkinsPlayerId = playerId;
    if (playerId) {
      const p = skinsState.players.find((x) => x.id === playerId);
      playerModalTitle.textContent = 'Editar jugador (Skins)';
      playerNameInput.value = p ? p.name : '';
      playerHcpInput.value = p ? p.hcp || 0 : 0;
      btnDeletePlayer.classList.toggle('hidden', skinsState.players.length <= 1);
    } else {
      playerModalTitle.textContent = `Nuevo jugador (${skinsState.players.length + 1}/${MAX_PLAYERS})`;
      playerNameInput.value = '';
      playerHcpInput.value = 0;
      btnDeletePlayer.classList.add('hidden');
    }
    window.GolfApp.openModal('skins-player-modal');
    setTimeout(() => playerNameInput.focus(), 80);
  }

  playerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = playerNameInput.value.trim();
    if (!name) return;
    const hcp = Math.max(0, Math.min(36, parseInt(playerHcpInput.value, 10) || 0));

    if (editingSkinsPlayerId) {
      const p = skinsState.players.find((x) => x.id === editingSkinsPlayerId);
      if (p) {
        p.name = name;
        p.hcp = hcp;
      }
    } else if (skinsState.players.length < MAX_PLAYERS) {
      const id = skinsUid();
      skinsState.players.push({ id, name, hcp });
      skinsState.scores[id] = {};
    }

    saveSkinsState();
    window.GolfApp.closeModal('skins-player-modal');
    renderSkins();
  });

  btnDeletePlayer.addEventListener('click', () => {
    if (!editingSkinsPlayerId || skinsState.players.length <= 1) return;
    skinsState.players = skinsState.players.filter((p) => p.id !== editingSkinsPlayerId);
    delete skinsState.scores[editingSkinsPlayerId];
    saveSkinsState();
    window.GolfApp.closeModal('skins-player-modal');
    renderSkins();
    window.GolfApp.showToast('Jugador eliminado de Skins');
  });

  // ==================== RESUMEN Y WHATSAPP ====================
  function renderSkinsSummary(evalData = evaluateSkins()) {
    const { escapeHtml } = window.GolfApp;
    summaryTitle.textContent =
      evalData.completedHoles >= TOTAL_HOLES ? '🏁 Skins — Ronda Completa' : 'Resumen · Skins';

    if (evalData.ranked.length > 0 && evalData.completedHoles > 0) {
      const top = evalData.ranked[0];
      const leaders = evalData.ranked.filter((r) => r.skins === top.skins);
      const badge = leaders.length > 1 ? '🏆 EMPATE EN 1ER LUGAR' : '🏆 GANADOR DE SKINS';
      const names = leaders.map((l) => l.name).join(' y ');
      winnerSpotlight.classList.remove('hidden');
      winnerSpotlight.innerHTML = `
        <span class="winner-spotlight-badge">${badge}</span>
        <div class="winner-spotlight-name">${escapeHtml(names)}</div>
        <div class="winner-spotlight-stats">${formatSkinsNum(top.skins)} skins ganados · ${formatMoney(top.amount)}</div>
      `;
    } else {
      winnerSpotlight.classList.add('hidden');
    }

    if (evalData.hole18PendingPot > 0) {
      summaryNote.textContent = `⚠️ Quedaron ${evalData.hole18PendingPot} skins acumulados en el hoyo 18 pendientes de desempate en el practice green.`;
    } else {
      summaryNote.textContent = `Valor por skin: ${formatMoney(skinsState.settings.skinValue)} · Hoyos completos: ${evalData.completedHoles}/18.`;
    }

    summaryList.innerHTML = '';
    evalData.ranked.forEach((p, idx) => {
      const card = document.createElement('div');
      card.className = 'summary-card';
      card.innerHTML = `
        <div>
          <div class="summary-name">${idx + 1}. ${escapeHtml(p.name)}</div>
          <div class="summary-sub">HCP ${p.hcp || 0} · Golpes: ${p.grossAll || 0}</div>
        </div>
        <div class="summary-balance ${p.skins > 0 ? 'pos' : ''}">
          ${formatSkinsNum(p.skins)} SK · ${formatMoney(p.amount)}
        </div>
      `;
      summaryList.appendChild(card);
    });
  }

  function shareSkinsWhatsApp() {
    const evalData = evaluateSkins();
    const lines = [
      '🎯 *Golf Reyes del Molino — Skins*',
      `Valor: ${formatMoney(skinsState.settings.skinValue)}/skin · ${skinsState.settings.mode === 'net' ? `Neto ${skinsState.settings.hcpPct}%` : 'Bruto'}`,
      ''
    ];
    evalData.ranked.forEach((p, i) => {
      lines.push(`${i + 1}. *${p.name}*: ${formatSkinsNum(p.skins)} skins (${formatMoney(p.amount)})`);
    });
    if (evalData.hole18PendingPot > 0) {
      lines.push('', `⚠️ ${evalData.hole18PendingPot} skins pendientes de desempate en practice green.`);
    }
    lines.push('', `🔗 App: ${window.GolfApp.getShareUrl()}`);
    window.open(`https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  }

  btnSummary.addEventListener('click', () => {
    renderSkinsSummary();
    window.GolfApp.openModal('skins-summary-modal');
  });

  btnOpenWinner.addEventListener('click', () => {
    renderSkinsSummary();
    window.GolfApp.openModal('skins-summary-modal');
  });

  btnWaResult.addEventListener('click', shareSkinsWhatsApp);

  btnShare.addEventListener('click', () => {
    const shareInput = document.getElementById('share-url-input');
    if (shareInput) shareInput.value = window.GolfApp.getShareUrl();
    window.GolfApp.openModal('share-modal');
  });

  btnNewRound.addEventListener('click', () => {
    if (!confirm('¿Borrar todos los golpes de los 18 hoyos de Skins para iniciar una nueva ronda?')) return;
    skinsState.players.forEach((p) => {
      skinsState.scores[p.id] = {};
    });
    skinsWinnerAutoShown = false;
    saveSkinsState();
    window.GolfApp.closeModal('skins-summary-modal');
    renderSkins();
    window.GolfApp.showToast('Nueva ronda de Skins lista');
  });

  btnBackCover.addEventListener('click', () => {
    window.GolfApp.closeModal('skins-summary-modal');
    window.GolfApp.showScreen('cover');
  });

  btnHome.addEventListener('click', () => {
    window.GolfApp.showScreen('cover');
  });

  // ==================== ENTRAR A SKINS DESDE LA PRESENTACIÓN ====================
  btnGameSkins.addEventListener('click', () => {
    const nameInput = document.getElementById('player-name-input');
    const name = nameInput ? nameInput.value.trim() : '';
    if (!name) {
      if (nameInput) nameInput.focus();
      window.GolfApp.showToast('Escribe tu nombre primero');
      return;
    }
    window.GolfApp.setUserName(name);

    if (skinsState.players.length === 0) {
      const id = skinsUid();
      skinsState.players.push({ id, name, hcp: 0 });
      skinsState.scores[id] = {};
      saveSkinsState();
    } else {
      skinsState.players[0].name = name;
      saveSkinsState();
    }

    renderSkins();
    window.GolfApp.showScreen('skins');
  });
})();
