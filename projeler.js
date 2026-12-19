/* Butun projeler: liste projects.js dosyasindan gelir */
(function () {
  "use strict";
  var hepsi = (window.P || []).slice();
  var grid = document.getElementById("liste"), ara = document.getElementById("ara"), dugmeler = document.querySelectorAll(".filter"), tur = "";
  var say = document.getElementById("say");
  function kucuk(s) { return s.toLocaleLowerCase("tr"); }
  function link(yazi, url) { var a = document.createElement("a"); a.href = url; a.textContent = yazi; if (/^https?:/.test(url)) a.rel = "noopener noreferrer"; return a; }
  function ciz() {
    var q = kucuk(ara.value.trim());
    var l = hepsi.filter(function (p) { return (!tur || p.cat === tur) && (!q || kucuk(p.title + " " + p.desc).indexOf(q) >= 0); });
    grid.textContent = ""; say.textContent = l.length + " proje";
    l.forEach(function (p) {
      var c = document.createElement("article"); c.className = "list-card";
      var i = document.createElement("span"); i.className = "ic"; i.textContent = p.icon || "❄️"; i.setAttribute("aria-hidden", "true");
      var h = document.createElement("h2"); h.textContent = p.title;
      var d = document.createElement("p"); d.textContent = p.desc;
      var n = document.createElement("div"); n.className = "list-links";
      if (p.web) n.appendChild(link(p.cat === "game" ? "Oyna" : "Aç", p.web));
      (p.dl || []).forEach(function (x) { n.appendChild(link((x.name ? x.name + " · " : "") + x.kind + " için indir", x.url)); });
      if (!n.children.length) n.appendChild(link("GitHub'da gör", "https://github.com/Enskygr234/" + p.id));
      if (p.video) { var t = document.createElement("button"); t.type = "button"; t.textContent = "Tanıtımı izle"; t.setAttribute("aria-label", p.title + " tanıtımını izle"); t.dataset.video = p.video; t.dataset.ad = p.title; n.appendChild(t); }
      c.append(i, h, d, n); grid.appendChild(c);
    });
    if (!l.length) { var b = document.createElement("p"); b.className = "list-empty"; b.textContent = "Bununla eşleşen proje yok. Başka bir kelime dene."; grid.appendChild(b); }
  }
  ara.addEventListener("input", ciz);
  dugmeler.forEach(function (b) { b.addEventListener("click", function () { tur = b.dataset.tur; dugmeler.forEach(function (x) { x.classList.toggle("active", x === b); x.setAttribute("aria-pressed", x === b); }); ciz(); }); });
  ara.value = new URLSearchParams(location.search).get("q") || "";
  ciz();
})();
