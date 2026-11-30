(function () {
  "use strict";
  var D = window.PORTFOLIO;
  if (!D) return;
  var reduz = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ================= utilitários ================= */
  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === "class") el.className = v;
      else if (k === "text") el.textContent = v;
      else el.setAttribute(k, v === true ? "" : v);
    });
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function add(el, c) {
    if (c === null || c === undefined || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { add(el, x); }); return; }
    el.append(c.nodeType ? c : document.createTextNode(String(c)));
  }
  function $(id) { return document.getElementById(id); }
  function chips(itens) { return h("div", { class: "chips" }, (itens || []).map(function (i) { return h("span", { class: "chip", text: i }); })); }
  function animar(el, classe) {
    if (reduz || !el) return;
    el.classList.remove(classe); void el.offsetWidth; el.classList.add(classe);
  }
  function lista(itens, classe) {
    return h("ul", { class: classe || "lista-traco" }, (itens || []).map(function (t) { return h("li", { text: t }); }));
  }

  /* ================= tema ================= */
  (function () {
    var btn = $("theme-btn"), root = document.documentElement;
    try { var s = localStorage.getItem("tema"); if (s === "light" || s === "dark") root.setAttribute("data-theme", s); } catch (e) {}
    function atual() {
      var t = root.getAttribute("data-theme");
      if (t === "light" || t === "dark") return t;
      return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    }
    function rotular() { btn.setAttribute("aria-label", atual() === "dark" ? "Mudar para tema claro" : "Mudar para tema escuro"); }
    btn.addEventListener("click", function () {
      var novo = atual() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", novo);
      try { localStorage.setItem("tema", novo); } catch (e) {}
      rotular();
    });
    rotular();
  })();

  /* borda do topo ao rolar */
  (function () {
    var bar = document.querySelector(".topbar");
    function f() { bar.classList.toggle("rolou", window.scrollY > 8); }
    window.addEventListener("scroll", f, { passive: true }); f();
  })();

  /* ================= status: barras, não cor ================= */
  var STATUS = {
    concluido: { label: "Concluído", nivel: 3 },
    desenvolvimento: { label: "Em desenvolvimento", nivel: 2 },
    piloto: { label: "Piloto", nivel: 2 },
    prototipo: { label: "Protótipo", nivel: 1 },
    planejado: { label: "Planejado", nivel: 0 }
  };
  function status(chave) {
    var s = STATUS[chave] || { label: chave, nivel: 0 };
    var m = h("span", { class: "meter", "aria-hidden": "true" });
    for (var i = 1; i <= 3; i++) m.append(h("i", { class: i <= s.nivel ? "on" : "" }));
    return h("span", { class: "status" }, m, s.label);
  }

  /* ================= duração ================= */
  function meses(ini, fim) {
    function p(s) { var a = String(s).split("/"); return { m: +a[0], y: +a[1] }; }
    var a = p(ini), agora = new Date();
    var b = /atual/i.test(fim) ? { m: agora.getMonth() + 1, y: agora.getFullYear() } : p(fim);
    return Math.max(1, (b.y * 12 + b.m) - (a.y * 12 + a.m) + 1);
  }
  function duracao(n) {
    var anos = Math.floor(n / 12), r = n % 12, partes = [];
    if (anos) partes.push(anos + (anos === 1 ? " ano" : " anos"));
    if (r) partes.push(r + (r === 1 ? " mês" : " meses"));
    return partes.join(" e ");
  }

  /* ================= carrossel de cartões ================= */
  function carrossel(slides, rotulo) {
    var n = slides.length;
    var root = h("div", { class: "carousel", role: "region", "aria-roledescription": "carrossel", "aria-label": rotulo });
    var track = h("div", { class: "track" });
    var els = slides.map(function (c, i) {
      var s = h("div", { class: "slide", role: "group", "aria-roledescription": "slide", "aria-label": (i + 1) + " de " + n }, c);
      track.append(s); return s;
    });
    var prev = h("button", { class: "btn-nav", type: "button", "aria-label": "Anteriores", text: "←" });
    var next = h("button", { class: "btn-nav", type: "button", "aria-label": "Próximos", text: "→" });
    var counter = h("span", { class: "counter", "aria-live": "polite" });
    var barra = h("div", { class: "car-progresso", "aria-hidden": "true" }, h("span"));
    var controls = h("div", { class: "controls" }, prev, next, barra, counter);
    root.append(track, controls);

    var atual = 0;
    function passo() { return els.length > 1 ? els[1].offsetLeft - els[0].offsetLeft : track.clientWidth; }
    function ir(i) {
      i = Math.max(0, Math.min(n - 1, i));
      track.scrollTo({ left: els[i].offsetLeft - els[0].offsetLeft, behavior: reduz ? "auto" : "smooth" });
    }
    function noFim() { return track.scrollLeft + track.clientWidth >= track.scrollWidth - 2; }
    function atualizar() {
      var st = passo() || 1;
      atual = Math.min(n - 1, Math.round(track.scrollLeft / st));
      var vis = Math.max(1, Math.floor((track.clientWidth + 18) / st));
      var ult = noFim() ? n - 1 : Math.min(n - 1, atual + vis - 1);
      var cabe = track.scrollWidth <= track.clientWidth + 2;
      controls.hidden = cabe;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = noFim();
      counter.textContent = (ult > atual ? (atual + 1) + "–" + (ult + 1) : (atual + 1)) + " / " + n;
      barra.firstChild.style.width = ((ult + 1) / n * 100) + "%";
    }
    var raf = 0;
    track.addEventListener("scroll", function () {
      if (raf) return; raf = requestAnimationFrame(function () { raf = 0; atualizar(); });
    }, { passive: true });
    prev.addEventListener("click", function () { ir(atual - 1); });
    next.addEventListener("click", function () { ir(atual + 1); });

    // arrastar com o mouse
    var drag = null;
    track.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      drag = { x: e.clientX, left: track.scrollLeft, idx: atual, moveu: false };
    });
    window.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x;
      if (!drag.moveu && Math.abs(dx) > 5) { drag.moveu = true; track.classList.add("arrastando"); }
      if (drag.moveu) track.scrollLeft = drag.left - dx;
    });
    window.addEventListener("pointerup", function (e) {
      if (!drag) return;
      var d = drag, dx = e.clientX - d.x; drag = null;
      if (!d.moveu) return;
      track.classList.remove("arrastando");
      var qtd = Math.max(1, Math.round(Math.abs(dx) / (passo() || 1)));
      ir(dx < -40 ? d.idx + qtd : dx > 40 ? d.idx - qtd : d.idx);
      function bloquear(ev) { ev.preventDefault(); ev.stopPropagation(); }
      track.addEventListener("click", bloquear, true);
      setTimeout(function () { track.removeEventListener("click", bloquear, true); }, 0);
    });
    track.addEventListener("dragstart", function (e) { e.preventDefault(); });
    window.addEventListener("resize", atualizar);
    requestAnimationFrame(atualizar);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(atualizar);
    return root;
  }

  /* ================= topo e hero ================= */
  var p = D.perfil, c = D.contato;
  $("brand-mark").textContent = p.iniciais;
  $("brand-nome").textContent = p.nome;
  $("monograma").textContent = p.iniciais;
  p.titulo.forEach(function (linha, i) {
    $("hero-titulo").append(h("span", { class: i === p.titulo.length - 1 ? "destaque" : "", text: linha }));
  });
  $("hero-local").textContent = p.cidade;
  $("hero-frase").textContent = p.frase;
  ["topo-cv", "hero-cv"].forEach(function (id) {
    if (c.curriculoPdf) $(id).setAttribute("href", c.curriculoPdf); else $(id).hidden = true;
  });

  /* ================= faixa de áreas ================= */
  $("faixa-titulo").textContent = D.areas.chamada;
  D.areas.itens.forEach(function (a) {
    $("faixa-cards").append(h("article", { class: "area" },
      h("h3", { text: a.nome }),
      h("ul", null, a.itens.map(function (i) { return h("li", { text: i }); }))));
  });

  /* ================= projetos ================= */
  var porId = {};
  function capa(pr) {
    return h("div", { class: "proj-capa", "aria-hidden": "true" },
      h("div", { class: "dots" }, h("i"), h("i"), h("i")),
      h("pre", { text: (pr.capa || []).join("\n") }),
      h("span", { class: "mono", text: pr.nome.split(/\s+/).map(function (w) { return w[0]; }).join("").slice(0, 2).toUpperCase() }));
  }
  var cards = D.projetos.map(function (pr) {
    porId[pr.id] = pr;
    var b = h("button", { class: "proj", type: "button", "aria-haspopup": "dialog", "aria-label": "Ver detalhes de " + pr.nome },
      capa(pr),
      h("div", { class: "proj-corpo" },
        h("span", { class: "eyebrow", text: pr.area }),
        h("h3", { text: pr.nome }),
        h("p", { text: pr.resumo }),
        h("div", { class: "proj-rodape" }, status(pr.status)),
        h("span", { class: "proj-ver" }, "Ver detalhes ", h("span", { class: "seta", text: "→" }))));
    b.addEventListener("click", function () { abrir(pr.id, b); });
    return b;
  });
  $("projetos-lista").append(carrossel(cards, "Projetos"));

  // detalhe em diálogo, com link próprio (#projeto-<id>)
  var dlg = $("detalhe"), inner = $("detalhe-inner"), origem = null;
  function abrir(id, de) {
    var pr = porId[id];
    if (!pr) return;
    origem = de || origem;
    var fechar = h("button", { class: "det-fechar", type: "button", "aria-label": "Fechar", text: "×" });
    fechar.addEventListener("click", function () { dlg.close(); });
    var rodape = h("div", { class: "det-rodape" },
      pr.nota ? h("p", { class: "det-nota", text: pr.nota }) : h("span"),
      pr.link ? h("a", { class: "btn btn-sm", href: pr.link, target: "_blank", rel: "noopener" }, (pr.linkRotulo || "Abrir") + " ↗") : null);
    inner.replaceChildren(
      h("div", { class: "det-topo" },
        h("div", null, h("p", { class: "eyebrow", text: pr.area }), h("h2", { id: "detalhe-titulo", text: pr.nome })),
        fechar),
      h("div", { class: "det-meta" }, status(pr.status)),
      h("p", { class: "det-sobre", text: pr.sobre }),
      h("figure", { class: "det-capa", style: "margin:0" }, h("pre", { text: (pr.capa || []).join("\n") })),
      h("div", { class: "det-cols" },
        h("div", null, h("p", { class: "mini", text: "O que faz" }), lista(pr.destaques)),
        h("div", null, h("p", { class: "mini", text: "Segurança e qualidade" }), lista(pr.seguranca))),
      h("div", null, h("p", { class: "mini", text: "Tecnologias" }), chips(pr.stack)),
      rodape);
    if (!dlg.open) dlg.showModal();
    inner.scrollTop = 0; dlg.scrollTop = 0;
    try { history.replaceState(null, "", "#projeto-" + id); } catch (e) {}
  }
  dlg.addEventListener("close", function () {
    try { history.replaceState(null, "", "#projetos"); } catch (e) {}
    if (origem && document.contains(origem)) origem.focus({ preventScroll: true });
  });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  function pelaHash() {
    var m = /^#projeto-([a-z0-9-]+)$/.exec(location.hash);
    if (m && porId[m[1]]) abrir(m[1]);
  }
  window.addEventListener("hashchange", pelaHash);
  pelaHash();

  /* ================= experiência ================= */
  D.experiencias.forEach(function (e) {
    var atual = /atual/i.test(e.fim);
    $("linha-exp").append(h("li", { class: "marco" + (atual ? " atual" : "") },
      h("article", { class: "cartao" },
        h("div", { class: "cartao-topo" },
          h("div", null, h("h3", { text: e.empresa }), h("p", { class: "cargo", text: e.cargo })),
          h("p", { class: "datas", style: "margin:0" }, e.inicio + " – " + (atual ? "atual" : e.fim),
            h("span", { class: "dur", text: duracao(meses(e.inicio, e.fim)) }))),
        chips(e.ferramentas),
        h("ul", { class: "ativ" }, e.atividades.map(function (a) { return h("li", { text: a }); })))));
  });

  /* ================= mapa de atuação ================= */
  (function () {
    var T = D.topologia;
    if (!T) { $("atuacao").hidden = true; return; }
    var LAYOUT = {
      largo: { internet: [6, 50], firewall: [24, 50], rede: [44, 50], servidores: [66, 24], estacoes: [66, 76], identidade: [88, 24], automacao: [88, 76] },
      alto: { internet: [50, 6], firewall: [50, 21], rede: [50, 37], servidores: [26, 57], estacoes: [74, 57], identidade: [26, 82], automacao: [74, 82] }
    };
    var SVG = "http://www.w3.org/2000/svg";
    var mapa = h("div", { class: "topo" });
    var svg = document.createElementNS(SVG, "svg");
    svg.setAttribute("class", "topo-linhas"); svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("preserveAspectRatio", "none"); svg.setAttribute("aria-hidden", "true");
    mapa.append(svg);
    var linhas = T.links.map(function (l) {
      var base = document.createElementNS(SVG, "line");
      base.setAttribute("class", "lk" + (l[2] ? " tracejado" : "")); svg.append(base);
      var fluxo = null;
      if (!l[2]) { fluxo = document.createElementNS(SVG, "line"); fluxo.setAttribute("class", "fluxo"); svg.append(fluxo); }
      return { de: l[0], para: l[1], base: base, fluxo: fluxo };
    });
    var nos = {};
    var botoes = T.nos.map(function (no) {
      nos[no.id] = no;
      var ativo = no.ferramentas.length > 0;
      var el = h(ativo ? "button" : "div", {
        class: "no" + (ativo ? "" : " no-passivo"), type: ativo ? "button" : null,
        "aria-pressed": ativo ? "false" : null, "data-id": no.id
      }, h("span", { class: "no-sigla", text: no.sigla }), h("span", { text: no.nome }));
      if (ativo) el.addEventListener("click", function () { sel(no.id, true); });
      mapa.append(el); return el;
    });
    var painel = h("div", { class: "topo-painel", "aria-live": "polite" });
    $("topo-wrap").append(mapa, painel);
    function pos() {
      var modo = mapa.clientWidth < 620 ? "alto" : "largo";
      mapa.classList.toggle("alto", modo === "alto");
      var L = LAYOUT[modo];
      botoes.forEach(function (b) { var q = L[b.getAttribute("data-id")]; b.style.left = q[0] + "%"; b.style.top = q[1] + "%"; });
      linhas.forEach(function (l) {
        var a = L[l.de], z = L[l.para];
        [l.base, l.fluxo].forEach(function (ln) {
          if (!ln) return;
          ln.setAttribute("x1", a[0]); ln.setAttribute("y1", a[1]); ln.setAttribute("x2", z[0]); ln.setAttribute("y2", z[1]);
        });
      });
    }
    function sel(id, user) {
      var no = nos[id];
      botoes.forEach(function (b) { if (b.tagName === "BUTTON") b.setAttribute("aria-pressed", b.getAttribute("data-id") === id ? "true" : "false"); });
      linhas.forEach(function (l) { l.base.classList.toggle("on", l.de === id || l.para === id); });
      painel.replaceChildren(
        h("div", { class: "topo-titulo" }, h("span", { class: "no-sigla", text: no.sigla }), h("h3", { text: no.nome })),
        h("div", { class: "topo-cols" },
          h("div", null, h("p", { class: "mini", text: "Ferramentas" }), chips(no.ferramentas)),
          h("div", null, h("p", { class: "mini", text: "Onde usei" }), h("ul", { class: "onde" }, no.onde.map(function (o) { return h("li", { text: o }); })))));
      if (user) animar(painel, "entra");
    }
    pos(); sel(T.inicial, false);
    if (window.ResizeObserver) new ResizeObserver(pos).observe(mapa); else window.addEventListener("resize", pos);
  })();

  /* ================= IA ================= */
  (function () {
    var A = D.ia;
    if (!A) { $("ia").hidden = true; return; }
    $("ia-body").append(
      h("p", { class: "ia-resumo", text: A.resumo }),
      h("ol", { class: "ia-fluxo", "aria-label": "Como uso IA, passo a passo" }, A.fluxo.map(function (f) {
        var meu = f.quem !== "IA";
        return h("li", { class: "ia-passo " + (meu ? "meu" : "ia") },
          h("span", { class: "ia-quem", text: meu ? "eu" : "IA" }),
          h("strong", { class: "ia-etapa", text: f.etapa }),
          h("span", { class: "ia-txt", text: f.texto }));
      })),
      h("div", { class: "ia-cols" },
        h("div", null, h("p", { class: "mini", text: "Onde uso" }), lista(A.uso, "ia-lista mais")),
        h("div", null, h("p", { class: "mini", text: "O que não entrego à IA" }), lista(A.naoDelego, "ia-lista menos"))),
      A.formacao && A.formacao.length ? h("p", { class: "ia-form" }, h("span", { class: "mini", text: "Formação em IA" }), A.formacao.join("  ·  ")) : null);
  })();

  /* ================= formação e certificações ================= */
  D.formacao.forEach(function (f, i) {
    $("linha-form").append(h("li", { class: "marco" + (/andamento/.test(f.periodo) ? " atual" : "") },
      h("article", { class: "cartao" },
        h("span", { class: "tipo", text: f.tipo }),
        h("h3", { text: f.curso }),
        h("p", { class: "inst", text: f.instituicao + " · " + f.periodo }))));
  });
  D.certificacoes.forEach(function (ct) {
    var cheio = ct.tipo === "certificado";
    $("certs-lista").append(h("li", null,
      h("span", { class: "sel" + (cheio ? " cheio" : ""), role: "img", "aria-label": cheio ? "Certificado" : "Curso" }),
      h("span", { class: "nome", text: ct.nome }),
      ct.data ? h("span", { class: "data", text: ct.data }) : null,
      h("span", { class: "emissor", text: ct.emissor })));
  });

  /* ================= sobre e contato ================= */
  p.sobre.forEach(function (t) { $("sobre-texto").append(h("p", { text: t })); });
  var lc = $("contato-lista");
  if (c.email) {
    var emailEl = h("span", { class: "v", text: c.email });
    var copiar = h("button", { class: "btn btn-sm", type: "button", text: "Copiar" });
    copiar.addEventListener("click", function () {
      function ok() { copiar.textContent = "Copiado"; setTimeout(function () { copiar.textContent = "Copiar"; }, 1800); }
      function selecionar() {
        var r = document.createRange(); r.selectNodeContents(emailEl);
        var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
        copiar.textContent = "Selecionado: Ctrl+C";
      }
      try { navigator.clipboard.writeText(c.email).then(ok, selecionar); } catch (e) { selecionar(); }
    });
    lc.append(h("div", { class: "row" }, h("span", { class: "k", text: "E-mail" }), emailEl, copiar));
  }
  [["LinkedIn", c.linkedin], ["GitHub", c.github]].forEach(function (par) {
    if (!par[1]) return;
    lc.append(h("div", { class: "row" },
      h("span", { class: "k", text: par[0] }),
      h("span", { class: "v", text: par[1].replace(/^https?:\/\/(www\.)?/, "") }),
      h("a", { class: "btn btn-sm", href: par[1], target: "_blank", rel: "noopener", text: "Abrir ↗" })));
  });
  if (c.curriculoPdf) {
    lc.append(h("div", { class: "row" },
      h("span", { class: "k", text: "Currículo" }),
      h("span", { class: "v", text: "PDF, 1 página" }),
      h("a", { class: "btn btn-sm primary", href: c.curriculoPdf, target: "_blank", rel: "noopener", text: "Baixar" })));
  }

  $("rodape").append(h("span", { text: p.nomeCompleto + " · " + p.cidade }), h("span", { text: "Atualizado em " + D.atualizado }));
})();
