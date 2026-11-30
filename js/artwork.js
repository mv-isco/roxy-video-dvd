/**
 * Bespoke Collector's Edition Retro SVG Poster Artwork for all 20 Films
 * Aspect ratio: 300 x 420 (Classic Amaray DVD Jacket Insert)
 * Every gradient/pattern ID is scoped by `uid` to prevent collisions across Hero, Grid, and Modal.
 */

export function renderPosterSVG(movie, uid = "g") {
  const p = `${movie.id}-${uid}`;
  const art = POSTERS[movie.id] ? POSTERS[movie.id](p, movie) : fallbackPoster(p, movie);

  return `
    <svg class="dvd-poster-svg" viewBox="0 0 300 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${movie.title} (${movie.year}) DVD Cover Art">
      ${art}
      <!-- Subtle print framing & paper sheen -->
      <rect x="0.5" y="0.5" width="299" height="419" fill="none" stroke="rgba(255,248,232,0.12)" stroke-width="1"/>
    </svg>
  `;
}

export function renderBarcodeSVG(code = "0 97360 11104 2") {
  // Deterministic crisp UPC-A style bars from digits
  const digits = code.replace(/\D/g, "") || "097360111042";
  let x = 8;
  const bars = [];
  // Left guard
  bars.push(`<rect x="${x}" y="4" width="2" height="36" fill="#181512"/>`); x += 4;
  bars.push(`<rect x="${x}" y="4" width="2" height="36" fill="#181512"/>`); x += 4;

  for (let i = 0; i < digits.length; i++) {
    const d = parseInt(digits[i], 10);
    const w1 = (d % 3) + 1.2;
    const g1 = ((d + 1) % 3) + 1.2;
    const w2 = ((d * 2 + 1) % 3) + 1;
    const g2 = ((d + 2) % 2) + 1.4;
    bars.push(`<rect x="${x.toFixed(1)}" y="4" width="${w1.toFixed(1)}" height="30" fill="#181512"/>`);
    x += w1 + g1;
    bars.push(`<rect x="${x.toFixed(1)}" y="4" width="${w2.toFixed(1)}" height="30" fill="#181512"/>`);
    x += w2 + g2;
    if (i === 5) {
      // Center guard
      bars.push(`<rect x="${x.toFixed(1)}" y="4" width="1.6" height="36" fill="#181512"/>`); x += 3.2;
      bars.push(`<rect x="${x.toFixed(1)}" y="4" width="1.6" height="36" fill="#181512"/>`); x += 3.8;
    }
  }
  // Right guard
  bars.push(`<rect x="${x.toFixed(1)}" y="4" width="2" height="36" fill="#181512"/>`); x += 4;
  bars.push(`<rect x="${x.toFixed(1)}" y="4" width="2" height="36" fill="#181512"/>`);

  return `
    <svg class="upc-barcode-svg" viewBox="0 0 144 50" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="144" height="50" rx="2" fill="#F4ECD9"/>
      ${bars.join("")}
      <text x="72" y="46" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="7.5" fill="#181512" letter-spacing="1.2">${code}</text>
    </svg>
  `;
}

function fallbackPoster(p, movie) {
  return `
    <rect width="300" height="420" fill="#1D1916"/>
    <text x="150" y="210" text-anchor="middle" fill="#F2E8D5" font-family="Georgia, serif" font-size="22">${movie.shortTitle}</text>
  `;
}

