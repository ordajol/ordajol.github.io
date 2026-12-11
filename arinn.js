/* Arineldurinn á smásögusíðunni – YouTube-myndband spilað hljóðlaust í bakgrunni.
   Teiknaði arinninn sést þangað til myndbandið er farið af stað (og ef það næst ekki). */
(() => {
"use strict";
const MYNDBAND = "CIj-ZDSjZ2E", BYRJUN = 60;
const rot = document.documentElement, arinn = document.querySelector(".arinn");
if (!arinn || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
let kassi = null, spilari = null, bid = 0;
const opin = () => rot.dataset.sida === "smasaga" && !rot.classList.contains("heima");
function setja() {
  if (kassi || !opin()) return;
  kassi = document.createElement("div"); kassi.className = "eldmynd"; kassi.inert = true;
  const stadur = kassi.appendChild(document.createElement("div"));
  arinn.append(kassi);
  tengja(kassi, stadur, 0);
}
function tengja(k, stadur, reynt) {
  if (k !== kassi) return;
  if (!window.YT?.Player) { if (reynt < 60) setTimeout(tengja, 500, k, stadur, reynt + 1); return; }
  const fela = () => { clearTimeout(bid); k.classList.remove("synd"); };
  spilari = new YT.Player(stadur, {
    width: "100%", height: "100%", videoId: MYNDBAND, host: "https://www.youtube-nocookie.com",
    playerVars: { autoplay: 1, mute: 1, controls: 0, disablekb: 1, playsinline: 1, rel: 0, fs: 0, iv_load_policy: 3, start: BYRJUN, origin: location.origin },
    events: {
      onReady: e => { e.target.mute(); e.target.playVideo(); },
      onStateChange: e => {
        // Beðið aðeins svo titillinn og takkarnir hjá YouTube séu horfnir þegar myndin birtist
        if (e.data === 1) { clearTimeout(bid); bid = setTimeout(() => k.classList.add("synd"), 3500); }
        else if (e.data === 0) { fela(); e.target.seekTo(BYRJUN); e.target.playVideo(); }
        else if (e.data === 2 || e.data === 5 || e.data === -1) fela();
      },
      onError: fela,
    },
  });
}
function taka() {
  clearTimeout(bid);
  try { spilari?.destroy(); } catch {}
  kassi?.remove(); kassi = spilari = null;
}
const athuga = () => opin() ? setja() : taka();
new MutationObserver(athuga).observe(rot, { attributes: true, attributeFilter: ["data-sida", "class"] });
document.addEventListener("visibilitychange", () => { if (!document.hidden) try { spilari?.playVideo?.(); } catch {} });
athuga();
})();
