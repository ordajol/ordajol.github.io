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
  sagnbeyging: ["Sagnbeygingar", PROSENT], ordarod: ["Orðaröð", PROSENT], sveinagata: ["Hver er jólasveinninn?", PROSENT],
};
const opna = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };

/* ---------- Reglurnar ---------- */
const hlutfall = (stig, af) => { const p = af ? stig / af * 100 : 0; return p >= PR.þrjár ? 3 : p >= PR.tvær ? 2 : p >= PR.ein ? 1 : 0; };
const krossgata = (sek, hjalp) => hjalp ? 1 : sek < KG.þrjár * 60 ? 3 : sek < KG.tvær * 60 ? 2 : 1;
const ordla = n => n <= OR.þrjár ? 3 : n <= OR.tvær ? 2 : 1;

/* ---------- Geymslan: besti árangur í hverjum hluta hvers leiks ---------- */
let safn = opna(LYKILL);
if (!safn || typeof safn !== "object") { // í fyrsta sinn: það sem var búið að vinna telst með
  safn = {};
  if (opna("ordajol-ord")?.sigrar) safn.ordaleikur = 1;
  if (opna("ordajol-krossgata-skor")?.leystar) safn.krossgata = 1;
}
const HAMIR = {}; // t.d. fallbeyging: ["Létt", "Miðlungs", "Erfitt"], þrjár stjörnur fyrir hvert
const lykil = (k, h) => h === undefined ? k : `${k}|${h}`;
const i = (k, h) => Math.min(MEST, Math.max(0, +safn[lykil(k, h)] || 0));
const margir = k => HAMIR[k] && HAMIR[k].length > 1;
const allar = k => HAMIR[k] ? HAMIR[k].reduce((s, h) => s + i(k, h), 0) : i(k);
const mestI = k => MEST * (HAMIR[k] ? HAMIR[k].length : 1);
// Leikur með mörgum hlutum skráir þá hér. Bestu skorin sem voru til teljast með.
function skra(k, hamir) {
  HAMIR[k] = hamir;
  const met = opna("ordajol-" + k) || {};
  for (const h of hamir) safn[lykil(k, h)] = Math.max(i(k, h), ...[met[h]].flat().map(x => x ? hlutfall(x.stig, x.af) : 0));
  syna();
}
const dagar = () => window.dagatalStig || { stig: 0, alls: 24 };
const tala = n => String(n).replace(".", ",");
const samtals = () => dagar().stig + Object.keys(LEIKIR).reduce((s, k) => s + allar(k), 0);
const alls = () => dagar().alls + Object.keys(LEIKIR).reduce((s, k) => s + mestI(k), 0);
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
  document.dispatchEvent(new Event("ordajol-stjornur"));
  for (const [k, m] of Object.entries(merki)) {
    const d = dagar();
    const [n, af] = k === "dagatal" ? [d.stig, d.alls] : [allar(k), mestI(k)];
    m.textContent = af > MEST ? `★ ${tala(n)}/${af}` : mynd(n);
    m.setAttribute("aria-label", `${tala(n)} af ${af} stjörnum`);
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
    lina("Ljóðadagatal", "Ein stjarna fyrir hvert ljóð og hverja gátu", `★ ${tala(d.stig)}/${d.alls}`, `${tala(d.stig)} af ${d.alls} stjörnum`),
    ...Object.entries(LEIKIR).map(([k, [nafn, regla]]) => {
      const a = allar(k), m = mestI(k), g = lina(nafn, regla, margir(k) ? `★ ${a}/${m}` : mynd(a), `${a} af ${m} stjörnum`);
      if (!margir(k)) return g;
      g.className = "margir";
      g.append(ny("ul", {}, ...HAMIR[k].map(h => {
        const s = ny("span", { className: "fjoldi", textContent: mynd(i(k, h)) });
        s.setAttribute("role", "img"); s.setAttribute("aria-label", `${i(k, h)} af ${MEST} stjörnum`);
        return ny("li", {}, ny("span", { textContent: h }), s);
      })));
      return g;
    }));
}
for (const t of takkar) t.addEventListener("click", () => { fylla(); gluggi.showModal(); gluggi.scrollTop = 0; });
$("stjornuloka").addEventListener("click", () => gluggi.close());
gluggi.addEventListener("mousedown", e => {
  const r = gluggi.getBoundingClientRect();
  if (e.target === gluggi && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) gluggi.close();
});
addEventListener("popstate", () => gluggi.close());

/* Leikirnir kalla á þetta þegar þeim lýkur. Skilar texta sem leikurinn sýnir. */
function gefa(leikur, n, hamur) {
  const fyrra = i(leikur, hamur);
  if (n > fyrra) {
    safn = { ...safn, ...(opna(LYKILL) || {}), [lykil(leikur, hamur)]: n };
    try { localStorage.setItem(LYKILL, JSON.stringify(safn)); } catch {}
    syna();
  }
  if (!n) return `${mynd(0)} Þú þarft ${PR.ein}% rétt til að fá stjörnu.`;
  return `${mynd(n)} Þú fékkst ${ord(n)}!` + (n <= fyrra && fyrra < MEST ? ` Best áður: ${fyrra}.` : "");
}
try { if (!opna(LYKILL)) localStorage.setItem(LYKILL, JSON.stringify(safn)); } catch {}
window.stjornukerfi = { gefa, hlutfall, krossgata, ordla, mynd, syna, skra, fjoldi: i, stada: () => ({ samtals: samtals(), alls: alls() }) };
syna();
})();
