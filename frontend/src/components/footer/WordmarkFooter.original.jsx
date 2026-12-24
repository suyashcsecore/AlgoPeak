import * as Q from 'react';
import * as D from 'react/jsx-runtime';

// Original footer component extracted from the supplied bundle.
const c = (value, name) =>
  Object.defineProperty(value, 'name', { value: name, configurable: true });
const ov = c((T) => T.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase(), 'toKebabCase'),
  dv = c(
    (T) => T.replace(/^([A-Z])|[\s-_]+(\w)/g, (_, x, d) => (d ? d.toUpperCase() : x.toLowerCase())),
    'toCamelCase',
  ),
  Td = c((T) => {
    const _ = dv(T);
    return _.charAt(0).toUpperCase() + _.slice(1);
  }, 'toPascalCase'),
  Od = c(
    (...T) =>
      T.filter((_, x, d) => !!_ && _.trim() !== '' && d.indexOf(_) === x)
        .join(' ')
        .trim(),
    'mergeClasses',
  ),
  hv = c((T) => {
    for (const _ in T) if (_.startsWith('aria-') || _ === 'role' || _ === 'title') return !0;
  }, 'hasA11yProp');
/**
 * @license lucide-react v0.503.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var vv = {
  xmlns: 'http://www.w3.org/2000/svg',
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};
/**
 * @license lucide-react v0.503.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const mv = Q.forwardRef(
  (
    {
      color: T = 'currentColor',
      size: _ = 24,
      strokeWidth: x = 2,
      absoluteStrokeWidth: d,
      className: H = '',
      children: U,
      iconNode: J,
      ...$
    },
    q,
  ) =>
    Q.createElement(
      'svg',
      {
        ref: q,
        ...vv,
        width: _,
        height: _,
        stroke: T,
        strokeWidth: d ? (Number(x) * 24) / Number(_) : x,
        className: Od('lucide', H),
        ...(!U && !hv($) && { 'aria-hidden': 'true' }),
        ...$,
      },
      [...J.map(([E, N]) => Q.createElement(E, N)), ...(Array.isArray(U) ? U : [U])],
    ),
);
/**
 * @license lucide-react v0.503.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Md = c((T, _) => {
  const x = Q.forwardRef(({ className: d, ...H }, U) =>
    Q.createElement(mv, {
      ref: U,
      iconNode: _,
      className: Od(`lucide-${ov(Td(T))}`, `lucide-${T}`, d),
      ...H,
    }),
  );
  return ((x.displayName = Td(T)), x);
}, 'createLucideIcon');
/**
 * @license lucide-react v0.503.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const yv = [['path', { d: 'M20 6 9 17l-5-5', key: '1gmf2c' }]],
  gv = Md('check', yv);
/**
 * @license lucide-react v0.503.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const bv = [['path', { d: 'M21 12a9 9 0 1 1-6.219-8.56', key: '13zald' }]],
  Sv = Md('loader-circle', bv),
  gf = 'cubic-bezier(0.2, 0.8, 0.2, 1)',
  Ev = 'cubic-bezier(0.55, 0, 0.8, 0.4)',
  Qt = {
    lead: 300,
    stagger: 70,
    letter: 620,
    reflection: 400,
    drop: 400,
    statusAfter: 500,
    clocksAfter: 300,
  },
  Ad = 'clamp(72px, 15vw, 220px)',
  zd = { ok: 'bg-chart-2', warn: 'bg-chart-4', down: 'bg-destructive' };
function Tv() {
  const [T, _] = Q.useState(!0);
  return (
    Q.useEffect(() => {
      const x = window.matchMedia('(prefers-reduced-motion: reduce)'),
        d = c(() => _(x.matches), 'update');
      return (d(), x.addEventListener('change', d), () => x.removeEventListener('change', d));
    }, []),
    T
  );
}
c(Tv, 'useReducedMotion');
function Av(T, _) {
  try {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
      timeZone: _,
    }).format(T);
  } catch {
    return '--:--';
  }
}
c(Av, 'formatOfficeTime');
function Me(T) {
  return !!T && typeof T.animate == 'function';
}
c(Me, 'canAnimate');
function zv({
  wordmark: T,
  brand: _,
  columns: x,
  status: d,
  offices: H,
  newsletter: U,
  socials: J,
  legal: $,
  reflection: q = !0,
  reveal: E = 'inView',
  revealed: N,
  defaultRevealed: il = !1,
  onRevealEnd: el,
  className: Dl = '',
  ref: Al,
  ...bl
}) {
  const yl = Tv(),
    tt = Q.useId(),
    [Mt, Nl] = Q.useState(il),
    jl = N ?? Mt,
    P = N !== void 0,
    [pl, kl] = Q.useState(!1),
    [Wl, ft] = Q.useState(-1),
    [Yt, Dt] = Q.useState({ descent: 0, fit: 0 }),
    [ql, Zt] = Q.useState(0),
    [Sl, _l] = Q.useState('idle'),
    b = Q.useRef(null),
    M = Q.useRef(null),
    G = Q.useRef(null),
    nl = Q.useRef(null),
    r = Q.useRef(null),
    p = Q.useRef([]),
    R = Q.useRef(null),
    O = Q.useRef(null),
    C = Q.useRef(null),
    ll = Q.useRef([]),
    K = Q.useRef(null),
    Rl = Q.useRef([]),
    cl = Q.useRef([]),
    Rt = Q.useRef(null),
    xt = Q.useRef(el);
  xt.current = el;
  const jt = Q.useMemo(() => [...T], [T]),
    De = Qt.lead + Math.max(0, jt.length - 1) * Qt.stagger + Qt.letter;
  (Q.useEffect(() => {
    if (P || E === 'manual') return;
    if (E === 'mount') {
      Nl(!0);
      return;
    }
    const Y = b.current;
    if (!Y || typeof IntersectionObserver > 'u') {
      Nl(!0);
      return;
    }
    const L = new IntersectionObserver(
      (vl) => {
        var st;
        for (const Ll of vl) {
          const rl = ((st = Ll.rootBounds) == null ? void 0 : st.height) ?? window.innerHeight;
          Ll.isIntersecting &&
            (Ll.intersectionRatio >= 0.5 || Ll.intersectionRect.height >= rl * 0.5) &&
            (Nl(!0), L.disconnect());
        }
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    return (L.observe(Y), () => L.disconnect());
  }, [P, E]),
    Q.useLayoutEffect(() => {
      const Y = M.current,
        L = G.current,
        vl = nl.current;
      if (!Y || !L || !vl) return;
      const st = c(() => {
        Y.style.fontSize = Ad;
        const rl = Y.clientWidth,
          El = L.scrollWidth,
          Vl = Number.parseFloat(getComputedStyle(Y).fontSize) || 72,
          rt = rl > 0 && El > rl ? Math.max(24, Math.floor(Vl * (rl / El) * 10) / 10) : 0;
        rt && (Y.style.fontSize = `${rt}px`);
        const Pl = L.getBoundingClientRect(),
          In = vl.getBoundingClientRect(),
          ju = Math.max(0, Math.round((Pl.bottom - In.top) * 10) / 10);
        Dt((qa) => (qa.descent === ju && qa.fit === rt ? qa : { descent: ju, fit: rt }));
      }, 'measure');
      if ((st(), typeof ResizeObserver > 'u')) return;
      const Ll = new ResizeObserver(() => st());
      return (Ll.observe(Y, { box: 'border-box' }), () => Ll.disconnect());
    }, [T]),
    Q.useLayoutEffect(() => {
      const Y = Rt.current;
      if (((Rt.current = jl), Y === jl)) return;
      for (const rl of Rl.current) rl.cancel();
      Rl.current = [];
      for (const rl of cl.current) window.clearTimeout(rl);
      cl.current = [];
      const L = p.current.slice(0, jt.length),
        vl = r.current,
        st = !yl && L.every((rl) => Me(rl));
      if (jl) {
        if (!st) {
          (kl(!0),
            cl.current.push(
              window.setTimeout(() => {
                var El;
                return (El = xt.current) == null ? void 0 : El.call(xt);
              }, 0),
            ));
          return;
        }
        const rl = L.map((El, Vl) =>
          El.animate([{ transform: 'translateY(110%)' }, { transform: 'translateY(0%)' }], {
            duration: Qt.letter,
            delay: Qt.lead + Vl * Qt.stagger,
            easing: gf,
            fill: 'backwards',
          }),
        );
        if ((Rl.current.push(...rl), Me(vl))) {
          const El = getComputedStyle(vl).opacity;
          Rl.current.push(
            vl.animate([{ opacity: 0 }, { opacity: El }], {
              duration: Qt.reflection,
              delay: De + 100,
              easing: 'ease-out',
              fill: 'backwards',
            }),
          );
        }
        (Promise.all(rl.map((El) => El.finished)).then(
          () => {
            var El;
            return (El = xt.current) == null ? void 0 : El.call(xt);
          },
          () => {},
        ),
          cl.current.push(window.setTimeout(() => kl(!0), De + Qt.statusAfter)));
        return;
      }
      if (Y === null || !st) return;
      const Ll = L.length - 1;
      if (
        (L.forEach((rl, El) => {
          Rl.current.push(
            rl.animate([{ transform: 'translateY(0%)' }, { transform: 'translateY(110%)' }], {
              duration: Qt.drop,
              delay: (Ll - El) * 20,
              easing: Ev,
              fill: 'backwards',
            }),
          );
        }),
        Me(vl))
      ) {
        const rl = vl.getAnimations().length ? '0' : getComputedStyle(vl).opacity;
        Rl.current.push(
          vl.animate([{ opacity: rl === '0' ? 0 : rl }, { opacity: 0 }], {
            duration: 200,
            easing: 'ease-out',
            fill: 'backwards',
          }),
        );
      }
    }, [jl, yl, jt.length, De]),
    Q.useLayoutEffect(() => {
      if (!pl) return;
      const Y = R.current,
        L = O.current,
        vl = C.current,
        st = ll.current.filter((rl) => !!rl);
      if (yl || !Me(Y)) return;
      const Ll = [];
      return (
        Ll.push(
          Y.animate([{ transform: 'scale(0)' }, { transform: 'scale(1)' }], {
            duration: 200,
            easing: gf,
            fill: 'backwards',
          }),
        ),
        Me(vl) &&
          Ll.push(
            vl.animate([{ opacity: 0 }, { opacity: 1 }], {
              duration: 320,
              delay: 120,
              easing: 'ease-out',
              fill: 'backwards',
            }),
          ),
        st.forEach((rl, El) => {
          Me(rl) &&
            Ll.push(
              rl.animate([{ transform: 'translateY(100%)' }, { transform: 'translateY(0%)' }], {
                duration: 380,
                delay: Qt.clocksAfter + El * 120,
                easing: gf,
                fill: 'backwards',
              }),
            );
        }),
        Me(L) &&
          Ll.push(
            L.animate(
              [
                { transform: 'scale(1)', opacity: 0.55 },
                { transform: 'scale(2.1)', opacity: 0 },
              ],
              {
                duration: 2400,
                delay: 400,
                iterations: Number.POSITIVE_INFINITY,
                easing: 'ease-out',
              },
            ),
          ),
        () => {
          for (const rl of Ll) rl.cancel();
        }
      );
    }, [pl, yl]));
  const Je = (H ?? []).map((Y) => Y.timeZone).join('|');
  (Q.useEffect(() => {
    if (!Je) return;
    let Y = 0;
    const L = c(() => {
      (Zt(Date.now()), (Y = window.setTimeout(L, 6e4 - (Date.now() % 6e4) + 20)));
    }, 'tick');
    return (L(), () => window.clearTimeout(Y));
  }, [Je]),
    Q.useEffect(
      () => () => {
        for (const Y of Rl.current) Y.cancel();
        for (const Y of cl.current) window.clearTimeout(Y);
      },
      [],
    ));
  const Ha = c((Y) => {
      var vl;
      ft(Y);
      const L = ((vl = p.current[Y]) == null ? void 0 : vl.firstElementChild) ?? null;
      yl ||
        !Me(L) ||
        L.getAnimations().length ||
        L.animate([{ backgroundPosition: '0% 0%' }, { backgroundPosition: '100% 0%' }], {
          duration: 640,
          easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        });
    }, 'glint'),
    $n = c(async (Y) => {
      if ((Y.preventDefault(), !U || Sl === 'sending' || Sl === 'done')) return;
      const L = K.current,
        vl = (L == null ? void 0 : L.value.trim()) ?? '';
      if (!L || !L.checkValidity() || !vl) {
        _l('invalid');
        return;
      }
      _l('sending');
      try {
        (await U.onSubscribe(vl), _l('done'));
      } catch {
        _l('idle');
      }
    }, 'subscribe'),
    Ya = (d == null ? void 0 : d.tone) ?? 'ok',
    et = Yt.descent,
    Fn = Yt.fit ? `${Yt.fit}px` : Ad,
    ja = ql ? new Date(ql) : null;
  return D.jsx('footer', {
    ...bl,
    ref: c((Y) => {
      ((b.current = Y), typeof Al == 'function' ? Al(Y) : Al && (Al.current = Y));
    }, 'ref'),
    'data-slot': 'wordmark-reveal-footer',
    'data-revealed': jl ? 'true' : 'false',
    'data-lit': pl ? 'true' : 'false',
    'data-reveal': E,
    className: `@container relative flex w-full flex-col bg-background text-foreground ${Dl}`,
    children: D.jsxs('div', {
      className:
        'mx-auto flex w-full max-w-[1200px] flex-1 flex-col px-6 pt-8 @3xl:px-10 @3xl:pt-10',
      children: [
        D.jsxs('div', {
          className: 'grid gap-8 @2xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] @2xl:gap-10',
          children: [
            _ &&
              D.jsxs('div', {
                'data-brand': !0,
                className: 'max-w-[340px]',
                children: [
                  D.jsxs('div', {
                    className: 'flex items-center gap-2.5',
                    children: [
                      _.mark &&
                        D.jsx('span', {
                          'aria-hidden': 'true',
                          className:
                            'inline-flex size-7 items-center justify-center text-foreground [&_svg]:size-7',
                          children: _.mark,
                        }),
                      D.jsx('span', {
                        className: 'text-[15px] font-semibold tracking-tight',
                        children: _.name,
                      }),
                    ],
                  }),
                  D.jsx('p', {
                    className: 'mt-3 text-sm leading-relaxed text-muted-foreground',
                    children: _.blurb,
                  }),
                  U &&
                    D.jsxs('form', {
                      'data-newsletter': !0,
                      'data-status': Sl,
                      noValidate: !0,
                      onSubmit: $n,
                      className: 'mt-4 flex items-stretch gap-2',
                      children: [
                        D.jsxs('div', {
                          className: 'min-w-0 flex-1',
                          children: [
                            D.jsx('label', {
                              htmlFor: `${tt}-email`,
                              className: 'sr-only',
                              children: U.label ?? 'Email address',
                            }),
                            D.jsx('input', {
                              ref: K,
                              id: `${tt}-email`,
                              name: 'email',
                              type: 'email',
                              required: !0,
                              autoComplete: 'email',
                              placeholder: U.placeholder ?? 'you@company.com',
                              'aria-invalid': Sl === 'invalid' ? 'true' : void 0,
                              'aria-describedby': Sl === 'invalid' ? `${tt}-email-error` : void 0,
                              disabled: Sl === 'done' || Sl === 'sending',
                              onChange: c(() => {
                                Sl === 'invalid' && _l('idle');
                              }, 'onChange'),
                              className: `h-9 w-full min-w-0 rounded-lg border bg-background px-3 text-sm outline-none transition-colors motion-reduce:transition-none placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-70 ${Sl === 'invalid' ? 'border-destructive' : 'border-border'}`,
                            }),
                            Sl === 'invalid' &&
                              D.jsx('p', {
                                id: `${tt}-email-error`,
                                className: 'mt-1 text-xs text-destructive',
                                children: 'Enter a valid email address.',
                              }),
                          ],
                        }),
                        D.jsxs('button', {
                          type: 'submit',
                          'data-subscribe': !0,
                          'aria-label': Sl === 'done' ? (U.doneLabel ?? 'Subscribed') : void 0,
                          className: `inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg px-3.5 text-sm font-medium outline-none transition-[background-color,color,width] duration-300 motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${Sl === 'done' ? 'bg-muted text-foreground' : 'bg-primary text-primary-foreground hover:bg-primary/90'}`,
                          children: [
                            Sl === 'sending' &&
                              D.jsx(Sv, {
                                className: 'size-4 animate-spin motion-reduce:animate-none',
                                'aria-hidden': 'true',
                              }),
                            Sl === 'done'
                              ? D.jsx(gv, {
                                  className: 'size-4 text-chart-2',
                                  'aria-hidden': 'true',
                                })
                              : null,
                            Sl === 'done'
                              ? (U.doneLabel ?? 'Subscribed')
                              : (U.buttonLabel ?? 'Subscribe'),
                          ],
                        }),
                        D.jsx('p', {
                          className: 'sr-only',
                          'aria-live': 'polite',
                          children: Sl === 'done' ? (U.doneLabel ?? 'Subscribed') : '',
                        }),
                      ],
                    }),
                ],
              }),
            D.jsx('div', {
              className: `grid gap-6 ${x.length >= 3 ? 'grid-cols-3' : x.length === 2 ? 'grid-cols-2' : 'grid-cols-1'}`,
              children: x.map((Y) =>
                D.jsxs(
                  'nav',
                  {
                    'aria-label': Y.title,
                    'data-column': !0,
                    children: [
                      D.jsx('p', {
                        className:
                          'text-xs font-medium uppercase tracking-wide text-muted-foreground',
                        children: Y.title,
                      }),
                      D.jsx('ul', {
                        className: 'mt-3 space-y-2',
                        children: Y.links.map((L) =>
                          D.jsx(
                            'li',
                            {
                              children: D.jsx('a', {
                                href: L.href,
                                className:
                                  'inline-block rounded-sm text-sm text-foreground/80 outline-none transition-colors motion-reduce:transition-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                                children: L.label,
                              }),
                            },
                            L.label,
                          ),
                        ),
                      }),
                    ],
                  },
                  Y.title,
                ),
              ),
            }),
          ],
        }),
        (d || (H && H.length > 0)) &&
          D.jsxs('div', {
            'data-band': !0,
            className:
              'mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border py-3 text-xs @3xl:mt-10',
            children: [
              d &&
                D.jsxs('p', {
                  role: 'status',
                  'data-status-indicator': !0,
                  'data-tone': Ya,
                  className: 'flex items-center gap-2.5 text-foreground/80',
                  children: [
                    D.jsxs('span', {
                      className: 'relative inline-flex size-2.5 items-center justify-center',
                      children: [
                        D.jsx('span', {
                          ref: O,
                          'aria-hidden': 'true',
                          'data-halo': !0,
                          className: `absolute inset-0 rounded-full ${zd[Ya]} ${pl && !yl ? '' : 'opacity-0'}`,
                        }),
                        D.jsx('span', {
                          ref: R,
                          'data-dot': !0,
                          className: `relative size-2.5 rounded-full ${zd[Ya]}`,
                          style: { transform: pl ? 'scale(1)' : 'scale(0)' },
                        }),
                      ],
                    }),
                    D.jsx('span', {
                      ref: C,
                      style: { opacity: pl ? 1 : 0 },
                      children: pl ? d.label : '',
                    }),
                  ],
                }),
              H &&
                H.length > 0 &&
                D.jsx('ul', {
                  'data-offices': !0,
                  'aria-label': 'Office hours',
                  className:
                    'flex flex-wrap items-center gap-x-4 gap-y-1 tabular-nums text-muted-foreground',
                  children: H.map((Y, L) =>
                    D.jsx(
                      'li',
                      {
                        'data-office': Y.timeZone,
                        className: 'overflow-hidden leading-5',
                        children: D.jsxs('span', {
                          ref: c((vl) => {
                            ll.current[L] = vl;
                          }, 'ref'),
                          className: 'inline-flex items-baseline gap-1.5 will-change-transform',
                          style: { transform: pl ? 'translateY(0%)' : 'translateY(100%)' },
                          children: [
                            D.jsx('span', { children: Y.city }),
                            D.jsx('span', {
                              'data-office-time': !0,
                              className: 'font-medium text-foreground/80',
                              children: ja ? Av(ja, Y.timeZone) : '',
                            }),
                          ],
                        }),
                      },
                      Y.timeZone + Y.city,
                    ),
                  ),
                }),
            ],
          }),
        D.jsxs('div', {
          ref: M,
          'data-wordmark': !0,
          role: 'img',
          'aria-label': T,
          onPointerLeave: c(() => ft(-1), 'onPointerLeave'),
          className:
            'relative mt-auto select-none pt-8 font-extrabold @3xl:pt-12 leading-none tracking-[-0.04em] [--glint:color-mix(in_oklch,var(--color-foreground)_42%,var(--color-background))] [--wm:var(--color-foreground)] dark:[--glint:var(--color-foreground)] dark:[--wm:color-mix(in_oklch,var(--color-foreground)_90%,transparent)]',
          style: { fontSize: Fn },
          children: [
            D.jsxs('div', {
              ref: G,
              'data-row': !0,
              className: 'relative whitespace-nowrap',
              style: { clipPath: `inset(-100% 0 ${et}px 0)`, marginBottom: `${-et}px` },
              children: [
                jt.map((Y, L) =>
                  D.jsx(
                    'span',
                    {
                      ref: c((vl) => {
                        p.current[L] = vl;
                      }, 'ref'),
                      'data-letter': L,
                      'aria-hidden': 'true',
                      onPointerEnter: c(() => Ha(L), 'onPointerEnter'),
                      className: 'inline-block will-change-transform',
                      style: { transform: jl ? 'translateY(0%)' : 'translateY(110%)' },
                      children: D.jsx('span', {
                        'data-glyph': !0,
                        className:
                          'inline-block transition-transform duration-150 ease-out will-change-transform motion-reduce:transition-none',
                        style: {
                          transform: Wl === L ? 'translateY(-6px)' : 'translateY(0px)',
                          color: 'var(--wm)',
                          backgroundImage:
                            'linear-gradient(105deg, var(--wm) 0%, var(--wm) 46%, var(--glint) 50%, var(--wm) 54%, var(--wm) 100%)',
                          backgroundSize: '250% 100%',
                          backgroundPosition: '0% 0%',
                          backgroundClip: 'text',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                        },
                        children: Y === ' ' ? ' ' : Y,
                      }),
                    },
                    `${L}-${Y}`,
                  ),
                ),
                D.jsx('span', {
                  ref: nl,
                  'aria-hidden': 'true',
                  'data-baseline': !0,
                  className: 'inline-block h-0 w-0 align-baseline',
                }),
              ],
            }),
            D.jsx('div', {
              'data-floor': !0,
              'aria-hidden': 'true',
              className: 'relative h-px w-full bg-border',
            }),
            q &&
              D.jsx('div', {
                ref: r,
                'data-reflection': !0,
                'aria-hidden': 'true',
                className: 'relative overflow-hidden opacity-[0.14] dark:opacity-10',
                style: {
                  height: '0.42em',
                  maskImage: 'linear-gradient(to bottom, black 0%, transparent 92%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, black 0%, transparent 92%)',
                  opacity: jl ? void 0 : 0,
                },
                children: D.jsx('div', {
                  'data-mirror-row': !0,
                  className: 'whitespace-nowrap',
                  style: { transform: 'scaleY(-1)', marginTop: `${-et - 1}px` },
                  children: jt.map((Y, L) =>
                    D.jsx(
                      'span',
                      {
                        'data-mirror': L,
                        className:
                          'inline-block transition-transform duration-150 ease-out will-change-transform motion-reduce:transition-none',
                        style: {
                          transform: Wl === L ? 'translateY(-6px)' : 'translateY(0px)',
                          color: 'var(--wm)',
                          filter: 'blur(1px)',
                        },
                        children: Y === ' ' ? ' ' : Y,
                      },
                      `${L}-${Y}`,
                    ),
                  ),
                }),
              }),
          ],
        }),
        D.jsxs('div', {
          'data-legal': !0,
          className:
            'flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4 text-xs text-muted-foreground',
          children: [
            D.jsxs('div', {
              className: 'flex flex-wrap items-center gap-x-4 gap-y-1',
              children: [
                _ && D.jsxs('span', { children: ['© ', new Date().getFullYear(), ' ', _.name] }),
                $ == null
                  ? void 0
                  : $.map((Y) =>
                      D.jsx(
                        'a',
                        {
                          href: Y.href,
                          className:
                            'rounded-sm outline-none transition-colors motion-reduce:transition-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                          children: Y.label,
                        },
                        Y.label,
                      ),
                    ),
              ],
            }),
            J &&
              J.length > 0 &&
              D.jsx('ul', {
                'aria-label': 'Social links',
                className: 'flex items-center gap-1',
                children: J.map((Y) =>
                  D.jsx(
                    'li',
                    {
                      children: D.jsx('a', {
                        href: Y.href,
                        'aria-label': Y.label,
                        className:
                          'inline-flex size-8 items-center justify-center rounded-lg outline-none transition-colors motion-reduce:transition-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4',
                        children: Y.icon,
                      }),
                    },
                    Y.label,
                  ),
                ),
              }),
          ],
        }),
      ],
    }),
  });
}
c(zv, 'WordmarkRevealFooter');
export default zv;
