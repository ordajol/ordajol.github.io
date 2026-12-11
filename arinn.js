/* Arineldurinn á smásögusíðunni – YouTube-myndband í bakgrunni ásamt arinhljóði.
   Myndbandið fer af stað strax á forsíðunni, hljóðlaust og falið, svo eldurinn logi þegar síðan er opnuð.
   Ljósmynd af sama eldi sést ef myndbandið er ekki tilbúið (eða næst ekki).
   Jólatónlistin þagnar á meðan; ef kveikt er á henni þagnar arinninn í staðinn. */
(() => {
"use strict";
const MYNDBAND = "CIj-ZDSjZ2E", BYRJUN = 60, STYRKUR = 70, LYKILL = "ordajol-arinhljod";
const rot = document.documentElement, arinn = document.querySelector(".arinn"), takki = document.getElementById("eldhljod");
if (!arinn || !takki) return;
const kyrrt = matchMedia("(prefers-reduced-motion:reduce)").matches;
let kassi = null, spilari = null, tilbuinn = false, bid = 0, hljodbid = 0, hafnad = 0, kveikt = true, tonlist = false, inni = false;
try { kveikt = localStorage.getItem(LYKILL) !== "af"; } catch {}
const opin = () => rot.dataset.sida === "smasaga" && (!rot.classList.contains("heima") || rot.classList.contains("opnar"));
const heima = () => rot.classList.contains("heima");
const snert = () => navigator.userActivation?.hasBeenActive ?? true;

/* ---------- Hljóðið ---------- */
function hljod() {
  if (!tilbuinn) return;
  if (inni && kveikt && !tonlist && snert() && hafnad < 3) { spilari.setVolume(STYRKUR); spilari.unMute(); }
  else spilari.mute();
}
function synaTakka() {
  const a = kveikt && !tonlist;
  takki.classList.toggle("af", !a);
  takki.title = a ? "Slökkva á arinhljóði" : "Kveikja á arinhljóði";
  takki.setAttribute("aria-label", takki.title);
}
takki.addEventListener("click", e => {
  e.stopPropagation();
  const a = kveikt && !tonlist;
  kveikt = !a; hafnad = 0;
  try { localStorage.setItem(LYKILL, kveikt ? "a" : "af"); } catch {}
  if (kveikt) window.tonlistin?.hle();
  synaTakka(); hljod();
  if (tilbuinn) spilari.playVideo();
});
document.addEventListener("tonlist", e => { tonlist = e.detail; synaTakka(); hljod(); });
// Vafrar leyfa hljóð ekki fyrr en snert er – þá er reynt aftur við næstu snertingu.
document.addEventListener("click", () => { if (tilbuinn && opin() && kveikt && !tonlist && spilari.isMuted()) { hljod(); spilari.playVideo(); } });

/* ---------- Myndbandið ---------- */
function setja() {
  if (kassi) return;
  kassi = document.createElement("div"); kassi.className = "eldmynd"; kassi.inert = true;
  const stadur = kassi.appendChild(document.createElement("div"));
  arinn.append(kassi);
  tengja(kassi, stadur, 0);
}
function tengja(k, stadur, reynt) {
  if (k !== kassi) return;
  if (!window.YT?.Player) { if (reynt < 60) setTimeout(tengja, 500, k, stadur, reynt + 1); return; }
  const fela = () => { clearTimeout(bid); bid = 0; k.classList.remove("synd"); };
  spilari = new YT.Player(stadur, {
    width: "100%", height: "100%", videoId: MYNDBAND, host: "https://www.youtube-nocookie.com",
    playerVars: { autoplay: 1, mute: 1, controls: 0, disablekb: 1, playsinline: 1, rel: 0, fs: 0, iv_load_policy: 3, start: BYRJUN, origin: location.origin },
    events: {
      onReady: e => { if (k !== kassi) return; tilbuinn = true; e.target.mute(); e.target.playVideo(); },
      onStateChange: e => {
        if (k !== kassi) return;
        if (e.data === 1) {
          // Beðið aðeins svo titillinn og takkarnir hjá YouTube séu horfnir þegar myndin birtist
          if (!bid && !kyrrt) bid = setTimeout(() => k.classList.add("synd"), 3500);
          clearTimeout(hljodbid); hljodbid = setTimeout(hljod, 300);
        }
        else if (e.data === 0) { fela(); e.target.seekTo(BYRJUN); e.target.playVideo(); }
        else if (e.data === 2) {
          // Vafrinn stöðvaði myndina af því að hljóðið var ekki leyft: haldið áfram hljóðlaust
          if (!document.hidden && hafnad < 6) { hafnad++; e.target.mute(); e.target.playVideo(); }
          else fela();
        }
        else if (e.data === 5 || e.data === -1) fela();
      },
      onError: fela,
    },
  });
}
function taka() {
  if (!kassi) return;
  clearTimeout(bid); clearTimeout(hljodbid); bid = 0; tilbuinn = false;
  try { spilari?.destroy(); } catch {}
  kassi.remove(); kassi = spilari = null;
}
function athuga() {
  const o = opin();
  if (o || heima()) setja(); else taka();
  kassi?.classList.toggle("inni", o);
  if (o === inni) return;
  inni = o; hafnad = 0;
  if (o) window.tonlistin?.hle(); else window.tonlistin?.afram();
  synaTakka(); hljod();
  if (o && tilbuinn) spilari.playVideo();
}
new MutationObserver(athuga).observe(rot, { attributes: true, attributeFilter: ["data-sida", "class"] });
document.addEventListener("visibilitychange", () => { if (tilbuinn) document.hidden ? spilari.pauseVideo() : spilari.playVideo(); });
athuga();
})();
