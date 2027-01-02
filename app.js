// Golf Reyes del Molino — Lógica principal de la App (PWA)

const STORAGE_KEY = 'golf_reyes_molino_state_v1';
const PROFILE_KEY = 'golf_reyes_molino_profile_v1';
const MAX_PLAYERS = 6;
const TOTAL_HOLES = 18;

const state = loadState();
const savedProfile = loadProfile();
if (savedProfile && savedProfile.fullName && savedProfile.email) {
  state.userName = savedProfile.fullName;
  state.userEmail = savedProfile.email;
}
let activeCell = { playerId: null, hole: null };
let editingPlayerId = null;
let deferredInstallPrompt = null;
let winnerAutoShownThisRound = false;
let editingProfileOnCover = false;

function loadProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveProfile(fullName, email) {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify({ fullName, email, registeredAt: Date.now() }));
  } catch {
    // ignore
  }
}

function createDefaultState() {
  return {
    entered: false,
    userName: '',
    userEmail: '',
    players: [],
    // scores[playerId][hole] = { chipId: count }
    scores: {}
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.players)) return createDefaultState();
    return parsed;
  } catch {
    return createDefaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

function uid() {
  return 'p_' + Math.random().toString(36).slice(2, 9);
}

// ==================== DOM REFS ====================
const coverScreen = document.getElementById('cover-screen');
const scorecardScreen = document.getElementById('scorecard-screen');
const coverForm = document.getElementById('cover-form');
const coverWelcomeBox = document.getElementById('cover-welcome-box');
const welcomeUserName = document.getElementById('welcome-user-name');
const btnEditProfile = document.getElementById('btn-edit-profile');
const coverRegisterFields = document.getElementById('cover-register-fields');
const playerNameInput = document.getElementById('player-name-input');
const playerEmailInput = document.getElementById('player-email-input');
const coverErrorMsg = document.getElementById('cover-error-msg');
const btnAddPlayer = document.getElementById('btn-add-player');
const btnHomeNav = document.getElementById('btn-home-nav');
const btnShare = document.getElementById('btn-share');
const btnSummary = document.getElementById('btn-summary');
const holesProgressLabel = document.getElementById('holes-progress-label');
const winnerBanner = document.getElementById('winner-banner');
const winnerBannerIcon = document.getElementById('winner-banner-icon');
const winnerBannerTitle = document.getElementById('winner-banner-title');
const winnerBannerName = document.getElementById('winner-banner-name');
const btnOpenWinner = document.getElementById('btn-open-winner');
const scoreThead = document.getElementById('score-thead');
const scoreTbody = document.getElementById('score-tbody');

const chipModal = document.getElementById('chip-modal');
const chipModalHole = document.getElementById('chip-modal-hole');
const chipModalPlayer = document.getElementById('chip-modal-player');
const selectedChipsBar = document.getElementById('selected-chips-bar');
const selectedChipsList = document.getElementById('selected-chips-list');
const negChipsGrid = document.getElementById('neg-chips-grid');
const posChipsGrid = document.getElementById('pos-chips-grid');
const btnCloseChipModal = document.getElementById('btn-close-chip-modal');
const btnClearHole = document.getElementById('btn-clear-hole');

const shareModal = document.getElementById('share-modal');
const shareUrlInput = document.getElementById('share-url-input');
const btnCopyUrl = document.getElementById('btn-copy-url');
const btnWaLink = document.getElementById('btn-wa-link');
const btnWaScore = document.getElementById('btn-wa-score');

const summaryModal = document.getElementById('summary-modal');
const summaryModalTitle = document.getElementById('summary-modal-title');
const winnerSpotlight = document.getElementById('winner-spotlight');
const summaryList = document.getElementById('summary-list');
const btnWaWinner = document.getElementById('btn-wa-winner');
const btnInstallApp = document.getElementById('btn-install-app');
const btnNewRound = document.getElementById('btn-new-round');
const btnBackCover = document.getElementById('btn-back-cover');

const playerModal = document.getElementById('player-modal');
const playerModalTitle = document.getElementById('player-modal-title');
const playerModalInput = document.getElementById('player-modal-input');
const playerForm = document.getElementById('player-form');
const btnDeletePlayer = document.getElementById('btn-delete-player');

const toastEl = document.getElementById('toast');
let toastTimer = null;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
}

