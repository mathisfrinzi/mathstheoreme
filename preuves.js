/* Onglets de l'interface (Graphe / Preuves) et vue « Preuves » : data/preuves.json.
   Une preuve est rattachée à une arête (théorème) du graphe ; ses étapes citent leur justification. */
(function () {
  var onglets = document.getElementById("onglets"), main = document.querySelector("main"), vue = document.getElementById("preuves");
  var controls = document.querySelector("header .controls"), P = (window.PREUVES && window.PREUVES.preuves) || [];
  var edges = {}; GRAPH.edges.forEach(function (e) { edges[e.id] = e; });
  var nodes = {}; GRAPH.nodes.forEach(function (n) { nodes[n.id] = n; });
  var STAT = { redigee: ["rédigée", "ok"], automatique: ["automatique", "auto"], a_faire: ["à rédiger", ""] };
  var courant = null;

  function lab(id) { return nodes[id] ? nodes[id].label : id; }
  function enonceDe(p) {
    var e = edges[p.arete]; if (!e) { return p.enonce || ""; }
    return "<b>" + esc(lab(e.from)) + "</b> ⊆ <b>" + esc(lab(e.to)) + "</b>" + (e.statement ? "<div style='margin-top:6px'>" + esc(e.statement) + "</div>" : "");
  }
  function liste() {
    var q = (document.getElementById("psearch").value || "").toLowerCase(), h = [], n = 0;
    P.forEach(function (p) {
      var e = edges[p.arete] || {}, txt = (p.id + " " + (p.dans_label || "") + " " + p.titre + " " + lab(e.from) + " " + lab(e.to) + " " + (e.theorem || "")).toLowerCase();
      if (q && txt.indexOf(q) < 0) { return; }
      n++;
      var s = STAT[p.statut] || STAT.a_faire;
      if (p.source) {
        h.push("<div class='pit" + (courant === p.id ? " sel" : "") + "' data-id='" + esc(p.id) + "'><div class='t'>" + esc(p.id) + " — " + esc(p.titre) + "</div><div class='s'><span class='badge " + GENRE_CLS[genreDe(p)] + "'>" + GENRE_LAB[genreDe(p)] + "</span>" + etatBadge(p, true) + esc(p.dans_label || "") + "</div></div>");
        return;
      }
      h.push("<div class='pit" + (courant === p.id ? " sel" : "") + "' data-id='" + esc(p.id) + "'><div class='t'>" + esc(p.titre) + "</div><div class='s'><span class='badge " + s[1] + "'>" + s[0] + "</span>" + (p.verifiee ? "<span class='badge ok'>vérifiée ✓</span>" : (p.source ? "<span class='badge ko'>non vérifiée</span>" : "")) + (e.from ? esc(lab(e.from)) + " ⊆ " + esc(lab(e.to)) : "") + "</div></div>");
    });
    var kinds = GRAPH.edges.filter(function (e) { return e.kind === "inclusion"; }).length, avec = {};
    P.forEach(function (p) { avec[p.arete] = 1; });
    var nb = function (g) { return P.filter(function (x) { return genreDe(x) === g; }).length; }, nOk = P.filter(function (x) { return x.verifiee; }).length;
    var pl = function (n, s) { return n + " " + s + (n > 1 ? "s" : ""); };
    if (P.some(function (x) { return x.source; })) { document.getElementById("pcount").textContent = P.length + " fichiers de preuve : " + pl(nb("theoreme"), "théorème") + ", " + pl(nb("definition"), "définition") + ", " + pl(nb("axiome"), "axiome") + " · " + nOk + " sans erreur sur " + P.length; document.getElementById("pitems").innerHTML = h.join("") || "<p class='muted'>Aucune preuve ne correspond.</p>"; return; }
    document.getElementById("pcount").textContent = n + " preuve" + (n > 1 ? "s" : "") + " · " + Object.keys(avec).length + " théorèmes d'inclusion couverts sur " + kinds;
    document.getElementById("pitems").innerHTML = h.join("") || "<p class='muted'>Aucune preuve" + (P.length ? " ne correspond." : " dans data/preuves.json.") + "</p>";
  }
  function montre(id) {
    var p = P.filter(function (x) { return x.id === id; })[0]; if (!p) { return; }
    courant = id;
    if (p.source) { montreDouble(p); return; }
    var s = STAT[p.statut] || STAT.a_faire, h = ["<h2>" + esc(p.titre) + "</h2><div><span class='badge " + s[1] + "'>" + s[0] + "</span>" + (p.auteur ? "<span class='badge'>" + esc(p.auteur) + "</span>" : "") + "</div>"];
    h.push("<div class='enonce'>" + enonceDe(p) + "</div>");
    if (p.hypotheses && p.hypotheses.length) { h.push("<p><b>Hypothèses.</b> " + p.hypotheses.map(esc).join(" ; ") + "</p>"); }
    h.push("<ol class='etapes'>");
    (p.etapes || []).forEach(function (st) {
      h.push("<li id='st" + esc(st.id) + "'>" + st.texte + (st.justification ? " <span class='just'>— " + st.justification + "</span>" : "") + "</li>");
    });
    h.push("</ol>");
    if (p.conclusion) { h.push("<p><b>Conclusion.</b> " + p.conclusion + "</p>"); }
    if (p.note) { h.push("<p class='muted'>" + esc(p.note) + "</p>"); }
    if (edges[p.arete]) { h.push("<p><button type='button' id='pvoir'>Voir ce théorème dans le graphe</button></p>"); }
    var el = document.getElementById("pview"); el.innerHTML = h.join("");
    mathifyEl(el);
    var b = document.getElementById("pvoir");
    if (b) { b.addEventListener("click", function () { aller("graphe"); var e = edges[p.arete]; if (window.goToNode) { window.goToNode(e.from); } showPanel(edgeHtml(e)); }); }
    liste();
  }
  /* Preuve formelle (.preuve) : code à gauche, rédaction LaTeX à droite ; survoler une ligne la surligne des deux côtés. */
  // Dans le code : « variable s : NOEUD » et « par THÉORÈME » deviennent des liens (vers le graphe, vers la preuve citée).
  function lienCode(l) {
    var s = esc(l);
    s = s.replace(/^(variable\s+\w+\s*:\s*)([^\s]+)/, function (m, a, id) { return nodes[id] ? a + "<a class='nlien' data-n='" + esc(id) + "'>" + esc(id) + "</a>" : m; });
    s = s.replace(/(\spar\s+)([A-Za-z0-9_]+)/, function (m, a, id) { return P.some(function (x) { return x.id === id; }) ? a + "<a class='plien' data-p='" + esc(id) + "'>" + esc(id) + "</a>" : m; });
    return s || "&nbsp;";
  }
  // Genre d'un fichier : théorème (démontré), définition (pose une notion ou un symbole), axiome (admis).
  var GENRE_LAB = { theoreme: "théorème", definition: "définition", axiome: "axiome", proposition: "hypothèse" };
  var GENRE_LONG = { theoreme: "théorème", definition: "définition (pose une notion, ne démontre rien)", axiome: "axiome (admis, non démontré)",
    proposition: "proposition supposée (non démontrée : un théorème la pose en hyp-prop, pour ses propres objets)" };
  var GENRE_CLS = { theoreme: "", definition: "def", axiome: "auto", proposition: "auto" };
  var ROLE_LAB = { "définit": "Définit le nœud", "sert à définir": "Sert à définir le nœud", "contient": "Ses valeurs sont dans", "énonce": "Énonce une propriété de", "déclare": "Déclare" };
  function genreDe(p) { return GENRE_LAB[p.genre] ? p.genre : "theoreme"; }
  function etatBadge(p, court) {
    if (!p.verifiee) { return "<span class='badge ko'>" + (court ? "erreur" : "rejeté par verifier_preuve.py") + "</span>"; }
    if (genreDe(p) === "theoreme" && (p.hyp_props || []).length) {
      return "<span class='badge ok'>" + (court ? "démontré sous hypothèse ✓" : "démonstration vérifiée, sous les hypothèses " +
        p.hyp_props.map(function (q) { return q.nom + " (" + q.proposition + ")"; }).join(", ") + " ✓") + "</span>";
    }
    if (genreDe(p) === "theoreme") { return "<span class='badge ok'>" + (court ? "démontré ✓" : "démonstration vérifiée par verifier_preuve.py ✓") + "</span>"; }
    if (genreDe(p) === "proposition") { return "<span class='badge'>" + (court ? "supposée" : "bien formée, supposée (non démontrée)") + "</span>"; }
    return "<span class='badge'>" + (court ? "bien formé" : "bien formé (vérifié par verifier_preuve.py), à relire") + "</span>";
  }
  function labelArete(e) {
    var a = (typeof nodeById === "function" && nodeById(e.from)) || { label: e.from }, b = (typeof nodeById === "function" && nodeById(e.to)) || { label: e.to };
    return a.label + " ⊆ " + b.label;
  }
  function montreDouble(p) {
    courant = p.id;
    var src = p.source.split("\n"), lat = {}, h = [];
    p.latex.forEach(function (l) { (lat[l.ligne] = lat[l.ligne] || []).push(l.html); });
    h.push("<h2>" + esc(p.id) + " — " + esc(p.titre) + "</h2><div><span class='badge " + GENRE_CLS[genreDe(p)] + "'>" + GENRE_LONG[genreDe(p)] + "</span>" + etatBadge(p, false) + "</div>");
    if ((p.aretes_def || []).length) {
      h.push("<div class='parete'>" + p.aretes_def.map(function (id) { var e = edges[id]; return e ? "<button type='button' class='voirarete' data-arete='" + esc(id) + "'>Arête de définition : " + esc(labelArete(e)) + "</button>" : ""; }).join(" ") + "</div>");
    }
    var liens = (p.graphe || []).filter(function (g) { return g.role !== "définit" || !(p.aretes_def || []).length; });
    if (liens.length) {
      h.push("<div class='parete'>" + liens.map(function (g) {
        var lab = g.type === "noeud" ? ((typeof nodeById === "function" && nodeById(g.id)) || { label: g.id }).label : g.id;
        return "<button type='button' class='voirnoeud' data-t='" + esc(g.type) + "' data-n='" + esc(g.id) + "'>" + esc(ROLE_LAB[g.role] || g.role) + " : " + esc(lab) + "</button>";
      }).join(" ") + "</div>");
    } else if (genreDe(p) === "definition" && !(p.aretes_def || []).length) {
      h.push("<div class='parete'><span class='badge'>aucun nœud du graphe n'utilise encore cette définition</span></div>");
    }
    if (p.a_valider && p.a_valider.length) { h.push("<div><span class='badge ko'>à relire et valider (python valider.py) : " + p.a_valider.map(function (x) { return "<a class='plien' data-p='" + esc(x) + "'>" + esc(x) + "</a>"; }).join(", ") + "</span></div>"); }
    if (p.definitions_utilisees && p.definitions_utilisees.length) { h.push("<div><span class='badge'>repose sur les définitions : " + p.definitions_utilisees.map(function (x) { return "<a class='plien' data-p='" + esc(x) + "'>" + esc(x) + "</a>"; }).join(", ") + "</span></div>"); }
    if (p.aretes_utilisees && p.aretes_utilisees.length) { h.push("<div><span class='badge'>utilise les arêtes démontrées : " + p.aretes_utilisees.map(function (x) { return "<a class='plien' data-p='" + esc(x) + "'>" + esc(x) + "</a>"; }).join(", ") + "</span></div>"); }
    if (p.axiomes && p.axiomes.length) { h.push("<div><span class='badge auto'>vérifié sous les axiomes admis : " + p.axiomes.map(esc).join(", ") + "</span></div>"); }
    if (p.arete) {
      var ea = edges[p.arete];
      h.push("<div class='parete'>" + (p.arete_ok ? "<span class='badge ok'>démontre l'arête du graphe ✓</span>" : "<span class='badge ko'>ne démontre pas encore l'arête</span>") +
        (ea ? " <button type='button' id='pvoir'>" + esc(ea.theorem || p.arete) + " : voir dans le graphe</button>" : "") + "</div>");
      if (!p.arete_ok && p.arete_erreurs && p.arete_erreurs.length) { h.push("<pre class='perr'>" + esc(p.arete_erreurs.join("\n")) + "</pre>"); }
    }
    if (!p.verifiee && p.erreurs) { h.push("<pre class='perr'>" + esc(p.erreurs.join("\n")) + "</pre>"); }
    h.push("<div class='pdouble'><div class='pcode'><div class='pcap'>Code <code>.preuve</code></div>");
    src.forEach(function (l, i) { h.push("<div class='lg" + (lat[i + 1] ? " lie" : "") + "' data-l='" + (i + 1) + "'><span class='ln'>" + (i + 1) + "</span><span class='tx'>" + lienCode(l) + "</span></div>"); });
    h.push("</div><div class='ptex'><div class='pcap'>Rédaction</div>");
    p.latex.forEach(function (l) { h.push("<div class='lg lie' data-l='" + l.ligne + "'>" + l.html + "</div>"); });
    h.push("</div></div>");
    var el = document.getElementById("pview"); el.innerHTML = h.join("");
    mathifyEl(el);
    Array.prototype.forEach.call(el.querySelectorAll(".voirarete"), function (b) {
      b.addEventListener("click", function () { aller("graphe"); if (window.goToEdge) { window.goToEdge(b.getAttribute("data-arete")); } });
    });
    Array.prototype.forEach.call(el.querySelectorAll(".voirnoeud"), function (b) {
      b.addEventListener("click", function () { aller("graphe"); if (window.goToNode) { window.goToNode(b.getAttribute("data-n")); } });
    });
    var bv = document.getElementById("pvoir");
    if (bv) { bv.addEventListener("click", function () { aller("graphe"); var e = edges[p.arete]; if (window.goToEdge) { window.goToEdge(e.id); } else if (window.goToNode) { window.goToNode(e.from); showPanel(edgeHtml(e)); } }); }
    function surligne(ev, on) {
      var t = ev.target.closest && ev.target.closest(".lg.lie"); if (!t) { return; }
      Array.prototype.forEach.call(el.querySelectorAll(".lg[data-l='" + t.getAttribute("data-l") + "']"), function (x) { x.classList.toggle("hl", on); });
    }
    el.querySelector(".pdouble").addEventListener("mouseover", function (ev) { surligne(ev, true); });
    el.querySelector(".pdouble").addEventListener("mouseout", function (ev) { surligne(ev, false); });
    liste();
  }
  function aller(v) {
    var graphe = v === "graphe";
    main.style.display = graphe ? "" : "none"; vue.style.display = graphe ? "none" : "flex";
    if (controls) { controls.style.display = graphe ? "" : "none"; }
    Array.prototype.forEach.call(onglets.querySelectorAll("button"), function (b) { b.classList.toggle("active", b.getAttribute("data-vue") === v); });
    if (graphe) { if (window.cy) { cy.resize(); } window.dispatchEvent(new Event("resize")); } else { liste(); if (!courant && P.length) { montre(P[0].id); } }
    try { history.replaceState(null, "", graphe ? location.pathname + location.search : "#preuves"); } catch (e) { /* file:// */ }
  }
  onglets.addEventListener("click", function (ev) { var b = ev.target.closest("button[data-vue]"); if (b) { aller(b.getAttribute("data-vue")); } });
  document.getElementById("pitems").addEventListener("click", function (ev) { var it = ev.target.closest(".pit"); if (it) { montre(it.getAttribute("data-id")); } });
  document.getElementById("psearch").addEventListener("input", liste);
  vue.addEventListener("click", function (ev) {
    var n = ev.target.closest && ev.target.closest("a.nlien"), q = ev.target.closest && ev.target.closest("a.plien");
    if (n) { aller("graphe"); if (window.goToNode) { window.goToNode(n.getAttribute("data-n")); } }
    else if (q) { montre(q.getAttribute("data-p")); }
  });
  window.ouvrirPreuveId = function (id) { aller("preuves"); montre(id); };
  window.ouvrirPreuve = function (arete) { var p = P.filter(function (x) { return x.arete === arete; })[0]; aller("preuves"); if (p) { montre(p.id); } };
  if (location.hash === "#preuves") { aller("preuves"); }
})();
