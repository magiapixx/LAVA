import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  A as t,
  B as n,
  C as r,
  D as i,
  E as a,
  F as o,
  I as s,
  L as c,
  N as l,
  O as u,
  P as d,
  R as f,
  S as p,
  T as m,
  V as h,
  a as g,
  b as _,
  c as v,
  d as y,
  f as b,
  g as x,
  h as S,
  i as C,
  j as w,
  k as T,
  l as E,
  m as D,
  o as O,
  p as k,
  s as ee,
  u as A,
  v as te,
  x as j,
  y as ne,
  z as re,
} from "./react.BKFLdfXh.mjs";
import {
  A as ie,
  B as ae,
  C as M,
  D as oe,
  E as se,
  F as ce,
  G as le,
  H as ue,
  I as de,
  L as fe,
  M as pe,
  N as me,
  O as he,
  R as ge,
  S as N,
  T as _e,
  U as P,
  V as ve,
  W as F,
  _ as ye,
  a as be,
  b as xe,
  c as I,
  d as Se,
  f as Ce,
  g as L,
  h as we,
  i as Te,
  j as Ee,
  k as De,
  l as Oe,
  m as ke,
  n as Ae,
  o as je,
  p as Me,
  r as Ne,
  s as Pe,
  u as Fe,
  v as Ie,
  w as Le,
  x as Re,
  y as ze,
} from "./motion.DKKTQDVQ.mjs";
function Be(e) {
  return `data:image/svg+xml,${e.replaceAll(`#`, `%23`).replaceAll(`'`, `%27`).replaceAll(`"`, `%22`)}`;
}
function Ve(e) {
  return typeof e == `function`;
}
function He(e) {
  return typeof e == `boolean`;
}
function R(e) {
  return typeof e == `string`;
}
function z(e) {
  return Number.isFinite(e);
}
function Ue(e) {
  return Array.isArray(e);
}
function B(e) {
  return typeof e == `object` && !!e && !Ue(e);
}
function We(e) {
  for (let t in e) return !1;
  return !0;
}
function Ge(e) {
  return e === void 0;
}
function Ke(e) {
  return e === null;
}
function qe(e) {
  return e == null;
}
function Je(e) {
  return e instanceof Date && !Number.isNaN(e.getTime());
}
function Ye(e) {
  return B(e) && Ve(e.return);
}
function Xe(e) {
  return B(e) && Ve(e.then);
}
function Ze(e) {
  return e instanceof Promise;
}
function Qe(e) {
  return `url('${Be(e)}')`;
}
function $e(e, t) {
  let n = t instanceof Error ? (t.stack ?? t.message) : t;
  return `${e ? `${e}\n` : ``}In case the issue persists, report this to the Framer team via https://www.framer.com/contact/${n ? `:\n${n}` : `.`}`;
}
function V(e, t) {
  if (e) return;
  if (typeof t == `function`)
    try {
      t = t();
    } catch {
      t = `(assert message threw)`;
    }
  typeof t == `string` && t.length > 2048 && (t = t.slice(0, 2048) + `…`);
  let n = Error(t ? `Assertion Error: ` + t : `Assertion Error`);
  if (n.stack)
    try {
      let e = n.stack.split(`
`);
      e[1]?.includes(`assert`)
        ? (e.splice(1, 1),
          (n.stack = e.join(`
`)))
        : e[0]?.includes(`assert`) &&
          (e.splice(0, 1),
          (n.stack = e.join(`
`)));
    } catch {}
  throw n;
}
function H(e, t) {
  throw t instanceof Error
    ? t
    : Error(
        t === void 0
          ? e
            ? `Unexpected value: ${e}`
            : `Application entered invalid state`
          : String(t)
      );
}
function et() {
  return Et.location.origin === `https://screenshot.framer.invalid`;
}
function tt(e, t, n = Ot) {
  if (e && !n.has(e) && typeof document < `u`) {
    if ((n.add(e), !t)) {
      if (!kt) {
        let e = document.createElement(`style`);
        if (
          (e.setAttribute(`type`, `text/css`),
          e.setAttribute(`data-framer-css`, `true`),
          !document.head)
        ) {
          console.warn(`not injecting CSS: the document is missing a <head> element`);
          return;
        }
        if ((document.head.appendChild(e), e.sheet)) kt = e.sheet;
        else {
          console.warn(`not injecting CSS: injected <style> element does not have a sheet`, e);
          return;
        }
      }
      t = kt;
    }
    try {
      t.insertRule(e, t.cssRules.length);
    } catch {}
  }
}
function nt(e) {
  return /^\p{White_Space}*$/u.test(e);
}
function rt(e) {
  let t = /* @__PURE__ */ new Set();
  for (let n of e.elements)
    it(n) && !n.disabled && n.name && (n.name.startsWith(`__framer`) || t.add(n.name));
  return Array.from(t);
}
function it(e) {
  return (
    e instanceof HTMLSelectElement ||
    e instanceof HTMLTextAreaElement ||
    (e instanceof HTMLInputElement &&
      ![`file`, `submit`, `reset`, `button`, `image`].includes(e.type))
  );
}
function at(e, t) {
  let n = Array.from(t.keys()).filter((t) => !e.includes(t));
  return [...e, ...n].map(encodeURIComponent).join(`,`);
}
function ot(e, t) {
  try {
    let n = t.cookie.match(`(^|;) ?framerFormsUTMTags=([^;]*)(;|$)`);
    if (n !== null && n[2]) {
      let t = JSON.parse(decodeURIComponent(n[2]));
      if (!t || typeof t != `object`) return;
      [`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid`].forEach(
        (n) => {
          typeof t[n] == `string` && e.append(n, t[n]);
        }
      );
    }
  } catch {}
}
function st(e) {
  return typeof e == `number` ? e : e.startsWith(`--`) ? G.variable(e) : e === `` ? `""` : e;
}
function ct(e) {
  return e !== Bt && e !== Vt;
}
function lt(e) {
  for (let t in e) if (ct(t) && e?.[t] === !0) return !0;
  return !1;
}
function ut(e) {
  return (
    e.required &&
    e.willValidate &&
    e.type !== `checkbox` &&
    e.type !== `radio` &&
    e.value !== `` &&
    nt(e.value)
  );
}
function dt(e) {
  let t = e.ownerDocument.createElement(e.tagName === `SELECT` ? `select` : `input`);
  return ((t.required = !0), t.validationMessage);
}
function ft({ controlRef: e, onValid: t, onInvalid: n, onChange: r, onBlur: i, onFocus: a }) {
  let o = p.useRef(!1),
    s = p.useRef(),
    c = p.useCallback((e, t = !1) => {
      if (!e.willValidate) return !1;
      let n = s.current,
        r = e.validity.customError && (n?.element !== e || n.message !== e.validationMessage),
        i = o.current,
        a = ut(e);
      if (((o.current = t || (i && (a || r || lt(e.validity)))), r)) s.current = void 0;
      else {
        let t = o.current ? ` ` : a ? dt(e) : ``;
        ((t || e.validity.customError) && e.setCustomValidity(t),
          (s.current = t ? { element: e, message: t } : void 0));
      }
      return i && !o.current;
    }, []);
  p.useEffect(() => {
    let n = e.current;
    n && c(n) && t?.();
  });
  let l = p.useCallback(
      (e) => {
        n && (o.current || (c(e.currentTarget, !0), e.currentTarget.reportValidity(), n(e)));
      },
      [n, c]
    ),
    u = p.useCallback(
      (e) => {
        let n = c(e.currentTarget);
        (r?.(e), n && (e.target.reportValidity(), t?.()));
      },
      [t, r, c]
    ),
    d = p.useCallback(
      (e) => {
        if (!n) {
          i?.(e);
          return;
        }
        if (o.current) return;
        let t = e.currentTarget.validity;
        lt(t) || ut(e.currentTarget) ? l(e) : i?.(e);
      },
      [l, i, n]
    );
  return p.useMemo(() => ({ onInvalid: l, onChange: u, onBlur: d, onFocus: a }), [l, u, d, a]);
}
function pt(e, t, n) {
  let r = e + Math.max(t, 1) - 1;
  switch (n) {
    case `decimal`:
      return mt(r);
    case `lower-alpha`:
    case `upper-alpha`:
    case `lower-latin`:
    case `upper-latin`:
      return ht(r);
    case `lower-roman`:
    case `upper-roman`:
      return _t(r);
    default:
      return mt(r);
  }
}
function mt(e) {
  return String(e).length;
}
function ht(e) {
  let t = 1;
  for (; gt(t) < e; ) t++;
  return t;
}
function gt(e) {
  let t = 0;
  for (let n = 0; n < e; n++) t += 26 ** (n + 1);
  return t;
}
function _t(e) {
  let t = 0;
  for (let n of Kt) {
    if (e < n) return t;
    t++;
  }
  let n = Math.floor((e - 888) / 1e3);
  return n >= 1 ? Math.max(t, n + 12) : t;
}
var vt,
  yt,
  bt,
  xt,
  St,
  Ct,
  wt,
  Tt,
  Et,
  Dt,
  U,
  Ot,
  kt,
  At,
  jt,
  W,
  Mt,
  Nt,
  Pt,
  Ft,
  G,
  It,
  Lt,
  Rt,
  zt,
  Bt,
  Vt,
  Ht,
  Ut,
  Wt,
  Gt,
  Kt;
function qt() {
  return (qt = e(() => {
    (re(),
      i(),
      (vt = () => {}),
      (yt = h !== void 0),
      (bt =
        yt &&
        (n.webdriver || /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(n.userAgent))),
      (xt = yt && typeof h.requestIdleCallback == `function`),
      (St = xt ? h.requestIdleCallback : setTimeout),
      (Ct = () => vt),
      (wt = () => !0),
      (Tt = () => !1),
      (Et = yt
        ? h
        : {
            addEventListener: () => {},
            removeEventListener: () => {},
            dispatchEvent: () => !1,
            ResizeObserver: void 0,
            onpointerdown: !1,
            onpointermove: !1,
            onpointerup: !1,
            ontouchstart: !1,
            ontouchmove: !1,
            ontouchend: !1,
            onmousedown: !1,
            onmousemove: !1,
            onmouseup: !1,
            devicePixelRatio: 1,
            scrollX: 0,
            scrollY: 0,
            location: { hash: ``, hostname: ``, href: ``, origin: ``, pathname: ``, search: `` },
            document: { baseURI: ``, cookie: ``, referrer: null },
            setTimeout: () => 0,
            clearTimeout: () => {},
            setInterval: () => 0,
            clearInterval: () => {},
            requestAnimationFrame: () => 0,
            cancelAnimationFrame: () => {},
            requestIdleCallback: () => 0,
            getSelection: () => null,
            matchMedia: (e) => ({
              matches: !1,
              media: e,
              onchange: () => {},
              addEventListener: () => {},
              removeEventListener: () => {},
              addListener: () => {},
              removeListener: () => {},
              dispatchEvent: () => !1,
            }),
            innerHeight: 0,
            innerWidth: 0,
            SVGSVGElement: {},
            open: function (e, t, n) {},
            __framer_events: [],
          }),
      (Dt = { target: et() ? `EXPORT` : `PREVIEW`, zoom: 1 }),
      (U = {
        canvas: `CANVAS`,
        export: `EXPORT`,
        thumbnail: `THUMBNAIL`,
        preview: `PREVIEW`,
        current: () => Dt.target,
        hasRestrictions: () => {
          let e = Dt.target;
          return e === `CANVAS` || e === `EXPORT`;
        },
      }),
      (Ot = /* @__PURE__ */ new Set()),
      (At = `__framer`),
      (jt = /* @__PURE__ */ (function (e) {
        return (
          (e.Padding = `--framer-input-padding`),
          (e.BorderRadiusTopLeft = `--framer-input-border-radius-top-left`),
          (e.BorderRadiusTopRight = `--framer-input-border-radius-top-right`),
          (e.BorderRadiusBottomRight = `--framer-input-border-radius-bottom-right`),
          (e.BorderRadiusBottomLeft = `--framer-input-border-radius-bottom-left`),
          (e.CornerShape = `--framer-input-corner-shape`),
          (e.BorderColor = `--framer-input-border-color`),
          (e.BorderTopWidth = `--framer-input-border-top-width`),
          (e.BorderRightWidth = `--framer-input-border-right-width`),
          (e.BorderBottomWidth = `--framer-input-border-bottom-width`),
          (e.BorderLeftWidth = `--framer-input-border-left-width`),
          (e.BorderStyle = `--framer-input-border-style`),
          (e.Background = `--framer-input-background`),
          (e.FontFamily = `--framer-input-font-family`),
          (e.FontWeight = `--framer-input-font-weight`),
          (e.FontSize = `--framer-input-font-size`),
          (e.FontColor = `--framer-input-font-color`),
          (e.FontStyle = `--framer-input-font-style`),
          (e.FontLetterSpacing = `--framer-input-font-letter-spacing`),
          (e.FontTextAlignment = `--framer-input-font-text-alignment`),
          (e.FontLineHeight = `--framer-input-font-line-height`),
          (e.FontOpenType = `--framer-input-font-open-type-features`),
          (e.FontVariationAxes = `--framer-input-font-variation-axes`),
          (e.PlaceholderColor = `--framer-input-placeholder-color`),
          (e.BoxShadow = `--framer-input-box-shadow`),
          (e.FocusedBorderColor = `--framer-input-focused-border-color`),
          (e.FocusedBorderWidth = `--framer-input-focused-border-width`),
          (e.FocusedBorderStyle = `--framer-input-focused-border-style`),
          (e.FocusedBackground = `--framer-input-focused-background`),
          (e.FocusedBoxShadow = `--framer-input-focused-box-shadow`),
          (e.FocusedTransition = `--framer-input-focused-transition`),
          (e.BooleanCheckedBackground = `--framer-input-boolean-checked-background`),
          (e.BooleanCheckedBorderColor = `--framer-input-boolean-checked-border-color`),
          (e.BooleanCheckedBorderWidth = `--framer-input-boolean-checked-border-width`),
          (e.BooleanCheckedBorderStyle = `--framer-input-boolean-checked-border-style`),
          (e.BooleanCheckedBoxShadow = `--framer-input-boolean-checked-box-shadow`),
          (e.BooleanCheckedTransition = `--framer-input-boolean-checked-transition`),
          (e.InvalidTextColor = `--framer-input-invalid-text-color`),
          (e.IconBackgroundImage = `--framer-input-icon-image`),
          (e.IconMaskImage = `--framer-input-icon-mask-image`),
          (e.IconColor = `--framer-input-icon-color`),
          (e.IconContent = `--framer-input-icon-content`),
          (e.WrapperHeight = `--framer-input-wrapper-height`),
          e
        );
      })({})),
      (W = jt),
      (Mt = `framer-form-input`),
      (Nt = `framer-form-input-wrapper`),
      (Pt = `framer-form-input-empty`),
      (Ft = `framer-form-input-forced-focus`),
      (G = /* @__PURE__ */ (() => {
        function e(e, t) {
          let n = ` `;
          for (let e in t) {
            let r = t[e];
            (V(r !== void 0, "Encountered `undefined` in CSSDeclaration"),
              (n += `${e.replace(/([A-Z])/gu, `-$1`).toLowerCase()}: ${st(r)}; `));
          }
          return e + ` {` + n + `}`;
        }
        return (
          (e.variable = (...e) => {
            let t = e[e.length - 1];
            V(t !== void 0, "Zero variables passed to `css.variable`");
            let n = t.startsWith(`--`) ? `var(${t})` : t;
            for (let t = e.length - 2; t >= 0; t--) n = `var(${e[t]}, ${n})`;
            return n;
          }),
          e
        );
      })()),
      (It = [
        G(`.${Mt}`, {
          padding: G.variable(W.Padding),
          background: `transparent`,
          fontFamily: G.variable(W.FontFamily),
          fontWeight: G.variable(W.FontWeight),
          fontSize: G.variable(W.FontSize),
          fontStyle: G.variable(W.FontStyle),
          color: G.variable(W.FontColor),
          fontFeatureSettings: G.variable(W.FontOpenType),
          fontVariationSettings: G.variable(W.FontVariationAxes),
          border: `none`,
          textOverflow: `ellipsis`,
          whiteSpace: `nowrap`,
          overflow: `hidden`,
          width: `100%`,
          height: G.variable(W.WrapperHeight, `100%`),
          letterSpacing: G.variable(W.FontLetterSpacing),
          textAlign: G.variable(W.FontTextAlignment),
          lineHeight: G.variable(W.FontLineHeight),
        }),
        G(`.${Mt}:focus-visible`, { outline: `none` }),
      ]),
      (Lt = [G(`.${Nt}`, { overflow: `hidden` })]),
      (Rt = `var(${W.BorderTopWidth}) var(${W.BorderRightWidth}) var(${W.BorderBottomWidth}) var(${W.BorderLeftWidth})`),
      (zt = [
        `.${Nt}:after {
        content: "";
        pointer-events: none;
        box-sizing: border-box;
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        border-top-left-radius: var(${W.BorderRadiusTopLeft});
        border-top-right-radius: var(${W.BorderRadiusTopRight});
        border-bottom-right-radius: var(${W.BorderRadiusBottomRight});
        border-bottom-left-radius: var(${W.BorderRadiusBottomLeft});
        corner-shape: var(${W.CornerShape});
        border-color: var(${W.BorderColor});
        border-top-width: var(${W.BorderTopWidth});
        border-right-width: var(${W.BorderRightWidth});
        border-bottom-width: var(${W.BorderBottomWidth});
        border-left-width: var(${W.BorderLeftWidth});
        border-style: var(${W.BorderStyle});
        transition: var(${W.FocusedTransition});
        transition-property: border-color, border-width, border-style, border-top-left-radius, border-top-right-radius, border-bottom-right-radius, border-bottom-left-radius, corner-shape;
    }`,
      ]),
      (Bt = `customError`),
      (Vt = `valid`),
      (Ht = {
        backgroundRepeat: `no-repeat`,
        backgroundSize: `16px`,
        maskRepeat: `no-repeat`,
        maskSize: `16px`,
        backgroundColor: G.variable(W.IconColor),
      }),
      (Ut = {
        content: ``,
        display: `block`,
        position: `absolute`,
        right: 0,
        top: 0,
        bottom: 0,
        width: `16px`,
        boxSizing: `content-box`,
        padding: G.variable(W.Padding),
        border: `none`,
        pointerEvents: `none`,
        ...Ht,
      }),
      (Wt = { display: `flex`, flexDirection: `column`, justifyContent: `flex-start` }),
      (Gt = `--max-list-digits`),
      (Kt = [1, 2, 3, 8, 18, 28, 38, 88, 188, 288, 388, 888]));
  }))();
}
function Jt(e, t, n) {
  if (r_.has(e)) return;
  let r = Promise.resolve()
    .then(t)
    .then((t) => (r_.set(e, t), t))
    .catch((t) => {
      throw (r_.delete(e), console.warn(`Failed to preload lazy module from ${n}`, t), t);
    });
  (r.catch(vt), r_.set(e, r));
}
function Yt(e, t) {
  yt && (i_.set(e, t), a_.has(e) && Jt(e, t, `registered loader ${e}`));
}
function Xt() {
  if (!yt) return;
  let e = document.querySelectorAll(`[rel="modulepreload"][data-framer-lazy]`);
  for (let t of e) {
    let e = t.getAttribute(`data-framer-lazy`),
      n = t.getAttribute(`href`);
    if (!e || !n) continue;
    let r = e.startsWith(o_),
      i = r ? e.slice(1) : e;
    if (!i) continue;
    a_.add(i);
    let a = i_.get(i);
    a
      ? Jt(i, a, `registered loader ${i}`)
      : r &&
        Jt(
          i,
          () =>
            import(
              /* @vite-ignore */
              n
            ),
          n
        );
  }
}
function Zt(e) {
  return typeof e == `object` && !!e && !D(e) && c_ in e;
}
function Qt(e, t) {
  if (t in e) return e[t];
  throw Error(`Module does not contain export '${t}'`);
}
function $t(e, t = `default`, n) {
  n && Yt(n, e);
  let r,
    i,
    a,
    o = () => {
      if (i || !n || !r_.has(n)) return;
      let e = r_.get(n);
      Ze(e) ? s(() => e) : (i = Qt(e, t));
    },
    s = (e) =>
      i
        ? Promise.resolve(i)
        : ((r ||= e()
            .then((e) => {
              let n = Qt(e, t);
              return ((i = n), n);
            })
            .catch((e) => {
              a = e;
            })),
          r),
    c = !1,
    l = k(function (t, r) {
      if (
        (_(() => {
          c = !0;
        }, []),
        a)
      )
        throw a;
      if ((o(), n !== void 0 && s_ !== void 0 && s_.add(n), !i)) throw s(e);
      return /* @__PURE__ */ O(i, { ref: r, ...t });
    });
  return (
    (l.preload = () => (o(), s(e))),
    (l.getStatus = () => ({ hasLoaded: i !== void 0, hasRendered: c })),
    l
  );
}
function en(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t);
}
function tn(e) {
  return e === null || !(u_ in e) ? !1 : typeof e.equals == `function`;
}
function nn(e, t) {
  return e === t || (e !== e && t !== t);
}
function rn(e, t) {
  let n = e.length;
  if (n !== t.length) return !1;
  for (let r = n; r-- !== 0; ) if (!nn(e[r], t[r])) return !1;
  return !0;
}
function an(e, t) {
  let n = e.length;
  if (n !== t.length) return !1;
  for (let r = n; r-- !== 0; ) if (!dn(e[r], t[r], !0)) return !1;
  return !0;
}
function on(e, t) {
  if (e.size !== t.size) return !1;
  for (let [n, r] of e.entries()) if (!nn(r, t.get(n))) return !1;
  return !0;
}
function sn(e, t) {
  if (e.size !== t.size) return !1;
  for (let [n, r] of e.entries()) if (!dn(r, t.get(n), !0)) return !1;
  return !0;
}
function cn(e, t) {
  if (e.size !== t.size) return !1;
  for (let n of e.keys()) if (!t.has(n)) return !1;
  return !0;
}
function ln(e, t) {
  let n = l_(e);
  if (n.length !== l_(t).length) return !1;
  for (let r of n)
    if (!en(t, r) || (!(r === `_owner` && en(e, `$$typeof`) && e.$$typeof) && !nn(e[r], t[r])))
      return !1;
  return !0;
}
function un(e, t) {
  let n = l_(e);
  if (n.length !== l_(t).length) return !1;
  for (let r of n)
    if (!en(t, r) || (!(r === `_owner` && en(e, `$$typeof`) && e.$$typeof) && !dn(e[r], t[r], !0)))
      return !1;
  return !0;
}
function dn(e, t, n) {
  if (e === t) return !0;
  if (!e || !t) return e !== e && t !== t;
  let r = typeof e;
  if (r !== typeof t || r !== `object`) return !1;
  let i = Array.isArray(e),
    a = Array.isArray(t);
  if (i && a) return n ? an(e, t) : rn(e, t);
  if (i !== a) return !1;
  let o = e instanceof Map,
    s = t instanceof Map;
  if (o && s) return n ? sn(e, t) : on(e, t);
  if (o !== s) return !1;
  let c = e instanceof Set,
    l = t instanceof Set;
  if (c && l) return cn(e, t);
  if (c !== l) return !1;
  let u = e instanceof Date,
    d = t instanceof Date;
  if (u && d) return e.getTime() === t.getTime();
  if (u !== d) return !1;
  let f = e instanceof RegExp,
    p = t instanceof RegExp;
  return f && p
    ? e.toString() === t.toString()
    : f === p
      ? tn(e) && tn(t)
        ? e.equals(t)
        : n
          ? un(e, t)
          : ln(e, t)
      : !1;
}
function fn(e, t, n = !0) {
  try {
    return dn(e, t, n);
  } catch (e) {
    if (e instanceof Error && /stack|recursion/iu.exec(e.message))
      return (
        console.warn(`Warning: isEqual does not handle circular references.`, e.name, e.message),
        !1
      );
    throw e;
  }
}
function pn(e) {
  return p.useCallback((t) => e[t], [e]);
}
function mn({ api: e, children: t }) {
  return /* @__PURE__ */ O(d_.Provider, { value: e, children: t });
}
function hn() {
  return p.useContext(d_);
}
function gn({ routes: e, children: t }) {
  let n = pn(e),
    r = d(() => ({ getRoute: n }), [n]);
  return /* @__PURE__ */ O(d_.Provider, { value: r, children: t });
}
function _n() {
  let e = hn(),
    t = l(f_),
    n = t?.routeId ?? e.currentRouteId,
    r = t?.routeId ? t.pathVariables : e.currentPathVariables,
    i = t?.routeId ? void 0 : e.currentCanonicalPathVariables,
    a = n ? e.getRoute?.(n) : void 0;
  return d(() => {
    if (n && a) return { ...a, id: n, pathVariables: r, canonicalPathVariables: i };
  }, [i, n, r, a]);
}
function vn() {
  let e = _n();
  if (e) return `${e.id}-${JSON.stringify(e.pathVariables)}`;
}
function yn(e) {
  let t = _n(),
    n = p.useRef(t);
  !fn(n.current, t) && t && ((n.current = t), e(t));
}
function bn(e) {
  let t = hn();
  if (e) return t.getRoute?.(e);
}
function xn(e, t) {
  if (t && e) return e.elements && t in e.elements ? e.elements[t] : t;
}
function Sn(e) {
  let t = [`pointerdown`, `pointerup`, `keydown`, `keyup`],
    n = (e) => {
      let n = e.type;
      t.includes(n) && performance.mark(`framer-navigation-input`, { detail: { type: n } });
    };
  for (let r = 0; r < t.length; r++) document.addEventListener(t[r], n, { signal: e });
  return () => {
    for (let e = 0; e < t.length; e++) document.removeEventListener(t[e], n);
  };
}
function Cn(e, t) {
  let n = _n(),
    r = bn(t) ?? n;
  return p.useMemo(() => (r ? xn(r, e) : e), [e, r]);
}
function wn(e) {
  return !(!Number.isInteger(e) || e < 0 || e > v_);
}
function Tn(e) {
  return !(!Number.isInteger(e) || e < 0 || e > __);
}
function En(e) {
  return Uint8Array.fromBase64(e).buffer;
}
function Dn(e) {
  return Uint8Array.from(Buffer.from(e, `base64`)).buffer;
}
function On(e) {
  let t = atob(e),
    n = t.length,
    r = new Uint8Array(n);
  for (let e = 0; e < n; e++) r[e] = t.charCodeAt(e);
  return r.buffer;
}
function kn(e, t) {
  if (!t) return e;
  let n = {};
  for (let r of Object.keys(e)) n[r] = t[r] ?? e[r];
  return n;
}
function An(e, t, n) {
  return jn(JSON.parse(e), t, n);
}
function jn(e, t, n) {
  let r = kn(w_, n?.operations);
  if (typeof e == `number`) return s(e, !0);
  if (!Array.isArray(e) || e.length === 0) throw Error(`Invalid input`);
  let i = e,
    a = Array(i.length),
    o = null;
  function s(e, n = !1) {
    if (e === -1) return r.fromPrimitive(void 0);
    if (e === -3) return r.fromPrimitive(NaN);
    if (e === -4) return r.fromPrimitive(1 / 0);
    if (e === -5) return r.fromPrimitive(-1 / 0);
    if (e === -6) return r.fromPrimitive(-0);
    if (n || typeof e != `number`) throw Error(`Invalid input`);
    if (e in a) return a[e];
    if (e >= i.length) throw Error(`Invalid input`);
    let c = i[e];
    if (!c || typeof c != `object`) a[e] = r.fromPrimitive(c);
    else if (Array.isArray(c)) {
      if (typeof c[0] == `string`) {
        let n = c[0],
          l = t && Object.hasOwn(t, n) ? t[n] : void 0;
        if (l) {
          let t = c[1];
          if ((typeof t != `number` && (t = i.push(c[1]) - 1), Object.hasOwn(a, t)))
            return (a[e] = l(a[t]));
          if (((o ??= /* @__PURE__ */ new Set()), o.has(t)))
            throw Error(`Invalid circular reference`);
          return (o.add(t), (a[e] = l(s(t))), o.delete(t), a[e]);
        }
        switch (n) {
          case `Date`:
            a[e] = r.fromISOString(c[1]);
            break;
          case `Set`:
            let t = r.createSet();
            a[e] = t;
            for (let e = 1; e < c.length; e += 1) r.addValue(t, s(c[e]));
            break;
          case `Map`:
            let o = r.createMap();
            a[e] = o;
            for (let e = 1; e < c.length; e += 2) r.addEntry(o, s(c[e]), s(c[e + 1]));
            break;
          case `RegExp`:
            a[e] = r.fromRegExpInfo(c[1], c[2]);
            break;
          case `Object`: {
            let t = c[1];
            if (typeof i[t] == `object` && i[t][0] !== `BigInt`) throw Error(`Invalid input`);
            a[e] = r.box(s(t));
            break;
          }
          case `BigInt`:
            a[e] = r.fromPrimitive(BigInt(c[1]));
            break;
          case `null`:
            let l = r.createNullPrototypeObject();
            a[e] = l;
            for (let e = 1; e < c.length; e += 2) {
              let t = c[e];
              if (typeof t != `string`) throw Error(`Cannot parse an object with a non-string key`);
              if (t === `__proto__`)
                throw Error("Cannot parse an object with a `__proto__` property");
              r.set(l, t, s(c[e + 1]));
            }
            break;
          case `Int8Array`:
          case `Uint8Array`:
          case `Uint8ClampedArray`:
          case `Int16Array`:
          case `Uint16Array`:
          case `Float16Array`:
          case `Int32Array`:
          case `Uint32Array`:
          case `Float32Array`:
          case `Float64Array`:
          case `BigInt64Array`:
          case `BigUint64Array`:
          case `DataView`: {
            if (i[c[1]][0] !== `ArrayBuffer`) throw Error(`Invalid data`);
            let t = s(c[1]);
            a[e] = r.fromViewInfo(n, t, c[2], c[3]);
            break;
          }
          case `ArrayBuffer`: {
            let t = c[1];
            if (typeof t != `string`) throw Error(`Invalid ArrayBuffer encoding`);
            a[e] = r.fromArrayBuffer(x_(t));
            break;
          }
          case `URL`:
          case `URLSearchParams`:
          case `Temporal.Duration`:
          case `Temporal.Instant`:
          case `Temporal.PlainDate`:
          case `Temporal.PlainTime`:
          case `Temporal.PlainDateTime`:
          case `Temporal.PlainMonthDay`:
          case `Temporal.PlainYearMonth`:
          case `Temporal.ZonedDateTime`:
            a[e] = r.fromStringValue(n, c[1]);
            break;
          default:
            throw Error(`Unknown type ${n}`);
        }
      } else if (c[0] === -7) {
        let t = c[1];
        if (!Tn(t)) throw Error(`Invalid input`);
        let n = r.createSparseArray(t);
        a[e] = n;
        for (let e = 2; e < c.length; e += 2) {
          let i = c[e];
          if (!wn(i) || i >= t) throw Error(`Invalid input`);
          r.set(n, i, s(c[e + 1]));
        }
      } else {
        let t = r.createArray(c.length);
        a[e] = t;
        for (let e = 0; e < c.length; e += 1) {
          let n = c[e];
          n !== -2 && r.set(t, e, s(n));
        }
      }
    } else {
      let t = r.createObject();
      a[e] = t;
      for (let e of Object.keys(c)) {
        if (e === `__proto__`) throw Error("Cannot parse an object with a `__proto__` property");
        r.set(t, e, s(c[e]));
      }
    }
    return a[e];
  }
  return s(0);
}
function Mn(e, t, n = `lazy`) {
  switch ((Et.__framer_events?.push([e, Nn(t), n]), e)) {
    case `published_site_click`: {
      let e = t,
        { trackingId: n, href: r } = e;
      n &&
        document.dispatchEvent(
          new CustomEvent(`framer:click`, { detail: { trackingId: n, href: r, ...Pn(e) } })
        );
      break;
    }
    case `published_site_form_submit`: {
      let e = t,
        { trackingId: n } = e;
      n &&
        document.dispatchEvent(
          new CustomEvent(`framer:formsubmit`, { detail: { trackingId: n, ...Pn(e) } })
        );
      break;
    }
    case `published_site_pageview`: {
      let e = t;
      document.dispatchEvent(
        new CustomEvent(`framer:pageview`, { detail: { framerLocale: e.framerLocale, ...Pn(e) } })
      );
      break;
    }
    case `published_site_trigger_invoke`: {
      let e = t,
        { trackingId: n } = e;
      n &&
        document.dispatchEvent(
          new CustomEvent(`framer:triggerinvoke`, { detail: { trackingId: n, ...Pn(e) } })
        );
      break;
    }
  }
}
function Nn(e) {
  if (!(`controlWebPageId` in e) && !(`abTestingVariantName` in e)) return e;
  let { controlWebPageId: t, abTestingVariantName: n, ...r } = e;
  return r;
}
function Pn({ abTestId: e, webPageId: t, controlWebPageId: n, abTestingVariantName: r }) {
  return {
    abTestId: e,
    abTestingVariantId: n === void 0 ? void 0 : (t ?? void 0),
    abTestingVariantName: n === void 0 ? void 0 : r,
    webPageId: n ?? t,
  };
}
function Fn(e) {
  return R(e) && (e === `` || T_.test(e));
}
function In() {
  return {
    [E_.QueryCache]: /* @__PURE__ */ new Map(),
    [E_.CollectionUtilsCache]: /* @__PURE__ */ new Map(),
  };
}
function Ln() {
  if (!yt) return;
  if (D_ !== void 0) return D_;
  let e = document.getElementById(`__framer__handoverData`);
  if (e) {
    try {
      D_ = An(e.text) ?? In();
    } catch (e) {
      ((D_ = In()), console.warn(`Failed to parse handover data. Falling back to network.`, e));
    }
    return (
      St(() => {
        (e?.remove(), (e = null));
      }),
      D_
    );
  }
}
function Rn(e, t) {
  if (
    (console.warn(
      $e(
        `Failed to resolve raw query result from DOM during hydration for: ${t}. This might make the page load slightly slower.`
      )
    ),
    Math.random() < 0.01)
  ) {
    let t = e instanceof Error && typeof e.stack == `string` ? e.stack : null;
    Mn(`published_site_load_error`, { message: String(e), stack: t });
  }
}
function zn(e, t) {
  let n = Ln();
  return n ? n[e].has(t) : !1;
}
function Bn(e, t) {
  let n = Ln();
  if (!n) return;
  let r = n[e];
  if (!r.has(t)) return;
  let i = r.get(t);
  return (r.delete(t), i);
}
function Vn(e) {
  return e?.id ?? `default`;
}
function Hn(e, t, n, r) {
  return `${e}|${t}|${n}|${r}`;
}
function Un(e) {
  return (t) => {
    if (!e) return;
    let n = e[t];
    if (!n) return;
    if (j_.has(n)) return j_.get(n);
    let r = new N_(n, t);
    return (j_.set(n, r), r);
  };
}
function Wn({ children: e, collectionUtils: t }) {
  let n = d(() => ({ get: Un(t) }), [t]);
  return /* @__PURE__ */ O(M_.Provider, { value: n, children: e });
}
function Gn() {
  return l(M_);
}
function Kn({ client: e, children: t }) {
  return /* @__PURE__ */ O(P_.Provider, { value: e, children: t });
}
function qn() {
  return l(P_);
}
function Jn(e) {
  return new Promise((t) => {
    setTimeout(t, e);
  });
}
function Yn() {
  return n === void 0 ? void 0 : n;
}
function Xn() {
  let e = Yn();
  return e ? F_.test(e.platform) : !1;
}
function Zn() {
  let e = Yn();
  return e
    ? I_.test(e.platform)
      ? !0
      : L_.test(e.platform) && e.maxTouchPoints != null && e.maxTouchPoints > 2
    : !1;
}
function Qn() {
  return Xn() || Zn();
}
function $n() {
  let e = Yn();
  return e ? R_.test(e.userAgent) : !1;
}
function er() {
  let e = Yn();
  return e ? z_.test(e.userAgent) && B_.test(e.vendor) && !$n() : !1;
}
function tr() {
  let e = Yn();
  return e ? V_.test(e.userAgent) && H_.test(e.vendor) : !1;
}
function nr() {
  let e = Yn();
  return e ? U_.test(e.userAgent) : !1;
}
function rr() {
  return typeof document == `object`;
}
function ir() {
  let e = Yn();
  if (!e) return -1;
  let t = W_.exec(e.userAgent);
  return t?.[1] ? parseFloat(t[1]) : -1;
}
function ar() {
  let e = Yn();
  return e ? G_.test(e.userAgent) : !1;
}
function or() {
  return !1;
}
function sr() {
  let e = Yn();
  return e && K_.test(e.userAgent) ? `tablet` : e && q_.test(e.userAgent) ? `phone` : `desktop`;
}
function cr() {
  return sr() === `desktop`;
}
function lr(e) {
  return Qn() ? e.metaKey : e.ctrlKey;
}
function ur() {}
async function dr() {}
function fr(e) {
  return typeof e == `function` ? e() : e;
}
function pr(e, t) {
  return Z_[e] > Z_[t];
}
function mr() {
  if (typeof scheduler < `u`) return scheduler;
}
function hr(e, t) {
  let n = e?.priority,
    r = mr();
  return n === `background`
    ? (t?.() ?? Jn(1))
    : r?.yield
      ? r.yield(e).catch(ur)
      : r?.postTask
        ? r.postTask(ur, e).catch(ur)
        : t
          ? t()
          : n === `user-blocking`
            ? Q_
            : Jn(0);
}
function gr(e, t, n) {
  let r = -1 / 0,
    i,
    a = /* @__PURE__ */ new Set();
  function o() {
    for (let e of a) e();
    a.clear();
  }
  function s() {
    return document.hidden ? (o(), !0) : !1;
  }
  function c() {
    rr() && (document.addEventListener(`visibilitychange`, s), h.addEventListener(`pagehide`, o));
  }
  function l(n) {
    return new Promise((r) => {
      (setTimeout(r, $_),
        e(() => {
          hr(n, t).then(r);
        }));
    });
  }
  function u(e) {
    return rr()
      ? new Promise((t) => {
          let n = !0,
            r = () => {
              n && ((n = !1), a.delete(r), t());
            };
          (a.add(r), s() || c(), e.then(r, r));
        })
      : e;
  }
  function d(e, n) {
    let { continueAfter: r, ensureContinueBeforeUnload: i, ...a } = e,
      o = (n ?? r === `paint`) ? l(a) : hr(a, t);
    return i ? u(o) : o;
  }
  function f(e, t, n) {
    n && e.pendingPaintYieldCount++;
    let a = d(t, n),
      o = t.signal,
      s = !0,
      c = (t) => {
        s &&
          ((s = !1),
          o?.removeEventListener(`abort`, l),
          t && (r = performance.now()),
          n && e.pendingPaintYieldCount--,
          i === e && e.pendingPaintYieldCount === 0 && (i = void 0));
      },
      l = () => c(!1);
    return (
      o?.aborted ? l() : o?.addEventListener(`abort`, l, { once: !0 }),
      a.then(
        () => c(!0),
        () => c(!0)
      ),
      a
    );
  }
  function p(e, t) {
    let a = i;
    if (!a) {
      let n = performance.now(),
        o = t ?? (e.priority === `user-blocking` ? J_ : Y_),
        s = rr() && document.hidden ? X_ : o;
      if (n - r < s) return;
      ((a = { pendingPaintYieldCount: 0 }), (i = a));
    }
    let o = e.continueAfter === `paint` && (a.pendingPaintYieldCount > 0 || n?.() !== !1);
    return f(a, e, o);
  }
  function m(e) {
    let { batch: n, batchDuration: r, ...i } = e ?? {};
    return !rr() && !t ? (n ? void 0 : Q_) : n ? p(i, r) : d(i);
  }
  return m;
}
function _r(e, t = !1) {
  let n = ``;
  if (h !== void 0) {
    if (t) n = h.location.search;
    else {
      let e = h.history?.state?.queryParamBackAnchorSearch;
      n = e === void 0 ? h.location.search : e === `` ? `` : `?${e}`;
    }
  }
  return n ? vr(n, e) : e;
}
function vr(e, t) {
  let n = t.indexOf(`#`),
    r = n === -1 ? t : t.substring(0, n),
    i = n === -1 ? `` : t.substring(n),
    a = r.indexOf(`?`),
    o = a === -1 ? r : r.substring(0, a),
    s = a === -1 ? `` : r.substring(a),
    c = new URLSearchParams(s),
    l = new URLSearchParams(e);
  for (let [e, t] of l) c.has(e) || (e !== nv && c.append(e, t));
  let u = c.toString();
  return u === `` ? r + i : o + `?` + u + i;
}
async function yr(e, t, n, r, i, a, o) {
  let s = e,
    c = !1,
    l = { ...a },
    u = Array.from(s.matchAll(rv)),
    d = await Promise.all(
      u.map(async (e) => {
        let s = e?.[0],
          u = e?.[1];
        if (!s || !u) throw Error(`Failed to replace path variables: unexpected regex match group`);
        let d = a[u];
        if (!d || !R(d)) throw Error(`No slug found for path variable ${u}`);
        let f = o?.get(i);
        if (!f || !t) return d;
        let p = f.getRecordIdBySlug(d, t),
          m = Ze(p) ? await p : p;
        if (!m) return d;
        let h = f.getSlugByRecordId(m, n),
          g = Ze(h) ? await h : h;
        if (!g) {
          c = !0;
          let e = f.getSlugByRecordId(m, r),
            t = Ze(e) ? await e : e;
          return (t && (l[u] = t), t ?? d);
        }
        return ((l[u] = g), g);
      })
    ),
    f = 0,
    p = ``,
    m = !1;
  for (let e = 0; e < u.length; e++) {
    let t = u[e],
      n = d[e];
    t &&
      n &&
      ((p += s.substring(f, t.index)),
      (f = (t.index ?? 0) + (t[0]?.length ?? 0)),
      (p += d[e]),
      (m = !0));
  }
  return (
    m && ((p += s.substring(f)), (s = p)),
    { path: s, pathVariables: l, isMissingInLocale: c }
  );
}
function br(e, t) {
  return t ? `/${t}${e}` : e;
}
async function xr({
  currentLocale: e,
  nextLocale: t,
  defaultLocale: n,
  route: r,
  pathVariables: i,
  collectionUtils: a,
  preserveQueryParams: o,
}) {
  let { path: s, pathLocalized: c } = r,
    l = c?.[t.id] ?? s,
    u = { path: l, pathVariables: i, isMissingInLocale: !1 };
  if (!l) return u;
  if (i && r.collectionId)
    try {
      u = await yr(l, e, t, n, r.collectionId, i, a);
    } catch {}
  return (
    u.path !== void 0 && (u.path = br(u.path, t.slug)),
    o && u.path && (u.path = _r(u.path, !0)),
    u
  );
}
async function Sr({ activeLocale: e, collectionUtils: t, currentRoute: n, pathVariables: r }) {
  let i = n?.collectionId;
  if (!i) return;
  let a = t?.get(i);
  if (!a || !r || !n?.path) return;
  let o = Array.from(n.path.matchAll(rv)).at(-1)?.[1];
  if (!o) return;
  let s = r[o];
  if (R(s)) return a.getRecordIdBySlug(s, e ?? void 0);
}
async function Cr({ activeLocale: e, collectionUtils: t, currentRoute: n, pathVariables: r }) {
  if (!e || e.id === "default") return;
  let i = n?.collectionId;
  if (!i) return;
  let a = t?.get(i);
  if (!a?.getContentLocaleIdByRecordId) return;
  let o = await Sr({ activeLocale: e, collectionUtils: t, currentRoute: n, pathVariables: r });
  if (o) return a.getContentLocaleIdByRecordId(o, e);
}
async function wr({
  activeLocale: e,
  defaultLocale: t,
  collectionUtilsCache: n,
  locales: r,
  pathVariables: i,
  route: a,
  routeId: o,
}) {
  if (!e || !a) return {};
  let s =
      (await Cr({ activeLocale: e, collectionUtils: n, currentRoute: a, pathVariables: i })) ??
      a.canonicalLocaleIdByLocaleId?.[e.id],
    c = s ? r.find(({ id: e }) => e === s) : void 0;
  if (!c || c.id === e.id) return { contentLocaleId: s };
  let { pathVariables: l } = await xr({
    currentLocale: e,
    nextLocale: c,
    defaultLocale: t,
    route: a,
    routeId: o,
    pathVariables: i,
    collectionUtils: n,
    preserveQueryParams: !1,
  });
  return fn(l ?? {}, i ?? {}, !1)
    ? { contentLocaleId: s }
    : { contentLocaleId: s, canonicalPathVariables: l };
}
function Tr() {
  return p.useContext(ov);
}
function Er() {
  return Tr().activeLocale?.code ?? `en-US`;
}
function Dr() {
  let e = Gn(),
    t = qn(),
    { getRoute: n } = hn(),
    { activeLocale: r, locales: i } = Tr();
  return w(
    (a, o, s) => {
      if (!a || !n) return;
      let c = n(a),
        { pathVariables: l } = o;
      return kr(
        c,
        {
          routeId: a,
          pathVariables: l,
          locale: o.locale ?? r ?? void 0,
          locales: i,
          collectionUtils: e,
          serverDatabaseClient: t,
        },
        s
      );
    },
    [n, e, t, r, i]
  );
}
function Or(e, t = !0) {
  let n = Dr();
  _(() => {
    if (t && cv) for (let t of e) n(t, {});
  }, [e, t, n]);
}
async function kr(e, t, n = {}) {
  if (!cv || !e) return;
  let { priority: r = `background`, yieldBeforePreload: i = !0, shouldLoadRouteData: a = !0 } = n,
    o = e.page;
  if (!o || !Zt(o)) return;
  let s = a && !!t;
  if (!o.getStatus().hasLoaded || s) {
    i && (await tv({ priority: r }));
    try {
      let n = await o.preload();
      s && t && n && (await Ar(n, e, t, r));
    } catch {}
  }
}
async function Ar(e, t, n, r) {
  let i = e.loader;
  if (!i?.load) return;
  let { canonicalPathVariables: a } = await wr({
      activeLocale: n.locale ?? null,
      defaultLocale: n.locales?.find((e) => e.id === m_),
      collectionUtilsCache: n.collectionUtils,
      locales: n.locales ?? [],
      pathVariables: n.pathVariables,
      route: t,
      routeId: n.routeId,
    }),
    o = {
      signal: n.signal ?? new AbortController().signal,
      pathVariables: n.pathVariables ?? {},
      canonicalPathVariables: a,
      routeId: n.routeId,
      locale: n.locale,
      priority: r,
      collectionUtils: n.collectionUtils,
      serverDatabaseClient: n.serverDatabaseClient,
    };
  try {
    await i.load({}, o);
  } catch {}
}
function jr() {
  if (lv) return;
  lv = !0;
  let e = !1,
    t = () => {
      e = !0;
    };
  (h.addEventListener(`popstate`, t, { once: !0 }),
    queueMicrotask(() => {
      if ((h.removeEventListener(`popstate`, t), e)) {
        let e = `Popstate called synchronously during pushState(). Please report this to the Framer team.`;
        (console.error(e), Mn(`published_site_load_recoverable_error`, { message: e }));
      }
    }));
}
function Mr({ children: e, value: t }) {
  return /* @__PURE__ */ O(uv.Provider, { value: t, children: e });
}
function Nr() {
  return p.useContext(uv);
}
function Pr(e, t, { global: n, routes: r }) {
  return r[e]?.[t] || n;
}
function Fr(e) {
  let t = dv,
    n = e.next(0),
    r = [n.value];
  for (; !n.done && t < fv; ) ((n = e.next(t)), r.push(n.value), (t += dv));
  return (
    r.length === 1 && r.push(n.value),
    { easing: `linear(${r.join(`,`)})`, duration: t - dv }
  );
}
function Ir(e) {
  return [parseFloat(e), e.endsWith(`px`) ? `px` : `%`];
}
function Lr(e) {
  let { innerWidth: t, innerHeight: n } = h,
    [r, i] = Ir(e.x),
    [a, o] = Ir(e.y);
  return { x: i === `px` ? r : (r / 100) * t, y: o === `px` ? a : (a / 100) * n };
}
function Rr(e) {
  let [t, n] = Ir(e);
  return n === `px` ? `calc(100% - ${t}px)` : `${100 - t}%`;
}
function zr(e) {
  let { x: t, y: n } = Lr(e);
  return Math.hypot(Math.max(t, h.innerWidth - t), Math.max(n, h.innerHeight - n));
}
function Br(e, t, n, r) {
  let i = `
      opacity: ${e.opacity};
      transform: translate(${e.x}, ${e.y}) scale(${e.scale}) rotateX(${e.rotateX}deg) rotateY(${e.rotateY}deg) rotateZ(${e.rotate}deg);
    `;
  return (e.mask && (i += r?.makeKeyframe?.(e.mask, t, n) || ``), i);
}
function Vr(e) {
  return e ? hv[e] : void 0;
}
function Hr(e, { transition: t, ...n }) {
  let r = `view-transition-` + e,
    i = { duration: `0s`, easing: `linear` };
  if (t.type === `tween`)
    ((i.duration = t.duration + `s`), (i.easing = `cubic-bezier(${t.ease.join(`,`)})`));
  else if (Ur(t)) {
    let { easing: e, duration: n } = Fr(
      oe({ keyframes: [0, 1], ...Wr(t), restDelta: 0.001, restSpeed: 1e-4 })
    );
    ((i.duration = n + `ms`), (i.easing = e));
  }
  let a = Vr(n?.mask?.type),
    o = Br(n, `start`, e, a),
    s = Br({ ...gv, mask: n.mask }, `end`, e, a);
  return (
    e === `exit` && ([o, s] = [s, o]),
    `
        ${n.mask && a?.makePropertyRules ? a.makePropertyRules(n.mask) : ``}

        @keyframes ${r} {
            0% {
                ${o}
            }

            100% {
                ${s}
            }
        }

        ::view-transition-${e === `enter` ? `new` : `old`}(root) {
            animation-name: ${r};
            animation-duration: ${i.duration};
            animation-delay: ${t.delay}s;
            animation-timing-function: ${i.easing};
            animation-fill-mode: both;
            ${n.mask && a?.makeStyles ? a.makeStyles(n.mask, e) : ``}
        }
    `
  );
}
function Ur(e) {
  return e.type === `spring`;
}
function Wr(e) {
  return e.durationBasedSpring
    ? { duration: e.duration * 1e3, bounce: e.bounce }
    : { stiffness: e.stiffness, damping: e.damping, mass: e.mass };
}
function Gr({ exit: e = vv, enter: t }) {
  let n = document.createElement(`style`);
  n.id = _v;
  let r = `
        @media (prefers-reduced-motion) {
            ::view-transition-group(*),
            ::view-transition-old(*),
            ::view-transition-new(*) {
                animation: none !important;
            }
        }
    `;
  ((e.mask || t.mask || e.opacity || t.opacity || e.transition.delay || t.transition.delay) &&
    (r += `
            ::view-transition-old(*),
            ::view-transition-new(*) {
                mix-blend-mode: normal;
            }
        `),
    (r += `
        ::view-transition-old(*),
        ::view-transition-new(*) {
            backface-visibility: hidden;
        }
    `),
    (r += Hr(`exit`, e)),
    (r += Hr(`enter`, t)),
    (n.textContent = r),
    document.head.appendChild(n));
}
function Kr() {
  St(() => {
    L.render(() => {
      performance.mark(`framer-vt-remove`);
      let e = document.getElementById(_v);
      e && document.head.removeChild(e);
    });
  });
}
function qr() {
  return !!document.startViewTransition;
}
function Jr(e) {
  return new Promise((t) => {
    L.render(() => {
      (performance.mark(`framer-vt-style`), Gr(e), t());
    });
  });
}
async function Yr(e, t, n) {
  if (!qr()) {
    e();
    return;
  }
  if ((await Jr(t), n?.aborted)) return;
  performance.mark(`framer-vt`);
  let r = document.startViewTransition(async () => {
    (performance.mark(`framer-vt-freeze`),
      !n?.aborted && (n?.addEventListener(`abort`, () => r.skipTransition()), await e()));
  });
  return (
    r.updateCallbackDone
      .then(() => {
        performance.mark(`framer-vt-unfreeze`);
      })
      .catch(yv),
    Promise.all([r.ready, r.finished])
      .then(() => {
        (performance.mark(`framer-vt-finished`), Kr());
      })
      .catch(yv),
    r
  );
}
function Xr() {
  let e = Nr(),
    t = j(void 0);
  return (
    _(() => {
      t.current &&= (t.current(), void 0);
    }),
    w(
      (n, r, i, a) => {
        let o = Pr(n, r, e);
        if (o) {
          let e = new Promise((e) => {
            t.current = e;
          });
          return Yr(
            async () => {
              (i(), await e);
            },
            o,
            a
          );
        }
        i();
      },
      [e]
    )
  );
}
function Zr(e, t) {
  St(() => {
    let n = document.querySelector(`link[rel='canonical']`);
    if (!n) return;
    let r = new URL(e, t);
    ((r.search = ``), n.setAttribute(`href`, r.toString()));
  });
}
function Qr(e, t) {
  St(() => {
    let n = document.querySelector(`link[rel='canonical'][data-framer-generated-canonical]`);
    if (
      !e ||
      document.querySelector(`link[rel='canonical']:not([data-framer-generated-canonical])`)
    ) {
      n?.remove();
      return;
    }
    let r = new URL(e, t ?? document.baseURI);
    ((r.search = ``), (r.hash = ``));
    let i = n ?? document.createElement(`link`);
    (i.setAttribute(`rel`, `canonical`),
      i.setAttribute(`data-framer-generated-canonical`, ``),
      i.setAttribute(`href`, r.toString()),
      document.head.append(i));
  });
}
function $r(e) {
  St(() => {
    let t = Array.from(
      document.querySelectorAll(`link[rel='alternate'][hreflang][data-framer-generated-hreflang]`)
    );
    if (document.querySelector(`link[rel='canonical']:not([data-framer-generated-canonical])`)) {
      for (let e of t) e.remove();
      return;
    }
    let n = /* @__PURE__ */ new Map();
    for (let e of t) {
      let t = e.getAttribute(`hreflang`);
      t && n.set(t, e);
    }
    let r = /* @__PURE__ */ new Set();
    for (let { href: t, hrefLang: i } of e) {
      r.add(i);
      let e = n.get(i) ?? document.createElement(`link`);
      (e.setAttribute(`rel`, `alternate`),
        e.setAttribute(`data-framer-generated-hreflang`, ``),
        e.setAttribute(`href`, t),
        e.setAttribute(`hreflang`, i),
        document.head.append(e));
    }
    for (let e of t) {
      let t = e.getAttribute(`hreflang`);
      (!t || !r.has(t)) && e.remove();
    }
  });
}
//! Credit to Astro | MIT License
function ei(e, t, n, r = T) {
  r(() => {
    let t = async (e) => (await tv({ ...n, continueAfter: `paint` }), e()),
      r = t(e);
    return () => {
      (async () => {
        let e = await r;
        e && t(e);
      })();
    };
  }, t);
}
function ti(e) {
  let t = j(/* @__PURE__ */ new Set());
  return (
    ei(
      () => {
        for (let e of t.current) e();
        t.current.clear();
      },
      void 0,
      { priority: `user-blocking` }
    ),
    w(
      (n) => {
        let r,
          i = new Promise((e) => {
            ((r = e), t.current.add(e));
          });
        if (!e) return { promise: i, measureDetail: n, ignore: null };
        let a = `${e}-start`,
          o = `${e}-end`,
          s = !1;
        return (
          performance.mark(a),
          i
            .finally(() => {
              s || (performance.mark(o), performance.measure(e, { start: a, end: o, detail: n }));
            })
            .catch((e) => {
              console.error(e);
            }),
          {
            promise: i,
            measureDetail: n,
            ignore: () => {
              ((s = !0), r && (t.current.delete(r), r()));
            },
          }
        );
      },
      [e]
    )
  );
}
function ni(e) {
  return B(e) && `routeId` in e;
}
function ri(e = h.history.state) {
  return ni(e) ? e : void 0;
}
function ii(e) {
  return e?.entryId;
}
function ai(e) {
  Sv = e;
}
function oi() {
  return Sv;
}
function si() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}
function ci(e, t) {
  return li(e, ii(e) ?? ii(t));
}
function li(e, t = si()) {
  return { ...e, entryId: t };
}
function ui(e, t) {
  (performance.mark(`framer-history-replace`), ai(ci(e, ri())), t && Zr(t, h.location.href));
  let n =
    !t || t === h.location.href
      ? h.History.prototype.replaceState.bind(h.history)
      : h.history.replaceState.bind(h.history);
  try {
    n(Sv, ``, t);
  } catch {}
}
function di(e) {
  (performance.mark(`framer-history-replace`),
    ai(li(e)),
    History.prototype.replaceState.call(h.history, Sv, ``, void 0));
}
function fi(e) {
  let t = h.navigation?.transition;
  if (!t) {
    e();
    return;
  }
  let n = () => {
    let n = h.navigation.transition;
    n && n !== t ? fi(e) : e();
  };
  t.finished.then(n, n);
}
function pi(e, t) {
  (performance.mark(`framer-history-push`), ai(li(e)), Zr(t, h.location.href), jr());
  try {
    h.history.pushState(Sv, ``, t);
  } catch {}
}
function mi({
  disabled: e,
  routes: t,
  routeId: n,
  initialPathVariables: r,
  initialLocaleId: i,
  initialContentLocaleId: a,
  initialCanonicalPathVariables: o,
}) {
  let s = j(!1),
    c = j();
  return (
    T(() => {
      if (e || s.current) return;
      s.current = !0;
      let l = ri();
      if (l && t[l.routeId]?.page) {
        let e = performance.getEntriesByType?.(`navigation`)[0];
        if (e?.type === `back_forward` && new URL(e.name).pathname !== h.location.pathname) {
          c.current = l;
          return;
        }
      }
      performance.mark(`framer-history-set-initial-state`);
      let u = h.location.hash ? h.location.hash.slice(1) : void 0;
      ui({
        ...l,
        routeId: n,
        hash: u,
        pathVariables: r,
        localeId: i,
        contentLocaleId: a,
        canonicalPathVariables: o,
      });
    }, []),
    c
  );
}
function hi(e, t, n, r) {
  let i = Xr(),
    a = ti(`framer-route-change`),
    { onHistoryTraversal: o, usesCustomScrollRestoration: s } = e,
    c = s ? `manual` : `after-transition`,
    l = j(void 0),
    u = w(() => {
      (l.current?.resolve(), (l.current = void 0));
    }, []),
    d = w(
      async ({ state: e }) => {
        if (!ni(e)) return;
        let r = a({ popstate: !0 }),
          s = Sn();
        (r.promise.finally(s), ii(oi()) !== (ii(e) ?? ii(ri())) && o(), ai(e));
        let {
            routeId: l,
            hash: d,
            pathVariables: f,
            localeId: p,
            contentLocaleId: m,
            canonicalPathVariables: g,
          } = e,
          _ = R(d) ? d : h.location.hash ? h.location.hash.slice(1) : void 0,
          v = !1,
          y = () => {
            v ||=
              (n(
                l,
                R(p) ? p : void 0,
                _,
                h.location.pathname + h.location.search + h.location.hash,
                B(f) ? f : void 0,
                m,
                g,
                !0,
                r,
                !1
              ),
              !0);
          },
          b = c === `after-transition`;
        (await Promise.resolve(i(t.current, l, y))
          .then((e) => e?.updateCallbackDone)
          .catch(y)
          .finally(() => {
            b || u();
          }),
          await r.promise,
          b && u(),
          await h.navigation?.transition?.finished.catch(vt),
          xv(),
          Zr(h.location.href));
      },
      [t, a, o, u, n, i, c]
    ),
    f = w(
      (e) => {
        if (e.navigationType !== `traverse` || !e.canIntercept) return;
        let t = e.destination?.getState();
        ni(t) &&
          e.intercept({
            async handler() {
              (await new Promise((e, t) => {
                l.current = { resolve: e, reject: t };
              }),
                (l.current = void 0));
            },
            scroll: c,
          });
      },
      [c]
    );
  T(() => {
    if (
      (h.addEventListener(`popstate`, d),
      Cv && h.navigation.addEventListener(`navigate`, f),
      r?.current)
    ) {
      let e = r.current;
      ((r.current = void 0), d({ state: e }));
    }
    return () => {
      (h.removeEventListener(`popstate`, d), Cv && h.navigation.removeEventListener(`navigate`, f));
    };
  }, [d, r, f]);
}
async function gi(e) {
  return (
    (await fetch(e, { method: `HEAD`, redirect: `manual` })).type === `opaqueredirect` &&
    ((h.location.href = h.location.origin + e), !0)
  );
}
function _i() {
  let e = Gn();
  return w((t) => vi({ ...t, collectionUtils: e }), [e]);
}
async function vi({ sitePrefix: e, ...t }) {
  let n = await xr(t);
  if (n) {
    try {
      localStorage.preferredLocale = t.nextLocale.code;
    } catch {}
    try {
      if (!R(n.path)) throw Error(`Expected result.path to be a string`);
      if (
        (n.isMissingInLocale ||
          (t.route.includedLocales && !t.route.includedLocales.includes(t.nextLocale.id))) &&
        (await gi(e + n.path))
      )
        return;
    } catch {}
    return n;
  }
}
function yi(e, t) {
  let n = ii(ri());
  n &&
    fi(() => {
      let r = ri();
      if (!r || ii(r) !== n) return;
      let i = { ...r.paginationInfo, [e]: t };
      ui({ ...r, paginationInfo: i });
    });
}
function bi(e) {
  let t = j(Promise.resolve()),
    n = j(),
    r = w(
      (r) => {
        if (r.navigationType === `traverse` || !r.canIntercept) return;
        let i = n.current;
        (i?.signal.addEventListener(`abort`, () => {
          i.abort(`user aborted`);
        }),
          r.intercept({ handler: () => t.current, scroll: e ? `manual` : `after-transition` }));
      },
      [e]
    );
  return w(
    (e, i, a) => {
      Cv
        ? ((t.current = e),
          (n.current = i),
          h.navigation.addEventListener(`navigate`, r),
          a?.(),
          e.finally(() => {
            t.current === e &&
              ((n.current = void 0), h.navigation.removeEventListener(`navigate`, r));
          }))
        : a?.();
    },
    [r]
  );
}
function xi(e) {
  let t = 0,
    n = e.length;
  for (; t < n && e[t] === `-`; ) t++;
  for (; n > t && e[n - 1] === `-`; ) n--;
  return e.slice(t, n);
}
function Si(e) {
  return xi(e.trim().toLowerCase().replace(wv, `-`));
}
function Ci({ children: e, value: t }) {
  return /* @__PURE__ */ O(Ev.Provider, { value: t, children: e });
}
function wi() {
  return l(Ev);
}
function Ti(e, t) {
  let n = te(() => ({ inputs: t, result: e() }))[0],
    r = j(!0),
    i = j(n),
    a =
      r.current || (t && i.current.inputs && fn(t, i.current.inputs, !1))
        ? i.current
        : { inputs: t, result: e() };
  return (
    _(() => {
      ((r.current = !1), (i.current = a));
    }, [a]),
    a.result
  );
}
function Ei(e, t) {
  return Ti(() => e, t);
}
function Di() {
  return h.location.search;
}
function Oi() {
  return ``;
}
function ki(e) {
  return (
    Ov.add(e),
    h.addEventListener(`popstate`, e),
    () => {
      (Ov.delete(e), h.removeEventListener(`popstate`, e));
    }
  );
}
function Ai() {
  for (let e of Ov) e();
}
function ji({ children: e, routerRenderKey: n, currentRouteId: r, isNavigationCommitPending: i }) {
  let a = wi() === `preview`,
    [o, c] = te({ routeId: r, search: `` });
  a && o.routeId !== r && c({ routeId: r, search: `` });
  let l = o.search,
    u = j(n);
  Dv(() => {
    u.current = n;
  }, [n]);
  let d = t(ki, Di, Oi),
    f = ne(d),
    p = n !== ne(n),
    m = a ? l : p ? d : f,
    g = w(
      async (e) => {
        if (a) {
          s(() => {
            c((t) =>
              t.routeId === r
                ? { routeId: r, search: e(new URLSearchParams(t.search)).toString() }
                : t
            );
          });
          return;
        }
        let t = i(),
          o = n;
        if ((await tv({ continueAfter: `paint` }), t || i() || u.current !== o)) return;
        let l = ri();
        if (!l) return;
        let d = new URL(h.location.href),
          f = e(d.searchParams).toString();
        d.search = f;
        let p = l.queryParamBackAnchorSearch,
          m = h.location.search.slice(1),
          g = p === void 0 && f !== m,
          _ = p !== void 0 && f === p,
          v = { ...l, queryParamBackAnchorSearch: _ ? void 0 : (p ?? (g ? m : void 0)) },
          y = d.toString();
        (g || _ ? pi(v, y) : ui(v, y), Ai());
      },
      [r, i, a, n]
    ),
    _ = Ti(() => ({ urlSearchParams: new URLSearchParams(m), replaceSearchParams: g }), [m, g]);
  return /* @__PURE__ */ O(kv.Provider, { value: _, children: e });
}
function Mi(e, t) {
  if (!e.startsWith(`/`) || !t.startsWith(`/`))
    throw Error(`from/to paths are expected to be absolute`);
  let [n] = Ni(e),
    [r, i] = Ni(t),
    a = Pi(n, r);
  return (
    a === `` && (a = `.`),
    !a.startsWith(`.`) && !a.startsWith(`/`) && (a = `./` + a),
    a + `/` + i
  );
}
function Ni(e) {
  let t = e.lastIndexOf(`/`);
  return [e.substring(0, t + 1), e.substring(t + 1)];
}
function Pi(e, t) {
  if (e === t || ((e = `/` + Fi(e)), (t = `/` + Fi(t)), e === t)) return ``;
  let n = e.length,
    r = n - 1,
    i = t.length - 1,
    a = r < i ? r : i,
    o = -1,
    s = 0;
  for (; s < a; s++) {
    let n = Mv(e, 1 + s);
    if (n !== Mv(t, 1 + s)) break;
    n === jv && (o = s);
  }
  if (s === a) {
    if (i > a) {
      if (Mv(t, 1 + s) === jv) return Pv(t, 1 + s + 1);
      if (s === 0) return Pv(t, 1 + s);
    } else r > a && (Mv(e, 1 + s) === jv ? (o = s) : s === 0 && (o = 0));
  }
  let c = ``;
  for (s = 1 + o + 1; s <= n; ++s)
    (s === n || Mv(e, s) === jv) && (c += c.length === 0 ? `..` : `/..`);
  return `${c}${Pv(t, 1 + o)}`;
}
function Fi(e) {
  let t = ``,
    n = 0,
    r = -1,
    i = 0,
    a = 0;
  for (let o = 0; o <= e.length; ++o) {
    if (o < e.length) a = Mv(e, o);
    else if (Iv(a)) break;
    else a = jv;
    if (Iv(a)) {
      if (r !== o - 1 && i !== 1) {
        if (i === 2) {
          if (t.length < 2 || n !== 2 || Mv(t, t.length - 1) !== Av || Mv(t, t.length - 2) !== Av) {
            if (t.length > 2) {
              let e = Nv(t, Fv);
              (e === -1 ? ((t = ``), (n = 0)) : ((t = Pv(t, 0, e)), (n = t.length - 1 - Nv(t, Fv))),
                (r = o),
                (i = 0));
              continue;
            }
            if (t.length !== 0) {
              ((t = ``), (n = 0), (r = o), (i = 0));
              continue;
            }
          }
        } else
          (t.length > 0 ? (t += `${Fv}${Pv(e, r + 1, o)}`) : (t = Pv(e, r + 1, o)),
            (n = o - r - 1));
      }
      ((r = o), (i = 0));
    } else a === Av && i !== -1 ? ++i : (i = -1);
  }
  return t;
}
function Ii(e) {
  if (!e) return ``;
  let t;
  try {
    t = new URL(e);
  } catch {
    return ``;
  }
  return t.pathname === `/` || h.location.origin !== t.origin
    ? ``
    : t.pathname.endsWith(`/`)
      ? t.pathname.slice(0, -1)
      : t.pathname;
}
function Li(e, t) {
  let n = e.replace(rv, (e, n) => t[n] ?? e);
  if (!n.includes(`:`)) return n;
}
function Ri(e, t, n) {
  let r = Object.assign({}, t.elements, n);
  if (e.startsWith(`:`)) {
    let n = e.slice(1),
      i = t.elementPatterns?.[n];
    if (i) return Li(i, r);
  }
  if (e.includes(`:`)) return Li(e, r);
  let i = t.elements?.[e];
  return i ? Li(i, r) : e;
}
function zi(
  e,
  {
    currentRoutePath: t,
    currentRoutePathLocalized: n,
    currentPathVariables: r,
    hash: i,
    pathVariables: a,
    hashVariables: o,
    relative: s = !0,
    preserveQueryParams: c,
    onlyHash: l = !1,
    siteCanonicalURL: u,
    localeId: d,
    localeSlug: f,
  }
) {
  let p;
  if ((i && e && (p = Ri(i, e, o)), l)) return p ?? ``;
  let m = t ?? `/`;
  (n && d && (m = n[d] ?? m), r && (m = m.replace(rv, (e, t) => String(r[t] || e))));
  let g = (d ? e?.pathLocalized?.[d] : void 0) ?? e?.path ?? `/`;
  a && (g = g.replace(rv, (e, t) => String(a[t] || e)));
  let _ = !!(m === g && p),
    v = !_ && a !== void 0 && t !== void 0 && e?.path !== void 0 && t === e.path && m !== g;
  if (s) {
    if (Lv.has(m) && h !== void 0) {
      let e = Ii(u);
      g = Mi(h.location.pathname, e + g);
    } else g = Mi(m, g);
  } else g = br(g, f);
  let y = _ || v;
  return ((c || y) && (g = _r(g, y)), p && (g = `${g}#${p}`), g);
}
function Bi(e, t) {
  let n = document.currentScript?.parentElement;
  n &&
    n.addEventListener(`submit`, (r) => {
      n.hasAttribute(e) || (r.preventDefault(), n.setAttribute(t, ``));
    });
}
function Vi() {
  return `(${Bi.toString()})("${Bv}","${Vv}")`;
}
function Hi(e, t) {
  _(() => {
    let n = e.current;
    if (!n || (n.setAttribute(Bv, ``), !n.hasAttribute(Vv))) return;
    n.removeAttribute(Vv);
    let r = !1;
    return (
      queueMicrotask(() => {
        r || (n.reportValidity() && t(n));
      }),
      () => {
        r = !0;
      }
    );
  }, []);
}
function Ui() {
  let e = new Event(`change`, { bubbles: !0 });
  return ((e[Rv] = 1), e);
}
function Wi() {
  let e = new MouseEvent(`click`, { bubbles: !0 });
  return ((e[Rv] = 1), e);
}
function Gi(e) {
  return e instanceof HTMLInputElement && (e.type === `checkbox` || e.type === `radio`)
    ? `checked`
    : `value`;
}
function Ki(e) {
  return Rv in e && e[Rv] === 1;
}
function qi(e) {
  return zv in e.nativeEvent && e.nativeEvent[zv] === 1;
}
function Ji(e) {
  let n = j(!1),
    r = j(null),
    i = t(Ct, Tt, Hv);
  return (
    _(() => {
      if (!i) return;
      let t = r.current;
      if (n.current || !t) return;
      n.current = !0;
      let a = Gi(t),
        o = t[a];
      if (o === (a === `checked` ? !!e : e)) return;
      if (t.type === `radio` && o === !0) {
        ((t.checked = !1), t.dispatchEvent(Wi()));
        return;
      }
      if (a === `checked`) {
        let e = Wi();
        ((e[zv] = 1), t.dispatchEvent(e), t.dispatchEvent(Wi()));
        return;
      }
      if (t.nodeName === `SELECT`) {
        t.dispatchEvent(Ui());
        return;
      }
      let s = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(t), a)?.set;
      if (!s) return;
      s.call(t, ``);
      let c = Ui();
      ((c[zv] = 1),
        t.dispatchEvent(c),
        queueMicrotask(() => {
          (s.call(t, o), t.dispatchEvent(Ui()));
        }));
    }, [i]),
    r
  );
}
function Yi() {
  if (!Uv) return;
  ((Gv = !0), performance.mark(`framer-react-event-handling-start`));
  let e = { capture: !0 },
    t = document.body;
  Uv.forEach((n) => t.addEventListener(n, Wv, e));
}
function Xi() {
  return (
    _(() => {
      if (!Gv || !Uv) return;
      let e = { capture: !0 },
        t = document.body;
      (Uv.forEach((n) => t.removeEventListener(n, Wv, e)),
        (Uv = void 0),
        performance.mark(`framer-react-event-handling-end`));
    }, []),
    null
  );
}
function Zi(e) {
  let t = !1;
  return function (...n) {
    if (!t) return ((t = !0), e.apply(this, n));
  };
}
function Qi(e, t, n) {
  try {
    performance.measure(e, t, n);
  } catch (t) {
    console.warn(`Could not measure ${e}`, t);
  }
}
function $i() {
  ((qv = new Kv()), qv.render.markStart());
}
function ea() {
  (o(() => {
    qv?.useInsertionEffects.markRouterStart();
  }, []),
    T(() => {
      qv?.useLayoutEffects.markRouterStart();
    }, []),
    _(() => {
      qv?.useEffects.markRouterStart();
    }, []));
}
function ta() {
  (o(() => {
    (qv?.render.markEnd(), qv?.useInsertionEffects.markStart());
  }, []),
    T(() => {
      (qv?.useLayoutEffects.markStart(),
        document.visibilityState === `visible`
          ? L.read(() => {
              (qv?.browserRendering.requestAnimationFrame.markStart(),
                qv?.unattributedHydrationOverhead.measure());
            })
          : (Jv = !0));
    }, []),
    _(() => {
      (qv?.useEffects.markStart(),
        qv?.browserRendering.hasStarted ||
          (qv?.mutationEffects.measure(), qv?.useEffects.markAreSynchronous()));
    }, []));
}
function na() {
  (o(() => {
    qv?.useInsertionEffects.markEnd();
  }, []),
    T(() => {
      (qv?.useLayoutEffects.markEnd(),
        !(Jv || document.visibilityState !== `visible`) &&
          L.read(() => {
            (qv?.browserRendering.requestAnimationFrame.markEnd(),
              tv().then(() => {
                qv?.browserRendering.layoutStylePaint.markEnd();
              }));
          }));
    }, []),
    _(() => {
      qv?.useEffects.markEnd();
    }, []));
}
function ra() {
  return (ta(), null);
}
function ia() {
  return (na(), null);
}
function aa(e, t) {
  let n = { style: t, "data-framer-root": `` };
  return p.isValidElement(e) ? p.cloneElement(e, n) : /* @__PURE__ */ O(e, { ...n });
}
function oa() {
  return Qv;
}
function sa(e) {
  if ($v?.lastRoutes !== e) {
    let t = {},
      n = {},
      r = [],
      i = {},
      a = e;
    for (let r in e) {
      let i = e[r];
      V(i, `route must be defined`);
      let { path: a, pathLocalized: o } = i;
      if (a && ((t[a] = { path: a, depth: ua(a), routeId: r }), o))
        for (let e in o) {
          let t = o[e];
          V(t, `localizedPath must be defined`);
          let i = ua(t),
            a = (n[e] ||= {});
          a[t] = { path: t, depth: i, routeId: r };
        }
    }
    ((r = Object.values(t)), r.sort(({ depth: e }, { depth: t }) => t - e));
    for (let e in n) {
      let t = n[e];
      if (!t) continue;
      let r = Object.values(t);
      (r.sort(({ depth: e }, { depth: t }) => t - e), (i[e] = r));
    }
    $v = { pathRoutes: t, pathRoutesLocalized: n, paths: r, pathsLocalized: i, lastRoutes: a };
  }
  return {
    pathRoutes: $v.pathRoutes,
    paths: $v.paths,
    pathRoutesLocalized: $v.pathRoutesLocalized,
    pathsLocalized: $v.pathsLocalized,
  };
}
function ca(e, t, n = !0, r = oa()) {
  return la(e, t, r, n);
}
function la(e, t, n, r = !0) {
  let { pathRoutes: i, paths: a, pathRoutesLocalized: o, pathsLocalized: s } = sa(e),
    c,
    l,
    u = !1;
  if (n.length > 0) {
    let e = t.split(`/`).find(Boolean);
    if (
      (e &&
        ((c = n.find(({ slug: t }) => t === e)),
        c && ((l = c.id), (t = t.substring(c.slug.length + 1)), (u = !0))),
      !l)
    ) {
      let e = n.find(({ slug: e }) => e === ``);
      e && (l = e.id);
    }
  }
  if (l && u) {
    let e = o[l],
      n = e ? e[t] : void 0;
    if (n) {
      let e = da(t, n.path);
      if (e.isMatch) return { routeId: n.routeId, localeId: l, pathVariables: e.pathVariables };
    }
  }
  let d = i[t];
  if (d) {
    let e = da(t, d.path);
    if (e.isMatch) return { routeId: d.routeId, localeId: l, pathVariables: e.pathVariables };
  }
  if (l && u) {
    let e = s[l];
    if (e)
      for (let { path: n, routeId: r } of e) {
        let e = da(t, n);
        if (e.isMatch) return { routeId: r, localeId: l, pathVariables: e.pathVariables };
      }
  }
  for (let { path: e, routeId: n } of a) {
    let r = da(t, e);
    if (r.isMatch) return { routeId: n, localeId: l, pathVariables: r.pathVariables };
  }
  if (!r) throw Error(`No exact match found for path`);
  let f = i[`/`];
  if (f) return { routeId: f.routeId, localeId: l };
  let p = Object.keys(e)[0];
  if (!p) throw Error(`Router should not have undefined routes`);
  return { routeId: p, localeId: l };
}
function ua(e) {
  let t = e.replace(/^\/|\/$/gu, ``);
  return t === `` ? 0 : t.split(`/`).length;
}
function da(e, t) {
  let n = [],
    r = fa(t).replace(rv, (e, t) => (n.push(t), `([^/]+)`)),
    i = RegExp(r + `$`),
    a = e.match(i);
  if (!a) return { isMatch: !1 };
  if (a.length === 1) return { isMatch: !0 };
  let o = {},
    s = a.slice(1);
  for (let e = 0; e < n.length; ++e) {
    let t = n[e];
    if (t === void 0) continue;
    let r = s[e],
      i = o[t];
    if (i) {
      if (i !== r) return { isMatch: !1 };
    } else {
      if (r === void 0) throw Error(`Path variable values cannot be undefined`);
      o[t] = r;
    }
  }
  return { isMatch: !0, pathVariables: o };
}
function fa(e) {
  return e.replace(/[|\\{}()[\]^$+*?.]/gu, `\\$&`).replace(/-/gu, `\\x2d`);
}
async function pa({
  routes: e,
  routeId: t,
  pathVariables: n,
  localeId: r,
  locales: i,
  collectionUtils: a,
}) {
  let o = e[t],
    s = i ?? [],
    c = { get: Un(a) },
    l = s.find(({ id: e }) => e === m_),
    u = s.find(({ id: e }) => e === (r ?? `default`)) ?? null,
    d = (
      o?.collectionId
        ? Sr({ activeLocale: u, collectionUtils: c, currentRoute: o, pathVariables: n })
        : Promise.resolve(void 0)
    )
      .then((e) => e ?? null)
      .catch(
        (e) => (console.error($e(`Failed to resolve the initial collection item id.`, e)), null)
      );
  return {
    ...(await wr({
      activeLocale: u,
      defaultLocale: l,
      collectionUtilsCache: c,
      locales: s,
      pathVariables: n,
      route: o,
      routeId: t,
    })),
    collectionItemId: d,
  };
}
function ma(e) {
  return e.startsWith(`"`) && e.endsWith(`"`) ? e.slice(1, -1) : e;
}
function ha(e) {
  let t = /* @__PURE__ */ new Map();
  if (!e) return t;
  for (let n of e.split(`,`)) {
    let [e, ...r] = n.split(`;`),
      i = e?.trim().toLowerCase();
    if (!i) continue;
    let a = ``;
    for (let e of r) {
      let t = e.indexOf(`=`);
      t !== -1 && e.slice(0, t).trim().toLowerCase() === `desc` && (a = ma(e.slice(t + 1).trim()));
    }
    t.set(i, a);
  }
  return t;
}
function ga(e, t) {
  let n = e.toLowerCase(),
    r = ha(t).get(n);
  if (r !== void 0) return { name: n, description: r };
}
function _a(e) {
  if (h === void 0 || typeof performance > `u` || !(`PerformanceServerTiming` in h)) return;
  let t = performance.getEntriesByType(`navigation`)[0]?.serverTiming;
  if (!t || t.length === 0) return;
  let n = t.find((t) => t.name === e);
  if (n) return { name: n.name, description: n.description };
}
function va() {
  let e = _a(`abtests`);
  return new URLSearchParams(e?.description);
}
function ya(e, t, n) {
  let r = e[n];
  if (!r) return;
  let i = r.abTestingParentId ?? n,
    a = e[i];
  if (!a) return;
  let { abTestingParentId: o, ...s } = r,
    c = a.elements || r.elements ? { ...a.elements, ...r.elements } : void 0,
    l =
      a.elementPatterns || r.elementPatterns
        ? { ...a.elementPatterns, ...r.elementPatterns }
        : void 0;
  e[i] = {
    ...s,
    includedLocales: a.includedLocales,
    elements: c,
    elementPatterns: l,
    abTestingVariantId: n,
    abTestingVariantName: i === n ? `control` : r.abTestingVariantName,
    abTestId: t,
  };
}
function ba(e, t) {
  for (let [n, r] of t) ya(e, n, r);
}
function xa(e) {
  for (let t in e) e[t]?.abTestingParentId && delete e[t];
}
function Sa(e) {
  let t = /* @__PURE__ */ new Map();
  for (let n in e) {
    let r = e[n]?.abTestingVariantId;
    r && !e[r] && t.set(r, n);
  }
  return (e) => t.get(e) ?? e;
}
function Ca(e, t) {
  if (!e[t] || !e[t].abTestingParentId) return;
  let n = e[t].abTestingParentId,
    r = e[n],
    { abTestingParentId: i, ...a } = e[t],
    o = r?.elements || a.elements ? { ...r?.elements, ...a.elements } : void 0,
    s =
      r?.elementPatterns || a.elementPatterns
        ? { ...r?.elementPatterns, ...a.elementPatterns }
        : void 0;
  e[n] = {
    ...a,
    includedLocales: r?.includedLocales,
    elements: o,
    elementPatterns: s,
    abTestingVariantId: t,
  };
}
function wa(e, t) {
  if ((t && Ca(e, t), h === void 0)) return t;
  let n = t;
  if (t) {
    let r = e[t]?.abTestingParentId;
    r && (n = r);
  }
  return (ba(e, va()), xa(e), n);
}
function Ta(e) {
  (_(() => {
    if (e.robots) {
      let t = document.querySelector(`meta[name="robots"]`);
      t
        ? t.setAttribute(`content`, e.robots)
        : ((t = document.createElement(`meta`)),
          t.setAttribute(`name`, `robots`),
          t.setAttribute(`content`, e.robots),
          document.head.appendChild(t));
    }
  }, [e.robots]),
    o(() => {
      ((document.title = e.title || ``),
        e.viewport &&
          document.querySelector(`meta[name="viewport"]`)?.setAttribute(`content`, e.viewport));
    }, [e.title, e.viewport]));
}
function Ea(e, ...t) {
  ey.has(e) || (ey.add(e), console.warn(e, ...t));
}
function Da(e, t, n) {
  Ea(`Deprecation warning: ${e} will be removed in version ${t}${n ? `, use ${n} instead` : ``}.`);
}
function Oa(e) {
  return (
    typeof e == `object` &&
    !!e &&
    ry in e &&
    e[ry] instanceof Function &&
    iy in e &&
    e[iy] instanceof Function
  );
}
function ka(e, t) {
  return {
    interpolate(e, n) {
      let r = e.get(),
        i = n.get(),
        a = ny(r);
      return (e) => {
        let n = t.interpolate(r, i)(e);
        return (a.set(n), a);
      };
    },
    difference(e, n) {
      let r = e.get();
      return t.difference(r, n.get());
    },
  };
}
function Aa(e, t) {
  let n = 10 ** Math.round(Math.abs(t));
  return Math.round(e * n) / n;
}
function ja(e, t) {
  return t === 0 ? Math.round(e) : ((t -= t | 0), t < 0 && (t = 1 - t), Math.round(e - t) + t);
}
function Ma(e) {
  return Math.round(e * 2) / 2;
}
function Na(e, t) {
  return { x: e, y: t };
}
function Pa(e, t, n, r = !1) {
  let [i, a] = t,
    [o, s] = n,
    c = a - i;
  if (c === 0) return (s + o) / 2;
  let l = s - o;
  if (l === 0) return o;
  let u = o + ((e - i) / c) * l;
  if (r === !0) {
    if (o < s) {
      if (u < o) return o;
      if (u > s) return s;
    } else {
      if (u > o) return o;
      if (u < s) return s;
    }
  }
  return u;
}
function Fa(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function Ia(e) {
  let t = La(e);
  return t === void 0 ? 0 : e.includes(`%`) ? t / 100 : t;
}
function La(e) {
  let t = /\d?\.?\d+/u.exec(e);
  if (t) return Number(t[0]);
}
function Ra(e, t, n) {
  return (
    (cy.rgb_r = e / 255),
    (cy.rgb_g = t / 255),
    (cy.rgb_b = n / 255),
    cy.rgbToHsluv(),
    { h: cy.hsluv_h, s: cy.hsluv_s, l: cy.hsluv_l }
  );
}
function za(e, t, n, r = 1) {
  return (
    (cy.hsluv_h = e),
    (cy.hsluv_s = t),
    (cy.hsluv_l = n),
    cy.hsluvToRgb(),
    { r: cy.rgb_r * 255, g: cy.rgb_g * 255, b: cy.rgb_b * 255, a: r }
  );
}
function Ba(e, t, n, r) {
  let i = Math.round(e),
    a = Math.round(t * 100),
    o = Math.round(n * 100);
  return r === void 0 || r === 1
    ? `hsv(` + i + `, ` + a + `%, ` + o + `%)`
    : `hsva(` + i + `, ` + a + `%, ` + o + `%, ` + r + `)`;
}
function Va(e, t, n) {
  return {
    r: Fa(e) ? Ja(e, 255) * 255 : 0,
    g: Fa(t) ? Ja(t, 255) * 255 : 0,
    b: Fa(n) ? Ja(n, 255) * 255 : 0,
  };
}
function Ha(e, t, n, r) {
  let i = [
    Za(Math.round(e).toString(16)),
    Za(Math.round(t).toString(16)),
    Za(Math.round(n).toString(16)),
  ];
  return r &&
    i[0].charAt(0) === i[0].charAt(1) &&
    i[1].charAt(0) === i[1].charAt(1) &&
    i[2].charAt(0) === i[2].charAt(1)
    ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0)
    : i.join(``);
}
function Ua(e, t, n) {
  let r,
    i,
    a = Ja(e, 255),
    o = Ja(t, 255),
    s = Ja(n, 255),
    c = Math.max(a, o, s),
    l = Math.min(a, o, s),
    u = (i = r = (c + l) / 2);
  if (c === l) u = i = 0;
  else {
    let e = c - l;
    switch (((i = r > 0.5 ? e / (2 - c - l) : e / (c + l)), c)) {
      case a:
        u = (o - s) / e + (o < s ? 6 : 0);
        break;
      case o:
        u = (s - a) / e + 2;
        break;
      case s:
        u = (a - o) / e + 4;
    }
    u /= 6;
  }
  return { h: u * 360, s: i, l: r };
}
function Wa(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && --n,
    n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
  );
}
function Ga(e, t, n) {
  let r, i, a;
  if (((e = Ja(e, 360)), (t = Ja(t * 100, 100)), (n = Ja(n * 100, 100)), t === 0)) r = i = a = n;
  else {
    let o = n < 0.5 ? n * (1 + t) : n + t - n * t,
      s = 2 * n - o;
    ((r = Wa(s, o, e + 1 / 3)), (i = Wa(s, o, e)), (a = Wa(s, o, e - 1 / 3)));
  }
  return { r: r * 255, g: i * 255, b: a * 255 };
}
function Ka(e, t, n) {
  ((e = Ja(e, 255)), (t = Ja(t, 255)), (n = Ja(n, 255)));
  let r = Math.max(e, t, n),
    i = Math.min(e, t, n),
    a = r - i,
    o = 0,
    s = r === 0 ? 0 : a / r,
    c = r;
  if (r === i) o = 0;
  else {
    switch (r) {
      case e:
        o = (t - n) / a + (t < n ? 6 : 0);
        break;
      case t:
        o = (n - e) / a + 2;
        break;
      case n:
        o = (e - t) / a + 4;
    }
    o /= 6;
  }
  return { h: o, s, v: c };
}
function qa(e, t, n) {
  ((e = Ja(e, 360) * 6), (t = Ja(t * 100, 100)), (n = Ja(n * 100, 100)));
  let r = Math.floor(e),
    i = e - r,
    a = n * (1 - t),
    o = n * (1 - i * t),
    s = n * (1 - (1 - i) * t),
    c = r % 6,
    l = [n, o, a, a, s, n][c],
    u = [s, n, n, o, a, a][c],
    d = [a, a, s, n, n, o][c];
  return { r: l * 255, g: u * 255, b: d * 255 };
}
function Ja(e, t) {
  let n, r;
  if (((n = typeof t == `string` ? parseFloat(t) : t), typeof e == `string`)) {
    Ya(e) && (e = `100%`);
    let t = Xa(e);
    ((r = Math.min(n, Math.max(0, parseFloat(e)))), t && (r = Math.floor(r * n) / 100));
  } else r = e;
  return Math.abs(r - n) < 1e-6 ? 1 : (r % n) / n;
}
function Ya(e) {
  return typeof e == `string` && e.includes(`.`) && parseFloat(e) === 1;
}
function Xa(e) {
  return typeof e == `string` && e.includes(`%`);
}
function Za(e) {
  return e.length === 1 ? `0` + e : `` + e;
}
function Qa(e) {
  if (e.includes(`gradient(`) || e.includes(`var(`)) return !1;
  let t = e
      .replace(/^[\s,#]+/u, ``)
      .trimEnd()
      .toLowerCase(),
    n = oy[t];
  if ((n && (t = n), t === `transparent`)) return { r: 0, g: 0, b: 0, a: 0, format: `name` };
  let r;
  return (r = ly.rgb.exec(t))
    ? {
        r: parseInt(r[1] ?? ``),
        g: parseInt(r[2] ?? ``),
        b: parseInt(r[3] ?? ``),
        a: 1,
        format: `rgb`,
      }
    : (r = ly.rgba.exec(t))
      ? {
          r: parseInt(r[1] ?? ``),
          g: parseInt(r[2] ?? ``),
          b: parseInt(r[3] ?? ``),
          a: parseFloat(r[4] ?? ``),
          format: `rgb`,
        }
      : (r = ly.hsl.exec(t))
        ? { h: parseInt(r[1] ?? ``), s: Ia(r[2] ?? ``), l: Ia(r[3] ?? ``), a: 1, format: `hsl` }
        : (r = ly.hsla.exec(t))
          ? {
              h: parseInt(r[1] ?? ``),
              s: Ia(r[2] ?? ``),
              l: Ia(r[3] ?? ``),
              a: parseFloat(r[4] ?? ``),
              format: `hsl`,
            }
          : (r = ly.hsv.exec(t))
            ? { h: parseInt(r[1] ?? ``), s: Ia(r[2] ?? ``), v: Ia(r[3] ?? ``), a: 1, format: `hsv` }
            : (r = ly.hsva.exec(t))
              ? {
                  h: parseInt(r[1] ?? ``),
                  s: Ia(r[2] ?? ``),
                  v: Ia(r[3] ?? ``),
                  a: parseFloat(r[4] ?? ``),
                  format: `hsv`,
                }
              : (r = ly.hex8.exec(t))
                ? {
                    r: $a(r[1] ?? ``),
                    g: $a(r[2] ?? ``),
                    b: $a(r[3] ?? ``),
                    a: eo(r[4] ?? ``),
                    format: n ? `name` : `hex`,
                  }
                : (r = ly.hex6.exec(t))
                  ? {
                      r: $a(r[1] ?? ``),
                      g: $a(r[2] ?? ``),
                      b: $a(r[3] ?? ``),
                      a: 1,
                      format: n ? `name` : `hex`,
                    }
                  : (r = ly.hex4.exec(t))
                    ? {
                        r: $a(`${r[1]}${r[1]}`),
                        g: $a(`${r[2]}${r[2]}`),
                        b: $a(`${r[3]}${r[3]}`),
                        a: eo(r[4] + `` + r[4]),
                        format: n ? `name` : `hex`,
                      }
                    : (r = ly.hex3.exec(t))
                      ? {
                          r: $a(`${r[1]}${r[1]}`),
                          g: $a(`${r[2]}${r[2]}`),
                          b: $a(`${r[3]}${r[3]}`),
                          a: 1,
                          format: n ? `name` : `hex`,
                        }
                      : !1;
}
function $a(e) {
  return parseInt(e, 16);
}
function eo(e) {
  return $a(e) / 255;
}
function to(e) {
  let t = uy.exec(e);
  if (!t) return null;
  let { r: n = `0`, g: r = `0`, b: i = `0`, a } = t.groups ?? {};
  return { r: parseFloat(n), g: parseFloat(r), b: parseFloat(i), a: a ? parseFloat(a) : 1 };
}
function no(e = 0) {
  let t = Math.abs(e);
  return t <= 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * ((t + 0.055) / 1.055) ** 2.4;
}
function ro({ r: e, g: t, b: n, a: r }) {
  return { r: no(e), g: no(t), b: no(n), a: r };
}
function io(e = 0) {
  let t = Math.abs(e);
  return t > 0.0031308 ? (Math.sign(e) || 1) * (1.055 * t ** (1 / 2.4) - 0.055) : e * 12.92;
}
function ao({ r: e, g: t, b: n, a: r }) {
  return { r: io(e), g: io(t), b: io(n), a: r };
}
function oo({ r: e, g: t, b: n, a: r }) {
  let i = Math.max(e, t, n),
    a = Math.min(e, t, n),
    o = { h: 0, s: i === 0 ? 0 : 1 - a / i, v: i, a: r };
  return (
    i - a !== 0 &&
      (o.h =
        (i === e
          ? (t - n) / (i - a) + (t < n ? 6 : 0)
          : i === t
            ? (n - e) / (i - a) + 2
            : (e - t) / (i - a) + 4) * 60),
    o
  );
}
function so(e) {
  return (e %= 360) < 0 ? e + 360 : e;
}
function co({ h: e = 0, s: t = 0, v: n = 0, a: r = 1 }) {
  let i = so(e),
    a = Math.abs(((i / 60) % 2) - 1);
  switch (Math.floor(i / 60)) {
    case 0:
      return { r: n, g: n * (1 - t * a), b: n * (1 - t), a: r };
    case 1:
      return { r: n * (1 - t * a), g: n, b: n * (1 - t), a: r };
    case 2:
      return { r: n * (1 - t), g: n, b: n * (1 - t * a), a: r };
    case 3:
      return { r: n * (1 - t), g: n * (1 - t * a), b: n, a: r };
    case 4:
      return { r: n * (1 - t * a), g: n * (1 - t), b: n, a: r };
    case 5:
      return { r: n, g: n * (1 - t), b: n * (1 - t * a), a: r };
    default:
      return { r: n * (1 - t), g: n * (1 - t), b: n * (1 - t), a: r };
  }
}
function lo(e) {
  return my(py(e));
}
function uo(e) {
  return fy(dy(e));
}
function fo(e, t, n, r = 1) {
  let i;
  return (
    typeof e == `number` &&
    !Number.isNaN(e) &&
    typeof t == `number` &&
    !Number.isNaN(t) &&
    typeof n == `number` &&
    !Number.isNaN(n)
      ? (i = ho({ r: e, g: t, b: n, a: r }))
      : typeof e == `string`
        ? (i = po(e))
        : typeof e == `object` &&
          (i =
            e.hasOwnProperty(`r`) && e.hasOwnProperty(`g`) && e.hasOwnProperty(`b`)
              ? ho(e)
              : go(e)),
    i
  );
}
function po(e) {
  let t = Qa(e);
  if (t) return t.format === `hsl` ? go(t) : t.format === `hsv` ? mo(t) : ho(t);
}
function mo(e) {
  let t = qa(e.h, e.s, e.v);
  return { ...Ua(t.r, t.g, t.b), ...t, format: `rgb`, a: e.a === void 0 ? 1 : _o(e.a) };
}
function ho(e) {
  let t = Va(e.r, e.g, e.b);
  return { ...Ua(t.r, t.g, t.b), ...t, format: `rgb`, a: e.a === void 0 ? 1 : _o(e.a) };
}
function go(e) {
  let t,
    n,
    r,
    i = { r: 0, g: 0, b: 0 },
    a = { h: 0, s: 0, l: 0 };
  return (
    (t = Fa(e.h) ? e.h : 0),
    (t = (t + 360) % 360),
    (n = Fa(e.s) ? e.s : 1),
    typeof e.s == `string` && (n = La(e.s)),
    (r = Fa(e.l) ? e.l : 0.5),
    typeof e.l == `string` && (r = La(e.l)),
    (i = Ga(t, n, r)),
    (a = { h: t, s: n, l: r }),
    { ...i, ...a, a: e.a === void 0 ? 1 : e.a, format: `hsl` }
  );
}
function _o(e) {
  return ((e = parseFloat(e)), e < 0 && (e = 0), (Number.isNaN(e) || e > 1) && (e = 1), e);
}
function vo({ children: e }) {
  if (l(Oy).top) return e;
  let t = j({
      byId: {},
      byName: {},
      byLastId: {},
      byPossibleId: {},
      byLastName: {},
      byLayoutId: {},
      count: { byId: {}, byName: {} },
    }),
    n = j({ byId: {}, byName: {}, byLastId: {}, byPossibleId: {}, byLastName: {}, byLayoutId: {} }),
    r = j(/* @__PURE__ */ new Set()),
    i = w(({ id: e, name: i, duplicatedFrom: a }) => {
      if (!e) return null;
      let o = r.current,
        s = i ? `byName` : `byId`,
        c = t.current[s][e];
      if (c) return c;
      let l = i || e;
      if (!a && !o.has(l) && (!t.current.byLayoutId[l] || t.current.byLayoutId[l] === l))
        return (
          t.current.count[s][l] === void 0 &&
            ((t.current.count[s][l] = 0), (t.current.byLayoutId[l] = l), (n.current[s][e] = l)),
          o.add(l),
          l
        );
      let u;
      if (a?.length)
        for (let r = a.length - 1; r >= 0; r--) {
          let c = a[r];
          V(!!c, `duplicatedId must be defined`);
          let l = t.current[s][c],
            d = t.current.byLastId[c];
          if (d && !u) {
            let e = t.current.byLayoutId[d],
              n = !e || e === i;
            d && !o.has(d) && (!i || n) && (u = [d, c]);
          }
          let f = l ? t.current.byLayoutId[l] : void 0,
            p = !f || f === i;
          if (l && !o.has(l) && (!i || p))
            return ((n.current[s][e] = l), (n.current.byLastId[c] = l), o.add(l), l);
        }
      let d = t.current.byLastId[e];
      if (d && !o.has(d)) return (o.add(d), (n.current.byId[e] = d), d);
      if (u) {
        let [t, r] = u;
        return ((n.current[s][e] = t), (n.current.byLastId[r] = t), o.add(t), t);
      }
      let f = t.current.byPossibleId[e];
      if (f && !o.has(f)) return (o.add(f), (n.current.byId[e] = f), f);
      let p = a?.[0],
        m = i || p || e,
        { layoutId: h, value: g } = yo(m, (t.current.count[s][m] ?? -1) + 1, o);
      if (((t.current.count[s][m] = g), (n.current[s][e] = h), a?.length && !i)) {
        let e = a[a.length - 1];
        if ((e && (n.current.byLastId[e] = h), a.length > 1))
          for (let e = 0; e < a.length - 1; e++) {
            let t = a[e];
            t !== void 0 && (n.current.byPossibleId[t] || (n.current.byPossibleId[t] = h));
          }
      }
      return ((n.current.byLayoutId[h] = l), o.add(h), h);
    }, []),
    a = w(() => {
      ((t.current = {
        byId: { ...t.current.byId, ...n.current.byId },
        byLastId: { ...t.current.byLastId, ...n.current.byLastId },
        byPossibleId: { ...t.current.byPossibleId, ...n.current.byPossibleId },
        byName: { ...t.current.byName, ...n.current.byName },
        byLastName: { ...t.current.byLastName, ...n.current.byLastName },
        byLayoutId: { ...t.current.byLayoutId, ...n.current.byLayoutId },
        count: { ...t.current.count, byName: {} },
      }),
        (n.current = {
          byId: {},
          byName: {},
          byLastId: {},
          byPossibleId: {},
          byLastName: {},
          byLayoutId: {},
        }),
        r.current.clear());
    }, []),
    o = j({ getLayoutId: i, persistLayoutIdCache: a, top: !0, enabled: !0 }).current;
  return /* @__PURE__ */ O(Oy.Provider, { value: o, children: e });
}
function yo(e, t, n) {
  let r = t,
    i = r ? `${e}-${r}` : e;
  for (; n.has(i); ) (r++, (i = `${e}-${r}`));
  return { layoutId: i, value: r };
}
function bo({ enabled: e = !0, ...t }) {
  let n = l(Oy),
    r = d(() => ({ ...n, enabled: e }), [e]);
  return /* @__PURE__ */ O(Oy.Provider, { ...t, value: r });
}
function xo(e) {
  let t = j(null);
  return (t.current === null && (t.current = e()), t.current);
}
function So(e) {
  let { error: t, file: n } = e,
    r = n ? `Error in ${Co(n)}` : `Error`,
    i = t instanceof Error ? t.message : `` + t;
  return /* @__PURE__ */ E(`div`, {
    style: Ay,
    children: [
      /* @__PURE__ */ O(`div`, { className: `text`, style: My, children: r }),
      i && /* @__PURE__ */ O(`div`, { className: `text`, style: Ny, children: i }),
    ],
  });
}
function Co(e) {
  return e.startsWith(`./`) ? e.replace(`./`, ``) : e;
}
function wo() {
  let e = U.current();
  return e === U.canvas || e === U.export;
}
function To() {
  let [e] = te(() => wo());
  return e;
}
/**
 * @license Emotion v11.0.0
 * MIT License
 *
 * Copyright (c) Emotion team and other contributors
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
function Eo(e) {
  let t = Object.create(Object.prototype);
  return (n) => (t[n] === void 0 && (t[n] = e(n)), t[n]);
}
function Do() {
  return {
    backgroundRepeat: `repeat`,
    backgroundPosition: `left top`,
    backgroundSize: `64px auto`,
    backgroundImage: Qe(Vy.imagePlaceholderSvg),
  };
}
function Oo(e) {
  switch (e) {
    case `fit`:
      return `contain`;
    case `stretch`:
      return `fill`;
    default:
      return `cover`;
  }
}
function ko(e, t) {
  let n = e ?? `center`,
    r = t ?? `center`;
  return n === `center` && r === `center` ? `center` : n + ` ` + r;
}
function Ao(e) {
  return {
    display: `block`,
    width: `100%`,
    height: `100%`,
    ...Uy,
    objectPosition: ko(e.positionX, e.positionY),
    objectFit: Oo(e.fit),
  };
}
function jo(e) {
  let t = p.useRef(e ? `auto` : `async`),
    n = w((e) => {
      ((t.current = `auto`), (e.decoding = `auto`));
    }, []),
    r = w(
      (e) => {
        n(e.currentTarget);
      },
      [n]
    ),
    i = w(
      (e) => {
        e?.complete && n(e);
      },
      [n]
    );
  return { decoding: t.current, onImageLoad: r, onImageMount: i };
}
function Mo({
  image: e,
  containerSize: t,
  nodeId: n,
  alt: r,
  draggable: i,
  avoidAsyncDecoding: a,
}) {
  let o = Vy.useImageSource(e, t, n),
    s = Ao(e),
    { decoding: c, onImageLoad: l, onImageMount: u } = jo(a);
  return /* @__PURE__ */ O(`img`, {
    suppressHydrationWarning: !0,
    ref: u,
    decoding: c,
    fetchpriority: e.fetchPriority,
    loading: e.loading,
    width: e.pixelWidth,
    height: e.pixelHeight,
    sizes: e.srcSet ? e.sizes : void 0,
    srcSet: e.srcSet,
    src: o,
    onLoad: l,
    alt: r ?? e.alt ?? ``,
    style: s,
    draggable: i,
  });
}
function No({ image: e, containerSize: t, nodeId: n }) {
  let r = p.useRef(null),
    i = Vy.useImageElement(e, t, n),
    a = Ao(e);
  return (
    p.useLayoutEffect(() => {
      let e = r.current;
      if (e !== null)
        return (
          e.appendChild(i),
          () => {
            e.removeChild(i);
          }
        );
    }, [i]),
    Object.assign(i.style, a),
    /* @__PURE__ */ O(`div`, { ref: r, style: { display: `contents`, ...Uy } })
  );
}
function Po({ nodeId: e, image: t, containerSize: n }) {
  let r = p.useRef(null),
    i = Vy.useImageSource(t, n, e);
  return (
    p.useLayoutEffect(() => {
      let n = r.current;
      if (n === null) return;
      let a = Ao(t);
      Vy.renderOptimizedCanvasImage(n, i, a, e);
    }, [e, t, i]),
    /* @__PURE__ */ O(`div`, { ref: r, style: { display: `contents`, ...Uy } })
  );
}
function Fo({ layoutId: e, image: t, ...n }) {
  e && (e += `-background`);
  let r = null,
    i = !!e,
    a = null;
  if (R(t.src)) {
    if (t.fit === `tile` && t.pixelWidth && t.pixelHeight) {
      let e = z(t.backgroundSize) ? t.backgroundSize : 1,
        n = { width: Math.round(e * t.pixelWidth), height: Math.round(e * t.pixelHeight) },
        o = Ma(e * (t.pixelWidth / 2)),
        s = Vy.useImageSource(t, n);
      ((r = {
        ...Wy,
        backgroundImage: `url(${s})`,
        backgroundRepeat: `repeat`,
        backgroundPosition: ko(t.positionX, t.positionY),
        opacity: void 0,
        border: 0,
        backgroundSize: `${o}px auto`,
      }),
        (a = null),
        (i = !0));
    } else
      a =
        U.current() === U.canvas
          ? Vy.canRenderOptimizedCanvasImage(Vy.useImageSource(t))
            ? /* @__PURE__ */ O(Po, { image: t, ...n })
            : /* @__PURE__ */ O(No, { image: t, ...n })
          : /* @__PURE__ */ O(Mo, { image: t, avoidAsyncDecoding: U.current() === U.export, ...n });
  }
  let o = a ? Wy : (r ?? { ...Wy, ...Do() });
  return i
    ? /* @__PURE__ */ O(N.div, {
        layoutId: e,
        style: o,
        "data-framer-background-image-wrapper": !0,
        children: a,
      })
    : /* @__PURE__ */ O(`div`, {
        style: o,
        "data-framer-background-image-wrapper": !0,
        children: a,
      });
}
function Io(e, t, n = !0) {
  let { borderWidth: r, borderStyle: i, borderColor: a } = e;
  if (!r) return;
  let o, s, c, l;
  (typeof r == `number`
    ? (o = s = c = l = r)
    : ((o = r.top || 0), (s = r.bottom || 0), (c = r.left || 0), (l = r.right || 0)),
    (o !== 0 || s !== 0 || c !== 0 || l !== 0) &&
      (n && o === s && o === c && o === l
        ? (t.border = `${o}px ${i} ${a}`)
        : ((t.borderStyle = e.borderStyle),
          (t.borderColor = e.borderColor),
          (t.borderTopWidth = `${o}px`),
          (t.borderBottomWidth = `${s}px`),
          (t.borderLeftWidth = `${c}px`),
          (t.borderRightWidth = `${l}px`))));
}
function Lo(e) {
  let t = e.layoutId ? `${e.layoutId}-border` : void 0;
  if (!e.borderWidth) return null;
  let n = {
    position: `absolute`,
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    ...Uy,
    pointerEvents: `none`,
  };
  return e.border
    ? ((n.border = e.border), /* @__PURE__ */ O(N.div, { style: n }))
    : (Io(e, n, !1), /* @__PURE__ */ O(N.div, { "data-frame-border": !0, style: n, layoutId: t }));
}
function Ro(e, t) {
  let { _forwardedOverrideId: n, _forwardedOverrides: r, id: i } = t,
    a = n ?? i,
    o = r && a ? r[a] : void 0;
  return (o && typeof o == `string` && (e = { ...e, src: o }), e);
}
function zo(e) {
  let { background: t, image: n } = e;
  if (n !== void 0 && t && !Ky.isImageObject(t)) return;
  let r = null;
  if (((r = R(n) ? { alt: ``, src: n } : ny.get(t, null)), Ky.isImageObject(r))) return Ro(r, e);
}
function Bo(e) {
  return !e || (!Object.keys(e).length && e.constructor === Object);
}
function Vo(e) {
  return typeof e != `string` && typeof e != `number`;
}
function Ho(e) {
  return e != null && typeof e != `boolean` && !Bo(e);
}
function K(e) {
  return Number.isFinite(e);
}
function Uo(e) {
  return (Math.PI / 180) * e;
}
function Wo(e) {
  return Ge(e) ? !1 : e === 2 || e === 5;
}
function Go(e) {
  if (typeof e == `string`) {
    let t = e.trim();
    if (t === `auto`) return 2;
    if (t.endsWith(`fr`)) return 3;
    if (t.endsWith(`%`)) return 1;
    if (t.endsWith(`vw`) || t.endsWith(`vh`)) return 4;
  }
  return 0;
}
function Ko(e, t, n, r) {
  if (typeof t == `string`) {
    if (t.endsWith(`%`) && n)
      switch (e) {
        case `maxWidth`:
        case `minWidth`:
          return (parseFloat(t) / 100) * n.width;
        case `maxHeight`:
        case `minHeight`:
          return (parseFloat(t) / 100) * n.height;
      }
    if (t.endsWith(`vh`)) {
      if (!r) return qo(e);
      switch (e) {
        case `maxWidth`:
        case `minWidth`:
          return (parseFloat(t) / 100) * r.width;
        case `maxHeight`:
        case `minHeight`:
          return (parseFloat(t) / 100) * r.height;
      }
    }
    return parseFloat(t);
  }
  return t;
}
function qo(e) {
  switch (e) {
    case `minWidth`:
    case `minHeight`:
      return -1 / 0;
    case `maxWidth`:
    case `maxHeight`:
      return 1 / 0;
    default:
      H(e, `unknown constraint key`);
  }
}
function Jo(e, t, n, r) {
  return (
    t.minHeight && (e = Math.max(Ko(`minHeight`, t.minHeight, n, r), e)),
    t.maxHeight && (e = Math.min(Ko(`maxHeight`, t.maxHeight, n, r), e)),
    e
  );
}
function Yo(e, t, n, r) {
  return (
    t.minWidth && (e = Math.max(Ko(`minWidth`, t.minWidth, n, r), e)),
    t.maxWidth && (e = Math.min(Ko(`maxWidth`, t.maxWidth, n, r), e)),
    e
  );
}
function Xo(e, t, n, r, i) {
  let a = Yo(K(e) ? e : Zy, n, r, i),
    o = Jo(K(t) ? t : Qy, n, r, i);
  return (
    K(n.aspectRatio) &&
      n.aspectRatio > 0 &&
      (K(n.left) && K(n.right)
        ? (o = a / n.aspectRatio)
        : (K(n.top) && K(n.bottom)) || n.widthType === 0
          ? (a = o * n.aspectRatio)
          : (o = a / n.aspectRatio)),
    { width: a, height: o }
  );
}
function Zo(e, t) {
  return !K(e) || !K(t) ? null : e + t;
}
function Qo(e) {
  return (
    typeof e.right == `string` ||
    typeof e.bottom == `string` ||
    (typeof e.left == `string` && (!e.center || e.center === `y`)) ||
    (typeof e.top == `string` && (!e.center || e.center === `x`))
  );
}
function $o(e) {
  return !e._constraints || Qo(e) ? !1 : e._constraints.enabled;
}
function es(e) {
  let { size: t } = e,
    { width: n, height: r } = e;
  return (
    K(t) && (n === void 0 && (n = t), r === void 0 && (r = t)),
    K(n) && K(r) ? { width: n, height: r } : null
  );
}
function ts(e) {
  let t = es(e);
  if (t === null) return null;
  let { left: n, top: r } = e;
  return K(n) && K(r) ? { x: n, y: r, ...t } : null;
}
function ns(e, t, n = !0) {
  if (e.positionFixed || e.positionAbsolute) return null;
  let r = t === 1 || t === 2;
  if (!$o(e) || r) return ts(e);
  let i = rs(e),
    a = is(t),
    o = a ? { sizing: a, positioning: a, viewport: null } : null;
  return Xy.toRect(i, o, null, n, null);
}
function rs(e) {
  let { left: t, right: n, top: r, bottom: i, center: a, _constraints: o, size: s } = e,
    { width: c, height: l } = e;
  (c === void 0 && (c = s), l === void 0 && (l = s));
  let { aspectRatio: u, autoSize: d } = o,
    f = Yy.quickfix({
      left: K(t),
      right: K(n),
      top: K(r),
      bottom: K(i),
      widthType: Go(c),
      heightType: Go(l),
      aspectRatio: u || null,
      fixedSize: d === !0,
    }),
    p = null,
    m = null,
    h = 0,
    g = 0;
  if (f.widthType !== 0 && typeof c == `string`) {
    let e = parseFloat(c);
    c.endsWith(`fr`) ? ((h = 3), (p = e)) : c === `auto` ? (h = 2) : ((h = 1), (p = e / 100));
  } else c !== void 0 && typeof c != `string` && (p = c);
  if (f.heightType !== 0 && typeof l == `string`) {
    let e = parseFloat(l);
    l.endsWith(`fr`)
      ? ((g = 3), (m = e))
      : l === `auto`
        ? (g = 2)
        : ((g = 1), (m = parseFloat(l) / 100));
  } else l !== void 0 && typeof l != `string` && (m = l);
  let _ = 0.5,
    v = 0.5;
  return (
    (a === !0 || a === `x`) && ((f.left = !1), typeof t == `string` && (_ = parseFloat(t) / 100)),
    (a === !0 || a === `y`) && ((f.top = !1), typeof r == `string` && (v = parseFloat(r) / 100)),
    {
      left: f.left ? t : null,
      right: f.right ? n : null,
      top: f.top ? r : null,
      bottom: f.bottom ? i : null,
      widthType: h,
      heightType: g,
      width: p,
      height: m,
      aspectRatio: f.aspectRatio || null,
      centerAnchorX: _,
      centerAnchorY: v,
      minHeight: e.minHeight,
      maxHeight: e.maxHeight,
      minWidth: e.minWidth,
      maxWidth: e.maxWidth,
    }
  );
}
function is(e) {
  return e === 0 || e === 1 || e === 2 ? null : e;
}
function as() {
  return p.useContext($y).parentSize;
}
function os(e) {
  return typeof e == `object`;
}
function ss(e) {
  return os(e) ? e.width : e;
}
function cs(e) {
  return os(e) ? e.height : e;
}
function ls(e, t) {
  return /* @__PURE__ */ O(eb, { parentSize: t, children: e });
}
function us(e) {
  return ns(e, as(), !0);
}
function ds({ width: e, height: t }) {
  return e === `auto` || e === `min-content` || t === `auto` || t === `min-content`;
}
function fs(e) {
  if (e) {
    if (e.pixelHeight && e.pixelWidth) return { width: e.pixelWidth, height: e.pixelHeight };
    if (e.src === void 0) return { width: 1, height: 1 };
  }
}
function ps(e) {
  return e && e !== `search` && e !== `slot` && e !== `template` ? N[e] : N.div;
}
function ms() {
  return !1;
}
function hs() {
  return et() ? U.preview : U.current();
}
function gs() {
  return (cb ??= import("./chunk.Dn7cEAG-.BwLHi3G1.mjs").then((e) => {
    if (((lb = e.getCombinedCSSRules), rr())) for (let e of lb()) tt(e, void 0);
    return e;
  }));
}
function _s() {
  return lb ? lb() : (rr() && gs(), []);
}
function vs(e) {
  return ab(e, _s, `framer-lib-combinedCSSRules`);
}
function ys(e, t, n) {
  ((e[`data-framer-layout-hint-center-x`] = t === !0 || t === `x` || void 0),
    (e[`data-framer-layout-hint-center-y`] = t === !0 || t === `y` || void 0),
    (e[`data-framer-layout-hint-x`] = n?.x),
    (e[`data-framer-layout-hint-y`] = n?.y));
}
function bs(e, t) {
  let n = {};
  return (
    U.current() === U.canvas &&
      ys(n, ub ? e : void 0, {
        x: typeof t?.x == `number` ? t.x : void 0,
        y: typeof t?.y == `number` ? t.y : void 0,
      }),
    n
  );
}
function xs(e) {
  return e.replace(/^id_/u, ``).replace(/\\/gu, ``);
}
function Ss(e, t) {
  if (!t && ((t = e.children), !t)) return { props: e, children: t };
  let { _forwardedOverrides: n } = e;
  return (
    n &&
      (t = p.Children.map(t, (e) =>
        p.isValidElement(e) ? p.cloneElement(e, { _forwardedOverrides: n }) : e
      )),
    { props: e, children: t }
  );
}
function Cs(e) {
  return (t, n) =>
    e === !0
      ? `translate(-50%, -50%) ${n}`
      : e === `x`
        ? `translateX(-50%) ${n}`
        : e === `y`
          ? `translateY(-50%) ${n}`
          : n || `none`;
}
function ws(e, { specificLayoutId: t, postfix: n } = {}) {
  let { name: r, layoutIdKey: i, duplicatedFrom: a, __fromCodeComponentNode: o = !1, drag: s } = e,
    { getLayoutId: c, enabled: u } = l(Oy);
  return d(() => {
    if (!u) return e.layoutId;
    let l = t || e.layoutId;
    if (!l && (s || !i || o)) return;
    let d = l || c({ id: i, name: r, duplicatedFrom: a });
    if (d) return n ? `${d}-${n}` : d;
  }, [u]);
}
function Ts() {
  let [e, t] = p.useState(0);
  return p.useCallback(() => t((e) => e + 1), []);
}
function Es(e) {
  let t = Ts();
  _(() => {
    let n = e?.current;
    if (n)
      return (
        pb?.observeElementWithCallback(e.current, t),
        () => {
          pb?.unobserve(n);
        }
      );
  }, [e, t]);
}
function Ds(e) {
  return [
    ...(e.firstElementChild &&
    e.firstElementChild.hasAttribute(`data-framer-size-compatibility-wrapper`)
      ? e.firstElementChild.children
      : e.children),
  ]
    .filter(Os)
    .map(ks);
}
function Os(e) {
  return e instanceof HTMLBaseElement ||
    e instanceof HTMLHeadElement ||
    e instanceof HTMLLinkElement ||
    e instanceof HTMLMetaElement ||
    e instanceof HTMLScriptElement ||
    e instanceof HTMLStyleElement ||
    e instanceof HTMLTitleElement
    ? !1
    : e instanceof HTMLElement || e instanceof SVGElement;
}
function ks(e) {
  if (!(e instanceof HTMLElement) || e.children.length === 0 || e.style.display !== `contents`)
    return e;
  let t = [...e.children].find(Os);
  return t ? ks(t) : e;
}
function As(e, t, n = () => [], r = {}) {
  let { id: i, visible: a, _needsMeasure: o } = e,
    { skipHook: s = !1 } = r,
    c = l(db),
    u = U.current() === U.canvas;
  Dv(() => {
    !u ||
      c ||
      s ||
      (t.current && i && a && o && Vy.queueMeasureRequest(xs(i), t.current, n(t.current)));
  });
}
function js(e) {
  let t = e.closest(`[data-framer-component-container]`);
  t && Vy.queueMeasureRequest(xs(t.id), t, Ds(t));
}
function Ms(e) {
  e.willChange = `transform`;
  let t = U.current() === U.canvas;
  gb && t && (e.translateZ = mb);
}
function Ns(e) {
  ((e.willChange = `transform`), Ps(e, !0));
}
function Ps(e, t) {
  let n = U.current() === U.canvas;
  if (!gb || !n) return;
  let r = (R(e.transform) && e.transform) || ``;
  t ? r.includes(hb) || (e.transform = r + hb) : (e.transform = r.replace(hb, ``));
}
function Fs(e, t, n, r = !0) {
  if (!e) return;
  let i = Py(e.style),
    a = n || i[t],
    o = () => {
      Is(a) && (i[t] = a);
    };
  ((i[t] = null), r ? Promise.resolve().then(o) : setTimeout(o, 0));
}
function Is(e) {
  return R(e) || z(e) || Ke(e);
}
function Ls(e, t) {
  if (e.size < t) return;
  let n = Math.round(Math.random());
  for (let t of e.keys()) (++n & 1) != 1 && e.delete(t);
}
function Rs(e, t, n, r) {
  let i = t.get(n);
  if (i) return i;
  Ls(t, e);
  let a = r(n);
  return (t.set(n, a), a);
}
function zs(e, t) {
  let n = [e, t];
  return bb.test(e) ? e : Rs(1e3, xb, n, () => yb.multiplyAlpha(e, t));
}
function Bs(e, t = 1) {
  let n;
  return (
    (n =
      `stops` in e
        ? e.stops
        : [
            { value: e.start, position: 0 },
            { value: e.end, position: 1 },
          ]),
    t === 1 ? n : n.map((e) => ({ ...e, value: zs(e.value, t) }))
  );
}
function Vs(e, t) {
  let n = 0;
  return (
    Bs(e, t).forEach((e) => {
      n ^= vb(e.value) ^ e.position;
    }),
    n
  );
}
function Hs(e) {
  return Sb.every((t) => t in e);
}
function Us(e) {
  return Cb.every((t) => t in e);
}
function Ws({ background: e, backgroundColor: t }, n) {
  t
    ? typeof t == `string` || _y(t)
      ? (n.backgroundColor = t)
      : Y.isColorObject(e) && (n.backgroundColor = e.initialValue || Y.toRgbString(e))
    : e &&
      ((e = ny.get(e, null)),
      typeof e == `string` || _y(e)
        ? (n.background = e)
        : Tb.isLinearGradient(e)
          ? (n.background = Tb.toCSS(e))
          : Db.isRadialGradient(e)
            ? (n.background = Db.toCSS(e))
            : Y.isColorObject(e) && (n.backgroundColor = e.initialValue || Y.toRgbString(e)));
}
function q(e, t, n, r) {
  (r === void 0 && (r = t), e[t] !== void 0 && (n[r] = e[t]));
}
function Gs(e) {
  return e ? e.left !== void 0 && e.right !== void 0 : !1;
}
function Ks(e) {
  return e ? e.top !== void 0 && e.bottom !== void 0 : !1;
}
function qs(e) {
  if (!e) return {};
  let t = {};
  (e.preserve3d === !0
    ? (t.transformStyle = `preserve-3d`)
    : e.preserve3d === !1 && (t.transformStyle = `flat`),
    e.backfaceVisible === !0
      ? (t.backfaceVisibility = `visible`)
      : e.backfaceVisible === !1 && (t.backfaceVisibility = `hidden`),
    t.backfaceVisibility && (t.WebkitBackfaceVisibility = t.backfaceVisibility),
    e.perspective !== void 0 && (t.perspective = t.WebkitPerspective = e.perspective),
    e.__fromCanvasComponent ||
      (e.center === !0
        ? ((t.left = `50%`), (t.top = `50%`))
        : e.center === `x`
          ? (t.left = `50%`)
          : e.center === `y` && (t.top = `50%`)));
  let { cornerShape: n } = e;
  return (
    xe(n)
      ? (t.cornerShape = ie(() => `superellipse(${n.get()})`))
      : n !== void 0 && (t.cornerShape = `superellipse(${n})`),
    q(e, `size`, t),
    q(e, `width`, t),
    q(e, `height`, t),
    q(e, `minWidth`, t),
    q(e, `minHeight`, t),
    q(e, `top`, t),
    q(e, `right`, t),
    q(e, `bottom`, t),
    q(e, `left`, t),
    q(e, `position`, t),
    q(e, `overflow`, t),
    q(e, `opacity`, t),
    e._border?.borderWidth || q(e, `border`, t),
    q(e, `borderRadius`, t),
    q(e, `radius`, t, `borderRadius`),
    q(e, `color`, t),
    q(e, `shadow`, t, `boxShadow`),
    q(e, `x`, t),
    q(e, `y`, t),
    q(e, `z`, t),
    q(e, `rotate`, t),
    q(e, `rotateX`, t),
    q(e, `rotateY`, t),
    q(e, `rotateZ`, t),
    q(e, `scale`, t),
    q(e, `scaleX`, t),
    q(e, `scaleY`, t),
    q(e, `skew`, t),
    q(e, `skewX`, t),
    q(e, `skewY`, t),
    q(e, `originX`, t),
    q(e, `originY`, t),
    q(e, `originZ`, t),
    Ws(e, t),
    t
  );
}
function Js(e) {
  for (let t in e)
    if (
      t === `drag` ||
      t.startsWith(`while`) ||
      (typeof Py(e)[t] == `function` && t.startsWith(`on`) && !t.includes(`Animation`))
    )
      return !0;
  return !1;
}
function Ys(e) {
  if (e.drag) return `grab`;
  for (let t in e) if (kb.has(t)) return `pointer`;
}
function Xs(e) {
  return Zs(e) ? !0 : e.style ? !!Zs(e.style) : !1;
}
function Zs(e) {
  return Ab in e && (e[Ab] === `scroll` || e[Ab] === `auto`);
}
function Qs(e) {
  let {
      left: t,
      top: n,
      bottom: r,
      right: i,
      width: a,
      height: o,
      center: s,
      _constraints: c,
      size: l,
      widthType: u,
      heightType: d,
      positionFixed: f,
      positionAbsolute: p,
    } = e,
    m = _e(e.minWidth),
    h = _e(e.minHeight),
    g = _e(e.maxWidth),
    _ = _e(e.maxHeight);
  return {
    top: _e(n),
    left: _e(t),
    bottom: _e(r),
    right: _e(i),
    width: _e(a),
    height: _e(o),
    size: _e(l),
    center: s,
    _constraints: c,
    widthType: u,
    heightType: d,
    positionFixed: f,
    positionAbsolute: p,
    minWidth: m,
    minHeight: h,
    maxWidth: g,
    maxHeight: _,
  };
}
function $s(e) {
  let t = l(db),
    { style: n, _initialStyle: r, __fromCanvasComponent: i, size: a } = e,
    o = Qs(e),
    s = us(o),
    c = {
      display: `block`,
      flex: n?.flex ?? `0 0 auto`,
      userSelect: U.current() === U.preview ? void 0 : `none`,
    };
  e.__fromCanvasComponent ||
    (c.backgroundColor = e.background === void 0 ? `rgba(0, 170, 255, 0.3)` : void 0);
  let u = !Js(e) && !e.__fromCanvasComponent && !Xs(e),
    d = !e.style || !(`pointerEvents` in e.style);
  u && d && (c.pointerEvents = `none`);
  let f = p.Children.count(e.children) > 0 &&
      p.Children.toArray(e.children).every((e) => typeof e == `string` || typeof e == `number`) && {
        display: `flex`,
        alignItems: `center`,
        justifyContent: `center`,
        textAlign: `center`,
      },
    m = qs(e);
  (a === void 0 && !i && (Gs(m) || (c.width = jb.width), Ks(m) || (c.height = jb.height)),
    o.minWidth !== void 0 && (c.minWidth = o.minWidth),
    o.minHeight !== void 0 && (c.minHeight = o.minHeight));
  let h = {};
  ($o(o) &&
    s &&
    !ds(e) &&
    (h = { left: s.x, top: s.y, width: s.width, height: s.height, right: void 0, bottom: void 0 }),
    Object.assign(c, f, r, m, h, n),
    Object.assign(c, {
      overflowX: c.overflowX ?? c.overflow,
      overflowY: c.overflowY ?? c.overflow,
      overflow: void 0,
    }),
    _b.applyWillChange(e, c, !0));
  let g = c;
  c.transform || (g = { x: 0, y: 0, ...c });
  let _ = wo();
  return (
    e.positionSticky
      ? (!_ || Vy.isOnPageCanvas || t) &&
        ((g.position = `sticky`),
        (g.willChange = `transform`),
        (g.top = e.positionStickyTop),
        (g.right = e.positionStickyRight),
        (g.bottom = e.positionStickyBottom),
        (g.left = e.positionStickyLeft))
      : _ &&
        (e.positionFixed
          ? (g.position = Vy.isOnPageCanvas ? `fixed` : `absolute`)
          : e.positionAbsolute && (g.position = `absolute`)),
    `rotate` in g && g.rotate === void 0 && delete g.rotate,
    [g, s]
  );
}
function ec(e) {
  let t = {};
  for (let n in e)
    (Re(n) || Iy(n)) && !Mb.has(n)
      ? (t[n] = Py(e)[n])
      : (n === `positionTransition` || n === `layoutTransition`) &&
        ((t.layout = !0),
        typeof Py(e)[n] != `boolean` && !e.transition && (t.transition = Py(e)[n]));
  return t;
}
function tc(e) {
  return `data-framer-name` in e;
}
function nc(e, t, n, r) {
  if (r) return n ? { width: n.width, height: n.height } : 1;
  let { _usesDOMRect: i } = e,
    { widthType: a = 0, heightType: o = 0, width: s, height: c } = t;
  return n && !i
    ? n
    : a === 0 && o === 0 && typeof s == `number` && typeof c == `number`
      ? { width: s, height: c }
      : i || e.positionFixed || e.positionAbsolute
        ? 2
        : 0;
}
function rc(e) {
  return /* @__PURE__ */ O(N.div, { layoutId: Fb, style: Rb, children: e.children });
}
function ic(e, t) {
  Ve(e) ? e(t) : ac(e) && (e.current = t);
}
function ac(e) {
  return B(e) && `current` in e;
}
function oc() {
  let e = xo(() => /* @__PURE__ */ new Set()),
    t = xo(() => /* @__PURE__ */ new Map());
  return xo(() => (n, r) => ({
    get current() {
      return n.current;
    },
    set current(i) {
      i !== n.current &&
        ((n.current = i),
        r && r(i),
        t.forEach((e, t) => {
          e ? e() : t(null);
        }),
        i === null
          ? (t.clear(), e.clear())
          : e.forEach((e) => {
              let n = e(i);
              t.set(e, n);
            }));
    },
    observe(r) {
      e.add(r);
      let i = n.current;
      if (i) {
        let e = r(i);
        t.set(r, e);
      }
    },
    unobserve(n) {
      if (!n || (e.delete(n), !t.has(n))) return;
      let r = t.get(n);
      (r ? r() : n(null), t.delete(n));
    },
  }));
}
function sc(e) {
  let t = j(null),
    n = oc();
  return xo(() => (ac(e) ? n(e) : Ve(e) ? n(t, e) : n(t)));
}
function cc(e, t, n) {
  let r = j(),
    i = j();
  (Ti(
    () => {
      i.current !== void 0 && (i.current = !0);
    },
    n ?? [{}]
  ),
    e &&
      i.current !== !1 &&
      ((i.current = !1), e.unobserve(r.current), e.observe(t), (r.current = t)));
}
function lc(e, t, n, r, i, a, o) {
  let s = e.get(t);
  return (
    (!s || s.root !== r?.current) &&
      ((s = new zb({ root: r?.current, rootMargin: a, threshold: o })), e.set(t, s)),
    s.observeElementWithCallback(n, i),
    () => {
      s.unobserve(n);
    }
  );
}
function uc(e, t, n) {
  let r = xo(() => `${n.rootMargin}`),
    i = l(Bb),
    { enabled: a, root: o, rootMargin: s, threshold: c } = n;
  cc(
    e,
    (e) => {
      if (a && e !== null) return lc(i, r, e, o, t, s, c);
    },
    [a, t, o, s, c]
  );
}
function dc(e, t, n) {
  let r = p.useRef({ isInView: !1, hasAnimatedOnce: !1 }),
    { enabled: i, animateOnce: a, threshold: o, rootMargin: s = `0px 0px 0px 0px` } = n,
    c = p.useCallback(
      (e) => {
        let { isInView: n, hasAnimatedOnce: i } = r.current,
          s = pc(e, o?.y ?? 0);
        if (s && !n) {
          if (a && i) return;
          ((r.current.hasAnimatedOnce = !0), (r.current.isInView = !0), t(!0));
        } else if (!s && n) {
          if (((r.current.isInView = !1), a)) return;
          t(!1);
        }
      },
      [a, o?.y, t]
    );
  Vb(e, c, { threshold: Hb, rootMargin: s, enabled: i ?? !0 });
}
function fc(e, t) {
  return t.height === 0 ? 0 : e.height / Math.min(t.height, Et.innerHeight);
}
function pc({ boundingClientRect: e, intersectionRect: t, isIntersecting: n }, r) {
  return e.height === 0 ? n : n && fc(t, e) >= r;
}
function mc() {
  return l(Kb);
}
function hc() {
  return /* @__PURE__ */ new Map();
}
function gc() {
  return xo(hc);
}
function _c(e, t = []) {
  let { register: n, deregister: r } = l(qb);
  _(() => {
    if (e) return (n(e), () => r(e));
  }, [n, r, ...t]);
}
function vc(e, t) {
  return !(
    t.isCurrent === void 0 ||
    e.isCurrent !== t.isCurrent ||
    e.isPrevious !== t.isPrevious ||
    (t.isCurrent && e.isOverlayed !== t.isOverlayed)
  );
}
function yc(e, t, n) {
  let r = { ...e };
  return (
    t &&
      (K(t.originX) && (r.originX = t.originX),
      K(t.originY) && (r.originY = t.originY),
      K(t.originZ) && (r.originZ = t.originZ)),
    n &&
      (K(n.originX) && (r.originX = n.originX),
      K(n.originY) && (r.originY = n.originY),
      K(n.originZ) && (r.originZ = n.originZ)),
    r
  );
}
function bc(e) {
  if (!e || !(`rotateX` in e || `rotateY` in e || `z` in e)) return !1;
  let t = e.rotateX !== 0 || e.rotateY !== 0 || e.z !== 0,
    n =
      e?.transition?.rotateX.from !== 0 ||
      e?.transition?.rotateY.from !== 0 ||
      e?.transition?.z.from !== 0;
  return t || n;
}
function xc(e) {
  switch (e?.appearsFrom ? e.appearsFrom : `right`) {
    case `right`:
      return $b.PushLeft;
    case `left`:
      return $b.PushRight;
    case `bottom`:
      return $b.PushUp;
    case `top`:
      return $b.PushDown;
  }
}
function Sc(e) {
  switch (e?.appearsFrom ? e.appearsFrom : `bottom`) {
    case `right`:
      return $b.OverlayLeft;
    case `left`:
      return $b.OverlayRight;
    case `bottom`:
      return $b.OverlayUp;
    case `top`:
      return $b.OverlayDown;
  }
}
function Cc(e) {
  switch (e?.appearsFrom ? e.appearsFrom : `bottom`) {
    case `right`:
      return $b.FlipLeft;
    case `left`:
      return $b.FlipRight;
    case `bottom`:
      return $b.FlipUp;
    case `top`:
      return $b.FlipDown;
  }
}
function wc(e, t) {
  switch (t.type) {
    case `addOverlay`:
      return Ec(e, t.transition, t.component);
    case `removeOverlay`:
      return Dc(e);
    case `add`:
      return Oc(e, t.key, t.transition, t.component);
    case `remove`:
      return jc(e);
    case `update`:
      return Tc(e, t.key, t.component);
    case `back`:
      return kc(e);
    case `forward`:
      return Ac(e);
    default:
      return;
  }
}
function Tc(e, t, n) {
  return { ...e, containers: { ...e.containers, [t]: n } };
}
function Ec(e, t, n) {
  let r = e.overlayStack[e.currentOverlay];
  if (r && r.component === n) return;
  let i = e.overlayItemId + 1,
    a = [...e.overlayStack, { key: `stack-${i}`, component: n, transition: t }];
  return {
    ...e,
    overlayStack: a,
    overlayItemId: i,
    currentOverlay: Math.max(0, Math.min(e.currentOverlay + 1, a.length - 1)),
    previousOverlay: e.currentOverlay,
  };
}
function Dc(e) {
  return { ...e, overlayStack: [], currentOverlay: -1, previousOverlay: e.currentOverlay };
}
function Oc(e, t, n, r) {
  (e.containers[t] || (e.containers[t] = r),
    (e.history = e.history.slice(0, e.current + 1)),
    (e.visualIndex = Math.max(e.history.length, 0)));
  let i = e.history[e.history.length - 1],
    a = i?.key === t;
  if (((e.overlayStack = []), a && e.currentOverlay > -1))
    return { ...e, currentOverlay: -1, previousOverlay: e.currentOverlay };
  if (a) return;
  let o = e.containerVisualIndex[t],
    s = e.containerIsRemoved[t],
    c = i?.key && n.withMagicMotion ? Ic(t, o, s, e.history) : !0;
  e.history.push({
    key: t,
    transition: n,
    visualIndex: c ? Math.max(e.visualIndex, 0) : e.containerVisualIndex[t],
  });
  let l = e.current + 1,
    u = e.current;
  for (let t in e.containerIndex)
    e.containerIndex[t] === l && (e.containerIndex[t] = Pc(t, e.history));
  e.containerIndex[t] = l;
  let { containerVisualIndex: d, containerIsRemoved: f } = Mc(e, t, c),
    p = Fc(l, u, e.history, e.containerIndex, e.transitionForContainer);
  return {
    ...e,
    current: l,
    previous: u,
    containerVisualIndex: d,
    containerIsRemoved: f,
    transitionForContainer: p,
    previousTransition: null,
    currentOverlay: -1,
    historyItemId: e.historyItemId + 1,
    previousOverlay: e.currentOverlay,
  };
}
function kc(e) {
  let t = { ...e.containers },
    n = jc(e);
  if (n) return ((n.containers = t), n);
}
function Ac(e) {
  let t = e.history[e.current + 1];
  if (!t) return;
  let { key: n, transition: r, component: i } = t,
    a = [...e.history],
    o = Oc(e, n, r, i);
  if (o) return ((o.history = a), o);
}
function jc(e) {
  let t = e.history.slice(0, e.current + 1);
  if (t.length === 1) return;
  let n = t.pop();
  if (!n) return;
  let r = t[t.length - 1];
  (V(r, `The navigation history must have at least one component`),
    (e.containerIndex[r.key] = t.length - 1),
    t.every((e) => e.key !== n.key) && delete e.containers[n.key]);
  let i = e.current - 1,
    a = e.current,
    {
      containerIsRemoved: o,
      containerVisualIndex: s,
      previousTransition: c,
      visualIndex: l,
    } = Nc(e, r, n),
    u = Fc(i, a, e.history, e.containerIndex, e.transitionForContainer);
  return {
    ...e,
    current: i,
    previous: a,
    containerIsRemoved: o,
    containerVisualIndex: s,
    previousTransition: c,
    visualIndex: l,
    transitionForContainer: u,
  };
}
function Mc(e, t, n) {
  let r = {
    containerVisualIndex: { ...e.containerVisualIndex },
    containerIsRemoved: { ...e.containerIsRemoved },
  };
  if (n) ((r.containerVisualIndex[t] = e.history.length - 1), (r.containerIsRemoved[t] = !1));
  else {
    let n = e.containerVisualIndex[t];
    for (let [t, i] of Object.entries(e.containerVisualIndex))
      n !== void 0 && i > n && (r.containerIsRemoved[t] = !0);
  }
  return r;
}
function Nc(e, t, n) {
  let r = [t.key, n.key],
    i = e.history[e.history.length - 2],
    a = e.previousTransition === null ? null : { ...e.previousTransition },
    o = {
      containerIsRemoved: { ...e.containerIsRemoved },
      containerVisualIndex: { ...e.containerVisualIndex },
      previousTransition: a,
      visualIndex: e.visualIndex,
    };
  i && r.push(i.key);
  let s = e.containerVisualIndex[t.key],
    c = e.containerVisualIndex[n.key],
    l =
      (s !== void 0 && c !== void 0 && s <= c) ||
      (t.visualIndex !== void 0 && t.visualIndex < e.history.length - 1),
    u = t.visualIndex;
  return (
    l
      ? ((o.containerIsRemoved[n.key] = !0),
        (o.containerVisualIndex[t.key] = u === void 0 ? e.history.length - 1 : u))
      : ((o.visualIndex = e.visualIndex + 1), (o.containerVisualIndex[t.key] = e.visualIndex + 1)),
    n.transition.withMagicMotion && (o.previousTransition = n.transition || null),
    (e.containerIsRemoved[t.key] = !1),
    o
  );
}
function Pc(e, t) {
  for (let n = t.length; n > t.length; n--) if (t[n]?.key === e) return n;
  return -1;
}
function Fc(e, t, n, r, i) {
  let a = { ...i };
  for (let [i, o] of Object.entries(r)) {
    let r = Lc(o, { current: e, previous: t, history: n });
    r && (a[i] = r);
  }
  return a;
}
function Ic(e, t, n, r) {
  return n || t === void 0
    ? !0
    : t === 0
      ? !1
      : r.slice(t, r.length).some((t) => t.key === e)
        ? !0
        : !r.slice(0, t - 1).some((t) => t.key === e);
}
function Lc(e, t) {
  let { current: n, previous: r, history: i } = t;
  if (e === n || e === r) {
    if (e === n && n > r) {
      let t = i[e];
      return Rc(`enter`, t?.transition.enter, t?.transition.animation);
    }
    if (e === r && n > r) {
      let t = i[e + 1];
      return Rc(`exit`, t?.transition.exit, t?.transition.animation);
    }
    if (e === n && n < r) {
      let t = i[e + 1];
      return Rc(`enter`, t?.transition.exit, t?.transition.animation);
    }
    if (e === r && n < r) {
      let t = i[e];
      return Rc(`exit`, t?.transition.enter, t?.transition.animation);
    }
  }
}
function Rc(e, t, n) {
  let r = {},
    i = {};
  return (
    tx.forEach((e) => {
      ((r[e] = Xb[e]), (i[e] = { ...n, from: Xb[e] }));
    }),
    t &&
      l_(t).forEach((a) => {
        if (t[a] === void 0) return;
        let o = t[a],
          s = typeof t[a] == `string` ? `${Xb[a]}%` : Xb[a];
        ((r[a] = e === `enter` ? s : o),
          (i[a] = { ...n, from: e === `enter` ? o : s, velocity: 0 }));
      }),
    { ...r, transition: { ...i } }
  );
}
function zc(e) {
  let t, n;
  return (
    e.current === -1 ? (n = e.history[e.previous]) : (t = e.history[e.current]),
    { currentOverlayItem: t, previousOverlayItem: n }
  );
}
function Bc({ currentOverlayItem: e }) {
  return e?.transition?.exit;
}
function Vc({ currentOverlayItem: e, previousOverlayItem: t }) {
  return e?.transition?.animation
    ? e.transition.animation
    : t?.transition?.animation
      ? t.transition.animation
      : ax;
}
function Hc({ currentOverlayItem: e, previousOverlayItem: t }) {
  return e ? e.transition.backfaceVisible : t?.transition?.backfaceVisible;
}
function Uc(e) {
  if (e.backdropColor) return e.backdropColor;
  if (e.overCurrentContext) return `rgba(4,4,15,.4)`;
}
function Wc(e, t) {
  let { current: n, history: r } = t;
  if (e === n) {
    let t = r[e];
    return !t?.transition || t.transition.backfaceVisible;
  }
  if (e < n) {
    let t = r[e + 1];
    return !t?.transition || t.transition.backfaceVisible;
  }
  {
    let t = r[e];
    return !t?.transition || t.transition.backfaceVisible;
  }
}
function Gc(e, t) {
  let n = t.history[e];
  if (n) return n.transition.enter;
}
function Kc(e, t) {
  let { current: n, previous: r, history: i } = t;
  return (e === r && n > r) || (e === n && n < r)
    ? i[e + 1]?.transition?.backfaceVisible
    : i[e]?.transition?.backfaceVisible;
}
function qc(e, t) {
  let { current: n, history: r } = t;
  if (e !== n) {
    if (e < n) {
      let t = r[e + 1];
      if (t?.transition) return t.transition.exit;
    } else {
      let t = r[e];
      if (t?.transition) return t.transition.enter;
    }
  }
}
function Jc(e, t) {
  let { current: n, previous: r, history: i } = t,
    a = r > n ? r : n;
  if (e < a) {
    let t = i[e + 1];
    if (t?.transition?.animation) return t.transition.animation;
  } else if (e !== a) {
    let t = i[e];
    if (t?.transition?.animation) return t.transition.animation;
  } else {
    let t = i[e];
    if (t?.transition.animation) return t.transition.animation;
  }
  return ax;
}
function Yc(e, t, n) {
  let { current: r, previous: i, history: a } = t;
  return !!((n && a.length > 1) || (e !== i && e !== r) || r === i);
}
function Xc(e, t) {
  let { current: n, previous: r } = t;
  return e > n && e > r ? !1 : e === n;
}
function Zc(e) {
  return p.Children.map(e.component, (t) => {
    if (!Ho(t) || !Vo(t) || !t.props) return t;
    let n = { style: t.props.style ?? {} },
      r = e?.transition?.position,
      i = !r || (r.left !== void 0 && r.right !== void 0),
      a = !r || (r.top !== void 0 && r.bottom !== void 0),
      o = `style` in t.props ? B(t.props.style) : !0;
    return (
      i && (`width` in t.props && (n.width = `100%`), o && (n.style.width = `100%`)),
      a && (`height` in t.props && (n.height = `100%`), o && (n.style.height = `100%`)),
      p.cloneElement(t, n)
    );
  });
}
function Qc(e, t) {
  if (e.goBackOnTapOutside !== !1) return t;
}
function $c(e, t) {
  let n = ve(),
    r = ce();
  return /* @__PURE__ */ O(ix, {
    ref: (e) => {
      t && (typeof t == `function` ? t(e) : (t.current = e));
    },
    ...e,
    resetProjection: n,
    skipLayoutAnimation: r,
    children: e.children,
  });
}
/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
function el(e) {
  return B(e) && cx in e;
}
function tl(e) {
  return B(e) || Ve(e);
}
function nl(e) {
  return !!e && lx in e && e[lx] === !0;
}
function rl(e) {
  try {
    switch (e.type) {
      case `string`:
      case `collectionreference`:
      case `color`:
      case `date`:
      case `link`:
      case `boxshadow`:
      case `padding`:
      case `borderradius`:
      case `gap`:
      case `dimension`:
        return R(e.defaultValue) ? e.defaultValue : void 0;
      case `sharedtype`: {
        if (!(`definition` in e) || !el(e.definition)) return;
        let { definition: t } = e;
        switch (t.kind) {
          case `enum`:
            return R(e.defaultValue) && t.options.includes(e.defaultValue)
              ? e.defaultValue
              : void 0;
          default:
            t.kind;
            return;
        }
      }
      case `boolean`:
        return He(e.defaultValue) ? e.defaultValue : void 0;
      case `enum`:
        return Ge(e.defaultValue)
          ? void 0
          : e.options.includes(e.defaultValue)
            ? e.defaultValue
            : void 0;
      case `fusednumber`:
      case `number`:
        return z(e.defaultValue) ? e.defaultValue : void 0;
      case `transition`:
        return B(e.defaultValue) ? e.defaultValue : void 0;
      case `border`:
        return B(e.defaultValue) ? e.defaultValue : void 0;
      case `font`:
      case `location`:
        return B(e.defaultValue) ? e.defaultValue : void 0;
      case `linkrelvalues`:
        return Ue(e.defaultValue) ? e.defaultValue : void 0;
      case `multicollectionreference`:
        return Ue(e.defaultValue) ? e.defaultValue : void 0;
      case `object`: {
        let t = B(e.defaultValue) ? e.defaultValue : {};
        return (B(e.controls) && il(t, e.controls), t);
      }
      case `array`:
        return Ue(e.defaultValue) ? e.defaultValue : void 0;
      case `motionvalue`:
      case `file`:
      case `image`:
      case `richtext`:
      case `pagescope`:
      case `eventhandler`:
      case `changehandler`:
      case `segmentedenum`:
      case `responsiveimage`:
      case `componentinstance`:
      case `slot`:
      case `ref`:
      case `scrollsectionref`:
      case `customcursor`:
      case `cursor`:
      case `trackingid`:
      case `vectorsetitem`:
        return;
      default:
        return;
    }
  } catch {
    return;
  }
}
function il(e, t) {
  for (let n in t) {
    let r = t[n];
    if (!r) continue;
    let i = e[n];
    if (!Ge(i) || nl(r)) continue;
    let a = rl(r);
    Ge(a) || (e[n] = a);
  }
}
function al(e) {
  if (B(e.defaultProps)) return e.defaultProps;
  let t = {};
  return ((e.defaultProps = t), t);
}
function ol(e, t) {
  tl(e) && il(al(e), t);
}
function sl(e, t) {
  Object.assign(e, { [ux]: t });
}
function cl(e, t, n) {
  (Object.assign(e, { propertyControls: t }), ll(t), ol(e, t), n !== void 0 && sl(e, n));
}
function ll(e) {
  for (let t of Object.values(e))
    t?.type === `sharedtype` &&
      `definition` in t &&
      el(t.definition) &&
      Object.isExtensible(t) &&
      Object.defineProperty(t, "options", { value: t.definition.options, configurable: !0 });
}
function ul(e) {
  return e.propertyControls;
}
function dl(e) {
  let t = [];
  if (e && e.length) {
    let n = e.map((e) => `drop-shadow(${e.x}px ${e.y}px ${e.blur}px ${e.color})`);
    t.push(...n);
  }
  return t;
}
function fl(e) {
  return e.map((e) => `${e.x}px ${e.y}px ${e.blur}px ${e.color}`).join(`, `);
}
function pl(e, t) {
  e.shadows && e.shadows.length !== 0 && (t.textShadow = fl(e.shadows));
}
function ml(e, t) {
  let n = [];
  (K(e.brightness) && n.push(`brightness(${e.brightness / 100})`),
    K(e.contrast) && n.push(`contrast(${e.contrast / 100})`),
    K(e.grayscale) && n.push(`grayscale(${e.grayscale / 100})`),
    K(e.hueRotate) && n.push(`hue-rotate(${e.hueRotate}deg)`),
    K(e.invert) && n.push(`invert(${e.invert / 100})`),
    K(e.saturate) && n.push(`saturate(${e.saturate / 100})`),
    K(e.sepia) && n.push(`sepia(${e.sepia / 100})`),
    K(e.blur) && n.push(`blur(${e.blur}px)`),
    e.dropShadows && n.push(...dl(e.dropShadows)),
    n.length !== 0 && (t.filter = t.WebkitFilter = n.join(` `)));
}
function hl(e, t) {
  K(e.backgroundBlur) &&
    (t.backdropFilter = t.WebkitBackdropFilter = `blur(${e.backgroundBlur}px)`);
}
function gl(e, t) {
  (hl(e, t), ml(e, t));
}
function _l(e, t) {
  let n,
    r = (...r) => {
      (Et.clearTimeout(n), (n = Et.setTimeout(e, t, ...r)));
    };
  return (
    (r.cancel = () => {
      Et.clearTimeout(n);
    }),
    r
  );
}
function vl({ ref: e, loadMore: t, rootMargin: n = `0px`, paginationInfo: r }) {
  let i = j(!1),
    a = p.useCallback(
      (e) => {
        e.isIntersecting ? ((i.current = !0), t()) : (i.current = !1);
      },
      [t]
    );
  (_(() => {
    (L.postRender(() => {
      L.render(() => {
        i.current && t();
      });
    }),
      r.currentPage);
  }, [r.currentPage, t]),
    Vb(e, a, { rootMargin: n, enabled: r.currentPage < r.totalPages }));
}
function yl(e) {
  return p.forwardRef(({ __paginationInfo: t, __loadMore: n, ...r }, i) => {
    let a = sc(i);
    return (
      vl({ rootMargin: `500px`, loadMore: n, ref: a, paginationInfo: t }),
      /* @__PURE__ */ O(e, { ...r, ref: a })
    );
  });
}
function bl(...e) {
  return e.filter(Boolean).join(` `);
}
function xl(e, t) {
  let n = {},
    r = {};
  for (let i in e) {
    let a = Sl(i);
    a && t.has(a) ? (n[a] = e[i]) : (r[i] = e[i]);
  }
  return [n, r];
}
function Sl(e) {
  if (e.startsWith(bx)) return e.substr(xx);
}
function Cl(e, t, n) {
  let r = u.map(e, (e) => (D(e) ? f(e, t) : e));
  return n ? r : /* @__PURE__ */ O(v, { children: r });
}
function wl(e) {
  let t = xo(() => Tl(e));
  return (t.useSetup(e), t.cloneAsElement);
}
function Tl(e) {
  let t = { forwardedRef: e, childRef: null, ref: null };
  t.ref = El(t);
  let n = (e, n) => {
      if (!t.forwardedRef && t.forwardedRef === e) {
        t.ref = n;
        return;
      }
      let r = !1;
      (t.childRef !== n && ((t.childRef = n), (r = !0)),
        t.forwardedRef !== e && ((t.forwardedRef = e), (r = !0)),
        r && (t.ref = El(t)));
    },
    r = !1;
  function i(i, a) {
    if (r)
      throw ReferenceError(
        `useCloneChildrenWithPropsAndRef: You should not call cloneChildrenWithPropsAndRef more than once during the render cycle.`
      );
    return (
      (r = !0),
      u.count(i) > 1 && e && ((t.forwardedRef = void 0), (t.ref = t.childRef)),
      u.map(i, (e) => {
        if (D(e)) {
          let r = `ref` in e ? e.ref : void 0;
          n(t.forwardedRef, r);
          let i = Ve(a) ? a(e.props) : a;
          return f(e, t.ref === r ? i : { ...i, ref: t.ref });
        }
        return e;
      })
    );
  }
  let a = function (e, t) {
    return /* @__PURE__ */ O(v, { children: i(e, t) });
  };
  return (
    (a.cloneAsArray = i),
    {
      useSetup: (e) => {
        ((r = !1), n(e, t.childRef));
      },
      cloneAsElement: a,
    }
  );
}
function El(e) {
  if (!e.forwardedRef) return e.childRef;
  let { forwardedRef: t, childRef: n } = e;
  return (e) => {
    (ic(n, e), ic(t, e));
  };
}
function Dl(e, t, n, r, i, a, o, s) {
  let c = p.Children.toArray(t),
    l = c[0];
  if (c.length !== 1 || !p.isValidElement(l))
    return (
      console.warn(`PropertyOverrides: expected exactly one React element for a child`, t),
      o(t, n)
    );
  let u = [],
    d = [];
  for (let [t] of Object.entries(r)) {
    if (t === i) continue;
    let n = e[t];
    if (!n || !jl(l.props, n)) {
      d.push(t);
      continue;
    }
    let r = Al([t], a);
    r.length && u.push({ variants: r, propOverrides: n });
  }
  if (u.length === 0) return o(l, n);
  let f = Al([i, ...d], a);
  f.length && u.unshift({ variants: f });
  let m = [];
  for (let { variants: e, propOverrides: t } of u) {
    if (s && !e.includes(s)) continue;
    let c = s ? `active-branch` : e.join(`+`),
      d = /* @__PURE__ */ O(
        Cx.Provider,
        {
          value: { primaryVariantId: i, variants: new Set(e) },
          children: o(l, t ? { ...n, ...t } : n),
        },
        c
      ),
      f = kl(e, a, r);
    (f.length
      ? (V(u.length > 1, `Must branch out when there are hiddenClassNames`),
        (d = /* @__PURE__ */ O(
          `div`,
          { className: `${wx} ${f.join(` `)}`, suppressHydrationWarning: !0, children: d },
          c
        )))
      : V(u.length === 1, `Cannot branch out when hiddenClassNames is empty`),
      m.push(d));
  }
  return (
    V(!s || m.length === 1, `Must render exactly one branch when activeVariantId is given`),
    s ? m : [...m, /* @__PURE__ */ O(`div`, { className: Tx }, `property-overrides-separator`)]
  );
}
function Ol(e) {
  return e.split(`-`)[2];
}
function kl(e, t, n) {
  let r = [];
  for (let [i, a] of Object.entries(n)) {
    let n = t && !t.has(i);
    e.includes(i) || n || r.push(`hidden-${Ol(a)}`);
  }
  return r;
}
function Al(e, t) {
  return t ? e.filter((e) => t.has(e)) : e;
}
function jl(e, t) {
  for (let n of Object.keys(t)) if (!fn(e[n], t[n], !0)) return !0;
  return !1;
}
function Ml(e, t, n) {
  return !n || !e ? t : { ...t, ...n[e] };
}
function Nl(e) {
  return p.forwardRef(({ optimized: t, ...n }, r) => {
    let i = p.useContext(Sx),
      a = p.useContext(Cx)?.variants,
      o = n[Nx];
    o && !rr() && jx.setAll(o, a, t ? n : null, i);
    let s = Fx(n);
    return /* @__PURE__ */ O(e, { ref: r, ...n, ...s });
  });
}
function Pl(e) {
  return R(e) || Array.isArray(e);
}
function Fl(e) {
  return e in Rx;
}
function Il(e, t) {
  let n = xo(() => ({ values: Lx(t ? e : void 0) }));
  return (
    p.useEffect(() => {
      if (!t)
        for (let e of Ix) {
          let t = Rx[e];
          Ge(t) || n.values[e].set(t);
        }
    }, [t, n]),
    n
  );
}
function Ll(
  {
    loopEffectEnabled: e,
    loopRepeatDelay: t,
    loopTransition: n,
    loopRepeatType: r,
    loop: i,
    loopPauseOffscreen: a,
  },
  o
) {
  let c = ae(),
    l = xo(Lx),
    u = j(!1),
    f = Hx(),
    p = j(null),
    m = w(async () => {
      if (!i) return;
      let e = n || void 0,
        t = u.current && r === `mirror`,
        a = t ? Rx : i,
        o = t ? i : Rx;
      return (
        (u.current = !u.current),
        (p.current = Promise.all(
          Ix.map((t) => {
            if (!(c && t !== `opacity`))
              return (
                l[t].jump(o[t] ?? Rx[t]),
                new Promise((n) => {
                  let r = { ...e, onComplete: () => n() },
                    i = a[t] ?? o[t];
                  typeof i == `number` && Me(l[t], i, r);
                })
              );
          })
        )),
        p.current
      );
    }, [i, r, n, c, l]),
    [h, g] = te(!1),
    v = j(!1),
    y = w(
      async function n() {
        e && v.current && (await m(), await f(t ?? 0), n());
      },
      [m, f, e, t]
    ),
    b = w(() => {
      v.current || ((v.current = !0), s(() => g(!0)), y());
    }, [y]),
    x = w(
      (e = !0) => {
        (Ix.forEach((e) => {
          l[e].stop();
        }),
          Ix.forEach((e) => {
            l[e].set(Rx[e]);
          }),
          (u.current = !1),
          e && ((v.current = !1), s(() => g(!1))));
      },
      [l]
    ),
    S = e && i,
    C = w(() => {
      document.hidden ? x(!1) : v.current && ((v.current = !1), b());
    }, [b, x]);
  (_(() => {
    if (S)
      return (
        document.addEventListener(`visibilitychange`, C),
        () => {
          document.removeEventListener(`visibilitychange`, C);
        }
      );
  }, [S, C]),
    _(() => {
      (S && a) || (S ? b() : x());
    }, [b, x, a, S]),
    _(() => () => x(), [x]));
  let T = j(!1),
    E = w(async () => {
      p.current && (await p.current, !T.current && x());
    }, [x]),
    D = w(
      (e) => {
        e.isIntersecting ? ((T.current = !0), b()) : ((T.current = !1), E());
      },
      [b, E]
    );
  Vb(o, D, { enabled: S && a });
  let O = h || !a;
  return d(() => ({ values: l, style: S && O ? zx : Bx }), [S, O, l]);
}
function Rl(e, t, n, r, i) {
  let a = n / 100 - 1;
  return (i ? (t - r) * a : 0) + -e * a;
}
function zl(e, t, n) {
  let { speed: r = 100, offset: i = 0, adjustPosition: a = !1, parallaxTransformEnabled: o } = e,
    s = p.useRef(null),
    c = ae(),
    u = p.useCallback(
      (e) => (s.current === null || r === 100 ? 0 : Rl(e, s.current, r, i, a)),
      [r, i, a]
    ),
    { scrollY: d } = ue(),
    f = F(d, u),
    m = fe(a && s.current === null ? `hidden` : n),
    h = fe(0),
    g = l(Bb);
  return (
    cc(
      t,
      (e) => {
        if (e === null || !o) return;
        let t = lc(g, `undefined`, e, null, (e) => {
          ((s.current = e.boundingClientRect.top),
            L.update(() => {
              (f.set(u(d.get())), a && m.set(n ?? `initial`));
            }),
            t());
        });
        return t;
      },
      [a, o]
    ),
    yn(() => {
      o && f.set(0);
    }),
    { values: { y: c || !o ? h : f }, style: o ? { ...zx, visibility: m } : Bx }
  );
}
function Bl(e) {
  return typeof e == `object` && !!e;
}
function Vl(e) {
  if (Bl(e)) return e?.transition;
}
function Hl(e, t, n, r, i, a) {
  let o = Vl(e);
  return Promise.all(
    Ix.map(
      (s) =>
        new Promise((c) => {
          if (n && s !== `opacity`) return c();
          let l = t.values[s];
          l.stop();
          let u = Bl(e) ? (e?.[s] ?? Rx[s]) : Rx[s];
          if ((xe(u) && (u = u.get()), !z(u))) return c();
          let d = le.get(r.current);
          d && d.setBaseTarget(s, u);
          let f;
          if (R(i) && !l?.hasAnimated && Et.MotionHandoffAnimation) {
            let e = Et.MotionHandoffAnimation(i, s, L);
            e && (f = e);
          } else R(i) && Et.MotionCancelOptimisedAnimation?.(i, s, L);
          a ? l.set(u) : Me(l, u, { ...o, velocity: 0, startTime: f, onComplete: () => c() });
        })
    )
  );
}
function Ul(
  { initial: e, animate: t, exit: n, presenceInitial: r, presenceAnimate: i, presenceExit: a },
  o,
  s,
  c,
  l
) {
  let u = r ?? e,
    f = i ?? t,
    p = a ?? n,
    [m, h] = ge(),
    g = j({ lastPresence: !1, lastAnimate: f, hasMounted: !1, running: !1 }),
    _ = xo(() => {
      let e = u ?? c;
      if (!B(e)) return { values: Lx() };
      let t = {};
      for (let n in e) {
        let r = B(e) ? e[n] : void 0;
        z(r) && (t[n] = r);
      }
      return { values: Lx(t) };
    });
  cc(
    o,
    (e) => {
      let { hasMounted: t } = g.current;
      if (t && f) return;
      let n = le.get(e);
      if (n) {
        Object.assign(g.current, { hasMounted: !0 });
        for (let e in _.values) {
          if (!Fl(e)) continue;
          let t = c?.[e];
          n.setBaseTarget(e, z(t) ? t : Rx[e]);
        }
      }
    },
    [f]
  );
  let v = ae();
  cc(o, (e) => {
    if (!s) {
      h?.();
      return;
    }
    if (e === null) return;
    if (m !== g.current.lastPresence) {
      (Object.assign(g.current, { lastPresence: m }),
        m
          ? u &&
            f &&
            (Object.assign(g.current, { running: !0 }),
            Hl(f, _, v, o, l).then(() => Object.assign(g.current, { running: !1 })))
          : p
            ? (Object.assign(g.current, { running: !0 }),
              Hl(p, _, v, o, l)
                .then(() => Object.assign(g.current, { running: !1 }))
                .then(() => h()))
            : h());
      return;
    }
    let { lastAnimate: t, running: n } = g.current;
    !fn(f, t) &&
      f &&
      (Object.assign(g.current, { lastAnimate: f }),
      Hl(f, _, v, o, l, !n).then(() => Object.assign(g.current, { running: !1 })));
  });
  let y = s && f;
  return d(() => ({ values: _.values, style: y ? zx : Bx }), [y, _]);
}
function Wl(e, t) {
  let n = 0,
    r = e;
  for (; r && r !== t && r instanceof HTMLElement; ) ((n += r.offsetTop), (r = r.offsetParent));
  return n;
}
function Gl(e, t = 0, n) {
  let r = [];
  for (let n = e.length - 1; n >= 0; n--) {
    let { ref: i, offset: a } = e[n] ?? {},
      o = i?.current;
    if (!o) continue;
    let s = Wl(o, document.documentElement) - Gx,
      c = s - (a ?? (parseFloat(getComputedStyle(o).scrollMarginTop) || 0)) - t,
      l = a === void 0 ? s - t : void 0;
    r.push({ index: n, top: c, unadjustedTop: l, height: o.clientHeight });
  }
  let i = [];
  for (let e of r.reverse()) {
    let { top: t } = e,
      n = i[i.length - 2] ?? 0;
    e.unadjustedTop !== void 0 &&
      Math.max(t - 1, 0) < n &&
      e.unadjustedTop - 1 >= n &&
      (t = e.unadjustedTop);
    let r = i.length - 1,
      a = i[r];
    (a !== void 0 && (i[r] = Math.min(a, Math.max(t - 1, 0))),
      i.push(Math.max(t, 0), Math.max(t + e.height, 0)));
  }
  if (n) for (let { index: e } of r.reverse()) n(e);
  return i;
}
function Kl(e, t = 0) {
  return e < t ? `up` : `down`;
}
function ql(e, t, n = {}) {
  let { direction: r, target: i } = e ?? {},
    { repeat: a = !0, enabled: o = !0 } = n,
    s = vn();
  p.useEffect(() => {
    if (!r || !o) return;
    let e,
      n = 0,
      s,
      c;
    return se((o, { y: l }) => {
      if ((!a && c === i) || l.current > l.scrollLength || l.current < 0) return;
      let u = Kl(l.current, e);
      e = l.current;
      let d = u !== s;
      if (((s = u), d)) n = l.current;
      else {
        if (Math.abs(l.current - n) < Kx) return;
        let e = u === r ? i : void 0;
        (e !== c && t(e), (c = e));
      }
    });
  }, [s, r, a, i, o, t]);
}
function Jl(e, t, n) {
  let r = Gl(e, t),
    i = [...Jx],
    a = r[0];
  if (!z(a)) return Yx;
  if ((a > 1 && (r.unshift(0, a - 1), i.unshift(`initial`, `initial`)), n)) {
    let e = r[r.length - 1];
    if (!z(e)) return Yx;
    (r.push(e + 1), i.push(`exit`));
  }
  return { inputRange: r, outputRange: i };
}
function Yl(e) {
  return {
    x: e?.x ?? Rx.x,
    y: e?.y ?? Rx.y,
    scale: e?.scale ?? Rx.scale,
    opacity: e?.opacity ?? Rx.opacity,
    transformPerspective: e?.transformPerspective ?? Rx.transformPerspective,
    rotate: e?.rotate ?? Rx.rotate,
    rotateX: e?.rotateX ?? Rx.rotateX,
    rotateY: e?.rotateY ?? Rx.rotateY,
    skewX: e?.skewX ?? Rx.skewX,
    skewY: e?.skewY ?? Rx.skewY,
    transition: e?.transition ?? void 0,
  };
}
function Xl({ opacity: e, targetOpacity: t, perspective: n, enter: r, exit: i, animate: a, ...o }) {
  return p.useMemo(
    () => ({
      initial: r ?? Yl({ ...o, opacity: e ?? t ?? 1, transformPerspective: n }),
      animate: a ?? Yl({ opacity: t }),
      exit: i ?? Yl(),
    }),
    [a, o, r, i, e, t, n]
  );
}
function Zl(e, t) {
  let n = ae(),
    r = Xl(e),
    i = e.styleAppearEffectEnabled,
    a = Il(i ? r.initial : r.animate, i),
    o = p.useRef({
      isPlaying: !1,
      scheduledAppearState: void 0,
      lastAppearState: !e.styleAppearEffectEnabled,
    }),
    s = vn(),
    c = p.useRef(),
    l = p.useCallback(async ({ transition: i, ...o }, s) => {
      let l = i ?? r.animate.transition ?? e.transition;
      await c.current;
      let u = le.get(t.current);
      c.current = Promise.all(
        Ix.map((e) => {
          s && a.values[e].set(r.initial[e] ?? Rx[e]);
          let t = o[e] ?? Rx[e];
          return (
            u && typeof t != `object` && u.setBaseTarget(e, t),
            new Promise((r) => {
              if (n && e !== `opacity`) (z(t) && a.values[e].set(t), r());
              else {
                let n = { restDelta: e === `scale` ? 0.001 : void 0, ...l, onComplete: () => r() };
                typeof t == `number` && Me(a.values[e], t, n);
              }
            })
          );
        })
      );
    }, []),
    u = e.animateOnce && o.current.lastAppearState === !0;
  dc(
    t,
    (e) => {
      let { isPlaying: t, lastAppearState: n } = o.current;
      t
        ? (o.current.scheduledAppearState = e)
        : ((o.current.scheduledAppearState = void 0),
          (o.current.lastAppearState = e),
          n !== e && l(e ? r.animate : r.exit, e));
    },
    {
      enabled: !e.targets && e.styleAppearEffectEnabled && !e.scrollDirection && !u,
      animateOnce: !!e.animateOnce,
      threshold: { y: e.threshold },
    }
  );
  let f = e.targets && i && !e.scrollDirection;
  return (
    p.useEffect(() => {
      if (!f) return;
      let t = { initial: !0 },
        n = `initial`;
      return se((i, { y: a }) => {
        let { targets: o } = e;
        if (!o || !o[0] || (o[0].ref && !o[0].ref.current)) return;
        let { inputRange: s, outputRange: c } = Jl(
          o,
          (e.threshold ?? 0) * a.containerLength,
          !!e.exit
        );
        if (s.length === 0 || s.length !== c.length) return;
        let u = De(a.current, s, c);
        if ((e.animateOnce && t[u]) || ((t[u] = !0), n === u)) return;
        n = u;
        let d = Py(r)[u];
        d && l(d);
      });
    }, [s, f]),
    ql(e.scrollDirection, (e) => void l(e ?? r.animate), { enabled: i, repeat: !e.animateOnce }),
    yn(() => {
      if (i && (e.targets || e.scrollDirection))
        for (let e of Ix) a.values[e].set(r.initial?.[e] ?? Rx[e]);
    }),
    d(() => ({ values: a.values, style: i ? zx : Bx }), [i, a])
  );
}
function Ql(e, t) {
  let n = p.useRef({});
  p.useEffect(() => {
    if (t !== void 0)
      for (let r of l_(e)) {
        let i = e[r],
          a,
          o;
        function s() {
          let e = n.current[r];
          (e && e.stop(),
            (n.current[r] = ke({
              keyframes: [i.get(), o],
              velocity: i.getVelocity(),
              ...t,
              restDelta: 0.001,
              onUpdate: a,
            })));
        }
        i.attach((e, t) => ((o = e), (a = t), L.postRender(s), i.get()));
      }
  }, [JSON.stringify(t)]);
}
function $l(e, t) {
  let n = Qx();
  return {
    inputRange: Gl(e, t, (t) => {
      let r = e[t - 1]?.target,
        i = e[t]?.target;
      for (let e of Ix) n[e]?.unshift(r?.[e] ?? 0, i?.[e] ?? 0);
    }),
    effectKeyOutputRange: n,
  };
}
function eu(e) {
  let t = Qx();
  for (let { target: n } of e) for (let e of Ix) t[e]?.push(n[e]);
  return t;
}
function tu(
  {
    transformTrigger: e,
    styleTransformEffectEnabled: t,
    transformTargets: n,
    spring: r,
    transformViewportThreshold: i = 0,
  },
  a
) {
  let o = ae(),
    s = Il(Zx(n, o), t),
    c = !t || !n,
    l = e === `onScrollTarget`,
    u = vn();
  return (
    T(() => {
      if (!c && l)
        return se((e, { y: t }) => {
          if (!n[0] || (n[0].ref && !n[0].ref.current)) return;
          let { inputRange: r, effectKeyOutputRange: a } = $l(n, i * t.containerLength);
          if (r.length !== 0)
            for (let e of Ix)
              (o && e !== `opacity`) ||
                (r.length === a[e].length &&
                  a[e][0] !== void 0 &&
                  s.values[e].set(De(t.current, r, a[e])));
        });
    }, [o, l, i, n, c, s]),
    cc(
      a,
      (t) => {
        if (c || l || t === null) return;
        let r = eu(n);
        return se(
          (e, { y: t }) => {
            for (let e of Ix)
              (o && e !== `opacity`) ||
                ($x.length === r[e].length &&
                  r[e][0] !== void 0 &&
                  s.values[e].set(De(t.progress, $x, r[e])));
          },
          e === `onInView` ? { target: t ?? void 0, offset: [`start end`, `end end`] } : void 0
        );
      },
      [u, o, e, l, n, c]
    ),
    Ql(s.values, r),
    yn(() => {
      if (c) return;
      let e = Zx(n, o);
      for (let t of Ix) s.values[t].set(e?.[t] ?? Rx[t]);
    }),
    p.useMemo(() => ({ values: s.values, style: t ? zx : Bx }), [t, s])
  );
}
function nu(e, t, n) {
  return (!(e in n) && t in n) || n[e] === !0;
}
function ru(e) {
  let t = {
    parallax: {},
    styleAppear: {},
    styleTransform: {},
    presence: { animate: e.animate, initial: e.initial, exit: e.exit },
    loop: {},
    forwardedProps: {},
    targetOpacityValue: e.__targetOpacity,
    withPerspective: e.__perspectiveFX,
    inSmartComponent: e.__smartComponentFX,
  };
  for (let n in e) {
    if (n === `__targetOpacity` || n === `__perspectiveFX` || n === `__smartComponentFX`) continue;
    let r = Sl(n);
    if (r) {
      for (let i of tS)
        if (eS[i]?.has(r)) {
          t[i][r] = Py(e)[n];
          break;
        }
    } else t.forwardedProps[n] = Py(e)[n];
  }
  return (
    (t.parallax.parallaxTransformEnabled = nu(`parallaxTransformEnabled`, `speed`, t.parallax)),
    (t.styleAppear.styleAppearEffectEnabled = nu(
      `styleAppearEffectEnabled`,
      `animateOnce`,
      t.styleAppear
    )),
    t
  );
}
function iu(e) {
  return B(e) && iS in e;
}
function au(e, t) {
  if (!e || !B(e)) return t;
  for (let n in e) {
    let r = e[n];
    xe(r) && Fl(n) && z(r.get()) && t[n].push(r);
  }
}
function ou(e) {
  return R(e) || Array.isArray(e);
}
function su({ componentIdentifier: e, children: t }) {
  return t(l(oS)[e] ?? {});
}
function cu() {
  return p.useContext(sS);
}
function lu(e) {
  let t = ws(e),
    { layoutIdKey: n, duplicatedFrom: r, ...i } = e;
  return { layoutId: t, ...i };
}
function uu(e) {
  return (
    e instanceof Error &&
    (e.message.includes(`A component suspended while responding to synchronous input.`) ||
      e.message.includes(`Minified React error #426`))
  );
}
function du() {
  if (h === void 0 || pS)
    return /* @__PURE__ */ O(`div`, {
      hidden: !0,
      dangerouslySetInnerHTML: { __html: `<!-- SuspenseThatPreservesDOM fallback rendered -->` },
    });
  throw hS;
}
function fu({ children: e }) {
  return l(_S) ? e : /* @__PURE__ */ O(S, { fallback: gS, children: e });
}
function pu() {
  return /* @__PURE__ */ O(`div`, {
    hidden: !0,
    dangerouslySetInnerHTML: { __html: `<!-- Code boundary fallback rendered -->` },
  });
}
function mu(e, t) {
  if (!yt || Math.random() > 0.01) return;
  let n = e instanceof Error && typeof e.stack == `string` ? e.stack : null,
    r = t?.componentStack;
  Mn(`published_site_load_recoverable_error`, {
    message: String(e),
    stack: n,
    componentStack: n ? void 0 : r,
  });
}
function hu(...e) {
  console.error(...e);
}
function gu() {
  return U.current() !== U.canvas;
}
function _u({ getErrorMessage: e, fallback: t, children: n }) {
  return gu()
    ? /* @__PURE__ */ O(vu, {
        fallback: t,
        children: /* @__PURE__ */ O(yS, { fallback: t, getErrorMessage: e, children: n }),
      })
    : n;
}
function vu({ children: e, fallback: t = vS }) {
  return h === void 0
    ? /* @__PURE__ */ O(S, { fallback: t, children: e })
    : /* @__PURE__ */ O(fu, { children: e });
}
function yu() {
  return /* @__PURE__ */ O(`div`, {
    style: {
      padding: `12px 16px`,
      borderWidth: 1,
      borderRadius: 6,
      borderStyle: `solid`,
      borderColor: `rgba(149, 149, 149, 0.15)`,
      backgroundColor: `rgba(149, 149, 149, 0.1)`,
      fontSize: 12,
      color: `#a5a5a5`,
    },
    children: `Code component disabled`,
  });
}
function bu() {
  return p.useContext(xS);
}
function xu() {
  let e = bu();
  return p.useMemo(() => {
    if (!e) return;
    let t = e;
    for (; t.parent && t.parent.level > 0; ) t = t.parent;
    return t;
  }, [e]);
}
function Su({ children: e, scopeId: t, nodeId: n }) {
  let r = bu(),
    i = p.useMemo(
      () => ({ level: (r?.level ?? 0) + 1, scopeId: t, nodeId: n, parent: r }),
      [t, n, r]
    );
  return /* @__PURE__ */ O(xS.Provider, { value: i, children: e });
}
function Cu(e, t) {
  return `${SS}${e}:${t}`;
}
function wu(e, t) {
  return Eu(`component`, e, t);
}
function Tu(e, t) {
  return Eu(`override`, e, t);
}
function Eu(e, t, n) {
  return `A code ${e} crashed while rendering due to the error above. To find and fix it, open the project in the editor → open Quick Actions (press Cmd+K or Ctrl+K) → paste this: ${Cu(t, n)} → click “Show Layer”.`;
}
function Du(e, t, n, r, i, a) {
  let o = ku(e, t, n, a);
  return (o && !i && r) || (o && i);
}
function Ou(e, t, n, r) {
  return ku(e, t, n, r);
}
function ku(e, t, n, r) {
  return !!(Ge(n) || (n === 1 && r && e === t));
}
function Au(e, t, n, r, i, a) {
  let o = bu();
  if (Ge(t) || Ge(n)) return /* @__PURE__ */ O(bS, { children: e });
  let { disableCustomCode: s } = dS();
  return s && r
    ? /* @__PURE__ */ O(yu, {})
    : (Du(t, o?.scopeId, o?.level, r ?? !1, i ?? !1, a ?? !1) &&
        (e = /* @__PURE__ */ O(_u, {
          getErrorMessage: wu.bind(null, t, n),
          fallback: null,
          children: e,
        })),
      i && (e = /* @__PURE__ */ O(Su, { scopeId: t, nodeId: n, children: e })),
      e);
}
function ju() {
  if (TS !== void 0 || h === void 0) return;
  let e = Et.matchMedia(`(any-hover: hover)`);
  ((TS = e.matches),
    e.addEventListener(`change`, function (e) {
      let t = e.matches;
      if (t !== TS) {
        TS = t;
        for (let e of ES) e();
      }
    }));
}
function Mu() {
  return (ju(), Nu());
}
function Nu() {
  return TS ?? !1;
}
function Pu(e) {
  return (
    ES.add(e),
    ju(),
    () => {
      ES.delete(e);
    }
  );
}
function Fu(e = !1) {
  let [t, n] = te(e);
  return (
    Dv(function () {
      function e(e = !0) {
        let t = Nu();
        e ? s(() => n(t)) : n(t);
      }
      let t = Pu(e);
      return (e(!1), t);
    }, []),
    t
  );
}
function Iu(e, t, n) {
  let r = {};
  for (let [, i] of e)
    for (let e of i) {
      let i = r[e] ?? t[e] ?? n[e];
      i && (r[e] = i);
    }
  return r;
}
function Lu(e) {
  return !(!e || e.placement || e.alignment);
}
function Ru(e) {
  switch (e) {
    case `start`:
      return `0%`;
    case `center`:
      return `-50%`;
    case `end`:
      return `-100%`;
    default:
      H(e);
  }
}
function zu(e, t = `center`) {
  switch (e) {
    case `top`:
      return `${Ru(t)}, -100%`;
    case `right`:
      return `0%, ${Ru(t)}`;
    case `bottom`:
      return `${Ru(t)}, 0%`;
    case `left`:
      return `-100%, ${Ru(t)}`;
    default:
      return `-50%, -50%`;
  }
}
function Bu(e, t) {
  let n = document.elementFromPoint(e, t);
  for (; n; ) {
    if (n === document.body) return;
    let e = n.getAttribute(`data-framer-cursor`);
    if (e) return e;
    n = Vu(n);
  }
}
function Vu(e) {
  let t = e.getAttribute(NS),
    n = t ? document.getElementById(t) : null;
  return n ? (e.hasAttribute(`data-framer-lightbox-portal`) ? n : Vu(n)) : e.parentElement;
}
function Hu(e) {
  let { registerCursors: t } = l(DS),
    n = xo(() => e),
    r = a();
  T(() => t(n, r), [t, n, r]);
}
function Uu(e) {
  return !!(e && typeof e == `object` && IS in e);
}
function Wu(e) {
  return `${e.scopeId}:${e.nodeId}:${e.furthestExternalComponent?.scopeId}:${e.furthestExternalComponent?.nodeId}`;
}
function Gu() {
  return U.current() === U.canvas;
}
function Ku(e) {
  return e !== void 0 && !!(e.startsWith(`#`) || e.startsWith(`/`) || e.startsWith(`.`));
}
function qu(e) {
  return e.startsWith(`/_framer/`);
}
function Ju(e, t) {
  try {
    return !!new URL(e).protocol;
  } catch {}
  return t;
}
function Yu(e, t, n, r) {
  if (R(e)) {
    let i = Ku(e);
    if (!t.routes || !t.getRoute || !n || !i || qu(e)) return;
    let [a] = e.split(`#`, 2);
    if (a === void 0) return;
    let [o] = a.split(`?`, 2);
    if (o === void 0) return;
    try {
      let { routeId: e } = ca(t.routes, o, o === ``, r);
      return t.getRoute(e);
    } catch {
      return;
    }
  }
  let { webPageId: i } = e;
  return t.getRoute?.(i);
}
function Xu(e) {
  return R(e) && e.startsWith(`data:${US}`);
}
function Zu(e) {
  if (Xu(e))
    try {
      let t = new URL(e),
        n = t.pathname.substring(17),
        r = t.searchParams,
        i = r.has(zS) ? r.get(zS) : void 0,
        a,
        o = r.get(BS),
        s = r.get(VS),
        c = r.get(HS);
      return (
        o &&
          s &&
          c &&
          (a = {
            collection: o,
            collectionItemId: s,
            pathVariables: Object.fromEntries(new URLSearchParams(c).entries()),
          }),
        { target: n === `none` ? null : n, element: i === `none` ? void 0 : i, collectionItem: a }
      );
    } catch {
      return;
    }
}
function Qu(e, t, n) {
  let r = t.getAttribute(`data-framer-page-link-target`),
    i,
    a;
  if (r) {
    i = t.getAttribute(`data-framer-page-link-element`) ?? void 0;
    let e = t.getAttribute(`data-framer-page-link-path-variables`);
    e && (a = Object.fromEntries(new URLSearchParams(e).entries()));
  } else {
    let e = t.getAttribute(`href`);
    if (!e) return !1;
    let n = Zu(e);
    if (!n?.target) return !1;
    ((r = n.target), (i = n.element ?? void 0), (a = n.collectionItem?.pathVariables));
  }
  let o = i ? t.dataset.framerSmoothScroll !== void 0 : void 0;
  return (e(r, i, Object.assign({}, n, a), o), !0);
}
function $u(e) {
  if (!Xu(e)) return e;
  let t = Zu(e);
  if (!t) return;
  let { target: n, element: r, collectionItem: i } = t;
  if (n) return { webPageId: n, hash: r ?? void 0, pathVariables: ed(i) };
}
function ed(e) {
  if (!e) return;
  let t = {};
  for (let n in e.pathVariables) {
    let r = e.pathVariables[n];
    r && (t[n] = r);
  }
  return t;
}
function td(e, t, n, r, i, a, o) {
  let s = l(WS),
    c = xu(),
    f = d(() => ({ scopeId: t, nodeId: n, furthestExternalComponent: c }), [t, n, c]),
    p = hn(),
    m = _n(),
    { locales: h } = Tr(),
    g = d(() => {
      let e = Uu(r) ? r : $u(r);
      if (e) return Yu(e, p, m, h);
    }, [m, r, p, h]),
    _ = !!(!Gu() && s?.nodeId && f.nodeId),
    v = w(
      (e) => {
        let { href: t, rel: n, target: r, navigate: o } = i;
        if (!t) return;
        let s = () => void a?.(t);
        e ? (s(), id(t, ``, `_blank`)) : g ? o?.(s) : (s(), id(t, n, r));
      },
      [i, g, a]
    ),
    b = w(
      (e) => {
        i.href && (e.preventDefault(), e.stopPropagation(), v(lr(e)));
      },
      [i, v]
    ),
    x = w(
      (e) => {
        i.href && e.button === 1 && (e.preventDefault(), e.stopPropagation(), v(!0));
      },
      [i, v]
    ),
    S = w(
      (e) => {
        i.href &&
          e.key === `Enter` &&
          (e.preventDefault(), e.stopPropagation(), !e.repeat && v(!1));
      },
      [i, v]
    );
  cc(
    o,
    (e) => {
      e !== null && _ && (e.dataset.hydrated = `true`);
    },
    [_]
  );
  let C = e;
  return (
    _ &&
      (u.forEach(e, (e) => {
        rd(e) &&
          (V(
            nd(s),
            "outerLink must have nodeId defined at this point; this was verified with `shouldReplaceLink` above"
          ),
          V(
            nd(f),
            "innerLink must have nodeId defined at this point; this was verified with `shouldReplaceLink` above"
          ),
          RS.collectNestedLink(s, f));
      }),
      (C = u.map(e, (e) => {
        if (!rd(e)) return e;
        let t = ad(e.type),
          { children: n, ...r } = e.props,
          i = {
            ...r,
            "data-nested-link": !0,
            role: `link`,
            tabIndex: 0,
            onClick: b,
            onAuxClick: x,
            onKeyDown: S,
            as: r.as && ad(r.as),
          },
          a = `ref` in e ? e.ref : void 0;
        return y(t, { ...i, ref: a }, n);
      }))),
    /* @__PURE__ */ O(WS.Provider, { value: f, children: C })
  );
}
function nd(e) {
  return !Ge(e?.nodeId);
}
function rd(e) {
  return D(e) && (ad(e.type) !== e.type || ad(e.props.as) !== e.props.as);
}
function id(e, t, n) {
  let r = document.createElement(`a`);
  ((r.href = e),
    t && (r.rel = t),
    n && (r.target = n),
    document.body.appendChild(r),
    r.click(),
    r.remove());
}
function ad(e) {
  return e === `a` ? `span` : ze(e) && Ee(e) === `a` ? N.span : e;
}
function od(e) {
  qS = e;
}
function sd() {
  return qS;
}
function cd(e, t) {
  return e instanceof HTMLAnchorElement
    ? e
    : e instanceof Element
      ? e === t
        ? null
        : cd(e.parentElement, t)
      : null;
}
function ld({ children: e }) {
  return /* @__PURE__ */ O(fu, { children: e });
}
function ud(e) {
  return k(function (t, n) {
    return /* @__PURE__ */ O(ld, { children: /* @__PURE__ */ O(e, { ...t, ref: n }) });
  });
}
function dd(e, t, n, r, i, a) {
  let { webPageId: o, hash: s, pathVariables: c, hashVariables: l } = n;
  return pd(e, t, o, s, a, c, l, i, r);
}
function fd(e, t, n, r) {
  if (e.routes && e.getRoute && Ku(t) && !qu(t))
    try {
      let [i, a] = t.split(`#`, 2);
      V(i !== void 0, `A href must have a defined pathname.`);
      let [o] = i.split(`?`, 2);
      V(o !== void 0, `A href must have a defined pathname.`);
      let s = o === ``,
        { routeId: c, pathVariables: l, localeId: u } = ca(e.routes, o, s, r),
        d = e.getRoute(c);
      if (d)
        return {
          routeId: c,
          route: d,
          href: t,
          elementId: a,
          pathVariables: Object.assign({}, n, l),
          locale: u ? r?.find(({ id: e }) => e === u) : void 0,
        };
    } catch {}
}
function pd(e, t, n, r, i, a, o, s, c) {
  let l = { ...i, ...a, ...s?.path },
    u = { ...i, ...o, ...s?.hash },
    d = e.getRoute?.(n),
    f = zi(d, {
      currentRoutePath: t?.path,
      currentRoutePathLocalized: t?.pathLocalized,
      currentPathVariables: t?.pathVariables,
      hash: r,
      pathVariables: l,
      hashVariables: u,
      preserveQueryParams: e.preserveQueryParams,
      siteCanonicalURL: e.siteCanonicalURL,
      localeId: c?.id,
    });
  return {
    routeId: n,
    route: d,
    href: f,
    elementId: f.split(`#`, 2)[1],
    pathVariables: l,
    locale: c ?? void 0,
  };
}
function md() {
  let e = l(YS),
    t = _n()?.pathVariables;
  return e || t;
}
function hd(e, { webPageId: t, hash: n, pathVariables: r }, i) {
  if (t !== e.id || n) return !1;
  if (e.path && e.pathVariables) {
    let t = Object.assign({}, i, r);
    for (let [, n] of e.path.matchAll(JS)) if (!n || e.pathVariables[n] !== t[n]) return !1;
  }
  return !0;
}
function gd() {
  return !!_a(`ss-only-routes`);
}
function _d(e) {
  if (h === void 0) return;
  let t = h.location.href,
    n;
  try {
    n = new URL(e, t);
  } catch {
    return;
  }
  return ((n.hash = ``), n);
}
function vd(e) {
  return ga(`rewrite`, e)?.description === `external`;
}
function yd() {
  if (!dS().checkServerSideRouter) return !1;
  if ($S === void 0) {
    let e = gd();
    ((eC = !e && tr() && ir() < 16.4), ($S = e || eC));
  }
  return $S;
}
function bd(e, t) {
  if (e.type === `opaqueredirect` || !e.ok) return { decision: `server` };
  let n = e.headers.get(`Framer-Location`);
  if (n)
    try {
      return { decision: `server`, redirectUrl: new URL(n, t).href };
    } catch {
      return { decision: `server` };
    }
  let r = e.headers.get(`Framer-Site-Id`);
  return r === null
    ? { decision: vd(e.headers.get(`server-timing`)) ? `server` : `client` }
    : { decision: r === sd() ? `client` : `server` };
}
async function xd(e) {
  let t = await fetch(e, {
    method: `HEAD`,
    redirect: `manual`,
    credentials: `same-origin`,
    headers: { "Framer-Navigation": `true` },
  });
  if (
    (eC &&
      t.type !== `opaqueredirect` &&
      t.status !== 0 &&
      t.ok &&
      !t.headers.has(`Framer-Location`) &&
      ((eC = !1), ga(`ss-only-routes`, t.headers.get(`server-timing`)) || ($S = !1)),
    t.status >= 500)
  )
    throw Error(`Transient response status ${t.status}`);
  return bd(t, e);
}
function Sd(e, t) {
  XS.has(e) && XS.set(e, t);
}
async function Cd(e) {
  await Jn(ZS);
  try {
    Sd(e, await xd(e));
  } catch {
    XS.delete(e);
  }
}
async function wd(e) {
  try {
    let t = await xd(e);
    return (Sd(e, t), t);
  } catch {
    return (Cd(e), { decision: `server` });
  }
}
function Td(e) {
  if (!yd()) return;
  let t = _d(e);
  if (!t || t.origin !== h.location.origin) return;
  let n = t.href;
  XS.has(n) || XS.set(n, wd(n));
}
function Ed(e) {
  let t = _d(e);
  if (!t) return;
  let n = XS.get(t.href);
  return n && !Ze(n) ? n : void 0;
}
async function Dd(e) {
  let t = _d(e);
  if (!t) return;
  let n = XS.get(t.href);
  if (n) return Ze(n) ? Promise.race([n, Jn(QS).then(() => void 0)]) : n;
}
function Od() {
  let e = n.connection || n.mozConnection || n.webkitConnection || {},
    t = n.deviceMemory && n.deviceMemory < rC,
    r,
    i,
    a;
  function o() {
    ((r = e.effectiveType || ``),
      (i = e.saveData || r.includes(`2g`)),
      (a = r === `3g` || t ? iC : aC));
  }
  (e.addEventListener?.(`change`, o), o());
  let s = new IntersectionObserver(u, { threshold: nC }),
    c = 0;
  async function l(e, t) {
    if (i) return;
    Td(e.navigationUrl);
    let { id: n, preload: r } = e,
      o = cC.get(n);
    if (!o?.size || sC.has(n)) return;
    if (c >= a) {
      setTimeout(() => l(e, t), tC);
      return;
    }
    (++c, sC.add(n));
    let u = r()?.catch(() => {});
    (s.unobserve(t), oC.delete(t));
    for (let e of o) (s.unobserve(e), oC.delete(e));
    (o.clear(), cC.delete(n), await u, --c);
  }
  function u(e) {
    for (let t of e) {
      let e = t.target,
        n = oC.get(e);
      if (!n || sC.has(n.id)) {
        (s.unobserve(e), oC.delete(e));
        continue;
      }
      let r = n.id,
        i = cC.get(r),
        a = cC.get(r)?.size ?? 0;
      t.isIntersecting
        ? (i ? i.add(e) : cC.set(r, /* @__PURE__ */ new Set([e])), setTimeout(() => l(n, e), tC))
        : (i && i.delete(e), a <= 1 && cC.delete(r));
    }
  }
  return (e, t, n, r) => {
    if (!sC.has(n))
      return (
        oC.set(e, { id: n, preload: t, navigationUrl: r }),
        s.observe(e),
        () => {
          (oC.delete(e), s.unobserve(e));
        }
      );
  };
}
function kd(e, t) {
  let n = Ku(e),
    r = {
      href: e === `` || Ju(e, n) ? e : `https://${e}`,
      target: Ad(t?.openInNewTab, n),
      rel: n ? void 0 : t?.rel,
    };
  return (
    t?.preserveParams && ((r.href = _r(r.href ?? e)), (r[`data-framer-preserve-params`] = !0)),
    t?.trackLinkClick &&
      (r.onClick = () => {
        t.trackLinkClick(e);
      }),
    r
  );
}
function Ad(e, t) {
  return e === void 0 ? (t ? void 0 : `_blank`) : e ? `_blank` : void 0;
}
function jd(e, t) {
  console.warn(
    $e(`Failed to resolve slug: ${e instanceof Error ? e.message : (t ?? `Unknown error`)}`)
  );
}
function Md(e, t, n) {
  try {
    let r = t?.get(e.collectionId);
    if (!r)
      return jd(void 0, `Couldn't find collection utils for collection id: "${e.collectionId}"`);
    let i = r.getSlugByRecordId(e.collectionItemId, n ?? void 0);
    return Ze(i) ? i.catch(jd) : i;
  } catch (e) {
    jd(e);
  }
}
async function Nd(e, t, n, r) {
  async function i(e) {
    if (!e) return {};
    let t = {};
    for (let i in e) {
      let a = e[i];
      V(a, `unresolvedSlug should be defined`);
      let o = Md(a, r, n),
        s = Ze(o) ? await o : o;
      s && (t[i] = s);
    }
    return t;
  }
  let [a, o] = await Promise.allSettled([i(e), i(t)]);
  return {
    path: a.status === `fulfilled` ? a.value : void 0,
    hash: o.status === `fulfilled` ? o.value : void 0,
  };
}
function Pd(e, t, n, r, i = []) {
  function a(e) {
    if (!e) return;
    let t = {};
    for (let a in e) {
      let o = e[a];
      if (!o) continue;
      let s = Md(o, r, n);
      Ze(s) ? i.push(s) : s && (t[a] = s);
    }
    return t;
  }
  let o = { path: a(e), hash: a(t) };
  return i.length > 0 ? Promise.allSettled(i) : o;
}
function Fd() {
  let e = Gn();
  return w((t, n, r, i = []) => Pd(t, n, r, e, i), [e]);
}
function Id({ nodeId: e, clickTrackingId: t, router: n, href: r, activeLocale: i }) {
  let a = Gn();
  return w(
    async (o) => {
      if (!n.pageviewEventData?.current) return;
      let s =
          n.pageviewEventData.current instanceof Promise
            ? await n.pageviewEventData.current
            : n.pageviewEventData.current,
        c = Uu(r) ? r : $u(r);
      if (!Uu(c))
        return Mn(
          `published_site_click`,
          {
            ...s,
            href: o ? Ld(o) : null,
            nodeId: e ?? null,
            trackingId: t || null,
            targetRoutePath: null,
            targetWebPageId: null,
            targetCollectionItemId: null,
          },
          `eager`
        );
      let l = c.webPageId,
        u = n?.getRoute?.(l),
        d = u?.path ?? null,
        f = null;
      if (u?.collectionId && c.pathVariables) {
        let e = a?.get(u.collectionId),
          [t] = Object.values(c.pathVariables);
        if (e && R(t)) {
          let n = e.getRecordIdBySlug(t, i || void 0);
          f = (Ze(n) ? await n : n) ?? null;
        }
      }
      return Mn(
        `published_site_click`,
        {
          ...s,
          href: o ? Ld(o) : null,
          nodeId: e ?? null,
          trackingId: t ?? null,
          targetRoutePath: d,
          targetWebPageId: l,
          targetCollectionItemId: f,
        },
        `eager`
      );
    },
    [e, t, n, r, i, a]
  );
}
function Ld(e) {
  try {
    let t = new URL(e, Et.document.baseURI);
    return t.origin === Et.location.origin ? t.pathname + t.search + t.hash : t.href;
  } catch {
    return e;
  }
}
function Rd(e, t, n, r, i, a, o) {
  (n(), e.navigate?.(t, r, i, a, o));
}
function zd(e, t, n) {
  return async (r) => {
    let i = lr(r),
      a = cd(r.target),
      o = !a || a.getAttribute(`target`) === `_blank`,
      s = !i && !o,
      c = () => void t(e);
    s
      ? (r.preventDefault(), n(c))
      : (await tv({
          priority: `user-blocking`,
          ensureContinueBeforeUnload: !0,
          continueAfter: `paint`,
        }),
        c());
  };
}
function Bd(e, t, n) {
  return async (r) => {
    let i = await Vd(t);
    i.decision === `client` ? n(r) : Hd(t ?? e, r, i.redirectUrl);
  };
}
async function Vd(e) {
  return !e || !yd()
    ? { decision: `client` }
    : Ed(e) || (Td(e), (await Dd(e)) ?? { decision: `server` });
}
async function Hd(e, t, n) {
  (await tv({ priority: `user-blocking`, ensureContinueBeforeUnload: !0, continueAfter: `paint` }),
    t?.(),
    h.location.assign(Ud(e, n)));
}
function Ud(e, t) {
  if (!t) return e;
  try {
    let n = new URL(e, h.location.href),
      r = new URL(t);
    return (n.hash && !r.hash && (r.hash = n.hash), r.href);
  } catch {
    return t;
  }
}
function Wd(e) {
  let t = Ii(e);
  if (t && h.location.pathname === t) {
    let e = new URL(h.location.href);
    return ((e.pathname = `${t}/`), e.href);
  }
  return h.location.href;
}
function Gd(e, t, n) {
  if (t || h === void 0) return;
  let r = Wd(n),
    i;
  try {
    i = new URL(e, r);
  } catch {
    return;
  }
  let a = new URL(r);
  if (i.origin === a.origin && (i.pathname !== a.pathname || i.search !== a.search)) return i.href;
}
function Kd(e, t, n, r, i, a, o, s) {
  if (!n) return kd(e, r);
  let c = fd(t, e, s, o);
  if (!c) return kd(e, r);
  let { routeId: l, route: u, elementId: d, pathVariables: f, locale: p } = c;
  if (!u) return kd(e, r);
  let m = zi(u, {
      currentRoutePath: n.path,
      currentRoutePathLocalized: n.pathLocalized,
      currentPathVariables: n.pathVariables,
      hash: d,
      pathVariables: f,
      preserveQueryParams: t.preserveQueryParams && !bt,
      siteCanonicalURL: t.siteCanonicalURL,
      localeId: a,
    }),
    h = Ad(r.openInNewTab, !0),
    g = h === `_blank`,
    _ = Gd(m, g, t.siteCanonicalURL),
    v = { pathVariables: f, locale: p },
    y = Bd(m, _, (e) =>
      Rd(
        t,
        l,
        () =>
          i(l, v, { priority: `user-blocking`, yieldBeforePreload: !1, shouldLoadRouteData: !g }),
        d,
        f,
        r.smoothScroll,
        e
      )
    );
  return {
    href: m,
    target: h,
    onClick: zd(m, r.trackLinkClick, y),
    navigate: y,
    "data-framer-page-link-current":
      (n && hd(n, { webPageId: l, hash: d, pathVariables: f }, s)) || void 0,
    preload: () =>
      i(l, v, { priority: `background`, yieldBeforePreload: !0, shouldLoadRouteData: !g }),
    _routeId: l,
    _pathVariables: f,
    _locale: p,
    _navigationUrl: _,
  };
}
function qd(e, t, n) {
  let r = Yd(e.style, t.style),
    i = { ...e, ...t, ...(r && { style: r }), ref: n },
    { onTap: a, onClick: o } = t;
  if (!a && !o) return i;
  let { onClick: s, onTap: c } = e;
  return {
    ...i,
    onClick:
      o || s
        ? (e) => {
            (Ve(s) && s?.(e), o?.(e));
          }
        : void 0,
    onTap:
      a || c
        ? (e, t) => {
            (Ve(c) && c?.(e, t), !Jd(e.target, n.current) && a?.(e, t));
          }
        : void 0,
  };
}
function Jd(e, t) {
  if (!(e instanceof Element)) return !1;
  let n = e.closest(`[data-nested-link][href]`);
  return !!(n && n !== t && t?.contains(n));
}
function Yd(e, t) {
  let n = B(e) ? e : void 0,
    r = n && !We(n),
    i = t && !We(t);
  if (r || i) return { ...n, ...t };
}
function Xd(e, t, n) {
  if (!t) return e;
  let { onClick: r, ...i } = e;
  return r ? (n ? { ...i, onTap: r, onClick: Zd } : { ...i, onTap: r }) : e;
}
function Zd(e) {
  let t = cd(e.target);
  t && t.getAttribute(`target`) !== `_blank` && e.preventDefault();
}
function Qd(e, t, n, r, i, a) {
  let o = Uu(e) ? e : $u(e);
  if (!Uu(o)) return R(e) ? kd(e).href : void 0;
  if (!t.getRoute || !t.currentRouteId) return;
  let s = t.getRoute(t.currentRouteId),
    {
      webPageId: c,
      hash: l,
      pathVariables: u,
      hashVariables: d,
      unresolvedHashSlugs: f,
      unresolvedPathSlugs: p,
    } = o,
    m = t.getRoute(c),
    h = p || f ? a?.(p, f) : void 0;
  if (Ze(h)) return;
  let g = Object.assign({}, t.currentPathVariables, n, u, h?.path),
    _ = Object.assign({}, t.currentPathVariables, n, d, h?.hash);
  return zi(m, {
    currentRoutePath: s?.path,
    currentRoutePathLocalized: s?.pathLocalized,
    currentPathVariables: t.currentPathVariables,
    hash: l,
    pathVariables: g,
    hashVariables: _,
    relative: !1,
    preserveQueryParams: t.preserveQueryParams,
    onlyHash: r,
    siteCanonicalURL: t.siteCanonicalURL,
    localeId: i?.id,
    localeSlug: i?.slug,
  });
}
function $d() {
  return function () {
    async function e(e) {
      let t = new TextEncoder().encode(e),
        n = await crypto.subtle.digest(`SHA-256`, t);
      return Array.from(new Uint8Array(n))
        .map((e) => e.toString(16).padStart(2, `0`))
        .join(``);
    }
    function t(e) {
      let t = ``;
      for (let n = 0; n < e; n++)
        t += `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789`.charAt(
          Math.floor(Math.random() * 62)
        );
      return t;
    }
    addEventListener(`message`, async (n) => {
      let { salt: r, difficulty: i, tokenLength: a, maxTime: o } = n.data,
        s = `0`.repeat(i),
        c = performance.now(),
        l = !0;
      for (; l; ) {
        if (performance.now() - c > o) {
          ((l = !1), postMessage({ success: !1 }));
          return;
        }
        let n = t(a),
          i = `${Date.now()}:${n}`,
          u = await e(r + i);
        if (u.startsWith(s)) {
          postMessage({ success: !0, secret: i, hash: u });
          return;
        }
      }
    });
  }.toString();
}
async function ef() {
  return new Promise((e, t) => {
    let n = URL.createObjectURL(new Blob([`(`, $d(), `)()`], { type: `application/javascript` })),
      r = new Worker(n);
    ((r.onmessage = (t) => {
      (r.terminate(),
        URL.revokeObjectURL(n),
        t.data.success ? e({ secret: t.data.secret, hash: t.data.hash }) : e(void 0));
    }),
      (r.onerror = (e) => {
        (r.terminate(), URL.revokeObjectURL(n), t(e));
      }),
      r.postMessage({ salt: dC, difficulty: fC, tokenLength: pC, maxTime: mC }));
  });
}
function tf(e) {
  return hC.exec(e)?.[1];
}
function nf(e, t) {
  return JSON.stringify(t === void 0 ? [e] : [e, t]);
}
function rf() {
  let e = p.useContext(OC),
    t = p.useMemo(
      () =>
        _C.map((e) => ({
          inputRef: p.createRef(),
          originalName: e,
          methodsUsed: { setAttribute: !1, valueProperty: !1 },
        })),
      []
    );
  return {
    states: t,
    convertHoneypotFieldsForSubmission: p.useCallback(() => {
      t.forEach((e) => {
        let t = e.inputRef.current;
        t && (t.name = `${At}_${e.originalName}`);
      });
    }, [t]),
    replaceHoneypotWithMetadata: p.useCallback(
      (n) => {
        let r = t.length,
          i = 0,
          a = [];
        (t.forEach((e) => {
          let t = e.inputRef.current;
          if (t) {
            let r = t.name,
              o = t.value;
            if (o) {
              i++;
              let t = {
                [yC.name]: e.originalName,
                [yC.value]: o,
                [yC.setAttribute]: e.methodsUsed.setAttribute,
                [yC.valueProperty]: e.methodsUsed.valueProperty,
                [yC.isInputEventTrusted]: e.methodsUsed.isInputEventTrusted,
                [yC.inputChangeTimeSinceModuleLoad]: e.methodsUsed.inputChangeTimeSinceModuleLoad,
                [yC.wasFilledBeforeHydration]: e.methodsUsed.wasFilledBeforeHydration,
              };
              a.push(JSON.stringify(t));
            }
            (n.delete(r), (t.name = e.originalName));
          }
        }),
          n.append(`${At}_${bC.fieldData}`, `[${a.join(`,`)}]`),
          n.append(`${At}_${bC.fieldCount}`, r.toString()),
          n.append(`${At}_${bC.fieldFilledCount}`, i.toString()),
          n.append(`${At}_${bC.hpVersion}`, gC),
          n.append(`${At}_${bC.siteId}`, e || ``),
          n.append(`${At}_${bC.timeToSubmissionSinceModuleLoad}`, xC()));
      },
      [t, e]
    ),
  };
}
function af({ states: e }) {
  return /* @__PURE__ */ O(v, {
    children: e.map((e) => /* @__PURE__ */ O(SC, { inputStateRef: e }, `hp_${e.originalName}`)),
  });
}
function of({ router: e, nodeId: t, submitTrackingId: n }) {
  e?.pageviewEventData?.current &&
    (e.pageviewEventData.current instanceof Promise
      ? e.pageviewEventData.current.then((e) => {
          sf(e, t, n);
        })
      : sf(e.pageviewEventData.current, t, n));
}
function sf(e, t, n) {
  return Mn(
    `published_site_form_submit`,
    { ...e, nodeId: t ?? null, trackingId: n || null },
    `eager`
  );
}
function cf({ state: e }, { type: t }) {
  switch (t) {
    case `complete`:
      return e === `error` ? DC : EC;
    case `incomplete`:
      return e === `error` ? DC : TC;
    case `submit`:
      return CC;
    case `success`:
      return wC;
    case `error`:
      return DC;
    default:
      H(t);
  }
}
function lf({ state: e }) {
  return e === `incomplete` || e === `complete`;
}
function uf(e) {
  e.preventDefault();
}
function df(e, t) {
  let n = Ju(e, !1) ? e : `https://${e}`,
    r = document.createElement(`a`);
  ((r.href = n),
    (r.target = `_self`),
    (r.style.display = `none`),
    t.current && (t.current.appendChild(r), r.click(), r.remove()));
}
function ff(e) {
  if (e.children.length === 0) return !1;
  for (let t of e.children)
    if (
      t instanceof HTMLInputElement ||
      t instanceof HTMLTextAreaElement ||
      t instanceof HTMLSelectElement
    ) {
      if ((t.required && t.value === ``) || ut(t)) return !0;
    } else if (ff(t)) return !0;
  return !1;
}
async function pf(e, t, n, r, i) {
  let a = await ef();
  if (!a) throw Error(`Failed to calculate proof of work`);
  let o = { "Framer-Site-Id": r, "Framer-POW": a.secret, "Framer-Form-Fields": at(n, t) };
  i && (o[`Framer-Form-Schema`] = i);
  let s = await fetch(e, { body: t, method: `POST`, headers: o });
  if (s.ok) return s;
  {
    let e = await s.json(),
      t = `Failed to submit form`;
    throw mf(e) ? Error(`${t} - ${e.error.message}`) : Error(t);
  }
}
function mf(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `error` in e &&
    B(e.error) &&
    `message` in e.error &&
    typeof e.error.message == `string`
  );
}
function hf({ EditorBar: e, fast: n = !1 }) {
  let r = l(OC),
    i = t(Ct, n ? NC : PC, Tt),
    a = dS(),
    o = d(() => {
      let e = {},
        t;
      for (t in a)
        a.hasOwnProperty(t) &&
          (t.startsWith(`editorBar`) || t.startsWith(`onPage`)) &&
          (e[t] = a[t]);
      return e;
    }, [a]);
  return !e || !r || !i
    ? null
    : /* @__PURE__ */ O(MC, {
        children: /* @__PURE__ */ O(S, {
          children: /* @__PURE__ */ O(e, { framerSiteId: r, features: o }),
        }),
      });
}
function gf(e, t) {
  return e.replace(rv, (e, n) => {
    let r = t[n];
    return typeof r != `string` || r.length === 0 ? e : encodeURIComponent(r);
  });
}
function _f({ currentRoutePath: e, routerAPI: t, children: n }) {
  let r = j(),
    i = j(),
    a = j(t),
    o = j(null);
  ((a.current = t),
    _(() => {
      e && ((r.current ??= /* @__PURE__ */ new Set()), r.current.add(e), i.current?.(e));
    }, [e]));
  let [s] = te(() => ({
    getInitialState: () => ({
      visitedPages: r.current ?? /* @__PURE__ */ new Set(),
      getCurrentRoutePath: () =>
        a.current ? yf(a.current, a.current.currentRouteId, a.current.currentPathVariables) : ``,
      resolveRoute: (e) => (a.current ? yf(a.current, e.webPageId, e.pathVariables) : ``),
      setRouteChangeHandler: (e) => {
        i.current = e;
      },
      sendTrackingEvent: async (e) => {
        a.current && vf(a.current.pageviewEventData.current, e);
      },
    }),
    triggerStateRef: o,
  }));
  return /* @__PURE__ */ O(FC.Provider, { value: s, children: n });
}
async function vf(e, t) {
  if (!Fn(t.trackingId)) return;
  let n = e instanceof Promise ? await e : e;
  n &&
    Mn(`published_site_trigger_invoke`, { ...n, ...t, trackingId: t.trackingId || null }, `lazy`);
}
function yf(e, t, n) {
  let r = e.getRoute(t);
  return r?.path ? (n ? gf(r.path, n) : r.path) : ``;
}
function bf(e, t) {
  if (e.routeId !== t.routeId) return !1;
  if (e.pathVariables === t.pathVariables) return !0;
  let n = e.pathVariables || {},
    r = t.pathVariables || {};
  return n.length === r.length && Object.keys(n).every((e) => n[e] === r[e]);
}
function xf() {
  let e = Intl.DateTimeFormat().resolvedOptions();
  ((IC = e.timeZone), (LC = e.locale));
}
function Sf({
  routeId: e,
  url: t,
  pathVariables: n,
  localeId: r,
  contentLocaleId: i,
  canonicalPathVariables: a,
}) {
  pi(
    {
      routeId: e,
      pathVariables: n,
      localeId: r,
      paginationInfo: ri()?.paginationInfo,
      contentLocaleId: i,
      canonicalPathVariables: a,
    },
    t
  );
}
function Cf(e, t, n) {
  let { path: r } = t;
  if (!r) return;
  let {
      historyPath: i,
      hash: a,
      pathVariables: o,
      localeId: s,
      currentRoutePath: c,
      contentLocaleId: l,
      canonicalPathVariables: u,
    } = n,
    d = c !== void 0 && c === r,
    f = ri();
  pi(
    {
      routeId: e,
      hash: a,
      pathVariables: o,
      contentLocaleId: l,
      canonicalPathVariables: u,
      localeId: s,
      queryParamBackAnchorSearch: d ? f?.queryParamBackAnchorSearch : void 0,
    },
    i
  );
}
function wf(e, t, n, r) {
  let i = ri();
  t.path &&
    i?.hash !== n.hash &&
    (r?.(),
    pi(
      {
        routeId: e,
        hash: n.hash,
        pathVariables: n.pathVariables,
        localeId: n.localeId,
        queryParamBackAnchorSearch: i?.queryParamBackAnchorSearch,
        paginationInfo: i?.paginationInfo,
        contentLocaleId: i?.contentLocaleId,
        canonicalPathVariables: i?.canonicalPathVariables,
      },
      zi(t, n)
    ));
}
function Tf() {
  return ir() >= 17 ? VC : BC;
}
function Ef(e = Mf) {
  let t = (e) => {
    e.persisted && Ff();
  };
  tr() && (h.addEventListener(`pageshow`, t), (zC = Date.now() - Tf()));
  let n = Df(),
    r = Nf(e);
  return function () {
    (h.removeEventListener(`pageshow`, t), n(), r());
  };
}
function Df() {
  let e = h.history.scrollRestoration;
  return (
    (h.history.scrollRestoration = `manual`),
    function () {
      h.history.scrollRestoration = e;
    }
  );
}
function Of(e) {
  return B(e) && typeof e.x == `number` && typeof e.y == `number`;
}
function kf() {
  return { x: h.scrollX, y: h.scrollY };
}
function Af() {
  let e = ri();
  if (!e) return;
  let { scrollPosition: t } = e;
  if (Of(t)) return t;
}
function jf(e) {
  let t = ri();
  t && (ui({ ...t, scrollPosition: e }), tr() && (zC = Date.now()));
}
function Mf(e, t = !1) {
  let n = Af();
  if (!(n && n.x === e.x && n.y === e.y)) {
    if (tr() && !t) {
      let e = Tf();
      if (Date.now() - zC < e) return;
    }
    jf(e);
  }
}
function Nf(e) {
  let t = () => {
      e(kf());
    },
    n = () => {
      e(kf(), !0);
    },
    r = () => {
      document.visibilityState === `hidden` && n();
    };
  (document.addEventListener(`visibilitychange`, r), h.addEventListener(`pagehide`, n));
  let i = () => {
    (document.removeEventListener(`visibilitychange`, r), h.removeEventListener(`pagehide`, n));
  };
  if (!(`onscrollend` in h)) {
    let e = Pf(t);
    return function () {
      (i(), e());
    };
  }
  return (
    h.addEventListener(`scrollend`, t),
    function () {
      (i(), h.removeEventListener(`scrollend`, t));
    }
  );
}
function Pf(e) {
  let t, n;
  function r() {
    (clearTimeout(t), (t = void 0), (n = void 0));
  }
  let i = () => {
      let t = n;
      (r(), t !== void 0 && ii(ri()) === t && e());
    },
    a = () => {
      let e = ii(ri());
      if (e === void 0) {
        r();
        return;
      }
      (clearTimeout(t), (n = e));
      let a = tr() ? Tf() : 100;
      t = h.setTimeout(i, a);
    };
  return (
    h.addEventListener(`scroll`, a),
    function () {
      (h.removeEventListener(`scroll`, a), r());
    }
  );
}
function Ff() {
  let e = Af();
  return e ? (h.scrollTo(e.x, e.y), !0) : !1;
}
function If(e, t) {
  let n = t ? { behavior: `smooth`, block: `start`, inline: `nearest` } : void 0;
  e.scrollIntoView(n);
}
function Lf(e, t) {
  let n = e && document.getElementById(e);
  if (n) return (If(n, t), !0);
}
function Rf(e, t, n) {
  n !== `preserve-scroll-position` &&
    L.render(
      () => {
        (n === `restore-scroll-position` && Ff()) || Lf(e, t) || h.scrollTo(0, 0);
      },
      !1,
      !0
    );
}
function zf(e, t) {
  L.read(() => {
    h.scrollY === 0 &&
      h.scrollX === 0 &&
      L.render(
        () => {
          Ff() || Lf(e, t);
        },
        !1,
        !0
      );
  });
}
function Bf(e) {
  let t = dS().scrollRestoration,
    n = j(void 0),
    r = j(!1),
    i = !(!t || e),
    a = w(
      (e) => {
        ((n.current = e), i && (r.current = !0));
      },
      [i]
    ),
    o = w((e, t = !1) => {
      r.current || Mf(e, t);
    }, []),
    s = w(() => {
      i && (r.current = !0);
    }, [i]),
    c = w(() => n.current !== void 0 || r.current, []),
    l = w((e, t) => {
      let i = n.current;
      i &&
        i.routeId === e &&
        i.remountKey === t &&
        ((n.current = void 0), (r.current = !1), Rf(i.hash, i.shouldSmoothScroll, i.behavior));
    }, []);
  return (
    T(() => {
      if (i) return Ef(o);
    }, [i, o]),
    {
      usesCustomScrollRestoration: i,
      isNavigationCommitPending: c,
      onHistoryTraversal: s,
      scheduleScroll: a,
      commitNavigationScroll: l,
    }
  );
}
function Vf({ currentRouteId: e, remountKey: t, scrollRestoration: n }) {
  let { commitNavigationScroll: r, usesCustomScrollRestoration: i } = n;
  return (
    T(() => {
      r(e, t);
    }),
    _(() => {
      i && zf(h.location.hash.slice(1) || void 0, !1);
    }, []),
    null
  );
}
function Hf() {
  let [e, t] = p.useState(0);
  return [e, p.useCallback(() => t((e) => e + 1), [])];
}
function Uf({ children: e, loadSnippetsModule: t, serverDatabaseClient: n }) {
  let r = p.useMemo(() => ({ loadSnippetsModule: t, serverDatabaseClient: n }), [t, n]);
  return /* @__PURE__ */ O(QC.Provider, { value: r, children: e });
}
function Wf() {
  return p.useContext(QC);
}
function Gf(e) {
  return { start: `<!-- Snippet: ${e} -->`, end: `<!-- SnippetEnd: ${e} -->` };
}
async function Kf(e, t, n = `beforeend`) {
  let r, i;
  switch (n) {
    case `beforebegin`:
      (V(t.parentNode, `Can't use 'beforebegin' with a referenceNode at the top level`),
        (r = t.parentNode),
        (i = t));
      break;
    case `afterend`:
      (V(t.parentNode, `Can't use 'afterend' with a referenceNode at the top level`),
        (r = t.parentNode),
        (i = t.nextSibling));
      break;
    case `afterbegin`:
      ((r = t), (i = t.firstChild));
      break;
    case `beforeend`:
      ((r = t), (i = null));
      break;
    default:
      H(n);
  }
  let a = document.createRange();
  (a.selectNodeContents(r), await qf(a.createContextualFragment(e), r, i));
}
async function qf(e, t, n) {
  for (let r = e.firstChild; r; r = r.nextSibling) {
    if (r instanceof HTMLScriptElement) {
      let e = Jf(r, t, n);
      e !== void 0 && (await e);
      continue;
    }
    let e = r.cloneNode(!1);
    (t.insertBefore(e, n), r.firstChild && (await qf(r, e, null)));
  }
}
function Jf(e, t, n) {
  let r = e.cloneNode(!0);
  if (
    !e.hasAttribute(`src`) ||
    e.hasAttribute(`async`) ||
    e.hasAttribute(`defer`) ||
    e.getAttribute(`type`)?.toLowerCase() === `module`
  )
    t.insertBefore(r, n);
  else return Yf(r, t, n);
}
function Yf(e, t, n) {
  return new Promise((r) => {
    ((e.onload = e.onerror = r), t.insertBefore(e, n));
  });
}
function Xf(e) {
  let t, n;
  switch (e) {
    case `bodyStart`:
      ((t = JC), (n = YC));
      break;
    case `bodyEnd`:
      ((t = XC), (n = ZC));
      break;
    case `headStart`:
      ((t = WC), (n = GC));
      break;
    case `headEnd`:
      ((t = KC), (n = qC));
  }
  let r = e === `bodyStart` || e === `bodyEnd` ? document.body : document.head,
    i = null,
    a = null;
  for (let e of r.childNodes) {
    if (e.nodeType !== Node.COMMENT_NODE) continue;
    let r = `<!--${e.nodeValue}-->`;
    r === t ? (i = e) : r === n && (a = e);
  }
  return { start: i, end: a };
}
function Zf(e, t, n) {
  if (!t || !n) return { start: null, end: null };
  let r = null,
    i = null,
    { start: a, end: o } = Gf(e),
    s = t.nextSibling;
  for (; s && s !== n; ) {
    if (s.nodeType !== Node.COMMENT_NODE) {
      s = s.nextSibling;
      continue;
    }
    let e = `<!--${s.nodeValue}-->`;
    if (e === a) r = s;
    else if (e === o) {
      i = s;
      break;
    }
    s = s.nextSibling;
  }
  return { start: r, end: i };
}
async function Qf(e, t, n) {
  if (t.length === 0) return;
  let { start: r, end: i } = Xf(e),
    a = e === `bodyStart` || e === `bodyEnd` ? document.body : document.head;
  for (let e of t) {
    let { start: t, end: o } = Zf(e.id, r, i),
      s = t && o;
    if (s && e.loadMode === `once`) continue;
    if (($f(t, o), s)) {
      await Kf(e.code, o, `beforebegin`);
      continue;
    }
    let { start: c, end: l } = Gf(e.id),
      u = `${c}\n${e.code}\n${l}`,
      d = tp(e.id, n, r, i);
    d ? await Kf(u, d, `afterend`) : await Kf(u, r ?? a, r ? `afterend` : `beforeend`);
  }
}
function $f(e, t) {
  if (!e || !t) return;
  let n = e.nextSibling;
  for (; n && n !== t; ) {
    let e = n.nextSibling;
    (ep(n) && n.remove(), (n = e));
  }
}
function ep(e) {
  if (e.nodeType !== Node.ELEMENT_NODE) return !0;
  if (e.nodeName === `SCRIPT`) {
    let t = e.type;
    if (!t || t === `text/javascript` || t === `module`) return !1;
  }
  return !0;
}
function tp(e, t, n, r) {
  let i = t.indexOf(e) - 1;
  if (i < 0) return null;
  for (let e = i; e >= 0; e--) {
    let i = t[e];
    if (!i) continue;
    let a = Zf(i, n, r).end;
    if (a) return a;
  }
  return null;
}
function np() {
  let { loadSnippetsModule: e, serverDatabaseClient: t } = Wf();
  return w(
    async (n, r, i, a) => {
      if (!e) return;
      let o = document.getElementById(HC)?.dataset[UC] !== void 0;
      if (a && o) return;
      let { getSnippets: s, snippetsSorting: c } = await e.readMaybeAsync(),
        l = await s(n, r, i, t);
      for (let e in l) {
        let t = e,
          n = l[t],
          r = c[t];
        await Qf(t, n, r);
      }
    },
    [e, t]
  );
}
function rp(e, t) {
  e.startsWith(`/`) && (e = `.` + e);
  let n = new URL(t);
  return (n.pathname.endsWith(`/`) || (n.pathname += `/`), new URL(e, n).href);
}
async function ip({
  siteCanonicalURL: e,
  activeLocale: t,
  contentLocale: n,
  currentRoute: r,
  currentRouteId: i,
  currentPathVariables: a,
  locales: o,
  collectionUtils: s,
}) {
  if (!e || !t || !n || !r) return;
  let c,
    l = [],
    u = o.find((e) => e.id === m_),
    { path: d } = await xr({
      currentLocale: t,
      nextLocale: n,
      defaultLocale: u,
      route: r,
      routeId: i,
      pathVariables: a,
      collectionUtils: s,
      preserveQueryParams: !1,
    });
  d && (c = rp(d, e));
  let f;
  for (let n of o) {
    if (r.includedLocales && !r.includedLocales.includes(n.id)) continue;
    let { path: o, isMissingInLocale: c } = await xr({
      currentLocale: t,
      nextLocale: n,
      defaultLocale: u,
      route: r,
      routeId: i,
      pathVariables: a,
      collectionUtils: s,
      preserveQueryParams: !1,
    });
    if (!o || c) continue;
    let d = rp(o, e);
    (l.push({ href: d, hrefLang: n.code }), n.id === "default" && (f = d));
  }
  let p = l.length > 1;
  return (
    f && p && l.push({ href: f, hrefLang: `x-default` }),
    () => {
      (Qr(c, h.location.href), $r(p ? l : []));
    }
  );
}
function ap({
  activeLocale: e,
  contentLocale: t,
  currentPathVariables: n,
  currentRoute: r,
  currentRouteId: i,
  isInitialNavigation: a,
  locales: o,
  siteCanonicalURL: s,
}) {
  let c = Gn(),
    l = np();
  _(() => {
    let u = !0,
      d = () => void (u = !1);
    return !e || !t
      ? (l(i, n ?? {}, e, a).catch((e) => {
          u && mu(e);
        }),
        d)
      : ((e.id === t.id
          ? /* @__PURE__ */ dr()
          : xr({
              currentLocale: e,
              nextLocale: t,
              defaultLocale: o.find(({ id: e }) => e === m_),
              route: r,
              routeId: i,
              pathVariables: n,
              collectionUtils: c,
              preserveQueryParams: !1,
            })
        )
          .then(async (d) => {
            if (!u) return;
            let f = d ? d.pathVariables : n;
            if ((await l(i, f ?? {}, t, a), !u)) return;
            let p = await ip({
              siteCanonicalURL: s,
              activeLocale: e,
              contentLocale: t,
              currentRoute: r,
              currentRouteId: i,
              currentPathVariables: n,
              locales: o,
              collectionUtils: c,
            });
            u && p?.();
          })
          .catch((e) => {
            u && mu(e);
          }),
        d);
  }, [e, c, t, n, r, i, a, l, o, s]);
}
function op(e) {
  if (!e) return vt;
  let t = !1;
  return () => {
    t || ((t = !0), e?.());
  };
}
function sp(e) {
  let t = bi(e),
    n = j(void 0),
    r = w(() => {
      (n.current?.abort(), (n.current = void 0));
    }, []);
  return {
    startNavigation: w(
      async (e, i, a, o = !0) => {
        r();
        let s = o ? new AbortController() : void 0;
        n.current = s;
        let c = s?.signal,
          l = Sn(c);
        if ((i.promise.finally(l), a === void 0)) return (e(c), i.promise);
        let u,
          d = new Promise((e, t) => {
            ((u = e), c?.addEventListener(`abort`, t));
          }).catch(vt);
        if ((t(d, s, a), e(c), await i.promise, c?.aborted)) return;
        let f = h.navigation?.transition;
        u();
        try {
          await f?.finished;
        } catch (e) {
          console.error(`Navigation transition failed`, e);
        }
        c?.aborted || xv();
      },
      [r, t]
    ),
    cancelPendingNavigation: r,
  };
}
function cp({
  defaultPageStyle: e,
  disableHistory: t,
  initialPathVariables: n,
  initialRoute: r,
  notFoundPage: i,
  collectionUtils: a,
  routes: o,
  initialLocaleId: l,
  initialCollectionItemId: u,
  initialContentLocaleIdOverride: f,
  locales: p = p_,
  initialCanonicalPathVariables: m,
  preserveQueryParams: g = !1,
  LayoutTemplate: v,
  EditorBar: y,
  siteCanonicalURL: b,
  adaptLayoutToTextDirection: x,
}) {
  ea();
  let S = d(() => Sa(o), [o]),
    C = w((e) => o[S(e)], [o, S]),
    D = mi({
      disabled: t,
      routes: o,
      routeId: r,
      initialPathVariables: n,
      initialLocaleId: l,
      initialContentLocaleId: f,
      initialCanonicalPathVariables: m,
    }),
    k = Xr(),
    [ee, A] = Hf(),
    te = ti(`framer-route-change`),
    ne = d(() => (!dS().synchronousNavigationOnDesktop || !cr() ? s : (e) => e()), []),
    re = j(!0),
    ie = j(),
    ae = j(0),
    M = j(r),
    oe = j(n),
    se = j(),
    ce = j(l),
    le = Bf(t),
    { isNavigationCommitPending: ue, usesCustomScrollRestoration: de } = le,
    { startNavigation: fe, cancelPendingNavigation: pe } = sp(de),
    me = Gn(),
    he = le.scheduleScroll,
    ge = ce.current,
    N = M.current,
    _e = oe.current,
    P = o[N],
    ve = P?.path;
  if (!P) throw Error(`Router cannot find route for ${N}`);
  let F = d(() => p.find(({ id: e }) => e === m_), [p]),
    ye = d(() => p.find(({ id: e }) => (ge ? e === ge : e === "default")) ?? null, [ge, p]),
    {
      contentLocale: be,
      currentCanonicalPathVariables: xe,
      pageExistsInCurrentLocale: I,
      setRouteContentState: Se,
    } = up({
      activeLocale: ye,
      currentRoute: P,
      initialCanonicalPathVariables: m,
      initialContentLocaleIdOverride: f,
      locales: p,
      routes: o,
    }),
    Ce = ye?.textDirection ?? `ltr`,
    L = x ? Ce : `ltr`;
  T(() => {
    x && document.documentElement.setAttribute(`dir`, Ce);
  }, [Ce, x]);
  let we = ye?.code;
  T(() => {
    we && document.documentElement.setAttribute(`lang`, we);
  }, [we]);
  let Te = _i(),
    Ee = d(
      () => ({
        activeLocale: ye,
        contentLocale: be,
        locales: p,
        setLocale: async (e) => {
          let n = ++ae.current,
            r = te({ localized: !0 });
          if ((await tv({ priority: `user-blocking`, continueAfter: `paint` }), n !== ae.current)) {
            r.ignore?.();
            return;
          }
          let i;
          R(e) ? (i = e) : B(e) && (i = e.id);
          let a = p.find(({ id: e }) => e === i);
          if (!a) {
            r.ignore?.();
            return;
          }
          let s = M.current,
            c = o[s];
          if (!c) {
            r.ignore?.();
            return;
          }
          let l = Ii(b);
          try {
            let e = await Te({
              currentLocale: ye,
              nextLocale: a,
              route: c,
              routeId: s,
              defaultLocale: F,
              pathVariables: oe.current,
              preserveQueryParams: g,
              sitePrefix: l,
            });
            if (!e || n !== ae.current) {
              r.ignore?.();
              return;
            }
            let i = e.path && l + e.path,
              { contentLocaleId: o, canonicalPathVariables: u } = await wr({
                activeLocale: a,
                defaultLocale: F,
                collectionUtilsCache: me,
                locales: p,
                pathVariables: e.pathVariables,
                route: c,
                routeId: s,
              });
            if (n !== ae.current) {
              r.ignore?.();
              return;
            }
            ((re.current = !1),
              (ce.current = a.id),
              (ie.current = i),
              (oe.current = e.pathVariables),
              Se(o, u));
            let d = c.path && e.pathVariables ? gf(c.path, e.pathVariables) : c.path;
            (he({
              routeId: s,
              remountKey: `${a.id}${d}`,
              hash: void 0,
              shouldSmoothScroll: !1,
              behavior: `preserve-scroll-position`,
            }),
              fe(
                () => {
                  k(s, s, () => ne(A));
                },
                r,
                t
                  ? void 0
                  : i
                    ? () => {
                        Sf({
                          routeId: s,
                          url: i,
                          pathVariables: e.pathVariables,
                          localeId: a.id,
                          contentLocaleId: o,
                          canonicalPathVariables: u,
                        });
                      }
                    : void 0,
                !1
              ));
          } catch {
            r.ignore?.();
          }
        },
      }),
      [ye, F, be, t, A, p, g, Se, o, he, fe, k, te, ne, Te, me, b]
    ),
    De = w(
      (e, t, n, r, i, a, s, c, l, u, d) => {
        re.current = !1;
        let f = M.current,
          p = o[e],
          m = xn(p, n),
          h = p?.path && i ? gf(p.path, i) : p?.path;
        ((M.current = e),
          (ce.current = t),
          (oe.current = i),
          (se.current = void 0),
          Se(a, s),
          (ie.current = r),
          he({
            routeId: e,
            remountKey: `${t}${h}`,
            hash: m,
            shouldSmoothScroll: u ?? !1,
            behavior: c
              ? de
                ? `restore-scroll-position`
                : `preserve-scroll-position`
              : `scroll-to-hash-or-top`,
          }),
          c
            ? (pe(), ne(A))
            : fe(
                (t) => {
                  k(f, e, () => ne(A), t);
                },
                l,
                d,
                !0
              ));
      },
      [A, Se, o, de, he, fe, k, ne, pe]
    );
  (hi(le, M, De, D),
    _(() => {
      if (t) return;
      let e = () => {
        let e = ri(),
          t = h.location.hash === `` ? void 0 : h.location.hash.slice(1);
        (e && xn(o[e.routeId], e.hash) === t) ||
          di({
            ...(e ||
              (oi() ?? { routeId: M.current, pathVariables: oe.current, localeId: ce.current })),
            hash: t,
            scrollPosition: void 0,
          });
      };
      return (h.addEventListener(`hashchange`, e), () => h.removeEventListener(`hashchange`, e));
    }, [t, o]));
  let Oe = w(
      async (e, n, r, i, a) => {
        let s = S(e),
          c = o[s],
          l = Zt(c?.page) ? c.page.getStatus() : void 0,
          u = l?.hasRendered,
          d = te({ cached: u, preloaded: u ? void 0 : l?.hasLoaded }),
          f = op(a);
        if (
          (tv({
            priority: `background`,
            ensureContinueBeforeUnload: !0,
            continueAfter: `paint`,
          }).then(f),
          await tv({ priority: `user-blocking`, continueAfter: `paint` }),
          r)
        ) {
          let e = /* @__PURE__ */ new Set(),
            t = c?.path ?? `/`;
          for (let n of t.matchAll(rv)) {
            let t = n[1];
            if (t === void 0) throw Error(`A matching path variable should not be undefined`);
            e.add(t);
          }
          r = Object.fromEntries(Object.entries(r).filter(([t]) => e.has(t)));
        }
        let m = xn(c, n),
          h = oe.current,
          _ = ce.current;
        if (
          se.current === void 0 &&
          bf({ routeId: M.current, pathVariables: h }, { routeId: s, pathVariables: r })
        ) {
          let e = ue();
          if (e) {
            let e = c?.path && r ? gf(c.path, r) : c?.path;
            he({
              routeId: s,
              remountKey: `${_}${e}`,
              hash: m,
              shouldSmoothScroll: i ?? !1,
              behavior: `scroll-to-hash-or-top`,
            });
          } else pe();
          (d.ignore?.(), !e && de && Rf(m, i, `scroll-to-hash-or-top`));
          let a = o[s];
          (!t &&
            a &&
            wf(
              s,
              a,
              {
                currentRoutePath: a.path,
                currentRoutePathLocalized: a.pathLocalized,
                currentPathVariables: h,
                pathVariables: r,
                hash: n,
                localeId: _,
                preserveQueryParams: g,
                siteCanonicalURL: b,
              },
              f
            ),
            !e && !de && Rf(m, i, `scroll-to-hash-or-top`));
          return;
        }
        if (!c) return;
        let v = o[M.current],
          y =
            Ii(b) +
            zi(c, {
              currentRoutePath: v?.path,
              currentRoutePathLocalized: v?.pathLocalized,
              currentPathVariables: h,
              hash: n,
              pathVariables: r,
              localeId: _,
              localeSlug: p.find(({ id: e }) => e === _)?.slug,
              preserveQueryParams: g,
              relative: !1,
              siteCanonicalURL: b,
            }),
          x = {};
        se.current = x;
        let { contentLocaleId: C, canonicalPathVariables: w } = await wr({
          activeLocale: ye,
          defaultLocale: F,
          collectionUtilsCache: me,
          locales: p,
          pathVariables: r,
          route: c,
          routeId: s,
        });
        se.current === x &&
          De(
            s,
            _,
            n,
            y,
            r,
            C,
            w,
            !1,
            d,
            i,
            t
              ? void 0
              : () => {
                  (f(),
                    Cf(s, c, {
                      historyPath: y,
                      currentRoutePath: v?.path,
                      hash: n,
                      pathVariables: r,
                      contentLocaleId: C,
                      canonicalPathVariables: w,
                      localeId: _,
                    }));
                }
          );
      },
      [pe, S, o, p, De, t, g, b, te, de, ue, he, me, F, ye]
    ),
    ke = ie.current,
    Ae = RC(P, N, ke, _e, ye, u),
    je = re.current;
  ap({
    activeLocale: ye,
    contentLocale: be,
    currentPathVariables: _e,
    currentRoute: P,
    currentRouteId: N,
    isInitialNavigation: je,
    locales: p,
    siteCanonicalURL: b,
  });
  let Me = d(
      () => ({
        navigate: Oe,
        getRoute: C,
        currentRouteId: N,
        currentPathVariables: _e,
        currentCanonicalPathVariables: xe,
        routes: o,
        collectionUtils: a,
        preserveQueryParams: g,
        pageviewEventData: Ae,
        siteCanonicalURL: b,
        isInitialNavigation: je,
      }),
      [Oe, C, N, _e, xe, o, a, g, b, Ae, je]
    ),
    Ne = ve && _e ? gf(ve, _e) : ve,
    Pe = `${ge}${Ne}`,
    Fe = xo(() => ({ ...e, display: `contents` }));
  return /* @__PURE__ */ O(mn, {
    api: Me,
    children: /* @__PURE__ */ O(ov.Provider, {
      value: Ee,
      children: /* @__PURE__ */ O(sv.Provider, {
        value: L,
        children: /* @__PURE__ */ O(jS, {
          children: /* @__PURE__ */ O(ji, {
            routerRenderKey: ee,
            currentRouteId: N,
            isNavigationCommitPending: le.isNavigationCommitPending,
            children: /* @__PURE__ */ E(_f, {
              currentRoutePath: Ne,
              routerAPI: Me,
              children: [
                y && /* @__PURE__ */ O(hf, { EditorBar: y, fast: !0 }),
                /* @__PURE__ */ O(mS, {
                  children: /* @__PURE__ */ E(fu, {
                    children: [
                      /* @__PURE__ */ O(Yv.Start, {}),
                      /* @__PURE__ */ O(Vf, {
                        currentRouteId: N,
                        remountKey: Pe,
                        scrollRestoration: le,
                      }),
                      /* @__PURE__ */ O(Zv, {
                        notFoundPage: i,
                        defaultPageStyle: e,
                        routerRenderKey: ee,
                        children: /* @__PURE__ */ O(lp, {
                          LayoutTemplate: v,
                          webPageId: P?.abTestingVariantId ?? N,
                          style: e,
                          children: (t) =>
                            /* @__PURE__ */ O(
                              c,
                              { children: I ? aa(P.page, t ? Fe : e) : i && aa(i, e) },
                              Pe
                            ),
                        }),
                      }),
                      y && /* @__PURE__ */ O(hf, { EditorBar: y }),
                      /* @__PURE__ */ O(Xi, {}),
                      /* @__PURE__ */ O(Yv.End, {}),
                    ],
                  }),
                }),
              ],
            }),
          }),
        }),
      }),
    }),
  });
}
function lp({ LayoutTemplate: e, webPageId: t, style: n, children: r }) {
  return e ? /* @__PURE__ */ O(e, { webPageId: t, style: n, children: r }) : r(!1);
}
function up({
  activeLocale: e,
  currentRoute: t,
  initialCanonicalPathVariables: n,
  initialContentLocaleIdOverride: r,
  locales: i,
  routes: a,
}) {
  let o = j(n),
    s = j(r),
    c = s.current,
    l = !e || !t.includedLocales || t.includedLocales.includes(e.id),
    u = d(() => {
      if (!e) return null;
      let n;
      return (
        (n = l
          ? (c ?? t?.canonicalLocaleIdByLocaleId?.[e.id])
          : Object.values(a).find((e) => e.path && Lv.has(e.path))?.canonicalLocaleIdByLocaleId?.[
              e.id
            ]),
        n ? (i.find(({ id: e }) => e === n) ?? e) : e
      );
    }, [e, t, i, c, l, a]),
    f = w((e, t) => {
      ((s.current = e), (o.current = t));
    }, []);
  return {
    contentLocale: u,
    currentCanonicalPathVariables: o.current,
    pageExistsInCurrentLocale: l,
    setRouteContentState: f,
  };
}
function dp(e) {
  return new Promise((t, n) => {
    try {
      new URL(e);
      let r = new Image();
      ((r.onload = () => t()), (r.onerror = n), (r.src = e));
    } catch (e) {
      n(e);
    }
  });
}
function fp(e) {
  return typeof e == `object` && !!e;
}
function pp(e, t) {
  if (t === ``) return e;
  let n = t.split(/[.[\]]+/u).filter((e) => e.length > 0),
    r = e;
  for (let e of n) {
    if (!fp(r)) return;
    r = r[e];
  }
  return r;
}
function mp(e) {
  return `${e.credentials}:${e.url}`;
}
function hp(e) {
  return R(e) && !Number.isNaN(Number(e));
}
function gp(e, t) {
  switch (e) {
    case `string`:
      return R(t) || z(t);
    case `color`:
      return R(t);
    case `boolean`:
      return He(t);
    case `number`:
      return z(t) || hp(t);
    case `link`:
    case `image`:
      return R(t) && Ju(t, !1);
    default:
      return !1;
  }
}
function _p(e, t) {
  if (e.status === `loading`) return t.fallbackValue;
  if (e.status === `error`) throw e.error;
  let n = pp(e.data, t.resultKeyPath);
  if (Ge(n)) throw Error(`Key '${t.resultKeyPath}' not found in response`);
  if (!gp(t.resultOutputType, n))
    throw Error(`Resolved value '${n}' is not valid for type '${t.resultOutputType}'`);
  return n;
}
function vp(e) {
  return Math.max(e * 1e3, ew);
}
function yp(e, t) {
  if (U.current() === U.canvas) return !1;
  let n = vp(t);
  return Date.now() >= e + n;
}
function bp(e) {
  let {
    RootComponent: t,
    isWebsite: n,
    environment: r,
    routeId: i,
    framerSiteId: a,
    formFieldSchemaHashes: o,
    pathVariables: s,
    canonicalPathVariables: c,
    routes: l,
    collectionUtils: u,
    serverDatabaseClient: d,
    notFoundPage: f,
    isReducedMotion: m = !1,
    skipAnimations: h = !1,
    includeDataObserver: g = !1,
    localeId: _,
    locales: v,
    preserveQueryParams: y,
    EditorBar: b,
    defaultPageStyle: x,
    disableHistory: S,
    LayoutTemplate: C,
    siteCanonicalURL: w,
    adaptLayoutToTextDirection: T,
    loadSnippetsModule: E,
    initialCollectionItemId: D,
    initialContentLocaleIdOverride: k,
  } = e;
  if (
    (p.useEffect(() => {
      n || Ey.start();
    }, []),
    n)
  )
    return /* @__PURE__ */ O(Ci, {
      value: r ?? `preview`,
      children: /* @__PURE__ */ O(Te, {
        reducedMotion: h ? `always` : m ? `user` : `never`,
        skipAnimations: h,
        children: /* @__PURE__ */ O(Wn, {
          collectionUtils: u,
          children: /* @__PURE__ */ O(Kn, {
            client: d,
            children: /* @__PURE__ */ O(aw, {
              children: /* @__PURE__ */ O(OC.Provider, {
                value: a,
                children: /* @__PURE__ */ O(kC.Provider, {
                  value: o,
                  children: /* @__PURE__ */ O(Uf, {
                    loadSnippetsModule: E,
                    serverDatabaseClient: d,
                    children: /* @__PURE__ */ O(cp, {
                      initialRoute: i,
                      initialPathVariables: s,
                      initialCanonicalPathVariables: c,
                      initialLocaleId: _,
                      initialCollectionItemId: D,
                      initialContentLocaleIdOverride: k,
                      routes: l,
                      collectionUtils: u,
                      notFoundPage: f,
                      locales: v,
                      defaultPageStyle: x ?? { minHeight: `100vh`, width: `auto` },
                      preserveQueryParams: y,
                      EditorBar: b,
                      disableHistory: S,
                      LayoutTemplate: C,
                      siteCanonicalURL: w,
                      adaptLayoutToTextDirection: T,
                    }),
                  }),
                }),
              }),
            }),
          }),
        }),
      }),
    });
  {
    let e = g ? yx : p.Fragment;
    return /* @__PURE__ */ O(e, {
      children: /* @__PURE__ */ O(gn, {
        routes: l,
        children: /* @__PURE__ */ O(ox, {
          children: p.isValidElement(t) ? t : p.createElement(t, { key: i }),
        }),
      }),
    });
  }
}
function xp(e, t) {
  let n = hn(),
    { activeLocale: r } = Tr(),
    i = Fd();
  return Ti(() => {
    let t = [],
      a = (e) => {
        if (e)
          return R(e) || Uu(e)
            ? Qd(e, n, void 0, void 0, r, o)
            : Qd(e.href, n, e.implicitPathVariables, e.refKey, r, o);
      };
    function o(e, n) {
      return i(e, n, r, t);
    }
    let s = e(a);
    if (t.length > 0) throw Promise.allSettled(t);
    return s;
  }, [n, r, i, ...t]);
}
function Sp(e) {
  return {
    trace(...t) {
      return Vy.getLogger(e)?.trace(...t);
    },
    debug(...t) {
      return Vy.getLogger(e)?.debug(...t);
    },
    info(...t) {
      return Vy.getLogger(e)?.info(...t);
    },
    warn(...t) {
      return Vy.getLogger(e)?.warn(...t);
    },
    error(...t) {
      return Vy.getLogger(e)?.error(...t);
    },
    get enabled() {
      return Vy.getLogger(e) !== void 0;
    },
  };
}
function Cp(e) {
  return Ep(e) || kp(e);
}
function wp(e) {
  return Ue(e) && e.every(B);
}
function Tp(e) {
  return B(e) && Ve(e.read) && Ve(e.preload);
}
function Ep(e) {
  return wp(e) || Tp(e);
}
function Dp(e) {
  return B(e) && B(e.schema);
}
function Op(e) {
  return B(e) && B(e.collectionByLocaleId);
}
function kp(e) {
  return Dp(e) || Op(e);
}
function Ap(e) {
  return e.includes(lw);
}
function jp(e) {
  if (!kp(e) || !e.id) return;
  let t = sw.get(e.id);
  if (!t) return (sw.set(e.id, new WeakRef(e)), e.id);
  if (t.deref() === e) return e.id;
}
function Mp(e) {
  let t = jp(e);
  if (t) return t;
  let n = cw.get(e);
  if (n) return n;
  let r = `${lw}${Math.random().toString(16).slice(2)}`;
  return (cw.set(e, r), r);
}
function Np(e) {
  if (e === void 0) return;
  if (typeof e != `function`) return e;
  let t = e();
  return () => e() ?? t;
}
function Pp(e) {
  if (e !== void 0) return fr(e);
}
function Fp(e) {
  return B(e) && e.type === `Collection`;
}
function Ip(e, t) {
  return Fp(t) && Cp(t.data) ? Mp(t.data) : t;
}
function Lp(e, t) {
  let n = t?.id ?? `default`;
  return JSON.stringify(e, Ip) + n;
}
function Rp() {
  return (
    Symbol.dispose ||
      Object.defineProperty(Symbol, "dispose", {
        value: Symbol.for(`Symbol.dispose`),
        writable: !1,
        enumerable: !1,
        configurable: !1,
      }),
    Symbol.dispose
  );
}
function zp() {
  var e =
      typeof SuppressedError == `function`
        ? SuppressedError
        : function (e, t) {
            var n = Error();
            return ((n.name = `SuppressedError`), (n.error = e), (n.suppressed = t), n);
          },
    t = {},
    n = [];
  function r(e, t) {
    if (t != null) {
      if (Object(t) !== t)
        throw TypeError(
          `using declarations can only be used with objects, functions, null, or undefined.`
        );
      if (e) var r = t[Symbol.asyncDispose || Symbol.for(`Symbol.asyncDispose`)];
      if (r === void 0 && ((r = t[Symbol.dispose || Symbol.for(`Symbol.dispose`)]), e)) var i = r;
      if (typeof r != `function`) throw TypeError(`Object is not disposable.`);
      (i &&
        (r = function () {
          try {
            i.call(t);
          } catch (e) {
            return Promise.reject(e);
          }
        }),
        n.push({ v: t, d: r, a: e }));
    } else e && n.push({ d: t, a: e });
    return t;
  }
  return {
    e: t,
    u: r.bind(null, !1),
    a: r.bind(null, !0),
    d: function () {
      var r,
        i = this.e,
        a = 0;
      function o() {
        for (; (r = n.pop()); )
          try {
            if (!r.a && a === 1) return ((a = 0), n.push(r), Promise.resolve().then(o));
            if (r.d) {
              var e = r.d.call(r.v);
              if (r.a) return ((a |= 2), Promise.resolve(e).then(o, s));
            } else a |= 1;
          } catch (e) {
            return s(e);
          }
        if (a === 1) return i === t ? Promise.resolve() : Promise.reject(i);
        if (i !== t) throw i;
      }
      function s(n) {
        return ((i = i === t ? n : new e(n, i)), o());
      }
      return o();
    },
  };
}
function Bp() {
  return fw.priority;
}
function Vp(e) {
  let t = fw;
  return (
    (fw = e),
    {
      [Rp()]() {
        fw = t;
      },
    }
  );
}
function Hp(e = fw.priority, t = fw.canYield) {
  if (!t || e === void 0) return;
  let n = fr(e);
  return tv({ batch: !0, priority: n });
}
function Up(e) {
  try {
    var t = zp();
    t.u(Vp({ priority: fw.priority, canYield: !1 }));
    let n = e.next();
    return (V(n.done, `Generator must not yield`), n.value);
  } catch (e) {
    t.e = e;
  } finally {
    t.d();
  }
}
async function Wp(e, t, n = fw.priority, r = fw.canYield) {
  let i = { priority: n, canYield: r },
    a = t;
  if (a === void 0)
    try {
      var o = zp();
      (o.u(Vp(i)), (a = e.next()));
    } catch (e) {
      o.e = e;
    } finally {
      o.d();
    }
  for (; !a.done; )
    try {
      var s = zp();
      let t = await a.value,
        o = Hp(n, r);
      (o && (await o), s.u(Vp(i)), (a = e.next(t)));
    } catch (e) {
      s.e = e;
    } finally {
      s.d();
    }
  return a.value;
}
function Gp(e, t = fw.priority, n = fw.canYield) {
  try {
    var r = zp();
    r.u(Vp({ priority: t, canYield: n }));
    let i = e.next();
    return i.done ? i.value : Wp(e, i, t, n);
  } catch (e) {
    r.e = e;
  } finally {
    r.d();
  }
}
function* Kp(e, t = fw.priority) {
  let n = {},
    r = Object.keys(e),
    i = [];
  for (let a of r) {
    let r = e[a];
    if (Ye(r)) {
      let e = r.next();
      e.done
        ? (n[a] = e.value)
        : i.push(
            Wp(r, e, t).then((e) => {
              n[a] = e;
            })
          );
    } else n[a] = r;
  }
  return (i.length > 0 && (yield Promise.all(i)), n);
}
function* qp(e, t = fw.priority) {
  let n = [],
    r = e.keys(),
    i = [];
  for (let a of r) {
    let r = Hp(t);
    r && (yield r);
    let o = e[a];
    if (Ye(o)) {
      let e = o.next();
      e.done
        ? (n[a] = e.value)
        : i.push(
            Wp(o, e, t).then((e) => {
              n[a] = e;
            })
          );
    } else n[a] = o;
  }
  return (i.length > 0 && (yield Promise.all(i)), n);
}
function Jp(e, t, n) {
  let r = e.value.length,
    i = t.value.length;
  if (r < i) return -1;
  if (r > i) return 1;
  for (let i = 0; i < r; i++) {
    let r = e.value[i],
      a = t.value[i],
      o = wm(r, a, n);
    if (o !== 0) return o;
  }
  return 0;
}
function Yp(e, t) {
  switch (t.type) {
    case `array`:
      return Xp(e, t);
    case `boolean`:
      return Qp(e);
    case `color`:
      return tm(e);
    case `date`:
      return rm(e);
    case `enum`:
      return am(e);
    case `file`:
      return sm(e);
    case `link`:
      return lm(e);
    case `number`:
      return dm(e);
    case `object`:
      return mm(e, t);
    case `responsiveimage`:
      return gm(e);
    case `richtext`:
      return vm(e);
    case `string`:
      return Sm(e);
    case `vectorsetitem`:
      return bm(e);
    case `unknown`:
      return e;
    default:
      H(t, `Unsupported cast`);
  }
}
function Xp(e, t) {
  return e?.type === `array`
    ? { type: `array`, value: e.value.map((e) => Yp(e, t.definition)) }
    : null;
}
function Zp(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function Qp(e) {
  switch (e?.type) {
    case `boolean`:
      return e;
    case `number`:
    case `string`:
      return { type: `boolean`, value: !!e.value };
  }
  return null;
}
function $p(e) {
  return Qp(e)?.value ?? !1;
}
function em(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function tm(e) {
  return e?.type === `color` ? e : null;
}
function nm(e, t) {
  let n = new Date(e.value),
    r = new Date(t.value);
  return n < r ? -1 : +(n > r);
}
function rm(e) {
  switch (e?.type) {
    case `date`:
      return e;
    case `number`:
    case `string`: {
      let t = new Date(e.value);
      return Je(t) ? { type: `date`, value: t.toISOString() } : null;
    }
  }
  return null;
}
function im(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function am(e) {
  switch (e?.type) {
    case `enum`:
      return e;
    case `string`:
      return { type: `enum`, value: e.value };
  }
  return null;
}
function om(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function sm(e) {
  return e?.type === `file` ? e : null;
}
function cm(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function lm(e) {
  switch (e?.type) {
    case `link`:
      return e;
    case `string`:
      try {
        let { protocol: t } = new URL(e.value);
        return t === `http:` || t === `https:` ? { type: `link`, value: e.value } : null;
      } catch {
        return null;
      }
  }
  return null;
}
function um(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function dm(e) {
  switch (e?.type) {
    case `number`:
    case `string`: {
      let t = Number(e.value);
      return Number.isFinite(t) ? { type: `number`, value: t } : null;
    }
  }
  return null;
}
function fm(e) {
  return dm(e)?.value ?? null;
}
function pm(e, t, n) {
  let r = Object.keys(e.value).sort(),
    i = Object.keys(t.value).sort();
  if (r.length < i.length) return -1;
  if (r.length > i.length) return 1;
  for (let a = 0; a < r.length; a++) {
    let o = r[a],
      s = i[a];
    if (o < s) return -1;
    if (o > s) return 1;
    let c = wm(e.value[o] ?? null, t.value[s] ?? null, n);
    if (c !== 0) return c;
  }
  return 0;
}
function mm(e, t) {
  if (e?.type === `object`) {
    let n = {},
      r = Object.entries(t.definitions);
    for (let [t, i] of r) n[t] = Yp(e.value[t] ?? null, i);
    return { type: `object`, value: n };
  }
  return null;
}
function hm(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function gm(e) {
  return e?.type === `responsiveimage` ? e : null;
}
function _m(e, t) {
  let n = e.value,
    r = t.value;
  return n < r ? -1 : +(n > r);
}
function vm(e) {
  return e?.type === `richtext` ? e : null;
}
function ym(e, t) {
  let n = e.value,
    r = t.value;
  return n < r ? -1 : +(n > r);
}
function bm(e) {
  return e?.type === `vectorsetitem` ? e : null;
}
function xm(e, t, n) {
  let r = e.value,
    i = t.value;
  return (
    n.type === 0 && ((r = e.value.toLowerCase()), (i = t.value.toLowerCase())),
    r < i ? -1 : +(r > i)
  );
}
function Sm(e) {
  switch (e?.type) {
    case `string`:
      return e;
    case `number`:
      return { type: `string`, value: String(e.value) };
  }
  return null;
}
function Cm(e) {
  return Sm(e)?.value ?? null;
}
function wm(e, t, n) {
  if (Ke(e) || Ke(t)) return (V(e === t), 0);
  switch (e.type) {
    case `array`:
      return (V(e.type === t.type), Jp(e, t, n));
    case `boolean`:
      return (V(e.type === t.type), Zp(e, t));
    case `color`:
      return (V(e.type === t.type), em(e, t));
    case `date`:
      return (V(e.type === t.type), nm(e, t));
    case `enum`:
      return (V(e.type === t.type), im(e, t));
    case `file`:
      return (V(e.type === t.type), om(e, t));
    case `link`:
      return (V(e.type === t.type), cm(e, t));
    case `number`:
      return (V(e.type === t.type), um(e, t));
    case `object`:
      return (V(e.type === t.type), pm(e, t, n));
    case `responsiveimage`:
      return (V(e.type === t.type), hm(e, t));
    case `richtext`:
      return (V(e.type === t.type), _m(e, t));
    case `vectorsetitem`:
      return (V(e.type === t.type), ym(e, t));
    case `string`:
      return (V(e.type === t.type), xm(e, t, n));
    default:
      H(e);
  }
}
async function Tm(e, t) {
  return Tp(e) ? (await e.preload(t), e.read(t)) : e;
}
function Em(e, t) {
  if (Ep(e)) {
    let n = Mp(e) + (t?.id ?? `default`),
      r = gw.get(n);
    if (r) return r;
    let i = new hw(e, t);
    return (gw.set(n, i), i);
  }
  if (Dp(e)) return e;
  if (Op(e)) {
    for (; t; ) {
      let n = e.collectionByLocaleId[t.id];
      if (n) return n;
      t = t.fallback;
    }
    return e.collectionByLocaleId.default;
  }
  H(e, `Unsupported collection type`);
}
function Dm(e) {
  return e;
}
function Om(e) {
  return Ve(e.getHash);
}
function J(e, ...t) {
  let n = `${e}(`;
  for (let e = 0; e < t.length; e++) {
    e > 0 && (n += `, `);
    let r = t[e];
    B(r) && Om(r) ? (n += r.getHash()) : (n += JSON.stringify(r) ?? ``);
  }
  return Dm(`${n})`);
}
function km(e, t) {
  return { collectionId: Mp(e), pointer: t };
}
function Am(e) {
  return B(e) && R(e.collectionId);
}
function jm(e, t) {
  return { collectionId: Mp(e), pointer: t };
}
function Mm(e) {
  return B(e) && R(e.collectionId);
}
function Nm(e, t) {
  let n = /* @__PURE__ */ new Map();
  function r(e) {
    if (B(e)) {
      if (e.type === `Collection` && Cp(e.data)) {
        let r = Em(e.data, t),
          i = Mp(r);
        n.set(i, r);
      } else
        for (let t in e) {
          let n = e[t];
          r(n);
        }
    } else if (Ue(e)) for (let t of e) r(t);
  }
  return (r(e), n);
}
function Pm(e) {
  return e;
}
function Fm(e) {
  return e;
}
function Im(e) {
  return e;
}
function Lm() {
  return 25;
}
function Rm() {
  return 12500;
}
function zm(e) {
  let t = { type: `All` };
  return Array.from({ length: e }, () => t);
}
function Bm(e) {
  return e;
}
function Vm(e, t) {
  if (e) return;
  if (typeof t == `function`)
    try {
      t = t();
    } catch {
      t = `(assert message threw)`;
    }
  typeof t == `string` && t.length > 2048 && (t = t.slice(0, 2048) + `…`);
  let n = new wT(t ? `Assertion Error: ` + t : `Assertion Error`);
  if (n.stack)
    try {
      let e = n.stack.split(`
`);
      e[1]?.includes(`assert`)
        ? (e.splice(1, 1),
          (n.stack = e.join(`
`)))
        : e[0]?.includes(`assert`) &&
          (e.splice(0, 1),
          (n.stack = e.join(`
`)));
    } catch {}
  throw n;
}
function Hm(e) {
  let t = /* @__PURE__ */ new Set();
  if (!e) return t;
  Vm(e.type === `array`, () => `ScalarIntersection expects an array, got: ${e.type}`);
  for (let n of e.value)
    n &&
      (Vm(
        n.type === `string`,
        () => `ScalarIntersection expects an array of strings, got an array with: ${n.type}`
      ),
      t.add(n.value));
  return t;
}
function Um(e, t) {
  switch (e?.type) {
    case `array`:
      for (let n of e.value) Um(n, t);
      return;
    case `object`:
      for (let n in e.value) Um(e.value[n], t);
      return;
    case `richtext`:
      t.preloadRichTextValue(e);
      return;
    case `vectorsetitem`:
      t.preloadVectorSetItemValue(e);
      return;
  }
}
function Wm(e) {
  return e.collection ? `"${e.collection}"."${e.name}"` : `"${e.name}"`;
}
function Gm(e) {
  return typeof e.value == `string` ? `'${e.value}'` : e.value;
}
function Km(e) {
  return `${e.functionName}(${e.arguments.map((e) => Zm(e)).join(`, `)})`;
}
function qm(e) {
  let t = `CASE`;
  e.value && (t += ` ${Zm(e.value)}`);
  for (let n of e.conditions) t += ` WHEN ${Zm(n.when)} THEN ${Zm(n.then)}`;
  return (e.else && (t += ` ELSE ${Zm(e.else)}`), (t += ` END`), t);
}
function Jm(e) {
  let t = Zm(e.value);
  return `${e.operator.toUpperCase()} ${t}`;
}
function Ym(e) {
  let t = Zm(e.left),
    n = Zm(e.right);
  return `${t} ${e.operator.toUpperCase()} ${n}`;
}
function Xm(e) {
  return `CAST(${Zm(e.value)} as ${e.dataType})`;
}
function Zm(e) {
  switch (e.type) {
    case `Identifier`:
      return Wm(e);
    case `LiteralValue`:
      return Gm(e);
    case `FunctionCall`:
      return Km(e);
    case `Case`:
      return qm(e);
    case `UnaryOperation`:
      return Jm(e);
    case `BinaryOperation`:
      return Ym(e);
    case `TypeCast`:
      return Xm(e);
    case `Select`:
      return `${nh(e)}`;
    default:
      H(e);
  }
}
function Qm(e) {
  return Dp(e.data)
    ? `Collection`
    : e.alias
      ? `"${e.data.displayName}" AS "${e.alias}"`
      : `"${e.data.displayName}"`;
}
function $m(e) {
  let t = `${eh(e.left)} LEFT JOIN ${eh(e.right)}`;
  return (e.constraint && (t += ` ON ${Zm(e.constraint)}`), t);
}
function eh(e) {
  switch (e.type) {
    case `Collection`:
      return Qm(e);
    case `LeftJoin`:
      return $m(e);
    default:
      H(e);
  }
}
function th(e) {
  let t = ``;
  return (
    e.split(/\s+/u).forEach((e) => {
      e !== `` &&
        ([`SELECT`, `FROM`, `WHERE`, `ORDER`, `LIMIT`, `OFFSET`].includes(e)
          ? (t += `\n${e}`)
          : [`AND`, `OR`].includes(e)
            ? (t += `\n\t${e}`)
            : (t += ` ${e}`));
    }),
    t.trim()
  );
}
function nh(e) {
  let t = ``;
  return (
    (t += `SELECT ${e.select
      .map((e) => {
        let t = Zm(e);
        return e.alias ? `${t} AS "${e.alias}"` : t;
      })
      .join(`, `)}`),
    (t += ` FROM ${eh(e.from)}`),
    e.where && (t += ` WHERE ${Zm(e.where)}`),
    e.orderBy &&
      (t += ` ORDER BY ${e.orderBy.map((e) => `${Zm(e)} ${e.direction ?? `asc`}`).join(`, `)}`),
    e.limit && (t += ` LIMIT ${Zm(e.limit)}`),
    e.offset && (t += ` OFFSET ${Zm(e.offset)}`),
    th(t)
  );
}
function rh(e) {
  if (h === void 0) return;
  let t = ri()?.paginationInfo?.[e]?.currentPage;
  return typeof t == `number` ? t : void 0;
}
function ih(e, t) {
  return e ? 1 : (rh(t) ?? 1);
}
function ah(e, t, n, r = !1) {
  return sh(oh(n, r), Math.ceil(e / t));
}
function oh(e, t) {
  let { isInitialNavigation: n = !0 } = hn(),
    [r, i] = m(),
    a = rh(e),
    o = j(n ? a : void 0),
    [c, l] = te(() => ih(n, e)),
    u = j(c);
  _(
    function () {
      if (!n) return;
      let e = o.current;
      e === void 0 || e === u.current ? (o.current = void 0) : ((u.current = e), s(() => l(e)));
    },
    [n]
  );
  let d = w(
      (t) => {
        let n = o.current;
        (n === void 0 || n === u.current) && ((o.current = void 0), yi(e, t));
      },
      [e]
    ),
    f = Gu(),
    p = j(!1);
  return {
    currentPage: c,
    isLoading: r,
    loadNextPage: w(
      async (e) => {
        if (!f && !(u.current >= e) && !p.current) {
          p.current = !0;
          try {
            if ((await tv({ priority: `user-blocking`, continueAfter: `paint` }), u.current >= e))
              return;
            let n = Math.min(u.current + 1, e);
            ((u.current = n),
              (t ? i : s)(() => {
                l(n);
              }));
          } finally {
            p.current = !1;
          }
        }
      },
      [t, f]
    ),
    persistToHistory: d,
  };
}
function sh({ currentPage: e, isLoading: t, loadNextPage: n, persistToHistory: r }, i) {
  let a = d(() => ({ currentPage: e, hasNextPage: e < i, totalPages: i, isLoading: t }), [e, i, t]);
  return (
    Dv(() => {
      r(a);
    }, [r, a]),
    { paginationInfo: a, loadMore: w(() => n(i), [n, i]) }
  );
}
function ch(e) {
  let { activeLocale: t } = Tr();
  return zT.get(e, t).use();
}
function lh(e) {
  return ch({ ...e, select: [] }).length;
}
function uh(e, t) {
  let n = Object.entries(e ?? {})
    .filter(([, e]) => !(Ge(e) || B(e)))
    .map(([e, n]) => ({
      type: `BinaryOperation`,
      operator: `==`,
      left: {
        type: `TypeCast`,
        value: { type: `Identifier`, name: e, collection: t },
        dataType: `STRING`,
      },
      right: { type: `LiteralValue`, value: String(n) },
    }));
  return n.length === 0
    ? { type: `LiteralValue`, value: !1 }
    : n.reduce((e, t) => ({ type: `BinaryOperation`, operator: `and`, left: e, right: t }));
}
function dh(e) {
  let t = j(e);
  return (
    o(() => {
      t.current = e;
    }, [e]),
    Ei((...e) => {
      let n = t.current;
      return n(...e);
    }, [])
  );
}
function fh(e, t) {
  (e.forEach((e) => clearTimeout(e)),
    e.clear(),
    t.forEach((e) => e?.(`Callback cancelled by variant change`)),
    t.clear());
}
function ph() {
  return /* @__PURE__ */ new Set();
}
function mh(e) {
  let t = xo(ph),
    n = xo(ph);
  return (
    _c(() => () => fh(n, t)),
    _(() => () => fh(n, t), [n, t]),
    _(() => {
      fh(n, t);
    }, [e]),
    j({
      activeVariantCallback:
        (e) =>
        async (...n) =>
          new Promise((r, i) => {
            (t.add(i), e(...n).then(r));
          }).catch(() => {}),
      delay: async (e, t) => {
        (await new Promise((e) => {
          n.add(globalThis.setTimeout(() => e(!0), t));
        }),
          e());
      },
    }).current
  );
}
function hh(e, t, n) {
  return p.useCallback(
    (r) => (!n || !e ? {} : t ? Object.assign({}, n[e]?.[r], n[t]?.[r]) : n[e]?.[r] || {}),
    [e, t, n]
  );
}
function gh(e) {
  for (let [t, n] of Object.entries(e)) if (Et.matchMedia(n).matches) return t;
}
function _h(e) {
  let t = [];
  for (let { hash: n, mediaQuery: r } of e) r && Et.matchMedia(r).matches && t.push(n);
  if (t.length > 0) return t;
  let n = e[0]?.hash;
  if (n) return [n];
}
function vh(e, t, n = !0) {
  let r = l(rx),
    i = To(),
    a = et(),
    o = rr() && (!i || a),
    c = j(o ? (gh(t) ?? e) : e),
    u = j(n && r ? e : c.current),
    d = Ts(),
    f = de(),
    p = w(
      (e) => {
        if (e !== c.current || e !== u.current) {
          function t() {
            ((c.current = u.current = e),
              s(() => {
                d();
              }));
          }
          i
            ? t()
            : f(() => {
                t();
              });
        }
      },
      [f, d, i]
    );
  return (
    Dv(() => {
      i && p(a ? (gh(t) ?? e) : e);
    }, [e, a, i, t, p]),
    Dv(() => {
      n && r === !0 && p(c.current);
    }, []),
    _(() => {
      if (!o || a) return;
      let e = [];
      for (let [n, r] of Object.entries(t)) {
        let t = Et.matchMedia(r),
          i = (e) => {
            e.matches && p(n);
          };
        (yh(t, i), e.push([t, i]));
      }
      let n = gh(t);
      return (n && p(n), () => e.forEach(([e, t]) => bh(e, t)));
    }, [a, t, p, o]),
    [c.current, u.current]
  );
}
function yh(e, t) {
  e.addEventListener ? e.addEventListener(`change`, t) : e.addListener(t);
}
function bh(e, t) {
  e.removeEventListener ? e.removeEventListener(`change`, t) : e.removeListener(t);
}
function xh(e) {
  setTimeout(e, 1);
}
function Sh(e) {
  let t = /* @__PURE__ */ new Set(),
    n = _h(e);
  if (n)
    for (let e of n)
      for (let n of document.querySelectorAll(`.hidden-` + e))
        (Ch(n.previousSibling) && t.add(n.previousSibling), n.parentNode?.removeChild(n));
  (xt ? Et.requestIdleCallback : xh)(() => {
    document.querySelector(BT)?.remove();
  });
  for (let e of document.querySelectorAll(`.ssr-variant:empty`))
    (Ch(e.previousSibling) && t.add(e.previousSibling), e.parentNode?.removeChild(e));
  for (let e of t)
    wh(e.nextSibling) && (e.parentNode?.removeChild(e.nextSibling), e.parentNode?.removeChild(e));
}
function Ch(e) {
  return e?.nodeType === Node.COMMENT_NODE && e.textContent === `$`;
}
function wh(e) {
  return e?.nodeType === Node.COMMENT_NODE && e.textContent === `/$`;
}
function Th() {
  let e = _n(),
    { activeLocale: t } = Tr(),
    n = d(
      () =>
        zi(e, {
          currentRoutePath: e?.path,
          currentRoutePathLocalized: e?.pathLocalized,
          currentPathVariables: e?.pathVariables,
          preserveQueryParams: !1,
          relative: !1,
          siteCanonicalURL: void 0,
          localeId: t?.id,
        }),
      [e, t?.id]
    );
  return p.useCallback(
    (e) => {
      if (!e) return;
      let t = `${n}-${e}`,
        r = VT.get(t);
      if (r) return r;
      let i = x();
      return (VT.set(t, i), i);
    },
    [n]
  );
}
function Eh(e, t) {
  if (e[t]) return e[t];
  if (!(t in e)) return e.default;
}
function Dh(e, t) {
  if (wo()) return;
  let n = p.useRef(!0),
    r = p.useRef(t);
  (_c((t, i) => {
    let a = t && !i;
    if (!n.current && a) {
      let t = Eh(r.current, e);
      t && t();
    }
    n.current = a;
  }, []),
    p.useEffect(() => {
      if (n.current) {
        let t = Eh(r.current, e);
        t && t();
      }
    }, [e]));
}
function Oh(e) {
  return B(e) && HT in e && e.page !== void 0;
}
function kh(e, t, n) {
  let { paginationInfo: r, loadMore: i } = ah(lh(e), t, n, !0);
  return {
    paginatedQuery: d(() => {
      let n = t * r.currentPage;
      if (e.limit) {
        if (e.limit.type !== `LiteralValue` || typeof e.limit.value != `number`)
          throw Error(`Unexpected type for query limit`);
        n = Math.min(n, e.limit.value);
      }
      return { ...e, limit: { type: `LiteralValue`, value: n } };
    }, [e, t, r]),
    paginationInfo: r,
    loadMore: i,
  };
}
function Ah(e, t) {
  return `${e}-${t}`;
}
function jh(e, t) {
  let n = e.indexOf(t) + 1;
  n >= e.length && (n = 0);
  let r = e[n];
  return (V(r !== void 0, `nextVariant should be defined`), r);
}
function Mh(e, t) {
  if (e) {
    if (t) {
      let n = e[t];
      if (n) return n;
    }
    return e.default;
  }
}
function Nh(e, t, n, r, i) {
  let { hover: a, pressed: o, loading: s, error: c } = e || {};
  if (c && i) return `error`;
  if (s && r) return `loading`;
  if (o && n) return `pressed`;
  if (a && t) return `hover`;
}
function Ph(e, t) {
  return t[e] || `framer-v-${e}`;
}
function Fh(e, t, n) {
  return e && n.has(e) ? e : t;
}
function Ih() {
  let e = j(),
    t = j(),
    n = w(() => {
      e.current &&
        (document.removeEventListener(`visibilitychange`, e.current),
        (e.current = void 0),
        (t.current = void 0));
    }, []);
  return (
    _(
      () => () => {
        n();
      },
      [n]
    ),
    w(
      (r) => {
        if (!document.hidden) {
          (r(), n());
          return;
        }
        if (((t.current = r), e.current)) return;
        let i = () => {
          document.hidden || (t.current?.(), n());
        };
        ((e.current = i), document.addEventListener(`visibilitychange`, i));
      },
      [n]
    )
  );
}
function Lh() {
  let e = j(),
    t = j(!1),
    n = j(),
    r = l(Bb);
  return (
    _(
      () => () => {
        (e.current?.(), (n.current = void 0), (e.current = void 0));
      },
      []
    ),
    w(
      (i, a) => {
        if (!a?.current || t.current) {
          i();
          return;
        }
        if (((n.current = i), e.current)) return;
        let o = !1;
        e.current = lc(r, `undefined`, a.current, null, (e) => {
          ((t.current = e.isIntersecting),
            !o &&
              ((o = !0),
              queueMicrotask(() => {
                ((o = !1), t.current && n.current?.());
              })));
        });
      },
      [r]
    )
  );
}
function Rh(e) {
  let t = Ih(),
    n = Lh();
  return w(
    (r, i = !1) => {
      bt ? r() : t(i && e ? () => n(r, e) : r);
    },
    [t, n, e]
  );
}
async function zh() {
  return new Promise((e) => {
    let t = e;
    (setTimeout(() => {
      t && (performance.mark(`wait-for-click-fallback`), t());
    }, 150),
      (GT = () => {
        (e(), (t = void 0));
      }));
  });
}
function Bh(e) {
  e.button === 0 && (performance.mark(`pointerdown-listener`), (WT = zh()));
}
function Vh() {
  (performance.mark(`click-received-listener`), (WT = void 0), GT?.(), (GT = void 0));
}
function Hh(e = !1) {
  _(() => {
    e &&
      (document.addEventListener(`pointerup`, Bh, !0),
      document.__proto__.addEventListener.call(document, `click`, Vh, !0));
  }, [e]);
}
function Uh({
  variant: e,
  defaultVariant: t,
  transitions: n,
  enabledGestures: r,
  cycleOrder: i = [],
  variantProps: a = {},
  variantClassNames: o = {},
  ref: c,
}) {
  let l = Ts(),
    u = Gu(),
    f = xo(() => new Set(i));
  Hh(dS().yieldOnTap);
  let p = Rh(c),
    m = j({
      isHovered: !1,
      isHoveredHasUpdated: !1,
      isPressed: !1,
      isPressedHasUpdated: !1,
      isError: !1,
      hasPressedVariants: !0,
      baseVariant: Fh(e, t, f),
      lastVariant: e,
      gestureVariant: void 0,
      loadedBaseVariant: {},
      defaultVariant: t,
      enabledGestures: r,
      cycleOrder: i,
      transitions: n,
    }),
    h = w(
      (e) => {
        let {
            isHovered: t,
            isPressed: n,
            isError: r,
            enabledGestures: i,
            defaultVariant: a,
          } = m.current,
          o = Fh(e, a, f),
          s = Nh(i?.[o], t, n, !1, r);
        return [o, s ? Ah(o, s) : void 0];
      },
      [f]
    ),
    g = w(
      async (e, t, n, r, i = !1, a = !1) => {
        let [o, c] = h(r);
        if (o === e && c === t) return;
        (a && (m.current.isError = !1),
          (m.current.baseVariant = o || n),
          (m.current.gestureVariant = c));
        let u = dS().yieldOnTap && m.current.isPressedHasUpdated;
        (u &&
          WT &&
          (performance.mark(`wait-for-tap-start`),
          await WT,
          performance.measure(`wait-for-tap`, `wait-for-tap-start`)),
          u &&
            (performance.mark(`yield-on-tap-start`),
            await tv({ priority: `user-blocking`, continueAfter: `paint` }),
            performance.measure(`yield-on-tap`, `yield-on-tap-start`)));
        let {
          isHovered: d,
          isPressed: f,
          isHoveredHasUpdated: g,
          isPressedHasUpdated: _,
        } = m.current;
        d || g || f || _ ? s(l) : p(() => s(l), i);
      },
      [h, l, p]
    ),
    _ = w(
      ({ isHovered: e, isPressed: t, isError: n }) => {
        e && !u && dS().disableHoverOnMobile && !Mu() && (e = !1);
        let r = t !== m.current.isPressed,
          i = e !== m.current.isHovered;
        (e !== void 0 && (m.current.isHovered = e),
          t !== void 0 && (m.current.isPressed = t),
          n !== void 0 && (m.current.isError = n));
        let { baseVariant: a, gestureVariant: o, defaultVariant: s } = m.current;
        ((m.current.isPressedHasUpdated = r),
          (m.current.isHoveredHasUpdated = i),
          g(a, o, s, a, !1));
      },
      [g, u]
    ),
    v = w(
      (e, t = !1) => {
        let { defaultVariant: n, cycleOrder: r, baseVariant: i, gestureVariant: a } = m.current,
          o = e === UT ? jh(r || [], i || n) : e;
        g(i, a, n, o, t, !0);
      },
      [g]
    ),
    y = w(() => {
      let { baseVariant: e } = m.current;
      ((m.current.loadedBaseVariant[e] = !0), p(() => s(l), !0));
    }, [l, p]);
  if (e !== m.current.lastVariant) {
    let [t, n] = h(e);
    ((m.current.lastVariant = t),
      (t !== m.current.baseVariant || n !== m.current.gestureVariant) &&
        ((m.current.baseVariant = t), (m.current.gestureVariant = n)));
  }
  let {
      baseVariant: b,
      gestureVariant: x,
      defaultVariant: S,
      enabledGestures: C,
      isHovered: T,
      isPressed: E,
      isError: D,
      loadedBaseVariant: O,
    } = m.current,
    k = hh(m.current.baseVariant, m.current.gestureVariant, a);
  return d(() => {
    let e = [];
    b !== S && e.push(b);
    let t = C?.[b]?.loading,
      n = !D && !u && !!t && !O[b],
      r = n ? Ah(b, `loading`) : x;
    r && e.push(r);
    let i = C?.[b],
      a = { onMouseEnter: () => _({ isHovered: !0 }), onMouseLeave: () => _({ isHovered: !1 }) };
    return (
      i?.pressed &&
        Object.assign(a, {
          onTapStart: () => _({ isPressed: !0 }),
          onTapCancel: () => _({ isPressed: !1 }),
          onTap: () => _({ isPressed: !1 }),
        }),
      {
        variants: e,
        baseVariant: b,
        gestureVariant: r,
        isLoading: n,
        transition: Mh(m.current.transitions, b),
        setVariant: v,
        setGestureState: _,
        clearLoadingGesture: y,
        addVariantProps: k,
        gestureHandlers: a,
        classNames: bl(Ph(b, o), Nh(i, T, E, n, D)),
      }
    );
  }, [b, x, T, E, O, k, v, S, C, _, y, o]);
}
function Wh(e, { scopeId: t, nodeId: n, override: r, inComponentSlot: i }) {
  if (dS().disableCustomCode) return e;
  if (!gu()) return Kh(e, r, t, n);
  let a = Gh(e, r, t, n),
    o = !1;
  function s(r, s) {
    let c = bu();
    if (Ou(t, c?.scopeId, c?.level, i ?? !1))
      return a.status === `success`
        ? /* @__PURE__ */ O(Tv.Provider, {
            value: n,
            children: /* @__PURE__ */ O(_u, {
              getErrorMessage: Tu.bind(null, t, n),
              fallback: /* @__PURE__ */ O(e, { ...r, ref: s }),
              children: /* @__PURE__ */ O(a.Component, { ...r, ref: s }),
            }),
          })
        : ((o ||= (hu(a.error), hu(Tu(t, n)), mu(a.error), !0)),
          /* @__PURE__ */ O(e, { ...r, ref: s }));
    if (a.status === `success`)
      return /* @__PURE__ */ O(Tv.Provider, {
        value: n,
        children: /* @__PURE__ */ O(a.Component, { ...r, ref: s }),
      });
    throw a.error;
  }
  return p.forwardRef(s);
}
function Gh(e, t, n, r) {
  try {
    return { status: `success`, Component: Kh(e, t, n, r) };
  } catch (e) {
    return { status: `error`, error: e };
  }
}
function Kh(e, t, n, r) {
  let i = KT.get(t);
  i || ((i = /* @__PURE__ */ new WeakMap()), KT.set(t, i));
  let a = i.get(e);
  a || ((a = /* @__PURE__ */ new Map()), i.set(e, a));
  let o = `${n}:${r}`;
  if (a.has(o)) return a.get(o);
  let s = t(e);
  return (a.set(o, s), s);
}
function qh(e, t, n) {
  let r = [],
    i = Gl(e, t, (e) => r.unshift(e, e));
  if (n) {
    let e = i[i.length - 1];
    if (!z(e)) return YT;
    (i.push(e + 1), r.push(-1));
  }
  let a = i[0];
  return z(a)
    ? a <= 1
      ? { inputRange: i, outputRange: r }
      : { inputRange: [0, Math.max(a - 1, 0), ...i], outputRange: [-1, -1, ...r] }
    : YT;
}
function Jh(e, t, n, r = ZT) {
  let [i, a] = p.useState(e),
    [o, s] = p.useState(e);
  return (
    t && e !== o && (s(e), a(e)),
    [
      i,
      a,
      p.useCallback(
        (e) => {
          qi(e) ||
            (t && a(r(e)),
            n &&
              p.startTransition(() => {
                n(e);
              }));
        },
        [r, n, t]
      ),
    ]
  );
}
function Yh(e, t) {
  return !e || t !== `date` ? e : e.includes(`T`) ? e.split(`T`)[0] : e;
}
function Xh() {
  return /* @__PURE__ */ O(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    width: `8`,
    height: `8`,
    viewBox: `0 0 8 8`,
    "aria-hidden": `true`,
    children: /* @__PURE__ */ O(`path`, {
      d: `m1.5 6.5 5-5M6.5 6.5l-5-5`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.5`,
      strokeLinecap: `round`,
    }),
  });
}
function Zh(e, t) {
  _(() => {
    function n(n) {
      n.key === `Escape` && e && (n.preventDefault(), n.stopPropagation(), t());
    }
    return (h.addEventListener(`keyup`, n), () => h.removeEventListener(`keyup`, n));
  }, [e, t]);
}
function Qh(e, t, n, r) {
  let i = h.innerHeight - r,
    a = Math.min(h.innerWidth - n, t),
    o = i / e;
  return Math.min(a, o);
}
function $h(e, { width: t, height: n }) {
  if (!e.src || !e.srcSet) return;
  let r = new h.Image();
  return (
    (r.src = e.src),
    (r.srcset = e.srcSet),
    (r.sizes = e.sizes || ``),
    (r.width = t),
    (r.height = n),
    r.decode()
  );
}
function eg() {
  return (
    document.getElementById(`template-overlay`) ??
    document.getElementById(`overlay`) ??
    document.body
  );
}
function tg(e, t) {
  return z(e) ? e : (t ?? 0);
}
function ng(e) {
  return tg(e?.paddingTop, e?.padding) + tg(e?.paddingBottom, e?.padding);
}
function rg(e) {
  return tg(e?.paddingLeft, e?.padding) + tg(e?.paddingRight, e?.padding);
}
function ig(e, t) {
  return !e || !t?.src ? t : { ...t, sizes: `min(100vw, ${e.maxWidth - rg(e)}px)`, srcSet: void 0 };
}
function ag(e) {
  if (!e) return !1;
  for (let t in e) {
    if (!(t in cE)) continue;
    let n = cE[t],
      r = e[t];
    if (z(n) && z(r) && n !== r) return !0;
  }
  return !1;
}
function og(e) {
  let t = le.get(e.current);
  if (!t) return !1;
  if (ag(t.projection?.latestValues)) return !0;
  let n = t.projection?.path;
  if (!n || n.length === 0) return !1;
  for (let e of n) if (ag(e.latestValues)) return !0;
  return !1;
}
function sg(e) {
  return k(function ({ lightbox: t, lightboxClassName: n, onClick: r, ...i }, o) {
    let u = l(be),
      f = l(qT),
      p = !!f,
      m = f?.stop,
      h = j(null),
      g = o ?? h,
      y = j(),
      b = d(() => ig(t, i.background), [t, i.background]),
      [x, S] = te(!1),
      [T, D] = te(),
      k = w(() => {
        t &&
          (x
            ? s(() => {
                S(!0);
              })
            : L.read(() => {
                if (!g.current) return;
                let e = getComputedStyle(g.current),
                  n =
                    g.current.getAttribute(`data-border`) === `true`
                      ? getComputedStyle(g.current, `::after`)
                      : void 0,
                  r = g.current.offsetWidth ?? 1,
                  i = g.current.offsetHeight ?? 1,
                  a = og(g) || p ? { duration: 0 } : t.transition;
                s(() => {
                  (D({
                    borderRadius: e.borderRadius,
                    aspectRatio: r / (i || 1),
                    borderTop: n?.borderTopWidth,
                    borderRight: n?.borderRightWidth,
                    borderBottom: n?.borderBottomWidth,
                    borderLeft: n?.borderLeftWidth,
                    borderStyle: n?.borderStyle,
                    borderColor: n?.borderColor,
                    transition: a,
                    imageRendering: e.imageRendering,
                    filter: e.filter,
                  }),
                    S(!0),
                    m?.());
                });
              }));
      }, [t, x, g, m, p]),
      ee = T?.aspectRatio ?? 1,
      A = dh(() => {
        if (!t || !b?.src) return;
        let e = y.current?.[b.src];
        if (e) return e;
        let n = Qh(ee, t.maxWidth, rg(t), ng(t)),
          r = $h(b, { width: n, height: n * ee });
        return ((y.current = { [b.src]: r }), r);
      }),
      ne = w(
        async (e) => {
          (r?.(e), !x && t && b && (await A(), k()));
        },
        [r, k, x, b, t, A]
      ),
      re = w((e) => {
        (e?.stopPropagation(),
          s(() => {
            S(!1);
          }));
      }, []);
    (Zh(x, re),
      _(() => {
        if (!t) return;
        let e;
        function n() {
          e = setTimeout(() => {
            A();
          }, 50);
        }
        function r() {
          clearTimeout(e);
        }
        let i = g.current;
        return (
          i?.addEventListener(`mouseenter`, n),
          i?.addEventListener(`mouseleave`, r),
          i?.addEventListener(`pointerdown`, A),
          () => {
            (r(),
              i?.removeEventListener(`mouseenter`, n),
              i?.removeEventListener(`mouseleave`, r),
              i?.removeEventListener(`pointerdown`, A));
          }
        );
      }, [A, g, t]));
    let ie = a(),
      ae = T?.transition ?? i.transition ?? u.transition,
      M = T?.borderRadius,
      oe = T?.imageRendering,
      se = T?.filter,
      ce = T?.borderTop,
      le = T?.borderRight,
      ue = T?.borderBottom,
      de = T?.borderLeft,
      fe = T?.borderStyle,
      pe = T?.borderColor,
      me = !!(ce || le || ue || de || fe || pe),
      he = me
        ? {
            "--border-top-width": ce,
            "--border-right-width": le,
            "--border-bottom-width": ue,
            "--border-left-width": de,
            "--border-style": fe,
            "--border-color": pe,
          }
        : void 0,
      ge = { [NS]: i.id, [PS]: `` },
      _e = tg(t?.paddingTop, t?.padding),
      P = tg(t?.paddingBottom, t?.padding),
      ve = tg(t?.paddingLeft, t?.padding),
      F = tg(t?.paddingRight, t?.padding),
      ye = T?.borderRadius ? { ...i.style, borderRadius: T.borderRadius } : i.style,
      xe = x ? (i.layoutDependency ? `${i.layoutDependency}-open` : `open`) : i.layoutDependency,
      I = p && x ? void 0 : (i.layoutId ?? (t ? ie : void 0));
    return /* @__PURE__ */ E(v, {
      children: [
        /* @__PURE__ */ O(e, {
          ...i,
          style: ye,
          onClick: ne,
          layoutId: I,
          ref: g,
          layoutDependency: xe,
          transition: ae,
        }),
        /* @__PURE__ */ O(Ae, {
          onExitComplete: () => {
            s(() => {
              (D(void 0), f?.start());
            });
          },
          children:
            x &&
            t &&
            b &&
            /* @__PURE__ */ O(
              c,
              {
                children: C(
                  /* @__PURE__ */ E(v, {
                    children: [
                      /* @__PURE__ */ O(N.div, {
                        ...ge,
                        className: n,
                        onClick: re,
                        style: {
                          position: `fixed`,
                          inset: 0,
                          zIndex: t.zIndex,
                          backgroundColor: t.backdrop ?? `transparent`,
                        },
                        transition: ae,
                        initial: lE,
                        animate: uE,
                        exit: lE,
                      }),
                      /* @__PURE__ */ O(N.div, {
                        ...ge,
                        className: n,
                        style: {
                          alignItems: `center`,
                          display: `flex`,
                          inset: `${_e}px ${F}px ${P}px ${ve}px`,
                          justifyContent: `center`,
                          pointerEvents: `none`,
                          position: `fixed`,
                          zIndex: t.zIndex,
                        },
                        children: /* @__PURE__ */ O(`div`, {
                          style: {
                            alignItems: `center`,
                            aspectRatio: ee,
                            display: `flex`,
                            justifyContent: `center`,
                            maxHeight: `100%`,
                            position: `relative`,
                            width: `100%`,
                            maxWidth: t.maxWidth,
                          },
                          children: /* @__PURE__ */ O(N.div, {
                            layoutId: I,
                            transition: ae,
                            onClick: k,
                            className: `framer-lightbox-container`,
                            "data-border": me,
                            style: {
                              aspectRatio: ee,
                              borderRadius: M,
                              bottom: 0,
                              position: `absolute`,
                              top: 0,
                              userSelect: `none`,
                              imageRendering: oe,
                              filter: se,
                              ...he,
                            },
                            children: /* @__PURE__ */ O(Fo, {
                              image: b,
                              alt: b.alt,
                              draggable: i.draggable,
                            }),
                          }),
                        }),
                      }),
                    ],
                  }),
                  eg()
                ),
              },
              `backdrop`
            ),
        }),
      ],
    });
  });
}
function cg(e) {
  let t = {};
  for (let n in e) (Re(n) || Iy(n)) && (t[n] = e[n]);
  return t;
}
function lg(e, t) {
  return pE && !t
    ? Document.parseHTMLUnsafe(e)
    : ((fE ??= new DOMParser()), fE.parseFromString(e, t ?? `text/html`));
}
function ug(e) {
  return e
    .replaceAll(`&`, `&amp;`)
    .replaceAll(`<`, `&lt;`)
    .replaceAll(`>`, `&gt;`)
    .replaceAll(`"`, `&quot;`)
    .replaceAll(`'`, `&#39;`);
}
function dg(e, t, n, r) {
  return e.replace(mE, (e, i, a, o, s, c, l) => {
    if (a.toLowerCase() !== `a`) return e;
    let u = s || c,
      d = Zu(u.replace(/&amp;/gu, `&`));
    if (!d?.target) return e;
    let f = t(d.target);
    if (!Oh(f) || !Oh(n)) return e;
    let p = f.path,
      m = n.path;
    if (!p || !m) return e;
    let h = ` data-framer-page-link-target="${d.target}"`,
      g = xn(f, d.element ?? void 0);
    g && (h += ` data-framer-page-link-element="${d.element}"`);
    let _ = $u(u);
    if (!_ || R(_)) return e;
    hd(n, _, r) && (h += ` data-framer-page-link-current`);
    let v = p,
      y = Object.assign({}, r, d.collectionItem?.pathVariables);
    if (
      (Object.keys(y).length > 0 && (v = v.replace(JS, (e, t) => `` + y[t])),
      d.collectionItem?.pathVariables)
    ) {
      let e = new URLSearchParams(d.collectionItem.pathVariables);
      h += ` data-framer-page-link-path-variables="${e}"`;
    }
    return ((v = Mi(m, v)), i + o + `"${ug(v + (g ? `#${g}` : ``))}"` + h + l);
  });
}
function fg(e, t) {
  return e.length === t.length && e.every((e, n) => e === t[n]);
}
function pg(e) {
  switch (e) {
    case `top`:
      return `flex-start`;
    case `center`:
      return `center`;
    case `bottom`:
      return `flex-end`;
  }
}
function mg(e, t, n) {
  let r = j([]);
  fg(r.current, e) ||
    ((r.current = e),
    Vy.fontStore.loadFonts(e).then(({ newlyLoadedFontCount: e }) => {
      t && n.current && U.current() === U.canvas && e > 0 && js(n.current);
    }));
}
function hg() {
  return { current: null };
}
async function gg(e, t) {
  let n = e.current;
  if (n) return n;
  let r,
    i = new Promise((e, n) => {
      ((r = e), t.signal.addEventListener(`abort`, () => n()));
    });
  return (
    Object.defineProperty(e, "current", {
      get() {
        return n;
      },
      set(e) {
        ((n = e), e === null ? t.abort() : r(e));
      },
      configurable: !0,
    }),
    i
  );
}
function _g(e) {
  return e in vE;
}
function vg(e, t) {
  let n = {};
  for (let r in e) {
    if (!_g(r)) continue;
    let i = e[r],
      a = vE[r];
    Ge(i) || Ge(a) || (t && r !== `opacity`) || (n[r] = [i, a]);
  }
  return n;
}
function yg(e, t = `character`, n, r, i) {
  if (r) {
    let t = hg();
    return (n.add(t), /* @__PURE__ */ O(`span`, { ref: t, style: i, children: e }));
  }
  switch (t) {
    case `character`:
    case `line`: {
      let t = e.split(` `),
        r = t.length - 1;
      return t.map((e, t) => {
        let a = t === r,
          o = e.length <= 12;
        return /* @__PURE__ */ E(
          c,
          {
            children: [
              /* @__PURE__ */ O(`span`, {
                style: { ...bE, whiteSpace: o ? `nowrap` : `unset` },
                children: e.match(yE)?.map((e, t) => {
                  let r = hg();
                  return (
                    n.add(r),
                    /* @__PURE__ */ O(`span`, { ref: r, style: i, children: e }, e + t)
                  );
                }),
              }),
              a ? null : ` `,
            ],
          },
          e + t + a
        );
      });
    }
    case `word`: {
      let t = e.split(` `),
        r = t.length - 1;
      return t.map((e, t) => {
        let a = t === r,
          o = hg();
        return (
          n.add(o),
          /* @__PURE__ */ E(
            c,
            {
              children: [
                /* @__PURE__ */ O(`span`, { ref: o, style: i, children: e }),
                a ? null : ` `,
              ],
            },
            e + t + a
          )
        );
      });
    }
    default:
      return e;
  }
}
function bg(e) {
  let t = e.type;
  switch (t) {
    case `appear`:
      return e.tokenization ?? `character`;
    default:
      H(t);
  }
}
function xg(e) {
  let t = [];
  return (
    z(e.x) && t.push(`translateX(${e.x}px)`),
    z(e.y) && t.push(`translateY(${e.y}px)`),
    z(e.scale) && t.push(`scale(${e.scale})`),
    z(e.rotate) && t.push(`rotate(${e.rotate}deg)`),
    z(e.rotateX) && t.push(`rotateX(${e.rotateX}deg)`),
    z(e.rotateY) && t.push(`rotateY(${e.rotateY}deg)`),
    z(e.skewX) && t.push(`skewX(${e.skewX}deg)`),
    z(e.skewY) && t.push(`skewY(${e.skewY}deg)`),
    t.join(` `)
  );
}
function Sg(e, t, n, r) {
  if (!n?.effect) return;
  let i = n.type;
  switch (i) {
    case `appear`:
      switch (n.tokenization) {
        case `element`:
          return !e || !t
            ? void 0
            : {
                opacity: n.effect.opacity,
                filter: r ? void 0 : n.effect.filter,
                transform: r ? void 0 : xg(n.effect),
              };
        default:
          return !e || !t
            ? { ...bE, display: `inline-block` }
            : {
                ...bE,
                display: `inline-block`,
                opacity: n.effect.opacity,
                filter: r ? void 0 : n.effect.filter,
                transform: r ? void 0 : xg(n.effect),
              };
      }
    default:
      H(i);
  }
}
function Cg(e, t, n) {
  let r = xo(() => /* @__PURE__ */ new Set()),
    i = wo(),
    a = n || !i,
    o = ae(),
    s = j({ hasMounted: !1, hasAnimatedOnce: !1, isAnimating: !1, effect: e });
  s.current.effect = e;
  let c = e?.trigger ?? `onMount`,
    l = e?.target,
    u = e?.threshold;
  _(() => {
    if (!a || n) return;
    s.current.hasMounted = !0;
    function e() {
      let { effect: e } = s.current;
      if (
        !a ||
        !e ||
        (e?.repeat !== !0 && s.current.hasAnimatedOnce) ||
        (e?.type === `appear` && s.current.isAnimating)
      )
        return;
      Object.assign(s.current, { hasAnimatedOnce: !0, isAnimating: !0 });
      let t = e.type;
      switch (t) {
        case `appear`: {
          let { transition: t, startDelay: n, repeat: i, tokenization: a } = e,
            c = { current: void 0 };
          return (
            Tg(
              a,
              e.effect,
              r,
              t,
              n,
              i,
              o,
              () => {
                Object.assign(s.current, { isAnimating: !1 });
              },
              c
            ),
            () => c.current?.()
          );
        }
        default:
          H(t);
      }
    }
    switch (c) {
      case `onMount`:
        e();
        return;
      case `onInView`: {
        let n = t?.current;
        return n ? ye(n, e, { amount: u ?? 0 }) : void 0;
      }
      case `onScrollTarget`: {
        let t = l?.ref?.current;
        return t
          ? ye(t, e, {
              amount: u ?? 0,
              root: document,
              margin: l?.offset ? `${l.offset}px 0px 0px 0px` : void 0,
            })
          : void 0;
      }
      default:
        H(c);
    }
  }, [a, r, n, t, l, u, c]);
  let f = !!e,
    p = e ? bg(e) : void 0;
  return d(
    () => ({
      getTokenizer: () => {
        if ((r.clear(), !f)) return;
        let { hasMounted: e, hasAnimatedOnce: t, effect: i } = s.current,
          c = Sg(a, n || wg(e, t, i), s.current.effect, o);
        return {
          text: (e) => yg(e, p, r, o, c),
          props: (e) => {
            if (i?.tokenization !== `element`) return;
            let t = hg();
            return (r.add(t), { ref: t, style: { ...e, ...c } });
          },
        };
      },
      play: () => {
        let { effect: e } = s.current;
        if (!e) return;
        let t = e.type;
        switch (t) {
          case `appear`: {
            let { transition: t, startDelay: n } = e;
            Tg(p, e.effect, r, t, n, !1, o);
            break;
          }
          default:
            H(t);
        }
      },
    }),
    [a, f, r, n, p]
  );
}
function wg(e, t, n) {
  return !(
    (e && n?.trigger === `onMount`) ||
    (t && !n?.repeat && (n?.trigger === `onInView` || n?.trigger === `onScrollTarget`))
  );
}
async function Tg(e = `character`, t, n, r, i = 0, a = !1, o, s, c) {
  let l = vg(t, o),
    u = new AbortController();
  switch ((c && (c.current = () => u.abort()), e)) {
    case `character`:
    case `element`:
    case `word`: {
      let e = await Eg(n, u);
      if (
        e === null ||
        (Me(e, l, { ...r, restDelta: 0.001, delay: he(r?.delay ?? 0, { startDelay: i }) }).then(
          () => s?.()
        ),
        !a || !c)
      )
        return;
      c.current = () => {
        let n = o ? { opacity: t.opacity } : t;
        Me(e, n, { ...r, restDelta: 0.001, delay: he(r?.delay ?? 0, { startDelay: i }) });
      };
      return;
    }
    case `line`: {
      try {
        for (let e of n) await gg(e, u);
      } catch {
        return;
      }
      let e;
      if (
        (L.read(() => {
          ((e = Dg(n)),
            e.length !== 0 &&
              L.update(() => {
                let t = e.map((e, t) =>
                  Me(e, l, { ...r, restDelta: 0.001, delay: i + t * (r?.delay ?? 0) })
                );
                Promise.all(t).then(() => s?.());
              }));
        }),
        !a || !c)
      )
        return;
      c.current = () => {
        if (e.length === 0) return;
        let n = o ? { opacity: t.opacity } : t;
        e.forEach((e, t) => {
          Me(e, n, { ...r, restDelta: 0.001, delay: i + t * (r?.delay ?? 0) });
        });
      };
      return;
    }
    default:
      H(e);
  }
}
async function Eg(e, t) {
  if (e.size === 0) return null;
  let n = [];
  for (let r of e)
    try {
      let e = await gg(r, t);
      e && n.push(e);
    } catch {
      return null;
    }
  return n;
}
function Dg(e) {
  let t = [],
    n = [],
    r = null;
  for (let i of e) {
    if (!i.current) continue;
    let e = i.current.offsetTop,
      a = i.current.offsetHeight;
    (!a || r === null || e === r ? n.push(i.current) : (t.push(n), (n = [i.current])),
      a && (r = e));
  }
  return (t.push(n), t);
}
function Og(e) {
  return e.type === c;
}
function kg(e) {
  return e.type === `br`;
}
function Ag(e, t, n, r, i = {}, a, o = Og(e) ? -1 : 0) {
  let s = u.toArray(e.props.children);
  Ge(n) || (s = s.slice(0, 1));
  let c = !0;
  s = s.map((e) => {
    if (((!D(e) || !kg(e)) && (c = !1), D(e))) return Ag(e, t, n, r, i, a, o + 1);
    let s = Ge(n) ? e : n;
    return R(s) && a ? a.text(s) : s;
  });
  let { "data-preset-tag": l, ...d } = e.props;
  if (R(e.type) || ze(e.type)) {
    let n = Ee(e.type) || e.type,
      f = l || n,
      p = R(f) ? t?.[f] : void 0;
    ((d.className = bl(`framer-text`, d.className, p)),
      a && o === 0 && !c && Object.assign(d, a.props(d.style)));
    let m = n === `h1` || n === `h2` || n === `h3` || n === `h4` || n === `h5` || n === `h6`,
      h = t?.anchor;
    if (m && h) {
      let e = jg(s, i);
      d.id = e;
      let t = bl(`framer-text`, h),
        n = /* @__PURE__ */ O(`a`, { href: `#${e}`, className: t, children: s });
      ((d.style = { ...d.style, scrollMarginTop: r }), (s = [n]));
    }
    f === `ol` &&
      (d.style = {
        ...d.style,
        [Gt]: Ng(d.start ?? 1, u.count(d.children), d.style?.[`--list-style-type`] ?? ``),
      });
  }
  return f(e, d, ...s);
}
function jg(e, t) {
  let n = Si(e.map(Mg).join(``)),
    r = t[n] ?? 0;
  return (r > 0 && (n += `-${r}`), (t[n] = r + 1), n);
}
function Mg(e) {
  return R(e) || z(e)
    ? e.toString()
    : D(e)
      ? Mg(e.props.children)
      : Array.isArray(e)
        ? e.map(Mg).join(``)
        : ``;
}
function Ng(e, t, n) {
  return pt(Number(e) || 1, t, n);
}
function Pg(e) {
  try {
    let t = lg(e).getElementsByTagName(`svg`)[0];
    if (!t) throw Error(`no svg element found`);
    return t;
  } catch {
    return;
  }
}
function Fg(e, t) {
  Lg(e, Ig(t));
}
function Ig(e) {
  return e.replace(/[^\w\-:.]|^[^a-z]+/gi, ``);
}
function Lg(e, t) {
  (Rg(e, t),
    Array.from(e.children).forEach((e) => {
      Lg(e, t);
    }));
}
function Rg(e, t) {
  e.getAttributeNames().forEach((n) => {
    let r = e.getAttribute(n);
    if (!r) return;
    if ((n === `id` && e.setAttribute(n, `${t}_${r}`), n === `href` || n === `xlink:href`)) {
      let [i, a] = r.split(`#`);
      if (i) return;
      e.setAttribute(n, `#${t}_${a}`);
      return;
    }
    let i = `url(#`;
    if (r.includes(i)) {
      let a = r.replace(i, `${i}${t}_`);
      e.setAttribute(n, a);
    }
  });
}
function zg(e) {
  if (!e) return;
  let t = /(-?[\d.]+)([a-z%]*)/u.exec(e);
  if (t?.[1] !== void 0 && t?.[2] !== void 0 && !t[2]?.startsWith(`%`))
    return Math.round(parseFloat(t[1]) * (NE[t[2]] || 1));
}
function Bg(e) {
  let t = zg(e.getAttribute(`width`)),
    n = zg(e.getAttribute(`height`));
  if (typeof t == `number` && typeof n == `number` && !(t <= 0 || n <= 0))
    return { width: t, height: n };
}
function Vg(e) {
  return e > PE ? `lazy` : void 0;
}
function Hg(e, t, n) {
  let r = Gg(t);
  (!n?.supportsExplicitInterCodegen &&
    !r.some((e) => e.explicitInter === !1) &&
    r.push({ explicitInter: !1, fonts: [] }),
    Object.assign(e, { fonts: r }));
}
function Ug(e) {
  return e ? (e.fonts ?? oa()) : oa();
}
function Wg(e) {
  return e.length === 0 ? [{ explicitInter: !1, fonts: [] }] : Gg(e);
}
function Gg(e) {
  let t = { explicitInter: !1, fonts: [] },
    n = [];
  for (let r of e)
    Kg(r)
      ? n.push({ explicitInter: r.explicitInter, fonts: r.fonts.map(qg) })
      : t.fonts.push(qg(r));
  return (t.fonts.length > 0 && n.push(t), n);
}
function Kg(e) {
  return IE in e;
}
function qg(e) {
  let t = Jg(e) || Yg(e) ? e : Xg(e);
  return Yg(t) ? t : Zg(t);
}
function Jg(e) {
  return `source` in e;
}
function Yg(e) {
  return `cssFamilyName` in e;
}
function Xg(e) {
  let t;
  return (
    (t = e.url.startsWith(`https://fonts.gstatic.com/s/`)
      ? `google`
      : e.url.startsWith(`https://framerusercontent.com/third-party-assets/fontshare/`)
        ? `fontshare`
        : `custom`),
    { ...e, source: t }
  );
}
function Zg(e) {
  let { family: t, ...n } = e,
    r = e.variationAxes && e.source !== `custom` ? `${t} ${FE}` : t;
  return { ...n, uiFamilyName: t, cssFamilyName: r };
}
function Qg(e, t) {
  let n = `${e}-start`;
  (performance.mark(n), t());
  let r = `${e}-end`;
  (performance.mark(r), performance.measure(e, n, r));
}
function $g(e, t) {
  let n = tv({ batch: !0, priority: t.priority, signal: t.signal });
  return n ? n.then(e) : e();
}
async function e_(e, t) {
  let n = [],
    r = !0;
  for (let i of e) {
    if (!r) {
      let e = tv({ batch: !0, priority: t.priority, signal: t.signal });
      e && (await e);
    }
    r = !1;
    try {
      let e = i();
      n.push(
        Promise.resolve(e).then(
          (e) => ({ status: `fulfilled`, value: e }),
          (e) => ({ status: `rejected`, reason: e })
        )
      );
    } catch (e) {
      n.push(Promise.resolve({ status: `rejected`, reason: e }));
    }
  }
  return Promise.all(n);
}
function t_(e) {
  return e.loader;
}
function n_(e, t, n) {
  let r = t_(e);
  return r ? r.load(t, n) : Promise.resolve(void 0);
}
var r_,
  i_,
  a_,
  o_,
  s_,
  c_,
  l_,
  u_,
  d_,
  f_,
  p_,
  m_,
  h_,
  g_,
  __,
  v_,
  y_,
  b_,
  x_,
  S_,
  C_,
  w_,
  T_,
  E_,
  D_,
  O_,
  k_,
  A_,
  j_,
  M_,
  N_,
  P_,
  F_,
  I_,
  L_,
  R_,
  z_,
  B_,
  V_,
  H_,
  U_,
  W_,
  G_,
  K_,
  q_,
  J_,
  Y_,
  X_,
  Z_,
  Q_,
  $_,
  ev,
  tv,
  nv,
  rv,
  iv,
  av,
  ov,
  sv,
  cv,
  lv,
  uv,
  dv,
  fv,
  pv,
  mv,
  hv,
  gv,
  _v,
  vv,
  yv,
  bv,
  xv,
  Sv,
  Cv,
  wv,
  Tv,
  Ev,
  Dv,
  Ov,
  kv,
  Av,
  jv,
  Mv,
  Nv,
  Pv,
  Fv,
  Iv,
  Lv,
  Rv,
  zv,
  Bv,
  Vv,
  Hv,
  Uv,
  Wv,
  Gv,
  Kv,
  qv,
  Jv,
  Yv,
  Xv,
  Zv,
  Qv,
  $v,
  ey,
  ty,
  ny,
  ry,
  iy,
  ay,
  oy,
  sy,
  cy,
  ly,
  uy,
  dy,
  fy,
  py,
  my,
  hy,
  gy,
  Y,
  _y,
  vy,
  yy,
  by,
  xy,
  Sy,
  Cy,
  wy,
  Ty,
  Ey,
  Dy,
  Oy,
  ky,
  Ay,
  jy,
  My,
  Ny,
  Py,
  Fy,
  Iy,
  Ly,
  Ry,
  zy,
  By,
  Vy,
  Hy,
  Uy,
  Wy,
  Gy,
  Ky,
  qy,
  X,
  Jy,
  Yy,
  Xy,
  Zy,
  Qy,
  $y,
  eb,
  tb,
  nb,
  rb,
  ib,
  ab,
  ob,
  sb,
  cb,
  lb,
  ub,
  db,
  fb,
  pb,
  mb,
  hb,
  gb,
  _b,
  vb,
  yb,
  bb,
  xb,
  Sb,
  Cb,
  wb,
  Tb,
  Eb,
  Db,
  Ob,
  kb,
  Ab,
  jb,
  Mb,
  Nb,
  Pb,
  Fb,
  Ib,
  Lb,
  Rb,
  zb,
  Bb,
  Vb,
  Hb,
  Ub,
  Wb,
  Gb,
  Kb,
  qb,
  Jb,
  Yb,
  Xb,
  Zb,
  Qb,
  $b,
  ex,
  tx,
  nx,
  rx,
  ix,
  ax,
  ox,
  sx,
  cx,
  lx,
  ux,
  dx,
  fx,
  px,
  mx,
  hx,
  gx,
  _x,
  vx,
  yx,
  bx,
  xx,
  Sx,
  Cx,
  wx,
  Tx,
  Ex,
  Dx,
  Ox,
  kx,
  Ax,
  jx,
  Mx,
  Nx,
  Px,
  Fx,
  Ix,
  Lx,
  Rx,
  zx,
  Bx,
  Vx,
  Hx,
  Ux,
  Wx,
  Gx,
  Kx,
  qx,
  Jx,
  Yx,
  Xx,
  Zx,
  Qx,
  $x,
  eS,
  tS,
  nS,
  rS,
  iS,
  aS,
  oS,
  sS,
  cS,
  lS,
  uS,
  dS,
  fS,
  pS,
  mS,
  hS,
  gS,
  _S,
  vS,
  yS,
  bS,
  xS,
  SS,
  CS,
  wS,
  TS,
  ES,
  DS,
  OS,
  kS,
  AS,
  jS,
  MS,
  NS,
  PS,
  FS,
  IS,
  LS,
  RS,
  zS,
  BS,
  VS,
  HS,
  US,
  WS,
  GS,
  KS,
  qS,
  JS,
  YS,
  XS,
  ZS,
  QS,
  $S,
  eC,
  tC,
  nC,
  rC,
  iC,
  aC,
  oC,
  sC,
  cC,
  lC,
  uC,
  dC,
  fC,
  pC,
  mC,
  hC,
  gC,
  _C,
  vC,
  yC,
  bC,
  xC,
  SC,
  CC,
  wC,
  TC,
  EC,
  DC,
  OC,
  kC,
  AC,
  jC,
  MC,
  NC,
  PC,
  FC,
  IC,
  LC,
  RC,
  zC,
  BC,
  VC,
  HC,
  UC,
  WC,
  GC,
  KC,
  qC,
  JC,
  YC,
  XC,
  ZC,
  QC,
  $C,
  ew,
  tw,
  nw,
  rw,
  iw,
  aw,
  ow,
  sw,
  cw,
  lw,
  uw,
  dw,
  fw,
  pw,
  mw,
  hw,
  gw,
  _w,
  vw,
  yw,
  bw,
  Z,
  xw,
  Sw,
  Cw,
  ww,
  Tw,
  Ew,
  Dw,
  Ow,
  Q,
  kw,
  Aw,
  jw,
  Mw,
  Nw,
  Pw,
  Fw,
  Iw,
  Lw,
  Rw,
  zw,
  Bw,
  Vw,
  Hw,
  Uw,
  Ww,
  Gw,
  Kw,
  qw,
  Jw,
  Yw,
  Xw,
  Zw,
  Qw,
  $w,
  eT,
  tT,
  nT,
  rT,
  iT,
  aT,
  oT,
  sT,
  cT,
  lT,
  uT,
  dT,
  fT,
  pT,
  mT,
  hT,
  gT,
  _T,
  vT,
  yT,
  bT,
  xT,
  ST,
  CT,
  wT,
  TT,
  ET,
  DT,
  OT,
  kT,
  AT,
  jT,
  MT,
  NT,
  PT,
  FT,
  IT,
  LT,
  RT,
  zT,
  BT,
  VT,
  HT,
  UT,
  WT,
  GT,
  KT,
  qT,
  JT,
  YT,
  XT,
  ZT,
  QT,
  $T,
  $,
  eE,
  tE,
  nE,
  rE,
  iE,
  aE,
  oE,
  sE,
  cE,
  lE,
  uE,
  dE,
  fE,
  pE,
  mE,
  hE,
  gE,
  _E,
  vE,
  yE,
  bE,
  xE,
  SE,
  CE,
  wE,
  TE,
  EE,
  DE,
  OE,
  kE,
  AE,
  jE,
  ME,
  NE,
  PE,
  FE,
  IE;
function LE() {
  return (LE = e(() => {
    (re(),
      Ie(),
      qt(),
      i(),
      ee(),
      g(),
      (r_ = /* @__PURE__ */ new Map()),
      (i_ = /* @__PURE__ */ new Map()),
      (a_ = /* @__PURE__ */ new Set()),
      (o_ = `:`),
      (s_ = yt ? void 0 : /* @__PURE__ */ new Set()),
      (c_ = `preload`),
      (l_ = Object.keys),
      (u_ = `equals`),
      (d_ = /* @__PURE__ */ p.createContext({})),
      (f_ = /* @__PURE__ */ p.createContext({})),
      (p_ = []),
      (m_ = `default`),
      (h_ = { Pending: `pending`, Fulfilled: `fulfilled`, Rejected: `rejected` }),
      (g_ = class e {
        resolver;
        cacheHash;
        static is(t) {
          return t instanceof e;
        }
        promiseState = h_.Pending;
        preloadPromise;
        value;
        reason;
        get status() {
          return (this.preload(), this.state);
        }
        get state() {
          return this.promiseState;
        }
        constructor(e, t) {
          ((this.resolver = e), (this.cacheHash = t), t !== void 0 && Yt(t, e));
        }
        then(e, t) {
          return this.promiseState === h_.Fulfilled
            ? Promise.resolve(this.value).then(e, t)
            : this.promiseState === h_.Rejected
              ? Promise.reject(this.reason).then(e, t)
              : this.readAsync().then(e, t);
        }
        preload() {
          if (this.promiseState !== h_.Pending) return;
          if (this.preloadPromise) return this.preloadPromise;
          this.cacheHash !== void 0 && s_ !== void 0 && s_.add(this.cacheHash);
          let e = (e) => {
              ((this.promiseState = h_.Fulfilled), (this.value = e));
            },
            t = (e) => {
              ((this.promiseState = h_.Rejected), (this.reason = e));
            },
            n;
          try {
            n = this.cacheHash && r_.has(this.cacheHash) ? r_.get(this.cacheHash) : this.resolver();
          } catch (e) {
            t(e);
            return;
          }
          if (!Ze(n)) {
            e(n);
            return;
          }
          let r = n.then(e, t);
          return ((this.preloadPromise = r), r);
        }
        read = () => {
          if (this.promiseState === h_.Fulfilled) return this.value;
          throw this.promiseState === h_.Rejected
            ? this.reason
            : Error(`Need to call preload() before read()`);
        };
        async readAsync() {
          return this.readMaybeAsync();
        }
        readMaybeAsync() {
          let e = this.preload();
          return e ? e.then(this.read) : this.read();
        }
        use() {
          let e = this.preload();
          if (e) throw e;
          return this.read();
        }
      }),
      (__ = 2 ** 32 - 1),
      (v_ = __ - 1),
      (y_ = typeof Uint8Array.fromBase64 == `function`),
      (b_ = typeof process == `object` && process.versions?.node !== void 0),
      (x_ = y_ ? En : b_ ? Dn : On),
      (S_ = Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, `byteLength`).get),
      (C_ =
        typeof SharedArrayBuffer > `u`
          ? void 0
          : Object.getOwnPropertyDescriptor(SharedArrayBuffer.prototype, `byteLength`).get),
      (w_ = /* @__PURE__ */ Object.freeze({
        fromPrimitive: (e) => e,
        fromISOString: (e) => new Date(e),
        fromStringValue: (e, t) =>
          e === `URL`
            ? new URL(t)
            : e === `URLSearchParams`
              ? new URLSearchParams(t)
              : Temporal[e.slice(9)].from(t),
        fromArrayBuffer: (e) => e,
        fromRegExpInfo: (e, t) => new RegExp(e, t),
        fromViewInfo: (e, t, n, r) => {
          try {
            S_.call(t);
          } catch (e) {
            if (!C_) throw e;
            C_.call(t);
          }
          let i = globalThis[e];
          return n === void 0 ? new i(t) : new i(t, n, r);
        },
        box: (e) => Object(e),
        createArray: (e) => Array(e),
        createSparseArray: (e) => {
          let t = [];
          return ((t[v_] = void 0), delete t[v_], (t.length = e), t);
        },
        createObject: () => ({}),
        createNullPrototypeObject: () => Object.create(null),
        createSet: () => /* @__PURE__ */ new Set(),
        createMap: () => /* @__PURE__ */ new Map(),
        set: (e, t, n) => {
          e[t] = n;
        },
        addValue: (e, t) => {
          e.add(t);
        },
        addEntry: (e, t, n) => {
          e.set(t, n);
        },
      })),
      (T_ = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u),
      (E_ = { QueryCache: 0, CollectionUtilsCache: 1 }),
      (O_ = class {
        payload = In();
        isEmpty = !0;
        set(e, t, n) {
          (this.payload[e].set(t, n), (this.isEmpty = !1));
        }
        has(e, t) {
          return this.payload[e].has(t);
        }
        get(e, t) {
          return this.payload[e].get(t);
        }
        getPayload() {
          return this.isEmpty ? void 0 : this.payload;
        }
        clear() {
          for (let e of Object.values(this.payload)) e.clear();
          this.isEmpty = !0;
        }
      }),
      (k_ = yt ? void 0 : new O_()),
      (A_ = E_.CollectionUtilsCache),
      (j_ = /* @__PURE__ */ new WeakMap()),
      (M_ = /* @__PURE__ */ A(void 0)),
      (N_ = class {
        collectionId;
        module;
        cacheMap = /* @__PURE__ */ new Map();
        constructor(e, t) {
          ((this.collectionId = t),
            (this.module = new g_(async () => {
              try {
                let t = await e();
                return (V(t, `Couldn't find CollectionUtils`), t);
              } catch (e) {
                console.error($e(`Failed to import collection module.`, e));
                return;
              }
            })));
        }
        callUtilsMethod(e, t, n) {
          let r = Vn(n),
            i = Hn(e, this.collectionId, r, t);
          if (this.cacheMap.has(i)) {
            let e = this.cacheMap.get(i)?.readMaybeAsync();
            if (k_ !== void 0) {
              if (Ze(e)) return e.then((e) => (k_.set(A_, i, e), e));
              k_.set(A_, i, e);
            }
            return e;
          }
          if (zn(A_, i)) {
            let e = Bn(A_, i);
            return (this.cacheMap.set(i, new g_(() => e)), e);
          }
          let a = this.module.readMaybeAsync(),
            o = Ze(a),
            s;
          try {
            s = o ? a.then((r) => r?.[e]?.(t, n)) : a?.[e]?.(t, n);
          } catch (e) {
            (console.error($e(`Failed to call CollectionUtils method.`, e)), (s = void 0));
          }
          if (s === void 0) {
            (k_ !== void 0 && k_.set(A_, i, s), this.cacheMap.set(i, s));
            return;
          }
          let c = new g_(async () => {
            try {
              let e = Ze(s) ? await s : s;
              return (k_ !== void 0 && k_.set(A_, i, e), e);
            } catch (e) {
              console.error($e(`Failed to call CollectionUtils method.`, e));
              return;
            }
          });
          return (this.cacheMap.set(i, c), c.readMaybeAsync());
        }
        getSlugByRecordId(e, t) {
          return this.callUtilsMethod(`getSlugByRecordId`, e, t);
        }
        getRecordIdBySlug(e, t) {
          return this.callUtilsMethod(`getRecordIdBySlug`, e, t);
        }
        getContentLocaleIdByRecordId(e, t) {
          return this.callUtilsMethod(`getContentLocaleIdByRecordId`, e, t);
        }
      }),
      (P_ = /* @__PURE__ */ (() => {
        let e = A(void 0);
        return ((e.displayName = `ServerDatabaseClientContext`), e);
      })()),
      (F_ = /Mac/u),
      (I_ = /iPhone|iPod|iPad/iu),
      (L_ = /MacIntel/iu),
      (R_ = /Edg\//u),
      (z_ = /Chrome/u),
      (B_ = /Google Inc/u),
      (V_ = /Safari/u),
      (H_ = /Apple Computer/u),
      (U_ = /Firefox\/\d+\.\d+$/u),
      (W_ = /Version\/([\d.]+)/u),
      (G_ = /FramerX/u),
      (K_ = /tablet|iPad|Nexus 9/iu),
      (q_ = /mobi/iu),
      (J_ = 1e3 / 60),
      (Y_ = 40),
      (X_ = 500),
      (Z_ = { background: 0, "user-visible": 1, "user-blocking": 2 }),
      (Q_ = /* @__PURE__ */ Promise.resolve()),
      ($_ = 100),
      (ev = (e) => {
        L.read(e, !1, !0);
      }),
      (tv = /* @__PURE__ */ gr(ev)),
      (nv = `framer_variant`),
      (rv = /* @__PURE__ */ RegExp(`:([a-z]\\w*)`, `gi`)),
      (iv = async () => {}),
      (av = { contentLocale: null, activeLocale: null, locales: [], setLocale: iv }),
      (ov = /* @__PURE__ */ (() => {
        let e = p.createContext(av);
        return ((e.displayName = `LocaleInfoContext`), e);
      })()),
      (sv = /* @__PURE__ */ (() => {
        let e = p.createContext(`ltr`);
        return ((e.displayName = `LayoutDirectionContext`), e);
      })()),
      (cv = !bt),
      (lv = !1),
      (uv = /* @__PURE__ */ p.createContext({ global: void 0, routes: {} })),
      (dv = 10),
      (fv = 1e4),
      (pv = (e) => `--view-transition-${e}`),
      (mv = {
        makeKeyframe: (e, t, n) => {
          let r = 0;
          return (
            ((n === `exit` && e.angularDirection === `clockwise` && t === `start`) ||
              (n === `exit` && e.angularDirection === `counter-clockwise` && t === `end`) ||
              (n === `enter` && e.angularDirection === `counter-clockwise` && t === `start`) ||
              (n === `enter` && e.angularDirection === `clockwise` && t === `end`)) &&
              (r = (e.sweepAngle / 360) * 100),
            `${pv(`conic-offset`)}: ${r}%;`
          );
        },
        makeStyles: (e, t) => {
          let n = `var(${pv(`conic-offset`)})`,
            r =
              (t === `exit` && e.angularDirection === `clockwise`) ||
              (t === `enter` && e.angularDirection === `counter-clockwise`),
            i = r ? `transparent` : `black`,
            a = r ? `black` : `transparent`,
            o = `conic-gradient(from `;
          return (
            (o += `${e.angle}deg at ${e.x} ${e.y}, `),
            (o += `${i} 0%, ${i} ${n}, `),
            (o += `${a} ${n}, ${a} 100%)`),
            `mask-image: ${o}; -webkit-mask-image: ${o};`
          );
        },
        makePropertyRules: () => `
        @property ${pv(`conic-offset`)} {
            syntax: '<percentage>';
            initial-value: 0%;
            inherits: false;
        }
    `,
      }),
      (hv = {
        circle: {
          makeKeyframe: (e, t) => `${pv(`circle-progress`)}: ${t === `start` ? 0 : 1};`,
          makeStyles: (e) => {
            let t = `calc(100% * ${`var(${pv(`circle-progress`)})`})`,
              n = `radial-gradient(circle ${zr(e)}px at ${e.x} ${e.y}, black ${t}, transparent ${t})`;
            return `mask-image: ${n}; -webkit-mask-image: ${n};`;
          },
          makePropertyRules: () => `
        @property ${pv(`circle-progress`)} {
            syntax: '<number>';
            initial-value: 0;
            inherits: false;
        }
    `,
        },
        conic: mv,
        inset: {
          makeKeyframe: (e, t) =>
            t === `start`
              ? `clip-path: inset(${e.y} ${Rr(e.x)} ${Rr(e.y)} ${e.x} round ${e.round}px);`
              : `clip-path: inset(0 round 0);`,
        },
        blinds: {
          makeKeyframe: (e, t, n) => {
            let [, r] = Ir(e.width),
              i = `0${r}`;
            return (
              ((t === `start` && n === `exit`) || (t === `end` && n === `enter`)) && (i = e.width),
              `${pv(`blinds-width`)}: ${i};`
            );
          },
          makeStyles: (e, t) => {
            let n = `var(${pv(`blinds-width`)})`,
              r = t === `exit` ? `transparent` : `black`,
              i = t === `exit` ? `black` : `transparent`,
              a = `repeating-linear-gradient(`;
            return (
              (a += e.angle + 90 + `deg, `),
              (a += `${r} 0px, ${r} ${n}, `),
              (a += `${i} ${n}, ${i} ${e.width})`),
              `mask-image: ${a}; -webkit-mask-image: ${a};`
            );
          },
          makePropertyRules: () => `
            @property ${pv(`blinds-width`)} {
                syntax: '<length-percentage>';
                initial-value: 0px;
                inherits: false;
            }
        `,
        },
        wipe: {
          makeKeyframe: (e, t, n) => {
            let r = +((t === `start` && n === `exit`) || (t === `end` && n === `enter`));
            return `${pv(`wipe-offset`)}: ${r};`;
          },
          makeStyles: (e, t) => {
            let n = `var(${pv(`wipe-offset`)})`,
              r = t === `exit` ? `transparent` : `black`,
              i = t === `exit` ? `black` : `transparent`,
              a = `linear-gradient(`;
            return (
              (a += e.angle + 90 + `deg, `),
              (a += `${r} calc(calc(0% - ${e.width}) + calc(calc(100% + ${e.width}) * ${n})), `),
              (a += `${i} calc(calc(100% + ${e.width}) * ${n}))`),
              `mask-image: ${a}; -webkit-mask-image: ${a};`
            );
          },
          makePropertyRules: () => `
            @property ${pv(`wipe-offset`)} {
                syntax: '<number>';
                initial-value: 0;
                inherits: false;
            }
        `,
        },
      }),
      (gv = {
        opacity: 1,
        x: `0px`,
        y: `0px`,
        scale: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        mask: void 0,
      }),
      (_v = `view-transition-styles`),
      (vv = {
        x: `0px`,
        y: `0px`,
        scale: 1,
        opacity: 1,
        rotate3d: !1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        mask: void 0,
        transition: {
          type: `tween`,
          delay: 0,
          duration: 0.2,
          ease: [0.27, 0, 0.51, 1],
          stiffness: 400,
          damping: 30,
          mass: 1,
        },
      }),
      (yv = () => {}),
      (xv = () => {
        let e = document.title;
        e &&
          (document.ariaNotify
            ? document.ariaNotify(e, { priority: `high` })
            : (bv ||
                ((bv = document.createElement(`div`)),
                bv.setAttribute(`aria-live`, `assertive`),
                bv.setAttribute(`aria-atomic`, `true`),
                (bv.style.position = `absolute`),
                (bv.style.transform = `scale(0)`),
                document.body.append(bv)),
              setTimeout(() => {
                bv.textContent = e;
              }, 60)));
      }),
      (Cv =
        yt &&
        typeof h.navigation?.back == `function` &&
        !(
          /* @__PURE__ */ (() => {
            if (n === void 0) return !1;
            let e = n.userAgent,
              t = e.indexOf(`Chrome/`),
              r = +e.slice(t + 7, e.indexOf(`.`, t));
            return r > 101 && r < 128;
          })()
        ) &&
        !tr()),
      (wv = /[\s?#[\]@!$&'*+,;:="<>%{}|\\^`/]+/gu),
      (Tv = /* @__PURE__ */ p.createContext(null)),
      (Ev = /* @__PURE__ */ (() => {
        let e = A(`preview`);
        return ((e.displayName = `RenderTargetEnvironmentContext`), e);
      })()),
      (Dv = typeof document < `u` ? T : _),
      (Ov = /* @__PURE__ */ new Set()),
      (kv = /* @__PURE__ */ (() => {
        let e = A({ urlSearchParams: new URLSearchParams(), replaceSearchParams: async () => {} });
        return ((e.displayName = `URLSearchParamsContext`), e);
      })()),
      (Av = 46),
      (jv = 47),
      (Mv = (e, t) => e.charCodeAt(t)),
      (Nv = (e, t) => e.lastIndexOf(t)),
      (Pv = (e, t, n) => e.slice(t, n)),
      (Fv = `/`),
      (Iv = (e) => e === jv),
      (Lv = /* @__PURE__ */ new Set([`/404.html`, `/404`, `/404/`])),
      (Rv = `__f_replay`),
      (zv = `__f_replay_ignore`),
      (Bv = `data-framer-form-hydrated`),
      (Vv = `data-framer-form-pending-submit`),
      (Hv = () => yt),
      (Uv =
        /* @__PURE__ */ `mousedown.mouseup.touchcancel.touchend.touchstart.auxclick.dblclick.pointercancel.pointerdown.pointerup.dragend.dragstart.drop.compositionend.compositionstart.keydown.keypress.keyup.input.textInput.copy.cut.paste.click.change.contextmenu.reset`.split(
          `.`
        )),
      (Wv = (e) => {
        e.target?.closest?.(`#main`) &&
          (Ki(e) ||
            (e.stopPropagation(), performance.mark(`framer-react-event-handling-prevented`)));
      }),
      (Gv = !1),
      (Kv = class {
        markRenderStart = Zi(() => {
          performance.mark(`framer-hydration-start`);
        });
        markRenderEnd = Zi(() => {
          (performance.mark(`framer-hydration-render-end`),
            Qi(`framer-hydration-render`, `framer-hydration-start`, `framer-hydration-render-end`));
        });
        markUseInsertionEffectsStart = Zi(() => {
          performance.mark(`framer-hydration-insertion-effects-start`);
        });
        markUseInsertionEffectRouterStart = Zi(() => {
          performance.mark(`framer-hydration-router-insertion-effect`);
        });
        markUseInsertionEffectsEnd = Zi(() => {
          (performance.mark(`framer-hydration-insertion-effects-end`),
            Qi(
              `framer-hydration-insertion-effects`,
              `framer-hydration-insertion-effects-start`,
              `framer-hydration-insertion-effects-end`
            ));
        });
        markUseLayoutEffectsStart = Zi(() => {
          performance.mark(`framer-hydration-layout-effects-start`);
        });
        markRouterUseLayoutEffectStart = Zi(() => {
          performance.mark(`framer-hydration-router-layout-effect`);
        });
        markUseLayoutEffectsEnd = Zi(() => {
          (performance.mark(`framer-hydration-layout-effects-end`),
            Qi(
              `framer-hydration-layout-effects`,
              `framer-hydration-layout-effects-start`,
              `framer-hydration-layout-effects-end`
            ));
        });
        markUseEffectsStart = Zi(() => {
          performance.mark(`framer-hydration-effects-start`);
        });
        markUseEffectsRouterStart = Zi(() => {
          performance.mark(`framer-hydration-router-effect`);
        });
        markUseEffectsAreSynchronous = Zi(() => {
          performance.mark(`framer-hydration-effects-sync`);
        });
        markUseEffectsEnd = Zi(() => {
          (performance.mark(`framer-hydration-effects-end`),
            Qi(
              `framer-hydration-effects`,
              performance.getEntriesByName(`framer-hydration-first-paint`)[0]?.name ??
                performance.getEntriesByName(`framer-hydration-effects-start`)[0]?.name,
              `framer-hydration-effects-end`
            ));
        });
        markRafStart = Zi(() => {
          ((this.browserRendering.hasStarted = !0),
            performance.mark(`framer-hydration-browser-render-start`));
        });
        markRafEnd = Zi(() => {
          (performance.mark(`framer-hydration-browser-raf-end`),
            Qi(
              `framer-hydration-raf`,
              `framer-hydration-browser-render-start`,
              `framer-hydration-browser-raf-end`
            ));
        });
        markLayoutStylePaintEnd = Zi(() => {
          (performance.mark(`framer-hydration-first-paint`),
            Qi(
              `framer-hydration-time-to-first-paint`,
              `framer-hydration-start`,
              `framer-hydration-first-paint`
            ),
            Qi(
              `framer-hydration-browser-render`,
              `framer-hydration-browser-raf-end`,
              `framer-hydration-first-paint`
            ));
        });
        measureMutationEffects = Zi(() => {
          Qi(
            `framer-hydration-commit`,
            `framer-hydration-layout-effects-end`,
            `framer-hydration-effects-start`
          );
        });
        measureUnattributedHydrationOverhead = Zi(() => {
          Qi(
            `framer-hydration-uho`,
            performance.getEntriesByName(`framer-hydration-effects-end`)[0]?.name ??
              performance.getEntriesByName(`framer-hydration-layout-effects-end`)[0]?.name,
            `framer-hydration-browser-render-start`
          );
        });
        render = { markStart: () => this.markRenderStart(), markEnd: () => this.markRenderEnd() };
        mutationEffects = { measure: () => this.measureMutationEffects() };
        useInsertionEffects = {
          markStart: () => this.markUseInsertionEffectsStart(),
          markRouterStart: () => this.markUseInsertionEffectRouterStart(),
          markEnd: () => this.markUseInsertionEffectsEnd(),
        };
        useLayoutEffects = {
          markStart: () => this.markUseLayoutEffectsStart(),
          markRouterStart: () => this.markRouterUseLayoutEffectStart(),
          markEnd: () => this.markUseLayoutEffectsEnd(),
        };
        useEffects = {
          markStart: () => this.markUseEffectsStart(),
          markRouterStart: () => this.markUseEffectsRouterStart(),
          markEnd: () => this.markUseEffectsEnd(),
          markAreSynchronous: () => this.markUseEffectsAreSynchronous(),
        };
        browserRendering = {
          hasStarted: !1,
          requestAnimationFrame: {
            markStart: () => this.markRafStart(),
            markEnd: () => this.markRafEnd(),
          },
          layoutStylePaint: { markEnd: () => this.markLayoutStylePaintEnd() },
        };
        unattributedHydrationOverhead = {
          measure: () => this.measureUnattributedHydrationOverhead(),
        };
      }),
      (Jv = !1),
      (Yv = { Start: ra, End: ia }),
      (Xv = class extends Error {}),
      (Zv = class extends b {
        constructor(e) {
          (super(e), (this.state = { error: void 0, routerRenderKey: e.routerRenderKey }));
        }
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        static getDerivedStateFromProps(e, t) {
          if (e.routerRenderKey !== t.routerRenderKey) {
            let n = { routerRenderKey: e.routerRenderKey };
            return (t.error && (n.error = void 0), n);
          }
          return null;
        }
        render() {
          if (this.state.error === void 0) return this.props.children;
          if (!(this.state.error instanceof Xv)) throw this.state.error;
          let { notFoundPage: e, defaultPageStyle: t } = this.props;
          if (!e) throw this.state.error;
          return aa(e, t);
        }
      }),
      (Qv = /* @__PURE__ */ Object.freeze([])),
      (ey = /* @__PURE__ */ new Set()),
      (ty = class {
        observers = /* @__PURE__ */ new Set();
        transactions = {};
        add(e) {
          this.observers.add(e);
          let t = !1;
          return () => {
            t || ((t = !0), this.remove(e));
          };
        }
        remove(e) {
          this.observers.delete(e);
        }
        notify(e, t) {
          if (t) {
            let n = this.transactions[t] || e;
            ((n.value = e.value), (this.transactions[t] = n));
          } else this.callObservers(e);
        }
        finishTransaction(e) {
          let t = this.transactions[e];
          return (delete this.transactions[e], this.callObservers(t, e));
        }
        callObservers(e, t) {
          let n = [];
          return (
            new Set(this.observers).forEach((r) => {
              typeof r == `function` ? r(e, t) : (r.update(e, t), n.push(r.finish));
            }),
            n
          );
        }
      }),
      (ny = /* @__PURE__ */ (() => {
        function e(e) {
          return (
            Da(
              `Animatable()`,
              `2.0.0`,
              `the new animation API (https://www.framer.com/api/animation/)`
            ),
            Oa(e) ? e : new ay(e)
          );
        }
        return (
          (e.transaction = (e) => {
            let t = Math.random(),
              n = /* @__PURE__ */ new Set();
            e((e, r) => {
              (e.set(r, t), n.add(e));
            }, t);
            let r = [];
            (n.forEach((e) => {
              r.push(...e.finishTransaction(t));
            }),
              r.forEach((e) => {
                e(t);
              }));
          }),
          (e.getNumber = (t, n = 0) => e.get(t, n)),
          (e.get = (e, t) => (e == null ? t : Oa(e) ? e.get() : e)),
          (e.objectToValues = (e) => {
            if (!e) return e;
            let t = {};
            for (let n in e) {
              let r = e[n];
              t[n] = Oa(r) ? r.get() : r;
            }
            return t;
          }),
          e
        );
      })()),
      (ry = `onUpdate`),
      (iy = `finishTransaction`),
      (ay = class {
        value;
        observers = new ty();
        constructor(e) {
          this.value = e;
        }
        static interpolationFor(e, t) {
          if (Oa(e)) return ka(e, t);
        }
        get() {
          return this.value;
        }
        set(e, t) {
          let n = this.value;
          (Oa(e) && (e = e.get()), (this.value = e));
          let r = { value: e, oldValue: n };
          this.observers.notify(r, t);
        }
        finishTransaction(e) {
          return this.observers.finishTransaction(e);
        }
        onUpdate(e) {
          return this.observers.add(e);
        }
      }),
      (function (e) {
        ((e.isQuadrilateralPoints = (e) => e?.length === 4),
          (e.add = (...e) => e.reduce((e, t) => ({ x: e.x + t.x, y: e.y + t.y }), { x: 0, y: 0 })),
          (e.subtract = (e, t) => ({ x: e.x - t.x, y: e.y - t.y })),
          (e.multiply = (e, t) => ({ x: e.x * t, y: e.y * t })),
          (e.divide = (e, t) => ({ x: e.x / t, y: e.y / t })),
          (e.absolute = (e) => ({ x: Math.abs(e.x), y: Math.abs(e.y) })),
          (e.reverse = (e) => ({ x: e.x * -1, y: e.y * -1 })),
          (e.pixelAligned = (e, t = { x: 0, y: 0 }) => ({ x: ja(e.x, t.x), y: ja(e.y, t.y) })),
          (e.distance = (e, t) => {
            let n = Math.abs(e.x - t.x),
              r = Math.abs(e.y - t.y);
            return Math.sqrt(n * n + r * r);
          }),
          (e.angle = (e, t) => (Math.atan2(t.y - e.y, t.x - e.x) * 180) / Math.PI - 90),
          (e.angleFromX = (e, t) => (Math.atan2(t.y - e.y, t.x - e.x) * 180) / Math.PI),
          (e.isEqual = (e, t) => e.x === t.x && e.y === t.y),
          (e.rotationNormalizer = () => {
            let e;
            return (t) => {
              typeof e != `number` && (e = t);
              let n = e - t,
                r = Math.abs(n) + 180,
                i = Math.floor(r / 360);
              return (n < 180 && (t -= i * 360), n > 180 && (t += i * 360), (e = t), t);
            };
          }));
        function t(e, t) {
          return { x: (e.x + t.x) / 2, y: (e.y + t.y) / 2 };
        }
        e.center = t;
        function n(e) {
          let t = 0,
            n = 0;
          return (
            e.forEach((e) => {
              ((t += e.x), (n += e.y));
            }),
            { x: t / e.length, y: n / e.length }
          );
        }
        e.centroid = n;
        function r(e) {
          let t = Na.centroid(e),
            n = /* @__PURE__ */ new Map();
          for (let r = 0; r < e.length; r++) {
            let i = e[r];
            i && n.set(i, Math.atan2(i.y - t.y, i.x - t.x));
          }
          return e.sort((e, t) => (n.get(e) ?? 0) - (n.get(t) ?? 0));
        }
        e.sortClockwise = r;
      })((Na ||= {})),
      (oy = {
        aliceblue: `f0f8ff`,
        antiquewhite: `faebd7`,
        aqua: `0ff`,
        aquamarine: `7fffd4`,
        azure: `f0ffff`,
        beige: `f5f5dc`,
        bisque: `ffe4c4`,
        black: `000`,
        blanchedalmond: `ffebcd`,
        blue: `00f`,
        blueviolet: `8a2be2`,
        brown: `a52a2a`,
        burlywood: `deb887`,
        burntsienna: `ea7e5d`,
        cadetblue: `5f9ea0`,
        chartreuse: `7fff00`,
        chocolate: `d2691e`,
        coral: `ff7f50`,
        cornflowerblue: `6495ed`,
        cornsilk: `fff8dc`,
        crimson: `dc143c`,
        cyan: `0ff`,
        darkblue: `00008b`,
        darkcyan: `008b8b`,
        darkgoldenrod: `b8860b`,
        darkgray: `a9a9a9`,
        darkgreen: `006400`,
        darkgrey: `a9a9a9`,
        darkkhaki: `bdb76b`,
        darkmagenta: `8b008b`,
        darkolivegreen: `556b2f`,
        darkorange: `ff8c00`,
        darkorchid: `9932cc`,
        darkred: `8b0000`,
        darksalmon: `e9967a`,
        darkseagreen: `8fbc8f`,
        darkslateblue: `483d8b`,
        darkslategray: `2f4f4f`,
        darkslategrey: `2f4f4f`,
        darkturquoise: `00ced1`,
        darkviolet: `9400d3`,
        deeppink: `ff1493`,
        deepskyblue: `00bfff`,
        dimgray: `696969`,
        dimgrey: `696969`,
        dodgerblue: `1e90ff`,
        firebrick: `b22222`,
        floralwhite: `fffaf0`,
        forestgreen: `228b22`,
        fuchsia: `f0f`,
        gainsboro: `dcdcdc`,
        ghostwhite: `f8f8ff`,
        gold: `ffd700`,
        goldenrod: `daa520`,
        gray: `808080`,
        green: `008000`,
        greenyellow: `adff2f`,
        grey: `808080`,
        honeydew: `f0fff0`,
        hotpink: `ff69b4`,
        indianred: `cd5c5c`,
        indigo: `4b0082`,
        ivory: `fffff0`,
        khaki: `f0e68c`,
        lavender: `e6e6fa`,
        lavenderblush: `fff0f5`,
        lawngreen: `7cfc00`,
        lemonchiffon: `fffacd`,
        lightblue: `add8e6`,
        lightcoral: `f08080`,
        lightcyan: `e0ffff`,
        lightgoldenrodyellow: `fafad2`,
        lightgray: `d3d3d3`,
        lightgreen: `90ee90`,
        lightgrey: `d3d3d3`,
        lightpink: `ffb6c1`,
        lightsalmon: `ffa07a`,
        lightseagreen: `20b2aa`,
        lightskyblue: `87cefa`,
        lightslategray: `789`,
        lightslategrey: `789`,
        lightsteelblue: `b0c4de`,
        lightyellow: `ffffe0`,
        lime: `0f0`,
        limegreen: `32cd32`,
        linen: `faf0e6`,
        magenta: `f0f`,
        maroon: `800000`,
        mediumaquamarine: `66cdaa`,
        mediumblue: `0000cd`,
        mediumorchid: `ba55d3`,
        mediumpurple: `9370db`,
        mediumseagreen: `3cb371`,
        mediumslateblue: `7b68ee`,
        mediumspringgreen: `00fa9a`,
        mediumturquoise: `48d1cc`,
        mediumvioletred: `c71585`,
        midnightblue: `191970`,
        mintcream: `f5fffa`,
        mistyrose: `ffe4e1`,
        moccasin: `ffe4b5`,
        navajowhite: `ffdead`,
        navy: `000080`,
        oldlace: `fdf5e6`,
        olive: `808000`,
        olivedrab: `6b8e23`,
        orange: `ffa500`,
        orangered: `ff4500`,
        orchid: `da70d6`,
        palegoldenrod: `eee8aa`,
        palegreen: `98fb98`,
        paleturquoise: `afeeee`,
        palevioletred: `db7093`,
        papayawhip: `ffefd5`,
        peachpuff: `ffdab9`,
        peru: `cd853f`,
        pink: `ffc0cb`,
        plum: `dda0dd`,
        powderblue: `b0e0e6`,
        purple: `800080`,
        rebeccapurple: `663399`,
        red: `f00`,
        rosybrown: `bc8f8f`,
        royalblue: `4169e1`,
        saddlebrown: `8b4513`,
        salmon: `fa8072`,
        sandybrown: `f4a460`,
        seagreen: `2e8b57`,
        seashell: `fff5ee`,
        sienna: `a0522d`,
        silver: `c0c0c0`,
        skyblue: `87ceeb`,
        slateblue: `6a5acd`,
        slategray: `708090`,
        slategrey: `708090`,
        snow: `fffafa`,
        springgreen: `00ff7f`,
        steelblue: `4682b4`,
        tan: `d2b48c`,
        teal: `008080`,
        thistle: `d8bfd8`,
        tomato: `ff6347`,
        turquoise: `40e0d0`,
        violet: `ee82ee`,
        wheat: `f5deb3`,
        white: `fff`,
        whitesmoke: `f5f5f5`,
        yellow: `ff0`,
        yellowgreen: `9acd32`,
      }),
      (sy = class e {
        constructor() {
          ((this.hex = `#000000`),
            (this.rgb_r = 0),
            (this.rgb_g = 0),
            (this.rgb_b = 0),
            (this.xyz_x = 0),
            (this.xyz_y = 0),
            (this.xyz_z = 0),
            (this.luv_l = 0),
            (this.luv_u = 0),
            (this.luv_v = 0),
            (this.lch_l = 0),
            (this.lch_c = 0),
            (this.lch_h = 0),
            (this.hsluv_h = 0),
            (this.hsluv_s = 0),
            (this.hsluv_l = 0),
            (this.hpluv_h = 0),
            (this.hpluv_p = 0),
            (this.hpluv_l = 0),
            (this.r0s = 0),
            (this.r0i = 0),
            (this.r1s = 0),
            (this.r1i = 0),
            (this.g0s = 0),
            (this.g0i = 0),
            (this.g1s = 0),
            (this.g1i = 0),
            (this.b0s = 0),
            (this.b0i = 0),
            (this.b1s = 0),
            (this.b1i = 0));
        }
        static fromLinear(e) {
          return e <= 0.0031308 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055;
        }
        static toLinear(e) {
          return e > 0.04045 ? ((e + 0.055) / 1.055) ** 2.4 : e / 12.92;
        }
        static yToL(t) {
          return t <= e.epsilon ? (t / e.refY) * e.kappa : 116 * (t / e.refY) ** (1 / 3) - 16;
        }
        static lToY(t) {
          return t <= 8 ? (e.refY * t) / e.kappa : e.refY * ((t + 16) / 116) ** 3;
        }
        static rgbChannelToHex(t) {
          let n = Math.round(t * 255),
            r = n % 16,
            i = ((n - r) / 16) | 0;
          return e.hexChars.charAt(i) + e.hexChars.charAt(r);
        }
        static hexToRgbChannel(t, n) {
          let r = e.hexChars.indexOf(t.charAt(n)),
            i = e.hexChars.indexOf(t.charAt(n + 1));
          return (r * 16 + i) / 255;
        }
        static distanceFromOriginAngle(e, t, n) {
          let r = t / (Math.sin(n) - e * Math.cos(n));
          return r < 0 ? 1 / 0 : r;
        }
        static distanceFromOrigin(e, t) {
          return Math.abs(t) / Math.sqrt(e ** 2 + 1);
        }
        static min6(e, t, n, r, i, a) {
          return Math.min(e, Math.min(t, Math.min(n, Math.min(r, Math.min(i, a)))));
        }
        rgbToHex() {
          ((this.hex = `#`),
            (this.hex += e.rgbChannelToHex(this.rgb_r)),
            (this.hex += e.rgbChannelToHex(this.rgb_g)),
            (this.hex += e.rgbChannelToHex(this.rgb_b)));
        }
        hexToRgb() {
          ((this.hex = this.hex.toLowerCase()),
            (this.rgb_r = e.hexToRgbChannel(this.hex, 1)),
            (this.rgb_g = e.hexToRgbChannel(this.hex, 3)),
            (this.rgb_b = e.hexToRgbChannel(this.hex, 5)));
        }
        xyzToRgb() {
          ((this.rgb_r = e.fromLinear(
            e.m_r0 * this.xyz_x + e.m_r1 * this.xyz_y + e.m_r2 * this.xyz_z
          )),
            (this.rgb_g = e.fromLinear(
              e.m_g0 * this.xyz_x + e.m_g1 * this.xyz_y + e.m_g2 * this.xyz_z
            )),
            (this.rgb_b = e.fromLinear(
              e.m_b0 * this.xyz_x + e.m_b1 * this.xyz_y + e.m_b2 * this.xyz_z
            )));
        }
        rgbToXyz() {
          let t = e.toLinear(this.rgb_r),
            n = e.toLinear(this.rgb_g),
            r = e.toLinear(this.rgb_b);
          ((this.xyz_x = 0.41239079926595 * t + 0.35758433938387 * n + 0.18048078840183 * r),
            (this.xyz_y = 0.21263900587151 * t + 0.71516867876775 * n + 0.072192315360733 * r),
            (this.xyz_z = 0.019330818715591 * t + 0.11919477979462 * n + 0.95053215224966 * r));
        }
        xyzToLuv() {
          let t = this.xyz_x + 15 * this.xyz_y + 3 * this.xyz_z,
            n = 4 * this.xyz_x,
            r = 9 * this.xyz_y;
          (t === 0 ? ((n = NaN), (r = NaN)) : ((n /= t), (r /= t)),
            (this.luv_l = e.yToL(this.xyz_y)),
            this.luv_l === 0
              ? ((this.luv_u = 0), (this.luv_v = 0))
              : ((this.luv_u = 13 * this.luv_l * (n - e.refU)),
                (this.luv_v = 13 * this.luv_l * (r - e.refV))));
        }
        luvToXyz() {
          if (this.luv_l === 0) {
            ((this.xyz_x = 0), (this.xyz_y = 0), (this.xyz_z = 0));
            return;
          }
          let t = this.luv_u / (13 * this.luv_l) + e.refU,
            n = this.luv_v / (13 * this.luv_l) + e.refV;
          ((this.xyz_y = e.lToY(this.luv_l)),
            (this.xyz_x = 0 - (9 * this.xyz_y * t) / ((t - 4) * n - t * n)),
            (this.xyz_z = (9 * this.xyz_y - 15 * n * this.xyz_y - n * this.xyz_x) / (3 * n)));
        }
        luvToLch() {
          if (
            ((this.lch_l = this.luv_l),
            (this.lch_c = Math.sqrt(this.luv_u * this.luv_u + this.luv_v * this.luv_v)),
            this.lch_c < 1e-8)
          )
            this.lch_h = 0;
          else {
            let e = Math.atan2(this.luv_v, this.luv_u);
            ((this.lch_h = (e * 180) / Math.PI), this.lch_h < 0 && (this.lch_h = 360 + this.lch_h));
          }
        }
        lchToLuv() {
          let e = (this.lch_h / 180) * Math.PI;
          ((this.luv_l = this.lch_l),
            (this.luv_u = Math.cos(e) * this.lch_c),
            (this.luv_v = Math.sin(e) * this.lch_c));
        }
        calculateBoundingLines(t) {
          let n = (t + 16) ** 3 / 1560896,
            r = n > e.epsilon ? n : t / e.kappa,
            i = r * (284517 * e.m_r0 - 94839 * e.m_r2),
            a = r * (838422 * e.m_r2 + 769860 * e.m_r1 + 731718 * e.m_r0),
            o = r * (632260 * e.m_r2 - 126452 * e.m_r1),
            s = r * (284517 * e.m_g0 - 94839 * e.m_g2),
            c = r * (838422 * e.m_g2 + 769860 * e.m_g1 + 731718 * e.m_g0),
            l = r * (632260 * e.m_g2 - 126452 * e.m_g1),
            u = r * (284517 * e.m_b0 - 94839 * e.m_b2),
            d = r * (838422 * e.m_b2 + 769860 * e.m_b1 + 731718 * e.m_b0),
            f = r * (632260 * e.m_b2 - 126452 * e.m_b1);
          ((this.r0s = i / o),
            (this.r0i = (a * t) / o),
            (this.r1s = i / (o + 126452)),
            (this.r1i = ((a - 769860) * t) / (o + 126452)),
            (this.g0s = s / l),
            (this.g0i = (c * t) / l),
            (this.g1s = s / (l + 126452)),
            (this.g1i = ((c - 769860) * t) / (l + 126452)),
            (this.b0s = u / f),
            (this.b0i = (d * t) / f),
            (this.b1s = u / (f + 126452)),
            (this.b1i = ((d - 769860) * t) / (f + 126452)));
        }
        calcMaxChromaHpluv() {
          let t = e.distanceFromOrigin(this.r0s, this.r0i),
            n = e.distanceFromOrigin(this.r1s, this.r1i),
            r = e.distanceFromOrigin(this.g0s, this.g0i),
            i = e.distanceFromOrigin(this.g1s, this.g1i),
            a = e.distanceFromOrigin(this.b0s, this.b0i),
            o = e.distanceFromOrigin(this.b1s, this.b1i);
          return e.min6(t, n, r, i, a, o);
        }
        calcMaxChromaHsluv(t) {
          let n = (t / 360) * Math.PI * 2,
            r = e.distanceFromOriginAngle(this.r0s, this.r0i, n),
            i = e.distanceFromOriginAngle(this.r1s, this.r1i, n),
            a = e.distanceFromOriginAngle(this.g0s, this.g0i, n),
            o = e.distanceFromOriginAngle(this.g1s, this.g1i, n),
            s = e.distanceFromOriginAngle(this.b0s, this.b0i, n),
            c = e.distanceFromOriginAngle(this.b1s, this.b1i, n);
          return e.min6(r, i, a, o, s, c);
        }
        hsluvToLch() {
          if (this.hsluv_l > 99.9999999) ((this.lch_l = 100), (this.lch_c = 0));
          else if (this.hsluv_l < 1e-8) ((this.lch_l = 0), (this.lch_c = 0));
          else {
            ((this.lch_l = this.hsluv_l), this.calculateBoundingLines(this.hsluv_l));
            let e = this.calcMaxChromaHsluv(this.hsluv_h);
            this.lch_c = (e / 100) * this.hsluv_s;
          }
          this.lch_h = this.hsluv_h;
        }
        lchToHsluv() {
          if (this.lch_l > 99.9999999) ((this.hsluv_s = 0), (this.hsluv_l = 100));
          else if (this.lch_l < 1e-8) ((this.hsluv_s = 0), (this.hsluv_l = 0));
          else {
            this.calculateBoundingLines(this.lch_l);
            let e = this.calcMaxChromaHsluv(this.lch_h);
            ((this.hsluv_s = (this.lch_c / e) * 100), (this.hsluv_l = this.lch_l));
          }
          this.hsluv_h = this.lch_h;
        }
        hpluvToLch() {
          if (this.hpluv_l > 99.9999999) ((this.lch_l = 100), (this.lch_c = 0));
          else if (this.hpluv_l < 1e-8) ((this.lch_l = 0), (this.lch_c = 0));
          else {
            ((this.lch_l = this.hpluv_l), this.calculateBoundingLines(this.hpluv_l));
            let e = this.calcMaxChromaHpluv();
            this.lch_c = (e / 100) * this.hpluv_p;
          }
          this.lch_h = this.hpluv_h;
        }
        lchToHpluv() {
          if (this.lch_l > 99.9999999) ((this.hpluv_p = 0), (this.hpluv_l = 100));
          else if (this.lch_l < 1e-8) ((this.hpluv_p = 0), (this.hpluv_l = 0));
          else {
            this.calculateBoundingLines(this.lch_l);
            let e = this.calcMaxChromaHpluv();
            ((this.hpluv_p = (this.lch_c / e) * 100), (this.hpluv_l = this.lch_l));
          }
          this.hpluv_h = this.lch_h;
        }
        hsluvToRgb() {
          (this.hsluvToLch(), this.lchToLuv(), this.luvToXyz(), this.xyzToRgb());
        }
        hpluvToRgb() {
          (this.hpluvToLch(), this.lchToLuv(), this.luvToXyz(), this.xyzToRgb());
        }
        hsluvToHex() {
          (this.hsluvToRgb(), this.rgbToHex());
        }
        hpluvToHex() {
          (this.hpluvToRgb(), this.rgbToHex());
        }
        rgbToHsluv() {
          (this.rgbToXyz(), this.xyzToLuv(), this.luvToLch(), this.lchToHpluv(), this.lchToHsluv());
        }
        rgbToHpluv() {
          (this.rgbToXyz(), this.xyzToLuv(), this.luvToLch(), this.lchToHpluv(), this.lchToHpluv());
        }
        hexToHsluv() {
          (this.hexToRgb(), this.rgbToHsluv());
        }
        hexToHpluv() {
          (this.hexToRgb(), this.rgbToHpluv());
        }
      }),
      (sy.hexChars = `0123456789abcdef`),
      (sy.refY = 1),
      (sy.refU = 0.19783000664283),
      (sy.refV = 0.46831999493879),
      (sy.kappa = 903.2962962),
      (sy.epsilon = 0.0088564516),
      (sy.m_r0 = 3.240969941904521),
      (sy.m_r1 = -1.537383177570093),
      (sy.m_r2 = -0.498610760293),
      (sy.m_g0 = -0.96924363628087),
      (sy.m_g1 = 1.87596750150772),
      (sy.m_g2 = 0.041555057407175),
      (sy.m_b0 = 0.055630079696993),
      (sy.m_b1 = -0.20397695888897),
      (sy.m_b2 = 1.056971514242878),
      (cy = /* @__PURE__ */ new sy()),
      (ly = /* @__PURE__ */ (() => {
        let e = `(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)`,
          t = `[\\s|\\(]+(` + e + `)[,|\\s]+(` + e + `)[,|\\s]+(` + e + `)\\s*\\)?`,
          n =
            `[\\s|\\(]+(` +
            e +
            `)[,|\\s]+(` +
            e +
            `)[,|\\s]+(` +
            e +
            `)[,|\\s]+(` +
            e +
            `)\\s*\\)?`;
        return {
          rgb: RegExp(`rgb` + t),
          rgba: RegExp(`rgba` + n),
          hsl: RegExp(`hsl` + t),
          hsla: RegExp(`hsla` + n),
          hsv: RegExp(`hsv` + t),
          hsva: RegExp(`hsva` + n),
          hex3: /^([\da-f])([\da-f])([\da-f])$/iu,
          hex6: /^([\da-f]{2})([\da-f]{2})([\da-f]{2})$/iu,
          hex4: /^#?([\da-f])([\da-f])([\da-f])([\da-f])$/iu,
          hex8: /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})([\da-f]{2})$/iu,
        };
      })()),
      (uy =
        /^color\(display-p3\s+(?<r>\d+\.\d+|\d+|\.\d+)\s+(?<g>\d+\.\d+|\d+|\.\d+)\s+(?<b>\d+\.\d+|\d+|\.\d+)(?:\s*\/\s*(?<a>\d+\.\d+|\d+|\.\d+))?\)$/u),
      (dy = (e) => {
        let { r: t, g: n, b: r, a: i } = ro(e);
        return {
          x: 0.486570948648216 * t + 0.265667693169093 * n + 0.1982172852343625 * r,
          y: 0.2289745640697487 * t + 0.6917385218365062 * n + 0.079286914093745 * r,
          z: 0 * t + 0.0451133818589026 * n + 1.043944368900976 * r,
          a: i,
        };
      }),
      (fy = ({ x: e = 0, y: t = 0, z: n = 0, a: r = 1 }) =>
        ao({
          r: e * 3.2409699419045226 - t * 1.537383177570094 - 0.4986107602930034 * n,
          g: e * -0.9692436362808796 + t * 1.8759675015077204 + 0.0415550574071756 * n,
          b: e * 0.0556300796969936 - t * 0.2039769588889765 + 1.0569715142428784 * n,
          a: r,
        })),
      (py = (e) => {
        let { r: t, g: n, b: r, a: i } = ro(e);
        return {
          x: 0.4123907992659593 * t + 0.357584339383878 * n + 0.1804807884018343 * r,
          y: 0.2126390058715102 * t + 0.715168678767756 * n + 0.0721923153607337 * r,
          z: 0.0193308187155918 * t + 0.119194779794626 * n + 0.9505321522496607 * r,
          a: i,
        };
      }),
      (my = ({ x: e = 0, y: t = 0, z: n = 0, a: r = 1 }) =>
        ao({
          r: e * 2.4934969119414263 - t * 0.9313836179191242 - 0.402710784450717 * n,
          g: e * -0.8294889695615749 + t * 1.7626640603183465 + 0.0236246858419436 * n,
          b: e * 0.0358458302437845 - t * 0.0761723892680418 + 0.9568845240076871 * n,
          a: r,
        })),
      (hy = class e {
        format = `p3`;
        r;
        g;
        b;
        a;
        constructor(e) {
          ((this.r = e.r ?? 0), (this.g = e.g ?? 0), (this.b = e.b ?? 0), (this.a = e.a ?? 1));
        }
        hsv() {
          return oo(this);
        }
        rgb() {
          return uo(this);
        }
        hsl() {
          return Ua(this.r, this.g, this.b);
        }
        toString(e = `p3`, t) {
          switch (e) {
            case `p3`: {
              let e = t?.r ?? this.r,
                n = t?.g ?? this.g,
                r = t?.b ?? this.b,
                i = t?.a ?? this.a;
              return i === 1
                ? `color(display-p3 ${e} ${n} ${r})`
                : `color(display-p3 ${e} ${n} ${r} / ${i})`;
            }
            case `srgb`: {
              let e = this.rgb(),
                n = Math.round(Math.max(0, Math.min(e.r, 1)) * 100) / 100,
                r = Math.round(Math.max(0, Math.min(e.g, 1)) * 100) / 100,
                i = Math.round(Math.max(0, Math.min(e.b, 1)) * 100) / 100,
                a = t?.r ?? n * 255,
                o = t?.g ?? r * 255,
                s = t?.b ?? i * 255,
                c = t?.a ?? e.a ?? 1;
              return c === 1 ? `rgb(${a}, ${o}, ${s})` : `rgba(${a}, ${o}, ${s}, ${c})`;
            }
          }
        }
        static isP3String(e) {
          return e.startsWith(`color(display-p3`);
        }
        static fromHSV(t, n = `p3`) {
          switch (n) {
            case `p3`:
              return new e(co(t));
            case `srgb`:
              return new e(lo(co(t)));
          }
        }
        static fromRGB(t) {
          return new e(
            lo({
              r: Math.round((t.r / 255) * 1e4) / 1e4,
              g: Math.round((t.g / 255) * 1e4) / 1e4,
              b: Math.round((t.b / 255) * 1e4) / 1e4,
              a: t.a ?? 1,
            })
          );
        }
        static fromRGBString(t) {
          let n = Y(t);
          if (n) return e.fromRGB(n);
        }
        static fromString(t) {
          if (!e.isP3String(t)) return;
          let n = to(t);
          if (n) return new e({ r: n.r, g: n.g, b: n.b, a: n.a });
        }
        static srgbFromValue(t) {
          if (!R(t)) return t;
          let n = e.fromString(t);
          return n ? n.toString(`srgb`) : t;
        }
        static multiplyAlpha(t, n) {
          return new e({ r: t.r, g: t.g, b: t.b, a: t.a * n });
        }
      }),
      (gy = /* @__PURE__ */ new Map()),
      (Y = /* @__PURE__ */ (() => {
        function e(n, r, i, a) {
          if (typeof n == `string`) {
            let r = gy.get(n);
            return (
              r || ((r = t(n)), r === void 0 ? { ...e(`black`), isValid: !1 } : (gy.set(n, r), r))
            );
          }
          let o = t(n, r, i, a);
          return o === void 0 ? { ...e(`black`), isValid: !1 } : o;
        }
        function t(t, n, r, i) {
          if (t === ``) return;
          let a = fo(t, n, r, i);
          if (a) {
            let n = {
              r: a.r,
              g: a.g,
              b: a.b,
              a: a.a,
              h: a.h,
              s: a.s,
              l: a.l,
              initialValue: typeof t == `string` && a.format !== `hsv` ? t : void 0,
              roundA: Math.round(100 * a.a) / 100,
              format: a.format,
              mix: e.mix,
              toValue: () => e.toRgbString(n),
            };
            return n;
          }
        }
        let n = {
          isRGB(e) {
            return e === `rgb` || e === `rgba`;
          },
          isHSL(e) {
            return e === `hsl` || e === `hsla`;
          },
        };
        ((e.inspect = (e, t) =>
          e.format === `hsl`
            ? `<${e.constructor.name} h:${e.h} s:${e.s} l:${e.l} a:${e.a}>`
            : e.format === `hex` || e.format === `name`
              ? `<${e.constructor.name} "${t}">`
              : `<${e.constructor.name} r:${e.r} g:${e.g} b:${e.b} a:${e.a}>`),
          (e.isColor = (t) => (typeof t == `string` ? e.isColorString(t) : e.isColorObject(t))),
          (e.isColorString = (e) => typeof e == `string` && Qa(e) !== !1),
          (e.isColorObject = (e) =>
            B(e) &&
            typeof e.r == `number` &&
            typeof e.g == `number` &&
            typeof e.b == `number` &&
            typeof e.h == `number` &&
            typeof e.s == `number` &&
            typeof e.l == `number` &&
            typeof e.a == `number` &&
            typeof e.roundA == `number` &&
            typeof e.format == `string`),
          (e.toString = (t) => e.toRgbString(t)),
          (e.toHex = (e, t = !1) => Ha(e.r, e.g, e.b, t)),
          (e.toHexString = (t, n = !1) => `#${e.toHex(t, n)}`),
          (e.isP3String = (e) => typeof e == `string` && hy.isP3String(e)),
          (e.toRgbString = (e) =>
            e.a === 1
              ? `rgb(` + Math.round(e.r) + `, ` + Math.round(e.g) + `, ` + Math.round(e.b) + `)`
              : `rgba(` +
                Math.round(e.r) +
                `, ` +
                Math.round(e.g) +
                `, ` +
                Math.round(e.b) +
                `, ` +
                e.roundA +
                `)`),
          (e.toHusl = (e) => ({ ...Ra(e.r, e.g, e.b), a: e.roundA })),
          (e.toHslString = (t) => {
            let n = e.toHsl(t),
              r = Math.round(n.h),
              i = Math.round(n.s * 100),
              a = Math.round(n.l * 100);
            return t.a === 1
              ? `hsl(` + r + `, ` + i + `%, ` + a + `%)`
              : `hsla(` + r + `, ` + i + `%, ` + a + `%, ` + t.roundA + `)`;
          }),
          (e.toHsv = (e) => {
            let t = Ka(e.r, e.g, e.b);
            return { h: t.h * 360, s: t.s, v: t.v, a: e.a };
          }),
          (e.toHsvString = (e) => {
            let t = Ka(e.r, e.g, e.b),
              n = Math.round(t.h * 360),
              r = Math.round(t.s * 100),
              i = Math.round(t.v * 100);
            return e.a === 1
              ? `hsv(` + n + `, ` + r + `%, ` + i + `%)`
              : `hsva(` + n + `, ` + r + `%, ` + i + `%, ` + e.roundA + `)`;
          }),
          (e.toName = (e) => {
            if (e.a === 0) return `transparent`;
            if (e.a < 1) return !1;
            let t = Ha(e.r, e.g, e.b, !0);
            for (let e of Object.keys(oy)) if (oy[e] === t) return e;
            return !1;
          }),
          (e.toHsl = (e) => ({ h: Math.round(e.h), s: e.s, l: e.l, a: e.a })),
          (e.toRgb = (e) => ({
            r: Math.round(e.r),
            g: Math.round(e.g),
            b: Math.round(e.b),
            a: e.a,
          })),
          (e.brighten = (t, n = 10) => {
            let r = e.toRgb(t);
            return (
              (r.r = Math.max(0, Math.min(255, r.r - Math.round(255 * -(n / 100))))),
              (r.g = Math.max(0, Math.min(255, r.g - Math.round(255 * -(n / 100))))),
              (r.b = Math.max(0, Math.min(255, r.b - Math.round(255 * -(n / 100))))),
              e(r)
            );
          }),
          (e.lighten = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.l += n / 100), (r.l = Math.min(1, Math.max(0, r.l))), e(r));
          }),
          (e.darken = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.l -= n / 100), (r.l = Math.min(1, Math.max(0, r.l))), e(r));
          }),
          (e.saturate = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.s += n / 100), (r.s = Math.min(1, Math.max(0, r.s))), e(r));
          }),
          (e.desaturate = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.s -= n / 100), (r.s = Math.min(1, Math.max(0, r.s))), e(r));
          }),
          (e.grayscale = (t) => e.desaturate(t, 100)),
          (e.hueRotate = (t, n) => {
            let r = e.toHsl(t);
            return ((r.h += n), (r.h = r.h > 360 ? r.h - 360 : r.h), e(r));
          }),
          (e.alpha = (t, n = 1) => e({ r: t.r, g: t.g, b: t.b, a: n })),
          (e.transparent = (t) => e.alpha(t, 0)),
          (e.multiplyAlpha = (t, n = 1) => e({ r: t.r, g: t.g, b: t.b, a: t.a * n })),
          (e.alphaComposite = (t, n) => {
            if (t.a === 1) return t;
            if (n.a < 1)
              throw Error(
                "Bottom color must be fully opaque for alpha blending, you should check and determine your own strategy for resolving alpha bottom layers, ie. `Color.alphaComposite(bottom, Color('white'))`"
              );
            return t.a === 0
              ? n
              : e({
                  r: Math.round(t.r * t.a + n.r * (1 - t.a)),
                  g: Math.round(t.g * t.a + n.g * (1 - t.a)),
                  b: Math.round(t.b * t.a + n.b * (1 - t.a)),
                  a: 1,
                });
          }),
          (e.interpolate = (t, n, r = `rgb`) => {
            if (!e.isColorObject(t) || !e.isColorObject(n))
              throw TypeError(`Both arguments for Color.interpolate must be Color objects`);
            return (i) => e.mixAsColor(t, n, i, !1, r);
          }),
          (e.mix = (t, n, { model: r = `rgb` } = {}) => {
            let i = typeof t == `string` ? e(t) : t,
              a = e.interpolate(i, n, r);
            return (t) => e.toRgbString(a(t));
          }),
          (e.mixAsColor = (t, r, i = 0.5, a = !1, o = `rgb`) => {
            let s = null;
            if (n.isRGB(o))
              s = e({
                r: Pa(i, [0, 1], [t.r, r.r], a),
                g: Pa(i, [0, 1], [t.g, r.g], a),
                b: Pa(i, [0, 1], [t.b, r.b], a),
                a: Pa(i, [0, 1], [t.a, r.a], a),
              });
            else {
              let c, l;
              (n.isHSL(o)
                ? ((c = e.toHsl(t)), (l = e.toHsl(r)))
                : ((c = e.toHusl(t)), (l = e.toHusl(r))),
                c.s === 0 ? (c.h = l.h) : l.s === 0 && (l.h = c.h));
              let u = c.h,
                d = l.h,
                f = d - u;
              f > 180 ? (f = d - 360 - u) : f < -180 && (f = d + 360 - u);
              let p = {
                h: Pa(i, [0, 1], [u, u + f], a),
                s: Pa(i, [0, 1], [c.s, l.s], a),
                l: Pa(i, [0, 1], [c.l, l.l], a),
                a: Pa(i, [0, 1], [t.a, r.a], a),
              };
              s = n.isHSL(o) ? e(p) : e(za(p.h, p.s, p.l, p.a));
            }
            return s;
          }),
          (e.random = (t = 1) => {
            function n() {
              return Math.floor(Math.random() * 255);
            }
            return e(`rgba(` + n() + `, ` + n() + `, ` + n() + `, ` + t + `)`);
          }),
          (e.grey = (t = 0.5, n = 1) => (
            (t = Math.floor(t * 255)),
            e(`rgba(` + t + `, ` + t + `, ` + t + `, ` + n + `)`)
          )),
          (e.gray = e.grey),
          (e.rgbToHsl = (e, t, n) => Ua(e, t, n)),
          (e.isValidColorProperty = (t, n) =>
            !(
              (t.toLowerCase().slice(-5) !== `color` && t !== `fill` && t !== `stroke`) ||
              typeof n != `string` ||
              !e.isColorString(n)
            )),
          (e.difference = (e, t) => {
            let n = (e.r + t.r) / 2,
              r = e.r - t.r,
              i = e.g - t.g,
              a = e.b - t.b,
              o = r ** 2,
              s = i ** 2,
              c = a ** 2;
            return Math.sqrt(2 * o + 4 * s + 3 * c + (n * (o - c)) / 256);
          }),
          (e.equal = (e, t, n = 0.1) =>
            !(
              Math.abs(e.r - t.r) >= n ||
              Math.abs(e.g - t.g) >= n ||
              Math.abs(e.b - t.b) >= n ||
              Math.abs(e.a - t.a) * 256 >= n
            )));
        function r(e) {
          e /= 255;
          let t = Math.abs(e);
          return t < 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * ((t + 0.055) / 1.055) ** 2.4;
        }
        return (
          (e.luminance = (t) => {
            let { r: n, g: i, b: a } = e.toRgb(t);
            return 0.2126 * r(n) + 0.7152 * r(i) + 0.0722 * r(a);
          }),
          (e.contrast = (t, n) => {
            let r = e.luminance(t),
              i = e.luminance(n);
            return (Math.max(r, i) + 0.05) / (Math.min(r, i) + 0.05);
          }),
          e
        );
      })()),
      (_y = (e) => e instanceof Pe),
      (vy = /* @__PURE__ */ Se((e, t) => {
        var n = Object.prototype.hasOwnProperty,
          r = `~`;
        function i() {}
        Object.create && ((i.prototype = Object.create(null)), new i().__proto__ || (r = !1));
        function a(e, t, n) {
          ((this.fn = e), (this.context = t), (this.once = n || !1));
        }
        function o(e, t, n, i, o) {
          if (typeof n != `function`) throw TypeError(`The listener must be a function`);
          var s = new a(n, i || e, o),
            c = r ? r + t : t;
          return (
            e._events[c]
              ? e._events[c].fn
                ? (e._events[c] = [e._events[c], s])
                : e._events[c].push(s)
              : ((e._events[c] = s), e._eventsCount++),
            e
          );
        }
        function s(e, t) {
          --e._eventsCount === 0 ? (e._events = new i()) : delete e._events[t];
        }
        function c() {
          ((this._events = new i()), (this._eventsCount = 0));
        }
        ((c.prototype.eventNames = function () {
          var e = [],
            t,
            i;
          if (this._eventsCount === 0) return e;
          for (i in (t = this._events)) n.call(t, i) && e.push(r ? i.slice(1) : i);
          return Object.getOwnPropertySymbols ? e.concat(Object.getOwnPropertySymbols(t)) : e;
        }),
          (c.prototype.listeners = function (e) {
            var t = r ? r + e : e,
              n = this._events[t];
            if (!n) return [];
            if (n.fn) return [n.fn];
            for (var i = 0, a = n.length, o = Array(a); i < a; i++) o[i] = n[i].fn;
            return o;
          }),
          (c.prototype.listenerCount = function (e) {
            var t = r ? r + e : e,
              n = this._events[t];
            return n ? (n.fn ? 1 : n.length) : 0;
          }),
          (c.prototype.emit = function (e, t, n, i, a, o) {
            var s = r ? r + e : e;
            if (!this._events[s]) return !1;
            var c = this._events[s],
              l = arguments.length,
              u,
              d;
            if (c.fn) {
              switch ((c.once && this.removeListener(e, c.fn, void 0, !0), l)) {
                case 1:
                  return (c.fn.call(c.context), !0);
                case 2:
                  return (c.fn.call(c.context, t), !0);
                case 3:
                  return (c.fn.call(c.context, t, n), !0);
                case 4:
                  return (c.fn.call(c.context, t, n, i), !0);
                case 5:
                  return (c.fn.call(c.context, t, n, i, a), !0);
                case 6:
                  return (c.fn.call(c.context, t, n, i, a, o), !0);
              }
              for (d = 1, u = Array(l - 1); d < l; d++) u[d - 1] = arguments[d];
              c.fn.apply(c.context, u);
            } else {
              var f = c.length,
                p;
              for (d = 0; d < f; d++)
                switch ((c[d].once && this.removeListener(e, c[d].fn, void 0, !0), l)) {
                  case 1:
                    c[d].fn.call(c[d].context);
                    break;
                  case 2:
                    c[d].fn.call(c[d].context, t);
                    break;
                  case 3:
                    c[d].fn.call(c[d].context, t, n);
                    break;
                  case 4:
                    c[d].fn.call(c[d].context, t, n, i);
                    break;
                  default:
                    if (!u) for (p = 1, u = Array(l - 1); p < l; p++) u[p - 1] = arguments[p];
                    c[d].fn.apply(c[d].context, u);
                }
            }
            return !0;
          }),
          (c.prototype.on = function (e, t, n) {
            return o(this, e, t, n, !1);
          }),
          (c.prototype.once = function (e, t, n) {
            return o(this, e, t, n, !0);
          }),
          (c.prototype.removeListener = function (e, t, n, i) {
            var a = r ? r + e : e;
            if (!this._events[a]) return this;
            if (!t) return (s(this, a), this);
            var o = this._events[a];
            if (o.fn) o.fn === t && (!i || o.once) && (!n || o.context === n) && s(this, a);
            else {
              for (var c = 0, l = [], u = o.length; c < u; c++)
                (o[c].fn !== t || (i && !o[c].once) || (n && o[c].context !== n)) && l.push(o[c]);
              l.length ? (this._events[a] = l.length === 1 ? l[0] : l) : s(this, a);
            }
            return this;
          }),
          (c.prototype.removeAllListeners = function (e) {
            var t;
            return (
              e
                ? ((t = r ? r + e : e), this._events[t] && s(this, t))
                : ((this._events = new i()), (this._eventsCount = 0)),
              this
            );
          }),
          (c.prototype.off = c.prototype.removeListener),
          (c.prototype.addListener = c.prototype.on),
          (c.prefixed = r),
          (c.EventEmitter = c),
          t !== void 0 && (t.exports = c));
      })),
      (yy = vy().EventEmitter),
      (by = class {
        _emitter = new yy();
        eventNames() {
          return this._emitter.eventNames();
        }
        eventListeners() {
          let e = {};
          for (let t of this._emitter.eventNames()) e[t] = this._emitter.listeners(t);
          return e;
        }
        on(e, t) {
          this.addEventListener(e, t, !1, !1, this);
        }
        off(e, t) {
          this.removeEventListeners(e, t);
        }
        once(e, t) {
          this.addEventListener(e, t, !0, !1, this);
        }
        unique(e, t) {
          this.addEventListener(e, t, !1, !0, this);
        }
        addEventListener(e, t, n, r, i) {
          if (r) {
            for (let e of this._emitter.eventNames()) if (t === this._emitter.listeners(e)) return;
          }
          n === !0 ? this._emitter.once(e, t, i) : this._emitter.addListener(e, t, i);
        }
        removeEventListeners(e, t) {
          e ? this._emitter.removeListener(e, t) : this.removeAllEventListeners();
        }
        removeAllEventListeners() {
          this._emitter.removeAllListeners();
        }
        countEventListeners(e) {
          if (e) return this._emitter.listeners(e).length;
          {
            let e = 0;
            for (let t of this._emitter.eventNames()) e += this._emitter.listeners(t).length;
            return e;
          }
        }
        emit(e, ...t) {
          this._emitter.emit(e, ...t);
        }
      }),
      (xy = (e) => {
        setTimeout(e, 1 / 60);
      }),
      (Sy = Et.requestAnimationFrame || xy),
      (Cy = (e) => Sy(e)),
      (wy = 1 / 60),
      (Ty = class extends by {
        _started = !1;
        _frame = 0;
        _frameTasks = [];
        addFrameTask(e) {
          this._frameTasks.push(e);
        }
        _processFrameTasks() {
          let e = this._frameTasks,
            t = e.length;
          if (t !== 0) {
            for (let n = 0; n < t; n++) e[n]?.();
            e.length = 0;
          }
        }
        static set TimeStep(e) {
          wy = e;
        }
        static get TimeStep() {
          return wy;
        }
        constructor(e = !1) {
          (super(), e && this.start());
        }
        start() {
          return (this._started || ((this._frame = 0), (this._started = !0), Cy(this.tick)), this);
        }
        stop() {
          return ((this._started = !1), this);
        }
        get frame() {
          return this._frame;
        }
        get time() {
          return this._frame * wy;
        }
        tick = () => {
          this._started &&
            (Cy(this.tick),
            this.emit(`update`, this._frame, wy),
            this.emit(`render`, this._frame, wy),
            this._processFrameTasks(),
            this._frame++);
        };
      }),
      (Ey = /* @__PURE__ */ new Ty()),
      (Dy = (e) => ({
        correct: (t, { projectionDelta: n, treeScale: r }) => {
          if ((typeof t == `string` && (t = parseFloat(t)), t === 0)) return `0px`;
          let i = t;
          return (
            n && r && ((i = Math.round(t / n[e].scale / r[e])), (i = Math.max(i, 1))),
            i + `px`
          );
        },
      })),
      Ce({
        borderTopWidth: Dy(`y`),
        borderLeftWidth: Dy(`x`),
        borderRightWidth: Dy(`x`),
        borderBottomWidth: Dy(`y`),
      }),
      (Oy = /* @__PURE__ */ p.createContext({
        getLayoutId: (e) => null,
        persistLayoutIdCache: () => {},
        top: !1,
        enabled: !0,
      })),
      (ky = {
        background: void 0,
        display: `flex`,
        flexDirection: `column`,
        justifyContent: `center`,
        alignItems: `center`,
        lineHeight: `1.4em`,
        textOverflow: `ellipsis`,
        overflow: `hidden`,
        minHeight: 0,
        width: `100%`,
        height: `100%`,
      }),
      (Ay = {
        ...ky,
        border: `1px solid rgba(149, 149, 149, 0.15)`,
        borderRadius: 6,
        fontSize: `12px`,
        backgroundColor: `rgba(149, 149, 149, 0.1)`,
        color: `#a5a5a5`,
      }),
      (jy = {
        overflow: `hidden`,
        whiteSpace: `nowrap`,
        textOverflow: `ellipsis`,
        maxWidth: `100%`,
        flexShrink: 0,
        padding: `0 10px`,
      }),
      (My = { ...jy, fontWeight: 500 }),
      (Ny = {
        ...jy,
        whiteSpace: `pre`,
        maxHeight: `calc(50% - calc(20px * var(--framerInternalCanvas-canvasPlaceholderContentScaleFactor, 1)))`,
        WebkitMaskImage: `linear-gradient(to bottom, black 80%, transparent 100%)`,
      }),
      (Py = (e) => e),
      (Fy =
        /^(?:children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|download|draggable|encType|enterKeyHint|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|[dkrxyz]|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y1|y2|yChannelSelector|zoomAndPan|for|class|autofocus|(?:[Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*)$/u),
      (Iy = /* #__PURE__ */ Eo(
        (e) =>
          Fy.test(e) || (e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) < 91)
      )),
      (Ly = (e) => () => {
        Ea(e);
      }),
      (Ry = () => () => {}),
      (zy = {
        imagePlaceholderSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="126" height="126"><path id="a" d="M126 0v21.584L21.584 126H0v-17.585L108.415 0H126Zm0 108.414V126h-17.586L126 108.414Zm0-84v39.171L63.585 126H24.414L126 24.414Zm0 42v39.17L105.584 126h-39.17L126 66.414ZM105.586 0 0 105.586V66.415L66.415 0h39.171Zm-42 0L0 63.586V24.415L24.415 0h39.171Zm-42 0L0 21.586V0h21.586Z" fill="rgb(136, 136, 136, 0.2)" fill-rule="evenodd"/></svg>`,
        useImageSource(e) {
          return e.src ?? ``;
        },
        useImageElement(e, t, n) {
          let r = Vy.useImageSource(e, t, n);
          return d(() => {
            let t = new Image();
            return ((t.src = r), e.srcSet && (t.srcset = e.srcSet), t);
          }, [r, e.srcSet]);
        },
        canRenderOptimizedCanvasImage() {
          return !1;
        },
        fontStore: {
          isSelectorLoaded() {
            return !0;
          },
          async loadFonts() {
            return { newlyLoadedFontCount: 0 };
          },
          async loadWebFontsFromSelectors() {
            return [];
          },
          async loadMissingFonts() {},
        },
        isOnPageCanvas: !1,
      }),
      (By = !1),
      (Vy = /* @__PURE__ */ new Proxy(zy, {
        get(e, t, n) {
          return Reflect.has(e, t)
            ? Reflect.get(e, t, n)
            : [`getLogger`].includes(String(t))
              ? Ry()
              : Ly(
                  By
                    ? `${String(t)} is not available in this version of Framer.`
                    : `${String(t)} is only available inside of Framer. https://www.framer.com/`
                );
        },
      })),
      (Hy = {
        isSelectorLoaded(e) {
          return Vy.fontStore.isSelectorLoaded(e);
        },
        loadFonts(e) {
          return Vy.fontStore.loadFonts(e);
        },
        loadWebFontsFromSelectors(e) {
          return Vy.fontStore.loadWebFontsFromSelectors(e);
        },
        loadMissingFonts(e, t) {
          return Vy.fontStore.loadMissingFonts(e, t);
        },
      }),
      (Uy = { borderRadius: `inherit`, cornerShape: `inherit` }),
      (Wy = { position: `absolute`, ...Uy, top: 0, right: 0, bottom: 0, left: 0 }),
      (Gy = `src`),
      (Ky = {
        isImageObject: function (e) {
          return !e || typeof e == `string` ? !1 : typeof e == `object` && Gy in e;
        },
      }),
      (qy = /* @__PURE__ */ (() => {
        function e(e, t) {
          return { a: e, b: t };
        }
        return (
          (e.offset = (t, n) => {
            let r = Uo(Na.angleFromX(t.a, t.b)),
              i = n * Math.sin(r),
              a = n * Math.cos(r);
            return e({ x: t.a.x + i, y: t.a.y - a }, { x: t.b.x + i, y: t.b.y - a });
          }),
          (e.intersection = (e, t, n) => {
            let r = e.a.x,
              i = e.a.y,
              a = e.b.x,
              o = e.b.y,
              s = t.a.x,
              c = t.a.y,
              l = t.b.x,
              u = t.b.y,
              d = (l - s) * (c - i) - (u - c) * (s - r),
              f = (l - s) * (o - i) - (u - c) * (a - r),
              p = (a - r) * (c - i) - (o - i) * (s - r);
            if ((d === 0 && f === 0) || f === 0) return null;
            let m = d / f,
              h = p / f;
            return n && (m < 0 || m > 1 || h < 0 || h > 1)
              ? null
              : { x: r + m * (a - r), y: i + m * (o - i) };
          }),
          (e.intersectionAngle = (e, t) => {
            let n = e.b.x - e.a.x,
              r = e.b.y - e.a.y,
              i = t.b.x - t.a.x,
              a = t.b.y - t.a.y;
            return Math.atan2(n * a - r * i, n * i + r * a) * (180 / Math.PI);
          }),
          (e.isOrthogonal = (e) => e.a.x === e.b.x || e.a.y === e.b.y),
          (e.perpendicular = (t, n) => {
            let r = t.a.x - t.b.x,
              i = t.a.y - t.b.y;
            return e(Na(n.x - i, n.y + r), n);
          }),
          (e.projectPoint = (t, n) => {
            let r = e.perpendicular(t, n);
            return e.intersection(t, r);
          }),
          (e.pointAtPercentDistance = (t, n) => {
            let r = e.distance(t),
              i = (n * r) / r;
            return { x: i * t.b.x + (1 - i) * t.a.x, y: i * t.b.y + (1 - i) * t.a.y };
          }),
          (e.distance = (e) => Na.distance(e.a, e.b)),
          e
        );
      })()),
      (X = {
        equals: function (e, t) {
          return e === t
            ? !0
            : !e || !t
              ? !1
              : e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
        },
        from: (e) => ({ x: e.x, y: e.y, width: e.width, height: e.height }),
        atOrigin: (e) => ({ x: 0, y: 0, width: e.width, height: e.height }),
        fromTwoPoints: (e, t) => ({
          x: Math.min(e.x, t.x),
          y: Math.min(e.y, t.y),
          width: Math.abs(e.x - t.x),
          height: Math.abs(e.y - t.y),
        }),
        fromRect: (e) => ({
          x: e.left,
          y: e.top,
          width: e.right - e.left,
          height: e.bottom - e.top,
        }),
        multiply: (e, t) => ({ x: e.x * t, y: e.y * t, width: e.width * t, height: e.height * t }),
        divide: (e, t) => X.multiply(e, 1 / t),
        offset: (e, t) => {
          let n = typeof t.x == `number` ? t.x : 0,
            r = typeof t.y == `number` ? t.y : 0;
          return { ...e, x: e.x + n, y: e.y + r };
        },
        inflate: (e, t) => {
          if (t === 0) return e;
          let n = 2 * t;
          return { x: e.x - t, y: e.y - t, width: e.width + n, height: e.height + n };
        },
        pixelAligned: (e) => {
          let t = Math.round(e.x),
            n = Math.round(e.y),
            r = Math.round(e.x + e.width),
            i = Math.round(e.y + e.height);
          return { x: t, y: n, width: Math.max(r - t, 0), height: Math.max(i - n, 0) };
        },
        halfPixelAligned: (e) => {
          let t = Math.round(e.x * 2) / 2,
            n = Math.round(e.y * 2) / 2,
            r = Math.round((e.x + e.width) * 2) / 2,
            i = Math.round((e.y + e.height) * 2) / 2;
          return { x: t, y: n, width: Math.max(r - t, 1), height: Math.max(i - n, 1) };
        },
        round: (e, t = 0) => ({
          x: Aa(e.x, t),
          y: Aa(e.y, t),
          width: Aa(e.width, t),
          height: Aa(e.height, t),
        }),
        roundToOutside: (e) => {
          let t = Math.floor(e.x),
            n = Math.floor(e.y),
            r = Math.ceil(e.x + e.width),
            i = Math.ceil(e.y + e.height);
          return { x: t, y: n, width: Math.max(r - t, 0), height: Math.max(i - n, 0) };
        },
        minX: (e) => e.x,
        maxX: (e) => e.x + e.width,
        minY: (e) => e.y,
        maxY: (e) => e.y + e.height,
        positions: (e) => ({
          minX: e.x,
          midX: e.x + e.width / 2,
          maxX: X.maxX(e),
          minY: e.y,
          midY: e.y + e.height / 2,
          maxY: X.maxY(e),
        }),
        center: (e) => ({ x: e.x + e.width / 2, y: e.y + e.height / 2 }),
        boundingRectFromPoints: (e) => {
          let t = 1 / 0,
            n = -1 / 0,
            r = 1 / 0,
            i = -1 / 0;
          for (let a = 0; a < e.length; a++) {
            let o = e[a];
            ((t = Math.min(t, o.x)),
              (n = Math.max(n, o.x)),
              (r = Math.min(r, o.y)),
              (i = Math.max(i, o.y)));
          }
          return { x: t, y: r, width: n - t, height: i - r };
        },
        fromPoints: (e) => {
          let [t, n, r, i] = e,
            { x: a, y: o } = t;
          return { x: a, y: o, width: Na.distance(t, n), height: Na.distance(t, i) };
        },
        merge: (...e) => {
          let t = { x: Math.min(...e.map(X.minX)), y: Math.min(...e.map(X.minY)) },
            n = { x: Math.max(...e.map(X.maxX)), y: Math.max(...e.map(X.maxY)) };
          return X.fromTwoPoints(t, n);
        },
        intersection: (e, t) => {
          let n = Math.max(e.x, t.x),
            r = Math.min(e.x + e.width, t.x + t.width),
            i = Math.max(e.y, t.y),
            a = Math.min(e.y + e.height, t.y + t.height);
          return { x: n, y: i, width: r - n, height: a - i };
        },
        points: (e) => [
          { x: X.minX(e), y: X.minY(e) },
          { x: X.minX(e), y: X.maxY(e) },
          { x: X.maxX(e), y: X.minY(e) },
          { x: X.maxX(e), y: X.maxY(e) },
        ],
        pointsAtOrigin: (e) => [
          { x: 0, y: 0 },
          { x: e.width, y: 0 },
          { x: e.width, y: e.height },
          { x: 0, y: e.height },
        ],
        transform: (e, t) => {
          let { x: n, y: r } = t.transformPoint({ x: e.x, y: e.y }),
            { x: i, y: a } = t.transformPoint({ x: e.x + e.width, y: e.y }),
            { x: o, y: s } = t.transformPoint({ x: e.x + e.width, y: e.y + e.height }),
            { x: c, y: l } = t.transformPoint({ x: e.x, y: e.y + e.height }),
            u = Math.min(n, i, o, c),
            d = Math.max(n, i, o, c) - u,
            f = Math.min(r, a, s, l);
          return { x: u, y: f, width: d, height: Math.max(r, a, s, l) - f };
        },
        containsPoint: (e, t) =>
          !(
            t.x < X.minX(e) ||
            t.x > X.maxX(e) ||
            t.y < X.minY(e) ||
            t.y > X.maxY(e) ||
            Number.isNaN(e.x) ||
            Number.isNaN(e.y)
          ),
        containsRect: (e, t) => {
          for (let n of X.points(t)) if (!X.containsPoint(e, n)) return !1;
          return !0;
        },
        toCSS: (e) => ({
          display: `block`,
          transform: `translate(${e.x}px, ${e.y}px)`,
          width: `${e.width}px`,
          height: `${e.height}px`,
        }),
        inset: (e, t) => ({
          x: e.x + t,
          y: e.y + t,
          width: Math.max(0, e.width - 2 * t),
          height: Math.max(0, e.height - 2 * t),
        }),
        intersects: (e, t) =>
          !(t.x >= X.maxX(e) || X.maxX(t) <= e.x || t.y >= X.maxY(e) || X.maxY(t) <= e.y),
        overlapHorizontally: (e, t) => {
          let n = X.maxX(e),
            r = X.maxX(t);
          return n > t.x && r > e.x;
        },
        overlapVertically: (e, t) => {
          let n = X.maxY(e),
            r = X.maxY(t);
          return n > t.y && r > e.y;
        },
        doesNotIntersect: (e, t) => !t.some((t) => X.intersects(t, e)),
        isEqual: (e, t) => X.equals(e, t),
        cornerPoints: (e) => {
          let t = e.x,
            n = e.x + e.width,
            r = e.y,
            i = e.y + e.height;
          return [
            { x: t, y: r },
            { x: n, y: r },
            { x: n, y: i },
            { x: t, y: i },
          ];
        },
        midPoints: (e) => {
          let t = e.x,
            n = e.x + e.width / 2,
            r = e.x + e.width,
            i = e.y,
            a = e.y + e.height / 2,
            o = e.y + e.height;
          return [
            { x: n, y: i },
            { x: r, y: a },
            { x: n, y: o },
            { x: t, y: a },
          ];
        },
        pointDistance: (e, t) => {
          let n = 0,
            r = 0;
          return (
            t.x < e.x ? (n = e.x - t.x) : t.x > X.maxX(e) && (n = t.x - X.maxX(e)),
            t.y < e.y ? (r = e.y - t.y) : t.y > X.maxY(e) && (r = t.y - X.maxY(e)),
            Na.distance({ x: n, y: r }, { x: 0, y: 0 })
          );
        },
        delta: (e, t) => {
          let n = { x: X.minX(e), y: X.minY(e) },
            r = { x: X.minX(t), y: X.minY(t) };
          return { x: n.x - r.x, y: n.y - r.y };
        },
        withMinSize: (e, t) => {
          let { width: n, height: r } = t,
            i = e.width - n,
            a = e.height - r;
          return {
            width: Math.max(e.width, n),
            height: Math.max(e.height, r),
            x: e.width < n ? e.x + i / 2 : e.x,
            y: e.height < r ? e.y + a / 2 : e.y,
          };
        },
        anyPointsOutsideRect: (e, t) => {
          let n = X.minX(e),
            r = X.minY(e),
            i = X.maxX(e),
            a = X.maxY(e);
          for (let e of t) if (e.x < n || e.x > i || e.y < r || e.y > a) return !0;
          return !1;
        },
        edges: (e) => {
          let [t, n, r, i] = X.cornerPoints(e);
          return [qy(t, n), qy(n, r), qy(r, i), qy(i, t)];
        },
        rebaseRectOnto: (e, t, n, r) => {
          let i = { ...e };
          switch (n) {
            case `bottom`:
            case `top`:
              switch (r) {
                case `start`:
                  i.x = t.x;
                  break;
                case `center`:
                  i.x = t.x + t.width / 2 - e.width / 2;
                  break;
                case `end`:
                  i.x = t.x + t.width - e.width;
                  break;
                default:
                  H(r);
              }
              break;
            case `left`:
              i.x = t.x - e.width;
              break;
            case `right`:
              i.x = t.x + t.width;
              break;
            default:
              H(n);
          }
          switch (n) {
            case `left`:
            case `right`:
              switch (r) {
                case `start`:
                  i.y = t.y;
                  break;
                case `center`:
                  i.y = t.y + t.height / 2 - e.height / 2;
                  break;
                case `end`:
                  i.y = t.y + t.height - e.height;
                  break;
                default:
                  H(r);
              }
              break;
            case `top`:
              i.y = t.y - e.height;
              break;
            case `bottom`:
              i.y = t.y + t.height;
              break;
            default:
              H(n);
          }
          return i;
        },
        constrain: (e, t) => {
          if (!t) return e;
          let n = Math.max(e.y, t.y);
          n = Math.min(n, t.y + t.height - e.height);
          let r = Math.max(e.x, t.x);
          return (
            (r = Math.min(r, t.x + t.width - e.width)),
            { x: r, y: n, width: e.width, height: e.height }
          );
        },
        closestEdge: (e, t) => {
          let n = X.center(e),
            r = qy(t, n),
            i = X.edges(e);
          for (let e = 0; e < i.length; e++) {
            let t = i[e];
            if (t && qy.intersection(r, t, !0)) {
              let n = Jy[e];
              return (V(n, () => `Invalid edge name: ${JSON.stringify(Jy)}`), { edge: t, name: n });
            }
          }
        },
        closestRect: (e, t) => {
          let n = 0,
            r = e[0];
          V(r, `Rect array is empty`);
          let i = X.pointDistance(r, t);
          for (let a = 1; a < e.length; a += 1) {
            let o = e[a];
            V(o);
            let s = X.pointDistance(o, t);
            if ((s < i && ((n = a), (r = o), (i = s)), i === 0)) break;
          }
          return { rect: r, index: n };
        },
      }),
      (Jy = [`top`, `right`, `bottom`, `left`]),
      (Yy = {
        quickfix: (e) => (
          (Wo(e.widthType) || Wo(e.heightType)) && (e.aspectRatio = null),
          K(e.aspectRatio) &&
            (e.left && e.right && (e.widthType = 0),
            e.top && e.bottom && (e.heightType = 0),
            e.left && e.right && e.top && e.bottom && (e.bottom = !1),
            e.widthType !== 0 && e.heightType !== 0 && (e.heightType = 0)),
          e.left &&
            e.right &&
            ((e.fixedSize || Wo(e.widthType) || K(e.maxWidth)) && (e.right = !1),
            (e.widthType = 0)),
          e.top &&
            e.bottom &&
            ((e.fixedSize || Wo(e.heightType) || K(e.maxHeight)) && (e.bottom = !1),
            (e.heightType = 0)),
          e
        ),
      }),
      (Xy = {
        fromProperties: (e) => {
          let {
              left: t,
              right: n,
              top: r,
              bottom: i,
              width: a,
              height: o,
              centerX: s,
              centerY: c,
              aspectRatio: l,
              autoSize: u,
            } = e,
            d = Yy.quickfix({
              left: K(t) || Oa(t),
              right: K(n) || Oa(n),
              top: K(r) || Oa(r),
              bottom: K(i) || Oa(i),
              widthType: Go(a),
              heightType: Go(o),
              aspectRatio: l || null,
              fixedSize: u === !0,
            }),
            f = null,
            p = null,
            m = 0,
            h = 0;
          if (d.widthType !== 0 && typeof a == `string`) {
            let e = parseFloat(a);
            a.endsWith(`fr`)
              ? ((m = 3), (f = e))
              : a === `auto`
                ? (m = 2)
                : ((m = 1), (f = e / 100));
          } else a !== void 0 && typeof a != `string` && (f = ny.getNumber(a));
          if (d.heightType !== 0 && typeof o == `string`) {
            let e = parseFloat(o);
            o.endsWith(`fr`)
              ? ((h = 3), (p = e))
              : o === `auto`
                ? (h = 2)
                : ((h = 1), (p = parseFloat(o) / 100));
          } else o !== void 0 && typeof o != `string` && (p = ny.getNumber(o));
          let g = 0.5,
            _ = 0.5;
          return (
            s && (g = parseFloat(s) / 100),
            c && (_ = parseFloat(c) / 100),
            {
              left: d.left ? ny.getNumber(t) : null,
              right: d.right ? ny.getNumber(n) : null,
              top: d.top ? ny.getNumber(r) : null,
              bottom: d.bottom ? ny.getNumber(i) : null,
              widthType: m,
              heightType: h,
              width: f,
              height: p,
              aspectRatio: d.aspectRatio || null,
              centerAnchorX: g,
              centerAnchorY: _,
            }
          );
        },
        toSize: (e, t, n, r) => {
          let i = null,
            a = null,
            o = t?.sizing ? ny.getNumber(t?.sizing.width) : null,
            s = t?.sizing ? ny.getNumber(t?.sizing.height) : null,
            c = Zo(e.left, e.right);
          if (o && K(c)) i = o - c;
          else if (n && Wo(e.widthType)) i = n.width;
          else if (K(e.width))
            switch (e.widthType) {
              case 0:
                i = e.width;
                break;
              case 3:
                i = r ? (r.freeSpaceInParent.width / r.freeSpaceUnitDivisor.width) * e.width : null;
                break;
              case 1:
              case 4:
                o && (i = o * e.width);
                break;
              case 2:
              case 5:
                break;
              default:
                H(e.widthType);
            }
          let l = Zo(e.top, e.bottom);
          if (s && K(l)) a = s - l;
          else if (n && Wo(e.heightType)) a = n.height;
          else if (K(e.height))
            switch (e.heightType) {
              case 0:
                a = e.height;
                break;
              case 3:
                a = r
                  ? (r.freeSpaceInParent.height / r.freeSpaceUnitDivisor.height) * e.height
                  : null;
                break;
              case 1:
              case 4:
                s && (a = s * e.height);
                break;
              case 2:
              case 5:
                break;
              default:
                H(e.heightType);
            }
          return Xo(i, a, e, { height: s ?? 0, width: o ?? 0 }, t?.viewport);
        },
        toRect: (e, t = null, n = null, r = !1, i = null) => {
          let a = e.left || 0,
            o = e.top || 0,
            { width: s, height: c } = Xy.toSize(e, t, n, i),
            l = t?.positioning ?? null,
            u = l ? ny.getNumber(l.width) : null,
            d = l ? ny.getNumber(l.height) : null;
          (e.left === null
            ? u && e.right !== null
              ? (a = u - e.right - s)
              : u && (a = e.centerAnchorX * u - s / 2)
            : (a = e.left),
            e.top === null
              ? d && e.bottom !== null
                ? (o = d - e.bottom - c)
                : d && (o = e.centerAnchorY * d - c / 2)
              : (o = e.top));
          let f = { x: a, y: o, width: s, height: c };
          return r ? X.pixelAligned(f) : f;
        },
      }),
      (Zy = 200),
      (Qy = 200),
      ($y = /* @__PURE__ */ p.createContext({ parentSize: 0 })),
      (eb = (e) => {
        let t = as(),
          { parentSize: n, children: r } = e,
          i = p.useMemo(() => ({ parentSize: n }), [ss(n), cs(n)]);
        return t === 1 ? r || null : /* @__PURE__ */ O($y.Provider, { value: i, children: r });
      }),
      (tb = /* @__PURE__ */ p.createContext(void 0)),
      (nb = `style[data-framer-css-ssr-minified]`),
      (rb = /* #__PURE__ */ (() => {
        if (!rr()) return /* @__PURE__ */ new Set();
        let e = document.querySelector(nb)?.getAttribute(`data-framer-components`);
        return e ? new Set(e.split(` `)) : /* @__PURE__ */ new Set();
      })()),
      (ib = `data-framer-css-ssr`),
      (ab = (e, t, n) => (
        ms() &&
          n !== void 0 &&
          !Ve(t) &&
          (Array.isArray(t)
            ? t
            : t.split(`
`)
          ).filter(Boolean),
        p.forwardRef((r, i) => {
          let { sheet: a, cache: s } = p.useContext(tb) ?? {},
            c = n;
          if (!rr()) {
            Ve(t) && (t = t(hs(), r));
            let e = Array.isArray(t)
              ? t.join(`
`)
              : t;
            sb.add(e, c);
          }
          return (
            o(() => {
              (c && rb.has(c)) ||
                (Ve(t)
                  ? t(hs(), r)
                  : Array.isArray(t)
                    ? t
                    : t.split(`
`)
                ).forEach((e) => e && tt(e, a, s));
            }, []),
            /* @__PURE__ */ O(e, { ...r, ref: i })
          );
        })
      )),
      (ob = class {
        styles = /* @__PURE__ */ new Set();
        componentIds = /* @__PURE__ */ new Set();
        add(e, t) {
          (this.styles.add(e), t && this.componentIds.add(t));
        }
        getStyles() {
          return this.styles;
        }
        getComponentIds() {
          return this.componentIds;
        }
        clear() {
          (this.styles.clear(), this.componentIds.clear());
        }
      }),
      (sb = /* @__PURE__ */ new ob()),
      (ub = /* @__PURE__ */ er()),
      (db = /* @__PURE__ */ p.createContext(!1)),
      (fb = class {
        sharedResizeObserver;
        callbacks = /* @__PURE__ */ new WeakMap();
        constructor() {
          this.sharedResizeObserver = new ResizeObserver(this.updateResizedElements.bind(this));
        }
        updateResizedElements(e) {
          for (let t of e) {
            let e = this.callbacks.get(t.target);
            e && e(t.contentRect);
          }
        }
        observeElementWithCallback(e, t) {
          (this.sharedResizeObserver.observe(e), this.callbacks.set(e, t));
        }
        unobserve(e) {
          (this.sharedResizeObserver.unobserve(e), this.callbacks.delete(e));
        }
      }),
      (pb = rr() ? new fb() : void 0),
      (mb = `0.000001px`),
      (hb = ` translateZ(${mb})`),
      (gb = ar() || tr() || or()),
      (_b = /* @__PURE__ */ (() => {
        class e extends b {
          static defaultProps = {};
          static applyWillChange(e, t, n) {
            e.willChangeTransform && (n ? Ms(t) : Ns(t));
          }
          layerElement = null;
          setLayerElement = (e) => {
            this.layerElement = e;
          };
          shouldComponentUpdate(e, t) {
            return e._needsMeasure || this.state !== t || !fn(this.props, e);
          }
          componentDidUpdate(e) {
            Py(this.props).clip &&
              Py(this.props).radius === 0 &&
              Py(e).radius !== 0 &&
              Fs(this.layerElement, `overflow`, `hidden`, !1);
          }
        }
        return e;
      })()),
      (vb = (e) => {
        let t = 0,
          n,
          r;
        if (e.length === 0) return t;
        for (n = 0; n < e.length; n++) ((r = e.charCodeAt(n)), (t = (t << 5) - t + r), (t |= 0));
        return t;
      }),
      (yb = {
        hueRotate: (e, t) => Y.toHslString(Y.hueRotate(Y(e), t)),
        setAlpha: (e, t) => Y.toRgbString(Y.alpha(Y(e), t)),
        getAlpha: (e) => {
          let t = Qa(e);
          return t ? t.a : 1;
        },
        multiplyAlpha: (e, t) => Y.toRgbString(Y.multiplyAlpha(Y(e), t)),
        toHexValue: (e) => Y.toHex(Y(e)).toUpperCase(),
        toHex: (e) => Y.toHexString(Y(e)).toUpperCase(),
        toRgb: (e) => Y.toRgb(Y(e)),
        toRgbString: (e) => Y.toRgbString(Y(e)),
        toHSV: (e) => Y.toHsv(Y(e)),
        toHSL: (e) => Y.toHsl(Y(e)),
        toHslString: (e) => Y.toHslString(Y(e)),
        toHsvString: (e) => Y.toHsvString(Y(e)),
        hsvToHSLString: (e) => Y.toHslString(Y(Ba(e.h, e.s, e.v, e.a))),
        hsvToHexValue: (e) => Y.toHex(Y(Ba(e.h, e.s, e.v, e.a))).toUpperCase(),
        hsvToHex: (e) => Y.toHexString(Y(Ba(e.h, e.s, e.v, e.a))).toUpperCase(),
        hsvToRgbString: (e) => Y.toRgbString(Y(Ba(e.h, e.s, e.v, e.a))),
        hsvToString: (e) => Ba(e.h, e.s, e.v),
        rgbaToString: (e) => Y.toRgbString(Y(e)),
        rgbToHexValue: (e) => Y.toHex(Y(e)),
        rgbToHexString: (e) => Y.toHexString(Y(e)),
        hslToString: (e) => Y.toHslString(Y(e)),
        hslToRgbString: (e) => Y.toRgbString(Y(e)),
        toColorPickerSquare: (e) => Y.toRgbString(Y({ h: e, s: 1, l: 0.5, a: 1 })),
        isValid: (e) => Y(e).isValid !== !1,
        equals: (e, t) =>
          Y.isP3String(e) || Y.isP3String(t)
            ? e === t
            : (typeof e == `string` && (e = Y(e)),
              typeof t == `string` && (t = Y(t)),
              Y.equal(e, t)),
        toHexOrRgbaString: (e) => {
          let t = Y(e);
          return t.a === 1 ? Y.toHexString(t) : Y.toRgbString(t);
        },
        toFormatString: (e) => (Y.isP3String(e) ? e : Y.toRgbString(Y(e))),
      }),
      (bb = /var\(.+\)/u),
      (xb = /* @__PURE__ */ new Map()),
      (Sb = [`stops`]),
      (Cb = [`start`, `end`]),
      (wb = [`angle`, `alpha`]),
      (Tb = {
        isLinearGradient: (e) => B(e) && wb.every((t) => t in e) && (Us(e) || Hs(e)),
        hash: (e) => e.angle ^ Vs(e, e.alpha),
        toCSS: (e, t, n) => {
          let r = Bs(e, e.alpha),
            i = t === void 0 ? e.angle : t;
          return `linear-gradient(${Math.round(i)}deg, ${r.map((e) => `${n?.(e.value) ?? e.value} ${e.position * 100}%`).join(`, `)})`;
        },
      }),
      (Eb = [`widthFactor`, `heightFactor`, `centerAnchorX`, `centerAnchorY`, `alpha`]),
      (Db = {
        isRadialGradient: (e) => B(e) && Eb.every((t) => t in e) && (Us(e) || Hs(e)),
        hash: (e) =>
          e.centerAnchorX ^ e.centerAnchorY ^ e.widthFactor ^ e.heightFactor ^ Vs(e, e.alpha),
        toCSS: (e, t) => {
          let { alpha: n, widthFactor: r, heightFactor: i, centerAnchorX: a, centerAnchorY: o } = e,
            s = Bs(e, n),
            c = s.map((e, n) => {
              let r = s[n + 1],
                i = e.position === 1 && r?.position === 1 ? e.position - 1e-4 : e.position;
              return `${t?.(e.value) ?? e.value} ${i * 100}%`;
            });
          return `radial-gradient(${r * 100}% ${i * 100}% at ${a * 100}% ${o * 100}%, ${c.join(`, `)})`;
        },
      }),
      (Ob = [
        `onClick`,
        `onDoubleClick`,
        `onMouse`,
        `onMouseDown`,
        `onMouseUp`,
        `onTapDown`,
        `onTap`,
        `onTapUp`,
        `onPointer`,
        `onPointerDown`,
        `onPointerUp`,
        `onTouch`,
        `onTouchDown`,
        `onTouchUp`,
      ]),
      (kb = /* @__PURE__ */ new Set([...Ob, ...Ob.map((e) => `${e}Capture`)])),
      (Ab = `overflow`),
      (jb = { x: 0, y: 0, width: 200, height: 200 }),
      (Mb = /* @__PURE__ */ new Set([
        `width`,
        `height`,
        `opacity`,
        `overflow`,
        `radius`,
        `background`,
        `color`,
        `x`,
        `y`,
        `z`,
        `rotate`,
        `rotateX`,
        `rotateY`,
        `rotateZ`,
        `scale`,
        `scaleX`,
        `scaleY`,
        `skew`,
        `skewX`,
        `skewY`,
        `originX`,
        `originY`,
        `originZ`,
      ])),
      (Nb = /* @__PURE__ */ k(function (e, t) {
        let { name: n, center: r, border: i, _border: a, __portal: o } = e,
          { props: s, children: c } = Ss(e),
          u = ec(s),
          d = ws(e),
          f = Ys(e),
          p = j(null),
          m = t ?? p,
          h = {
            "data-framer-component-type": e.componentType ?? `Frame`,
            "data-framer-cursor": f,
            "data-framer-highlight": f === `pointer` || void 0,
            "data-layoutid": d,
            "data-framer-offset-parent-id": Py(e)[`data-framer-offset-parent-id`],
          };
        !tc(e) && n && (Py(h)[`data-framer-name`] = n);
        let [g, _] = $s(s),
          y = Qs(s),
          b = ds(y),
          x = r && !(_ && !b && $o(y)) ? r : void 0;
        (x ? (u.transformTemplate ||= Cs(r)) : (u.transformTemplate ||= void 0),
          Object.assign(h, bs(x, s.style)),
          As(e, m));
        let S = zo(e),
          C = nc(s, y, _, l(db)),
          w = ls(
            /* @__PURE__ */ E(v, {
              children: [
                S
                  ? /* @__PURE__ */ O(Fo, {
                      alt: e.alt ?? ``,
                      image: S,
                      containerSize: _ ?? void 0,
                      nodeId: e.id && xs(e.id),
                      layoutId: d,
                    })
                  : null,
                c,
                /* @__PURE__ */ O(Lo, { ...a, border: i, layoutId: d }),
              ],
            }),
            C
          ),
          T = ps(e.as),
          D = fs(S);
        return (
          e.fitImageDimension &&
            D &&
            ((g[e.fitImageDimension] = `auto`), (g.aspectRatio = D.width / D.height)),
          /* @__PURE__ */ E(T, { ...h, ...u, layoutId: d, style: g, ref: m, children: [w, o] })
        );
      })),
      (Pb = /* @__PURE__ */ vs(
        /* @__PURE__ */ k(function (e, t) {
          let { visible: n = !0 } = e;
          return n ? /* @__PURE__ */ O(Nb, { ...e, ref: t }) : null;
        })
      )),
      (Fb = `__LAYOUT_TREE_ROOT`),
      (Ib = /* @__PURE__ */ p.createContext({
        schedulePromoteTree: () => {},
        scheduleProjectionDidUpdate: () => {},
        initLead: () => {},
      })),
      (Lb = class extends b {
        shouldAnimate = !1;
        transition;
        lead;
        follow;
        scheduledPromotion = !1;
        scheduledDidUpdate = !1;
        getSnapshotBeforeUpdate() {
          if (!this.scheduledPromotion || !this.lead || !this.follow) return null;
          let e = this.lead?.layoutMaybeMutated && !this.shouldAnimate;
          return (
            this.lead.projectionNodes.forEach((t) => {
              t?.promote({
                needsReset: e,
                transition: this.shouldAnimate ? this.transition : void 0,
                preserveFollowOpacity:
                  t.options.layoutId === `__LAYOUT_TREE_ROOT` && !this.follow?.isExiting,
              });
            }),
            this.shouldAnimate
              ? (this.follow.layoutMaybeMutated = !0)
              : this.scheduleProjectionDidUpdate(),
            (this.lead.layoutMaybeMutated = !1),
            (this.transition = void 0),
            (this.scheduledPromotion = !1),
            null
          );
        }
        componentDidUpdate() {
          if (!this.lead) return null;
          this.scheduledDidUpdate &&= (this.lead.rootProjectionNode?.root?.didUpdate(), !1);
        }
        scheduleProjectionDidUpdate = () => {
          this.scheduledDidUpdate = !0;
        };
        schedulePromoteTree = (e, t, n) => {
          ((this.follow = this.lead),
            (this.shouldAnimate = n),
            (this.lead = e),
            (this.transition = t),
            (this.scheduledPromotion = !0));
        };
        initLead = (e, t) => {
          ((this.follow = this.lead),
            (this.lead = e),
            this.follow && t && (this.follow.layoutMaybeMutated = !0));
        };
        sharedLayoutContext = {
          schedulePromoteTree: this.schedulePromoteTree,
          scheduleProjectionDidUpdate: this.scheduleProjectionDidUpdate,
          initLead: this.initLead,
        };
        render() {
          return /* @__PURE__ */ O(Ib.Provider, {
            value: this.sharedLayoutContext,
            children: this.props.children,
          });
        }
      }),
      (Rb = { width: `100%`, height: `100%`, backgroundColor: `none` }),
      (zb = class {
        sharedIntersectionObserver;
        callbacks = /* @__PURE__ */ new WeakMap();
        constructor(e) {
          this.sharedIntersectionObserver = new IntersectionObserver(
            this.intersectionObserverCallback.bind(this),
            e
          );
        }
        intersectionObserverCallback(e, t) {
          for (let n of e) {
            let e = this.callbacks.get(n.target);
            e && e(n, t);
          }
        }
        observeElementWithCallback(e, t) {
          this.sharedIntersectionObserver &&
            (this.sharedIntersectionObserver.observe(e), this.callbacks.set(e, t));
        }
        unobserve(e) {
          this.sharedIntersectionObserver &&
            (this.sharedIntersectionObserver.unobserve(e), this.callbacks.delete(e));
        }
        get root() {
          return this.sharedIntersectionObserver?.root;
        }
      }),
      (Bb = /* @__PURE__ */ A(/* @__PURE__ */ new Map())),
      (Vb = typeof IntersectionObserver > `u` ? vt : uc),
      (Hb = /* @__PURE__ */ Array(100)
        .fill(void 0)
        .map((e, t) => t * 0.01)),
      (Ub = /* @__PURE__ */ p.createContext(null)),
      (Wb = class extends b {
        layoutMaybeMutated = !1;
        projectionNodes = /* @__PURE__ */ new Map();
        rootProjectionNode;
        isExiting;
        componentDidMount() {
          this.props.isLead &&
            this.props.sharedLayoutContext.initLead(this, !!this.props.animatesLayout);
        }
        shouldComponentUpdate(e) {
          let {
            isLead: t,
            isExiting: n,
            isOverlayed: r,
            animatesLayout: i,
            transition: a,
            sharedLayoutContext: o,
          } = e;
          if (((this.isExiting = n), t === void 0)) return !0;
          let s = !this.props.isLead && t,
            c = this.props.isExiting && !n,
            l = s || c,
            u = !!this.props.isLead && !t,
            d = this.props.isOverlayed !== r;
          return (
            (l || u) && this.projectionNodes.forEach((e) => e?.willUpdate()),
            l ? o.schedulePromoteTree(this, a, !!i) : d && o.scheduleProjectionDidUpdate(),
            !!l && !!i
          );
        }
        shouldPreserveFollowOpacity = (e) =>
          e.options.layoutId === `__LAYOUT_TREE_ROOT` && !this.props.isExiting;
        switchLayoutGroupContext = {
          register: (e) => this.addChild(e),
          deregister: (e) => this.removeChild(e),
          transition:
            this.props.isLead !== void 0 && this.props.animatesLayout
              ? this.props.transition
              : void 0,
          shouldPreserveFollowOpacity: this.shouldPreserveFollowOpacity,
        };
        addChild(e) {
          let t = e.options.layoutId;
          t && (this.projectionNodes.set(t, e), this.setRootChild(e));
        }
        setRootChild(e) {
          if (!this.rootProjectionNode) return (this.rootProjectionNode = e);
          this.rootProjectionNode =
            this.rootProjectionNode.depth < e.depth ? this.rootProjectionNode : e;
        }
        removeChild(e) {
          let t = e.options.layoutId;
          t && this.projectionNodes.delete(t);
        }
        render() {
          return /* @__PURE__ */ O(Oe.Provider, {
            value: this.switchLayoutGroupContext,
            children: this.props.children,
          });
        }
      }),
      (Gb = (e) => {
        let t = p.useContext(Ib);
        return /* @__PURE__ */ O(Wb, { ...e, sharedLayoutContext: t });
      }),
      (Kb = /* @__PURE__ */ p.createContext(!0)),
      (qb = /* @__PURE__ */ A({ register: () => {}, deregister: () => {} })),
      (Jb = ({ isCurrent: e, isOverlayed: t, children: n }) => {
        let r = gc(),
          i = w(
            (e) => {
              r.has(e)
                ? console.warn(`NavigationTargetWrapper: already registered`)
                : r.set(e, void 0);
            },
            [r]
          ),
          a = w(
            (e) => {
              (r.get(e)?.(), r.delete(e));
            },
            [r]
          ),
          o = j({ register: i, deregister: a }).current;
        return (
          _(
            () => (
              r.forEach((n, i) => {
                let a = i(e, t);
                r.set(i, Ve(a) ? a : void 0);
              }),
              () => {
                r.forEach((e, t) => {
                  e && (e(), r.set(t, void 0));
                });
              }
            ),
            [e, t, r]
          ),
          /* @__PURE__ */ O(qb.Provider, { value: o, children: n })
        );
      }),
      (Yb = /* @__PURE__ */ p.memo(function ({
        isLayeredContainer: e,
        isCurrent: t,
        isPrevious: n,
        isOverlayed: r = !1,
        visible: i,
        transitionProps: a,
        children: o,
        backdropColor: s,
        onTapBackdrop: c,
        backfaceVisible: u,
        exitBackfaceVisible: d,
        animation: f,
        exitAnimation: p,
        instant: m,
        initialProps: h,
        exitProps: g,
        position: v = { top: 0, right: 0, bottom: 0, left: 0 },
        withMagicMotion: y,
        index: b,
        areMagicMotionLayersPresent: x,
        id: S,
        isInitial: C,
      }) {
        let w = pe(),
          T = l(I),
          { persistLayoutIdCache: D } = l(Oy),
          k = j({
            wasCurrent: void 0,
            wasPrevious: !1,
            wasBeingRemoved: !1,
            wasReset: !0,
            origins: yc({}, h, a),
          }),
          ee = j(null),
          A = T !== null && !T.isPresent;
        (t && k.current.wasCurrent === void 0 && D(),
          _(() => {
            if (e || !w) return;
            if (A) {
              k.current = { ...k.current, wasBeingRemoved: A };
              return;
            }
            let { wasPrevious: r, wasCurrent: i } = k.current,
              o = (t && !i) || (!A && k.current.wasBeingRemoved && t),
              s = n && !r,
              c = yc(k.current.origins, h, a),
              l = k.current.wasReset;
            (o || s
              ? (w.stop(), w.start({ zIndex: b, ...c, ...a }), (l = !1))
              : l === !1 && (w.stop(), w.set({ zIndex: b, ...Xb, opacity: 0 }), (l = !0)),
              (k.current = {
                wasCurrent: !!t,
                wasPrevious: !!n,
                wasBeingRemoved: !1,
                wasReset: l,
                origins: c,
              }));
          }, [t, n, A]));
        let te = m ? { type: !1 } : `velocity` in f ? { ...f, velocity: 0 } : f,
          ne = m ? { type: !1 } : p || f,
          re = { ...v };
        ((re.left === void 0 || re.right === void 0) && (re.width = `auto`),
          (re.top === void 0 || re.bottom === void 0) && (re.height = `auto`));
        let ie = (bc(a) || bc(h)) && (e || t || n) ? 1200 : void 0,
          ae = { ...Xb, ...k.current.origins },
          M = e
            ? {
                initial: { ...ae, ...h },
                animate: { ...ae, ...a, transition: te },
                exit: { ...ae, ...g, transition: f },
              }
            : { animate: w, exit: { ...ae, ...g, transition: ne } },
          oe = !(A || x === !1),
          se = !!t && oe,
          ce = t && C;
        return /* @__PURE__ */ E(Pb, {
          "data-framer-component-type": `NavigationContainerWrapper`,
          width: `100%`,
          height: `100%`,
          style: {
            position: `absolute`,
            transformStyle: `flat`,
            backgroundColor: `transparent`,
            overflow: `hidden`,
            zIndex: e || A || (t && y) ? b : void 0,
            pointerEvents: void 0,
            visibility: i ? `visible` : `hidden`,
            perspective: ie,
          },
          children: [
            e &&
              /* @__PURE__ */ O(Pb, {
                width: `100%`,
                height: `100%`,
                "data-framer-component-type": `NavigationContainerBackdrop`,
                transition: f,
                initial: { opacity: m && i ? 1 : 0 },
                animate: { opacity: 1 },
                exit: { opacity: 0 },
                backgroundColor: s || `transparent`,
                onTap: A ? void 0 : c,
              }),
            /* @__PURE__ */ O(Pb, {
              ...re,
              ...M,
              transition: {
                default: te,
                originX: { type: !1 },
                originY: { type: !1 },
                originZ: { type: !1 },
              },
              backgroundColor: `transparent`,
              backfaceVisible: A ? d : u,
              "data-framer-component-type": `NavigationContainer`,
              "data-framer-is-current-navigation-target": !!t,
              style: { pointerEvents: void 0, opacity: ce || e || (t && y) ? 1 : 0 },
              "data-is-present": oe ? void 0 : !1,
              ref: ee,
              children: /* @__PURE__ */ O(Ub.Provider, {
                value: ee,
                children: /* @__PURE__ */ O(Kb.Provider, {
                  value: se,
                  children: /* @__PURE__ */ O(Jb, {
                    isCurrent: se,
                    isOverlayed: r,
                    children: /* @__PURE__ */ O(Gb, {
                      isLead: t,
                      animatesLayout: !!y,
                      transition: te,
                      isExiting: !oe,
                      isOverlayed: r,
                      id: S,
                      children: o,
                    }),
                  }),
                }),
              }),
            }),
          ],
        });
      }, vc)),
      (Xb = {
        x: 0,
        y: 0,
        z: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        rotateZ: 0,
        scale: 1,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
        skew: 0,
        skewX: 0,
        skewY: 0,
        originX: 0.5,
        originY: 0.5,
        originZ: 0,
        opacity: 1,
      }),
      (Zb = class {
        warning = () => {
          Ea(`The Navigator API is only available inside of Framer: https://www.framer.com/`);
        };
        goBack = () => this.warning();
        instant = () => this.warning();
        fade = () => this.warning();
        push = () => this.warning();
        modal = () => this.warning();
        overlay = () => this.warning();
        flip = () => this.warning();
        customTransition = () => this.warning();
        magicMotion = () => this.warning();
      }),
      (Qb = /* @__PURE__ */ A(/* @__PURE__ */ new Zb())),
      ($b = {
        Fade: { exit: { opacity: 0 }, enter: { opacity: 0 } },
        PushLeft: { exit: { x: `-30%` }, enter: { x: `100%` } },
        PushRight: { exit: { x: `30%` }, enter: { x: `-100%` } },
        PushUp: { exit: { y: `-30%` }, enter: { y: `100%` } },
        PushDown: { exit: { y: `30%` }, enter: { y: `-100%` } },
        Instant: { animation: { type: !1 }, enter: { opacity: 0 } },
        Modal: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { center: !0 },
          enter: { opacity: 0, scale: 1.2 },
        },
        OverlayLeft: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { right: 0, top: 0, bottom: 0 },
          enter: { x: `100%` },
        },
        OverlayRight: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { left: 0, top: 0, bottom: 0 },
          enter: { x: `-100%` },
        },
        OverlayUp: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { bottom: 0, left: 0, right: 0 },
          enter: { y: `100%` },
        },
        OverlayDown: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { top: 0, left: 0, right: 0 },
          enter: { y: `-100%` },
        },
        FlipLeft: { backfaceVisible: !1, exit: { rotateY: -180 }, enter: { rotateY: 180 } },
        FlipRight: { backfaceVisible: !1, exit: { rotateY: 180 }, enter: { rotateY: -180 } },
        FlipUp: { backfaceVisible: !1, exit: { rotateX: 180 }, enter: { rotateX: -180 } },
        FlipDown: { backfaceVisible: !1, exit: { rotateX: -180 }, enter: { rotateX: 180 } },
        MagicMotion: { withMagicMotion: !0 },
      }),
      (ex = () => ({
        current: -1,
        previous: -1,
        currentOverlay: -1,
        previousOverlay: -1,
        visualIndex: 0,
        overlayItemId: 0,
        historyItemId: 0,
        history: [],
        overlayStack: [],
        containers: {},
        containerIndex: {},
        containerVisualIndex: {},
        containerIsRemoved: {},
        transitionForContainer: {},
        previousTransition: null,
      })),
      (tx = /* @__PURE__ */ l_(Xb)),
      (nx = /* @__PURE__ */ p.createContext(void 0)),
      (rx = /* @__PURE__ */ p.createContext(void 0)),
      (ix = /* @__PURE__ */ (() => {
        class e extends b {
          #e = null;
          state = ex();
          static defaultProps = { enabled: !0 };
          static contextType = nx;
          constructor(e) {
            super(e);
            let t = this.props.children;
            if (!t || !Ho(t) || !Vo(t)) return;
            let n = { ...$b.Instant },
              r = {
                type: `add`,
                key: t.key?.toString() || `stack-${this.state.historyItemId + 1}`,
                transition: n,
                component: t,
              },
              i = wc(this.state, r);
            i && (this.state = i);
          }
          componentDidMount() {
            let e = this.state.history[this.state.current];
            e && this.context?.(e.key);
          }
          UNSAFE_componentWillReceiveProps(e) {
            let t = e.children;
            if (!Ho(t) || !Vo(t)) return;
            let n = t.key?.toString();
            n &&
              (this.state.history.length === 0
                ? this.#i(t, $b.Instant)
                : this.#r({ type: `update`, key: n, component: t }));
          }
          componentWillUnmount() {
            this.props.resetProjection?.();
          }
          #t(e) {
            let { current: t, previous: n, currentOverlay: r, previousOverlay: i } = this.state;
            return e.overCurrentContext
              ? { current: r, previous: i, history: this.state.overlayStack }
              : { current: t, previous: n, history: this.state.history };
          }
          #n() {
            return globalThis.event ? this.#e === globalThis.event.timeStamp : !1;
          }
          #r = (e) => {
            if (!this.props.enabled && this.state.history.length > 0) return;
            let t = wc(this.state, e);
            if (!t) return;
            let { skipLayoutAnimation: n } = this.props,
              r = t.history[t.current],
              i =
                (e.type === `add` && e.transition.withMagicMotion) ||
                (e.type === `forward` && r?.transition.withMagicMotion) ||
                (e.type === `remove` && !!t.previousTransition),
              a = () => {
                (this.setState(t), r?.key && this.context?.(r.key));
              };
            n && !i ? n(a) : a();
          };
          #i(e, t, n) {
            if (
              this.#n() ||
              ((this.#e = globalThis.event?.timeStamp || null), !e || !Ho(e) || !Vo(e))
            )
              return;
            let r = { ...t, ...n };
            if (r.overCurrentContext)
              return this.#r({ type: `addOverlay`, transition: r, component: e });
            let i = e.key?.toString() || `stack-${this.state.historyItemId + 1}`;
            this.#r({ type: `add`, key: i, transition: r, component: e });
          }
          goBack = () => {
            if (!this.#n())
              return (
                (this.#e = globalThis.event?.timeStamp || null),
                this.state.currentOverlay === -1
                  ? this.#r({ type: `remove` })
                  : this.#r({ type: `removeOverlay` })
              );
          };
          instant(e) {
            this.#i(e, $b.Instant, void 0);
          }
          fade(e, t) {
            this.#i(e, $b.Fade, t);
          }
          push(e, t) {
            this.#i(e, xc(t), t);
          }
          modal(e, t) {
            this.#i(e, $b.Modal, t);
          }
          overlay(e, t) {
            this.#i(e, Sc(t), t);
          }
          flip(e, t) {
            this.#i(e, Cc(t), t);
          }
          magicMotion(e, t) {
            this.#i(e, $b.MagicMotion, t);
          }
          customTransition(e, t) {
            this.#i(e, t);
          }
          render() {
            let e = this.#t({ overCurrentContext: !1 }),
              t = this.#t({ overCurrentContext: !0 }),
              n = zc(t),
              r = t.current > -1,
              i = this.state.history.length === 1,
              a = [];
            for (let [t, n] of Object.entries(this.state.containers)) {
              let o = this.state.containerIndex[t];
              V(o !== void 0, `Container's index must be registered`);
              let s = this.state.containerVisualIndex[t];
              V(s !== void 0, `Container's visual index must be registered`);
              let c = this.state.containerIsRemoved[t],
                l = this.state.history[o],
                u = this.state.transitionForContainer[t],
                d = o === this.state.current,
                f = o === this.state.previous,
                p = !d && c,
                m = l?.transition?.withMagicMotion || (d && !!this.state.previousTransition);
              a.push(
                /* @__PURE__ */ O(
                  Yb,
                  {
                    id: t,
                    index: s,
                    isInitial: i,
                    isCurrent: d,
                    isPrevious: f,
                    isOverlayed: r,
                    visible: d || f,
                    position: l?.transition?.position,
                    instant: Yc(o, e),
                    transitionProps: u,
                    animation: Jc(o, e),
                    backfaceVisible: Kc(o, e),
                    exitAnimation: l?.transition?.animation,
                    exitBackfaceVisible: l?.transition?.backfaceVisible,
                    exitProps: l?.transition?.enter,
                    withMagicMotion: m,
                    areMagicMotionLayersPresent: !p && void 0,
                    children: /* @__PURE__ */ O(rc, {
                      children: Zc({ component: n, transition: l?.transition }),
                    }),
                  },
                  t
                )
              );
            }
            let o = this.state.overlayStack.map((e, n) =>
              /* @__PURE__ */ O(
                Yb,
                {
                  isLayeredContainer: !0,
                  isCurrent: n === this.state.currentOverlay,
                  position: e.transition.position,
                  initialProps: Gc(n, t),
                  transitionProps: qc(n, t),
                  instant: Yc(n, t, !0),
                  animation: Jc(n, t),
                  exitProps: e.transition.enter,
                  visible: Xc(n, t),
                  backdropColor: Uc(e.transition),
                  backfaceVisible: Wc(n, t),
                  onTapBackdrop: Qc(e.transition, this.goBack),
                  index: this.state.current + 1 + n,
                  children: Zc({ component: e.component, transition: e.transition }),
                },
                e.key
              )
            );
            return /* @__PURE__ */ O(Pb, {
              "data-framer-component-type": `NavigationRoot`,
              top: 0,
              left: 0,
              width: `100%`,
              height: `100%`,
              position: `relative`,
              style: {
                overflow: `hidden`,
                backgroundColor: `unset`,
                pointerEvents: void 0,
                ...this.props.style,
              },
              children: /* @__PURE__ */ O(Qb.Provider, {
                value: this,
                children: /* @__PURE__ */ E(rx.Provider, {
                  value: i,
                  children: [
                    /* @__PURE__ */ O(Yb, {
                      isLayeredContainer: !0,
                      position: void 0,
                      initialProps: {},
                      instant: !1,
                      transitionProps: Bc(n),
                      animation: Vc(n),
                      backfaceVisible: Hc(n),
                      visible: !0,
                      backdropColor: void 0,
                      onTapBackdrop: void 0,
                      index: 0,
                      children: /* @__PURE__ */ O(vo, {
                        children: /* @__PURE__ */ O(Lb, {
                          children: /* @__PURE__ */ O(Ae, {
                            presenceAffectsLayout: !1,
                            children: a,
                          }),
                        }),
                      }),
                    }),
                    /* @__PURE__ */ O(Ae, { children: o }),
                  ],
                }),
              }),
            });
          }
        }
        return e;
      })()),
      (ax = { stiffness: 500, damping: 50, restDelta: 1, type: `spring` }),
      (ox = /* @__PURE__ */ vs(/* @__PURE__ */ p.forwardRef($c))),
      (sx = /* @__PURE__ */ (function (e) {
        return (
          (e.Boolean = `boolean`),
          (e.Number = `number`),
          (e.MotionValue = `motionvalue`),
          (e.Dimension = `dimension`),
          (e.String = `string`),
          (e.RichText = `richtext`),
          (e.FusedNumber = `fusednumber`),
          (e.Enum = `enum`),
          (e.SegmentedEnum = `segmentedenum`),
          (e.Color = `color`),
          (e.Image = `image`),
          (e.ResponsiveImage = `responsiveimage`),
          (e.File = `file`),
          (e.ComponentInstance = `componentinstance`),
          (e.Slot = `slot`),
          (e.Array = `array`),
          (e.EventHandler = `eventhandler`),
          (e.ChangeHandler = `changehandler`),
          (e.Transition = `transition`),
          (e.BoxShadow = `boxshadow`),
          (e.Link = `link`),
          (e.Date = `date`),
          (e.Object = `object`),
          (e.Font = `font`),
          (e.PageScope = `pagescope`),
          (e.ScrollSectionRef = `scrollsectionref`),
          (e.Ref = `ref`),
          (e.CustomCursor = `customcursor`),
          (e.Border = `border`),
          (e.Cursor = `cursor`),
          (e.Padding = `padding`),
          (e.BorderRadius = `borderradius`),
          (e.Gap = `gap`),
          (e.CollectionReference = `collectionreference`),
          (e.MultiCollectionReference = `multicollectionreference`),
          (e.TrackingId = `trackingid`),
          (e.VectorSetItem = `vectorsetitem`),
          (e.LinkRelValues = `linkrelvalues`),
          (e.Location = `location`),
          (e.SharedType = `sharedtype`),
          e
        );
      })({})),
      (cx = /* @__PURE__ */ Symbol.for(`framer.sharedEnum`)),
      (lx = `optional`),
      (ux = `outputControls`),
      (dx = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
      (fx = /* @__PURE__ */ Symbol(`private`)),
      (px = /* @__PURE__ */ (() => {
        function e(e = {}, t = !1, n = !0) {
          let r = {
              [fx]: {
                makeAnimatables: t,
                observeAnimatables: n,
                observers: new ty(),
                reset() {
                  for (let t in i)
                    if (dx(i, t)) {
                      let n = dx(e, t) ? Py(e)[t] : void 0;
                      n === void 0 ? delete i[t] : (i[t] = n);
                    }
                },
                transactions: /* @__PURE__ */ new Set(),
              },
            },
            i = new Proxy(r, hx);
          return (Object.assign(i, e), i);
        }
        return (
          (e.resetObject = (e) => e[fx].reset()),
          (e.addObserver = (e, t) => e[fx].observers.add(t)),
          e
        );
      })()),
      (mx = class {
        set = (e, t, n, r) => {
          if (t === fx) return !1;
          let i = e[fx],
            a,
            o;
          if (
            (Oa(n) ? ((a = n), (o = a.get())) : (o = n),
            i.makeAnimatables &&
              typeof n != `function` &&
              typeof n != `object` &&
              !a &&
              (a = ny(n)),
            i.observeAnimatables && a)
          ) {
            let e = i.transactions;
            a.onUpdate({
              update: (t, n) => {
                (n && e.add(n), i.observers.notify({ value: r }, n));
              },
              finish: (t) => {
                e.delete(t) && i.observers.finishTransaction(t);
              },
            });
          }
          let s = !1,
            c = !0,
            l = Py(e)[t];
          if (l !== void 0) {
            Oa(l) ? ((c = l.get() !== o), l.set(o)) : ((c = l !== o), (Py(e)[t] = o));
            let n = typeof o == `object` && !!o;
            ((Array.isArray(o) || n) && (c = !0), (s = !0));
          } else (a && (n = a), (s = Reflect.set(e, t, n)));
          return (c && i.observers.notify({ value: r }), s);
        };
        get = (e, t, n) => {
          if (t === fx) return Py(e)[t];
          let r = Reflect.get(e, t, n);
          return typeof r == `function` ? r.bind(n) : r;
        };
        deleteProperty(e, t) {
          let n = Reflect.deleteProperty(e, t);
          return (e[fx].observers.notify({ value: e }), n);
        }
        ownKeys(e) {
          let t = Reflect.ownKeys(e),
            n = t.indexOf(fx);
          return (n !== -1 && t.splice(n, 1), t);
        }
        getOwnPropertyDescriptor(e, t) {
          if (t !== fx) return Reflect.getOwnPropertyDescriptor(e, t);
        }
      }),
      (hx = /* @__PURE__ */ new mx()),
      (gx = /* @__PURE__ */ (() => {
        function e(t = {}) {
          let n = px(t, !1, !1);
          return (e.addData(n), n);
        }
        return (
          (e._stores = []),
          (e.addData = (t) => {
            e._stores.push(t);
          }),
          (e.reset = () => {
            e._stores.forEach((e) => px.resetObject(e));
          }),
          (e.addObserver = (e, t) => px.addObserver(e, t)),
          e
        );
      })()),
      (_x = { update: 0 }),
      (vx = /* @__PURE__ */ p.createContext({ update: NaN })),
      (yx = class extends b {
        observers = [];
        state = _x;
        taskAdded = !1;
        frameTask = () => {
          (this.setState({ update: this.state.update + 1 }), (this.taskAdded = !1));
        };
        observer = () => {
          this.taskAdded || ((this.taskAdded = !0), Ey.addFrameTask(this.frameTask));
        };
        componentWillUnmount() {
          (this.observers.map((e) => e()), gx.reset());
        }
        render() {
          let { children: e } = this.props;
          return (
            this.observers.map((e) => e()),
            (this.observers = []),
            gx._stores.forEach((e) => {
              let t = gx.addObserver(e, this.observer);
              this.observers.push(t);
            }),
            /* @__PURE__ */ O(vx.Provider, { value: { ...this.state }, children: e })
          );
        }
      }),
      (bx = `__framer__`),
      (xx = 10),
      (Sx = /* @__PURE__ */ p.createContext(void 0)),
      (Cx = /* @__PURE__ */ p.createContext(void 0)),
      (wx = `ssr-variant`),
      (Tx = `ssr-variant-group-separator`),
      (Ex = /* @__PURE__ */ p.forwardRef(function (e, t) {
        let n = wl(t),
          r = p.useContext(Cx),
          i = p.useSyncExternalStore(Ct, Tt, wt),
          a = xo(() => (i ? (rr() ? 1 : 2) : 0)),
          o = p.useContext(Sx);
        return Ti(() => {
          let { breakpoint: t, overrides: i, children: s, ...c } = e;
          if (!o)
            return (
              console.warn(`PropertyOverrides is missing GeneratedComponentContext`),
              n(s, c)
            );
          let { primaryVariantId: l, variantClassNames: u } = o,
            d = r?.primaryVariantId === l ? r?.variants : void 0;
          switch (a) {
            case 0:
              return n(s, Ml(t, c, i));
            case 1:
              return Dl(i, s, c, u, l, d, n, t);
            case 2:
              return Dl(i, s, c, u, l, d, Cl, void 0);
            default:
              H(a);
          }
        }, [o, r, n, e, a]);
      })),
      (Dx = /* @__PURE__ */ ab(Ex, `.${wx} { display: contents }`, `PropertyOverrides`)),
      (Ox = `default`),
      (kx = /* @__PURE__ */ new Set([Ox])),
      (Ax = class {
        entries = /* @__PURE__ */ new Map();
        set(e, t, n, r) {
          switch (t) {
            case `transformTemplate`:
              (V(typeof n == `string`, `transformTemplate must be a string, received: ${n}`),
                this.setHash(e, r, { transformTemplate: n, legacy: !0 }));
              break;
            case `initial`:
            case `animate`:
              (V(typeof n == `object`, `${t} must be a valid object, received: ${n}`),
                this.setHash(e, r, { [t]: n, legacy: !0 }));
          }
        }
        setHash(e, t = Ox, n) {
          let r = this.entries.get(e) ?? {},
            i = r[t] ?? {};
          ((r[t] = n === null ? null : { ...i, ...n }), this.entries.set(e, r));
        }
        #e = {};
        variantHash(e, t) {
          if (e === t?.primaryVariantId) return Ox;
          let n = this.#e[e];
          if (n) return n;
          let r = t?.variantClassNames[e];
          return r ? (this.#e[e] = Ol(r)) : Ox;
        }
        setAll(e, t = kx, n, r) {
          if (n === null) {
            for (let n of t) this.setHash(e, this.variantHash(n, r), null);
            return;
          }
          let i = Ve(n.transformTemplate) ? n.transformTemplate?.({}, Mx) : void 0,
            a = n.__framer__presenceInitial ?? n.initial,
            o = n.__framer__presenceAnimate ?? n.animate,
            s = {
              initial: B(a) ? a : void 0,
              animate: B(o) ? o : void 0,
              transformTemplate: R(i) ? i : void 0,
            };
          for (let n of t) this.setHash(e, this.variantHash(n, r), s);
        }
        clear() {
          this.entries.clear();
        }
        toObject() {
          return Object.fromEntries(this.entries);
        }
      }),
      (jx = /* @__PURE__ */ new Ax()),
      (Mx = `__Appear_Animation_Transform__`),
      (Nx = `data-framer-appear-id`),
      (Px = `data-framer-appear-animation`),
      (Fx = (e) => {
        if (wo())
          return {
            animate: Pl(e.animate) ? e.animate : void 0,
            initial: Pl(e.initial) ? e.initial : void 0,
            exit: void 0,
          };
      }),
      (Ix = [
        `opacity`,
        `x`,
        `y`,
        `scale`,
        `rotate`,
        `rotateX`,
        `rotateY`,
        `skewX`,
        `skewY`,
        `transformPerspective`,
      ]),
      (Lx = (e) => ({
        x: M(e?.x ?? 0),
        y: M(e?.y ?? 0),
        opacity: M(e?.opacity ?? 1),
        scale: M(e?.scale ?? 1),
        rotate: M(e?.rotate ?? 0),
        rotateX: M(e?.rotateX ?? 0),
        rotateY: M(e?.rotateY ?? 0),
        skewX: M(e?.skewX ?? 0),
        skewY: M(e?.skewY ?? 0),
        transformPerspective: M(e?.transformPerspective ?? 0),
      })),
      (Rx = {
        x: 0,
        y: 0,
        scale: 1,
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        skewX: 0,
        skewY: 0,
        transformPerspective: 0,
      }),
      (zx = /* @__PURE__ */ Object.freeze({ willChange: `transform` })),
      (Bx = /* @__PURE__ */ Object.freeze({})),
      (Vx = /* @__PURE__ */ new Set([
        `loopEffectEnabled`,
        `loopTransition`,
        `loop`,
        `loopRepeatType`,
        `loopRepeatDelay`,
        `loopPauseOffscreen`,
      ])),
      (Hx = () => {
        let e = j();
        return (
          _(
            () => () => {
              clearTimeout(e.current);
            },
            []
          ),
          async (t) =>
            new Promise((n) => {
              e.current = setTimeout(() => {
                n(!0);
              }, t * 1e3);
            })
        );
      }),
      (Ux = /* @__PURE__ */ new Set([
        `speed`,
        `adjustPosition`,
        `offset`,
        `parallaxTransformEnabled`,
      ])),
      (Wx = /* @__PURE__ */ new Set([`presenceInitial`, `presenceAnimate`, `presenceExit`])),
      (Gx = 1),
      (Kx = 4),
      (qx = /* @__PURE__ */ new Set([
        `threshold`,
        `animateOnce`,
        `opacity`,
        `targetOpacity`,
        `x`,
        `y`,
        `scale`,
        `transition`,
        `rotate`,
        `rotateX`,
        `rotateY`,
        `perspective`,
        `enter`,
        `exit`,
        `animate`,
        `styleAppearEffectEnabled`,
        `targets`,
        `scrollDirection`,
      ])),
      (Jx = [`animate`, `animate`]),
      (Yx = { inputRange: [], outputRange: [] }),
      (Xx = /* @__PURE__ */ new Set([
        `transformViewportThreshold`,
        `styleTransformEffectEnabled`,
        `transformTargets`,
        `spring`,
        `transformTrigger`,
      ])),
      (Zx = (e, t) => {
        let n = e?.[0]?.target;
        return t ? { opacity: n?.opacity ?? 1 } : n;
      }),
      (Qx = () => ({
        opacity: [],
        x: [],
        y: [],
        scale: [],
        rotate: [],
        rotateX: [],
        rotateY: [],
        skewX: [],
        skewY: [],
        transformPerspective: [],
      })),
      ($x = [0, 1]),
      (eS = { parallax: Ux, styleAppear: qx, styleTransform: Xx, loop: Vx, presence: Wx }),
      (tS = /* @__PURE__ */ l_(eS)),
      (nS = (e) => e.reduce((e, t) => (e += t), 0)),
      (rS = (e) => e.reduce((e, t) => (e *= t), 1)),
      (iS = `current`),
      (aS = (e) =>
        p.forwardRef((t, n) => {
          let r = !ze(e);
          if (t.__withFX) {
            let i = { ...t };
            return (
              r || Reflect.deleteProperty(i, `__withFX`),
              /* @__PURE__ */ O(e, { ...i, animate: void 0, initial: void 0, exit: void 0, ref: n })
            );
          }
          let i = Fx(t);
          if (i) return /* @__PURE__ */ O(e, { ...ru(t).forwardedProps, ...i, ref: n });
          let {
              parallax: a = {},
              styleAppear: o = {},
              styleTransform: s = {},
              presence: c = {},
              loop: l = {},
              forwardedProps: u,
              targetOpacityValue: d,
              withPerspective: f,
              inSmartComponent: m = !1,
            } = ru(t),
            h = sc(n),
            { values: g, style: _ } = Ul(
              c,
              h,
              m,
              Ge(d) ? t.style : { ...t.style, opacity: void 0 },
              t[Le]
            ),
            { values: v, style: y } = zl(a, h, t.style?.visibility),
            { values: b, style: x } = tu(s, h),
            { values: S, style: C } = Zl(o, h),
            { values: w, style: T } = Ll(l, h),
            E = p.useMemo(() => {
              let e = new Pe(d ?? 1);
              return {
                scale: [S.scale, w.scale, g.scale, b.scale],
                opacity: [S.opacity, w.opacity, g.opacity, e, b.opacity],
                x: [S.x, w.x, g.x, b.x],
                y: [S.y, w.y, v.y, g.y, b.y],
                rotate: [S.rotate, w.rotate, g.rotate, b.rotate],
                rotateX: [S.rotateX, w.rotateX, g.rotateX, b.rotateX],
                rotateY: [S.rotateY, w.rotateY, g.rotateY, b.rotateY],
                skewX: [S.skewX, w.skewX, g.skewX, b.skewX],
                skewY: [S.skewY, w.skewY, g.skewY, b.skewY],
                transformPerspective: [b.transformPerspective, S.transformPerspective],
              };
            }, [d, b, v, S, w, g]);
          au(t.style, E);
          let D = F(E.scale, rS),
            k = F(E.opacity, rS),
            ee = F(E.x, nS),
            A = F(E.y, nS),
            te = F(E.rotate, nS),
            j = F(E.rotateX, nS),
            ne = F(E.rotateY, nS),
            re = F(E.skewX, nS),
            ie = F(E.skewY, nS),
            ae = F(E.transformPerspective, nS),
            { drag: M, dragConstraints: oe } = u;
          Es(M && iu(oe) ? oe : void 0);
          let se = {
            opacity: k,
            scale: D,
            x: ee,
            y: A,
            rotate: te,
            rotateX: j,
            rotateY: ne,
            skewX: re,
            skewY: ie,
          };
          Ge(f) && (se.transformPerspective = ae);
          let ce = ou(t.animate) ? t.animate : void 0,
            le = ou(t.initial) ? t.initial : void 0,
            ue = ou(t.exit) ? t.exit : void 0,
            de = m && !c.presenceInitial ? { initial: le, animate: ce, exit: ue } : {},
            fe = r ? { __withFX: !0 } : {};
          return /* @__PURE__ */ O(e, {
            ...u,
            ...de,
            ...fe,
            style: { ...t.style, ...y, ...x, ...T, ...se, ...C, ..._ },
            values: g,
            ref: h,
          });
        })),
      (oS = /* @__PURE__ */ A({})),
      (sS = /* @__PURE__ */ p.createContext({})),
      (cS = /* @__PURE__ */ p.forwardRef(function (
        { width: e, height: t, y: n, children: r, ...i },
        a
      ) {
        let o = p.useMemo(() => ({ width: e, height: t, y: n }), [e, t, n]),
          s = wl(a);
        return /* @__PURE__ */ O(sS.Provider, { value: o, children: s(r, i) });
      })),
      (lS = (e) =>
        p.forwardRef((t, n) => {
          let r = lu(t);
          return /* @__PURE__ */ O(e, { ...r, ref: n });
        })),
      (uS = {}),
      (dS = () => uS),
      (fS = (e) => {
        uS = e;
      }),
      (pS = !1),
      (mS = class extends b {
        state = { error: void 0 };
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        componentDidCatch(e, t) {
          if (!uu(e)) return;
          let n = t?.componentStack;
          console.error(
            `Caught an error in SynchronousSuspenseErrorBoundary:

`,
            e,
            `

Component stack:
`,
            n,
            `

This error indicates a state update wasn’t wrapped with \`startTransition\`. Some of the UI might flash as a result. ` +
              $e(
                `If you are the author of this website, update external components and check recently added custom code or code overrides.`
              )
          );
          let r = e instanceof Error && typeof e.stack == `string` ? e.stack : void 0;
          Mn(`published_site_load_recoverable_error`, {
            message: String(e),
            stack: r,
            componentStack: r ? void 0 : n,
          });
        }
        render() {
          let e = this.state.error;
          if (e === void 0) return this.props.children;
          if (!uu(e)) throw e;
          return ((pS = !0), this.props.children);
        }
      }),
      (hS = h === void 0 ? null : new Promise(() => {})),
      (gS = /* @__PURE__ */ O(du, {})),
      (_S = /* @__PURE__ */ (() => {
        let e = A(!1);
        return ((e.displayName = `DisableSuspenseSuspenseThatPreservesDomContext`), e);
      })()),
      (vS = /* @__PURE__ */ O(pu, {})),
      (yS = class extends b {
        state = { hasError: !1 };
        static getDerivedStateFromError() {
          return { hasError: !0 };
        }
        componentDidCatch(e, t) {
          (hu(this.props.getErrorMessage(), t?.componentStack), mu(e, t));
        }
        render() {
          let { children: e, fallback: t = vS } = this.props,
            { hasError: n } = this.state;
          return n ? t : e;
        }
      }),
      (bS = class extends b {
        state = { hasError: !1 };
        componentDidCatch(e, t) {
          let n = t?.componentStack;
          (console.error(
            `Error in component (see previous log). This component has been hidden. Please check any custom code or code overrides to fix.`,
            n
          ),
            this.setState({ hasError: !0 }),
            mu(e, t));
        }
        render() {
          let { children: e } = this.props,
            { hasError: t } = this.state;
          return t ? null : e;
        }
      }),
      (xS = /* @__PURE__ */ p.createContext(void 0)),
      (SS = `code-crash:`),
      (CS = /* @__PURE__ */ lS(
        /* @__PURE__ */ p.forwardRef(function (
          {
            children: e,
            layoutId: t,
            as: n,
            scopeId: r,
            nodeId: i,
            isAuthoredByUser: a,
            isModuleExternal: o,
            inComponentSlot: s,
            rendersWithMotion: c,
            __withFX: l,
            ...u
          },
          d
        ) {
          let f = xo(() => (t ? `${t}-container` : void 0)),
            m = ps(n),
            h = p.useId(),
            g = Au(
              p.Children.map(e, (e) =>
                p.isValidElement(e) ? p.cloneElement(e, { layoutId: t ?? e.props.layoutId }) : e
              ),
              r,
              i,
              a,
              o,
              s
            );
          return /* @__PURE__ */ O(m, {
            layoutId: f,
            ...u,
            ref: d,
            children: /* @__PURE__ */ O(db.Provider, {
              value: !0,
              children: /* @__PURE__ */ O(Tv.Provider, {
                value: i ?? null,
                children: /* @__PURE__ */ O(bo, {
                  enabled: !1,
                  children: /* @__PURE__ */ O(Ne, {
                    id: t ?? (s ? h : ``),
                    inherit: u.layout ? !0 : `id`,
                    children: g,
                  }),
                }),
              }),
            }),
          });
        })
      )),
      (wS = /* @__PURE__ */ p.forwardRef(function (e, t) {
        let {
            as: n,
            children: r,
            scopeId: i,
            nodeId: a,
            isAuthoredByUser: o,
            rendersWithMotion: s,
            isModuleExternal: c,
            inComponentSlot: l,
            ...u
          } = e,
          d = Au(r, i, a, o, c, l),
          f = e.as ?? `div`;
        if (e.rendersWithMotion) {
          let n = ps(f);
          return /* @__PURE__ */ O(Tv.Provider, {
            value: a ?? null,
            children: /* @__PURE__ */ O(n, { ...u, ref: t, style: e.style, children: d }),
          });
        }
        {
          let n = f,
            { layoutId: r, layoutDependency: i, ...o } = u;
          return /* @__PURE__ */ O(Tv.Provider, {
            value: a ?? null,
            children: /* @__PURE__ */ O(n, { ...o, ref: t, style: e.style, children: d }),
          });
        }
      })),
      (ES = /* @__PURE__ */ new Set()),
      (DS = /* @__PURE__ */ A({ onRegisterCursors: () => () => {}, registerCursors: () => {} })),
      (OS = `framer-cursor-none`),
      (kS = `framer-pointer-events-none`),
      (AS = /* @__PURE__ */ r(function ({ children: e }) {
        let t = xo(() => {
            let e = /* @__PURE__ */ new Set(),
              t = {},
              n = /* @__PURE__ */ new Map();
            return {
              onRegisterCursors: (n) => (n(t), e.add(n), () => e.delete(n)),
              registerCursors: (r, i) => {
                (n.set(i, Object.keys(r)), (t = Iu(n, t, r)));
                for (let n of e) n(t);
                return () => {
                  n.delete(i);
                };
              },
            };
          }),
          n = ae();
        return /* @__PURE__ */ E(DS.Provider, {
          value: t,
          children: [e, !n && /* @__PURE__ */ O(FS, {})],
        });
      })),
      (jS = /* @__PURE__ */ ab(
        AS,
        [
          `.${OS}, .${OS} * { cursor: none !important; }`,
          `.${kS}, .${kS} * { pointer-events: none !important; }`,
        ],
        `framer-lib-cursors-host`
      )),
      (MS = { position: `fixed`, top: 0, left: 0, zIndex: 13, pointerEvents: `none` }),
      (NS = `data-framer-portal-id`),
      (PS = `data-framer-lightbox-portal`),
      (FS = /* @__PURE__ */ r(function () {
        let { onRegisterCursors: e } = l(DS),
          t = Fu(!1),
          n = fe(0),
          r = fe(0),
          i = fe(0),
          a = j(null),
          o = j({ cursors: {}, cursorHash: void 0 }),
          s = Ts();
        (_(() => {
          if (!t) return;
          let e = 0,
            c = 0;
          function l() {
            (n.set(e), r.set(c), Me(i, 1, { type: `tween`, duration: 0.2 }));
          }
          let u = () => {
            if (We(o.current.cursors)) return;
            let t = Bu(e, c);
            t !== o.current.cursorHash && ((o.current.cursorHash = t), L.update(() => s()));
          };
          function d(t) {
            t.pointerType === `touch`
              ? we(u)
              : (L.read(u, !0), (e = t.clientX), (c = t.clientY), L.update(l));
          }
          function f(e) {
            if (e.target === a.current || !a.current) return;
            let t = new PointerEvent(e.type, {
              bubbles: !0,
              cancelable: e.cancelable,
              pointerType: e.pointerType,
              pointerId: e.pointerId,
              composed: e.composed,
              isPrimary: e.isPrimary,
              buttons: e.buttons,
              button: e.button,
            });
            L.update(() => {
              a.current?.dispatchEvent(t);
            });
          }
          return (
            Et.addEventListener(`pointermove`, d),
            document.addEventListener(`pointerdown`, f),
            document.addEventListener(`pointerup`, f),
            L.read(u, !0),
            () => {
              (Et.removeEventListener(`pointermove`, d),
                document.removeEventListener(`pointerdown`, f),
                document.removeEventListener(`pointerup`, f),
                we(u));
            }
          );
        }, [i, n, r, s, t]),
          _(() => {
            if (!t) return;
            function e() {
              Me(i, 0, { type: `tween`, duration: 0.2 });
            }
            return (
              document.addEventListener(`mouseleave`, e),
              Et.addEventListener(`blur`, e),
              () => {
                (document.removeEventListener(`mouseleave`, e), Et.removeEventListener(`blur`, e));
              }
            );
          }, [i, t]),
          T(() => {
            function t(e) {
              ((o.current.cursors = e),
                (o.current.cursorHash = We(e) ? null : Bu(n.get(), r.get())),
                s());
            }
            let i = e(t);
            return () => {
              (i(), document.body.classList.toggle(OS, !1));
            };
          }, [n, r, e, s]));
        let { cursors: c, cursorHash: u } = o.current,
          d = u ? c[u] : null,
          f = Lu(d);
        T(() => {
          t && document.body.classList.toggle(OS, f);
        }, [f, t]);
        let p = d?.component,
          m = d?.transition ?? { duration: 0 },
          h = m.duration === void 0 ? m : { ...m, duration: m.duration * 1e3 },
          g = P(n, h),
          v = P(r, h),
          y = F(() => g.get() + (d?.offset?.x ?? 0)),
          b = F(() => v.get() + (d?.offset?.y ?? 0)),
          x = d?.alignment,
          C = d?.placement,
          E = w((e, t) => `translate(${zu(C, x)}) ${t}`, [x, C]);
        return !t || !d || !p
          ? null
          : /* @__PURE__ */ O(S, {
              children: /* @__PURE__ */ O(p, {
                transformTemplate: E,
                style: { ...MS, x: y, y: b, opacity: i },
                globalTapTarget: !0,
                variant: d?.variant,
                ref: a,
                className: kS,
              }),
            });
      })),
      (IS = `webPageId`),
      (LS = class {
        collectedLinks = /* @__PURE__ */ new Map();
        nestingInfo = /* @__PURE__ */ new Map();
        clear() {
          (this.collectedLinks.clear(), this.nestingInfo.clear());
        }
        getLinks() {
          let e = /* @__PURE__ */ new Map();
          for (let [t, n] of this.nestingInfo) {
            let r = this.collectedLinks.get(t);
            V(r, `Outer link not found: ${t}`);
            let i = Array.from(n).map((e) => {
              let t = this.collectedLinks.get(e);
              return (V(t, `Inner link not found: ${e}`), t);
            });
            e.set(r, i);
          }
          return e;
        }
        collectNestedLink(e, t) {
          if ((yt && !or()) || !e.nodeId || !t.nodeId) return;
          (this.collectedLinks.set(Wu(e), e), this.collectedLinks.set(Wu(t), t));
          let n = this.nestingInfo.get(Wu(e)) ?? /* @__PURE__ */ new Set();
          (n.add(Wu(t)), this.nestingInfo.set(Wu(e), n));
        }
      }),
      (RS = /* @__PURE__ */ new LS()),
      (zS = `element`),
      (BS = `collection`),
      (VS = `collectionItemId`),
      (HS = `pathVariables`),
      (US = `framer/page-link,`),
      (WS = /* @__PURE__ */ A(void 0)),
      (GS = /* @__PURE__ */ p.forwardRef(function ({ Component: e, ...t }, n) {
        return e ? /* @__PURE__ */ O(e, { ...t, ref: n }) : null;
      })),
      (KS = class extends b {
        state = { error: void 0 };
        message = `Made UI non-interactive due to an error.`;
        messageFatal = `Fatal error.`;
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        componentDidCatch(e) {
          if (
            ((h.__framer_hadFatalError = !0),
            `cause` in e && (e = e.cause),
            console.error($e(bt ? this.message : this.messageFatal, e)),
            Math.random() > 0.5)
          )
            return;
          let t = e instanceof Error && typeof e.stack == `string` ? e.stack : null;
          Mn(`published_site_load_error`, { message: String(e), stack: t });
        }
        render() {
          let e = this.state.error;
          if (!e) return this.props.children;
          let t = `cause` in e ? e.cause : e,
            n = /-->/gu,
            r = (bt && document.getElementById(`main`)?.innerHTML) || ``;
          return /* @__PURE__ */ O(`div`, {
            style: { display: `contents` },
            suppressHydrationWarning: !0,
            dangerouslySetInnerHTML: {
              __html:
                `<!-- DOM replaced by GracefullyDegradingErrorBoundary due to "${t.message.replace(n, `--!>`)}". ${$e()}: --><!-- Stack: ${e.stack?.replace(n, `--!>`)} -->` +
                r,
            },
          });
        }
      }),
      (JS = /:([a-z]\w*)/gi),
      (YS = /* @__PURE__ */ A(void 0)),
      (XS = /* @__PURE__ */ new Map()),
      (ZS = 500),
      (QS = 500),
      (eC = !1),
      (tC = 500),
      (nC = 0.9),
      (rC = 1.7),
      (iC = 4),
      (aC = 1 / 0),
      (oC = /* @__PURE__ */ new WeakMap()),
      (sC = /* @__PURE__ */ new Set()),
      (cC = /* @__PURE__ */ new Map()),
      (lC = !cv || typeof IntersectionObserver > `u` ? null : /* @__PURE__ */ Od()),
      (uC = /* @__PURE__ */ ud(
        /* @__PURE__ */ k(function (
          {
            children: e,
            href: t,
            openInNewTab: n,
            smoothScroll: r,
            clickTrackingId: i,
            relValues: a,
            preserveParams: o,
            nodeId: s,
            scopeId: c,
            motionChild: l,
            ...u
          },
          f
        ) {
          let p = hn(),
            m = _n(),
            h = md(),
            { activeLocale: g, locales: _ } = Tr(),
            v = Fd(),
            y = Dr(),
            b = Gu(),
            x = Id({ nodeId: s, clickTrackingId: i, router: p, href: t, activeLocale: g }),
            S = d(() => {
              if (!t) return {};
              let e = Uu(t) ? t : $u(t);
              if (!e) return {};
              if (R(e))
                return Kd(
                  e,
                  p,
                  m,
                  {
                    openInNewTab: n,
                    trackLinkClick: x,
                    rel: a?.join(` `),
                    preserveParams: o,
                    smoothScroll: r,
                  },
                  y,
                  g?.id,
                  _,
                  h
                );
              let { unresolvedPathSlugs: i, unresolvedHashSlugs: s } = e,
                c = v(i, s, g);
              if (Ze(c)) throw c;
              let {
                  routeId: l,
                  href: u,
                  elementId: d,
                  pathVariables: f,
                  locale: b,
                } = dd(p, m, e, g, c, h),
                S = Ad(n, !0),
                C = S === `_blank`,
                w = Gd(u, C, p.siteCanonicalURL),
                T = { pathVariables: f, locale: b },
                E = Bd(u, w, (e) =>
                  Rd(
                    p,
                    l,
                    () =>
                      y(l, T, {
                        priority: `user-blocking`,
                        yieldBeforePreload: !1,
                        shouldLoadRouteData: !C,
                      }),
                    d,
                    f,
                    r,
                    e
                  )
                );
              return {
                href: u,
                target: S,
                onClick: zd(u, x, E),
                "data-framer-page-link-current": (m && hd(m, e, h)) || void 0,
                navigate: E,
                preload: () =>
                  y(l, T, {
                    priority: `background`,
                    yieldBeforePreload: !0,
                    shouldLoadRouteData: !C,
                  }),
                _routeId: l,
                _pathVariables: f,
                _locale: b,
                _navigationUrl: w,
              };
            }, [t, p, g, h, n, m, r, x, a, _, o, v, y]),
            C = sc(D(e) && `ref` in e ? e.ref : void 0),
            {
              navigate: w,
              preload: T,
              _routeId: E,
              _pathVariables: O,
              _locale: k,
              _navigationUrl: ee,
              ...A
            } = S;
          cc(
            C,
            (e) => {
              if (e !== null && E && T && ee && !b)
                return lC?.(e, T, `${E}:${k?.id}:${JSON.stringify(O)}`, ee);
            },
            [T, E, O, k, ee, b]
          );
          let te = !!w,
            j = !!(l && Zn());
          return td(
            wl(f).cloneAsArray(e, (e) => qd(e, { ...u, ...Xd(A, j, te) }, C)),
            c,
            s,
            t,
            S,
            j ? void 0 : x,
            C
          );
        })
      )),
      (dC = `framer`),
      (fC = 3),
      (pC = 30),
      (mC = 1e4),
      (hC = /\/forms\/v1\/forms\/([^/]+)\/submit$/),
      (gC = `3`),
      (_C = [
        `website`,
        `company`,
        `message`,
        `subject`,
        `title`,
        `description`,
        `feedback`,
        `notes`,
        `details`,
        `remarks`,
        `comments`,
      ]),
      (vC = /* @__PURE__ */ Date.now()),
      (yC = {
        name: 0,
        value: 1,
        setAttribute: 2,
        valueProperty: 3,
        isInputEventTrusted: 4,
        inputChangeTimeSinceModuleLoad: 5,
        wasFilledBeforeHydration: 6,
      }),
      (bC = {
        fieldData: 0,
        fieldCount: 1,
        fieldFilledCount: 2,
        hpVersion: 3,
        siteId: 4,
        timeToSubmissionSinceModuleLoad: 5,
      }),
      (xC = () => ((Date.now() - vC) / 1e3).toFixed(2)),
      (SC = ({ inputStateRef: e }) => {
        let { inputRef: t, originalName: n } = e;
        return (
          p.useLayoutEffect(() => {
            let n = t.current;
            if (!n) return;
            let r = e.methodsUsed;
            n.value && (r.wasFilledBeforeHydration = !0);
          }, [t, e]),
          p.useEffect(() => {
            let n = t.current;
            if (!n) return;
            let r = e.methodsUsed,
              i = Element.prototype.setAttribute,
              a = i.bind(n);
            n.setAttribute = function (e, t) {
              (e === `value` && ((r.setAttribute = !0), (r.inputChangeTimeSinceModuleLoad = xC())),
                a(e, t));
            };
            let o = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, `value`);
            o &&
              Object.defineProperty(n, "value", {
                configurable: !0,
                enumerable: !0,
                get: function () {
                  return o.get?.call(this) ?? ``;
                },
                set: function (e) {
                  ((r.valueProperty = !0),
                    (r.inputChangeTimeSinceModuleLoad = xC()),
                    o.set?.call(this, e));
                },
              });
            let s = (e) => {
              ((r.isInputEventTrusted = e.isTrusted), (r.inputChangeTimeSinceModuleLoad = xC()));
            };
            return (
              n.addEventListener(`input`, s),
              () => {
                ((n.setAttribute = i.bind(n)),
                  o && Object.defineProperty(n, "value", o),
                  n.removeEventListener(`input`, s));
              }
            );
          }, [t, e]),
          /* @__PURE__ */ O(`input`, {
            ref: t,
            type: `text`,
            name: n,
            suppressHydrationWarning: !0,
            tabIndex: -1,
            autoComplete: `one-time-code`,
            "aria-hidden": `true`,
            style: { position: `absolute`, transform: `scale(0)` },
            defaultValue: ``,
            "data-1p-ignore": !0,
            "data-lpignore": `true`,
            "data-form-type": `other`,
            "data-bwignore": !0,
          })
        );
      }),
      (CC = { state: `pending` }),
      (wC = { state: `success` }),
      (TC = { state: `incomplete` }),
      (EC = { state: `complete` }),
      (DC = { state: `error` }),
      (OC = /* @__PURE__ */ p.createContext(void 0)),
      (kC = /* @__PURE__ */ p.createContext(void 0)),
      (AC = /* @__PURE__ */ p.forwardRef(function (
        {
          action: e,
          children: t,
          redirectUrl: n,
          onSuccess: r,
          onError: i,
          onLoading: a,
          submitTrackingId: o,
          nodeId: c,
          ...u
        },
        d
      ) {
        let f = p.useRef(null),
          m = me(d, f),
          {
            states: h,
            convertHoneypotFieldsForSubmission: g,
            replaceHoneypotWithMetadata: _,
          } = rf(),
          v = hn(),
          y = _n(),
          b = md(),
          x = Gn(),
          [S, C] = p.useReducer(cf, TC),
          { activeLocale: w, locales: T } = Tr(),
          D = l(OC),
          k = l(kC),
          ee = p.useRef({ onSuccess: r, onError: i, onLoading: a });
        ee.current = { onSuccess: r, onError: i, onLoading: a };
        let A = p.useRef(!1);
        async function te(e) {
          if (R(e)) {
            let t = fd(v, e, b, T);
            if (!t) {
              df(e, f);
              return;
            }
            let { routeId: n, elementId: r, pathVariables: i } = t;
            v.navigate?.(n, r, i);
            return;
          }
          V(
            Uu(e),
            () => `Expected link to be either a LinkToWebPage or a string: ${JSON.stringify(e)}`
          );
          let t = await Nd(e.unresolvedPathSlugs, e.unresolvedHashSlugs, w, x),
            { routeId: n, elementId: r, pathVariables: i } = dd(v, y, e, w, t, b);
          v.navigate?.(n, r, i);
        }
        let j = (e) => {
          (e.preventDefault(), ne(e.currentTarget));
        };
        async function ne(t) {
          if (!e || !D || A.current) return;
          ((A.current = !0), g());
          let r = new FormData(t),
            i = rt(t);
          (await tv({ priority: `user-visible`, continueAfter: `paint` }),
            _(r),
            s(() => C({ type: `submit` })),
            ot(r, Et.document));
          for (let [e, t] of r) t instanceof File && r.delete(e);
          try {
            (ee.current.onLoading?.(),
              of({ router: v, nodeId: c, submitTrackingId: o, activeLocale: w }));
            let t = tf(e),
              a = t ? k?.[nf(t, c)] : void 0;
            (await pf(e, r, i, D, a),
              s(() => C({ type: `success` })),
              ee.current.onSuccess?.(),
              n && (await te(n)));
          } catch (e) {
            (s(() => C({ type: `error` })), ee.current.onError?.(), console.error(e));
          }
          A.current = !1;
        }
        let re = (e) => {
            let { target: t, currentTarget: n, key: r } = e;
            t instanceof HTMLTextAreaElement ||
              (r === `Enter` && n.checkValidity() && (e.preventDefault(), j(e)));
          },
          ie = async (e) => {
            let t = e.currentTarget;
            (await tv({ priority: `background`, continueAfter: `paint` }),
              s(() => C({ type: ff(t) ? `incomplete` : `complete` })));
          };
        Hi(f, (e) => void ne(e));
        let ae = p.useMemo(() => t(S), [t, S]);
        return /* @__PURE__ */ E(N.form, {
          ...u,
          method: `post`,
          "data-framer-form": ``,
          onSubmit: lf(S) ? j : uf,
          onKeyDown: re,
          onChange: ie,
          ref: m,
          children: [
            ae,
            /* @__PURE__ */ O(af, { states: h }),
            /* @__PURE__ */ O(`script`, { dangerouslySetInnerHTML: { __html: Vi() } }),
            /* @__PURE__ */ E(`noscript`, {
              children: [
                /* @__PURE__ */ O(`style`, {
                  children: `[data-framer-form] input[name=framer-noscript] { position: absolute; transform: scale(0); }`,
                }),
                /* @__PURE__ */ O(`input`, {
                  required: !0,
                  pattern: `(?!)`,
                  name: `framer-noscript`,
                  tabIndex: -1,
                  "aria-label": `Enable JavaScript to submit this form`,
                  title: `Enable JavaScript to submit this form`,
                }),
                /* @__PURE__ */ O(`p`, { children: `Enable JavaScript to submit this form.` }),
              ],
            }),
          ],
        });
      })),
      (jC = `__framer_force_showing_editorbar_since`),
      (MC = class extends b {
        state = { error: void 0 };
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        render() {
          return this.state.error ? null : this.props.children;
        }
      }),
      (NC = () => {
        try {
          return !!localStorage[jC];
        } catch {
          return !1;
        }
      }),
      (PC = () => !NC()),
      (FC = /* @__PURE__ */ (() => {
        let e = A(void 0);
        return ((e.displayName = `TriggerStateContext`), e);
      })()),
      (IC = null),
      (LC = null),
      St(xf),
      (RC = (e, t, n, r, i, a) => {
        let o = l(OC),
          s = j(),
          c = Gn(),
          u = j(!0);
        return (
          _(() => {
            function l() {
              (!IC || !LC) && xf();
              let s = n ? new URL(n, Et.location.href) : Et.location,
                l = e?.abTestingVariantId,
                d = {
                  version: 2,
                  abTestId: e?.abTestId,
                  framerSiteId: o ?? null,
                  webPageId: l ?? t,
                  routePath: e?.path || `/`,
                  collectionItemId: null,
                  framerLocale: i?.code || null,
                  referrer: null,
                  url: s.href,
                  hostname: s.hostname,
                  pathname: s.pathname,
                  search: s.search || null,
                  hash: s.hash || null,
                  timezone: IC,
                  locale: LC,
                };
              l !== void 0 &&
                ((d.controlWebPageId = t), (d.abTestingVariantName = e?.abTestingVariantName));
              let f = u.current && a !== void 0 ? a : void 0;
              return e?.collectionId && r
                ? (async () => {
                    let t = f ?? null;
                    if (f === void 0) {
                      let n = e.collectionId && c?.get(e.collectionId),
                        [a] = Object.values(r);
                      if (n && R(a)) {
                        let e = n.getRecordIdBySlug(a, i || void 0);
                        t = (Ze(e) ? await e : e) ?? null;
                      }
                    }
                    return { ...d, collectionItemId: t };
                  })()
                : d;
            }
            (async () => {
              let e = (s.current = l()),
                t = e instanceof Promise ? await e : e;
              ((s.current = t),
                u.current ? (u.current = !1) : Mn(`published_site_pageview`, t, `eager`));
            })();
            let d = async (e) => {
              if (e.persisted) {
                let e = (s.current = l()),
                  t = e instanceof Promise ? await e : e;
                ((s.current = t), Mn(`published_site_pageview`, t, `eager`));
              }
            };
            return (
              h.addEventListener(`pageshow`, d),
              () => {
                h.removeEventListener(`pageshow`, d);
              }
            );
          }, [e, t, n, r, i, o, c, a]),
          s
        );
      }),
      (zC = 0),
      (BC = 500),
      (VC = 200),
      (HC = `main`),
      (UC = `framerGeneratedPage`),
      (WC = `<!-- Start of headStart -->`),
      (GC = `<!-- End of headStart -->`),
      (KC = `<!-- Start of headEnd -->`),
      (qC = `<!-- End of headEnd -->`),
      (JC = `<!-- Start of bodyStart -->`),
      (YC = `<!-- End of bodyStart -->`),
      (XC = `<!-- Start of bodyEnd -->`),
      (ZC = `<!-- End of bodyEnd -->`),
      (QC = /* @__PURE__ */ p.createContext({
        loadSnippetsModule: void 0,
        serverDatabaseClient: void 0,
      })),
      ($C = { status: `loading`, data: void 0 }),
      (ew = 5e3),
      (tw = () => {}),
      (nw = class e {
        static cacheKey = `framer-fetch-client-cache`;
        responseValues = /* @__PURE__ */ new Map();
        #e = /* @__PURE__ */ new Map();
        #t = /* @__PURE__ */ new Set();
        #n = /* @__PURE__ */ new Map();
        #r = /* @__PURE__ */ new Map();
        #i = /* @__PURE__ */ new Map();
        #a = /* @__PURE__ */ new Map();
        unmount() {
          for (let [e, t] of this.#a) (clearInterval(t), this.#a.delete(e));
        }
        stopQueryRefetching(e) {
          let t = mp(e),
            n = this.#a.get(t);
          n && (clearInterval(n), this.#a.delete(t));
        }
        startQueryRefetching(e) {
          let t = mp(e),
            n = this.#a.get(t),
            r = this.#n.get(t);
          if (n || !r) return;
          let i = Math.min(vp(r), 2 ** 31 - 1),
            a = Et.setInterval(() => {
              if (document.visibilityState === `hidden`) return;
              let n = this.#r.get(t);
              r && n && this.fetchWithCache({ ...e, cacheDuration: r });
            }, i);
          this.#a.set(t, a);
        }
        hydrateCache() {
          try {
            let t = localStorage.getItem(e.cacheKey);
            if (!t) return;
            let n = JSON.parse(t);
            if (typeof n != `object`) throw Error(`Invalid cache data`);
            for (let e in n) {
              let t = n[e];
              if (!Array.isArray(t) || t.length !== 3) throw Error(`Invalid cache data`);
              let [r, i, a] = t;
              yp(r, i) ||
                (this.#r.set(e, r),
                this.#n.set(e, i),
                this.responseValues.set(e, { status: `success`, data: a }));
            }
          } catch {
            try {
              localStorage.removeItem(e.cacheKey);
            } catch {}
          }
        }
        setResponseValue(e, t) {
          (this.responseValues.set(e, t), this.persistCache());
          let n = this.#e.get(e);
          if (n) for (let e of n) e();
        }
        persistCache = _l(() => {
          let t = {};
          for (let [e, n] of this.responseValues) {
            if (!n || n.status !== `success`) continue;
            let r = this.#n.get(e);
            if (!r || r === 0) continue;
            let i = this.#r.get(e);
            i && ((i && yp(i, r)) || (t[e] = [i, r, n.data]));
          }
          try {
            localStorage.setItem(e.cacheKey, JSON.stringify(t));
          } catch {}
        }, 500);
        async prefetch(e) {
          if (!rr() || !Ju(e.url, !1)) return;
          let t = mp(e);
          (this.#t.add(t), await this.fetchWithCache(e));
          let n = this.getValue(t);
          if (!n || n.status === `loading`) throw Error(`Unexpected result status for prefetch`);
          let r = this.#e.get(t);
          for (let e of r ?? []) e();
          let i = _p(n, e);
          return (e.resultOutputType === `image` && R(i) && (await dp(i).catch(tw)), i);
        }
        async fetchWithCache(e) {
          if (!rr()) return;
          let t = mp(e),
            n = this.#i.get(t);
          if (n) return n;
          let r = this.#r.get(t),
            i = r && yp(r, e.cacheDuration);
          if (this.responseValues.has(t) && !i) return;
          this.responseValues.get(t) || this.setResponseValue(t, $C);
          let a = (async () => {
            try {
              let n = await fetch(e.url, { method: `GET`, credentials: e.credentials });
              if (!n.ok) {
                this.setResponseValue(t, {
                  status: `error`,
                  error: /* @__PURE__ */ Error(`Invalid Response Status`),
                  data: void 0,
                });
                return;
              }
              let r = await n.json();
              (this.setResponseValue(t, { status: `success`, data: r }),
                this.#r.set(t, Date.now()));
            } catch (e) {
              this.setResponseValue(t, { status: `error`, error: e, data: void 0 });
            }
          })();
          return (
            this.#i.set(t, a),
            a.finally(() => {
              this.#i.delete(t);
            }),
            a
          );
        }
        getValue(e, t = !1) {
          if (!t || this.#t.has(e)) return this.responseValues.get(e);
        }
        subscribe(e, t, n = !1) {
          let { url: r, cacheDuration: i } = e;
          if (!Ju(r, !1)) return tw;
          let a = mp(e),
            o = this.#n.get(a);
          ((!o || i < o) && this.#n.set(a, i),
            n || (this.startQueryRefetching(e), this.fetchWithCache(e)));
          let s = this.#e.get(a) ?? /* @__PURE__ */ new Set();
          return (
            s.add(t),
            this.#e.set(a, s),
            () => {
              let n = this.#e.get(a);
              n && (n.delete(t), n.size === 0 && (this.#e.delete(a), this.stopQueryRefetching(e)));
            }
          );
        }
      }),
      (rw = /* @__PURE__ */ A(void 0)),
      (iw = /* @__PURE__ */ A(!0)),
      (aw = ({ children: e, client: t }) => {
        let [n] = te(() => t ?? new nw()),
          [r, i] = te(!0);
        return (
          _(
            () => (
              n.hydrateCache(),
              s(() => {
                i(!1);
              }),
              () => n.unmount()
            ),
            [n]
          ),
          /* @__PURE__ */ O(iw.Provider, {
            value: r,
            children: /* @__PURE__ */ O(rw.Provider, { value: n, children: e }),
          })
        );
      }),
      (je.WillChange = class extends Fe {
        add(e) {
          e !== `backgroundColor` && super.add(e);
        }
      }),
      (ow = /* @__PURE__ */ ud(
        /* @__PURE__ */ k(function ({ links: e, children: t, ...n }, r) {
          return wl(r)(t(xp((t) => e.map(t), [e])), n);
        })
      )),
      (sw = /* @__PURE__ */ new Map()),
      (cw = /* @__PURE__ */ new WeakMap()),
      (lw = `$r_`),
      (uw = E_.QueryCache),
      (dw = class {
        queryEngine;
        maxSize;
        cache = /* @__PURE__ */ new Map();
        serializedCache = k_ === void 0 ? void 0 : /* @__PURE__ */ new Map();
        constructor(e, t = 1 / 0) {
          ((this.queryEngine = e), (this.maxSize = t));
        }
        clear() {
          for (let e of this.cache.values()) (clearTimeout(e.eviction), e.unsubscribe?.());
          (this.cache.clear(), this.serializedCache?.clear());
        }
        async scheduleEviction(e, t) {
          (await t.value.preload(),
            clearTimeout(t.eviction),
            (t.eviction = setTimeout(() => {
              this.cache.get(e) !== t ||
                t.listeners?.size ||
                (t.unsubscribe?.(), this.cache.delete(e), this.serializedCache?.delete(e));
            }, 1e3)));
        }
        prune() {
          if (!(this.cache.size <= this.maxSize))
            for (let [e, t] of this.cache) {
              if (this.cache.size <= this.maxSize) break;
              t.value.state === `pending` ||
                t.listeners?.size ||
                (clearTimeout(t.eviction), this.cache.delete(e), this.serializedCache?.delete(e));
            }
        }
        get(e, t, n) {
          return this.getEntry(e, t, Lp(e, t), n).value;
        }
        getEntry(e, t, n, r) {
          let i = this.cache.get(n);
          if (i) {
            let a = Pp(r) ?? `user-visible`,
              o = Pp(i.priority);
            if (o === void 0 && r !== void 0 && i.value.state === `pending`)
              return (this.cache.delete(n), this.getEntry(e, t, n, r));
            if (o !== void 0 && pr(a, o) && i.value.state === `pending`)
              return (this.cache.delete(n), this.getEntry(e, t, n, a));
            if (
              (this.cache.delete(n),
              this.cache.set(n, i),
              k_ !== void 0 &&
                this.serializedCache !== void 0 &&
                !Ap(n) &&
                i.value.state === `fulfilled`)
            ) {
              let e = this.serializedCache.get(n);
              e !== void 0 && k_.set(uw, n, e);
            }
            return i;
          }
          let a = {
            value: new g_(() => {
              let i = Ap(n),
                o = i ? void 0 : Bn(uw, n);
              if (o)
                try {
                  return this.queryEngine.resolveSerializableQueryResult(o, e, t);
                } catch (e) {
                  Rn(e, n);
                }
              return (
                (a.rows = void 0),
                a.rows && Promise.resolve().then(() => this.scheduleEviction(n, a)),
                k_ !== void 0 && !i
                  ? this.queryEngine
                      .serializeableQuery(e, t, r)
                      .then(([e, t]) => (this.serializedCache?.set(n, t), k_.set(uw, n, t), e))
                  : this.queryEngine.query(e, t, r, a.rows)
              );
            }),
            priority: r,
          };
          return (this.cache.set(n, a), this.prune(), a);
        }
        getStore(e, t) {
          let n = Lp(e, t),
            r = this.getEntry(e, t, n);
          return (r.store ??= { getSnapshot: () => r.value, subscribe: (e) => () => {} });
        }
      }),
      (fw = { priority: void 0, canYield: !0 }),
      (pw = {
        cast: Yp,
        parse(e) {
          return He(e)
            ? { type: `boolean`, value: e }
            : Je(e)
              ? { type: `date`, value: e.toISOString() }
              : z(e)
                ? { type: `number`, value: e }
                : R(e)
                  ? { type: `string`, value: e }
                  : Ue(e)
                    ? { type: `array`, value: e.map(pw.parse) }
                    : null;
        },
        equal(e, t, n) {
          return e?.type === t?.type && wm(e, t, n) === 0;
        },
        lessThan(e, t, n) {
          return e?.type === t?.type && wm(e, t, n) < 0;
        },
        lessThanOrEqual(e, t, n) {
          return e?.type === t?.type && wm(e, t, n) <= 0;
        },
        greaterThan(e, t, n) {
          return e?.type === t?.type && wm(e, t, n) > 0;
        },
        greaterThanOrEqual(e, t, n) {
          return e?.type === t?.type && wm(e, t, n) >= 0;
        },
        in(e, t, n) {
          return t?.type === `array` && t.value.some((t) => pw.equal(t, e, n));
        },
        indexOf(e, t, n) {
          return e?.type === `array` ? e.value.findIndex((e) => pw.equal(e, t, n)) : -1;
        },
        contains(e, t, n) {
          let r = Cm(e),
            i = Cm(t);
          return Ke(r) || Ke(i)
            ? !1
            : (n.type === 0 && ((r = r.toLowerCase()), (i = i.toLowerCase())), r.includes(i));
        },
        startsWith(e, t, n) {
          let r = Cm(e),
            i = Cm(t);
          return Ke(r) || Ke(i)
            ? !1
            : (n.type === 0 && ((r = r.toLowerCase()), (i = i.toLowerCase())), r.startsWith(i));
        },
        endsWith(e, t, n) {
          let r = Cm(e),
            i = Cm(t);
          return Ke(r) || Ke(i)
            ? !1
            : (n.type === 0 && ((r = r.toLowerCase()), (i = i.toLowerCase())), r.endsWith(i));
        },
        length(e) {
          return e?.type === `array` ? e.value.length : 0;
        },
        stringify(e) {
          if (e === null) return `null`;
          switch (e.type) {
            case `array`:
              return `[${e.value.map(pw.stringify).join(`, `)}]`;
            case `boolean`:
            case `number`:
              return String(e.value);
            case `string`:
              return `'${e.value}'`;
            case `enum`:
              return `'${e.value}' /* Enum */`;
            case `color`:
              return `'${e.value}' /* Color */`;
            case `date`:
              return `'${e.value}' /* Date */`;
            case `richtext`:
              return `RichText`;
            case `vectorsetitem`:
              return `VectorSetItem`;
            case `responsiveimage`:
              return `ResponsiveImage`;
            case `file`:
              return `File`;
            case `link`:
              return R(e.value) ? `'${e.value}' /* Link */` : `Link`;
            case `object`:
              return `Object`;
            default:
              H(e);
          }
        },
      }),
      (mw = { type: `unknown`, isNullable: !0 }),
      (hw = class {
        collection;
        locale;
        schema;
        indexes = [];
        constructor(e, t) {
          ((this.collection = e), (this.locale = t));
          let n = ul(e);
          V(n, `Collection does not have properties`);
          let r = { id: { type: `string`, isNullable: !1 } },
            i = Object.entries(n);
          for (let [e, t] of i) {
            if (!t) continue;
            let n = t.type;
            (V(n !== `array`, `Array properties are not supported`),
              V(n !== `object`, `Object properties are not supported`),
              (r[e] = { type: n, isNullable: !0 }));
          }
          this.schema = r;
        }
        getDatabaseItem(e, t) {
          let n = {},
            r = Number(t);
          for (let t in this.schema) {
            let i = e[t];
            if (qe(i)) continue;
            let a = this.schema[t];
            Ge(a) ||
              (V(a.type !== `unknown`, `Invalid definition type`),
              (n[t] =
                a.type === `richtext`
                  ? { type: a.type, value: { itemIndex: r, key: t } }
                  : { type: a.type, value: i }));
          }
          return { pointer: t, data: n };
        }
        async resolveRichText(e) {
          let { itemIndex: t, key: n } = e,
            r = (await Tm(this.collection, this.locale))[t]?.[n];
          return g_.is(r) ? r.readMaybeAsync() : r;
        }
        async scanItems(e) {
          let t = await Tm(this.collection, this.locale),
            n = [];
          for (let r = 0; r < t.length; r++) {
            let i = Hp(e);
            i && (await i);
            let a = t[r];
            V(a, `Can't find collection item`);
            let o = String(r);
            n.push(this.getDatabaseItem(a, o));
          }
          return n;
        }
        async resolveItems(e, t) {
          let n = await Tm(this.collection, this.locale),
            r = [];
          for (let i of e) {
            let e = Hp(t);
            e && (await e);
            let a = n[Number(i)];
            (V(a, `Can't find collection item`), r.push(this.getDatabaseItem(a, i)));
          }
          return r;
        }
        compareItems(e, t) {
          return Number(e.pointer) - Number(t.pointer);
        }
      }),
      (gw = /* @__PURE__ */ new Map()),
      (_w = class {
        collections;
        priority;
        constructor(e, t, n) {
          ((this.collections = Nm(e, t)), (this.priority = Np(n)));
        }
        *resolveArrayValue(e) {
          return yield* qp(e.value.map((e) => this.resolveValue(e)));
        }
        *resolveObjectValue(e) {
          let t = {};
          for (let n in e.value) {
            let r = e.value[n];
            t[n] = this.resolveValue(r);
          }
          return yield* Kp(t);
        }
        richTextCache = /* @__PURE__ */ new WeakMap();
        loadRichTextValue(e) {
          let t = e.value;
          V(Am(t), `Rich text pointer must be wrapped`);
          let n = this.collections.get(t.collectionId);
          V(n, `Can't find collection for rich text pointer`);
          let r = this.richTextCache.get(n) ?? /* @__PURE__ */ new Map();
          this.richTextCache.set(n, r);
          let i = r.get(t.pointer);
          if (i) return i;
          let a = n.resolveRichText(t.pointer);
          return (r.set(t.pointer, a), a);
        }
        preloadRichTextValue(e) {
          this.loadRichTextValue(e);
        }
        *resolveRichTextValue(e) {
          let t = this.loadRichTextValue(e);
          return Xe(t) ? yield t : t;
        }
        vectorSetItemCache = /* @__PURE__ */ new WeakMap();
        loadVectorSetItemValue(e) {
          let t = e.value;
          V(Mm(t), `Vector set item pointer must be wrapped`);
          let n = this.collections.get(t.collectionId);
          (V(n, `Can't find collection for vector set item pointer`),
            V(n.resolveVectorSetItem, `Can't resolve vector set item pointer`));
          let r = this.vectorSetItemCache.get(n) ?? /* @__PURE__ */ new Map();
          this.vectorSetItemCache.set(n, r);
          let i = r.get(t.pointer);
          if (i) return i;
          let a = n.resolveVectorSetItem(t.pointer);
          return (r.set(t.pointer, a), a);
        }
        preloadVectorSetItemValue(e) {
          this.loadVectorSetItemValue(e);
        }
        *resolveVectorSetItemValue(e) {
          let t = this.loadVectorSetItemValue(e);
          return Xe(t) ? yield t : t;
        }
        *resolveValue(e) {
          switch (e?.type) {
            case `array`:
              return yield* this.resolveArrayValue(e);
            case `object`:
              return yield* this.resolveObjectValue(e);
            case `richtext`:
              return yield* this.resolveRichTextValue(e);
            case `vectorsetitem`:
              return yield* this.resolveVectorSetItemValue(e);
          }
          return e?.value ?? null;
        }
      }),
      (vw = `index`),
      (yw = class extends Set {
        merge(e) {
          for (let t of e) this.add(t);
        }
        equals(e) {
          if (this === e) return !0;
          if (this.size !== e.size) return !1;
          for (let t of this) if (!e.has(t)) return !1;
          return !0;
        }
        subsetOf(e) {
          if (this === e) return !0;
          if (this.size > e.size) return !1;
          for (let t of this) if (!e.has(t)) return !1;
          return !0;
        }
        getHash() {
          let e = [];
          for (let t of this) e.push(t.id);
          return (e.sort((e, t) => e - t), J(this.name, ...e));
        }
      }),
      (bw = class extends yw {
        name = `Indexes`;
      }),
      (Z = class extends yw {
        name = `Fields`;
      }),
      (xw = class {
        id;
        name;
        data;
        indexes = new bw();
        fields = new Z();
        fieldByName = /* @__PURE__ */ new Map();
        constructor(e, t, n) {
          ((this.id = e), (this.name = t), (this.data = n));
        }
        addNamedField(e, t) {
          (this.fields.add(t), this.fieldByName.set(e, t));
        }
        getFieldByName(e) {
          return this.fieldByName.get(e);
        }
      }),
      (Sw = class {
        id;
        data;
        collection;
        lookupNodes;
        constraint;
        ordering;
        resolvedFields = new Z();
        constructor(e, t, n, r, i, a) {
          ((this.id = e),
            (this.data = t),
            (this.collection = n),
            (this.lookupNodes = r),
            (this.constraint = i),
            (this.ordering = a));
          for (let e in t.schema) {
            let t = n.getFieldByName(e);
            t && this.resolvedFields.add(t);
          }
        }
      }),
      (Cw = class {
        id;
        name;
        definition;
        collection;
        constructor(e, t, n, r) {
          ((this.id = e), (this.name = t), (this.definition = n), (this.collection = r));
        }
        isProvidedByScan() {
          let e = this.collection?.data.scannedFields;
          return !e || (this.name !== void 0 && this.name in e);
        }
        getValue(e) {
          V(this.name, `Can only get value of field with a name`);
          let t = e.data[this.name];
          return t ? this.wrapPointers(t) : null;
        }
        wrapPointers(e) {
          switch (e?.type) {
            case `array`:
              return { type: `array`, value: e.value.map((e) => this.wrapPointers(e)) };
            case `object`: {
              let t = {};
              for (let n in e.value) t[n] = this.wrapPointers(e.value[n]);
              return { type: `object`, value: t };
            }
            case `richtext`:
              return (
                V(this.collection, `Rich text field must have a collection`),
                { type: `richtext`, value: km(this.collection.data, e.value) }
              );
            case `vectorsetitem`:
              return (
                V(this.collection, `Vector set item field must have a collection`),
                { type: `vectorsetitem`, value: jm(this.collection.data, e.value) }
              );
          }
          return e;
        }
      }),
      (ww = class {
        field;
        direction;
        constructor(e, t = `asc`) {
          ((this.field = e), (this.direction = t));
        }
        getHash() {
          return J(`OrderingField`, this.field.id, this.direction);
        }
      }),
      (Tw = class {
        fields = [];
        constructor(e) {
          e && this.merge(e);
        }
        get length() {
          return this.fields.length;
        }
        getHash() {
          return J(`Ordering`, ...this.fields);
        }
        push(e) {
          this.fields.push(e);
        }
        merge(e) {
          this.fields.push(...e.fields);
        }
        equals(e) {
          return this === e || (this.length === e.length && this.getHash() === e.getHash());
        }
        providedByFields(e) {
          for (let { field: t } of this.fields) if (!e.has(t) && t.name !== `index`) return !1;
          return !0;
        }
      }),
      (Ew = class {
        ordering;
        resolvedFields;
        constructor(e, t) {
          ((this.ordering = e), (this.resolvedFields = t));
        }
        getHash() {
          return J(`RequiredProps`, this.ordering, this.resolvedFields);
        }
        get isMinimal() {
          return this.ordering.length === 0 && this.resolvedFields.size === 0;
        }
        canProvide(e) {
          return this.canProvideOrdering(e) && this.canProvideResolvedFields(e);
        }
        canProvideOrdering(e) {
          return this.ordering.length === 0 || e.canProvideOrdering(this.ordering);
        }
        canProvideResolvedFields(e) {
          return this.resolvedFields.size === 0 || e.canProvideResolvedFields(this.resolvedFields);
        }
      }),
      (Dw = class e {
        parent;
        node;
        takeNode() {
          let e = this.node;
          return (V(e, `Node is missing`), (this.node = void 0), e);
        }
        setNode(e) {
          (V(!this.node, `Node already set`), (this.node = e));
        }
        ordering;
        setOrdering(e) {
          this.ordering = e;
        }
        fields = [];
        fieldsByName = /* @__PURE__ */ new Map();
        constructor(e) {
          this.parent = e;
        }
        push() {
          return new e(this);
        }
        replace() {
          return new e(this.parent);
        }
        addField(e) {
          this.fields.push(e);
          let t = this.fieldsByName.get(e.name);
          t ? t.push(e) : this.fieldsByName.set(e.name, [e]);
        }
        addFieldsFromScope(e) {
          for (let t of e.fields) this.fields.push(t);
          for (let [t, n] of e.fieldsByName) {
            let e = this.fieldsByName.get(t);
            e ? e.push(...n) : this.fieldsByName.set(t, n.slice());
          }
        }
        resolveField(e, t) {
          let n = this.fieldsByName.get(e);
          if (n) {
            let e;
            for (let r of n)
              if (!(t && r.collectionName !== t)) {
                if (e) throw Error(`Ambiguous fields`);
                e = r;
              }
            if (e) return e;
          }
          return this.parent?.resolveField(e, t);
        }
        has(e) {
          return this.fieldsByName.get(e.name)?.includes(e) ? !0 : (this.parent?.has(e) ?? !1);
        }
        getRequiredOrdering() {
          return this.ordering ?? new Tw();
        }
        getRequiredResolvedFields() {
          let e = new Z();
          for (let { field: t } of this.fields) t.collection && e.add(t);
          return e;
        }
        getRequiredProps() {
          return new Ew(this.getRequiredOrdering(), this.getRequiredResolvedFields());
        }
        getNamedFields() {
          let e = {};
          for (let { name: t, field: n } of this.fields) e[t] = n;
          return e;
        }
        getSingleField() {
          V(this.fields.length === 1, `Scope must contain exactly one field`);
          let e = this.fields[0];
          return (V(e, `Field must exist`), e.field);
        }
      }),
      (Ow = 1e3),
      (Q = class e {
        network;
        constructor(e) {
          this.network = e;
        }
        static estimate(t, n) {
          let r = Lm(),
            i = Rm(),
            a = t * r + n / i;
          return new e(a);
        }
        static max(t, n) {
          let r = Math.max(t.network, n.network);
          return new e(r);
        }
        static compare(e, t) {
          return e.network < t.network ? -1 : +(e.network > t.network);
        }
        add(e) {
          return ((this.network += e.network), this);
        }
        toString() {
          return `${this.network}ms`;
        }
      }),
      (kw = class e {
        pointers = /* @__PURE__ */ new Map();
        values = /* @__PURE__ */ new Map();
        static fromItem(t, n, r) {
          let i = new e();
          for (let e of r) {
            let r = e.getValue(n);
            (i.addPointer(t, n.pointer), i.addValue(e, r));
          }
          return i;
        }
        getKey() {
          let e = [];
          for (let [t, n] of this.pointers) e.push(`${t.id}-${n}`);
          return e.sort().join(`-`);
        }
        addValue(e, t) {
          this.values.set(e, t);
        }
        getValue(e) {
          return this.values.get(e) ?? null;
        }
        mergeValues(e) {
          for (let [t, n] of e.values) this.addValue(t, n);
        }
        addPointer(e, t) {
          this.pointers.set(e, t);
        }
        getPointer(e) {
          return this.pointers.get(e);
        }
        mergePointers(e) {
          for (let [t, n] of e.pointers) this.addPointer(t, n);
        }
        merge(e) {
          (this.mergeValues(e), this.mergePointers(e));
        }
      }),
      (Aw = class e {
        fields;
        tuples;
        constructor(e, t = []) {
          ((this.fields = e), (this.tuples = t));
        }
        push(e) {
          this.tuples.push(e);
        }
        filter(t) {
          let n = this.tuples.filter(t);
          return new e(this.fields, n);
        }
        map(t, n) {
          let r = this.tuples.map(n);
          return new e(t, r);
        }
        sort(t) {
          let n = Array.from(this.tuples).sort(t);
          return new e(this.fields, n);
        }
        slice(t, n) {
          let r = this.tuples.slice(t, n);
          return new e(this.fields, r);
        }
        union(t) {
          let n = new Z();
          for (let e of this.fields) t.fields.has(e) && n.add(e);
          let r = /* @__PURE__ */ new Set(),
            i = new e(n);
          for (let e of this.tuples) {
            let t = e.getKey();
            (r.add(t), i.push(e));
          }
          for (let e of t.tuples) {
            let t = e.getKey();
            r.has(t) || i.push(e);
          }
          return i;
        }
        intersection(t) {
          let n = new Z();
          for (let e of this.fields) t.fields.has(e) && n.add(e);
          let r = /* @__PURE__ */ new Set(),
            i = new e(n);
          for (let e of this.tuples) {
            let t = e.getKey();
            r.add(t);
          }
          for (let e of t.tuples) {
            let t = e.getKey();
            r.has(t) && i.push(e);
          }
          return i;
        }
      }),
      (jw = class {
        isSynchronous;
        constructor(e) {
          this.isSynchronous = e;
        }
      }),
      (Mw = class extends jw {
        group;
        getGroup() {
          return (V(this.group, `Node must be in a group`), this.group);
        }
        setGroup(e) {
          (V(!this.group, `Node is already in a group`), (this.group = e));
        }
        evaluateSync() {
          return Up(this.evaluate(void 0));
        }
        evaluateAsync(e) {
          return Wp(this.evaluate(void 0), void 0, e);
        }
      }),
      (Nw = class {
        input;
        field;
        constructor(e, t) {
          ((this.input = e), (this.field = t));
        }
        getHash() {
          return J(`ProjectionField`, this.input, this.field.id);
        }
      }),
      (Pw = class e extends Mw {
        input;
        projections;
        passthrough;
        inputGroup;
        constructor(e, t, n) {
          let r = e.isSynchronous;
          for (let e of t) r &&= e.input.isSynchronous;
          (super(r),
            (this.input = e),
            (this.projections = t),
            (this.passthrough = n),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return J(`RelationalProject`, this.inputGroup.id, ...this.projections, this.passthrough);
        }
        getOutputFields() {
          let e = new Z();
          e.merge(this.passthrough);
          for (let t of this.projections) e.add(t.field);
          return e;
        }
        canProvideOrdering(e) {
          let t = new Z();
          for (let e of this.projections) t.add(e.field);
          for (let { field: n } of e.fields) if (t.has(n)) return !1;
          return !0;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getInputRequiredProps(e) {
          let t = new Z(e.resolvedFields);
          for (let e of this.projections) (t.merge(e.input.referencedFields), t.delete(e.field));
          return new Ew(e.ordering, t);
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n),
            i = new Q(0);
          for (let t of this.projections) {
            let n = t.input.optimize(e);
            i = Q.max(i, n);
          }
          return new Q(0).add(Q.max(r, i));
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n),
            i = this.projections.map((e) => new Nw(e.input.getOptimized(), e.field));
          return new e(r, i, this.passthrough);
        }
        *evaluate(e) {
          let t = this.getOutputFields(),
            n = yield* this.input.evaluate(e),
            r = yield* qp(
              n.tuples.map((t) =>
                qp(
                  this.projections.map((n) => Kp({ field: n.field, value: n.input.evaluate(e, t) }))
                )
              )
            );
          return n.map(t, (e, t) => {
            let n = new kw();
            n.mergePointers(e);
            for (let t of this.passthrough) {
              let r = e.getValue(t);
              n.addValue(t, r);
            }
            let i = r[t];
            V(i, `Projections must exist`);
            for (let { field: e, value: t } of i) n.addValue(e, t);
            return n;
          });
        }
      }),
      (Fw = { type: 0 }),
      (Iw = class extends jw {
        referencedFields;
        referencedOuterFields;
        isSynchronous;
        constructor(e, t, n) {
          (super(n),
            (this.referencedFields = e),
            (this.referencedOuterFields = t),
            (this.isSynchronous = n));
        }
        evaluateSync() {
          return Up(this.evaluate(void 0, void 0));
        }
        evaluateAsync() {
          return Wp(this.evaluate(void 0, void 0));
        }
      }),
      (Lw = { type: 0 }),
      (Rw = class {
        when;
        then;
        constructor(e, t) {
          ((this.when = e), (this.then = t));
        }
        getHash() {
          return J(`CaseCondition`, this.when, this.then);
        }
      }),
      (zw = class e extends Iw {
        input;
        conditions;
        otherwise;
        definition = { type: `unknown`, isNullable: !0 };
        constructor(e, t, n) {
          let r = new Z(),
            i = new Z(),
            a = !0;
          e &&
            (r.merge(e.referencedFields),
            i.merge(e.referencedOuterFields),
            (a &&= e.isSynchronous));
          for (let { when: e, then: n } of t)
            (r.merge(e.referencedFields),
              i.merge(e.referencedOuterFields),
              (a &&= e.isSynchronous),
              r.merge(n.referencedFields),
              i.merge(n.referencedOuterFields),
              (a &&= n.isSynchronous));
          (n &&
            (r.merge(n.referencedFields),
            i.merge(n.referencedOuterFields),
            (a &&= n.isSynchronous)),
            super(r, i, a),
            (this.input = e),
            (this.conditions = t),
            (this.otherwise = n));
        }
        getHash() {
          return J(`ScalarCase`, this.input, ...this.conditions, this.otherwise);
        }
        optimize(e) {
          this.input?.optimize(e);
          for (let t of this.conditions) (t.when.optimize(e), t.then.optimize(e));
          return (this.otherwise?.optimize(e), new Q(0));
        }
        getOptimized() {
          let t = this.input?.getOptimized(),
            n = this.conditions.map((e) => new Rw(e.when.getOptimized(), e.then.getOptimized())),
            r = this.otherwise?.getOptimized();
          return new e(t, n, r);
        }
        *evaluate(e, t) {
          let {
            input: n,
            conditions: r,
            otherwise: i,
          } = yield* Kp({
            input: this.input?.evaluate(e, t) ?? null,
            conditions: qp(
              this.conditions.map((n) =>
                Kp({ when: n.when.evaluate(e, t), then: n.then.evaluate(e, t) })
              )
            ),
            otherwise: this.otherwise?.evaluate(e, t) ?? null,
          });
          if (this.input) {
            for (let { when: e, then: t } of r) if (pw.equal(n, e, Lw)) return t;
          } else for (let { when: e, then: t } of r) if ($p(e)) return t;
          return i;
        }
      }),
      (Bw = class {
        normalizer;
        query;
        locale;
        collectionId = 0;
        indexId = 0;
        fieldId = 0;
        subqueries = [];
        constructor(e, t, n) {
          ((this.normalizer = e), (this.query = t), (this.locale = n));
        }
        build() {
          let e = new Dw();
          return this.buildQuery(e, this.query);
        }
        buildQuery(e, t) {
          let n = { type: `Select`, ...t };
          return this.buildSelect(e, n);
        }
        buildSelect(e, t) {
          let n = this.buildFrom(e, t.from),
            r = n.getRequiredOrdering();
          if (t.where) {
            let e = n.takeNode(),
              r = this.buildExpression(n, t.where),
              i = this.normalizer.newRelationalFilter(e, r);
            n.setNode(i);
          }
          let i = [],
            a = new Z(),
            o;
          if (t.orderBy) {
            o = new Tw();
            for (let e of t.orderBy)
              if (e.type === `Identifier`) {
                let t = n.resolveField(e.name, e.collection);
                if (Ge(t)) continue;
                a.add(t.field);
                let r = new ww(t.field, e.direction);
                o.push(r);
              } else {
                let t = this.buildExpression(n, e),
                  r = new Cw(Im(this.fieldId++), void 0, t.definition, void 0),
                  a = new Nw(t, r);
                i.push(a);
                let s = new ww(r, e.direction);
                o.push(s);
              }
            o.merge(r);
          } else o = r;
          let s = this.buildSelectList(n, t.select, a, i);
          if ((s.setOrdering(o), t.offset)) {
            let n = s.takeNode(),
              r = this.buildExpression(e, t.offset),
              i = this.normalizer.newRelationalOffset(n, r, o);
            s.setNode(i);
          }
          if (t.limit) {
            let n = s.takeNode(),
              r = this.buildExpression(e, t.limit),
              i = this.normalizer.newRelationalLimit(n, r, o);
            s.setNode(i);
          }
          return s;
        }
        buildSelectList(e, t, n, r) {
          let i = e.push(),
            a = new Z(n),
            o = [...r];
          for (let n of t)
            if (n.type === `Identifier`) {
              let t = e.resolveField(n.name, n.collection);
              if (Ge(t)) continue;
              (a.add(t.field), i.addField({ ...t, name: n.alias ?? t.name }));
            } else {
              let t = this.buildExpression(e, n);
              V(n.alias, `Subqueries should have an alias`);
              let r = Im(this.fieldId++),
                a = n.alias,
                s = new Cw(r, a, t.definition, void 0),
                c = new Nw(t, s);
              (o.push(c), i.addField({ field: s, name: a }));
            }
          let s = e.takeNode(),
            c = this.normalizer.newRelationalProject(s, o, a);
          return (i.setNode(c), i);
        }
        buildFrom(e, t) {
          switch (t.type) {
            case `Collection`:
              return this.buildCollection(e, t);
            case `LeftJoin`:
              return this.buildJoin(e, t);
            default:
              H(t, `Unsupported from type`);
          }
        }
        buildCollection(e, t) {
          let n = e.push(),
            r = Em(t.data, this.locale),
            i = t.alias,
            a = new xw(Pm(this.collectionId++), i, r);
          for (let [e, t] of Object.entries(r.schema)) {
            let r = new Cw(Im(this.fieldId++), e, t, a);
            (n.addField({ field: r, name: e, collectionName: i }), a.addNamedField(e, r));
          }
          {
            let e = new Cw(Im(this.fieldId++), vw, { type: `number`, isNullable: !1 }, a);
            n.addField({ field: e, name: vw, collectionName: i });
            let t = new Tw(),
              r = new ww(e);
            (t.push(r), n.setOrdering(t));
          }
          for (let e of r.indexes) {
            let t = [];
            for (let r of e.fields) {
              let e = this.buildExpression(n, r);
              t.push(e);
            }
            let r;
            e.where && (r = this.buildExpression(n, e.where));
            let i = new Tw(),
              o = new Sw(Fm(this.indexId++), e, a, t, r, i);
            a.indexes.add(o);
          }
          let o = this.normalizer.newRelationalScan(a);
          return (n.setNode(o), n);
        }
        buildJoin(e, t) {
          let n = this.buildFrom(e, t.left),
            r = this.buildFrom(e, t.right),
            i = new Tw(),
            a = n.getRequiredOrdering();
          i.merge(a);
          let o = r.getRequiredOrdering();
          i.merge(o);
          let s = e.push();
          (s.addFieldsFromScope(n), s.addFieldsFromScope(r), s.setOrdering(i));
          let c = this.buildExpression(s, t.constraint),
            l = n.takeNode(),
            u = r.takeNode(),
            d;
          switch (t.type) {
            case `LeftJoin`:
              d = this.normalizer.newRelationalLeftJoin(l, u, c);
              break;
            default:
              H(t.type, `Unsupported join type`);
          }
          return (s.setNode(d), s);
        }
        buildExpression(e, t) {
          switch (t.type) {
            case `Identifier`:
              return this.buildIdentifier(e, t);
            case `LiteralValue`:
              return this.buildLiteralValue(t);
            case `FunctionCall`:
              return this.buildFunctionCall(e, t);
            case `Case`:
              return this.buildCase(e, t);
            case `UnaryOperation`:
              return this.buildUnaryOperation(e, t);
            case `BinaryOperation`:
              return this.buildBinaryOperation(e, t);
            case `TypeCast`:
              return this.buildTypeCast(e, t);
            case `Select`:
              throw Error(`Subqueries are only supported inside subquery function calls`);
            default:
              H(t, `Unsupported expression`);
          }
        }
        buildIdentifier(e, t) {
          let n = e.resolveField(t.name, t.collection);
          if (n) {
            let e = !1;
            for (let t of this.subqueries)
              e
                ? t.referencedOuterFields.add(n.field)
                : ((e = t.inScope.has(n)), e && t.referencedFields.add(n.field));
            return this.normalizer.newScalarVariable(n.field, e);
          }
          return this.normalizer.newScalarConstant(mw, null);
        }
        buildLiteralValue(e) {
          let t = pw.parse(e.value);
          return this.normalizer.newScalarConstant(mw, t);
        }
        buildFunctionCall(e, t) {
          let n = (n) => {
              let r = t.arguments[n];
              return (V(r, `Missing argument`), this.buildExpression(e, r));
            },
            r = t.functionName;
          switch (r) {
            case `CONTAINS`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarContains(e, t);
            }
            case `STARTS_WITH`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarStartsWith(e, t);
            }
            case `ENDS_WITH`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarEndsWith(e, t);
            }
            case `LENGTH`: {
              let e = n(0);
              return this.normalizer.newScalarLength(e);
            }
            case `INDEX_OF`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarIndexOf(e, t);
            }
            case `ARRAY`: {
              let n = t.arguments[0];
              return (
                V(n, `Missing argument`),
                V(n.type === `Select`, `Subqueries require a select expression`),
                this.buildSubqueryArray(e, n)
              );
            }
            case `FLAT_ARRAY`: {
              let n = t.arguments[0];
              return (
                V(n, `Missing argument`),
                V(n.type === `Select`, `Subqueries require a select expression`),
                this.buildSubqueryFlatArray(e, n)
              );
            }
            case `INTERSECT`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarIntersection(e, t);
            }
            default:
              H(r, `Unsupported function name`);
          }
        }
        buildSubqueryArray(e, t) {
          try {
            let n = new Vw(e);
            this.subqueries.push(n);
            let r = this.buildSelect(e, t),
              i = r.takeNode(),
              a = r.getNamedFields(),
              o = r.getRequiredOrdering(),
              s = n.referencedFields,
              c = n.referencedOuterFields;
            return this.normalizer.newScalarArray(i, a, o, s, c);
          } finally {
            this.subqueries.pop();
          }
        }
        buildSubqueryFlatArray(e, t) {
          try {
            let n = new Vw(e);
            this.subqueries.push(n);
            let r = this.buildSelect(e, t),
              i = r.takeNode(),
              a = r.getSingleField(),
              o = r.getRequiredOrdering(),
              s = n.referencedFields,
              c = n.referencedOuterFields;
            return this.normalizer.newScalarFlatArray(i, a, o, s, c);
          } finally {
            this.subqueries.pop();
          }
        }
        buildCase(e, t) {
          let n;
          t.value && (n = this.buildExpression(e, t.value));
          let r = t.conditions.map(
              (t) => new Rw(this.buildExpression(e, t.when), this.buildExpression(e, t.then))
            ),
            i;
          return (
            t.else && (i = this.buildExpression(e, t.else)),
            this.normalizer.newScalarCase(n, r, i)
          );
        }
        buildUnaryOperation(e, t) {
          let n = this.buildExpression(e, t.value);
          switch (t.operator) {
            case `not`:
              return this.normalizer.newScalarNot(n);
            default:
              H(t.operator, `Unsupported unary operator`);
          }
        }
        buildBinaryOperation(e, t) {
          let n = this.buildExpression(e, t.left),
            r = this.buildExpression(e, t.right);
          switch (t.operator) {
            case `and`:
              return this.normalizer.newScalarAnd(n, r);
            case `or`:
              return this.normalizer.newScalarOr(n, r);
            case `==`:
              return this.normalizer.newScalarEquals(n, r);
            case `!=`:
              return this.normalizer.newScalarNotEquals(n, r);
            case `<`:
              return this.normalizer.newScalarLessThan(n, r);
            case `<=`:
              return this.normalizer.newScalarLessThanOrEqual(n, r);
            case `>`:
              return this.normalizer.newScalarGreaterThan(n, r);
            case `>=`:
              return this.normalizer.newScalarGreaterThanOrEqual(n, r);
            case `in`:
              return this.normalizer.newScalarIn(n, r);
            default:
              H(t.operator, `Unsupported binary operator`);
          }
        }
        buildTypeCast(e, t) {
          let n = this.buildExpression(e, t.value);
          switch (t.dataType) {
            case `BOOLEAN`:
              return this.normalizer.newScalarCast(n, { type: `boolean`, isNullable: !0 });
            case `DATE`:
              return this.normalizer.newScalarCast(n, { type: `date`, isNullable: !0 });
            case `NUMBER`:
              return this.normalizer.newScalarCast(n, { type: `number`, isNullable: !0 });
            case `STRING`:
              return this.normalizer.newScalarCast(n, { type: `string`, isNullable: !0 });
            default:
              throw Error(`Unsupported data type`);
          }
        }
      }),
      (Vw = class {
        inScope;
        referencedFields = new Z();
        referencedOuterFields = new Z();
        constructor(e) {
          this.inScope = e;
        }
      }),
      (Hw = class e extends Mw {
        input;
        predicate;
        inputGroup;
        constructor(e, t) {
          (super(e.isSynchronous && t.isSynchronous),
            (this.input = e),
            (this.predicate = t),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return J(`RelationalFilter`, this.inputGroup.id, this.predicate);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering() {
          return !0;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getInputRequiredProps(e) {
          let t = new Z(e.resolvedFields);
          return (t.merge(this.predicate.referencedFields), new Ew(e.ordering, t));
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n),
            i = this.predicate.optimize(e);
          return new Q(0).add(Q.max(r, i));
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n),
            i = this.predicate.getOptimized();
          return new e(r, i);
        }
        *evaluate(e) {
          let t = yield* this.input.evaluate(e),
            n = yield* qp(t.tuples.map((t) => this.predicate.evaluate(e, t)));
          return t.filter((e, t) => $p(n[t] ?? null));
        }
      }),
      (Uw = class e extends Mw {
        index;
        query;
        constructor(e, t) {
          (super(!1), (this.index = e), (this.query = t));
        }
        getHash() {
          return J(`RelationalIndexLookup`, this.index.id, ...this.query);
        }
        getOutputFields() {
          return this.index.collection.fields;
        }
        canProvideOrdering(e) {
          return e.equals(this.index.ordering);
        }
        canProvideResolvedFields(e) {
          return e.subsetOf(this.index.resolvedFields);
        }
        optimize() {
          let e = this.query.every((e) => e.type === `All`);
          return Q.estimate(1, e ? 100 * Ow : 50 * Ow);
        }
        getOptimized() {
          return new e(this.index, this.query);
        }
        *evaluate() {
          let e = this.index,
            t = e.collection,
            n = this.getOutputFields(),
            r = yield e.data.lookupItems(this.query, Bp()),
            i = Bp(),
            a = [];
          for (let n of r) {
            let r = Hp(i);
            (r && (yield r), a.push(kw.fromItem(t, n, e.resolvedFields)));
          }
          return new Aw(n, a);
        }
      }),
      (Ww = class e extends Mw {
        index;
        values;
        constructor(e, t) {
          (super(!1), (this.index = e), (this.values = t));
        }
        getHash() {
          return J(`RelationalIndexLookupIn`, this.index.id, this.values);
        }
        getOutputFields() {
          return this.index.collection.fields;
        }
        canProvideOrdering(e) {
          return e.length === 0;
        }
        canProvideResolvedFields(e) {
          return e.subsetOf(this.index.resolvedFields);
        }
        optimize(e) {
          let t = Q.estimate(1, 50 * Ow),
            n = this.values.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          return new e(this.index, this.values.getOptimized());
        }
        *evaluate(e) {
          let t = this.index,
            n = t.collection,
            r = this.getOutputFields(),
            i = yield* this.values.evaluate(e, void 0);
          if (i?.type !== `array`) return new Aw(r, []);
          let a = i.value.map((e) => {
              let n = zm(t.lookupNodes.length);
              return ((n[0] = { type: `Equals`, value: e }), t.data.lookupItems(n, Bp()));
            }),
            o = yield Promise.all(a),
            s = Bp(),
            c = /* @__PURE__ */ new Set(),
            l = [];
          for (let e of o)
            for (let r of e) {
              if (c.has(r.pointer)) continue;
              c.add(r.pointer);
              let e = Hp(s);
              (e && (yield e), l.push(kw.fromItem(n, r, t.resolvedFields)));
            }
          return new Aw(r, l);
        }
      }),
      (Gw = class e extends Mw {
        left;
        right;
        leftGroup;
        rightGroup;
        constructor(e, t) {
          (super(e.isSynchronous && t.isSynchronous),
            (this.left = e),
            (this.right = t),
            (this.leftGroup = e.getGroup()),
            (this.rightGroup = t.getGroup()));
        }
        getHash() {
          return J(`RelationalIntersection`, this.leftGroup.id, this.rightGroup.id);
        }
        getOutputFields() {
          let e = new Z(),
            t = this.leftGroup.relational.outputFields,
            n = this.rightGroup.relational.outputFields;
          for (let r of t) n.has(r) && e.add(r);
          return e;
        }
        canProvideOrdering() {
          return !1;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getChildRequiredProps(e) {
          return new Ew(new Tw(), e.resolvedFields);
        }
        optimize(e, t) {
          let n = this.getChildRequiredProps(t),
            r = e.optimizeGroup(this.leftGroup, n),
            i = this.getChildRequiredProps(t),
            a = e.optimizeGroup(this.rightGroup, i);
          return Q.max(r, a);
        }
        getOptimized(t) {
          let n = this.getChildRequiredProps(t),
            r = this.leftGroup.getOptimized(n),
            i = this.getChildRequiredProps(t),
            a = this.rightGroup.getOptimized(i);
          return new e(r, a);
        }
        *evaluate(e) {
          let { left: t, right: n } = yield* Kp({
            left: this.left.evaluate(e),
            right: this.right.evaluate(e),
          });
          return t.intersection(n);
        }
      }),
      (Kw = class e extends Mw {
        collection;
        constructor(e) {
          (super(!1), (this.collection = e));
        }
        getHash() {
          return J(`RelationalScan`, this.collection.id);
        }
        getOutputFields() {
          return this.collection.fields;
        }
        canProvideOrdering() {
          return !1;
        }
        getScanFields() {
          return this.collection.data.scannedFields
            ? new Z(Array.from(this.collection.fields).filter((e) => e.isProvidedByScan()))
            : this.collection.fields;
        }
        canProvideResolvedFields(e) {
          return e.subsetOf(this.getScanFields());
        }
        optimize() {
          return Q.estimate(1, 200 * Ow);
        }
        getOptimized() {
          return new e(this.collection);
        }
        *evaluate() {
          let e = this.collection,
            t = this.getOutputFields(),
            n = this.getScanFields(),
            r = yield e.data.scanItems(Bp()),
            i = Bp(),
            a = [];
          for (let t of r) {
            let r = Hp(i);
            (r && (yield r), a.push(kw.fromItem(e, t, n)));
          }
          return new Aw(t, a);
        }
      }),
      (qw = class e extends Mw {
        left;
        right;
        leftGroup;
        rightGroup;
        constructor(e, t) {
          (super(e.isSynchronous && t.isSynchronous),
            (this.left = e),
            (this.right = t),
            (this.leftGroup = e.getGroup()),
            (this.rightGroup = t.getGroup()));
        }
        getHash() {
          return J(`RelationalUnion`, this.leftGroup.id, this.rightGroup.id);
        }
        getOutputFields() {
          let e = new Z(),
            t = this.leftGroup.relational.outputFields,
            n = this.rightGroup.relational.outputFields;
          for (let r of t) n.has(r) && e.add(r);
          return e;
        }
        canProvideOrdering() {
          return !1;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getChildRequiredProps(e) {
          return new Ew(new Tw(), e.resolvedFields);
        }
        optimize(e, t) {
          let n = this.getChildRequiredProps(t),
            r = e.optimizeGroup(this.leftGroup, n),
            i = this.getChildRequiredProps(t),
            a = e.optimizeGroup(this.rightGroup, i);
          return Q.max(r, a);
        }
        getOptimized(t) {
          let n = this.getChildRequiredProps(t),
            r = this.leftGroup.getOptimized(n),
            i = this.getChildRequiredProps(t),
            a = this.rightGroup.getOptimized(i);
          return new e(r, a);
        }
        *evaluate(e) {
          let { left: t, right: n } = yield* Kp({
            left: this.left.evaluate(e),
            right: this.right.evaluate(e),
          });
          return t.union(n);
        }
      }),
      (Jw = class e extends Iw {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarAnd`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Kp({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: $p(n) && $p(r) };
        }
      }),
      (Yw = class extends Iw {
        definition;
        value;
        constructor(e, t) {
          let n = new Z(),
            r = new Z();
          (super(n, r, !0), (this.definition = e), (this.value = t));
        }
        getHash() {
          return J(`ScalarConstant`, this.definition, this.value);
        }
        optimize() {
          return new Q(0);
        }
        getOptimized() {
          return this;
        }
        *evaluate() {
          return this.value;
        }
      }),
      (Xw = { type: 0 }),
      (Zw = class e extends Iw {
        source;
        target;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.source = e), (this.target = t));
        }
        getHash() {
          return J(`ScalarContains`, this.source, this.target);
        }
        optimize(e) {
          let t = this.source.optimize(e),
            n = this.target.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.source.getOptimized(),
            n = this.target.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { source: n, target: r } = yield* Kp({
            source: this.source.evaluate(e, t),
            target: this.target.evaluate(e, t),
          });
          return { type: `boolean`, value: pw.contains(n, r, Xw) };
        }
      }),
      (Qw = { type: 0 }),
      ($w = class e extends Iw {
        source;
        target;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.source = e), (this.target = t));
        }
        getHash() {
          return J(`ScalarEndsWith`, this.source, this.target);
        }
        optimize(e) {
          let t = this.source.optimize(e),
            n = this.target.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.source.getOptimized(),
            n = this.target.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { source: n, target: r } = yield* Kp({
            source: this.source.evaluate(e, t),
            target: this.target.evaluate(e, t),
          });
          return { type: `boolean`, value: pw.endsWith(n, r, Qw) };
        }
      }),
      (eT = class e extends Iw {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarEquals`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Kp({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: pw.equal(n, r, Fw) };
        }
      }),
      (tT = class e extends Iw {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarGreaterThan`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Kp({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: pw.greaterThan(n, r, Fw) };
        }
      }),
      (nT = class e extends Iw {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarGreaterThanOrEqual`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Kp({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: pw.greaterThanOrEqual(n, r, Fw) };
        }
      }),
      (rT = { type: 0 }),
      (iT = class e extends Iw {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarIn`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Kp({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: pw.in(n, r, rT) };
        }
      }),
      (aT = class e extends Iw {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarLessThan`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Kp({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: pw.lessThan(n, r, Fw) };
        }
      }),
      (oT = class e extends Iw {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarLessThanOrEqual`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Kp({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: pw.lessThanOrEqual(n, r, Fw) };
        }
      }),
      (sT = class e extends Iw {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarNotEquals`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Kp({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: !pw.equal(n, r, Fw) };
        }
      }),
      (cT = class e extends Iw {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarOr`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Kp({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: $p(n) || $p(r) };
        }
      }),
      (lT = { type: 0 }),
      (uT = class e extends Iw {
        source;
        target;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.source = e), (this.target = t));
        }
        getHash() {
          return J(`ScalarStartsWith`, this.source, this.target);
        }
        optimize(e) {
          let t = this.source.optimize(e),
            n = this.target.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.source.getOptimized(),
            n = this.target.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { source: n, target: r } = yield* Kp({
            source: this.source.evaluate(e, t),
            target: this.target.evaluate(e, t),
          });
          return { type: `boolean`, value: pw.startsWith(n, r, lT) };
        }
      }),
      (dT = class {
        normalizer;
        memo;
        constructor(e) {
          ((this.normalizer = e), (this.memo = e.memo));
        }
        explore(e) {
          let t = e.getGroup();
          if (e instanceof Hw) {
            if (e.predicate instanceof Jw) {
              let n = new Gw(
                this.normalizer.newRelationalFilter(e.input, e.predicate.left),
                this.normalizer.newRelationalFilter(e.input, e.predicate.right)
              );
              this.memo.addRelational(n, t);
            }
            if (e.predicate instanceof cT) {
              let n = new qw(
                this.normalizer.newRelationalFilter(e.input, e.predicate.left),
                this.normalizer.newRelationalFilter(e.input, e.predicate.right)
              );
              this.memo.addRelational(n, t);
            }
          }
          if (e instanceof Kw)
            for (let n of e.collection.indexes) {
              if (n.constraint) continue;
              let e = new Uw(n, zm(n.lookupNodes.length));
              this.memo.addRelational(e, t);
            }
          if (e instanceof Hw) {
            for (let n of e.inputGroup.nodes)
              if (n instanceof Kw)
                for (let r of n.collection.indexes) {
                  if (
                    e.predicate instanceof eT &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof Yw &&
                    r.data.supportedLookupTypes.includes(`Equals`)
                  ) {
                    let n = zm(r.lookupNodes.length);
                    n[0] = { type: `Equals`, value: e.predicate.right.value };
                    let i = new Uw(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof iT &&
                    !r.constraint &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right.referencedFields.size === 0 &&
                    r.data.supportedLookupTypes.includes(`Equals`)
                  ) {
                    let n = new Ww(r, e.predicate.right);
                    this.memo.addRelational(n, t);
                  }
                  if (
                    e.predicate instanceof sT &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof Yw &&
                    r.data.supportedLookupTypes.includes(`NotEquals`)
                  ) {
                    let n = zm(r.lookupNodes.length);
                    n[0] = { type: `NotEquals`, value: e.predicate.right.value };
                    let i = new Uw(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof aT &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof Yw &&
                    r.data.supportedLookupTypes.includes(`LessThan`)
                  ) {
                    let n = zm(r.lookupNodes.length);
                    n[0] = { type: `LessThan`, value: e.predicate.right.value, inclusive: !1 };
                    let i = new Uw(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof oT &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof Yw &&
                    r.data.supportedLookupTypes.includes(`LessThan`)
                  ) {
                    let n = zm(r.lookupNodes.length);
                    n[0] = { type: `LessThan`, value: e.predicate.right.value, inclusive: !0 };
                    let i = new Uw(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof tT &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof Yw &&
                    r.data.supportedLookupTypes.includes(`GreaterThan`)
                  ) {
                    let n = zm(r.lookupNodes.length);
                    n[0] = { type: `GreaterThan`, value: e.predicate.right.value, inclusive: !1 };
                    let i = new Uw(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof nT &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof Yw &&
                    r.data.supportedLookupTypes.includes(`GreaterThan`)
                  ) {
                    let n = zm(r.lookupNodes.length);
                    n[0] = { type: `GreaterThan`, value: e.predicate.right.value, inclusive: !0 };
                    let i = new Uw(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof Zw &&
                    e.predicate.source === r.lookupNodes[0] &&
                    e.predicate.target instanceof Yw &&
                    r.data.supportedLookupTypes.includes(`Contains`)
                  ) {
                    let n = zm(r.lookupNodes.length);
                    n[0] = { type: `Contains`, value: e.predicate.target.value };
                    let i = new Uw(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof uT &&
                    e.predicate.source === r.lookupNodes[0] &&
                    e.predicate.target instanceof Yw &&
                    r.data.supportedLookupTypes.includes(`StartsWith`)
                  ) {
                    let n = zm(r.lookupNodes.length);
                    n[0] = { type: `StartsWith`, value: e.predicate.target.value };
                    let i = new Uw(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof $w &&
                    e.predicate.source === r.lookupNodes[0] &&
                    e.predicate.target instanceof Yw &&
                    r.data.supportedLookupTypes.includes(`EndsWith`)
                  ) {
                    let n = zm(r.lookupNodes.length);
                    n[0] = { type: `EndsWith`, value: e.predicate.target.value };
                    let i = new Uw(r, n);
                    this.memo.addRelational(i, t);
                  }
                }
          }
        }
      }),
      (fT = class {
        id;
        relational;
        nodes = [];
        winners = /* @__PURE__ */ new Map();
        constructor(e, t) {
          ((this.id = e), (this.relational = t));
        }
        addNode(e) {
          (this.nodes.push(e), e.setGroup(this));
        }
        getWinner(e) {
          let t = e.getHash(),
            n = this.winners.get(t);
          if (n) return n;
          let r = new pT();
          return (this.winners.set(t, r), r);
        }
        getOptimized(e) {
          let t = this.getWinner(e);
          V(t.node, `Group not optimized`);
          let n = t.node.getOptimized(e);
          return (n.setGroup(this), n);
        }
      }),
      (pT = class {
        node;
        cost = new Q(1 / 0);
        nodes = [];
        update(e, t) {
          (this.nodes.push(e), Q.compare(t, this.cost) < 0 && ((this.node = e), (this.cost = t)));
        }
      }),
      (mT = class {
        outputFields;
        constructor(e) {
          this.outputFields = e;
        }
        isCompatible(e) {
          return this.outputFields.equals(e.outputFields);
        }
      }),
      (hT = class {
        nodes = /* @__PURE__ */ new Map();
        groups = [];
        addGroup(e) {
          let t = new fT(Bm(this.groups.length), e);
          return (this.groups.push(t), t);
        }
        addRelational(e, t) {
          let n = e.getHash(),
            r = this.nodes.get(n);
          if (r) return r;
          this.nodes.set(n, e);
          let i = new mT(e.getOutputFields());
          return (
            (t ??= this.addGroup(i)),
            t.addNode(e),
            V(i.isCompatible(t.relational), `Group has inconsistent relational props`),
            e
          );
        }
        addScalar(e) {
          let t = e.getHash();
          return this.nodes.get(t) || (this.nodes.set(t, e), e);
        }
      }),
      (gT = class e extends Mw {
        left;
        right;
        constraint;
        leftGroup;
        rightGroup;
        constructor(e, t, n) {
          (super(e.isSynchronous && t.isSynchronous && n.isSynchronous),
            (this.left = e),
            (this.right = t),
            (this.constraint = n),
            (this.leftGroup = e.getGroup()),
            (this.rightGroup = t.getGroup()));
        }
        getHash() {
          return J(`RelationalLeftJoin`, this.leftGroup.id, this.rightGroup.id, this.constraint);
        }
        getOutputFields() {
          let e = new Z();
          return (
            e.merge(this.leftGroup.relational.outputFields),
            e.merge(this.rightGroup.relational.outputFields),
            e
          );
        }
        canProvideOrdering() {
          return !1;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getChildRequiredProps(e, t) {
          let n = new Z(),
            r = e.relational.outputFields;
          for (let e of t.resolvedFields) r.has(e) && n.add(e);
          for (let e of this.constraint.referencedFields) r.has(e) && n.add(e);
          return new Ew(new Tw(), n);
        }
        optimize(e, t) {
          let n = this.getChildRequiredProps(this.leftGroup, t),
            r = e.optimizeGroup(this.leftGroup, n),
            i = this.getChildRequiredProps(this.rightGroup, t),
            a = e.optimizeGroup(this.rightGroup, i),
            o = this.constraint.optimize(e);
          return Q.max(Q.max(r, a), o);
        }
        getOptimized(t) {
          let n = this.getChildRequiredProps(this.leftGroup, t),
            r = this.leftGroup.getOptimized(n),
            i = this.getChildRequiredProps(this.rightGroup, t),
            a = this.rightGroup.getOptimized(i),
            o = this.constraint.getOptimized();
          return new e(r, a, o);
        }
        *evaluateScalarEquals(e, t, n, r, i) {
          let a = /* @__PURE__ */ new Map();
          for (let e of t.tuples) {
            let t = yield* r.evaluate(i, e),
              n = JSON.stringify(t?.value ?? null),
              o = a.get(n) ?? [];
            (o.push(e), a.set(n, o));
          }
          let o = new Aw(this.getOutputFields());
          for (let t of e.tuples) {
            let e = yield* n.evaluate(i, t),
              r = JSON.stringify(e?.value ?? null),
              s = a.get(r) ?? [];
            if (s.length === 0) o.push(t);
            else
              for (let e of s) {
                let n = new kw();
                (n.merge(t), n.merge(e), o.push(n));
              }
          }
          return o;
        }
        *evaluate(e) {
          let { left: t, right: n } = yield* Kp({
            left: this.left.evaluate(e),
            right: this.right.evaluate(e),
          });
          if (this.constraint instanceof eT) {
            if (
              this.constraint.left.referencedFields.subsetOf(
                this.leftGroup.relational.outputFields
              ) &&
              this.constraint.right.referencedFields.subsetOf(
                this.rightGroup.relational.outputFields
              )
            )
              return yield* this.evaluateScalarEquals(
                t,
                n,
                this.constraint.left,
                this.constraint.right,
                e
              );
            if (
              this.constraint.right.referencedFields.subsetOf(
                this.leftGroup.relational.outputFields
              ) &&
              this.constraint.left.referencedFields.subsetOf(
                this.rightGroup.relational.outputFields
              )
            )
              return yield* this.evaluateScalarEquals(
                t,
                n,
                this.constraint.right,
                this.constraint.left,
                e
              );
          }
          let r = new Aw(this.getOutputFields());
          for (let i of t.tuples) {
            let t = !1;
            for (let a of n.tuples) {
              let n = new kw();
              (n.merge(i),
                n.merge(a),
                $p(yield* this.constraint.evaluate(e, n)) && (r.push(n), (t = !0)));
            }
            t || r.push(i);
          }
          return r;
        }
      }),
      (_T = class e extends Mw {
        input;
        limit;
        ordering;
        inputGroup;
        constructor(e, t, n) {
          (super(e.isSynchronous && t.isSynchronous),
            (this.input = e),
            (this.limit = t),
            (this.ordering = n),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return J(`RelationalLimit`, this.inputGroup.id, this.limit);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering(e) {
          return e.equals(this.ordering);
        }
        canProvideResolvedFields(e) {
          return Array.from(e).every((e) => e.isProvidedByScan());
        }
        getInputRequiredProps(e) {
          let t = new Z(e.resolvedFields);
          return (t.merge(this.limit.referencedFields), new Ew(this.ordering, t));
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n),
            i = this.limit.optimize(e);
          return new Q(0).add(Q.max(r, i));
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n),
            i = this.limit.getOptimized();
          return new e(r, i, this.ordering);
        }
        *evaluate(e) {
          let { input: t, limit: n } = yield* Kp({
              input: this.input.evaluate(e),
              limit: this.limit.evaluate(e, void 0),
            }),
            r = fm(n) ?? 1 / 0;
          return r === 1 / 0 ? t : t.slice(0, r);
        }
      }),
      (vT = class e extends Mw {
        input;
        offset;
        ordering;
        inputGroup;
        constructor(e, t, n) {
          (super(e.isSynchronous && t.isSynchronous),
            (this.input = e),
            (this.offset = t),
            (this.ordering = n),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return J(`RelationalOffset`, this.inputGroup.id, this.offset);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering(e) {
          return e.equals(this.ordering);
        }
        canProvideResolvedFields() {
          return !0;
        }
        getInputRequiredProps(e) {
          let t = new Z(e.resolvedFields);
          return (t.merge(this.offset.referencedFields), new Ew(this.ordering, t));
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n),
            i = this.offset.optimize(e);
          return new Q(0).add(Q.max(r, i));
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n),
            i = this.offset.getOptimized();
          return new e(r, i, this.ordering);
        }
        *evaluate(e) {
          let { input: t, offset: n } = yield* Kp({
              input: this.input.evaluate(e),
              offset: this.offset.evaluate(e, void 0),
            }),
            r = fm(n) ?? 0;
          return r === 0 ? t : t.slice(r);
        }
      }),
      (yT = class e extends Iw {
        input;
        namedFields;
        ordering;
        referencedFields;
        referencedOuterFields;
        inputGroup;
        definition;
        constructor(e, t, n, r, i) {
          (super(r, i, e.isSynchronous),
            (this.input = e),
            (this.namedFields = t),
            (this.ordering = n),
            (this.referencedFields = r),
            (this.referencedOuterFields = i),
            (this.inputGroup = e.getGroup()));
          let a = {},
            o = Object.entries(t);
          for (let [e, t] of o) a[e] = t.definition;
          this.definition = {
            type: `array`,
            isNullable: !1,
            definition: { type: `object`, isNullable: !1, definitions: a },
          };
        }
        getHash() {
          let e = {},
            t = Object.entries(this.namedFields);
          for (let [n, r] of t) e[n] = r.id;
          return J(
            `ScalarArray`,
            this.inputGroup.id,
            e,
            this.ordering,
            this.referencedFields,
            this.referencedOuterFields
          );
        }
        getInputRequiredProps() {
          let e = new Z(),
            t = Object.values(this.namedFields);
          for (let n of t) Ge(n.collection) || e.add(n);
          return new Ew(this.ordering, e);
        }
        optimize(e) {
          let t = this.getInputRequiredProps(),
            n = e.optimizeGroup(this.inputGroup, t);
          return new Q(0).add(n);
        }
        getOptimized() {
          let t = this.getInputRequiredProps(),
            n = this.inputGroup.getOptimized(t);
          return new e(
            n,
            this.namedFields,
            this.ordering,
            this.referencedFields,
            this.referencedOuterFields
          );
        }
        *evaluate(e, t) {
          let n = new kw();
          (e && n.merge(e), t && n.merge(t));
          let r = yield* this.input.evaluate(n),
            i = Object.entries(this.namedFields);
          return {
            type: `array`,
            value: r.tuples.map((e) => {
              let t = {};
              for (let [n, r] of i) t[n] = e.getValue(r);
              return { type: `object`, value: t };
            }),
          };
        }
      }),
      (bT = class e extends Iw {
        input;
        definition;
        constructor(e, t) {
          (super(e.referencedFields, e.referencedOuterFields, e.isSynchronous),
            (this.input = e),
            (this.definition = t),
            V(t.isNullable, `Unsupported non-nullable cast`));
        }
        getHash() {
          return J(`ScalarCast`, this.input, this.definition);
        }
        optimize(e) {
          return this.input.optimize(e);
        }
        getOptimized() {
          let t = this.input.getOptimized();
          return new e(t, this.definition);
        }
        *evaluate(e, t) {
          let n = yield* this.input.evaluate(e, t);
          return pw.cast(n, this.definition);
        }
      }),
      (xT = class e extends Iw {
        input;
        field;
        ordering;
        referencedFields;
        referencedOuterFields;
        inputGroup;
        definition;
        constructor(e, t, n, r, i) {
          (super(r, i, e.isSynchronous),
            (this.input = e),
            (this.field = t),
            (this.ordering = n),
            (this.referencedFields = r),
            (this.referencedOuterFields = i),
            (this.inputGroup = e.getGroup()),
            (this.definition = { type: `array`, isNullable: !1, definition: t.definition }));
        }
        getHash() {
          return J(
            `ScalarFlatArray`,
            this.inputGroup.id,
            this.field.id,
            this.ordering,
            this.referencedFields,
            this.referencedOuterFields
          );
        }
        getInputRequiredProps() {
          let e = new Z();
          return (Ge(this.field.collection) || e.add(this.field), new Ew(this.ordering, e));
        }
        optimize(e) {
          let t = this.getInputRequiredProps(),
            n = e.optimizeGroup(this.inputGroup, t);
          return new Q(0).add(n);
        }
        getOptimized() {
          let t = this.getInputRequiredProps(),
            n = this.inputGroup.getOptimized(t);
          return new e(
            n,
            this.field,
            this.ordering,
            this.referencedFields,
            this.referencedOuterFields
          );
        }
        *evaluate(e, t) {
          let n = new kw();
          return (
            e && n.merge(e),
            t && n.merge(t),
            {
              type: `array`,
              value: (yield* this.input.evaluate(n)).tuples.map((e) => e.getValue(this.field)),
            }
          );
        }
      }),
      (ST = { type: 1 }),
      (CT = class e extends Iw {
        source;
        target;
        definition = { type: `number`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.source = e), (this.target = t));
        }
        getHash() {
          return J(`ScalarIndexOf`, this.source, this.target);
        }
        optimize(e) {
          let t = this.source.optimize(e),
            n = this.target.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.source.getOptimized(),
            n = this.target.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { source: n, target: r } = yield* Kp({
            source: this.source.evaluate(e, t),
            target: this.target.evaluate(e, t),
          });
          return { type: `number`, value: pw.indexOf(n, r, ST) };
        }
      }),
      (wT = class extends Error {}),
      (TT = class e extends Iw {
        left;
        right;
        definition = {
          type: `array`,
          definition: { type: `string`, isNullable: !1 },
          isNullable: !1,
        };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarIntersection`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Kp({
              left: this.left.evaluate(e, t),
              right: this.right.evaluate(e, t),
            }),
            i = Hm(n),
            a = Hm(r),
            o = [],
            s = i.size < a.size ? i : a,
            c = s === i ? a : i;
          for (let e of s) c.has(e) && o.push({ type: `string`, value: e });
          return { type: `array`, value: o };
        }
      }),
      (ET = class e extends Iw {
        input;
        definition = { type: `number`, isNullable: !1 };
        constructor(e) {
          (super(e.referencedFields, e.referencedOuterFields, e.isSynchronous), (this.input = e));
        }
        getHash() {
          return J(`ScalarLength`, this.input);
        }
        optimize(e) {
          return this.input.optimize(e);
        }
        getOptimized() {
          let t = this.input.getOptimized();
          return new e(t);
        }
        *evaluate(e, t) {
          let n = yield* this.input.evaluate(e, t);
          return { type: `number`, value: pw.length(n) };
        }
      }),
      (DT = class e extends Iw {
        input;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e) {
          (super(e.referencedFields, e.referencedOuterFields, e.isSynchronous), (this.input = e));
        }
        getHash() {
          return J(`ScalarNot`, this.input);
        }
        optimize(e) {
          return this.input.optimize(e);
        }
        getOptimized() {
          let t = this.input.getOptimized();
          return new e(t);
        }
        *evaluate(e, t) {
          return { type: `boolean`, value: !$p(yield* this.input.evaluate(e, t)) };
        }
      }),
      (OT = { type: 0 }),
      (kT = class e extends Iw {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarNotIn`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Kp({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: !pw.in(n, r, OT) };
        }
      }),
      (AT = class extends Iw {
        field;
        isOuterField;
        definition;
        constructor(e, t) {
          V(e.name !== vw, `Invalid field name`);
          let n = new Z(),
            r = new Z();
          (t ? r.add(e) : n.add(e),
            super(n, r, !0),
            (this.field = e),
            (this.isOuterField = t),
            (this.definition = e.definition));
        }
        getHash() {
          return J(`ScalarVariable`, this.field.id, this.isOuterField);
        }
        optimize() {
          return new Q(0);
        }
        getOptimized() {
          return this;
        }
        *evaluate(e, t) {
          return this.isOuterField
            ? (V(e, `Context must exist`), e.getValue(this.field))
            : (V(t, `Tuple must exist`), t.getValue(this.field));
        }
      }),
      (jT = class {
        memo;
        constructor(e) {
          this.memo = e;
        }
        finishRelational(e) {
          return this.memo.addRelational(e);
        }
        newRelationalScan(e) {
          let t = new Kw(e);
          return this.finishRelational(t);
        }
        newRelationalIndexLookup(e, t) {
          let n = new Uw(e, t);
          return this.finishRelational(n);
        }
        newRelationalLeftJoin(e, t, n) {
          let r = new gT(e, t, n);
          return this.finishRelational(r);
        }
        newRelationalRightJoin(e, t, n) {
          return this.newRelationalLeftJoin(t, e, n);
        }
        newRelationalFilter(e, t) {
          if (t instanceof Yw && t.value?.type === `boolean` && t.value.value === !0) return e;
          if (e instanceof gT && t.referencedFields.subsetOf(e.leftGroup.relational.outputFields)) {
            let n = this.newRelationalFilter(e.left, t);
            return this.newRelationalLeftJoin(n, e.right, e.constraint);
          }
          let n = new Hw(e, t);
          return this.finishRelational(n);
        }
        newRelationalProject(e, t, n) {
          let r = new Pw(e, t, n);
          return this.finishRelational(r);
        }
        newRelationalLimit(e, t, n) {
          if (
            e instanceof Pw &&
            t.referencedFields.subsetOf(e.inputGroup.relational.outputFields) &&
            n.providedByFields(e.inputGroup.relational.outputFields)
          ) {
            let r = this.newRelationalLimit(e.input, t, n);
            return this.newRelationalProject(r, e.projections, e.passthrough);
          }
          let r = new _T(e, t, n);
          return this.finishRelational(r);
        }
        newRelationalOffset(e, t, n) {
          let r = new vT(e, t, n);
          return this.finishRelational(r);
        }
        finishScalar(e) {
          if (
            !(e instanceof Yw) &&
            e.isSynchronous &&
            e.referencedFields.size === 0 &&
            e.referencedOuterFields.size === 0
          ) {
            let t = e.evaluateSync();
            return this.newScalarConstant(e.definition, t);
          }
          return this.memo.addScalar(e);
        }
        removeUnknown(e, t) {
          if (e.definition.type !== `unknown` || t.type === `unknown`) return e;
          let n = { ...t, isNullable: !0 };
          return this.newScalarCast(e, n);
        }
        newScalarVariable(e, t) {
          let n = new AT(e, t);
          return this.finishScalar(n);
        }
        newScalarConstant(e, t) {
          let n = new Yw(e, t);
          return this.finishScalar(n);
        }
        newScalarNot(e) {
          if (e instanceof DT)
            return e.input.definition.type === `boolean`
              ? e.input
              : this.newScalarCast(e.input, { type: `boolean`, isNullable: !0 });
          if (e instanceof eT) return this.newScalarNotEquals(e.left, e.right);
          if (e instanceof sT) return this.newScalarEquals(e.left, e.right);
          if (e instanceof aT) return this.newScalarGreaterThanOrEqual(e.left, e.right);
          if (e instanceof oT) return this.newScalarGreaterThan(e.left, e.right);
          if (e instanceof tT) return this.newScalarLessThanOrEqual(e.left, e.right);
          if (e instanceof nT) return this.newScalarLessThan(e.left, e.right);
          if (e instanceof Jw) {
            let t = this.newScalarNot(e.left),
              n = this.newScalarNot(e.right);
            return this.newScalarOr(t, n);
          }
          if (e instanceof cT) {
            let t = this.newScalarNot(e.left),
              n = this.newScalarNot(e.right);
            return this.newScalarAnd(t, n);
          }
          let t = new DT(e);
          return this.finishScalar(t);
        }
        newScalarAnd(e, t) {
          if (t instanceof Yw && t.value?.type === `boolean` && t.value.value === !0) return e;
          if (
            (e instanceof Yw && e.value?.type === `boolean` && e.value.value === !0) ||
            (t instanceof Yw && t.value?.type === `boolean` && t.value.value === !1)
          )
            return t;
          if (e instanceof Yw && e.value?.type === `boolean` && e.value.value === !1) return e;
          let n = new Jw(e, t);
          return this.finishScalar(n);
        }
        newScalarOr(e, t) {
          if (t instanceof Yw && t.value?.type === `boolean` && t.value.value === !0) return t;
          if (
            (e instanceof Yw && e.value?.type === `boolean` && e.value.value === !0) ||
            (t instanceof Yw && t.value?.type === `boolean` && t.value.value === !1)
          )
            return e;
          if (e instanceof Yw && e.value?.type === `boolean` && e.value.value === !1) return t;
          let n = new cT(e, t);
          return this.finishScalar(n);
        }
        newScalarEquals(e, t) {
          let n = e instanceof AT;
          if (t instanceof AT && !n) return this.newScalarEquals(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new eT(e, t);
          return this.finishScalar(r);
        }
        newScalarNotEquals(e, t) {
          let n = e instanceof AT;
          if (t instanceof AT && !n) return this.newScalarNotEquals(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new sT(e, t);
          return this.finishScalar(r);
        }
        newScalarLessThan(e, t) {
          let n = e instanceof AT;
          if (t instanceof AT && !n) return this.newScalarGreaterThan(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new aT(e, t);
          return this.finishScalar(r);
        }
        newScalarLessThanOrEqual(e, t) {
          let n = e instanceof AT;
          if (t instanceof AT && !n) return this.newScalarGreaterThanOrEqual(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new oT(e, t);
          return this.finishScalar(r);
        }
        newScalarGreaterThan(e, t) {
          let n = e instanceof AT;
          if (t instanceof AT && !n) return this.newScalarLessThan(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new tT(e, t);
          return this.finishScalar(r);
        }
        newScalarGreaterThanOrEqual(e, t) {
          let n = e instanceof AT;
          if (t instanceof AT && !n) return this.newScalarLessThanOrEqual(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new nT(e, t);
          return this.finishScalar(r);
        }
        newScalarIn(e, t) {
          t.definition.type === `array` && (e = this.removeUnknown(e, t.definition.definition));
          let n = { type: `array`, isNullable: !0, definition: e.definition };
          t = this.removeUnknown(t, n);
          let r = new iT(e, t);
          return this.finishScalar(r);
        }
        newScalarNotIn(e, t) {
          t.definition.type === `array` && (e = this.removeUnknown(e, t.definition.definition));
          let n = { type: `array`, isNullable: !0, definition: e.definition };
          t = this.removeUnknown(t, n);
          let r = new kT(e, t);
          return this.finishScalar(r);
        }
        newScalarCase(e, t, n) {
          if (e) {
            let n = [];
            for (let { when: r, then: i } of t) {
              let t = new Rw(this.removeUnknown(r, e.definition), i);
              n.push(t);
            }
            t = n;
          }
          let r = new zw(e, t, n);
          return this.finishScalar(r);
        }
        newScalarContains(e, t) {
          let n = new Zw(e, t);
          return this.finishScalar(n);
        }
        newScalarStartsWith(e, t) {
          let n = new uT(e, t);
          return this.finishScalar(n);
        }
        newScalarEndsWith(e, t) {
          let n = new $w(e, t);
          return this.finishScalar(n);
        }
        newScalarLength(e) {
          let t = new ET(e);
          return this.finishScalar(t);
        }
        newScalarIndexOf(e, t) {
          let n = new CT(e, t);
          return this.finishScalar(n);
        }
        newScalarArray(e, t, n, r, i) {
          let a = new yT(e, t, n, r, i);
          return this.finishScalar(a);
        }
        newScalarFlatArray(e, t, n, r, i) {
          let a = new xT(e, t, n, r, i);
          return this.finishScalar(a);
        }
        newScalarIntersection(e, t) {
          let n = new TT(e, t);
          return this.finishScalar(n);
        }
        newScalarCast(e, t) {
          if (e.definition.type === t.type) return e;
          let n = new bT(e, t);
          return this.finishScalar(n);
        }
      }),
      (MT = class extends Mw {}),
      (NT = class e extends MT {
        input;
        fields;
        resolver;
        inputGroup;
        constructor(e, t, n) {
          (super(!1),
            (this.input = e),
            (this.fields = t),
            (this.resolver = n),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return J(`EnforcerResolve`, this.inputGroup.id, this.fields);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering() {
          return !0;
        }
        canProvideResolvedFields(e) {
          return e.subsetOf(this.fields);
        }
        getInputRequiredProps(e) {
          let t = new Z();
          return new Ew(e.ordering, t);
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n);
          return Q.estimate(0, 100 * Ow).add(r);
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n);
          return new e(r, this.fields, this.resolver);
        }
        *evaluate(e) {
          let t = yield* this.input.evaluate(e);
          V(this.fields.subsetOf(t.fields), `Fields can't be resolved`);
          let n = /* @__PURE__ */ new Map();
          for (let e of this.fields) {
            V(e.collection, `Collection required to resolve field`);
            let t = n.get(e.collection);
            (t || ((t = new Z()), n.set(e.collection, t)), t.add(e));
          }
          for (let e of t.tuples) for (let t of this.fields) Um(e.getValue(t), this.resolver);
          let r = yield Promise.all(
            Array.from(n).map(async ([e, n]) => {
              let r = [];
              for (let n of t.tuples) {
                let t = n.getPointer(e);
                t && r.push(t);
              }
              let i = await e.data.resolveItems(r, this.resolver.priority);
              return (
                V(i.length === r.length, `Invalid number of items`),
                { collection: e, fields: n, items: i, nextItemIndex: 0 }
              );
            })
          );
          return t.map(t.fields, (e) => {
            let t = new kw();
            t.merge(e);
            for (let n of r) {
              let { collection: r, fields: i, items: a } = n,
                o = e.getPointer(r);
              if (!o) continue;
              let s = a[n.nextItemIndex++];
              (V(s, `Item not found`), V(s.pointer === o, `Pointer mismatch`));
              for (let e of i) {
                let n = e.getValue(s);
                t.addValue(e, n);
              }
            }
            return t;
          });
        }
      }),
      (PT = { type: 0 }),
      (FT = class e extends MT {
        input;
        ordering;
        inputGroup;
        constructor(e, t) {
          (super(e.isSynchronous),
            (this.input = e),
            (this.ordering = t),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return J(`EnforcerSort`, this.inputGroup.id, this.ordering);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering(e) {
          return e.equals(this.ordering);
        }
        canProvideResolvedFields() {
          return !0;
        }
        getInputRequiredProps(e) {
          let t = new Z(e.resolvedFields);
          for (let { field: e } of this.ordering.fields)
            e.name !== `index` && (Ge(e.collection) || t.add(e));
          return new Ew(new Tw(), t);
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n);
          return new Q(0).add(r);
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n);
          return new e(r, this.ordering);
        }
        *evaluate(e) {
          return (yield* this.input.evaluate(e)).sort((e, t) => {
            for (let { field: n, direction: r } of this.ordering.fields) {
              let i = r === `asc`;
              if (n.name === `index`) {
                let r = n.collection;
                V(r, `Collection required for sorting`);
                let a = e.getPointer(r);
                V(a, `Pointer required for sorting`);
                let o = { pointer: a, data: {} },
                  s = t.getPointer(r);
                V(s, `Pointer required for sorting`);
                let c = { pointer: s, data: {} },
                  l = r.data.compareItems(o, c);
                return i ? l : -l;
              }
              let a = e.getValue(n),
                o = t.getValue(n);
              if (!pw.equal(a, o, PT)) {
                if (Ke(a) || pw.lessThan(a, o, PT)) return i ? -1 : 1;
                if (Ke(o) || pw.greaterThan(a, o, PT)) return i ? 1 : -1;
                throw Error(`Invalid comparison`);
              }
            }
            return 0;
          });
        }
      }),
      (IT = class {
        query;
        locale;
        resolver;
        memo = new hT();
        normalizer = new jT(this.memo);
        explorer = new dT(this.normalizer);
        constructor(e, t, n) {
          ((this.query = e), (this.locale = t), (this.resolver = n));
        }
        optimize(e) {
          let t = new Bw(this.normalizer, this.query, this.locale).build(),
            n = Hp(e);
          return n ? n.then(() => this.optimizeBuiltQuery(t)) : this.optimizeBuiltQuery(t);
        }
        optimizeBuiltQuery(e) {
          let t = e.takeNode().getGroup(),
            n = e.getRequiredProps();
          return (this.optimizeGroup(t, n), [t.getOptimized(n), e.getNamedFields()]);
        }
        optimizeGroup(e, t) {
          let n = e.getWinner(t);
          if (n.node) return n.cost;
          let r = e.nodes[0];
          (V(r, `Normalized node not found`), this.createEnforcer(n, r, t));
          for (let r of e.nodes) {
            if (t.canProvide(r)) {
              let e = r.optimize(this, t);
              n.update(r, e);
            }
            t.isMinimal && this.explorer.explore(r);
          }
          return n.cost;
        }
        createEnforcer(e, t, n) {
          if (n.resolvedFields.size > 0) {
            let r = new NT(t, n.resolvedFields, this.resolver),
              i = r.optimize(this, n);
            e.update(r, i);
          }
          if (n.ordering.length > 0) {
            let r = new FT(t, n.ordering),
              i = r.optimize(this, n);
            e.update(r, i);
          }
        }
      }),
      (LT = /* @__PURE__ */ Sp(`query-engine`)),
      (RT = class {
        options;
        constructor(e) {
          this.options = e;
        }
        async evalQuery(e, t, n, r, i) {
          let a = !this.options?.localOnly && void 0;
          if (a) {
            let o = await a;
            if (o) {
              let a = await this.resolveSerializableQueryResult(o.rows, o.query ?? e, t, r, i);
              return n ? [a, o.rows] : a;
            }
          }
          LT.enabled && LT.debug(`Query:\n${nh(e)}`);
          let o = new _w(e, t, r),
            s = new IT(e, t, o),
            c = Hp(o.priority);
          c && (await c);
          let l = s.optimize(r),
            [u, d] = Ze(l) ? await l : l,
            f = Hp(r);
          f && (await f);
          let p = await u.evaluateAsync(r),
            m = Object.entries(d),
            h = [],
            g = [];
          for (let e of p.tuples) {
            let t = Hp(r);
            t && (await t);
            let i = {},
              a = {};
            for (let [t, r] of m) {
              let s = e.getValue(r);
              ((i[t] = o.resolveValue(s)), n && (a[t] = s));
            }
            (n && h.push(a), g.push(Kp(i, r)));
          }
          let _ = Gp(qp(g, r), r);
          return n ? [Ze(_) ? await _ : _, h] : _;
        }
        async serializeableQuery(e, t, n) {
          return this.evalQuery(e, t, !0, n);
        }
        async query(e, t, n, r) {
          return this.evalQuery(e, t, !1, n, r);
        }
        resolveSerializableQueryResult(e, t, n, r, i) {
          let a = new _w(t, n, r);
          return Gp(
            qp(
              e.map(function* (e) {
                let t = i?.get(e);
                if (t) return t;
                let n = {},
                  r;
                for (r in e) {
                  let t = e[r];
                  n[r] = a.resolveValue(t);
                }
                let o = yield* Kp(n);
                return (i?.set(e, o), o);
              })
            ),
            void 0,
            !1
          );
        }
      }),
      (zT = /* @__PURE__ */ new dw(/* @__PURE__ */ new RT())),
      (BT = `style[data-framer-breakpoint-css]`),
      (VT = /* @__PURE__ */ new Map()),
      (HT = `page`),
      (UT = /* @__PURE__ */ Symbol(`cycle`)),
      (KT = /* @__PURE__ */ new WeakMap()),
      (qT = /* @__PURE__ */ (() => {
        let e = A(void 0);
        return ((e.displayName = `TickerContext`), e);
      })()),
      (JT = /* @__PURE__ */ new Set([
        `visibleVariantId`,
        `obscuredVariantId`,
        `threshold`,
        `animateOnce`,
        `variantAppearEffectEnabled`,
        `targets`,
        `exitTarget`,
        `scrollDirection`,
      ])),
      (YT = { inputRange: [], outputRange: [] }),
      (XT = (e) =>
        p.forwardRef((t, n) => {
          if (U.current() === U.canvas) return /* @__PURE__ */ O(e, { ...t, ref: n });
          let [r, i] = xl(t, JT),
            {
              visibleVariantId: a,
              obscuredVariantId: o,
              animateOnce: s,
              threshold: c,
              variantAppearEffectEnabled: l,
              targets: u,
              exitTarget: d,
              scrollDirection: f,
            } = r,
            [m, h] = p.useState(o),
            g = p.useRef(!1),
            _ = sc(n);
          dc(
            _,
            (e) => {
              r.targets ||
                r.scrollDirection ||
                (s && g.current === !0) ||
                (g.current !== e &&
                  ((g.current = e),
                  p.startTransition(() => {
                    h(e ? a : o);
                  })));
            },
            { enabled: l, animateOnce: s, threshold: { y: c } }
          );
          let v = vn(),
            y = p.useRef(v);
          return (
            p.useEffect(() => {
              if (f || !u) return;
              y.current !== v && ((y.current = v), p.startTransition(() => h(o)));
              let e = {},
                t;
              return se((n, { y: r }) => {
                if (!u[0] || (u[0].ref && !u[0].ref.current)) return;
                let { inputRange: i, outputRange: a } = qh(u, (c ?? 0) * r.containerLength, d);
                if (i.length === 0 || i.length !== a.length) return;
                let o = Math.floor(De(r.current, i, a));
                if (s && e[o]) return;
                e[o] = !0;
                let l = u[o]?.target ?? void 0;
                l !== t &&
                  ((t = l),
                  p.startTransition(() => {
                    h(l);
                  }));
              });
            }, [v, s, c, u, t.variant, f, d]),
            ql(f, (e) => p.startTransition(() => h(e)), { enabled: l, repeat: !s }),
            yn(() => {
              if (!l) return;
              let e = !r.targets && !r.scrollDirection ? r.obscuredVariantId : void 0;
              p.startTransition(() => h(e));
            }),
            !(`variantAppearEffectEnabled` in r) || l === !0
              ? /* @__PURE__ */ O(e, { ...i, variant: m ?? t.variant, ref: _ })
              : /* @__PURE__ */ O(e, { ...i })
          );
        })),
      (ZT = (e) => e.target.value),
      (QT = {
        "data-1p-ignore": !0,
        "data-lpignore": !0,
        "data-form-type": `other`,
        autocomplete: `off`,
      }),
      ($T = /* @__PURE__ */ k(function (e, t) {
        let {
            "aria-label": n,
            "aria-labelledby": r,
            "aria-describedby": i,
            autoFocus: a,
            className: o,
            inputName: c,
            max: l,
            min: u,
            placeholder: d,
            required: f,
            step: p,
            style: m,
            type: h,
            maxLength: g,
            value: _,
            defaultValue: v,
            autofillEnabled: y,
            onChange: b,
            onBlur: x,
            onInvalid: S,
            onFocus: C,
            onValid: T,
            onClear: D,
            ...k
          } = e,
          ee = Yh(_ ?? v, h) ?? ``,
          [A, te, j] = Jh(ee, !0, b),
          ne = Ji(ee),
          re = w(() => {
            (te(``), D && s(() => D()));
          }, [D, te]),
          ie = ft({ controlRef: ne, onValid: T, onInvalid: S, onChange: j, onBlur: x, onFocus: C }),
          ae = w(
            (e) => {
              e.target === e.currentTarget && ne.current?.focus();
            },
            [ne]
          );
        if (h === `hidden`)
          return /* @__PURE__ */ O(N.input, { type: `hidden`, name: c, defaultValue: v });
        let M = y === !1 ? QT : void 0,
          oe = !!A,
          se = !!D && oe,
          ce = bl($, Nt, o, h === `text` && eE, h === `textarea` && tE);
        return /* @__PURE__ */ E(N.div, {
          ref: t,
          onClick: ae,
          style: m,
          className: ce,
          ...k,
          children: [
            h === `textarea`
              ? /* @__PURE__ */ O(N.textarea, {
                  ref: ne,
                  ...M,
                  ...ie,
                  "aria-label": n,
                  "aria-labelledby": r,
                  "aria-describedby": i,
                  required: f,
                  autoFocus: a,
                  name: c,
                  placeholder: d,
                  className: Mt,
                  value: A,
                  maxLength: g,
                })
              : /* @__PURE__ */ O(N.input, {
                  ref: ne,
                  ...M,
                  ...ie,
                  "aria-label": n,
                  "aria-labelledby": r,
                  "aria-describedby": i,
                  type: h,
                  required: f,
                  autoFocus: a,
                  name: c,
                  placeholder: d,
                  className: bl(Mt, !oe && `framer-form-input-empty`),
                  value: A,
                  min: u,
                  max: l,
                  step: p,
                  maxLength: g,
                }),
            se &&
              /* @__PURE__ */ O(`button`, {
                type: `button`,
                className: nE,
                onClick: re,
                "aria-label": `Clear`,
                children: /* @__PURE__ */ O(Xh, {}),
              }),
          ],
        });
      })),
      ($ = `framer-form-text-input`),
      (eE = `framer-form-text-input-type`),
      (tE = `framer-form-textarea-input-type`),
      (nE = `framer-form-text-input-clear`),
      (rE = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14"><path d="m1.5 8 7-7M9 5.5l-3 3" stroke="%23999" stroke-width="1.5" stroke-linecap="round"></path></svg>`),
      (iE = `<svg xmlns="http://www.w3.org/2000/svg" transform="scale(-1, 1)" width="14" height="14"><path d="m1.5 8 7-7M9 5.5l-3 3" stroke="%23999" stroke-width="1.5" stroke-linecap="round"></path></svg>`),
      (aE = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path fill="rgb(153, 153, 153)" d="M3 5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2H3Z" opacity=".3"/><path fill="transparent" stroke="rgb(153, 153, 153)" stroke-width="1.5" d="M3.25 5.25a2 2 0 0 1 2-2h5.5a2 2 0 0 1 2 2v5.5a2 2 0 0 1-2 2h-5.5a2 2 0 0 1-2-2ZM3 6.75h9.5"/></svg>`),
      (oE = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path fill="transparent" stroke="rgb(153, 153, 153)" stroke-width="1.5" d="M2.5 8a5.5 5.5 0 1 1 11 0 5.5 5.5 0 1 1-11 0Z"/><path fill="transparent" stroke="rgb(153, 153, 153)" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7.75 8.25v-3m0 3h2"/></svg>`),
      (sE = /* @__PURE__ */ ab(
        $T,
        [
          ...It,
          ...zt,
          ...Lt,
          G(`.${Nt}`, {
            boxShadow: G.variable(`--framer-input-box-shadow`),
            borderTopLeftRadius: G.variable(`--framer-input-border-radius-top-left`),
            borderTopRightRadius: G.variable(`--framer-input-border-radius-top-right`),
            borderBottomRightRadius: G.variable(`--framer-input-border-radius-bottom-right`),
            borderBottomLeftRadius: G.variable(`--framer-input-border-radius-bottom-left`),
            cornerShape: G.variable(`--framer-input-corner-shape`),
            background: G.variable(`--framer-input-background`),
            transition: G.variable(`--framer-input-focused-transition`),
            transitionProperty: `background, box-shadow`,
          }),
          G(`.${$} .${Mt}::placeholder`, { color: G.variable(`--framer-input-placeholder-color`) }),
          G(`.${$}`, {
            display: `flex`,
            alignItems: `center`,
            padding: G.variable(`--framer-input-padding`),
          }),
          G(`.${$} .${Mt}`, { flex: 1, minWidth: 0, width: `auto`, padding: 0 }),
          G(`.${$}.${tE}`, { padding: 0 }),
          G(`.${$}.${tE} textarea.${Mt}`, {
            width: `100%`,
            padding: G.variable(`--framer-input-padding`),
          }),
          G(`.${$} .${Mt}[type="date"], .${$} .${Mt}[type="time"]`, {
            "-webkit-appearance": `none`,
            appearance: `none`,
          }),
          G(`.${$} .${Mt}::-webkit-date-and-time-value`, { textAlign: `start` }),
          G(`.${$} textarea`, {
            display: `flex`,
            resize: G.variable(`--framer-textarea-resize`),
            overflowY: `auto`,
            minHeight: `inherit`,
            maxHeight: `inherit`,
            whiteSpace: `break-spaces`,
          }),
          G(`.${$} textarea::-webkit-resizer`, { background: `no-repeat ${Qe(rE)}` }),
          G(`.${$}:dir(rtl) textarea::-webkit-resizer`, { background: `no-repeat ${Qe(iE)}` }),
          G(`.${$} textarea::-webkit-scrollbar`, { cursor: `pointer`, background: `transparent` }),
          G(`.${$} textarea::-webkit-scrollbar-thumb:window-inactive`, { opacity: 0 }),
          G(`.${$} textarea::-webkit-scrollbar-corner`, {
            background: `none`,
            backgroundColor: `transparent`,
            outline: `none`,
          }),
          G(`.${$} .${Mt}::-webkit-datetime-edit`, {
            height: G.variable(`--framer-input-font-line-height`),
          }),
          G(`.${$} .${Mt}.${Pt}::-webkit-datetime-edit`, {
            color: G.variable(`--framer-input-placeholder-color`),
            "-webkit-text-fill-color": G.variable(`--framer-input-placeholder-color`),
            overflow: `visible`,
          }),
          G(`.${$}.${eE}::before`, {
            content: G.variable(`--framer-input-icon-content`, `none`),
            display: `block`,
            flexShrink: 0,
            width: `16px`,
            height: `16px`,
            marginRight: `8px`,
            ...Ht,
            backgroundPosition: `center`,
            maskPosition: `center`,
            maskImage: G.variable(`--framer-input-icon-mask-image`),
            backgroundImage: G.variable(`--framer-input-icon-image`),
          }),
          G(`.${$} .${Mt}[type="date"]::before, .${$} .${Mt}[type="time"]::before`, {
            ...Ut,
            paddingLeft: `10px`,
            maskPosition: `10px center`,
            backgroundPosition: `10px center`,
          }),
          G(`.${$} .${Mt}[type="date"]::before`, {
            maskImage: G.variable(`--framer-input-icon-mask-image`, Qe(aE)),
            backgroundImage: G.variable(`--framer-input-icon-image`),
          }),
          G(`.${$} .${Mt}[type="time"]::before`, {
            maskImage: G.variable(`--framer-input-icon-mask-image`, Qe(oE)),
            backgroundImage: G.variable(`--framer-input-icon-image`),
          }),
          G(`.${$} .${Mt}::-webkit-calendar-picker-indicator`, {
            opacity: 0,
            position: `absolute`,
            right: 0,
            top: 0,
            bottom: 0,
            padding: G.variable(`--framer-input-padding`),
            paddingTop: 0,
            paddingBottom: 0,
            width: `16px`,
            height: `100%`,
          }),
          G(`.${$}:focus-within, .${$}.${Ft}`, {
            boxShadow: G.variable(`--framer-input-focused-box-shadow`, `--framer-input-box-shadow`),
            background: G.variable(
              `--framer-input-focused-background`,
              `--framer-input-background`
            ),
          }),
          G(`.${$}:focus-within::after, .${$}.${Ft}::after`, {
            borderColor: G.variable(
              `--framer-input-focused-border-color`,
              `--framer-input-border-color`
            ),
            borderStyle: G.variable(
              `--framer-input-focused-border-style`,
              `--framer-input-border-style`
            ),
            borderWidth: G.variable(`--framer-input-focused-border-width`, Rt),
          }),
          G(`.${nE}`, {
            display: `flex`,
            order: 2,
            alignItems: `center`,
            justifyContent: `center`,
            flexShrink: 0,
            width: `16px`,
            height: `16px`,
            marginLeft: `8px`,
            padding: 0,
            border: `none`,
            background: `transparent`,
            cursor: `pointer`,
            color: G.variable(`--framer-input-placeholder-color`),
            transition: `color 0.15s ease`,
            outline: `none`,
          }),
          G(`.${nE}:hover, .${nE}:focus-visible`, {
            color: G.variable(`--framer-input-font-color`),
          }),
        ],
        `framer-lib-form-plain-text-input`
      )),
      (cE = {
        x: void 0,
        y: void 0,
        z: 0,
        translateX: void 0,
        translateY: void 0,
        translateZ: 0,
        rotate: void 0,
        rotateX: 0,
        rotateY: 0,
        rotateZ: void 0,
        scale: 1,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
        skew: 0,
        skewX: 0,
        skewY: 0,
        originX: void 0,
        originY: void 0,
        originZ: void 0,
        perspective: 0,
        transformPerspective: 0,
      }),
      (lE = { opacity: 0 }),
      (uE = { opacity: 1 }),
      (dE = /* @__PURE__ */ sg(
        /* @__PURE__ */ p.forwardRef(function (e, t) {
          let {
              background: n,
              children: r,
              alt: i,
              draggable: a,
              fitImageDimension: o,
              style: c,
              ...l
            } = e,
            u = { ...c },
            f = d(() => fs(n), [n]),
            [m, h] = te();
          p.useEffect(() => {
            if (!n?.src || !o || f) return;
            let e = document.createElement(`img`);
            ((e.onload = () => {
              e.naturalWidth &&
                e.naturalHeight &&
                s(() => h({ width: e.naturalWidth, height: e.naturalHeight }));
            }),
              (e.src = n.src));
          }, [n?.src, o, f]);
          let g = f ?? m;
          (o && g && ((u[o] = `auto`), (u.aspectRatio = g.width / g.height)),
            n && delete u.background);
          let _ = ps(e.as);
          return /* @__PURE__ */ E(_, {
            ...l,
            style: u,
            ref: t,
            draggable: a,
            children: [n && /* @__PURE__ */ O(Fo, { image: n, alt: i, draggable: a }), r],
          });
        })
      )),
      (pE = !nr() && typeof Document < `u` && typeof Document.parseHTMLUnsafe == `function`),
      (mE =
        /(<([a-z]+)(?:\s+(?!href[\s=])[^=\s]+=(?:'[^']*'|"[^"]*"))*)(?:(\s+href\s*=)(?:'([^']*)'|"([^"]*)"))?((?:\s+[^=\s]+=(?:'[^']*'|"[^"]*"))*>)/gi),
      (hE = `{{ text-placeholder }}`),
      (gE = `rich-text-wrapper`),
      (_E = /* @__PURE__ */ vs(
        /* @__PURE__ */ k(function (e, t) {
          let {
              id: n,
              name: r,
              html: i,
              htmlFromDesign: a,
              text: o,
              textFromDesign: s,
              fonts: c = [],
              width: u,
              height: f,
              left: p,
              right: m,
              top: h,
              bottom: g,
              center: v,
              className: y,
              stylesPresetsClassName: b,
              visible: x = !0,
              opacity: S,
              rotation: C = 0,
              verticalAlignment: w = `top`,
              isEditable: T = !1,
              environment: E = U.current,
              withExternalLayout: D = !1,
              positionSticky: k,
              positionStickyTop: ee,
              positionStickyRight: A,
              positionStickyBottom: te,
              positionStickyLeft: ne,
              __htmlStructure: re,
              __fromCanvasComponent: ie = !1,
              _forwardedOverrideId: ae,
              _forwardedOverrides: M,
              _usesDOMRect: oe,
              children: se,
              ...ce
            } = e,
            le = as(),
            ue = ws(e),
            de = j(null),
            fe = t ?? de,
            { navigate: pe, getRoute: me } = hn(),
            he = _n();
          (Or(e.preload ?? []), As(e, fe));
          let ge = l(db),
            _e = Gu(),
            P = o,
            ve = ae ?? n;
          if (ve && M) {
            let e = M[ve];
            typeof e == `string` && (P = e);
          }
          let F = ``;
          if (P) {
            let e = ug(P);
            F = re ? re.replace(hE, e) : `<p>${e}</p>`;
          } else if (i) F = i;
          else if (s) {
            let e = ug(s);
            F = re ? re.replace(hE, e) : `<p>${e}</p>`;
          } else a && (F = a);
          let ye = md(),
            be = d(() => (_e || !me || !he ? F : dg(F, me, he, ye)), [F, me, he, ye]);
          if (
            (_(() => {
              let e = fe.current;
              if (e === null) return;
              function t(e) {
                let t = cd(e.target, fe.current);
                !lr(e) &&
                  pe &&
                  t &&
                  t.getAttribute(`target`) !== `_blank` &&
                  Qu(pe, t, ye) &&
                  e.preventDefault();
              }
              return (
                e.addEventListener(`click`, t),
                () => {
                  e.removeEventListener(`click`, t);
                }
              );
            }, [pe, ye]),
            mg(c, ie, fe),
            !x)
          )
            return null;
          let xe = T && E() === U.canvas,
            I = {
              outline: `none`,
              display: `flex`,
              flexDirection: `column`,
              justifyContent: pg(w),
              opacity: xe ? 0 : S,
              flexShrink: 0,
            },
            Se = U.hasRestrictions(),
            Ce = ns(e, le || 0, !1),
            L = oe && (u === `auto` || f === `auto`),
            we = !!e.transformTemplate || !Ce || !Se || ie || L,
            Te = we ? (e.transformTemplate ?? Cs(v)) : void 0;
          if (!D) {
            if (Ce && Se && !L) {
              let e = ny.getNumber(C).toFixed(4);
              ((I.transform = `translate(${Ce.x}px, ${Ce.y}px) rotate(${e}deg)`),
                (I.width = Ce.width),
                (I.minWidth = Ce.width),
                (I.height = Ce.height));
            } else
              ((I.left = p),
                (I.right = m),
                (I.top = h),
                (I.bottom = g),
                (I.width = u),
                (I.height = f),
                (I.rotate = C));
            k
              ? (!_e || ge) &&
                ((I.position = `sticky`),
                (I.willChange = `transform`),
                (I.top = ee),
                (I.right = A),
                (I.bottom = te),
                (I.left = ne))
              : _e && (e.positionFixed || e.positionAbsolute) && (I.position = `absolute`);
          }
          return (
            gl(e, I),
            pl(e, I),
            Object.assign(I, e.style),
            /* @__PURE__ */ O(N.div, {
              id: n,
              ref: fe,
              ...cg(Py(ce)),
              ...bs(we ? v : void 0, e.style),
              style: I,
              layoutId: ue,
              "data-framer-name": r,
              "data-framer-component-type": `DeprecatedRichText`,
              "data-center": v,
              className: bl(y, b, gE),
              transformTemplate: Te,
              dangerouslySetInnerHTML: { __html: be },
            })
          );
        })
      )),
      (vE = {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        skewX: 0,
        skewY: 0,
        filter: `none`,
      }),
      (yE =
        /\p{Regional_Indicator}{2}|\p{Emoji}\p{Emoji_Modifier}?\p{Variation_Selector}?(?:\u{200d}\p{Emoji}\p{Emoji_Modifier}?\p{Variation_Selector}?)*|./gu),
      (bE = { textDecoration: `inherit` }),
      (xE = /* @__PURE__ */ k(function (e, t) {
        return /* @__PURE__ */ O(`svg`, { ...e, ref: t, children: e.children });
      })),
      (SE = /* @__PURE__ */ N.create(xE)),
      (CE = /* @__PURE__ */ k(function ({ viewBoxScale: e, viewBox: t, children: n, ...r }, i) {
        return /* @__PURE__ */ O(SE, {
          ...r,
          ref: i,
          viewBox: t,
          children: /* @__PURE__ */ O(N.foreignObject, {
            width: `100%`,
            height: `100%`,
            className: `framer-fit-text`,
            transform: `scale(${e})`,
            style: { overflow: `visible`, transformOrigin: `center center` },
            children: n,
          }),
        });
      })),
      (wE = []),
      (TE = `RichTextContainer`),
      (EE = /* @__PURE__ */ k(function (e, t) {
        let {
            __fromCanvasComponent: n = !1,
            _forwardedOverrideId: r,
            _forwardedOverrides: i,
            _usesDOMRect: a,
            anchorLinkOffsetY: o,
            as: s,
            bottom: c,
            center: u,
            children: f,
            environment: p = U.current,
            fonts: m = wE,
            height: h,
            isEditable: g = !1,
            left: _,
            name: v,
            opacity: y,
            positionSticky: b,
            positionStickyBottom: x,
            positionStickyLeft: S,
            positionStickyRight: C,
            positionStickyTop: w,
            right: T,
            rotation: E = 0,
            style: D,
            _initialStyle: k,
            stylesPresetsClassNames: ee,
            text: A,
            top: te,
            verticalAlignment: ne = `top`,
            visible: re = !0,
            width: ie,
            withExternalLayout: ae = !1,
            viewBox: M,
            viewBoxScale: oe = 1,
            effect: se,
            ...ce
          } = e,
          le = as(),
          ue = p(),
          de = ue === U.canvas,
          fe = de || ue === U.export,
          pe = l(db),
          me = ws(e),
          he = j(null),
          ge = t ?? he;
        (As(e, ge), mg(m, n, ge));
        let N = Cg(se, ge),
          _e = d(() => {
            if (f) return Ag(f, ee, A, o, void 0, N.getTokenizer());
          }, [f, ee, A, o, N]);
        if (!re) return null;
        let P = { opacity: g && de ? 0 : y },
          ve = pg(ne);
        ve !== Wt.justifyContent && (P.justifyContent = ve);
        let F = {},
          ye = U.hasRestrictions(),
          be = ns(e, le || 0, !1),
          xe = a && (ie === `auto` || h === `auto`),
          I = !!e.transformTemplate || !be || !ye || n || xe,
          Se = I ? (e.transformTemplate ?? Cs(u)) : void 0;
        (ae ||
          (be && ye && !xe
            ? ((F.x = be.x + (z(D?.x) ? D.x : 0)),
              (F.y = be.y + (z(D?.y) ? D.y : 0)),
              (F.left = 0),
              (F.top = 0),
              (P.rotate = ny.getNumber(E)),
              (P.width = be.width),
              (P.minWidth = be.width),
              (P.height = be.height))
            : ((P.left = _),
              (P.right = T),
              (P.top = te),
              (P.bottom = c),
              (P.width = ie),
              (P.height = h),
              (P.rotate = E)),
          b
            ? (!fe || pe) &&
              ((P.position = `sticky`),
              (P.willChange = `transform`),
              (P.top = w),
              (P.right = C),
              (P.bottom = x),
              (P.left = S))
            : de && (e.positionFixed || e.positionAbsolute) && (P.position = `absolute`)),
          gl(e, P),
          pl(e, P),
          Object.assign(P, k, D, F),
          me && (ce.layout = `preserve-aspect`));
        let Ce = ps(e.as),
          L = ce[`data-framer-name`] ?? v,
          we = cg(Py(ce)),
          Te = bs(I ? u : void 0, D);
        return R(e.viewBox)
          ? e.as === void 0
            ? /* @__PURE__ */ O(CE, {
                ...we,
                ...Te,
                ref: ge,
                style: P,
                layoutId: me,
                viewBox: M,
                viewBoxScale: oe,
                transformTemplate: Se,
                "data-framer-name": L,
                "data-framer-component-type": TE,
                children: _e,
              })
            : /* @__PURE__ */ O(Ce, {
                ...we,
                ...Te,
                ref: ge,
                style: P,
                layoutId: me,
                transformTemplate: Se,
                "data-framer-name": L,
                "data-framer-component-type": TE,
                children: /* @__PURE__ */ O(CE, {
                  viewBox: M,
                  viewBoxScale: oe,
                  style: { width: `100%`, height: `100%` },
                  children: _e,
                }),
              })
          : /* @__PURE__ */ O(Ce, {
              ...we,
              ...Te,
              ref: ge,
              style: P,
              layoutId: me,
              transformTemplate: Se,
              "data-framer-name": L,
              "data-framer-component-type": TE,
              children: _e,
            });
      })),
      (DE = /* @__PURE__ */ vs(
        /* @__PURE__ */ k(function ({ children: e, html: t, htmlFromDesign: n, ...r }, i) {
          let a = t || e || n;
          if (R(a)) {
            !r.stylesPresetsClassName &&
              B(r.stylesPresetsClassNames) &&
              (r.stylesPresetsClassName = Object.values(r.stylesPresetsClassNames).join(` `));
            let e = { [R(t) ? `html` : `htmlFromDesign`]: a };
            return /* @__PURE__ */ O(_E, { ...r, ...e, ref: i });
          }
          if (!r.stylesPresetsClassNames && R(r.stylesPresetsClassName)) {
            let [e, t, n, i, a] = r.stylesPresetsClassName.split(` `);
            e === void 0 || t === void 0 || n === void 0 || i === void 0 || a === void 0
              ? console.warn(
                  `Encountered invalid stylesPresetsClassNames: ${r.stylesPresetsClassNames}`
                )
              : (r.stylesPresetsClassNames = { h1: e, h2: t, h3: n, p: i, a });
          }
          return /* @__PURE__ */ O(EE, { ...r, ref: i, children: D(a) ? a : void 0 });
        })
      )),
      (OE = /* @__PURE__ */ rr()),
      (kE = class {
        id;
        svg;
        innerHTML;
        viewBox;
        count;
        constructor(e, t, n, r, i = 0) {
          ((this.id = e),
            (this.svg = t),
            (this.innerHTML = n),
            (this.viewBox = r),
            (this.count = i));
        }
      }),
      (AE = `position: absolute; overflow: hidden; bottom: 0; left: 0; width: 0; height: 0; z-index: 0; contain: strict`),
      (jE = class {
        entries = /* @__PURE__ */ new Map();
        vectorSetItems = /* @__PURE__ */ new Map();
        debugGetEntries() {
          return this.entries;
        }
        subscribe(e, t, n, r) {
          if (!e || e === ``) return ``;
          let i = this.entries.get(e);
          if (!i) {
            n ||= `svg${String(vb(e))}_${String(e.length)}`;
            let a = e,
              o,
              s = Pg(e);
            (s &&
              (t && Fg(s, n),
              (s.id = n),
              (o = Bg(s)),
              s.removeAttribute(`xmlns`),
              s.removeAttribute(`xlink`),
              s.removeAttribute(`xmlns:xlink`),
              (a = s.outerHTML)),
              (i = this.createDOMElementFor(a, n, o, r)),
              this.entries.set(e, i));
          }
          return ((i.count += 1), i.innerHTML);
        }
        getViewBox(e) {
          if (e && e !== ``) return this.entries.get(e)?.viewBox;
        }
        unsubscribe(e) {
          if (!e || e === ``) return;
          let t = this.entries.get(e);
          t && (--t.count, !(t.count > 0) && setTimeout(() => this.maybeRemoveEntry(e), 5e3));
        }
        maybeRemoveEntry(e) {
          let t = this.entries.get(e);
          t && (t.count > 0 || (this.entries.delete(e), this.removeDOMElement(t)));
        }
        removeDOMElement(e) {
          OE && document?.getElementById(e.id)?.remove();
        }
        getOrCreateTemplateContainer() {
          let e = document.getElementById(`svg-templates`);
          if (e) return e;
          let t = document.createElement(`div`);
          return (
            (t.id = `svg-templates`),
            (t.ariaHidden = `true`),
            (t.style.cssText = AE),
            document.body.appendChild(t),
            t
          );
        }
        maybeAppendTemplate(e, t) {
          if (document.getElementById(e)) return;
          let n = document.createElement(`div`);
          n.innerHTML = t;
          let r = n.firstElementChild;
          r && ((r.id = e), this.getOrCreateTemplateContainer().appendChild(r));
        }
        createDOMElementFor(e, t, n, r) {
          OE && this.maybeAppendTemplate(t, e);
          let i = n ? `0 0 ${n.width} ${n.height}` : void 0,
            a = i ? ` viewBox="${i}"` : ``;
          return new kE(
            t,
            e,
            `<svg style="width:100%;height:100%;${r ? `overflow: visible;` : ``}"${a}><use href="#${t}"/></svg>`,
            i
          );
        }
        template(e, t) {
          return (
            this.vectorSetItems.get(e) ||
              (this.vectorSetItems.set(e, { svg: t, count: 0 }), !OE) ||
              this.maybeAppendTemplate(e, t),
            `#${e}`
          );
        }
        subscribeToTemplate(e) {
          let t = this.vectorSetItems.get(e);
          if (t)
            return (
              t.count++,
              () => {
                let t = this.vectorSetItems.get(e);
                t &&
                  (t.count--,
                  !(t.count > 0) &&
                    setTimeout(() => {
                      this.vectorSetItems.get(e)?.count ||
                        (this.vectorSetItems.delete(e),
                        OE && document?.getElementById(e)?.remove());
                    }, 5e3));
              }
            );
        }
        clear() {
          this.entries.clear();
        }
        generateTemplates() {
          let e = [];
          return (
            e.push(`<div id="svg-templates" style="${AE}" aria-hidden="true">`),
            this.entries.forEach((t) => e.push(t.svg)),
            this.vectorSetItems.forEach((t, n) => {
              let r = t.svg;
              e.push(r.includes(`id="${n}"`) ? r : r.replace(/^<svg/u, `<svg id="${n}"`));
            }),
            e.push(`</div>`),
            e.join(`
`)
          );
        }
      }),
      (ME = /* @__PURE__ */ new jE()),
      (NE = {
        cm: 96 / 2.54,
        mm: 96 / 2.54 / 10,
        Q: 96 / 2.54 / 40,
        in: 96,
        pc: 16,
        pt: 96 / 72,
        px: 1,
        em: 16,
        ex: 8,
        ch: 8,
        rem: 16,
      }),
      (PE = 1e3),
      (FE = `Variable`),
      (IE = `explicitInter`),
      (Pe.prototype.addChild = function ({ transformer: e = (e) => e }) {
        let t = M(e(this.get()));
        return (this.onChange((n) => t.set(e(n))), t);
      }));
  }))();
}
export {
  pa as $,
  n_ as A,
  tv as At,
  uh as B,
  DE as C,
  ab as Ct,
  sb as D,
  Nl as Dt,
  cl as E,
  yl as Et,
  ib as F,
  tt as Ft,
  $t as G,
  ca as H,
  Ug as I,
  Gt as It,
  $i as J,
  s_ as K,
  Wg as L,
  jx as M,
  G as Mt,
  Nx as N,
  Wt as Nt,
  bl as O,
  Qg as Ot,
  Mx as P,
  qt as Pt,
  Sh as Q,
  Vg as R,
  ow as S,
  Uh as St,
  Hg as T,
  aS as Tt,
  Xt as U,
  k_ as V,
  LE as W,
  wa as X,
  RS as Y,
  zT as Z,
  bp as _,
  Dh as _t,
  sx as a,
  Yi as at,
  dw as b,
  hn as bt,
  sE as c,
  _n as ct,
  dE as d,
  mc as dt,
  e_ as et,
  GS as f,
  Gu as ft,
  Mr as g,
  Ta as gt,
  Xv as h,
  Tr as ht,
  CS as i,
  ME as it,
  Px as j,
  U as jt,
  Hy as k,
  XT as kt,
  Sx as l,
  Hu as lt,
  uC as m,
  Er as mt,
  su as n,
  od as nt,
  So as o,
  mh as ot,
  g_ as p,
  kh as pt,
  gs as q,
  cS as r,
  fS as rt,
  AC as s,
  cu as st,
  ld as t,
  $g as tt,
  KS as u,
  vh as ut,
  YS as v,
  ch as vt,
  wS as w,
  Wh as wt,
  RT as x,
  Th as xt,
  Dx as y,
  Cn as yt,
  ul as z,
};
//# sourceMappingURL=framer.VMGgtUFg.mjs.map
