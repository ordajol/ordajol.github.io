/* Orðaleikurinn – hér þarftu ekki að breyta neinu (orðin eru í efni/ordla.js). */
(() => {
"use strict";
const $ = id => document.getElementById(id);
const LENGD = 5, TILRAUNIR = 6, LYKILL = "ordajol-ord";
const ordin = (typeof ORD === "undefined" ? "" : ORD).normalize("NFC").toLocaleLowerCase("is").split(/\s+/).filter(o => [...o].length === LENGD);
const skilabod = t => { $("ordsvar").textContent = t; };
if (!ordin.length) { skilabod("Engin orð fundust í skránni efni/ordla.js."); return; }

let l = null;
try { l = JSON.parse(localStorage.getItem(LYKILL)); } catch {}
if (!l || !ordin.includes(l.ord) || !Array.isArray(l.agisk)) l = { ord: "", agisk: [], buin: [], sigrar: 0, leikir: 0 };
const vista = () => { try { localStorage.setItem(LYKILL, JSON.stringify(l)); } catch {} };
function velja() {
  let eftir = ordin.filter(o => !l.buin.includes(o));
  if (!eftir.length) { l.buin = []; eftir = ordin; }
  l.ord = eftir[Math.floor(Math.random() * eftir.length)]; l.agisk = []; vista();
}
if (!l.ord) velja();

let nu = "", upptekinn = false;

// Listinn er geymdur þjappaður: fyrstu tveir stafirnir og svo þrír stafir fyrir hvert orð.
const leyfd = new Set(ordin);
if (typeof ORDALISTI !== "undefined") for (const [upphaf, rest] of Object.entries(ORDALISTI))
  for (let i = 0; i < rest.length; i += 3) leyfd.add(upphaf + rest.slice(i, i + 3));
const erOrd = o => typeof ORDALISTI === "undefined" || leyfd.has(o);
const rolegt = matchMedia("(prefers-reduced-motion: reduce)").matches;
const buid = () => l.agisk.includes(l.ord) || l.agisk.length >= TILRAUNIR;

function dæma(agisk) {
  const rett = [...l.ord], g = [...agisk], ut = Array(LENGD).fill("ekki");
  g.forEach((s, i) => { if (s === rett[i]) { ut[i] = "rettur"; rett[i] = null; } });
  g.forEach((s, i) => { if (ut[i] === "ekki" && rett.includes(s)) { ut[i] = "annar"; rett[rett.indexOf(s)] = null; } });
  return ut;
}
const LYSING = { rettur: "á réttum stað", annar: "er í orðinu en á öðrum stað", ekki: "er ekki í orðinu" };

const bord = $("ordbord"), reitir = [];
for (let i = 0; i < TILRAUNIR * LENGD; i++) { const r = document.createElement("div"); r.className = "reitur"; bord.append(r); reitir.push(r); }

const takkar = {};
for (const rod of ["áéíóúýö", "ertyuiopð", "asdfghjklæ", "+xvbnmþ-"]) {
  const d = document.createElement("div"); d.className = "lyklarod";
  for (const s of rod) {
    const b = document.createElement("button"); b.type = "button"; b.className = "lykill";
    if (s === "+") { b.textContent = "Giska"; b.classList.add("breidur"); b.addEventListener("click", giska); }
    else if (s === "-") { b.textContent = "⌫"; b.classList.add("breidur"); b.setAttribute("aria-label", "Eyða staf"); b.addEventListener("click", eyda); }
    else { b.textContent = s; takkar[s] = b; b.addEventListener("click", () => stafur(s)); }
    b.addEventListener("pointerdown", e => e.preventDefault());
    d.append(b);
  }
  $("lyklabord").append(d);
}

function mala(nyRod = -1) {
  reitir.forEach(r => { r.textContent = ""; r.className = "reitur"; r.removeAttribute("style"); });
  l.agisk.forEach((a, y) => {
    const d = dæma(a);
    [...a].forEach((s, x) => {
      const r = reitir[y * LENGD + x];
      r.textContent = s; r.classList.add(d[x]);
      if (y === nyRod) { r.classList.add("snua"); r.style.animationDelay = x * .14 + "s"; }
    });
  });
  if (!buid()) [...nu].forEach((s, x) => { const r = reitir[l.agisk.length * LENGD + x]; r.textContent = s; r.classList.add("skrifad"); });
  const best = {}, rodun = ["ekki", "annar", "rettur"];
  l.agisk.forEach(a => dæma(a).forEach((d, i) => { if (rodun.indexOf(d) > rodun.indexOf(best[a[i]])) best[a[i]] = d; }));
  for (const [s, b] of Object.entries(takkar)) {
    b.className = "lykill " + (best[s] || "");
    b.setAttribute("aria-label", s + (best[s] ? ", " + LYSING[best[s]] : ""));
  }
  $("nyttord").hidden = !buid();
  $("ordstada").textContent = l.leikir ? `Unnið ${l.sigrar} af ${l.leikir}` : "";
}
function stafur(s) { if (upptekinn || buid() || nu.length >= LENGD) return; nu += s; skilabod(""); mala(); }
function eyda() { if (upptekinn || buid()) return; nu = nu.slice(0, -1); mala(); }
function giska() {
  if (upptekinn || buid()) return;
  if (nu.length < LENGD) return skilabod("Orðið þarf að vera fimm stafir.");
  if (!erOrd(nu)) {
    $("ordsvar").classList.remove("bara-lesid");
    skilabod(`„${nu}“ er ekki í orðalistanum.`);
    for (let x = 0; x < LENGD; x++) reitir[l.agisk.length * LENGD + x].animate?.(rolegt ? [] : [{ transform: "none" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(-4px)" }, { transform: "none" }], 320);
    return;
  }
  const a = nu; nu = ""; l.agisk.push(a);
  const vann = a === l.ord;
  if (buid()) { l.leikir++; if (vann) l.sigrar++; l.buin.push(l.ord); }
  vista(); mala(l.agisk.length - 1);
  upptekinn = true;
  setTimeout(() => {
    upptekinn = false;
    skilabod(vann ? `Rétt! Orðið var „${l.ord}“. ${window.stjornukerfi ? stjornukerfi.gefa("ordaleikur", stjornukerfi.ordla(l.agisk.length)) : "Vel gert!"}`
      : buid() ? `Orðið var „${l.ord}“. Gengur betur næst!`
      : [...a].map((s, i) => s.toLocaleUpperCase("is") + " " + LYSING[dæma(a)[i]]).join(", ") + ".");
    $("ordsvar").classList.toggle("bara-lesid", !buid());
    if (buid()) $("nyttord").focus();
  }, 900);
  $("ordsvar").classList.remove("bara-lesid"); skilabod("");
}
$("nyttord").addEventListener("click", () => { velja(); nu = ""; skilabod(""); mala(); $("ordaleikur").focus(); });

let broddur = false;
document.addEventListener("keydown", e => {
  const rot = document.documentElement;
  if (rot.dataset.sida !== "ordaleikur" || rot.classList.contains("heima") || document.querySelector("dialog[open]") || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === "Dead") { broddur = true; return; }
  if (e.key === "Enter") { if (e.target.closest?.("button")) return; e.preventDefault(); return giska(); }
  if (e.key === "Backspace") { e.preventDefault(); return eyda(); }
  let s = e.key.normalize("NFC").toLocaleLowerCase("is");
  if (broddur && "aeiouy".includes(s)) s = { a: "á", e: "é", i: "í", o: "ó", u: "ú", y: "ý" }[s];
  if (takkar[s]) { broddur = false; $("ordsvar").classList.remove("bara-lesid"); stafur(s); }
});
mala();
if (buid()) skilabod(`Orðið var „${l.ord}“.`);
})();
