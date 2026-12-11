/* Stjörnukerfið sem tengir leikina saman – hér þarftu ekki að breyta neinu
   (tölurnar sem ráða stjörnunum eru í efni/stjornur.js). */
(() => {
"use strict";
const $ = id => document.getElementById(id), LYKILL = "ordajol-stjornur", MEST = 3;
const tolur = (lesa, annars) => { try { return { ...annars, ...lesa() }; } catch { return annars; } };
const KG = tolur(() => STJORNUR_KROSSGATA, { þrjár: 5, tvær: 10 });
const OR = tolur(() => STJORNUR_ORDLA, { þrjár: 3, tvær: 5 });
const PR = tolur(() => STJORNUR_PROSENT, { þrjár: 90, tvær: 70, ein: 50 });
const PROSENT = `★ ${PR.ein}%   ★★ ${PR.tvær}%   ★★★ ${PR.þrjár}% rétt`;
const LEIKIR = {
  ordaleikur: ["Orðla", `★ fundið   ★★ ${OR.tvær} tilraunir   ★★★ ${OR.þrjár}`],
  krossgata: ["Krossgáta", `★ kláruð   ★★ undir ${KG.tvær} mín.   ★★★ undir ${KG.þrjár}`],
  fallbeyging: ["Fallbeygingar", PROSENT],
  samheiti: ["Samheiti", PROSENT], stafsetning: ["Stafsetning", PROSENT], ordflokkar: ["Orðflokkar", PROSENT],
};
const opna = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };

/* ---------- Reglurnar ---------- */
const hlutfall = (stig, af) => { const p = af ? stig / af * 100 : 0; return p >= PR.þrjár ? 3 : p >= PR.tvær ? 2 : p >= PR.ein ? 1 : 0; };
const krossgata = (sek, hjalp) => hjalp ? 1 : sek < KG.þrjár * 60 ? 3 : sek < KG.tvær * 60 ? 2 : 1;
const ordla = n => n <= OR.þrjár ? 3 : n <= OR.tvær ? 2 : 1;

/* ---------- Geymslan: besti árangur í hverjum leik ---------- */
let safn = opna(LYKILL);
if (!safn || typeof safn !== "object") { // í fyrsta sinn: það sem var búið að vinna telst með
  safn = {};
  const best = (k, l) => { safn[k] = Math.max(0, ...l.map(x => x ? hlutfall(x.stig, x.af) : 0)); };
  try {
    best("fallbeyging", Object.values(opna("ordajol-fallbeyging") || {}).flat());
    for (const k of ["samheiti", "stafsetning", "ordflokkar"]) best(k, Object.values(opna("ordajol-" + k) || {}));
    if (opna("ordajol-ord")?.sigrar) safn.ordaleikur = 1;
    if (opna("ordajol-krossgata-skor")?.leystar) safn.krossgata = 1;
  } catch {}
}
const i = k => Math.min(MEST, Math.max(0, +safn[k] || 0));
const dagar = () => window.dagatalStig || { stig: 0, alls: 24 };
const tala = n => String(n).replace(".", ",");
const samtals = () => dagar().stig + Object.keys(LEIKIR).reduce((s, k) => s + i(k), 0);
const alls = () => dagar().alls + Object.keys(LEIKIR).length * MEST;
const mynd = n => "★".repeat(n) + "☆".repeat(MEST - n);
const ord = n => n === 1 ? "eina stjörnu" : n === 2 ? "tvær stjörnur" : "þrjár stjörnur";

/* ---------- Það sem sést ---------- */
const ny = (tag, eig, ...born) => { const e = Object.assign(document.createElement(tag), eig); e.append(...born); return e; };
const takkar = [...document.querySelectorAll(".stjornutakki")], gluggi = $("stjornugluggi");
const merki = {};
document.querySelectorAll("[data-fara]").forEach(b => {
  const k = b.dataset.fara;
  if (k !== "dagatal" && !LEIKIR[k]) return; // engar stjörnur í Jólasveinum og Smásögum
  merki[k] = ny("span", { className: "stjornumerki" });
  merki[k].setAttribute("role", "img");
  b.append(merki[k]);
});
let adur = null;
function syna() {
  const s = samtals();
  for (const t of takkar) {
    t.querySelector("b").textContent = tala(s);
    t.setAttribute("aria-label", `Stjörnurnar mínar: ${tala(s)} af ${alls()}`);
    if (adur !== null && s > adur) { t.classList.remove("nystjarna"); void t.offsetWidth; t.classList.add("nystjarna"); }
  }
  adur = s;
  for (const [k, m] of Object.entries(merki)) {
    const d = dagar();
    m.textContent = k === "dagatal" ? `★ ${tala(d.stig)}/${d.alls}` : mynd(i(k));
    m.setAttribute("aria-label", k === "dagatal" ? `${tala(d.stig)} af ${d.alls} stjörnum` : `${i(k)} af ${MEST} stjörnum`);
  }
}
function fylla() {
  const d = dagar(), s = samtals();
  $("stjornusamtals").textContent = `${tala(s)} / ${alls()}`;
  $("stjornurond").style.transform = `scaleX(${s / alls()})`;
  const lina = (nafn, regla, gildi, texti) => {
    const g = ny("span", { className: "fjoldi", textContent: gildi });
    g.setAttribute("role", "img"); g.setAttribute("aria-label", texti);
    return ny("li", {}, ny("div", {}, ny("b", { textContent: nafn }), ny("small", { textContent: regla })), g);
  };
  $("stjornulisti").replaceChildren(
    lina("Ljóðadagatal", "Ein stjarna fyrir hvert ljóð", `★ ${tala(d.stig)}/${d.alls}`, `${tala(d.stig)} af ${d.alls} stjörnum`),
    ...Object.entries(LEIKIR).map(([k, [nafn, regla]]) => lina(nafn, regla, mynd(i(k)), `${i(k)} af ${MEST} stjörnum`)));
}
for (const t of takkar) t.addEventListener("click", () => { fylla(); gluggi.showModal(); gluggi.scrollTop = 0; });
$("stjornuloka").addEventListener("click", () => gluggi.close());
gluggi.addEventListener("mousedown", e => {
  const r = gluggi.getBoundingClientRect();
  if (e.target === gluggi && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) gluggi.close();
});
addEventListener("popstate", () => gluggi.close());

/* Leikirnir kalla á þetta þegar þeim lýkur. Skilar texta sem leikurinn sýnir. */
function gefa(leikur, n) {
  const fyrra = i(leikur);
  if (n > fyrra) {
    safn = { ...safn, ...(opna(LYKILL) || {}), [leikur]: n };
    try { localStorage.setItem(LYKILL, JSON.stringify(safn)); } catch {}
    syna();
  }
  if (!n) return `${mynd(0)} Þú þarft ${PR.ein}% rétt til að fá stjörnu.`;
  return `${mynd(n)} Þú fékkst ${ord(n)}!` + (n <= fyrra && fyrra < MEST ? ` Best áður: ${fyrra}.` : "");
}
try { if (!opna(LYKILL)) localStorage.setItem(LYKILL, JSON.stringify(safn)); } catch {}
window.stjornukerfi = { gefa, hlutfall, krossgata, ordla, mynd, syna };
syna();
})();
