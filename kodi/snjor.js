/* Snjókoman: snjórinn sest ofan á kassana og hægt er að skafa hann af. Hér þarftu ekki að breyta neinu. */
(() => {
"use strict";
const c = document.getElementById("snjor"), c2 = document.getElementById("skafl");
if (typeof STILLINGAR === "undefined" || !STILLINGAR.snjókoma) { c.remove(); c2.remove(); return; }
const x = c.getContext("2d"), y2 = c2.getContext("2d"), rot = document.documentElement;
const rolegt = matchMedia("(prefers-reduced-motion: reduce)");
const BIL = 3;                       // breidd hverrar súlu í skaflinum
const LITIR = ["#ffffff", "#f3f6ff", "#e6ecfd"];
const HEIMA = ".inngangur,.stjornumerki,.stjornutakki.aforsidu,.stika,.lagalisti";
const LEIKIR = ".sida .blad:not(.sveinn:not(.midja)),.sida>.villa,.dagatal,.kgstika,.kgreitur,.ordbord .reitur:nth-child(-n+5),.nyttord,.lyklarod:first-child .lykill,.leikur .takki,.haus .stjornutakki,.hnappur-haus,.stika,.lagalisti";
let b = 0, h = 0, korn = [], molar = [], id = 0, sidast = 0, naesta = 0, efst = false, sidan = "";
let kassar = [];
const skaflar = new WeakMap();

const staerd = () => {
  const s = Math.min(2, devicePixelRatio || 1);
  b = innerWidth; h = innerHeight;
  for (const [k, m] of [[c, x], [c2, y2]]) { k.width = b * s; k.height = h * s; m.setTransform(s, 0, 0, s, 0, 0); }
  korn = Array.from({ length: Math.min(520, Math.max(190, Math.round(b / 2.5))) }, () => endurnyja({ r: 1.2 + Math.random() ** 1.6 * 3.4, v: 18 + Math.random() * 34, f: Math.random() * 6.3 }, Math.random() * h));
};
function endurnyja(k, y = -5) {
  k.x = Math.random() * b; k.y = y;
  // Á forsíðunni eru takkarnir í þremur röðum: sum korn svífa fram hjá þeirri efstu
  k.hlaup = Math.floor(Math.random() * 3); k.fram = k.hlaup > 0;
  return k;
}

/* ---------- Kassarnir ---------- */
const dyr = () => rot.classList.contains("opnar");
function finna() {
  const gluggar = document.querySelectorAll("dialog[open]"), gl = gluggar[gluggar.length - 1];
  const heima = rot.classList.contains("heima"), sida = dyr() ? "dyr" : (heima ? "heima" : rot.dataset.sida);
  let listi = [];
  if (sida === "dyr" || (!heima && sida === "smasaga" && !gl)) listi = [];
  else if (gl) listi = [gl];
  else listi = [...document.querySelectorAll(heima ? HEIMA : LEIKIR)];
  listi = listi.filter(e => e.offsetWidth > 0 && !(e.matches(".takki") && e.closest(".blad")));
  // Í krossgátunni safnast bara á reiti sem hafa engan reit fyrir ofan sig
  const reitir = listi.filter(e => e.matches(".kgreitur"));
  if (reitir.length) {
    const r = new Map(reitir.map(e => [e, e.getBoundingClientRect()]));
    const til = new Set([...r.values()].map(q => Math.round(q.left) + "," + Math.round(q.bottom)));
    listi = listi.filter(e => !r.has(e) || !til.has(Math.round(r.get(e).left) + "," + Math.round(r.get(e).top)));
  }
  // Kassi sem hverfur missir snjóinn sinn
  if (sida === sidan) for (const s of kassar) if (!listi.includes(s.e) && s.synt) { hrista(s); }
  if (!!gl !== efst) {
    efst = !!gl;
    try { if (efst) { c2.popover = "manual"; c2.showPopover(); } else { c2.hidePopover(); c2.removeAttribute("popover"); } } catch { /* eldri vafrar */ }
  }
  if (sida !== sidan) molar = [];
  sidan = sida;
  kassar = listi.map(e => {
    let s = skaflar.get(e);
    if (!s) {
      const st = getComputedStyle(e);
      s = { e, hd: [], munir: [], top: null, horn: parseFloat(st.borderTopLeftRadius) || 0, rammi: e.matches(".spjald") ? 6 : 0,
        hlaupa: e.matches(".inngangur,.stjornumerki"), ofan: e.matches(".inngangur") ? e.querySelector(".stjornumerki") : null,
        hamark: e.matches(".stjornumerki,.kgreitur,.reitur,.lykill") ? 4 : e.matches(".stika") ? 7 : e.matches(".inngangur") ? (innerWidth < 720 ? 7 : 10)
          : e.matches(".stjornutakki,.hnappur-haus,.takki,.nyttord") ? 8 : e.matches(".kgstika") ? 10 : innerWidth < 720 && !e.matches(".spjald") ? 12 : 22 };
      skaflar.set(e, s);
    }
    if (e.matches(".inngangur")) s.ofan = e.querySelector(".stjornumerki");
    return s;
  });
}
function maela(s) {
  const r = s.e.getBoundingClientRect(), top = r.top - s.rammi, v = r.left - s.rammi, w = r.width + 2 * s.rammi;
  s.haeg = s.top !== null && Math.abs(top - s.top) < 25;     // hoppaði kassinn ekki?
  s.fyrri = s.top === null ? top : s.top;
  s.top = top; s.v = v; s.w = w; s.botn = r.bottom + s.rammi;
  s.synt = w > 0 && top > -40 && top < h + 40;
  const n = Math.max(1, Math.round(w / BIL));
  if (s.n !== n) {
    const gamalt = s.hd; s.n = n;
    s.hd = Float32Array.from({ length: n }, (_, i) => gamalt.length ? gamalt[Math.floor(i * gamalt.length / n)] : 0);
    const horn = Math.min(s.horn, (r.bottom - r.top) / 2, w / 2), fasi = Math.random() * 9;
    s.yf = new Float32Array(n); s.mest = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const fra = Math.min(i + .5, n - i - .5) * BIL, d = Math.max(0, horn - fra);
      s.yf[i] = horn - Math.sqrt(Math.max(0, horn * horn - d * d));
      const bratt = horn ? Math.max(0, 1 - (d / horn) ** 2 * 1.25) : 1;
      const jadar = Math.min(1, .25 + fra / Math.max(6, s.hamark * 1.1));
      s.mest[i] = s.hamark * bratt * jadar * (.8 + .13 * Math.sin(i * .11 + fasi) + .07 * Math.sin(i * .31 + fasi * 2));
    }
  }
  if (s.ofan) {           // stjörnumerkið situr ofan á takkanum, þar á enginn snjór að vera
    const m = s.ofan.getBoundingClientRect();
    s.m0 = Math.floor((m.left - v) / BIL) - 1; s.m1 = Math.ceil((m.right - v) / BIL);
    for (let i = Math.max(0, s.m0); i <= Math.min(n - 1, s.m1); i++) s.hd[i] = 0;
  }
}
const sula = (s, px) => Math.max(0, Math.min(s.n - 1, Math.floor((px - s.v) / s.w * s.n)));
const yfirbord = (s, i) => s.top + s.yf[i] - s.hd[i];

function leggja(s, px, magn) {
  const m = sula(s, px), thyngd = [.03, .06, .09, .13, .16, .17, .16, .13, .09, .06, .03];
  for (let j = -5; j <= 5; j++) {
    const i = m + j;
    if (i < 0 || i >= s.n || (s.ofan && i >= s.m0 && i <= s.m1)) continue;
    s.hd[i] = Math.min(s.mest[i], s.hd[i] + magn * thyngd[j + 5] / BIL);
  }
  // Snjórinn rennur af háu hrúgunum
  for (let um = 0; um < 2; um++) for (let i = Math.max(1, m - 14); i < Math.min(s.n, m + 15); i++) {
    if (s.ofan && i >= s.m0 && i - 1 <= s.m1) continue;
    const d = s.hd[i] - s.hd[i - 1];
    if (Math.abs(d) > .45) { const f = d * .25; s.hd[i] -= f; s.hd[i - 1] = Math.min(s.mest[i - 1] + 1, s.hd[i - 1] + f); }
  }
}

/* ---------- Skafan ---------- */
function moli(px, py, vx, vy, r) {
  if (molar.length < 420) molar.push({ x: px, y: py, vx, vy, r, l: LITIR[molar.length % 3], lif: 0 });
}
function hrista(s) {
  for (let i = 0; i < s.n; i += 2) if (s.hd[i] > 1.5) moli(s.v + i / s.n * s.w, yfirbord(s, i), (Math.random() - .5) * 60, Math.random() * 40, 1.5 + Math.random() * s.hd[i] * .16);
  s.hd.fill(0); losa(s, () => true, 0);
}
function losa(s, hvort, vx) {
  s.munir = s.munir.filter(m => {
    if (!hvort(s.v + m.hl * s.w, m)) return true;
    molar.push({ x: s.v + m.hl * s.w, y: yfirbord(s, sula(s, s.v + m.hl * s.w)) - m.st * .35, vx: vx * .4 + (Math.random() - .5) * 90, vy: -60 - Math.random() * 90, stafur: m.stafur, l: m.l, st: m.st, sn: m.sn, sv: (Math.random() - .5) * 8, lif: 0, laus: true });
    return false;
  });
}
function skafa(x0, y0, x1, y1, dt) {
  const vx = Math.max(-900, Math.min(900, (x1 - x0) / dt)), skref = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 6));
  for (const s of kassar) {
    if (!s.synt || !s.n) continue;
    const nedst = Math.min(s.botn, s.top + 34);
    if (Math.max(y0, y1) < s.top - s.hamark - 16 || Math.min(y0, y1) > nedst) continue;
    for (let q = 0; q <= skref; q++) {
      const px = x0 + (x1 - x0) * q / skref, py = y0 + (y1 - y0) * q / skref;
      if (px < s.v - 14 || px > s.v + s.w + 14 || py < s.top - s.hamark - 16 || py > nedst) continue;
      const i0 = Math.max(0, Math.floor((px - 13 - s.v) / s.w * s.n)), i1 = Math.min(s.n - 1, Math.floor((px + 13 - s.v) / s.w * s.n));
      for (let i = i0; i <= i1; i++) {
        const hd = s.hd[i];
        if (hd < .4) { s.hd[i] = 0; continue; }
        const bx = s.v + (i + .5) / s.n * s.w;
        for (let m = 0, fj = Math.random() < hd / 6 ? 1 + (hd > 12) : 0; m < fj; m++)
          moli(bx, yfirbord(s, i) + Math.random() * hd * .6, vx * (.15 + Math.random() * .25) + (Math.random() - .5) * 50, -30 - Math.random() * 70, 1.2 + Math.random() * Math.min(4, .8 + hd * .2));
        s.hd[i] = 0;
      }
      losa(s, mx => Math.abs(mx - px) < 18, vx);
    }
  }
}
let bendill = null;
const faera = (px, py, nyr) => {
  const t = performance.now();
  if (!nyr && bendill && t - bendill.t < 300) skafa(bendill.x, bendill.y, px, py, Math.max(.008, (t - bendill.t) / 1000));
  else skafa(px, py, px, py, .05);
  bendill = { x: px, y: py, t };
};
addEventListener("mousemove", e => faera(e.clientX, e.clientY), { passive: true });
addEventListener("touchstart", e => faera(e.touches[0].clientX, e.touches[0].clientY, true), { passive: true });
addEventListener("touchmove", e => faera(e.touches[0].clientX, e.touches[0].clientY), { passive: true });

