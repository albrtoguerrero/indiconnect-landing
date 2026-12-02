/* Prompts maestros: los prompts largos pasados a Claude Code, con sus estadísticas. Todo con textContent. */
(function () {
  "use strict";

  var TXT = {
    es: {
      eyebrow: "Registro de trabajo", title: "Prompts maestros",
      intro: "Los prompts completos que el equipo pasó a Claude Code para programar IndiConnect, en el orden en que se usaron. Cada uno lleva todo el contexto del bloque (requisitos literales, reglas, mensajes, criterios y anexo). Las estadísticas las calcula el Optimizador de Claude Code.",
      search: "Buscar en los prompts…", qlabel: "Buscar", allP: "Todas las fases",
      total: "Prompts usados", tokens: "Tokens (estimados)", words: "Palabras", alts: "Versiones alternativas",
      count: "{n} de {t} prompts", none: "Ningún prompt coincide con los filtros.",
      block: "Bloque {b}", used: "Usado", alt: "Alternativa (no ejecutada)",
      sTokens: "Tokens (est.)", sWords: "Palabras", sLines: "Líneas", sSections: "Secciones", sRf: "RF citados", sRnf: "RNF citados", sCa: "CA citados", sSave: "Ahorro posible",
      saveNone: "0 % (sin relleno)", result: "Resultado: {r}",
      show: "Ver el prompt", hide: "Ocultar el prompt", dl: "Descargar .md", copy: "Copiar", copied: "Copiado", loading: "Cargando…",
      err: "No se han podido cargar los prompts maestros.", back: "Volver a la bitácora", skip: "Saltar al contenido",
      langBtn: "English", langAria: "Cambiar el idioma a inglés", toDark: "Modo oscuro", toLight: "Modo claro", themeAria: "Tema",
      legal: "Proyecto académico ficticio, sin vinculación con Inditex ni con ninguna otra empresa o marca real. Equipo: Alberto Guerrero, Lucía Guerra y Mikel Moriel.",
      docTitle: "Prompts maestros · IndiConnect"
    },
    en: {
      eyebrow: "Work record", title: "Master prompts",
      intro: "The full prompts the team gave Claude Code to build IndiConnect, in the order they were used. Each one carries the whole context of its block (literal requirements, rules, messages, criteria and annex). Statistics are computed by the Claude Code Optimizer.",
      search: "Search the prompts…", qlabel: "Search", allP: "All phases",
      total: "Prompts used", tokens: "Tokens (estimated)", words: "Words", alts: "Alternative versions",
      count: "{n} of {t} prompts", none: "No prompt matches the filters.",
      block: "Block {b}", used: "Used", alt: "Alternative (not run)",
      sTokens: "Tokens (est.)", sWords: "Words", sLines: "Lines", sSections: "Sections", sRf: "FRs cited", sRnf: "NFRs cited", sCa: "ACs cited", sSave: "Possible saving",
      saveNone: "0 % (no filler)", result: "Result: {r}",
      show: "Show the prompt", hide: "Hide the prompt", dl: "Download .md", copy: "Copy", copied: "Copied", loading: "Loading…",
      err: "The master prompts could not be loaded.", back: "Back to the prompt log", skip: "Skip to content",
      langBtn: "Español", langAria: "Switch language to Spanish", toDark: "Dark mode", toLight: "Light mode", themeAria: "Theme",
      legal: "Fictional academic project, not affiliated with Inditex or any other real company or brand. Team: Alberto Guerrero, Lucía Guerra and Mikel Moriel.",
      docTitle: "Master prompts · IndiConnect"
    }
  };

  var data = null, fPhase = "", query = "", texts = {};

  function lang() { return window.IC_LANG ? window.IC_LANG.get() : "es"; }
  function t(k, v) {
    var s = TXT[lang()][k] || TXT.es[k] || k;
    if (v) { Object.keys(v).forEach(function (x) { s = s.split("{" + x + "}").join(v[x]); }); }
    return s;
  }
  function loc() { return lang() === "en" ? "en-GB" : "es-ES"; }
  function num(n) { return Number(n).toLocaleString(loc()); }
  function node(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) { n.className = cls; }
    if (text !== undefined) { n.textContent = text; }
    return n;
  }
  function $(id) { return document.getElementById(id); }
  function day(d) { return new Intl.DateTimeFormat(loc(), { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(d + "T12:00:00Z")); }

  function visible() {
    var q = query.trim().toLowerCase();
    return data.prompts.filter(function (p) {
      if (fPhase && p.phase !== fPhase) { return false; }
      if (!q) { return true; }
      return (p.title + " " + p.purpose + " " + p.block + " " + (texts[p.id] || "")).toLowerCase().indexOf(q) !== -1;
    });
  }

  function renderStats() {
    var dl = $("pm-stats"), s = data.totals;
    dl.textContent = "";
    [[t("total"), s.prompts], [t("tokens"), num(s.tokens)], [t("words"), num(s.words)], [t("alts"), s.alternatives]].forEach(function (r) {
      var d = node("div");
      d.appendChild(node("dt", "", r[0]));
      d.appendChild(node("dd", "", String(r[1])));
      dl.appendChild(d);
    });
  }

  function renderFilters() {
    var box = $("pm-phases"), seen = {};
    box.textContent = "";
    function chip(label, val) {
      var b = node("button", "", label);
      b.type = "button";
      b.setAttribute("aria-pressed", String(fPhase === val));
      b.addEventListener("click", function () { fPhase = val; renderAll(); });
      box.appendChild(b);
    }
    chip(t("allP") + " · " + data.prompts.length, "");
    data.prompts.forEach(function (p) { seen[p.phase] = (seen[p.phase] || 0) + 1; });
    var order = ["Hito 3", "Fase 1", "Fase 2", "Cierre"];
    Object.keys(seen).sort(function (a, b) { return (order.indexOf(a) + 99) % 99 - (order.indexOf(b) + 99) % 99; })
      .forEach(function (ph) { chip(ph + " · " + seen[ph], ph); });
  }

  function stat(grid, label, value) {
    var d = node("div");
    d.appendChild(node("dt", "", label));
    d.appendChild(node("dd", "", value));
    grid.appendChild(d);
  }

  function loadText(p) {
    if (texts[p.id] !== undefined) { return Promise.resolve(texts[p.id]); }
    return fetch(p.file, { cache: "no-cache" }).then(function (r) { if (!r.ok) { throw new Error(p.file); } return r.text(); })
      .then(function (txt) { texts[p.id] = txt; return txt; });
  }

  function card(p, i) {
    var c = node("article", "log-item pm-card" + (p.status === "usado" ? "" : " pm-alt"));
    var head = node("div", "log-head");
    head.appendChild(node("span", "log-n", "#" + (i + 1)));
    head.appendChild(node("span", "log-author", t("block", { b: p.block })));
    head.appendChild(node("span", "", p.phase));
    var tm = node("time", "log-time", day(p.date));
    tm.setAttribute("datetime", p.date);
    head.appendChild(tm);
    head.appendChild(node("span", "pm-badge", p.status === "usado" ? t("used") : t("alt")));
    c.appendChild(head);
    c.appendChild(node("h2", "", p.title));
    c.appendChild(node("p", "pm-purpose", p.purpose));

    var s = p.stats, grid = node("dl", "pm-grid");
    stat(grid, t("sTokens"), "≈ " + num(s.tokens));
    stat(grid, t("sWords"), num(s.words));
    stat(grid, t("sLines"), num(s.lines));
    stat(grid, t("sSections"), num(s.sections));
    stat(grid, t("sRf"), num(s.rf));
    stat(grid, t("sRnf"), num(s.rnf));
    stat(grid, t("sCa"), num(s.ca));
    stat(grid, t("sSave"), s.savingPct ? String(s.savingPct).replace(".", lang() === "es" ? "," : ".") + " %" : t("saveNone"));
    c.appendChild(grid);
    if (p.result) { c.appendChild(node("p", "pm-result", t("result", { r: p.result }))); }

    var actions = node("div", "pm-actions");
    var show = node("button", "log-btn", t("show"));
    show.type = "button";
    show.setAttribute("aria-expanded", "false");
    var dl = node("a", "log-btn", t("dl"));
    dl.href = p.file;
    dl.setAttribute("download", p.id + ".md");
    var copy = node("button", "log-btn", t("copy"));
    copy.type = "button";
    actions.appendChild(show); actions.appendChild(dl); actions.appendChild(copy);
    c.appendChild(actions);

    var pre = node("pre", "log-code pm-text");
    pre.hidden = true;
    c.appendChild(pre);
    show.addEventListener("click", function () {
      var open = show.getAttribute("aria-expanded") === "true";
      if (open) { pre.hidden = true; show.setAttribute("aria-expanded", "false"); show.textContent = t("show"); return; }
      pre.textContent = t("loading"); pre.hidden = false;
      loadText(p).then(function (txt) { pre.textContent = txt; }, function () { pre.textContent = t("err"); });
      show.setAttribute("aria-expanded", "true"); show.textContent = t("hide");
    });
    copy.addEventListener("click", function () {
      loadText(p).then(function (txt) {
        if (!navigator.clipboard) { return; }
        return navigator.clipboard.writeText(txt).then(function () {
          copy.textContent = t("copied");
          setTimeout(function () { copy.textContent = t("copy"); }, 1600);
        });
      }).catch(function () { /* sin permiso de portapapeles */ });
    });
    return c;
  }

  function renderList() {
    var list = $("pm-list"), items = visible();
    list.textContent = "";
    $("pm-count").textContent = t("count", { n: items.length, t: data.prompts.length });
    if (!items.length) { list.appendChild(node("p", "log-empty", t("none"))); return; }
    items.forEach(function (p) { list.appendChild(card(p, data.prompts.indexOf(p))); });
  }

  /* Cabecera: idioma y tema, igual que en la bitácora */
  function themeNow() {
    var r = document.documentElement.getAttribute("data-theme");
    return r || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  }
  function paintChrome() {
    var lb = $("lang-toggle"), tb = $("theme-toggle");
    if (lb) { lb.textContent = t("langBtn"); lb.setAttribute("aria-label", t("langAria")); }
    if (tb) { tb.textContent = themeNow() === "dark" ? t("toLight") : t("toDark"); tb.setAttribute("aria-label", t("themeAria") + ": " + tb.textContent); }
    $("pm-back").textContent = t("back");
    $("pm-skip").textContent = t("skip");
    $("pm-legal").textContent = t("legal");
    document.title = t("docTitle");
  }
  function initChrome() {
    try {
      var st = localStorage.getItem("theme");
      if (st === "light" || st === "dark") { document.documentElement.setAttribute("data-theme", st); }
    } catch (e) { /* sin almacenamiento: tema del sistema */ }
    var lb = $("lang-toggle"), tb = $("theme-toggle");
    if (lb && window.IC_LANG) { lb.addEventListener("click", function () { window.IC_LANG.toggle(); }); }
    if (tb) {
      tb.addEventListener("click", function () {
        var next = themeNow() === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try { localStorage.setItem("theme", next); } catch (e) { /* almacenamiento bloqueado */ }
        paintChrome();
      });
    }
  }

  function renderAll() {
    paintChrome();
    $("pm-eyebrow").textContent = t("eyebrow");
    $("pm-title").textContent = t("title");
    $("pm-intro").textContent = t("intro");
    $("pm-qlabel").textContent = t("qlabel");
    $("pm-q").placeholder = t("search");
    if (!data) { return; }
    $("pm-note").textContent = data.method;
    renderStats(); renderFilters(); renderList();
  }

  function init() {
    initChrome();
    renderAll();
    fetch("maestros.json", { cache: "no-cache" }).then(function (r) { if (!r.ok) { throw new Error(r.status); } return r.json(); })
      .then(function (d) { data = d; renderAll(); })
      .catch(function () { $("pm-count").textContent = t("err"); });
    $("pm-q").addEventListener("input", function (ev) {
      query = ev.target.value;
      if (data && query.trim()) {
        Promise.all(data.prompts.map(function (p) { return loadText(p).catch(function () { return ""; }); })).then(renderList);
      } else if (data) { renderList(); }
    });
    window.addEventListener("iclangchange", renderAll);
  }

  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", init); } else { init(); }
})();
