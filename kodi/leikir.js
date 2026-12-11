/* Allir leikirnir nema Orðla – hér þarftu ekki að breyta neinu.
   Orðin eru í skránum í möppunni efni. */
(() => {
"use strict";
const $ = id => document.getElementById(id), rot = document.documentElement;
const rolegt = matchMedia("(prefers-reduced-motion: reduce)");
const virk = sida => rot.dataset.sida === sida && !rot.classList.contains("heima") && !document.hidden && !document.querySelector("dialog[open]");
const lesa = (k, annars) => { try { return JSON.parse(localStorage.getItem(k)) ?? annars; } catch { return annars; } };
const vista = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const ny = (tag, eig = {}, ...born) => { const e = Object.assign(document.createElement(tag), eig); e.append(...born); return e; };
const slembi = n => Math.floor(Math.random() * n);
const stokka = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = slembi(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const timi = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const lag = s => s.normalize("NFC").toLocaleLowerCase("is");
const hreinsa = s => lag(s).replace(/[^\p{L}]/gu, "");
const fjoldi = (n, et, ft) => `${n} ${n % 10 === 1 && n % 100 !== 11 ? et : ft}`;
const gefa = (leikur, stig, af, hamur) => window.stjornukerfi ? stjornukerfi.gefa(leikur, stjornukerfi.hlutfall(stig, af), hamur) : "";
// Hver hluti leiks (stig, flokkur) á sínar þrjár stjörnur
const skraHami = (leikur, hamir) => window.stjornukerfi?.skra(leikur, hamir);
const stjornur = (leikur, hamur) => window.stjornukerfi ? stjornukerfi.mynd(stjornukerfi.fjoldi(leikur, hamur)) : "";
const villa = (id, t) => { $(id).textContent = t; $(id).hidden = false; };
const syna = (id, t, flokkur = "") => { $(id).textContent = t; $(id).className = "leikskilabod " + flokkur; };

// Spurningar úr leikjunum sem keppnin (tveir leikmenn) notar líka
const SPURNINGAR = [];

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
  if (typeof KROSSGATA === "undefined") return villa("kgvilla", "Villa í skránni efni/krossgata.js. Athugaðu hvort táknið ` hafi óvart farið inn í textann.");
  const safn = [...new Map(KROSSGATA.split(/\r?\n/).map(l => {
    const i = l.indexOf("=");
    return i < 0 ? null : { o: hreinsa(l.slice(0, i)), v: l.slice(i + 1).trim() };
  }).filter(x => x && x.v && [...x.o].length >= 3 && [...x.o].length <= 12).map(x => [x.o, x])).values()];
  if (safn.length < 2) return villa("kgvilla", "Það vantar orð í skrána efni/krossgata.js.");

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
    g = { ord: r.ord, b: r.b, h: r.h, sek: 0, stafir: {}, synt: [], hjalp: false, buin: false };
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
  function klukkan() {
    $("kgklukka").replaceChildren(timi(g.sek || 0), " ", ny("span", { textContent: window.stjornukerfi && !g.buin ? stjornukerfi.mynd(stjornukerfi.krossgata(g.sek || 0, g.hjalp)) : "" }));
  }
  setInterval(() => {
    if (g.buin || !virk("krossgata")) return;
    g.sek = (g.sek || 0) + 1; klukkan();
    if (g.sek % 5 === 0) geyma();
  }, 1000);
  function stada() {
    klukkan();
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
    // Ef meira en helmingur reitanna var sýndur fæst engin stjarna
    const stjornur = window.stjornukerfi && g.synt.length * 2 <= reitir.size ? " " + stjornukerfi.gefa("krossgata", stjornukerfi.krossgata(g.sek || 0, g.hjalp)) : "";
    syna("kgskilabod", `${g.hjalp ? "Rétt!" : "Frábært!"} Þú kláraðir krossgátuna á ${timi(g.sek || 0)}.${stjornur}`, "gott");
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

/* ==================== FALLBEYGINGAR ==================== */
(() => {
  const LYKILL = "ordajol-fallbeyging", FOLL = [["Nefnifall", "hér er"], ["Þolfall", "um"], ["Þágufall", "frá"], ["Eignarfall", "til"]];
  if (typeof FALLBEYGINGAR === "undefined") return villa("fbvilla", "Villa í skránni efni/fallbeygingar.js. Athugaðu hvort táknið ` hafi óvart farið inn í textann.");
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
  if (gallar.length) villa("fbvilla", `Þessi orð vantar einhverja fallmynd í efni/fallbeygingar.js: ${gallar.join(", ")}.`);
  if (!stig.length) return gallar.length || villa("fbvilla", "Það vantar orð í skrána efni/fallbeygingar.js.");

  let met = lesa(LYKILL, {}), val = 0, aefing = false, rod, nr, samtals, hamark, sek, gangur = false, svor, ordid, medGreini;
  const LYSING = ["án greinis", "með greini", "ýmist án greinis eða með greini"];
  const skjar = n => { for (const id of ["fbval", "fbleikur", "fbend"]) $(id).hidden = id !== n; };

  function flipar() {
    $("fbstig").replaceChildren(...stig.map((s, i) => {
      const b = ny("button", { type: "button", className: "flipi", textContent: s.nafn });
      b.setAttribute("aria-pressed", i === val);
      b.addEventListener("click", () => { val = i; flipar(); $("fbstig").children[i].focus(); });
      return b;
    }));
    $("fblysing").textContent = `${stig[val].nafn}: ${LYSING[Math.min(val, 2)]}. ` + (aefing ? "Engin klukka og engar stjörnur." : `${stjornur("fallbeyging", stig[val].nafn)} ${fjoldi(Math.min(ORDAFJOLDI, stig[val].ord.length), "orð", "orð")}, ${TIMI} sekúndur á hvert orð.`);
    [["fbkeppni", !aefing], ["fbaefing", aefing]].forEach(([id, v]) => $(id).setAttribute("aria-pressed", v));
    tafla("fbtafla");
  }
  function tafla(id, nyjast) {
    const l = met[stig[val].nafn] || [];
    $(id).replaceChildren(ny("h4", { textContent: `Stigatafla: ${stig[val].nafn}` }),
      l.length ? ny("ol", {}, ...l.map(x => ny("li", { className: x === nyjast ? "nyjast" : "" }, ny("b", { textContent: `${x.stig} / ${x.af} stig` }), ny("span", { textContent: x.dags }))))
        : ny("p", { textContent: "Engin stig komin enn. Spilaðu fyrsta leikinn!" }));
  }
  /* Útskýringar á röngum svörum */
  const HEITI = ["nefnifall", "þolfall", "þágufall", "eignarfall"], TOLUR = ["eintala", "fleirtala"], FRAMAN = [["hér er", "hér eru"], ["um", "um"], ["frá", "frá"], ["til", "til"]];
  const einfalt = t => lag(t).replace(/ð/g, "d").replace(/þ/g, "th").replace(/æ/g, "ae").normalize("NFD").replace(/\p{M}/gu, "");
  const einN = t => t.replace(/n+/g, "n");
  const kyn = w => { const e = w["eintala með greini"][0][0]; return e.endsWith("ð") ? "hk" : e.endsWith("nn") ? "kk" : "kvk"; };
  function regla(w, i, d, gr) {
    if (d && i === 2) return `Þágufall fleirtölu endar nær alltaf á -${gr ? "unum" : "um"}.`;
    if (d && i === 3) return `Eignarfall fleirtölu endar nær alltaf á -${gr ? "anna" : "a"}.`;
    if (i < 2 && kyn(w) === "hk") return "Í hvorugkyni eru nefnifall og þolfall eins.";
    if (i < 2 && d && kyn(w) === "kvk") return "Í fleirtölu kvenkynsorða eru nefnifall og þolfall eins.";
    return "";
  }
  function reglaN(w, i, d) {
    const k = kyn(w);
    if (d) return i === 3 ? "Eignarfall fleirtölu með greini endar á -nna." : "";
    if (k === "kk" && i < 2) return "Karlkynsorð með greini enda á -nn í nefnifalli og þolfalli.";
    if (k === "kvk") return i < 2 ? "Kvenkynsorð með greini hafa eitt n í nefnifalli og þolfalli." : "Kvenkynsorð með greini hafa nn í þágufalli og eignarfalli.";
    return "";
  }
  // Skilar t.d. „hestur“ er nefnifall í eintölu. Á eftir „um“ kemur þolfall.
  function skyra(w, i, d, gr, svar) {
    const t = lag(svar.trim()), rett = w[TOLUR[d] + (gr ? " með greini" : "")][i];
    const framan = FRAMAN[i][d], stjorn = `Á eftir „${framan}“ kemur ${HEITI[i]}.`;
    const eru = (j, e, g) => w[TOLUR[e] + (g ? " með greini" : "")][j].includes(t);
    if (eru(i, d, !gr)) return `„${t}“ er ${gr ? "án greinis" : "með greini"}, en hér á að vera ${gr ? "með greini" : "án greinis"}.`;
    if (eru(i, 1 - d, gr)) return `„${t}“ er ${TOLUR[1 - d]}, en hér á að vera ${TOLUR[d]}.`;
    for (const [e, g] of [[d, gr], [1 - d, gr], [d, !gr], [1 - d, !gr]]) for (let j = 0; j < 4; j++) if (eru(j, e, g))
      return `„${t}“ er ${HEITI[j]} í ${e ? "fleirtölu" : "eintölu"}${g && !gr ? " með greini" : !g && gr ? " án greinis" : ""}. ${stjorn} ${regla(w, i, d, gr)}`.trim();
    if (rett.some(r => einfalt(r) === einfalt(t))) return "Næstum því! Athugaðu íslensku stafina (á, ð, þ, æ, ö …).";
    if (gr && rett.some(r => einN(r) === einN(t))) return `Athugaðu hvort á að vera n eða nn. ${reglaN(w, i, d)}`.trim();
    return `${stjorn} ${regla(w, i, d, gr)}`.trim();
  }
  const skyringar = ny("div", { className: "regla skyringar", hidden: true });
  $("fbskilabod").after(skyringar);

  SPURNINGAR.push({ nafn: "Fallbeygingar", pottur: () => stig.flatMap(s => s.ord).map(w => () => {
    const gr = slembi(2) === 1, d = slembi(2), i = 1 + slembi(3), tala = TOLUR[d], vidb = gr ? " með greini" : "";
    const rettar = w[tala + vidb][i], allar = g => stokka([...new Set(TOLUR.flatMap(x => w[x + (g ? " með greini" : "")]).flat())]);
    const rong = [...new Set([...allar(gr), ...allar(!gr)])].filter(x => !rettar.includes(x)).slice(0, 3);
    return { efst: "Fallbeygingar", spurt: `${w.orð} (${d ? "fleirtala" : "eintala"}, ${gr ? "með" : "án"} ${gr ? "greini" : "greinis"})`,
      haus: ny("h3", { className: "stafsetja" }, FRAMAN[i][d] + " ", ny("span", { className: "eyda", textContent: " " })),
      rett: rettar[0], kostir: stokka([rettar[0], ...rong]), skyring: k => skyra(w, i, d, gr, k), heilt: `${FRAMAN[i][d]} ${rettar[0]}` };
  }) });

  function byrja() {
    rod = stokka(stig[val].ord); if (!aefing) rod = rod.slice(0, ORDAFJOLDI);
    nr = 0; samtals = 0; hamark = 0;
    skjar("fbleikur"); spurning();
  }
  function spurning() {
    const w = rod[nr % rod.length], greinir = val === 1 || (val >= 2 && Math.random() < .5), vidb = greinir ? " með greini" : "";
    svor = []; ordid = w; medGreini = greinir;
    skyringar.hidden = true;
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
    // Af hverju voru svörin röng?
    const rong = svor.filter(s => s.td.className === "rangt"), audir = rong.filter(s => !s.inn.value.trim());
    skyringar.replaceChildren(ny("b", { textContent: "Af hverju?" }), ny("ul", {},
      ...rong.filter(s => !audir.includes(s)).map(s => ny("li", {}, ny("b", { textContent: `${FRAMAN[s.rod][s.d]} ${s.rett.join(" / ")}` }), ny("span", { textContent: skyra(ordid, s.rod, s.d, medGreini, s.inn.value) }))),
      ...(audir.length ? [ny("li", {}, ny("span", { textContent: `${fjoldi(audir.length, "reitur var auður", "reitir voru auðir")}. Réttu svörin eru græn í töflunni.` }))] : [])));
    skyringar.hidden = !rong.length;
    samtals += rett; hamark += svor.length;
    $("fbsamtals").textContent = `${samtals} stig`;
    syna("fbskilabod", (timinn ? "Tíminn er búinn! " : "") + `${rett} af ${svor.length} rétt.` + (rett === svor.length ? " Fullkomið! ★" : ""), rett === svor.length ? "gott" : "aths");
    $("fbathuga").hidden = true;
    $("fbnaest").hidden = false;
    $("fbnaest").textContent = !aefing && nr + 1 >= rod.length ? "Sjá niðurstöðu" : "Næsta orð";
    $("fbnaest").focus({ preventScroll: true });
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
    $("fbstjornur").textContent = gefa("fallbeyging", samtals, hamark, n);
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
  skraHami("fallbeyging", stig.map(s => s.nafn));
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
const metid = (lykill, hamur) => { const m = lesa(lykill, {})[hamur]; return `${stjornur(lykill.replace("ordajol-", ""), hamur)} ` + (m ? `Besta skor: ${m.stig} / ${m.af}` : "Ekkert skor komið enn."); };
function nidurstada(el, { lykill, hamur, stig, af, radir, aftur, velja }) {
  const met = lesa(lykill, {}), fyrra = met[hamur], nytt = stig > 0 && (!fyrra || stig / af > fyrra.stig / fyrra.af);
  if (nytt) { met[hamur] = { stig, af }; vista(lykill, met); }
  const rod = r => ny("li", { className: r.ok ? "rett" : "rangt" },
    ny("span", { className: "merki", textContent: r.ok ? "✓" : "✗" }),
    ny("div", {}, ny("b", { textContent: r.spurning }), ny("span", { textContent: r.svar })));
  const rong = radir.filter(r => !r.ok), rett = radir.filter(r => r.ok);
  const hluti = (heiti, l) => l.length ? [ny("h4", { textContent: heiti }), ny("ul", { className: "yfirlit" }, ...l.map(rod))] : [];
  skjar(el, ny("h3", { textContent: `${stig} af ${af} stigum` }), p(gefa(el.parentElement.dataset.sida, stig, af, hamur), "stjornulina"),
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
  if (typeof SAMHEITI === "undefined" || typeof ANDHEITI === "undefined") return skjar(el, p("Villa í skránni efni/samheiti.js. Athugaðu hvort táknið ` hafi óvart farið inn í textann."));
  const ALLS = typeof SAMHEITI_FJOLDI === "number" ? SAMHEITI_FJOLDI : 15;
  const por = (texti, tegund) => efni(texti).flatMap(h => h.linur.map(l => {
    const m = l.match(/^(.+?)\s*=\s*(.+)$/);
    return m && { a: m[1], b: m[2], hopur: h.nafn, tegund };
  })).filter(Boolean);
  const OLL = [por(SAMHEITI, "samheiti"), por(ANDHEITI, "andheiti")];
  if (OLL.some(l => l.length < RODSTAERD)) return skjar(el, p("Það vantar orð í skrána efni/samheiti.js."));
  const HAMIR = ["Pörun", "Fjölval"], TEGUNDIR = ["Samheiti", "Andheiti", "Bæði"];
  skraHami("samheiti", HAMIR.flatMap(h => TEGUNDIR.map(t => `${h} ${t}`)));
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

  const bordi = t => ny("div", { className: "bordi " + t }, ny("b", { textContent: t === "samheiti" ? "= SAMHEITI" : "≠ ANDHEITI" }), ny("span", { textContent: t === "samheiti" ? "Orð sem þýða það sama" : "Orð sem þýða það gagnstæða" }));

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
          setja(skil, `${v.textContent} og ${h.textContent} passa ekki saman. Leitaðu að orði sem þýðir það ${v.par.tegund === "samheiti" ? "sama" : "gagnstæða"}.`, false);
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
    skjar(el, bordi(lota[0].tegund), framv, ny("h3", { textContent: `Tengdu ${lota[0].tegund}` }), p("Smelltu á orð vinstra megin og svo það sem passar hægra megin."),
      ny("div", { className: "porun" }, d1, d2), skil, takkarod(afram, takki("Hætta", byrjun)));
  }

  function gerd(x) {
    const [spurt, rett] = slembi(2) ? [x.a, x.b] : [x.b, x.a];
    const tengd = new Set([spurt, rett]);
    OLL.flat().forEach(q => { if ([q.a, q.b].includes(spurt)) { tengd.add(q.a); if (q.tegund === x.tegund) tengd.add(q.b); } });
    const ord = l => stokka([...new Set(l.flatMap(q => [q.a, q.b]))].filter(o => !tengd.has(o)));
    const lista = OLL[x.tegund === "samheiti" ? 0 : 1];
    const rong = [...new Set([...ord(lista.filter(q => q.hopur === x.hopur)), ...ord(lista)])].slice(0, 3);
    return { spurt, rett, rong };
  }
  // Útskýring: af hverju er þetta rétt, og hvað þýðir orðið sem var valið?
  function skyra(x, spurt, k) {
    const s = x.tegund === "samheiti", grunnur = `„${x.a}“ og „${x.b}“ eru ${x.tegund}: þau þýða það ${s ? "sama" : "gagnstæða"}.`;
    const q = OLL.flat().find(y => [y.a, y.b].includes(k) && [y.a, y.b].includes(spurt)) || OLL.flat().find(y => [y.a, y.b].includes(k));
    return q ? `${grunnur} „${k}“ er ${q.tegund} orðsins „${q.a === k ? q.b : q.a}“.` : grunnur;
  }
  SPURNINGAR.push({ nafn: "Samheiti", pottur: () => OLL.flat().map(x => () => {
    const { spurt, rett, rong } = gerd(x);
    return { efst: "Samheiti og andheiti", spurt: `Hvert er ${x.tegund} orðsins?`, haus: ny("h3", { className: "spurtord", textContent: spurt }), rett, kostir: stokka([rett, ...rong]), skyring: k => skyra(x, spurt, k), heilt: `${spurt} – ${rett} (${x.tegund})` };
  }) });

  function fjolval(rod, nr) {
    if (nr >= rod.length) return lok(rod.length);
    const x = rod[nr], { spurt, rett, rong } = gerd(x), utsk = p("", "regla");
    utsk.hidden = true;
    const skil = skilabod(), naest = takki(nr + 1 < rod.length ? "Næsta" : "Sjá niðurstöðu", () => fjolval(rod, nr + 1), "takki adal");
    naest.hidden = true;
    const framv = ny("div", { className: "framvinda" }, stika(nr, rod.length, stig));
    skjar(el, bordi(x.tegund), framv, ny("div", {}, p(`Hvert er ${x.tegund} orðsins?`, "spurnt"), ny("h3", { textContent: spurt, className: "spurtord" })),
      svarval(stokka([rett, ...rong]), rett, k => {
        const ok = k === rett;
        if (ok) stig++;
        framv.replaceChildren(stika(nr + 1, rod.length, stig, nr + 1));
        radir.push({ ok, spurning: `${spurt} – ${rett} (${x.tegund})`, svar: ok ? "" : `Þú svaraðir: ${k}. ${skyra(x, spurt, k)}` });
        setja(skil, ok ? "Rétt!" : `Rétt svar er ${rett}.`, ok);
        utsk.textContent = ok ? "" : skyra(x, spurt, k); utsk.hidden = ok;
        naest.hidden = false; naest.focus();
      }), skil, utsk, takkarod(naest, takki("Hætta", byrjun)));
  }
  byrjun();
})();

/* ==================== STAFSETNING ==================== */
(() => {
  const el = $("stleikur"), LYKILL = "ordajol-stafsetning";
  if (typeof STAFSETNING === "undefined") return skjar(el, p("Villa í skránni efni/stafsetning.js. Athugaðu hvort táknið ` hafi óvart farið inn í textann."));
  const ALLS = typeof STAFSETNING_FJOLDI === "number" ? STAFSETNING_FJOLDI : 15;
  const allt = efni(STAFSETNING), textar = allt.filter(f => lag(f.nafn) === "villuleit").flatMap(f => f.linur).filter(l => /\[[^\]|]+\|[^\]]+\]/.test(l));
  const flokkar = allt.filter(f => lag(f.nafn) !== "villuleit").map(f => ({ nafn: f.nafn, ord: f.linur.map(l => {
    const m = l.match(/^(.*_.*?)\s*=\s*([^;]+?)\s*(?:;\s*(.*))?$/);
    const kostir = m ? m[2].split("/").map(s => s.trim()).filter(Boolean) : [];
    return kostir.length > 1 ? { ord: m[1], rett: kostir[0], kostir, regla: m[3] || "", flokkur: f.nafn } : null;
  }).filter(Boolean) })).filter(f => f.ord.length);
  if (!flokkar.length) return skjar(el, p("Það vantar orð í skrána efni/stafsetning.js."));
  const NOFN = [...flokkar.map(f => f.nafn), "Allt blandað"];
  skraHami("stafsetning", NOFN);
  let val = NOFN.length - 1, stig, af, radir;

  SPURNINGAR.push({ nafn: "Stafsetning", pottur: () => flokkar.flatMap(f => f.ord).map(x => () => {
    const [fyrir, eftir] = x.ord.split("_");
    return { efst: "Stafsetning", spurt: "Hvaða staf vantar?", haus: ny("h3", { className: "stafsetja" }, fyrir, ny("span", { className: "eyda", textContent: " " }), eftir), rett: x.rett, kostir: /\p{Lu}/u.test(x.kostir.join("")) ? [...x.kostir].sort() : stokka(x.kostir), skyring: () => x.regla, heilt: fyrir + x.rett + eftir };
  }) });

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
      const m = t.match(/^([^[]*)\[([^|\]]+)\|([^|\]]+)(?:\|([^\]]*))?\](.*)$/);
      return m ? { synt: m[1] + m[2] + m[5], rett: m[3], rangt: m[2], regla: (m[4] || "").trim() } : { synt: t };
    });
    const villur = bitar.filter(b => b.rett).length, teljari = p("", "smatt"), skil = skilabod();
    const telja = () => { const n = bitar.filter(b => b.valid).length; teljari.textContent = `Þú hefur valið ${fjoldi(n, "orð", "orð")} af ${villur}.`; };
    const texta = ny("p", { className: "villutexti" }), skyringar = ny("div", { className: "regla skyringar", hidden: true });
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
          radir.push({ ok: !!b.valid, spurning: b.rett, svar: b.valid ? "" : `Þú fannst ekki villuna: ${b.rangt}. ${b.regla}` });
        } else if (b.valid) {
          otharfar++; b.takki.classList.add("rangt");
          radir.push({ ok: false, spurning: b.synt.replace(/[^\p{L}]/gu, ""), svar: "Þetta orð var rétt skrifað." });
        }
      }
      stig += Math.max(0, fundnar - otharfar); af += villur;
      setja(skil, `Þú fannst ${fundnar} af ${villur} villum.` + (otharfar ? ` ${fjoldi(otharfar, "orð var", "orð voru")} rétt og kostuðu stig.` : ""), fundnar === villur && !otharfar);
      const utskyra = bitar.filter(b => b.regla);
      skyringar.replaceChildren(ny("b", { textContent: "Af hverju?" }), ny("ul", {}, ...utskyra.map(b => ny("li", {}, ny("b", { textContent: `${b.rangt} → ${b.rett}` }), ny("span", { textContent: b.regla })))));
      skyringar.hidden = !utskyra.length;
      teljari.hidden = true; athuga.hidden = true; naest.hidden = false; naest.focus();
    }, "takki adal");
    telja();
    skjar(el, ny("h3", { textContent: "Villuleit" }), p(`Í textanum eru ${villur} stafsetningarvillur. Smelltu á orðin sem eru vitlaus.`), texta, teljari, skil, skyringar, takkarod(athuga, naest, takki("Hætta", byrjun)));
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
  if (typeof ORDFLOKKAR === "undefined") return skjar(el, p("Villa í skránni efni/ordflokkar.js. Athugaðu hvort táknið ` hafi óvart farið inn í textann."));
  const gallar = [], FJOLDI = typeof ORDFLOKKAR_FJOLDI === "number" ? ORDFLOKKAR_FJOLDI : 5;
  const stigin = efni(ORDFLOKKAR).map(s => ({ nafn: s.nafn, setningar: s.linur.map(l => {
    const ord = l.split(/\s+/).map(t => { const m = t.match(/^(.+)\/([a-z|]+)$/); return m && m[2].split("|").every(k => FLOKKAR[k]) ? { texti: m[1], rett: m[2].split("|") } : null; });
    if (ord.every(Boolean)) return ord;
    gallar.push(l.replace(/\/[a-z|]+/g, "")); return null;
  }).filter(Boolean) })).filter(s => s.setningar.length);
  if (!stigin.length) return skjar(el, p("Það vantar setningar í skrána efni/ordflokkar.js."));
  skraHami("ordflokkar", stigin.map(s => s.nafn));
  const bert = o => o.replace(/[^\p{L}-]/gu, "");
  const nafnF = l => l.map(k => FLOKKAR[k][0]).join(" eða ");
  // Útskýring: hvað einkennir rétta flokkinn og þann sem var valinn?
  const stor = t => t[0].toLocaleUpperCase("is") + t.slice(1);
  const skyra = (rett, k) => [...rett, k].map(f => `${stor(FLOKKAR[f][0])}: ${FLOKKAR[f][2]}`).join(" ");
  const LISTI = Object.keys(FLOKKAR), lykillAf = n => LISTI.find(f => FLOKKAR[f][0] === n);
  SPURNINGAR.push({ nafn: "Orðflokkar", pottur: () => stigin.flatMap(s => s.setningar).flatMap(s => s.filter(o => o.rett.length === 1).map(o => () => {
    const rett = FLOKKAR[o.rett[0]][0], rong = stokka(["no", "lo", "so", "fn", "ao", "fs", "st", "to"].filter(f => f !== o.rett[0])).slice(0, 3).map(f => FLOKKAR[f][0]);
    return { efst: "Orðflokkar", spurt: "Í hvaða orðflokki er merkta orðið?", haus: ny("h3", { className: "stafsetja setn" }, ...s.flatMap(q => [q === o ? ny("mark", { textContent: q.texti }) : q.texti, " "])), rett, kostir: stokka([rett, ...rong]), skyring: k => skyra(o.rett, lykillAf(k)), heilt: `${bert(o.texti)} – ${rett}` };
  })) });
  let val = 0, stig, af, radir;

  function byrjun() {
    const met = p("");
    const uppf = () => { met.textContent = metid(LYKILL, stigin[val].nafn); };
    uppf();
    skjar(el, ny("h3", { textContent: "Í hvaða orðflokki er orðið?" }), p("Veldu orðflokk fyrir hvert orð í setningunni. Þú sérð strax hvort svarið er rétt og færð eitt stig fyrir hvert rétt orð."),
      flipaval("Stig", stigin.map(s => s.nafn), val, i => { val = i; uppf(); }), met, takki("Byrja", byrja, "takki adal"),
      ...(gallar.length ? [p(`Þessar setningar eru ekki rétt merktar í efni/ordflokkar.js: ${gallar.join(" · ")}`, "regla")] : []));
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
    const ord = rod[nr].map(o => ({ ...o, valid: null })), skil = skilabod(), heil = ord.map(q => q.texti).join(" ");
    let nuna = 0;
    const utsk = p("", "regla");
    utsk.hidden = true;
    const naest = takki(nr + 1 < rod.length ? "Næsta setning" : "Sjá niðurstöðu", () => setning(rod, nr + 1, bord), "takki adal");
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
    const framv = ny("div", { className: "framvinda" }, stika(nr, rod.length, stig));
    const litir = ny("div", { className: "flokkar" }, ...bord.map(k => {
      const b = takki(FLOKKAR[k][0], () => svara(k), "flokkur");
      b.style.setProperty("--l", FLOKKAR[k][1]);
      return b;
    }));
    const heiti = p("", "spurnt");
    function syn() {
      ord.forEach((o, i) => { if (!o.valid) o.takki.setAttribute("aria-pressed", i === nuna); });
      heiti.replaceChildren("Hvað er ", ny("b", { textContent: bert(ord[nuna].texti) }), "?");
    }
    // Svarið sést strax og næsta orð velst sjálfkrafa
    function svara(k) {
      const o = ord[nuna], ok = o.rett.includes(k);
      o.valid = k; af++; if (ok) stig++;
      o.takki.disabled = true; o.takki.removeAttribute("aria-pressed");
      o.takki.classList.add(ok ? "rett" : "rangt");
      o.merki.textContent = `${ok ? "✓" : "✗"} ${ok ? FLOKKAR[k][0] : nafnF(o.rett)}`;
      if (!ok) radir.push({ ok, spurning: `${bert(o.texti)} – ${nafnF(o.rett)}`, svar: `Þú valdir ${FLOKKAR[k][0]}. ${skyra(o.rett, k)} Setningin: ${heil}` });
      setja(skil, ok ? `Rétt! „${bert(o.texti)}“ er ${FLOKKAR[k][0]}.` : `Rangt. „${bert(o.texti)}“ er ${nafnF(o.rett)}.`, ok);
      utsk.textContent = ok ? "" : skyra(o.rett, k); utsk.hidden = ok;
      const n = [...ord.keys()].map(i => (nuna + 1 + i) % ord.length).find(i => !ord[i].valid);
      if (n !== undefined) { nuna = n; syn(); framv.replaceChildren(stika(nr, rod.length, stig)); return; }
      const rettOrd = ord.filter(q => q.rett.includes(q.valid));
      if (rettOrd.length) radir.push({ ok: true, spurning: heil, svar: rettOrd.map(q => `${bert(q.texti)}: ${FLOKKAR[q.valid][0]}`).join(", ") });
      skil.textContent += ` ${rettOrd.length} af ${ord.length} rétt í setningunni.`;
      framv.replaceChildren(stika(nr + 1, rod.length, stig, nr + 1));
      litir.hidden = true; heiti.hidden = true; naest.hidden = false; naest.focus({ preventScroll: true });
    }
    syn();
    skjar(el, framv, ny("h3", { textContent: "Greindu setninguna", className: "minni" }), ny("div", { className: "setning" }, ...ord.map(o => o.takki)), skil, heiti, litir, utsk, takkarod(naest, hjalpTakki, takki("Hætta", byrjun)), hjalp);
  }
  byrjun();
})();

