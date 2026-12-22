/* =====================================================================
   ETAPPEN & BOSS-MONSTER (2D-VEKTOR-SVG IM STIL DER 36 AVATARE)
   100 % lokal, OeAD-konform, kein Tracking, keine externen Bilder.
   ===================================================================== */
window.BT_BOSS = (function () {
  "use strict";

  const ETAPPEN = [
    {
      id: "etappe-1", nr: 1,
      themenKurz: "Wareneinkauf, Rücksendung Einkauf, Warenverkauf, Rücksendung Verkauf",
      titel: "Einkauf & Verkauf",
      themen: ["qs-01", "qs-02", "qs-03", "qs-04"],
      belege: 4,
      monster: {
        id: "beleg-kobold", artikel: "Der",
        name: "Beleg-Kobold",
        bg: "#dff5ea",
        ring: "#7fd3ab",
        farbe: "#1f7a56",
        spruchStart: "Mal sehen, ob du meine Belege ohne Themen-Hinweis erkennst!",
        spruchSieg: "Der Beleg-Kobold ist gezähmt – Einkauf und Verkauf sitzen!",
        treffer: [
          "Volltreffer! Ein Beleg weniger für den Kobold.",
          "Stark gebucht! Der Kobold staunt.",
          "Genau richtig! Er verliert ein Herz.",
          "Letztes Herz weg! Der Beleg-Kobold ist gezähmt!"
        ]
      }
    },
    {
      id: "etappe-2", nr: 2,
      themenKurz: "Privatentnahme, Bezugskosten, Frachten, Paketgebühren, Rabatte & Nachlässe",
      titel: "Privat, Versand & Rabatte",
      themen: ["qs-05", "qs-06", "qs-07", "qs-08", "qs-09", "qs-10", "qs-11"],
      belege: 5,
      monster: {
        id: "rabatt-rabe", artikel: "Der",
        name: "Rabatt-Rabe",
        bg: "#e6ecff",
        ring: "#9db4f5",
        farbe: "#354b8c",
        spruchStart: "Fracht, Paket oder Rabatt? Zeig, was du draufhast!",
        spruchSieg: "Der Rabatt-Rabe klatscht mit den Flügeln – stark gemeistert!",
        treffer: [
          "Sauber! Der Rabatt-Rabe flattert beeindruckt.",
          "Richtig erkannt! Ein Herz weniger.",
          "Kein Rabatt-Trick hält dich auf!",
          "Fast geschafft – nur noch ein Herz!",
          "Alle Herzen weg! Der Rabatt-Rabe ist gezähmt!"
        ]
      }
    },
    {
      id: "etappe-3", nr: 3,
      themenKurz: "Zahlung Lieferant & Kunde, Kartenzahlung, Kartengutschrift, Firmenkarte",
      titel: "Zahlungen & Karten",
      themen: ["qs-12", "qs-13", "qs-14", "qs-15", "qs-16"],
      belege: 4,
      monster: {
        id: "karten-krake", artikel: "Die",
        name: "Karten-Krake",
        bg: "#dff4fb",
        ring: "#7ccae3",
        farbe: "#166f8a",
        spruchStart: "Bank, Kundenkarte oder Firmenkarte – findest du jedes Konto?",
        spruchSieg: "Die Karten-Krake winkt freundlich – Zahlungen sitzen!",
        treffer: [
          "Treffer! Ein Tentakel klatscht Beifall.",
          "Perfekt gebucht! Ein Herz weniger.",
          "Du behältst bei allen Karten den Überblick!",
          "Geschafft! Die Karten-Krake ist gezähmt!"
        ]
      }
    },
    {
      id: "etappe-4", nr: 4,
      themenKurz: "Lieferantenskonto, Kundenskonto, Mahnspesen, Verzugszinsen",
      titel: "Skonto & Mahnungen",
      themen: ["qs-17", "qs-18", "qs-19", "qs-20"],
      belege: 4,
      monster: {
        id: "skonto-drache", artikel: "Der",
        name: "Skonto-Drache",
        bg: "#ffedd8",
        ring: "#f4b17a",
        farbe: "#b54c1e",
        spruchStart: "Skonto, Mahnspesen, Verzugszinsen – bereit für heiße Belege?",
        spruchSieg: "Der Skonto-Drache schnurrt wie ein Kätzchen – super gemacht!",
        treffer: [
          "Stark! Der kleine Drache pustet nur noch Wölkchen.",
          "Richtig gerechnet und gebucht!",
          "Noch ein Treffer und er gibt auf!",
          "Volltreffer! Der Skonto-Drache ist gezähmt!"
        ]
      }
    },
    {
      id: "etappe-5", nr: 5,
      themenKurz: "Bareinzahlung, Barbehebung, Zinsen, Bankaufwand, Steuern & USt-Zahllast",
      titel: "Bank, Kassa & Steuern",
      themen: ["qs-22", "qs-23", "qs-24", "qs-25", "qs-26", "qs-27", "qs-28"],
      belege: 5,
      monster: {
        id: "kassa-golem", artikel: "Der",
        name: "Kassa-Golem",
        bg: "#efe9df",
        ring: "#c4b6a1",
        farbe: "#546373",
        spruchStart: "Kassa, Bank, Zinsen und Steuern – knackst du meinen Tresor?",
        spruchSieg: "Der Kassa-Golem verneigt sich – dein Buchungswissen ist felsenfest!",
        treffer: [
          "Bämm! Ein Steinchen wackelt – Herz verloren.",
          "Sauber gebucht! Der Golem nickt anerkennend.",
          "Sehr stark! Kassa und Steuern im Griff.",
          "Nur noch ein Herz übrig!",
          "Felsenfest! Der Kassa-Golem ist gezähmt!"
        ]
      }
    },
    {
      id: "etappe-6", nr: 6,
      themenKurz: "Grundstückkauf, Pkw- & Lkw-Kosten, Lkw-Kauf, Materialverbrauch, Bestandsveränderung, Abschreibung",
      titel: "Anlagen & Lager",
      themen: ["qs-29", "qs-30", "qs-31", "qs-32", "qs-33", "qs-34", "qs-35"],
      belege: 5,
      monster: {
        id: "bilanz-boss", artikel: "Der",
        name: "Bilanz-Boss",
        bg: "#fdf1d4",
        ring: "#e8c266",
        farbe: "#4b3f72",
        spruchStart: "Die letzte Etappe! Anlagen, Fuhrpark und Lager – zeig alles!",
        spruchSieg: "Der Bilanz-Boss zieht seinen Hut – du hast alle Etappen gemeistert!",
        treffer: [
          "Stark! Der Bilanz-Boss rückt seine Brille zurecht.",
          "Perfekt gebucht! Ein Herz weniger.",
          "Echte Profi-Arbeit!",
          "Noch ein einziger Beleg bis zum Sieg!",
          "Champion! Der Bilanz-Boss ist gezähmt!"
        ]
      }
    }
  ];


  const EIGENER_BOSS = {
    id: "eigen", nr: 0,
    titel: "Eigener Boss",
    themenKurz: "Freie Auswahl aus allen 34 Geschäftsfalltypen",
    themen: ["qs-01", "qs-03", "qs-17", "qs-18"],
    belege: 4,
    eigen: true,
    monster: {
      id: "eigen-chamaeleon", artikel: "Das",
      name: "Beleg-Chamäleon",
      bg: "#e7f1ff",
      ring: "#7ab0f0",
      farbe: "#1e5ba8",
      spruchStart: "Ich mische genau die Geschäftsfälle deiner Lehrkraft!",
      spruchSieg: "Das Beleg-Chamäleon ist gezähmt – deine Mischung sitzt!",
      treffer: [
        "Volltreffer! Das Chamäleon wechselt staunend die Farbe.",
        "Stark gebucht! Ein Herz weniger für das Chamäleon.",
        "Genau erkannt – auch ohne Themen-Hinweis!",
        "Geschafft! Das Beleg-Chamäleon ist gezähmt!"
      ]
    }
  };

  const ALLE_BOSSE = ETAPPEN.concat([EIGENER_BOSS]);

  const STUFEN_OPTIONEN = [
    { id: "leicht", label: "Leicht", kurz: "Leicht (fix)" },
    { id: "mittel", label: "Mittel", kurz: "Mittel (fix)" },
    { id: "schwer", label: "Schwer", kurz: "Schwer (fix)" },
    { id: "selbst", label: "Schüler wählen selbst", kurz: "Schüler wählen selbst" }
  ];

  const AUGEN_BEREIT = (lx, rx, y) =>
    '<circle cx="' + lx + '" cy="' + y + '" r="3.1" fill="#1f2937"/>'
    + '<circle cx="' + (lx - 0.9) + '" cy="' + (y - 1.0) + '" r="1.1" fill="#fff"/>'
    + '<circle cx="' + rx + '" cy="' + y + '" r="3.1" fill="#1f2937"/>'
    + '<circle cx="' + (rx - 0.9) + '" cy="' + (y - 1.0) + '" r="1.1" fill="#fff"/>';

  const AUGEN_FROH = (lx, rx, y) =>
    '<path d="M' + (lx - 3.2) + ' ' + (y + 0.6) + ' Q' + lx + ' ' + (y - 3.4) + ' ' + (lx + 3.2) + ' ' + (y + 0.6) + '" fill="none" stroke="#1f2937" stroke-width="2.2" stroke-linecap="round"/>'
    + '<path d="M' + (rx - 3.2) + ' ' + (y + 0.6) + ' Q' + rx + ' ' + (y - 3.4) + ' ' + (rx + 3.2) + ' ' + (y + 0.6) + '" fill="none" stroke="#1f2937" stroke-width="2.2" stroke-linecap="round"/>';

  const WANGEN = (lx, rx, y) =>
    '<ellipse cx="' + lx + '" cy="' + y + '" rx="3.4" ry="2.0" fill="#f48c84" opacity="0.52"/>'
    + '<ellipse cx="' + rx + '" cy="' + y + '" rx="3.4" ry="2.0" fill="#f48c84" opacity="0.52"/>';

  const KRONE_FARBE = { bronze: ["#d08a4e", "#8a4b16", "#b8692c"], silber: ["#e3e8ee", "#6b7785", "#c3ccd6"], gold: ["#f6c33e", "#b97d10", "#eab308"] };
  const krone = rang => { const c = KRONE_FARBE[rang] || KRONE_FARBE.gold;
    return '<g class="boss-krone krone-' + (rang || "gold") + '">'
    + '<path d="M21 15 L23 6 L28.5 11.5 L32 4.5 L35.5 11.5 L41 6 L43 15 Z" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.3" stroke-linejoin="round"/>'
    + '<rect x="21" y="14.2" width="22" height="3.2" rx="1.5" fill="' + c[2] + '" stroke="' + c[1] + '" stroke-width="1.1"/>'
    + '<circle cx="32" cy="11.8" r="1.4" fill="#ef4444"/><circle cx="25.8" cy="12.5" r="1.1" fill="#3b82f6"/><circle cx="38.2" cy="12.5" r="1.1" fill="#10b981"/></g>'; };
  const STERNE_GLANZ =
    '<g class="boss-sterne" fill="#f5b82e">'
    + '<path d="M11 15l1.3 2.7 2.7 1.3-2.7 1.3L11 23l-1.3-2.7L7 19l2.7-1.3z"/>'
    + '<path d="M53 16l1.1 2.2 2.2 1.1-2.2 1.1L53 22.6l-1.1-2.2-2.2-1.1 2.2-1.1z"/>'
    + '<circle cx="51" cy="46" r="1.6" opacity="0.85"/>'
    + '<circle cx="13" cy="47" r="1.4" opacity="0.85"/>'
    + '</g>';

  function art(id, besiegt) {
    if (id === "beleg-kobold") {
      return ''
        // Spitze Kobold-Ohren
        + '<path d="M16 32 L7 25 L14 39 Z" fill="#2d9d6f" stroke="#1b6b4b" stroke-width="1.4" stroke-linejoin="round"/>'
        + '<path d="M15 32 L10 27.5 L14 36.5 Z" fill="#8be0b8"/>'
        + '<path d="M48 32 L57 25 L50 39 Z" fill="#2d9d6f" stroke="#1b6b4b" stroke-width="1.4" stroke-linejoin="round"/>'
        + '<path d="M49 32 L54 27.5 L50 36.5 Z" fill="#8be0b8"/>'
        // Körper / Kopf
        + '<ellipse cx="32" cy="37" rx="18" ry="17" fill="#36b37e" stroke="#1b6b4b" stroke-width="1.5"/>'
        + '<ellipse cx="32" cy="43" rx="11.5" ry="9" fill="#99ebc4" opacity="0.7"/>'
        // Haarbüschel
        + (besiegt ? '' : '<path d="M29 20 Q31 12 36 16 Q33 17 34 21 Z" fill="#1b6b4b"/>')
        // Kleiner Beleg rechts
        + '<g transform="translate(43 38) rotate(10)">'
        + '<rect x="0" y="0" width="12" height="15" rx="2" fill="#fffdf7" stroke="#5b6574" stroke-width="1.2"/>'
        + '<line x1="2.5" y1="4" x2="9.5" y2="4" stroke="#8a96a3" stroke-width="1.2" stroke-linecap="round"/>'
        + '<line x1="2.5" y1="7.5" x2="9.5" y2="7.5" stroke="#8a96a3" stroke-width="1.2" stroke-linecap="round"/>'
        + '<line x1="2.5" y1="11" x2="7.5" y2="11" stroke="#2d9d6f" stroke-width="1.4" stroke-linecap="round"/>'
        + '</g>'
        // Gesicht
        + (besiegt ? AUGEN_FROH(25.5, 38.5, 34.5) : AUGEN_BEREIT(25.5, 38.5, 34.5)
            + '<path d="M21.5 29.8 Q25.5 27.6 29 30.2" fill="none" stroke="#1b6b4b" stroke-width="1.6" stroke-linecap="round"/>'
            + '<path d="M35 30.2 Q38.5 27.6 42.5 29.8" fill="none" stroke="#1b6b4b" stroke-width="1.6" stroke-linecap="round"/>')
        + WANGEN(21, 43, 39.5)
        + (besiegt
            ? '<path d="M26 41.5 Q32 47.5 38 41.5" fill="none" stroke="#1f2937" stroke-width="2" stroke-linecap="round"/>'
            : '<path d="M26.5 42.5 Q32 46.5 38 41.5" fill="none" stroke="#1f2937" stroke-width="2" stroke-linecap="round"/><path d="M35.5 42.8 L37 45 L38.2 42" fill="#fff"/>');
    }

    if (id === "rabatt-rabe") {
      return ''
        // Flügel
        + '<ellipse cx="15" cy="40" rx="6" ry="11" transform="rotate(-18 15 40)" fill="#2b3d6b" stroke="#1d2a4d" stroke-width="1.4"/>'
        + '<ellipse cx="49" cy="40" rx="6" ry="11" transform="rotate(18 49 40)" fill="#2b3d6b" stroke="#1d2a4d" stroke-width="1.4"/>'
        // Runder Rabenkörper
        + '<circle cx="32" cy="36" r="17.5" fill="#3f558e" stroke="#1d2a4d" stroke-width="1.5"/>'
        + '<ellipse cx="32" cy="43" rx="11" ry="9" fill="#c7d5fa" opacity="0.88"/>'
        // Federbüschel
        + (besiegt ? '' : '<path d="M30 19 Q28 12 33 15 Q36 11 36 19 Z" fill="#2b3d6b"/>')
        // Prozent-Preisschild rechts unten
        + '<g transform="translate(41 40) rotate(-8)">'
        + '<rect x="0" y="0" width="15" height="11" rx="2.5" fill="#f97316" stroke="#b45309" stroke-width="1.2"/>'
        + '<text x="7.5" y="8.2" text-anchor="middle" font-size="8.2" font-weight="800" fill="#fff" font-family="system-ui,sans-serif">%</text>'
        + '</g>'
        // Augen & Schnabel
        + (besiegt ? AUGEN_FROH(25.5, 38.5, 32.5) : AUGEN_BEREIT(25.5, 38.5, 32.5))
        + WANGEN(20.5, 43.5, 37)
        + '<path d="M27.5 36.5 Q32 34.5 36.5 36.5 L32 43.5 Z" fill="#f5a623" stroke="#b4690e" stroke-width="1.3" stroke-linejoin="round"/>'
        + (besiegt ? '<path d="M29 38.5 Q32 41 35 38.5" fill="none" stroke="#92400e" stroke-width="1.3" stroke-linecap="round"/>' : '');
    }

    if (id === "karten-krake") {
      return ''
        // Tentakel unten
        + '<path d="M16 44 Q11 52 17 55 Q21 56 22 50" fill="#1ca3bc" stroke="#116778" stroke-width="1.4" stroke-linecap="round"/>'
        + '<path d="M24 47 Q23 56 28 56 Q31 55 31 49" fill="#1ca3bc" stroke="#116778" stroke-width="1.4" stroke-linecap="round"/>'
        + '<path d="M40 47 Q41 56 36 56 Q33 55 33 49" fill="#1ca3bc" stroke="#116778" stroke-width="1.4" stroke-linecap="round"/>'
        + '<path d="M48 44 Q53 52 47 55 Q43 56 42 50" fill="#1ca3bc" stroke="#116778" stroke-width="1.4" stroke-linecap="round"/>'
        // Kopf
        + '<ellipse cx="32" cy="34" rx="18" ry="16" fill="#22b8cf" stroke="#116778" stroke-width="1.5"/>'
        + '<ellipse cx="25" cy="25" rx="4.5" ry="2.2" transform="rotate(-20 25 25)" fill="#fff" opacity="0.45"/>'
        // Mini-Bankkarte
        + '<g transform="translate(41 37) rotate(12)">'
        + '<rect x="0" y="0" width="15" height="10.5" rx="2" fill="#1e40af" stroke="#1e3a8a" stroke-width="1.1"/>'
        + '<rect x="2" y="3" width="4" height="3" rx="0.6" fill="#fbbf24"/>'
        + '<line x1="2" y1="8" x2="12" y2="8" stroke="#93c5fd" stroke-width="1.2" stroke-linecap="round"/>'
        + '</g>'
        // Gesicht
        + (besiegt ? AUGEN_FROH(25.5, 38.5, 34) : AUGEN_BEREIT(25.5, 38.5, 34))
        + WANGEN(20.5, 43.5, 38.5)
        + (besiegt
            ? '<path d="M27 40.5 Q32 45.5 37 40.5" fill="none" stroke="#1f2937" stroke-width="2" stroke-linecap="round"/>'
            : '<path d="M27.5 41 Q32 44.5 36.5 41" fill="none" stroke="#1f2937" stroke-width="2" stroke-linecap="round"/>');
    }

    if (id === "skonto-drache") {
      return ''
        // Kleine Flügel
        + '<path d="M15 35 Q6 26 9 40 Q12 43 17 41 Z" fill="#f59e0b" stroke="#9a3412" stroke-width="1.3" stroke-linejoin="round"/>'
        + '<path d="M49 35 Q58 26 55 40 Q52 43 47 41 Z" fill="#f59e0b" stroke="#9a3412" stroke-width="1.3" stroke-linejoin="round"/>'
        // Kleine runde Hörnchen
        + (besiegt ? '' : '<path d="M21 22 L17 13 L26 19 Z" fill="#fbbf24" stroke="#9a3412" stroke-width="1.3" stroke-linejoin="round"/>'
            + '<path d="M43 22 L47 13 L38 19 Z" fill="#fbbf24" stroke="#9a3412" stroke-width="1.3" stroke-linejoin="round"/>')
        // Drachenkopf/-körper
        + '<ellipse cx="32" cy="37" rx="17.5" ry="16.5" fill="#ea6a38" stroke="#9a3412" stroke-width="1.5"/>'
        + '<ellipse cx="32" cy="44" rx="11" ry="8.5" fill="#fde68a"/>'
        // Gesicht
        + (besiegt ? AUGEN_FROH(25.5, 38.5, 33) : AUGEN_BEREIT(25.5, 38.5, 33)
            + '<path d="M22 28.5 L28.5 30" stroke="#7c2d12" stroke-width="1.6" stroke-linecap="round"/>'
            + '<path d="M42 28.5 L35.5 30" stroke="#7c2d12" stroke-width="1.6" stroke-linecap="round"/>')
        + WANGEN(20.5, 43.5, 38)
        + '<circle cx="30" cy="37.5" r="1" fill="#7c2d12"/><circle cx="34" cy="37.5" r="1" fill="#7c2d12"/>'
        + (besiegt
            ? '<path d="M26 41.5 Q32 46.8 38 41.5" fill="none" stroke="#1f2937" stroke-width="2" stroke-linecap="round"/>'
            : '<path d="M26 42 Q32 46 38 42" fill="none" stroke="#1f2937" stroke-width="2" stroke-linecap="round"/><path d="M28.5 43 L29.8 45.4 L31 43.4 Z" fill="#fff"/><path d="M35.5 43 L34.2 45.4 L33 43.4 Z" fill="#fff"/>');
    }

    if (id === "kassa-golem") {
      return ''
        // Abgerundeter Steinkörper
        + '<rect x="14" y="19" width="36" height="35" rx="12" fill="#7b8b9c" stroke="#45515e" stroke-width="1.6"/>'
        + '<rect x="18" y="23" width="28" height="27" rx="9" fill="#95a5b5" opacity="0.6"/>'
        // Kleine Moos-Blättchen oben
        + (besiegt ? '' : '<path d="M32 19 Q28 12 24 15 Q27 19 32 19 Z" fill="#34a853" stroke="#1e6b34" stroke-width="1"/>'
            + '<path d="M32 19 Q36 11 40 15 Q37 19 32 19 Z" fill="#4cc46b" stroke="#1e6b34" stroke-width="1"/>')
        // Goldene Euro-Münze auf der Brust
        + '<circle cx="32" cy="46.5" r="6.2" fill="#f5b82e" stroke="#a16207" stroke-width="1.3"/>'
        + '<text x="32" y="49.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#78350f" font-family="system-ui,sans-serif">€</text>'
        // Gesicht
        + (besiegt ? AUGEN_FROH(25.5, 38.5, 31.5) : AUGEN_BEREIT(25.5, 38.5, 31.5))
        + WANGEN(20.5, 43.5, 35.5)
        + (besiegt
            ? '<path d="M27 37 Q32 41 37 37" fill="none" stroke="#1f2937" stroke-width="2" stroke-linecap="round"/>'
            : '<path d="M27 37.5 Q32 40 37 37.5" fill="none" stroke="#1f2937" stroke-width="2" stroke-linecap="round"/>');
    }

    if (id === "eigen-chamaeleon") {
      return ''
        // Kringelschwanz
        + '<path d="M46 43 C54 43 56 34 50 31 C46 29 44 33 47 35 C49 36 51 34 50 32" fill="none" stroke="#1e5ba8" stroke-width="3.2" stroke-linecap="round"/>'
        // Bunter Rückenkamm
        + (besiegt ? '' : '<path d="M22 22 Q25 14 29 20 Q32 13 36 20 Q39 15 42 22" fill="#38bdf8" stroke="#1e5ba8" stroke-width="1.3" stroke-linejoin="round"/>')
        // Körper (freundliches Chamäleon)
        + '<ellipse cx="31" cy="39" rx="16.5" ry="14" fill="#3b82f6" stroke="#1e40af" stroke-width="1.5"/>'
        + '<ellipse cx="31" cy="43.5" rx="10.5" ry="8" fill="#dbeafe"/>'
        // Bunte Streifen an der Seite
        + '<path d="M18 36 Q21 38 19 42" fill="none" stroke="#22d3ee" stroke-width="2.4" stroke-linecap="round"/>'
        + '<path d="M43 36 Q40 38 42 42" fill="none" stroke="#a78bfa" stroke-width="2.4" stroke-linecap="round"/>'
        // Kopf-Kontur & große lustige Augenringe
        + '<circle cx="24.5" cy="33" r="5.8" fill="#60a5fa" stroke="#1e40af" stroke-width="1.3"/>'
        + '<circle cx="37.5" cy="33" r="5.8" fill="#60a5fa" stroke="#1e40af" stroke-width="1.3"/>'
        + '<circle cx="24.5" cy="33" r="4.1" fill="#fff"/>'
        + '<circle cx="37.5" cy="33" r="4.1" fill="#fff"/>'
        + (besiegt ? AUGEN_FROH(24.5, 37.5, 33) : AUGEN_BEREIT(24.5, 37.5, 33))
        + WANGEN(18.5, 43.5, 38.5)
        // Lächeln
        + (besiegt
            ? '<path d="M25.5 39.5 Q31 44.5 36.5 39.5" fill="none" stroke="#1f2937" stroke-width="2" stroke-linecap="round"/>'
            : '<path d="M26 40 Q31 43.5 36 40" fill="none" stroke="#1f2937" stroke-width="2" stroke-linecap="round"/>')
        // Kleines Stern-Abzeichen am Bauch
        + '<polygon points="31,44 32.1,46.4 34.8,46.7 32.8,48.5 33.3,51.1 31,49.8 28.7,51.1 29.2,48.5 27.2,46.7 29.9,46.4" fill="#fbbf24" stroke="#b45309" stroke-width="0.9"/>';
    }

    // bilanz-boss
    return ''
      // Körper (Eulen-Boss)
      + '<ellipse cx="32" cy="37" rx="18" ry="17" fill="#5b4d8a" stroke="#342a57" stroke-width="1.5"/>'
      + '<ellipse cx="32" cy="43.5" rx="11.5" ry="9" fill="#e9e4f8"/>'
      // Kleine Eulen-Ohren
      + (besiegt ? '' : '<polygon points="18,24 16,14 25,20" fill="#4b3f72" stroke="#342a57" stroke-width="1.3" stroke-linejoin="round"/>'
          + '<polygon points="46,24 48,14 39,20" fill="#4b3f72" stroke="#342a57" stroke-width="1.3" stroke-linejoin="round"/>')
      // Goldene Brille
      + '<circle cx="25.5" cy="33" r="5.6" fill="#fff" fill-opacity="0.72" stroke="#d99b1e" stroke-width="1.8"/>'
      + '<circle cx="38.5" cy="33" r="5.6" fill="#fff" fill-opacity="0.72" stroke="#d99b1e" stroke-width="1.8"/>'
      + '<line x1="31.1" y1="33" x2="32.9" y2="33" stroke="#d99b1e" stroke-width="1.8"/>'
      // Augen
      + (besiegt ? AUGEN_FROH(25.5, 38.5, 33) : AUGEN_BEREIT(25.5, 38.5, 33))
      // Schnabel & kleine Fliege
      + '<polygon points="32,36 29.3,39.8 34.7,39.8" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>'
      + '<polygon points="32,45.5 26.5,43 26.5,48" fill="#e11d48"/>'
      + '<polygon points="32,45.5 37.5,43 37.5,48" fill="#e11d48"/>'
      + '<circle cx="32" cy="45.5" r="1.8" fill="#fb7185"/>';
  }

  function svg(etappeOderId, groesse, besiegt, rang) {
    const e = typeof etappeOderId === "string"
      ? (ALLE_BOSSE.find(x => x.id === etappeOderId || x.monster.id === etappeOderId) || ETAPPEN[0])
      : (etappeOderId || ETAPPEN[0]);
    const m = e.monster;
    const sz = groesse || 64;
    const done = !!besiegt;
    return '<svg class="boss-svg' + (done ? ' besiegt' : '') + '" viewBox="0 0 64 64" width="' + sz + '" height="' + sz + '" aria-hidden="true" focusable="false">'
      + '<circle cx="32" cy="32" r="30.5" fill="' + m.bg + '" stroke="' + (done ? ((KRONE_FARBE[rang] || KRONE_FARBE.gold)[1]) : m.ring) + '" stroke-width="' + (done ? '2.4' : '1.8') + '"/>'
      + art(m.id, done)
      + (done ? krone(rang) + STERNE_GLANZ : '')
      + '</svg>';
  }

  function nachId(id) {
    return ALLE_BOSSE.find(e => e.id === id || (e.monster && e.monster.id === id)) || null;
  }

  function themenKurzText(etappeOderId) {
    const e = typeof etappeOderId === "string" ? nachId(etappeOderId) : etappeOderId;
    if (!e) return "";
    if (e.themenKurz) return e.themenKurz;
    const map = Object.assign({}, {
    "qs-01":"Wareneinkauf","qs-02":"Rücksendung Einkauf","qs-03":"Warenverkauf","qs-04":"Rücksendung Verkauf",
    "qs-05":"Privatentnahme Waren","qs-06":"Bezugskosten","qs-07":"Ausgangsfrachten","qs-08":"Paketgebühren",
    "qs-09":"Sofortrabatt","qs-10":"Lieferantenrabatt","qs-11":"Kunden-Nachlässe","qs-12":"Zahlung Lieferant",
    "qs-13":"Zahlung Kunde","qs-14":"Kartenzahlung Kunden","qs-15":"Kartengutschrift","qs-16":"Firmenkarte",
    "qs-17":"Lieferantenskonto","qs-18":"Kundenskonto","qs-19":"Mahnspesen","qs-20":"Verzugszinsen",
    "qs-22":"Bareinzahlung","qs-23":"Barbehebung","qs-24":"Habenzinsen","qs-25":"Bankaufwand",
    "qs-26":"Betriebssteuern","qs-27":"Privatsteuern","qs-28":"USt-Zahllast","qs-29":"Grundstückkauf",
    "qs-30":"Pkw-Kosten","qs-31":"Lkw-Kosten","qs-32":"Lkw-Kauf","qs-33":"Materialverbrauch","qs-34":"Bestandsveränderung","qs-35":"Abschreibung","qs-36":"Zusammengesetzte Buchungssätze"
  });
    if (Array.isArray(window.BT_THEMEN)) window.BT_THEMEN.forEach(t => { map[t.id] = t.titel; });
    return (e.themen || []).map(id => map[id] || id).join(", ");
  }

  function erstelleEigenenBoss(themenIds, belege, titel) {
    const sauber = Array.isArray(themenIds) && themenIds.length ? themenIds.slice() : EIGENER_BOSS.themen.slice();
    const n = Math.max(2, Math.min(10, parseInt(belege, 10) || 4));
    const map = Object.assign({}, {
    "qs-01":"Wareneinkauf","qs-02":"Rücksendung Einkauf","qs-03":"Warenverkauf","qs-04":"Rücksendung Verkauf",
    "qs-05":"Privatentnahme Waren","qs-06":"Bezugskosten","qs-07":"Ausgangsfrachten","qs-08":"Paketgebühren",
    "qs-09":"Sofortrabatt","qs-10":"Lieferantenrabatt","qs-11":"Kunden-Nachlässe","qs-12":"Zahlung Lieferant",
    "qs-13":"Zahlung Kunde","qs-14":"Kartenzahlung Kunden","qs-15":"Kartengutschrift","qs-16":"Firmenkarte",
    "qs-17":"Lieferantenskonto","qs-18":"Kundenskonto","qs-19":"Mahnspesen","qs-20":"Verzugszinsen",
    "qs-22":"Bareinzahlung","qs-23":"Barbehebung","qs-24":"Habenzinsen","qs-25":"Bankaufwand",
    "qs-26":"Betriebssteuern","qs-27":"Privatsteuern","qs-28":"USt-Zahllast","qs-29":"Grundstückkauf",
    "qs-30":"Pkw-Kosten","qs-31":"Lkw-Kosten","qs-32":"Lkw-Kauf","qs-33":"Materialverbrauch","qs-34":"Bestandsveränderung","qs-35":"Abschreibung","qs-36":"Zusammengesetzte Buchungssätze"
  });
    if (Array.isArray(window.BT_THEMEN)) window.BT_THEMEN.forEach(t => { map[t.id] = t.titel; });
    const namen = sauber.map(id => map[id] || id);
    const kurz = namen.length <= 4 ? namen.join(", ") : namen.slice(0, 3).join(", ") + " +" + (namen.length - 3) + " weitere";
    return Object.assign({}, EIGENER_BOSS, {
      titel: titel || "Eigener Boss",
      themen: sauber,
      themenKurz: kurz,
      belege: n
    });
  }


  /* 22.12.2026: Themenneutrale Boss-Namen für dynamische 4er-Etappen (eigene Reihenfolge oder Teilfreigabe).
     Das Monster-Bild bleibt (gleiche id/Farben), nur Name und Sprüche sind ohne Themenbezug. */
  const NEUTRAL = [
    ["Der", "Soll-&-Haben-Wächter"], ["Der", "Buchungs-Champion"], ["Der", "Konten-Titan"], ["Der", "Journal-Drache"],
    ["Der", "Beleg-Golem"], ["Die", "Buchungs-Sphinx"], ["Der", "Konten-Phönix"], ["Der", "Abschluss-Meister"], ["Der", "Final-Wächter"]
  ];
  function neutral(monster, n) {
    const z = NEUTRAL[n] || ["Der", "Etappen-Boss " + (n + 1)];
    const wer = z[0] + " " + z[1];
    return Object.assign({}, monster || {}, {
      artikel: z[0], name: z[1],
      spruchStart: "Vier Belege aus deinem Lernweg – zeig mir, dass du sie richtig buchst!",
      spruchSieg: wer + " ist besiegt – diese Etappe sitzt!",
      treffer: ["Volltreffer! Ein Beleg weniger.", "Stark gebucht! " + wer + " staunt.", "Genau richtig! Ein Herz weniger.", "Letztes Herz weg! " + wer + " ist besiegt!"]
    });
  }
  /* 22.12.2026 (Stefan): Original-Boss behalten, wenn er zum Abschnitt passt.
     abschnitte = Liste der freigegebenen Themen-IDs vor jedem Boss. Ein Original-Boss wird gewählt, wenn mehr als die Hälfte
     der Themen zu seiner Etappe gehört, kein anderer gleich viele hat und er noch nicht vergeben ist. Sonst themenneutral, ohne Doppelte. */
  function bossFuerAbschnitte(abschnitte) {
    const vergeben = new Set(); let nz = 0;
    return (abschnitte || []).map((t, k) => {
      t = Array.isArray(t) ? t : [];
      let best = null, bc = 0, gleich = false;
      ETAPPEN.forEach(e => { const c = t.filter(id => e.themen.indexOf(id) >= 0).length; if (c > bc) { bc = c; best = e; gleich = false; } else if (c > 0 && c === bc) gleich = true; });
      if (best && !gleich && bc * 2 > t.length && !vergeben.has(best.id)) { vergeben.add(best.id); return Object.assign({}, best, { nr: k + 1, thematisch: true }); }
      return null;
    }).map((x, k, arr) => {
      if (x) return x;
      const frei = ETAPPEN.filter(e => !vergeben.has(e.id)), pool = frei.length ? frei : ETAPPEN;   // Figur möglichst nicht doppelt zu einem Original-Boss
      const e = pool[nz % pool.length];
      return Object.assign({}, e, { nr: k + 1, thematisch: false, monster: neutral(e.monster, nz++) });
    });
  }
  return { ETAPPEN, EIGENER_BOSS, ALLE_BOSSE, STUFEN_OPTIONEN, nachId, themenKurzText, erstelleEigenenBoss, svg, neutral, NEUTRAL, bossFuerAbschnitte };
})();
