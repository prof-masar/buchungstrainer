/* =====================================================================
   GEMEINSAMER KLASSEN-BOSS AM BEAMER (Live-Stunde „Im eigenen Tempo“)
   Nutzt bestehende 2D-SVG-Monster (BT_BOSS) & 36 Avatare (BT_AVATARE).
   100 % lokal, OeAD-/DSGVO-konform: kein Tracking, keine Klarnamen,
   keine Rangliste, nur Team-Motivation.
   ===================================================================== */
window.BT_KLASSENBOSS = (function () {
  "use strict";

  const HERZ_OPTIONEN = [
    { id: "auto", label: "Automatisch", sub: "3 ♥ × Geräte (mind. 15)" },
    { id: "30", label: "30 ♥", sub: "Kurze Runde" },
    { id: "60", label: "60 ♥", sub: "Ganze Klasse" },
    { id: "90", label: "90 ♥", sub: "Große Challenge" }
  ];

  const DEMO_HERZ_OPTIONEN = [15, 30, 60, 90];

  const TREFFER_SAETZE = [
    "landet einen Treffer!",
    "trifft voll ins Schwarze!",
    "bucht goldrichtig!",
    "knackt den nächsten Beleg!",
    "zieht dem Boss ein Herz ab!"
  ];

  const CSS = `
/* ===== Gemeinsamer Klassen-Boss am Beamer ===== */
.kb-setup-box{margin:14px 0 12px;padding:14px;border-radius:14px;background:#f4f9f9;border:1.5px solid #cde2e4;text-align:left}
.kb-setup-kopf{display:flex;align-items:center;justify-content:space-between;gap:10px}
.kb-setup-titel{display:flex;align-items:center;gap:9px;font-weight:700;font-size:.98rem;color:#1b3b40}
.kb-setup-titel svg{flex:none;display:block}
.kb-toggle{position:relative;display:inline-flex;align-items:center;cursor:pointer;flex:none}
.kb-toggle input{position:absolute;opacity:0;width:1px;height:1px}
.kb-toggle-spur{width:46px;height:26px;border-radius:999px;background:#c6d3dc;transition:background .18s ease;position:relative;display:block}
.kb-toggle-spur::after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.22);transition:transform .18s ease}
.kb-toggle input:checked + .kb-toggle-spur{background:#2f6f73}
.kb-toggle input:checked + .kb-toggle-spur::after{transform:translateX(20px)}
.kb-toggle input:focus-visible + .kb-toggle-spur{outline:3px solid #2f6f73;outline-offset:2px}
.kb-setup-hinweis{margin:6px 0 0;font-size:.84rem;color:#4f5d6b;line-height:1.35}
.kb-setup-detail{margin-top:12px;padding-top:12px;border-top:1px solid #d8e7e9;display:flex;flex-direction:column;gap:11px}
.kb-setup-label{margin:0 0 6px;font-size:.8rem;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:#496166}
.kb-monster-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
.kb-m-chip{display:flex;align-items:center;gap:8px;padding:7px 9px;border-radius:11px;border:1.5px solid #d7e2e8;background:#fff;color:#1d2430;font:inherit;font-size:.85rem;font-weight:600;cursor:pointer;text-align:left;min-height:44px;transition:border-color .14s,background .14s,transform .12s}
.kb-m-chip:hover{border-color:#2f6f73;background:#f7fbfb}
.kb-m-chip.an{border-color:#2f6f73;background:#e6f4f4;color:#15474a;box-shadow:0 0 0 1px #2f6f73 inset}
.kb-m-chip svg{flex:none;display:block}
.kb-m-chip span{line-height:1.2;min-width:0;overflow:hidden;text-overflow:ellipsis}
.kb-herz-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
.kb-h-chip{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;padding:8px 10px;border-radius:11px;border:1.5px solid #d7e2e8;background:#fff;color:#1d2430;font:inherit;cursor:pointer;min-height:46px;transition:border-color .14s,background .14s}
.kb-h-chip strong{font-size:.9rem;line-height:1.2}
.kb-h-chip small{font-size:.74rem;color:#5a6776;line-height:1.2;margin-top:2px}
.kb-h-chip:hover{border-color:#2f6f73;background:#f7fbfb}
.kb-h-chip.an{border-color:#2f6f73;background:#e6f4f4;color:#15474a;box-shadow:0 0 0 1px #2f6f73 inset}
.kb-h-chip.an small{color:#295a5e}

/* ===== Vollbild- / Beamer-Ansicht ===== */
.kb-wrap{width:100%;max-width:1280px;margin:0 auto;padding:14px 18px 20px;box-sizing:border-box;color:#1d2430;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
.kb-demo-overlay{position:fixed;inset:0;z-index:9500;background:#f3f6f9;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column}
.kb-demo-overlay .kb-wrap{flex:1 0 auto;display:flex;flex-direction:column;justify-content:center;padding-bottom:92px}
.kb-kopf{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px;padding:12px 16px;background:#fff;border:1px solid #dfe6ee;border-radius:16px;box-shadow:0 2px 10px rgba(20,35,55,.04)}
.kb-kopf-links{display:flex;align-items:center;gap:12px;min-width:0;flex-wrap:wrap}
.kb-kicker{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;background:#e6f4f4;color:#1b5357;font-size:.8rem;font-weight:700;letter-spacing:.02em}
.kb-kopf-titel{margin:0;font-size:clamp(1.15rem,2vw,1.5rem);font-weight:800;color:#1b2634;line-height:1.2}
.kb-kopf-sub{font-size:.9rem;color:#556374;font-weight:600}
.kb-kopf-rechts{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.kb-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:9px 14px;min-height:42px;border-radius:11px;border:1.5px solid #cfd9e3;background:#fff;color:#1d2430;font:inherit;font-size:.9rem;font-weight:700;cursor:pointer;transition:background .14s,border-color .14s,transform .1s}
.kb-btn:hover{background:#f3f7fa;border-color:#9fb2c4}
.kb-btn:active{transform:scale(.98)}
.kb-btn:focus-visible{outline:3px solid #2f6f73;outline-offset:2px}
.kb-btn.prim{background:#2f6f73;border-color:#2f6f73;color:#fff}
.kb-btn.prim:hover{background:#255b5e;border-color:#255b5e}
.kb-btn.warm{background:#fef3c7;border-color:#f2c96b;color:#7c470b}
.kb-btn.warm:hover{background:#fde68a}

/* 2-Spalten-Beamer-Bühne */
.kb-buehne{display:grid;grid-template-columns:minmax(0,1.38fr) minmax(300px,.92fr);gap:16px;align-items:stretch}
.kb-arena{position:relative;background:#fff;border:1px solid #dfe6ee;border-radius:22px;padding:22px 24px 24px;box-shadow:0 8px 28px rgba(20,38,58,.06);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;overflow:hidden}
.kb-arena-bg{position:absolute;inset:0 0 auto 0;height:145px;opacity:.48;pointer-events:none}
.kb-monster-zone{position:relative;z-index:1;display:flex;align-items:center;justify-content:center;margin:4px 0 10px;min-height:clamp(146px,21vw,224px)}
.kb-monster-halter{position:relative;display:inline-flex;align-items:center;justify-content:center;transition:transform .2s ease}
.kb-monster-halter svg.boss-svg{width:clamp(142px,19vw,216px);height:clamp(142px,19vw,216px);display:block;filter:drop-shadow(0 10px 18px rgba(24,42,60,.12))}
.kb-monster-halter.kb-idle{animation:kbFloat 3.6s ease-in-out infinite}
.kb-monster-halter.kb-hit{animation:kbWackel .44s cubic-bezier(.36,.07,.19,.97) both}
.kb-monster-halter.kb-sieg-anim{animation:kbJubel .75s ease-out both}

.kb-treffer-pop{position:absolute;top:12%;right:-18px;z-index:4;pointer-events:none;display:inline-flex;align-items:center;gap:4px;padding:6px 12px;border-radius:999px;background:#e11d48;color:#fff;font-weight:800;font-size:1.15rem;box-shadow:0 6px 16px rgba(225,29,72,.35);animation:kbPopUp .95s ease-out forwards}
.kb-funken{position:absolute;inset:0;pointer-events:none;z-index:3}
.kb-funke{position:absolute;left:50%;top:45%;width:10px;height:10px;border-radius:50%;animation:kbFunke .72s ease-out forwards}

.kb-monster-name{position:relative;z-index:1;margin:0;font-size:clamp(1.45rem,2.6vw,2.05rem);font-weight:800;color:#182330;line-height:1.15}
.kb-monster-spruch{position:relative;z-index:1;margin:6px 0 18px;font-size:clamp(.96rem,1.35vw,1.1rem);color:#4f5e6e;max-width:46ch;line-height:1.38}

/* Lebensbalken & Herzen */
.kb-hp-box{position:relative;z-index:1;width:100%;max-width:560px;background:#f7f9fb;border:1px solid #e2e8f0;border-radius:16px;padding:14px 16px;box-sizing:border-box}
.kb-hp-oben{display:flex;align-items:baseline;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px}
.kb-hp-zahl{display:inline-flex;align-items:center;gap:8px;font-size:clamp(1.3rem,2.3vw,1.75rem);font-weight:800;color:#1b2430}
.kb-herz-ico{color:#e11d48;display:inline-block;transition:transform .18s ease}
.kb-herz-ico.puls{animation:kbHerzPuls .38s ease}
.kb-hp-prozent{font-size:.92rem;font-weight:700;color:#526171}
.kb-hp-bahn{width:100%;height:24px;border-radius:999px;background:#e5ebf1;overflow:hidden;box-shadow:inset 0 2px 4px rgba(15,23,42,.08);position:relative}
.kb-hp-fuellung{height:100%;border-radius:999px;background:linear-gradient(90deg,#e11d48 0%,#f43f5e 55%,#fb7185 100%);transition:width .42s cubic-bezier(.22,1,.36,1);min-width:0}
.kb-hp-fuellung.wenig{background:linear-gradient(90deg,#d97706 0%,#f59e0b 100%)}
.kb-hp-fuellung.kritisch{background:linear-gradient(90deg,#b91c1c 0%,#ef4444 100%)}
.kb-herzen-reihe{display:flex;align-items:center;justify-content:center;gap:5px;flex-wrap:wrap;margin-top:10px;min-height:22px}
.kb-mini-herz{font-size:1.05rem;line-height:1;color:#e11d48;transition:opacity .25s,transform .25s}
.kb-mini-herz.weg{color:#cbd5e1;transform:scale(.82)}

/* Rechte Spalte: Treffer-Feed + Team-Statistik */
.kb-seite{display:flex;flex-direction:column;gap:14px;min-width:0}
.kb-karte{background:#fff;border:1px solid #dfe6ee;border-radius:18px;padding:16px 18px;box-shadow:0 4px 16px rgba(20,38,58,.04);display:flex;flex-direction:column;min-width:0}
.kb-karte-h{margin:0 0 12px;font-size:1rem;font-weight:800;color:#1d2836;display:flex;align-items:center;justify-content:space-between;gap:8px}
.kb-karte-h small{font-size:.78rem;font-weight:600;color:#607082}
.kb-feed{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:9px;min-height:230px}
.kb-feed-leer{margin:auto 0;padding:22px 12px;text-align:center;color:#5d6b7a;font-size:.93rem;line-height:1.45;background:#f8fafc;border-radius:12px;border:1px dashed #d5dfe8}
.kb-feed-item{display:flex;align-items:center;gap:11px;padding:9px 12px;border-radius:13px;background:#f7fafc;border:1px solid #e4ecf2;animation:kbFeedIn .34s cubic-bezier(.22,1,.36,1) both}
.kb-feed-item.neu{background:#eef8f8;border-color:#b7dde0}
.kb-feed-av{flex:none;width:40px;height:40px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:#e6f4f4;color:#1d595d;font-weight:800;overflow:hidden}
.kb-feed-av svg{display:block;width:40px;height:40px}
.kb-feed-txt{min-width:0;flex:1 1 auto;font-size:.94rem;line-height:1.3;color:#1f2937}
.kb-feed-txt strong{color:#153e42;font-weight:800}
.kb-feed-badge{flex:none;padding:4px 9px;border-radius:999px;background:#ffe4e6;color:#be123c;font-size:.82rem;font-weight:800;white-space:nowrap}

.kb-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.kb-stat{background:#f7f9fb;border:1px solid #e3eaf1;border-radius:13px;padding:11px 10px;text-align:center}
.kb-stat-wert{display:block;font-size:clamp(1.25rem,2vw,1.6rem);font-weight:800;color:#1b4f53;line-height:1.15}
.kb-stat-lab{display:block;margin-top:4px;font-size:.78rem;font-weight:600;color:#5a6878}
.kb-ds-hinweis{margin:10px 0 0;font-size:.8rem;color:#5f6d7d;line-height:1.35}

/* Klassen-Sieg */
.kb-sieg-karte{position:relative;background:linear-gradient(180deg,#fffdf5 0%,#ffffff 58%);border:2px solid #f0c954;border-radius:24px;padding:20px 24px 22px;text-align:center;box-shadow:0 14px 40px rgba(217,155,30,.14);overflow:hidden}
.kb-sieg-karte .kb-monster-zone{min-height:152px;margin:2px 0 6px}
.kb-sieg-karte .kb-monster-halter svg.boss-svg{width:clamp(136px,16vw,172px);height:clamp(136px,16vw,172px)}
.kb-sieg-kicker{display:inline-flex;align-items:center;gap:6px;padding:6px 14px;border-radius:999px;background:#fef3c7;color:#92400e;font-size:.9rem;font-weight:800;margin-bottom:10px}
.kb-sieg-titel{margin:8px 0 6px;font-size:clamp(1.5rem,3vw,2.35rem);font-weight:800;color:#1b2634;line-height:1.18}
.kb-sieg-sub{margin:0 auto 14px;max-width:48ch;font-size:clamp(.95rem,1.4vw,1.1rem);color:#4c5c6d;line-height:1.38}
.kb-sieg-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;max-width:600px;margin:0 auto 16px}
.kb-sieg-stat{background:#fff;border:1.5px solid #f3dfa0;border-radius:15px;padding:14px 10px}
.kb-sieg-stat strong{display:block;font-size:clamp(1.4rem,2.4vw,1.9rem);color:#1b4f53;line-height:1.15}
.kb-sieg-stat span{display:block;margin-top:4px;font-size:.84rem;font-weight:600;color:#5a6878}
.kb-sieg-akt{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap}

/* Monster- & Herzen-Auswahl-Dialog (in Beamer & Demo) */
.kb-wahl-panel{margin-top:14px;background:#fff;border:1.5px solid #cde0e3;border-radius:18px;padding:16px 18px;box-shadow:0 8px 24px rgba(20,38,58,.08);text-align:left}
.kb-wahl-kopf{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}
.kb-wahl-kopf h3{margin:0;font-size:1.05rem;color:#182433}
.kb-wahl-mgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:12px}
.kb-wahl-hreihe{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px}
.kb-pill{padding:8px 14px;min-height:40px;border-radius:999px;border:1.5px solid #cfd9e3;background:#fff;color:#1d2430;font:inherit;font-size:.88rem;font-weight:700;cursor:pointer}
.kb-pill.an{border-color:#2f6f73;background:#2f6f73;color:#fff}

/* Demo-Setup-Ansicht */
.kb-demo-setup-wrap{max-width:680px;margin:0 auto;background:#fff;border:1px solid #dfe6ee;border-radius:20px;padding:20px 22px;box-shadow:0 8px 26px rgba(20,38,58,.06);text-align:left}
.kb-demo-setup-wrap h2{margin:0 0 6px;font-size:1.3rem;color:#182433}
.kb-demo-setup-wrap > p{margin:0 0 14px;font-size:.94rem;color:#526171;line-height:1.4}

/* Dezente Vorschau-Leiste unten (nur bei ?klassenboss_demo=1) */
.kb-demo-bar{position:fixed;left:0;right:0;bottom:0;z-index:9600;background:rgba(24,35,48,.95);backdrop-filter:blur(8px);color:#fff;padding:9px 14px calc(9px + env(safe-area-inset-bottom,0px));box-shadow:0 -4px 20px rgba(0,0,0,.18)}
.kb-demo-bar-in{max-width:1280px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.kb-demo-tag{font-size:.78rem;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:#93d5d8;white-space:nowrap}
.kb-demo-btns{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.kb-dbtn{display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:8px 12px;min-height:38px;border-radius:10px;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.11);color:#fff;font:inherit;font-size:.84rem;font-weight:700;cursor:pointer;transition:background .14s,transform .1s;white-space:nowrap}
.kb-dbtn:hover{background:rgba(255,255,255,.2)}
.kb-dbtn:active{transform:scale(.97)}
.kb-dbtn.akz{background:#2f6f73;border-color:#4ba1a6}
.kb-dbtn.akz:hover{background:#388489}
.kb-dbtn.gold{background:#b45309;border-color:#f59e0b}
.kb-dbtn.gold:hover{background:#c9610e}

/* Konfetti */
.kb-konfetti{position:fixed;inset:0;pointer-events:none;z-index:9700;overflow:hidden}
.kb-konfetti i{position:absolute;top:-14px;width:10px;height:14px;border-radius:2px;opacity:.92;animation:kbFall 2.8s linear forwards}

@keyframes kbFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes kbWackel{0%{transform:scale(1) rotate(0)}20%{transform:scale(.92) rotate(-7deg)}45%{transform:scale(1.06) rotate(6deg)}70%{transform:scale(.96) rotate(-3deg)}100%{transform:scale(1) rotate(0)}}
@keyframes kbJubel{0%{transform:scale(.85)}45%{transform:scale(1.08)}75%{transform:scale(.97)}100%{transform:scale(1)}}
@keyframes kbPopUp{0%{opacity:0;transform:translateY(10px) scale(.8)}18%{opacity:1;transform:translateY(-8px) scale(1.06)}100%{opacity:0;transform:translateY(-44px) scale(.95)}}
@keyframes kbFunke{0%{opacity:1;transform:translate(0,0) scale(1)}100%{opacity:0;transform:translate(var(--fx),var(--fy)) scale(.2)}}
@keyframes kbHerzPuls{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}
@keyframes kbFeedIn{0%{opacity:0;transform:translateY(-8px)}100%{opacity:1;transform:translateY(0)}}
@keyframes kbFall{0%{transform:translate3d(0,0,0) rotate(0)}100%{transform:translate3d(var(--dx),105vh,0) rotate(var(--rot))}}

@media (max-width: 900px){
  .kb-buehne{grid-template-columns:1fr}
  .kb-feed{min-height:0}
  .kb-wahl-mgrid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width: 560px){
  .kb-wrap{padding:8px 10px 14px}
  .kb-demo-overlay .kb-wrap{justify-content:flex-start;padding-bottom:102px}
  .kb-kopf{padding:8px 11px;border-radius:13px;margin-bottom:9px;gap:6px}
  .kb-kopf-sub{font-size:.8rem}
  .kb-kopf-rechts{display:flex;width:100%;gap:6px;flex-wrap:wrap}.kb-kopf-rechts .kb-btn{min-height:36px;padding:6px 10px;font-size:.8rem}
  .kb-arena{padding:12px 12px 14px;border-radius:16px}
  .kb-monster-zone{min-height:118px;margin:0 0 6px}
  .kb-monster-halter svg.boss-svg{width:118px;height:118px}
  .kb-monster-name{font-size:1.3rem}
  .kb-monster-spruch{font-size:.88rem;margin:4px 0 10px}
  .kb-hp-box{padding:10px 12px}
  .kb-hp-oben{margin-bottom:7px}
  .kb-hp-zahl{font-size:1.15rem}
  .kb-hp-bahn{height:18px}
  .kb-herzen-reihe{margin-top:7px}
  .kb-stats,.kb-sieg-stats{gap:7px}
  .kb-stat{padding:9px 6px}
  .kb-monster-grid,.kb-herz-grid,.kb-wahl-mgrid{grid-template-columns:1fr 1fr}
  .kb-demo-bar{padding:7px 8px calc(7px + env(safe-area-inset-bottom,0px))}
  .kb-demo-tag{display:none}
  .kb-demo-btns{width:100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}
  .kb-dbtn{padding:6px 6px;font-size:.75rem;min-height:34px;border-radius:8px}
  #kb-demo-hit1{grid-column:span 2}
}
@media (prefers-reduced-motion: reduce){
  .kb-monster-halter.kb-idle,.kb-monster-halter.kb-hit,.kb-monster-halter.kb-sieg-anim,.kb-treffer-pop,.kb-funke,.kb-feed-item,.kb-konfetti i{animation:none!important}
  .kb-hp-fuellung{transition:none!important}
}

/* ===== Wiederverwendbare Boss-Auswahl (HÜ, Im eigenen Tempo, LZK) ===== */
.bp-wrap{display:flex;flex-direction:column;gap:14px;text-align:left}
.bp-block-label{margin:0 0 7px;font-size:.8rem;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:#496166}
.bp-boss-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px}
.bp-boss-card{display:flex;align-items:flex-start;gap:10px;padding:10px 11px;border-radius:12px;border:1.5px solid #d7e2e8;background:#fff;color:#1d2430;font:inherit;cursor:pointer;text-align:left;min-height:64px;transition:border-color .14s,background .14s,box-shadow .14s}
.bp-boss-card:hover{border-color:#2f6f73;background:#f7fbfb}
.bp-boss-card.an{border-color:#2f6f73;background:#e6f4f4;box-shadow:0 0 0 1px #2f6f73 inset}
.bp-boss-card.eigen{border-style:dashed;border-color:#6aa0de}
.bp-boss-card.eigen.an{border-style:solid;border-color:#1e5ba8;background:#e7f1ff;box-shadow:0 0 0 1px #1e5ba8 inset}
.bp-boss-card svg{flex:none;display:block;margin-top:1px}
.bp-boss-txt{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}
.bp-boss-name{font-weight:800;font-size:.92rem;line-height:1.2;color:#163136}
.bp-boss-card.eigen.an .bp-boss-name{color:#163f78}
.bp-boss-etappe{font-size:.76rem;font-weight:700;color:#2f6f73;line-height:1.2}
.bp-boss-card.eigen .bp-boss-etappe{color:#1e5ba8}
.bp-boss-themen{font-size:.76rem;color:#4f5d6b;line-height:1.3;margin-top:2px}
.bp-eigen-box{padding:12px;border-radius:12px;background:#f5f9ff;border:1.5px solid #bdd6f5;display:flex;flex-direction:column;gap:10px}
.bp-eigen-kopf{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.bp-eigen-kopf strong{font-size:.9rem;color:#163f78}
.bp-eigen-zahl{font-size:.8rem;font-weight:700;padding:3px 9px;border-radius:999px;background:#dbeafe;color:#1e40af}
.bp-et-grp{background:#fff;border:1px solid #dbe6f4;border-radius:10px;padding:9px 10px}
.bp-et-kopf{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;flex-wrap:wrap}
.bp-et-titel{font-size:.82rem;font-weight:800;color:#1b3b40}
.bp-et-alle{border:1px solid #c7d6e6;background:#f4f8fc;color:#1e40af;border-radius:8px;padding:3px 8px;font:inherit;font-size:.75rem;font-weight:700;cursor:pointer;min-height:28px}
.bp-et-alle:hover{background:#e7f1ff;border-color:#1e5ba8}
.bp-themen-chips{display:flex;flex-wrap:wrap;gap:6px}
.bp-t-chip{display:inline-flex;align-items:center;gap:5px;padding:5px 9px;border-radius:9px;border:1.5px solid #d5e0ea;background:#fff;font-size:.8rem;font-weight:600;color:#1d2430;cursor:pointer;min-height:34px;line-height:1.2}
.bp-t-chip:has(input:checked){border-color:#1e5ba8;background:#e7f1ff;color:#163f78}
.bp-t-chip input{margin:0;accent-color:#1e5ba8}
.bp-stufen-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}
.bp-s-chip{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:8px 8px;border-radius:11px;border:1.5px solid #d7e2e8;background:#fff;color:#1d2430;font:inherit;font-size:.84rem;font-weight:700;cursor:pointer;min-height:44px;text-align:center;line-height:1.2;transition:border-color .14s,background .14s}
.bp-s-chip:hover{border-color:#2f6f73;background:#f7fbfb}
.bp-s-chip.an{border-color:#2f6f73;background:#e6f4f4;color:#15474a;box-shadow:0 0 0 1px #2f6f73 inset}
.bp-hinweis{margin:5px 0 0;font-size:.8rem;color:#4f5d6b;line-height:1.35}
.bp-belege-grid{display:flex;flex-wrap:wrap;gap:7px}
.bp-b-chip{padding:7px 12px;border-radius:10px;border:1.5px solid #d7e2e8;background:#fff;color:#1d2430;font:inherit;font-size:.84rem;font-weight:700;cursor:pointer;min-height:40px}
.bp-b-chip:hover{border-color:#2f6f73;background:#f7fbfb}
.bp-b-chip.an{border-color:#2f6f73;background:#e6f4f4;color:#15474a;box-shadow:0 0 0 1px #2f6f73 inset}
.kb-stufe-pill{display:inline-flex;align-items:center;gap:5px;padding:3px 10px;border-radius:999px;background:#e6f4f4;color:#15474a;font-size:.78rem;font-weight:700;margin-left:6px;vertical-align:middle}
.kb-themen-sub{margin:4px 0 0;font-size:.86rem;color:#48606d;max-width:48ch;text-align:center}
.kb-setup-box .bp-boss-grid{grid-template-columns:1fr}
.kb-setup-box .bp-stufen-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
@media (max-width: 640px){
  .bp-boss-grid{grid-template-columns:1fr}
  .bp-stufen-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
`;

  function cssEinbauen() {
    if (document.getElementById("kb-style")) return;
    const st = document.createElement("style");
    st.id = "kb-style";
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function monsterListe() {
    if (window.BT_BOSS && Array.isArray(window.BT_BOSS.ALLE_BOSSE) && window.BT_BOSS.ALLE_BOSSE.length) {
      return window.BT_BOSS.ALLE_BOSSE.map(e => e.monster);
    }
    if (window.BT_BOSS && Array.isArray(window.BT_BOSS.ETAPPEN) && window.BT_BOSS.ETAPPEN.length) {
      return window.BT_BOSS.ETAPPEN.map(e => e.monster);
    }
    return [
      { id: "beleg-kobold", name: "Beleg-Kobold", bg: "#dff5ea", ring: "#7fd3ab", farbe: "#1f7a56" },
      { id: "rabatt-rabe", name: "Rabatt-Rabe", bg: "#e6ecff", ring: "#9db4f5", farbe: "#354b8c" },
      { id: "karten-krake", name: "Karten-Krake", bg: "#dff4fb", ring: "#7ccae3", farbe: "#166f8a" },
      { id: "skonto-drache", name: "Skonto-Drache", bg: "#ffece1", ring: "#f5a578", farbe: "#b5471c" },
      { id: "kassa-golem", name: "Kassa-Golem", bg: "#edf0f5", ring: "#a8b4c4", farbe: "#465568" },
      { id: "bilanz-boss", name: "Bilanz-Boss", bg: "#efe8ff", ring: "#b79cf2", farbe: "#533b8f" }
    ];
  }

  const MONSTER_GRAM = {
    "beleg-kobold": { dat: "dem Beleg-Kobold", akk: "den Beleg-Kobold" },
    "rabatt-rabe": { dat: "dem Rabatt-Raben", akk: "den Rabatt-Raben" },
    "karten-krake": { dat: "der Karten-Krake", akk: "die Karten-Krake" },
    "skonto-drache": { dat: "dem Skonto-Drachen", akk: "den Skonto-Drachen" },
    "kassa-golem": { dat: "dem Kassa-Golem", akk: "den Kassa-Golem" },
    "bilanz-boss": { dat: "dem Bilanz-Boss", akk: "den Bilanz-Boss" },
    "eigen-chamaeleon": { dat: "dem Beleg-Chamäleon", akk: "das Beleg-Chamäleon" }
  };
  function monsterDativ(m) { if (m.neutralName) return (m.artikel === "Die" ? "der " : "dem ") + m.name; return (MONSTER_GRAM[m.id] && MONSTER_GRAM[m.id].dat) || ("dem " + m.name); }
  function monsterAkk(m) { if (m.neutralName) return (m.artikel === "Die" ? "die " : "den ") + m.name; return (MONSTER_GRAM[m.id] && MONSTER_GRAM[m.id].akk) || ("den " + m.name); }

  function monsterNachId(id) {
    const l = monsterListe();
    return l.find(m => m.id === id) || l[3] || l[0];
  }

  function monsterSvg(id, groesse, besiegt) {
    if (window.BT_BOSS && typeof window.BT_BOSS.svg === "function") {
      return window.BT_BOSS.svg(id, groesse || 180, !!besiegt);
    }
    const m = monsterNachId(id);
    const sz = groesse || 180;
    return '<svg class="boss-svg" viewBox="0 0 64 64" width="' + sz + '" height="' + sz + '" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="' + m.bg + '" stroke="' + m.ring + '" stroke-width="2"/></svg>';
  }

  function avatarListe() {
    if (window.BT_AVATARE && Array.isArray(window.BT_AVATARE.LISTE) && window.BT_AVATARE.LISTE.length) {
      return window.BT_AVATARE.LISTE;
    }
    return [
      { id: "flinker-fuchs", name: "Flinker Fuchs" },
      { id: "wacher-falke", name: "Wacher Falke" },
      { id: "schlauer-biber", name: "Schlauer Biber" },
      { id: "mutiger-luchs", name: "Mutiger Luchs" }
    ];
  }

  function avatarSvg(id, groesse) {
    if (id && window.BT_AVATARE && typeof window.BT_AVATARE.svg === "function") {
      return window.BT_AVATARE.svg(id, groesse || 40);
    }
    return '<svg viewBox="0 0 40 40" width="' + (groesse || 40) + '" height="' + (groesse || 40) + '" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#e6f4f4"/><path d="M13 21l5 5 10-11" fill="none" stroke="#1f6f73" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  function avatarName(id) {
    if (!id) return "";
    if (window.BT_AVATARE && typeof window.BT_AVATARE.name === "function") return window.BT_AVATARE.name(id);
    const a = avatarListe().find(x => x.id === id);
    return a ? a.name : id;
  }

  function zeitText(ms) {
    const sek = Math.max(0, Math.floor((ms || 0) / 1000));
    const m = Math.floor(sek / 60);
    const s = sek % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function konfettiWerfen() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const alt = document.getElementById("kb-konfetti");
    if (alt) alt.remove();
    const box = document.createElement("div");
    box.id = "kb-konfetti";
    box.className = "kb-konfetti";
    const farben = ["#2f6f73", "#eab308", "#e11d48", "#2563eb", "#16a34a", "#f97316"];
    for (let i = 0; i < 85; i++) {
      const p = document.createElement("i");
      p.style.left = (Math.random() * 100) + "%";
      p.style.background = farben[i % farben.length];
      p.style.animationDelay = (Math.random() * 0.55) + "s";
      p.style.animationDuration = (2.1 + Math.random() * 1.3) + "s";
      p.style.setProperty("--dx", Math.round(Math.random() * 200 - 100) + "px");
      p.style.setProperty("--rot", Math.round(Math.random() * 720 - 360) + "deg");
      if (i % 3 === 0) p.style.borderRadius = "50%";
      box.appendChild(p);
    }
    document.body.appendChild(box);
    setTimeout(() => { if (box.parentNode) box.remove(); }, 4100);
  }

  /* ---------- Gemeinsamer Zustand (getrennt nach Modus: tempo / lzk) ---------- */
  function neuerSetupZustand() {
    return {
      aktiv: false,
      bossId: "etappe-4",
      monsterId: "skonto-drache",
      stufe: "selbst",
      herzenModus: "auto",
      eigeneThemen: ["qs-01", "qs-03", "qs-17", "qs-18"]
    };
  }
  const setups = {
    tempo: neuerSetupZustand(),
    lzk: neuerSetupZustand()
  };
  const setup = setups.tempo;

  function setupFuer(modus) { return modus === "lzk" ? setups.lzk : setups.tempo; }

  function bossObjekt(bossIdOderMonsterId) {
    if (window.BT_BOSS && typeof window.BT_BOSS.nachId === "function") {
      return window.BT_BOSS.nachId(bossIdOderMonsterId) || window.BT_BOSS.ETAPPEN[0];
    }
    return null;
  }

  function bossIdVonMonster(mId) {
    const l = (window.BT_BOSS && Array.isArray(window.BT_BOSS.ALLE_BOSSE)) ? window.BT_BOSS.ALLE_BOSSE : [];
    const b = l.find(x => x && x.monster && x.monster.id === mId);
    return b ? b.id : "";
  }
  function monsterIdVonBoss(bossId) {
    const b = bossObjekt(bossId);
    return (b && b.monster && b.monster.id) || bossId || "skonto-drache";
  }

  function stufeLabel(stufe) {
    if (stufe === "leicht") return "Leicht (fix)";
    if (stufe === "mittel") return "Mittel (fix)";
    if (stufe === "schwer") return "Schwer (fix)";
    return "Schüler wählen selbst";
  }

  const THEMEN_NAMEN = {
    "qs-01":"Wareneinkauf","qs-02":"Rücksendung Einkauf","qs-03":"Warenverkauf","qs-04":"Rücksendung Verkauf",
    "qs-05":"Privatentnahme Waren","qs-06":"Bezugskosten","qs-07":"Ausgangsfrachten","qs-08":"Paketgebühren",
    "qs-09":"Sofortrabatt","qs-10":"Lieferantenrabatt","qs-11":"Kunden-Nachlässe","qs-12":"Zahlung Lieferant",
    "qs-13":"Zahlung Kunde","qs-14":"Kartenzahlung Kunden","qs-15":"Kartengutschrift","qs-16":"Firmenkarte",
    "qs-17":"Lieferantenskonto","qs-18":"Kundenskonto","qs-19":"Mahnspesen","qs-20":"Verzugszinsen",
    "qs-22":"Bareinzahlung","qs-23":"Barbehebung","qs-24":"Habenzinsen","qs-25":"Bankaufwand",
    "qs-26":"Betriebssteuern","qs-27":"Privatsteuern","qs-28":"USt-Zahllast","qs-29":"Grundstückkauf",
    "qs-30":"Pkw-Kosten","qs-31":"Lkw-Kosten","qs-32":"Lkw-Kauf","qs-33":"Materialverbrauch","qs-34":"Bestandsveränderung","qs-35":"Abschreibung","qs-36":"Zusammengesetzte Buchungssätze"
  };
  function themenTitelMap() {
    const m = Object.assign(Object.create(null), THEMEN_NAMEN);
    if (Array.isArray(window.BT_THEMEN)) window.BT_THEMEN.forEach(t => { m[t.id] = t.titel; });
    if (typeof QS_KACHELN !== "undefined" && Array.isArray(QS_KACHELN)) QS_KACHELN.forEach(t => { m[t.id] = t.titel; });
    return m;
  }

  function aktuelleThemen(modus) {
    const st = setupFuer(modus);
    if (Array.isArray(st.lwThemen)) return st.lwThemen.slice();   /* 22.12.2026: Boss aus dem Lernweg, Themen von der Lehrkraft angepasst */
    if (st.bossId === "eigen" || st.monsterId === "eigen-chamaeleon") {
      return (st.eigeneThemen && st.eigeneThemen.length) ? st.eigeneThemen.slice() : ["qs-01", "qs-03"];
    }
    const b = bossObjekt(st.bossId || st.monsterId);
    return (b && Array.isArray(b.themen)) ? b.themen.slice() : [];
  }

  function themenZusammenfassung(themenIds) {
    const map = themenTitelMap();
    const namen = (themenIds || []).map(id => map[id] || id);
    if (!namen.length) return "";
    if (namen.length <= 4) return namen.join(", ");
    return namen.slice(0, 3).join(", ") + " +" + (namen.length - 3) + " weitere";
  }

  /* ---------- Wiederverwendbare Boss-Auswahl (HÜ-Solo, Tempo, LZK) ---------- */
  function pickerHtml(cfg, opts) {
    opts = opts || {};
    const art = opts.art || "klasse";
    const prefix = opts.prefix || "bp";
    const bosse = (window.BT_BOSS && Array.isArray(window.BT_BOSS.ALLE_BOSSE)) ? window.BT_BOSS.ALLE_BOSSE : [];
    const gewBossId = cfg.bossId || "etappe-1";
    const gewStufe = cfg.stufe || "selbst";
    const eigene = Array.isArray(cfg.eigeneThemen) ? cfg.eigeneThemen : [];
    const map = themenTitelMap();

    const bossCards = bosse.map(b => {
      const an = gewBossId === b.id || cfg.monsterId === b.monster.id;
      const isEigen = !!b.eigen;
      const kurz = isEigen
        ? (eigene.length ? ("Gewählt: " + themenZusammenfassung(eigene)) : "Geschäftsfalltypen frei wählen")
        : (b.themenKurz || (window.BT_BOSS && window.BT_BOSS.themenKurzText(b)) || "");
      const etLabel = isEigen ? "Eigener Boss · frei wählbar" : ("Etappe " + b.nr + " · " + b.titel);
      return '<button type="button" class="bp-boss-card' + (isEigen ? ' eigen' : '') + (an ? ' an' : '') + '" data-bp-boss="' + esc(b.id) + '" aria-pressed="' + (an ? 'true' : 'false') + '">'
        + monsterSvg(b.monster.id, 40, false)
        + '<span class="bp-boss-txt">'
        + '<span class="bp-boss-name">' + esc(isEigen ? "Eigener Boss (" + b.monster.name + ")" : b.monster.name) + '</span>'
        + '<span class="bp-boss-etappe">' + esc(etLabel) + '</span>'
        + '<span class="bp-boss-themen">' + esc(kurz) + '</span>'
        + '</span></button>';
    }).join("");

    let eigenHtml = "";
    if (gewBossId === "eigen" && window.BT_BOSS && Array.isArray(window.BT_BOSS.ETAPPEN)) {
      const gruppen = window.BT_BOSS.ETAPPEN.map(et => {
        const alleAn = et.themen.every(id => eigene.indexOf(id) >= 0);
        const chips = et.themen.map(id => {
          const chk = eigene.indexOf(id) >= 0;
          return '<label class="bp-t-chip"><input type="checkbox" data-bp-thema="' + esc(id) + '"' + (chk ? ' checked' : '') + '><span>' + esc(map[id] || id) + '</span></label>';
        }).join("");
        return '<div class="bp-et-grp">'
          + '<div class="bp-et-kopf"><span class="bp-et-titel">Etappe ' + et.nr + ': ' + esc(et.titel) + '</span>'
          + '<button type="button" class="bp-et-alle" data-bp-et-toggle="' + esc(et.id) + '">' + (alleAn ? 'Etappe abwählen' : 'Alle wählen') + '</button></div>'
          + '<div class="bp-themen-chips">' + chips + '</div></div>';
      }).join("");
      eigenHtml = '<div class="bp-eigen-box" data-bp-eigen-box>'
        + '<div class="bp-eigen-kopf"><strong>Geschäftsfalltypen für deinen eigenen Boss</strong>'
        + '<span class="bp-eigen-zahl" data-bp-eigen-zahl>' + eigene.length + ' ' + (eigene.length === 1 ? 'Thema' : 'Themen') + ' gewählt</span></div>'
        + gruppen
        + '</div>';
    }

    const stufenOpt = (window.BT_BOSS && window.BT_BOSS.STUFEN_OPTIONEN) || [
      { id: "leicht", label: "Leicht" },
      { id: "mittel", label: "Mittel" },
      { id: "schwer", label: "Schwer" },
      { id: "selbst", label: "Schüler wählen selbst" }
    ];
    const stufenChips = stufenOpt.map(s => {
      const an = gewStufe === s.id;
      return '<button type="button" class="bp-s-chip' + (an ? ' an' : '') + '" data-bp-stufe="' + esc(s.id) + '" aria-pressed="' + (an ? 'true' : 'false') + '">' + esc(s.label) + '</button>';
    }).join("");
    const stufeHinweis = gewStufe === "selbst"
      ? (art === "solo"
          ? "Schülerinnen und Schüler wählen vor dem Kampf selbst zwischen Leicht, Mittel und Schwer."
          : "Schülerinnen und Schüler wählen die Schwierigkeit selbst am eigenen Gerät (am Beamer angezeigt).")
      : (art === "solo"
          ? ("Fix vorgegeben: Alle spielen diesen Boss-Kampf auf Stufe „" + esc(stufeLabel(gewStufe).replace(" (fix)", "")) + "“.")
          : ("Vorgabe „" + esc(stufeLabel(gewStufe).replace(" (fix)", "")) + "“ wird am Beamer angezeigt und beim Start der Stunde mitgegeben."));

    let umfangHtml = "";
    if (art === "solo") {
      const gewN = cfg.belege || 0;
      const bObj = bossObjekt(gewBossId);
      const stdN = (bObj && bObj.belege) || 4;
      const bOpts = [
        { v: 0, label: "Standard (" + stdN + " Belege)" },
        { v: 4, label: "4 Belege" },
        { v: 5, label: "5 Belege" },
        { v: 6, label: "6 Belege" }
      ];
      umfangHtml = '<div><p class="bp-block-label">Anzahl der Belege (Boss-Herzen)</p><div class="bp-belege-grid">'
        + bOpts.map(o => '<button type="button" class="bp-b-chip' + (gewN === o.v ? ' an' : '') + '" data-bp-belege="' + o.v + '" aria-pressed="' + (gewN === o.v ? 'true' : 'false') + '">' + esc(o.label) + '</button>').join("")
        + '</div></div>';
    } else {
      const hOpts = opts.demo
        ? [
            { id: "15", label: "15 ♥", sub: "Schnelltest" },
            { id: "30", label: "30 ♥", sub: "Kurze Runde" },
            { id: "60", label: "60 ♥", sub: "Ganze Klasse" },
            { id: "90", label: "90 ♥", sub: "Große Challenge" }
          ]
        : HERZ_OPTIONEN;
      umfangHtml = '<div><p class="bp-block-label">Ziel-Herzen am Beamer</p><div class="kb-herz-grid">'
        + hOpts.map(h => {
            const an = String(cfg.herzenModus) === String(h.id);
            return '<button type="button" class="kb-h-chip' + (an ? ' an' : '') + '" data-bp-herzen="' + esc(h.id) + '" aria-pressed="' + (an ? 'true' : 'false') + '"><strong>' + esc(h.label) + '</strong><small>' + esc(h.sub) + '</small></button>';
          }).join("")
        + '</div></div>';
    }

    return '<div class="bp-wrap" data-bp-root="' + esc(prefix) + '">'
      + '<div><p class="bp-block-label">Boss wählen (inkl. Themen-Überblick)</p><div class="bp-boss-grid">' + bossCards + '</div></div>'
      + eigenHtml
      + '<div><p class="bp-block-label">Schwierigkeitsgrad</p><div class="bp-stufen-grid">' + stufenChips + '</div><p class="bp-hinweis">' + stufeHinweis + '</p></div>'
      + umfangHtml
      + '</div>';
  }

  function pickerBinden(container, cfg, opts) {
    if (!container) return;
    cssEinbauen();
    opts = opts || {};
    const neu = () => { if (typeof opts.onChange === "function") opts.onChange(cfg); };
    container.querySelectorAll("[data-bp-boss]").forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute("data-bp-boss");
        cfg.bossId = id;
        cfg.monsterId = monsterIdVonBoss(id);
        neu();
      };
    });
    container.querySelectorAll("[data-bp-thema]").forEach(inp => {
      inp.onchange = () => {
        const tid = inp.getAttribute("data-bp-thema");
        if (!Array.isArray(cfg.eigeneThemen)) cfg.eigeneThemen = [];
        const idx = cfg.eigeneThemen.indexOf(tid);
        if (inp.checked && idx < 0) cfg.eigeneThemen.push(tid);
        else if (!inp.checked && idx >= 0) cfg.eigeneThemen.splice(idx, 1);
        const z = container.querySelector("[data-bp-eigen-zahl]");
        if (z) z.textContent = cfg.eigeneThemen.length + " " + (cfg.eigeneThemen.length === 1 ? "Thema" : "Themen") + " gewählt";
        neu();
      };
    });
    container.querySelectorAll("[data-bp-et-toggle]").forEach(btn => {
      btn.onclick = () => {
        const etId = btn.getAttribute("data-bp-et-toggle");
        const et = window.BT_BOSS && window.BT_BOSS.nachId(etId);
        if (!et) return;
        if (!Array.isArray(cfg.eigeneThemen)) cfg.eigeneThemen = [];
        const alleAn = et.themen.every(id => cfg.eigeneThemen.indexOf(id) >= 0);
        if (alleAn) cfg.eigeneThemen = cfg.eigeneThemen.filter(id => et.themen.indexOf(id) < 0);
        else et.themen.forEach(id => { if (cfg.eigeneThemen.indexOf(id) < 0) cfg.eigeneThemen.push(id); });
        neu();
      };
    });
    container.querySelectorAll("[data-bp-stufe]").forEach(btn => {
      btn.onclick = () => { cfg.stufe = btn.getAttribute("data-bp-stufe") || "selbst"; neu(); };
    });
    container.querySelectorAll("[data-bp-belege]").forEach(btn => {
      btn.onclick = () => { cfg.belege = parseInt(btn.getAttribute("data-bp-belege"), 10) || 0; neu(); };
    });
    container.querySelectorAll("[data-bp-herzen]").forEach(btn => {
      btn.onclick = () => { cfg.herzenModus = btn.getAttribute("data-bp-herzen") || "auto"; neu(); };
    });
  }

  function berechneZielHerzen(modus, dabei) {
    if (modus === "auto") return Math.max(15, (dabei || 0) * 3);
    const n = parseInt(modus, 10);
    return isFinite(n) && n >= 5 ? n : 30;
  }

  function neueRunde(opts) {
    opts = opts || {};
    const modus = opts.herzenModus || setup.herzenModus || "30";
    const dabei = opts.dabei || 0;
    const ziel = berechneZielHerzen(modus, dabei);
    return {
      demo: !!opts.demo,
      modus: opts.modus || "tempo",
      bossId: opts.bossId || "etappe-4",
      monsterId: opts.monsterId || setup.monsterId || "skonto-drache",
      stufe: opts.stufe || "selbst",
      eigeneThemen: Array.isArray(opts.eigeneThemen) ? opts.eigeneThemen.slice() : [],
      herzenModus: modus,
      zielHerzen: ziel,
      restHerzen: ziel,
      trefferGesamt: 0,
      dabei: dabei,
      beteiligte: new Set(),
      feed: [], // { uid, avatarId, name, satz, neu }
      startMs: Date.now(),
      siegMs: 0,
      besiegt: false,
      wahlOffen: false,
      setupOffen: false,
      // Live-Delta-Tracking
      liveSummeBasis: null,
      liveAvatarStand: Object.create(null),
      liveAvatarInitialisiert: false,
      liveAvLetzterAbruf: 0,
      liveKlasseId: 0,
      // Treffer-Queue für geschmeidige Wellen
      queue: [],
      queueTimer: 0,
      uidSeq: 1
    };
  }

  let liveRunde = null;
  let liveAnsicht = "boss"; // "boss" | "uebersicht"
  let demoRunde = null;
  let uhrTimer = 0;

  /* ---------- Setup-Karte (für „Im eigenen Tempo“ & Demo-Setup) ---------- */
  function setupHtml(opts) {
    opts = opts || {};
    const modus = opts.modus === "lzk" ? "lzk" : "tempo";
    const st = setupFuer(modus);
    const aktiv = opts.immerOffen ? true : st.aktiv;
    const mId = monsterIdVonBoss(st.bossId || st.monsterId);
    const modusHinweis = modus === "lzk"
      ? "Gemeinsam in der Lernzielkontrolle: Jeder richtige Beleg zieht dem Boss vorne am Beamer 1 Herz ab – ohne Namen, nur als Team."
      : "Jeder richtige Beleg in der Klasse zieht dem Monster vorne am Beamer 1 Herz ab – ohne Namen, nur als Team.";
    return '<div class="kb-setup-box" id="kb-setup-box" data-kb-modus="' + esc(modus) + '">'
      + '<div class="kb-setup-kopf">'
      + '<span class="kb-setup-titel">' + monsterSvg(mId, 28, false) + '<span>Gemeinsamer Klassen-Boss am Beamer</span></span>'
      + (opts.immerOffen ? '' : '<label class="kb-toggle"><input type="checkbox" id="kb-setup-toggle"' + (aktiv ? ' checked' : '') + ' aria-label="Gemeinsamer Klassen-Boss am Beamer"><span class="kb-toggle-spur" aria-hidden="true"></span></label>')
      + '</div>'
      + '<p class="kb-setup-hinweis">' + esc(modusHinweis) + '</p>'
      + '<div class="kb-setup-detail" id="kb-setup-detail"' + (aktiv ? '' : ' hidden') + '>'
      + pickerHtml(st, { art: "klasse", demo: !!opts.demo, prefix: "kb-" + modus })
      + '</div></div>';
  }

  function setupBinden(root, onChangeOrOpts) {
    if (!root) return;
    cssEinbauen();
    const opts = typeof onChangeOrOpts === "function" ? { onChange: onChangeOrOpts } : (onChangeOrOpts || {});
    const box = root.querySelector("#kb-setup-box");
    if (!box) return;
    const modus = opts.modus || box.getAttribute("data-kb-modus") || "tempo";
    const st = setupFuer(modus);
    const rerender = () => {
      const parent = box.parentNode;
      if (!parent) return;
      const tmp = document.createElement("div");
      tmp.innerHTML = setupHtml({ modus, demo: !!opts.demo, immerOffen: !!opts.immerOffen });
      const neuBox = tmp.firstElementChild;
      parent.replaceChild(neuBox, box);
      setupBinden(parent, opts);
      if (typeof opts.onChange === "function") opts.onChange(st);
    };
    const toggle = box.querySelector("#kb-setup-toggle");
    if (toggle) {
      toggle.onchange = () => { st.aktiv = !!toggle.checked; rerender(); };
    }
    const detail = box.querySelector("#kb-setup-detail");
    if (detail) {
      pickerBinden(detail, st, { art: "klasse", demo: !!opts.demo, onChange: () => rerender() });
    }
  }

  function trefferEinreihen(runde, eintraege, renderFn, containerEl) {
    if (!runde || runde.besiegt || !eintraege.length) return;
    // Bei sehr großen Wellen (> 8 gleichzeitig) sauber bündeln, damit nichts flackert
    if (eintraege.length > 8) {
      const vorab = eintraege.slice(0, eintraege.length - 5);
      vorab.forEach(t => trefferSofortAnwenden(runde, t, false));
      eintraege = eintraege.slice(-5);
    }
    eintraege.forEach(t => runde.queue.push(t));
    if (!runde.queueTimer) {
      const abarbeiten = () => {
        if (!runde.queue.length || runde.besiegt) {
          runde.queueTimer = 0;
          return;
        }
        const naechster = runde.queue.shift();
        const wurdeSieg = trefferSofortAnwenden(runde, naechster, true);
        if (renderFn) renderFn();
        if (!wurdeSieg && containerEl) {
          trefferEffektSpielen(containerEl);
        }
        if (wurdeSieg) {
          runde.queue.length = 0;
          runde.queueTimer = 0;
          konfettiWerfen();
          return;
        }
        if (runde.queue.length) {
          runde.queueTimer = setTimeout(abarbeiten, 260);
        } else {
          runde.queueTimer = 0;
        }
      };
      abarbeiten();
    }
  }

  function trefferSofortAnwenden(runde, t, markiereNeu) {
    if (runde.besiegt) return false;
    runde.trefferGesamt += 1;
    runde.restHerzen = Math.max(0, runde.restHerzen - 1);
    if (t.avatarId) runde.beteiligte.add(t.avatarId);
    const satz = t.satz || TREFFER_SAETZE[(runde.trefferGesamt - 1) % TREFFER_SAETZE.length];
    runde.feed.forEach(f => { f.neu = false; });
    runde.feed.unshift({
      uid: runde.uidSeq++,
      avatarId: t.avatarId || "",
      name: t.name || (t.avatarId ? avatarName(t.avatarId) : ""),
      satz: satz,
      neu: !!markiereNeu
    });
    if (runde.feed.length > 4) runde.feed.length = 4;
    if (runde.restHerzen <= 0) {
      runde.besiegt = true;
      runde.siegMs = Date.now();
      return true;
    }
    return false;
  }

  function trefferEffektSpielen(root) {
    if (!root) return;
    const halter = root.querySelector(".kb-monster-halter");
    if (halter) {
      halter.classList.remove("kb-hit", "kb-idle");
      void halter.offsetWidth;
      halter.classList.add("kb-hit");
      setTimeout(() => {
        if (halter.isConnected) {
          halter.classList.remove("kb-hit");
          halter.classList.add("kb-idle");
        }
      }, 480);

      const zone = root.querySelector(".kb-monster-zone");
      if (zone) {
        const pop = document.createElement("span");
        pop.className = "kb-treffer-pop";
        pop.textContent = "−1 ♥";
        zone.appendChild(pop);
        setTimeout(() => { if (pop.parentNode) pop.remove(); }, 980);

        const funken = document.createElement("div");
        funken.className = "kb-funken";
        const farben = ["#eab308", "#e11d48", "#2f6f73", "#f97316"];
        const ziele = [[-54, -46], [56, -42], [-48, 34], [52, 30]];
        ziele.forEach((pt, idx) => {
          const f = document.createElement("span");
          f.className = "kb-funke";
          f.style.background = farben[idx % farben.length];
          f.style.setProperty("--fx", pt[0] + "px");
          f.style.setProperty("--fy", pt[1] + "px");
          funken.appendChild(f);
        });
        zone.appendChild(funken);
        setTimeout(() => { if (funken.parentNode) funken.remove(); }, 760);
      }
    }
    const herzIco = root.querySelector(".kb-herz-ico");
    if (herzIco) {
      herzIco.classList.remove("puls");
      void herzIco.offsetWidth;
      herzIco.classList.add("puls");
    }
  }

  /* ---------- Render der Beamer-Ansicht ---------- */
  function herzenReiheHtml(rest, ziel) {
    const slots = Math.min(10, Math.max(5, ziel <= 10 ? ziel : 10));
    const voll = ziel > 0 ? Math.ceil((rest / ziel) * slots) : 0;
    let out = "";
    for (let i = 0; i < slots; i++) {
      out += '<span class="kb-mini-herz' + (i < voll ? '' : ' weg') + '" aria-hidden="true">♥</span>';
    }
    return out;
  }

  function wahlPanelHtml(runde) {
    if (!runde.wahlOffen) return "";
    const mBtns = monsterListe().map(m => {
      const an = runde.monsterId === m.id;
      return '<button type="button" class="kb-m-chip' + (an ? ' an' : '') + '" data-kb-wahl-m="' + esc(m.id) + '" aria-pressed="' + (an ? 'true' : 'false') + '">'
        + monsterSvg(m.id, 30, false) + '<span>' + esc(m.name) + '</span></button>';
    }).join("");
    const hListe = runde.demo ? DEMO_HERZ_OPTIONEN : ["auto", 30, 60, 90];
    const hBtns = hListe.map(h => {
      const val = String(h);
      const an = String(runde.herzenModus) === val || (val === String(runde.zielHerzen) && runde.herzenModus !== "auto");
      const lbl = val === "auto" ? "Automatisch" : (val + " ♥");
      return '<button type="button" class="kb-pill' + (an ? ' an' : '') + '" data-kb-wahl-h="' + esc(val) + '">' + esc(lbl) + '</button>';
    }).join("");
    return '<div class="kb-wahl-panel" id="kb-wahl-panel">'
      + '<div class="kb-wahl-kopf"><h3>Neuen Klassen-Boss wählen</h3><button type="button" class="kb-btn" data-kb-wahl-zu>Schließen</button></div>'
      + '<p class="kb-setup-label">Monster</p><div class="kb-wahl-mgrid">' + mBtns + '</div>'
      + '<p class="kb-setup-label">Ziel-Herzen</p><div class="kb-wahl-hreihe">' + hBtns + '</div>'
      + '<button type="button" class="kb-btn prim" data-kb-wahl-start>Diesen Boss rufen</button>'
      + '</div>';
  }

  function ansichtHtml(runde, opts) {
    opts = opts || {};
    const m0 = monsterNachId(runde.monsterId);
    /* 22.12.2026: themenneutraler Lernweg-Boss zeigt seinen eigenen Namen (Figur bleibt) */
    const m = runde.anzeige && runde.anzeige.id === runde.monsterId ? Object.assign({}, m0, { name: runde.anzeige.name, artikel: runde.anzeige.artikel, neutralName: true }) : m0;
    const prozent = runde.zielHerzen > 0 ? Math.max(0, Math.min(100, Math.round((runde.restHerzen / runde.zielHerzen) * 100))) : 0;
    const dauerMs = (runde.besiegt && runde.siegMs ? runde.siegMs : Date.now()) - runde.startMs;
    const aktivZahl = Math.max(runde.dabei || 0, runde.beteiligte.size);
    const beteiligteLabel = runde.beteiligte.size > 0 ? "Beteiligte Avatare" : "Geräte dabei";
    const beteiligteWert = runde.beteiligte.size > 0 ? Math.max(runde.beteiligte.size, runde.demo ? 18 : 0) : aktivZahl;
    const statusText = runde.demo
      ? "Vorschau · 18 Avatare simuliert"
      : (opts.klasseName ? ("Klasse " + opts.klasseName + " · " + aktivZahl + " dabei") : (aktivZahl + " dabei"));

    const kopfRechts = runde.demo
      ? '<button type="button" class="kb-btn" data-kb-wahl-auf>Monster &amp; Herzen</button>'
        + (demoOnClose ? '<button type="button" class="kb-btn prim" data-kb-demo-zurueck>Zurück zum Setup</button>' : '<button type="button" class="kb-btn" data-kb-setup-auf>Setup ansehen</button>')
      : '<button type="button" class="kb-btn" data-kb-wahl-auf>Boss wechseln</button>'
        + '<button type="button" class="kb-btn" data-kb-uebersicht>Normale Übersicht</button>'
        + '<button type="button" class="kb-btn" data-kb-beenden>Einheit beenden</button>';

    if (runde.demo && runde.setupOffen) {
      return '<div class="kb-wrap">'
        + '<header class="kb-kopf"><div class="kb-kopf-links"><span class="kb-kicker">Übungsstunde · Setup</span><h1 class="kb-kopf-titel">Klassen-Boss einrichten</h1></div>'
        + '<div class="kb-kopf-rechts"><button type="button" class="kb-btn prim" data-kb-setup-zu>Zurück zum Beamer</button></div></header>'
        + '<div class="kb-demo-setup-wrap">'
        + '<h2>So startet die Lehrkraft den Klassen-Boss</h2>'
        + '<p>Direkt im bestehenden Setup der Übungsstunde wählt die Lehrkraft ein Monster und die Ziel-Herzen – ohne Extra-Konto, ohne neue Namen.</p>'
        + setupHtml({ demo: true, immerOffen: true })
        + '<div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap">'
        + '<button type="button" class="kb-btn prim" data-kb-setup-start>Mit dieser Auswahl am Beamer starten</button>'
        + '<button type="button" class="kb-btn" data-kb-setup-zu>Abbrechen</button>'
        + '</div></div></div>';
    }

    let haupt = "";
    if (runde.besiegt) {
      haupt = '<section class="kb-sieg-karte" aria-live="polite">'
        + '<span class="kb-sieg-kicker">🏆 Gemeinsamer Klassen-Sieg!</span>'
        + '<div class="kb-monster-zone"><div class="kb-monster-halter kb-sieg-anim">' + monsterSvg(m.id, 210, true) + '</div></div>'
        + '<h2 class="kb-sieg-titel">Geschafft! Ihr habt ' + esc(monsterAkk(m)) + ' gemeinsam gezähmt!</h2>'
        + '<p class="kb-sieg-sub">Stark als Team zusammengearbeitet – jeder einzelne richtige Beleg hat gezählt.</p>'
        + '<div class="kb-sieg-stats">'
        + '<div class="kb-sieg-stat"><strong>' + runde.trefferGesamt + '</strong><span>Richtige Treffer</span></div>'
        + '<div class="kb-sieg-stat"><strong>' + beteiligteWert + '</strong><span>' + beteiligteLabel + '</span></div>'
        + '<div class="kb-sieg-stat"><strong>' + zeitText(dauerMs) + '</strong><span>Gemeinsame Zeit</span></div>'
        + '</div>'
        + '<div class="kb-sieg-akt">'
        + '<button type="button" class="kb-btn prim" data-kb-naechster>Nächsten Boss rufen</button>'
        + '<button type="button" class="kb-btn" data-kb-zurueck-stunde>' + (runde.demo ? 'Noch einmal spielen' : 'Zurück zur Live-Stunde') + '</button>'
        + '</div>'
        + wahlPanelHtml(runde)
        + '</section>';
    } else {
      const fuellCls = prozent <= 20 ? " kritisch" : (prozent <= 45 ? " wenig" : "");
      const feedHtml = runde.feed.length
        ? runde.feed.map(f => {
            const textHtml = f.name
              ? '<strong>' + esc(f.name) + '</strong> ' + esc(f.satz)
              : '<strong>Volltreffer aus der Klasse!</strong> Weiter so!';
            return '<li class="kb-feed-item' + (f.neu ? ' neu' : '') + '">'
              + '<span class="kb-feed-av">' + avatarSvg(f.avatarId, 40) + '</span>'
              + '<span class="kb-feed-txt">' + textHtml + '</span>'
              + '<span class="kb-feed-badge">−1 ♥</span>'
              + '</li>';
          }).join("")
        : '<li class="kb-feed-leer">Sobald der erste richtige Beleg aus der Klasse eintrifft, landet hier der erste Treffer.</li>';

      haupt = '<div class="kb-buehne">'
        + '<section class="kb-arena">'
        + '<div class="kb-arena-bg" style="background:radial-gradient(circle at 50% 0%,' + esc(m.bg) + ' 0%,rgba(255,255,255,0) 72%)"></div>'
        + '<div class="kb-monster-zone"><div class="kb-monster-halter kb-idle">' + monsterSvg(m.id, 204, false) + '</div></div>'
        + '<h2 class="kb-monster-name">' + esc(m.name) + '</h2>'
        + '<p class="kb-monster-spruch">Jeder richtige Beleg in der Klasse zieht ' + esc(monsterDativ(m)) + ' ein Herz ab!</p>'
        + ((runde.bossId === "eigen" || runde.monsterId === "eigen-chamaeleon") && runde.eigeneThemen && runde.eigeneThemen.length ? '<p class="kb-themen-sub">Themen: ' + esc(themenZusammenfassung(runde.eigeneThemen)) + '</p>' : '')
        + '<div class="kb-hp-box" aria-live="polite">'
        + '<div class="kb-hp-oben">'
        + '<span class="kb-hp-zahl"><span class="kb-herz-ico" aria-hidden="true">♥</span><span data-kb-rest>' + runde.restHerzen + '</span> / ' + runde.zielHerzen + ' Herzen</span>'
        + '<span class="kb-hp-prozent">' + prozent + ' % übrig</span>'
        + '</div>'
        + '<div class="kb-hp-bahn" role="progressbar" aria-valuemin="0" aria-valuemax="' + runde.zielHerzen + '" aria-valuenow="' + runde.restHerzen + '" aria-label="Restliche Herzen des Boss-Monsters">'
        + '<div class="kb-hp-fuellung' + fuellCls + '" style="width:' + prozent + '%"></div>'
        + '</div>'
        + '<div class="kb-herzen-reihe">' + herzenReiheHtml(runde.restHerzen, runde.zielHerzen) + '</div>'
        + '</div>'
        + wahlPanelHtml(runde)
        + '</section>'
        + '<aside class="kb-seite">'
        + '<div class="kb-karte">'
        + '<h3 class="kb-karte-h"><span>Treffer aus der Klasse</span><small>ohne Namen</small></h3>'
        + '<ul class="kb-feed" aria-live="polite">' + feedHtml + '</ul>'
        + '</div>'
        + '<div class="kb-karte">'
        + '<h3 class="kb-karte-h"><span>Team-Stand</span><small>gemeinsam</small></h3>'
        + '<div class="kb-stats">'
        + '<div class="kb-stat"><span class="kb-stat-wert" data-kb-treffer>' + runde.trefferGesamt + '</span><span class="kb-stat-lab">Treffer</span></div>'
        + '<div class="kb-stat"><span class="kb-stat-wert">' + beteiligteWert + '</span><span class="kb-stat-lab">' + (runde.beteiligte.size > 0 ? 'Avatare' : 'Geräte') + '</span></div>'
        + '<div class="kb-stat"><span class="kb-stat-wert" data-kb-zeit>' + zeitText(dauerMs) + '</span><span class="kb-stat-lab">Zeit</span></div>'
        + '</div>'
        + '<p class="kb-ds-hinweis">Keine Klarnamen, keine Rangliste – jeder richtige Beleg bringt die ganze Klasse weiter.</p>'
        + '</div>'
        + '</aside>'
        + '</div>';
    }

    return '<div class="kb-wrap">'
      + '<header class="kb-kopf">'
      + '<div class="kb-kopf-links">'
      + '<span class="kb-kicker">' + (runde.modus === "lzk" ? "Lernzielkontrolle" : "Übungsstunde") + ' · Gemeinsamer Klassen-Boss<span class="kb-stufe-pill">Stufe: ' + esc(stufeLabel(runde.stufe)) + '</span></span>'
      + '<h1 class="kb-kopf-titel">' + esc(m.name) + '</h1>'
      + '<span class="kb-kopf-sub">' + esc(statusText) + '</span>'
      + '</div>'
      + '<div class="kb-kopf-rechts">' + kopfRechts + '</div>'
      + '</header>'
      + haupt
      + '</div>';
  }

  function ansichtBinden(root, runde, cbs) {
    if (!root) return;
    cbs = cbs || {};
    const q = sel => root.querySelector(sel);

    const wahlAuf = q("[data-kb-wahl-auf]");
    if (wahlAuf) wahlAuf.onclick = () => { runde.wahlOffen = !runde.wahlOffen; if (cbs.rerender) cbs.rerender(); };

    const wahlZu = q("[data-kb-wahl-zu]");
    if (wahlZu) wahlZu.onclick = () => { runde.wahlOffen = false; if (cbs.rerender) cbs.rerender(); };

    root.querySelectorAll("[data-kb-wahl-m]").forEach(b => {
      b.onclick = () => {
        runde._wahlMonster = b.dataset.kbWahlM;
        root.querySelectorAll("[data-kb-wahl-m]").forEach(x => {
          const an = x === b;
          x.classList.toggle("an", an);
          x.setAttribute("aria-pressed", an ? "true" : "false");
        });
      };
    });

    root.querySelectorAll("[data-kb-wahl-h]").forEach(b => {
      b.onclick = () => {
        runde._wahlHerzen = b.dataset.kbWahlH;
        root.querySelectorAll("[data-kb-wahl-h]").forEach(x => x.classList.toggle("an", x === b));
      };
    });

    const wahlStart = q("[data-kb-wahl-start]");
    if (wahlStart) wahlStart.onclick = () => {
      const mId = runde._wahlMonster || runde.monsterId;
      const hMod = runde._wahlHerzen || runde.herzenModus;
      if (cbs.neustart) cbs.neustart(mId, hMod);
    };

    const naechster = q("[data-kb-naechster]");
    if (naechster) naechster.onclick = () => {
      const l = monsterListe();
      const idx = l.findIndex(x => x.id === runde.monsterId);
      const nextM = l[(idx + 1) % l.length];
      runde._wahlMonster = nextM.id;
      runde.wahlOffen = true;
      if (cbs.rerender) cbs.rerender();
    };

    const zurStunde = q("[data-kb-zurueck-stunde]");
    if (zurStunde) zurStunde.onclick = () => {
      if (runde.demo) {
        if (cbs.neustart) cbs.neustart(runde.monsterId, runde.herzenModus);
      } else if (cbs.zurUebersicht) {
        cbs.zurUebersicht();
      }
    };

    const ueb = q("[data-kb-uebersicht]");
    if (ueb && cbs.zurUebersicht) ueb.onclick = cbs.zurUebersicht;

    const endB = q("[data-kb-beenden]");
    if (endB && cbs.beenden) endB.onclick = cbs.beenden;

    const demoZur = q("[data-kb-demo-zurueck]");
    if (demoZur) demoZur.onclick = () => demoSchliessen();
    const setupAuf = q("[data-kb-setup-auf]");
    if (setupAuf) setupAuf.onclick = () => { runde.setupOffen = true; if (cbs.rerender) cbs.rerender(); };

    const setupZu = q("[data-kb-setup-zu]");
    if (setupZu) setupZu.onclick = () => { runde.setupOffen = false; if (cbs.rerender) cbs.rerender(); };

    const setupStart = q("[data-kb-setup-start]");
    if (setupStart) setupStart.onclick = () => {
      runde.setupOffen = false;
      if (cbs.neustart) cbs.neustart(setup.monsterId, setup.herzenModus);
    };

    if (runde.demo && runde.setupOffen) {
      setupBinden(root);
    }
  }

  /* ---------- Live-Stunde-Integration (echter Betrieb) ---------- */
  function liveStarten(dabei, klasseId, modus) {
    const m = modus === "lzk" ? "lzk" : "tempo";
    const st = setupFuer(m);
    if (!st.aktiv) {
      liveRunde = null;
      liveAnsicht = "uebersicht";
      return;
    }
    liveRunde = neueRunde({
      demo: false,
      modus: m,
      bossId: st.bossId,
      monsterId: st.figurId || monsterIdVonBoss(st.bossId || st.monsterId),
      stufe: st.stufe || "selbst",
      eigeneThemen: Array.isArray(st.lwThemen) ? st.lwThemen : st.eigeneThemen,
      herzenModus: st.herzenModus,
      dabei: dabei || 0
    });
    liveRunde.liveKlasseId = klasseId || 0;
    liveRunde.anzeige = st.anzeige && st.anzeige.name ? { id: st.figurId || liveRunde.monsterId, name: st.anzeige.name, artikel: st.anzeige.artikel || "Der" } : null;
    liveAnsicht = "boss";
    uhrStarten();
  }

  function liveBeenden() {
    if (liveRunde && liveRunde.queueTimer) clearTimeout(liveRunde.queueTimer);
    liveRunde = null;
    liveAnsicht = "uebersicht";
  }

  function liveIstAktiv() {
    return !!(liveRunde && setup.aktiv);
  }

  function liveZeigtBoss() {
    return liveIstAktiv() && liveAnsicht === "boss";
  }

  function liveAnsichtSetzen(modus) {
    liveAnsicht = modus === "boss" ? "boss" : "uebersicht";
  }

  function liveDatenVerarbeiten(info, containerEl, rerenderFn) {
    if (!liveRunde || !info) return;
    const d = info.daten || {};
    const dabei = info.dabei || 0;
    liveRunde.dabei = dabei;
    if (info.klasseId) liveRunde.liveKlasseId = info.klasseId;

    // Automatische Ziel-Herzen sanft nachführen, solange noch nicht besiegt
    if (liveRunde.herzenModus === "auto" && !liveRunde.besiegt && dabei > 0) {
      const neuZiel = Math.max(15, dabei * 3);
      if (neuZiel > liveRunde.zielHerzen) {
        const diff = neuZiel - liveRunde.zielHerzen;
        liveRunde.zielHerzen = neuZiel;
        liveRunde.restHerzen += diff;
      }
    }

    // 1) Avatar-Treffer abrufen (falls optionaler RAM-Avatar-Fortschritt für Klasse aktiv)
    const jetzt = Date.now();
    if (liveRunde.liveKlasseId && window.LS_KW && typeof window.LS_KW.avatarAbrufen === "function" && (jetzt - liveRunde.liveAvLetzterAbruf) >= 3800) {
      liveRunde.liveAvLetzterAbruf = jetzt;
      window.LS_KW.avatarAbrufen(liveRunde.liveKlasseId).then(res => {
        if (!liveRunde || liveRunde.besiegt || !res || !res.ok || !res.aktiv || !Array.isArray(res.tempo)) return;
        const neueTreffer = [];
        res.tempo.forEach(e => {
          const avId = String(e.avatar || "");
          const gel = Math.max(0, parseInt(e.geloest, 10) || 0);
          if (!avId) return;
          if (!liveRunde.liveAvatarInitialisiert) {
            liveRunde.liveAvatarStand[avId] = gel;
          } else {
            const alt = liveRunde.liveAvatarStand[avId] || 0;
            if (gel > alt) {
              const delta = Math.min(10, gel - alt);
              for (let i = 0; i < delta; i++) {
                neueTreffer.push({ avatarId: avId, name: avatarName(avId) });
              }
            }
            liveRunde.liveAvatarStand[avId] = gel;
          }
        });
        liveRunde.liveAvatarInitialisiert = true;
        if (neueTreffer.length) {
          trefferEinreihen(liveRunde, neueTreffer, rerenderFn, containerEl);
        }
      }).catch(() => {});
    }

    // 2) Live-Stunden-Summen (klasse.php) als verlässliche Basis, falls Avatar-Fortschritt aus ist
    if (!d.zu_wenige && Array.isArray(d.summen) && !liveRunde.liveAvatarInitialisiert) {
      let summe = 0;
      d.summen.forEach(x => { summe += Math.max(0, parseInt(x.geschafft, 10) || 0); });
      if (liveRunde.liveSummeBasis === null) {
        liveRunde.liveSummeBasis = summe;
      } else if (summe > liveRunde.liveSummeBasis) {
        const delta = summe - liveRunde.liveSummeBasis;
        liveRunde.liveSummeBasis = summe;
        const pakete = [];
        for (let i = 0; i < delta; i++) pakete.push({ avatarId: "", name: "" });
        trefferEinreihen(liveRunde, pakete, rerenderFn, containerEl);
      }
    }
  }

  /* 22.12.2026: Neuaufbau nie während einer Wisch-Geste (iOS bricht sonst das Scrollen ab, wirkt wie hängen) und Scrollposition behalten */
  let fingerAm = false, aufgeschoben = null;
  document.addEventListener("touchstart", () => { fingerAm = true; }, { passive: true, capture: true });
  const fingerWeg = () => { setTimeout(() => { fingerAm = false; if (aufgeschoben) { const f = aufgeschoben; aufgeschoben = null; f(); } }, 350); };
  document.addEventListener("touchend", fingerWeg, { passive: true, capture: true });
  document.addEventListener("touchcancel", fingerWeg, { passive: true, capture: true });
  function scrollHalter(el) {
    const l = []; let n = el;
    while (n && n.nodeType === 1) { if (n.scrollHeight > n.clientHeight) l.push([n, n.scrollTop]); n = n.parentElement; }
    return () => l.forEach(([x, t]) => { if (x.scrollTop !== t) x.scrollTop = t; });
  }
  function liveRender(containerEl, opts) {
    if (fingerAm && containerEl.querySelector(".kb-wrap")) { aufgeschoben = () => liveRender(containerEl, opts); return; }
    const zurueck = scrollHalter(containerEl);
    liveRenderInnen(containerEl, opts);
    zurueck();
  }
  function liveRenderInnen(containerEl, opts) {
    cssEinbauen();
    if (!liveRunde) liveStarten(opts && opts.dabei, opts && opts.klasseId);
    containerEl.innerHTML = ansichtHtml(liveRunde, { klasseName: opts && opts.klasseName });
    ansichtBinden(containerEl, liveRunde, {
      rerender: () => liveRender(containerEl, opts),
      neustart: (mId, hMod) => {
        /* Bugfix 19.12.2026: liveStarten liest den Boss aus dem Setup (bossId) – vorher wurde nur setup.monsterId gesetzt, darum blieb das alte Monster. */
        const modusJetzt = (liveRunde && liveRunde.modus) || "tempo";
        const stW = setupFuer(modusJetzt);
        stW.bossId = bossIdVonMonster(mId) || stW.bossId;
        stW.monsterId = mId; stW.figurId = mId; stW.anzeige = null; stW.herzenModus = hMod; stW.aktiv = true;
        setup.monsterId = mId;
        setup.herzenModus = hMod;
        liveStarten(opts && opts.dabei, opts && opts.klasseId, modusJetzt);
        liveRender(containerEl, opts);
      },
      zurUebersicht: () => {
        liveAnsicht = "uebersicht";
        if (opts && opts.onUebersicht) opts.onUebersicht();
      },
      beenden: () => {
        if (opts && opts.onBeenden) opts.onBeenden();
      }
    });
  }

  /* ---------- Demo-Modus (?klassenboss_demo=1) ---------- */
  function zufallsAvatar() {
    const l = avatarListe();
    return l[Math.floor(Math.random() * l.length)];
  }

  function demoRundeErzeugen(monsterId, herzenModus, mitStartTreffern) {
    const r = neueRunde({
      demo: true,
      monsterId: monsterId || "skonto-drache",
      herzenModus: String(herzenModus || "30"),
      dabei: 18
    });
    r.startMs = Date.now() - (mitStartTreffern ? 142000 : 0);
    if (mitStartTreffern) {
      const l = avatarListe();
      const beispiele = [
        l.find(a => a.id === "wacher-falke") || l[0],
        l.find(a => a.id === "flinker-fuchs") || l[1] || l[0],
        l.find(a => a.id === "schlauer-biber") || l[2] || l[0],
        l.find(a => a.id === "mutiger-luchs") || l[3] || l[0]
      ];
      beispiele.forEach(a => {
        trefferSofortAnwenden(r, { avatarId: a.id, name: a.name }, false);
      });
    }
    return r;
  }

  function demoRender() {
    const ov = document.getElementById("kb-demo-root");
    if (!ov || !demoRunde) return;
    const inhalt = ov.querySelector("#kb-demo-inhalt");
    if (!inhalt) return;
    if (fingerAm && inhalt.firstChild) { aufgeschoben = demoRender; return; }
    const zurueck = scrollHalter(inhalt);
    demoRenderInnen(inhalt);
    zurueck();
  }
  function demoRenderInnen(inhalt) {
    inhalt.innerHTML = ansichtHtml(demoRunde, {});
    ansichtBinden(inhalt, demoRunde, {
      rerender: demoRender,
      neustart: (mId, hMod) => {
        if (demoRunde && demoRunde.queueTimer) clearTimeout(demoRunde.queueTimer);
        setup.monsterId = mId;
        setup.herzenModus = String(hMod);
        const altModus = demoRunde ? demoRunde.modus : "tempo";
        demoRunde = demoRundeErzeugen(mId, hMod, false);
        demoRunde.modus = altModus;
        demoRunde.bossId = bossIdVonMonster(mId) || demoRunde.bossId;
        demoRender();
      }
    });
  }

  let demoOnClose = null;
  function demoSchliessen() {
    if (demoRunde && demoRunde.queueTimer) clearTimeout(demoRunde.queueTimer);
    demoRunde = null;
    const ov = document.getElementById("kb-demo-root");
    if (ov) ov.remove();
    if (typeof demoOnClose === "function") { const fn = demoOnClose; demoOnClose = null; fn(); }
  }
  function demoOeffnen(opts) {
    cssEinbauen();
    const alt = document.getElementById("kb-demo-root");
    if (alt) alt.remove();
    if (demoRunde && demoRunde.queueTimer) clearTimeout(demoRunde.queueTimer);
    const o = (opts && typeof opts === "object") ? opts : {};
    demoOnClose = typeof o.onClose === "function" ? o.onClose : null;
    const modus = o.modus === "lzk" ? "lzk" : "tempo";
    const st = setupFuer(modus);
    st.aktiv = true;
    if (o.bossId) st.bossId = o.bossId;
    if (o.monsterId) st.monsterId = o.monsterId;
    if (o.stufe) st.stufe = o.stufe;
    if (Array.isArray(o.eigeneThemen)) st.eigeneThemen = o.eigeneThemen.slice();
    const mId = o.monsterId || monsterIdVonBoss(o.bossId || st.bossId) || "skonto-drache";
    const hMod = (!o.herzenModus || o.herzenModus === "auto") ? "15" : String(o.herzenModus);
    demoRunde = demoRundeErzeugen(mId, hMod, true);
    demoRunde.modus = modus;
    demoRunde.bossId = o.bossId || st.bossId || "etappe-4";
    demoRunde.stufe = o.stufe || st.stufe || "selbst";
    demoRunde.eigeneThemen = Array.isArray(o.eigeneThemen) ? o.eigeneThemen.slice() : (st.eigeneThemen ? st.eigeneThemen.slice() : []);

    const ov = document.createElement("div");
    ov.id = "kb-demo-root";
    ov.className = "kb-demo-overlay";
    ov.setAttribute("role", "region");
    ov.setAttribute("aria-label", "Vorschau Gemeinsamer Klassen-Boss am Beamer");
    ov.innerHTML = '<div id="kb-demo-inhalt"></div>'
      + '<div class="kb-demo-bar" id="kb-demo-bar">'
      + '<div class="kb-demo-bar-in">'
      + '<span class="kb-demo-tag">Vorschau-Steuerung</span>'
      + '<div class="kb-demo-btns">'
      + '<button type="button" class="kb-dbtn akz" id="kb-demo-hit1">+1 Treffer simulieren</button>'
      + '<button type="button" class="kb-dbtn" id="kb-demo-hit5">+5 Treffer (Klasse)</button>'
      + '<button type="button" class="kb-dbtn" id="kb-demo-wechsel">Boss wechseln</button>'
      + '<button type="button" class="kb-dbtn gold" id="kb-demo-fast">Fast geschafft (1 ♥)</button>'
      + '<button type="button" class="kb-dbtn" id="kb-demo-setup">Setup-Ansicht</button>'
      + '</div></div></div>';
    document.body.appendChild(ov);
    demoRender();
    uhrStarten();

    const inhalt = () => document.getElementById("kb-demo-inhalt");

    document.getElementById("kb-demo-hit1").onclick = () => {
      if (!demoRunde) return;
      if (demoRunde.setupOffen) { demoRunde.setupOffen = false; demoRender(); }
      if (demoRunde.besiegt) {
        demoRunde = demoRundeErzeugen(demoRunde.monsterId, demoRunde.herzenModus, false);
        demoRender();
      }
      const av = zufallsAvatar();
      trefferEinreihen(demoRunde, [{ avatarId: av.id, name: av.name }], demoRender, inhalt());
    };

    document.getElementById("kb-demo-hit5").onclick = () => {
      if (!demoRunde) return;
      if (demoRunde.setupOffen) { demoRunde.setupOffen = false; demoRender(); }
      if (demoRunde.besiegt) {
        demoRunde = demoRundeErzeugen(demoRunde.monsterId, demoRunde.herzenModus, false);
        demoRender();
      }
      const liste = [];
      for (let i = 0; i < 5; i++) {
        const av = zufallsAvatar();
        liste.push({ avatarId: av.id, name: av.name });
      }
      trefferEinreihen(demoRunde, liste, demoRender, inhalt());
    };

    document.getElementById("kb-demo-wechsel").onclick = () => {
      if (!demoRunde) return;
      if (demoRunde.setupOffen) demoRunde.setupOffen = false;
      const l = monsterListe();
      const idx = l.findIndex(m => m.id === demoRunde.monsterId);
      const next = l[(idx + 1) % l.length];
      if (demoRunde.queueTimer) clearTimeout(demoRunde.queueTimer);
      setup.monsterId = next.id;
      demoRunde = demoRundeErzeugen(next.id, demoRunde.herzenModus, true);
      demoRender();
    };

    document.getElementById("kb-demo-fast").onclick = () => {
      if (!demoRunde) return;
      if (demoRunde.setupOffen) demoRunde.setupOffen = false;
      if (demoRunde.queueTimer) { clearTimeout(demoRunde.queueTimer); demoRunde.queueTimer = 0; demoRunde.queue.length = 0; }
      demoRunde.besiegt = false;
      demoRunde.siegMs = 0;
      demoRunde.restHerzen = 1;
      demoRunde.trefferGesamt = Math.max(demoRunde.trefferGesamt, demoRunde.zielHerzen - 1);
      demoRender();
    };

    document.getElementById("kb-demo-setup").onclick = () => {
      if (!demoRunde) return;
      demoRunde.setupOffen = !demoRunde.setupOffen;
      demoRender();
    };
  }

  function uhrStarten() {
    if (uhrTimer) return;
    uhrTimer = setInterval(() => {
      const r = demoRunde || liveRunde;
      if (!r || r.besiegt) return;
      document.querySelectorAll("[data-kb-zeit]").forEach(el => {
        el.textContent = zeitText(Date.now() - r.startMs);
      });
    }, 1000);
  }

  /* ---------- Auto-Start bei ?klassenboss_demo=1 ---------- */
  function autoPruefen() {
    try {
      const params = new URLSearchParams(window.location.search || "");
      if (params.get("klassenboss_demo") === "1") {
        demoOeffnen();
      }
    } catch (e) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", autoPruefen);
  } else {
    setTimeout(autoPruefen, 0);
  }

  return {
    setup,
    setupFuer,
    stufeLabel,
    aktuelleThemen,
    themenZusammenfassung,
    pickerHtml,
    pickerBinden,
    setupHtml,
    setupBinden,
    liveStarten,
    liveBeenden,
    liveIstAktiv,
    liveZeigtBoss,
    liveAnsichtSetzen,
    liveDatenVerarbeiten,
    liveRender,
    demoOeffnen,
    demoSchliessen
  };
})();
