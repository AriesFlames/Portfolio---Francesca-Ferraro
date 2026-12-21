// ==========================================================
// 1. OROLOGIO
// ==========================================================
function updateClock() {
  const el = document.getElementById('os-clock');
  if (!el) return;
  el.textContent = new Date().toLocaleTimeString('it-IT');
}

updateClock();                    // lo mostra subito
setInterval(updateClock, 1000);   // poi lo aggiorna ogni 1000 ms


// ==========================================================
// 2. TOAST (messaggio temporaneo)
// ==========================================================
let toastTimeout;

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(toastTimeout);     // se ce n'era uno in corso, annulla il vecchio timer
  toastTimeout = setTimeout(() => toast.classList.add('hidden'), 2400);
}

// ==========================================================
// DATI E STATO DEL MAZZO
// ==========================================================
const SWATCHES = [
  { hex: '#f3d6b8', label: 'BG',  text: '#241712' },
  { hex: '#e47a78', label: 'CRL', text: '#ffffff' },
  { hex: '#e6c678', label: 'GLD', text: '#241712' },
  { hex: '#241712', label: 'INK', text: '#ffffff' }
];

const TOOLS = [
  { abbr: 'Ai', name: 'Illustrator', desc: 'Vector &amp; Brand' },
  { abbr: 'Id', name: 'InDesign',    desc: 'Editorial &amp; Print' },
  { abbr: 'Ps', name: 'Photoshop',   desc: 'Paint &amp; Compositing' },
  { abbr: 'Pr', name: 'Premiere',    desc: 'Edit &amp; Rhythm' },
  { abbr: '3D', name: 'Blender',     desc: '2D/3D &amp; Shader' },
  { abbr: 'Fg', name: 'Figma',       desc: 'UI &amp; Systems' }
];

const EMAIL = 'francescaferraro.3103@gmail.com';
const FORM_ENDPOINT = 'https://formspree.io/f/https://formspree.io/f/mqpbyyov';

const CONTACTS = [
  { label: 'EMAIL',      value: EMAIL,                                                      href: `mailto:${EMAIL}` },
  { label: 'LINKEDIN',   value: 'https://www.linkedin.com/in/francesca-ferraro-8a57513b9/', href: 'https://www.linkedin.com/in/francesca-ferraro-8a57513b9/' },
  { label: 'ARTSTATION', value: 'https://ariesflames31.artstation.com/',                    href: 'https://ariesflames31.artstation.com/' },
  { label: 'YOUTUBE',    value: 'https://www.youtube.com/@AriesFlames31',                   href: 'https://www.youtube.com/@AriesFlames31' },
  { label: 'GITHUB',     value: 'https://github.com/AriesFlames',                           href: 'https://github.com/AriesFlames' }
];

