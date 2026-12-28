// Works a door style, a handle and a surface into the light of a room picture.
// The fronts of every room are known (corners in the photo, real size, handles), so each detail is drawn in true size and perspective.
(function (root) {
  'use strict';
  // photo position of a point on the front (metres from its lower left corner), and the way back
  function maps(q, w, h) {
    const [x0, y0, x1, y1, x2, y2, x3, y3] = q, dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3, D = dx1 * dy2 - dx2 * dy1, g = (dx3 * dy2 - dx2 * dy3) / D, k = (dx1 * dy3 - dx3 * dy1) / D;
    const m = [(x1 - x0 + g * x1) / w, (x3 - x0 + k * x3) / h, x0, (y1 - y0 + g * y1) / w, (y3 - y0 + k * y3) / h, y0, g / w, k / h, 1], [a, b, c, d, e, f, p, r, s] = m;
    const i = [e * s - f * r, c * r - b * s, b * f - c * e, f * p - d * s, a * s - c * p, c * d - a * f, d * r - e * p, b * p - a * r, a * e - b * d];
    const go = (n) => (u, v) => { const z = n[6] * u + n[7] * v + n[8]; return [(n[0] * u + n[1] * v + n[2]) / z, (n[3] * u + n[4] * v + n[5]) / z]; };
    return { to: go(m), back: go(i) };
  }
  const cl = (x) => (x < 0 ? 0 : x > 1 ? 1 : x), step = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  // how much light each point of a front catches, 1 being the plain front
  function shade(style, u, v, w, h, px) {
    if (style === 'Grooved') { const n = Math.max(2, Math.round(w / 0.1)), p = w / n, d = Math.abs(u / p - Math.round(u / p)) * p, i = Math.round(u / p); if (!i || i === n) return 1; const g = Math.max(0.004, 1.1 * px); return 1 - 0.46 * cl((g * 1.5 - d) / g) + (u / p > i && d > g * 1.5 && d < g * 3 ? 0.04 : 0); }
    if (style === 'Fluted') { const p = w / Math.round(w / Math.max(0.036, 5.2 * px)), x = ((u / p) % 1) * 2 - 1; return 0.6 + 0.47 * Math.sqrt(Math.max(0, 1 - x * x * 0.96)) - 0.05 * x; }
    const t0 = Math.min(0.075, 0.24 * Math.min(w, h)), l = u - t0, r = w - t0 - u, b = v - t0; let t = h - t0 - v;
    if (style === 'Arched') { const R = (w - 2 * t0) / 2, a = Math.min(R, 0.34 * h), x = (u - w / 2) / R; t = Math.abs(x) >= 1 ? -1 : (h - t0 - a + a * Math.sqrt(1 - x * x) - v) * (0.55 + 0.45 * Math.sqrt(1 - x * x)); }
    const m = Math.min(l, r, b, t), e = Math.max(0.011, 1.7 * px);
    if (m < 0) return m > -e * 0.8 ? 1.05 : 1;
    return Math.min(0.93, 0.5 + 0.43 * cl(t / (e * 1.9)), 0.66 + 0.27 * cl(l / (e * 1.2))) + (b < e ? 0.17 : 0) + (r < e ? 0.1 : 0);
  }
  const glassy = (d) => d.z >= 1.2 || (d.h > 1.1 && d.z < 0.6);
  // a glass front: dark cupboard inside, two shelves with glasses, a soft reflection
  function glass(u, v, w, h, k, px) {
    const t0 = 0.055, l = u - t0, r = w - t0 - u, b = v - t0, t = h - t0 - v, m = Math.min(l, r, b, t); if (m < 0) return 0;
    if (h > 1.1) { // a tall front: a shelf on top, clothes on a rail, folded things below
      const q = b / (h - 2 * t0), x = l / 0.05, i = Math.floor(x), f = x - i, end = 0.34 + 0.16 * (((i * 5 + k * 3) % 7) / 6); let c = 50 + 26 * q; const line = Math.max(0.012, 1.4 * px) / h;
      if (Math.abs(q - 0.86) < line || Math.abs(q - 0.24) < line) c = 126; else if (q < 0.82 && q > end) c = 66 + 74 * (((i * 7 + k * 2) % 9) / 8) * (0.55 + 0.45 * Math.sin(f * 3.14)); else if (q < 0.2 || q > 0.88) c = ((q < 0.2 ? q : q - 0.88) * h) < 0.2 && l % 0.34 > 0.04 ? 92 + 34 * ((Math.floor(l / 0.34) + k) % 2) - 22 * (((q * h) % 0.05) < 0.008) : c;
      if (t < 0.02 || l < 0.012) c *= 0.62; const z = l / w + 0.3 * q; return c + 30 * step(0.32, 0.38, z) * (1 - step(0.55, 0.61, z));
    }
    const H = h - 2 * t0, n = Math.max(1, Math.round(H / 0.36)), y = (b / H) * n, f = (y - Math.floor(y)) * (H / n), s = Math.floor(y); let c = 54 + 34 * (f / (H / n)) + 10 * (b / H);
    if (s && f < Math.max(0.018, 1.5 * px)) c = 132; else { const g = 0.105, i = Math.floor((l + 0.03) / g), x = Math.abs((l + 0.03) / g - i - 0.5) * g, tall = 0.1 + 0.07 * (((i * 7 + s * 5 + k * 3) % 5) / 4), y0 = f - (s ? 0.018 : 0); if ((i * 3 + s * 2 + k) % 6 && x < 0.036 && y0 < tall && y0 > 0) c += 22 + 26 * Math.sqrt(1 - x / 0.036); }
    if (t < 0.02 || l < 0.012) c *= 0.62; const z = l / w + 0.45 * (b / h); return c + 40 * step(0.32, 0.36, z) * (1 - step(0.5, 0.54, z)) + 22 * step(0.58, 0.6, z) * (1 - step(0.63, 0.65, z));
  }
  // where the handle goes and how large it is
  function handle(grip, d, none) {
    const wide = d.w > d.h * 0.9, k = d.k[0] || (none && !d.r && d.h > 0.12 && (wide ? [0, 0, 0, 0, d.w / 2, d.h - 0.06, 1] : [0, 0, 0, 0, d.w - 0.05, d.z > 1.1 ? 0.14 : d.h - 0.16, 0])); if (!k || !grip || grip === 'Push to open') return null; const across = k[6] === 1, c = { u: k[4], v: k[5], across };
    if (grip === 'Knob') return { ...c, t: 'knob' };
    if (grip === 'Cut-out grip') { const tall = d.h > 1.3 && !across; return { t: 'cut', side: tall ? (k[4] > d.w / 2 ? 'r' : 'l') : d.z + d.h > 1.45 && d.z > 1.1 ? 'b' : 't', half: tall ? 0.09 : Math.min(0.075, d.w * 0.3), u: d.w / 2, v: k[5] }; }
    const L = grip === 'Short bar' ? 0.14 : across ? Math.min(1, d.w * 0.72) : Math.min(1.1, d.h * 0.62);
    return across ? { ...c, t: 'bar', u: d.w / 2, L: Math.min(L, d.w - 0.06) } : { ...c, t: 'bar', L, v: Math.min(d.h - L / 2 - 0.05, Math.max(L / 2 + 0.05, k[5])) };
  }
  function apply(o, fr, style, grip, sheen, tops) {
    const { w: W, h: H, n } = o, copy = (a) => new Uint8ClampedArray(a), r = { ...o, W: copy(o.W), K: copy(o.K), A: copy(o.A), B: copy(o.B), G: copy(o.G) }, S0 = o.W, K0 = o.K;
    if (fr && (style || grip)) {
      const N = fr.N, D = fr.d.map((d) => { const q = d.q.map((v, i) => v * (i % 2 ? H : W)), m = maps(q, d.w, d.h); return { ...d, q, ...m, px: d.w / Math.max(1, Math.hypot(q[2] - q[0], q[3] - q[1])) }; });
      const none = !D.some((d) => d.k.length), some = D.some(glassy);
      const box = (P) => { const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]); return [Math.max(0, Math.floor(Math.min(...xs))), Math.max(0, Math.floor(Math.min(...ys))), Math.min(W - 1, Math.ceil(Math.max(...xs))), Math.min(H - 1, Math.ceil(Math.max(...ys)))]; };
      const at = (p) => { const x = Math.round(p[0]), y = Math.round(p[1]); return x < 0 || y < 0 || x >= W || y >= H ? -1 : y * W + x; };
      const put = (a, i, v) => { a[i] = v[0]; a[i + 1] = v[1]; a[i + 2] = v[2]; }, own = (d, i) => { r.A[i] = d.m === 1 ? 255 : 0; r.A[i + 1] = d.m === 2 ? 255 : 0; r.A[i + 2] = r.B[i] = r.B[i + 1] = r.B[i + 2] = 0; };
      // take the photographed handles away: the light on either side is carried across
      if (grip) for (const d of D) for (const k of d.k) {
        const e1 = 1.6 * d.px, u0 = k[0] - e1, v0 = k[1] - 0.012, u1 = k[2] + e1, v1 = k[3] + 0.012, a = k[6] === 1, [x0, y0, x1, y1] = box([d.to(u0, v0), d.to(u1, v0), d.to(u1, v1), d.to(u0, v1)]), e = Math.max(0.004, 1.2 * d.px);
        for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
          const p = y * W + x, i = p * 4; if (!N[p] && o.B[i] < 40) continue; const [u, v] = d.back(x + 0.5, y + 0.5); if (u < u0 || u > u1 || v < v0 || v > v1) continue;
          const f = N[p] ? D[N[p] - 1] : d, P = a ? [at(d.to(u, v0 - e)), at(d.to(u, v1 + e))] : [at(d.to(u0 - e, v)), at(d.to(u1 + e, v))], ok = P.map((q) => q >= 0 && N[q] === N[p] && o.B[q * 4] < 40), t = !ok[0] ? 1 : !ok[1] ? 0 : a ? (v - v0) / (v1 - v0) : (u - u0) / (u1 - u0); if (!ok[0] && !ok[1]) continue;
          const A = P[ok[0] ? 0 : 1] * 4, B = P[ok[1] ? 1 : 0] * 4; for (const [to, from] of [[r.W, S0], [r.K, K0], [r.G, o.G]]) for (let c = 0; c < 3; c++) to[i + c] = from[A + c] * (1 - t) + from[B + c] * t; own(f, i);
        }
      }
      D.forEach((d, k) => {
        const [x0, y0, x1, y1] = box([0, 2, 4, 6].map((j) => [d.q[j], d.q[j + 1]])), id = k + 1, gl = style === 'Glass' && (some ? glassy(d) : d.h > 0.15), h = handle(grip, d, none), sty = style === 'Glass' ? (gl ? '' : 'Frame') : style, flat = d.r && style && style !== 'Fluted', half = Math.max(0.0068, 1.15 * d.px);
        for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
          const p = y * W + x; if (N[p] !== id) continue; const i = p * 4, [u, v] = d.back(x + 0.5, y + 0.5);
          if (flat) { let a = 0, b = 0, c = 0, e = 0, m = 0; for (let j = -4; j < 4; j++) { const q = at(d.to(u + (d.r * (j + 0.5)) / 8, v)); if (q < 0 || !N[q]) continue; a += S0[q * 4]; b += S0[q * 4 + 1]; c += S0[q * 4 + 2]; e += K0[q * 4]; m++; } if (m) { put(r.W, i, [a / m + 6, b / m + 6, c / m + 6]); put(r.K, i, [e / m, e / m, e / m]); own(d, i); } }
          let s = 1; if (sty && sty !== 'Flat' && !(sty === 'Fluted' && d.r)) s = shade(sty, u, v, d.w, d.h, d.px);
          if (gl) { const c = glass(u, v, d.w, d.h, k, d.px); if (c) { r.W[i] = r.K[i] = c + 8; r.W[i + 1] = r.K[i + 1] = c + 2; r.W[i + 2] = r.K[i + 2] = c - 6; r.A[i] = r.A[i + 1] = r.A[i + 2] = r.B[i] = r.B[i + 1] = r.B[i + 2] = 0; r.A[i + 3] = 254; } else { const m = Math.min(u, v, d.w - u, d.h - v); s = m > 0.05 ? 1.03 : 1; } }
          if (h) {
            let c = 9, sh = 1; // c: across the handle, -1 to 1. sh: its shadow on the front
            if (h.t === 'bar') { const a = h.across ? u - h.u : v - h.v, b = h.across ? v - h.v : u - h.u, e = Math.abs(a) - h.L / 2; if (e < 0 && Math.abs(b) < half) c = b / half; else { const q = h.across ? b + 0.016 : b - 0.012, z = Math.abs(h.across ? a - 0.006 : a + 0.012) - h.L / 2; if (z < 0) sh = 1 - 0.3 * cl(1.6 - Math.abs(q) / half); } }
            else if (h.t === 'knob') { const R = Math.max(0.017, 2 * d.px), a = Math.hypot(u - h.u, v - h.v); if (a < R) c = ((u - h.u) - (v - h.v)) / R / 1.42; else sh = 1 - 0.34 * cl(1.5 - Math.hypot(u - h.u - 0.007, v - h.v + 0.012) / R); }
            else { const a = h.side === 't' || h.side === 'b' ? (u - h.u) / h.half : (v - h.v) / h.half, b = (h.side === 't' ? d.h - v : h.side === 'b' ? v : h.side === 'r' ? d.w - u : u) / 0.034, q = a * a + b * b; if (q < 1) { r.W[i] = r.W[i + 1] = r.W[i + 2] = r.K[i] = r.K[i + 1] = r.K[i + 2] = 24 + 20 * q; r.A[i] = r.A[i + 1] = r.A[i + 2] = r.B[i] = 0; continue; } if (q < 1.22) s *= 1.05; }
            if (c < 2) { const l = 0.5 + 0.5 * Math.sqrt(Math.max(0, 1 - c * c)) + 0.3 * Math.exp(-((c + 0.35) ** 2) * 14); put(r.W, i, [225 * l, 223 * l, 219 * l]); put(r.K, i, [14, 14, 14]); r.A[i] = r.A[i + 1] = r.A[i + 2] = r.B[i + 1] = r.B[i + 2] = 0; r.B[i] = 255; continue; }
            s *= sh;
          }
          if (s !== 1) { const e = Math.pow(s, 0.62); for (let c = 0; c < 3; c++) { r.W[i + c] *= e; r.K[i + c] *= e; } }
        }
      });
    }
    if (sheen) for (let p = 0; p < n; p++) {
      const i = p * 4, a = (r.A[i] + r.A[i + 1] + (tops ? r.A[i + 2] : 0)) / 255; if (a < 0.02) continue; const x = (p % W) / W, y = Math.floor(p / W) / H, on = tops || (fr ? fr.N[p] : r.A[i] > 200) ? 1 : 0.12;
      if (sheen === 1) { const z = x + 0.16 * y, g = step(0.2, 0.225, z) * (1 - step(0.36, 0.385, z)) + 0.55 * step(0.41, 0.42, z) * (1 - step(0.455, 0.465, z)) + 0.8 * step(0.68, 0.7, z) * (1 - step(0.85, 0.87, z)), t = 0.35 + 0.65 * cl(1.25 - 1.3 * Math.abs(y - 0.42)), k = a * on * (7 + 58 * g * t), dim = 1 - 0.13 * a * on * (1 - g); for (let c = 0; c < 3; c++) { r.W[i + c] = r.W[i + c] * dim + k * 0.8; r.K[i + c] = r.K[i + c] * (1 + 0.3 * a) + k; } }
      else { const m = 0.55; for (let c = 0; c < 3; c++) { r.K[i + c] *= 1 - m * a; r.W[i + c] = r.W[i + c] * (1 - 0.3 * a) + 205 * 0.3 * a * (r.W[i + c] / 235); } if (sheen === -2) r.G[i] = r.G[i] * (1 - a) + 128 * a; }
    }
    return r;
  }
  // which of the choices can be seen in a room picture
  const seen = (d) => ({ style: d.length > 0, grip: d.some((x) => x.k.length) || d.some((x) => !x.r && x.h > 0.12) });
  root.FRONTS = { apply, seen };
})(typeof window !== 'undefined' ? window : globalThis);
