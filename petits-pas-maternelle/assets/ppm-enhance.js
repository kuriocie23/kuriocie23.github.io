/* Petits Pas Maternelle — labyrinthes lisibles, tableaux allégés, titres et domaines. */
(function () {
  "use strict";

  var DOMAIN_MAP = {
    "Découverte du monde": "Temps, topologie et vivant",
    "Nombres & Logique": "Nombres, décomposition et algorithmes",
    "Nombres & Décomposition": "Nombres, décomposition et algorithmes",
    "Graphisme & Arts": "Geste graphique et formes",
    "Geste graphique": "Geste graphique et formes",
    "Phonologie & Langage": "Langage, phonologie et écrit",
    "Explorer le monde": "Temps, topologie et vivant"
  };

  var SERIES_FIX = {
    "Labyrinthe scénarisé": ["Le chemin de la voiture", "Le grand labyrinthe de la ville"],
    "Le jeu des ombres": ["Les ombres des animaux", "Les ombres en défi"]
  };

  function mulberry32(a) {
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashSeed(text) {
    var h = 2166136261;
    for (var i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mazeSize(section, niveau) {
    if (section === "PS") return niveau === "defi" ? [5, 4] : [4, 4];
    if (section === "GS") return niveau === "facile" ? [6, 5] : [7, 6];
    return niveau === "facile" ? [5, 4] : [6, 5];
  }

  function buildMaze(cols, rows, seed) {
    var rand = mulberry32(seed);
    var cells = [];
    var r, c, i;
    for (r = 0; r < rows; r++) {
      cells[r] = [];
      for (c = 0; c < cols; c++) {
        cells[r][c] = { n: true, e: true, s: true, w: true, seen: false };
      }
    }
    var stack = [[0, 0]];
    cells[0][0].seen = true;
    var dirs = [
      [0, -1, "n", "s"],
      [1, 0, "e", "w"],
      [0, 1, "s", "n"],
      [-1, 0, "w", "e"]
    ];
    while (stack.length) {
      var cur = stack[stack.length - 1];
      var opts = [];
      for (i = 0; i < dirs.length; i++) {
        var nc = cur[0] + dirs[i][0];
        var nr = cur[1] + dirs[i][1];
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && !cells[nr][nc].seen) {
          opts.push(dirs[i]);
        }
      }
      if (!opts.length) {
        stack.pop();
        continue;
      }
      var d = opts[Math.floor(rand() * opts.length)];
      var nx = cur[0] + d[0];
      var ny = cur[1] + d[1];
      cells[cur[1]][cur[0]][d[2]] = false;
      cells[ny][nx][d[3]] = false;
      cells[ny][nx].seen = true;
      stack.push([nx, ny]);
    }
    cells[0][0].w = false;
    cells[rows - 1][cols - 1].e = false;
    return cells;
  }

  function neighbors(cells, x, y) {
    var cols = cells[0].length;
    var rows = cells.length;
    var out = [];
    if (!cells[y][x].n && y > 0) out.push([x, y - 1]);
    if (!cells[y][x].s && y < rows - 1) out.push([x, y + 1]);
    if (!cells[y][x].w && x > 0) out.push([x - 1, y]);
    if (!cells[y][x].e && x < cols - 1) out.push([x + 1, y]);
    return out;
  }

  function solveMaze(cells) {
    var cols = cells[0].length;
    var rows = cells.length;
    var start = [0, 0];
    var goal = [cols - 1, rows - 1];
    var q = [start];
    var prev = {};
    prev["0,0"] = null;
    var paths = 0;
    var found = null;
    while (q.length) {
      var cur = q.shift();
      if (cur[0] === goal[0] && cur[1] === goal[1]) {
        paths += 1;
        if (!found) found = cur;
        continue;
      }
      var nbs = neighbors(cells, cur[0], cur[1]);
      for (var i = 0; i < nbs.length; i++) {
        var key = nbs[i][0] + "," + nbs[i][1];
        if (prev[key] !== undefined) continue;
        prev[key] = cur;
        q.push(nbs[i]);
      }
    }
    var path = [];
    var node = goal;
    if (prev[goal[0] + "," + goal[1]] === undefined && !(goal[0] === 0 && goal[1] === 0)) {
      return { path: [], unique: false, reachable: false };
    }
    while (node) {
      path.push(node);
      node = prev[node[0] + "," + node[1]];
    }
    path.reverse();
    return { path: path, unique: path.length > 1, reachable: path.length > 1 };
  }

  function rockSvg(x, y, s) {
    return (
      '<g transform="translate(' + x + "," + y + ')">' +
      '<ellipse cx="' + s * 0.5 + '" cy="' + s * 0.62 + '" rx="' + s * 0.34 + '" ry="' + s * 0.22 + '" fill="#c5b39a" stroke="#5a3a24" stroke-width="1.6"/>' +
      '<path d="M' + s * 0.22 + " " + s * 0.58 + " L" + s * 0.38 + " " + s * 0.34 + " L" + s * 0.62 + " " + s * 0.4 + " L" + s * 0.74 + " " + s * 0.6 + '" fill="#d9cbb6" stroke="#5a3a24" stroke-width="1.5" stroke-linejoin="round"/>' +
      "</g>"
    );
  }

  function carSvg(x, y) {
    return (
      '<g transform="translate(' + x + "," + y + ')">' +
      '<rect x="4" y="18" width="54" height="18" rx="7" fill="#e2574c" stroke="#5a3a24" stroke-width="1.8"/>' +
      '<path d="M14 18 L22 6 H42 L50 18 Z" fill="#e2574c" stroke="#5a3a24" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<rect x="24" y="9" width="8" height="8" rx="1.5" fill="#d7f1f6" stroke="#5a3a24" stroke-width="1.3"/>' +
      '<rect x="34" y="9" width="8" height="8" rx="1.5" fill="#d7f1f6" stroke="#5a3a24" stroke-width="1.3"/>' +
      '<circle cx="16" cy="36" r="6" fill="#3d2b1f"/><circle cx="46" cy="36" r="6" fill="#3d2b1f"/>' +
      '<circle cx="16" cy="36" r="2.4" fill="#fff"/><circle cx="46" cy="36" r="2.4" fill="#fff"/>' +
      '<text x="31" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#2f6b3a">DÉPART</text>' +
      "</g>"
    );
  }

  function houseSvg(x, y) {
    return (
      '<g transform="translate(' + x + "," + y + ')">' +
      '<polygon points="8,24 32,6 56,24" fill="#c84b31" stroke="#5a3a24" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<rect x="14" y="24" width="36" height="26" fill="#fff3e0" stroke="#5a3a24" stroke-width="1.8"/>' +
      '<rect x="28" y="34" width="9" height="16" fill="#8d5524" stroke="#5a3a24" stroke-width="1.4"/>' +
      '<rect x="18" y="30" width="7" height="7" fill="#d7f1f6" stroke="#5a3a24" stroke-width="1.2"/>' +
      '<rect x="40" y="30" width="7" height="7" fill="#d7f1f6" stroke="#5a3a24" stroke-width="1.2"/>' +
      '<text x="32" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#2f6b3a">ARRIVÉE</text>' +
      "</g>"
    );
  }

  function drawMaze(cells, path, showAnswer) {
    var cols = cells[0].length;
    var rows = cells.length;
    var cell = Math.min(78, Math.floor(500 / cols), Math.floor(430 / rows));
    var gridW = cols * cell;
    var gridH = rows * cell;
    var ox = 150;
    var oy = 250;
    var svg = "";
    svg += '<rect x="48" y="228" width="698" height="760" rx="22" fill="#fffdf8" stroke="#c9b79a" stroke-width="1.8"/>';
    svg += '<rect x="78" y="244" width="638" height="46" rx="12" fill="#f4efe4" stroke="#8a5a36" stroke-width="1.4"/>';
    svg += '<text x="397" y="273" text-anchor="middle" font-size="17" font-weight="700" fill="#2c241c">Aide la voiture à rejoindre la maison.</text>';
    svg += carSvg(62, oy + 8);
    svg += houseSvg(ox + gridW + 18, oy + gridH - cell - 8);
    svg += '<rect x="' + ox + '" y="' + oy + '" width="' + gridW + '" height="' + gridH + '" fill="#fffaf1"/>';

    var r, c;
    for (r = 0; r < rows; r++) {
      for (c = 0; c < cols; c++) {
        var dead = neighbors(cells, c, r).length === 1 && !(c === 0 && r === 0) && !(c === cols - 1 && r === rows - 1);
        if (dead) svg += rockSvg(ox + c * cell + cell * 0.18, oy + r * cell + cell * 0.18, cell * 0.64);
      }
    }

    var wall = 'stroke="#3b2d26" stroke-width="5.5" stroke-linecap="round"';
    for (r = 0; r < rows; r++) {
      for (c = 0; c < cols; c++) {
        var x = ox + c * cell;
        var y = oy + r * cell;
        var cellWalls = cells[r][c];
        if (cellWalls.n) svg += '<line x1="' + x + '" y1="' + y + '" x2="' + (x + cell) + '" y2="' + y + '" ' + wall + "/>";
        if (cellWalls.w) svg += '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y + cell) + '" ' + wall + "/>";
        if (c === cols - 1 && cellWalls.e) svg += '<line x1="' + (x + cell) + '" y1="' + y + '" x2="' + (x + cell) + '" y2="' + (y + cell) + '" ' + wall + "/>";
        if (r === rows - 1 && cellWalls.s) svg += '<line x1="' + x + '" y1="' + (y + cell) + '" x2="' + (x + cell) + '" y2="' + (y + cell) + '" ' + wall + "/>";
      }
    }

    svg += '<circle cx="' + (ox + cell / 2) + '" cy="' + (oy + cell / 2) + '" r="7" fill="#2f6b3a"/>';
    svg += '<circle cx="' + (ox + (cols - 0.5) * cell) + '" cy="' + (oy + (rows - 0.5) * cell) + '" r="7" fill="#c84b31"/>';

    if (showAnswer && path.length) {
      var pts = path
        .map(function (p) {
          return ox + (p[0] + 0.5) * cell + "," + (oy + (p[1] + 0.5) * cell);
        })
        .join(" ");
      svg += '<polyline points="' + pts + '" fill="none" stroke="#c84b31" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>';
    }
    return svg;
  }

  function shapeSvg(kind, cx, cy, color) {
    if (kind === "star") {
      return '<polygon points="' + cx + "," + (cy - 22) + " " + (cx + 7) + "," + (cy - 6) + " " + (cx + 22) + "," + (cy - 6) + " " + (cx + 10) + "," + (cy + 5) + " " + (cx + 14) + "," + (cy + 22) + " " + cx + "," + (cy + 12) + " " + (cx - 14) + "," + (cy + 22) + " " + (cx - 10) + "," + (cy + 5) + " " + (cx - 22) + "," + (cy - 6) + " " + (cx - 7) + "," + (cy - 6) + '" fill="' + color + '" stroke="#3d2b1f" stroke-width="1.8" stroke-linejoin="round"/>';
    }
    if (kind === "heart") {
      return '<path d="M' + cx + " " + (cy + 18) + " C" + (cx - 28) + " " + (cy - 2) + " " + (cx - 16) + " " + (cy - 24) + " " + cx + " " + (cy - 10) + " C" + (cx + 16) + " " + (cy - 24) + " " + (cx + 28) + " " + (cy - 2) + " " + cx + " " + (cy + 18) + ' Z" fill="' + color + '" stroke="#3d2b1f" stroke-width="1.8"/>';
    }
    if (kind === "square") {
      return '<rect x="' + (cx - 18) + '" y="' + (cy - 18) + '" width="36" height="36" rx="4" fill="' + color + '" stroke="#3d2b1f" stroke-width="1.8"/>';
    }
    return '<circle cx="' + cx + '" cy="' + cy + '" r="20" fill="' + color + '" stroke="#3d2b1f" stroke-width="1.8"/>';
  }

  function drawTable(showAnswer) {
    var colors = [
      ["CORAIL", "#e76f51"],
      ["TURQUOISE", "#2a9d8f"],
      ["OR", "#e9c46a"]
    ];
    var shapes = [
      ["star", "ÉTOILE"],
      ["heart", "CŒUR"],
      ["square", "CARRÉ"]
    ];
    var svg = "";
    svg += '<rect x="48" y="228" width="698" height="760" rx="22" fill="#fffdf8" stroke="#c9b79a" stroke-width="1.8"/>';
    svg += '<rect x="78" y="244" width="638" height="58" rx="12" fill="#f4efe4" stroke="#8a5a36" stroke-width="1.4"/>';
    svg += '<text x="397" y="268" text-anchor="middle" font-size="17" font-weight="700" fill="#2c241c">Le lapin prépare le goûter : suis la forme de la ligne</text>';
    svg += '<text x="397" y="290" text-anchor="middle" font-size="17" font-weight="700" fill="#2c241c">et la couleur de la colonne, puis dessine dans la case.</text>';

    var originX = 168;
    var originY = 340;
    var size = 150;
    var i, j;
    svg += '<rect x="' + originX + '" y="' + originY + '" width="' + size + '" height="78" fill="#fff" stroke="#3d2b1f" stroke-width="2"/>';
    svg += '<circle cx="' + (originX + 75) + '" cy="' + (originY + 40) + '" r="16" fill="#f6c945" stroke="#3d2b1f" stroke-width="1.6"/>';
    for (i = 0; i < 3; i++) {
      var hx = originX + size + i * size;
      svg += '<rect x="' + hx + '" y="' + originY + '" width="' + size + '" height="78" fill="#fff" stroke="#3d2b1f" stroke-width="2"/>';
      svg += '<circle cx="' + (hx + 75) + '" cy="' + (originY + 30) + '" r="16" fill="' + colors[i][1] + '" stroke="#3d2b1f" stroke-width="1.6"/>';
      svg += '<text x="' + (hx + 75) + '" y="' + (originY + 64) + '" text-anchor="middle" font-size="14" font-weight="700" fill="#1f2a36">' + colors[i][0] + "</text>";
    }
    for (j = 0; j < 3; j++) {
      var hy = originY + 78 + j * size;
      svg += '<rect x="' + originX + '" y="' + hy + '" width="' + size + '" height="' + size + '" fill="#fff" stroke="#3d2b1f" stroke-width="2"/>';
      svg += shapeSvg(shapes[j][0], originX + 75, hy + 62, "#f4efe4");
      svg += '<text x="' + (originX + 75) + '" y="' + (hy + 118) + '" text-anchor="middle" font-size="14" font-weight="700" fill="#1f2a36">' + shapes[j][1] + "</text>";
      for (i = 0; i < 3; i++) {
        var cx = originX + size + i * size;
        svg += '<rect x="' + cx + '" y="' + hy + '" width="' + size + '" height="' + size + '" fill="#fffdf8" stroke="#3d2b1f" stroke-width="2"/>';
        if (showAnswer) svg += shapeSvg(shapes[j][0], cx + 75, hy + 75, colors[i][1]);
        else svg += '<text x="' + (cx + 75) + '" y="' + (hy + 84) + '" text-anchor="middle" font-size="28" fill="#c9b79a">?</text>';
      }
    }
    svg += '<text x="397" y="960" text-anchor="middle" font-size="15" fill="#3d4a46">Neuf cases seulement : une forme, une couleur, un croisement.</text>';
    return svg;
  }

  function svgText(svg) {
    return (svg && (svg.textContent || "")) || "";
  }

  function isMaze(svg) {
    var label = (svg.getAttribute("aria-label") || "") + " " + svgText(svg);
    return /labyrinthe/i.test(label);
  }

  function isBigTable(svg) {
    var root = document.getElementById("worksheet-generator-root");
    var type = (root && root.getAttribute("data-type")) || "";
    var title = (root && root.getAttribute("data-title")) || "";
    var label = (svg.getAttribute("aria-label") || "") + " " + svgText(svg) + " " + title + " " + type;
    if (!/tableau à double entrée|tableau formes et couleurs|t12-tableau/i.test(label)) return false;
    var texts = svg.querySelectorAll("text");
    var emptyish = 0;
    svg.querySelectorAll("rect").forEach(function (rect) {
      var w = Number(rect.getAttribute("width") || 0);
      var h = Number(rect.getAttribute("height") || 0);
      if (w >= 90 && h >= 90) emptyish += 1;
    });
    return emptyish >= 12 || /4\s*[×x]\s*4/.test(label) || texts.length > 8;
  }

  function keepChrome(svg) {
    var clone = svg.cloneNode(true);
    var kids = Array.prototype.slice.call(clone.childNodes);
    kids.forEach(function (node) {
      if (node.nodeType !== 1) return;
      var tag = node.tagName.toLowerCase();
      if (tag === "g") {
        var t = node.textContent || "";
        var transform = node.getAttribute("transform") || "";
        if (/translate\(12 166\)/.test(transform) || /À deux/.test(t)) {
          if (/translate\(12 166\)/.test(transform)) node.remove();
        }
      }
    });
    return clone;
  }

  function rewriteTitle(svg) {
    var texts = Array.prototype.slice.call(svg.querySelectorAll("text"));
    for (var i = 0; i < texts.length - 1; i++) {
      var a = (texts[i].textContent || "").trim();
      var b = (texts[i + 1].textContent || "").trim();
      if (/\(\s*4\s*[×x]\s*$/.test(a) && /^4\)$/.test(b)) {
        texts[i].textContent = "Tableau formes et couleurs";
        texts[i + 1].textContent = "";
        svg.setAttribute("aria-label", "Tableau formes et couleurs");
      }
    }
  }

  function rewriteDomains(svg) {
    svg.querySelectorAll("text").forEach(function (node) {
      var t = (node.textContent || "").trim();
      if (DOMAIN_MAP[t]) node.textContent = DOMAIN_MAP[t];
    });
  }

  function rewriteConsignes(svg, maze) {
    svg.querySelectorAll("text").forEach(function (node) {
      var t = node.textContent || "";
      if (maze && /rochers/i.test(t)) {
        node.textContent = t.replace(/rochers/gi, "murs");
      }
      if (/dessine et colorie dans chaque case/i.test(t)) {
        node.textContent = "puis dessine la forme à la bonne couleur.";
      }
      if (/Observe la forme de la ligne/i.test(t)) {
        node.textContent = "Le lapin prépare le goûter : suis la ligne et la colonne,";
      }
    });
  }

  function polishIcons(svg) {
    svg.querySelectorAll("[stroke='#1F2937'], [stroke='#1f2937']").forEach(function (node) {
      node.setAttribute("stroke", "#3d2b1f");
    });
  }

  function enhanceSvg(svg, showAnswer) {
    if (!svg || svg.getAttribute("data-ppm-enhanced") === "1") return;
    if (svg.querySelector("[data-ppm-maze], [data-ppm-table]")) {
      svg.setAttribute("data-ppm-enhanced", "1");
      return;
    }
    rewriteTitle(svg);
    rewriteDomains(svg);
    polishIcons(svg);

    var root = document.getElementById("worksheet-generator-root");
    var section = (root && root.getAttribute("data-section")) || "MS";
    var niveauEl = document.getElementById("gen-niveau");
    var niveau = (niveauEl && niveauEl.value) || "standard";
    var seedAttr = (root && root.getAttribute("data-seed")) || "1";
    var variant = svg.getAttribute("data-variant-seed") || "";
    var seed = hashSeed(seedAttr + "|" + section + "|" + niveau + "|" + variant + "|" + (showAnswer ? "ans" : "exo"));

    if (isMaze(svg)) {
      var size = mazeSize(section, niveau);
      var cells = buildMaze(size[0], size[1], seed);
      var solved = solveMaze(cells);
      if (!solved.unique) {
        cells = buildMaze(size[0], size[1], seed + 17);
        solved = solveMaze(cells);
      }
      var mazeGroup = svg.querySelector('g[transform="translate(12 166) scale(.97)"]') || svg.querySelector('g[transform="translate(12 166)"]');
      if (mazeGroup) mazeGroup.remove();
      var holder = document.createElementNS("http://www.w3.org/2000/svg", "g");
      holder.setAttribute("data-ppm-maze", "1");
      holder.setAttribute("data-unique-path", solved.unique ? "1" : "0");
      holder.innerHTML = drawMaze(cells, solved.path, showAnswer);
      var footer = null;
      svg.querySelectorAll("rect").forEach(function (rect) {
        if (rect.getAttribute("y") === "1034") footer = rect;
      });
      if (footer) svg.insertBefore(holder, footer);
      else svg.appendChild(holder);
      rewriteConsignes(svg, true);
      svg.setAttribute("data-ppm-enhanced", "1");
      svg.setAttribute("data-maze-unique", solved.unique ? "1" : "0");
      return;
    }

    if (isBigTable(svg)) {
      var tableGroup = svg.querySelector('g[transform="translate(12 166) scale(.97)"]') || svg.querySelector('g[transform="translate(12 166)"]');
      if (tableGroup) tableGroup.remove();
      var tableHolder = document.createElementNS("http://www.w3.org/2000/svg", "g");
      tableHolder.setAttribute("data-ppm-table", "1");
      tableHolder.innerHTML = drawTable(showAnswer);
      var foot = null;
      svg.querySelectorAll("rect").forEach(function (rect) {
        if (rect.getAttribute("y") === "1034") foot = rect;
      });
      if (foot) svg.insertBefore(tableHolder, foot);
      else svg.appendChild(tableHolder);
      rewriteConsignes(svg, false);
      rewriteTitle(svg);
      svg.setAttribute("data-ppm-enhanced", "1");
      return;
    }

    svg.setAttribute("data-ppm-enhanced", "1");
  }

  function enhanceAll(force) {
    var answerOn = document.getElementById("chk-answer-key");
    var showAnswer = !!(answerOn && answerOn.checked);
    document.querySelectorAll("#ws-svg-container svg, #ws-answer-svg svg").forEach(function (svg) {
      if (svg.getAttribute("data-ppm-enhanced") === "1") return;
      var isAnswer = !!svg.closest("#ws-answer-svg") || showAnswer;
      enhanceSvg(svg, isAnswer);
    });
    fixSeries();
    fixPageTitle();
  }

  function fixPageTitle() {
    var h1 = document.querySelector("main h1");
    if (h1 && /Tableau à double entrée \(4\s*[×x]\s*4\)/.test(h1.textContent || "")) {
      h1.textContent = h1.textContent.replace(/Tableau à double entrée \(4\s*[×x]\s*4\)/, "Tableau formes et couleurs");
    }
  }

  function fixSeries() {
    var cards = document.querySelectorAll("[data-series-btn] small");
    if (cards.length < 4) return;
    var labels = Array.prototype.map.call(cards, function (n) {
      return (n.textContent || "").trim();
    });
    if (labels[1] && labels[1] === labels[3]) {
      var pair = SERIES_FIX[labels[1]] || [labels[1] + " · reprise", labels[1] + " · défi"];
      cards[1].textContent = pair[0];
      cards[3].textContent = pair[1];
    }
    cards.forEach(function (node, idx) {
      var t = (node.textContent || "").trim();
      if (/Tableau à double entrée/i.test(t) || /Tableau formes et couleurs/i.test(t)) {
        node.textContent = ["Le goûter du lapin", "Formes et couleurs", "La grille du marché", "Le défi des croisements"][idx] || t;
      }
    });
  }

  function setupMobileChrome() {
    if (!document.getElementById("worksheet-generator-root")) return;
    document.body.classList.add("ppm-fiche-page", "ppm-zoom-2");
    var root = document.getElementById("worksheet-generator-root");
    if (!document.querySelector(".ppm-zoom-bar")) {
      var bar = document.createElement("div");
      bar.className = "ppm-zoom-bar no-print";
      bar.innerHTML = '<span>Aperçu de la fiche</span><span><button type="button" data-zoom="1" aria-label="Réduire">−</button> <button type="button" data-zoom="3" aria-label="Agrandir">+</button></span>';
      root.insertBefore(bar, root.firstChild);
      bar.addEventListener("click", function (ev) {
        var btn = ev.target.closest("[data-zoom]");
        if (!btn) return;
        var next = Number(btn.getAttribute("data-zoom"));
        var current = document.body.classList.contains("ppm-zoom-3") ? 3 : document.body.classList.contains("ppm-zoom-1") ? 1 : 2;
        current = Math.max(1, Math.min(3, current + (next === 3 ? 1 : -1)));
        document.body.classList.remove("ppm-zoom-1", "ppm-zoom-2", "ppm-zoom-3");
        document.body.classList.add("ppm-zoom-" + current);
      });
    }
    if (!document.querySelector(".ppm-options")) {
      var details = document.createElement("details");
      details.className = "ppm-options no-print";
      details.innerHTML = "<summary>Corrigé, encre et variante</summary><div class='ppm-options-row'></div>";
      var row = details.querySelector(".ppm-options-row");
      var secondary = root.querySelector(".toolbar-secondary");
      var extras = root.querySelectorAll(".toolbar-primary .btn-secondary");
      if (secondary) {
        Array.prototype.slice.call(secondary.children).forEach(function (child) {
          row.appendChild(child);
        });
      }
      extras.forEach(function (btn, idx) {
        if (idx >= 1) row.appendChild(btn);
      });
      root.appendChild(details);
    }
  }

  function inlineSvgImages(svg) {
    var images = Array.prototype.slice.call(svg.querySelectorAll("image"));
    return Promise.all(
      images.map(function (img) {
        var href = img.getAttribute("href") || img.getAttribute("xlink:href");
        if (!href || href.indexOf("data:") === 0) return Promise.resolve();
        return fetch(href)
          .then(function (res) { return res.blob(); })
          .then(function (blob) {
            return new Promise(function (resolve) {
              var reader = new FileReader();
              reader.onload = function () {
                img.setAttribute("href", reader.result);
                resolve();
              };
              reader.readAsDataURL(blob);
            });
          })
          .catch(function () {});
      })
    );
  }

  function svgToJpeg(svg) {
    var clone = svg.cloneNode(true);
    clone.setAttribute("width", "794");
    clone.setAttribute("height", "1123");
    return inlineSvgImages(clone).then(function () {
      var xml = new XMLSerializer().serializeToString(clone);
      var url = URL.createObjectURL(new Blob([xml], { type: "image/svg+xml;charset=utf-8" }));
      return new Promise(function (resolve, reject) {
        var image = new Image();
        image.onload = function () {
          var canvas = document.createElement("canvas");
          canvas.width = 1240;
          canvas.height = 1754;
          var ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
          URL.revokeObjectURL(url);
          resolve(canvas.toDataURL("image/jpeg", 0.92));
        };
        image.onerror = function () {
          URL.revokeObjectURL(url);
          reject(new Error("svg"));
        };
        image.src = url;
      });
    });
  }

  function jpegPdf(dataUrl) {
    var binary = atob(dataUrl.split(",")[1]);
    var img = new Uint8Array(binary.length);
    for (var i = 0; i < binary.length; i++) img[i] = binary.charCodeAt(i);
    var encoder = new TextEncoder();
    var chunks = [];
    var offsets = [0];
    function add(str) { chunks.push(encoder.encode(str)); }
    function addBytes(bytes) { chunks.push(bytes); }
    function mark() {
      var len = 0;
      chunks.forEach(function (c) { len += c.length; });
      offsets.push(len);
    }
    add("%PDF-1.4\n");
    mark();
    add("1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n");
    mark();
    add("2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n");
    mark();
    add("3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >> endobj\n");
    mark();
    add("4 0 obj << /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + img.length + " >> stream\n");
    addBytes(img);
    add("\nendstream endobj\n");
    mark();
    var content = "q 595.28 0 0 841.89 0 0 cm /Im0 Do Q\n";
    add("5 0 obj << /Length " + content.length + " >> stream\n" + content + "endstream endobj\n");
    var xrefPos = 0;
    chunks.forEach(function (c) { xrefPos += c.length; });
    var xref = "xref\n0 6\n0000000000 65535 f \n";
    for (var n = 1; n <= 5; n++) xref += String(offsets[n]).padStart(10, "0") + " 00000 n \n";
    add(xref + "trailer << /Size 6 /Root 1 0 R >>\nstartxref\n" + xrefPos + "\n%%EOF");
    var total = 0;
    chunks.forEach(function (c) { total += c.length; });
    var out = new Uint8Array(total);
    var pos = 0;
    chunks.forEach(function (c) { out.set(c, pos); pos += c.length; });
    return new Blob([out], { type: "application/pdf" });
  }

  function downloadBlob(blob, name) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1500);
  }

  function exportCurrentPdf() {
    enhanceAll(false);
    var svg = document.querySelector("#ws-svg-container svg");
    var status = document.getElementById("pdf-status");
    if (!svg) return Promise.resolve();
    if (status) status.textContent = "Préparation du PDF…";
    var root = document.getElementById("worksheet-generator-root");
    var slug = (root && root.getAttribute("data-slug")) || "fiche";
    var section = ((root && root.getAttribute("data-section")) || "ms").toLowerCase();
    return svgToJpeg(svg).then(function (jpeg) {
      downloadBlob(jpegPdf(jpeg), "petits-pas-" + section + "-" + slug + ".pdf");
      if (status) status.textContent = "PDF téléchargé !";
    }).catch(function () {
      if (status) status.textContent = "Le PDF n’a pas pu être créé.";
    });
  }

  function hookDownloads() {
    var pdfBtn = document.getElementById("btn-download-pdf");
    if (pdfBtn && pdfBtn.getAttribute("data-ppm-hook") !== "1") {
      var fresh = pdfBtn.cloneNode(true);
      pdfBtn.parentNode.replaceChild(fresh, pdfBtn);
      fresh.setAttribute("data-ppm-hook", "1");
      fresh.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopImmediatePropagation();
        exportCurrentPdf();
      });
    }
    ["btn-download-pack", "btn-print-sheet", "btn-new-variant"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el || el.getAttribute("data-ppm-hook") === "1") return;
      el.setAttribute("data-ppm-hook", "1");
      el.addEventListener("click", function () { enhanceAll(false); }, true);
    });
    var niveau = document.getElementById("gen-niveau");
    if (niveau && niveau.getAttribute("data-ppm-hook") !== "1") {
      niveau.setAttribute("data-ppm-hook", "1");
      niveau.addEventListener("change", function () {
        setTimeout(function () { enhanceAll(false); }, 40);
      });
    }
    var answer = document.getElementById("chk-answer-key");
    if (answer && answer.getAttribute("data-ppm-hook") !== "1") {
      answer.setAttribute("data-ppm-hook", "1");
      answer.addEventListener("change", function () {
        setTimeout(function () { enhanceAll(false); }, 40);
      });
    }
  }

  function boot() {
    setupMobileChrome();
    hookDownloads();
    enhanceAll();
    var obs = new MutationObserver(function () {
      hookDownloads();
      var pending = document.querySelector("#ws-svg-container svg:not([data-ppm-enhanced]), #ws-answer-svg svg:not([data-ppm-enhanced])");
      if (pending) enhanceAll(false);
      else fixSeries();
    });
    obs.observe(document.body, { childList: true, subtree: true });
    var tries = 0;
    var timer = setInterval(function () {
      tries += 1;
      enhanceAll(false);
      if (tries > 20) clearInterval(timer);
    }, 150);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  window.PPMEnhance = { buildMaze: buildMaze, solveMaze: solveMaze, enhanceAll: enhanceAll };
})();