const PROJECTS = [
  {
    id: 'animazione',
    category: 'ANIMAZIONE',
    group: '2d3d',
    title: 'The Synthetis of Aether',
    year: '2025',
    tools: ['Blender', 'Adobe Premiere Pro', '2D/3D Mixed'],
    color: '#2d1c16',
    accent: '#e6c678',
    icon: '✦',
    viewer: 'Video Player',
    summary: "Animazione legata alla mia tesi sull'alchimia e sull'Etere come quinto elemento, in otto sequenze.",
    description: "Un'animazione digitale mista 2D/3D, creata in Blender e montata in Adobe Premiere Pro, legata alla mia tesi sull'alchimia e sull'Etere come quinto elemento.",
    cover: 'media/animazione/cover.jpg',
    media: [
    { type: 'youtube', id: 'RD5K5VJzzFU', alt: 'The Synthetis of Aether, animazione completa' },
    { type: 'image', src: 'media/animazione/frame-02.jpg', alt: 'still della ripresa' },
    { type: 'image', src: 'media/animazione/frame-03.jpg', alt: 'still della ripresa' },
    { type: 'image', src: 'media/animazione/frame-04.jpg', alt: 'still della ripresa' },
    { type: 'image', src: 'media/animazione/frame-05.png', alt: 'still della ripresa' },
    { type: 'image', src: 'media/animazione/frame-06.jpg', alt: 'still della ripresa' },
    { type: 'image', src: 'media/animazione/cover.jpg', alt: 'still della ripresa' },
    { type: 'image', src: 'media/animazione/frame-07.jpg', alt: 'still della ripresa' },
    { type: 'image', src: 'media/animazione/frame-08.png', alt: 'still della ripresa' },
    { type: 'image', src: 'media/animazione/frame-09.jpg', alt: 'still della ripresa' },
    { type: 'image', src: 'media/animazione/frame-10.jpg', alt: 'still della ripresa' },
    { type: 'image', src: 'media/animazione/frame-11.jpg', alt: 'still della ripresa' },
    ]
  },
  {
    id: 'graphic-design',
    category: 'GRAPHIC DESIGN',
    group: 'print',
    title: 'Studi di Graphic Design',
    year: '2017–2022',
    tools: ['Illustrator', 'InDesign', 'Photoshop', 'Stampa'],
    color: '#e9a384',
    accent: '#241712',
    icon: '◈',
    viewer: 'Photo Viewer',
    summary: "Progetti di manuali di brand identity, poster, packaging ed editoria.",
    description: 'Una selezione di lavori di graphic design tra editorial design, brand identity, packaging e stampa.',
    cover: 'media/graphic-design/cover.jpg',
    media: [
    { type: 'image', src: 'media/graphic-design/cover.jpg', alt: 'esercizio di grafica aziendale e commerciale' },
    { type: 'image', src: 'media/graphic-design/frame-02.jpg', alt: 'esercizio di grafica aziendale e commerciale' },
    { type: 'image', src: 'media/graphic-design/frame-03.jpg', alt: 'esercizio di grafica aziendale e commerciale' },
    { type: 'image', src: 'media/graphic-design/frame-04.jpg', alt: 'esercizio di grafica aziendale e commerciale' },
    { type: 'image', src: 'media/graphic-design/frame-05.jpg', alt: 'esercizio di grafica aziendale e commerciale' },
    { type: 'image', src: 'media/graphic-design/frame-06.jpg', alt: 'esercizio di grafica aziendale e commerciale' },
    { type: 'image', src: 'media/graphic-design/frame-07.jpg', alt: 'esercizio di grafica aziendale e commerciale' },
    { type: 'image', src: 'media/graphic-design/frame-08.jpg', alt: 'esercizio di grafica aziendale e commerciale' },
    { type: 'image', src: 'media/graphic-design/frame-09.jpg', alt: 'esercizio di grafica aziendale e commerciale' },
    { type: 'image', src: 'media/graphic-design/frame-10.jpeg', alt: 'esercizio di grafica aziendale e commerciale' },
    { type: 'image', src: 'media/graphic-design/frame-11.jpg', alt: 'esercizio di grafica aziendale e commerciale' },
    { type: 'image', src: 'media/graphic-design/frame-12.jpg', alt: 'esercizio di grafica aziendale e commerciale' },
    { type: 'image', src: 'media/graphic-design/frame-13.jpg', alt: 'esercizio di grafica aziendale e commerciale' },
    { type: 'image', src: 'media/graphic-design/frame-14.jpg', alt: 'esercizio di grafica aziendale e commerciale' },
    ]
  },
  {
    id: '3d-illustrazione',
    category: '3D ILLUSTRAZIONE',
    group: '2d3d',
    title: 'Alchemy and Others',
    year: '2024–2025',
    tools: ['Blender', '3D Modeling', 'Look-Development'],
    color: '#2e1630',
    accent: '#6ee7d8',
    icon: '❖',
    viewer: 'Photo Viewer',
    scanlines: true,
    summary: 'La «Grande Opera» attraverso i quattro elementi, in un render olografico con estetica UI rétro pixel, e vari progetti di modellazione 3D libera.',
    description: 'Un progetto alchemico che esplora la trasformazione e la «Grande Opera» in un render olografico 3D.',
    cover: 'media/3d-illustrazione/cover.jpg',
    media: [
    { type: 'image', src: 'media/3d-illustrazione/frame-02.jpg', alt: 'render olografico di un cerchio alchemico con i quattro elementi, versione 1' },
    { type: 'image', src: 'media/3d-illustrazione/frame-03.jpg', alt: 'render olografico di un cerchio alchemico con i quattro elementi, versione 2' },
    { type: 'image', src: 'media/3d-illustrazione/frame-04.jpg', alt: 'render elemento acqua' },
    { type: 'image', src: 'media/3d-illustrazione/frame-05.jpg', alt: 'render elemento aria' },
    { type: 'image', src: 'media/3d-illustrazione/frame-06.jpg', alt: 'render elemento fuoco' },
    { type: 'image', src: 'media/3d-illustrazione/frame-07.jpg', alt: 'render elemento terra' },
    { type: 'image', src: 'media/3d-illustrazione/frame-08.jpg', alt: 'render dei quattro elementi' },
    { type: 'image', src: 'media/3d-illustrazione/frame-09.jpg', alt: 'render dei quattro elementi con il cerchio alchemico' },
    { type: 'image', src: 'media/3d-illustrazione/frame-10.jpg', alt: 'render di un omino lego femmina' },
    { type: 'image', src: 'media/3d-illustrazione/frame-11.jpg', alt: 'render del Planet Express, astronave di Futurama' },
    { type: 'image', src: 'media/3d-illustrazione/frame-12.jpg', alt: 'render di Jiji, il gatto nero dello studio Ghibli' },
    { type: 'image', src: 'media/3d-illustrazione/frame-13.jpg', alt: 'Render dei 7 BT21, personaggi legati ai membri dei BTS' },
    { type: 'image', src: 'media/3d-illustrazione/cover.jpg', alt: 'Modellazione di Bamgeut, personaggio legato a Beomgyu dei Tomorrow by Together' },
    ]
  },
  {
    id: '2d-illustrazione',
    category: '2D ILLUSTRAZIONE',
    group: '2d3d',
    title: "L'Erede di Caterina Mansani",
    year: '2023–in progress',
    tools: ['Digital Illustration', 'Character Art', 'Publishing'],
    color: '#182438',
    accent: '#f6e3d0',
    icon: '☾',
    viewer: 'Photo Viewer',
    summary: "Illustrazioni e sfondi d'atmosfera per i capitoli del romanzo e per la sua guida ufficiale.",
    description: 'Illustrazioni, ritratti e motivi simbolici per i capitoli e la guida ufficiale del romanzo.',
    cover: 'media/2d-illustrazione/cover.jpg',
    media: [
    { type: 'image', src: 'media/2d-illustrazione/frame-02.jpg', alt: 'sfondo del capitolo' },
    { type: 'image', src: 'media/2d-illustrazione/frame-03.jpg', alt: 'sfondo del capitolo' },
    { type: 'image', src: 'media/2d-illustrazione/frame-04.jpg', alt: 'sfondo del capitolo' },
    { type: 'image', src: 'media/2d-illustrazione/frame-05.jpg', alt: 'sfondo del capitolo' },
    { type: 'image', src: 'media/2d-illustrazione/frame-06.jpg', alt: 'sfondo del capitolo' },
    { type: 'image', src: 'media/2d-illustrazione/frame-07.jpg', alt: 'sfondo del capitolo' },
    { type: 'image', src: 'media/2d-illustrazione/frame-08.jpg', alt: 'sfondo del capitolo' },
    { type: 'image', src: 'media/2d-illustrazione/frame-09.jpg', alt: 'sfondo del capitolo' },
    { type: 'image', src: 'media/2d-illustrazione/frame-10.jpg', alt: 'sfondo del capitolo' },
    { type: 'image', src: 'media/2d-illustrazione/frame-11.jpg', alt: 'sfondo del capitolo' },
    { type: 'image', src: 'media/2d-illustrazione/frame-12.jpg', alt: 'ritratto coppia principale' },
    { type: 'image', src: 'media/2d-illustrazione/frame-13.jpg', alt: 'ritratto coppia secondaria' },
    { type: 'image', src: 'media/2d-illustrazione/frame-14.jpg', alt: 'illustrazione per la guida ufficiale del libro' },
    { type: 'image', src: 'media/2d-illustrazione/frame-15.jpg', alt: 'illustrazione per la guida ufficiale del libro' },
    { type: 'image', src: 'media/2d-illustrazione/frame-16.jpg', alt: 'illustrazione per la guida ufficiale del libro' },
    { type: 'image', src: 'media/2d-illustrazione/frame-17.jpg', alt: 'illustrazione per la guida ufficiale del libro' },
    { type: 'image', src: 'media/2d-illustrazione/frame-18.jpg', alt: 'illustrazione per la guida ufficiale del libro' },
    { type: 'image', src: 'media/2d-illustrazione/frame-19.jpg', alt: 'illustrazione per la guida ufficiale del libro' },
    { type: 'image', src: 'media/2d-illustrazione/frame-20.jpg', alt: 'illustrazione per la guida ufficiale del libro' },
    { type: 'image', src: 'media/2d-illustrazione/frame-21.jpg', alt: 'illustrazione per la guida ufficiale del libro' },
    ]
  },
  {
    id: 'fotografia',
    category: 'FOTOGRAFIA',
    group: 'video',
    title: 'Orgoglio',
    year: '2024',
    tools: ['Fotografia', 'Color Grading', 'Concept Series'],
    color: '#2d4537',
    accent: '#e6c678',
    icon: '◉',
    viewer: 'Photo Viewer',
    summary: "Scene all'aperto tra torrenti, cascate, tralicci elettrici e cieli aperti.",
    description: 'Serie fotografica concettuale sul contrasto tra natura selvaggia e tracce urbane.',
    cover: 'media/fotografia/cover.jpg',
    media: [
    { type: 'image', src: 'media/fotografia/frame-02.jpg', alt: 'ritratto naturalistico' },
    { type: 'image', src: 'media/fotografia/frame-03.jpg', alt: 'ritratto naturalistico' },
    { type: 'image', src: 'media/fotografia/frame-04.jpg', alt: 'ritratto naturalistico' },
    { type: 'image', src: 'media/fotografia/frame-05.jpg', alt: 'ritratto naturalistico' },
    { type: 'image', src: 'media/fotografia/frame-06.jpg', alt: 'ritratto naturalistico' },
    { type: 'image', src: 'media/fotografia/frame-07.jpg', alt: 'ritratto naturalistico' },
    { type: 'image', src: 'media/fotografia/frame-08.jpg', alt: 'ritratto naturalistico' },
    { type: 'image', src: 'media/fotografia/frame-09.jpg', alt: 'ritratto naturalistico' },
    { type: 'image', src: 'media/fotografia/frame-10.jpg', alt: 'ritratto naturalistico' },
    { type: 'image', src: 'media/fotografia/cover.jpg', alt: 'ritratto naturalistico' },
    ]
  },
  {
    id: 'videografia',
    category: 'VIDEOGRAFIA',
    group: 'video',
    title: 'Dødedansen',
    year: '2025',
    tools: ['Videografia', 'B&amp;W High Contrast', 'Regia &amp; Montaggio'],
    color: '#121212',
    accent: '#ffffff',
    icon: '☩',
    viewer: 'Video Player',
    summary: 'Cinematografia cruda ad alto contrasto, figure mascherate e fili intrecciati in spazi boschivi.',
    description: 'Corto sperimentale monocromatico ad alto contrasto, tra vuoti scuri e boschi intrecciati.',
    cover: 'media/videografia/cover.jpeg',
    media: [
    { type: 'youtube', id: 'IqAj_2QSupg', alt: 'Dødedansen, video completo' },
    { type: 'image', src: 'media/videografia/frame-02.jpeg', alt: 'still della ripresa' },
    { type: 'image', src: 'media/videografia/frame-03.jpeg', alt: 'still della ripresa' },
    { type: 'image', src: 'media/videografia/frame-04.jpeg', alt: 'still della ripresa' },
    { type: 'image', src: 'media/videografia/frame-05.jpeg', alt: 'still della ripresa' },
    { type: 'image', src: 'media/videografia/frame-06.jpeg', alt: 'still della ripresa' },
    { type: 'image', src: 'media/videografia/frame-07.jpeg', alt: 'still della ripresa' },
    { type: 'image', src: 'media/videografia/cover.jpeg', alt: 'still della ripresa' },
    { type: 'image', src: 'media/videografia/frame-08.jpeg', alt: 'still della ripresa' },
    { type: 'image', src: 'media/videografia/frame-09.jpeg', alt: 'still della ripresa' },
    { type: 'image', src: 'media/videografia/frame-10.jpeg', alt: 'still della ripresa' },
    ]
  }
];

