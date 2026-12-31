// Catálogo de fichas plateadas a color (estilo poker de golf) para Golf Reyes del Molino
// Izquierda: Negativas | Derecha: Positivas

window.GOLF_CHIPS = {
  negative: [
    {
      id: 'ob',
      name: 'OB',
      short: 'OB',
      color: '#dc2626',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
        <line x1="12" y1="52" x2="52" y2="52"/>
        <rect x="27" y="14" width="10" height="38" rx="2" fill="#ffffff" stroke="currentColor"/>
        <line x1="27" y1="22" x2="37" y2="22" stroke="#dc2626" stroke-width="4"/>
        <path d="M14 18L22 26M22 18L14 26" stroke="#dc2626" stroke-width="3.4"/>
        <path d="M42 18L50 26M50 18L42 26" stroke="#dc2626" stroke-width="3.4"/>
      </svg>`
    },
    {
      id: 'ob2',
      name: 'OB2',
      short: 'OB2',
      color: '#b91c1c',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
        <line x1="10" y1="52" x2="54" y2="52"/>
        <rect x="17" y="18" width="9" height="34" rx="2" fill="#ffffff"/>
        <rect x="38" y="18" width="9" height="34" rx="2" fill="#ffffff"/>
        <line x1="17" y1="25" x2="26" y2="25" stroke="#dc2626" stroke-width="3.5"/>
        <line x1="38" y1="25" x2="47" y2="25" stroke="#dc2626" stroke-width="3.5"/>
        <line x1="26" y1="32" x2="38" y2="32" stroke-dasharray="3 3"/>
        <text x="32" y="14" text-anchor="middle" font-size="12" font-weight="900" fill="#dc2626" stroke="none">×2</text>
      </svg>`
    },
    {
      id: 'ob3',
      name: 'OB3',
      short: 'OB3',
      color: '#991b1b',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
        <line x1="8" y1="52" x2="56" y2="52"/>
        <rect x="12" y="20" width="8" height="32" rx="1.5" fill="#ffffff"/>
        <rect x="28" y="20" width="8" height="32" rx="1.5" fill="#ffffff"/>
        <rect x="44" y="20" width="8" height="32" rx="1.5" fill="#ffffff"/>
        <line x1="12" y1="26" x2="20" y2="26" stroke="#dc2626" stroke-width="3"/>
        <line x1="28" y1="26" x2="36" y2="26" stroke="#dc2626" stroke-width="3"/>
        <line x1="44" y1="26" x2="52" y2="26" stroke="#dc2626" stroke-width="3"/>
        <text x="32" y="14" text-anchor="middle" font-size="12" font-weight="900" fill="#dc2626" stroke="none">×3</text>
      </svg>`
    },
    {
      id: 'trampa',
      name: 'Trampa',
      short: 'Trampa',
      color: '#d97706',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M10 42C14 32 24 30 34 32C44 34 52 34 54 42C56 49 46 53 32 53C18 53 7 49 10 42Z" fill="#fcd34d" stroke="#b45309"/>
        <circle cx="29" cy="41" r="5" fill="#ffffff" stroke="#78350f"/>
        <circle cx="19" cy="45" r="1.4" fill="#b45309" stroke="none"/>
        <circle cx="42" cy="44" r="1.4" fill="#b45309" stroke="none"/>
        <circle cx="36" cy="48" r="1.4" fill="#b45309" stroke="none"/>
        <path d="M38 14L45 31M41 29L49 27M43 33L51 31" stroke="#92400e"/>
      </svg>`
    },
    {
      id: 'trampas2',
      name: '2 Trampas',
      short: '2 Tr.',
      color: '#b45309',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
        <ellipse cx="22" cy="45" rx="13" ry="7" fill="#fcd34d" stroke="#b45309"/>
        <ellipse cx="44" cy="34" rx="12" ry="6.5" fill="#fde68a" stroke="#b45309"/>
        <circle cx="22" cy="43" r="3.5" fill="#ffffff" stroke="#78350f"/>
        <circle cx="44" cy="32" r="3.5" fill="#ffffff" stroke="#78350f"/>
        <text x="18" y="21" text-anchor="middle" font-size="13" font-weight="900" fill="#b45309" stroke="none">×2</text>
      </svg>`
    },
    {
      id: 'trampas3',
      name: '3 Trampas',
      short: '3 Tr.',
      color: '#92400e',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <ellipse cx="19" cy="47" rx="11" ry="5.5" fill="#fcd34d" stroke="#92400e"/>
        <ellipse cx="45" cy="47" rx="11" ry="5.5" fill="#fcd34d" stroke="#92400e"/>
        <ellipse cx="32" cy="32" rx="12" ry="6" fill="#fde68a" stroke="#92400e"/>
        <circle cx="32" cy="31" r="3.2" fill="#ffffff" stroke="#78350f"/>
        <text x="32" y="16" text-anchor="middle" font-size="13" font-weight="900" fill="#92400e" stroke="none">×3</text>
      </svg>`
    },
    {
      id: 'agua',
      name: 'Agua',
      short: 'Agua',
      color: '#0284c7',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M32 12C32 12 20 26 20 35C20 41.6 25.4 47 32 47C38.6 47 44 41.6 44 35C44 26 32 12 32 12Z" fill="#38bdf8" stroke="#0369a1"/>
        <path d="M10 50C15 47 20 47 25 50C30 53 34 53 39 50C44 47 49 47 54 50" stroke="#0284c7" stroke-width="3.2"/>
      </svg>`
    },
    {
      id: 'aguas2',
      name: '2 Aguas',
      short: '2 Ag.',
      color: '#0369a1',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 16C22 16 14 27 14 33C14 37.4 17.6 41 22 41C26.4 41 30 37.4 30 33C30 27 22 16 22 16Z" fill="#38bdf8" stroke="#0369a1"/>
        <path d="M42 16C42 16 34 27 34 33C34 37.4 37.6 41 42 41C46.4 41 50 37.4 50 33C50 27 42 16 42 16Z" fill="#0ea5e9" stroke="#0369a1"/>
        <path d="M10 50C16 47 22 47 28 50C34 53 40 53 46 50C50 48 53 48 55 50" stroke="#0369a1" stroke-width="3"/>
      </svg>`
    },
    {
      id: 'aguas3',
      name: '3 Aguas',
      short: '3 Ag.',
      color: '#075985',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M16 22C16 22 10 30 10 35C10 38.3 12.7 41 16 41C19.3 41 22 38.3 22 35C22 30 16 22 16 22Z" fill="#38bdf8" stroke="#075985"/>
        <path d="M32 14C32 14 26 22 26 27C26 30.3 28.7 33 32 33C35.3 33 38 30.3 38 27C38 22 32 14 32 14Z" fill="#0ea5e9" stroke="#075985"/>
        <path d="M48 22C48 22 42 30 42 35C42 38.3 44.7 41 48 41C51.3 41 54 38.3 54 35C54 30 48 22 48 22Z" fill="#38bdf8" stroke="#075985"/>
        <path d="M10 50C16 47 22 47 28 50C34 53 40 53 46 50C50 48 53 48 55 50" stroke="#075985" stroke-width="3"/>
      </svg>`
    },
    {
      id: 'putt3',
      name: '3 Putt',
      short: '3P',
      color: '#7c3aed',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M42 12V44H50" stroke="#4c1d95" stroke-width="3.2"/>
        <ellipse cx="32" cy="48" rx="22" ry="6" fill="#86efac" stroke="#15803d"/>
        <circle cx="16" cy="46" r="3.2" fill="#ffffff" stroke="#7c3aed"/>
        <circle cx="25" cy="46" r="3.2" fill="#ffffff" stroke="#7c3aed"/>
        <circle cx="34" cy="46" r="3.2" fill="#ffffff" stroke="#7c3aed"/>
        <text x="22" y="29" text-anchor="middle" font-size="18" font-weight="900" fill="#7c3aed" stroke="none">3</text>
      </svg>`
    },
    {
      id: 'putt4',
      name: '4 Putt',
      short: '4P',
      color: '#6d28d9',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M44 12V44H52" stroke="#4c1d95" stroke-width="3.2"/>
        <ellipse cx="32" cy="48" rx="22" ry="6" fill="#86efac" stroke="#15803d"/>
        <circle cx="14" cy="46" r="2.8" fill="#ffffff" stroke="#6d28d9"/>
        <circle cx="22" cy="46" r="2.8" fill="#ffffff" stroke="#6d28d9"/>
        <circle cx="30" cy="46" r="2.8" fill="#ffffff" stroke="#6d28d9"/>
        <circle cx="38" cy="46" r="2.8" fill="#ffffff" stroke="#6d28d9"/>
        <text x="22" y="29" text-anchor="middle" font-size="18" font-weight="900" fill="#6d28d9" stroke="none">4</text>
      </svg>`
    },
    {
      id: 'putt5',
      name: '5 Putt',
      short: '5P',
      color: '#5b21b6',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M46 12V44H54" stroke="#3b0764" stroke-width="3.2"/>
        <ellipse cx="32" cy="48" rx="23" ry="6" fill="#86efac" stroke="#15803d"/>
        <circle cx="13" cy="46" r="2.5" fill="#ffffff" stroke="#5b21b6"/>
        <circle cx="20" cy="46" r="2.5" fill="#ffffff" stroke="#5b21b6"/>
        <circle cx="27" cy="46" r="2.5" fill="#ffffff" stroke="#5b21b6"/>
        <circle cx="34" cy="46" r="2.5" fill="#ffffff" stroke="#5b21b6"/>
        <circle cx="41" cy="46" r="2.5" fill="#ffffff" stroke="#5b21b6"/>
        <text x="22" y="29" text-anchor="middle" font-size="18" font-weight="900" fill="#5b21b6" stroke="none">5</text>
      </svg>`
    },
    {
      id: 'camino',
      name: 'Camino',
      short: 'Cam.',
      color: '#475569',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="22,12 42,12 52,52 12,52" fill="#64748b" stroke="#334155"/>
        <line x1="32" y1="16" x2="32" y2="23" stroke="#facc15" stroke-width="3"/>
        <line x1="32" y1="30" x2="32" y2="37" stroke="#facc15" stroke-width="3"/>
        <line x1="32" y1="44" x2="32" y2="50" stroke="#facc15" stroke-width="3"/>
        <circle cx="43" cy="36" r="4.5" fill="#ffffff" stroke="#1e293b"/>
      </svg>`
    },
    {
      id: 'arbol',
      name: 'Árbol',
      short: 'Árb.',
      color: '#15803d',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M32 10L16 32H24L14 45H50L40 32H48L32 10Z" fill="#22c55e" stroke="#14532d"/>
        <line x1="32" y1="45" x2="32" y2="55" stroke="#78350f" stroke-width="5"/>
      </svg>`
    },
    {
      id: 'arbol2',
      name: '2 Árbol',
      short: '2 Árb.',
      color: '#166534',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 16L11 35H17L10 46H34L27 35H33L22 16Z" fill="#22c55e" stroke="#14532d"/>
        <line x1="22" y1="46" x2="22" y2="54" stroke="#78350f" stroke-width="4"/>
        <path d="M43 16L32 35H38L31 46H55L48 35H54L43 16Z" fill="#16a34a" stroke="#14532d"/>
        <line x1="43" y1="46" x2="43" y2="54" stroke="#78350f" stroke-width="4"/>
      </svg>`
    },
    {
      id: 'arbol3',
      name: '3 Árbol',
      short: '3 Árb.',
      color: '#14532d',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M15 24L7 43H23L15 24Z" fill="#22c55e" stroke="#14532d"/>
        <line x1="15" y1="43" x2="15" y2="52" stroke="#78350f" stroke-width="3.2"/>
        <path d="M32 13L22 40H42L32 13Z" fill="#16a34a" stroke="#14532d"/>
        <line x1="32" y1="40" x2="32" y2="52" stroke="#78350f" stroke-width="3.5"/>
        <path d="M49 24L41 43H57L49 24Z" fill="#22c55e" stroke="#14532d"/>
        <line x1="49" y1="43" x2="49" y2="52" stroke="#78350f" stroke-width="3.2"/>
      </svg>`
    },
    {
      id: 'coladera',
      name: 'Coladera',
      short: 'Col.',
      color: '#57534e',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="32" cy="34" r="19" fill="#94a3b8" stroke="#334155"/>
        <line x1="20" y1="26" x2="44" y2="26" stroke="#1e293b"/>
        <line x1="16" y1="34" x2="48" y2="34" stroke="#1e293b"/>
        <line x1="20" y1="42" x2="44" y2="42" stroke="#1e293b"/>
        <line x1="27" y1="18" x2="27" y2="50" stroke="#1e293b"/>
        <line x1="37" y1="18" x2="37" y2="50" stroke="#1e293b"/>
      </svg>`
    },
    {
      id: 'paloma',
      name: 'Paloma',
      short: 'Pal.',
      color: '#0ea5e9',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 36C18 34 23 28 28 20C32 25 38 26 46 22C44 30 40 36 33 40L44 48L28 45C20 45 14 42 12 36Z" fill="#e0f2fe" stroke="#0369a1"/>
        <path d="M46 22L53 20L48 25" stroke="#f59e0b" stroke-width="2.8"/>
        <circle cx="44" cy="23" r="1.4" fill="#0f172a" stroke="none"/>
      </svg>`
    },
    {
      id: 'sapo',
      name: 'Sapo',
      short: 'Sapo',
      color: '#65a30d',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
        <ellipse cx="32" cy="39" rx="18" ry="12" fill="#84cc16" stroke="#3f6212"/>
        <circle cx="22" cy="25" r="5" fill="#bef264" stroke="#3f6212"/>
        <circle cx="42" cy="25" r="5" fill="#bef264" stroke="#3f6212"/>
        <circle cx="22" cy="25" r="1.8" fill="#1a2e05" stroke="none"/>
        <circle cx="42" cy="25" r="1.8" fill="#1a2e05" stroke="none"/>
        <path d="M22 40C26 44 38 44 42 40" stroke="#3f6212"/>
        <path d="M14 45L10 51M50 45L54 51" stroke="#3f6212"/>
      </svg>`
    },
    {
      id: 'pinkies',
      name: 'Pinkies',
      short: 'Pink.',
      color: '#db2777',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round">
        <path d="M32 34V52M26 52H38" stroke="#be185d"/>
        <circle cx="32" cy="24" r="9.5" fill="#f472b6" stroke="#be185d"/>
        <path d="M20 18L14 14M44 18L50 14M22 36L14 42M42 36L50 42" stroke="#ec4899"/>
        <path d="M27 24C29 22 35 22 37 24" stroke="#ffffff" stroke-width="2.4"/>
      </svg>`
    },
    {
      id: 'golpe_bruto',
      name: 'Golpe Bruto',
      short: 'Bruto',
      color: '#ea580c',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M32 10L36 22L49 17L41 29L54 36L40 39L43 52L32 43L21 52L24 39L10 36L23 29L15 17L28 22L32 10Z" fill="#fb923c" stroke="#c2410c"/>
        <circle cx="32" cy="33" r="5.5" fill="#fef08a" stroke="#c2410c"/>
      </svg>`
    },
    {
      id: 'bola_perdida',
      name: 'Bola Perdida',
      short: 'B.Perd.',
      color: '#1d4ed8',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="28" cy="34" r="14" stroke-dasharray="4 3" fill="#dbeafe" stroke="#1d4ed8"/>
        <text x="28" y="40" text-anchor="middle" font-size="18" font-weight="900" fill="#1d4ed8" stroke="none">?</text>
        <path d="M44 16L54 26M54 16L44 26" stroke="#dc2626" stroke-width="3.2"/>
      </svg>`
    },
    {
      id: 'par_espanol',
      name: 'Par Español',
      short: 'Par Esp.',
      color: '#c2410c',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <rect x="12" y="16" width="40" height="8" rx="2" fill="#dc2626" stroke="none"/>
        <rect x="12" y="24" width="40" height="12" fill="#facc15" stroke="none"/>
        <rect x="12" y="36" width="40" height="8" rx="2" fill="#dc2626" stroke="none"/>
        <rect x="12" y="16" width="40" height="28" rx="4" stroke="#7f1d1d"/>
        <text x="32" y="34" text-anchor="middle" font-size="11" font-weight="900" fill="#7f1d1d" stroke="none">PAR</text>
        <line x1="14" y1="44" x2="14" y2="54" stroke="#7f1d1d" stroke-width="3"/>
      </svg>`
    },
    {
      id: 'diez_o_mas',
      name: '10 Golpes o Más',
      short: '10+',
      color: '#18181b',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="32" cy="32" r="20" fill="#fee2e2" stroke="#dc2626" stroke-width="3"/>
        <text x="32" y="39" text-anchor="middle" font-size="20" font-weight="900" fill="#b91c1c" stroke="none">10+</text>
      </svg>`
    },
    {
      id: 'fringe',
      name: 'Fringe',
      short: 'Fringe',
      color: '#10b981',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <ellipse cx="32" cy="44" rx="24" ry="12" fill="#059669" stroke="#065f46"/>
        <ellipse cx="32" cy="44" rx="16" ry="7.5" fill="#6ee7b7" stroke="#047857"/>
        <line x1="36" y1="16" x2="36" y2="44" stroke="#1e293b" stroke-width="2.6"/>
        <path d="M36 16L48 21L36 26Z" fill="#ef4444" stroke="#b91c1c"/>
        <circle cx="15" cy="44" r="4.2" fill="#ffffff" stroke="#065f46" stroke-width="2.2"/>
      </svg>`
    }
  ],
  positive: [
    {
      id: 'sand_par',
      name: 'Sand Par',
      short: 'S.Par',
      color: '#ca8a04',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round">
        <path d="M10 47C16 40 28 40 35 47H10Z" fill="#fde047" stroke="#a16207"/>
        <path d="M18 42C22 22 36 18 46 34" stroke="#15803d" stroke-dasharray="3 3"/>
        <line x1="48" y1="16" x2="48" y2="48" stroke="#1e293b"/>
        <path d="M48 16L58 21L48 26Z" fill="#16a34a" stroke="#14532d"/>
        <ellipse cx="48" cy="49" rx="7" ry="2.5" fill="#14532d" stroke="none"/>
      </svg>`
    },
    {
      id: 'par_hole_out',
      name: 'Par Hole Out',
      short: 'H.Out',
      color: '#059669',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 44C18 20 34 14 42 40" stroke="#059669" stroke-dasharray="3 3"/>
        <line x1="44" y1="14" x2="44" y2="48" stroke="#1e293b"/>
        <path d="M44 14L55 19L44 24Z" fill="#f59e0b" stroke="#b45309"/>
        <ellipse cx="44" cy="49" rx="9" ry="3.5" fill="#14532d" stroke="none"/>
        <circle cx="42" cy="42" r="3.6" fill="#ffffff" stroke="#059669"/>
      </svg>`
    },
    {
      id: 'water_par',
      name: 'Water Par',
      short: 'W.Par',
      color: '#0891b2',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round">
        <path d="M8 48C13 45 18 45 23 48C28 51 33 51 38 48" stroke="#0284c7" stroke-width="3.2"/>
        <path d="M16 42C22 22 36 18 46 34" stroke="#0891b2" stroke-dasharray="3 3"/>
        <line x1="48" y1="15" x2="48" y2="48" stroke="#1e293b"/>
        <path d="M48 15L58 20L48 25Z" fill="#06b6d4" stroke="#0e7490"/>
        <ellipse cx="48" cy="49" rx="7" ry="2.5" fill="#0e7490" stroke="none"/>
      </svg>`
    },
    {
      id: 'birdie',
      name: 'Birdie',
      short: 'Birdie',
      color: '#e11d48',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 32C20 18 30 22 32 32C34 22 44 18 52 32C44 28 38 32 32 42C26 32 20 28 12 32Z" fill="#fb7185" stroke="#be123c"/>
        <circle cx="32" cy="47" r="3.5" fill="#facc15" stroke="#b45309"/>
      </svg>`
    },
    {
      id: 'eagle',
      name: 'Eagle',
      short: 'Eagle',
      color: '#2563eb',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M8 24L22 30L32 16L42 30L56 24L48 39L38 36L32 50L26 36L16 39L8 24Z" fill="#60a5fa" stroke="#1d4ed8"/>
        <path d="M29 27H35" stroke="#facc15" stroke-width="3"/>
      </svg>`
    },
    {
      id: 'tres_pares',
      name: '3 Pares Seguidos',
      short: '3 Par',
      color: '#0d9488',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <line x1="16" y1="20" x2="16" y2="48" stroke="#1e293b"/>
        <path d="M16 20L24 24L16 28Z" fill="#14b8a6" stroke="#0f766e"/>
        <line x1="32" y1="16" x2="32" y2="48" stroke="#1e293b"/>
        <path d="M32 16L40 20L32 24Z" fill="#f59e0b" stroke="#b45309"/>
        <line x1="48" y1="20" x2="48" y2="48" stroke="#1e293b"/>
        <path d="M48 20L56 24L48 28Z" fill="#14b8a6" stroke="#0f766e"/>
        <line x1="10" y1="50" x2="54" y2="50" stroke="#0f766e" stroke-width="3"/>
      </svg>`
    },
    {
      id: 'dos_birdies',
      name: '2 Birdies Seguidos',
      short: '2 Bird.',
      color: '#f43f5e',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M10 26C16 16 24 19 26 26C28 19 36 16 42 26C36 23 31 26 26 33C21 26 16 23 10 26Z" fill="#fda4af" stroke="#e11d48"/>
        <path d="M22 44C28 34 36 37 38 44C40 37 48 34 54 44C48 41 43 44 38 51C33 44 28 41 22 44Z" fill="#fb7185" stroke="#be123c"/>
      </svg>`
    },
    {
      id: 'hole_in_one',
      name: 'Hole in One',
      short: 'HIO',
      color: '#d97706',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M32 10L35 18L44 18L37 23L39 31L32 26L25 31L27 23L20 18L29 18L32 10Z" fill="#facc15" stroke="#b45309"/>
        <ellipse cx="32" cy="48" rx="14" ry="5" fill="#16a34a" stroke="#14532d"/>
        <text x="32" y="47" text-anchor="middle" font-size="15" font-weight="900" fill="#ffffff" stroke="none">1</text>
      </svg>`
    },
    {
      id: 'putt1',
      name: '1 Putt',
      short: '1P',
      color: '#16a34a',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M40 12V44H49" stroke="#14532d" stroke-width="3.2"/>
        <ellipse cx="32" cy="48" rx="20" ry="6" fill="#4ade80" stroke="#15803d"/>
        <circle cx="24" cy="46" r="3.6" fill="#ffffff" stroke="#15803d"/>
        <text x="22" y="29" text-anchor="middle" font-size="19" font-weight="900" fill="#15803d" stroke="none">1</text>
      </svg>`
    },
    {
      id: 'oyes',
      name: 'Oyes',
      short: 'Oyes',
      color: '#0f766e',
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="32" cy="36" r="18" fill="#ccfbf1" stroke="#0f766e"/>
        <circle cx="32" cy="36" r="11" fill="#ffffff" stroke="#14b8a6"/>
        <circle cx="32" cy="36" r="4.5" fill="#f59e0b" stroke="#b45309"/>
        <line x1="32" y1="10" x2="32" y2="36" stroke="#1e293b" stroke-width="2.8"/>
        <path d="M32 10L46 15L32 20Z" fill="#ef4444" stroke="#b91c1c"/>
      </svg>`
    }
  ]
};

window.GOLF_CHIP_MAP = {};
[...window.GOLF_CHIPS.negative, ...window.GOLF_CHIPS.positive].forEach((chip) => {
  window.GOLF_CHIP_MAP[chip.id] = {
    ...chip,
    type: window.GOLF_CHIPS.negative.some((c) => c.id === chip.id) ? 'negative' : 'positive'
  };
});
