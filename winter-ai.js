/* Winter AI: mesajlar Cloudflare'deki sunucuya gider, API anahtari orada durur. */
(function () {
  "use strict";
  var API = "https://super-math-8092winterdeveloper-ai.ensygk115.workers.dev/";
  var KEY = "winter-ai", MAX = 1200, busy = false, talk = [];
  var $ = function (id) { return document.getElementById(id); };
  var log = $("ai-log"), form = $("ai-form"), input = $("ai-in"), send = $("ai-send"), chips = $("ai-chips");
  if (!form) return;
  try { var old = JSON.parse(sessionStorage.getItem(KEY)); if (Array.isArray(old)) talk = old; } catch (e) {}
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(talk.slice(-30))); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function inline(t) {
    return esc(t).replace(/^[*-] +/gm, "• ")
      .replace(/`([^`\n]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*\n]+)\*\*/g, "<b>$1</b>")
      .replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
      .replace(/(^|[\s(])(https?:\/\/[^\s<)]+[^\s<).,!?;:])/g, '$1<a href="$2" target="_blank" rel="noopener noreferrer">$2</a>');
  }
  // ``` ile ayrilan kod bloklari + satir ici bicim
  function render(t) {
    return t.split("```").map(function (p, i) {
      return i % 2 ? "<pre><code>" + esc(p.replace(/^[\w+#-]*\n/, "").replace(/\n$/, "")) + "</code></pre>" : inline(p.replace(/^\n+|\n+$/g, i ? "" : "$&"));
    }).join("");
  }
  function add(cls, html) { var d = document.createElement("div"); d.className = "ai-msg " + cls; d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; }
  function draw() {
    log.textContent = "";
    add("bot", "Selam, ben Winter AI ❄ Kod, proje fikri, öğrenme planı ya da sitedeki projeler hakkında soru sorabilirsin.");
    talk.forEach(function (m) { add(m.role === "user" ? "me" : "bot", m.role === "user" ? esc(m.content) : render(m.content)); });
    chips.hidden = talk.length > 0; chips.style.display = talk.length ? "none" : "";
  }
  async function ask(text) {
    text = String(text || "").trim().slice(0, MAX);
    if (!text || busy) return;
    busy = true; send.disabled = true; input.value = ""; input.style.height = "";
    talk.push({ role: "user", content: text }); add("me", esc(text)); chips.style.display = "none";
    var bot = add("bot", '<span class="ai-wait" role="img" aria-label="Yazıyor"><i></i><i></i><i></i></span>'), answer = "";
    var stop = new AbortController(), timer = setTimeout(function () { stop.abort(); }, 45000);
    try {
      var res = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: talk.slice(-12) }), signal: stop.signal });
      if (!res.ok) { var data = await res.json().catch(function () { return {}; }); throw new Error(data.error || "Şu an cevap veremiyorum, biraz sonra tekrar dene."); }
      var r, reader = res.body.getReader(), dec = new TextDecoder();
      while (!(r = await reader.read()).done) {
        answer += dec.decode(r.value, { stream: true });
        var near = log.scrollHeight - log.scrollTop - log.clientHeight < 60;
        bot.innerHTML = render(answer); if (near) log.scrollTop = log.scrollHeight;
      }
      if (!answer.trim()) throw new Error("Boş cevap geldi, tekrar dener misin?");
      talk.push({ role: "assistant", content: answer }); save();
    } catch (e) {
      bot.remove(); talk.pop(); input.value = text;
      add("err", esc(e instanceof TypeError ? "Bağlanamadım. İnternetini kontrol edip tekrar dene." : e.name === "AbortError" ? "Cevap çok uzun sürdü, tekrar dener misin?" : e.message));
    }
    clearTimeout(timer); busy = false; send.disabled = false;
  }
  form.addEventListener("submit", function (e) { e.preventDefault(); ask(input.value); });
  input.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); ask(input.value); } });
  input.addEventListener("input", function () { input.style.height = "auto"; input.style.height = Math.min(input.scrollHeight, 130) + "px"; });
  chips.addEventListener("click", function (e) { if (e.target.tagName === "BUTTON") ask(e.target.textContent); });
  $("ai-clear").addEventListener("click", function () { if (!busy) { talk = []; save(); draw(); input.focus(); } });
  draw();
})();