const GROUPS = [
  { id: 'print', label: '01 · PRINT' },
  { id: '2d3d',  label: '02 · 2D/3D' },
  { id: 'video', label: '03 · VIDEO/PHOTO' }
];

// Quale categoria è selezionata nei filtri
let currentFilter = 'all';

// L'unica "fonte di verità": l'interfaccia si adatta a questi valori
const deckState = {
  stackMode: true,
  activeTab: 'mood',
};


// ==========================================================
// UTILITÀ: copia negli appunti
// ==========================================================
function copyText(text, message) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text)
      .then(() => showToast(message))
      .catch(() => showToast('Copia manuale: ' + text));
  } else {
    showToast('Copia manuale: ' + text);
  }
}

// ==========================================================
// 3. VISTE (ogni pagina è una funzione che restituisce HTML)
// ==========================================================
function renderHome() {
  return `
    <div class="page-enter">
      <section class="os-window">
        <div class="os-titlebar"><span>BENVENUTI // HOMEPAGE</span></div>

        <div class="window-body home-grid">

          <!-- COLONNA SINISTRA: presentazione -->
          <div class="hero-text">
            <div class="badges">
              <span class="badge badge-coral font-pixel">✦ OPEN TO WORK</span>
              <span class="badge badge-gold font-pixel">[EST. 2025]</span>
              <span class="badge font-pixel">[BRERA · NTA]</span>
            </div>

            <p class="hero-kicker">FRANCESCA FERRARO // CREATIVE DESIGNER // DIGITAL ILLUSTRATOR</p>
            <h1 class="hero-title font-display">Portfolio</h1>
            <p class="hero-intro">
              Benvenuto nel mio archivio digitale: un mix di graphic design, illustrazione 2D/3D e video sperimentali. 
              Esplora le cartelle per scoprire i progetti e il mio percorso visivo.
            </p>

            <div class="os-window popup">
              <div class="os-titlebar titlebar-peach"><span>▣ Pop-up Window</span></div>
              <div class="popup-body">
                <p><strong class="accent">AGGIORNAMENTO:</strong><br>Scopri nel dettaglio i miei progetti!</p>
                <a href="#progetti" class="os-btn btn-gold">→ Clicca qui</a>
              </div>
            </div>
          </div>

          <!-- COLONNA DESTRA: mazzo di schede -->
          <div class="deck">

            <div class="deck-controls">
              <div class="deck-controls-row">
                <span id="deck-mode-badge" class="badge badge-gold font-pixel">STACK (2/2) · ORDERED</span>
                <span class="mood-label">↓ scegli una categoria</span>
              </div>
              <div class="deck-controls-row">
                <button type="button" class="mini-btn deck-tab is-active" data-tab="mood">MOOD</button>
                <button type="button" class="mini-btn deck-tab" data-tab="stile">STILE</button>
                <button type="button" id="toggle-mode-btn" class="mini-btn push-right">Stack (2/2)</button>
                <button type="button" id="reset-layout-btn" class="mini-btn">Base</button>
              </div>
            </div>

            <div class="deck-stage">

              <div class="os-window deck-panel is-visible is-focused" data-panel="mood">
                <div class="os-titlebar"><span>✦ MOOD_DECK.CARDS</span></div>
                <div class="deck-body">
                  <button type="button" class="mood-card mood-card-peach" data-group="print">
                    <div class="mood-card-head"><span>✦ Grafica &amp; Editoria</span><span class="mood-tag font-pixel">01 · PRINT</span></div>
                    <p>Editorial design, brand identity, packaging e materiali di comunicazione per la stampa e il digitale.</p>
                  </button>
                  <button type="button" class="mood-card mood-card-gold" data-group="2d3d">
                    <div class="mood-card-head"><span>❖ Illustrazione 2D &amp; 3D</span><span class="mood-tag font-pixel">02 · 2D/3D</span></div>
                    <p>Progetti tra disegno digitale, modellazione 3D, animazione mista e visual design.</p>
                  </button>
                  <button type="button" class="mood-card mood-card-dark" data-group="video">
                    <div class="mood-card-head"><span>☩ Video &amp; Fotografia</span><span class="mood-tag font-pixel">03 · VIDEO/PHOTO</span></div>
                    <p>Corti sperimentali e serie fotografiche tra atmosfera, contrasto e storytelling visivo.</p>
                  </button>
                </div>
              </div>

              <div class="os-window deck-panel is-visible" data-panel="stile">
                <div class="os-titlebar titlebar-peach"><span>◈ STILE_ARTISTICO.TXT</span></div>
                <div class="deck-body">
                  <p>Uno stile <strong>eclettico</strong> che si muove tra <strong>retro-pop giocoso</strong>, <strong>simbolismo mistico</strong> ed <strong>espressionismo</strong> ad alto contrasto.</p>
                  <div class="swatch-grid">
                    ${SWATCHES.map(s => `
                      <button type="button" class="swatch-btn font-pixel" data-hex="${s.hex}"
                              style="background-color:${s.hex}; color:${s.text};"
                              title="Copia ${s.hex}">${s.label}</button>
                    `).join('')}
                  </div>
                </div>
              </div>

              <div class="pinned-note">
                <span class="pin-tack"></span>
                <div class="note-head font-pixel"><span>QUICK_INFO.TXT</span><span>[OK]</span></div>
                <div class="info-row"><span>BASE:</span><strong>Senago, IT</strong></div>
                <div class="info-row"><span>LINGUE:</span><strong>ITA · ENG (B2)</strong></div>
                <div class="info-row"><span>VIBE:</span><strong>Retro-OS · Retro-Pop</strong></div>
              </div>

            </div>
          </div>

        </div>
      </section>
    </div>
  `;
}

