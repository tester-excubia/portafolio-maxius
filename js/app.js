/*
 * Portafolio de @maxiusofmaximus — lógica de la página.
 * JavaScript puro (ES5+), sin dependencias. Los datos viven en js/data.js (window.PORTFOLIO).
 */
(function () {
  "use strict";

  var DATA = window.PORTFOLIO;
  if (!DATA || !Array.isArray(DATA.projects)) {
    var fallback = document.getElementById("results");
    if (fallback) fallback.textContent = "No se pudieron cargar los datos de los proyectos.";
    return;
  }

  /* ------------------------------------------------------------------ *
   *  Utilidades
   * ------------------------------------------------------------------ */
  var SVG_NS = "http://www.w3.org/2000/svg";

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function icon(id, extraClass) {
    var svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("class", "icon" + (extraClass ? " " + extraClass : ""));
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    var use = document.createElementNS(SVG_NS, "use");
    use.setAttribute("href", "#i-" + id);
    svg.appendChild(use);
    return svg;
  }

  function safeExternal(url) {
    return typeof url === "string" && /^https:\/\//i.test(url) ? url : null;
  }

  function externalLink(href, className, label, iconId) {
    var a = el("a", className);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    if (iconId) a.appendChild(icon(iconId));
    a.appendChild(document.createTextNode(label));
    return a;
  }

  function normalize(text) {
    var s = String(text == null ? "" : text);
    if (s.normalize) s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return s.toLowerCase();
  }

  function hexToRgba(hex, alpha) {
    var m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex || "");
    if (!m) return "rgba(139, 92, 246, " + alpha + ")";
    return "rgba(" + parseInt(m[1], 16) + ", " + parseInt(m[2], 16) + ", " + parseInt(m[3], 16) + ", " + alpha + ")";
  }

  var MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  function monthYear(iso) {
    var parts = String(iso || "").split("-");
    var y = parseInt(parts[0], 10);
    var m = parseInt(parts[1], 10);
    if (!y || !m || m < 1 || m > 12) return "";
    return MONTHS[m - 1] + " " + y;
  }

  /* Colores de lenguaje inspirados en GitHub, ajustados para que se lean bien sobre fondo oscuro. */
  var LANG_COLORS = {
    "Python": "#3572A5", "HTML": "#e34c26", "JavaScript": "#f1e05a", "TypeScript": "#3178c6",
    "C#": "#1f9a3c", "Rust": "#dea584", "PHP": "#6a78c9", "Blade": "#f7523f",
    "Batchfile": "#C1F12E", "CSS": "#8b5cf6", "TeX": "#5da34d", "Kotlin": "#A97BFF",
    "Go": "#00ADD8", "PowerShell": "#4f8fd9", "C++": "#f34b7d", "Java": "#e08a3c"
  };
  var NO_LANG_LABEL = "Sin lenguaje";
  var NO_LANG_COLOR = "#8b96ad";

  function langLabel(p) { return p.lang || NO_LANG_LABEL; }
  function langColor(p) { return p.lang ? (LANG_COLORS[p.lang] || "#8b96ad") : NO_LANG_COLOR; }

  /* ------------------------------------------------------------------ *
   *  Normalización de datos y estadísticas
   * ------------------------------------------------------------------ */
  var CATS = DATA.categories || [];
  var CAT_BY_ID = {};
  CATS.forEach(function (c) { CAT_BY_ID[c.id] = c; });

  var PROJECTS = DATA.projects.map(function (p) {
    var cat = CAT_BY_ID[p.cat] || { id: p.cat, name: p.cat, color: "#8b5cf6", icon: "repo" };
    var item = {
      name: p.name,
      desc: p.desc || "Sin descripción.",
      lang: p.lang || null,
      created: p.created || "",
      pushed: p.pushed || "",
      stars: p.stars || 0,
      fork: !!p.fork,
      archived: !!p.archived,
      featured: !!p.featured,
      demo: safeExternal(p.demo),
      demoLabel: p.demoLabel || "Ver demo",
      cat: cat,
      url: DATA.profile.url + "/" + encodeURIComponent(p.name)
    };
    item.search = normalize([
      item.name, item.desc, langLabel(item), cat.name, item.demo ? "demo" : "", item.fork ? "fork" : "",
      item.archived ? "archivado" : "", item.featured ? "destacado" : ""
    ].join(" "));
    return item;
  });

  function uniqueLangs() {
    var map = {};
    PROJECTS.forEach(function (p) {
      var key = langLabel(p);
      if (!map[key]) map[key] = { label: key, color: langColor(p), count: 0 };
      map[key].count += 1;
    });
    return Object.keys(map).map(function (k) { return map[k]; }).sort(function (a, b) {
      return b.count - a.count || a.label.localeCompare(b.label, "es");
    });
  }

  var STATS = (function () {
    var years = PROJECTS.map(function (p) { return parseInt(String(p.created).slice(0, 4), 10); }).filter(Boolean);
    var langs = uniqueLangs().filter(function (l) { return l.label !== NO_LANG_LABEL; });
    return {
      repos: PROJECTS.length,
      own: PROJECTS.filter(function (p) { return !p.fork; }).length,
      forks: PROJECTS.filter(function (p) { return p.fork; }).length,
      demos: PROJECTS.filter(function (p) { return !!p.demo; }).length,
      langs: langs.length,
      cats: CATS.length,
      minYear: years.length ? Math.min.apply(null, years) : 0,
      maxYear: years.length ? Math.max.apply(null, years) : 0
    };
  })();

  /* Rellena los números escritos en el HTML (hero, terminal y «Sobre este portafolio»). */
  (function fillStats() {
    var stats = {
      repos: STATS.repos, langs: STATS.langs, cats: STATS.cats, demos: STATS.demos,
      years: STATS.minYear + "–" + STATS.maxYear, own: STATS.own
    };
    $all("[data-stat]").forEach(function (n) {
      var k = n.getAttribute("data-stat");
      if (stats[k] !== undefined) n.textContent = stats[k];
    });
    $all("[data-term]").forEach(function (n) {
      var k = n.getAttribute("data-term");
      if (stats[k] !== undefined) n.textContent = stats[k];
    });
    $all("[data-about]").forEach(function (n) {
      var k = n.getAttribute("data-about");
      if (stats[k] !== undefined) n.textContent = stats[k];
    });
  })();

  /* ------------------------------------------------------------------ *
   *  Animación de aparición (IntersectionObserver)
   * ------------------------------------------------------------------ */
  var revealObserver = null;
  if ("IntersectionObserver" in window) {
    revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -30px 0px", threshold: 0.04 });
  }

  function reveal(node, delayIndex) {
    node.classList.add("reveal");
    if (delayIndex) node.style.transitionDelay = Math.min(delayIndex, 8) * 35 + "ms";
    if (revealObserver) revealObserver.observe(node);
    else node.classList.add("in");
  }

  function onVisibleOnce(nodes, cb) {
    if (!("IntersectionObserver" in window)) { nodes.forEach(cb); return; }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { cb(entry.target); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.15 });
    nodes.forEach(function (n) { obs.observe(n); });
  }

  /* ------------------------------------------------------------------ *
   *  Marquesina de lenguajes
   * ------------------------------------------------------------------ */
  (function renderMarquee() {
    var track = $("#marquee-track");
    if (!track) return;
    var langs = uniqueLangs().filter(function (l) { return l.label !== NO_LANG_LABEL; });
    var frag = document.createDocumentFragment();
    for (var round = 0; round < 2; round++) {
      langs.forEach(function (l) {
        var item = el("span", "marquee-item");
        item.setAttribute("aria-hidden", round === 1 ? "true" : "false");
        var dot = el("i");
        dot.style.background = l.color;
        item.appendChild(dot);
        item.appendChild(document.createTextNode(l.label));
        item.appendChild(el("b", null, String(l.count)));
        frag.appendChild(item);
      });
    }
    track.appendChild(frag);
  })();

  /* ------------------------------------------------------------------ *
   *  Iconos y piezas comunes de tarjeta
   * ------------------------------------------------------------------ */
  function cardLink(href, label, iconId, isDemo) {
    var a = el("a", "mini-link" + (isDemo ? " is-demo" : ""));
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    a.appendChild(icon(iconId));
    a.appendChild(document.createTextNode(label));
    return a;
  }

  function metaFragment(p) {
    var frag = document.createDocumentFragment();
    var lang = el("span", "lang-tag");
    var dot = el("span", "lang-dot");
    dot.style.setProperty("--dot", langColor(p));
    dot.style.background = langColor(p);
    lang.appendChild(dot);
    lang.appendChild(document.createTextNode(langLabel(p)));
    frag.appendChild(lang);
    if (p.stars > 0) {
      var star = el("span", "star-tag");
      star.appendChild(icon("star"));
      star.appendChild(document.createTextNode(String(p.stars)));
      star.title = p.stars === 1 ? "1 estrella" : p.stars + " estrellas";
      frag.appendChild(star);
    }
    var upd = monthYear(p.pushed);
    if (upd) frag.appendChild(el("span", "updated", "Actualizado " + upd));
    return frag;
  }

  /* ------------------------------------------------------------------ *
   *  Proyectos destacados
   * ------------------------------------------------------------------ */
  (function renderFeatured() {
    var grid = $("#featured-grid");
    if (!grid) return;
    PROJECTS.filter(function (p) { return p.featured; }).forEach(function (p, i) {
      var card = el("article", "fcard");
      card.style.setProperty("--cat", p.cat.color);
      card.style.setProperty("--cat-soft", hexToRgba(p.cat.color, 0.16));

      var top = el("div", "fcard-top");
      var badge = el("span", "fcard-icon");
      badge.appendChild(icon(p.cat.icon));
      top.appendChild(badge);
      var chip = el("span", "chip-cat");
      chip.appendChild(el("span", "dot"));
      chip.appendChild(document.createTextNode(p.cat.name));
      top.appendChild(chip);
      card.appendChild(top);

      var title = el("h3", "fcard-title");
      var titleLink = externalLink(p.url, "", p.name);
      title.appendChild(titleLink);
      card.appendChild(title);

      card.appendChild(el("p", "fcard-desc", p.desc));

      var meta = el("div", "fcard-meta");
      meta.appendChild(metaFragment(p));
      card.appendChild(meta);

      var links = el("div", "fcard-links");
      links.appendChild(cardLink(p.url, "Ver código", "code", false));
      if (p.demo) links.appendChild(cardLink(p.demo, p.demoLabel, "arrow-ur", true));
      card.appendChild(links);

      reveal(card, i);
      grid.appendChild(card);
    });
  })();

  /* ------------------------------------------------------------------ *
   *  Filtros y rejilla completa de proyectos
   * ------------------------------------------------------------------ */
  var state = { q: "", cat: "all", lang: "all", sort: "recent" };
  var els = {
    grid: $("#projects-grid"),
    results: $("#results"),
    empty: $("#empty"),
    search: $("#search"),
    searchClear: $("#search-clear"),
    langFilter: $("#lang-filter"),
    sort: $("#sort"),
    pills: $("#cat-pills"),
    reset: $("#reset"),
    emptyReset: $("#empty-reset")
  };

  /* Píldoras de categoría */
  (function buildPills() {
    if (!els.pills) return;
    var options = [{ id: "all", name: "Todos", color: null, count: PROJECTS.length }];
    CATS.forEach(function (c) {
      options.push({
        id: c.id, name: c.name, color: c.color,
        count: PROJECTS.filter(function (p) { return p.cat.id === c.id; }).length
      });
    });
    options.forEach(function (opt) {
      var b = el("button", "pill");
      b.type = "button";
      b.setAttribute("data-cat", opt.id);
      b.setAttribute("aria-pressed", opt.id === state.cat ? "true" : "false");
      if (opt.color) {
        var d = el("span", "dot");
        d.style.background = opt.color;
        b.appendChild(d);
      }
      b.appendChild(document.createTextNode(opt.name));
      b.appendChild(el("span", "count", String(opt.count)));
      b.addEventListener("click", function () {
        state.cat = opt.id;
        syncPills();
        render();
      });
      els.pills.appendChild(b);
    });
  })();

  function syncPills() {
    $all(".pill", els.pills).forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-cat") === state.cat ? "true" : "false");
    });
  }

  /* Selector de lenguaje */
  (function buildLangFilter() {
    if (!els.langFilter) return;
    var langs = uniqueLangs();
    els.langFilter.appendChild(new Option("Todos los lenguajes", "all"));
    langs.forEach(function (l) {
      els.langFilter.appendChild(new Option(l.label + " (" + l.count + ")", l.label));
    });
  })();

  function currentList() {
    var terms = normalize(state.q).split(/\s+/).filter(Boolean);
    var list = PROJECTS.filter(function (p) {
      if (state.cat !== "all" && p.cat.id !== state.cat) return false;
      if (state.lang !== "all" && langLabel(p) !== state.lang) return false;
      for (var i = 0; i < terms.length; i++) {
        var t = terms[i];
        if (t.length <= 2) {
          /* Las búsquedas de 1–2 letras («IA», «Go», «C#») solo coinciden al inicio de una palabra. */
          var re = new RegExp("(^|[^a-z0-9])" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
          if (!re.test(p.search)) return false;
        } else if (p.search.indexOf(t) === -1) {
          return false;
        }
      }
      return true;
    });

    function byPushed(a, b) {
      return String(b.pushed).localeCompare(String(a.pushed)) || a.name.localeCompare(b.name, "es");
    }
    list.sort(function (a, b) {
      if (state.sort === "name") return a.name.localeCompare(b.name, "es", { numeric: true, sensitivity: "base" });
      if (state.sort === "stars") return (b.stars - a.stars) || byPushed(a, b);
      if (state.sort === "featured") return ((b.featured ? 1 : 0) - (a.featured ? 1 : 0)) || byPushed(a, b);
      return byPushed(a, b);
    });
    return list;
  }

  function buildProjectCard(p) {
    var card = el("article", "pcard");
    card.style.setProperty("--cat", p.cat.color);
    card.style.setProperty("--cat-soft", hexToRgba(p.cat.color, 0.16));

    var top = el("div", "pcard-top");
    var cat = el("span", "pcard-cat");
    cat.appendChild(el("span", "dot"));
    cat.appendChild(document.createTextNode(p.cat.name));
    top.appendChild(cat);

    if (p.fork || p.archived) {
      var badges = el("span", "badges");
      if (p.fork) {
        var bf = el("span", "badge is-fork");
        bf.appendChild(icon("fork"));
        bf.appendChild(document.createTextNode("Fork"));
        bf.title = "Fork de otro repositorio";
        badges.appendChild(bf);
      }
      if (p.archived) {
        var ba = el("span", "badge is-archived");
        ba.appendChild(icon("archive"));
        ba.appendChild(document.createTextNode("Archivado"));
        ba.title = "Repositorio archivado (solo lectura)";
        badges.appendChild(ba);
      }
      top.appendChild(badges);
    }
    card.appendChild(top);

    var title = el("h3", "pcard-title");
    title.appendChild(externalLink(p.url, "", p.name));
    card.appendChild(title);

    card.appendChild(el("p", "pcard-desc", p.desc));

    var foot = el("div", "pcard-foot");
    var meta = el("div", "pcard-meta");
    meta.appendChild(metaFragment(p));
    foot.appendChild(meta);

    var links = el("div", "pcard-links");
    links.appendChild(cardLink(p.url, "Ver código", "code", false));
    if (p.demo) links.appendChild(cardLink(p.demo, p.demoLabel, "arrow-ur", true));
    foot.appendChild(links);
    card.appendChild(foot);

    return card;
  }

  function render() {
    if (!els.grid) return;
    var list = currentList();
    var frag = document.createDocumentFragment();
    list.forEach(function (p, i) {
      var card = buildProjectCard(p);
      reveal(card, i);
      frag.appendChild(card);
    });
    els.grid.textContent = "";
    els.grid.appendChild(frag);

    var total = PROJECTS.length;
    els.results.innerHTML = "";
    els.results.appendChild(document.createTextNode("Mostrando "));
    els.results.appendChild(el("strong", null, String(list.length)));
    els.results.appendChild(document.createTextNode(list.length === 1 ? " proyecto de " : " proyectos de "));
    els.results.appendChild(el("strong", null, String(total)));
    if (list.length !== total) {
      els.results.appendChild(document.createTextNode(" · filtros activos"));
    }

    els.empty.hidden = list.length !== 0;
    els.grid.hidden = list.length === 0;

    var filtered = state.q.trim() !== "" || state.cat !== "all" || state.lang !== "all";
    els.reset.hidden = !filtered;
    els.searchClear.hidden = state.q === "";
  }

  function resetFilters() {
    state.q = "";
    state.cat = "all";
    state.lang = "all";
    if (els.search) els.search.value = "";
    if (els.langFilter) els.langFilter.value = "all";
    syncPills();
    render();
    if (els.search) els.search.focus();
  }

  if (els.search) {
    els.search.addEventListener("input", function () {
      state.q = els.search.value;
      render();
    });
    els.search.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && els.search.value) {
        els.search.value = "";
        state.q = "";
        render();
      }
    });
  }
  if (els.searchClear) {
    els.searchClear.addEventListener("click", function () {
      els.search.value = "";
      state.q = "";
      render();
      els.search.focus();
    });
  }
  if (els.langFilter) {
    els.langFilter.addEventListener("change", function () {
      state.lang = els.langFilter.value;
      render();
    });
  }
  if (els.sort) {
    els.sort.addEventListener("change", function () {
      state.sort = els.sort.value;
      render();
    });
  }
  if (els.reset) els.reset.addEventListener("click", resetFilters);
  if (els.emptyReset) els.emptyReset.addEventListener("click", resetFilters);

  /* Atajo de teclado: «/» enfoca la búsqueda. */
  document.addEventListener("keydown", function (ev) {
    var target = ev.target || {};
    var tag = String(target.tagName || "").toLowerCase();
    if (ev.key === "/" && tag !== "input" && tag !== "textarea" && tag !== "select" && !ev.ctrlKey && !ev.metaKey && !ev.altKey) {
      if (els.search) {
        ev.preventDefault();
        els.search.focus();
        els.search.scrollIntoView({ block: "center", behavior: "smooth" });
      }
    }
  });

  render();

  /* ------------------------------------------------------------------ *
   *  Cifras: gráficos en HTML/CSS
   * ------------------------------------------------------------------ */
  function barRow(label, value, max, color, suffixTitle) {
    var row = el("div", "bar-row");
    if (suffixTitle) row.title = suffixTitle;
    row.appendChild(el("span", "bar-label", label));
    var track = el("span", "bar-track");
    var fill = el("span", "bar-fill");
    if (color) fill.style.setProperty("--dot", color);
    fill.setAttribute("data-width", Math.max(4, Math.round((value / max) * 100)) + "%");
    track.appendChild(fill);
    row.appendChild(track);
    row.appendChild(el("span", "bar-val", String(value)));
    return row;
  }

  var pendingBars = [];

  (function renderYearBars() {
    var box = $("#year-bars");
    if (!box) return;
    var byYear = {};
    PROJECTS.forEach(function (p) {
      var y = String(p.created).slice(0, 4);
      if (!y) return;
      byYear[y] = (byYear[y] || 0) + 1;
    });
    var years = Object.keys(byYear).sort();
    var max = Math.max.apply(null, years.map(function (y) { return byYear[y]; }));
    years.forEach(function (y) {
      var row = barRow(y, byYear[y], max, null, byYear[y] + (byYear[y] === 1 ? " repositorio creado en " : " repositorios creados en ") + y);
      box.appendChild(row);
      pendingBars.push(row.querySelector(".bar-fill"));
    });
  })();

  (function renderLangBars() {
    var box = $("#lang-bars");
    if (!box) return;
    var langs = uniqueLangs().filter(function (l) { return l.label !== NO_LANG_LABEL; }).slice(0, 8);
    var max = Math.max.apply(null, langs.map(function (l) { return l.count; }));
    langs.forEach(function (l) {
      var row = barRow(l.label, l.count, max, l.color, l.label + ": " + l.count + (l.count === 1 ? " repositorio" : " repositorios"));
      box.appendChild(row);
      pendingBars.push(row.querySelector(".bar-fill"));
    });
  })();

  onVisibleOnce(pendingBars, function (fill) {
    var w = fill.getAttribute("data-width") || "0%";
    requestAnimationFrame(function () { fill.style.width = w; });
  });

  (function renderCatBreakdown() {
    var box = $("#cat-breakdown");
    if (!box) return;
    var total = PROJECTS.length || 1;
    CATS.forEach(function (c) {
      var count = PROJECTS.filter(function (p) { return p.cat.id === c.id; }).length;
      var share = Math.round((count / total) * 100);
      var item = el("div", "cat-item");
      item.style.setProperty("--cat", c.color);
      item.style.setProperty("--cat-soft", hexToRgba(c.color, 0.16));

      var top = el("div", "cat-item-top");
      var ic = el("span", "cat-item-icon");
      ic.appendChild(icon(c.icon));
      top.appendChild(ic);
      top.appendChild(el("span", "cat-item-name", c.name));
      top.appendChild(el("span", "cat-item-count", String(count)));
      item.appendChild(top);

      var track = el("span", "bar-track");
      var fill = el("span", "bar-fill");
      fill.style.background = c.color;
      fill.setAttribute("data-width", Math.max(4, share) + "%");
      track.appendChild(fill);
      item.appendChild(track);
      item.appendChild(el("span", "cat-item-share", share + "% de los repositorios"));
      box.appendChild(item);
      pendingBars.push(fill);
    });
    /* Las barras de categoría se añadieron después de crear el observador: reinscribirlas. */
    onVisibleOnce(pendingBars.slice(-CATS.length), function (fill) {
      var w = fill.getAttribute("data-width") || "0%";
      requestAnimationFrame(function () { fill.style.width = w; });
    });
  })();

  /* ------------------------------------------------------------------ *
   *  Tema claro / oscuro y cabecera
   * ------------------------------------------------------------------ */
  (function themeSetup() {
    var root = document.documentElement;
    var btn = $("#theme-toggle");
    var meta = document.querySelector('meta[name="theme-color"]');
    function applyLabel() {
      var light = root.getAttribute("data-theme") === "light";
      if (btn) {
        btn.setAttribute("aria-label", light ? "Cambiar a tema oscuro" : "Cambiar a tema claro");
        btn.title = light ? "Cambiar a tema oscuro" : "Cambiar a tema claro";
      }
      if (meta) meta.setAttribute("content", light ? "#f5f6fb" : "#07090f");
    }
    applyLabel();
    if (!btn) return;
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("maxius-portafolio-theme", next); } catch (e) {}
      applyLabel();
    });
  })();

  (function headerScroll() {
    var header = $(".site-header");
    if (!header) return;
    function update() {
      if (window.scrollY > 10) header.classList.add("is-scrolled");
      else header.classList.remove("is-scrolled");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
  })();
})();
