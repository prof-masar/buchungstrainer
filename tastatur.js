/* =====================================================================
   Tastatur (Laptop/Computer), Schüler- und Lehreransicht
   - Pfeiltasten: Fokus springt zum nächstgelegenen bedienbaren Feld in Pfeilrichtung (räumlich).
     In Textfeldern, Auswahllisten und Schiebereglern bleiben die Pfeiltasten beim Tippen.
   - Enter: öffnet bzw. bestätigt das Feld mit Fokus (auch bei Kacheln ohne eigenen Knopf).
   - Esc: schließt das oberste Fenster; ist nichts offen, geht es einen Schritt zurück (wie „Beenden“).
   - Sichtbarer Fokusrahmen, sobald mit der Tastatur gearbeitet wird.
   Nichts wird gespeichert oder gesendet.
   ===================================================================== */
(function () {
  "use strict";
  var d = document, root = d.documentElement;
  var st = d.createElement("style"); st.id = "tn-stil";
  st.textContent = "html.tn-tastatur :focus-visible,html.tn-tastatur .tn-fokus:focus{outline:3px solid #1f6f6a !important;outline-offset:2px !important;box-shadow:0 0 0 5px rgba(31,111,106,.25) !important}" +
    "html.tn-tastatur.bf-kontrast :focus-visible{outline-color:#000 !important}";
  d.head.appendChild(st);
  var FELDER = 'a[href],button,input:not([type="hidden"]),select,textarea,summary,[tabindex],[role="button"],[contenteditable="true"]';
  function sichtbar(el) {
    if (!el || el.disabled) return false;
    if (el.closest('[hidden],[inert],[aria-hidden="true"]')) return false;
    var r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return false;
    var cs = getComputedStyle(el); if (cs.visibility === "hidden" || cs.display === "none" || +cs.opacity === 0) return false;
    if (el.tabIndex < 0 && !el.matches('a[href],button,input,select,textarea,summary,[role="button"]')) return false;
    return true;
  }
  function offen(sel) { var el = d.querySelector(sel); return el && sichtbar(el) ? el : null; }
  /* oberstes offenes Fenster: dorthin wird der Fokus eingeschränkt */
  function bereich() {
    var kand = d.querySelectorAll('[aria-modal="true"],[role="dialog"],#sheet.open,#bmklapp,#lkov,#kpov,.kp-ov,#vidmodal,#bmov');
    var best = null;
    for (var i = 0; i < kand.length; i++) {
      var k = kand[i];
      if (k.hidden || k.closest("[hidden]")) continue;
      var r = k.getBoundingClientRect(); if (r.width < 10 || r.height < 10) continue;
      var cs = getComputedStyle(k); if (cs.display === "none" || cs.visibility === "hidden") continue;
      if (k.id === "sheet" && !k.classList.contains("open")) continue;
      best = k;
    }
    return best || d.body;
  }
  function kandidaten() {
    var b = bereich(), alle = b.querySelectorAll(FELDER), out = [];
    for (var i = 0; i < alle.length; i++) if (sichtbar(alle[i])) out.push(alle[i]);
    return out;
  }
  function tippFeld(el) {
    if (!el || el === d.body) return false;
    if (el.isContentEditable) return true;
    if (el.tagName === "TEXTAREA" || el.tagName === "SELECT") return true;
    if (el.tagName === "INPUT") return !/^(button|submit|reset|checkbox|image|file|color)$/i.test(el.type || "text");
    var r = el.getAttribute && el.getAttribute("role");
    return /^(slider|spinbutton|listbox|combobox|menu|menubar|tablist|radiogroup|grid|tree)$/.test(r || "");
  }
  function naechstes(von, richtung, liste) {
    var a = von.getBoundingClientRect();
    var ax = a.left + a.width / 2, ay = a.top + a.height / 2, best = null, bestWert = Infinity;
    for (var i = 0; i < liste.length; i++) {
      var el = liste[i]; if (el === von || el.contains(von) || von.contains(el)) continue;
      var r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, haupt, quer;
      if (richtung === "r") { if (r.left < a.right - 4 && cx <= ax + 1) continue; haupt = Math.max(0, r.left - a.right); quer = (r.bottom > a.top && r.top < a.bottom) ? 0 : Math.abs(cy - ay); if (cx <= ax) continue; }
      else if (richtung === "l") { if (r.right > a.left + 4 && cx >= ax - 1) continue; haupt = Math.max(0, a.left - r.right); quer = (r.bottom > a.top && r.top < a.bottom) ? 0 : Math.abs(cy - ay); if (cx >= ax) continue; }
      else if (richtung === "u") { if (r.top < a.bottom - 4 && cy <= ay + 1) continue; haupt = Math.max(0, r.top - a.bottom); quer = (r.right > a.left && r.left < a.right) ? 0 : Math.abs(cx - ax); if (cy <= ay) continue; }
      else { if (r.bottom > a.top + 4 && cy >= ay - 1) continue; haupt = Math.max(0, a.top - r.bottom); quer = (r.right > a.left && r.left < a.right) ? 0 : Math.abs(cx - ax); if (cy >= ay) continue; }
      var wert = haupt + quer * 2.5;
      if (wert < bestWert) { bestWert = wert; best = el; }
    }
    return best;
  }
  function fokus(el) {
    try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); }
    if (!el.matches(":focus-visible")) el.classList.add("tn-fokus");
    try { el.scrollIntoView({ block: "nearest", inline: "nearest" }); } catch (e) { }
  }
  d.addEventListener("focusout", function (ev) { if (ev.target && ev.target.classList) ev.target.classList.remove("tn-fokus"); }, true);
  d.addEventListener("pointerdown", function () { root.classList.remove("tn-tastatur"); }, true);
  /* Esc: Ist ein Fenster offen, schließt es die Seite selbst. Ist nichts offen, geht es einen Schritt zurück. */
  var OFFEN = '#sheet.open,#kpview.open,#vidmodal.open,#bmov:not([hidden]),#bmklapp:not([hidden]),#lkov:not([hidden]),#bf-dlg:not([hidden]),[role="dialog"]:not([hidden]),[aria-modal="true"]:not([hidden]),#hue-toast,.ziel-feier,#zielfeier';
  var warOffen = false;
  function etwasOffen() {
    var l = d.querySelectorAll(OFFEN);
    for (var i = 0; i < l.length; i++) { var el = l[i]; if (el.id === "bmklapp" && !el.querySelector("[data-konto], .bm-klapp-list")) continue; if (el.getClientRects().length && getComputedStyle(el).display !== "none" && getComputedStyle(el).visibility !== "hidden") return true; }
    return false;
  }
  window.addEventListener("keydown", function (ev) {
    if (ev.key === "Tab" || /^Arrow/.test(ev.key) || ev.key === "Enter" || ev.key === "Escape") root.classList.add("tn-tastatur");
    if (ev.key === "Escape") warOffen = etwasOffen() || !!(d.fullscreenElement || d.webkitFullscreenElement);
  }, true);
  window.addEventListener("keydown", function (ev) {
    if (ev.altKey || ev.ctrlKey || ev.metaKey) return;
    var ziel = d.activeElement;
    if (/^Arrow(Up|Down|Left|Right)$/.test(ev.key)) {
      if (ev.defaultPrevented || ev.shiftKey) return;
      if (tippFeld(ziel) || (ev.target && tippFeld(ev.target))) return;
      var liste = kandidaten(); if (!liste.length) return;
      var r = { ArrowRight: "r", ArrowLeft: "l", ArrowUp: "u", ArrowDown: "o" }[ev.key];
      var von = (ziel && ziel !== d.body && liste.indexOf(ziel) >= 0) ? ziel : null;
      var neu;
      if (!von) {
        /* noch kein Feld: das oberste sichtbare im Fenster */
        var imBild = liste.filter(function (el) { var q = el.getBoundingClientRect(); return q.bottom > 0 && q.top < innerHeight; });
        neu = (imBild.length ? imBild : liste)[0];
      } else neu = naechstes(von, r, liste);
      if (neu) { ev.preventDefault(); fokus(neu); }
      return;
    }
    if (ev.key === "Enter") {
      if (ev.defaultPrevented || !ziel || ziel === d.body) return;
      if (ziel.matches('a[href],button,input,select,textarea,summary,[contenteditable="true"]')) return;   // macht der Browser selbst
      if (ziel.matches('[role="button"],[tabindex]')) { ev.preventDefault(); ziel.click(); }
      return;
    }
    if (ev.key === "Escape") {
      if (ev.defaultPrevented || warOffen) return;
      if (tippFeld(ziel) && ziel.value) return;   // Esc im Suchfeld leert zuerst das Feld (Browser)
      if (typeof window.btEscZurueck === "function") window.btEscZurueck();
    }
  });
})();