function renderChiSono() {
  return `
    <div class="page-enter">
      <section class="os-window">
        <div class="os-titlebar"><span>CHI SONO // INFO PERSONALI</span></div>

        <div class="window-body about-grid">

          <!-- COLONNA SINISTRA: foto -->
          <div class="about-photo">
            <div class="polaroid">
              <span class="tape-strip"></span>
              <img src="immagini/ritratto.jpg" alt="Ritratto di Francesca Ferraro" class="polaroid-img">
              <p>Francesca Ferraro</p>
            </div>
          </div>

          <!-- COLONNA DESTRA: testo e strumenti -->
          <div class="about-text">
            <h2 class="about-name font-display">Francesca Ferraro</h2>

            <div class="tag-list">
              <span class="tag tag-gold">[Graphic Design]</span>
              <span class="tag">[Motion Design]</span>
              <span class="tag">[Digital Illustration]</span>
              <span class="tag">[2D/3D Art]</span>
            </div>

            <p>
              Creativa visuale con un background in Nuove Tecnologie dell'Arte
              (Accademia di Brera): unisco graphic design, illustrazione digitale
              e motion design.
            </p>

            <div class="os-window toolkit">
              <div class="os-titlebar titlebar-gold">
                <span>❖ TOOLKIT_DECK.EXE</span>
                <span class="counter font-pixel">${String(TOOLS.length).padStart(2, '0')}</span>
              </div>
              <div class="tool-grid">
                ${TOOLS.map(t => `
                  <div class="tool-tile">
                    <div class="tool-abbr font-pixel">${t.abbr}</div>
                    <div class="tool-name">${t.name}</div>
                    <div class="tool-desc">${t.desc}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  `;
}

function renderProgetti() {
  // Se il filtro è 'all' mostra tutto, altrimenti solo la categoria scelta
  const visible = currentFilter === 'all'
  ? PROJECTS
  : PROJECTS.filter(p => p.group === currentFilter);

  return `
    <div class="page-enter">
      <section class="os-window">
        <div class="os-titlebar"><span>PROGETTI // FILE EXPLORER</span></div>
        <div class="window-body">

          <div class="filters">
  <button type="button" class="os-btn filter-btn ${currentFilter === 'all' ? 'is-active' : ''}" data-filter="all">TUTTI</button>
  ${GROUPS.map(g => `
    <button type="button"
            class="os-btn filter-btn ${g.id === currentFilter ? 'is-active' : ''}"
            data-filter="${g.id}">${g.label}</button>
  `).join('')}
</div>

          <div class="card-grid">
            ${visible.map(p => `
              <a href="#progetti/${p.id}" class="os-card">
                <div class="os-titlebar"><span>${p.category}</span><span>${p.icon}</span></div>
                <div class="card-body">
                  ${p.cover
  ? `<img class="card-cover" src="${p.cover}" alt="">`
  : `<div class="card-thumb font-pixel" style="background-color:${p.color}; color:${p.accent};">${p.title}</div>`}
                  <h3 class="card-title font-display">${p.title}</h3>
                  <p>${p.summary}</p>
                </div>
              </a>
            `).join('')}
          </div>

        </div>
      </section>
    </div>
  `;
}

function renderMediaItem(item) {
  const caption = item.caption ? `<figcaption>${item.caption}</figcaption>` : '';

  if (item.type === 'youtube') {
    return `
      <figure class="media-item media-wide">
        <div class="video-frame">
          <iframe src="https://www.youtube-nocookie.com/embed/${item.id}"
                  title="${item.alt}" loading="lazy" allowfullscreen></iframe>
        </div>
        ${caption}
      </figure>
    `;
  }

  if (item.type === 'video') {
    const poster = item.poster ? `poster="${item.poster}"` : '';
    return `
      <figure class="media-item media-wide">
        <video controls preload="metadata" ${poster} aria-label="${item.alt}">
          <source src="${item.src}" type="video/mp4">
        </video>
        ${caption}
      </figure>
    `;
  }

  // altrimenti: immagine
  return `
    <figure class="media-item">
      <img class="media-img" src="${item.src}" alt="${item.alt}" loading="lazy">
      ${caption}
    </figure>
  `;
}

function renderProgettoDettaglio(p) {
  // Se il progetto ha dei media mostra la galleria, altrimenti il riquadro segnaposto
  const gallery = p.media && p.media.length
    ? `<div class="media-grid">${p.media.map(renderMediaItem).join('')}</div>`
    : `<div class="detail-media font-pixel ${p.scanlines ? 'scanlines' : ''}"
            style="background-color:${p.color}; color:${p.accent};">
         ${p.viewer} — ${p.title}
       </div>`;

  return `
    <div class="page-enter">
      <section class="os-window">
        <div class="os-titlebar">
          <span>${p.category} // ${p.title}</span>
          <div class="os-ctrl-group">
            <a href="#progetti" class="os-close-btn" title="Chiudi">×</a>
          </div>
        </div>

        <div class="window-body detail-body">
          <a href="#progetti" class="back-link">← Torna ai progetti</a>
          <h2 class="detail-title font-display">${p.title}</h2>

          <div class="tag-list">
            <span class="tag tag-gold">${p.year}</span>
            ${p.tools.map(t => `<span class="tag">${t}</span>`).join('')}
          </div>

          <p class="detail-text">${p.description}</p>

          ${gallery}
        </div>
      </section>
    </div>
  `;
}

function renderContatti() {
  return `
    <div class="page-enter">
      <section class="os-window">
        <div class="os-titlebar"><span>LAVORIAMO INSIEME!</span></div>

        <div class="window-body contact-grid">

          <div class="contact-list">
            ${CONTACTS.map(c => `
              <div class="contact-row">
                <span class="contact-label font-pixel">${c.label}</span>
                <div class="contact-line">
                  <a class="contact-value" href="${c.href}"
                     ${c.href.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>${c.value}</a>
                  <button type="button" class="os-btn copy-btn" data-copy="${c.value}">COPIA</button>
                </div>
              </div>
            `).join('')}
          </div>

          <form id="contact-form" class="contact-form">
  <label class="field"><span>Nome</span>
    <input type="text" name="name" class="os-input" required>
  </label>
  <label class="field"><span>Email</span>
    <input type="email" name="email" class="os-input" required>
  </label>
  <label class="field"><span>Messaggio</span>
    <textarea name="message" rows="5" class="os-input" required></textarea>
  </label>

  <!-- Campo trappola per i bot: le persone non lo vedono -->
  <div class="honeypot" aria-hidden="true">
    <input type="text" name="_gotcha" tabindex="-1" autocomplete="off">
  </div>

  <p class="form-note">I tuoi dati vengono usati solo per risponderti. <a href="#privacy">Informativa privacy</a></p>
  <button type="submit" class="os-btn btn-gold">INVIA</button>
</form>

        </div>
      </section>
    </div>
  `;
}

function renderPrivacy() {
  return `
    <div class="page-enter">
      <section class="os-window">
        <div class="os-titlebar">
          <span>INFORMATIVA PRIVACY</span>
          <div class="os-ctrl-group">
            <a href="#home" class="os-close-btn" title="Chiudi">×</a>
          </div>
        </div>

        <div class="window-body legal-text">
          <h3>Titolare del trattamento</h3>
          <p>Il titolare è Francesca Ferraro. Puoi contattarmi a ${EMAIL}.</p>

          <h3>Quali dati tratto</h3>
          <ul>
            <li>Dati che mi invii tu: nome, indirizzo email e testo del messaggio, quando usi il modulo nella pagina Contatti.</li>
            <li>Dati di navigazione: il fornitore di hosting (GitHub Pages) può registrare dati tecnici come l'indirizzo IP e la data della visita, per far funzionare il sito e proteggerlo.</li>
          </ul>

          <h3>Perché li uso</h3>
          <p>Uso nome, email e messaggio solo per risponderti e, se nasce una collaborazione, per gestirla: il trattamento si basa sulla tua richiesta di contatto. I dati tecnici servono al funzionamento e alla sicurezza del sito.</p>

          <h3>Dati obbligatori</h3>
          <p>Nome, email e messaggio sono obbligatori nel modulo: senza non posso risponderti. Non sei obbligato a usare il modulo, puoi anche scrivermi direttamente per email.</p>

          <h3>Chi riceve i dati</h3>
          <ul>
            <li>Formspree, il servizio che riceve i messaggi del modulo e me li inoltra per email.</li>
            <li>Il fornitore di hosting indicato sopra.</li>
            <li>YouTube (Google), per i video incorporati: uso la modalità a privacy avanzata, ma quando avvii un video Google può raccogliere dati secondo la propria informativa.</li>
            <li>Google Fonts, per il caricamento dei caratteri tipografici del sito.</li>
          </ul>
          <p>Alcuni di questi fornitori possono avere sede fuori dallo Spazio Economico Europeo, ad esempio negli Stati Uniti. Il trasferimento dei dati avviene sulla base della decisione di adeguatezza della Commissione Europea (EU-U.S. Data Privacy Framework, per le aziende certificate come Google e GitHub) o tramite Clausole Contrattuali Standard (SCC) approvate dalla Commissione Europea, come indicato nelle rispettive informative privacy.</p>

          <h3>Cookie</h3>
          <p>Il sito non usa cookie di profilazione né strumenti di analisi delle visite. I video YouTube possono impostare cookie quando li avvii.</p>

          <h3>Per quanto tempo li conservo</h3>
          <p>Conservo i messaggi per il tempo necessario a risponderti e, in ogni caso, non oltre 30 giorni dall'ultimo contatto. Copie dei messaggi possono restare nel servizio di gestione del modulo per il periodo previsto dal piano che uso. I log tecnici sono conservati dal fornitore di hosting secondo le sue regole.</p>

          <h3>I tuoi diritti</h3>
          <p>Puoi chiedermi in qualsiasi momento di accedere ai tuoi dati, correggerli, cancellarli, limitarne l'uso, opporti al trattamento o riceverli in un formato leggibile. Scrivi a ${EMAIL}. Hai anche il diritto di presentare reclamo al Garante per la protezione dei dati personali (garanteprivacy.it).</p>

          <h3>Aggiornamenti</h3>
          <p>Ultimo aggiornamento: 21 dicembre 2026. Se cambio qualcosa di importante, aggiorno questa pagina.</p>
        </div>
      </section>
    </div>
  `;
}

// ==========================================================
// INTERAZIONI DEL MAZZO
// ==========================================================
function syncDeckUI() {
  document.querySelectorAll('.deck-panel').forEach(panel => {
    const key = panel.dataset.panel;
    const visible = deckState.stackMode || key === deckState.activeTab;
    panel.classList.toggle('is-visible', visible);
    panel.classList.toggle('is-focused', key === deckState.activeTab);
  });

  document.querySelectorAll('.deck-tab').forEach(tab => {
    tab.classList.toggle('is-active', tab.dataset.tab === deckState.activeTab);
  });

  document.getElementById('toggle-mode-btn').textContent =
    deckState.stackMode ? 'Stack (2/2)' : 'Singola (1/2)';

  document.getElementById('deck-mode-badge').textContent =
    deckState.stackMode ? 'STACK (2/2) · ORDERED' : `TAB (${deckState.activeTab.toUpperCase()})`;
}

function bindDeckEvents() {
  // Linguette MOOD / STILE
  document.querySelectorAll('.deck-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      deckState.activeTab = tab.dataset.tab;
      syncDeckUI();
    });
  });

  // Cliccando un pannello diventa quello "in primo piano"
  document.querySelectorAll('.deck-panel').forEach(panel => {
    panel.addEventListener('click', () => {
      deckState.activeTab = panel.dataset.panel;
      syncDeckUI();
    });
  });

  // Passa da "tutte le schede" a "una scheda alla volta"
  document.getElementById('toggle-mode-btn').addEventListener('click', () => {
    deckState.stackMode = !deckState.stackMode;
    syncDeckUI();
    showToast(deckState.stackMode ? 'Tutte le schede in ordine' : 'Vista singola attiva');
  });

  // Ripristina
  document.getElementById('reset-layout-btn').addEventListener('click', () => {
    deckState.stackMode = true;
    deckState.activeTab = 'mood';
    syncDeckUI();
    showToast('Ordine ripristinato');
  });

  // Clic su una card: apre Progetti con quel gruppo
  document.querySelectorAll('.mood-card').forEach(card => {
    card.addEventListener('click', () => {
      currentFilter = card.dataset.group;
      window.location.hash = '#progetti';   // scatta "hashchange" e il router fa il resto
    });
  });

  // Copia il colore
  document.querySelectorAll('.swatch-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      copyText(btn.dataset.hex, `Swatch ${btn.dataset.hex} copiato!`);
      btn.classList.add('is-copied');
      setTimeout(() => btn.classList.remove('is-copied'), 1200);
    });
  });

  syncDeckUI();
}

function bindProjectEvents() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.filter;
      document.getElementById('app-view').innerHTML = renderProgetti();
      bindProjectEvents();    // i bottoni sono nuovi: vanno ricollegati
    });
  });
}

function bindContactEvents() {
  // Bottoni COPIA
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => copyText(btn.dataset.copy, 'Copiato negli appunti!'));
  });

    // Form
  const form = document.getElementById('contact-form');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;               // evita doppi invii
    button.textContent = 'INVIO...';

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        form.reset();
        showToast('Messaggio inviato! Ti risponderò presto.');
      } else {
        showToast('Qualcosa è andato storto. Riprova o scrivimi via email.');
      }
    } catch (error) {
      showToast('Errore di connessione. Riprova più tardi.');
    } finally {
      button.disabled = false;            // succede sempre, in ogni caso
      button.textContent = 'INVIA';
    }
  });
}

// ==========================================================
// LIGHTBOX (ingrandimento foto)
// ==========================================================
function openLightbox(src, alt) {
  const box = document.getElementById('lightbox');
  const img = box.querySelector('img');
  img.src = src;
  img.alt = alt;
  box.classList.remove('hidden');
}

function closeLightbox() {
  document.getElementById('lightbox').classList.add('hidden');
}

// Un solo ascoltatore sull'intera pagina (delegazione degli eventi)
document.addEventListener('click', (e) => {
  const img = e.target.closest('.media-img');
  if (img) {
    openLightbox(img.src, img.alt);
    return;
  }
  if (e.target.closest('#lightbox')) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

// ==========================================================
// MENU MOBILE
// ==========================================================
const menuBtn = document.getElementById('menu-btn');
const mainNav = document.getElementById('main-nav');

function setMenu(open) {
  mainNav.classList.toggle('is-open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
}

menuBtn.addEventListener('click', () => {
  setMenu(!mainNav.classList.contains('is-open'));   // apre se chiuso, chiude se aperto
});

// Un clic su qualunque link dell'header (logo compreso) chiude il menu
document.querySelector('.site-header').addEventListener('click', (e) => {
  if (e.target.closest('a')) setMenu(false);
});

// ==========================================================
// 4. ROUTER (sceglie la vista in base all'URL)
// ==========================================================
const PAGES = {
  'home': renderHome,
  'chi-sono': renderChiSono,
  'progetti': renderProgetti,
  'contatti': renderContatti,
  'privacy': renderPrivacy
};

function getRoute() {
  return window.location.hash.replace('#', '') || 'home';
}

function updateNav(route) {
  document.querySelectorAll('.nav-link').forEach(link => {
    const isActive = link.getAttribute('href') === '#' + route;
    link.classList.toggle('active', isActive);
  });
}

function renderApp() {
  const route = getRoute();                          // es. 'progetti/animazione'
  const [section, projectId] = route.split('/');     // ['progetti', 'animazione']
  const page = PAGES[section] ? section : 'home';    // pagina sconosciuta: home

  let view;
  if (page === 'progetti' && projectId) {
    const project = PROJECTS.find(p => p.id === projectId);
    view = project ? renderProgettoDettaglio(project) : renderProgetti();
  } else {
    view = PAGES[page]();
  }

  document.getElementById('app-view').innerHTML = view;

  if (page === 'home') bindDeckEvents();
  if (page === 'progetti') bindProjectEvents();
  if (page === 'contatti') bindContactEvents();

  updateNav(page);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.addEventListener('hashchange', renderApp);   // ogni volta che l'hash cambia
renderApp();                                        // e una volta all'avvio