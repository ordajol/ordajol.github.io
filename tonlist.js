/* Tónlistin – hér þarftu ekki að breyta neinu (lögin eru í tonlist-efni.js). */
(() => {
"use strict";
const rot = document.documentElement, LYKILL = "ordajol-tonlist";
const ny = (tag, eig = {}, ...born) => { const e = Object.assign(document.createElement(tag), eig); e.append(...born); return e; };
let vilji = null;
try { vilji = localStorage.getItem(LYKILL); } catch {}
const muna = v => { vilji = v; try { localStorage.setItem(LYKILL, v); } catch {} };

/* ---------- Spiladósin: gömul jólalög sem eru laus undan höfundarrétti ---------- */
// nóta:lengd, t.d. G4:3. Talan á undan laginu segir hve margar lengdir eru á sekúndu.
const heims = "G4:3 A4:1 G4:2 E4:6 ", ljos = "C5:3 A#4:1 A4:2 G4:2 F4:2 G4:2 A4:2 F4:2 ", gren = "C4:4 F4:3 F4:1 F4:4 G4:4 A4:3 A4:1 A4:6 A4:2 G4:2 A4:2 A#4:4 E4:4 G4:4 F4:4 ";
const skreyt = ljos + "G4:1 A4:1 A#4:1 G4:1 A4:3 G4:1 F4:2 E4:2 F4:4 ";
const klukk = "E5:2 E5:2 E5:4 E5:2 E5:2 E5:4 E5:2 G5:2 C5:3 D5:1 E5:8 F5:2 F5:2 F5:3 F5:1 F5:2 E5:2 E5:2 E5:1 E5:1 ";
const SPILADOS = [
  ["Heims um ból", 3.1, heims + heims + "D5:4 D5:2 B4:6 C5:4 C5:2 G4:6 " + "A4:4 A4:2 C5:3 B4:1 A4:2 G4:3 A4:1 G4:2 E4:6 ".repeat(2) + "D5:4 D5:2 F5:3 D5:1 B4:2 C5:6 E5:6 C5:2 G4:2 E4:2 G4:3 F4:1 D4:2 C4:12"],
  ["Klukknahreim", 5.6, klukk + "E5:2 D5:2 D5:2 E5:2 D5:4 G5:4 " + klukk + "G5:2 G5:2 F5:2 D5:2 C5:8"],
  ["Frá ljósanna hásal", 4, "G4:2 G4:4 D4:2 G4:2 A4:4 D4:4 B4:2 A4:2 B4:2 C5:2 B4:4 A4:2 G4:2 G4:4 F#4:2 E4:2 F#4:2 G4:2 A4:2 B4:2 F#4:4 E4:3 D4:1 D4:8 D5:4 C5:2 B4:2 C5:4 B4:4 A4:2 B4:2 G4:2 A4:2 F#4:3 E4:1 D4:2 G4:2 G4:2 F#4:2 G4:2 A4:2 G4:4 D4:2 B4:2 B4:2 A4:2 B4:2 C5:2 B4:4 A4:2 B4:2 C5:2 B4:2 A4:2 G4:2 F#4:4 G4:2 C5:2 B4:4 A4:3 G4:1 G4:6"],
  ["Skreytum hús", 5.2, skreyt + skreyt + "G4:3 A4:1 A#4:2 G4:2 A4:3 A#4:1 C5:2 G4:2 A4:1 B4:1 C5:2 D5:1 E5:1 F5:2 E5:2 D5:2 C5:4 " + ljos + "D5:1 D5:1 D5:1 D5:1 C5:3 A#4:1 A4:2 G4:2 F4:4"],
  ["Ó, grenitré", 6, gren + "-:2 C5:2 C5:2 A4:2 D5:6 C5:2 C5:2 A#4:2 A#4:6 A#4:2 A#4:2 G4:2 C5:6 A#4:2 A#4:2 A4:2 A4:4 " + gren],
].map(([nafn, hradi, n]) => ({ nafn, hradi, notur: n.trim().split(/\s+/).map(x => { const [t, l] = x.split(":"); return [t, +l]; }) }));
const HALFTONN = { C: 0, "C#": 1, D: 2, "D#": 3, E: 4, F: 5, "F#": 6, G: 7, "G#": 8, A: 9, "A#": 10, B: 11 };
const tidni = t => 440 * 2 ** ((HALFTONN[t.slice(0, -1)] + (+t.slice(-1) + 1) * 12 - 69) / 12);
let ac, ut, spilar = false, lag = 0, i = 0, naest = 0, tif;
function setjaUpp() {
  ac = new (window.AudioContext || window.webkitAudioContext)();
  ut = ac.createGain(); ut.gain.value = .5; ut.connect(ac.destination);
  const bid = ac.createDelay(1), aftur = ac.createGain(), blaut = ac.createGain(); // smá bergmál
  bid.delayTime.value = .29; aftur.gain.value = .3; blaut.gain.value = .28;
  ut.connect(bid); bid.connect(aftur); aftur.connect(bid); bid.connect(blaut); blaut.connect(ac.destination);
}
function tonn(f, t, styrkur, lengd) {
  const o = ac.createOscillator(), g = ac.createGain();
  o.frequency.value = f; o.connect(g); g.connect(ut);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(styrkur, t + .006);
  g.gain.exponentialRampToValueAtTime(.0005, t + lengd);
  o.start(t); o.stop(t + lengd + .02);
}
function skrifaFram() {
  while (naest < ac.currentTime + 1.6) {
    const l = SPILADOS[lag], [t, n] = l.notur[i], sek = n / l.hradi;
    if (t !== "-") {
      const f = tidni(t) * 2;
      tonn(f, naest, .16, 1.7); tonn(f * 3, naest, .03, .5); tonn(f / 2, naest, .05, 1.4);
    }
    naest += sek;
    if (++i >= l.notur.length) { i = 0; naest += 2; lag = (lag + 1) % SPILADOS.length; }
  }
}
function dosByrjar() {
  stodvaYt();
  if (!ac) setjaUpp();
  ac.resume(); if (spilar) return;
  spilar = true; naest = ac.currentTime + .15;
  ut.gain.cancelScheduledValues(0); ut.gain.value = .5;
  skrifaFram(); tif = setInterval(skrifaFram, 400); syna();
}
function dosHaettir() {
  if (!spilar) return;
  spilar = false; clearInterval(tif);
  const gamalt = ut; gamalt.gain.setTargetAtTime(0, ac.currentTime, .06);
  const g = ac; setTimeout(() => g.close(), 500); ac = null; syna();
}
document.addEventListener("visibilitychange", () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });

/* ---------- Lögin af YouTube ---------- */
const login = (typeof TONLIST === "undefined" ? "" : TONLIST).split(/\r?\n/).map(l => {
  const m = l.match(/^\s*(.+?)\s*=\s*\S*?(?:v=|youtu\.be\/|embed\/)([\w-]{11})/);
  if (!m) return null;
  const [nafn, ...hver] = m[1].split(/\s+[–-]\s+/);
  return { nafn, hver: hver.join(" – "), id: m[2] };
}).filter(Boolean);
let yt = null;
function spilaYt(l) {
  dosHaettir(); yt = l;
  const n = login.indexOf(l), listi = [...login.slice(n), ...login.slice(0, n)].map(x => x.id).join(",");
  const f = ny("iframe", { title: `${l.nafn} á YouTube`, allow: "autoplay; encrypted-media", referrerPolicy: "strict-origin-when-cross-origin",
    src: `https://www.youtube-nocookie.com/embed/${l.id}?autoplay=1&playsinline=1&rel=0&loop=1&playlist=${listi}` });
  spilari.replaceChildren(f); syna();
}
function stodvaYt() { if (!yt) return; yt = null; spilari.replaceChildren(); syna(); }

/* ---------- Takkar og spjald ---------- */
const NOTA = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>`;
const takkar = ["notaheima", "notasida"].map(c => {
  const b = ny("button", { type: "button", className: "nota " + c, innerHTML: NOTA });
  b.setAttribute("aria-label", "Jólatónlist"); b.setAttribute("aria-expanded", "false");
  b.addEventListener("click", () => opna(spjald.hidden || spjald.classList.contains("litid"), b));
  return b;
});
document.getElementById("forsida").append(takkar[0]);
document.getElementById("sidutitill").after(takkar[1]);
const spilari = ny("div", { className: "ytspilari" });
const dos = ny("button", { type: "button", className: "dostakki" });
dos.addEventListener("click", () => { if (spilar) { dosHaettir(); muna("af"); } else { dosByrjar(); muna("a"); } });
const loka = ny("button", { type: "button", className: "tloka", textContent: "×" });
loka.setAttribute("aria-label", "Loka");
loka.addEventListener("click", () => { if (spjald.classList.contains("litid")) stodvaYt(); opna(false); });
const minnka = ny("button", { type: "button", className: "tminnka", textContent: "Fela listann" });
minnka.addEventListener("click", () => opna(spjald.classList.contains("litid")));
const listi = ny("ul", {}, ...login.map(l => {
  l.b = ny("button", { type: "button" }, ny("b", { textContent: l.nafn }), ny("span", { textContent: l.hver }));
  l.b.addEventListener("click", () => yt === l ? stodvaYt() : spilaYt(l));
  return ny("li", {}, l.b);
}));
const efni = ny("div", { className: "tefni" }, dos, ny("p", { className: "tskyring", textContent: login.length ? "Eða veldu íslenskt jólalag á YouTube:" : "" }), listi);
const spjald = ny("section", { className: "tonlist", hidden: true }, ny("div", { className: "thaus" }, ny("h3", { textContent: "Jólatónlist" }), minnka, loka), spilari, efni);
spjald.setAttribute("aria-label", "Jólatónlist");
spjald.addEventListener("keydown", e => { if (e.key === "Escape") opna(false); });
document.body.append(spjald);
let opnadi = null;
function opna(ja, b) {
  if (b) opnadi = b;
  if (ja) { spjald.hidden = false; spjald.classList.remove("litid"); if (b) dos.focus(); }
  else if (yt) spjald.classList.add("litid");        // spilarinn verður að sjást á meðan YouTube-lag spilast
  else { spjald.hidden = true; if (!b) opnadi?.focus(); }
  syna();
}
function syna() {
  rot.classList.toggle("ytopid", !!yt);
  const opid = !spjald.hidden && !spjald.classList.contains("litid");
  for (const b of takkar) { b.classList.toggle("spilar", spilar || !!yt); b.setAttribute("aria-expanded", opid); }
  dos.textContent = spilar ? "Slökkva á spiladós" : "Kveikja á spiladós";
  minnka.hidden = !yt; minnka.textContent = opid ? "Fela listann" : "Sýna listann";
  login.forEach(l => { l.b.classList.toggle("valid", l === yt); l.b.setAttribute("aria-pressed", l === yt); });
  if (!yt && spjald.classList.contains("litid")) { spjald.classList.remove("litid"); spjald.hidden = true; }
}
syna();
if (typeof TONLIST_BYRJAR_SJALF === "undefined" || TONLIST_BYRJAR_SJALF)
  document.querySelectorAll("[data-fara]").forEach(b => b.addEventListener("click", () => { if (vilji !== "af" && !spilar && !yt) dosByrjar(); }));
})();
