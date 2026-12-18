/* =====================================================================
   FESTE AVATAR-PSEUDONYME MIT 2D-VEKTOR-SVG-MEDAILLONS
   OeAD-/DSGVO-konform: 100 % lokal, keine externen Bilder, keine freie Texteingabe.
   Gemeinsam genutzt von index.html (Schülerseite) und beamer.html (Lehreransicht).
   Jede Kennung passt zu /^[a-z0-9][a-z0-9_-]{1,31}$/.
   ===================================================================== */
window.BT_AVATARE = (function () {
  "use strict";
  const AUGEN = (lx, rx, y) =>
    '<circle cx="' + lx + '" cy="' + y + '" r="2.7" fill="#1f2937"/>'
    + '<circle cx="' + (lx - 0.8) + '" cy="' + (y - 0.9) + '" r="0.95" fill="#fff"/>'
    + '<circle cx="' + rx + '" cy="' + y + '" r="2.7" fill="#1f2937"/>'
    + '<circle cx="' + (rx - 0.8) + '" cy="' + (y - 0.9) + '" r="0.95" fill="#fff"/>';
  const WANGEN = (lx, rx, y) =>
    '<ellipse cx="' + lx + '" cy="' + y + '" rx="3.2" ry="1.9" fill="#f48c84" opacity="0.48"/>'
    + '<ellipse cx="' + rx + '" cy="' + y + '" rx="3.2" ry="1.9" fill="#f48c84" opacity="0.48"/>';

  const LISTE = [
    {
      id: "flinker-fuchs", name: "Flinker Fuchs", bg: "#fde8d7",
      art: '<polygon points="15,28 18,11 29,21" fill="#e6732c"/><polygon points="18,24 19.5,14.5 26,21" fill="#fff3e6"/>'
        + '<polygon points="49,28 46,11 35,21" fill="#e6732c"/><polygon points="46,24 44.5,14.5 38,21" fill="#fff3e6"/>'
        + '<ellipse cx="32" cy="34" rx="18" ry="15" fill="#ee7f36"/>'
        + '<path d="M14,35 Q22,33 32,46 Q42,33 50,35 Q47,48 32,49 Q17,48 14,35 Z" fill="#fff7ee"/>'
        + AUGEN(25, 39, 32) + WANGEN(20, 44, 37)
        + '<ellipse cx="32" cy="38.5" rx="3" ry="2.2" fill="#1f2937"/>'
        + '<path d="M29,42 Q32,44.5 35,42" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linecap="round"/>'
        + '<path d="M18,45.5 Q32,51 46,45.5 L44.5,52 Q32,56 19.5,52 Z" fill="#2f6f73"/>'
        + '<path d="M24,47.5 L25.5,53 M32,49 L32,54.5 M39.5,48 L38.5,53.5" stroke="#bfe3e3" stroke-width="2" stroke-linecap="round"/>'
        + '<rect x="36.5" y="49.5" width="5.5" height="6.8" rx="2.2" fill="#24575a"/>'
    },
    {
      id: "schlaue-eule", name: "Schlaue Eule", bg: "#e4eef7",
      art: '<polygon points="15,24 14,12 24,18" fill="#7c5338"/><polygon points="49,24 50,12 40,18" fill="#7c5338"/>'
        + '<ellipse cx="32" cy="35" rx="19" ry="17" fill="#926345"/>'
        + '<ellipse cx="32" cy="43" rx="11" ry="8" fill="#efe2d0"/>'
        + '<path d="M27,42 Q29,44 31,42 M33,42 Q35,44 37,42 M30,46 Q32,48 34,46" fill="none" stroke="#926345" stroke-width="1.4" stroke-linecap="round"/>'
        + '<circle cx="24.5" cy="31" r="7.5" fill="#f7efe3"/><circle cx="39.5" cy="31" r="7.5" fill="#f7efe3"/>'
        + AUGEN(24.5, 39.5, 31) + WANGEN(18, 46, 37)
        + '<circle cx="24.5" cy="31" r="7.2" fill="none" stroke="#2f5d62" stroke-width="2.2"/>'
        + '<circle cx="39.5" cy="31" r="7.2" fill="none" stroke="#2f5d62" stroke-width="2.2"/>'
        + '<line x1="31.7" y1="31" x2="32.3" y2="31" stroke="#2f5d62" stroke-width="2.4"/>'
        + '<polygon points="32,33.5 29,38.5 35,38.5" fill="#f2a922"/>'
    },
    {
      id: "mutiger-otter", name: "Mutiger Otter", bg: "#dff2f4",
      art: '<circle cx="16" cy="24" r="5" fill="#7a5640"/><circle cx="16" cy="24" r="2.6" fill="#c7a58e"/>'
        + '<circle cx="48" cy="24" r="5" fill="#7a5640"/><circle cx="48" cy="24" r="2.6" fill="#c7a58e"/>'
        + '<ellipse cx="32" cy="36" rx="18" ry="15.5" fill="#8f674e"/>'
        + '<ellipse cx="32" cy="40" rx="11.5" ry="8.5" fill="#f3e6d6"/>'
        + AUGEN(24.5, 39.5, 32) + WANGEN(19, 45, 37)
        + '<ellipse cx="32" cy="37.5" rx="3.4" ry="2.4" fill="#3a281d"/>'
        + '<path d="M28.5,41.5 Q32,44.5 35.5,41.5" fill="none" stroke="#3a281d" stroke-width="1.6" stroke-linecap="round"/>'
        + '<path d="M16,38 L22,39 M16,41.5 L22,41 M48,38 L42,39 M48,41.5 L42,41" stroke="#5b3f2e" stroke-width="1.3" stroke-linecap="round"/>'
        + '<path d="M22,22 Q32,12 42,22 Z" fill="#2d6fa3"/><rect x="20" y="20" width="24" height="4" rx="2" fill="#fff"/>'
        + '<circle cx="32" cy="14" r="2.2" fill="#f5b82e"/>'
    },
    {
      id: "ruhiger-baer", name: "Ruhiger Bär", bg: "#e8f3e4",
      art: '<circle cx="17" cy="22" r="6" fill="#7c5035"/><circle cx="17" cy="22" r="3.2" fill="#cfa78a"/>'
        + '<circle cx="47" cy="22" r="6" fill="#7c5035"/><circle cx="47" cy="22" r="3.2" fill="#cfa78a"/>'
        + '<circle cx="32" cy="36" r="18" fill="#8e5e3f"/>'
        + '<ellipse cx="32" cy="41.5" rx="9" ry="7" fill="#efd8c0"/>'
        + AUGEN(25, 39, 32) + WANGEN(19, 45, 37.5)
        + '<ellipse cx="32" cy="38.5" rx="3.4" ry="2.4" fill="#2b1e16"/>'
        + '<path d="M29,43 Q32,45.5 35,43" fill="none" stroke="#2b1e16" stroke-width="1.6" stroke-linecap="round"/>'
        + '<path d="M32,19 Q32,12 36,10" fill="none" stroke="#3f8f54" stroke-width="2" stroke-linecap="round"/>'
        + '<ellipse cx="37.5" cy="12" rx="4.5" ry="2.6" transform="rotate(-24 37.5 12)" fill="#58b368"/>'
        + '<ellipse cx="27.5" cy="13.5" rx="4" ry="2.3" transform="rotate(24 27.5 13.5)" fill="#4aa05a"/>'
    },
    {
      id: "wacher-falke", name: "Wacher Falke", bg: "#e2edf8",
      art: '<ellipse cx="32" cy="36" rx="18" ry="17" fill="#506c8a"/>'
        + '<path d="M17,37 Q19,25 32,26 Q45,25 47,37 Q46,51 32,52 Q18,51 17,37 Z" fill="#f7f4ec"/>'
        + '<path d="M18,28 Q25,24 32,28 Q39,24 46,28 L44,32 Q32,29 20,32 Z" fill="#3a526c"/>'
        + AUGEN(25, 39, 34) + WANGEN(20, 44, 39)
        + '<path d="M28.5,38 L35.5,38 L32,44.5 Z" fill="#f2a922"/>'
        + '<path d="M29.5,38.5 Q32,40.5 34.5,38.5" fill="none" stroke="#b5740e" stroke-width="1.2"/>'
        + '<rect x="19" y="18.5" width="26" height="4" rx="2" fill="#2c3e50"/>'
        + '<circle cx="25.5" cy="20.5" r="4.6" fill="#7dd3fc" stroke="#2c3e50" stroke-width="2"/>'
        + '<circle cx="38.5" cy="20.5" r="4.6" fill="#7dd3fc" stroke="#2c3e50" stroke-width="2"/>'
    },
    {
      id: "sonniger-igel", name: "Sonniger Igel", bg: "#fef3d6",
      art: '<path d="M11,34 L15,21 L22,14 L32,11 L42,14 L49,21 L53,34 L48,46 L16,46 Z" fill="#7c553b"/>'
        + '<circle cx="17" cy="29" r="3.8" fill="#a87c5d"/><circle cx="47" cy="29" r="3.8" fill="#a87c5d"/>'
        + '<ellipse cx="32" cy="38" rx="16.5" ry="13.5" fill="#e8c8a8"/>'
        + AUGEN(25.5, 38.5, 34.5) + WANGEN(20, 44, 39)
        + '<circle cx="32" cy="39.5" r="2.8" fill="#2b1e16"/>'
        + '<path d="M28.5,44 Q32,47 35.5,44" fill="none" stroke="#2b1e16" stroke-width="1.6" stroke-linecap="round"/>'
        + '<circle cx="44" cy="18" r="2.8" fill="#fff"/><circle cx="48.5" cy="20.5" r="2.8" fill="#fff"/>'
        + '<circle cx="46.5" cy="24.5" r="2.8" fill="#fff"/><circle cx="41.5" cy="23.5" r="2.8" fill="#fff"/>'
        + '<circle cx="45" cy="21.5" r="2.6" fill="#f5b82e"/>'
    },
    {
      id: "flotter-dachs", name: "Flotter Dachs", bg: "#e8ecf2",
      art: '<circle cx="17" cy="23" r="5" fill="#2f3640"/><circle cx="17" cy="23" r="2.4" fill="#fff"/>'
        + '<circle cx="47" cy="23" r="5" fill="#2f3640"/><circle cx="47" cy="23" r="2.4" fill="#fff"/>'
        + '<ellipse cx="32" cy="35" rx="18" ry="15.5" fill="#f5f7fa"/>'
        + '<path d="M18,24 Q24,20 28,28 L27,42 Q21,41 16,35 Z" fill="#2f3640"/>'
        + '<path d="M46,24 Q40,20 36,28 L37,42 Q43,41 48,35 Z" fill="#2f3640"/>'
        + '<circle cx="23.5" cy="32.5" r="2.4" fill="#fff"/><circle cx="23.5" cy="32.5" r="1.4" fill="#111827"/>'
        + '<circle cx="40.5" cy="32.5" r="2.4" fill="#fff"/><circle cx="40.5" cy="32.5" r="1.4" fill="#111827"/>'
        + WANGEN(19, 45, 38)
        + '<ellipse cx="32" cy="39.5" rx="3.2" ry="2.2" fill="#1f2937"/>'
        + '<path d="M29,43.5 Q32,46 35,43.5" fill="none" stroke="#1f2937" stroke-width="1.5" stroke-linecap="round"/>'
        + '<polygon points="32,51 24,47 24,55" fill="#d94e4e"/><polygon points="32,51 40,47 40,55" fill="#d94e4e"/>'
        + '<circle cx="32" cy="51" r="2.4" fill="#b43434"/>'
    },
    {
      id: "kluger-luchs", name: "Kluger Luchs", bg: "#f9ecd9",
      art: '<polygon points="15,27 17,11 28,21" fill="#d49556"/><polygon points="16.5,11 15,7 19,9.5" fill="#3a2c22"/>'
        + '<polygon points="49,27 47,11 36,21" fill="#d49556"/><polygon points="47.5,11 49,7 45,9.5" fill="#3a2c22"/>'
        + '<ellipse cx="32" cy="36" rx="18" ry="15" fill="#e0a566"/>'
        + '<path d="M13,37 L18,41 L14,44 Z M51,37 L46,41 L50,44 Z" fill="#f6e3c8"/>'
        + '<ellipse cx="32" cy="41" rx="9" ry="6.5" fill="#fbf0e0"/>'
        + AUGEN(25, 39, 33) + WANGEN(19.5, 44.5, 38)
        + '<rect x="18.5" y="28.5" width="12.5" height="8.5" rx="4.2" fill="none" stroke="#2f5d62" stroke-width="2"/>'
        + '<rect x="33" y="28.5" width="12.5" height="8.5" rx="4.2" fill="none" stroke="#2f5d62" stroke-width="2"/>'
        + '<line x1="31" y1="32.5" x2="33" y2="32.5" stroke="#2f5d62" stroke-width="2"/>'
        + '<polygon points="32,37 29.3,40 34.7,40" fill="#c96b6b"/>'
        + '<path d="M29,43 Q32,45.5 35,43" fill="none" stroke="#4a3525" stroke-width="1.5" stroke-linecap="round"/>'
    },
    {
      id: "treuer-wolf", name: "Treuer Wolf", bg: "#e4ebf5",
      art: '<polygon points="16,28 18,11 29,21" fill="#6b7c93"/><polygon points="18.5,24 20,15 26,21" fill="#dce4ef"/>'
        + '<polygon points="48,28 46,11 35,21" fill="#6b7c93"/><polygon points="45.5,24 44,15 38,21" fill="#dce4ef"/>'
        + '<ellipse cx="32" cy="35" rx="18" ry="15.5" fill="#7c8ea6"/>'
        + '<path d="M16,35 Q23,31 32,39 Q41,31 48,35 Q46,49 32,50 Q18,49 16,35 Z" fill="#eef3f8"/>'
        + AUGEN(25, 39, 32) + WANGEN(19.5, 44.5, 37)
        + '<ellipse cx="32" cy="38.5" rx="3.2" ry="2.2" fill="#1f2937"/>'
        + '<path d="M28.5,42.5 Q32,45.5 35.5,42.5" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linecap="round"/>'
        + '<path d="M20,46.5 Q32,52 44,46.5 L32,56.5 Z" fill="#d4524a"/>'
    },
    {
      id: "froher-specht", name: "Froher Specht", bg: "#fde6e4",
      art: '<polygon points="22,22 28,9 33,18 39,10 42,22" fill="#e03e3e"/>'
        + '<circle cx="32" cy="36.5" r="17" fill="#2d3748"/>'
        + '<path d="M17,36 Q24,26 32,27 Q40,26 47,36 Q46,50.5 32,52 Q18,50.5 17,36 Z" fill="#ffffff"/>'
        + '<path d="M18,28 Q32,23.5 46,28 L44.5,31.5 Q32,28.5 19.5,31.5 Z" fill="#2d3748"/>'
        + AUGEN(25, 39, 34) + WANGEN(19.5, 44.5, 39)
        + '<polygon points="32,36 26.5,42 37.5,42" fill="#f2a922"/>'
        + '<polygon points="32,45.5 28,42 36,42" fill="#d98916"/>'
    },
    {
      id: "sanfter-hirsch", name: "Sanfter Hirsch", bg: "#eef4e3",
      art: '<path d="M23,22 L19,11 M19,15 L14,13 M19,13 L23,11" fill="none" stroke="#6d4c33" stroke-width="2.6" stroke-linecap="round"/>'
        + '<path d="M41,22 L45,11 M45,15 L50,13 M45,13 L41,11" fill="none" stroke="#6d4c33" stroke-width="2.6" stroke-linecap="round"/>'
        + '<ellipse cx="15" cy="27" rx="5.5" ry="3.2" transform="rotate(-20 15 27)" fill="#b87e4c"/>'
        + '<ellipse cx="49" cy="27" rx="5.5" ry="3.2" transform="rotate(20 49 27)" fill="#b87e4c"/>'
        + '<ellipse cx="32" cy="36.5" rx="16.5" ry="15" fill="#c78d59"/>'
        + '<ellipse cx="32" cy="43" rx="9" ry="7" fill="#f6e6d4"/>'
        + '<circle cx="25" cy="25" r="1.5" fill="#f6e6d4"/><circle cx="32" cy="23.5" r="1.5" fill="#f6e6d4"/><circle cx="39" cy="25" r="1.5" fill="#f6e6d4"/>'
        + AUGEN(25.5, 38.5, 34) + WANGEN(20, 44, 39)
        + '<ellipse cx="32" cy="39.5" rx="3" ry="2.2" fill="#3a2618"/>'
        + '<path d="M29,44 Q32,46.5 35,44" fill="none" stroke="#3a2618" stroke-width="1.5" stroke-linecap="round"/>'
    },
    {
      id: "bunter-fink", name: "Bunter Fink", bg: "#dff6ef",
      art: '<path d="M26,18 Q30,9 34,16 Q38,10 40,18 Z" fill="#f06543"/>'
        + '<circle cx="32" cy="36" r="17.5" fill="#2b9d8f"/>'
        + '<ellipse cx="32" cy="42" rx="12" ry="9" fill="#f6bd60"/>'
        + '<circle cx="24.5" cy="32" r="5" fill="#fff"/><circle cx="39.5" cy="32" r="5" fill="#fff"/>'
        + AUGEN(24.5, 39.5, 32) + WANGEN(18.5, 45.5, 37.5)
        + '<polygon points="32,34.5 28,40.5 36,40.5" fill="#e76f51"/>'
    },
    {
      id: "flinker-hase", name: "Flinker Hase", bg: "#f8e8f0",
      art: '<ellipse cx="24" cy="17" rx="4.6" ry="11.5" transform="rotate(-8 24 17)" fill="#d6c7bc"/>'
        + '<ellipse cx="24" cy="17.5" rx="2.3" ry="7.5" transform="rotate(-8 24 17.5)" fill="#f4b5c4"/>'
        + '<ellipse cx="42" cy="18" rx="4.6" ry="10.5" transform="rotate(24 42 18)" fill="#d6c7bc"/>'
        + '<ellipse cx="42" cy="18.5" rx="2.3" ry="6.8" transform="rotate(24 42 18.5)" fill="#f4b5c4"/>'
        + '<ellipse cx="32" cy="38" rx="17" ry="14.5" fill="#dfd2c8"/>'
        + AUGEN(25.5, 38.5, 35) + WANGEN(20, 44, 40)
        + '<polygon points="32,38.5 29.5,41 34.5,41" fill="#e38298"/>'
        + '<path d="M29,43.5 Q32,46.5 35,43.5" fill="none" stroke="#4a3c35" stroke-width="1.5" stroke-linecap="round"/>'
        + '<rect x="30.2" y="45" width="3.6" height="3.2" rx="1" fill="#fff"/>'
    },
    {
      id: "starker-biber", name: "Starker Biber", bg: "#f3eadc",
      art: '<circle cx="17" cy="24" r="4.8" fill="#6f4a30"/><circle cx="47" cy="24" r="4.8" fill="#6f4a30"/>'
        + '<ellipse cx="32" cy="36" rx="18" ry="15.5" fill="#8c5f3f"/>'
        + '<ellipse cx="32" cy="41.5" rx="11" ry="8" fill="#e3c5a6"/>'
        + AUGEN(25, 39, 32) + WANGEN(19, 45, 37.5)
        + '<ellipse cx="32" cy="37.5" rx="3.4" ry="2.3" fill="#2e1d12"/>'
        + '<rect x="28.6" y="42" width="3.1" height="5" rx="1" fill="#fff" stroke="#d9cfc5" stroke-width="0.6"/>'
        + '<rect x="32.3" y="42" width="3.1" height="5" rx="1" fill="#fff" stroke="#d9cfc5" stroke-width="0.6"/>'
        + '<path d="M40,46 L52,41" stroke="#6f4a30" stroke-width="2.4" stroke-linecap="round"/>'
        + '<ellipse cx="51" cy="38.5" rx="3.5" ry="2" transform="rotate(-30 51 38.5)" fill="#58b368"/>'
    },
    {
      id: "kluger-delfin", name: "Kluger Delfin", bg: "#dcf1fb",
      art: '<path d="M29,14 Q32,8 35,14 Q32,17 29,14 Z" fill="#38bdf8"/>'
        + '<circle cx="24" cy="15" r="2" fill="#7dd3fc"/><circle cx="40" cy="15" r="2" fill="#7dd3fc"/>'
        + '<ellipse cx="32" cy="36" rx="18.5" ry="16" fill="#4f9fd6"/>'
        + '<path d="M16,38 Q32,33 48,38 Q46,51 32,52 Q18,51 16,38 Z" fill="#eaf6fc"/>'
        + AUGEN(24.5, 39.5, 33) + WANGEN(19, 45, 38)
        + '<path d="M26,41 Q32,46.5 38,41" fill="none" stroke="#1e496b" stroke-width="2" stroke-linecap="round"/>'
    },
    {
      id: "heller-schwan", name: "Heller Schwan", bg: "#e6effa",
      art: '<polygon points="24,20 27,12 32,17 37,12 40,20" fill="#f5b82e"/>'
        + '<circle cx="32" cy="36" r="17.5" fill="#ffffff" stroke="#d5e2f0" stroke-width="1.5"/>'
        + AUGEN(25, 39, 33) + WANGEN(19.5, 44.5, 38)
        + '<ellipse cx="32" cy="40.5" rx="6.2" ry="3.8" fill="#f29422"/>'
        + '<path d="M28,40.8 Q32,43 36,40.8" fill="none" stroke="#a65b0b" stroke-width="1.3" stroke-linecap="round"/>'
    },
    {
      id: "stiller-koala", name: "Stiller Koala", bg: "#e7f1ec",
      art: '<circle cx="14" cy="28" r="8" fill="#94a0ab"/><circle cx="14" cy="28" r="4.8" fill="#e6ecef"/>'
        + '<circle cx="50" cy="28" r="8" fill="#94a0ab"/><circle cx="50" cy="28" r="4.8" fill="#e6ecef"/>'
        + '<circle cx="32" cy="36" r="16.5" fill="#a7b3be"/>'
        + AUGEN(24.5, 39.5, 33) + WANGEN(19, 45, 38)
        + '<ellipse cx="32" cy="38.5" rx="4.2" ry="5.4" fill="#374151"/>'
        + '<ellipse cx="30.8" cy="36.5" rx="1.1" ry="1.6" fill="#6b7280"/>'
        + '<path d="M28.5,46 Q32,48.5 35.5,46" fill="none" stroke="#374151" stroke-width="1.5" stroke-linecap="round"/>'
        + '<ellipse cx="44" cy="48" rx="5" ry="2.6" transform="rotate(-25 44 48)" fill="#52a873"/>'
    },
    {
      id: "rascher-puma", name: "Rascher Puma", bg: "#fdf0d5",
      art: '<circle cx="17" cy="22" r="5.5" fill="#e2a84b"/><circle cx="17" cy="22" r="2.8" fill="#f7dca8"/>'
        + '<circle cx="47" cy="22" r="5.5" fill="#e2a84b"/><circle cx="47" cy="22" r="2.8" fill="#f7dca8"/>'
        + '<ellipse cx="32" cy="36" rx="18" ry="15.5" fill="#eab354"/>'
        + '<ellipse cx="32" cy="42" rx="9.5" ry="6.5" fill="#fff2d6"/>'
        + '<path d="M16,27 Q32,23 48,27 L48,31 Q32,27 16,31 Z" fill="#2f6f73"/>'
        + '<circle cx="21" cy="35" r="1.4" fill="#6b4416"/><circle cx="43" cy="35" r="1.4" fill="#6b4416"/>'
        + AUGEN(25, 39, 34) + WANGEN(19.5, 44.5, 39)
        + '<polygon points="32,38 29.2,41 34.8,41" fill="#3a2614"/>'
        + '<path d="M28.5,44 Q32,47 35.5,44" fill="none" stroke="#3a2614" stroke-width="1.6" stroke-linecap="round"/>'
    },
    {
      id: "klare-gams", name: "Klare Gams", bg: "#e8f0f6",
      art: '<path d="M25,22 Q24,10 19,12" fill="none" stroke="#2d3436" stroke-width="3" stroke-linecap="round"/>'
        + '<path d="M39,22 Q40,10 45,12" fill="none" stroke="#2d3436" stroke-width="3" stroke-linecap="round"/>'
        + '<ellipse cx="16" cy="27" rx="5" ry="2.8" transform="rotate(-22 16 27)" fill="#8c6d56"/>'
        + '<ellipse cx="48" cy="27" rx="5" ry="2.8" transform="rotate(22 48 27)" fill="#8c6d56"/>'
        + '<ellipse cx="32" cy="36.5" rx="16.5" ry="15" fill="#f7f2e8"/>'
        + '<path d="M18,29 L26,28 L27,42 L19,40 Z M46,29 L38,28 L37,42 L45,40 Z" fill="#544337"/>'
        + '<circle cx="23.5" cy="34" r="2.3" fill="#fff"/><circle cx="23.5" cy="34" r="1.3" fill="#1f2937"/>'
        + '<circle cx="40.5" cy="34" r="2.3" fill="#fff"/><circle cx="40.5" cy="34" r="1.3" fill="#1f2937"/>'
        + '<ellipse cx="32" cy="41" rx="3" ry="2.1" fill="#2d3436"/>'
        + '<path d="M29,45 Q32,47.5 35,45" fill="none" stroke="#2d3436" stroke-width="1.5" stroke-linecap="round"/>'
        + '<circle cx="32" cy="21" r="2.2" fill="#f5b82e"/>'
        + '<circle cx="29.5" cy="21" r="1.8" fill="#fff"/><circle cx="34.5" cy="21" r="1.8" fill="#fff"/>'
        + '<circle cx="32" cy="18.5" r="1.8" fill="#fff"/><circle cx="32" cy="23.5" r="1.8" fill="#fff"/>'
    },
    {
      id: "froher-pinguin", name: "Froher Pinguin", bg: "#dff0fb",
      art: '<path d="M15,31 Q17,13 32,13 Q47,13 49,31" fill="none" stroke="#d94e4e" stroke-width="3.2"/>'
        + '<circle cx="14" cy="33" r="5" fill="#d94e4e"/><circle cx="50" cy="33" r="5" fill="#d94e4e"/>'
        + '<circle cx="32" cy="36" r="17" fill="#243447"/>'
        + '<path d="M19,35 Q20,25 27,27 Q32,30 37,27 Q44,25 45,35 Q45,51 32,52 Q19,51 19,35 Z" fill="#ffffff"/>'
        + AUGEN(25, 39, 33) + WANGEN(19.5, 44.5, 38)
        + '<polygon points="32,36 27,41 37,41" fill="#f59e0b"/>'
    },
    {
      id: "fleissige-biene", name: "Fleißige Biene", bg: "#fef6d4",
      art: '<ellipse cx="16" cy="27" rx="8" ry="5.5" transform="rotate(-25 16 27)" fill="#ffffff" opacity="0.88"/>'
        + '<ellipse cx="48" cy="27" rx="8" ry="5.5" transform="rotate(25 48 27)" fill="#ffffff" opacity="0.88"/>'
        + '<path d="M26,20 Q23,12 20,12 M38,20 Q41,12 44,12" fill="none" stroke="#2d2a26" stroke-width="2" stroke-linecap="round"/>'
        + '<circle cx="20" cy="12" r="2.2" fill="#2d2a26"/><circle cx="44" cy="12" r="2.2" fill="#2d2a26"/>'
        + '<circle cx="32" cy="36" r="17" fill="#f7c948"/>'
        + '<path d="M16,42 Q32,45 48,42 L46,47 Q32,50 18,47 Z" fill="#2d2a26"/>'
        + AUGEN(25, 39, 32) + WANGEN(19.5, 44.5, 36.5)
        + '<path d="M28,38 Q32,41.5 36,38" fill="none" stroke="#2d2a26" stroke-width="1.8" stroke-linecap="round"/>'
    },
    {
      id: "lustiger-frosch", name: "Lustiger Frosch", bg: "#e2f5df",
      art: '<polygon points="25,21 27,12 32,17 37,12 39,21" fill="#f5b82e"/>'
        + '<circle cx="21" cy="25" r="7" fill="#5dbb63"/><circle cx="43" cy="25" r="7" fill="#5dbb63"/>'
        + '<circle cx="21" cy="25" r="4.5" fill="#fff"/><circle cx="43" cy="25" r="4.5" fill="#fff"/>'
        + '<circle cx="21.5" cy="25" r="2.4" fill="#1f2937"/><circle cx="20.7" cy="24.2" r="0.8" fill="#fff"/>'
        + '<circle cx="42.5" cy="25" r="2.4" fill="#1f2937"/><circle cx="41.7" cy="24.2" r="0.8" fill="#fff"/>'
        + '<ellipse cx="32" cy="39" rx="18.5" ry="13.5" fill="#5dbb63"/>'
        + '<ellipse cx="32" cy="44" rx="13" ry="7" fill="#c7efc2"/>'
        + WANGEN(18.5, 45.5, 38)
        + '<path d="M23,39.5 Q32,46.5 41,39.5" fill="none" stroke="#1e5628" stroke-width="2" stroke-linecap="round"/>'
    },
    {
      id: "ruhige-kroete", name: "Ruhige Kröte", bg: "#e3f3eb",
      art: '<path d="M12,42 Q12,17 32,17 Q52,17 52,42 Q52,50 32,50 Q12,50 12,42 Z" fill="#3f7d5c"/>'
        + '<path d="M22,20 L26,27 M42,20 L38,27" stroke="#6ab08a" stroke-width="1.6" stroke-linecap="round" opacity="0.6"/>'
        + '<ellipse cx="32" cy="37" rx="16.5" ry="14" fill="#6ab08a"/>'
        + '<ellipse cx="32" cy="43" rx="12" ry="7.5" fill="#d5efe0"/>'
        + AUGEN(25, 39, 32) + WANGEN(19, 45, 37.5)
        + '<rect x="18.5" y="27.5" width="12" height="9" rx="4.5" fill="none" stroke="#2f5d62" stroke-width="2"/>'
        + '<rect x="33.5" y="27.5" width="12" height="9" rx="4.5" fill="none" stroke="#2f5d62" stroke-width="2"/>'
        + '<line x1="30.5" y1="32" x2="33.5" y2="32" stroke="#2f5d62" stroke-width="2"/>'
        + '<path d="M27,41 Q32,45 37,41" fill="none" stroke="#1f4d36" stroke-width="1.8" stroke-linecap="round"/>'
    },
    {
      id: "cooler-panda", name: "Cooler Panda", bg: "#e5eef6",
      art: '<path d="M14,34 Q15,12 32,12 Q49,12 50,34" fill="none" stroke="#2f6f73" stroke-width="3.6"/>'
        + '<circle cx="19" cy="21" r="5.5" fill="#1f2937"/><circle cx="45" cy="21" r="5.5" fill="#1f2937"/>'
        + '<circle cx="32" cy="36" r="17" fill="#ffffff"/>'
        + '<rect x="10.5" y="28" width="5.5" height="12" rx="2.7" fill="#2f6f73"/>'
        + '<rect x="48" y="28" width="5.5" height="12" rx="2.7" fill="#2f6f73"/>'
        + '<ellipse cx="24" cy="33" rx="5" ry="4" transform="rotate(-15 24 33)" fill="#1f2937"/>'
        + '<ellipse cx="40" cy="33" rx="5" ry="4" transform="rotate(15 40 33)" fill="#1f2937"/>'
        + '<circle cx="24.5" cy="32.5" r="1.5" fill="#fff"/><circle cx="39.5" cy="32.5" r="1.5" fill="#fff"/>'
        + WANGEN(19, 45, 39)
        + '<ellipse cx="32" cy="38.5" rx="3" ry="2" fill="#1f2937"/>'
        + '<path d="M28.5,42.5 Q32,45.5 35.5,42.5" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linecap="round"/>'
    }
,
    {
      id: "frecher-waschbaer", name: "Frecher Waschbär", bg: "#e6edf5",
      art: '<circle cx="19" cy="21" r="6" fill="#5b6673"/><circle cx="19" cy="21" r="3" fill="#e5e9ef"/>'
        + '<circle cx="45" cy="21" r="6" fill="#5b6673"/><circle cx="45" cy="21" r="3" fill="#e5e9ef"/>'
        + '<ellipse cx="32" cy="36" rx="17.5" ry="15.5" fill="#7c8794"/>'
        + '<path d="M16,33 Q24,26 32,33 Q40,26 48,33 Q45,41 37,39 Q32,37 27,39 Q19,41 16,33 Z" fill="#3e4a59"/>'
        + '<ellipse cx="32" cy="41.5" rx="8.5" ry="6.8" fill="#f3f5f8"/>'
        + '<path d="M30,22 L32,32 L34,22 Z" fill="#4b5666"/>'
        + '<circle cx="24.5" cy="33.5" r="3.4" fill="#fff"/><circle cx="24.5" cy="33.5" r="2.2" fill="#111827"/><circle cx="23.8" cy="32.8" r="0.85" fill="#fff"/>'
        + '<circle cx="39.5" cy="33.5" r="3.4" fill="#fff"/><circle cx="39.5" cy="33.5" r="2.2" fill="#111827"/><circle cx="38.8" cy="32.8" r="0.85" fill="#fff"/>'
        + WANGEN(20, 44, 41)
        + '<ellipse cx="32" cy="39.2" rx="3" ry="2.2" fill="#1f2937"/>'
        + '<path d="M28.5,43.2 Q32,46.2 35.5,43.2" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linecap="round"/>'
    },
    {
      id: "neugieriges-lama", name: "Neugieriges Lama", bg: "#f8ebd9",
      art: '<ellipse cx="23" cy="18" rx="3.8" ry="10" transform="rotate(-12 23 18)" fill="#f3e3cc"/>'
        + '<ellipse cx="23.2" cy="18.5" rx="1.9" ry="6.5" transform="rotate(-12 23.2 18.5)" fill="#efb8b5"/>'
        + '<ellipse cx="41" cy="18" rx="3.8" ry="10" transform="rotate(12 41 18)" fill="#f3e3cc"/>'
        + '<ellipse cx="40.8" cy="18.5" rx="1.9" ry="6.5" transform="rotate(12 40.8 18.5)" fill="#efb8b5"/>'
        + '<rect x="23" y="42" width="18" height="14" rx="8" fill="#f3e3cc"/>'
        + '<path d="M22,49 Q32,53 42,49 L41,54 Q32,57 23,54 Z" fill="#2f6f73"/>'
        + '<circle cx="27" cy="52" r="1.4" fill="#f59e0b"/><circle cx="32" cy="53" r="1.4" fill="#ef6c57"/><circle cx="37" cy="52" r="1.4" fill="#f59e0b"/>'
        + '<ellipse cx="32" cy="34.5" rx="14.5" ry="14" fill="#fbf2e6"/>'
        + '<circle cx="27" cy="22.5" r="4" fill="#f3e3cc"/><circle cx="32" cy="21" r="4.5" fill="#fbf2e6"/><circle cx="37" cy="22.5" r="4" fill="#f3e3cc"/>'
        + AUGEN(26, 38, 33.5) + WANGEN(21.5, 42.5, 38)
        + '<ellipse cx="32" cy="39.5" rx="6" ry="4.5" fill="#fffaf3"/>'
        + '<path d="M29.5,38.5 L32,40.5 L34.5,38.5" fill="none" stroke="#8a6a4f" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>'
        + '<path d="M29,42 Q32,44.2 35,42" fill="none" stroke="#6b4f3a" stroke-width="1.5" stroke-linecap="round"/>'
    },
    {
      id: "munteres-eichhoernchen", name: "Munteres Eichhörnchen", bg: "#fde6d2",
      art: '<path d="M44,44 C56,42 57,22 46,20 C42,20 40,26 42,32" fill="#c9652b"/>'
        + '<path d="M20,24 L17,12 L27,18 Z" fill="#c9652b"/><path d="M20.5,21 L19,14.5 L24.5,18.5 Z" fill="#f5b8a3"/>'
        + '<path d="M44,24 L47,12 L37,18 Z" fill="#c9652b"/><path d="M43.5,21 L45,14.5 L39.5,18.5 Z" fill="#f5b8a3"/>'
        + '<ellipse cx="32" cy="35" rx="16" ry="15" fill="#d97538"/>'
        + '<ellipse cx="22.5" cy="39" rx="6.5" ry="5.5" fill="#f7dec2"/><ellipse cx="41.5" cy="39" rx="6.5" ry="5.5" fill="#f7dec2"/>'
        + '<ellipse cx="32" cy="40.5" rx="9" ry="7.5" fill="#fcecd9"/>'
        + AUGEN(25.5, 38.5, 32.5) + WANGEN(20.5, 43.5, 38)
        + '<ellipse cx="32" cy="37.2" rx="2.7" ry="2" fill="#4a2614"/>'
        + '<rect x="30.2" y="40.5" width="3.6" height="3.2" rx="1" fill="#fff" stroke="#7c4524" stroke-width="0.7"/>'
        + '<path d="M28.5,40.5 Q32,43 35.5,40.5" fill="none" stroke="#4a2614" stroke-width="1.5" stroke-linecap="round"/>'
        + '<ellipse cx="45.5" cy="48.5" rx="4.2" ry="4.8" fill="#a8622b"/>'
        + '<path d="M41.3,46.8 Q45.5,42.5 49.7,46.8 Z" fill="#6b3c19"/>'
        + '<path d="M45.5,44.2 L46.2,41.8" stroke="#6b3c19" stroke-width="1.4" stroke-linecap="round"/>'
    },
    {
      id: "schlauer-tintenfisch", name: "Schlauer Tintenfisch", bg: "#efe4f8",
      art: '<path d="M17,44 Q13,50 18,52 Q22,52 22,47" fill="none" stroke="#8b5cf6" stroke-width="4.5" stroke-linecap="round"/>'
        + '<path d="M25,46 Q24,53 29,54" fill="none" stroke="#8b5cf6" stroke-width="4.5" stroke-linecap="round"/>'
        + '<path d="M39,46 Q40,53 35,54" fill="none" stroke="#8b5cf6" stroke-width="4.5" stroke-linecap="round"/>'
        + '<path d="M47,44 Q51,50 46,52 Q42,52 42,47" fill="none" stroke="#8b5cf6" stroke-width="4.5" stroke-linecap="round"/>'
        + '<ellipse cx="32" cy="31" rx="17" ry="16" fill="#9f75f7"/>'
        + '<circle cx="23" cy="21" r="2.8" fill="#b794fa" opacity="0.75"/><circle cx="42" cy="23" r="2.2" fill="#b794fa" opacity="0.75"/>'
        + '<circle cx="25.5" cy="32.5" r="4.2" fill="#fff"/><circle cx="38.5" cy="32.5" r="4.2" fill="#fff"/>'
        + AUGEN(25.5, 38.5, 32.5) + WANGEN(19.5, 44.5, 37.5)
        + '<path d="M28,39.5 Q32,43.5 36,39.5" fill="none" stroke="#3b1d6e" stroke-width="1.8" stroke-linecap="round"/>'
    },
    {
      id: "gemuetliches-faultier", name: "Gemütliches Faultier", bg: "#e9f1e4",
      art: '<circle cx="32" cy="35" r="17.5" fill="#9c826b"/>'
        + '<ellipse cx="32" cy="37" rx="14.5" ry="12.5" fill="#efe2d0"/>'
        + '<ellipse cx="23.5" cy="34.5" rx="5.5" ry="4.2" transform="rotate(-14 23.5 34.5)" fill="#6f5845"/>'
        + '<ellipse cx="40.5" cy="34.5" rx="5.5" ry="4.2" transform="rotate(14 40.5 34.5)" fill="#6f5845"/>'
        + '<path d="M20.8,34.5 Q23.8,31.8 26.8,34.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'
        + '<path d="M37.2,34.5 Q40.2,31.8 43.2,34.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'
        + WANGEN(19.5, 44.5, 40)
        + '<ellipse cx="32" cy="38.5" rx="3.2" ry="2.2" fill="#3b2b20"/>'
        + '<path d="M28,42.5 Q32,46 36,42.5" fill="none" stroke="#3b2b20" stroke-width="1.7" stroke-linecap="round"/>'
        + '<path d="M32,18 Q36,11 42,14 Q39,20 32,18 Z" fill="#5da65a"/>'
        + '<path d="M32,18 Q28,13 24,16 Q27,20 32,18 Z" fill="#77bf6d"/>'
    },
    {
      id: "stolzer-loewe", name: "Stolzer Löwe", bg: "#fef1d2",
      art: '<circle cx="32" cy="17" r="7" fill="#d97724"/><circle cx="43" cy="21" r="7" fill="#d97724"/>'
        + '<circle cx="48" cy="32" r="7" fill="#d97724"/><circle cx="45" cy="43" r="7" fill="#d97724"/>'
        + '<circle cx="36" cy="49" r="7" fill="#d97724"/><circle cx="28" cy="49" r="7" fill="#d97724"/>'
        + '<circle cx="19" cy="43" r="7" fill="#d97724"/><circle cx="16" cy="32" r="7" fill="#d97724"/>'
        + '<circle cx="21" cy="21" r="7" fill="#d97724"/>'
        + '<circle cx="22" cy="22" r="4.5" fill="#f3b652"/><circle cx="22" cy="22" r="2.2" fill="#e59a6a"/>'
        + '<circle cx="42" cy="22" r="4.5" fill="#f3b652"/><circle cx="42" cy="22" r="2.2" fill="#e59a6a"/>'
        + '<circle cx="32" cy="34.5" r="14.5" fill="#f6c15c"/>'
        + '<ellipse cx="32" cy="40" rx="7.5" ry="5.5" fill="#fde9b8"/>'
        + AUGEN(26.5, 37.5, 32.5) + WANGEN(22, 42, 37.5)
        + '<path d="M29,37.2 L35,37.2 L32,40.4 Z" fill="#6b3a1d"/>'
        + '<path d="M28.5,42.5 Q32,45.2 35.5,42.5" fill="none" stroke="#6b3a1d" stroke-width="1.6" stroke-linecap="round"/>'
    },
    {
      id: "pfiffiger-papagei", name: "Pfiffiger Papagei", bg: "#dff5ec",
      art: '<path d="M29,18 Q25,10 31,12 Q33,9 36,14 Q39,11 39,18 Z" fill="#1fa187"/>'
        + '<ellipse cx="32" cy="35" rx="16" ry="17" fill="#e8524a"/>'
        + '<path d="M17,40 Q22,50 32,51 Q42,50 47,40 Q42,46 32,46 Q22,46 17,40 Z" fill="#2f6f73"/>'
        + '<circle cx="24.5" cy="32.5" r="5.5" fill="#fff"/><circle cx="39.5" cy="32.5" r="5.5" fill="#fff"/>'
        + AUGEN(24.5, 39.5, 32.5) + WANGEN(19, 45, 38)
        + '<path d="M27,36.5 Q32,33 37,36.5 Q36,43.5 32,45.5 Q28,43.5 27,36.5 Z" fill="#f5b82e"/>'
        + '<path d="M28.5,40.5 Q32,42.5 35.5,40.5" fill="none" stroke="#b3730d" stroke-width="1.4" stroke-linecap="round"/>'
    },
    {
      id: "flinkes-kaenguru", name: "Flinkes Känguru", bg: "#f9e8dc",
      art: '<ellipse cx="22" cy="18.5" rx="4.2" ry="10.5" transform="rotate(-16 22 18.5)" fill="#cf8a54"/>'
        + '<ellipse cx="22.3" cy="19" rx="2.1" ry="6.8" transform="rotate(-16 22.3 19)" fill="#f3b6ad"/>'
        + '<ellipse cx="42" cy="18.5" rx="4.2" ry="10.5" transform="rotate(16 42 18.5)" fill="#cf8a54"/>'
        + '<ellipse cx="41.7" cy="19" rx="2.1" ry="6.8" transform="rotate(16 41.7 19)" fill="#f3b6ad"/>'
        + '<ellipse cx="32" cy="36.5" rx="15" ry="15.5" fill="#d99762"/>'
        + '<path d="M18.5,27.5 Q32,24 45.5,27.5 L44.5,31 Q32,27.5 19.5,31 Z" fill="#2f6f73"/>'
        + '<ellipse cx="32" cy="42.5" rx="8.5" ry="6.5" fill="#f7e2cc"/>'
        + AUGEN(26, 38, 35) + WANGEN(21, 43, 40)
        + '<ellipse cx="32" cy="40" rx="3" ry="2.2" fill="#4e2e18"/>'
        + '<path d="M28.8,44 Q32,46.6 35.2,44" fill="none" stroke="#4e2e18" stroke-width="1.6" stroke-linecap="round"/>'
    },
    {
      id: "lieber-elefant", name: "Lieber Elefant", bg: "#e3eef8",
      art: '<ellipse cx="14.5" cy="34" rx="8.5" ry="12" transform="rotate(-10 14.5 34)" fill="#8faec9"/>'
        + '<ellipse cx="15.5" cy="34.5" rx="5.2" ry="8" transform="rotate(-10 15.5 34.5)" fill="#f2c4c6"/>'
        + '<ellipse cx="49.5" cy="34" rx="8.5" ry="12" transform="rotate(10 49.5 34)" fill="#8faec9"/>'
        + '<ellipse cx="48.5" cy="34.5" rx="5.2" ry="8" transform="rotate(10 48.5 34.5)" fill="#f2c4c6"/>'
        + '<circle cx="32" cy="33.5" r="15.5" fill="#a2bfd8"/>'
        + AUGEN(25.5, 38.5, 32) + WANGEN(21, 43, 37)
        + '<path d="M29,37 Q28.5,48 35.5,49 Q39.5,49 38.5,45.5 Q37.5,43 34.8,44.5 Q33.2,44.8 33.5,37 Z" fill="#8faec9"/>'
        + '<path d="M29.8,37.5 Q29.5,46.5 35.5,47.5 Q37.8,47.5 37.5,45.8" fill="none" stroke="#6f90ae" stroke-width="1.2" stroke-linecap="round"/>'
        + '<path d="M43,20 Q45,16 47,20 Q45,22.5 43,20 Z" fill="#5bb5e8"/>'
    },
    {
      id: "lustiges-nilpferd", name: "Lustiges Nilpferd", bg: "#f3e6f2",
      art: '<circle cx="20" cy="21" r="4.8" fill="#a98cb8"/><circle cx="20" cy="21" r="2.3" fill="#e8c3d8"/>'
        + '<circle cx="44" cy="21" r="4.8" fill="#a98cb8"/><circle cx="44" cy="21" r="2.3" fill="#e8c3d8"/>'
        + '<ellipse cx="32" cy="32" rx="15" ry="13.5" fill="#b79bc6"/>'
        + AUGEN(25.5, 38.5, 29.5)
        + '<ellipse cx="32" cy="41.5" rx="16.5" ry="10.5" fill="#cbb2d8"/>'
        + '<circle cx="25.5" cy="39" r="2" fill="#6d4f7c"/><circle cx="38.5" cy="39" r="2" fill="#6d4f7c"/>'
        + WANGEN(19, 45, 42)
        + '<path d="M24.5,44.5 Q32,48.5 39.5,44.5" fill="none" stroke="#5b3e69" stroke-width="1.7" stroke-linecap="round"/>'
        + '<rect x="26.5" y="45.2" width="3.2" height="3.2" rx="0.9" fill="#fff"/>'
        + '<rect x="34.3" y="45.2" width="3.2" height="3.2" rx="0.9" fill="#fff"/>'
    },
    {
      id: "flotte-katze", name: "Flotte Katze", bg: "#fce8e4",
      art: '<path d="M18,28 L16,13 L29,21 Z" fill="#e8944a"/><path d="M19.5,25 L18.5,16.5 L26.5,21.5 Z" fill="#f7b7b4"/>'
        + '<path d="M46,28 L48,13 L35,21 Z" fill="#e8944a"/><path d="M44.5,25 L45.5,16.5 L37.5,21.5 Z" fill="#f7b7b4"/>'
        + '<ellipse cx="32" cy="35.5" rx="16.5" ry="15" fill="#f2a45c"/>'
        + '<path d="M28,22 L28.8,26.5 M32,21 L32,26.5 M36,22 L35.2,26.5" stroke="#c76e2a" stroke-width="2" stroke-linecap="round"/>'
        + '<ellipse cx="32" cy="40.5" rx="8.5" ry="6" fill="#fff3e6"/>'
        + AUGEN(25.5, 38.5, 33.5) + WANGEN(20, 44, 38.5)
        + '<path d="M13,36 L21,37.5 M13,40 L21,40 M51,36 L43,37.5 M51,40 L43,40" stroke="#9b5a27" stroke-width="1.2" stroke-linecap="round"/>'
        + '<path d="M29.8,38 L34.2,38 L32,40.3 Z" fill="#e8798a"/>'
        + '<path d="M28.5,42.5 Q30.3,44.5 32,42.2 Q33.7,44.5 35.5,42.5" fill="none" stroke="#6b3a1d" stroke-width="1.5" stroke-linecap="round"/>'
        + '<path d="M27,50 L32,48 L37,50 L32,52 Z" fill="#2f6f73"/>'
    },
    {
      id: "treuer-dackel", name: "Treuer Dackel", bg: "#f4eadc",
      art: '<ellipse cx="15" cy="37" rx="5.8" ry="13" transform="rotate(10 15 37)" fill="#4a3122"/>'
        + '<ellipse cx="49" cy="37" rx="5.8" ry="13" transform="rotate(-10 49 37)" fill="#4a3122"/>'
        + '<ellipse cx="32" cy="34.5" rx="15" ry="15" fill="#63422e"/>'
        + '<ellipse cx="26" cy="27.5" rx="2.8" ry="1.6" fill="#e0a66c"/><ellipse cx="38" cy="27.5" rx="2.8" ry="1.6" fill="#e0a66c"/>'
        + '<ellipse cx="32" cy="40.5" rx="9.5" ry="7.2" fill="#d99f66"/>'
        + '<circle cx="25.5" cy="32.5" r="2.7" fill="#1f2937"/><circle cx="24.7" cy="31.6" r="0.95" fill="#fff"/>'
        + '<circle cx="38.5" cy="32.5" r="2.7" fill="#1f2937"/><circle cx="37.7" cy="31.6" r="0.95" fill="#fff"/>'
        + WANGEN(21, 43, 39)
        + '<ellipse cx="32" cy="38.2" rx="3.5" ry="2.4" fill="#1f2937"/>'
        + '<path d="M28.5,42.5 Q32,45.5 35.5,42.5" fill="none" stroke="#3b2316" stroke-width="1.6" stroke-linecap="round"/>'
        + '<path d="M22,49.5 Q32,53 42,49.5" fill="none" stroke="#d94e4e" stroke-width="3.2" stroke-linecap="round"/>'
        + '<circle cx="32" cy="52" r="2" fill="#f5b82e"/>'
    }
  ];

  const MAP = Object.create(null);
  LISTE.forEach(a => { MAP[a.id] = a; });
  function zerlegen(id) {
    if (typeof id !== "string" || !id) return null;
    if (MAP[id]) return { basis: MAP[id], nr: 1 };
    const m = /^([a-z0-9][a-z0-9_-]*)-([2-9]|[1-9][0-9])$/.exec(id);
    if (m && MAP[m[1]]) return { basis: MAP[m[1]], nr: +m[2] };
    return null;
  }
  function gueltig(id) { return !!zerlegen(id); }
  function nachId(id) {
    const z = zerlegen(id);
    if (z) {
      if (z.nr <= 1) return z.basis;
      return { id: String(id), name: z.basis.name + " #" + z.nr, bg: z.basis.bg, art: z.basis.art, basisId: z.basis.id, nr: z.nr };
    }
    return { id: String(id || ""), name: String(id || "Avatar"), bg: "#eef3f6", art: '<circle cx="32" cy="32" r="12" fill="#2f6f73"/>' };
  }
  function name(id) { return nachId(id).name; }
  function stufeText(s) { return s === "leicht" ? "Leicht" : s === "schwer" ? "Schwer" : "Mittel"; }
  function svg(id, size) {
    const a = nachId(id);
    const s = Math.max(16, Math.min(160, +size || 44));
    return '<svg class="av-svg" viewBox="0 0 64 64" width="' + s + '" height="' + s + '" aria-hidden="true" focusable="false">'
      + '<circle cx="32" cy="32" r="30" fill="' + a.bg + '"/>'
      + '<circle cx="32" cy="32" r="28.5" fill="none" stroke="rgba(255,255,255,0.72)" stroke-width="1.5"/>'
      + a.art + '</svg>';
  }
  return { LISTE, gueltig, nachId, finde: nachId, name, stufeText, svg };
})();
