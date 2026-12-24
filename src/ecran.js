  /* ---------- téléphone : l'écran tactile (style : tel.css). Rien n'est redessiné : les morceaux de l'interface du PC changent de place ---------- */
  const muLarge = () => innerWidth > 760 && innerHeight > 520;
  function muFeuille(title, items, {sub = '', grid} = {}) {  // un menu qui monte du bas ; items : comme muMenu
    document.querySelectorAll('.muVoile').forEach(v => v.remove());
    const list = mh('div.muChoixL'), grip = mh('div.muPoignee', {}, title ? mh('b', {text: title}) : '', sub ? mh('span', {text: sub}) : ''), box = mh('div.muFeuille', {role: 'dialog'}, grip, list), ouvert = performance.now(), v = mh('div.muVoile', {onclick: e => { if (e.target === v && performance.now() - ouvert > 350) v.remove(); }}, box);  // le doigt qui se lève après un appui long ne la referme pas
    const put = ([label, act, icon]) => mh('button', {disabled: !act, html: (icon ? muIco(icon, 21, '').replace(' style="--i:var(--mtext)"', '') : '') + '<span>' + mhEsc(label) + '</span>' + (Array.isArray(act) ? '<i>›</i>' : ''), onclick: () => { v.remove(); Array.isArray(act) ? muFeuille(label, act) : act(); }});
    if (grid) list.append(mh('div.muGrille', {}, ...grid.map(put))); list.append(...items.map(it => it ? put(it) : mh('hr')));
    muGlisse(grip, () => v.remove(), box); $('mu').append(v); muRetour();
  }
  function muGlisse(el, close, move = el) {  // tirer vers le bas ferme
    let y0 = null, dy = 0, t0 = 0;
    el.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; y0 = e.clientY; dy = 0; t0 = e.timeStamp; el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', e => { if (y0 == null) return; dy = Math.max(0, e.clientY - y0); move.style.transform = dy > 6 ? `translateY(${dy}px)` : ''; });
    const end = e => { if (y0 == null) return; const go = dy > 90 || (dy > 24 && e.timeStamp - t0 < 220); y0 = null; move.style.transform = ''; if (go) close(); };
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  }
  function muTelPage(pg) { const m = $('mu'); if (m.dataset.pg === pg) return muTelTabs(); m.dataset.pg = pg; if (pg !== 'liste') { m.classList.remove('cherche'); muTelChoix(false); } muTelTabs(); muRetour(); if (pg === 'liste') muDraw(); }
  function muTelTabs() { const q = $('mu').dataset.pg === 'liste' && !!mp.mix?.queue; for (const b of document.querySelectorAll('.muTabs button')) b.classList.toggle('on', b.dataset.k === (q ? 'suite' : 'accueil')); }
  function muLecteur(on) { $('mu').classList.toggle('lect', on); if (on) { muTelTaille(); muDrawProgress(true); } muRetour(); }
  function muTelTaille() {  // la platine prend toute la place libre, sans se déformer ; des multiples de 3 px pour rester nette
    const w = $('muCoverWrap'), k = w.classList.contains('rect') ? 1 : 552 / 408, W = w.clientWidth, H = w.clientHeight; if (!W || !H) return;
    const cw = Math.floor(Math.min(W, H * k, 640) / 3) * 3; w.style.setProperty('--cw', cw + 'px'); w.style.setProperty('--ch', Math.round(cw / k) + 'px');
  }
  function muTelChoix(on) { const m = $('mu'); if (m.classList.contains('choix') === on) return; m.classList.toggle('choix', on); if (!on) mp.sel.clear(); muTelCompte(); muDraw(); muRetour(); }
  function muTelCompte() { $('muChoixN').textContent = muCountText(mp.sel.size); }
  function muTelTouche(i) {  // un toucher lit le morceau ; en mode « choisir plusieurs », il le coche
    if (!$('mu').classList.contains('choix')) return muRequest(i);
    mp.sel.has(i) ? mp.sel.delete(i) : mp.sel.add(i); mp.anchor = i; muTelCompte(); muDraw();
  }
  function muTelBande() {
    const b = $('muBande'), t = mp.cur; if (!b) return; $('mu').classList.toggle('joue', !!t); if (!t) return;
    const on = !!muAudio && !muAudio.paused, k = muId(t) + '|' + t.cover; if (b._k !== k) { b._k = k; b.firstChild.replaceWith(muArt(t, 45)); b.children[1].replaceChildren(mh('b', {text: muName(t)}), mh('span', {text: t.author || 'Artiste inconnu'})); }
    if (b._on !== on) { b._on = on; const p = $('muBandeP'); p.innerHTML = muIcon(on ? 'pause' : 'play', 24); p.setAttribute('aria-label', on ? 'Pause' : 'Lecture'); }
    $('muHautT').textContent = $('muFrom').textContent || 'Lecture en cours';
  }
  // le premier dessin de la platine (disque, bois, bras) prend du temps : il est fait d'avance, dès que la pochette est là
  const muChauffe = () => { if (!$('mu')?.classList.contains('lect')) (window.requestIdleCallback || setTimeout)(() => { if (mp.cur && !$('mu').classList.contains('lect')) muDrawCover(performance.now()); }, {timeout: 1500}); };
  // YouTube interdit certains clips en dehors de son site : on lit une autre version de la même chanson, retenue pour la prochaine fois
  const muAutres = new Map();
  async function muAutreVersion(t) {
    if (!t || muAutres.has(t.url)) return false; muAutres.set(t.url, ''); muStatus('Autre version…', T.ACCENT_2);
    const nom = muNorm(muName(t)), e = (await neo.musicSearch(muName(t) + ' ' + (t.author || '') + ' lyrics', 12).catch(() => [])).find(x => x.url !== t.url && muNorm(x.title).includes(nom) && (!muDur(t) || Math.abs(x.duration - muDur(t)) < 25));
    if (!e || mp.cur !== t) return false;
    muAutres.set(t.url, e.url); muAudio.src = muSrc(t); muAudio.play(); return true;
  }
  function muTelAvance() { const i = $('muBandeI'), d = muAudio?.duration || mp.length || 0; if (i) i.style.transform = 'scaleX(' + (d ? Math.min(1, (muAudio?.currentTime || mp.resume || 0) / d) : 0) + ')'; }
  function muTelDit(text) { const d = $('muDit'); if (!d || !text || /^(Lecture|Pause|Prêt|Stop|Chargement du flux\.\.\.)$/.test(text)) return; d.textContent = text; d.classList.add('on'); clearTimeout(mp.ditT); mp.ditT = setTimeout(() => d.classList.remove('on'), 2600); }
  // ce que le bouton « retour » d'Android ferme, du plus récent au plus ancien ; rien à fermer : il est rendu à NeoDex
  const muDessus = () => { const m = $('mu'), s = [...m.querySelectorAll(':scope>.muVoile,:scope>.muShade')].at(-1), w = [...$('muLayer').children].sort((a, b) => a.style.zIndex - b.style.zIndex).at(-1);
    return s ? () => s.classList.contains('muShade') ? s.querySelector('.muDlgBar button').click() : s.remove() : w ? () => w.querySelector('.muWinBar button').click() : m.classList.contains('lect') ? () => muLecteur(false) : m.classList.contains('choix') ? () => muTelChoix(false)
      : m.classList.contains('page') ? () => $('muPage').querySelector('.muPgBack').click() : m.dataset.pg === 'liste' && !muLarge() ? () => muTelPage('accueil') : null; };
  function muRetour() { window.NeoBack?.(mp.built && muDessus() ? () => { muDessus()?.(); muRetour(); } : null); }
  function muPlus() {
    muFeuille('', [], {grid: [['Importer', () => muImportDialog(), 'inbox'], ['Artiste', async () => { const n = await muPrompt('Chercher un artiste', 'Nom de l\'artiste :'); if (n) muArtistPage(n); }, 'mic'], ['Sommeil', () => muSleepDialog(), 'moon'], ['Bilan', () => muStats(), 'bars'], ['Succès', () => muAchievements(), 'trophy'], ['Corbeille', () => muTrash(), 'trash'], ['QR code', () => muQrImport(), 'grid'], ['Options', () => muOptions(), 'gear']]});
  }
  async function muQrImport() {  // le lecteur de QR code de NeoDex : la liste d'une playlist montrée par un autre appareil
    let text; try { text = await ctx.neo.scanQR(); } catch (e) { return muNotify('error', 'QR code', 'Lecture impossible.\n\n' + e.message); }
    if (text) muImportDialog({files: [new File([text], 'QR code.txt')]});
  }
  function muTelBuild() {
    const m = $('mu'), now = m.querySelector('.muNow'), side = $('muSide'), head = m.querySelector('.muLibHead'), ic = (k, n = 21) => ({html: muIcon(k, n)});
    m.classList.add('tel'); m.dataset.pg = 'accueil';
    side.prepend(m.querySelector('.muReco')); side.querySelector('.muHead button').onclick = () => muNewPlaylist();
    head.prepend(mh('button.muRet', {...ic('left'), 'aria-label': 'Retour', onclick: () => muTelPage('accueil')}));
    head.querySelector('#muShufAll').before(mh('button.muLoupe', {...ic('search'), 'aria-label': 'Filtrer et trier', onclick: () => { m.classList.toggle('cherche'); if (m.classList.contains('cherche')) return; $('muFilter').value = ''; $('muDurFilter').selectedIndex = 0; muRefresh(); }}));
    head.after(mh('div.muChoix', {}, mh('span#muChoixN'), mh('button.muBtn', {text: 'Actions', onclick: e => mp.sel.size && muContext(e, Math.min(...mp.sel))}), mh('button.muBtn', {text: 'Fini', onclick: () => muTelChoix(false)})));
    now.prepend(mh('div.muHaut#muHaut', {}, mh('button', {html: '<span style="display:block;transform:rotate(-90deg)">' + muIcon('left', 21) + '</span>', 'aria-label': 'Fermer le lecteur', onclick: () => muLecteur(false)}), mh('span#muHautT'), mh('button', {...ic('dots'), 'aria-label': 'Actions', onclick: () => muTelMorceau()})));
    now.append(mh('div.muActes', {}, $('muFav'), $('muNextUp'), mh('button', {html: muIco('plus', 21, 'var(--macc2)') + '<span>Ajouter</span>', onclick: e => mp.cur && muAddMenu(e, [mp.cur])}), mh('button', {html: muIco('moon', 21, 'var(--macc)') + '<span>Sommeil</span>', onclick: () => muSleepDialog()})));
    const suite = $('muNextUp').onclick; $('muNextUp').onclick = () => { muLecteur(false); if (!mp.mix?.queue) suite(); muTelPage('liste'); };
    m.append(now, mh('div.muBande#muBande', {onclick: e => { if (!e.target.closest('button')) muLecteur(true); }}, mh('div.muArt'), mh('div'), mh('button#muBandeP', {onclick: () => muToggle()}), mh('button', {...ic('next', 24), 'aria-label': 'Morceau suivant', onclick: () => muNext()}), mh('i#muBandeI')),
      mh('nav.muTabs', {}, ...[['accueil', 'disc', 'Disques', () => { muPageClose(); muTelPage('accueil'); }], ['chercher', 'search', 'Chercher', () => muSearchDialog()], ['suite', 'queue', 'À suivre', () => { if (!mp.mix?.queue) suite(); muTelPage('liste'); }], ['plus', 'dots', 'Plus', () => muPlus()]].map(([k, i, t, f]) => mh('button', {'data-k': k, html: muIco(i, 21, '').replace(' style="--i:var(--mtext)"', '') + '<span>' + t + '</span>', onclick: f}))),
      mh('div.muDit#muDit', {role: 'status'}));
    muGlisse($('muHaut'), () => muLecteur(false), now); muGlisse($('muCoverWrap'), () => muLecteur(false), now);
    let y0 = null; $('muBande').addEventListener('pointerdown', e => y0 = e.clientY); $('muBande').addEventListener('pointerup', e => { if (y0 != null && y0 - e.clientY > 30) muLecteur(true); y0 = null; });  // tirer la bande vers le haut ouvre le lecteur
    new ResizeObserver(() => muTelTaille()).observe($('muCoverWrap'));
    new MutationObserver(() => muRetour()).observe($('muLayer'), {childList: true}); new MutationObserver(l => { if (l.some(x => [...x.addedNodes, ...x.removedNodes].some(n => n.matches?.('.muShade,.muVoile')))) muRetour(); }).observe(m, {childList: true});
    m.addEventListener('contextmenu', e => e.preventDefault());
    muTelTabs();
  }
  function muTelMorceau() { const t = mp.cur; if (!t) return; const a = muArtists(t.author)[0], ferme = f => () => { muLecteur(false); f(); };
    muFeuille(muName(t), [['Ajouter à une playlist', () => muAddMenu({clientX: 0, clientY: 0}, [t]), 'plus'], a && ['Page de l\'artiste', ferme(() => muArtistPage(a)), 'mic'], a && ['Page de l\'album', ferme(() => muAlbumPage({artist: a, title: muName(t)})), 'note'], a && ['Autour de cet artiste', ferme(() => muArtistRadio(a)), 'radar'], null, ['Apparence du lecteur', ferme(() => { muOptTab = 'look'; muOptions(); }), 'gear']].filter(x => x !== undefined && x !== ''), {sub: t.author}); }
