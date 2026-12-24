// node tools/depuis-pc.js [dossier de NeoMusic PC] : refait index.js, widget.js, locales/en.json et la liste des succès de plugin.json à partir de
// NeoMusic pour PC (../neodex-plugin-music). Ce qui est propre au téléphone est dans src/ : systeme.js (réseau, bibliothèque), audio.js (lecteur
// YouTube de NeoDex), ecran.js et tel.css (l'écran tactile), en.json (les textes en plus). index.js et widget.js ne se modifient jamais à la main.
// Chaque remplacement vérifie que le code du PC est bien celui attendu : si le PC change à cet endroit, l'outil s'arrête en le disant.
const fs = require('fs'), path = require('path'), ici = path.join(__dirname, '..'), pc = process.argv[2] || path.join(ici, '..', 'neodex-plugin-music');
const lire = f => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n'), PC = f => lire(path.join(pc, f)), SRC = f => lire(path.join(ici, 'src', f));
const code = (nom, s) => ({
  s, un(a, b) { const n = this.s.split(a).length - 1; if (n !== 1) throw new Error(`${nom} : attendu une fois, trouvé ${n} : ${a.slice(0, 110)}`); this.s = this.s.replace(a, () => b); return this; },
  tous(a, b) { if (!this.s.includes(a)) throw new Error(`${nom} : introuvable : ${a.slice(0, 110)}`); this.s = this.s.replaceAll(a, () => b); return this; },
  fonction(f, corps) { const i = this.s.search(new RegExp('^ {0,2}(async )?function ' + f + '\\(', 'm')); if (i < 0) throw new Error(`${nom} : fonction ${f} introuvable`); const l = this.s.indexOf('\n', i), une = /\}\s*(\/\/.*)?$/.test(this.s.slice(i, l)) && !/\{\s*(\/\/.*)?$/.test(this.s.slice(i, l)), pad = /^ */.exec(this.s.slice(i))[0], j = une ? l : this.s.indexOf('\n' + pad + '}', i) + pad.length + 2; this.s = this.s.slice(0, i) + corps + this.s.slice(j); return this; },
});

// ---- le côté système (main.js du PC) : YouTube lu par ses pages au lieu de yt-dlp
const main = code('main.js', PC('main.js'))
  .un("const ytJson = async (args, opts) => JSON.parse(await ytdlp([...args, '-J'], opts));", `const ytJson = async args => {  // téléphone : pas de yt-dlp, les pages de YouTube répondent
  const a = args.find(x => /^ytsearch\\d+:|^https?:/.test(x)) || '', s = /^ytsearch(\\d+):([\\s\\S]*)/.exec(a); if (s) return { entries: await ytFind(s[2], +s[1]) };
  const l = /[?&]list=(?!RD)([\\w-]+)/.exec(a); if (l) { const d = await ytPage('https://www.youtube.com/playlist?list=' + l[1]); return { title: runs(d.header?.playlistHeaderRenderer?.title) || d.metadata?.playlistMetadataRenderer?.title || '', entries: ytVideos(d) }; }
  if (/[?&]list=RD/.test(a) && args.includes('--flat-playlist')) return { entries: [] };
  return require('./tel').ytInfo(a);
};`)
  .un('wants.length <= 60).catch', 'true).catch')
  .un("  if (!src) throw new Error('Ce lien n\\'est pas reconnu : colle un lien YouTube, SoundCloud, Spotify, Deezer ou Apple Music.');", "  if (!src) throw new Error('Ce lien n\\'est pas reconnu : colle un lien YouTube, Spotify, Deezer ou Apple Music.');\n  if (src === 'soundcloud') throw new Error('Un titre de SoundCloud se lit sur PC, pas encore sur téléphone.');")
  .un('  return left.length && !stop?.off ?', '  return false ?');   // rien trouvé sur la page : pas de second essai par yt-dlp
const systeme = code('systeme.js', SRC('systeme.js')).un('/*IMPORTS*/', PC('imports.js')).un('/*RECO*/', PC('reco.js')).un('/*MAIN*/', main.s).un('/*AUDIO*/', SRC('audio.js')).s;

