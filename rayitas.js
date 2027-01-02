// Golf Reyes del Molino — Juego: RAYITAS (Sistema de Unidades por Hoyo · Hasta 8 Jugadores)

(() => {
  const RAYITAS_STORAGE_KEY = 'golf_reyes_molino_rayitas_v1';
  const MAX_PLAYERS = 8;

  const COURSE_DATA = {
    molino: {
      name: 'Club de Golf El Molino',
      pars:   [4, 5, 3, 4, 4, 4, 3, 4, 5, 4, 4, 3, 4, 4, 4, 3, 5, 4],
      sindex: [17, 9, 11, 15, 1, 7, 3, 5, 13, 6, 12, 18, 14, 2, 4, 16, 8, 10]
    },
    bosque: {
      name: 'El Bosque Country Club',
      pars:   [5, 4, 3, 4, 4, 4, 3, 5, 4, 5, 4, 3, 4, 4, 3, 4, 4, 5],
      sindex: [7, 17, 9, 11, 13, 1, 15, 5, 3, 12, 16, 18, 2, 4, 10, 6, 8, 14]
    }
  };

  function createDefaultState() {
    return {
      settings: {
        unitValue: 100,
        course: 'molino',       // 'molino' | 'bosque'
        holesMode: '18',        // '18' | 'front9' | 'back9'
        gameMode: 'individual', // 'individual' | 'teams'
        winHoleMode: 'net',     // 'net' | 'gross'
        oyesMode: 'strict',     // 'strict' | 'free'
        oyesCarry: true,        // true = acumula al sig. Par 3 | false = desierto
        eagleBonus: true,       // true = Águila +2 | false = +1
        stackBonuses: true      // true = se acumulan bonos en el mismo hoyo
      },
      players: [], // [{ id, name, hcp, team: 'A'|'B' }]
      holes: {}    // holes[holeNum][playerId] = { gross, putts, oyes, sandy, holeOut }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(RAYITAS_STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.players)) return createDefaultState();
      return {
        ...createDefaultState(),
        ...parsed,
        settings: { ...createDefaultState().settings, ...(parsed.settings || {}) },
        holes: parsed.holes && typeof parsed.holes === 'object' ? parsed.holes : {}
      };
    } catch {
      return createDefaultState();
    }
  }

  let rState = loadState();
  let activeHoleNum = null;
  let editingPlayerId = null;

  function saveState() {
    try {
      localStorage.setItem(RAYITAS_STORAGE_KEY, JSON.stringify(rState));
    } catch {
      // ignore
    }
  }

  function uid() {
    return 'rp_' + Math.random().toString(36).slice(2, 9);
  }

  function ensureInitialPlayer() {
    if (rState.players.length === 0) {
      const meName = (window.GolfApp && window.GolfApp.getUserName && window.GolfApp.getUserName().trim()) || 'Jugador 1';
      rState.players.push({ id: uid(), name: meName, hcp: 0, team: 'A' });
      saveState();
    }
  }

  function getActiveHoleNumbers() {
    if (rState.settings.holesMode === 'front9') return [1, 2, 3, 4, 5, 6, 7, 8, 9];
    if (rState.settings.holesMode === 'back9') return [10, 11, 12, 13, 14, 15, 16, 17, 18];
    return [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
  }

  function getCourseMeta() {
    return COURSE_DATA[rState.settings.course === 'bosque' ? 'bosque' : 'molino'];
  }

  function strokesGivenOnHole(hcp, holeNum) {
    const cleanHcp = Math.max(0, Math.round(Number(hcp) || 0));
    const si = getCourseMeta().sindex[holeNum - 1] || 18;
    const base = Math.floor(cleanHcp / 18);
    const rem = cleanHcp % 18;
    return base + (si <= rem ? 1 : 0);
  }

  function formatMoney(n) {
    const abs = Math.abs(Math.round(n));
    const formatted = abs.toLocaleString('es-MX');
    if (n > 0) return `+$${formatted}`;
    if (n < 0) return `-$${formatted}`;
    return '$0';
  }

  function formatUnits(u) {
    if (u > 0) return `+${u}`;
    return String(u);
  }

  // ==================== MOTOR DE CÁLCULO OFICIAL DE RAYITAS ====================
  function computeRayitas() {
    const s = rState.settings;
    const course = getCourseMeta();
    const holeNums = getActiveHoleNumbers();
    const players = rState.players;

    const totals = {};
    players.forEach((p) => {
      totals[p.id] = {
        player: p,
        pos: 0,
        neg: 0,
        net: 0,
        grossSum: 0,
        holesPlayed: 0,
        counts: { winHole: 0, oyes: 0, birdie: 0, eagle: 0, sandy: 0, holeOut: 0, tripot: 0, cuatripot: 0 }
      };
    });

    const holeResults = {};
    let oyesCarryPool = 0;

    for (const hNum of holeNums) {
      const par = course.pars[hNum - 1] || 4;
      const isPar3 = par === 3;
      const hData = rState.holes[hNum] || {};

      const perPlayer = {};
      const validScores = [];
      let oyesClaimantId = null;

      for (const p of players) {
        const entry = hData[p.id] || {};
        const gross = typeof entry.gross === 'number' && entry.gross > 0 ? entry.gross : null;
        const putts = typeof entry.putts === 'number' && entry.putts >= 0 ? entry.putts : null;
        const hcpStrokes = strokesGivenOnHole(p.hcp, hNum);
        const netScore = gross !== null ? gross - hcpStrokes : null;

        perPlayer[p.id] = {
          gross,
          netScore,
          putts,
          pos: 0,
          neg: 0,
          net: 0,
          badges: [],
          rawEntry: entry
        };

        if (gross !== null) {
          totals[p.id].grossSum += gross;
          totals[p.id].holesPlayed += 1;
          validScores.push({
            id: p.id,
            team: p.team || 'A',
            cmpScore: s.winHoleMode === 'net' ? netScore : gross
          });
        }
        if (isPar3 && entry.oyes && !oyesClaimantId) {
          oyesClaimantId = p.id;
        }
      }

      // 1) Ganar el hoyo (+1 unidad al menor score sin empate; requiere al menos 2 jugadores con score)
      let holeWinnerId = null;
      if (validScores.length >= 2) {
        validScores.sort((a, b) => a.cmpScore - b.cmpScore);
        if (s.gameMode === 'teams') {
          const teamBest = { A: Infinity, B: Infinity };
          validScores.forEach((v) => {
            if (v.cmpScore < teamBest[v.team]) teamBest[v.team] = v.cmpScore;
          });
          if (teamBest.A < teamBest.B && isFinite(teamBest.A) && isFinite(teamBest.B)) {
            const winMember = validScores.find((v) => v.team === 'A');
            if (winMember) holeWinnerId = winMember.id;
          } else if (teamBest.B < teamBest.A && isFinite(teamBest.A) && isFinite(teamBest.B)) {
            const winMember = validScores.find((v) => v.team === 'B');
            if (winMember) holeWinnerId = winMember.id;
          }
        } else if (validScores[0].cmpScore < validScores[1].cmpScore) {
          holeWinnerId = validScores[0].id;
        }
      }

      // 2) Oyes / Hoyet (solo en Par 3 + modo estricto / libre + carry-over)
      const oyesWorth = isPar3 ? (1 + oyesCarryPool) : 0;
      let oyesWinnerId = null;
      let oyesVoidedByStrict = false;
      const holeHadAnyScore = validScores.length > 0;

      if (isPar3 && holeHadAnyScore) {
        if (oyesClaimantId) {
          const cl = perPlayer[oyesClaimantId];
          const strictOk = s.oyesMode === 'free'
            || ((cl.gross !== null && cl.gross <= par) && (cl.putts === null || cl.putts <= 2));
          if (strictOk) {
            oyesWinnerId = oyesClaimantId;
            oyesCarryPool = 0;
          } else {
            oyesVoidedByStrict = true;
            if (s.oyesCarry) oyesCarryPool += 1;
            else oyesCarryPool = 0;
          }
        } else if (s.oyesCarry) {
          oyesCarryPool += 1;
        } else {
          oyesCarryPool = 0;
        }
      }

      // 3) Sumar jugadas por jugador en este hoyo
      for (const p of players) {
        const pp = perPlayer[p.id];
        const entry = pp.rawEntry;
        const posList = [];

        if (holeWinnerId === p.id) {
          posList.push({ pts: 1, tag: '🏆 Hoyo +1', key: 'winHole' });
        }
        if (oyesWinnerId === p.id) {
          posList.push({ pts: oyesWorth, tag: oyesWorth > 1 ? `🎯 Oyes +${oyesWorth}` : '🎯 Oyes +1', key: 'oyes' });
        }
        if (pp.gross !== null) {
          const diff = pp.gross - par;
          if (diff <= -2) {
            const ptsE = s.eagleBonus ? 2 : 1;
            posList.push({ pts: ptsE, tag: `🦅 Águila +${ptsE}`, key: 'eagle' });
          } else if (diff === -1) {
            posList.push({ pts: 1, tag: '🐦 Birdie +1', key: 'birdie' });
          }
          // Sand Par (Gross <= Par)
          if (entry.sandy && pp.gross <= par) {
            posList.push({ pts: 1, tag: '🏖️ Sand Par +1', key: 'sandy' });
          }
          // Par Hole Out / Chip-in (Gross <= Par)
          if (entry.holeOut && pp.gross <= par) {
            posList.push({ pts: 1, tag: '⛳ Hole Out +1', key: 'holeOut' });
          }
        }

        // Acumulación de bonos vs solo el mayor bono en el hoyo
        if (s.stackBonuses) {
          posList.forEach((b) => {
            pp.pos += b.pts;
            pp.badges.push(b.tag);
            totals[p.id].counts[b.key] += 1;
          });
        } else if (posList.length > 0) {
          posList.sort((a, b) => b.pts - a.pts);
          const best = posList[0];
          pp.pos += best.pts;
          pp.badges.push(best.tag);
          totals[p.id].counts[best.key] += 1;
        }

        // Castigos en el green: Tripot (-1) y Cuatripot (-2)
        if (pp.putts !== null) {
          if (pp.putts >= 4) {
            pp.neg += 2;
            pp.badges.push('💀 Cuatripot -2');
            totals[p.id].counts.cuatripot += 1;
          } else if (pp.putts === 3) {
            pp.neg += 1;
            pp.badges.push('😬 Tripot -1');
            totals[p.id].counts.tripot += 1;
          }
        }

        pp.net = pp.pos - pp.neg;
        totals[p.id].pos += pp.pos;
        totals[p.id].neg += pp.neg;
        totals[p.id].net += pp.net;
      }

      holeResults[hNum] = {
        par,
        isPar3,
        oyesWorth,
        oyesWinnerId,
        oyesVoidedByStrict,
        holeWinnerId,
        perPlayer
      };
    }

    // 4) Liquidación financiera exacta (suma = $0 MXN garantizada!)
    const unitVal = Math.max(0, Number(s.unitValue) || 0);
    const balances = {};
    const transfers = [];
    let teamSummary = null;

    if (s.gameMode === 'teams') {
      let uA = 0, uB = 0;
      const membersA = [], membersB = [];
      players.forEach((p) => {
        if ((p.team || 'A') === 'B') {
          uB += totals[p.id].net;
          membersB.push(p);
        } else {
          uA += totals[p.id].net;
          membersA.push(p);
        }
      });
      const diffAB = uA - uB;
      const moneyAB = diffAB * unitVal;
      teamSummary = { uA, uB, diffAB, moneyAB, membersA, membersB };
      players.forEach((p) => {
        const isA = (p.team || 'A') === 'A';
        const cnt = isA ? Math.max(1, membersA.length) : Math.max(1, membersB.length);
        balances[p.id] = (isA ? moneyAB : -moneyAB) / cnt;
      });
    } else {
      const N = players.length;
      const sumAllU = players.reduce((acc, p) => acc + totals[p.id].net, 0);
      players.forEach((p) => {
        // Fórmula exacta: Saldo_i = (N * U_i - Suma_de_todas_las_U) * Valor_Unidad
        balances[p.id] = N >= 2 ? (N * totals[p.id].net - sumAllU) * unitVal : 0;
      });
      // Desglose par por par: (U_A - U_B) * Valor_Unidad
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const pA = players[i];
          const pB = players[j];
          const diff = totals[pA.id].net - totals[pB.id].net;
          if (diff !== 0 && unitVal > 0) {
            const payer = diff > 0 ? pB : pA;
            const receiver = diff > 0 ? pA : pB;
            transfers.push({
              from: payer.name,
              to: receiver.name,
              units: Math.abs(diff),
              amount: Math.abs(diff) * unitVal
            });
          }
        }
      }
    }

    return { holeNums, holeResults, totals, balances, transfers, teamSummary, oyesCarryPool };
  }

  // ==================== DOM REFS ====================
  const btnOpenRayitas = document.getElementById('btn-game-rayitas');
  const btnHome = document.getElementById('rayitas-btn-home');
  const btnAddPlayer = document.getElementById('rayitas-btn-add-player');
  const btnSettings = document.getElementById('rayitas-btn-settings');
  const btnRules = document.getElementById('rayitas-btn-rules');
  const btnSummary = document.getElementById('rayitas-btn-summary');
  const btnShare = document.getElementById('rayitas-btn-share');
  const topbarSub = document.getElementById('rayitas-topbar-sub');
  const standingsStrip = document.getElementById('rayitas-standings-strip');
  const holesListEl = document.getElementById('rayitas-holes-list');

  // Modals
  const holeModalTitle = document.getElementById('rayitas-hole-modal-title');
  const holeModalSub = document.getElementById('rayitas-hole-modal-sub');
  const holeCaptureBody = document.getElementById('rayitas-hole-capture-body');
  const holeLivePreview = document.getElementById('rayitas-hole-live-preview');
  const btnHolePrev = document.getElementById('rayitas-hole-prev');
  const btnHoleNext = document.getElementById('rayitas-hole-next');
  const btnHoleDone = document.getElementById('rayitas-hole-done');

  const playerForm = document.getElementById('rayitas-player-form');
  const playerModalTitle = document.getElementById('rayitas-player-modal-title');
  const playerNameInput = document.getElementById('rayitas-player-name');
  const playerHcpInput = document.getElementById('rayitas-player-hcp');
  const playerTeamWrap = document.getElementById('rayitas-player-team-wrap');
  const playerTeamSelect = document.getElementById('rayitas-player-team');
  const btnDeletePlayer = document.getElementById('rayitas-btn-delete-player');

  const settingsForm = document.getElementById('rayitas-settings-form');
  const setUnitInput = document.getElementById('rayitas-set-unit');
  const setCourseSelect = document.getElementById('rayitas-set-course');
  const setHolesSelect = document.getElementById('rayitas-set-holes');
  const setGameModeSelect = document.getElementById('rayitas-set-gamemode');
  const setWinModeSelect = document.getElementById('rayitas-set-winmode');
  const setOyesModeSelect = document.getElementById('rayitas-set-oyesmode');
  const setOyesCarryCheck = document.getElementById('rayitas-set-oyescarry');
  const setEagleBonusCheck = document.getElementById('rayitas-set-eagle');
  const setStackCheck = document.getElementById('rayitas-set-stack');
  const btnResetRound = document.getElementById('rayitas-btn-reset-round');

  const summaryBody = document.getElementById('rayitas-summary-body');
  const btnSummaryWa = document.getElementById('rayitas-btn-summary-wa');

  if (!btnOpenRayitas) return;

  // ==================== RENDER PRINCIPAL ====================
  function renderAll() {
    ensureInitialPlayer();
    const calc = computeRayitas();
    const s = rState.settings;
    const esc = window.GolfApp.escapeHtml;

    if (topbarSub) {
      const hTxt = s.holesMode === 'front9' ? '9h Ida' : s.holesMode === 'back9' ? '9h Vuelta' : '18h';
      const mTxt = s.gameMode === 'teams' ? 'Parejas' : `${rState.players.length}/${MAX_PLAYERS} jug.`;
      const wTxt = s.winHoleMode === 'net' ? 'Neto' : 'Gross';
      topbarSub.textContent = `$${s.unitValue}/u · ${hTxt} · ${wTxt} · ${mTxt}`;
    }

    if (btnAddPlayer) {
      btnAddPlayer.disabled = rState.players.length >= MAX_PLAYERS;
      btnAddPlayer.textContent = `+ Jugador (${rState.players.length}/${MAX_PLAYERS})`;
    }

    // 1) Tira de posiciones en vivo (clickable para editar jugador/hándicap/equipo)
    if (standingsStrip) {
      const sorted = [...rState.players].sort((a, b) => calc.totals[b.id].net - calc.totals[a.id].net);
      standingsStrip.innerHTML = sorted.map((p, idx) => {
        const t = calc.totals[p.id];
        const bal = calc.balances[p.id] || 0;
        const unitCls = t.net > 0 ? 'pos' : t.net < 0 ? 'neg' : '';
        const teamBadge = s.gameMode === 'teams'
          ? `<span class="rayitas-team-tag team-${(p.team || 'A').toLowerCase()}">Eq ${p.team || 'A'}</span>`
          : '';
        return `
          <button type="button" class="rayitas-player-pill" data-edit-player="${p.id}" title="Toca para editar jugador">
            <div class="rayitas-pill-top">
              <span class="rayitas-pill-rank">${idx + 1}°</span>
              <span class="rayitas-pill-name">${esc(p.name)}</span>
              ${teamBadge}
            </div>
            <div class="rayitas-pill-stats">
              <span class="rayitas-pill-units ${unitCls}">${formatUnits(t.net)} u</span>
              <span class="rayitas-pill-money ${bal > 0 ? 'pos' : bal < 0 ? 'neg' : ''}">${formatMoney(bal)}</span>
            </div>
            <div class="rayitas-pill-meta">HCP ${p.hcp || 0} · +${t.pos}/-${t.neg}</div>
          </button>
        `;
      }).join('');

      standingsStrip.querySelectorAll('[data-edit-player]').forEach((el) => {
        el.addEventListener('click', () => openPlayerModal(el.dataset.editPlayer));
      });
    }

    // 2) Tarjeta hoyo por hoyo (limpia, rápida y legible en celular)
    if (holesListEl) {
      holesListEl.innerHTML = calc.holeNums.map((hNum) => {
        const hr = calc.holeResults[hNum];
        const anyScore = Object.values(hr.perPlayer).some((pp) => pp.gross !== null);
        const oyesBadge = hr.isPar3
          ? `<span class="rayitas-par3-badge">🎯 PAR 3 · Oyes ${hr.oyesWorth > 1 ? `x${hr.oyesWorth}` : '+1'}</span>`
          : '';

        const playerChips = rState.players.map((p) => {
          const pp = hr.perPlayer[p.id];
          const scTxt = pp.gross !== null ? `${pp.gross}` : '—';
          const ptTxt = pp.putts !== null ? `(${pp.putts}p)` : '';
          const uTxt = anyScore && pp.net !== 0 ? formatUnits(pp.net) : (pp.gross !== null ? '0' : '');
          const uCls = pp.net > 0 ? 'pos' : pp.net < 0 ? 'neg' : '';
          return `
            <div class="rayitas-hole-pchip ${uCls}">
              <span class="rhp-name">${esc(p.name.split(' ')[0])}</span>
              <span class="rhp-score">${scTxt}<small>${ptTxt}</small></span>
              ${uTxt ? `<span class="rhp-u ${uCls}">${uTxt}u</span>` : ''}
            </div>
          `;
        }).join('');

        return `
          <div class="rayitas-hole-row ${anyScore ? 'played' : ''}" data-open-hole="${hNum}" role="button" tabindex="0">
            <div class="rayitas-hole-head">
              <div class="rayitas-hole-title">
                <strong>Hoyo ${hNum}</strong>
                <span>Par ${hr.par}</span>
                ${oyesBadge}
              </div>
              <span class="rayitas-hole-cta">${anyScore ? 'Editar ✎' : 'Capturar ＋'}</span>
            </div>
            <div class="rayitas-hole-pgrid">${playerChips}</div>
          </div>
        `;
      }).join('');

      holesListEl.querySelectorAll('[data-open-hole]').forEach((row) => {
        row.addEventListener('click', () => openHoleCapture(Number(row.dataset.openHole)));
      });
    }
  }

  // ==================== CAPTURA RÁPIDA DE HOYO ====================
  function ensureHoleEntry(holeNum, playerId) {
    if (!rState.holes[holeNum]) rState.holes[holeNum] = {};
    if (!rState.holes[holeNum][playerId]) {
      rState.holes[holeNum][playerId] = { gross: null, putts: null, oyes: false, sandy: false, holeOut: false };
    }
    return rState.holes[holeNum][playerId];
  }

  function openHoleCapture(holeNum) {
    activeHoleNum = holeNum;
    renderHoleCaptureModal();
    window.GolfApp.openModal('rayitas-hole-modal');
  }

  function renderHoleCaptureModal() {
    if (!activeHoleNum) return;
    const calc = computeRayitas();
    const hr = calc.holeResults[activeHoleNum];
    const par = hr.par;
    const esc = window.GolfApp.escapeHtml;

    if (holeModalTitle) holeModalTitle.textContent = `⚡ Hoyo ${activeHoleNum} · Par ${par}`;
    if (holeModalSub) {
      const si = getCourseMeta().sindex[activeHoleNum - 1];
      const oyesInfo = hr.isPar3
        ? ` · 🎯 Oyes vale +${hr.oyesWorth} (${rState.settings.oyesMode === 'strict' ? 'Modo estricto: Par o mejor' : 'Modo libre'})`
        : '';
      holeModalSub.textContent = `${getCourseMeta().name} · Ventaja ${si}${oyesInfo}`;
    }

    const nums = getActiveHoleNumbers();
    const posIdx = nums.indexOf(activeHoleNum);
    if (btnHolePrev) btnHolePrev.disabled = posIdx <= 0;
    if (btnHoleNext) btnHoleNext.disabled = posIdx >= nums.length - 1;

    if (holeCaptureBody) {
      holeCaptureBody.innerHTML = rState.players.map((p) => {
        const entry = (rState.holes[activeHoleNum] && rState.holes[activeHoleNum][p.id]) || {};
        const pp = hr.perPlayer[p.id];
        const grossVal = typeof entry.gross === 'number' ? entry.gross : null;
        const puttsVal = typeof entry.putts === 'number' ? entry.putts : null;
        const hcpGiven = strokesGivenOnHole(p.hcp, activeHoleNum);
        const hcpTag = (rState.settings.winHoleMode === 'net' && hcpGiven > 0) ? ` · -${hcpGiven} hcp` : '';
        const badgesHtml = pp.badges.length
          ? `<div class="rayitas-cap-badges">${pp.badges.map((b) => `<span class="rayitas-cap-badge">${b}</span>`).join('')}</div>`
          : '';

        const puttBtns = [0, 1, 2, 3, 4].map((pt) => {
          const lbl = pt === 3 ? '3 (Tripot)' : pt === 4 ? '4+ (Cuatri)' : `${pt}`;
          const active = puttsVal === pt ? 'active' : '';
          const warnCls = pt >= 3 ? 'warn' : '';
          return `<button type="button" class="rayitas-putt-btn ${active} ${warnCls}" data-act="putt" data-pid="${p.id}" data-val="${pt}">${lbl}</button>`;
        }).join('');

        return `
          <div class="rayitas-cap-card">
            <div class="rayitas-cap-head">
              <div>
                <strong>${esc(p.name)}</strong>
                <small>HCP ${p.hcp || 0}${hcpTag}</small>
              </div>
              <span class="rayitas-cap-net ${pp.net > 0 ? 'pos' : pp.net < 0 ? 'neg' : ''}">${formatUnits(pp.net)} u</span>
            </div>

            <div class="rayitas-cap-row">
              <span class="rayitas-cap-lbl">Golpes (Gross):</span>
              <div class="rayitas-stepper">
                <button type="button" class="rayitas-step-btn" data-act="gross-dec" data-pid="${p.id}">−</button>
                <span class="rayitas-step-val">${grossVal !== null ? grossVal : '—'}</span>
                <button type="button" class="rayitas-step-btn" data-act="gross-inc" data-pid="${p.id}">＋</button>
                ${grossVal === null ? `<button type="button" class="rayitas-par-quick" data-act="gross-par" data-pid="${p.id}">Par ${par}</button>` : ''}
              </div>
            </div>

            <div class="rayitas-cap-row">
              <span class="rayitas-cap-lbl">Putts en green:</span>
              <div class="rayitas-putts-group">${puttBtns}</div>
            </div>

            <div class="rayitas-checks-row">
              ${hr.isPar3 ? `
                <label class="rayitas-check-pill ${entry.oyes ? 'checked' : ''}">
                  <input type="checkbox" data-act="oyes" data-pid="${p.id}" ${entry.oyes ? 'checked' : ''} />
                  🎯 Oyes (+${hr.oyesWorth})
                </label>
              ` : ''}
              <label class="rayitas-check-pill ${entry.sandy ? 'checked' : ''}">
                <input type="checkbox" data-act="sandy" data-pid="${p.id}" ${entry.sandy ? 'checked' : ''} />
                🏖️ Sand Par (+1)
              </label>
              <label class="rayitas-check-pill ${entry.holeOut ? 'checked' : ''}">
                <input type="checkbox" data-act="holeOut" data-pid="${p.id}" ${entry.holeOut ? 'checked' : ''} />
                ⛳ Hole Out (+1)
              </label>
            </div>
            ${badgesHtml}
          </div>
        `;
      }).join('');

      // Wire stepper & putt buttons
      holeCaptureBody.querySelectorAll('[data-act]').forEach((el) => {
        const act = el.dataset.act;
        const pid = el.dataset.pid;
        if (el.tagName === 'INPUT') {
          el.addEventListener('change', () => {
            const entry = ensureHoleEntry(activeHoleNum, pid);
            if (act === 'oyes') {
              // Solo un ganador de Oyes por Par 3
              if (el.checked) {
                rState.players.forEach((op) => {
                  if (op.id !== pid && rState.holes[activeHoleNum] && rState.holes[activeHoleNum][op.id]) {
                    rState.holes[activeHoleNum][op.id].oyes = false;
                  }
                });
              }
              entry.oyes = el.checked;
            } else if (act === 'sandy') {
              entry.sandy = el.checked;
              if (el.checked && entry.gross === null) entry.gross = par;
            } else if (act === 'holeOut') {
              entry.holeOut = el.checked;
              if (el.checked && entry.gross === null) entry.gross = par;
            }
            saveState();
            renderHoleCaptureModal();
            renderAll();
          });
        } else {
          el.addEventListener('click', () => {
            const entry = ensureHoleEntry(activeHoleNum, pid);
            if (act === 'gross-par') {
              entry.gross = par;
              if (entry.putts === null) entry.putts = 2;
            } else if (act === 'gross-inc') {
              entry.gross = entry.gross === null ? par : Math.min(15, entry.gross + 1);
            } else if (act === 'gross-dec') {
              entry.gross = entry.gross === null ? par : Math.max(1, entry.gross - 1);
            } else if (act === 'putt') {
              const val = Number(el.dataset.val);
              entry.putts = entry.putts === val ? null : val;
              if (entry.gross === null) entry.gross = par;
            }
            saveState();
            renderHoleCaptureModal();
            renderAll();
          });
        }
      });
    }

    if (holeLivePreview) {
      if (hr.oyesVoidedByStrict) {
        holeLivePreview.textContent = '⚠️ Oyes anulado por Modo Estricto (requiere Par o mejor y máx. 2 putts).';
      } else if (hr.holeWinnerId) {
        const wP = rState.players.find((p) => p.id === hr.holeWinnerId);
        holeLivePreview.textContent = `🏆 Ganador del hoyo (+1 u): ${wP ? wP.name : ''}`;
      } else {
        holeLivePreview.textContent = 'Empate o captura pendiente — nadie suma unidad por ganar el hoyo.';
      }
    }
  }

  // ==================== GESTIÓN DE JUGADORES (HASTA 8) ====================
  function openPlayerModal(playerId = null) {
    editingPlayerId = playerId;
    const isTeamMode = rState.settings.gameMode === 'teams';
    if (playerTeamWrap) playerTeamWrap.classList.toggle('hidden', !isTeamMode);

    if (playerId) {
      const p = rState.players.find((x) => x.id === playerId);
      if (!p) return;
      if (playerModalTitle) playerModalTitle.textContent = 'Editar jugador';
      playerNameInput.value = p.name;
      playerHcpInput.value = p.hcp || 0;
      if (playerTeamSelect) playerTeamSelect.value = p.team || 'A';
      btnDeletePlayer.classList.toggle('hidden', rState.players.length <= 1);
    } else {
      if (rState.players.length >= MAX_PLAYERS) {
        window.GolfApp.showToast(`Máximo ${MAX_PLAYERS} jugadores en Rayitas`);
        return;
      }
      if (playerModalTitle) playerModalTitle.textContent = `Agregar jugador (${rState.players.length + 1}/${MAX_PLAYERS})`;
      playerNameInput.value = '';
      playerHcpInput.value = '0';
      if (playerTeamSelect) playerTeamSelect.value = rState.players.length % 2 === 0 ? 'A' : 'B';
      btnDeletePlayer.classList.add('hidden');
    }
    window.GolfApp.openModal('rayitas-player-modal');
    setTimeout(() => playerNameInput.focus(), 100);
  }

  if (playerForm) {
    playerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = playerNameInput.value.trim();
      if (!name) return;
      const hcp = Math.max(0, Math.min(54, Math.round(Number(playerHcpInput.value) || 0)));
      const team = playerTeamSelect ? playerTeamSelect.value : 'A';
      if (editingPlayerId) {
        const p = rState.players.find((x) => x.id === editingPlayerId);
        if (p) {
          p.name = name;
          p.hcp = hcp;
          p.team = team;
        }
      } else {
        rState.players.push({ id: uid(), name, hcp, team });
      }
      saveState();
      window.GolfApp.closeModal('rayitas-player-modal');
      renderAll();
    });
  }

  if (btnDeletePlayer) {
    btnDeletePlayer.addEventListener('click', () => {
      if (!editingPlayerId || rState.players.length <= 1) return;
      rState.players = rState.players.filter((p) => p.id !== editingPlayerId);
      saveState();
      window.GolfApp.closeModal('rayitas-player-modal');
      renderAll();
    });
  }

  // ==================== CONFIGURACIÓN Y CANDADOS ====================
  function openSettingsModal() {
    const s = rState.settings;
    setUnitInput.value = s.unitValue;
    setCourseSelect.value = s.course;
    setHolesSelect.value = s.holesMode;
    setGameModeSelect.value = s.gameMode;
    setWinModeSelect.value = s.winHoleMode;
    setOyesModeSelect.value = s.oyesMode;
    setOyesCarryCheck.checked = !!s.oyesCarry;
    setEagleBonusCheck.checked = !!s.eagleBonus;
    setStackCheck.checked = !!s.stackBonuses;
    window.GolfApp.openModal('rayitas-settings-modal');
  }

  document.querySelectorAll('[data-rayitas-unit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (setUnitInput) setUnitInput.value = btn.dataset.rayitasUnit;
    });
  });

  if (settingsForm) {
    settingsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      rState.settings = {
        unitValue: Math.max(0, Math.round(Number(setUnitInput.value) || 0)),
        course: setCourseSelect.value,
        holesMode: setHolesSelect.value,
        gameMode: setGameModeSelect.value,
        winHoleMode: setWinModeSelect.value,
        oyesMode: setOyesModeSelect.value,
        oyesCarry: setOyesCarryCheck.checked,
        eagleBonus: setEagleBonusCheck.checked,
        stackBonuses: setStackCheck.checked
      };
      saveState();
      window.GolfApp.closeModal('rayitas-settings-modal');
      renderAll();
      window.GolfApp.showToast('✅ Reglas de Rayitas actualizadas');
    });
  }

  if (btnResetRound) {
    btnResetRound.addEventListener('click', () => {
      if (!confirm('¿Reiniciar todos los scores y unidades de esta ronda de Rayitas?')) return;
      rState.holes = {};
      saveState();
      window.GolfApp.closeModal('rayitas-settings-modal');
      renderAll();
      window.GolfApp.showToast('🔄 Ronda de Rayitas reiniciada');
    });
  }

  // ==================== LIQUIDACIÓN FINAL Y WHATSAPP ====================
  function renderSummaryModal() {
    const calc = computeRayitas();
    const s = rState.settings;
    const esc = window.GolfApp.escapeHtml;
    const sorted = [...rState.players].sort((a, b) => calc.totals[b.id].net - calc.totals[a.id].net);

    let html = `
      <div class="rayitas-sum-meta">
        <span>⛳ ${esc(getCourseMeta().name)}</span>
        <span>💵 $${s.unitValue} MXN / unidad</span>
      </div>
    `;

    if (s.gameMode === 'teams' && calc.teamSummary) {
      const ts = calc.teamSummary;
      const winTxt = ts.diffAB === 0
        ? '🤝 Empate exacto ($0)'
        : ts.diffAB > 0
          ? `🏆 Gana Equipo A por ${ts.diffAB} u (${formatMoney(ts.moneyAB)})`
          : `🏆 Gana Equipo B por ${Math.abs(ts.diffAB)} u (${formatMoney(Math.abs(ts.moneyAB))})`;
      html += `
        <div class="winner-spotlight" style="margin-bottom:12px;">
          <span class="winner-spotlight-badge">PAREJAS · EQUIPO A vs EQUIPO B</span>
          <div class="winner-spotlight-name">${winTxt}</div>
          <div class="winner-spotlight-stats">Equipo A: ${formatUnits(ts.uA)} u · Equipo B: ${formatUnits(ts.uB)} u</div>
        </div>
      `;
    }

    html += '<div class="summary-list">';
    sorted.forEach((p, idx) => {
      const t = calc.totals[p.id];
      const bal = calc.balances[p.id] || 0;
      const c = t.counts;
      const details = [];
      if (c.winHole) details.push(`🏆${c.winHole}`);
      if (c.oyes) details.push(`🎯${c.oyes}`);
      if (c.birdie) details.push(`🐦${c.birdie}`);
      if (c.eagle) details.push(`🦅${c.eagle}`);
      if (c.sandy) details.push(`🏖️${c.sandy}`);
      if (c.holeOut) details.push(`⛳${c.holeOut}`);
      if (c.tripot) details.push(`😬-${c.tripot}`);
      if (c.cuatripot) details.push(`💀-${c.cuatripot}`);
      html += `
        <div class="summary-card">
          <div>
            <div class="summary-name">${idx + 1}° ${esc(p.name)} <small style="opacity:0.7;">(${formatUnits(t.net)} u)</small></div>
            <div class="summary-sub">+${t.pos} / -${t.neg} u · ${t.holesPlayed}h · ${details.join(' ') || 'Sin jugadas'}</div>
          </div>
          <div class="summary-balance ${bal > 0 ? 'pos' : bal < 0 ? 'neg' : ''}">${formatMoney(bal)}</div>
        </div>
      `;
    });
    html += '</div>';

    if (s.gameMode === 'individual' && calc.transfers.length > 0) {
      html += `<h4 class="rayitas-transfers-title">💸 Quién le paga a quién (cuadra en $0)</h4><div class="rayitas-transfers-list">`;
      calc.transfers.forEach((tr) => {
        html += `
          <div class="rayitas-transfer-row">
            <span><strong>${esc(tr.from)}</strong> → <strong>${esc(tr.to)}</strong> <small>(${tr.units} u)</small></span>
            <strong class="pos">$${tr.amount.toLocaleString('es-MX')}</strong>
          </div>
        `;
      });
      html += '</div>';
    }

    if (summaryBody) summaryBody.innerHTML = html;
  }

  function shareRayitasWhatsApp() {
    const calc = computeRayitas();
    const s = rState.settings;
    const sorted = [...rState.players].sort((a, b) => calc.totals[b.id].net - calc.totals[a.id].net);
    const lines = [
      `⚡ *RAYITAS — ${getCourseMeta().name}*`,
      `💵 Valor por unidad: $${s.unitValue} MXN`,
      ''
    ];
    sorted.forEach((p, idx) => {
      const t = calc.totals[p.id];
      const bal = calc.balances[p.id] || 0;
      lines.push(`${idx + 1}. *${p.name}*: ${formatUnits(t.net)} u (+${t.pos}/-${t.neg}) → *${formatMoney(bal)} MXN*`);
    });
    if (s.gameMode === 'individual' && calc.transfers.length > 0) {
      lines.push('', '💸 *Liquidación:*');
      calc.transfers.forEach((tr) => {
        lines.push(`• ${tr.from} paga $${tr.amount.toLocaleString('es-MX')} a ${tr.to} (${tr.units} u)`);
      });
    }
    lines.push('', '⛳ Golf Reyes del Molino', window.GolfApp.getShareUrl());
    const url = `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
    const w = window.open(url, '_blank', 'noopener');
    if (!w) window.location.href = url;
  }

  // ==================== EVENTOS DE NAVEGACIÓN ====================
  btnOpenRayitas.addEventListener('click', () => {
    const reg = window.GolfApp.validateUserRegistration();
    if (!reg.ok) return;
    ensureInitialPlayer();
    window.GolfApp.showScreen('rayitas');
    renderAll();
  });

  if (btnHome) btnHome.addEventListener('click', () => window.GolfApp.showScreen('cover'));
  if (btnAddPlayer) btnAddPlayer.addEventListener('click', () => openPlayerModal(null));
  if (btnSettings) btnSettings.addEventListener('click', openSettingsModal);
  if (btnRules) btnRules.addEventListener('click', () => window.GolfApp.openModal('rayitas-rules-modal'));
  if (btnSummary) {
    btnSummary.addEventListener('click', () => {
      renderSummaryModal();
      window.GolfApp.openModal('rayitas-summary-modal');
    });
  }
  if (btnShare) btnShare.addEventListener('click', shareRayitasWhatsApp);
  if (btnSummaryWa) btnSummaryWa.addEventListener('click', shareRayitasWhatsApp);

  if (btnHolePrev) {
    btnHolePrev.addEventListener('click', () => {
      const nums = getActiveHoleNumbers();
      const idx = nums.indexOf(activeHoleNum);
      if (idx > 0) {
        activeHoleNum = nums[idx - 1];
        renderHoleCaptureModal();
      }
    });
  }
  if (btnHoleNext) {
    btnHoleNext.addEventListener('click', () => {
      const nums = getActiveHoleNumbers();
      const idx = nums.indexOf(activeHoleNum);
      if (idx >= 0 && idx < nums.length - 1) {
        activeHoleNum = nums[idx + 1];
        renderHoleCaptureModal();
      }
    });
  }
  if (btnHoleDone) {
    btnHoleDone.addEventListener('click', () => window.GolfApp.closeModal('rayitas-hole-modal'));
  }
})();
