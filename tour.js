/* Kurze UI-Einführungstour (Menüführung), Vorschau 17.12.2026.
   Startseite: startet einmalig beim allerersten Öffnen (nur lokal gemerkt, Schlüssel btTourGesehen).
   In einer Aufgabe: Tipp auf „So geht’s“ startet die Aufgaben-Tour.
   Kein Server, keine Schülerdaten. Stil angelehnt an die Tour der Buchhaltungssoftware-App (gelber Rahmen, kompakte Schritt-Karte). */
(function () {
  "use strict";
  const KEY = "btTourGesehen";
  let T = null;          // { art, schritte, i, ziel }
  let autoGeplant = false;

  // Wirklich sichtbar: auch Inhalt eines zugeklappten <details> ausschließen (dort liefern getClientRects/offsetWidth sonst trotzdem Werte).
  const sichtbar = el => {
    if (!el || el.offsetWidth <= 0 || el.offsetHeight <= 0 || el.getClientRects().length === 0) return false;
    if (typeof el.checkVisibility === "function" && !el.checkVisibility({ checkVisibilityCSS: true, contentVisibilityAuto: true, visibilityProperty: true })) return false;
    for (let d = el.parentElement; d; d = d.parentElement) {
      if (d.tagName === "DETAILS" && !d.open && !(el.closest("summary") && el.closest("summary").parentElement === d)) return false;
    }
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const eingeloggt = () => (function () { try { const k = JSON.parse(localStorage.getItem("buchungstrainer:klassencode")); return !!(k && typeof k === "object" && k.cid); } catch (e) { return false; } })() || sichtbar(document.querySelector("#kl-klasse"));
  const erstes = sels => { for (const s of sels) { const el = document.querySelector(s); if (sichtbar(el)) return el; } return null; };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function gesehen() { try { return localStorage.getItem(KEY) === "1"; } catch (e) { return false; } }
  function merken() { try { localStorage.setItem(KEY, "1"); } catch (e) { } }

  function imKlassenmodus() {
    try { if (typeof KL === "object" && KL.aktiv && KL.aktiv()) return true; } catch (e) { }
    try { if (typeof KL === "object" && KL.imTempoArt && KL.imTempoArt()) return true; } catch (e) { }
    return !!document.querySelector("#kltempo-start");
  }
  const startseiteDa = () => !!document.querySelector("#app.qs-start") && sichtbar(erstes(["#qs-themen", ".sd-spieler", "#weiter-mit"]));
  const aufgabeDa = () => sichtbar(document.querySelector("#aufgabe"));

  function startSchritte() {
    /* Startseiten-Tour (Vorschau 23.12.2026): ein Gedanke pro Schritt, nur für sichtbare Bereiche */
    const s = [];
    const add = (sels, titel, text) => { if (erstes(sels)) s.push({ ziel: () => erstes(sels), titel, text }); };
    if (eingeloggt()) add(["#kl-klasse", ".kl-klassenzeile"], "Deine Klasse", "Du bist in deiner Klasse angemeldet. So sieht deine Lehrkraft deinen Fortschritt.");
    else add(["#fg", "#fgcode"], "Klassencode", "Hier gibst du den Klassencode deiner Lehrkraft ein. Ohne Code übst du in der Demo mit den ersten Themen.");
    if (erstes(["#sd-rang", ".sd-spieler"])) { const mitAv = !!document.querySelector("#sd-rang .sd-av"); s.push({ ziel: () => erstes(["#sd-rang", ".sd-spieler"]), titel: mitAv ? "Avatar, Sterne und Rang" : "Sterne und Rang", text: mitAv ? "Hier siehst du deinen Avatar, deinen Rang und deine Sterne. Mit Sternen und XP steigst du im Rang auf." : "Hier siehst du deinen Rang und deine Sterne. Mit Sternen und XP steigst du im Rang auf." }); }
    const hueAktiv = () => { const w = document.querySelector("#weiter-mit"); return !!w && (w.classList.contains("hb-hue") || /hausübung/i.test(w.innerText || "")); };
    if (erstes(["#weiter-mit"])) s.push({ ziel: () => erstes(["#weiter-mit"]), titel: () => hueAktiv() ? "Deine Hausübung" : "Gleich loslegen",
      text: () => hueAktiv() ? "Hier startest du direkt die Hausübung, die dir deine Lehrkraft gegeben hat." : "Tippe auf „Starte mit …“ – dann geht es mit dem nächsten Thema los." });
    add(["#tf-auf"], "Theoriefragen", "Im Wissens-Duell trittst du gegen Monster an. So festigst du Begriffe und Regeln.");
    add(["#bw-wahl"], "So übst du", "Wähle: mit Belegen, ohne Belege (nur der Text) oder gemischt.");
    add(["#bw-zeile .stufen-wahl"], "Schwierigkeit", "Wähle leicht, mittel oder schwer. Pro Thema holst du so 1, 2 oder 3 Sterne.");
    add(["#qs-themen .qs-kachel.offen", "#qs-themen .sd-etappe", "#qs-themen"], "Dein Lernweg", "Übe die Themen der Reihe nach. Am Ende jeder Etappe wartet ein Boss auf dich.");
    add(["#sd-frei-btn"], "Frei üben", "Hier übst du Themen aus dem ganzen Lernweg durcheinander.");
    add(["#sd-mehr"], eingeloggt() ? "Klasse und Kontenplan" : "Kontenplan", eingeloggt() ? "Hier findest du deine Klasse, den Schlüssel und den Kontenplan zum Nachschauen." : "Hier kannst du jederzeit den Kontenplan nachschauen.");
    add([".vt-leiste"], "Erklärvideos", "Kurze Erklärvideos zum Nachschauen – zuerst anschauen, dann üben.");
    return s;
  }
  function aufgabenSchritte() {
    const BELEG = [".ul-belege .beleg-frame", "#aufgabe .beleg-frame"];
    const beleg = erstes(BELEG);
    const desk = () => window.matchMedia("(min-width:1024px)").matches;
    const zoomLeiste = () => desk() ? erstes(["header.top #belegzoom"]) : null;
    const erklAn = () => { try { return typeof belegErklaerungAktiv === "function" && belegErklaerungAktiv(); } catch (e) { return false; } };
    /* Beispiel-Belegteil: sichtbares, erklärtes Feld möglichst weit oben im Beleg */
    const belegteil = () => {
      if (!erklAn()) return null;
      const f = erstes(BELEG); if (!f) return null;
      const fr = f.getBoundingClientRect();
      const l = [...f.querySelectorAll("[data-beleg-tip]")].filter(e => { if (!sichtbar(e)) return false; const r = e.getBoundingClientRect(); return r.width >= 16 && r.height >= 10 && r.width < fr.width * 0.95 && r.height < 160; });
      l.sort((x, y) => x.getBoundingClientRect().top - y.getBoundingClientRect().top);
      return l[0] || null;
    };
    const s = [{ ziel: () => erstes([".wir-aussen", "#aufgabe .wir"]), titel: "Wir sind", text: "Dieses Schild zeigt, aus wessen Sicht du buchst. Das ist dein eigener Betrieb." }];
    if (beleg) {
      s.push({ ziel: () => erstes(BELEG), titel: "Beleg lesen", text: "Lies zuerst die Angabe und den Beleg." });
      if (desk() && zoomLeiste()) s.push({ ziel: zoomLeiste, titel: "Beleg vergrößern", text: "Mit + und − oben kannst du den Beleg größer oder kleiner machen." });
      else if (!desk()) s.push({ ziel: () => erstes(BELEG), titel: "Beleg vergrößern", text: "Zieh den Beleg mit zwei Fingern größer, wenn du etwas genauer lesen willst." });
      if (belegteil()) s.push({ ziel: belegteil, titel: "Belegteile erklären lassen", text: "Tippe auf so einen Teil des Belegs (oder auf das blaue i), dann siehst du eine kurze Erklärung." });
    } else {
      s.push({ ziel: () => erstes(["#bs-auftrag .fall", "#aufgabe .fall"]), titel: "Angabe lesen", text: "Lies zuerst die Angabe genau durch." });
    }
    const tippName = () => { const k = erstes(["#hilfzeile .tippmore", ".sticky .tippbtn"]); const x = k && (k.innerText || "").split("\n")[0].trim(); return x || "Tipp anzeigen"; };
    s.push(
      { ziel: () => erstes(["#hilfzeile .tippmore", ".sticky .tippbtn"]), titel: "Tipp anzeigen", text: () => "Wenn du nicht weiterweißt, tippe auf „" + tippName() + "“." },
      { ziel: () => erstes(["#buchung"]), titel: "Soll und Haben", text: "Tippe bei Soll und bei Haben auf „Konto wählen“ und dann auf „Betrag“. Wähle jeweils das Konto und den Betrag." },
      { ziel: () => erstes(["#pruefen", "#rzpruefen", ".sticky"]), titel: "Prüfen", text: "Wenn beide Seiten fertig sind, tippe auf „Prüfen“. Du siehst sofort, ob es stimmt, und danach die Lösung." }
    );
    return s;
  }


  /* Theoriefragen (Wissens-Duell, Vorschau 23.12.2026): 3 Schritte, Text je nach Fragetyp */
  function theorieSchritte() {
    const desk = () => window.matchMedia("(min-width:1024px)").matches;
    const typ = () => document.querySelector("#tf-view .tf-m-begriffe") ? "zuordnung" : document.querySelector("#tf-view .tf-luecke-satz") ? "luecke" : document.querySelector("#tf-view .tf-opt-list") ? "sc" : document.querySelector("#tf-view .tf-rf-grid") ? "rf" : "";
    const bereich = () => erstes(["#tf-view .tf-m-raster", "#tf-view .tf-m-begriffe", "#tf-view .tf-luecke-satz", "#tf-view .tf-opt-list", "#tf-view .tf-rf-grid"]);
    const auftext = () => {
      const t = typ();
      if (t === "zuordnung") return desk() ? "Tippe links einen Fall an und dann rechts die passende Bedeutung." : "Tippe oben einen Fall an und dann unten die passende Bedeutung.";
      if (t === "luecke") return "Lies den Satz. Tippe auf ein Wort – es kommt in die nächste freie Lücke. Tippst du auf eine gefüllte Lücke, wird sie wieder frei.";
      if (t === "sc") return "Lies die Frage und tippe auf die passende Antwort.";
      if (t === "rf") return "Lies die Aussage und tippe auf „Richtig“ oder „Falsch“.";
      return "Lies die Frage genau durch.";
    };
    const pruefZiel = () => erstes(["#tf-weiter", "#tf-pruefen"]) || erstes(["#tf-view .tf-d-mon", "#tf-duell"]);
    const pruefText = () => {
      if (erstes(["#tf-weiter"])) return "Tippe auf den Knopf, um weiterzumachen. Nimmst du dem Monster alle 5 Energiepunkte weg, gewinnst du die Runde!";
      if (erstes(["#tf-pruefen"])) return "Wenn alles ausgefüllt ist, tippe auf „Antwort prüfen“. Nimmst du dem Monster alle 5 Energiepunkte weg, gewinnst du die Runde!";
      return "Deine Antwort wird gleich beim Antippen ausgewertet. Nimmst du dem Monster alle 5 Energiepunkte weg, gewinnst du die Runde!";
    };
    return [
      { ziel: () => erstes(["#tf-duell"]), titel: "Das Duell", text: "Du trittst mit 3 Herzen gegen das Monster an. Jede richtige Antwort nimmt ihm 1 Energiepunkt weg – bei einer falschen verlierst du 1 Herz." },
      { ziel: bereich, titel: "Aufgabe lösen", text: auftext },
      { ziel: pruefZiel, titel: erstes(["#tf-weiter"]) ? "Weiter" : erstes(["#tf-pruefen"]) ? "Prüfen" : "Auswertung", text: pruefText }
    ];
  }

  /* „Neu hier?“: solange 0 Sterne und die Aufgaben-Tour in dieser Sitzung noch nicht gestartet/geschlossen wurde (nur sessionStorage). */
  const SKEY_SITZUNG = "btAufgabenTourSitzung";
  function sitzungGesehen() { try { return sessionStorage.getItem(SKEY_SITZUNG) === "1"; } catch (e) { return false; } }
  function sitzungMerken() { try { sessionStorage.setItem(SKEY_SITZUNG, "1"); } catch (e) { } }
  function sterneNull() {
    try {
      const M = window.BT && window.BT.MOT;
      if (!M || !M.stand) return false;
      const st = M.stand();
      return (st.summe || 0) === 0 && (st.richtig || 0) === 0;
    } catch (e) { return false; }
  }
  function neuHierWeg() {
    document.querySelectorAll(".neu-hier").forEach(b => b.remove());
    document.querySelectorAll(".sogehts-knopf.leuchtet").forEach(k => k.classList.remove("leuchtet"));
    document.querySelectorAll(".sg-neu-wrap").forEach(w => { const k = w.querySelector(".sogehts-knopf"); if (k) w.parentNode.insertBefore(k, w); w.remove(); });
    document.querySelectorAll(".hilfzeile.mit-neu").forEach(z => z.classList.remove("mit-neu"));
  }
  function neuHierPruefen() {
    const k = document.getElementById("sogehts-knopf");
    const zeigen = !!k && sichtbar(k) && !(T && T.art === "aufgabe") && !sitzungGesehen() && sterneNull();
    if (!zeigen) { neuHierWeg(); return; }
    if (k.closest(".sg-neu-wrap")) { k.classList.add("leuchtet"); return; }
    neuHierWeg();
    const zeile = k.parentElement;
    const wrap = document.createElement("div");
    wrap.className = "sg-neu-wrap";
    zeile.insertBefore(wrap, k);
    const b = document.createElement("button");
    b.type = "button";
    b.className = "neu-hier";
    b.textContent = "Neu hier?";
    b.setAttribute("aria-label", "Neu hier? Kurze Tour zur Aufgabe starten");
    wrap.appendChild(b);
    wrap.appendChild(k);
    k.classList.add("leuchtet");
    zeile.classList.add("mit-neu");
  }

  function huelle() {
    let box = document.getElementById("bt-tour");
    if (!box) {
      box = document.createElement("div");
      box.id = "bt-tour";
      box.innerHTML = `<div class="bt-tour-fang"></div><div class="bt-tour-ring" aria-hidden="true"></div>
        <div class="tourin" role="dialog" aria-modal="true" aria-labelledby="bt-tour-h" aria-describedby="bt-tour-t">
          <div class="tourk"><span class="bt-tour-nr"></span><button type="button" class="bt-tour-zu" id="bt-tour-zu">Schließen</button></div>
          <div class="bt-tour-scroll"><h2 id="bt-tour-h"></h2><p id="bt-tour-t"></p>
          <div class="tdots" aria-hidden="true"></div></div>
          <div class="btnrow"><button type="button" class="btn" id="bt-tour-zurueck">Zurück</button><button type="button" class="btn primary" id="bt-tour-weiter">Weiter</button></div>
        </div>`;
      document.body.appendChild(box);
      box.querySelector("#bt-tour-zu").onclick = () => ende();
      box.querySelector("#bt-tour-zurueck").onclick = () => zeigen(T.i - 1);
      box.querySelector("#bt-tour-weiter").onclick = () => { if (T.i >= T.schritte.length - 1) ende(); else zeigen(T.i + 1); };
    }
    return box;
  }

  function hlWeg() { document.querySelectorAll(".bt-tour-hl").forEach(e => e.classList.remove("bt-tour-hl")); }

  function untenFrei() {
    // Platz, den die untere Leiste (Tipp/Prüfen) einnimmt
    const st = document.querySelector(".sticky");
    if (!st || !sichtbar(st)) return 0;
    const r = st.getBoundingClientRect();
    return Math.max(0, window.innerHeight - r.top);
  }

  const ueberlappt = (a, c) => a && c && !(a.right <= c.left || a.left >= c.right || a.bottom <= c.top || a.top >= c.bottom);

  function platzieren() {
    if (!T) return;
    const box = huelle();
    const ring = box.querySelector(".bt-tour-ring");
    const karte = box.querySelector(".tourin");
    let ziel = T.ziel && document.contains(T.ziel) ? T.ziel : null;
    if (ziel && !sichtbar(ziel)) ziel = null;   // Ziel nicht (mehr) sichtbar: keinen Rahmen zeigen
    const unten = untenFrei();
    box.style.setProperty("--bt-unten", unten + "px");
    const setzen = oben => { karte.classList.toggle("oben", oben); karte.classList.toggle("unten", !oben); };
    karte.classList.remove("rechts", "links");
    if (!ziel) { ring.hidden = true; ring.style.display = "none"; hlWeg(); setzen(false); return; }
    ring.style.display = "";
    const r = ziel.getBoundingClientRect();
    const p = 5;
    ring.hidden = false;
    ring.style.left = (r.left - p) + "px"; ring.style.top = (r.top - p) + "px";
    ring.style.width = (r.width + 2 * p) + "px"; ring.style.height = (r.height + 2 * p) + "px";
    // Breiter Bildschirm mit zwei Spalten: Karte in die Spalte, in der das Ziel NICHT liegt
    if (window.innerWidth >= 1000) {
      const lay = ziel.closest(".ul-layout.mit-beleg");
      if (lay) {
        const links = (r.left + r.right) / 2 < window.innerWidth / 2;
        karte.classList.add(links ? "rechts" : "links");
        setzen(false);
        if (!ueberlappt(karte.getBoundingClientRect(), { left: r.left - p, right: r.right + p, top: r.top - p, bottom: r.bottom + p })) return;
        setzen(true);
        if (!ueberlappt(karte.getBoundingClientRect(), { left: r.left - p, right: r.right + p, top: r.top - p, bottom: r.bottom + p })) return;
        setzen(false);
      }
    }
    // Karte dorthin, wo sie das Ziel nicht verdeckt: zuerst unten (über der Tipp/Prüfen-Leiste), sonst oben.
    const rr = { left: r.left - p, right: r.right + p, top: r.top - p, bottom: r.bottom + p };
    setzen(false);
    if (ueberlappt(karte.getBoundingClientRect(), rr)) {
      setzen(true);
      if (ueberlappt(karte.getBoundingClientRect(), rr)) {
        // Ziel sehr hoch: Karte dorthin, wo weniger vom Ziel verdeckt wird
        const ko = karte.getBoundingClientRect();
        setzen(false);
        const ku = karte.getBoundingClientRect();
        const deck = k => Math.max(0, Math.min(k.bottom, rr.bottom) - Math.max(k.top, rr.top));
        setzen(deck(ko) < deck(ku));
      }
    }
  }

  function zielInsBild(ziel, karte) {
    if (!ziel) return;
    const unten = untenFrei();
    const kh = karte.offsetHeight;
    const r = ziel.getBoundingClientRect();
    const freiOben = 12, freiUnten = window.innerHeight - unten - 12;
    if (r.height + 12 <= (freiUnten - freiOben) - kh - 12) {
      // Ziel passt neben die Karte: mittig in den freien Bereich scrollen, die Karte weicht dann aus
      if (r.top >= freiOben && r.bottom <= freiUnten) return;
      const soll = freiOben + Math.max(0, (freiUnten - freiOben - r.height) / 2);
      window.scrollBy(0, r.top - soll);
    } else {
      // Ziel sehr hoch (z. B. großer Beleg): Oberkante des Ziels zeigen
      if (r.top < freiOben || r.top > freiOben + 80) window.scrollBy(0, r.top - freiOben - 4);
    }
  }

  function zeigen(i) {
    if (!T) return;
    if (i < 0) i = 0;
    if (i >= T.schritte.length) return ende();
    T.i = i;
    const s = T.schritte[i];
    const box = huelle();
    hlWeg();
    const ziel = s.ziel ? s.ziel() : null;
    T.ziel = ziel;
    T.ohneZiel = !s.ziel;
    const karte = box.querySelector(".tourin");
    if (ziel) { ziel.scrollIntoView({ block: T.art === "theorie" ? "nearest" : "center", inline: "nearest" }); zielInsBild(ziel, karte); ziel.classList.add("bt-tour-hl"); }
    const n = T.schritte.length;
    box.querySelector("#bt-tour-h").textContent = typeof s.titel === "function" ? s.titel() : s.titel;
    box.querySelector(".bt-tour-nr").textContent = "So geht’s · Schritt " + (i + 1) + " von " + n;
    box.querySelector("#bt-tour-t").textContent = typeof s.text === "function" ? s.text() : s.text;
    box.querySelector(".tdots").innerHTML = T.schritte.map((_, k) => `<i class="${k === i ? "on" : ""}"></i>`).join("");
    box.querySelector("#bt-tour-zurueck").disabled = i === 0;
    box.querySelector("#bt-tour-weiter").textContent = i === n - 1 ? "Fertig" : "Weiter";
    box.classList.add("open");
    platzieren();
    // Sehr hohes Ziel (großer Beleg): unter die oben sitzende Karte schieben, damit die Oberkante sichtbar bleibt
    if (ziel && karte.classList.contains("oben")) {
      const rr = ziel.getBoundingClientRect(), kr = karte.getBoundingClientRect();
      if (rr.top < kr.bottom + 10 && rr.bottom > kr.bottom) { window.scrollBy(0, rr.top - kr.bottom - 12); platzieren(); }
    }
    if (!ziel) window.scrollTo(0, 0);
    // Nach dem Scrollen zuverlässig nachmessen
    requestAnimationFrame(() => { platzieren(); requestAnimationFrame(platzieren); });
    setTimeout(platzieren, 250);
    setTimeout(platzieren, 600);
    const w = box.querySelector("#bt-tour-weiter"); if (w) w.focus({ preventScroll: true });
  }

  function start(art) {
    if (T) ende(true);
    const schritte = (art === "start" ? startSchritte() : art === "theorie" ? theorieSchritte() : aufgabenSchritte()).filter(s => !s.ziel || s.ziel());
    if (!schritte.length) return;
    if (art === "aufgabe") sitzungMerken();
    if (art === "aufgabe") neuHierWeg();
    T = { art, schritte, i: 0, ziel: null, vorher: document.activeElement };
    document.body.classList.add("bt-tour-an");
    zeigen(0);
  }
  function ende(ohneMerken) {
    if (!T) return;
    const vorher = T.vorher, art = T.art;
    T = null;
    hlWeg();
    const box = document.getElementById("bt-tour"); if (box) box.classList.remove("open");
    document.body.classList.remove("bt-tour-an");
    if (!ohneMerken) merken();
    if (art === "aufgabe") sitzungMerken();
    setTimeout(neuHierPruefen, 0);
    try { if (art === "aufgabe") { const k = document.getElementById("sogehts-knopf"); if (k) k.focus({ preventScroll: true }); } else if (vorher && vorher.focus) vorher.focus({ preventScroll: true }); } catch (e) { }
  }

  function autoStart() {
    autoGeplant = false;
    const istDemoParam = (() => { try { const p = new URLSearchParams(location.search); return !!(window._btHueLink || p.get("hue") || p.get("boss_demo") || p.get("klasse_demo") || p.get("hue_boss") || p.get("hue_lzk_demo") || p.get("klassenboss_demo")); } catch (e) { return false; } })();
    if (T || gesehen() || istDemoParam || imKlassenmodus() || !startseiteDa() || document.getElementById("av-geschenk-ov")) return;
    if (document.querySelector(".sheet.open, .kpview:not([hidden]), #vidmodal.open")) return;
    start("start");
  }
  function autoPlanen() {
    if (autoGeplant || T || gesehen()) return;
    autoGeplant = true;
    setTimeout(autoStart, 700);
  }

  // „So geht’s“ in der Aufgabe startet die Aufgaben-Tour (Knopf wird bei jedem Zeichnen neu erzeugt).
  document.addEventListener("click", ev => {
    const tk = ev.target && ev.target.closest && ev.target.closest("#tf-sogehts");
    if (tk) { ev.preventDefault(); start("theorie"); return; }
    const k = ev.target && ev.target.closest && ev.target.closest("#sogehts-knopf, .neu-hier");
    if (!k) return;
    ev.preventDefault();
    start("aufgabe");
  }, true);

  document.addEventListener("keydown", ev => {
    if (!T) return;
    if (ev.key === "Escape") { ev.preventDefault(); ende(); }
    else if (ev.key === "ArrowRight") { ev.preventDefault(); if (T.i >= T.schritte.length - 1) ende(); else zeigen(T.i + 1); }
    else if (ev.key === "ArrowLeft") { ev.preventDefault(); zeigen(T.i - 1); }
  });
  window.addEventListener("resize", () => platzieren());
  window.addEventListener("scroll", () => platzieren(), { passive: true });
  if (window.visualViewport) { visualViewport.addEventListener("resize", () => platzieren()); visualViewport.addEventListener("scroll", () => platzieren()); }

  // Neu gezeichnet (z. B. Startseite nach Lizenzprüfung) oder Ansicht gewechselt
  const app = document.getElementById("app");
  if (app && window.MutationObserver) {
    new MutationObserver(() => {
      if (T) {
        if (T.art === "start" && !startseiteDa()) return ende();
        if (T.art === "aufgabe" && !aufgabeDa()) return ende();
        if (T.art === "theorie" && !document.getElementById("tf-view")) return ende();
        { const s = T.schritte[T.i]; if (s && (!T.ziel || !document.contains(T.ziel))) T.ziel = s.ziel ? s.ziel() : null; }
        platzieren();
        return;
      }
      autoPlanen();
    }).observe(app, { childList: true, subtree: false });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", autoPlanen); else autoPlanen();
  const appN = document.getElementById("app");
  if (appN && window.MutationObserver) new MutationObserver(() => neuHierPruefen()).observe(appN, { childList: true, subtree: true });
  neuHierPruefen();
  window.BT_TOUR = { start, ende, aktiv: () => !!T, neuHierPruefen };
})();
