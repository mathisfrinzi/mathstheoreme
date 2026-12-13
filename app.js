/* Application principale du graphe des théorèmes (Cytoscape, vue 2D).
   Démarrée par index.html APRÈS le chargement de data/*.json : les variables globales GRAPH, CONTEXTES,
   FORMULES et POSITIONS (ou null) sont donc déjà définies ici. Aucune donnée n'est écrite dans ce fichier. */
var DEPTH_LABEL = { "définitoire": "définitoires", "immédiat": "immédiats", "facile": "faciles", "classique": "classiques", "fondamental": "fondamentaux", "profond": "profonds" };
var KIND_LABEL = { "inclusion": "inclusion", "equivalence": "équivalence", "anti": "contre-exemple (non-inclusion)", "conjecture": "conjecture (inclusion attendue)", "disjoint": "disjoint (intersection vide)", "isomorphisme": "isomorphisme" };
var FAMILY_LABEL = { "univers": "Fonctions réelles", "continuité": "Continuité", "dérivabilité": "Dérivabilité", "intégrabilité": "Intégrabilité", "monotonie": "Monotonie / bornes", "valeurs": "Valeurs intermédiaires", "linéarité": "Algèbre linéaire", "espaces topologiques": "Espaces topologiques", "espaces de Hilbert": "Espaces de Hilbert", "groupes finis": "Groupes finis", "groupes de matrices": "Groupes de matrices", "matrices": "Matrices", "nombres réels": "Nombres réels", "holomorphie": "Holomorphie", "probabilités": "Probabilités", "polynômes": "Polynômes", "triangles": "Triangles", "cercles": "Cercles", "droites": "Droites", "équations de langages": "Équations de langages", "clôture": "Clôture algébrique", "ordres": "Ordres de corps", "espaces métriques": "Espaces métriques", "espaces de Baire": "Espaces de Baire", "équicontinuité": "Équicontinuité", "espaces de Banach": "Espaces de Banach", "équations polynomiales": "Équations polynomiales", "anneaux": "Anneaux", "bases": "Bases", "algèbres de Lie": "Algèbres de Lie", "séries": "Séries", "suites": "Suites", "fonctions usuelles": "Fonctions usuelles", "relations": "Relations", "parties d'un evn": "Parties d'un evn", "applications linéaires": "Applications linéaires", "bornes": "Bornes", "sphères": "Sphères", "champs de vecteurs": "Champs de vecteurs", "polygones": "Polygones", "graphes": "Graphes", "actions de groupes": "Actions de groupes", "applications": "Applications", "couples d'ensembles": "Couples d'ensembles", "tribus": "Algèbres et tribus", "convexité": "Convexité", "polyèdres": "Polyèdres", "séries entières": "Séries entières", "parties de ℝ": "Parties de ℝ", "équations différentielles": "Équations différentielles", "groupes": "Groupes", "galois": "Groupes de Galois", "familles d'ensembles": "Familles d'ensembles", "suites de compacts": "Suites de compacts", "corps": "Corps", "permutations modulaires": "Permutations modulaires", "découpages": "Découpages", "formes quadratiques": "Formes quadratiques", "tours de groupes": "Tours de groupes", "variétés": "Variétés", "analyse de Fourier": "Analyse de Fourier", "ensembles": "Ensembles", "nombres de Bernoulli": "Nombres de Bernoulli", "quadrilatères": "Quadrilatères", "groupes fondamentaux": "Groupes fondamentaux", "idéaux": "Idéaux", "nœuds": "Nœuds et tresses", "surfaces": "Surfaces", "surfaces de Riemann": "Surfaces de Riemann", "espaces de modules": "Espaces de modules", "flots": "Flots", "courbes algébriques": "Courbes algébriques", "plongements": "Plongements", "jeux": "Jeux", "algèbres": "Algèbres sur un corps" };
var DOMAIN_STYLE = {
  "analyse réelle": { bg: "#f8cbd8", border: "#e3a4b9" },
  "arithmétique": { bg: "#fbd9a9", border: "#e6b873" },
  "algèbre générale": { bg: "#f9dfa0", border: "#e0b45d" },
  "algèbre linéaire": { bg: "#c4e8c8", border: "#8fc79e" },
  "théorie des ensembles": { bg: "#b6dcf5", border: "#7fb4dd" },
  "analyse complexe": { bg: "#dfc3ac", border: "#b5896a" },
  "topologie": { bg: "#d8c6ee", border: "#ac86d9" },
  "théorie algébrique des nombres": { bg: "#47aec3", border: "#17788a" },
  "algèbre bilinéaire": { bg: "#43a067", border: "#1f6f3f" },
  "théorie de la mesure": { bg: "#df8bd9", border: "#b336b0" },
  "géométrie euclidienne": { bg: "#fcf1c1", border: "#d9bd63" },
  "théorie des langages": { bg: "#bdeef5", border: "#57c3d8" },
  "théorie des corps": { bg: "#f4e0ac", border: "#c2902a" },
  "topologie métrique": { bg: "#e7e0f7", border: "#a78fd8" },
  "topologie vectorielle": { bg: "#c9b3ec", border: "#7b53c7" },
  "analyse des suites réelles": { bg: "#f8ceb9", border: "#e0896a" },
  "topologie algébrique": { bg: "#aec3e9", border: "#2f4f9e" },
  "topologie différentielle": { bg: "#bfeee8", border: "#52b7aa" },
  "théorie des graphes": { bg: "#8fcfe8", border: "#2a93b8" },
  "théorie des groupes": { bg: "#efe6cf", border: "#c9ab77" },
  "théorie des ordres": { bg: "#8ba3cf", border: "#1e3a6e" },
  "analyse des équations différentielles": { bg: "#f2b483", border: "#c77b3a" },
  "analyse de séries": { bg: "#eccbd0", border: "#b06a76" },
  "théorie de Galois": { bg: "#e6b78e", border: "#b5763f" },
  "géométrie affine": { bg: "#cdd191", border: "#8f9337" },
  "théorie des anneaux": { bg: "#cf9374", border: "#93422a" },
  "analyse harmonique": { bg: "#f1a898", border: "#c05b45" },
  "analyse vectorielle": { bg: "#a9e8d8", border: "#57c4a4" },
  "géométrie complexe": { bg: "#d5c9f2", border: "#9a7ed4" },
  "théorie ergodique": { bg: "#e2b1c2", border: "#a3556e" },
  "géométrie combinatoire": { bg: "#f4c7c7", border: "#d98a8a" },
  "théorie des jeux": { bg: "#cfe3d6", border: "#7ba98a" },
  "théorie des nombres": { bg: "#fbe1b8", border: "#dcae6a" },
  "logique mathématique": { bg: "#c9d3f5", border: "#8d9fe0" },
  "théorie de la complexité": { bg: "#e6d4c0", border: "#b89572" },
  "théorie de l'information": { bg: "#cfeee3", border: "#7cc5a8" },
  "calcul différentiel": { bg: "#f5c9c0", border: "#e09184" },
  "distributions": { bg: "#e8e0a8", border: "#c2b45a" },
  "analyse fonctionnelle": { bg: "#b5d6e8", border: "#6fa6c6" },
  "théorie des probabilités": { bg: "#f7d3b5", border: "#e0995a" },
  "théorie des catégories": { bg: "#d6dcf0", border: "#98a4d4" },
  "théorie des modèles": { bg: "#d3ecd8", border: "#86c096" },
  "théorie de la calculabilité": { bg: "#e3d1ea", border: "#b48ac8" },
  "géométrie algébrique": { bg: "#f2c9a8", border: "#d18f5a" },
  "géométrie projective": { bg: "#d4eef0", border: "#74bfc7" },
  "géométrie différentielle": { bg: "#e8c8d8", border: "#c78aa8" },
  "théorie des nœuds": { bg: "#d9e6bf", border: "#a2bd6b" },
  "calcul des variations": { bg: "#f3dede", border: "#d49c9c" },
  "équations aux dérivées partielles": { bg: "#cbe0f7", border: "#85acd9" },
  "analyse convexe et optimisation": { bg: "#e9f0b9", border: "#bccc5f" },
  "analyse numérique": { bg: "#e1e1e1", border: "#aaaaaa" },
  "théorie des codes": { bg: "#f0d0f2", border: "#c892cc" },
  "théorie des représentations": { bg: "#cfe3d0", border: "#8ebd92" },
  "combinatoire énumérative": { bg: "#fbe4c5", border: "#e0b778" },
  "théorie des systèmes dynamiques": { bg: "#d0d6e8", border: "#8c97bf" }
};
function domainStyle(d) { return DOMAIN_STYLE[d] || { bg: "#cfd9e4", border: "#a9b6c6" }; }
var COLOR_MODE = "domaine";
// Mode couleur « dénombrabilité », piloté par le champ optionnel card du graphe :
// vert : fini ; jaune : dénombrable ; rose : continu (cardinal de ℝ) ; rouge : 𝒫(ℝ) ; violet : 𝒫(𝒫(ℝ)) ; bleu : 𝒫(𝒫(𝒫(ℝ))) ;
// turquoise : au-delà ; blanc : classe propre (pas de cardinal) ; gris : inconnu / non renseigné. (Anciennes valeurs aleph0, aleph1, pow2 acceptées comme synonymes.)
var CARD_COLORS = {
  fini: { bg: "#a6dfa2", border: "#3f9e4a" }, denombrable: { bg: "#f6e27d", border: "#c9a227" },
  continu: { bg: "#f7b3d0", border: "#d2478a" }, pot1: { bg: "#ee7b7b", border: "#c02a2a" },
  pot2: { bg: "#c9a8ec", border: "#7a4cc0" }, pot3: { bg: "#9cc0f2", border: "#3f6bc0" },
  plus: { bg: "#8fe0dc", border: "#2a9d98" }, classe: { bg: "#ffffff", border: "#8a94a2" }
};
var CARD_ALIAS = { aleph0: "denombrable", aleph1: "continu", pow2: "pot1", aleph2: "pot2", aleph3: "pot3" };
function cardKey(c) { return c ? (c.indexOf("fini:") === 0 ? "fini" : (CARD_ALIAS[c] || c)) : null; }
function cardStyleOf(c) { return CARD_COLORS[cardKey(c)] || { bg: "#c3c9d2", border: "#8a94a2" }; }
function cardLabelOf(c) {
  if (c.indexOf("fini:") === 0) {
    var n = parseInt(c.slice(5), 10) || 0;
    return n === 0 ? "0 (l'ensemble vide)" : n + (n === 1 ? " élément (fini)" : " éléments (fini)");
  }
  var k = cardKey(c);
  if (k === "denombrable") { return "dénombrable"; }
  if (k === "continu") { return "le continu (cardinal de ℝ)"; }
  if (k === "pot1") { return "cardinal de 𝒫(ℝ)"; }
  if (k === "pot2") { return "cardinal de 𝒫(𝒫(ℝ))"; }
  if (k === "pot3") { return "cardinal de 𝒫(𝒫(𝒫(ℝ)))"; }
  if (k === "plus") { return "au-delà de 𝒫(𝒫(𝒫(ℝ)))"; }
  if (k === "classe") { return "classe propre : trop grosse pour avoir un cardinal"; }
  return "inconnue ou non renseignée";
}
// Mode couleur « date du théorème » : un siècle par couleur depuis 1500, un demi-millénaire avant.
var DATE_BINS = [
  { max: -1000, color: "#5e3c99", label: "avant −1000" }, { max: -500, color: "#3f51b5", label: "−1000 à −500" },
  { max: 0, color: "#1e88e5", label: "−500 à 0" }, { max: 500, color: "#00acc1", label: "0 à 500" },
  { max: 1000, color: "#00a67e", label: "500 à 1000" }, { max: 1500, color: "#43a047", label: "1000 à 1500" },
  { max: 1600, color: "#9ccc3c", label: "XVIᵉ siècle (1500–1600)" }, { max: 1700, color: "#e0c01f", label: "XVIIᵉ siècle" },
  { max: 1800, color: "#f5a000", label: "XVIIIᵉ siècle" }, { max: 1900, color: "#ef6c00", label: "XIXᵉ siècle" },
  { max: 2000, color: "#e53935", label: "XXᵉ siècle" }, { max: 1e9, color: "#c2185b", label: "XXIᵉ siècle" }
];
var DATE_NONE = "#8a94a2";
function dateColor(y) {
  if (y === null || y === undefined || isNaN(y)) { return DATE_NONE; }
  for (var i = 0; i < DATE_BINS.length; i++) { if (y < DATE_BINS[i].max) { return DATE_BINS[i].color; } }
  return DATE_NONE;
}
function dateFmt(y) { return y < 0 ? (-y) + " av. J.-C." : String(y); }
function applyColorMode() {
  var cl = document.getElementById("cardleg");
  if (cl) { cl.style.display = COLOR_MODE === "card" ? "block" : "none"; if (COLOR_MODE === "card") { document.getElementById("legend").open = true; } }
  var dl = document.getElementById("dateleg");
  if (dl) { dl.style.display = COLOR_MODE === "date" ? "block" : "none"; if (COLOR_MODE === "date") { document.getElementById("legend").open = true; } }
  if (!cy) { return; }
  cy.batch(function () {
    cy.nodes().forEach(function (n) {
      var nd = n.data();
      var st = COLOR_MODE === "date" ? { bg: "#e9ecf1", border: "#8a94a2" } : COLOR_MODE === "card" ? cardStyleOf(nd.card) : domainStyle(nd.domain);
      n.data("color", st.bg);
      n.data("borderColor", st.border);
    });
    cy.edges().forEach(function (e) {
      if (COLOR_MODE === "date") {
        var c = dateColor(e.data("annee"));
        e.style({ "line-color": c, "target-arrow-color": c, "source-arrow-color": c, "line-gradient-stop-colors": c + " " + c + " " + c + " " + c });
      } else { e.removeStyle("line-color target-arrow-color source-arrow-color line-gradient-stop-colors"); }
    });
  });
}
var DOMAIN_SYMBOL = { "analyse réelle": "∫", "arithmétique": "ℤ", "algèbre générale": "∘", "algèbre linéaire": "λ", "théorie des ensembles": "∈", "analyse complexe": "i", "topologie": "τ", "théorie algébrique des nombres": "√", "algèbre bilinéaire": "β", "théorie de la mesure": "μ", "géométrie euclidienne": "△", "théorie des langages": "Σ", "théorie des corps": "𝕂", "topologie métrique": "d", "topologie vectorielle": "‖", "analyse des suites réelles": "∑", "topologie algébrique": "π", "topologie différentielle": "∂", "théorie des graphes": "χ", "théorie des groupes": "𝔾", "théorie des ordres": "≤", "analyse des équations différentielles": "ẋ", "analyse de séries": "Σ", "théorie de Galois": "𝒢", "géométrie affine": "∥", "théorie des anneaux": "⊗", "analyse harmonique": "ω", "analyse vectorielle": "∇", "géométrie complexe": "ℂ", "théorie ergodique": "φ", "géométrie combinatoire": "▲", "théorie des jeux": "♟", "théorie des nombres": "ℕ", "logique mathématique": "⊢", "théorie de la complexité": "𝒪", "théorie de l'information": "ℋ", "calcul différentiel": "f′", "distributions": "𝒟", "analyse fonctionnelle": "ℬ", "théorie des probabilités": "𝔼", "théorie des catégories": "⟶", "théorie des modèles": "⊨", "théorie de la calculabilité": "ℛ", "géométrie algébrique": "𝒱", "géométrie projective": "ℙ", "géométrie différentielle": "κ", "théorie des nœuds": "∞", "calcul des variations": "δ", "équations aux dérivées partielles": "∂²", "analyse convexe et optimisation": "↓", "analyse numérique": "≈", "théorie des codes": "⊕", "théorie des représentations": "ρ", "combinatoire énumérative": "#", "théorie des systèmes dynamiques": "⟳" };

var cy = null;
var idToLabel = {};
function labelOf(id) { return idToLabel[id] || id; }
function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

var NODE_FONT = 'Inter, system-ui, "Segoe UI", sans-serif';
var _ctx = document.createElement("canvas").getContext("2d");
function textW(t, fs) { _ctx.font = "600 " + fs + "px " + NODE_FONT; return _ctx.measureText(t).width; }
function countLines(label, fs, w) {
  var words = label.split(" "), n = 1, cur = "";
  words.forEach(function (wd) {
    if (cur === "") { cur = wd; }
    else if (textW(cur + " " + wd, fs) <= w) { cur = cur + " " + wd; }
    else { n++; cur = wd; }
  });
  return n;
}
function fits(label, fs, d) {
  var w = d * 0.78;
  var longest = 0;
  label.split(" ").forEach(function (wd) { longest = Math.max(longest, textW(wd, fs)); });
  return longest <= w && countLines(label, fs, w) * fs * 1.25 <= d * 0.74;
}
function nodeSize(label, dBase) {
  // Diamètre de base proportionnel au nombre de sous-ensembles contenus (v0.16.5),
  // fermeture transitive des inclusions, équivalences et liens orange « partie de » ; il n'est agrandi
  // (jusqu'à ×1,8) que si le texte ne rentre pas, même à police réduite (≥ 8 px).
  var dDeg = Math.min(170, dBase);
  for (var d = dDeg; d <= Math.round(dDeg * 1.8); d += 2) {
    for (var fs = 10.5; fs >= 8; fs -= 0.5) {
      if (fits(label, fs, d)) { return { d: d, w: Math.round(d * 0.78), font: fs }; }
    }
  }
  var dMax = Math.round(dDeg * 1.8);
  return { d: dMax, w: Math.round(dMax * 0.78), font: 7 };
}

// Tailles de cercle déjà mesurées (data/positions.json, clé t) : valables tant que libellé et diamètre de base sont inchangés.
function tailleMemorisee(label, dBase) {
  if (/[?&]notailles\b/.test(location.search) || !POSITIONS || !POSITIONS.t) { return null; }
  var t = POSITIONS.t[arguments[2]];
  return t && t[0] === label && t[1] === dBase ? { d: t[2], w: t[3], font: t[4] } : null;
}

function buildElements(g) {
  idToLabel = {};
  g.nodes.forEach(function (n) { idToLabel[n.id] = n.label; });
  var inDeg = {};
  g.edges.forEach(function (e) { inDeg[e.to] = (inDeg[e.to] || 0) + 1; });
  DEF_EDGE = {}; g.edges.forEach(function (e) { DEF_EDGE[e.id] = e; });
  // v0.16.5 : sous-ensembles contenus par nœud — fermeture transitive des inclusions, équivalences et liens orange
  // équivalences et liens orange « partie de » (la même règle que le halo du clic) ; une équivalence compte
  // dans les deux sens.
  var preds = {};
  g.edges.forEach(function (e) {
    if (e.kind !== "inclusion" && e.kind !== "equivalence" && e.kind !== "partie") { return; }
    if (!preds[e.to]) { preds[e.to] = []; }
    preds[e.to].push(e.from);
    if (e.kind === "equivalence") {
      if (!preds[e.from]) { preds[e.from] = []; }
      preds[e.from].push(e.to);
    }
  });
  var subCount = {};
  g.nodes.forEach(function (n) {
    var seen = {}, pile = [n.id];
    seen[n.id] = true;
    while (pile.length) {
      var x = pile.pop();
      (preds[x] || []).forEach(function (p) {
        if (!seen[p]) { seen[p] = true; pile.push(p); }
      });
    }
    var c = 0;
    for (var k in seen) { if (k !== n.id) { c++; } }
    subCount[n.id] = c;
  });
  var subMax = 1;
  g.nodes.forEach(function (n) { if (subCount[n.id] > subMax) { subMax = subCount[n.id]; } });
  var els = [];
  g.nodes.forEach(function (n) {
    var ds = domainStyle(n.domain);
    var dBase = 46 + Math.round(124 * (subCount[n.id] || 0) / subMax);
    var sz = tailleMemorisee(n.label, dBase, n.id) || nodeSize(n.label, dBase);
    els.push({ data: {
      id: n.id, label: n.label, family: n.family, domain: n.domain,
      property: n.property, description: n.description, example: n.example,
      notes: n.notes || "", nature: n.nature || "ensemble", color: ds.bg, borderColor: ds.border, card: n.card || "",
      size: sz.d, tw: sz.w, font: sz.font, dBase: dBase, inDeg: inDeg[n.id] || 0, subCount: subCount[n.id] || 0
    } });
  });
  var BIC = bicolorGroups(g.edges);
  var defUnit = defPureUnits(g.edges, BIC);
  g.edges.forEach(function (e) {
    var bi = BIC[e.id] || {};
    var el = { classes: bi.fusionnee ? "fusionnee" : "", data: Object.assign({
      id: e.id, source: e.from, target: e.to, from: e.from, to: e.to, kind: e.kind,
      domain: e.domain || "", mathlib: e.mathlib || "",
      theorem: e.theorem, statement: e.statement, depth: e.depth,
      counterexample: e.counterexample || "", strict: e.kind === "inclusion" && e.strict,
      strictnessExample: e.strictnessExample || "", notes: e.notes || "", annee: e.annee == null ? null : e.annee
    }, bi.data || { bic: 0 }) };
    var u = defUnit.byEdge[e.id];
    if (u) { u.els.push(el); } else { els.push(el); }   // les flèches définitoires pures restent en mémoire, hors de cy
  });
  return els.concat(exElements(g));
}