/* ==================== SAGNBEYGINGAR ==================== */
(() => {
  const el = $("sbleikur"), LYKILL = "ordajol-sagnbeyging";
  if (typeof SAGNBEYGINGAR === "undefined") return skjar(el, p("Villa í skránni efni/sagnbeygingar.js. Athugaðu hvort táknið ` hafi óvart farið inn í textann."));
  const FJ = typeof SAGNBEYGING_ORD === "number" ? SAGNBEYGING_ORD : 5, TIDIR = ["nútíð", "þátíð"];
  const PERS = ["ég", "þú", "hann / hún / það", "við", "þið", "þeir / þær / þau"], STUTT = ["ég", "þú", "hann", "við", "þið", "þeir"];
  const gallar = [];
  const stigin = efni(SAGNBEYGINGAR).map(s => {
    const ord = []; let nu = null;
    for (const l of s.linur) {
      const m = l.match(/^(sögn|nútíð|þátíð)\s*:\s*(.+)$/i);
      if (!m) continue;
      if (lag(m[1]) === "sögn") ord.push(nu = { sogn: m[2].trim() });
      else if (nu) nu[lag(m[1])] = m[2].split(",").map(f => f.split("/").map(x => lag(x.trim())).filter(Boolean));
    }
    return { nafn: s.nafn, ord: ord.filter(w => { const ok = TIDIR.every(t => w[t] && w[t].length === 6 && w[t].every(f => f.length)); if (!ok) gallar.push(w.sogn); return ok; }) };
  }).filter(s => s.ord.length);
  if (!stigin.length) return skjar(el, p("Það vantar sagnir í skrána efni/sagnbeygingar.js."));
  // Þrjár stjörnur fyrir hverja tíð á hverju stigi, t.d. „Létt nútíð“, „Létt þátíð“, „Létt bæði“.
  const TIDAVAL = ["nútíð", "þátíð", "bæði"], hamur = (v, t) => `${stigin[v].nafn} ${TIDAVAL[t]}`;
  { // eldri skor (bara „Létt“ o.s.frv.) teljast með „bæði“
    const gamalt = lesa(LYKILL, {});
    let breytt = false;
    for (const s of stigin) if (gamalt[s.nafn]) { const n = `${s.nafn} bæði`; if (!gamalt[n]) gamalt[n] = gamalt[s.nafn]; delete gamalt[s.nafn]; breytt = true; }
    if (breytt) vista(LYKILL, gamalt);
  }
  skraHami("sagnbeyging", stigin.flatMap((s, v) => TIDAVAL.map((_, t) => hamur(v, t))));

  /* Útskýringar á röngum svörum */
  const einfalt = t => lag(t).replace(/ð/g, "d").replace(/þ/g, "th").replace(/æ/g, "ae").normalize("NFD").replace(/\p{M}/gu, "");
  function regla(t, i) {
    if (i === 3) return "Með „við“ endar sögnin nær alltaf á -um.";
    if (i === 4) return t ? "Með „þið“ endar sögnin í þátíð á -uð." : "Með „þið“ endar sögnin í nútíð nær alltaf á -ið (en: þið eruð).";
    if (i === 5) return t ? "Með „þeir“ endar sögnin í þátíð á -u." : "Með „þeir“ er sögnin í nútíð oftast eins og nafnhátturinn: þeir fara, þeir kalla.";
    if (t && i !== 1) return "Í þátíð er sögnin eins með „ég“ og „hann“: ég fór, hann fór.";
    if (t) return "Með „þú“ í þátíð enda veikar sagnir á -ir (þú kallaðir) en sterkar sagnir oft á -st eða -t (þú fórst, þú gast).";
    if (i === 1) return "Með „þú“ í nútíð endar sögnin oft á -ar, -ir, -ur eða -ð: þú kallar, þú segir, þú kemur, þú ferð.";
    if (i === 2) return "Með „hann“ í nútíð endar sögnin oft á -ar, -ir eða -ur: hann kallar, hann segir, hann kemur.";
    return "Með „ég“ í nútíð enda veikar sagnir á -a eða -i (ég kalla, ég segi) en sterkar sagnir hafa oft engan endi (ég fer, ég kem).";
  }
  function skyra(w, t, i, svar) {
    const s = lag(svar.trim()), rett = w[TIDIR[t]][i];
    for (const [tt, nafn] of [[t, ""], [1 - t, TIDIR[1 - t]]]) for (let j = 0; j < 6; j++)
      if ((tt !== t || j !== i) && w[TIDIR[tt]][j].includes(s)) {
        if (j === i) return `„${s}“ er ${nafn}, en hér á að vera ${TIDIR[t]}.`;
        return `„${s}“ passar við „${STUTT[j]}“${nafn ? " í " + nafn : ""}. ${regla(t, i)}`;
      }
    if (rett.some(r => einfalt(r) === einfalt(s))) return "Næstum því! Athugaðu íslensku stafina (á, ð, þ, æ, ö …).";
    return regla(t, i);
  }

  SPURNINGAR.push({ nafn: "Sagnbeygingar", pottur: () => stigin.flatMap(s => s.ord).map(w => () => {
    const t = slembi(2), i = slembi(6), rettar = w[TIDIR[t]][i];
    const rong = stokka([...new Set(TIDIR.flatMap(x => w[x]).flat())].filter(f => !rettar.includes(f))).slice(0, 3);
    return { efst: "Sagnbeygingar", spurt: `að ${w.sogn} (${TIDIR[t]})`, haus: ny("h3", { className: "stafsetja" }, PERS[i].split(" / ")[0] + " ", ny("span", { className: "eyda", textContent: " " })),
      rett: rettar[0], kostir: stokka([rettar[0], ...rong]), skyring: k => skyra(w, t, i, k), heilt: `${STUTT[i]} ${rettar[0]} (að ${w.sogn}, ${TIDIR[t]})` };
  }) });

  let val = 0, tid = 2, stig, af, radir;
  function byrjun() {
    const met = p("");
    const uppf = () => { met.textContent = metid(LYKILL, hamur(val, tid)); };
    uppf();
    skjar(el, ny("h3", { textContent: "Kanntu að beygja sagnir?" }), p("Skrifaðu sögnina með öllum persónufornöfnunum. Þú færð eitt stig fyrir hvern réttan reit."),
      flipaval("Stig", stigin.map(s => s.nafn), val, i => { val = i; uppf(); }),
      flipaval("Tíð", ["Nútíð", "Þátíð", "Bæði"], tid, i => { tid = i; uppf(); }),
      met, takki("Byrja", byrja, "takki adal"),
      ...(gallar.length ? [p(`Þessar sagnir vantar einhverja mynd í efni/sagnbeygingar.js: ${gallar.join(", ")}`, "regla")] : []));
  }
  function byrja() { stig = 0; af = 0; radir = []; spurning(stokka(stigin[val].ord).slice(0, FJ), 0); }
  function spurning(rod, nr) {
    if (nr >= rod.length) return nidurstada(el, { lykill: LYKILL, hamur: hamur(val, tid), stig, af, radir, aftur: byrja, velja: byrjun });
    const w = rod[nr], t = tid === 2 ? slembi(2) : tid;
    const reitir = PERS.map((nafn, i) => {
      const inn = ny("input", { type: "text", autocomplete: "off", spellcheck: false });
      inn.setAttribute("autocapitalize", "off"); inn.setAttribute("autocorrect", "off"); inn.setAttribute("enterkeyhint", "next");
      inn.setAttribute("aria-label", `${nafn}, ${TIDIR[t]}`);
      const ut = ny("span", { className: "fbrett" }), td = ny("td", {}, inn, ut);
      return { inn, ut, td, i, rett: w[TIDIR[t]][i], tr: ny("tr", {}, ny("th", { scope: "row", textContent: nafn }), td) };
    });
    reitir.forEach((r, i) => r.inn.addEventListener("keydown", e => {
      if (e.key !== "Enter" || e.isComposing) return;
      e.preventDefault();
      if (i + 1 < reitir.length) reitir[i + 1].inn.focus(); else athuga.click();
    }));
    const skil = skilabod(), skyringar = ny("div", { className: "regla skyringar", hidden: true });
    const framv = ny("div", { className: "framvinda" }, stika(nr, rod.length, stig));
    const naest = takki(nr + 1 < rod.length ? "Næsta sögn" : "Sjá niðurstöðu", () => spurning(rod, nr + 1), "takki adal");
    naest.hidden = true;
    const athuga = takki("Athuga", () => {
      let rett = 0;
      const rong = [];
      for (const r of reitir) {
        const ok = r.rett.includes(lag(r.inn.value.trim()));
        if (ok) rett++; else rong.push(r);
        r.td.className = ok ? "rett" : "rangt"; r.inn.readOnly = true;
        r.ut.textContent = ok ? "✓" : r.rett.join(" / ");
      }
      stig += rett; af += reitir.length;
      framv.replaceChildren(stika(nr + 1, rod.length, stig, nr + 1));
      setja(skil, `${rett} af ${reitir.length} rétt.` + (rett === reitir.length ? " Fullkomið!" : ""), rett === reitir.length);
      const skrifad = rong.filter(r => r.inn.value.trim()), audir = rong.length - skrifad.length;
      skyringar.replaceChildren(ny("b", { textContent: "Af hverju?" }), ny("ul", {},
        ...skrifad.map(r => ny("li", {}, ny("b", { textContent: `${STUTT[r.i]} ${r.rett.join(" / ")}` }), ny("span", { textContent: skyra(w, t, r.i, r.inn.value) }))),
        ...(audir ? [ny("li", {}, ny("span", { textContent: `${fjoldi(audir, "reitur var auður", "reitir voru auðir")}. Réttu svörin eru græn í töflunni.` }))] : [])));
      skyringar.hidden = !rong.length;
      radir.push({ ok: !rong.length, spurning: `að ${w.sogn} (${TIDIR[t]})`, svar: rong.length ? rong.map(r => `${STUTT[r.i]} ${r.rett[0]}` + (r.inn.value.trim() ? ` (þú skrifaðir ${r.inn.value.trim()})` : "")).join(", ") : "" });
      athuga.hidden = true; naest.hidden = false; naest.focus({ preventScroll: true });
    }, "takki adal");
    skjar(el, framv, ny("h3", {}, `að ${w.sogn} `, ny("small", { textContent: TIDIR[t] })),
      ny("table", { className: "sbtafla" }, ny("tbody", {}, ...reitir.map(r => r.tr))), skil, skyringar, takkarod(athuga, naest, takki("Hætta", byrjun)));
    reitir[0].inn.focus({ preventScroll: true });
  }
  byrjun();
})();

