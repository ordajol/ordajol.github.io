/* Leikurinn sjálfur – hér þarftu ekki að breyta neinu. */
(() => {
"use strict";
const $ = id => document.getElementById(id);
const rolegt = matchMedia("(prefers-reduced-motion: reduce)");
const villa = t => { $("villa").textContent = t; $("villa").hidden = false; };

/* ---------- Skrárnar lesnar ---------- */
if (typeof STILLINGAR === "undefined") {
  villa("Villa í skránni efni/stillingar.js. Líklega vantar kommu eða gæsalappir einhvers staðar.");
  return;
}
const ST = STILLINGAR;
if (typeof LJOD === "undefined")
  villa("Villa í skránni efni/ljod.js. Athugaðu hvort táknið ` hafi óvart farið inn í ljóð eða vanti aftast í skrána.");

function lesaLjod(texti) {
  const ljod = {};
  let n = null, iTexta = false;
  for (const lina of texti.normalize("NFC").split(/\r?\n/)) {
    const d = lina.match(/^\s*[-–—]{2,}\s*dagur\s*(\d+)/i);
    if (d) { n = ljod[+d[1]] = { titill: "", hofundur: "", linur: [] }; iTexta = false; continue; }
    if (!n) continue;
    const r = !iTexta && lina.match(/^\s*(titill|höfundur|hofundur|mynd|texti)\s*:\s*(.*)$/i);
    if (r) {
      const lykill = r[1].toLowerCase(), gildi = r[2].trim();
      if (lykill === "titill") n.titill = gildi;
      else if (lykill === "mynd") n.mynd = gildi;
      else if (lykill === "texti") { iTexta = true; if (gildi) n.linur.push(gildi); }
      else n.hofundur = gildi;
    } else if (iTexta || lina.trim()) { iTexta = true; n.linur.push(lina.trim()); }
  }
  for (const l of Object.values(ljod)) {
    while (l.linur.length && !l.linur[0]) l.linur.shift();
    while (l.linur.length && !l.linur.at(-1)) l.linur.pop();
  }
  return ljod;
}
const LJODIN = typeof LJOD === "undefined" ? {} : lesaLjod(LJOD);
const DAGAR = ST.gluggar.map(g => g.dagur).sort((a, b) => a - b);
const MANUDUR = "desember";

/* ---------- Vistun ---------- */
const LYKILL = "ljodadagatal";
let stada = { opnir: [], leystir: [], synd: [] };
try {
  const s = JSON.parse(localStorage.getItem(LYKILL));
  if (s && Array.isArray(s.opnir) && Array.isArray(s.leystir)) stada = { synd: [], ...s };
} catch {}
const vista = () => { try { localStorage.setItem(LYKILL, JSON.stringify(stada)); } catch {} };
const opinn = d => stada.opnir.includes(d), leystur = d => stada.leystir.includes(d);
const synt = d => stada.synd.includes(d), buid = d => leystur(d) || synt(d); // synt = svarið var sýnt, hálft stig

/* ---------- Dagatalið teiknað ---------- */
const bord = $("dagatal"), takkar = {};


// Súkkulaðimolinn í glugganum fer eftir ljóðinu (sjá sukkuladimolar.js)
const MOLASAFN = typeof MOLAR === "undefined" ? {} : MOLAR;
const JOLAMOLAR = ["stjarna", "jólatré", "hjarta", "bjalla", "gjöf", "máni"].filter(n => MOLASAFN[n]);
const orda = t => t.normalize("NFC").toLocaleLowerCase("is").match(/[\p{L}]+/gu) || [];
function veljaMola(d) {
  const l = LJODIN[d], sjalfgefinn = JOLAMOLAR[d % JOLAMOLAR.length];
  if (!l) return sjalfgefinn;
  const valinn = (l.mynd || "").toLocaleLowerCase("is").trim();
  if (MOLASAFN[valinn]) return valinn;
  const titill = orda(l.titill), texti = orda(l.linur.join(" "));
  let best = sjalfgefinn, hast = 0;
  for (const [nafn, m] of Object.entries(MOLASAFN)) {
    // stutt orð (3 stafir eða færri) verða að passa alveg, annars nægir byrjunin
    const stofnar = m.orð.split(" ");
    const passar = o => stofnar.some(s => s.length <= 3 ? o === s || o === s + "inn" || o === s + "in" || o === s + "ið" : o.startsWith(s));
    const stig = m.vægi * (3 * titill.filter(passar).length + texti.filter(passar).length);
    if (stig > hast) { hast = stig; best = nafn; }
  }
  return best;
}
function moli(d) {
  const n = veljaMola(d);
  return n ? `<svg class="moli" viewBox="-4 -4 108 108" aria-hidden="true" data-moli="${n}"><defs><linearGradient id="m${d}" x2="1" y2="1"><stop stop-color="#b4713f"/><stop offset="1" stop-color="#552812"/></linearGradient></defs><g fill="url(#m${d})">${MOLASAFN[n].m}</g></svg>` : "";
}
const STJARNA = `<svg class="stjarna" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 4 63 36 97 38 71 60 80 94 50 76 20 94 29 60 3 38 37 36Z" fill="#ffd24d" stroke="#8a5a08" stroke-width="4" stroke-linejoin="round"/><path d="M50 18 58 42 50 56 42 42Z" fill="#fff3b8"/></svg>`;

for (const g of [...ST.gluggar].sort((a, b) => a.dagur - b.dagur)) {
  const b = document.createElement("button");
  const hæð = g.hæð, d = g.dagur;
  b.type = "button";
  b.className = "gluggi" + (ST.sýnaRamma ? " ramma" : "") + (g.breidd * hæð > 250 ? " staerstur" : "");
  b.style.cssText = `left:${g.vinstri}%;top:${g.toppur}%;width:${g.breidd}%;height:${hæð}%`;
  b.innerHTML = `<span class="inni">${moli(d)}</span><span class="karmur"></span>
    <span class="hurd"><span class="hlid framhlid"><i></i></span><span class="hlid bakhlid"></span></span>
    <span class="tala" aria-hidden="true">${d}</span>${STJARNA}`;
  // framhlið hurðarinnar er nákvæmlega sá bútur af myndinni sem er undir
  b.querySelector(".framhlid i").style.cssText =
    `width:${1e4 / g.breidd}%;height:${1e4 / hæð}%;left:${-g.vinstri / g.breidd * 100}%;top:${-g.toppur / hæð * 100}%;background-image:var(--mynd)`;
  b.addEventListener("click", () => smellt(d));
  takkar[d] = b;
  bord.append(b);
}
bord.addEventListener("keydown", e => { // örvatakkar milli glugga
  const skref = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
  const i = DAGAR.findIndex(d => takkar[d] === document.activeElement);
  if (!skref || i < 0) return;
  e.preventDefault();
  takkar[DAGAR[(i + skref + DAGAR.length) % DAGAR.length]].focus();
});

function uppfaera(nyr) {
  for (const d of DAGAR) {
    const b = takkar[d];
    b.classList.toggle("opinn", opinn(d));
    b.classList.toggle("leystur", buid(d));
    b.classList.toggle("halft", synt(d));
    b.classList.toggle("gamall", buid(d) && d !== nyr);
    b.setAttribute("aria-label", `Gluggi ${d}, ` + (leystur(d) ? "leystur" : synt(d) ? "hálf stjarna" : opinn(d) ? "opinn" : laestur(d) ? "læstur" : "lokaður"));
  }
  const stig = DAGAR.filter(leystur).length + DAGAR.filter(synt).length / 2;
  $("teljari").innerHTML = `<b>${String(stig).replace(".", ",")}</b> / ${DAGAR.length} <span class="bara-lesari">stjörnur</span>`;
  window.dagatalStig = { stig, alls: DAGAR.length };
  window.stjornukerfi?.syna();
}

/* ---------- Myndin: ljósmynd ef hún er valin í stillingum, annars teikningin ---------- */
function hlada(slod) {
  return new Promise((ja, nei) => { const i = new Image(); i.onload = () => ja(i); i.onerror = nei; i.src = slod; });
}
const setja = slod => {
  const v = `url("${new URL(slod, document.baseURI).href}")`;
  bord.style.setProperty("--mynd", v);
  bord.style.backgroundImage = v;
};
(async () => {
  if (ST.ljósmynd) try { await hlada(ST.ljósmynd); return setja(ST.ljósmynd); } catch {}
  try {
    const i = await hlada(ST.teikning);
    setja(ST.teikning);
    // SVG-myndin er teiknuð einu sinni á striga svo hurðirnar hreyfist hnökralaust í síma
    const c = document.createElement("canvas");
    const k = Math.min(2, Math.max(1, bord.clientWidth * devicePixelRatio / 1200));
    c.width = 1200 * k; c.height = 1600 * k;
    c.getContext("2d").drawImage(i, 0, 0, c.width, c.height);
    c.toBlob(b => { if (b) { const u = URL.createObjectURL(b); hlada(u).then(() => setja(u)); } }, "image/jpeg", .92);
  } catch { if (!bord.style.backgroundImage) villa("Myndin fannst ekki. Er skráin dagatal.svg í möppunni myndir?"); }
})();

/* ---------- Gluggi opnaður ---------- */
function laestur(d) {
  if (!ST.læsaEftirDegi) return false;
  return new Date() < new Date(ST.ár || new Date().getFullYear(), 11, d);
}
let klukka;
function tilkynna(t) {
  const el = $("tilkynning");
  el.textContent = t; el.classList.add("syn");
  clearTimeout(klukka); klukka = setTimeout(() => el.classList.remove("syn"), 3200);
}
let bidur = false;
function smellt(d) {
  if (bidur) return;
  const b = takkar[d];
  if (laestur(d)) {
    b.classList.remove("hrista"); void b.offsetWidth; b.classList.add("hrista");
    return tilkynna(`Þessi gluggi opnast ${d}. ${MANUDUR}.`);
  }
  if (opinn(d)) return synaSpjald(d);
  stada.opnir.push(d); vista();
  if (rolegt.matches) { uppfaera(); return synaSpjald(d); }
  bidur = true;
  b.classList.add("opnast");
  b.querySelector(".hurd").style.visibility = "visible";
  void b.offsetWidth;
  uppfaera();
  setTimeout(() => { bidur = false; b.classList.remove("opnast"); b.querySelector(".hurd").style.visibility = ""; synaSpjald(d); }, 1050);
}

/* ---------- Ljóðið ---------- */
let dagur = 0, eydur = [];
const spjald = $("spjald");

const snyrta = s => s.normalize("NFC").toLocaleLowerCase("is").replace(/[\p{P}\p{S}]/gu, "").replace(/\s+/g, " ").trim();
const anBrodda = s => snyrta(s).replace(/ð/g, "d").replace(/þ/g, "th").replace(/æ/g, "ae").replace(/ö/g, "o").normalize("NFD").replace(/\p{M}/gu, "");
const stafir = s => [...s.normalize("NFC")].filter(c => /[\p{L}\p{N}]/u.test(c));

function buaTilEydu(svor, heil) {
  const span = document.createElement("span"), inn = document.createElement("input"), merki = document.createElement("span");
  span.className = "eyda" + (heil ? " heil" : "");
  inn.type = "text"; inn.autocomplete = "off"; inn.spellcheck = false;
  inn.setAttribute("autocapitalize", "off"); inn.setAttribute("autocorrect", "off");
  if (!heil) inn.style.width = Math.min(24, Math.max(6, svor[0].length + 3)) + "ch";
  merki.className = "merki"; merki.setAttribute("aria-hidden", "true");
  span.append(inn, merki);
  const e = { svor, heil, span, inn, merki, rett: false };
  inn.addEventListener("input", () => { if (!e.rett) setjaStodu(e, ""); });
  eydur.push(e);
  return span;
}
function setjaStodu(e, s) {
  e.span.classList.remove("rett", "rangt", "synt");
  if (s) e.span.classList.add(s);
  e.merki.textContent = s === "rett" ? "✓" : s === "rangt" ? "✗" : "";
  if (s === "rangt") e.inn.setAttribute("aria-invalid", "true"); else e.inn.removeAttribute("aria-invalid");
  e.rett = s === "rett";
  e.inn.readOnly = s === "rett" || s === "synt";
}
function skilabod(...linur) {
  $("svar").replaceChildren(...linur.map(([flokkur, t]) => Object.assign(document.createElement("p"), { className: flokkur, textContent: t })));
}

function synaSpjald(d) {
  dagur = d; eydur = [];
  const l = LJODIN[d] || { titill: "", hofundur: "", linur: [] }, box = $("ljod");
  $("dagsetning").textContent = `${d}. ${MANUDUR}`;
  box.replaceChildren(); skilabod();
  const tomt = !l.linur.length;
  $("ljodtitill").textContent = l.titill || (tomt ? "Ljóðið er ekki komið enn" : "Ljóð dagsins");
  $("hofundur").textContent = l.hofundur; $("hofundur").hidden = !l.hofundur;
  if (tomt) box.textContent = "Kíktu aftur síðar.";
  for (const lina of l.linur) {
    const p = document.createElement(lina ? "p" : "div");
    p.className = lina ? "lina" : "bil";
    for (const b of lina.split(/(\[\[.*?\]\])/)) {
      const m = b.match(/^\[\[(.*?)\]\]$/);
      const svor = m && m[1].split("|").map(s => s.trim()).filter(s => snyrta(s));
      if (svor && svor.length) {
        const utan = lina.replace(b, "").replace(/[\p{P}\s]/gu, "");
        p.append(buaTilEydu(svor, !utan || svor[0].length > 24));
      } else if (b) p.append(b);
    }
    box.append(p);
  }
  eydur.forEach((e, i) => e.inn.setAttribute("aria-label", `Eyða ${i + 1} af ${eydur.length}${e.heil ? ", heil lína" : ""}`));
  $("takkar").hidden = !eydur.length || buid(d);
  if (leystur(d) && eydur.length) {
    eydur.forEach(e => { e.inn.value = e.svor[0]; setjaStodu(e, "rett"); });
    skilabod(["gott", "Þetta ljóð er leyst. ★"]);
  }
  if (synt(d) && eydur.length) {
    eydur.forEach(e => { e.inn.value = e.svor[0]; setjaStodu(e, "synt"); });
    skilabod(["visb", "Svarið var sýnt. Þú fékkst hálfa stjörnu."]);
  }
  spjald.showModal();
  spjald.scrollTop = 0;
  $("ljodtitill").focus();
}

$("form").addEventListener("submit", ev => {
  ev.preventDefault();
  if (!eydur.length || buid(dagur) || $("takkar").hidden) return;
  if (eydur.some(e => e.span.classList.contains("synt"))) return;
  let stafavilla = false, audar = 0;
  for (const e of eydur) {
    const g = snyrta(e.inn.value);
    if (!g) { setjaStodu(e, ""); audar++; continue; }
    const rett = e.svor.some(s => snyrta(s) === g);
    if (!rett && e.svor.some(s => anBrodda(s) === anBrodda(g))) stafavilla = true;
    setjaStodu(e, rett ? "rett" : "rangt");
  }
  const rettar = eydur.filter(e => e.rett).length;
  if (rettar === eydur.length) {
    stada.leystir.push(dagur); vista(); uppfaera(dagur);
    $("takkar").hidden = true;
    skilabod(["gott", DAGAR.every(buid) ? "Rétt! Þú hefur klárað öll ljóðin. Gleðileg jól! ★" : "Rétt! Þú færð eina stjörnu. ★"]);
    $("ljodtitill").focus();
    return;
  }
  const ut = [];
  if (audar === eydur.length) ut.push(["ekki", eydur.length > 1 ? "Skrifaðu eitthvað í eyðurnar fyrst." : "Skrifaðu eitthvað í eyðuna fyrst."]);
  else if (stafavilla) ut.push(["ekki", "Næstum því! Athugaðu íslensku stafina (á, ð, þ, æ, ö …)."]);
  else if (rettar) ut.push(["ekki", `${rettar} af ${eydur.length} rétt. Haltu áfram!`]);
  else ut.push(["ekki", "Ekki alveg. Reyndu aftur eða fáðu vísbendingu."]);
  skilabod(...ut);
  eydur.find(e => !e.rett).inn.focus();
});

const fleirtala = (n, et, ft) => `${n} ${n % 10 === 1 && n % 100 !== 11 ? et : ft}`;
$("visbending").addEventListener("click", () => {
  skilabod(...eydur.map((e, i) => [e, i]).filter(([e]) => !e.rett).map(([e, i]) => {
    const s = stafir(e.svor[0]), ord = e.svor[0].trim().split(/\s+/).length;
    return ["visb", (eydur.length > 1 ? `Eyða ${i + 1}: ` : "") + `Byrjar á „${s[0].toLocaleUpperCase("is")}“, ` +
      fleirtala(s.length, "stafur", "stafir") + (ord > 1 ? ` í ${ord} orðum` : "") + "."];
  }));
});
$("syna").addEventListener("click", () => {
  eydur.forEach(e => { if (!e.rett) { e.inn.value = e.svor[0]; setjaStodu(e, "synt"); } });
  $("takkar").hidden = true;
  stada.synd.push(dagur); vista(); uppfaera(dagur);
  skilabod(["visb", "Hér er svarið. Þú færð hálfa stjörnu." + (DAGAR.every(buid) ? " Nú hefurðu klárað öll ljóðin. Gleðileg jól!" : "")]);
  $("ljodtitill").focus();
});

/* ---------- Loka ---------- */
$("loka").addEventListener("click", () => spjald.close());
for (const s of [spjald, $("stadfesta")]) s.addEventListener("mousedown", e => {
  if (e.target !== s) return;
  const r = s.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) s.close();
});
spjald.addEventListener("close", () => takkar[dagur]?.focus());

$("nullstilla").addEventListener("click", () => { if (!bidur) { $("stadfesta").showModal(); $("nei").focus(); } });
$("nei").addEventListener("click", () => $("stadfesta").close());
$("ja").addEventListener("click", () => {
  stada = { opnir: [], leystir: [], synd: [] }; vista(); uppfaera(); $("stadfesta").close();
  tilkynna("Allir gluggar eru lokaðir. Gangi þér vel!");
});

/* ---------- Smásögurnar ---------- */
(() => {
  const val = $("sagnaval"), lestur = $("sagnalestur");
  const ny = (tag, eig, ...born) => { const e = Object.assign(document.createElement(tag), eig); e.append(...born); return e; };
  if (typeof SMASAGA === "undefined") {
    val.append(ny("p", { className: "villa", textContent: "Villa í skránni efni/smasogur.js. Athugaðu hvort táknið ` hafi óvart farið inn í sögu." }));
    return;
  }
  const merki = /^[ \t]*[-–—]+[ \t]*saga[ \t]*(\d+)[ \t]*[-–—]+[ \t]*$/gim;
  const allar = lesaLjod((merki.test(SMASAGA) ? "" : "--- dagur 1 ---\n") + SMASAGA.replace(merki, "--- dagur $1 ---"));
  const sogur = [1, 2, 3].map(n => {
    const s = allar[n] || { titill: "", hofundur: "", linur: [] };
    const greinar = s.linur.join("\n").split(/\n{2,}/).filter(g => g.trim());
    return { titill: s.titill || `Saga ${n}`, hofundur: s.hofundur, greinar, takki: null };
  });
  function velja(s) {
    const aftur = !lestur.hidden;
    lestur.hidden = true; val.hidden = false;
    if (aftur) { scrollTo(0, 0); (s || sogur[0]).takki.focus({ preventScroll: true }); }
  }
  let opin = null;
  function opna(s) {
    opin = s;
    $("sagatitill").textContent = s.titill;
    $("sagahofundur").textContent = s.hofundur; $("sagahofundur").hidden = !s.hofundur;
    $("sagatexti").replaceChildren(...s.greinar.map(g => ny("p", { textContent: g })));
    val.hidden = true; lestur.hidden = false;
    scrollTo(0, 0); $("sagatitill").focus({ preventScroll: true });
  }
  sogur.forEach((s, i) => {
    const tom = !s.greinar.length;
    s.takki = ny("button", { type: "button", className: "sagnatakki", disabled: tom },
      ny("span", { className: "sagnanr", textContent: i + 1 }),
      ny("span", {}, ny("b", { textContent: s.titill }), ny("small", { textContent: tom ? "Kemur bráðum" : s.hofundur })));
    s.takki.addEventListener("click", () => opna(s));
    val.append(s.takki);
  });
  document.querySelectorAll(".allarsogur").forEach(b => b.addEventListener("click", () => velja(opin)));
  // Þegar komið er af forsíðunni sést alltaf valið fyrst
  document.querySelector('[data-fara="smasaga"]').addEventListener("click", () => { lestur.hidden = true; val.hidden = false; });
})();

/* ---------- Forsíða og síðuskipti ---------- */
(() => {
  const rot = document.documentElement, NAFN = ST.nafnSíðu || "Orðajól";
  const TITLAR = { dagatal: ST.titill, ordaleikur: "Orðla", smasaga: "Smásögur", krossgata: "Krossgáta", jolasveinar: "Jólasveinar", fallbeyging: "Fallbeygingar", samheiti: "Samheiti og andheiti", stafsetning: "Stafsetning", ordflokkar: "Orðflokkagreining" };
  const STUTT = { samheiti: "Samheiti", ordflokkar: "Orðflokkar" };
  const bak = [document.querySelector(".haus"), ...document.querySelectorAll("main")];
  $("forsidutitill").textContent = NAFN;
  $("tilvitnun").textContent = ST.tilvitnun ? `„${ST.tilvitnun}“` : "";
  $("tilvitnun-hofundur").textContent = ST.tilvitnunHöfundur || "";
  document.querySelectorAll("[data-fara]").forEach(b => { b.lastChild.textContent = STUTT[b.dataset.fara] || TITLAR[b.dataset.fara]; });

  function synaSidu(n) {
    rot.dataset.sida = n;
    $("sidutitill").textContent = TITLAR[n];
    document.title = `${TITLAR[n]} – ${NAFN}`;
    scrollTo(0, 0);
  }
  const iBak = l => bak.forEach(e => { e.inert = l; });
  function heim() {
    spjald.close(); $("stadfesta").close();
    rot.classList.add("heima"); iBak(true); document.title = NAFN;
    document.querySelector(`[data-fara="${rot.dataset.sida}"]`).focus({ preventScroll: true });
  }
  function inn() {
    rot.classList.remove("heima", "opnar"); iBak(false);
    $("sidutitill").focus({ preventScroll: true });
  }
  document.querySelectorAll("[data-fara]").forEach(b => b.addEventListener("click", () => {
    if (rot.classList.contains("opnar")) return;
    synaSidu(b.dataset.fara);
    history.pushState(null, "", "#" + b.dataset.fara);
    rot.classList.add("opnar");
    setTimeout(inn, rolegt.matches ? 0 : 1450);
  }));
  $("heim").addEventListener("click", () => { history.pushState(null, "", location.pathname + location.search); heim(); });
  addEventListener("popstate", () => {
    const n = location.hash.slice(1);
    if (TITLAR[n]) { synaSidu(n); inn(); } else heim();
  });
  synaSidu(rot.dataset.sida);
  if (rot.classList.contains("heima")) { iBak(true); document.title = NAFN; }
})();

/* ---------- Snjókoma ---------- */
(() => {
  if (!ST.snjókoma) return $("snjor").remove();
  const c = $("snjor"), x = c.getContext("2d");
  let b, h, korn = [], id = 0, sidast = 0;
  const staerd = () => {
    const s = Math.min(2, devicePixelRatio || 1);
    b = innerWidth; h = innerHeight; c.width = b * s; c.height = h * s; x.setTransform(s, 0, 0, s, 0, 0);
    korn = Array.from({ length: Math.min(520, Math.max(190, Math.round(b / 2.5))) }, () => ({ x: Math.random() * b, y: Math.random() * h, r: 1.2 + Math.random() ** 1.6 * 3.4, v: 18 + Math.random() * 34, f: Math.random() * 6.3 }));
  };
  const mala = t => {
    const dt = Math.min(.05, (t - sidast) / 1000); sidast = t;
    x.clearRect(0, 0, b, h); x.fillStyle = "#fff";
    for (const k of korn) {
      k.y += k.v * dt; k.f += dt; k.x += Math.sin(k.f) * 10 * dt;
      if (k.y > h + 5) { k.y = -5; k.x = Math.random() * b; }
      x.globalAlpha = Math.min(.95, .35 + k.r * .18); x.beginPath(); x.arc(k.x, k.y, k.r, 0, 6.3); x.fill();
    }
    id = requestAnimationFrame(mala);
  };
  const stilla = () => { cancelAnimationFrame(id); x.clearRect(0, 0, b, h); if (!rolegt.matches && !document.hidden) { sidast = performance.now(); id = requestAnimationFrame(mala); } };
  staerd(); stilla();
  addEventListener("resize", () => { if (innerWidth !== b || Math.abs(innerHeight - h) > 120) staerd(); });
  document.addEventListener("visibilitychange", stilla);
  rolegt.addEventListener("change", stilla);
})();

uppfaera();
})();