// ---------- Flèches définitoires pures ----------
// Une flèche (paire {A, B}) est « définitoire pure » quand toutes ses arêtes sont des inclusions de profondeur « définitoire » et que
// la paire ne porte rien d'autre (ni théorème, conjecture, contre-exemple, ni partie de, disjonction, isomorphisme). Ces flèches
// ne sont pas dans cy par défaut : elles restent ici, en mémoire, et sont ajoutées au clic sur un ensemble (ou toutes, case « définition »).
var DEF = { units: [], byEdge: {}, pure: {}, inCy: {}, all: false, token: 0, timer: null, rv: null };
function defPureUnits(edges, BIC) {
  var simple = {}, units = [], byEdge = {};
  edges.forEach(function (e) {
    var b = BIC[e.id];
    if (!b || (!b.fusionnee && !(b.data && b.data.bic === 1))) { simple[pairKey(e.from, e.to)] = true; }
  });
  edges.forEach(function (e) {
    var b = BIC[e.id];
    if (!b || !b.data || b.data.bic !== 1) { return; }
    var ids = [e.id].concat(b.data.autres), ok = !simple[pairKey(e.from, e.to)];
    if (ok) {
      ids.forEach(function (id) { var x = DEF_EDGE[id]; if (!x || x.kind !== "inclusion" || x.depth !== "définitoire") { ok = false; } });
    }
    if (!ok) { return; }
    var u = { id: e.id, a: e.from, b: e.to, ids: ids, els: [] };
    units.push(u);
    ids.forEach(function (id) { byEdge[id] = u; });
  });
  DEF.units = units; DEF.byEdge = byEdge; DEF.pure = {}; DEF.inCy = {}; DEF.rv = null; DEF.token++; clearTimeout(DEF.timer);
  units.forEach(function (u) { u.ids.forEach(function (id) { DEF.pure[id] = true; }); });
  return DEF;
}
var DEF_EDGE = {};

// ---------- Flèches bicolores : une arête par paire {A, B}, une moitié par sens ----------
// Chaque moitié dit où en est « l'ensemble de l'autre bout ⊆ ce bout » : blanc = définition (propriété ajoutée),
// vert = inclusion, jaune = conjecture, rouge = contre-exemple, bleu = on ne sait pas (l'autre sens n'est pas renseigné).
var STATUT = {
  def: { c: "#ffffff", sh: "triangle" }, inc: { c: "#52c98f", sh: "triangle" }, conj: { c: "#f2c14e", sh: "triangle" },
  anti: { c: "#ee5c85", sh: "tee" }, unk: { c: "#5aa9e6", sh: "tee" }
};
var PRIO_STATUT = { inc: 3, def: 2, conj: 1, anti: 0 };
var PRIO_REP = { equivalence: 0, inclusion: 1, conjecture: 2, anti: 3 };
function bicolorGroups(edges) {
  var groups = {}, out = {};
  edges.forEach(function (e) {
    if (!(e.kind === "inclusion" || e.kind === "equivalence" || e.kind === "conjecture" || e.kind === "anti")) { return; }
    var k = e.from < e.to ? e.from + "\u0001" + e.to : e.to + "\u0001" + e.from;
    (groups[k] = groups[k] || []).push(e);
  });
  function statut(e) {
    return e.kind === "anti" ? "anti" : e.kind === "conjecture" ? "conj" : (e.kind === "inclusion" && e.depth === "définitoire") ? "def" : "inc";
  }
  Object.keys(groups).forEach(function (k) {
    var es = groups[k].slice().sort(function (a, b) {
      var pa = PRIO_REP[a.kind] + (a.kind === "inclusion" && a.depth === "définitoire" ? 0.5 : 0), pb = PRIO_REP[b.kind] + (b.kind === "inclusion" && b.depth === "définitoire" ? 0.5 : 0);
      return pa - pb;
    });
    var rep = es[0], A = rep.from, B = rep.to;
    var sAB = null, sBA = null;   // sAB : état de « A ⊆ B » ; sBA : état de « B ⊆ A »
    es.forEach(function (e) {
      var st = statut(e), fw = e.from === A;
      if (e.kind === "equivalence") { sAB = "inc"; sBA = "inc"; return; }
      if (fw) { if (sAB === null || PRIO_STATUT[st] > PRIO_STATUT[sAB]) { sAB = st; } }
      else { if (sBA === null || PRIO_STATUT[st] > PRIO_STATUT[sBA]) { sBA = st; } }
    });
    if (sAB === null) { sAB = "unk"; }
    if (sBA === null) { sBA = sAB === "def" ? "def" : "unk"; }   // une définition seule reste une flèche blanche entière
    if (sAB === "unk" && sBA === "def") { sAB = "def"; }
    var cT = STATUT[sAB].c, cS = STATUT[sBA].c;
    out[rep.id] = { data: {
      bic: 1, cT: cT, cS: cS, shT: STATUT[sAB].sh, shS: sBA === sAB && sAB === "def" ? "none" : STATUT[sBA].sh,
      grad: cS + " " + cS + " " + cT + " " + cT, autres: es.slice(1).map(function (e) { return e.id; }), sAB: sAB, sBA: sBA
    } };
    es.slice(1).forEach(function (e) { out[e.id] = { fusionnee: true, data: { bic: 0, rep: rep.id } }; });
  });
  return out;
}

function styleSheet() {
  return [
    { selector: "node", style: {
      "shape": "ellipse", "background-color": "data(color)",
      "border-width": 1.5, "border-color": "data(borderColor)",
      "width": "data(size)", "height": "data(size)",
      "label": "data(label)", "color": "#2e2a33", "font-size": "data(font)", "font-family": NODE_FONT,
      "font-weight": 600, "text-valign": "center", "text-halign": "center",
      "text-wrap": "wrap", "text-max-width": "data(tw)"
    } },
    { selector: "node:selected", style: { "border-width": 3, "border-color": "#f2c14e" } },
    { selector: "node.hl", style: { "border-width": 5, "border-color": "#ee5c85", "overlay-color": "#ee5c85", "overlay-opacity": 0.28, "overlay-padding": 9, "z-index": 999 } },
    { selector: ".ctxobj", style: { "border-width": 2.5 } },
    { selector: ".hasctx", style: { "border-style": "dashed", "border-width": 2.5 } },
    { selector: ".ctxsel", style: { "shape": "rectangle", "border-style": "solid", "border-width": 3, "border-color": "#f2c14e" } },
    { selector: "edge", style: {
      "curve-style": "bezier", "control-point-step-size": 55,
      "width": 0.9, "line-color": "#ffffff", "opacity": 0.65,
      "target-arrow-shape": "triangle", "target-arrow-color": "#ffffff", "arrow-scale": 0.7
    } },
    { selector: 'edge[kind="anti"]', style: { "line-style": "dashed", "line-color": "#ee5c85", "target-arrow-color": "#ee5c85", "opacity": 0.55 } },
    { selector: 'edge[kind="equivalence"]', style: { "line-color": "#5aa9e6", "target-arrow-color": "#5aa9e6", "source-arrow-shape": "triangle", "source-arrow-color": "#5aa9e6" } },
    { selector: 'edge[kind="conjecture"]', style: { "line-style": "dashed", "line-color": "#f2c14e", "target-arrow-color": "#f2c14e", "opacity": 0.8 } },
    { selector: 'edge[kind="disjoint"]', style: { "line-color": "#d9487a", "target-arrow-color": "#d9487a", "source-arrow-shape": "tee", "target-arrow-shape": "tee", "source-arrow-color": "#d9487a", "opacity": 0.85 } },
    { selector: 'edge[kind="isomorphisme"]', style: { "line-style": "dotted", "line-color": "#b07cf0", "target-arrow-color": "#b07cf0", "source-arrow-shape": "triangle", "source-arrow-color": "#b07cf0", "width": 1.6, "opacity": 0.95 } },
    { selector: 'edge[kind="partie"]', style: { "line-color": "#f29a4e", "target-arrow-color": "#f29a4e", "opacity": 0.9 } },
    { selector: 'edge[kind="inclusion"][depth != "définitoire"]', style: { "line-color": "#52c98f", "target-arrow-color": "#52c98f" } },
    { selector: "edge[bic = 1]", style: {
      "line-fill": "linear-gradient", "line-gradient-stop-colors": "data(grad)", "line-gradient-stop-positions": "0% 50% 50% 100%",
      "line-style": "solid", "width": 1.5, "opacity": 0.8,
      "target-arrow-shape": "data(shT)", "target-arrow-color": "data(cT)", "source-arrow-shape": "data(shS)", "source-arrow-color": "data(cS)"
    } },
    { selector: "edge:selected", style: { "line-color": "#f2c14e", "target-arrow-color": "#f2c14e", "width": 2.4, "opacity": 1 } },
    { selector: "node.exemple", style: { "width": "data(size)", "height": "data(size)", "label": "", "border-width": 1.6, "border-color": "#ffffff", "z-index": 50, "min-zoomed-font-size": 0 } },
    { selector: "node.exemple.exlab, node.exemple.exhov", style: { "label": "data(label)", "font-size": 10, "font-weight": 600, "text-valign": "top", "text-margin-y": -3, "text-wrap": "none",
      "color": "#ffffff", "text-background-color": "#11141a", "text-background-opacity": 0.88, "text-background-padding": 2, "z-index": 60 } },
    { selector: "edge.exedge", style: { "curve-style": "bezier", "control-point-step-size": 14, "width": 0.8, "line-style": "solid", "line-color": "#52c98f", "opacity": 0.8,
      "target-arrow-shape": "none", "source-arrow-shape": "none", "z-index": 5 } },
    { selector: "edge.exe-deduit", style: { "opacity": 0.5, "width": 0.6 } },
    { selector: "edge.exe-n_appartient_pas, edge.exe-non_unique, edge.exe-different_de", style: { "line-color": "#ee5c85", "line-style": "dashed", "opacity": 0.85 } },
    { selector: "edge.exe-unique", style: { "line-color": "#5aa9e6", "width": 1.4, "opacity": 0.95 } },
    { selector: "edge.exe-conjecture, edge.exe-egal_conjecture", style: { "line-color": "#f2c14e", "line-style": "dashed", "opacity": 0.9 } },
    { selector: ".exhidden", style: { "display": "none" } },
    { selector: ".nonprouve", style: { "display": "none", "events": "no" } },
    { selector: "edge.attente", style: { "line-style": "dashed" } },
    { selector: ".hiddenedge", style: { "display": "none" } },
    { selector: ".antihid", style: { "display": "none" } },
    { selector: ".fusionnee", style: { "display": "none", "events": "no" } },
    { selector: ".faded", style: { "opacity": 0.07 } },
    { selector: "edge.ehit", style: { "width": 3, "opacity": 1, "label": "data(theorem)", "font-size": 10, "color": "#ffffff", "text-background-color": "#11141a", "text-background-opacity": 0.88, "text-background-padding": 3, "text-rotation": "autorotate", "z-index": 20 } },
    { selector: ".filtered", style: { "opacity": 0.06, "events": "no" } },
    { selector: "edge.ndef", style: { "transition-property": "opacity, width", "transition-duration": "0.45s" } },
    { selector: "edge.born", style: { "opacity": 0, "width": 5 } },
    { selector: "node.nw", style: { "overlay-shape": "ellipse", "overlay-color": "#52c98f", "overlay-opacity": 0, "overlay-padding": 4, "transition-property": "overlay-opacity, overlay-padding", "transition-duration": "0.35s" } },
    { selector: "node.nwon", style: { "overlay-opacity": 0.45, "overlay-padding": 12 } },
    { selector: ".dim", style: { "opacity": 0.08 } }
  ];
}

// Positions précalculées (data/positions.json, chargé par le démarrage de index.html) : évitent le calcul de la disposition au chargement.
var POS2 = null;
function posCoverage() {
  if (!POSITIONS || !POSITIONS.p2 || /[?&]nopos\b/.test(location.search)) { return 0; }
  var tot = 0, ok = 0;
  GRAPH.nodes.forEach(function (n) { tot++; if (POSITIONS.p2[n.id]) { ok++; } });
  return tot ? ok / tot : 0;
}
function initialLayout() {
  if (posCoverage() < 0.9) { return getLayout(); }
  var P = POSITIONS.p2, nb = {}, PX = exPositions(function (id) { return P[id]; });
  GRAPH.edges.forEach(function (e) { (nb[e.from] = nb[e.from] || []).push(e.to); (nb[e.to] = nb[e.to] || []).push(e.from); });
  return { name: "preset", fit: true, padding: 30, positions: function (node) {
    var id = node.id(), p = P[id];
    if (PX[id]) { return PX[id]; }
    if (!p) {
      var ns = nb[id] || [];
      for (var k = 0; k < ns.length && !p; k++) { p = P[ns[k]]; }
      p = p ? [p[0] + (Math.random() - 0.5) * 40, p[1] + (Math.random() - 0.5) * 40] : [0, 0];
    }
    return { x: p[0], y: p[1] };
  } };
}
function getLayout() {
  return { name: "cose", animate: true, animationDuration: 500, idealEdgeLength: 110, nodeRepulsion: 12000, nodeOverlap: 26, componentSpacing: 40, padding: 30, randomize: true };
}

function mathifyEl(el) {
  if (window.renderMathInElement) {
    renderMathInElement(el, { delimiters: [{ left: "\\(", right: "\\)", display: false }], throwOnError: false });
  }
}
function mathify() { mathifyEl(document.getElementById("panel")); }
// État « validé » (clic) de l'interface ; l'aperçu au survol le remplace le temps du survol puis le rétablit.
var COMMIT = { html: null, form: null, focus: null }, PREVIEWING = false, PREVIEW_ON = false, PREV_TIMER = null;
function showPanel(html) {
  if (!PREVIEWING) { COMMIT.html = html; }
  var el = document.getElementById("panel");
  renderCrumbs(null);
  el.innerHTML = html;
  el.scrollTop = 0;
  mathify();
}

function famLabel(f) { return FAMILY_LABEL[f] || (f ? f.charAt(0).toUpperCase() + f.slice(1) : ""); }

