/* Kompakter Offline-QR-Code-Generator (Byte-Modus, Fehlerkorrektur M, Version 1–10, bis 213 Byte).
   100 % lokal im Browser, kein externes CDN, kein Tracking. Erzeugt ein sauberes inline-SVG. */
(function (root) {
  "use strict";
  // GF(256) mit Primitivpolynom x^8 + x^4 + x^3 + x^2 + 1 (0x11d)
  const EXP = new Uint8Array(512), LOG = new Uint8Array(256);
  for (let i = 0, v = 1; i < 255; i++) { EXP[i] = v; EXP[i + 255] = v; LOG[v] = i; v <<= 1; if (v & 256) v ^= 0x11d; }
  const gfMul = (a, b) => (a && b) ? EXP[LOG[a] + LOG[b]] : 0;

  // Tabellen für Fehlerkorrektur-Stufe M, Version 1..10:
  // [totalCodewords, ecPerBlock, g1Blocks, g1Data, g2Blocks, g2Data, alignCenters]
  const VER = [
    null,
    [26,  10, 1, 16, 0,  0, []],
    [44,  16, 1, 28, 0,  0, [6, 18]],
    [70,  26, 1, 44, 0,  0, [6, 22]],
    [100, 18, 2, 32, 0,  0, [6, 26]],
    [134, 24, 2, 43, 0,  0, [6, 30]],
    [172, 16, 4, 27, 0,  0, [6, 34]],
    [196, 18, 4, 31, 0,  0, [6, 22, 38]],
    [242, 22, 2, 38, 2, 39, [6, 24, 42]],
    [292, 22, 3, 36, 2, 37, [6, 26, 46]],
    [346, 26, 4, 43, 1, 44, [6, 28, 50]]
  ];

  // Format-Strings (15 Bit, bereits mit 0x5412 XOR-maskiert) für EC-Level M (00) und Maske 0..7
  const FMT_M = [0x5412, 0x5125, 0x5e7c, 0x5b4b, 0x45f9, 0x40ce, 0x4f97, 0x4aa0];
  // Version-Information (18 Bit) für Version 7..10
  const VER_INFO = { 7: 0x07c94, 8: 0x085bc, 9: 0x09a99, 10: 0x0a4d3 };

  function rsGen(deg) {
    let p = [1];
    for (let i = 0; i < deg; i++) {
      const next = new Array(p.length + 1).fill(0);
      for (let j = 0; j < p.length; j++) {
        next[j] ^= p[j];
        next[j + 1] ^= gfMul(p[j], EXP[i]);
      }
      p = next;
    }
    return p;
  }

  function rsEncode(data, ecLen) {
    const gen = rsGen(ecLen);
    const out = new Uint8Array(ecLen);
    for (let i = 0; i < data.length; i++) {
      const f = data[i] ^ out[0];
      out.copyWithin(0, 1);
      out[ecLen - 1] = 0;
      if (f) for (let j = 0; j < ecLen; j++) out[j] ^= gfMul(gen[j + 1], f);
    }
    return out;
  }

  function utf8Bytes(str) {
    if (typeof TextEncoder !== "undefined") return Array.from(new TextEncoder().encode(str));
    const b = [];
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      if (c < 128) b.push(c);
      else if (c < 2048) b.push(0xc0 | (c >> 6), 0x80 | (c & 63));
      else b.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    }
    return b;
  }

  function encodeMatrix(text) {
    const bytes = utf8Bytes(String(text));
    let v = 0;
    for (let i = 1; i < VER.length; i++) {
      const cap = VER[i][2] * VER[i][3] + VER[i][4] * VER[i][5];
      const hdrBits = 4 + (i < 10 ? 8 : 16);
      if (bytes.length * 8 + hdrBits <= cap * 8) { v = i; break; }
    }
    if (!v) throw new Error("QR text too long");
    const [, ecPerBlock, g1B, g1D, g2B, g2D, align] = VER[v];
    const dataCap = g1B * g1D + g2B * g2D;

    // Bitstream: Mode 0100 (Byte), Length (8 or 16 bit), Bytes, Terminator, Pad
    const bits = [];
    const pushBits = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); };
    pushBits(0b0100, 4);
    pushBits(bytes.length, v < 10 ? 8 : 16);
    for (const b of bytes) pushBits(b, 8);
    const term = Math.min(4, dataCap * 8 - bits.length);
    for (let i = 0; i < term; i++) bits.push(0);
    while (bits.length % 8) bits.push(0);
    const data = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      data.push(b);
    }
    for (let i = 0; data.length < dataCap; i++) data.push(i % 2 === 0 ? 0xec : 0x11);

    // Blöcke aufteilen & RS-Fehlerkorrektur
    const dBlocks = [], eBlocks = [];
    let pos = 0;
    for (let i = 0; i < g1B; i++) { const blk = data.slice(pos, pos + g1D); pos += g1D; dBlocks.push(blk); eBlocks.push(rsEncode(blk, ecPerBlock)); }
    for (let i = 0; i < g2B; i++) { const blk = data.slice(pos, pos + g2D); pos += g2D; dBlocks.push(blk); eBlocks.push(rsEncode(blk, ecPerBlock)); }
    const cw = [];
    const maxD = Math.max(g1D, g2D);
    for (let i = 0; i < maxD; i++) for (const b of dBlocks) if (i < b.length) cw.push(b[i]);
    for (let i = 0; i < ecPerBlock; i++) for (const b of eBlocks) cw.push(b[i]);

    // Matrix aufbauen
    const N = 17 + 4 * v;
    const mat = Array.from({ length: N }, () => new Uint8Array(N));
    const func = Array.from({ length: N }, () => new Uint8Array(N));
    const setF = (r, c, val) => { if (r >= 0 && r < N && c >= 0 && c < N) { mat[r][c] = val ? 1 : 0; func[r][c] = 1; } };

    // Finder-Muster + Separatoren
    const finder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr++) for (let dc = -1; dc <= 7; dc++) {
        const inB = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const dark = inB && (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
        setF(r0 + dr, c0 + dc, dark);
      }
    };
    finder(0, 0); finder(0, N - 7); finder(N - 7, 0);

    // Timing-Muster
    for (let i = 8; i < N - 8; i++) { setF(6, i, i % 2 === 0); setF(i, 6, i % 2 === 0); }

    // Alignment-Muster
    for (const r0 of align) for (const c0 of align) {
      if ((r0 < 9 && c0 < 9) || (r0 < 9 && c0 > N - 9) || (r0 > N - 9 && c0 < 9)) continue;
      for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) {
        setF(r0 + dr, c0 + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
      }
    }

    // Dark Module & Format-Reservierung
    setF(N - 8, 8, 1);
    for (let i = 0; i < 9; i++) { if (i !== 6) { setF(8, i, 0); setF(i, 8, 0); } }
    for (let i = 0; i < 8; i++) { setF(8, N - 1 - i, 0); setF(N - 1 - i, 8, 0); }

    // Version-Information (ab Version 7)
    if (VER_INFO[v]) {
      const vi = VER_INFO[v];
      for (let i = 0; i < 18; i++) {
        const bit = (vi >> i) & 1;
        const r = Math.floor(i / 3), c = N - 11 + (i % 3);
        setF(r, c, bit); setF(c, r, bit);
      }
    }

    // Datenbits im Zickzack eintragen
    let bitIdx = 0;
    const totalBits = cw.length * 8;
    let up = true;
    for (let col = N - 1; col >= 1; col -= 2) {
      if (col === 6) col--;
      for (let i = 0; i < N; i++) {
        const r = up ? N - 1 - i : i;
        for (let k = 0; k < 2; k++) {
          const c = col - k;
          if (!func[r][c]) {
            const bit = bitIdx < totalBits ? (cw[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1 : 0;
            mat[r][c] = bit;
            bitIdx++;
          }
        }
      }
      up = !up;
    }

    // Beste Maske (0..7) nach Standard-Strafpunkten wählen
    const masks = [
      (r, c) => (r + c) % 2 === 0,
      (r, c) => r % 2 === 0,
      (r, c) => c % 3 === 0,
      (r, c) => (r + c) % 3 === 0,
      (r, c) => ((r >> 1) + Math.floor(c / 3)) % 2 === 0,
      (r, c) => ((r * c) % 2 + (r * c) % 3) === 0,
      (r, c) => (((r * c) % 2 + (r * c) % 3) % 2) === 0,
      (r, c) => (((r + c) % 2 + (r * c) % 3) % 2) === 0
    ];

    function applyFormat(m, maskIdx) {
      const f = FMT_M[maskIdx];
      for (let i = 0; i < 6; i++) m[8][i] = (f >> (14 - i)) & 1;
      m[8][7] = (f >> 8) & 1; m[8][8] = (f >> 7) & 1; m[7][8] = (f >> 6) & 1;
      for (let i = 9; i < 15; i++) m[14 - i][8] = (f >> (14 - i)) & 1;
      for (let i = 0; i < 8; i++) m[8][N - 1 - i] = (f >> i) & 1;
      for (let i = 0; i < 7; i++) m[N - 1 - i][8] = (f >> (14 - i)) & 1;
    }

    function penalty(m) {
      let p = 0;
      for (let r = 0; r < N; r++) {
        let runH = 1, runV = 1;
        for (let c = 1; c < N; c++) {
          if (m[r][c] === m[r][c - 1]) { runH++; if (runH === 5) p += 3; else if (runH > 5) p += 1; } else runH = 1;
          if (m[c][r] === m[c - 1][r]) { runV++; if (runV === 5) p += 3; else if (runV > 5) p += 1; } else runV = 1;
        }
      }
      for (let r = 0; r < N - 1; r++) for (let c = 0; c < N - 1; c++) {
        const s = m[r][c] + m[r][c + 1] + m[r + 1][c] + m[r + 1][c + 1];
        if (s === 0 || s === 4) p += 3;
      }
      let dark = 0;
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) dark += m[r][c];
      p += Math.floor(Math.abs(dark * 100 / (N * N) - 50) / 5) * 10;
      return p;
    }

    let bestMat = null, bestPen = Infinity;
    for (let mi = 0; mi < 8; mi++) {
      const cand = mat.map((row, r) => {
        const out = new Uint8Array(N);
        for (let c = 0; c < N; c++) out[c] = func[r][c] ? row[c] : (row[c] ^ (masks[mi](r, c) ? 1 : 0));
        return out;
      });
      applyFormat(cand, mi);
      const pen = penalty(cand);
      if (pen < bestPen) { bestPen = pen; bestMat = cand; }
    }
    return bestMat;
  }

  function qrSvg(text, opts) {
    const mat = encodeMatrix(text);
    const N = mat.length, quiet = (opts && opts.quiet != null) ? opts.quiet : 2;
    const size = N + quiet * 2;
    const fg = (opts && opts.fg) || "#1f2933";
    const bg = (opts && opts.bg) || "#ffffff";
    let d = "";
    for (let r = 0; r < N; r++) {
      let c = 0;
      while (c < N) {
        if (!mat[r][c]) { c++; continue; }
        let run = 1;
        while (c + run < N && mat[r][c + run]) run++;
        d += "M" + (c + quiet) + " " + (r + quiet) + "h" + run + "v1h-" + run + "z";
        c += run;
      }
    }
    const label = (opts && opts.label) ? String(opts.label).replace(/[&<>"']/g, s => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[s])) : "QR-Code";
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + size + " " + size + '" role="img" aria-label="' + label + '" shape-rendering="crispEdges"><rect width="' + size + '" height="' + size + '" fill="' + bg + '"/><path fill="' + fg + '" d="' + d + '"/></svg>';
  }

  root.BT_QR = { encodeMatrix, svg: qrSvg };
})(typeof window !== "undefined" ? window : globalThis);
