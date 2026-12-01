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

REPO = Path(os.environ.get("BT_REPO", "/workspace/bt_live_oeffnen"))
SHOTS = Path(os.environ.get("BT_SHOTS", "/workspace/bt_screens/live_oeffnen"))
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