/* ==================== RAÐAÐU SETNINGUNNI ==================== */
(() => {
  const el = $("orleikur"), LYKILL = "ordajol-ordarod", FJ = 5;
  if (typeof ORDFLOKKAR === "undefined") return skjar(el, p("Villa í skránni efni/ordflokkar.js. Setningarnar í þessum leik koma þaðan."));
  const stigin = efni(ORDFLOKKAR).map(s => ({ nafn: s.nafn, setningar: s.linur.map(l => l.split(/\s+/).map(t => {
    const m = t.match(/^(.+)\/([a-z|]+)$/); return m ? { texti: m[1], f: m[2].split("|") } : null;
  })).filter(o => o.every(Boolean) && o.length >= 3 && o.length <= 10) })).filter(s => s.setningar.length);
  if (!stigin.length) return skjar(el, p("Það vantar setningar í skrána efni/ordflokkar.js."));
  skraHami("ordarod", stigin.map(s => s.nafn));
  const heil = l => l.map(o => o.texti).join(" ");
  // Útskýring: af hverju er röðin röng?
  function skyra(rett, svar) {
    const so = rett.findIndex(o => o.f.includes("so"));
    if (so === 1 && !svar[1].f.includes("so")) return "Í íslenskri staðhæfingu er sögnin oftast annað orðið í setningunni: " + heil(rett.slice(0, 2)) + " …";
    for (let i = 0; i + 1 < rett.length; i++) if (rett[i].f.includes("lo") && rett[i + 1].f.includes("no") && svar.indexOf(rett[i]) > svar.indexOf(rett[i + 1]))
      return `Lýsingarorð stendur oftast á undan nafnorðinu sem það lýsir: ${rett[i].texti} ${rett[i + 1].texti.replace(/[.,!?]$/, "")}.`;
    return "Berðu röðina þína saman við réttu röðina.";
  }
  let val = 0, stig, radir;
  function byrjun() {
    const met = p("");
    const uppf = () => { met.textContent = metid(LYKILL, stigin[val].nafn); };
    uppf();
    skjar(el, ny("h3", { textContent: "Raðaðu setningunni" }), p("Orðin eru komin í rugl. Smelltu á þau í réttri röð svo að úr verði setning. Þú færð eitt stig fyrir hverja rétta setningu."),
      flipaval("Stig", stigin.map(s => s.nafn), val, i => { val = i; uppf(); }), met, takki("Byrja", byrja, "takki adal"));
  }
  function byrja() { stig = 0; radir = []; setning(stokka(stigin[val].setningar).slice(0, FJ), 0); }
  function setning(rod, nr) {
    if (nr >= rod.length) return nidurstada(el, { lykill: LYKILL, hamur: stigin[val].nafn, stig, af: rod.length, radir, aftur: byrja, velja: byrjun });
    const rett = rod[nr];
    let rugl = stokka(rett);
    for (let k = 0; k < 5 && heil(rugl) === heil(rett); k++) rugl = stokka(rett);
    const svar = [], lina = ny("div", { className: "rodlina" }), bord = ny("div", { className: "rodbord" });
    const skil = skilabod(), utsk = p("", "regla");
    utsk.hidden = true;
    const framv = ny("div", { className: "framvinda" }, stika(nr, rod.length, stig));
    const naest = takki(nr + 1 < rod.length ? "Næsta setning" : "Sjá niðurstöðu", () => setning(rod, nr + 1), "takki adal");
    naest.hidden = true;
    const athuga = takki("Athuga", () => {
      const ok = heil(svar) === heil(rett);
      if (ok) stig++;
      [...lina.children].forEach((b, i) => { b.disabled = true; b.classList.add(svar[i].texti === rett[i].texti ? "rett" : "rangt"); });
      setja(skil, ok ? "Rétt!" : `Rétt röð: ${heil(rett)}`, ok);
      utsk.textContent = ok ? "" : skyra(rett, svar); utsk.hidden = ok;
      radir.push({ ok, spurning: heil(rett), svar: ok ? "" : `Þú raðaðir: ${heil(svar)}. ${skyra(rett, svar)}` });
      framv.replaceChildren(stika(nr + 1, rod.length, stig, nr + 1));
      bord.hidden = true; athuga.hidden = true; afturk.hidden = true; naest.hidden = false; naest.focus({ preventScroll: true });
    }, "takki adal");
    athuga.disabled = true;
    const afturk = takki("Byrja aftur á setningunni", () => { while (svar.length) taka(svar.length - 1); });
    function uppf() {
      lina.replaceChildren(...svar.map((o, i) => takki(o.texti, () => taka(i), "rodord")));
      if (!svar.length) lina.append(ny("span", { className: "smatt", textContent: "Smelltu á orðin hér fyrir neðan …" }));
      athuga.disabled = svar.length < rett.length;
    }
    function taka(i) { const o = svar.splice(i, 1)[0]; o.takki.disabled = false; o.takki.classList.remove("notad"); uppf(); }
    for (const o of rugl) {
      o.takki = takki(o.texti, () => { if (o.takki.disabled) return; svar.push(o); o.takki.disabled = true; o.takki.classList.add("notad"); uppf(); if (svar.length === rett.length) athuga.focus(); }, "rodord");
      bord.append(o.takki);
    }
    uppf();
    skjar(el, framv, ny("h3", { textContent: "Raðaðu orðunum", className: "minni" }), lina, bord, skil, utsk, takkarod(athuga, naest, afturk, takki("Hætta", byrjun)));
  }
  byrjun();
})();

