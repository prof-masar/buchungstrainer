/* Klassenwahl für beamer.html (Schullizenz / Klassenlizenz, Update 7)
   Bei „Gemeinsam üben“, „Im eigenen Tempo üben“ und „Lernzielkontrolle“ wählt die Lehrkraft eine IHRER Klassen von der Lizenzseite
   (lehrkraft.html, gleiche Anmeldung auf diesem Gerät). Die Live-Stunde wird dann am Lizenzserver an genau diese Klasse gebunden
   (lehrer.php, aktion „live“): Nur Schülergeräte dieser Klasse bekommen die Stunde angeboten. Einen eigenen Code für die Live-Stunde gibt es nicht:
   Neue Geräte steigen mit dem Klassencode (8 Zeichen) in die Klasse ein und sehen dann die laufende Stunde.
   Gelesen werden nur Token und Gerätekennung der Lizenzseite (localStorage, gleiche Website). Keine Anmeldung, keine Namen, keine Werbe- oder Analyse-Tracker. */
window.LS_KW = (function () {
  "use strict";
  const K = window.BT_KONFIG || {}, T = K.testmodus ? window.BT_TESTSERVER : null;
  const P_ = "buchungstrainer:lehrkraft:", K_GER = P_ + "geraet", K_TOK = P_ + "token", K_CODES = P_ + "codes";
  const ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } } };
  const AUTH = ["freigegeben", "token_ungueltig", "abgelaufen", "inaktiv", "keine_lehrkraft", "anfrage", "zugang_gesperrt", "noch_nicht_gueltig"];
  async function post(pfad, daten) {
    if (T) { try { return await T.post(pfad, daten); } catch (e) { return { ok: false, fehler: "nicht_verfuegbar" }; } }
    if (!K.lizenzServer) return { ok: false, fehler: "nicht_verfuegbar" };
    const ac = new AbortController(), to = setTimeout(() => ac.abort(), 10000);
    try {
      const r = await fetch(K.lizenzServer.replace(/\/$/, "") + pfad, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(daten), mode: "cors", credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", signal: ac.signal });
      let j = null; try { j = await r.json(); } catch (e) { }
      return j && typeof j === "object" ? j : { ok: false, fehler: "nicht_verfuegbar" };
    } catch (e) { return { ok: false, fehler: "nicht_verfuegbar" }; } finally { clearTimeout(to); }
  }
  const angemeldet = () => !!(ls.get(K_TOK) && ls.get(K_GER));
  const lehrer = (aktion, x) => post("/api/lehrer.php", Object.assign({ token: ls.get(K_TOK), geraet: ls.get(K_GER), aktion, codes: lokaleCodes() }, x || {})).then(codesVomServer);
  let lizenzHinweis = "";
  const lokaleCodes = () => {
    const out = {};
    try {
      const c = JSON.parse(ls.get(K_CODES) || "{}") || {};
      for (const liz of Object.values(c)) {
        if (liz && typeof liz === "object") for (const [id, code] of Object.entries(liz)) if (code) out[id] = code;
      }
    } catch (e) { }
    return out;
  };
  function codeMerken(lizenz, id, code) {
    if (!lizenz || !id || !code) return;
    try { const c = JSON.parse(ls.get(K_CODES) || "{}") || {}; c[lizenz] = c[lizenz] || {}; c[lizenz][id] = code; ls.set(K_CODES, JSON.stringify(c)); } catch (e) { }
  }
  function codesVomServer(j) {
    if (!j || !j.ok) return j;
    lizenzHinweis = (j.lizenz && j.lizenz.hinweis) || lizenzHinweis;
    if (j.neu && j.neu.code) codeMerken(lizenzHinweis, j.neu.id, j.neu.code);
    for (const k of j.klassen || []) if (k.code) codeMerken(lizenzHinweis, k.id, k.code);
    return j;
  }
  /* themen: null = alle Lektionen freigegeben, [] = keine, sonst Themen-IDs (qs-NN) der freigegebenen Lektionen */
  const klasseAus = k => ({ id: k.id, name: k.name, hinweis: k.hinweis || "", code: k.code || "", belegt: k.belegt || 0, themen: Array.isArray(k.themen) ? k.themen.filter(x => typeof x === "string") : null, themen_reihenfolge: Array.isArray(k.themen_reihenfolge) && k.themen_reihenfolge.length ? k.themen_reihenfolge.filter(x => typeof x === "string") : null, stand: +k.stand || 0 });
  /* Klassen der angemeldeten Lehrkraft. status: ok | abgemeldet | offline */
  async function klassenInner() {
    if (!angemeldet()) return { status: "abgemeldet" };
    const r = await post("/api/refresh.php", { token: ls.get(K_TOK), geraet: ls.get(K_GER) });   // frisches Token wie auf der Lizenzseite
    if (r.ok && r.token) ls.set(K_TOK, r.token);
    else if (r.fehler === "nicht_verfuegbar") return { status: "offline" };
    else if (AUTH.includes(r.fehler)) return { status: "abgemeldet", grund: r.grund || r.fehler };
    const j = await lehrer("uebersicht");
    if (j.ok) { lizenzHinweis = (j.lizenz && j.lizenz.hinweis) || lizenzHinweis; return { status: "ok", klassen: (j.klassen || []).map(klasseAus), lizenz: j.lizenz || {} }; }
    if (j.fehler === "nicht_verfuegbar") return { status: "offline" };
    return { status: "abgemeldet", grund: j.grund || j.fehler };
  }
  /* Nie endlos laden: nach spätestens 15 Sekunden gilt „offline“ (Meldung mit „Neu laden“), egal was am Netz oder Server hängt. */
  function klassen() {
    return new Promise(res => {
      let fertig = false;
      const zeit = setTimeout(() => { if (!fertig) { fertig = true; res({ status: "offline" }); } }, 15000);
      klassenInner().then(r => { if (!fertig) { fertig = true; clearTimeout(zeit); res(r); } }, () => { if (!fertig) { fertig = true; clearTimeout(zeit); res({ status: "offline" }); } });
    });
  }
  /* Neue Klasse (wie auf der Lizenzseite). Der Klassencode liegt am Lizenzserver und wird zusätzlich lokal gemerkt. */
  async function anlegen(name) {
    const j = await lehrer("klasse_neu", { name });
    if (j.ok && j.neu) {
      lizenzHinweis = (j.lizenz && j.lizenz.hinweis) || lizenzHinweis;
      try { const c = JSON.parse(ls.get(K_CODES) || "{}") || {}; c[lizenzHinweis] = c[lizenzHinweis] || {}; c[lizenzHinweis][j.neu.id] = j.neu.code; ls.set(K_CODES, JSON.stringify(c)); } catch (e) { }
      const k = (j.klassen || []).find(x => x.id === j.neu.id) || { id: j.neu.id, name };
      return { ok: true, klasse: Object.assign(klasseAus(k), { belegt: 0 }), code: j.neu.code, klassen: (j.klassen || []).map(klasseAus), lizenz: j.lizenz || {} };
    }
    return { ok: false, fehler: j.fehler || "nicht_verfuegbar", max_klassen: j.max_klassen };
  }
  /* Klassencode (8 Zeichen): zuerst vom Lizenzserver (jedes Gerät derselben Lizenz), sonst lokal, sonst Testdaten. */
  function klassencode(k) {
    if (!k) return "";
    if (k.code && (!k.hinweis || k.code.slice(-4) === k.hinweis)) return k.code;
    try {
      const c = JSON.parse(ls.get(K_CODES) || "{}") || {};
      const x = (c[lizenzHinweis] || {})[k.id];
      if (x && (!k.hinweis || x.slice(-4) === k.hinweis)) return x;
    } catch (e) { }
    if (T && k.hinweis) { const f = (T.KLASSEN || []).find(f => f.name === k.name && f.code.slice(-4) === k.hinweis); if (f) return f.code.slice(0, 4) + "-" + f.code.slice(4); }
    return "";
  }
  /* Neuer Klassencode für eine Klasse (lehrer.php, aktion „code_neu“). Der alte Code gilt dann nicht mehr,
     Geräte in der Klasse bleiben drin. Server und alle Geräte der Lizenz zeigen danach den neuen Code. */
  async function codeNeu(id) {
    const j = await lehrer("code_neu", { id });
    if (j.ok && j.neu && j.neu.code) {
      lizenzHinweis = (j.lizenz && j.lizenz.hinweis) || lizenzHinweis;
      try { const c = JSON.parse(ls.get(K_CODES) || "{}") || {}; c[lizenzHinweis] = c[lizenzHinweis] || {}; c[lizenzHinweis][j.neu.id || id] = j.neu.code; ls.set(K_CODES, JSON.stringify(c)); } catch (e) { }
      return { ok: true, code: j.neu.code, klassen: (j.klassen || []).map(klasseAus), lizenz: j.lizenz || {} };
    }
    return { ok: false, fehler: j.fehler || "nicht_verfuegbar" };
  }
  /* Live-Stunde an die Klasse binden (code) oder lösen (null). Ergebnis: gebunden | geloest | nicht_unterstuetzt | fehler */
  async function binden(id, code) {
    const j = await lehrer("live", { id, code: code || null });
    if (j.ok) return code ? "gebunden" : "geloest";
    if (j.fehler === "aktion") return "nicht_unterstuetzt";   // Lizenzserver mit Update 6
    return "fehler";
  }
  /* Themen für eine Klasse freigeben (lehrer.php, aktion „themen“; gibt es am Lizenzserver seit Update 6).
     Die Schülergeräte der Klasse bekommen die Freigabe beim nächsten Abgleich (refresh.php → klasse.themen). */
  async function freigeben(id, themen) {
    const j = await lehrer("themen", { id, themen: themen === null ? null : themen });
    if (j.ok) return { ok: true, klassen: (j.klassen || []).map(klasseAus), lizenz: j.lizenz || {} };
    return { ok: false, fehler: j.fehler || "nicht_verfuegbar" };
  }
  /* Eigene Themenreihenfolge pro Klasse am Server speichern (lehrer.php, aktion „themen_reihenfolge“; abwärtskompatibel bei älterem Server) */
  async function themenReihenfolge(id, reihenfolge) {
    const j = await lehrer("themen_reihenfolge", { id, themen_reihenfolge: Array.isArray(reihenfolge) && reihenfolge.length ? reihenfolge : null });
    if (j.ok) return { ok: true, klassen: (j.klassen || []).map(klasseAus), lizenz: j.lizenz || {} };
    return { ok: false, fehler: j.fehler === "aktion" ? "nicht_unterstuetzt" : (j.fehler || "nicht_verfuegbar") };
  }
  /* Lehrer-Modus: Hausübung über den Klassencode. h = { n, themen, titel } legt eine neue an (bestehende bleiben), null zieht sie zurück (hue, sonst die einzige offene).
     Abschließen: keine neuen Ergebnisse, Übersicht bleibt. Rückmeldung nur als Klassensumme (ab 5 Abgaben), nichts je Gerät, ohne Namen. fehler „nicht_unterstuetzt“: älterer Lizenzserver, dann bleibt der Link. */
  const hueAntwort = j => j.ok ? Object.assign({ ok: true }, j) : { ok: false, fehler: j.fehler === "aktion" ? "nicht_unterstuetzt" : (j.fehler || "nicht_verfuegbar") };
  const hausuebungSetzen = async (id, h, hue) => hueAntwort(await lehrer("hausuebung", Object.assign({ id, hausuebung: h }, hue ? { hue } : {})));
  const hausuebungAbschliessen = async (id, hue) => hueAntwort(await lehrer("hausuebung_abschliessen", { id, hue }));
  const hausuebungErgebnisse = async id => hueAntwort(await lehrer("hausuebung_ergebnisse", { id }));
  /* Fortschritt je Geräteplatz (Update 12): Sterne, gelöste Belege, geprüft, richtig, %, letztes Üben. Keine Namen. fehler „nicht_unterstuetzt“: Lizenzserver ohne Update 12. */
  const fortschritt = async id => hueAntwort(await lehrer("fortschritt", { id }));
  /* Avatar-Pseudonym-Fortschritt (rein im RAM am Server, keine Namen, keine Access-Logs) */
  const avatarPost = (aktion, x) => post("/api/avatar.php", Object.assign({ token: ls.get(K_TOK), geraet: ls.get(K_GER), aktion }, x || {}));
  const avatarAbrufen = async id => hueAntwort(await avatarPost("abrufen", { klasse_id: +id }));
  const avatarToggle = async (id, aktiv) => hueAntwort(await avatarPost("toggle", { klasse_id: +id, aktiv: !!aktiv }));
  const avatarLeeren = async id => hueAntwort(await avatarPost("leeren", { klasse_id: +id }));
  /* Klasse umbenennen (lehrer.php, aktion „klasse_umbenennen“, seit 22.12.2026) und löschen (aktion „klasse_loeschen“). Code, Geräte und Fortschritt bleiben beim Umbenennen. */
  const klAntwort = j => j && j.ok ? { ok: true, klassen: (j.klassen || []).map(klasseAus), lizenz: j.lizenz || {} } : { ok: false, fehler: j && j.fehler === "aktion" ? "nicht_unterstuetzt" : ((j && j.fehler) || "nicht_verfuegbar") };
  const umbenennen = async (id, name) => klAntwort(await lehrer("klasse_umbenennen", { id: +id, name: String(name || "") }));
  const loeschen = async id => klAntwort(await lehrer("klasse_loeschen", { id: +id }));
  return { angemeldet, klassen, anlegen, umbenennen, loeschen, klassencode, codeNeu, binden, freigeben, themenReihenfolge, hausuebungSetzen, hausuebungAbschliessen, hausuebungErgebnisse, fortschritt, avatarAbrufen, avatarToggle, avatarLeeren };
})();