// ==================== NAVEGACIÓN ====================
function showScreen(name) {
  coverScreen.classList.toggle('active', name === 'cover');
  scorecardScreen.classList.toggle('active', name === 'scorecard');
  const skinsEl = document.getElementById('skins-screen');
  if (skinsEl) skinsEl.classList.toggle('active', name === 'skins');
  const stealEl = document.getElementById('steal-screen');
  if (stealEl) stealEl.classList.toggle('active', name === 'steal');
  const rayitasEl = document.getElementById('rayitas-screen');
  if (rayitasEl) rayitasEl.classList.toggle('active', name === 'rayitas');
  const cafeEl = document.getElementById('cafe-screen');
  if (cafeEl) cafeEl.classList.toggle('active', name === 'cafe');
  if (name === 'cover') {
    editingProfileOnCover = false;
    updateCoverProfileUI();
  }
  if (name === 'scorecard') {
    renderScorecard();
  }
}

function isProfileComplete(name, email) {
  const cleanName = (name || '').trim().replace(/\s+/g, ' ');
  const cleanEmail = (email || '').trim();
  const parts = cleanName.split(' ').filter((w) => w.length >= 2);
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  return parts.length >= 2 && emailRegex.test(cleanEmail);
}

function updateCoverProfileUI() {
  const registered = isProfileComplete(state.userName, state.userEmail);
  if (registered && !editingProfileOnCover) {
    welcomeUserName.textContent = state.userName;
    coverWelcomeBox.classList.remove('hidden');
    coverRegisterFields.classList.add('hidden');
  } else {
    coverWelcomeBox.classList.add('hidden');
    coverRegisterFields.classList.remove('hidden');
    if (state.userName) playerNameInput.value = state.userName;
    if (state.userEmail && playerEmailInput) playerEmailInput.value = state.userEmail;
  }
}

if (btnEditProfile) {
  btnEditProfile.addEventListener('click', () => {
    editingProfileOnCover = true;
    updateCoverProfileUI();
    playerNameInput.focus();
  });
}

function validateUserRegistration() {
  // Si ya está registrado y no está editando su perfil, entra directo sin volver a pedir datos
  if (!editingProfileOnCover && isProfileComplete(state.userName, state.userEmail)) {
    hideCoverError();
    return { fullName: state.userName, email: state.userEmail };
  }

  const fullName = playerNameInput.value.trim().replace(/\s+/g, ' ');
  const email = playerEmailInput ? playerEmailInput.value.trim() : '';

  const nameParts = fullName.split(' ').filter((w) => w.length >= 2);
  if (nameParts.length < 2) {
    showCoverError('Escribe tu nombre y apellido (ej. Cesar Gómez) para poder entrar.');
    playerNameInput.focus();
    return null;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!email || !emailRegex.test(email)) {
    showCoverError('Ingresa un correo electrónico válido para poder continuar.');
    if (playerEmailInput) playerEmailInput.focus();
    return null;
  }

  hideCoverError();
  state.userName = fullName;
  state.userEmail = email;
  editingProfileOnCover = false;
  saveProfile(fullName, email);
  saveState();
  updateCoverProfileUI();
  return { fullName, email };
}

function showCoverError(msg) {
  if (coverErrorMsg) {
    coverErrorMsg.textContent = msg;
    coverErrorMsg.classList.remove('hidden');
  }
  showToast(msg);
}

function hideCoverError() {
  if (coverErrorMsg) {
    coverErrorMsg.textContent = '';
    coverErrorMsg.classList.add('hidden');
  }
}

playerNameInput.addEventListener('input', hideCoverError);
if (playerEmailInput) playerEmailInput.addEventListener('input', hideCoverError);

window.GolfApp = {
  showScreen,
  openModal,
  closeModal,
  showToast,
  escapeHtml,
  getShareUrl,
  validateUserRegistration,
  getUserName: () => playerNameInput.value.trim() || state.userName || 'Jugador 1',
  getUserEmail: () => (playerEmailInput ? playerEmailInput.value.trim() : '') || state.userEmail || '',
  setUserName: (name) => {
    state.userName = name;
    playerNameInput.value = name;
    saveState();
  }
};

coverForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const reg = validateUserRegistration();
  if (!reg) return;

  state.entered = true;

  if (state.players.length === 0) {
    const id = uid();
    state.players.push({ id, name: reg.fullName });
    state.scores[id] = {};
  } else {
    state.players[0].name = reg.fullName;
  }

  saveState();
  showScreen('scorecard');
});

// ==================== SCORECARD ====================
function getHoleChips(playerId, hole) {
  return (state.scores[playerId] && state.scores[playerId][hole]) || {};
}

function getPlayerTotals(playerId, startHole = 1, endHole = TOTAL_HOLES) {
  const playerHoles = state.scores[playerId] || {};
  let neg = 0;
  let pos = 0;
  const byChip = {};

  for (let h = startHole; h <= endHole; h++) {
    const holeData = playerHoles[h];
    if (!holeData) continue;
    for (const [chipId, count] of Object.entries(holeData)) {
      if (!count || count <= 0) continue;
      const chip = window.GOLF_CHIP_MAP[chipId];
      if (!chip) continue;
      byChip[chipId] = (byChip[chipId] || 0) + count;
      if (chip.type === 'negative') neg += count;
      else pos += count;
    }
  }
  return { neg, pos, balance: pos - neg, byChip };
}

function renderScorecard() {
  btnAddPlayer.disabled = state.players.length >= MAX_PLAYERS;
  btnAddPlayer.textContent =
    state.players.length >= MAX_PLAYERS ? '6/6' : `+ Jugador (${state.players.length}/${MAX_PLAYERS})`;

  // Encabezado horizontal clásico: JUGADOR | 1..9 | OUT | 10..18 | IN | TOTAL NEG.
  const headRow = document.createElement('tr');
  const thPlayer = document.createElement('th');
  thPlayer.className = 'col-player';
  thPlayer.textContent = 'HOYO #';
  headRow.appendChild(thPlayer);

  for (let h = 1; h <= 9; h++) {
    const th = document.createElement('th');
    th.textContent = h;
    headRow.appendChild(th);
  }

  const thOut = document.createElement('th');
  thOut.className = 'col-sub';
  thOut.textContent = 'OUT';
  headRow.appendChild(thOut);

  for (let h = 10; h <= 18; h++) {
    const th = document.createElement('th');
    th.textContent = h;
    headRow.appendChild(th);
  }

  const thIn = document.createElement('th');
  thIn.className = 'col-sub';
  thIn.textContent = 'IN';
  headRow.appendChild(thIn);

  const thTot = document.createElement('th');
  thTot.className = 'col-total-box';
  thTot.textContent = 'RESUMEN';
  headRow.appendChild(thTot);

  // Franja decorativa verde claro (estilo scorecard)
  const stripeRow = document.createElement('tr');
  stripeRow.className = 'par-stripe-row';
  const thScoreLabel = document.createElement('th');
  thScoreLabel.className = 'col-player';
  thScoreLabel.textContent = 'JUGADORES (1-6)';
  stripeRow.appendChild(thScoreLabel);

  for (let h = 1; h <= 9; h++) {
    const th = document.createElement('th');
    th.textContent = `H${h}`;
    stripeRow.appendChild(th);
  }
  const thOutSub = document.createElement('th');
  thOutSub.textContent = '1-9';
  stripeRow.appendChild(thOutSub);

  for (let h = 10; h <= 18; h++) {
    const th = document.createElement('th');
    th.textContent = `H${h}`;
    stripeRow.appendChild(th);
  }
  const thInSub = document.createElement('th');
  thInSub.textContent = '10-18';
  stripeRow.appendChild(thInSub);

  const thTotSub = document.createElement('th');
  thTotSub.textContent = 'NEG | POS';
  stripeRow.appendChild(thTotSub);

  scoreThead.innerHTML = '';
  scoreThead.appendChild(headRow);
  scoreThead.appendChild(stripeRow);

  // Filas: 1 fila por cada jugador (hasta 6 personas)
  scoreTbody.innerHTML = '';
  state.players.forEach((p, idx) => {
    const tr = document.createElement('tr');

    // Columna fija izquierda: número + nombre del jugador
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
    btn.addEventListener('click', () => openPlayerModal(p.id));
    tdName.appendChild(btn);
    tr.appendChild(tdName);

    // Hoyos 1 al 9
    for (let hole = 1; hole <= 9; hole++) {
      tr.appendChild(createHoleCell(p.id, hole));
    }

    // OUT (subtotal 1-9)
    const outTotals = getPlayerTotals(p.id, 1, 9);
    const tdOut = document.createElement('td');
    tdOut.className = 'col-sub';
    tdOut.innerHTML = `
      <div class="sub-box">
        <span class="sub-neg">-${outTotals.neg}</span>
        <span class="sub-pos">+${outTotals.pos}</span>
      </div>
    `;
    tr.appendChild(tdOut);

    // Hoyos 10 al 18
    for (let hole = 10; hole <= 18; hole++) {
      tr.appendChild(createHoleCell(p.id, hole));
    }

    // IN (subtotal 10-18)
    const inTotals = getPlayerTotals(p.id, 10, 18);
    const tdIn = document.createElement('td');
    tdIn.className = 'col-sub';
    tdIn.innerHTML = `
      <div class="sub-box">
        <span class="sub-neg">-${inTotals.neg}</span>
        <span class="sub-pos">+${inTotals.pos}</span>
      </div>
    `;
    tr.appendChild(tdIn);

    // Recuadro compacto final: Negativas (izquierda) y Positivas (derecha)
    const allTotals = getPlayerTotals(p.id, 1, 18);
    const tdTotal = document.createElement('td');
    tdTotal.className = 'col-total-box';
    tdTotal.innerHTML = `
      <div class="dual-summary-box" title="Resumen de fichas de ${escapeHtml(p.name)}">
        <div class="dual-half neg">
          <span class="dual-label">Neg</span>
          <span class="dual-num">${allTotals.neg}</span>
        </div>
        <div class="dual-half pos">
          <span class="dual-label">Pos</span>
          <span class="dual-num">${allTotals.pos}</span>
        </div>
      </div>
    `;
    tr.appendChild(tdTotal);

    scoreTbody.appendChild(tr);
  });

  updateRoundCompletionUI();
}

