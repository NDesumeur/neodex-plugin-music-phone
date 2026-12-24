# NeoMusic for phone

The phone version of NeoMusic, for the NeoDex Android app. It keeps the same library as NeoMusic on PC (same id `neodex.music`): your playlists and favourites sync between both.

*Version française : [README.md](README.md)*

## What it keeps from the PC

The same code and the same design as NeoMusic on PC: 25 themes, 17 turntable bases and 17 arms, 6 visualizers, the Deluxe interface, playlists, favourites, manual ordering, the bin, artist and album pages, the "For you" ideas, new releases, weekly discoveries, import (YouTube, Spotify, Deezer, Apple Music, list, file, QR code), statistics, the 89 achievements, levels, sleep mode and the widget.

## What changes on phone

- **Four buttons at the bottom**: Records, Search, Up next and More (import, artist, sleep, recap, achievements, bin, QR code, options).
- **The song strip** sits above them; tap it to open the full-screen player with the turntable. Swipe it down to close it.
- **Tap** a song to play it. **Long-press** to open its menu; keep your finger down and move it to reorder the list. **Select several** is in the menu.
- The phone's back button closes what is open, one screen at a time. In landscape and on tablets, the buttons move to the left.
- Sound goes through the NeoDex YouTube player and keeps playing with the screen off; the notification has play / pause, previous and next. When YouTube refuses a clip in an app, NeoMusic looks for another version of the same song.
- "Offline" playlists play online on the phone; the PC downloads their files as usual.
- No equalizer or balance (YouTube sound does not go through the page: the visualizer is simulated), no keyboard shortcuts, alarm, mini player, Energy and Calm mixes, or SoundCloud. A YouTube playlist imports up to 100 songs: use the PC for the rest.

## Permissions

- **storage**: keep the library;
- **music**: YouTube search and the NeoDex player on phone;
- **camera**: read a playlist's QR code;
- **widget**: the home widget;
- **network**: YouTube (search, covers), Deezer (artists, albums, ideas), Spotify and Apple Music (importing a link).

## For developers

`index.js`, `widget.js` and `locales/en.json` are **generated**: do not edit them by hand. `node tools/depuis-pc.js` writes them from `neodex-plugin-music` (next to this folder) and from `src/`: `systeme.js` (replaces the PC's system side), `audio.js` (the YouTube player), `ecran.js` and `tel.css` (the touch screen), `en.json` (extra English). The tool stops if an expected part of the PC code has changed.

The repository is named like the PC one with `-phone` at the end. The `catsync.js` tool (`outils-publication` folder) reads its latest signed Release and writes it to the catalog's `phone` field; the Android app then installs that version instead of the PC one. Sound goes through the NeoDex phone music service (`neo.musicSearch`, `neo.musicInfo`, `neo.musicPlayer`, `neo.onMusicPlayer`), described in `NeoDyme/mobile/shell/neo-music.js`.