/* ==================== HVER ER JÓLASVEINNINN? ==================== */
(() => {
  const el = $("sgleikur"), LYKILL = "ordajol-sveinagata", HAMUR = "Gátur";
  if (typeof SVEINAGATA === "undefined") return skjar(el, p("Villa í skránni efni/sveinagata.js. Athugaðu hvort táknið ` hafi óvart farið inn í textann."));
  const FJ = typeof SVEINAGATA_FJOLDI === "number" ? SVEINAGATA_FJOLDI : 8, myndir = {};
  if (typeof JOLASVEINAR !== "undefined") {
    let nafn = null;
    for (const l of JOLASVEINAR.normalize("NFC").split(/\r?\n/)) {
      const t = l.trim(), m = t.match(/^==+\s*(.+?)\s*==+$/), a = t.match(/^(dagur|mynd)\s*:\s*(.+)$/i);
      if (m) myndir[nafn = m[1]] = {};
      else if (a && nafn) myndir[nafn][lag(a[1])] = a[2].trim();
    }
  }
  const sveinar = efni(SVEINAGATA).filter(s => s.linur.length);
  if (sveinar.length < 4) return skjar(el, p("Það vantar fleiri jólasveina í skrána efni/sveinagata.js."));
  skraHami("sveinagata", [HAMUR]);
  const kostir = s => stokka([s.nafn, ...stokka(sveinar.filter(x => x !== s)).slice(0, 3).map(x => x.nafn)]);
  const um = s => { const m = myndir[s.nafn] || {}; return m.dagur ? `${s.nafn} kemur til byggða ${m.dagur}. desember.` : ""; };
  SPURNINGAR.push({ nafn: "Jólasveinar", pottur: () => sveinar.map(s => () => ({
    efst: "Hver er jólasveinninn?", spurt: "Hver er þetta?", haus: ny("h3", { className: "stafsetja setn", textContent: s.linur[slembi(s.linur.length)] }),
    rett: s.nafn, kostir: kostir(s), skyring: () => um(s), heilt: s.nafn })) });

  let stig, radir;
  function byrjun() {
    skjar(el, ny("h3", { textContent: "Hver er jólasveinninn?" }), p("Lestu lýsinguna og giskaðu á hvaða jólasveinn þetta er."), p(metid(LYKILL, HAMUR)), takki("Byrja", byrja, "takki adal"));
  }
  function byrja() { stig = 0; radir = []; gata(stokka(sveinar).slice(0, FJ), 0); }
  function gata(rod, nr) {
    if (nr >= rod.length) return nidurstada(el, { lykill: LYKILL, hamur: HAMUR, stig, af: rod.length, radir, aftur: byrja, velja: byrjun });
    const s = rod[nr], lysing = s.linur[slembi(s.linur.length)], m = myndir[s.nafn] || {};
    const skil = skilabod(), mynd = ny("div", { className: "sgmynd", hidden: true });
    const framv = ny("div", { className: "framvinda" }, stika(nr, rod.length, stig));
    const naest = takki(nr + 1 < rod.length ? "Næsta gáta" : "Sjá niðurstöðu", () => gata(rod, nr + 1), "takki adal");
    naest.hidden = true;
    skjar(el, framv, p("Hver er þetta?", "spurnt"), ny("h3", { className: "stafsetja setn", textContent: lysing }),
      svarval(kostir(s), s.nafn, k => {
        const ok = k === s.nafn;
        if (ok) stig++;
        framv.replaceChildren(stika(nr + 1, rod.length, stig, nr + 1));
        setja(skil, ok ? `Rétt! Þetta er ${s.nafn}.` : `Þetta er ${s.nafn}.`, ok);
        mynd.replaceChildren(...(m.mynd ? [ny("img", { src: "myndir/jolasveinar/" + m.mynd, alt: s.nafn })] : []), p(um(s), "smatt"));
        mynd.hidden = false;
        radir.push({ ok, spurning: `${s.nafn}: ${lysing}`, svar: ok ? "" : `Þú svaraðir: ${k}` });
        naest.hidden = false; naest.focus({ preventScroll: true });
      }), skil, mynd, takkarod(naest, takki("Hætta", byrjun)));
  }
  byrjun();
})();

