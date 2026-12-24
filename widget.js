// FAIT PAR tools/depuis-pc.js : ne pas modifier ici.
// Le widget de NeoMusic sur l'accueil de NeoDex : le petit lecteur de NeoMusic, dans la forme qui va à sa case (bande, carré, petit ou pastille).
// Il tourne dans sa propre iframe : NeoMusic lui envoie le morceau, le thème, la platine choisie et le spectre (ctx.widget.set({data}) dans
// index.js, muWidget) ; ses boutons lancent les commandes de plugin.json.
// Le style, les icônes et le dessin viennent d'index.js : après un changement là-bas, node tools/widget-sync.js.
const CSS = `
html,body{height:100%;margin:0;overflow:hidden} .muMini{--mbg:#101425;--mcard:#202642;--mcard2:#2b3154;--mborder:#59658f;--mtext:#f7f1ff;--msub:#a6add1;--macc:#c084fc;--macc2:#7de2d1;--mheart:#ff8bd4}
/* style:début (copié d'index.js : ne pas modifier ici) */
.mu,.muMini{--mk:color-mix(in srgb,var(--mbg) 40%,#000);--mhi:color-mix(in srgb,var(--mcard2) 80%,#fff);--mlo:color-mix(in srgb,var(--mcard) 58%,#000);--mahi:color-mix(in srgb,var(--macc) 58%,#fff);--malo:color-mix(in srgb,var(--macc) 58%,#000);
  --mlcd:color-mix(in srgb,var(--mbg) 52%,#000);--mline:color-mix(in srgb,var(--mborder) 62%,var(--mcard));--on:color-mix(in srgb,var(--mbg) 60%,#000);
  --fr:0 -3px 0 0 var(--mk),0 3px 0 0 var(--mk),-3px 0 0 0 var(--mk),3px 0 0 0 var(--mk);--key:inset 0 3px 0 var(--mhi),inset 0 -3px 0 var(--mlo),var(--fr),0 6px 0 0 rgba(0,0,0,.42);--pit:inset 0 3px 0 rgba(0,0,0,.5),inset 3px 0 0 rgba(0,0,0,.25),var(--fr)}
.muMini.on{display:grid} .muMini.drag{cursor:var(--cgg,grabbing)} #mmAmb{position:absolute;inset:3px;width:calc(100% - 6px);height:calc(100% - 6px);z-index:0;image-rendering:pixelated;pointer-events:none;display:none} .muMini.amb #mmAmb{display:block} .muMini>:not(#mmAmb){position:relative;z-index:1}
#mmDisc{display:block} .mmBody{min-width:0;display:flex;flex-direction:column;gap:6px} .mmTxt{min-width:0} #mmTitle{display:block;font-size:15px;line-height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis} #mmArtist{display:block;font-size:13px;line-height:18px;color:var(--msub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmTop{position:absolute!important;right:9px;top:12px;z-index:3!important;display:none;gap:3px;padding:3px;background:var(--mcard)} .muMini:hover .mmTop{display:flex}
.mmBar{display:flex;align-items:center;gap:9px} #mmSeek{flex:1;height:9px;background:var(--mlcd);box-shadow:var(--fr);cursor:var(--cp,pointer)} #mmSeek i{display:block;height:100%;width:0;background:repeating-linear-gradient(90deg,var(--macc) 0 6px,var(--mahi) 6px 9px)} #mmTime{font-size:12px;color:var(--msub);white-space:nowrap}
.mmCtl{display:flex;align-items:center;gap:9px;padding:3px} .mmBtn{all:unset;box-sizing:border-box;cursor:var(--cp,pointer);width:33px;height:27px;display:grid;place-items:center;background:var(--mcard2);box-shadow:inset 0 3px 0 var(--mhi),inset 0 -3px 0 var(--mlo),var(--fr)} .mmBtn:hover{background:color-mix(in srgb,var(--macc) 28%,var(--mcard2))} .mmBtn:active{transform:translateY(3px)} .mmBtn svg{display:block} .mmTop .mmBtn{width:24px;height:21px;box-shadow:none} #mmClose:hover{background:var(--mdanger);color:var(--on)}
#mmPlay{width:45px;color:var(--on);background:var(--macc);box-shadow:inset 0 3px 0 var(--mahi),inset 0 -3px 0 var(--malo),var(--fr)} #mmFav.on{color:var(--mheart)} #mmVol{margin-left:auto;font-size:12px;color:var(--msub)}
.mmSpecBox{height:24px;overflow:hidden} .mmSpecBox.sup{height:39px} #mmSpec{display:block;image-rendering:pixelated}
/* style:fin */
.muMini{position:absolute;inset:0;display:grid;box-sizing:border-box;padding:12px 15px;cursor:pointer;user-select:none;color:var(--mtext);background:color-mix(in srgb,var(--mcard) 80%,transparent);font:14px var(--mfont,'Pixelify Clair'),'Cascadia Mono',monospace;box-shadow:inset 0 0 0 3px var(--mline),inset 0 6px 0 0 var(--macc)}
.mmHead{display:flex;align-items:center;gap:9px;min-width:0} .mmHead .mmTxt{flex:1} .mmHead .mmBtn{flex:none;color:var(--mtext)}
.mmVolBox{display:none;margin-left:auto;align-items:center;gap:6px} .mmVolBox .mmBtn{width:24px;font-weight:bold;text-align:center} .mmVolBox #mmVol{min-width:42px;margin:0;text-align:center}
.mmTr{display:flex;gap:9px} #mmSeek i{transition:none}
.mmSpecBox,.mmSpecBox.sup{height:var(--sp,24px)} :is(.bande,.carre) .mmScreen{display:flex;flex-direction:column;justify-content:space-between;gap:6px;min-height:0;margin:3px;padding:9px 12px;background:repeating-linear-gradient(0deg,rgba(255,255,255,.022) 0 3px,transparent 3px 6px),var(--mlcd);box-shadow:var(--pit)} :is(.petit,.pastille) .mmScreen{display:contents} :is(.bande,.carre) #mmSeek{background:color-mix(in srgb,var(--mlcd) 70%,#000)}
.bande{grid-template-columns:auto minmax(0,1fr);gap:12px;align-items:center} .bande .mmBody{justify-content:space-between} .bande .mmScreen{flex:1}
.carre{grid-template-rows:minmax(0,1fr) auto;gap:9px;justify-items:center} .carre .mmBody{width:100%} .carre .mmCtl{justify-content:center} .carre .mmVolBox{display:none}
.petit{grid-template-columns:auto minmax(0,1fr);gap:9px 12px;align-content:space-evenly;align-items:center;padding:12px 12px 9px} .petit .mmBody{display:contents} .petit :is(.mmBar,.mmCtl){grid-column:1/-1} .petit .mmCtl{justify-content:center} .petit :is(.mmVolBox,.mmSpecBox){display:none}
.pastille{grid-template-columns:auto minmax(0,1fr);gap:12px;align-items:center;padding:6px 12px} .pastille .mmBody{flex-direction:row;align-items:center;gap:12px} .pastille .mmHead{flex:1} .pastille :is(.mmSpecBox,.mmBar,.mmVolBox,#mmBack){display:none}
.etroit .mmVolBox,.etroit.pastille :is(#mmPrev,#mmFav){display:none} .bande.mince #mmTime{display:none} .bande.etroit .mmTr{flex:1;justify-content:space-between}
.empty{place-self:center;text-align:center;color:var(--msub);line-height:1.5} .empty b{display:block;color:var(--macc);font-size:16px;margin-bottom:3px}
`;
/* icones:début (copié d'index.js : ne pas modifier ici) */
const PX = {"play":["................","................","...##...........","...####.........","...######.......","...########.....","...##########...","...############.","...############.","...##########...","...########.....","...######.......","...####.........","...##..........."],"pause":["................","................","...####..####...","...####..####...","...####..####...","...####..####...","...####..####...","...####..####...","...####..####...","...####..####...","...####..####...","...####..####...","...####..####...","...####..####..."],"next":["................","................","..##.........##.","..####.......##.","..######.....##.","..########...##.","..##########.##.","..##########.##.","..########...##.","..######.....##.","..####.......##.","..##.........##."],"prev":["................","................",".##.........##..",".##.......####..",".##.....######..",".##...########..",".##.##########..",".##.##########..",".##...########..",".##.....######..",".##.......####..",".##.........##.."],"heart":["................","................","..####....####..",".######..######.","################","################","################","################",".##############.","..############..","...##########...","....########....",".....######.....","......####......",".......##......."],"note":["................",".....#########..",".....#########..",".....##.....##..",".....##.....##..",".....##.....##..",".....##.....##..",".....##.....##..","..#####..#####..",".######.######..",".######.######..","..####...####..."]};
/* icones:fin */
const icon = (n, size = 15) => { const R = PX[n], h = R.length, w = R[0].length, S = Math.max(w, h); return `<svg viewBox="${(w - S) / 2} ${(h - S) / 2} ${S} ${S}" width="${size}" height="${size}" fill="currentColor" shape-rendering="crispEdges"><path d="${R.flatMap((r, y) => [...r].map((c, x) => c === '#' ? `M${x} ${y}h1v1h-1z` : '')).join('')}"/></svg>`; };
const muClock = s => { s = Math.max(0, Math.floor(+s || 0)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };

export default function (ctx) {
  const { el } = ctx, st = document.createElement('style'); st.textContent = CSS; document.head.append(st);
  // ce que le dessin d'index.js attend, rempli avec ce que NeoMusic envoie
  let d = null, T = null;
  const mp = {}, mu = { settings: {} }, muSpec = { levels: [] };
  const muLevel = () => ({ level: d?.level || 0 });
  const pos = () => !d ? 0 : Math.min(d.dur || 0, (d.pos || 0) + (d.playing ? (Date.now() - d.at) / 1000 : 0));
  const muAudio = { get paused() { return !d?.playing; }, get duration() { return d?.dur || 0; }, get currentTime() { return pos(); } };

  // platine:début (copié d'index.js : ne pas modifier ici)
  const muHex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
  const muShade = (h, f) => '#' + muHex(h).map(c => Math.round(f >= 0 ? c + (255 - c) * f : c * (1 + f)).toString(16).padStart(2, '0')).join('');
  const muBlend = (a, b, k) => { const x = muHex(a), y = muHex(b); return '#' + x.map((c, i) => Math.round(c + (y[i] - c) * k).toString(16).padStart(2, '0')).join(''); };
  const MU_RPM = 200;  // 33 tours ⅓ par minute = 200° par seconde
  /* la platine, en deux parties qu'on combine librement :
     le socle (sa matière : aux couleurs du thème, bois ou pierre) et le bras (son métal, qui fait aussi le bord du plateau et le liseré).
     'A' / 'B' : les couleurs d'accent du thème. */
  const MU_DECK_LV = 10;  // la platine arrive à ce niveau, avec deux socles et deux bras
  const MU_BASES = {
    'Thème': {lv: 10, note: 'laque aux couleurs du thème', skin: 'laque'},
    Noyer: {lv: 10, note: 'bois brun, filet clair', skin: 'bois', mat: ['#7a4a26', '#5e3519', '#8f5a30', '#4c2911', '#a56c3c'], inlay: '#d8a566'},
    Valise: {lv: 11, note: 'cuir cousu et coins de métal', skin: 'cuir', mat: ['#8a3b2e', '#74301f', '#9c4a3a', '#5a2116', '#b56350'], inlay: '#f0d9a8'},
    'Érable': {lv: 14, note: 'bois clair moucheté', skin: 'bois', eyes: 1, mat: ['#cfa066', '#bd8d52', '#deb57c', '#a5753d', '#ecca97'], inlay: '#7a4a26'},
    Arcade: {lv: 18, note: 'borne d\'arcade, boutons lumineux', skin: 'arcade', mat: ['#1d1a2b', '#262238', '#15121f', '#0e0c16', '#3a3454']},
    Carbone: {lv: 21, note: 'fibre tressée, filet rouge', skin: 'carbone', mat: ['#22252c', '#191b21', '#2f333c', '#101216', '#3d424d'], inlay: '#c8463e'},
    'Ébène': {lv: 24, note: 'bois sombre, filet doré', skin: 'bois', mat: ['#33211a', '#271812', '#402b21', '#1b100b', '#523a2d'], inlay: '#c99a3e'},
    Ardoise: {lv: 28, note: 'pierre feuilletée', skin: 'ardoise', mat: ['#4b4f59', '#3f434c', '#5a5f6b', '#30333b', '#727885']},
    Kyoto: {lv: 32, note: 'laque rouge et vagues dorées', skin: 'vagues', mat: ['#7c1f22', '#651619', '#8c2627', '#470d11', '#b0652f'], inlay: '#d9a24a'},
    Acrylique: {lv: 36, note: 'transparent, la tranche s\'allume avec les basses', skin: 'verre'},
    Circuit: {lv: 39, note: 'une carte électronique, ses pistes s\'allument', skin: 'circuit', mat: ['#0f3a30', '#0b2e26', '#17503f', '#071f1a', '#2f8f6b'], pulse: '#7dffc4'},
    Marbre: {lv: 43, note: 'pierre blanche, veines grises et dorées', skin: 'marbre', mat: ['#dedbd4', '#cbc8c0', '#efede8', '#9d9a94', '#ffffff'], inlay: '#c99a3e'},
    Givre: {lv: 46, note: 'un bloc de glace fendue', skin: 'givre', mat: ['#7fb4d6', '#6a9fc6', '#9dcbe6', '#4f82ad', '#e6f7ff']},
    Aquarium: {lv: 51, note: 'des poissons y nagent, des bulles montent', skin: 'aqua', mat: ['#14608c', '#0f4a72', '#1d7ba6', '#0a2f4d', '#e6c88a']},
    Lave: {lv: 54, note: 'roche noire, les fissures rougeoient avec les basses', skin: 'lave', mat: ['#241a1c', '#1b1315', '#30241f', '#110b0d', '#c2461a'], pulse: '#ffc05a'},
    Jukebox: {lv: 56, note: 'des arcs de lumière changent de couleur en rythme', skin: 'jukebox', mat: ['#4a1f2b', '#3a1621', '#5d2937', '#240d14', '#ff00fe'], inlay: '#d8dbe6'},
    Cosmos: {lv: 58, note: 'une nébuleuse et ses étoiles qui scintillent', skin: 'cosmos', mat: ['#120d26', '#1b1238', '#0b0818', '#2c1a55', '#ffffff']},
  };
  const MU_ARMS = {
    'Thème': {lv: 10, note: 'argent teinté du thème'},
    Argent: {lv: 10, note: 'argent', rim: ['#ffffff', '#a4a7b4'], metal: ['#ffffff', '#b8bcc8', '#5a5e6c']},
    Or: {lv: 12, note: 'or', rim: ['#ffe9a8', '#c99a3e'], metal: ['#ffe9a8', '#c99a3e', '#6e4a12'], band: '#c99a3e'},
    Noir: {lv: 16, note: 'métal noir mat', rim: ['#8a8d98', '#45474f'], metal: ['#8a8d98', '#3a3c45', '#16171c'], band: '#45474f'},
    Bambou: {lv: 19, note: 'une tige et ses nœuds', rim: ['#f0e2a6', '#a8944a'], metal: ['#f0e2a6', '#c2ab58', '#6d5c25'], band: '#a8944a', tube: 'bambou'},
    Rose: {lv: 23, note: 'or rose', rim: ['#ffd9d0', '#d98c86'], metal: ['#ffd9d0', '#d98c86', '#7a3f42'], band: '#d98c86'},
    Cuivre: {lv: 27, note: 'cuivre', rim: ['#ffc89a', '#c8743a'], metal: ['#ffc89a', '#c8743a', '#6e3412'], band: '#c8743a'},
    Jade: {lv: 31, note: 'pierre verte polie, bagues d\'or', rim: ['#c9f5dc', '#4fa57c'], metal: ['#c9f5dc', '#4fa57c', '#1f5a41'], band: '#4fa57c', tube: 'bagues'},
    Torsade: {lv: 34, note: 'rouge et blanc, enroulés', rim: ['#ffffff', '#c8463e'], metal: ['#ffffff', '#c8463e', '#6b1d1a'], band: '#c8463e', tube: 'torsade'},
    Titane: {lv: 37, note: 'bleui à la flamme, du doré au violet', rim: ['#dfe6f5', '#7f8fb8'], metal: ['#dfe6f5', '#7f8fb8', '#3b4468'], band: '#7f8fb8', tube: 'titane'},
    Damier: {lv: 41, note: 'noir et blanc, comme un drapeau d\'arrivée', rim: ['#ffffff', '#6a6d78'], metal: ['#ffffff', '#c9ccd6', '#1b1c22'], band: '#ffffff', tube: 'damier'},
    Platine: {lv: 45, note: 'platine, liseré à la 2e couleur du thème', rim: ['#ffffff', '#c9ccd6'], metal: ['#ffffff', '#dfe1e8', '#7b7e8a'], band: 'B'},
    Cristal: {lv: 48, note: 'transparent, un reflet le traverse', rim: ['#f2fdff', '#8fd3ea'], metal: ['#f2fdff', '#8fd3ea', '#2f6c8c'], band: '#8fd3ea', tube: 'cristal'},
    Serpent: {lv: 52, note: 'des écailles vertes qui ondulent', rim: ['#d7f59a', '#5f9e3c'], metal: ['#d7f59a', '#5f9e3c', '#24461b'], band: '#5f9e3c', tube: 'serpent'},
    Prisme: {lv: 55, note: 'un arc-en-ciel qui coule jusqu\'à la pointe', rim: ['#ffffff', '#b9b4d8'], metal: ['#ffffff', '#b9b4d8', '#5b5680'], band: 'A', tube: 'prisme'},
    'Fer rouge': {lv: 57, note: 'la pointe chauffe avec les basses', rim: ['#b8bac4', '#5a5c66'], metal: ['#b8bac4', '#5a5c66', '#25262c'], band: '#ff7a2a', tube: 'chaud'},
    'Néon': {lv: 59, note: 'un tube de lumière', rim: ['B', 'A'], metal: ['#ffffff', 'A', 'B'], band: 'A', glow: 1},
  };
  const MU_DECK_OLD = {Classique: ['Thème', 'Thème'], Collection: ['Noyer', 'Or'], 'Ébène': ['Ébène', 'Argent'], 'Érable': ['Érable', 'Or'], Cuivre: ['Thème', 'Cuivre'], Platine: ['Thème', 'Platine']};  // l'ancien réglage « deckStyle » (une platine toute faite)
  const muDeckParts = () => {  // [socle, bras] choisis, chacun ramené au thème si le niveau ne le permet pas
    const st = mu.settings, old = MU_DECK_OLD[st.deckStyle || (st.deckLuxe ? 'Collection' : 'Classique')] || MU_DECK_OLD.Classique, lv = muLevel().level;
    const b = st.deckBase || old[0], a = st.deckArm || old[1];
    return [MU_BASES[b]?.lv <= lv ? b : 'Thème', MU_ARMS[a]?.lv <= lv ? a : 'Thème'];
  };
  // ce qu'on voit à gauche de l'écran : la platine, la pochette et son disque, le disque seul ou la pochette seule
  const muLook = () => { const st = mu.settings, l = st.look || (st.vinyl === false ? 'cover' : 'deck'); return l === 'deck' && muLevel().level < MU_DECK_LV ? 'sleeve' : l; };
  const muCol = c => { const [r, g, b] = muHex(c.length === 4 ? '#' + [...c.slice(1)].map(x => x + x).join('') : c); return (0xff000000 | b << 16 | g << 8 | r) >>> 0; };  // une couleur → un pixel d'ImageData
  function muPixLabel(img, d) {  // l'étiquette : la pochette réduite à d×d pixels, en peu de couleurs (ou une étiquette aux couleurs du thème)
    const cache = mp.pxLabels ??= new WeakMap(), k = img || muPixLabel, hit = cache.get(k);
    if (hit && hit.d === d && hit.t === T) return hit.p;
    const c = document.createElement('canvas'); c.width = c.height = d;
    const g = c.getContext('2d', {willReadFrequently: true});
    g.fillStyle = T.ACCENT; g.fillRect(0, 0, d, d); g.fillStyle = muShade(T.ACCENT_2 || T.ACCENT, -.35); g.fillRect(0, d >> 1, d, d - (d >> 1));
    if (img) { const s = Math.min(img.width, img.height); g.imageSmoothingQuality = 'high'; g.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, d, d); }
    let p; try { p = new Uint32Array(g.getImageData(0, 0, d, d).data.buffer); } catch { p = new Uint32Array(d * d).fill(muCol(T.ACCENT)); }
    for (let i = 0; i < p.length; i++) p[i] = (p[i] & 0xffe0e0e0 | 0xff101010) >>> 0;  // 8 niveaux par couleur : l'aspect pixel art
    cache.set(k, {d, t: T, p}); return p;
  }
  function muPixBuf(key, W, H) {  // une petite image réutilisée d'une image à l'autre
    let b = mp[key]; if (!b || b.W !== W || b.H !== H) { const c = document.createElement('canvas'); c.width = W; c.height = H; const id = c.getContext('2d').createImageData(W, H); b = mp[key] = {W, H, c, id, P: new Uint32Array(id.data.buffer)}; }
    b.P.fill(0); return b;
  }
  function muPixKit(b) {
    const {W, H, P} = b, put = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < W && y < H) P[y * W + x] = c; };
    const rect = (x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(x + i, y + j, c); };
    const disc = (cx, cy, r, c) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * .8) put(cx + x, cy + y, c); };
    const line = (x0, y0, x1, y1, c, t = 1) => { const n = Math.max(1, Math.round(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)))); for (let i = 0; i <= n; i++) rect(Math.round(x0 + (x1 - x0) * i / n) - (t >> 1), Math.round(y0 + (y1 - y0) * i / n) - (t >> 1), t, t, c); };
    return {put, rect, disc, line};
  }
  function muPixRecord(b, cx, cy, R, angle, img) {  // le disque : étiquette = pochette qui tourne, sillons en deux tons, reflet fixe tramé
    const {put} = muPixKit(b), a = angle * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), lr = muLabelR(R), d = lr * 2, L = muPixLabel(img, d);
    const base = muBlend('#0e0b14', muBlend(T.CARD, T.ACCENT, .3), .22), c0 = muCol(base), c1 = muCol(muShade(base, .08)), cGap = muCol(muShade(base, -.4)), cHi = muCol(muShade(base, .3)), cRim = muCol(muShade(base, .22)), cLip = muCol(muShade(base, -.3)), cMk = muCol(muShade(base, .17));
    for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) {
      const d2 = x * x + y * y; if (d2 > R * R + R * .8) continue;
      const r = Math.sqrt(d2); let c;
      if (r <= lr - .5) { const u = Math.max(0, Math.min(d - 1, Math.round(x * ca + y * sa + lr - .5))), v = Math.max(0, Math.min(d - 1, Math.round(-x * sa + y * ca + lr - .5))); c = L[v * d + u]; }
      else if (r < lr + 1) c = cLip;
      else if (r > R - 1) c = cRim;
      else {
        const k = Math.round(r); c = k % 2 ? c0 : c1;
        if (k === Math.round(lr + (R - lr) * .45) || k === Math.round(lr + (R - lr) * .75)) c = cGap;  // les silences entre les plages
        const th = Math.atan2(y, x), sec = Math.min(Math.abs(th + 2.3), Math.abs(th - .84));  // la lumière ne tourne pas avec le disque
        if (sec < .12 || (sec < .24 && (x + y & 1))) c = cHi;
        const tr = Math.abs((x * sa - y * ca) / r), dv = (x * ca + y * sa) / r; if (tr < .13 && c !== cGap && (dv > 0 ? r > lr + 2 && r < R - 3 : r > R * .72 && r < R - 3)) c = c === cHi ? cRim : cMk;  // deux traits de lumière gravés dans le disque : on le voit tourner
      }
      put(cx + x, cy + y, c);
    }
    put(cx, cy, muCol('#e8eaf0'));  // l'axe
  }
  function muPixShow(g, b, w, h, s) {  // la petite image, agrandie d'un facteur entier, au centre
    b.c.getContext('2d').putImageData(b.id, 0, 0);
    const ox = Math.floor((w - b.W * s) / 2), oy = Math.floor((h - b.H * s) / 2);
    g.imageSmoothingEnabled = false; g.drawImage(b.c, ox, oy, b.W * s, b.H * s);
    return [ox, oy];
  }
  function muSharpLabel(g, x, y, r, angle, img, s) {  // la pochette au centre du disque : nette (pas en pixels), elle tourne avec lui
    if (!img) return;
    const k = Math.min(img.width, img.height);
    g.save(); g.translate(x, y); g.rotate(angle * Math.PI / 180); g.beginPath(); g.arc(0, 0, r, 0, 7); g.clip();
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(img, (img.width - k) / 2, (img.height - k) / 2, k, k, -r, -r, r * 2, r * 2);
    g.restore();
    g.fillStyle = '#0b0a10'; g.fillRect(Math.round(x - s * 1.5), Math.round(y - s * 1.5), s * 3, s * 3); g.fillStyle = '#e8eaf0'; g.fillRect(Math.round(x - s / 2), Math.round(y - s / 2), s, s);  // l'axe
  }
  const muLabelR = R => Math.max(3, Math.round(R * .42));
  const muHash = (x, y, s) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 69069) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
  const muVal = (x, y, k, s) => { x /= k; y /= k; const i = Math.floor(x), j = Math.floor(y), u = (x - i) ** 2 * (3 - 2 * (x - i)), v = (y - j) ** 2 * (3 - 2 * (y - j)), a = muHash(i, j, s), b = muHash(i, j + 1, s); return a + (muHash(i + 1, j, s) - a) * u + (b + (muHash(i + 1, j + 1, s) - b) * u - a - (muHash(i + 1, j, s) - a) * u) * v; };
  // la matière du socle : rend le numéro de la teinte (0 moyenne, 1 sombre, 2 claire, 3 très sombre, 4 éclat) d'un pixel
  const MU_SKINS = {
    bois(x, y, W, H, DK) {
      const pl = Math.max(7, Math.round(H / 6)), b = Math.floor(y / pl), in_ = y % pl; if (!in_) return 3;
      const jx = Math.floor((.15 + .7 * muHash(b, 5, 3)) * W); if (x === jx) return 3;
      const kx = (jx + W * (.3 + .4 * muHash(b, 1, 7))) % W, ky = b * pl + pl * (.35 + .3 * muHash(b, 2, 7)), d = Math.hypot((x - kx) / 2.6, y - ky);
      if (DK.eyes && muHash(x >> 1, y >> 1, 9) > .955) return (x + y) & 1 ? 3 : 1;
      if (!DK.eyes && b % 2 && d < 1.2) return 3;
      const v = Math.sin((y + 2 * Math.sin(x * .045 + b * 7 + (x > jx) * 2) + .7 * Math.sin(x * .13 + b * 3) + (b % 2 && !DK.eyes ? 9 / (d + 2) : 0)) * 1.5) + (muHash(x >> 2, y, 1) - .5) * .7;
      return v > .85 ? 4 : v > .25 ? 2 : v < -.75 ? 3 : v < -.2 ? 1 : 0;
    },
    cuir(x, y, W, H) { const st = x === 4 || y === 4 || x === W - 5 || y === H - 9; if (st && x > 3 && x < W - 4 && y > 3 && y < H - 8) return (x + y) % 4 < 2 ? 5 : 3; const v = muHash(x >> 1, y >> 1, 4) * .6 + muHash(x, y, 8) * .4; return (x + (y >> 1)) % 3 === 0 && v > .4 ? 1 : v > .78 ? 2 : v < .16 ? 3 : 0; },
    ardoise(x, y) { const n = muVal(x, y * 2.2, 9, 2) + .35 * muVal(x, y, 3, 5), e = (n * 7) % 1; return e < .1 ? 3 : e < .2 ? 4 : n > .85 ? 2 : n < .5 ? 1 : 0; },
    marbre(x, y) { const n = muVal(x, y, 16, 3), v = Math.abs(Math.sin(x * .05 + y * .075 + n * 5)), w = Math.abs(Math.sin(x * .09 - y * .04 + muVal(x, y, 11, 8) * 6)); return v < .035 ? 3 : v < .11 ? 1 : w < .018 ? 5 : w < .05 ? 1 : n > .6 ? 2 : 0; },
    arcade(x, y, W, H) { const d = (x + y * .9) | 0, k = W * .62; if (d > k && d < k + 4) return 6; if (d > k + 5 && d < k + 9) return 7; if (d > k + 10 && d < k + 12) return 6; return y % 3 === 0 ? 2 : x % 6 === 0 && y % 6 === 1 ? 4 : 0; },
    cosmos(x, y, W, H) { const n = muVal(x, y, 18, 6) * .7 + muVal(x, y, 7, 2) * .3, b = Math.abs(y - H * .5 - (x - W / 2) * .35) / H, v = n * 1.2 - b * 1.1, t = ((x & 1) * 2 ^ (y & 1) * 3) / 4 * .14; return muHash(x, y, 11) > .984 ? 4 : v + t > .86 ? 7 : v + t > .66 ? 6 : v + t > .4 ? 3 : v + t > .18 ? 1 : 0; },
    carbone(x, y) { const u = x >> 1, v = y >> 1, a = u + v & 3; return a < 2 ? (y & 1 ? 1 : (u + 3 * v) % 8 < 4 ? 2 : 0) : (x & 1 ? 3 : 1); },
    vagues(x, y) { for (let j = Math.floor(y / 4) + 3, i = 0; i < 5; i++, j--) { const o = (j & 1) * 8, k = Math.round((x - o) / 16) * 16 + o, d = Math.hypot(x - k, y - j * 4); if (d < 8.4) return d > 7.4 ? 4 : d > 4.6 && d < 5.6 ? 2 : d < 2 ? 2 : (x + y) & 1 && d > 5.6 ? 1 : 0; } return 0; },
    circuit(x, y) { const m = x % 56, d = m < 10 ? 0 : m < 20 ? m - 10 : m < 38 ? 10 : m < 48 ? 48 - m : 0, l = y + d, n = Math.floor(l / 5), g = Math.floor((x + n * 17) / 34), q = (x + n * 17) % 34, on = muHash(n, g, 3) > .3; if (on && (q === 1 || q === 29) && l % 5 === 2) return 4; if (on && (q < 3 || q > 27 && q < 31) && l % 5 > 0 && l % 5 < 4) return 2; return on && q > 1 && q < 29 && l % 5 === 2 ? (muHash(n, g, 8) > .62 ? 4 : 2) : (x + y) % 6 === 0 && muHash(x, y, 2) > .6 ? 3 : 0; },
    givre(x, y) { const a = (x + y * .55 + muVal(x, y, 30, 4) * 9) / 13, b = (x * .45 - y + muVal(x, y, 26, 9) * 9) / 12, i = Math.floor(a), k = Math.floor(b), h = muHash(i, k, 6); return a - i < .08 || b - k < .08 ? 4 : a - i > .9 || b - k > .9 ? 3 : h < .3 ? 1 : h < .62 ? 0 : h < .9 || (x + y) & 1 ? 2 : 4; },
    lave(x, y) { const a = Math.abs(muVal(x, y, 13, 4) - .5), b = Math.abs(muVal(x, y, 9, 11) - .52), r = Math.min(a, b * 1.3); return r < .022 ? 4 : r < .05 ? 3 : muVal(x, y, 5, 3) > .62 ? 2 : (x + y) & 1 ? 0 : 1; },
    aqua(x, y, W, H) { const f = H - 12 + Math.round(1.6 * Math.sin(x * .13) + Math.sin(x * .31)); if (y > f) return muHash(x, y, 4) > .93 ? 5 : 4; const a = Math.floor(muHash(Math.floor(x / 5), 3, 6) * 13) * (x % 5 === 2 + (((y >> 1) + (x >> 2)) & 1) ? 1 : 0); if (a > 4 && y > f - a) return 6; const d = y / f + ((x & 1) * 2 ^ (y & 1) * 3) / 4 * .16; return d < .3 ? 2 : d < .66 ? 0 : d < 1 ? 1 : 3; },
    jukebox(x, y, W, H) { const d = Math.hypot(x - W + 26, (y - H + 2) * 1.04), r = Math.floor((d - 14) / 6); if (d > 14 && r < 6 && (d - 14) % 6 < 2.6) return 4; if (d > 14 && r < 6 && (d - 14) % 6 < 3.6) return 3; return y % 6 === 0 ? 1 : muHash(x >> 2, y, 5) > .8 ? 2 : 0; },
    laque(x, y, W, H) { const v = (x / W + y / H) * 2.2 + ((x & 1) * 2 ^ (y & 1) * 3) / 4 * .5, g = (x - y * .8 + 200) % (W * .9); return g < 3 ? 2 : g > 5 && g < 6.5 ? 2 : v < 1 ? 2 : v < 2.4 ? 0 : v < 3.8 ? 1 : 3; },
    verre(x, y) { return (x + y) % 9 === 0 && (x >> 1) % 5 ? 2 : (x * 3 + y) % 7 === 0 ? 1 : 0; },
  };
  const muDither = (x, y) => ((x & 1) * 2 ^ (y & 1) * 3) / 4;
  // tout ce qui ne bouge pas (socle, tranche, pieds, charnières, cuvette du plateau, plaque, boutons) : peint une fois, recopié à chaque image
  function muPlinth(W, H, DK, G) {
    const key = [W, H, DK.name, T.ACCENT, T.CARD, T.ACCENT_2].join(), C = mp.plinths ||= new Map(); if (C.has(key)) return C.get(key);
    const b = {W, H, P: new Uint32Array(W * H)}, {put, rect, disc} = muPixKit(b), {cx, cy, Rp, pvx, pvy, lip, big} = G, OL = muCol(muShade(T.CARD, -.88));
    const theme = muBlend(T.CARD, T.ACCENT, .28), pal = DK.mat || (DK.skin === 'verre' ? [muShade(T.CARD, -.35), muShade(T.CARD, -.5), muShade(muBlend(T.CARD, T.ACCENT, .4), -.1), muShade(T.CARD, -.7), T.TEXT] : [muShade(theme, -.25), muShade(theme, -.42), muShade(theme, -.05), muShade(theme, -.6), muShade(theme, .3)]);
    const col = [...pal, DK.inlay || T.ACCENT, muShade(T.ACCENT, -.15), T.ACCENT_2 || T.ACCENT].map(muCol), edge = muCol(muShade(pal[0], .42)), low = muCol(muShade(pal[0], -.45)), front = [muShade(pal[1], -.18), muShade(pal[1], -.4), muShade(pal[1], -.62)].map(muCol), M = DK.metal.map(muCol), y1 = H - lip;
    rect(2, 0, W - 4, H - 1, OL); rect(1, 1, W - 2, H - 3, OL); rect(0, 2, W, H - 5, OL);  // le contour, coins en escalier
    for (const x of [4, W - 10]) rect(x, H - 1, 6, 1, OL);  // les pieds
    const skin = MU_SKINS[DK.skin]; for (let y = 1; y < y1; y++) for (let x = 1; x < W - 1; x++) if ((x > 1 && x < W - 2) || y > 1) put(x, y, col[skin(x, y, W, H, DK)]);
    // la tranche : éclairée en haut, puis de plus en plus sombre ; la bande du bras la traverse
    rect(1, y1, W - 2, 1, edge); for (let i = 1; i < lip - 1; i++) rect(1, y1 + i, W - 2, 1, front[Math.min(2, i - 1)]); rect(2, H - 2, W - 4, 1, front[2]);
    if (big) rect(1, y1 + 2, W - 2, 1, muCol(DK.band || T.ACCENT));
    rect(2, 1, W - 4, 1, edge); rect(1, 2, 1, y1 - 2, edge); rect(W - 2, 2, 1, y1 - 2, low); put(W - 3, 2, low);
    if (DK.inlay && DK.skin !== 'cuir' && big) for (let x = 5; x < W - 5; x++) { put(x, 5, col[5]); put(x, y1 - 4, col[5]); } if (DK.inlay && DK.skin !== 'cuir' && big) for (let y = 5; y <= y1 - 4; y++) { put(5, y, col[5]); put(W - 6, y, col[5]); }
    if (DK.skin === 'cuir' || DK.skin === 'arcade') for (const [x, y, sx, sy] of [[1, 1, 1, 1], [W - 2, 1, -1, 1], [1, y1 - 1, 1, -1], [W - 2, y1 - 1, -1, -1]]) for (let i = 0; i < 6; i++) for (let j = 0; j < 6 - i; j++) put(x + i * sx, y + j * sy, i + j === 5 ? M[2] : i + j === 2 ? M[0] : M[1]);  // coins de métal
    if (DK.skin === 'cuir' && big) { rect((W >> 1) - 9, y1 + 1, 18, 2, M[2]); rect((W >> 1) - 7, y1 + 1, 14, 1, M[0]); }  // la poignée
    if (big) for (const x of [Math.round(W * .2), Math.round(W * .72)]) { rect(x, 0, 7, 3, OL); rect(x + 1, 0, 5, 2, M[1]); rect(x + 1, 0, 5, 1, M[0]); }  // les charnières du capot
    // la cuvette du plateau : ombre creusée dans la matière, plus forte en haut à gauche
    for (let y = -Rp - 4; y <= Rp + 4; y++) for (let x = -Rp - 4; x <= Rp + 4; x++) { const d = Math.hypot(x, y), X = cx + x, Y = cy + y; if (d > Rp + 3.4 || X < 1 || Y < 1 || X > W - 2 || Y >= y1) continue; if (d > Rp + 1.5) { if (x + y > 0 ? d > Rp + 2.4 && muDither(X, Y) < .5 : true) put(X, Y, x + y > 0 ? edge : low); } else put(X, Y, OL); }
    // le côté réglages : embase du bras, repose-bras, potentiomètre, bouton de marche, plaque
    const pr = big ? 7 : 4; disc(pvx + 1, pvy + 1, pr, low); disc(pvx, pvy, pr, OL); disc(pvx, pvy, pr - 1, M[2]); for (let a = 0; a < 6.28; a += .12) { const c = Math.cos(a + 2.4); put(pvx + Math.cos(a) * (pr - 1), pvy + Math.sin(a) * (pr - 1), c > .3 ? M[0] : c > -.5 ? M[1] : M[2]); }
    if (big) {
      const fx = W - 11, f0 = Math.round(H * .46), f1 = y1 - 8; rect(fx - 1, f0 - 1, 5, f1 - f0 + 3, OL); rect(fx, f0, 3, f1 - f0 + 1, front[1]); rect(fx + 1, f0, 1, f1 - f0 + 1, OL); for (let y = f0 + 1; y < f1; y += 3) { put(fx - 3, y, M[1]); if ((y - f0 - 1) % 9 === 0) put(fx - 4, y, M[0]); }
      const bx = cx + Rp + 6, by = y1 - 11; if (bx + 8 < fx - 5) { disc(bx + 2, by + 3, 4, low); disc(bx + 2, by + 2, 4, OL); disc(bx + 2, by + 2, 3, M[1]); disc(bx + 2, by + 2, 2, M[2]); put(bx, by, M[0]); put(bx + 1, by - 1, M[0]); }
      rect(7, y1 - 7, 11, 5, OL); rect(8, y1 - 6, 9, 3, M[1]); rect(8, y1 - 6, 9, 1, M[0]); for (const [x, y] of [[9, 0], [9, 1], [10, 0], [11, 1], [11, 0], [13, 0], [13, 1], [14, 1], [15, 0], [15, 1]]) put(x, y1 - 5 + y, M[2]);  // la plaque de la marque
      for (const [x, y] of [[4, 4], [W - 5, 4]]) if (DK.skin !== 'cuir' && DK.skin !== 'arcade' && !DK.inlay) { rect(x - 1, y - 1, 3, 3, OL); put(x, y, M[0]); }  // les vis
    }
    if (C.size > 6) C.clear(); C.set(key, b.P); return b.P;
  }
  function muDeck(g, w, h, now, playing) {
    const s = Math.max(2, Math.round(h / 80)), W = Math.floor(w / s), H = Math.floor(h / s), b = muPixBuf('pxDeck', W, H), {put, rect, disc, line} = muPixKit(b), [bn, an] = muDeckParts();
    const tc = c => c === 'A' ? T.ACCENT : c === 'B' ? T.ACCENT_2 || T.ACCENT : c, DK = {...MU_BASES[bn], ...MU_ARMS[an], name: bn + an};
    DK.metal = DK.metal ? DK.metal.map(tc) : ['#ffffff', muBlend('#a9acb9', T.ACCENT, .22), muBlend('#4a4d5c', T.ACCENT, .15)]; DK.rim = DK.rim ? DK.rim.map(tc) : [muBlend('#e4e6ee', T.ACCENT, .25), muBlend('#7d808e', T.ACCENT, .25)]; if (DK.band) DK.band = tc(DK.band);
    mp.coverOld = null;
    const big = H >= 58, lip = big ? 6 : 4, y1 = H - lip, pad = big ? 4 : 3, Rp = Math.floor((y1 - 1) / 2) - pad, cx = pad + Rp + 3, cy = 1 + (y1 >> 1), R = Rp - 2, pvx = Math.round(Math.min(W - (big ? 12 : 7), cx + Rp + (W - cx - Rp) * .56)), pvy = big ? 13 : 8;
    const OL = muCol(muShade(T.CARD, -.88)), A1 = muCol(T.ACCENT), A2 = muCol(T.ACCENT_2 || T.ACCENT), L = muSpec.levels, bass = playing ? (L[0] + L[1] + L[2]) / 3 || 0 : 0;
    b.P.set(muPlinth(W, H, DK, {cx, cy, Rp, pvx, pvy, lip, big}));
    // ce qui vit dans la matière : les étoiles de Cosmos, la tranche d'Acrylique, les boutons d'Arcade
    if (DK.skin === 'cosmos') for (let i = 0; i < 16; i++) { const x = 2 + muHash(i, 1, 5) * (W - 5) | 0, y = 2 + muHash(i, 2, 5) * (y1 - 5) | 0, v = Math.sin(now / 600 + i * 2.4); if (Math.hypot(x - cx, y - cy) < Rp + 4 || v < .1) continue; put(x, y, 0xffffffff); if (v > .75) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) put(x + i, y + j, i ? A1 : A2); }
    if (DK.pulse) { const from = muCol(DK.mat[4]), lava = DK.skin === 'lave', P = b.P, tone = Array.from({length: 9}, (_, i) => muCol(muBlend(DK.mat[4], DK.pulse, i / 8)));  // les fissures de Lave respirent, les pistes de Circuit s'allument l'une après l'autre
      for (let y = 1; y < y1; y++) for (let x = 1; x < W - 1; x++) { const z = y * W + x; if (P[z] === from) P[z] = tone[Math.round(8 * (lava ? Math.min(1, .15 + .2 * Math.sin(now / 900 + x * .07 + y * .05) + bass * 1.1) : playing ? Math.max(0, 1 - ((now / 1400 + (y >> 2) * .37 - x / W) % 1 + 1) % 1 * 2.4) : 0)) ]; } }
    if (DK.skin === 'aqua') {  // trois poissons et des bulles, seulement là où il y a de l'eau
      const P = b.P, eau = new Set([0, 1, 2, 3].map(i => muCol(DK.mat[i]))), dot = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x > 1 && x < W - 2 && y > 1 && y < y1 && eau.has(P[y * W + x])) put(x, y, c); };
      [['#ff9a3c', '#ffffff', .5, .3, 0], ['#ffd94f', '#ff6f91', .37, .57, 2], ['#ff6f91', '#ffd0dc', .62, .74, 4]].forEach(([c, d, sp, q, o], i) => { const u = now / 1000 * sp + o, r = Math.cos(u) > 0 ? 1 : -1, x = W * (.82 + .16 * Math.sin(u)) + r * 3, y = q * y1 + 1.5 * Math.sin(now / 700 + i * 2), k = muCol(c), w = muCol(d), t = Math.sin(now / 110 + i) > 0 ? 1 : 0; for (let a = 0; a < 5; a++) for (let j = -1; j <= 1; j++) if (Math.abs(j) < (a === 0 || a === 4 ? 1 : 2)) dot(x - r * a, y + j, a === 2 ? w : k); dot(x - r * 5, y, k); for (const j of [-1, 0, 1]) dot(x - r * (6 + (t && j ? 1 : 0)), y + j, k); dot(x - r * 7, y - 2 + t, k); dot(x - r * 7, y + 2 - t, k); dot(x - r, y, 0xff100b0b); });  // ils tournent à droite du disque, là où on les voit
      for (let i = 0; i < 9; i++) { const u = (now / 1000 * (.1 + .08 * muHash(i, 4, 2)) + muHash(i, 5, 2)) % 1; dot(muHash(i, 6, 2) * W + 1.5 * Math.sin(now / 400 + i * 3), (y1 - 12) * (1 - u), 0xfffff0c8); }
    }
    if (DK.skin === 'jukebox') { const P = b.P, from = muCol(DK.mat[4]), hs = ['#ff5d6c', '#ffb84d', '#5fe0b0', '#5aa9ff', '#c77dff'], tone = hs.map(c => muCol(muBlend(muShade(c, playing ? -.3 : -.5), '#ffffff', playing ? Math.min(.4, bass * .5) : 0)));
      for (let y = 1; y < y1; y++) for (let x = Math.max(1, W - 80); x < W - 1; x++) { const z = y * W + x; if (P[z] === from) P[z] = tone[((Math.floor((Math.hypot(x - W + 26, (y - H + 2) * 1.04) - 14) / 6) - Math.floor(now / 420)) % 5 + 5) % 5]; } }
    if (DK.skin === 'givre') for (let i = 0; i < 6; i++) { const x = 4 + muHash(i, 7, 5) * (W - 9) | 0, y = 4 + muHash(i, 8, 5) * (y1 - 9) | 0, v = Math.sin(now / 700 + i * 2.1); if (Math.hypot(x - cx, y - cy) < Rp + 5 || v < .5) continue; put(x, y, 0xffffffff); if (v > .85) for (const [q, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) put(x + q, y + j, 0xffffffff); }
    if (DK.skin === 'verre') { const c = muCol(muBlend(T.ACCENT, '#ffffff', Math.min(.7, bass * .8))), d = muCol(muShade(T.ACCENT, -.45 + .4 * bass)); rect(2, 1, W - 4, 1, c); rect(1, 2, 1, y1 - 2, c); rect(W - 2, 2, 1, y1 - 2, c); rect(1, y1, W - 2, 2, c); rect(3, 2, W - 6, 1, d); rect(2, 3, 1, y1 - 4, d); rect(W - 3, 3, 1, y1 - 4, d); rect(2, y1 - 1, W - 4, 1, d); }
    if (DK.skin === 'arcade' && big) [T.DANGER, T.WARN, T.ACCENT_2, T.ACCENT].forEach((c, i) => { const x = Math.round(W * .36) + i * 8, on = playing && (L[i * 5 + 1] || 0) > .45, k = c || T.ACCENT; rect(x, y1 + 1, 5, 3, OL); rect(x + 1, y1 + 1, 3, 2, muCol(on ? muBlend(k, '#ffffff', .45) : muShade(k, -.4))); });
    // le plateau : bord métallique éclairé en biais, points stroboscopiques, tapis
    for (let y = -Rp; y <= Rp; y++) for (let x = -Rp; x <= Rp; x++) { const d2 = x * x + y * y; if (d2 > Rp * Rp + Rp * .8 || d2 < (Rp - 2) ** 2) continue; const v = -(x + y) / Rp; put(cx + x, cy + y, muCol(v > .55 ? DK.rim[0] : v < -.7 ? muShade(DK.rim[1], -.45) : DK.rim[1])); }
    const st = Math.max(20, Math.round(Rp * 1.1)); for (let i = 0; i < st; i++) { const t = (mp.deckAng + i * 360 / st) * Math.PI / 180; put(cx + Math.cos(t) * (Rp - .4), cy + Math.sin(t) * (Rp - .4), i % 2 ? muCol(DK.rim[0]) : OL); }
    muPixRecord(b, cx, cy, R, mp.deckAng, mp.coverImg);
    if (big) {  // le potentiomètre suit le volume, le voyant s'allume pendant la lecture
      const fx = W - 11, f0 = Math.round(H * .46), f1 = y1 - 8, ky = Math.round(f1 - 1 - (f1 - f0 - 2) * Math.max(0, Math.min(1, mu.settings.volume ?? mp.cur?.vol ?? .5))); rect(fx - 2, ky - 1, 7, 4, OL); rect(fx - 1, ky, 5, 2, muCol(DK.metal[1])); rect(fx - 1, ky, 5, 1, muCol(DK.metal[0])); put(fx + 1, ky, A1);
      const bx = cx + Rp + 6, by = y1 - 11; if (bx + 8 < fx - 5) put(bx + 2, by + 2, playing ? A2 : muCol('#3a3a44'));
      if (DK.skin === 'arcade') { const vx = cx + Rp + 5, vy = Math.round(H * .5); if (vx + 11 < fx - 5) { rect(vx - 1, vy - 1, 12, 11, OL); rect(vx, vy, 10, 9, muCol('#0a0a12')); for (let k = 0; k < 3; k++) for (let i = 0; i < 4; i++) { const on = playing && (L[k * 7 + 2] || 0) * 4.4 > i + .3; rect(vx + 1 + k * 3, vy + 7 - i * 2, 2, 1, muCol(on ? i > 2 ? T.DANGER : i > 1 ? T.WARN : T.ACCENT_2 || T.ACCENT : '#1f2030')); } } }  // le petit écran de la borne
    }
    // le bras : il se pose sur le bord et avance vers l'étiquette avec le morceau ; à l'arrêt il attend sur son repose-bras
    const dx = cx - pvx, dy = cy - pvy, D = Math.hypot(dx, dy), Lr = D * .93;
    const at = rho => { const c = Math.max(-1, Math.min(1, (D * D + Lr * Lr - rho * rho) / (2 * D * Lr))); return Math.atan2(dy, dx) - Math.acos(c); };
    const dur = muAudio?.duration || mp.length || 0, pos = muAudio?.currentTime || mp.resume || 0, prog = dur ? Math.max(0, Math.min(1, pos / dur)) : 0;
    const target = mp.cur ? at(R * .94 - (R * .94 - R * .47) * prog) : at(R * 1.25), dt = Math.min(64, now - (mp.armAt || now)); mp.armAt = now;
    mp.arm = mp.arm == null ? at(R * 1.25) : mp.arm + (target - mp.arm) * Math.min(1, dt * .006);
    mp.lift = (mp.lift ?? 1) + ((playing ? 0 : 1) - (mp.lift ?? 1)) * Math.min(1, dt * .008);
    const [m0, m1, m2] = DK.metal.map(muCol), A = mp.arm, ca = Math.cos(A), sa = Math.sin(A), sx = pvx + ca * Lr, sy = pvy + sa * Lr, hl = big ? 7 : 4, hx = sx - ca * hl, hy = sy - sa * hl, o = 1 + Math.round(mp.lift * 2), cw = big ? 7 : 5;
    { const seen = new Set(), P = b.P; for (let i = 6, n = Math.round(Lr); i <= n; i++) for (let q = 0; q < 2; q++) { const X = Math.round(pvx + ca * i + o + q), Y = Math.round(pvy + sa * i + o + 1), z = Y * W + X; if (X < 1 || Y < 1 || X >= W - 1 || Y >= H || seen.has(z)) continue; seen.add(z); const v = P[z]; P[z] = (0xff000000 | (v >> 16 & 255) * .55 << 16 | (v >> 8 & 255) * .55 << 8 | (v & 255) * .55) >>> 0; } }  // l'ombre portée, en fondu
    line(pvx - ca * 2, pvy - sa * 2, pvx - ca * cw, pvy - sa * cw, OL, big ? 7 : 5); line(pvx, pvy, hx, hy, OL, 4); line(hx, hy, sx, sy, OL, big ? 6 : 5);
    line(pvx - ca * 2, pvy - sa * 2, pvx - ca * cw, pvy - sa * cw, m1, big ? 5 : 3); line(pvx - ca * (cw - 1), pvy - sa * (cw - 1), pvx - ca * cw, pvy - sa * cw, m2, big ? 5 : 3); put(pvx - ca * 4 - 1, pvy - sa * 4 - 1, m0); put(pvx - ca * 5 - 1, pvy - sa * 5 - 1, m0);
    line(pvx, pvy, hx, hy, DK.glow ? muCol(muBlend(DK.metal[1], '#ffffff', .25 + .5 * bass)) : m1, 2); line(pvx, pvy - 1, hx, hy - 1, m0, 1);
    if (DK.tube) { const G = muCol('#e8bf62'), Gd = muCol('#8a5f1f'), n = Math.round(Lr - hl), O = muCol(DK.metal[2]);  // la matière du tube, posée par-dessus
      for (let i = 2; i < n; i++) { const X = pvx + ca * i, Y = pvy + sa * i, q = i / n, two = (a, c) => { put(X, Y, a); put(X, Y - 1, c); };
        if (DK.tube === 'bambou') { if (i % 9 === 4) two(O, O); else if (i % 9 === 5) two(m0, m0); }
        else if (DK.tube === 'bagues') { if (i % 12 === 6) two(Gd, G); else if (i % 12 === 7) two(G, G); }
        else if (DK.tube === 'torsade') { if (i % 6 < 3) two(m1, m1); else two(m0, m0); if (i % 6 === 0) put(X, Y, O); }
        else if (DK.tube === 'damier') { const a = (i >> 1) & 1, B = muCol('#1b1c22'); put(X, Y, a ? B : m0); put(X, Y - 1, a ? m0 : B); }
        else if (DK.tube === 'serpent') { const a = (i + Math.floor(now / 160)) % 6; two(a < 2 ? O : a < 4 ? m1 : muCol('#8cc657'), a === 0 ? O : a < 3 ? m1 : m0); }
        else if (DK.tube === 'cristal') { const a = Math.abs(q * 1.6 - (now / 1500) % 2.2); two(muCol(muBlend('#5fb4d4', '#ffffff', Math.max(0, 1 - a * 7))), i % 8 === 3 ? muCol('#ffffff') : muCol(muBlend('#b9ebf8', '#ffffff', Math.max(0, 1 - a * 7)))); }
        else if (DK.tube === 'chaud') { const h = Math.max(0, Math.min(1, (q - .72 + .5 * bass) * 2.6)); if (h > 0) { const c = h < .5 ? muBlend('#5a5c66', '#e2331f', h * 2) : muBlend('#e2331f', '#ffd36a', h * 2 - 1); two(muCol(c), muCol(muBlend(c, '#ffffff', .25 * h))); } }
        else { const c = DK.tube === 'titane' ? (q < .5 ? muVif('#e0b45c', '#b45fc4', q * 2) : muVif('#b45fc4', '#4f9ff0', q * 2 - 1)) : `#${[0, 2, 4].map(k => Math.round(150 + 105 * Math.sin(q * 7 - now / 520 + k * 1.047 * 2)).toString(16).padStart(2, '0')).join('')}`; two(muCol(c), muCol(muBlend(c, '#ffffff', .45))); } } }
    line(hx, hy, sx, sy, muCol('#1b1b22'), big ? 4 : 3); line(hx - ca, hy - sa, hx + ca, hy + sa, m1, big ? 4 : 3); put(sx - ca * 2, sy - sa * 2, A1); if (big) { put(sx - ca * 3, sy - sa * 3, A1); put(sx - ca * 2 - 1, sy - sa * 2, m0); }  // la tête de lecture et sa cellule
    const pr = big ? 4 : 3; disc(pvx, pvy, pr, OL); disc(pvx, pvy, pr - 1, m1); put(pvx - 1, pvy - 1, m0); put(pvx, pvy - 1, m0); put(pvx - 1, pvy, m0); rect(pvx, pvy, 1, 1, OL); if (big) { put(pvx + 1, pvy + 2, m2); put(pvx + 2, pvy + 1, m2); }
    const [ox, oy] = muPixShow(g, b, w, h, s), lr = muLabelR(R);
    muSharpLabel(g, ox + (cx + .5) * s, oy + (cy + .5) * s, (lr - .5) * s, mp.deckAng, mp.coverImg, s);
  }
  /* la pochette et son disque : le disque sort quand la musique joue, rentre à la pause */
  function muSleeve(g, w, h, now, playing) {
    const s = Math.max(2, Math.round(h / 68)), W = Math.floor(w / s), H = Math.floor(h / s), b = muPixBuf('pxSlv', W, H), {rect, disc} = muPixKit(b), n = Math.min(H - 3, Math.floor(W * .74)), R = Math.floor(n / 2) - 2;
    const dt = Math.min(64, now - (mp.slvAt || now)); mp.slvAt = now; mp.out = (mp.out ?? 0) + ((playing ? 1 : .45) - (mp.out ?? 0)) * Math.min(1, dt * .006);
    const cx = 1 + (n >> 1) + Math.round((W - 3 - n / 2 - R - 1) * mp.out), cy = 1 + (n >> 1), K = muCol(muShade(T.BG || T.CARD, -.6));
    rect(2, n + 1, W - 5, 2, 0x66000000); disc(cx, cy, R + 1, K); muPixRecord(b, cx, cy, R, mp.deckAng || 0, mp.coverImg);
    rect(0, 0, n + 2, n + 2, K); rect(n + 2, 1, 1, n, 0x66000000);
    const u = n; if (!mp.coverImg) {  // sans pochette : un soleil tramé aux couleurs du thème
      const c = [muShade(T.ACCENT, -.72), muShade(T.ACCENT, -.5), muShade(T.ACCENT, -.2), T.ACCENT].map(muCol), sun = [muCol(T.ACCENT_2 || T.ACCENT), muCol(muBlend(T.ACCENT_2 || T.ACCENT, '#ffffff', .45))], Q = u >> 1, r = u * .27;
      for (let y = 0; y < u; y++) for (let x = 0; x < u; x++) { const v = y / u * 3 + ((x & 1) * 2 ^ (y & 1) * 3) / 4 * .9, dx = x - Q, dy = y - u * .44; let p = c[Math.min(3, Math.floor(v))]; if (dx * dx + dy * dy < r * r && !(dy > 0 && y % 4 === 0)) p = sun[dy < -r * .3 ? 1 : 0]; if (y > u * .78) p = c[(y - (u * .78 | 0)) % 3 ? 0 : 1]; b.P[(y + 1) * W + x + 1] = p; }
    }
    const [ox, oy] = muPixShow(g, b, w, h, s);
    if (mp.coverImg) { const im = mp.coverImg, m = Math.min(im.width, im.height); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(im, (im.width - m) / 2, (im.height - m) / 2, m, m, ox + s, oy + s, u * s, u * s); }
    g.fillStyle = 'rgba(255,255,255,.28)'; g.fillRect(ox + s, oy + s, u * s, s); g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(ox + s, oy + 2 * s, s, (u - 1) * s); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(ox + s, oy + u * s, u * s, s); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(ox + u * s, oy + s, s, u * s);  // le carton : arêtes claires et sombres
  }
  // la platine, la pochette avec son disque, ou la pochette seule, à la taille réelle du canevas (petit lecteur et widget)
  function muDisc(g, w, h) {  // le disque seul, sans socle
    const S = Math.min(w, h), s = Math.max(2, Math.round(S / 72)), n = Math.floor(S / s) - 1 | 1, c = n >> 1, b = muPixBuf('pxMini', n, n), {disc} = muPixKit(b);
    disc(c, c, c, muCol(T.ACCENT)); muPixRecord(b, c, c, c - 1, mp.deckAng || 0, mp.coverImg);
    const [ox, oy] = muPixShow(g, b, w, h, s); muSharpLabel(g, ox + (c + .5) * s, oy + (c + .5) * s, (muLabelR(c - 1) - .5) * s, mp.deckAng || 0, mp.coverImg, s);
  }
  function muSmallArt(cv, now) {
    const r = cv.getBoundingClientRect(), k = devicePixelRatio || 1, w = Math.round(cv.offsetWidth * k), h = Math.round(cv.offsetHeight * k); if (!w || !h) return;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    const g = cv.getContext('2d'), playing = !!(muAudio && !muAudio.paused); g.clearRect(0, 0, w, h);
    const look = muLook(), wide = w > h * 1.2;
    if (look === 'deck' && wide) return muDeck(g, w, h, now, playing);
    if ((look === 'deck' || look === 'sleeve') && wide) return muSleeve(g, w, h, now, playing);
    if (look !== 'cover') return muDisc(g, w, h, now);
    if (mp.coverImg) { const im = mp.coverImg, m = Math.min(im.width, im.height), d = Math.min(w, h); g.drawImage(im, (im.width - m) / 2, (im.height - m) / 2, m, m, (w - d) / 2, (h - d) / 2, d, d); }
    else { g.fillStyle = T.CARD_ALT; g.fillRect(0, 0, w, h); }
  }
  function muSpin(now) {  // the record speeds up fast and slows down like a real turntable (shared by the big cover and the portable player)
    const playing = muAudio && !muAudio.paused;
    mp.spin = playing ? Math.min(1.4, (mp.spin || 0) + .35) : (mp.spin || 0) * .9 < .01 ? 0 : (mp.spin || 0) * .9;
    const dt = now - (mp.coverAt || now);
    mp.angle = ((mp.angle || 0) + (mp.spin || 0) * dt / 70) % 360; mp.coverAt = now;
    mp.deckAng = ((mp.deckAng || 0) + (mp.spin || 0) / 1.4 * MU_RPM * dt / 1000) % 360;
  }
  const muInner = e => { if (!e) return 0; const cs = getComputedStyle(e); return e.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); };  // largeur sans le rembourrage (l'écran du Deluxe en a)
  const muVif = (a, b, f) => {  // le mélange de deux couleurs, ravivé au milieu : deux teintes opposées ne passent plus par le gris
    const A = muHex(a), B = muHex(b), q = A.map((v, i) => v + (B[i] - v) * f), hi = Math.max(...q), lo = Math.min(...q), w = 4 * f * (1 - f), sat = c => (Math.max(...c) - Math.min(...c)) / Math.max(1, Math.max(...c));
    const want = sat(A) + (sat(B) - sat(A)) * f, have = (hi - lo) / Math.max(1, hi), k = have > .02 ? 1 + (Math.min(3, want / have) - 1) * w : 1, top = hi + (Math.max(...A) + (Math.max(...B) - Math.max(...A)) * f - hi) * w;
    return '#' + q.map(v => Math.round(Math.max(0, Math.min(255, top - (hi - v) * k * top / Math.max(1, hi)))).toString(16).padStart(2, '0')).join('');
  };
  const muBarCol = f => {  // les teintes d'une barre à la hauteur f (0 grave … 1 aigu) : 4 paliers, chacun avec son côté clair et son côté sombre
    const hue = f < .5 ? muVif(T.ACCENT, T.DANGER, f * 2) : muVif(T.DANGER, T.ACCENT_2, f * 2 - 1), tiers = [muShade(hue, -.38), muShade(hue, -.15), hue, muBlend(hue, '#ffffff', .3)];
    return {tiers: tiers.map(c => [c, muBlend(c, '#ffffff', .25), muShade(c, -.38)]), cap: muBlend(hue, '#ffffff', .7), peak: muBlend(hue, '#ffffff', .5)};
  };
  function muPixBar(g, x, y0, h, Hb, w, c, dir) {  // une barre en relief qui part de y0, vers le haut (dir -1) ou vers le bas (dir 1)
    for (let r = 0; r < h; r++) {
      const y = y0 + r * dir, tier = Math.min(3, Math.floor(r / Hb * 4)), edge = tier > 0 && Math.floor((r - 1) / Hb * 4) < tier, [main, light, dark] = c.tiers[tier];
      if (r === h - 1 && h > 1) { g.fillStyle = c.cap; g.fillRect(x, y, w, 1); continue; }
      g.fillStyle = main; g.fillRect(x, y, w, 1);
      if (edge) { g.fillStyle = c.tiers[tier - 1][0]; for (let k = (y & 1); k < w; k += 2) g.fillRect(x + k, y, 1, 1); }  // tramé entre deux paliers
      if (w > 2) { g.fillStyle = light; g.fillRect(x, y, 1, 1); g.fillStyle = dark; g.fillRect(x + w - 1, y, 1, 1); }
    }
  }
  function muPixSpectrum(cv, cssH, now, demo) {
    const avail = muInner(cv.parentElement); if (!avail) return;
    const P = Math.max(2, Math.round((demo ? 2 : 3) * devicePixelRatio)) / devicePixelRatio, cols = Math.floor(avail / P), rows = Math.floor(cssH / P);
    if (cv.width !== cols || cv.height !== rows) { cv.width = cols; cv.height = rows; cv.style.width = cols * P + 'px'; cv.style.height = rows * P + 'px'; }
    const s = cv._s ||= {}, g = cv.getContext('2d'), playing = demo || (muAudio && !muAudio.paused);
    const N = Math.max(12, Math.min(48, Math.floor(cols / 6))), bw = Math.floor(cols / N), inner = Math.max(2, bw - (bw > 4 ? 2 : 1)), off = Math.floor((cols - N * bw) / 2) + Math.floor((bw - inner) / 2);
    const base = rows - 2, Hb = base;  // the 2 last rows hold the shadow
    if (s.n !== N) { s.n = N; s.display = Array(N).fill(0); s.peaks = Array(N).fill(0); s.peakAt = Array(N).fill(0); s.key = ''; }
    if (s.key !== T.ACCENT + T.DANGER + T.ACCENT_2) {
      s.key = T.ACCENT + T.DANGER + T.ACCENT_2;
      s.cols = Array.from({length: N}, (_, i) => muBarCol(i / Math.max(1, N - 1)));
    }
    const dt = Math.min(.25, (now - (s.at || now)) / 1000); s.at = now;
    const per = r => 1 - (1 - r) ** (dt / .25), up = per(.92), down = per(.25), fall = .55 ** (dt / .25), t = now / 1000;
    g.clearRect(0, 0, cols, rows);
    g.fillStyle = T.CARD_ALT;
    for (const q of [.25, .5, .75]) { const y = base - 1 - Math.round(q * (Hb - 1)); for (let x = (y & 1) * 2; x < cols; x += 4) g.fillRect(x, y, 1, 1); }  // dotted grid
    for (let i = 0; i < N; i++) {
      const f0 = i / Math.max(1, N - 1), raw = demo ? muVisDemo(f0, t) : playing ? muBandAt(f0) : 0;
      const target = playing ? raw : .05 + .04 * (1 + Math.sin(t * 2.2 + i * .5)) / 2;  // at rest: a slow breathing wave instead of a flat line
      s.display[i] = target > s.display[i] ? target : s.display[i] + (target - s.display[i]) * down; if (!(s.display[i] >= 0)) s.display[i] = 0;
      if (raw >= s.peaks[i]) { s.peaks[i] = raw; s.peakAt[i] = t; } else if (t - s.peakAt[i] > .5) s.peaks[i] *= fall;
      const c = s.cols[i], x = off + i * bw, h = Math.max(1, Math.min(Hb, Math.round(s.display[i] * Hb)));
      const top = base - h, py = s.peaks[i] > .06 ? base - 1 - Math.min(Hb - 1, Math.round(s.peaks[i] * Hb)) : -1, peak = py >= 0 && py < top;
      g.fillStyle = 'rgba(0, 0, 0, .2)'; g.fillRect(x + 2, top + 2, inner, h); if (peak) g.fillRect(x + 2, py + 2, inner, 1);  // drop shadow
      g.fillStyle = 'rgba(0, 0, 0, .42)'; g.fillRect(x + 1, top + 1, inner, h); if (peak) g.fillRect(x + 1, py + 1, inner, 1);
      muPixBar(g, x, base - 1, h, Hb, inner, c, -1);
      if (peak) { for (let r = 1; r < 5 && py + r < top - 1; r++) { g.globalAlpha = .3 - r * .06; g.fillStyle = c.tiers[2][0]; g.fillRect(x, py + r, inner, 1); } g.globalAlpha = 1; g.fillStyle = c.peak; g.fillRect(x, py, inner, 1); }
    }
  }
  // SUPER VISUALISER (level 100): taller, hue that drifts along the bars, light-to-bright bars with a bright cap, glow, a mirrored fading reflection,
  // a floor line that pulses with the bass and sparks that fly off the peaks
  function muSuperSpectrum(cv, cssH, now, demo) {
    const c0 = muVisCanvas(cv, cssH, demo ? 2 : 3); if (!c0) return; const {g, cols, rows} = c0, s = cv._sup ||= {}, playing = demo || (muAudio && !muAudio.paused), t = now / 1000, L = muSpec.levels;
    const N = Math.max(12, Math.floor(cols / 6)), off = (cols - N * 6 + 2) >> 1, Hb = Math.floor(rows * .74), base = Hb + 1, refl = rows - base - 1, v = muVisLevels(s, N, now, null, demo), mid = cols / 2;
    if (s.n !== N) Object.assign(s, {n: N, sparks: [], echo: [], k: 0, ring: 2, av: 0, dust: Array.from({length: 34}, (_, i) => ({x: muHash(i, 1, 9), y: muHash(i, 2, 9), z: .3 + .7 * muHash(i, 3, 9)}))});
    const dt = s.dt, bass = demo ? muVisDemo(.05, t) : playing ? (L[0] + L[1] + L[2]) / 3 || 0 : 0; s.av += (bass - s.av) * Math.min(1, dt * 3); s.ring += dt * 1.5; s.k = Math.max(0, s.k - dt * 3.6);
    if (bass > .3 && bass > s.av * 1.12 && s.k < .3) { s.k = 1; s.ring = 0; } s.hue = ((s.hue || 0) + dt * (.04 + .22 * bass)) % 1;
    const hue = f => { f = (f % 1 + 1) % 1; return f < 1 / 3 ? muVif(T.ACCENT, T.DANGER, f * 3) : f < 2 / 3 ? muVif(T.DANGER, T.ACCENT_2, f * 3 - 1) : muVif(T.ACCENT_2, T.ACCENT, f * 3 - 2); };
    g.clearRect(0, 0, cols, rows);
    for (const d of s.dust) {  // la poussière fuit le centre, plus vite sur les basses, en traits
      const q = d.x - .5, sp = (.05 + .5 * s.k + .12 * bass) * d.z * (.3 + Math.abs(q) * 2); d.x += (q < 0 ? -1 : 1) * sp * dt; if (d.x < 0 || d.x > 1) { d.x = .5 + (Math.random() - .5) * .16; d.y = Math.random(); }
      const l = 1 + Math.round(sp * 9); g.globalAlpha = Math.min(1, Math.abs(q) * 3) * d.z * .55; g.fillStyle = d.z > .75 ? T.ACCENT_2 : T.ACCENT; g.fillRect(Math.round(d.x * cols) - (q > 0 ? l : 0), Math.round(d.y * (base - 3)), l, 1);
    }
    if (now - (s.eAt || 0) > 110) { s.eAt = now; s.echo.unshift(v.slice()); s.echo.length = Math.min(4, s.echo.length); }
    const cs = Array.from({length: N}, (_, i) => hue(i / N * .8 + s.hue));
    for (let k = s.echo.length - 1; k > 0; k--) { g.globalAlpha = .34 - k * .075; for (let i = 0; i < N; i++) { const h = Math.round(s.echo[k][i] * Hb); if (h > 2) { g.fillStyle = cs[i]; g.fillRect(off + i * 6, Math.max(0, base - h - k * 3), 4, 1); } } }  // les échos : les hauteurs d'avant, qui s'envolent
    for (let i = 0; i < N; i++) {
      const x = off + i * 6, h = Math.max(1, Math.min(Hb, Math.round(v[i] * Hb))), wave = Math.max(0, 1 - Math.abs(Math.abs(x + 2 - mid) / mid - s.ring * 1.15) * 7) * Math.max(0, 1 - s.ring), c = wave > .04 ? muBlend(cs[i], '#ffffff', .65 * wave) : cs[i], lit = muBlend(c, '#ffffff', .38), dk = muShade(c, -.38), low = muShade(c, -.3), cap = muBlend(c, '#ffffff', .8);
      g.globalAlpha = .1 + .16 * s.k; g.fillStyle = c; g.fillRect(x - 1, base - h - 1, 6, h + 1); g.globalAlpha = 1;
      for (let r = 0; r < h; r++) { const y = base - 1 - r, f = r / Hb; g.fillStyle = f < .22 && ((r & 1) || f < .14) ? low : f > .72 ? lit : c; g.fillRect(x, y, 4, 1); }
      g.fillStyle = lit; g.fillRect(x, base - h, 1, h); g.fillStyle = dk; g.fillRect(x + 3, base - h, 1, h); g.fillStyle = cap; g.fillRect(x, base - h, 4, 1);
      const py = base - 2 - Math.round(s.pk[i] * (Hb - 1)); if (py < base - h - 1 && py >= 0) { g.fillStyle = cap; g.fillRect(x, py, 4, 1); }
      if (v[i] > .5 && v[i] >= s.pk[i] - .01 && s.sparks.length < 90 && Math.random() < .16) s.sparks.push({x: x + 2, y: base - h, vx: (Math.random() - .5) * 16, vy: -(8 + Math.random() * 16), a: 1, c: cap});
      for (let r = 0; r < Math.min(h, refl); r++) { g.globalAlpha = .42 * (1 - r / refl); g.fillStyle = c; g.fillRect(x + Math.round(Math.sin(t * 3.4 + r * 1.2) * Math.min(1, r * .4)), base + 1 + r, 4, 1); } g.globalAlpha = 1;
    }
    const w = Math.round(cols * (.5 + .5 * Math.min(1, s.k * 1.4))); g.fillStyle = muBlend(muBlend(T.CARD_ALT, T.ACCENT, .45), '#ffffff', .75 * s.k); g.fillRect((cols - w) >> 1, base, w, 1);
    s.sparks = s.sparks.filter(p => { p.a -= dt * 1.4; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 38 * dt; if (p.a <= 0 || p.y > base) return false; g.globalAlpha = p.a; g.fillStyle = p.c; g.fillRect(Math.round(p.x), Math.round(p.y), 1, 1); return true; }); g.globalAlpha = 1;
  }
  // muBandAt(f) : le niveau du son à la hauteur f (0 grave … 1 aigu) ; à l'arrêt, une respiration lente
  const muBandAt = f => { const L = muSpec.fine || muSpec.levels, p = Math.max(0, Math.min(1, f)) * (L.length - 1), i = Math.floor(p); return Math.max(0, Math.min(1, L[i] + ((L[i + 1] ?? L[i]) - L[i]) * (p - i))) || 0; };
  function muVisCanvas(cv, cssH, pix = 3) {
    const avail = muInner(cv.parentElement); if (!avail) return null;
    const P = Math.max(2, Math.round(pix * devicePixelRatio)) / devicePixelRatio, cols = Math.floor(avail / P), rows = Math.floor(cssH / P); if (cols < 8 || rows < 4) return null;
    if (cv.width !== cols || cv.height !== rows) { cv.width = cols; cv.height = rows; cv.style.width = cols * P + 'px'; cv.style.height = rows * P + 'px'; }
    return {g: cv.getContext('2d'), cols, rows};
  }
  // les niveaux d'une toile, qui montent d'un coup et retombent doucement
  function muVisLevels(s, N, now, at, demo) {
    if (s.v?.length !== N) { s.v = Array(N).fill(0); s.pk = Array(N).fill(0); s.pt = Array(N).fill(0); }
    const playing = demo || (muAudio && !muAudio.paused), dt = Math.min(.1, (now - (s.at || now)) / 1000), t = now / 1000, down = 1 - .02 ** dt; s.at = now; s.dt = dt;
    for (let i = 0; i < N; i++) { const f = at ? at(i) : i / Math.max(1, N - 1), raw = demo ? muVisDemo(f, t) : playing ? muBandAt(f) : .05 + .035 * Math.sin(t * 2 + i * .5); s.v[i] = raw > s.v[i] ? s.v[i] + (raw - s.v[i]) * Math.min(1, dt * 60) : s.v[i] + (raw - s.v[i]) * down; if (s.v[i] >= s.pk[i]) { s.pk[i] = s.v[i]; s.pt[i] = now; } else s.pk[i] = Math.max(s.v[i], s.pk[i] - dt * 1.6 * Math.max(0, (now - s.pt[i]) / 1000 - .5)); }
    return s.v;
  }
  const muVisDemo = (f, t) => Math.max(.04, (.85 - f * .5) * (.55 + .45 * Math.sin(t * 5 + f * 9)) * (.7 + .3 * Math.sin(t * 2.3 + f * 23)));  // une fausse musique pour les aperçus à l'arrêt
  const muVisCols = (s, N) => { const k = N + T.ACCENT + T.DANGER + T.ACCENT_2; if (s.ck !== k) { s.ck = k; s.c = Array.from({length: N}, (_, i) => muBarCol(i / Math.max(1, N - 1))); } return s.c; };
  const muVisGrid = (g, cols, rows) => { g.fillStyle = T.CARD_ALT; for (const q of [.25, .5, .75]) { const y = Math.round(q * (rows - 1)); for (let x = (y & 1) * 2; x < cols; x += 4) g.fillRect(x, y, 1, 1); } };
  const MU_VIS = {  // tous en gros pixels, dans la même matière que les barres
    // la courbe du son, comme dans un égaliseur de studio : pleine dessous, avec au-dessus le trait des derniers sommets
    courbe(s, g, cols, rows, now, demo) {
      const n = cols >> 1, H = rows - 2, C = muVisCols(s, n), lisse = a => a.map((x, i) => ((a[i - 2] ?? x) + 2 * (a[i - 1] ?? x) + 3 * x + 2 * (a[i + 1] ?? x) + (a[i + 2] ?? x)) / 9), v = lisse(lisse(muVisLevels(s, n, now, null, demo))), pk = lisse(lisse(s.pk)); muVisGrid(g, cols, rows);
      let p = null; for (let i = 0; i < n; i++) {
        const c = C[i], x = i * 2, h = Math.max(1, Math.min(H, Math.round(v[i] * 1.3 * H))), top = rows - h, y = Math.min(top - 2, rows - 1 - Math.round(Math.min(1, pk[i] * 1.3) * H)), a = p == null ? top : p; p = top;
        for (let r = top; r < rows; r++) { const f = (rows - r) / rows; g.fillStyle = c.tiers[Math.max(0, Math.min(3, Math.floor(f * 4 + ((r + i) & 1) * .5 - .25)))][0]; g.globalAlpha = .4 + .5 * f; g.fillRect(x, r, 2, 1); } g.globalAlpha = 1;
        g.fillStyle = c.tiers[3][0]; g.fillRect(x, Math.min(top, a), 2, Math.abs(top - a) + 2); g.fillStyle = c.cap; g.fillRect(x, top, 2, 1);
        if (y >= 0 && y < top - 2) { g.globalAlpha = .75; g.fillStyle = c.peak; g.fillRect(x, y, i & 1 ? 1 : 2, 1); g.globalAlpha = 1; }
      }
    },
    // une aurore boréale : deux voiles de lumière qui ondulent, tirés vers le haut par chaque note, et leur reflet sur l'eau
    aurore(s, g, cols, rows, now, demo) {
      const n = cols >> 1, C = muVisCols(s, n), t = now / 1000, v = muVisLevels(s, n, now, null, demo), sol = Math.round(rows * .8); s.st ||= Array.from({length: 26}, (_, i) => [muHash(i, 1, 3), muHash(i, 2, 3), muHash(i, 3, 3)]);
      for (const [a, b, c] of s.st) { g.globalAlpha = .15 + .55 * Math.max(0, Math.sin(t * 1.1 + c * 20)); g.fillStyle = '#ffffff'; g.fillRect(Math.round(a * cols), Math.round(b * sol * .8), 1, 1); }
      const voile = (k, force) => { for (let i = 0; i < n; i++) {
        const x = i / n, q = k ? v[n - 1 - i] : v[i], pli = .5 + .5 * Math.sin(x * 26 + t * (k ? -1.1 : 1.5) + 2.2 * Math.sin(x * 7 - t * .6)), y = Math.round(sol - 4 - (k ? 4 : 0) - 2.6 * Math.sin(x * 7 + t * .8 + k * 2) - 1.6 * Math.sin(x * 15 - t * 1.1)), h = Math.round((.12 + 1.05 * q) * (sol - 3) * (.62 + .38 * pli)), c = C[k ? n - 1 - i : i], A = force * (.5 + .5 * pli) * (.45 + .55 * Math.min(1, q * 1.6));
        g.fillStyle = c.tiers[2][0]; let bas = y; for (let r = 0; r < 6; r++) { const haut = Math.max(0, y - Math.round(h * [.12, .28, .46, .64, .82, 1][r]) - ((i + r) & 1)); if (haut >= bas) continue; g.globalAlpha = A * [1, .72, .5, .32, .18, .08][r]; g.fillRect(i * 2, haut, 2, bas - haut); bas = haut; }
        g.globalAlpha = Math.min(1, A * 1.5); g.fillStyle = c.cap; g.fillRect(i * 2, y, 2, 1);
        if (!k) for (let r = sol + 1; r < rows; r++) if ((r + i + Math.floor(t * 3)) % 3) { g.globalAlpha = A * .5 * (1 - (r - sol) / (rows - sol + 1)); g.fillStyle = c.tiers[1][0]; g.fillRect(i * 2 + Math.round(Math.sin(t * 2.4 + r * 1.7)), r, 2, 1); }
      } g.globalAlpha = 1; };
      voile(1, .5); voile(0, 1); g.globalAlpha = .5; g.fillStyle = muBlend(T.BG, T.ACCENT, .4); g.fillRect(0, sol, cols, 1); g.globalAlpha = 1;
    },
    // deux rubans qui coulent : grands avec les graves, serrés avec les voix, frémissants avec les aigus
    onde(s, g, cols, rows, now, demo) {
      const mid = (rows - 1) / 2, n = cols >> 1, C = muVisCols(s, n), t = now / 1000, v = muVisLevels(s, 3, now, i => [.07, .4, .72][i], demo), a = s.a ||= [0, 0, 0]; for (let i = 0; i < 3; i++) a[i] += (v[i] - a[i]) * Math.min(1, s.dt * 7); muVisGrid(g, cols, rows);
      const at = (i, k) => { const x = i / (n - 1), en = Math.sin(Math.PI * x) ** .7, q = a[0] * .62 * Math.sin(x * 8.5 - t * 2.1 + k) + a[1] * .34 * Math.sin(x * 19 - t * 3.4 + k * 2.3) + a[2] * .2 * Math.sin(x * 41 - t * 5.2 + k); return Math.round(mid - Math.max(-1, Math.min(1, q * en * (k ? -1.4 : 2))) * (mid - 2)); };
      for (const k of [1.4, 0]) { let p = null; for (let i = 0; i < n; i++) {
        const Y = at(i, k), y0 = p == null ? Y : Math.min(Y, p), y1 = p == null ? Y : Math.max(Y, p), c = C[k ? n - 1 - i : i]; p = Y;
        if (k) { g.fillStyle = c.tiers[0][0]; g.fillRect(i * 2, y0, 2, y1 - y0 + 2); continue; }
        const lo = Math.min(Y, Math.round(mid)), hi = Math.max(Y, Math.round(mid)); g.globalAlpha = .22; g.fillStyle = c.tiers[1][0]; for (let y = lo; y <= hi; y++) if ((y + i) & 1) g.fillRect(i * 2, y, 2, 1); g.globalAlpha = 1;
        g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(i * 2, y1 + 3, 2, 1); g.fillStyle = c.tiers[2][0]; g.fillRect(i * 2, y0, 2, y1 - y0 + 3); g.fillStyle = c.tiers[2][2]; g.fillRect(i * 2, y1 + 2, 2, 1); g.fillStyle = c.cap; g.fillRect(i * 2, Y, 2, 1);
      } }
    },
    // des flammes en gros pixels : quatre couleurs à plat, des pointes qui dansent, quelques étincelles
    feu(s, g, cols, rows, now, demo) {
      const n = cols >> 1, v = muVisLevels(s, n, now, null, demo), t = now / 1000, C = [muShade(T.DANGER, -.35), T.DANGER, muBlend(T.DANGER, T.WARN, .6), muBlend(T.WARN, '#ffffff', .45)];
      for (let i = 0; i < n; i++) {
        const l = (v[i] * 2 + v[Math.max(0, i - 2)] + v[Math.min(n - 1, i + 2)]) / 4, d = Math.abs(((i / 6 + Math.sin(t * 1.7 + i * .07) * .35) % 1 + 1) % 1 - .5) * 2, k = .5 + .5 * Math.sin(Math.floor(i / 6) * 2.4 + t * 6), H = Math.max(2, Math.min(1.1, .14 + l * 1.3) * rows * (.42 + .58 * d * (.55 + .45 * k)));
        [1, .72, .46, .2].forEach((q, c) => { const h = Math.max(1, Math.round(H * q / 2) * 2); g.fillStyle = C[c]; g.fillRect(i * 2, rows - h, 2, h); });
      }
      s.sp ||= []; if (s.sp.length < 14 && Math.random() < .25) { const i = Math.random() * n | 0; if (v[i] > .15) s.sp.push({x: i * 2, y: rows * (1 - v[i] * .7), a: 1}); }
      s.sp = s.sp.filter(p => { p.y -= .5; p.x += Math.sin(t * 4 + p.y * .3) * .4; p.a -= .03; g.globalAlpha = Math.max(0, p.a); g.fillStyle = C[2]; g.fillRect(p.x | 0, p.y | 0, 1, 1); return p.a > 0 && p.y > 0; }); g.globalAlpha = 1;
    },
  };
  function muVis(cv, cssH, now, style, demo) {
    if (style === 'super') return muSuperSpectrum(cv, cssH, now, demo); if (!MU_VIS[style]) return muPixSpectrum(cv, cssH, now, demo);
    const c = muVisCanvas(cv, cssH, demo ? 2 : 3); if (!c) return; if (cv._st !== style) { cv._st = style; cv._v = {}; } c.g.clearRect(0, 0, c.cols, c.rows); MU_VIS[style](cv._v, c.g, c.cols, c.rows, now, demo);
  }
  /* ---------- l'ambiance du thème : une petite scène en pixels derrière l'appli (ciel, décor, particules en profondeur), qui réagit aux basses ---------- */
  // une toile au tiers de la taille de la page, 30 images par seconde au plus ; le décor fixe (ciel, silhouettes) est peint une fois, puis recopié à chaque image
  const MU_AMB = {nova: 'galaxy', onyx: 'hex', grenat: 'weave', aube: 'asanoha', ambre: 'contour', abyme: 'abyss', sakura: 'sakura', crepuscule: 'stars', menthe: 'cross', rubis: 'facets', glacier: 'flakes', cuivre: 'pipes',
    lavande: 'meadow', foret: 'borea', ocean: 'caustic', soleil: 'parquet', cyber: 'code', neon: 'synth', hyperespace: 'drift', orage: 'storm', kyoto: 'kyoto', disco: 'stripes', signal: 'traces', braise: 'embers', trounoir: 'hole'};
  const muAmb = {at: 0, ms: '', parts: [], fx: [], e: 0, t: 0, kick: 0, avg: 0, kAt: 0, gust: 0, spr: new Map(), p: 0, dr: []};
  const muMixed = new Map();  // les décors redemandent toujours les mêmes mélanges, point par point
  const muMix = (a, b, f) => {
    f = Math.round(f * 100) / 100; const k = a + b + f; let c = muMixed.get(k); if (c) return c;
    const A = muHex(a), B = muHex(b); c = '#' + A.map((v, i) => Math.round(Math.max(0, Math.min(255, v + (B[i] - v) * f))).toString(16).padStart(2, '0')).join('');
    if (muMixed.size > 6000) muMixed.clear(); muMixed.set(k, c); return c;
  };
  const muClamp01 = v => Math.max(0, Math.min(1, v));
  const muSeed = a => () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };  // le même tirage à chaque fois (le décor ne change pas d'une ouverture à l'autre)
  const muRgba = (c, a) => 'rgba(' + muHex(c).join(',') + ',' + a + ')';
  function muSpr(rows, c, c2) {  // un petit dessin en pixels : '#' la couleur, '+' la couleur à moitié, 'o' la seconde couleur
    const k = rows + c + c2; let s = muAmb.spr.get(k); if (s) return s;
    const R = rows.split('|'); s = document.createElement('canvas'); s.width = R[0].length; s.height = R.length; const g = s.getContext('2d');
    R.forEach((row, y) => [...row].forEach((ch, x) => { if (ch === '.') return; g.globalAlpha = ch === '+' ? .45 : 1; g.fillStyle = ch === 'o' ? c2 || '#fff' : c; g.fillRect(x, y, 1, 1); }));
    muAmb.spr.set(k, s); return s;
  }
  function muGlow(c, r) {  // un halo en anneaux (des paliers nets, pas un flou), r en pixels de la toile
    const k = 'g' + c + r; let s = muAmb.spr.get(k); if (s) return s;
    s = document.createElement('canvas'); s.width = s.height = r * 2 + 1; const g = s.getContext('2d'); g.fillStyle = c;
    for (let i = r; i >= 1; i--) { g.globalAlpha = .16 * (1 - i / (r + 1)) + .05; g.beginPath(); g.arc(r + .5, r + .5, i, 0, 7); g.fill(); }
    muAmb.spr.set(k, s); return s;
  }
  function muVGrad(c) {  // une bande verticale qui s'allume au milieu (les aurores, les rayons)
    const k = 'v' + c; let s = muAmb.spr.get(k); if (s) return s;
    s = document.createElement('canvas'); s.width = 1; s.height = 32; const g = s.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 32);
    gr.addColorStop(0, muRgba(c, 0)); gr.addColorStop(.6, muRgba(c, 1)); gr.addColorStop(1, muRgba(c, 0)); g.fillStyle = gr; g.fillRect(0, 0, 1, 32);
    muAmb.spr.set(k, s); return s;
  }
  // le décor fixe : un ciel en bandes (dégradé à paliers, façon pixel art), des reliefs et des silhouettes
  const muSky = (g, W, y0, y1, c0, c1, step = 3) => { for (let y = y0; y < y1; y += step) { g.fillStyle = muMix(c0, c1, (y - y0) / Math.max(1, y1 - y0)); g.fillRect(0, y, W, step); } };
  const muRidgeY = (x, base, amp, seed, rough = 1) => Math.round(base - amp * (.55 * Math.sin(x * .011 * rough + seed * 1.7) + .3 * Math.sin(x * .029 * rough + seed * 3.1) + .15 * Math.sin(x * .071 * rough + seed * 5.3)));
  function muRidge(g, W, H, base, amp, col, seed, rough = 1, cap) {  // une ligne de montagnes (somme de sinus), cap : la couleur de la neige sur les sommets
    for (let x = 0; x < W; x++) {
      const y = muRidgeY(x, base, amp, seed, rough);
      g.fillStyle = col; g.fillRect(x, y, 1, H - y); if (cap && y < base - amp * .45) { g.fillStyle = cap; g.fillRect(x, y, 1, 1 + Math.round((base - amp * .45 - y) * (.45 + .3 * Math.sin(x * .9) + .25 * Math.sin(x * .37)))); }
    }
  }
  function muPines(g, W, H, base, hMin, hMax, col, seed, gap = 7) {  // des sapins en triangles à étages
    const R = muSeed(seed);
    for (let x = -4; x < W + 4; x += gap * (.6 + R() * .8)) {
      const h = hMin + R() * (hMax - hMin), cx = Math.round(x), top = base - h; g.fillStyle = col;
      for (let y = 0; y < h; y++) { const w = Math.round((y % 6) * .45 + y * .22) + 1; g.fillRect(cx - w, Math.round(top + y), w * 2 + 1, 1); }
      g.fillRect(cx - 1, base - 1, 3, H - base + 1);
    }
    g.fillRect(0, base, W, H - base);
  }
  function muGrass(g, W, H, hMax, col, seed, base = H) {
    const R = muSeed(seed); g.fillStyle = col; g.fillRect(0, Math.round(base - 3), W, H);
    for (let x = 0; x < W; x++) { const h = 2 + R() * hMax * (.5 + .5 * Math.abs(Math.sin(x * .05 + seed))); g.fillRect(x, Math.round(base - 3 - h), 1, Math.round(h)); }
  }
  const muP = (W, H, o) => { const R = Math.random; return {x: R() * W, y: R() * H, z: .25 + R() * .75, ph: R() * 6.28, v: R(), ...o}; };
  const MU_SPR = {
    cross: '.+.|+#+|.+.', star5: '..+..|..#..|+#o#+|..#..|..+..', star7: '...+...|...#...|..+#+..|+##o##+|..+#+..|...#...|...+...',
    flake: '+.#.+|.+#+.|##o##|.+#+.|+.#.+', bub1: '.#.|#.#|.#.', bub2: '.##.|#o.#|#..#|.##.', bub3: '.###.|#o..#|#...#|#...#|.###.',
    petal: ['.#+|###|+#.', '+#.|##+|.#.', '.##|##.', '#.|##|.#', '#|#'], leaf: ['..o|.##|##.', '.#.|#o#|.#.', 'o..|##.|.##', '#|o|#'],
    shard: ['.#.|#o#|.#.', '#|o|#'], bird: ['#...#|.#.#.|..#..', '.....|##.##|..#..'], fly: ['##.##|#o#o#|.#.#.', '.#.#.|.#o#.|..#..'],
  };
  // chaque scène : init (les particules), back (le décor fixe, peint une fois), draw (chaque image : x le contexte, f le pas en images à 30/s, e les basses, k le coup de basse)
  const muLay = (W, H, f) => { const c = document.createElement('canvas'); c.width = W; c.height = Math.max(1, H); f(c.getContext('2d')); return c; };  // un calque peint une fois
  // les décors en shaders : un motif net par thème, à un point pour trois, dans les seules couleurs du thème
  const MU_GLSL = `precision highp float; uniform vec2 R; uniform float t, p, e, k, G; uniform vec3 bg, ca, cb, ct, cs, cw, cd, ch; uniform vec3 D[10];
float h1(vec2 v) { v = fract(v * vec2(.1031, .1030)); v += dot(v, v.yx + 33.33); return fract((v.x + v.y) * v.x * 43.7); }
vec2 h2(vec2 v) { return vec2(h1(v), h1(v + 17.3)); }
float ns(vec2 v) { vec2 i = floor(v), f = fract(v); f = f * f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + vec2(1, 1)), f.x), f.y); }
float fb(vec2 v) { float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * ns(v); v = v * 2.03 + 11.7; a *= .5; } return s; }
float b2(vec2 a) { a = floor(a); return fract(a.x / 2. + a.y * a.y * .75); }
float b8(vec2 a) { return (b2(a * .25) * .25 + b2(a * .5)) * .25 + b2(a); }
float dz(float v, float n, vec2 P) { return floor(clamp(v, 0., 1.) * n + b8(P)) / n; }
mat2 rot(float a) { return mat2(cos(a), -sin(a), sin(a), cos(a)); }
vec3 vor(vec2 x, float mv) { vec2 n = floor(x), f = x - n, mr = vec2(0), id = vec2(0); float md = 8.; for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 g = vec2(i, j), o = .5 + .42 * sin(mv + 6.283 * h2(n + g)), r = g + o - f; float d = dot(r, r); if (d < md) { md = d; mr = r; id = n + g; } } md = 8.; for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) { vec2 g = vec2(i, j), o = .5 + .42 * sin(mv + 6.283 * h2(n + g)), r = g + o - f; if (dot(mr - r, mr - r) > .0001) md = min(md, dot(.5 * (mr + r), normalize(r - mr))); } return vec3(md, id); }
`;
  const MU_GLS = {
    // Grenat : un tissage de losanges ; la lumière le traverse en vagues
    weave: `vec2 q = vec2(P.x + P.y, P.x - P.y) / 12., i = floor(q), f = abs(fract(q) - .5); vec2 m = vec2(i.x + i.y, i.x - i.y) * 6.; float v = pow(.5 + .5 * cos((m.x + m.y * 1.4) / 62. - p * .55 + ns(m * .012) * 3.), 5.), o = max(f.x, f.y);
      if (o > .42) c = mix(c, ca, .1 + v * .3); float s = .36 * v * (.75 + .5 * e); if (o < s) c = mix(c, ca, .12 + .42 * v); if (o < s - .2) c = mix(c, cb, v * .55);`,
    // Aube : des étoiles de papier plié, la lumière du matin passe dessus
    asanoha: `vec2 q = vec2(P.x / 34. - P.y / 58.89, P.y / 29.445), i = floor(q), f = fract(q); float tr = step(1., f.x + f.y); vec2 g = tr > .5 ? 1. - f : f; vec3 b = vec3(g, 1. - g.x - g.y); vec2 id = i + tr * .33; float w = pow(.5 + .5 * cos((id.x * .8 + id.y * 1.1) - p * .5 + ns(id * .35) * 3.), 3.) * (.85 + .35 * e), ed = min(min(b.x, b.y), b.z) * 29.4, sp = 99.; vec3 s = abs(b.xyz - b.yzx); if (b.z < max(b.x, b.y) + .01) sp = min(sp, 99.);
      float s1 = b.z >= max(b.x, b.y) ? s.x : 9., s2 = b.x >= max(b.y, b.z) ? s.y : 9., s3 = b.y >= max(b.x, b.z) ? s.z : 9.; sp = min(s1, min(s2, s3)) * 17.; float k2 = b.x < min(b.y, b.z) ? 0. : b.y < b.z ? 1. : 2.; vec3 co = mix(ca, ch, k2 * .5); c = mix(c, co, dz(.05 + (.1 + .14 * k2) * w, 14., P)); if (sp < .62 || ed < .55) c = mix(c, mix(co, ct, .35 * w), (ed < .55 ? .3 : .17) + .55 * w);`,
    // Sakura : une lueur rose, douce, derrière la branche et les pétales
    glow: `vec2 u = P - vec2(R.x * .86, R.y * .1); float r = length(u); c = mix(c, ca, dz(exp(-r / (R.y * .55)) * (.42 + .16 * e) + .05 * ns(vec2(P.x * .012 - p * .06, P.y * .03)), 14., P));`,
    // Crépuscule : les premières étoiles, une étoile filante de temps en temps
    stars: `float y = P.y / R.y; c = mix(c, cb, dz(.42 * smoothstep(0., .8, y), 14., P)); c = mix(c, ca, dz(.75 * pow(y, 2.8) * (.85 + .3 * e), 14., P)); for (int m = 0; m < 3; m++) { float M = float(m), S = 14. + M * 17.; vec2 i = floor(P / S), f = mod(P, S), o = floor(h2(i + M * 7.) * (S - 8.)) + 4.; float h = h1(i + 3.), tw = .35 + .65 * pow(.5 + .5 * sin(t * (.6 + h) + h * 60.), 2.); vec2 d = abs(f - o); if (h > .4) { float l = m == 0 ? 0. : M + floor(tw * 1.9), mx = max(d.x, d.y); if (min(d.x, d.y) < .5 && mx < l + .5) c = mix(c, mix(cb, ct, .85), (1. - y * .55) * tw * (mx < .5 ? 1. : 1. - mx / (l + 1.))); } }
      float n = floor(p * .11), g = fract(p * .11) * 6.; vec2 o = vec2(R.x * (.35 + .6 * h1(vec2(n, 2.))), R.y * .35 * h1(vec2(n, 5.))) + g * vec2(-90., 42.), u = P - o; float s = dot(u, vec2(.906, -.423)), v = abs(dot(u, vec2(.423, .906))); if (g < 1.4 && s > 0. && s < 40. && v < .7) c = mix(c, ct, (1. - s / 40.) * .8);`,
    // Glacier : de grands cristaux de neige, ciselés, qui tournent en tombant
    flakes: `c = mix(c, ca, dz(.05 + .12 * P.y / R.y, 14., P)); for (int i = 0; i < 18; i++) { float n = float(i), a0 = h1(vec2(n, 1.)), a1 = h1(vec2(n, 2.)), a2 = h1(vec2(n, 3.)), z = (n + 1.) / 18., s = 11. + z * z * 50.; vec2 o = vec2(fract(a0 + p * .006 * z) * (R.x + 120.) - 60. + sin(p * .15 + n) * 9., fract(a1 + p * (.008 + .02 * z)) * (R.y + 120.) - 60.), u = P - o; if (abs(u.x) > s || abs(u.y) > s) continue; u = u * rot(p * (.05 + .06 * a2) * (a0 > .5 ? 1. : -1.) + n) / s; float r = length(u); if (r > 1.) continue; float w = 1.0471976, a = abs(mod(atan(u.y, u.x) + w * .5, w) - w * .5); vec2 q = r * vec2(cos(a), sin(a)); float d = q.x < .97 ? q.y : 1.; vec2 di = vec2(.5, .8660254);
        for (int j = 0; j < 4; j++) { float x0 = .24 + float(j) * .185, l = (j == 1 ? .34 : j == 3 ? .13 : .22) * (.7 + .6 * a2); vec2 v = q - vec2(x0, 0.); float k2 = clamp(dot(v, di), 0., l); d = min(d, length(v - di * k2)); } d = min(d, abs(dot(q, vec2(.8660254, .5)) - .13 - .1 * a1)); d *= s; float li = .2 + .8 * z, sh = pow(.5 + .5 * sin(p * .7 + n * 2. + (u.x + u.y) * 3.), 6.); c = mix(c, ca, dz(exp(-d * .5) * .3 * li, 9., P)); if (d < .62) c = mix(c, mix(ca, ct, .25 + .75 * sh), li * (.7 + .3 * e)); }
      vec2 g = floor((P + vec2(p * 2., -p * 7.)) / 11.); if (all(equal(floor(mod(P + vec2(floor(p * 2.), -floor(p * 7.)), 11.)), floor(h2(g + 5.) * 11.)))) c = mix(c, ct, .5 * h1(g));`,
    // Cuivre : des tubes qui se croisent, une lueur y circule
    pipes: `float S = 22.; vec2 i = floor(P / S), f = P - i * S + .5; if (h1(i) > .5) f.x = S - f.x; float a = length(f), b = length(S - f), r = min(a, b), d = r - S * .5; vec2 o = a < b ? f : S - f; float w = pow(.5 + .5 * cos((P.x * .8 + P.y) / 58. - p * .6 + ns(P * .012) * 5.), 5.) * (.8 + .35 * e); if (abs(d) < 4.) { float li = 1. - abs(d + 1.) / 5.; c = mix(bg * .55, ca, dz(.1 + .2 * li + .45 * w * li, 12., P)); if (abs(d) > 3.) c = mix(bg * .3, ca, .1 + .15 * w); else if (abs(d + 1.) < .55) c = mix(c, mix(ca, cw, .6), .16 + .6 * w); }`,
    // Kyoto : les vagues d'une étoffe japonaise ; la lumière passe de l'une à l'autre
    kyoto: `float s = 34., h = 8.5, ra = 17., j = floor(P.y / h) + 2., d = 99.; vec2 id = vec2(0); for (int i = 0; i < 5; i++) { float J = j - float(i), ox = mod(J, 2.) * s * .5, k2 = floor((P.x - ox) / s + .5); vec2 o = vec2(k2 * s + ox, J * h); float q = length(P - o); if (q < ra) { d = q; id = o; break; } }
      float v = pow(.5 + .5 * cos((id.x + id.y * 1.6) / 74. - p * .5 + ns(id * .011) * 5.), 5.), w2 = pow(.5 + .5 * cos((id.x - id.y * 1.2) / 110. + p * .33 + 2.), 9.), ri = floor(d / 4.25), l = d - ri * 4.25; c = mix(c, ca, dz(.05 + v * (.3 + .3 * e) * (1. - d / ra * .5), 12., P)); if (l > 3.2 || d < 1.) c = mix(c, mix(ca, cb, w2), .2 + .75 * max(v, w2)); if (d > ra - 1.) c = mix(c, mix(ca, ct, .5 * v), .35 + .65 * max(v, w2)); if (ri == mod(floor(p * 1.2), 6.) && v > .5) c = mix(c, cb, (v - .5) * .5);`,
    // Signal : les pistes d'un circuit, des impulsions y filent
    traces: `float cx = floor(P.x / 58.), fx = P.x - cx * 58., a = floor(h1(vec2(cx, 2.)) * 4.) * 9., b = floor(h1(vec2(cx + 1., 2.)) * 4.) * 9., di = a + clamp(fx - 14., 0., abs(b - a)) * sign(b - a), y = P.y + di, n = floor(y / 9.), l = y - n * 9.; float L = 150. + 60. * h1(vec2(n, 8.)), X = P.x + h1(vec2(n, 4.)) * 400., g = floor(X / L), x = X - g * L, h = h1(vec2(n, g)), len = L * (.55 + .4 * h1(vec2(n + 5., g))), v = length(vec2(min(abs(x - 4.), abs(x - len)), l - 4.)); bool on = h > .28 && x > 3. && x < len + 1.; vec3 co = h > .82 ? cb : h > .7 ? mix(ca, ch, .7) : ca;
      float dirr = h > .55 ? 1. : -1., s = fract((x * dirr - p * (26. + 30. * h)) / (len * 1.3) + h * 7.), pu = pow(1. - s, 16.) * (.75 + .5 * e); if (dirr < 0.) pu = pow(1. - fract((-x - p * (26. + 30. * h)) / (len * 1.3) + h * 7.), 16.) * (.75 + .5 * e); if (h > .28 && v < 2.6 && x < len + 4. && !(fx > 12. && fx < 16. + abs(b - a))) c = v > 1.3 ? mix(c, co, .5) : bg * .4; else if (on) { float d = abs(l - 4.); if (d < .6) c = mix(c, mix(co, ct, pu * .6), .2 + .8 * pu); else c = mix(c, co, dz(pu * exp(-d * .6) * .5, 10., P)); }`,
    // Braise : des étincelles qui montent dans la nuit, portées par le souffle des basses
    embers: `float Y = R.y - P.y; c = mix(c, ca, dz(exp(-Y / (R.y * .2)) * (.35 + .5 * fb(vec2(P.x * .02, Y * .03 - p * .5)) + .2 * e), 13., P)); c = mix(c, cw, dz(exp(-Y / (R.y * .06)) * .6 * ns(vec2(P.x * .05, p * .7)), 9., P)); for (int m = 0; m < 6; m++) { float M = float(m), w = 13. + M * 6.; for (int k2 = -1; k2 <= 1; k2++) { float j = floor(P.x / w) + float(k2), z = h1(vec2(j, M)), z2 = h1(vec2(j, M + 20.)), a = fract(p * (.05 + .09 * z) + z2 * 9.), hy = Y - R.y * a * 1.1, tl = 7. + 20. * z * (1. - a * .5); if (hy > 0. || hy < -tl) continue; float px = (j + .5) * w + sin(Y * .035 + z * 40. + p * .4) * w * .55 + sin(Y * .11 + z2 * 40.) * 3., q = 1. + hy / tl, di = abs(P.x - px), fa = pow(1. - a, .7) * smoothstep(0., .06, a); c = mix(c, ca, dz(exp(-di * .55) * q * fa * .4, 8., P)); if (di < .6 + .75 * z * q) c = mix(c, mix(ca, mix(cw, ct, .5), q * q), q * fa); } }`,
    // Trou noir : la lumière tourne autour et se courbe par-dessus
    hole: `vec2 u = (P - vec2(R.x * .5, G * .62 + R.y * .1)) / (R.y * .14) * rot(.16); float r = length(u), an = atan(u.y, u.x); vec2 st = floor(P + (P - R * .5) * .0); if (h1(st) > .995 && r > 1.6) c = mix(c, ct, .3 + .5 * pow(.5 + .5 * sin(t + P.x * 5.), 2.)); float A = 0.;
      float ar = r - 1.18, up = smoothstep(.35, -.75, u.y / r); if (r > 1.1) A = exp(-ar * 1.9) * (.3 + .9 * up) * (.55 + .6 * ns(vec2(an * 5. - p * .7, r * 8.))) + exp(-abs(ar) * 16.) * .95; float rh = length(vec2(u.x, u.y * 6.2)), da = atan(u.y * 6.2, u.x), D0 = step(1.5, rh) * exp(-(rh - 1.5) * .42) * smoothstep(5.8, 4.4, rh); float sw = .35 + .85 * ns(vec2(da * 2. + 12. / rh - p * 1.1 / sqrt(rh), rh * 7.)), dop = 1. - .5 * u.x / max(rh, 1.);
      if (r < 1.12) A = 0.; if (u.y > 0. || r > 1.12) A = max(A, D0 * sw * dop * 1.25); if (r < 1.12 && A < .04) c = vec3(0); c = mix(c, mix(ca * .75, cb, .22), dz(clamp(A, 0., 1.) * (.85 + .3 * e), 12., P)); c = mix(c, ct, dz(clamp(A * 1.35 - .55, 0., 1.), 9., P));`,
    // Ambre : des courbes de niveau, comme les veines d'une pierre
    contour: `vec2 q = P * .0105 + vec2(p * .018, -p * .011); float a = fb(q) * 26., b = fb(q + vec2(.0105, 0)) * 26., d = fb(q + vec2(0, .0105)) * 26., n = floor(a); float w = pow(.5 + .5 * cos(n * .55 - p * .6), 5.) * (.7 + .4 * e); c = mix(c, ca, dz(.03 + .13 * w, 12., P)); if (n != floor(b) || n != floor(d)) c = mix(c, mix(ca, cw, w * .6), (mod(n, 4.) < 1. ? .42 : .2) + .5 * w);`,
    // Menthe : de petites croix qui poussent au passage de la lumière
    cross: `float S = 12., j = floor(P.y / S), x = P.x + mod(j, 2.) * 6.; vec2 i = vec2(floor(x / S), j), f = vec2(mod(x, S), mod(P.y, S)) - 5.; float w = pow(.5 + .5 * cos(i.x * .3 + i.y * .42 - p * .55 + ns(i * .16) * 5.), 3.) * (.8 + .35 * e), l = floor(w * 4.6), d = max(abs(f.x), abs(f.y)); c = mix(c, ca, dz(w * .1, 12., P)); if (min(abs(f.x), abs(f.y)) < .5 && d < l + .5) c = mix(c, mix(ca, ct, d < .5 ? .5 * w : 0.), .2 + .6 * w); `,
    // Rubis : les facettes d'une pierre, qui prennent la lumière une à une
    facets: `vec2 q = vec2(P.x / 26. - P.y / 45., P.y / 22.5), i = floor(q), f = fract(q); float tr = step(1., f.x + f.y), h = h1(i + tr * 41.), h3 = h1(i + tr * 41. + 9.), w = pow(.5 + .5 * cos(i.x * .5 + i.y * .75 + h * 1.3 - p * .5), 4.), v = .04 + .1 * h + .4 * w * (.55 + .45 * h3) * (.8 + .35 * e); c = mix(c, tr > .5 ? ca : mix(ca, ch, .25), dz(v, 16., P)); float ed = tr > .5 ? min(min(1. - f.x, 1. - f.y), f.x + f.y - 1.) : min(min(f.x, f.y), 1. - f.x - f.y); if (ed < .035) c = mix(bg * .5, ca, .12 + .5 * w); if (h3 > .93 && w > .6) c = mix(c, ct, (w - .6) * .7);`,
    // Forêt : une aurore boréale, ses rideaux montent avec les basses
    borea: `if (h1(P) > .996) c = mix(c, ct, .3 + .5 * pow(.5 + .5 * sin(t * 1.3 + P.x), 2.)); for (int i = 0; i < 3; i++) { float m = float(i), x = P.x / R.x, w = x + .06 * sin(P.y * .012 + p * .1 + m * 2.), b = R.y * (.5 + m * .19 + .1 * sin(w * 5.2 + p * .12 + m * 2.1) + .05 * sin(w * 13. - p * .17 + m)), d = b - P.y, st = .3 + .7 * pow(ns(vec2(w * R.x * .16 + m * 40., p * .25)), 1.5), br = .35 + .65 * ns(vec2(w * 4. + m * 9., p * .12)), ht = R.y * (.22 + .24 * br + .14 * e); if (d < -6.) continue;
        vec3 k2 = mix(ca, m > .5 ? cb : mix(ca, cb, .5), clamp(d / ht, 0., 1.)); float a = d > 0. ? exp(-d / ht * 2.2) * smoothstep(0., 5., d) : 0.; c = mix(c, k2, dz(a * st * br * (.78 + .3 * e), 14., P)); if (d >= 0. && d < 1.3) c = mix(c, mix(ca, ct, .5), br * st * .75); if (d < 0.) c = mix(c, ca, exp(d * .6) * br * .3); }`,
    // Soleil : un parquet de lingots, chacun prend le soleil à son tour
    parquet: `vec2 q = vec2(P.x + P.y, P.y - P.x) * .7071, u = floor(q / 13.), f = q - u * 13.; float k2 = mod(u.x - u.y, 4.); vec2 id = u, z = vec2(13.); if (k2 < 1.) z.x = 26.; else if (k2 < 2.) { id.x -= 1.; f.x += 13.; z.x = 26.; } else if (k2 < 3.) { id.y -= 1.; f.y += 13.; z.y = 26.; } else z.y = 26.; float h = h1(id), w = pow(.5 + .5 * cos((id.x + id.y * .6) * .42 - p * .55 + h * 1.1 + ns(id * .12) * 4.), 4.) * (.85 + .35 * e), up = z.x > z.y ? 1. : 0.; float ed = min(min(f.x, z.x - f.x), min(f.y, z.y - f.y)), li = min(f.x, f.y); vec3 co = mix(ca, cb, .18 * h);
      if (ed < .75) c = bg * .3; else { c = mix(c, co, dz(.07 + .06 * h + .05 * up + .42 * w * (.75 + .25 * up) - .1 * (f.x / z.x) * w, 14., P)); if (li < 1.75) c = mix(c, mix(co, cw, .7), .14 + .6 * w); else if (min(z.x - f.x, z.y - f.y) < 1.75) c *= .7; }`,
    // Hyperespace : un vol tranquille, les étoiles glissent sur le côté
    drift: `vec2 q = floor(P / vec2(3, 2)); c = mix(c, cb, dz(.42 * pow(ns(vec2(P.x * .007 + p * .05, P.y * .019)), 2.2), 12., P)); c = mix(c, ca, dz(.3 * pow(ns(vec2(P.x * .01 + p * .09 + 40., P.y * .03)), 3.), 12., P)); for (int m = 0; m < 3; m++) { float M = float(m), H = 5. + M * 5., j = floor(P.y / H), y0 = floor(h1(vec2(j, M + 3.)) * (H - 2.)), sp = 5. + M * 11. + 5. * h1(vec2(j, M)), X = P.x + p * sp, L = 44. + M * 34., n = floor(X / L), h = h1(vec2(n, j + M * 50.)), x = X - n * L - h * (L - 26.), l = 1. + M * 8. + M * 5. * e; if (h1(vec2(n + 7., j + M * 50.)) > .5 && floor(mod(P.y, H) - y0) >= 0. && mod(P.y, H) - y0 < (m == 2 ? 2. : 1.) && x >= 0. && x < l) c = mix(c, mix(h > .7 ? cb : ca, ct, x < 2. ? .55 : .1), (.35 + .17 * M) * (1. - x / l * .9)); }`,
    // Orage : des éclairs très fins dans un ciel d'encre
    storm: `float cl = fb(P * vec2(.011, .02) + vec2(p * .04, 0.)), fl = 0.; for (int i = 0; i < 3; i++) { float m = float(i), T0 = p * (.16 + m * .05) + m * .37, n = floor(T0), g = fract(T0), li = g < .5 ? exp(-g * 7.) * (.75 + .25 * sin(g * 60.)) : 0., sd = h1(vec2(n, m)); float x0 = R.x * (.1 + .8 * sd) + (ns(vec2(P.y * .035, n + m * 7.)) - .5) * 74. + (ns(vec2(P.y * .13, n * 3. + m)) - .5) * 24. + (ns(vec2(P.y * .5, n)) - .5) * 5.; float d = abs(P.x - x0), en = 1. - smoothstep(.55, 1.05, P.y / R.y + .25 * sd);
        fl += li * exp(-abs(P.x - R.x * (.1 + .8 * sd)) / (R.x * .28)); c = mix(c, ca, dz(exp(-d * .16) * li * en * .6, 10., P)); if (d < .9) c = mix(c, mix(ca, ct, .8), li * en); float by = R.y * (.2 + .3 * sd), bd = P.y - by; if (bd > 0.) { float x1 = x0 + (sd > .5 ? 1. : -1.) * bd * (.55 + .3 * ns(vec2(P.y * .2, n + 4.))), d1 = abs(P.x - x1); if (d1 < .8) c = mix(c, ca, li * exp(-bd / (R.y * .22))); } }
      c = mix(c, ca, dz(smoothstep(.32, .8, cl) * (.13 + .5 * min(1., fl)), 14., P)); float rn = h1(vec2(floor(P.x + P.y * .22), 3.)), ry = fract((P.y * .012 - p * (.55 + rn * .3)) + rn * 13.); if (rn > .86 && ry < .1) c = mix(c, cs, .2);`,
    // Disco : les longues vagues des affiches des années 70
    stripes: `float y = P.y + 13. * sin(P.x / 47. + p * .28) + 5. * sin(P.x / 21. - p * .19) + P.x * .22, B = 9., n = floor(y / B), f = mod(y, B), q = mod(n, 5.), w = pow(.5 + .5 * cos(P.x / 85. + n * .35 - p * .55), 3.) * (.8 + .35 * e); vec3 k2 = q < 1. ? ca : q < 2. ? mix(ca, cb, .5) : q < 3. ? cb : q < 4. ? ch : bg; if (q < 4.) { c = mix(c, k2, .1 + dz(.32 * w, 10., P)); if (f < 1.) c = mix(c, mix(k2, ct, .3), .16 + .5 * w); }`,
    // Nova : une galaxie en spirale, en points, qui tourne lentement
    galaxy: `vec2 u = (P - vec2(R.x * .5, G * .62 + R.y * .1)) / max(R.x * .5, R.y * .6); u *= rot(-.35); u.y *= 2.1; float d = length(u), a = atan(u.y, u.x);
      float arm = pow(.5 + .5 * cos(2. * a + log(d + .06) * 5.2 + p * .16), 2.6), dust = .55 + .75 * ns(vec2(a * 3. + d * 9. - p * .05, d * 16.)), v = arm * dust * exp(-d * 2.1) * (.75 + .5 * e) + exp(-d * 9.) * (.8 + .5 * e);
      float s = dz(v, 7., P); c = mix(c, ca, s * .72); c = mix(c, ch, dz(arm * exp(-d * 3.4) * .5, 5., P) * .5); c = mix(c, ct, dz(exp(-d * 13.), 5., P) * .9);
      vec2 i = floor(P / 6.); float r = h1(i); if (r > .93 && all(equal(mod(P, 6.), floor(h2(i + 3.) * 6.)))) c = mix(c, ct, .35 + .6 * pow(.5 + .5 * sin(t * (1. + r * 2.) + r * 400.), 2.));`,
    // Onyx : un sol de dalles noires à six côtés ; deux ondes de lumière en suivent les joints
    hex: `vec2 u = P / 17., r = vec2(1., 1.7320508), h = r * .5, a = mod(u, r) - h, b = mod(u - h, r) - h, g = dot(a, a) < dot(b, b) ? a : b, id = u - g; float ed = .5 - max(abs(g.x), dot(abs(g), h));
      float w1 = pow(.5 + .5 * sin(length(id - R / 17. * vec2(.15, .1)) * .42 - p * .9), 9.), w2 = pow(.5 + .5 * sin(length(id - R / 17. * vec2(.95, .8)) * .36 - p * .7 + 2.), 12.), n = h1(floor(id * 7.));
      c = mix(c, cs, .035 + .05 * n); if (g.y < -.18 + g.x * .3 && ed > .06) c = mix(c, ct, .025); c = mix(c, ca, dz(w1 * (.05 + .1 * e), 14., P)); c = mix(c, cb, dz(w2 * (.04 + .08 * e), 14., P));
      if (ed < .055) { c = mix(bg * .45, cs, .13); c = mix(c, ca, w1 * (.42 + .45 * e)); c = mix(c, cb, w2 * (.36 + .45 * e)); }`,
    // Abyme : les rais de la surface qui s'éteignent dans le noir
    deep: `float x = P.x - P.y * .35, v = ns(vec2(x * .035 + p * .1, p * .07)) * ns(vec2(x * .09 - p * .13, 4.)); c = mix(c, ca, dz(smoothstep(.16, .62, v) * exp(-P.y / R.y * 2.1) * (.42 + .3 * e), 9., P));`,
    // Océan : la lumière qui danse au fond de l'eau
    caustic: `vec2 q = P / 52. + .55 * vec2(ns(P * .021 + p * .11), ns(P * .021 + 7. - p * .09)); float a = vor(q, p * .32).x, b = vor(q * 1.37 + 4.6, 2. - p * .27).x, v = exp(-a * 17.) * .8 + exp(-b * 17.) * .5, x = exp(-(a + b) * 13.) * 1.5; float dp = 1. - .45 * P.y / R.y;
      c = mix(c, ca, .07 * dp); c = mix(c, ca, dz(min(1., v * (.75 + .4 * e)), 9., P) * .3 * dp); c = mix(c, mix(cb, ct, .3), dz(min(1., x * (.7 + .7 * e)), 6., P) * .5 * dp);`,
    // Néon : le quadrillage s'allume quand une onde le traverse
    grid: `vec2 f = mod(P, 8.); float l = float(f.x < 1. || f.y < 1.), w = 0.; for (int i = 0; i < 10; i++) { float g = D[i].z; if (g < 0.) continue; w += exp(-abs(length(P - D[i].xy) - g * 46.) * .12) * exp(-g * .9); }
      c = mix(c, ca, l * (.07 + min(.55, w * .6))); if (f.x < 1. && f.y < 1.) c = mix(c, cb, .12 + min(.7, w)); c = mix(c, ca, dz(w * .12, 12., P));`,
    // Lavande : un ciel de crépuscule en trame, qui respire
    dusk: `float y = P.y / max(1., G), f = fb(vec2(P.x * .012 - p * .03, P.y * .03)); c = mix(c, ca, dz(smoothstep(.1, 1.1, y + f * .5 - .2) * (.3 + .12 * e), 12., P)); c = mix(c, cb, dz(smoothstep(.55, 1., f + y * .25) * .22, 10., P));`,
  };
  const muGL = {on: true, prog: new Map()};  // une seule toile WebGL pour tous les décors ; sans WebGL, le fond reste uni
  function muGlDraw(body, W, H, C) {
    if (!muGL.on) return null;
    try {
      let {gl} = muGL;
      if (!gl) {
        const cv = muGL.cv = document.createElement('canvas'); gl = muGL.gl = cv.getContext('webgl', {alpha: false, antialias: false, depth: false, powerPreference: 'low-power'}); if (!gl) { muGL.on = false; return null; }
        cv.addEventListener('webglcontextlost', e => { e.preventDefault(); muGL.gl = null; muGL.prog.clear(); });
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      }
      let pr = muGL.prog.get(body);
      if (!pr) {
        const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(body + ' : ' + gl.getShaderInfoLog(s)); return s; };
        const g = gl.createProgram(); gl.attachShader(g, sh(gl.VERTEX_SHADER, 'attribute vec2 v; void main() { gl_Position = vec4(v, 0, 1); }')); gl.attachShader(g, sh(gl.FRAGMENT_SHADER, MU_GLSL + 'void main() { vec2 P = floor(vec2(gl_FragCoord.x, R.y - gl_FragCoord.y)); vec3 c = bg * .62; ' + MU_GLS[body] + ' gl_FragColor = vec4(c, 1); }'));
        gl.bindAttribLocation(g, 0, 'v'); gl.linkProgram(g); pr = {g, u: {}}; for (const n of ['R', 't', 'p', 'e', 'k', 'G', 'D', 'bg', 'ca', 'cb', 'ct', 'cs', 'cw', 'cd', 'ch']) pr.u[n] = gl.getUniformLocation(g, n); muGL.prog.set(body, pr);
      }
      const {cv} = muGL, {u} = pr; if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } gl.viewport(0, 0, W, H); gl.useProgram(pr.g);
      gl.uniform2f(u.R, W, H); gl.uniform1f(u.t, muAmb.t % 3600); gl.uniform1f(u.p, muAmb.p % 3600); gl.uniform1f(u.e, muAmb.e); gl.uniform1f(u.k, muAmb.kick); gl.uniform1f(u.G, muAmb.G || H * .4);
      gl.uniform3fv(u.D, muAmb.dr.flat()); for (const [n, c] of [['bg', C.bg], ['ca', C.a], ['cb', C.b], ['ct', C.t], ['cs', C.s], ['cw', C.w], ['cd', C.d], ['ch', C.h]]) gl.uniform3fv(u[n], muHex(c).map(v => v / 255));
      gl.drawArrays(gl.TRIANGLES, 0, 3); return cv;
    } catch (err) { if (muGL.on) console.error('NeoMusic, décor :', err.message); muGL.on = false; return null; }
  }
  function muBloom(x, W, H, a) {  // les points clairs débordent un peu : l'image réduite, ajoutée par-dessus
    const w = Math.max(1, W >> 2), h = Math.max(1, H >> 2); muAmb.bl ||= document.createElement('canvas'); const b = muAmb.bl; if (b.width !== w || b.height !== h) { b.width = w; b.height = h; }
    const g = b.getContext('2d'); g.globalCompositeOperation = 'copy'; g.drawImage(x.canvas, 0, 0, w, h); x.save(); x.globalCompositeOperation = 'lighter'; x.globalAlpha = a; x.imageSmoothingEnabled = true; x.drawImage(b, 0, 0, W, H); x.restore();
  }
  const MU_SCN = {
    abyss: { gl: 'deep', bloom: .2,  // Abyme : des bulles nettes qui montent du fond en oscillant, sur un fond qui s'assombrit en bandes, des rochers en bas
      init: (W, H) => Array.from({length: Math.round(W * H / 1400)}, () => ({x: Math.random() * W, y: Math.random() * H, s: Math.random() * 3 | 0, v: .3 + Math.random() * .6, ph: Math.random() * 6.28})),
      back(g, W, H, C) { muRidge(g, W, H, H - H * .05, H * .05, muMix(C.bg, '#000000', .6), 5, 1.4); },
      draw(x, W, H, C, f, t, e) {
        const B = ['bub1', 'bub2', 'bub3'];
        for (const p of muAmb.parts) {
          p.y -= p.v * (1 + 1.5 * e) * (1 + p.s * .3) * f; if (p.y < -6) { p.y = H + 4; p.x = Math.random() * W; }
          x.globalAlpha = .35 + p.s * .2; x.drawImage(muSpr(MU_SPR[B[p.s]], p.s ? C.a : C.s, C.t), Math.round(p.x + Math.sin(t * 1.5 + p.ph) * 2), Math.round(p.y));
        }
      },
    },
    sakura: { gl: 'glow', bloom: .3,  // Sakura : une branche fleurie, des pétales qui tournent et dérivent, des rafales sur les coups de basse
      init: (W, H) => Array.from({length: Math.round(W * H / 1500) + 12}, () => muP(W, H)),
      back(g, W, H, C) {
        const R = muSeed(11), wood = muMix(C.bg, C.card, .9), tips = [];
        const br = (x0, y0, a, len, w) => { if (len < 4 || w < .6) { tips.push([x0, y0]); return; } const x1 = x0 + Math.cos(a) * len, y1 = y0 + Math.sin(a) * len; g.strokeStyle = wood; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); br(x1, y1, a - .35 - R() * .3, len * (.62 + R() * .15), w * .7); br(x1, y1, a + .25 + R() * .3, len * (.55 + R() * .15), w * .65); };
        g.imageSmoothingEnabled = false; br(W + 2, -2, Math.PI * .8, H * .13, 3);
        for (const [tx, ty] of tips) for (let i = 0; i < 7; i++) { const ox = Math.round(tx + R() * 8 - 4), oy = Math.round(ty + R() * 8 - 4); g.globalAlpha = .85; g.fillStyle = C.a; g.fillRect(ox - 1, oy, 3, 1); g.fillRect(ox, oy - 1, 1, 3); g.fillStyle = muMix(C.a, C.t, .6); g.fillRect(ox, oy, 1, 1); }
        g.globalAlpha = 1;
      },
      draw(x, W, H, C, f, t, e, k) {
        muAmb.gust = Math.max(muAmb.gust * .96, k > .9 ? 2.2 : 0);
        for (const p of muAmb.parts) {
          p.y += (.25 + .45 * p.z) * f; p.x += ((.3 + .4 * p.z) * (1 + muAmb.gust) + Math.sin(t * 1.2 + p.ph) * .4) * f;
          if (p.y > H + 4 || p.x > W + 6) { if (Math.random() < .5) { p.x = -4; p.y = Math.random() * H; } else { p.y = -4; p.x = Math.random() * W; } }
          const fr = MU_SPR.petal[Math.floor(t * (1.5 + 2 * p.v) + p.ph * 3) % MU_SPR.petal.length];
          x.globalAlpha = .45 + .45 * p.z; x.drawImage(muSpr(fr, p.v < .6 ? C.a : muMix(C.a, C.t, .5)), Math.round(p.x), Math.round(p.y));
        }
      },
    },
    meadow: { gl: 'dusk', bloom: .18,  // Lavande : un champ de lavande qui ondule, des papillons qui volettent, du pollen
      init(W, H) { muAmb.stalks = Array.from({length: Math.round(W * 1.2)}, () => { const x = Math.random() * W, d = Math.random() ** 1.6; return {x, d, y: muRidgeY(x, muAmb.G - H * .03, H * .05, 3, .7) + 2 + d * H * .12, ph: Math.random() * 6}; }).sort((p, q) => p.y - q.y); return [...Array.from({length: 5}, () => muP(W, H, {bf: 1, tx: Math.random() * W, ty: Math.random() * H * .7})), ...Array.from({length: 40}, () => muP(W, H))]; },
      back(g, W, H, C) { muRidge(g, W, H, muAmb.G - H * .03, H * .05, muMix(C.bg, C.a, .22), 3, .7); g.fillStyle = muMix(C.bg, C.a, .15); g.fillRect(0, Math.round(muAmb.G + H * .04), W, H); },
      draw(x, W, H, C, f, t, e) {
        for (const s of muAmb.stalks) {
          const X = Math.round(s.x + Math.sin(t * .9 + s.x * .03 + s.ph * .3) * (.6 + s.d * 1.2) * (1 + e)), Y = Math.round(s.y), big = s.d > .55, wi = Math.max(0, Math.sin(s.x * .022 + s.d - muAmb.p * .8)) ** 6;  // le vent : une bande plus claire qui traverse le champ
          x.globalAlpha = .45 + .5 * s.d; x.fillStyle = muMix(C.bg, C.b, .35); x.fillRect(Math.round(s.x), Y, 1, big ? 3 : 1);
          x.fillStyle = muMix(s.ph < 2 ? muMix(C.a, C.h, .45) : C.a, C.t, wi * .6); x.fillRect(X, Y - (big ? 3 : 1), 1, big ? 3 : 1); if (big) { x.fillStyle = muMix(C.a, C.t, .4); x.fillRect(X, Y - 4, 1, 1); }
        }
        for (const p of muAmb.parts) {
          if (p.bf) { if (Math.hypot(p.tx - p.x, p.ty - p.y) < 6) { p.tx = Math.random() * W; p.ty = Math.random() * H * .75; }
            const a = Math.atan2(p.ty - p.y, p.tx - p.x) + Math.sin(t * 3 + p.ph) * .8; p.x += Math.cos(a) * .6 * f; p.y += Math.sin(a) * .6 * f + Math.sin(t * 7 + p.ph) * .3;
            x.globalAlpha = .85; x.drawImage(muSpr(MU_SPR.fly[Math.floor(t * 8 + p.ph) & 1], p.v < .5 ? C.h : C.a, C.t), Math.round(p.x) - 2, Math.round(p.y) - 1); continue; }
          p.x += (.08 + Math.sin(t * .4 + p.ph) * .1) * f; p.y -= .04 * f; if (p.x > W + 2) p.x = -2; if (p.y < -2) p.y = H + 2;
          x.globalAlpha = .25 + .35 * Math.abs(Math.sin(t + p.ph)) + .3 * e; x.fillStyle = C.w; x.fillRect(Math.round(p.x), Math.round(p.y), 1, 1);
        }
      },
    },
    code: { bloom: .34,  // Cyber : de vrais caractères (3 × 5 pixels) qui tombent en colonnes, tête blanche, traînée qui s'éteint, et une bande pâle sur les basses
      init(W, H) {
        const R = muSeed(13); muAmb.gl = Array.from({length: 24}, () => Array.from({length: 5}, (_, y) => Array.from({length: 3}, (_, x) => (x === 1 && y % 2 === 0) || R() < .45 ? '#' : '.').join('')).join('|'));
        return Array.from({length: Math.round(W / 6)}, (_, i) => ({x: i * 6, y: (Math.random() * 1.6 - .4) * H, v: .5 + Math.random(), L: 6 + Math.random() * 12 | 0, g: Array.from({length: 22}, () => Math.random() * 24 | 0), c: Math.random() < .25}));
      },
      back(g, W, H, C) { g.fillStyle = muRgba(C.b, .04); for (let y = 0; y < H; y += 3) g.fillRect(0, y, W, 1); },
      draw(x, W, H, C, f, t, e, k) {
        const R = muAmb.now; if (k > .9) muAmb.fx.push({y: Math.random() * H, h: 2 + Math.random() * 4 | 0, life: 1});
        for (const p of muAmb.parts) {
          p.y += p.v * (1.2 + 2 * e) * f; if (p.y - p.L * 6 > H) { p.y = -Math.random() * H * .3; p.L = 6 + Math.random() * 12 | 0; }
          if (Math.random() < .05 * f) p.g[Math.random() * p.g.length | 0] = Math.random() * 24 | 0;
          const head = Math.floor(p.y / 6);
          for (let i = 0; i < p.L; i++) { const Y = (head - i) * 6; if (Y < -6 || Y > H) continue;
            x.globalAlpha = (i ? .55 * (1 - i / p.L) + .08 : .8) * (R && p.x >= R[0] && p.x < R[2] && Y >= R[1] && Y < R[3] ? .3 : 1); x.drawImage(muSpr(muAmb.gl[p.g[(head - i + 220) % p.g.length]], i ? (p.c ? C.b : C.a) : C.t), p.x, Y); }
        }
        for (const s of muAmb.fx) { s.life -= .2 * f; if (s.life <= 0) continue; x.globalAlpha = .12 * s.life; x.fillStyle = C.b; x.fillRect(0, Math.round(s.y), W, s.h); }
      },
    },
    synth: { gl: 'grid', bloom: .4,  // Néon : des traits de lumière qui filent sur un quadrillage, tournent à angle droit et laissent une traînée qui s'éteint ; plus rapides sur les basses
      init: (W, H) => Array.from({length: Math.max(6, Math.round(W * H / 8000))}, (_, i) => ({x: Math.round(Math.random() * W / 8) * 8, y: Math.round(Math.random() * H / 8) * 8, d: i % 4, c: i % 2, tr: [], m: 0})),
      draw(x, W, H, C, f, t, e) {
        const D = [[1, 0], [0, 1], [-1, 0], [0, -1]];
        for (const p of muAmb.parts) {
          p.m += (1 + 2 * e) * f;
          while (p.m >= 1) {
            p.m--; p.x += D[p.d][0]; p.y += D[p.d][1]; p.tr.push([p.x, p.y]); if (p.tr.length > 70) p.tr.shift();
            if (p.x % 8 === 0 && p.y % 8 === 0 && Math.random() < .18) p.d = (p.d + (Math.random() < .5 ? 1 : 3)) % 4;
            if (p.x < -2 || p.x > W + 2 || p.y < -2 || p.y > H + 2) { p.x = (p.x + W) % W; p.y = (p.y + H) % H; p.x -= p.x % 8; p.y -= p.y % 8; p.tr = []; }
          }
          x.fillStyle = p.c ? C.b : C.a; p.tr.forEach(([X, Y], i) => { x.globalAlpha = (i + 1) / p.tr.length * .95; x.fillRect(X, Y, 1, 1); });
          x.globalAlpha = 1; x.fillStyle = C.t; x.fillRect(p.x, p.y, 1, 1);
        }
      },
    },
    dots: { bloom: .3,  // Signal : une nappe de points qui ondule jusqu'à l'horizon, plus haut sur les basses
      draw(x, W, H, C, f, t, e, k) {
        const p = muAmb.p, col = Array.from({length: 10}, (_, i) => muMix(muMix(C.a, C.b, i / 9), C.t, i > 7 ? .5 : 0)); for (let j = 0; j < 34; j++) {
          const z = j / 33, y0 = H * (.12 + .95 * z ** 1.75), sp = 5 + 11 * z, n = Math.ceil(W / 2 / sp) + 1, s = z > .42 ? 2 : 1;
          for (let i = -n; i <= n; i++) { const w = Math.sin(i * .33 + p * .55 + j * .17) * .5 + Math.sin(j * .42 - p * .8 + i * .09) * .35 + Math.sin((i * i * .02 + j * .3) - p * .4) * .25, v = Math.max(0, Math.min(9, (w + 1) * 4.6 | 0)); x.globalAlpha = Math.min(1, .3 + z * .5 + (v > 5 ? .4 : v * .04)); x.fillStyle = col[v]; x.fillRect(Math.round(W / 2 + i * sp), Math.round(y0 - w * (5 + 24 * z) * (.7 + .9 * e)), s, s); }
        } x.globalAlpha = 1;
      },
    },
  };
  // une couche de plus sur toute la hauteur (comme les colonnes de Cyber) : les particules du thème en trois profondeurs, qui accélèrent avec les basses
  // k : dot (1 ou 2 pixels), streak (un trait dans le sens de la chute), glow (un halo), spr (des dessins de MU_SPR ; fr : une suite d'images animée)
  const MU_DEEP = {
    night: [{k: 'streak', c: ['s', 't'], n: 1.6, vx: -.8, vy: 5, a: .5}, {k: 'glow', r: [1, 3], c: ['a', 'w'], n: .12, vx: .05, tw: .4, a: .6}],
    sakura: [{k: 'spr', fr: 'petal', c: ['h', 'a', 't'], n: .6, vx: .6, vy: .7, sw: 1.2}, {k: 'dot', c: ['h', 't'], n: .6, vx: .3, vy: .2, sw: .5, tw: 1}],
    meadow: [{k: 'spr', fr: 'fly', c: ['b', 'a', 'w'], n: .12, vx: .35, vy: -.1, sw: 1.6}, {k: 'dot', c: ['w', 't', 'a'], n: 1, vx: .15, vy: -.12, sw: .5, tw: 1}],
    forest: [{k: 'spr', fr: 'leaf', c: ['a', 'w', 'd'], n: .35, vx: .4, vy: .55, sw: 1}, {k: 'glow', r: [1, 2], c: ['w'], n: .25, sw: .8, tw: 1.2}],
  };
  function muDeepInit(W, H, L) {
    const n = W * H / 120000;
    return (L || []).map(sp => ({sp, P: Array.from({length: Math.round(sp.n * 60 * n)}, () => ({x: Math.random() * W, y: Math.random() * H, z: .35 + Math.random() * .65, ph: Math.random() * 6.28, i: Math.random() * 999 | 0, r: Math.random()}))}));
  }
  function muDeepDraw(x, W, H, C, f, t, e, k) {
    for (const {sp, P} of muAmb.deep || []) for (const p of P) {
      const v = (1 + 2 * e) * p.z * f; p.x += (sp.vx || 0) * v + Math.cos(t * 1.3 + p.ph) * (sp.sw || 0) * .3 * f; p.y += (sp.vy || 0) * v;
      if (p.x < -14) p.x += W + 28; else if (p.x > W + 14) p.x -= W + 28;
      if (p.y < -14 || p.y > H + 14) { p.y = p.y < 0 ? H + 12 : -12; p.x = Math.random() * W; }
      const col = C[sp.c[p.i % sp.c.length]], tw = sp.tw ? .55 + .45 * Math.sin(t * (1.5 + p.r * 2) * sp.tw + p.ph) : 1;
      x.globalAlpha = Math.min(1, (.45 + .75 * p.z) * tw * (sp.a || 1) * (1 + .6 * k)); const X = Math.round(p.x), Y = Math.round(p.y);
      if (sp.k === 'dot') { x.fillStyle = col; const s = p.z > .6 ? 2 : 1; x.fillRect(X, Y, s, s); }
      else if (sp.k === 'streak') { x.fillStyle = col; const L = Math.round(3 + 6 * p.z), dx = (sp.vx || 0) / (sp.vy || 1); for (let j = 0; j < L; j++) x.fillRect(X - Math.round(j * dx), Y - j, 1, 1); }
      else if (sp.k === 'glow') { const r = Math.round(sp.r[0] + (sp.r[1] - sp.r[0]) * p.r); x.drawImage(muGlow(col, r), X - r, Y - r); x.fillStyle = col; x.fillRect(X, Y, 1, 1); }
      else { const fr = sp.fr ? MU_SPR[sp.fr] : null, rows = fr ? fr[Math.floor(t * 6 + p.ph * 3) % fr.length] : MU_SPR[sp.s[p.i % sp.s.length]]; x.drawImage(muSpr(rows, col, C.t), X, Y); }
    }
    if (k > .3) { x.globalAlpha = .1 * k; x.drawImage(muVGrad(C.a), 0, -H * .6, W, H * 1.2); }  // un coup de basse : une vague de lumière douce
  }
  const muAmbC = T => ({bg: T.BG || T.CARD, card: T.CARD, a: T.ACCENT, b: T.ACCENT_2, t: T.TEXT, s: T.SUBTEXT, w: T.WARN, d: T.DANGER, h: T.HEART || T.DANGER, n: muMix(T.BG || T.CARD, '#000000', .55)});
  // une image de l'ambiance dans la toile cv (W x H), pour l'état muAmb en cours ; bass : le niveau des basses (0 à 1)
  function muAmbDraw(cv, W, H, ms, C, bass, now) {
    const dt = Math.min(.1, (now - (muAmb.at || now)) / 1000); muAmb.at = now; muAmb.t += dt;
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; muAmb.ms = ''; }
    const nm = MU_AMB[ms] || 'galaxy', sc = MU_SCN[nm] || {}, key = ms + W + 'x' + H + Object.values(C).join('');
    if (muAmb.ms !== key) {  // un nouveau thème (ou une autre taille) : le décor est repeint, les particules recréées
      muAmb.ms = key; muAmb.spr.clear(); muAmb.fx = []; muAmb.gust = 0; muAmb.parts = sc.init?.(W, H, C) || []; muAmb.dr = Array.from({length: 10}, (_, i) => [Math.random() * W, Math.random() * H, i < 4 ? i * .5 : -1]); muAmb.deep = muDeepInit(W, H, MU_DEEP[nm]);
      const bd = muAmb.bd = document.createElement('canvas'); bd.width = W; bd.height = H; sc.back?.(bd.getContext('2d'), W, H, C);
    }
    muAmb.e = Math.max(bass, muAmb.e * .9);  // monte d'un coup sur un coup de basse, retombe doucement
    muAmb.avg = muAmb.avg * .94 + bass * .06;
    if (bass > muAmb.avg * 1.3 + .06 && now - muAmb.kAt > 220) { muAmb.kick = 1; muAmb.kAt = now; } else muAmb.kick *= .6;  // un coup de basse net : les scènes y réagissent (rafale, éclair, étincelles…)
    muAmb.p += dt * (1 + 2.4 * muAmb.e);  // l'horloge des décors : elle court sur les basses, sans jamais sauter
    for (const d of muAmb.dr) if (d[2] >= 0 && (d[2] += dt) > 4.5) d[2] = -1;  // les gouttes et les ondes : une de temps en temps, une à chaque coup de basse
    if (muAmb.kick === 1 || Math.random() < dt * (nm === 'rain' ? 1.5 : .9)) { const d = muAmb.dr.find(d => d[2] < 0); if (d) { d[0] = Math.random() * W; d[1] = Math.random() * H; d[2] = 0; } }
    const x = cv.getContext('2d'), gl = sc.gl || (MU_GLS[nm] ? nm : ''), g = gl && muGlDraw(gl, W, H, C); x.globalAlpha = 1; if (g) x.drawImage(g, 0, 0); else { x.fillStyle = muMix(C.bg, '#000000', .38); x.fillRect(0, 0, W, H); } x.drawImage(muAmb.bd, 0, 0);
    if (sc.draw) { sc.draw(x, W, H, C, dt * 30, muAmb.t, muAmb.e, muAmb.kick); muDeepDraw(x, W, H, C, dt * 30, muAmb.t, muAmb.e, muAmb.kick); } if (sc.bloom) muBloom(x, W, H, sc.bloom * (.7 + .6 * muAmb.e));
    if (nm === 'code' && muAmb.kick > .4) for (let i = 0; i < 4; i++) { const y = Math.random() * H | 0, h = 2 + Math.random() * 7 | 0, o = (Math.random() - .5) * 14 * muAmb.kick | 0; x.drawImage(cv, 0, y, W, h, o, y, W, h); }  // Cyber : l'image se décale par bandes sur les coups de basse
    muAmb.fx = muAmb.fx.filter(s => s.life > 0 && s.y < H + 20 && s.y > -40);
    x.globalAlpha = 1;
  }
  // l'ambiance dans un petit lecteur (box : son cadre, cv : sa toile au tiers), avec son propre état (st) : les scènes lisent muAmb, on l'échange le temps d'une image
  const MU_FIN = ['aube', 'ambre', 'crepuscule', 'menthe', 'rubis', 'cuivre', 'soleil', 'disco', 'signal', 'hyperespace'];  // dans un petit lecteur, ces motifs sont plus fins et plus doux : le texte reste lisible
  function muAmbSmall(st, box, cv, ms, T, bass, now) {
    if (now - (st.at || 0) < 33) return;
    const fin = MU_FIN.includes(ms), px = fin ? 2 : 3, W = Math.ceil(box.offsetWidth / px), H = Math.ceil(box.offsetHeight / px); if (!W || !H) return; cv.style.opacity = fin ? .55 : '';
    const keep = {...muAmb}; for (const k in muAmb) delete muAmb[k];
    Object.assign(muAmb, {at: 0, ms: '', parts: [], fx: [], e: 0, t: 0, kick: 0, avg: 0, kAt: 0, gust: 0, spr: new Map(), p: 0, dr: [], ...st, G: Math.round(H * .7), now: null});
    try { muAmbDraw(cv, W, H, ms, muAmbC(T), bass, now); }
    finally { for (const k in st) delete st[k]; Object.assign(st, muAmb); for (const k in muAmb) delete muAmb[k]; Object.assign(muAmb, keep); }
  }
  // platine:fin

  const box = el('div', 'muMini'), cv = el('canvas'), amb = el('canvas'), ambSt = {}, body = el('div', 'mmBody'), head = el('div', 'mmHead'), txt = el('div', 'mmTxt'), titleEl = el('b'), artistEl = el('span');
  const spec = el('canvas'), seek = el('div'), time = el('span'), vol = el('span'), volBox = el('div', 'mmVolBox'), specBox = el('div', 'mmSpecBox'), bar = el('div', 'mmBar'), scr = el('div', 'mmScreen'), ctl = el('div', 'mmCtl'), tr = el('div', 'mmTr');
  amb.id = 'mmAmb'; cv.id = 'mmDisc'; titleEl.id = 'mmTitle'; artistEl.id = 'mmArtist'; spec.id = 'mmSpec'; seek.id = 'mmSeek'; time.id = 'mmTime'; vol.id = 'mmVol';
  const btn = (id, content, tip, fn) => { const b = el('button', 'mmBtn'); if (id) b.id = id; b.innerHTML = PX[content] ? icon(content) : content; b.title = tip; b.onclick = e => { e.stopPropagation(); fn(); }; b.ondblclick = e => e.stopPropagation(); return b; }, cmd = c => () => ctx.widget.command(c);
  const play = btn('mmPlay', 'play', 'Lecture / pause', cmd('toggle')), fav = btn('mmFav', 'heart', 'Favori', cmd('fav'));
  txt.append(titleEl, artistEl); head.append(txt, btn('mmBack', 'note', 'Ouvrir NeoMusic', () => ctx.widget.open()));
  seek.append(el('i')); specBox.append(spec); bar.append(seek, time);
  volBox.append(btn('', '−', 'Baisser le volume', cmd('voldown')), vol, btn('', '+', 'Monter le volume', cmd('volup')));
  tr.append(btn('mmPrev', 'prev', 'Morceau précédent', cmd('prev')), play, btn('mmNext', 'next', 'Morceau suivant', cmd('next')), fav); ctl.append(tr, volBox);
  scr.append(head, specBox, bar); body.append(scr, ctl);
  box.title = 'Clic : pause / lecture · Double-clic : ouvrir NeoMusic · Molette : volume';
  box.onclick = () => d?.title ? ctx.widget.command('toggle') : ctx.widget.open();
  box.ondblclick = () => ctx.widget.open();
  box.onwheel = e => { if (!d?.title) return; e.preventDefault(); ctx.widget.command(e.deltaY < 0 ? 'volup' : 'voldown'); };  // la molette règle le volume, comme sur le petit lecteur
  document.body.append(box);

  // la case décide de la forme, et de la taille des pixels : le lecteur la remplit toujours en entier
  const fit = () => {
    const W = innerWidth, H = innerHeight; if (!W || !H) return;
    const f = H < 100 ? 'pastille' : W / H < 1.6 && H >= 190 ? 'carre' : W < 330 ? 'petit' : 'bande', [bw, bh] = { petit: [215, 126], pastille: [240, 66], carre: [215, 215], bande: [330, 146] }[f];
    const k = Math.max(.6, (z => Math.floor(z * (z < 1 ? 6 : 3)) / (z < 1 ? 6 : 3))(f === 'carre' && W >= 280 && H >= 280 ? Math.max(1, Math.min(4 / 3, W / 400, H / 390)) : Math.min(5 / 3, W / bw, H / bh))), w = W / k, h = H / k, deck = ['deck', 'sleeve'].includes(muLook());  // par tiers : 3 px restent un nombre entier de points
    box.className = 'muMini ' + f + (deck ? ' deck' : '') + (d?.amb ? ' amb' : '') + ((f === 'bande' && w < 520) || (f === 'pastille' && w < 380) ? (w < 400 ? ' etroit mince' : ' etroit') : ''); box.style.zoom = k;
    // la platine et l'écran ont toujours le même haut et le même bas ; le spectre prend ce qui reste
    const by3 = v => Math.floor(v / 3) * 3, wide = f !== 'pastille' && f !== 'petit' && deck, R = wide ? 1.36 : 1, fixe = 116; let ch, sp = 0;
    if (f === 'pastille') ch = h - 18; else if (f === 'petit') ch = Math.min(66, h - 87);
    else if (f === 'bande') { ch = Math.min(h - 30, w * (w < 400 ? .27 : .47) / R); sp = by3(h - 30 - fixe); }
    else { sp = h > 290 ? Math.min(66, by3((h - 290) * .35 + 24)) : 0; ch = Math.min(h - 36 - fixe - (sp && sp + 6), (w - 30) / R); if (sp) sp = Math.min(150, by3(h - 42 - fixe - ch)); }
    ch = by3(Math.max(36, ch)); if (sp < 18) sp = 0;
    cv.style.width = Math.round(ch * R / 3) * 3 + 'px'; cv.style.height = ch + 'px'; specBox.style.display = sp ? '' : 'none'; box.style.setProperty('--sp', sp + 'px'); body.style.height = f === 'bande' ? by3(h - 30) + 'px' : ''; if (f === 'bande' && ch < h - 40) cv.style.alignSelf = 'center';
  };
  addEventListener('resize', fit);
  let coverKey = null;
  function paint() {
    T = d?.T || T;
    if (T) for (const [k, v] of Object.entries({ bg: T.BG || T.CARD, card: T.CARD, card2: T.CARD_ALT, border: T.BORDER, text: T.TEXT, sub: T.SUBTEXT, acc: T.ACCENT, acc2: T.ACCENT_2, heart: T.HEART, danger: T.DANGER, font: d?.font })) if (v) box.style.setProperty('--m' + k, v);
    if (!d || !d.title || !T) { mp.cur = null; box.className = 'muMini'; box.style.zoom = 1; box.replaceChildren(Object.assign(el('div', 'empty'), { innerHTML: '<b>NeoMusic</b>Rien en cours.<br>Clique pour choisir une musique.' })); return; }
    if (!box.contains(body)) box.replaceChildren(amb, cv, body);
    mp.cur = d; mu.settings = d.deck || {}; muSpec.levels = d.spec || muSpec.levels; specBox.hidden = mu.settings.visualizer === false;  // le visualiseur coupé dans NeoMusic : pas de spectre ici non plus
    if (d.cover !== coverKey) {  // la pochette, comme muSetCover
      coverKey = d.cover; mp.coverImg = null;
      if (d.cover) { const img = new Image(); img.crossOrigin = 'anonymous'; img.onload = () => { if (coverKey === d.cover) mp.coverImg = img; }; img.src = d.cover; }
    }
    titleEl.textContent = titleEl.title = d.title; artistEl.textContent = d.artist || '';
    play.innerHTML = icon(d.playing ? 'pause' : 'play');
    fav.classList.toggle('on', !!d.fav); fav.title = d.fav ? 'Retirer des favoris' : 'Ajouter aux favoris';
    vol.textContent = d.vol == null ? '' : Math.round(d.vol * 100) + ' %';
    fit();
  }
  let last = 0;
  function frame(now) {  // muMiniFrame d'index.js ; en pause, rien ne bouge : deux images par seconde suffisent
    requestAnimationFrame(frame);
    if (document.hidden || !mp.cur || !T || (!d.playing && !d.amb && now - last < 500 && now - (d.seen ||= now) > 1500)) return; last = now;
    muSpin(now);
    if (d.amb) muAmbSmall(ambSt, box, amb, d.ms || 'nova', T, d.playing ? ((muSpec.levels[0] || 0) + (muSpec.levels[1] || 0) + (muSpec.levels[2] || 0)) / 3 : 0, now);  // l'ambiance du thème (option de NeoMusic)
    muSmallArt(cv, now);
    if (!specBox.hidden && specBox.offsetHeight) muVis(spec, specBox.offsetHeight, now, mu.settings.vis);
    const dur = d.dur || 0, p = pos();
    seek.firstChild.style.width = (dur ? Math.min(100, p / dur * 100) : 0) + '%';
    time.textContent = muClock(p) + ' / ' + muClock(dur);
  }
  requestAnimationFrame(frame);
  ctx.widget.onSize(fit);
  ctx.widget.onData(x => { d = x; paint(); });
  paint();
}