function getFilledHolesCount() {
  let filled = 0;
  for (let h = 1; h <= TOTAL_HOLES; h++) {
    const holeHasChip = state.players.some((p) => {
      const hc = getHoleChips(p.id, h);
      return Object.values(hc).some((c) => c > 0);
    });
    if (holeHasChip) filled++;
  }
  return filled;
}

function computeWinnerInfo() {
  if (state.players.length === 0) return null;
  const ranked = state.players
    .map((p) => ({ ...p, totals: getPlayerTotals(p.id, 1, 18) }))
    .sort((a, b) => {
      if (b.totals.balance !== a.totals.balance) return b.totals.balance - a.totals.balance;
      if (a.totals.neg !== b.totals.neg) return a.totals.neg - b.totals.neg;
      return b.totals.pos - a.totals.pos;
    });

  const best = ranked[0];
  const leaders = ranked.filter(
    (p) => p.totals.balance === best.totals.balance && p.totals.neg === best.totals.neg
  );
  const isPositiveWinner = best.totals.balance > 0;
  const names = leaders.map((p) => p.name).join(' y ');
  const isTie = leaders.length > 1;

  let badge = isPositiveWinner ? '🏆 GANADOR DEL JUEGO' : '😅 MENOS PERDEDOR DEL JUEGO';
  if (isTie) {
    badge = isPositiveWinner ? '🏆 EMPATE EN 1ER LUGAR' : '😅 EMPATE — MENOS PERDEDORES';
  }

  return {
    ranked,
    leaders,
    names,
    isPositiveWinner,
    isTie,
    badge,
    icon: isPositiveWinner ? '🏆' : '😅',
    bestTotals: best.totals
  };
}

function updateRoundCompletionUI() {
  const filled = getFilledHolesCount();
  holesProgressLabel.textContent = `🌲 CHIPS · ${filled}/${TOTAL_HOLES} HOYOS`;

  const all18Filled = filled >= TOTAL_HOLES;
  if (all18Filled && state.players.length > 0) {
    const info = computeWinnerInfo();
    if (info) {
      winnerBannerIcon.textContent = info.icon;
      winnerBannerTitle.textContent = info.badge.replace(/^[^\w]+/, '');
      const sign = info.bestTotals.balance > 0 ? '+' : '';
      winnerBannerName.textContent = `${info.names} (Pos: +${info.bestTotals.pos} · Neg: -${info.bestTotals.neg} · Bal: ${sign}${info.bestTotals.balance})`;
      winnerBanner.classList.remove('hidden');

      if (!winnerAutoShownThisRound) {
        winnerAutoShownThisRound = true;
        renderSummary(true);
        openModal('summary-modal');
      }
    }
  } else {
    winnerBanner.classList.add('hidden');
    if (filled < TOTAL_HOLES) {
      winnerAutoShownThisRound = false;
    }
  }
}

