"use strict";
const $ = id => document.getElementById(id);
const form = $("contactForm"), kart = $("kart"), buton = $("gonder"), yazi = $("gonderYazi"), durum = $("durum");
const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;
const bekle = ms => new Promise(r => setTimeout(r, azHareket ? 0 : ms));

// Kar taneleri
if (!azHareket) {
  for (let i = 0; i < 36; i++) {
    const s = document.createElement("span");
    const boy = 3 + Math.random() * 5;
    if (i % 5 === 0) {
      s.className = "tane";
      s.textContent = "❄";
      s.style.fontSize = 10 + boy * 2 + "px";
    } else {
      s.style.width = s.style.height = boy + "px";
    }
    s.style.left = Math.random() * 100 + "%";
    s.style.opacity = 0.2 + Math.random() * 0.4;
    s.style.animationDuration = 8 + Math.random() * 10 + "s";
    s.style.animationDelay = -Math.random() * 18 + "s";
    $("snow").appendChild(s);
  }
}

// Doğru doldurulan alanın yanında kar tanesi çıkar
const kontrol = e => e.target.closest(".form-group")?.classList.toggle("tamam", e.target.value.trim() !== "" && e.target.validity.valid);
form.addEventListener("input", kontrol);
form.addEventListener("change", kontrol);

function hataGoster(mesaj) {
  durum.textContent = mesaj;
  kart.classList.remove("salla");
  void kart.offsetWidth;
  kart.classList.add("salla");
}

function karPatlat() {
  if (azHareket) return;
  for (let i = 0; i < 16; i++) {
    const p = document.createElement("span");
    const aci = i / 16 * Math.PI * 2, uzak = 90 + Math.random() * 90;
    p.className = "patla";
    p.textContent = "❄";
    p.style.fontSize = 12 + Math.random() * 14 + "px";
    p.style.setProperty("--x", Math.cos(aci) * uzak + "px");
    p.style.setProperty("--y", Math.sin(aci) * uzak + "px");
    p.addEventListener("animationend", () => p.remove());
    $("success").appendChild(p);
  }
}

form.addEventListener("submit", async e => {
  e.preventDefault();
  if (buton.disabled) return;
  durum.textContent = "";

  if (form.elements.access_key.value === "ANAHTARIN") {
    hataGoster("Form henüz bağlı değil, mesajın gönderilmedi.");
    return;
  }

  const veri = new FormData(form);
  buton.disabled = true;
  yazi.textContent = "Gönderiliyor...";
  try {
    const cevap = await fetch("https://api.web3forms.com/submit", {
      method: "POST", headers: { Accept: "application/json" }, body: veri
    });
    const sonuc = await cevap.json();
    if (!cevap.ok || !sonuc.success) throw new Error(sonuc.message);

    buton.classList.add("gitti");
    await bekle(600);
    $("isim").textContent = veri.get("name").trim();
    $("formContent").hidden = true;
    $("success").hidden = false;
    $("success").focus();
    karPatlat();
    form.reset();
    form.querySelectorAll(".tamam").forEach(g => g.classList.remove("tamam"));
  } catch (hata) {
    console.error(hata);
    hataGoster("Mesaj gönderilemedi. Yazdıkların duruyor, biraz sonra tekrar dene.");
  }
  buton.classList.remove("gitti");
  buton.disabled = false;
  yazi.textContent = "Mesajı Gönder";
});

$("yeni").addEventListener("click", () => {
  $("success").hidden = true;
  $("formContent").hidden = false;
  $("name").focus();
});