// preuve (facultatif) : { id, titre } = bouton « Preuve » sur la ligne du domaine ; id nul = page « # TO DO ».
function vig(tag, tagColor, title, domain, sub, preuve) {
  var ds = domainStyle(domain);
  var sym = DOMAIN_SYMBOL[domain] || "·";
  var bp = preuve ? "<button type='button' class='voirarete vpreuve' data-preuve-ouvrir='" + attrEsc(preuve.id || "") + "' data-preuve-titre='" + attrEsc(preuve.titre || title) + "' title='Ouvrir la preuve'>Preuve</button>" : "";
  return "<div class='vig'><div class='vsym' style='background:" + ds.bg + "'>" + sym + "</div>" +
    "<div class='vtxt'><div class='vtag' style='color:" + tagColor + "'>" + esc(tag) + "</div>" +
    "<h2>" + esc(title) + "</h2><div class='vdom'>" + esc(sub === undefined ? domain : sub) + bp + "</div></div></div>";
}
function attrEsc(t) { return esc(t).replace(/'/g, "&#39;"); }
function capFirst(t) { t = String(t == null ? "" : t); return t.charAt(0).toUpperCase() + t.slice(1); }
// Ouvre une preuve (onglet Preuves) ; id nul ou inconnu : page « # TO DO ».
function ouvrirPreuveDe(id, titre) {
  if (typeof window.ouvrirPreuve === "function") { window.ouvrirPreuve(id || null, titre); }
  else if (id && typeof window.ouvrirPreuveId === "function") { window.ouvrirPreuveId(id); }
}
// Preuve de la définition formelle d'un nœud : preuve vérifiée de genre « definition » qui le « définit » (liste, plusieurs possibles).
function preuvesDefinitionNoeud(id) {
  return ((window.PREUVES && window.PREUVES.preuves) || []).filter(function (p) {
    return p.genre === "definition" && p.verifiee && (p.graphe || []).some(function (g) { return g.type === "noeud" && g.id === id && g.role === "définit"; });
  });
}
function preuveNoeud(n) { var l = preuvesDefinitionNoeud(n.id); return { id: l.length ? l[0].id : null, titre: n.label }; }
// Preuve d'un exemple : celle qui le « définit » (à défaut, l'axiome qui le « déclare »).
function preuveExemple(x) {
  var P = ((window.PREUVES && window.PREUVES.preuves) || []), r = null;
  ["définit", "déclare"].forEach(function (role) {
    if (!r) { r = P.filter(function (p) { return (p.graphe || []).some(function (g) { return g.type === "exemple" && g.id === x.id && g.role === role; }); })[0] || null; }
  });
  return { id: r ? r.id : null, titre: x.label };
}
// Preuve d'une propriété : la preuve de genre « definition » dont l'id est la propriété.
function preuvePropriete(id, label) {
  var p = ((window.PREUVES && window.PREUVES.preuves) || []).filter(function (q) { return q.id === id && q.genre === "definition"; })[0];
  return { id: p ? p.id : null, titre: label };
}

// Fil d'Ariane : plus court chemin d'inclusions (ou d'équivalences) de l'ensemble jusqu'à « Ensembles » (ZRM1).
var CRUMB = { key: "", next: {} };
function crumbData() {
  var key = GRAPH.nodes.length + ":" + GRAPH.edges.length;
  if (CRUMB.key === key) { return CRUMB; }
  var kids = {}, next = {}, dist = { ZRM1: 0 }, q = ["ZRM1"];
  function add(p, c) { (kids[p] = kids[p] || []).push(c); }
  GRAPH.edges.forEach(function (e) {
    if (e.kind === "inclusion" || e.kind === "partie") { add(e.to, e.from); }
    else if (e.kind === "equivalence" || e.kind === "isomorphisme") { add(e.to, e.from); add(e.from, e.to); }
  });
  for (var i = 0; i < q.length; i++) {
    (kids[q[i]] || []).forEach(function (c) { if (dist[c] === undefined) { dist[c] = dist[q[i]] + 1; next[c] = q[i]; q.push(c); } });
  }
  CRUMB = { key: key, next: next };
  return CRUMB;
}
function crumbPath(id) {
  var nx = crumbData().next, path = [id], g = 0;
  while (nx[path[path.length - 1]] && g++ < 60) { path.push(nx[path[path.length - 1]]); }
  return path.length < 2 ? [] : path.reverse();
}
function crumbsHtml(id) { return "<span data-crumb='" + esc(id) + "' hidden></span>"; }
// Petite fenêtre « Chemin vers Ensembles » : une ligne par étape, chaque étape décalée sous la précédente.
function renderCrumbs(id) {
  var el = document.getElementById("crumbwin"); if (!el) { return; }
  var path = id ? crumbPath(id) : [];
  if (!path.length) { el.classList.remove("open"); el.innerHTML = ""; return; }
  var h = ["<div class='ct'>Chemin vers « Ensembles »</div>"];
  path.forEach(function (p, i) {
    var last = i === path.length - 1;
    h.push("<div class='cl' style='padding-left:" + Math.min(i, 8) * 12 + "px'>" + (i ? "<span class='arr'>↳</span>" : "") +
      (last ? "<b>" + esc(labelOf(p)) + "</b>" : "<a class='nlink' data-nid='" + esc(p) + "'>" + esc(labelOf(p)) + "</a>") + "</div>");
  });
  el.innerHTML = h.join(""); el.scrollTop = el.scrollHeight; el.classList.add("open");
}
// ---------- Fiches à onglets ----------
var PTAB = { n: "desc", e: "desc" };
function tabsHtml(kind, tabs) {
  if (!tabs.length) { return ""; }
  var cur = PTAB[kind];
  if (!tabs.some(function (t) { return t[0] === cur; })) { cur = tabs[0][0]; }
  return "<div class='ptabs' data-k='" + kind + "'>" + tabs.map(function (t) {
    var col = t[3] ? " col" + (t[3] === "#ffffff" ? " wht" : "") : "";
    return "<div class='ptab" + col + (t[0] === cur ? " on" : "") + "' data-tab='" + t[0] + "'" + (t[3] ? " style='background:" + t[3] + "'" : "") + ">" + esc(t[1]) + (t[2] ? "<span class='cnt'>" + t[2] + "</span>" : "") + "</div>";
  }).join("") + "</div>";
}
function activeTab(kind, tabs) {
  var cur = PTAB[kind];
  if (!tabs.length) { return ""; }
  return tabs.some(function (t) { return t[0] === cur; }) ? cur : tabs[0][0];
}
function nodeKindLabel(n) { return n.nature === "classe" ? "Classe" : "Ensemble"; }
// Onglet « Description » d'un nœud : UNIQUEMENT la formule en LaTeX. Si une définition formelle existe (preuve vérifiée de genre
// « definition » qui définit le nœud, résumée dans definitions.json), c'est \{\, x \in Base \mid s_1,\ s_2,\ \dots \,\} :
// x = le sujet, Base = l'ensemble de base (la structure), s_i = la formule complète de chaque définition (latex_complet, à défaut
// les égalités puis les appartenances des sorties). Sinon : la formule du graphe (champ property).
function texteLatex(t) { return String(t || "").replace(/([\\{}%&#_$])/g, function (c) { return c === "\\" ? "\\textbackslash " : "\\" + c; }); }
function formuleNoeud(n) {
  var D = (window.DEFINITIONS && DEFINITIONS.definitions) || {}, ss = [], sujet = "", base = "";
  preuvesDefinitionNoeud(n.id).forEach(function (p) {
    var d = D[p.id]; if (!d) { return; }
    var f = d.latex_complet || (d.formules_latex || []).join(",\\ ") || (d.appartenances || []).map(function (a) { return a.replace(/^\\\(|\\\)$/g, ""); }).join(",\\ ");
    if (!f || ss.indexOf(f) >= 0) { return; }
    ss.push(f);
    if (!sujet) { sujet = d.sujet || "x"; base = nodeById(d.structure) ? nodeById(d.structure).label : (d.structure || ""); }
  });
  if (!ss.length) { return n.property || ""; }
  return "\\{\\, " + sujet + (base ? " \\in \\text{" + texteLatex(base) + "}" : "") + " \\mid " + ss.join(",\\ ") + " \\,\\}";
}
function nodeDescHtml(n) {
  var f = formuleNoeud(n);
  return f ? "<div class='prop'>\\(" + f + "\\)</div>" : "";
}
// ---------- Listes des onglets : un seul format (celui de l'onglet « Contexte ») ----------
// item : { sym, bg (pastille du domaine), title (HTML), sub (HTML, facultatif), go : [type, id] (clic = ouvre la fiche), cls, attrs, state, f (texte de recherche) }
function symOf(domain) { return { sym: DOMAIN_SYMBOL[domain] || "·", bg: domainStyle(domain || "").bg }; }
function provNote(t) { return /^(Nœud engendré|Hub créé|Engendr)/.test(t || ""); }
function plainText(h) { return (h || "").replace(/<[^>]*>/g, " ").replace(/\\\(|\\\)/g, " "); }
function listeHtml(items, opts) {
  opts = opts || {};
  var h = [];
  if (!items.length) { return opts.vide ? "<p class='pempty'>" + opts.vide + "</p>" : ""; }
  if (opts.search || (opts.search !== false && items.length > 12)) {
    h.push("<input type='search' class='cxq'" + (opts.nid ? " data-nid='" + esc(opts.nid) + "'" : "") + " placeholder='" + esc(opts.placeholder || "Chercher…") + "' autocomplete='off'/>");
  }
  h.push("<div class='cxlist'>");
  items.forEach(function (it) {
    h.push("<div class='cxrow" + (it.cls ? " " + it.cls : "") + "'" + (it.go ? " data-go='" + esc(it.go[0]) + "' data-id='" + esc(it.go[1]) + "'" : "") + (it.attrs || "") +
      " data-f='" + esc(fold(it.f || plainText(it.title + " " + (it.sub || "")))) + "'>" +
      "<span class='cxsym' style='background:" + it.bg + "'>" + it.sym + "</span><span class='cxtit'>" + it.title + (it.sub ? "<span class='cxsub'>" + it.sub + "</span>" : "") + "</span>" +
      (it.state ? "<span class='cxstate'>" + esc(it.state) + "</span>" : "") + "</div>");
  });
  h.push("</div>");
  return h.join("");
}
function listeItem(domain, title, sub, go, extra) {
  var o = symOf(domain), it = { sym: o.sym, bg: o.bg, title: title, sub: sub, go: go };
  if (extra) { Object.keys(extra).forEach(function (k) { it[k] = extra[k]; }); }
  return it;
}
function sousTitre(t, n) { return "<div class='sub'>" + esc(t) + (n !== undefined ? " (" + n + ")" : "") + "</div>"; }
function propDomain(id) {
  var p = window.ETIQUETTES && ETIQUETTES.proprietes ? ETIQUETTES.proprietes[id] : null, d = p && p.domaine ? nodeById(p.domaine) : null;
  return d ? d.domain : "";
}
function propDefCourte(p) { return p && p.definition && p.definition.length <= 80 ? "\\(" + p.definition + "\\)" : ""; }
function propItem(jeton, label) {
  var P = ETIQUETTES.proprietes, p = P[jeton];
  return listeItem(propDomain(jeton), esc(capFirst(label || (p && p.label) || jeton)), propDefCourte(p), p ? ["p", jeton] : null, { f: (label || (p && p.label) || jeton) + " " + jeton });
}
// Onglet « Propriétés » : celles qui définissent le nœud (s'il a un code), puis celles que tous ses éléments vérifient.
function nodePropsInfo(n) { return window.ETIQUETTES && ETIQUETTES.noeuds ? ETIQUETTES.noeuds[n.id] : null; }
function nodePropsHtml(n) {
  var I = nodePropsInfo(n), h = [], pf = prouveOn() ? function (t) { return propProuvee(t.jeton); } : function () { return true; };
  if (!I) { return ""; }
  if (prouveOn()) { I = { code: I.code, jetons: (I.jetons || []).filter(pf), verifiees: (I.verifiees || []).filter(pf) }; }
  if (I.code && I.jetons.length) {
    h.push("<div class='sub'>Définissent cet ensemble <span class='subc'>" + esc(I.code) + "</span></div>");
    h.push(listeHtml(I.jetons.map(function (t) { return propItem(t.jeton, t.label); }), { search: false }));
  }
  var v = (I.verifiees || []).filter(function (t) { return !I.code || I.jetons.every(function (j) { return j.jeton !== t.jeton; }); });
  if (v.length) {
    h.push(sousTitre(I.code ? "Vérifiées par tous ses éléments" : "Vérifiées par tous les éléments", v.length));
    h.push(listeHtml(v.map(function (t) { return propItem(t.jeton, t.label); }), { placeholder: "Chercher une propriété…", nid: n.id }));
  }
  return h.join("");
}
// Fiche d'une propriété : label, définition, domaine de définition, ensembles qui l'utilisent, exemples qui la vérifient.
function propHtml(id) {
  var p = window.ETIQUETTES && ETIQUETTES.proprietes ? ETIQUETTES.proprietes[id] : null;
  if (!p) { return "<p class='pempty'>Propriété introuvable.</p>"; }
  var dom = propDomain(id), dn = p.domaine ? nodeById(p.domaine) : null, h = [], CAP = 60;
  h.push(vig("Propriété", "var(--blue)", capFirst(p.label), dom, dom, preuvePropriete(id, capFirst(p.label))));
  h.push("<span data-sel='p:" + esc(id) + "' hidden></span>");
  h.push("<div class='body'>");
  if (p.definition) { h.push("<div class='prop'>\\(" + p.definition + "\\)</div>"); }
  if (p.operateur && p.operateur.modele) { h.push("<div class='statement'>" + esc(p.operateur.modele.replace("§", "P")) + "</div>"); }
  if (dn) {
    h.push(sousTitre("Définie sur"));
    h.push(listeHtml([listeItem(dn.domain, esc(dn.label), "", ["n", dn.id])], { search: false }));
  }
  var def = [], ver = [], ex = [], N = ETIQUETTES.noeuds;
  Object.keys(N).forEach(function (k) {
    var I = N[k];
    if ((I.jetons || []).some(function (t) { return t.jeton === id; })) { def.push(k); }
    else if ((I.verifiees || []).some(function (t) { return t.jeton === id; })) { ver.push(k); }
  });
  EX.list.forEach(function (x) { if ((x.verifie || []).indexOf(id) >= 0) { ex.push(x); } });
  if (prouveOn()) { def = def.filter(noeudProuve); ver = ver.filter(noeudProuve); ex = []; }
  function bloc(titre, arr, mk) {
    if (!arr.length) { return; }
    h.push(sousTitre(titre, arr.length));
    h.push(listeHtml(arr.slice(0, CAP).map(mk), { search: false }));
    if (arr.length > CAP) { h.push("<p class='pempty'>… et " + (arr.length - CAP) + " autres</p>"); }
  }
  var nodeRow = function (k) { var m = nodeById(k); return listeItem(m && m.domain, esc(labelOf(k)), "", ["n", k]); };
  bloc("Ensembles définis avec cette propriété", def, nodeRow);
  bloc("Ensembles dont tous les éléments la vérifient", ver, nodeRow);
  bloc("Exemples qui la vérifient", ex, function (x) { var b = nodeById(x.base); return listeItem(b && b.domain, esc(x.label), "", ["n", x.id]); });
  h.push("</div>");
  return h.join("");
}
window.goToProp = function (id) { markNav("p", id); showPanel(propHtml(id)); hideFormulas(); };
function nl(id) { return "<a class='nlink' data-nid='" + esc(id) + "' title='Aller à cet ensemble'>" + esc(labelOf(id)) + "</a>"; }
function elink(e, cx) { return "<a class='elink' data-eid='" + esc(e.id) + "'" + (cx ? " data-cx='" + esc(cx) + "'" : "") + ">" + esc(e.theorem || e.id) + "</a>"; }
function activeContextsFor(ids) {
  var save = ctxSel; ctxSel = ids;
  try { return activeContexts(); } finally { ctxSel = save; }
}
// Onglets « Théorèmes » (defs = false) et « Définitions » (defs = true : arêtes de profondeur « définitoire »).
function nodeThmHtml(n, defs) {
  var order = ["out", "in", "eq", "iso", "part", "disj", "anti", "conj"], G = {};
  order.forEach(function (k) { G[k] = []; });
  GRAPH.edges.forEach(function (e) {
    if (e.from !== n.id && e.to !== n.id) { return; }
    if ((e.depth === "définitoire") !== !!defs) { return; }
    if (prouveOn() && !areteProuve(e.id)) { return; }
    var out = e.from === n.id;
    if (e.kind === "inclusion") { G[out ? "out" : "in"].push(e); }
    else if (e.kind === "equivalence") { G.eq.push(e); }
    else if (e.kind === "isomorphisme") { G.iso.push(e); }
    else if (e.kind === "partie") { G.part.push(e); }
    else if (e.kind === "disjoint") { G.disj.push(e); }
    else if (e.kind === "anti") { G.anti.push(e); }
    else if (e.kind === "conjecture") { G.conj.push(e); }
  });
  var op = { out: "⊂", in: "⊃", eq: "=", iso: "≃", part: "partie de", disj: "∩ = ∅ avec", anti: "⊄", conj: "⊆ ?" };
  var items = [];
  order.forEach(function (g) {
    G[g].forEach(function (e) {
      var out = e.from === n.id, other = out ? e.to : e.from, o = op[g];
      if (g === "anti" && !out) { o = "⊅"; } else if (g === "conj" && !out) { o = "⊇ ?"; } else if (g === "part" && !out) { o = "contient comme parties"; }
      var t = e.depth === "définitoire" ? "Définition" : edgeTitle(e);
      items.push(listeItem(e.domain || (nodeById(e.from) || {}).domain, esc(t), o + " " + esc(labelOf(other)), ["e", e.id], { f: t + " " + labelOf(other) }));
    });
  });
  if (!defs && !prouveOn()) exRelsOf(n.id).forEach(function (o) {
    items.push(listeItem((nodeById(n.id) || {}).domain, esc(o.r.theorem || EX_REL[o.r.kind].verb), esc(o.x.label) + " " + esc(EX_REL[o.r.kind].verb) + " ce nœud", ["e", o.r.id], { f: (o.r.theorem || "") + " " + o.x.label }));
  });
  return listeHtml(items, defs ? { placeholder: "Chercher une définition…", nid: n.id } : { placeholder: "Chercher un théorème…", nid: n.id });
}
// Première formule « = » du texte d'une formule (courte), pour le sous-libellé de la liste.
function formuleCourte(f) {
  var m = (f.statement || "").match(/\\\(.*?\\\)/g) || [], best = "";
  m.forEach(function (x) { if (!best && x.indexOf("=") >= 0 && x.length <= 110) { best = x; } });
  if (!best) { m.forEach(function (x) { if (!best && x.length > 8 && x.length <= 110) { best = x; } }); }
  return best;
}
function formuleItem(f) { return listeItem(f.domain, esc(f.label), formuleCourte(f), ["f", f.id], { f: f.label }); }
function nodeFormHtml(n) {
  return listeHtml(formulasFor(n.id).map(function (x) { return formuleItem(x.f); }), { placeholder: "Chercher une formule…", nid: n.id });
}
function formulaHtml(id) {
  var f = ((FORMULES && FORMULES.nodes) || []).filter(function (x) { return x.id === id && x.kind === "formule"; })[0];
  if (!f) { return "<p class='pempty'>Formule introuvable.</p>"; }
  var h = [];
  h.push(vig("Formule", "var(--blue)", f.label, f.domain, f.domain));
  h.push("<span data-sel='f:" + esc(id) + "' hidden></span>");
  h.push("<div class='body'><div class='statement'>" + esc(f.statement) + "</div>");
  if (f.source) { h.push("<div class='chips'><a class='chip mlink' href='" + esc(f.source) + "' target='_blank' rel='noreferrer'>↗ MathWorld</a></div>"); }
  var obj = (f.objets || []).filter(function (o) { return nodeById(o); });
  if (obj.length) {
    h.push(sousTitre("Ensembles concernés", obj.length));
    h.push(listeHtml(obj.map(function (o) { return listeItem(nodeById(o).domain, esc(labelOf(o)), "", ["n", o]); }), { search: false }));
  }
  h.push("</div>");
  return h.join("");
}
window.goToFormula = function (id) { markNav("f", id); showPanel(formulaHtml(id)); hideFormulas(); };
// Chemin d'un nœud ; pour un exemple (point), celui de son premier ensemble minimal qui en a un, suivi de l'exemple.
function crumbPathOf(id) {
  var x = EX.byId[id];
  if (!x || x.noeud) { return crumbPath(id); }
  var m = exMinimaux(x), p = [];
  for (var i = 0; i < m.length && !p.length; i++) { p = crumbPath(m[i]); }
  return p.length ? p.concat([id]) : [];
}
function nodeCrumbHtml(n) {
  var path = crumbPathOf(n.id);
  if (!path.length) { return ""; }
  var h = ["<div class='sub' style='margin-top:4px'>Chemin vers « Ensembles »</div>"];
  path.forEach(function (p, i) {
    var last = i === path.length - 1;
    h.push("<div class='crl' style='padding-left:" + Math.min(i, 10) * 14 + "px'>" + (i ? "<span class='arr'>↳</span>" : "") +
      (last ? "<b>" + esc(n.label || labelOf(p)) + "</b>" : nl(p)) + "</div>");
  });
  return h.join("");
}
function cardRank(c) {
  if (!c) { return null; }
  if (c.indexOf("fini:") === 0) { return (parseInt(c.slice(5), 10) || 0) / 1e6; }
  var k = cardKey(c), R = { denombrable: 1, continu: 2, pot1: 3, pot2: 4, pot3: 5, plus: 6 };
  return R.hasOwnProperty(k) ? R[k] : null;
}
function nodeCardHtml(n) {
  var h = [], c = n.card, r = cardRank(c);
  h.push("<div class='sub' style='margin-top:4px'>Dénombrabilité</div>");
  h.push("<div class='statement'>" + (c ? esc(cardLabelOf(c)) : "Non renseignée pour cet ensemble.") + "</div>");
  var eq = [], up = [], low = [];
  GRAPH.edges.forEach(function (e) {
    if (e.kind === "equivalence" || e.kind === "isomorphisme") {
      if (e.from !== n.id && e.to !== n.id) { return; }
      var o = nodeById(e.from === n.id ? e.to : e.from);
      if (o && o.card && cardRank(o.card) !== null) { eq.push([o, e]); }
    } else if (e.kind === "inclusion") {
      if (e.from === n.id) { var b = nodeById(e.to); if (b && b.card && cardRank(b.card) !== null && r !== null && cardRank(b.card) === r) { up.push([b, e]); } }
      else if (e.to === n.id) { var a = nodeById(e.from); if (a && a.card && cardRank(a.card) !== null && r !== null && cardRank(a.card) === r && e.depth !== "définitoire") { low.push([a, e]); } }
    }
  });
  function lst(title, arr, txt) {
    if (!arr.length) { return; }
    h.push("<div class='sub'>" + title + " (" + arr.length + ")</div><ul>");
    arr.slice(0, 12).forEach(function (p) {
      h.push("<li>" + nl(p[0].id) + " <span class='th'>(" + txt(p[0]) + ")</span> " + elink(p[1]) + "</li>");
    });
    if (arr.length > 12) { h.push("<li class='pempty'>… et " + (arr.length - 12) + " autres (voir l'onglet Théorèmes)</li>"); }
    h.push("</ul>");
  }
  lst("Même cardinal par un théorème (bijection, équivalence)", eq, function (o) { return esc(cardLabelOf(o.card)); });
  lst("Contenu dans un ensemble de même cardinal (majoration)", up, function (o) { return "cardinal ≤ celui de cet ensemble"; });
  lst("Contient un ensemble de même cardinal (minoration)", low, function (o) { return "cardinal ≥ celui de cet ensemble"; });
  if (!eq.length && !up.length && !low.length) { h.push("<p class='pempty'>Aucun théorème du graphe ne justifie directement ce cardinal.</p>"); }
  return h.join("");
}
function ctxTheorems() {
  var out = [];
  ((CONTEXTES && CONTEXTES.contexts) || []).forEach(function (c) {
    (c.edges || []).forEach(function (e) {
      if (e.depth === "définitoire") { return; }
      out.push({ c: c, e: e, title: edgeTitle(e) });
    });
  });
  return out;
}
// Onglet « Contexte » : les théorèmes des SEULS contextes qui s'appliquent à ce nœud (ceux dont tous les emplacements « requires »
// sont ce nœud ou l'un de ses sur-ensembles : activeContextsFor). Vide (donc sans onglet) si aucun contexte ne s'applique.
function nodeCtxHtml(n) {
  var h = [], mine = {}, rows;
  activeContextsFor([n.id]).forEach(function (a) { mine[a.ctx.id] = true; });
  rows = ctxTheorems().filter(function (r) { return mine[r.c.id]; });
  if (!rows.length) { return ""; }
  var dans = CTX_MODE && ctxSel.indexOf(n.id) >= 0;
  h.push("<div class='chips'><button type='button' class='ctxnode" + (dans ? " active" : "") + "' data-ctxnode='" + esc(n.id) + "'>" +
    (dans ? "▢ Retirer ce nœud du contexte" : "▢ Mettre ce nœud dans le contexte") + "</button></div>");
  h.push("<input type='search' class='cxq' data-nid='" + esc(n.id) + "' placeholder='Chercher un théorème du contexte…' autocomplete='off'/>");
  h.push(listeHtml(rows.map(function (r) {
    var inCtx = (r.c.requires || []).every(function (id) { return ctxSel.indexOf(id) >= 0; }) && CTX_MODE;
    return listeItem(r.e.domain || "", esc(r.title), esc(r.c.label), null, { cls: "dispo" + (inCtx ? " in" : ""), attrs: " data-cx='" + esc(r.c.id) + "' data-nid='" + esc(n.id) + "'",
      state: inCtx ? "dans le contexte" : "", f: r.title + " " + r.c.label });
  }), { search: false }));
  return h.join("");
}
// Bouton de l'onglet « Contexte » d'une fiche : met le nœud dans le contexte (ou l'en retire), en activant le mode contexte.
window.toggleNodeContext = function (nid) {
  if (!cy || !cy.getElementById(nid).length) { return; }
  if (!CTX_MODE) { CTX_MODE = true; document.getElementById("ctxmode").classList.add("active"); }
  toggleCtx(nid);
  showPanel(ficheDe(nid));
};
window.addToContext = function (cxid, nid) {
  var c = ((CONTEXTES && CONTEXTES.contexts) || []).filter(function (x) { return x.id === cxid; })[0];
  if (!c || !cy) { return; }
  if (!CTX_MODE) { CTX_MODE = true; document.getElementById("ctxmode").classList.add("active"); }
  var ids = activeContextsFor([nid]).some(function (a) { return a.ctx.id === cxid; }) ? [nid] : (c.requires || []);
  ids.forEach(function (id) { if (ctxSel.indexOf(id) < 0 && cy.getElementById(id).length) { ctxSel.push(id); } });
  applyContext();
  showPanel(ficheDe(nid));
};
// ---------- Fiche d'un nœud OU d'un exemple : UNE seule fonction (ficheHtml), paramétrée par le type ----------
// type "n" : o = nœud du graphe ; type "x" : o = exemple (un point). Mêmes en-tête (bouton « Preuve »), onglets et rendus ;
// un onglet dont le contenu est vide n'existe pas. L'exemple n'a ni « Exemples », ni « Définitions », ni « Comme élément », ni « Dénombrabilité ».
function ficheDe(id) {
  var x = EX.byId[id], n = nodeById(id);
  if (x && !x.noeud && !n) { return exempleHtml(id); }
  return n ? nodeHtml(n) : "";
}
function tokItem(t, cls) {
  var P = (window.ETIQUETTES && ETIQUETTES.proprietes) || {}, core = t.charAt(0) === "~" ? t.slice(1) : t, pid = core.replace(/[:(].*$/, ""), ok = core === pid && P[pid];
  return listeItem(propDomain(pid), esc(capFirst(exTokLabel(t))), ok ? propDefCourte(P[pid]) : "", ok ? ["p", pid] : null, { cls: cls, f: exTokLabel(t) });
}
// Propriétés d'un exemple, au format de l'onglet « Propriétés » des nœuds : « Vérifie » puis « Ne vérifie pas ».
function exPropsHtml(x) {
  var d = exDed(x.id), vr = (d ? d.verifie : x.verifie) || [], fx = (d ? d.ne_verifie_pas : x.ne_verifie_pas) || [], h = [];
  if (vr.length) { h.push(sousTitre("Vérifie", vr.length)); h.push(listeHtml(vr.map(function (t) { return tokItem(t, ""); }), { search: false })); }
  if (fx.length) { h.push(sousTitre("Ne vérifie pas", fx.length)); h.push(listeHtml(fx.map(function (t) { return tokItem(t, "neg"); }), { search: false })); }
  return h.join("");
}
function exDescHtml(x) { return x.latex ? "<div class='prop'>\\(" + x.latex + "\\)</div>" : ""; }
// « Théorèmes » d'un exemple : ses relations stockées, puis ses appartenances déduites et les non-inclusions dont il témoigne.
function exThmHtml(x) {
  var d = exDed(x.id), items = [], stored = {}, b = nodeById(x.base), dom = b ? b.domain : "";
  (x.relations || []).forEach(function (r) {
    var K = EX_REL[r.kind]; if (!K) { return; }
    if (r.kind === "appartient" || r.kind === "unique") { stored[r.vers] = true; }
    var neg = /n_appartient_pas|non_unique|different_de|conjecture/.test(r.kind);
    items.push(listeItem(dom, esc(r.theorem || K.verb), esc(K.verb) + " " + esc(labelOf(r.vers)), ["e", r.id], { cls: neg ? "neg" : "", f: (r.theorem || "") + " " + K.verb + " " + labelOf(r.vers) }));
  });
  var mins = exMinimaux(x), dans = d && d.appartient ? d.appartient : [];
  mins.concat(dans.filter(function (m) { return mins.indexOf(m) < 0; })).forEach(function (m) {
    if (stored[m]) { return; }
    var nm = nodeById(m);
    items.push(listeItem(nm ? nm.domain : dom, esc(labelOf(m)), mins.indexOf(m) >= 0 ? "appartient (plus petit ensemble du graphe, déduit)" : "appartient (déduit par inclusion)", ["n", m], { f: labelOf(m) }));
  });
  ((d && d.temoigne) || []).forEach(function (q) {
    items.push(listeItem(dom, esc(labelOf(q[0])) + " ⊄ " + esc(labelOf(q[1])), "témoigne de cette non-inclusion", ["n", q[0]], { f: labelOf(q[0]) + " " + labelOf(q[1]) }));
  });
  return listeHtml(items, { placeholder: "Chercher un théorème…", nid: x.id });
}
function ficheOnglets(T, o) {
  var X = T === "x", L = [];
  function add(k, label, html, cnt) { if (html) { L.push({ k: k, label: label, cnt: cnt || "", html: html }); } }
  if (X) {
    var nrel = (o.relations || []).filter(function (r) { return EX_REL[r.kind]; }).length, d = exDed(o.id);
    var nprop = ((d ? d.verifie : o.verifie) || []).length + ((d ? d.ne_verifie_pas : o.ne_verifie_pas) || []).length;
    add("desc", "Description", exDescHtml(o));
    add("props", "Propriétés", exPropsHtml(o), nprop);
    add("thm", "Théorèmes", exThmHtml(o), nrel);
    add("form", "Formules", nodeFormHtml(o), formulasFor(o.id).length);
    add("crumb", "Fil d'Ariane", nodeCrumbHtml(o));
    add("ctx", "Contexte", nodeCtxHtml(o));
    return L;
  }
  var nthm = 0, ndef = 0, I = nodePropsInfo(o);
  GRAPH.edges.forEach(function (e) { if (e.from === o.id || e.to === o.id) { if (e.depth === "définitoire") { ndef++; } else { nthm++; } } });
  nthm += exRelsOf(o.id).length;
  add("desc", "Description", nodeDescHtml(o));
  add("props", "Propriétés", nodePropsHtml(o), I ? ((I.verifiees || []).length || (I.jetons || []).length || "") : "");
  add("elem", "Comme élément", exemplesDuNoeud(o.id).length ? nodeElemHtml(o) : "");
  add("thm", "Théorèmes", nodeThmHtml(o, false), nthm || "");
  add("def", "Définitions", nodeThmHtml(o, true), ndef || "");
  add("ex", "Exemples", nodeExHtml(o), (EX.byNode[o.id] || []).length || "");
  add("form", "Formules", nodeFormHtml(o), formulasFor(o.id).length || "");
  add("crumb", "Fil d'Ariane", nodeCrumbHtml(o));
  add("card", "Dénombrabilité", o.nature !== "classe" && o.card ? nodeCardHtml(o) : "");
  add("ctx", "Contexte", nodeCtxHtml(o));
  return L;
}
function ficheHtml(T, o) {
  var X = T === "x", h = [], L = ficheOnglets(T, o), tabs = L.map(function (t) { return [t.k, t.label, t.cnt]; }), cur = activeTab("n", tabs);
  if (X) {
    var b = nodeById(o.base), dom = b ? b.domain : "";
    h.push(vig("Exemple · un élément", "var(--green)", o.label, dom, dom + " · dans « " + labelOf(o.base) + " »", preuveExemple(o)));
  } else {
    h.push(vig(nodeKindLabel(o), "var(--blue)", o.label, o.domain, o.domain + (o.family ? " · " + famLabel(o.family) : ""), preuveNoeud(o)));
  }
  h.push("<span data-sel='" + T + ":" + esc(o.id) + "' hidden></span>");
  h.push(tabsHtml("n", tabs));
  h.push("<div class='body'>");
  h.push((L.filter(function (t) { return t.k === cur; })[0] || { html: "" }).html);
  h.push("</div>");
  return h.join("");
}
function nodeHtml(n) { return ficheHtml("n", n); }

function proofHtml(e) {
  var h = [], any = false;
  if (e.preuve) { any = true; h.push("<div class='statement'>" + esc(e.preuve) + "</div>"); }
  if (e.kind === "anti" && e.counterexample) { any = true; h.push("<div class='ce'><b>Preuve de la non-inclusion.</b> Il suffit d'un contre-exemple : " + esc(e.counterexample) + "</div>"); }
  if (e.strict && e.strictnessExample) { any = true; h.push("<div class='ce ok'><b>L'inclusion est stricte.</b> " + esc(e.strictnessExample) + "</div>"); }
  if (e.depth === "définitoire") { any = true; h.push("<div class='card'>Inclusion définitoire : elle découle directement des définitions des deux ensembles, sans résultat supplémentaire.</div>"); }
  var q = encodeURIComponent((e.theorem || "") + " démonstration");
  var links = [];
  if (e.preuveUrl) { links.push("<a class='chip mlink' href='" + esc(e.preuveUrl) + "' target='_blank' rel='noreferrer'>↗ Preuve</a>"); }
  if (e.mathlib) { links.push("<a class='chip mlink' href='" + esc(e.mathlib) + "' target='_blank' rel='noreferrer'>↗ Mathlib (preuve formalisée)</a>"); }
  if (e.kind !== "anti" && e.depth !== "définitoire") {
    links.push("<a class='chip mlink' href='https://fr.wikipedia.org/w/index.php?search=" + encodeURIComponent(e.theorem || "") + "' target='_blank' rel='noreferrer'>↗ Wikipédia</a>");
    links.push("<a class='chip mlink' href='https://www.google.com/search?q=" + q + "' target='_blank' rel='noreferrer'>↗ Chercher la preuve</a>");
    if (!e.preuve && !e.preuveUrl && !e.mathlib) { h.push("<p class='pempty'>La preuve n'est pas rédigée dans ce graphe. Elle se trouve dans les références suivantes :</p>"); }
  }
  if (links.length) { any = true; h.push("<div class='chips'>" + links.join("") + "</div>"); }
  if (!any) { h.push("<p class='pempty'>Pas de preuve rédigée pour cette arête.</p>"); }
  return h.join("");
}
// ---------- Fiche d'une arête : une fiche par paire d'ensembles {A, B}, un onglet par sens ----------
var EDGE_KX = { inclusion: ["subseteq", "⊆", "Théorème", "#52c98f"], conjecture: ["subseteq", "⊆", "Conjecture", "#f2c14e"], equivalence: ["equiv", "=", "Équivalence", "#52c98f"],
  partie: ["text{ : tout élément est une partie de }", "partie de", "Partie de", "#f29a4a"], anti: ["nsubseteq", "⊄", "Contre-exemple", "#ee5c85"],
  disjoint: ["cap", "∩ = ∅", "Disjoint", "#ee5c85"], isomorphisme: ["simeq", "≃", "Isomorphisme", "#b07cf0"] };
var STATUT_LAB = { def: "définition", inc: "démontré", conj: "conjecture", anti: "contre-exemple", unk: "on ne sait pas" };
var PAIRX = { key: "", byId: {}, bic: {}, repByPair: {}, simple: {}, succ: {}, pred: {}, antis: [] };
function pairKey(a, b) { return a < b ? a + "\u0001" + b : b + "\u0001" + a; }
function pairData() {
  var key = GRAPH.nodes.length + ":" + GRAPH.edges.length;
  if (PAIRX.key === key) { return PAIRX; }
  var P = { key: key, byId: {}, bic: bicolorGroups(GRAPH.edges), repByPair: {}, simple: {}, succ: {}, pred: {}, antis: [] };
  GRAPH.edges.forEach(function (e) {
    P.byId[e.id] = e;
    var b = P.bic[e.id];
    if (b && b.data && b.data.bic === 1) { P.repByPair[pairKey(e.from, e.to)] = e.id; }
    else if (!b) { (P.simple[pairKey(e.from, e.to)] = P.simple[pairKey(e.from, e.to)] || []).push(e); }
    if (e.kind === "inclusion" || e.kind === "equivalence") {
      (P.succ[e.from] = P.succ[e.from] || []).push({ n: e.to, e: e }); (P.pred[e.to] = P.pred[e.to] || []).push({ n: e.from, e: e });
      if (e.kind === "equivalence") { (P.succ[e.to] = P.succ[e.to] || []).push({ n: e.from, e: e }); (P.pred[e.from] = P.pred[e.from] || []).push({ n: e.to, e: e }); }
    } else if (e.kind === "anti") { P.antis.push(e); }
  });
  PAIRX = P;
  return P;
}
// Tout ce que le graphe dit de la paire de l'arête e : { A, B, edges (bicolores), simple, sAB, sBA }.
function pairOf(e) {
  var P = pairData(), full = P.byId[e.id];
  if (!full) {
    var bo = bicolorGroups([e])[e.id], bd = bo && bo.data && bo.data.bic === 1 ? bo.data : null;
    return { A: e.from, B: e.to, edges: bd ? [e] : [], simple: bd ? [] : [e], sAB: bd ? bd.sAB : "unk", sBA: bd ? bd.sBA : "unk" };
  }
  var k = pairKey(full.from, full.to), repId = P.repByPair[k];
  var simple = P.simple[k] || [];
  if (repId) {
    var rd = P.bic[repId].data, rep = P.byId[repId];
    return { A: rep.from, B: rep.to, edges: [rep].concat(rd.autres.map(function (id) { return P.byId[id]; })), simple: simple, sAB: rd.sAB, sBA: rd.sBA };
  }
  return { A: simple[0].from, B: simple[0].to, edges: [], simple: simple, sAB: "unk", sBA: "unk" };
}
// Onglet (sens) qui contient l'arête x : "ab" (A → B) ou "ba" (B → A).
function edgeTabOf(x, pr) {
  if (x.kind === "equivalence" || x.kind === "disjoint" || x.kind === "isomorphisme") { return "ab"; }
  return x.from === pr.A ? "ab" : "ba";
}
// Arêtes de la paire qui disent quelque chose de « de ⊆ vers », triées : démontrées, conjectures, contre-exemples, autres relations.
function dirEdges(pr, de) {
  var out = [];
  pr.edges.forEach(function (x) {
    if (x.kind === "equivalence" || x.from === de) { out.push(x); }
  });
  pr.simple.forEach(function (x) { if (x.kind !== "partie" || x.from === de) { out.push(x); } });
  var rank = function (x) {
    return x.kind === "inclusion" ? (x.depth === "définitoire" ? 0.5 : 0) : x.kind === "equivalence" ? 0 : x.kind === "conjecture" ? 1 : x.kind === "anti" ? 2 : 3;
  };
  return out.map(function (x, i) { return [rank(x), i, x]; }).sort(function (p, q) { return p[0] - q[0] || p[1] - q[1]; }).map(function (p) { return p[2]; });
}
function regleLabel(r) {
  var m = /^theoreme:(.+)$/.exec(r || "");
  if (m) { return "théorème « " + m[1] + " » du modèle de propriétés"; }
  return { projection: "projection (propriété ajoutée à l'ensemble)", exemple: "exemple témoin", composee: "composition d'inclusions", monotonie: "monotonie" }[r] || r;
}
function chipPill(txt, color) { return "<span class='chip' style='background:" + color + ";color:#1f242c;border-color:rgba(0,0,0,.18)'>" + esc(txt) + "</span>"; }
function thmCardHtml(x, hit) {
  var a = nodeById(x.from), b = nodeById(x.to), kx = EDGE_KX[x.kind] || EDGE_KX.inclusion, h = [];
  var def = x.kind === "inclusion" && x.depth === "définitoire";
  h.push("<div class='card thm" + (hit ? " hit" : "") + "' data-eid='" + esc(x.id) + "'>");
  h.push("<div class='chips' style='margin:0 0 6px'>" + chipPill(def ? "Définition" : kx[2], def ? "#ffffff" : kx[3]) + (x.engendree ? "<span class='chip'>déduite</span>" : "") + "</div>");
  h.push("<div class='statement' style='margin:0 0 6px'><b>" + esc(x.theorem || kx[1]) + "</b></div>");
  h.push("<p class='note' style='font-size:14px;margin:0 0 6px'>" + nl(x.from) + " <span class='op'>" + esc(kx[1]) + "</span> " + nl(x.to) + "</p>");
  if (x.statement) { h.push("<div class='statement'>" + esc(x.statement) + "</div>"); }
  var tail = x.kind === "disjoint" ? " = \\varnothing" : "";
  h.push("<div class='rel'>\\(" + ((a && a.property) || esc(labelOf(x.from))) + " \\" + kx[0] + " " + ((b && b.property) || esc(labelOf(x.to))) + tail + "\\)</div>");
  if (x.kind === "anti" && x.counterexample) { h.push("<div class='ce'><b>Contre-exemple.</b> " + esc(x.counterexample) + "</div>"); }
  if (x.strict && x.strictnessExample) { h.push("<div class='ce ok'><b>Inclusion stricte.</b> " + esc(x.strictnessExample) + "</div>"); }
  if (x.kind === "isomorphisme" && x.structure) { h.push("<div class='card'><b>Structure.</b> " + esc(x.structure) + "</div>"); }
  if (x.notes && !provNote(x.notes)) { h.push("<p class='note'>" + esc(x.notes) + "</p>"); }
  if (x.annee !== null && x.annee !== undefined) { h.push("<p class='note'>vers " + dateFmt(x.annee) + "</p>"); }
  // arête de définition A ⊆ B : le fichier .preuve qui définit A (LCI.preuve pour « Lois de composition interne ⊆ Applications »)
  if (def) {
    var pd = ((window.PREUVES && window.PREUVES.preuves) || []).filter(function (p) { return (p.graphe || []).some(function (g) { return g.type === "noeud" && g.id === x.from && g.role === "définit"; }); });
    if (pd.length) {
      h.push("<div class='chips'>" + pd.map(function (p) { return "<button type='button' class='voirpreuve" + (p.verifiee ? " active" : "") + "' data-preuve-id='" + esc(p.id) + "'>Définition formelle de A : " + esc(p.id) + "</button>"; }).join("") + "</div>");
    }
  }
  // preuve formelle (data/preuves/A_B.preuve) : bouton vers l'onglet Preuves
  var fp = ((window.PREUVES && window.PREUVES.preuves) || []).filter(function (p) { return p.arete === x.id; })[0];
  if (fp) {
    h.push("<div class='chips'><button type='button' class='voirpreuve" + (fp.arete_ok ? " active" : "") + "' data-preuve-arete='" + esc(x.id) + "'>" +
      (fp.arete_ok ? "✓ Preuve formelle vérifiée : la voir" : fp.verifiee ? "Preuve formelle vérifiée, en attente de validation : la voir" : "Preuve formelle (non vérifiée) : la voir") + "</button></div>");
  }
  h.push("<details class='preuve'><summary><b>Preuve</b></summary>" + proofHtml(x) + "</details>");
  h.push("</div>");
  return h.join("");
}
// Plus court chemin d'inclusions/équivalences : { n: noeud atteint -> [noeud précédent, arête] } depuis « from » (adj = succ ou pred).
function bfsInc(from, adj) {
  var par = {}, seen = {}, q = [from], i;
  seen[from] = true;
  for (i = 0; i < q.length; i++) {
    (adj[q[i]] || []).forEach(function (s) { if (!seen[s.n]) { seen[s.n] = true; par[s.n] = [q[i], s.e]; q.push(s.n); } });
  }
  return par;
}
function chainHtml(nodes, edges) {
  var h = [nl(nodes[0])];
  for (var i = 0; i < edges.length; i++) {
    h.push("<span class='op'>⊆</span>" + nl(nodes[i + 1]) + " <span class='note' style='display:inline'>(" + elink(edges[i]) + ")</span>");
  }
  return h.join(" ");
}
// Chemin from → … → to (liste de noeuds et d'arêtes) dans le sens des inclusions, ou null.
function incChain(from, to, P) {
  if (from === to) { return null; }
  var par = bfsInc(from, P.succ), ns = [to], es = [], c = to;
  if (!par[to]) { return null; }
  while (c !== from) { es.unshift(par[c][1]); c = par[c][0]; ns.unshift(c); }
  return { nodes: ns, edges: es };
}
// Contre-exemple déduit de « de ⊄ vers » : X ⊄ Y avec X ⊆ … ⊆ de et vers ⊆ … ⊆ Y.
function antiDeduit(de, vers, P) {
  var pre = bfsInc(de, P.pred), suc = bfsInc(vers, P.succ), best = null, bd = 1e9;
  var dist = function (par, n, root) { var d = 0; while (n !== root) { n = par[n][0]; d++; } return d; };
  P.antis.forEach(function (x) {
    if ((x.from !== de && !pre[x.from]) || (x.to !== vers && !suc[x.to])) { return; }
    var d = (x.from === de ? 0 : dist(pre, x.from, de)) + (x.to === vers ? 0 : dist(suc, x.to, vers));
    if (d < bd) { bd = d; best = x; }
  });
  if (!best) { return null; }
  var left = [], right = [], lN = [best.from], rN = [best.to], c = best.from;
  while (c !== de) { left.push(pre[c][1]); c = pre[c][0]; lN.push(c); }
  c = best.to;
  while (c !== vers) { right.unshift(suc[c][1]); c = suc[c][0]; rN.unshift(c); }
  // lN : best.from, …, de (de la source vers « de ») ; rN : vers, …, best.to
  return { anti: best, left: { nodes: lN, edges: left }, right: { nodes: rN, edges: right } };
}
function dirTabHtml(pr, de, vers, hitId) {
  var list = dirEdges(pr, de), h = [], P = pairData(), st = de === pr.A ? pr.sAB : pr.sBA;
  list.forEach(function (x) { h.push(thmCardHtml(x, x.id === hitId)); });
  var direct = list.some(function (x) { return x.kind === "inclusion" || x.kind === "equivalence" || x.kind === "anti"; });
  if (!list.length) {
    h.push("<p class='pempty'>On ne sait pas : le graphe ne dit rien sur " + esc(labelOf(de)) + " ⊆ " + esc(labelOf(vers)) + ".</p>");
  }
  if (!direct) {
    var ch = incChain(de, vers, P);
    if (ch) {
      h.push("<div class='card ded'><b>Déduit par transitivité : " + esc(labelOf(de)) + " ⊆ " + esc(labelOf(vers)) + ".</b><div class='crl'>" + chainHtml(ch.nodes, ch.edges) + "</div></div>");
    } else {
      var ad = antiDeduit(de, vers, P);
      if (ad) {
        var an = ad.anti;
        h.push("<div class='card ded'><b>Contre-exemple déduit : " + esc(labelOf(de)) + " ⊄ " + esc(labelOf(vers)) + ".</b>" +
          "<div class='crl'>" + nl(an.from) + " <span class='op'>⊄</span> " + nl(an.to) + " <span class='note' style='display:inline'>(" + elink(an) + ")</span>" +
          (ad.left.edges.length ? "<br>avec " + chainHtml(ad.left.nodes, ad.left.edges) : "") +
          (ad.right.edges.length ? "<br>et " + chainHtml(ad.right.nodes, ad.right.edges) : "") +
          "<br><span class='note' style='display:inline'>Si " + esc(labelOf(de)) + " ⊆ " + esc(labelOf(vers)) + ", alors " + esc(labelOf(an.from)) + " ⊆ " + esc(labelOf(an.to)) + ", ce qui est faux.</span></div></div>");
      }
    }
  }
  return h.join("");
}
function dirStatut(pr, de) {
  var st = de === pr.A ? pr.sAB : pr.sBA;
  if (st === "def" && !dirEdges(pr, de).length) { st = "unk"; }
  return STATUT[st] ? st : "unk";
}
function edgeHtml(e, keep) {
  var pr = pairOf(e), A = pr.A, B = pr.B, a = nodeById(A), b = nodeById(B);
  if (!keep) { PTAB.e = edgeTabOf(e, pr); }
  var nab = dirEdges(pr, A).length, nba = dirEdges(pr, B).length;
  var tabs = [["ab", "A → B", nab || "", STATUT[dirStatut(pr, A)].c], ["ba", "B → A", nba || "", STATUT[dirStatut(pr, B)].c], ["dA", "Description A"], ["dB", "Description B"]];
  var cur = activeTab("e", tabs), h = [];
  h.push("<div class='ebar'><b>A</b> = " + nl(A) + " <span class='sep'>·</span> <b>B</b> = " + nl(B) + "</div>");
  h.push("<span data-sel='e:" + esc(e.id) + "' hidden></span>");
  h.push(tabsHtml("e", tabs));
  h.push("<div class='body'>");
  if (cur === "dA" || cur === "dB") {
    var n = cur === "dA" ? a : b;
    h.push(n ? nodeDescHtml(n) : "<p class='pempty'>Fiche introuvable.</p>");
  } else if (cur === "ba") {
    h.push(dirTabHtml(pr, B, A, e.id));
  } else {
    h.push(dirTabHtml(pr, A, B, e.id));
  }
  h.push("</div>");
  return h.join("");
}

function defaultPanel() {
  var h = [];
  var kinds = [["#52c98f", "", "Inclusion", "moitié verte : A ⊆ B démontré (deux moitiés vertes = équivalence A = B)"],
    ["#ffffff", "", "Définition", "flèche blanche : inclusion immédiate, propriété ajoutée (S#P ⊆ S) ; elle n'apparaît qu'au clic sur l'ensemble (ou case « définition » de la légende)"],
    ["#f2c14e", "", "Conjecture", "moitié jaune : A ⊆ B attendu, ni prouvé ni réfuté"],
    ["#ee5c85", "", "Contre-exemple", "moitié rouge : A ⊄ B, avec un exemple explicite"],
    ["#5aa9e6", "", "On ne sait pas", "moitié bleue : l'inclusion dans ce sens n'est pas renseignée"],
    ["#f29a4e", "", "Partie de", "flèche orange : tout élément de A est une partie de B"],
    ["#b07cf0", "dotted", "Isomorphisme", "pointillé violet : A ≃ B"], ["#d9487a", "", "Disjoints", "A ∩ B = ∅"]];
  h.push("<div class='home'><div class='hhead'><div class='hmark'>⊆</div><div><h2>Graphe des théorèmes</h2><div class='hsub'>Un cercle est un ensemble, une arête est un théorème.</div></div></div>");
  h.push("<div class='hgrid2'>");
  h.push("<div class='hcard'><div class='hct'>Cercle</div>Une collection nommée : un <b>ensemble</b>, ou une <b>classe propre</b> quand elle est trop grande pour en être un. Sa taille reflète le nombre de sous-ensembles qu'il contient.</div>");
  h.push("<div class='hcard'><div class='hct'>Arête</div>Un théorème <b>A ⊆ B</b>. Une flèche regroupe les deux sens d'une paire : une moitié par sens. Chaque arête a sa fiche : énoncé, ensembles reliés, preuve, date de découverte et lien Mathlib quand il existe.</div>");
  h.push("<div class='hcard'><div class='hct'>Point</div>Un <b>exemple</b> : un élément (un objet précis, comme Γ ou π), pas un ensemble. Il est placé près des plus petits ensembles qui le contiennent, auxquels des liens fins le relient (vert : appartient, rouge pointillé : n'appartient pas, bleu : unique élément, jaune pointillé : conjecturé).</div>");
  h.push("</div>");
  h.push("<h3>Types d'arêtes</h3><div class='hkinds'>");
  kinds.forEach(function (k) {
    h.push("<div class='hk'><span class='hline' style='border-top-color:" + k[0] + ";border-top-style:" + (k[1] || "solid") + (k[0] === "#ffffff" ? ";box-shadow:0 0 0 1px #c9d0da" : "") + "'></span><span><b>" + k[2] + "</b><span class='hkd'>" + k[3] + "</span></span></div>");
  });
  h.push("</div>");
  h.push("<h3>Couleur des cercles</h3><div class='hmodes'><span><b>Domaine</b> une couleur par thématique</span><span><b>Dénombrabilité</b> fini, dénombrable, continu, au-delà</span><span><b>Date du théorème</b> couleur des arêtes par siècle</span></div>");
  h.push("<h3>Domaines</h3><div class='chips'>");
  Object.keys(DOMAIN_STYLE).forEach(function (d) { var ds = DOMAIN_STYLE[d]; h.push("<span class='chip' style='background:" + ds.bg + "; border-color:" + ds.border + "; color:#2e2a33'>" + (DOMAIN_SYMBOL[d] || "·") + " " + esc(d) + "</span>"); });
  h.push("</div>");
  h.push("<h3>Pour commencer</h3><ul class='htips'><li>Cliquez sur un cercle ou une arête pour ouvrir sa fiche.</li><li>La recherche en haut trouve un ensemble ou un théorème par son nom.</li><li>Le bouton <b>Contexte</b> ajoute des objets (une matrice, un groupe fini…) et leurs théorèmes.</li><li>La légende, à droite du graphe, explique les flèches bicolores et choisit les types d'arêtes affichés ; le filtre choisit les domaines ; la case <b>Exemples</b>, en haut, masque ou affiche les points.</li></ul>");
  h.push("</div>");
  return h.join("");
}

function applyVisibility() {
  var q = document.getElementById("search").value.trim().toLowerCase();
  cy.batch(function () {
    var hitE = {}, keepN = {};
    if (q !== "") {
      cy.edges().forEach(function (e) {
        if (e.hasClass("ctxedge")) { return; }
        var ed = e.data();
        if (((ed.theorem || "") + " " + (ed.statement || "")).toLowerCase().indexOf(q) >= 0) {
          hitE[e.id()] = true; keepN[e.source().id()] = true; keepN[e.target().id()] = true;
        }
      });
    }
    if (q !== "") {
      DEF.units.forEach(function (u) {
        if (DEF.inCy[u.id]) { return; }
        u.els.forEach(function (el) {
          if (((el.data.theorem || "") + " " + (el.data.statement || "")).toLowerCase().indexOf(q) >= 0) { keepN[el.data.from] = true; keepN[el.data.to] = true; }
        });
      });
    }
    cy.nodes().forEach(function (n) {
      if (n.hasClass("ctxobj")) { return; }
      var nd = n.data();
      var okQ = q === "" || keepN[n.id()] || ((nd.label + " " + nd.description + " " + (nd.notes || "") + " " + (nd.example || "")).toLowerCase().indexOf(q) >= 0);
      n.toggleClass("faded", !okQ);
    });
    cy.edges().forEach(function (e) {
      if (e.hasClass("ctxedge")) { return; }
      var epVisible = (!e.source().hasClass("faded")) && (!e.target().hasClass("faded"));
      e.toggleClass("faded", !epVisible && !hitE[e.id()]);
      e.toggleClass("ehit", !!hitE[e.id()]);
    });
  });
}

function clearFocus() {
  if (!PREVIEWING) { COMMIT.focus = null; cancelReveal(); }
  cy.elements().removeClass("dim");
  antiVis(null);
}
// Arêtes de contre-exemple (non-inclusion) : trop nombreuses pour être toutes dessinées. Elles restent dans les fiches ;
// sur le graphe, seules apparaissent celles qui touchent le nœud sélectionné (clic).
function antiVis(id) {
  if (!cy) { return; }
  cy.batch(function () {
    cy.edges().forEach(function (e) {
      if (e.data("kind") !== "anti" || e.hasClass("exedge") || e.hasClass("ctxedge")) { return; }
      e.toggleClass("antihid", !(id && (e.source().id() === id || e.target().id() === id)));
    });
  });
}

// Relation « sous-ensemble de » du focus, sur les données (donc aussi les arêtes définitoires, absentes de cy) :
// FOC.preds[x] = ensembles qui entrent dans x par inclusion, équivalence (dans les deux sens) ou lien orange « partie de ».
var FOC = { key: "", preds: {} };
function focusPreds() {
  var key = GRAPH.nodes.length + ":" + GRAPH.edges.length;
  if (FOC.key === key) { return FOC.preds; }
  var preds = {};
  GRAPH.edges.forEach(function (e) {
    if (e.kind !== "inclusion" && e.kind !== "equivalence" && e.kind !== "partie") { return; }
    (preds[e.to] = preds[e.to] || []).push(e.from);
    if (e.kind === "equivalence") { (preds[e.from] = preds[e.from] || []).push(e.to); }
  });
  FOC = { key: key, preds: preds };
  return preds;
}
// Distance (en inclusions) de chaque sous-ensemble à l'ensemble cliqué.
function focusDist(id) {
  var preds = focusPreds(), dist = {}, q = [id], i;
  dist[id] = 0;
  for (i = 0; i < q.length; i++) {
    (preds[q[i]] || []).forEach(function (p) { if (dist[p] === undefined) { dist[p] = dist[q[i]] + 1; q.push(p); } });
  }
  return dist;
}

// ---------- Animation : les flèches définitoires apparaissent du nœud cliqué vers ses sous-ensembles ----------
// Plan : niveau 0 = flèches adjacentes au nœud (entrantes et sortantes), puis niveau k = flèches entre sous-ensembles dont
// l'extrémité la plus lointaine est à k inclusions du nœud. Chaque vague est ajoutée à cy en un seul batch.
var REVEAL_MAX_LEVELS = 25, REVEAL_MAX_EDGES = 1500, REVEAL_DELAY = 60;
function planReveal(id, dist) {
  var lit = {}, ids = {}, by = {}, lv = [];
  DEF.units.forEach(function (u) {
    var level;
    if (u.a === id || u.b === id) {
      level = 0;
      [u.a, u.b].forEach(function (x) { if (dist[x] === undefined) { lit[x] = true; } });
    } else if (dist[u.a] !== undefined && dist[u.b] !== undefined) { level = Math.max(dist[u.a], dist[u.b]); }
    else { return; }
    u.ids.forEach(function (e) { ids[e] = true; });
    (by[level] = by[level] || []).push(u);
  });
  Object.keys(by).map(Number).sort(function (x, y) { return x - y; }).forEach(function (k) { lv.push(by[k]); });
  return { node: id, lit: lit, ids: ids, levels: lv };
}
function cloneEl(el, extra) { return { group: "edges", classes: (el.classes ? el.classes + " " : "") + extra, data: Object.assign({}, el.data) }; }
// Ajoute des flèches définitoires à cy (celles qui n'y sont pas déjà) ; anim : elles naissent transparentes puis se précisent.
function addUnits(units, anim) {
  if (!cy) { return cy && cy.collection(); }
  var els = [], todo = [];
  units.forEach(function (u) {
    if (DEF.inCy[u.id]) { return; }
    DEF.inCy[u.id] = true; todo.push(u);
    u.els.forEach(function (el) { els.push(cloneEl(el, "ndef" + (anim ? " born" : ""))); });
  });
  if (!els.length) { return cy.collection(); }
  var added;
  cy.batch(function () {
    added = cy.add(els);
    decorateEdges(added);
    if (PREVIEW_ON) { added.addClass("dim"); }
  });
  if (anim) { setTimeout(function () { if (cy) { added.removeClass("born"); } }, 24); }
  return added;
}
function removeUnits(units) {
  var ids = [];
  units.forEach(function (u) { if (DEF.inCy[u.id]) { delete DEF.inCy[u.id]; u.ids.forEach(function (i) { ids.push(i); }); } });
  if (!ids.length || !cy) { return; }
  cy.batch(function () { ids.forEach(function (i) { var e = cy.getElementById(i); if (e.length) { e.remove(); } }); });
}
// Les nouvelles flèches suivent l'état du graphe : domaines filtrés, recherche, mode « date ».
function decorateEdges(eles) {
  var q = document.getElementById("search").value.trim().toLowerCase();
  eles.forEach(function (e) {
    var s = e.source(), t = e.target();
    e.toggleClass("filtered", s.hasClass("filtered") || t.hasClass("filtered"));
    if (prouveOn() && !e.hasClass("ctxedge")) { e.toggleClass("nonprouve", !areteProuve(e.id(), e.data("autres"))); }
    e.toggleClass("faded", q !== "" && (s.hasClass("faded") || t.hasClass("faded")));
    if (COLOR_MODE === "date") {
      var c = dateColor(e.data("annee"));
      e.style({ "line-color": c, "target-arrow-color": c, "source-arrow-color": c, "line-gradient-stop-colors": c + " " + c + " " + c + " " + c });
    }
  });
}
function pulseNodes(ids) {
  var ns = cy.collection();
  ids.forEach(function (i) { var n = cy.getElementById(i); if (n.length) { ns = ns.union(n); } });
  if (!ns.length) { return; }
  ns.addClass("nw");
  setTimeout(function () { ns.addClass("nwon"); }, 24);
  setTimeout(function () { ns.removeClass("nwon"); }, 380);
  setTimeout(function () { ns.removeClass("nw"); }, 900);
}
function cancelReveal() {
  DEF.token++; clearTimeout(DEF.timer); DEF.rv = null;
  if (!cy) { return; }
  cy.nodes(".nw, .nwon").removeClass("nw nwon");
  if (DEF.all) { return; }
  removeUnits(DEF.units.filter(function (u) { return DEF.inCy[u.id]; }));
}
// Lance l'animation pour le plan rv : retire les flèches d'un focus précédent, ajoute les nouvelles par vagues.
function runReveal(rv) {
  DEF.token++; clearTimeout(DEF.timer);
  var tok = DEF.token;
  cy.nodes(".nw, .nwon").removeClass("nw nwon");
  if (DEF.all) { return; }
  var keepId = {};
  rv.levels.forEach(function (l) { l.forEach(function (u) { keepId[u.id] = true; }); });
  removeUnits(DEF.units.filter(function (u) { return DEF.inCy[u.id] && !keepId[u.id]; }));
  var levels = rv.levels.map(function (l) { return l.filter(function (u) { return !DEF.inCy[u.id]; }); }).filter(function (l) { return l.length; });
  var i = 0, total = 0, seen = {};
  function step() {
    if (tok !== DEF.token || !cy) { return; }
    var wave = [], last = false;
    if (i >= REVEAL_MAX_LEVELS - 1 || total >= REVEAL_MAX_EDGES) { levels.slice(i).forEach(function (l) { wave = wave.concat(l); }); i = levels.length; last = true; }
    else { wave = levels[i++]; total += wave.length; }
    var pn = [];
    wave.forEach(function (u) { [u.a, u.b].forEach(function (x) { if (!seen[x]) { seen[x] = true; pn.push(x); } }); });
    addUnits(wave, !last);
    if (!last) { pulseNodes(pn); }
    if (i < levels.length) { DEF.timer = setTimeout(step, REVEAL_DELAY); }
  }
  if (levels.length) { pulseNodes([rv.node]); step(); }
}
// Case « définition » de la légende : toutes les flèches définitoires pures en permanence.
function setDefAll(on) {
  DEF.all = !!on;
  if (!cy) { return; }
  if (DEF.all) {
    DEF.token++; clearTimeout(DEF.timer);
    cy.nodes(".nw, .nwon").removeClass("nw nwon");
    addUnits(DEF.units.filter(function (u) { return !DEF.inCy[u.id]; }), false);
  } else {
    var rv = DEF.rv;
    removeUnits(DEF.units.filter(function (u) { return DEF.inCy[u.id] && !(rv && rv.ids[u.id]); }));
    if (rv && COMMIT.focus && cy.getElementById(COMMIT.focus).length) { focusSubsets(cy.getElementById(COMMIT.focus)); }
  }
}
// Ajoute à cy l'arête définitoire d'identifiant id si elle n'y est pas (lien #e=…, recherche, liste des théorèmes d'un nœud…).
function ensureEdge(id) {
  if (!cy) { return false; }
  if (cy.getElementById(id).length) { return true; }
  var u = DEF.byEdge[id];
  if (!u) { return false; }
  addUnits([u], false);
  return cy.getElementById(id).length > 0;
}
window.ensureEdge = ensureEdge;
function edgeEnds(id) {
  var e = cy && cy.getElementById(id);
  if (e && e.length) { return [e.data("from"), e.data("to")]; }
  var x = DEF_EDGE[id];
  return x ? [x.from, x.to] : [];
}
window.edgeDataById = function (id) { return ensureEdge(id) ? cy.getElementById(id).data() : null; };

// Clic sur un ensemble : lui-même et tous ses sous-ensembles (chemins d'inclusions, d'équivalences ou de liens orange « partie de »
// arrivant sur lui) restent éclairés, tout le reste s'assombrit. Au clic (pas au survol), les flèches définitoires pures
// adjacentes, puis celles de ses sous-ensembles, apparaissent par vagues.
// ---------- Exploration : quels ensembles restent éclairés autour du nœud cliqué (2D et 3D) ----------
// Plusieurs modes peuvent être cochés à la fois (liste « Exploration » de l'en-tête) ; on éclaire la réunion.
// POUR AJOUTER UN MODE : une entrée dans EXPLO_MODES, rien d'autre (la liste, la 2D et la 3D la prennent toutes seules).
//   id       identifiant court (mémorisé dans le navigateur)
//   nom      libellé dans la liste
//   noeuds   function (id) -> { idNoeud: valeur } : les ensembles éclairés (la valeur est libre : distance, rang…)
//   arete    function (a, b, kind, N, id) -> true si l'arête a—b (de type kind) est éclairée ; N = résultat de noeuds(id)
function estInclusion(k) { return k === "inclusion" || k === "equivalence" || k === "partie"; }
function voisinsPar(filtre, sens) {   // index { nœud: [voisins] } calculé une fois par version du graphe
  var v = {};
  GRAPH.edges.forEach(function (e) {
    if (!filtre(e)) { return; }
    if (sens !== "bas") { (v[e.from] = v[e.from] || []).push(e.to); }
    if (sens !== "haut" || e.kind === "equivalence") { (v[e.to] = v[e.to] || []).push(e.from); }
  });
  return v;
}
var EXPLO_INDEX = { key: "" };
function exploIndex(nom, fab) {
  var key = GRAPH.nodes.length + ":" + GRAPH.edges.length;
  if (EXPLO_INDEX.key !== key) { EXPLO_INDEX = { key: key }; }
  return EXPLO_INDEX[nom] || (EXPLO_INDEX[nom] = fab());
}
function parcours(id, v, max) {   // distances depuis id dans l'index v (max : profondeur, illimitée si absent)
  var dist = {}, q = [id], i; dist[id] = 0;
  for (i = 0; i < q.length; i++) {
    if (max !== undefined && dist[q[i]] >= max) { continue; }
    (v[q[i]] || []).forEach(function (p) { if (dist[p] === undefined) { dist[p] = dist[q[i]] + 1; q.push(p); } });
  }
  return dist;
}
var EXPLO_MODES = [
  { id: "sous", nom: "sous-ensembles",
    noeuds: function (id) { return focusDist(id); },
    arete: function (a, b, k, N) { return estInclusion(k) && N[a] !== undefined && N[b] !== undefined; } },
  { id: "sur", nom: "sur-ensembles",
    noeuds: function (id) { return parcours(id, exploIndex("haut", function () { return voisinsPar(function (e) { return estInclusion(e.kind); }, "haut"); })); },
    arete: function (a, b, k, N) { return estInclusion(k) && N[a] !== undefined && N[b] !== undefined; } },
  { id: "adj", nom: "adjacents",
    noeuds: function (id) { return parcours(id, exploIndex("tous", function () { return voisinsPar(function () { return true; }); }), 1); },
    arete: function (a, b, k, N, id) { return a === id || b === id; } },
  { id: "adj2", nom: "deux fois adjacents",
    noeuds: function (id) { return parcours(id, exploIndex("tous", function () { return voisinsPar(function () { return true; }); }), 2); },
    arete: function (a, b, k, N, id) { return a === id || b === id || (N[a] === 1 && N[b] !== undefined) || (N[b] === 1 && N[a] !== undefined); } },
  { id: "crumb", nom: "fil d'Ariane",
    noeuds: function (id) { var N = {}; crumbPath(id).forEach(function (c, i) { N[c] = i; }); N[id] = N[id] === undefined ? 0 : N[id]; return N; },
    arete: function (a, b, k, N) { return N[a] !== undefined && N[b] !== undefined && Math.abs(N[a] - N[b]) === 1; } }
];
var EXPLO = (function () {
  try { var v = JSON.parse(localStorage.getItem("exploration")); if (Array.isArray(v)) { return v.filter(function (m) { return EXPLO_MODES.some(function (x) { return x.id === m; }); }); } } catch (e) {}
  return ["sous"];
})();
function explo(m) { return EXPLO.indexOf(m) >= 0; }
// Résultat commun à la 2D et à la 3D : { noeuds: {id: true}, arete(a, b, kind), parMode: {mode: N} }
window.exploration = function (id) {
  var noeuds = {}, parMode = {}, actifs = EXPLO_MODES.filter(function (m) { return explo(m.id); });
  noeuds[id] = true;
  actifs.forEach(function (m) { var N = m.noeuds(id); parMode[m.id] = N; for (var n in N) { noeuds[n] = true; } });
  return { noeuds: noeuds, parMode: parMode,
    arete: function (a, b, k) { return actifs.some(function (m) { return m.arete(a, b, k, parMode[m.id], id); }); } };
};
function focusSubsets(node) {
  if (node.hasClass("exemple")) { focusExemple(node); return; }
  if (!PREVIEWING) { COMMIT.focus = node.id(); }
  var id = node.id(), X = window.exploration(id), keep = X.noeuds, dist = X.parMode.sous || null, ctxKeep = {};
  if (dist && cy.edges(".ctxedge").length) {   // objets de contexte (2D seulement) : sous-ensembles par les arêtes de contexte
    var pile = [node];
    while (pile.length) {
      var x = pile.pop();
      x.incomers("edge.ctxedge").forEach(function (e) {
        if (!estInclusion(e.data("kind"))) { return; }
        var s = e.source();
        if (!keep[s.id()]) { keep[s.id()] = true; ctxKeep[s.id()] = true; pile.push(s); }
      });
    }
  }
  var rv = null;
  if (dist) {
    if (!PREVIEWING) { rv = planReveal(id, dist); DEF.rv = rv; }
    else if (DEF.rv && DEF.rv.node === id) { rv = DEF.rv; }
  } else if (!PREVIEWING) { cancelReveal(); DEF.rv = null; }
  cy.batch(function () {
    cy.nodes().forEach(function (n) {
      // un exemple reste éclairé quand l'un des ensembles qu'il relie l'est
      var on = keep[n.id()] || (rv && rv.lit[n.id()]) || (n.hasClass("exemple") && n.neighborhood("node").some(function (m) { return keep[m.id()]; }));
      n.toggleClass("dim", !on);
    });
    cy.edges().forEach(function (e) {
      var k = e.data("kind"), a = e.source().id(), b = e.target().id();
      var on = X.arete(a, b, k) || (estInclusion(k) && ctxKeep[a] && keep[b]);
      if (k === "anti" && !PREVIEWING && (a === id || b === id)) { on = true; }
      if (rv && rv.ids[e.id()]) { on = true; }
      if (e.hasClass("exedge")) { on = !e.source().hasClass("dim") && keep[b] !== undefined; }
      e.toggleClass("dim", !on);
    });
  });
  if (!PREVIEWING) { antiVis(id); }
  if (rv && !PREVIEWING) { runReveal(rv); }
}
// Liste « Exploration » de l'en-tête : cases à cocher, plusieurs modes à la fois.
(function () {
  var btn = document.getElementById("explobtn"), menu = document.getElementById("explomenu");
  if (!btn || !menu) { return; }
  function libelle() {
    var noms = EXPLO_MODES.filter(function (m) { return explo(m.id); }).map(function (m) { return m.nom; });
    btn.textContent = "Exploration : " + (noms.length ? noms.join(" + ") : "aucune") + " ▾";
  }
  menu.innerHTML = EXPLO_MODES.map(function (m) {
    return "<label><input type='checkbox' data-explo='" + m.id + "'" + (explo(m.id) ? " checked" : "") + "/> " + m.nom + "</label>";
  }).join("");
  libelle();
  btn.addEventListener("click", function (ev) { ev.stopPropagation(); menu.hidden = !menu.hidden; });
  menu.addEventListener("click", function (ev) { ev.stopPropagation(); });
  menu.addEventListener("change", function () {
    EXPLO = Array.prototype.filter.call(menu.querySelectorAll("input[data-explo]"), function (i) { return i.checked; }).map(function (i) { return i.getAttribute("data-explo"); });
    try { localStorage.setItem("exploration", JSON.stringify(EXPLO)); } catch (e) {}
    libelle();
    if (window.__hover3d && window.__hover3d.active()) { window.__hover3d.reexplore(); }
    else if (cy && typeof cy.getElementById === "function" && COMMIT.focus && cy.getElementById(COMMIT.focus).length) { focusSubsets(cy.getElementById(COMMIT.focus)); }
  });
  document.addEventListener("click", function () { menu.hidden = true; });
})();

var NAV_SILENT = false;
function markNav(k, id) {
  if (NAV_SILENT) { return; }
  var h = "#" + k + "=" + encodeURIComponent(id);
  if (location.hash !== h) { try { history.pushState(null, "", h); } catch (e) {} }
}
function clearNav() { if (location.hash) { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} } }
function applyHash() {
  var m = /^#([nepf])=(.+)$/.exec(location.hash);
  if (!m) { return false; }
  var id = decodeURIComponent(m[2]);
  NAV_SILENT = true;
  try { if (m[1] === "n") { window.goToNode(id); } else if (m[1] === "p") { window.goToProp(id); } else if (m[1] === "f") { window.goToFormula(id); } else { window.goToEdge(id); } } finally { NAV_SILENT = false; }
  return true;
}
window.clearSelection = function () { showPanel(defaultPanel()); hideFormulas(); if (!CTX_MODE) { clearFocus(); } clearNav(); };
window.addEventListener("popstate", function () {
  if (!applyHash()) { NAV_SILENT = true; try { window.clearSelection(); } finally { NAV_SILENT = false; } }
});
function goToNode2d(id) {
  sortirProuve("n", id);
  if (EX.byId[id] && EX.byId[id].noeud) { id = EX.byId[id].noeud; }   // « L'ensemble ℕ » : c'est le nœud ℕ
  var c = cy.getElementById(id);
  if (!c || !c.length) { return; }
  markNav("n", id);
  if (c.hasClass("exemple")) {
    if (!EX.on) { setExemplesOn(true); }
    showExemple(c);
    cy.animate({ center: { eles: c }, zoom: Math.max(cy.zoom(), 1.2), duration: 400 });
    return;
  }
  if (c.hidden && c.hidden()) { return; }
  showPanel(nodeHtml(c.data())); hideFormulas();
  if (!CTX_MODE) { focusSubsets(c); }
  cy.animate({ center: { eles: c }, duration: 400 });
}
window.goToNode = function (id) { goToNode2d(id); };
document.addEventListener("click", function (ev) {
  var a = ev.target.closest && ev.target.closest("a.nlink");
  if (a) { ev.preventDefault(); window.goToNode(a.getAttribute("data-nid")); }
});
function goToEdge2d(id) {
  sortirProuve("e", id);
  var c = cy.getElementById(id);
  if (!c || !c.length) { return; }
  markNav("e", id);
  if (c.hasClass("exedge") && !EX.on) { setExemplesOn(true); }
  showPanel(c.hasClass("exedge") ? relHtml(c.data()) : edgeHtml(c.data())); hideFormulas();
  if (!CTX_MODE) { focusSubsets(c.source()); }
  cy.animate({ fit: { eles: c.source().union(c.target()), padding: 120 }, duration: 400 });
}
function ctxEdgeById(id) {
  var r = null;
  ((CONTEXTES && CONTEXTES.contexts) || []).forEach(function (c) { (c.edges || []).forEach(function (e) { if (e.id === id) { r = e; } }); });
  return r;
}
window.goToEdge = function (id) {
  if (cy && ensureEdge(id)) { goToEdge2d(id); return; }
  var e = ctxEdgeById(id) || (GRAPH.edges.filter(function (x) { return x.id === id; })[0]);
  if (e) { markNav("e", id); showPanel(edgeHtml(ctxEdgeData(e))); hideFormulas(); }
};
document.addEventListener("click", function (ev) {
  var vo = ev.target.closest && ev.target.closest("[data-preuve-ouvrir]");
  if (vo) { ouvrirPreuveDe(vo.getAttribute("data-preuve-ouvrir") || null, vo.getAttribute("data-preuve-titre") || ""); return; }
  var vi = ev.target.closest && ev.target.closest("[data-preuve-id]");
  if (vi) { if (window.ouvrirPreuveId) { window.ouvrirPreuveId(vi.getAttribute("data-preuve-id")); } return; }
  var vp = ev.target.closest && ev.target.closest("[data-preuve-arete]");
  if (vp) { if (window.ouvrirPreuve) { window.ouvrirPreuve(vp.getAttribute("data-preuve-arete")); } return; }
  var t = ev.target.closest && ev.target.closest("#panel .ptab");
  if (t) {
    var bar = t.parentNode, k = bar.getAttribute("data-k"), m = /^(n|e|r|x):(.*)$/.exec((document.querySelector("#panel [data-sel]") || { getAttribute: function () { return ""; } }).getAttribute("data-sel") || "");
    PTAB[k] = t.getAttribute("data-tab");
    if (!m) { return; }
    var wasPrev = PREVIEWING; PREVIEWING = false;
    if (m[1] === "n") { var n = nodeById(m[2]); if (n) { showPanel(nodeHtml(n)); } }
    else if (m[1] === "r") { var rc = cy.getElementById(m[2]); if (rc.length) { showPanel(relHtml(rc.data())); } }
    else if (m[1] === "x") { showPanel(exempleHtml(m[2])); }
    else { var e = ctxEdgeById(m[2]) || GRAPH.edges.filter(function (x) { return x.id === m[2]; })[0]; if (e) { showPanel(edgeHtml(ctxEdgeData(e), true)); } }
    PREVIEWING = wasPrev;
    return;
  }
  var cr = ev.target.closest && ev.target.closest("#panel .cxrow");
  var cn = ev.target.closest && ev.target.closest("[data-ctxnode]");
  if (cn) { window.toggleNodeContext(cn.getAttribute("data-ctxnode")); return; }
  if (cr && cr.getAttribute("data-cx")) { window.addToContext(cr.getAttribute("data-cx"), cr.getAttribute("data-nid")); return; }
  if (cr && cr.getAttribute("data-go")) {
    var go = cr.getAttribute("data-go"), gid = cr.getAttribute("data-id");
    if (go === "n") { window.goToNode(gid); } else if (go === "e") { window.goToEdge(gid); } else if (go === "p") { window.goToProp(gid); } else if (go === "f") { window.goToFormula(gid); }
    return;
  }
  var l = ev.target.closest && ev.target.closest("a.elink");
  if (l) { ev.preventDefault(); window.goToEdge(l.getAttribute("data-eid")); }
});

document.addEventListener("input", function (ev) {
  var q = ev.target.closest && ev.target.closest("#panel .cxq"); if (!q) { return; }
  var toks = fold(q.value).split(/\s+/).filter(Boolean);
  document.querySelectorAll("#panel .cxrow").forEach(function (r) {
    var f = r.getAttribute("data-f");
    r.style.display = toks.every(function (t) { return f.indexOf(t) >= 0; }) ? "" : "none";
  });
});

// ---- Fenêtre de recherche (à gauche) : étiquette + titre, clic = redirection ----
function fold(s) { return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
var SEARCH_TAGS = { definition: ["DÉFINITION", "#6b7686"], theoreme: ["THÉORÈME", "#2f9a6a"], anti: ["CONTRE-EXEMPLE", "#d23d6c"], conjecture: ["CONJECTURE", "#b98a12"],
  exemple: ["EXEMPLE", "#2f9a6a"], equivalence: ["ÉQUIVALENCE", "#2f7fc0"], partie: ["PARTIE DE", "#d9731a"], disjoint: ["DISJOINTS", "#a8325c"], isomorphisme: ["ISOMORPHISME", "#7a4cc0"], ensemble: ["ENSEMBLE", "#4a5565"] };
function edgeTagKey(e) { return e.kind === "inclusion" ? (e.depth === "définitoire" ? "definition" : "theoreme") : e.kind; }
function edgeTitle(e) {
  var t = e.theorem || "";
  if (e.depth === "définitoire" || !t || /^Définition/i.test(t) || t.length < 4) { return labelOf(e.from) + (e.kind === "anti" ? " ⊄ " : " ⊂ ") + labelOf(e.to); }
  return t;
}
var SEARCH_HITS = [], SEARCH_SEL = 0;
function searchHits(q) {
  var toks = fold(q).split(/\s+/).filter(Boolean), out = [];
  if (!toks.length) { return out; }
  function all(txt) { for (var i = 0; i < toks.length; i++) { if (txt.indexOf(toks[i]) < 0) { return false; } } return true; }
  GRAPH.nodes.forEach(function (n) {
    var lab = fold(n.label);
    if (all(lab)) { out.push({ t: "n", id: n.id, domain: n.domain, tag: "ensemble", title: n.label, score: (lab.indexOf(toks[0]) === 0 ? 0 : 1) + lab.length / 1000 }); }
  });
  if (EX.on) {
    EX.list.forEach(function (x) {
      var lab = fold(x.label + " " + (x.anciens_ids || []).join(" "));
      if (all(lab)) { out.push({ t: "x", id: x.id, domain: (nodeById(x.base) || {}).domain, tag: "exemple", title: x.label, score: (lab.indexOf(toks[0]) === 0 ? 0 : 1) + lab.length / 1000 }); }
    });
  }
  GRAPH.edges.forEach(function (e) {
    var title = edgeTitle(e), hay = fold((e.theorem || "") + " " + title);
    if (all(hay)) { out.push({ t: "e", id: e.id, domain: e.domain, tag: edgeTagKey(e), title: title, score: 2 + (hay.indexOf(toks[0]) === 0 ? 0 : 1) + hay.length / 1000 }); }
  });
  out.sort(function (a, b) { return a.score - b.score; });
  return out;
}
function closeSearch() { document.getElementById("spanel").classList.remove("open"); }
function renderSearch() {
  var q = document.getElementById("search").value.trim(), el = document.getElementById("spanel");
  if (!q) { closeSearch(); SEARCH_HITS = []; return; }
  var hits = searchHits(q); SEARCH_HITS = hits;
  var shown = hits.slice(0, 80), h = ["<div class='sh'><span>" + hits.length + " résultat" + (hits.length > 1 ? "s" : "") + (hits.length > 80 ? " (80 premiers)" : "") + "</span><button type='button' id='sclose' title='Fermer'>✕</button></div>"];
  if (!shown.length) { h.push("<div class='sempty'>Aucun résultat.</div>"); }
  shown.forEach(function (r, i) {
    var tg = SEARCH_TAGS[r.tag] || SEARCH_TAGS.ensemble, ds = domainStyle(r.domain), sym = DOMAIN_SYMBOL[r.domain] || "·";
    h.push("<div class='sr" + (i === 0 ? " sel" : "") + "' data-i='" + i + "' title='" + tg[0] + "'><span class='ssym' style='background:" + ds.bg + "'>" + sym + "</span><span class='stit'>" + esc(r.title) + "</span></div>");
  });
  el.innerHTML = h.join(""); el.scrollTop = 0; el.classList.add("open"); SEARCH_SEL = 0;
}
function pickResult(i) {
  var r = SEARCH_HITS[i]; if (!r) { return; }
  closeSearch(); highlightIds([]);
  var sb = document.getElementById("search"); sb.value = ""; sb.blur();
  applyVisibility();
  if (r.t === "n" || r.t === "x") { window.goToNode(r.id); } else { window.goToEdge(r.id); }
}
document.getElementById("spanel").addEventListener("click", function (ev) {
  if (ev.target.closest("#sclose")) { closeSearch(); return; }
  var row = ev.target.closest(".sr"); if (row) { pickResult(+row.getAttribute("data-i")); }
});
document.getElementById("search").addEventListener("input", renderSearch);
document.getElementById("search").addEventListener("focus", function () { if (this.value.trim()) { renderSearch(); } });
function setSel(i) {
  var rows = document.querySelectorAll("#spanel .sr"); if (!rows.length) { return; }
  SEARCH_SEL = Math.max(0, Math.min(rows.length - 1, i));
  rows.forEach(function (r, k) { r.classList.toggle("sel", k === SEARCH_SEL); });
  rows[SEARCH_SEL].scrollIntoView({ block: "nearest" });
  hoverResult(SEARCH_SEL);
}
document.getElementById("search").addEventListener("keydown", function (ev) {
  if (ev.key === "Enter") { ev.preventDefault(); pickResult(SEARCH_SEL); }
  else if (ev.key === "ArrowDown") { ev.preventDefault(); setSel(SEARCH_SEL + 1); }
  else if (ev.key === "ArrowUp") { ev.preventDefault(); setSel(SEARCH_SEL - 1); }
});
document.addEventListener("keydown", function (ev) {
  var t = ev.target, typing = t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
  if (ev.key === "/" && !typing && !ev.ctrlKey && !ev.metaKey) { ev.preventDefault(); var sb = document.getElementById("search"); sb.focus(); sb.select(); }
  else if (ev.key === "Escape") {
    var open = document.getElementById("spanel").classList.contains("open");
    if (open) { closeSearch(); highlightIds([]); }
    else if (typing) { t.blur(); }
    else { window.clearSelection(); }
  }
});
// ---- Mise en évidence au survol (liens de la fiche, résultats de recherche) ----
function highlightIds(ids) {
  if (window.__hover3d && window.__hover3d.active()) { window.__hover3d.set(ids); }
  if (cy) { cy.batch(function () { cy.nodes(".hl").removeClass("hl"); ids.forEach(function (i) { var c = cy.getElementById(i); if (c.length) { c.addClass("hl"); } }); }); }
}
function idsOfResult(r) {
  if (!r) { return []; }
  if (r.t === "n" || r.t === "x") { return [r.id]; }
  return edgeEnds(r.id);
}
function hoverResult(i) { highlightIds(idsOfResult(SEARCH_HITS[i])); }
document.addEventListener("mouseover", function (ev) {
  var a = ev.target.closest && ev.target.closest("a.nlink"), r = ev.target.closest && ev.target.closest("#spanel .sr");
  if (a) { highlightIds([a.getAttribute("data-nid")]); }
  else if (r) { var rows = document.querySelectorAll("#spanel .sr"); rows.forEach(function (x) { x.classList.remove("sel"); }); r.classList.add("sel"); SEARCH_SEL = +r.getAttribute("data-i"); hoverResult(SEARCH_SEL); }
});
document.addEventListener("mouseout", function (ev) {
  var a = ev.target.closest && ev.target.closest("a.nlink"), r = ev.target.closest && ev.target.closest("#spanel .sr");
  if (a || r) { highlightIds([]); }
});

document.addEventListener("mousedown", function (ev) {
  if (!ev.target.closest("#spanel, #search")) { closeSearch(); }
});
// ---------- Exemples : des éléments (pas des ensembles), un point chacun ----------
// data/exemples.json (définitions + relations stockées qui portent un théorème) et data/exemples_deduits.json
// (appartenances déduites : tous les ensembles qui contiennent l'élément, et les plus petits d'entre eux, « minimaux »).
// Un exemple est un nœud Cytoscape de classe « exemple » (petit point, sans texte) ; ses liens fins vont vers ses nœuds
// d'appartenance MINIMAUX (déduits) et vers les nœuds visés par ses relations stockées. Ils ne sont pas dans GRAPH.edges :
// les comptes de nœuds et de théorèmes des nœuds restent ceux du graphe, les exemples sont comptés à part.
var EX = { on: true, list: [], byId: {}, rel: {}, byNode: {} };
var EX_REL = {
  appartient: { tag: "Appartenance", color: "var(--green)", verb: "appartient à", latex: "\\in" },
  n_appartient_pas: { tag: "Non-appartenance", color: "var(--pink)", verb: "n'appartient pas à", latex: "\\notin" },
  unique: { tag: "Unicité", color: "var(--blue)", verb: "est l'unique élément de", latex: "=" },
  non_unique: { tag: "Non-unicité", color: "var(--pink)", verb: "n'est pas l'unique élément de", latex: "\\neq" },
  conjecture: { tag: "Conjecture", color: "var(--accent)", verb: "appartient peut-être à", latex: "\\overset{?}{\\in}" },
  egal_conjecture: { tag: "Conjecture d'égalité", color: "var(--accent)", verb: "est peut-être égal à", latex: "\\overset{?}{=}" },
  different_de: { tag: "Distinction", color: "var(--pink)", verb: "est différent de", latex: "\\neq" },
  deduit: { tag: "Appartenance déduite", color: "var(--green)", verb: "appartient à", latex: "\\in" }
};
function exDed(id) { return (window.EXEMPLES_DEDUITS && EXEMPLES_DEDUITS.exemples && EXEMPLES_DEDUITS.exemples[id]) || null; }
function exMinimaux(x) {
  var d = exDed(x.id);
  if (d && d.minimaux && d.minimaux.length) { return d.minimaux; }
  var m = [];
  (x.relations || []).forEach(function (r) { if (r.kind === "appartient" || r.kind === "unique") { m.push(r.vers); } });
  return m.length ? m : [x.base];
}
function exInit() {
  EX.list = (window.EXEMPLES && EXEMPLES.exemples) || [];
  EX.byId = {}; EX.rel = {}; EX.byNode = {};
  EX.list.forEach(function (x) {
    EX.byId[x.id] = x;
    (x.relations || []).forEach(function (r) { EX.rel[r.id] = { r: r, x: x }; });
  });
  EX.list.forEach(function (x) {
    var d = exDed(x.id), stored = {};
    (x.relations || []).forEach(function (r) { if (r.kind === "appartient" || r.kind === "unique") { stored[r.vers] = r.id; } });
    var dans = d && d.appartient ? d.appartient : Object.keys(stored).concat([x.base]);
    dans.forEach(function (nid) { (EX.byNode[nid] = EX.byNode[nid] || []).push({ x: x, rel: stored[nid] || null }); });
  });
}
function exElements(g) {
  exInit();
  var out = [], N = {};
  g.nodes.forEach(function (n) { N[n.id] = n; });
  EX.list.forEach(function (x) {
    var b = N[x.base] || {}, ds = domainStyle(b.domain);
    idToLabel[x.id] = x.label;
    if (x.noeud && N[x.noeud]) { return; }            // l'exemple EST un nœud du graphe (ℕ, ℝ, ∅…) : pas de point à part
    out.push({ classes: "exemple", data: { id: x.id, label: x.label, domain: b.domain, color: ds.bg, borderColor: ds.border, card: b.card || "",
      size: 9, ex: 1, description: x.explication || "", notes: "", example: "" } });
  });
  EX.list.forEach(function (x) {
    var dom = (N[x.base] || {}).domain || "", vus = {}, src = x.noeud && N[x.noeud] ? x.noeud : x.id;
    (x.relations || []).forEach(function (r) {
      var cible = (r.kind === "egal_conjecture" || r.kind === "different_de") ? EX.byId[r.vers] : N[r.vers];
      if (!cible) { return; }
      vus[r.vers] = true;
      out.push({ classes: "exedge exe-" + r.kind, data: { id: r.id, source: src, target: r.vers, from: x.id, to: r.vers, kind: "exlien", rkind: r.kind,
        theorem: r.theorem, statement: r.statement, depth: r.depth, domain: r.domain || dom, mathlib: r.mathlib || "",
        counterexample: r.counterexample || "", strictnessExample: r.strictnessExample || "", notes: r.notes || "", annee: r.annee == null ? null : r.annee } });
    });
    exMinimaux(x).forEach(function (nid) {
      if (vus[nid] || !N[nid]) { return; }
      if (nid === src) { return; }
      out.push({ classes: "exedge exe-deduit", data: { id: "xd:" + x.id + ":" + nid, source: src, target: nid, from: x.id, to: nid, kind: "exlien", rkind: "deduit",
        theorem: "Appartenance déduite", depth: "facile", domain: dom, annee: null, mathlib: "",
        statement: "« " + x.label + " » appartient à « " + N[nid].label + " » : c'est l'un des plus petits ensembles du graphe qui le contiennent (déduit des relations stockées et des inclusions)." } });
    });
  });
  return out;
}
// Position d'un point : barycentre des nœuds d'appartenance minimaux + décalage déterministe (spirale, par grappe de
// points ayant les mêmes nœuds minimaux) ; `position_carte` : [x, y] explicite.
function exPositions(P) {
  var grappes = {}, pos = {};
  EX.list.forEach(function (x) {
    if (x.noeud) { return; }                          // c'est la bulle du nœud
    if (x.position_carte) { pos[x.id] = { x: x.position_carte[0], y: x.position_carte[1] }; return; }
    var mins = exMinimaux(x), pts = [];
    mins.forEach(function (m) { var p = P(m); if (p) { pts.push(p); } });
    if (!pts.length) { var pb = P(x.base); if (pb) { pts.push(pb); } }
    if (!pts.length) { return; }
    var cx = 0, cy_ = 0;
    pts.forEach(function (p) { cx += p[0]; cy_ += p[1]; });
    var k = mins.slice().sort().join("|"), i = grappes[k] = (grappes[k] === undefined ? 0 : grappes[k] + 1);
    var a = i * 2.39996 + 0.7, r = 30 + 11 * Math.sqrt(i);
    pos[x.id] = { x: cx / pts.length + r * Math.cos(a), y: cy_ / pts.length + r * Math.sin(a) };
  });
  return pos;
}
function exTokLabel(t) {
  var neg = t.charAt(0) === "~", core = neg ? t.slice(1) : t, id = core.replace(/[:(].*$/, "");
  var p = window.ETIQUETTES && ETIQUETTES.proprietes ? ETIQUETTES.proprietes[id] : null, lab = p ? p.label : core;
  if (core.indexOf("(") >= 0) { lab = core; }
  else if (core.indexOf(":") > 0) { lab += " (" + core.split(":")[1] + ")"; }
  return (neg ? "non " : "") + lab;
}
function exLine(x, rel) { return nl(x.id) + (rel ? " <span class='note' style='display:inline'>relation stockée : " + elink({ id: rel.id, theorem: rel.theorem }) + "</span>" : ""); }
function exempleHtml(id) {
  var x = EX.byId[id];
  if (!x) { return "<p class='pempty'>Exemple introuvable.</p>"; }
  return ficheHtml("x", x);
}
function relHtml(d) {
  var x = EX.byId[d.from], K = EX_REL[d.rkind] || EX_REL.deduit, rec = EX.rel[d.id], r = rec ? rec.r : null;
  var tabs = [["desc", "Description"], ["proof", "Preuve"]], cur = activeTab("e", tabs), h = [];
  var b = d.to && nodeById(d.to), cible = EX.byId[d.to];
  h.push(vig(K.tag, K.color, d.theorem || K.tag, d.domain || (b && b.domain) || ""));
  h.push("<span data-sel='r:" + esc(d.id) + "' hidden></span>");
  h.push(tabsHtml("e", tabs));
  h.push("<div class='body'>");
  if (cur === "proof") {
    h.push(proofHtml({ id: d.id, kind: r && r.origine === "anti" ? "anti" : "inclusion", theorem: d.theorem, depth: d.depth, mathlib: d.mathlib, counterexample: d.counterexample,
      strict: false, strictnessExample: "", preuve: r && r.preuve, preuveUrl: r && r.preuveUrl }));
  } else {
    h.push("<div class='statement'>" + esc(d.statement) + "</div>");
    if (d.annee !== null && d.annee !== undefined) { h.push("<p class='note'>Découverte vers " + dateFmt(d.annee) + " (estimation).</p>"); }
    h.push("<p class='note' style='font-size:14px'>" + nl(d.from) + " " + esc(K.verb) + " " + nl(d.to) + ".</p>");
    var xl = x ? x.latex : "", bl = cible ? cible.latex : ((b && b.property) || esc(labelOf(d.to)));
    var rel = d.rkind === "unique" ? (b && b.property || "") + " = \\{" + xl + "\\}" : d.rkind === "non_unique" ? (b && b.property || "") + " \\neq \\{" + xl + "\\}" :
      xl + " " + K.latex + " " + ((cible ? cible.latex : (b && b.property)) || "");
    if (rel.replace(/\s/g, "")) { h.push("<div class='rel'>\\(" + rel + "\\)</div>"); }
    if (d.counterexample) { h.push("<div class='ce'><b>Contre-exemple.</b> " + esc(d.counterexample) + "</div>"); }
    if (d.strictnessExample) { h.push("<div class='ce ok'><b>Inclusion stricte.</b> " + esc(d.strictnessExample) + "</div>"); }
    if (d.notes) { h.push("<p class='note'>" + esc(d.notes) + "</p>"); }
    if (r && r.origine) { h.push("<p class='note'>Ancienne arête « " + esc(r.origine) + " » du graphe, devenue relation de l'exemple (même identifiant " + esc(r.id) + ").</p>"); }
  }
  h.push("</div>");
  return h.join("");
}
// Un nœud qui est un ensemble (ℕ, ℝ, ∅…) est aussi un ÉLÉMENT d'autres nœuds : ses exemples « L'ensemble ℕ » (champ
// « noeud » de data/exemples.json) ne sont pas des points à part, leurs appartenances s'affichent ici.
function exemplesDuNoeud(id) { return EX.list.filter(function (x) { return x.noeud === id; }); }
function nodeElemHtml(n) {
  var xs = exemplesDuNoeud(n.id), mins = [], dans = [], vr = [], fx = [], rels = [], h = [];
  function ajoute(t, v) { if (t.indexOf(v) < 0) { t.push(v); } }
  xs.forEach(function (x) {
    var d = exDed(x.id);
    exMinimaux(x).forEach(function (m) { ajoute(mins, m); });
    ((d && d.appartient) || []).forEach(function (m) { ajoute(dans, m); });
    ((d ? d.verifie : x.verifie) || []).forEach(function (t) { ajoute(vr, t); });
    ((d ? d.ne_verifie_pas : x.ne_verifie_pas) || []).forEach(function (t) { ajoute(fx, t); });
    (x.relations || []).forEach(function (r) { if (EX_REL[r.kind]) { rels.push(r); } });
  });
  h.push("<p class='note'>« " + esc(n.label) + " » est une collection (ses éléments sont dans l'onglet Exemples), et c'est aussi un ensemble : " +
    "un élément d'autres ensembles du graphe.</p>");
  if (xs.some(function (x) { return x.latex; })) { h.push("<div class='prop'>\\(" + xs.filter(function (x) { return x.latex; })[0].latex + "\\)</div>"); }
  h.push(sousTitre("Appartient aux plus petits ensembles du graphe", mins.length));
  h.push("<ul>" + mins.map(function (m) { return "<li>" + nl(m) + "</li>"; }).join("") + "</ul>");
  var autres = dans.filter(function (m) { return mins.indexOf(m) < 0 && m !== n.id; });
  if (autres.length) {
    h.push("<details><summary>et de ce fait à " + autres.length + " autre" + (autres.length > 1 ? "s" : "") + " ensemble" + (autres.length > 1 ? "s" : "") + "</summary><ul>" +
      autres.map(function (m) { return "<li>" + nl(m) + "</li>"; }).join("") + "</ul></details>");
  }
  if (rels.length) {
    h.push("<div class='sub'>Théorèmes</div><ul>");
    rels.forEach(function (r) {
      var K = EX_REL[r.kind];
      h.push("<li" + (/n_appartient_pas|non_unique|different_de|conjecture/.test(r.kind) ? " class='antiitem'" : "") + ">" + esc(K.verb) + " " + nl(r.vers) + " — " + elink(r) + "</li>");
    });
    h.push("</ul>");
  }
  var P = (window.ETIQUETTES && ETIQUETTES.proprietes) || {};
  var tokItem = function (t, cls) {
    var core = t.charAt(0) === "~" ? t.slice(1) : t, pid = core.replace(/[:(].*$/, ""), ok = core === pid && P[pid];
    return listeItem(propDomain(pid), esc(exTokLabel(t)), ok ? propDefCourte(P[pid]) : "", ok ? ["p", pid] : null, { cls: cls, f: exTokLabel(t) });
  };
  if (vr.length) { h.push("<details open><summary><b>Vérifie</b> (" + vr.length + ")</summary>" + listeHtml(vr.map(function (t) { return tokItem(t, ""); }), { search: false }) + "</details>"); }
  if (fx.length) { h.push("<details><summary><b>Ne vérifie pas</b> (" + fx.length + ")</summary>" + listeHtml(fx.map(function (t) { return tokItem(t, "neg"); }), { search: false }) + "</details>"); }
  return h.join("");
}
function nodeExHtml(n) {
  var list = (EX.byNode[n.id] || []).slice(), hors = [], items = [];
  EX.list.forEach(function (x) { (x.relations || []).forEach(function (r) { if (r.kind === "n_appartient_pas" && r.vers === n.id) { hors.push({ x: x, r: r }); } }); });
  list.sort(function (a, b) { return (a.rel ? 0 : 1) - (b.rel ? 0 : 1) || (a.x.label < b.x.label ? -1 : 1); });
  list.forEach(function (e) { items.push(listeItem(n.domain, esc(e.x.label), "", ["n", e.x.id], { f: e.x.label })); });
  hors.forEach(function (e) { items.push(listeItem(n.domain, esc(e.x.label), "n'y appartient pas", ["n", e.x.id], { cls: "neg", f: e.x.label })); });
  return listeHtml(items, { placeholder: "Chercher un exemple…", nid: n.id });
}
// Relations stockées des exemples visant ce nœud : ce sont aussi des théorèmes du nœud.
function exRelsOf(id) {
  var out = [];
  EX.list.forEach(function (x) { (x.relations || []).forEach(function (r) { if (r.vers === id && EX_REL[r.kind]) { out.push({ x: x, r: r }); } }); });
  return out;
}
function focusExemple(n) {
  if (!PREVIEWING) { COMMIT.focus = n.id(); cancelReveal(); }
  var keep = {};
  keep[n.id()] = true;
  n.neighborhood("node").forEach(function (m) { keep[m.id()] = true; });
  cy.batch(function () {
    cy.nodes().forEach(function (m) { m.toggleClass("dim", !keep[m.id()]); });
    cy.edges().forEach(function (e) { e.toggleClass("dim", !(keep[e.source().id()] && keep[e.target().id()] && (e.source().id() === n.id() || e.target().id() === n.id()))); });
  });
}
function showExemple(n) {
  showPanel(exempleHtml(n.id()));
  showFormulas(n.id());
  markNav("n", n.id());
  focusExemple(n);
}
function exSize() {
  if (!cy) { return; }
  var z = cy.zoom(), s = Math.max(9, Math.min(34, 9 / z)), lab = z > 1.5;
  cy.batch(function () {
    cy.nodes(".exemple").forEach(function (n) { if (n.data("size") !== s) { n.data("size", s); } n.toggleClass("exlab", lab); });
  });
}
function applyExemples() {
  if (!cy) { return; }
  cy.batch(function () { cy.elements(".exemple, .exedge").toggleClass("exhidden", !EX.on); });
  exSize();
}
function setExemplesOn(on) {
  EX.on = !!on;
  ["optExemples", "legExemples"].forEach(function (i) { var c = document.getElementById(i); if (c) { c.checked = EX.on; } });
  applyExemples();
}
document.getElementById("optExemples").addEventListener("change", function () { setExemplesOn(this.checked); });
document.getElementById("legExemples").addEventListener("change", function () { setExemplesOn(this.checked); });

function rebuild() {
  if (cy) { cy.destroy(); }
  cy = cytoscape({ container: document.getElementById("cy"), elements: buildElements(GRAPH), style: styleSheet(), layout: initialLayout() });
  cy.on("tap", "node", function (ev) {
    var n = ev.target;
    if (n.hasClass("exemple")) { showExemple(n); return; }
    if (n.hasClass("ctxobj")) { showPanel(objHtml(n.data())); showFormulas(n.id()); return; }
    showPanel(nodeHtml(n.data()));
    hideFormulas();
    markNav("n", n.id());
    if (CTX_MODE) { toggleCtx(n.id()); } else { focusSubsets(n); }
  });
  cy.on("mouseover", "node", function (ev) { if (!(window.__hover3d && window.__hover3d.active())) { window.previewStart("n", ev.target.id()); } });
  cy.on("mouseout", "node", function () { if (!(window.__hover3d && window.__hover3d.active())) { window.previewEnd(); } });
  cy.on("mouseover", "edge", function (ev) { if (!(window.__hover3d && window.__hover3d.active())) { window.previewStart("e", ev.target.id()); } });
  cy.on("mouseout", "edge", function () { if (!(window.__hover3d && window.__hover3d.active())) { window.previewEnd(); } });
  cy.on("tap", "edge", function (ev) { showPanel(ev.target.hasClass("exedge") ? relHtml(ev.target.data()) : edgeHtml(ev.target.data())); hideFormulas(); markNav("e", ev.target.id()); });
  cy.on("mouseover", "node.exemple", function (ev) { ev.target.addClass("exhov"); });
  cy.on("mouseout", "node.exemple", function (ev) { ev.target.removeClass("exhov"); });
  cy.on("zoom", exSize);
  cy.on("tap", function (ev) { if (ev.target === cy) { window.clearSelection(); } });
  if (DEF.all) { addUnits(DEF.units, false); }
  applyEdgeVis();
  applyExemples();
  applyProuve();
  applyVisibility();
  applyColorMode();
  applyContext();
  markCtxNodes();
  hideFormulas();
  buildFilterUI();
  applyFilter(false);
  antiVis(null);
}

// ---------- Légende : choix des types d'arêtes ----------
var EDGE_VIS = {};
function edgeKey(d) {
  if (d.kind === "inclusion") { return d.depth === "définitoire" ? "definition" : "theoreme"; }
  return d.kind;
}
function applyEdgeVis() {
  if (!cy) { return; }
  cy.batch(function () {
    cy.edges().forEach(function (e) {
      if (e.hasClass("ctxedge")) { return; }
      if (e.hasClass("fusionnee") || e.hasClass("exedge") || DEF.pure[e.id()]) { return; }
      var d = e.data(), cache = EDGE_VIS[edgeKey(d)] === false;
      (d.autres || []).forEach(function (id) { if (cache && EDGE_VIS[edgeKey(cy.getElementById(id).data())] !== false) { cache = false; } });
      e.toggleClass("hiddenedge", cache);
    });
  });
}

// ---------- Filtre par domaine : les domaines décochés s'assombrissent, le graphe se réorganise sans eux ----------
var DOM_OFF = {};
function buildFilterUI() {
  var cnt = {}, el = document.getElementById("filterbody");
  GRAPH.nodes.forEach(function (n) { cnt[n.domain] = (cnt[n.domain] || 0) + 1; });
  var doms = Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a] || (a < b ? -1 : 1); });
  var h = ["<div class='tools'><button id='fall'>Tout</button><button id='fnone'>Aucun</button></div>"];
  doms.forEach(function (d) {
    var ds = domainStyle(d);
    h.push("<label><input type='checkbox' data-dom=\"" + esc(d) + "\"" + (DOM_OFF[d] ? "" : " checked") + "/><span class='dot' style='background:" + ds.bg + ";border:1px solid " + ds.border + "'></span> " + esc(d) + "<span class='cnt'>" + cnt[d] + "</span></label>");
  });
  el.innerHTML = h.join("");
}
// ---------- Version « prouvée » du graphe : seulement ce qui a une preuve formelle (data/preuves.json) ----------
var GRAPH_MODE = "complet";   // « complet » (défaut) ou « prouve » ; comme COLOR_MODE : variable globale, appliquée dans rebuild() et au changement de #graphmode
var PROUVE = null;
function prouveInfo() {
  if (PROUVE) { return PROUVE; }
  var P = (window.PREUVES && window.PREUVES.preuves) || [], inG = {}, nodeIn = {}, R = { edges: {}, attente: {}, nodes: {}, props: {}, nEdges: 0, nNodes: 0 };
  GRAPH.edges.forEach(function (e) { inG[e.id] = e; });
  GRAPH.nodes.forEach(function (n) { nodeIn[n.id] = true; });
  function addEdge(id, attente) {
    var e = inG[id]; if (!e) { return; }
    if (!R.edges[id]) { R.nEdges++; }
    R.edges[id] = true; if (attente) { R.attente[id] = true; } else { delete R.attente[id]; }
    R.nodes[e.from] = true; R.nodes[e.to] = true;
  }
  P.forEach(function (p) {
    if (p.verifiee !== true) { return; }
    if (p.arete) { addEdge(p.arete, p.arete_ok !== true); }
    (p.aretes_def || []).forEach(function (id) { if (!R.edges[id]) { addEdge(id, false); } });
    (p.graphe || []).forEach(function (g) { if (g.type === "noeud" && g.role === "définit" && nodeIn[g.id]) { R.nodes[g.id] = true; } });
    if (p.genre === "definition" && window.ETIQUETTES && ETIQUETTES.proprietes && ETIQUETTES.proprietes[p.id]) { R.props[p.id] = true; }
  });
  R.nNodes = Object.keys(R.nodes).length;
  PROUVE = R; return R;
}
function prouveOn() { return GRAPH_MODE === "prouve"; }
function noeudProuve(id) { return !!prouveInfo().nodes[id]; }
function areteProuve(id, autres) {
  var R = prouveInfo(); if (R.edges[id]) { return true; }
  return (autres || []).some(function (a) { return R.edges[a]; });
}
function propProuvee(jeton) { return !!prouveInfo().props[jeton]; }
function applyProuve() {
  if (!cy) { return; }
  var on = prouveOn(), R = prouveInfo();
  cy.batch(function () {
    cy.nodes().forEach(function (n) {
      if (n.hasClass("ctxobj")) { return; }
      n.toggleClass("nonprouve", on && (n.hasClass("exemple") || !R.nodes[n.id()]));
    });
    cy.edges().forEach(function (e) {
      if (e.hasClass("ctxedge")) { return; }
      var ok = !e.hasClass("exedge") && areteProuve(e.id(), e.data("autres"));
      e.toggleClass("nonprouve", on && !ok);
      e.toggleClass("attente", on && ok && !!R.attente[e.id()]);
    });
  });
  var lg = document.getElementById("legprouve");
  if (lg) {
    lg.hidden = !on;
    lg.textContent = on ? "Version prouvée : " + R.nNodes + " nœuds, " + R.nEdges + " arêtes démontrées par des fichiers .preuve" : "";
  }
  updateBadge();
}
// Un élément sans preuve (nœud, exemple, arête) est demandé alors que la version prouvée est active : on repasse en version complète.
function sortirProuve(kind, id) {
  if (!prouveOn() || !cy) { return false; }
  var c = cy.getElementById(id), cache;
  if (kind === "n" && EX.byId[id] && EX.byId[id].noeud) { id = EX.byId[id].noeud; c = cy.getElementById(id); }
  if (kind === "n") { cache = c.length ? c.hasClass("nonprouve") : !noeudProuve(id); }
  else {
    cache = c.length ? c.hasClass("nonprouve") : true;
    if (!c.length) { cy.edges().forEach(function (e) { if ((e.data("autres") || []).indexOf(id) >= 0 && !e.hasClass("nonprouve")) { cache = false; } }); }
  }
  if (!cache) { return false; }
  var sel = document.getElementById("graphmode"); sel.value = "complet";
  GRAPH_MODE = "complet"; applyProuve();
  sel.dispatchEvent(new Event("change", { bubbles: true }));   // la vue 3D se reconstruit (même événement que le menu)
  var t = document.getElementById("toastprouve");
  if (t) { t.textContent = "Cet élément n'a pas de preuve formelle : retour à la version complète du graphe."; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(function () { t.hidden = true; }, 4500); }
  return true;
}
window.sortirProuve = sortirProuve; window.areteProuve = areteProuve; window.GRAPH_MODE_PROUVE = prouveOn;
function applyFilter(relayout) {
  if (!cy) { return; }
  cy.batch(function () {
    cy.nodes().forEach(function (n) { if (!n.hasClass("ctxobj")) { n.toggleClass("filtered", !!DOM_OFF[n.data("domain")]); } });
    cy.edges().forEach(function (e) {
      if (e.hasClass("ctxedge")) { return; }
      e.toggleClass("filtered", e.source().hasClass("filtered") || e.target().hasClass("filtered"));
    });
  });
  if (relayout) { runLayout(); }
}
function runLayout() {
  var vis = cy.elements().not(".filtered").not(".ctxobj").not(".ctxedge").not(".exhidden").not(".nonprouve");
  if (vis.nodes().length === 0) { return; }
  var L = getLayout();
  L.eles = vis; L.fit = false;
  var lay = cy.layout(L);
  lay.one("layoutstop", function () {
    if (ctxSel.length) { layoutCtxObjects(activeContexts()); }
    cy.animate({ fit: { eles: vis.nodes(), padding: 40 }, duration: 400 });
  });
  lay.run();
}

// ---------- Contexte (v0.35.0) ----------
// Mode contexte : un clic sur un cercle le transforme en carré et le place dans le contexte ; tout le reste
// s'assombrit. Pour chaque contexte de data/contextes.json dont les ensembles requis sont couverts (un ensemble du
// contexte égal à l'ensemble requis, ou l'un de ses sous-ensembles), les objets contextuels et leurs arêtes
// apparaissent. Effacer le contexte (ou quitter le mode) les fait disparaître. Les ensembles qui déclenchent un
// contexte (l'ensemble requis et tous ses sous-ensembles) ont le contour en pointillé : il y a du contexte caché.
var CTX_MODE = false;
var ctxSel = [];

function nodeById(id) {
  var r = null;
  GRAPH.nodes.forEach(function (n) { if (n.id === id) { r = n; } });
  if (r) { return r; }
  ((CONTEXTES && CONTEXTES.contexts) || []).forEach(function (c) {
    c.objects.forEach(function (o) { if (o.id === id) { r = o; } });
  });
  return r;
}

// Ensembles contenant id (lui-même compris), par chaînes d'inclusions et d'équivalences.
function supersetsOf(id, up) {
  var seen = {}, pile = [id];
  seen[id] = true;
  while (pile.length) {
    var x = pile.pop();
    (up[x] || []).forEach(function (y) { if (!seen[y]) { seen[y] = true; pile.push(y); } });
  }
  return seen;
}

function upMap() {
  var up = {};
  GRAPH.edges.forEach(function (e) {
    if (e.kind !== "inclusion" && e.kind !== "equivalence") { return; }
    (up[e.from] = up[e.from] || []).push(e.to);
    if (e.kind === "equivalence") { (up[e.to] = up[e.to] || []).push(e.from); }
  });
  // un exemple x : x ∈ B pour ses ensembles minimaux ; un ensemble A = {x} (relation « unique ») est contenu dans {x}
  EX.list.forEach(function (x) {
    up[x.id] = (up[x.id] || []).concat(exMinimaux(x));
    (x.relations || []).forEach(function (r) { if (r.kind === "unique") { (up[r.vers] = up[r.vers] || []).push(x.id); } });
  });
  return up;
}

// Pointillés : tout ensemble égal à un ensemble requis par un contexte, ou contenu dans l'un d'eux.
function markCtxNodes() {
  if (!cy) { return; }
  var sub = {}, mark = {};
  GRAPH.edges.forEach(function (e) {
    if (e.kind !== "inclusion" && e.kind !== "equivalence") { return; }
    (sub[e.to] = sub[e.to] || []).push(e.from);
    if (e.kind === "equivalence") { (sub[e.from] = sub[e.from] || []).push(e.to); }
  });
  ((CONTEXTES && CONTEXTES.contexts) || []).forEach(function (c) {
    (c.requires || []).forEach(function (slot) {
      var pile = [slot];
      mark[slot] = true;
      while (pile.length) {
        var x = pile.pop();
        (sub[x] || []).forEach(function (y) { if (!mark[y]) { mark[y] = true; pile.push(y); } });
      }
    });
  });
  cy.batch(function () {
    cy.nodes().forEach(function (n) { n.toggleClass("hasctx", !!mark[n.id()] && !n.hasClass("ctxobj")); });
  });
}

function activeContexts() {
  var up = upMap(), res = [];
  ((CONTEXTES && CONTEXTES.contexts) || []).forEach(function (c) {
    var anchor = null, allExact = true, ok = (c.requires || []).length > 0;
    (c.requires || []).forEach(function (slot) {
      var hit = ctxSel.indexOf(slot) >= 0 ? slot : null;
      ctxSel.forEach(function (id) { if (!hit && supersetsOf(id, up)[slot]) { hit = id; } });
      if (!hit) { ok = false; } else { if (!anchor) { anchor = hit; } if (hit !== slot) { allExact = false; } }
    });
    if (ok && anchor) { res.push({ ctx: c, anchor: anchor, exact: allExact }); }
  });
  return res;
}

function ctxEdgeData(e) {
  return {
    id: e.id, source: e.from, target: e.to, from: e.from, to: e.to, kind: e.kind,
    domain: e.domain || "", mathlib: e.mathlib || "",
    theorem: e.theorem, statement: e.statement, depth: e.depth,
    counterexample: e.counterexample || "", strict: e.kind === "inclusion" && e.strict,
    strictnessExample: e.strictnessExample || "", notes: e.notes || "", structure: e.structure || "", annee: e.annee == null ? null : e.annee
  };
}

function toggleCtx(id) {
  var i = ctxSel.indexOf(id);
  if (i >= 0) { ctxSel.splice(i, 1); } else { ctxSel.push(id); }
  applyContext();
}

// Les objets d'un contexte se rangent par paires (une ligne = un théorème), au-dessus du premier ensemble
// du contexte ; les contextes actifs s'empilent les uns au-dessus des autres.
function layoutCtxObjects(act) {
  if (!act.length) { return; }
  var base = cy.getElementById(act[0].anchor).position(), row = 0;
  act.forEach(function (a) {
    var objs = a.ctx.objects, rows = Math.ceil(objs.length / 2);
    objs.forEach(function (o, i) {
      var r = Math.floor(i / 2), col = i % 2, inRow = Math.min(2, objs.length - r * 2);
      var n = cy.getElementById(o.id);
      if (n.length) { n.position({ x: base.x + (col - (inRow - 1) / 2) * 200, y: base.y - 170 - (row + r) * 150 }); }
    });
    row += rows + 0.5;
  });
}

function applyContext() {
  if (!cy) { return; }
  var clr = document.getElementById("ctxclear");
  if (!CTX_MODE) { ctxSel = []; }
  ctxSel = ctxSel.filter(function (id) { return cy.getElementById(id).length > 0; });
  clr.style.display = CTX_MODE ? "" : "none";
  clr.disabled = ctxSel.length === 0;
  var act = CTX_MODE ? activeContexts() : [];
  var wantN = {}, wantE = {}, added = [], removed = 0;
  act.forEach(function (a) {
    a.ctx.objects.forEach(function (o) { wantN[o.id] = o; });
    a.ctx.edges.forEach(function (e) { if (e.kind === "anti" && !a.exact) { return; } wantE[e.id] = e; });
  });
  cy.batch(function () {
    cy.nodes(".ctxobj").forEach(function (n) { if (!wantN[n.id()]) { n.remove(); removed++; } });
    cy.edges(".ctxedge").forEach(function (e) { if (!wantE[e.id()]) { e.remove(); } });
    Object.keys(wantN).forEach(function (id) {
      if (cy.getElementById(id).length) { return; }
      var o = wantN[id], ds = domainStyle(o.domain), sz = nodeSize(o.label, 78);
      idToLabel[id] = o.label;
      cy.add({ group: "nodes", classes: "ctxobj", position: { x: 0, y: 0 },
        data: { id: id, label: o.label, family: "", domain: o.domain, property: o.property, description: o.description,
          example: o.example, notes: o.notes || "", card: o.card || "", color: ds.bg, borderColor: ds.border,
          size: sz.d, tw: sz.w, font: sz.font, inDeg: 0, subCount: 0 } });
      added.push(id);
    });
    Object.keys(wantE).forEach(function (id) {
      var e = wantE[id];
      if (cy.getElementById(id).length) { return; }
      if (!cy.getElementById(e.from).length || !cy.getElementById(e.to).length) { return; }
      cy.add({ group: "edges", classes: "ctxedge", data: ctxEdgeData(e) });
    });
    var on = ctxSel.length > 0;
    cy.nodes().forEach(function (n) {
      var inSel = ctxSel.indexOf(n.id()) >= 0;
      n.toggleClass("ctxsel", inSel);
      n.toggleClass("dim", on && !inSel && !n.hasClass("ctxobj"));
    });
    cy.edges().forEach(function (e) { e.toggleClass("dim", on && !e.hasClass("ctxedge")); });
  });
  if (added.length || removed) { layoutCtxObjects(act); }
  if (added.length) {
    applyColorMode();
    var eles = cy.collection();
    ctxSel.concat(added).forEach(function (id) { eles = eles.union(cy.getElementById(id)); });
    cy.animate({ fit: { eles: eles, padding: 140 }, duration: 400 });
  }
}

function objHtml(o) {
  var h = [], cx = null;
  ((CONTEXTES && CONTEXTES.contexts) || []).forEach(function (c) {
    c.objects.forEach(function (x) { if (x.id === o.id) { cx = c; } });
  });
  h.push(vig("Objet du contexte", "var(--accent)", o.label, o.domain, o.domain + " · dépend de l'objet du contexte"));
  h.push("<div class='body'>");
  if (cx) {
    var vnames = (cx.variables || []).map(function (v) { return v.nom; }).join(", ");
    h.push("<div class='chips'><span class='chip'>Contexte : " + esc(cx.label) + (vnames ? " (" + esc(vnames) + ")" : "") + "</span></div>");
    if ((cx.variables || []).length) {
      h.push("<div class='card'><b>Variables quelconques.</b> " + cx.variables.map(function (v) { return esc(v.nom) + " : " + esc(v.domaine); }).join(" · ") + ". L'énoncé vaut pour toutes leurs valeurs.</div>");
    }
  }
  h.push("<div class='statement'>" + esc(o.description) + "</div>");
  h.push("<div class='prop'>\\(" + o.property + "\\)</div>");
  h.push("<div class='card'><b>Exemple.</b> " + esc(o.example) + "</div>");
  if (o.notes) { h.push("<p class='note'>" + esc(o.notes) + "</p>"); }
  var rel = [];
  ((CONTEXTES && CONTEXTES.contexts) || []).forEach(function (c) {
    c.edges.forEach(function (e) { if ((e.from === o.id || e.to === o.id) && cy && cy.getElementById(e.id).length) { rel.push(e); } });
  });
  if (rel.length) {
    h.push("<h3>Dans ce contexte</h3><ul>");
    rel.forEach(function (e) {
      var op = e.kind === "anti" ? "⊄" : (e.kind === "equivalence" ? "=" : (e.kind === "disjoint" ? "∩ = ∅" : (e.kind === "isomorphisme" ? "≃" : "⊂")));
      h.push("<li>" + esc(labelOf(e.from)) + "<span class='op'>" + op + "</span>" + esc(labelOf(e.to)) + " <span class='th'>(" + esc(e.theorem) + ")</span></li>");
    });
    h.push("</ul>");
  }
  h.push("</div>");
  return h.join("");
}

function ctxGuide() {
  return "<div class='vig'><div class='vsym' style='background:#f2c14e'>▢</div><div class='vtxt'><div class='vtag' style='color:var(--accent)'>Mode contexte</div><h2>Contexte</h2><div class='vdom'>cliquer pour ajouter ou retirer</div></div></div>" +
    "<div class='body'><div class='statement'>Cliquez sur un ensemble : il devient un <b>carré</b> et entre dans le contexte, tout le reste s'assombrit. " +
    "Si le contexte contient un ensemble connu (ou l'un de ses sous-ensembles), des <b>objets contextuels</b> apparaissent, avec leurs théorèmes. Les variables d'un contexte sont quelconques : un énoncé vaut pour toutes leurs valeurs. Un contre-exemple (⊄) ne s'affiche que si l'ensemble choisi est exactement l'ensemble requis.</div>" +
    "<div class='card'>Les ensembles au <b>contour en pointillé</b> déclenchent du contexte : essayez « Matrices carrées complexes », « Groupes », « Espaces probabilistes », « Triangles du plan »…</div>" +
    "<p class='note'>« Effacer le contexte » ou un nouveau clic sur « Contexte » ramène le graphe normal.</p></div>";
}

// ---------- Formules (fenêtre de gauche) ----------
// Chaque formule de data/formules.json porte un champ objets : les ensembles du graphe auxquels elle se rattache.
// Un clic sur l'un d'eux, ou sur un de ses sous-ensembles, ouvre à gauche la liste de ses formules.
function formulasFor(id) {
  var sup = supersetsOf(id, upMap()), res = [];
  ((FORMULES && FORMULES.nodes) || []).forEach(function (f) {
    if (f.kind !== "formule") { return; }
    var via = null;
    (f.objets || []).forEach(function (o) { if (sup[o] && (via === null || o === id)) { via = o; } });
    if (via !== null) { res.push({ f: f, via: via }); }
  });
  res.sort(function (a, b) { return (a.via !== id ? 1 : 0) - (b.via !== id ? 1 : 0); });
  return res;
}

function fpanelHtml(label, id, list, noHead) {
  var qlab = {}, h = [];
  ((FORMULES && FORMULES.nodes) || []).forEach(function (n) { if (n.kind === "quantité") { qlab[n.id] = n.label; } });
  if (!noHead) { h.push("<div class='fhead'><div><div class='ftag2'>Formules</div><div class='fsub'>" + esc(label) + " · " + list.length + (list.length > 1 ? " formules" : " formule") + "</div></div><button class='fclose' title='Fermer'>✕</button></div>"); }
  list.forEach(function (x) {
    var f = x.f, ds = domainStyle(f.domain), sym = DOMAIN_SYMBOL[f.domain] || "·";
    var termes = ((FORMULES.edges || [])).filter(function (e) { return e.to === f.id; }).map(function (e) { return qlab[e.from] || e.from; });
    h.push("<div class='fcard'>");
    h.push("<div class='fcv'><div class='fsym' style='background:" + ds.bg + "'>" + sym + "</div><div class='fvt'><h4>" + esc(f.label) + "</h4><div class='fdom'>" + esc(f.domain) + "</div></div></div>");
    h.push("<div class='fbody'><div class='fstat'>" + esc(f.statement) + "</div>");
    if (f.source) { h.push("<a class='chip mlink' href='" + esc(f.source) + "' target='_blank' rel='noreferrer'>↗ MathWorld</a>"); }
    h.push("</div></div>");
  });
  return h.join("");
}

function showFormulas(id) {
  var el = document.getElementById("fpanel"), list = formulasFor(id);
  if (!list.length) { hideFormulas(); return; }
  el.innerHTML = fpanelHtml(labelOf(id), id, list);
  el.className = "open";
  el.scrollTop = 0;
  mathifyEl(el);
}

function hideFormulas() {
  var el = document.getElementById("fpanel");
  if (el) { el.className = ""; el.innerHTML = ""; }
}

document.getElementById("fpanel").addEventListener("click", function (ev) {
  if (ev.target.closest && ev.target.closest(".fclose")) { hideFormulas(); }
});
document.getElementById("ctxmode").addEventListener("click", function () {
  CTX_MODE = !CTX_MODE;
  this.classList.toggle("active", CTX_MODE);
  if (cy) { clearFocus(); }
  applyContext();
  showPanel(CTX_MODE ? ctxGuide() : defaultPanel());
});
document.getElementById("ctxclear").addEventListener("click", function () { ctxSel = []; applyContext(); });

document.querySelectorAll("#legend input[data-ek]").forEach(function (i) {
  i.addEventListener("change", function () {
    var k = i.getAttribute("data-ek");
    if (k === "definition") { setDefAll(i.checked); return; }   // les flèches définitoires pures ne sont pas dans cy par défaut
    EDGE_VIS[k] = i.checked; applyEdgeVis();
  });
});
document.getElementById("filterbody").addEventListener("change", function (ev) {
  var d = ev.target.getAttribute("data-dom");
  if (d === null) { return; }
  if (ev.target.checked) { delete DOM_OFF[d]; } else { DOM_OFF[d] = true; }
  applyFilter(true);
});
document.getElementById("filterbody").addEventListener("click", function (ev) {
  if (ev.target.id !== "fall" && ev.target.id !== "fnone") { return; }
  DOM_OFF = {};
  if (ev.target.id === "fnone") { GRAPH.nodes.forEach(function (n) { DOM_OFF[n.domain] = true; }); }
  buildFilterUI();
  applyFilter(ev.target.id === "fall");
});
function setSide(open) {
  document.getElementById("side").classList.toggle("closed", !open);
  document.getElementById("sopen").style.display = open ? "none" : "block";
  setTimeout(function () { if (cy) { cy.resize(); } }, 30);
}
document.getElementById("pclose").addEventListener("click", function () { setSide(false); });
document.getElementById("sopen").addEventListener("click", function () { setSide(true); });
document.getElementById("search").addEventListener("input", applyVisibility);
document.getElementById("colormode").addEventListener("change", function () { COLOR_MODE = this.value; applyColorMode(); showPanel(defaultPanel()); });
document.getElementById("graphmode").addEventListener("change", function () { GRAPH_MODE = this.value; applyProuve(); showPanel(defaultPanel()); });

(function () {
  var sf = showFormulas, hf = hideFormulas;
  showFormulas = function (id) { if (!PREVIEWING) { COMMIT.form = id; } return sf(id); };
  hideFormulas = function () { if (!PREVIEWING) { COMMIT.form = null; } return hf(); };
})();
// Aperçu au survol d'un ensemble ou d'une arête : comme un clic provisoire ; la fiche précédente revient quand la souris part.
window.previewStart = function (kind, id) {
  if (CTX_MODE || !cy) { return; }
  var c = cy.getElementById(id), is3d = window.__hover3d && window.__hover3d.active();
  if (!c.length || c.hasClass("ctxobj") || c.hasClass("ctxedge")) { return; }
  if (c.hasClass("dim") || c.hasClass("faded")) { return; }   // nœuds et arêtes grisés : pas d'aperçu au survol
  clearTimeout(PREV_TIMER);
  PREVIEWING = true;
  try {
    if (kind === "n" && c.hasClass("exemple")) {
      showPanel(exempleHtml(id)); hideFormulas();
      if (!is3d) { focusExemple(c); }
    } else if (kind === "n") {
      showPanel(nodeHtml(c.data())); hideFormulas();
      if (is3d) { window.__hover3d.focus(id); } else { focusSubsets(c); }
    } else { showPanel(c.hasClass("exedge") ? relHtml(c.data()) : edgeHtml(c.data())); hideFormulas(); }
    PREVIEW_ON = true;
  } finally { PREVIEWING = false; }
};
window.previewEnd = function () {
  clearTimeout(PREV_TIMER);
  PREV_TIMER = setTimeout(function () {
    if (!PREVIEW_ON) { return; }
    PREVIEW_ON = false; PREVIEWING = true;
    try {
      showPanel(COMMIT.html || defaultPanel());
      if (COMMIT.form) { showFormulas(COMMIT.form); } else { hideFormulas(); }
      if (window.__hover3d && window.__hover3d.active()) { window.__hover3d.unfocus(); }
      else if (COMMIT.focus && cy.getElementById(COMMIT.focus).length) { focusSubsets(cy.getElementById(COMMIT.focus)); }
      else { clearFocus(); }
    } finally { PREVIEWING = false; }
  }, 110);
};
// Quand la souris quitte la fenêtre ou le graphe sans passer par un autre élément, le mouseout du nœud ne part pas : on rend la fiche de base.
document.documentElement.addEventListener("mouseleave", function () { window.previewEnd(); });
document.addEventListener("mouseout", function (ev) { if (!ev.relatedTarget) { window.previewEnd(); } });
window.addEventListener("blur", function () { window.previewEnd(); });
document.getElementById("cywrap").addEventListener("mouseleave", function () { window.previewEnd(); });
showPanel(defaultPanel());
rebuild();
setTimeout(applyHash, 900);

function updateBadge() {
  var el = document.getElementById("tcount");
  var e = GRAPH && GRAPH.edges ? GRAPH.edges.length : 0;
  if (prouveOn()) { el.textContent = prouveInfo().nNodes + " nœuds · " + prouveInfo().nEdges + " théorèmes (prouvés)"; return; }
  el.textContent = e + " théorèmes" + (EX.list.length ? " · " + EX.list.length + " exemples" : "");
}
updateBadge();