function createHoleCell(playerId, hole) {
  const td = document.createElement('td');
  td.className = 'score-cell';
  const inner = document.createElement('div');
  inner.className = 'cell-inner';

  const holeChips = getHoleChips(playerId, hole);
  const entries = Object.entries(holeChips).filter(([, c]) => c > 0);

  if (entries.length === 0) {
    inner.innerHTML = `<span class="cell-empty">+</span>`;
  } else {
    entries.forEach(([chipId, count]) => {
      const chip = window.GOLF_CHIP_MAP[chipId];
      if (!chip) return;
      const badge = document.createElement('span');
      badge.className = `mini-chip ${chip.type === 'negative' ? 'neg' : 'pos'}`;
      if (chip.color) {
        badge.style.borderColor = chip.color;
      }
      badge.innerHTML = `<span style="width:6px;height:6px;border-radius:50%;background:${chip.color || '#64748b'};flex-shrink:0;"></span>${escapeHtml(chip.short)}${count > 1 ? `<span class="mini-chip-qty" style="background:${chip.color || '#13211b'}">×${count}</span>` : ''}`;
      inner.appendChild(badge);
    });
  }

  td.appendChild(inner);
  td.addEventListener('click', () => openChipModal(playerId, hole));
  return td;
}

// ==================== MODAL DE FICHAS PLATEADAS ====================
function openChipModal(playerId, hole) {
  activeCell = { playerId, hole };
  const player = state.players.find((p) => p.id === playerId);
  if (!player) return;

  chipModalHole.textContent = `HOYO ${hole}`;
  chipModalPlayer.textContent = player.name;
  renderChipModalContent();
  openModal('chip-modal');
}

function addChip(chipId, delta) {
  const { playerId, hole } = activeCell;
  if (!playerId || !hole) return;
  if (!state.scores[playerId]) state.scores[playerId] = {};
  if (!state.scores[playerId][hole]) state.scores[playerId][hole] = {};

  const current = state.scores[playerId][hole][chipId] || 0;
  const next = Math.max(0, current + delta);
  if (next === 0) {
    delete state.scores[playerId][hole][chipId];
  } else {
    state.scores[playerId][hole][chipId] = next;
  }

  saveState();
  renderChipModalContent();
  renderScorecard();
}

function renderChipModalContent() {
  const { playerId, hole } = activeCell;
  const holeChips = getHoleChips(playerId, hole);

  // Barra superior de fichas seleccionadas en este hoyo
  const entries = Object.entries(holeChips).filter(([, c]) => c > 0);
  if (entries.length === 0) {
    selectedChipsBar.classList.add('hidden');
  } else {
    selectedChipsBar.classList.remove('hidden');
    selectedChipsList.innerHTML = '';
    entries.forEach(([chipId, count]) => {
      const chip = window.GOLF_CHIP_MAP[chipId];
      if (!chip) return;
      const pill = document.createElement('span');
      pill.className = `selected-pill ${chip.type === 'negative' ? 'neg' : 'pos'}`;
      pill.innerHTML = `<span>${escapeHtml(chip.name)}${count > 1 ? ` ×${count}` : ''}</span>`;
      const minus = document.createElement('button');
      minus.type = 'button';
      minus.textContent = '−';
      minus.title = 'Quitar una ficha';
      minus.addEventListener('click', () => addChip(chipId, -1));
      pill.appendChild(minus);
      selectedChipsList.appendChild(pill);
    });
  }

  // Lado izquierdo (Negativas) y lado derecho (Positivas)
  renderChipColumn(negChipsGrid, window.GOLF_CHIPS.negative, 'neg', holeChips);
  renderChipColumn(posChipsGrid, window.GOLF_CHIPS.positive, 'pos', holeChips);
}

