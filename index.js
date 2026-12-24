// FAIT PAR tools/depuis-pc.js à partir de NeoMusic pour PC : ne pas modifier ici, mais dans src/ ou dans neodex-plugin-music.
// NeoMusic : ton appli d'origine (HTML et code inchangés), livrée en plugin.
// Ses données sont dans le dossier du plugin, que NeoDex sauvegarde (synchro cloud et sauvegardes) ; à la première ouverture elle reprend ce que tu avais dans NeoDex.
// Elle tourne dans le bac à sable de NeoDex, avec ses outils d'interface (ctx.host) et seulement les autorisations de son plugin.json.
const HTML = "";
const MU_CSS = `/* NeoMusic en pixel art : tout tient sur une grille de 3 px. Un cadre = contour d'encre aux coins coupés, liseré clair en haut, sombre en bas.
   Les couleurs viennent du thème (posées sur #mu par muApplyTheme), les nuances en sont tirées ici. */
/* mini:début (recopié dans widget.js par tools/widget-sync.js) */
.mu,.muMini{--mk:color-mix(in srgb,var(--mbg) 40%,#000);--mhi:color-mix(in srgb,var(--mcard2) 80%,#fff);--mlo:color-mix(in srgb,var(--mcard) 58%,#000);--mahi:color-mix(in srgb,var(--macc) 58%,#fff);--malo:color-mix(in srgb,var(--macc) 58%,#000);
  --mlcd:color-mix(in srgb,var(--mbg) 52%,#000);--mline:color-mix(in srgb,var(--mborder) 62%,var(--mcard));--on:color-mix(in srgb,var(--mbg) 60%,#000);
  --fr:0 -3px 0 0 var(--mk),0 3px 0 0 var(--mk),-3px 0 0 0 var(--mk),3px 0 0 0 var(--mk);--key:inset 0 3px 0 var(--mhi),inset 0 -3px 0 var(--mlo),var(--fr),0 6px 0 0 rgba(0,0,0,.42);--pit:inset 0 3px 0 rgba(0,0,0,.5),inset 3px 0 0 rgba(0,0,0,.25),var(--fr)}
/* mini:fin */
#plug_neodex_music{overflow:hidden;background:#101425}
.mu{position:absolute;inset:0;display:flex;flex-direction:column;isolation:isolate;background:var(--mbg);color:var(--mtext);font:15px var(--mfont,'Pixelify Clair'),'Cascadia Mono',monospace;user-select:none;overflow:hidden}
.mu,.muMini{font-size-adjust:.49}
.mu *,.muMini *{border-radius:0}
:where(.mu) button{all:unset;box-sizing:border-box;cursor:var(--cp,pointer)}
:where(.mu) :is(input,select){font:inherit;color:inherit}
:where(.mu) button:disabled{cursor:default;opacity:.45}
:where(.mu) :focus-visible{outline:3px solid var(--macc2);outline-offset:3px}
:where(.mu,.mu *,.muMini,.muMini *){text-align:left}
.mu ::-webkit-scrollbar{width:12px;height:12px} .mu ::-webkit-scrollbar-track{background:var(--mlcd)} .mu ::-webkit-scrollbar-thumb{background:var(--mborder);border:3px solid var(--mlcd);box-shadow:inset 0 3px 0 rgba(255,255,255,.2),inset 0 -3px 0 rgba(0,0,0,.3)} .mu ::-webkit-scrollbar-thumb:hover{background:var(--macc)}
.mu svg{display:block;flex:none} .muIco{--i:var(--mtext)}
.muAmb{position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;image-rendering:pixelated}
@keyframes muReveal{from{transform:translateY(6px)}}
@keyframes muEq{0%,100%{height:3px}25%{height:12px}50%{height:6px}75%{height:15px}}

/* ---- la barre du haut ---- */
.muTop{height:54px;flex:none;display:flex;align-items:center;gap:15px;padding:0 15px 3px;position:relative;z-index:3;white-space:nowrap;background:var(--mside);box-shadow:inset 0 3px 0 rgba(255,255,255,.05),inset 0 -3px 0 var(--macc),0 3px 0 var(--mk),0 6px 0 rgba(0,0,0,.35)}
.muSq{width:36px;height:33px;display:grid;place-items:center;flex:none;background:var(--mcard2);box-shadow:var(--key);color:var(--mtext)} .muSq:hover{background:color-mix(in srgb,var(--macc) 30%,var(--mcard2))} .muSq:active{transform:translateY(3px);box-shadow:inset 0 3px 0 var(--mlo),var(--fr)}
.muLogo{display:flex;align-items:center;gap:12px;font:24px 'Pixelify Sans',var(--mfont,'Pixelify Clair'),monospace;font-size-adjust:none;letter-spacing:1px;text-shadow:3px 3px 0 var(--mk)} .muLogo em{font-style:normal;color:var(--macc)} .muLogo canvas{width:39px;height:39px;image-rendering:pixelated} .muLogo small{display:none}
.muScreen{flex:1;min-width:0;max-width:520px;height:30px;display:flex;align-items:center;gap:12px;padding:0 12px;overflow:hidden;background:var(--mlcd);background-image:repeating-linear-gradient(0deg,rgba(255,255,255,.035) 0 3px,transparent 3px 6px);box-shadow:var(--pit)}
.muStatus{color:var(--mwarn);font-size:14px;overflow:hidden;text-overflow:ellipsis;min-width:0;flex:1}
.muDl{width:120px;height:9px;flex:none;background:var(--mcard2);display:none} .muDl i{display:block;height:100%;width:0;background:repeating-linear-gradient(90deg,var(--macc2) 0 6px,transparent 6px 9px)} .muDl.on{display:block}
.muInd{display:flex;align-items:center;gap:6px;height:30px;padding:0 10px;color:var(--mwarn);font-size:14px;background:var(--mlcd);box-shadow:var(--pit)} .muInd:empty{display:none}
.muLv{margin-left:auto;display:flex;align-items:center;gap:9px;font-size:13px;color:var(--msub)} .muLv b{color:var(--mwarn)} .muLv>i{width:90px;height:12px;background:var(--mlcd);box-shadow:var(--fr)} .muLv>i>i{display:block;height:100%;background:repeating-linear-gradient(90deg,var(--mwarn) 0 6px,color-mix(in srgb,var(--mwarn) 55%,#000) 6px 9px)}

/* ---- le menu ---- */
.muBody{flex:1;display:flex;min-height:0}
.muSide{width:276px;flex:none;display:flex;flex-direction:column;min-height:0;position:relative;z-index:2;background-color:var(--mside);background-image:repeating-linear-gradient(0deg,rgba(255,255,255,.022) 0 3px,transparent 3px 6px);box-shadow:3px 0 0 var(--mk),6px 0 0 rgba(0,0,0,.35)}
.muSide.closed{display:none}
.muFind{padding:21px 15px 12px;display:grid;grid-template-columns:1fr 1fr;gap:12px}
.muNav{display:flex;align-items:center;gap:9px;height:42px;padding:0 9px;font-size:13px;background:var(--mcard2);box-shadow:var(--key)} .muNav:hover{background:color-mix(in srgb,var(--macc) 24%,var(--mcard2))} .muNav:active{transform:translateY(3px);box-shadow:inset 0 3px 0 var(--mlo),var(--fr)}
.muNav.big{grid-column:1/-1;height:45px;font-size:14px;gap:12px;background:var(--macc);color:var(--on);font-weight:bold;box-shadow:inset 0 3px 0 var(--mahi),inset 0 -3px 0 var(--malo),var(--fr),0 6px 0 rgba(0,0,0,.42)} .muNav.big:hover{background:color-mix(in srgb,var(--macc) 82%,#fff)}
.muHead{display:flex;align-items:center;gap:9px;padding:12px 15px 9px;color:var(--msub);font-size:13px;letter-spacing:1px} .muHead::after{content:"";order:1;flex:1;height:3px;background:repeating-linear-gradient(90deg,var(--mline) 0 3px,transparent 3px 6px)}
.muHead button{order:2;width:27px;height:24px;display:grid;place-items:center;background:var(--mcard2);box-shadow:var(--key);color:var(--macc2)} .muHead button:hover{background:var(--macc2);color:var(--on)}
#muPlaylists{flex:1;min-height:96px;overflow-y:auto;padding:6px 9px 12px;display:flex;flex-direction:column;gap:3px}
.muPlBtn{position:relative;flex:none;display:flex;align-items:center;gap:12px;width:100%;height:57px;padding:0 9px 0 12px}
.muPlBtn:hover{background:color-mix(in srgb,var(--mcard) 80%,transparent)} .muPlBtn.on{background:var(--mcard);box-shadow:inset 0 0 0 3px var(--mline),inset 6px 0 0 var(--macc)}
.muSlv{position:relative;width:42px;height:42px;flex:none;margin-right:9px;transition:none}
.muSlv>.vin{position:absolute;left:3px;top:3px;width:36px;height:36px;transition:transform .2s steps(4)} .muPlBtn:hover .vin{transform:translateX(9px)} .muPlBtn.on .vin{transform:translateX(12px)} .muPlBtn.play .vin{animation:muVin 1.2s steps(8) infinite} @keyframes muVin{from{transform:translateX(12px) rotate(0)}to{transform:translateX(12px) rotate(360deg)}}
.muSlv>.fr{position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;background:color-mix(in srgb,var(--c,var(--macc)) 34%,var(--mcard2));box-shadow:inset 0 0 0 3px var(--mk),inset 0 6px 0 0 color-mix(in srgb,var(--c,var(--macc)) 55%,#fff)}
.muSlv .fr.mos{display:grid;grid-template-columns:1fr 1fr;place-items:stretch;padding:3px;background:var(--mk);box-shadow:none} .muSlv .fr.one{grid-template-columns:1fr} .muSlv img{width:100%;height:100%;object-fit:cover;display:block;min-height:0;min-width:0}
.muPlBtn>div{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px} .muPlBtn b{font-size:14px;font-weight:normal;overflow:hidden;text-overflow:ellipsis;white-space:nowrap} .muPlBtn.on b{color:var(--macc);font-weight:bold} .muPlBtn em{font-style:normal;font-size:12px;color:var(--msub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.muPlBtn .more{display:none;width:24px;height:27px;place-items:center;color:var(--msub)} .muPlBtn:hover .more,.muPlBtn.on .more{display:grid} .muPlBtn .more:hover{color:var(--mtext);background:var(--mcard2)}
.muTools{flex:none;display:grid;grid-template-columns:repeat(3,1fr);gap:12px 12px;padding:15px 15px 21px;background:color-mix(in srgb,var(--mside) 70%,#000);box-shadow:inset 0 3px 0 var(--mk),inset 0 6px 0 rgba(255,255,255,.05)}
.muTool{height:54px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:12px;color:var(--msub);background:var(--mcard);box-shadow:inset 0 3px 0 rgba(255,255,255,.09),inset 0 -3px 0 var(--mlo),var(--fr),0 6px 0 rgba(0,0,0,.42)} .muTool:hover{color:var(--mtext);background:var(--mcard2)} .muTool:active{transform:translateY(3px);box-shadow:inset 0 3px 0 var(--mlo),var(--fr)}
@media (max-height:760px){.muTool{height:36px} .muTool span{display:none} .muFind{padding:15px 15px 6px} .muPlBtn{height:51px}}

/* ---- la page ---- */
.mu .muMain{flex:1;min-width:0;margin:0;height:auto;z-index:auto;display:flex;flex-direction:column;gap:18px;padding:15px 18px 15px 24px;overflow:hidden}
.muCard{position:relative;flex:none;background:var(--mcard);box-shadow:inset 0 0 0 3px var(--mline),inset 0 0 0 6px color-mix(in srgb,var(--mcard) 70%,#000),var(--fr),0 9px 0 rgba(0,0,0,.4);animation:muReveal .25s ease-out}
.muCard::before{content:"";position:absolute;inset:-3px;pointer-events:none;--s:linear-gradient(var(--macc) 0 0);background:var(--s) 3px 3px/12px 3px,var(--s) 3px 3px/3px 12px,var(--s) calc(100% - 3px) 3px/12px 3px,var(--s) calc(100% - 3px) 3px/3px 12px,var(--s) 3px calc(100% - 3px)/12px 3px,var(--s) 3px calc(100% - 3px)/3px 12px,var(--s) calc(100% - 3px) calc(100% - 3px)/12px 3px,var(--s) calc(100% - 3px) calc(100% - 3px)/3px 12px;background-repeat:no-repeat}
.mu.amb .muCard{background:color-mix(in srgb,var(--mcard) 78%,transparent)} .mu.amb:is([data-ms=nova],[data-ms=onyx],[data-ms=grenat],[data-ms=abyme],[data-ms=lavande],[data-ms=ocean],[data-ms=cyber],[data-ms=neon]) .muCard{background:color-mix(in srgb,var(--mcard) 90%,transparent)} .mu.amb .muCard.muNow{background:color-mix(in srgb,var(--mcard) 42%,transparent)}
.muNow{--nh:216px;--nw:288px;display:grid;grid-template-columns:auto minmax(0,1fr) 168px;grid-template-rows:var(--nh) auto;gap:15px 24px;padding:18px 21px}
.muCoverWrap{width:var(--nw);height:var(--nh)} .muCoverWrap.rect{width:var(--nh)} .muCoverWrap canvas{width:100%;height:100%;display:block}
.muInfo{display:contents}
.muLcd{position:relative;min-width:0;margin:3px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;padding:12px 15px 9px;background:color-mix(in srgb,var(--mlcd) 97%,transparent);background-image:repeating-linear-gradient(0deg,rgba(255,255,255,.028) 0 3px,transparent 3px 6px);box-shadow:var(--pit)}
.muKickRow{display:flex;align-items:center;gap:12px;font-size:12px;color:var(--msub)} .muKick{color:var(--macc2);white-space:nowrap} .muKick.off{color:var(--mwarn)} #muFrom{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.muTitle{margin-top:4px;font-size:21px;font-weight:bold;line-height:27px;height:27px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;user-select:text} .muArtist{all:unset;display:block;width:fit-content;max-width:100%;cursor:var(--cp,pointer)} .muArtist:is(:hover,:focus-visible){text-decoration:underline} .muArtist{font-size:14px;line-height:21px;height:21px;color:var(--macc);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.muSpecBox{flex:1;min-height:0;margin-top:6px;overflow:hidden} .muSpectrum{display:block;image-rendering:pixelated} .mu.novis .muSpecBox{display:none}
.muSeekRow{position:relative;display:flex;align-items:center;gap:12px;margin-top:6px;font-size:14px;color:var(--mtext);font-variant-numeric:tabular-nums} .muSeekRow span:last-child{color:var(--msub)} .muProgress{flex:1;min-width:0;height:36px;cursor:var(--cp,pointer);display:block}
.muVisPick{display:grid;grid-template-columns:repeat(auto-fill,minmax(138px,1fr));gap:12px;padding:3px} .muVisB{all:unset;cursor:var(--cp,pointer);display:grid;grid-template-columns:1fr auto;gap:3px 6px;padding:6px;background:var(--mcard2);box-shadow:var(--key);font-size:13px} .muVisB .pv{grid-column:1/3;display:block;height:42px;overflow:hidden;background:var(--mlcd)} .muVisB canvas{display:block;image-rendering:pixelated} .muVisB b{padding-left:3px;font-weight:400} .muVisB em{font-style:normal;color:var(--msub)} .muVisB.on{box-shadow:inset 0 0 0 3px var(--macc),var(--fr)} .muVisB.on b{color:var(--macc)} .muVisB.locked .pv{opacity:.45} .muVisB:focus-visible{outline:3px solid var(--macc2);outline-offset:3px}
.muSeekTip{position:absolute;bottom:39px;transform:translateX(-50%);padding:3px 6px;font-size:12px;font-weight:normal;color:var(--on);background:var(--mtext);box-shadow:var(--fr);pointer-events:none;visibility:hidden}
.muControls{grid-column:1/3;display:flex;align-items:center;justify-content:center;gap:12px;padding-bottom:6px} .muControls::before,.muControls::after{content:"";flex:1;height:3px;margin:0 6px;background:repeating-linear-gradient(90deg,var(--mline) 0 3px,transparent 3px 9px)} .muControls .muKey{width:57px;height:45px} .muControls :is(#muPrev,#muNext){width:69px;height:51px} .muControls .muPlay{width:105px;height:57px}
.muKey{width:48px;height:39px;display:grid;place-items:center;background:var(--mcard2);box-shadow:var(--key);color:var(--mtext);position:relative} .muKey:hover{background:color-mix(in srgb,var(--macc) 26%,var(--mcard2))} .muKey:active:not(:disabled){transform:translateY(3px);box-shadow:inset 0 3px 0 var(--mlo),var(--fr)}
.muKey.on{color:var(--macc2);box-shadow:inset 0 3px 0 var(--mlo),var(--fr),0 6px 0 rgba(0,0,0,.42)} .muKey.on::after{content:"";position:absolute;left:50%;bottom:4px;width:6px;height:3px;margin-left:-3px;background:var(--macc2)}
.muPlay{width:84px;height:48px;display:grid;place-items:center;color:var(--on);background:var(--macc);box-shadow:inset 0 3px 0 var(--mahi),inset 0 -6px 0 var(--malo),var(--fr),0 6px 0 rgba(0,0,0,.42)} .muPlay:hover{background:color-mix(in srgb,var(--macc) 80%,#fff)} .muPlay:active{transform:translateY(3px);box-shadow:inset 0 3px 0 var(--malo),var(--fr)}
/* le côté ampli : favori, volume en segments, profil audio avec sa petite courbe */
.muNowSide{grid-column:3;grid-row:1/3;display:flex;flex-direction:column;justify-content:space-between;gap:9px}
.muSmall{display:flex;justify-content:space-between;color:var(--msub);font-size:12px} .muSmall b{color:var(--mtext);font-weight:normal} .mu.amb .muNowSide .muSmall{margin:0 0 6px;padding:3px 6px;color:var(--mtext);background:color-mix(in srgb,var(--mcard) 88%,transparent)}
.muRange{-webkit-appearance:none;appearance:none;width:100%;height:24px;margin:0;background:transparent;cursor:var(--cp,pointer)}
.muRange::-webkit-slider-runnable-track{height:12px;background:repeating-linear-gradient(90deg,transparent 0 6px,var(--mlcd) 6px 9px),linear-gradient(90deg,var(--macc) var(--v,50%),var(--mcard2) 0);box-shadow:var(--fr)}
.muRange::-webkit-slider-thumb{-webkit-appearance:none;width:12px;height:24px;margin-top:-6px;background:var(--mtext);border:0;box-shadow:inset 0 -3px 0 rgba(0,0,0,.35),0 0 0 3px var(--mk)}
.muEqPick{display:flex;align-items:stretch;height:30px;box-shadow:var(--fr)} .muEqPick button{width:27px;display:grid;place-items:center;background:var(--mcard2);color:var(--macc);box-shadow:inset 0 3px 0 var(--mhi),inset 0 -3px 0 var(--mlo)} .muEqPick button:hover{background:var(--macc);color:var(--on)}
#muEqName{flex:1;min-width:0;padding:0 6px;line-height:30px;font-size:13px;text-align:center;background:var(--mlcd);overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.muCurve{display:flex;align-items:center;gap:3px;height:33px;padding:0 6px;background:var(--mlcd);background-image:linear-gradient(var(--mcard2) 0 0);background-size:100% 3px;background-position:0 50%;background-repeat:no-repeat;box-shadow:var(--pit)} .muCurve i{flex:1;background:var(--macc2);height:3px;position:relative}
/* pour toi : un conseil, et les mix en cassettes */
.muReco{display:grid;grid-template-columns:minmax(270px,1fr) auto;gap:21px;align-items:center;padding:12px 21px 9px}
.muRec1{display:flex;align-items:center;gap:15px;min-width:0} #muRecoCover{width:60px;height:60px}
.muRecoTop{display:flex;gap:12px;align-items:baseline} #muRecoAll{all:unset;cursor:var(--cp,pointer);font-size:12px;color:var(--msub);border-bottom:3px dotted var(--mline)} #muRecoAll:is(:hover,:focus-visible){color:var(--mtext);border-color:var(--macc)} .muRec1{gap:12px} .muRec1 .muBtn{flex:none} .muRec1.vide .muBtn,.muRec1.ecoute .muBtn:first-of-type{display:none} .muWhy{font-size:12px;color:var(--msub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis} .muWhy:empty{display:none} .muPts{margin:9px 0;padding-left:21px;line-height:1.6;font-size:14px} .muRecoText{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px} .muRecoText .muKick{font-size:12px} #muReco{font-size:14px;line-height:1.3;overflow:hidden;display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical}
.muMixes{display:flex;gap:15px} .muTape{width:96px;position:relative} .muTape canvas{display:block;width:96px;height:60px;image-rendering:pixelated} .muTape:hover canvas{transform:translateY(-3px)} .muTape:active canvas{transform:translateY(0)} .muTape span{display:block;margin-top:5px;font-size:12px;text-align:center;color:var(--msub);overflow:hidden;text-overflow:ellipsis;white-space:nowrap} .muTape:hover span,.muTape.on span{color:var(--mtext)} .muTape.on span{color:var(--macc)}
@media (max-width:1420px){.muLibHead:has(:is(#muKeep,#muWkBtn):not([hidden])) :is(.t,.muField){flex-basis:120px} .muLibHead:has(:is(#muKeep,#muWkBtn):not([hidden])) .muSelect{width:106px}} @media (max-width:1180px){.muFilters{order:3;flex:1 1 100%} .muField{flex:1} .muMixes .muTape:nth-child(n+4){display:none}} @media (max-width:1000px){.muReco{grid-template-columns:1fr} .muMixes{display:none}}
.muRow .no{position:relative} .muRow:hover .no{color:transparent} .muRow:hover .no::after{content:"";position:absolute;right:3px;top:0;width:9px;height:15px;background:repeating-linear-gradient(var(--msub) 0 3px,transparent 3px 6px);-webkit-mask:repeating-linear-gradient(90deg,#000 0 3px,transparent 3px 6px)}
.muList.muDrag,.muList.muDrag *{cursor:grabbing} .muDrag .sel{opacity:.55} .muDropAt{position:absolute;left:0;top:0;z-index:3;background:var(--macc);box-shadow:0 0 0 3px var(--mlcd);pointer-events:none} .muDragTag{position:fixed;left:0;top:0;z-index:40;max-width:270px;padding:6px 12px;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--mtext);background:var(--mcard2);box-shadow:inset 0 0 0 3px var(--macc),var(--fr);pointer-events:none}
/* les pages d'artiste et d'album */
.muPage{display:none;flex:1;min-height:210px;flex-direction:column} .mu.page .muPage{display:flex} .mu.page :is(.muReco,.muLib){display:none}
.muPgHead{display:flex;align-items:center;gap:18px;padding:15px 21px;box-shadow:inset 0 -3px 0 var(--mline)} .muPgBack{width:42px;padding:0;flex:none} .muPgHead .t{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px} .muPgHead .t b{font-size:21px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap} .muPgHead .t>span:last-child{font-size:13px;color:var(--msub)} .muPgHead .muWBtns{margin:0;flex-wrap:wrap;justify-content:flex-end}
.muLink{all:unset;cursor:var(--cp,pointer);color:var(--macc)} .muLink:is(:hover,:focus-visible){text-decoration:underline}
.muPgBody{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;padding:3px 21px 18px;outline:none;overscroll-behavior:contain} .muPgBody>.muBtn{margin-top:12px}
.muPgRows{display:grid;grid-template-columns:repeat(auto-fill,minmax(390px,1fr));gap:3px 15px;margin-top:12px} .muPgRow{min-width:0} .muPgRow .no{flex:none;width:21px;text-align:right;color:var(--msub);font-size:13px} .muPgRow.on :is(b,.no){color:var(--macc)} .muPgRow.on{box-shadow:inset 6px 0 0 var(--macc)}
.muAlbs{display:grid;grid-template-columns:repeat(auto-fill,minmax(123px,1fr));gap:12px;margin-top:12px} .muAlb{all:unset;box-sizing:border-box;min-width:0;padding:6px;display:flex;flex-direction:column;gap:6px;cursor:var(--cp,pointer)} .muAlb:is(:hover,:focus-visible){background:var(--mcard2)} .muAlb b{font-size:13px;font-weight:normal;overflow:hidden;text-overflow:ellipsis;white-space:nowrap} .muAlb span:last-child{font-size:12px;color:var(--msub)}
@media (max-width:1000px){.muPgHead{flex-wrap:wrap;gap:12px} .muPgRows{grid-template-columns:1fr}} @media (max-height:760px){.mu .muPage{flex:none;height:calc(100% - 24px);min-height:330px}}
/* pochettes encadrées */
.muArt{position:relative;flex:none;background:var(--mcard2);box-shadow:var(--fr),0 6px 0 rgba(0,0,0,.35);display:grid;place-items:center;color:var(--macc);overflow:visible} .muArt img{width:100%;height:100%;object-fit:cover;display:block;grid-area:1/1} .muArt>svg{grid-area:1/1}
.muArt .eq{grid-area:1/1;z-index:1;width:100%;height:100%;display:none;align-items:flex-end;justify-content:center;gap:3px;padding-bottom:12px;box-sizing:border-box;background:rgba(0,0,0,.58)} .muArt .eq i{width:6px;height:3px;background:var(--macc);animation:muEq .9s steps(5) infinite} .muArt .eq i:nth-child(2){animation-delay:-.3s} .muArt .eq i:nth-child(3){animation-delay:-.6s}
:is(.muRow,.muTile).playing .eq{display:flex} .mu:not(.sing) .eq i{animation:none;height:6px}
/* la bibliothèque */
.muLib{flex:1;min-height:210px;display:flex;flex-direction:column}
.muLibHead{display:flex;flex-wrap:wrap;align-items:center;gap:12px;padding:15px 21px 12px} .muLibHead .t{flex:1 1 180px;min-width:0} .muLibHead .t b{display:block;font-size:18px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap} .muLibHead .t span{display:block;color:var(--msub);font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap} .muLibHead .muBtn[hidden]{display:none}
.muFilters{display:flex;gap:12px;min-width:0} .muFilters .muSelect{width:135px;padding:0 6px} .muField{position:relative;flex:0 1 180px} #muShufAll{width:42px;padding:0} .muField svg{position:absolute;left:9px;top:8px;pointer-events:none}
.muFilter,.muSelect,.muDlgIn,.muArtFilter,.muKeyIn{box-sizing:border-box;height:33px;border:0;outline:0;padding:0 12px;font-size:13px;color:var(--mtext);background:var(--mlcd);box-shadow:var(--pit);caret-color:var(--macc)}
.muFilter{width:100%;padding-left:36px} .muFilter::placeholder,.muArtFilter::placeholder,.muDlgIn::placeholder{color:var(--msub)} :is(.muFilter,.muSelect,.muDlgIn,.muArtFilter,.muKeyIn):focus{box-shadow:inset 0 0 0 3px var(--macc),var(--fr)}
.muSelect{cursor:var(--cp,pointer);max-width:100%} .muSelect option{background:var(--mcard2);color:var(--mtext)}
.muList{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;margin:0 12px 12px;position:relative;outline:none;overscroll-behavior:contain;box-shadow:0 -3px 0 var(--mline)}
#muSpacer{position:relative;width:100%}
.muRow{position:absolute;left:0;right:0;top:0;height:57px;display:flex;align-items:center;gap:15px;padding:0 9px 0 12px;box-sizing:border-box;box-shadow:inset 0 -3px 0 color-mix(in srgb,var(--mline) 40%,transparent);cursor:var(--cp,pointer);backface-visibility:hidden}
.muRow .no{width:27px;flex:none;text-align:right;font-size:13px;color:var(--msub)} .muRow.playing .no{color:var(--macc)}
.muRowText{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px} .muRowText b{font-size:15px;font-weight:normal;overflow:hidden;text-overflow:ellipsis;white-space:nowrap} .muRowText span{color:var(--msub);font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.muRowDur{flex:none;min-width:51px;text-align:right;font-style:normal;font-size:14px;color:var(--msub);font-variant-numeric:tabular-nums}
.muRowFav,.muRowDel{width:30px;height:30px;flex:none;display:grid;place-items:center;color:var(--mborder)} .muRowFav.on{color:var(--mheart)} .muRowFav:hover{color:var(--mheart);background:var(--mcard2)} .muRowDel{opacity:0} .muRow:hover .muRowDel,.muTile .muRowDel{opacity:1} .muRowDel:hover{color:var(--mdanger);background:var(--mcard2)}
.muRow:hover{background:color-mix(in srgb,var(--mcard2) 65%,transparent)} .muRow.sel{background:color-mix(in srgb,var(--macc) 18%,var(--mcard));box-shadow:inset 6px 0 0 var(--macc)} .muRow.playing b,.muTile.playing b{color:var(--macc);font-weight:bold} .muRow.missing,.muTile.missing{opacity:.5}
.muRow .doubt{color:var(--mwarn)}
.muTile{position:absolute;left:0;top:0;width:153px;height:237px;box-sizing:border-box;padding:12px;display:flex;flex-direction:column;gap:4px;cursor:var(--cp,pointer)} .muTile:hover{background:color-mix(in srgb,var(--mcard2) 65%,transparent)} .muTile.sel{box-shadow:inset 0 0 0 3px var(--macc)} .muTile .muArt{margin-bottom:7px} .muTile b,.muTile>span{font-size:13px;line-height:17px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap} .muTile>span{color:var(--msub)} .muTile .act{display:flex;align-items:center;margin-top:auto} .muTile .act .muRowDur{flex:1;text-align:left;order:-1} .muTile .act button{width:24px;height:21px}
.muEmpty{display:flex;flex-direction:column;align-items:center;gap:9px;padding:36px 21px;text-align:center;color:var(--msub);font-size:14px} .muEmpty :is(b,span){text-align:center} .muEmpty b{color:var(--mtext);font-size:16px} .muEmpty .muWBtns{justify-content:center}
.mu.mini .muReco,.mu.mini .muTools,.mu.mini .muNowSide,.mu.mini .muSpecBox,.mu.mini .muFilters{display:none} .mu.mini .muNow{grid-template-columns:auto minmax(0,1fr)} .mu.mini .muNow{--nh:138px;--nw:186px}
@media (max-height:760px){.mu .muMain{overflow-y:auto;overscroll-behavior:contain} .mu .muLib{flex:none;height:calc(100% - 24px);min-height:330px} .mu .muList{overscroll-behavior:auto}}
@media (max-width:1100px){.muNow{grid-template-columns:auto minmax(0,1fr);gap:18px} .muNowSide{display:none} .muNow{--nh:192px;--nw:258px} .muSide{width:237px}}
@media (min-width:1500px) and (min-height:840px){.muNow{--nh:240px;--nw:324px}}
/* petite fenêtre : le menu devient une colonne d'icônes, le lecteur tient sur une bande */

/* ---- boutons, menus, fenêtres ---- */
.muBtn{display:inline-flex;align-items:center;justify-content:center;gap:9px;height:36px;padding:0 15px;font-size:13px;white-space:nowrap;color:var(--mtext);background:var(--mcard2);box-shadow:var(--key);text-align:center}
.muBtn:hover:not(:disabled){background:color-mix(in srgb,var(--macc) 26%,var(--mcard2))} .muBtn:active:not(:disabled){transform:translateY(3px);box-shadow:inset 0 3px 0 var(--mlo),var(--fr)}
.muBtn.accent{background:var(--macc);color:var(--on);font-weight:bold;box-shadow:inset 0 3px 0 var(--mahi),inset 0 -3px 0 var(--malo),var(--fr),0 6px 0 rgba(0,0,0,.42)} .muBtn.accent:hover:not(:disabled){background:color-mix(in srgb,var(--macc) 80%,#fff)}
.muBtn.danger{color:var(--mdanger)} .muBtn.danger:hover:not(:disabled){background:var(--mdanger);color:var(--on)} .muBtn.on:not(.accent){box-shadow:inset 0 0 0 3px var(--macc),var(--fr)} .muBtn.on .muIco{--i:var(--mheart)} .muBtn.wide{width:100%} .muBtn.locked{opacity:.5}
.muMenu{position:fixed;z-index:60;min-width:213px;padding:6px;background:var(--mcard2);box-shadow:inset 0 0 0 3px var(--mborder),var(--fr),0 9px 0 rgba(0,0,0,.4);display:flex;flex-direction:column;font-size:14px}
.muMenu button{display:flex;align-items:center;gap:12px;padding:7px 12px;white-space:nowrap;color:var(--mtext)} .muMenu button:hover:not(:disabled){background:var(--macc);color:var(--on)} .muMenu button .muIco{--i:var(--macc)} .muMenu button:hover .muIco{--i:var(--mtext)} .muMenu button i{margin-left:auto;font-style:normal} .muMenu hr{width:auto;border:0;height:3px;background:var(--mline);margin:6px} .muMenu .muMenu{max-height:60vh;overflow-y:auto}
.muLayer{position:absolute;inset:0;pointer-events:none;z-index:20}
.muWin{position:absolute;left:12px;top:12px;max-width:calc(100% - 24px);max-height:calc(100% - 27px);display:flex;flex-direction:column;background:var(--mcard);box-shadow:inset 0 0 0 3px var(--mborder),var(--fr),0 12px 0 rgba(0,0,0,.42);pointer-events:auto;animation:muReveal .18s ease-out}
.muWinBar,.muDlgBar{height:45px;flex:none;display:flex;align-items:center;gap:12px;padding:0 12px 0 15px;margin:3px 3px 0;background:var(--mside);box-shadow:inset 0 -3px 0 var(--macc)} .muWinBar{cursor:move}
:is(.muWinBar,.muDlgBar) b{font-size:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap} :is(.muWinBar,.muDlgBar)::after{content:"";flex:1;order:1;height:9px;background:repeating-linear-gradient(0deg,var(--mline) 0 3px,transparent 3px 6px)} :is(.muWinBar,.muDlgBar) button{order:2;width:30px;height:27px;display:grid;place-items:center;color:var(--mdanger);background:var(--mcard2);box-shadow:inset 0 3px 0 var(--mhi),inset 0 -3px 0 var(--mlo),var(--fr);margin-bottom:3px} :is(.muWinBar,.muDlgBar) button:hover{background:var(--mdanger);color:var(--on)}
.muWinBody{container-type:inline-size;overflow-y:auto;padding:12px 27px 27px;margin:0 3px 3px;user-select:text}
.muWHx{display:none} .muWH{margin:15px 0 9px;color:var(--macc);font-size:17px;font-weight:bold} .muWHead{display:flex;align-items:center;justify-content:space-between;gap:15px;margin-top:12px} .muWHead>span{color:var(--msub);font-size:14px}
.muWSec{display:flex;align-items:center;gap:12px;margin:27px 0 15px;color:var(--macc2);font-size:14px} .muWSec::after{content:"";flex:1;height:3px;background:repeating-linear-gradient(90deg,var(--mline) 0 3px,transparent 3px 6px)}
.muWNote{margin:6px 0;color:var(--msub);font-size:14px;line-height:1.45} .muWNote.ind{padding-left:27px} .muWEnd{display:flex;justify-content:flex-end;align-items:center;gap:15px;margin-top:27px} .muWEnd .muWNote{flex:1}
.muWBtns{display:flex;flex-wrap:wrap;align-items:center;gap:15px;margin:15px 0} .muWBtns>span{color:var(--msub);font-size:14px} .muWBtns .muRange{width:180px}
.muRows{display:flex;flex-direction:column;gap:3px;margin-top:12px} .muWRow{display:flex;align-items:center;gap:15px;padding:9px 15px 9px 9px;background:color-mix(in srgb,var(--mcard2) 45%,transparent)} .muWRow:hover{background:var(--mcard2)} .muWRow>.muArt{flex:none} .muWRow>div:not(.muArt){flex:1;min-width:0;display:flex;flex-direction:column;gap:3px} .muWRow :is(b,span){font-size:14px;font-weight:normal;overflow:hidden;text-overflow:ellipsis;white-space:nowrap} .muWRow span{color:var(--msub);font-size:13px} .muWRow .muBtn span{color:inherit}
.muWThumb{width:80px;height:45px;object-fit:cover;flex:none;box-shadow:var(--fr);margin:3px}
.muCheck{display:flex;align-items:flex-start;gap:15px;margin:12px 0;cursor:var(--cp,pointer);font-size:14px;line-height:1.4} .muCheck small{display:block;color:var(--msub);font-size:13px}
.mu input[type=checkbox]{-webkit-appearance:none;appearance:none;width:39px;height:21px;margin:0;flex:none;cursor:var(--cp,pointer);background:linear-gradient(var(--msub) 0 0) 3px 3px/15px 15px no-repeat var(--mlcd);box-shadow:var(--fr)} .mu input[type=checkbox]:checked{background:linear-gradient(var(--mtext) 0 0) 21px 3px/15px 15px no-repeat var(--macc)} .muCheck input{margin-top:3px!important}
.muOpt{display:grid;grid-template-columns:156px minmax(0,1fr);gap:27px;align-items:start} .muOptNav{position:sticky;top:0;display:flex;flex-direction:column;gap:12px;padding:15px 3px} .muOptTab{height:39px;padding:0 15px;display:flex;align-items:center;font-size:14px;color:var(--msub);background:var(--mcard2);box-shadow:var(--key)} .muOptTab:hover{color:var(--mtext)} .muOptTab.on{background:var(--macc);color:var(--on);font-weight:bold;box-shadow:inset 0 3px 0 var(--mahi),inset 0 -3px 0 var(--malo),var(--fr)}
.muOptPane>.muWSec:first-child,.muOptPane>div:first-child>.muWSec:first-child{margin-top:15px}
@container (max-width:560px){.muOpt{grid-template-columns:1fr;gap:9px} .muOptNav{position:static;flex-direction:row;flex-wrap:wrap}}
.muThemes{display:grid;grid-template-columns:repeat(auto-fill,minmax(156px,1fr));gap:15px;padding:3px} .muTh{padding:3px;box-shadow:var(--fr)} .muTh:hover{transform:translateY(-3px)} .muTh.on{box-shadow:inset 0 0 0 3px var(--macc),var(--fr)} .muTh.locked{opacity:.6}
.muTh .pv{position:relative;height:88px;overflow:hidden} .muTh .pv canvas{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;object-fit:cover} .muTh .pv i{position:absolute;display:block} .muTh .pv u{display:block;height:3px;margin-bottom:3px} .muTh .sd{left:0;top:0;bottom:0;width:21px;padding:6px 3px} .muTh .dk{right:6px;bottom:6px;width:48px;padding:6px 6px 3px;border:3px solid} .muTh .pv .lk{position:absolute;inset:0;display:grid;place-items:center;background:#0008;color:#fff}
.muTh .nm{display:flex;justify-content:space-between;align-items:center;gap:6px;padding:7px 9px;font-size:13px} .muTh .nm b{font-weight:normal} .muTh .nm span{display:flex;gap:3px} .muTh .nm span u{width:9px;height:9px} .muTh .nm em{font-style:normal;font-size:12px}
.muBands{display:flex;gap:6px;padding:15px 12px;background:var(--mlcd);box-shadow:var(--pit)} .muBand{flex:1;display:flex;flex-direction:column;align-items:center;gap:9px} .muBand :is(span,b){font-size:12px;font-weight:normal;color:var(--msub)} .muBand span{color:var(--macc)}
.muBand input{-webkit-appearance:none;appearance:none;writing-mode:vertical-lr;direction:rtl;width:24px;height:120px;background:transparent;cursor:var(--cp,pointer)} .muBand input::-webkit-slider-runnable-track{width:6px;margin:0 9px;background:repeating-linear-gradient(0deg,var(--mcard2) 0 6px,transparent 6px 9px)} .muBand input::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:12px;margin-left:-9px;background:var(--mtext);box-shadow:inset 0 -3px 0 rgba(0,0,0,.35),0 0 0 3px var(--mk)}
.muKeyRow{display:flex;align-items:center;justify-content:space-between;gap:15px;margin:12px 0;font-size:14px} .muKeyIn{width:210px;text-align:center;color:var(--macc);cursor:var(--cp,pointer)}
.muLevel{height:12px;margin:12px 3px;background:var(--mlcd);box-shadow:var(--fr)} .muLevel i{display:block;height:100%;background:repeating-linear-gradient(90deg,var(--mwarn) 0 6px,color-mix(in srgb,var(--mwarn) 55%,#000) 6px 9px)}
.muSoon{display:grid;grid-template-columns:repeat(auto-fill,minmax(189px,1fr));gap:6px;margin:15px 0} .muSoon div{display:flex;gap:12px;padding:8px 12px;background:color-mix(in srgb,var(--mcard2) 50%,transparent);color:var(--msub);font-size:13px} .muSoon b{color:var(--mwarn);min-width:54px;font-weight:normal}
.muDecks{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin:12px 0} .muDecks>.muSmall{width:54px} .muSw{width:12px;height:12px;box-shadow:0 0 0 3px var(--mk)}
.muStats{display:grid;grid-template-columns:repeat(auto-fill,minmax(189px,1fr));gap:15px;padding:3px} .muStat{display:flex;flex-direction:column;gap:4px;padding:15px;background:var(--mlcd);background-image:repeating-linear-gradient(0deg,rgba(255,255,255,.028) 0 3px,transparent 3px 6px);box-shadow:var(--pit)} .muStat b{font-size:21px} .muStat span{color:var(--msub);font-size:13px}
.muChart{display:flex;align-items:flex-end;gap:6px;height:117px;padding:9px 12px 0;background:var(--mlcd);box-shadow:var(--pit)} .muChart>div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:6px;height:100%} .muChart i{display:block;width:100%;max-width:27px;box-shadow:inset 0 3px 0 rgba(255,255,255,.35),inset -3px 0 0 rgba(0,0,0,.22)} .muChart span{color:var(--msub);font-size:12px;padding-bottom:6px}
.muBarRow{display:grid;grid-template-columns:27px 1fr auto;align-items:center;gap:12px;margin:9px 0;font-size:14px} .muBarRow>b{color:var(--msub);font-weight:normal} .muBarRow>div{min-width:0;display:flex;flex-direction:column;gap:5px} .muBarRow span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap} .muBarRow>div>i{display:block;height:9px;background:var(--mlcd)} .muBarRow>div>i>i{display:block;height:100%;box-shadow:inset 0 3px 0 rgba(255,255,255,.3)} .muBarRow em{font-style:normal;color:var(--macc2);font-size:13px}
.muRecent{display:flex;justify-content:space-between;gap:15px;padding:9px 0;font-size:14px;box-shadow:inset 0 -3px 0 color-mix(in srgb,var(--mline) 35%,transparent)} .muRecent span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap} .muRecent em{font-style:normal;color:var(--msub);flex:none} .muRecent.total em{color:var(--macc)}
.muAchCount{color:var(--mwarn);font-size:17px} .muAchs{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:15px;padding:12px 3px} .muAch{display:flex;align-items:center;gap:15px;padding:12px;background:var(--mlcd);box-shadow:var(--pit)} .muAch.on{background:color-mix(in srgb,var(--mwarn) 14%,var(--mcard))} .muAch>.ic{width:42px;height:42px;display:grid;place-items:center;flex:none;background:var(--mcard);box-shadow:var(--fr);color:var(--msub)} .muAch.on>.ic{background:color-mix(in srgb,var(--mwarn) 30%,var(--mcard2))} .muAch b{font-size:14px;color:var(--msub);font-weight:normal} .muAch.on b{color:var(--mwarn)} .muAch p{margin:3px 0 0;font-size:13px;line-height:1.35;color:var(--msub)} .muAch em{font-style:normal;color:var(--msub);font-size:12px}
.muTrashList{display:flex;flex-direction:column;gap:3px;margin:12px 0} div.muCheck{display:block;cursor:auto;padding:12px 15px;background:var(--mlcd);box-shadow:var(--pit);margin:15px 3px} div.muCheck pre,.muLogs{margin:6px 0 0;white-space:pre-wrap;word-break:break-word;font:13px/1.5 'Pixelify Clair',monospace;color:var(--msub)} .muLogs{background:var(--mlcd);box-shadow:var(--pit);padding:12px;max-height:420px;overflow-y:auto}
.muArtHead{display:flex;align-items:center;gap:18px;margin:15px 3px} .muArtHead :is(.ic,.ph){width:72px;height:72px;flex:none;display:grid;place-items:center;object-fit:cover;background:var(--macc);color:var(--on);font-size:30px;box-shadow:var(--fr),0 6px 0 rgba(0,0,0,.4)} .muArtHead b{display:block;font-size:20px} .muArtHead p{margin:6px 0 0}
.muArtTools{display:flex;flex-wrap:wrap;gap:15px;margin:15px 3px} .muArtFilter{flex:1;min-width:150px;height:36px}
.muArtList{display:flex;flex-direction:column;max-height:44vh;overflow-y:auto;background:color-mix(in srgb,var(--mlcd) 60%,transparent);box-shadow:var(--pit)} .muArtRow{flex:none;display:grid;grid-template-columns:39px minmax(0,1fr) auto auto;align-items:center;gap:15px;min-height:51px;padding:3px 15px;box-sizing:border-box;cursor:var(--cp,pointer);box-shadow:inset 0 -3px 0 color-mix(in srgb,var(--mline) 35%,transparent)} .muArtRow:hover{background:color-mix(in srgb,var(--mcard2) 70%,transparent)} .muArtRow.on{background:color-mix(in srgb,var(--macc) 14%,transparent)} .muArtRow b{display:block;font-size:14px;font-weight:normal;overflow:hidden;text-overflow:ellipsis;white-space:nowrap} .muArtRow small{display:block;color:var(--msub);font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap} .muArtRow .d{color:var(--msub);font-size:13px} .muTag{font-size:12px;color:var(--msub)} .muTag.ok{color:var(--macc2)} .muTag.doute{color:var(--mwarn)} .muTag.non{color:var(--mdanger)}
/* importer */
.muDrop{display:flex;flex-direction:column;gap:12px;padding:15px;margin:15px 3px;background:var(--mlcd);box-shadow:inset 0 0 0 3px var(--mline),var(--fr)} .muDrop.over{box-shadow:inset 0 0 0 3px var(--macc2),var(--fr)} .muDrop textarea{box-sizing:border-box;width:100%;height:78px;resize:vertical;border:0;outline:0;background:transparent;color:var(--mtext);font:inherit;font-size:14px;line-height:1.5;user-select:text} .muDrop textarea::placeholder{color:var(--msub)}
.muSrcs{display:flex;flex-wrap:wrap;gap:6px 18px;color:var(--msub);font-size:13px} .muDrop.lu textarea{height:27px;min-height:27px} .muDrop.lu .muSrcs{display:none} .muFoot{position:sticky;bottom:-18px;z-index:2;margin:0 -3px;padding:3px 3px 15px;background:var(--mcard);box-shadow:0 -3px 0 var(--mline)} .muFoot .muSelect{max-width:260px} .muFoot .muTo{margin:12px 3px 0} .muFoot .muTo .muBtn{margin-left:auto} .muImpBar{height:12px;margin:12px 3px 0;background:var(--mlcd);box-shadow:var(--fr)} .muImpBar i{display:block;height:100%;width:0;background:repeating-linear-gradient(90deg,var(--macc2) 0 6px,color-mix(in srgb,var(--macc2) 55%,#000) 6px 9px)} .muTo{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin:15px 3px;font-size:14px}
.muShade{position:absolute;inset:0;z-index:40;background:rgba(3,4,10,.62);display:grid;place-items:center} .muDlg{width:450px;max-width:calc(100% - 36px);background:var(--mcard);box-shadow:inset 0 0 0 3px var(--mborder),var(--fr),0 12px 0 rgba(0,0,0,.42);animation:muReveal .15s ease-out}
.muDlgCard{padding:18px 24px 27px;display:flex;flex-direction:column;gap:9px} .muDlgTitle{display:none} .muDlgTitle.small{display:block;font-size:15px} .muDlgCard p{margin:0;color:var(--msub);font-size:14px;line-height:1.45} .muDlgIn{width:100%;height:39px;font-size:15px;user-select:text} .muDlgBtns{display:flex;justify-content:flex-end;gap:15px;margin-top:15px} .muDlgMsg{margin:0;white-space:pre-wrap;word-break:break-word;font:14px/1.5 var(--mfont,'Pixelify Clair'),monospace;max-height:50vh;overflow:auto;user-select:text}
.muMode{display:flex;flex-direction:column;gap:6px;padding:15px;margin-top:9px;background:var(--mcard2);box-shadow:var(--key)} .muMode:hover{background:color-mix(in srgb,var(--macc) 24%,var(--mcard2))} .muMode b{color:var(--macc);font-size:15px} .muMode.alt b{color:var(--macc2)} .muMode span{color:var(--msub);font-size:13px;line-height:1.4}
.muWrapBox{display:flex;justify-content:center;margin:12px 3px} .muWrap{width:100%;max-width:480px;image-rendering:pixelated;box-shadow:var(--fr)} .muWrapSel{margin-left:auto}

/* ---- le petit lecteur flottant : en bande, en carré ou en pastille ---- */
.muMini{position:fixed;z-index:32;left:0;top:0;display:none;box-sizing:border-box;padding:12px;color:var(--mtext);background:var(--mcard);font:14px var(--mfont,'Pixelify Clair'),'Cascadia Mono',monospace;cursor:var(--cg,grab);touch-action:none;user-select:none;box-shadow:inset 0 0 0 3px var(--mline),inset 0 6px 0 0 var(--macc)}
/* mini:début */
.muMini.on{display:grid} .muMini.drag{cursor:var(--cgg,grabbing)} #mmAmb{position:absolute;inset:3px;width:calc(100% - 6px);height:calc(100% - 6px);z-index:0;image-rendering:pixelated;pointer-events:none;display:none} .muMini.amb #mmAmb{display:block} .muMini>:not(#mmAmb){position:relative;z-index:1}
#mmDisc{display:block} .mmBody{min-width:0;display:flex;flex-direction:column;gap:6px} .mmTxt{min-width:0} #mmTitle{display:block;font-size:15px;line-height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis} #mmArtist{display:block;font-size:13px;line-height:18px;color:var(--msub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmTop{position:absolute!important;right:9px;top:12px;z-index:3!important;display:none;gap:3px;padding:3px;background:var(--mcard)} .muMini:hover .mmTop{display:flex}
.mmBar{display:flex;align-items:center;gap:9px} #mmSeek{flex:1;height:9px;background:var(--mlcd);box-shadow:var(--fr);cursor:var(--cp,pointer)} #mmSeek i{display:block;height:100%;width:0;background:repeating-linear-gradient(90deg,var(--macc) 0 6px,var(--mahi) 6px 9px)} #mmTime{font-size:12px;color:var(--msub);white-space:nowrap}
.mmCtl{display:flex;align-items:center;gap:9px;padding:3px} .mmBtn{all:unset;box-sizing:border-box;cursor:var(--cp,pointer);width:33px;height:27px;display:grid;place-items:center;background:var(--mcard2);box-shadow:inset 0 3px 0 var(--mhi),inset 0 -3px 0 var(--mlo),var(--fr)} .mmBtn:hover{background:color-mix(in srgb,var(--macc) 28%,var(--mcard2))} .mmBtn:active{transform:translateY(3px)} .mmBtn svg{display:block} .mmTop .mmBtn{width:24px;height:21px;box-shadow:none} #mmClose:hover{background:var(--mdanger);color:var(--on)}
#mmPlay{width:45px;color:var(--on);background:var(--macc);box-shadow:inset 0 3px 0 var(--mahi),inset 0 -3px 0 var(--malo),var(--fr)} #mmFav.on{color:var(--mheart)} #mmVol{margin-left:auto;font-size:12px;color:var(--msub)}
.mmSpecBox{height:24px;overflow:hidden} .mmSpecBox.sup{height:39px} #mmSpec{display:block;image-rendering:pixelated}
/* mini:fin */
.muMini.bande{width:450px;grid-template-columns:auto 1fr;gap:15px;align-items:center} .muMini.bande #mmDisc{width:102px;height:102px} .muMini.bande.deck #mmDisc{width:138px}
.muMini.carre{width:216px;gap:7px;padding:12px 12px 9px} .muMini.carre #mmDisc{width:192px;height:93px} .muMini.carre .mmCtl{justify-content:center} .muMini.carre :is(#mmVol,#mmTime,.mmSpecBox){display:none}
.muMini.pastille{width:300px;grid-template-columns:auto 1fr;gap:12px;align-items:center;padding:12px 12px 9px} .muMini.pastille #mmDisc{width:42px;height:42px} .muMini.pastille .mmBody{flex-direction:row;align-items:center} .muMini.pastille .mmTxt{flex:1} .muMini.pastille :is(.mmSpecBox,.mmBar,#mmVol,#mmPrev,#mmFav,#mmTitle+br){display:none} .muMini.pastille .mmTop{top:9px;right:105px}
body.vfs .muMini{display:none}
body.mmFloat>*:not(.muMini){display:none!important} body.mmFloat{overflow:hidden;background:transparent!important} body.mmFloat .muMini{left:0!important;top:0!important}

/* ---- le décor de chaque thème (derrière l'ambiance animée) et la matière de ses cadres ---- */
.mu[data-ms=nova]{background:radial-gradient(circle,#ffffff12 0 1px,transparent 1.5px) 0 0/48px 48px,var(--mbg)}
.mu[data-ms=onyx]{background:linear-gradient(90deg,#ffffff07 3px,transparent 3px) 0 0/42px 42px,linear-gradient(#ffffff07 3px,transparent 3px) 0 0/42px 42px,var(--mbg)}
.mu[data-ms=grenat]{background:linear-gradient(160deg,color-mix(in srgb,var(--macc) 10%,var(--mbg)),var(--mbg) 55%)}
.mu[data-ms=aube]{background:linear-gradient(180deg,var(--mbg) 30%,color-mix(in srgb,var(--macc) 22%,var(--mbg)) 100%)}
.mu[data-ms=ambre]{background:repeating-linear-gradient(45deg,transparent 0 21px,color-mix(in srgb,var(--macc) 6%,transparent) 21px 24px),var(--mbg)}
.mu[data-ms=abyme]{background:linear-gradient(180deg,var(--mbg),color-mix(in srgb,var(--mbg) 70%,#000)),var(--mbg)}
.mu[data-ms=sakura]{background:radial-gradient(circle at 15% 25%,color-mix(in srgb,var(--macc) 14%,transparent) 0 3px,transparent 4px) 0 0/90px 90px,var(--mbg)}
.mu[data-ms=crepuscule]{background:linear-gradient(180deg,var(--mbg) 0 40%,color-mix(in srgb,var(--macc2) 12%,var(--mbg)) 40% 60%,color-mix(in srgb,var(--macc) 18%,var(--mbg)) 60% 80%,color-mix(in srgb,var(--mdanger) 18%,var(--mbg)) 80%)}
.mu[data-ms=menthe]{background:repeating-linear-gradient(-45deg,transparent 0 9px,color-mix(in srgb,var(--macc) 5%,transparent) 9px 12px),var(--mbg)}
.mu[data-ms=rubis]{background:conic-gradient(from 45deg at 50% 50%,color-mix(in srgb,var(--macc) 7%,transparent) 25%,transparent 0 50%,color-mix(in srgb,var(--macc) 7%,transparent) 0 75%,transparent 0) 0 0/60px 60px,var(--mbg)}
.mu[data-ms=glacier]{background:radial-gradient(circle,#fff6 0 1px,transparent 1.5px) 0 0/33px 33px,var(--mbg)}
.mu[data-ms=cuivre]{background:repeating-linear-gradient(90deg,#ffffff06 0 3px,transparent 3px 9px),var(--mbg)}
.mu[data-ms=lavande]{background:radial-gradient(60% 50% at 20% 20%,color-mix(in srgb,var(--macc) 14%,transparent),transparent),var(--mbg)}
.mu[data-ms=foret]{background:radial-gradient(ellipse 18px 9px at 50% 50%,color-mix(in srgb,var(--macc) 9%,transparent) 60%,transparent 62%) 0 0/70px 50px,var(--mbg)}
.mu[data-ms=ocean]{background:repeating-radial-gradient(circle at 50% 120%,transparent 0 27px,color-mix(in srgb,var(--macc) 7%,transparent) 27px 30px),var(--mbg)}
.mu[data-ms=soleil]{background:repeating-conic-gradient(from 0deg at 100% 0%,color-mix(in srgb,var(--macc) 6%,transparent) 0 4deg,transparent 4deg 12deg),var(--mbg)}
.mu[data-ms=cyber]{background:linear-gradient(color-mix(in srgb,var(--macc) 9%,transparent) 3px,transparent 3px) 0 0/100% 30px,var(--mbg);--mline:color-mix(in srgb,var(--macc) 38%,var(--mcard))}
.mu[data-ms=neon]{background:linear-gradient(0deg,color-mix(in srgb,var(--macc) 9%,transparent),transparent 45%),var(--mbg)}
/* Deluxe (niveau 50) : noir laqué et filet d'or, avec une plus grande platine */
.mu.lux{--gd:#c9a25a;--gl:#f6dfa0;--gk:#6b5227;--ink:#0b0a0d;--mborder:#4a3b20;--mline:#2a2318}
.mu.lux .muTop{background:var(--ink);box-shadow:inset 0 -3px 0 var(--gd),0 3px 0 var(--mk)} .mu.lux .muLogo em{color:var(--gl)} .mu.lux .muLogo small{display:block;padding:3px 6px;font:12px 'Pixelify Clair',monospace;color:var(--gl);text-shadow:none;box-shadow:inset 0 0 0 3px var(--gk)}
.mu.lux .muTools{background:var(--ink)} .mu.lux .muSide{background:var(--ink);box-shadow:inset -3px 0 0 var(--gk)} .mu.lux .muPlBtn.on{background:#1b1720;box-shadow:inset 3px 0 0 var(--gl),inset 0 0 0 3px var(--gk)}
.mu.lux .muCard{background:color-mix(in srgb,var(--ink) 82%,transparent);box-shadow:0 0 0 3px var(--ink),0 9px 0 rgba(0,0,0,.4)} .mu.lux.amb .muCard{background:color-mix(in srgb,var(--ink) 82%,transparent)} .mu.lux.amb .muCard.muNow{background:color-mix(in srgb,var(--ink) 50%,transparent)} .mu.lux .muWin::before{--s:linear-gradient(var(--gl) 0 0)}
.mu.lux .muCard::before{inset:0;background:none;border:27px solid transparent;border-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='21' height='21' shape-rendering='crispEdges'%3E%3Cpath fill='%236b5227' d='M6 2h9v1h-9zM6 3h1v1h-1zM14 3h1v1h-1zM6 4h1v1h-1zM14 4h1v1h-1zM6 5h1v1h-1zM14 5h1v1h-1zM2 6h5v1h-5zM14 6h5v1h-5zM2 7h1v1h-1zM18 7h1v1h-1zM2 8h1v1h-1zM18 8h1v1h-1zM2 9h1v1h-1zM18 9h1v1h-1zM2 10h1v1h-1zM18 10h1v1h-1zM2 11h1v1h-1zM18 11h1v1h-1zM2 12h1v1h-1zM18 12h1v1h-1zM2 13h1v1h-1zM18 13h1v1h-1zM2 14h5v1h-5zM14 14h5v1h-5zM6 15h1v1h-1zM14 15h1v1h-1zM6 16h1v1h-1zM14 16h1v1h-1zM6 17h1v1h-1zM14 17h1v1h-1zM6 18h9v1h-9z'/%3E%3Cpath fill='%23c9a25a' d='M4 0h13v1h-13zM4 1h1v1h-1zM16 1h1v1h-1zM4 2h1v1h-1zM16 2h1v1h-1zM4 3h1v1h-1zM16 3h1v1h-1zM0 4h5v1h-5zM16 4h5v1h-5zM0 5h1v1h-1zM20 5h1v1h-1zM0 6h1v1h-1zM20 6h1v1h-1zM0 7h1v1h-1zM20 7h1v1h-1zM0 8h1v1h-1zM20 8h1v1h-1zM0 9h1v1h-1zM20 9h1v1h-1zM0 10h1v1h-1zM20 10h1v1h-1zM0 11h1v1h-1zM20 11h1v1h-1zM0 12h1v1h-1zM20 12h1v1h-1zM0 13h1v1h-1zM20 13h1v1h-1zM0 14h1v1h-1zM20 14h1v1h-1zM0 15h1v1h-1zM20 15h1v1h-1zM0 16h5v1h-5zM16 16h5v1h-5zM4 17h1v1h-1zM16 17h1v1h-1zM4 18h1v1h-1zM16 18h1v1h-1zM4 19h1v1h-1zM16 19h1v1h-1zM4 20h13v1h-13z'/%3E%3Cpath fill='%23f6dfa0' d='M1 1h2v1h-2zM18 1h2v1h-2zM1 2h2v1h-2zM18 2h2v1h-2zM1 18h2v1h-2zM18 18h2v1h-2zM1 19h2v1h-2zM18 19h2v1h-2z'/%3E%3C/svg%3E") 9/27px stretch;image-rendering:pixelated}
.mu.lux .muTop::after{content:'';position:absolute;left:0;bottom:0;width:150px;height:3px;background:linear-gradient(90deg,transparent,#fffbe8 70%,transparent);animation:muGlint 9s linear infinite} @keyframes muGlint{0%{transform:translateX(-150px)}28%,to{transform:translateX(100vw)}}
.mu.lux .muNow{padding:21px 27px 24px} .mu.lux .muReco{padding:15px 27px} .mu.lux .muLib{padding:6px 9px 12px}
.mu.lux :is(.muTitle,.muLibHead .t b){color:var(--gl)}
.mu.lux :is(.muLcd,.muScreen,.muCurve){box-shadow:0 0 0 3px var(--gk)} .mu.lux .muLcd{margin:3px}
.mu.lux :is(.muKey,.muSq){background:#17141a;color:var(--gl);box-shadow:inset 0 0 0 3px var(--gk),0 6px 0 rgba(0,0,0,.4)} .mu.lux :is(.muKey,.muSq):hover{background:#241f28}
.mu.lux .muPlay{background:linear-gradient(var(--gl) 0 3px,var(--gd) 3px calc(100% - 6px),var(--gk) calc(100% - 6px));color:#1a1408;box-shadow:0 0 0 3px var(--ink),0 6px 0 3px rgba(0,0,0,.4)} .mu.lux .muPlay:hover{filter:brightness(1.1)} .mu.lux .muRange::-webkit-slider-thumb{background:var(--gl)}
@media (min-width:1300px){.mu.lux .muNow{--nh:246px;--nw:330px}} @media (min-width:1500px) and (min-height:900px){.mu.lux .muNow{--nh:282px;--nw:378px}} @media (max-height:900px){.mu.lux .muNow{--nh:219px;--nw:294px}} @media (max-height:760px){.mu.lux .muNow{--nh:192px;--nw:258px}}
/* ---------- téléphone : quatre boutons en bas, le morceau en cours juste au-dessus, le lecteur en plein écran. Même style, pensé pour le pouce ---------- */
.mu.tel{--bas:60px;--bande:63px;font-size:15px;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.mu.tel ::-webkit-scrollbar{width:0;height:0}
.tel .muTop,.tel .muTools,.tel .muNowSide,.tel .muFind,.tel .muRowDel,.tel .muRowDur,.tel .muPgHead .muPgBack[hidden]{display:none!important}
.tel .muBody{padding-bottom:var(--bas)} .tel.joue .muBody{padding-bottom:calc(var(--bas) + var(--bande))}
.tel .muSide{width:100%;display:block;overflow-y:auto;overscroll-behavior:contain;box-shadow:none;background-color:color-mix(in srgb,var(--mside) 72%,transparent);padding-bottom:12px}
.mu.tel .muMain{overflow:hidden} .tel .muMain{padding:0;gap:0;display:none} .tel[data-pg=liste] .muSide{display:none} .tel[data-pg=liste] .muMain{display:flex}
.tel .muLib,.tel .muPage{animation:none;margin:0;box-shadow:none;min-height:0!important;height:auto!important;flex:1!important} .tel :is(.muLib,.muPage)::before{display:none}
/* l'accueil */
.tel .muReco{display:grid!important;grid-template-columns:minmax(0,1fr);gap:15px;margin:15px 12px 9px;padding:15px;animation:none}
.tel .muRec1{display:grid;grid-template-columns:60px minmax(0,1fr) repeat(3,45px);gap:12px 9px} .tel .muRecoText{grid-column:2/-1} .tel #muReco{-webkit-line-clamp:2}
.tel .muRec1 .muBtn{height:45px;padding:0} .tel .muRec1 .muBtn:first-of-type{grid-column:1/3;background:var(--macc);color:var(--on);box-shadow:inset 0 3px 0 var(--mahi),inset 0 -3px 0 var(--malo),var(--fr),0 6px 0 rgba(0,0,0,.42)} .tel .muRec1 .muBtn:nth-of-type(3){grid-column:4/6}
.tel #muRecoAll{padding:9px 0 3px;margin:-9px 0 0 auto}
.tel .muMixes{display:flex!important;gap:15px;margin:0 -15px;padding:3px 15px 9px;overflow-x:auto;overscroll-behavior-x:contain} .tel .muMixes .muTape{display:block!important;flex:none;width:108px} .tel .muTape canvas{width:108px;height:67px}
.tel .muHead{padding:15px 15px 9px} .tel .muHead button{width:45px;height:39px}
.tel #muPlaylists{overflow:visible;padding:3px 9px} .tel .muPlBtn{height:63px} .tel .muPlBtn .more{display:grid;width:45px;height:51px} .tel .muPlBtn b{font-size:15px} .tel .muPlBtn em{font-size:13px}
.tel :is(.muPlBtn,.muRow,.muTile,.muWRow,.muTape,.muAlb):active{background:color-mix(in srgb,var(--mcard2) 80%,transparent)}
/* une liste */
.tel .muLibHead{padding:9px 12px;gap:9px 12px;background:var(--mside);box-shadow:inset 0 -3px 0 var(--mline)} .tel .muLibHead .t{flex:1 1 0;order:0} .muRet{width:45px;height:45px;flex:none;display:grid;place-items:center;color:var(--macc)}
.tel .muLibHead .muBtn{height:45px;padding:0 15px;order:1} .tel #muShufAll{width:48px;padding:0} .tel #muPlayAll span{display:none} .tel #muPlayAll{width:57px;padding:0} .tel :is(#muKeep,#muWkBtn){order:4;flex:1}
.muLoupe{width:45px;height:45px;flex:none;display:grid;place-items:center;color:var(--msub);order:1} .cherche .muLoupe{color:var(--macc)}
.tel .muFilters{display:none;order:3;flex:1 1 100%;flex-wrap:wrap;gap:9px} .tel.cherche .muFilters{display:flex} .tel .muField{flex:1 1 100%} .tel .muFilters .muSelect{flex:1;width:0} .tel :is(.muFilter,.muSelect,.muDlgIn,.muArtFilter){height:45px;font-size:16px} .tel .muSelect{font-size:14px} .tel .muField svg{top:14px}
.tel .muList{margin:0;box-shadow:none;background:color-mix(in srgb,var(--mcard) 78%,transparent)}
.tel .muRow{height:63px;gap:12px;padding:0 3px 0 12px} .tel .muRow .no{display:none} .tel .muRowFav{width:42px;height:51px} .muRowMore{width:42px;height:51px;flex:none;display:grid;place-items:center;color:var(--msub)} .tel .muRow+.muRow{box-shadow:inset 0 -3px 0 color-mix(in srgb,var(--mline) 40%,transparent)}
.tel .muRow.sel:not(.playing){background:none;box-shadow:inset 0 -3px 0 color-mix(in srgb,var(--mline) 40%,transparent)} .tel .muRow.playing{background:color-mix(in srgb,var(--macc) 15%,transparent);box-shadow:inset 6px 0 0 var(--macc)}
.tel.choix .muRow.sel{background:color-mix(in srgb,var(--macc) 24%,var(--mcard));box-shadow:inset 6px 0 0 var(--macc2)}
.tel .muTile .act .muRowFav{width:39px;height:39px} .tel .muTile .act .muRowMore{width:39px;height:39px} .muChoix{display:none;align-items:center;gap:12px;padding:9px 12px;background:var(--macc);color:var(--on);font-weight:bold} .muChoix span{flex:1} .choix .muChoix{display:flex} .tel .muChoix .muBtn{height:45px}
.muDrag .muRow.sel{opacity:.55}
/* pages d'artiste et d'album */
.tel .muPgHead{display:grid;grid-template-columns:45px 84px minmax(0,1fr);gap:12px;padding:12px;background:var(--mside)} .tel .muPgBack{width:45px;height:45px;background:none;box-shadow:none;color:var(--macc)} .tel .muPgHead .t b{white-space:normal;font-size:20px} .tel .muPgHead .muWBtns{grid-column:1/-1;justify-content:stretch;gap:12px} .tel .muPgHead .muWBtns .muBtn{flex:1 1 auto} .tel .muPgHead>.muWNote{grid-column:2/-1;align-self:center}
.tel .muPgRows{grid-template-columns:minmax(0,1fr)} .tel .muPgBody{padding:3px 12px 18px;background:color-mix(in srgb,var(--mcard) 84%,transparent)} .tel .muAlbs{grid-template-columns:repeat(auto-fill,minmax(105px,1fr))}
.tel .muBtn{min-height:45px} .tel .muWRow{gap:12px;padding:6px 3px 6px 6px} .tel .muWRow .muBtn{flex:none} .tel .muWRow .muBtn[title]{width:45px;padding:0} .tel .muWRow .muBtn[title]:not(.accent){background:none;box-shadow:none;width:39px} .tel .muWRow>div:not(.muArt)>b{white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2} .tel .muWRow .muTag{display:none}
/* les boutons du bas */
.muTabs{position:absolute;left:0;right:0;bottom:0;height:var(--bas);z-index:22;display:grid;grid-template-columns:repeat(4,1fr);background:var(--mside);box-shadow:inset 0 3px 0 var(--mline),0 -3px 0 var(--mk)}
.muTabs button{text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;font-size:12px;color:var(--msub)} .muTabs .muIco{--i:var(--msub)} .muTabs button.on{color:var(--mtext);box-shadow:inset 0 6px 0 var(--macc)} .muTabs button.on .muIco{--i:var(--macc)} .muTabs button:active{background:var(--mcard)}
/* le morceau en cours */
.muBande{position:absolute;left:0;right:0;bottom:var(--bas);height:var(--bande);z-index:21;display:none;align-items:center;gap:12px;padding:0 9px 0 12px;box-sizing:border-box;background:var(--mcard);box-shadow:inset 0 3px 0 var(--mline),0 -3px 0 var(--mk);touch-action:none}
.joue .muBande{display:flex} .muBande>div:not(.muArt){flex:1;min-width:0;display:flex;flex-direction:column;gap:3px} .muBande :is(b,span){font-size:14px;font-weight:normal;overflow:hidden;text-overflow:ellipsis;white-space:nowrap} .muBande div>span{font-size:13px;color:var(--msub)} .muBande .muArt{box-shadow:var(--fr)}
.muBande button{width:48px;height:48px;flex:none;display:grid;place-items:center;color:var(--mtext)} .muBande button:active{color:var(--macc)} .muBande>i{position:absolute;left:0;top:0;height:3px;width:100%;transform-origin:0 0;transform:scaleX(0);background:var(--macc)}
/* le lecteur en plein écran */
.tel .muNow{position:absolute;inset:0;z-index:23;display:none;flex-direction:column;gap:0;padding:0 15px 15px;margin:0;animation:muMonte .18s steps(6);box-shadow:none;background:color-mix(in srgb,var(--mbg) 66%,transparent)!important;overflow:hidden} .tel .muNow::before{display:none}
@keyframes muMonte{from{transform:translateY(60%)}}
.tel.lect .muNow{display:flex} .tel.lect :is(.muBody,.muBande,.muTabs){visibility:hidden}
.muHaut{flex:none;display:flex;align-items:center;gap:6px;height:54px;margin:0 -9px;touch-action:none} .muHaut span{flex:1;text-align:center;font-size:13px;color:var(--msub);overflow:hidden;text-overflow:ellipsis;white-space:nowrap} .muHaut button{width:48px;height:48px;display:grid;place-items:center;color:var(--mtext)}
.tel .muCoverWrap{flex:1 1 0;min-height:0;width:auto;height:auto;display:grid;place-items:center;margin:3px 0 18px;touch-action:none} .tel .muCoverWrap canvas{width:var(--cw,300px);height:var(--ch,222px)}
.tel .muInfo{display:contents} .tel .muLcd{flex:none;margin:3px;padding:15px 15px 12px} .tel #muFrom,.tel .muKickRow{display:none} .tel .muTitle{margin:0;font-size:20px} .tel .muArtist{height:27px;line-height:27px;font-size:15px} .tel .muSpecBox{flex:none;height:clamp(48px,12vh,96px);margin:9px 0 3px} .tel .muSeekRow{gap:9px;font-size:13px} .tel .muProgress{height:36px;touch-action:none}
.tel .muControls{flex:none;justify-content:space-between;gap:6px;padding:21px 0 9px} .tel .muControls::before,.tel .muControls::after{display:none} .tel .muControls .muKey{width:51px;height:51px} .tel .muControls :is(#muPrev,#muNext){width:66px;height:57px} .tel .muControls .muPlay{width:93px;height:63px}
.muActes{flex:none;display:grid;grid-template-columns:repeat(4,1fr);gap:3px;margin-top:9px} .tel .muActes button{all:unset;box-sizing:border-box;height:54px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;font-size:12px;color:var(--msub);background:none;box-shadow:none!important} .tel .muActes button:active{background:var(--mcard)} .tel .muActes button.on{color:var(--mtext)}
.tel #muFav.on .muIco{--i:var(--mheart)}
/* les feuilles du bas */
.muVoile{position:absolute;inset:0;z-index:60;background:rgba(3,4,10,.62);display:flex;align-items:flex-end} .muFeuille{width:100%;max-height:82%;display:flex;flex-direction:column;background:var(--mcard);box-shadow:inset 0 3px 0 var(--macc),0 -3px 0 var(--mk);animation:muMonte .15s steps(5)}
.muPoignee{flex:none;padding:12px 18px 9px;touch-action:none} .muPoignee::before{content:"";display:block;width:48px;height:6px;margin:0 auto 12px;background:var(--mborder)} .muPoignee b{display:block;font-size:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap} .muPoignee span{display:block;margin-top:3px;font-size:13px;color:var(--msub);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.muChoixL{overflow-y:auto;overscroll-behavior:contain;padding:3px 9px 15px} .muChoixL button{display:flex;align-items:center;gap:15px;width:100%;min-height:51px;padding:6px 12px;font-size:15px} .muChoixL button:active{background:var(--mcard2)} .muChoixL button>span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis} .muChoixL button>i{font-style:normal;color:var(--msub)} .muChoixL hr{height:3px;border:0;margin:6px 12px;background:var(--mline)} .muChoixL .muIco{--i:var(--macc)}
.muGrille{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;padding:9px 9px 6px} .tel .muGrille button{flex-direction:column;justify-content:center;gap:9px;height:81px;font-size:13px;padding:0;background:var(--mcard2);box-shadow:var(--key)} .muGrille button>span{flex:none}
.muDit{position:absolute;left:50%;bottom:calc(var(--bas) + var(--bande) + 15px);z-index:70;max-width:calc(100% - 30px);transform:translateX(-50%);padding:9px 15px;box-sizing:border-box;font-size:13px;text-align:center;color:var(--mtext);background:var(--mcard2);box-shadow:inset 0 0 0 3px var(--mborder),var(--fr);pointer-events:none;visibility:hidden} .muDit.on{visibility:visible} .lect .muDit{bottom:auto;top:60px}
/* les fenêtres deviennent des pages, les questions restent au milieu */
.tel .muLayer{z-index:30} .tel .muWin{inset:0!important;width:auto!important;max-width:none;max-height:none!important;box-shadow:none;animation:muMonte .15s steps(5)} .tel .muWinBar{height:54px;margin:0;padding:0 9px;cursor:default} .tel .muWinBar::after{display:none} .tel .muWinBar button{order:-1;width:45px;height:45px;margin:0;color:var(--macc);background:none;box-shadow:none} .tel .muWinBar b{font-size:17px}
.tel .muWinBody{flex:1;padding:3px 15px 24px;margin:0;overscroll-behavior:contain} .tel .muArtTools{margin:12px 3px;gap:12px} .tel .muWBtns{gap:12px}
.tel .muShade{z-index:50;place-items:start center;padding-top:12vh} .tel .muDlgBtns{display:flex;gap:12px} .tel .muDlgBtns .muBtn{flex:1} .tel .muDlgBar{height:51px} .tel .muDlgBar button{width:45px;height:39px}
.tel .muOpt{display:block} .tel .muOptNav{position:sticky;top:-3px;z-index:2;flex-direction:row;gap:12px;margin:0 -3px;padding:9px 6px 12px;background:var(--mcard)} .tel .muOptTab{flex:1;height:45px;justify-content:center} .tel .muThemes{grid-template-columns:repeat(auto-fill,minmax(141px,1fr))} .tel .muCheck{padding:6px 0;margin:6px 0;min-height:45px;align-items:center} .tel .muDecks>.muSmall{width:100%}
.tel .muWH,.tel .muWEnd .muWNote{display:none} .tel .muWEnd:has(>.accent:only-of-type){display:none} .tel .muTo{flex-wrap:wrap} .tel .muTo .muSelect{flex:1 1 100%} .tel .muTo .muBtn{flex:1} .tel .muDrop textarea{height:96px;font-size:16px;resize:none}
.tel .muStats{grid-template-columns:repeat(auto-fill,minmax(141px,1fr));gap:12px} .tel .muLcd,.tel .muControls,.muActes{width:100%;max-width:640px;box-sizing:border-box;margin-left:auto;margin-right:auto}
/* le doigt vise plus large que le texte */
.tel :is(#muRecoAll,.muArtist){position:relative} .tel :is(#muRecoAll,.muArtist)::after{content:'';position:absolute;inset:-9px -12px}
/* petit écran en hauteur */
@media (max-height:660px) and (max-width:760px){.tel .muSpecBox{height:39px} .tel .muControls{padding:15px 0 6px} .muActes{margin-top:0} .tel .muLcd{padding:9px 12px 6px} .tel .muCoverWrap{margin-bottom:9px}}
/* couché ou tablette : les boutons passent à gauche, le lecteur sur deux colonnes */
@media (min-width:761px),(max-height:520px){
  .mu.tel{--bas:0px;--cote:69px} .muTabs{top:0;right:auto;width:var(--cote);height:auto;grid-template-columns:1fr;grid-template-rows:repeat(4,minmax(0,81px));align-content:center;box-shadow:inset -3px 0 0 var(--mline),3px 0 0 var(--mk)} .muTabs button.on{box-shadow:inset 6px 0 0 var(--macc)}
  .tel .muBody{padding-left:var(--cote)} .muBande{left:var(--cote)}
  }
@media (min-width:761px) and (orientation:landscape),(max-height:520px){
  .tel .muNow{display:none;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:54px minmax(0,1fr) auto auto auto minmax(0,1fr);column-gap:24px;padding:0 24px 15px} .tel.lect .muNow{display:grid} .muHaut{grid-column:1/-1} .tel .muCoverWrap{grid-column:1;grid-row:2/7;margin:0 0 12px} .tel .muLcd{grid-column:2;grid-row:3} .tel .muControls{grid-column:2;grid-row:4} .muActes{grid-column:2;grid-row:5}
  }
@media (min-width:761px),(max-height:520px){
  .muFeuille{max-width:520px;margin:0 auto;max-height:92%} .tel .muShade{padding-top:15px} .tel .muWinBody{padding:3px max(15px,calc(50% - 390px)) 24px}
}
@media (max-height:520px){.muHaut{height:45px} .tel .muNow{grid-template-rows:45px minmax(0,1fr) auto auto auto minmax(0,1fr)} .tel .muSpecBox{height:33px} .tel .muLcd{padding:9px 12px 3px} .tel .muControls{padding:12px 0 6px} .muActes{margin:0} .tel .muActes button{height:45px;gap:3px} .muTabs button{font-size:11px}}
/* téléphone couché, une fois les barres d'Android retirées : les quatre actions gardent leur icône, sans le nom */
@media (max-height:335px){.tel .muActes button{height:36px}.tel .muActes button span{position:absolute;opacity:0}.tel .muNow{padding-bottom:3px}.tel .muControls{padding:9px 0 3px}.tel .muHaut{height:36px}.tel .muNow{grid-template-rows:36px minmax(0,1fr) auto auto auto minmax(0,1fr)}}
/* tablette : l'accueil reste à côté de la liste */
@media (min-width:761px) and (min-height:521px){.tel .muSide{width:345px;display:block!important;box-shadow:3px 0 0 var(--mk)} .tel .muMain{display:flex} .tel .muLibHead .muRet{display:none}}
@media (prefers-reduced-motion:reduce){.mu *,.muMini *{animation:none!important}}
`;
export default async function (ctx) {
  const view = ctx.view;
  // le côté système de NeoMusic (yt-dlp, fichiers, raccourcis globaux) vit dans le main.js du plugin : « neo.musicXxx » y est redirigé
  const MU_ID = 'neodex.music', MU_EV = { onMusicHotkey: 'music:hotkey', onMusicProgress: 'music:progress' };
  const MU_DOC = cb => ctx.neo.onPluginDataChanged(e => { if (e.id === MU_ID && e.name === 'library') cb('music'); });  // un autre PC a changé la bibliothèque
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
// NeoMusic : trouver la bonne chanson sur YouTube, et lire les listes venues d'ailleurs (liens, fichiers, texte collé, dossiers du PC).
// Rien d'Electron ici : testable avec « node test-imports.js ».
const fs = require('fs'), path = require('path');

// les accents latins s'en vont, les autres écritures (japonais, coréen, cyrillique…) restent
const norm = s => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const CJK = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Thai}]/u;
const bare = t => (t || '').replace(/[([](?:feat|ft|with|avec|prod)\b[^)\]]*[)\]]|\s(?:feat|ft)\.?\s.*$/gi, ' ');
const words = t => norm(bare(t)).split(' ').filter(w => w.length > 1 || CJK.test(w) || /^\d$/.test(w));
const has = (hay, w) => CJK.test(w) ? hay.replace(/ /g, '').includes(w) : (' ' + hay + ' ').includes(' ' + w + ' ');
const names = a => (a || '').split(/\s*(?:,|;|&|\bfeat\.?|\bft\.?|\bx\b|\/)\s*/i).map(norm).filter(Boolean);

// ce qui trahit une autre version que celle demandée
const OTHER = [/\blive\b|en concert|\bconcert\b/, /\bcover(?:ed)?\b|reprise/, /karaoke/, /instrumental/, /\bremix(?:ed)?\b|\bbootleg\b|\bmashup\b|\bflip\b/, /sped ?up|speed ?up|nightcore/, /slowed|reverb/, /\b8d\b|bass ?boost/, /reaction|reacts?\b|dance practice/,
  /tutorial|\blesson\b|how to play/, /\b\d+ ?(?:h|hours?|heures?)\b|\bloop\b/, /acoustic|acoustique/, /\bpiano\b|\bguitar\b|\bviolin\b/, /\btype beat\b/, /extended|\b12 mix\b/, /\bteaser\b|\btrailer\b|\bpreview\b|\bbehind\b/, /full album|\bmegamix\b|compilation/, /\bdemo\b/];
// une note : au-dessus de 70 c'est la bonne chanson, entre 45 et 70 elle est à vérifier, en dessous ce n'est pas elle
function score(e, want) {
  const title = norm(e.title), chan = (e.channel || e.uploader || '').trim(), ch = norm(chan.replace(/\s*-\s*Topic$/i, '').replace(/VEVO$/i, '')), hay = title + ' ' + ch;
  const tw = words(want.title), hit = tw.filter(w => has(hay, w)).length, who = names(want.author);
  if (!tw.length || hit / tw.length < .6) return 0;
  let n = 40 * hit / tw.length;
  if (who.length) {
    if (who.some(a => ch === a || ch.replace(/ /g, '') === a.replace(/ /g, '') || (a.length > 3 && has(ch, a)))) n += 30;
    else if (who.some(a => has(title, a))) n += 20;
    else if (!CJK.test(want.author) && !CJK.test(chan + e.title)) return 0;  // le même nom peut être écrit dans deux alphabets : on doute, on ne rejette pas
  } else n += 15;
  const d = +want.duration && +e.duration ? Math.abs(want.duration - e.duration) : null;
  if (d != null) n += d <= 3 ? 25 : d <= 8 ? 16 : d <= 20 ? 6 : d <= 35 ? -12 : -45;
  else if (e.duration && (e.duration < 60 || e.duration > 900)) n -= 40; else n += 8;
  const raw = ' ' + norm(want.title) + ' ';
  for (const r of OTHER) if (r.test(title) && !r.test(raw)) n -= 35;
  if (/- Topic$/i.test(chan)) n += 12; else if (e.channel_is_verified) n += 8; else if (/VEVO$/i.test(chan)) n += 8;
  if (/official audio|audio officiel/.test(title)) n += 6; else if (/official|officiel/.test(title)) n += 3;
  n += Math.min(8, Math.log10(1 + (+e.view_count || 0)));
  return Math.round(n);
}
function best(list, want) {
  const s = (list || []).filter(e => e?.id).map(e => ({ e, n: score(e, want) })).sort((a, b) => b.n - a.n);
  return s[0]?.n >= 45 ? { ...s[0].e, sure: s[0].n >= 70, note: s[0].n } : null;
}

/* ---------- des lignes « Artiste - Titre » ---------- */
function line(l) {
  l = l.replace(/^\s*(?:\d{1,3}\s*[.)\]:-]\s+|[-*•·]\s+)/, '').replace(/\s*[([]?\d{1,2}:\d{2}(?::\d{2})?[)\]]?\s*$/, '').trim();
  const m = /^(.+?)\s+[-–—|]\s+(.+)$/.exec(l) || /^(.+?)\t+(.+)$/.exec(l);
  return m ? { author: m[1].trim(), title: m[2].trim(), either: true } : { title: l, author: '' };  // either : on ne sait pas lequel des deux est l'artiste
}
const isLink = l => /^(https?:\/\/|www\.)\S+$/i.test(l) || /^spotify:(track|album|playlist):\w+$/i.test(l);
const isList = t => t.split(/\r?\n/).filter(l => l.trim()).length > 1;

/* ---------- les fichiers de playlist : CSV de tous les services, JSON, M3U, PLS, iTunes XML, texte ---------- */
function csv(text) {
  const first = text.split(/\r?\n/, 1)[0], sep = ['\t', ';', ','].map(s => [s, first.split(s).length]).sort((a, b) => b[1] - a[1])[0][0], rows = [];
  let row = [''], q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"' && text[i + 1] === '"') { row[row.length - 1] += '"'; i++; } else if (c === '"') q = false; else row[row.length - 1] += c; }
    else if (c === '"') q = true; else if (c === sep) row.push(''); else if (c === '\n') { rows.push(row); row = ['']; } else if (c !== '\r') row[row.length - 1] += c;
  }
  if (row.some(Boolean)) rows.push(row);
  return rows.filter(r => r.some(x => x.trim()));
}
// le nom des colonnes change d'un service à l'autre et d'une langue à l'autre
const COL = { title: /^(track|song|titre|title|name|nom|track ?name|track ?title|song ?name|song ?title|titre du morceau|nom du titre)$/, author: /^(artists?|artistes?|artist ?names?( s)?|track artist|creator|nom de l artiste|interprete)$/, url: /^(url|link|lien|spotify url|track url|video url)$/, ms: /^(duration ms|track duration ms|duree ms)$/, dur: /^(duration|duree|length|time)$/, album: /^(album( name| title)?|nom de l album)$/ };
const secs = v => { v = String(v || '').trim(); if (!v) return 0; const p = v.split(':').map(Number); if (p.some(isNaN)) return 0; const n = p.reduce((a, x) => a * 60 + x, 0); return p.length === 1 && n > 10000 ? Math.round(n / 1000) : n; };
function fromCsv(text) {
  const rows = csv(text); if (!rows.length) return [];
  const head = rows[0].map(norm), at = {}; for (const k in COL) at[k] = head.findIndex(h => COL[k].test(h));
  if (at.title < 0 && at.url < 0) return rows[0].length === 1 ? rows.map(r => line(r[0])) : rows.map(r => ({ title: r[0].trim(), author: (r[1] || '').trim(), either: true }));  // pas d'en-tête reconnu
  return rows.slice(1).map(r => ({ title: (r[at.title] || '').trim(), author: (r[at.author] || '').trim(), album: (r[at.album] || '').trim(), duration: at.ms >= 0 ? Math.round(+r[at.ms] / 1000) || 0 : secs(r[at.dur]), url: /youtu|soundcloud/.test(r[at.url] || '') ? r[at.url].trim() : '' }));
}
function fromJson(text) {
  const d = JSON.parse(text), rows = Array.isArray(d) ? d : d.tracks?.items || d.tracks || d.items || d.songs || d.playlists?.flatMap(p => p.items || p.tracks || []) || [];
  return rows.map(r => { const t = r?.track && typeof r.track === 'object' ? r.track : r || {}; const a = t.artist ?? t.artistName ?? t.author ?? t.artists;
    return { title: String(t.trackName || (typeof t.track === 'string' ? t.track : '') || t.name || t.title || ''), author: Array.isArray(a) ? a.map(x => x?.name || x).join(', ') : String(a?.name || a || ''), duration: Math.round((+t.duration_ms || 0) / 1000), url: /youtu|soundcloud/.test(t.url || '') ? t.url : '' }; });
}
function fromM3u(text) {
  const out = []; let inf = null;
  for (const l of text.split(/\r?\n/).map(x => x.trim())) {
    const m = /^#EXTINF:\s*(-?\d+)[^,]*,(.*)$/.exec(l); if (m) { inf = { ...line(m[2]), duration: Math.max(0, +m[1]) }; continue; }
    if (!l || l.startsWith('#')) continue;
    out.push(isLink(l) ? { ...inf, title: inf?.title || '', url: l } : { ...(inf || line(path.basename(l).replace(/\.\w{2,4}$/, ''))), path: l }); inf = null;
  }
  return out;
}
const xmlText = s => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
function fromXml(text) {  // Bibliothèque.xml d'iTunes / Apple Music
  return [...text.matchAll(/<dict>((?:(?!<dict>)[\s\S])*?)<\/dict>/g)].map(m => { const f = k => xmlText(new RegExp('<key>' + k + '</key>\\s*<\\w+>([^<]*)').exec(m[1])?.[1] || ''); return { title: f('Name'), author: f('Artist'), album: f('Album'), duration: Math.round(+f('Total Time') / 1000) || 0 }; }).filter(t => t.title && t.author);
}
function fromText(text) {
  return text.split(/\r?\n/).map(l => l.trim()).filter(l => l && !l.startsWith('#')).flatMap(l => /^@(?:[\w-]{11})+$/.test(l) ? l.slice(1).match(/.{11}/g).map(id => ({ title: '', author: '', url: 'https://youtu.be/' + id })) : [isLink(l) ? { title: '', author: '', url: l } : line(l)]);  // « @ » : le QR code serré de NeoMusic
}
function parseFile(name, text) {
  text = String(text).replace(/^\uFEFF/, '');
  const ext = path.extname(name).toLowerCase();
  const out = ext === '.json' ? fromJson(text) : ext === '.csv' || ext === '.tsv' ? fromCsv(text) : /^\.m3u8?$/.test(ext) ? fromM3u(text) : ext === '.xml' ? fromXml(text)
    : ext === '.pls' ? [...text.matchAll(/^File(\d+)=(.+)$/gm)].map(m => { const t = new RegExp('^Title' + m[1] + '=(.+)$', 'm').exec(text)?.[1]?.trim(); return isLink(m[2].trim()) ? { title: t || '', author: '', url: m[2].trim() } : { ...line(t || path.basename(m[2].trim()).replace(/\.\w{2,4}$/, '')), path: m[2].trim() }; }) : fromText(text);
  return dedupe(out.filter(t => t.title || t.url));
}
const key = t => t.url && !t.title ? t.url : words(t.title).join(' ') + '|' + (names(t.author)[0] || '');
function dedupe(list) { const seen = new Set(); return list.filter(t => { const k = key(t); if (seen.has(k)) return false; seen.add(k); return true; }); }

/* ---------- les liens : get(adresse) rend le texte d'une page, deezer(chemin) son API publique ---------- */
function source(url) {
  if (/(?:^|\/\/|\.)(?:youtube\.com|youtu\.be)\//i.test(url)) return 'youtube';
  if (/soundcloud\.com|snd\.sc/i.test(url)) return 'soundcloud';
  if (/deezer\.(?:com|page\.link)|dzr\.page\.link/i.test(url)) return 'deezer';
  if (/spotify\.(?:com|link)|spoti\.fi|^spotify:/i.test(url)) return 'spotify';
  if (/(?:music|itunes)\.apple\.com/i.test(url)) return 'apple';
  return '';
}
async function spotify(url, get, follow) {
  if (/spotify\.link|spoti\.fi/i.test(url)) url = await follow(url);
  const m = /(track|album|playlist)[/:](\w{22})/.exec(url); if (!m) throw new Error('Ce lien Spotify ne mène ni à un titre, ni à un album, ni à une playlist.');
  const html = await get(`https://open.spotify.com/embed/${m[1]}/${m[2]}`), j = /<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/.exec(html);
  const e = j && JSON.parse(j[1]).props?.pageProps?.state?.data?.entity; if (!e) throw new Error('Spotify ne montre pas cette liste : elle est peut-être privée.');
  if (m[1] === 'track') return { title: '', tracks: [{ title: e.name || e.title, author: (e.artists || []).map(a => a.name).join(', '), duration: Math.round((e.duration || 0) / 1000) }] };
  const tracks = (e.trackList || []).map(t => ({ title: t.title, author: (t.subtitle || '').replace(/\u00a0/g, ' '), duration: Math.round((t.duration || 0) / 1000) }));
  return { title: e.name || e.title || '', tracks, limit: tracks.length >= 100 };  // la page publique de Spotify s'arrête à 100 titres
}
async function apple(url, get) {
  const cc = /apple\.com\/([a-z]{2})\//i.exec(url)?.[1] || 'fr', one = /[?&]i=(\d+)/.exec(url)?.[1] || /\/song\/[^/]*\/(\d+)/.exec(url)?.[1], al = /\/album\/(?:[^/]+\/)?(\d+)/.exec(url)?.[1];
  if (one || al) {
    const r = (JSON.parse(await get(`https://itunes.apple.com/lookup?id=${one || al}&entity=song&limit=200&country=${cc}`)).results || []), t = r.filter(x => x.wrapperType === 'track' && x.kind === 'song');
    if (!t.length) throw new Error('Apple Music : rien à cette adresse.');
    return { title: one ? '' : r.find(x => x.wrapperType === 'collection')?.collectionName || '', tracks: t.map(x => ({ title: x.trackName, author: x.artistName, duration: Math.round((x.trackTimeMillis || 0) / 1000) })) };
  }
  const html = await get(url), j = /<script[^>]*id="?serialized-server-data"?[^>]*>([\s\S]*?)<\/script>/.exec(html), tracks = []; if (!j) throw new Error('Apple Music ne montre pas cette playlist.');
  const walk = x => { if (!x || typeof x !== 'object') return; if (typeof x.title === 'string' && typeof x.artistName === 'string' && x.duration) return void tracks.push({ title: x.title, author: x.artistName, duration: Math.round(x.duration / 1000) }); Object.values(x).forEach(walk); };
  walk(JSON.parse(j[1]));
  return { title: xmlText(/<meta property="og:title" content="([^"]*)"/.exec(html)?.[1] || '').replace(/\s+(?:sur|on|par|by)\s+.*$/i, ''), tracks: dedupe(tracks) };
}
async function deezer(url, api, follow) {
  if (/page\.link|link\.deezer/i.test(url)) url = await follow(url);
  const m = /\/(track|album|playlist|artist)\/(\d+)/i.exec(url); if (!m) throw new Error('Ce lien Deezer ne mène ni à un titre, ni à un album, ni à une playlist, ni à un artiste.');
  const kind = m[1].toLowerCase(), one = await api(`/${kind}/${m[2]}`), of = t => ({ title: t.title, author: t.artist?.name || one.artist?.name || '', duration: t.duration || 0, thumbnail: t.album?.cover_medium || one.cover_medium || '' });
  if (kind === 'track') return { title: '', tracks: [of(one)] };
  const tracks = [];
  for (let i = 0; i < 3000; i += 100) { const p = await api(`/${kind}/${m[2]}/${kind === 'artist' ? 'top' : 'tracks'}?limit=100&index=${i}`); tracks.push(...(p.data || []).map(of)); if (!p.next || kind === 'artist') break; }
  return { title: one.title || one.name || '', tracks };
}

module.exports = { norm, score, best, words, names, line, isLink, isList, parseFile, fromText, dedupe, key, source, spotify, apple, deezer, CJK };

    });
    charge('./reco', function (module, exports, require) {
// NeoMusic : le calcul des recommandations. Rien d'Electron ici : testable avec « node test-reco.js ».
// Plusieurs avis sont réunis : la radio YouTube de tes morceaux préférés (ce que les gens écoutent avec), la radio Deezer de tes artistes,
// et les artistes proches. Chaque avis est une liste classée ; un titre bien placé dans plusieurs listes passe devant.
const I = require('./imports');

/* ---------- « Artiste - Titre (Official Video) » → { title, artist } ---------- */
const NOISE = /\s*[([【][^)\]】]*\b(?:official|officiel(?:le)?|audio|video|vid[ée]o|clip|lyrics?|paroles|letra|hd|hq|4k|m\/?v|visuali[sz]er|remaster(?:ed)?|soundtrack|color coded|from|performance)\b[^)\]】]*[)\]】]/gi;
const TAIL = /\s*(?:\||\/\/|•|-\s*(?=official|officiel|lyric)).*$|\s+(?:official|officiel)\s+(?:music\s+|lyric\s+|performance\s+)?(?:video|audio|clip|mv|m\/v|film|visuali[sz]er)\b.*$|\s+(?:MV|M\/V|audio)$/gi;
const FEAT = /\s*[([]?\b(?:feat|ft|avec)\b\.?\s[^)\]]*[)\]]?/gi, quotes = s => s.replace(/^["'“”‘’«»「『\s]+|["'“”‘’«»」』\s]+$/g, '');
// « TheKillersMusic », « DaftPunkVEVO » : le nom collé d'une chaîne redevient « The Killers », « Daft Punk »
const glued = c => { const m = /^(\S+?)(?:VEVO|Official|Officiel|Music|TV)$/.exec(c); return m ? m[1].replace(/([a-z])([A-Z])/g, '$1 $2') : c; };
// « aespa 에스파 », « LE SSERAFIM (르세라핌) » : un nom écrit deux fois ne garde que sa première écriture
const once = a => /^[\w$!.&' -]{2,}/.test(a) ? a.replace(/\s*[(]?[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}][\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\s・]*[)]?\s*$/u, '').trim() || a : a;
const chanName = c => glued((c || '').replace(/\s*-\s*Topic$/i, '').trim()).replace(/\s*(?:\(official\)|official(?: channel)?|officiel|chaîne officielle)\s*$/i, '').trim();
const songOf = e => { const s = split(e); return { title: s.title.replace(/[\s-]+$/, '') || s.title, artist: once(s.artist) }; };
function split(e) {
  const chan = chanName(e.channel || e.uploader || e.author), topic = /-\s*Topic$/i.test(e.channel || e.uploader || '');
  const raw = String(e.title || '').replace(NOISE, ' ').replace(TAIL, '').replace(FEAT, ' ').replace(/\s+/g, ' ').trim().replace(/^[【[]([^】\]]+)[】\]]\s*/, (m, x) => I.norm(x) === I.norm(chan) ? '' : m);
  if (topic) return { title: quotes(raw), artist: chan };
  const m = /^(.+?)\s+[-–—|]\s+(.+)$/.exec(raw) || /^(.+?)[:：]\s+(.+)$/.exec(raw), n = I.norm(chan);
  if (m) { const a = m[1].trim(), b = m[2].trim(); return n && I.norm(b) === n ? { title: quotes(a), artist: chan } : { title: quotes(b), artist: a }; }
  const lead = chan.split(/\s+(?:and|et|&)\s+/).find(c => raw.toLowerCase().startsWith(c.toLowerCase() + ' ')); if (lead && lead !== chan) return split({ title: raw, channel: lead });  // « HYBE LABELS and LE SSERAFIM »
  const q = /^(.*?)\s*["“「『‘'](.+?)["”」』’'](?=\s|$)/.exec(raw); if (q?.[1] && I.norm(q[1])) return { title: q[2], artist: q[1].trim() };
  return { title: quotes(n && raw.toLowerCase().startsWith(chan.toLowerCase() + ' ') ? raw.slice(chan.length).replace(/^[\s:–-]+/, '') : raw), artist: chan };
}
const first = a => I.norm(String(a || '').split(/\s*(?:,|;|&|\bfeat\.?|\bft\.?|\sx\s|\/)\s*/i)[0]);

/* ---------- réunir les avis ----------
   lists : [{ src, seed, w, items: [{ title, artist, … }] }] ; w : ce que pèse le morceau ou l'artiste dans tes goûts.
   known(clé, artiste) : déjà dans ta bibliothèque ; learn : ce que tes réactions ont appris ({ src: { yt: 1.2 }, artist: { « nom » : .4 } }). */
const TRUST = { yt: 1, radio: .8, near: .55, tube: .9 };
function fuse(lists, { known = () => false, learn = {}, max = 30, perArtist = 2, perSeed = 0, rand = null } = {}) {
  const songs = new Map(), byArtist = new Map(), total = lists.reduce((a, l) => a + (l.w || 1), 0) || 1;
  for (const l of lists) {
    const seen = new Set(); let rank = 0;
    for (const x of l.items) {
      const k = I.key({ title: x.title, author: x.artist }), a = first(x.artist); if (!a || !k || k.startsWith('|') || seen.has(k)) continue; seen.add(k);
      const s = TRUST[l.src] * (learn.src?.[l.src] ?? 1) * (l.w || 1) / total * 12 / (12 + rank++);
      const e = songs.get(k) || { ...x, key: k, a, s: 0, seeds: new Map(), srcs: new Set() }; if (!e.url && x.url) Object.assign(e, x);
      e.s += s; e.srcs.add(l.src); e.seeds.set(l.seed, (e.seeds.get(l.seed) || 0) + s); songs.set(k, e);
      const A = byArtist.get(a) || new Map(); A.set(l.seed, Math.max(A.get(l.seed) || 0, s)); byArtist.set(a, A);
    }
  }
  const all = [...songs.values()].filter(e => !known(e.key, e.a)).map(e => {
    const sum = [...byArtist.get(e.a).values()].reduce((x, y) => x + y, 0);  // un artiste cité autour de plusieurs de tes morceaux, même par d'autres titres, est un meilleur pari
    return { ...e, score: (e.s + .6 * sum) * (1 + .15 * (e.srcs.size - 1)) * (learn.artist?.[e.a] ?? 1) * (rand ? .85 + .3 * rand() : 1) };
  }).sort((x, y) => y.score - x.score);
  // chacun de tes goûts garde sa part : sans ça, l'artiste que tu écoutes le plus remplirait toute la liste
  const weight = {}; for (const l of lists) weight[l.seed] = Math.max(weight[l.seed] || 0, Math.sqrt(l.w || 1)); const sum = Object.values(weight).reduce((a, b) => a + b, 0) || 1;
  const out = [], per = {}, got = {}, cap = s => perSeed || Math.max(2, Math.ceil(max * weight[s] / sum * 1.3));
  for (const strict of [true, false]) for (const e of all) {
    if (out.length >= max) break; if (out.includes(e)) continue;
    const main = [...e.seeds].sort((x, y) => y[1] - x[1])[0][0]; if ((per[e.a] || 0) >= perArtist || (strict && (got[main] || 0) >= cap(main))) continue;
    per[e.a] = (per[e.a] || 0) + 1; got[main] = (got[main] || 0) + 1; e.from = [...e.seeds].sort((x, y) => y[1] - x[1]).map(x => x[0]).slice(0, 3); out.push(e);
  }
  return out.map(({ seeds, srcs, s, a, ...e }) => ({ ...e, src: [...srcs] }));
}
module.exports = { songOf, fuse, first };

    });
    return charge('./main', function (module, exports, require) { const process = {platform: 'android', env: {}}, __dirname = '', Buffer = null;
// NeoMusic, the NeoDex version of MuPlayer (the system side of the plugin, loaded by NeoDex once the plugin is signed and has full access): music files and covers on disk, YouTube / SoundCloud / Deezer through yt-dlp (Python),
// the global shortcuts. The page keeps the library itself
// (music.json, synced between PCs): files and covers are only caches here, fetched again from their URL on a PC that does not have them.
const { app, net, nativeImage, globalShortcut, shell, dialog, session } = require('electron');
const { spawn, execFile, execFileSync } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');

const VRAI = path.join(app.getPath('userData'), 'neomusic'), ESSAI = /essai$/.test(require('./plugin.json').id);  // la version d'essai (Paramètres › Créateurs) a son propre dossier : supprimer un morceau n'y touche pas les vrais fichiers
const ROOT = () => ESSAI ? VRAI + '-essai' : VRAI;
const MUSIC = () => path.join(ROOT(), 'musics'), COVERS = () => path.join(ROOT(), 'covers'), CACHE = () => path.join(ROOT(), 'cache.json');
const pgp = require('./pgp'), I = require('./imports'), R = require('./reco');
const YT_KEY = 'AC0CBBE6848D6A873464AF4E57CF65933B5A7581';  // la clé qui signe les versions de yt-dlp (public.key de leur dépôt)
const md5 = s => crypto.createHash('md5').update(String(s)).digest('hex');
const inside = (dir, name) => { const p = path.join(dir, path.basename(String(name || ''))); return p.startsWith(dir) ? p : null; };  // only plain file names, never a path elsewhere
let ffmpeg = null;
const WIN = process.platform === 'win32', EXE = WIN ? '.exe' : '';
try { ffmpeg = execFileSync(WIN ? 'where' : 'which', ['ffmpeg'], { encoding: 'utf8', windowsHide: true }).split(/\r?\n/)[0].trim() || null; } catch {}
const BIN = () => path.join(VRAI, 'bin'), YT = () => path.join(BIN(), 'yt-dlp' + EXE), FF = () => path.join(BIN(), 'ffmpeg' + EXE);
if (!ffmpeg && fs.existsSync(FF())) ffmpeg = FF();

/* ---------- yt-dlp et ffmpeg : installés tout seuls dans le dossier de NeoMusic (ni Python ni installation à la main), yt-dlp remis à jour ---------- */
async function get(url) {
  const r = await fetch(url, { headers: { 'User-Agent': 'NeoDex' }, signal: AbortSignal.timeout(600000) });
  if (!r.ok) throw new Error('téléchargement impossible (' + r.status + ') : ' + url.split('/').pop());
  return Buffer.from(await r.arrayBuffer());
}
// rien n'est lancé sans contrôle : le fichier doit avoir l'empreinte SHA-256 donnée par `sums` (de la même version)
async function grab(base, name, dest, sums) {
  const buf = await get(base + name), want = pgp.sumOf(sums, name);
  if (!want || pgp.sha256(buf) !== want) throw new Error(name + ' : fichier modifié, téléchargement refusé');
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest + '.tmp', buf); fs.renameSync(dest + '.tmp', dest);
}
let tools = null;
function ensureTools(force) {  // une seule installation à la fois ; force = yt-dlp retéléchargé (YouTube change souvent et refuse alors les vieilles versions : erreur 403)
  if (force) tools = null;
  return tools ??= (async () => {
    const yt = YT();
    if (force || !fs.existsSync(yt) || Date.now() - fs.statSync(yt).mtimeMs > 3 * 864e5) {
      try {  // la liste des empreintes doit être signée par la clé de yt-dlp (empreinte épinglée dans YT_KEY)
        const base = 'https://github.com/yt-dlp/yt-dlp/releases/latest/download/', sums = await get(base + 'SHA2-256SUMS');
        if (!pgp.verify(sums, await get(base + 'SHA2-256SUMS.sig'), await get('https://raw.githubusercontent.com/yt-dlp/yt-dlp/master/public.key'), YT_KEY)) throw new Error('signature invalide');
        await grab(base, WIN ? 'yt-dlp.exe' : 'yt-dlp_linux', yt, sums); if (!WIN) fs.chmodSync(yt, 0o755);
      }
      catch (e) { if (!fs.existsSync(yt)) throw new Error("yt-dlp n'a pas pu être installé : " + e.message); }  // une ancienne copie vaut mieux que rien
    }
    if (!ffmpeg) {
      const zip = path.join(BIN(), WIN ? 'ffmpeg.zip' : 'ffmpeg.tar.xz');
      // shortcut: ces versions de ffmpeg ne sont pas signées, seule l'empreinte publiée avec elles est contrôlée ; à signer dès que le projet le fait
      const base = 'https://github.com/yt-dlp/FFmpeg-Builds/releases/latest/download/';
      await grab(base, 'ffmpeg-master-latest-' + (WIN ? 'win64-gpl.zip' : 'linux64-gpl.tar.xz'), zip, await get(base + 'checksums.sha256'));
      await new Promise((ok, ko) => execFile('tar', ['-xf', zip, '-C', BIN(), '--strip-components=2', ...(WIN ? [] : ['--wildcards']), '*/bin/ffmpeg' + EXE], { windowsHide: true, timeout: 120000 }, e => e ? ko(new Error('ffmpeg illisible')) : ok()));
      fs.rmSync(zip, { force: true });
      if (fs.existsSync(FF())) { if (!WIN) fs.chmodSync(FF(), 0o755); ffmpeg = FF(); }
    }
  })().catch(e => { tools = null; throw e; });
}
function ytRun(args, { onLine, timeout = 180000, stop } = {}) {  // stop : { kill } posé ici, pour annuler
  return new Promise((ok, ko) => {
    const opt = { windowsHide: true, cwd: os.tmpdir(), env: { ...process.env, PYTHONIOENCODING: 'utf-8', PYTHONUTF8: '1' } };
    const common = ['--no-warnings', '--ignore-config', ...(ffmpeg ? ['--ffmpeg-location', ffmpeg] : []), ...args];
    // yt-dlp.exe installé par NeoMusic ; à défaut le module Python (-P : le dossier du script n'est pas cherché, un yt_dlp.py planté ne tournerait pas)
    const p = fs.existsSync(YT()) ? spawn(YT(), common, opt) : spawn('python', ['-P', '-m', 'yt_dlp', ...common], opt);
    try { os.setPriority(p.pid, os.constants.priority.PRIORITY_BELOW_NORMAL); } catch {}
    const out = [], err = [];
    if (stop) (stop.kids ??= new Set()).add(p);
    let buf = '';
    const t = setTimeout(() => { p.kill(); ko(new Error('yt-dlp ne répond pas')); }, timeout);
    p.stdout.on('data', d => {
      out.push(d);
      if (!onLine) return;
      buf += d.toString('utf8');
      for (let i; (i = buf.search(/[\r\n]/)) >= 0; buf = buf.slice(i + 1)) if (buf.slice(0, i).trim()) onLine(buf.slice(0, i));
    });
    p.stderr.on('data', d => err.push(d));
    p.on('error', e => { clearTimeout(t); ko(new Error('yt-dlp est introuvable (' + e.message + ')')); });
    p.on('close', code => {
      clearTimeout(t);
      if (code === 0) return ok(Buffer.concat(out).toString('utf8'));
      const lines = Buffer.concat(err).toString('utf8').trim().split(/\r?\n/);
      ko(new Error((lines.filter(l => /ERROR/.test(l)).pop() || lines.pop() || 'yt-dlp a échoué').replace(/^ERROR:\s*(\[[^\]]+\]\s*)?/, '').slice(0, 300)));
    });
  });
}
// pas plus de 4 yt-dlp à la fois : une grosse importation ne doit pas ralentir le PC
let running = 0; const waiting = [];
async function slot(fn) { if (running >= 4) await new Promise(ok => waiting.push(ok)); running++; try { return await fn(); } finally { running--; waiting.shift()?.(); } }
const ytdlp = (args, opts) => slot(() => ytdlpNow(args, opts));
async function ytdlpNow(args, opts) {
  try { await ensureTools(); } catch (e) { if (!fs.existsSync(YT())) { try { return await ytRun(args, opts); } catch { throw e; } } }  // installation impossible (hors ligne) : Python s'il est là
  try { return await ytRun(args, opts); }
  catch (e) {
    if (!/403|forbidden|unable to download|sign in|unable to extract|HTTP Error/i.test(e.message)) throw e;
    await ensureTools(true);  // YouTube refuse la version installée : mise à jour de yt-dlp puis une seconde tentative
    return ytRun(args, opts);
  }
}
const ytJson = async args => {  // téléphone : pas de yt-dlp, les pages de YouTube répondent
  const a = args.find(x => /^ytsearch\d+:|^https?:/.test(x)) || '', s = /^ytsearch(\d+):([\s\S]*)/.exec(a); if (s) return { entries: await ytFind(s[2], +s[1]) };
  const l = /[?&]list=(?!RD)([\w-]+)/.exec(a); if (l) { const d = await ytPage('https://www.youtube.com/playlist?list=' + l[1]); return { title: runs(d.header?.playlistHeaderRenderer?.title) || d.metadata?.playlistMetadataRenderer?.title || '', entries: ytVideos(d) }; }
  if (/[?&]list=RD/.test(a) && args.includes('--flat-playlist')) return { entries: [] };
  return require('./tel').ytInfo(a);
};
const ytId = url => /(?:v=|youtu\.be\/|shorts\/)([\w-]{11})/.exec(url || '')?.[1] || null;
const ytUrl = e => e.webpage_url || (e.id && /^[\w-]{11}$/.test(e.id) && !/^https?:/.test(e.url || '') ? 'https://www.youtube.com/watch?v=' + e.id : e.url);
const thumbOf = e => (e.id && /^[\w-]{11}$/.test(e.id) ? `https://i.ytimg.com/vi/${e.id}/hqdefault.jpg` : '') || e.thumbnail || (e.thumbnails || []).at(-1)?.url || '';
const NON_SONG = ['reaction', 'reacts to', 'react to', 'reacting', 'interview', 'review', 'explained', 'breakdown', 'analysis', 'compilation', 'mix', 'playlist', 'full album', 'album mix',
  '1 hour', '2 hours', 'lofi radio', 'best of', 'top 10', 'top 20', 'tier list', 'ranking', 'vlog', 'podcast'];
const isSong = e => !NON_SONG.some(w => (e.title || '').toLowerCase().includes(w));
const cleanArtist = n => (n || '').replace(/\s*-\s*Topic$/i, '').replace(/VEVO$/i, '').trim() || n;
const entryOf = e => ({ url: ytUrl(e), title: e.title || '', author: cleanArtist(e.channel || e.uploader || ''), duration: +e.duration || 0, thumbnail: thumbOf(e) });

/* ---------- les pages de YouTube lues directement : moins d'une seconde, contre une dizaine avec yt-dlp, qui reste là si la page change ---------- */
const lane = n => { let run = 0; const q = []; return async f => { if (run >= n) await new Promise(r => q.push(r)); run++; try { return await f(); } finally { run--; q.shift()?.(); } }; };
const ytLane = lane(6), UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36';
let ytAnon = null;  // une session à part, vide : ni ton compte, ni tes cookies ; « SOCS » passe la page de consentement en refusant tout
const ytSes = () => ytAnon ||= (async () => { const s = session.fromPartition('neomusic-lecture'); await s.cookies.set({ url: 'https://www.youtube.com', domain: '.youtube.com', name: 'SOCS', value: 'CAI', secure: true }).catch(() => {}); return s; })();
const ytPage = (url, ses) => ytLane(async () => {
  const r = await (ses || await ytSes()).fetch(url, { headers: { 'User-Agent': UA, 'Accept-Language': 'en' }, signal: AbortSignal.timeout(15000) }), m = /ytInitialData\s*=\s*(\{[\s\S]*?\});\s*<\/script>/.exec(await r.text());
  if (!m || /accounts\.google|consent\.youtube/.test(r.url)) throw new Error('page YouTube illisible'); return JSON.parse(m[1]);
});
const runs = o => o?.simpleText || (o?.runs || []).map(r => r.text).join('') || o?.content || '', clock = s => /^[\d:]+$/.test(s || '') ? s.split(':').reduce((a, x) => a * 60 + +x, 0) : 0;
function ytVideos(data) {  // toutes les vidéos d'une page, sous les trois formes que YouTube emploie
  const out = [], seen = new Set(), add = v => { if (v.id && !seen.has(v.id)) { seen.add(v.id); out.push(v); } };
  (function walk(o) {
    if (!o || typeof o !== 'object') return;
    const v = o.videoRenderer || o.playlistVideoRenderer || o.playlistPanelVideoRenderer, l = o.lockupViewModel;
    if (v?.videoId) { const b = JSON.stringify(v.ownerBadges || ''); return add({ id: v.videoId, title: runs(v.title), channel: runs(v.ownerText) || runs(v.shortBylineText), duration: clock(runs(v.lengthText)), view_count: +runs(v.viewCountText).replace(/\D/g, '') || 0, channel_is_verified: /VERIFIED/.test(b), music: /ARTIST/.test(b) }); }
    if (l?.contentId && /VIDEO/.test(l.contentType || '')) { const md = l.metadata?.lockupMetadataViewModel, s = JSON.stringify(l); return add({ id: l.contentId, title: md?.title?.content || '', channel: md?.metadata?.contentMetadataViewModel?.metadataRows?.[0]?.metadataParts?.[0]?.text?.content || '', duration: clock(/"text":"(\d[\d:]*:\d\d)"/.exec(s)?.[1]), music: /AUDIO_BADGE|MUSIC_FILLED|"MUSIC"/.test(s) }); }
    for (const k in o) walk(o[k]);
  })(data);
  return out;
}
const ytPanel = d => ytVideos(d?.contents?.twoColumnWatchNextResults?.playlist);
const ytFind = async (q, n) => ytVideos((await ytPage('https://www.youtube.com/results?search_query=' + encodeURIComponent(q)))?.contents?.twoColumnSearchResultsRenderer?.primaryContents).slice(0, n);

async function search(query, n = 5) {
  try { const l = await ytFind(query, n); if (l.length) return l.map(entryOf); } catch {}
  const r = await ytJson([`ytsearch${n}:${query}`, '--flat-playlist']);
  return (r.entries || []).filter(e => e.id).map(entryOf);
}
async function info(url) {
  const e = await ytJson(['--no-playlist', url]);
  return { title: e.title || 'Musique', author: cleanArtist(e.channel || e.uploader || ''), publish_date: e.upload_date || '', url: e.webpage_url || url, thumbnail_url: thumbOf(e), duration: +e.duration || 0 };
}
async function download(url, onProgress) {
  fs.mkdirSync(MUSIC(), { recursive: true });
  let file = '', meta = null;
  await ytdlp(['-f', 'bestaudio/best', '-x', '--audio-format', 'mp3', '--audio-quality', '192K', '--no-playlist', '--newline', '--progress',
    '--progress-template', 'download:NEOP %(progress._percent_str)s', '--print', 'before_dl:NEOJ %(.{id,title,channel,uploader,upload_date,webpage_url,duration,thumbnail})j',
    '--print', 'after_move:NEOF %(filepath)s', '-o', path.join(MUSIC(), '%(id)s.%(ext)s'), url], {
    timeout: 600000,
    onLine: l => {
      if (l.startsWith('NEOP')) onProgress?.(parseFloat(l.slice(5)) || 0);
      else if (l.startsWith('NEOJ')) try { meta = JSON.parse(l.slice(5)); } catch {}
      else if (l.startsWith('NEOF')) file = l.slice(5).trim();
    },
  });
  if (!file || !fs.existsSync(file)) throw new Error("Le MP3 téléchargé n'a pas été retrouvé");
  meta ||= {};
  return { file: path.basename(file), title: meta.title || 'Musique', author: cleanArtist(meta.channel || meta.uploader || ''), publish_date: meta.upload_date || '',
    url: meta.webpage_url || url, thumbnail_url: thumbOf(meta), duration: +meta.duration || 0 };
}
// the direct audio address of an online track, played through neomusic://stream (kept a few hours, YouTube addresses expire)
const direct = new Map();
async function directUrl(url, fresh) {
  const c = direct.get(url);
  if (c && !fresh && Date.now() - c.at < 3 * 3600e3) return c.u;
  const u = (await ytdlp(['-f', 'bestaudio/best', '-g', '--no-playlist', url], { timeout: 60000 })).trim().split(/\r?\n/)[0];
  direct.set(url, { u, at: Date.now() });
  return u;
}
const normName = I.norm;
const dzCache = new Map();
async function dzArtist(name) {  // l'artiste de ce nom exact (pour que « Air » ne devienne pas « Air Supply »)
  const k = normName(name); if (!k) return null; if (dzCache.has(k)) return dzCache.get(k);
  const r = await deezer('/search/artist?limit=5&q=' + encodeURIComponent(name)), a = (r.data || []).find(x => normName(x.name) === k) || null;
  dzCache.set(k, a); return a;
}
async function inBatches(list, size, fn) { for (let i = 0; i < list.length; i += size) await Promise.all(list.slice(i, i + size).map(fn)); }

/* ---------- retrouver des chansons sur YouTube : plusieurs recherches dans un seul yt-dlp, chaque réponse notée (imports.js) ----------
   wants : [{title, author, duration, either}] ; on(i, entrée ou null) est appelé dès que chaque chanson est trouvée. */
const flip = w => ({ ...w, title: w.author, author: w.title });
const pick = (list, w) => { const a = I.best(list, w), b = w.either ? I.best(list, flip(w)) : null; return b && (!a || b.note > a.note + 6) ? { ...b, flipped: true } : a; };
async function ytSearches(queries, n, onOne, stop, quick) {  // une ligne de JSON par recherche, dans l'ordre ; -i : une recherche ratée n'arrête pas les autres
  if (quick) {  // peu de chansons : les pages de YouTube, et yt-dlp seulement pour celles qui n'ont rien donné
    const left = []; await Promise.all(queries.map(async (q, k) => { let l = []; if (stop?.off) return; try { l = await ytFind(q, n); } catch {} l.length ? onOne(k, l) : left.push(k); }));
    return false ? ytSearches(left.map(k => queries[k]), n, (k, l) => onOne(left[k], l), stop) : undefined;
  }
  let i = 0;
  await ytdlp(['-i', '--flat-playlist', '-J', ...queries.map(q => `ytsearch${n}:${q.replace(/["\n]/g, ' ')}`)], { stop, timeout: 60000 + queries.length * 15000, onLine: l => {
    let r; try { r = JSON.parse(l); } catch { return; }
    if (r?._type === 'playlist') { const k = queries.findIndex(q => r.id === q.replace(/["\n]/g, ' ')); if (k >= 0) i = k; }  // une ligne manque après une erreur : l'identifiant de la réponse est la recherche elle-même
    onOne(i++, r?.entries || []);
  } }).catch(e => { if (!i && queries.length === 1) throw e; });
}
async function findSongs(wants, on = () => {}, stop = {}) {
  const out = Array(wants.length).fill(null), done = (i, e, w) => { out[i] = e && { ...entryOf(e), ...(e.sure ? {} : { doubt: true }), ...(w.thumbnail ? { thumbnail: w.thumbnail } : {}), song: e.flipped ? { title: w.author, artist: w.title } : { title: w.title, artist: w.author } }; };
  const pass = async (ids, query, last) => {
    const groups = []; for (let i = 0; i < ids.length; i += 6) groups.push(ids.slice(i, i + 6));
    await Promise.all(groups.map(async g => { if (stop.off) return;
      const seen = new Set();
      await ytSearches(g.map(i => query(wants[i])), 6, (k, list) => { const i = g[k]; if (i == null) return; seen.add(i); const e = pick(list, wants[i]); if (e && (!out[i] || e.note > (out[i].note || 0))) { done(i, e, wants[i]); out[i].note = e.note; } if (last || (out[i] && !out[i].doubt)) on(i, out[i]); }, stop, true).catch(() => {});
      if (last) for (const i of g) if (!seen.has(i) && !stop.off) on(i, out[i]);
    }));
  };
  const all = wants.map((_, i) => i);
  await pass(all, w => `${w.author || ''} ${w.title}`.trim(), false);
  const left = all.filter(i => !out[i] || out[i].doubt);  // un second essai, demandé autrement, pour ceux qui manquent ou dont on doute
  if (left.length && !stop.off) await pass(left, w => `${w.title} ${w.author || ''} official audio`.trim(), true);
  return out;
}
const sameSong = (e, artist, title) => !!I.best([{ id: 'x', ...e, channel: e.author || e.channel }], { title, author: artist });
const realSong = async (artist, title, duration) => (await findSongs([{ title, author: artist, duration }]))[0];

const dzWant = (t, artist) => ({ title: t.title, author: artist || t.artist?.name || '', duration: t.duration || 0, thumbnail: t.album?.cover_big || '' });
async function radio(artist, exclude = [], max = 12) {  // des titres qui vont avec un artiste (la radio Deezer de l'artiste), sans ceux qu'on a déjà
  const a = await dzArtist(artist); if (!a) return [];
  const have = new Set(exclude), per = {}, list = ((await deezer('/artist/' + a.id + '/radio?limit=40')).data || []).filter(t => { const w = dzWant(t), k = I.key(w); if (have.has(k)) return false; have.add(k); return (per[w.author] = (per[w.author] || 0) + 1) <= 2; });
  return (await findSongs(list.slice(0, max).map(t => dzWant(t)))).filter(e => e && !e.doubt).map(e => ({ ...e, artist: e.song.artist }));
}
/* ---------- les recommandations : tes morceaux (et ton YouTube) en entrée, plusieurs avis réunis par reco.js ----------
   seeds : [{title, artist, url, w}] tirés de tes goûts ; own : ce que tu as déjà ; learn : ce que tes réactions ont appris. */
const kept = new Map();  // les réponses gardées 12 h : « une autre » ne redemande rien
const keep = async (k, f) => { const c = kept.get(k); if (c && Date.now() - c.at < 12 * 3600e3) return c.v; const v = await f(); if (v?.length) { kept.set(k, { v, at: Date.now() }); if (kept.size > 200) kept.delete(kept.keys().next().value); } return v || []; };
const mixOf = id => keep('yt:' + id, async () => {
  let l = []; try { l = ytPanel(await ytPage(`https://www.youtube.com/watch?v=${id}&list=RD${id}`)); } catch {}
  if (l.length < 5) l = (await ytJson([`https://www.youtube.com/watch?v=${id}&list=RD${id}`, '--flat-playlist', '--playlist-end', '30'], { timeout: 60000 })).entries || [];
  return l.filter(e => e.id && e.id !== id && isSong(e) && !/reaction|reacts/i.test(e.channel || '') && (!e.duration || (e.duration > 75 && e.duration < 720)));
});
const dzRadio = name => keep('dz:' + normName(name), async () => { const a = await dzArtist(name); return a ? (await deezer('/artist/' + a.id + '/radio?limit=40')).data || [] : []; });
async function recommend({ seeds = [], own = [], learn = {}, max = 30 } = {}) {
  const label = t => { const s = R.songOf({ title: t.title, channel: t.artist }); return I.key({ title: s.title, author: s.artist }); }, have = new Set(own.flatMap(t => [I.key({ title: t.title, author: t.artist }), label(t)])), mine = new Set(own.map(t => R.first(t.artist))), lists = [], gate = lane(5);
  await Promise.all([
    ...seeds.map(s => gate(async () => { try {
      let id = ytId(s.url); if (!id) id = ytId((await search(`${s.artist} ${s.title}`, 1))[0]?.url); if (!id) return;
      lists.push({ src: 'yt', seed: s.artist, w: s.w || 1, items: (await mixOf(id)).map(e => ({ ...entryOf(e), ...songLabel(e) })) });
    } catch {} })),
    ...[...new Map(seeds.map(s => [normName(s.artist), s])).values()].map(s => gate(async () => { try {
      lists.push({ src: 'radio', seed: s.artist, w: s.w || 1, items: (await dzRadio(s.artist)).map(t => ({ title: t.title_short || t.title, artist: t.artist?.name || '', duration: t.duration, cover: t.album?.cover_big || '' })) });
    } catch {} })),
  ]);
  const list = R.fuse(lists, { known: k => have.has(k), learn, max: Math.ceil(max * 1.25), perArtist: 3, rand: Math.random }), miss = list.filter(e => !e.url);
  const found = miss.length ? await findSongs(miss.map(e => ({ title: e.title, author: e.artist, duration: e.duration, thumbnail: e.cover }))) : [];
  miss.forEach((e, i) => { const f = found[i]; if (f && !f.doubt) Object.assign(e, f, { title: e.title }); });
  return list.filter(e => e.url).slice(0, max).map(e => ({ url: e.url, title: e.title, author: e.artist, artist: e.artist, duration: e.duration, thumbnail: e.thumbnail, song: { title: e.title, artist: e.artist }, from: e.from, src: e.src, fresh: !mine.has(R.first(e.artist)) }));
}
const songLabel = e => R.songOf(e);
/* ---------- ton YouTube : les « J'aime », l'historique et les abonnements, lus avec la connexion de tes onglets NeoDex. Tout reste sur ce PC ---------- */
async function ytAccount() {
  const ses = session.fromPartition('persist:web'), ck = await ses.cookies.get({ url: 'https://www.youtube.com' });
  if (!ck.some(c => c.name === 'SAPISID' || c.name === 'LOGIN_INFO')) return { login: false };
  const read = async u => { try { return ytVideos(await ytPage(u, ses)); } catch { return null; } };
  const [liked, seen] = await Promise.all([read('https://www.youtube.com/playlist?list=LL'), read('https://www.youtube.com/feed/history')]);
  if (!liked && !seen) return { login: false };  // connexion expirée : YouTube renvoie vers sa page de connexion
  const all = [...(liked || []).map(e => ({ ...e, like: true })), ...(seen || [])], out = [], keys = new Set(), gate = lane(5);
  await Promise.all(all.map(e => gate(async () => {  // seulement la musique : une chaîne d'artiste, un titre qui le dit, ou un artiste que Deezer connaît
    if (!isSong(e) || (e.duration && (e.duration < 75 || e.duration > 720))) return;
    const s = R.songOf(e); if (!s.title || !s.artist) return;
    let ok = e.music || /- Topic$|VEVO$/i.test(e.channel || '') || /official (?:music )?(?:video|audio)|clip officiel|audio officiel|\blyrics?\b|\bM\/?V\b/i.test(e.title);
    if (!ok && /\s[-–—]\s/.test(e.title)) try { ok = !!await dzArtist(s.artist); } catch {}
    const k = I.key({ title: s.title, author: s.artist }); if (ok && !keys.has(k + !!e.like)) { keys.add(k + !!e.like); out.push({ ...s, url: ytUrl(e), duration: e.duration || 0, thumbnail: thumbOf(e), ...(e.like ? { like: true } : {}) }); }
  })));
  return { login: true, at: Date.now(), tracks: out, read: all.length };
}
async function radar(artists) {  // les sorties des 4 derniers mois des artistes écoutés ET d'artistes proches (albums et singles de Deezer), des titres de chaque sortie retrouvés sur YouTube
  const cutoff = new Date(Date.now() - 120 * 864e5).toISOString().slice(0, 10), today = new Date().toISOString().slice(0, 10), albums = [], seen = new Set(), names = artists.slice(0, 30);
  const known = new Set(names.map(normName)), close = [];
  await inBatches(names.slice(0, 5), 5, async name => {  // les artistes proches des plus écoutés : on n'écoute pas que ses favoris
    try { const a = await dzArtist(name); if (a) for (const x of ((await deezer('/artist/' + a.id + '/related?limit=6')).data || []).slice(0, 4)) if (!known.has(normName(x.name))) { known.add(normName(x.name)); close.push(x); } } catch {}
  });
  const take = async (a, n) => {
    for (const al of ((await deezer('/artist/' + a.id + '/albums?limit=100')).data || []).filter(x => x.release_date >= cutoff && x.release_date <= today && x.record_type !== 'compile' && !/remaster|anniversary|reissue|réédition|edition|best of|greatest hits|collection|\blive\b/i.test(x.title || '')).slice(0, n)) if (!seen.has(al.id)) { seen.add(al.id); albums.push({ ...al, artist: a.name }); }
  };
  await inBatches(names, 6, async name => { try { const a = await dzArtist(name); if (a) await take(a, 3); } catch {} });
  await inBatches(close, 6, async x => { try { await take(x, 1); } catch {} });
  albums.sort((x, y) => y.release_date.localeCompare(x.release_date));
  const wants = [];
  await inBatches(albums.slice(0, 30), 6, async al => {
    try {
      const tr = ((await deezer('/album/' + al.id + '/tracks?limit=50')).data || []).filter(t => !/\b(intro|outro|interlude|skit)\b/i.test(t.title)).sort((x, y) => (y.rank || 0) - (x.rank || 0));
      for (const t of tr.slice(0, al.record_type === 'single' ? 1 : 2)) wants.push({ ...dzWant(t, al.artist), thumbnail: al.cover_big || '', released: al.release_date });
    } catch {}
  });
  const found = await findSongs(wants), seenUrl = new Set();
  return found.map((e, i) => e && !e.doubt && { ...e, artist: wants[i].author, released: wants[i].released }).filter(e => e && !seenUrl.has(e.url) && seenUrl.add(e.url)).sort((x, y) => y.released.localeCompare(x.released));
}
// la page d'un artiste : ses titres les plus écoutés, ses disques, les artistes proches ; celle d'un album : ses titres
const songOf = (t, al) => ({ title: t.title_short || t.title, author: t.artist?.name || '', album: al?.title || t.album?.title || '', duration: t.duration || 0, thumbnail: al?.cover_big || t.album?.cover_big || '' });
async function artistPage(name) {
  const a = await dzArtist(name) || ((await deezer('/search/artist?limit=1&q=' + encodeURIComponent(name))).data || [])[0]; if (!a) return null;
  const part = p => deezer('/artist/' + a.id + p).then(r => r.data || []), once = f => { const s = new Set(); return x => !s.has(f(x)) && !!s.add(f(x)); };
  const [top, albums, near] = await Promise.all([part('/top?limit=50'), part('/albums?limit=100'), part('/related?limit=14').catch(() => [])]);
  return { artist: a.name, picture: a.picture_big || a.picture_medium || '', fans: a.nb_fan || 0, top: top.map(t => songOf(t)).filter(once(t => normName(t.title))).slice(0, 30),
    albums: albums.sort((x, y) => (y.release_date || '').localeCompare(x.release_date || '')).filter(once(x => x.record_type + normName(x.title))).map(x => ({ id: x.id, title: x.title, date: x.release_date || '', kind: x.record_type, cover: x.cover_medium || '' })), near: near.map(x => ({ name: x.name, picture: x.picture_medium || '' })) };
}
async function albumPage({ id, artist, title }) {  // par son numéro, ou l'album d'une chanson
  if (!id) { const k = normName(artist), n = normName(title), hits = ((await deezer('/search?limit=15&q=' + encodeURIComponent(artist + ' ' + title))).data || []).filter(t => normName(t.artist?.name) === k); id = (hits.find(t => normName(t.title_short) === n) || hits[0])?.album?.id; if (!id) return null; }
  const [al, tr] = await Promise.all([deezer('/album/' + (+id || 0)), deezer('/album/' + (+id || 0) + '/tracks?limit=60')]);
  return { title: al.title, artist: al.artist?.name || '', date: al.release_date || '', kind: al.record_type, cover: al.cover_big || '', tracks: (tr.data || []).map(t => songOf(t, al)) };
}
async function artistTracks(name) {  // un artiste (le nom exact d'abord) et ses titres les plus écoutés, sans doublon
  let a = await dzArtist(name);
  if (!a) a = ((await deezer('/search/artist?limit=1&q=' + encodeURIComponent(name))).data || [])[0];
  if (!a) return null;
  const seen = new Set(), tracks = [];
  for (const t of (await deezer('/artist/' + a.id + '/top?limit=100')).data || []) {
    const k = normName(t.title_short || t.title); if (seen.has(k)) continue; seen.add(k);
    tracks.push({ title: t.title_short || t.title, author: a.name, album: t.album?.title || '', duration: t.duration || 0, thumbnail: t.album?.cover_big || '' });
  }
  // puis le reste de ses albums et singles, du plus récent au plus ancien (le « top » de Deezer ne donne souvent qu'une poignée de titres)
  const albums = ((await deezer('/artist/' + a.id + '/albums?limit=100')).data || []).sort((x, y) => (y.release_date || '').localeCompare(x.release_date || '')).slice(0, 30), per = [];
  await inBatches(albums, 6, async al => { try { per[albums.indexOf(al)] = ((await deezer('/album/' + al.id + '/tracks?limit=60')).data || []).map(t => ({ ...t, albumTitle: al.title, art: al.cover_big })); } catch {} });
  for (const t of per.flat().filter(Boolean)) {
    const k = normName(t.title_short || t.title); if (seen.has(k) || tracks.length >= 200) continue; seen.add(k);
    tracks.push({ title: t.title_short || t.title, author: a.name, album: t.albumTitle, duration: t.duration || 0, thumbnail: t.art || '' });
  }
  return { artist: a.name, picture: a.picture_xl || a.picture_big || a.picture_medium || '', fans: a.nb_fan || 0, tracks };
}
async function weekly(queries, recentOnly) {  // "Radar des sorties": recent songs of the favourite artists
  const out = [], seen = new Set(), cutoff = Date.now() - 30 * 864e5;
  await Promise.all(queries.map(async q => {
    try {
      for (const e of (await ytJson([`ytsearch5:${q}`, '--flat-playlist'], { timeout: 60000 })).entries || []) {
        const d = e.upload_date ? Date.parse(e.upload_date.replace(/(\d{4})(\d\d)(\d\d)/, '$1-$2-$3')) : 0;
        if (!e.id || !isSong(e) || (recentOnly && d && d < cutoff) || (e.duration && (e.duration < 90 || e.duration > 600))) continue;
        const x = entryOf(e); if (!seen.has(x.url)) { seen.add(x.url); out.push(x); }
      }
    } catch {}
  }));
  return out;
}

/* ---------- links: YouTube / SoundCloud playlists, Deezer ---------- */
async function deezer(pathname, again = 0) {
  const r = await net.fetch('https://api.deezer.com' + pathname, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  const j = await r.json();
  if (j.error?.code === 4 && again < 3) { await new Promise(ok => setTimeout(ok, 1500 * (again + 1))); return deezer(pathname, again + 1); }  // trop de demandes d'un coup : on attend un peu
  if (j.error) throw new Error(j.error.message || 'Deezer : contenu inaccessible (privé ou introuvable)');
  return j;
}
/* ---------- lire un lien, un fichier, un texte collé : { title, tracks: [{title, author, duration, url?, thumbnail?}] } ---------- */
const page = async u => { const r = await net.fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0' } }); if (!r.ok) throw new Error('La page ne répond pas (' + r.status + ').'); return r.text(); };
const follow = async u => (await net.fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0' } })).url || u;
async function readLink(url) {
  url = url.trim().replace(/^www\./i, 'https://www.'); const src = I.source(url);
  if (src === 'spotify') return { src, ...await I.spotify(url, page, follow) };
  if (src === 'apple') return { src, ...await I.apple(url, page) };
  if (src === 'deezer') return { src, ...await I.deezer(url, deezer, follow) };
  if (!src) throw new Error('Ce lien n\'est pas reconnu : colle un lien YouTube, Spotify, Deezer ou Apple Music.');
  if (src === 'soundcloud') throw new Error('Un titre de SoundCloud se lit sur PC, pas encore sur téléphone.');
  const one = src === 'youtube' ? ytId(url) && !/[?&]list=(?!RD)/.test(url) : !/\/sets\/|soundcloud\.com\/[^/]+\/?(?:\?|$)|\/(?:tracks|likes|albums)\b/i.test(url);
  if (one) { const m = await info(url); return { src, title: '', tracks: [{ ...m, thumbnail: m.thumbnail_url }] }; }
  const r = await ytJson(['--flat-playlist', url], { timeout: 300000 });
  return { src, title: (r.title || '').replace(/^Album - /, ''), tracks: (r.entries || []).flatMap(e => e?.entries || [e]).filter(e => e && (e.id || e.url) && !/\[(private|deleted)/i.test(e.title || '')).map(entryOf) };
}
async function readText(text) {  // un ou plusieurs liens, une liste « Artiste - Titre », ou les deux mélangés
  const rows = I.fromText(text), links = rows.filter(t => t.url), out = [], errors = []; let title = '';
  for (const t of rows) {
    if (!t.url) { out.push(t); continue; }
    try { const r = await readLink(t.url); if (links.length === 1) title = r.title; if (r.limit) errors.push('Spotify ne donne que les 100 premiers titres d\'une playlist : pour le reste, exporte-la en CSV.'); out.push(...r.tracks); } catch (e) { errors.push(e.message); }
  }
  return { title, tracks: I.dedupe(out), errors: [...new Set(errors)] };
}

/* ---------- les musiques du PC : des fichiers ou un dossier entier, avec leur titre, leur artiste et leur pochette ---------- */
const AUDIO = /\.(mp3|m4a|aac|ogg|oga|opus|wav|flac|webm|wma|aiff?)$/i, LISTS = /\.(csv|tsv|json|m3u8?|pls|xml|txt)$/i;
const safeLocal = p => path.isAbsolute(p) && !/^[\\/]{2}/.test(p) && AUDIO.test(p) && fs.existsSync(p);  // jamais un chemin réseau venu d'un fichier de playlist
function walkAudio(dir, out = [], depth = 0) {
  let list = []; try { list = fs.readdirSync(dir, { withFileTypes: true }); } catch {}
  for (const f of list) { const p = path.join(dir, f.name); if (out.length >= 5000) break; if (f.isDirectory() && depth < 6 && !f.name.startsWith('.')) walkAudio(p, out, depth + 1); else if (f.isFile() && AUDIO.test(f.name)) out.push(p); }
  return out;
}
async function tags(file) {  // ffmpeg décrit le fichier sur sa sortie d'erreur ; la pochette incluse est tirée à part
  await ensureTools().catch(() => {}); const base = path.basename(file).replace(/\.\w+$/, ''), g = I.line(base.replace(/_/g, ' ').replace(/^\d{1,3}[ .-]+(?=\D)/, '')); if (!ffmpeg) return { title: g.title, author: g.author, duration: 0, cover: '' };
  const run = args => new Promise(ok => execFile(ffmpeg, ['-hide_banner', '-nostdin', ...args], { windowsHide: true, timeout: 60000, maxBuffer: 4e6, encoding: 'utf8' }, (e, o, err) => ok(err || '')));
  const t = await run(['-i', file]), f = k => new RegExp('^\\s+' + k + '\\s*:\\s*(.+)$', 'im').exec(t)?.[1]?.trim() || '', d = /Duration:\s*(\d+):(\d+):(\d+)/.exec(t);
  let cover = '';
  if (/Video:.*attached pic|Video: (?:mjpeg|png)/.test(t)) {
    const name = md5('fichier' + file + fs.statSync(file).size) + '.jpg', to = path.join(COVERS(), name), tmp = to + '.tmp.jpg'; fs.mkdirSync(COVERS(), { recursive: true });
    await run(['-y', '-i', file, '-an', '-frames:v', '1', tmp]);
    try { const im = nativeImage.createFromPath(tmp), { width: w, height: h } = im.getSize(), s = Math.min(w, h); if (s) { fs.writeFileSync(to, im.crop({ x: (w - s) >> 1, y: (h - s) >> 1, width: s, height: s }).resize({ width: 320, height: 320, quality: 'best' }).toJPEG(86)); cover = name; } } catch {} finally { fs.rmSync(tmp, { force: true }); }
  }
  return { title: f('title') || g.title, author: f('artist') || f('album_artist') || (f('title') ? '' : g.author), duration: d ? +d[1] * 3600 + +d[2] * 60 + +d[3] : 0, cover };
}
async function addLocal(src) {
  if (!safeLocal(src)) throw new Error('fichier audio introuvable ou non pris en charge');
  fs.mkdirSync(MUSIC(), { recursive: true });
  const name = md5(src + fs.statSync(src).size).slice(0, 8) + '-' + safeName(path.basename(src)), dst = path.join(MUSIC(), name);
  if (!fs.existsSync(dst)) try { fs.linkSync(src, dst); } catch { fs.copyFileSync(src, dst); }  // même disque : le même fichier sous deux noms, sans place en plus ; l'original n'est jamais supprimé
  return { file: name, ...await tags(src) };
}
async function addBytes(name, bytes) {  // un fichier glissé dans la fenêtre : la page n'a que son contenu
  if (!AUDIO.test(name)) throw new Error('fichier audio non pris en charge');
  const buf = Buffer.from(bytes); fs.mkdirSync(MUSIC(), { recursive: true });
  const file = md5(buf).slice(0, 8) + '-' + safeName(path.basename(name)), dst = path.join(MUSIC(), file); if (!fs.existsSync(dst)) fs.writeFileSync(dst, buf);
  const t = await tags(dst); return { file, ...t, title: t.title.replace(/^[\da-f]{8}-/, '') };
}

// les images des résultats en ligne : le bac à sable de NeoDex n'affiche pas celles d'internet, elles arrivent en « data: » (gardées en mémoire, rien sur le disque)
const THUMB_HOSTS = /(^|\.)(ytimg\.com|ggpht\.com|googleusercontent\.com|dzcdn\.net|sndcdn\.com|scdn\.co|mzstatic\.com)$/, thumbs = new Map();
async function thumb(url) {
  let u; try { u = new URL(String(url)); } catch { return ''; }
  if (u.protocol !== 'https:' || !THUMB_HOSTS.test(u.hostname)) return '';
  const href = u.href.replace(/\/(maxres|sd|hq)default\.jpg$/, '/mqdefault.jpg'); if (thumbs.has(href)) return thumbs.get(href);
  const r = await net.fetch(href, { signal: AbortSignal.timeout(15000) }), type = r.headers.get('content-type') || ''; if (!r.ok || !/^image\/(jpeg|png|webp)/.test(type)) return '';
  const buf = Buffer.from(await r.arrayBuffer()); if (buf.length > 2e6) return '';
  const out = `data:${type.split(';')[0]};base64,${buf.toString('base64')}`; thumbs.set(href, out); if (thumbs.size > 200) thumbs.delete(thumbs.keys().next().value); return out;
}
/* ---------- covers: square 320 px JPEG cut from the thumbnail (YouTube 4:3 thumbnails have black bands) ---------- */
async function saveCover(thumb) {
  if (!thumb) return '';
  const name = md5(thumb) + '.jpg', file = path.join(COVERS(), name);
  if (fs.existsSync(file)) return name;
  const id = /i\.ytimg\.com\/vi(?:_webp)?\/([\w-]{11})\//.exec(thumb)?.[1];
  const tries = id ? ['maxresdefault', 'sddefault', 'hqdefault'].map(q => `https://i.ytimg.com/vi/${id}/${q}.jpg`) : [thumb];
  for (const u of tries) {
    try {
      const r = await net.fetch(u); if (!r.ok) continue;
      let buf = Buffer.from(await r.arrayBuffer()), img = nativeImage.createFromBuffer(buf);
      if (img.isEmpty() && ffmpeg) {  // webp & co: ffmpeg turns it into a JPEG first
        const tmp = path.join(os.tmpdir(), 'neomusic-' + md5(u)); fs.writeFileSync(tmp, buf);
        try { execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-i', tmp, tmp + '.jpg'], { windowsHide: true }); img = nativeImage.createFromPath(tmp + '.jpg'); } finally { fs.rmSync(tmp, { force: true }); fs.rmSync(tmp + '.jpg', { force: true }); }
      }
      if (img.isEmpty()) continue;
      const { width: w, height: h } = img.getSize();
      if (id && w < 400) continue;  // YouTube answers a 120 px grey placeholder for missing sizes
      const content = id && Math.abs(w / h - 4 / 3) < .03 ? Math.round(w * 9 / 16) : h, side = Math.min(w, content);
      fs.mkdirSync(COVERS(), { recursive: true });
      fs.writeFileSync(file, img.crop({ x: Math.round((w - side) / 2), y: Math.round((h - side) / 2), width: side, height: side }).resize({ width: 320, height: 320, quality: 'best' }).toJPEG(86));
      return name;
    } catch {}
  }
  return '';
}

async function serveStream(pageUrl, req) {
  const pass = async fresh => {
    const range = req.headers.get('range');
    return net.fetch(await directUrl(pageUrl, fresh), { headers: range ? { Range: range } : {} });
  };
  let r = await pass(false);
  if (r.status === 403 || r.status === 410) r = await pass(true);  // the address expired: ask yt-dlp again
  const headers = { 'Access-Control-Allow-Origin': '*', 'Accept-Ranges': 'bytes' };
  for (const h of ['content-type', 'content-length', 'content-range']) if (r.headers.get(h)) headers[h] = r.headers.get(h);
  return new Response(r.body, { status: r.status, headers });
}

/* ---------- global shortcuts (the ones without Ctrl/Alt/Shift stay inside NeoDex) ---------- */
let hotkeys = {}, sendHotkey = () => {};  // sendHotkey : posé par register()
const accel = s => s.replace(/Ctrl/g, 'Control').replace(/\bEsc\b/, 'Escape');
function registerHotkeys() {
  if (process.env.NEO_SELFTEST) return [];
  const failed = [];
  for (const [action, combo] of Object.entries(hotkeys)) {
    if (!combo || !/(Ctrl|Alt|Shift)\+/.test(combo)) continue;
    try { if (!globalShortcut.register(accel(combo), () => sendHotkey(action))) failed.push(combo); } catch { failed.push(combo); }
  }
  return failed;
}

/* ---------- helpers ---------- */
const safeName = n => String(n).replace(/[\\/*?:"<>|]/g, '').replace(/\s+/g, ' ').trim().slice(0, 180) || 'musique';
const readJ = p => { try { return JSON.parse(fs.readFileSync(p, 'utf8').replace(/^﻿/, '')); } catch { return null; } };

/* ---------- sizes ---------- */
const dirSize = d => { let n = 0, c = 0; try { for (const f of fs.readdirSync(d)) { const s = fs.statSync(path.join(d, f)); if (s.isFile()) { n += s.size; c++; } } } catch {} return { bytes: n, count: c }; };

function register({ ipcMain, getWin, emit, serveFile, protocol, onShortcutReset, readDoc, writeDoc }) {
  if (ESSAI && !fs.existsSync(ROOT())) for (const d of ['musics', 'covers']) try {  // les mêmes fichiers, en liens : rien n'est copié sur le disque
    fs.mkdirSync(path.join(ROOT(), d), { recursive: true }); for (const f of fs.readdirSync(path.join(VRAI, d))) try { fs.linkSync(path.join(VRAI, d, f), path.join(ROOT(), d, f)); } catch {}
  } catch {}
  sendHotkey = action => emit('music:hotkey', action);
  onShortcutReset(registerHotkeys);  // le cœur défait tous les raccourcis globaux quand il refait le sien
  protocol(async req => {  // neoplugin://neodex.music/file/<nom> | cover/<nom> | stream/?u=<adresse>
    const u = new URL(req.url), [, kind, ...rest] = u.pathname.split('/'), name = decodeURIComponent(rest.join('/'));
    if (kind === 'file') return serveFile(inside(MUSIC(), name), req);
    if (kind === 'cover') return serveFile(inside(COVERS(), name), req);
    if (kind === 'son') return serveFile(inside(path.join(__dirname, 'sons'), name), req);  // le vinyle : craquement, bras posé, bras levé
    if (kind === 'stream') return await serveStream(u.searchParams.get('u'), req);
    return new Response('', { status: 404 });
  });
  // la bibliothèque est le document « library » du dossier du plugin : la synchro et les sauvegardes le prennent comme tout document de plugin (règles de fusion : « sync » du manifeste)
  const LEGACY = path.join(app.getPath('userData'), 'music.json');  // l'ancien emplacement, dans le cœur : repris une fois
  ipcMain.handle('music:load', () => {
    let d = readDoc('library');
    if (d == null && (d = readJ(LEGACY))) { writeDoc('library', d); fs.renameSync(LEGACY, LEGACY + '.migre'); }
    return d;
  });
  ipcMain.handle('music:save', (_, d) => { writeDoc('library', d); return true; });
  ipcMain.handle('music:caps', async () => {
    let version = ''; try { version = (await ytdlp(['--version'], { timeout: 30000 })).trim(); } catch {}
    return { ytdlp: version, ffmpeg: !!ffmpeg };
  });
  ipcMain.handle('music:search', (_, q, n) => search(q, n));
  ipcMain.handle('music:info', (_, url) => info(url));
  ipcMain.handle('music:read', (_, text) => readText(String(text || '').slice(0, 2e6)));  // lien(s) ou liste collée
  ipcMain.handle('music:parse', (_, name, text) => ({ title: path.basename(String(name)).replace(/\.\w+$/, ''), tracks: I.parseFile(String(name), String(text)).map(({ path: p, ...t }) => t), errors: [] }));
  const jobs = new Map();  // les recherches en cours, pour pouvoir les arrêter
  ipcMain.handle('music:match', async (_, job, wants) => { const stop = {}; jobs.set(job, stop); try { return await findSongs(wants, (i, e) => emit('music:matched', { job, i, e }), stop); } finally { jobs.delete(job); } });
  ipcMain.handle('music:matchStop', (_, job) => { const s = jobs.get(job); if (s) { s.off = true; for (const p of s.kids || []) try { p.kill(); } catch {} } });
  ipcMain.handle('music:radio', (_, artist, exclude, max) => radio(artist, exclude, max));
  ipcMain.handle('music:prepare', async (_, url) => { await directUrl(url); return true; });  // l'adresse du morceau suivant demandée d'avance : il démarre tout de suite
  ipcMain.handle('music:pick', async (_, what) => {  // la fenêtre de Windows : des fichiers (musiques ou playlist), ou un dossier
    const r = await dialog.showOpenDialog(getWin(), what === 'folder' ? { properties: ['openDirectory'] } : { properties: ['openFile', 'multiSelections'], filters: [{ name: 'Musiques et playlists', extensions: ['mp3', 'm4a', 'aac', 'ogg', 'opus', 'wav', 'flac', 'webm', 'wma', 'csv', 'tsv', 'json', 'm3u', 'm3u8', 'pls', 'xml', 'txt'] }] });
    if (r.canceled) return null;
    if (what === 'folder') return { title: path.basename(r.filePaths[0]), files: walkAudio(r.filePaths[0]).map(p => ({ path: p, name: path.basename(p) })), tracks: [] };
    const files = r.filePaths.filter(p => AUDIO.test(p)), tracks = [];
    for (const p of r.filePaths.filter(p => LISTS.test(p))) for (const t of I.parseFile(p, fs.readFileSync(p, 'utf8'))) { const at = t.path && path.resolve(path.dirname(p), t.path); if (at && safeLocal(at)) files.push(at); else { delete t.path; tracks.push(t); } }
    return { title: r.filePaths.length === 1 ? path.basename(r.filePaths[0]).replace(/\.\w+$/, '') : '', files: files.map(p => ({ path: p, name: path.basename(p) })), tracks: I.dedupe(tracks) };
  });
  ipcMain.handle('music:local', (_, p) => addLocal(String(p)));
  ipcMain.handle('music:bytes', (_, name, bytes) => addBytes(String(name), bytes));
  ipcMain.handle('music:download', async (_, url, id) => {
    const r = await download(url, p => emit('music:progress', { id, p }));
    r.cover = await saveCover(r.thumbnail_url);
    return r;
  });
  ipcMain.handle('music:thumb', (_, url) => thumb(url).catch(() => ''));
  ipcMain.handle('music:cover', (_, thumb) => saveCover(thumb));
  ipcMain.handle('music:reco', (_, o) => recommend({ ...o, seeds: (o?.seeds || []).slice(0, 14), max: Math.min(60, +o?.max || 30) }));
  ipcMain.handle('music:youtube', async (_, op) => {  // op : rien = ce qui est gardé, 'lire' = lire le compte, 'oublier'
    if (op === 'oublier') { writeDoc('youtube', null); return null; }
    if (op !== 'lire') return readDoc('youtube') || null;
    const r = await ytAccount(); if (r.login) writeDoc('youtube', r); return r;
  });
  ipcMain.handle('music:artist', (_, name) => artistTracks(String(name || '').slice(0, 100)));
  ipcMain.handle('music:artistPage', (_, name) => artistPage(String(name || '').slice(0, 100)));
  ipcMain.handle('music:albumPage', (_, q) => albumPage({ id: +q?.id || 0, artist: String(q?.artist || '').slice(0, 100), title: String(q?.title || '').slice(0, 200) }));
  ipcMain.handle('music:resolve', (_, artist, title, duration) => realSong(String(artist), String(title), +duration || 0));
  ipcMain.handle('music:radar', (_, artists) => radar(artists));
  ipcMain.handle('music:weekly', (_, queries, recent) => weekly(queries, recent));
  ipcMain.handle('music:exists', (_, names) => Object.fromEntries(names.map(n => [n, !!n && fs.existsSync(inside(MUSIC(), n))])));
  ipcMain.handle('music:coversExist', (_, names) => Object.fromEntries(names.map(n => [n, !!n && fs.existsSync(inside(COVERS(), n))])));
  ipcMain.handle('music:addFile', (_, src) => {  // an audio file of the PC, copied next to NeoMusic's songs (the rhythm game makes levels from it)
    if (!src || !fs.existsSync(src) || !/\.(mp3|m4a|aac|ogg|opus|wav|flac|webm)$/i.test(src)) throw new Error('fichier audio non pris en charge');
    fs.mkdirSync(MUSIC(), { recursive: true });
    const name = md5(src + fs.statSync(src).size).slice(0, 8) + '-' + safeName(path.basename(src)), dst = path.join(MUSIC(), name);
    if (!fs.existsSync(dst)) fs.copyFileSync(src, dst);
    return name;
  });
  ipcMain.handle('music:files', () => { try { return fs.readdirSync(MUSIC()); } catch { return []; } });
  ipcMain.handle('music:deleteFile', (_, name) => { const p = inside(MUSIC(), name); if (p) fs.rmSync(p, { force: true }); return true; });
  ipcMain.handle('music:reveal', (_, name) => { const p = inside(MUSIC(), name); if (p && fs.existsSync(p)) shell.showItemInFolder(p); else shell.openPath(MUSIC()); });
  ipcMain.handle('music:cacheLoad', () => readJ(CACHE()) || {});
  ipcMain.handle('music:cacheSave', (_, data) => { fs.mkdirSync(ROOT(), { recursive: true }); fs.writeFileSync(CACHE() + '.tmp', JSON.stringify(data)); fs.renameSync(CACHE() + '.tmp', CACHE()); return true; });
  ipcMain.handle('music:storage', () => ({ musics: dirSize(MUSIC()), covers: dirSize(COVERS()), cache: { bytes: (() => { try { return fs.statSync(CACHE()).size; } catch { return 0; } })(), count: 1 }, root: ROOT() }));
  ipcMain.handle('music:clearCache', () => { fs.rmSync(CACHE(), { force: true }); direct.clear(); return true; });
  ipcMain.handle('music:hotkeys', (_, map) => {
    for (const combo of Object.values(hotkeys)) if (combo && /(Ctrl|Alt|Shift)\+/.test(combo)) try { globalShortcut.unregister(accel(combo)); } catch {}
    hotkeys = map || {};
    return registerHotkeys();
  });
}

const discord = require('./discord-rpc');
module.exports = api => {
  register(api);
  api.ipcMain.handle('music:presence', (_, id, act) => discord.set(id, act));  // statut Discord « Écoute NeoMusic » (discord-rpc.js)
  return () => { discord.close(); for (const combo of Object.values(hotkeys)) if (combo && /(Ctrl|Alt|Shift)\+/.test(combo)) try { globalShortcut.unregister(accel(combo)); } catch {} };
};
module.exports.radar = radar;  // pour les tests
module.exports.recommend = recommend;
module.exports.sameSong = sameSong;
module.exports.artistTracks = artistTracks;
module.exports.findSongs = findSongs;
module.exports.readText = readText;
module.exports.radio = radio;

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


  if (!ctx.host) { view.textContent = "Ce plugin doit être approuvé par NeoDex pour s'ouvrir."; return; }
  const { el, toast, sfx, ask, newTab, pixIcon, PIX, WX } = ctx.host;
  const host = ctx.host;
  const folder = ctx.folder, legacy = ctx.legacy || {};
  if (!document.getElementById('muStyle')) { const st = document.createElement('style'); st.id = 'muStyle'; st.textContent = MU_CSS; document.head.append(st); }  // le style de NeoMusic vit dans le plugin
  view.innerHTML = HTML;
  const $ = id => id === "musicApp" ? view : (view.querySelector('#' + id) || document.getElementById(id));  // les identifiants de ta vue, sans toucher à ceux du reste de NeoDex
  const doc = async n => { try { return await folder.read(n); } catch { return null; } };
  const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  // ---- ton code d'origine ----
  /* NeoMusic: MuPlayer (NDesumeur) rebuilt inside NeoDex. Same layout, themes, vinyl, spectrum, waveform, playlists online / offline,
     imports, recommendations, stats, achievements, levels. The whole library lives in music.json (synced between PCs and in the backups);
     music files and covers are a cache on each PC (music-main.js), fetched again from their URL when a PC does not have them. Part 2: music2.js. */

  const MU_THEMES = {
    'Nova': {BG: '#101425', SIDEBAR: '#171B2E', CARD: '#202642', CARD_ALT: '#2B3154', BORDER: '#59658F', TEXT: '#F7F1FF', SUBTEXT: '#A6ADD1', ACCENT: '#C084FC', ACCENT_2: '#7DE2D1', DANGER: '#FF78A8', WARN: '#FFD166', HEART: '#FF8BD4'},
    'Onyx': {BG: '#0A0A0C', SIDEBAR: '#121214', CARD: '#1B1B1F', CARD_ALT: '#26262C', BORDER: '#4A4A54', TEXT: '#F5F5F7', SUBTEXT: '#9A9AA4', ACCENT: '#39FF88', ACCENT_2: '#FF3EA5', DANGER: '#FF4D4D', WARN: '#FFD166', HEART: '#FF6FA8'},
    'Grenat': {BG: '#14161C', SIDEBAR: '#1A1D24', CARD: '#20232C', CARD_ALT: '#2A2E38', BORDER: '#454A56', TEXT: '#F0F1F3', SUBTEXT: '#9CA1AD', ACCENT: '#6FA8FF', ACCENT_2: '#A9C6FF', DANGER: '#FF6B6B', WARN: '#FFD166', HEART: '#8FB8FF'},
    'Aube': {BG: '#0B1130', SIDEBAR: '#111A42', CARD: '#182458', CARD_ALT: '#22317A', BORDER: '#5A6FBE', TEXT: '#FFF6F0', SUBTEXT: '#B7C0EF', ACCENT: '#FF9E8A', ACCENT_2: '#FFD66B', DANGER: '#FF5C6C', WARN: '#FFD166', HEART: '#F48FB6'},
    'Ambre': {BG: '#191310', SIDEBAR: '#211A15', CARD: '#2B221B', CARD_ALT: '#3A2F25', BORDER: '#6B5640', TEXT: '#F5ECE0', SUBTEXT: '#C2AB8F', ACCENT: '#E0A65C', ACCENT_2: '#4FBFAE', DANGER: '#E8756B', WARN: '#E0BE7F', HEART: '#FF9E7A'},
    'Abyme': {BG: '#030A12', SIDEBAR: '#061019', CARD: '#0B1A29', CARD_ALT: '#12283D', BORDER: '#1F5C7A', TEXT: '#E7FBFF', SUBTEXT: '#7FC4D9', ACCENT: '#29DDBF', ACCENT_2: '#FF8F6B', DANGER: '#FF5D7A', WARN: '#FFD166', HEART: '#FFA487'},
    'Sakura': {BG: '#1A0E1E', SIDEBAR: '#22132A', CARD: '#2E1A38', CARD_ALT: '#3F2249', BORDER: '#7A3E86', TEXT: '#FFF0F8', SUBTEXT: '#DCA9D0', ACCENT: '#FF6FC4', ACCENT_2: '#7FE0B0', DANGER: '#FF5477', WARN: '#FFD166', HEART: '#FFA0D6'},
    'Crépuscule': {BG: '#120D26', SIDEBAR: '#1A1335', CARD: '#241A46', CARD_ALT: '#33265E', BORDER: '#6A4F9E', TEXT: '#FFF3EC', SUBTEXT: '#C6B0DA', ACCENT: '#FF9478', ACCENT_2: '#9C7DFF', DANGER: '#FF4D6D', WARN: '#FFC857', HEART: '#FF9EC0'},
    'Menthe': {BG: '#07161A', SIDEBAR: '#0C2126', CARD: '#122E34', CARD_ALT: '#1B4048', BORDER: '#2F7F80', TEXT: '#EAFFF8', SUBTEXT: '#8FD1C2', ACCENT: '#3DF2B5', ACCENT_2: '#7AD7FF', DANGER: '#FF6B7A', WARN: '#FFE07A', HEART: '#7DF0D0'},
    'Rubis': {BG: '#16060C', SIDEBAR: '#200A12', CARD: '#2E1019', CARD_ALT: '#421826', BORDER: '#96304A', TEXT: '#FFEFF2', SUBTEXT: '#D79AA8', ACCENT: '#FF3D63', ACCENT_2: '#FFB84D', DANGER: '#FF3D63', WARN: '#FFC857', HEART: '#FF7C98'},
    'Glacier': {BG: '#0A1420', SIDEBAR: '#101D2E', CARD: '#172A40', CARD_ALT: '#223C58', BORDER: '#5F8FB8', TEXT: '#F2FAFF', SUBTEXT: '#9DBBD6', ACCENT: '#7CD4FF', ACCENT_2: '#C8F1FF', DANGER: '#FF7B8A', WARN: '#FFE08A', HEART: '#A8E4FF'},
    'Cuivre': {BG: '#170D08', SIDEBAR: '#20130C', CARD: '#2D1B11', CARD_ALT: '#40271A', BORDER: '#9A5A34', TEXT: '#FFF0E4', SUBTEXT: '#CFA68A', ACCENT: '#E8793A', ACCENT_2: '#5FD3B8', DANGER: '#E5585A', WARN: '#F2C14E', HEART: '#FF9A6A'},
    'Lavande': {BG: '#13102A', SIDEBAR: '#1B1738', CARD: '#251F4A', CARD_ALT: '#352C66', BORDER: '#7E6FC8', TEXT: '#F5F1FF', SUBTEXT: '#B9B0E6', ACCENT: '#B79CFF', ACCENT_2: '#FFB3E6', DANGER: '#FF6F91', WARN: '#FFD98A', HEART: '#FFA8E0'},
    'Forêt': {BG: '#08140C', SIDEBAR: '#0E1E13', CARD: '#15291B', CARD_ALT: '#1F3B28', BORDER: '#3F8A55', TEXT: '#EEFBEF', SUBTEXT: '#98C9A2', ACCENT: '#6BE585', ACCENT_2: '#E6D36A', DANGER: '#F0645A', WARN: '#E6D36A', HEART: '#B5F08F'},
    'Océan': {BG: '#04101F', SIDEBAR: '#071A30', CARD: '#0B2642', CARD_ALT: '#123A5E', BORDER: '#2A78B5', TEXT: '#EAF6FF', SUBTEXT: '#8DB9DE', ACCENT: '#2BA8FF', ACCENT_2: '#2EE6C9', DANGER: '#FF6B81', WARN: '#FFD36B', HEART: '#6FD8FF'},
    'Soleil': {BG: '#1C1405', SIDEBAR: '#271C07', CARD: '#352709', CARD_ALT: '#4A360E', BORDER: '#B8861C', TEXT: '#FFF8E0', SUBTEXT: '#DCC27A', ACCENT: '#FFB84D', ACCENT_2: '#FF7A3C', DANGER: '#F25C54', WARN: '#FFD65A', HEART: '#FFB05A'},
    'Cyber': {BG: '#0C0C0F', SIDEBAR: '#131318', CARD: '#1C1C24', CARD_ALT: '#2A2A36', BORDER: '#FFE600', TEXT: '#F8F8F2', SUBTEXT: '#A6A6B8', ACCENT: '#FFE600', ACCENT_2: '#00F0FF', DANGER: '#FF2E63', WARN: '#FFE600', HEART: '#FF2E93'},
    'Néon': {BG: '#05010D', SIDEBAR: '#0B0316', CARD: '#140626', CARD_ALT: '#1E0A38', BORDER: '#4B3480', TEXT: '#F3ECFF', SUBTEXT: '#B39DDB', ACCENT: '#9C82F2', ACCENT_2: '#B8DE6E', DANGER: '#FF3B5C', WARN: '#FFD166', HEART: '#FF6FB8'},
    'Hyperespace': {BG: '#080B1A', SIDEBAR: '#0D1226', CARD: '#141B36', CARD_ALT: '#1D274A', BORDER: '#3F5590', TEXT: '#F0F5FF', SUBTEXT: '#9FB0D8', ACCENT: '#6FA8FF', ACCENT_2: '#C58BFF', DANGER: '#FF6480', WARN: '#FFDF8A', HEART: '#FF9AC8'},
    'Orage': {BG: '#0A0A18', SIDEBAR: '#101024', CARD: '#181934', CARD_ALT: '#232548', BORDER: '#4B4F92', TEXT: '#F3F3FF', SUBTEXT: '#A9AAD6', ACCENT: '#8E8CFF', ACCENT_2: '#6FE0F0', DANGER: '#FF6282', WARN: '#F6DC86', HEART: '#E39BFF'},
    'Kyoto': {BG: '#0D0D10', SIDEBAR: '#141418', CARD: '#1D1D22', CARD_ALT: '#29292F', BORDER: '#55555F', TEXT: '#F7F5F2', SUBTEXT: '#A8A6A8', ACCENT: '#E2574C', ACCENT_2: '#E8C27A', DANGER: '#FF5A4F', WARN: '#F0CE88', HEART: '#FF8A7A'},
    'Disco': {BG: '#120A18', SIDEBAR: '#1A0F22', CARD: '#251631', CARD_ALT: '#341F45', BORDER: '#7A3F8C', TEXT: '#FFF2FC', SUBTEXT: '#CFA6D2', ACCENT: '#FF62C0', ACCENT_2: '#FFC65C', DANGER: '#FF5470', WARN: '#FFD873', HEART: '#7FD6FF'},
    'Signal': {BG: '#08080F', SIDEBAR: '#0E0E18', CARD: '#161624', CARD_ALT: '#212134', BORDER: '#44446C', TEXT: '#F4F6FF', SUBTEXT: '#A3A6C8', ACCENT: '#4DE0FF', ACCENT_2: '#FF4FA0', DANGER: '#FF4766', WARN: '#FFE066', HEART: '#B06BFF'},
    'Braise': {BG: '#120C0B', SIDEBAR: '#1A1211', CARD: '#241917', CARD_ALT: '#32231F', BORDER: '#7A4434', TEXT: '#FFF2EA', SUBTEXT: '#CFA898', ACCENT: '#FF7038', ACCENT_2: '#FFC05A', DANGER: '#F04A3A', WARN: '#FFD27A', HEART: '#FF9470'},
    'Trou noir': {BG: '#0B0C0E', SIDEBAR: '#121316', CARD: '#1A1C20', CARD_ALT: '#262930', BORDER: '#565C68', TEXT: '#F5F7FA', SUBTEXT: '#A4ABB8', ACCENT: '#DDE4F0', ACCENT_2: '#7FD8C8', DANGER: '#F0606A', WARN: '#EED68C', HEART: '#F29AB0'},
  };
  // chaque thème a sa police, comme les styles de NeoDex (polices de NeoDex, fonts.css) ; « Police » dans les options en impose une autre
  const MU_FONTS = {classique: ['Classique', "'Pixelify Clair'"], vt: ['Terminal', "'X VT323'"], pixel: ['Ronde', "'Pixelify Sans'"], jersey: ['Arcade', "'Jersey 10'"], dot: ['Grimoire', "'DotGothic16'"]};
  const MU_THEME_FONT = {Onyx: 'vt', Aube: 'pixel', Ambre: 'vt', Abyme: 'dot', Sakura: 'pixel', 'Crépuscule': 'pixel', Menthe: 'vt', Rubis: 'pixel', Glacier: 'pixel', Cuivre: 'vt', Lavande: 'dot', 'Forêt': 'dot', Soleil: 'pixel', Cyber: 'vt', 'Néon': 'vt', Hyperespace: 'vt', Disco: 'pixel', Signal: 'vt', Braise: 'pixel'};  // Arcade (très serrée, minuscule en petit) n'est plus la police d'un thème, seulement un choix
  const muFont = (theme = mu.settings.theme) => (MU_FONTS[mu.settings.font] || MU_FONTS[MU_THEME_FONT[theme]] || MU_FONTS.classique)[1];
  const MU_THEME_LEVEL = {Onyx: 2, Lavande: 4, Grenat: 5, Ambre: 7, Sakura: 8, Cyber: 9, Abyme: 13, 'Forêt': 17, 'Néon': 20, 'Crépuscule': 22, Aube: 26, Kyoto: 29, Glacier: 33, Disco: 35, Soleil: 38, Hyperespace: 40, Orage: 42, Rubis: 44, Cuivre: 47, Signal: 49, Braise: 53, 'Trou noir': 60};  // Nova, Océan et Menthe sont là dès le début
  const MU_BANDS = [31, 62, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
  const MU_PRESETS = {
    'Normal': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], 'Bass boost': [3, 5, 6, 3, 1, 0, 0, 0, 0, 0], 'Bass extreme': [4, 8, 7, 3, 1, 0, 0, 0, 0, 0], 'Treble': [0, 0, 0, 0, 0, 0, 1, 2, 5, 6],
    'Rock': [0, 2, 4, 1, -1, -2, 0, 3, 2, 0], 'Electronic': [3, 5, 3, 1, 0, 0, 0, 1, 4, 5], 'Vocal': [0, 0, 0, -2, -3, -1, 3, 2, 0, 0], 'Custom': null,
  };
  const MU_SYSTEM = ['Favoris', 'Radar des sorties', 'Découvertes de la semaine'];
  const MU_SHORTCUTS = [  // [setting, label, action, default]
    ['play', 'Lecture / pause', 'toggle', 'Ctrl+Alt+Space'], ['previous', 'Morceau précédent', 'prev', 'Ctrl+Alt+Left'], ['next', 'Morceau suivant', 'next', 'Ctrl+Alt+Right'],
    ['volumeUp', 'Volume +', 'volUp', 'Ctrl+Alt+Up'], ['volumeDown', 'Volume -', 'volDown', 'Ctrl+Alt+Down'], ['mute', 'Muet / rétablir le son', 'mute', 'Ctrl+Alt+M'],
    ['seekForward', 'Avancer de 10 s', 'fwd', 'Ctrl+Alt+Shift+Right'], ['seekBackward', 'Reculer de 10 s', 'back', 'Ctrl+Alt+Shift+Left'], ['shuffle', 'Lecture aléatoire', 'shuffle', 'Ctrl+Alt+S'],
    ['favorite', 'Favori (morceau en cours)', 'fav', 'Ctrl+Alt+F'], ['fullscreen', 'Plein écran', 'fullscreen', 'F11'], ['mini', 'Mode petit lecteur', 'mini', 'Ctrl+Alt+P'],
  ];
  const MU_ACHIEVEMENTS = [
    ['first_play', 'Premier pas', 'Écoute ta toute première musique.'], ['hundred_plays', 'Centurion', 'Écoute 100 morceaux au total (lectures cumulées).'],
    ['five_hundred_unique', '500 nuances de son', 'Écoute 500 morceaux différents.'], ['thousand_plays', 'Millénaire sonore', 'Atteins 1000 lectures au total.'],
    ['marathon', 'Marathonien', 'Cumule 24h de temps d\'écoute réel.'], ['full_week', 'Semaine complète', 'Cumule 168h (une semaine) de temps d\'écoute réel.'],
    ['insomniac', 'Insomniaque mélomane', 'Écoute une musique entre 2h et 5h du matin.'], ['streak_3', '3 jours d\'affilée', 'Écoute au moins une musique 3 jours de suite.'],
    ['streak_7', '7 jours d\'affilée', 'Écoute au moins une musique 7 jours de suite.'], ['streak_30', '30 jours d\'affilée', 'Écoute au moins une musique 30 jours de suite.'],
    ['streak_100', '100 jours d\'affilée', 'Écoute au moins une musique 100 jours de suite.'], ['weekend_warrior', 'Weekend warrior', 'Écoute de la musique chaque samedi et dimanche d\'un mois complet.'],
    ['explorer_50_artists', 'Explorateur', 'Découvre 50 artistes différents.'], ['fresh_out', 'Petit nouveau', 'Écoute un morceau ajouté à ta bibliothèque il y a moins de 24h.'],
    ['first_favorite', 'Coup de cœur', 'Ajoute ton tout premier favori.'], ['fifty_favorites', 'Grand collectionneur', 'Ajoute 50 favoris.'],
    ['loyal_fan', 'Fidèle', 'Écoute le même morceau 50 fois.'], ['obsession', 'Obsession', 'Écoute le même morceau 10 fois dans la même journée.'],
    ['architect', 'Architecte', 'Crée ta première playlist.'], ['dj_in_training', 'DJ en herbe', 'Crée 10 playlists.'], ['mega_playlist', 'Méga playlist', 'Construis une playlist de 100 morceaux ou plus.'],
    ['early_bird', 'Lève-tôt', 'Écoute une musique avant 7h du matin.'], ['night_owl', 'Oiseau de nuit', 'Écoute une musique après minuit.'],
    ['sunday_ritual', 'Rituel du dimanche', 'Écoute de la musique chaque dimanche d\'un mois complet.'], ['one_year', 'Un an ensemble', 'Utilise NeoMusic pendant 1 an depuis sa première utilisation.'],
    ['new_years_eve', 'Réveillon musical', 'Écoute de la musique un 31 décembre.'], ['christmas', 'Musique de Noël', 'Écoute de la musique un 25 décembre.'],
    ['customizer', 'Personnalisation', 'Change le thème de l\'application.'], ['hidden_font', 'Police cachée', 'Débloque la police bonus via le code Discord.'],
    ['shortcut_pro', 'Raccourcis pro', 'Utilise un raccourci clavier 10 fois.'], ['lucky', 'Chanceux', 'Retombe deux fois de suite sur le même morceau en lecture aléatoire.'],
    ['friday_13', 'Vendredi 13', 'Écoute de la musique un vendredi 13.'], ['palindrome', 'Palindrome', 'Écoute de la musique à une heure miroir (ex: 12:12, 21:21).'],
    ['grand_prince', 'Grand prince', 'Reviens après 30 jours d\'absence, ou écoute 30 jours d\'affilée.'],

    // 2.7.0 : 25 succès par paliers (muPaliers), pour arriver à plus de 100 avec ceux que NeoDex ajoute lui-même
    ['plays_10', 'Mise en route', 'Écoute 10 morceaux au total.'], ['plays_50', 'Bonne oreille', 'Écoute 50 morceaux au total.'],
    ['plays_250', 'Mélomane', 'Écoute 250 morceaux au total.'], ['plays_500', 'Habitué des ondes', 'Écoute 500 morceaux au total.'],
    ['plays_2500', 'Discothèque vivante', 'Atteins 2500 lectures au total.'], ['plays_5000', 'Infatigable', 'Atteins 5000 lectures au total.'],
    ['plays_10000', 'Dix mille', 'Atteins 10 000 lectures au total.'], ['listen_1', 'Première heure', 'Cumule 1 h de temps d\'écoute réel.'],
    ['listen_10', 'Dix heures de son', 'Cumule 10 h de temps d\'écoute réel.'], ['listen_100', 'Cent heures', 'Cumule 100 h de temps d\'écoute réel.'],
    ['listen_500', 'Bande-son de ma vie', 'Cumule 500 h de temps d\'écoute réel.'], ['songs_50', 'Curieux', 'Écoute 50 morceaux différents.'],
    ['songs_100', 'Éclectique', 'Écoute 100 morceaux différents.'], ['songs_1000', 'Encyclopédie', 'Écoute 1000 morceaux différents.'],
    ['artists_10', 'Premières rencontres', 'Découvre 10 artistes différents.'], ['artists_100', 'Grand voyageur', 'Découvre 100 artistes différents.'],
    ['artists_250', 'Carnet d\'adresses', 'Découvre 250 artistes différents.'], ['favs_10', 'Petit trésor', 'Ajoute 10 favoris.'],
    ['favs_100', 'Coffre à pépites', 'Ajoute 100 favoris.'], ['favs_250', 'Musée personnel', 'Ajoute 250 favoris.'],
    ['playlists_3', 'Bien rangé', 'Crée 3 playlists.'], ['playlists_25', 'Bibliothécaire', 'Crée 25 playlists.'],
    ['song_100', 'Disque rayé', 'Écoute le même morceau 100 fois.'], ['streak_14', '14 jours d\'affilée', 'Écoute au moins une musique 14 jours de suite.'],
    ['streak_365', 'Une année en musique', 'Écoute au moins une musique 365 jours de suite.'],

    // 3.0.0 : les conseils, les visualiseurs, les platines, les thèmes et de nouveaux paliers
    ['for_you', 'Rien que pour toi', 'Ouvre la fenêtre « Pour toi ».'], ['reco_1', 'Bon conseil', 'Écoute jusqu\'au bout, ou garde, une musique conseillée.'], ['reco_10', 'Oreille ouverte', 'Adopte 10 musiques conseillées.'],
    ['reco_50', 'Chasseur de pépites', 'Adopte 50 musiques conseillées.'], ['reco_200', 'Goûts sans frontières', 'Adopte 200 musiques conseillées.'], ['youtube_link', 'Deux mondes', 'Relie ton YouTube à NeoMusic.'],
    ['all_tapes', 'Boîte à cassettes', 'Ouvre les cinq mix en cassette.'], ['artist_radio', 'Dans son univers', 'Écoute autour d\'un artiste.'], ['import_1', 'Déménagement', 'Importe une playlist venue d\'ailleurs.'],
    ['vis_change', 'Autre regard', 'Change de visualiseur.'], ['vis_all', 'Lumière et son', 'Essaie les six visualiseurs.'], ['look_bare', 'Sans socle', 'Choisis un lecteur sans socle.'],
    ['deck_first', 'Première platine', 'Pose ton disque sur une platine.'], ['deck_5', 'Ébéniste', 'Essaie 5 socles différents.'], ['deck_all', 'Salon hi-fi', 'Essaie tous les socles de platine.'],
    ['theme_5', 'Caméléon', 'Essaie 5 thèmes.'], ['theme_15', 'Garde-robe', 'Essaie 15 thèmes.'], ['theme_all', 'Toutes les couleurs', 'Essaie tous les thèmes.'],
    ['deluxe_on', 'Grand luxe', 'Allume l\'interface Deluxe.'], ['sleep_timer', 'Bonne nuit', 'Règle le mode sommeil.'], ['alarm_set', 'Debout en musique', 'Programme le réveil musical.'],
    ['level_25', 'Niveau 25', 'Atteins le niveau 25.'], ['level_50', 'Niveau 50', 'Atteins le niveau 50.'], ['level_100', 'Niveau 100', 'Atteins le niveau 100.'],
    ['level_150', 'Niveau 150', 'Atteins le niveau 150.'], ['level_200', 'Niveau 200', 'Atteins le niveau 200.'], ['plays_25000', 'Légende du sillon', 'Atteins 25 000 lectures au total.'],
    ['listen_1000', 'Mille heures', 'Cumule 1000 h de temps d\'écoute réel.'], ['songs_2500', 'Tour du monde', 'Écoute 2500 morceaux différents.'], ['artists_500', 'Festival permanent', 'Découvre 500 artistes différents.'],
    ['favs_500', 'Cœur immense', 'Ajoute 500 favoris.'],
  ];
  const MU_OWN = 'Mon ordre';
  const MU_ROW = 63, MU_TILE_W = 153, MU_TILE_H = 237, MU_GAP = 9;

  // algo:début (sans interface ni réseau : test-algo.js les essaie dans node)
  const muNorm = s => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const muArtists = a => (a || '').split(/\s*(?:,|;|&|\bfeat\.?|\bft\.?|\sx\s)\s*/i).map(x => x.trim()).filter(x => x && x !== 'Inconnu');
  const muName = t => { const n = t.display_title || t.file || '', a = t.author || ''; return a && n.endsWith(' - ' + a) ? n.slice(0, -a.length - 3) : n; };  // « Titre - Artiste » enregistré, le titre seul affiché
  const muKeyOf = t => { const a = muNorm(muArtists(t.author)[0]); let n = muNorm(muName(t).replace(/\s*[([](?:official|officiel|audio|video|clip|lyrics?|hd|hq|4k|feat|ft|prod|visuali[sz]er|m\/?v)\b[^)\]]*[)\]]/gi, ' ')); if (a && n.startsWith(a + ' ')) n = n.slice(a.length + 1); return n + '|' + a; };  // la même chanson venue de deux vidéos donne la même clé
  const muMemo = f => { const C = new WeakMap(); return t => { const s = t.display_title + '\n' + t.author, c = C.get(t); if (c?.s === s) return c.v; const v = f(t); C.set(t, {s, v}); return v; }; };  // refaire la clé de 5 000 titres figeait la recherche et les mix
  const muSongKey = muMemo(muKeyOf);
  const muSeedRand = str => { let a = 7; for (const c of str) a = Math.imul(a ^ c.charCodeAt(0), 16777619); return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  /* tes artistes, du plus au moins aimé. Les écoutes récentes comptent bien plus que les vieilles (chaque mois passé pèse un tiers de moins),
     le nombre total compte peu à peu moins (100 écoutes ne valent pas 100 fois une écoute), et un artiste dont tu passes les morceaux descend. */
  function muTasteOf({stats = {}, favs = [], lists = [], skips = {}, cur = null, now = new Date()}) {
    const w = new Map(), names = new Map(), add = (who, n) => muArtists(who).forEach((a, i) => { const k = muNorm(a); if (!k) return; if (!names.has(k)) names.set(k, a); w.set(k, (w.get(k) || 0) + (i ? n / 2 : n)); });
    for (const [a, n] of Object.entries(stats.artists || {})) add(a, 2 * Math.log2(1 + n));
    for (const [m, M] of Object.entries(stats.months || {})) { const [y, mo] = m.split('-').map(Number), age = Math.max(0, (now.getFullYear() - y) * 12 + now.getMonth() + 1 - mo); for (const [a, n] of Object.entries(M.artists || {})) add(a, 5 * Math.log2(1 + n) * .65 ** age); }
    const own = {}; for (const [l, per, cap] of [[favs, 3, 15], [lists, .5, 4]]) { const c = {}; for (const t of l) c[t.author || ''] = (c[t.author || ''] || 0) + per; for (const [a, n] of Object.entries(c)) add(a, Math.min(cap, n)); }
    for (const t of [...favs, ...lists]) if (skips[muSongKey(t)]) { const k = muNorm(muArtists(t.author)[0]); (own[k] ||= new Map()).set(muSongKey(t), skips[muSongKey(t)]); }
    for (const [k, m] of Object.entries(own)) { const sk = [...m.values()].reduce((a, b) => a + b, 0), pl = Object.entries(stats.artists || {}).reduce((a, [x, n]) => a + (muNorm(muArtists(x)[0]) === k ? n : 0), 0); if (w.has(k)) w.set(k, w.get(k) * Math.max(.2, Math.min(1, (pl + 3) / (pl + 3 + sk * 2)))); }
    if (cur) add(cur.author, 12);
    return [...w].map(([k, x]) => ({artist: names.get(k), w: x})).sort((p, q) => q.w - p.w);
  }
  /* l'ordre aléatoire : au hasard, mais jamais deux fois le même artiste de suite quand on peut l'éviter, ce que tu viens d'entendre
     repasse plus tard, ce que tu passes souvent aussi. La playlist enregistrée ne change pas. */
  function muSmartOrder(list, {skips = {}, now = Date.now() / 1000, rand = Math.random, gap = 4} = {}) {
    const who = t => muNorm(muArtists(t.author)[0]) || muSongKey(t), kinds = new Set(list.map(who)).size, g = Math.min(gap, kinds - 1), out = [];
    const pool = list.map(t => { const ago = now - (+t.last_played || 0), w = (ago < 3 * 3600 ? .12 : ago < 86400 ? .5 : ago < 7 * 86400 ? .8 : 1) / (1 + (skips[muSongKey(t)] || 0) * .6); return {t, k: who(t), s: rand() ** (1 / w)}; }).sort((a, b) => b.s - a.s);
    const left = new Map(); for (const x of pool) left.set(x.k, (left.get(x.k) || 0) + 1);
    while (pool.length) {
      const last = out.slice(-g).map(x => x.k); let big; for (const [k, n] of left) if (n * 2 > pool.length) { if (last.at(-1) !== k) big = k; break; }  // un artiste qui remplit plus de la moitié de ce qui reste passe dès qu'il peut
      let i = big ? pool.findIndex(x => x.k === big) : g > 0 ? pool.findIndex(x => !last.includes(x.k)) : 0;
      if (i < 0) i = Math.max(0, pool.findIndex(x => x.k !== last.at(-1)));
      const [x] = pool.splice(i, 1); left.set(x.k, left.get(x.k) - 1); out.push(x);
    }
    return out.map(x => x.t);
  }
  /* les mix du jour, faits avec ta bibliothèque : le même mix toute la journée, un autre demain.
     energy[clé] : l'énergie mesurée sur le son des morceaux déjà écoutés ; un morceau jamais mesuré prend la moyenne de son artiste. */
  function muMixOf(kind, {tracks, plays = {}, favs = new Set(), energy = {}, parts = {}, skips = {}, now = new Date(), max = 30}) {
    const seen = new Set(), all = tracks.filter(t => { const k = muSongKey(t); return !seen.has(k) && seen.add(k); }), rand = muSeedRand(kind + now.toDateString()), sec = now / 1000;
    const n = t => plays[t.display_title] || 0, liked = t => (Math.log2(1 + n(t)) + (favs.has(muSongKey(t)) ? 3 : 0)) / (1 + (skips[muSongKey(t)] || 0));
    let list = [];
    if (kind === 'energie' || kind === 'calme') {
      const by = {}; for (const t of all) { const e = energy[muSongKey(t)]; if (e != null) (by[muNorm(t.author)] ||= []).push(e); }
      const known = all.map(t => { const a = by[muNorm(t.author)]; return {t, e: energy[muSongKey(t)] ?? (a ? a.reduce((x, y) => x + y, 0) / a.length : null)}; }).filter(x => x.e != null).sort((a, b) => a.e - b.e);
      if (known.length >= 8) { const cut = Math.ceil(known.length * .4); list = (kind === 'calme' ? known.slice(0, cut) : known.slice(-cut)).map(x => x.t); }
    } else if (kind === 'moment') {
      const p = muDayPart(now), heard = all.map(t => { const c = parts[muSongKey(t)] || [0, 0, 0, 0], sum = c.reduce((a, b) => a + b, 0); return {t, r: sum ? c[p] / sum : 0, c: c[p]}; }).filter(x => x.c > 0 && x.r >= .4);  // ce que tu écoutes surtout à cette heure-ci
      if (heard.length >= 5) list = heard.sort((a, b) => b.c * b.r - a.c * a.r).map(x => x.t);
    } else if (kind === 'retrouvailles') list = all.filter(t => liked(t) >= 1.5 && t.last_played && sec - t.last_played > 45 * 86400);
    const per = {}, picked = list.map(t => ({t, s: (liked(t) + 1) * (.35 + rand())})).sort((a, b) => b.s - a.s).filter(({t}) => { const a = muNorm(t.author); return (per[a] = (per[a] || 0) + 1) <= 4; }).slice(0, max).map(x => x.t);
    return muSmartOrder(picked, {skips, now: sec, rand});
  }
  const muDayPart = d => { const h = d.getHours(); return h >= 5 && h < 12 ? 0 : h >= 12 && h < 18 ? 1 : h >= 18 && h < 23 ? 2 : 3; };  // matin, après-midi, soir, nuit
  /* l'énergie d'un morceau (0 calme, 1 à fond) : combien de coups par seconde, leur force, et la part d'aigus. Indépendante du volume. */
  function muEnergyOf(ch, rate) {
    const hop = Math.round(rate / 40), n = Math.floor(ch.length / hop); if (n < 80) return null; const env = new Float32Array(n); let lo = 0, hi = 0;
    for (let i = 0; i < n; i++) { let s = 0; for (let j = i * hop + 1; j < (i + 1) * hop; j += 2) { const v = ch[j], d = v - ch[j - 1]; s += v * v; hi += d * d; lo += v * v; } env[i] = Math.sqrt(s / hop * 2); }
    let mean = 0; for (const v of env) mean += v; mean /= n; if (mean < 1e-5) return 0;
    let flux = 0, hits = 0, last = -9; for (let i = 1; i < n; i++) { const d = (env[i] - env[i - 1]) / mean; if (d > 0) flux += d; if (d > .45 && i - last > 6) { hits++; last = i; } }
    const f = Math.min(1, flux / n / .22), h = Math.min(1, hits / (n / 40) / 2.6), b = Math.min(1, Math.sqrt(hi / (lo || 1)) / .55);
    return Math.round((.4 * f + .35 * h + .25 * b) * 1000) / 1000;
  }
  /* les morceaux d'où partent les recommandations : ceux que tu écoutes le plus, tes favoris, les récents, tirés un peu au hasard pour que les idées
     changent d'un jour à l'autre ; jamais plus de deux du même artiste. yt : ce que tu aimes et regardes sur YouTube, si tu l'as relié. */
  function muSeedsOf({tracks = [], taste = [], plays = {}, favs = new Set(), skips = {}, yt = [], cur = null, now = Date.now() / 1000, rand = Math.random, max = 10}) {
    const tw = new Map(taste.map(x => [muNorm(x.artist), x.w])), top = Math.max(1, ...taste.map(x => x.w)), all = new Map();
    const add = (t, w) => { const k = muSongKey(t), a = muArtists(t.author)[0]; if (!a || !w) return; const o = all.get(k); if (!o || o.w < w) all.set(k, {title: muName(t), artist: a, url: t.url || '', w: w + (o?.w || 0) * .2}); };
    for (const t of tracks) { const k = muSongKey(t), age = t.last_played ? (now - t.last_played) / 864e2 : 400, a = muNorm(muArtists(t.author)[0]); add(t, (.25 + (tw.get(a) || 0) / top) * (1 + Math.log2(1 + (plays[t.display_title] || 0))) * (favs.has(k) ? 1.6 : 1) * (.45 + .55 * Math.exp(-age / 45)) / (1 + (skips[k] || 0) * .7)); }
    const best = Math.max(1, ...[...all.values()].map(x => x.w)); yt.forEach((t, i) => add({display_title: t.title, author: t.artist, url: t.url}, best * (t.like ? .55 : .4) * (1 - .6 * i / yt.length)));
    const fromYt = new Set(yt.map(t => muSongKey({display_title: t.title, author: t.artist}))), room = yt.length ? Math.round(max * .7) : max;  // YouTube a toujours sa part, sans prendre toute la place
    const per = {}, out = [], list = [...all].map(([k, x]) => ({...x, yt: fromYt.has(k), r: (.35 + .65 * rand()) ** 1.2 * x.w})).sort((a, b) => b.r - a.r);
    if (cur) { const a = muArtists(cur.author)[0]; if (a) { out.push({title: muName(cur), artist: a, url: cur.url || '', w: best}); per[muNorm(a)] = 1; } }
    for (const [lib, cap] of [[true, room], [false, max], [true, max]]) for (const x of list) { const a = muNorm(x.artist); if (out.length >= cap) break; if (x.yt === lib) continue; if ((per[a] = (per[a] || 0) + 1) > 2 || out.some(o => muNorm(o.title) === muNorm(x.title) && muNorm(o.artist) === a)) continue; out.push({title: x.title, artist: x.artist, url: x.url, w: x.w}); }
    const mx = Math.max(...out.map(x => x.w), 1e-6); return out.map(x => ({...x, w: Math.round(100 * Math.max(.15, x.w / mx)) / 100}));
  }
  // ce que tes réactions apprennent : écouté en entier ou ajouté = plus de cet artiste et de cette source ; passé ou refusé = moins
  function muLearn(R, x, good) { R.artist ||= {}; R.src ||= {}; const a = muNorm(muArtists(x.artist || x.author)[0]); if (a) R.artist[a] = Math.max(.15, Math.min(2, (R.artist[a] ?? 1) * (good == null ? .9 : good ? 1.25 : .7))); for (const s of x.src || []) R.src[s] = Math.max(.6, Math.min(1.5, (R.src[s] ?? 1) * (good == null ? 1 : good ? 1.03 : .985))); const ks = Object.keys(R.artist); if (ks.length > 600) delete R.artist[ks[0]]; return R; }
  const muMoved = (L, from, to) => { const s = new Set(from), out = (_, i) => !s.has(i); return [...L.slice(0, to).filter(out), ...L.filter((_, i) => s.has(i)), ...L.slice(to).filter((_, i) => out(0, i + to))]; };  // les lignes « from » posées avant la ligne « to »
  // algo:fin

  /* ---------- helpers ---------- */
  function mh(sel, props, ...kids) {  // mh('div.a#b', {text, onclick, style, ...attrs}, children...)
    const m = /^([a-z0-9]*)(.*)$/i.exec(sel), e = document.createElement(m[1] || 'div');
    for (const x of m[2].matchAll(/([.#])([\w-]+)/g)) x[1] === '.' ? e.classList.add(x[2]) : e.id = x[2];
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k === 'style' && typeof v === 'object') Object.assign(e.style, v);
      else if (k === 'text') e.textContent = v; else if (k === 'html') e.innerHTML = v;
      else if (k.startsWith('on') || k === 'value' || k === 'checked' || k === 'disabled') e[k] = v;
      else e.setAttribute(k, v === true ? '' : v);
    }
    e.append(...kids.flat().filter(k => k != null && k !== false));
    return e;
  }
  const muTime = s => { s = Math.max(0, Math.floor(+s || 0)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };
  const muClock = s => { s = Math.max(0, Math.floor(+s || 0)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };  // "00:00 / 03:45" like MuPlayer's progress
  const muParse = t => String(t || '').split(':').reduce((a, p) => a * 60 + (+p || 0), 0);
  const muId = t => t ? (t.url ? 'url:' + t.url : 'file:' + (t.file || '')) : '';
  const muDur = t => +t.duration || muParse(t.song_length);
  const muToday = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const muStamp = (d = new Date()) => muToday(d) + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  const muWeek = (d = new Date()) => { const y0 = new Date(d.getFullYear(), 0, 1), yday = Math.floor((d - y0) / 864e5), wd = (d.getDay() + 6) % 7; return d.getFullYear() + '-W' + String(Math.floor((yday + 7 - wd) / 7)).padStart(2, '0'); };  // Python's %Y-W%W
  // platine:début (recopié tel quel dans widget.js par tools/widget-sync.js)
  const muHex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
  const muShade = (h, f) => '#' + muHex(h).map(c => Math.round(f >= 0 ? c + (255 - c) * f : c * (1 + f)).toString(16).padStart(2, '0')).join('');
  const muBlend = (a, b, k) => { const x = muHex(a), y = muHex(b); return '#' + x.map((c, i) => Math.round(c + (y[i] - c) * k).toString(16).padStart(2, '0')).join(''); };
  // platine:fin
  const muLog = [];
  const muWarn = (where, e) => { muLog.push(muStamp() + '  ' + where + ' : ' + (e?.message || e)); if (muLog.length > 300) muLog.shift(); };

  /* ---------- the library (music.json) ---------- */
  const MU_DEFAULT_SETTINGS = {theme: 'Nova', volume: .5, equalizer: 'Normal', eqBands: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], limiter: false, balance: 0, visualizer: true, vinyl: true,
    shuffle: false, repeat: 'all', miniForm: 'bande', replaygain: true, dateAdded: false, releaseDate: false, mini: false, gallery: false, noImages: false, weeklyWeek: '', superVis: false, deckLuxe: true, deckStyle: '', deckBase: '', deckArm: '', deluxe: false, recoSeen: [], shortcuts: {}};
  function muBlank() {
    return {v: 1, settings: {...MU_DEFAULT_SETTINGS}, playlists: MU_SYSTEM.map(name => ({name, mode: 'offline', tracks: []})),
      stats: {plays: 0, seconds: 0, songs: {}, songs_time: {}, artists: {}, artists_time: {}, daily: {}, history: [], xp_level_seen: 1},
      achievements: {unlocked: {}, progress: {unique_songs: [], unique_artists: [], streak_count: 0, last_active_date: null, first_seen_date: muToday(), obsession_date: null, obsession_counts: {},
        weekend_month: null, weekend_days: [], sunday_month: null, sunday_days: [], playlists_created: 0, shortcut_uses: 0, last_shuffle_identity: null}},
      trash: [], session: null};
  }
  function muRepair(d) {  // older or partial saves: every field exists, the 3 system playlists come first
    const b = muBlank();
    d = d && typeof d === 'object' ? d : b;
    d.settings = {...b.settings, ...d.settings}; d.settings.shortcuts ||= {};
    if (!Array.isArray(d.settings.eqBands) || d.settings.eqBands.length !== 10) d.settings.eqBands = [...b.settings.eqBands];
    d.playlists = Array.isArray(d.playlists) ? d.playlists.filter(p => p?.name) : [];
    for (const p of d.playlists) { p.tracks = Array.isArray(p.tracks) ? p.tracks.filter(t => t && (t.url || t.file)) : []; p.mode = p.mode === 'online' ? 'online' : 'offline'; }
    const sys = MU_SYSTEM.map(n => d.playlists.find(p => p.name.normalize('NFC').trim() === n) || {name: n, mode: 'offline', tracks: []});
    d.playlists = [...sys, ...d.playlists.filter(p => !MU_SYSTEM.includes(p.name.normalize('NFC').trim()))];
    d.stats = {...b.stats, ...d.stats}; d.achievements = {unlocked: {...d.achievements?.unlocked}, progress: {...b.achievements.progress, ...d.achievements?.progress}};
    d.trash = Array.isArray(d.trash) ? d.trash : [];
    return d;
  }
  let mu = null, muCache = {}, muSaveTimer = null, muCacheDirty = false, muLoaded = null;
  const muSave = (ms = 1200) => { clearTimeout(muSaveTimer); muSaveTimer = setTimeout(() => { muSaveTimer = null; neo.musicSave(mu).catch(e => muWarn('sauvegarde', e)); }, ms); };
  function muLoad() {
    return muLoaded ??= Promise.all([neo.musicLoad(), neo.musicCacheLoad()]).then(([d, c]) => {
      mu = muRepair(d); muCache = c || {};
      muHotkeys(); muCleanupTrash();
      setTimeout(muSyncFiles, 8000);  // once the launch has settled
      setInterval(() => { if (muCacheDirty) { muCacheDirty = false; neo.musicCacheSave(muCache).catch(() => {}); } }, 30000);
    });
  }
  const muPl = name => mu.playlists.find(p => p.name === name) || (mp.mix?.name === name ? mp.mix : undefined);  // un mix ou la file d'attente s'ouvre comme une playlist, sans être enregistré
  const muFavIds = () => new Set(muPl('Favoris').tracks.map(muId));
  const muIsFav = t => muFavIds().has(muId(t));
  const muOnline = name => muPl(name)?.mode === 'online';

  /* ---------- state of the player ---------- */
  const mp = {pl: 'Favoris', view: [], queue: [], cur: null, sel: new Set(), anchor: null, paused: false, resume: 0, length: 0, gain: 1, lastTick: 0, saveAt: 0, skipAt: 0, debounce: null,
    sleepTracks: null, sleepAt: null, wakeAt: null, wakeTimer: null, status: '', statusTimer: null, built: false, exists: {}, cover: '', recoUrl: '', recoReq: 0, busyQueue: Promise.resolve()};
  let muAudio = null, muCtx = null, muNodes = null, T = MU_THEMES.Nova;

  /* ---------- icons (vector, like MuPlayer's PIL-drawn ones) ---------- */
  const MU_PX = {
    disc: ['.....######.....', '...##########...', '..############..', '.#####....#####.', '.####......####.', '####...##...####', '###...####...###', '###..##..##..###', '###..##..##..###', '###...####...###', '####...##...####', '.####......####.', '.#####....#####.', '..############..', '...##########...', '.....######.....'],
    left: ['........##......', '......####......', '....######......', '..########......', '..########......', '....######......', '......####......', '........##......'],
    right: ['......##........', '......####......', '......######....', '......########..', '......########..', '......######....', '......####......', '......##........'],
    menu: ['................', '................', '................', '..############..', '..############..', '................', '................', '..############..', '..############..', '................', '................', '..############..', '..############..'],
    mini: ['................', '................', '..############..', '..############..', '..##........##..', '..##........##..', '..##........##..', '..##...#####.##.', '..##...#####.##.', '..##........##..', '..############..', '..############..'],search:['................','....######......','...##....##.....','..##......##....','..#........#....','..#........#....','..#........#....','..#........#....','..##......##....','...##....###....','....######.##...','............###.','.............###','..............##'],
    note:['................','.....#########..','.....#########..','.....##.....##..','.....##.....##..','.....##.....##..','.....##.....##..','.....##.....##..','..#####..#####..','.######.######..','.######.######..','..####...####...'],
    compass:['.....######.....','...###....###...','..##........##..','.##....##....##.','.#....#..#....#.','#....#....#....#','#...#..##..#...#','#..#..####..#..#','#...#..##..#...#','#....#....#....#','.#....#..#....#.','.##....##....##.','..##........##..','...###....###...','.....######.....'],
    shuffle:['................','................','...........#....','...........##...','###......#####..','...#....#..##...','....#..#...#....','.....##.........','.....##.........','....#..#...#....','...#....#..##...','###......#####..','...........##...','...........#....'],
    moon:['................','......####......','....######......','...#####........','..#####.........','..#####.........','.#####..........','.#####..........','.#####..........','..#####.....##..','..######..#####.','...###########..','....#########...','......#####.....'],
    clock:['.....######.....','...###....###...','..##........##..','.##....##....##.','.#.....##.....#.','#......##......#','#......##......#','#......#####...#','#..............#','#..............#','.#............#.','.##..........##.','..##........##..','...###....###...','.....######.....'],
    bars:['................','................','...........###..','...........###..','...........###..','...........###..','......###..###..','......###..###..','......###..###..','......###..###..','.###..###..###..','.###..###..###..','.###..###..###..','.###..###..###..','.###..###..###..'],
    trophy:['................','..############..','###.########.###','#.#.########.#.#','#.#..######..#.#','.##...####...##.','......####......','.......##.......','.......##.......','.......##.......','....########....','....########....','...##########...'],
    trash:['................','......####......','......#..#......','..############..','..############..','................','...###.##.###...','...###.##.###...','...###.##.###...','...###.##.###...','...###.##.###...','...###.##.###...','...###.##.###...','...##########...','....########....'],
    gear:['................','......####......','..##..####..##..','.####.####.####.','..############..','..####....####..','######....######','######....######','..####....####..','..############..','.####.####.####.','..##..####..##..','......####......'],
    globe:['.....######.....','...###.##.###...','..##..#..#..##..','.##...#..#...##.','.#....#..#....#.','#.....#..#.....#','#.....#..#.....#','################','#.....#..#.....#','#.....#..#.....#','.#....#..#....#.','.##...#..#...##.','..##..#..#..##..','...###.##.###...','.....######.....'],
    heart:['................','................','..####....####..','.######..######.','################','################','################','################','.##############.','..############..','...##########...','....########....','.....######.....','......####......','.......##.......'],
    heartO:['................','................','..####....####..','.#....#..#....#.','#......##......#','#..............#','#..............#','#..............#','.#............#.','..#..........#..','...#........#...','....#......#....','.....#....#.....','......#..#......','.......##.......'],
    close:['................','................','................','..##........##..','...##......##...','....##....##....','.....##..##.....','......####......','......####......','.....##..##.....','....##....##....','...##......##...','..##........##..'],
    play:['................','................','...##...........','...####.........','...######.......','...########.....','...##########...','...############.','...############.','...##########...','...########.....','...######.......','...####.........','...##...........'],
    pause:['................','................','...####..####...','...####..####...','...####..####...','...####..####...','...####..####...','...####..####...','...####..####...','...####..####...','...####..####...','...####..####...','...####..####...','...####..####...'],
    next:['................','................','..##.........##.','..####.......##.','..######.....##.','..########...##.','..##########.##.','..##########.##.','..########...##.','..######.....##.','..####.......##.','..##.........##.'],
    prev:['................','................','.##.........##..','.##.......####..','.##.....######..','.##...########..','.##.##########..','.##.##########..','.##...########..','.##.....######..','.##.......####..','.##.........##..']};
  Object.assign(MU_PX, {mic:['.....#####......','....#######.....','....#######.....','....#######.....','....#######.....','....#######.....','..#.#######.#...','..#.#######.#...','..#..#####..#...','..##.......##...','...##.....##....','....#######.....','......###.......','......###.......','....#######.....'],
    inbox:['.......##.......','.......##.......','.......##.......','.......##.......','....########....','.....######.....','......####......','.##....##....##.','.##..........##.','.##..........##.','.#####....#####.','.######..######.','.##############.','.##############.'],
    plus:['................','......####......','......####......','......####......','......####......','.##############.','.##############.','.##############.','.##############.','......####......','......####......','......####......','......####......'],
    dots:['................','......####......','......####......','......####......','................','......####......','......####......','......####......','................','......####......','......####......','......####......'],
    repeat:['...........#....','...........##...','.#############..','.##############.','.#############..','.##........##...','.##........#....','.##..........##.','....#........##.','...##........##.','..#############.','.##############.','..#############.','...##...........','....#...........'],
    repeat1:['...........#....','...........##...','.#############..','.##############.','.#############..','.##...##...##...','.##..###...#....','.##...##.....##.','....#.##.....##.','...##.##.....##.','..#############.','.##############.','..#############.','...##...........','....#...........'],
    queue:['................','.###########....','.###########....','................','................','.###########....','.###########....','................','................','.######..##.....','.######..####...','.........######.','.........######.','.........####...','.........##.....'],
    radar:['......####......','...###....###...','..##........##..','.##...####...##.','.#...##..##...#.','#...##....##..#.','#...#...######..','#...#..###......','#...#...##......','#...##....##....','.#...##..##...#.','.##...####...##.','..##........##..','...###....###...','......####......'],
    grid:['.#####....#####.','.#...#....#...#.','.#.#.#....#.#.#.','.#...#....#...#.','.#####....#####.','................','................','.#####....##.##.','.#...#....##.##.','.#.#.#......#...','.#...#....##..#.','.#####....##.##.'],
    folder:['................','.######.........','.#######........','.##############.','.##############.','.##############.','.##############.','.##############.','.##############.','.##############.','.##############.','.##############.'],
    file:['...########.....','...#########....','...##########...','...##########...','...##########...','...#...######...','...##########...','...#.......##...','...##########...','...#.......##...','...##########...','...#....#####...','...##########...','...##########...'],
    check:['................','.............##.','............###.','...........###..','..........###...','.##......###....','.###....###.....','..###..###......','...######.......','....####........','.....##.........']});
  // one pixel-art drawing = one path of unit squares (rows merged), white (currentColor), never smoothed
  const muPx = (rows, size) => { let d = ''; rows.forEach((r, y) => { for (const m of r.matchAll(/#+/g)) d += 'M' + m.index + ' ' + y + 'h' + m[0].length + 'v1h-' + m[0].length + 'z'; });
    return `<svg viewBox="0 0 16 ${rows.length}" width="${size}" height="${size * rows.length / 16}" shape-rendering="crispEdges" aria-hidden="true"><path d="${d}" fill="currentColor"/></svg>`; };
  const muIcon = (k, size = 16) => muPx(MU_PX[k], size);
  // la même icône en couleur : contour d'encre, haut éclairé, bas à l'ombre, calculés à partir du dessin
  const muIcoCache = {};
  const muIco = (k, size, color) => { muIcoCache[k] ||= (() => {
    const R = MU_PX[k], h = R.length, at = (x, y) => R[y]?.[x] === '#', out = {k: '', d: '', l: '', m: ''};
    for (let y = -1; y <= h; y++) for (let x = -1; x <= 16; x++) { const c = at(x, y) ? !at(x, y - 1) ? 'l' : !at(x, y + 1) ? 'd' : 'm' : at(x - 1, y) || at(x + 1, y) || at(x, y - 1) || at(x, y + 1) ? 'k' : ''; if (c) out[c] += `M${x} ${y}h1v1h-1z`; }
    const p = (c, f) => `<path d="${out[c]}" fill="${f}"/>`;
    return {h, body: p('k', 'var(--mk)') + p('m', 'var(--i)') + p('l', 'color-mix(in srgb,var(--i) 50%,#fff)') + p('d', 'color-mix(in srgb,var(--i) 62%,#000)')};
  })(); const c = muIcoCache[k]; return `<svg class="muIco" style="--i:${color || 'var(--mtext)'}" viewBox="-1 ${(c.h - 18) / 2} 18 18" width="${size}" height="${size}" shape-rendering="crispEdges" aria-hidden="true">${c.body}</svg>`; };
  // le petit disque qui dépasse des pochettes du menu
  let muVinSvg = ''; const muVin = () => muVinSvg ||= (() => { let k = '', g = '', a = ''; for (let y = 0; y < 12; y++) for (let x = 0; x < 12; x++) { const d = Math.hypot(x - 5.5, y - 5.5); if (d > 6) continue; const p = `M${x} ${y}h1v1h-1z`; if (d < 2.3) a += p; else if (Math.abs(d - 4) < .5 && x + y !== 11) g += p; else k += p; } return `<svg viewBox="0 0 12 12" width="36" height="36" shape-rendering="crispEdges"><path d="${k}" fill="#17141f"/><path d="${g}" fill="#39344a"/><path d="${a}" fill="var(--macc)"/></svg>`; })();
  const MU_NORECO = 'Écoute quelques musiques pour avoir des idées.';
  // les mix du jour, dessinés en cassettes
  const MU_MIXES = [{id: 'energie', name: 'Énergie', note: 'tes morceaux qui bougent', why: 'Il faut avoir écouté au moins 8 morceaux : leur énergie est mesurée pendant la lecture.', c: 'DANGER'}, {id: 'calme', name: 'Calme', note: 'tes morceaux doux', why: 'Il faut avoir écouté au moins 8 morceaux : leur énergie est mesurée pendant la lecture.', c: 'ACCENT_2'},
    {id: 'moment', name: 'Du moment', note: 'ce que tu écoutes à cette heure-ci', why: 'Écoute quelques musiques à cette heure de la journée : ce mix apprend tes habitudes.', c: 'WARN'}, {id: 'retrouvailles', name: 'Oubliés', note: 'aimés, plus écoutés depuis longtemps', why: 'Aucun morceau aimé n\'est resté plus de 45 jours sans écoute.', c: 'HEART'}, {id: 'decouverte', name: 'Découverte', note: 'des artistes proches des tiens', why: '', c: 'ACCENT'}];
  function muTapes() {
    for (const b of $('muMixes').children) {
      const col = T[MU_MIXES.find(m => m.id === b.dataset.m).c], g = b.firstChild.getContext('2d'), q = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, K = muShade(T.BG, -.6), reel = x => { q(x + 1, 8, 4, 6, '#f2ece0'); q(x, 9, 6, 4, '#f2ece0'); q(x + 2, 10, 2, 2, K); q(x + 1, 8, 1, 1, muShade(col, -.6)); q(x + 4, 13, 1, 1, muShade(col, -.6)); };
      g.clearRect(0, 0, 32, 20); q(1, 0, 30, 20, K); q(0, 1, 32, 18, K); q(1, 1, 30, 18, muShade(col, -.35)); q(1, 1, 30, 1, muBlend(col, '#ffffff', .4)); q(1, 18, 30, 1, muShade(col, -.62));
      q(3, 3, 26, 12, '#f2ece0'); q(3, 14, 26, 1, '#b9b0a0'); q(3, 5, 26, 2, col); q(3, 7, 26, 8, muShade(col, -.72)); reel(7); reel(19); q(14, 9, 4, 4, K); q(14, 9, 4, 1, '#6a4a3a'); q(9, 16, 14, 3, muShade(col, -.6)); q(11, 17, 2, 1, K); q(19, 17, 2, 1, K); q(2, 2, 1, 1, K); q(29, 2, 1, 1, K); q(2, 17, 1, 1, K); q(29, 17, 1, 1, K);
    }
  }
  const muLock = (size = 34, open = false) => `<svg viewBox="0 0 34 34" width="${size}" height="${size}" aria-hidden="true">${open
    ? '<path d="M15 16v-5a6 6 0 0 1 12 0" fill="none" stroke="currentColor" stroke-width="3.6"/>' : '<path d="M10.5 16v-4.5a6.5 6.5 0 0 1 13 0V16" fill="none" stroke="currentColor" stroke-width="3.6"/>'}<rect x="7" y="16" width="20" height="15" rx="4" fill="currentColor"/><circle cx="17" cy="22" r="2.2" fill="var(--mcard2)"/><path d="M16 23h2l.6 4.6h-3.2z" fill="var(--mcard2)"/></svg>`;

  /* ---------- the interface, built once like MuPlayer's build_ui ---------- */
  function muBuild() {
    if (mp.built) return;
    mp.built = true;
    const root = $('musicApp');
    const nav = (cls, icon, text, color, fn, title) => mh('button.' + cls, {onclick: fn, title: title || text, html: muIco(icon, 18, color) + '<span>' + text + '</span>'});
    const key = (id, icon, title, fn, size = 24) => mh('button.muKey#' + id, {title, html: muIcon(icon, size), onclick: fn});
    root.replaceChildren(mh('div.mu#mu', {},
      mh('canvas.muAmb#muAmb'),
      mh('div.muTop', {}, mh('button.muSq.muMenuBtn', {title: 'Masquer / afficher le menu', html: muIcon('menu', 18), onclick: () => $('muSide').classList.toggle('closed')}),
        mh('div.muLogo', {html: muIco('disc', 33, 'var(--macc)') + '<span>Neo<em>Music</em></span><small>DELUXE</small>'}),
        mh('div.muScreen', {}, mh('span.muStatus#muStatus', {text: 'Prêt'}), mh('div.muDl', {}, mh('i#muDl'))), mh('span.muInd#muSleep'), mh('span.muInd#muWake'),
        mh('div.muLv', {title: 'Ton niveau d\'écoute'}, mh('span', {}, 'Niveau ', mh('b#muLvN')), mh('i', {}, mh('i#muLvBar')))),
      mh('div.muBody', {},
        mh('aside.muSide#muSide', {},
          mh('div.muFind', {}, nav('muNav.big', 'search', 'Chercher une musique', 'var(--mtext)', () => muSearchDialog()), nav('muNav', 'mic', 'Artiste', 'var(--mheart)', async () => { const n = await muPrompt('Chercher un artiste', 'Nom de l\'artiste :'); if (n) muArtistPage(n); }, 'Ses titres, ses albums et les artistes proches'), nav('muNav', 'inbox', 'Importer', 'var(--macc2)', () => muImportDialog(), 'Un lien, une liste, des fichiers ou un dossier')),
          mh('div.muHead', {}, mh('span', {text: 'MES DISQUES'}), mh('button', {title: 'Nouvelle playlist', html: muIcon('plus', 15), onclick: () => muNewPlaylist()})),
          mh('div#muPlaylists'),
          mh('div.muTools', {}, ...[['moon', 'Sommeil', 'var(--macc)', () => muSleepDialog()], ['clock', 'Réveil', 'var(--mwarn)', () => muWakeDialog()], ['bars', 'Bilan', 'var(--macc2)', () => muStats()],
            ['trophy', 'Succès', 'var(--mwarn)', () => muAchievements()], ['trash', 'Corbeille', 'var(--mdanger)', () => muTrash()], ['gear', 'Options', 'var(--msub)', () => muOptions()]].map(([i, t, c, f]) => nav('muTool', i, t, c, f)))),
        mh('main.muMain', {},
          mh('section.muCard.muNow', {},
            mh('div.muCoverWrap#muCoverWrap', {}, mh('canvas#muCover', {width: 552, height: 408})),
            mh('div.muInfo', {},
              mh('div.muLcd', {},
                mh('div.muKickRow', {}, mh('span.muKick#muKick', {text: 'À L\'ARRÊT'}), mh('span#muFrom')),
                mh('div.muTitle#muTitle', {text: 'Aucune musique sélectionnée'}), mh('button.muArtist#muArtist', {title: 'Page de l\'artiste', onclick: () => { const a = muArtists(mp.cur?.author)[0]; if (a) muArtistPage(a); }}),
                mh('div.muSpecBox', {}, mh('canvas.muSpectrum#muSpectrum')),
                mh('div.muSeekRow', {}, mh('span#muTime', {text: '00:00'}), mh('canvas.muProgress#muProgress', {height: 36}), mh('b.muSeekTip#muSeekTip'), mh('span#muTimeEnd', {text: '00:00'}))),
              mh('div.muControls', {}, key('muShuf', 'shuffle', 'Lecture aléatoire', () => muSetShuffle(!mu.settings.shuffle)), key('muPrev', 'prev', 'Morceau précédent', () => muPrev()),
                mh('button.muPlay#muPlay', {title: 'Lecture / pause', onclick: () => muToggle()}), key('muNext', 'next', 'Morceau suivant', () => muNext()), key('muRep', 'repeat', 'Répéter', () => muSetRepeat()))),
            mh('div.muNowSide', {},
              mh('button.muBtn.wide#muFav', {onclick: () => muToggleFav()}), mh('button.muBtn.wide#muNextUp', {html: muIco('queue', 21, 'var(--macc)') + '<span>À suivre</span>', title: 'Voir les morceaux qui viennent', onclick: () => muShowQueue()}),
              mh('div', {}, mh('div.muSmall', {}, mh('span', {text: 'Volume'}), mh('b#muVolN')), mh('input.muRange#muVol', {type: 'range', min: 0, max: 100, oninput: e => muSetVolume(e.target.value / 100)})),
              mh('div', {}, mh('div.muCurve#muCurve', {}, ...MU_BANDS.map(() => mh('i'))), mh('div.muEqPick', {style: {marginTop: '6px'}}, mh('button', {title: 'Profil précédent', html: muIcon('left', 15), onclick: () => muEqStep(-1)}), mh('span#muEqName'), mh('button', {title: 'Profil suivant', html: muIcon('right', 15), onclick: () => muEqStep(1)}))))),
          mh('section.muCard.muReco', {},
            mh('div.muRec1.vide', {}, mh('div.muArt#muRecoCover', {html: '<span>' + muIco('note', 30, 'var(--macc2)') + '</span>'}), mh('div.muRecoText', {}, mh('div.muRecoTop', {}, mh('span.muKick', {text: 'POUR TOI'}), mh('button#muRecoAll', {title: 'Toutes tes idées du moment, rangées par goût', text: 'Voir tout', onclick: () => muRecoDialog()})), mh('span#muReco', {text: MU_NORECO}), mh('small.muWhy#muRecoWhy')),
              mh('button.muBtn', {title: 'Écouter cette musique', html: muIcon('play', 15), onclick: () => muPlayReco()}), mh('button.muBtn', {title: 'L\'ajouter à une playlist', html: muIcon('plus', 15), onclick: e => muAddReco(e)}), mh('button.muBtn', {title: 'Proposer une autre musique', html: muIcon('repeat', 15), onclick: () => muScheduleReco(true)})),
            mh('div.muMixes#muMixes', {}, ...MU_MIXES.filter(m => !/energie|calme/.test(m.id)).map(m => mh('button.muTape', {onclick: () => muOpenMix(m.id), title: m.note, 'data-m': m.id}, mh('canvas', {width: 32, height: 20}), mh('span', {text: m.name}))))),
          mh('section.muCard.muLib', {},
            mh('div.muLibHead', {}, mh('div.t', {}, mh('b#muLibTitle', {text: 'Favoris'}), mh('span#muCount', {text: '0 titre'})),
            mh('div.muFilters', {},
              mh('div.muField', {}, mh('span', {html: muIco('search', 18, 'var(--msub)')}), mh('input.muFilter#muFilter', {placeholder: 'Titre ou artiste', spellcheck: 'false', oninput: () => { clearTimeout(mp.ft); mp.ft = setTimeout(muRefresh, 60); }})),
              mh('select.muSelect#muDurFilter', {title: 'Durée', onchange: () => muRefresh()}, ...['Toutes durées', 'Moins de 3 min', '3 à 5 min', 'Plus de 5 min'].map(t => mh('option', {value: t, text: t}))),
              mh('select.muSelect#muSort', {title: 'Ordre de la liste', onchange: () => muSort()}, ...[MU_OWN, 'Ajout récent', 'Lecture récente', 'Alphabétique', 'Artiste', 'Date de publication'].map(t => mh('option', {value: t, text: t})))),
              mh('button.muBtn#muWkBtn', {title: 'Chercher les sorties et les découvertes maintenant', onclick: () => muWeekly(true)}), mh('button.muBtn#muKeep', {html: muIco('plus', 15, 'var(--macc2)') + '<span>Garder ce mix</span>', onclick: () => muKeepMix()}),
              mh('button.muBtn#muShufAll', {title: 'Mélanger et lire', html: muIco('shuffle', 18, 'var(--macc2)'), onclick: () => muShuffle()}), mh('button.muBtn.accent#muPlayAll', {html: muIcon('play', 15) + '<span>Lire</span>', onclick: () => { mp.skipAt = 0; muRequest(0); }})),
            mh('div.muList#muList', {tabindex: 0}, mh('div#muSpacer'))),
          mh('section.muCard.muPage#muPage'))),
      mh('div.muLayer#muLayer')));
    $('muList').onscroll = () => muDraw();
    new ResizeObserver(() => { muDraw(); muDrawProgress(true); }).observe($('muList'));
    new ResizeObserver(() => muDrawProgress(true)).observe($('muProgress'));
    muProgressEvents();
    muDragRows();
    $('muList').onkeydown = e => {
      if (e.altKey && /^Arrow(Up|Down)$/.test(e.key) && mp.sel.size && !mu.settings.gallery) { e.preventDefault(); const s = [...mp.sel], a = Math.min(...s), b = Math.max(...s), up = e.key === 'ArrowUp'; if (up ? a > 0 : b < mp.view.length - 1) { muMoveTo(up ? a - 1 : b + 2); const y = mp.anchor * MU_ROW, l = $('muList'); if (y < l.scrollTop) l.scrollTop = y; else if (y + MU_ROW * s.length > l.scrollTop + l.clientHeight) l.scrollTop = y + MU_ROW * s.length - l.clientHeight; } return; }
      if (e.key === 'Enter' && mp.sel.size) muRequest(Math.min(...mp.sel)); if (e.key === 'Delete' && mp.sel.size) muDeleteSelection(); };
    // des fichiers glissés n'importe où sur NeoMusic : la fenêtre d'import s'ouvre avec eux
    $('mu').ondragover = e => { if (e.dataTransfer?.types.includes('Files')) e.preventDefault(); };
    $('mu').ondrop = e => { const f = [...e.dataTransfer?.files || []]; if (!f.length) return; e.preventDefault(); muImportDialog({files: f}); };
    muMiniBuild(); muTelBuild();
    muApplyTheme(); muApplySettingsUi();
    muLoadPlaylist(mu.session?.playlist && muPl(mu.session.playlist) ? mu.session.playlist : 'Favoris'); mp.telPret = true;
    muRestoreSession();
    requestAnimationFrame(muFrame);
    setInterval(muClockTick, 250);
    muWeekly();
    muStartupAchievements();
  }
  function muApplyTheme() {
    T = MU_THEMES[mu.settings.theme] || MU_THEMES.Nova;
    const v = {bg: 'BG', side: 'SIDEBAR', card: 'CARD', card2: 'CARD_ALT', border: 'BORDER', text: 'TEXT', sub: 'SUBTEXT', acc: 'ACCENT', acc2: 'ACCENT_2', danger: 'DANGER', warn: 'WARN', heart: 'HEART'};
    for (const s of [$('mu').style, $('muMini').style]) {  // the portable player wears the theme too
      for (const [k, c] of Object.entries(v)) s.setProperty('--m' + k, T[c]);
      s.setProperty('--mpress', muShade(T.CARD, -.18)); s.setProperty('--mfont', muFont());
    }
    $('mu').dataset.ms = muMs(MU_THEMES[mu.settings.theme] ? mu.settings.theme : 'Nova');  // le décor du thème (CSS data-ms)
    mp.disc = null; mp.discKey = ''; mp.specKey = '';
    muPlayIcon(); muTapes(); muFavButton();
  }
  function muApplySettingsUi() {
    const st = mu.settings;
    $('muVol').value = Math.round(st.volume * 100); $('muVol').style.setProperty('--v', $('muVol').value + '%');
    $('muVolN').textContent = $('muVol').value + ' %'; muEqUi(); muModesUi();
    $('mu').classList.toggle('mini', !!st.mini); const lux = !!st.deluxe && muLevel().level >= MU_LUX_LV; $('mu').classList.toggle('lux', lux);
    $('mu').classList.toggle('novis', !st.visualizer);
    $('mu').classList.toggle('gallery', !!st.gallery);
    $('muCoverWrap').classList.toggle('rect', ['disc', 'cover'].includes(muLook())); muTelTaille();
    muLevelUi();
    muAudioSettings();
  }

  function muLevelUi() { const l = muLevel(); $('muLvN').textContent = l.level; $('muLvBar').style.width = Math.max(3, l.progress * 100) + '%'; }
  function muEqUi() { const st = mu.settings, g = st.equalizer === 'Custom' ? st.eqBands : MU_PRESETS[st.equalizer] || MU_PRESETS.Normal; $('muEqName').textContent = st.equalizer || 'Normal'; [...$('muCurve').children].forEach((e, i) => { const v = Math.max(-12, Math.min(12, +g[i] || 0)), h = Math.round(Math.abs(v) / 12 * 4) * 3 + 3; e.style.height = h + 'px'; e.style.top = (v > 0 ? -1 : v < 0 ? 1 : 0) * (h - 3) / 2 + 'px'; }); }

  /* ---------- playlists in the sidebar ---------- */
  function muSidebar() {
    const icons = {Favoris: ['heart', 'var(--mheart)'], 'Radar des sorties': ['radar', 'var(--macc2)'], 'Découvertes de la semaine': ['compass', 'var(--mwarn)']}, from = mp.cur && muPlaylistOf(mp.cur)?.name, box = $('muPlaylists'), old = mp.plNodes || new Map(), now = mp.plNodes = new Map();
    const nodes = mu.playlists.map(p => {
      const covers = []; if (!mu.settings.noImages && !icons[p.name]) for (const t of p.tracks) { if (t.cover && !covers.includes(t.cover)) covers.push(t.cover); if (covers.length > 3) break; }
      const secs = p.tracks.reduce((a, t) => a + muDur(t), 0), sub = muCountText(p.tracks.length) + (p.mode === 'online' ? ' · en ligne' : secs ? ' · ' + muLong(secs) : ''), sig = covers.join() + '|' + sub; let b = old.get(p);
      if (b?._sig !== sig || b._n !== p.name) {
        const ic = icons[p.name], hue = ['var(--macc)', 'var(--macc2)', 'var(--mwarn)', 'var(--mheart)'][[...p.name].reduce((a, c) => a + c.charCodeAt(0), 0) % 4];
        const fr = covers.length ? mh('span.fr.mos' + (covers.length < 4 ? '.one' : ''), {}, ...(covers.length < 4 ? covers.slice(0, 1) : covers).map(c => muSmallImg(c))) : mh('span.fr', {style: {}, html: muIco(ic?.[0] || 'note', 24, ic?.[1] || hue)});
        fr.style.setProperty('--c', ic?.[1] || hue);
        b = mh('button.muPlBtn', {title: p.name, 'data-n': p.name, onclick: () => muLoadPlaylist(p.name)},
          mh('span.muSlv', {}, mh('span.vin', {html: muVin()}), fr), mh('div', {}, mh('b', {text: p.name}), mh('em', {text: sub})),
          mh('span.more', {title: 'Actions', html: muIcon('dots', 15), onclick: e => { e.stopPropagation(); muPlMenu(p, e); }}));
        b.oncontextmenu = e => { e.preventDefault(); muPlMenu(p, e); }; b._sig = sig; b._n = p.name;
      }
      b.classList.toggle('on', p.name === mp.pl); b.classList.toggle('play', p.name === from && !!muAudio && !muAudio.paused); now.set(p, b); return b;
    });
    if (nodes.length !== box.children.length || nodes.some((n, i) => n !== box.children[i])) box.replaceChildren(...nodes);
    if (mp.plSeen !== mp.pl) { mp.plSeen = mp.pl; requestAnimationFrame(() => box.querySelector('.on')?.scrollIntoView({block: 'nearest'})); }
  }
  const muCoverUrl = c => c;
  // les petites pochettes : réduites une fois à 132 pixels et gardées en mémoire, au lieu de relire et décoder la grande image à chaque liste
  const muSmall = new Map();
  function muSmallImg(c) {
    const ok = muSmall.get(c), img = mh('img', {src: ok || muCoverUrl(c), alt: '', draggable: 'false', decoding: ok ? 'sync' : 'async'}); img.onerror = () => img.remove(); if (ok) return img;
    img.crossOrigin = 'anonymous'; img.onload = () => { img.onload = null; if (muSmall.has(c)) return; muSmall.set(c, ''); setTimeout(() => { try { const k = 132 / Math.min(img.naturalWidth, img.naturalHeight), cv = mh('canvas', {width: Math.round(img.naturalWidth * k), height: Math.round(img.naturalHeight * k)}); if (k >= 1) return; const g = cv.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(img, 0, 0, cv.width, cv.height); cv.toBlob(b => b && muSmall.set(c, URL.createObjectURL(b)), 'image/webp', .9); } catch {} }, 60); };
    return img;
  }
  const muCountText = n => n + (n > 1 ? ' titres' : ' titre');
  const muLong = s => { const m = Math.round(s / 60); return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h ' + String(m % 60).padStart(2, '0'); };
  function muPlMenu(p, e) {
    const sys = MU_SYSTEM.includes(p.name), go = f => () => { muLoadPlaylist(p.name); f(); };
    muFeuille(p.name, [['Lire', p.tracks.length ? go(() => { mp.skipAt = 0; muRequest(0); }) : null, 'play'], ['Mélanger', p.tracks.length ? go(() => muShuffle()) : null, 'shuffle'], sys ? undefined : ['Importer ici', () => muImportDialog({to: p.name}), 'inbox'],
      ['Montrer en QR code', p.tracks.length ? () => muQrExport(p.name) : null, 'grid'], ...(sys ? [] : [null, ['Supprimer la playlist', () => muDeletePlaylist(p.name), 'trash']])].filter(x => x !== undefined));
  }
  const mhEsc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);
  function muLoadPlaylist(name, keep) {  // keep : la page d'un artiste ou d'un album reste devant
    if (!keep) muPageClose();
    if (!muPl(name)) name = 'Favoris';
    if (mp.mix && mp.mix.name !== name) mp.mix = null;
    mp.pl = name; mp.sel.clear(); mp.anchor = null;
    $('muLibTitle').textContent = name;
    muSidebar(); muRefresh();
    $('muList').scrollTop = 0; if (!keep && mp.telPret) muTelPage('liste');
    muCheckFiles(muPl(name).tracks);
  }
  function muHeadUi() {  // les boutons au-dessus de la liste, selon ce qu'elle montre
    const p = muPl(mp.pl), wk = MU_WEEKLY.includes(mp.pl), b = $('muWkBtn'), secs = p.tracks.reduce((a, t) => a + muDur(t), 0);
    b.hidden = !wk; b.disabled = !!mp.weeklyBusy; b.textContent = mp.weeklyBusy ? 'Mise à jour…' : 'Mettre à jour';
    $('muKeep').hidden = !p.mix || !p.tracks.length; $('muShufAll').hidden = !!p.queue || p.tracks.length < 2; $('muPlayAll').hidden = !p.tracks.length;
    $('muCount').textContent = [muCountText(p.tracks.length), secs ? muLong(secs) : '', p.note || (p.mode === 'online' && !p.queue ? 'en ligne' : ''), wk && mu.settings.weeklyAt ? 'mise à jour du ' + new Date(mu.settings.weeklyAt).toLocaleDateString('fr-FR') : ''].filter(Boolean).join(' · ');
    for (const t of $('muMixes').children) t.classList.toggle('on', p.mix === t.dataset.m);
    $('muNextUp').classList.toggle('on', !!p.queue); $('muSort').style.display = p.queue ? 'none' : ''; $('muSort').value = (p.mix ? p.by : mu.order?.[p.name]?.by) || MU_OWN;
  }

  /* ---------- les mix du jour et la file d'attente : des listes de passage, montrées comme une playlist sans être enregistrées ---------- */
  function muShowMix(m, keep) { mp.mix = {mode: 'online', tracks: [], ...m}; muLoadPlaylist(m.name, keep); }
  const muHabits = () => { const h = mu.habits ||= {}; h.skip ||= {}; h.parts ||= {}; return h; };  // ce que tu passes et à quelle heure tu écoutes : reste sur ce PC (hors synchro)
  const muAllTracks = () => mu.playlists.flatMap(p => p.tracks);
  const muMixCtx = () => { const h = muHabits(), all = muAllTracks(), energy = {}; for (const t of all) { const e = muCache[muId(t)]?.e; if (e != null) energy[muSongKey(t)] = e; }
    return {tracks: all, plays: mu.stats.songs, favs: new Set(muPl('Favoris').tracks.map(muSongKey)), energy, parts: h.parts, skips: h.skip}; };
  async function muOpenMix(id) {
    const m = MU_MIXES.find(x => x.id === id), name = 'Mix ' + m.name.toLowerCase(); if (muTried('mix', id) >= MU_MIXES.length) muUnlock('all_tapes');
    if (id !== 'decouverte') {
      const tracks = muMixOf(id, muMixCtx());
      return muShowMix({name, mix: id, tracks, note: m.note, why: m.why});
    }
    const day = muToday(); if (mp.disco?.day === day) return muShowMix({name, mix: id, tracks: mp.disco.tracks, note: m.note});
    const taste = muTaste(); if (!taste.length) return muShowMix({name, mix: id, note: m.note, why: 'Écoute ou ajoute quelques musiques d\'abord : ce mix part de tes goûts.'});
    muShowMix({name, mix: id, note: 'recherche en cours…', why: 'Recherche d\'artistes proches des tiens…'});
    if (mp.discoBusy) return; mp.discoBusy = true; muStatus('Mix découverte : recherche...', T.ACCENT_2);
    try {
      if (!await muNeedYtdlp()) return;
      const tracks = muSmartOrder(muGive(await muAsk(24)).map(muFrom));
      if (tracks.length) mp.disco = {day, tracks};
      if (mp.mix?.mix === id) muShowMix({name, mix: id, tracks, note: m.note, why: 'Rien trouvé cette fois : réessaie plus tard.'});
      muStatus(tracks.length ? 'Mix découverte prêt' : 'Mix découverte : rien trouvé', tracks.length ? T.ACCENT_2 : T.WARN);
    } catch (e) { muWarn('mix', e); muStatus('Mix découverte indisponible', T.DANGER); } finally { mp.discoBusy = false; }
  }
  async function muArtistRadio(artist) {  // des titres qui vont avec un artiste
    const name = 'Autour de ' + artist; muUnlock('artist_radio'); muShowMix({name, mix: 'artiste', note: 'recherche en cours…', why: 'Recherche de titres proches…'});
    try { const have = muAllTracks().map(muSongKey), r = await neo.musicRadio(artist, have, 20); if (mp.mix?.name === name) muShowMix({name, mix: 'artiste', tracks: muSmartOrder(r.map(e => muFrom(e))), note: 'des titres proches', why: 'Rien trouvé autour de cet artiste.'}); } catch (e) { muWarn('radio', e); muStatus('Recherche impossible', T.DANGER); }
  }
  async function muKeepMix() {
    const m = mp.mix; if (!m?.tracks.length) return;
    const d = new Date(), name = await muPrompt('Garder ce mix', 'Nom de la playlist :', m.name + ' du ' + d.getDate() + '/' + (d.getMonth() + 1)); if (!name) return;
    if (muPl(name) && !muPl(name).mix) return muNotify('warning', 'NeoMusic', 'Cette playlist existe déjà.');
    const clean = muCleanName(name); if (!clean) return; const mode = await muModeDialog(); if (!mode) return;
    mu.playlists.push({name: clean, mode, tracks: []}); mp.mix = null; muAddTracksTo(m.tracks, clean); muSave(); muLoadPlaylist(clean); muPlaylistCreated();
  }
  function muShowQueue() {
    if (mp.mix?.queue) return muLoadPlaylist(mp.before || 'Favoris');
    if (!mp.mix) mp.before = mp.pl; muShowMix({name: 'À suivre', queue: true, tracks: muUpcoming(), note: mu.settings.shuffle ? 'dans un ordre mélangé' : '', why: 'Lance une playlist : la suite s\'affichera ici.'});
  }
  const muUpcoming = () => { const q = mp.queue, i = muQi(); return i < 0 ? [] : [...q.slice(i + 1), ...(mu.settings.repeat === 'off' ? [] : q.slice(0, i))]; };
  const muQi = () => mp.queue[mp.qi] && muId(mp.queue[mp.qi]) === muId(mp.cur) ? mp.qi : mp.queue.findIndex(t => muId(t) === muId(mp.cur));
  function muPlayNext(list) { if (!mp.cur) { muShowMix({name: 'À suivre', queue: true, tracks: list}); mp.skipAt = 0; return muRequest(0); } mp.queue = mp.queue.length ? mp.queue.slice() : [mp.cur]; mp.queue.splice(muQi() + 1, 0, ...list); muStatus(list.length > 1 ? list.length + ' morceaux ajoutés à la suite' : 'À suivre : ' + muName(list[0])); if (mp.mix?.queue) muShowMix({...mp.mix, tracks: muUpcoming()}, true); }
  function muSetShuffle(on) {
    mu.settings.shuffle = on; muSave(); muModesUi(); const i = muQi();
    if (mp.cur && i >= 0) { if (on) { mp.plain = mp.queue; mp.queue = [mp.cur, ...muSmartOrder(mp.queue.filter((_, k) => k !== i), {skips: muHabits().skip})]; mp.qi = 0; } else if (mp.plain) { const extra = mp.queue.filter(t => !mp.plain.includes(t)); mp.queue = [...mp.plain]; mp.qi = mp.queue.findIndex(t => muId(t) === muId(mp.cur)); mp.queue.splice(mp.qi + 1, 0, ...extra); mp.plain = null; } }
    if (mp.mix?.queue) muShowMix({...mp.mix, tracks: muUpcoming()}, true);
    muStatus(on ? 'Lecture aléatoire' : 'Lecture dans l\'ordre');
  }
  function muSetRepeat() { const r = {all: 'one', one: 'off', off: 'all'}[mu.settings.repeat] || 'one'; mu.settings.repeat = r; muSave(); muModesUi(); muStatus({all: 'Répète toute la liste', one: 'Répète ce morceau', off: 'S\'arrête à la fin de la liste'}[r]); }
  function muModesUi() { const s = mu.settings; $('muShuf').classList.toggle('on', !!s.shuffle); $('muRep').classList.toggle('on', s.repeat !== 'off'); $('muRep').innerHTML = muIcon(s.repeat === 'one' ? 'repeat1' : 'repeat', 24); $('muRep').title = {one: 'Répète ce morceau', off: 'Ne répète pas'}[s.repeat] || 'Répète toute la liste'; }
  // on a PC that got the library through the sync, offline files may be missing here: known once per file
  async function muCheckFiles(tracks) {
    const names = [...new Set(tracks.map(t => t.file).filter(f => f && !(f in mp.exists)))];
    if (!names.length) return;
    Object.assign(mp.exists, await neo.musicExists(names));
    muDraw();
  }

  /* ---------- the list: filters, sort, virtual rows (only what is on screen exists), list or cover wall ---------- */
  function muRefresh() {
    const p = muPl(mp.pl); if (!p) return;
    const nums = mu.playlists.map(x => x.tracks.length).join(); if (nums !== mp.nums) { mp.nums = nums; muSidebar(); }  // les nombres de titres et les pochettes à jour (ajout, suppression)
    const q = $('muFilter').value.trim().toLowerCase(), d = $('muDurFilter').value;
    mp.view = p.tracks.filter(t => {
      if (q && !((t.display_title || '').toLowerCase().includes(q) || (t.author || '').toLowerCase().includes(q))) return false;
      const s = muDur(t);
      return d === 'Moins de 3 min' ? s < 180 : d === '3 à 5 min' ? s >= 180 && s <= 300 : d === 'Plus de 5 min' ? s > 300 : true;
    });
    const n = p.tracks.length;
    muHeadUi();
    mp.favs = muFavIds();
    mp.drawn = new Map(); $('muSpacer').replaceChildren();
    $('muList').querySelector('.muEmpty')?.remove();
    if (!mp.view.length) $('muList').prepend(n ? mh('div.muEmpty', {}, mh('b', {text: 'Aucune musique ne correspond au filtre.'}), muButton('Effacer le filtre', () => { $('muFilter').value = ''; $('muDurFilter').selectedIndex = 0; muRefresh(); }))
      : p.mix || p.queue ? mh('div.muEmpty', {}, mh('b', {text: p.name}), mh('span', {text: p.why || ''}))
      : MU_WEEKLY.includes(mp.pl) ? mh('div.muEmpty', {}, mh('b', {text: mp.pl === 'Radar des sorties' ? 'Les nouvelles sorties de tes artistes arrivent ici.' : 'Des artistes proches de tes goûts arrivent ici.'}), mh('span', {text: 'Elle se remplit toute seule chaque semaine, d\'après tes écoutes et tes favoris.'}), mh('div.muWBtns', {}, muButton('Mettre à jour maintenant', () => muWeekly(true), 'accent')))
      : mh('div.muEmpty', {}, mh('b', {text: 'Cette playlist est vide.'}), mh('span', {text: mp.pl === 'Favoris' ? 'Touche le cœur d\'une musique pour la garder ici.' : 'Cherche une musique ou un artiste pour la remplir.'}),
        mh('div.muWBtns', {}, muButton('Chercher une musique', () => muSearchDialog(), 'accent'), muButton('Importer', () => muImportDialog()))));
    muDraw();
  }
  function muGeometry() {
    const list = $('muList'), gal = mu.settings.gallery;
    const cols = gal ? Math.max(1, Math.floor((list.clientWidth - 8 + MU_GAP) / (MU_TILE_W + MU_GAP))) : 1;
    const rowH = gal ? MU_TILE_H + MU_GAP : MU_ROW;
    return {cols, rowH, rows: Math.ceil(mp.view.length / cols)};
  }
  function muDraw() {
    if (!mp.built) return;
    const list = $('muList'), sp = $('muSpacer'), g = muGeometry();
    sp.style.height = g.rows * g.rowH + 'px';
    const first = Math.max(0, Math.floor(list.scrollTop / g.rowH) - 4), last = Math.min(g.rows - 1, Math.ceil((list.scrollTop + list.clientHeight) / g.rowH) + 4);
    const want = new Set();
    for (let r = first; r <= last; r++) for (let c = 0; c < g.cols; c++) { const i = r * g.cols + c; if (i < mp.view.length) want.add(i); }
    mp.drawn ||= new Map();
    for (const [i, node] of mp.drawn) if (!want.has(i) || node._t !== mp.view[i] || node._g !== mu.settings.gallery) { node.remove(); mp.drawn.delete(i); }
    for (const i of want) {
      let node = mp.drawn.get(i);
      if (!node) { node = muRowNode(i); mp.drawn.set(i, node); sp.append(node); }
      const r = Math.floor(i / g.cols), c = i % g.cols;
      node.style.transform = mu.settings.gallery ? `translate(${c * (MU_TILE_W + MU_GAP) + 4}px, ${r * g.rowH}px)` : `translateY(${r * MU_ROW}px)`;
      muRowState(node, i);
    }
  }
  function muArt(t, size, cls = '') {  // ArtworkFrame: framed cover, or the "?" placeholder; a cover missing on this PC is fetched again
    const box = mh('div.muArt' + cls, {style: {width: size + 'px', height: size + 'px'}});
    const eq = mh('span.eq', {}, mh('i'), mh('i'), mh('i')), blank = () => box.prepend(mh('span', {html: muIco('note', Math.round(size * .5 / 9) * 9, 'var(--macc)'), style: {gridArea: '1/1'}}));
    if (t?.cover && !mu.settings.noImages) {
      const img = size <= 66 ? muSmallImg(t.cover) : mh('img', {src: muCoverUrl(t.cover), loading: 'lazy', draggable: 'false', alt: ''});
      img.onerror = () => { img.remove(); blank(); muFetchCover(t).then(ok => { muSmall.delete(t.cover); if (ok) box.replaceChildren(mh('img', {src: muCoverUrl(t.cover), alt: ''}), eq); }); };
      box.append(img);
    } else blank();
    box.append(eq); return box;
  }
  const muCoverJobs = new Map();
  function muFetchCover(t) {
    if (!t.thumbnail_url) return Promise.resolve(false);
    if (!muCoverJobs.has(t.thumbnail_url)) muCoverJobs.set(t.thumbnail_url, neo.musicCover(t.thumbnail_url).then(name => { if (name) { if (t.cover !== name) { t.cover = name; muSave(); } return true; } return false; }).catch(() => false));
    return muCoverJobs.get(t.thumbnail_url);
  }
  function muRowNode(i) {
    const t = mp.view[i], gal = mu.settings.gallery, fav = mp.favs.has(muId(t));
    let sub = (t.author || 'Artiste inconnu') + (muDur(t) ? ' · ' + muTime(muDur(t)) : '');
    const extra = [];
    if (mu.settings.dateAdded && t.date_added) extra.push('Ajouté le ' + new Date(t.date_added * 1000).toLocaleDateString('fr-FR'));
    if (mu.settings.releaseDate && /^\d{8}$/.test(t.publish_date || '')) extra.push('Sorti le ' + t.publish_date.replace(/(\d{4})(\d\d)(\d\d)/, '$3/$2/$1'));
    if (extra.length) sub += '  ·  ' + extra.join('  ·  ');
    const missing = t.file && mp.exists[t.file] === false && !t.url;
    const favBtn = mh('button.muRowFav' + (fav ? '.on' : ''), {html: muIcon(fav ? 'heart' : 'heartO', 18), title: fav ? 'Retirer des favoris' : 'Ajouter aux favoris', onclick: e => { e.stopPropagation(); muFlash(e.currentTarget, T.HEART); muToggleFav(t); }});
    const del = mh('button.muRowMore', {html: muIcon('dots', 21), 'aria-label': 'Actions', onclick: e => { e.stopPropagation(); muContext(e, i); }});
    const node = gal
      ? mh('div.muTile', {}, muArt(t, 129), mh('b', {text: muName(t)}), mh('span', {text: sub}), mh('div.act', {}, favBtn, del, mh('em.muRowDur', {text: muTime(muDur(t))})))
      : mh('div.muRow' + (missing ? '.missing' : ''), {}, mh('span.no', {text: String(i + 1)}), muArt(t, 39), mh('div.muRowText', {}, mh('b', {text: muName(t)}), mh('span', {text: sub})), mh('em.muRowDur', {text: muTime(muDur(t))}), favBtn, del);
    node.title = missing ? 'Cette musique n\'est pas sur ce PC et n\'a pas de lien' : ''; node._t = t; node._g = gal;
    node.onclick = () => performance.now() - (mp.tenuAt || 0) > 400 && muTelTouche(i);
    return node;
  }
  function muRowState(node, i) {
    const t = mp.view[i], sel = mp.sel.has(i), playing = mp.cur && muId(mp.cur) === muId(t);
    node.classList.toggle('sel', sel); node.classList.toggle('playing', !!playing);
    const fav = mp.favs.has(muId(t)), fb = node.querySelector('.muRowFav');
    if (fb && fb.classList.contains('on') !== fav) { fb.classList.toggle('on', fav); fb.innerHTML = muIcon(fav ? 'heart' : 'heartO', 18); }
    node.classList.toggle('missing', !!(t.file && mp.exists[t.file] === false));
  }
  function muFlash(b, color) { const c = b.style.color; b.style.color = color; setTimeout(() => b.style.color = c, 130); }

  function muContext(e, i) {
    const multi = mp.sel.size > 1 && mp.sel.has(i);
    if (!multi) { mp.sel = new Set([i]); mp.anchor = i; muDraw(); }
    const t = mp.view[i], sel = multi ? [...mp.sel].sort((a, b) => a - b).map(k => mp.view[k]) : [t];
    const targets = mu.playlists.filter(p => p.name !== mp.pl);
    const sub = targets.length ? targets.map(p => [p.name, () => muAddTracksTo(sel, p.name), p.mode === 'online' ? 'globe' : 'note']) : [['Aucune autre playlist', null]], own = !muPl(mp.pl).queue;
    const items = multi
      ? [['Lire', () => muRequest(i), 'play'], ['Lire ensuite', () => muPlayNext(sel), 'queue'], [`Ajouter les ${sel.length} à`, sub, 'plus'], null, [`Supprimer les ${sel.length}`, () => muDeleteTracks(sel), 'trash']]
      : [['Lire', () => muRequest(i), 'play'], ['Lire ensuite', () => muPlayNext([t]), 'queue'], muIsFav(t) ? ['Retirer des favoris', () => muToggleFav(t), 'heartO'] : ['Ajouter aux favoris', () => muToggleFav(t), 'heart'], ['Ajouter à', sub, 'plus'],
        null, muArtists(t.author)[0] ? ['Page de l\'artiste', () => muArtistPage(muArtists(t.author)[0]), 'mic'] : undefined, muArtists(t.author)[0] ? ['Page de l\'album', () => muAlbumPage({artist: muArtists(t.author)[0], title: muName(t)}), 'note'] : undefined, t.author ? ['Autour de cet artiste', () => muArtistRadio(muArtists(t.author)[0]), 'radar'] : undefined, t.file ? ['Afficher le fichier', () => neo.musicReveal(t.file), 'folder'] : undefined, own ? null : undefined, own ? ['Supprimer', () => muDeleteTracks([t]), 'trash'] : undefined];
    if (!multi) items.splice(4, 0, ['Choisir plusieurs', () => { muTelChoix(true); mp.sel = new Set([i]); muTelCompte(); muDraw(); }, 'check']);
    muFeuille(multi ? sel.length + ' titres' : muName(t), items.filter(x => x !== undefined), {sub: multi ? '' : t.author});
  }
  function muMenu(x, y, items) { muFeuille('', items); }
  function muSort() {
    const p = muPl(mp.pl), o = $('muSort').value, own = mu.order ||= {}, was = own[p.name], k = (t, f) => (t[f] || '').toLowerCase();
    const cmp = {'Ajout récent': (a, b) => (b.date_added || 0) - (a.date_added || 0), 'Lecture récente': (a, b) => (b.last_played || 0) - (a.last_played || 0), 'Alphabétique': (a, b) => k(a, 'display_title').localeCompare(k(b, 'display_title')),
      'Artiste': (a, b) => k(a, 'author').localeCompare(k(b, 'author')) || k(a, 'display_title').localeCompare(k(b, 'display_title')), 'Date de publication': (a, b) => String(b.publish_date || '').localeCompare(String(a.publish_date || ''))}[o];
    if (o === MU_OWN) { if (!was) return; const at = new Map(was.ids.map((id, i) => [id, i])), r = t => at.get(muId(t)) ?? 1e9; p.tracks.sort((a, b) => r(a) - r(b)); delete own[p.name]; }
    else { if (!p.mix) own[p.name] = {by: o, ids: was?.ids || p.tracks.map(muId)}; else p.by = o; p.tracks.sort(cmp); }  // l'ordre rangé à la main est gardé (sur ce PC) : « Mon ordre » le remet
    muSave(); mp.sel.clear(); muRefresh();
  }
  /* ---------- ranger à la main : glisser les titres choisis, ou Alt + flèches ---------- */
  function muMoveTo(at) {  // pose les titres choisis avant la ligne « at » de la liste affichée
    const p = muPl(mp.pl), L = p.tracks, pos = []; let j = 0; for (const t of mp.view) { while (L[j] !== t) j++; pos.push(j++); }
    const sel = [...mp.sel].sort((a, b) => a - b), N = muMoved(L, sel.map(i => pos[i]), pos[at] ?? pos.at(-1) + 1); if (N.every((t, i) => t === L[i])) return;
    if (p.queue) { const i = muQi(); mp.queue = [...(mu.settings.repeat === 'off' ? mp.queue.slice(0, i + 1) : [mp.queue[i]]), ...N]; mp.qi = mp.queue.length - N.length - 1; muPreload(); }
    else { const has = new Set(L), k = mu.settings.shuffle ? 'plain' : 'queue'; if (mp[k]?.length === L.length && mp[k].every(t => has.has(t))) { mp[k] = N.slice(); muPreload(); } }  // la lecture en cours suit le nouvel ordre
    p.tracks = N; if (p.mix) delete p.by; else if (!p.queue) { if (mu.order) delete mu.order[p.name]; muSave(); }
    const a = at - sel.filter(i => i < at).length; mp.sel = new Set(sel.map((_, i) => a + i)); mp.anchor = a; muRefresh();
  }
  function muDragRows() {
    const list = $('muList');
    list.addEventListener('dragstart', e => e.preventDefault());
    list.addEventListener('pointerdown', e => {
      const node = e.target.closest('.muRow,.muTile'); if (!node || e.button || e.ctrlKey || e.shiftKey || e.target.closest('button')) return;
      const i = [...mp.drawn].find(([, n]) => n === node)?.[0], view = mp.view, x0 = e.clientX, y0 = e.clientY, mark = mh('div.muDropAt'), tag = mh('div.muDragTag'); let at = null, raf = 0, cx = x0, cy = y0, arme = 0; if (i == null || $('mu').classList.contains('choix')) return;
      const tic = setTimeout(() => { arme = 1; navigator.vibrate?.(12); node.classList.add('sel'); node.style.opacity = .7; }, 330), bloque = ev => { if (arme && ev.cancelable) ev.preventDefault(); }; list.addEventListener('touchmove', bloque, {passive: false});
      const place = () => {
        const r = list.getBoundingClientRect(), g = muGeometry(), y = cy - r.top + list.scrollTop, x = cx - r.left, lim = (v, m) => Math.max(0, Math.min(m, v)), W = MU_TILE_W + MU_GAP;
        if (mu.settings.gallery) { const l = lim(Math.floor(y / g.rowH), g.rows - 1), c = lim(Math.round((x - 4) / W), g.cols); at = Math.min(view.length, l * g.cols + c); mark.style.cssText = `width:3px;height:${MU_TILE_H}px;transform:translate(${(at - l * g.cols) * W - 2}px,${l * g.rowH}px)`; }
        else { at = lim(Math.round(y / MU_ROW), view.length); mark.style.cssText = `width:100%;height:3px;transform:translateY(${Math.max(0, at * MU_ROW - 3)}px)`; }
        tag.style.transform = `translate(${cx + 15}px,${cy + 12}px)`;
      };
      const tick = () => { const r = list.getBoundingClientRect(), v = cy < r.top + 36 ? cy - r.top - 36 : cy > r.bottom - 36 ? cy - r.bottom + 36 : 0; if (v) { list.scrollTop += Math.max(-18, Math.min(18, v / 3)); place(); } raf = requestAnimationFrame(tick); };
      const move = ev => {
        cx = ev.clientX; cy = ev.clientY;
        if (at == null) {
          if (!arme) { if (Math.hypot(cx - x0, cy - y0) > 9) end(false); return; } if (Math.hypot(cx - x0, cy - y0) < 9) return;
          if (!mp.sel.has(i)) { mp.sel = new Set([i]); mp.anchor = i; muDraw(); }
          list.setPointerCapture(e.pointerId); list.classList.add('muDrag'); tag.textContent = mp.sel.size > 1 ? muCountText(mp.sel.size) : muName(view[i]); $('muSpacer').append(mark); view0.append(tag); raf = requestAnimationFrame(tick);
        }
        place();
      };
      const end = ok => { clearTimeout(tic); list.removeEventListener('touchmove', bloque); node.style.opacity = ''; if (arme) { mp.tenuAt = performance.now(); if (at == null) muContext(null, i); } cancelAnimationFrame(raf); mark.remove(); tag.remove(); list.classList.remove('muDrag'); for (const [n, f] of on) removeEventListener(n, f, true); if (ok && at != null && view === mp.view) muMoveTo(at); };
      const view0 = $('mu'), on = [['pointermove', move], ['pointerup', () => end(true)], ['pointercancel', () => end(false)], ['keydown', ev => { if (ev.key === 'Escape' && at != null) { ev.stopPropagation(); end(false); } }]];
      for (const [n, f] of on) addEventListener(n, f, true);
    });
  }

  /* ---------- audio: <audio> through Web Audio (10-band equaliser, balance, limiter, analyser for the spectrum) ---------- */
  function muEngine() {
    if (muAudio) return;
    muAudio = new Audio(); muAudio.crossOrigin = 'anonymous'; muAudio.preload = 'auto';
    muCtx = new AudioContext();
    const src = muCtx.createMediaElementSource(muAudio);
    const eq = MU_BANDS.map((f, i) => { const b = muCtx.createBiquadFilter(); b.type = i === 0 ? 'lowshelf' : i === 9 ? 'highshelf' : 'peaking'; b.frequency.value = f; b.Q.value = f <= 62 ? .7 : 1.1; return b; });
    const pan = muCtx.createStereoPanner(), comp = muCtx.createDynamicsCompressor(), analyser = muCtx.createAnalyser(), gain = muCtx.createGain(), dry = muCtx.createGain();
    comp.threshold.value = -6; comp.knee.value = 4; comp.ratio.value = 12; comp.attack.value = .005; comp.release.value = .08;
    analyser.fftSize = 4096; analyser.smoothingTimeConstant = 0;  // aucun lissage ici : muSpectrum et muVisLevels s'en chargent
    src.connect(eq[0]); eq.reduce((a, b) => (a.connect(b), b)).connect(pan);
    pan.connect(dry); dry.connect(analyser); comp.connect(analyser); analyser.connect(gain); gain.connect(muCtx.destination);
    const fast = muCtx.createAnalyser(); fast.fftSize = 1024; fast.smoothingTimeConstant = 0; analyser.connect(fast);
    muNodes = {eq, pan, comp, analyser, fast, gain, dry};
    muAudio.onended = () => muNext('fin');
    muAudio.onerror = async () => { if (!muAudio.src) return; muPlayIcon(); if (/refuse/.test(muAudio.error?.message || '') && await muAutreVersion(mp.cur)) return; muStatus(muAudio.error?.message || 'Erreur audio', T.DANGER); muWarn('lecture', muAudio.error?.message || 'flux illisible'); };
    muAudio.onplaying = () => { mp.paused = false; mp.lastTick = performance.now(); muPlayIcon(); muMiniSync(); muNeedle(); };
    muAudio.onpause = () => { muPlayIcon(); muMiniPaint(); muNeedle(); };
    muAudioSettings();
  }
  function muAudioSettings() {
    if (!muNodes) return;
    const st = mu.settings, gains = st.equalizer === 'Custom' ? st.eqBands : MU_PRESETS[st.equalizer] || MU_PRESETS.Normal;
    muNodes.eq.forEach((b, i) => b.gain.value = gains[i] || 0);
    muNodes.pan.pan.value = Math.max(-1, Math.min(1, +st.balance || 0));
    muNodes.pan.disconnect();
    muNodes.pan.connect(st.limiter || gains.some(g => g > 0) ? muNodes.comp : muNodes.dry);  // boosting profiles get a limiter, like MuPlayer's ffmpeg chains
    muVolumeApply();
  }
  /* ---------- les sons de vinyle (Options › Son) : de vrais enregistrements, posés après l'analyse pour ne pas faire bouger le visualiseur ---------- */
  const muVinyl = {on: null};  // on : le morceau sur lequel le bras est posé
  const muVinylSon = n => muVinyl[n] ||= fetch('neoplugin://neodex.music/son/' + n + '.ogg').then(r => r.arrayBuffer()).then(b => muCtx.decodeAudioData(b)).catch(e => { muVinyl[n] = null; throw e; });
  async function muVinylJoue(n, vol, loop) {
    try { const buffer = await muVinylSon(n), s = muCtx.createBufferSource(), g = muCtx.createGain(); if (loop && !muVinyl.on) return; s.buffer = buffer; s.loop = !!loop; g.gain.value = loop ? 0 : vol; s.connect(g).connect(muNodes.gain);
      if (loop) { muVinyl.g?.stop(); muVinyl.g = {g, stop: () => { g.gain.setTargetAtTime(0, muCtx.currentTime, .12); s.stop(muCtx.currentTime + 1); }}; muVinylVol(); } s.start(0, loop ? Math.random() * buffer.duration : 0); } catch (e) { muWarn('son de vinyle', e); }
  }
  const muVinylVol = () => muVinyl.g?.g.gain.setTargetAtTime(((mu.settings.crackle ?? 50) / 50) ** 2, muCtx.currentTime, .15);
  function muNeedle() {}
  function muVolumeApply() { if (muNodes) muNodes.gain.gain.value = Math.max(0, mu.settings.volume * (mu.settings.replaygain ? mp.gain : 1)); }
  function muSetVolume(v) { mu.settings.volume = Math.max(0, Math.min(1, v)); if ($('muVol')) { $('muVol').value = Math.round(mu.settings.volume * 100); $('muVol').style.setProperty('--v', $('muVol').value + '%'); $('muVolN').textContent = $('muVol').value + ' %'; } muVolumeApply(); muSave(2000); }
  function muSetEq(name) { mu.settings.equalizer = name; muEqUi(); muAudioSettings(); muSave(); }
  const muEqStep = d => { const k = Object.keys(MU_PRESETS), i = k.indexOf(mu.settings.equalizer); muSetEq(k[(i < 0 ? 0 : i + d + k.length) % k.length]); };  // « Custom » n'est pas dans la liste : on repart du premier
  const muSrc = t => t.file && mp.exists[t.file] !== false ? 'neoplugin://neodex.music/file/' + encodeURIComponent(t.file) : t.url ? 'neoplugin://neodex.music/stream/?u=' + encodeURIComponent(muAutres.get(t.url) || t.url) : '';

  /* ---------- play, pause, next, previous (anti-bounce 120 ms + 0.5 s between manual changes, like MuPlayer) ---------- */
  function muRequest(i, opts = {}) {
    if (performance.now() - mp.skipAt < 500) return false;
    mp.skipAt = performance.now();
    clearTimeout(mp.debounce);
    let queue = mp.view.slice(), at = i;
    if (mu.settings.shuffle && !muPl(mp.pl).queue) { mp.plain = queue; queue = [queue[i], ...muSmartOrder(queue.filter((_, k) => k !== i), {skips: muHabits().skip})]; at = 0; }
    mp.debounce = setTimeout(() => muPlay(queue, at, opts), 120);
    return true;
  }
  async function muPlay(queue, i, {record = true, start = 0} = {}) {
    const t = queue[i]; if (!t) return;
    muEngine();
    if (muCtx.state === 'suspended') muCtx.resume();
    if (t.file && !(t.file in mp.exists)) Object.assign(mp.exists, await neo.musicExists([t.file]));
    if (t.file && mp.exists[t.file] === false && t.url && !muOnline(mp.pl) && muPlaylistOf(t)?.mode !== 'online') {  // synced from another PC: download the file here first
      muStatus('Téléchargement pour cet appareil...', T.ACCENT_2);
      try { await muDownloadInto(t); } catch (e) { muWarn('téléchargement', e); }
    }
    const src = muSrc(t);
    if (!src) return muNotify('error', 'Lecture', 'Cette musique n\'a pas de source disponible.');
    mp.queue = queue; mp.qi = i; mp.cur = t; mp.length = muDur(t); mp.resume = 0;
    mp.gain = muCache[muId(t)]?.g ?? 1; muVolumeApply();
    muAudio.src = src; if (!muDur(t)) muAudio.addEventListener('loadedmetadata', () => { if (mp.cur !== t) return; t.duration = Math.round(muAudio.duration) || 0; mp.length = muDur(t); muSave(); muDraw(); }, {once: true});
    if (start > 0) muAudio.addEventListener('loadedmetadata', () => { try { muAudio.currentTime = start; } catch {} }, {once: true});
    muAudio.play().catch(e => { if (e.name !== 'AbortError') { muStatus('Erreur audio', T.DANGER); muWarn('lecture', e); } });
    mp.paused = false; mp.lastTick = performance.now();
    muStatus(t.file && mp.exists[t.file] !== false ? 'Lecture' : 'Chargement du flux...', T.ACCENT_2);
    muAudio.addEventListener('playing', () => muStatus('Lecture', T.ACCENT_2), {once: true});
    muTitleUi(t);
    muSetCover(t); muFavButton(); muPageMark(); muDraw(); muDrawProgress(true);
    muAnalyse(t);
    if (record) muRecordPlay(t);
    muSidebar(); if (mp.mix?.queue) muShowMix({...mp.mix, tracks: muUpcoming()}, true);
    muPreload();
    muMiniPaint();
    muScheduleReco();
    muSaveSession();
  }
  const muPlaylistOf = t => mu.playlists.find(p => p.tracks.includes(t));
  function muToggle() {
    muEngine();
    if (mp.cur && !muAudio.paused) return muPause();
    if (mp.cur && muAudio.src && muAudio.paused && !muAudio.ended && mp.paused) { muCtx.resume(); muAudio.play(); mp.paused = false; mp.lastTick = performance.now(); muStatus('Lecture', T.ACCENT_2); muPlayIcon(); return; }
    const i = mp.sel.size ? Math.min(...mp.sel) : Math.max(0, mp.view.findIndex(t => muId(t) === muId(mp.cur)));
    if (!mp.view.length) return;
    const same = mp.cur && muId(mp.view[i]) === muId(mp.cur);
    muPlay(mp.view.slice(), i, {start: same ? mp.resume : 0});
  }
  function muPause() { if (!muAudio) return; muAudio.pause(); mp.paused = true; mp.lastTick = 0; muStatus('Pause', T.WARN); muPlayIcon(); muSaveSession(); }
  function muStop() { if (!muAudio) return; muAudio.pause(); muAudio.currentTime = 0; mp.paused = true; mp.lastTick = 0; muPlayIcon(); muStatus('Stop', T.SUBTEXT); }
  function muStep(d, auto) {
    let q = mp.queue.length ? mp.queue : mp.view; if (!q.length) return false;
    if (auto === 'fin') muReact(muRecoGiven(mp.cur?.url), true);
    const rep = mu.settings.repeat; let i = mp.queue.length ? muQi() : q.findIndex(t => muId(t) === muId(mp.cur));
    if (auto === 'fin' && rep === 'one' && i >= 0) { muPlay(q, i); return true; }
    if (auto === 'fin' && rep === 'off' && i === q.length - 1) { muStop(); return false; }
    if (d > 0 && !auto && mp.cur && muAudio && !muAudio.paused) { const s = muAudio.currentTime, h = muHabits().skip, k = muSongKey(mp.cur), D = muAudio.duration || 999; if (s > D * .5) muReact(muRecoGiven(mp.cur.url), true); if (s > 1 && s < 30 && s < D * .5) { muReact(muRecoGiven(mp.cur.url), false); h[k] = (h[k] || 0) + 1; const ks = Object.keys(h); if (ks.length > 2000) delete h[ks[0]]; } }  // passé avant 30 s : ce morceau reviendra moins souvent
    if (d > 0 && i === q.length - 1 && mu.settings.shuffle && q.length > 2) { q = muSmartOrder(q, {skips: muHabits().skip}); i = -1; if (muId(q[0]) === muId(mp.cur)) q.push(q.shift()); }  // la liste mélangée est finie : un nouvel ordre
    else if (i < 0) i = d > 0 ? -1 : 0;
    i = (i + d + q.length) % q.length;
    if (auto) { muPlay(q, i); return true; }
    if (performance.now() - mp.skipAt < 500) return false;
    mp.skipAt = performance.now(); clearTimeout(mp.debounce); mp.debounce = setTimeout(() => muPlay(q, i), 120);
    muSkipCooldown();
    return true;
  }
  // le morceau suivant est en ligne : son adresse est demandée d'avance, il démarre tout de suite
  function muPreload() { clearTimeout(mp.preT); mp.preT = setTimeout(() => { const n = mu.settings.repeat === 'one' ? null : muUpcoming()[0]; if (n?.url && !(n.file && mp.exists[n.file] !== false) && /youtu/.test(n.url)) neo.musicPrepare(n.url).catch(() => {}); }, 8000); }
  function muNext(auto) { if (muSleepCountdown()) return false; return muStep(1, auto); }
  function muPrev() { return muStep(-1); }
  function muSkipCooldown() { for (const id of ['muPrev', 'muNext']) { const b = $(id); b.disabled = true; setTimeout(() => b.disabled = false, 500); } }
  function muSeek(sec) { if (!muAudio || !mp.cur) return; const d = muAudio.duration || mp.length; try { muAudio.currentTime = Math.max(0, Math.min(d - .2, sec)); } catch {} muSpec.ref = -54; muDrawProgress(); }
  function muShuffle() {  // joue la playlist ouverte dans un ordre mélangé ; la playlist elle-même ne bouge pas
    const p = muPl(mp.pl); if (!p.tracks.length) return;
    const q = muSmartOrder(p.tracks, {skips: muHabits().skip}); mp.plain = p.tracks.slice(); mu.settings.shuffle = true; muModesUi(); muSave();
    muShuffleAchievement(muId(q[0]));
    mp.skipAt = 0; clearTimeout(mp.debounce); muPlay(q, 0);
  }
  // le widget de l'accueil de NeoDex (widget.js, son petit lecteur) : le morceau en cours, la suite, les couleurs du thème ;
  // envoyé quand quelque chose change (la progression, il la fait avancer lui-même ; renvoyée toutes les 15 s contre la dérive)
  let muWLast = '', muWAt = 0;
  function muWidget() {
    mp.wAt = performance.now();
    const t = mp.cur; if (!ctx.widget?.set || !T) return;
    const playing = !!muAudio && !muAudio.paused, q = mp.queue.length ? mp.queue : mp.view, i = t ? q.findIndex(x => muId(x) === muId(t)) : -1;
    const s = mu.settings, look = { T, deck: { look: muLook(), vinyl: s.vinyl, deckBase: s.deckBase, deckArm: s.deckArm, deckStyle: s.deckStyle, deckLuxe: s.deckLuxe, visualizer: s.visualizer !== false, vis: muVisStyle() }, level: muLevel().level, vol: s.volume, font: muFont(), ms: $('mu').dataset.ms || 'nova', amb: muAmbSmallOn() };  // le visuel choisi du petit lecteur
    const w = t ? { title: muName(t), artist: t.author || muPlaylistOf(t)?.name || '', cover: s.noImages ? '' : t.cover || '', playing, fav: mp.favs.has(muId(t)), dur: muAudio?.duration || muDur(t) || 0, ...look } : look;
    muPresence();
    const k = JSON.stringify(w); if (k === muWLast && Date.now() - muWAt < 15e3) return; muWLast = k; muWAt = Date.now(); mp.wData = w;
    ctx.widget.set({ data: { ...w, pos: muAudio?.currentTime || 0, at: Date.now() } }).catch(() => {});
  }
  // le statut Discord « Écoute NeoMusic » (Options → Discord) : le morceau et sa barre de temps ; effacé en pause ou à l'arrêt.
  // Envoyé seulement quand quelque chose change (morceau, pause, saut dans le morceau de plus de 3 s)
  // l'application Discord « NeoMusic » de NeoDex : la même pour tout le monde (un identifiant public, pas un secret)
  const MU_DISCORD_APP = '1572986824257839216';
  // la playlist et la place du morceau (3 sur 12), le niveau d'écoute dans le petit logo ; 2.4.8 : en pause, le statut s'efface tout de suite (Nolan)
  let muPrLast = '';
  function muPresence() {}
  function muWidgetSpec(now) {  // le spectre du widget, comme celui du petit lecteur (le widget le lisse lui-même entre deux envois)
    if (!mp.wData?.title || !ctx.widget?.set || mu.settings.visualizer === false || now - (mp.wsAt || 0) < 120) return; mp.wsAt = now;
    ctx.widget.set({ data: { ...mp.wData, spec: muSpec.levels.map(v => Math.round(v * 100) / 100), pos: muAudio?.currentTime || 0, at: Date.now() } }).catch(() => {});
  }
  function muPlayIcon() {
    const on = !!muAudio && !muAudio.paused, b = $('muPlay'); if (!b) return;
    b.innerHTML = muIcon(on ? 'pause' : 'play', 30); $('mu').classList.toggle('sing', on);
    const k = $('muKick'); k.textContent = on ? 'EN LECTURE' : mp.cur ? 'EN PAUSE' : 'À L\'ARRÊT'; k.classList.toggle('off', !on);
    for (const e of $('muPlaylists').children) e.classList.toggle('play', on && !!mp.cur && e.dataset.n === muPlaylistOf(mp.cur)?.name);
    muWidget(); muTelBande();
  }
  function muTitleUi(t) {
    $('muTitle').textContent = $('muTitle').title = muName(t); $('muArtist').textContent = t.author || '';
    muPlayIcon(); const p = muPlaylistOf(t); setTimeout(muTelBande); $('muFrom').textContent = [mp.mix && !mp.mix.queue ? mp.mix.name : p?.name || '', mp.queue.length > 1 ? (muQi() + 1) + ' / ' + mp.queue.length : ''].filter(Boolean).join(' · ');
  }
  function muFavButton() { const on = !!mp.cur && muIsFav(mp.cur), b = $('muFav'); b.classList.toggle('on', on); b.innerHTML = muIco(on ? 'heart' : 'heartO', 21, on ? 'var(--mheart)' : 'var(--msub)') + '<span>Favori</span>'; }

  /* ---------- waveform + ReplayGain of a track: decoded once in the page, kept on this PC ---------- */
  let muAnalysing = Promise.resolve();
  function muAnalyse() {}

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

  /* ---------- the "now playing" visuals: vinyl (or square cover) with inertia, waveform progress, spectrum ---------- */
  function muSetCover(t) {
    mp.coverOld = mp.coverImg ? {img: mp.coverImg, disc: mp.disc} : null;
    mp.fadeAt = performance.now();
    mp.coverImg = null; mp.disc = null;
    if (!t || mu.settings.noImages) return; if (!t.cover) { muFetchCover(t).then(ok => { if (ok && mp.cur === t) muSetCover(t); }); return; }  // un titre trouvé en ligne n'a pas encore sa pochette sur ce PC
    const img = new Image(); img.crossOrigin = 'anonymous';
    img.onload = () => { if (mp.cur === t) { mp.coverImg = img; mp.disc = null; mp.fadeAt = performance.now(); muChauffe(); } };
    img.onerror = () => muFetchCover(t).then(ok => { if (ok && mp.cur === t) img.src = t.cover; });
    img.src = t.cover;
  }
  /* ---------- la platine en pixel art : tout est posé pixel par pixel dans une petite image, agrandie ensuite sans lissage.
     Le disque tourne pour de vrai : chaque pixel va chercher sa couleur dans la pochette (réduite en gros pixels) à l'angle du moment.
     Le bras se pose quand la musique joue, avance vers le centre avec le morceau et se relève à la pause. ---------- */
  // platine:début (recopié tel quel dans widget.js par tools/widget-sync.js)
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
  // platine:fin
  function muDrawCover(now) {
    const cv = $('muCover'), r = cv.getBoundingClientRect(), k = devicePixelRatio || 1, w = Math.round(r.width * k), h = Math.round(r.height * k);
    if (!w || !h) return;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    const g = cv.getContext('2d'); g.imageSmoothingEnabled = true; g.clearRect(0, 0, w, h);
    if (muLook() !== 'cover') return muSmallArt(cv, now);
    const W = Math.min(w, h), fade = mp.coverOld ? Math.min(1, (now - mp.fadeAt) / 180) : 1;
    const paint = (img, alpha) => {
      g.globalAlpha = alpha;
      if (img) { const s = Math.min(img.width, img.height); g.imageSmoothingQuality = 'high'; g.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, W * .03, W * .03, W * .94, W * .94); }
      else { g.fillStyle = T.CARD_ALT; g.fillRect(W * .03, W * .03, W * .94, W * .94); g.fillStyle = T.ACCENT; g.font = `bold ${Math.round(W * .3)}px 'Pixelify Clair'`; g.textAlign = 'center'; g.fillText('?', W / 2, W / 2 + W * .1); }
      g.globalAlpha = 1;
    };
    if (fade < 1 && mp.coverOld) paint(mp.coverOld.img, 1 - fade); else mp.coverOld = null;
    paint(mp.coverImg, fade);
  }
  function muProgressEvents() {
    const cv = $('muProgress'), at = e => { const r = cv.getBoundingClientRect(); return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * (muAudio?.duration || mp.length); };
    cv.onpointerdown = e => { if (!mp.cur) return; cv.setPointerCapture(e.pointerId); mp.seeking = mp.preview = at(e); muDrawProgress(); };
    cv.onpointermove = e => { if (!mp.cur || !(muAudio?.duration || mp.length)) return; mp.preview = at(e); if (mp.seeking != null) mp.seeking = mp.preview; muDrawProgress(); };
    cv.onpointerup = e => { if (mp.seeking == null) return; const s = at(e); mp.seeking = null; muSeek(s); };
    cv.onpointercancel = () => { mp.seeking = mp.preview = null; muDrawProgress(); };
    cv.onpointerleave = () => { if (mp.seeking == null) mp.preview = null; muDrawProgress(); };
  }
  function muDrawProgress(geom) {
    const cv = $('muProgress'); if (!cv) return;
    const w = Math.round(cv.clientWidth * devicePixelRatio), h = Math.round(36 * devicePixelRatio);
    if (geom || cv.width !== w) { cv.width = w; cv.height = h; }
    const g = cv.getContext('2d'), dur = muAudio?.duration || mp.length || 0, pos = muAudio?.currentTime || mp.resume || 0;
    const ratio = dur ? Math.max(0, Math.min(1, pos / dur)) : 0, k = devicePixelRatio;
    g.clearRect(0, 0, w, h);
    muTelAvance(); if (!$('mu').classList.contains('lect')) return; $('muTime').textContent = muClock(pos); $('muTimeEnd').textContent = muClock(dur);
    const aim = dur && mp.cur ? mp.seeking ?? mp.preview : null, tip = $('muSeekTip'); tip.style.visibility = aim == null ? 'hidden' : 'visible';  // l'endroit visé : un trait et une bulle, la barre ne bouge qu'au clic relâché
    if (aim != null) { tip.textContent = muClock(aim); tip.style.left = Math.round(cv.offsetLeft + aim / dur * cv.clientWidth) + 'px'; }
    const mark = () => { if (aim == null) return; const X = Math.round(aim / dur * w / k) * k; g.fillStyle = T.BG; g.fillRect(X - 3 * k, 0, 6 * k, h); g.fillStyle = T.ACCENT_2 || T.TEXT; g.fillRect(X - 1.5 * k, 0, 3 * k, h); };
    const P = 3 * k, rows = Math.floor(h / P), cols = Math.floor(w / (2 * P)), done = Math.floor(cols * ratio), y0 = Math.round((rows - 4) / 2 * P);  // des blocs de 4 lignes : la première éclairée, la dernière dans l'ombre, et un curseur blanc
    const tones = (c, l) => [l, c, c, muShade(c, -.32)], on = tones(T.ACCENT, muBlend(T.ACCENT, '#ffffff', .55)), off = tones(T.CARD_ALT, muBlend(T.CARD_ALT, T.ACCENT, .3));
    for (let i = 0; i < cols; i++) for (let r = 0; r < 4; r++) { g.fillStyle = (i < done ? on : off)[r]; g.fillRect(i * 2 * P, y0 + r * P, P * 2, P); }
    if (dur) { const x = Math.min(cols - 1, done) * 2 * P - P / 2; g.fillStyle = T.BG; g.fillRect(x - P, y0 - P, 4 * P, 6 * P); g.fillStyle = '#ffffff'; g.fillRect(x, y0 - P, 2 * P, 6 * P); }
    mark();
  }
  /* ---------- le visualiseur choisi : son nom, sa phrase, son niveau ---------- */
  const MU_VIS_LIST = {barres: ['Barres', 'Des barres nettes et leurs pics', 0], onde: ['Onde', 'Deux rubans qui coulent avec les basses et les voix', 3], courbe: ['Courbe', 'La courbe du son, comme dans un égaliseur de studio', 6], feu: ['Feu', 'Des flammes nourries par la musique', 15], aurore: ['Aurore', 'Une aurore boréale que chaque note tire vers le haut', 25], super: ['Super', 'Échos, étincelles et poussière projetée par les basses', 30]};
  const muVisStyle = () => { const s = mu.settings, v = MU_VIS_LIST[s.vis] ? s.vis : s.superVis ? 'super' : 'barres'; return muLevel().level >= MU_VIS_LIST[v][2] ? v : 'barres'; };
  const muVisOn = now => { if (now - (mp.supAt || -1e9) > 2000) { mp.supAt = now; mp.vis = muVisStyle(); } return mp.vis; };
  /* ---------- l'analyse du son, comme un analyseur de studio ----------
     · 64 bandes de même largeur en octaves, de 32 Hz à 16 kHz, où l'on additionne l'énergie de toutes les fréquences ;
     · deux fenêtres : longue (85 ms) pour séparer les graves, courte (21 ms) pour que les aigus claquent ;
     · une pente de 4,5 dB par octave (l'addition par bande en donne déjà 3), pour que la musique remplisse tout l'écran ;
     · une échelle en décibels, sur les 36 dB sous la plus forte note des dernières secondes ; sous -54 dB, c'est du silence. */
  const MU_FINE = 64, MU_FINE_E = Array.from({length: MU_FINE + 1}, (_, i) => 32 * 500 ** (i / MU_FINE)), MU_RANGE = 36, MU_SPEC_N = 24;
  const muSpec = {levels: Array(MU_SPEC_N).fill(0), ref: -54};
  const muDbLevel = (db, ref) => { const x = 1 + (db - ref) / MU_RANGE; return x > 0 ? Math.min(1, x) ** 1.4 : 0; };
  function muSpectrum(now) {
    const {analyser: A, fast: B} = muNodes, a = muSpec.a ||= new Float32Array(A.frequencyBinCount), b = muSpec.b ||= new Float32Array(B.frequencyBinCount), F = muSpec.db ||= new Float32Array(MU_FINE), L = muSpec.fine ||= new Float32Array(MU_FINE), dt = Math.min(.1, (now - (muSpec.at || now)) / 1000); muSpec.at = now;
    A.getFloatFrequencyData(a); B.getFloatFrequencyData(b); let top = -200;
    for (let k = 0; k < MU_FINE; k++) {
      const lo = MU_FINE_E[k], hi = MU_FINE_E[k + 1], d = lo > 1500 ? b : a, hz = muCtx.sampleRate / (lo > 1500 ? B : A).fftSize, x0 = lo / hz, x1 = hi / hz, pw = j => 10 ** (d[j] / 10) || 0; let p = 0;
      if (x1 - x0 < 2) { const c = (x0 + x1) / 2, j = Math.floor(c); p = (pw(j) * (1 - c + j) + pw(j + 1) * (c - j)) * (x1 - x0); } else for (let j = Math.round(x0); j < Math.round(x1); j++) p += pw(j);
      F[k] = 10 * Math.log10(p + 1e-20) + 1.5 * Math.log2(Math.sqrt(lo * hi) / 1000); if (F[k] > top) top = F[k];
    }
    muSpec.ref = Math.max(-54, top, muSpec.ref - 2.5 * dt);  // le repère redescend lentement : un passage calme reste plus bas que le refrain
    for (let k = 0; k < MU_FINE; k++) L[k] = muDbLevel(F[k], muSpec.ref);
    const S = muSpec.levels, down = Math.exp(-8 * dt); for (let i = 0; i < MU_SPEC_N; i++) { const f = i / (MU_SPEC_N - 1) * (MU_FINE - 1), j = Math.min(MU_FINE - 2, Math.floor(f)), v = Math.max(L[j], L[j + 1]); S[i] = Math.max(v, S[i] * down); }  // les 24 niveaux du widget et des basses
  }
  // pixel-art bars, drawn at the size of the art pixels then scaled up without smoothing: each bar has 4 colour tiers from its foot to
  // its top (dithered where they meet), a light left edge and a dark right edge for the relief, a bright cap, a peak marker that holds
  // then falls, a hard pixel drop shadow (1 then 2 pixels down-right, the second fainter), and a faint dotted grid behind.
  // Hue sweeps ACCENT -> DANGER -> ACCENT_2 like MuPlayer.
  // platine:début (recopié tel quel dans widget.js par tools/widget-sync.js)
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
  // platine:fin

  /* ---------- portable player: when NeoMusic's tab is left while a song plays, a small player stays in a corner of NeoDex ---------- */
  function muMiniBuild() {
    const btn = (id, icon, title, fn, size = 15) => mh('button.mmBtn#' + id, {title, html: muIcon(icon, size), onclick: e => { e.stopPropagation(); fn(); setTimeout(muMiniPaint, 80); }});
    const box = mh('div.muMini#muMini', {title: 'Glisser : déplacer · Clic : pause / lecture · Double-clic : revenir à NeoMusic · Molette : volume'},
      mh('canvas#mmAmb'), mh('canvas#mmDisc'),
      mh('div.mmBody', {},
        mh('div.mmTxt', {}, mh('b#mmTitle'), mh('span#mmArtist')),
        mh('div.mmSpecBox', {}, mh('canvas#mmSpec')),
        mh('div.mmBar', {}, mh('div#mmSeek', {title: 'Aller à ce moment'}, mh('i')), mh('span#mmTime')),
        mh('div.mmCtl', {}, btn('mmPrev', 'prev', 'Morceau précédent', () => muPrev()), btn('mmPlay', 'pause', 'Lecture / pause', () => muToggle()), btn('mmNext', 'next', 'Morceau suivant', () => muNext()), btn('mmFav', 'heart', 'Favori', () => muToggleFav()), mh('span#mmVol'))),
      mh('div.mmTop', {}, btn('mmForm', 'mini', 'Changer de forme : bande, carré, pastille', () => muMiniForm(), 12), btn('mmBack', 'left', 'Revenir à NeoMusic', () => muShowTab(), 12), btn('mmClose', 'close', 'Fermer (la musique continue)', () => { mp.miniOff = true; muMiniSync(); }, 12)));
    box.querySelector('#mmSeek').onclick = e => { e.stopPropagation(); const r = e.currentTarget.getBoundingClientRect(); muSeek((e.clientX - r.left) / r.width * (muAudio?.duration || mp.length)); };
    box.onwheel = e => { e.preventDefault(); muSetVolume(mu.settings.volume + (e.deltaY < 0 ? .05 : -.05)); muMiniPaint(); };
    box.ondblclick = e => { if (!e.target.closest('button, #mmSeek')) muShowTab(); };
    box.onpointerdown = e => {  // drag to move (remembered), a plain click = pause / play, like the video mini player
      if (e.button || e.target.closest('button, #mmSeek')) return;
      const sx = e.screenX, sy = e.screenY, o = {...mp.miniPos}; let moved = false;
      box.setPointerCapture(e.pointerId);
      box.onpointermove = m => { if (!moved && Math.hypot(m.screenX - sx, m.screenY - sy) < 4) return; moved = true; box.classList.add('drag'); mp.miniPos = {x: o.x + m.screenX - sx, y: o.y + m.screenY - sy}; muMiniPlace(); };
      box.onpointerup = () => { box.onpointermove = box.onpointerup = null; box.classList.remove('drag'); if (moved) { try { localStorage.neoMusicMini = JSON.stringify(mp.miniPos); } catch {} } else { muToggle(); setTimeout(muMiniPaint, 80); } };
    };
    try { mp.miniPos = JSON.parse(localStorage.neoMusicMini || 'null'); } catch {}
    document.body.append(box);
    new ResizeObserver(() => { if (mp.miniOn && !box.classList.contains('drag')) muMiniPlace(); }).observe(box);  // sa hauteur change avec sa forme et avec le spectre
    addEventListener('resize', () => mp.miniOn && muMiniPlace());
  }
  const MU_FORMS = ['bande', 'carre', 'pastille'];
  function muMiniForm() { const s = mu.settings; s.miniForm = MU_FORMS[(MU_FORMS.indexOf(s.miniForm) + 1 || 1) % 3]; muSave(); muMiniPaint(); muMiniPlace(); }
  function muShowTab() { newTab('plugin:neodex.music'); }
  function muMiniPlace() {
    const box = $('muMini'), w = box.offsetWidth || 430, h = box.offsetHeight || 118;
    if (host.float) {  // dans le bac à sable de NeoDex : c'est la frame entière qui flotte dans un coin de NeoDex, NeoDex la garde dans la fenêtre
      const at = mp.miniPos; host.float({w, h, x: at?.x, y: at?.y}).then(p => { if (p && mp.miniOn) mp.miniPos = p; }).catch(() => {}); return;
    }
    if (!mp.miniPos) {  // first time: bottom right, above the video mini player if one is shown
      const vid = document.body.classList.contains('hasMini') ? parseFloat(getComputedStyle(document.body).getPropertyValue('--my')) : NaN;
      mp.miniPos = {x: innerWidth - w - 24, y: (isFinite(vid) ? vid - 18 : document.body.clientHeight - 24) - h};
    }
    mp.miniPos = {x: Math.round(Math.min(Math.max(mp.miniPos.x, 0), innerWidth - w)), y: Math.round(Math.min(Math.max(mp.miniPos.y, 46), document.body.clientHeight - h))};
    box.style.left = mp.miniPos.x + 'px'; box.style.top = mp.miniPos.y + 'px';
  }
  // shown when NeoMusic's tab is not the one on screen and a song plays (then it stays while paused); its X pauses and hides it until NeoMusic is shown again
  function muMiniSync() {}
  function muMiniPaint() {
    if (!mp.miniOn || !mp.cur) return;
    const t = mp.cur, playing = muAudio && !muAudio.paused, fav = muIsFav(t), box = $('muMini'), f = MU_FORMS.includes(mu.settings.miniForm) ? mu.settings.miniForm : 'bande';
    for (const x of MU_FORMS) box.classList.toggle(x, x === f);
    box.classList.toggle('deck', ['deck', 'sleeve'].includes(muLook()));  // avant muMiniPlace : sa taille en dépend
    $('mmTitle').textContent = muName(t); $('mmArtist').textContent = t.author || muPlaylistOf(t)?.name || '';
    $('mmPlay').innerHTML = muIcon(playing ? 'pause' : 'play', 15);
    $('mmFav').classList.toggle('on', fav); $('mmFav').title = fav ? 'Retirer des favoris' : 'Ajouter aux favoris';
    $('mmVol').textContent = Math.round(mu.settings.volume * 100) + ' %';
  }
  function muMiniFrame(now) {
    const on = muAmbSmallOn(); $('muMini').classList.toggle('amb', on); if (on) muAmbSmall(muAmbMini, $('muMini'), $('mmAmb'), $('mu').dataset.ms || 'nova', T, muBass(), now);
    muSmallArt($('mmDisc'), now);
    const st = muVisOn(now), sup = st !== 'barres', vis = mu.settings.visualizer !== false, sb = $('mmSpec').parentElement; sb.classList.toggle('sup', sup); sb.style.visibility = vis ? '' : 'hidden';  // the super visualiser follows into the portable player; none when the visualiser is off
    if (!vis || !sb.offsetWidth); else muVis($('mmSpec'), sup ? 39 : 24, now, st);
    const dur = muAudio?.duration || mp.length || 0, pos = muAudio?.currentTime || mp.resume || 0;
    $('mmSeek').firstChild.style.width = (dur ? Math.min(100, pos / dur * 100) : 0) + '%';
    $('mmTime').textContent = muClock(pos) + ' / ' + muClock(dur);
  }
  // platine:début (recopié tel quel dans widget.js par tools/widget-sync.js : le widget dessine aussi l'ambiance)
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
  const muMs = name => name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\W/g, '');
  function muAmbStill(cv, name, T) {  // la vignette d'un thème : son décor après quelques instants, sans bouger
    const st = {}, box = {offsetWidth: 255, offsetHeight: 132}; for (let i = 0; i < 24; i++) { st.at = 1000 + i * 60; muAmbSmall(st, box, cv, muMs(name), T, .3, 1100 + i * 60); }
  }
  function muAmbFrame(now) {
    const cv = $('muAmb'), on = mu.settings.ambiance !== false && !mu.settings.noImages, root = $('mu');
    root.classList.toggle('amb', on);
    if (!on) { if (muAmb.ms) { muAmb.ms = ''; cv.getContext('2d').clearRect(0, 0, cv.width, cv.height); } return; }
    if (now - muAmb.at < 33) return;
    const W = Math.ceil(root.clientWidth / 3), H = Math.ceil(root.clientHeight / 3); if (!W || !H) return;
    const ms = root.dataset.ms || 'nova', C = muAmbC(T);
    if (now - (muAmb.gAt || 0) > 1000) {  // la ligne de sol : le bas des cartes du haut (elles laissent le plus voir la scène)
      muAmb.gAt = now; const top = root.getBoundingClientRect().top, b = Math.max(0, ...[...root.querySelectorAll('.muNow,.muReco')].filter(e => e.offsetHeight).map(e => e.getBoundingClientRect().bottom - top));
      const G = Math.round(b ? Math.max(H * .35, Math.min(H * .8, b / 3)) : H * .62); if (Math.abs(G - (muAmb.G || 0)) > 3) { muAmb.G = G; muAmb.ms = ''; }
      const nw = root.querySelector('.muNow'), rr = root.getBoundingClientRect(), q = nw?.offsetHeight && nw.getBoundingClientRect();  // la carte du lecteur, en pixels de la toile (Cyber s'y fait discret)
      muAmb.now = q ? [(q.left - rr.left) / 3, (q.top - top) / 3, (q.right - rr.left) / 3, (q.bottom - top) / 3] : null;
    }
    muAmbDraw(cv, W, H, ms, C, muBass(), now);
  }
  const muBass = () => muAudio && !muAudio.paused ? (muSpec.levels[0] + muSpec.levels[1] + muSpec.levels[2]) / 3 || 0 : 0;
  const muAmbMini = {};  // l'état de l'ambiance du petit lecteur (Options : « Ambiance sur le petit lecteur et le widget »)
  const muAmbSmallOn = () => !!mu.settings.ambMini && mu.settings.ambiance !== false && !mu.settings.noImages;
  function muFrame(now) {
    requestAnimationFrame(muFrame);
    if (now - (mp.frameAt || 0) < 30) return; mp.frameAt = now; const lect = mp.built && $('mu').classList.contains('lect');
    const main = view.classList.contains('on');
    if (document.hidden || (!main && !mp.miniOn && !mp.wData?.title)) return;  // nothing on screen (nor a song for the home widget): no drawing at all (the music still plays)
    if (muAudio && !muAudio.paused && muNodes) { muSpectrum(now); }
    else muSpec.ref = -54;
    muSpin(now);
    if (main) {
      if (lect || !(mp.pair = !mp.pair)) muAmbFrame(now); if (lect) muDrawCover(now); if (lect && mu.settings.visualizer) { const h = $('muSpectrum').parentElement.clientHeight; if (h > 12) muVis($('muSpectrum'), h, now, muVisOn(now)); }
      if (muAudio && !muAudio.paused && now - (mp.progAt || 0) > 120) { mp.progAt = now; muDrawProgress(); }
    } else if (mp.miniOn) muMiniFrame(now);
    if (muAudio && !muAudio.paused) { muWidgetSpec(now); if (performance.now() - (mp.wAt || 0) > 5000) muWidget(); }
  }

  // NeoMusic caché (on est sur l'accueil) : le navigateur arrête requestAnimationFrame dans son cadre, et le spectre du widget de
  // l'accueil restait figé. Ce minuteur prend le relais tant que muFrame ne tourne plus.
  setInterval(() => {
    const now = performance.now();
    if (now - (mp.frameAt || 0) < 250 || !muAudio || muAudio.paused || !mp.wData?.title) return;
    if (muNodes) muSpectrum(now);
    muWidgetSpec(now); if (now - (mp.wAt || 0) > 5000) muWidget();
  }, 100);

  /* ---------- listening time, levels, session (every 250 ms like MuPlayer's update_clock) ---------- */
  function muClockTick() {
    if (!muAudio || muAudio.paused || !mp.cur) return;
    const now = performance.now();
    if (mp.lastTick) {
      const s = Math.min(.5, Math.max(0, (now - mp.lastTick) / 1000)), st = mu.stats, title = mp.cur.display_title || '', artist = mp.cur.author || 'Inconnu';
      st.seconds = (+st.seconds || 0) + s;
      st.songs_time[title] = (+st.songs_time[title] || 0) + s; st.artists_time[artist] = (+st.artists_time[artist] || 0) + s;
      const M = muMonth(st, muToday(new Date())); M.secs = Math.round((M.secs + s) * 10) / 10;
      muLevelCheck();
      if (now - mp.saveAt > 15000) { mp.saveAt = now; muSaveSession(false); muSave(500); }
    }
    mp.lastTick = now;
    if (mp.sleepAt && Date.now() >= mp.sleepAt) muSleepCountdown();
  }
  function muSaveSession(save = true) {
    if (!mp.cur) return;
    mu.session = {playlist: muPlaylistOf(mp.cur)?.name || mp.pl, id: muId(mp.cur), position: muAudio ? muAudio.currentTime : mp.resume};
    if (save) muSave();
  }
  function muRestoreSession() {
    const s = mu.session; if (!s?.id) return;
    const p = muPl(s.playlist), t = p?.tracks.find(x => muId(x) === s.id); if (!t) return;
    mp.cur = t; mp.queue = p.tracks.slice(); mp.resume = Math.max(0, +s.position || 0); mp.length = muDur(t); mp.paused = true;
    muTitleUi(t);
    muSetCover(t); muFavButton(); muDrawProgress(true);
    const i = mp.view.findIndex(x => x === t); if (i >= 0) { mp.sel = new Set([i]); mp.anchor = i; muDraw(); }
  }

  /* ---------- status line (title bar) ---------- */
  function muStatus(text, color) {
    clearInterval(mp.statusTimer); mp.statusTimer = null;
    const el = $('muStatus'); if (!el) return;
    muTelDit(text);
    el.style.color = color || T.WARN;
    if (!/^Téléchargement \d/.test(text)) muProgressBar(0);
    if (/\.\.\.$/.test(text) || /attente/i.test(text)) {  // the "..." of a long task moves
      const base = text.replace(/\.+$/, ''); let n = 1;
      el.textContent = base + '.';
      mp.statusTimer = setInterval(() => { n = n >= 3 ? 1 : n + 1; el.textContent = base + '.'.repeat(n); }, 450);
    } else el.textContent = text;
  }
  function muProgressBar(p) { const b = $('muDl'); if (b) { b.style.width = Math.max(0, Math.min(100, p)) + '%'; b.parentElement.classList.toggle('on', p > 0 && p < 100); } }

  /* ---------- favourites, adding, deleting (to the 7-day trash) ---------- */
  function muToggleFav(t = mp.cur) {
    if (!t) return;
    const fav = muPl('Favoris'), id = muId(t), i = fav.tracks.findIndex(x => muId(x) === id);
    if (i >= 0) { fav.tracks.splice(i, 1); muStatus('Retiré des favoris'); }
    else {
      const copy = {...t}; delete copy.last_played;
      fav.tracks.push(copy); muStatus('Ajouté aux favoris', T.HEART);
      if (!copy.file && copy.url) muQueue(() => muDownloadInto(copy).then(() => muSave()).catch(e => muWarn('favori', e)));  // Favoris is offline: the song is downloaded
      muFavAchievements();
    }
    muSave(); mp.favs = muFavIds(); muFavButton(); if (mp.pl === 'Favoris') muRefresh(); else muDraw();
  }
  function muAddTracksTo(list, name) {
    const p = muPl(name), have = new Set(p.tracks.map(muId)); let n = 0;
    for (const t of list) {
      if (have.has(muId(t))) { if (list.length === 1) muStatus(`Déjà présent dans « ${name} »`); continue; }
      const copy = {...t};
      if (p.mode === 'online') { if (!copy.url) { muNotify('error', 'Ajout', 'Cette musique n\'a pas de source en ligne disponible.'); continue; } copy.is_online = true; copy.duration = muDur(t); }
      else if (!copy.file && copy.url) muQueue(() => muDownloadInto(copy, name).then(() => muSave()).catch(e => muWarn('ajout', e)));
      p.tracks.push(copy); have.add(muId(t)); n++; muReact(muRecoGiven(t.url), true);
    }
    if (!n) return;
    if (name === 'Favoris') muFavAchievements();
    muSizeAchievement(p);
    muSave(); mp.favs = muFavIds(); if (mp.pl === name) muRefresh(); else muDraw();
    muStatus(n > 1 ? `${n} musiques ajoutées à « ${name} »` : `Ajouté à « ${name} »`);
  }
  function muDeleteSelection() { muDeleteTracks([...mp.sel].sort((a, b) => a - b).map(i => mp.view[i])); }
  function muDeleteTracks(list) {
    const p = muPl(mp.pl), pass = !!(p.mix || p.queue);
    for (const t of list) {
      const i = p.tracks.indexOf(t); if (i < 0) continue;
      p.tracks.splice(i, 1); if (pass) { if (p.queue) mp.queue = mp.queue.filter(x => x !== t); continue; }  // retiré du mix ou de la file, pas de tes playlists
      mu.trash.push({item: t, playlist: p.name, title: t.display_title || t.file, deleted_at: Date.now() / 1000});
    }
    mp.sel.clear(); muSave(); mp.favs = muFavIds(); muRefresh();
    muStatus(pass ? 'Retiré de la liste' : list.length > 1 ? list.length + ' musiques à la corbeille' : 'Musique à la corbeille');
  }
  function muUsedElsewhere(file) { return !!file && (mu.playlists.some(p => p.tracks.some(t => t.file === file)) || mu.trash.some(e => e.item?.file === file)); }
  function muCleanupTrash() {  // 7 days later the entry goes, and its file too if nothing else uses it
    const now = Date.now() / 1000, keep = [], drop = [];
    for (const e of mu.trash) (now - (+e.deleted_at || now) >= 7 * 86400 ? drop : keep).push(e);
    if (!drop.length) return;
    mu.trash = keep;
    for (const e of drop) if (e.item?.file && !muUsedElsewhere(e.item.file)) neo.musicDeleteFile(e.item.file);
    muSave();
  }

  /* ---------- background jobs one after the other (downloads), with the progress line in the title bar ---------- */
  function muQueue(job) { const p = mp.busyQueue.then(job, job); mp.busyQueue = p.catch(() => {}); return p; }
  let muDlId = 0;
  neo.onMusicProgress?.(d => { if (d.id === mp.dlId) { muProgressBar(d.p); $('muStatus').textContent = 'Téléchargement ' + Math.round(d.p) + '%'; $('muStatus').style.color = T.ACCENT_2; } });
  async function muDownload(url) {
    mp.dlId = ++muDlId; 
    const r = await neo.musicDownload(url, mp.dlId);
    
    mp.exists[r.file] = true;
    return r;
  }
  async function muDownloadInto(t) {  // gives an online entry its own file on this PC
    const r = await muDownload(t.url);
    t.file = r.file; t.is_online = false; if (!t.cover && r.cover) t.cover = r.cover; if (!t.duration) t.duration = r.duration;
    muStatus('Musique téléchargée'); muDraw();
    return t;
  }
  // The library comes through the sync, the mp3 do not: every offline song this PC does not have yet is downloaded in the background,
  // one after the other, at launch and whenever another PC changes the library. Same YouTube id = same file name on every PC.
  const muSyncing = new Set();
  async function muSyncFiles() { return 0; }

  /* ---------- NeoDex glue: global shortcuts, the tab ---------- */
  function muHotkeys() {}
  const MU_ACTIONS = {toggle: () => muToggle(), prev: () => muPrev(), next: () => muNext(), volUp: () => muSetVolume(mu.settings.volume + .05), volDown: () => muSetVolume(mu.settings.volume - .05),
    mute: () => { if (mu.settings.volume > 0) { mp.beforeMute = mu.settings.volume; muSetVolume(0); muStatus('Son coupé'); } else { muSetVolume(mp.beforeMute || .5); muStatus('Son rétabli'); } },
    fwd: () => muSeek((muAudio?.currentTime || 0) + 10), back: () => muSeek((muAudio?.currentTime || 0) - 10), shuffle: () => muShuffle(), fav: () => muToggleFav(),
    fullscreen: () => neo.win('fs'), mini: () => muMini()};
  neo.onMusicHotkey?.(async action => { await muLoad(); muBuild(); muShortcutAchievement(); MU_ACTIONS[action]?.(); });
  function muMini() {
    mu.settings.mini = !mu.settings.mini; muSave();
    $('mu').classList.toggle('mini', mu.settings.mini);
    muStatus(mu.settings.mini ? 'Mode petit lecteur activé' : 'Mode normal restauré');
    muDraw();
  }
  neo.onDataChanged?.(name => {  // another PC changed the library: take it, keep playing what plays
    if (name !== 'music' || !mu) return;
    neo.musicLoad().then(d => { const id = muId(mp.cur); mu = muRepair(d); if (mp.built) { muApplyTheme(); muApplySettingsUi(); muLoadPlaylist(muPl(mp.pl) ? mp.pl : 'Favoris'); } muHotkeys(); for (const p of mu.playlists) { const t = p.tracks.find(x => muId(x) === id); if (t) { mp.cur = t; break; } } muSyncFiles(); });
  });
  addEventListener('beforeunload', () => { if (mu) { if (mp.cur) muSaveSession(false); clearTimeout(muSaveTimer); neo.musicSave(mu); } });
  async function muOpen() {
    await muLoad();
    muBuild();
    muDraw(); muDrawProgress(true); muFavButton();
  }
  muLoad().catch(e => muWarn('chargement', e));
  /* NeoMusic, part 2: MuPlayer's windows and dialogs (Options, Statistiques, Succès, Corbeille, Artistes à découvrir, imports...),
     recommendations and weekly playlists, sleep mode and alarm, levels and achievements. */

  /* ---------- dialogs: secondary windows (title bar with accent strip), ModernDialog prompts, NotifyDialog, playlist mode ---------- */
  let muWinZ = 0;
  function muWindow(title, width) {
    const layer = $('muLayer'), mu0 = $('mu');
    const w = Math.min(width || 620, mu0.clientWidth - 24), side = $('muSide').offsetWidth, win = mh('div.muWin', {role: 'dialog', style: {width: w + 'px', left: Math.max(12, side + (mu0.clientWidth - side - w) / 2) + 'px', top: '66px', maxHeight: 'calc(100% - 87px)'}});  // au milieu de la page, le menu reste visible
    const bar = mh('div.muWinBar', {}, mh('b', {text: title}), mh('button', {html: muIcon('left', 21), 'aria-label': 'Retour', onclick: () => close()}));
    const body = mh('div.muWinBody');
    win.append(bar, body); layer.append(win); win.style.zIndex = ++muWinZ;
    const close = () => { win.remove(); removeEventListener('keydown', esc, true); };
    const esc = e => { if (e.key === 'Escape' && +win.style.zIndex === Math.max(...[...layer.children].map(w => +w.style.zIndex))) { e.stopPropagation(); close(); } };
    addEventListener('keydown', esc, true);
    bar.onpointerdown = e => {  // drag by the title bar, like the Tk windows
      if (e.target.closest('button')) return;
      const x0 = e.clientX - win.offsetLeft, y0 = e.clientY - win.offsetTop; bar.setPointerCapture(e.pointerId);
      bar.onpointermove = ev => { win.style.left = Math.max(0, Math.min(mu0.clientWidth - 80, ev.clientX - x0)) + 'px'; win.style.top = Math.max(0, Math.min(mu0.clientHeight - 40, ev.clientY - y0)) + 'px'; };
      bar.onpointerup = () => { bar.onpointermove = null; };
    };
    win.onpointerdown = () => { if (+win.style.zIndex !== muWinZ) win.style.zIndex = ++muWinZ; };  // a click brings it to the front (moving the node instead would swallow the click)
    return {win, body, close};
  }
  const muH = (text, cls = '') => text.includes('·') ? mh('div.muWH' + cls, {text}) : mh('span.muWHx');  // only the headings that say more than the window title
  const muSec = text => mh('div.muWSec', {text});
  const muNote = text => mh('p.muWNote', {text});
  const muButton = (text, fn, kind = '') => mh('button.muBtn' + (kind ? '.' + kind : ''), {text, onclick: fn});
  function muModal(title, build, titleColor) {  // ModernDialog / NotifyDialog / PlaylistModeDialog: small, centred, modal
    return new Promise(resolve => {
      const shade = mh('div.muShade'), box = mh('div.muDlg');
      const done = v => { shade.remove(); removeEventListener('keydown', key, true); resolve(v); };
      const key = e => { if (e.key === 'Escape') { e.stopPropagation(); done(null); } };
      box.append(mh('div.muDlgBar', {}, mh('b', {text: title, style: titleColor ? {color: titleColor} : null}), mh('button', {html: muIcon('close', 15), title: 'Fermer', onclick: () => done(null)})), mh('div.muDlgCard', {}, ...build(done)));
      shade.append(box); $('mu').append(shade);
      addEventListener('keydown', key, true);
      setTimeout(() => box.querySelector('input,button.first')?.focus(), 30);
    });
  }
  function muPrompt(title, prompt, value = '') {
    return muModal(title, done => {
      const input = mh('input.muDlgIn', {value, spellcheck: 'false', onkeydown: e => { if (e.key === 'Enter') done(input.value.trim()); }});
      return [mh('b.muDlgTitle', {text: title}), mh('p', {text: prompt}), input, mh('div.muDlgBtns', {}, muButton('OK', () => done(input.value.trim()), 'accent'), muButton('Annuler', () => done(null)))];
    });
  }
  function muConfirm(title, message) {
    return muModal(title, done => [mh('b.muDlgTitle', {text: title}), mh('p', {text: message}), mh('div.muDlgBtns', {}, muButton('Oui', () => done(true), 'accent first'), muButton('Non', () => done(false)))]).then(v => v === true);
  }
  function muNotify(kind, title, message) {
    const color = {error: T.DANGER, warning: T.WARN, success: T.ACCENT_2}[kind] || T.ACCENT;
    return muModal(title, done => [mh('pre.muDlgMsg', {text: message}), mh('div.muDlgBtns', {}, mh('button.muBtn.accent.first', {text: 'OK', onclick: () => done(true)}))], color);
  }
  function muModeDialog() {
    return muModal('Mode de la playlist', done => [mh('b.muDlgTitle.small', {text: 'Comment cette playlist doit-elle gérer la musique ?'}),
      mh('button.muMode', {onclick: () => done('offline')}, mh('b', {text: 'Hors ligne'}), mh('span', {text: 'Ton PC télécharge les musiques ajoutées. Sur le téléphone, elles se lisent en ligne.'})),
      mh('button.muMode.alt', {onclick: () => done('online')}, mh('b', {text: 'En ligne'}), mh('span', {text: 'Rien n\'est téléchargé, ni ici ni sur ton PC.'}))]);
  }
  const muDefaultCaps = {ytdlp: '', ffmpeg: false};
  let muCaps = null;
  async function muNeedYtdlp() { return true; }

  /* ---------- playlists ---------- */
  async function muNewPlaylist(quiet) {
    let name = await muPrompt('Nouvelle playlist', 'Nom de la nouvelle playlist :');
    if (!name) return;
    if (muPl(name)) return muNotify('warning', 'NeoMusic', 'Cette playlist existe déjà.');
    if (MU_SYSTEM.includes(name)) return muNotify('warning', 'NeoMusic', 'Cette playlist est gérée automatiquement par NeoMusic.');
    name = muCleanName(name); if (!name) return;
    const mode = await muModeDialog(); if (!mode) return;
    mu.playlists.push({name, mode, tracks: []}); muSave();
    if (quiet) muSidebar(); else muLoadPlaylist(name);
    muPlaylistCreated();
    muStatus(mode === 'online' ? 'Playlist créée (en ligne)' : 'Playlist créée (hors ligne)');
    return name;
  }
  async function muDeletePlaylist(name = mp.pl) {
    if (MU_SYSTEM.includes(name)) return muNotify('warning', 'NeoMusic', 'Cette playlist système ne peut pas être supprimée.');
    if (!await muConfirm('Supprimer', `Supprimer définitivement la playlist « ${name} » ?`)) return;
    const p = muPl(name); mu.playlists = mu.playlists.filter(x => x !== p); if (mu.order) delete mu.order[name];
    for (const t of p.tracks) if (t.file && !muUsedElsewhere(t.file)) neo.musicDeleteFile(t.file);  // its files, unless another playlist or the trash still uses them
    muSave(); muLoadPlaylist('Favoris'); muStatus('Playlist supprimée');
  }
  const muTrack = (m, online) => ({display_title: m.author ? `${m.title} - ${m.author}` : m.title, author: m.author || '', publish_date: m.publish_date || '', date_added: Date.now() / 1000,
    song_length: muTime(m.duration), duration: +m.duration || 0, url: m.url || '', thumbnail_url: m.thumbnail_url || m.thumbnail || '', cover: m.cover || '', file: online ? '' : m.file || '', is_online: !!online});
  // une entrée trouvée → un morceau : le vrai titre et le vrai artiste quand on les connaît, plutôt que le titre de la vidéo
  const muFrom = (e, dl) => muTrack({...e, ...dl, title: e.song?.title || dl?.title || e.title, author: e.song?.artist || e.artist || dl?.author || e.author}, !dl);
  const muReal = () => mu.playlists.filter(p => !MU_SYSTEM.includes(p.name));
  const muLinky = s => /^\s*(https?:\/\/|www\.|spotify:)/i.test(s);

  /* ---------- Chercher : ta bibliothèque, puis YouTube ; écouter tout de suite ou ajouter où on veut ---------- */
  function muThumb(url, size) {  // la vignette d'un titre trouvé en ligne : une note en attendant l'image
    const box = mh('div.muArt', {style: {width: size + 'px', height: size + 'px'}, html: muIco('note', 24, 'var(--macc)')});
    if (url && !mu.settings.noImages) (url.startsWith('data:') ? Promise.resolve(url) : neo.musicThumb(url)).then(src => { if (src) box.replaceChildren(mh('img', {src, alt: ''})); }).catch(() => {});
    return box;
  }
  // une chanson trouvée : image, titre, artiste, puis écouter, lire ensuite, ajouter ; own : elle vient de ta bibliothèque
  const muSongRow = (r, own, why) => { const t = own ? r : muFrom(r); return mh('div.muWRow', {onclick: e => { if (e.target.closest('button')) return; mp.skipAt = 0; muPlay([t], 0); }}, own ? muArt(r, 45) : muThumb(r.thumbnail, 45), mh('div', {}, mh('b', {text: own ? muName(r) : r.title}), mh('span', {text: [r.author, muDur(r) ? muTime(muDur(r)) : '', own ? muPlaylistOf(r)?.name || '' : ''].filter(Boolean).join(' · ')}), ...(why ? [mh('small.muWhy', {}, ...why)] : [])),
    mh('button.muBtn.accent', {title: 'Ajouter à une playlist', html: muIcon('plus', 15), onclick: ev => muAddMenu(ev, [t])})); };
  const muHay = muMemo(t => muNorm(t.display_title + ' ' + t.author)), muFound = new Map();
  async function muSearchDialog(start = '') {
    const w = muWindow('Chercher une musique', 720), input = mh('input.muArtFilter', {placeholder: 'Titre, artiste, ou un lien', spellcheck: 'false', value: start}), status = mh('p.muWNote', {text: 'Un lien YouTube, Spotify, Deezer ou Apple Music ouvre l\'import.'}), rows = mh('div.muRows');
    let turn = 0, live = 0;
    const row = muSongRow;
    const mine = q => { const words = muNorm(q).split(' ').filter(Boolean), seen = new Set(), own = []; if (words.length) for (const t of muAllTracks()) { const h = muHay(t); if (!words.every(x => h.includes(x))) continue; const k = muSongKey(t); if (!seen.has(k)) { seen.add(k); own.push(t); if (own.length > 4) break; } } rows.replaceChildren(...(own.length ? [muSec('Dans ta bibliothèque'), ...own.map(t => row(t, true))] : [])); };
    const go = async () => {
      const q = input.value.trim(), me = ++turn; if (!q) return;
      if (muLinky(q)) { w.close(); return muImportDialog({text: q}); }
      clearTimeout(live);
      mine(q); const known = muFound.get(q.toLowerCase()); status.textContent = known ? '' : 'Recherche sur YouTube…';
      if (!known && !await muNeedYtdlp()) return;
      try { const res = known || await neo.musicSearch(q, 10); if (res.length) muFound.set(q.toLowerCase(), res); if (me !== turn) return; status.textContent = res.length ? '' : 'Rien trouvé sur YouTube.'; rows.append(...(res.length ? [muSec('Sur YouTube'), ...res.map(r => row(r))] : [])); } catch (e) { if (me === turn) status.textContent = 'Recherche impossible : ' + e.message; }
    };
    input.type = 'search'; input.enterKeyHint = 'search'; input.onkeydown = e => { if (e.key === 'Enter') { input.blur(); go(); } }; input.oninput = () => { turn++; clearTimeout(live); live = setTimeout(() => { if (muLinky(input.value)) return; mine(input.value); status.textContent = input.value.trim() ? 'Touche Chercher pour voir aussi sur YouTube.' : ''; }, 80); };
    w.body.append(mh('div.muArtTools', {}, input, muButton('Chercher', go, 'accent')), status, rows);
    input.focus(); if (start) go();
  }
  function muAddMenu(e, tracks) {  // « ajouter à… » : toutes les playlists, ou une nouvelle
    const list = mu.playlists.filter(p => !MU_WEEKLY.includes(p.name)), put = async n => { const l = typeof tracks === 'function' ? await tracks() : tracks; if (l.length) muAddTracksTo(l, n); };  // tracks : les morceaux, ou de quoi les trouver
    muFeuille('Ajouter à', [['Lire ensuite', async () => muPlayNext(typeof tracks === 'function' ? await tracks() : tracks), 'queue'], null, ...list.map(p => [p.name, () => put(p.name), p.name === 'Favoris' ? 'heart' : p.mode === 'online' ? 'globe' : 'note']), null, ['Nouvelle playlist…', async () => { const n = await muNewPlaylist(true); if (n) put(n); }, 'plus']]);
  }

  /* ---------- Artiste : ses titres (Deezer), on coche ceux à garder ---------- */
  async function muArtistDialog(start) {
    const w = muWindow('Artiste', 720), body = mh('div'); w.body.append(body); const note = muNote('Recherche de ' + start + '…'); body.append(note);
    try {
      const r = await neo.musicArtist(start); if (!r) { note.textContent = 'Aucun artiste trouvé.'; return; }
      const ic = mh('div.ic', {html: muIcon('mic', 39)}), head = mh('div.muArtHead', {}, ic, mh('div', {}, mh('b', {text: r.artist}), muNote(muCountText(r.tracks.length) + (r.fans ? ' · ' + r.fans.toLocaleString('fr-FR') + ' fans' : ''))));
      if (/^https:\/\//.test(r.picture || '')) { neo.musicThumb(r.picture).then(src => { if (src) { const ph = mh('img.ph', {alt: '', src}); ph.onload = () => ic.replaceWith(ph); } }).catch(() => {}); }
      body.replaceChildren(head, mh('div.muWBtns', {}, muButton('Écouter autour de cet artiste', () => { w.close(); muArtistRadio(r.artist); })));
      muPickList(body, r.tracks.map(t => ({...t, author: t.author || r.artist})), {title: r.artist, w, sub: t => t.album || ''});
    } catch (e) { note.textContent = 'Recherche impossible : ' + e.message; }
  }

  /* ---------- les pages d'un artiste et d'un album : elles prennent la place de la liste, le lecteur et les playlists restent là ---------- */
  const muJobs = new Map(), muGot = new Map(), muPg = new Map(), muKeyFor = s => muSongKey({display_title: s.title, author: s.author});
  async function muResolve(songs, on, me = {}) {  // des chansons connues par leur nom : ta bibliothèque d'abord, puis YouTube ; on(i, morceau ou null) dès que chacune est trouvée
    const lib = new Map(muAllTracks().map(t => [muSongKey(t), t])), ask = [];
    songs.forEach((s, i) => { const k = muKeyFor(s), t = lib.get(k) || muGot.get(k); t ? on(i, t) : ask.push(i); }); if (!ask.length) return;
    const left = new Set(ask), job = me.job = 'p' + Date.now() + Math.random();
    muJobs.set(job, d => { const i = ask[d.i]; if (!left.delete(i)) return; const t = d.e && muFrom(d.e); if (t) muGot.set(muKeyFor(songs[i]), t); on(i, t); });
    try { if (await muNeedYtdlp()) await neo.musicMatch(job, ask.map(i => { const {title, author, duration, thumbnail} = songs[i]; return {title, author, duration, thumbnail}; })); } catch (e) { muWarn('page', e); }
    muJobs.delete(job); left.forEach(i => on(i, null));
  }
  async function muPlaySongs(songs, from = 0) {  // la première trouvée démarre tout de suite, les autres prennent leur place dans la file au fur et à mesure
    mp.pageStop?.(); const list = songs.slice(from), got = Array(list.length), me = {}; let q = null, sure = false, off = false; const stop = mp.pageStop = () => { if (off) return; off = true; if (me.job) neo.musicMatchStop(me.job); };
    muStatus('Recherche des morceaux…', T.ACCENT_2);
    await muResolve(list, (i, t) => {
      if (off) return; if (sure && mp.queue !== q) return stop();  // une autre lecture a été lancée entre-temps
      got[i] = t; if (q) { q.splice(0, q.length, ...got.filter(Boolean)); if (sure) { mp.qi = q.indexOf(mp.cur); muTitleUi(mp.cur); } return; }
      const first = got.findIndex(x => x !== null); if (first < 0 || !got[first]) return;
      q = got.filter(Boolean); mp.plain = null; clearTimeout(mp.debounce); muPlay(q, 0).then(() => { sure = true; });
    }, me);
    if (off) return; if (!q) muStatus('Introuvable sur YouTube', T.WARN); else { muPreload(); if (mp.mix?.queue) muShowMix({...mp.mix, tracks: muUpcoming()}, true); }
  }
  const muGetSongs = songs => async () => { muStatus('Recherche des morceaux…', T.ACCENT_2); const got = []; await muResolve(songs, (i, t) => { got[i] = t; }); const l = got.filter(Boolean); if (!l.length) muStatus('Introuvable sur YouTube', T.WARN); return l; };
  const muPgBtn = (icon, title, fn, cls = '') => mh('button.muBtn' + cls, {title, html: muIcon(icon, 15), onclick: fn});
  function muPgRow(songs, i, {album, own} = {}) {
    const s = songs[i], row = mh('div.muWRow.muPgRow', {onclick: e => { if (!e.target.closest('button')) muPlaySongs(songs, i); }}, mh('span.no', {text: String(i + 1)}), album ? '' : s.own ? muArt(s.own, 39) : muThumb(s.thumbnail, 39), mh('div', {}, mh('b', {text: s.title}), mh('span', {text: [s.duration ? muTime(s.duration) : '', album ? (s.author !== album ? s.author : '') : s.album !== s.title ? s.album : ''].filter(Boolean).join(' · ')})),
      own?.has(muKeyFor(s)) ? mh('span.muTag.ok', {text: 'déjà chez toi'}) : '', muPgBtn('play', 'Lire à partir d\'ici', () => muPlaySongs(songs, i)), muPgBtn('plus', 'Ajouter à une playlist', ev => muAddMenu(ev, muGetSongs([s]))));
    row._k = muKeyFor(s); return row;
  }
  const muPageMark = () => { if (!mp.pages?.length) return; const k = mp.cur && muSongKey(mp.cur); for (const r of $('muPage').querySelectorAll('.muPgRow')) r.classList.toggle('on', r._k === k); };
  function muPageClose() { if (!mp.pages?.length) return; mp.pages = []; $('mu').classList.remove('page'); $('muPage').replaceChildren(); muDraw(); }
  function muPageGo(open) { (mp.pages ||= []).push(open); const m = $('mu'); if (mp.pages.length === 1) mp.avant = m.dataset.pg; m.classList.add('page'); for (const w of [...$('muLayer').children]) w.querySelector('.muWinBar button').click(); muLecteur(false); muTelPage('liste'); return muPageShow(); }
  async function muPageShow() {
    const open = mp.pages.at(-1), box = $('muPage'), back = () => mh('button.muBtn.muPgBack', {title: 'Retour', html: muIcon('left', 15), onclick: () => { mp.pages.pop(); mp.pages.length ? muPageShow() : (mp.pages = [0], muPageClose(), muTelPage(mp.avant || 'accueil')); }}), say = (...x) => box.replaceChildren(mh('div.muPgHead', {}, back(), ...x));
    say(muNote('Recherche…'));
    try { const r = await open(); if (mp.pages.at(-1) !== open) return; if (typeof r === 'string') return say(muNote(r)); box.replaceChildren(mh('div.muPgHead', {}, back(), ...r.head), mh('div.muPgBody', {tabindex: 0}, ...r.body)); muPageMark(); }
    catch (e) { muWarn('page', e); if (mp.pages.at(-1) === open) say(muNote('Impossible de charger cette page : vérifie ta connexion.'), muButton('Réessayer', () => muPageShow())); }
  }
  const muPgGet = async (k, f) => { if (!muPg.has(k)) { const r = await f(); if (!r) return null; muPg.set(k, r); } return muPg.get(k); };  // déjà lue : elle revient tout de suite
  const muPgMore = (list, n, node, box) => { box.append(...list.slice(0, n).map(node)); if (list.length <= n) return [box]; const b = muButton('Tout voir (' + list.length + ')', () => { b.remove(); box.append(...list.slice(n).map((x, i) => node(x, i + n))); muPageMark(); }); return [box, b]; };
  const muPgKind = {album: 'Album', single: 'Single', ep: 'EP', compile: 'Compilation'};
  const muArtistPage = name => muPageGo(async () => {
    const r = await muPgGet('a:' + muNorm(name), () => neo.musicArtistPage(name)); if (!r) return 'Aucun artiste trouvé.';
    const me = muNorm(r.artist), seen = new Set(), plays = mu.stats.songs, mine = muAllTracks().filter(t => muArtists(t.author).some(a => muNorm(a) === me) && !seen.has(muSongKey(t)) && seen.add(muSongKey(t))).sort((a, b) => (plays[b.display_title] || 0) - (plays[a.display_title] || 0)).map(t => ({title: muName(t), author: t.author, duration: muDur(t), own: t}));
    const alb = kinds => r.albums.filter(a => kinds === (a.kind !== 'single' && a.kind !== 'ep')), tile = a => mh('button.muAlb', {title: a.title, onclick: () => muAlbumPage({id: a.id})}, muThumb(a.cover, 111), mh('b', {text: a.title}), mh('span', {text: [a.date.slice(0, 4), muPgKind[a.kind]].filter(Boolean).join(' · ')}));
    const part = (title, list, n, node, cls) => list.length ? [muSec(title), ...muPgMore(list, n, node, mh('div.' + cls))] : [];
    return {head: [muThumb(r.picture, 84), mh('div.t', {}, mh('span.muKick', {text: 'ARTISTE'}), mh('b', {text: r.artist}), mh('span', {text: [r.fans ? r.fans.toLocaleString('fr-FR') + ' fans' : '', mine.length ? muCountText(mine.length) + ' chez toi' : ''].filter(Boolean).join(' · ')})),
      mh('div.muWBtns', {}, r.top.length ? muButton('Lire', () => muPlaySongs(r.top), 'accent') : '', muButton('Autour de cet artiste', () => muArtistRadio(r.artist)), muButton('Choisir des titres', () => muArtistDialog(r.artist)))],
    body: [...part('LES PLUS ÉCOUTÉS', r.top, 6, (_, i) => muPgRow(r.top, i, {own: seen}), 'muPgRows'), ...part('DANS TA BIBLIOTHÈQUE', mine, 6, (_, i) => muPgRow(mine, i), 'muPgRows'), ...part('ALBUMS', alb(true), 14, tile, 'muAlbs'), ...part('SINGLES ET EP', alb(false), 14, tile, 'muAlbs'),
      ...part('ARTISTES PROCHES', r.near, 14, a => mh('button.muAlb', {title: a.name, onclick: () => muArtistPage(a.name)}, muThumb(a.picture, 111), mh('b', {text: a.name})), 'muAlbs')]};
  });
  const muAlbumPage = q => muPageGo(async () => {
    const r = await muPgGet('d:' + (q.id || muKeyFor({title: q.title, author: q.artist})), () => neo.musicAlbumPage(q)); if (!r) return 'Album introuvable.';
    const own = new Set(muAllTracks().map(muSongKey)), secs = r.tracks.reduce((a, t) => a + t.duration, 0);
    return {head: [muThumb(r.cover, 84), mh('div.t', {}, mh('span.muKick', {text: (muPgKind[r.kind] || 'Album').toUpperCase()}), mh('b', {text: r.title}), mh('span', {}, mh('button.muLink', {text: r.artist, title: 'Page de l\'artiste', onclick: () => muArtistPage(r.artist)}), mh('span', {text: ' · ' + [r.date.slice(0, 4), muCountText(r.tracks.length), muLong(secs)].filter(Boolean).join(' · ')}))),
      mh('div.muWBtns', {}, muButton('Lire', () => muPlaySongs(r.tracks), 'accent'), muButton('Ajouter à une playlist', () => { const w = muWindow('Album', 720); muPickList(w.body, r.tracks, {title: r.artist + ' - ' + r.title, w}); }))],
    body: [mh('div.muPgRows', {}, ...r.tracks.map((_, i) => muPgRow(r.tracks, i, {album: r.artist, own})))]};
  });

  /* ---------- Importer : un lien, plusieurs, une liste collée, des fichiers, un dossier. On voit d'abord ce qui a été lu, puis on choisit ---------- */
  const MU_FILE_AUDIO = /\.(mp3|m4a|aac|ogg|oga|opus|wav|flac|webm|wma|aiff?)$/i;
  async function muImportDialog({text = '', files = null, to = ''} = {}) {
    const w = muWindow('Importer', 780), out = mh('div'), note = muNote('');
    const box = mh('textarea', {placeholder: 'Colle un lien, plusieurs liens, ou une liste :\nKavinsky - Nightcall\nM83 - Midnight City', spellcheck: 'false'}), drop = mh('div.muDrop', {}, box, mh('div.muSrcs', {}, ...['YouTube', 'Spotify', 'Deezer', 'Apple Music', 'CSV, M3U, PLS, JSON'].map(t => mh('span', {text: t}))));
    let turn = 0;
    const show = async job => {  // job() rend { title, tracks, files, errors }
      const me = ++turn; out.replaceChildren(); note.textContent = 'Lecture…';
      try {
        const r = await job(); if (me !== turn) return; if (!r) { note.textContent = ''; return; }
        const list = [...(r.files || []).map(f => ({...f, title: f.name.replace(/\.\w+$/, ''), author: '', local: true})), ...(r.tracks || [])];
        note.textContent = (r.errors || []).join(' '); if (!list.length) { note.textContent = note.textContent || 'Aucune musique trouvée là-dedans.'; return; }
        drop.classList.add('lu'); muPickList(out, list, {title: r.title, w, to});
      } catch (e) { if (me === turn) note.textContent = 'Lecture impossible : ' + e.message.replace(/^Error invoking.*?Error: /, ''); }
    };
    const readText = async () => { const t = box.value.trim(); if (!t) return note.textContent = 'Colle d\'abord un lien ou une liste.'; if (/youtu|soundcloud/i.test(t) && !await muNeedYtdlp()) return; show(() => neo.musicRead(t)); };
    const readFiles = list => show(async () => {
      const r = {title: list.length === 1 ? list[0].name.replace(/\.\w+$/, '') : '', files: [], tracks: [], errors: []};
      for (const f of list) { if (MU_FILE_AUDIO.test(f.name)) r.files.push({name: f.name, blob: f}); else if (/\.(csv|tsv|json|m3u8?|pls|xml|txt)$/i.test(f.name)) r.tracks.push(...(await neo.musicParse(f.name, await f.text())).tracks); else r.errors.push('« ' + f.name + ' » n\'est ni une musique ni une playlist.'); }
      return r;
    });
    drop.ondragover = e => { e.preventDefault(); drop.classList.add('over'); }; drop.ondragleave = () => drop.classList.remove('over');
    drop.ondrop = e => { if (!e.dataTransfer.files.length) return; e.preventDefault(); e.stopPropagation(); drop.classList.remove('over'); readFiles([...e.dataTransfer.files]); };
    box.onkeydown = e => { if (e.key === 'Enter' && e.ctrlKey) readText(); }; box.onpaste = () => setTimeout(() => { if (muLinky(box.value) && !box.value.trim().includes('\n')) readText(); }, 0);  // un lien collé se lit tout seul
    const pick = (what, icon, label) => mh('button.muBtn', {html: muIco(icon, 18, 'var(--mwarn)') + '<span>' + label + '</span>', onclick: () => show(() => neo.musicPick(what))});
    w.body.append(drop, mh('div.muWBtns', {}, muButton('Continuer', readText, 'accent'), pick('files', 'file', 'Choisir un fichier'), mh('button.muBtn', {html: muIco('grid', 18, 'var(--mwarn)') + '<span>Scanner un QR code</span>', onclick: () => { w.close(); muQrImport(); }})), note, out);
    box.focus(); if (text) { box.value = text; readText(); } else if (files) readFiles(files);
  }
  const muCleanName = n => n.replace(/[\\/:*?"<>|]/g, '_').trim();
  // la liste à cocher, la playlist d'arrivée, puis l'avancée chanson par chanson
  function muPickList(host0, list, {title = '', w, sub, to = ''} = {}) {
    const st = list.map(() => ({on: true})), q = mh('input.muArtFilter', {placeholder: 'Filtrer', spellcheck: 'false'}), all = muButton('Tout décocher', () => { const v = !st.some((s, i) => s.on && vis(i)); st.forEach((s, i) => { if (vis(i)) { s.on = v; s.c.checked = v; s.row.classList.toggle('on', v); } }); count(); });
    const vis = i => st[i].row.style.display !== 'none', real = muReal(), names = to ? [to] : [], dest = mh('select.muSelect'), mode = mh('select.muSelect', {}, mh('option', {value: 'offline', text: 'téléchargée sur le PC'}), mh('option', {value: 'online', text: 'en ligne'}));
    let fresh = muCleanName(title || 'Import du ' + new Date().toLocaleDateString('fr-FR').replaceAll('/', '-')); for (let n = 2, b = fresh; muPl(fresh); n++) fresh = b + ' ' + n;
    dest.append(mh('option', {value: '', text: '+ ' + fresh}), ...real.map(p => mh('option', {value: p.name, text: p.name}))); dest.value = names[0] || (!title && real.some(p => p.name === mp.pl) ? mp.pl : '');
    const go = muButton('Importer', () => run(st.map((s, i) => s.on ? i : -1).filter(i => i >= 0)), 'accent'), bar = mh('i'), prog = mh('div.muImpBar', {hidden: true}, bar), info = muNote(''), rows = mh('div.muArtList');
    prog.style.display = 'none'; const count = () => { const n = st.filter(s => s.on).length; go.disabled = !n; go.textContent = 'Importer (' + n + ')'; all.textContent = st.some((s, i) => s.on && vis(i)) ? 'Tout décocher' : 'Tout cocher'; };
    const own = new Set(muAllTracks().map(muSongKey));
    list.forEach((t, i) => {
      const s = st[i]; s.c = mh('input', {type: 'checkbox', checked: true, onchange: () => { s.on = s.c.checked; s.row.classList.toggle('on', s.on); count(); }}); s.tag = mh('span.muTag', {text: t.local ? 'fichier' : own.has(muSongKey({display_title: t.title, author: t.author})) ? 'déjà chez toi' : ''});
      s.row = mh('label.muArtRow.on', {}, s.c, mh('div', {}, mh('b', {text: t.title || t.url}), mh('small', {text: [t.author, sub?.(t)].filter(Boolean).join(' · ')})), s.tag, mh('span.d', {text: t.duration ? muTime(t.duration) : ''})); rows.append(s.row);
    });
    q.oninput = () => { const f = muNorm(q.value); list.forEach((t, i) => st[i].row.style.display = !f || muNorm(t.title + ' ' + t.author + ' ' + (t.album || '')).includes(f) ? '' : 'none'); count(); };
    dest.onchange = () => mode.style.display = dest.value ? 'none' : ''; dest.onchange();
    host0.append(mh('div.muArtTools', {}, q, all), rows, mh('div.muFoot', {}, mh('div.muTo', {}, mh('span', {text: 'Dans la playlist'}), dest, mode, go), prog, info)); count();
    if (list.some(t => t.local)) info.textContent = 'Les fichiers de ce PC restent sur ce PC : la synchro ne les envoie pas sur tes autres appareils.';

    async function run(ids) {
      if (muImporting) return muNotify('warning', 'NeoMusic', 'Un import est déjà en cours.');
      if (ids.some(i => !list[i].local) && !await muNeedYtdlp()) return;
      let name = dest.value; if (!name) { name = fresh; if (!muPl(name)) { mu.playlists.push({name, mode: mode.value, tracks: []}); muPlaylistCreated(); } dest.value = ''; dest.disabled = mode.disabled = true; }
      const p = muPl(name), online = p.mode === 'online', job = 'i' + Date.now(), me = muImporting = {stop: false}, seen = new Set(p.tracks.map(t => t.url || t.file)); let added = 0, dup = 0, bad = [], doubt = 0, k = 0;
      muLoadPlaylist(name); prog.style.display = ''; go.textContent = 'Arrêter'; go.classList.remove('accent'); go.onclick = () => { me.stop = true; neo.musicMatchStop(job); go.disabled = true; };
      const tag = (i, t, c = '') => { st[i].tag.textContent = t; st[i].tag.className = 'muTag ' + c; }, want = ids.filter(i => !list[i].local && !list[i].url), wait = new Map(want.map(i => { let ok; const pr = new Promise(r => ok = r); return [i, {pr, ok}]; }));
      const libBy = new Map(muAllTracks().filter(t => t.url).map(t => [muSongKey(t), t])), ask = want.filter(i => { const o = libBy.get(muSongKey({display_title: list[i].title, author: list[i].author})); if (o) wait.get(i).ok({own: o}); return !o; });  // déjà chez toi : on reprend le même morceau, sans rien chercher
      ask.forEach(i => tag(i, 'recherche…'));
      if (ask.length) { muMatched = d => { if (d.job === job) { const i = ask[d.i]; tag(i, d.e ? 'trouvé' : 'introuvable', d.e ? 'ok' : 'non'); wait.get(i).ok(d.e); } };
        neo.musicMatch(job, ask.map(i => { const {title, author, duration, either, thumbnail} = list[i]; return {title, author, duration, either, thumbnail}; })).catch(e => muWarn('import', e)).finally(() => ask.forEach(i => wait.get(i).ok(null))); }
      for (const i of ids) {
        if (me.stop) break;
        bar.style.width = Math.round(k++ / ids.length * 100) + '%'; info.textContent = `${k} / ${ids.length} · ${list[i].title || list[i].url}`;
        try {
          const src = list[i]; let e = src.local ? null : src.url ? src : await wait.get(i).pr, t; if (me.stop) break;
          if (src.local) { tag(i, 'copie…'); const m = src.path ? await neo.musicLocal(src.path) : await neo.musicBytes(src.name, new Uint8Array(await src.blob.arrayBuffer())); if (seen.has(m.file)) { dup++; tag(i, 'déjà là'); continue; } mp.exists[m.file] = true; t = muTrack({...m, url: ''}); seen.add(m.file); }
          else {
            if (!e) { bad.push(i); tag(i, 'introuvable', 'non'); continue; }
            if (e.own) e = {...e.own, own: e.own}; if (seen.has(e.url)) { dup++; tag(i, 'déjà là'); continue; } seen.add(e.url);
            const o = e.own || muAllTracks().find(x => x.url === e.url && (online || x.file)); if (!e.title && !o) Object.assign(e = {...e}, await neo.musicInfo(e.url), {url: e.url});
            if (o && (online || o.file)) t = {...o, is_online: online, date_added: Date.now() / 1000};
            else if (online) { t = muFrom(e); t.cover = await neo.musicCover(t.thumbnail_url).catch(() => '') || ''; }
            else { tag(i, 'téléchargement…'); t = muFrom(o ? {...o, title: muName(o)} : e, await muQueue(() => muDownload(e.url))); }
            if (e.doubt) doubt++; tag(i, e.doubt ? 'à vérifier' : 'ajouté', e.doubt ? 'doute' : 'ok');
          }
          if (src.local) tag(i, 'ajouté', 'ok');
          p.tracks.push(t); added++; if (added % 5 === 0) { muSave(); if (mp.pl === name) muRefresh(); }
        } catch (err) { bad.push(i); tag(i, 'échec', 'non'); muWarn('import', err); }
      }
      muImporting = null; muMatched = null; muSave(); muSizeAchievement(p); muSidebar(); if (mp.pl === name) { muRefresh(); muHeadUi(); }
      bar.style.width = '100%'; info.textContent = [me.stop ? 'Import arrêté.' : 'Import terminé.', muCountText(added) + ' dans « ' + name + ' ».', dup ? dup + ' déjà là.' : '', doubt ? doubt + ' à vérifier : la version trouvée n\'est peut-être pas la bonne.' : '', bad.length ? bad.length + ' en échec.' : ''].filter(Boolean).join(' ');
      if (added) muUnlock('import_1'); muStatus(me.stop ? 'Import arrêté' : 'Import terminé', T.ACCENT_2); muScheduleReco();
      go.disabled = false; if (![...dest.options].some(o => o.value === name)) dest.append(mh('option', {value: name, text: name})); dest.value = name; dest.disabled = false; mode.style.display = 'none';
      if (bad.length && !me.stop) { go.textContent = 'Réessayer les échecs'; go.onclick = () => run(bad); } else { go.textContent = 'Fermer'; go.classList.add('accent'); go.onclick = () => w.close(); }
    }
  }
  let muImporting = null, muMatched = null;
  neo.onPluginMain(e => { if (e.id === MU_ID && e.name === 'music:matched') { muMatched?.(e.data); muJobs.get(e.data.job)?.(e.data); } });

  /* ---------- "Recommandé pour toi", weekly playlists: artists close to the ones you really listen to (Deezer's related artists, weighted by plays) ---------- */
  const muTaste = cur => muTasteOf({stats: mu.stats, favs: muPl('Favoris').tracks, lists: muReal().flatMap(p => p.tracks), skips: muHabits().skip, cur});
  // ce qu'il faut pour chercher des idées : les morceaux de départ, ce que tu as déjà, ce que tes réactions ont appris
  async function muAsk(max = 30, cur = null) {
    const x = muMixCtx(), yt = (mp.yt ??= await neo.musicYoutube().catch(() => null) || false).tracks || [], taste = muTaste(cur), seeds = muSeedsOf({tracks: x.tracks, taste, plays: x.plays, favs: x.favs, skips: x.skips, yt, cur, max: 12});
    if (!seeds.length) return [];
    const seen = new Set(mu.settings.recoSeen || []), list = await neo.musicReco({seeds, own: x.tracks.map(t => ({title: muName(t), artist: t.author || ''})), learn: muHabits().reco, max: Math.min(60, max + 12)});
    const fresh = list.filter(e => !seen.has(e.url)); return (fresh.length >= Math.min(6, max) ? fresh : list).slice(0, max);
  }
  // un conseil lancé, ajouté, passé ou refusé
  function muReact(x, good) { if (!x || x.told === good) return; x.told = good; muLearn(muHabits().reco ||= {}, x, good); if (good) { const p = mu.achievements.progress; p.reco_good = (+p.reco_good || 0) + 1; muPaliers(); } }
  const muRecoGiven = url => mp.given?.get(url);
  const muGive = l => { mp.given ||= new Map(); for (const e of l) mp.given.set(e.url, e); return l; };
  const muRecoOn = () => !!mp.reco && mp.cur?.url === mp.reco.url;
  function muRecoUi() { const on = muRecoOn(), r = $('muReco')?.closest('.muRec1'); if (!r) return; r.classList.toggle('ecoute', on); r.querySelector('.muKick').textContent = on ? 'TU L\'ÉCOUTES' : mp.recoHeard ? 'TU VIENS DE L\'ÉCOUTER' : 'POUR TOI'; }
  // un conseil écouté reste affiché (pour l'ajouter) jusqu'à ce qu'on en demande un autre ; un conseil ignoré change avec le morceau
  function muScheduleReco(other) {
    if (muRecoOn()) mp.recoHeard = true; else if (other && mp.reco && !mp.recoHeard) muLearn(muHabits().reco ||= {}, mp.reco, null);
    if (!other && mp.recoHeard && mp.reco) return muRecoUi();
    mp.recoHeard = false;
    clearTimeout(mp.recoTimer); const req = ++mp.recoReq;
    if ($('muReco')) $('muReco').textContent = 'Recherche…';
    mp.recoTimer = setTimeout(() => muReco(req), 700);
  }
  // le conseil : une réserve de titres proches de tes goûts, remplie en une fois ; « une autre » pioche dedans sans nouvelle recherche
  const muWhy = e => !e.from?.length ? '' : (e.from.some(a => muNorm(a) === muNorm(e.artist)) ? ['un titre de', ' ' + e.artist + ' ', 'que tu n\'as pas'] : ['parce que tu écoutes', ' ' + e.from.slice(0, 2).join(', ')]).map((t, i) => mh(i === 1 ? 'i' : 'span', {text: t}));  // le nom à part : « LE SSERAFIM » ferait échouer la traduction
  async function muPool(max = 40) {
    if (!mp.recoBusy) mp.recoBusy = muAsk(max, mp.cur && muPlaylistOf(mp.cur) ? mp.cur : null).then(l => mp.recoPool = muGive(l)).finally(() => mp.recoBusy = null);
    return mp.recoBusy;
  }
  async function muReco(req) {
    const show = (e, cover) => { if (req !== mp.recoReq) return; mp.reco = e; muRecoUi(); $('muReco').textContent = e ? e.title + ' - ' + e.artist : MU_NORECO; $('muRecoWhy').replaceChildren(...(e ? muWhy(e) || [] : [])); $('muReco').closest('.muRec1').classList.toggle('vide', !e);
      $('muRecoCover').replaceChildren(...(cover && !mu.settings.noImages ? [mh('img', {src: muCoverUrl(cover), alt: ''})] : [mh('span', {html: muIco('note', 30, 'var(--macc2)')})])); };
    muCaps ||= await neo.musicCaps().catch(() => muDefaultCaps);
    const seen = mu.settings.recoSeen ||= [], have = new Set(muAllTracks().map(muSongKey)), fresh = e => e.url && !seen.includes(e.url) && !have.has(muSongKey(muFrom(e)));
    try {
      let pool = (mp.recoPool || []).filter(fresh);
      if (pool.length < 2) { if (!muCaps.ytdlp || !muTaste().length) return show(null); pool = (await muPool()).filter(fresh); }
      if (req !== mp.recoReq) return; if (!pool.length) return show(null);
      const pick = pool[Math.floor(Math.random() ** 1.8 * Math.min(12, pool.length))];  // plutôt parmi les meilleurs
      seen.push(pick.url); if (seen.length > 300) seen.shift(); muSave();
      show(pick, await neo.musicCover(pick.thumbnail).catch(() => ''));
    } catch (e) { muWarn('recommandation', e); show(null); }
  }
  // « Voir tout » : les idées rangées par raison, avec l'image de chacune
  async function muRecoDialog() {
    const w = muWindow('Pour toi', 780), body = mh('div'), note = mh('p.muWNote', {text: 'Recherche d\'idées d\'après ce que tu écoutes…'}), again = muButton('D\'autres idées', () => { for (const e of shown) if (!e.told) (mu.settings.recoSeen ||= []).push(e.url); mu.settings.recoSeen = (mu.settings.recoSeen || []).slice(-300); mp.recoPool = null; go(); });
    let shown = [], all = [];
    const row = e => { const r = muSongRow(e, false, muWhy(e)); r.append(mh('button.muBtn', {title: 'Ne plus me proposer ce genre', html: muIcon('close', 12), onclick: () => { muReact(e, false); (mu.settings.recoSeen ||= []).push(e.url); mp.recoPool = (mp.recoPool || []).filter(x => x !== e); muSave(); r.remove(); }})); return r; };
    const go = async () => {
      again.disabled = true; note.textContent = 'Recherche d\'idées d\'après ce que tu écoutes…'; body.replaceChildren();
      try {
        muCaps ||= await neo.musicCaps().catch(() => muDefaultCaps); if (!await muNeedYtdlp()) return;
        all = (mp.recoPool || []).filter(e => !e.told); if (all.length < 15) all = await muPool(); if (!w.body.isConnected) return;
        if (!all.length) { note.textContent = 'Écoute ou ajoute quelques musiques d\'abord : les idées partent de tes goûts.'; return; }
        const left = new Set(all), take = (f, n) => { const l = [...left].filter(f).slice(0, n); if (l.length < 3) return []; l.forEach(e => left.delete(e)); return l; }, secs = [['Les meilleures idées', take(() => true, 6)]];
        secs.push(['Des artistes que tu n\'as pas encore', take(e => e.fresh, 8)], ['De tes artistes, mais pas chez toi', take(e => !e.fresh, 8)]);
        const seeds = {}; for (const e of left) seeds[e.from[0]] = (seeds[e.from[0]] || 0) + 1; for (const [a] of Object.entries(seeds).sort((x, y) => y[1] - x[1]).slice(0, 3)) secs.push(['Parce que tu écoutes ' + a, take(e => e.from[0] === a, 6)]);
        shown = secs.flatMap(s => s[1]); body.replaceChildren(...secs.filter(s => s[1].length).flatMap(([t, l]) => [muSec(t), ...l.map(row)])); note.textContent = '';
      } catch (e) { note.textContent = 'Recherche impossible : ' + e.message; muWarn('conseils', e); } finally { again.disabled = false; }
    };
    w.body.append(mh('div.muWBtns', {}, muButton('Tout écouter', () => { if (!shown.length) return; w.close(); muShowMix({name: 'Pour toi', mix: 'pourtoi', tracks: shown.map(muFrom), note: 'tes idées du moment'}); mp.skipAt = 0; muRequest(0); }, 'accent'), again, muButton(mp.yt?.tracks ? 'Mon YouTube' : 'Relier mon YouTube', () => { w.close(); muYtDialog(); })), note, body);
    muUnlock('for_you'); go();
  }
  /* ---------- relier son YouTube : les « J'aime » et l'historique affinent les conseils. Lu avec la connexion des onglets NeoDex, gardé sur ce PC ---------- */
  async function muYtDialog() {
    const w = muWindow('Mon YouTube', 620), out = mh('div'); w.body.append(out);
    const say = (...n) => out.replaceChildren(...n), acts = (...b) => mh('div.muWBtns', {}, ...b);
    const read = async () => {
      say(muNote('Lecture de tes « J\'aime » et de ton historique…'));
      const r = await neo.musicYoutube('lire').catch(e => ({error: e.message}));
      if (r.error) return say(muNote('Lecture impossible : ' + r.error), acts(muButton('Réessayer', read, 'accent')));
      if (!r.login) return say(muNote('NeoDex n\'est pas connecté à YouTube. Ouvre YouTube dans un onglet, connecte-toi, puis reviens ici.'), acts(muButton('Ouvrir YouTube', () => ctx.host.newTab('https://www.youtube.com/'), 'accent'), muButton('C\'est fait', read)));
      mp.yt = r; mp.recoPool = null; if (r.tracks.length) muUnlock('youtube_link'); show(r); muScheduleReco(true);
    };
    const show = r => {
      const by = {}; for (const t of r.tracks) by[t.artist] = (by[t.artist] || 0) + (t.like ? 2 : 1); const top = Object.entries(by).sort((a, b) => b[1] - a[1]).slice(0, 8).map(x => x[0]), likes = r.tracks.filter(t => t.like);
      say(muNote(r.tracks.length ? muCount2(r.tracks.length, 'musique trouvée', 'musiques trouvées') + ' le ' + new Date(r.at).toLocaleDateString('fr-FR') + '. Tes conseils en tiennent compte.' : 'Aucune musique trouvée dans tes « J\'aime » ni ton historique.'),
        ...(top.length ? [muSec('Tes artistes sur YouTube'), mh('div.muSrcs', {}, ...top.map(a => mh('span', {text: a})))] : []),
        acts(...(likes.length ? [muButton('Importer mes « J\'aime »', () => { w.close(); muImportDialog({text: likes.map(t => t.artist + ' - ' + t.title).join('\n')}); }, 'accent')] : []), muButton('Mettre à jour', read), muButton('Délier', async () => { await neo.musicYoutube('oublier'); mp.yt = false; mp.recoPool = null; ask(); }, 'danger')));
    };
    const ask = () => say(muNote('NeoMusic peut lire tes vidéos « J\'aime » et ton historique YouTube pour mieux connaître tes goûts.'), mh('ul.muPts', {}, ...['Il se sert de ta connexion YouTube dans les onglets de NeoDex : aucun mot de passe à donner.', 'Seules les musiques sont gardées, et seulement sur ce PC : rien n\'est envoyé ni synchronisé.', 'Il ne change rien à ton compte, et tu peux tout effacer d\'un clic.'].map(t => mh('li', {text: t}))), acts(muButton('Relier mon YouTube', read, 'accent'), muButton('Annuler', w.close)));
    mp.yt ??= await neo.musicYoutube().catch(() => null) || false; mp.yt?.tracks ? show(mp.yt) : ask();
  }
  function muPlayReco() { if (mp.reco) { mp.skipAt = 0; const t = muFrom(mp.reco); mp.cur ? (muPlayNext([t]), muStep(1, true)) : muPlay([t], 0); } }
  function muAddReco(e) { if (mp.reco) muAddMenu(e, [muFrom(mp.reco)]); }
  const MU_WEEKLY = ['Radar des sorties', 'Découvertes de la semaine'];
  // « Radar des sorties » et « Découvertes de la semaine », remplies une fois par semaine (ou avec METTRE À JOUR).
  // La semaine n'est comptée faite qu'une fois les listes remplies : après une panne de réseau, on réessaie à la prochaine ouverture ;
  // une recherche qui ne trouve rien garde les musiques d'avant au lieu de vider la liste.
  async function muWeekly(force) {
    const wk = muWeek();
    if (mp.weeklyBusy || (!force && mu.settings.weeklyWeek === wk && mu.settings.weeklyAlgo === 6)) return;
    muCaps ||= await neo.musicCaps().catch(() => muDefaultCaps);
    if (!muCaps.ytdlp) { if (force) muNotify('warning', 'NeoMusic', 'Le téléchargement n\'est pas encore prêt : réessaie dans un instant.'); return; }
    const taste = muTaste(), artists = taste.map(x => x.artist);
    if (!artists.length) return muStatus('Radar : ajoute des favoris ou écoute quelques musiques');
    mp.weeklyBusy = true; muHeadUi();
    return muQueue(async () => {
      try {
        let news = await neo.musicRadar(artists.slice(0, 30)).catch(() => []);
        if (news.length < 3) news = [...news, ...await neo.musicWeekly(artists.slice(0, 6).map(a => a + ' new release'), true).catch(() => [])];  // sans Deezer : la recherche YouTube d'avant
        const nr = await muFillWeekly('Radar des sorties', news.slice(0, 24));
        const nd = await muFillWeekly('Découvertes de la semaine', muGive((await muAsk(36).catch(() => [])).filter(x => x.fresh).slice(0, 16)));
        if (nr + nd) { Object.assign(mu.settings, {weeklyWeek: wk, weeklyAlgo: 6, weeklyAt: Date.now()}); muSave(); muStatus(`Cette semaine : ${nr} sortie${nr > 1 ? 's' : ''} · ${nd} découverte${nd > 1 ? 's' : ''}`); }
        else muStatus('Rien trouvé cette fois : nouvel essai à la prochaine ouverture', T.WARN);
      } catch (e) { muStatus('Mise à jour hebdomadaire indisponible', T.DANGER); muWarn('hebdo', e); }
      finally { mp.weeklyBusy = false; muHeadUi(); }
    });
  }
  async function muFillWeekly(name, entries) {
    const p = muPl(name), old = p.tracks, elsewhere = new Set(mu.playlists.filter(x => x !== p).flatMap(x => x.tracks.map(t => t.url))), keep = new Map(old.map(t => [t.url, t]));
    const songs = new Set(mu.playlists.filter(x => x !== p).flatMap(x => x.tracks.map(muSongKey))), todo = entries.filter(e => e.url && !elsewhere.has(e.url) && !songs.has(muSongKey(muFrom(e)))), items = [];  // ni la même vidéo, ni la même chanson venue d'une autre vidéo
    for (const [i, e] of todo.entries()) {
      muStatus(`${name} : ${i + 1} / ${todo.length}`);
      if (keep.has(e.url)) { items.push(keep.get(e.url)); continue; }  // déjà là la semaine d'avant : pas de nouveau téléchargement
      try { items.push(muFrom(e, await muDownload(e.url))); } catch (err) { muWarn(name, err); }
    }
    if (!items.length) return 0;  // rien de neuf : on garde la liste d'avant
    const now = new Set(items.map(t => t.url));
    p.tracks = items; muSave(); if (mp.pl === name) muRefresh();
    for (const t of old) if (!now.has(t.url) && t.file && !muUsedElsewhere(t.file)) neo.musicDeleteFile(t.file);  // les musiques de la semaine d'avant s'en vont, sauf si gardées ailleurs
    return items.length;
  }

  /* ---------- sleep mode, music alarm ---------- */
  async function muSleepDialog() {
    const w = muWindow('Mode sommeil', 480), set = (tracks, min) => { if (tracks || min) muUnlock('sleep_timer'); mp.sleepTracks = tracks; mp.sleepAt = min ? Date.now() + min * 60000 : null; muSleepIndicator(); w.close(); muStatus(tracks ? `Sommeil après ${muCount2(tracks, 'morceau', 'morceaux')}` : min ? `Sommeil dans ${min} min` : 'Mode sommeil coupé'); };
    const n = mh('input.muDlgIn', {type: 'number', min: 1, max: 600, value: 20, style: {width: '96px'}});
    w.body.append(muNote('La musique s\'arrête toute seule.'), muSec('Après un temps'), mh('div.muWBtns', {}, ...[15, 30, 45, 60, 90].map(m => muButton(m + ' min', () => set(null, m)))), mh('div.muWBtns', {}, n, mh('span', {text: 'minutes'}), muButton('Régler', () => +n.value > 0 && set(null, +n.value), 'accent')),
      muSec('Après des morceaux'), mh('div.muWBtns', {}, ...[[1, 'Celui-ci'], [3, '3 morceaux'], [5, '5 morceaux'], [10, '10 morceaux']].map(([k, l]) => muButton(l, () => set(k)))), ...(mp.sleepAt || mp.sleepTracks != null ? [mh('div.muWEnd', {}, muButton('Couper le mode sommeil', () => set(null, 0), 'danger'))] : []));
  }
  const muCount2 = (n, one, many) => n + ' ' + (n > 1 ? many : one);
  function muSleepIndicator() {
    clearInterval(mp.sleepTimer);
    const el = $('muSleep'), paint = () => { const s = mp.sleepTracks != null ? muCount2(mp.sleepTracks, 'morceau', 'morceaux') : mp.sleepAt ? muTime((mp.sleepAt - Date.now()) / 1000) : ''; el.innerHTML = s ? muIco('moon', 15, 'var(--macc)') + '<span>' + s + '</span>' : ''; if (!mp.sleepAt && mp.sleepTracks == null) clearInterval(mp.sleepTimer); };
    paint(); if (mp.sleepAt) mp.sleepTimer = setInterval(paint, 1000);
  }
  function muSleepCountdown() {  // true when the sleep mode just stopped the music
    if (mp.sleepTracks != null) {
      if (--mp.sleepTracks <= 0) { mp.sleepTracks = null; muSleepIndicator(); muStop(); muStatus('Mode sommeil terminé'); return true; }
      muSleepIndicator();
    }
    if (mp.sleepAt && Date.now() >= mp.sleepAt) { mp.sleepAt = null; muSleepIndicator(); muStop(); muStatus('Mode sommeil terminé'); return true; }
    return false;
  }
  async function muWakeDialog() {
    const w = muWindow('Réveil musical', 480), h = mh('input.muDlgIn', {type: 'time', value: mu.settings.wakeTime || '07:30', style: {width: '135px'}}), off = () => { clearTimeout(mp.wakeTimer); clearInterval(mp.wakeTick); mp.wakeAt = null; $('muWake').innerHTML = ''; };
    const go = () => {
      const m = /^(\d{2}):(\d{2})/.exec(h.value); if (!m) return; off(); mu.settings.wakeTime = h.value; muSave();
      const t = new Date(); t.setHours(+m[1], +m[2], 0, 0); if (t <= Date.now()) t.setDate(t.getDate() + 1); mp.wakeAt = +t; muUnlock('alarm_set');
      mp.wakeTimer = setTimeout(() => { off(); muStatus('Réveil musical'); if (!muAudio || muAudio.paused) muToggle(); }, t - Date.now());
      const paint = () => { $('muWake').innerHTML = muIco('clock', 15, 'var(--mwarn)') + '<span>' + muTime((mp.wakeAt - Date.now()) / 1000) + '</span>'; }; paint(); mp.wakeTick = setInterval(paint, 1000);
      w.close(); muStatus('Réveil programmé à ' + h.value);
    };
    w.body.append(muNote('La playlist ouverte se lance à cette heure. NeoDex doit rester ouvert et le PC allumé.'), mh('div.muWBtns', {}, h, muButton('Programmer', go, 'accent'), mp.wakeAt ? muButton('Annuler le réveil', () => { off(); w.close(); muStatus('Réveil annulé'); }, 'danger') : null));
  }

  /* ---------- levels (from the listening time) and achievements ---------- */
  const muMinutesFor = l => l <= 1 ? 0 : 5.57 * (l - 1) ** 1.55;  // niveau 100 = ~115 h d écoute
  function muLevel() {
    const total = ((+mu.stats.seconds || 0) + (+mu.stats.levelBonus || 0)) / 60; let level = 1;
    level = Math.max(1, Math.floor((total / 5.57) ** (1 / 1.55))); while (muMinutesFor(level + 1) <= total) level++;  // l'inverse de muMinutesFor, puis le compte exact
    const floor = muMinutesFor(level), next = muMinutesFor(level + 1);
    return {level, total, next, progress: Math.max(0, Math.min(1, (total - floor) / Math.max(1, next - floor)))};
  }
  const MU_LUX_LV = 50;
  const muGifts = () => [...Object.entries(MU_THEME_LEVEL).map(([n, l]) => [l, 'Thème « ' + n + ' »']), ...Object.values(MU_VIS_LIST).map(v => [v[2], 'Visualiseur « ' + v[0] + ' »']), [MU_DECK_LV, 'Platine vinyle'], [MU_LUX_LV, 'Interface Deluxe'],  // tout ce qui se débloque : un cadeau par niveau, de 2 à 60
    ...[['Socle', MU_BASES], ['Bras', MU_ARMS]].flatMap(([k, m]) => Object.entries(m).map(([n, d]) => [d.lv, k + ' « ' + n + ' »']))].filter(([l, t]) => l > 1 && (l !== MU_DECK_LV || t === 'Platine vinyle')).sort((x, y) => x[0] - y[0]);
  function muLevelCheck() {
    const {level} = muLevel(); if (level <= (+mu.stats.xp_level_seen || 1)) return;
    mu.stats.xp_level_seen = level; muLevelUi();
    const [, g] = muGifts().find(([l]) => l === level) || []; muStatus(`Niveau ${level} atteint !` + (g ? ' Débloqué : ' + g : ''), T.ACCENT);
    muSave();
  }
  function muUnlock(id) {
    if (mu.achievements.unlocked[id]) return;
    mu.achievements.unlocked[id] = muStamp(); muSave(); muTrophy(id);
    muStatus('Succès débloqué : ' + (MU_ACHIEVEMENTS.find(a => a[0] === id)?.[1] || id), T.ACCENT);
  }
  function muMonthDone(year, month, weekdays, covered, today) {  // every Saturday/Sunday (or Sunday) of the month, checked on the last one
    const days = new Date(year, month, 0).getDate(), match = [];
    for (let d = 1; d <= days; d++) if (weekdays.includes((new Date(year, month - 1, d).getDay() + 6) % 7)) match.push(d);
    return match.length && today === match.at(-1) && match.every(d => covered.includes(d));
  }
  function muMonth(st, day) {
    const k = day.slice(0, 7), ms = st.months ||= {};
    if (!ms[k]) { ms[k] = {plays: 0, secs: 0, songs: {}, artists: {}}; for (const old of Object.keys(ms).sort().slice(0, -13)) delete ms[old]; }
    return ms[k];
  }
  function muRecordPlay(t) {
    const st = mu.stats, title = t.display_title || '', artist = t.author || 'Inconnu', now = new Date(), today = muToday(now);
    st.plays = (+st.plays || 0) + 1; st.songs[title] = (+st.songs[title] || 0) + 1; st.artists[artist] = (+st.artists[artist] || 0) + 1; st.daily[today] = (+st.daily[today] || 0) + 1;
    st.history.push({title, artist, playlist: muPlaylistOf(t)?.name || mp.pl, date: muStamp(now)}); st.history = st.history.slice(-100);
    const M = muMonth(st, today); M.plays++; M.songs[title] = (+M.songs[title] || 0) + 1; M.artists[artist] = (+M.artists[artist] || 0) + 1;
    for (const k of ['songs', 'artists']) if (Object.keys(M[k]).length > 400) M[k] = Object.fromEntries(Object.entries(M[k]).sort((a, b) => b[1] - a[1]).slice(0, 250));
    t.last_played = Date.now() / 1000;
    { const h = muHabits().parts, k = muSongKey(t); (h[k] ||= [0, 0, 0, 0])[muDayPart(now)]++; const ks = Object.keys(h); if (ks.length > 3000) delete h[ks[0]]; }
    const pr = mu.achievements.progress;
    if (st.plays >= 1) muUnlock('first_play'); if (st.plays >= 100) muUnlock('hundred_plays'); if (st.plays >= 1000) muUnlock('thousand_plays');
    if (st.seconds >= 24 * 3600) muUnlock('marathon'); if (st.seconds >= 168 * 3600) muUnlock('full_week');
    const songs = new Set(pr.unique_songs); songs.add(muId(t)); pr.unique_songs = [...songs]; if (songs.size >= 500) muUnlock('five_hundred_unique');
    if (t.author) { const a = new Set(pr.unique_artists); a.add(t.author); pr.unique_artists = [...a]; if (a.size >= 50) muUnlock('explorer_50_artists'); }
    const h = now.getHours(), mn = now.getMinutes(), m = now.getMonth() + 1, d = now.getDate(), wd = (now.getDay() + 6) % 7;
    if (h >= 2 && h < 5) muUnlock('insomniac'); if (h < 7) muUnlock('early_bird'); if (h === 0) muUnlock('night_owl');
    if (wd === 4 && d === 13) muUnlock('friday_13'); if (m === 12 && d === 31) muUnlock('new_years_eve'); if (m === 12 && d === 25) muUnlock('christmas'); if (h === mn) muUnlock('palindrome');
    if (pr.last_active_date !== today) {
      const gap = pr.last_active_date ? Math.round((new Date(today) - new Date(pr.last_active_date)) / 864e5) : null;
      if (gap === 1) pr.streak_count = (+pr.streak_count || 0) + 1; else { if (gap >= 30) muUnlock('grand_prince'); pr.streak_count = 1; }
      pr.last_active_date = today;
    }
    const s = +pr.streak_count || 0;
    if (s >= 3) muUnlock('streak_3'); if (s >= 7) muUnlock('streak_7'); if (s >= 30) { muUnlock('streak_30'); muUnlock('grand_prince'); } if (s >= 100) muUnlock('streak_100'); if (s >= 14) muUnlock('streak_14'); if (s >= 365) muUnlock('streak_365');
    if (wd >= 5) { if (pr.weekend_month !== m) { pr.weekend_month = m; pr.weekend_days = []; } if (!pr.weekend_days.includes(d)) pr.weekend_days.push(d); if (muMonthDone(now.getFullYear(), m, [5, 6], pr.weekend_days, d)) muUnlock('weekend_warrior'); }
    if (wd === 6) { if (pr.sunday_month !== m) { pr.sunday_month = m; pr.sunday_days = []; } if (!pr.sunday_days.includes(d)) pr.sunday_days.push(d); if (muMonthDone(now.getFullYear(), m, [6], pr.sunday_days, d)) muUnlock('sunday_ritual'); }
    if (t.date_added && Date.now() / 1000 - t.date_added < 86400) muUnlock('fresh_out');
    if ((+st.songs[title] || 0) >= 50) muUnlock('loyal_fan'); if ((+st.songs[title] || 0) >= 100) muUnlock('song_100');
    if (pr.obsession_date !== today) { pr.obsession_date = today; pr.obsession_counts = {}; }
    pr.obsession_counts[title] = (+pr.obsession_counts[title] || 0) + 1; if (pr.obsession_counts[title] >= 10) muUnlock('obsession');
    muPaliers(); muSave(); muTrophyRecords();
  }
  function muFavAchievements() { const n = muPl('Favoris').tracks.length; if (n >= 1) muUnlock('first_favorite'); if (n >= 50) muUnlock('fifty_favorites'); muPaliers(); }
  // 2.7.0 : les succès par paliers ; revus à chaque lecture, favori et playlist, et au démarrage (ce qui était déjà atteint avant la mise à jour)
  const MU_PALIERS = [['plays', () => +mu.stats.plays || 0, [10, 50, 250, 500, 2500, 5000, 10000, 25000]], ['listen', () => (+mu.stats.seconds || 0) / 3600, [1, 10, 100, 500, 1000]],
    ['songs', () => mu.achievements.progress.unique_songs?.length || 0, [50, 100, 1000, 2500]], ['artists', () => mu.achievements.progress.unique_artists?.length || 0, [10, 100, 250, 500]], ['reco', () => +mu.achievements.progress.reco_good || 0, [1, 10, 50, 200]], ['level', () => muLevel().level, [25, 50, 100, 150, 200]],
    ['favs', () => muPl('Favoris')?.tracks.length || 0, [10, 100, 250, 500]], ['playlists', () => +mu.achievements.progress.playlists_created || 0, [3, 25]]];
  // ce qui a été essayé au moins une fois : muTried('theme', 'Nova') rend combien de choses différentes
  function muTried(kind, value) { const p = mu.achievements.progress, s = new Set(p['tried_' + kind] || []); s.add(value); p['tried_' + kind] = [...s]; return s.size; }
  function muTriedLook() {  // après un changement d'apparence
    const s = mu.settings, look = muLook(), n = muTried('theme', s.theme), all = Object.keys(MU_THEMES).length; if (n >= 5) muUnlock('theme_5'); if (n >= 15) muUnlock('theme_15'); if (n >= all) muUnlock('theme_all');
    if (muTried('vis', muVisStyle()) >= 2) muUnlock('vis_change'); if (mu.achievements.progress.tried_vis.length >= Object.keys(MU_VIS_LIST).length) muUnlock('vis_all');
    if (look === 'deck') { muUnlock('deck_first'); const d = muTried('base', muDeckParts()[0]); if (d >= 5) muUnlock('deck_5'); if (d >= Object.keys(MU_BASES).length) muUnlock('deck_all'); } else if (s.look) muUnlock('look_bare');
    if (s.deluxe && muLevel().level >= MU_LUX_LV) muUnlock('deluxe_on'); muSave();
  }
  function muPaliers() { for (const [k, v, seuils] of MU_PALIERS) { const n = v(); for (const x of seuils) if (n >= x) muUnlock(k + '_' + x); } }
  function muSizeAchievement(p) { if (p.tracks.length >= 100) muUnlock('mega_playlist'); }
  function muPlaylistCreated() { const pr = mu.achievements.progress; pr.playlists_created = (+pr.playlists_created || 0) + 1; if (pr.playlists_created >= 1) muUnlock('architect'); if (pr.playlists_created >= 10) muUnlock('dj_in_training'); muPaliers(); muSave(); }
  function muShuffleAchievement(id) { const pr = mu.achievements.progress; if (id && pr.last_shuffle_identity === id) muUnlock('lucky'); pr.last_shuffle_identity = id; muSave(); }
  function muShortcutAchievement() { const pr = mu.achievements.progress; pr.shortcut_uses = (+pr.shortcut_uses || 0) + 1; if (pr.shortcut_uses >= 10) muUnlock('shortcut_pro'); muSave(5000); }
  // la page Trophées de NeoDex (3.4.8) : les succès et trois records ; un NeoDex plus ancien n'a pas ctx.games
  function muTrophy(id, quiet) { if (id !== 'hidden_font') ctx.games?.unlock(id, quiet).catch(() => {}); }
  let muRecAt = 0;
  function muTrophyRecords(force) {  // au plus une fois par minute : NeoDex garde le plus grand
    if (!ctx.games || (!force && Date.now() - muRecAt < 60e3)) return; muRecAt = Date.now();
    for (const [k, v] of [['niveau', muLevel().level], ['lectures', +mu.stats.plays || 0], ['ecoute', Math.floor(+mu.stats.seconds || 0)]]) if (v > 0) ctx.games.record(k, v).catch(() => {});
  }
  async function muTrophyCatchUp() {
    if (!ctx.games) return; const had = (await ctx.games.get().catch(() => null))?.succes || {};
    for (const id of Object.keys(mu.achievements.unlocked || {})) if (!had[id]) muTrophy(id, true);
    muTrophyRecords(true);
  }
  function muStartupAchievements() { muPaliers(); muTrophyCatchUp(); const f = mu.achievements.progress.first_seen_date; if (f && (Date.now() - new Date(f)) / 864e5 >= 365) muUnlock('one_year'); }

  /* ---------- Statistiques ---------- */
  function muStatCard(value, label, color) { return mh('div.muStat', {}, mh('b', {text: value, style: {color: color || T.ACCENT}}), mh('span', {text: label})); }
  function muBarChart(values, labels, color, highlightLast) {
    const max = Math.max(1, ...values);
    return mh('div.muChart', {}, ...values.map((v, i) => mh('div', {title: labels[i] + ' : ' + v}, mh('i', {style: {height: Math.max(v ? 3 : 0, v / max * 84) + 'px', background: !highlightLast || i === values.length - 1 ? color : muShade(color, -.45)}}), mh('span', {text: labels[i]}))));
  }
  function muBarRow(rank, primary, secondary, value, max, color) {
    return mh('div.muBarRow', {}, mh('b', {text: rank + '.'}), mh('div', {}, mh('span', {text: primary}), mh('i', {}, mh('i', {style: {width: Math.max(2, Math.min(100, value / (max || 1) * 100)) + '%', background: color}}))), mh('em', {text: secondary}));
  }
  function muStats() {
    const st = mu.stats, plays = +st.plays || 0, secs = +st.seconds || 0, daily = st.daily, w = muWindow('Statistiques', 760), b = w.body;
    const days = Object.keys(daily).filter(d => +daily[d] > 0).sort(), today = new Date(), dayN = d => +daily[muToday(d)] || 0;
    let cur = 0, bestRun = 0, run = 0, prev = null;
    for (const d of days) { const t = new Date(d); run = prev && Math.round((t - prev) / 864e5) === 1 ? run + 1 : 1; bestRun = Math.max(bestRun, run); prev = t; }
    if (prev && Math.round((new Date(muToday(today)) - prev) / 864e5) <= 1) cur = run;
    const mon = new Date(today); mon.setDate(today.getDate() - (today.getDay() + 6) % 7);
    const week = days.filter(d => d >= muToday(mon)).reduce((a, d) => a + +daily[d], 0), month = days.filter(d => d.startsWith(muToday(today).slice(0, 7))).reduce((a, d) => a + +daily[d], 0);
    const bestDay = days.slice().sort((a, x) => daily[x] - daily[a])[0];
    b.append(mh('div.muWHead', {}, muH('STATISTIQUES D\'ÉCOUTE'), days[0] ? mh('span', {text: 'Depuis le ' + days[0].split('-').reverse().join('/')}) : null, muButton('Bilan en image', () => muWrapped(), 'accent')));
    b.append(muSec('VUE D\'ENSEMBLE'), mh('div.muStats', {}, ...[[String(plays), 'Lectures totales'], [muTime(secs), 'Temps total écouté'], [String(Object.keys(st.songs).length), 'Titres différents écoutés'],
      [String(Object.keys(st.artists).length), 'Artistes différents écoutés'], [muTime(plays ? secs / plays : 0), 'Durée moyenne par lecture'], [String(days.length), 'Jours d\'activité'],
      [muCount2(cur, 'jour', 'jours'), 'Série d\'écoute actuelle'], [muCount2(bestRun, 'jour', 'jours'), 'Meilleure série d\'écoute'], [bestDay ? bestDay.slice(8) + '/' + bestDay.slice(5, 7) + ` (${daily[bestDay]})` : '--', 'Jour le plus actif']].map(([v, l]) => muStatCard(v, l))));
    b.append(mh('div.muStats', {}, muStatCard(String(dayN(today)), 'Écoutes aujourd\'hui', T.ACCENT_2), muStatCard(String(week), 'Écoutes cette semaine', T.ACCENT_2), muStatCard(String(month), 'Écoutes ce mois-ci', T.ACCENT_2)));
    const last14 = Array.from({length: 14}, (_, i) => { const d = new Date(today); d.setDate(d.getDate() - 13 + i); return d; });
    b.append(muSec('ACTIVITÉ - 14 DERNIERS JOURS'), muBarChart(last14.map(dayN), last14.map(d => String(d.getDate()).padStart(2, '0')), T.ACCENT, true));
    const wk = [0, 0, 0, 0, 0, 0, 0]; for (const d of days) wk[(new Date(d).getDay() + 6) % 7] += +daily[d];
    b.append(muSec('RÉPARTITION PAR JOUR DE LA SEMAINE'), muBarChart(wk, ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'], T.ACCENT_2));
    const top = (o, n = 10) => Object.entries(o).sort((a, x) => x[1] - a[1]).slice(0, n), none = () => mh('p.muWNote', {text: 'Aucune donnée'});
    const ts = top(st.songs); b.append(muSec('TOP 10 TITRES LES PLUS ÉCOUTÉS'), ...(ts.length ? ts.map(([t, n], i) => muBarRow(i + 1, t, muCount2(n, 'lecture', 'lectures'), n, ts[0][1], T.ACCENT)) : [none()]));
    const tt = top(st.songs_time); b.append(muSec('TOP 10 TITRES PAR TEMPS D\'ÉCOUTE'), ...(tt.length ? tt.map(([t, s], i) => muBarRow(i + 1, t, muTime(s), s, tt[0][1], T.ACCENT)) : [none()]));
    const ta = top(st.artists); b.append(muSec('TOP 10 ARTISTES'), ...(ta.length ? ta.map(([a, n], i) => muBarRow(i + 1, a, muCount2(n, 'lecture', 'lectures') + (st.artists_time[a] ? ' · ' + muTime(st.artists_time[a]) : ''), n, ta[0][1], T.ACCENT_2)) : [none()]));
    const recent = st.history.slice(-8).reverse();
    b.append(muSec('ACTIVITÉ RÉCENTE'), ...(recent.length ? recent.map(e => mh('div.muRecent', {}, mh('span', {text: `${e.title || '?'} — ${e.artist || '?'}`}), mh('em', {text: e.date || ''}))) : [none()]));
    const lv = muLevel();
    b.append(muSec('NIVEAU'), mh('p.muWNote', {text: `Niveau ${lv.level} — ${Math.floor((+mu.stats.seconds || 0) / 60)} min d'écoute cumulées`}), mh('div.muLevel', {}, mh('i', {style: {width: Math.max(1, lv.progress * 100) + '%'}})));
    b.append(mh('div.muWEnd', {}, muButton('Fermer', w.close, 'accent')));
  }

  /* ---------- Bilan : un mois, ou l'année entière (« NeoWrapped », proposé en décembre et jusqu'au 15 janvier), dessiné en pixel art et copié en image ---------- */
  const MU_MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  function muWrapSum(months, p) {  // p : « 2026-11 » ou « 2026 »
    const out = {plays: 0, secs: 0, songs: {}, artists: {}, months: {}};
    for (const [k, M] of Object.entries(months || {})) if (k.startsWith(p)) {
      out.plays += +M.plays || 0; out.secs += +M.secs || 0; out.months[k] = +M.plays || 0;
      for (const x of ['songs', 'artists']) for (const [n, c] of Object.entries(M[x] || {})) out[x][n] = (out[x][n] || 0) + c;
    }
    return out;
  }
  function muWrapDraw(cv, p, W) {
    const g = cv.getContext('2d'), S = 480, H = 640, font = getComputedStyle(document.documentElement).getPropertyValue('--title').trim() || 'monospace', year = p.length === 4;
    cv.width = S; cv.height = H; g.imageSmoothingEnabled = false;
    const txt = (t, x, y, size, col, align = 'left', max = 0) => { g.font = size + 'px ' + font; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'top'; let s = String(t); if (max) while (s.length > 1 && g.measureText(s).width > max) s = s.slice(0, -2) + '…'; g.fillText(s, x, y); };
    g.fillStyle = T.BG; g.fillRect(0, 0, S, H);
    for (let y = 0; y < H; y += 8) for (let x = (y / 8) % 2 * 8; x < S; x += 16) { g.fillStyle = T.CARD; g.fillRect(x, y, 8, 8); }  // le damier du fond
    g.fillStyle = T.ACCENT; g.fillRect(12, 12, S - 24, 4); g.fillRect(12, H - 16, S - 24, 4); g.fillRect(12, 12, 4, H - 24); g.fillRect(S - 16, 12, 4, H - 24);
    const [y0, m0] = p.split('-');
    txt(year ? 'NEOWRAPPED' : 'BILAN DU MOIS', S / 2, 34, 26, T.ACCENT, 'center'); txt(year ? y0 : MU_MONTHS[+m0 - 1].toUpperCase() + ' ' + y0, S / 2, 70, 18, T.TEXT, 'center');
    // le temps et les lectures, en gros
    const h = W.secs / 3600; txt(h >= 10 ? Math.round(h) + ' h' : h >= 1 ? h.toFixed(1).replace('.', ',') + ' h' : Math.round(W.secs / 60) + ' min', S / 2, 112, 44, T.ACCENT_2, 'center');
    txt('d\'écoute · ' + W.plays + ' lecture' + (W.plays > 1 ? 's' : '') + ' · ' + Object.keys(W.artists).length + ' artiste' + (Object.keys(W.artists).length > 1 ? 's' : ''), S / 2, 166, 13, T.SUBTEXT, 'center');
    // le morceau de la période
    const top = o => Object.entries(o).sort((a, b) => b[1] - a[1]), ts = top(W.songs)[0];
    txt(year ? 'MORCEAU DE L\'ANNÉE' : 'MORCEAU DU MOIS', 40, 206, 12, T.SUBTEXT); txt(ts ? ts[0] : '—', 40, 226, 18, T.TEXT, 'left', S - 80); if (ts) txt(ts[1] + ' écoute' + (ts[1] > 1 ? 's' : ''), 40, 252, 12, T.ACCENT);
    // les cinq artistes, en barres
    txt('TOP ARTISTES', 40, 290, 12, T.SUBTEXT);
    const ta = top(W.artists).slice(0, 5);
    ta.forEach(([a, n], i) => { const y = 314 + i * 40, w = Math.max(8, Math.round((S - 200) * n / ta[0][1]) / 4 * 4);
      txt(i + 1, 40, y + 4, 16, T.ACCENT); g.fillStyle = i ? T.CARD_ALT : T.ACCENT_2; g.fillRect(70, y, w, 26); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(70, y + 22, w, 4);
      txt(a, 78, y + 7, 13, i ? T.TEXT : T.BG, 'left', Math.max(w - 16, 260)); txt(n, S - 40, y + 7, 13, T.SUBTEXT, 'right'); });
    if (!ta.length) txt('Pas encore d\'écoute sur cette période', 40, 318, 13, T.SUBTEXT);
    // l'année : une barre par mois ; le mois : une petite platine
    if (year) { const vals = Array.from({length: 12}, (_, i) => W.months[y0 + '-' + String(i + 1).padStart(2, '0')] || 0), mx = Math.max(1, ...vals);
      vals.forEach((v, i) => { const hh = Math.round(60 * v / mx / 4) * 4; g.fillStyle = v === mx ? T.ACCENT : T.BORDER; g.fillRect(52 + i * 32, 580 - hh, 20, hh || 2); txt('JFMAMJJASOND'[i], 62 + i * 32, 586, 10, T.SUBTEXT, 'center'); }); }
    else for (let i = 0; i < 24; i++) { const hh = 8 + Math.round(Math.abs(Math.sin(i * 1.3 + W.plays)) * 10) * 4; g.fillStyle = i % 3 ? T.BORDER : T.ACCENT; g.fillRect(48 + i * 16, 590 - hh, 10, hh); }
    txt('NeoMusic · NeoDex', S / 2, H - 40, 11, T.SUBTEXT, 'center');
  }
  function muWrapped(period, st = mu.stats) {
    const months = st.months || {}, keys = Object.keys(months).sort(), now = new Date(), cur = muToday(now).slice(0, 7);
    const years = [...new Set(keys.map(k => k.slice(0, 4)))], opts = [...years.map(y => [y, 'NeoWrapped ' + y]), ...keys.slice().reverse().map(k => [k, 'Bilan de ' + MU_MONTHS[+k.slice(5) - 1] + ' ' + k.slice(0, 4)])];
    if (!period) period = (now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() <= 15)) && years.length ? String(now.getMonth() === 11 ? now.getFullYear() : now.getFullYear() - 1) : months[cur]?.plays ? cur : keys.at(-1) || cur;
    const w = muWindow('Bilan', 560), cv = mh('canvas.muWrap'), sel = mh('select.muWrapSel');
    for (const [v, l] of opts.length ? opts : [[period, 'Bilan de ' + MU_MONTHS[+period.slice(5) - 1] + ' ' + period.slice(0, 4)]]) sel.append(mh('option', {value: v, text: l}));
    sel.value = period; const draw = () => muWrapDraw(cv, sel.value, muWrapSum(months, sel.value)); sel.onchange = draw; draw();
    const copy = () => cv.toBlob(b => navigator.clipboard.write([new ClipboardItem({'image/png': b})]).then(() => toast('Image copiée : colle-la où tu veux'), () => toast('Impossible de copier l\'image', true)));
    w.body.append(mh('div.muWHead', {}, muH('BILAN'), sel), mh('div.muWrapBox', {}, cv), muNote('Compté depuis la version 2.5 de NeoMusic, mois par mois (les 13 derniers).'), mh('div.muWEnd', {}, muButton('Copier l\'image', copy, 'accent'), muButton('Fermer', w.close)));
    return cv;
  }
  view.__wrapped = (p, months) => muWrapped(p, {months});  // pour les tests

  /* ---------- Succès ---------- */
  function muAchievements() {
    const list = MU_ACHIEVEMENTS.filter(a => a[0] !== 'hidden_font' || mu.achievements.unlocked.hidden_font);  // the Discord bonus font has no place in NeoDex
    const w = muWindow('Succès', 760), un = mu.achievements.unlocked;
    w.body.append(mh('div.muWHead', {}, mh('span', {text: 'Débloqués'}), mh('b.muAchCount', {text: `${list.filter(a => un[a[0]]).length} / ${list.length}`})));
    w.body.append(mh('div.muAchs', {}, ...list.slice().sort((a, b) => !!un[b[0]] - !!un[a[0]]).map(([id, name, desc]) => { const at = un[id];
      return mh('div.muAch' + (at ? '.on' : ''), {}, mh('span.ic', {html: at ? muIco('trophy', 27, 'var(--mwarn)') : muLock(24)}), mh('div', {}, mh('b', {text: name}), mh('p', {text: desc}), at ? mh('em', {text: at.slice(0, 10).split('-').reverse().join('/')}) : null)); })));
    w.body.append(mh('div.muWEnd', {}, muButton('Fermer', w.close, 'accent')));
  }

  /* ---------- Corbeille (7 days) ---------- */
  function muTrash() {
    muCleanupTrash();
    const w = muWindow('Corbeille', 700);
    const back = i => { const e = mu.trash.splice(i, 1)[0], target = mu.playlists.some(p => p.name === e.playlist) ? e.playlist : 'Favoris'; muPl(target).tracks.push(e.item); muSave(); if (target === mp.pl) muRefresh(); else muSidebar(); muStatus(`Musique restaurée dans « ${target} »`); paint(); };
    const paint = () => w.body.replaceChildren(muNote(mu.trash.length ? 'Une musique supprimée reste ici 7 jours.' : 'La corbeille est vide.'), mh('div.muTrashList', {}, ...mu.trash.map((e, i) => mh('div.muWRow', {}, muArt(e.item, 39), mh('div', {}, mh('b', {text: e.title || e.item?.display_title || '?'}), mh('span', {text: (e.playlist || '?') + ' · encore ' + Math.max(1, Math.ceil(7 - (Date.now() / 1000 - e.deleted_at) / 86400)) + ' j'})), muButton('Restaurer', () => back(i)))).reverse()));
    paint();
  }

  /* ---------- Vérifier la bibliothèque, stockage, journal ---------- */
  async function muLibraryCheck() {
    const w = muWindow('Vérifier la bibliothèque', 640);
    w.body.append(muH('VÉRIFICATION DE LA BIBLIOTHÈQUE'), muNote('Analyse en cours…'));
    const files = [...new Set(mu.playlists.flatMap(p => p.tracks.map(t => t.file)).filter(Boolean))];
    Object.assign(mp.exists, await neo.musicExists(files));
    const missing = mu.playlists.flatMap(p => p.mode === 'offline' ? p.tracks.filter(t => t.file ? mp.exists[t.file] === false : !t.url).map(t => ({t, p})) : []);
    const dups = mu.playlists.flatMap(p => { const c = {}; for (const t of p.tracks) c[muId(t)] = (c[muId(t)] || 0) + 1; return Object.entries(c).filter(([, n]) => n > 1).map(([id, n]) => ({p, id, n, title: p.tracks.find(t => muId(t) === id).display_title})); });
    const used = new Set([...files, ...mu.trash.map(e => e.item?.file).filter(Boolean)]), orphans = (await neo.musicFiles()).filter(f => !used.has(f));
    const section = (title, n, lines) => mh('div.muCheck', {}, mh('b', {text: `${title} (${n})`, style: {color: n ? T.WARN : T.TEXT}}), mh('pre', {text: n ? lines.slice(0, 6).join('\n') + (n > 6 ? `\n… et ${n - 6} de plus` : '') : 'Rien à signaler.'}));
    w.body.replaceChildren(muH('VÉRIFICATION DE LA BIBLIOTHÈQUE'), muNote('Fichiers manquants, doublons et fichiers orphelins détectés.'),
      section('Fichiers manquants', missing.length, missing.map(m => `${m.t.display_title}  —  ${m.p.name}`)), section('Doublons', dups.length, dups.map(d => `${d.title} ×${d.n}  —  ${d.p.name}`)), section('Fichiers orphelins', orphans.length, orphans),
      mh('div.muWBtns', {},
        muButton('Retirer les manquants', async () => { if (!missing.length || !await muConfirm('Fichiers manquants', `Retirer ${muCount2(missing.length, 'musique introuvable', 'musiques introuvables')} de leurs playlists ?`)) return; for (const {t, p} of missing) p.tracks.splice(p.tracks.indexOf(t), 1); muSave(); muRefresh(); w.close(); muStatus('Musiques manquantes retirées'); }),
        muButton('Retélécharger les manquants', () => { const todo = missing.filter(m => m.t.url); if (!todo.length) return; w.close(); for (const {t} of todo) muQueue(() => muDownloadInto(t).then(() => muSave()).catch(e => muWarn('retéléchargement', e))); muStatus(`${muCount2(todo.length, 'musique', 'musiques')} en cours de téléchargement`, T.ACCENT_2); }),
        muButton('Retirer les doublons', async () => { if (!dups.length || !await muConfirm('Doublons', 'Ne garder qu\'un exemplaire de chaque musique dans chaque playlist ?')) return; for (const p of mu.playlists) { const seen = new Set(); p.tracks = p.tracks.filter(t => !seen.has(muId(t)) && seen.add(muId(t))); } muSave(); muRefresh(); w.close(); muStatus('Doublons retirés'); }),
        muButton('Supprimer les orphelins', async () => { if (!orphans.length || !await muConfirm('Fichiers orphelins', `Supprimer définitivement ${muCount2(orphans.length, 'fichier', 'fichiers')} hors de toute playlist ?`)) return; for (const f of orphans) await neo.musicDeleteFile(f); w.close(); muStatus('Fichiers orphelins supprimés'); }, 'danger')));
  }
  const muSize = n => n >= 1 << 30 ? (n / (1 << 30)).toFixed(2) + ' Go' : n >= 1 << 20 ? (n / (1 << 20)).toFixed(1) + ' Mo' : Math.round(n / 1024) + ' Ko';
  async function muStorage() {
    const w = muWindow('Stockage', 600), s = await neo.musicStorage();
    const row = (label, x) => mh('div.muRecent', {}, mh('span', {text: label}), mh('em', {text: muSize(x.bytes) + (x.count > 1 ? ` · ${x.count} fichiers` : '')}));
    w.body.append(muH('POIDS DE NEOMUSIC'), muNote(s.root), row('Musiques', s.musics), row('Pochettes', s.covers), row('Formes d\'onde et volume (cache de ce PC)', s.cache),
      mh('div.muRecent.total', {}, mh('span', {text: 'Total'}), mh('em', {text: muSize(s.musics.bytes + s.covers.bytes + s.cache.bytes)})),
      mh('div.muWEnd', {}, muButton('Vider les caches', async () => { if (!await muConfirm('Vider les caches', 'Les formes d\'onde et les volumes seront recalculés à la prochaine écoute. Continuer ?')) return; await neo.musicClearCache(); muCache = {}; w.close(); muStatus('Caches vidés'); muDrawProgress(true); }), muButton('Fermer', w.close, 'accent')));
  }
  function muLogs() {
    const w = muWindow('Journal', 640);
    w.body.append(muH('JOURNAL DE NEOMUSIC'), mh('pre.muLogs', {text: muLog.length ? muLog.slice().reverse().join('\n') : 'Aucune erreur pour l\'instant.'}), mh('div.muWEnd', {}, muButton('Fermer', w.close, 'accent')));
  }

  /* ---------- QR codes: the music list of a playlist (Options, EXPORTER EN QR CODE). Encoder copied from Qraft (byte mode, versions 1-40, Reed-Solomon, 8 masks) ---------- */
  const muQr = (() => {
  // ---------- l'encodeur ----------
  const ECL = {L: [0, 1], M: [1, 0], Q: [2, 3], H: [3, 2]};  // [indice dans les tables, bits de format]
  const ECC_PER_BLOCK = [
    [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
    [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
    [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
    [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]];
  const NUM_BLOCKS = [
    [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
    [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
    [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
    [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]];
  const rawModules = v => { let r = (16 * v + 128) * v + 64; if (v >= 2) { const n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; } return r; };
  const dataCodewords = (v, e) => Math.floor(rawModules(v) / 8) - ECC_PER_BLOCK[e][v] * NUM_BLOCKS[e][v];
  const alignPos = v => { if (v === 1) return []; const n = Math.floor(v / 7) + 2, size = v * 4 + 17, step = Math.floor((v * 8 + n * 3 + 5) / (n * 4 - 4)) * 2, r = []; for (let p = size - 7; r.length < n - 1; p -= step) r.unshift(p); return [6, ...r]; };
  const gmul = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11d); z ^= ((y >>> i) & 1) * x; } return z & 255; };
  function rsDivisor(deg) { const r = Array(deg).fill(0); r[deg - 1] = 1; let root = 1; for (let i = 0; i < deg; i++) { for (let j = 0; j < deg; j++) { r[j] = gmul(r[j], root); if (j + 1 < deg) r[j] ^= r[j + 1]; } root = gmul(root, 2); } return r; }
  function rsRemainder(data, div) { const r = div.map(() => 0); for (const b of data) { const f = b ^ r.shift(); r.push(0); div.forEach((c, i) => r[i] ^= gmul(c, f)); } return r; }
  const MASKS = [(x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, x => x % 3 === 0, (x, y) => (x + y) % 3 === 0, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
    (x, y) => x * y % 2 + x * y % 3 === 0, (x, y) => (x * y % 2 + x * y % 3) % 2 === 0, (x, y) => ((x + y) % 2 + x * y % 3) % 2 === 0];
  const formatBits = (e, mask) => { const d = ECL[e][1] << 3 | mask; let r = d; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537); return (d << 10 | r) ^ 0x5412; };
  // la grille des motifs fixes (repères, synchronisation, alignement, version) : renvoie [modules, estFixe]
  function functionPatterns(v) {
    const size = v * 4 + 17, m = Array.from({length: size}, () => Array(size).fill(false)), fn = m.map(r => r.map(() => false));
    const set = (x, y, d) => { m[y][x] = d; fn[y][x] = true; };
    for (let i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    for (const [cx, cy] of [[3, 3], [size - 4, 3], [3, size - 4]]) for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const x = cx + dx, y = cy + dy, d = Math.max(Math.abs(dx), Math.abs(dy)); if (x >= 0 && y >= 0 && x < size && y < size) set(x, y, d !== 2 && d !== 4); }
    const ap = alignPos(v), n = ap.length;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { if ((i === 0 && j === 0) || (i === 0 && j === n - 1) || (i === n - 1 && j === 0)) continue; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(ap[i] + dx, ap[j] + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }
    drawFormat(m, fn, 0, size);  // réserve la place (les vrais bits viennent avec le masque)
    if (v >= 7) { let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1f25); const b = v << 12 | r; for (let i = 0; i < 18; i++) { const d = (b >>> i & 1) === 1, a = size - 11 + i % 3, c = Math.floor(i / 3); set(a, c, d); set(c, a, d); } }
    return [m, fn];
  }
  function drawFormat(m, fn, bits, size) {
    const set = (x, y, d) => { m[y][x] = d; fn[y][x] = true; }, bit = i => (bits >>> i & 1) === 1;
    for (let i = 0; i <= 5; i++) set(8, i, bit(i)); set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8)); for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
    for (let i = 0; i < 8; i++) set(size - 1 - i, 8, bit(i)); for (let i = 8; i < 15; i++) set(8, size - 15 + i, bit(i)); set(8, size - 8, true);
  }
  // l'ordre de lecture en zigzag des modules libres, colonne par colonne de deux, de droite à gauche
  function zigzag(fn) { const size = fn.length, out = []; for (let right = size - 1; right >= 1; right -= 2) { if (right === 6) right = 5; for (let vert = 0; vert < size; vert++) for (let j = 0; j < 2; j++) { const x = right - j, up = ((right + 1) & 2) === 0, y = up ? size - 1 - vert : vert; if (!fn[y][x]) out.push([x, y]); } } return out; }
  function blocksLayout(v, e) { const nb = NUM_BLOCKS[e][v], ecc = ECC_PER_BLOCK[e][v], raw = Math.floor(rawModules(v) / 8), nShort = nb - raw % nb, shortLen = Math.floor(raw / nb); return {nb, ecc, nShort, shortLen}; }
  function penalty(m) {
    const n = m.length; let p = 0, dark = 0;
    const lines = []; for (let i = 0; i < n; i++) { lines.push(m[i]); lines.push(m.map(r => r[i])); }
    for (const L of lines) { let run = 1; for (let i = 1; i <= n; i++) { if (i < n && L[i] === L[i - 1]) run++; else { if (run >= 5) p += run - 2; run = 1; } }
      for (let i = 0; i + 11 <= n; i++) { const s = L.slice(i, i + 11).map(Number).join(''); if (s === '10111010000' || s === '00001011101') p += 40; } }
    for (let y = 0; y < n - 1; y++) for (let x = 0; x < n - 1; x++) { const c = m[y][x]; if (c === m[y][x + 1] && c === m[y + 1][x] && c === m[y + 1][x + 1]) p += 3; }
    for (const r of m) for (const c of r) if (c) dark++;
    return p + (Math.ceil(Math.abs(dark * 20 - n * n * 10) / (n * n)) - 1) * 10;
  }
  // encode : texte -> {modules, version, mask, ecl, used, cap}
  function encode(text, eclName, forceMask = -1) {
    const bytes = [...new TextEncoder().encode(text)], e = ECL[eclName][0];
    let v = 1; for (; v <= 40; v++) { const need = 4 + (v < 10 ? 8 : 16) + bytes.length * 8; if (need <= dataCodewords(v, e) * 8) break; }
    if (v > 40) return null;
    const bits = [], put = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push(val >>> i & 1); };
    put(4, 4); put(bytes.length, v < 10 ? 8 : 16); bytes.forEach(b => put(b, 8));
    const cap = dataCodewords(v, e) * 8; put(0, Math.min(4, cap - bits.length)); put(0, (8 - bits.length % 8) % 8);
    const data = []; for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(''), 2));
    for (let pad = 0xec; data.length < cap / 8; pad ^= 0xec ^ 0x11) data.push(pad);
    const {nb, ecc, nShort, shortLen} = blocksLayout(v, e), div = rsDivisor(ecc), blocks = []; let k = 0;
    for (let i = 0; i < nb; i++) { const dat = data.slice(k, k + shortLen - ecc + (i < nShort ? 0 : 1)); k += dat.length; const r = rsRemainder(dat, div); if (i < nShort) dat.push(0); blocks.push(dat.concat(r)); }
    const all = []; for (let i = 0; i < blocks[0].length; i++) blocks.forEach((b, j) => { if (i !== shortLen - ecc || j >= nShort) all.push(b[i]); });
    const [base, fn] = functionPatterns(v), size = base.length, order = zigzag(fn);
    order.forEach(([x, y], i) => { base[y][x] = i < all.length * 8 ? (all[i >>> 3] >>> (7 - (i & 7)) & 1) === 1 : false; });
    let best = null;
    for (let mk = 0; mk < 8; mk++) { if (forceMask >= 0 && mk !== forceMask) continue;
      const m = base.map((r, y) => r.map((c, x) => fn[y][x] ? c : c !== MASKS[mk](x, y))); drawFormat(m, fn.map(r => r.slice()), formatBits(eclName, mk), size);
      const p = penalty(m); if (!best || p < best.p) best = {m, p, mask: mk}; }
    return {modules: best.m, version: v, mask: best.mask, ecl: eclName, size, used: bytes.length, cap: dataCodewords(v, e) - (v < 10 ? 2 : 3)};
  }
    return encode;
  })();
  // le moins de codes possible : les identifiants YouTube (11 signes) collés sur une ligne « @… », les autres musiques une par ligne ; un code tient ~2 800 octets (version 40)
  function muQrPages(p, max = 2800) {
    const pages = [], enc = new TextEncoder(); let ids = [], other = [], len = 0;
    const flush = () => { pages.push({n: ids.length + other.length, text: [...(ids.length ? ['@' + ids.join('')] : []), ...other].join('\n')}); ids = []; other = []; len = 0; };
    for (const t of p.tracks) {
      const id = /(?:youtu\.be\/|[?&]v=)([\w-]{11})/.exec(t.url || '')?.[1], l = id ? '' : String(t.url || t.display_title || '').slice(0, 200); if (!id && !l) continue;
      const add = id ? 11 : enc.encode(l).length + 1; if (len && len + add > max) flush(); if (id) ids.push(id); else other.push(l); len += add;
    }
    if (len) flush(); return pages;
  }
  function muQrExport(name) {
    const p = muPl(name); if (!p?.tracks.length) return muNotify('warning', 'QR code', 'Cette playlist est vide.');
    const pages = muQrPages(p); let i = 0;
    const w = muWindow('QR code', 640), can = mh('canvas', {style: {display: 'block', margin: '10px auto', imageRendering: 'pixelated', maxWidth: '100%'}}), info = mh('p.muWNote');
    const show = () => {
      const q = muQr(`# NeoMusic · ${name}` + (pages.length > 1 ? ` · ${i + 1}/${pages.length}` : '') + '\n' + pages[i].text, 'L'), n = q.size + 8, k = Math.max(3, Math.floor(560 / n)), g = can.getContext('2d');
      can.width = can.height = n * k; g.fillStyle = '#fff'; g.fillRect(0, 0, n * k, n * k); g.fillStyle = '#000';
      q.modules.forEach((r, y) => r.forEach((d, x) => d && g.fillRect((x + 4) * k, (y + 4) * k, k, k)));
      info.textContent = `« ${name} » · ` + (pages.length > 1 ? `code ${i + 1} sur ${pages.length} · ` : '') + `${muCount2(pages[i].n, 'musique', 'musiques')}`; prev.disabled = i === 0; next.disabled = i === pages.length - 1; prev.hidden = next.hidden = pages.length < 2;
    };
    const prev = muButton('◀ PRÉCÉDENT', () => { i--; show(); }), next = muButton('SUIVANT ▶', () => { i++; show(); });
    w.body.append(muNote(pages.length > 1 ? 'Scanne les codes un par un : chaque code ajoute ses musiques à la playlist ouverte.' : 'Scanne ce code : ses musiques s\'ajoutent à la playlist ouverte.'), can, info, mh('div.muWEnd', {}, prev, next, muButton('Fermer', w.close, 'accent')));
    show();
  }

  /* ---------- Options ---------- */
  function muDeckPick(level) {  // le choix de la platine ; celles du niveau suivant restent visibles, verrouillées
    if (level < MU_DECK_LV) return '';
    const [cb, ca] = muDeckParts();
    const row = (label, list, key, cur, swatch) => mh('div.muDecks', {}, mh('span.muSmall', {text: label}), ...Object.entries(list).map(([n, d]) => {
      const sw = mh('i.muSw', {style: {background: swatch(d)}});
      if (d.lv > level) return mh('button.muBtn.locked', {title: d.note, onclick: () => muStatus(`${label === 'SOCLE' ? 'Socle' : 'Bras'} « ${n} » : niveau ${d.lv}.`, T.WARN)}, sw, n + ' · niv. ' + d.lv);
      return mh('button.muBtn' + (n === cur ? '.accent.on' : ''), {title: d.note, onclick: e => {
        const [b, a] = muDeckParts(); Object.assign(mu.settings, {deckBase: b, deckArm: a, [key]: n}); muSave(); muTriedLook();  // l'autre pièce reste celle d'avant
        for (const x of e.currentTarget.parentElement.querySelectorAll('.muBtn:not(.locked)')) { const on = x === e.currentTarget; x.classList.toggle('on', on); x.classList.toggle('accent', on); }
      }}, sw, n);
    }));
    const theme = muShade(muBlend(T.CARD, T.ACCENT, .2), -.3);
    return mh('div', {}, mh('span.muSmall', {text: 'PLATINE : combine un socle et un bras'}),
      row('SOCLE', MU_BASES, 'deckBase', cb, d => d.mat ? d.mat[0] : theme),
      row('BRAS', MU_ARMS, 'deckArm', ca, d => d.metal ? d.metal[1] : muBlend('#a4a7b4', T.ACCENT, .25)));
  }
  function muLookPick(level, done) {
    return mh('div.muWBtns.muLooks', {}, ...[['deck', 'Platine vinyle', 'Le disque sur son socle, avec le bras'], ['sleeve', 'Pochette et disque', 'Sans socle : le disque sort de sa pochette'], ['disc', 'Disque seul', 'Sans socle ni pochette'], ['cover', 'Pochette seule', 'Sans disque']].map(([k, name, note]) => k === 'deck' && level < MU_DECK_LV
      ? mh('button.muBtn.locked', {title: note, text: name + ' · niv. ' + MU_DECK_LV, onclick: () => muStatus('Platine : niveau ' + MU_DECK_LV + '.', T.WARN)})
      : mh('button.muBtn' + (muLook() === k ? '.accent.on' : ''), {title: note, text: name, onclick: () => { mu.settings.look = k; mu.settings.vinyl = k !== 'cover'; muTriedLook(); done(); }})));
  }
  function muVisPick(level) {  // chaque style bouge dans son aperçu, avec la musique en cours ou une fausse
    const cur = muVisStyle(), box = mh('div.muVisPick', {}, ...Object.entries(MU_VIS_LIST).map(([k, [name, note, lv]]) => {
      const no = level < lv; return mh('button.muVisB' + (k === cur ? '.on' : '') + (no ? '.locked' : ''), {title: note, onclick: e => {
        if (no) return muStatus(`Visualiseur « ${name} » : niveau ${lv}.`, T.WARN);
        Object.assign(mu.settings, {vis: k, visualizer: true}); mp.supAt = -1e9; muSave(); muTriedLook(); muApplySettingsUi(); muWidget(); for (const x of box.children) x.classList.toggle('on', x === e.currentTarget);
      }}, mh('span.pv', {}, mh('canvas')), mh('b', {text: name}), ...(no ? [mh('em', {text: 'Niv. ' + lv})] : []));
    }));
    const loop = now => { if (!box.isConnected) { if (loop.on) return; } else { loop.on = 1; loop.n = ((loop.n || 0) + 1) % 3; if (box.offsetWidth) for (const [i, k] of Object.keys(MU_VIS_LIST).entries()) { if (i % 3 !== loop.n) continue; const cv = box.children[i].querySelector('canvas'); muVis(cv, 42, now, k, true); } } requestAnimationFrame(loop); };
    requestAnimationFrame(loop); return box;
  }
  let muOptTab = 'look';
  function muOptions() {
    const st = mu.settings, w = muWindow('Options', 780), b = w.body, lv = muLevel();
    const apply = () => { muSave(); if (st.deluxe) muTriedLook(); muApplySettingsUi(); muRefresh(); muSetCover(mp.cur); muDrawProgress(true); muPresence(true); };  // chaque réglage s'enregistre dès qu'il change
    const check = (label, key, hint) => { const c = mh('input', {type: 'checkbox', checked: !!st[key], onchange: () => { st[key] = c.checked; apply(); }}); return mh('label.muCheck', {}, c, mh('span', {}, label, ...(hint ? [mh('small', {text: hint})] : []))); };
    b.append(muH('OPTIONS'));
    // des onglets : Apparence, Son, Raccourcis, Plus (l'onglet ouvert reste le même quand la fenêtre se rouvre, après un changement de thème)
    const TABS = [['look', 'Apparence'], ['sound', 'Son'], ['keys', 'Raccourcis'], ['more', 'Plus']], pane = {}, nav = mh('div.muOptNav'), panes = mh('div.muOptPanes');
    for (const [k, label] of TABS) {
      pane[k] = mh('div.muOptPane'); if (k === 'sound' || k === 'keys') continue; pane[k].hidden = k !== muOptTab; panes.append(pane[k]);
      nav.append(mh('button.muOptTab' + (k === muOptTab ? '.on' : ''), {text: label, onclick: e => { muOptTab = k; for (const [x] of TABS) pane[x].hidden = x !== k; for (const t of nav.children) t.classList.toggle('on', t === e.currentTarget); panes.parentElement.parentElement.scrollTop = 0; }}));
    }
    b.append(mh('div.muOpt', {}, nav, panes));
    const lookTop = mh('div'); pane.look.append(lookTop);
    const dateNow = st.dateAdded ? 'add' : st.releaseDate ? 'rel' : '';
    const dateSel = mh('select.muSelect', {onchange: () => { st.dateAdded = dateSel.value === 'add'; st.releaseDate = dateSel.value === 'rel'; apply(); }}, ...[['', 'Aucune'], ['add', 'Date d\'ajout'], ['rel', 'Date de sortie']].map(([v, t]) => mh('option', {value: v, text: t, selected: v === dateNow})));
    st.ambiance ??= true;  // les réglages d'avant la 2.4.2 n'ont pas cette clé : l'ambiance est là par défaut
    pane.look.append(muSec('AFFICHAGE'), check('Ambiance animée du thème', 'ambiance', 'Étoiles, pétales, neige, bulles… qui bougent avec les basses'), check('Ambiance sur le widget', 'ambMini', 'La scène du thème aussi derrière le widget de l’accueil'),
      ...(lv.level >= MU_LUX_LV ? [check('Interface Deluxe', 'deluxe', 'NeoMusic en noir et or, avec une plus grande platine')] : []),
      check('Mur de pochettes', 'gallery', 'Une grille de pochettes au lieu de la liste'),
      mh('div.muWBtns', {}, mh('span', {text: 'Date dans la liste'}), dateSel), muSec('VISUALISEUR'), check('Visualiseur audio', 'visualizer'), muVisPick(lv.level), muSec('LECTEUR'), muLookPick(lv.level, () => { apply(); w.close(); muOptions(); }), ...(muLook() === 'deck' ? [muDeckPick(lv.level)] : []));
    pane.sound.append(muSec('LECTURE'), check('Même volume pour tous les morceaux', 'replaygain', 'ReplayGain : les morceaux trop forts ou trop faibles sont rééquilibrés'));

    // equaliser: 10 bands; moving one switches to "Custom" on save, picking a profile only previews it
    const base = (st.equalizer === 'Custom' ? st.eqBands : MU_PRESETS[st.equalizer] || MU_PRESETS.Normal).slice();
    const sliders = MU_BANDS.map((f, i) => { const v = mh('span', {text: (+base[i]).toFixed(1)}), r = mh('input', {type: 'range', min: -12, max: 12, step: .5, value: base[i], oninput: () => { v.textContent = (+r.value).toFixed(1); eqSave(); }}); return {r, v, col: mh('div.muBand', {}, v, r, mh('b', {text: f >= 1000 ? f / 1000 + 'k' : String(f)}))}; });
    const preset = mh('select.muSelect', {}, ...Object.keys(MU_PRESETS).map(k => mh('option', {value: k, text: k, selected: k === st.equalizer})));
    preset.onchange = () => { const g = preset.value === 'Custom' ? st.eqBands : MU_PRESETS[preset.value]; sliders.forEach((s, i) => { s.r.value = g[i]; s.v.textContent = (+g[i]).toFixed(1); }); st.equalizer = preset.value; muSave(); muApplySettingsUi(); };
    const eqSave = () => { st.eqBands = sliders.map(s => +s.r.value); st.equalizer = preset.value = 'Custom'; muSave(); muApplySettingsUi(); };
    pane.sound.append(muSec('ÉGALISEUR'), muNote('Chaque bande en dB. En déplacer une passe le profil en « Custom ».'),
      mh('div.muBands', {}, ...sliders.map(s => s.col)),
      mh('div.muWBtns', {}, muButton('Réinitialiser', () => { sliders.forEach(s => { s.r.value = 0; s.v.textContent = '0.0'; }); eqSave(); }), mh('span.muWNote', {text: 'ou profil prédéfini :'}), preset));
    const limiter = check('Limiteur', 'limiter', 'Évite que le son sature à fort volume'), bal = mh('input.muRange', {type: 'range', min: -1, max: 1, step: .05, value: st.balance, oninput: () => { st.balance = Math.round(+bal.value * 100) / 100; muSave(); muApplySettingsUi(); }});
    const crak = mh('input.muRange', {type: 'range', min: 0, max: 100, step: 5, value: st.crackle ?? 50, style: {'--v': (st.crackle ?? 50) + '%'}, oninput: () => { st.crackle = +crak.value; crak.style.setProperty('--v', crak.value + '%'); muVinylVol(); muSave(); }}), vin = check('Sons de vinyle', 'vinylSound', 'Le bras qui se pose et se lève, et le craquement du disque : de vrais enregistrements');
    vin.addEventListener('change', () => { if (muAudio) muNeedle(); }); pane.sound.append(muSec('VINYLE'), vin, mh('div.muWBtns', {}, mh('span', {text: 'Craquement'}), crak));
    pane.sound.append(muSec('AUDIO'), limiter, mh('span.muSmall', {text: 'BALANCE GAUCHE / DROITE'}), mh('div.muWBtns', {}, mh('span', {text: 'G'}), bal, mh('span', {text: 'D'}), muButton('Réinitialiser', () => { bal.value = 0; bal.oninput(); })));
    const soon = muGifts().filter(([l]) => l > lv.level);
    pane.look.append(muSec('NIVEAU ' + lv.level), muNote(Math.floor((+mu.stats.seconds || 0) / 60) + ' min d\'écoute' + (soon.length ? ' · prochain cadeau au niveau ' + soon[0][0] : ' · tout est débloqué')), mh('div.muLevel', {}, mh('i', {style: {width: Math.max(1, lv.progress * 100) + '%'}})),
      ...(soon.length ? [mh('div.muSoon', {}, ...soon.slice(0, 6).map(([l, t]) => mh('div', {}, mh('b', {text: 'Niv. ' + l}), mh('span', {text: t}))))] : []));
    const muThemePv = [], drawPv = () => { const p = muThemePv.shift(); if (!p || !p[0].isConnected) return; muAmbStill(p[0], p[1], p[2]); requestAnimationFrame(drawPv); };  // une vignette par image, pour ne pas figer la fenêtre
    requestAnimationFrame(drawPv);
    lookTop.append(muSec('THÈME'), mh('div.muThemes', {}, ...Object.entries(MU_THEMES).map(([name, c]) => {
      const need = MU_THEME_LEVEL[name], locked = need && lv.level < need;
      const bar = (col, w) => mh('u', {style: {background: col, width: w || ''}});
      const pv = () => { const cv = mh('canvas'); muThemePv.push([cv, name, c]); return mh('div.pv', {style: {background: c.BG}}, cv, mh('i.sd', {style: {background: c.SIDEBAR}}, bar(c.ACCENT), bar(c.SUBTEXT), bar(c.SUBTEXT)), mh('i.dk', {style: {background: c.CARD, borderColor: c.BORDER}}, bar(c.TEXT, '60%'), bar(c.ACCENT))); };
      if (locked) { const p = pv(); p.append(mh('span.lk', {html: muLock(18)})); return mh('button.muTh.locked', {style: {background: c.CARD, color: c.SUBTEXT, borderColor: c.BORDER}, title: `Thème « ${name} » : niveau ${need}`, onclick: () => muStatus(`Thème « ${name} » débloqué au niveau ${need}.`, T.WARN)}, p, mh('div.nm', {style: {background: c.CARD}}, mh('b', {text: name}), mh('em', {text: 'Niv. ' + need}))); }
      return mh('button.muTh' + (name === st.theme ? '.on' : ''), {style: {background: c.CARD, color: c.TEXT, borderColor: name === st.theme ? c.ACCENT : c.BORDER, boxShadow: name === st.theme ? '0 0 0 2px ' + c.ACCENT : ''}, title: name, onclick: () => { if (name === st.theme) return; st.theme = name; muApplyTheme(); muSave(); muUnlock('customizer'); muTriedLook(); w.close(); muOptions(); muDrawProgress(true); }}, pv(), mh('div.nm', {style: {background: c.CARD}}, mh('b', {text: (name === st.theme ? '✓ ' : '') + name}), mh('span', {}, bar(c.ACCENT), bar(c.ACCENT_2), bar(c.HEART)))); 
    })), muSec('POLICE'), mh('div.muWBtns', {}, ...[['', 'Celle du thème'], ...Object.entries(MU_FONTS).map(([k, f]) => [k, f[0]])].map(([k, label]) =>
      mh('button.muBtn' + ((st.font || '') === k ? '.accent.on' : ''), {text: label, style: {fontFamily: k ? MU_FONTS[k][1] : ''}, onclick: () => { st.font = k; muApplyTheme(); apply(); w.close(); muOptions(); }}))));
    // shortcuts: click a field then press the combination (Échap cancels, Retour arrière / Suppr clears)
    const captured = {}, keysSave = (key, old) => {
      const vals = Object.values(captured).filter(Boolean);
      if (new Set(vals).size !== vals.length) { captured[key] = old; return muNotify('warning', 'Options', 'Ce raccourci sert déjà.'); }
      st.shortcuts = {...captured}; muSave(); muHotkeys();
    };
    pane.keys.append(muSec('RACCOURCIS CLAVIER'), muNote('Clique sur un champ puis tape la combinaison : avec Ctrl, Alt ou Shift, ou une touche F1 à F12 seule. Échap annule, Suppr retire le raccourci. Ils marchent partout dans Windows, même NeoDex derrière.'));
    for (const [key, label, , def] of MU_SHORTCUTS) {
      captured[key] = key in st.shortcuts ? st.shortcuts[key] : def;
      const f = mh('input.muKeyIn', {readonly: true, value: captured[key] || 'Aucun'});
      f.onkeydown = e => {
        e.preventDefault(); e.stopPropagation();
        if (e.key === 'Escape') return f.blur();
        if (e.key === 'Backspace' || e.key === 'Delete') { const old = captured[key]; captured[key] = ''; keysSave(key, old); return f.blur(); }
        if (['Control', 'Alt', 'Shift', 'Meta'].includes(e.key)) return;
        const k = {' ': 'Space', ArrowLeft: 'Left', ArrowRight: 'Right', ArrowUp: 'Up', ArrowDown: 'Down'}[e.key] || (e.key.length === 1 ? e.key.toUpperCase() : e.key);
        const combo = (e.ctrlKey ? 'Ctrl+' : '') + (e.altKey ? 'Alt+' : '') + (e.shiftKey ? 'Shift+' : '') + k;
        if (!/^F\d{1,2}$/.test(k) && !/(Ctrl|Alt|Shift)\+/.test(combo)) return muStatus('Un raccourci doit inclure Ctrl, Alt ou Shift', T.WARN);
        const old = captured[key]; captured[key] = combo; keysSave(key, old); f.blur();
      };
      f.onfocus = () => f.value = '…'; f.onblur = () => f.value = captured[key] || 'Aucun';
      pane.keys.append(mh('div.muKeyRow', {}, mh('span', {text: label}), f));
    }
    mh('div').append(muSec('DISCORD'), check('Montrer le morceau en cours dans mon statut Discord', 'discord', 'Avec le temps restant, ta playlist et la place du morceau ; « En pause » pendant 10 min quand tu mets en pause. L\'appli Discord ouverte sur ce PC suffit : ni compte ni mot de passe.'));
    pane.more.append(muSec('TÉLÉPHONE LENT'), check('Sans pochettes', 'noImages', 'Masque les pochettes partout : l\'appli est plus légère'));
    mh('div').append(muSec('ENTRETIEN'), muNote('Pour trouver un problème : les musiques abîmées ou manquantes, le journal des erreurs, et ce que NeoMusic prend sur le disque.'), mh('div.muWBtns', {}, muButton('Vérifier la bibliothèque', () => muLibraryCheck()), muButton('Voir les logs', () => muLogs()), muButton('Poids sur le disque', () => muStorage())));
    const qrPl = mh('select.muSelect', {}, ...mu.playlists.filter(p => p.tracks.length).map(p => mh('option', {value: p.name, text: p.name, selected: p.name === mp.pl})));
    pane.more.append(muSec('EXPORTER EN QR CODE'), muNote('Les musiques d\'une playlist dans un QR code (plusieurs au-delà de 250 musiques). Un téléphone la récupère avec « Scanner un QR code ».'),
      qrPl.options.length ? mh('div.muWBtns', {}, qrPl, muButton('Afficher le QR code', () => muQrExport(qrPl.value), 'accent')) : muNote('Aucune playlist n\'a encore de musiques.'));
    b.append(mh('div.muWEnd', {}, mh('span.muWNote', {text: 'Chaque réglage s\'enregistre tout seul.'}), muButton('Fermer', w.close, 'accent')));
  }

  // ---- ce que NeoDex doit savoir de ce plugin ----
  host.hooks({ onTabChange: () => muMiniSync(), onClose: () => { if (muAudio && !muAudio.paused) muPause(); }, audio: () => muAudio ? { audible: !muAudio.paused && !muAudio.muted, muted: muAudio.muted } : null, mute: on => { if (muAudio) muAudio.muted = on; }, playing: () => !!muAudio && !muAudio.paused && !muAudio.muted });  // son de l'onglet, mini-lecteur, fermeture de l'onglet, NeoMe qui danse
  ctx.commands?.on('toggle', () => muToggle());  // les boutons du widget de l'accueil
  ctx.commands?.on('next', () => muNext());
  ctx.commands?.on('prev', () => muPrev());
  ctx.commands?.on('fav', () => { if (mp.cur) { muToggleFav(); muWidget(); } });
  ctx.commands?.on('volup', () => { muSetVolume(mu.settings.volume + .05); muMiniPaint(); muWidget(); });
  ctx.commands?.on('voldown', () => { muSetVolume(mu.settings.volume - .05); muMiniPaint(); muWidget(); });
  view.__mu = {get mu() { return mu; }, theme: () => muApplyTheme(), get mp() { return mp; }, get audio() { return muAudio; }, get son() { return {muCtx, muNodes, muSpec}; }, open: {import: muImportDialog, search: muSearchDialog, options: muOptions, mini: muMiniForm, artist: muArtistPage, album: muAlbumPage}};  // pour les tests
  // ---- fin ----
  ctx.onOpen(() => { muOpen(); });
  ctx.onClose(() => { try { muAudio?.pause(); } catch {} document.querySelectorAll('.muMini').forEach(e => e.remove()); document.getElementById('muStyle')?.remove(); });
}