/* ==================== KEPPNI: TVEIR LEIKMENN ==================== */
(() => {
  const el = $("kpleikur"), LYKILL = "ordajol-keppni";
  if (!SPURNINGAR.length) return skjar(el, p("Það vantar spurningar í möppuna efni."));
  const ROD = ["Samheiti", "Stafsetning", "Orðflokkar", "Fallbeygingar", "Sagnbeygingar", "Jólasveinar"];
  SPURNINGAR.sort((a, b) => ROD.indexOf(a.nafn) - ROD.indexOf(b.nafn));
  const TEGUNDIR = ["Allt blandað", ...SPURNINGAR.map(s => s.nafn)], FJOLDI = [5, 10, 15];
  let nofn = lesa(LYKILL, ["", ""]), tegund = 0, fj = 0, stig, hver, nr, fyrstur = 0, radir, spurningar;
  if (!Array.isArray(nofn)) nofn = ["", ""];
  const nafn = i => nofn[i] || `Leikmaður ${i + 1}`;

  function byrjun() {
    const reitur = i => {
      const inn = ny("input", { type: "text", value: nofn[i] || "", placeholder: `Leikmaður ${i + 1}`, maxLength: 14, autocomplete: "off", spellcheck: false });
      inn.addEventListener("input", () => { nofn[i] = inn.value.trim(); vista(LYKILL, nofn); });
      inn.addEventListener("keydown", e => { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); byrja(); } });
      return ny("label", { className: `kpnafn kp${i}` }, ny("span", { textContent: `Leikmaður ${i + 1}` }), inn);
    };
    skjar(el, ny("h3", { textContent: "Hvor vinnur?" }), p("Þið spilið saman í sama tækinu og svarið til skiptis. Eitt stig fæst fyrir hvert rétt svar."),
      ny("div", { className: "kpnofn" }, reitur(0), reitur(1)),
      flipaval("Spurningar", TEGUNDIR, tegund, i => { tegund = i; }),
      flipaval("Spurningar á mann", FJOLDI.map(String), fj, i => { fj = i; }),
      takki("Byrja", byrja, "takki adal"));
  }
  function byrja() {
    const flokkar = tegund ? [SPURNINGAR[tegund - 1]] : stokka(SPURNINGAR), pottar = flokkar.map(() => []);
    // Báðir fá spurningu úr sama flokki í hverri umferð
    spurningar = [];
    for (let u = 0; u < FJOLDI[fj]; u++) for (let n = 0; n < 2; n++) {
      const f = u % flokkar.length;
      if (!pottar[f].length) pottar[f] = stokka(flokkar[f].pottur());
      spurningar.push(pottar[f].pop());
    }
    stig = [0, 0]; nr = 0; radir = [[], []];
    spurning();
  }
  function tafla(virkur) {
    return ny("div", { className: "kptafla" }, ...[0, 1].map(i => ny("div", { className: `kp${i}` + (i === virkur ? " virkur" : "") },
      ny("span", { textContent: nafn(i) }), ny("b", { textContent: stig[i] }))));
  }
  function spurning() {
    if (nr >= spurningar.length) return lok();
    hver = (nr + fyrstur) % 2;
    const x = spurningar[nr](), skil = skilabod(), regla = p("", "regla"), bord = ny("div", { className: "kpbord" }, tafla(hver));
    regla.hidden = true;
    const naest = takki(nr + 1 < spurningar.length ? `${nafn(1 - hver)} á leik` : "Sjá hvor vann", () => { nr++; spurning(); }, "takki adal");
    naest.hidden = true;
    skjar(el, bord, ny("p", { className: `kphver kp${hver}`, textContent: `${nafn(hver)} á að svara` }),
      ny("div", { className: "kpspurt" }, p(`${x.efst} · umferð ${Math.floor(nr / 2) + 1} af ${spurningar.length / 2}`, "smatt"), p(x.spurt, "spurnt"), x.haus),
      svarval(x.kostir, x.rett, k => {
        const ok = k === x.rett, eyda = x.haus.querySelector(".eyda"), utsk = x.skyring(k);
        if (ok) stig[hver]++;
        if (eyda) { eyda.textContent = x.rett; eyda.classList.add("fyllt"); }
        bord.replaceChildren(tafla(hver));
        radir[hver].push({ ok, heilt: x.heilt, svar: ok ? "" : `Svarað var: ${k}. ${utsk}` });
        setja(skil, ok ? `Rétt! ${nafn(hver)} fær eitt stig.` : `Rétt svar er: ${x.rett}`, ok);
        regla.textContent = ok ? "" : utsk; regla.hidden = ok || !utsk;
        naest.hidden = false; naest.focus();
      }), skil, regla, takkarod(naest, takki("Hætta", byrjun)));
  }
  function lok() {
    const jafnt = stig[0] === stig[1], vann = stig[0] > stig[1] ? 0 : 1;
    fyrstur = 1 - fyrstur; // hinn byrjar næst
    const rong = [0, 1].flatMap(i => {
      const l = radir[i].filter(r => !r.ok);
      return l.length ? [ny("h4", { textContent: `Villur: ${nafn(i)}` }), ny("ul", { className: "yfirlit" }, ...l.map(r => ny("li", { className: "rangt" }, ny("span", { className: "merki", textContent: "✗" }), ny("div", {}, ny("b", { textContent: r.heilt }), ny("span", { textContent: r.svar })))))] : [];
    });
    skjar(el, ny("h3", { className: "kpsigur", textContent: jafnt ? "Jafntefli!" : `${nafn(vann)} vann! ★` }), tafla(jafnt ? -1 : vann),
      p(jafnt ? "Þið eruð jafn góð í íslensku. Spilið aftur til að skera úr um þetta!" : `${nafn(1 - vann)} getur svarað fyrir sig í næsta leik.`),
      takkarod(takki("Spila aftur", byrja, "takki adal"), takki("Breyta leiknum", byrjun)),
      ...(rong.length ? [ny("div", { className: "fbtafla" }, ...rong)] : []));
    gledi();
  }
  byrjun();
})();

