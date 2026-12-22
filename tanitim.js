/* Tanitim videolari: data-video tasiyan dugme, videoyu sayfadan cikmadan acar */
(function () {
  "use strict";
  var pencere, video, baslik, git, donus;
  function kur() {
    pencere = document.createElement("dialog"); pencere.className = "tv"; pencere.setAttribute("aria-labelledby", "tv-ad");
    var ust = document.createElement("div"); ust.className = "tv-ust";
    baslik = document.createElement("h2"); baslik.id = "tv-ad";
    git = document.createElement("a"); git.className = "tv-git";
    var kapat = document.createElement("button"); kapat.type = "button"; kapat.className = "tv-kapat"; kapat.textContent = "×"; kapat.setAttribute("aria-label", "Videoyu kapat");
    video = document.createElement("video"); video.controls = true; video.playsInline = true; video.preload = "metadata";
    ust.append(baslik, git, kapat); pencere.append(ust, video); document.body.appendChild(pencere);
    kapat.addEventListener("click", function () { pencere.close(); });
    pencere.addEventListener("click", function (e) { if (e.target === pencere) pencere.close(); });
    pencere.addEventListener("close", function () { video.pause(); video.removeAttribute("src"); video.load(); if (donus) donus.focus(); });
  }
  // Listenin kalanı istenince açılır; betik çalışmazsa hepsi görünür kalır
  var liste = document.getElementById("tv-liste"), hepsi = document.getElementById("tv-hepsi");
  if (liste && hepsi) {
    liste.classList.add("tv-kapali"); hepsi.hidden = false;
    hepsi.addEventListener("click", function () {
      liste.classList.remove("tv-kapali"); hepsi.setAttribute("aria-expanded", "true"); hepsi.hidden = true;
      var ilk = liste.querySelector(".tv-ek button"); if (ilk) ilk.focus();
    });
  }
  document.addEventListener("click", function (e) {
    var d = e.target.closest && e.target.closest("[data-video]");
    if (!d) return;
    if (!pencere) kur();
    donus = d; baslik.textContent = d.dataset.ad || "Tanıtım";
    git.hidden = !d.dataset.git;
    if (d.dataset.git) { git.href = d.dataset.git; git.textContent = d.dataset.gitAd || "Aç"; }
    video.src = d.dataset.video; pencere.showModal();
    var p = video.play(); if (p) p.catch(function () {});
  });
})();
