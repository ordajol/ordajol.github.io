/* Tónlistin – hér þarftu ekki að breyta neinu (lögin eru í efni/tonlist.js). */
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
let n = 0, kveikt = false, geymt = false, spilari = null, tilbuinn = false, villur = 0;

/* ---------- Spilarinn ---------- */
const stadur = ny("div", {});
document.body.append(ny("div", { className: "ytfalinn", inert: true }, stadur));
window.onYouTubeIframeAPIReady = () => {
  spilari = new YT.Player(stadur, {
    width: 200, height: 200, videoId: login[0].id, host: "https://www.youtube-nocookie.com",
    playerVars: { playsinline: 1, controls: 0, disablekb: 1, rel: 0, origin: location.origin },
    events: {
      onReady: () => { tilbuinn = true; if (kveikt) hlada(n); },
      onStateChange: e => {
        if (e.data === 1) { villur = 0; if (!kveikt) spilari.pauseVideo(); }
        if (e.data === 0) hlada(n + 1);
      },
      onError: () => { if (++villur < login.length) hlada(n + 1); else pasa(); },
    },
  });
};
document.head.append(ny("script", { src: "https://www.youtube.com/iframe_api", async: true }));
function hlada(i) {
  n = (i + login.length) % login.length;
  if (tilbuinn) { if (kveikt) spilari.loadVideoById(login[n].id); else spilari.cueVideoById(login[n].id); }
  syna();
}
function spila() { kveikt = true; if (tilbuinn) spilari.playVideo(); syna(); }
function pasa() { kveikt = false; if (tilbuinn) spilari.pauseVideo(); syna(); }
function velja(i) { kveikt = true; muna("a"); villur = 0; hlada(i); }
// Sumir símar leyfa hljóð ekki fyrr en snert er – þá er reynt aftur við næstu snertingu.
document.addEventListener("click", e => { if (!e.target.closest?.(".stika, .lagalisti") && kveikt && tilbuinn && ![1, 3].includes(spilari.getPlayerState())) spilari.playVideo(); });
document.addEventListener("visibilitychange", () => { if (kveikt && tilbuinn) document.hidden ? spilari.pauseVideo() : spilari.playVideo(); });

/* ---------- Stikan neðst og lagalistinn ---------- */
const mynd = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const SPILA = mynd('<path d="M7 4l13 8-13 8z"/>'), PASA = mynd('<path d="M8 5v14M16 5v14" stroke-width="4"/>');
const takki = (heiti, klasi, innihald, gera) => {
  const b = ny("button", { type: "button", className: klasi, innerHTML: innihald, title: heiti });
  b.setAttribute("aria-label", heiti); b.addEventListener("click", gera); return b;
};
const heiti = ny("b", {}), hver = ny("small", {}), texti = ny("span", {}, heiti, hver);
const listatakki = takki("Lagalisti", "stikalag", mynd('<path d="M4 6h16M4 12h16M4 18h10" fill="none"/>'), () => opna(listi.hidden));
listatakki.append(texti); listatakki.setAttribute("aria-expanded", "false");
const fyrra = takki("Fyrra lag", "", mynd('<path d="M19 5L9 12l10 7zM5 5v14"/>'), () => velja(n - 1));
const spilatakki = takki("Spila", "stikaspila", SPILA, () => { geymt = false; if (kveikt) { pasa(); muna("af"); } else { spila(); muna("a"); } });
const naesta = takki("Næsta lag", "", mynd('<path d="M5 5l10 7-10 7zM19 5v14"/>'), () => velja(n + 1));
const stika = ny("section", { className: "stika" }, listatakki, fyrra, spilatakki, naesta);
stika.setAttribute("aria-label", "Jólatónlist");
const rod = login.map((l, i) => { l.b = ny("button", { type: "button", textContent: l.nafn }); l.b.addEventListener("click", () => velja(i)); return ny("li", {}, l.b); });
const listi = ny("div", { className: "lagalisti", hidden: true }, ny("h3", { textContent: "Lagalisti" }), ny("ul", {}, ...rod));
document.body.append(listi, stika);
function opna(ja) { listi.hidden = !ja; listatakki.setAttribute("aria-expanded", ja); if (ja) login[n].b.scrollIntoView({ block: "nearest" }); }
document.addEventListener("click", e => { if (!listi.hidden && !e.target.closest?.(".stika, .lagalisti")) opna(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !listi.hidden) { opna(false); listatakki.focus(); } });
// Arinhljóðið á smásögusíðunni (arineldur.js) stöðvar tónlistina og setur hana aftur af stað
window.tonlistin = {
  hle() { if (kveikt) { pasa(); geymt = true; } },
  afram() { if (geymt && !kveikt) spila(); geymt = false; },
};
function syna() {
  document.dispatchEvent(new CustomEvent("tonlist", { detail: kveikt }));
  const [lag, ...fl] = login[n].nafn.split(/\s+[–-]\s+/);
  heiti.textContent = lag; hver.textContent = fl.join(" – ");
  listatakki.setAttribute("aria-label", "Lagalisti. Lag: " + login[n].nafn);
  spilatakki.innerHTML = kveikt ? PASA : SPILA;
  spilatakki.title = kveikt ? "Pása" : "Spila"; spilatakki.setAttribute("aria-label", spilatakki.title);
  login.forEach((l, i) => { l.b.classList.toggle("valid", i === n); if (i === n) l.b.setAttribute("aria-current", "true"); else l.b.removeAttribute("aria-current"); });
}
syna();
if (typeof TONLIST_BYRJAR_SJALF === "undefined" || TONLIST_BYRJAR_SJALF)
  document.querySelectorAll("[data-fara]").forEach(b => b.addEventListener("click", () => { if (vilji !== "af" && !kveikt && b.dataset.fara !== "smasaga") spila(); }));
})();