/* ==================== UM VERKEFNIÐ ==================== */
(() => {
  const el = $("umtexti");
  if (typeof UM_VERKEFNID === "undefined") return el.append(p("Villa í skránni efni/um.js. Athugaðu hvort táknið ` hafi óvart farið inn í textann.", "villa"));
  const hlekkir = t => t.split(/(https?:\/\/\S+)/).map((b, i) => i % 2 ? ny("a", { href: b, target: "_blank", rel: "noopener", textContent: (t => t.length > 40 ? t.split("/")[0] : t)(b.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")) }) : b);
  let listi = null;
  for (const l of UM_VERKEFNID.normalize("NFC").split(/\r?\n/)) {
    const t = l.trim(), m = t.match(/^==+\s*(.+?)\s*==+$/), pu = t.match(/^[•\-–*]\s*(.+)$/);
    if (!t) continue;
    if (pu) { if (!listi) el.append(listi = ny("ul")); listi.append(ny("li", {}, ...hlekkir(pu[1]))); continue; }
    listi = null;
    el.append(m ? ny(el.querySelector("h3") ? "h4" : "h3", { textContent: m[1] }) : ny("p", {}, ...hlekkir(t)));
  }
})();

/* ==================== JÓLASVEINAR ==================== */
(() => {
  const el = $("sveinalisti"), fyrri = $("sveinnfyrri"), naesti = $("sveinnnaesti"), teljari = $("sveinnteljari");
  if (typeof JOLASVEINAR === "undefined") { el.append(p("Villa í skránni efni/jolasveinar.js. Athugaðu hvort táknið ` hafi óvart farið inn í textann.", "villa")); return; }
  const idag = new Date(), spjold = [], eftir = typeof VISUR_EFTIR === "string" ? VISUR_EFTIR.trim() : "";
  let nuna = 0, bida;
  // Auð lína í skránni skiptir vísunni í erindi
  const sveinar = [];
  for (const l of JOLASVEINAR.normalize("NFC").split(/\r?\n/)) {
    const t = l.trim(), m = t.match(/^==+\s*(.+?)\s*==+$/);
    if (m) sveinar.push({ nafn: m[1], linur: [] });
    else if (sveinar.length) sveinar.at(-1).linur.push(t);
  }
  sveinar.forEach((s, i) => {
    const a = {}, visa = [];
    for (const l of s.linur) {
      const m = l.match(/^(dagur|mynd|um|vísur|vísa)\s*:\s*(.*)$/i);
      if (!m) visa.push(l);
      else if (/^vís/i.test(m[1])) { if (m[2]) visa.push(m[2]); }
      else if (m[2]) a[lag(m[1])] = m[2];
    }
    const erindi = visa.join("\n").split(/\n{2,}/).map(e => e.trim()).filter(Boolean);
    const kom = idag.getMonth() === 11 && idag.getDate() === +a.dagur;
    const spjald = ny("article", { className: "blad sveinn" + (kom ? " idag" : "") },
      ...(a.mynd ? [ny("img", { src: "myndir/jolasveinar/" + a.mynd, alt: s.nafn, draggable: false })] : []),
      ny("h3", { textContent: s.nafn }),
      p(kom ? "Kom í nótt! ★" : a.dagur ? `Kemur ${a.dagur}. desember` : `${i + 1}. jólasveinninn`, kom ? "komid" : "smatt"),
      ...(erindi.length ? [ny("div", { className: "visur" }, ny("b", { textContent: erindi.length > 1 ? "Vísur:" : "Vísa:" }), ...erindi.map(e => p(e, "visa"))), ...(eftir ? [p("– " + eftir, "eftir")] : [])] : a.um ? [p(a.um)] : []));
    spjald.addEventListener("click", () => { if (i !== nuna) fara(i); });
    spjold.push(spjald);
    el.append(spjald);
  });
  if (!spjold.length) return;
  const midja = i => spjold[i].offsetLeft - (el.clientWidth - spjold[i].offsetWidth) / 2;
  function syna() {
    spjold.forEach((x, i) => { x.classList.toggle("midja", i === nuna); if (i === nuna) x.removeAttribute("aria-hidden"); else x.setAttribute("aria-hidden", "true"); });
    fyrri.disabled = nuna === 0; naesti.disabled = nuna === spjold.length - 1;
    teljari.textContent = `${nuna + 1} / ${spjold.length}`;
  }
  function fara(i, strax) {
    nuna = Math.max(0, Math.min(spjold.length - 1, i));
    syna();
    el.scrollTo({ left: midja(nuna), behavior: strax || rolegt.matches ? "instant" : "smooth" });
  }
  // Þegar strokið er með fingri finnum við spjaldið sem er næst miðju
  el.addEventListener("scroll", () => {
    clearTimeout(bida);
    bida = setTimeout(() => {
      if (!el.clientWidth) return;
      let best = 0;
      spjold.forEach((x, i) => { if (Math.abs(midja(i) - el.scrollLeft) < Math.abs(midja(best) - el.scrollLeft)) best = i; });
      if (best !== nuna) { nuna = best; syna(); }
    }, 130);
  });
  fyrri.addEventListener("click", () => fara(nuna - 1));
  naesti.addEventListener("click", () => fara(nuna + 1));
  document.addEventListener("keydown", e => {
    if (!virk("jolasveinar") || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); fara(nuna + (e.key === "ArrowRight" ? 1 : -1)); }
  });
  addEventListener("resize", () => { if (el.clientWidth) fara(nuna, true); });
  document.querySelector('[data-fara="jolasveinar"]').addEventListener("click", () => requestAnimationFrame(() => fara(0, true)));
  syna();
})();
})();
