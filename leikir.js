/* Allir leikirnir nema Orðla – hér þarftu ekki að breyta neinu.
   Orðin eru í skránum sem enda á -efni.js. */
(() => {
"use strict";
const $ = id => document.getElementById(id), rot = document.documentElement;
const rolegt = matchMedia("(prefers-reduced-motion: reduce)");
const virk = sida => rot.dataset.sida === sida && !rot.classList.contains("heima") && !document.hidden;
const lesa = (k, annars) => { try { return JSON.parse(localStorage.getItem(k)) ?? annars; } catch { return annars; } };
const vista = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const ny = (tag, eig = {}, ...born) => { const e = Object.assign(document.createElement(tag), eig); e.append(...born); return e; };
const slembi = n => Math.floor(Math.random() * n);
const stokka = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = slembi(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const timi = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const lag = s => s.normalize("NFC").toLocaleLowerCase("is");
const hreinsa = s => lag(s).replace(/[^\p{L}]/gu, "");
const fjoldi = (n, et, ft) => `${n} ${n % 10 === 1 && n % 100 !== 11 ? et : ft}`;
const villa = (id, t) => { $(id).textContent = t; $(id).hidden = false; };
const syna = (id, t, flokkur = "") => { $(id).textContent = t; $(id).className = "leikskilabod " + flokkur; };

function gledi() {
  if (rolegt.matches) return;
  const lagid = ny("div", { className: "gledi" });
  lagid.setAttribute("aria-hidden", "true");
  document.body.append(lagid);
  for (let i = 0; i < 60; i++) {
    const s = ny("span", { textContent: i % 2 ? "★" : "❄︎" });
    s.style.cssText = `left:${slembi(100)}%;font-size:${14 + slembi(26)}px;color:${i % 2 ? "#ffd24d" : "#fff"}`;
    lagid.append(s);
    s.animate([{ transform: "translateY(-10vh) rotate(0)", opacity: 1 }, { opacity: 1, offset: .75 },
      { transform: `translate(${slembi(160) - 80}px,108vh) rotate(${slembi(900) - 450}deg)`, opacity: 0 }],
      { duration: 2400 + slembi(2000), delay: slembi(900), easing: "cubic-bezier(.3,.1,.6,1)", fill: "both" });
  }
  setTimeout(() => lagid.remove(), 5600);
}

function lyklabord(stadur, stafur, eyda) {
  for (const rod of ["áéíóúýö", "ertyuiopð", "asdfghjklæ", "xvbnmþ-"]) {
    const d = ny("div", { className: "lyklarod" });
    for (const s of rod) {
      const b = ny("button", { type: "button", className: "lykill" + (s === "-" ? " breidur" : ""), textContent: s === "-" ? "⌫" : s, tabIndex: -1 });
      if (s === "-") b.setAttribute("aria-label", "Eyða staf");
      b.addEventListener("pointerdown", e => e.preventDefault());
      b.addEventListener("click", () => s === "-" ? eyda() : stafur(s));
      d.append(b);
    }
    stadur.append(d);
  }
}

/* ==================== KROSSGÁTA ==================== */
(() => {
  const LYKILL = "ordajol-krossgata", FJOLDI = 14;
  if (typeof KROSSGATA === "undefined") return villa("kgvilla", "Villa í skránni krossgata-efni.js. Athugaðu hvort táknið ` hafi óvart farið inn í textann.");
  const safn = [...new Map(KROSSGATA.split(/\r?\n/).map(l => {
    const i = l.indexOf("=");
    return i < 0 ? null : { o: hreinsa(l.slice(0, i)), v: l.slice(i + 1).trim() };
  }).filter(x => x && x.v && [...x.o].length >= 3 && [...x.o].length <= 12).map(x => [x.o, x])).values()];
  if (safn.length < 2) return villa("kgvilla", "Það vantar orð í skrána krossgata-efni.js.");

  /* Orðunum raðað: hvert nýtt orð verður að skera orð sem er komið. Reynt oft og besta útkoman valin. */
  function radaEinu() {
    const MAX = 12, net = new Map(), komin = [];
    let x0 = 0, y0 = 0, x1 = 0, y1 = 0;
    const k = (x, y) => x + "," + y;
    function passar(o, x, y, l) {
      const dx = l ? 0 : 1, dy = l ? 1 : 0, n = o.length;
      const ex = x + dx * (n - 1), ey = y + dy * (n - 1);
      if (Math.max(x1, ex) - Math.min(x0, x) >= MAX || Math.max(y1, ey) - Math.min(y0, y) >= MAX + 1) return 0;
      if (net.has(k(x - dx, y - dy)) || net.has(k(ex + dx, ey + dy))) return 0;
      let skurdir = 0;
      for (let i = 0; i < n; i++) {
        const px = x + dx * i, py = y + dy * i, r = net.get(k(px, py));
        if (r) { if (r.s !== o[i] || r.l[l]) return 0; skurdir++; }
        else if (net.has(k(px + dy, py + dx)) || net.has(k(px - dy, py - dx))) return 0;
      }
      return skurdir;
    }
    function setja(x, y, l, ord) {
      const o = [...ord.o];
      o.forEach((s, i) => {
        const key = k(x + (l ? 0 : i), y + (l ? i : 0)), r = net.get(key) || { s, l: [false, false] };
        r.l[l] = true; net.set(key, r);
      });
      x0 = Math.min(x0, x); y0 = Math.min(y0, y);
      x1 = Math.max(x1, l ? x : x + o.length - 1); y1 = Math.max(y1, l ? y + o.length - 1 : y);
      komin.push({ ...ord, x, y, l });
    }
    let bidur = stokka(safn);
    bidur = bidur.map(w => [w.o.length + Math.random() * 6, w]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
    const fyrsta = bidur.shift();
    x1 = 0; setja(0, 0, 0, fyrsta);
    let skurdir = 0;
    for (let umferd = 0; umferd < 3; umferd++) for (const ord of [...bidur]) {
      if (komin.length >= FJOLDI) break;
      const o = [...ord.o]; let best = null;
      for (const [key, r] of net) for (let i = 0; i < o.length; i++) if (r.s === o[i]) for (const l of [0, 1]) {
        if (r.l[l]) continue;
        const [cx, cy] = key.split(",").map(Number), x = l ? cx : cx - i, y = l ? cy - i : cy;
        const t = passar(o, x, y, l);
        if (!t) continue;
        const bb = Math.max(x1, l ? x : x + o.length - 1) - Math.min(x0, x), hh = Math.max(y1, l ? y + o.length - 1 : y) - Math.min(y0, y);
        const stig = t * 12 - (bb + hh) * 1.5 + Math.random() * 4;
        if (!best || stig > best.stig) best = { x, y, l, t, stig };
      }
      if (best) { setja(best.x, best.y, best.l, ord); skurdir += best.t; bidur = bidur.filter(b => b !== ord); }
    }
    const b = x1 - x0 + 1, h = y1 - y0 + 1;
    for (const w of komin) { w.x -= x0; w.y -= y0; }
    return { ord: komin, b, h, stig: komin.length * 100 + skurdir * 8 - b * h * .4 };
  }
  function rada() {
    let best = null;
    for (let i = 0; i < 150; i++) { const r = radaEinu(); if (!best || r.stig > best.stig) best = r; }
    return best;
  }

  let g = lesa(LYKILL, null), tolfraedi = lesa(LYKILL + "-skor", { leystar: 0, anHjalpar: 0 });
  const gild = g && Array.isArray(g.ord) && g.stafir && g.ord.every(w => safn.some(s => s.o === w.o && s.v === w.v));
  let reitir, ord, virkur, att = 0;
  const geyma = () => vista(LYKILL, g);

  function nyGata() {
    const r = rada();
    g = { ord: r.ord, b: r.b, h: r.h, stafir: {}, synt: [], hjalp: false, buin: false };
    geyma(); teikna();
  }

  function teikna() {
    const bord = $("kgnet");
    bord.style.setProperty("--b", g.b); bord.style.setProperty("--h", g.h);
    reitir = new Map();
    const byrjun = [...new Set([...g.ord].sort((a, b) => a.y - b.y || a.x - b.x).map(w => w.x + "," + w.y))];
    ord = g.ord.map(w => ({ ...w, nr: byrjun.indexOf(w.x + "," + w.y) + 1,
      reitir: [...w.o].map((_, i) => (w.x + (w.l ? 0 : i)) + "," + (w.y + (w.l ? i : 0))) }))
      .sort((a, b) => a.l - b.l || a.nr - b.nr);
    for (const w of ord) w.reitir.forEach((key, i) => {
      const r = reitir.get(key) || { key, s: [...w.o][i], ord: [null, null] };
      r.ord[w.l] = w; reitir.set(key, r);
    });
    const born = [];
    const rodun = [...reitir.values()].map(r => { [r.x, r.y] = r.key.split(",").map(Number); return r; }).sort((a, b) => a.y - b.y || a.x - b.x);
    for (const r of rodun) {
      const inn = ny("input", { type: "text", inputMode: "none", autocomplete: "off", spellcheck: false, tabIndex: -1, value: g.stafir[r.key] || "" });
      inn.setAttribute("autocapitalize", "off"); inn.setAttribute("autocorrect", "off");
      inn.setAttribute("enterkeyhint", "next");
      const nofn = r.ord.filter(Boolean).map(w => `${w.nr} ${w.l ? "lóðrétt" : "lárétt"}, stafur ${w.reitir.indexOf(r.key) + 1} af ${w.reitir.length}: ${w.v}`);
      inn.setAttribute("aria-label", nofn.join(". "));
      r.inn = inn;
      r.el = ny("div", { className: "kgreitur" }, inn);
      r.el.style.gridArea = `${r.y + 1} / ${r.x + 1}`;
      const nr = byrjun.indexOf(r.key) + 1;
      if (nr) { const n = ny("span", { textContent: nr }); n.setAttribute("aria-hidden", "true"); r.el.prepend(n); }
      if (g.synt.includes(r.key)) r.el.classList.add("synt");
      let varVirkur = false;
      inn.addEventListener("pointerdown", () => { varVirkur = virkur === r; });
      inn.addEventListener("click", () => { if (varVirkur && r.ord[0] && r.ord[1]) att = 1 - att; varVirkur = false; velja(r); });
      inn.addEventListener("focus", () => { if (virkur !== r) velja(r, att, false); inn.select(); });
      inn.addEventListener("beforeinput", e => { if (g.buin && !e.isComposing) e.preventDefault(); });
      inn.addEventListener("input", e => { if (!e.isComposing) tekid(r, e.data || inn.value); });
      inn.addEventListener("compositionend", e => tekid(r, e.data));
      inn.addEventListener("keydown", e => lykill(e, r));
      born.push(r.el);
    }
    bord.replaceChildren(...born);
    for (const l of [0, 1]) $(l ? "kglodrett" : "kglarett").replaceChildren(...ord.filter(w => w.l === l).map(w => {
      w.takki = ny("button", { type: "button" }, ny("b", { textContent: w.nr }), ny("span", { textContent: `${w.v} (${w.reitir.length})` }));
      w.takki.addEventListener("click", () => veljaOrd(w));
      return ny("li", {}, w.takki);
    }));
    virkur = null; att = 0;
    syna("kgskilabod", g.buin ? "Þessi krossgáta er búin. Ýttu á „Ný krossgáta“ til að fá aðra." : "");
    velja(reitir.get(ord[0].reitir[0]), ord[0].l, false);
    stada();
  }
  function stada() {
    for (const w of ord) w.takki.classList.toggle("fyllt", w.reitir.every(k => g.stafir[k]));
    for (const id of ["kgathuga", "kgstaf", "kglausn"]) $(id).disabled = g.buin;
    $("kgskor").textContent = `Leystar krossgátur: ${tolfraedi.leystar}` + (tolfraedi.anHjalpar ? `, þar af ${tolfraedi.anHjalpar} án hjálpar` : "");
  }
  function velja(r, a = att, fokus = true) {
    virkur = r; att = r.ord[a] ? a : 1 - a;
    const w = r.ord[att];
    for (const q of reitir.values()) {
      q.el.classList.toggle("iordi", w.reitir.includes(q.key));
      q.el.classList.toggle("virkur", q === r);
      q.inn.tabIndex = q === r ? 0 : -1;
    }
    for (const o of ord) { o.takki.classList.toggle("valid", o === w); o.takki.toggleAttribute("aria-current", o === w); }
    $("kgvisbending").replaceChildren(ny("b", { textContent: `${w.nr} ${w.l ? "lóðrétt" : "lárétt"}` }), ` ${w.v} (${w.reitir.length})`);
    if (fokus) r.inn.focus({ preventScroll: true });
  }
  function veljaOrd(w) {
    velja(reitir.get(w.reitir.find(k => !g.stafir[k]) || w.reitir[0]), w.l);
    $("kgnet").scrollIntoView({ block: "nearest", behavior: rolegt.matches ? "auto" : "smooth" });
  }
  function naestaOrd(skref, hringur) {
    const i = ord.indexOf(virkur.ord[att]) + skref;
    if (!hringur && (i < 0 || i >= ord.length)) return false;
    veljaOrd(ord[(i + ord.length) % ord.length]);
    return true;
  }
  function fylla(r, s) {
    if (s) g.stafir[r.key] = s; else delete g.stafir[r.key];
    r.inn.value = s; r.el.classList.remove("rangt"); r.inn.removeAttribute("aria-invalid");
  }
  function tekid(r, texti) {
    const s = [...lag(texti || "")].filter(c => /\p{L}/u.test(c)).pop();
    if (!s || g.buin) { r.inn.value = g.stafir[r.key] || ""; if (!texti && !g.buin) fylla(r, ""); geyma(); stada(); return; }
    fylla(r, s); geyma(); stada();
    const w = r.ord[att], i = w.reitir.indexOf(r.key);
    if (i + 1 < w.reitir.length) velja(reitir.get(w.reitir[i + 1])); else r.inn.select();
    if (!athugaLok() && [...reitir.keys()].every(k => g.stafir[k])) syna("kgskilabod", "Allir reitir eru fylltir en eitthvað er ekki rétt. Prófaðu „Athuga“.", "aths");
  }
  function eydaStaf() {
    if (g.buin) return;
    const r = virkur, w = r.ord[att], i = w.reitir.indexOf(r.key);
    if (g.stafir[r.key]) { fylla(r, ""); r.inn.focus({ preventScroll: true }); }
    else if (i > 0) { const f = reitir.get(w.reitir[i - 1]); fylla(f, ""); velja(f); }
    geyma(); stada();
  }
  function lykill(e, r) {
    if (e.isComposing || e.ctrlKey || e.metaKey) return;
    const ata = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key];
    if (ata) {
      e.preventDefault();
      let { x, y } = r;
      const l = ata[1] ? 1 : 0;
      do { x += ata[0]; y += ata[1]; } while (x >= 0 && y >= 0 && x < g.b && y < g.h && !reitir.has(x + "," + y));
      const n = reitir.get(x + "," + y);
      if (n) velja(n, n.ord[l] ? l : att); else if (r.ord[l]) velja(r, l);
    } else if (e.key === "Tab") { if (naestaOrd(e.shiftKey ? -1 : 1, false)) e.preventDefault(); }
    else if (e.key === "Enter") { e.preventDefault(); naestaOrd(1, true); }
    else if (e.key === " ") { e.preventDefault(); if (r.ord[0] && r.ord[1]) velja(r, 1 - att); }
    else if (e.key === "Backspace" || e.key === "Delete") { e.preventDefault(); if (e.key === "Delete") { if (!g.buin) { fylla(r, ""); geyma(); stada(); } } else eydaStaf(); }
  }
  function athugaLok() {
    if (g.buin || ![...reitir.values()].every(r => g.stafir[r.key] === r.s)) return false;
    g.buin = true; geyma();
    tolfraedi.leystar++; if (!g.hjalp) tolfraedi.anHjalpar++;
    vista(LYKILL + "-skor", tolfraedi); stada();
    syna("kgskilabod", g.hjalp ? "Rétt! Þú kláraðir krossgátuna. ★" : "Frábært! Þú leystir krossgátuna án hjálpar. ★", "gott");
    gledi();
    return true;
  }
  $("kgathuga").addEventListener("click", () => {
    let rangir = 0, fylltir = 0;
    for (const r of reitir.values()) {
      const s = g.stafir[r.key], rangt = !!s && s !== r.s;
      if (s) fylltir++; if (rangt) rangir++;
      r.el.classList.toggle("rangt", rangt);
      if (rangt) r.inn.setAttribute("aria-invalid", "true"); else r.inn.removeAttribute("aria-invalid");
    }
    if (!fylltir) syna("kgskilabod", "Skrifaðu nokkra stafi fyrst.", "aths");
    else if (rangir) syna("kgskilabod", `${fjoldi(rangir, "stafur er rangur", "stafir eru rangir")}. Þeir eru rauðir.`, "aths");
    else if (!athugaLok()) syna("kgskilabod", "Allt rétt hingað til. Haltu áfram!", "gott");
  });
  $("kgstaf").addEventListener("click", () => {
    const vantar = r => g.stafir[r.key] !== r.s;
    const r = [virkur, ...virkur.ord[att].reitir.map(k => reitir.get(k)), ...reitir.values()].find(vantar);
    if (!r) return;
    fylla(r, r.s); r.el.classList.add("synt"); g.synt.push(r.key); g.hjalp = true; geyma(); stada();
    velja(r); syna("kgskilabod", ""); athugaLok();
  });
  $("kglausn").addEventListener("click", () => {
    for (const r of reitir.values()) if (g.stafir[r.key] !== r.s) { fylla(r, r.s); r.el.classList.add("synt"); g.synt.push(r.key); }
    g.buin = true; g.hjalp = true; geyma(); stada();
    syna("kgskilabod", "Hér er lausnin. Ýttu á „Ný krossgáta“ til að reyna aftur.");
  });
  $("kgny").addEventListener("click", () => { nyGata(); $("kgnet").scrollIntoView({ block: "nearest" }); });
  $("kgfyrra").addEventListener("click", () => naestaOrd(-1, true));
  $("kgnaesta").addEventListener("click", () => naestaOrd(1, true));
  lyklabord($("kglyklar"), s => tekid(virkur, s), eydaStaf);
  if (gild) teikna(); else nyGata();
})();

/* ==================== ORÐALEIT ==================== */
(() => {
  const N = 12, FJOLDI = 10, LYKILL = "ordajol-ordaleit";
  const LITIR = ["#ffd76a", "#9fe3bd", "#ffb9ad", "#b9cbff", "#e3bdf5", "#ffcf9a", "#a6e3ee", "#e2e58a"];
  if (typeof ORDALEIT === "undefined") return villa("olvilla", "Villa í skránni ordaleit-efni.js. Athugaðu hvort táknið ` hafi óvart farið inn í textann.");
  const themu = [];
  for (const lina of ORDALEIT.split(/\r?\n/)) {
    const t = lina.trim(), m = t.match(/^==+\s*(.+?)\s*==+$/);
    if (m) themu.push({ nafn: m[1], ord: [] });
    else if (t && themu.length) {
      const h = t.match(/^(.*?)\[(.+?)\](.*)$/), o = hreinsa(h ? h[2] : t), n = [...o].length;
      if (n >= 3 && n <= N && !themu.at(-1).ord.some(x => x.o === o)) themu.at(-1).ord.push({ o, fyrir: h ? h[1] : "", nafn: h ? h[2] : t, eftir: h ? h[3] : "" });
    }
  }
  const gild = themu.filter(t => t.ord.length);
  if (!gild.length) return villa("olvilla", "Það vantar orð í skrána ordaleit-efni.js.");

  const STIG = ["Létt", "Erfitt"];
  const AUDVELT = [[1, 0], [0, 1], [1, 1], [1, -1]], OLL = [...AUDVELT, [-1, 0], [0, -1], [-1, -1], [-1, 1]];
  const FYLLING = "aaaaiiiirrrnnnssstttuuueekkllmmggðððdfhóóöæþþáéíúývbpjyo";
  let met = lesa(LYKILL, {}), thema = 0, stig = 0, net, ord, fundin, sek, lokid, reitir, upphaf = null, fokus = 0;

  const takkar = (id, nofn, valid) => $(id).replaceChildren(...nofn.map((n, i) => {
    const b = ny("button", { type: "button", className: "flipi", textContent: n });
    b.addEventListener("click", () => { valid(i); nyrLeikur(); });
    return b;
  }));
  const merkja = (id, i) => [...$(id).children].forEach((b, j) => b.setAttribute("aria-pressed", i === j));
  takkar("olthemu", gild.map(t => t.nafn), i => { thema = i; });
  takkar("olstig", STIG, i => { stig = i; });

  function raða() {
    for (let t = 0; t < 60; t++) {
      const n = Array.from({ length: N }, () => Array(N).fill("")), komin = [];
      for (const w of stokka(gild[thema].ord).slice(0, FJOLDI).sort((a, b) => b.o.length - a.o.length)) {
        const s = [...w.o], attir = stig ? OLL : AUDVELT;
        for (let r = 0; r < 250; r++) {
          const [dx, dy] = attir[slembi(attir.length)], x = slembi(N), y = slembi(N);
          const ex = x + dx * (s.length - 1), ey = y + dy * (s.length - 1);
          if (ex < 0 || ey < 0 || ex >= N || ey >= N) continue;
          if (!s.every((c, i) => { const a = n[y + dy * i][x + dx * i]; return !a || a === c; })) continue;
          s.forEach((c, i) => { n[y + dy * i][x + dx * i] = c; });
          komin.push(w); break;
        }
      }
      if (komin.length === Math.min(FJOLDI, gild[thema].ord.length)) return [n, komin];
      if (t === 59) return [n, komin];
    }
  }
  function nyrLeikur() {
    [net, ord] = raða();
    ord.sort((a, b) => a.nafn.localeCompare(b.nafn, "is"));
    net = net.map(r => r.map(c => c || FYLLING[slembi(FYLLING.length)]));
    fundin = new Set(); sek = 0; lokid = false; upphaf = null; fokus = 0;
    merkja("olthemu", thema); merkja("olstig", stig);
    reitir = net.flat().map((c, i) => {
      const e = ny("div", { className: "olreitur", textContent: c, tabIndex: i ? -1 : 0 });
      e.setAttribute("role", "gridcell");
      e.setAttribute("aria-label", `${c}, röð ${Math.floor(i / N) + 1}, dálkur ${i % N + 1}`);
      return e;
    });
    const radir = [];
    for (let y = 0; y < N; y++) { const r = ny("div", { className: "olrod" }, ...reitir.slice(y * N, y * N + N)); r.setAttribute("role", "row"); radir.push(r); }
    $("olnet").replaceChildren(...radir);
    $("ollisti").replaceChildren(...ord.map(w => { w.li = ny("li", {}, w.fyrir, ny("b", { textContent: w.nafn }), w.eftir); return w.li; }));
    syna("olskilabod", "Dragðu yfir stafina, eða smelltu á fyrsta og síðasta stafinn.");
    stada();
  }
  const metLykill = () => gild[thema].nafn + "|" + stig;
  function stada() {
    $("oltimi").textContent = timi(sek);
    $("olfundin").textContent = `${fundin.size} / ${ord.length}`;
    const m = met[metLykill()];
    $("olmet").textContent = m ? `Besti tími: ${timi(m)}` : "";
  }
  setInterval(() => { if (!lokid && virk("ordaleit")) { sek++; $("oltimi").textContent = timi(sek); } }, 1000);

  function lina(a, b) { // reitirnir frá a í átt að b, alltaf beint eða á ská
    const ax = a % N, ay = Math.floor(a / N), dx = b % N - ax, dy = Math.floor(b / N) - ay;
    if (!dx && !dy) return [a];
    const horn = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) * Math.PI / 4, sx = Math.round(Math.cos(horn)), sy = Math.round(Math.sin(horn));
    const ut = [];
    for (let i = 0, x = ax, y = ay; i <= Math.max(Math.abs(dx), Math.abs(dy)) && x >= 0 && y >= 0 && x < N && y < N; i++, x += sx, y += sy) ut.push(y * N + x);
    return ut;
  }
  const lysa = l => reitir.forEach((e, i) => e.classList.toggle("valinn", l.includes(i)));
  function ljuka(l) {
    lysa([]); upphaf = null;
    if (lokid || l.length < 2) return;
    const t = l.map(i => reitir[i].textContent).join(""), u = [...t].reverse().join("");
    const w = ord.find(o => !fundin.has(o) && (o.o === t || o.o === u));
    if (!w) return syna("olskilabod", `„${t}“ er ekki á listanum.`, "aths");
    const litur = LITIR[fundin.size % LITIR.length];
    fundin.add(w);
    l.forEach(i => { reitir[i].style.background = litur; reitir[i].classList.add("fundinn"); });
    w.li.classList.add("fundid"); w.li.style.setProperty("--litur", litur);
    w.li.append(ny("span", { className: "bara-lesari", textContent: " (fundið)" }));
    if (fundin.size < ord.length) syna("olskilabod", `Þú fannst „${w.nafn}“!`, "gott");
    else {
      lokid = true;
      const m = met[metLykill()], nytt = !m || sek < m;
      if (nytt) { met[metLykill()] = Math.max(1, sek); vista(LYKILL, met); }
      syna("olskilabod", `Þú fannst öll orðin á ${timi(sek)}!` + (nytt ? " Það er nýtt met! ★" : " ★"), "gott");
      gledi();
    }
    stada();
  }
  const bord = $("olnet");
  const reiturVid = e => {
    const r = bord.getBoundingClientRect(), x = Math.floor((e.clientX - r.left) / r.width * N), y = Math.floor((e.clientY - r.top) / r.height * N);
    return Math.min(N - 1, Math.max(0, y)) * N + Math.min(N - 1, Math.max(0, x));
  };
  let drag = null;
  bord.addEventListener("pointerdown", e => {
    if (lokid || e.button) return;
    e.preventDefault();
    const i = reiturVid(e);
    bord.setPointerCapture(e.pointerId);
    faraA(i);
    drag = { fra: i, l: [i], smellur: upphaf };
    lysa(upphaf === null ? [i] : lina(upphaf, i));
  });
  bord.addEventListener("pointermove", e => {
    if (!drag) return;
    const i = reiturVid(e);
    if (i === drag.l.til) return;
    if (i !== drag.fra) drag.smellur = null;
    drag.l = lina(drag.fra, i); drag.l.til = i;
    lysa(drag.smellur === null ? drag.l : lina(drag.smellur, i));
  });
  bord.addEventListener("pointerup", () => {
    if (!drag) return;
    const d = drag; drag = null;
    if (d.l.length > 1) return ljuka(d.l);
    if (d.smellur !== null && d.smellur !== d.fra) return ljuka(lina(d.smellur, d.fra)); // seinni smellur
    if (d.smellur === d.fra) { upphaf = null; return lysa([]); }
    upphaf = d.fra; lysa([upphaf]);
  });
  bord.addEventListener("pointercancel", () => { drag = null; upphaf = null; lysa([]); });
  function faraA(i) {
    reitir[fokus].tabIndex = -1; fokus = i; reitir[i].tabIndex = 0; reitir[i].focus({ preventScroll: true });
  }
  bord.addEventListener("keydown", e => {
    const a = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key];
    if (a) {
      e.preventDefault();
      const x = Math.min(N - 1, Math.max(0, fokus % N + a[0])), y = Math.min(N - 1, Math.max(0, Math.floor(fokus / N) + a[1]));
      faraA(y * N + x);
      if (upphaf !== null) lysa(lina(upphaf, fokus));
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (lokid) return;
      if (upphaf === null) { upphaf = fokus; lysa([fokus]); } else ljuka(lina(upphaf, fokus));
    } else if (e.key === "Escape") { upphaf = null; lysa([]); }
  });
  $("olnyr").addEventListener("click", nyrLeikur);
  nyrLeikur();
})();

/* ==================== FALLBEYGINGAR ==================== */
(() => {
  const LYKILL = "ordajol-fallbeyging", FOLL = [["Nefnifall", "hér er"], ["Þolfall", "um"], ["Þágufall", "frá"], ["Eignarfall", "til"]];
  if (typeof FALLBEYGINGAR === "undefined") return villa("fbvilla", "Villa í skránni fallbeygingar-efni.js. Athugaðu hvort táknið ` hafi óvart farið inn í textann.");
  const TIMI = typeof FALLBEYGING_SEKUNDUR === "number" ? FALLBEYGING_SEKUNDUR : 60, ORDAFJOLDI = typeof FALLBEYGING_ORD === "number" ? FALLBEYGING_ORD : 5;
  const stigin = [], gallar = [];
  let nuna = null;
  for (const lina of FALLBEYGINGAR.split(/\r?\n/)) {
    const t = lina.trim(), m = t.match(/^==+\s*(.+?)\s*==+$/);
    if (m) { stigin.push({ nafn: m[1], ord: [] }); continue; }
    const r = t.match(/^(orð|eintala með greini|fleirtala með greini|eintala|fleirtala)\s*:\s*(.+)$/i);
    if (!r || !stigin.length) continue;
    if (lag(r[1]) === "orð") { nuna = { orð: r[2].trim() }; stigin.at(-1).ord.push(nuna); }
    else if (nuna) nuna[lag(r[1])] = r[2].split(",").map(s => s.split("/").map(x => lag(x.trim())).filter(Boolean));
  }
  for (const s of stigin) s.ord = s.ord.filter(w => {
    const ilagi = ["eintala", "fleirtala", "eintala með greini", "fleirtala með greini"].every(k => w[k] && w[k].length === 4 && w[k].every(f => f.length));
    if (!ilagi) gallar.push(w.orð);
    return ilagi;
  });
  const stig = stigin.filter(s => s.ord.length);
  if (gallar.length) villa("fbvilla", `Þessi orð vantar einhverja fallmynd í fallbeygingar-efni.js: ${gallar.join(", ")}.`);
  if (!stig.length) return gallar.length || villa("fbvilla", "Það vantar orð í skrána fallbeygingar-efni.js.");

  let met = lesa(LYKILL, {}), val = 0, aefing = false, rod, nr, samtals, hamark, sek, gangur = false, svor;
  const LYSING = ["án greinis", "með greini", "ýmist án greinis eða með greini"];
  const skjar = n => { for (const id of ["fbval", "fbleikur", "fbend"]) $(id).hidden = id !== n; };

  function flipar() {
    $("fbstig").replaceChildren(...stig.map((s, i) => {
      const b = ny("button", { type: "button", className: "flipi", textContent: s.nafn });
      b.setAttribute("aria-pressed", i === val);
      b.addEventListener("click", () => { val = i; flipar(); $("fbstig").children[i].focus(); });
      return b;
    }));
    $("fblysing").textContent = `${stig[val].nafn}: ${LYSING[Math.min(val, 2)]}. ` + (aefing ? "Engin klukka og engin stig á töfluna." : `${fjoldi(Math.min(ORDAFJOLDI, stig[val].ord.length), "orð", "orð")}, ${TIMI} sekúndur á hvert orð.`);
    [["fbkeppni", !aefing], ["fbaefing", aefing]].forEach(([id, v]) => $(id).setAttribute("aria-pressed", v));
    tafla("fbtafla");
  }
  function tafla(id, nyjast) {
    const l = met[stig[val].nafn] || [];
    $(id).replaceChildren(ny("h4", { textContent: `Stigatafla: ${stig[val].nafn}` }),
      l.length ? ny("ol", {}, ...l.map(x => ny("li", { className: x === nyjast ? "nyjast" : "" }, ny("b", { textContent: `${x.stig} / ${x.af} stig` }), ny("span", { textContent: x.dags }))))
        : ny("p", { textContent: "Engin stig komin enn. Spilaðu fyrsta leikinn!" }));
  }
  function byrja() {
    rod = stokka(stig[val].ord); if (!aefing) rod = rod.slice(0, ORDAFJOLDI);
    nr = 0; samtals = 0; hamark = 0;
    skjar("fbleikur"); spurning();
  }
  function spurning() {
    const w = rod[nr % rod.length], greinir = val === 1 || (val >= 2 && Math.random() < .5), vidb = greinir ? " með greini" : "";
    svor = [];
    $("fbord").textContent = w.orð;
    $("fbgreinir").textContent = greinir ? "með greini" : "án greinis";
    $("fbnr").textContent = aefing ? `Æfing, orð ${nr + 1}` : `Orð ${nr + 1} af ${rod.length}`;
    $("fbsamtals").textContent = `${samtals} stig`;
    const sella = (tala, i) => {
      const inn = ny("input", { type: "text", autocomplete: "off", spellcheck: false });
      inn.setAttribute("autocapitalize", "off"); inn.setAttribute("autocorrect", "off"); inn.setAttribute("enterkeyhint", "next");
      inn.setAttribute("aria-label", `${FOLL[i][0]} ${tala}, ${FOLL[i][1]}`);
      const ut = ny("span", { className: "fbrett" }), td = ny("td", {}, inn, ut);
      svor.push({ inn, ut, td, rett: w[tala + vidb][i], rod: i, d: tala === "eintala" ? 0 : 1 });
      return td;
    };
    $("fbtbody").replaceChildren(...FOLL.map(([n, f], i) => {
      const th = ny("th", { scope: "row" }, ny("span", { textContent: n }), ny("small", { textContent: f }));
      return ny("tr", {}, th, sella("eintala", i), sella("fleirtala", i));
    }));
    svor.sort((a, b) => a.d - b.d || a.rod - b.rod);
    svor.forEach((s, i) => s.inn.addEventListener("keydown", e => {
      const fara = j => { e.preventDefault(); svor[j]?.inn.focus(); };
      if (e.key === "Enter" && !e.isComposing) { if (i + 1 < svor.length) fara(i + 1); else { e.preventDefault(); meta(); } }
      else if (e.key === "ArrowDown") fara(Math.min(i + 1, svor.length - 1));
      else if (e.key === "ArrowUp") fara(Math.max(i - 1, 0));
    }));
    syna("fbskilabod", "");
    $("fbathuga").hidden = false; $("fbnaest").hidden = true;
    sek = TIMI; gangur = !aefing;
    $("fbklukka").hidden = aefing; klukkan();
    svor[0].inn.focus({ preventScroll: true });
  }
  function klukkan() {
    $("fbsek").textContent = sek;
    $("fbbar").style.transform = `scaleX(${sek / TIMI})`;
    $("fbklukka").classList.toggle("naumt", sek <= 10);
  }
  setInterval(() => {
    if (!gangur || !virk("fallbeyging")) return;
    sek--; klukkan();
    if (sek === 10) $("fblesa").textContent = "Tíu sekúndur eftir";
    if (sek <= 0) meta(true);
  }, 1000);
  function meta(timinn) {
    if ($("fbathuga").hidden) return;
    gangur = false;
    let rett = 0;
    for (const s of svor) {
      const ok = s.rett.includes(lag(s.inn.value.trim()));
      if (ok) rett++;
      s.td.className = ok ? "rett" : "rangt";
      s.inn.readOnly = true;
      if (!ok) s.inn.setAttribute("aria-invalid", "true");
      s.ut.textContent = ok ? "✓" : s.rett.join(" / ");
      if (!ok) s.ut.prepend(ny("span", { className: "bara-lesari", textContent: "Rétt svar: " }));
    }
    samtals += rett; hamark += svor.length;
    $("fbsamtals").textContent = `${samtals} stig`;
    syna("fbskilabod", (timinn ? "Tíminn er búinn! " : "") + `${rett} af ${svor.length} rétt.` + (rett === svor.length ? " Fullkomið! ★" : ""), rett === svor.length ? "gott" : "aths");
    $("fbathuga").hidden = true;
    $("fbnaest").hidden = false;
    $("fbnaest").textContent = !aefing && nr + 1 >= rod.length ? "Sjá niðurstöðu" : "Næsta orð";
    $("fbnaest").focus();
  }
  $("fbathuga").addEventListener("click", () => meta());
  $("fbnaest").addEventListener("click", () => { nr++; if (!aefing && nr >= rod.length) endir(); else spurning(); });
  $("fbhaetta").addEventListener("click", () => { gangur = false; skjar("fbval"); flipar(); $("fbbyrja").focus(); });
  const MANUDIR = "janúar febrúar mars apríl maí júní júlí ágúst september október nóvember desember".split(" ");
  function endir() {
    const x = { stig: samtals, af: hamark, dags: `${new Date().getDate()}. ${MANUDIR[new Date().getMonth()]}` };
    const n = stig[val].nafn, fyrra = (met[n] || [])[0];
    met[n] = [...(met[n] || []), x].sort((a, b) => b.stig - a.stig).slice(0, 5);
    vista(LYKILL, met);
    const metid = samtals > 0 && (!fyrra || samtals > fyrra.stig);
    $("fbendtitill").textContent = `${samtals} af ${hamark} stigum`;
    $("fbendtexti").textContent = samtals === hamark ? "Allt rétt. Þú kannt þetta utan að! ★" : metid ? "Þetta er besta skorið þitt hingað til! ★" : "Vel gert. Reyndu aftur og bættu skorið!";
    tafla("fbendtafla", x);
    skjar("fbend"); $("fbaftur").focus();
    if (metid || samtals === hamark) gledi();
  }
  $("fbaftur").addEventListener("click", byrja);
  $("fbtilbaka").addEventListener("click", () => { skjar("fbval"); flipar(); $("fbbyrja").focus(); });
  $("fbkeppni").addEventListener("click", () => { aefing = false; flipar(); });
  $("fbaefing").addEventListener("click", () => { aefing = true; flipar(); });
  $("fbbyrja").addEventListener("click", byrja);
  $("fbleikur").addEventListener("submit", e => e.preventDefault());
  skjar("fbval"); flipar();
})();

/* ==================== SAMEIGINLEGT FYRIR SPURNINGALEIKINA ==================== */
const takki = (texti, gera, flokkur = "takki") => {
  const b = ny("button", { type: "button", className: flokkur, textContent: texti });
  b.addEventListener("click", () => gera(b));
  return b;
};
const p = (texti, flokkur = "") => ny("p", { textContent: texti, className: flokkur });
const takkarod = (...t) => ny("div", { className: "leiktakkar" }, ...t);
function skjar(el, ...born) {
  el.replaceChildren(...born);
  if (!virk(el.parentElement.dataset.sida)) return;
  scrollTo(0, 0);
  const h = el.querySelector("h3");
  if (h) { h.tabIndex = -1; h.style.outline = "none"; h.focus({ preventScroll: true }); }
}
function stika(buid, alls, stig, nuna = Math.min(buid + 1, alls)) {
  const i = ny("i"), rond = ny("div", { className: "fbrond" }, i);
  i.style.transform = `scaleX(${buid / alls})`;
  rond.setAttribute("role", "progressbar"); rond.setAttribute("aria-label", "Framvinda");
  rond.setAttribute("aria-valuemin", 0); rond.setAttribute("aria-valuemax", alls); rond.setAttribute("aria-valuenow", buid);
  return ny("div", { className: "framvinda" }, ny("div", { className: "fbhaus" }, ny("span", { textContent: `${nuna} / ${alls}` }), ny("b", { textContent: `${stig} stig` })), rond);
}
function flipaval(heiti, nofn, valid, velja) {
  const d = ny("div", { className: "flipar" });
  d.setAttribute("role", "group"); d.setAttribute("aria-label", heiti);
  nofn.forEach((t, i) => {
    const b = takki(t, () => { [...d.children].forEach((c, j) => c.setAttribute("aria-pressed", j === i)); velja(i); }, "flipi");
    b.setAttribute("aria-pressed", i === valid);
    d.append(b);
  });
  return ny("div", { className: "valrod" }, ny("b", { textContent: heiti }), d);
}
function efni(texti) {
  const ut = [];
  for (const l of texti.split(/\r?\n/)) {
    const t = l.trim().normalize("NFC"), m = t.match(/^==+\s*(.+?)\s*==+$/);
    if (m) ut.push({ nafn: m[1], linur: [] });
    else if (t && ut.length) ut.at(-1).linur.push(t);
  }
  return ut;
}
const metid = (lykill, hamur) => { const m = lesa(lykill, {})[hamur]; return m ? `Besta skor: ${m.stig} / ${m.af}` : "Ekkert skor komið enn."; };
function nidurstada(el, { lykill, hamur, stig, af, radir, aftur, velja }) {
  const met = lesa(lykill, {}), fyrra = met[hamur], nytt = stig > 0 && (!fyrra || stig / af > fyrra.stig / fyrra.af);
  if (nytt) { met[hamur] = { stig, af }; vista(lykill, met); }
  const rod = r => ny("li", { className: r.ok ? "rett" : "rangt" },
    ny("span", { className: "merki", textContent: r.ok ? "✓" : "✗" }),
    ny("div", {}, ny("b", { textContent: r.spurning }), ny("span", { textContent: r.svar })));
  const rong = radir.filter(r => !r.ok), rett = radir.filter(r => r.ok);
  const hluti = (heiti, l) => l.length ? [ny("h4", { textContent: heiti }), ny("ul", { className: "yfirlit" }, ...l.map(rod))] : [];
  skjar(el, ny("h3", { textContent: `${stig} af ${af} stigum` }),
    p(stig === af ? "Allt rétt. Þú kannt þetta utan að! ★" : nytt ? "Þetta er besta skorið þitt hingað til! ★" : `Vel gert! ${metid(lykill, hamur)}`),
    takkarod(takki("Spila aftur", aftur, "takki adal"), takki("Velja annað", velja)),
    ny("div", { className: "fbtafla" }, ...hluti("Röng svör", rong), ...hluti("Rétt svör", rett)));
  if (nytt || stig === af) gledi();
}
// Talnatakkarnir 1–4 velja svar
document.addEventListener("keydown", e => {
  if (e.ctrlKey || e.metaKey || e.altKey || !/^[1-9]$/.test(e.key) || !virk(rot.dataset.sida)) return;
  document.querySelectorAll(`.sida[data-sida="${rot.dataset.sida}"] .svarval button:not(:disabled)`)[e.key - 1]?.click();
});
// Svarmöguleikar: læsast þegar valið er, rétta svarið verður grænt
function svarval(kostir, rett, buid) {
  const d = ny("div", { className: "svarval" });
  d.append(...kostir.map(k => takki(k, b => {
    for (const x of d.children) { x.disabled = true; if (x.textContent === rett) x.classList.add("rett"); }
    if (k !== rett) b.classList.add("rangt");
    buid(k);
  }, "svartakki")));
  return d;
}
const skilabod = () => { const s = ny("p", { className: "leikskilabod" }); s.setAttribute("role", "status"); s.setAttribute("aria-live", "polite"); return s; };
const setja = (s, t, ok) => { s.textContent = (ok ? "✓ " : "✗ ") + t; s.className = "leikskilabod " + (ok ? "jakvaett" : "neikvaett"); };

/* ==================== SAMHEITI OG ANDHEITI ==================== */
(() => {
  const el = $("shleikur"), LYKILL = "ordajol-samheiti", RODSTAERD = 5;
  if (typeof SAMHEITI === "undefined" || typeof ANDHEITI === "undefined") return skjar(el, p("Villa í skránni samheiti-efni.js. Athugaðu hvort táknið ` hafi óvart farið inn í textann."));
  const ALLS = typeof SAMHEITI_FJOLDI === "number" ? SAMHEITI_FJOLDI : 15;
  const por = (texti, tegund) => efni(texti).flatMap(h => h.linur.map(l => {
    const m = l.match(/^(.+?)\s*=\s*(.+)$/);
    return m && { a: m[1], b: m[2], hopur: h.nafn, tegund };
  })).filter(Boolean);
  const OLL = [por(SAMHEITI, "samheiti"), por(ANDHEITI, "andheiti")];
  if (OLL.some(l => l.length < RODSTAERD)) return skjar(el, p("Það vantar orð í skrána samheiti-efni.js."));
  const HAMIR = ["Pörun", "Fjölval"], TEGUNDIR = ["Samheiti", "Andheiti", "Bæði"];
  let hamur = 0, tegund = 0, stig, radir;

  function byrjun() {
    const met = p("");
    const uppf = () => { met.textContent = metid(LYKILL, `${HAMIR[hamur]} ${TEGUNDIR[tegund]}`); };
    uppf();
    skjar(el, ny("h3", { textContent: "Samheiti og andheiti" }),
      p("Samheiti þýða það sama, eins og stór og mikill. Andheiti eru andstæður, eins og heitur og kaldur."),
      flipaval("Leikur", HAMIR, hamur, i => { hamur = i; uppf(); }),
      flipaval("Orð", TEGUNDIR, tegund, i => { tegund = i; uppf(); }),
      met, takki("Byrja", byrja, "takki adal"));
  }
  function byrja() {
    stig = 0; radir = [];
    if (hamur === 0) {
      const bunkar = OLL.map(stokka), lotur = [];
      for (let n = 0; n < Math.max(1, Math.round(ALLS / RODSTAERD)); n++) {
        const t = tegund === 2 ? n % 2 : tegund;
        if (bunkar[t].length >= RODSTAERD) lotur.push(bunkar[t].splice(0, RODSTAERD));
      }
      porun(lotur, 0, 0);
    } else fjolval(stokka(tegund === 2 ? OLL.flat() : OLL[tegund]).slice(0, ALLS), 0);
  }
  const lok = af => nidurstada(el, { lykill: LYKILL, hamur: `${HAMIR[hamur]} ${TEGUNDIR[tegund]}`, stig, af, radir, aftur: byrja, velja: byrjun });

  function porun(lotur, nr, buid) {
    if (nr >= lotur.length) return lok(buid);
    const lota = lotur[nr], alls = lotur.length * RODSTAERD, rangt = new Set(), skil = skilabod();
    const framv = ny("div", { className: "framvinda" }, stika(buid, alls, stig));
    const afram = takki(nr + 1 < lotur.length ? "Áfram" : "Sjá niðurstöðu", () => porun(lotur, nr + 1, buid), "takki adal");
    afram.hidden = true;
    let valinn = null, eftir = lota.length;
    const losa = () => { if (valinn) { valinn.classList.remove("valinn"); valinn.setAttribute("aria-pressed", "false"); } valinn = null; };
    const gera = (par, hlid) => {
      const b = takki(par[hlid], () => {
        if (valinn === b) return losa();
        if (!valinn || valinn.hlid === hlid) { losa(); valinn = b; b.classList.add("valinn"); b.setAttribute("aria-pressed", "true"); return; }
        const annar = valinn; losa();
        const v = hlid === "a" ? b : annar, h = hlid === "a" ? annar : b;   // vinstri og hægri
        const ok = v.par === h.par || v.par.b === h.textContent;
        if (!ok) {
          rangt.add(v.par);
          setja(skil, `${v.textContent} og ${h.textContent} passa ekki saman.`, false);
          for (const x of [v, h]) { x.classList.add("rangt"); setTimeout(() => x.classList.remove("rangt"), 800); }
          return;
        }
        for (const x of [v, h]) { x.classList.remove("rangt"); x.classList.add("rett"); x.disabled = true; }
        const hreint = !rangt.has(v.par);
        if (hreint) stig++;
        radir.push({ ok: hreint, spurning: `${v.par.a} – ${v.par.b}`, svar: hreint ? "" : "Þú fannst þetta ekki í fyrstu tilraun." });
        buid++; eftir--;
        setja(skil, `${v.par.a} og ${v.par.b} eru ${v.par.tegund}.`, true);
        framv.replaceChildren(stika(buid, alls, stig));
        if (!eftir) { afram.hidden = false; afram.focus(); } else d1.querySelector("button:not(:disabled)")?.focus({ preventScroll: true });
      }, "svartakki");
      b.hlid = hlid; b.par = par; b.setAttribute("aria-pressed", "false");
      return b;
    };
    const d1 = ny("div", {}, ...stokka(lota).map(x => gera(x, "a"))), d2 = ny("div", {}, ...stokka(lota).map(x => gera(x, "b")));
    skjar(el, framv, ny("h3", { textContent: `Tengdu ${lota[0].tegund}` }), p("Smelltu á orð vinstra megin og svo það sem passar hægra megin."),
      ny("div", { className: "porun" }, d1, d2), skil, takkarod(afram, takki("Hætta", byrjun)));
  }

  function fjolval(rod, nr) {
    if (nr >= rod.length) return lok(rod.length);
    const x = rod[nr], [spurt, rett] = slembi(2) ? [x.a, x.b] : [x.b, x.a];
    const tengd = new Set([spurt, rett]);
    OLL.flat().forEach(q => { if ([q.a, q.b].includes(spurt)) { tengd.add(q.a); if (q.tegund === x.tegund) tengd.add(q.b); } });
    const ord = l => stokka([...new Set(l.flatMap(q => [q.a, q.b]))].filter(o => !tengd.has(o)));
    const lista = OLL[x.tegund === "samheiti" ? 0 : 1];
    const rong = [...new Set([...ord(lista.filter(q => q.hopur === x.hopur)), ...ord(lista)])].slice(0, 3);
    const skil = skilabod(), naest = takki(nr + 1 < rod.length ? "Næsta" : "Sjá niðurstöðu", () => fjolval(rod, nr + 1), "takki adal");
    naest.hidden = true;
    const framv = ny("div", { className: "framvinda" }, stika(nr, rod.length, stig));
    skjar(el, framv, ny("div", {}, p(`Hvert er ${x.tegund === "samheiti" ? "samheiti" : "andheiti"}?`), ny("h3", { textContent: spurt, className: "spurtord" })),
      svarval(stokka([rett, ...rong]), rett, k => {
        const ok = k === rett;
        if (ok) stig++;
        framv.replaceChildren(stika(nr + 1, rod.length, stig, nr + 1));
        radir.push({ ok, spurning: `${spurt} – ${rett} (${x.tegund})`, svar: ok ? "" : `Þú svaraðir: ${k}` });
        setja(skil, ok ? "Rétt!" : `Rétt svar er ${rett}.`, ok);
        naest.hidden = false; naest.focus();
      }), skil, takkarod(naest, takki("Hætta", byrjun)));
  }
  byrjun();
})();

/* ==================== STAFSETNING ==================== */
(() => {
  const el = $("stleikur"), LYKILL = "ordajol-stafsetning";
  if (typeof STAFSETNING === "undefined") return skjar(el, p("Villa í skránni stafsetning-efni.js. Athugaðu hvort táknið ` hafi óvart farið inn í textann."));
  const ALLS = typeof STAFSETNING_FJOLDI === "number" ? STAFSETNING_FJOLDI : 15;
  const allt = efni(STAFSETNING), textar = allt.filter(f => lag(f.nafn) === "villuleit").flatMap(f => f.linur).filter(l => /\[[^\]|]+\|[^\]]+\]/.test(l));
  const flokkar = allt.filter(f => lag(f.nafn) !== "villuleit").map(f => ({ nafn: f.nafn, ord: f.linur.map(l => {
    const m = l.match(/^(.*_.*?)\s*=\s*([^;]+?)\s*(?:;\s*(.*))?$/);
    const kostir = m ? m[2].split("/").map(s => s.trim()).filter(Boolean) : [];
    return kostir.length > 1 ? { ord: m[1], rett: kostir[0], kostir, regla: m[3] || "", flokkur: f.nafn } : null;
  }).filter(Boolean) })).filter(f => f.ord.length);
  if (!flokkar.length) return skjar(el, p("Það vantar orð í skrána stafsetning-efni.js."));
  const NOFN = [...flokkar.map(f => f.nafn), "Allt blandað"];
  let val = NOFN.length - 1, stig, af, radir;

  function byrjun() {
    const met = p("");
    const uppf = () => { met.textContent = metid(LYKILL, NOFN[val]); };
    uppf();
    skjar(el, ny("h3", { textContent: "Kanntu að stafsetja?" }), p("Veldu stafinn sem vantar. Í lokin er villuleit þar sem þú finnur fimm villur í stuttum texta."),
      flipaval("Flokkur", NOFN, val, i => { val = i; uppf(); }), met, takki("Byrja", byrja, "takki adal"));
  }
  function byrja() {
    stig = 0; radir = [];
    const rod = stokka(val < flokkar.length ? flokkar[val].ord : flokkar.flatMap(f => f.ord)).slice(0, ALLS);
    const texti = textar.length ? textar[slembi(textar.length)] : null;
    af = rod.length;
    spurning(rod, 0, texti);
  }
  function spurning(rod, nr, texti) {
    if (nr >= rod.length) return texti ? villuleit(texti) : lok();
    const x = rod[nr], [fyrir, eftir] = x.ord.split("_"), eyda = ny("span", { className: "eyda", textContent: " " });
    eyda.setAttribute("aria-label", "eyða");
    const skil = skilabod(), regla = p("", "regla");
    const sidasta = nr + 1 >= rod.length, naest = takki(!sidasta ? "Næsta" : texti ? "Í villuleit" : "Sjá niðurstöðu", () => spurning(rod, nr + 1, texti), "takki adal");
    naest.hidden = true; regla.hidden = true;
    const framv = ny("div", { className: "framvinda" }, stika(nr, rod.length, stig));
    skjar(el, framv, p(x.flokkur, "smatt"), ny("h3", { className: "stafsetja" }, fyrir, eyda, eftir),
      svarval(/^\p{Lu}/u.test(x.kostir.join("")) || /\p{Lu}/u.test(x.kostir.join("")) ? [...x.kostir].sort() : stokka(x.kostir), x.rett, k => {
        const ok = k === x.rett, heilt = fyrir + x.rett + eftir;
        if (ok) stig++;
        framv.replaceChildren(stika(nr + 1, rod.length, stig, nr + 1));
        eyda.textContent = x.rett; eyda.classList.add("fyllt"); eyda.removeAttribute("aria-label");
        radir.push({ ok, spurning: heilt, svar: ok ? "" : `Þú skrifaðir: ${fyrir + k + eftir}. ${x.regla}` });
        setja(skil, ok ? "Rétt!" : `Rétt er: ${heilt}`, ok);
        regla.textContent = x.regla; regla.hidden = !x.regla;
        naest.hidden = false; naest.focus();
      }), skil, regla, takkarod(naest, takki("Hætta", byrjun)));
  }
  function villuleit(texti) {
    const bitar = texti.match(/[^\s[]*\[[^\]]*\]\S*|\S+/g).map(t => {
      const m = t.match(/^([^[]*)\[([^|\]]+)\|([^\]]+)\](.*)$/);
      return m ? { synt: m[1] + m[2] + m[4], rett: m[3], rangt: m[2] } : { synt: t };
    });
    const villur = bitar.filter(b => b.rett).length, teljari = p("", "smatt"), skil = skilabod();
    const telja = () => { const n = bitar.filter(b => b.valid).length; teljari.textContent = `Þú hefur valið ${fjoldi(n, "orð", "orð")} af ${villur}.`; };
    const texta = ny("p", { className: "villutexti" });
    for (const b of bitar) {
      b.takki = takki(b.synt, () => { b.valid = !b.valid; b.takki.setAttribute("aria-pressed", b.valid); telja(); }, "ordtakki");
      b.takki.setAttribute("aria-pressed", "false");
      texta.append(b.takki, " ");
    }
    const naest = takki("Sjá niðurstöðu", () => lok(), "takki adal");
    naest.hidden = true;
    const athuga = takki("Athuga", () => {
      let fundnar = 0, otharfar = 0;
      for (const b of bitar) {
        b.takki.disabled = true;
        if (b.rett) {
          if (b.valid) fundnar++;
          b.takki.classList.add(b.valid ? "rett" : "misst");
          b.takki.append(ny("small", { textContent: b.rett }));
          radir.push({ ok: !!b.valid, spurning: b.rett, svar: b.valid ? "" : `Þú fannst ekki villuna: ${b.rangt}` });
        } else if (b.valid) {
          otharfar++; b.takki.classList.add("rangt");
          radir.push({ ok: false, spurning: b.synt.replace(/[^\p{L}]/gu, ""), svar: "Þetta orð var rétt skrifað." });
        }
      }
      stig += Math.max(0, fundnar - otharfar); af += villur;
      setja(skil, `Þú fannst ${fundnar} af ${villur} villum.` + (otharfar ? ` ${fjoldi(otharfar, "orð var", "orð voru")} rétt og kostuðu stig.` : ""), fundnar === villur && !otharfar);
      teljari.hidden = true; athuga.hidden = true; naest.hidden = false; naest.focus();
    }, "takki adal");
    telja();
    skjar(el, ny("h3", { textContent: "Villuleit" }), p(`Í textanum eru ${villur} stafsetningarvillur. Smelltu á orðin sem eru vitlaus.`), texta, teljari, skil, takkarod(athuga, naest, takki("Hætta", byrjun)));
  }
  const lok = () => nidurstada(el, { lykill: LYKILL, hamur: NOFN[val], stig, af, radir, aftur: byrja, velja: byrjun });
  byrjun();
})();