function renderChipColumn(container, list, kind, holeChips) {
  container.innerHTML = '';
  list.forEach((chip) => {
    const count = holeChips[chip.id] || 0;
    const el = document.createElement('div');
    el.className = `silver-chip ${kind}${count > 0 ? ' has-count' : ''}`;
    if (chip.color) {
      el.style.setProperty('--chip-color', chip.color);
    }
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');

    el.innerHTML = `
      <div class="silver-chip-name">${escapeHtml(chip.name)}</div>
      <div class="silver-chip-art">${chip.svg}</div>
      ${count > 0 ? `<span class="chip-count-badge">×${count}</span>` : ''}
    `;

    if (count > 0) {
      const minusBtn = document.createElement('button');
      minusBtn.type = 'button';
      minusBtn.className = 'chip-minus-btn';
      minusBtn.textContent = '−';
      minusBtn.title = 'Restar 1';
      minusBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        addChip(chip.id, -1);
      });
      el.appendChild(minusBtn);
    }

    el.addEventListener('click', () => addChip(chip.id, 1));
    container.appendChild(el);
  });
}

btnCloseChipModal.addEventListener('click', () => closeModal('chip-modal'));
btnClearHole.addEventListener('click', () => {
  const { playerId, hole } = activeCell;
  if (!playerId || !hole) return;
  if (state.scores[playerId]) {
    delete state.scores[playerId][hole];
  }
  saveState();
  renderChipModalContent();
  renderScorecard();
});

// ==================== JUGADORES (HASTA 6) ====================
btnAddPlayer.addEventListener('click', () => {
  if (state.players.length >= MAX_PLAYERS) return;
  openPlayerModal(null);
});

function openPlayerModal(playerId) {
  editingPlayerId = playerId;
  if (playerId) {
    const player = state.players.find((p) => p.id === playerId);
    playerModalTitle.textContent = 'Editar jugador';
    playerModalInput.value = player ? player.name : '';
    btnDeletePlayer.classList.toggle('hidden', state.players.length <= 1);
  } else {
    playerModalTitle.textContent = `Nuevo jugador (${state.players.length + 1}/${MAX_PLAYERS})`;
    playerModalInput.value = '';
    btnDeletePlayer.classList.add('hidden');
  }
  openModal('player-modal');
  setTimeout(() => playerModalInput.focus(), 80);
}

playerForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = playerModalInput.value.trim();
  if (!name) return;

  if (editingPlayerId) {
    const p = state.players.find((x) => x.id === editingPlayerId);
    if (p) p.name = name;
  } else if (state.players.length < MAX_PLAYERS) {
    const id = uid();
    state.players.push({ id, name });
    state.scores[id] = {};
  }

  saveState();
  closeModal('player-modal');
  renderScorecard();
});

btnDeletePlayer.addEventListener('click', () => {
  if (!editingPlayerId || state.players.length <= 1) return;
  state.players = state.players.filter((p) => p.id !== editingPlayerId);
  delete state.scores[editingPlayerId];
  saveState();
  closeModal('player-modal');
  renderScorecard();
  showToast('Jugador eliminado');
});

// ==================== COMPARTIR LINK / WHATSAPP ====================
const PUBLIC_APP_URL = 'https://chispippen.github.io/golf-reyes-del-molino/';

function getShareUrl() {
  if (window.location.protocol === 'https:' || window.location.protocol === 'http:') {
    return window.location.href.split('#')[0];
  }
  return PUBLIC_APP_URL;
}

async function copyAppLink() {
  const url = getShareUrl();
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(url);
    } else {
      const tmp = document.createElement('textarea');
      tmp.value = url;
      tmp.style.position = 'fixed';
      tmp.style.opacity = '0';
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      document.body.removeChild(tmp);
    }
    showToast('¡Link copiado! Listo para pegar en WhatsApp');
  } catch {
    showToast('Copia el link desde el recuadro');
  }
}

