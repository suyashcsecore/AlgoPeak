import * as it from 'react';
import * as fl from 'react/jsx-runtime';

// Original GlowButton renderer, with support for native links and disclosure controls.
const f = (value, name) =>
  Object.defineProperty(value, 'name', { value: name, configurable: true });
const Yu = 163,
  Bn = {
    white: [
      [0, 10],
      [12, 15],
      [20, 33],
      [30, 87],
      [40, 166],
      [48, 206],
      [56, 274],
      [62, 351],
      [66, 363],
      [70, 381],
      [80, 513],
      [88, 567],
      [96, 630],
      [104, 689],
      [110, 707],
      [124, 716],
      [140, 722],
      [152, 727],
    ],
    lead: [
      [0, 89],
      [16, 91],
      [24, 88],
      [32, 76],
      [40, 64],
      [48, 60],
      [56, 56],
      [64, 49],
      [72, 47],
      [80, 46],
      [88, 38],
      [96, 26],
      [110, 30],
      [140, 42],
      [148, 46],
      [152, 62],
      [156, 80],
      [160, 90],
    ],
    tint: [
      [0, 1],
      [30, 1],
      [50, 0.85],
      [54, 0.7],
      [57, 0.9],
      [62, 0.5],
      [68, 0.45],
      [76, 0.7],
      [84, 0.22],
      [94, 0.1],
      [100, 0],
      [142, 0],
      [148, 0.3],
      [154, 0.75],
      [160, 1],
    ],
    bright: [
      [0, 0],
      [14, 0.05],
      [24, 0.5],
      [36, 1],
      [140, 1],
      [150, 0.6],
      [158, 0.15],
      [162, 0],
    ],
  },
  rv = [
    [0, 1, 0, 0],
    [0.165, 1, 0, 0],
    [0.22, 0.8, 0.15, 0],
    [0.27, 0.62, 0.18, 0],
    [0.32, 0.48, 0.15, 0.05],
    [0.37, 0.38, 0.15, 0.07],
    [0.42, 0.28, 0.2, 0.1],
    [0.47, 0.2, 0.2, 0.1],
    [0.52, 0.15, 0.2, 0.08],
    [0.62, 0.1, 0.2, 0.05],
    [0.72, 0.07, 0.17, 0.03],
    [0.87, 0.03, 0.15, 0.02],
    [1.03, 0, 0.14, 0.01],
    [1.2, 0, 0.08, 0],
    [1.32, 0, 0, 0],
  ],
  vv = [
    [0, 1.2, 0, 0],
    [0.31, 1.2, 0, 0],
    [0.37, 0.85, 0.05, 0.2],
    [0.42, 0.55, 0.05, 0.45],
    [0.47, 0.32, 0.15, 0.5],
    [0.52, 0.18, 0.3, 0.45],
    [0.57, 0.1, 0.4, 0.35],
    [0.62, 0.06, 0.55, 0.2],
    [0.67, 0.05, 0.45, 0.12],
    [0.72, 0.06, 0.25, 0.08],
    [0.77, 0.08, 0.1, 0.03],
    [0.82, 0.06, 0.07, 0.02],
    [0.88, 0.04, 0.05, 0],
    [0.99, 0.015, 0.01, 0],
    [1.07, 0, 0, 0],
  ],
  hv = [
    [-1.1, 0, 0, 0],
    [-0.96, 0, 0.27, 0],
    [-0.83, 0, 0.6, 0],
    [-0.69, 0, 0.95, 0],
    [-0.56, 0, 1, 0],
    [-0.43, 0, 1, 0.12],
    [-0.36, 0, 0.9, 0.3],
    [-0.3, 0, 0.5, 0.6],
    [-0.23, 0, 0.3, 0.8],
    [-0.165, 0.03, 0.05, 1],
    [0.23, 0.03, 0.05, 1],
    [0.3, 0, 0.15, 0.8],
    [0.36, 0, 0.3, 0.6],
    [0.43, 0, 0.45, 0.35],
    [0.5, 0, 0.55, 0.22],
    [0.56, 0, 0.45, 0.18],
    [0.69, 0, 0.37, 0.17],
    [0.83, 0, 0.33, 0.15],
    [0.96, 0, 0.17, 0.15],
    [1.09, 0, 0.17, 0.1],
    [1.36, 0, 0.12, 0.07],
    [1.62, 0, 0.07, 0.04],
    [2.15, 0, 0, 0],
  ],
  yv = 8;
