/* Tónlistin – hér þarftu ekki að breyta neinu (lögin eru í tonlist-efni.js). */
(() => {
"use strict";
const LYKILL = "ordajol-tonlist";
const ny = (tag, eig = {}, ...born) => { const e = Object.assign(document.createElement(tag), eig); e.append(...born); return e; };
let vilji = null;
try { vilji = localStorage.getItem(LYKILL); } catch {}
const muna = v => { vilji = v; try { localStorage.setItem(LYKILL, v); } catch {} };

/* ---------- Lögin, í nýrri röð í hvert skipti ---------- */
const login = (typeof TONLIST === "undefined" ? "" : TONLIST).split(/\r?\n/).map(l => {
  const m = l.match(/^\s*(.+?)\s*=\s*\S*?(?:v=|youtu\.be\/|embed\/)([\w-]{11})/);
  return m && { nafn: m[1], id: m[2] };
}).filter(Boolean);
for (let i = login.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [login[i], login[j]] = [login[j], login[i]]; }
if (!login.length) return;
let n = 0, kveikt = false, spilari = null, tilbuinn = false, villur = 0;

/* ---------- Spilarinn ---------- */
const stadur = ny("div", {});
document.body.append(ny("div", { className: "ytfalinn", inert: true }, stadur));
window.onYouTubeIframeAPIReady = () => {
  spilari = new YT.Player(stadur, {
    width: 200, height: 200, videoId: login[0].id, host: "https://www.youtube-nocookie.com",
    playerVars: { playsinline: 1, controls: 0, disablekb: 1, rel: 0, origin: location.origin },
    events: {
      onReady: () => { tilbuinn = true; if (kveikt) spilari.playVideo(); },
      onStateChange: e => {
        if (e.data === 1) { villur = 0; if (!kveikt) spilari.pauseVideo(); else kynna(); }
        if (e.data === 0) naesta();
      },
      onError: () => { if (++villur < login.length) naesta(); else slokkva(); },
    },
  });
};
document.head.append(ny("script", { src: "https://www.youtube.com/iframe_api", async: true }));
function naesta() {
  n = (n + 1) % login.length;
  if (kveikt) spilari.loadVideoById(login[n].id); else spilari.cueVideoById(login[n].id);
}
function kveikja() { kveikt = true; if (tilbuinn) spilari.playVideo(); syna(); }
function slokkva() { kveikt = false; if (tilbuinn) spilari.pauseVideo(); syna(); }
// Sumir símar leyfa hljóð ekki fyrr en snert er – þá er reynt aftur við næstu snertingu.
document.addEventListener("click", e => { const t = e.target.closest?.(".tonar"); if (!t && kveikt && tilbuinn && ![1, 3].includes(spilari.getPlayerState())) spilari.playVideo(); });
document.addEventListener("visibilitychange", () => { if (kveikt && tilbuinn) document.hidden ? spilari.pauseVideo() : spilari.playVideo(); });

/* ---------- Nótan kveikir og slekkur ---------- */
const NOTA = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/><path class="strik" d="M2.5 2.5l19 19"/></svg>`;
const takkar = ["notaheima", "notasida"].map(c => {
  const b = ny("button", { type: "button", className: "nota " + c, innerHTML: NOTA });
  b.setAttribute("aria-label", "Jólatónlist");
  b.addEventListener("click", () => { if (kveikt) { slokkva(); muna("af"); } else { kveikja(); muna("a"); } });
  return b;
});
const NAEST = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l10 7-10 7z"/><path d="M19 5v14"/></svg>`;
const naestu = takkar.map(() => {
  const b = ny("button", { type: "button", className: "naestalag", innerHTML: NAEST, title: "Næsta lag" });
  b.setAttribute("aria-label", "Næsta lag");
  b.addEventListener("click", () => { if (tilbuinn) naesta(); });
  return b;
});
const [heima, sida] = takkar.map((b, i) => ny("div", { className: ["tonar tonarheima", "tonar"][i] }, naestu[i], b));
document.getElementById("forsida").append(heima);
document.getElementById("sidutitill").after(sida);
const midi = ny("div", { className: "lagheiti" });
midi.setAttribute("aria-live", "polite");
document.body.append(midi);
let sidast = null, timi;
function kynna() {
  if (sidast === n) return;
  sidast = n; midi.textContent = "♪ " + login[n].nafn; midi.classList.add("ser");
  clearTimeout(timi); timi = setTimeout(() => midi.classList.remove("ser"), 4000);
}
function syna() {
  if (!kveikt) midi.classList.remove("ser");
  for (const b of naestu) b.hidden = !kveikt;
  for (const b of takkar) { b.classList.toggle("spilar", kveikt); b.setAttribute("aria-pressed", kveikt); b.title = kveikt ? "Slökkva á tónlist" : "Kveikja á tónlist"; }
}
syna();
if (typeof TONLIST_BYRJAR_SJALF === "undefined" || TONLIST_BYRJAR_SJALF)
  document.querySelectorAll("[data-fara]").forEach(b => b.addEventListener("click", () => { if (vilji !== "af" && !kveikt) kveikja(); }));
})();
