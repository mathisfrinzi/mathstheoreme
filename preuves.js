/* Onglets de l'interface (Graphe / Preuves) et vue « Preuves » : data/preuves.json.
   Une preuve est rattachée à une arête (théorème) du graphe ; ses étapes citent leur justification. */
(function () {
  var onglets = document.getElementById("onglets"), main = document.querySelector("main"), vue = document.getElementById("preuves");
  var controls = document.querySelector("header .controls"), P = (window.PREUVES && window.PREUVES.preuves) || [];
  var edges = {}; GRAPH.edges.forEach(function (e) { edges[e.id] = e; });
  var nodes = {}; GRAPH.nodes.forEach(function (n) { nodes[n.id] = n; });
  var courant = null, ongletCourant = "src";
  var GENRE_LAB = { theoreme: "Théorème", definition: "Définition", axiome: "Axiome", propriete: "Propriété" };
  var GENRE_CLS = { theoreme: "", definition: "def", axiome: "auto", propriete: "def" };
  var ROLE_LAB = { "définit": "Définit le nœud", "sert à définir": "Sert à définir le nœud", "contient": "Ses valeurs sont dans", "énonce": "Énonce une propriété de", "déclare": "Déclare" };
  var PROPS = function () { return (window.ETIQUETTES && window.ETIQUETTES.proprietes) || {}; };
  // Étiquette = genre seulement. Une « proposition » (aucune pour l'instant) est affichée comme un théorème.
  function genreDe(p) {
    if (p.genre === "definition") { return PROPS()[p.id] ? "propriete" : "definition"; }
    return p.genre === "axiome" ? "axiome" : "theoreme";
  }
  function parId(id) { return P.filter(function (x) { return x.id === id; })[0]; }
  function lab(id) { return nodes[id] ? nodes[id].label : id; }
  function domaineDe(p) {
    var d = p && p.dans && typeof nodeById === "function" ? nodeById(p.dans) : null;
    if (d && d.domain) { return d.domain; }
    var pr = p && PROPS()[p.id]; d = pr && pr.domaine && typeof nodeById === "function" ? nodeById(pr.domaine) : null;
    return d ? d.domain : "";
  }
  function liste() {
    var q = (document.getElementById("psearch").value || "").toLowerCase(), h = [];
    P.forEach(function (p) {
      var g = genreDe(p), txt = (p.id + " " + (p.dans_label || "") + " " + p.titre + " " + GENRE_LAB[g]).toLowerCase();
      if (q && txt.indexOf(q) < 0) { return; }
      h.push("<div class='pit" + (courant === p.id ? " sel" : "") + "' data-id='" + esc(p.id) + "'><div class='t'>" + esc(p.titre) + "</div><div class='s'><span class='badge " + GENRE_CLS[g] + "'>" + GENRE_LAB[g] + "</span>" + esc(p.dans_label || "") + "</div></div>");
    });
    var nb = function (g) { return P.filter(function (x) { return genreDe(x) === g; }).length; };
    var pl = function (n, s) { return n + " " + s + (n > 1 ? "s" : ""); };
    document.getElementById("pcount").textContent = P.length + " fichiers : " + pl(nb("theoreme"), "théorème") + ", " + pl(nb("definition"), "définition") + ", " + pl(nb("propriete"), "propriété") + ", " + pl(nb("axiome"), "axiome");
    document.getElementById("pitems").innerHTML = h.join("") || "<p class='muted'>Aucune preuve ne correspond.</p>";
  }
  // Dans le code : « variable s : NOEUD » et « par THÉORÈME » deviennent des liens (vers le graphe, vers la preuve citée).
  function lienCode(l) {
    var s = esc(l);
    s = s.replace(/^(variable\s+\w+\s*:\s*)([^\s]+)/, function (m, a, id) { return nodes[id] ? a + "<a class='nlien' data-n='" + esc(id) + "'>" + esc(id) + "</a>" : m; });
    s = s.replace(/(\spar\s+)([A-Za-z0-9_]+)/, function (m, a, id) { return parId(id) ? a + "<a class='plien' data-p='" + esc(id) + "'>" + esc(id) + "</a>" : m; });
    return s || "&nbsp;";
  }
  function labelArete(e) {
    var a = (typeof nodeById === "function" && nodeById(e.from)) || { label: e.from }, b = (typeof nodeById === "function" && nodeById(e.to)) || { label: e.to };
    return a.label + " ⊆ " + b.label;
  }
  // Même rendu que les listes des fiches de nœuds (listeHtml / listeItem de app.js, globales) ; le clic ouvre la preuve (data-pid).
  function listeDe(ids) {
    var items = ids.map(function (id) {
      var q = parId(id), pr = PROPS()[id], sub = pr && typeof propDefCourte === "function" ? propDefCourte(pr) : "";
      return listeItem(domaineDe(q), esc(q ? q.titre : id), sub, null, { attrs: q ? " data-pid='" + esc(id) + "'" : "", f: (q ? q.titre : "") + " " + id });
    });
    return listeHtml(items, { search: false });
  }
  function ongletsDe(p) {
    var t = [["src", "Fichier .preuve"]];
    if (p.latex && p.latex.length) { t.push(["tex", "Formalisme LaTeX"]); }
    if ((p.axiomes || []).length) { t.push(["axi", "Axiomes", p.axiomes.length]); }
    if ((p.definitions_utilisees || []).length) { t.push(["def", "Définitions", p.definitions_utilisees.length]); }
    return t;
  }
  function contenuOnglet(p, o) {
    var h = [];
    if (o === "src") {
      h.push("<div class='pcode'>");
      (p.source || "").split("\n").forEach(function (l, i) { h.push("<div class='lg'><span class='ln'>" + (i + 1) + "</span><span class='tx'>" + lienCode(l) + "</span></div>"); });
      h.push("</div>");
    } else if (o === "tex") {
      h.push("<div class='ptex'>");
      (p.latex || []).forEach(function (l) { h.push("<div class='lg lie' data-l='" + l.ligne + "'>" + l.html + "</div>"); });
      h.push("</div>");
    } else if (o === "axi") { h.push(listeDe(p.axiomes)); }
    else if (o === "def") { h.push(listeDe(p.definitions_utilisees)); }
    return h.join("");
  }
  function affiche(p, vide) {
    var el = document.getElementById("pview"), g = genreDe(p), h = [];
    h.push("<h2>" + esc(p.titre) + "</h2>" + (vide ? "" : "<div><span class='badge " + GENRE_CLS[g] + "'>" + GENRE_LAB[g] + "</span></div>"));
    if ((p.aretes_def || []).length) {
      h.push("<div class='parete'>" + p.aretes_def.map(function (id) { var e = edges[id]; return e ? "<button type='button' class='voirarete' data-arete='" + esc(id) + "'>Arête de définition : " + esc(labelArete(e)) + "</button>" : ""; }).join(" ") + "</div>");
    }
    var liens = (p.graphe || []).filter(function (x) { return x.role !== "définit" || !(p.aretes_def || []).length; });
    if (liens.length) {
      h.push("<div class='parete'>" + liens.map(function (x) {
        var l = x.type === "noeud" ? ((typeof nodeById === "function" && nodeById(x.id)) || { label: x.id }).label : x.id;
        return "<button type='button' class='voirnoeud' data-t='" + esc(x.type) + "' data-n='" + esc(x.id) + "'>" + esc(ROLE_LAB[x.role] || x.role) + " : " + esc(l) + "</button>";
      }).join(" ") + "</div>");
    }
    if (p.arete && edges[p.arete]) { h.push("<div class='parete'><button type='button' id='pvoir'>" + esc(edges[p.arete].theorem || p.arete) + " : voir dans le graphe</button></div>"); }
    var tabs = vide ? [["src", "Fichier .preuve"]] : ongletsDe(p), cur = tabs.some(function (t) { return t[0] === ongletCourant; }) ? ongletCourant : tabs[0][0];
    h.push("<div class='ptabs pptabs'>" + tabs.map(function (t) { return "<div class='ptab" + (t[0] === cur ? " on" : "") + "' data-ptab='" + t[0] + "'>" + esc(t[1]) + (t[2] ? "<span class='cnt'>" + t[2] + "</span>" : "") + "</div>"; }).join("") + "</div>");
    h.push("<div class='pcontenu'>" + contenuOnglet(p, cur) + "</div>");
    el.innerHTML = h.join("");
    mathifyEl(el);
    Array.prototype.forEach.call(el.querySelectorAll(".voirarete"), function (b) {
      b.addEventListener("click", function () { aller("graphe"); if (window.goToEdge) { window.goToEdge(b.getAttribute("data-arete")); } });
    });
    Array.prototype.forEach.call(el.querySelectorAll(".voirnoeud"), function (b) {
      b.addEventListener("click", function () { aller("graphe"); if (window.goToNode) { window.goToNode(b.getAttribute("data-n")); } });
    });
    var bv = document.getElementById("pvoir");
    if (bv) { bv.addEventListener("click", function () { aller("graphe"); var e = edges[p.arete]; if (window.goToEdge) { window.goToEdge(e.id); } else if (window.goToNode) { window.goToNode(e.from); } }); }
    Array.prototype.forEach.call(el.querySelectorAll(".ptab"), function (t) {
      t.addEventListener("click", function () { ongletCourant = t.getAttribute("data-ptab"); affiche(p, vide); });
    });
  }
  function montre(id) {
    var p = parId(id); if (!p) { return; }
    courant = id; affiche(p, false); liste();
  }
  // Preuve « vide » : titre donné, seul onglet « Fichier .preuve » contenant « # TO DO ».
  function montreVide(titre) {
    courant = "__vide"; ongletCourant = "src";
    affiche({ id: "", titre: titre || "Preuve à écrire", source: "# TO DO", latex: [] }, true); liste();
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
    var r = ev.target.closest && ev.target.closest("#pview .cxrow[data-pid]");
    if (r) { montre(r.getAttribute("data-pid")); return; }
    if (n) { aller("graphe"); if (window.goToNode) { window.goToNode(n.getAttribute("data-n")); } }
    else if (q) { montre(q.getAttribute("data-p")); }
  });
  window.ouvrirPreuveId = function (id) { aller("preuves"); montre(id); };
  /* Contrat : ouvrirPreuve(id, titre) ouvre la preuve `id` ; id vide ou inconnu => page vide « # TO DO ».
     (Compatibilité : un identifiant d'arête du graphe ouvre la preuve qui la démontre.) */
  window.ouvrirPreuve = function (id, titre) {
    var p = id ? (parId(id) || P.filter(function (x) { return x.arete === id; })[0]) : null;
    aller("preuves"); if (p) { montre(p.id); } else { montreVide(titre); }
  };
  if (location.hash === "#preuves") { aller("preuves"); }
})();
