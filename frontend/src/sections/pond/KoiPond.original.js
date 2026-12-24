import * as Gl from 'react';
import * as jl from 'react/jsx-runtime';

// Original KoiPond renderer extracted from the supplied demo bundle.
const f = (value, name) =>
  Object.defineProperty(value, 'name', { value: name, configurable: true });
const Zt = Math.PI * 2,
  Ol = 10,
  $n = 12,
  fc = 8,
  nc = [0.46, 0.84, 1, 1, 0.92, 0.78, 0.6, 0.42, 0.27, 0.16],
  Kr = [0.55, -0.4, 0.24, -0.2, 0.3];
function Wn(D) {
  let G = (D | 0) + 1831565813;
  return () => {
    G = (G + 1831565813) | 0;
    let X = Math.imul(G ^ (G >>> 15), 1 | G);
    return (
      (X = (X + Math.imul(X ^ (X >>> 7), 61 | X)) ^ X),
      ((X ^ (X >>> 14)) >>> 0) / 4294967296
    );
  };
}
f(Wn, 'mulberry');
let oa = null;
function iu(D, G) {
  try {
    if (!oa) {
      const m = document.createElement('canvas');
      ((m.width = m.height = 1), (oa = m.getContext('2d', { willReadFrequently: !0 })));
    }
    if (
      !oa ||
      (oa.clearRect(0, 0, 1, 1),
      (oa.fillStyle = 'rgba(1,2,3,0.5)'),
      (oa.fillStyle = D),
      oa.fillStyle === 'rgba(1, 2, 3, 0.5)')
    )
      return G;
    oa.fillRect(0, 0, 1, 1);
    const X = oa.getImageData(0, 0, 1, 1).data;
    return X[3] === 0 ? G : [X[0] / 255, X[1] / 255, X[2] / 255];
  } catch {
    return G;
  }
}
f(iu, 'toRgb');
const il = f((D, G, X) => (D < G ? G : D > X ? X : D), 'clamp'),
  nl = f(
    (D, G, X) => [D[0] + (G[0] - D[0]) * X, D[1] + (G[1] - D[1]) * X, D[2] + (G[2] - D[2]) * X],
    'mixRgb',
  ),
  Kt = f(
    (D, G = 1) =>
      `rgba(${Math.round(il(D[0], 0, 1) * 255)},${Math.round(il(D[1], 0, 1) * 255)},${Math.round(il(D[2], 0, 1) * 255)},${G})`,
    'css',
  ),
  pe = [0, 0, 0],
  sa = [1, 1, 1],
  gh = 'attribute vec2 aPos; void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }',
  Sh = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform float uDpr;
uniform float uU;
uniform float uFeather;
uniform float uRadius;
uniform float uCell;
uniform float uPh[5];
uniform float uDrift;
uniform vec4 uRip[${$n}];
uniform vec3 uBend[${fc}];
uniform vec3 uTint;
uniform vec3 uLight;
uniform sampler2D uUnder;
uniform sampler2D uTop;
const float TAU = 6.28318530718;

