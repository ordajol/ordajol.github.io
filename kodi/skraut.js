/* Skrautið: jólaljósasería efst á síðunum og jólakötturinn á forsíðunni.
   (Norðurljósin eru bara í utlit.css.) Hér þarftu ekki að breyta neinu. */
(() => {
"use strict";
const rot = document.documentElement, rolegt = matchMedia("(prefers-reduced-motion: reduce)");
const NS = "http://www.w3.org/2000/svg";
const svg = (tag, eig = {}) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(eig)) e.setAttribute(k, v); return e; };

/* ---------- Jólaljósasería ---------- */
const seria = document.getElementById("seria");
const LITIR = ["#ff4d5e", "#ffd24d", "#42e08a", "#4dbbff", "#ff7ad9"];
function teiknaSeriu() {
  const b = Math.max(320, innerWidth), BIL = b < 600 ? 40 : 48, krokur = BIL * 2;
  const s = svg("svg", { width: b, height: 30, viewBox: `0 0 ${b} 30` });
  let d = "M0 2";
  for (let x = 0; x < b + krokur; x += krokur) d += ` Q${x + krokur / 2} 16 ${x + krokur} 2`;
  s.append(svg("path", { d, fill: "none", stroke: "#1b2a20", "stroke-width": 2 }));
  let n = 0;
  for (let x = BIL / 2; x < b; x += BIL, n++) {
    const t = (x % krokur) / krokur, y = 2 + 28 * t * (1 - t);   // staðurinn á vírnum
    const g = svg("g", { class: "pera", transform: `translate(${x} ${y}) rotate(${(n % 2 ? 1 : -1) * 12})` });
    g.style.setProperty("--l", LITIR[n % LITIR.length]);
    g.style.animationDelay = `${-(n * 0.73 % 3)}s`;
    g.append(svg("rect", { x: -2.5, y: 0, width: 5, height: 4, rx: 1, fill: "#2c3b2f" }),
      svg("ellipse", { cx: 0, cy: 9, rx: 4, ry: 6.5, fill: LITIR[n % LITIR.length] }));
    s.append(g);
  }
  seria.replaceChildren(s);
}
if (seria) {
  teiknaSeriu();
  let bida;
  addEventListener("resize", () => { clearTimeout(bida); bida = setTimeout(teiknaSeriu, 200); });
  // Öll ljósin kvikna þegar ný stjarna kemur
  let adur = window.stjornukerfi?.stada().samtals ?? 0, slokkva;
  document.addEventListener("ordajol-stjornur", () => {
    const nu = window.stjornukerfi.stada().samtals;
    if (nu > adur) { seria.classList.add("oll"); clearTimeout(slokkva); slokkva = setTimeout(() => seria.classList.remove("oll"), 3000); }
    adur = nu;
  });
}

/* ---------- Jólakötturinn gægist fram ---------- */
const kottur = document.getElementById("kottur"), tilk = document.getElementById("tilkynning");
if (!kottur) return;
const SETNINGAR = ["Mjá! Jólakötturinn sá að þú fékkst nýja flík. Þú sleppur!", "Jólakötturinn étur þá sem fá enga nýja flík fyrir jólin. Passaðu þig!", "Mjá! Þú fannst jólaköttinn!"];
let uti = false, timi;
const ma = () => rot.classList.contains("heima") && !rot.classList.contains("opnar") && !document.hidden && !document.querySelector("dialog[open]") && !rolegt.matches;
function naest(sek) { clearTimeout(timi); timi = setTimeout(gaegjast, sek * 1000); }
function gaegjast() {
  if (!ma()) return naest(5);
  uti = true; kottur.classList.add("uti");
  setTimeout(() => { if (uti) inn(); }, 4500);
}
function inn() { uti = false; kottur.classList.remove("uti"); naest(25 + Math.random() * 25); }
kottur.addEventListener("click", () => {
  if (!uti) return;
  inn();
  tilk.textContent = SETNINGAR[Math.floor(Math.random() * SETNINGAR.length)];
  tilk.classList.add("syn"); setTimeout(() => tilk.classList.remove("syn"), 3500);
});
naest(7 + Math.random() * 5);
})();
