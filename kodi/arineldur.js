/* Arineldurinn á smásögusíðunni: myndbandið arineldur.mp4 og hljóðið arineldur.m4a.
   Jólatónlistin þagnar á meðan; ef kveikt er á henni þagnar arinninn í staðinn. */
(() => {
"use strict";
const LYKILL = "ordajol-arinhljod";
const rot = document.documentElement, eldur = document.getElementById("eldur"), takki = document.getElementById("eldhljod");
if (!eldur || !takki) return;
const kyrrt = matchMedia("(prefers-reduced-motion:reduce)").matches;
const brak = new Audio("arineldur/arineldur.m4a");
brak.loop = true; brak.preload = "auto"; brak.volume = .8;
eldur.muted = true;
let kveikt = true, tonlist = false, inni = false;
try { kveikt = localStorage.getItem(LYKILL) !== "af"; } catch {}
const opin = () => rot.dataset.sida === "smasaga" && (!rot.classList.contains("heima") || rot.classList.contains("opnar"));
const ahljod = () => kveikt && !tonlist;
const hunsa = () => {};

// Setur myndina og hljóðið af stað eða stöðvar, eftir því sem við á
function stilla() {
  const synilegt = inni && !document.hidden;
  if (synilegt && !kyrrt) eldur.play().catch(hunsa); else eldur.pause();
  if (synilegt && ahljod()) brak.play().catch(hunsa); else brak.pause();
}
function synaTakka() {
  takki.classList.toggle("af", !ahljod());
  takki.title = ahljod() ? "Slökkva á arinhljóði" : "Kveikja á arinhljóði";
  takki.setAttribute("aria-label", takki.title);
}
takki.addEventListener("click", e => {
  e.stopPropagation();
  kveikt = !ahljod();
  try { localStorage.setItem(LYKILL, kveikt ? "a" : "af"); } catch {}
  if (kveikt) window.tonlistin?.hle();
  synaTakka(); stilla();
});
document.addEventListener("tonlist", e => { tonlist = e.detail; synaTakka(); stilla(); });
// Vafrar leyfa hljóð ekki fyrr en snert er – þá er reynt aftur við næstu snertingu.
document.addEventListener("click", () => { if (inni && (eldur.paused || brak.paused)) stilla(); });
document.addEventListener("visibilitychange", stilla);
function athuga() {
  const o = opin();
  if (o === inni) return;
  inni = o;
  if (o) window.tonlistin?.hle(); else window.tonlistin?.afram();
  synaTakka(); stilla();
}
new MutationObserver(athuga).observe(rot, { attributes: true, attributeFilter: ["data-sida", "class"] });
synaTakka(); athuga();
})();
