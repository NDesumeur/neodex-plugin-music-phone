  (function phoneAudio() {
    var on = {}, st = { paused: true, ended: false, cur: 0, dur: NaN, src: '', err: null }, me = null;
    function fire(type) { if (!me) return; var ev = { type: type, target: me }; (on[type] || []).slice().forEach(function (f) { try { f.call(me, ev); } catch (e) { console.error(e); } }); if (typeof me['on' + type] === 'function') try { me['on' + type](ev); } catch (e) { console.error(e); } }
    function cmd(o) { return neo.musicPlayer(o).catch(function (e) { st.err = { message: e && e.message || String(e) }; st.paused = true; fire('error'); }); }
    neo.onMusicPlayer(function (s) {
      if (s.t === 'playing') { st.paused = false; st.ended = false; fire('play'); fire('playing'); }
      else if (s.t === 'paused') { st.paused = true; fire('pause'); }
      else if (s.t === 'ended') { st.paused = true; st.ended = true; fire('ended'); }
      else if (s.t === 'meta') { st.dur = s.dur; fire('durationchange'); fire('loadedmetadata'); }
      else if (s.t === 'time') { st.cur = s.cur; if (s.dur) st.dur = s.dur; fire('timeupdate'); }
      else if (s.t === 'error') { st.err = { message: s.msg }; st.paused = true; fire('error'); }
      else if (s.t === 'remote' && ['toggle', 'next', 'prev'].includes(s.action)) MU_ACTIONS[s.action]();   // boutons de la notification, de l'écran verrouillé, d'un casque
    });
    function PhoneAudio() { me = this; this.crossOrigin = null; this.preload = 'auto'; this.onended = this.onerror = this.onplaying = this.onpause = null; this._muted = false; }
    PhoneAudio.prototype.addEventListener = function (t, f, o) { var w = f; if (o && o.once) { w = function (e) { PhoneAudio.prototype.removeEventListener(t, w); f.call(me, e); }; w._f = f; } (on[t] = on[t] || []).push(w); };
    PhoneAudio.prototype.removeEventListener = function (t, f) { on[t] = (on[t] || []).filter(function (x) { return x !== f && x._f !== f; }); };
    PhoneAudio.prototype.play = function () { st.paused = false; return cmd({ op: 'play' }).then(function () {}); };
    PhoneAudio.prototype.pause = function () { if (st.paused) return; st.paused = true; cmd({ op: 'pause' }); fire('pause'); };
    PhoneAudio.prototype.load = function () {};
    Object.defineProperties(PhoneAudio.prototype, {
      src: { get: function () { return st.src; }, set: function (v) {
        st.src = String(v || ''); st.cur = 0; st.dur = NaN; st.ended = false; st.err = null;
        if (!st.src) { cmd({ op: 'stop' }); return; }
        var m = /[?&]u=([^&]+)/.exec(st.src); cmd({ op: 'load', url: m ? decodeURIComponent(m[1]) : st.src });   // neoplugin://neodex.music/stream/?u=<adresse du morceau>
      } },
      currentTime: { get: function () { return st.cur; }, set: function (v) { st.cur = +v || 0; cmd({ op: 'seek', t: st.cur }); } },
      duration: { get: function () { return st.dur; } },
      paused: { get: function () { return st.paused; } },
      ended: { get: function () { return st.ended; } },
      error: { get: function () { return st.err; } },
      muted: { get: function () { return this._muted; }, set: function (v) { this._muted = !!v; cmd({ op: 'mute', on: !!v }); } },
    });
    // le son de YouTube ne passe pas par la page : égaliseur, balance et spectre deviennent des pièces sans effet ; seul le volume (gain) est transmis
    var param = function (v) { return { value: v, setValueAtTime: function () {}, linearRampToValueAtTime: function () {}, setTargetAtTime: function () {} }; };
    var node = function (o) { o = o || {}; o.connect = function (x) { return x; }; o.disconnect = function () {}; return o; };
    // shortcut: spectre imité (pas le vrai son), suffisant pour l'animation ; le vrai demanderait de capter l'audio de la WebView côté Java
    function fakeDb(a) {
      if (st.paused) { a.fill(-140); return; }
      var t = performance.now() / 1000, beat = Math.exp(-((t * 2.05) % 1) * 5), hz = 48000 / 2048;
      for (var i = 0; i < a.length; i++) {
        var lp = Math.max(0, Math.min(1, Math.log(Math.max(i, 1) * hz / 40) / Math.log(350)));   // place du bin entre 40 Hz et 14 kHz
        a[i] = -30 - lp * 35 + 6 * Math.sin(t * (2.1 + 6 * lp) + lp * 19) * Math.sin(t * (0.9 + lp) + lp * 7) + (6 + beat * 10) * Math.pow(1 - lp, 2) + 3 * Math.sin(t * 11 + lp * 40);   // pente des aigus réglée sur muSpectrumBlock (bandes larges en haut)
      }
    }
    function Ctx() { this.state = 'running'; this.sampleRate = 48000; this.currentTime = 0; this.destination = node(); }
    Ctx.prototype.resume = Ctx.prototype.suspend = Ctx.prototype.close = function () { return Promise.resolve(); };
    Ctx.prototype.createMediaElementSource = function () { return node(); };
    Ctx.prototype.createBiquadFilter = function () { return node({ type: 'peaking', frequency: param(350), Q: param(1), gain: param(0) }); };
    Ctx.prototype.createStereoPanner = function () { return node({ pan: param(0) }); };
    Ctx.prototype.createDynamicsCompressor = function () { return node({ threshold: param(-24), knee: param(30), ratio: param(12), attack: param(0.003), release: param(0.25) }); };
    Ctx.prototype.createAnalyser = function () { return node({ fftSize: 2048, frequencyBinCount: 1024, smoothingTimeConstant: 0.8, getFloatFrequencyData: fakeDb, getByteFrequencyData: function (a) { var d = new Float32Array(a.length); fakeDb(d); for (var i = 0; i < a.length; i++) a[i] = Math.max(0, Math.min(255, (d[i] + 100) * 2.55)); }, getFloatTimeDomainData: function (a) { a.fill(0); }, getByteTimeDomainData: function (a) { a.fill(128); } }); };
    Ctx.prototype.createGain = function () { var v = 1; return node({ gain: { get value() { return v; }, set value(x) { if (x !== v) { v = x; cmd({ op: 'volume', v: x }); } }, setValueAtTime: function () {} } }); };
    window.Audio = PhoneAudio; window.AudioContext = window.webkitAudioContext = Ctx;
  })();   // téléphone : « Audio » et « AudioContext » de NeoMusic pilotent le lecteur YouTube de NeoDex
