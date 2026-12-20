"""Themenwahl Gemeinsam üben / Tempo / LZK: Live-Stunde nur einmal anlegen;
bei 429 oder Netzfehler klare Meldung, kein Nachfragen in der Schleife,
Starten erst wenn die Stunde offen ist.
Live-Server wird nachgestellt (page.route). Kein aktion=neu gegen https://profmasar.at/live.
Aufruf: /workspace/bt_fiktive_firmen/venv_tests/bin/pytest /workspace/bt_live_oeffnen_tests/test_live_oeffnen.py -q
Optional: BT_REPO=… BT_SHOTS=… """
import http.server, json, os, re, threading, time
from pathlib import Path
import pytest
from playwright.sync_api import sync_playwright

REPO = Path(os.environ.get("BT_REPO", str(Path(__file__).resolve().parent.parent)))
SHOTS = Path(os.environ.get("BT_SHOTS", "/workspace/bt_screens/live_nach_ende"))
LEHRER = "BT-TEST-ZUGA-NGAA-2222"
H = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "*",
    "Access-Control-Allow-Methods": "GET, POST",
    "Content-Type": "application/json",
}
MSG_429 = "Gerade können keine neuen Übungsstunden geöffnet werden. Bitte in ein paar Minuten noch einmal versuchen."
MSG_NETZ = "Die Stunde konnte nicht geöffnet werden. Bitte die Verbindung prüfen und noch einmal versuchen."


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=str(REPO), **k)

    def log_message(self, *a, **k):
        pass

    def do_GET(self):
        path = self.path.split("?", 1)[0]
        if path == "/konfig.js":
            text = (REPO / "konfig.js").read_text(encoding="utf-8").replace("testmodus: false", "testmodus: true")
            data = text.encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/javascript; charset=utf-8")
            self.send_header("Content-Length", str(len(data)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(data)
            return
        return super().do_GET()


@pytest.fixture(scope="module")
def base():
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    yield f"http://127.0.0.1:{srv.server_address[1]}"
    srv.shutdown()


@pytest.fixture(scope="module")
def browser():
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        yield b
        b.close()


class LiveFake:
    def __init__(self, modus="ok"):
        self.modus = modus  # ok | 429 | netz | erst429
        self.neu = []
        self.ende = []
        self.andere_live = []
        self.lizenz = []
        self.n = 0

    def ok(self, route, body, status=200):
        return route.fulfill(status=status, headers=H, body=json.dumps(body))

    def handler(self, route):
        u = route.request.url
        m = route.request.method
        body = route.request.post_data or ""
        if "profmasar.at/lizenz" in u:
            self.lizenz.append(u)
            return route.abort()
        if m == "OPTIONS":
            return route.fulfill(status=204, headers=H)
        try:
            j = json.loads(body) if body else {}
        except Exception:
            j = {}
        if "sitzung.php" in u:
            a = j.get("aktion")
            if a == "neu":
                self.neu.append({"t": time.time(), "modus": j.get("modus") or "live"})
                if self.modus == "429":
                    return self.ok(route, {"ok": False, "grund": "zu_viele"}, 429)
                if self.modus == "netz":
                    return route.abort("internetdisconnected")
                if self.modus == "erst429":
                    self.modus = "ok"
                    return self.ok(route, {"ok": False, "grund": "zu_viele"}, 429)
                if self.modus == "langsam":
                    time.sleep(1.2)
                    self.n += 1
                    code = "ABC23%d" % (self.n + 3)
                    return self.ok(route, {"ok": True, "code": code, "token": "t" * 40})
                self.n += 1
                code = "ABC23%d" % (self.n + 3)
                return self.ok(route, {"ok": True, "code": code, "token": "t" * 40})
            if a == "ende":
                self.ende.append(j.get("code"))
                return self.ok(route, {"ok": True})
            return self.ok(route, {"ok": True, "offen": True})
        if "klasse.php" in u:
            return self.ok(route, {"ok": True, "offen": True, "phase": "warten", "modus": "live", "faelle": [], "aktuell": "", "teilnehmer": [], "zellen": []})
        if "profmasar.at/live" in u:
            self.andere_live.append((m, u, j.get("aktion")))
            return self.ok(route, {"ok": True})
        return route.abort()


def anmelden_und_themen(browser, base, modus="ok", vw=1280):
    c = browser.new_context(viewport={"width": vw, "height": 900}, locale="de-AT")
    fake = LiveFake(modus)
    c.fake = fake
    c.route(re.compile(r"https://profmasar\.at/.*"), fake.handler)
    pg = c.new_page()
    pg.fehler = []
    pg.on("pageerror", lambda e: pg.fehler.append(str(e)))
    pg.goto(base + "/lehrkraft.html")
    pg.fill("#schluessel", LEHRER)
    pg.click("#anmok")
    pg.wait_for_selector("#belegt", timeout=20000)
    pg.goto(base + "/beamer.html")
    pg.wait_for_selector("#ls-gemein", timeout=20000)
    return pg


def oeffnen(pg, knopf="#ls-gemein"):
    pg.click(knopf)
    pg.wait_for_selector("#ls-klasse-status", timeout=20000)


def thema_klick(pg, thema="qs-03"):
    pg.evaluate(
        """id => {
          const b = document.querySelector('[data-thema=\"' + id + '\"]');
          if (b) b.click();
        }""",
        thema,
    )


def shot(pg, name):
    if not SHOTS:
        return
    SHOTS.mkdir(parents=True, exist_ok=True)
    pg.screenshot(path=str(SHOTS / name), full_page=False)


def js_fehler(pg):
    return [e for e in pg.fehler if "access control" not in e.lower()]


def test_429_eine_anfrage_meldung_starten_gesperrt(browser, base):
    pg = anmelden_und_themen(browser, base, "429")
    fake = pg.context.fake
    oeffnen(pg)
    pg.wait_for_function("() => (window.LIVE && LIVE.lobbyFehler) || false", timeout=10000)
    pg.wait_for_timeout(800)
    thema_klick(pg, "qs-03")
    pg.wait_for_timeout(400)
    thema_klick(pg, "qs-04")
    pg.wait_for_timeout(800)
    status = pg.inner_text("#ls-klasse-status")
    assert status == MSG_429, status
    assert "wird geöffnet" not in status
    assert pg.locator("#ls-klasse-nochmal").count() == 1
    assert pg.locator("#ls-klasse-nochmal").inner_text().strip() == "Nochmal versuchen"
    assert pg.locator("#ls-los").is_disabled()
    assert len(fake.neu) == 1, "kein weiteres aktion=neu nach Render oder Themenklick, war %s" % len(fake.neu)
    assert fake.lizenz == []
    shot(pg, "nachher_429_gemeinsam.png")
    karte = pg.locator("#ls-live-code")
    if karte.count():
        karte.screenshot(path=str(SHOTS / "nachher_429_karte.png"))
    assert js_fehler(pg) == []
    pg.context.close()


def test_429_nochmal_dann_offen(browser, base):
    pg = anmelden_und_themen(browser, base, "erst429")
    fake = pg.context.fake
    oeffnen(pg)
    pg.wait_for_selector("#ls-klasse-nochmal", timeout=10000)
    assert pg.inner_text("#ls-klasse-status") == MSG_429
    assert pg.locator("#ls-los").is_disabled()
    assert len(fake.neu) == 1
    pg.click("#ls-klasse-nochmal")
    pg.wait_for_function("() => window.LIVE && LIVE.sitzung && LIVE.sitzung.code", timeout=15000)
    pg.wait_for_function("() => window.LIVE && LIVE.sitzung && LIVE.sitzung.klasse && LIVE.sitzung.klasse.status === 'gebunden'", timeout=15000)
    assert "offen" in pg.inner_text("#ls-klasse-status").lower()
    assert pg.locator("#ls-klasse-nochmal").count() == 0
    assert not pg.locator("#ls-los").is_disabled()
    assert len(fake.neu) == 2
    shot(pg, "nachher_429_nochmal_ok.png")
    assert js_fehler(pg) == []
    pg.context.close()


def test_netz_eine_anfrage_meldung(browser, base):
    pg = anmelden_und_themen(browser, base, "netz")
    fake = pg.context.fake
    oeffnen(pg)
    pg.wait_for_function("() => (window.LIVE && LIVE.lobbyFehler) || false", timeout=10000)
    pg.wait_for_timeout(800)
    thema_klick(pg, "qs-03")
    pg.wait_for_timeout(600)
    status = pg.inner_text("#ls-klasse-status")
    assert status == MSG_NETZ, status
    assert "wird geöffnet" not in status
    assert pg.locator("#ls-klasse-nochmal").count() == 1
    assert pg.locator("#ls-los").is_disabled()
    assert len(fake.neu) == 1, len(fake.neu)
    shot(pg, "nachher_netz_gemeinsam.png")
    assert js_fehler(pg) == []
    pg.context.close()


def test_erfolg_einmal_neu_starten_an(browser, base):
    pg = anmelden_und_themen(browser, base, "ok")
    fake = pg.context.fake
    oeffnen(pg)
    pg.wait_for_function("() => window.LIVE && LIVE.sitzung && LIVE.sitzung.code", timeout=15000)
    pg.wait_for_function("() => !document.getElementById('ls-los').disabled", timeout=10000)
    thema_klick(pg, "qs-03")
    pg.wait_for_timeout(400)
    thema_klick(pg, "qs-01")
    pg.wait_for_timeout(600)
    assert len(fake.neu) == 1, len(fake.neu)
    assert not pg.locator("#ls-los").is_disabled()
    assert pg.evaluate("LIVE.sitzung.code")
    shot(pg, "nachher_ok_gemeinsam.png")
    assert js_fehler(pg) == []
    pg.context.close()


def test_in_flight_kein_zweites_neu(browser, base):
    pg = anmelden_und_themen(browser, base, "langsam")
    fake = pg.context.fake
    oeffnen(pg)
    pg.wait_for_timeout(200)
    thema_klick(pg, "qs-03")
    thema_klick(pg, "qs-04")
    pg.wait_for_function("() => window.LIVE && LIVE.sitzung && LIVE.sitzung.code", timeout=15000)
    pg.wait_for_timeout(300)
    assert len(fake.neu) == 1, "während der laufenden Anfrage kein zweites aktion=neu, war %s" % len(fake.neu)
    assert not pg.locator("#ls-los").is_disabled()
    assert js_fehler(pg) == []
    pg.context.close()


@pytest.mark.parametrize("knopf", ["#ls-tempo", "#ls-lzk"])
def test_429_auch_tempo_und_lzk(browser, base, knopf):
    pg = anmelden_und_themen(browser, base, "429")
    fake = pg.context.fake
    oeffnen(pg, knopf)
    pg.wait_for_function("() => (window.LIVE && LIVE.lobbyFehler) || false", timeout=10000)
    pg.wait_for_timeout(700)
    assert pg.inner_text("#ls-klasse-status") == MSG_429
    assert pg.locator("#ls-los").is_disabled()
    assert pg.locator("#ls-klasse-nochmal").count() == 1
    assert len(fake.neu) == 1, len(fake.neu)
    assert js_fehler(pg) == []
    pg.context.close()


# ---------------------------------------------------------------------------
# Nach „Stunde beenden“: alte Stunde verwerfen, neue sauber öffnen (Mock-Server mit Zustand)
# ---------------------------------------------------------------------------
MSG_NICHT_OFFEN = "Diese Stunde ist nicht mehr offen. Bitte noch einmal versuchen."


class Zustand:
    """Server wie sitzung.php/klasse.php: beendete Stunde -> reihe/fall/beitreten 410 sitzung_beendet, ende bleibt ok,
    klasse.php mit falschem Schlüssel 403 nicht_erlaubt, mit richtigem Schlüssel 200 und offen:false."""

    def __init__(self, limit=120):
        self.s = {}
        self.n = 0
        self.log = []
        self.limit = limit

    def antwort(self, route, body, status=200):
        return route.fulfill(status=status, headers=H, body=json.dumps(body))

    def sitz(self, code):
        return self.s.get(code)

    def handler(self, route):
        u = route.request.url
        m = route.request.method
        tok = route.request.headers.get("x-lk-token", "")
        if "profmasar.at/lizenz" in u:
            return route.abort()
        if m == "OPTIONS":
            return route.fulfill(status=204, headers=H)
        try:
            j = json.loads(route.request.post_data or "{}")
        except Exception:
            j = {}
        if "sitzung.php" in u:
            a = j.get("aktion")
            code = j.get("code")
            self.log.append((a, code))
            if a == "neu":
                if len(self.s) >= self.limit:
                    return self.antwort(route, {"ok": False, "grund": "zu_viele"}, 429)
                self.n += 1
                c = "NEUA%s%s" % ("23456789"[(self.n // 8) % 8], "23456789"[self.n % 8])
                tk = ("%02d" % self.n) * 20
                modus = j.get("modus") or "live"
                self.s[c] = {"token": tk, "offen": True, "modus": modus, "phase": "tempo" if modus != "live" else "warten",
                             "faelle": [], "reihe": j.get("faelle") or [], "aktuell": ""}
                return self.antwort(route, {"ok": True, "code": c, "token": tk, "modus": modus})
            st = self.sitz(code)
            if not st or st["token"] != tok:
                return self.antwort(route, {"ok": False, "grund": "nicht_erlaubt"}, 403)
            if a == "ende":
                st["offen"] = False
                return self.antwort(route, {"ok": True})
            if not st["offen"]:
                return self.antwort(route, {"ok": False, "grund": "sitzung_beendet"}, 410)
            if a == "reihe":
                st["reihe"] = j.get("faelle") or []
                return self.antwort(route, {"ok": True, "faelle": st["reihe"], "reihe": st["reihe"]})
            if a == "fall":
                st["aktuell"] = j.get("fall")
                st["phase"] = "fall"
                st["faelle"] = list(dict.fromkeys(st["faelle"] + [j.get("fall")]))
                return self.antwort(route, {"ok": True, "fall": j.get("fall"), "phase": "fall", "faelle": st["faelle"]})
            if a == "abschliessen":
                st["phase"] = "abschluss"
                return self.antwort(route, {"ok": True, "phase": "abschluss"})
            return self.antwort(route, {"ok": True})
        if "klasse.php" in u:
            code = re.search(r"code=([A-Z0-9]+)", u)
            code = code.group(1) if code else ""
            self.log.append(("klasse", code))
            st = self.sitz(code)
            if not st or st["token"] != tok:
                return self.antwort(route, {"ok": False, "grund": "nicht_erlaubt"}, 403)
            return self.antwort(route, {"ok": True, "code": code, "offen": st["offen"], "phase": st["phase"], "aktuell": st["aktuell"],
                                        "faelle": st["faelle"], "modus": st["modus"], "reihe": st["reihe"], "teilnehmer": ["Tester1", "Tester2"],
                                        "zellen": [], "fehler": [], "fortschritt": []})
        if "profmasar.at/live" in u:
            return self.antwort(route, {"ok": True})
        return route.abort()

    def neu_zahl(self, modus=None):
        return len([1 for a, _ in self.log if a == "neu"])

    def klasse_codes(self, seit=0):
        return [c for a, c in self.log[seit:] if a == "klasse"]


def zustand_seite(browser, base, limit=120, vw=1280):
    c = browser.new_context(viewport={"width": vw, "height": 900}, locale="de-AT")
    z = Zustand(limit)
    c.zustand = z
    c.route(re.compile(r"https://profmasar\.at/.*"), z.handler)
    pg = c.new_page()
    pg.fehler = []
    pg.on("pageerror", lambda e: pg.fehler.append(str(e)))
    pg.goto(base + "/lehrkraft.html")
    pg.fill("#schluessel", LEHRER)
    pg.click("#anmok")
    pg.wait_for_selector("#belegt", timeout=20000)
    pg.goto(base + "/beamer.html")
    pg.wait_for_selector("#ls-gemein", timeout=20000)
    return pg, z


def stunde_starten(pg, knopf="#ls-gemein", thema="qs-03"):
    """Modus wählen, Thema wählen, Starten (Gemeinsam: der erste Fall wird vorgegeben)."""
    pg.click(knopf)
    pg.wait_for_selector("#ls-klasse-status", timeout=20000)
    pg.wait_for_function("() => window.LIVE && LIVE.sitzung && LIVE.sitzung.code", timeout=15000)
    pg.wait_for_function("() => !document.getElementById('ls-los').disabled", timeout=10000)
    thema_klick(pg, thema)
    pg.wait_for_timeout(300)
    pg.click("#ls-los")


def stunde_beenden(pg):
    pg.wait_for_function("() => document.getElementById('lkbar') && !document.getElementById('lkbar').hidden", timeout=15000)
    pg.click("#lklive")
    pg.wait_for_selector("#lkende", timeout=10000)
    pg.once("dialog", lambda d: d.accept())
    pg.click("#lkende")
    pg.wait_for_function("() => !window.LIVE.sitzung || !LIVE.sitzung.code", timeout=10000)


def sitz_code(pg):
    return pg.evaluate("(LIVE.sitzung && LIVE.sitzung.code) || ''")


def test_nach_ende_anzeige_zurueckgesetzt(browser, base):
    """Punkt 3: nach „Stunde beenden“ keine Leiste „x von y fertig“ / „Geräte dabei“, Speicher leer, kein Poll mehr auf den alten Code."""
    pg, z = zustand_seite(browser, base)
    stunde_starten(pg)
    pg.wait_for_function("() => window.LIVE && LIVE.daten && LIVE.daten.phase === 'fall'", timeout=15000)
    pg.wait_for_selector("#lkbar:not([hidden]) #lkzaehler", timeout=10000)
    alt = sitz_code(pg)
    shot(pg, "vorher_nachher_01_stunde_laeuft_leiste.png")
    stunde_beenden(pg)
    assert sitz_code(pg) == ""
    assert pg.evaluate("sessionStorage.getItem('buchungstrainer:live-lehrer')") in (None, "null")
    n0 = len(z.log)
    pg.evaluate("document.dispatchEvent(new Event('visibilitychange'))")
    pg.wait_for_timeout(3500)
    assert alt not in z.klasse_codes(n0), "kein Poll mehr auf den alten Code"
    assert pg.locator("#lkbar").count() == 0 or pg.locator("#lkbar").is_hidden()
    body = pg.inner_text("body")
    assert "von 5 fertig" not in body and " fertig" not in pg.inner_text("#lehrerstart").split("Klasse")[0]
    assert pg.locator("#lkzaehler").count() == 0 or not pg.locator("#lkzaehler").is_visible()
    shot(pg, "nachher_03_nach_ende_hub.png")
    assert js_fehler(pg) == []
    pg.context.close()


def test_nach_ende_schlusstext_zaehlt_gespielte_faelle(browser, base):
    """Punkt 4: 5 Fälle geplant, 1 gespielt -> „1 Geschäftsfall“."""
    pg, z = zustand_seite(browser, base)
    stunde_starten(pg)
    pg.wait_for_function("() => window.LIVE && LIVE.daten && LIVE.daten.phase === 'fall'", timeout=15000)
    assert pg.evaluate("LIVE.sitzung.plan.length") > 1
    stunde_beenden(pg)
    txt = pg.inner_text("#ls-gratulation")
    assert "Die Stunde ist zu Ende · 1 Geschäftsfall." in txt, txt
    shot(pg, "nachher_04_endtext_1_fall.png")
    pg.context.close()


def test_nach_ende_ohne_gespielte_faelle_keine_zahl(browser, base):
    pg, z = zustand_seite(browser, base)
    pg.click("#ls-gemein")
    pg.wait_for_function("() => window.LIVE && LIVE.sitzung && LIVE.sitzung.code", timeout=15000)
    pg.wait_for_function("() => !document.getElementById('ls-los').disabled", timeout=10000)
    # Stunde beenden ohne Fall: über LIVE-Ansicht
    pg.evaluate("LIVE.oeffnen()")
    pg.wait_for_selector("#lkende", timeout=10000)
    pg.click("#lkende")
    pg.wait_for_selector("#ls-gratulation", timeout=10000)
    assert pg.inner_text("#ls-gratulation").strip().endswith("Die Stunde ist zu Ende.")
    pg.context.close()


@pytest.mark.parametrize("modus,knopf", [("live", "#ls-gemein"), ("tempo", "#ls-tempo"), ("lzk", "#ls-lzk")])
def test_nach_ende_neue_stunde_gleicher_modus_oeffnet_neu(browser, base, modus, knopf):
    """Punkt 2: nach „Stunde beenden“ wird der alte Code verworfen; derselbe Modus legt eine neue Stunde an und ist offen."""
    pg, z = zustand_seite(browser, base)
    pg.click(knopf)
    pg.wait_for_selector("#ls-klasse-status", timeout=20000)
    pg.wait_for_function("() => window.LIVE && LIVE.sitzung && LIVE.sitzung.code", timeout=15000)
    alt = sitz_code(pg)
    pg.wait_for_function("() => LIVE.sitzung.klasse && LIVE.sitzung.klasse.status === 'gebunden'", timeout=15000)
    pg.evaluate("LIVE.oeffnen()")
    pg.wait_for_selector("#lkende", timeout=10000)
    pg.click("#lkende")
    pg.wait_for_selector("#ls-gratulation", timeout=10000)
    assert sitz_code(pg) == ""
    n0 = z.neu_zahl()
    pg.click(knopf)
    pg.wait_for_selector("#ls-klasse-status", timeout=20000)
    pg.wait_for_function("(alt) => LIVE.sitzung && LIVE.sitzung.code && LIVE.sitzung.code !== alt", arg=alt, timeout=15000)
    pg.wait_for_function("() => LIVE.sitzung.klasse && LIVE.sitzung.klasse.status === 'gebunden'", timeout=15000)
    assert z.neu_zahl() == n0 + 1
    assert pg.inner_text("#ls-klasse-status") == "Die Klasse ist offen."
    assert pg.locator("#ls-klasse-nochmal").count() == 0
    assert not pg.locator("#ls-los").is_disabled()
    shot(pg, "nachher_02_%s_nach_ende_neu_offen.png" % modus)
    assert js_fehler(pg) == []
    pg.context.close()


def test_nach_ende_anderer_modus_ein_neu(browser, base):
    pg, z = zustand_seite(browser, base)
    stunde_starten(pg)
    pg.wait_for_function("() => window.LIVE && LIVE.daten && LIVE.daten.phase === 'fall'", timeout=15000)
    stunde_beenden(pg)
    n0 = z.neu_zahl()
    pg.click("#ls-tempo")
    pg.wait_for_function("() => LIVE.sitzung && LIVE.sitzung.code && LIVE.sitzung.modus === 'tempo'", timeout=15000)
    assert z.neu_zahl() == n0 + 1
    pg.context.close()


def test_toter_code_bei_starten_meldung_und_nochmal_neue_stunde(browser, base):
    """Punkt 2: gespeicherter, am Server längst beendeter Code (z. B. alter Tab / alter Stand): „Starten“ meldet klar,
    „Nochmal versuchen“ öffnet eine neue Stunde; kein stilles Dauer-„wird geöffnet“."""
    pg, z = zustand_seite(browser, base)
    pg.click("#ls-gemein")
    pg.wait_for_function("() => window.LIVE && LIVE.sitzung && LIVE.sitzung.code", timeout=15000)
    pg.wait_for_function("() => !document.getElementById('ls-los').disabled", timeout=10000)
    alt = sitz_code(pg)
    z.s[alt]["offen"] = False                       # Server hat die Stunde beendet (anderes Gerät, Ablauf, alter Tab)
    thema_klick(pg, "qs-03")
    pg.wait_for_timeout(300)
    n0 = z.neu_zahl()
    pg.click("#ls-los")
    pg.wait_for_selector("#ls-klasse-nochmal", timeout=10000)
    assert pg.inner_text("#ls-klasse-status") == MSG_NICHT_OFFEN
    assert pg.locator("#ls-klasse-nochmal").inner_text().strip() == "Nochmal versuchen"
    assert sitz_code(pg) == ""
    assert z.neu_zahl() == n0
    shot(pg, "nachher_05_toter_code_meldung.png")
    pg.click("#ls-klasse-nochmal")
    pg.wait_for_function("(alt) => LIVE.sitzung && LIVE.sitzung.code && LIVE.sitzung.code !== alt", arg=alt, timeout=15000)
    pg.wait_for_function("() => LIVE.sitzung.klasse && LIVE.sitzung.klasse.status === 'gebunden'", timeout=15000)
    assert z.neu_zahl() == n0 + 1
    assert pg.inner_text("#ls-klasse-status") == "Die Klasse ist offen."
    assert js_fehler(pg) == []
    pg.context.close()


def test_beendete_stunde_beim_poll_verworfen(browser, base):
    """Stunde läuft, Server beendet sie (anderes Gerät): Leiste weg, alter Code verworfen, nächste Stunde neu."""
    pg, z = zustand_seite(browser, base)
    stunde_starten(pg)
    pg.wait_for_function("() => window.LIVE && LIVE.daten && LIVE.daten.phase === 'fall'", timeout=15000)
    alt = sitz_code(pg)
    z.s[alt]["offen"] = False
    pg.wait_for_function("() => !LIVE.sitzung || !LIVE.sitzung.code", timeout=10000)
    assert pg.locator("#lkbar").is_hidden() or pg.locator("#lkbar").count() == 0
    pg.context.close()


def test_punkte_pille_im_live_modus_weg(browser, base):
    """Punkt 6: „0 P.“ im Kopf sind die Punkte des Lehrergeräts, in einer Live-Stunde nur verwirrend -> dort ausgeblendet."""
    pg, z = zustand_seite(browser, base)
    stunde_starten(pg)
    pg.wait_for_function("() => window.LIVE && LIVE.daten && LIVE.daten.phase === 'fall'", timeout=15000)
    pg.wait_for_selector("#aufgabe", timeout=10000)
    assert pg.locator("#punkte").count() == 0
    shot(pg, "nachher_06_kopf_ohne_punkte_live.png")
    pg.context.close()


def test_punkte_pille_solo_bleibt(browser, base):
    c = browser.new_context(viewport={"width": 1280, "height": 900}, locale="de-AT")
    z = Zustand()
    c.route(re.compile(r"https://profmasar\.at/.*"), z.handler)
    pg = c.new_page()
    pg.goto(base + "/lehrkraft.html")
    pg.fill("#schluessel", LEHRER)
    pg.click("#anmok")
    pg.wait_for_selector("#belegt", timeout=20000)
    pg.goto(base + "/beamer.html")
    pg.wait_for_selector("#ls-quick", timeout=20000)
    pg.click("#ls-quick")
    pg.wait_for_selector("#ls-los", timeout=10000)
    thema_klick(pg, "qs-03")
    pg.wait_for_timeout(300)
    pg.click("#ls-los")
    pg.wait_for_selector("#punkte", timeout=10000)
    assert pg.inner_text("#punkte").strip() == "0 P."
    assert z.neu_zahl() == 0
    c.close()


def test_fehler_beim_beenden_meldung_und_nochmal(browser, base):
    """Ende scheitert (Server 500): Stunde bleibt, klare Meldung + „Nochmal versuchen“; zweiter Versuch klappt."""
    pg, z = zustand_seite(browser, base)
    stunde_starten(pg)
    pg.wait_for_function("() => window.LIVE && LIVE.daten && LIVE.daten.phase === 'fall'", timeout=15000)
    pg.click("#lklive")
    pg.wait_for_selector("#lkende", timeout=10000)
    orig = z.handler
    state = {"n": 0}

    def kaputt(route):
        j = {}
        try:
            j = json.loads(route.request.post_data or "{}")
        except Exception:
            pass
        if "sitzung.php" in route.request.url and j.get("aktion") == "ende" and state["n"] == 0:
            state["n"] += 1
            return route.fulfill(status=500, headers=H, body=json.dumps({"ok": False, "grund": "serverfehler"}))
        return orig(route)

    pg.context.unroute(re.compile(r"https://profmasar\.at/.*"))
    pg.context.route(re.compile(r"https://profmasar\.at/.*"), kaputt)
    pg.click("#lkende")
    pg.wait_for_selector("#lknochmal", timeout=10000)
    assert "Das hat nicht geklappt. Bitte noch einmal versuchen." in pg.inner_text("#lkmsg")
    assert sitz_code(pg) != ""
    shot(pg, "nachher_07_fehler_nochmal_versuchen.png")
    pg.click("#lknochmal")
    pg.wait_for_selector("#ls-gratulation", timeout=10000)
    assert sitz_code(pg) == ""
    pg.context.close()


def test_schueler_fragt_auf_startseite_alle_10_s_nach(browser, base):
    """Punkt 5: Schülergerät in der Klasse ohne laufende Live-Stunde fragt den Lizenzserver höchstens alle 10 s (vorher 30 s)
    nach der offenen Stunde; mit laufender Stunde (fall.php-Polling) bleibt es bei 30 s."""
    c = browser.new_context(viewport={"width": 420, "height": 800}, locale="de-AT")
    c.route(re.compile(r"https://profmasar\.at/.*"), Zustand().handler)
    pg = c.new_page()
    pg.fehler = []
    pg.on("pageerror", lambda e: pg.fehler.append(str(e)))
    pg.clock.install()
    pg.goto(base + "/index.html?klasse=SCHU2AKA")
    pg.wait_for_selector("#fg", timeout=20000)
    pg.evaluate("""() => { window.__refr = 0; const p = BT_TESTSERVER.post.bind(BT_TESTSERVER);
        BT_TESTSERVER.post = (pfad, d) => { if (String(pfad).indexOf('refresh.php') >= 0) window.__refr++; return p(pfad, d); }; }""")
    pg.clock.run_for(61000)
    n = pg.evaluate("window.__refr")
    assert 5 <= n <= 7, "in 60 s etwa 6 Nachfragen (alle 10 s), waren %s" % n
    assert [e for e in pg.fehler if "access control" not in e.lower()] == []
    c.close()
