  // ---- téléphone : le côté système de NeoMusic. main.js, imports.js et reco.js du PC tournent ici tels quels (outil tools/depuis-pc.js) :
  // recherche, playlists YouTube, Deezer, Spotify, Apple Music, pages d'artiste et d'album, idées du moment, radar. Internet passe par NeoDex ;
  // yt-dlp, les fichiers et les raccourcis de Windows n'existent pas ici, ce qui en dépend est remplacé plus bas.
  const PHONE = true, MU_HANDLERS = {}, MU_MATCHED = [];
  const MU_SYS = (() => {
    const non = what => () => { throw new Error(what + ' : sur PC seulement'); }, rien = new Proxy(() => rien, {get: (_, k) => k === Symbol.toPrimitive ? () => '' : rien});
    // une page de recherche de YouTube pèse 1,4 Mo : on demande à la place les seuls champs lus par main.js (15 Ko), et la page entière si YouTube refuse
    const court = async u => {
      const q = new URL(u).searchParams, rech = q.get('search_query'), v = q.get('v'), C = 'contents.twoColumnSearchResultsRenderer.primaryContents.sectionListRenderer.contents.itemSectionRenderer.contents.';
      if (!rech && !(v && q.get('list'))) return null;
      const r = await fetch('https://www.youtube.com/youtubei/v1/' + (rech ? 'search' : 'next') + '?prettyPrint=false', {method: 'POST', headers: {'Content-Type': 'application/json', 'Accept-Language': 'en', 'X-Goog-FieldMask': rech ? C + 'videoRenderer(videoId,title.runs.text,ownerText.runs.text,ownerBadges.metadataBadgeRenderer(style,icon),lengthText.simpleText,viewCountText.simpleText),' + C + 'lockupViewModel(contentId,contentType,metadata,contentImage)' : 'contents.twoColumnWatchNextResults.playlist.playlist.contents.playlistPanelVideoRenderer(videoId,title,shortBylineText,lengthText)'},
        body: JSON.stringify({context: {client: {clientName: 'WEB', clientVersion: '2.20251201.01.00', hl: 'en'}}, ...(rech ? {query: rech} : {videoId: v, playlistId: q.get('list')})})}), t = await r.text();
      return r.ok && /"videoId"|"contentId"/.test(t) ? new Response('ytInitialData = ' + t + ';</script>') : null;
    };
    const net = {fetch: (u, o = {}) => fetch(String(u), {headers: o.headers})}, yt = {cookies: {set: async () => {}, get: async () => []}, fetch: async (u, o = {}) => await court(String(u)).catch(() => null) || fetch(String(u), {headers: {...o.headers, Cookie: 'SOCS=CAI; CONSENT=YES+1'}})};
    const path = {join: (...a) => a.join('/'), basename: p => String(p).split(/[\\/]/).pop(), extname: p => (/\.[^.\\/]*$/.exec(p) || [''])[0], dirname: () => '', isAbsolute: () => false, resolve: (...a) => a.join('/')};
    const fs = {existsSync: () => false, readFileSync: non('fichier'), readdirSync: () => [], mkdirSync: () => {}, writeFileSync: () => {}, rmSync: () => {}, statSync: non('fichier')};
    const ytInfo = async url => { const m = await ctx.neo.musicInfo(url); return {title: m.title, channel: m.author, webpage_url: url, id: (/(?:v=|youtu\.be\/|\/shorts\/)([\w-]{11})/.exec(url) || [])[1]}; };
    const mods = {electron: {app: {getPath: () => ''}, net, session: {fromPartition: () => yt}, nativeImage: rien, globalShortcut: rien, shell: rien, dialog: rien}, child_process: {spawn: non('yt-dlp'), execFile: non('yt-dlp'), execFileSync: non('yt-dlp')}, fs, path, os: {tmpdir: () => '', cpus: () => []},
      crypto: {createHash: non('fichier')}, './pgp': {}, './plugin.json': {id: 'neodex.music'}, './discord-rpc': {set: () => {}, close: () => {}}, './tel': {ytInfo}};
    const charge = (nom, code) => { const module = {exports: {}}; code(module, module.exports, n => mods[n] || non('module ' + n)()); mods[nom] = module.exports; return module.exports; };
    charge('./imports', function (module, exports, require) {
/*IMPORTS*/
    });
    charge('./reco', function (module, exports, require) {
/*RECO*/
    });
    return charge('./main', function (module, exports, require) { const process = {platform: 'android', env: {}}, __dirname = '', Buffer = null;
/*MAIN*/
    });
  })();
  MU_SYS({ipcMain: {handle: (n, f) => { MU_HANDLERS[n] = f; }}, getWin: () => null, emit: (name, data) => MU_MATCHED.forEach(f => f({id: MU_ID, name, data})), serveFile: () => {}, protocol: () => {}, onShortcutReset: () => {}, readDoc: () => null, writeDoc: () => {}});
  // Un morceau venu du PC porte le nom de ses fichiers (mp3, pochette) : ici on lit en ligne et la pochette vient d'Internet.
  // Les noms du PC sont mis de côté à la lecture de la bibliothèque et remis à l'enregistrement : la synchro ne lui fait rien perdre.
  const MU_FICHES = new Map(), muYtDe = u => (/(?:v=|youtu\.be\/|\/shorts\/|\/embed\/)([\w-]{11})/.exec(u || '') || [])[1] || '';
  const muImageDe = t => /^https:/.test(t.thumbnail_url || '') && !/ytimg\.com/.test(t.thumbnail_url) ? t.thumbnail_url : muYtDe(t.url) ? 'https://i.ytimg.com/vi/' + muYtDe(t.url) + '/mqdefault.jpg' : /^https:/.test(t.thumbnail_url || '') ? t.thumbnail_url : '';
  const muMorceaux = (x, f) => { if (Array.isArray(x)) x.forEach(y => muMorceaux(y, f)); else if (x && typeof x === 'object') { if (typeof x.url === 'string' && ('cover' in x || 'file' in x || 'thumbnail_url' in x)) f(x); else Object.values(x).forEach(y => muMorceaux(y, f)); } return x; };
  const muRecu = d => muMorceaux(d, t => { if (!t.url) return; if (t.file || (t.cover && !/^https:/.test(t.cover))) MU_FICHES.set(t.url, {file: t.file || '', cover: /^https:/.test(t.cover || '') ? '' : t.cover || ''}); if ('file' in t) t.file = ''; t.cover = muImageDe(t); });
  const muRendu = d => muMorceaux(JSON.parse(JSON.stringify(d)), t => { if (!t.url) return; const p = MU_FICHES.get(t.url); if (p?.file) t.file = p.file; if (/^https:/.test(t.cover || '')) t.cover = p?.cover || ''; });
  { const a = {playlists: [{tracks: [{url: 'https://youtu.be/abcdefghijk', file: 'x.mp3', cover: 'c.jpg', title: 'T'}]}]}, b = muRendu(muRecu(JSON.parse(JSON.stringify(a)))); console.assert(JSON.stringify(a) === JSON.stringify(b), 'NeoMusic : la bibliothèque du PC change en passant par le téléphone'); MU_FICHES.clear(); }
  const muImg = u => /^https:/.test(u || '') ? u.replace(/(ytimg\.com\/vi\/[\w-]+\/)hqdefault/, '$1mqdefault') : '';  // la version sans bandes noires, trois fois plus légère
  const MU_PHONE = {
    Caps: async () => ({ytdlp: 'pages', ffmpeg: false}),   // la recherche répond : idées, radar et découvertes sont permis
    Load: async () => { const d = await ctx.folder.read('library'); return d && muRecu(d); }, Save: d => ctx.folder.write('library', muRendu(d)),
    CacheLoad: async () => (await ctx.folder.read('cache').catch(() => null)) || {}, CacheSave: d => ctx.folder.write('cache', d), ClearCache: () => ctx.folder.remove('cache'),
    Info: async url => { const m = await ctx.neo.musicInfo(url); return {...m, thumbnail_url: m.thumbnail, publish_date: '', duration: 0}; },
    Download: async url => ({...(await MU_PHONE.Info(url)), url, file: ''}),   // « hors ligne » : lu en ligne ici, le PC téléchargera le fichier
    Cover: async u => muImg(u), Thumb: async u => muImg(u),
    Exists: async names => Object.fromEntries((names || []).map(n => [n, false])), Files: async () => [], DeleteFile: async () => true, Reveal: async () => true,
    Storage: async () => ({musics: {bytes: 0, count: 0}, covers: {bytes: 0, count: 0}, cache: {bytes: 0, count: 1}, root: ''}),
    Prepare: async () => true, Hotkeys: async () => true, Presence: async () => true, Youtube: async () => null,
    Read: async text => { const r = await MU_HANDLERS['music:read'](null, text); if (r.tracks.length >= 100 && /[?&]list=/.test(text)) r.errors.push('Sur téléphone, une playlist YouTube s\'arrête aux 100 premiers titres : importe le reste depuis le PC.'); return r; },
    Pick: what => new Promise((ok, ko) => { const i = document.createElement('input'); i.type = 'file'; i.accept = '.csv,.tsv,.json,.m3u,.m3u8,.pls,.xml,.txt'; i.oncancel = () => ok(null); i.onchange = async () => { try { const f = i.files[0]; ok(f ? await MU_HANDLERS['music:parse'](null, f.name, await f.text()) : null); } catch (e) { ko(e); } }; i.click(); }),
    Player: o => ctx.neo.musicPlayer(o),
  };
  const neo = new Proxy({}, {get: (_, k) => { const n = ctx.neo;
    if (typeof k !== 'string') return n[k];
    if (k === 'onDataChanged') return cb => { n.onDataChanged?.(cb); MU_DOC(cb); };
    if (MU_EV[k]) return () => {}; if (k === 'onPluginMain') return cb => MU_MATCHED.push(cb);
    const m = /^music([A-Z]\w*)$/.exec(k); if (!m) return n[k];
    return MU_PHONE[m[1]] || (async (...a) => { const f = MU_HANDLERS['music:' + m[1][0].toLowerCase() + m[1].slice(1)]; if (!f) throw new Error(m[1] + ' : sur PC seulement'); return f(null, ...a); });
  }});
/*AUDIO*/