function shareLinkWhatsApp() {
  const text = `🏌️‍♂️ *Golf Reyes del Molino*\nEntra aquí a la tarjeta de 18 hoyos y fichas:\n${getShareUrl()}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
}

function shareScoreWhatsApp() {
  const info = computeWinnerInfo();
  const filled = getFilledHolesCount();
  const lines = ['🏌️‍♂️ *Golf Reyes del Molino — Chips special game*', ''];
  if (info && filled > 0) {
    lines.push(`${info.badge}: *${info.names}*`, '');
  }
  state.players.forEach((p) => {
    const t = getPlayerTotals(p.id);
    const sign = t.balance > 0 ? '+' : '';
    lines.push(`• *${p.name}*: +${t.pos} positivas | -${t.neg} negativas (Balance: ${sign}${t.balance})`);
  });
  lines.push('', `🔗 App: ${getShareUrl()}`);
  window.open(`https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
}

document.getElementById('cover-copy-link').addEventListener('click', copyAppLink);
document.getElementById('cover-whatsapp').addEventListener('click', shareLinkWhatsApp);

btnHomeNav.addEventListener('click', () => {
  playerNameInput.value = state.userName || (state.players[0] ? state.players[0].name : '');
  showScreen('cover');
});

btnOpenWinner.addEventListener('click', () => {
  renderSummary(true);
  openModal('summary-modal');
});

btnShare.addEventListener('click', () => {
  shareUrlInput.value = getShareUrl();
  openModal('share-modal');
});
btnCopyUrl.addEventListener('click', copyAppLink);
btnWaLink.addEventListener('click', shareLinkWhatsApp);
btnWaScore.addEventListener('click', shareScoreWhatsApp);
btnWaWinner.addEventListener('click', shareScoreWhatsApp);

// ==================== RESUMEN Y NUEVA RONDA ====================
btnSummary.addEventListener('click', () => {
  renderSummary(false);
  openModal('summary-modal');
});

function renderSummary(forceWinnerCard = false) {
  const info = computeWinnerInfo();
  const filled = getFilledHolesCount();
  const showSpotlight = info && (forceWinnerCard || filled >= TOTAL_HOLES || filled > 0);

  summaryModalTitle.textContent =
    filled >= TOTAL_HOLES ? '🏁 Ronda de 18 Hoyos Completa' : 'Resumen · Chips special game';

  if (showSpotlight) {
    const t = info.bestTotals;
    const sign = t.balance > 0 ? '+' : '';
    winnerSpotlight.classList.remove('hidden');
    winnerSpotlight.innerHTML = `
      <span class="winner-spotlight-badge">${escapeHtml(info.badge)}</span>
      <div class="winner-spotlight-name">${escapeHtml(info.names)}</div>
      <div class="winner-spotlight-stats">Positivas: +${t.pos} · Negativas: -${t.neg} · Balance: ${sign}${t.balance}</div>
    `;
  } else {
    winnerSpotlight.classList.add('hidden');
  }

  summaryList.innerHTML = '';
  if (!info) return;

  info.ranked.forEach((p, idx) => {
    const { neg, pos, balance } = p.totals;
    const sign = balance > 0 ? '+' : '';
    const balClass = balance > 0 ? 'pos' : balance < 0 ? 'neg' : '';
    const card = document.createElement('div');
    card.className = 'summary-card';
    card.innerHTML = `
      <div>
        <div class="summary-name">${idx + 1}. ${escapeHtml(p.name)}</div>
        <div class="summary-sub">Negativas: -${neg} · Positivas: +${pos}</div>
      </div>
      <div class="summary-balance ${balClass}">${sign}${balance}</div>
    `;
    summaryList.appendChild(card);
  });
}

btnNewRound.addEventListener('click', () => {
  if (!confirm('¿Borrar todas las fichas de los 18 hoyos para iniciar una nueva ronda?')) return;
  state.players.forEach((p) => {
    state.scores[p.id] = {};
  });
  winnerAutoShownThisRound = false;
  saveState();
  closeModal('summary-modal');
  renderScorecard();
  showToast('Nueva ronda lista');
});

btnBackCover.addEventListener('click', () => {
  closeModal('summary-modal');
  playerNameInput.value = state.userName || (state.players[0] ? state.players[0].name : '');
  showScreen('cover');
});

// ==================== MODALES UTIL ====================
function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('open');
  el.setAttribute('aria-hidden', 'false');
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('open');
  el.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('[data-close]').forEach((btn) => {
  btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close')));
});

document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal(backdrop.id);
  });
});

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ==================== PWA INSTALL & SERVICE WORKER ====================
const btnCoverInstall = document.getElementById('btn-cover-install');
const installGuideContent = document.getElementById('install-guide-content');