vec2 hash2(vec2 p) { return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
float cells(vec2 q, float ph) {
  vec2 n = floor(q); vec2 f = fract(q);
  float f1 = 8.0; float f2 = 8.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = 0.5 + 0.4 * sin(ph + TAU * hash2(n + g));
      float d = length(g + o - f);
      if (d < f1) { f2 = f1; f1 = d; } else if (d < f2) { f2 = d; }
    }
  }
  return f2 - f1;
}
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnoise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float sdBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y * uDpr - gl_FragCoord.y) / uDpr;
  vec2 disp = vec2(0.0);
  float glint = 0.0;
  for (int k = 0; k < ${$n}; k++) {
    vec4 r = uRip[k];
    if (r.z >= 0.0) {
      vec2 dv = p - r.xy;
      float d = length(dv) + 0.001;
      float x = d - r.z * uU * 135.0;
      float w = uU * (20.0 + r.z * 16.0);
      float env = exp(-x * x / (w * w));
      float amp = r.w * exp(-r.z * 1.15) * smoothstep(0.0, 0.12, r.z);
      float ph = x * 0.36 / uU;
      disp += dv / d * sin(ph) * env * amp;
      glint += cos(ph) * env * amp;
    }
  }
  vec2 bend = vec2(0.0);
  for (int k = 0; k < ${fc}; k++) {
    vec3 f = uBend[k];
    vec2 dv = p - f.xy;
    float rr = uU * 46.0;
    bend += dv * exp(-dot(dv, dv) / (rr * rr)) * f.z;
  }
  vec2 sway = vec2(sin(p.y * 0.021 / uU + uDrift), cos(p.x * 0.019 / uU - uDrift)) * 1.6 * uU;
  vec2 uvU = (p + disp * 8.0 * uU + sway) / uRes;
  vec3 under = texture2D(uUnder, uvU).rgb;

  vec2 cp = (p + disp * 14.0 * uU + bend) / uCell;
  vec2 orbit = vec2(cos(uDrift), sin(uDrift)) * 0.7;
  cp += 0.2 * vec2(sin(cp.y * 1.3 + uDrift), sin(cp.x * 1.1 - uDrift));
  cp += 0.46 * (vec2(vnoise(cp * 1.9 + orbit), vnoise(cp * 1.9 + 7.3 - orbit)) - 0.5);
  cp += 0.05 * (vec2(vnoise(cp * 5.1 - orbit), vnoise(cp * 5.1 + 3.1 + orbit)) - 0.5);
  float e1 = cells(cp, uPh[0]);
  float e2 = cells(cp * 0.61 + vec2(3.7, 1.9), uPh[1]);
  float v1 = smoothstep(0.22, 0.75, vnoise(cp * 1.1 + orbit * 0.6 + 4.0));
  float v2 = smoothstep(0.25, 0.8, vnoise(cp * 0.8 - orbit * 0.6 + 9.0));
  float lines = exp(-e1 * e1 * 150.0) * (0.3 + 0.62 * v1) + exp(-e2 * e2 * 300.0) * (0.18 + 0.5 * v2);
  float glow = exp(-e1 * e1 * 11.0) * (0.4 + 0.45 * v1) + exp(-e2 * e2 * 18.0) * (0.22 + 0.35 * v2);
  vec3 col = mix(under, uTint, 0.1);
  col *= 0.8 + 0.7 * glow;
  col += uLight * (lines * 0.47 + glow * glow * 0.08);
  col += uLight * glint * 0.2;
  col *= 1.0 + glint * 0.25;
  col = min(col, max(under * 1.05, vec3(0.9)));

  vec4 top = texture2D(uTop, (p + disp * 3.0 * uU + sway * 0.6) / uRes);
  col = col * (1.0 - top.a) + top.rgb * (1.0 + lines * 0.12);

  float f = max(uFeather, 0.001);
  float e = -sdBox(p - uRes * 0.5, uRes * 0.5, min(uRadius, min(uRes.x, uRes.y) * 0.5));
  float n = vnoise(p * 0.05 / uU) * 0.65 + vnoise(p * 0.13 / uU) * 0.35;
  float a = uFeather > 0.0 ? smoothstep(0.15 * f, 1.45 * f, e + (n - 0.5) * 0.3 * f) : step(0.0, e);
  col = mix(col, mix(uTint, uLight, 0.62), (1.0 - smoothstep(0.0, 3.2 * f, e)) * 0.45 * step(0.001, uFeather));
  col = clamp(col, 0.0, 1.0);
  gl_FragColor = vec4(col * a, a);
}`;
function bh({
  count: D = 5,
  colors: G = ['#f6f1e7', '#f07a1e', '#d9391f', '#f4b63c', '#26262b'],
  tint: X = '#33592f',
  light: m = '#f1ffd9',
  pad: I = '#6fae5c',
  petals: W = ['#ffffff', '#f7bfd6', '#cdbdf2'],
  speed: bt = 1,
  interactive: Mt = !0,
  demo: K = !1,
  seed: p = 7,
  loop: L = 40,
  feather: zt = 18,
  radius: Rt = 36,
  plants: hl = !0,
  maxDpr: gl = 1.5,
  paused: xl = !1,
  label: Ul = 'Koi pond',
  onRipple: _e,
  children: ee,
  className: Sl,
  style: Jl,
}) {
  const St = Gl.useRef(null),
    Nl = Gl.useRef(null),
    Hl = Gl.useRef(null),
    bl = Gl.useRef(null),
    Tl = Gl.useRef({ speed: bt, interactive: Mt, demo: K, paused: xl, onRipple: _e });
  Tl.current = { speed: bt, interactive: Mt, demo: K, paused: xl, onRipple: _e };
  const [ze, ae] = Gl.useState(!1),
    Ft = Gl.useRef({ x: 0.5, y: 0.5 }),
    Qe = G.join('|'),
    je = W.join('|');
  (Gl.useEffect(() => {
    var lf;
    const N = St.current,
      k = Nl.current;
    if (!N || !k) return;
    let r = !1;
    const M =
      typeof matchMedia == 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;
    let B = !!M && M.matches;
    const H = f(() => {
      B = !!M && M.matches;
    }, 'onMq');
    (lf = M == null ? void 0 : M.addEventListener) == null || lf.call(M, 'change', H);
    const j = iu(X, [0.114, 0.353, 0.169]),
      st = iu(m, [0.945, 1, 0.851]),
      ut = iu(I, [0.435, 0.682, 0.361]),
      ql = (G.length ? G : ['#f6f1e7']).map((o) => iu(o, [0.96, 0.94, 0.9])),
      Xt = (W.length ? W : ['#ffffff']).map((o) => iu(o, [1, 1, 1])),
      Re = '#f4d640',
      Vu = ['#3f4a44', '#1c2620', '#5a5a2a'],
      ou = '#b9d94c',
      Xa = f((o) => ql[o % ql.length], 'koi'),
      pl = Math.max(4, L),
      Ku = Math.round(il(D, 0, 12));
    let Dt = 0,
      Bt = 0,
      w = 1,
      Qt = 1;
    const ue = document.createElement('canvas'),
      Qa = document.createElement('canvas'),
      De = document.createElement('canvas'),
      su = ue.getContext('2d');
    let O = null,
      wu = null,
      me = null,
      Le = null,
      _l = null,
      Vt = {},
      ol = null,
      Oe = null,
      Ju = null;
    function Fn() {
      try {
        if (
          ((O = k.getContext('webgl', {
            premultipliedAlpha: !0,
            alpha: !0,
            antialias: !1,
            powerPreference: 'low-power',
          })),
          !O)
        )
          return !1;
        const o = f((x, V) => {
          const Y = O.createShader(x);
          if (
            (O.shaderSource(Y, V), O.compileShader(Y), !O.getShaderParameter(Y, O.COMPILE_STATUS))
          )
            throw new Error(O.getShaderInfoLog(Y) || 'shader');
          return Y;
        }, 'mk');
        if (
          ((me = O.createProgram()),
          O.attachShader(me, o(O.VERTEX_SHADER, gh)),
          O.attachShader(me, o(O.FRAGMENT_SHADER, Sh)),
          O.linkProgram(me),
          !O.getProgramParameter(me, O.LINK_STATUS))
        )
          throw new Error('link');
        O.useProgram(me);
        const S = O.createBuffer();
        (O.bindBuffer(O.ARRAY_BUFFER, S),
          O.bufferData(
            O.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
            O.STATIC_DRAW,
          ));
        const U = O.getAttribLocation(me, 'aPos');
        (O.enableVertexAttribArray(U), O.vertexAttribPointer(U, 2, O.FLOAT, !1, 0, 0), (Vt = {}));
        for (const x of [
          'uRes',
          'uDpr',
          'uU',
          'uFeather',
          'uRadius',
          'uCell',
          'uPh',
          'uDrift',
          'uRip',
          'uBend',
          'uTint',
          'uLight',
          'uUnder',
          'uTop',
        ])
          Vt[x] = O.getUniformLocation(me, x);
        const T = f((x) => {
          const V = O.createTexture();
          return (
            O.activeTexture(O.TEXTURE0 + x),
            O.bindTexture(O.TEXTURE_2D, V),
            O.texParameteri(O.TEXTURE_2D, O.TEXTURE_MIN_FILTER, O.LINEAR),
            O.texParameteri(O.TEXTURE_2D, O.TEXTURE_MAG_FILTER, O.LINEAR),
            O.texParameteri(O.TEXTURE_2D, O.TEXTURE_WRAP_S, O.CLAMP_TO_EDGE),
            O.texParameteri(O.TEXTURE_2D, O.TEXTURE_WRAP_T, O.CLAMP_TO_EDGE),
            V
          );
        }, 'tex');
        return (
          (Le = T(0)),
          (_l = T(1)),
          O.uniform1i(Vt.uUnder, 0),
          O.uniform1i(Vt.uTop, 1),
          O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1),
          O.disable(O.BLEND),
          !0
        );
      } catch {
        return ((O = null), !1);
      }
    }
    f(Fn, 'initGL');
    let ge = !(typeof window < 'u' && window.__koiPond2d === !0) && Fn();
    ge || (wu = k.getContext('2d'));
    let ne = !0;
    const ja = f((o) => {
        (o.preventDefault(), (ge = !1));
      }, 'onLost'),
      ra = f(() => {
        ((ge = Fn()), (ne = !0), We());
      }, 'onRestored');
    (k.addEventListener('webglcontextlost', ja), k.addEventListener('webglcontextrestored', ra));
    const Pt = Wn(p * 9973 + 11),
      Wu = [0, 1, 3, 2, 4, 0, 1, 3, 4, 2, 0, 1],
      Bl = [];
    for (let o = 0; o < Ku; o++) {
      const S = Wu[(o + ((p % 5) + 5)) % Wu.length],
        U = Math.max(1, Math.round(pl / (13 + Pt() * 9))) * (Pt() < 0.5 ? -1 : 1),
        T = Math.max(1, Math.abs(U)) * (Pt() < 0.5 ? 2 : 3) * (Pt() < 0.5 ? -1 : 1),
        x = [];
      let V = 0,
        Y = 0;
      const z = f((it, P, Z, et, $) => {
        for (let ft = 0; ft < P; ft++)
          x.push({
            i: Math.round(Z + (et - Z) * ((ft + Pt() * 0.8) / P)),
            off: (Pt() - 0.5) * 1.5,
            r: $ * (0.7 + Pt() * 0.6),
            c: it,
            sx: 1 + Pt() * 0.8,
          });
      }, 'blob');
      (S === 0
        ? ((V = 0), (Y = 0), z(2, 4, 0, 8, 0.085))
        : S === 1
          ? ((V = 1), (Y = 1), z(0, 3, 1, 8, 0.07))
          : S === 2
            ? ((V = 3), (Y = 3), z(1, 1, 3, 6, 0.04))
            : S === 3
              ? ((V = 0), (Y = 0), z(1, 3, 0, 7, 0.08), z(4, 3, 2, 8, 0.035))
              : ((V = 2), (Y = 0), z(0, 2, 0, 2, 0.06), z(0, 2, 5, 8, 0.05)),
        Bl.push({
          x: 0,
          y: 0,
          a: Pt() * Zt,
          v: 0,
          sp: new Float32Array(Ol * 2),
          size: 0.86 + Pt() * 0.3,
          kind: S,
          ph: Pt() * Zt,
          cx: 0.5 + (Pt() - 0.5) * 0.12,
          cy: 0.5 + (Pt() - 0.5) * 0.12,
          ax: 0.2 + Pt() * 0.14,
          ay: 0.17 + Pt() * 0.13,
          bx: 0.03 + Pt() * 0.06,
          by: 0.03 + Pt() * 0.06,
          m1: U,
          m2: T,
          p1: Pt() * Zt,
          p2: Pt() * Zt,
          p3: Pt() * Zt,
          p4: Pt() * Zt,
          fear: 0,
          away: 0,
          ox: Math.cos(o * 2.4) * (18 + o * 7),
          oy: Math.sin(o * 2.4) * (18 + o * 7),
          patches: x,
          base: V,
          fin: Y,
        }));
    }
    const La = f((o, S) => {
      const U = (Zt * S) / pl;
      return [
        (o.cx + o.ax * Math.sin(o.m1 * U + o.p1) + o.bx * Math.sin(o.m2 * U + o.p2)) * Dt,
        (o.cy + o.ay * Math.cos(o.m1 * U + o.p3) + o.by * Math.cos(o.m2 * U + o.p4)) * Bt,
      ];
    }, 'homeOf');
    let da = !1,
      Se = null,
      Ze = -1,
      fe = !0;
    const $u = 5 + Ol * 2,
      ru = f(
        () =>
          Bl.map((o) => {
            const S = new Float32Array($u);
            return ((S[0] = o.x), (S[1] = o.y), (S[2] = o.a), (S[3] = o.v), S.set(o.sp, 5), S);
          }),
        'savePose',
      ),
      Fu = f((o) => {
        Se &&
          Bl.forEach((S, U) => {
            const T = Se[U];
            ((S.x += (T[0] - S.x) * o),
              (S.y += (T[1] - S.y) * o),
              (S.a += Math.atan2(Math.sin(T[2] - S.a), Math.cos(T[2] - S.a)) * o),
              (S.v += (T[3] - S.v) * o));
            for (let x = 0; x < Ol * 2; x++) S.sp[x] += (T[5 + x] - S.sp[x]) * o;
            o >= 1 && (S.fear = 0);
          });
      }, 'easePose'),
      cc = f((o) => {
        for (const S of Bl) {
          const [U, T] = La(S, o),
            [x, V] = La(S, o + 0.3);
          ((S.x = U), (S.y = T), (S.a = Math.atan2(V - T, x - U)), (S.v = 30 * w));
          const Y = (ce(S) * 0.78) / (Ol - 1);
          for (let z = 0; z < Ol; z++)
            ((S.sp[z * 2] = S.x - Math.cos(S.a) * Y * z),
              (S.sp[z * 2 + 1] = S.y - Math.sin(S.a) * Y * z));
        }
        da = !0;
      }, 'seat'),
      ce = f((o) => 136 * w * o.size, 'LEN'),
      Et = [];
    let At = 0;
    const ie = f((o, S, U, T) => {
      var x, V;
      if (Et.length >= $n) {
        let Y = 0;
        for (let z = 1; z < Et.length; z++)
          Et[z].s * Math.exp(-(At - Et[z].t)) < Et[Y].s * Math.exp(-(At - Et[Y].t)) && (Y = z);
        Et.splice(Y, 1);
      }
      (Et.push({ x: o, y: S, t: At, s: U }),
        U >= 0.8 &&
          Bl.forEach((Y, z) => {
            const it = Y.x - o,
              P = Y.y - S,
              Z = Math.hypot(it, P);
            Z < 190 * w &&
              ((Y.fear = 0.9 + 0.5 * (1 - Z / (190 * w))),
              (Y.away = Math.atan2(P, it) + Math.sin(z * 7.3) * 0.5));
          }),
        T && (fe = !0),
        T &&
          Dt > 0 &&
          ((V = (x = Tl.current).onRipple) == null ||
            V.call(x, { x: il(o / Dt, 0, 1), y: il(S / Bt, 0, 1) })),
        We());
    }, 'drop');
    bl.current = { drop: ie, kick: f(() => We(), 'kick') };
    function Pu(o, S, U, T, x, V, Y, z) {
      const P = [];
      for (let Z = 0; Z < 9; Z++) {
        const et = (Z / 9) * Zt,
          $ = 1 + (Y() - 0.5) * z,
          ft = Math.cos(et) * T * $,
          F = Math.sin(et) * x * $;
        P.push(S + ft * Math.cos(V) - F * Math.sin(V), U + ft * Math.sin(V) + F * Math.cos(V));
      }
      o.beginPath();
      for (let Z = 0; Z <= 9; Z++) {
        const et = Z % 9,
          $ = (Z + 1) % 9,
          ft = (P[et * 2] + P[$ * 2]) / 2,
          F = (P[et * 2 + 1] + P[$ * 2 + 1]) / 2;
        Z === 0 ? o.moveTo(ft, F) : o.quadraticCurveTo(P[et * 2], P[et * 2 + 1], ft, F);
      }
      o.closePath();
    }
    f(Pu, 'blobPath');
    function ic() {
      ((Qa.width = ue.width), (Qa.height = ue.height));
      const o = Qa.getContext('2d');
      o.setTransform(Qt, 0, 0, Qt, 0, 0);
      const S = Wn(p * 131 + 5),
        U = nl(j, pe, 0.42),
        T = nl(j, sa, 0.08);
      ((o.fillStyle = Kt(nl(j, pe, 0.18))), o.fillRect(0, 0, Dt, Bt));
      for (let z = 0; z < 46; z++) {
        const it = S() * Dt,
          P = S() * Bt,
          Z = (40 + S() * 110) * w,
          et = o.createRadialGradient(it, P, 0, it, P, Z),
          $ = S() < 0.55 ? U : T;
        (et.addColorStop(0, Kt($, 0.5)),
          et.addColorStop(1, Kt($, 0)),
          (o.fillStyle = et),
          o.fillRect(it - Z, P - Z, Z * 2, Z * 2));
      }
      const x = [
        [0.105, 0.27, 34, 37, 0],
        [0.3, 0.74, 39, 35, 2],
        [0.77, 0.36, 48, 42, 1],
        [0.36, 0.93, 26, 20, 1],
        [0.62, 0.86, 22, 18, 0],
        [0.9, 0.56, 24, 28, 1],
      ];
      for (const [z, it, P, Z, et] of x) {
        const $ = (z + (S() - 0.5) * 0.04) * Dt,
          ft = (it + (S() - 0.5) * 0.04) * Bt,
          F = P * w * (0.9 + S() * 0.25),
          ct = Z * w * (0.9 + S() * 0.25),
          Jt = iu(Vu[et], [0.4, 0.45, 0.42]),
          pt = nl(Jt, j, 0.1);
        (o.save(),
          (o.shadowColor = 'rgba(0,0,0,0.75)'),
          (o.shadowBlur = 20 * w * Qt),
          (o.shadowOffsetX = 6 * w * Qt),
          (o.shadowOffsetY = 10 * w * Qt),
          Pu(o, $, ft, F, ct, S() * 3, S, 0.22));
        const kt = o.createRadialGradient(
          $ - F * 0.3,
          ft - ct * 0.35,
          F * 0.05,
          $,
          ft,
          Math.max(F, ct) * 1.1,
        );
        (kt.addColorStop(0, Kt(nl(pt, sa, 0.5))),
          kt.addColorStop(0.3, Kt(nl(pt, sa, 0.14))),
          kt.addColorStop(0.6, Kt(pt)),
          kt.addColorStop(1, Kt(nl(pt, pe, 0.7))),
          (o.fillStyle = kt),
          o.fill(),
          o.restore(),
          o.save(),
          (o.globalAlpha = 0.3),
          (o.fillStyle = Kt(nl(pt, sa, 0.75))),
          o.beginPath(),
          o.ellipse($ - F * 0.28, ft - ct * 0.36, F * 0.34, ct * 0.16, -0.5, 0, Zt),
          o.fill(),
          o.restore());
      }
      if (hl) {
        const z = Wn(p * 211 + 9),
          it = [
            [0, 0.2, 0.25, 8],
            [0.02, 0.44, 0, 12],
            [0, 0.7, -0.3, 9],
            [0.33, 1, -1.35, 9],
            [0.55, 0.99, -1.55, 12],
            [0.8, 1, -1.9, 9],
            [0.99, 0.63, Math.PI, 8],
            [0.13, 0.02, 1.2, 6],
          ];
        o.lineCap = 'round';
        for (const [P, Z, et, $] of it)
          for (let ft = 0; ft < $; ft++) {
            const F = et + (z() - 0.5) * 1,
              ct = (70 + z() * 120) * w,
              Jt = P * Dt + (z() - 0.5) * 16 * w,
              pt = Z * Bt + (z() - 0.5) * 30 * w,
              kt = F + (z() - 0.5) * 0.8,
              ht = Jt + Math.cos(kt) * ct,
              vt = pt + Math.sin(kt) * ct,
              ll = o.createLinearGradient(Jt, pt, ht, vt),
              Wt = nl(j, pe, 0.62 + z() * 0.26);
            (ll.addColorStop(0, Kt(Wt, 0.92)),
              ll.addColorStop(1, Kt(Wt, 0.35)),
              (o.strokeStyle = ll),
              (o.lineWidth = (1.1 + z() * 1.9) * w),
              o.beginPath(),
              o.moveTo(Jt, pt),
              o.quadraticCurveTo(Jt + Math.cos(F) * ct * 0.5, pt + Math.sin(F) * ct * 0.5, ht, vt),
              o.stroke());
          }
      }
      const V = iu(ou, [0.72, 0.85, 0.3]),
        Y = [
          [0.3, 0.06],
          [0.07, 0.42],
          [0.2, 0.6],
          [0.55, 0.08],
          [0.9, 0.88],
          [0.47, 0.9],
          [0.86, 0.3],
          [0.68, 0.7],
          [0.14, 0.72],
        ];
      for (const [z, it] of Y) {
        const P = (z + (S() - 0.5) * 0.05) * Dt,
          Z = (it + (S() - 0.5) * 0.05) * Bt,
          et = 26 + Math.floor(S() * 30);
        for (let $ = 0; $ < et; $++) {
          const ft = S() * Zt,
            F = Math.pow(S(), 0.7) * 46 * w;
          ((o.fillStyle = Kt(nl(V, j, S() * 0.35), 0.75 + S() * 0.25)),
            o.beginPath(),
            o.arc(
              P + Math.cos(ft) * F * 1.3,
              Z + Math.sin(ft) * F * 0.8,
              (0.9 + S() * 1.1) * w,
              0,
              Zt,
            ),
            o.fill());
        }
      }
    }
    f(ic, 'drawBed');
    function oc() {
      ((De.width = ue.width), (De.height = ue.height));
      const o = De.getContext('2d');
      if ((o.setTransform(Qt, 0, 0, Qt, 0, 0), o.clearRect(0, 0, Dt, Bt), !hl)) return;
      const S = Wn(p * 577 + 3),
        U = [
          [0.055, 0.07, 40],
          [0, 0.3, 30],
          [0.015, 0.63, 36],
          [0.045, 0.86, 44],
          [0.2, 0.97, 30],
          [0.27, 0.9, 26],
          [0.12, 0.99, 28],
          [0.44, 0.02, 30],
          [0.5, 0.06, 20],
          [0.74, 0.1, 30],
          [0.84, 0.03, 34],
          [0.94, 0.12, 46],
          [1, 0.36, 34],
          [0.985, 0.8, 30],
          [0.93, 0.86, 22],
          [0.955, 0.97, 30],
          [0.7, 0.99, 24],
        ];
      for (const [x, V, Y] of U) {
        const z = (x + (S() - 0.5) * 0.02) * Dt,
          it = (V + (S() - 0.5) * 0.02) * Bt,
          P = Y * w * (0.9 + S() * 0.25),
          Z = S() * Zt,
          et = 0.22 + S() * 0.2,
          $ = (S() - 0.5) * 0.16,
          ft = $ > 0 ? nl(ut, sa, $) : nl(ut, pe, -$);
        (o.save(),
          o.translate(z, it),
          o.rotate(Z),
          (o.shadowColor = 'rgba(0,0,0,0.42)'),
          (o.shadowBlur = 12 * w * Qt),
          (o.shadowOffsetX = 3 * w * Qt),
          (o.shadowOffsetY = 6 * w * Qt),
          o.beginPath(),
          o.moveTo(0, 0),
          o.arc(0, 0, P, et / 2, Zt - et / 2),
          o.closePath());
        const F = o.createRadialGradient(-P * 0.2, -P * 0.2, P * 0.1, 0, 0, P);
        (F.addColorStop(0, Kt(nl(ft, sa, 0.2))),
          F.addColorStop(0.8, Kt(ft)),
          F.addColorStop(1, Kt(nl(ft, pe, 0.16))),
          (o.fillStyle = F),
          o.fill(),
          (o.shadowColor = 'transparent'),
          (o.strokeStyle = Kt(nl(ft, sa, 0.35), 0.5)),
          (o.lineWidth = 0.8 * w));
        for (let ct = 1; ct < 10; ct++) {
          const Jt = et / 2 + ((Zt - et) * ct) / 10;
          (o.beginPath(),
            o.moveTo(0, 0),
            o.lineTo(Math.cos(Jt) * P * 0.92, Math.sin(Jt) * P * 0.92),
            o.stroke());
        }
        o.restore();
      }
      const T = [
        [0.035, 0.09, 17, 0],
        [0.1, 0.83, 24, 0],
        [0.9, 0.16, 22, 1],
        [0.19, 0.95, 16, 1],
        [0.445, 0.03, 18, 2],
        [0.965, 0.8, 16, 2],
      ];
      for (const [x, V, Y, z] of T) {
        const it = x * Dt,
          P = V * Bt,
          Z = Y * w,
          et = Xt[z % Xt.length];
        (o.save(),
          o.translate(it, P),
          o.rotate(S() * Zt),
          (o.shadowColor = 'rgba(0,0,0,0.35)'),
          (o.shadowBlur = 8 * w * Qt),
          (o.shadowOffsetY = 3 * w * Qt));
        for (let $ = 0; $ < 3; $++) {
          const ft = $ === 0 ? 9 : $ === 1 ? 7 : 5,
            F = Z * (1 - $ * 0.27);
          for (let ct = 0; ct < ft; ct++) {
            const Jt = (ct / ft) * Zt + $ * 0.35;
            (o.save(),
              o.rotate(Jt),
              o.beginPath(),
              o.moveTo(0, 0),
              o.quadraticCurveTo(F * 0.5, -F * 0.3, F, 0),
              o.quadraticCurveTo(F * 0.5, F * 0.3, 0, 0));
            const pt = o.createLinearGradient(0, 0, F, 0);
            (pt.addColorStop(0, Kt(nl(et, pe, 0.1 - $ * 0.03))),
              pt.addColorStop(1, Kt(nl(et, sa, 0.25 + $ * 0.2))),
              (o.fillStyle = pt),
              o.fill(),
              o.restore(),
              $ === 0 && ct === 0 && (o.shadowColor = 'transparent'));
          }
          o.shadowColor = 'transparent';
        }
        ((o.fillStyle = Re), o.beginPath(), o.arc(0, 0, Z * 0.2, 0, Zt), o.fill(), o.restore());
      }
    }
    f(oc, 'drawTop');
    function Pn() {
      ((ol = document.createElement('canvas')), (ol.width = k.width), (ol.height = k.height));
      const o = ol.getContext('2d'),
        S = zt * 0.9,
        U = Math.min(Rt, Math.min(Dt, Bt) / 2);
      (o.setTransform(Qt, 0, 0, Qt, 0, 0),
        (o.fillStyle = '#000000'),
        zt > 0 &&
          ((o.shadowColor = '#000000'),
          (o.shadowBlur = S * Qt),
          (o.shadowOffsetX = Dt * 3 * Qt),
          o.translate(-Dt * 3, 0)));
      const T = S,
        x = S,
        V = Dt - S * 2,
        Y = Bt - S * 2;
      (o.beginPath(),
        o.moveTo(T + U, x),
        o.arcTo(T + V, x, T + V, x + Y, U),
        o.arcTo(T + V, x + Y, T, x + Y, U),
        o.arcTo(T, x + Y, T, x, U),
        o.arcTo(T, x, T + V, x, U),
        o.closePath(),
        o.fill());
    }
    f(Pn, 'drawMask');
    function xe() {
      const o = N.getBoundingClientRect(),
        S = Math.max(1, Math.round(o.width)),
        U = Math.max(1, Math.round(o.height)),
        T = il(Math.min(window.devicePixelRatio || 1, gl), 0.5, 3),
        x = Math.min(T, Math.sqrt(16e5 / (S * U)));
      if (S === Dt && U === Bt && x === Qt) return;
      const V = Dt ? S / Dt : 1,
        Y = Bt ? U / Bt : 1;
      if (
        ((Dt = S),
        (Bt = U),
        (Qt = x),
        (w = il(Math.sqrt(Dt * Bt) / 590, 0.42, 1.7)),
        (k.width = Math.round(Dt * Qt)),
        (k.height = Math.round(Bt * Qt)),
        (ue.width = k.width),
        (ue.height = k.height),
        ic(),
        oc(),
        (ne = !0),
        ge || Pn(),
        !da)
      )
        cc(At);
      else
        for (const z of Bl) {
          ((z.x *= V), (z.y *= Y));
          for (let it = 0; it < Ol; it++) ((z.sp[it * 2] *= V), (z.sp[it * 2 + 1] *= Y));
        }
      for (const z of Et) ((z.x *= V), (z.y *= Y));
      ((Se = null), (Ze = -1), (fe = !0), We());
    }
    f(xe, 'resize');
    const Ut = { x: 0, y: 0, inside: !1, lastMove: -10, lx: 0, ly: 0 };
    let Ue = 0;
    const Ve = f((o) => {
        const S = N.getBoundingClientRect();
        return [o.clientX - S.left, o.clientY - S.top];
      }, 'local'),
      ha = f((o) => {
        if (!Tl.current.interactive) return;
        const [S, U] = Ve(o),
          T = Math.hypot(S - Ut.x, U - Ut.y);
        ((Ut.x = S),
          (Ut.y = U),
          (Ut.inside = !0),
          T > 2 && (Ut.lastMove = du()),
          !B &&
            Math.hypot(S - Ut.lx, U - Ut.ly) > 34 * w &&
            ((Ut.lx = S), (Ut.ly = U), ie(S, U, 0.3, !1)));
      }, 'onMove'),
      Ke = f((o) => {
        if (!Tl.current.interactive) return;
        const S = o.target;
        if (S && S !== N && S.closest && S.closest('a,button,input,select,textarea,[role=button]'))
          return;
        const [U, T] = Ve(o);
        ((Ut.x = Ut.lx = U),
          (Ut.y = Ut.ly = T),
          (Ut.inside = !0),
          (Ut.lastMove = du()),
          (Ft.current = { x: il(U / Dt, 0, 1), y: il(T / Bt, 0, 1) }),
          ie(U, T, B ? 0.8 : 1, !0));
      }, 'onDown'),
      It = f(() => {
        Ut.inside = !1;
      }, 'onLeave'),
      Iu = f((o) => {
        o.pointerType !== 'mouse' && (Ut.inside = !1);
      }, 'onUp');
    (N.addEventListener('pointermove', ha),
      N.addEventListener('pointerdown', Ke),
      N.addEventListener('pointerleave', It),
      N.addEventListener('pointerup', Iu),
      N.addEventListener('pointercancel', It));
    const du = f(() => performance.now() / 1e3, 'now');
    function we(o) {
      const S = At;
      At += o;
      for (let Y = Et.length - 1; Y >= 0; Y--) At - Et[Y].t > 4.2 && Et.splice(Y, 1);
      if (Tl.current.demo) {
        const Y = Math.max(1, Math.round(pl / 3.4)),
          z = Math.floor((S / pl) * Y - 0.15),
          it = Math.floor((At / pl) * Y - 0.15);
        if (it !== z) {
          const P = ((it % Y) + Y) % Y,
            Z = Wn(p * 31 + P * 101);
          ie((0.24 + Z() * 0.52) * Dt, (0.26 + Z() * 0.48) * Bt, 1, !1);
        }
      }
      const U = Tl.current.interactive && Ut.inside && du() - Ut.lastMove > 0.55,
        T = 46 * w;
      let x = !1;
      for (let Y = 0; Y < Bl.length; Y++) {
        const z = Bl[Y],
          it = ce(z);
        let P, Z;
        U ? ((P = Ut.x + z.ox * w), (Z = Ut.y + z.oy * w)) : ([P, Z] = La(z, At));
        let et = P - z.x,
          $ = Z - z.y;
        const ft = Math.hypot(et, $);
        let F,
          ct,
          Jt = 2.4;
        if (z.fear > 0) {
          z.fear -= o;
          let ht = Math.cos(z.away),
            vt = Math.sin(z.away);
          const ll = Dt * 0.08,
            Wt = Bt * 0.1;
          (((z.x < ll && ht < 0) || (z.x > Dt - ll && ht > 0)) && (ht = -ht * 0.7),
            ((z.y < Wt && vt < 0) || (z.y > Bt - Wt && vt > 0)) && (vt = -vt * 0.7),
            (z.away = Math.atan2(vt, ht)),
            (F = z.away),
            (ct = T * (2.2 + 3.2 * il(z.fear, 0, 1))),
            (Jt = 9));
        } else {
          for (let ht = 0; ht < Bl.length; ht++)
            if (ht !== Y) {
              const vt = z.x - Bl[ht].x,
                ll = z.y - Bl[ht].y,
                Wt = Math.hypot(vt, ll);
              if (Wt < 60 * w && Wt > 0.01) {
                const Nt = ((60 * w - Wt) / Wt) * 0.9;
                ((et += vt * Nt), ($ += ll * Nt));
              }
            }
          ((F = Math.atan2($, et)),
            (ct = il(ft * 0.85, T * 0.35, T * 2.1)),
            U &&
              ft < 30 * w &&
              ((ct = T * 0.22), (F += Math.sin(At * 1.3 + Y * 2.1) * 1.2), (x = !0)));
        }
        let pt = F - z.a;
        ((pt = Math.atan2(Math.sin(pt), Math.cos(pt))),
          (z.a += il(pt, -Jt * o, Jt * o)),
          (z.v += (ct - z.v) * Math.min(1, o * (z.fear > 0 ? 7 : 2.2))),
          (z.x += Math.cos(z.a) * z.v * o),
          (z.y += Math.sin(z.a) * z.v * o));
        const kt = (it * 0.78) / (Ol - 1);
        ((z.sp[0] = z.x), (z.sp[1] = z.y));
        for (let ht = 1; ht < Ol; ht++) {
          const vt = z.sp[ht * 2] - z.sp[ht * 2 - 2],
            ll = z.sp[ht * 2 + 1] - z.sp[ht * 2 - 1],
            Wt = Math.hypot(vt, ll) || 1;
          ((z.sp[ht * 2] = z.sp[ht * 2 - 2] + (vt / Wt) * kt),
            (z.sp[ht * 2 + 1] = z.sp[ht * 2 - 1] + (ll / Wt) * kt));
        }
      }
      (U || Ut.inside) && (fe = !0);
      const V = Math.floor(At / pl);
      if (V !== Math.floor(S / pl))
        (!fe && Se && Ze >= 3
          ? Fu(1)
          : !fe && V <= 3
            ? ((Se = ru()), (Ze = V))
            : fe && ((Se = null), (Ze = -1)),
          !Se && !fe && V > 3 && ((Se = ru()), (Ze = 3)),
          (fe = !1));
      else if (!fe && Se && Ze >= 3) {
        const Y = (V + 1) * pl - At;
        if (Y < 1) {
          const z = o / Math.max(Y, o);
          Fu(Math.min(1, z * z * 0.5 + z * 0.5));
        }
      }
      U && x && !B && ((Ue -= o), Ue <= 0 && ((Ue = 1.1), ie(Ut.x, Ut.y, 0.28, !1)));
    }
    f(we, 'step');
    const nt = new Float32Array(Ol * 2),
      wt = new Float32Array(Ol * 2);
    function tn(o, S, U) {
      const T = S.length / 2;
      U ? o.moveTo(S[0], S[1]) : o.lineTo(S[0], S[1]);
      for (let x = 1; x < T - 1; x++)
        o.quadraticCurveTo(
          S[x * 2],
          S[x * 2 + 1],
          (S[x * 2] + S[x * 2 + 2]) / 2,
          (S[x * 2 + 1] + S[x * 2 + 3]) / 2,
        );
      o.lineTo(S[T * 2 - 2], S[T * 2 - 1]);
    }
    f(tn, 'smooth');
    function In(o, S) {
      const U = ce(S),
        T = U * 0.108,
        x = Math.round(pl * 1.5) / pl,
        V = Zt * x * At + S.ph,
        Y = il(S.v / (46 * w), 0.25, 2.6),
        z = U * 0.034 * (0.55 + 0.45 * Y);
      for (let q = 0; q < Ol; q++) {
        const rt = Math.max(0, q - 1),
          xt = Math.min(Ol - 1, q + 1);
        let Zl = S.sp[rt * 2] - S.sp[xt * 2],
          sl = S.sp[rt * 2 + 1] - S.sp[xt * 2 + 1];
        const kl = Math.hypot(Zl, sl) || 1;
        ((Zl /= kl), (sl /= kl), (wt[q * 2] = -sl), (wt[q * 2 + 1] = Zl));
        const en = q / (Ol - 1),
          el = Math.sin(V - q * 0.62) * z * (0.12 + Math.pow(en, 1.6) * 1.6);
        ((nt[q * 2] = S.sp[q * 2] - sl * el), (nt[q * 2 + 1] = S.sp[q * 2 + 1] + Zl * el));
      }
      const it = nt[0] - nt[2],
        P = nt[1] - nt[3],
        Z = Math.hypot(it, P) || 1,
        et = it / Z,
        $ = P / Z,
        ft = Xa(S.base),
        F = nl(Xa(S.fin), sa, 0.25),
        ct = [],
        Jt = [];
      for (let q = 0; q < Ol; q++) {
        const rt = T * nc[q];
        (ct.push(nt[q * 2] + wt[q * 2] * rt, nt[q * 2 + 1] + wt[q * 2 + 1] * rt),
          Jt.unshift(nt[q * 2] - wt[q * 2] * rt, nt[q * 2 + 1] - wt[q * 2 + 1] * rt));
      }
      const pt = nt[0] + et * U * 0.075,
        kt = nt[1] + $ * U * 0.075,
        ht = f(() => {
          (o.beginPath(),
            tn(o, ct, !0),
            tn(o, Jt, !1),
            o.quadraticCurveTo(pt - wt[0] * T * 0.42, kt - wt[1] * T * 0.42, pt, kt),
            o.quadraticCurveTo(pt + wt[0] * T * 0.42, kt + wt[1] * T * 0.42, ct[0], ct[1]),
            o.closePath());
        }, 'bodyPath'),
        vt = Ol - 1,
        ll = nt[vt * 2] - nt[vt * 2 - 2],
        Wt = nt[vt * 2 + 1] - nt[vt * 2 - 1],
        Nt = Math.atan2(Wt, ll) + Math.sin(V - Ol * 0.62 - 0.5) * 0.42 * (0.5 + 0.5 * Y),
        qe = f(() => {
          const q = nt[vt * 2],
            rt = nt[vt * 2 + 1],
            xt = U * 0.27;
          (o.beginPath(), o.moveTo(q + wt[vt * 2] * T * 0.16, rt + wt[vt * 2 + 1] * T * 0.16));
          const Zl = Nt + 0.46,
            sl = Nt - 0.46;
          (o.quadraticCurveTo(
            q + Math.cos(Nt + 0.7) * xt * 0.5,
            rt + Math.sin(Nt + 0.7) * xt * 0.5,
            q + Math.cos(Zl) * xt,
            rt + Math.sin(Zl) * xt,
          ),
            o.quadraticCurveTo(
              q + Math.cos(Nt) * xt * 0.72,
              rt + Math.sin(Nt) * xt * 0.72,
              q + Math.cos(Nt) * xt * 0.5,
              rt + Math.sin(Nt) * xt * 0.5,
            ),
            o.quadraticCurveTo(
              q + Math.cos(Nt) * xt * 0.72,
              rt + Math.sin(Nt) * xt * 0.72,
              q + Math.cos(sl) * xt,
              rt + Math.sin(sl) * xt,
            ),
            o.quadraticCurveTo(
              q + Math.cos(Nt - 0.7) * xt * 0.5,
              rt + Math.sin(Nt - 0.7) * xt * 0.5,
              q - wt[vt * 2] * T * 0.16,
              rt - wt[vt * 2 + 1] * T * 0.16,
            ),
            o.closePath());
        }, 'tailPath'),
        Ll = f((q, rt, xt, Zl) => {
          const sl = nt[q * 2] + wt[q * 2] * T * nc[q] * 0.85 * rt,
            kl = nt[q * 2 + 1] + wt[q * 2 + 1] * T * nc[q] * 0.85 * rt,
            el =
              Math.atan2(nt[q * 2 + 3] - nt[q * 2 + 1], nt[q * 2 + 2] - nt[q * 2]) -
              rt * (Zl + Math.sin(V * 0.5 + rt) * 0.18),
            Te = sl + Math.cos(el) * xt,
            ma = kl + Math.sin(el) * xt,
            ga = -Math.sin(el) * xt * 0.34,
            ef = Math.cos(el) * xt * 0.34;
          (o.beginPath(),
            o.moveTo(sl, kl),
            o.quadraticCurveTo((sl + Te) / 2 + ga, (kl + ma) / 2 + ef, Te, ma),
            o.quadraticCurveTo((sl + Te) / 2 - ga * 0.5, (kl + ma) / 2 - ef * 0.5, sl, kl),
            o.closePath(),
            o.fill());
        }, 'fin');
      (o.save(),
        o.translate(7 * w, 11 * w),
        (o.fillStyle = 'rgba(0,0,0,0.3)'),
        ht(),
        o.fill(),
        qe(),
        o.fill(),
        o.restore(),
        (o.fillStyle = Kt(F, 0.72)),
        qe(),
        o.fill(),
        Ll(2, 1, U * 0.2, 0.75),
        Ll(2, -1, U * 0.2, 0.75),
        Ll(5, 1, U * 0.1, 0.6),
        Ll(5, -1, U * 0.1, 0.6),
        (o.strokeStyle = Kt(nl(F, pe, 0.25), 0.35)),
        (o.lineWidth = 0.7 * w));
      for (let q = -2; q <= 2; q++) {
        const rt = Nt + q * 0.17;
        (o.beginPath(),
          o.moveTo(nt[vt * 2], nt[vt * 2 + 1]),
          o.lineTo(nt[vt * 2] + Math.cos(rt) * U * 0.2, nt[vt * 2 + 1] + Math.sin(rt) * U * 0.2),
          o.stroke());
      }
      ((o.fillStyle = Kt(ft)), ht(), o.fill(), o.save(), ht(), o.clip());
      for (const q of S.patches) {
        const rt = il(q.i, 0, Ol - 1),
          xt = T * nc[rt],
          Zl = nt[rt * 2] + wt[rt * 2] * xt * q.off * 0.6,
          sl = nt[rt * 2 + 1] + wt[rt * 2 + 1] * xt * q.off * 0.6;
        ((o.fillStyle = Kt(Xa(q.c))),
          o.beginPath(),
          o.ellipse(
            Zl,
            sl,
            U * q.r * q.sx,
            U * q.r,
            Math.atan2(wt[rt * 2], -wt[rt * 2 + 1]),
            0,
            Zt,
          ),
          o.fill());
      }
      ((o.lineCap = 'round'),
        (o.lineJoin = 'round'),
        (o.strokeStyle = Kt(nl(ft, pe, 0.7), 0.3)),
        (o.lineWidth = T * 0.5),
        ht(),
        o.stroke(),
        (o.strokeStyle = 'rgba(255,255,255,0.3)'),
        (o.lineWidth = T * 0.5),
        o.beginPath(),
        o.moveTo(nt[0], nt[1]));
      for (let q = 1; q < 6; q++) o.lineTo(nt[q * 2], nt[q * 2 + 1]);
      (o.stroke(),
        o.restore(),
        (o.strokeStyle = Kt(nl(ft, pe, 0.45), 0.5)),
        (o.lineWidth = U * 0.016),
        (o.lineCap = 'round'),
        o.beginPath(),
        o.moveTo(nt[6], nt[7]));
      for (let q = 4; q <= 6; q++) o.lineTo(nt[q * 2], nt[q * 2 + 1]);
      (o.stroke(), (o.fillStyle = '#1b1b1f'));
      for (const q of [1, -1])
        (o.beginPath(),
          o.arc(
            nt[0] + et * U * 0.015 + wt[0] * T * 0.5 * q,
            nt[1] + $ * U * 0.015 + wt[1] * T * 0.5 * q,
            U * 0.016,
            0,
            Zt,
          ),
          o.fill());
    }
    f(In, 'drawFish');
    const hu = new Float32Array(5),
      Za = f((o) => o - Math.floor(o), 'fr');
    function Va(o, S, U) {
      const T = Math.floor(o),
        x = Math.floor(S),
        V = o - T,
        Y = S - x;
      let z = 8,
        it = 8;
      for (let P = -1; P <= 1; P++)
        for (let Z = -1; Z <= 1; Z++) {
          const et = T + Z,
            $ = x + P,
            ft = 0.5 + 0.4 * Math.sin(U + Zt * Za(Math.sin(et * 127.1 + $ * 311.7) * 43758.5453)),
            F = 0.5 + 0.4 * Math.sin(U + Zt * Za(Math.sin(et * 269.5 + $ * 183.3) * 43758.5453)),
            ct = Math.hypot(Z + ft - V, P + F - Y);
          ct < z ? ((it = z), (z = ct)) : ct < it && (it = ct);
        }
      return it - z;
    }
    f(Va, 'cellsJs');
    function be(o, S) {
      const U = Va(o, S, hu[0]),
        T = Va(o * 0.61 + 3.7, S * 0.61 + 1.9, hu[1]);
      return (
        Math.exp(-U * U * 130) * 0.5 + Math.exp(-T * T * 260) * 0.34 + Math.exp(-U * U * 11) * 0.07
      );
    }
    f(be, 'cau');
    const Je = new Float32Array($n * 4),
      Ka = new Float32Array(fc * 3);
    function ke() {
      if (!Dt || !Bt) return;
      const o = (Zt * At) / pl;
      for (let T = 0; T < 5; T++)
        hu[T] =
          ((Math.max(1, Math.round((Math.abs(Kr[T]) * pl) / Zt)) * Math.sign(Kr[T]) * o) % Zt) +
          T * 1.7;
      const S = Math.max(1, Math.round(pl / 9)) * o,
        U = 80 * w;
      (su.setTransform(1, 0, 0, 1, 0, 0),
        su.drawImage(Qa, 0, 0),
        su.setTransform(Qt, 0, 0, Qt, 0, 0));
      for (const T of Bl) In(su, T);
      if (ge && O) {
        (O.viewport(0, 0, k.width, k.height),
          O.activeTexture(O.TEXTURE0),
          O.bindTexture(O.TEXTURE_2D, Le),
          O.texImage2D(O.TEXTURE_2D, 0, O.RGBA, O.RGBA, O.UNSIGNED_BYTE, ue),
          ne &&
            (O.activeTexture(O.TEXTURE1),
            O.bindTexture(O.TEXTURE_2D, _l),
            O.texImage2D(O.TEXTURE_2D, 0, O.RGBA, O.RGBA, O.UNSIGNED_BYTE, De),
            (ne = !1)));
        for (let T = 0; T < $n; T++) {
          const x = Et[T];
          ((Je[T * 4] = x ? x.x : 0),
            (Je[T * 4 + 1] = x ? x.y : 0),
            (Je[T * 4 + 2] = x ? At - x.t : -1),
            (Je[T * 4 + 3] = x ? x.s : 0));
        }
        for (let T = 0; T < fc; T++) {
          const x = Bl[T];
          ((Ka[T * 3] = x ? x.sp[4] : -9999),
            (Ka[T * 3 + 1] = x ? x.sp[5] : -9999),
            (Ka[T * 3 + 2] = x ? 0.35 + il(x.v / (46 * w), 0, 3) * 0.3 : 0));
        }
        (O.uniform2f(Vt.uRes, Dt, Bt),
          O.uniform1f(Vt.uDpr, Qt),
          O.uniform1f(Vt.uU, w),
          O.uniform1f(Vt.uFeather, Math.max(0, zt)),
          O.uniform1f(Vt.uRadius, Math.max(0, Rt)),
          O.uniform1f(Vt.uCell, U),
          O.uniform1fv(Vt.uPh, hu),
          O.uniform1f(Vt.uDrift, S),
          O.uniform4fv(Vt.uRip, Je),
          O.uniform3fv(Vt.uBend, Ka),
          O.uniform3f(Vt.uTint, j[0], j[1], j[2]),
          O.uniform3f(Vt.uLight, st[0], st[1], st[2]),
          O.drawArrays(O.TRIANGLE_STRIP, 0, 4));
      } else if (wu) {
        const T = wu,
          x = 132,
          V = Math.max(8, Math.round((132 * Bt) / Dt));
        (!Oe || Oe.height !== V) &&
          ((Oe = document.createElement('canvas')),
          (Oe.width = x),
          (Oe.height = V),
          (Ju = Oe.getContext('2d').createImageData(x, V)));
        const Y = Ju.data,
          z = st[0] * 255,
          it = st[1] * 255,
          P = st[2] * 255;
        for (let Z = 0; Z < V; Z++)
          for (let et = 0; et < x; et++) {
            let $ = ((et + 0.5) / x) * Dt,
              ft = ((Z + 0.5) / V) * Bt;
            for (const vt of Et) {
              const ll = At - vt.t,
                Wt = $ - vt.x,
                Nt = ft - vt.y,
                qe = Math.hypot(Wt, Nt) + 0.001,
                Ll = qe - ll * w * 135,
                q = w * (20 + ll * 16),
                rt =
                  Math.sin((Ll * 0.36) / w) *
                  Math.exp(-(Ll * Ll) / (q * q)) *
                  vt.s *
                  Math.exp(-ll * 1.15) *
                  Math.min(1, ll / 0.12) *
                  14 *
                  w;
              (($ += (Wt / qe) * rt), (ft += (Nt / qe) * rt));
            }
            let F = $ / U,
              ct = ft / U;
            const Jt = 0.16 * Math.sin(ct * 1.3 + S),
              pt = 0.16 * Math.sin(F * 1.1 - S);
            ((F += Jt), (ct += pt));
            const kt = il(be(F, ct), 0, 1.2),
              ht = (Z * x + et) * 4;
            ((Y[ht] = z), (Y[ht + 1] = it), (Y[ht + 2] = P), (Y[ht + 3] = Math.min(255, kt * 255)));
          }
        (Oe.getContext('2d').putImageData(Ju, 0, 0),
          T.setTransform(1, 0, 0, 1, 0, 0),
          (T.globalCompositeOperation = 'source-over'),
          (T.globalAlpha = 1),
          T.clearRect(0, 0, k.width, k.height),
          T.drawImage(ue, 0, 0),
          (T.fillStyle = Kt(nl(j, pe, 0.5), 0.22)),
          T.fillRect(0, 0, k.width, k.height),
          (T.globalCompositeOperation = 'lighter'),
          (T.imageSmoothingEnabled = !0),
          T.drawImage(Oe, 0, 0, k.width, k.height),
          (T.globalCompositeOperation = 'source-over'),
          T.setTransform(Qt, 0, 0, Qt, 0, 0),
          (T.lineWidth = 1.2 * w));
        for (const Z of Et) {
          const et = At - Z.t,
            $ = Z.s * Math.exp(-et * 1.15) * 0.5;
          if (!($ < 0.02)) {
            T.strokeStyle = Kt(st, $);
            for (let ft = 0; ft < 3; ft++) {
              const F = et * w * 135 - ft * 17 * w;
              F > 0 && (T.beginPath(), T.arc(Z.x, Z.y, F, 0, Zt), T.stroke());
            }
          }
        }
        (T.setTransform(1, 0, 0, 1, 0, 0),
          T.drawImage(De, 0, 0),
          ol &&
            ((T.globalCompositeOperation = 'destination-in'),
            T.drawImage(ol, 0, 0),
            (T.globalCompositeOperation = 'source-over')));
      }
    }
    f(ke, 'render');
    let Ne = 0,
      va = 0,
      tf = !0,
      vu = 0;
    const Xl = f(() => !r && tf && !document.hidden, 'running');
    function ln(o) {
      if (((Ne = 0), !Xl())) return;
      const S = va ? Math.min(0.05, (o - va) / 1e3) : 1 / 60;
      va = o;
      const U = Tl.current;
      if (U.paused) {
        ke();
        return;
      }
      const x = S * (B ? 0.1 : 1) * Math.max(0, U.speed);
      vu += S;
      const V = ge ? (B && Et.length === 0 ? 1 / 16 : 0) : 1 / 31;
      (we(x), vu >= V && ((vu = 0), ke()), (Ne = requestAnimationFrame(ln)));
    }
    f(ln, 'frame');
    function We() {
      !Ne && Xl() && ((va = 0), (Ne = requestAnimationFrame(ln)));
    }
    f(We, 'kick');
    const wa = f(() => We(), 'onVis');
    document.addEventListener('visibilitychange', wa);
    let ya = null;
    typeof IntersectionObserver < 'u' &&
      ((ya = new IntersectionObserver((o) => {
        ((tf = o[o.length - 1].isIntersecting), We());
      })),
      ya.observe(N));
    let He = null;
    return (
      typeof ResizeObserver < 'u'
        ? ((He = new ResizeObserver(() => xe())), He.observe(N))
        : window.addEventListener('resize', xe),
      xe(),
      We(),
      () => {
        var o;
        ((r = !0),
          Ne && cancelAnimationFrame(Ne),
          (bl.current = null),
          (o = M == null ? void 0 : M.removeEventListener) == null || o.call(M, 'change', H),
          document.removeEventListener('visibilitychange', wa),
          ya == null || ya.disconnect(),
          He == null || He.disconnect(),
          window.removeEventListener('resize', xe),
          N.removeEventListener('pointermove', ha),
          N.removeEventListener('pointerdown', Ke),
          N.removeEventListener('pointerleave', It),
          N.removeEventListener('pointerup', Iu),
          N.removeEventListener('pointercancel', It),
          k.removeEventListener('webglcontextlost', ja),
          k.removeEventListener('webglcontextrestored', ra),
          O && (O.deleteTexture(Le), O.deleteTexture(_l), O.deleteProgram(me)));
      }
    );
  }, [D, Qe, X, m, I, je, p, L, zt, Rt, hl, gl]),
    Gl.useEffect(() => {
      var N;
      xl || (N = bl.current) == null || N.kick();
    }, [xl]));
  const vl = f(() => {
      const N = Hl.current;
      N && ((N.style.left = `${Ft.current.x * 100}%`), (N.style.top = `${Ft.current.y * 100}%`));
    }, 'placeMark'),
    E = f((N) => {
      var B;
      if (!Mt || N.target !== N.currentTarget) return;
      const k = St.current;
      if (!k) return;
      const r = N.key,
        M = N.shiftKey ? 0.12 : 0.05;
      if (r === 'Enter' || r === ' ' || r === 'Spacebar') {
        N.preventDefault();
        const H = k.getBoundingClientRect();
        (B = bl.current) == null || B.drop(Ft.current.x * H.width, Ft.current.y * H.height, 1, !0);
      } else if (r === 'ArrowLeft' || r === 'ArrowRight' || r === 'ArrowUp' || r === 'ArrowDown') {
        N.preventDefault();
        const H = Ft.current;
        (r === 'ArrowLeft' && (H.x = il(H.x - M, 0.08, 0.92)),
          r === 'ArrowRight' && (H.x = il(H.x + M, 0.08, 0.92)),
          r === 'ArrowUp' && (H.y = il(H.y - M, 0.1, 0.9)),
          r === 'ArrowDown' && (H.y = il(H.y + M, 0.1, 0.9)),
          vl());
      }
    }, 'onKeyDown'),
    C = Math.max(4, zt * 0.9);
  return jl.jsxs('div', {
    ref: St,
    className: Sl,
    role: 'img',
    'aria-label': Ul,
    'aria-roledescription': Mt ? 'interactive pond' : void 0,
    'aria-keyshortcuts': Mt ? 'Enter Space' : void 0,
    tabIndex: Mt ? 0 : void 0,
    onKeyDown: E,
    onFocus: f((N) => {
      if (N.target !== N.currentTarget) return;
      let k = !0;
      try {
        k = N.currentTarget.matches(':focus-visible');
      } catch {}
      (ae(k), vl());
    }, 'onFocus'),
    onBlur: f((N) => {
      N.target === N.currentTarget && ae(!1);
    }, 'onBlur'),
    style: {
      position: 'relative',
      width: '100%',
      height: '100%',
      minHeight: 360,
      overflow: 'hidden',
      outline: 'none',
      touchAction: 'pan-y',
      WebkitTapHighlightColor: 'transparent',
      cursor: Mt ? 'pointer' : void 0,
      ...Jl,
    },
    children: [
      jl.jsx('canvas', {
        ref: Nl,
        'aria-hidden': 'true',
        style: { position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' },
      }),
      jl.jsx('div', {
        'aria-hidden': 'true',
        style: {
          position: 'absolute',
          inset: C,
          borderRadius: Math.max(0, Rt - C * 0.5),
          boxShadow: '0 0 0 2px rgba(255,255,255,0.92), 0 0 0 4px rgba(12,40,20,0.55)',
          opacity: ze ? 1 : 0,
          transition: 'opacity 160ms ease',
          pointerEvents: 'none',
        },
      }),
      jl.jsx('div', {
        ref: Hl,
        'aria-hidden': 'true',
        style: {
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 22,
          height: 22,
          margin: '-11px 0 0 -11px',
          borderRadius: '50%',
          border: '2px solid rgba(255,255,255,0.9)',
          boxShadow: '0 0 0 1.5px rgba(12,40,20,0.5), inset 0 0 0 1.5px rgba(12,40,20,0.35)',
          boxSizing: 'border-box',
          opacity: ze ? 1 : 0,
          transform: ze ? 'scale(1)' : 'scale(0.6)',
          transition:
            'opacity 160ms ease, transform 260ms cubic-bezier(0.3, 1.5, 0.5, 1), left 220ms cubic-bezier(0.3, 1.3, 0.5, 1), top 220ms cubic-bezier(0.3, 1.3, 0.5, 1)',
          pointerEvents: 'none',
        },
      }),
      ee != null &&
        jl.jsx('div', {
          style: { position: 'relative', zIndex: 1, width: '100%', height: '100%' },
          children: ee,
        }),
    ],
  });
}
f(bh, 'KoiPond');
export default bh;