const POSTERS = {
  /* 1. THE GODFATHER (1972) */
  "the-godfather": (p) => `
    <defs>
      <radialGradient id="${p}-bg" cx="50%" cy="48%" r="65%">
        <stop offset="0%" stop-color="#221916"/>
        <stop offset="100%" stop-color="#0B0908"/>
      </radialGradient>
      <radialGradient id="${p}-rose" cx="45%" cy="40%" r="55%">
        <stop offset="0%" stop-color="#E33B2F"/>
        <stop offset="65%" stop-color="#9A1614"/>
        <stop offset="100%" stop-color="#4A0908"/>
      </radialGradient>
    </defs>
    <rect width="300" height="420" fill="url(#${p}-bg)"/>
    <rect x="14" y="14" width="272" height="392" fill="none" stroke="#C8A96B" stroke-opacity="0.38" stroke-width="1"/>
    <rect x="19" y="19" width="262" height="382" fill="none" stroke="#C8A96B" stroke-opacity="0.18" stroke-width="0.7"/>

    <!-- Puppeteer crossbar & strings -->
    <g stroke="#EDE3CF" stroke-linecap="round">
      <line x1="92" y1="62" x2="208" y2="54" stroke-width="3.2"/>
      <line x1="128" y1="45" x2="174" y2="70" stroke-width="2.4"/>
      <line x1="108" y1="61" x2="108" y2="164" stroke-width="0.9" stroke-opacity="0.75"/>
      <line x1="138" y1="53" x2="138" y2="152" stroke-width="0.9" stroke-opacity="0.75"/>
      <line x1="164" y1="64" x2="164" y2="164" stroke-width="0.9" stroke-opacity="0.75"/>
      <line x1="194" y1="55" x2="194" y2="152" stroke-width="0.9" stroke-opacity="0.75"/>
      <circle cx="151" cy="58" r="4" fill="#EDE3CF"/>
    </g>

    <text x="150" y="37" text-anchor="middle" fill="#C8A96B" font-family="'IBM Plex Mono', monospace" font-size="7.5" letter-spacing="3.5">A FRANCIS FORD COPPOLA FILM</text>

    <!-- Classic Title -->
    <text x="150" y="140" text-anchor="middle" fill="#F4EAD4" font-family="'Fraunces', Georgia, serif" font-size="18" letter-spacing="7">THE</text>
    <text x="150" y="182" text-anchor="middle" fill="#F4EAD4" font-family="'Fraunces', Georgia, serif" font-weight="700" font-size="37" letter-spacing="1.5">GODFATHER</text>
    <line x1="60" y1="196" x2="240" y2="196" stroke="#C8A96B" stroke-opacity="0.45" stroke-width="0.8"/>

    <!-- Tuxedo lapel & glowing crimson rose -->
    <path d="M55 406 L112 246 L150 315 L188 246 L245 406 Z" fill="#13100E"/>
    <path d="M112 246 L150 315 L133 324 L94 260 Z" fill="#1D1917" stroke="#2D2723" stroke-width="0.8"/>
    <path d="M188 246 L150 315 L167 324 L206 260 Z" fill="#1D1917" stroke="#2D2723" stroke-width="0.8"/>
    <polygon points="122,246 150,308 178,246" fill="#E8DFCE" fill-opacity="0.9"/>
    <path d="M135 256 L150 264 L165 256 L165 270 L150 264 L135 270 Z" fill="#110E0D"/>

    <!-- Crimson Rose on lapel -->
    <g transform="translate(188, 286)">
      <path d="M0 10 C-6 26 -10 38 -12 52" stroke="#2B4D2B" stroke-width="2.2" fill="none"/>
      <path d="M-4 28 C-16 24 -20 30 -11 35 Z" fill="#2A4D2A"/>
      <circle cx="0" cy="0" r="18" fill="url(#${p}-rose)"/>
      <path d="M-9 -4 C-6 -14 8 -14 11 -3 C14 7 2 14 -7 9 C-14 4 -10 -7 -2 -7 C5 -7 7 1 1 4 C-3 6 -5 2 -2 -1" fill="none" stroke="#F77B6F" stroke-opacity="0.45" stroke-width="1.4"/>
    </g>

    <text x="150" y="384" text-anchor="middle" fill="#D5C7AE" font-family="'Oswald', sans-serif" font-size="9.5" letter-spacing="2.4">MARLON BRANDO  ·  AL PACINO  ·  JAMES CAAN</text>
    <text x="150" y="399" text-anchor="middle" fill="#8C7E69" font-family="'IBM Plex Mono', monospace" font-size="7" letter-spacing="2">1972 · PARAMOUNT · RESTORED EDITION</text>
  `,

  /* 2. PULP FICTION (1994) */
  "pulp-fiction": (p) => `
    <defs>
      <radialGradient id="${p}-glow" cx="50%" cy="62%" r="48%">
        <stop offset="0%" stop-color="#FFF5B8"/>
        <stop offset="35%" stop-color="#F7B724"/>
        <stop offset="100%" stop-color="#C92B1B" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${p}-paper" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#F2C02E"/>
        <stop offset="100%" stop-color="#D99616"/>
      </linearGradient>
    </defs>
    <rect width="300" height="420" fill="url(#${p}-paper)"/>
    <!-- Inner vintage pulp paperback frame -->
    <rect x="14" y="14" width="272" height="392" fill="#171311"/>
    <rect x="20" y="20" width="260" height="380" fill="none" stroke="#F2C02E" stroke-width="1.5"/>

    <!-- Top pulp price stamp -->
    <circle cx="48" cy="48" r="19" fill="#D42C1E" stroke="#F4E6C0" stroke-width="1.5"/>
    <text x="48" y="46" text-anchor="middle" fill="#FFF3D4" font-family="'Oswald', sans-serif" font-weight="700" font-size="11">10¢</text>
    <text x="48" y="56" text-anchor="middle" fill="#F2C02E" font-family="'IBM Plex Mono', monospace" font-size="5.5">PULP</text>

    <text x="172" y="45" text-anchor="middle" fill="#F4E6C0" font-family="'IBM Plex Mono', monospace" font-size="7.5" letter-spacing="2">QUENTIN TARANTINO'S</text>
    <text x="172" y="57" text-anchor="middle" fill="#D42C1E" font-family="'Oswald', sans-serif" font-size="9" letter-spacing="2.2">PALME D'OR WINNER · 1994</text>

    <!-- Bold Pulp Title -->
    <g transform="rotate(-3, 150, 118)">
      <text x="152" y="114" text-anchor="middle" fill="#D42C1E" font-family="'Oswald', Impact, sans-serif" font-weight="700" font-size="54" letter-spacing="2">PULP</text>
      <text x="148" y="110" text-anchor="middle" fill="#F5C32E" font-family="'Oswald', Impact, sans-serif" font-weight="700" font-size="54" letter-spacing="2">PULP</text>
      <text x="152" y="160" text-anchor="middle" fill="#D42C1E" font-family="'Oswald', Impact, sans-serif" font-weight="700" font-size="48" letter-spacing="3">FICTION</text>
      <text x="148" y="156" text-anchor="middle" fill="#FFF1CF" font-family="'Oswald', Impact, sans-serif" font-weight="700" font-size="48" letter-spacing="3">FICTION</text>
    </g>

    <!-- Mysterious glowing golden briefcase -->
    <circle cx="150" cy="265" r="105" fill="url(#${p}-glow)"/>
    <polygon points="90,262 210,262 252,186 48,186" fill="#FFE78C" fill-opacity="0.24"/>
    <!-- Open lid -->
    <path d="M84 260 L96 208 L204 208 L216 260 Z" fill="#2A1D15" stroke="#F5C32E" stroke-width="2"/>
    <!-- Glowing interior -->
    <path d="M94 256 L104 218 L196 218 L206 256 Z" fill="#FFD24C"/>
    <ellipse cx="150" cy="244" rx="40" ry="16" fill="#FFFBE0"/>
    <!-- Briefcase base -->
    <rect x="82" y="258" width="136" height="62" rx="5" fill="#1D1613" stroke="#8C6A34" stroke-width="2"/>
    <rect x="132" y="254" width="36" height="9" rx="2" fill="#D4A64A"/>
    <rect x="100" y="264" width="12" height="6" fill="#D4A64A"/>
    <rect x="188" y="264" width="12" height="6" fill="#D4A64A"/>

    <!-- Retro diner checkerboard strip -->
    <g transform="translate(20, 344)">
      ${Array.from({ length: 13 }, (_, i) => `
        <rect x="${i * 20}" y="0" width="10" height="10" fill="#F4E6C0"/>
        <rect x="${i * 20 + 10}" y="10" width="10" height="10" fill="#F4E6C0"/>
      `).join("")}
    </g>

    <text x="150" y="382" text-anchor="middle" fill="#F4E6C0" font-family="'Oswald', sans-serif" font-size="9" letter-spacing="1.8">TRAVOLTA · JACKSON · THURMAN · WILLIS</text>
    <text x="150" y="395" text-anchor="middle" fill="#F2C02E" font-family="'IBM Plex Mono', monospace" font-size="6.8" letter-spacing="1.6">JACK RABBIT SLIM'S · MIRAMAX 1994</text>
  `,

  /* 3. THE SHAWSHANK REDEMPTION (1994) */
  "the-shawshank-redemption": (p) => `
    <defs>
      <linearGradient id="${p}-sky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#111C28"/>
        <stop offset="48%" stop-color="#243B52"/>
        <stop offset="78%" stop-color="#B97B3A"/>
        <stop offset="100%" stop-color="#F2C97D"/>
      </linearGradient>
    </defs>
    <rect width="300" height="420" fill="url(#${p}-sky)"/>

    <!-- Dramatic rain shafts -->
    <g stroke="#F8E7C2" stroke-opacity="0.22" stroke-width="1">
      ${Array.from({ length: 24 }, (_, i) => {
        const x = (i * 19) % 310;
        const y = (i * 31) % 240;
        return `<line x1="${x}" y1="${y}" x2="${x - 24}" y2="${y + 78}"/>`;
      }).join("")}
    </g>

    <!-- Sunburst glow behind figure -->
    <circle cx="150" cy="285" r="76" fill="#FFE7A8" fill-opacity="0.26"/>
    <circle cx="150" cy="285" r="44" fill="#FFF1C9" fill-opacity="0.4"/>

    <!-- Prison Bars dissolving upward into freedom -->
    <g stroke="#0E151D" stroke-width="4" stroke-opacity="0.72">
      <line x1="50" y1="0" x2="50" y2="195"/>
      <line x1="90" y1="0" x2="90" y2="175"/>
      <line x1="130" y1="0" x2="130" y2="145"/>
      <line x1="170" y1="0" x2="170" y2="145"/>
      <line x1="210" y1="0" x2="210" y2="175"/>
      <line x1="250" y1="0" x2="250" y2="195"/>
    </g>

    <!-- Silhouetted raised-arms figure in the storm -->
    <g fill="#121A22">
      <path d="M0 342 L300 342 L300 420 L0 420 Z"/>
      <path d="M135 344 L142 290 L114 252 L120 247 L146 277 L154 277 L180 247 L186 252 L158 290 L165 344 Z"/>
      <circle cx="150" cy="264" r="9.5"/>
    </g>

    <!-- Soaring silhouette birds -->
    <path d="M98 205 Q104 198 110 205 Q116 198 122 205" fill="none" stroke="#14202C" stroke-width="1.8"/>
    <path d="M188 188 Q193 183 198 188 Q203 183 208 188" fill="none" stroke="#14202C" stroke-width="1.5"/>

    <!-- Title Banner -->
    <text x="150" y="54" text-anchor="middle" fill="#F2CA7B" font-family="'IBM Plex Mono', monospace" font-size="7.5" letter-spacing="2.8">FEAR CAN HOLD YOU PRISONER.</text>
    <text x="150" y="67" text-anchor="middle" fill="#F4EAD4" font-family="'IBM Plex Mono', monospace" font-size="7.5" letter-spacing="2.8">HOPE CAN SET YOU FREE.</text>

    <text x="150" y="108" text-anchor="middle" fill="#F7EFE0" font-family="'Fraunces', Georgia, serif" font-size="13" letter-spacing="5">THE</text>
    <text x="150" y="142" text-anchor="middle" fill="#F7EFE0" font-family="'Fraunces', Georgia, serif" font-weight="700" font-size="33" letter-spacing="2">SHAWSHANK</text>
    <text x="150" y="168" text-anchor="middle" fill="#F2CA7B" font-family="'Oswald', sans-serif" font-size="18" letter-spacing="6">REDEMPTION</text>

    <text x="150" y="376" text-anchor="middle" fill="#F2E4C8" font-family="'Oswald', sans-serif" font-size="10" letter-spacing="2.6">TIM ROBBINS  ·  MORGAN FREEMAN</text>
    <text x="150" y="396" text-anchor="middle" fill="#9BB0C2" font-family="'IBM Plex Mono', monospace" font-size="7" letter-spacing="2">DIRECTED BY FRANK DARABONT · 1994</text>
  `,

  /* 4. THE MATRIX (1999) */
  "the-matrix": (p) => `
    <defs>
      <linearGradient id="${p}-bg" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#030A06"/>
        <stop offset="50%" stop-color="#081C11"/>
        <stop offset="100%" stop-color="#020704"/>
      </linearGradient>
      <linearGradient id="${p}-red" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FF5A4E"/>
        <stop offset="100%" stop-color="#A81414"/>
      </linearGradient>
      <linearGradient id="${p}-blue" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#53B8FF"/>
        <stop offset="100%" stop-color="#1348A8"/>
      </linearGradient>
    </defs>
    <rect width="300" height="420" fill="url(#${p}-bg)"/>

    <!-- Digital Rain Columns -->
    <g font-family="'IBM Plex Mono', monospace" font-size="9.5" fill="#3BE872">
      ${[16,38,62,86,112,138,162,188,214,238,262,284].map((x, idx) => {
        const glyphs = ["0","1","7","Z","K","9","A","4","M","X","3","8","E","5"];
        const startY = (idx * 29) % 110;
        return Array.from({ length: 16 }, (_, j) => {
          const y = startY + j * 22;
          const op = j === 15 ? 0.92 : (0.08 + (j / 18) * 0.42).toFixed(2);
          const col = j === 15 ? "#D4FFE2" : "#3BE872";
          return `<text x="${x}" y="${y}" fill="${col}" fill-opacity="${op}">${glyphs[(idx + j * 3) % glyphs.length]}</text>`;
        }).join("");
      }).join("")}
    </g>

    <!-- Iconic rimless sunglasses with red & blue pill reflections -->
    <g transform="translate(150, 224)">
      <!-- Bridge -->
      <path d="M-14 -4 Q0 -12 14 -4" fill="none" stroke="#92A89C" stroke-width="2.5"/>
      <!-- Left lens (Red Pill) -->
      <path d="M-112 -14 C-112 -28 -22 -30 -16 -6 C-12 24 -36 32 -68 32 C-102 32 -112 8 -112 -14 Z" fill="#060D09" stroke="#53C776" stroke-opacity="0.7" stroke-width="1.8"/>
      <!-- Right lens (Blue Pill) -->
      <path d="M112 -14 C112 -28 22 -30 16 -6 C12 24 36 32 68 32 C102 32 112 8 112 -14 Z" fill="#060D09" stroke="#53C776" stroke-opacity="0.7" stroke-width="1.8"/>

      <!-- Red pill inside left lens -->
      <g transform="translate(-64, 4) rotate(-25)">
        <rect x="-22" y="-9" width="44" height="18" rx="9" fill="url(#${p}-red)"/>
        <rect x="-15" y="-5" width="16" height="4" rx="2" fill="#FFFFFF" fill-opacity="0.45"/>
      </g>
      <!-- Blue pill inside right lens -->
      <g transform="translate(64, 4) rotate(25)">
        <rect x="-22" y="-9" width="44" height="18" rx="9" fill="url(#${p}-blue)"/>
        <rect x="-15" y="-5" width="16" height="4" rx="2" fill="#FFFFFF" fill-opacity="0.45"/>
      </g>
    </g>

    <!-- Crisp cyber title -->
    <rect x="26" y="76" width="248" height="1" fill="#3BE872" fill-opacity="0.38"/>
    <text x="150" y="106" text-anchor="middle" fill="#84F5A8" font-family="'IBM Plex Mono', monospace" font-size="11" letter-spacing="8">THE</text>
    <text x="150" y="148" text-anchor="middle" fill="#E6FFEE" font-family="'Oswald', sans-serif" font-weight="700" font-size="44" letter-spacing="10">MATRIX</text>
    <rect x="26" y="160" width="248" height="1" fill="#3BE872" fill-opacity="0.38"/>

    <text x="150" y="318" text-anchor="middle" fill="#5EE889" font-family="'IBM Plex Mono', monospace" font-size="8" letter-spacing="2.6">FREE YOUR MIND</text>
    <text x="150" y="378" text-anchor="middle" fill="#C4E8CF" font-family="'Oswald', sans-serif" font-size="9.5" letter-spacing="2.2">REEVES · FISHBURNE · MOSS · WEAVING</text>
    <text x="150" y="396" text-anchor="middle" fill="#46A865" font-family="'IBM Plex Mono', monospace" font-size="7" letter-spacing="1.8">1999 · SNAPPER CASE EDITION</text>
  `,

  /* 5. JURASSIC PARK (1993) */
  "jurassic-park": (p) => `
    <defs>
      <radialGradient id="${p}-amber" cx="46%" cy="44%" r="55%">
        <stop offset="0%" stop-color="#FFE073"/>
        <stop offset="55%" stop-color="#E58B1E"/>
        <stop offset="100%" stop-color="#8C260B"/>
      </radialGradient>
      <linearGradient id="${p}-bg" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#1A120E"/>
        <stop offset="100%" stop-color="#0B0908"/>
      </linearGradient>
    </defs>
    <rect width="300" height="420" fill="url(#${p}-bg)"/>
    <rect x="14" y="14" width="272" height="392" fill="none" stroke="#E5A235" stroke-opacity="0.4" stroke-width="1.2"/>

    <text x="150" y="42" text-anchor="middle" fill="#E8B24A" font-family="'IBM Plex Mono', monospace" font-size="7.5" letter-spacing="3">A STEVEN SPIELBERG FILM</text>

    <!-- Iconic circular Jurassic Park Crest -->
    <g transform="translate(150, 190)">
      <circle r="102" fill="#C92B1B" stroke="#F0B538" stroke-width="5"/>
      <circle r="92" fill="url(#${p}-amber)"/>
      <!-- Stylized T-Rex Head Silhouette inside circle -->
      <path d="M-45 30 L-36 -5 C-32 -32 -10 -56 26 -58 C56 -60 72 -44 70 -26 C68 -14 54 -10 38 -10 L18 -8 L48 6 C54 12 46 22 30 22 L-4 14 L-12 34 Z" fill="#140D0A"/>
      <!-- Teeth notches -->
      <polygon points="22,-8 27,-2 31,-9 37,-3 42,-9 47,-4 52,-10" fill="#F2B134"/>
      <circle cx="28" cy="-38" r="5" fill="#F2B134"/>
      <!-- Prehistoric Jungle Palm Silhouette at bottom -->
      <path d="M-86 38 Q-55 18 -30 42 Q-5 15 24 44 Q55 18 86 38 L86 92 L-86 92 Z" fill="#140D0A"/>
    </g>

    <!-- Bold Horizontal Banner across Crest -->
    <rect x="22" y="210" width="256" height="46" fill="#140E0B" stroke="#F0B538" stroke-width="3"/>
    <text x="150" y="242" text-anchor="middle" fill="#F6E9CE" font-family="'Oswald', Impact, sans-serif" font-weight="700" font-size="31" letter-spacing="3.5">JURASSIC PARK</text>

    <text x="150" y="330" text-anchor="middle" fill="#E8A638" font-family="'IBM Plex Mono', monospace" font-size="8" letter-spacing="2.4">AN ADVENTURE 65 MILLION YEARS</text>
    <text x="150" y="344" text-anchor="middle" fill="#E8A638" font-family="'IBM Plex Mono', monospace" font-size="8" letter-spacing="2.4">IN THE MAKING.</text>

    <text x="150" y="382" text-anchor="middle" fill="#DCD0BC" font-family="'Oswald', sans-serif" font-size="9.5" letter-spacing="2">NEILL · DERN · GOLDBLUM · ATTENBOROUGH</text>
    <text x="150" y="397" text-anchor="middle" fill="#9E7E4A" font-family="'IBM Plex Mono', monospace" font-size="7" letter-spacing="2">1993 · UNIVERSAL · DTS EDITION</text>
  `,

  /* 6. BACK TO THE FUTURE (1985) */
  "back-to-the-future": (p) => `
    <defs>
      <linearGradient id="${p}-sky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#0B1633"/>
        <stop offset="55%" stop-color="#1A3566"/>
        <stop offset="100%" stop-color="#130E1D"/>
      </linearGradient>
      <linearGradient id="${p}-title" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#FFF078"/>
        <stop offset="50%" stop-color="#F7941D"/>
        <stop offset="100%" stop-color="#D9321C"/>
      </linearGradient>
      <linearGradient id="${p}-flame" x1="0%" y1="100%" x2="0%" y2="0%">
        <stop offset="0%" stop-color="#FFF282"/>
        <stop offset="45%" stop-color="#F7821B"/>
        <stop offset="100%" stop-color="#D9291C" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="300" height="420" fill="url(#${p}-sky)"/>

    <!-- Retro 80s star speckles -->
    <g fill="#FFF4D1" fill-opacity="0.7">
      <circle cx="38" cy="36" r="1.2"/><circle cx="242" cy="48" r="1.5"/><circle cx="72" cy="70" r="1"/>
      <circle cx="268" cy="120" r="1.2"/><circle cx="34" cy="144" r="1.4"/><circle cx="222" cy="86" r="1"/>
    </g>

    <!-- Stylized Flux Capacitor Box -->
    <g transform="translate(150, 212)">
      <rect x="-54" y="-62" width="108" height="124" rx="8" fill="#171E2E" stroke="#758BA8" stroke-width="3"/>
      <rect x="-44" y="-52" width="88" height="104" rx="4" fill="#0B101C" stroke="#2D3C54" stroke-width="1.5"/>
      <!-- Glowing Y-tubes -->
      <g stroke="#FFF1A8" stroke-width="6" stroke-linecap="round" opacity="0.28">
        <line x1="-28" y1="-34" x2="0" y2="2"/>
        <line x1="28" y1="-34" x2="0" y2="2"/>
        <line x1="0" y1="2" x2="0" y2="40"/>
      </g>
      <g stroke="#F7C234" stroke-width="2.6" stroke-linecap="round">
        <line x1="-28" y1="-34" x2="0" y2="2"/>
        <line x1="28" y1="-34" x2="0" y2="2"/>
        <line x1="0" y1="2" x2="0" y2="40"/>
      </g>
      <circle cx="0" cy="2" r="5" fill="#FFF9D6"/>
      <circle cx="-28" cy="-34" r="5.5" fill="#D93B22" stroke="#F7C234" stroke-width="1.5"/>
      <circle cx="28" cy="-34" r="5.5" fill="#D93B22" stroke="#F7C234" stroke-width="1.5"/>
      <circle cx="0" cy="40" r="5.5" fill="#D93B22" stroke="#F7C234" stroke-width="1.5"/>
    </g>

    <!-- Flaming 88 MPH Twin Tire Tracks -->
    <polygon points="78,420 128,288 138,288 114,420" fill="url(#${p}-flame)"/>
    <polygon points="222,420 172,288 162,288 186,420" fill="url(#${p}-flame)"/>

    <!-- Classic Slanted 80s Logo -->
    <g transform="skewX(-12) translate(22, 0)">
      <text x="150" y="84" text-anchor="middle" fill="url(#${p}-title)" font-family="'Oswald', Impact, sans-serif" font-weight="700" font-size="38" letter-spacing="2">BACK</text>
      <text x="150" y="106" text-anchor="middle" fill="#6CC4FF" font-family="'Oswald', sans-serif" font-weight="700" font-size="14" letter-spacing="5">TO THE</text>
      <text x="150" y="138" text-anchor="middle" fill="url(#${p}-title)" font-family="'Oswald', Impact, sans-serif" font-weight="700" font-size="38" letter-spacing="3">FUTURE</text>
    </g>

    <!-- Time Circuit Date Readout -->
    <rect x="66" y="346" width="168" height="22" rx="3" fill="#0B0D12" stroke="#536884" stroke-width="1"/>
    <text x="150" y="361" text-anchor="middle" fill="#F24B29" font-family="'IBM Plex Mono', monospace" font-weight="700" font-size="10.5" letter-spacing="2">NOV 05 1955 · 88 MPH</text>

    <text x="150" y="388" text-anchor="middle" fill="#E8DFCE" font-family="'Oswald', sans-serif" font-size="9" letter-spacing="2">MICHAEL J. FOX  ·  CHRISTOPHER LLOYD</text>
    <text x="150" y="402" text-anchor="middle" fill="#8AA6CC" font-family="'IBM Plex Mono', monospace" font-size="6.8" letter-spacing="1.8">ROBERT ZEMECKIS · 1985</text>
  `,

  /* 7. BLADE RUNNER (1982) */
  "blade-runner": (p) => `
    <defs>
      <linearGradient id="${p}-smog" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#09131C"/>
        <stop offset="48%" stop-color="#173847"/>
        <stop offset="76%" stop-color="#9C4924"/>
        <stop offset="100%" stop-color="#130D0E"/>
      </linearGradient>
    </defs>
    <rect width="300" height="420" fill="url(#${p}-smog)"/>

    <!-- Smog sun / neon haze -->
    <circle cx="150" cy="250" r="88" fill="#E87633" fill-opacity="0.32"/>

    <!-- Tyrell Corporation Pyramid Skyline -->
    <polygon points="0,335 76,225 148,225 224,335" fill="#0C141B"/>
    <polygon points="118,345 192,248 258,248 300,315 300,355 118,355" fill="#091016"/>
    <!-- Glowing pyramid grid windows -->
    <g stroke="#F0A24B" stroke-opacity="0.45" stroke-width="1">
      <line x1="88" y1="242" x2="136" y2="242"/>
      <line x1="74" y1="262" x2="152" y2="262"/>
      <line x1="60" y1="282" x2="168" y2="282"/>
      <line x1="198" y1="268" x2="254" y2="268"/>
      <line x1="184" y1="288" x2="268" y2="288"/>
    </g>

    <!-- Diagonal Acid Rain Streaks -->
    <g stroke="#6FE3DB" stroke-opacity="0.22" stroke-width="0.9">
      ${Array.from({ length: 28 }, (_, i) => {
        const x = (i * 17) % 320;
        const y = (i * 27) % 340;
        return `<line x1="${x}" y1="${y}" x2="${x - 16}" y2="${y + 44}"/>`;
      }).join("")}
    </g>

    <!-- Luminous Folded Origami Unicorn -->
    <g transform="translate(150, 212) scale(1.15)">
      <polygon points="-8,-42 -26,-62 -2,-30" fill="#F7EBD5"/>
      <polygon points="-8,-42 12,-34 2,-16 -14,-24" fill="#E8D7BA"/>
      <polygon points="-14,-24 2,-16 -6,12 -32,6" fill="#C9B393"/>
      <polygon points="2,-16 32,-6 24,18 -6,12" fill="#F2E4C8"/>
      <polygon points="32,-6 46,6 24,18" fill="#B59976"/>
      <polygon points="-28,6 -36,40 -18,16" fill="#9E8262"/>
      <polygon points="14,16 30,42 26,16" fill="#E3CEAA"/>
      <polyline points="-26,-62 -8,-42 12,-34 2,-16 32,-6 46,6 24,18 -6,12 -32,6 -14,-24 -8,-42" fill="none" stroke="#36CFC5" stroke-opacity="0.65" stroke-width="1"/>
    </g>

    <text x="150" y="42" text-anchor="middle" fill="#4FD4CA" font-family="'IBM Plex Mono', monospace" font-size="7.5" letter-spacing="3.2">LOS ANGELES · NOVEMBER 2019</text>
    <text x="150" y="92" text-anchor="middle" fill="#F5E9D3" font-family="'Oswald', sans-serif" font-weight="700" font-size="38" letter-spacing="6">BLADE</text>
    <text x="150" y="128" text-anchor="middle" fill="#EB8238" font-family="'Oswald', sans-serif" font-weight="700" font-size="34" letter-spacing="8">RUNNER</text>

    <rect x="0" y="346" width="300" height="74" fill="#0B0F14" fill-opacity="0.88"/>
    <text x="150" y="370" text-anchor="middle" fill="#4FD4CA" font-family="'IBM Plex Mono', monospace" font-size="8" letter-spacing="2.8">THE DIRECTOR'S CUT</text>
    <text x="150" y="388" text-anchor="middle" fill="#E8DEC8" font-family="'Oswald', sans-serif" font-size="9" letter-spacing="2.2">HARRISON FORD · RUTGER HAUER · SEAN YOUNG</text>
    <text x="150" y="403" text-anchor="middle" fill="#8C99A3" font-family="'IBM Plex Mono', monospace" font-size="6.8" letter-spacing="2">RIDLEY SCOTT · VANGELIS · 1982</text>
  `,

  /* 8. 2001: A SPACE ODYSSEY (1968) */
  "2001-a-space-odyssey": (p) => `
    <defs>
      <radialGradient id="${p}-hal" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF5C2"/>
        <stop offset="22%" stop-color="#FF3B22"/>
        <stop offset="68%" stop-color="#A60B08"/>
        <stop offset="100%" stop-color="#170404"/>
      </radialGradient>
      <radialGradient id="${p}-planet" cx="50%" cy="100%" r="70%">
        <stop offset="0%" stop-color="#E5B65C" stop-opacity="0.7"/>
        <stop offset="100%" stop-color="#07080C" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="300" height="420" fill="#090A0E"/>
    <!-- Swiss archival cream border frame -->
    <rect x="12" y="12" width="276" height="396" fill="none" stroke="#EAE2D0" stroke-width="1.5"/>

    <!-- Planetary horizon crescent -->
    <ellipse cx="150" cy="240" rx="138" ry="80" fill="url(#${p}-planet)"/>
    <circle cx="150" cy="316" r="118" fill="#090A0E" stroke="#F5D993" stroke-opacity="0.5" stroke-width="1.2"/>

    <!-- Starfield -->
    <g fill="#F4EFE2">
      <circle cx="44" cy="84" r="1"/><circle cx="72" cy="148" r="1.2"/><circle cx="244" cy="96" r="1"/>
      <circle cx="222" cy="166" r="0.9"/><circle cx="58" cy="212" r="1.1"/><circle cx="256" cy="216" r="1.2"/>
    </g>

    <!-- The Monolith (1:4:9 ratio homage) -->
    <rect x="126" y="114" width="48" height="120" fill="#050507" stroke="#EAE2D0" stroke-opacity="0.45" stroke-width="1"/>

    <!-- HAL 9000 Eye -->
    <g transform="translate(150, 304)">
      <circle r="38" fill="#212328" stroke="#9EA4AE" stroke-width="3"/>
      <circle r="28" fill="#0A0A0D" stroke="#4F545E" stroke-width="1.5"/>
      <circle r="22" fill="url(#${p}-hal)"/>
      <circle cx="0" cy="0" r="4.5" fill="#FFF2A8"/>
      <ellipse cx="-8" cy="-8" rx="4" ry="2.2" transform="rotate(-35 -8 -8)" fill="#FFFFFF" fill-opacity="0.55"/>
    </g>

    <!-- Kubrick Swiss Typography -->
    <text x="150" y="42" text-anchor="middle" fill="#D5CCB8" font-family="'IBM Plex Mono', monospace" font-size="7.5" letter-spacing="3.5">STANLEY KUBRICK</text>
    <text x="150" y="82" text-anchor="middle" fill="#F7F2E6" font-family="'Oswald', sans-serif" font-weight="700" font-size="38" letter-spacing="7">2001</text>
    <text x="150" y="100" text-anchor="middle" fill="#E5B65C" font-family="'IBM Plex Mono', monospace" font-size="9" letter-spacing="4.2">A SPACE ODYSSEY</text>

    <text x="150" y="378" text-anchor="middle" fill="#EAE2D0" font-family="'IBM Plex Mono', monospace" font-size="7.5" letter-spacing="2.8">THE ULTIMATE TRIP</text>
    <text x="150" y="395" text-anchor="middle" fill="#8C867A" font-family="'IBM Plex Mono', monospace" font-size="6.8" letter-spacing="2">1968 · SUPER PANAVISION 70</text>
  `,

  /* 9. STAR WARS: A NEW HOPE (1977) */
  "star-wars-a-new-hope": (p) => `
    <defs>
      <linearGradient id="${p}-sky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#0A0C16"/>
        <stop offset="42%" stop-color="#221D33"/>
        <stop offset="72%" stop-color="#C9642A"/>
        <stop offset="100%" stop-color="#F2B957"/>
      </linearGradient>
    </defs>
    <rect width="300" height="420" fill="url(#${p}-sky)"/>

    <!-- Starfield -->
    <g fill="#FFF7DF" fill-opacity="0.75">
      <circle cx="32" cy="42" r="1.2"/><circle cx="78" cy="28" r="1"/><circle cx="234" cy="36" r="1.4"/>
      <circle cx="268" cy="76" r="1"/><circle cx="48" cy="118" r="1.1"/><circle cx="244" cy="138" r="0.9"/>
    </g>

    <!-- Faint looming Death Star -->
    <g transform="translate(212, 146)" opacity="0.32">
      <circle r="48" fill="#181C2B" stroke="#E8C684" stroke-width="1"/>
      <line x1="-48" y1="0" x2="48" y2="0" stroke="#E8C684" stroke-width="1.2"/>
      <circle cx="-14" cy="-16" r="13" fill="none" stroke="#E8C684" stroke-width="1"/>
    </g>

    <!-- Twin Suns of Tatooine -->
    <circle cx="118" cy="242" r="24" fill="#FFF3C4"/>
    <circle cx="164" cy="272" r="19" fill="#E85A26"/>

    <!-- Crossed Saber Flare -->
    <line x1="150" y1="140" x2="150" y2="275" stroke="#85D8FF" stroke-width="3" stroke-opacity="0.8"/>
    <line x1="150" y1="140" x2="150" y2="275" stroke="#FFFFFF" stroke-width="1.2"/>
    <circle cx="150" cy="196" r="14" fill="#FFF9E6" fill-opacity="0.45"/>

    <!-- Tatooine Dunes -->
    <path d="M0 315 Q75 288 158 310 Q235 328 300 295 L300 420 L0 420 Z" fill="#3D1C12"/>
    <path d="M0 344 Q110 318 205 344 Q260 356 300 338 L300 420 L0 420 Z" fill="#170E0D"/>

    <!-- Iconic Bold Star Wars Title -->
    <text x="150" y="42" text-anchor="middle" fill="#F2D078" font-family="'IBM Plex Mono', monospace" font-size="7" letter-spacing="2.6">A LONG TIME AGO IN A GALAXY FAR, FAR AWAY...</text>
    <text x="150" y="88" text-anchor="middle" fill="#F7C938" font-family="'Oswald', Impact, sans-serif" font-weight="700" font-size="44" letter-spacing="4">STAR</text>
    <text x="150" y="130" text-anchor="middle" fill="#F7C938" font-family="'Oswald', Impact, sans-serif" font-weight="700" font-size="44" letter-spacing="4">WARS</text>
    <text x="150" y="148" text-anchor="middle" fill="#F4EAD4" font-family="'IBM Plex Mono', monospace" font-size="8.5" letter-spacing="3.2">EPISODE IV · A NEW HOPE</text>

    <text x="150" y="382" text-anchor="middle" fill="#F2DEC0" font-family="'Oswald', sans-serif" font-size="9" letter-spacing="2">HAMILL · FORD · FISHER · GUINNESS</text>
    <text x="150" y="397" text-anchor="middle" fill="#D49E48" font-family="'IBM Plex Mono', monospace" font-size="6.8" letter-spacing="1.8">1977 · INCLUDES ORIGINAL THEATRICAL CUT</text>
  `,

  /* 10. THE DARK KNIGHT (2008) */
  "the-dark-knight": (p) => `
    <defs>
      <linearGradient id="${p}-city" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#0D1622"/>
        <stop offset="60%" stop-color="#192B3D"/>
        <stop offset="100%" stop-color="#090E14"/>
      </linearGradient>
      <radialGradient id="${p}-fire" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF0A3"/>
        <stop offset="40%" stop-color="#F27222"/>
        <stop offset="85%" stop-color="#A8210E"/>
        <stop offset="100%" stop-color="#1A0A08" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="300" height="420" fill="url(#${p}-city)"/>

    <!-- Skyscraper Architectural Grid -->
    <rect x="44" y="96" width="212" height="324" fill="#101B26" stroke="#2D465E" stroke-width="1.2"/>
    <g stroke="#294057" stroke-width="0.9">
      ${[74,104,134,166,196,226].map(x => `<line x1="${x}" y1="96" x2="${x}" y2="420"/>`).join("")}
      ${[126,156,186,216,246,276,306,336].map(y => `<line x1="44" y1="${y}" x2="256" y2="${y}"/>`).join("")}
    </g>

    <!-- Flaming Bat-Emblem carved into Gotham Tower -->
    <ellipse cx="150" cy="236" rx="88" ry="52" fill="url(#${p}-fire)"/>
    <path d="M150 214 L156 223 L161 213 L168 228 C185 227 206 218 226 206 C218 226 210 238 196 244 C188 242 182 246 177 254 C168 248 158 252 150 266 C142 252 132 248 123 254 C118 246 112 242 104 244 C90 238 82 226 74 206 C94 218 115 227 132 228 L139 213 L144 223 Z" fill="#FFE68A" stroke="#F7631B" stroke-width="2.5"/>

    <!-- Subtle rising embers -->
    <g fill="#FFB852">
      <circle cx="116" cy="182" r="1.8"/><circle cx="178" cy="176" r="1.4"/><circle cx="144" cy="166" r="1.6"/>
      <circle cx="192" cy="196" r="1.3"/><circle cx="106" cy="202" r="1.2"/>
    </g>

    <text x="150" y="38" text-anchor="middle" fill="#89A9C7" font-family="'IBM Plex Mono', monospace" font-size="7.5" letter-spacing="3.2">WELCOME TO A WORLD WITHOUT RULES.</text>
    <text x="150" y="68" text-anchor="middle" fill="#E3EDF7" font-family="'Oswald', sans-serif" font-weight="700" font-size="29" letter-spacing="5">THE DARK KNIGHT</text>

    <rect x="0" y="352" width="300" height="68" fill="#090E14" fill-opacity="0.9"/>
    <text x="150" y="378" text-anchor="middle" fill="#DCE6F0" font-family="'Oswald', sans-serif" font-size="9.5" letter-spacing="2.2">BALE · LEDGER · ECKHART · OLDMAN</text>
    <text x="150" y="395" text-anchor="middle" fill="#7D98B3" font-family="'IBM Plex Mono', monospace" font-size="6.8" letter-spacing="2">A FILM BY CHRISTOPHER NOLAN · 2008</text>
  `,

  /* 11. FIGHT CLUB (1999) */
  "fight-club": (p) => `
    <defs>
      <linearGradient id="${p}-kraft" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#362F2B"/>
        <stop offset="100%" stop-color="#1E1A18"/>
      </linearGradient>
      <linearGradient id="${p}-soap" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F59AB8"/>
        <stop offset="55%" stop-color="#E36D95"/>
        <stop offset="100%" stop-color="#B8456C"/>
      </linearGradient>
    </defs>
    <rect width="300" height="420" fill="url(#${p}-kraft)"/>
    <!-- Industrial perforated stencil border -->
    <rect x="14" y="14" width="272" height="392" fill="none" stroke="#D9C7AE" stroke-opacity="0.35" stroke-dasharray="6 4" stroke-width="1.2"/>

    <text x="150" y="42" text-anchor="middle" fill="#DFCEB6" font-family="'IBM Plex Mono', monospace" font-size="7.5" letter-spacing="3">MISCHIEF · MAYHEM · SOAP</text>
    <text x="150" y="64" text-anchor="middle" fill="#F289AB" font-family="'IBM Plex Mono', monospace" font-size="8" letter-spacing="2.5">PAPER STREET SOAP CO.</text>

    <!-- Iconic Pink Bar of Soap -->
    <g transform="translate(150, 210) rotate(-14)">
      <!-- Drop shadow -->
      <rect x="-102" y="-52" width="212" height="114" rx="22" fill="#0A0807" fill-opacity="0.55" transform="translate(8, 12)"/>
      <!-- Outer soap body -->
      <rect x="-106" y="-56" width="212" height="112" rx="22" fill="url(#${p}-soap)" stroke="#FFBED4" stroke-opacity="0.55" stroke-width="2"/>
      <!-- Embossed inner bevel -->
      <rect x="-90" y="-40" width="180" height="80" rx="14" fill="none" stroke="#9E3156" stroke-width="2.5"/>
      <rect x="-88" y="-38" width="176" height="76" rx="13" fill="none" stroke="#FFC7DA" stroke-opacity="0.6" stroke-width="1.2"/>
      <!-- Stamped FIGHT CLUB -->
      <text x="0" y="-4" text-anchor="middle" fill="#8A2447" font-family="'Oswald', Impact, sans-serif" font-weight="700" font-size="34" letter-spacing="5">FIGHT</text>
      <text x="0" y="30" text-anchor="middle" fill="#8A2447" font-family="'Oswald', Impact, sans-serif" font-weight="700" font-size="34" letter-spacing="6">CLUB</text>
    </g>

    <!-- Stamp box at bottom -->
    <rect x="44" y="330" width="212" height="24" fill="none" stroke="#DFCEB6" stroke-opacity="0.5" stroke-width="1"/>
    <text x="150" y="346" text-anchor="middle" fill="#DFCEB6" font-family="'IBM Plex Mono', monospace" font-size="7.8" letter-spacing="2.2">RULE #1: YOU DO NOT TALK ABOUT IT</text>

    <text x="150" y="382" text-anchor="middle" fill="#F4E7D4" font-family="'Oswald', sans-serif" font-size="9.5" letter-spacing="2.2">BRAD PITT · EDWARD NORTON · BONHAM CARTER</text>
    <text x="150" y="397" text-anchor="middle" fill="#E37C9E" font-family="'IBM Plex Mono', monospace" font-size="6.8" letter-spacing="2">DAVID FINCHER · 1999 · 2-DISC DIGIPAK</text>
  `,

  /* 12. GOODFELLAS (1990) */
  "goodfellas": (p) => `
    <rect width="300" height="420" fill="#141110"/>
    <!-- Bold Saul Bass diagonal graphic slash -->
    <polygon points="0,0 300,0 300,192 0,256" fill="#EDE4D2"/>
    <polygon points="0,248 300,184 300,204 0,268" fill="#C92B1E"/>

    <text x="26" y="40" fill="#141110" font-family="'IBM Plex Mono', monospace" font-size="7.5" font-weight="700" letter-spacing="2.4">A MARTIN SCORSESE PICTURE</text>
    <text x="26" y="54" fill="#C92B1E" font-family="'IBM Plex Mono', monospace" font-size="7" letter-spacing="2">"THREE DECADES OF LIFE IN THE MAFIA."</text>

    <!-- Iconic Stepped GoodFellas Typography -->
    <text x="26" y="128" fill="#141110" font-family="'Oswald', Impact, sans-serif" font-weight="700" font-size="56" letter-spacing="2">GOOD</text>
    <text x="96" y="182" fill="#C92B1E" font-family="'Oswald', Impact, sans-serif" font-weight="700" font-size="56" letter-spacing="2">FELLAS</text>

    <!-- Brooklyn Midnight Street & Crimson Tail Lights -->
    <g transform="translate(150, 304)">
      <!-- Silhouette of classic 1970s sedan rear -->
      <path d="M-86 14 L-72 -18 L72 -18 L86 14 Z" fill="#1E1918" stroke="#3B312E" stroke-width="1"/>
      <rect x="-92" y="12" width="184" height="32" rx="4" fill="#231D1B" stroke="#473A36" stroke-width="1.2"/>
      <!-- Glowing crimson taillights -->
      <rect x="-82" y="20" width="40" height="11" rx="2" fill="#E82A1E"/>
      <rect x="42" y="20" width="40" height="11" rx="2" fill="#E82A1E"/>
      <!-- Glow reflections on wet road -->
      <ellipse cx="-62" cy="48" rx="34" ry="8" fill="#E82A1E" fill-opacity="0.35"/>
      <ellipse cx="62" cy="48" rx="34" ry="8" fill="#E82A1E" fill-opacity="0.35"/>
      <!-- License plate -->
      <rect x="-20" y="22" width="40" height="14" rx="1.5" fill="#F2C646"/>
      <text x="0" y="32" text-anchor="middle" fill="#141110" font-family="'IBM Plex Mono', monospace" font-weight="700" font-size="7.5">NY 1978</text>
    </g>

    <text x="150" y="382" text-anchor="middle" fill="#F2E8D5" font-family="'Oswald', sans-serif" font-size="9.5" letter-spacing="2.2">DE NIRO · LIOTTA · PESCI · BRACCO</text>
    <text x="150" y="397" text-anchor="middle" fill="#C92B1E" font-family="'IBM Plex Mono', monospace" font-size="6.8" letter-spacing="2">1990 · TWO-DISC SPECIAL EDITION</text>
  `,

  /* 13. SPIRITED AWAY (2001) */
  "spirited-away": (p) => `
    <defs>
      <linearGradient id="${p}-sky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#17243D"/>
        <stop offset="52%" stop-color="#354A69"/>
        <stop offset="78%" stop-color="#9E3934"/>
        <stop offset="100%" stop-color="#161421"/>
      </linearGradient>
    </defs>
    <rect width="300" height="420" fill="url(#${p}-sky)"/>
    <rect x="12" y="12" width="276" height="396" fill="none" stroke="#F2D28B" stroke-opacity="0.55" stroke-width="1.2"/>

    <!-- Full Spirit Moon -->
    <circle cx="150" cy="176" r="56" fill="#F7E5B5" fill-opacity="0.9"/>

    <!-- Layered Bathhouse Roof Pagoda Silhouette -->
    <g fill="#21161C">
      <path d="M98 188 Q150 164 202 188 L192 200 L108 200 Z"/>
      <rect x="114" y="200" width="72" height="36" fill="#7D2020"/>
      <!-- Warm lit bathhouse shoji windows -->
      <rect x="124" y="208" width="12" height="18" fill="#FFE28C"/>
      <rect x="144" y="208" width="12" height="18" fill="#FFE28C"/>
      <rect x="164" y="208" width="12" height="18" fill="#FFE28C"/>
      <path d="M84 236 Q150 218 216 236 L208 248 L92 248 Z"/>
    </g>

    <!-- Iconic Vermilion Arched Bridge -->
    <path d="M12 292 Q150 250 288 292 L288 312 Q150 270 12 312 Z" fill="#C92E2A"/>
    <path d="M12 282 Q150 240 288 282" fill="none" stroke="#F2D28B" stroke-width="2"/>

    <!-- Shadowy No-Face Silhouette & Glowing Lantern -->
    <g transform="translate(150, 266)">
      <path d="M-16 42 C-18 6 -15 -22 0 -28 C15 -22 18 6 16 42 Z" fill="#121017"/>
      <ellipse cx="0" cy="-12" rx="9" ry="12" fill="#F5EFE4"/>
      <rect x="-5" y="-15" width="3" height="2" rx="1" fill="#121017"/>
      <rect x="2" y="-15" width="3" height="2" rx="1" fill="#121017"/>
      <path d="M-4 -6 Q0 -4 4 -6" stroke="#121017" stroke-width="1.3" fill="none"/>
      <circle cx="-4" cy="-19" r="1.2" fill="#8E4E7D"/>
      <circle cx="4" cy="-19" r="1.2" fill="#8E4E7D"/>
    </g>

    <!-- Floating Golden Lanterns & Spirit Water Reflections -->
    <circle cx="60" cy="242" r="5" fill="#FFE07D"/>
    <circle cx="240" cy="242" r="5" fill="#FFE07D"/>
    <g stroke="#FFE07D" stroke-opacity="0.35" stroke-width="1.2">
      <line x1="120" y1="330" x2="180" y2="330"/>
      <line x1="100" y1="342" x2="200" y2="342"/>
      <line x1="130" y1="354" x2="170" y2="354"/>
    </g>

    <text x="150" y="42" text-anchor="middle" fill="#F2D28B" font-family="'IBM Plex Mono', monospace" font-size="7.5" letter-spacing="3">A FILM BY HAYAO MIYAZAKI</text>
    <text x="150" y="82" text-anchor="middle" fill="#FAF0DA" font-family="'Fraunces', Georgia, serif" font-weight="700" font-size="31" letter-spacing="2.5">SPIRITED AWAY</text>
    <text x="150" y="102" text-anchor="middle" fill="#E8A29C" font-family="'IBM Plex Mono', monospace" font-size="8" letter-spacing="4">STUDIO GHIBLI · 2001</text>

    <text x="150" y="384" text-anchor="middle" fill="#F2DEC0" font-family="'Oswald', sans-serif" font-size="9" letter-spacing="2.2">ACADEMY AWARD WINNER · BEST ANIMATED FEATURE</text>
    <text x="150" y="399" text-anchor="middle" fill="#F2D28B" font-family="'IBM Plex Mono', monospace" font-size="6.8" letter-spacing="1.8">JAPANESE &amp; ENGLISH 5.1 · 2-DISC SET</text>
  `,

  /* 14. ALIEN (1979) */
  "alien": (p) => `
    <defs>
      <radialGradient id="${p}-acid" cx="50%" cy="54%" r="44%">
        <stop offset="0%" stop-color="#D7FF96"/>
        <stop offset="35%" stop-color="#6FE34B"/>
        <stop offset="100%" stop-color="#071208" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="300" height="420" fill="#050806"/>

    <!-- Acid-green eerie aura -->
    <ellipse cx="150" cy="242" rx="108" ry="118" fill="url(#${p}-acid)" opacity="0.72"/>

    <!-- Nostromo Grid Surface -->
    <g stroke="#294D2B" stroke-opacity="0.65" stroke-width="0.9">
      <line x1="0" y1="306" x2="300" y2="306"/>
      <line x1="0" y1="322" x2="300" y2="322"/>
      <line x1="0" y1="342" x2="300" y2="342"/>
      <line x1="0" y1="366" x2="300" y2="366"/>
      <line x1="150" y1="306" x2="150" y2="420"/>
      <line x1="100" y1="306" x2="40" y2="420"/>
      <line x1="200" y1="306" x2="260" y2="420"/>
      <line x1="50" y1="306" x2="-40" y2="420"/>
      <line x1="250" y1="306" x2="340" y2="420"/>
    </g>

    <!-- Iconic Cracking Alien Egg -->
    <g transform="translate(150, 232)">
      <ellipse cx="0" cy="6" rx="46" ry="62" fill="#131F14" stroke="#5EA852" stroke-width="1.5"/>
      <!-- Glowing acid crack -->
      <path d="M-38 22 L-16 14 L-4 26 L12 10 L24 22 L40 16" fill="none" stroke="#E0FFAA" stroke-width="3"/>
      <path d="M-38 22 L-16 14 L-4 26 L12 10 L24 22 L40 16" fill="none" stroke="#7BFF4F" stroke-width="7" stroke-opacity="0.4"/>
      <!-- Organic ribs -->
      <path d="M-24 -38 Q0 -48 24 -38" fill="none" stroke="#31572E" stroke-width="1.5"/>
      <path d="M-34 -16 Q0 -26 34 -16" fill="none" stroke="#31572E" stroke-width="1.5"/>
    </g>

    <!-- Classic ultra-tracked ALIEN title -->
    <text x="150" y="90" text-anchor="middle" fill="#EFF7EC" font-family="'Oswald', sans-serif" font-weight="600" font-size="40" letter-spacing="19">ALIEN</text>

    <text x="150" y="346" text-anchor="middle" fill="#B5F59A" font-family="'IBM Plex Mono', monospace" font-size="7.5" letter-spacing="2.2">IN SPACE NO ONE CAN HEAR YOU SCREAM.</text>
    <text x="150" y="382" text-anchor="middle" fill="#D5E3D2" font-family="'Oswald', sans-serif" font-size="9" letter-spacing="2.2">SIGOURNEY WEAVER · TOM SKERRITT · JOHN HURT</text>
    <text x="150" y="397" text-anchor="middle" fill="#63A857" font-family="'IBM Plex Mono', monospace" font-size="6.8" letter-spacing="2">RIDLEY SCOTT · 1979 · DIRECTOR'S CUT</text>
  `,

  /* 15. THE SHINING (1980) */
  "the-shining": (p) => `
    <defs>
      <!-- Iconic Overlook Hotel Hexagon Carpet Pattern -->
      <pattern id="${p}-carpet" width="52" height="60" patternUnits="userSpaceOnUse">
        <rect width="52" height="60" fill="#CC4D1E"/>
        <polygon points="26,2 48,15 48,41 26,54 4,41 4,15" fill="none" stroke="#52140E" stroke-width="5"/>
        <polygon points="26,12 38,19 38,37 26,44 14,37 14,19" fill="#8C1D14" stroke="#E58B24" stroke-width="3"/>
      </pattern>
    </defs>
    <rect width="300" height="420" fill="url(#${p}-carpet)"/>
    <!-- Dark vignette frame for clarity -->
    <rect x="18" y="18" width="264" height="384" fill="#170E0C" fill-opacity="0.86" stroke="#E58B24" stroke-width="2"/>

    <!-- Top carpet strip peek -->
    <rect x="28" y="28" width="244" height="24" fill="url(#${p}-carpet)" stroke="#E58B24" stroke-width="1"/>

    <text x="150" y="76" text-anchor="middle" fill="#E89A3C" font-family="'IBM Plex Mono', monospace" font-size="7.5" letter-spacing="3.5">A MASTERPIECE OF MODERN HORROR</text>
    <text x="150" y="114" text-anchor="middle" fill="#F5E6CA" font-family="'Oswald', Impact, sans-serif" font-weight="700" font-size="14" letter-spacing="8">THE</text>
    <text x="150" y="158" text-anchor="middle" fill="#F5E6CA" font-family="'Oswald', Impact, sans-serif" font-weight="700" font-size="46" letter-spacing="4">SHINING</text>

    <!-- Iconic Overlook Hotel Room 237 Brass Key Fob -->
    <g transform="translate(150, 256)">
      <circle cx="0" cy="-58" r="10" fill="none" stroke="#E5B65C" stroke-width="3"/>
      <polygon points="0,-48 36,-10 0,62 -36,-10" fill="#B8291E" stroke="#E5B65C" stroke-width="2.5"/>
      <polygon points="0,-40 28,-10 0,52 -28,-10" fill="none" stroke="#E5B65C" stroke-opacity="0.5" stroke-width="1"/>
      <text x="0" y="-12" text-anchor="middle" fill="#F7DF9C" font-family="'IBM Plex Mono', monospace" font-size="6.5" letter-spacing="1.4">OVERLOOK</text>
      <text x="0" y="0" text-anchor="middle" fill="#F7DF9C" font-family="'IBM Plex Mono', monospace" font-size="6.5" letter-spacing="1.4">HOTEL</text>
      <text x="0" y="22" text-anchor="middle" fill="#FFF3D1" font-family="'Oswald', sans-serif" font-weight="700" font-size="22" letter-spacing="2">237</text>
      <text x="0" y="34" text-anchor="middle" fill="#F7DF9C" font-family="'IBM Plex Mono', monospace" font-size="5.5" letter-spacing="1">ROOM</text>
    </g>

    <text x="150" y="352" text-anchor="middle" fill="#E89A3C" font-family="'IBM Plex Mono', monospace" font-size="7.5" letter-spacing="2.2">STANLEY KUBRICK'S</text>
    <text x="150" y="376" text-anchor="middle" fill="#F5E6CA" font-family="'Oswald', sans-serif" font-size="9.5" letter-spacing="2.2">JACK NICHOLSON · SHELLEY DUVALL</text>
    <text x="150" y="391" text-anchor="middle" fill="#B86B43" font-family="'IBM Plex Mono', monospace" font-size="6.8" letter-spacing="1.8">1980 · 2-DISC SPECIAL EDITION</text>
  `,

  /* 16. TAXI DRIVER (1976) */
  "taxi-driver": (p) => `
    <defs>
      <linearGradient id="${p}-night" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#0B0D14"/>
        <stop offset="55%" stop-color="#1E1826"/>
        <stop offset="100%" stop-color="#140D0B"/>
      </linearGradient>
      <radialGradient id="${p}-cabglow" cx="50%" cy="54%" r="48%">
        <stop offset="0%" stop-color="#FFE05C" stop-opacity="0.72"/>
        <stop offset="55%" stop-color="#E58B1E" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#0B0D14" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="300" height="420" fill="url(#${p}-night)"/>
    <circle cx="150" cy="230" r="118" fill="url(#${p}-cabglow)"/>

    <!-- NYC Checker Cab Top & Bottom Trim -->
    <g transform="translate(0, 14)">
      ${Array.from({ length: 15 }, (_, i) => `
        <rect x="${i * 20}" y="0" width="10" height="10" fill="#F0BE26"/>
        <rect x="${i * 20 + 10}" y="10" width="10" height="10" fill="#F0BE26"/>
      `).join("")}
    </g>

    <!-- Rainy street steam & neon reflections -->
    <ellipse cx="80" cy="292" rx="68" ry="18" fill="#D93664" fill-opacity="0.24"/>
    <ellipse cx="220" cy="296" rx="68" ry="18" fill="#32B8C9" fill-opacity="0.24"/>

    <!-- Glowing NYC Checker Taxi Roof Light -->
    <g transform="translate(150, 232)">
      <!-- Cab windshield roof silhouette -->
      <path d="M-96 66 L-72 22 L72 22 L96 66 Z" fill="#171412" stroke="#F0BE26" stroke-width="2"/>
      <!-- Glowing TAXI sign -->
      <path d="M-54 22 L-46 -18 L46 -18 L54 22 Z" fill="#F5C736" stroke="#141210" stroke-width="2.5"/>
      <text x="0" y="10" text-anchor="middle" fill="#141210" font-family="'Oswald', Impact, sans-serif" font-weight="700" font-size="26" letter-spacing="4">TAXI</text>
      <!-- Yellow hood headlights -->
      <circle cx="-64" cy="54" r="10" fill="#FFF2A8"/>
      <circle cx="64" cy="54" r="10" fill="#FFF2A8"/>
    </g>

    <text x="150" y="64" text-anchor="middle" fill="#F0BE26" font-family="'IBM Plex Mono', monospace" font-size="7.5" letter-spacing="3">ON EVERY STREET IN EVERY CITY...</text>
    <text x="150" y="114" text-anchor="middle" fill="#F5C736" font-family="'Oswald', Impact, sans-serif" font-weight="700" font-size="50" letter-spacing="4">TAXI</text>
    <text x="150" y="156" text-anchor="middle" fill="#F7EFE0" font-family="'Oswald', Impact, sans-serif" font-weight="700" font-size="42" letter-spacing="6">DRIVER</text>

    <text x="150" y="362" text-anchor="middle" fill="#F0BE26" font-family="'IBM Plex Mono', monospace" font-size="7.5" letter-spacing="2">NEW YORK CITY · 1976</text>
    <text x="150" y="384" text-anchor="middle" fill="#F2E9D8" font-family="'Oswald', sans-serif" font-size="9.5" letter-spacing="2.2">ROBERT DE NIRO · JODIE FOSTER · HARVEY KEITEL</text>
    <text x="150" y="399" text-anchor="middle" fill="#9E9484" font-family="'IBM Plex Mono', monospace" font-size="6.8" letter-spacing="2">MARTIN SCORSESE · BERNARD HERRMANN</text>
  `,

  /* 17. FORREST GUMP (1994) */
  "forrest-gump": (p) => `
    <defs>
      <linearGradient id="${p}-sky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#EDE6D6"/>
        <stop offset="68%" stop-color="#D7E5EE"/>
        <stop offset="100%" stop-color="#B9D0E0"/>
      </linearGradient>
    </defs>
    <rect width="300" height="420" fill="url(#${p}-sky)"/>
    <rect x="14" y="14" width="272" height="392" fill="none" stroke="#28496B" stroke-opacity="0.35" stroke-width="1.2"/>

    <text x="150" y="42" text-anchor="middle" fill="#28496B" font-family="'IBM Plex Mono', monospace" font-size="7.5" letter-spacing="2.8">LIFE IS LIKE A BOX OF CHOCOLATES</text>
    <text x="150" y="88" text-anchor="middle" fill="#1D3652" font-family="'Fraunces', Georgia, serif" font-weight="700" font-size="34" letter-spacing="2">FORREST</text>
    <text x="150" y="126" text-anchor="middle" fill="#C43427" font-family="'Fraunces', Georgia, serif" font-weight="700" font-size="38" letter-spacing="4">GUMP</text>

    <!-- Drifting wind path -->
    <path d="M90 146 C175 164 102 212 182 238 C215 248 164 276 146 286" fill="none" stroke="#28496B" stroke-opacity="0.28" stroke-dasharray="4 4" stroke-width="1.4"/>

    <!-- Floating White Feather -->
    <g transform="translate(154, 212) rotate(-26)">
      <path d="M-46 6 C-22 -18 24 -22 50 -4 C28 16 -18 18 -46 6 Z" fill="#FFFFFF" stroke="#8CA6BD" stroke-width="1.2"/>
      <path d="M-54 10 Q0 0 48 -4" fill="none" stroke="#53728F" stroke-width="1.4"/>
      <line x1="-18" y1="3" x2="-8" y2="-10" stroke="#A6BDD1" stroke-width="0.9"/>
      <line x1="6" y1="0" x2="18" y2="-12" stroke="#A6BDD1" stroke-width="0.9"/>
      <line x1="-10" y1="6" x2="2" y2="14" stroke="#A6BDD1" stroke-width="0.9"/>
    </g>

    <!-- Iconic Savannah Park Bench & Chocolate Box -->
    <g transform="translate(150, 312)">
      <rect x="-86" y="-20" width="172" height="9" rx="2" fill="#5A3F2B"/>
      <rect x="-86" y="-6" width="172" height="9" rx="2" fill="#6E4E35"/>
      <rect x="-92" y="10" width="184" height="10" rx="2" fill="#4A3222"/>
      <rect x="-72" y="20" width="7" height="24" fill="#292420"/>
      <rect x="65" y="20" width="7" height="24" fill="#292420"/>
      <!-- Little white chocolate box with ribbon on bench -->
      <rect x="26" y="-2" width="28" height="12" rx="1" fill="#FFFDF8" stroke="#C43427" stroke-width="1.2"/>
      <line x1="40" y1="-2" x2="40" y2="10" stroke="#C43427" stroke-width="1.5"/>
    </g>

    <text x="150" y="380" text-anchor="middle" fill="#1D3652" font-family="'Oswald', sans-serif" font-size="9.5" letter-spacing="2.2">TOM HANKS · ROBIN WRIGHT · GARY SINISE</text>
    <text x="150" y="396" text-anchor="middle" fill="#5A728A" font-family="'IBM Plex Mono', monospace" font-size="6.8" letter-spacing="2">ROBERT ZEMECKIS · 1994 · PARAMOUNT</text>
  `,

  /* 18. LORD OF THE RINGS: FELLOWSHIP OF THE RING (2001) */
  "lotr-fellowship": (p) => `
    <defs>
      <radialGradient id="${p}-ringglow" cx="50%" cy="46%" r="48%">
        <stop offset="0%" stop-color="#FFE496" stop-opacity="0.45"/>
        <stop offset="60%" stop-color="#9E621C" stop-opacity="0.16"/>
        <stop offset="100%" stop-color="#0E1C15" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${p}-gold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FFF0A8"/>
        <stop offset="48%" stop-color="#E3AF42"/>
        <stop offset="100%" stop-color="#996418"/>
      </linearGradient>
    </defs>
    <!-- Signature Extended Edition Forest-Green Archival Leather Bookplate -->
    <rect width="300" height="420" fill="#13261C"/>
    <rect x="12" y="12" width="276" height="396" fill="none" stroke="#D9AE52" stroke-width="1.8"/>
    <rect x="18" y="18" width="264" height="384" fill="none" stroke="#D9AE52" stroke-opacity="0.45" stroke-width="0.9"/>

    <circle cx="150" cy="205" r="115" fill="url(#${p}-ringglow)"/>

    <!-- The One Ring -->
    <g transform="translate(150, 206)">
      <circle r="54" fill="none" stroke="url(#${p}-gold)" stroke-width="14"/>
      <circle r="54" fill="none" stroke="#FFF4BE" stroke-opacity="0.55" stroke-dasharray="12 6 4 6" stroke-width="1.5"/>
      <circle r="61" fill="none" stroke="#7A4C0E" stroke-width="1"/>
      <circle r="47" fill="none" stroke="#7A4C0E" stroke-width="1"/>
    </g>

    <!-- Misty Mountains Silhouette & 9 Fellowship Silhouettes -->
    <path d="M18 338 L62 288 L104 316 L150 276 L196 314 L244 282 L282 332 L282 402 L18 402 Z" fill="#0A140F"/>
    <g fill="#E8C066">
      <circle cx="114" cy="312" r="1.6"/><circle cx="123" cy="308" r="1.7"/><circle cx="132" cy="305" r="1.5"/>
      <circle cx="141" cy="303" r="1.8"/><circle cx="150" cy="300" r="1.9"/><circle cx="159" cy="303" r="1.6"/>
      <circle cx="168" cy="306" r="1.7"/><circle cx="177" cy="309" r="1.5"/><circle cx="186" cy="313" r="1.6"/>
    </g>

    <text x="150" y="46" text-anchor="middle" fill="#D9AE52" font-family="'IBM Plex Mono', monospace" font-size="7" letter-spacing="3">THE LORD OF THE RINGS</text>
    <text x="150" y="82" text-anchor="middle" fill="#F5E3B3" font-family="'Fraunces', Georgia, serif" font-weight="700" font-size="25" letter-spacing="2">THE FELLOWSHIP</text>
    <text x="150" y="106" text-anchor="middle" fill="#D9AE52" font-family="'Fraunces', Georgia, serif" font-size="16" letter-spacing="4">OF THE RING</text>

    <text x="150" y="358" text-anchor="middle" fill="#E8C066" font-family="'IBM Plex Mono', monospace" font-size="7.5" letter-spacing="2.4">4-DISC EXTENDED EDITION</text>
    <text x="150" y="380" text-anchor="middle" fill="#E8DEC6" font-family="'Oswald', sans-serif" font-size="9" letter-spacing="2">WOOD · McKELLEN · MORTENSEN · ASTIN</text>
    <text x="150" y="395" text-anchor="middle" fill="#9BB5A4" font-family="'IBM Plex Mono', monospace" font-size="6.8" letter-spacing="1.8">PETER JACKSON · 2001 · 208 MIN</text>
  `,

  /* 19. JAWS (1975) */
  "jaws": (p) => `
    <defs>
      <linearGradient id="${p}-sea" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#22577A"/>
        <stop offset="55%" stop-color="#11314A"/>
        <stop offset="100%" stop-color="#071624"/>
      </linearGradient>
    </defs>
    <!-- Parchment Sky Top -->
    <rect width="300" height="172" fill="#F2EAD8"/>
    <!-- Deep Atlantic Ocean Bottom -->
    <rect y="172" width="300" height="248" fill="url(#${p}-sea)"/>

    <!-- Bold Iconic Vermilion JAWS Title -->
    <text x="150" y="96" text-anchor="middle" fill="#CF2B1E" font-family="'Oswald', Impact, sans-serif" font-weight="700" font-size="78" letter-spacing="8">JAWS</text>
    <text x="150" y="118" text-anchor="middle" fill="#142B3D" font-family="'IBM Plex Mono', monospace" font-size="7.5" font-weight="700" letter-spacing="2.4">A STEVEN SPIELBERG FILM · 1975</text>

    <!-- Surface Wave Line -->
    <path d="M0 172 Q38 164 75 172 T150 172 T225 172 T300 172 L300 184 L0 184 Z" fill="#3B7EA1"/>
    <!-- Tiny surface swimmer silhouette -->
    <ellipse cx="150" cy="169" rx="14" ry="3.2" fill="#142433"/>

    <!-- Ascending Colossal Great White Shark Silhouette -->
    <g transform="translate(150, 312)">
      <!-- Shark outer body -->
      <path d="M0 -116 C38 -76 62 -16 74 78 L-74 78 C-62 -16 -38 -76 0 -116 Z" fill="#1D394F" stroke="#538CB0" stroke-width="1.4"/>
      <!-- Pectoral fins -->
      <path d="M-54 10 L-108 56 L-64 48 Z" fill="#152B3D"/>
      <path d="M54 10 L108 56 L64 48 Z" fill="#152B3D"/>
      <!-- White underside belly -->
      <path d="M0 -84 C26 -54 44 -2 48 78 L-48 78 C-44 -2 -26 -54 0 -84 Z" fill="#E6EEF2"/>
      <!-- Open Crimson Jaws -->
      <path d="M-34 -34 Q0 -76 34 -34 Q0 -14 -34 -34 Z" fill="#A61D17"/>
      <!-- Razor Teeth -->
      <polygon points="-28,-36 -22,-44 -17,-37 -10,-48 -4,-39 0,-50 4,-39 10,-48 17,-37 22,-44 28,-36" fill="#FFFFFF"/>
      <!-- Dark eyes -->
      <circle cx="-30" cy="-66" r="2.8" fill="#09131C"/>
      <circle cx="30" cy="-66" r="2.8" fill="#09131C"/>
    </g>

    <text x="150" y="382" text-anchor="middle" fill="#F2EAD8" font-family="'Oswald', sans-serif" font-size="9.5" letter-spacing="2.2">SCHEIDER · SHAW · DREYFUSS</text>
    <text x="150" y="397" text-anchor="middle" fill="#89B6D4" font-family="'IBM Plex Mono', monospace" font-size="6.8" letter-spacing="2">AMITY ISLAND · 25TH ANNIVERSARY</text>
  `,

  /* 20. CASABLANCA (1942) */
  "casablanca": (p) => `
    <defs>
      <linearGradient id="${p}-noir" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#1E1B18"/>
        <stop offset="52%" stop-color="#363029"/>
        <stop offset="100%" stop-color="#12100E"/>
      </linearGradient>
    </defs>
    <rect width="300" height="420" fill="url(#${p}-noir)"/>

    <!-- Art Deco Double Frame -->
    <rect x="14" y="14" width="272" height="392" fill="none" stroke="#E8DBBE" stroke-width="1.5"/>
    <rect x="20" y="20" width="260" height="380" fill="none" stroke="#C9A862" stroke-opacity="0.55" stroke-width="0.9"/>

    <!-- Crossing Airport Searchlights in the Fog -->
    <polygon points="20,398 190,115 245,115 62,398" fill="#F7EFE0" fill-opacity="0.1"/>
    <polygon points="280,398 110,115 55,115 238,398" fill="#F7EFE0" fill-opacity="0.1"/>

    <!-- Vintage Venetian Blind Noir Stripes -->
    <g fill="#0D0B0A" fill-opacity="0.22">
      ${[134,152,170,188,206,224].map(y => `<rect x="20" y="${y}" width="260" height="7"/>`).join("")}
    </g>

    <!-- Lockheed Plane Silhouette on Foggy Runway -->
    <g transform="translate(150, 214)">
      <ellipse cx="0" cy="0" rx="18" ry="12" fill="#171412"/>
      <rect x="-88" y="-3" width="176" height="6" rx="3" fill="#171412"/>
      <polygon points="0,-24 -6,0 6,0" fill="#171412"/>
      <!-- Twin spinning propellers -->
      <circle cx="-38" cy="2" r="14" fill="none" stroke="#F4E8D0" stroke-opacity="0.45" stroke-width="1.4"/>
      <circle cx="38" cy="2" r="14" fill="none" stroke="#F4E8D0" stroke-opacity="0.45" stroke-width="1.4"/>
    </g>

    <!-- Rick's Fedora & Trenchcoat Noir Silhouette -->
    <g transform="translate(150, 314)" fill="#0D0B0A">
      <ellipse cx="0" cy="-22" rx="34" ry="6"/>
      <path d="M-20 -22 C-18 -42 18 -42 20 -22 Z"/>
      <path d="M-48 44 L-30 -6 L30 -6 L48 44 Z"/>
      <path d="M-12 -6 L0 12 L12 -6" fill="none" stroke="#E8DBBE" stroke-opacity="0.35" stroke-width="1.5"/>
    </g>

    <!-- Art Deco Typography -->
    <text x="150" y="44" text-anchor="middle" fill="#D4B26A" font-family="'IBM Plex Mono', monospace" font-size="7.5" letter-spacing="3.5">RICK'S CAFÉ AMÉRICAIN</text>
    <text x="150" y="88" text-anchor="middle" fill="#F5EBDA" font-family="'Fraunces', Georgia, serif" font-weight="700" font-size="34" letter-spacing="3">CASABLANCA</text>
    <line x1="58" y1="100" x2="242" y2="100" stroke="#D4B26A" stroke-width="1"/>
    <text x="150" y="116" text-anchor="middle" fill="#E6DAC2" font-family="'IBM Plex Mono', monospace" font-size="7.5" letter-spacing="2.8">WE'LL ALWAYS HAVE PARIS</text>

    <text x="150" y="378" text-anchor="middle" fill="#F2E8D5" font-family="'Oswald', sans-serif" font-size="9.5" letter-spacing="2.2">HUMPHREY BOGART · INGRID BERGMAN</text>
    <text x="150" y="394" text-anchor="middle" fill="#C9A862" font-family="'IBM Plex Mono', monospace" font-size="6.8" letter-spacing="2">1942 · ACADEMY AWARD BEST PICTURE</text>
  `
};
