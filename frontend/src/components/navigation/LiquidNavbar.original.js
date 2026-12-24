import * as dl from 'react';
import * as K from 'react/jsx-runtime';

// Original LiquidNavbar component and renderer extracted from the supplied demo bundle.
const f = (value, name) =>
  Object.defineProperty(value, 'name', { value: name, configurable: true });
const Ru = f(
    (D) =>
      K.jsx('svg', {
        viewBox: '0 0 24 24',
        width: '18',
        height: '18',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: '1.8',
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': 'true',
        children: D,
      }),
    'I',
  ),
  Gt = {
    home: Ru(
      K.jsxs(K.Fragment, {
        children: [
          K.jsx('path', { d: 'M3.5 11.2 12 4l8.5 7.2' }),
          K.jsx('path', { d: 'M6 9.6V20h12V9.6' }),
          K.jsx('path', { className: 'nv-door', d: 'M10 20v-5h4v5Z' }),
        ],
      }),
    ),
    globe: Ru(
      K.jsxs(K.Fragment, {
        children: [
          K.jsx('circle', { cx: '12', cy: '12', r: '8.5' }),
          K.jsx('path', {
            d: 'M3.5 12h17M12 3.5c2.6 2.4 2.6 14.6 0 17M12 3.5c-2.6 2.4-2.6 14.6 0 17',
          }),
        ],
      }),
    ),
    plane: Ru(K.jsx('path', { d: 'M21 12.2 3.6 5.4l2.7 6.8-2.7 6.4L21 12.2Zm-14.7 0H13' })),
    drop: Ru(K.jsx('path', { d: 'M12 3.5s6 6.4 6 10.6a6 6 0 0 1-12 0C6 9.9 12 3.5 12 3.5Z' })),
    user: Ru(
      K.jsxs(K.Fragment, {
        children: [
          K.jsx('circle', { cx: '12', cy: '8.5', r: '3.8' }),
          K.jsx('path', { d: 'M4.8 20c1.2-3.4 4-5 7.2-5s6 1.6 7.2 5' }),
        ],
      }),
    ),
  },
  c1 = [
    { label: 'Home', icon: Gt.home, fx: 'glow' },
    { label: 'Explore', icon: Gt.globe, fx: 'spin' },
    { label: 'Flights', icon: Gt.plane, fx: 'plane' },
    { label: 'Weather', icon: Gt.drop, fx: 'drop' },
    { label: 'Profile', icon: Gt.user, fx: 'wave' },
  ],
  Zl = 14,
  i1 = `
.nimbus-nav{--n-tint:rgba(255,255,255,.14);--n-fg:#0B132B;--n-fg-soft:rgba(11,19,43,.6);--n-rim:rgba(255,255,255,.7);
  position:relative;display:inline-flex;align-items:center;gap:2px;padding:6px;border-radius:999px;isolation:isolate;
  font-family:ui-sans-serif,-apple-system,"SF Pro Text","Segoe UI",system-ui,sans-serif;-webkit-font-smoothing:antialiased;user-select:none;-webkit-tap-highlight-color:transparent}
.nimbus-nav[data-tone="dark"]{--n-tint:rgba(10,18,40,.26);--n-fg:#F1F7FF;--n-fg-soft:rgba(241,247,255,.66);--n-rim:rgba(255,255,255,.34)}
.nimbus-glass{position:absolute;inset:0;border-radius:inherit;z-index:-2;overflow:hidden;background:var(--n-tint);
  -webkit-backdrop-filter:blur(10px) saturate(1.2) brightness(1.08);backdrop-filter:blur(10px) saturate(1.2) brightness(1.08);
  box-shadow:inset 0 1px 1px var(--n-rim),inset 0 0 0 1px rgba(255,255,255,.2),0 12px 32px -14px rgba(0,40,90,.5),0 2px 6px rgba(0,40,90,.1)}
.nimbus-nav[data-refract="on"] .nimbus-glass{-webkit-backdrop-filter:url(#nimbus-refract) blur(2px) saturate(1.2) brightness(1.08);backdrop-filter:url(#nimbus-refract) blur(2px) saturate(1.2) brightness(1.08)}
.nimbus-water{position:absolute;left:${-Zl}px;top:${-Zl}px;z-index:-1;pointer-events:none}
.nimbus-nav[data-gl="off"] .nimbus-water{display:none}
.nimbus-drop{display:none;position:absolute;top:6px;bottom:6px;left:0;border-radius:999px;z-index:-1;pointer-events:none;will-change:transform,width;
  background:radial-gradient(120% 140% at 30% 0%,rgba(255,255,255,.75),rgba(255,255,255,0) 55%),rgba(255,255,255,.38);
  box-shadow:inset 0 1px 1px rgba(255,255,255,.95),inset 0 -2px 6px rgba(0,162,255,.22),inset 0 0 0 1px rgba(255,255,255,.55),0 6px 16px -6px rgba(0,70,140,.45)}
.nimbus-nav[data-gl="off"] .nimbus-drop{display:block}
.nimbus-item{position:relative;z-index:1;display:inline-flex;align-items:center;gap:8px;height:42px;padding:0 16px;border:0;border-radius:999px;background:none;color:var(--n-fg-soft);
  font-family:inherit;font-weight:500;font-size:14px;line-height:1;letter-spacing:-.01em;text-decoration:none;cursor:pointer;transition:color .25s}
.nimbus-item:hover,.nimbus-item[aria-current="page"]{color:var(--n-fg)}
.nimbus-item:focus-visible{outline:2px solid #00A2FF;outline-offset:2px}
.nv-ico{position:relative;display:inline-flex;flex:none}
.nv-ico svg{transition:transform .45s cubic-bezier(.3,1.6,.5,1)}
.nimbus-item[aria-current="page"] .nv-ico svg{transform:translateY(-1px) scale(1.08)}
.nv-door{fill:transparent}
.nv-ico[data-fx="pop"] svg{animation:nvPop .5s cubic-bezier(.3,1.6,.5,1) both}
@keyframes nvPop{0%{transform:scale(.72)}60%{transform:scale(1.2)}100%{transform:translateY(-1px) scale(1.08)}}
.nv-ico[data-fx="plane"] svg{animation:nvPlane 1.15s cubic-bezier(.55,0,.3,1) both}
@keyframes nvPlane{0%{transform:none}12%{transform:translate(-3px,2px) rotate(7deg)}42%{transform:translate(64px,-26px) rotate(-24deg) scale(.9);opacity:0}43%{transform:translate(-60px,16px) rotate(-12deg) scale(.9);opacity:0}58%{opacity:1}80%{transform:translate(3px,-1px) rotate(2deg)}100%{transform:translateY(-1px) scale(1.08)}}
.nv-ico[data-fx="plane"]::after{content:"";position:absolute;left:55%;top:48%;height:2px;width:46px;border-radius:2px;transform-origin:0 50%;
  background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.95));animation:nvTrail 1.15s ease-out both;pointer-events:none}
@keyframes nvTrail{0%,8%{opacity:0;transform:rotate(-22deg) scaleX(0)}30%{opacity:.9;transform:rotate(-22deg) scaleX(1)}55%,100%{opacity:0;transform:rotate(-22deg) translateX(30px) scaleX(.2)}}
.nv-ico[data-fx="drop"] svg{animation:nvDrop .95s cubic-bezier(.4,0,.3,1) both;transform-origin:50% 100%}
@keyframes nvDrop{0%{transform:translateY(-1px)}26%{transform:translateY(-13px) scale(.88,1.12)}46%{transform:translateY(3px) scale(1.3,.68)}62%{transform:translateY(-3px) scale(.92,1.08)}80%{transform:translateY(0) scale(1.04,.97)}100%{transform:translateY(-1px) scale(1.08)}}
.nv-ico[data-fx="drop"]::before,.nv-ico[data-fx="drop"]::after{content:"";position:absolute;bottom:0;left:50%;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:currentColor;opacity:0;pointer-events:none}
.nv-ico[data-fx="drop"]::before{animation:nvSplashL .95s ease-out both}
.nv-ico[data-fx="drop"]::after{animation:nvSplashR .95s ease-out both}
@keyframes nvSplashL{0%,44%{opacity:0;transform:none}50%{opacity:.9;transform:translate(-5px,-6px)}75%,100%{opacity:0;transform:translate(-11px,1px) scale(.4)}}
@keyframes nvSplashR{0%,44%{opacity:0;transform:none}50%{opacity:.9;transform:translate(5px,-7px)}75%,100%{opacity:0;transform:translate(12px,1px) scale(.4)}}
.nv-ico[data-fx="spin"] svg{animation:nvSpin 1s cubic-bezier(.2,.75,.25,1) both}
@keyframes nvSpin{0%{transform:perspective(80px) rotateY(0)}100%{transform:perspective(80px) rotateY(360deg) translateY(-1px) scale(1.08)}}
.nv-ico[data-fx="glow"] svg{animation:nvHop .8s cubic-bezier(.3,1.4,.5,1) both;transform-origin:50% 100%}
@keyframes nvHop{0%{transform:none}30%{transform:translateY(-5px) scale(1.04,.96)}55%{transform:translateY(0) scale(1.12,.88)}75%{transform:translateY(-2px) scale(.98,1.04)}100%{transform:translateY(-1px) scale(1.08)}}
.nv-ico[data-fx="glow"] .nv-door{animation:nvDoor 1.3s ease both}
@keyframes nvDoor{0%{fill:transparent}30%{fill:#FFF3A8}100%{fill:rgba(126,232,255,.6)}}
.nv-ico[data-fx="wave"] svg{animation:nvWave .9s ease-in-out both;transform-origin:50% 92%}
@keyframes nvWave{0%{transform:none}20%{transform:rotate(-15deg)}40%{transform:rotate(12deg)}60%{transform:rotate(-8deg)}80%{transform:rotate(4deg)}100%{transform:translateY(-1px) scale(1.08)}}
.nimbus-nav[data-compact="true"] .nimbus-item{padding:0 13px}
.nimbus-nav[data-compact="true"] .nimbus-label{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media (max-width:520px){.nimbus-nav:not([data-compact="false"]) .nimbus-item{padding:0 13px}.nimbus-nav:not([data-compact="false"]) .nimbus-label{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}}
@media (prefers-reduced-motion:reduce){.nv-ico svg,.nv-ico::before,.nv-ico::after,.nv-door{animation:none!important;transition:none}}
`,
  s1 = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',
  o1 = `precision highp float;
uniform vec2 uRes;uniform float uDpr;uniform float uTime;uniform vec4 uPill;
uniform vec4 uBlob[6];uniform float uSy[6];uniform vec4 uRip[6];uniform vec3 uMouse;uniform float uDark;uniform float uAmb;
float sdRB(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float sdCap(vec2 p,vec4 B,float sy){p-=B.xy;p.y/=sy;p.x=max(abs(p.x)-B.z,0.);return(length(p)-B.w)*min(1.,sy);}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float dropD(vec2 p){float d=1e4;for(int i=0;i<6;i++){if(uBlob[i].w>.5){d=smin(d,sdCap(p,uBlob[i],uSy[i]),13.);}}return d;}
float pillD(vec2 p){vec2 h=uPill.zw*.5;return sdRB(p-uPill.xy-h,h,h.y);}
float lens(float d,float w){float t=clamp(-d/w,0.,1.);return sqrt(1.-(1.-t)*(1.-t));}
float waves(vec2 p){float w=0.;
 for(int i=0;i<6;i++){vec4 R=uRip[i];if(R.w>0.){float x=length(p-R.xy)-R.z*240.;w+=R.w*exp(-R.z*1.7)*sin(x*.3)*exp(-x*x/700.);}}
 vec2 m=p-uMouse.xy;w+=uMouse.z*3.6*exp(-dot(m,m)/1000.);
 w+=uAmb*(sin(p.x*.05+uTime*1.2)*.45+sin(p.x*.13-uTime*.85+p.y*.2)*.25);return w;}
float H(vec2 p){float dp=pillD(p);return lens(dp,uPill.w*.36)*2.4+lens(dropD(p),11.)*7.5+waves(p)*smoothstep(0.,7.,-dp);}
float caus(vec2 p,float t){vec2 q=p;float c=0.;for(int i=0;i<3;i++){q+=vec2(sin(q.y*1.1+t),cos(q.x*1.3-t*.7))*.6;c+=1./(1.+16.*abs(sin(q.x)*sin(q.y)));}return c/3.;}
void main(){
 vec2 p=vec2(gl_FragCoord.x,uRes.y*uDpr-gl_FragCoord.y)/uDpr;
 float dp=pillD(p);float dd=dropD(p);
 float h0=H(p);vec3 n=normalize(vec3(h0-H(p+vec2(1.,0.)),h0-H(p+vec2(0.,1.)),1.));
 vec3 V=vec3(0.,0.,1.);
 float spec=pow(max(dot(reflect(-normalize(vec3(-.45,-.8,.85)),n),V),0.),70.);
 float spec2=pow(max(dot(reflect(-normalize(vec3(.6,.75,.7)),n),V),0.),22.)*.3;
 float fres=clamp((1.-n.z)*4.,0.,1.);
 vec3 irid=.5+.5*cos(6.2831*(vec3(0.,.33,.67)+fres*.85+p.x*.0028+uTime*.035));
 float pm=smoothstep(1.,-1.,dp);float dm=smoothstep(1.,-1.,dd)*smoothstep(1.,-2.,dp);
 float sh=smoothstep(9.,-9.,dropD(p-vec2(0.,5.)))*(1.-dm)*pm*(.11+.07*uDark);
 vec3 c=vec3(0.,.14,.36)*sh;float a=sh;
 float pa=clamp(pm*(fres*.5+spec*.9+spec2),0.,1.);
 c=mix(vec3(1.),irid,.5*fres)*pa+c*(1.-pa);a=pa+a*(1.-pa);
 float th=lens(dd,11.);
 float cs=caus((p+n.xy*th*18.)*.085,uTime*.9);
 vec3 tint=mix(vec3(.80,.95,1.),vec3(.55,.82,1.),uDark);
 float rim=dm*(1.-smoothstep(0.,8.,-dd));
 float cres=dm*smoothstep(.12,.55,dot(n.xy,normalize(vec2(.55,.85))))*smoothstep(0.,3.,-dd);
 float body=.5+.5*clamp(-n.y*3.,-1.,1.);
 float da=dm*(.26+.14*body)*(1.-.35*uDark);vec3 dc=mix(tint,vec3(1.),body*.6);
 float la=rim*.22;vec3 lc=mix(vec3(0.,.42,.78),vec3(.1,.55,.95),uDark);dc=lc*la+dc*da*(1.-la);da=la+da*(1.-la);
 la=clamp(cres*.7+smoothstep(.6,1.,cs)*.28*th*dm,0.,1.);dc=vec3(1.)*la+dc*(1.-la);da=la+da*(1.-la);
 la=clamp(dm*(spec*1.2+spec2*.5),0.,1.);dc=vec3(1.)*la+dc*(1.-la);da=la+da*(1.-la);
 la=dm*smoothstep(-2.,0.,dd)*.4;dc=mix(vec3(1.),irid,.35)*la+dc*(1.-la);da=la+da*(1.-la);
 c=dc+c*(1.-da);a=da+a*(1.-da);
 gl_FragColor=vec4(c,a);
}`;
function r1() {
  return {
    a: { x: 0, v: 0 },
    b: { x: 0, v: 0 },
    sy: { s: 1, v: 0 },
    lead: 0,
    lagFrom: 0,
    sats: [],
    rips: [],
    t: { x: 0, cy: 0, q: 0, r: 21 },
    q: 0,
    mouse: { x: 0, y: 0, s: 0, on: !1 },
    moving: !1,
    split: !1,
    ready: !1,
    w: 0,
    h: 0,
    visible: !0,
    reduce: !1,
    raf: 0,
    last: 0,
    time: 0,
    glc: null,
  };
}
f(r1, 'makeState');
function d1(D) {
  const O = D.getContext('webgl', { premultipliedAlpha: !0, alpha: !0, antialias: !1 });
  if (!O) return null;
  const V = f((x, B) => {
      const I = O.createShader(x);
      return (
        O.shaderSource(I, B),
        O.compileShader(I),
        O.getShaderParameter(I, O.COMPILE_STATUS) ? I : null
      );
    }, 'sh'),
    m = V(O.VERTEX_SHADER, s1),
    j = V(O.FRAGMENT_SHADER, o1);
  if (!m || !j) return null;
  const Y = O.createProgram();
  if (
    (O.attachShader(Y, m),
    O.attachShader(Y, j),
    O.linkProgram(Y),
    !O.getProgramParameter(Y, O.LINK_STATUS))
  )
    return null;
  O.useProgram(Y);
  const k = O.createBuffer();
  (O.bindBuffer(O.ARRAY_BUFFER, k),
    O.bufferData(O.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), O.STATIC_DRAW));
  const ml = O.getAttribLocation(Y, 'a');
  (O.enableVertexAttribArray(ml), O.vertexAttribPointer(ml, 2, O.FLOAT, !1, 0, 0));
  const H = {};
  for (const x of [
    'uRes',
    'uDpr',
    'uTime',
    'uPill',
    'uBlob',
    'uSy',
    'uRip',
    'uMouse',
    'uDark',
    'uAmb',
  ])
    H[x] = O.getUniformLocation(Y, x);
  return { gl: O, u: H };
}
f(d1, 'initGL');
function v1() {
  var O;
  if (typeof window > 'u' || typeof CSS > 'u') return !1;
  const D = navigator.userAgent;
  return (
    /Chrome\/|Chromium\/|Edg\//.test(D) &&
    !/Firefox\//.test(D) &&
    !!((O = CSS.supports) != null && O.call(CSS, 'backdrop-filter', 'url(#a)'))
  );
}
f(v1, 'supportsRefraction');
function h1({
  items: D = c1,
  defaultActive: O = 0,
  active: V,
  onChange: m,
  tone: j = 'light',
  compact: Y,
  sound: k = !1,
  className: ml,
  style: H,
}) {
  const [x, B] = dl.useState(O),
    I = V ?? x,
    tl = dl.useRef(null),
    zl = dl.useRef(null),
    El = dl.useRef(null),
    kl = dl.useRef([]),
    jl = dl.useRef([]),
    _t = dl.useRef(null),
    Al = dl.useRef(r1()),
    [Ul, Il] = dl.useState('on'),
    [al, Wl] = dl.useState(!1),
    [Vl, $l] = dl.useState({ i: -1, n: 0 }),
    ft = j === 'dark' ? 1 : 0,
    jt = dl.useRef(ft);
  jt.current = ft;
  const yt = dl.useCallback(() => {
      const d = Al.current,
        A = d.t,
        b = Math.abs(d.a.x - d.b.x),
        z = Math.min(b / (2 * (d.q + A.r) || 1), 1),
        w = A.r * (1 - 0.3 * z);
      if (d.glc) {
        const { gl: N, u: ll } = d.glc,
          Fl = Math.min(window.devicePixelRatio || 1, 2);
        (N.viewport(0, 0, N.drawingBufferWidth, N.drawingBufferHeight),
          N.uniform2f(ll.uRes, d.w + Zl * 2, d.h + Zl * 2),
          N.uniform1f(ll.uDpr, Fl),
          N.uniform1f(ll.uTime, d.time),
          N.uniform4f(ll.uPill, Zl, Zl, d.w, d.h));
        const lt = new Float32Array(24),
          Ut = new Float32Array(6).fill(1),
          Ma = d.lead === 0 ? d.a : d.b,
          L = d.lead === 0 ? d.b : d.a;
        (lt.set(
          [
            Ma.x,
            A.cy,
            d.q * (1 - 0.25 * z),
            A.r * (1 - 0.12 * z),
            L.x,
            A.cy,
            d.q * (1 - 0.8 * z),
            A.r * (1 - 0.5 * z),
          ],
          0,
        ),
          (Ut[0] = Ut[1] = d.sy.s),
          d.sats.slice(0, 4).forEach((Ll, Nl) => lt.set([Ll.x, Ll.y, 0, Ll.r], 8 + Nl * 4)),
          N.uniform4fv(ll.uBlob, lt),
          N.uniform1fv(ll.uSy, Ut));
        const Xt = new Float32Array(24);
        (d.rips.slice(-6).forEach((Ll, Nl) => Xt.set([Ll.x, Ll.y, Ll.age, Ll.amp], Nl * 4)),
          N.uniform4fv(ll.uRip, Xt),
          N.uniform3f(ll.uMouse, d.mouse.x, d.mouse.y, d.mouse.s),
          N.uniform1f(ll.uDark, jt.current),
          N.uniform1f(ll.uAmb, d.reduce ? 0 : 1),
          N.clearColor(0, 0, 0, 0),
          N.clear(N.COLOR_BUFFER_BIT),
          N.drawArrays(N.TRIANGLES, 0, 3));
      } else if (El.current) {
        const N = Math.min(d.a.x, d.b.x) - d.q - w - Zl,
          ll = b + 2 * (d.q + w);
        ((El.current.style.width = `${ll}px`),
          (El.current.style.transform = `translateX(${N}px) scaleY(${d.sy.s})`));
      }
    }, []),
    _l = dl.useCallback((d, A) => {
      const b = Al.current,
        z = b.t;
      ((b.time += d), (b.q += (z.q - b.q) * Math.min(1, d * 12)));
      const w = [b.a, b.b];
      let N = !0;
      if (b.reduce) ((b.a.x = b.b.x = z.x), (b.a.v = b.b.v = 0), (b.sy.s = 1), (b.sats = []));
      else {
        w.forEach((L, Xt) => {
          const Ll = Xt === b.lead,
            Nl = Ll ? 210 : 72,
            wn = Ll ? 25 : 13,
            Uu = !Ll && A < b.lagFrom ? 0.08 : 1;
          ((L.v += (Nl * (z.x - L.x) - wn * L.v) * d * Uu), (L.x += L.v * d));
          const Re = Zl + 6 + b.q + z.r - 3,
            za = Zl + b.w - 6 - b.q - z.r + 3;
          ((L.x < Re || L.x > za) &&
            ((b.sy.v -= Math.min(Math.abs(L.v), 900) * 0.0016),
            (L.x = Math.max(Re, Math.min(za, L.x))),
            (L.v *= -0.25)),
            (Math.abs(z.x - L.x) > 0.3 || Math.abs(L.v) > 3) && (N = !1));
        });
        const Fl = w[b.lead],
          lt = 1 - 0.2 * Math.min(Math.abs(Fl.v) / 1500, 1);
        ((b.sy.v += (280 * (lt - b.sy.s) - 9 * b.sy.v) * d),
          (b.sy.s += b.sy.v * d),
          (Math.abs(b.sy.s - 1) > 0.002 || Math.abs(b.sy.v) > 0.02) && (N = !1));
        const Ut = Math.abs(b.a.x - b.b.x),
          Ma = z.r * (1 - 0.3 * Math.min(Ut / (2 * (z.q + z.r) || 1), 1));
        if (!b.split && b.moving && Ut - 2 * z.q - 2 * Ma > -6) {
          b.split = !0;
          const L = w[1 - b.lead],
            Xt = w[b.lead];
          [0.3, 0.5, 0.72].forEach((Ll, Nl) => {
            b.sats.push({
              x: L.x + (Xt.x - L.x) * Ll + (Math.random() - 0.5) * 6,
              y: z.cy + (Math.random() - 0.5) * 10,
              vx: (L.v + Xt.v) * 0.45,
              vy: (Math.random() - 0.5) * 60,
              r: 5 + Math.random() * 3 - Nl * 0.5,
              k: 70 + Math.random() * 90,
            });
          });
        }
        ((b.sats = b.sats.filter(
          (L) => (
            (L.vx += (L.k * (z.x - L.x) - 9 * L.vx) * d),
            (L.vy += (90 * (z.cy - L.y) - 7 * L.vy) * d),
            (L.x += L.vx * d),
            (L.y += L.vy * d),
            (L.x = Math.max(Zl + 8 + L.r, Math.min(Zl + b.w - 8 - L.r, L.x))),
            (L.y = Math.max(z.cy - z.r + L.r, Math.min(z.cy + z.r - L.r, L.y))),
            Math.abs(z.x - L.x) < z.q + z.r * 0.5 && (L.r -= d * 26),
            L.r > 0.6
          ),
        )),
          b.sats.length && (N = !1));
      }
      (b.moving &&
        N &&
        ((b.moving = !1),
        (b.split || !b.reduce) &&
          b.rips.push({ x: z.x, y: z.cy, age: 0, amp: b.split ? 1.2 : 0.7 })),
        b.rips.forEach((Fl) => (Fl.age += d)),
        (b.rips = b.rips.filter((Fl) => Fl.age < 2.4)));
      const ll = b.mouse.on ? 1 : 0;
      b.mouse.s += (ll - b.mouse.s) * Math.min(1, d * 7);
    }, []),
    Hl = dl.useCallback(() => {
      const d = Al.current;
      if (d.raf) return;
      d.last = performance.now();
      const A = f((b) => {
        const z = Math.min((b - d.last) / 1e3, 0.03333333333333333);
        ((d.last = b), _l(z, b), yt());
        const w = d.moving || d.rips.length || d.sats.length || d.mouse.s > 0.01;
        d.visible && (!d.reduce || w) ? (d.raf = requestAnimationFrame(A)) : (d.raf = 0);
      }, 'tick');
      d.raf = requestAnimationFrame(A);
    }, [yt, _l]),
    gt = dl.useCallback(() => {
      const d = tl.current,
        A = kl.current[I];
      if (!d || !A) return;
      const b = Al.current;
      ((b.w = d.offsetWidth), (b.h = d.offsetHeight));
      const z = b.t;
      ((z.r = A.offsetHeight / 2),
        (z.q = Math.max(0, A.offsetWidth / 2 - z.r)),
        (z.cy = Zl + A.offsetTop + A.offsetHeight / 2));
      const w = Zl + A.offsetLeft + A.offsetWidth / 2;
      (b.ready
        ? Math.abs(w - z.x) > 0.5 &&
          ((b.lead = Math.abs(w - b.a.x) <= Math.abs(w - b.b.x) ? 0 : 1),
          (b.lagFrom = performance.now() + 70),
          (b.moving = !0),
          (b.split = !1))
        : ((b.a.x = b.b.x = w), (b.q = z.q), (b.ready = !0)),
        (z.x = w));
      const N = zl.current;
      if (N) {
        const ll = Math.min(window.devicePixelRatio || 1, 2),
          Fl = b.w + Zl * 2,
          lt = b.h + Zl * 2;
        (N.width !== Math.round(Fl * ll) || N.height !== Math.round(lt * ll)) &&
          ((N.width = Math.round(Fl * ll)),
          (N.height = Math.round(lt * ll)),
          (N.style.width = `${Fl}px`),
          (N.style.height = `${lt}px`));
      }
      Hl();
    }, [I, Hl]);
  (dl.useEffect(() => {
    var N;
    Wl(v1());
    const d = Al.current;
    d.reduce = !!(
      (N = window.matchMedia) != null && N.call(window, '(prefers-reduced-motion: reduce)').matches
    );
    const A = zl.current;
    ((d.glc = A ? d1(A) : null), d.glc || Il('off'));
    const b = f((ll) => {
      (ll.preventDefault(), (d.glc = null), Il('off'));
    }, 'lost');
    A == null || A.addEventListener('webglcontextlost', b);
    const z = new IntersectionObserver(([ll]) => {
      ((d.visible = ll.isIntersecting), d.visible && Hl());
    });
    tl.current && z.observe(tl.current);
    const w = f(() => {
      ((d.visible = document.visibilityState === 'visible'), d.visible && Hl());
    }, 'vis');
    return (
      document.addEventListener('visibilitychange', w),
      () => {
        (A == null || A.removeEventListener('webglcontextlost', b),
          z.disconnect(),
          document.removeEventListener('visibilitychange', w),
          cancelAnimationFrame(d.raf),
          (d.raf = 0));
      }
    );
  }, [Hl]),
    dl.useLayoutEffect(() => {
      gt();
    }, [gt, D.length, Y]));
  const Dl = dl.useRef(gt);
  ((Dl.current = gt),
    dl.useEffect(() => {
      let d = -1;
      const A = new ResizeObserver(() => {
        var z;
        const b = ((z = tl.current) == null ? void 0 : z.offsetWidth) ?? 0;
        b !== d && ((d = b), (Al.current.ready = !1), Dl.current());
      });
      return (tl.current && A.observe(tl.current), () => A.disconnect());
    }, []),
    dl.useEffect(() => {
      Hl();
    }, [j, Hl]));
  const p = f((d, A) => {
      const b = tl.current.getBoundingClientRect();
      return { x: d - b.left + Zl, y: A - b.top + Zl };
    }, 'local'),
    R = f((d, A, b) => {
      const z = Al.current;
      z.reduce || (z.rips.push({ x: d, y: A, age: 0, amp: b }), Hl());
    }, 'ripple'),
    X = f((d) => {
      const A = jl.current[d];
      if (!A) return null;
      const b = A.getBoundingClientRect();
      return p(b.left + b.width / 2, b.top + b.height / 2);
    }, 'iconCenter'),
    fl = f(() => {
      if (k)
        try {
          const d = window.AudioContext || window.webkitAudioContext,
            A = _t.current || (_t.current = new d()),
            b = A.currentTime,
            z = A.createOscillator(),
            w = A.createGain();
          ((z.type = 'sine'),
            z.frequency.setValueAtTime(420 + Math.random() * 80, b),
            z.frequency.exponentialRampToValueAtTime(1500, b + 0.07),
            w.gain.setValueAtTime(1e-4, b),
            w.gain.exponentialRampToValueAtTime(0.16, b + 0.008),
            w.gain.exponentialRampToValueAtTime(1e-4, b + 0.16),
            z.connect(w).connect(A.destination),
            z.start(b),
            z.stop(b + 0.18));
        } catch {}
    }, 'plip'),
    o = f((d) => {
      var z, w;
      const A =
        ((z = D[d]) == null ? void 0 : z.fx) ?? ((w = D[d]) != null && w.icon ? 'pop' : 'none');
      ($l((N) => ({ i: d, n: N.n + 1 })), fl());
      const b = X(d);
      (b && A === 'drop' && setTimeout(() => R(b.x, Al.current.t.cy, 1.4), 430),
        b && A === 'plane' && R(b.x, b.y, 0.6),
        d !== I && (V === void 0 && B(d), m == null || m(d, D[d])));
    }, 'select'),
    _ = f((d) => {
      var b;
      if (d.key !== 'ArrowRight' && d.key !== 'ArrowLeft') return;
      d.preventDefault();
      const A = (I + (d.key === 'ArrowRight' ? 1 : -1) + D.length) % D.length;
      (o(A), (b = kl.current[A]) == null || b.focus());
    }, 'onKeyDown'),
    U = f((d) => {
      if (d.pointerType !== 'mouse') return;
      const A = p(d.clientX, d.clientY),
        b = Al.current;
      ((b.mouse.x = A.x), (b.mouse.y = A.y), (b.mouse.on = !0), Hl());
    }, 'onMove');
  return K.jsxs('nav', {
    ref: tl,
    className: ['nimbus-nav', ml].filter(Boolean).join(' '),
    'data-tone': j,
    'data-gl': Ul,
    'data-compact': Y === void 0 ? void 0 : String(Y),
    'data-refract': al ? 'on' : 'off',
    'aria-label': 'Main',
    onKeyDown: _,
    onPointerMove: U,
    onPointerLeave: f(() => {
      ((Al.current.mouse.on = !1), Hl());
    }, 'onPointerLeave'),
    onPointerDown: f((d) => {
      const A = p(d.clientX, d.clientY);
      R(A.x, A.y, 0.8);
    }, 'onPointerDown'),
    style: H,
    children: [
      K.jsx('style', { dangerouslySetInnerHTML: { __html: i1 } }),
      K.jsx('svg', {
        width: '0',
        height: '0',
        style: { position: 'absolute' },
        'aria-hidden': 'true',
        children: K.jsxs('filter', {
          id: 'nimbus-refract',
          x: '0',
          y: '0',
          width: '100%',
          height: '100%',
          colorInterpolationFilters: 'sRGB',
          children: [
            K.jsx('feTurbulence', {
              type: 'fractalNoise',
              baseFrequency: '0.006 0.02',
              numOctaves: '2',
              seed: '7',
              result: 'noise',
            }),
            K.jsx('feGaussianBlur', { in: 'noise', stdDeviation: '2', result: 'soft' }),
            K.jsx('feDisplacementMap', {
              in: 'SourceGraphic',
              in2: 'soft',
              scale: '60',
              xChannelSelector: 'R',
              yChannelSelector: 'G',
            }),
          ],
        }),
      }),
      K.jsx('span', { className: 'nimbus-glass', 'aria-hidden': 'true' }),
      K.jsx('canvas', { className: 'nimbus-water', ref: zl, 'aria-hidden': 'true' }),
      K.jsx('span', { className: 'nimbus-drop', ref: El, 'aria-hidden': 'true' }),
      D.map((d, A) => {
        const b = d.fx ?? 'pop',
          z = Vl.i === A && b !== 'none',
          w = {
            ref: f((ll) => {
              kl.current[A] = ll;
            }, 'ref'),
            className: 'nimbus-item',
            'aria-current': A === I ? 'page' : void 0,
            onClick: f(() => o(A), 'onClick'),
          },
          N = K.jsxs(K.Fragment, {
            children: [
              d.icon &&
                K.jsx(
                  'span',
                  {
                    className: 'nv-ico',
                    'data-fx': z ? b : void 0,
                    ref: f((ll) => {
                      jl.current[A] = ll;
                    }, 'ref'),
                    children: d.icon,
                  },
                  z ? Vl.n : 0,
                ),
              K.jsx('span', { className: 'nimbus-label', children: d.label }),
            ],
          });
        return d.href
          ? K.jsx('a', { ...w, href: d.href, 'aria-label': d.label, children: N }, d.label + A)
          : K.jsx(
              'button',
              { ...w, type: 'button', 'aria-label': d.label, children: N },
              d.label + A,
            );
      }),
    ],
  });
}
f(h1, 'LiquidNavbar');
export { h1 as LiquidNavbar, Gt as liquidIcons };
