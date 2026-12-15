/* =====================================================================
   Kopfleiste rechts oben (Schüler- und Lehreransicht)
   - ganz rechts „Beenden“: Schüler → Schüler-Start, Lehrkraft → Kachelübersicht. Auf der Startansicht selbst kein „Beenden“ (window.btAmStart).
     Eine laufende Stunde und der Klassenbeitritt bleiben bestehen (die Seite stellt dafür window.btBeenden bereit).
   - links daneben „Vollbild“ (nicht am Handy und nur, wenn der Browser Vollbild kann)
   - Barrierefreiheit und Zoom stehen links davon.
   Nichts wird gespeichert oder gesendet.
   ===================================================================== */
(function () {
  "use strict";
  var d = document, root = d.documentElement;
  function vollbildMoeglich() {
    var an = d.fullscreenEnabled; if (an === undefined) an = d.webkitFullscreenEnabled;
    var req = root.requestFullscreen || root.webkitRequestFullscreen;
    var handy = false;
    try { handy = matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) < 600; } catch (e) { }
    return an === true && typeof req === "function" && !handy;
  }
  var mitVollbild = vollbildMoeglich();
  var css = '.kb-gruppe{display:inline-flex;align-items:center;gap:6px;flex:0 0 auto;margin-left:6px}' +
    '.kb-knopf{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:40px;padding:4px 12px;border:1px solid #c9d2dc;border-radius:10px;background:#fff;color:#1d2430;font:inherit;font-size:15px;font-weight:600;cursor:pointer;white-space:nowrap;-webkit-tap-highlight-color:transparent}' +
    '.kb-knopf:hover{background:#eef1f4}' +
    '.kb-knopf:focus-visible{outline:3px solid #1f6f6a;outline-offset:2px}' +
    '.kb-knopf svg{display:block;width:18px;height:18px;flex:0 0 auto}' +
    '.kb-voll .vb-aus{display:none}.kb-voll.vb-an .vb-ein{display:none}.kb-voll.vb-an .vb-aus{display:block}' +
    '.kb-ende{border-color:#b9c3ce}.kb-knopf[hidden]{display:none!important}' +
    '#bmchrome>#kb-gruppe{margin-left:8px;order:99!important}' +
    '@media (max-width:760px){#bmchrome>#kb-gruppe{order:3!important;margin-left:0}body.kb-an #bmchrome>#bmzklapp{order:3!important;margin-left:auto}}' +
    '#bmchrome .kb-knopf{background:#3a4760;color:#fff;border-color:#55637d;min-height:36px}' +
    '#bmchrome .kb-knopf:hover{background:#4b5a78}' +
    '.ls-kopf>.kb-gruppe{float:right;margin:0 0 6px 6px}' +
    '@media (max-width:520px){.kb-knopf{min-height:36px;padding:3px 9px;font-size:14px}.kb-voll{display:none}}' +
    /* Handy in der Aufgabe: Titel kleiner, damit er neben Barrierefreiheit und Beenden nicht mitten im Wort umbricht */
    '@media (max-width:520px){body.kb-an:not(.qs-start-sicht) header.top h1{font-size:1.15rem;line-height:1.2;overflow-wrap:normal;word-break:normal;hyphens:manual}body.kb-an header.top .top-titel{min-width:0;flex:1 1 auto}}' +
    'html.bf-kontrast .kb-knopf{color:#000;border-color:#000;background:#fff}' +
    'html.bf-kontrast #bmchrome .kb-knopf{color:#fff;border-color:#fff;background:#1f2a3a}' +
    /* der bisherige „Beenden“ links in der Aufgabenleiste und „Start“ in der Beamer-Leiste: jetzt rechts oben */
    'body.kb-an .bar>#ende{display:none}body.kb-an #bmhome{display:none !important}' +
    /* Laptop-Übung mit Beleg: eine Kopfzeile, Beenden bleibt immer ganz rechts sichtbar */
    '@media (min-width:1000px){body.ul-an.kb-an header.top .top-zeile>.bar{min-width:0}body.ul-an.kb-an header.top .kb-knopf{min-height:32px;padding:2px 10px;font-size:14px}}' +
    '@media (min-width:1000px) and (max-width:1439px){body.ul-an.kb-an header.top .sub{display:none}body.ul-an.kb-an header.top .bf-knopf .bf-knopf-txt{display:none}}' +
    '@media (min-width:1000px) and (max-width:1199px){body.ul-an.kb-an header.top .kb-voll .kb-txt{display:none}}';
  var s = d.createElement("style"); s.id = "kb-stil"; s.textContent = css; d.head.appendChild(s);
  var EIN = '<svg class="vb-ein" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var AUS = '<svg class="vb-aus" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var X = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
  function imVollbild() { return !!(d.fullscreenElement || d.webkitFullscreenElement); }
  function umschalten() {
    try {
      if (imVollbild()) { var ex = d.exitFullscreen || d.webkitExitFullscreen; if (ex) { var p = ex.call(d); if (p && p.catch) p.catch(function () { }); } }
      else { var rq = root.requestFullscreen || root.webkitRequestFullscreen; if (rq) { var q = rq.call(root); if (q && q.catch) q.catch(function () { }); } }
    } catch (e) { }
  }
  function gruppe() {
    var g = d.createElement("span"); g.className = "kb-gruppe"; g.id = "kb-gruppe";
    if (mitVollbild) {
      var v = d.createElement("button"); v.type = "button"; v.className = "kb-knopf kb-voll"; v.id = "kb-vollbild";
      v.innerHTML = EIN + AUS + '<span class="kb-txt">Vollbild</span>'; v.addEventListener("click", umschalten); g.appendChild(v);
    }
    var b = d.createElement("button"); b.type = "button"; b.className = "kb-knopf kb-ende"; b.id = "kb-beenden";
    b.innerHTML = X + '<span class="kb-txt">Beenden</span>';
    b.addEventListener("click", function () { if (typeof window.btBeenden === "function") window.btBeenden(); });
    g.appendChild(b);
    return g;
  }
  function sichtbar(el) { return !!el && el.getClientRects().length > 0 && getComputedStyle(el).display !== "none"; }
  function ziel() {
    var istBeamer = /\bbeamer\b/.test(d.body ? d.body.className : "");
    if (!istBeamer) return d.querySelector("header.top .top-zeile") || d.querySelector("header.top .wrap");
    var chrome = d.getElementById("bmchrome");
    if (sichtbar(chrome)) return chrome;
    var k = d.querySelectorAll("#app .ls-kopf");
    for (var i = 0; i < k.length; i++) if (sichtbar(k[i])) return k[i];
    var z = d.querySelector("header.top .top-zeile");
    return sichtbar(z) ? z : null;
  }
  function einbauen() {
    var z = ziel(), g = d.getElementById("kb-gruppe");
    if (!z) { if (g) g.remove(); return; }
    if (!g) g = gruppe();
    if (z.classList.contains("ls-kopf")) { if (z.firstElementChild !== g) z.insertBefore(g, z.firstChild); }   // float:right: zuerst = ganz rechts
    else if (g.parentNode !== z || z.lastElementChild !== g) z.appendChild(g);
    var bf = z.querySelector(":scope > .bf-knopf");
    if (bf && z.classList.contains("ls-kopf") && bf.previousElementSibling !== g) z.insertBefore(bf, g.nextSibling);
    /* Auf einer reinen Startansicht beendet „Beenden“ nichts: dort ausblenden (die Seite meldet das über window.btAmStart). Vollbild bleibt. */
    var b = d.getElementById("kb-beenden"), amStart = false;
    try { amStart = typeof window.btAmStart === "function" && !!window.btAmStart(); } catch (e) { }
    if (b && b.hidden !== amStart) b.hidden = amStart;
    d.body.classList.add("kb-an");
    var an = imVollbild(), v = d.getElementById("kb-vollbild");
    if (v) { v.classList.toggle("vb-an", an); var t = an ? "Vollbild beenden" : "Vollbild"; v.setAttribute("aria-pressed", an ? "true" : "false"); v.title = t; v.setAttribute("aria-label", t); var tx = v.querySelector(".kb-txt"); if (tx && tx.textContent !== t) tx.textContent = t; }
  }
  var geplant = false;
  function planen() { if (geplant) return; geplant = true; requestAnimationFrame(function () { geplant = false; einbauen(); }); }
  function start() {
    new MutationObserver(planen).observe(d.body, { childList: true, subtree: true });
    d.addEventListener("fullscreenchange", planen); d.addEventListener("webkitfullscreenchange", planen);
    window.addEventListener("resize", planen);
    einbauen();
  }
  if (d.body) start(); else d.addEventListener("DOMContentLoaded", start);
})();