/* ---------- Teiknun ---------- */
function teiknaSkafl(s) {
  const dx = s.w / s.n, X = i => s.v + (i + .5) * dx;
  let i = 0;
  while (i < s.n) {
    if (s.hd[i] < .5) { i++; continue; }
    let j = i; while (j + 1 < s.n && s.hd[j + 1] >= .5) j++;
    const a = i, z = j, vinstri = a === 0 ? s.v + s.yf[0] * .3 : X(a) - dx, haegri = z === s.n - 1 ? s.v + s.w - s.yf[z] * .3 : X(z) + dx;
    const slod = () => {
      y2.beginPath(); y2.moveTo(vinstri, s.top + s.yf[a] + 1);
      for (let q = a; q < z; q++) y2.quadraticCurveTo(X(q), yfirbord(s, q), (X(q) + X(q + 1)) / 2, (yfirbord(s, q) + yfirbord(s, q + 1)) / 2);
      y2.quadraticCurveTo(X(z), yfirbord(s, z), haegri, s.top + s.yf[z] + 1);
      // Neðri brúnin hangir örlítið fram yfir kassann
      for (let q = z; q >= a; q -= 2) y2.lineTo(X(q), s.top + s.yf[q] + 1 + Math.min(3, s.hd[q] * .22) * (.6 + .4 * Math.sin(q * .37)));
      y2.closePath();
    };
    y2.save(); y2.translate(0, 1.5); slod(); y2.fillStyle = "rgba(90,105,175,.45)"; y2.fill(); y2.restore();
    slod(); y2.fillStyle = "#fff"; y2.fill();
    i = j + 1;
  }
  for (const m of s.munir) {
    const mx = s.v + m.hl * s.w;
    stafur(m, mx, yfirbord(s, sula(s, mx)) - m.st * .3);
  }
}
function stafur(m, px, py) {
  y2.save(); y2.translate(px, py); y2.rotate(m.sn); y2.font = `${m.st}px "Alegreya",Georgia,serif`; y2.textAlign = "center"; y2.textBaseline = "middle";
  y2.lineWidth = 2.5; y2.lineJoin = "round"; y2.strokeStyle = m.l === "#ffd24d" ? "#8a5a08" : "#5f74b5"; y2.strokeText(m.stafur, 0, 0);
  y2.fillStyle = m.l; y2.fillText(m.stafur, 0, 0); y2.restore();
}
const punktur = (m, k) => { m.globalAlpha = Math.min(.95, .35 + k.r * .18); m.beginPath(); m.arc(k.x, k.y, k.r, 0, 6.3); m.fill(); };