function Gn(E, U = 0) {
  const M = [
      ...E.slice(-2).map(([q, _]) => [q - Yu, _ - U]),
      ...E,
      ...E.slice(0, 2).map(([q, _]) => [q + Yu, _ + U]),
    ],
    r = M.length,
    D = M.slice(0, -1).map((q, _) => M[_ + 1][0] - q[0]),
    N = M.slice(0, -1).map((q, _) => (M[_ + 1][1] - q[1]) / D[_]),
    Z = M.map((q, _) =>
      _ === 0
        ? N[0]
        : _ === r - 1
          ? N[r - 2]
          : N[_ - 1] * N[_] <= 0
            ? 0
            : (3 * (D[_ - 1] + D[_])) /
              ((2 * D[_] + D[_ - 1]) / N[_ - 1] + (D[_] + 2 * D[_ - 1]) / N[_]),
    );
  return (q) => {
    let _ = 0;
    for (; _ < r - 2 && M[_ + 1][0] <= q;) _++;
    const S = (q - M[_][0]) / D[_],
      R = S * S,
      K = R * S;
    return (
      (2 * K - 3 * R + 1) * M[_][1] +
      (K - 2 * R + S) * D[_] * Z[_] +
      (-2 * K + 3 * R) * M[_ + 1][1] +
      (K - R) * D[_] * Z[_ + 1]
    );
  };
}
f(Gn, 'periodic');
const Xn = {
  white: Gn(Bn.white, 720),
  lead: Gn(Bn.lead),
  tint: Gn(Bn.tint),
  bright: Gn(Bn.bright),
};
function ii(E, U, M, r) {
  if (U <= E[0][0] || U >= E[E.length - 1][0]) return;
  let D = 1;
  for (; E[D][0] < U;) D++;
  const N = E[D - 1],
    Z = E[D],
    q = (U - N[0]) / (Z[0] - N[0]);
  for (let _ = 1; _ < 4; _++) M[_ - 1] += r * (N[_] + (Z[_] - N[_]) * q);
}
f(ii, 'light');
function y1(E, U) {
  const M = U / 2,
    r = Math.max(E - U, 0),
    D = 2 * r + 2 * Math.PI * M;
  function N(q) {
    return (
      (q = ((q % D) + D) % D),
      q < r / 2
        ? [q, -M]
        : ((q -= r / 2),
          q < Math.PI * M
            ? [r / 2 + M * Math.sin(q / M), -M * Math.cos(q / M)]
            : ((q -= Math.PI * M),
              q < r
                ? [r / 2 - q, M]
                : ((q -= r),
                  q < Math.PI * M
                    ? [-r / 2 - M * Math.sin(q / M), M * Math.cos(q / M)]
                    : [-r / 2 + q - Math.PI * M, -M])))
    );
  }
  f(N, 'point');
  function Z(q) {
    const _ = Math.floor(q / 360),
      S = ((q - _ * 360) * Math.PI) / 180,
      R = Math.sin(S),
      K = -Math.cos(S),
      P = Math.abs(K) > 1e-9 ? M / Math.abs(K) : 1 / 0;
    let L;
    if (Math.abs(P * R) <= r / 2) {
      const al = P * R;
      L = K < 0 ? (al >= 0 ? al : D + al) : r / 2 + Math.PI * M + (r / 2 - al);
    } else {
      const al = R > 0 ? r / 2 : -r / 2,
        Dl = R * al,
        w = Dl + Math.sqrt(Dl * Dl - al * al + M * M),
        jl = w * R - al,
        xl = w * K;
      L = R > 0 ? r / 2 + M * Math.atan2(jl, -xl) : 1.5 * r + Math.PI * M + M * Math.atan2(-jl, xl);
    }
    return L + _ * D;
  }
  return (f(Z, 'along'), { P: D, point: N, along: Z });
}
f(y1, 'pill');
function m1(E, U) {
  const M = /^#?([\da-f]{3}|[\da-f]{6})$/i.exec(E.trim());
  if (!M) return U;
  const r = M[1].length === 3 ? M[1].replace(/./g, '$&$&') : M[1];
  return [0, 2, 4].map((D) => parseInt(r.slice(D, D + 2), 16));
}
f(m1, 'hex');
function g1(E, U, M, r) {
  const D = f((_) => Xn.white(_) + (r ? Xn.lead(_) : 0), 'deg'),
    N = D(M),
    Z = Math.abs(E.along(D(M + 0.5)) - E.along(D(M - 0.5))) / U,
    q = 0.65 + 0.35 * Math.abs(Math.cos((N * Math.PI) / 180));
  return { s: E.along(N), scale: q * (1 + 1.6 * Z), gain: 1 / (1 + (Z / 0.5) ** 4) };
}
f(g1, 'shape');
function mv(E, U, M, r, D) {
  const N = f((w) => Math.min(1, Math.max(0, w)), 'clamp'),
    Z = N(Xn.bright(M)),
    q = N(Xn.tint(M)),
    _ = g1(E, U, M, 0),
    S = g1(E, U, M, 1),
    R = Math.ceil(E.P / (U / 20)),
    K = f((w) => ((((w + E.P / 2) % E.P) + E.P) % E.P) - E.P / 2, 'wrap'),
    P = [],
    L = [],
    al = [];
  for (let w = 0; w <= R; w++) {
    const jl = (w / R) * E.P,
      [xl, sl] = E.point(jl);
    al.push(w === R ? 360 : ((Math.atan2(xl, -sl) * 180) / Math.PI + 360) % 360);
    const zl = [0, 0, 0],
      $ = Math.abs(K(jl - _.s)) / (U * _.scale);
    (ii(rv, $, zl, (1 - Z) * _.gain),
      ii(vv, $, zl, Z * _.gain),
      ii(hv, K(jl - S.s) / (U * S.scale), zl, q * S.gain));
    const ol = [0, 1, 2].map((Ml) => Math.min(255, 255 * zl[0] + r[Ml] * zl[1] + D[Ml] * zl[2])),
      Sl = Math.max(...ol) / 255;
    (L.push(Sl > 0.004),
      P.push(
        Sl > 0.004
          ? `rgb(${ol.map((Ml) => Math.round(Ml / Sl)).join(' ')} / ${Sl.toFixed(3)})`
          : 'transparent',
      ));
  }
  const Dl = [];
  for (let w = 0; w <= R; w++)
    (w === 0 || w === R || L[w] || L[w - 1] || L[w + 1]) &&
      Dl.push(`${P[w]} ${al[w].toFixed(2)}deg`);
  return `conic-gradient(${Dl.join(',')})`;
}
f(mv, 'paint');
const gv = `
.glow-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:.5em;
  padding:.95em 2.3em;border:0;border-radius:9999px;background:#000;color:#fff;font:inherit;font-weight:400;
  line-height:1;letter-spacing:-.01em;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent;
  box-shadow:inset 0 0 0 1px rgb(255 255 255 / .07),0 0 .35em .06em rgb(0 0 0 / .55);
  --glow-ring:max(1px,.095em);--glow-blur:.072em;--glow-haze:.145em}
.glow-btn:focus-visible{outline:2px solid rgb(255 255 255 / .7);outline-offset:3px}
.glow-btn:disabled{cursor:not-allowed;opacity:.5}
.glow-label{position:relative;z-index:1;display:inline-flex;align-items:center;gap:inherit}
.glow-fx{position:absolute;inset:0;border-radius:inherit;pointer-events:none;mix-blend-mode:plus-lighter}
.glow-fx[data-layer=bloom]{filter:blur(var(--glow-blur))}
.glow-fx[data-layer=haze]{filter:blur(var(--glow-haze));opacity:.45}
.glow-ring{position:absolute;inset:0;border-radius:inherit;padding:var(--glow-ring);background:var(--glow-arcs,none);
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;
  mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}
.glow-fx[data-layer] .glow-ring{inset:calc(var(--glow-ring) * -.25);padding:calc(var(--glow-ring) * 1.5)}
`,
  jn = it.forwardRef(
    f(function (
      {
        as: Tag = 'button',
        trigger: U = 'always',
        duration: M = 5.4,
        colors: r = ['#3b2cff', '#f050ff'],
        type: D = 'button',
        className: N,
        children: Z,
        ...q
      },
      _,
    ) {
      const S = it.useRef(null);
      it.useImperativeHandle(_, () => S.current);
      const [R, K] = r,
        P = !!q.disabled;
      return (
        it.useEffect(() => {
          const L = S.current;
          if (!L) return;
          const al = [m1(R, [59, 44, 255]), m1(K, [240, 80, 255])],
            Dl = Yu / Math.max(M, 0.5),
            w = window.matchMedia('(prefers-reduced-motion: reduce)');
          let jl = y1(1, 1),
            xl = 1,
            sl = 0,
            zl = 0,
            $ = 0,
            ol = 0,
            Sl = !1,
            Ml = !0,
            Cl = 1 / 0;
          const Tt = f(
            () => L.style.setProperty('--glow-arcs', mv(jl, xl, sl % Yu, al[0], al[1])),
            'draw',
          );
          function st(G) {
            if (((ol = 0), (sl = zl + (G - $) * 0.001 * Dl), sl >= Cl)) {
              ((sl = 0), (Cl = 1 / 0), Tt());
              return;
            }
            (Tt(), (ol = requestAnimationFrame(st)));
          }
          f(st, 'tick');
          function bl() {
            const G = w.matches || L.disabled,
              nl = !G && Ml && (U === 'always' || Sl || Cl < 1 / 0);
            (G && (sl = 0),
              nl && !ol && ((zl = sl), ($ = performance.now()), (ol = requestAnimationFrame(st))),
              !nl && ol && (cancelAnimationFrame(ol), (ol = 0)),
              ol || Tt());
          }
          f(bl, 'sync');
          const ot = f(() => {
              ((Sl = !0), U === 'hover' && sl % Yu === 0 && (sl = yv), (Cl = 1 / 0), bl());
            }, 'enter'),
            dt = f(() => {
              ((Sl = L.matches(':hover') || L.matches(':focus-visible')),
                !Sl && U === 'hover' && ol && (Cl = Math.ceil(sl / Yu) * Yu),
                bl());
            }, 'leave'),
            pl = f(() => {
              ((xl = L.offsetHeight || 1), (jl = y1(L.offsetWidth || 1, xl)), ol || Tt());
            }, 'resize');
          (L.addEventListener('pointerenter', ot),
            L.addEventListener('pointerleave', dt),
            L.addEventListener('focus', ot),
            L.addEventListener('blur', dt),
            w.addEventListener('change', bl));
          const b = new ResizeObserver(pl);
          b.observe(L);
          const p = new IntersectionObserver(([G]) => {
            ((Ml = G.isIntersecting), bl());
          });
          return (
            p.observe(L),
            pl(),
            bl(),
            () => {
              (cancelAnimationFrame(ol),
                L.removeEventListener('pointerenter', ot),
                L.removeEventListener('pointerleave', dt),
                L.removeEventListener('focus', ot),
                L.removeEventListener('blur', dt),
                w.removeEventListener('change', bl),
                b.disconnect(),
                p.disconnect());
            }
          );
        }, [U, M, R, K, P]),
        fl.jsxs(Tag, {
          ref: S,
          type: Tag === 'button' ? D : void 0,
          className: N ? `glow-btn ${N}` : 'glow-btn',
          ...q,
          children: [
            fl.jsx('style', { children: gv }),
            fl.jsx('span', {
              className: 'glow-fx',
              'data-layer': 'haze',
              'aria-hidden': !0,
              children: fl.jsx('span', { className: 'glow-ring' }),
            }),
            fl.jsx('span', {
              className: 'glow-fx',
              'data-layer': 'bloom',
              'aria-hidden': !0,
              children: fl.jsx('span', { className: 'glow-ring' }),
            }),
            fl.jsx('span', {
              className: 'glow-fx',
              'aria-hidden': !0,
              children: fl.jsx('span', { className: 'glow-ring' }),
            }),
            fl.jsx('span', { className: 'glow-label', children: Z }),
          ],
        })
      );
    }, 'GlowButton2'),
  );
export default jn;
