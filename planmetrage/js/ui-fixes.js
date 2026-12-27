(function () {
  "use strict";
  var rules = [
    [/\b1 panneaux\b/g, "1 panneau"],
    [/\b1 girons\b/g, "1 giron"],
    [/\b1 marches\b/g, "1 marche"],
    [/\b1 hauteurs\b/g, "1 hauteur"],
    [/\b1 sacs\b/g, "1 sac"],
    [/\b1 pots\b/g, "1 pot"],
    [/\b1 boîtes\b/g, "1 boîte"],
    [/\b1 rouleaux\b/g, "1 rouleau"],
    [/\b1 paquets\b/g, "1 paquet"],
    [/\b1 plaques\b/g, "1 plaque"],
    [/\bFin:\s*/g, "Finition : "],
    [/\bSC:\s*/g, "Sous-couche : "],
    [/Suppr\./g, "Supprimer"],
    [/undefined/g, ""]
  ];
  function fixText(s) {
    if (!s) return s;
    for (var i = 0; i < rules.length; i++) s = s.replace(rules[i][0], rules[i][1]);
    return s;
  }
  function walk(node) {
    if (!node) return;
    if (node.nodeType === 3) {
      var n = fixText(node.nodeValue);
      if (n !== node.nodeValue) node.nodeValue = n;
      return;
    }
    if (node.nodeType !== 1) return;
    if (node.childNodes) Array.prototype.forEach.call(node.childNodes, walk);
  }
  function separateSvg() {
    var svg = document.querySelector("#svg-stage svg");
    if (!svg || !svg.getBoundingClientRect) return;
    var box = svg.getBoundingClientRect();
    if (box.width < 10 || box.height < 10) return;
    var vb = svg.viewBox && svg.viewBox.baseVal;
    var scaleY = vb && vb.height ? vb.height / box.height : 1;
    var texts = Array.prototype.slice.call(svg.querySelectorAll("text"));
    for (var pass = 0; pass < 5; pass++) {
      var moved = false;
      for (var i = 0; i < texts.length; i++) {
        for (var j = i + 1; j < texts.length; j++) {
          var a = texts[i].getBoundingClientRect();
          var b = texts[j].getBoundingClientRect();
          if (a.width < 1 || b.width < 1) continue;
          var ix = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
          var iy = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
          if (ix > 2 && iy > 2) {
            var lower = a.top <= b.top ? texts[j] : texts[i];
            var y = parseFloat(lower.getAttribute("y") || "0");
            lower.setAttribute("y", String(y + (iy + 5) * scaleY));
            moved = true;
          }
        }
      }
      if (!moved) break;
    }
  }
  var busy = false;
  function run() {
    if (busy) return;
    busy = true;
    walk(document.body);
    separateSvg();
    busy = false;
  }
  document.addEventListener("DOMContentLoaded", function () {
    var obs = new MutationObserver(function () { run(); });
    function start() {
      obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    }
    var rawRun = run;
    run = function () {
      obs.disconnect();
      rawRun();
      start();
    };
    run();
    window.addEventListener("resize", function () { separateSvg(); });
  });
})();