const mala = t => {
  const dt = Math.min(.05, (t - sidast) / 1000); sidast = t;
  if (t > naesta || !!document.querySelector("dialog[open]") !== efst) { naesta = t + 250; finna(); }
  x.clearRect(0, 0, b, h); y2.clearRect(0, 0, b, h); x.fillStyle = y2.fillStyle = "#fff";
  for (const s of kassar) maela(s);
  const virkir = kassar.filter(s => s.synt), heima = sidan === "heima";

  for (const k of korn) {
    const adur = k.y;
    k.y += k.v * dt; k.f += dt; k.x += Math.sin(k.f) * 10 * dt;
    let inni = false;
    for (const s of virkir) {
      if (k.x < s.v || k.x > s.v + s.w) continue;
      const yf = yfirbord(s, sula(s, k.x));
      if (k.y >= yf && adur - s.fyrri + s.top <= yf + 1 && s.haeg) {
        if (s.hlaupa && k.hlaup > 0) { k.hlaup--; continue; }
        leggja(s, k.x, 3.14 * k.r * k.r * 4 + 14);
        endurnyja(k); inni = true; break;
      }
      if (efst && k.y > s.top && k.y < s.botn) inni = true;
    }
    if (k.y > h + 5) endurnyja(k);
    if (!inni) punktur(efst || (heima && k.fram) ? y2 : x, k);
  }
  y2.globalAlpha = 1;
  for (const s of virkir) { teiknaSkafl(s); if (s.munir.length) losa(s, (mx, m) => t > m.dettur, 0); }

  molar = molar.filter(m => {
    m.lif += dt; m.vy += (m.laus || !m.stafur ? 720 : 40) * dt; m.x += m.vx * dt; const adur = m.y; m.y += m.vy * dt;
    if (m.stafur) {
      m.sn += m.sv * dt;
      if (!m.laus && m.vy > 0) for (const s of virkir) {
        if (m.x < s.v + 6 || m.x > s.v + s.w - 6 || s.munir.length > Math.min(34, s.w / 26) || !s.haeg) continue;
        const yf = yfirbord(s, sula(s, m.x)) - m.st * .3;
        if (m.y >= yf && adur <= yf + 1) { s.munir.push({ hl: (m.x - s.v) / s.w, st: m.st, sn: m.sn, l: m.l, stafur: m.stafur, dettur: t + 9000 + Math.random() * 9000 }); return false; }
      }
      stafur(m, m.x, m.y);
    } else {
      m.vx *= 1 - dt * .8;
      y2.fillStyle = "rgba(70,88,165,.55)"; y2.beginPath(); y2.arc(m.x + .5, m.y + .9, m.r + .5, 0, 6.3); y2.fill();
      y2.fillStyle = m.l; y2.beginPath(); y2.arc(m.x, m.y, m.r, 0, 6.3); y2.fill();
    }
    return m.y < h + 30 && m.lif < 12;
  });
  id = requestAnimationFrame(mala);
};
const stilla = () => {
  cancelAnimationFrame(id); x.clearRect(0, 0, b, h); y2.clearRect(0, 0, b, h);
  if (!rolegt.matches && !document.hidden) { sidast = performance.now(); id = requestAnimationFrame(mala); }
};
staerd(); stilla();
addEventListener("resize", () => { if (innerWidth !== b || Math.abs(innerHeight - h) > 120) staerd(); });
document.addEventListener("visibilitychange", stilla);
rolegt.addEventListener("change", stilla);

// Stjörnur og snjókorn sem detta þegar vel gengur; þau setjast líka á kassana
window.snjokerfi = { gledi() {
  for (let i = 0; i < 60; i++) molar.push({ x: Math.random() * b, y: -30 - Math.random() * h * .9, vx: (Math.random() - .5) * 50, vy: 150 + Math.random() * 110,
    stafur: i % 2 ? "★" : "❄︎", l: i % 2 ? "#ffd24d" : "#fff", st: 14 + Math.random() * 24, sn: Math.random() * 6, sv: (Math.random() - .5) * 5, lif: 0 });
} };
})();
