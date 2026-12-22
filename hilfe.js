/* Hilfe & Feedback: kleines Hilfe-Fenster mit Mail-Knopf, ohne Tracking */
(function () {
  var S = document.currentScript, art = (S && S.getAttribute("data-art")) || "beamer";
  var T = {
    beamer: { betreff: "Buchungstrainer – Frage zur Lehreransicht", fragen: [
      ["Schüler sehen „Bitte kurz warten …“?", "Dann ist noch eine Live-Stunde offen. Oben im Band „Offen“ kannst du sie mit einem Tipp beenden."],
      ["Wie kommen Schüler in meine Klasse?", "Zeig die Klassencode-Karte am Beamer. Die Schüler scannen den QR-Code oder tippen den Code ein – ganz ohne Namen."],
      ["Ein Thema fehlt bei den Schülern?", "Bei der Klassencode-Karte auf „Ändern“ tippen und das Thema freigeben."]] },
    schule: { betreff: "Buchungstrainer – Frage zur Schullizenz", fragen: [
      ["Wie bekommt eine Kollegin Zugang?", "Leg einen weiteren Lehrerschlüssel an und gib ihr den Startzettel. Mit dem Link ist sie mit einem Klick drin."],
      ["Ein Startzettel ist verloren gegangen?", "Kein Problem: Öffne die Druckansicht noch einmal und druck ihn neu aus."],
      ["Etwas passt nicht oder fehlt?", "Schreib mir einfach kurz – ich schaue mir das gern persönlich an."]] }
  }[art] || null;
  if (!T) return;
  var MAIL = "kontakt@profmasar.at";
  var st = document.createElement("style");
  st.textContent = ".hf-knopf{font:inherit;font-size:.85rem;font-weight:700;background:#fff;color:#2f6f73;border:1px solid #2f6f73;border-radius:999px;padding:6px 12px;cursor:pointer;white-space:nowrap;flex:none}#lehrerstart>.ls-kopf{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}"
    + "@media (max-width:480px){header.top .hf-lang{display:none}header.top .hf-knopf{padding:5px 11px}}"
    + ".hf-ov{position:fixed;inset:0;background:rgba(20,30,40,.45);display:flex;align-items:center;justify-content:center;padding:16px;z-index:9999}"
    + ".hf-k{background:#fff;color:#1d2530;border-radius:16px;max-width:460px;width:100%;max-height:90vh;overflow:auto;padding:20px;box-shadow:0 12px 40px rgba(0,0,0,.25)}"
    + ".hf-k h2{margin:0 0 6px;font-size:1.2rem}.hf-k p{margin:0 0 12px;line-height:1.45}.hf-k details{border-top:1px solid #e3e7ec;padding:9px 0}.hf-k summary{font-weight:700;cursor:pointer}.hf-k details p{margin:6px 0 0;color:#3c4654}"
    + ".hf-akt{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.hf-akt a,.hf-akt button{font:inherit;font-weight:700;border-radius:10px;padding:10px 14px;cursor:pointer;text-decoration:none;border:1px solid #2f6f73}"
    + ".hf-mail{background:#2f6f73;color:#fff}.hf-sek{background:#fff;color:#2f6f73}.hf-adr{font-weight:700;user-select:all}";
  document.head.appendChild(st);
  function oeffnen() {
    var ov = document.createElement("div"); ov.className = "hf-ov";
    ov.innerHTML = '<div class="hf-k" role="dialog" aria-modal="true" aria-labelledby="hf-t"><h2 id="hf-t">Hilfe &amp; Feedback</h2><p>Schön, dass du da bist! Hier die häufigsten Fragen – und wenn etwas hakt oder du eine Idee hast, schreib mir einfach.</p>'
      + T.fragen.map(function (f) { return "<details><summary>" + f[0] + "</summary><p>" + f[1] + "</p></details>"; }).join("")
      + '<p style="margin-top:12px">Meine Adresse: <span class="hf-adr">' + MAIL + '</span></p><div class="hf-akt"><a class="hf-mail" href="mailto:' + MAIL + '?subject=' + encodeURIComponent(T.betreff) + '">E-Mail schreiben</a><button type="button" class="hf-sek" id="hf-kopie">Adresse kopieren</button><button type="button" class="hf-sek" id="hf-zu">Schließen</button></div></div>';
    document.body.appendChild(ov);
    var zu = function () { ov.remove(); document.removeEventListener("keydown", esc); };
    var esc = function (e) { if (e.key === "Escape") zu(); };
    document.addEventListener("keydown", esc);
    ov.addEventListener("click", function (e) { if (e.target === ov) zu(); });
    ov.querySelector("#hf-zu").onclick = zu;
    ov.querySelector("#hf-kopie").onclick = function () { var b = this; (navigator.clipboard ? navigator.clipboard.writeText(MAIL) : Promise.reject()).then(function () { b.textContent = "Kopiert ✓"; }, function () { b.textContent = MAIL; }); };
    ov.querySelector(".hf-mail").focus();
  }
  function einbauen() {
    document.querySelectorAll("header.top .top-zeile, #lehrerstart:not(.ls-sa-schirm):not(.ls-kf-schirm):not(.ls-fg-schirm) > .ls-kopf").forEach(function (z) {
      if (z.querySelector(".hf-knopf")) return;
      var b = document.createElement("button"); b.type = "button"; b.className = "hf-knopf"; b.innerHTML = "Hilfe<span class=\"hf-lang\"> &amp; Feedback</span>"; b.setAttribute("aria-label", "Hilfe & Feedback"); b.onclick = oeffnen; z.appendChild(b);
    });
  }
  var warte = 0;
  new MutationObserver(function () { if (!warte) warte = setTimeout(function () { warte = 0; einbauen(); }, 120); }).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", einbauen); else einbauen();
})();