/* ==================== ORÐFLOKKAGREINING ==================== */
(() => {
  const el = $("ofleikur"), LYKILL = "ordajol-ordflokkar";
  const FLOKKAR = {
    no: ["nafnorð", "#b9dcff", "Heiti á fólki, dýrum, hlutum og hugmyndum. Það er hægt að bæta greini við flest þeirra.", "jól, hestur, Anna, gleði"],
    lo: ["lýsingarorð", "#ffe08a", "Lýsir því hvernig eitthvað er. Flest er hægt að stigbreyta.", "stór, fallegur, kaldur"],
    so: ["sögn", "#ffc4ba", "Segir hvað einhver gerir eða hvað gerist. Hægt er að setja „að“ fyrir framan.", "hlaupa, borðar, var, vill"],
    fn: ["fornafn", "#dccbf7", "Kemur í stað nafnorðs eða stendur með því.", "ég, þú, hún, þessi, minn, einhver"],
    to: ["töluorð", "#c5edc1", "Segir hve margir eða númer hvað.", "einn, tveir, þrettán, fjórði"],
    gr: ["greinir", "#f8cbe8", "Lausi greinirinn stendur á undan lýsingarorði og nafnorði.", "hinn, hin, hið"],
    ao: ["atviksorð", "#ffd2a6", "Segir hvernig, hvar eða hvenær. Fallbeygist ekki.", "hratt, hér, nú, mjög, ekki, alltaf"],
    fs: ["forsetning", "#b4ebe4", "Stendur með fallorði og stýrir falli á því.", "í, á, um, frá, til, við, undir"],
    st: ["samtenging", "#d9dee8", "Tengir saman orð eða setningar.", "og, en, eða, ef, þegar, hvort"],
    nh: ["nafnháttarmerki", "#e6d3b8", "Orðið „að“ á undan sögn í nafnhætti.", "að syngja, að baka"],
    uh: ["upphrópun", "#e6ee8c", "Orð sem við hrópum eða segjum snöggt.", "æ, úff, vá, hæ"],
  };
  if (typeof ORDFLOKKAR === "undefined") return skjar(el, p("Villa í skránni ordflokkar-efni.js. Athugaðu hvort táknið ` hafi óvart farið inn í textann."));
  const gallar = [], FJOLDI = typeof ORDFLOKKAR_FJOLDI === "number" ? ORDFLOKKAR_FJOLDI : 5;
  const stigin = efni(ORDFLOKKAR).map(s => ({ nafn: s.nafn, setningar: s.linur.map(l => {
    const ord = l.split(/\s+/).map(t => { const m = t.match(/^(.+)\/([a-z|]+)$/); return m && m[2].split("|").every(k => FLOKKAR[k]) ? { texti: m[1], rett: m[2].split("|") } : null; });
    if (ord.every(Boolean)) return ord;
    gallar.push(l.replace(/\/[a-z|]+/g, "")); return null;
  }).filter(Boolean) })).filter(s => s.setningar.length);
  if (!stigin.length) return skjar(el, p("Það vantar setningar í skrána ordflokkar-efni.js."));
  const bert = o => o.replace(/[^\p{L}-]/gu, "");
  const nafnF = l => l.map(k => FLOKKAR[k][0]).join(" eða ");
  let val = 0, stig, af, radir;

  function byrjun() {
    const met = p("");
    const uppf = () => { met.textContent = metid(LYKILL, stigin[val].nafn); };
    uppf();
    skjar(el, ny("h3", { textContent: "Í hvaða orðflokki er orðið?" }), p("Smelltu á orð í setningunni og veldu orðflokk. Þú færð eitt stig fyrir hvert rétt orð."),
      flipaval("Stig", stigin.map(s => s.nafn), val, i => { val = i; uppf(); }), met, takki("Byrja", byrja, "takki adal"),
      ...(gallar.length ? [p(`Þessar setningar eru ekki rétt merktar í ordflokkar-efni.js: ${gallar.join(" · ")}`, "regla")] : []));
  }
  function byrja() {
    stig = 0; af = 0; radir = [];
    const rod = stokka(stigin[val].setningar).slice(0, FJOLDI);
    // Á stigi sem notar bara fáa orðflokka sjást bara þeir
    const notadir = new Set(stigin[val].setningar.flat().flatMap(o => o.rett));
    const bord = Object.keys(FLOKKAR).filter(k => notadir.size <= 4 ? notadir.has(k) : true);
    setning(rod, 0, bord);
  }
  function setning(rod, nr, bord) {
    if (nr >= rod.length) return nidurstada(el, { lykill: LYKILL, hamur: stigin[val].nafn, stig, af, radir, aftur: byrja, velja: byrjun });
    const ord = rod[nr].map(o => ({ ...o, valid: null })), skil = skilabod();
    let nuna = 0;
    const athuga = takki("Athuga", meta, "takki adal"), naest = takki(nr + 1 < rod.length ? "Næsta setning" : "Sjá niðurstöðu", () => setning(rod, nr + 1, bord), "takki adal");
    naest.hidden = true;
    const hjalp = ny("dl", { className: "hjalp", hidden: true }, ...bord.map(k => ny("div", {}, ny("dt", { textContent: FLOKKAR[k][0] }), ny("dd", {}, FLOKKAR[k][2] + " ", ny("i", { textContent: "Dæmi: " + FLOKKAR[k][3] })))));
    [...hjalp.children].forEach((d, i) => d.style.setProperty("--l", FLOKKAR[bord[i]][1]));
    const hjalpTakki = takki("Hjálp", b => { hjalp.hidden = !hjalp.hidden; b.setAttribute("aria-expanded", !hjalp.hidden); });
    hjalpTakki.setAttribute("aria-expanded", "false");
    ord.forEach((o, i) => {
      o.merki = ny("small", { textContent: " " });
      o.takki = takki("", () => { nuna = i; syn(); }, "ordtakki");
      o.takki.append(ny("span", { textContent: o.texti }), o.merki);
    });
    const litir = ny("div", { className: "flokkar" }, ...bord.map(k => {
      const b = takki(FLOKKAR[k][0], () => {
        ord[nuna].valid = k;
        const n = [...ord.keys()].map(j => (nuna + 1 + j) % ord.length).find(j => !ord[j].valid);
        if (n !== undefined) nuna = n; else athuga.focus({ preventScroll: true });
        syn();
      }, "flokkur");
      b.style.setProperty("--l", FLOKKAR[k][1]);
      return b;
    }));
    const heiti = p("", "smatt"); heiti.setAttribute("aria-live", "polite");
    function syn() {
      ord.forEach((o, i) => {
        o.takki.setAttribute("aria-pressed", i === nuna);
        o.takki.style.background = o.valid ? FLOKKAR[o.valid][1] : "";
        o.merki.textContent = o.valid ? FLOKKAR[o.valid][0] : " ";
      });
      athuga.disabled = ord.some(o => !o.valid);
      heiti.textContent = `Orðið er: ${bert(ord[nuna].texti)}`;
    }
    function meta() {
      let rett = 0;
      for (const o of ord) {
        const ok = o.rett.includes(o.valid);
        if (ok) rett++;
        o.takki.disabled = true; o.takki.style.background = ""; o.takki.removeAttribute("aria-pressed");
        o.takki.classList.add(ok ? "rett" : "rangt");
        o.merki.textContent = ok ? `✓ ${FLOKKAR[o.valid][0]}` : `✗ ${nafnF(o.rett)}`;
        if (!ok) radir.push({ ok, spurning: `${bert(o.texti)} – ${nafnF(o.rett)}`, svar: `Þú valdir ${FLOKKAR[o.valid][0]}. Setningin: ${ord.map(q => q.texti).join(" ")}` });
      }
      const rettOrd = ord.filter(o => o.rett.includes(o.valid));
      if (rettOrd.length) radir.push({ ok: true, spurning: ord.map(q => q.texti).join(" "), svar: rettOrd.map(o => `${bert(o.texti)}: ${FLOKKAR[o.valid][0]}`).join(", ") });
      stig += rett; af += ord.length;
      setja(skil, `${rett} af ${ord.length} rétt.`, rett === ord.length);
      framv.replaceChildren(stika(nr + 1, rod.length, stig, nr + 1));
      litir.hidden = true; heiti.hidden = true; athuga.hidden = true; naest.hidden = false; naest.focus({ preventScroll: true });
    }
    const framv = ny("div", { className: "framvinda" }, stika(nr, rod.length, stig));
    syn();
    skjar(el, framv, ny("h3", { textContent: "Greindu setninguna", className: "minni" }), ny("div", { className: "setning" }, ...ord.map(o => o.takki)), heiti, litir, skil, takkarod(athuga, naest, hjalpTakki, takki("Hætta", byrjun)), hjalp);
  }
  byrjun();
})();
})();