// ---- la page
const ix = code('index.js', PC('index.js'));
const proxy = ix.s.slice(ix.s.indexOf('  const neo = new Proxy({}, {'), ix.s.indexOf("  if (!ctx.host) { view.textContent"));
ix.un(proxy, systeme + '\n')
  .un('@media (prefers-reduced-motion:reduce){.mu *,', SRC('tel.css').replace(/[`\\]/g, '\\$&') + '@media (prefers-reduced-motion:reduce){.mu *,')
  .un(/^@media \(max-width:860px\).*$/m.exec(ix.s)[0] + '\n' + /^@media \(max-width:560px\).*$/m.exec(ix.s)[0] + '\n', '')   // la petite fenêtre du PC
  .un("'Consolas'", "\"'Pixelify Clair'\"").tous('Consolas', "'Pixelify Clair'")
  .un('const MU_ROW = 57,', 'const MU_ROW = 63,')
  .un("  const muCoverUrl = c => 'neoplugin://neodex.music/cover/' + encodeURIComponent(c);", '  const muCoverUrl = c => c;')
  .un("img.src = 'neoplugin://neodex.music/cover/' + encodeURIComponent(t.cover) + '?r=' + Date.now();", 'img.src = t.cover;').un("img.src = 'neoplugin://neodex.music/cover/' + encodeURIComponent(t.cover);", 'img.src = t.cover;')
  .un("muCoverUrl(t.cover) + '?r=' + Date.now()", 'muCoverUrl(t.cover)')
  // ce qui n'existe que sur PC
  .fonction('muMiniSync', '  function muMiniSync() {}').fonction('muHotkeys', '  function muHotkeys() {}').fonction('muPresence', '  function muPresence() {}').fonction('muNeedle', '  function muNeedle() {}')
  .fonction('muAnalyse', '  function muAnalyse() {}').fonction('muSyncFiles', '  async function muSyncFiles() { return 0; }').fonction('muNeedYtdlp', '  async function muNeedYtdlp() { return true; }')
  .un('...MU_MIXES.map(m => mh(', "...MU_MIXES.filter(m => !/energie|calme/.test(m.id)).map(m => mh(")   // l'énergie d'un morceau se mesure sur son fichier
  // l'écran
  .un('  /* ---------- the "now playing" visuals', SRC('ecran.js') + '\n  /* ---------- the "now playing" visuals')
  .un('    muMiniBuild();\n', '    muMiniBuild(); muTelBuild();\n')
  .un(": 'Favoris');\n    ", ": 'Favoris'); mp.telPret = true;\n    ")
  .un("    $('muList').scrollTop = 0;\n    muCheckFiles", "    $('muList').scrollTop = 0; if (!keep && mp.telPret) muTelPage('liste');\n    muCheckFiles")
  .fonction('muMenu', "  function muMenu(x, y, items) { muFeuille('', items); }")
  .un('    muMenu(e.clientX, e.clientY, items.filter(x => x !== undefined));', "    if (!multi) items.splice(4, 0, ['Choisir plusieurs', () => { muTelChoix(true); mp.sel = new Set([i]); muTelCompte(); muDraw(); }, 'check']);\n    muFeuille(multi ? sel.length + ' titres' : muName(t), items.filter(x => x !== undefined), {sub: multi ? '' : t.author});")
  .un("    muMenu(e.clientX, e.clientY, [['Lire', p.tracks.length", "    muFeuille(p.name, [['Lire', p.tracks.length")
  .un('const r = e.currentTarget.getBoundingClientRect(), list = mu.playlists.filter(p => !MU_WEEKLY', 'const list = mu.playlists.filter(p => !MU_WEEKLY').un('muMenu(r.left, r.bottom + 9, [...list', "muFeuille('Ajouter à', [...list")
  .un('    node.onclick = e => muRowClick(i, e);\n    node.ondblclick = () => muRequest(i);\n    node.oncontextmenu = e => { e.preventDefault(); muContext(e, i); };', '    node.onclick = () => performance.now() - (mp.tenuAt || 0) > 400 && muTelTouche(i);')
  .fonction('muRowClick', '')
  .un("    let sub = t.author || 'Artiste inconnu';", "    let sub = (t.author || 'Artiste inconnu') + (muDur(t) ? ' · ' + muTime(muDur(t)) : '');")
  .un("const del = mh('button.muRowDel', {html: muIcon('close', 16), title: 'Supprimer', onclick: e => { e.stopPropagation(); muFlash(e.currentTarget, T.DANGER); muDeleteTracks([t]); }});", "const del = mh('button.muRowMore', {html: muIcon('dots', 21), 'aria-label': 'Actions', onclick: e => { e.stopPropagation(); muContext(e, i); }});")
  .un("html: muIcon(fav ? 'heart' : 'heartO', 16), title: fav", "html: muIcon(fav ? 'heart' : 'heartO', 18), title: fav").un("fb.innerHTML = muIcon(fav ? 'heart' : 'heartO', 16);", "fb.innerHTML = muIcon(fav ? 'heart' : 'heartO', 18);")
  .un('{ondblclick: e => { if (!e.target.closest(\'button\')) muPlaySongs(songs, i); }}', '{onclick: e => { if (!e.target.closest(\'button\')) muPlaySongs(songs, i); }}')
  // déplacer un titre : un appui long le prend ; relâché sans bouger, il ouvre son menu
  .un('let at = null, raf = 0, cx = x0, cy = y0; if (i == null) return;', "let at = null, raf = 0, cx = x0, cy = y0, arme = 0; if (i == null || $('mu').classList.contains('choix')) return;\n      const tic = setTimeout(() => { arme = 1; navigator.vibrate?.(12); node.classList.add('sel'); node.style.opacity = .7; }, 330), bloque = ev => { if (arme && ev.cancelable) ev.preventDefault(); }; list.addEventListener('touchmove', bloque, {passive: false});")
  .un('          if (Math.hypot(cx - x0, cy - y0) < 6) return;', '          if (!arme) { if (Math.hypot(cx - x0, cy - y0) > 9) end(false); return; } if (Math.hypot(cx - x0, cy - y0) < 9) return;')
  .un('const end = ok => { cancelAnimationFrame(raf);', "const end = ok => { clearTimeout(tic); list.removeEventListener('touchmove', bloque); node.style.opacity = ''; if (arme) { mp.tenuAt = performance.now(); if (at == null) muContext(null, i); } cancelAnimationFrame(raf);")
  .un("$('mu').classList.add('page'); return muPageShow();", "const m = $('mu'); if (mp.pages.length === 1) mp.avant = m.dataset.pg; m.classList.add('page'); for (const w of [...$('muLayer').children]) w.querySelector('.muWinBar button').click(); muLecteur(false); muTelPage('liste'); return muPageShow();")
  .un('(mp.pages = [0], muPageClose())', "(mp.pages = [0], muPageClose(), muTelPage(mp.avant || 'accueil'))")
  .un("muStatus('Téléchargement 0%', T.ACCENT_2); muProgressBar(0);", '').un("muProgressBar(100); muStatus('Conversion audio...', T.ACCENT_2);", '')   // rien ne se télécharge ici : seulement la fiche du morceau
  .un("    const el = $('muStatus'); if (!el) return;\n", "    const el = $('muStatus'); if (!el) return;\n    muTelDit(text);\n")
  .un("    muWidget();\n  }\n  function muTitleUi", "    muWidget(); muTelBande();\n  }\n  function muTitleUi").un("$('muFrom').textContent = [mp.mix", "setTimeout(muTelBande); $('muFrom').textContent = [mp.mix")
  .un("b.innerHTML = muIco(on ? 'heart' : 'heartO', 18, on ?", "b.innerHTML = muIco(on ? 'heart' : 'heartO', 21, on ?").un("html: muIco('queue', 18, 'var(--macc)') + '<span>À suivre</span>'", "html: muIco('queue', 21, 'var(--macc)') + '<span>À suivre</span>'")
  .un("$('muTime').textContent = muClock(pos);", "muTelAvance(); $('muTime').textContent = muClock(pos);")
  .un("    $('muCoverWrap').classList.toggle('rect', ['disc', 'cover'].includes(muLook()));", "    $('muCoverWrap').classList.toggle('rect', ['disc', 'cover'].includes(muLook())); muTelTaille();")
  .un('g.clearRect(0, 0, w, h);\n    muTelAvance(); ', "g.clearRect(0, 0, w, h);\n    muTelAvance(); if (!$('mu').classList.contains('lect')) return; ")
  // 30 images par seconde en lecture, et seulement ce qui se voit : la platine et le visualiseur ne tournent que dans le lecteur ouvert
  .un('    requestAnimationFrame(muFrame);\n    mp.frameAt = now;', "    requestAnimationFrame(muFrame);\n    if (now - (mp.frameAt || 0) < 30) return; mp.frameAt = now; const lect = mp.built && $('mu').classList.contains('lect');")
  .un('      muAmbFrame(now); muDrawCover(now); if (mu.settings.visualizer) {', '      if (lect || !(mp.pair = !mp.pair)) muAmbFrame(now); if (lect) muDrawCover(now); if (lect && mu.settings.visualizer) {')
  .un('    muAudio.src = src;\n', "    muAudio.src = src; if (!muDur(t)) muAudio.addEventListener('loadedmetadata', () => { if (mp.cur !== t) return; t.duration = Math.round(muAudio.duration) || 0; mp.length = muDur(t); muSave(); muDraw(); }, {once: true});\n")   // un lien collé arrive sans durée : le lecteur la donne
  .un('ctx.neo.onPluginMain?.(', 'neo.onPluginMain(')
  .un("muAudio.onerror = () => { if (!muAudio.src) return; muStatus('Erreur audio', T.DANGER);", "muAudio.onerror = async () => { if (!muAudio.src) return; muPlayIcon(); if (/refuse/.test(muAudio.error?.message || '') && await muAutreVersion(mp.cur)) return; muStatus(muAudio.error?.message || 'Erreur audio', T.DANGER);")
  .un(": t.url ? 'neoplugin://neodex.music/stream/?u=' + encodeURIComponent(t.url) : '';", ": t.url ? 'neoplugin://neodex.music/stream/?u=' + encodeURIComponent(muAutres.get(t.url) || t.url) : '';")
  .un("if (mp.cur === t) { mp.coverImg = img; mp.disc = null; mp.fadeAt = performance.now(); }", "if (mp.cur === t) { mp.coverImg = img; mp.disc = null; mp.fadeAt = performance.now(); muChauffe(); }")
  .un('la récupère avec IMPORTER UN QR CODE.', 'la récupère avec « Scanner un QR code ».')
  // une chanson trouvée : on touche la ligne pour l'écouter, « + » propose aussi de la lire ensuite
  .un("return mh('div.muWRow', {}, own ? muArt(r, 45)", "return mh('div.muWRow', {onclick: e => { if (e.target.closest('button')) return; mp.skipAt = 0; muPlay([t], 0); }}, own ? muArt(r, 45)")
  .un("mh('button.muBtn', {title: 'Écouter', html: muIcon('play', 15), onclick: () => { mp.skipAt = 0; muPlay([t], 0); }}), mh('button.muBtn', {title: 'Lire ensuite', html: muIcon('queue', 15), onclick: () => muPlayNext([t])}), ", '')
  .un("muFeuille('Ajouter à', [...list.map(", "muFeuille('Ajouter à', [['Lire ensuite', async () => muPlayNext(typeof tracks === 'function' ? await tracks() : tracks), 'queue'], null, ...list.map(")
  // les fenêtres
  .un("mh('div.muWin', {style: {width: w + 'px',", "mh('div.muWin', {role: 'dialog', style: {width: w + 'px',").un("mh('button', {html: muIcon('close', 15), title: 'Fermer', onclick: () => close()})", "mh('button', {html: muIcon('left', 21), 'aria-label': 'Retour', onclick: () => close()})")
  .un("    input.onkeydown = e => { if (e.key === 'Enter') go(); };", "    input.type = 'search'; input.enterKeyHint = 'search'; input.onkeydown = e => { if (e.key === 'Enter') { input.blur(); go(); } };")
  .un("const [k, label] of TABS) {\n      pane[k] = mh('div.muOptPane'); pane[k].hidden = k !== muOptTab; panes.append(pane[k]);", "const [k, label] of TABS) {\n      pane[k] = mh('div.muOptPane'); if (k === 'sound' || k === 'keys') continue; pane[k].hidden = k !== muOptTab; panes.append(pane[k]);")
  .un(", check('Petit lecteur', 'mini', 'Seulement les playlists et les musiques')", '').un("check('Ambiance sur le petit lecteur et le widget', 'ambMini', 'La scène du thème aussi derrière le petit lecteur et le widget de l’accueil')", "check('Ambiance sur le widget', 'ambMini', 'La scène du thème aussi derrière le widget de l’accueil')")
  .un("pane.more.append(muSec('DISCORD'),", "mh('div').append(muSec('DISCORD'),").un("muSec('PC LENT')", "muSec('TÉLÉPHONE LENT')").un("pane.more.append(muSec('ENTRETIEN'),", "mh('div').append(muSec('ENTRETIEN'),")
  .un("...['YouTube', 'SoundCloud', 'Spotify', 'Deezer', 'Apple Music', 'CSV, M3U, PLS, JSON', 'MP3, FLAC, OGG, WAV…']", "...['YouTube', 'Spotify', 'Deezer', 'Apple Music', 'CSV, M3U, PLS, JSON']")
  .un("pick('files', 'file', 'Choisir des fichiers'), pick('folder', 'folder', 'Choisir un dossier')", "pick('files', 'file', 'Choisir un fichier'), mh('button.muBtn', {html: muIco('grid', 18, 'var(--mwarn)') + '<span>Scanner un QR code</span>', onclick: () => { w.close(); muQrImport(); }})")
  // les mots du PC
  .un("'Clique sur le cœur d\\'une musique pour la garder ici.'", "'Touche le cœur d\\'une musique pour la garder ici.'")
  .un("'Entrée pour chercher. Un lien YouTube, SoundCloud, Spotify, Deezer ou Apple Music ouvre l\\'import.'", "'Un lien YouTube, Spotify, Deezer ou Apple Music ouvre l\\'import.'").un("'Entrée pour chercher aussi sur YouTube.'", "'Touche Chercher pour voir aussi sur YouTube.'")
  .un("'Les musiques ajoutées sont téléchargées et écoutables sans connexion.'", "'Ton PC télécharge les musiques ajoutées. Sur le téléphone, elles se lisent en ligne.'")
  .un("'Rien n\\'est téléchargé à part la pochette : la musique est diffusée en streaming au moment de la lecture.'", "'Rien n\\'est téléchargé, ni ici ni sur ton PC.'")
  .un("{value: 'offline', text: 'téléchargée'}", "{value: 'offline', text: 'téléchargée sur le PC'}");
ix.s = '// FAIT PAR tools/depuis-pc.js à partir de NeoMusic pour PC : ne pas modifier ici, mais dans src/ ou dans neodex-plugin-music.\n' + ix.s;

// ---- le widget de l'accueil : le même, avec la pochette prise sur Internet et le volume laissé aux boutons du téléphone
const wd = code('widget.js', PC('widget.js')).un("img.src = 'neoplugin://neodex.music/cover/' + encodeURIComponent(d.cover);", 'img.src = d.cover;').tous('Consolas', "'Pixelify Clair'").un('.mmVolBox{margin-left:auto;display:flex;', '.mmVolBox{display:none;margin-left:auto;');
wd.s = '// FAIT PAR tools/depuis-pc.js : ne pas modifier ici.\n' + wd.s;

const plus = JSON.parse(SRC('en.json')), en = JSON.parse(PC('locales/en.json')), mots = en.strings || en; Object.assign(mots, plus);
const man = JSON.parse(lire(path.join(ici, 'plugin.json'))), manPc = JSON.parse(PC('plugin.json')); man.succes = manPc.succes; man.sync = manPc.sync;
new (Object.getPrototypeOf(async () => {}).constructor)(ix.s.replace('export default async function', 'return async function')); new (Object.getPrototypeOf(async () => {}).constructor)(wd.s.replace(/export default /, 'return '));  // l'écriture seulement si le code se lit
fs.writeFileSync(path.join(ici, 'index.js'), ix.s); fs.writeFileSync(path.join(ici, 'widget.js'), wd.s); fs.writeFileSync(path.join(ici, 'locales', 'en.json'), JSON.stringify(en, null, 1) + '\n'); fs.writeFileSync(path.join(ici, 'plugin.json'), JSON.stringify(man, null, 2) + '\n');
console.log('index.js ' + Math.round(ix.s.length / 1024) + ' Ko, widget.js ' + Math.round(wd.s.length / 1024) + ' Ko, ' + man.succes.length + ' succès');
