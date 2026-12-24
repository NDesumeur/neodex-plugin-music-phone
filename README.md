# NeoMusic pour téléphone

La version téléphone de NeoMusic, pour l'appli Android de NeoDex. Elle garde la même bibliothèque que NeoMusic sur PC (même identifiant `neodex.music`) : tes playlists et tes favoris se synchronisent entre les deux.

*English version: [README.en.md](README.en.md)*

## Ce qu'elle garde du PC

Le même code et le même dessin que NeoMusic sur PC : 25 thèmes, 17 socles et 17 bras de platine, 6 visualiseurs, l'interface Deluxe, les playlists, les favoris, le rangement à la main, la corbeille, les pages d'artiste et d'album, les idées « Pour toi », le radar des sorties, les découvertes de la semaine, l'import (YouTube, Spotify, Deezer, Apple Music, liste, fichier, QR code), les statistiques, les 89 succès, les niveaux, le mode sommeil et le widget.

## Ce qui change sur téléphone

- **Quatre boutons en bas** : Disques, Chercher, À suivre et Plus (importer, artiste, sommeil, bilan, succès, corbeille, QR code, options).
- **La bande du morceau** est au-dessus ; la toucher ouvre le lecteur en plein écran, avec la platine. Glisse-le vers le bas pour le refermer.
- **Toucher** un titre le lit. **Un appui long** ouvre son menu ; garder le doigt et le déplacer range la liste. **Choisir plusieurs** se trouve dans le menu.
- Le bouton retour du téléphone ferme ce qui est ouvert, un écran à la fois. À l'horizontale et sur tablette, les boutons passent à gauche.
- Le son passe par le lecteur YouTube de NeoDex et continue écran éteint ; la notification a lecture / pause, précédent et suivant. Quand YouTube refuse un clip dans une appli, NeoMusic cherche une autre version de la même chanson.
- Les playlists « hors ligne » se lisent en ligne sur le téléphone ; le PC télécharge leurs fichiers comme d'habitude.
- Pas d'égaliseur ni de balance (le son de YouTube ne passe pas par la page : le visualiseur est imité), pas de raccourcis clavier, de réveil, de petit lecteur, des mixes Énergie et Calme, ni de SoundCloud. Une playlist YouTube s'importe jusqu'à 100 titres : pour le reste, passe par le PC.

## Autorisations

- **storage** : garder la bibliothèque ;
- **music** : la recherche YouTube et le lecteur de NeoDex sur téléphone ;
- **camera** : lire le QR code d'une playlist ;
- **widget** : le widget de l'accueil ;
- **network** : YouTube (recherche, pochettes), Deezer (artistes, albums, idées), Spotify et Apple Music (import d'un lien).

## Pour les développeurs

`index.js`, `widget.js` et `locales/en.json` sont **fabriqués** : ne les modifie pas à la main. `node tools/depuis-pc.js` les écrit à partir de `neodex-plugin-music` (à côté de ce dossier) et de `src/` : `systeme.js` (remplace le côté système du PC), `audio.js` (le lecteur YouTube), `ecran.js` et `tel.css` (l'écran tactile), `en.json` (l'anglais en plus). L'outil s'arrête si un passage attendu du code PC a changé.

Le dépôt s'appelle comme celui du PC avec `-phone` à la fin. L'outil `catsync.js` (dossier `outils-publication`) lit sa dernière Release signée et l'écrit dans le champ `phone` du catalogue ; l'appli Android installe alors cette version au lieu de celle du PC. Le son passe par le service musique de NeoDex sur téléphone (`neo.musicSearch`, `neo.musicInfo`, `neo.musicPlayer`, `neo.onMusicPlayer`), décrit dans `NeoDyme/mobile/shell/neo-music.js`.
