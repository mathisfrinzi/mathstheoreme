/* Vue 3D du graphe (v0.66.0) — s'appuie sur 3d-force-graph (three.js), chargé à la première ouverture.
   Volume de chaque boule ∝ 1 + nombre de sous-ensembles contenus (même fermeture transitive que la vue 2D).
   Les noms ne sont pas écrits sur les boules : ce sont des étiquettes 2D posées sur l'écran, au-dessus des boules assez proches,
   plus celle de l'ensemble sélectionné ou survolé. */
(function () {
  var LIBS = window.VUE3D_LIBS || [
    "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js",
    "https://cdn.jsdelivr.net/npm/3d-force-graph@1.73.4/dist/3d-force-graph.min.js"
  ];
  var REL = 3.4;              // rayon d'une feuille ; rayon = REL · (1 + sous-ensembles)^(1/3)  → volume proportionnel
  var MIN_BALL_PX = 40;       // diamètre écran minimal d'une boule pour qu'elle reçoive une étiquette
  var MAX_LABELS = 70;        // nombre maximal d'étiquettes affichées en même temps
  var EDGE_COL = { definition: "#d8dde6", theoreme: "#52c98f", equivalence: "#5aa9e6", partie: "#f29a4e",
    anti: "#ee5c85", conjecture: "#f2c14e", disjoint: "#d9487a", isomorphisme: "#b07cf0" };
  var G = null, active = false, loading = false, host, btn, hud, selId = null, keep = null, showNeg = true, hoverIds = {}, cSelId = null, cKeep = null;
  var SPACE = 1;   // facteur d'espacement entre les nœuds (barre « Espacement »)
  var nodesById = {}, graphData = null, raf = 0, preset = false;

  function edgeKeyOf(l) {
    if (l.kind === "inclusion") { return l.depth === "définitoire" ? "definition" : "theoreme"; }
    return l.kind;
  }
  function rgba(c, a) {
    var m = /rgba?\(([^)]+)\)/.exec(c), r, g, b;
    if (m) { var p = m[1].split(","); r = +p[0]; g = +p[1]; b = +p[2]; }
    else { var h = (c || "#cfd9e4").replace("#", ""); if (h.length === 3) { h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]; }
      r = parseInt(h.substr(0, 2), 16); g = parseInt(h.substr(2, 2), 16); b = parseInt(h.substr(4, 2), 16); }
    return "rgba(" + r + "," + g + "," + b + "," + a + ")";
  }
  function radius(n) { return REL * Math.cbrt(1 + n.sub); }
  function baseAlpha(n) { return n.sub > 200 ? 0.28 : n.sub > 50 ? 0.55 : 0.95; }

  // ---------- données ----------
  function buildData() {
    nodesById = {}; BIC_OBJS = [];
    var nodes = [];
    cy.nodes().forEach(function (c) {
      if (c.hasClass("ctxobj") || c.hasClass("nonprouve") || c.data("subCount") === undefined) { return; }
      var n = { id: c.id(), label: c.data("label"), domain: c.data("domain"), sub: c.data("subCount") || 0,
        color: c.style("background-color") };
      var P3 = window.POSITIONS && POSITIONS.p3 && !/[?&]nopos\b/.test(location.search) ? POSITIONS.p3[n.id] : null;
      if (P3) { n.x = P3[0]; n.y = P3[1]; n.z = P3[2]; n.__pos = true; }
      nodesById[n.id] = n; nodes.push(n);
    });
    preset = nodes.length > 0 && nodes.filter(function (n) { return n.__pos; }).length >= 0.9 * nodes.length;
    var links = [], BIC = bicolorGroups(GRAPH.edges), byId = {};   // même regroupement qu'en 2D : une liaison par paire {A, B}
    GRAPH.edges.forEach(function (e) { byId[e.id] = e; });
    GRAPH.edges.forEach(function (e) {
      if (!(nodesById[e.from] && nodesById[e.to])) { return; }
      var b = BIC[e.id];
      if (b && b.fusionnee) { return; }
      if (window.GRAPH_MODE_PROUVE && window.GRAPH_MODE_PROUVE() && !window.areteProuve(e.id, b && b.data && b.data.autres)) { return; }
      var l = { id: e.id, source: e.from, target: e.to, kind: e.kind, depth: e.depth, annee: e.annee };
      if (b && b.data && b.data.bic === 1) {
        var d = b.data;
        l.bic = 1; l.cT = d.cT; l.cS = d.cS; l.shT = d.shT; l.shS = d.shS;
        l.keys = [edgeKeyOf(e)].concat(d.autres.map(function (id) { return edgeKeyOf(byId[id]); }));
      }
      links.push(l);
    });
    if (preset) {   // ensembles absents du fichier de positions : placés près d'un voisin déjà positionné
      links.forEach(function (l) {
        var a = nodesById[l.source], b = nodesById[l.target];
        if (a && b) {
          if (a.__pos && !b.__pos) { b.x = a.x + (Math.random() - 0.5) * 12; b.y = a.y + (Math.random() - 0.5) * 12; b.z = a.z + (Math.random() - 0.5) * 12; b.__pos = true; }
          else if (b.__pos && !a.__pos) { a.x = b.x + (Math.random() - 0.5) * 12; a.y = b.y + (Math.random() - 0.5) * 12; a.z = b.z + (Math.random() - 0.5) * 12; a.__pos = true; }
        }
      });
      nodes.forEach(function (n) { if (!n.__pos) { n.x = 0; n.y = 0; n.z = 0; } });
    }
    graphData = { nodes: nodes, links: links };
    nodes.forEach(function (n) { n.bx = n.x; n.by = n.y; n.bz = n.z; n.x *= SPACE; n.y *= SPACE; n.z *= SPACE; });
  }

  // ---------- étiquettes 2D (HTML posé sur l'écran, au-dessus des boules) ----------
  var lblLayer = null, LBL = {}, tmpV = null;
  function lblEl(n) {
    var el = LBL[n.id];
    if (!el) {
      el = document.createElement("div"); el.textContent = n.label;
      el.style.cssText = "position:absolute;left:0;top:0;max-width:180px;padding:2px 8px;border-radius:8px;background:rgba(26,30,37,.93);" +
        "border:1px solid #2a313b;color:#e6e9ee;font:600 11.5px/1.25 Inter,system-ui,sans-serif;text-align:center;pointer-events:none;display:none;will-change:transform";
      lblLayer.appendChild(el); LBL[n.id] = el;
    }
    return el;
  }
  function updateLabels() {
    if (!active || !G || !lblLayer) { return; }
    var cam = G.camera(), W = host.clientWidth || 1000, H = host.clientHeight || 800, tf = Math.tan(cam.fov * Math.PI / 360), cp = cam.position;
    if (!tmpV) { tmpV = new THREE.Vector3(); }
    var dir = cam.getWorldDirection(tmpV), cand = [];
    graphData.nodes.forEach(function (n) {
      if (n.x === undefined || (window.DOM_OFF && DOM_OFF[n.domain])) { return; }
      var forced = n.id === selId || hoverIds[n.id];
      if (keep && !keep[n.id] && !hoverIds[n.id]) { return; }
      var depth = (n.x - cp.x) * dir.x + (n.y - cp.y) * dir.y + (n.z - cp.z) * dir.z;
      if (depth <= radius(n)) { return; }
      var px = radius(n) * H / (depth * tf);
      if (!forced && px < MIN_BALL_PX) { return; }
      cand.push({ n: n, px: px, forced: forced });
    });
    cand.sort(function (a, b) { return (b.forced - a.forced) || (b.px - a.px); });
    var shown = {};
    cand.slice(0, MAX_LABELS).forEach(function (c) {
      var n = c.n, p = G.graph2ScreenCoords(n.x, n.y, n.z);
      if (!c.forced && (p.x < -60 || p.x > W + 60 || p.y < -30 || p.y > H + 30)) { return; }
      var el = lblEl(n);
      el.style.display = "block";
      el.style.transform = "translate(" + Math.round(p.x) + "px," + Math.round(p.y - c.px / 2 - 5) + "px) translate(-50%,-100%)";
      el.style.borderColor = c.forced ? "#ee5c85" : "#2a313b";
      el.style.zIndex = c.forced ? 2 : 1;
      shown[n.id] = true;
    });
    for (var id in LBL) { if (!shown[id]) { LBL[id].style.display = "none"; } }
  }
  function loop() { if (!active) { return; } updateLabels(); raf = requestAnimationFrame(loop); }

  // ---------- sélection ----------
  // Exploration : la même que la 2D (window.exploration, app.js, liste « Exploration »).
  var X = null, cX = null;
  function focusSet(id) { X = window.exploration(id); return X.noeuds; }
  function refreshStyle() {
    if (!G) { return; }
    G.nodeColor(function (n) { return hoverIds[n.id] ? "rgba(238,92,133,1)" : rgba(n.color, keep && !keep[n.id] ? 0.06 : baseAlpha(n)); });
    G.linkColor(linkColor).linkWidth(function (l) { return keep && endpointsKept(l) ? 1.6 : 0.5; });
    G.nodeVisibility(nodeVisible).linkVisibility(linkVisible);
    repaintBic();
  }
  var INC_KEYS = { theoreme: 1, definition: 1, equivalence: 1, partie: 1 };
  function endpointsKept(l) {   // arête éclairée selon les modes d'exploration (une liaison bicolore : l'un de ses types suffit)
    if (!keep || !X) { return false; }
    var a = idOf(l.source), b = idOf(l.target), k = l.kind;
    if (l.keys && !estInc(k) && l.keys.some(function (x) { return INC_KEYS[x]; })) { k = "inclusion"; }
    return X.arete(a, b, k);
  }
  function estInc(k) { return k === "inclusion" || k === "equivalence" || k === "partie"; }
  function idOf(x) { return typeof x === "object" ? x.id : x; }
  function linkColor(l) {
    var c = EDGE_COL[edgeKeyOf(l)] || "#888";
    if (window.COLOR_MODE === "date" && window.dateColor) { c = window.dateColor(l.annee); }
    if (keep) { return endpointsKept(l) ? rgba(c, 0.95) : rgba(c, 0.03); }
    return rgba(c, 0.55);
  }
  function nodeVisible(n) { return !(window.DOM_OFF && DOM_OFF[n.domain]); }
  function linkVisible(l) {
    var ks = l.keys || [edgeKeyOf(l)];   // liaison bicolore : visible si l'un des types de la paire est coché (comme en 2D)
    if (window.EDGE_VIS && ks.every(function (k) { return EDGE_VIS[k] === false; })) { return false; }
    if (window.DEF && DEF.pure[l.id] && !DEF.all) { return false; }   // flèches définitoires pures : seulement si la case « définition » est cochée
    if (!showNeg && ks.every(function (k) { return k === "anti" || k === "conjecture" || k === "disjoint"; })) { return false; }
    return nodeVisible(nodesById[idOf(l.source)]) && nodeVisible(nodesById[idOf(l.target)]);
  }
  function select(n, fly) {
    selId = n.id; keep = focusSet(n.id); cSelId = selId; cKeep = keep; cX = X;
    if (window.markNav) { markNav("n", n.id); }
    refreshStyle();
    showPanel(nodeHtml(cy.getElementById(n.id).data()));
    hideFormulas();
    if (fly && n.x !== undefined) {
      var cp = G.camera().position, r = radius(n);
      var dx = cp.x - n.x, dy = cp.y - n.y, dz = cp.z - n.z, d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
      var k = (r * 4.6) / d;
      G.cameraPosition({ x: n.x + dx * k, y: n.y + dy * k, z: n.z + dz * k }, { x: n.x, y: n.y, z: n.z }, 900);
    }
  }
  function clearSel() { selId = null; keep = null; X = null; cSelId = null; cKeep = null; cX = null; refreshStyle(); showPanel(defaultPanel()); hideFormulas(); if (window.clearNav) { clearNav(); } }

  // ---------- forces ----------
  function collideForce() {
    var nodes = [];
    function f() {
      for (var i = 0; i < nodes.length; i++) {
        var a = nodes[i], ra = radius(a);
        for (var j = i + 1; j < nodes.length; j++) {
          var b = nodes[j], dx = b.x - a.x; var m = ra + radius(b) + 1.5;
          if (dx > m || dx < -m) { continue; }
          var dy = b.y - a.y; if (dy > m || dy < -m) { continue; }
          var dz = b.z - a.z; if (dz > m || dz < -m) { continue; }
          var d2 = dx * dx + dy * dy + dz * dz;
          if (d2 >= m * m || d2 === 0) { continue; }
          var d = Math.sqrt(d2), s = (m - d) / d * 0.5;
          a.vx -= dx * s; a.vy -= dy * s; a.vz -= dz * s; b.vx += dx * s; b.vy += dy * s; b.vz += dz * s;
        }
      }
    }
    f.initialize = function (n) { nodes = n; };
    return f;
  }

  function gravityForce(k) {
    var nodes = [];
    function f(alpha) { nodes.forEach(function (n) { n.vx -= n.x * k * alpha; n.vy -= n.y * k * alpha; n.vz -= n.z * k * alpha; }); }
    f.initialize = function (n) { nodes = n; };
    return f;
  }
  // ---------- liaisons bicolores : un segment de chaque couleur (cS côté A, cT côté B) + une pointe (cône) ou un « tee » (disque) à chaque bout ----------
  var BG = [15, 18, 22], GEO = null, MATS = {}, LINE_MAT = null, vA = null, vB = null, vD = null, vQ = null, vZ = null;
  function geos() {
    if (GEO) { return GEO; }
    var cone = new THREE.ConeGeometry(1.5, 4.6, 10); cone.translate(0, -2.3, 0); cone.rotateX(Math.PI / 2);   // pointe à l'origine, base derrière (−z)
    var tee = new THREE.CylinderGeometry(2.2, 2.2, 0.7, 14); tee.translate(0, -0.4, 0); tee.rotateX(Math.PI / 2);   // disque plaqué contre la boule
    LINE_MAT = new THREE.LineBasicMaterial({ vertexColors: true });
    vA = new THREE.Vector3(); vB = new THREE.Vector3(); vD = new THREE.Vector3(); vQ = new THREE.Quaternion(); vZ = new THREE.Vector3(0, 0, 1);
    return (GEO = { triangle: cone, tee: tee });
  }
  function mat(c) { return MATS[c] || (MATS[c] = new THREE.MeshBasicMaterial({ color: new THREE.Color(c) })); }
  function mix(c, a) {   // fondu vers le fond sombre (opacité a), pour garder des couleurs opaques et nettes
    var h = new THREE.Color(c), r = Math.round(255 * h.r * a + BG[0] * (1 - a)), g = Math.round(255 * h.g * a + BG[1] * (1 - a)), b = Math.round(255 * h.b * a + BG[2] * (1 - a));
    return "rgb(" + r + "," + g + "," + b + ")";
  }
  function bicColors(l) {
    var cS = l.cS, cT = l.cT;
    if (window.COLOR_MODE === "date" && window.dateColor) { cS = cT = window.dateColor(l.annee); }
    return [cS, cT];
  }
  function paintBic(obj, l) {
    var cs = bicColors(l), kept = keep ? endpointsKept(l) : true, la = keep ? (kept ? 0.95 : 0.04) : 0.9, aa = keep ? (kept ? 1 : 0.06) : 0.95;
    var line = obj.children[0], col = line.geometry.getAttribute("color"), a = new THREE.Color(mix(cs[0], la)), b = new THREE.Color(mix(cs[1], la));
    col.setXYZ(0, a.r, a.g, a.b); col.setXYZ(1, a.r, a.g, a.b); col.setXYZ(2, b.r, b.g, b.b); col.setXYZ(3, b.r, b.g, b.b); col.needsUpdate = true;
    obj.children[1].material = mat(mix(cs[0], aa)); obj.children[2].material = mat(mix(cs[1], aa));
  }
  function bicObject(l) {
    var g = geos(), geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(12), 3));
    geo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(12), 3));
    var line = new THREE.LineSegments(geo, LINE_MAT); line.frustumCulled = false;
    var grp = new THREE.Group(), mS = new THREE.Mesh(g[l.shS] || g.triangle, mat("#ffffff")), mT = new THREE.Mesh(g[l.shT] || g.triangle, mat("#ffffff"));
    mS.visible = l.shS !== "none"; mS.frustumCulled = false; mT.frustumCulled = false;
    grp.add(line); grp.add(mS); grp.add(mT); grp.__bic = l; BIC_OBJS.push(grp);
    paintBic(grp, l);
    return grp;
  }
  var BIC_OBJS = [];
  function bicUpdate(obj, c, l) {
    if (!l.bic || !obj.children || obj.children.length !== 3) { return false; }
    var s = c.start, e = c.end, dx = e.x - s.x, dy = e.y - s.y, dz = e.z - s.z, len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
    var P = obj.children[0].geometry.getAttribute("position"), A = P.array;
    A[0] = s.x; A[1] = s.y; A[2] = s.z; A[3] = A[6] = (s.x + e.x) / 2; A[4] = A[7] = (s.y + e.y) / 2; A[5] = A[8] = (s.z + e.z) / 2; A[9] = e.x; A[10] = e.y; A[11] = e.z;
    P.needsUpdate = true; obj.children[0].geometry.computeBoundingSphere();
    var rs = radius(l.source), rt = radius(l.target);
    vD.set(dx / len, dy / len, dz / len);
    vQ.setFromUnitVectors(vZ, vD);
    obj.children[2].position.set(e.x - vD.x * rt, e.y - vD.y * rt, e.z - vD.z * rt); obj.children[2].quaternion.copy(vQ);
    vD.negate(); vQ.setFromUnitVectors(vZ, vD);
    obj.children[1].position.set(s.x - vD.x * rs, s.y - vD.y * rs, s.z - vD.z * rs); obj.children[1].quaternion.copy(vQ);
    return true;
  }
  function repaintBic() { if (BIC_OBJS.length > 3 * (graphData ? graphData.links.length : 0) + 100) { BIC_OBJS = BIC_OBJS.filter(function (o) { return o.children.length === 3; }); } BIC_OBJS.forEach(function (o) { if (o.children.length === 3) { paintBic(o, o.__bic); } }); }

  function arrowPos(l) {
    var s = l.source, t = l.target;
    if (typeof s !== "object" || s.x === undefined) { return 0.9; }
    var len = Math.hypot(t.x - s.x, t.y - s.y, t.z - s.z) || 1;
    return Math.max(0.5, 1 - (radius(t) + 2) / len);
  }

  // ---------- montage ----------
  function create() {
    buildData();
    G = ForceGraph3D()(host)
      .backgroundColor("#0f1216")
      .graphData(graphData)
      .nodeRelSize(REL).nodeVal(function (n) { return 1 + n.sub; })
      .nodeResolution(12).nodeLabel(function () { return ""; })
      .nodeOpacity(1).showNavInfo(false)
            .linkThreeObject(function (l) { return l.bic ? bicObject(l) : null; }).linkThreeObjectExtend(false)
      .linkPositionUpdate(bicUpdate)
      .linkDirectionalArrowLength(function (l) { return l.bic ? 0 : 3.5; }).linkDirectionalArrowRelPos(arrowPos)
      .linkDirectionalArrowColor(linkColor)
      .linkOpacity(1)
      .onNodeClick(function (n) { select(n, true); })
      .onNodeHover(function (n) { if (n) { window.previewStart("n", n.id); } else { window.previewEnd(); } })
      .onLinkHover(function (l) { if (l) { window.previewStart("e", l.id); } else { window.previewEnd(); } })
      .onLinkClick(function (l) { showPanel(edgeHtml(window.edgeDataById(l.id))); hideFormulas(); if (window.markNav) { markNav("e", l.id); } })
      .onBackgroundClick(clearSel)
      .cooldownTicks(preset ? 0 : 260).warmupTicks(preset ? 0 : 60)
      .onEngineStop(function () { G.linkDirectionalArrowRelPos(arrowPos); });
    G.d3Force("link").distance(function (l) { return radius(l.source) + radius(l.target) + 8; });
    G.d3Force("charge").strength(function (n) { return -10 - 3 * radius(n); });
    G.d3Force("collide", collideForce());
    G.d3Force("gravity", gravityForce(0.12));
    refreshStyle();
    resize();
    setTimeout(function () { G.zoomToFit(800, 30); }, preset ? 300 : 2500);
  }
  function resize() { if (G) { G.width(host.clientWidth).height(host.clientHeight); } }

  function loadLibs(cb) {
    if (window.ForceGraph3D) { cb(); return; }
    var i = 0;
    (function next() {
      if (i >= LIBS.length) { cb(); return; }
      var s = document.createElement("script");
      s.src = LIBS[i++]; s.onload = next;
      s.onerror = function () { loading = false; btn.textContent = "3D indisponible"; };
      document.head.appendChild(s);
    })();
  }

  function setMode(on) {
    if (on === active) { return; }
    if (on) {
      if (loading) { return; }
      loading = true; btn.textContent = "Chargement…";
      loadLibs(function () {
        loading = false;
        active = true;
        document.getElementById("cy").style.display = "none";
        host.style.display = "block"; lblLayer.style.display = "block"; if (window.__zoom3d) { window.__zoom3d.box.style.display = "flex"; window.__zoom3d.rot.style.display = "flex"; }
        btn.textContent = "2D"; btn.classList.add("on");
        if (!G) { create(); } else { rebuildData(); }
        resize(); loop();
      });
    } else {
      active = false; cancelAnimationFrame(raf);
      host.style.display = "none"; lblLayer.style.display = "none"; if (window.__zoom3d) { window.__zoom3d.box.style.display = "none"; window.__zoom3d.rot.style.display = "none"; }
      document.getElementById("cy").style.display = "";
      btn.textContent = "3D"; btn.classList.remove("on");
      if (cy) { cy.resize(); }
    }
  }
  function rebuildData() {
    buildData(); G.graphData(graphData); refreshStyle();
  }

  function init() {
    var wrap = document.getElementById("cywrap");
    host = document.createElement("div"); host.id = "g3d";
    host.style.cssText = "position:absolute;inset:0;display:none;background:#0f1216;z-index:1";
    wrap.insertBefore(host, wrap.firstChild);
    lblLayer = document.createElement("div"); lblLayer.id = "lbl3d";
    lblLayer.style.cssText = "position:absolute;inset:0;overflow:hidden;pointer-events:none;display:none;z-index:2";
    wrap.insertBefore(lblLayer, host.nextSibling);
    var hudEl = document.getElementById("hud"); if (hudEl) { hudEl.style.zIndex = 5; }
    btn = document.createElement("button");
    btn.id = "mode3d"; btn.textContent = "3D"; btn.title = "Basculer entre la vue 2D et la vue 3D";
    var ctrl = document.querySelector("header .controls");
    ctrl.insertBefore(btn, ctrl.firstChild);
    btn.addEventListener("click", function () { setMode(!active); });
    window.addEventListener("resize", resize);
    if (window.ResizeObserver) { new ResizeObserver(resize).observe(host); }
    document.addEventListener("change", function (ev) {
      if (!active || !G) { return; }
      var t = ev.target;
      if (t.id === "colormode" || t.id === "graphmode") { setTimeout(rebuildData, 0); }
      else if (t.matches && t.matches("#legend input, #filterbody input")) { setTimeout(refreshStyle, 0); }
    });
    document.addEventListener("click", function (ev) {
      if (active && ev.target.closest && ev.target.closest("#fall, #fnone")) { setTimeout(refreshStyle, 50); }
    });
    // navigation depuis les liens de la fiche
    var g2d = window.goToNode;
    var ge2d = window.goToEdge;
    window.goToEdge = function (id) {
      if (!(active && G)) { ge2d(id); return; }
      if (window.sortirProuve && window.sortirProuve("e", id)) { rebuildData(); }
      var ed = window.edgeDataById(id), n = nodesById[ed.source] || nodesById[ed.from] || nodesById[ed.target];
      // lien d'un exemple (point) : les exemples ne sont pas dessinés en 3D, on affiche seulement la fiche de la relation
      if (n && ed) { var sv = NAV_SILENT; NAV_SILENT = true; try { select(n, true); } finally { NAV_SILENT = sv; } showPanel(ed.rkind ? relHtml(ed) : edgeHtml(ed)); hideFormulas(); markNav("e", id); }
    };
    window.goToNode = function (id) {
      if (active && G && !nodesById[id] && window.sortirProuve && window.sortirProuve("n", id)) { rebuildData(); }
      if (active && G && nodesById[id]) { select(nodesById[id], true); } else { g2d(id); }
    };
    // barre de zoom sous la légende
    var zb = document.createElement("div");
    zb.id = "zoom3d";
    zb.style.cssText = "display:none;align-items:center;gap:6px;background:rgba(26,30,37,.95);border:1px solid #2a313b;border-radius:12px;padding:6px 10px;color:#e6e9ee;font:12px Inter,system-ui,sans-serif";
    zb.innerHTML = "<button type='button' id='zout' title='Dézoomer' style='width:24px;height:24px;border-radius:6px;cursor:pointer'>−</button>" +
      "<input id='zrange' type='range' min='0' max='100' step='0.5' value='50' style='width:120px;accent-color:#ee5c85'/>" +
      "<button type='button' id='zin' title='Zoomer' style='width:24px;height:24px;border-radius:6px;cursor:pointer'>+</button>";
    var rbx = document.createElement("div");
    rbx.id = "rot3d";
    rbx.style.cssText = "display:none;flex-direction:column;gap:4px;background:rgba(26,30,37,.95);border:1px solid #2a313b;border-radius:12px;padding:6px 10px;color:#e6e9ee;font:12px Inter,system-ui,sans-serif;align-items:stretch";
    rbx.innerHTML = "<label style='display:flex;align-items:center;gap:6px;justify-content:space-between' title='Rotation autour de l axe vertical'>↻ cap<input id='razi' type='range' min='-180' max='180' step='1' value='0' style='width:120px;accent-color:#ee5c85'/></label>" +
      "<label style='display:flex;align-items:center;gap:6px;justify-content:space-between' title='Inclinaison de la vue (haut / bas)'>⤒ inclinaison<input id='rele' type='range' min='-89' max='89' step='1' value='0' style='width:120px;accent-color:#ee5c85'/></label>";
    (document.getElementById("echelles") || hudEl || wrap).appendChild(zb);
    var zr = zb.querySelector("#zrange"), ZMIN = 8, ZMAX = 4000;
    function camDist() { var c = G.camera().position, t = G.controls().target; return Math.hypot(c.x - t.x, c.y - t.y, c.z - t.z) || 1; }
    function setDist(d) {
      d = Math.max(ZMIN, Math.min(ZMAX, d));
      var c = G.camera().position, t = G.controls().target, k = d / camDist();
      G.cameraPosition({ x: t.x + (c.x - t.x) * k, y: t.y + (c.y - t.y) * k, z: t.z + (c.z - t.z) * k }, { x: t.x, y: t.y, z: t.z }, 0);
    }
    function syncZoom() { if (!G) { return; } var d = Math.max(ZMIN, Math.min(ZMAX, camDist())); zr.value = 100 * (1 - Math.log(d / ZMIN) / Math.log(ZMAX / ZMIN)); }
    zr.addEventListener("input", function () { setDist(ZMIN * Math.pow(ZMAX / ZMIN, 1 - zr.value / 100)); });
    zb.querySelector("#zin").addEventListener("click", function () { if (G) { setDist(camDist() / 1.4); syncZoom(); } });
    zb.querySelector("#zout").addEventListener("click", function () { if (G) { setDist(camDist() * 1.4); syncZoom(); } });
    (document.getElementById("echelles") || hudEl || wrap).appendChild(rbx);
    var ra = rbx.querySelector("#razi"), re = rbx.querySelector("#rele");
    function orient() {   // angles de la caméra autour du point visé : cap (azimut) et inclinaison
      var c = G.camera().position, t = G.controls().target, dx = c.x - t.x, dy = c.y - t.y, dz = c.z - t.z, r = Math.hypot(dx, dy, dz) || 1;
      return { r: r, a: Math.atan2(dx, dz) * 180 / Math.PI, e: Math.asin(Math.max(-1, Math.min(1, dy / r))) * 180 / Math.PI };
    }
    function setOrient(a, e) {
      var o = orient(), t = G.controls().target, A = a * Math.PI / 180, E = e * Math.PI / 180;
      G.cameraPosition({ x: t.x + o.r * Math.cos(E) * Math.sin(A), y: t.y + o.r * Math.sin(E), z: t.z + o.r * Math.cos(E) * Math.cos(A) }, { x: t.x, y: t.y, z: t.z }, 0);
    }
    function syncRot() { if (!G) { return; } var o = orient(); ra.value = o.a; re.value = o.e; }
    ra.addEventListener("input", function () { setOrient(+ra.value, +re.value); });
    re.addEventListener("input", function () { setOrient(+ra.value, +re.value); });
    window.__zoom3d = { box: zb, rot: rbx, sync: syncZoom };
    setInterval(function () { if (active && G) { if (document.activeElement !== zr) { syncZoom(); } if (document.activeElement !== ra && document.activeElement !== re) { syncRot(); } } }, 300);

    // barre d'espacement : met à l'échelle toutes les distances entre nœuds (2D et 3D)
    var eb = document.createElement("div");
    eb.id = "espace";
    eb.style.cssText = "display:flex;align-items:center;gap:6px;background:rgba(26,30,37,.95);border:1px solid #2a313b;border-radius:12px;padding:6px 10px;color:#e6e9ee;font:12px Inter,system-ui,sans-serif";
    eb.innerHTML = "<span title='Écarter ou rapprocher tous les nœuds'>↔ espacement</span>" +
      "<input id='esprange' type='range' min='20' max='400' step='1' value='100' style='width:110px;accent-color:#ee5c85'/>" +
      "<span id='espval' style='min-width:36px;text-align:right'>100 %</span>";
    (document.getElementById("echelles") || hudEl || wrap).appendChild(eb);
    var er = eb.querySelector("#esprange"), ev = eb.querySelector("#espval");
    function appliquerEspace(k) {
      SPACE = k; ev.textContent = Math.round(k * 100) + " %";
      if (cy) {   // 2D
        cy.batch(function () {
          cy.nodes().forEach(function (n) {
            var b = n.scratch("bpos"); if (!b) { b = { x: n.position("x") / (n.scratch("bk") || 1), y: n.position("y") / (n.scratch("bk") || 1) }; n.scratch("bpos", b); }
            n.position({ x: b.x * k, y: b.y * k }); n.scratch("bk", k);
          });
        });
      }
      if (G && graphData) {   // 3D
        graphData.nodes.forEach(function (n) { n.x = n.bx * k; n.y = n.by * k; n.z = n.bz * k; if (n.fx !== undefined && n.fx !== null) { n.fx = n.x; n.fy = n.y; n.fz = n.z; } });
        G.refresh && G.refresh();
      }
    }
    er.addEventListener("input", function () { appliquerEspace(er.value / 100); });
    eb.addEventListener("dblclick", function () { er.value = 100; appliquerEspace(1); });
    window.__espace = { reset: function () { SPACE = 1; er.value = 100; ev.textContent = "100 %"; if (cy) { cy.nodes().forEach(function (n) { n.removeScratch("bpos"); n.removeScratch("bk"); }); } } };
    var rb = window.rebuild;
    window.rebuild = function () { rb.apply(this, arguments); window.__espace.reset(); if (active && G) { rebuildData(); } };
  }
  window.__hover3d = { screen: function (id) { var n = nodesById[id], c = G && n && G.graph2ScreenCoords(n.x, n.y, n.z), r = host.getBoundingClientRect(); return c ? [r.left + c.x, r.top + c.y] : null; }, focus: function (id) { selId = id; keep = focusSet(id); refreshStyle(); }, unfocus: function () { selId = cSelId; keep = cKeep; X = cX; refreshStyle(); },
    selectionner: function (id) { if (nodesById[id]) { select(nodesById[id], false); } },
    eclaires: function () { return keep ? Object.keys(keep).length : 0; },
    reexplore: function () { if (cSelId) { selId = cSelId; keep = cKeep = focusSet(cSelId); cX = X; refreshStyle(); } }, active: function () { return active && !!G; }, set: function (ids) { hoverIds = {}; ids.forEach(function (i) { hoverIds[i] = true; }); refreshStyle(); } };
  var cs2d = window.clearSelection;
  window.clearSelection = function () { if (active && G) { clearSel(); } else { cs2d(); } };
  window.__g3d = function () { return graphData; };
  // pour les tests et les captures : place la caméra face à la liaison `id` (à `dist` de son milieu) et renvoie son milieu à l'écran
  window.__link3d = function (id, dist) {
    var l = graphData.links.filter(function (x) { return x.id === id; })[0];
    if (!G || !l) { return null; }
    var s = l.source, t = l.target, m = { x: (s.x + t.x) / 2, y: (s.y + t.y) / 2, z: (s.z + t.z) / 2 };
    var dx = t.x - s.x, dy = t.y - s.y, dz = t.z - s.z, L = Math.hypot(dx, dy, dz) || 1;
    // direction de vue perpendiculaire à la liaison
    var px = -dz, py = 0, pz = dx, pl = Math.hypot(px, pz); if (pl < 1e-6) { px = 1; pz = 0; pl = 1; }
    var d = dist || L * 1.3;
    G.cameraPosition({ x: m.x + px / pl * d, y: m.y + 0.15 * d, z: m.z + pz / pl * d }, m, 0);
    var c = G.graph2ScreenCoords(m.x, m.y, m.z), r = host.getBoundingClientRect();
    return [r.left + c.x, r.top + c.y];
  };
  window.__g3dReady = function () { return !!G; };
  init();
})();
