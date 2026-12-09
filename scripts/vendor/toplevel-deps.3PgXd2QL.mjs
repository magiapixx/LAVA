import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  D as t,
  E as n,
  I as r,
  L as i,
  M as a,
  N as o,
  O as s,
  P as c,
  R as l,
  V as u,
  b as d,
  c as f,
  j as p,
  k as m,
  l as h,
  o as g,
  p as _,
  s as v,
  v as y,
  w as b,
  x,
  z as ee,
} from "./react.BKFLdfXh.mjs";
import {
  L as S,
  P as C,
  S as w,
  W as te,
  a as T,
  g as E,
  r as D,
  t as O,
  z as k,
} from "./motion.DKKTQDVQ.mjs";
import {
  A,
  C as j,
  Ct as M,
  Dt as N,
  E as P,
  I as F,
  L as I,
  O as L,
  S as R,
  St as ne,
  T as z,
  Tt as B,
  W as V,
  a as H,
  bt as re,
  c as ie,
  d as ae,
  et as oe,
  f as se,
  ft as ce,
  ht as U,
  i as W,
  jt as le,
  k as G,
  kt as ue,
  l as de,
  lt as fe,
  m as pe,
  mt as me,
  ot as he,
  r as K,
  s as ge,
  st as q,
  ut as _e,
  w as J,
  y as ve,
} from "./framer.VMGgtUFg.mjs";
var ye;
function be() {
  return (be = e(() => {
    ye = (e) => e;
  }))();
}
function xe() {
  return (xe = e(() => {
    be();
  }))();
}
function Se() {
  return (Se = e(() => {
    xe();
  }))();
}
function Ce(e, t) {
  var n = {};
  for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == `function`) {
    var i = 0;
    for (r = Object.getOwnPropertySymbols(e); i < r.length; i++)
      t.indexOf(r[i]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(e, r[i]) &&
        (n[r[i]] = e[r[i]]);
  }
  return n;
}
function we() {
  return (we = e(() => {}))();
}
var Te;
function Ee() {
  return (Ee = e(() => {
    ((Te = {}),
      Object.defineProperty(Te, "__esModule", { value: !0 }),
      (Te.warning = function () {}),
      (Te.invariant = function () {}),
      Te.__esModule,
      Te.warning,
      Te.invariant);
  }))();
}
function De() {
  return (De = e(() => {
    be();
  }))();
}
function Oe(e, t) {
  return (
    typeof e == `string`
      ? t
        ? (t[e] ?? (t[e] = document.querySelectorAll(e)), (e = t[e]))
        : (e = document.querySelectorAll(e))
      : e instanceof Element && (e = [e]),
    Array.from(e || [])
  );
}
function ke(e, t, { root: n, margin: r, amount: i = `any` } = {}) {
  if (typeof IntersectionObserver > `u`) return () => {};
  let a = Oe(e),
    o = /* @__PURE__ */ new WeakMap(),
    s = new IntersectionObserver(
      (e) => {
        e.forEach((e) => {
          let n = o.get(e.target);
          if (e.isIntersecting !== !!n) {
            if (e.isIntersecting) {
              let n = t(e);
              typeof n == `function` ? o.set(e.target, n) : s.unobserve(e.target);
            } else n && (n(e), o.delete(e.target));
          }
        });
      },
      { root: n, rootMargin: r, threshold: typeof i == `number` ? i : Ze[i] }
    );
  return (a.forEach((e) => s.observe(e)), () => s.disconnect());
}
function Ae(e, t) {
  if (t) {
    let { inlineSize: e, blockSize: n } = t[0];
    return { width: e, height: n };
  }
  return e instanceof SVGElement && `getBBox` in e
    ? e.getBBox()
    : { width: e.offsetWidth, height: e.offsetHeight };
}
function je({ target: e, contentRect: t, borderBoxSize: n }) {
  var r;
  (r = Qe.get(e)) == null ||
    r.forEach((r) => {
      r({
        target: e,
        contentSize: t,
        get size() {
          return Ae(e, n);
        },
      });
    });
}
function Me(e) {
  e.forEach(je);
}
function Ne() {
  typeof ResizeObserver < `u` && ($e = new ResizeObserver(Me));
}
function Pe(e, t) {
  $e || Ne();
  let n = Oe(e);
  return (
    n.forEach((e) => {
      let n = Qe.get(e);
      (n || ((n = /* @__PURE__ */ new Set()), Qe.set(e, n)), n.add(t), $e?.observe(e));
    }),
    () => {
      n.forEach((e) => {
        let n = Qe.get(e);
        (n?.delete(t), (n != null && n.size) || $e == null || $e.unobserve(e));
      });
    }
  );
}
function Fe() {
  ((tt = () => {
    let e = { width: u.innerWidth, height: u.innerHeight },
      t = { target: u, size: e, contentSize: e };
    et.forEach((e) => e(t));
  }),
    u.addEventListener(`resize`, tt));
}
function Ie(e) {
  return (
    et.add(e),
    tt || Fe(),
    () => {
      (et.delete(e), !et.size && tt && (tt = void 0));
    }
  );
}
function Le(e, t) {
  return typeof e == `function` ? Ie(e) : Pe(e, t);
}
function Re(e, t, n) {
  e.dispatchEvent(new CustomEvent(t, { detail: { originalEvent: n } }));
}
function ze(e, t, n) {
  e.dispatchEvent(new CustomEvent(t, { detail: { originalEntry: n } }));
}
var Be, Ve, He, Ue, We, Ge, Ke, qe, Je, Ye, Xe, Ze, Qe, $e, et, tt, nt, rt, it;
function at() {
  return (at = e(() => {
    (ee(),
      be(),
      Se(),
      we(),
      Ee(),
      De(),
      (Be = [``, `X`, `Y`, `Z`]),
      (Ve = [`translate`, `scale`, `rotate`, `skew`]),
      (He = { syntax: `<angle>`, initialValue: `0deg`, toDefaultUnit: (e) => e + `deg` }),
      (Ue = {
        translate: {
          syntax: `<length-percentage>`,
          initialValue: `0px`,
          toDefaultUnit: (e) => e + `px`,
        },
        rotate: He,
        scale: { syntax: `<number>`, initialValue: 1, toDefaultUnit: ye },
        skew: He,
      }),
      (We = /* @__PURE__ */ new Map()),
      (Ge = (e) => `--motion-${e}`),
      (Ke = [`x`, `y`, `z`]),
      Ve.forEach((e) => {
        Be.forEach((t) => {
          (Ke.push(e + t), We.set(Ge(e + t), Ue[e]));
        });
      }),
      new Set(Ke),
      (qe = (e) => document.createElement(`div`).animate(e, { duration: 0.001 })),
      (Je = {
        cssRegisterProperty: () =>
          typeof CSS < `u` && Object.hasOwnProperty.call(CSS, `registerProperty`),
        waapi: () => Object.hasOwnProperty.call(Element.prototype, `animate`),
        partialKeyframes: () => {
          try {
            qe({ opacity: [1] });
          } catch {
            return !1;
          }
          return !0;
        },
        finished: () => !!qe({ opacity: [0, 1] }).finished,
      }),
      (Ye = {}),
      (Xe = {}));
    for (let e in Je) Xe[e] = () => (Ye[e] === void 0 && (Ye[e] = Je[e]()), Ye[e]);
    ((Ze = { any: 0, all: 1 }),
      (Qe = /* @__PURE__ */ new WeakMap()),
      (et = /* @__PURE__ */ new Set()),
      (nt = {
        isActive: (e) => !!e.inView,
        subscribe: (e, { enable: t, disable: n }, { inViewOptions: r = {} }) => {
          let { once: i } = r;
          return ke(
            e,
            (r) => {
              if ((t(), ze(e, `viewenter`, r), !i))
                return (t) => {
                  (n(), ze(e, `viewleave`, t));
                };
            },
            Ce(r, [`once`])
          );
        },
      }),
      (rt = (e, t, n) => (r) => {
        (!r.pointerType || r.pointerType === `mouse`) && (n(), Re(e, t, r));
      }),
      (it = {
        inView: nt,
        hover: {
          isActive: (e) => !!e.hover,
          subscribe: (e, { enable: t, disable: n }) => {
            let r = rt(e, `hoverstart`, t),
              i = rt(e, `hoverend`, n);
            return (
              e.addEventListener(`pointerenter`, r),
              e.addEventListener(`pointerleave`, i),
              () => {
                (e.removeEventListener(`pointerenter`, r),
                  e.removeEventListener(`pointerleave`, i));
              }
            );
          },
        },
        press: {
          isActive: (e) => !!e.press,
          subscribe: (e, { enable: t, disable: n }) => {
            let r = (t) => {
                (n(), Re(e, `pressend`, t), u.removeEventListener(`pointerup`, r));
              },
              i = (n) => {
                (t(), Re(e, `pressstart`, n), u.addEventListener(`pointerup`, r));
              };
            return (
              e.addEventListener(`pointerdown`, i),
              () => {
                (e.removeEventListener(`pointerdown`, i), u.removeEventListener(`pointerup`, r));
              }
            );
          },
        },
      }),
      [...Object.keys(it)]);
  }))();
}
function ot(e) {
  let {
      slots: t = [],
      gap: n,
      padding: i,
      paddingPerSide: a,
      paddingTop: o,
      paddingRight: u,
      paddingBottom: f,
      paddingLeft: _,
      speed: v,
      hoverFactor: b,
      direction: ee,
      alignment: T,
      sizingOptions: O,
      fadeOptions: A,
      style: j,
    } = e,
    { fadeContent: M, overflow: N, fadeWidth: P, fadeInset: F, fadeAlpha: I } = A,
    { widthType: L, heightType: R } = O,
    ne = a ? `${o}px ${u}px ${f}px ${_}px` : `${i}px`,
    z = le.current(),
    B = z === le.canvas || z === le.export,
    V = st(),
    H = t.filter(Boolean),
    re = s.count(H),
    ie = re > 0,
    ae = S(0),
    oe = ct(ee === !0 ? `left` : ee, V),
    se = oe === `left` || oe === `right`,
    ce = ut[oe];
  te(ae, ce);
  let U = x(null),
    W = c(() => [{ current: null }, { current: null }], []),
    [G, ue] = y({ parent: null, children: null }),
    de = null,
    fe = [],
    pe = 0,
    me = 0;
  (B && ((pe = re ? Math.floor(10 / re) : 0), (me = 1)),
    !B &&
      ie &&
      G.parent &&
      ((pe = Math.round((G.parent / G.children) * 2) + 1), (pe = Math.min(pe, lt)), (me = 1)));
  let he = p(() => {
      if (ie && U.current) {
        let e = se ? U.current.offsetWidth : U.current.offsetHeight,
          t = W[0].current ? (se ? W[0].current.offsetLeft : W[0].current.offsetTop) : 0,
          i =
            (W[1].current
              ? se
                ? W[1].current.offsetLeft + W[1].current.offsetWidth
                : W[1].current.offsetTop + W[1].current.offsetHeight
              : 0) -
            t +
            n;
        r(() => {
          ue({ parent: e, children: i });
        });
      }
    }, []),
    K = B ? { contentVisibility: `auto` } : {};
  if (ie) {
    if (!B) {
      let e = x(!0);
      m(
        () => (
          E.read(he, !1, !0),
          Le(U.current, ({ contentSize: t }) => {
            (!e.current && (t.width || t.height) && E.read(he, !1, !0), (e.current = !1));
          })
        ),
        []
      );
    }
    de = s.map(H, (e, t) => {
      let n;
      (t === 0 && (n = W[V === `rtl` && se ? 1 : 0]),
        t === H.length - 1 && (n = W[V === `rtl` && se ? 0 : 1]));
      let r = { width: L ? e.props?.width : `100%`, height: R ? e.props?.height : `100%` };
      return /*#__PURE__*/ g(D, {
        inherit: `id`,
        children: /*#__PURE__*/ g(dt, {
          ref: n,
          style: r,
          children: /*#__PURE__*/ l(
            e,
            {
              style: { ...e.props?.style, ...r, flexShrink: 0, ...K },
              layoutId: e.props.layoutId ? e.props.layoutId + `-original-` + t : void 0,
            },
            e.props?.children
          ),
        }),
      });
    });
  }
  let ge = B ? !0 : C(U);
  if (!B)
    for (let e = 0; e < pe; e++)
      fe = fe.concat(
        s.map(H, (t, n) => {
          let r = {
            width: L ? t.props?.width : `100%`,
            height: R ? t.props?.height : `100%`,
            willChange: ge ? `transform` : void 0,
          };
          return /*#__PURE__*/ g(
            D,
            {
              inherit: `id`,
              children: /*#__PURE__*/ g(
                dt,
                {
                  style: r,
                  children: /*#__PURE__*/ l(
                    t,
                    {
                      key: e + ` ` + n,
                      style: {
                        ...t.props?.style,
                        width: L ? t.props?.width : `100%`,
                        height: R ? t.props?.height : `100%`,
                        flexShrink: 0,
                        ...K,
                      },
                      layoutId: t.props.layoutId ? t.props.layoutId + `-dupe-` + e : void 0,
                    },
                    t.props?.children
                  ),
                },
                e + `li` + n
              ),
            },
            e + `lg` + n
          );
        })
      );
  let q = G.children + G.children * Math.round(G.parent / G.children);
  (x(null), x(null), x(0));
  let _e = x(!1),
    J = k(),
    ve = x(null),
    ye = x(null);
  if (!B) {
    d(() => {
      if (!J && q && v)
        return (
          (ye.current = ve.current.animate(
            { transform: [ce(0), ce(q)] },
            {
              duration: (Math.abs(q) / v) * 1e3,
              iterations: 1 / 0,
              iterationStart: +(V === `rtl`),
              easing: `linear`,
            }
          )),
          () => ye.current.cancel()
        );
    }, [b, q, v, V]);
    let e = p(() => {
      if (!ye.current) return;
      let e = document.hidden;
      ge && !e && ye.current.playState === `paused`
        ? ye.current.play()
        : (!ge || e) && ye.current.playState === `running` && ye.current.pause();
    }, [ge]);
    (d(() => {
      e();
    }, [ge, b, q, v]),
      d(
        () => (
          document.addEventListener(`visibilitychange`, e),
          () => {
            document.removeEventListener(`visibilitychange`, e);
          }
        ),
        [e]
      ));
  }
  let be = se ? `to right` : `to bottom`,
    xe = P / 2,
    Se = 100 - P / 2,
    Ce = `linear-gradient(${be}, rgba(0, 0, 0, ${I}) ${_t(F, 0, xe)}%, rgba(0, 0, 0, 1) ${xe}%, rgba(0, 0, 0, 1) ${Se}%, rgba(0, 0, 0, ${I}) ${100 - F}%)`;
  return ie
    ? /*#__PURE__*/ g(`section`, {
        style: {
          ...ft,
          opacity: me,
          WebkitMaskImage: M ? Ce : void 0,
          maskImage: M ? Ce : void 0,
          overflow: N ? `visible` : `hidden`,
          padding: ne,
        },
        ref: U,
        children: /*#__PURE__*/ h(w.ul, {
          ref: ve,
          style: {
            ...ft,
            gap: n,
            top: ee === `bottom` && vt(q) ? -q : void 0,
            left: ee === `right` && vt(q) ? q * (V === `rtl` ? 1 : -1) : void 0,
            placeItems: T,
            position: `relative`,
            flexDirection: se ? `row` : `column`,
            ...j,
            willChange: B || !ge ? `auto` : `transform`,
            transform: ce(0),
          },
          onMouseEnter: () => {
            ((_e.current = !0), ye.current && (ye.current.playbackRate = b));
          },
          onMouseLeave: () => {
            ((_e.current = !1), ye.current && (ye.current.playbackRate = 1));
          },
          children: [de, fe],
        }),
      })
    : /*#__PURE__*/ h(`section`, {
        style: pt,
        children: [
          /*#__PURE__*/ g(`div`, { style: mt, children: `✨` }),
          /*#__PURE__*/ g(`p`, { style: ht, children: `Connect to Content` }),
          /*#__PURE__*/ g(`p`, {
            style: gt,
            children: `Add layers or components to infinitely loop on your page.`,
          }),
        ],
      });
}
function st() {
  return !u || !u.document || !u.document.documentElement
    ? `ltr`
    : u.document.documentElement.dir === `rtl`
      ? `rtl`
      : `ltr`;
}
function ct(e, t) {
  return t === `rtl` ? (e === `left` ? `right` : e === `right` ? `left` : e) : e;
}
var lt, ut, dt, ft, pt, mt, ht, gt, _t, vt;
function yt() {
  return (yt = e(() => {
    (ee(),
      v(),
      t(),
      V(),
      O(),
      at(),
      (lt = 100),
      (ut = {
        left: (e) => `translateX(-${e}px)`,
        right: (e) => `translateX(${e}px)`,
        top: (e) => `translateY(-${e}px)`,
        bottom: (e) => `translateY(${e}px)`,
      }),
      (dt = /*#__PURE__*/ _(({ children: e, ...t }, n) => {
        let r = x(),
          i = C(r);
        return (
          b(n, () => r.current),
          d(() => {
            let e = r.current;
            e &&
              (i
                ? e.querySelectorAll(`button,a`).forEach((e) => {
                    let t = e.dataset.origTabIndex;
                    t ? (e.tabIndex = t) : e.removeAttribute(`tabIndex`);
                  })
                : e.querySelectorAll(`button,a`).forEach((e) => {
                    let t = e.getAttribute(`tabIndex`);
                    (t && (e.dataset.origTabIndex = t), (e.tabIndex = -1));
                  }));
          }, [i]),
          /*#__PURE__*/ g(`li`, { ...t, "aria-hidden": !i, ref: r, children: e })
        );
      })),
      (ot.defaultProps = {
        gap: 10,
        padding: 10,
        sizingOptions: { widthType: !0, heightType: !0 },
        fadeOptions: { fadeContent: !0, overflow: !1, fadeWidth: 25, fadeAlpha: 0, fadeInset: 0 },
        direction: !0,
      }),
      P(ot, {
        slots: { type: H.Array, title: `Children`, control: { type: H.ComponentInstance } },
        speed: {
          type: H.Number,
          title: `Speed`,
          min: 0,
          max: 1e3,
          defaultValue: 100,
          unit: `%`,
          displayStepper: !0,
          step: 5,
        },
        direction: {
          type: H.Enum,
          title: `Direction`,
          options: [`left`, `right`, `top`, `bottom`],
          optionIcons: [`direction-left`, `direction-right`, `direction-up`, `direction-down`],
          optionTitles: [`Left`, `Right`, `Top`, `Bottom`],
          defaultValue: `left`,
          displaySegmentedControl: !0,
        },
        alignment: {
          type: H.Enum,
          title: `Align`,
          options: [`flex-start`, `center`, `flex-end`],
          optionIcons: {
            direction: {
              right: [`align-top`, `align-middle`, `align-bottom`],
              left: [`align-top`, `align-middle`, `align-bottom`],
              top: [`align-left`, `align-center`, `align-right`],
              bottom: [`align-left`, `align-center`, `align-right`],
            },
          },
          defaultValue: `center`,
          displaySegmentedControl: !0,
        },
        gap: { type: H.Number, title: `Gap` },
        padding: {
          title: `Padding`,
          type: H.FusedNumber,
          toggleKey: `paddingPerSide`,
          toggleTitles: [`Padding`, `Padding per side`],
          valueKeys: [`paddingTop`, `paddingRight`, `paddingBottom`, `paddingLeft`],
          valueLabels: [`T`, `R`, `B`, `L`],
          min: 0,
        },
        sizingOptions: {
          type: H.Object,
          title: `Sizing`,
          controls: {
            widthType: {
              type: H.Boolean,
              title: `Width`,
              enabledTitle: `Auto`,
              disabledTitle: `Stretch`,
              defaultValue: !0,
            },
            heightType: {
              type: H.Boolean,
              title: `Height`,
              enabledTitle: `Auto`,
              disabledTitle: `Stretch`,
              defaultValue: !0,
            },
          },
        },
        fadeOptions: {
          type: H.Object,
          title: `Clipping`,
          controls: {
            fadeContent: { type: H.Boolean, title: `Fade`, defaultValue: !0 },
            overflow: {
              type: H.Boolean,
              title: `Overflow`,
              enabledTitle: `Show`,
              disabledTitle: `Hide`,
              defaultValue: !1,
              hidden(e) {
                return e.fadeContent === !0;
              },
            },
            fadeWidth: {
              type: H.Number,
              title: `Width`,
              defaultValue: 25,
              min: 0,
              max: 100,
              unit: `%`,
              hidden(e) {
                return e.fadeContent === !1;
              },
            },
            fadeInset: {
              type: H.Number,
              title: `Inset`,
              defaultValue: 0,
              min: 0,
              max: 100,
              unit: `%`,
              hidden(e) {
                return e.fadeContent === !1;
              },
            },
            fadeAlpha: {
              type: H.Number,
              title: `Opacity`,
              defaultValue: 0,
              min: 0,
              max: 1,
              step: 0.05,
              hidden(e) {
                return e.fadeContent === !1;
              },
            },
          },
        },
        hoverFactor: {
          type: H.Number,
          title: `Hover`,
          min: 0,
          max: 1,
          unit: `x`,
          defaultValue: 1,
          step: 0.1,
          displayStepper: !0,
          description: `Slows down the speed while you are hovering.`,
        },
      }),
      (ft = {
        display: `flex`,
        width: `100%`,
        height: `100%`,
        maxWidth: `100%`,
        maxHeight: `100%`,
        placeItems: `center`,
        margin: 0,
        padding: 0,
        listStyleType: `none`,
        textIndent: `none`,
      }),
      (pt = {
        display: `flex`,
        width: `100%`,
        height: `100%`,
        placeContent: `center`,
        placeItems: `center`,
        flexDirection: `column`,
        color: `#96F`,
        background: `rgba(136, 85, 255, 0.1)`,
        fontSize: 11,
        overflow: `hidden`,
        padding: `20px 20px 30px 20px`,
      }),
      (mt = { fontSize: 32, marginBottom: 10 }),
      (ht = { margin: 0, marginBottom: 10, fontWeight: 600, textAlign: `center` }),
      (gt = { margin: 0, opacity: 0.7, maxWidth: 150, lineHeight: 1.5, textAlign: `center` }),
      (_t = (e, t, n) => Math.min(Math.max(e, t), n)),
      (vt = (e) => typeof e == `number` && !isNaN(e)));
  }))();
}
var bt, xt, St;
function Ct() {
  return (Ct = e(() => {
    (V(),
      G.loadFonts([`FR;InterDisplay-Medium`, `Inter-Bold`, `Inter-BoldItalic`, `Inter-Italic`]),
      (bt = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/ePuN3mCjzajIHnyCdvKBFiZkyY0.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/V3j1L0o5vPFKe26Sw4HcpXCfHo.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/F3kdpd2N0cToWV5huaZjjgM.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/0iDmxkizU9goZoclqIqsV5rvETU.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/r0mv3NegmA0akcQsNFotG32Las.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/iwWTDc49ENF2tCHbqlNARXw6Ug.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/Ii21jnSJkulBKsHHXKlapi7fv9w.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/1K3W8DizY3v4emK8Mb08YHxTbs.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/VgYFWiwsAC5OYxAycRXXvhze58.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/syRNPWzAMIrcJ3wIlPIP43KjQs.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/GIryZETIX4IFypco5pYZONKhJIo.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/H89BbHkbHDzlxZzxi8uPzTsp90.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/ia3uin3hQWqDrVloC1zEtYHWw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/2A4Xx7CngadFGlVV4xrO06OBHY.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/CfMzU8w2e7tHgF4T4rATMPuWosA.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/867QObYax8ANsfX4TGEVU9YiCM.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/Oyn2ZbENFdnW7mt2Lzjk1h9Zb9k.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/cdAe8hgZ1cMyLu9g005pAW3xMo.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/DOfvtmE1UplCq161m6Hj8CSQYg.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/pKRFNWFoZl77qYCAIp84lN1h944.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/tKtBcDnBMevsEEJKdNGhhkLzYo.woff2`,
              weight: `400`,
            },
          ],
        },
      ]),
      (xt = [
        `.framer-FsElw .framer-styles-preset-16zkny:not(.rich-text-wrapper), .framer-FsElw .framer-styles-preset-16zkny.rich-text-wrapper p { --framer-font-family: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'ss01' on, 'ss02' on, 'ss03' on, 'ss04' on, 'ss07' on, 'salt' on; --framer-font-size: 20px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: -0.8px; --framer-line-height: 1.4em; --framer-paragraph-spacing: 0px; --framer-text-alignment: left; --framer-text-background-padding: 0px; --framer-text-color: var(--token-f29541d4-a784-41e4-8dc3-507539dde244, #0a0a0a); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
        `@media (max-width: 1199px) and (min-width: 0px) { .framer-FsElw .framer-styles-preset-16zkny:not(.rich-text-wrapper), .framer-FsElw .framer-styles-preset-16zkny.rich-text-wrapper p { --framer-font-family: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'ss01' on, 'ss02' on, 'ss03' on, 'ss04' on, 'ss07' on, 'salt' on; --framer-font-size: 18px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: -0.8px; --framer-line-height: 1.4em; --framer-paragraph-spacing: 0px; --framer-text-alignment: left; --framer-text-background-padding: 0px; --framer-text-color: var(--token-f29541d4-a784-41e4-8dc3-507539dde244, #0a0a0a); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
      ]),
      (St = `framer-FsElw`));
  }))();
}
var wt, Tt, Et;
function Dt() {
  return (Dt = e(() => {
    (V(),
      G.loadFonts([`FR;InterDisplay-Medium`, `Inter-Bold`, `Inter-BoldItalic`, `Inter-Italic`]),
      (wt = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/ePuN3mCjzajIHnyCdvKBFiZkyY0.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/V3j1L0o5vPFKe26Sw4HcpXCfHo.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/F3kdpd2N0cToWV5huaZjjgM.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/0iDmxkizU9goZoclqIqsV5rvETU.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/r0mv3NegmA0akcQsNFotG32Las.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/iwWTDc49ENF2tCHbqlNARXw6Ug.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/Ii21jnSJkulBKsHHXKlapi7fv9w.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/1K3W8DizY3v4emK8Mb08YHxTbs.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/VgYFWiwsAC5OYxAycRXXvhze58.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/syRNPWzAMIrcJ3wIlPIP43KjQs.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/GIryZETIX4IFypco5pYZONKhJIo.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/H89BbHkbHDzlxZzxi8uPzTsp90.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/ia3uin3hQWqDrVloC1zEtYHWw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/2A4Xx7CngadFGlVV4xrO06OBHY.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/CfMzU8w2e7tHgF4T4rATMPuWosA.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/867QObYax8ANsfX4TGEVU9YiCM.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/Oyn2ZbENFdnW7mt2Lzjk1h9Zb9k.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/cdAe8hgZ1cMyLu9g005pAW3xMo.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/DOfvtmE1UplCq161m6Hj8CSQYg.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/pKRFNWFoZl77qYCAIp84lN1h944.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/tKtBcDnBMevsEEJKdNGhhkLzYo.woff2`,
              weight: `400`,
            },
          ],
        },
      ]),
      (Tt = [
        `.framer-CvsYw .framer-styles-preset-1mtxq02:not(.rich-text-wrapper), .framer-CvsYw .framer-styles-preset-1mtxq02.rich-text-wrapper p { --framer-font-family: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'ss01' on, 'ss02' on, 'ss03' on, 'ss04' on, 'ss07' on, 'salt' on; --framer-font-size: 14px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: -0.03em; --framer-line-height: 1.2em; --framer-paragraph-spacing: 0px; --framer-text-alignment: left; --framer-text-background-padding: 0px; --framer-text-color: var(--token-f29541d4-a784-41e4-8dc3-507539dde244, #0a0a0a); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
      ]),
      (Et = `framer-CvsYw`));
  }))();
}
var Ot, kt, At;
function jt() {
  return (jt = e(() => {
    (V(),
      G.loadFonts([`FR;InterDisplay-Medium`, `Inter-Bold`, `Inter-BoldItalic`, `Inter-Italic`]),
      (Ot = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/ePuN3mCjzajIHnyCdvKBFiZkyY0.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/V3j1L0o5vPFKe26Sw4HcpXCfHo.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/F3kdpd2N0cToWV5huaZjjgM.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/0iDmxkizU9goZoclqIqsV5rvETU.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/r0mv3NegmA0akcQsNFotG32Las.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/iwWTDc49ENF2tCHbqlNARXw6Ug.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/Ii21jnSJkulBKsHHXKlapi7fv9w.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/1K3W8DizY3v4emK8Mb08YHxTbs.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/VgYFWiwsAC5OYxAycRXXvhze58.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/syRNPWzAMIrcJ3wIlPIP43KjQs.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/GIryZETIX4IFypco5pYZONKhJIo.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/H89BbHkbHDzlxZzxi8uPzTsp90.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/ia3uin3hQWqDrVloC1zEtYHWw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/2A4Xx7CngadFGlVV4xrO06OBHY.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/CfMzU8w2e7tHgF4T4rATMPuWosA.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/867QObYax8ANsfX4TGEVU9YiCM.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/Oyn2ZbENFdnW7mt2Lzjk1h9Zb9k.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/cdAe8hgZ1cMyLu9g005pAW3xMo.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/DOfvtmE1UplCq161m6Hj8CSQYg.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/pKRFNWFoZl77qYCAIp84lN1h944.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/tKtBcDnBMevsEEJKdNGhhkLzYo.woff2`,
              weight: `400`,
            },
          ],
        },
      ]),
      (kt = [
        `.framer-2uT9m .framer-styles-preset-kz4is:not(.rich-text-wrapper), .framer-2uT9m .framer-styles-preset-kz4is.rich-text-wrapper p { --framer-font-family: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'ss01' on, 'ss02' on, 'ss03' on, 'ss04' on, 'ss07' on, 'salt' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: -0.02em; --framer-line-height: 1.4em; --framer-paragraph-spacing: 0px; --framer-text-alignment: left; --framer-text-background-padding: 0px; --framer-text-color: var(--token-f29541d4-a784-41e4-8dc3-507539dde244, #0a0a0a); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
      ]),
      (At = `framer-2uT9m`));
  }))();
}
var Mt, Nt, Pt;
function Ft() {
  return (Ft = e(() => {
    (V(),
      G.loadFonts([
        `FR;InterDisplay-SemiBold`,
        `Inter-Black`,
        `Inter-BlackItalic`,
        `Inter-BoldItalic`,
      ]),
      (Mt = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/gazZKZuUEtvr9ULhdA4SprP0AZ0.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/pe8RoujoPxuTZhqoNzYqHX2MXA.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/teGhWnhH3bCqefKGsIsqFy3hK8.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/qQHxgTnEk6Czu1yW4xS82HQWFOk.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/MJ3N6lfN4iP5Um8rJGqLYl03tE.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/PfdOpgzFf7N2Uye9JX7xRKYTgSc.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/0SEEmmWc3vovhaai4RlRQSWRrz0.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/mkY5Sgyq51ik0AMrSBwhm9DJg.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/X5hj6qzcHUYv7h1390c8Rhm6550.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/gQhNpS3tN86g8RcVKYUUaKt2oMQ.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/cugnVhSraaRyANCaUtI5FV17wk.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/5HcVoGak8k5agFJSaKa4floXVu0.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/rZ5DdENNqIdFTIyQQiP5isO7M.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/P2Bw01CtL0b9wqygO0sSVogWbo.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/05KsVHGDmqXSBXM4yRZ65P8i0s.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/ky8ovPukK4dJ1Pxq74qGhOqCYI.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/vvNSqIj42qeQ2bvCRBIWKHscrc.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/3ZmXbBKToJifDV9gwcifVd1tEY.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/FNfhX3dt4ChuLJq2PwdlxHO7PU.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/gcnfba68tfm7qAyrWRCf9r34jg.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/efTfQcBJ53kM2pB1hezSZ3RDUFs.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/H89BbHkbHDzlxZzxi8uPzTsp90.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/ia3uin3hQWqDrVloC1zEtYHWw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/2A4Xx7CngadFGlVV4xrO06OBHY.woff2`,
              weight: `700`,
            },
          ],
        },
      ]),
      (Nt = [
        `.framer-N30cH .framer-styles-preset-txvzxa:not(.rich-text-wrapper), .framer-N30cH .framer-styles-preset-txvzxa.rich-text-wrapper h1 { --framer-font-family: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold: "Inter", sans-serif; --framer-font-family-bold-italic: "Inter", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'ss01' on, 'ss02' on, 'ss03' on, 'ss04' on, 'ss07' on, 'salt' on; --framer-font-size: 84px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 900; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 700; --framer-letter-spacing: -5px; --framer-line-height: 100%; --framer-paragraph-spacing: 40px; --framer-text-alignment: left; --framer-text-background-padding: 6px; --framer-text-color: var(--token-f29541d4-a784-41e4-8dc3-507539dde244, #0a0a0a); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
        `@media (max-width: 1199px) and (min-width: 810px) { .framer-N30cH .framer-styles-preset-txvzxa:not(.rich-text-wrapper), .framer-N30cH .framer-styles-preset-txvzxa.rich-text-wrapper h1 { --framer-font-family: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold: "Inter", sans-serif; --framer-font-family-bold-italic: "Inter", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'ss01' on, 'ss02' on, 'ss03' on, 'ss04' on, 'ss07' on, 'salt' on; --framer-font-size: 60px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 900; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 700; --framer-letter-spacing: -3px; --framer-line-height: 1em; --framer-paragraph-spacing: 40px; --framer-text-alignment: left; --framer-text-background-padding: 6px; --framer-text-color: var(--token-f29541d4-a784-41e4-8dc3-507539dde244, #0a0a0a); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
        `@media (max-width: 809px) and (min-width: 0px) { .framer-N30cH .framer-styles-preset-txvzxa:not(.rich-text-wrapper), .framer-N30cH .framer-styles-preset-txvzxa.rich-text-wrapper h1 { --framer-font-family: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold: "Inter", sans-serif; --framer-font-family-bold-italic: "Inter", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'ss01' on, 'ss02' on, 'ss03' on, 'ss04' on, 'ss07' on, 'salt' on; --framer-font-size: 50px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 900; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 700; --framer-letter-spacing: -2px; --framer-line-height: 1em; --framer-paragraph-spacing: 0px; --framer-text-alignment: left; --framer-text-background-padding: 6px; --framer-text-color: var(--token-f29541d4-a784-41e4-8dc3-507539dde244, #0a0a0a); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
      ]),
      (Pt = `framer-N30cH`));
  }))();
}
function It(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Lt, Rt, zt, Bt, Vt, Ht, Ut, Wt, Gt, Kt, qt, Jt, Yt, Xt, Zt, Qt, $t;
function en() {
  return (en = e(() => {
    (v(),
      V(),
      O(),
      t(),
      jt(),
      (Lt = B(w.div)),
      (Rt = { knCGSm02g: { hover: !0, pressed: !0 } }),
      (zt = [`knCGSm02g`, `z8lMIfmYo`, `I8JmDDdWw`, `ovu7BmwFo`, `mIrLQKHpB`]),
      (Bt = `framer-jOWAJ`),
      (Vt = {
        I8JmDDdWw: `framer-v-150bki5`,
        knCGSm02g: `framer-v-kcvnkn`,
        mIrLQKHpB: `framer-v-14v2iff`,
        ovu7BmwFo: `framer-v-tqvb4d`,
        z8lMIfmYo: `framer-v-82ldr`,
      }),
      (Ht = { damping: 60, delay: 0, mass: 1, stiffness: 500, type: `spring` }),
      (Ut = ({ value: e, children: t }) => {
        let n = o(T),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ g(T.Provider, { value: i, children: t });
      }),
      (Wt = { delay: 0, duration: 1, ease: [0, 0, 1, 1], type: `tween` }),
      (Gt = {
        opacity: 1,
        rotate: 360,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 0,
      }),
      (Kt = (e, t) => `translateX(-50%) ${t}`),
      (qt = w.create(i)),
      (Jt = {
        Default: `knCGSm02g`,
        Disabled: `I8JmDDdWw`,
        Error: `ovu7BmwFo`,
        Loading: `z8lMIfmYo`,
        Success: `mIrLQKHpB`,
      }),
      (Yt = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Jt[r.variant] ?? r.variant ?? `knCGSm02g`,
      })),
      (Xt = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Zt = /*#__PURE__*/ _(function (e, t) {
        let r = x(null),
          a = t ?? r,
          o = n(),
          { activeLocale: s, setLocale: c } = U();
        q();
        let { style: l, className: u, layoutId: d, variant: f, ...p } = Yt(e),
          {
            baseVariant: m,
            classNames: _,
            clearLoadingGesture: v,
            gestureHandlers: y,
            gestureVariant: b,
            isLoading: ee,
            setGestureState: S,
            setVariant: C,
            variants: te,
          } = ne({
            cycleOrder: zt,
            defaultVariant: `knCGSm02g`,
            enabledGestures: Rt,
            ref: a,
            variant: f,
            variantClassNames: Vt,
          }),
          T = Xt(e, te),
          E = L(Bt, At),
          O = () => m === `z8lMIfmYo`;
        return /*#__PURE__*/ g(D, {
          id: d ?? o,
          children: /*#__PURE__*/ g(qt, {
            animate: te,
            initial: !1,
            children: /*#__PURE__*/ g(Ut, {
              value: Ht,
              children: /*#__PURE__*/ h(w.button, {
                ...p,
                ...y,
                className: L(E, `framer-kcvnkn`, u, _),
                "data-border": !0,
                "data-framer-name": `Default`,
                "data-reset": `button`,
                layoutDependency: T,
                layoutId: `knCGSm02g`,
                ref: a,
                style: {
                  "--border-bottom-width": `1px`,
                  "--border-color": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                  "--border-left-width": `1px`,
                  "--border-right-width": `1px`,
                  "--border-style": `solid`,
                  "--border-top-width": `1px`,
                  backgroundColor: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                  borderBottomLeftRadius: 100,
                  borderBottomRightRadius: 100,
                  borderTopLeftRadius: 100,
                  borderTopRightRadius: 100,
                  opacity: 1,
                  ...l,
                },
                variants: {
                  "knCGSm02g-hover": {
                    backgroundColor: `var(--token-68ad9c5e-c575-402d-a1b5-a8755b70dbce, rgb(233, 232, 229))`,
                    opacity: 1,
                  },
                  "knCGSm02g-pressed": {
                    backgroundColor: `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                    opacity: 1,
                  },
                  I8JmDDdWw: { opacity: 0.5 },
                  mIrLQKHpB: { opacity: 1 },
                  ovu7BmwFo: {
                    "--border-bottom-width": `0px`,
                    "--border-left-width": `0px`,
                    "--border-right-width": `0px`,
                    "--border-top-width": `0px`,
                    backgroundColor: `var(--token-67ae1bcd-3120-4d2d-aa47-a9c62575b62b, rgba(255, 0, 38, 0.15))`,
                    opacity: 1,
                  },
                },
                ...It(
                  {
                    "knCGSm02g-hover": { "data-framer-name": void 0 },
                    "knCGSm02g-pressed": { "data-framer-name": void 0 },
                    I8JmDDdWw: { "data-framer-name": `Disabled` },
                    mIrLQKHpB: { "data-framer-name": `Success` },
                    ovu7BmwFo: { "data-framer-name": `Error` },
                    z8lMIfmYo: { "data-framer-name": `Loading` },
                  },
                  m,
                  b
                ),
                children: [
                  /*#__PURE__*/ g(Ut, {
                    value: Ht,
                    ...It({ ovu7BmwFo: { value: void 0 } }, m, b),
                    children: /*#__PURE__*/ g(j, {
                      __fromCanvasComponent: !0,
                      children: /*#__PURE__*/ g(i, {
                        children: /*#__PURE__*/ g(w.p, {
                          className: `framer-styles-preset-kz4is`,
                          "data-styles-preset": `YrK0iTyFl`,
                          style: {
                            "--framer-text-color": `var(--extracted-r6o4lv, var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10)))`,
                          },
                          children: `Send a Message`,
                        }),
                      }),
                      className: `framer-1dxwtam`,
                      fonts: [`Inter`],
                      layoutDependency: T,
                      layoutId: `CR0fTk3z0`,
                      style: {
                        "--extracted-r6o4lv": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                        "--framer-paragraph-spacing": `0px`,
                      },
                      variants: {
                        "knCGSm02g-hover": {
                          "--extracted-r6o4lv": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                        },
                        "knCGSm02g-pressed": {
                          "--extracted-r6o4lv": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                        },
                        I8JmDDdWw: {
                          "--extracted-r6o4lv": `var(--token-bbb602f6-358c-48d0-aed5-979534cdc97b, rgb(43, 43, 43))`,
                        },
                        ovu7BmwFo: {
                          "--extracted-r6o4lv": `var(--token-aacc1a20-8b57-48bb-8ac4-bdbac7db300a, rgb(255, 36, 36))`,
                        },
                      },
                      verticalAlignment: `top`,
                      withExternalLayout: !0,
                      ...It(
                        {
                          "knCGSm02g-hover": {
                            children: /*#__PURE__*/ g(i, {
                              children: /*#__PURE__*/ g(w.p, {
                                className: `framer-styles-preset-kz4is`,
                                "data-styles-preset": `YrK0iTyFl`,
                                style: {
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                },
                                children: `Send a Message`,
                              }),
                            }),
                          },
                          "knCGSm02g-pressed": {
                            children: /*#__PURE__*/ g(i, {
                              children: /*#__PURE__*/ g(w.p, {
                                className: `framer-styles-preset-kz4is`,
                                "data-styles-preset": `YrK0iTyFl`,
                                style: {
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                },
                                children: `Send a Message`,
                              }),
                            }),
                          },
                          I8JmDDdWw: {
                            children: /*#__PURE__*/ g(i, {
                              children: /*#__PURE__*/ g(w.p, {
                                className: `framer-styles-preset-kz4is`,
                                "data-styles-preset": `YrK0iTyFl`,
                                style: {
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-bbb602f6-358c-48d0-aed5-979534cdc97b, rgb(43, 43, 43)))`,
                                },
                                children: `Send a Message`,
                              }),
                            }),
                          },
                          mIrLQKHpB: {
                            children: /*#__PURE__*/ g(i, {
                              children: /*#__PURE__*/ g(w.p, {
                                className: `framer-styles-preset-kz4is`,
                                "data-styles-preset": `YrK0iTyFl`,
                                children: `Thank You !`,
                              }),
                            }),
                          },
                          ovu7BmwFo: {
                            children: /*#__PURE__*/ g(i, {
                              children: /*#__PURE__*/ g(w.p, {
                                className: `framer-styles-preset-kz4is`,
                                "data-styles-preset": `YrK0iTyFl`,
                                style: {
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-aacc1a20-8b57-48bb-8ac4-bdbac7db300a, rgb(255, 36, 36)))`,
                                },
                                children: `Something went wrong`,
                              }),
                            }),
                          },
                        },
                        m,
                        b
                      ),
                    }),
                  }),
                  O() &&
                    /*#__PURE__*/ g(w.div, {
                      className: `framer-1sebf6o`,
                      "data-framer-name": `Spinner`,
                      layoutDependency: T,
                      layoutId: `kFvdah6uv`,
                      style: {
                        mask: `url('https://framerusercontent.com/images/pGiXYozQ3mE4cilNOItfe2L2fUA.svg?width=20&height=20') alpha no-repeat center / cover add`,
                        WebkitMask: `url('https://framerusercontent.com/images/pGiXYozQ3mE4cilNOItfe2L2fUA.svg?width=20&height=20') alpha no-repeat center / cover add`,
                      },
                      children: /*#__PURE__*/ g(Lt, {
                        __framer__loop: Gt,
                        __framer__loopEffectEnabled: !0,
                        __framer__loopRepeatDelay: 0,
                        __framer__loopRepeatType: `loop`,
                        __framer__loopTransition: Wt,
                        __perspectiveFX: !1,
                        __smartComponentFX: !0,
                        __targetOpacity: 1,
                        className: `framer-1mlxp93`,
                        "data-framer-name": `Conic`,
                        layoutDependency: T,
                        layoutId: `RCC8fn3RT`,
                        style: {
                          background: `conic-gradient(from 0deg at 50% 50%, rgba(255, 255, 255, 0) 7.208614864864882deg, rgb(0, 0, 0) 342deg)`,
                          mask: `none`,
                          WebkitMask: `none`,
                        },
                        variants: {
                          z8lMIfmYo: {
                            mask: `url('https://framerusercontent.com/images/pGiXYozQ3mE4cilNOItfe2L2fUA.svg?width=20&height=20') alpha no-repeat center / cover add`,
                            WebkitMask: `url('https://framerusercontent.com/images/pGiXYozQ3mE4cilNOItfe2L2fUA.svg?width=20&height=20') alpha no-repeat center / cover add`,
                          },
                        },
                        children: /*#__PURE__*/ g(w.div, {
                          className: `framer-xpvr31`,
                          "data-framer-name": `Rounding`,
                          layoutDependency: T,
                          layoutId: `eonKltW8y`,
                          style: {
                            backgroundColor: `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(0, 0, 0))`,
                            borderBottomLeftRadius: 1,
                            borderBottomRightRadius: 1,
                            borderTopLeftRadius: 1,
                            borderTopRightRadius: 1,
                          },
                          transformTemplate: Kt,
                        }),
                      }),
                    }),
                  /*#__PURE__*/ g(w.div, {
                    className: `framer-1ttzc72`,
                    layoutDependency: T,
                    layoutId: `tPZPr3ybk`,
                    style: {
                      backgroundColor: `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(0, 0, 0))`,
                      borderBottomLeftRadius: `50%`,
                      borderBottomRightRadius: `50%`,
                      borderTopLeftRadius: `50%`,
                      borderTopRightRadius: `50%`,
                    },
                    transformTemplate: Kt,
                    variants: {
                      "knCGSm02g-hover": {
                        backgroundColor: `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                      },
                      mIrLQKHpB: {
                        backgroundColor: `var(--token-58773525-ff09-4bcb-8c8e-542df27cf2f8, rgb(0, 128, 81))`,
                      },
                    },
                    ...It({ "knCGSm02g-hover": { transformTemplate: void 0 } }, m, b),
                  }),
                ],
              }),
            }),
          }),
        });
      })),
      (Qt = [
        `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
        `.framer-jOWAJ.framer-mq2j0q, .framer-jOWAJ .framer-mq2j0q { display: block; }`,
        `.framer-jOWAJ.framer-kcvnkn { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: center; overflow: hidden; padding: 10px 32px 10px 32px; position: relative; width: min-content; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-jOWAJ .framer-1dxwtam { flex: none; height: auto; overflow: visible; position: relative; white-space: pre; width: auto; }`,
        `.framer-jOWAJ .framer-1sebf6o { aspect-ratio: 1 / 1; flex: none; gap: 10px; height: var(--framer-aspect-ratio-supported, 20px); overflow: hidden; position: relative; width: 20px; }`,
        `.framer-jOWAJ .framer-1mlxp93 { bottom: 0px; flex: none; left: 0px; overflow: visible; position: absolute; right: 0px; top: 0px; }`,
        `.framer-jOWAJ .framer-xpvr31 { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 2px); left: 50%; overflow: visible; position: absolute; top: 0px; width: 2px; }`,
        `.framer-jOWAJ .framer-1ttzc72 { aspect-ratio: 1 / 1; bottom: -165px; flex: none; height: var(--framer-aspect-ratio-supported, 155px); left: 50%; overflow: hidden; position: absolute; width: 155px; will-change: var(--framer-will-change-override, transform); z-index: 1; }`,
        `.framer-jOWAJ.framer-v-82ldr.framer-kcvnkn, .framer-jOWAJ.framer-v-150bki5.framer-kcvnkn, .framer-jOWAJ.framer-v-tqvb4d.framer-kcvnkn, .framer-jOWAJ.framer-v-14v2iff.framer-kcvnkn { cursor: unset; }`,
        `.framer-jOWAJ.framer-v-82ldr .framer-1dxwtam { order: 0; }`,
        `.framer-jOWAJ.framer-v-82ldr .framer-1sebf6o { order: 1; }`,
        `.framer-jOWAJ.framer-v-82ldr .framer-1mlxp93 { overflow: hidden; }`,
        `.framer-jOWAJ.framer-v-82ldr .framer-1ttzc72 { order: 2; }`,
        `.framer-jOWAJ.framer-v-kcvnkn.hover .framer-1dxwtam { z-index: 4; }`,
        `.framer-jOWAJ.framer-v-kcvnkn.hover .framer-1ttzc72 { bottom: unset; height: var(--framer-aspect-ratio-supported, 292px); left: -56px; right: -57px; top: -137px; width: unset; }`,
        ...kt,
        `.framer-jOWAJ[data-border="true"]::after, .framer-jOWAJ [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; pointer-events: none; }`,
      ]),
      ($t = M(Zt, Qt, `framer-jOWAJ`)),
      ($t.displayName = `Button Form`),
      ($t.defaultProps = { height: 42, width: 179 }),
      P($t, {
        variant: {
          options: [`knCGSm02g`, `z8lMIfmYo`, `I8JmDDdWw`, `ovu7BmwFo`, `mIrLQKHpB`],
          optionTitles: [`Default`, `Loading`, `Disabled`, `Error`, `Success`],
          title: `Variant`,
          type: H.Enum,
        },
      }),
      z(
        $t,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `../../assets/fonts/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `../../assets/fonts/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `../../assets/fonts/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `../../assets/fonts/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `../../assets/fonts/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `../../assets/fonts/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...I(Ot),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
var tn, nn, rn;
function an() {
  return (an = e(() => {
    (v(),
      t(),
      (tn = {
        width: `100%`,
        height: `100%`,
        display: `flex`,
        justifyContent: `center`,
        alignItems: `center`,
      }),
      (nn = {
        ...tn,
        borderRadius: 6,
        background: `rgba(149, 149, 149, 0.1)`,
        border: `1px dashed rgba(149, 149, 149, 0.15)`,
        color: `#a5a5a5`,
        flexDirection: `column`,
      }),
      (rn = /*#__PURE__*/ _((e, t) => /*#__PURE__*/ g(`div`, { style: nn, ref: t }))));
  }))();
}
function on() {
  return (on = e(() => {
    an();
  }))();
}
var sn, cn, ln, un;
function dn() {
  return (dn = e(() => {
    ((ln = (e) => (
      sn ||
        ((sn = /* @__PURE__ */ new Map([
          [
            `bold`,
            /* @__PURE__ */ e.createElement(
              e.Fragment,
              null,
              /* @__PURE__ */ e.createElement(`path`, {
                d: `M222.14,105.85l-80-80a20,20,0,0,0-28.28,0l-80,80A19.86,19.86,0,0,0,28,120v96a12,12,0,0,0,12,12h64a12,12,0,0,0,12-12V164h24v52a12,12,0,0,0,12,12h64a12,12,0,0,0,12-12V120A19.86,19.86,0,0,0,222.14,105.85ZM204,204H164V152a12,12,0,0,0-12-12H104a12,12,0,0,0-12,12v52H52V121.65l76-76,76,76Z`,
              })
            ),
          ],
          [
            `duotone`,
            /* @__PURE__ */ e.createElement(
              e.Fragment,
              null,
              /* @__PURE__ */ e.createElement(`path`, {
                d: `M216,120v96H152V152H104v64H40V120a8,8,0,0,1,2.34-5.66l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,216,120Z`,
                opacity: `0.2`,
              }),
              /* @__PURE__ */ e.createElement(`path`, {
                d: `M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z`,
              })
            ),
          ],
          [
            `fill`,
            /* @__PURE__ */ e.createElement(
              e.Fragment,
              null,
              /* @__PURE__ */ e.createElement(`path`, {
                d: `M224,120v96a8,8,0,0,1-8,8H160a8,8,0,0,1-8-8V164a4,4,0,0,0-4-4H108a4,4,0,0,0-4,4v52a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V120a16,16,0,0,1,4.69-11.31l80-80a16,16,0,0,1,22.62,0l80,80A16,16,0,0,1,224,120Z`,
              })
            ),
          ],
          [
            `light`,
            /* @__PURE__ */ e.createElement(
              e.Fragment,
              null,
              /* @__PURE__ */ e.createElement(`path`, {
                d: `M217.9,110.1l-80-80a14,14,0,0,0-19.8,0l-80,80A13.92,13.92,0,0,0,34,120v96a6,6,0,0,0,6,6h64a6,6,0,0,0,6-6V158h36v58a6,6,0,0,0,6,6h64a6,6,0,0,0,6-6V120A13.92,13.92,0,0,0,217.9,110.1ZM210,210H158V152a6,6,0,0,0-6-6H104a6,6,0,0,0-6,6v58H46V120a2,2,0,0,1,.58-1.42l80-80a2,2,0,0,1,2.84,0l80,80A2,2,0,0,1,210,120Z`,
              })
            ),
          ],
          [
            `regular`,
            /* @__PURE__ */ e.createElement(
              e.Fragment,
              null,
              /* @__PURE__ */ e.createElement(`path`, {
                d: `M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z`,
              })
            ),
          ],
          [
            `thin`,
            /* @__PURE__ */ e.createElement(
              e.Fragment,
              null,
              /* @__PURE__ */ e.createElement(`path`, {
                d: `M216.49,111.51l-80-80a12,12,0,0,0-17,0l-80,80A12,12,0,0,0,36,120v96a4,4,0,0,0,4,4h64a4,4,0,0,0,4-4V156h40v60a4,4,0,0,0,4,4h64a4,4,0,0,0,4-4V120A12,12,0,0,0,216.49,111.51ZM212,212H156V152a4,4,0,0,0-4-4H104a4,4,0,0,0-4,4v60H44V120a4,4,0,0,1,1.17-2.83l80-80a4,4,0,0,1,5.66,0l80,80A4,4,0,0,1,212,120Z`,
              })
            ),
          ],
        ])),
        (cn = e.forwardRef((t, n) =>
          /* @__PURE__ */ e.createElement(`g`, { ref: n, ...t }, sn.get(t.weight))
        ))),
      cn
    )),
      (un = ln));
  }))();
}
function fn(e, t, n = ``, r, i) {
  let a = c(() => {
    if (n == null || n?.length === 0) return null;
    let t = n.toLowerCase().replace(/-|\s/g, ``);
    return i[t] ?? mn(e, t);
  }, [r, n]);
  return t ? r : a;
}
var pn, mn;
function hn() {
  return (hn = e(() => {
    (t(),
      V(),
      (pn = {
        onClick: { type: H.EventHandler },
        onMouseDown: { type: H.EventHandler },
        onMouseUp: { type: H.EventHandler },
        onMouseEnter: { type: H.EventHandler },
        onMouseLeave: { type: H.EventHandler },
      }),
      (mn = (e, t) => e.find((e) => e.toLowerCase().includes(t))));
  }))();
}
function gn() {
  return (gn = e(() => {
    hn();
  }))();
}
function Y(e) {
  let {
      color: t,
      selectByList: n,
      iconSearch: r,
      iconSelection: i,
      onClick: o,
      onMouseDown: s,
      onMouseUp: c,
      onMouseEnter: l,
      onMouseLeave: u,
      weight: f,
      mirrored: p,
    } = e,
    m = x(!1),
    h = fn(_n, n, r, i, bn),
    [_, v] = y(h === `Home` ? un(a) : null);
  async function b() {
    try {
      let e = await import(
        /* webpackIgnore: true */
        `${vn}${h}.js@0.0.57`
      );
      m.current && v(e.default(a));
    } catch {
      m.current && v(null);
    }
  }
  d(
    () => (
      (m.current = !0),
      b(),
      () => {
        m.current = !1;
      }
    ),
    [h]
  );
  let ee = le.current() === le.canvas ? /*#__PURE__*/ g(rn, {}) : null;
  return /*#__PURE__*/ g(w.div, {
    style: { display: `contents` },
    onClick: o,
    onMouseEnter: l,
    onMouseLeave: u,
    onMouseDown: s,
    onMouseUp: c,
    children: _
      ? /*#__PURE__*/ g(`svg`, {
          xmlns: `http://www.w3.org/2000/svg`,
          viewBox: `0 0 256 256`,
          style: {
            userSelect: `none`,
            width: `100%`,
            height: `100%`,
            display: `inline-block`,
            fill: t,
            color: t,
            flexShrink: 0,
            transform: p ? `scale(-1, 1)` : void 0,
          },
          focusable: `false`,
          color: t,
          children: /*#__PURE__*/ g(_, { color: t, weight: f }),
        })
      : ee,
  });
}
var _n, vn, yn, bn;
function xn() {
  return (xn = e(() => {
    (v(),
      t(),
      V(),
      O(),
      on(),
      dn(),
      gn(),
      (_n =
        /* @__PURE__ */ `Acorn.AddressBook.AddressBookTabs.AirTrafficControl.Airplane.AirplaneInFlight.AirplaneLanding.AirplaneTakeoff.AirplaneTaxiing.AirplaneTilt.Airplay.Alarm.Alien.AlignBottom.AlignBottomSimple.AlignCenterVertical.AlignLeft.AlignLeftSimple.AlignRight.AlignRightSimple.AlignTop.AlignTopSimple.AmazonLogo.Ambulance.Anchor.AnchorSimple.AndroidLogo.Angle.AngularLogo.Aperture.AppStoreLogo.AppWindow.AppleLogo.ApplePodcastsLogo.ApproximateEquals.Archive.ArchiveBox.ArchiveTray.Armchair.ArrowArcLeft.ArrowArcRight.ArrowBendDownLeft.ArrowBendDownRight.ArrowBendLeftDown.ArrowBendLeftUp.ArrowBendRightDown.ArrowBendRightUp.ArrowBendUpLeft.ArrowBendUpRight.ArrowCircleDown.ArrowCircleDownLeft.ArrowCircleDownRight.ArrowCircleLeft.ArrowCircleRight.ArrowCircleUp.ArrowCircleUpLeft.ArrowCircleUpRight.ArrowClockwise.ArrowDown.ArrowDownLeft.ArrowDownRight.ArrowElbowDownLeft.ArrowElbowDownRight.ArrowElbowLeft.ArrowElbowLeftDown.ArrowElbowLeftUp.ArrowElbowRight.ArrowElbowRightDown.ArrowElbowRightUp.ArrowElbowUpLeft.ArrowElbowUpRight.ArrowFatDown.ArrowFatLeft.ArrowFatLineDown.ArrowFatLineLeft.ArrowFatLineRight.ArrowFatLineUp.ArrowFatLinesDown.ArrowFatLinesLeft.ArrowFatLinesRight.ArrowFatLinesUp.ArrowFatRight.ArrowFatUp.ArrowLeft.ArrowLineDown.ArrowLineDownLeft.ArrowLineDownRight.ArrowLineLeft.ArrowLineRight.ArrowLineUp.ArrowLineUpLeft.ArrowLineUpRight.ArrowRight.ArrowSquareDown.ArrowSquareDownLeft.ArrowSquareDownRight.ArrowSquareIn.ArrowSquareLeft.ArrowSquareOut.ArrowSquareRight.ArrowSquareUp.ArrowSquareUpLeft.ArrowSquareUpRight.ArrowUDownLeft.ArrowUDownRight.ArrowULeftDown.ArrowULeftUp.ArrowURightDown.ArrowURightUp.ArrowUUpLeft.ArrowUUpRight.ArrowUp.ArrowUpLeft.ArrowUpRight.ArrowsClockwise.ArrowsDownUp.ArrowsHorizontal.ArrowsIn.ArrowsInCardinal.ArrowsInLineVertical.ArrowsInSimple.ArrowsLeftRight.ArrowsMerge.ArrowsOut.ArrowsOutCardinal.ArrowsOutSimple.ArrowsSplit.ArrowsVertical.Article.ArticleMedium.ArticleNyTimes.Asclepius.Asterisk.AsteriskSimple.At.Atom.Avocado.Axe.Baby.BabyCarriage.Backpack.Backspace.Bag.BagSimple.Balloon.Bandaids.Bank.Barbell.Barcode.Barn.Barricade.Baseball.BaseballCap.BaseballHelmet.Basket.Basketball.Bathtub.BatteryCharging.BatteryEmpty.BatteryFull.BatteryHigh.BatteryLow.BatteryMedium.BatteryPlus.BatteryPlusVertical.BatteryVerticalEmpty.BatteryVerticalFull.BatteryVerticalHigh.BatteryVerticalLow.BatteryWarning.BeachBall.Beanie.Bed.BeerBottle.BeerStein.BehanceLogo.Bell.BellRinging.BellSimple.BellSimpleRinging.BellSimpleSlash.BellSimpleZ.BellSlash.BellZ.Belt.BezierCurve.Bicycle.Binary.Binoculars.Biohazard.Bird.Blueprint.Bluetooth.BluetoothConnected.BluetoothSlash.BluetoothX.Boat.Bomb.Bone.Book.BookBookmark.BookOpen.BookOpenText.BookOpenUser.BookUser.Bookmark.BookmarkSimple.Bookmarks.BookmarksSimple.Books.Boot.Boules.BoundingBox.BowlFood.BowlSteam.BowlingBall.BoxArrowDown.BoxArrowUp.BoxingGlove.BracketsAngle.BracketsCurly.BracketsRound.BracketsSquare.Brain.Brandy.Bread.Bridge.Briefcase.BriefcaseMetal.Broadcast.Broom.Browser.Browsers.Bug.BugBeetle.BugDroid.Building.BuildingApartment.BuildingOffice.Buildings.Bulldozer.Bus.Butterfly.CableCar.Cactus.Cake.Calculator.Calendar.CalendarBlank.CalendarCheck.CalendarDot.CalendarDots.CalendarHeart.CalendarMinus.CalendarPlus.CalendarSlash.CalendarStar.CalendarX.CallBell.Camera.CameraPlus.CameraRotate.CameraSlash.Campfire.Car.CarBattery.CarProfile.CarSimple.Cardholder.Cards.CardsThree.CaretCircleDoubleUp.CaretCircleDown.CaretCircleLeft.CaretCircleRight.CaretCircleUp.CaretCircleUpDown.CaretDoubleDown.CaretDoubleLeft.CaretDoubleRight.CaretDoubleUp.CaretDown.CaretLeft.CaretLineDown.CaretLineLeft.CaretLineRight.CaretLineUp.CaretRight.CaretUp.CaretUpDown.Carrot.CashRegister.CassetteTape.CastleTurret.Cat.CellSignalFull.CellSignalHigh.CellSignalLow.CellSignalMedium.CellSignalNone.CellSignalSlash.CellSignalX.CellTower.Certificate.Chair.Chalkboard.ChalkboardSimple.ChalkboardTeacher.Champagne.ChargingStation.ChartBar.ChartBarHorizontal.ChartDonut.ChartLine.ChartLineDown.ChartLineUp.ChartPie.ChartPieSlice.ChartPolar.ChartScatter.Chat.ChatCentered.ChatCenteredDots.ChatCenteredSlash.ChatCenteredText.ChatCircle.ChatCircleDots.ChatCircleSlash.ChatCircleText.ChatDots.ChatSlash.ChatTeardrop.ChatTeardropDots.ChatTeardropSlash.ChatTeardropText.ChatText.Chats.ChatsCircle.ChatsTeardrop.Check.CheckCircle.CheckFat.CheckSquare.CheckSquareOffset.Checkerboard.Checks.Cheers.Cheese.ChefHat.Cherries.Church.Cigarette.CigaretteSlash.Circle.CircleDashed.CircleHalf.CircleHalfTilt.CircleNotch.CirclesFour.CirclesThree.CirclesThreePlus.Circuitry.City.Clipboard.ClipboardText.Clock.ClockAfternoon.ClockClockwise.ClockCountdown.ClockUser.ClosedCaptioning.Cloud.CloudArrowDown.CloudArrowUp.CloudCheck.CloudFog.CloudLightning.CloudMoon.CloudRain.CloudSlash.CloudSnow.CloudSun.CloudWarning.CloudX.Clover.Club.CoatHanger.CodaLogo.Code.CodeBlock.CodeSimple.CodepenLogo.CodesandboxLogo.Coffee.CoffeeBean.Coin.CoinVertical.Coins.Columns.ColumnsPlusLeft.ColumnsPlusRight.Command.Compass.CompassRose.CompassTool.ComputerTower.Confetti.ContactlessPayment.Control.Cookie.CookingPot.Copy.CopySimple.Copyleft.Copyright.CornersIn.CornersOut.Couch.CourtBasketball.Cow.CowboyHat.Cpu.Crane.CraneTower.CreditCard.Cricket.Crop.Cross.Crosshair.CrosshairSimple.Crown.CrownCross.CrownSimple.Cube.CubeFocus.CubeTransparent.CurrencyBtc.CurrencyCircleDollar.CurrencyCny.CurrencyDollar.CurrencyDollarSimple.CurrencyEth.CurrencyEur.CurrencyGbp.CurrencyInr.CurrencyJpy.CurrencyKrw.CurrencyKzt.CurrencyNgn.CurrencyRub.Cursor.CursorClick.CursorText.Cylinder.Database.Desk.Desktop.DesktopTower.Detective.DevToLogo.DeviceMobile.DeviceMobileCamera.DeviceMobileSlash.DeviceMobileSpeaker.DeviceRotate.DeviceTablet.DeviceTabletCamera.DeviceTabletSpeaker.Devices.Diamond.DiamondsFour.DiceFive.DiceFour.DiceOne.DiceSix.DiceThree.DiceTwo.Disc.DiscoBall.DiscordLogo.Divide.Dna.Dog.Door.DoorOpen.Dot.DotOutline.DotsNine.DotsSix.DotsSixVertical.DotsThree.DotsThreeCircle.DotsThreeOutline.DotsThreeVertical.Download.DownloadSimple.Dress.Dresser.DribbbleLogo.Drone.Drop.DropHalf.DropHalfBottom.DropSimple.DropSlash.DropboxLogo.Ear.EarSlash.Egg.EggCrack.Eject.EjectSimple.Elevator.Empty.Engine.Envelope.EnvelopeOpen.EnvelopeSimple.EnvelopeSimpleOpen.Equalizer.Equals.Eraser.EscalatorDown.EscalatorUp.Exam.ExclamationMark.Exclude.ExcludeSquare.Export.Eye.EyeClosed.EyeSlash.Eyedropper.EyedropperSample.Eyeglasses.Eyes.FaceMask.FacebookLogo.Factory.Faders.FadersHorizontal.FalloutShelter.Fan.Farm.FastForward.FastForwardCircle.Feather.FediverseLogo.FigmaLogo.File.FileArchive.FileArrowDown.FileArrowUp.FileAudio.FileC.FileCloud.FileCode.FileCpp.FileCss.FileCsv.FileDashed.FileDoc.FileHtml.FileImage.FileIni.FileJpg.FileJs.FileJsx.FileLock.FileMagnifyingGlass.FileMd.FileMinus.FilePdf.FilePlus.FilePng.FilePpt.FilePy.FileRs.FileSql.FileSvg.FileText.FileTs.FileTsx.FileTxt.FileVideo.FileVue.FileX.FileXls.FileZip.Files.FilmReel.FilmScript.FilmSlate.FilmStrip.Fingerprint.FingerprintSimple.FinnTheHuman.Fire.FireExtinguisher.FireSimple.FireTruck.FirstAid.FirstAidKit.Fish.FishSimple.Flag.FlagBanner.FlagBannerFold.FlagCheckered.FlagPennant.Flame.Flashlight.Flask.FlipHorizontal.FlipVertical.FloppyDisk.FloppyDiskBack.FlowArrow.Flower.FlowerLotus.FlowerTulip.FlyingSaucer.Folder.FolderDashed.FolderLock.FolderMinus.FolderNotch.FolderNotchMinus.FolderNotchOpen.FolderNotchPlus.FolderOpen.FolderPlus.FolderSimple.FolderSimpleDashed.FolderSimpleLock.FolderSimpleMinus.FolderSimplePlus.FolderSimpleStar.FolderSimpleUser.FolderStar.FolderUser.Folders.Football.FootballHelmet.Footprints.ForkKnife.FourK.FrameCorners.FramerLogo.Function.Funnel.FunnelSimple.FunnelSimpleX.FunnelX.GameController.Garage.GasCan.GasPump.Gauge.Gavel.Gear.GearFine.GearSix.GenderFemale.GenderIntersex.GenderMale.GenderNeuter.GenderNonbinary.GenderTransgender.Ghost.Gif.Gift.GitBranch.GitCommit.GitDiff.GitFork.GitMerge.GitPullRequest.GithubLogo.GitlabLogo.GitlabLogoSimple.Globe.GlobeHemisphereEast.GlobeHemisphereWest.GlobeSimple.GlobeSimpleX.GlobeStand.GlobeX.Goggles.Golf.GoodreadsLogo.GoogleCardboardLogo.GoogleChromeLogo.GoogleDriveLogo.GoogleLogo.GooglePhotosLogo.GooglePlayLogo.GooglePodcastsLogo.Gps.GpsFix.GpsSlash.Gradient.GraduationCap.Grains.GrainsSlash.Graph.GraphicsCard.GreaterThan.GreaterThanOrEqual.GridFour.GridNine.Guitar.HairDryer.Hamburger.Hammer.Hand.HandArrowDown.HandArrowUp.HandCoins.HandDeposit.HandEye.HandFist.HandGrabbing.HandHeart.HandPalm.HandPeace.HandPointing.HandSoap.HandSwipeLeft.HandSwipeRight.HandTap.HandWaving.HandWithdraw.Handbag.HandbagSimple.HandsClapping.HandsPraying.Handshake.HardDrive.HardDrives.HardHat.Hash.HashStraight.HeadCircuit.Headlights.Headphones.Headset.Heart.HeartBreak.HeartHalf.HeartStraight.HeartStraightBreak.Heartbeat.Hexagon.HighDefinition.HighHeel.Highlighter.HighlighterCircle.Hockey.Hoodie.Horse.Hospital.Hourglass.HourglassHigh.HourglassLow.HourglassMedium.HourglassSimple.HourglassSimpleHigh.HourglassSimpleLow.House.HouseLine.HouseSimple.Hurricane.IceCream.IdentificationBadge.IdentificationCard.Image.ImageBroken.ImageSquare.Images.ImagesSquare.Infinity.Info.InstagramLogo.Intersect.IntersectSquare.IntersectThree.Intersection.Invoice.Island.Jar.JarLabel.Jeep.Joystick.Kanban.Key.KeyReturn.Keyboard.Keyhole.Knife.Ladder.LadderSimple.Lamp.LampPendant.Laptop.Lasso.LastfmLogo.Layout.Leaf.Lectern.Lego.LegoSmiley.LessThan.LessThanOrEqual.LetterCircleH.LetterCircleP.LetterCircleV.Lifebuoy.Lightbulb.LightbulbFilament.Lighthouse.Lightning.LightningA.LightningSlash.LineSegment.LineSegments.LineVertical.Link.LinkBreak.LinkSimple.LinkSimpleBreak.LinkSimpleHorizontal.LinkedinLogo.LinktreeLogo.LinuxLogo.List.ListBullets.ListChecks.ListDashes.ListHeart.ListMagnifyingGlass.ListNumbers.ListPlus.ListStar.Lock.LockKey.LockKeyOpen.LockLaminated.LockLaminatedOpen.LockOpen.LockSimple.LockSimpleOpen.Lockers.Log.MagicWand.Magnet.MagnetStraight.MagnifyingGlass.MagnifyingGlassMinus.MagnifyingGlassPlus.Mailbox.MapPin.MapPinArea.MapPinLine.MapPinPlus.MapPinSimple.MapPinSimpleArea.MapPinSimpleLine.MapTrifold.MarkdownLogo.MarkerCircle.Martini.MaskHappy.MaskSad.MastodonLogo.MathOperations.MatrixLogo.Medal.MedalMilitary.MediumLogo.Megaphone.MegaphoneSimple.MemberOf.Memory.MessengerLogo.MetaLogo.Meteor.Metronome.Microphone.MicrophoneSlash.MicrophoneStage.Microscope.MicrosoftExcelLogo.MicrosoftOutlookLogo.MicrosoftTeamsLogo.MicrosoftWordLogo.Minus.MinusCircle.MinusSquare.Money.MoneyWavy.Monitor.MonitorArrowUp.MonitorPlay.Moon.MoonStars.Moped.MopedFront.Mosque.Motorcycle.Mountains.Mouse.MouseLeftClick.MouseMiddleClick.MouseRightClick.MouseScroll.MouseSimple.MusicNote.MusicNoteSimple.MusicNotes.MusicNotesMinus.MusicNotesPlus.MusicNotesSimple.NavigationArrow.Needle.Network.NetworkSlash.NetworkX.Newspaper.NewspaperClipping.NotEquals.NotMemberOf.NotSubsetOf.NotSupersetOf.Notches.Note.NoteBlank.NotePencil.Notebook.Notepad.Notification.NotionLogo.NuclearPlant.NumberCircleEight.NumberCircleFive.NumberCircleFour.NumberCircleNine.NumberCircleOne.NumberCircleSeven.NumberCircleSix.NumberCircleThree.NumberCircleTwo.NumberCircleZero.NumberEight.NumberFive.NumberFour.NumberNine.NumberOne.NumberSeven.NumberSix.NumberSquareEight.NumberSquareFive.NumberSquareFour.NumberSquareNine.NumberSquareOne.NumberSquareSeven.NumberSquareSix.NumberSquareThree.NumberSquareTwo.NumberSquareZero.NumberThree.NumberTwo.NumberZero.Numpad.Nut.NyTimesLogo.Octagon.OfficeChair.Onigiri.OpenAiLogo.Option.Orange.OrangeSlice.Oven.Package.PaintBrush.PaintBrushBroad.PaintBrushHousehold.PaintBucket.PaintRoller.Palette.Panorama.Pants.PaperPlane.PaperPlaneRight.PaperPlaneTilt.Paperclip.PaperclipHorizontal.Parachute.Paragraph.Parallelogram.Park.Password.Path.PatreonLogo.Pause.PauseCircle.PawPrint.PaypalLogo.Peace.Pen.PenNib.PenNibStraight.Pencil.PencilCircle.PencilLine.PencilRuler.PencilSimple.PencilSimpleLine.PencilSimpleSlash.PencilSlash.Pentagon.Pentagram.Pepper.Percent.Person.PersonArmsSpread.PersonSimple.PersonSimpleBike.PersonSimpleCircle.PersonSimpleHike.PersonSimpleRun.PersonSimpleSki.PersonSimpleSwim.PersonSimpleTaiChi.PersonSimpleThrow.PersonSimpleWalk.Perspective.Phone.PhoneCall.PhoneDisconnect.PhoneIncoming.PhoneList.PhoneOutgoing.PhonePause.PhonePlus.PhoneSlash.PhoneTransfer.PhoneX.PhosphorLogo.Pi.PianoKeys.PicnicTable.PictureInPicture.PiggyBank.Pill.PingPong.PintGlass.PinterestLogo.Pinwheel.Pipe.PipeWrench.PixLogo.Pizza.Placeholder.Planet.Plant.Play.PlayCircle.PlayPause.Playlist.Plug.PlugCharging.Plugs.PlugsConnected.Plus.PlusCircle.PlusMinus.PlusSquare.PokerChip.PoliceCar.Polygon.Popcorn.Popsicle.PottedPlant.Power.Prescription.Presentation.PresentationChart.Printer.Prohibit.ProhibitInset.ProjectorScreen.ProjectorScreenChart.Pulse.PushPin.PushPinSimple.PushPinSimpleSlash.PushPinSlash.PuzzlePiece.QrCode.Question.QuestionMark.Queue.Quotes.Rabbit.Racquet.Radical.Radio.RadioButton.Radioactive.Rainbow.RainbowCloud.Ranking.ReadCvLogo.Receipt.ReceiptX.Record.Rectangle.RectangleDashed.Recycle.RedditLogo.Repeat.RepeatOnce.ReplitLogo.Resize.Rewind.RewindCircle.RoadHorizon.Robot.Rocket.RocketLaunch.Rows.RowsPlusBottom.RowsPlusTop.Rss.RssSimple.Rug.Ruler.Sailboat.Scales.Scan.ScanSmiley.Scissors.Scooter.Screencast.Screwdriver.Scribble.ScribbleLoop.Scroll.Seal.SealCheck.SealPercent.SealQuestion.SealWarning.Seat.Seatbelt.SecurityCamera.Selection.SelectionAll.SelectionBackground.SelectionForeground.SelectionInverse.SelectionPlus.SelectionSlash.Shapes.Share.ShareFat.ShareNetwork.Shield.ShieldCheck.ShieldCheckered.ShieldChevron.ShieldPlus.ShieldSlash.ShieldStar.ShieldWarning.ShippingContainer.ShirtFolded.ShootingStar.ShoppingBag.ShoppingBagOpen.ShoppingCart.ShoppingCartSimple.Shovel.Shower.Shrimp.Shuffle.ShuffleAngular.ShuffleSimple.Sidebar.SidebarSimple.Sigma.SignIn.SignOut.Signature.Signpost.SimCard.Siren.SketchLogo.SkipBack.SkipBackCircle.SkipForward.SkipForwardCircle.Skull.SkypeLogo.SlackLogo.Sliders.SlidersHorizontal.Slideshow.Smiley.SmileyAngry.SmileyBlank.SmileyMeh.SmileyMelting.SmileyNervous.SmileySad.SmileySticker.SmileyWink.SmileyXEyes.SnapchatLogo.Sneaker.SneakerMove.Snowflake.SoccerBall.Sock.SolarPanel.SolarRoof.SortAscending.SortDescending.SoundcloudLogo.Spade.Sparkle.SpeakerHifi.SpeakerHigh.SpeakerLow.SpeakerNone.SpeakerSimpleHigh.SpeakerSimpleLow.SpeakerSimpleNone.SpeakerSimpleSlash.SpeakerSimpleX.SpeakerSlash.SpeakerX.Speedometer.Sphere.Spinner.SpinnerBall.SpinnerGap.Spiral.SplitHorizontal.SplitVertical.SpotifyLogo.SprayBottle.Square.SquareHalf.SquareHalfBottom.SquareLogo.SquareSplitVertical.SquaresFour.Stack.StackMinus.StackOverflowLogo.StackPlus.StackSimple.Stairs.Stamp.StandardDefinition.Star.StarAndCrescent.StarFour.StarHalf.StarOfDavid.SteamLogo.SteeringWheel.Steps.Stethoscope.Sticker.Stool.Stop.StopCircle.Storefront.Strategy.StripeLogo.Student.SubsetOf.SubsetProperOf.Subtitles.SubtitlesSlash.Subtract.SubtractSquare.Subway.Suitcase.SuitcaseRolling.SuitcaseSimple.Sun.SunDim.SunHorizon.Sunglasses.SupersetOf.SupersetProperOf.Swap.Swatches.SwimmingPool.Sword.Synagogue.Syringe.TShirt.Table.Tabs.Tag.TagChevron.TagSimple.Target.Taxi.TeaBag.TelegramLogo.Television.TelevisionSimple.TennisBall.Tent.Terminal.TerminalWindow.TestTube.TextAUnderline.TextAa.TextAlignCenter.TextAlignJustify.TextAlignLeft.TextAlignRight.TextB.TextColumns.TextH.TextHFive.TextHFour.TextHOne.TextHSix.TextHThree.TextHTwo.TextIndent.TextItalic.TextOutdent.TextStrikethrough.TextSubscript.TextSuperscript.TextT.TextTSlash.TextUnderline.Textbox.Thermometer.ThermometerCold.ThermometerHot.ThermometerSimple.ThreadsLogo.ThreeD.ThumbsDown.ThumbsUp.Ticket.TidalLogo.TiktokLogo.Tilde.Timer.TipJar.Tipi.Tire.ToggleLeft.ToggleRight.Toilet.ToiletPaper.Toolbox.Tooth.Tornado.Tote.ToteSimple.Towel.Tractor.Trademark.TrademarkRegistered.TrafficCone.TrafficSign.TrafficSignal.Train.TrainRegional.TrainSimple.Tram.Translate.Trash.TrashSimple.Tray.TrayArrowDown.TrayArrowUp.TreasureChest.Tree.TreeEvergreen.TreePalm.TreeStructure.TreeView.TrendDown.TrendUp.Triangle.TriangleDashed.Trolley.TrolleySuitcase.Trophy.Truck.TruckTrailer.TumblrLogo.TwitchLogo.TwitterLogo.Umbrella.UmbrellaSimple.Union.Unite.UniteSquare.Upload.UploadSimple.Usb.User.UserCheck.UserCircle.UserCircleCheck.UserCircleDashed.UserCircleGear.UserCircleMinus.UserCirclePlus.UserFocus.UserGear.UserList.UserMinus.UserPlus.UserRectangle.UserSound.UserSquare.UserSwitch.Users.UsersFour.UsersThree.Van.Vault.VectorThree.VectorTwo.Vibrate.Video.VideoCamera.VideoCameraSlash.VideoConference.Vignette.VinylRecord.VirtualReality.Virus.Visor.Voicemail.Volleyball.Wall.Wallet.Warehouse.Warning.WarningCircle.WarningDiamond.WarningOctagon.WashingMachine.Watch.WaveSawtooth.WaveSine.WaveSquare.WaveTriangle.Waveform.WaveformSlash.Waves.Webcam.WebcamSlash.WebhooksLogo.WechatLogo.WhatsappLogo.Wheelchair.WheelchairMotion.WifiHigh.WifiLow.WifiMedium.WifiNone.WifiSlash.WifiX.Wind.Windmill.WindowsLogo.Wine.Wrench.X.XCircle.XLogo.XSquare.Yarn.YinYang.YoutubeLogo`.split(
          `.`
        )),
      (vn = `https://framer.com/m/phosphor-icons/`),
      (yn = [`thin`, `light`, `regular`, `bold`, `fill`, `duotone`]),
      (bn = _n.reduce((e, t) => ((e[t.toLowerCase()] = t), e), {})),
      (Y.displayName = `Phosphor`),
      (Y.defaultProps = {
        width: 24,
        height: 24,
        iconSelection: `House`,
        iconSearch: `House`,
        color: `#66F`,
        selectByList: !0,
        weight: `regular`,
        mirrored: !1,
      }),
      P(Y, {
        selectByList: {
          type: H.Boolean,
          title: `Select`,
          enabledTitle: `List`,
          disabledTitle: `Search`,
          defaultValue: Y.defaultProps.selectByList,
        },
        iconSelection: {
          type: H.Enum,
          options: _n,
          defaultValue: Y.defaultProps.iconSelection,
          title: `Name`,
          hidden: ({ selectByList: e }) => !e,
          description: `Find every icon name on the [Phosphor site](https://phosphoricons.com/)`,
        },
        iconSearch: {
          type: H.String,
          title: `Name`,
          placeholder: `Menu, Wifi, Box…`,
          hidden: ({ selectByList: e }) => e,
        },
        color: { type: H.Color, title: `Color`, defaultValue: Y.defaultProps.color },
        weight: {
          type: H.Enum,
          title: `Weight`,
          optionTitles: yn.map((e) => e.charAt(0).toUpperCase() + e.slice(1)),
          options: yn,
          defaultValue: Y.defaultProps.weight,
        },
        mirrored: {
          type: H.Boolean,
          enabledTitle: `Yes`,
          disabledTitle: `No`,
          defaultValue: Y.defaultProps.mirrored,
        },
        ...pn,
      }));
  }))();
}
var Sn, Cn, wn;
function Tn() {
  return (Tn = e(() => {
    (V(),
      G.loadFonts([
        `FR;InterDisplay-SemiBold`,
        `Inter-Black`,
        `Inter-BlackItalic`,
        `Inter-BoldItalic`,
      ]),
      (Sn = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/gazZKZuUEtvr9ULhdA4SprP0AZ0.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/pe8RoujoPxuTZhqoNzYqHX2MXA.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/teGhWnhH3bCqefKGsIsqFy3hK8.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/qQHxgTnEk6Czu1yW4xS82HQWFOk.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/MJ3N6lfN4iP5Um8rJGqLYl03tE.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/PfdOpgzFf7N2Uye9JX7xRKYTgSc.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/0SEEmmWc3vovhaai4RlRQSWRrz0.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/mkY5Sgyq51ik0AMrSBwhm9DJg.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/X5hj6qzcHUYv7h1390c8Rhm6550.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/gQhNpS3tN86g8RcVKYUUaKt2oMQ.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/cugnVhSraaRyANCaUtI5FV17wk.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/5HcVoGak8k5agFJSaKa4floXVu0.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/rZ5DdENNqIdFTIyQQiP5isO7M.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/P2Bw01CtL0b9wqygO0sSVogWbo.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/05KsVHGDmqXSBXM4yRZ65P8i0s.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/ky8ovPukK4dJ1Pxq74qGhOqCYI.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/vvNSqIj42qeQ2bvCRBIWKHscrc.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/3ZmXbBKToJifDV9gwcifVd1tEY.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/FNfhX3dt4ChuLJq2PwdlxHO7PU.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/gcnfba68tfm7qAyrWRCf9r34jg.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/efTfQcBJ53kM2pB1hezSZ3RDUFs.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/H89BbHkbHDzlxZzxi8uPzTsp90.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/ia3uin3hQWqDrVloC1zEtYHWw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/2A4Xx7CngadFGlVV4xrO06OBHY.woff2`,
              weight: `700`,
            },
          ],
        },
      ]),
      (Cn = [
        `.framer-dqt6H .framer-styles-preset-d40eup:not(.rich-text-wrapper), .framer-dqt6H .framer-styles-preset-d40eup.rich-text-wrapper h3 { --framer-font-family: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold: "Inter", sans-serif; --framer-font-family-bold-italic: "Inter", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'ss01' on, 'ss02' on, 'ss03' on, 'ss04' on, 'ss07' on, 'salt' on; --framer-font-size: 40px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 900; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 700; --framer-letter-spacing: -0.05em; --framer-line-height: 0.7em; --framer-paragraph-spacing: 40px; --framer-text-alignment: left; --framer-text-background-padding: 6px; --framer-text-color: var(--token-f29541d4-a784-41e4-8dc3-507539dde244, #0a0a0a); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
      ]),
      (wn = `framer-dqt6H`));
  }))();
}
function En(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Dn, On, kn, An, jn, Mn, Nn, Pn, Fn, In, Ln, Rn, zn, Bn, Vn, Hn, Un, X;
function Wn() {
  return (Wn = e(() => {
    (v(),
      V(),
      O(),
      t(),
      xn(),
      Dt(),
      jt(),
      Tn(),
      (Dn = F(Y)),
      (On = { Gx5_UAiaV: { hover: !0 }, i5hZpUFKf: { hover: !0 }, tLn4MCqJE: { hover: !0 } }),
      (kn = [`tLn4MCqJE`, `Gx5_UAiaV`, `i5hZpUFKf`]),
      (An = `framer-KLlI8`),
      (jn = {
        Gx5_UAiaV: `framer-v-r4uyb`,
        i5hZpUFKf: `framer-v-sg9v15`,
        tLn4MCqJE: `framer-v-1ozfny5`,
      }),
      (Mn = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Nn = { bounce: 0.3, delay: 0, duration: 0.6, type: `spring` }),
      (Pn = (e, t) => `translate(-50%, -50%) ${t}`),
      (Fn = (e, t) => `translateX(-50%) ${t}`),
      (In = (e, t) => `translateY(-50%) ${t}`),
      (Ln = ({ value: e, children: t }) => {
        let n = o(T),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ g(T.Provider, { value: i, children: t });
      }),
      (Rn = w.create(i)),
      (zn = { "Without icon": `i5hZpUFKf`, Default: `tLn4MCqJE`, Large: `Gx5_UAiaV` }),
      (Bn = ({
        click: e,
        height: t,
        iconColor: n,
        id: r,
        link: i,
        newTab: a,
        text: o,
        textColor: s,
        width: c,
        ...l
      }) => ({
        ...l,
        EHwggOTIz: o ?? l.EHwggOTIz ?? `Text`,
        k50lJsajv: i ?? l.k50lJsajv,
        Ln4m2O_eg: a ?? l.Ln4m2O_eg,
        PS6o9QXJp: e ?? l.PS6o9QXJp,
        V9cNkKWhC:
          n ??
          l.V9cNkKWhC ??
          `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
        variant: zn[l.variant] ?? l.variant ?? `tLn4MCqJE`,
        Y1jKtkJjZ:
          s ??
          l.Y1jKtkJjZ ??
          `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
      })),
      (Vn = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Hn = /*#__PURE__*/ _(function (e, t) {
        let r = x(null),
          a = t ?? r,
          o = n(),
          { activeLocale: s, setLocale: c } = U();
        q();
        let {
            style: l,
            className: u,
            layoutId: d,
            variant: f,
            EHwggOTIz: p,
            Y1jKtkJjZ: m,
            k50lJsajv: _,
            Ln4m2O_eg: v,
            PS6o9QXJp: y,
            V9cNkKWhC: b,
            ...ee
          } = Bn(e),
          {
            baseVariant: S,
            classNames: C,
            clearLoadingGesture: te,
            gestureHandlers: T,
            gestureVariant: E,
            isLoading: O,
            setGestureState: k,
            setVariant: A,
            variants: M,
          } = ne({
            cycleOrder: kn,
            defaultVariant: `tLn4MCqJE`,
            enabledGestures: On,
            ref: a,
            variant: f,
            variantClassNames: jn,
          }),
          N = Vn(e, M),
          { activeVariantCallback: P, delay: F } = he(S),
          I = P(async (...e) => {
            if ((k({ isPressed: !1 }), y && (await y(...e)) === !1)) return !1;
          }),
          R = L(An, At, wn, Et),
          z = () => E !== `i5hZpUFKf-hover` && S !== `i5hZpUFKf`;
        return /*#__PURE__*/ g(D, {
          id: d ?? o,
          children: /*#__PURE__*/ g(Rn, {
            animate: M,
            initial: !1,
            children: /*#__PURE__*/ g(Ln, {
              value: Mn,
              ...En({ Gx5_UAiaV: { value: Nn } }, S, E),
              children: /*#__PURE__*/ g(pe, {
                href: _,
                motionChild: !0,
                nodeId: `tLn4MCqJE`,
                openInNewTab: v,
                scopeId: `UOS24qW7t`,
                children: /*#__PURE__*/ h(w.a, {
                  ...ee,
                  ...T,
                  className: `${L(R, `framer-1ozfny5`, u, C)} framer-1t550rw`,
                  "data-framer-name": `Default`,
                  "data-highlight": !0,
                  layoutDependency: N,
                  layoutId: `tLn4MCqJE`,
                  onTap: I,
                  ref: a,
                  style: { ...l },
                  ...En(
                    {
                      "Gx5_UAiaV-hover": { "data-framer-name": void 0 },
                      "i5hZpUFKf-hover": { "data-framer-name": void 0 },
                      "tLn4MCqJE-hover": { "data-framer-name": void 0 },
                      Gx5_UAiaV: { "data-framer-name": `Large` },
                      i5hZpUFKf: { "data-framer-name": `Without icon` },
                    },
                    S,
                    E
                  ),
                  children: [
                    /*#__PURE__*/ h(w.div, {
                      className: `framer-b9vggr`,
                      "data-framer-name": `Line 1`,
                      layoutDependency: N,
                      layoutId: `hEHnwIV3V`,
                      ...En(
                        {
                          "Gx5_UAiaV-hover": { transformTemplate: Fn },
                          "i5hZpUFKf-hover": { transformTemplate: void 0 },
                          Gx5_UAiaV: { transformTemplate: Pn },
                          i5hZpUFKf: { transformTemplate: Fn },
                        },
                        S,
                        E
                      ),
                      children: [
                        /*#__PURE__*/ g(j, {
                          __fromCanvasComponent: !0,
                          children: /*#__PURE__*/ g(i, {
                            children: /*#__PURE__*/ g(w.p, {
                              className: `framer-styles-preset-kz4is`,
                              "data-styles-preset": `YrK0iTyFl`,
                              style: {
                                "--framer-text-alignment": `left`,
                                "--framer-text-color": `var(--extracted-r6o4lv, var(--variable-reference-Y1jKtkJjZ-UOS24qW7t))`,
                              },
                              children: `Text`,
                            }),
                          }),
                          className: `framer-205cn`,
                          "data-framer-name": `Text`,
                          fonts: [`Inter`],
                          layoutDependency: N,
                          layoutId: `HmmbrPCa1`,
                          style: {
                            "--extracted-r6o4lv": `var(--variable-reference-Y1jKtkJjZ-UOS24qW7t)`,
                            "--variable-reference-Y1jKtkJjZ-UOS24qW7t": m,
                            opacity: 0.8,
                          },
                          text: p,
                          variants: {
                            Gx5_UAiaV: {
                              "--extracted-a0htzi": `var(--variable-reference-Y1jKtkJjZ-UOS24qW7t)`,
                              opacity: 1,
                            },
                          },
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                          ...En(
                            {
                              Gx5_UAiaV: {
                                children: /*#__PURE__*/ g(i, {
                                  children: /*#__PURE__*/ g(w.h3, {
                                    className: `framer-styles-preset-d40eup`,
                                    "data-styles-preset": `zqWcEoHvc`,
                                    style: {
                                      "--framer-text-alignment": `left`,
                                      "--framer-text-color": `var(--extracted-a0htzi, var(--variable-reference-Y1jKtkJjZ-UOS24qW7t))`,
                                    },
                                    children: `Text`,
                                  }),
                                }),
                              },
                              i5hZpUFKf: {
                                children: /*#__PURE__*/ g(i, {
                                  children: /*#__PURE__*/ g(w.p, {
                                    className: `framer-styles-preset-1mtxq02`,
                                    "data-styles-preset": `xQfEv3sH0`,
                                    style: {
                                      "--framer-text-alignment": `left`,
                                      "--framer-text-color": `var(--extracted-r6o4lv, var(--variable-reference-Y1jKtkJjZ-UOS24qW7t))`,
                                    },
                                    children: `Text`,
                                  }),
                                }),
                              },
                            },
                            S,
                            E
                          ),
                        }),
                        z() &&
                          /*#__PURE__*/ g(K, {
                            children: /*#__PURE__*/ g(J, {
                              className: `framer-17bndzw-container`,
                              isAuthoredByUser: !0,
                              layoutDependency: N,
                              layoutId: `WbVhbbasO-container`,
                              nodeId: `WbVhbbasO`,
                              rendersWithMotion: !0,
                              scopeId: `UOS24qW7t`,
                              style: { rotate: -44 },
                              variants: { "Gx5_UAiaV-hover": { rotate: 0 } },
                              children: /*#__PURE__*/ g(Y, {
                                color: b,
                                height: `100%`,
                                iconSearch: `House`,
                                iconSelection: `ArrowRight`,
                                id: `WbVhbbasO`,
                                layoutId: `WbVhbbasO`,
                                mirrored: !1,
                                selectByList: !0,
                                style: { height: `100%`, width: `100%` },
                                weight: `regular`,
                                width: `100%`,
                              }),
                            }),
                          }),
                      ],
                    }),
                    /*#__PURE__*/ h(w.div, {
                      className: `framer-jrt42f`,
                      "data-framer-name": `Line 2`,
                      layoutDependency: N,
                      layoutId: `i28V2xwQS`,
                      ...En(
                        {
                          "Gx5_UAiaV-hover": { transformTemplate: In },
                          "i5hZpUFKf-hover": { transformTemplate: In },
                        },
                        S,
                        E
                      ),
                      children: [
                        /*#__PURE__*/ g(j, {
                          __fromCanvasComponent: !0,
                          children: /*#__PURE__*/ g(i, {
                            children: /*#__PURE__*/ g(w.p, {
                              className: `framer-styles-preset-kz4is`,
                              "data-styles-preset": `YrK0iTyFl`,
                              style: {
                                "--framer-text-alignment": `left`,
                                "--framer-text-color": `var(--extracted-r6o4lv, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                              },
                              children: `Text`,
                            }),
                          }),
                          className: `framer-10klfgx`,
                          "data-framer-name": `Text`,
                          fonts: [`Inter`],
                          layoutDependency: N,
                          layoutId: `jmNznbd7R`,
                          style: {
                            "--extracted-r6o4lv": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                            "--variable-reference-Y1jKtkJjZ-UOS24qW7t": m,
                            opacity: 0.9,
                          },
                          text: p,
                          variants: {
                            "Gx5_UAiaV-hover": {
                              "--extracted-a0htzi": `var(--variable-reference-Y1jKtkJjZ-UOS24qW7t)`,
                              "--variable-reference-Y1jKtkJjZ-UOS24qW7t": m,
                            },
                            "tLn4MCqJE-hover": {
                              "--extracted-r6o4lv": `var(--variable-reference-Y1jKtkJjZ-UOS24qW7t)`,
                              "--variable-reference-Y1jKtkJjZ-UOS24qW7t": m,
                            },
                            Gx5_UAiaV: {
                              "--extracted-a0htzi": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                            },
                          },
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                          ...En(
                            {
                              "Gx5_UAiaV-hover": {
                                children: /*#__PURE__*/ g(i, {
                                  children: /*#__PURE__*/ g(w.h3, {
                                    className: `framer-styles-preset-d40eup`,
                                    "data-styles-preset": `zqWcEoHvc`,
                                    style: {
                                      "--framer-text-alignment": `left`,
                                      "--framer-text-color": `var(--extracted-a0htzi, var(--variable-reference-Y1jKtkJjZ-UOS24qW7t))`,
                                    },
                                    children: `Text`,
                                  }),
                                }),
                              },
                              "tLn4MCqJE-hover": {
                                children: /*#__PURE__*/ g(i, {
                                  children: /*#__PURE__*/ g(w.p, {
                                    className: `framer-styles-preset-kz4is`,
                                    "data-styles-preset": `YrK0iTyFl`,
                                    style: {
                                      "--framer-text-alignment": `left`,
                                      "--framer-text-color": `var(--extracted-r6o4lv, var(--variable-reference-Y1jKtkJjZ-UOS24qW7t))`,
                                    },
                                    children: `Text`,
                                  }),
                                }),
                              },
                              Gx5_UAiaV: {
                                children: /*#__PURE__*/ g(i, {
                                  children: /*#__PURE__*/ g(w.h3, {
                                    className: `framer-styles-preset-d40eup`,
                                    "data-styles-preset": `zqWcEoHvc`,
                                    style: {
                                      "--framer-text-alignment": `left`,
                                      "--framer-text-color": `var(--extracted-a0htzi, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                    },
                                    children: `Text`,
                                  }),
                                }),
                              },
                              i5hZpUFKf: {
                                children: /*#__PURE__*/ g(i, {
                                  children: /*#__PURE__*/ g(w.p, {
                                    className: `framer-styles-preset-1mtxq02`,
                                    "data-styles-preset": `xQfEv3sH0`,
                                    style: {
                                      "--framer-text-alignment": `left`,
                                      "--framer-text-color": `var(--extracted-r6o4lv, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                    },
                                    children: `Text`,
                                  }),
                                }),
                              },
                            },
                            S,
                            E
                          ),
                        }),
                        z() &&
                          /*#__PURE__*/ g(K, {
                            children: /*#__PURE__*/ g(J, {
                              className: `framer-1dh09vu-container`,
                              isAuthoredByUser: !0,
                              layoutDependency: N,
                              layoutId: `f3ugZp_nR-container`,
                              nodeId: `f3ugZp_nR`,
                              rendersWithMotion: !0,
                              scopeId: `UOS24qW7t`,
                              style: { rotate: -44 },
                              variants: {
                                "Gx5_UAiaV-hover": { rotate: 0 },
                                "tLn4MCqJE-hover": { rotate: 0 },
                              },
                              children: /*#__PURE__*/ g(Y, {
                                color: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                height: `100%`,
                                iconSearch: `House`,
                                iconSelection: `ArrowRight`,
                                id: `f3ugZp_nR`,
                                layoutId: `f3ugZp_nR`,
                                mirrored: !1,
                                selectByList: !0,
                                style: { height: `100%`, width: `100%` },
                                weight: `regular`,
                                width: `100%`,
                              }),
                            }),
                          }),
                      ],
                    }),
                    /*#__PURE__*/ h(w.div, {
                      className: `framer-51yrcq`,
                      "data-framer-name": `Hidden`,
                      layoutDependency: N,
                      layoutId: `ICwAoZeLE`,
                      style: { opacity: 0 },
                      children: [
                        /*#__PURE__*/ g(j, {
                          __fromCanvasComponent: !0,
                          children: /*#__PURE__*/ g(i, {
                            children: /*#__PURE__*/ g(w.p, {
                              className: `framer-styles-preset-kz4is`,
                              "data-styles-preset": `YrK0iTyFl`,
                              style: {
                                "--framer-text-alignment": `left`,
                                "--framer-text-color": `var(--extracted-r6o4lv, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                              },
                              children: `Text`,
                            }),
                          }),
                          className: `framer-14oxyqw`,
                          "data-framer-name": `Text`,
                          fonts: [`Inter`],
                          layoutDependency: N,
                          layoutId: `SHb_Stt2F`,
                          style: {
                            "--extracted-r6o4lv": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                            opacity: 0.9,
                          },
                          text: p,
                          variants: {
                            Gx5_UAiaV: {
                              "--extracted-a0htzi": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                            },
                          },
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                          ...En(
                            {
                              Gx5_UAiaV: {
                                children: /*#__PURE__*/ g(i, {
                                  children: /*#__PURE__*/ g(w.h3, {
                                    className: `framer-styles-preset-d40eup`,
                                    "data-styles-preset": `zqWcEoHvc`,
                                    style: {
                                      "--framer-text-alignment": `left`,
                                      "--framer-text-color": `var(--extracted-a0htzi, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                    },
                                    children: `Text`,
                                  }),
                                }),
                              },
                              i5hZpUFKf: {
                                children: /*#__PURE__*/ g(i, {
                                  children: /*#__PURE__*/ g(w.p, {
                                    className: `framer-styles-preset-1mtxq02`,
                                    "data-styles-preset": `xQfEv3sH0`,
                                    style: {
                                      "--framer-text-alignment": `left`,
                                      "--framer-text-color": `var(--extracted-r6o4lv, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                    },
                                    children: `Text`,
                                  }),
                                }),
                              },
                            },
                            S,
                            E
                          ),
                        }),
                        z() &&
                          /*#__PURE__*/ g(K, {
                            children: /*#__PURE__*/ g(J, {
                              className: `framer-jnuyxv-container`,
                              isAuthoredByUser: !0,
                              layoutDependency: N,
                              layoutId: `t3OScfLVb-container`,
                              nodeId: `t3OScfLVb`,
                              rendersWithMotion: !0,
                              scopeId: `UOS24qW7t`,
                              style: { rotate: -44 },
                              variants: { Gx5_UAiaV: { rotate: 0 } },
                              children: /*#__PURE__*/ g(Y, {
                                color: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                height: `100%`,
                                iconSearch: `House`,
                                iconSelection: `ArrowRight`,
                                id: `t3OScfLVb`,
                                layoutId: `t3OScfLVb`,
                                mirrored: !1,
                                selectByList: !0,
                                style: { height: `100%`, width: `100%` },
                                weight: `regular`,
                                width: `100%`,
                              }),
                            }),
                          }),
                      ],
                    }),
                  ],
                }),
              }),
            }),
          }),
        });
      })),
      (Un = [
        `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
        `.framer-KLlI8.framer-1t550rw, .framer-KLlI8 .framer-1t550rw { display: block; }`,
        `.framer-KLlI8.framer-1ozfny5 { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; text-decoration: none; width: min-content; }`,
        `.framer-KLlI8 .framer-b9vggr { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: absolute; right: 0px; top: -1px; width: min-content; z-index: 1; }`,
        `.framer-KLlI8 .framer-205cn, .framer-KLlI8 .framer-10klfgx, .framer-KLlI8 .framer-14oxyqw { -webkit-user-select: none; flex: none; height: auto; pointer-events: auto; position: relative; user-select: none; white-space: pre; width: auto; z-index: 1; }`,
        `.framer-KLlI8 .framer-17bndzw-container, .framer-KLlI8 .framer-1dh09vu-container, .framer-KLlI8 .framer-jnuyxv-container { flex: none; height: 20px; position: relative; width: 20px; }`,
        `.framer-KLlI8 .framer-jrt42f { align-content: center; align-items: center; bottom: -32px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: center; left: -1px; overflow: visible; padding: 0px; position: absolute; width: min-content; z-index: 1; }`,
        `.framer-KLlI8 .framer-51yrcq { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; z-index: 1; }`,
        `.framer-KLlI8.framer-v-r4uyb.framer-1ozfny5 { padding: 4px; }`,
        `.framer-KLlI8.framer-v-r4uyb .framer-b9vggr { justify-content: flex-start; left: 50%; right: unset; top: 50%; }`,
        `.framer-KLlI8.framer-v-r4uyb .framer-205cn { order: 0; }`,
        `.framer-KLlI8.framer-v-r4uyb .framer-17bndzw-container { height: 32px; order: 1; width: 32px; }`,
        `.framer-KLlI8.framer-v-r4uyb .framer-jrt42f { bottom: -40px; justify-content: flex-start; left: 0px; }`,
        `.framer-KLlI8.framer-v-r4uyb .framer-1dh09vu-container, .framer-KLlI8.framer-v-r4uyb .framer-jnuyxv-container { height: 32px; width: 32px; }`,
        `.framer-KLlI8.framer-v-r4uyb .framer-51yrcq, .framer-KLlI8.framer-v-r4uyb.hover.framer-1ozfny5 { justify-content: flex-start; }`,
        `.framer-KLlI8.framer-v-sg9v15 .framer-b9vggr { left: 48%; right: unset; }`,
        `.framer-KLlI8.framer-v-sg9v15 .framer-51yrcq { padding: 0px 2px 0px 2px; }`,
        `.framer-KLlI8.framer-v-1ozfny5.hover .framer-b9vggr { left: 0px; right: 0px; top: -33px; width: unset; }`,
        `.framer-KLlI8.framer-v-1ozfny5.hover .framer-jrt42f { bottom: 0px; height: unset; top: 0px; }`,
        `.framer-KLlI8.framer-v-r4uyb.hover .framer-b9vggr { right: unset; top: -46px; }`,
        `.framer-KLlI8.framer-v-r4uyb.hover .framer-jrt42f { bottom: unset; top: 50%; }`,
        `.framer-KLlI8.framer-v-sg9v15.hover .framer-b9vggr { left: 0px; right: unset; top: -31px; }`,
        `.framer-KLlI8.framer-v-sg9v15.hover .framer-jrt42f { bottom: unset; left: -1px; top: 48%; }`,
        ...kt,
        ...Cn,
        ...Tt,
      ]),
      (X = M(Hn, Un, `framer-KLlI8`)),
      (X.displayName = `Text Underline`),
      (X.defaultProps = { height: 34, width: 64 }),
      P(X, {
        variant: {
          options: [`tLn4MCqJE`, `Gx5_UAiaV`, `i5hZpUFKf`],
          optionTitles: [`Default`, `Large`, `Without icon`],
          title: `Variant`,
          type: H.Enum,
        },
        EHwggOTIz: { defaultValue: `Text`, displayTextArea: !1, title: `Text`, type: H.String },
        Y1jKtkJjZ: {
          defaultValue: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)) /* {"name":"Content Inverted 100"} */`,
          title: `Text Color`,
          type: H.Color,
        },
        k50lJsajv: { title: `Link`, type: H.Link },
        Ln4m2O_eg: { defaultValue: !1, title: `New Tab`, type: H.Boolean },
        PS6o9QXJp: { title: `Click`, type: H.EventHandler },
        V9cNkKWhC: {
          defaultValue: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)) /* {"name":"Content Inverted 100"} */`,
          title: `icon Color`,
          type: H.Color,
        },
      }),
      z(
        X,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `../../assets/fonts/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `../../assets/fonts/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `../../assets/fonts/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `../../assets/fonts/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `../../assets/fonts/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `../../assets/fonts/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...Dn,
          ...I(Ot),
          ...I(Sn),
          ...I(wt),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
function Gn(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Kn, qn, Jn, Yn, Xn, Zn, Qn, $n, er, tr;
function nr() {
  return (nr = e(() => {
    (v(),
      V(),
      O(),
      t(),
      xn(),
      (Kn = F(Y)),
      (qn = { SymMhevvP: { hover: !0, pressed: !0 } }),
      (Jn = `framer-2hs7u`),
      (Yn = { SymMhevvP: `framer-v-wh6drm` }),
      (Xn = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Zn = ({ value: e, children: t }) => {
        let n = o(T),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ g(T.Provider, { value: i, children: t });
      }),
      (Qn = w.create(i)),
      ($n = ({ height: e, id: t, width: n, ...r }) => ({ ...r })),
      (er = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (tr = M(
        /* @__PURE__ */ _(function (e, t) {
          let r = x(null),
            i = t ?? r,
            a = n(),
            { activeLocale: o, setLocale: s } = U();
          q();
          let { style: c, className: l, layoutId: u, variant: d, ...f } = $n(e),
            {
              baseVariant: p,
              classNames: m,
              clearLoadingGesture: h,
              gestureHandlers: _,
              gestureVariant: v,
              isLoading: y,
              setGestureState: b,
              setVariant: ee,
              variants: S,
            } = ne({
              defaultVariant: `SymMhevvP`,
              enabledGestures: qn,
              ref: i,
              variant: d,
              variantClassNames: Yn,
            }),
            C = er(e, S),
            te = L(Jn);
          return /*#__PURE__*/ g(D, {
            id: u ?? a,
            children: /*#__PURE__*/ g(Qn, {
              animate: S,
              initial: !1,
              children: /*#__PURE__*/ g(Zn, {
                value: Xn,
                children: /*#__PURE__*/ g(pe, {
                  href: { hash: `:xRmFctSM4`, webPageId: `augiA20Il` },
                  motionChild: !0,
                  nodeId: `SymMhevvP`,
                  openInNewTab: !1,
                  scopeId: `XvX3D699c`,
                  smoothScroll: !0,
                  children: /*#__PURE__*/ g(w.a, {
                    ...f,
                    ..._,
                    className: `${L(te, `framer-wh6drm`, l, m)} framer-2yxj2r`,
                    "data-framer-name": `Default`,
                    layoutDependency: C,
                    layoutId: `SymMhevvP`,
                    ref: i,
                    style: {
                      backgroundColor: `var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255))`,
                      borderBottomLeftRadius: 40,
                      borderBottomRightRadius: 40,
                      borderTopLeftRadius: 40,
                      borderTopRightRadius: 40,
                      ...c,
                    },
                    variants: {
                      "SymMhevvP-hover": {
                        backgroundColor: `var(--token-4fb4d07f-2ebb-440a-950e-b486fbf04d7b, rgb(43, 43, 43))`,
                      },
                    },
                    ...Gn(
                      {
                        "SymMhevvP-hover": { "data-framer-name": void 0 },
                        "SymMhevvP-pressed": { "data-framer-name": void 0 },
                      },
                      p,
                      v
                    ),
                    children: /*#__PURE__*/ g(K, {
                      children: /*#__PURE__*/ g(J, {
                        className: `framer-1j03rmi-container`,
                        "data-framer-name": `ICON`,
                        isAuthoredByUser: !0,
                        layoutDependency: C,
                        layoutId: `bHo3WArNg-container`,
                        name: `ICON`,
                        nodeId: `bHo3WArNg`,
                        rendersWithMotion: !0,
                        scopeId: `XvX3D699c`,
                        children: /*#__PURE__*/ g(Y, {
                          color: `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(0, 0, 0))`,
                          height: `100%`,
                          iconSearch: `House`,
                          iconSelection: `ArrowUp`,
                          id: `bHo3WArNg`,
                          layoutId: `bHo3WArNg`,
                          mirrored: !1,
                          name: `ICON`,
                          selectByList: !0,
                          style: { height: `100%`, width: `100%` },
                          weight: `thin`,
                          width: `100%`,
                          ...Gn(
                            {
                              "SymMhevvP-hover": {
                                color: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                              },
                            },
                            p,
                            v
                          ),
                        }),
                      }),
                    }),
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-2hs7u.framer-2yxj2r, .framer-2hs7u .framer-2yxj2r { display: block; }`,
          `.framer-2hs7u.framer-wh6drm { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: 24px; justify-content: center; overflow: hidden; padding: 12px 0px 12px 0px; position: relative; text-decoration: none; width: 24px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-2hs7u .framer-1j03rmi-container { flex: none; height: 16px; position: relative; width: 16px; }`,
        ],
        `framer-2hs7u`
      )),
      (tr.displayName = `Upper`),
      (tr.defaultProps = { height: 24, width: 24 }),
      z(tr, [{ explicitInter: !0, fonts: [] }, ...Kn], { supportsExplicitInterCodegen: !0 }));
  }))();
}
function rr(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var ir, ar, or, sr, cr, lr, ur, dr, fr, Z, pr, mr, hr, gr, _r, vr, yr, br, xr, Sr;
function Cr() {
  return (Cr = e(() => {
    (v(),
      V(),
      O(),
      t(),
      yt(),
      Ct(),
      Dt(),
      jt(),
      Ft(),
      en(),
      Wn(),
      nr(),
      (ir = F(X)),
      (ar = F(tr)),
      (or = F($t)),
      (sr = B(w.div)),
      (cr = F(ot)),
      (lr = [`ahZjV6moi`, `XJf91a7wY`, `x0fyaK3vj`]),
      (ur = `framer-jNDxE`),
      (dr = {
        ahZjV6moi: `framer-v-yqjqt2`,
        x0fyaK3vj: `framer-v-1qa9mm3`,
        XJf91a7wY: `framer-v-gj2qva`,
      }),
      (fr = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Z = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (pr = (e, t, n) => {
        switch (e.state) {
          case `success`:
            return t.success ?? n;
          case `pending`:
            return t.pending ?? n;
          case `error`:
            return t.error ?? n;
          case `incomplete`:
            return t.incomplete ?? n;
          default:
            return n;
        }
      }),
      (mr = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (hr = ({ value: e, children: t }) => {
        let n = o(T),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ g(T.Provider, { value: i, children: t });
      }),
      (gr = { Desktop: `ahZjV6moi`, Phone: `x0fyaK3vj`, Tablet: `XJf91a7wY` }),
      (_r = w.create(i)),
      (vr = ({ click2: e, click3: t, click6: n, height: r, id: i, image: a, width: o, ...s }) => ({
        ...s,
        agq0c_Y1o: n ?? s.agq0c_Y1o,
        aOTr0q51k: e ?? s.aOTr0q51k,
        OkVeLCYvg: t ?? s.OkVeLCYvg,
        variant: gr[s.variant] ?? s.variant ?? `ahZjV6moi`,
        ZxsSzr3fd: a ??
          s.ZxsSzr3fd ?? {
            pixelHeight: 357,
            pixelWidth: 361,
            src: `../../assets/images/adJHTBpwmMD8KbA58nfEvwgvSiw.png`,
          },
      })),
      (yr = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (br = /*#__PURE__*/ _(function (e, t) {
        let r = x(null),
          a = t ?? r,
          o = n(),
          { activeLocale: s, contentLocale: c, setLocale: l } = U(),
          u = q(),
          {
            style: d,
            className: p,
            layoutId: m,
            variant: _,
            aOTr0q51k: v,
            OkVeLCYvg: y,
            agq0c_Y1o: b,
            ZxsSzr3fd: ee,
            ...S
          } = vr(e),
          {
            baseVariant: C,
            classNames: te,
            clearLoadingGesture: T,
            gestureHandlers: E,
            gestureVariant: O,
            isLoading: k,
            setGestureState: A,
            setVariant: M,
            variants: N,
          } = ne({
            cycleOrder: lr,
            defaultVariant: `ahZjV6moi`,
            ref: a,
            variant: _,
            variantClassNames: dr,
          }),
          P = yr(e, N),
          F = L(ur, Et, St, At, Pt);
        re();
        let { activeVariantCallback: I, delay: z } = he(C),
          B = I(async (...e) => {
            if (v && (await v(...e)) === !1) return !1;
          }),
          V = I(async (...e) => {
            if (y && (await y(...e)) === !1) return !1;
          }),
          H = I(async (...e) => {
            if (b && (await b(...e)) === !1) return !1;
          });
        return /*#__PURE__*/ g(D, {
          id: m ?? o,
          children: /*#__PURE__*/ g(_r, {
            animate: N,
            initial: !1,
            children: /*#__PURE__*/ g(hr, {
              value: fr,
              children: /*#__PURE__*/ g(w.footer, {
                ...S,
                ...E,
                className: L(F, `framer-yqjqt2`, p, te),
                "data-framer-name": `Desktop`,
                layoutDependency: P,
                layoutId: `ahZjV6moi`,
                ref: a,
                style: {
                  backgroundColor: `var(--token-05c8fc94-9d88-4996-8c43-5ba6b09ba5c8, rgb(13, 14, 18))`,
                  ...d,
                },
                ...rr(
                  {
                    x0fyaK3vj: { "data-framer-name": `Phone` },
                    XJf91a7wY: { "data-framer-name": `Tablet` },
                  },
                  C,
                  O
                ),
                children: /*#__PURE__*/ h(w.div, {
                  className: `framer-1dbntq7`,
                  "data-framer-name": `Container`,
                  layoutDependency: P,
                  layoutId: `vf_OLh_5k`,
                  children: [
                    /*#__PURE__*/ h(w.div, {
                      className: `framer-7mtumv`,
                      "data-framer-name": `Social`,
                      layoutDependency: P,
                      layoutId: `TrRrIlr0L`,
                      children: [
                        /*#__PURE__*/ h(w.nav, {
                          className: `framer-12e89cw`,
                          "data-framer-name": `Social`,
                          layoutDependency: P,
                          layoutId: `xFHt7CtRI`,
                          children: [
                            /*#__PURE__*/ g(K, {
                              height: 34,
                              children: /*#__PURE__*/ g(J, {
                                className: `framer-ytmptg-container`,
                                "data-framer-name": `X.com`,
                                layoutDependency: P,
                                layoutId: `omOuof5Fy-container`,
                                name: `X.com`,
                                nodeId: `omOuof5Fy`,
                                rendersWithMotion: !0,
                                scopeId: `ILKjstmAI`,
                                children: /*#__PURE__*/ g(X, {
                                  EHwggOTIz: `X.com`,
                                  height: `100%`,
                                  id: `omOuof5Fy`,
                                  id9LR9FWh: !1,
                                  k50lJsajv: `https://x.com`,
                                  layoutId: `omOuof5Fy`,
                                  Ln4m2O_eg: !1,
                                  name: `X.com`,
                                  nKqPNlRNt: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                  V9cNkKWhC: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                  variant: Z(`tLn4MCqJE`),
                                  width: `100%`,
                                  Y1jKtkJjZ: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                }),
                              }),
                            }),
                            /*#__PURE__*/ g(K, {
                              height: 34,
                              children: /*#__PURE__*/ g(J, {
                                className: `framer-1gr8eu3-container`,
                                "data-framer-name": `Dribbble.com`,
                                layoutDependency: P,
                                layoutId: `eZP76W4K8-container`,
                                name: `Dribbble.com`,
                                nodeId: `eZP76W4K8`,
                                rendersWithMotion: !0,
                                scopeId: `ILKjstmAI`,
                                children: /*#__PURE__*/ g(X, {
                                  EHwggOTIz: `Dribbble`,
                                  height: `100%`,
                                  id: `eZP76W4K8`,
                                  k50lJsajv: `https://dribbble.com`,
                                  layoutId: `eZP76W4K8`,
                                  Ln4m2O_eg: !1,
                                  name: `Dribbble.com`,
                                  nKqPNlRNt: `var(--token-68ad9c5e-c575-402d-a1b5-a8755b70dbce, rgb(233, 232, 229))`,
                                  V9cNkKWhC: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                  variant: Z(`tLn4MCqJE`),
                                  width: `100%`,
                                  Y1jKtkJjZ: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                }),
                              }),
                            }),
                            /*#__PURE__*/ g(K, {
                              height: 34,
                              children: /*#__PURE__*/ g(J, {
                                className: `framer-2ryymz-container`,
                                "data-framer-name": `Instagram`,
                                layoutDependency: P,
                                layoutId: `U0VkYTeNH-container`,
                                name: `Instagram`,
                                nodeId: `U0VkYTeNH`,
                                rendersWithMotion: !0,
                                scopeId: `ILKjstmAI`,
                                children: /*#__PURE__*/ g(X, {
                                  EHwggOTIz: `Instagram`,
                                  height: `100%`,
                                  id: `U0VkYTeNH`,
                                  k50lJsajv: `https://instagram.com/`,
                                  layoutId: `U0VkYTeNH`,
                                  Ln4m2O_eg: !1,
                                  name: `Instagram`,
                                  nKqPNlRNt: `var(--token-68ad9c5e-c575-402d-a1b5-a8755b70dbce, rgb(233, 232, 229))`,
                                  V9cNkKWhC: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                  variant: Z(`tLn4MCqJE`),
                                  width: `100%`,
                                  Y1jKtkJjZ: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                }),
                              }),
                            }),
                            /*#__PURE__*/ g(K, {
                              height: 34,
                              children: /*#__PURE__*/ g(J, {
                                className: `framer-1tzcrf6-container`,
                                "data-framer-name": `Linkedin`,
                                layoutDependency: P,
                                layoutId: `kdj02975K-container`,
                                name: `Linkedin`,
                                nodeId: `kdj02975K`,
                                rendersWithMotion: !0,
                                scopeId: `ILKjstmAI`,
                                children: /*#__PURE__*/ g(X, {
                                  EHwggOTIz: `Linkedin`,
                                  height: `100%`,
                                  id: `kdj02975K`,
                                  k50lJsajv: `https://linkedin.com`,
                                  layoutId: `kdj02975K`,
                                  Ln4m2O_eg: !1,
                                  name: `Linkedin`,
                                  nKqPNlRNt: `var(--token-68ad9c5e-c575-402d-a1b5-a8755b70dbce, rgb(233, 232, 229))`,
                                  V9cNkKWhC: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                  variant: Z(`tLn4MCqJE`),
                                  width: `100%`,
                                  Y1jKtkJjZ: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                }),
                              }),
                            }),
                          ],
                        }),
                        /*#__PURE__*/ g(K, {
                          height: 24,
                          width: `24px`,
                          children: /*#__PURE__*/ g(J, {
                            className: `framer-1x8uj8d-container`,
                            layoutDependency: P,
                            layoutId: `D5hOTbQin-container`,
                            nodeId: `D5hOTbQin`,
                            rendersWithMotion: !0,
                            scopeId: `ILKjstmAI`,
                            children: /*#__PURE__*/ g(tr, {
                              height: `100%`,
                              id: `D5hOTbQin`,
                              layoutId: `D5hOTbQin`,
                              style: { height: `100%`, width: `100%` },
                              width: `100%`,
                            }),
                          }),
                        }),
                      ],
                    }),
                    /*#__PURE__*/ h(sr, {
                      __framer__spring: {
                        damping: 60,
                        delay: 0,
                        duration: 0.3,
                        ease: [0.44, 0, 0.56, 1],
                        mass: 1,
                        stiffness: 300,
                        type: `spring`,
                      },
                      __framer__styleTransformEffectEnabled: !0,
                      __framer__transformTargets: [
                        {
                          target: {
                            opacity: 1,
                            rotate: 0,
                            rotateX: 0,
                            rotateY: 0,
                            scale: 1,
                            skewX: 0,
                            skewY: 0,
                            x: 0,
                            y: 50,
                          },
                        },
                        {
                          target: {
                            opacity: 1,
                            rotate: 0,
                            rotateX: 0,
                            rotateY: 0,
                            scale: 1,
                            skewX: 0,
                            skewY: 0,
                            x: 0,
                            y: 0,
                          },
                        },
                      ],
                      __framer__transformTrigger: `onInView`,
                      __perspectiveFX: !1,
                      __smartComponentFX: !0,
                      __targetOpacity: 1,
                      className: `framer-1e26kmb`,
                      "data-framer-name": `Navigation & Contact`,
                      layoutDependency: P,
                      layoutId: `zmvnNiPqn`,
                      style: { transformPerspective: 1200 },
                      children: [
                        /*#__PURE__*/ h(w.div, {
                          className: `framer-172os4h`,
                          "data-framer-name": `Form`,
                          layoutDependency: P,
                          layoutId: `IbVAF6ng3`,
                          children: [
                            /*#__PURE__*/ h(w.div, {
                              className: `framer-18s3djz`,
                              "data-framer-name": `Text`,
                              layoutDependency: P,
                              layoutId: `TkY_9w3IF`,
                              children: [
                                /*#__PURE__*/ g(j, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ g(i, {
                                    children: /*#__PURE__*/ g(w.p, {
                                      className: `framer-styles-preset-1mtxq02`,
                                      "data-styles-preset": `xQfEv3sH0`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-68ad9c5e-c575-402d-a1b5-a8755b70dbce, rgb(184, 184, 184)))`,
                                      },
                                      children: `Contact Us`,
                                    }),
                                  }),
                                  className: `framer-12a0m1t`,
                                  fonts: [`Inter`],
                                  layoutDependency: P,
                                  layoutId: `AkC25wt3P`,
                                  style: {
                                    "--extracted-r6o4lv": `var(--token-68ad9c5e-c575-402d-a1b5-a8755b70dbce, rgb(184, 184, 184))`,
                                    "--framer-paragraph-spacing": `0px`,
                                  },
                                  verticalAlignment: `center`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ g(j, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ g(i, {
                                    children: /*#__PURE__*/ g(w.p, {
                                      className: `framer-styles-preset-16zkny`,
                                      "data-styles-preset": `dn4SBv53G`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                      },
                                      children: `Have a project in mind?`,
                                    }),
                                  }),
                                  className: `framer-ld6c09`,
                                  fonts: [`Inter`],
                                  layoutDependency: P,
                                  layoutId: `kB4fs64KW`,
                                  style: {
                                    "--extracted-r6o4lv": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                    "--framer-paragraph-spacing": `0px`,
                                  },
                                  verticalAlignment: `center`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ g(ge, {
                              action: `https://api.framer.com/forms/v1/forms/613af6c2-443d-4d9a-b899-574ecdd60d83/submit`,
                              className: `framer-16617c`,
                              layoutDependency: P,
                              layoutId: `FfulXkqWY`,
                              nodeId: `FfulXkqWY`,
                              redirectUrl: { webPageId: `ek3jk_5za` },
                              children: (e) =>
                                /*#__PURE__*/ h(f, {
                                  children: [
                                    /*#__PURE__*/ h(w.label, {
                                      className: `framer-1o14g6`,
                                      layoutDependency: P,
                                      layoutId: `i35ADo3R8`,
                                      children: [
                                        /*#__PURE__*/ g(j, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ g(i, {
                                            children: /*#__PURE__*/ g(w.p, {
                                              className: `framer-styles-preset-kz4is`,
                                              "data-styles-preset": `YrK0iTyFl`,
                                              style: {
                                                "--framer-text-color": `var(--extracted-r6o4lv, var(--token-36ee2a1e-0245-4ebd-b64e-c29cac1b6d1a, rgb(224, 224, 224)))`,
                                              },
                                              children: `Email`,
                                            }),
                                          }),
                                          className: `framer-x1mg0b`,
                                          fonts: [`Inter`],
                                          layoutDependency: P,
                                          layoutId: `dyYHbzvdQ`,
                                          style: {
                                            "--extracted-r6o4lv": `var(--token-36ee2a1e-0245-4ebd-b64e-c29cac1b6d1a, rgb(224, 224, 224))`,
                                          },
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ g(ie, {
                                          className: `framer-kemmqb`,
                                          inputName: `Email`,
                                          layoutDependency: P,
                                          layoutId: `e7sJMIXsf`,
                                          placeholder: `Your Email*`,
                                          required: !0,
                                          style: {
                                            "--framer-input-border-bottom-width": `1px`,
                                            "--framer-input-border-color": `var(--token-bbb602f6-358c-48d0-aed5-979534cdc97b, rgb(43, 43, 43))`,
                                            "--framer-input-border-left-width": `0px`,
                                            "--framer-input-border-right-width": `0px`,
                                            "--framer-input-border-style": `solid`,
                                            "--framer-input-border-top-width": `0px`,
                                            "--framer-input-font-color": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                            "--framer-input-icon-color": `rgb(153, 153, 153)`,
                                            "--framer-input-placeholder-color": `var(--token-68ad9c5e-c575-402d-a1b5-a8755b70dbce, rgb(184, 184, 184))`,
                                          },
                                          type: `email`,
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ h(w.label, {
                                      className: `framer-1avl8zf`,
                                      layoutDependency: P,
                                      layoutId: `lJ4zGOGDS`,
                                      children: [
                                        /*#__PURE__*/ g(j, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ g(i, {
                                            children: /*#__PURE__*/ g(w.p, {
                                              className: `framer-styles-preset-kz4is`,
                                              "data-styles-preset": `YrK0iTyFl`,
                                              style: {
                                                "--framer-text-color": `var(--extracted-r6o4lv, var(--token-36ee2a1e-0245-4ebd-b64e-c29cac1b6d1a, rgb(224, 224, 224)))`,
                                              },
                                              children: `Messaage`,
                                            }),
                                          }),
                                          className: `framer-qnl709`,
                                          fonts: [`Inter`],
                                          layoutDependency: P,
                                          layoutId: `acyiuu37s`,
                                          style: {
                                            "--extracted-r6o4lv": `var(--token-36ee2a1e-0245-4ebd-b64e-c29cac1b6d1a, rgb(224, 224, 224))`,
                                          },
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ g(ie, {
                                          className: `framer-ce45it`,
                                          inputName: `Message`,
                                          layoutDependency: P,
                                          layoutId: `IqgpLm4uB`,
                                          placeholder: `Your message*`,
                                          required: !0,
                                          style: {
                                            "--framer-input-border-bottom-width": `1px`,
                                            "--framer-input-border-color": `var(--token-bbb602f6-358c-48d0-aed5-979534cdc97b, rgb(43, 43, 43))`,
                                            "--framer-input-border-left-width": `0px`,
                                            "--framer-input-border-right-width": `0px`,
                                            "--framer-input-border-style": `solid`,
                                            "--framer-input-border-top-width": `0px`,
                                            "--framer-input-font-color": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                            "--framer-input-icon-color": `rgb(153, 153, 153)`,
                                            "--framer-input-placeholder-color": `var(--token-68ad9c5e-c575-402d-a1b5-a8755b70dbce, rgb(184, 184, 184))`,
                                          },
                                          type: `textarea`,
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ g(K, {
                                      height: 42,
                                      width: `min(max((min(${u?.width || `100vw`} - 120px, 1280px) - 120px) / 6, 50px) * 2 + 24px, 700px)`,
                                      ...rr(
                                        {
                                          x0fyaK3vj: {
                                            width: `min(${u?.width || `100vw`} - 48px, 700px)`,
                                          },
                                          XJf91a7wY: { width: void 0 },
                                        },
                                        C,
                                        O
                                      ),
                                      children: /*#__PURE__*/ g(J, {
                                        className: `framer-hs602s-container`,
                                        layoutDependency: P,
                                        layoutId: `c9yoy61kp-container`,
                                        nodeId: `c9yoy61kp`,
                                        rendersWithMotion: !0,
                                        scopeId: `ILKjstmAI`,
                                        children: /*#__PURE__*/ g($t, {
                                          height: `100%`,
                                          i1DQrZPH6: {
                                            borderColor: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                            borderStyle: `solid`,
                                            borderWidth: 2,
                                          },
                                          id: `c9yoy61kp`,
                                          layoutId: `c9yoy61kp`,
                                          style: { width: `100%` },
                                          type: `submit`,
                                          variant: pr(
                                            e,
                                            {
                                              error: `ovu7BmwFo`,
                                              incomplete: `I8JmDDdWw`,
                                              pending: `z8lMIfmYo`,
                                              success: `mIrLQKHpB`,
                                            },
                                            Z(`knCGSm02g`)
                                          ),
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  ],
                                }),
                            }),
                          ],
                        }),
                        /*#__PURE__*/ h(w.div, {
                          className: `framer-1t95uy`,
                          "data-framer-name": `Items`,
                          layoutDependency: P,
                          layoutId: `UC8QEHzhV`,
                          children: [
                            /*#__PURE__*/ h(w.nav, {
                              className: `framer-1p2lp1t`,
                              "data-framer-name": `Lets Talk`,
                              layoutDependency: P,
                              layoutId: `ZX8N3KXW9`,
                              children: [
                                /*#__PURE__*/ g(j, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ g(i, {
                                    children: /*#__PURE__*/ g(w.p, {
                                      className: `framer-styles-preset-1mtxq02`,
                                      "data-styles-preset": `xQfEv3sH0`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-68ad9c5e-c575-402d-a1b5-a8755b70dbce, rgb(184, 184, 184)))`,
                                      },
                                      children: `Lets Talk`,
                                    }),
                                  }),
                                  className: `framer-ik3xl8`,
                                  fonts: [`Inter`],
                                  layoutDependency: P,
                                  layoutId: `esxzP_htw`,
                                  style: {
                                    "--extracted-r6o4lv": `var(--token-68ad9c5e-c575-402d-a1b5-a8755b70dbce, rgb(184, 184, 184))`,
                                    "--framer-paragraph-spacing": `0px`,
                                  },
                                  verticalAlignment: `center`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ g(K, {
                                  height: 34,
                                  children: /*#__PURE__*/ g(J, {
                                    className: `framer-1krwep5-container`,
                                    layoutDependency: P,
                                    layoutId: `PVma21kfO-container`,
                                    nodeId: `PVma21kfO`,
                                    rendersWithMotion: !0,
                                    scopeId: `ILKjstmAI`,
                                    children: /*#__PURE__*/ g(X, {
                                      EHwggOTIz: `(510) 895-6500`,
                                      height: `100%`,
                                      id: `PVma21kfO`,
                                      k50lJsajv: `tel:+15108956500`,
                                      layoutId: `PVma21kfO`,
                                      Ln4m2O_eg: !1,
                                      nKqPNlRNt: `var(--token-05c8fc94-9d88-4996-8c43-5ba6b09ba5c8, rgb(17, 17, 17))`,
                                      V9cNkKWhC: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                      variant: Z(`tLn4MCqJE`),
                                      width: `100%`,
                                      Y1jKtkJjZ: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                      y9JzJGT2i: !1,
                                    }),
                                  }),
                                }),
                                /*#__PURE__*/ g(K, {
                                  height: 34,
                                  children: /*#__PURE__*/ g(J, {
                                    className: `framer-1h5dmha-container`,
                                    layoutDependency: P,
                                    layoutId: `pEivi_fPX-container`,
                                    nodeId: `pEivi_fPX`,
                                    rendersWithMotion: !0,
                                    scopeId: `ILKjstmAI`,
                                    children: /*#__PURE__*/ g(X, {
                                      EHwggOTIz: `Hello@brog.com`,
                                      height: `100%`,
                                      id: `pEivi_fPX`,
                                      k50lJsajv: `mailto:hello@brog.com`,
                                      layoutId: `pEivi_fPX`,
                                      Ln4m2O_eg: !1,
                                      nKqPNlRNt: `var(--token-05c8fc94-9d88-4996-8c43-5ba6b09ba5c8, rgb(17, 17, 17))`,
                                      V9cNkKWhC: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                      variant: Z(`tLn4MCqJE`),
                                      width: `100%`,
                                      Y1jKtkJjZ: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                      y9JzJGT2i: !1,
                                    }),
                                  }),
                                }),
                              ],
                            }),
                            /*#__PURE__*/ h(w.nav, {
                              className: `framer-t7xkbi`,
                              "data-framer-name": `Navigation`,
                              layoutDependency: P,
                              layoutId: `uFuY5muSh`,
                              children: [
                                /*#__PURE__*/ g(j, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ g(i, {
                                    children: /*#__PURE__*/ g(w.p, {
                                      className: `framer-styles-preset-1mtxq02`,
                                      "data-styles-preset": `xQfEv3sH0`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-68ad9c5e-c575-402d-a1b5-a8755b70dbce, rgb(184, 184, 184)))`,
                                      },
                                      children: `Navigation`,
                                    }),
                                  }),
                                  className: `framer-1eogqq7`,
                                  fonts: [`Inter`],
                                  layoutDependency: P,
                                  layoutId: `klr7zj0Y7`,
                                  style: {
                                    "--extracted-r6o4lv": `var(--token-68ad9c5e-c575-402d-a1b5-a8755b70dbce, rgb(184, 184, 184))`,
                                    "--framer-paragraph-spacing": `0px`,
                                  },
                                  verticalAlignment: `center`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ g(R, {
                                  links: [
                                    {
                                      href: { webPageId: `augiA20Il` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `augiA20Il` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `augiA20Il` },
                                      implicitPathVariables: void 0,
                                    },
                                  ],
                                  children: (e) =>
                                    /*#__PURE__*/ g(K, {
                                      height: 34,
                                      children: /*#__PURE__*/ g(J, {
                                        className: `framer-11in2u3-container`,
                                        layoutDependency: P,
                                        layoutId: `JT8bm5sFs-container`,
                                        nodeId: `JT8bm5sFs`,
                                        rendersWithMotion: !0,
                                        scopeId: `ILKjstmAI`,
                                        children: /*#__PURE__*/ g(X, {
                                          EHwggOTIz: `Home`,
                                          height: `100%`,
                                          id: `JT8bm5sFs`,
                                          k50lJsajv: e[0],
                                          layoutId: `JT8bm5sFs`,
                                          Ln4m2O_eg: !1,
                                          nKqPNlRNt: `var(--token-05c8fc94-9d88-4996-8c43-5ba6b09ba5c8, rgb(17, 17, 17))`,
                                          PS6o9QXJp: B,
                                          V9cNkKWhC: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          variant: Z(`tLn4MCqJE`),
                                          width: `100%`,
                                          Y1jKtkJjZ: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          ...rr(
                                            {
                                              x0fyaK3vj: { k50lJsajv: e[2] },
                                              XJf91a7wY: { k50lJsajv: e[1] },
                                            },
                                            C,
                                            O
                                          ),
                                        }),
                                      }),
                                    }),
                                }),
                                /*#__PURE__*/ g(R, {
                                  links: [
                                    {
                                      href: { webPageId: `hxLZfYJsa` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `hxLZfYJsa` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `hxLZfYJsa` },
                                      implicitPathVariables: void 0,
                                    },
                                  ],
                                  children: (e) =>
                                    /*#__PURE__*/ g(K, {
                                      height: 34,
                                      children: /*#__PURE__*/ g(J, {
                                        className: `framer-o8h8ic-container`,
                                        layoutDependency: P,
                                        layoutId: `nNNV_Rfql-container`,
                                        nodeId: `nNNV_Rfql`,
                                        rendersWithMotion: !0,
                                        scopeId: `ILKjstmAI`,
                                        children: /*#__PURE__*/ g(X, {
                                          EHwggOTIz: `Projects`,
                                          height: `100%`,
                                          id: `nNNV_Rfql`,
                                          k50lJsajv: e[0],
                                          layoutId: `nNNV_Rfql`,
                                          Ln4m2O_eg: !1,
                                          nKqPNlRNt: `var(--token-05c8fc94-9d88-4996-8c43-5ba6b09ba5c8, rgb(17, 17, 17))`,
                                          PS6o9QXJp: V,
                                          V9cNkKWhC: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          variant: Z(`tLn4MCqJE`),
                                          width: `100%`,
                                          Y1jKtkJjZ: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          ...rr(
                                            {
                                              x0fyaK3vj: { k50lJsajv: e[2] },
                                              XJf91a7wY: { k50lJsajv: e[1] },
                                            },
                                            C,
                                            O
                                          ),
                                        }),
                                      }),
                                    }),
                                }),
                                /*#__PURE__*/ g(R, {
                                  links: [
                                    {
                                      href: { webPageId: `qJ4Vqcweh` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `qJ4Vqcweh` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `qJ4Vqcweh` },
                                      implicitPathVariables: void 0,
                                    },
                                  ],
                                  children: (e) =>
                                    /*#__PURE__*/ g(K, {
                                      height: 34,
                                      children: /*#__PURE__*/ g(J, {
                                        className: `framer-1yoqfnq-container`,
                                        layoutDependency: P,
                                        layoutId: `OqAezRDCX-container`,
                                        nodeId: `OqAezRDCX`,
                                        rendersWithMotion: !0,
                                        scopeId: `ILKjstmAI`,
                                        children: /*#__PURE__*/ g(X, {
                                          EHwggOTIz: `Contact`,
                                          height: `100%`,
                                          id: `OqAezRDCX`,
                                          k50lJsajv: e[0],
                                          layoutId: `OqAezRDCX`,
                                          Ln4m2O_eg: !1,
                                          nKqPNlRNt: `var(--token-05c8fc94-9d88-4996-8c43-5ba6b09ba5c8, rgb(17, 17, 17))`,
                                          V9cNkKWhC: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          variant: Z(`tLn4MCqJE`),
                                          width: `100%`,
                                          Y1jKtkJjZ: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          ...rr(
                                            {
                                              x0fyaK3vj: { k50lJsajv: e[2] },
                                              XJf91a7wY: { k50lJsajv: e[1] },
                                            },
                                            C,
                                            O
                                          ),
                                        }),
                                      }),
                                    }),
                                }),
                              ],
                            }),
                            /*#__PURE__*/ h(w.nav, {
                              className: `framer-1yaabm7`,
                              "data-framer-name": `Prirority`,
                              layoutDependency: P,
                              layoutId: `ORj_GhqYO`,
                              children: [
                                /*#__PURE__*/ g(j, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ g(i, {
                                    children: /*#__PURE__*/ g(w.p, {
                                      className: `framer-styles-preset-1mtxq02`,
                                      "data-styles-preset": `xQfEv3sH0`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-68ad9c5e-c575-402d-a1b5-a8755b70dbce, rgb(184, 184, 184)))`,
                                      },
                                      children: `Priority`,
                                    }),
                                  }),
                                  className: `framer-1sjohft`,
                                  fonts: [`Inter`],
                                  layoutDependency: P,
                                  layoutId: `L72OBRA99`,
                                  style: {
                                    "--extracted-r6o4lv": `var(--token-68ad9c5e-c575-402d-a1b5-a8755b70dbce, rgb(184, 184, 184))`,
                                    "--framer-paragraph-spacing": `0px`,
                                  },
                                  verticalAlignment: `center`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ g(R, {
                                  links: [
                                    {
                                      href: {
                                        pathVariables: { lfDOM356e: `terms-and-conditions` },
                                        unresolvedPathSlugs: {
                                          lfDOM356e: {
                                            collectionId: `RViPRAe1m`,
                                            collectionItemId: `RCx54CkBL`,
                                          },
                                        },
                                        webPageId: `NG0xugzUy`,
                                      },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: {
                                        pathVariables: { lfDOM356e: `terms-and-conditions` },
                                        unresolvedPathSlugs: {
                                          lfDOM356e: {
                                            collectionId: `RViPRAe1m`,
                                            collectionItemId: `RCx54CkBL`,
                                          },
                                        },
                                        webPageId: `NG0xugzUy`,
                                      },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: {
                                        pathVariables: { lfDOM356e: `terms-and-conditions` },
                                        unresolvedPathSlugs: {
                                          lfDOM356e: {
                                            collectionId: `RViPRAe1m`,
                                            collectionItemId: `RCx54CkBL`,
                                          },
                                        },
                                        webPageId: `NG0xugzUy`,
                                      },
                                      implicitPathVariables: void 0,
                                    },
                                  ],
                                  children: (e) =>
                                    /*#__PURE__*/ g(K, {
                                      height: 34,
                                      children: /*#__PURE__*/ g(J, {
                                        className: `framer-1hzjd2e-container`,
                                        layoutDependency: P,
                                        layoutId: `g8Pyjeeqe-container`,
                                        nodeId: `g8Pyjeeqe`,
                                        rendersWithMotion: !0,
                                        scopeId: `ILKjstmAI`,
                                        children: /*#__PURE__*/ g(X, {
                                          EHwggOTIz: `Terms And Conditions`,
                                          height: `100%`,
                                          id: `g8Pyjeeqe`,
                                          k50lJsajv: e[0],
                                          layoutId: `g8Pyjeeqe`,
                                          Ln4m2O_eg: !1,
                                          nKqPNlRNt: `var(--token-05c8fc94-9d88-4996-8c43-5ba6b09ba5c8, rgb(17, 17, 17))`,
                                          V9cNkKWhC: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          variant: Z(`tLn4MCqJE`),
                                          width: `100%`,
                                          Y1jKtkJjZ: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          ...rr(
                                            {
                                              x0fyaK3vj: { k50lJsajv: e[2] },
                                              XJf91a7wY: { k50lJsajv: e[1] },
                                            },
                                            C,
                                            O
                                          ),
                                        }),
                                      }),
                                    }),
                                }),
                                /*#__PURE__*/ g(R, {
                                  links: [
                                    {
                                      href: {
                                        pathVariables: { lfDOM356e: `privacy-policy` },
                                        unresolvedPathSlugs: {
                                          lfDOM356e: {
                                            collectionId: `RViPRAe1m`,
                                            collectionItemId: `ZQHNQUDNQ`,
                                          },
                                        },
                                        webPageId: `NG0xugzUy`,
                                      },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: {
                                        pathVariables: { lfDOM356e: `privacy-policy` },
                                        unresolvedPathSlugs: {
                                          lfDOM356e: {
                                            collectionId: `RViPRAe1m`,
                                            collectionItemId: `ZQHNQUDNQ`,
                                          },
                                        },
                                        webPageId: `NG0xugzUy`,
                                      },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: {
                                        pathVariables: { lfDOM356e: `privacy-policy` },
                                        unresolvedPathSlugs: {
                                          lfDOM356e: {
                                            collectionId: `RViPRAe1m`,
                                            collectionItemId: `ZQHNQUDNQ`,
                                          },
                                        },
                                        webPageId: `NG0xugzUy`,
                                      },
                                      implicitPathVariables: void 0,
                                    },
                                  ],
                                  children: (e) =>
                                    /*#__PURE__*/ g(K, {
                                      height: 34,
                                      children: /*#__PURE__*/ g(J, {
                                        className: `framer-8dspfh-container`,
                                        layoutDependency: P,
                                        layoutId: `swqwiWTsq-container`,
                                        nodeId: `swqwiWTsq`,
                                        rendersWithMotion: !0,
                                        scopeId: `ILKjstmAI`,
                                        children: /*#__PURE__*/ g(X, {
                                          EHwggOTIz: `Privacy & Policy`,
                                          height: `100%`,
                                          id: `swqwiWTsq`,
                                          k50lJsajv: e[0],
                                          layoutId: `swqwiWTsq`,
                                          Ln4m2O_eg: !1,
                                          nKqPNlRNt: `var(--token-05c8fc94-9d88-4996-8c43-5ba6b09ba5c8, rgb(17, 17, 17))`,
                                          V9cNkKWhC: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          variant: Z(`tLn4MCqJE`),
                                          width: `100%`,
                                          Y1jKtkJjZ: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          ...rr(
                                            {
                                              x0fyaK3vj: { k50lJsajv: e[2] },
                                              XJf91a7wY: { k50lJsajv: e[1] },
                                            },
                                            C,
                                            O
                                          ),
                                        }),
                                      }),
                                    }),
                                }),
                                /*#__PURE__*/ g(R, {
                                  links: [
                                    {
                                      href: { webPageId: `AkY25b8zJ` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `AkY25b8zJ` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `AkY25b8zJ` },
                                      implicitPathVariables: void 0,
                                    },
                                  ],
                                  children: (e) =>
                                    /*#__PURE__*/ g(K, {
                                      height: 34,
                                      children: /*#__PURE__*/ g(J, {
                                        className: `framer-1wi0dur-container`,
                                        layoutDependency: P,
                                        layoutId: `CCpRGXBAD-container`,
                                        nodeId: `CCpRGXBAD`,
                                        rendersWithMotion: !0,
                                        scopeId: `ILKjstmAI`,
                                        children: /*#__PURE__*/ g(X, {
                                          EHwggOTIz: `404`,
                                          height: `100%`,
                                          id: `CCpRGXBAD`,
                                          k50lJsajv: e[0],
                                          layoutId: `CCpRGXBAD`,
                                          Ln4m2O_eg: !1,
                                          nKqPNlRNt: `var(--token-05c8fc94-9d88-4996-8c43-5ba6b09ba5c8, rgb(17, 17, 17))`,
                                          V9cNkKWhC: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          variant: Z(`tLn4MCqJE`),
                                          width: `100%`,
                                          Y1jKtkJjZ: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          ...rr(
                                            {
                                              x0fyaK3vj: { k50lJsajv: e[2] },
                                              XJf91a7wY: { k50lJsajv: e[1] },
                                            },
                                            C,
                                            O
                                          ),
                                        }),
                                      }),
                                    }),
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    /*#__PURE__*/ g(K, {
                      children: /*#__PURE__*/ g(J, {
                        className: `framer-1vvw5vg-container`,
                        isAuthoredByUser: !0,
                        isModuleExternal: !0,
                        layoutDependency: P,
                        layoutId: `vGvRAaThd-container`,
                        nodeId: `vGvRAaThd`,
                        rendersWithMotion: !0,
                        scopeId: `ILKjstmAI`,
                        children: /*#__PURE__*/ g(ot, {
                          alignment: `center`,
                          direction: `left`,
                          fadeOptions: {
                            fadeAlpha: 0,
                            fadeContent: !0,
                            fadeInset: 0,
                            fadeWidth: 25,
                            overflow: !1,
                          },
                          gap: 10,
                          height: `100%`,
                          hoverFactor: 1,
                          id: `vGvRAaThd`,
                          layoutId: `vGvRAaThd`,
                          padding: 0,
                          paddingBottom: 0,
                          paddingLeft: 0,
                          paddingPerSide: !1,
                          paddingRight: 0,
                          paddingTop: 0,
                          sizingOptions: { heightType: !0, widthType: !0 },
                          slots: [
                            /*#__PURE__*/ h(w.div, {
                              className: `framer-1kaekrc`,
                              layoutDependency: P,
                              layoutId: `ZtFIJAjlN`,
                              children: [
                                /*#__PURE__*/ g(j, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ g(i, {
                                    children: /*#__PURE__*/ g(w.h1, {
                                      className: `framer-styles-preset-txvzxa`,
                                      "data-styles-preset": `zAYZkFN3f`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-gdpscs, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                      },
                                      children: `LAVA® STUDIO`,
                                    }),
                                  }),
                                  className: `framer-jwk1tl`,
                                  fonts: [`Inter`],
                                  layoutDependency: P,
                                  layoutId: `ORXZ4aPfZ`,
                                  style: {
                                    "--extracted-gdpscs": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                    "--framer-paragraph-spacing": `0px`,
                                  },
                                  verticalAlignment: `center`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ g(j, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ g(i, {
                                    children: /*#__PURE__*/ g(w.h1, {
                                      className: `framer-styles-preset-txvzxa`,
                                      "data-styles-preset": `zAYZkFN3f`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-gdpscs, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                      },
                                      children: `/`,
                                    }),
                                  }),
                                  className: `framer-l6nq8m`,
                                  fonts: [`Inter`],
                                  layoutDependency: P,
                                  layoutId: `gjaNNj3As`,
                                  style: {
                                    "--extracted-gdpscs": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                    "--framer-paragraph-spacing": `0px`,
                                  },
                                  verticalAlignment: `center`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ g(j, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ g(i, {
                                    children: /*#__PURE__*/ g(w.h1, {
                                      className: `framer-styles-preset-txvzxa`,
                                      "data-styles-preset": `zAYZkFN3f`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-gdpscs, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                      },
                                      children: `Design`,
                                    }),
                                  }),
                                  className: `framer-1v6vdpv`,
                                  fonts: [`Inter`],
                                  layoutDependency: P,
                                  layoutId: `ivsxj7JXN`,
                                  style: {
                                    "--extracted-gdpscs": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                    "--framer-paragraph-spacing": `0px`,
                                  },
                                  verticalAlignment: `center`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ g(j, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ g(i, {
                                    children: /*#__PURE__*/ g(w.h1, {
                                      className: `framer-styles-preset-txvzxa`,
                                      "data-styles-preset": `zAYZkFN3f`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-gdpscs, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                      },
                                      children: `/`,
                                    }),
                                  }),
                                  className: `framer-12mzeph`,
                                  fonts: [`Inter`],
                                  layoutDependency: P,
                                  layoutId: `sTQYX_oUH`,
                                  style: {
                                    "--extracted-gdpscs": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                    "--framer-paragraph-spacing": `0px`,
                                  },
                                  verticalAlignment: `center`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ g(j, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ g(i, {
                                    children: /*#__PURE__*/ g(w.h1, {
                                      className: `framer-styles-preset-txvzxa`,
                                      "data-styles-preset": `zAYZkFN3f`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-gdpscs, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                      },
                                      children: `Development`,
                                    }),
                                  }),
                                  className: `framer-s8ejbn`,
                                  fonts: [`Inter`],
                                  layoutDependency: P,
                                  layoutId: `mxtM9H70t`,
                                  style: {
                                    "--extracted-gdpscs": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                    "--framer-paragraph-spacing": `0px`,
                                  },
                                  verticalAlignment: `center`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                          ],
                          speed: 100,
                          style: { height: `100%`, width: `100%` },
                          width: `100%`,
                        }),
                      }),
                    }),
                    /*#__PURE__*/ h(w.div, {
                      className: `framer-1nkfh33`,
                      "data-framer-name": `Bottom`,
                      layoutDependency: P,
                      layoutId: `w3U_Qxkjp`,
                      children: [
                        /*#__PURE__*/ h(w.div, {
                          className: `framer-11sf7z0`,
                          "data-framer-name": `Designer`,
                          layoutDependency: P,
                          layoutId: `hs3YstWXF`,
                          children: [
                            /*#__PURE__*/ g(j, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ g(i, {
                                children: /*#__PURE__*/ g(w.p, {
                                  className: `framer-styles-preset-kz4is`,
                                  "data-styles-preset": `YrK0iTyFl`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                  },
                                  children: `Created by `,
                                }),
                              }),
                              className: `framer-4twep7`,
                              "data-framer-name": `Designed by`,
                              fonts: [`Inter`],
                              layoutDependency: P,
                              layoutId: `hI9tLcMCm`,
                              style: {
                                "--extracted-r6o4lv": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                opacity: 0.9,
                              },
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ h(w.div, {
                              className: `framer-cdyrqa`,
                              layoutDependency: P,
                              layoutId: `dFe3SCqsv`,
                              children: [
                                /*#__PURE__*/ g(ae, {
                                  background: {
                                    alt: ``,
                                    fit: `fill`,
                                    pixelHeight: 357,
                                    pixelWidth: 361,
                                    sizes: `28px`,
                                    ...mr(ee),
                                    positionX: `center`,
                                    positionY: `top`,
                                  },
                                  className: `framer-116q6gj`,
                                  layoutDependency: P,
                                  layoutId: `Me93JFWbV`,
                                  style: {
                                    borderBottomLeftRadius: 100,
                                    borderBottomRightRadius: 100,
                                    borderTopLeftRadius: 100,
                                    borderTopRightRadius: 100,
                                  },
                                }),
                                /*#__PURE__*/ g(K, {
                                  height: 34,
                                  children: /*#__PURE__*/ g(J, {
                                    className: `framer-1nsp4da-container`,
                                    layoutDependency: P,
                                    layoutId: `edTYIQxsx-container`,
                                    nodeId: `edTYIQxsx`,
                                    rendersWithMotion: !0,
                                    scopeId: `ILKjstmAI`,
                                    children: /*#__PURE__*/ g(X, {
                                      EHwggOTIz: `OCTU Design`,
                                      height: `100%`,
                                      id: `edTYIQxsx`,
                                      k50lJsajv: `https://Octu.design`,
                                      layoutId: `edTYIQxsx`,
                                      Ln4m2O_eg: !1,
                                      nKqPNlRNt: `var(--token-05c8fc94-9d88-4996-8c43-5ba6b09ba5c8, rgb(17, 17, 17))`,
                                      PS6o9QXJp: H,
                                      V9cNkKWhC: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                      variant: Z(`tLn4MCqJE`),
                                      width: `100%`,
                                      Y1jKtkJjZ: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                      y9JzJGT2i: !1,
                                      ...rr({ x0fyaK3vj: { osTCpdEia: !0 } }, C, O),
                                    }),
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                        /*#__PURE__*/ g(w.div, {
                          className: `framer-1807enm`,
                          "data-framer-name": `Copyright`,
                          layoutDependency: P,
                          layoutId: `l9kN47EfN`,
                          children: /*#__PURE__*/ g(j, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ g(i, {
                              children: /*#__PURE__*/ g(w.p, {
                                className: `framer-styles-preset-kz4is`,
                                "data-styles-preset": `YrK0iTyFl`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-alignment": `right`,
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                },
                                children: `© 2025 LAVA® . All rights reserved.`,
                              }),
                            }),
                            className: `framer-qkbup9`,
                            "data-framer-name": `Text`,
                            fonts: [`Inter`],
                            layoutDependency: P,
                            layoutId: `I_M3vscap`,
                            style: {
                              "--extracted-r6o4lv": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                            },
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                            ...rr(
                              {
                                x0fyaK3vj: {
                                  children: /*#__PURE__*/ g(i, {
                                    children: /*#__PURE__*/ g(w.p, {
                                      className: `framer-styles-preset-kz4is`,
                                      "data-styles-preset": `YrK0iTyFl`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-alignment": `center`,
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                      },
                                      children: `© 2025 LAVA® . All rights reserved.`,
                                    }),
                                  }),
                                },
                              },
                              C,
                              O
                            ),
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            }),
          }),
        });
      })),
      (xr = [
        `.framer-jNDxE.framer-3pxk93, .framer-jNDxE .framer-3pxk93 { display: block; }`,
        `.framer-jNDxE.framer-yqjqt2 { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 72px; height: min-content; justify-content: center; overflow: visible; padding: 64px 60px 40px 60px; position: relative; width: 1200px; }`,
        `.framer-jNDxE .framer-1dbntq7 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 80px; height: min-content; justify-content: center; max-width: 1280px; overflow: hidden; padding: 0px; position: relative; width: 100%; z-index: 2; }`,
        `.framer-jNDxE .framer-7mtumv { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-jNDxE .framer-12e89cw { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 48px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        `.framer-jNDxE .framer-ytmptg-container { -webkit-user-select: none; flex: none; height: auto; pointer-events: auto; position: relative; user-select: none; width: auto; }`,
        `.framer-jNDxE .framer-1gr8eu3-container, .framer-jNDxE .framer-2ryymz-container, .framer-jNDxE .framer-1tzcrf6-container, .framer-jNDxE .framer-1krwep5-container, .framer-jNDxE .framer-1h5dmha-container, .framer-jNDxE .framer-11in2u3-container, .framer-jNDxE .framer-o8h8ic-container, .framer-jNDxE .framer-1yoqfnq-container, .framer-jNDxE .framer-1hzjd2e-container, .framer-jNDxE .framer-8dspfh-container, .framer-jNDxE .framer-1wi0dur-container, .framer-jNDxE .framer-1nsp4da-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-jNDxE .framer-1x8uj8d-container { flex: none; height: 24px; position: relative; width: 24px; }`,
        `.framer-jNDxE .framer-1e26kmb { display: grid; flex: none; gap: 24px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(6, minmax(50px, 1fr)); grid-template-rows: repeat(1, minmax(0, 1fr)); height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-jNDxE .framer-172os4h { align-content: flex-start; align-items: flex-start; align-self: start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; grid-column: span 2; height: min-content; justify-content: flex-start; justify-self: start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-jNDxE .framer-18s3djz { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-jNDxE .framer-12a0m1t, .framer-jNDxE .framer-ld6c09, .framer-jNDxE .framer-ik3xl8, .framer-jNDxE .framer-1eogqq7, .framer-jNDxE .framer-1sjohft, .framer-jNDxE .framer-jwk1tl, .framer-jNDxE .framer-l6nq8m, .framer-jNDxE .framer-1v6vdpv, .framer-jNDxE .framer-12mzeph, .framer-jNDxE .framer-s8ejbn { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-jNDxE .framer-16617c { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-start; max-width: 700px; overflow: visible; padding: 8px 0px 8px 0px; position: relative; width: 100%; }`,
        `.framer-jNDxE .framer-1o14g6, .framer-jNDxE .framer-1avl8zf { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-jNDxE .framer-x1mg0b, .framer-jNDxE .framer-qnl709 { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-jNDxE .framer-kemmqb { --framer-input-focused-border-color: var(--token-36ee2a1e-0245-4ebd-b64e-c29cac1b6d1a, #e0e0e0); --framer-input-focused-border-style: solid; --framer-input-focused-border-width: 0px 0px 1px 0px; --framer-input-font-family: "Inter"; --framer-input-font-letter-spacing: 0em; --framer-input-font-line-height: 1.3em; --framer-input-font-size: 16px; --framer-input-font-weight: 400; --framer-input-padding: 10px 0px 10px 0px; --framer-input-wrapper-height: auto; flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-jNDxE .framer-ce45it { --framer-input-focused-border-color: var(--token-36ee2a1e-0245-4ebd-b64e-c29cac1b6d1a, #e0e0e0); --framer-input-focused-border-style: solid; --framer-input-focused-border-width: 0px 0px 1px 0px; --framer-input-font-family: "Inter"; --framer-input-font-letter-spacing: 0em; --framer-input-font-line-height: 1.3em; --framer-input-font-size: 16px; --framer-input-font-weight: 400; --framer-input-padding: 10px 0px 10px 0px; --framer-input-wrapper-height: auto; --framer-textarea-resize: vertical; flex: none; height: auto; min-height: 0px; position: relative; width: 100%; }`,
        `.framer-jNDxE .framer-hs602s-container { flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-jNDxE .framer-1t95uy { align-content: flex-start; align-items: flex-start; align-self: start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; grid-column: span 4; height: min-content; justify-content: space-around; justify-self: start; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-jNDxE .framer-1p2lp1t, .framer-jNDxE .framer-t7xkbi, .framer-jNDxE .framer-1yaabm7 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 18px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
        `.framer-jNDxE .framer-1vvw5vg-container { flex: none; height: 118px; position: relative; width: 100%; }`,
        `.framer-jNDxE .framer-1kaekrc { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: min-content; }`,
        `.framer-jNDxE .framer-1nkfh33 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-jNDxE .framer-11sf7z0 { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        `.framer-jNDxE .framer-4twep7 { -webkit-user-select: none; flex: none; height: auto; pointer-events: auto; position: relative; user-select: none; white-space: pre; width: auto; z-index: 1; }`,
        `.framer-jNDxE .framer-cdyrqa { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
        `.framer-jNDxE .framer-116q6gj { aspect-ratio: 1 / 1; flex: none; height: auto; position: relative; width: 28px; }`,
        `.framer-jNDxE .framer-1807enm { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-end; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        `.framer-jNDxE .framer-qkbup9 { -webkit-user-select: none; flex: 1 0 0px; height: auto; pointer-events: auto; position: relative; user-select: none; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; z-index: 1; }`,
        `.framer-jNDxE.framer-v-gj2qva.framer-yqjqt2 { padding: 64px 32px 40px 32px; width: 810px; }`,
        `.framer-jNDxE.framer-v-gj2qva .framer-1e26kmb { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 80px; }`,
        `.framer-jNDxE.framer-v-gj2qva .framer-172os4h { align-self: unset; gap: 24px; }`,
        `.framer-jNDxE.framer-v-gj2qva .framer-16617c { max-width: unset; }`,
        `.framer-jNDxE.framer-v-gj2qva .framer-hs602s-container { width: auto; }`,
        `.framer-jNDxE.framer-v-gj2qva .framer-1t95uy, .framer-jNDxE.framer-v-1qa9mm3 .framer-172os4h { align-self: unset; }`,
        `.framer-jNDxE.framer-v-1qa9mm3.framer-yqjqt2 { padding: 56px 24px 40px 24px; width: 390px; }`,
        `.framer-jNDxE.framer-v-1qa9mm3 .framer-1dbntq7 { gap: 60px; }`,
        `.framer-jNDxE.framer-v-1qa9mm3 .framer-7mtumv { align-content: flex-start; align-items: flex-start; }`,
        `.framer-jNDxE.framer-v-1qa9mm3 .framer-12e89cw { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 24px; }`,
        `.framer-jNDxE.framer-v-1qa9mm3 .framer-1e26kmb { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 64px; }`,
        `.framer-jNDxE.framer-v-1qa9mm3 .framer-1t95uy { align-self: unset; flex-direction: column; gap: 24px; justify-content: flex-start; }`,
        `.framer-jNDxE.framer-v-1qa9mm3 .framer-1nkfh33 { flex-direction: column; gap: 24px; justify-content: center; }`,
        `.framer-jNDxE.framer-v-1qa9mm3 .framer-11sf7z0 { flex: none; justify-content: center; width: 100%; }`,
        `.framer-jNDxE.framer-v-1qa9mm3 .framer-1807enm { flex: none; width: 100%; }`,
        ...Tt,
        ...xt,
        ...kt,
        ...Nt,
      ]),
      (Sr = M(br, xr, `framer-jNDxE`)),
      (Sr.displayName = `Footer`),
      (Sr.defaultProps = { height: 890, width: 1200 }),
      P(Sr, {
        variant: {
          options: [`ahZjV6moi`, `XJf91a7wY`, `x0fyaK3vj`],
          optionTitles: [`Desktop`, `Tablet`, `Phone`],
          title: `Variant`,
          type: H.Enum,
        },
        aOTr0q51k: { title: `Click 2`, type: H.EventHandler },
        OkVeLCYvg: { title: `Click 3`, type: H.EventHandler },
        agq0c_Y1o: { title: `Click 6`, type: H.EventHandler },
        ZxsSzr3fd: {
          __defaultAssetReference: `data:framer/asset-reference,adJHTBpwmMD8KbA58nfEvwgvSiw.png?originalFilename=OCTU.png&width=361&height=357`,
          title: `Image`,
          type: H.ResponsiveImage,
        },
      }),
      z(
        Sr,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `../../assets/fonts/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `../../assets/fonts/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `../../assets/fonts/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `../../assets/fonts/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `../../assets/fonts/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `../../assets/fonts/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...ir,
          ...ar,
          ...or,
          ...cr,
          ...I(wt),
          ...I(bt),
          ...I(Ot),
          ...I(Mt),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Sr.loader = {
        load: (e, t) =>
          oe(
            [
              () => A(X, {}, t),
              () => A(tr, {}, t),
              () => A($t, {}, t),
              () => t.collectionUtils?.get(`RViPRAe1m`)?.getSlugByRecordId(`RCx54CkBL`, t.locale),
              () => t.collectionUtils?.get(`RViPRAe1m`)?.getSlugByRecordId(`ZQHNQUDNQ`, t.locale),
            ],
            t
          ),
      }));
  }))();
}
function wr(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Tr, Er, Dr, Or, kr, Ar, jr, Mr, Nr;
function Pr() {
  return (Pr = e(() => {
    (v(),
      V(),
      O(),
      t(),
      (Tr = { JnL9Txd8s: { pressed: !0 } }),
      (Er = `framer-n68Gt`),
      (Dr = { JnL9Txd8s: `framer-v-fi9816` }),
      (Or = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (kr = ({ value: e, children: t }) => {
        let n = o(T),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ g(T.Provider, { value: i, children: t });
      }),
      (Ar = w.create(i)),
      (jr = ({ height: e, id: t, width: n, ...r }) => ({ ...r })),
      (Mr = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Nr = M(
        /* @__PURE__ */ _(function (e, t) {
          let r = x(null),
            i = t ?? r,
            a = n(),
            { activeLocale: o, setLocale: s } = U();
          q();
          let { style: c, className: l, layoutId: u, variant: d, ...f } = jr(e),
            {
              baseVariant: p,
              classNames: m,
              clearLoadingGesture: h,
              gestureHandlers: _,
              gestureVariant: v,
              isLoading: y,
              setGestureState: b,
              setVariant: ee,
              variants: S,
            } = ne({
              defaultVariant: `JnL9Txd8s`,
              enabledGestures: Tr,
              ref: i,
              variant: d,
              variantClassNames: Dr,
            }),
            C = Mr(e, S),
            te = L(Er);
          return /*#__PURE__*/ g(D, {
            id: u ?? a,
            children: /*#__PURE__*/ g(Ar, {
              animate: S,
              initial: !1,
              children: /*#__PURE__*/ g(kr, {
                value: Or,
                children: /*#__PURE__*/ g(w.div, {
                  ...f,
                  ..._,
                  className: L(te, `framer-fi9816`, l, m),
                  "data-framer-name": `Primary`,
                  layoutDependency: C,
                  layoutId: `JnL9Txd8s`,
                  ref: i,
                  style: {
                    backgroundColor: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                    borderBottomLeftRadius: 259,
                    borderBottomRightRadius: 259,
                    borderTopLeftRadius: 259,
                    borderTopRightRadius: 259,
                    ...c,
                  },
                  ...wr({ "JnL9Txd8s-pressed": { "data-framer-name": void 0 } }, p, v),
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-n68Gt.framer-8ro8d2, .framer-n68Gt .framer-8ro8d2 { display: block; }`,
          `.framer-n68Gt.framer-fi9816 { cursor: pointer; height: 16px; mix-blend-mode: difference; overflow: hidden; position: relative; width: 16px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-n68Gt.framer-v-fi9816.pressed.framer-fi9816 { aspect-ratio: 1 / 1; height: var(--framer-aspect-ratio-supported, 10px); width: 10px; }`,
        ],
        `framer-n68Gt`
      )),
      (Nr.displayName = `Circle Cursor`),
      (Nr.defaultProps = { height: 16, width: 16 }),
      z(Nr, [{ explicitInter: !0, fonts: [] }], { supportsExplicitInterCodegen: !0 }));
  }))();
}
var Fr, Ir, Lr;
function Rr() {
  return (Rr = e(() => {
    (V(),
      G.loadFonts([
        `FR;InterDisplay-SemiBold`,
        `Inter-Black`,
        `Inter-BlackItalic`,
        `Inter-BoldItalic`,
      ]),
      (Fr = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/gazZKZuUEtvr9ULhdA4SprP0AZ0.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/pe8RoujoPxuTZhqoNzYqHX2MXA.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/teGhWnhH3bCqefKGsIsqFy3hK8.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/qQHxgTnEk6Czu1yW4xS82HQWFOk.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/MJ3N6lfN4iP5Um8rJGqLYl03tE.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/PfdOpgzFf7N2Uye9JX7xRKYTgSc.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/0SEEmmWc3vovhaai4RlRQSWRrz0.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/mkY5Sgyq51ik0AMrSBwhm9DJg.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/X5hj6qzcHUYv7h1390c8Rhm6550.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/gQhNpS3tN86g8RcVKYUUaKt2oMQ.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/cugnVhSraaRyANCaUtI5FV17wk.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/5HcVoGak8k5agFJSaKa4floXVu0.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/rZ5DdENNqIdFTIyQQiP5isO7M.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/P2Bw01CtL0b9wqygO0sSVogWbo.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/05KsVHGDmqXSBXM4yRZ65P8i0s.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/ky8ovPukK4dJ1Pxq74qGhOqCYI.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/vvNSqIj42qeQ2bvCRBIWKHscrc.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/3ZmXbBKToJifDV9gwcifVd1tEY.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/FNfhX3dt4ChuLJq2PwdlxHO7PU.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/gcnfba68tfm7qAyrWRCf9r34jg.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/efTfQcBJ53kM2pB1hezSZ3RDUFs.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/H89BbHkbHDzlxZzxi8uPzTsp90.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/ia3uin3hQWqDrVloC1zEtYHWw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/2A4Xx7CngadFGlVV4xrO06OBHY.woff2`,
              weight: `700`,
            },
          ],
        },
      ]),
      (Ir = [
        `.framer-6R1XM .framer-styles-preset-1c3x8dx:not(.rich-text-wrapper), .framer-6R1XM .framer-styles-preset-1c3x8dx.rich-text-wrapper h1 { --framer-font-family: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold: "Inter", sans-serif; --framer-font-family-bold-italic: "Inter", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'ss01' on, 'ss02' on, 'ss03' on, 'ss04' on, 'ss07' on, 'salt' on; --framer-font-size: 148px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 900; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 700; --framer-letter-spacing: -7px; --framer-line-height: 140px; --framer-paragraph-spacing: 40px; --framer-text-alignment: left; --framer-text-background-padding: 0px 0px 20px 0px; --framer-text-color: var(--token-8a650152-2d6e-46ea-8610-9e6ba7a473d7, #000000); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
        `@media (max-width: 1199px) and (min-width: 810px) { .framer-6R1XM .framer-styles-preset-1c3x8dx:not(.rich-text-wrapper), .framer-6R1XM .framer-styles-preset-1c3x8dx.rich-text-wrapper h1 { --framer-font-family: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold: "Inter", sans-serif; --framer-font-family-bold-italic: "Inter", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'ss01' on, 'ss02' on, 'ss03' on, 'ss04' on, 'ss07' on, 'salt' on; --framer-font-size: 118px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 900; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 700; --framer-letter-spacing: -7px; --framer-line-height: 120px; --framer-paragraph-spacing: 40px; --framer-text-alignment: left; --framer-text-background-padding: 0px 0px 20px 0px; --framer-text-color: var(--token-8a650152-2d6e-46ea-8610-9e6ba7a473d7, #000000); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
        `@media (max-width: 809px) and (min-width: 0px) { .framer-6R1XM .framer-styles-preset-1c3x8dx:not(.rich-text-wrapper), .framer-6R1XM .framer-styles-preset-1c3x8dx.rich-text-wrapper h1 { --framer-font-family: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold: "Inter", sans-serif; --framer-font-family-bold-italic: "Inter", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'ss01' on, 'ss02' on, 'ss03' on, 'ss04' on, 'ss07' on, 'salt' on; --framer-font-size: 88px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 900; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 700; --framer-letter-spacing: -3px; --framer-line-height: 90px; --framer-paragraph-spacing: 0px; --framer-text-alignment: left; --framer-text-background-padding: 0px 0px 20px 0px; --framer-text-color: var(--token-8a650152-2d6e-46ea-8610-9e6ba7a473d7, #000000); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
      ]),
      (Lr = `framer-6R1XM`));
  }))();
}
var zr, Br, Vr;
function Hr() {
  return (Hr = e(() => {
    (V(),
      G.loadFonts([
        `FR;InterDisplay-SemiBold`,
        `Inter-Black`,
        `Inter-BlackItalic`,
        `Inter-BoldItalic`,
      ]),
      (zr = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/gazZKZuUEtvr9ULhdA4SprP0AZ0.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/pe8RoujoPxuTZhqoNzYqHX2MXA.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/teGhWnhH3bCqefKGsIsqFy3hK8.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/qQHxgTnEk6Czu1yW4xS82HQWFOk.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/MJ3N6lfN4iP5Um8rJGqLYl03tE.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/PfdOpgzFf7N2Uye9JX7xRKYTgSc.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/0SEEmmWc3vovhaai4RlRQSWRrz0.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/mkY5Sgyq51ik0AMrSBwhm9DJg.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/X5hj6qzcHUYv7h1390c8Rhm6550.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/gQhNpS3tN86g8RcVKYUUaKt2oMQ.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/cugnVhSraaRyANCaUtI5FV17wk.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/5HcVoGak8k5agFJSaKa4floXVu0.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/rZ5DdENNqIdFTIyQQiP5isO7M.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/P2Bw01CtL0b9wqygO0sSVogWbo.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/05KsVHGDmqXSBXM4yRZ65P8i0s.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/ky8ovPukK4dJ1Pxq74qGhOqCYI.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/vvNSqIj42qeQ2bvCRBIWKHscrc.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/3ZmXbBKToJifDV9gwcifVd1tEY.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/FNfhX3dt4ChuLJq2PwdlxHO7PU.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/gcnfba68tfm7qAyrWRCf9r34jg.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/efTfQcBJ53kM2pB1hezSZ3RDUFs.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/H89BbHkbHDzlxZzxi8uPzTsp90.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/ia3uin3hQWqDrVloC1zEtYHWw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/2A4Xx7CngadFGlVV4xrO06OBHY.woff2`,
              weight: `700`,
            },
          ],
        },
      ]),
      (Br = [
        `.framer-0bCxy .framer-styles-preset-18a6hfr:not(.rich-text-wrapper), .framer-0bCxy .framer-styles-preset-18a6hfr.rich-text-wrapper h2 { --framer-font-family: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold: "Inter", sans-serif; --framer-font-family-bold-italic: "Inter", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'ss01' on, 'ss02' on, 'ss03' on, 'ss04' on, 'ss07' on, 'salt' on; --framer-font-size: 106px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 900; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 700; --framer-letter-spacing: -0.04em; --framer-line-height: 120px; --framer-paragraph-spacing: 40px; --framer-text-alignment: left; --framer-text-background-padding: 0px 0px 8px 0px; --framer-text-color: var(--token-8a650152-2d6e-46ea-8610-9e6ba7a473d7, #000000); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
        `@media (max-width: 1199px) and (min-width: 810px) { .framer-0bCxy .framer-styles-preset-18a6hfr:not(.rich-text-wrapper), .framer-0bCxy .framer-styles-preset-18a6hfr.rich-text-wrapper h2 { --framer-font-family: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold: "Inter", sans-serif; --framer-font-family-bold-italic: "Inter", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'ss01' on, 'ss02' on, 'ss03' on, 'ss04' on, 'ss07' on, 'salt' on; --framer-font-size: 92px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 900; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 700; --framer-letter-spacing: -0.04em; --framer-line-height: 120px; --framer-paragraph-spacing: 40px; --framer-text-alignment: left; --framer-text-background-padding: 0px 0px 8px 0px; --framer-text-color: var(--token-8a650152-2d6e-46ea-8610-9e6ba7a473d7, #000000); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
        `@media (max-width: 809px) and (min-width: 0px) { .framer-0bCxy .framer-styles-preset-18a6hfr:not(.rich-text-wrapper), .framer-0bCxy .framer-styles-preset-18a6hfr.rich-text-wrapper h2 { --framer-font-family: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold: "Inter", sans-serif; --framer-font-family-bold-italic: "Inter", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'ss01' on, 'ss02' on, 'ss03' on, 'ss04' on, 'ss07' on, 'salt' on; --framer-font-size: 76px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 900; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 700; --framer-letter-spacing: -0.04em; --framer-line-height: 100%; --framer-paragraph-spacing: 0px; --framer-text-alignment: left; --framer-text-background-padding: 0px 0px 8px 0px; --framer-text-color: var(--token-8a650152-2d6e-46ea-8610-9e6ba7a473d7, #000000); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
      ]),
      (Vr = `framer-0bCxy`));
  }))();
}
var Ur, Wr, Gr;
function Kr() {
  return (Kr = e(() => {
    (V(),
      G.loadFonts([
        `FR;InterDisplay-SemiBold`,
        `Inter-Black`,
        `Inter-BlackItalic`,
        `Inter-BoldItalic`,
      ]),
      (Ur = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/gazZKZuUEtvr9ULhdA4SprP0AZ0.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/pe8RoujoPxuTZhqoNzYqHX2MXA.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/teGhWnhH3bCqefKGsIsqFy3hK8.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/qQHxgTnEk6Czu1yW4xS82HQWFOk.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/MJ3N6lfN4iP5Um8rJGqLYl03tE.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/PfdOpgzFf7N2Uye9JX7xRKYTgSc.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter Display`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter Display`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/0SEEmmWc3vovhaai4RlRQSWRrz0.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/mkY5Sgyq51ik0AMrSBwhm9DJg.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/X5hj6qzcHUYv7h1390c8Rhm6550.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/gQhNpS3tN86g8RcVKYUUaKt2oMQ.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/cugnVhSraaRyANCaUtI5FV17wk.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/5HcVoGak8k5agFJSaKa4floXVu0.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/rZ5DdENNqIdFTIyQQiP5isO7M.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/P2Bw01CtL0b9wqygO0sSVogWbo.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/05KsVHGDmqXSBXM4yRZ65P8i0s.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/ky8ovPukK4dJ1Pxq74qGhOqCYI.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/vvNSqIj42qeQ2bvCRBIWKHscrc.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/3ZmXbBKToJifDV9gwcifVd1tEY.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/FNfhX3dt4ChuLJq2PwdlxHO7PU.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/gcnfba68tfm7qAyrWRCf9r34jg.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/efTfQcBJ53kM2pB1hezSZ3RDUFs.woff2`,
              weight: `900`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/H89BbHkbHDzlxZzxi8uPzTsp90.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/ia3uin3hQWqDrVloC1zEtYHWw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/2A4Xx7CngadFGlVV4xrO06OBHY.woff2`,
              weight: `700`,
            },
          ],
        },
      ]),
      (Wr = [
        `.framer-rJx74 .framer-styles-preset-m03qoc:not(.rich-text-wrapper), .framer-rJx74 .framer-styles-preset-m03qoc.rich-text-wrapper h2 { --framer-font-family: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold: "Inter", sans-serif; --framer-font-family-bold-italic: "Inter", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'ss01' on, 'ss02' on, 'ss03' on, 'ss04' on, 'ss07' on, 'salt' on; --framer-font-size: 70px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 900; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 700; --framer-letter-spacing: -0.04em; --framer-line-height: 80px; --framer-paragraph-spacing: 40px; --framer-text-alignment: left; --framer-text-background-padding: 0px; --framer-text-color: var(--token-f29541d4-a784-41e4-8dc3-507539dde244, #0a0a0a); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
        `@media (max-width: 1199px) and (min-width: 810px) { .framer-rJx74 .framer-styles-preset-m03qoc:not(.rich-text-wrapper), .framer-rJx74 .framer-styles-preset-m03qoc.rich-text-wrapper h2 { --framer-font-family: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold: "Inter", sans-serif; --framer-font-family-bold-italic: "Inter", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'ss01' on, 'ss02' on, 'ss03' on, 'ss04' on, 'ss07' on, 'salt' on; --framer-font-size: 48px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 900; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 700; --framer-letter-spacing: -0.04em; --framer-line-height: 53px; --framer-paragraph-spacing: 0px; --framer-text-alignment: left; --framer-text-background-padding: 0px; --framer-text-color: var(--token-f29541d4-a784-41e4-8dc3-507539dde244, #0a0a0a); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
        `@media (max-width: 809px) and (min-width: 0px) { .framer-rJx74 .framer-styles-preset-m03qoc:not(.rich-text-wrapper), .framer-rJx74 .framer-styles-preset-m03qoc.rich-text-wrapper h2 { --framer-font-family: "Inter Display", "Inter Display Placeholder", sans-serif; --framer-font-family-bold: "Inter", sans-serif; --framer-font-family-bold-italic: "Inter", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'ss01' on, 'ss02' on, 'ss03' on, 'ss04' on, 'ss07' on, 'salt' on; --framer-font-size: 48px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 900; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 700; --framer-letter-spacing: -0.04em; --framer-line-height: 64px; --framer-paragraph-spacing: 40px; --framer-text-alignment: left; --framer-text-background-padding: 0px; --framer-text-color: var(--token-f29541d4-a784-41e4-8dc3-507539dde244, #0a0a0a); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
      ]),
      (Gr = `framer-rJx74`));
  }))();
}
var qr, Jr, Yr, Xr;
function Zr() {
  return (Zr = e(() => {
    (v(),
      V(),
      t(),
      (qr = `url('data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><path d="M 0 7 C 0 3.134 4.925 0 11 0 C 17.075 0 22 3.134 22 7 C 22 10.866 17.075 14 11 14 C 4.925 14 0 10.866 0 7 Z" fill="var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))" height="14px" id="HtJGBPHuq" transform="translate(5 12.5)" width="22px"/><path d="M 22 5 C 20.398 2.087 16.078 0 10.999 0 C 5.921 0 1.602 2.087 0 5 Z" fill="var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))" height="5px" id="gUXNYPG2k" transform="translate(5 5)" width="22px"/></svg>') alpha no-repeat center / auto var(--framer-icon-mask-mode, add), var(--framer-icon-mask, none)`),
      (Jr = /*#__PURE__*/ _((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ g(w.div, { ...a, layoutId: r, ref: t })
          : /*#__PURE__*/ g(`div`, { ...a, ref: t });
      })),
      (Yr = ({ height: e, id: t, width: n, ...r }) => ({ ...r })),
      (Xr = M(
        /* @__PURE__ */ _(function (e, t) {
          let { style: n, className: r, layoutId: i, variant: a, ...o } = Yr(e);
          return /*#__PURE__*/ g(Jr, {
            ...o,
            className: L(`framer-QPETq`, r),
            layoutId: i,
            ref: t,
            style: { ...n },
          });
        }),
        [
          `.framer-QPETq { -webkit-mask: ${qr}; aspect-ratio: 1; background-color: var(--token-f29541d4-a784-41e4-8dc3-507539dde244, #0a0a0a); mask: ${qr}; width: 32px; }`,
        ],
        `framer-QPETq`
      )),
      (Xr.displayName = `Dark`));
  }))();
}
var Qr, $r, ei, ti;
function ni() {
  return (ni = e(() => {
    (v(),
      V(),
      t(),
      (Qr = `url('data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><path d="M 0 7 C 0 3.134 4.925 0 11 0 C 17.075 0 22 3.134 22 7 C 22 10.866 17.075 14 11 14 C 4.925 14 0 10.866 0 7 Z" fill="var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))" height="14px" id="lvz1owD3g" transform="translate(5 12.5)" width="22px"/><path d="M 22 5 C 20.398 2.087 16.078 0 10.999 0 C 5.921 0 1.602 2.087 0 5 Z" fill="var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))" height="5px" id="x1DAOqhL8" transform="translate(5 5)" width="22px"/></svg>') alpha no-repeat center / auto var(--framer-icon-mask-mode, add), var(--framer-icon-mask, none)`),
      ($r = /*#__PURE__*/ _((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ g(w.div, { ...a, layoutId: r, ref: t })
          : /*#__PURE__*/ g(`div`, { ...a, ref: t });
      })),
      (ei = ({ height: e, id: t, width: n, ...r }) => ({ ...r })),
      (ti = M(
        /* @__PURE__ */ _(function (e, t) {
          let { style: n, className: r, layoutId: i, variant: a, ...o } = ei(e);
          return /*#__PURE__*/ g($r, {
            ...o,
            className: L(`framer-rrhV4`, r),
            layoutId: i,
            ref: t,
            style: { ...n },
          });
        }),
        [
          `.framer-rrhV4 { -webkit-mask: ${Qr}; aspect-ratio: 1; background-color: var(--token-61554433-7bdb-4b29-9de8-221add126b06, #ffffff); mask: ${Qr}; width: 32px; }`,
        ],
        `framer-rrhV4`
      )),
      (ti.displayName = `Light`));
  }))();
}
function ri(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var ii, ai, oi, si, ci, li, ui, di, fi, pi, mi, hi;
function gi() {
  return (gi = e(() => {
    (v(),
      V(),
      O(),
      t(),
      Ct(),
      Zr(),
      ni(),
      (ii = [`vmJbEWrel`, `LKPiJ1Z9D`]),
      (ai = `framer-3SXJM`),
      (oi = { LKPiJ1Z9D: `framer-v-1gbgemt`, vmJbEWrel: `framer-v-5p1dfs` }),
      (si = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (ci = ({ value: e, children: t }) => {
        let n = o(T),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ g(T.Provider, { value: i, children: t });
      }),
      (li = { Dark: `LKPiJ1Z9D`, Light: `vmJbEWrel` }),
      (ui = w.create(i)),
      (di = ({ brandName: e, height: t, id: n, link: r, textColor: i, width: a, ...o }) => ({
        ...o,
        LY09wwu3p:
          i ??
          o.LY09wwu3p ??
          `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
        UMJ_NFAng: r ?? o.UMJ_NFAng,
        variant: li[o.variant] ?? o.variant ?? `vmJbEWrel`,
        x_b8WM08M: e ?? o.x_b8WM08M ?? `LAVA®`,
      })),
      (fi = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (pi = /*#__PURE__*/ _(function (e, t) {
        let r = x(null),
          a = t ?? r,
          o = n(),
          { activeLocale: s, contentLocale: c, setLocale: l } = U();
        q();
        let {
            style: u,
            className: d,
            layoutId: f,
            variant: p,
            LY09wwu3p: m,
            x_b8WM08M: _,
            UMJ_NFAng: v,
            ...y
          } = di(e),
          {
            baseVariant: b,
            classNames: ee,
            clearLoadingGesture: S,
            gestureHandlers: C,
            gestureVariant: te,
            isLoading: T,
            setGestureState: E,
            setVariant: O,
            variants: k,
          } = ne({
            cycleOrder: ii,
            defaultVariant: `vmJbEWrel`,
            ref: a,
            variant: p,
            variantClassNames: oi,
          }),
          A = fi(e, k),
          M = L(ai, St);
        return /*#__PURE__*/ g(D, {
          id: f ?? o,
          children: /*#__PURE__*/ g(ui, {
            animate: k,
            initial: !1,
            children: /*#__PURE__*/ g(ci, {
              value: si,
              children: /*#__PURE__*/ g(pe, {
                href: v,
                motionChild: !0,
                nodeId: `vmJbEWrel`,
                openInNewTab: !1,
                scopeId: `eL0IXP8Xj`,
                children: /*#__PURE__*/ h(w.a, {
                  ...y,
                  ...C,
                  className: `${L(M, `framer-5p1dfs`, d, ee)} framer-1hi4af`,
                  "data-framer-name": `Light`,
                  layoutDependency: A,
                  layoutId: `vmJbEWrel`,
                  ref: a,
                  style: { ...u },
                  ...ri({ LKPiJ1Z9D: { "data-framer-name": `Dark` } }, b, te),
                  children: [
                    /*#__PURE__*/ g(se, {
                      animated: !0,
                      className: `framer-13w9mry`,
                      Component: ti,
                      "data-framer-name": `Logo`,
                      layoutDependency: A,
                      layoutId: `JXxN4Ro2c`,
                      ...ri({ LKPiJ1Z9D: { Component: Xr } }, b, te),
                    }),
                    /*#__PURE__*/ g(j, {
                      __fromCanvasComponent: !0,
                      children: /*#__PURE__*/ g(i, {
                        children: /*#__PURE__*/ g(w.p, {
                          className: `framer-styles-preset-16zkny`,
                          "data-styles-preset": `dn4SBv53G`,
                          style: {
                            "--framer-text-color": `var(--extracted-r6o4lv, var(--variable-reference-LY09wwu3p-eL0IXP8Xj))`,
                          },
                          children: `BROG®`,
                        }),
                      }),
                      className: `framer-u1mgpq`,
                      "data-framer-name": `Brog®`,
                      fonts: [`Inter`],
                      layoutDependency: A,
                      layoutId: `B46avaIXx`,
                      style: {
                        "--extracted-r6o4lv": `var(--variable-reference-LY09wwu3p-eL0IXP8Xj)`,
                        "--framer-paragraph-spacing": `0px`,
                        "--variable-reference-LY09wwu3p-eL0IXP8Xj": m,
                      },
                      text: _,
                      variants: {
                        LKPiJ1Z9D: {
                          "--extracted-r6o4lv": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                        },
                      },
                      verticalAlignment: `center`,
                      withExternalLayout: !0,
                      ...ri(
                        {
                          LKPiJ1Z9D: {
                            children: /*#__PURE__*/ g(i, {
                              children: /*#__PURE__*/ g(w.p, {
                                className: `framer-styles-preset-16zkny`,
                                "data-styles-preset": `dn4SBv53G`,
                                style: {
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10)))`,
                                },
                                children: `BROG®`,
                              }),
                            }),
                          },
                        },
                        b,
                        te
                      ),
                    }),
                  ],
                }),
              }),
            }),
          }),
        });
      })),
      (mi = [
        `.framer-3SXJM.framer-1hi4af, .framer-3SXJM .framer-1hi4af { display: block; }`,
        `.framer-3SXJM.framer-5p1dfs { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; text-decoration: none; width: min-content; }`,
        `.framer-3SXJM .framer-13w9mry { flex: none; height: auto; position: relative; width: 32px; }`,
        `.framer-3SXJM .framer-u1mgpq { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        ...xt,
      ]),
      (hi = M(pi, mi, `framer-3SXJM`)),
      (hi.displayName = `Logo`),
      (hi.defaultProps = { height: 32, width: 102 }),
      P(hi, {
        variant: {
          options: [`vmJbEWrel`, `LKPiJ1Z9D`],
          optionTitles: [`Light`, `Dark`],
          title: `Variant`,
          type: H.Enum,
        },
        LY09wwu3p: {
          defaultValue: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
          title: `Text Color`,
          type: H.Color,
        },
        x_b8WM08M: {
          defaultValue: `LAVA®`,
          displayTextArea: !1,
          title: `Brand Name`,
          type: H.String,
        },
        onx_b8WM08MChange: { changes: `x_b8WM08M`, type: H.ChangeHandler },
        UMJ_NFAng: { title: `Link`, type: H.Link },
      }),
      z(
        hi,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `../../assets/fonts/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `../../assets/fonts/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `../../assets/fonts/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `../../assets/fonts/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `../../assets/fonts/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `../../assets/fonts/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...I(bt),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
function _i(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var vi, yi, bi, xi, Si, Ci, wi, Ti, Ei, Di, Oi;
function ki() {
  return (ki = e(() => {
    (v(),
      V(),
      O(),
      t(),
      (vi = { Ew9Eb6Mij: { hover: !0 }, qIjXwjtE7: { hover: !0 } }),
      (yi = [`Ew9Eb6Mij`, `qIjXwjtE7`]),
      (bi = `framer-0ewQt`),
      (xi = { Ew9Eb6Mij: `framer-v-1n963yy`, qIjXwjtE7: `framer-v-ctr1nv` }),
      (Si = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Ci = ({ value: e, children: t }) => {
        let n = o(T),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ g(T.Provider, { value: i, children: t });
      }),
      (wi = w.create(i)),
      (Ti = { Close: `qIjXwjtE7`, Menu: `Ew9Eb6Mij` }),
      (Ei = ({ click: e, color: t, height: n, id: r, width: i, ...a }) => ({
        ...a,
        uqpqGTtYU: e ?? a.uqpqGTtYU,
        variant: Ti[a.variant] ?? a.variant ?? `Ew9Eb6Mij`,
        xeJO5SmKg:
          t ??
          a.xeJO5SmKg ??
          `var(--token-5e4a9a17-35e5-4f0c-b88b-7a6cb15bd7f2, rgb(255, 255, 255))`,
      })),
      (Di = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Oi = M(
        /* @__PURE__ */ _(function (e, t) {
          let r = x(null),
            i = t ?? r,
            a = n(),
            { activeLocale: o, setLocale: s } = U();
          q();
          let {
              style: c,
              className: l,
              layoutId: u,
              variant: d,
              xeJO5SmKg: f,
              uqpqGTtYU: p,
              ...m
            } = Ei(e),
            {
              baseVariant: _,
              classNames: v,
              clearLoadingGesture: y,
              gestureHandlers: b,
              gestureVariant: ee,
              isLoading: S,
              setGestureState: C,
              setVariant: te,
              variants: T,
            } = ne({
              cycleOrder: yi,
              defaultVariant: `Ew9Eb6Mij`,
              enabledGestures: vi,
              ref: i,
              variant: d,
              variantClassNames: xi,
            }),
            E = Di(e, T),
            { activeVariantCallback: O, delay: k } = he(_),
            A = O(async (...e) => {
              if ((C({ isPressed: !1 }), p && (await p(...e)) === !1)) return !1;
            }),
            j = L(bi);
          return /*#__PURE__*/ g(D, {
            id: u ?? a,
            children: /*#__PURE__*/ g(wi, {
              animate: T,
              initial: !1,
              children: /*#__PURE__*/ g(Ci, {
                value: Si,
                children: /*#__PURE__*/ h(w.div, {
                  ...m,
                  ...b,
                  className: L(j, `framer-1n963yy`, l, v),
                  "data-framer-name": `Menu`,
                  "data-highlight": !0,
                  layoutDependency: E,
                  layoutId: `Ew9Eb6Mij`,
                  onTap: A,
                  ref: i,
                  style: { ...c },
                  ..._i(
                    {
                      "Ew9Eb6Mij-hover": { "data-framer-name": void 0 },
                      "qIjXwjtE7-hover": { "data-framer-name": void 0 },
                      qIjXwjtE7: { "data-framer-name": `Close` },
                    },
                    _,
                    ee
                  ),
                  children: [
                    /*#__PURE__*/ g(w.div, {
                      className: `framer-1w2ntay`,
                      "data-framer-name": `Line`,
                      layoutDependency: E,
                      layoutId: `E0Ue5uvwW`,
                      style: { backgroundColor: f, rotate: 0 },
                      variants: {
                        "Ew9Eb6Mij-hover": { rotate: 0 },
                        "qIjXwjtE7-hover": { rotate: -35 },
                        qIjXwjtE7: { rotate: -20 },
                      },
                    }),
                    /*#__PURE__*/ g(w.div, {
                      className: `framer-mq5whr`,
                      "data-framer-name": `Line`,
                      layoutDependency: E,
                      layoutId: `SiOrnuA8p`,
                      style: { backgroundColor: f, rotate: 0 },
                      variants: {
                        "Ew9Eb6Mij-hover": { rotate: 0 },
                        "qIjXwjtE7-hover": { rotate: 35 },
                        qIjXwjtE7: { rotate: 20 },
                      },
                    }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-0ewQt.framer-yf10k, .framer-0ewQt .framer-yf10k { display: block; }`,
          `.framer-0ewQt.framer-1n963yy { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 24px; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 48px; }`,
          `.framer-0ewQt .framer-1w2ntay { flex: none; height: 2px; overflow: hidden; position: absolute; right: 0px; top: 6px; width: 48px; z-index: 1; }`,
          `.framer-0ewQt .framer-mq5whr { bottom: 6px; flex: none; height: 2px; overflow: hidden; position: absolute; right: 0px; width: 28px; z-index: 1; }`,
          `.framer-0ewQt.framer-v-ctr1nv .framer-1w2ntay { left: calc(50.00000000000002% - 36px / 2); right: unset; top: calc(50.00000000000002% - 2px / 2); width: 36px; }`,
          `.framer-0ewQt.framer-v-ctr1nv .framer-mq5whr { bottom: unset; left: calc(50.00000000000002% - 36px / 2); right: unset; top: calc(50.00000000000002% - 2px / 2); width: 36px; }`,
          `.framer-0ewQt.framer-v-1n963yy.hover .framer-1w2ntay { width: 28px; }`,
          `.framer-0ewQt.framer-v-1n963yy.hover .framer-mq5whr { width: 48px; }`,
          `.framer-0ewQt.framer-v-ctr1nv.hover .framer-1w2ntay { right: unset; }`,
          `.framer-0ewQt.framer-v-ctr1nv.hover .framer-mq5whr { bottom: unset; right: unset; }`,
        ],
        `framer-0ewQt`
      )),
      (Oi.displayName = `Hamburger Menu`),
      (Oi.defaultProps = { height: 24, width: 48 }),
      P(Oi, {
        variant: {
          options: [`Ew9Eb6Mij`, `qIjXwjtE7`],
          optionTitles: [`Menu`, `Close`],
          title: `Variant`,
          type: H.Enum,
        },
        xeJO5SmKg: {
          defaultValue: `var(--token-5e4a9a17-35e5-4f0c-b88b-7a6cb15bd7f2, rgb(255, 255, 255)) /* {"name":"Light 100"} */`,
          title: `Color`,
          type: H.Color,
        },
        uqpqGTtYU: { title: `Click`, type: H.EventHandler },
      }),
      z(Oi, [{ explicitInter: !0, fonts: [] }], { supportsExplicitInterCodegen: !0 }));
  }))();
}
function Ai(
  e,
  { showYear: t, showMonth: n, showWeekday: r, showMinutes: i, showSeconds: a },
  o,
  s,
  c
) {
  let l = /* @__PURE__ */ new Date(),
    u = !r && !n && t;
  switch (e) {
    case `date`:
      return new Intl.DateTimeFormat(c, {
        weekday: r ? `long` : void 0,
        day: u ? void 0 : `numeric`,
        month: n ? s : void 0,
        year: t ? `numeric` : void 0,
      }).format(l);
    case `time`:
      return new Intl.DateTimeFormat(c, {
        hour: `numeric`,
        minute: i ? `numeric` : void 0,
        second: a && i ? `numeric` : void 0,
        hour12: o === `12h`,
      }).format(l);
    default:
      return new Intl.DateTimeFormat(c).format(l);
  }
}
function ji(e) {
  let {
      outputType: t,
      timeFormat: n,
      showYear: i,
      showMonth: a,
      showWeekday: o,
      showMinutes: s,
      showSeconds: c,
      monthFormat: l,
      color: u,
      font: f,
      tabularFont: m,
    } = { ...Ni, ...e },
    h = me(),
    _ = p(
      () =>
        Ai(
          t,
          { showYear: i, showMonth: a, showWeekday: o, showMinutes: s, showSeconds: c },
          n,
          l,
          h
        ),
      [h, l, t, s, a, c, o, i, n]
    ),
    v = x(),
    b = p(
      (e) => {
        if (e === null) {
          clearTimeout(v.current);
          return;
        }
        let t,
          n = () => {
            let r = /* @__PURE__ */ new Date(),
              i = /* @__PURE__ */ new Date().setSeconds(r.getSeconds() + 1, 0) - +r;
            v.current = setTimeout(n, i);
            let a = _();
            t !== a && ((e.textContent = a), (t = a));
          };
        n();
      },
      [_]
    ),
    [ee, S] = y(!1),
    C = le.current() === le.canvas;
  return (
    d(() => {
      r(() => S(!0));
    }, [C]),
    /*#__PURE__*/ g(`p`, {
      suppressHydrationWarning: !0,
      style: {
        margin: 0,
        padding: 0,
        color: u,
        fontFamily: Mi,
        fontWeight: 500,
        fontSize: 16,
        lineHeight: 1,
        visibility: ee ? `visible` : `hidden`,
        ...f,
        fontVariantNumeric: m ? `tabular-nums` : `normal`,
        whiteSpace: `nowrap`,
      },
      ref: C ? void 0 : b,
      children: _(),
    })
  );
}
var Mi, Ni;
function Pi() {
  return (Pi = e(() => {
    (v(),
      V(),
      t(),
      (Mi = `"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"`),
      (Ni = {
        height: 20,
        width: 140,
        outputType: `time`,
        color: `#999`,
        timeFormat: `24h`,
        showYear: !0,
        showMonth: !0,
        showWeekday: !0,
        showMinutes: !0,
        showSeconds: !0,
        monthFormat: `long`,
        alignment: `center`,
      }),
      (ji.displayName = `Time & Date`),
      P(ji, {
        outputType: {
          title: `Type`,
          type: H.Enum,
          displaySegmentedControl: !0,
          options: [`date`, `time`],
          optionTitles: [`Date`, `Time`],
          defaultValue: Ni.outputType,
        },
        showWeekday: {
          title: `Day`,
          type: H.Boolean,
          enabledTitle: `Show`,
          disabledTitle: `Hide`,
          defaultValue: Ni.showWeekday,
          hidden: (e) => e.outputType !== `date`,
        },
        showMonth: {
          title: `Month`,
          type: H.Boolean,
          enabledTitle: `Show`,
          disabledTitle: `Hide`,
          defaultValue: Ni.showMonth,
          hidden: (e) => e.outputType !== `date`,
        },
        monthFormat: {
          title: `Format`,
          type: H.Enum,
          options: [`short`, `long`, `numeric`],
          optionTitles: [`Short`, `Long`, `Numeric`],
          defaultValue: Ni.monthFormat,
          hidden: (e) => e.outputType !== `date` || !e.showMonth,
        },
        showYear: {
          title: `Year`,
          type: H.Boolean,
          enabledTitle: `Show`,
          disabledTitle: `Hide`,
          defaultValue: Ni.showYear,
          hidden: (e) => e.outputType !== `date`,
        },
        timeFormat: {
          title: `Format`,
          type: H.Enum,
          options: [`12h`, `24h`],
          optionTitles: [`12h`, `24h`],
          displaySegmentedControl: !0,
          defaultValue: Ni.timeFormat,
          hidden: (e) => e.outputType !== `time`,
        },
        showMinutes: {
          title: `Minutes`,
          type: H.Boolean,
          enabledTitle: `Show`,
          disabledTitle: `Hide`,
          defaultValue: Ni.showMinutes,
          hidden: (e) => e.outputType !== `time`,
        },
        showSeconds: {
          title: `Seconds`,
          type: H.Boolean,
          enabledTitle: `Show`,
          disabledTitle: `Hide`,
          defaultValue: Ni.showSeconds,
          hidden: (e) => e.outputType !== `time` || !e.showMinutes,
        },
        font: { type: H.Font, controls: `extended` },
        tabularFont: { title: `Tabular`, type: H.Boolean, defaultValue: !0 },
        color: { type: H.Color, defaultValue: Ni.color },
      }));
  }))();
}
function Fi(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Ii, Li, Ri, zi, Bi, Vi, Hi, Ui, Wi, Gi, Ki;
function qi() {
  return (qi = e(() => {
    (v(),
      V(),
      O(),
      t(),
      Pi(),
      (Ii = F(ji)),
      (Li = [`gOEqV4nDX`, `UqVANiPX8`]),
      (Ri = `framer-KIlta`),
      (zi = { gOEqV4nDX: `framer-v-1t7he1r`, UqVANiPX8: `framer-v-12tfgvo` }),
      (Bi = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Vi = ({ value: e, children: t }) => {
        let n = o(T),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ g(T.Provider, { value: i, children: t });
      }),
      (Hi = w.create(i)),
      (Ui = { Desktop: `gOEqV4nDX`, Mobile: `UqVANiPX8` }),
      (Wi = ({ color: e, height: t, id: n, width: r, ...i }) => ({
        ...i,
        Oi3moMIbh:
          e ??
          i.Oi3moMIbh ??
          `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
        variant: Ui[i.variant] ?? i.variant ?? `gOEqV4nDX`,
      })),
      (Gi = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Ki = M(
        /* @__PURE__ */ _(function (e, t) {
          let r = x(null),
            i = t ?? r,
            a = n(),
            { activeLocale: o, setLocale: s } = U();
          q();
          let { style: c, className: l, layoutId: u, variant: d, Oi3moMIbh: f, ...p } = Wi(e),
            {
              baseVariant: m,
              classNames: _,
              clearLoadingGesture: v,
              gestureHandlers: y,
              gestureVariant: b,
              isLoading: ee,
              setGestureState: S,
              setVariant: C,
              variants: te,
            } = ne({
              cycleOrder: Li,
              defaultVariant: `gOEqV4nDX`,
              ref: i,
              variant: d,
              variantClassNames: zi,
            }),
            T = Gi(e, te),
            E = L(Ri);
          return /*#__PURE__*/ g(D, {
            id: u ?? a,
            children: /*#__PURE__*/ g(Hi, {
              animate: te,
              initial: !1,
              children: /*#__PURE__*/ g(Vi, {
                value: Bi,
                children: /*#__PURE__*/ h(w.div, {
                  ...p,
                  ...y,
                  className: L(E, `framer-1t7he1r`, l, _),
                  "data-framer-name": `Desktop`,
                  layoutDependency: T,
                  layoutId: `gOEqV4nDX`,
                  ref: i,
                  style: { ...c },
                  ...Fi({ UqVANiPX8: { "data-framer-name": `Mobile` } }, m, b),
                  children: [
                    /*#__PURE__*/ g(K, {
                      children: /*#__PURE__*/ g(J, {
                        className: `framer-1oj460h-container`,
                        isAuthoredByUser: !0,
                        isModuleExternal: !0,
                        layoutDependency: T,
                        layoutId: `YCBBe4j3V-container`,
                        nodeId: `YCBBe4j3V`,
                        rendersWithMotion: !0,
                        scopeId: `ZYlvsifas`,
                        children: /*#__PURE__*/ g(ji, {
                          color: f,
                          font: {
                            fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                            fontSize: `38px`,
                            fontStyle: `normal`,
                            fontWeight: 500,
                            letterSpacing: `0em`,
                            lineHeight: `1.2em`,
                          },
                          height: `100%`,
                          id: `YCBBe4j3V`,
                          layoutId: `YCBBe4j3V`,
                          monthFormat: `long`,
                          outputType: `date`,
                          showMinutes: !0,
                          showMonth: !0,
                          showSeconds: !0,
                          showWeekday: !1,
                          showYear: !1,
                          tabularFont: !1,
                          timeFormat: `24h`,
                          width: `100%`,
                          ...Fi(
                            {
                              UqVANiPX8: {
                                font: {
                                  fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                  fontSize: `22px`,
                                  fontStyle: `normal`,
                                  fontWeight: 500,
                                  letterSpacing: `0em`,
                                  lineHeight: `1.2em`,
                                },
                              },
                            },
                            m,
                            b
                          ),
                        }),
                      }),
                    }),
                    /*#__PURE__*/ g(K, {
                      children: /*#__PURE__*/ g(J, {
                        className: `framer-1jlbt1a-container`,
                        isAuthoredByUser: !0,
                        isModuleExternal: !0,
                        layoutDependency: T,
                        layoutId: `yya3QcNcV-container`,
                        nodeId: `yya3QcNcV`,
                        rendersWithMotion: !0,
                        scopeId: `ZYlvsifas`,
                        children: /*#__PURE__*/ g(ji, {
                          color: f,
                          font: {
                            fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                            fontSize: `38px`,
                            fontStyle: `normal`,
                            fontWeight: 500,
                            letterSpacing: `0em`,
                            lineHeight: `1.2em`,
                          },
                          height: `100%`,
                          id: `yya3QcNcV`,
                          layoutId: `yya3QcNcV`,
                          monthFormat: `long`,
                          outputType: `time`,
                          showMinutes: !0,
                          showMonth: !0,
                          showSeconds: !0,
                          showWeekday: !0,
                          showYear: !0,
                          tabularFont: !1,
                          timeFormat: `24h`,
                          width: `100%`,
                          ...Fi(
                            {
                              UqVANiPX8: {
                                font: {
                                  fontFamily: `"Inter Display", "Inter Display Placeholder", sans-serif`,
                                  fontSize: `22px`,
                                  fontStyle: `normal`,
                                  fontWeight: 500,
                                  letterSpacing: `0em`,
                                  lineHeight: `1.2em`,
                                },
                              },
                            },
                            m,
                            b
                          ),
                        }),
                      }),
                    }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-KIlta.framer-19nukyj, .framer-KIlta .framer-19nukyj { display: block; }`,
          `.framer-KIlta.framer-1t7he1r { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: min-content; }`,
          `.framer-KIlta .framer-1oj460h-container, .framer-KIlta .framer-1jlbt1a-container { flex: none; height: auto; position: relative; width: auto; }`,
        ],
        `framer-KIlta`
      )),
      (Ki.displayName = `Time and Date`),
      (Ki.defaultProps = { height: 99, width: 183 }),
      P(Ki, {
        variant: {
          options: [`gOEqV4nDX`, `UqVANiPX8`],
          optionTitles: [`Desktop`, `Mobile`],
          title: `Variant`,
          type: H.Enum,
        },
        Oi3moMIbh: {
          defaultValue: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)) /* {"name":"Content Inverted 100"} */`,
          title: `Color`,
          type: H.Color,
        },
      }),
      z(
        Ki,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `../../assets/fonts/ePuN3mCjzajIHnyCdvKBFiZkyY0.woff2`,
                weight: `500`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `../../assets/fonts/V3j1L0o5vPFKe26Sw4HcpXCfHo.woff2`,
                weight: `500`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+1F00-1FFF`,
                url: `../../assets/fonts/F3kdpd2N0cToWV5huaZjjgM.woff2`,
                weight: `500`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0370-03FF`,
                url: `../../assets/fonts/0iDmxkizU9goZoclqIqsV5rvETU.woff2`,
                weight: `500`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `../../assets/fonts/r0mv3NegmA0akcQsNFotG32Las.woff2`,
                weight: `500`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/iwWTDc49ENF2tCHbqlNARXw6Ug.woff2`,
                weight: `500`,
              },
              {
                cssFamilyName: `Inter Display`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter Display`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `../../assets/fonts/Ii21jnSJkulBKsHHXKlapi7fv9w.woff2`,
                weight: `500`,
              },
            ],
          },
          ...Ii,
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
function Q(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Ji, Yi, Xi, Zi, Qi, $i, ea, ta, na, ra, ia, aa, oa, $, sa, ca, la, ua, da, fa, pa, ma;
function ha() {
  return (ha = e(() => {
    (v(),
      V(),
      O(),
      t(),
      Rr(),
      Hr(),
      Kr(),
      Dt(),
      Ft(),
      gi(),
      ki(),
      Wn(),
      qi(),
      (Ji = B(w.div)),
      (Yi = N(Ji)),
      (Xi = F(Ki)),
      (Zi = F(X)),
      (Qi = F(hi)),
      ($i = F(Oi)),
      (ea = [
        `kdJ7yp7Yf`,
        `ulDkawYsE`,
        `sTsTrHuKI`,
        `oXnN4KejU`,
        `KhhAEDkNL`,
        `mNeqjUxzG`,
        `NtBzZX0aT`,
        `Jf189YFFA`,
        `KhmHBRoaq`,
        `jXcN9YDhN`,
        `b_ZyLpEAN`,
        `UA6lKU5GK`,
      ]),
      (ta = `framer-Jp3Yk`),
      (na = {
        b_ZyLpEAN: `framer-v-1sfhdqx`,
        Jf189YFFA: `framer-v-19ysxno`,
        jXcN9YDhN: `framer-v-1p1idqh`,
        kdJ7yp7Yf: `framer-v-cnlibq`,
        KhhAEDkNL: `framer-v-1wnmk2g`,
        KhmHBRoaq: `framer-v-1al6crk`,
        mNeqjUxzG: `framer-v-171qr6`,
        NtBzZX0aT: `framer-v-xhnhcg`,
        oXnN4KejU: `framer-v-19ikr54`,
        sTsTrHuKI: `framer-v-ioivh5`,
        UA6lKU5GK: `framer-v-1cb08a`,
        ulDkawYsE: `framer-v-1bsgj59`,
      }),
      (ra = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (ia = { bounce: 0.2, delay: 0, duration: 0.6, type: `spring` }),
      (aa = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: ra,
        x: 0,
        y: 0,
      }),
      (oa = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: -1200,
      }),
      ($ = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (sa = ({ value: e, children: t }) => {
        let n = o(T),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ g(T.Provider, { value: i, children: t });
      }),
      (ca = {
        "Desktop - Dark Oppened": `NtBzZX0aT`,
        "Desktop - Dark": `KhhAEDkNL`,
        "Desktop - Light Oppened": `sTsTrHuKI`,
        "Desktop - Light": `kdJ7yp7Yf`,
        "Mobile Dark Oppened": `Jf189YFFA`,
        "Mobile Dark": `mNeqjUxzG`,
        "Mobile Light Oppened": `jXcN9YDhN`,
        "Mobile Light": `KhmHBRoaq`,
        "Tablet - Light ": `ulDkawYsE`,
        "Tablet Dark Oppened": `UA6lKU5GK`,
        "Tablet Dark": `b_ZyLpEAN`,
        "Tablet Light Oppened": `oXnN4KejU`,
      }),
      (la = w.create(i)),
      (ua = ({ brandName: e, height: t, id: n, width: r, ...i }) => ({
        ...i,
        fOKCFiug6:
          e ??
          i.fOKCFiug6 ??
          `LAVA
Studio®`,
        variant: ca[i.variant] ?? i.variant ?? `kdJ7yp7Yf`,
      })),
      (da = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (fa = /*#__PURE__*/ _(function (e, t) {
        let r = x(null),
          a = t ?? r,
          o = n(),
          { activeLocale: s, contentLocale: c, setLocale: l } = U(),
          u = q(),
          { style: d, className: f, layoutId: p, variant: m, fOKCFiug6: _, ...v } = ua(e),
          {
            baseVariant: y,
            classNames: b,
            clearLoadingGesture: ee,
            gestureHandlers: S,
            gestureVariant: C,
            isLoading: te,
            setGestureState: T,
            setVariant: E,
            variants: O,
          } = ne({
            cycleOrder: ea,
            defaultVariant: `kdJ7yp7Yf`,
            ref: a,
            variant: m,
            variantClassNames: na,
          }),
          k = da(e, O),
          A = L(ta, Lr, Vr, Gr, Pt, Et),
          M = () =>
            !![
              `sTsTrHuKI`,
              `oXnN4KejU`,
              `NtBzZX0aT`,
              `Jf189YFFA`,
              `jXcN9YDhN`,
              `UA6lKU5GK`,
            ].includes(y),
          N = () => ![`Jf189YFFA`, `jXcN9YDhN`].includes(y);
        re();
        let { activeVariantCallback: P, delay: F } = he(y),
          I = P(async (...e) => {
            E(`kdJ7yp7Yf`);
          }),
          z = P(async (...e) => {
            E(`ulDkawYsE`);
          }),
          B = P(async (...e) => {
            E(`KhhAEDkNL`);
          }),
          V = P(async (...e) => {
            E(`mNeqjUxzG`);
          }),
          H = P(async (...e) => {
            E(`KhmHBRoaq`);
          }),
          ie = P(async (...e) => {
            E(`b_ZyLpEAN`);
          }),
          ae = () =>
            !![`sTsTrHuKI`, `oXnN4KejU`, `KhhAEDkNL`, `NtBzZX0aT`, `UA6lKU5GK`].includes(y),
          oe = P(async (...e) => {
            E(`sTsTrHuKI`);
          }),
          se = P(async (...e) => {
            E(`oXnN4KejU`);
          }),
          ce = P(async (...e) => {
            E(`NtBzZX0aT`);
          }),
          W = P(async (...e) => {
            E(`Jf189YFFA`);
          }),
          le = P(async (...e) => {
            E(`jXcN9YDhN`);
          }),
          G = P(async (...e) => {
            E(`UA6lKU5GK`);
          });
        return /*#__PURE__*/ g(D, {
          id: p ?? o,
          children: /*#__PURE__*/ g(la, {
            animate: O,
            initial: !1,
            children: /*#__PURE__*/ g(sa, {
              value: ra,
              ...Q(
                {
                  Jf189YFFA: { value: ia },
                  jXcN9YDhN: { value: ia },
                  NtBzZX0aT: { value: ia },
                  oXnN4KejU: { value: ia },
                  sTsTrHuKI: { value: ia },
                  UA6lKU5GK: { value: ia },
                },
                y,
                C
              ),
              children: /*#__PURE__*/ h(w.header, {
                ...v,
                ...S,
                className: L(A, `framer-cnlibq`, f, b),
                "data-framer-name": `Desktop - Light`,
                layoutDependency: k,
                layoutId: `kdJ7yp7Yf`,
                ref: a,
                style: { ...d },
                ...Q(
                  {
                    b_ZyLpEAN: { "data-framer-name": `Tablet Dark` },
                    Jf189YFFA: { "data-framer-name": `Mobile Dark Oppened` },
                    jXcN9YDhN: { "data-framer-name": `Mobile Light Oppened` },
                    KhhAEDkNL: { "data-framer-name": `Desktop - Dark` },
                    KhmHBRoaq: { "data-framer-name": `Mobile Light` },
                    mNeqjUxzG: { "data-framer-name": `Mobile Dark` },
                    NtBzZX0aT: { "data-framer-name": `Desktop - Dark Oppened` },
                    oXnN4KejU: { "data-framer-name": `Tablet Light Oppened` },
                    sTsTrHuKI: { "data-framer-name": `Desktop - Light Oppened` },
                    UA6lKU5GK: { "data-framer-name": `Tablet Dark Oppened` },
                    ulDkawYsE: { "data-framer-name": `Tablet - Light ` },
                  },
                  y,
                  C
                ),
                children: [
                  /*#__PURE__*/ g(Yi, {
                    __perspectiveFX: !1,
                    __smartComponentFX: !0,
                    __targetOpacity: 1,
                    className: `framer-1w1lcnd`,
                    "data-framer-appear-id": `1w1lcnd`,
                    "data-framer-name": `Background`,
                    layoutDependency: k,
                    layoutId: `ohVLDCFpS`,
                    style: {
                      backdropFilter: `blur(15px)`,
                      backgroundColor: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                      WebkitBackdropFilter: `blur(15px)`,
                    },
                    variants: {
                      Jf189YFFA: {
                        backgroundColor: `var(--token-8a650152-2d6e-46ea-8610-9e6ba7a473d7, rgb(0, 0, 0))`,
                      },
                      jXcN9YDhN: {
                        backgroundColor: `var(--token-8a650152-2d6e-46ea-8610-9e6ba7a473d7, rgb(0, 0, 0))`,
                      },
                      NtBzZX0aT: {
                        backgroundColor: `var(--token-8a650152-2d6e-46ea-8610-9e6ba7a473d7, rgb(0, 0, 0))`,
                      },
                      oXnN4KejU: {
                        backgroundColor: `var(--token-8a650152-2d6e-46ea-8610-9e6ba7a473d7, rgb(0, 0, 0))`,
                      },
                      sTsTrHuKI: {
                        backgroundColor: `var(--token-8a650152-2d6e-46ea-8610-9e6ba7a473d7, rgb(0, 0, 0))`,
                      },
                      UA6lKU5GK: {
                        backgroundColor: `var(--token-8a650152-2d6e-46ea-8610-9e6ba7a473d7, rgb(0, 0, 0))`,
                      },
                    },
                    ...Q(
                      {
                        Jf189YFFA: { animate: aa, initial: oa, optimized: !0 },
                        jXcN9YDhN: { animate: aa, initial: oa, optimized: !0 },
                        NtBzZX0aT: { animate: aa, initial: oa, optimized: !0 },
                        oXnN4KejU: { animate: aa, initial: oa, optimized: !0 },
                        sTsTrHuKI: { animate: aa, initial: oa, optimized: !0 },
                        UA6lKU5GK: { animate: aa, initial: oa, optimized: !0 },
                      },
                      y,
                      C
                    ),
                  }),
                  /*#__PURE__*/ h(w.div, {
                    className: `framer-ukco84`,
                    "data-framer-name": `Content`,
                    layoutDependency: k,
                    layoutId: `zexZ5Lk7a`,
                    children: [
                      M() &&
                        /*#__PURE__*/ g(w.div, {
                          className: `framer-12kians`,
                          "data-framer-name": `Content Menu`,
                          layoutDependency: k,
                          layoutId: `e7c6Ooxik`,
                          children: /*#__PURE__*/ h(w.div, {
                            className: `framer-a1pnes`,
                            "data-framer-name": `Menu`,
                            layoutDependency: k,
                            layoutId: `CHzdoNSPn`,
                            children: [
                              N() &&
                                /*#__PURE__*/ h(w.div, {
                                  className: `framer-qnomkc`,
                                  "data-framer-name": `Promo`,
                                  layoutDependency: k,
                                  layoutId: `kvIuX3u4T`,
                                  children: [
                                    /*#__PURE__*/ g(j, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ g(i, {
                                        children: /*#__PURE__*/ h(w.h1, {
                                          className: `framer-styles-preset-1c3x8dx`,
                                          "data-styles-preset": `hM5LPVQMw`,
                                          dir: `auto`,
                                          children: [
                                            /*#__PURE__*/ g(w.span, {
                                              style: {
                                                "--framer-text-color": `var(--extracted-1sp2osd, var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255)))`,
                                              },
                                              children: `LAVA`,
                                            }),
                                            /*#__PURE__*/ g(w.br, {}),
                                            /*#__PURE__*/ g(w.span, {
                                              style: {
                                                "--framer-text-color": `var(--extracted-1ke0nse, var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255)))`,
                                              },
                                              children: `Studio®`,
                                            }),
                                          ],
                                        }),
                                      }),
                                      className: `framer-gpg703`,
                                      fonts: [`Inter`],
                                      layoutDependency: k,
                                      layoutId: `k_JwSlIDk`,
                                      style: {
                                        "--extracted-1ke0nse": `var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255))`,
                                        "--extracted-1sp2osd": `var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255))`,
                                        "--framer-paragraph-spacing": `0px`,
                                      },
                                      variants: {
                                        oXnN4KejU: {
                                          "--extracted-1qn201a": `var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255))`,
                                          "--extracted-g1tnir": `var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255))`,
                                        },
                                        sTsTrHuKI: {
                                          "--extracted-1qn201a": `var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255))`,
                                          "--extracted-g1tnir": `var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255))`,
                                        },
                                        UA6lKU5GK: {
                                          "--extracted-1qn201a": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          "--extracted-g1tnir": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                        },
                                      },
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                      ...Q(
                                        {
                                          NtBzZX0aT: {
                                            children: /*#__PURE__*/ g(i, {
                                              children: /*#__PURE__*/ h(w.h1, {
                                                className: `framer-styles-preset-txvzxa`,
                                                "data-styles-preset": `zAYZkFN3f`,
                                                dir: `auto`,
                                                children: [
                                                  /*#__PURE__*/ g(w.span, {
                                                    style: {
                                                      "--framer-text-color": `var(--extracted-1sp2osd, var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255)))`,
                                                    },
                                                    children: `LAVA`,
                                                  }),
                                                  /*#__PURE__*/ g(w.br, {}),
                                                  /*#__PURE__*/ g(w.span, {
                                                    style: {
                                                      "--framer-text-color": `var(--extracted-1ke0nse, var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255)))`,
                                                    },
                                                    children: `Studio®`,
                                                  }),
                                                ],
                                              }),
                                            }),
                                          },
                                          oXnN4KejU: {
                                            children: /*#__PURE__*/ g(i, {
                                              children: /*#__PURE__*/ h(w.h2, {
                                                className: `framer-styles-preset-m03qoc`,
                                                "data-styles-preset": `Ud050cgcT`,
                                                dir: `auto`,
                                                children: [
                                                  /*#__PURE__*/ g(w.span, {
                                                    style: {
                                                      "--framer-text-color": `var(--extracted-1qn201a, var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255)))`,
                                                    },
                                                    children: `LAVA`,
                                                  }),
                                                  /*#__PURE__*/ g(w.br, {}),
                                                  /*#__PURE__*/ g(w.span, {
                                                    style: {
                                                      "--framer-text-color": `var(--extracted-g1tnir, var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255)))`,
                                                    },
                                                    children: `Studio®`,
                                                  }),
                                                ],
                                              }),
                                            }),
                                          },
                                          sTsTrHuKI: {
                                            children: /*#__PURE__*/ g(i, {
                                              children: /*#__PURE__*/ h(w.h2, {
                                                className: `framer-styles-preset-18a6hfr`,
                                                "data-styles-preset": `ORsURQZGk`,
                                                children: [
                                                  /*#__PURE__*/ g(w.span, {
                                                    style: {
                                                      "--framer-text-color": `var(--extracted-1qn201a, var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255)))`,
                                                    },
                                                    children: `Brog`,
                                                  }),
                                                  /*#__PURE__*/ g(w.br, {}),
                                                  /*#__PURE__*/ g(w.span, {
                                                    style: {
                                                      "--framer-text-color": `var(--extracted-g1tnir, var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255)))`,
                                                    },
                                                    children: `Studio®`,
                                                  }),
                                                ],
                                              }),
                                            }),
                                            text: _,
                                          },
                                          UA6lKU5GK: {
                                            children: /*#__PURE__*/ g(i, {
                                              children: /*#__PURE__*/ h(w.h2, {
                                                className: `framer-styles-preset-m03qoc`,
                                                "data-styles-preset": `Ud050cgcT`,
                                                dir: `auto`,
                                                children: [
                                                  /*#__PURE__*/ g(w.span, {
                                                    style: {
                                                      "--framer-text-color": `var(--extracted-1qn201a, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                                    },
                                                    children: `LAVA`,
                                                  }),
                                                  /*#__PURE__*/ g(w.br, {}),
                                                  /*#__PURE__*/ g(w.span, {
                                                    style: {
                                                      "--framer-text-color": `var(--extracted-g1tnir, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                                    },
                                                    children: `Studio®`,
                                                  }),
                                                ],
                                              }),
                                            }),
                                          },
                                        },
                                        y,
                                        C
                                      ),
                                    }),
                                    /*#__PURE__*/ g(K, {
                                      height: 99,
                                      ...Q(
                                        {
                                          NtBzZX0aT: {
                                            y:
                                              (u?.y || 0) + 547.9 + ((u?.height || 200) - 1048) / 2,
                                          },
                                          oXnN4KejU: {
                                            width: `max((min(max(${u?.width || `100vw`} - 64px, 1px), 1280px) - 10px) / 2, 1px)`,
                                            y:
                                              (u?.y || 0) + 458.9 + ((u?.height || 200) - 1088) / 2,
                                          },
                                          sTsTrHuKI: {
                                            width: `max((min(max(${u?.width || `100vw`} - 64px, 1px), 1280px) - 10px) / 2, 1px)`,
                                            y:
                                              (u?.y || 0) + 565.9 + ((u?.height || 200) - 1048) / 2,
                                          },
                                          UA6lKU5GK: {
                                            y:
                                              (u?.y || 0) + 458.9 + ((u?.height || 200) - 1088) / 2,
                                          },
                                        },
                                        y,
                                        C
                                      ),
                                      children: /*#__PURE__*/ g(J, {
                                        className: `framer-1pqvt4d-container`,
                                        layoutDependency: k,
                                        layoutId: `EKDWVBDYm-container`,
                                        nodeId: `EKDWVBDYm`,
                                        rendersWithMotion: !0,
                                        scopeId: `QtoVGyCCF`,
                                        children: /*#__PURE__*/ g(Ki, {
                                          height: `100%`,
                                          id: `EKDWVBDYm`,
                                          layoutId: `EKDWVBDYm`,
                                          Oi3moMIbh: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          variant: $(`gOEqV4nDX`),
                                          width: `100%`,
                                          ...Q(
                                            {
                                              oXnN4KejU: { style: { width: `100%` } },
                                              sTsTrHuKI: { style: { width: `100%` } },
                                            },
                                            y,
                                            C
                                          ),
                                        }),
                                      }),
                                    }),
                                    /*#__PURE__*/ h(w.div, {
                                      className: `framer-tkxjmc`,
                                      "data-framer-name": `Social`,
                                      layoutDependency: k,
                                      layoutId: `q_dPbZshI`,
                                      children: [
                                        /*#__PURE__*/ g(K, {
                                          height: 34,
                                          ...Q(
                                            {
                                              NtBzZX0aT: {
                                                y:
                                                  (u?.y || 0) +
                                                  694.9 +
                                                  ((u?.height || 200) - 1048) / 2,
                                              },
                                              oXnN4KejU: {
                                                y:
                                                  (u?.y || 0) +
                                                  589.9 +
                                                  ((u?.height || 200) - 1088) / 2,
                                              },
                                              sTsTrHuKI: {
                                                y:
                                                  (u?.y || 0) +
                                                  712.9 +
                                                  ((u?.height || 200) - 1048) / 2,
                                              },
                                              UA6lKU5GK: {
                                                y:
                                                  (u?.y || 0) +
                                                  589.9 +
                                                  ((u?.height || 200) - 1088) / 2,
                                              },
                                            },
                                            y,
                                            C
                                          ),
                                          children: /*#__PURE__*/ g(J, {
                                            className: `framer-kffg4-container`,
                                            "data-framer-name": `X.com`,
                                            layoutDependency: k,
                                            layoutId: `IxhXrBXMo-container`,
                                            name: `X.com`,
                                            nodeId: `IxhXrBXMo`,
                                            rendersWithMotion: !0,
                                            scopeId: `QtoVGyCCF`,
                                            children: /*#__PURE__*/ g(X, {
                                              EHwggOTIz: `X.com`,
                                              height: `100%`,
                                              id: `IxhXrBXMo`,
                                              id9LR9FWh: !1,
                                              k50lJsajv: `https://x.com`,
                                              layoutId: `IxhXrBXMo`,
                                              Ln4m2O_eg: !0,
                                              name: `X.com`,
                                              nKqPNlRNt: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                              V9cNkKWhC: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                              variant: $(`tLn4MCqJE`),
                                              width: `100%`,
                                              Y1jKtkJjZ: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ g(K, {
                                          height: 34,
                                          ...Q(
                                            {
                                              NtBzZX0aT: {
                                                y:
                                                  (u?.y || 0) +
                                                  694.9 +
                                                  ((u?.height || 200) - 1048) / 2,
                                              },
                                              oXnN4KejU: {
                                                y:
                                                  (u?.y || 0) +
                                                  647.9 +
                                                  ((u?.height || 200) - 1088) / 2,
                                              },
                                              sTsTrHuKI: {
                                                y:
                                                  (u?.y || 0) +
                                                  712.9 +
                                                  ((u?.height || 200) - 1048) / 2,
                                              },
                                              UA6lKU5GK: {
                                                y:
                                                  (u?.y || 0) +
                                                  647.9 +
                                                  ((u?.height || 200) - 1088) / 2,
                                              },
                                            },
                                            y,
                                            C
                                          ),
                                          children: /*#__PURE__*/ g(J, {
                                            className: `framer-10s9tyh-container`,
                                            "data-framer-name": `Dribbble.com`,
                                            layoutDependency: k,
                                            layoutId: `qwESIlk7a-container`,
                                            name: `Dribbble.com`,
                                            nodeId: `qwESIlk7a`,
                                            rendersWithMotion: !0,
                                            scopeId: `QtoVGyCCF`,
                                            children: /*#__PURE__*/ g(X, {
                                              EHwggOTIz: `Dribbble`,
                                              height: `100%`,
                                              id: `qwESIlk7a`,
                                              k50lJsajv: `https://dribbble.com`,
                                              layoutId: `qwESIlk7a`,
                                              Ln4m2O_eg: !0,
                                              name: `Dribbble.com`,
                                              nKqPNlRNt: `var(--token-68ad9c5e-c575-402d-a1b5-a8755b70dbce, rgb(233, 232, 229))`,
                                              V9cNkKWhC: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                              variant: $(`tLn4MCqJE`),
                                              width: `100%`,
                                              Y1jKtkJjZ: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ g(K, {
                                          height: 34,
                                          ...Q(
                                            {
                                              NtBzZX0aT: {
                                                y:
                                                  (u?.y || 0) +
                                                  694.9 +
                                                  ((u?.height || 200) - 1048) / 2,
                                              },
                                              oXnN4KejU: {
                                                y:
                                                  (u?.y || 0) +
                                                  705.9 +
                                                  ((u?.height || 200) - 1088) / 2,
                                              },
                                              sTsTrHuKI: {
                                                y:
                                                  (u?.y || 0) +
                                                  712.9 +
                                                  ((u?.height || 200) - 1048) / 2,
                                              },
                                              UA6lKU5GK: {
                                                y:
                                                  (u?.y || 0) +
                                                  705.9 +
                                                  ((u?.height || 200) - 1088) / 2,
                                              },
                                            },
                                            y,
                                            C
                                          ),
                                          children: /*#__PURE__*/ g(J, {
                                            className: `framer-1o34zzf-container`,
                                            "data-framer-name": `Instagram`,
                                            layoutDependency: k,
                                            layoutId: `KCaDeyldE-container`,
                                            name: `Instagram`,
                                            nodeId: `KCaDeyldE`,
                                            rendersWithMotion: !0,
                                            scopeId: `QtoVGyCCF`,
                                            children: /*#__PURE__*/ g(X, {
                                              EHwggOTIz: `Instagram`,
                                              height: `100%`,
                                              id: `KCaDeyldE`,
                                              k50lJsajv: `https://instagram.com/`,
                                              layoutId: `KCaDeyldE`,
                                              Ln4m2O_eg: !0,
                                              name: `Instagram`,
                                              nKqPNlRNt: `var(--token-68ad9c5e-c575-402d-a1b5-a8755b70dbce, rgb(233, 232, 229))`,
                                              V9cNkKWhC: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                              variant: $(`tLn4MCqJE`),
                                              width: `100%`,
                                              Y1jKtkJjZ: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ g(K, {
                                          height: 34,
                                          ...Q(
                                            {
                                              NtBzZX0aT: {
                                                y:
                                                  (u?.y || 0) +
                                                  694.9 +
                                                  ((u?.height || 200) - 1048) / 2,
                                              },
                                              oXnN4KejU: {
                                                y:
                                                  (u?.y || 0) +
                                                  763.9 +
                                                  ((u?.height || 200) - 1088) / 2,
                                              },
                                              sTsTrHuKI: {
                                                y:
                                                  (u?.y || 0) +
                                                  712.9 +
                                                  ((u?.height || 200) - 1048) / 2,
                                              },
                                              UA6lKU5GK: {
                                                y:
                                                  (u?.y || 0) +
                                                  763.9 +
                                                  ((u?.height || 200) - 1088) / 2,
                                              },
                                            },
                                            y,
                                            C
                                          ),
                                          children: /*#__PURE__*/ g(J, {
                                            className: `framer-9vcto7-container`,
                                            "data-framer-name": `Linkedin`,
                                            layoutDependency: k,
                                            layoutId: `byNWKlXPl-container`,
                                            name: `Linkedin`,
                                            nodeId: `byNWKlXPl`,
                                            rendersWithMotion: !0,
                                            scopeId: `QtoVGyCCF`,
                                            children: /*#__PURE__*/ g(X, {
                                              EHwggOTIz: `Linkedin`,
                                              height: `100%`,
                                              id: `byNWKlXPl`,
                                              k50lJsajv: `https://linkedin.com`,
                                              layoutId: `byNWKlXPl`,
                                              Ln4m2O_eg: !0,
                                              name: `Linkedin`,
                                              nKqPNlRNt: `var(--token-68ad9c5e-c575-402d-a1b5-a8755b70dbce, rgb(233, 232, 229))`,
                                              V9cNkKWhC: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                              variant: $(`tLn4MCqJE`),
                                              width: `100%`,
                                              Y1jKtkJjZ: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              /*#__PURE__*/ h(w.div, {
                                className: `framer-1wlozuw`,
                                "data-framer-name": `Main Menu`,
                                layoutDependency: k,
                                layoutId: `sXS216Yxd`,
                                children: [
                                  /*#__PURE__*/ g(R, {
                                    links: [
                                      {
                                        href: { webPageId: `augiA20Il` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { webPageId: `augiA20Il` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { webPageId: `augiA20Il` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { webPageId: `augiA20Il` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { webPageId: `augiA20Il` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { webPageId: `augiA20Il` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { webPageId: `augiA20Il` },
                                        implicitPathVariables: void 0,
                                      },
                                    ],
                                    children: (e) =>
                                      /*#__PURE__*/ g(K, {
                                        height: 34,
                                        ...Q(
                                          {
                                            Jf189YFFA: {
                                              y:
                                                (u?.y || 0) + 435 + ((u?.height || 200) - 1048) / 2,
                                            },
                                            jXcN9YDhN: {
                                              y:
                                                (u?.y || 0) + 435 + ((u?.height || 200) - 1048) / 2,
                                            },
                                            NtBzZX0aT: {
                                              y:
                                                (u?.y || 0) +
                                                439.4 +
                                                ((u?.height || 200) - 1048) / 2,
                                            },
                                            oXnN4KejU: {
                                              y:
                                                (u?.y || 0) +
                                                439.4 +
                                                ((u?.height || 200) - 1088) / 2,
                                            },
                                            sTsTrHuKI: {
                                              y:
                                                (u?.y || 0) +
                                                439.4 +
                                                ((u?.height || 200) - 1048) / 2,
                                            },
                                            UA6lKU5GK: {
                                              y:
                                                (u?.y || 0) +
                                                439.4 +
                                                ((u?.height || 200) - 1088) / 2,
                                            },
                                          },
                                          y,
                                          C
                                        ),
                                        children: /*#__PURE__*/ g(J, {
                                          className: `framer-h4gdwn-container`,
                                          layoutDependency: k,
                                          layoutId: `CZdD7QqLl-container`,
                                          nodeId: `CZdD7QqLl`,
                                          rendersWithMotion: !0,
                                          scopeId: `QtoVGyCCF`,
                                          children: /*#__PURE__*/ g(X, {
                                            EHwggOTIz: `Home`,
                                            height: `100%`,
                                            id: `CZdD7QqLl`,
                                            k50lJsajv: e[0],
                                            layoutId: `CZdD7QqLl`,
                                            Ln4m2O_eg: !1,
                                            nKqPNlRNt: `var(--token-05c8fc94-9d88-4996-8c43-5ba6b09ba5c8, rgb(17, 17, 17))`,
                                            V9cNkKWhC: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                            variant: $(`Gx5_UAiaV`),
                                            width: `100%`,
                                            Y1jKtkJjZ: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                            y9JzJGT2i: !1,
                                            ...Q(
                                              {
                                                Jf189YFFA: { k50lJsajv: e[4], PS6o9QXJp: V },
                                                jXcN9YDhN: { k50lJsajv: e[5], PS6o9QXJp: H },
                                                NtBzZX0aT: { k50lJsajv: e[3], PS6o9QXJp: B },
                                                oXnN4KejU: { k50lJsajv: e[2], PS6o9QXJp: z },
                                                sTsTrHuKI: { k50lJsajv: e[1], PS6o9QXJp: I },
                                                UA6lKU5GK: { k50lJsajv: e[6], PS6o9QXJp: ie },
                                              },
                                              y,
                                              C
                                            ),
                                          }),
                                        }),
                                      }),
                                  }),
                                  /*#__PURE__*/ g(R, {
                                    links: [
                                      {
                                        href: { webPageId: `OtsX6nuMo` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { webPageId: `hxLZfYJsa` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { webPageId: `hxLZfYJsa` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { webPageId: `hxLZfYJsa` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { webPageId: `hxLZfYJsa` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { webPageId: `hxLZfYJsa` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { webPageId: `hxLZfYJsa` },
                                        implicitPathVariables: void 0,
                                      },
                                    ],
                                    children: (e) =>
                                      /*#__PURE__*/ g(K, {
                                        height: 34,
                                        ...Q(
                                          {
                                            Jf189YFFA: {
                                              y:
                                                (u?.y || 0) + 493 + ((u?.height || 200) - 1048) / 2,
                                            },
                                            jXcN9YDhN: {
                                              y:
                                                (u?.y || 0) + 493 + ((u?.height || 200) - 1048) / 2,
                                            },
                                            NtBzZX0aT: {
                                              y:
                                                (u?.y || 0) +
                                                497.4 +
                                                ((u?.height || 200) - 1048) / 2,
                                            },
                                            oXnN4KejU: {
                                              y:
                                                (u?.y || 0) +
                                                497.4 +
                                                ((u?.height || 200) - 1088) / 2,
                                            },
                                            sTsTrHuKI: {
                                              y:
                                                (u?.y || 0) +
                                                497.4 +
                                                ((u?.height || 200) - 1048) / 2,
                                            },
                                            UA6lKU5GK: {
                                              y:
                                                (u?.y || 0) +
                                                497.4 +
                                                ((u?.height || 200) - 1088) / 2,
                                            },
                                          },
                                          y,
                                          C
                                        ),
                                        children: /*#__PURE__*/ g(J, {
                                          className: `framer-eforef-container`,
                                          layoutDependency: k,
                                          layoutId: `O9UAYZIsv-container`,
                                          nodeId: `O9UAYZIsv`,
                                          rendersWithMotion: !0,
                                          scopeId: `QtoVGyCCF`,
                                          children: /*#__PURE__*/ g(X, {
                                            EHwggOTIz: `Projects`,
                                            height: `100%`,
                                            id: `O9UAYZIsv`,
                                            k50lJsajv: e[0],
                                            layoutId: `O9UAYZIsv`,
                                            Ln4m2O_eg: !1,
                                            nKqPNlRNt: `var(--token-05c8fc94-9d88-4996-8c43-5ba6b09ba5c8, rgb(17, 17, 17))`,
                                            V9cNkKWhC: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                            variant: $(`Gx5_UAiaV`),
                                            width: `100%`,
                                            Y1jKtkJjZ: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                            y9JzJGT2i: !1,
                                            ...Q(
                                              {
                                                Jf189YFFA: { k50lJsajv: e[4], PS6o9QXJp: V },
                                                jXcN9YDhN: { k50lJsajv: e[5], PS6o9QXJp: H },
                                                NtBzZX0aT: { k50lJsajv: e[3], PS6o9QXJp: B },
                                                oXnN4KejU: { k50lJsajv: e[2], PS6o9QXJp: z },
                                                sTsTrHuKI: { k50lJsajv: e[1], PS6o9QXJp: I },
                                                UA6lKU5GK: { k50lJsajv: e[6], PS6o9QXJp: ie },
                                              },
                                              y,
                                              C
                                            ),
                                          }),
                                        }),
                                      }),
                                  }),
                                  /*#__PURE__*/ g(R, {
                                    links: [
                                      {
                                        href: { webPageId: `ek3jk_5za` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { hash: `:WiHQPsN4S`, webPageId: `augiA20Il` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { hash: `:WiHQPsN4S`, webPageId: `augiA20Il` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { hash: `:WiHQPsN4S`, webPageId: `augiA20Il` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { hash: `:WiHQPsN4S`, webPageId: `augiA20Il` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { hash: `:WiHQPsN4S`, webPageId: `augiA20Il` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { hash: `:WiHQPsN4S`, webPageId: `augiA20Il` },
                                        implicitPathVariables: void 0,
                                      },
                                    ],
                                    children: (e) =>
                                      /*#__PURE__*/ g(K, {
                                        height: 34,
                                        ...Q(
                                          {
                                            Jf189YFFA: {
                                              y:
                                                (u?.y || 0) + 551 + ((u?.height || 200) - 1048) / 2,
                                            },
                                            jXcN9YDhN: {
                                              y:
                                                (u?.y || 0) + 551 + ((u?.height || 200) - 1048) / 2,
                                            },
                                            NtBzZX0aT: {
                                              y:
                                                (u?.y || 0) +
                                                555.4 +
                                                ((u?.height || 200) - 1048) / 2,
                                            },
                                            oXnN4KejU: {
                                              y:
                                                (u?.y || 0) +
                                                555.4 +
                                                ((u?.height || 200) - 1088) / 2,
                                            },
                                            sTsTrHuKI: {
                                              y:
                                                (u?.y || 0) +
                                                555.4 +
                                                ((u?.height || 200) - 1048) / 2,
                                            },
                                            UA6lKU5GK: {
                                              y:
                                                (u?.y || 0) +
                                                555.4 +
                                                ((u?.height || 200) - 1088) / 2,
                                            },
                                          },
                                          y,
                                          C
                                        ),
                                        children: /*#__PURE__*/ g(J, {
                                          className: `framer-1ri2n5p-container`,
                                          layoutDependency: k,
                                          layoutId: `suA_cwUtu-container`,
                                          nodeId: `suA_cwUtu`,
                                          rendersWithMotion: !0,
                                          scopeId: `QtoVGyCCF`,
                                          children: /*#__PURE__*/ g(X, {
                                            EHwggOTIz: `Pricing`,
                                            height: `100%`,
                                            id: `suA_cwUtu`,
                                            k50lJsajv: e[0],
                                            layoutId: `suA_cwUtu`,
                                            Ln4m2O_eg: !1,
                                            nKqPNlRNt: `var(--token-05c8fc94-9d88-4996-8c43-5ba6b09ba5c8, rgb(17, 17, 17))`,
                                            V9cNkKWhC: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                            variant: $(`Gx5_UAiaV`),
                                            width: `100%`,
                                            Y1jKtkJjZ: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                            y9JzJGT2i: !1,
                                            ...Q(
                                              {
                                                Jf189YFFA: {
                                                  EHwggOTIz: `Services`,
                                                  k50lJsajv: e[4],
                                                  PS6o9QXJp: V,
                                                },
                                                jXcN9YDhN: {
                                                  EHwggOTIz: `Services`,
                                                  k50lJsajv: e[5],
                                                  PS6o9QXJp: H,
                                                },
                                                NtBzZX0aT: {
                                                  EHwggOTIz: `Services`,
                                                  k50lJsajv: e[3],
                                                  PS6o9QXJp: B,
                                                },
                                                oXnN4KejU: {
                                                  EHwggOTIz: `Services`,
                                                  k50lJsajv: e[2],
                                                  PS6o9QXJp: z,
                                                },
                                                sTsTrHuKI: {
                                                  EHwggOTIz: `Services`,
                                                  k50lJsajv: e[1],
                                                  PS6o9QXJp: I,
                                                },
                                                UA6lKU5GK: {
                                                  EHwggOTIz: `Services`,
                                                  k50lJsajv: e[6],
                                                  PS6o9QXJp: ie,
                                                },
                                              },
                                              y,
                                              C
                                            ),
                                          }),
                                        }),
                                      }),
                                  }),
                                  /*#__PURE__*/ g(R, {
                                    links: [
                                      {
                                        href: { webPageId: `Kq0YiYsTc` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { webPageId: `qJ4Vqcweh` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { webPageId: `qJ4Vqcweh` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { webPageId: `qJ4Vqcweh` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { webPageId: `qJ4Vqcweh` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { webPageId: `qJ4Vqcweh` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { webPageId: `qJ4Vqcweh` },
                                        implicitPathVariables: void 0,
                                      },
                                    ],
                                    children: (e) =>
                                      /*#__PURE__*/ g(K, {
                                        height: 34,
                                        ...Q(
                                          {
                                            Jf189YFFA: {
                                              y:
                                                (u?.y || 0) + 609 + ((u?.height || 200) - 1048) / 2,
                                            },
                                            jXcN9YDhN: {
                                              y:
                                                (u?.y || 0) + 609 + ((u?.height || 200) - 1048) / 2,
                                            },
                                            NtBzZX0aT: {
                                              y:
                                                (u?.y || 0) +
                                                613.4 +
                                                ((u?.height || 200) - 1048) / 2,
                                            },
                                            oXnN4KejU: {
                                              y:
                                                (u?.y || 0) +
                                                613.4 +
                                                ((u?.height || 200) - 1088) / 2,
                                            },
                                            sTsTrHuKI: {
                                              y:
                                                (u?.y || 0) +
                                                613.4 +
                                                ((u?.height || 200) - 1048) / 2,
                                            },
                                            UA6lKU5GK: {
                                              y:
                                                (u?.y || 0) +
                                                613.4 +
                                                ((u?.height || 200) - 1088) / 2,
                                            },
                                          },
                                          y,
                                          C
                                        ),
                                        children: /*#__PURE__*/ g(J, {
                                          className: `framer-psbr10-container`,
                                          layoutDependency: k,
                                          layoutId: `r8c7K0bhx-container`,
                                          nodeId: `r8c7K0bhx`,
                                          rendersWithMotion: !0,
                                          scopeId: `QtoVGyCCF`,
                                          children: /*#__PURE__*/ g(X, {
                                            EHwggOTIz: `About`,
                                            height: `100%`,
                                            id: `r8c7K0bhx`,
                                            k50lJsajv: e[0],
                                            layoutId: `r8c7K0bhx`,
                                            Ln4m2O_eg: !1,
                                            nKqPNlRNt: `var(--token-05c8fc94-9d88-4996-8c43-5ba6b09ba5c8, rgb(17, 17, 17))`,
                                            V9cNkKWhC: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                            variant: $(`Gx5_UAiaV`),
                                            width: `100%`,
                                            Y1jKtkJjZ: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                            y9JzJGT2i: !1,
                                            ...Q(
                                              {
                                                Jf189YFFA: {
                                                  EHwggOTIz: `Contact`,
                                                  k50lJsajv: e[4],
                                                  PS6o9QXJp: V,
                                                },
                                                jXcN9YDhN: {
                                                  EHwggOTIz: `Contact`,
                                                  k50lJsajv: e[5],
                                                  PS6o9QXJp: H,
                                                },
                                                NtBzZX0aT: {
                                                  EHwggOTIz: `Contact`,
                                                  k50lJsajv: e[3],
                                                  PS6o9QXJp: B,
                                                },
                                                oXnN4KejU: {
                                                  EHwggOTIz: `Contact`,
                                                  k50lJsajv: e[2],
                                                  PS6o9QXJp: z,
                                                },
                                                sTsTrHuKI: {
                                                  EHwggOTIz: `Contact`,
                                                  k50lJsajv: e[1],
                                                  PS6o9QXJp: I,
                                                },
                                                UA6lKU5GK: {
                                                  EHwggOTIz: `Contact`,
                                                  k50lJsajv: e[6],
                                                  PS6o9QXJp: ie,
                                                },
                                              },
                                              y,
                                              C
                                            ),
                                          }),
                                        }),
                                      }),
                                  }),
                                  /*#__PURE__*/ g(R, {
                                    links: [
                                      {
                                        href: { webPageId: `Kq0YiYsTc` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { hash: `:cjdbH6sP_`, webPageId: `augiA20Il` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { hash: `:cjdbH6sP_`, webPageId: `augiA20Il` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { hash: `:cjdbH6sP_`, webPageId: `augiA20Il` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { hash: `:cjdbH6sP_`, webPageId: `augiA20Il` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { hash: `:cjdbH6sP_`, webPageId: `augiA20Il` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { hash: `:cjdbH6sP_`, webPageId: `augiA20Il` },
                                        implicitPathVariables: void 0,
                                      },
                                    ],
                                    children: (e) =>
                                      /*#__PURE__*/ g(K, {
                                        height: 34,
                                        ...Q(
                                          {
                                            Jf189YFFA: {
                                              y:
                                                (u?.y || 0) + 667 + ((u?.height || 200) - 1048) / 2,
                                            },
                                            jXcN9YDhN: {
                                              y:
                                                (u?.y || 0) + 667 + ((u?.height || 200) - 1048) / 2,
                                            },
                                            NtBzZX0aT: {
                                              y:
                                                (u?.y || 0) +
                                                671.4 +
                                                ((u?.height || 200) - 1048) / 2,
                                            },
                                            oXnN4KejU: {
                                              y:
                                                (u?.y || 0) +
                                                671.4 +
                                                ((u?.height || 200) - 1088) / 2,
                                            },
                                            sTsTrHuKI: {
                                              y:
                                                (u?.y || 0) +
                                                671.4 +
                                                ((u?.height || 200) - 1048) / 2,
                                            },
                                            UA6lKU5GK: {
                                              y:
                                                (u?.y || 0) +
                                                671.4 +
                                                ((u?.height || 200) - 1088) / 2,
                                            },
                                          },
                                          y,
                                          C
                                        ),
                                        children: /*#__PURE__*/ g(J, {
                                          className: `framer-1mx5gbn-container`,
                                          layoutDependency: k,
                                          layoutId: `eZ0SxEyc6-container`,
                                          nodeId: `eZ0SxEyc6`,
                                          rendersWithMotion: !0,
                                          scopeId: `QtoVGyCCF`,
                                          children: /*#__PURE__*/ g(X, {
                                            EHwggOTIz: `Contact`,
                                            height: `100%`,
                                            id: `eZ0SxEyc6`,
                                            k50lJsajv: e[0],
                                            layoutId: `eZ0SxEyc6`,
                                            Ln4m2O_eg: !1,
                                            nKqPNlRNt: `var(--token-05c8fc94-9d88-4996-8c43-5ba6b09ba5c8, rgb(17, 17, 17))`,
                                            V9cNkKWhC: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                            variant: $(`Gx5_UAiaV`),
                                            width: `100%`,
                                            Y1jKtkJjZ: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                            y9JzJGT2i: !1,
                                            ...Q(
                                              {
                                                Jf189YFFA: {
                                                  EHwggOTIz: `FAQ`,
                                                  k50lJsajv: e[4],
                                                  PS6o9QXJp: V,
                                                },
                                                jXcN9YDhN: {
                                                  EHwggOTIz: `FAQ`,
                                                  k50lJsajv: e[5],
                                                  PS6o9QXJp: H,
                                                },
                                                NtBzZX0aT: {
                                                  EHwggOTIz: `FAQ`,
                                                  k50lJsajv: e[3],
                                                  PS6o9QXJp: B,
                                                },
                                                oXnN4KejU: {
                                                  EHwggOTIz: `FAQ`,
                                                  k50lJsajv: e[2],
                                                  PS6o9QXJp: z,
                                                },
                                                sTsTrHuKI: {
                                                  EHwggOTIz: `FAQ`,
                                                  k50lJsajv: e[1],
                                                  PS6o9QXJp: I,
                                                },
                                                UA6lKU5GK: {
                                                  EHwggOTIz: `FAQ`,
                                                  k50lJsajv: e[6],
                                                  PS6o9QXJp: ie,
                                                },
                                              },
                                              y,
                                              C
                                            ),
                                          }),
                                        }),
                                      }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                      /*#__PURE__*/ h(w.div, {
                        className: `framer-1xlxl9y`,
                        "data-framer-name": `Nav Header`,
                        layoutDependency: k,
                        layoutId: `bh_1tCVTn`,
                        children: [
                          /*#__PURE__*/ g(R, {
                            links: [
                              { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                            ],
                            children: (e) =>
                              /*#__PURE__*/ g(K, {
                                height: 32,
                                y: (u?.y || 0) + 32 + ((u?.height || 80) - 96) / 2,
                                ...Q(
                                  {
                                    Jf189YFFA: {
                                      y: (u?.y || 0) + 32 + ((u?.height || 200) - 1048) / 2,
                                    },
                                    jXcN9YDhN: {
                                      y: (u?.y || 0) + 32 + ((u?.height || 200) - 1048) / 2,
                                    },
                                    KhhAEDkNL: {
                                      y: (u?.y || 0) + 36.4 + ((u?.height || 80) - 104.8) / 2,
                                    },
                                    NtBzZX0aT: {
                                      y: (u?.y || 0) + 36.4 + ((u?.height || 200) - 1048) / 2,
                                    },
                                    oXnN4KejU: {
                                      y: (u?.y || 0) + 36.4 + ((u?.height || 200) - 1088) / 2,
                                    },
                                    sTsTrHuKI: {
                                      y: (u?.y || 0) + 36.4 + ((u?.height || 200) - 1048) / 2,
                                    },
                                    UA6lKU5GK: {
                                      y: (u?.y || 0) + 36.4 + ((u?.height || 200) - 1088) / 2,
                                    },
                                  },
                                  y,
                                  C
                                ),
                                children: /*#__PURE__*/ g(J, {
                                  className: `framer-nfrnmk-container`,
                                  layoutDependency: k,
                                  layoutId: `ivuh6PFyK-container`,
                                  nodeId: `ivuh6PFyK`,
                                  rendersWithMotion: !0,
                                  scopeId: `QtoVGyCCF`,
                                  children: /*#__PURE__*/ g(hi, {
                                    dfmx3WOdN: `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(21, 17, 23))`,
                                    height: `100%`,
                                    id: `ivuh6PFyK`,
                                    layoutId: `ivuh6PFyK`,
                                    LY09wwu3p: `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(21, 17, 23))`,
                                    UMJ_NFAng: e[0],
                                    variant: $(`LKPiJ1Z9D`),
                                    width: `100%`,
                                    x_b8WM08M: `LAVA®`,
                                    ...Q(
                                      {
                                        b_ZyLpEAN: {
                                          dfmx3WOdN: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          LY09wwu3p: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          UMJ_NFAng: e[10],
                                          variant: $(`vmJbEWrel`),
                                        },
                                        Jf189YFFA: {
                                          dfmx3WOdN: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          LY09wwu3p: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          UMJ_NFAng: e[7],
                                          variant: $(`vmJbEWrel`),
                                        },
                                        jXcN9YDhN: {
                                          dfmx3WOdN: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          LY09wwu3p: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          UMJ_NFAng: e[9],
                                          variant: $(`vmJbEWrel`),
                                        },
                                        KhhAEDkNL: {
                                          dfmx3WOdN: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          LY09wwu3p: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          UMJ_NFAng: e[4],
                                          variant: $(`vmJbEWrel`),
                                        },
                                        KhmHBRoaq: { UMJ_NFAng: e[8] },
                                        mNeqjUxzG: {
                                          dfmx3WOdN: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          LY09wwu3p: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          UMJ_NFAng: e[5],
                                          variant: $(`vmJbEWrel`),
                                        },
                                        NtBzZX0aT: {
                                          dfmx3WOdN: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          LY09wwu3p: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          UMJ_NFAng: e[6],
                                          variant: $(`vmJbEWrel`),
                                        },
                                        oXnN4KejU: {
                                          dfmx3WOdN: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          LY09wwu3p: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          UMJ_NFAng: e[3],
                                          variant: $(`vmJbEWrel`),
                                        },
                                        sTsTrHuKI: {
                                          dfmx3WOdN: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          LY09wwu3p: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          UMJ_NFAng: e[2],
                                          variant: $(`vmJbEWrel`),
                                        },
                                        UA6lKU5GK: {
                                          dfmx3WOdN: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          LY09wwu3p: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          UMJ_NFAng: e[11],
                                          variant: $(`vmJbEWrel`),
                                        },
                                        ulDkawYsE: { UMJ_NFAng: e[1] },
                                      },
                                      y,
                                      C
                                    ),
                                  }),
                                }),
                              }),
                          }),
                          /*#__PURE__*/ h(w.div, {
                            className: `framer-1b3jqts`,
                            "data-framer-name": `Menu`,
                            layoutDependency: k,
                            layoutId: `Shd09Bp3N`,
                            children: [
                              ae() &&
                                /*#__PURE__*/ h(w.nav, {
                                  className: `framer-nk64vb`,
                                  "data-framer-name": `Items`,
                                  layoutDependency: k,
                                  layoutId: `J4DAuNdwt`,
                                  children: [
                                    /*#__PURE__*/ h(w.div, {
                                      className: `framer-1akv3bh`,
                                      "data-framer-name": `Email`,
                                      layoutDependency: k,
                                      layoutId: `gQU5PoTD7`,
                                      children: [
                                        /*#__PURE__*/ g(j, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ g(i, {
                                            children: /*#__PURE__*/ g(w.p, {
                                              className: `framer-styles-preset-1mtxq02`,
                                              "data-styles-preset": `xQfEv3sH0`,
                                              style: {
                                                "--framer-text-color": `var(--extracted-r6o4lv, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                              },
                                              children: `Email`,
                                            }),
                                          }),
                                          className: `framer-1sgc0vg`,
                                          fonts: [`Inter`],
                                          layoutDependency: k,
                                          layoutId: `uSEWnoSap`,
                                          style: {
                                            "--extracted-r6o4lv": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          },
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ g(K, {
                                          height: 34,
                                          ...Q(
                                            {
                                              KhhAEDkNL: {
                                                y:
                                                  (u?.y || 0) +
                                                  46.8 +
                                                  ((u?.height || 80) - 104.8) / 2,
                                              },
                                              NtBzZX0aT: {
                                                y:
                                                  (u?.y || 0) +
                                                  46.8 +
                                                  ((u?.height || 200) - 1048) / 2,
                                              },
                                              oXnN4KejU: {
                                                y:
                                                  (u?.y || 0) +
                                                  46.8 +
                                                  ((u?.height || 200) - 1088) / 2,
                                              },
                                              sTsTrHuKI: {
                                                y:
                                                  (u?.y || 0) +
                                                  46.8 +
                                                  ((u?.height || 200) - 1048) / 2,
                                              },
                                              UA6lKU5GK: {
                                                y:
                                                  (u?.y || 0) +
                                                  46.8 +
                                                  ((u?.height || 200) - 1088) / 2,
                                              },
                                            },
                                            y,
                                            C
                                          ),
                                          children: /*#__PURE__*/ g(J, {
                                            className: `framer-73394-container`,
                                            layoutDependency: k,
                                            layoutId: `I1tVg_cYR-container`,
                                            nodeId: `I1tVg_cYR`,
                                            rendersWithMotion: !0,
                                            scopeId: `QtoVGyCCF`,
                                            children: /*#__PURE__*/ g(X, {
                                              EHwggOTIz: `Hello@brog.com`,
                                              height: `100%`,
                                              id: `I1tVg_cYR`,
                                              k50lJsajv: `mailto:hello@brog.com`,
                                              layoutId: `I1tVg_cYR`,
                                              Ln4m2O_eg: !1,
                                              nKqPNlRNt: `var(--token-05c8fc94-9d88-4996-8c43-5ba6b09ba5c8, rgb(17, 17, 17))`,
                                              V9cNkKWhC: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                              variant: $(`i5hZpUFKf`),
                                              width: `100%`,
                                              Y1jKtkJjZ: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                              y9JzJGT2i: !1,
                                              ...Q({ KhhAEDkNL: { osTCpdEia: !1 } }, y, C),
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ h(w.div, {
                                      className: `framer-8e240j`,
                                      "data-framer-name": `Phone`,
                                      layoutDependency: k,
                                      layoutId: `GIWQNcRQm`,
                                      children: [
                                        /*#__PURE__*/ g(j, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ g(i, {
                                            children: /*#__PURE__*/ g(w.p, {
                                              className: `framer-styles-preset-1mtxq02`,
                                              "data-styles-preset": `xQfEv3sH0`,
                                              style: {
                                                "--framer-text-color": `var(--extracted-r6o4lv, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                              },
                                              children: `Phone`,
                                            }),
                                          }),
                                          className: `framer-93atxh`,
                                          fonts: [`Inter`],
                                          layoutDependency: k,
                                          layoutId: `XQ_6mrC9l`,
                                          style: {
                                            "--extracted-r6o4lv": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          },
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ g(K, {
                                          height: 34,
                                          ...Q(
                                            {
                                              KhhAEDkNL: {
                                                y:
                                                  (u?.y || 0) +
                                                  46.8 +
                                                  ((u?.height || 80) - 104.8) / 2,
                                              },
                                              NtBzZX0aT: {
                                                y:
                                                  (u?.y || 0) +
                                                  46.8 +
                                                  ((u?.height || 200) - 1048) / 2,
                                              },
                                              oXnN4KejU: {
                                                y:
                                                  (u?.y || 0) +
                                                  46.8 +
                                                  ((u?.height || 200) - 1088) / 2,
                                              },
                                              sTsTrHuKI: {
                                                y:
                                                  (u?.y || 0) +
                                                  46.8 +
                                                  ((u?.height || 200) - 1048) / 2,
                                              },
                                              UA6lKU5GK: {
                                                y:
                                                  (u?.y || 0) +
                                                  46.8 +
                                                  ((u?.height || 200) - 1088) / 2,
                                              },
                                            },
                                            y,
                                            C
                                          ),
                                          children: /*#__PURE__*/ g(J, {
                                            className: `framer-3i390y-container`,
                                            layoutDependency: k,
                                            layoutId: `enKOyFouT-container`,
                                            nodeId: `enKOyFouT`,
                                            rendersWithMotion: !0,
                                            scopeId: `QtoVGyCCF`,
                                            children: /*#__PURE__*/ g(X, {
                                              EHwggOTIz: `(510) 895-6500`,
                                              height: `100%`,
                                              id: `enKOyFouT`,
                                              k50lJsajv: `tel:+15108956500`,
                                              layoutId: `enKOyFouT`,
                                              Ln4m2O_eg: !1,
                                              nKqPNlRNt: `var(--token-05c8fc94-9d88-4996-8c43-5ba6b09ba5c8, rgb(17, 17, 17))`,
                                              V9cNkKWhC: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                              variant: $(`i5hZpUFKf`),
                                              width: `100%`,
                                              Y1jKtkJjZ: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                              y9JzJGT2i: !1,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ h(w.div, {
                                      className: `framer-1tu8236`,
                                      "data-framer-name": `Location`,
                                      layoutDependency: k,
                                      layoutId: `LQbjuX5g6`,
                                      children: [
                                        /*#__PURE__*/ g(j, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ g(i, {
                                            children: /*#__PURE__*/ g(w.p, {
                                              className: `framer-styles-preset-1mtxq02`,
                                              "data-styles-preset": `xQfEv3sH0`,
                                              style: {
                                                "--framer-text-color": `var(--extracted-r6o4lv, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                              },
                                              children: `Location`,
                                            }),
                                          }),
                                          className: `framer-1v1q9wb`,
                                          fonts: [`Inter`],
                                          layoutDependency: k,
                                          layoutId: `lJunhs6Uo`,
                                          style: {
                                            "--extracted-r6o4lv": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                          },
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ g(K, {
                                          height: 34,
                                          ...Q(
                                            {
                                              KhhAEDkNL: {
                                                y:
                                                  (u?.y || 0) +
                                                  46.8 +
                                                  ((u?.height || 80) - 104.8) / 2,
                                              },
                                              NtBzZX0aT: {
                                                y:
                                                  (u?.y || 0) +
                                                  46.8 +
                                                  ((u?.height || 200) - 1048) / 2,
                                              },
                                              oXnN4KejU: {
                                                y:
                                                  (u?.y || 0) +
                                                  46.8 +
                                                  ((u?.height || 200) - 1088) / 2,
                                              },
                                              sTsTrHuKI: {
                                                y:
                                                  (u?.y || 0) +
                                                  46.8 +
                                                  ((u?.height || 200) - 1048) / 2,
                                              },
                                              UA6lKU5GK: {
                                                y:
                                                  (u?.y || 0) +
                                                  46.8 +
                                                  ((u?.height || 200) - 1088) / 2,
                                              },
                                            },
                                            y,
                                            C
                                          ),
                                          children: /*#__PURE__*/ g(J, {
                                            className: `framer-1t6se6n-container`,
                                            layoutDependency: k,
                                            layoutId: `JUmGE0Y6e-container`,
                                            nodeId: `JUmGE0Y6e`,
                                            rendersWithMotion: !0,
                                            scopeId: `QtoVGyCCF`,
                                            children: /*#__PURE__*/ g(X, {
                                              EHwggOTIz: `Based in London`,
                                              height: `100%`,
                                              id: `JUmGE0Y6e`,
                                              k50lJsajv: `https://maps.app.goo.gl/RGSqYLhZfqcJhfTH9`,
                                              layoutId: `JUmGE0Y6e`,
                                              Ln4m2O_eg: !0,
                                              nKqPNlRNt: `var(--token-05c8fc94-9d88-4996-8c43-5ba6b09ba5c8, rgb(17, 17, 17))`,
                                              V9cNkKWhC: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                              variant: $(`tLn4MCqJE`),
                                              width: `100%`,
                                              Y1jKtkJjZ: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                              y9JzJGT2i: !1,
                                              ...Q(
                                                {
                                                  KhhAEDkNL: { variant: $(`i5hZpUFKf`) },
                                                  NtBzZX0aT: { variant: $(`i5hZpUFKf`) },
                                                  oXnN4KejU: { variant: $(`i5hZpUFKf`) },
                                                  sTsTrHuKI: { variant: $(`i5hZpUFKf`) },
                                                  UA6lKU5GK: { variant: $(`i5hZpUFKf`) },
                                                },
                                                y,
                                                C
                                              ),
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              /*#__PURE__*/ g(K, {
                                height: 24,
                                width: `48px`,
                                y: (u?.y || 0) + 36 + ((u?.height || 80) - 96) / 2,
                                ...Q(
                                  {
                                    Jf189YFFA: {
                                      y: (u?.y || 0) + 36 + ((u?.height || 200) - 1048) / 2,
                                    },
                                    jXcN9YDhN: {
                                      y: (u?.y || 0) + 36 + ((u?.height || 200) - 1048) / 2,
                                    },
                                    KhhAEDkNL: {
                                      y: (u?.y || 0) + 40.4 + ((u?.height || 80) - 104.8) / 2,
                                    },
                                    NtBzZX0aT: {
                                      y: (u?.y || 0) + 40.4 + ((u?.height || 200) - 1048) / 2,
                                    },
                                    oXnN4KejU: {
                                      y: (u?.y || 0) + 40.4 + ((u?.height || 200) - 1088) / 2,
                                    },
                                    sTsTrHuKI: {
                                      y: (u?.y || 0) + 40.4 + ((u?.height || 200) - 1048) / 2,
                                    },
                                    UA6lKU5GK: {
                                      y: (u?.y || 0) + 40.4 + ((u?.height || 200) - 1088) / 2,
                                    },
                                  },
                                  y,
                                  C
                                ),
                                children: /*#__PURE__*/ g(J, {
                                  className: `framer-lc81n5-container`,
                                  layoutDependency: k,
                                  layoutId: `Z2Kf0CaC3-container`,
                                  nodeId: `Z2Kf0CaC3`,
                                  rendersWithMotion: !0,
                                  scopeId: `QtoVGyCCF`,
                                  children: /*#__PURE__*/ g(Oi, {
                                    height: `100%`,
                                    id: `Z2Kf0CaC3`,
                                    layoutId: `Z2Kf0CaC3`,
                                    style: { height: `100%`, width: `100%` },
                                    uqpqGTtYU: oe,
                                    variant: $(`Ew9Eb6Mij`),
                                    width: `100%`,
                                    xeJO5SmKg: `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(21, 17, 23))`,
                                    ...Q(
                                      {
                                        b_ZyLpEAN: {
                                          uqpqGTtYU: G,
                                          xeJO5SmKg: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                        },
                                        Jf189YFFA: {
                                          uqpqGTtYU: V,
                                          variant: $(`qIjXwjtE7`),
                                          xeJO5SmKg: `var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255))`,
                                        },
                                        jXcN9YDhN: {
                                          uqpqGTtYU: H,
                                          variant: $(`qIjXwjtE7`),
                                          xeJO5SmKg: `var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255))`,
                                        },
                                        KhhAEDkNL: {
                                          uqpqGTtYU: ce,
                                          xeJO5SmKg: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                        },
                                        KhmHBRoaq: { uqpqGTtYU: le },
                                        mNeqjUxzG: {
                                          uqpqGTtYU: W,
                                          xeJO5SmKg: `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                                        },
                                        NtBzZX0aT: {
                                          uqpqGTtYU: B,
                                          variant: $(`qIjXwjtE7`),
                                          xeJO5SmKg: `var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255))`,
                                        },
                                        oXnN4KejU: {
                                          uqpqGTtYU: z,
                                          variant: $(`qIjXwjtE7`),
                                          xeJO5SmKg: `var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255))`,
                                        },
                                        sTsTrHuKI: {
                                          uqpqGTtYU: I,
                                          variant: $(`qIjXwjtE7`),
                                          xeJO5SmKg: `var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255))`,
                                        },
                                        UA6lKU5GK: {
                                          uqpqGTtYU: ie,
                                          variant: $(`qIjXwjtE7`),
                                          xeJO5SmKg: `var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255))`,
                                        },
                                        ulDkawYsE: { uqpqGTtYU: se },
                                      },
                                      y,
                                      C
                                    ),
                                  }),
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            }),
          }),
        });
      })),
      (pa = [
        `.framer-Jp3Yk.framer-staqqi, .framer-Jp3Yk .framer-staqqi { display: block; }`,
        `.framer-Jp3Yk.framer-cnlibq { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 80px; justify-content: center; overflow: hidden; padding: 24px 32px 24px 32px; position: relative; width: 1200px; }`,
        `.framer-Jp3Yk .framer-1w1lcnd { bottom: 0px; flex: none; left: 0px; overflow: hidden; position: absolute; right: 0px; top: 0px; z-index: 2; }`,
        `.framer-Jp3Yk .framer-ukco84 { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 36px; height: min-content; justify-content: flex-start; max-width: 1280px; overflow: visible; padding: 0px; position: relative; width: 1px; z-index: 2; }`,
        `.framer-Jp3Yk .framer-12kians { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 72px; height: 1px; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; z-index: 10; }`,
        `.framer-Jp3Yk .framer-a1pnes { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 1px; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-Jp3Yk .framer-qnomkc { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: 100%; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        `.framer-Jp3Yk .framer-gpg703 { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-Jp3Yk .framer-1pqvt4d-container, .framer-Jp3Yk .framer-10s9tyh-container, .framer-Jp3Yk .framer-1o34zzf-container, .framer-Jp3Yk .framer-9vcto7-container, .framer-Jp3Yk .framer-h4gdwn-container, .framer-Jp3Yk .framer-eforef-container, .framer-Jp3Yk .framer-1ri2n5p-container, .framer-Jp3Yk .framer-psbr10-container, .framer-Jp3Yk .framer-1mx5gbn-container, .framer-Jp3Yk .framer-nfrnmk-container, .framer-Jp3Yk .framer-73394-container, .framer-Jp3Yk .framer-3i390y-container, .framer-Jp3Yk .framer-1t6se6n-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-Jp3Yk .framer-tkxjmc { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 56px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-Jp3Yk .framer-kffg4-container { -webkit-user-select: none; flex: none; height: auto; pointer-events: auto; position: relative; user-select: none; width: auto; }`,
        `.framer-Jp3Yk .framer-1wlozuw { align-content: flex-end; align-items: flex-end; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: 100%; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        `.framer-Jp3Yk .framer-1xlxl9y { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; min-height: 48px; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-Jp3Yk .framer-1b3jqts { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-end; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        `.framer-Jp3Yk .framer-nk64vb { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-end; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
        `.framer-Jp3Yk .framer-1akv3bh, .framer-Jp3Yk .framer-8e240j, .framer-Jp3Yk .framer-1tu8236 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
        `.framer-Jp3Yk .framer-1sgc0vg, .framer-Jp3Yk .framer-93atxh, .framer-Jp3Yk .framer-1v1q9wb { -webkit-user-select: none; flex: none; height: auto; pointer-events: auto; position: relative; user-select: none; white-space: pre; width: auto; }`,
        `.framer-Jp3Yk .framer-lc81n5-container { flex: none; height: 24px; position: relative; width: 48px; }`,
        `.framer-Jp3Yk.framer-v-1bsgj59.framer-cnlibq, .framer-Jp3Yk.framer-v-1sfhdqx.framer-cnlibq { width: 810px; }`,
        `.framer-Jp3Yk.framer-v-ioivh5.framer-cnlibq, .framer-Jp3Yk.framer-v-xhnhcg.framer-cnlibq { height: min-content; }`,
        `.framer-Jp3Yk.framer-v-ioivh5 .framer-ukco84, .framer-Jp3Yk.framer-v-19ikr54 .framer-ukco84, .framer-Jp3Yk.framer-v-xhnhcg .framer-ukco84, .framer-Jp3Yk.framer-v-19ysxno .framer-ukco84, .framer-Jp3Yk.framer-v-1p1idqh .framer-ukco84, .framer-Jp3Yk.framer-v-1cb08a .framer-ukco84 { gap: 40px; height: calc(var(--framer-viewport-height, 100vh) * 1); }`,
        `.framer-Jp3Yk.framer-v-ioivh5 .framer-12kians { gap: unset; justify-content: space-around; order: 1; }`,
        `.framer-Jp3Yk.framer-v-ioivh5 .framer-a1pnes, .framer-Jp3Yk.framer-v-ioivh5 .framer-gpg703, .framer-Jp3Yk.framer-v-ioivh5 .framer-h4gdwn-container, .framer-Jp3Yk.framer-v-19ikr54 .framer-a1pnes, .framer-Jp3Yk.framer-v-19ikr54 .framer-gpg703, .framer-Jp3Yk.framer-v-1wnmk2g .framer-nfrnmk-container, .framer-Jp3Yk.framer-v-1wnmk2g .framer-1v1q9wb, .framer-Jp3Yk.framer-v-xhnhcg .framer-a1pnes, .framer-Jp3Yk.framer-v-xhnhcg .framer-gpg703, .framer-Jp3Yk.framer-v-19ysxno .framer-a1pnes, .framer-Jp3Yk.framer-v-1p1idqh .framer-a1pnes, .framer-Jp3Yk.framer-v-1p1idqh .framer-1xlxl9y, .framer-Jp3Yk.framer-v-1cb08a .framer-a1pnes, .framer-Jp3Yk.framer-v-1cb08a .framer-gpg703, .framer-Jp3Yk.framer-v-1cb08a .framer-1sgc0vg { order: 0; }`,
        `.framer-Jp3Yk.framer-v-ioivh5 .framer-qnomkc, .framer-Jp3Yk.framer-v-xhnhcg .framer-qnomkc { gap: 48px; }`,
        `.framer-Jp3Yk.framer-v-ioivh5 .framer-1pqvt4d-container, .framer-Jp3Yk.framer-v-19ikr54 .framer-1pqvt4d-container { order: 1; width: 100%; }`,
        `.framer-Jp3Yk.framer-v-ioivh5 .framer-tkxjmc, .framer-Jp3Yk.framer-v-xhnhcg .framer-tkxjmc { gap: 24px; justify-content: flex-start; order: 2; }`,
        `.framer-Jp3Yk.framer-v-ioivh5 .framer-1wlozuw, .framer-Jp3Yk.framer-v-19ikr54 .framer-1wlozuw, .framer-Jp3Yk.framer-v-xhnhcg .framer-1wlozuw, .framer-Jp3Yk.framer-v-1cb08a .framer-1wlozuw { gap: 24px; }`,
        `.framer-Jp3Yk.framer-v-ioivh5 .framer-eforef-container, .framer-Jp3Yk.framer-v-19ikr54 .framer-12kians, .framer-Jp3Yk.framer-v-1wnmk2g .framer-1b3jqts, .framer-Jp3Yk.framer-v-1wnmk2g .framer-1t6se6n-container, .framer-Jp3Yk.framer-v-xhnhcg .framer-12kians, .framer-Jp3Yk.framer-v-xhnhcg .framer-1pqvt4d-container, .framer-Jp3Yk.framer-v-19ysxno .framer-12kians, .framer-Jp3Yk.framer-v-1p1idqh .framer-12kians, .framer-Jp3Yk.framer-v-1cb08a .framer-12kians, .framer-Jp3Yk.framer-v-1cb08a .framer-1pqvt4d-container, .framer-Jp3Yk.framer-v-1cb08a .framer-73394-container { order: 1; }`,
        `.framer-Jp3Yk.framer-v-ioivh5 .framer-1ri2n5p-container { order: 2; }`,
        `.framer-Jp3Yk.framer-v-ioivh5 .framer-psbr10-container { order: 3; }`,
        `.framer-Jp3Yk.framer-v-ioivh5 .framer-1mx5gbn-container { order: 4; }`,
        `.framer-Jp3Yk.framer-v-ioivh5 .framer-1xlxl9y, .framer-Jp3Yk.framer-v-19ikr54 .framer-1xlxl9y, .framer-Jp3Yk.framer-v-xhnhcg .framer-1xlxl9y, .framer-Jp3Yk.framer-v-19ysxno .framer-1xlxl9y, .framer-Jp3Yk.framer-v-1cb08a .framer-1xlxl9y { min-height: unset; order: 0; }`,
        `.framer-Jp3Yk.framer-v-19ikr54.framer-cnlibq, .framer-Jp3Yk.framer-v-1cb08a.framer-cnlibq { height: min-content; padding: 24px 32px 64px 32px; width: 810px; }`,
        `.framer-Jp3Yk.framer-v-19ikr54 .framer-qnomkc, .framer-Jp3Yk.framer-v-1cb08a .framer-qnomkc { gap: 32px; }`,
        `.framer-Jp3Yk.framer-v-19ikr54 .framer-tkxjmc, .framer-Jp3Yk.framer-v-1cb08a .framer-tkxjmc { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 24px; order: 2; }`,
        `.framer-Jp3Yk.framer-v-1wnmk2g .framer-1w1lcnd, .framer-Jp3Yk.framer-v-171qr6 .framer-1w1lcnd, .framer-Jp3Yk.framer-v-1sfhdqx .framer-1w1lcnd { bottom: 80px; top: -80px; }`,
        `.framer-Jp3Yk.framer-v-1wnmk2g .framer-nk64vb { justify-content: flex-start; }`,
        `.framer-Jp3Yk.framer-v-1wnmk2g .framer-73394-container { cursor: pointer; }`,
        `.framer-Jp3Yk.framer-v-171qr6.framer-cnlibq, .framer-Jp3Yk.framer-v-1al6crk.framer-cnlibq { width: 390px; }`,
        `.framer-Jp3Yk.framer-v-19ysxno.framer-cnlibq, .framer-Jp3Yk.framer-v-1p1idqh.framer-cnlibq { height: min-content; width: 390px; }`,
        `.framer-Jp3Yk.framer-v-19ysxno .framer-1wlozuw, .framer-Jp3Yk.framer-v-1p1idqh .framer-1wlozuw { align-content: center; align-items: center; gap: 24px; }`,
        `.framer-Jp3Yk.framer-v-19ysxno .framer-1b3jqts { min-height: 48px; }`,
        `.framer-Jp3Yk.framer-v-1al6crk .framer-ukco84 { max-width: unset; }`,
        ...Ir,
        ...Br,
        ...Wr,
        ...Nt,
        ...Tt,
      ]),
      (ma = M(fa, pa, `framer-Jp3Yk`)),
      (ma.displayName = `Navigation`),
      (ma.defaultProps = { height: 80, width: 1200 }),
      P(ma, {
        variant: {
          options: [
            `kdJ7yp7Yf`,
            `ulDkawYsE`,
            `sTsTrHuKI`,
            `oXnN4KejU`,
            `KhhAEDkNL`,
            `mNeqjUxzG`,
            `NtBzZX0aT`,
            `Jf189YFFA`,
            `KhmHBRoaq`,
            `jXcN9YDhN`,
            `b_ZyLpEAN`,
            `UA6lKU5GK`,
          ],
          optionTitles: [
            `Desktop - Light`,
            `Tablet - Light `,
            `Desktop - Light Oppened`,
            `Tablet Light Oppened`,
            `Desktop - Dark`,
            `Mobile Dark`,
            `Desktop - Dark Oppened`,
            `Mobile Dark Oppened`,
            `Mobile Light`,
            `Mobile Light Oppened`,
            `Tablet Dark`,
            `Tablet Dark Oppened`,
          ],
          title: `Variant`,
          type: H.Enum,
        },
        fOKCFiug6: {
          defaultValue: `LAVA
Studio®`,
          description: ``,
          displayTextArea: !0,
          title: `Brand Name`,
          type: H.String,
        },
        onfOKCFiug6Change: { changes: `fOKCFiug6`, type: H.ChangeHandler },
      }),
      z(
        ma,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `../../assets/fonts/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `../../assets/fonts/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `../../assets/fonts/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `../../assets/fonts/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `../../assets/fonts/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `../../assets/fonts/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...Xi,
          ...Zi,
          ...Qi,
          ...$i,
          ...I(Fr),
          ...I(zr),
          ...I(Ur),
          ...I(Mt),
          ...I(wt),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (ma.loader = {
        load: (e, t) =>
          oe([() => A(Ki, {}, t), () => A(X, {}, t), () => A(hi, {}, t), () => A(Oi, {}, t)], t),
      }));
  }))();
}
var ga, _a, va, ya, ba, xa, Sa, Ca, wa, Ta, Ea, Da, Oa, ka, Aa, ja, Ma, Na, Pa, Fa, Ia, La, Ra;
function za() {
  return (za = e(() => {
    (v(),
      V(),
      O(),
      t(),
      Cr(),
      Pr(),
      ha(),
      (ga = F(ma)),
      (_a = N(W)),
      (va = F(Sr)),
      (ya = F(Nr)),
      (ba = {
        gabsLz5SR: `(max-width: 809.98px)`,
        T8B2fuIxP: `(min-width: 1200px)`,
        TSMACzHtt: `(min-width: 810px) and (max-width: 1199.98px)`,
      }),
      (xa = `framer-0GUYf`),
      (Sa = {
        gabsLz5SR: `framer-v-t88lue`,
        T8B2fuIxP: `framer-v-80nirp`,
        TSMACzHtt: `framer-v-1kisfp`,
      }),
      (Ca = (e, t) => `translateX(-50%) ${t}`),
      (wa = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transformPerspective: 1200,
        transition: { damping: 40, delay: 0.4, mass: 1, stiffness: 200, type: `spring` },
        x: 0,
        y: 0,
      }),
      (Ta = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transformPerspective: 1200,
        x: 0,
        y: -160,
      }),
      (Ea = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Da = {
        gabsLz5SR: [
          `.framer-0GUYf .framer-19rsntd-container { order: 1002; }`,
          `.framer-0GUYf .framer-1l1u7oe-container { order: 1001; }`,
        ],
      }),
      (Oa = Object.keys(Da)),
      (ka = { gabsLz5SR: `.framer-t88lue-override` }),
      (Aa = [
        `.framer-0GUYf.framer-16uq39u, .framer-0GUYf .framer-16uq39u { display: block; }`,
        `.framer-0GUYf.framer-80nirp { align-content: center; align-items: center; background-color: var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, #ffffff); cursor: default; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-0GUYf .framer-19rsntd-container { flex: none; height: auto; left: 50%; order: -1000; position: var(--framer-canvas-fixed-position, fixed); top: 0px; width: 100%; will-change: var(--framer-will-change-effect-override, transform); z-index: 10; }`,
        `.framer-0GUYf .framer-1lz6xd5 { background: transparent; flex-grow: 1; height: 0px; margin: 0px; margin-bottom: -0px; position: relative; width: 0px; }`,
        `.framer-0GUYf .framer-1l1u7oe-container { flex: none; height: auto; order: 1002; position: relative; width: 100%; z-index: 1; }`,
        `[data-layout-template="true"] > #overlay { margin-bottom: -0px; }`,
      ]),
      (ja = {
        gabsLz5SR: `(max-width: 809.98px)`,
        T8B2fuIxP: `(min-width: 1200px)`,
        TSMACzHtt: `(min-width: 810px) and (max-width: 1199.98px)`,
      }),
      (Ma = { Desktop: `T8B2fuIxP`, Phone: `gabsLz5SR`, Tablet: `TSMACzHtt` }),
      (Na = ({ value: e }) =>
        ce()
          ? null
          : /*#__PURE__*/ g(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (Pa = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Ma[r.variant] ?? r.variant ?? `T8B2fuIxP`,
      })),
      (Fa = {
        alignment: `center`,
        component: Nr,
        offset: { x: 0, y: 30 },
        placement: `top`,
        transition: { damping: 60, delay: 0, mass: 1, stiffness: 500, type: `spring` },
        variant: `JnL9Txd8s`,
      }),
      (Ia = /*#__PURE__*/ _(function (e, t) {
        let r = x(null),
          i = t ?? r;
        n();
        let { activeLocale: a, contentLocale: o, setLocale: s } = U(),
          { style: c, className: l, layoutId: u, variant: d, children: f, ...p } = Pa(e),
          [m, _] = _e(d, ba, !1),
          v = L(xa);
        return (
          fe({ "12mey4n": Fa }),
          /*#__PURE__*/ g(de.Provider, {
            value: {
              activeVariantId: m,
              humanReadableVariantMap: Ma,
              isLayoutTemplate: !0,
              primaryVariantId: `T8B2fuIxP`,
              variantClassNames: Sa,
            },
            children: /*#__PURE__*/ h(D, {
              id: u ?? `eYqZ3OzRJ`,
              children: [
                /*#__PURE__*/ g(Na, {
                  value: `:root body { background: var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255)); }`,
                }),
                /*#__PURE__*/ h(w.div, {
                  ...p,
                  className: L(v, `framer-80nirp`, l),
                  "data-framer-cursor": `12mey4n`,
                  "data-layout-template": !0,
                  ref: i,
                  style: { ...c },
                  children: [
                    /*#__PURE__*/ g(K, {
                      height: 80,
                      width: `100vw`,
                      y: 0,
                      children: /*#__PURE__*/ g(_a, {
                        animate: wa,
                        className: `framer-19rsntd-container`,
                        "data-framer-appear-id": `19rsntd`,
                        "data-framer-layout-hint-center-x": !0,
                        initial: Ta,
                        layoutScroll: !0,
                        nodeId: `MCc7XU5Ao`,
                        optimized: !0,
                        rendersWithMotion: !0,
                        scopeId: `eYqZ3OzRJ`,
                        style: { transformPerspective: 1200 },
                        transformTemplate: Ca,
                        children: /*#__PURE__*/ g(ve, {
                          breakpoint: m,
                          overrides: {
                            gabsLz5SR: { variant: Ea(`KhmHBRoaq`) },
                            TSMACzHtt: { variant: Ea(`ulDkawYsE`) },
                          },
                          children: /*#__PURE__*/ g(ma, {
                            fOKCFiug6: `LAVA
Studio®`,
                            height: `100%`,
                            id: `MCc7XU5Ao`,
                            layoutId: `MCc7XU5Ao`,
                            style: { width: `100%` },
                            variant: Ea(`kdJ7yp7Yf`),
                            width: `100%`,
                          }),
                        }),
                      }),
                    }),
                    f,
                    /*#__PURE__*/ g(`div`, { className: `framer-1lz6xd5` }),
                    /*#__PURE__*/ g(ve, {
                      breakpoint: m,
                      overrides: { gabsLz5SR: { y: 0 } },
                      children: /*#__PURE__*/ g(K, {
                        height: 890,
                        width: `100vw`,
                        y: 1e3,
                        children: /*#__PURE__*/ g(W, {
                          className: `framer-1l1u7oe-container`,
                          "data-framer-name": `Footer`,
                          name: `Footer`,
                          nodeId: `L075CKqiC`,
                          scopeId: `eYqZ3OzRJ`,
                          children: /*#__PURE__*/ g(ve, {
                            breakpoint: m,
                            overrides: {
                              gabsLz5SR: { variant: Ea(`x0fyaK3vj`) },
                              TSMACzHtt: { variant: Ea(`XJf91a7wY`) },
                            },
                            children: /*#__PURE__*/ g(Sr, {
                              height: `100%`,
                              id: `L075CKqiC`,
                              layoutId: `L075CKqiC`,
                              name: `Footer`,
                              style: { width: `100%` },
                              variant: Ea(`ahZjV6moi`),
                              width: `100%`,
                            }),
                          }),
                        }),
                      }),
                    }),
                  ],
                }),
                /*#__PURE__*/ g(`div`, { id: `template-overlay` }),
              ],
            }),
          })
        );
      })),
      (La = (e) =>
        e !== le.canvas && e !== le.export
          ? [...Aa, ...Oa.map((e) => `@media ${ja[e]} { ${Da[e].join(` `)} }`)]
          : [
              ...Aa,
              ...Oa.flatMap((e) => {
                let t = ka[e];
                return Da[e].map((e) => `${t} {${e}}`);
              }),
            ]),
      (Ra = M(Ia, La, `framer-0GUYf`)),
      (Ra.displayName = `Inner Page`),
      (Ra.defaultProps = { height: 1321, width: 1200 }),
      z(Ra, [{ explicitInter: !0, fonts: [] }, ...ga, ...va, ...ya], {
        supportsExplicitInterCodegen: !0,
      }),
      (Ra.loader = { load: (e, t) => oe([() => A(ma, {}, t), () => A(Sr, {}, t)], t) }));
  }))();
}
var Ba, Va, Ha, Ua, Wa, Ga, Ka, qa, Ja, Ya, Xa, Za, Qa, $a, eo, to, no, ro, io, ao, oo, so, co, lo;
function uo() {
  return (uo = e(() => {
    (v(),
      V(),
      O(),
      t(),
      Cr(),
      Pr(),
      ha(),
      (Ba = F(ma)),
      (Va = ue(ma)),
      (Ha = N(W)),
      (Ua = F(Sr)),
      (Wa = F(Nr)),
      (Ga = {
        AF2hSpuHL: `(min-width: 810px) and (max-width: 1199.98px)`,
        AHuvE7dyZ: `(min-width: 1200px)`,
        X0NFDQCWQ: `(max-width: 809.98px)`,
      }),
      (Ka = `framer-QcrrV`),
      (qa = {
        AF2hSpuHL: `framer-v-15vnvkm`,
        AHuvE7dyZ: `framer-v-g238xt`,
        X0NFDQCWQ: `framer-v-18wzrqf`,
      }),
      (Ja = (e, t) => `translateX(-50%) ${t}`),
      (Ya = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transformPerspective: 1200,
        transition: { damping: 40, delay: 0.4, mass: 1, stiffness: 200, type: `spring` },
        x: 0,
        y: 0,
      }),
      (Xa = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transformPerspective: 1200,
        x: 0,
        y: -160,
      }),
      (Za = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Qa = {
        X0NFDQCWQ: [
          `.framer-QcrrV.framer-g238xt { overflow: hidden; }`,
          `.framer-QcrrV .framer-2uznpr-container { order: 1002; }`,
          `.framer-QcrrV .framer-a4cglu-container { order: 1001; }`,
        ],
      }),
      ($a = Object.keys(Qa)),
      (eo = { X0NFDQCWQ: `.framer-18wzrqf-override` }),
      (to = [
        `.framer-QcrrV.framer-12xz8v2, .framer-QcrrV .framer-12xz8v2 { display: block; }`,
        `.framer-QcrrV.framer-g238xt { align-content: center; align-items: center; background-color: var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, #ffffff); cursor: default; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-QcrrV .framer-2uznpr-container { flex: none; height: auto; left: 50%; order: -1000; position: var(--framer-canvas-fixed-position, fixed); top: 0px; width: 100%; will-change: var(--framer-will-change-effect-override, transform); z-index: 10; }`,
        `.framer-QcrrV .framer-1q6cfh0 { background: transparent; flex-grow: 1; height: 0px; margin: 0px; margin-bottom: -0px; position: relative; width: 0px; }`,
        `.framer-QcrrV .framer-a4cglu-container { flex: none; height: auto; order: 1002; position: relative; width: 100%; z-index: 1; }`,
        `[data-layout-template="true"] > #overlay { margin-bottom: -0px; }`,
      ]),
      (no = {
        AF2hSpuHL: `(min-width: 810px) and (max-width: 1199.98px)`,
        AHuvE7dyZ: `(min-width: 1200px)`,
        X0NFDQCWQ: `(max-width: 809.98px)`,
      }),
      (ro = { Desktop: `AHuvE7dyZ`, Phone: `X0NFDQCWQ`, Tablet: `AF2hSpuHL` }),
      (io = ({ value: e }) =>
        ce()
          ? null
          : /*#__PURE__*/ g(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (ao = ({
        brands: e,
        fAQ: t,
        height: n,
        id: r,
        introduction: i,
        numbers: a,
        service: o,
        whyChoose: s,
        width: c,
        works: l,
        ...u
      }) => ({
        ...u,
        eqea9as_Z: a ?? u.eqea9as_Z,
        eqPlTLllg: i ?? u.eqPlTLllg,
        FHH1bLg3M: t ?? u.FHH1bLg3M,
        PR1U_nKTp: l ?? u.PR1U_nKTp,
        variant: ro[u.variant] ?? u.variant ?? `AHuvE7dyZ`,
        WPYD_XSWQ: o ?? u.WPYD_XSWQ,
        WwDiRqjsa: s ?? u.WwDiRqjsa,
        z9ywGJw_Y: e ?? u.z9ywGJw_Y,
      })),
      (oo = {
        alignment: `center`,
        component: Nr,
        offset: { x: 0, y: 30 },
        placement: `top`,
        transition: { damping: 60, delay: 0, mass: 1, stiffness: 500, type: `spring` },
        variant: `JnL9Txd8s`,
      }),
      (so = /*#__PURE__*/ _(function (e, t) {
        let r = x(null),
          i = t ?? r;
        n();
        let { activeLocale: a, contentLocale: o, setLocale: s } = U(),
          {
            style: c,
            className: l,
            layoutId: u,
            variant: d,
            eqPlTLllg: f,
            eqea9as_Z: p,
            z9ywGJw_Y: m,
            PR1U_nKTp: _,
            WwDiRqjsa: v,
            WPYD_XSWQ: y,
            FHH1bLg3M: b,
            children: ee,
            ...S
          } = ao(e),
          [C, te] = _e(d, Ga, !1),
          T = L(Ka);
        return (
          fe({ "12mey4n": oo }),
          /*#__PURE__*/ g(de.Provider, {
            value: {
              activeVariantId: C,
              humanReadableVariantMap: ro,
              isLayoutTemplate: !0,
              primaryVariantId: `AHuvE7dyZ`,
              variantClassNames: qa,
            },
            children: /*#__PURE__*/ h(D, {
              id: u ?? `msY4OCyGx`,
              children: [
                /*#__PURE__*/ g(io, {
                  value: `:root body { background: var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255)); }`,
                }),
                /*#__PURE__*/ h(w.div, {
                  ...S,
                  className: L(T, `framer-g238xt`, l),
                  "data-framer-cursor": `12mey4n`,
                  "data-layout-template": !0,
                  ref: i,
                  style: { ...c },
                  children: [
                    /*#__PURE__*/ g(K, {
                      height: 80,
                      width: `100vw`,
                      y: 0,
                      children: /*#__PURE__*/ g(Ha, {
                        animate: Ya,
                        className: `framer-2uznpr-container`,
                        "data-framer-appear-id": `2uznpr`,
                        "data-framer-layout-hint-center-x": !0,
                        initial: Xa,
                        layoutScroll: !0,
                        nodeId: `cOU4UBIkd`,
                        optimized: !0,
                        rendersWithMotion: !0,
                        scopeId: `msY4OCyGx`,
                        style: { transformPerspective: 1200 },
                        transformTemplate: Ja,
                        children: /*#__PURE__*/ g(ve, {
                          breakpoint: C,
                          overrides: {
                            AF2hSpuHL: {
                              __framer__targets: [
                                { ref: f, target: `b_ZyLpEAN` },
                                { ref: p, target: `ulDkawYsE` },
                                { ref: m, target: `ulDkawYsE` },
                                { ref: _, target: `ulDkawYsE` },
                                { ref: v, target: `ulDkawYsE` },
                                { ref: y, target: `ulDkawYsE` },
                                { ref: b, target: `ulDkawYsE` },
                              ],
                              variant: Za(`b_ZyLpEAN`),
                            },
                            X0NFDQCWQ: {
                              __framer__targets: [
                                { ref: f, target: `mNeqjUxzG` },
                                { ref: p, target: `KhmHBRoaq` },
                                { ref: m, target: `KhmHBRoaq` },
                                { ref: _, target: `KhmHBRoaq` },
                                { ref: v, target: `KhmHBRoaq` },
                                { ref: y, target: `KhmHBRoaq` },
                                { ref: b, target: `KhmHBRoaq` },
                              ],
                              variant: Za(`mNeqjUxzG`),
                            },
                          },
                          children: /*#__PURE__*/ g(Va, {
                            __framer__animateOnce: !1,
                            __framer__targets: [
                              { ref: f, target: `KhhAEDkNL` },
                              { ref: p, target: `kdJ7yp7Yf` },
                              { ref: m, target: `kdJ7yp7Yf` },
                              { ref: _, target: `kdJ7yp7Yf` },
                              { ref: v, target: `kdJ7yp7Yf` },
                              { ref: y, target: `kdJ7yp7Yf` },
                              { ref: b, target: `kdJ7yp7Yf` },
                            ],
                            __framer__threshold: 0,
                            __framer__variantAppearEffectEnabled: !0,
                            fOKCFiug6: `LAVA
Studio®`,
                            height: `100%`,
                            id: `cOU4UBIkd`,
                            layoutId: `cOU4UBIkd`,
                            style: { width: `100%` },
                            variant: Za(`KhhAEDkNL`),
                            width: `100%`,
                          }),
                        }),
                      }),
                    }),
                    ee,
                    /*#__PURE__*/ g(`div`, { className: `framer-1q6cfh0` }),
                    /*#__PURE__*/ g(ve, {
                      breakpoint: C,
                      overrides: { X0NFDQCWQ: { y: 0 } },
                      children: /*#__PURE__*/ g(K, {
                        height: 890,
                        width: `100vw`,
                        y: 1e3,
                        children: /*#__PURE__*/ g(W, {
                          className: `framer-a4cglu-container`,
                          "data-framer-name": `Footer`,
                          name: `Footer`,
                          nodeId: `W0gtHvZYe`,
                          scopeId: `msY4OCyGx`,
                          children: /*#__PURE__*/ g(ve, {
                            breakpoint: C,
                            overrides: {
                              AF2hSpuHL: { variant: Za(`XJf91a7wY`) },
                              X0NFDQCWQ: { variant: Za(`x0fyaK3vj`) },
                            },
                            children: /*#__PURE__*/ g(Sr, {
                              height: `100%`,
                              id: `W0gtHvZYe`,
                              layoutId: `W0gtHvZYe`,
                              name: `Footer`,
                              style: { width: `100%` },
                              variant: Za(`ahZjV6moi`),
                              width: `100%`,
                            }),
                          }),
                        }),
                      }),
                    }),
                  ],
                }),
                /*#__PURE__*/ g(`div`, { id: `template-overlay` }),
              ],
            }),
          })
        );
      })),
      (co = (e) =>
        e !== le.canvas && e !== le.export
          ? [...to, ...$a.map((e) => `@media ${no[e]} { ${Qa[e].join(` `)} }`)]
          : [
              ...to,
              ...$a.flatMap((e) => {
                let t = eo[e];
                return Qa[e].map((e) => `${t} {${e}}`);
              }),
            ]),
      (lo = M(so, co, `framer-QcrrV`)),
      (lo.displayName = `Template`),
      (lo.defaultProps = { height: 1321, width: 1200 }),
      P(lo, {
        eqPlTLllg: { title: `Introduction`, type: H.ScrollSectionRef },
        eqea9as_Z: { title: `Numbers`, type: H.ScrollSectionRef },
        z9ywGJw_Y: { title: `Brands`, type: H.ScrollSectionRef },
        PR1U_nKTp: { title: `Works`, type: H.ScrollSectionRef },
        WwDiRqjsa: { title: `Why Choose`, type: H.ScrollSectionRef },
        WPYD_XSWQ: { title: `Service`, type: H.ScrollSectionRef },
        FHH1bLg3M: { title: `FAQ`, type: H.ScrollSectionRef },
      }),
      z(lo, [{ explicitInter: !0, fonts: [] }, ...Ba, ...Ua, ...Wa], {
        supportsExplicitInterCodegen: !0,
      }),
      (lo.loader = { load: (e, t) => oe([() => A(ma, {}, t), () => A(Sr, {}, t)], t) }));
  }))();
}
export {
  an as A,
  jt as B,
  pn as C,
  dn as D,
  un as E,
  Mt as F,
  St as G,
  Tt as H,
  Ft as I,
  Ct as J,
  xt as K,
  At as L,
  en as M,
  Pt as N,
  on as O,
  Nt as P,
  kt as R,
  xn as S,
  fn as T,
  wt as U,
  Et as V,
  Dt as W,
  yt as X,
  ot as Y,
  wn as _,
  Gr as a,
  Tn as b,
  Kr as c,
  zr as d,
  Hr as f,
  Rr as g,
  Fr as h,
  za as i,
  $t as j,
  rn as k,
  Vr as l,
  Ir as m,
  uo as n,
  Wr as o,
  Lr as p,
  bt as q,
  Ra as r,
  Ur as s,
  lo as t,
  Br as u,
  Cn as v,
  hn as w,
  Y as x,
  Sn as y,
  Ot as z,
};
//# sourceMappingURL=toplevel-deps.3PgXd2QL.mjs.map