function isStandaloneMode() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true
  );
}

function updateInstallButtonVisibility() {
  if (btnCoverInstall && isStandaloneMode()) {
    btnCoverInstall.classList.add('hidden');
  }
}

async function handleInstallClick() {
  if (isStandaloneMode()) {
    showToast('La app ya está instalada en tu celular');
    return;
  }

  // Android / Chrome / Edge: instalación directa en 1 click
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    if (choice && choice.outcome === 'accepted') {
      showToast('¡Instalando Golf Reyes del Molino!');
      if (btnCoverInstall) btnCoverInstall.classList.add('hidden');
      btnInstallApp.classList.add('hidden');
    }
    return;
  }

  // iPhone (Safari) o Android sin prompt directo / navegador interno de WhatsApp: guía clara y segura
  const ua = navigator.userAgent || '';
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isChromeIOS = isIOS && /CriOS/i.test(ua);

  let steps = [];
  if (isIOS) {
    steps.push(
      '<strong>Importante si entraste desde WhatsApp:</strong> primero toca el ícono de <strong>Safari (🧭)</strong> abajo a la derecha (o copia el link y ábrelo directo en <strong>Safari</strong>). Desde WhatsApp o Chrome en iPhone no deja instalar.'
    );
    steps.push(
      isChromeIOS
        ? 'Abre este link en <strong>Safari</strong>, toca <strong>Compartir (⬆️)</strong> abajo y desliza hacia abajo en el menú.'
        : 'Ya en <strong>Safari</strong>, toca el botón <strong>Compartir (⬆️)</strong> abajo y <strong>desliza hacia abajo</strong> en el menú que aparece.'
    );
    steps.push('Toca <strong>«Agregar a inicio»</strong> (o «Agregar a pantalla de inicio») y luego <strong>«Agregar»</strong> arriba a la derecha.');
  } else {
    steps.push(
      '<strong>Si entraste desde WhatsApp:</strong> toca los <strong>3 puntitos (⋮)</strong> arriba a la derecha y elige <strong>«Abrir en Chrome»</strong>.'
    );
    steps.push('Ya en <strong>Google Chrome</strong>, toca el menú <strong>⋮</strong> arriba a la derecha.');
    steps.push('Toca <strong>«Agregar a pantalla principal»</strong> o <strong>«Instalar aplicación»</strong> y confirma <strong>«Instalar»</strong>.');
  }

  if (installGuideContent) {
    installGuideContent.innerHTML =
      steps
        .map(
          (text, idx) => `
          <div class="install-step-item">
            <span class="install-step-num">${idx + 1}</span>
            <span>${text}</span>
          </div>
        `
        )
        .join('') +
      `
      <button type="button" id="btn-install-copy-link" class="btn btn-secondary" style="margin-top:10px;width:100%;">
        📋 Copiar link para abrir en ${isIOS ? 'Safari' : 'Chrome'}
      </button>
    `;
    const btnCopyInModal = document.getElementById('btn-install-copy-link');
    if (btnCopyInModal) {
      btnCopyInModal.addEventListener('click', () => {
        copyShareLink();
      });
    }
    openModal('install-guide-modal');
  }
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  btnInstallApp.classList.remove('hidden');
  if (btnCoverInstall && !isStandaloneMode()) {
    btnCoverInstall.classList.remove('hidden');
  }
});

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  if (btnCoverInstall) btnCoverInstall.classList.add('hidden');
  btnInstallApp.classList.add('hidden');
  showToast('¡App instalada en tu celular!');
});

if (btnCoverInstall) {
  btnCoverInstall.addEventListener('click', handleInstallClick);
}
btnInstallApp.addEventListener('click', handleInstallClick);
updateInstallButtonVisibility();

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

// ==================== INICIO ====================
// Siempre muestra primero la presentación / menú de juegos al abrir la app
// Si ya se registró una vez, lo reconoce automáticamente sin volver a pedir nombre ni correo
if (state.userName) playerNameInput.value = state.userName;
if (state.userEmail && playerEmailInput) playerEmailInput.value = state.userEmail;
updateCoverProfileUI();
if (!window.location.search.includes('reto=')) {
  showScreen('cover');
}
