/* =====================================================================
   KONFIGURATION – die EINZIGE Stelle mit Server-Adressen.
   Wird von index.html, beamer.html und lehrkraft.html eingebunden (relativer Pfad).
   Vorschau Schritt 3 (Hetzner-API + Avatar-Pseudonym-Fortschritt): api.profmasar.at
   ===================================================================== */
window.BT_KONFIG = {
  // Lizenzserver (Ordner mit api/activate.php, api/klasse.php, api/lehrer.php, api/avatar.php …)
  lizenzServer: "https://api.profmasar.at/lizenz",
  // Öffentlicher Ed25519-Schlüssel des Lizenzservers (Verwaltung → „Öffentlicher Schlüssel“). Nur zum Prüfen, nicht geheim.
  lizenzSchluessel: "hPIe9Y7wg5qx37fb3G+RdsA+BcdGa4Sx/+KOrFzhvjU=",
  // Live-Klasse und anonymes Feedback (Ordner mit sitzung.php, fall.php, versuch.php, feedback.php, konto.php)
  liveServer: "https://api.profmasar.at/live",
  // Live-Klasse (Stunde mit Klassencode, Summen für die Lehrkraft)
  liveKlasse: true,
  // Seiten und Kontakt (Menü oben und Fuß in index.html, beamer.html, lehrkraft.html; gelesen von bf.js).
  impressum: "impressum.html",
  datenschutz: "datenschutz.html",
  produktbeschreibung: "produktbeschreibung.html",
  barrierefreiheit: "barrierefreiheit.html",
  support: "kontakt@profmasar.at",
  // Für den echten Betrieb gegen api.profmasar.at: false.
  testmodus: false
};
