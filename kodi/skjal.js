/* Viðurkenningarskjalið – hér þarftu ekki að breyta neinu
   (fjöldi stjarna sem þarf er í efni/stjornur.js). */
(() => {
"use strict";
const $ = id => document.getElementById(id), kerfi = window.stjornukerfi;
if (!kerfi) return;
const gluggi = $("skjalgluggi"), strigi = $("skjalstrigi"), x = strigi.getContext("2d"), nafn = $("skjalnafn"), takki = $("skjaltakki"), upplysing = $("skjaltexti");
const B = strigi.width, H = strigi.height, NAFN = "ordajol-skjalnafn", SYNT = "ordajol-skjal-synt";
const geymt = k => { try { return localStorage.getItem(k) || ""; } catch { return ""; } };
const geyma = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
let akvedid = 0;
try { akvedid = +STJORNUR_SKJAL || 0; } catch {}
const MANUDIR = "janúar febrúar mars apríl maí júní júlí ágúst september október nóvember desember".split(" ");
const tala = n => String(n).replace(".", ",");
const stada = () => {
  const { samtals, alls } = kerfi.stada(), tharf = akvedid ? Math.min(akvedid, alls) : alls;
  return { samtals, alls, tharf, komid: samtals >= tharf };
};
const fleirtala = n => n % 10 === 1 && n % 100 !== 11;

/* ---------- Skjalið teiknað ---------- */
const mynd = new Image();
let myndin = null;
const letur = (st, f) => { x.font = `${st}px ${f}`; };
const TITILL = '"Berkshire Swash", Georgia, serif', MEGIN = 'Alegreya, Georgia, serif';
function texti(t, y, staerd, f, litur, mest = B - 360) {
  letur(staerd, f);
  const w = x.measureText(t).width;
  if (w > mest) letur(staerd * mest / w, f);
  x.fillStyle = litur; x.textAlign = "center"; x.fillText(t, B / 2, y);
}
function stjarna(cx, cy, r, litur) {
  x.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .44 : r; x.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); }
  x.closePath(); x.fillStyle = litur; x.fill();
}
function teikna() {
  const s = stada();
  x.fillStyle = "#fdf6e6"; x.fillRect(0, 0, B, H);
  // Bærinn neðst
  if (myndin) {
    const top = 770, hh = H - top, w = B, hm = w * myndin.height / myndin.width;
    x.save(); x.beginPath(); x.rect(0, top, w, hh); x.clip();
    x.drawImage(myndin, 0, H - hm, w, hm);
    x.restore();
    const g = x.createLinearGradient(0, top, 0, top + 90);
    g.addColorStop(0, "#fdf6e6"); g.addColorStop(1, "#fdf6e600");
    x.fillStyle = g; x.fillRect(0, top - 1, w, 92);
  }
  // Rammi
  x.strokeStyle = "#a51f2b"; x.lineWidth = 26; x.strokeRect(13, 13, B - 26, H - 26);
  x.strokeStyle = "#d9a92e"; x.lineWidth = 5; x.strokeRect(38, 38, B - 76, H - 76);
  for (const [a, b] of [[38, 38], [B - 38, 38], [38, H - 38], [B - 38, H - 38]]) { x.fillStyle = "#a51f2b"; x.beginPath(); x.arc(a, b, 36, 0, 7); x.fill(); stjarna(a, b, 26, "#ffd24d"); }
  // Þrjár stjörnur efst
  stjarna(B / 2 - 92, 128, 34, "#d9a92e"); stjarna(B / 2, 116, 48, "#d9a92e"); stjarna(B / 2 + 92, 128, 34, "#d9a92e");
  texti("Viðurkenningarskjal", 272, 112, TITILL, "#a51f2b");
  texti("Þetta skjal hlýtur", 352, 44, "italic " + MEGIN, "#4b4a6b");
  const n = nafn.value.trim();
  texti(n || "Nafnið þitt", 468, 92, TITILL, n ? "#1f2147" : "#b9b09a");
  x.fillStyle = "#d9a92e"; x.fillRect(B / 2 - 420, 500, 840, 4);
  texti(`fyrir að safna ${tala(s.samtals)} ${fleirtala(s.samtals) ? "stjörnu" : "stjörnum"} í íslenskuleikjunum á Orðajólum`, 574, 46, MEGIN, "#1f2147");
  const d = new Date();
  texti(`${d.getDate()}. ${MANUDIR[d.getMonth()]} ${d.getFullYear()}`, 642, 42, MEGIN, "#1f2147");
  texti("Gleðileg jól!", 744, 70, TITILL, "#17603f");
}
async function undirbua() {
  teikna();
  try { await Promise.all([document.fonts.load(`80px "Berkshire Swash"`, "Viðurkenning"), document.fonts.load("40px Alegreya", "þæö"), document.fonts.load("italic 40px Alegreya", "þæö")]); } catch {}
  if (!myndin) {
    mynd.src = "myndir/forsida.svg?v=4";
    try { await mynd.decode(); myndin = mynd; } catch {}
  }
  teikna();
}

/* ---------- Glugginn ---------- */
function syna() {
  const s = stada();
  takki.disabled = !s.komid;
  upplysing.textContent = s.komid ? "Þú hefur unnið þér inn viðurkenningarskjal!" : `Safnaðu ${tala(s.tharf)} ${fleirtala(s.tharf) ? "stjörnu" : "stjörnum"} til að fá viðurkenningarskjal með nafninu þínu.`;
}
function opna() {
  if (!stada().komid) return;
  document.querySelectorAll("dialog[open]").forEach(d => d.close());
  geyma(SYNT, "1");
  nafn.value = geymt(NAFN);
  gluggi.showModal(); gluggi.scrollTop = 0; $("skjaltitill").focus();
  undirbua();
}
takki.addEventListener("click", opna);
nafn.addEventListener("input", () => { geyma(NAFN, nafn.value.trim()); teikna(); });
nafn.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); nafn.blur(); } });
$("skjalloka").addEventListener("click", () => gluggi.close());
addEventListener("popstate", () => gluggi.close());
const skra = () => new Promise(ja => strigi.toBlob(ja, "image/png"));
$("skjalvista").addEventListener("click", async () => {
  teikna();
  const u = URL.createObjectURL(await skra()), a = Object.assign(document.createElement("a"), { href: u, download: "ordajol-vidurkenningarskjal.png" });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 60000);
});
// Prentun: bara skjalið sjálft fer á blaðið
let blad = null;
function hreinsa() { document.documentElement.classList.remove("prenta"); blad?.remove(); blad = null; }
$("skjalprenta").addEventListener("click", async () => {
  teikna(); hreinsa();
  const img = Object.assign(new Image(), { id: "prentskjal", alt: "" }), still = Object.assign(document.createElement("style"), { textContent: "@page{size:A4 landscape;margin:8mm}" });
  img.src = URL.createObjectURL(await skra());
  try { await img.decode(); } catch {}
  blad = Object.assign(document.createElement("div"), { id: "prentblad" });
  blad.append(still, img); document.body.append(blad);
  document.documentElement.classList.add("prenta");
  print();
});
addEventListener("afterprint", hreinsa);

/* ---------- Skjalið birtist sjálfkrafa þegar síðasta stjarnan kemur ---------- */
let adur = stada().komid;
document.addEventListener("ordajol-stjornur", () => {
  syna();
  const nu = stada().komid;
  if (nu && !adur && !geymt(SYNT)) {
    const bida = () => { if (document.querySelector("dialog[open]")) setTimeout(bida, 1000); else if (stada().komid) opna(); };
    setTimeout(bida, 2500);
  }
  adur = nu;
});
syna();
})();
