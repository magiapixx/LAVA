import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  D as t,
  E as n,
  L as r,
  N as i,
  P as a,
  c as o,
  l as s,
  o as c,
  p as l,
  s as u,
  x as d,
} from "./react.BKFLdfXh.mjs";
import { S as f, a as p, r as m, t as h } from "./motion.DKKTQDVQ.mjs";
import {
  A as g,
  C as _,
  Ct as v,
  E as y,
  Et as b,
  I as x,
  L as S,
  O as C,
  R as w,
  S as ee,
  St as T,
  T as E,
  Tt as D,
  W as O,
  Z as k,
  a as A,
  bt as te,
  d as ne,
  et as j,
  ft as re,
  gt as ie,
  ht as M,
  i as N,
  l as P,
  lt as F,
  m as I,
  pt as L,
  r as R,
  st as z,
  t as ae,
  tt as oe,
  ut as se,
  v as ce,
  vt as le,
  y as B,
  yt as ue,
} from "./framer.VMGgtUFg.mjs";
import {
  G as de,
  H as fe,
  J as pe,
  K as me,
  U as he,
  V as ge,
  W as _e,
  g as ve,
  h as ye,
  m as be,
  p as xe,
  q as Se,
} from "./toplevel-deps.3PgXd2QL.mjs";
import { n as Ce, t as V } from "./shared-lib.BhHcYk7Q.mjs";
import { a as H, i as we, n as Te, o as Ee, r as De, t as Oe } from "./sh8wTnxQI.D8bYkVWt.mjs";
import { i as ke, t as Ae } from "./ERDJzzQHr.CYMHfxJb.mjs";
import { n as je, r as Me } from "./hxLZfYJsa.B2GqLiXf.mjs";
function U(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Ne, Pe, Fe, Ie, Le, Re, ze, Be, Ve, He, Ue, We, Ge, Ke, qe, Je, Ye, W;
function Xe() {
  return (Xe = e(() => {
    (u(),
      O(),
      h(),
      t(),
      pe(),
      we(),
      _e(),
      (Ne = D(f.a)),
      (Pe = { KyHELV_GX: { hover: !0 } }),
      (Fe = [`KyHELV_GX`, `iXmv5fLHD`]),
      (Ie = `framer-yAaoZ`),
      (Le = { iXmv5fLHD: `framer-v-mxlejr`, KyHELV_GX: `framer-v-49accc` }),
      (Re = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 24,
      }),
      (ze = { damping: 20, delay: 0, mass: 2, stiffness: 120, type: `spring` }),
      (Be = { damping: 40, delay: 0, mass: 1.2, stiffness: 400, type: `spring` }),
      (Ve = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (He = (e, t) => `translateX(-50%) ${t}`),
      (Ue = ({ value: e, children: t }) => {
        let n = i(p),
          r = e ?? n.transition,
          o = a(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ c(p.Provider, { value: o, children: t });
      }),
      (We = f.create(r)),
      (Ge = { Desktop: `KyHELV_GX`, Mobile: `iXmv5fLHD` }),
      (Ke = ({
        category: e,
        height: t,
        id: n,
        image1: r,
        link: i,
        title: a,
        width: o,
        year: s,
        ...c
      }) => ({
        ...c,
        ff50NbBZ_: s ?? c.ff50NbBZ_ ?? `2025`,
        Gbcbztnmk: e ?? c.Gbcbztnmk ?? `Portfolio`,
        hj_v1CwSC: a ?? c.hj_v1CwSC ?? `Clay Nicolas `,
        r2JISXI4b: r ?? c.r2JISXI4b,
        variant: Ge[c.variant] ?? c.variant ?? `KyHELV_GX`,
        X_RELk7Hn: i ?? c.X_RELk7Hn,
      })),
      (qe = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Je = /*#__PURE__*/ l(function (e, t) {
        let i = d(null),
          a = t ?? i,
          o = n(),
          { activeLocale: l, setLocale: u } = M(),
          p = z(),
          {
            style: h,
            className: g,
            layoutId: v,
            variant: y,
            X_RELk7Hn: b,
            r2JISXI4b: x,
            Gbcbztnmk: S,
            hj_v1CwSC: ee,
            ff50NbBZ_: E,
            ...D
          } = Ke(e),
          {
            baseVariant: O,
            classNames: k,
            clearLoadingGesture: A,
            gestureHandlers: te,
            gestureVariant: j,
            isLoading: re,
            setGestureState: ie,
            setVariant: N,
            variants: P,
          } = T({
            cycleOrder: Fe,
            defaultVariant: `KyHELV_GX`,
            enabledGestures: Pe,
            ref: a,
            variant: y,
            variantClassNames: Le,
          }),
          F = qe(e, P),
          L = C(Ie, de, ge, Oe);
        return /*#__PURE__*/ c(m, {
          id: v ?? o,
          children: /*#__PURE__*/ c(We, {
            animate: P,
            initial: !1,
            children: /*#__PURE__*/ c(Ue, {
              value: Be,
              children: /*#__PURE__*/ c(I, {
                href: b,
                motionChild: !0,
                nodeId: `KyHELV_GX`,
                openInNewTab: !1,
                scopeId: `oq9lop6qV`,
                children: /*#__PURE__*/ c(Ne, {
                  ...D,
                  ...te,
                  __framer__animate: { transition: ze },
                  __framer__animateOnce: !0,
                  __framer__enter: Re,
                  __framer__styleAppearEffectEnabled: !0,
                  __framer__threshold: 0.5,
                  __perspectiveFX: !1,
                  __smartComponentFX: !0,
                  __targetOpacity: 1,
                  className: `${C(L, `framer-49accc`, g, k)} framer-1pjzlz2`,
                  "data-framer-name": `Desktop`,
                  layoutDependency: F,
                  layoutId: `KyHELV_GX`,
                  ref: a,
                  style: {
                    borderBottomLeftRadius: 10,
                    borderBottomRightRadius: 10,
                    borderTopLeftRadius: 10,
                    borderTopRightRadius: 10,
                    ...h,
                  },
                  ...U(
                    {
                      "KyHELV_GX-hover": { "data-framer-name": void 0 },
                      iXmv5fLHD: { "data-framer-name": `Mobile` },
                    },
                    O,
                    j
                  ),
                  children: /*#__PURE__*/ s(f.div, {
                    className: `framer-1f4qcm4`,
                    layoutDependency: F,
                    layoutId: `habMEUjFH`,
                    children: [
                      /*#__PURE__*/ c(ne, {
                        background: {
                          alt: ``,
                          fit: `fill`,
                          loading: w((p?.y || 0) + 0 + 0 + 0),
                          sizes: p?.width || `100vw`,
                          ...Ve(x),
                        },
                        className: `framer-zklqiq`,
                        "data-framer-name": `Thumbnail`,
                        layoutDependency: F,
                        layoutId: `oi3Yf2r0N`,
                        style: { scale: 1 },
                        variants: { "KyHELV_GX-hover": { scale: 1.1 } },
                      }),
                      /*#__PURE__*/ s(f.div, {
                        className: `framer-1evbvcr`,
                        "data-framer-name": `Detail `,
                        layoutDependency: F,
                        layoutId: `GIwMElh9G`,
                        style: {
                          backgroundColor: `var(--token-05c8fc94-9d88-4996-8c43-5ba6b09ba5c8, rgb(10, 11, 18))`,
                        },
                        transformTemplate: He,
                        children: [
                          /*#__PURE__*/ c(_, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ c(r, {
                              children: /*#__PURE__*/ c(f.p, {
                                className: `framer-styles-preset-16zkny`,
                                "data-styles-preset": `dn4SBv53G`,
                                style: {
                                  "--framer-text-alignment": `center`,
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                },
                                children: `Portfolio`,
                              }),
                            }),
                            className: `framer-n1wn9e`,
                            fonts: [`Inter`],
                            layoutDependency: F,
                            layoutId: `K0_xvhakS`,
                            style: {
                              "--extracted-r6o4lv": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                            },
                            text: S,
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                            ...U(
                              {
                                iXmv5fLHD: {
                                  children: /*#__PURE__*/ c(r, {
                                    children: /*#__PURE__*/ c(f.p, {
                                      className: `framer-styles-preset-1mtxq02`,
                                      "data-styles-preset": `xQfEv3sH0`,
                                      style: {
                                        "--framer-text-alignment": `center`,
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                      },
                                      children: `Portfolio`,
                                    }),
                                  }),
                                },
                              },
                              O,
                              j
                            ),
                          }),
                          /*#__PURE__*/ c(_, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ c(r, {
                              children: /*#__PURE__*/ c(f.h4, {
                                className: `framer-styles-preset-9verwv`,
                                "data-styles-preset": `sh8wTnxQI`,
                                style: {
                                  "--framer-text-alignment": `center`,
                                  "--framer-text-color": `var(--extracted-1eung3n, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                },
                                children: `Clay Nicolas Copy`,
                              }),
                            }),
                            className: `framer-1ey1oli`,
                            fonts: [`Inter`],
                            layoutDependency: F,
                            layoutId: `RczPMbwQd`,
                            style: {
                              "--extracted-1eung3n": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                            },
                            text: ee,
                            variants: {
                              iXmv5fLHD: {
                                "--extracted-r6o4lv": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                              },
                            },
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                            ...U(
                              {
                                iXmv5fLHD: {
                                  children: /*#__PURE__*/ c(r, {
                                    children: /*#__PURE__*/ c(f.p, {
                                      className: `framer-styles-preset-16zkny`,
                                      "data-styles-preset": `dn4SBv53G`,
                                      style: {
                                        "--framer-text-alignment": `center`,
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                      },
                                      children: `Clay Nicolas `,
                                    }),
                                  }),
                                },
                              },
                              O,
                              j
                            ),
                          }),
                          /*#__PURE__*/ c(_, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ c(r, {
                              children: /*#__PURE__*/ c(f.p, {
                                className: `framer-styles-preset-16zkny`,
                                "data-styles-preset": `dn4SBv53G`,
                                style: {
                                  "--framer-text-alignment": `center`,
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                },
                                children: `2025`,
                              }),
                            }),
                            className: `framer-mygaut`,
                            fonts: [`Inter`],
                            layoutDependency: F,
                            layoutId: `xteEgBssG`,
                            style: {
                              "--extracted-r6o4lv": `var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255))`,
                            },
                            text: E,
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                            ...U(
                              {
                                iXmv5fLHD: {
                                  children: /*#__PURE__*/ c(r, {
                                    children: /*#__PURE__*/ c(f.p, {
                                      className: `framer-styles-preset-1mtxq02`,
                                      "data-styles-preset": `xQfEv3sH0`,
                                      style: {
                                        "--framer-text-alignment": `center`,
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-61554433-7bdb-4b29-9de8-221add126b06, rgb(255, 255, 255)))`,
                                      },
                                      children: `2025`,
                                    }),
                                  }),
                                },
                              },
                              O,
                              j
                            ),
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              }),
            }),
          }),
        });
      })),
      (Ye = [
        `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
        `.framer-yAaoZ.framer-1pjzlz2, .framer-yAaoZ .framer-1pjzlz2 { display: block; }`,
        `.framer-yAaoZ.framer-49accc { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; text-decoration: none; width: 1200px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-yAaoZ .framer-1f4qcm4 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-yAaoZ .framer-zklqiq { flex: none; height: 700px; overflow: hidden; position: relative; width: 100%; will-change: var(--framer-will-change-filter-override, filter); }`,
        `.framer-yAaoZ .framer-1evbvcr { align-content: center; align-items: center; bottom: -40px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 5px; height: min-content; justify-content: center; left: 50%; overflow: hidden; padding: 16px; position: absolute; width: 100%; z-index: 1; }`,
        `.framer-yAaoZ .framer-n1wn9e, .framer-yAaoZ .framer-mygaut { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; z-index: 1; }`,
        `.framer-yAaoZ .framer-1ey1oli { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-yAaoZ.framer-v-mxlejr.framer-49accc { cursor: unset; width: 340px; }`,
        `.framer-yAaoZ.framer-v-mxlejr .framer-1f4qcm4 { height: 400px; }`,
        `.framer-yAaoZ.framer-v-mxlejr .framer-zklqiq { height: 100%; }`,
        `.framer-yAaoZ.framer-v-mxlejr .framer-1evbvcr { bottom: 0px; gap: 1px; }`,
        `.framer-yAaoZ.framer-v-49accc.hover .framer-1evbvcr { bottom: 0px; }`,
        ...me,
        ...fe,
        ...Te,
      ]),
      (W = v(Je, Ye, `framer-yAaoZ`)),
      (W.displayName = `Card/Works Wide`),
      (W.defaultProps = { height: 700, width: 1200 }),
      y(W, {
        variant: {
          options: [`KyHELV_GX`, `iXmv5fLHD`],
          optionTitles: [`Desktop`, `Mobile`],
          title: `Variant`,
          type: A.Enum,
        },
        X_RELk7Hn: { title: `Link`, type: A.Link },
        r2JISXI4b: { title: `Image 1`, type: A.ResponsiveImage },
        Gbcbztnmk: { defaultValue: `Portfolio`, title: `Category`, type: A.String },
        hj_v1CwSC: { defaultValue: `Clay Nicolas `, title: `Title`, type: A.String },
        ff50NbBZ_: { defaultValue: `2025`, title: `Year`, type: A.String },
      }),
      E(
        W,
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
          ...S(Se),
          ...S(he),
          ...S(De),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
var G, Ze, Qe, $e, et, tt, K, nt, rt, it, at, ot, st, ct, lt, q;
function ut() {
  return (ut = e(() => {
    (u(),
      O(),
      h(),
      t(),
      (G = D(f.div)),
      (Ze = [`J01c2NqNM`, `iUL05oHsd`]),
      (Qe = `framer-HH9vb`),
      ($e = { iUL05oHsd: `framer-v-fjj1mo`, J01c2NqNM: `framer-v-7p05yk` }),
      (et = { duration: 0, type: `tween` }),
      (tt = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 0,
      }),
      (K = { delay: 0, duration: 0.3, ease: [0.44, 0, 0.56, 1], type: `tween` }),
      (nt = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: K,
        x: 0,
        y: 0,
      }),
      (rt = { delay: 0, duration: 1, ease: [0, 0, 1, 1], type: `tween` }),
      (it = {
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
      (at = ({ value: e, children: t }) => {
        let n = i(p),
          r = e ?? n.transition,
          o = a(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ c(p.Provider, { value: o, children: t });
      }),
      (ot = f.create(r)),
      (st = { Hidden: `iUL05oHsd`, Loading: `J01c2NqNM` }),
      (ct = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: st[r.variant] ?? r.variant ?? `J01c2NqNM`,
      })),
      (lt = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (q = v(
        /* @__PURE__ */ l(function (e, t) {
          let r = d(null),
            i = t ?? r,
            a = n(),
            { activeLocale: o, setLocale: s } = M();
          z();
          let { style: l, className: u, layoutId: p, variant: h, ...g } = ct(e),
            {
              baseVariant: _,
              classNames: v,
              clearLoadingGesture: y,
              gestureHandlers: b,
              gestureVariant: x,
              isLoading: S,
              setGestureState: w,
              setVariant: ee,
              variants: E,
            } = T({
              cycleOrder: Ze,
              defaultVariant: `J01c2NqNM`,
              ref: i,
              variant: h,
              variantClassNames: $e,
            }),
            D = lt(e, E),
            O = [],
            k = () => _ !== `iUL05oHsd`,
            A = C(Qe, ...O);
          return /*#__PURE__*/ c(m, {
            id: p ?? a,
            children: /*#__PURE__*/ c(ot, {
              animate: E,
              initial: !1,
              children:
                k() &&
                /*#__PURE__*/ c(at, {
                  value: et,
                  children: /*#__PURE__*/ c(f.div, {
                    ...g,
                    ...b,
                    className: C(A, `framer-7p05yk`, u, v),
                    "data-framer-name": `Loading`,
                    layoutDependency: D,
                    layoutId: `J01c2NqNM`,
                    ref: i,
                    style: { ...l },
                    children: /*#__PURE__*/ c(G, {
                      __framer__animate: { transition: K },
                      __framer__animateOnce: !1,
                      __framer__enter: tt,
                      __framer__exit: nt,
                      __framer__styleAppearEffectEnabled: !0,
                      __framer__threshold: 0.5,
                      __perspectiveFX: !1,
                      __smartComponentFX: !0,
                      __targetOpacity: 1,
                      className: `framer-1du38jo`,
                      "data-framer-name": `Spinner`,
                      layoutDependency: D,
                      layoutId: `AckWsOdIm`,
                      style: {
                        mask: `url('https://framerusercontent.com/images/pGiXYozQ3mE4cilNOItfe2L2fUA.svg?width=20&height=20') alpha no-repeat center / cover add`,
                        WebkitMask: `url('https://framerusercontent.com/images/pGiXYozQ3mE4cilNOItfe2L2fUA.svg?width=20&height=20') alpha no-repeat center / cover add`,
                      },
                      children: /*#__PURE__*/ c(G, {
                        __framer__loop: it,
                        __framer__loopEffectEnabled: !0,
                        __framer__loopRepeatDelay: 0,
                        __framer__loopRepeatType: `loop`,
                        __framer__loopTransition: rt,
                        __perspectiveFX: !1,
                        __smartComponentFX: !0,
                        __targetOpacity: 1,
                        className: `framer-h3xy4d`,
                        "data-framer-name": `Conic`,
                        layoutDependency: D,
                        layoutId: `cLuQUh2wO`,
                        style: {
                          background: `conic-gradient(from 0deg at 50% 50%, rgba(255, 255, 255, 0) 0deg, rgb(153, 153, 153) 342deg)`,
                        },
                        children: /*#__PURE__*/ c(f.div, {
                          className: `framer-1gfba9c`,
                          "data-framer-name": `Round`,
                          layoutDependency: D,
                          layoutId: `O2EmovWDn`,
                          style: {
                            backgroundColor: `var(--token-36ee2a1e-0245-4ebd-b64e-c29cac1b6d1a, rgb(224, 224, 224))`,
                            borderBottomLeftRadius: 1,
                            borderBottomRightRadius: 1,
                            borderTopLeftRadius: 1,
                            borderTopRightRadius: 1,
                          },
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
          `.framer-HH9vb.framer-15h0n8, .framer-HH9vb .framer-15h0n8 { display: block; }`,
          `.framer-HH9vb.framer-7p05yk { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 40px; justify-content: center; padding: 0px; position: relative; width: 40px; }`,
          `.framer-HH9vb .framer-1du38jo { aspect-ratio: 1 / 1; flex: none; gap: 10px; height: var(--framer-aspect-ratio-supported, 20px); overflow: visible; position: relative; width: 20px; }`,
          `.framer-HH9vb .framer-h3xy4d { bottom: 0px; flex: none; gap: 10px; left: 0px; overflow: visible; position: absolute; right: 0px; top: 0px; }`,
          `.framer-HH9vb .framer-1gfba9c { flex: none; height: 2px; left: calc(50.00000000000002% - 2px / 2); overflow: visible; position: absolute; top: 0px; width: 2px; }`,
        ],
        `framer-HH9vb`
      )),
      (q.displayName = `Spinner`),
      (q.defaultProps = { height: 40, width: 40 }),
      y(q, {
        variant: {
          options: [`J01c2NqNM`, `iUL05oHsd`],
          optionTitles: [`Loading`, `Hidden`],
          title: `Variant`,
          type: A.Enum,
        },
      }),
      E(q, [{ explicitInter: !0, fonts: [] }], { supportsExplicitInterCodegen: !0 }));
  }))();
}
var dt, ft, pt, mt, ht, gt, _t, vt, yt, bt, xt, St, Ct, J, Y, wt, X, Tt, Z, Et, Dt, Ot, kt, Q, At;
function $() {
  return ($ = e(() => {
    (u(),
      O(),
      h(),
      t(),
      Ce(),
      Ee(),
      Xe(),
      ut(),
      ke(),
      ve(),
      je(),
      (dt = x(H)),
      (ft = D(f.div)),
      (pt = x(W)),
      (mt = x(q)),
      (ht = b(N)),
      (gt = x(V)),
      (_t = {
        DruFH9kuT: `(min-width: 1200px)`,
        KKZfmyaxY: `(max-width: 809.98px)`,
        Ll_VO_jP6: `(min-width: 810px) and (max-width: 1199.98px)`,
      }),
      (vt = []),
      (yt = `framer-caxff`),
      (bt = {
        DruFH9kuT: `framer-v-gu58oh`,
        KKZfmyaxY: `framer-v-dp6g3m`,
        Ll_VO_jP6: `framer-v-gms4re`,
      }),
      (xt = (e, t, n) => (e && t ? `position` : n)),
      (St = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 48,
      }),
      (Ct = { damping: 100, delay: 0.1, mass: 3, stiffness: 500, type: `spring` }),
      (J = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Y = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (wt = (e, t, n) =>
        e.currentPage >= e.totalPages ? (t.disabled ?? n) : e.isLoading ? (t.loading ?? n) : n),
      (X = () => ({
        from: { alias: `TnKKp85Ja`, data: Ae, type: `Collection` },
        select: [
          { collection: `TnKKp85Ja`, name: `XG3otaDlZ`, type: `Identifier` },
          { collection: `TnKKp85Ja`, name: `XpFWjsiiE`, type: `Identifier` },
          { collection: `TnKKp85Ja`, name: `XbJge9Fsp`, type: `Identifier` },
          { collection: `TnKKp85Ja`, name: `dAZk2Jaon`, type: `Identifier` },
          { collection: `TnKKp85Ja`, name: `y7hP7y7TX`, type: `Identifier` },
          { collection: `TnKKp85Ja`, name: `b3XlDEEmG`, type: `Identifier` },
          { collection: `TnKKp85Ja`, name: `id`, type: `Identifier` },
        ],
      })),
      (Tt = ({ query: e, pageSize: t, children: n }) => {
        let { paginatedQuery: r, paginationInfo: i, loadMore: a } = L(e, t, `TnKKp85Ja`);
        return n(le(r), i, a);
      }),
      (Z = { Desktop: `DruFH9kuT`, Phone: `KKZfmyaxY`, Tablet: `Ll_VO_jP6` }),
      (Et = ({ value: e }) =>
        re()
          ? null
          : /*#__PURE__*/ c(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (Dt = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Z[r.variant] ?? r.variant ?? `DruFH9kuT`,
      })),
      (Ot = /*#__PURE__*/ l(function (e, t) {
        let l = d(null),
          u = t ?? l;
        n();
        let { activeLocale: h, contentLocale: g, setLocale: v } = M(),
          y = z(),
          { style: b, className: x, layoutId: S, variant: w, ...T } = Dt(e),
          E = a(() => Me({}, g), [g]);
        ie(E);
        let [D, O] = se(w, _t, !1),
          k = C(yt, xe),
          A = i(P)?.isLayoutTemplate,
          ne = !!i(p)?.transition?.layout,
          j = xt(A, ne),
          re = ue(`jO_sRGWvK`),
          I = d(null);
        te();
        let L = d(null);
        return (
          F({}),
          /*#__PURE__*/ c(P.Provider, {
            value: {
              activeVariantId: D,
              humanReadableVariantMap: Z,
              primaryVariantId: `DruFH9kuT`,
              variantClassNames: bt,
            },
            children: /*#__PURE__*/ s(m, {
              id: S ?? `hxLZfYJsa`,
              children: [
                /*#__PURE__*/ c(Et, {
                  value: `html body { background: var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, rgb(255, 255, 255)); }`,
                }),
                /*#__PURE__*/ s(f.div, {
                  ...T,
                  className: C(k, `framer-gu58oh`, x),
                  ref: u,
                  style: { ...b },
                  children: [
                    /*#__PURE__*/ c(f.section, {
                      className: `framer-y0ck3m`,
                      "data-framer-name": `Selected Works`,
                      id: re,
                      layout: j,
                      ref: I,
                      children: /*#__PURE__*/ s(`div`, {
                        className: `framer-1s16k0j`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ s(ft, {
                            __framer__animate: { transition: Ct },
                            __framer__animateOnce: !0,
                            __framer__enter: St,
                            __framer__styleAppearEffectEnabled: !0,
                            __framer__threshold: 0.5,
                            __perspectiveFX: !1,
                            __targetOpacity: 1,
                            className: `framer-1hcrcrq`,
                            "data-framer-name": `Text`,
                            children: [
                              /*#__PURE__*/ c(B, {
                                breakpoint: D,
                                overrides: {
                                  KKZfmyaxY: {
                                    width: `min(${y?.width || `100vw`} - 88px, 1280px)`,
                                    y: (y?.y || 0) + 260,
                                  },
                                  Ll_VO_jP6: {
                                    width: `min(${y?.width || `100vw`} - 104px, 1280px)`,
                                    y: (y?.y || 0) + 288,
                                  },
                                },
                                children: /*#__PURE__*/ c(R, {
                                  height: 22,
                                  width: `min(${y?.width || `100vw`} - 168px, 1280px)`,
                                  y: (y?.y || 0) + 312,
                                  children: /*#__PURE__*/ c(N, {
                                    className: `framer-1qoibnc-container`,
                                    nodeId: `nv1OUHU6C`,
                                    scopeId: `hxLZfYJsa`,
                                    children: /*#__PURE__*/ c(H, {
                                      bvYUJxwf_: `center`,
                                      dg_MYFFcN: `Explore All Creations`,
                                      height: `100%`,
                                      id: `nv1OUHU6C`,
                                      layoutId: `nv1OUHU6C`,
                                      sfwFpE6pf: !1,
                                      style: { width: `100%` },
                                      uScxfp93T: ``,
                                      variant: J(`ny16f_1Qt`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ c(_, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ c(r, {
                                  children: /*#__PURE__*/ c(`h1`, {
                                    className: `framer-styles-preset-1c3x8dx`,
                                    "data-styles-preset": `hM5LPVQMw`,
                                    style: {
                                      "--framer-text-alignment": `center`,
                                      "--framer-text-color": `var(--token-f29541d4-a784-41e4-8dc3-507539dde244, rgb(10, 10, 10))`,
                                    },
                                    children: `Selected Works`,
                                  }),
                                }),
                                className: `framer-1u6em8o`,
                                fonts: [`Inter`],
                                verticalAlignment: `center`,
                                withExternalLayout: !0,
                              }),
                            ],
                          }),
                          /*#__PURE__*/ c(`div`, {
                            className: `framer-jffnjf`,
                            "data-framer-name": `Works`,
                            children: /*#__PURE__*/ c(`div`, {
                              className: `framer-18wig6s`,
                              children: /*#__PURE__*/ c(ae, {
                                children: /*#__PURE__*/ c(Tt, {
                                  pageSize: 4,
                                  query: X(),
                                  children: (e, t, n) =>
                                    /*#__PURE__*/ s(o, {
                                      children: [
                                        e?.map(
                                          (
                                            {
                                              b3XlDEEmG: e,
                                              dAZk2Jaon: t,
                                              id: n,
                                              XbJge9Fsp: r,
                                              XG3otaDlZ: i,
                                              XpFWjsiiE: a,
                                              y7hP7y7TX: o,
                                            },
                                            s
                                          ) => {
                                            ((i ??= ``),
                                              (r ??= ``),
                                              (t ??= ``),
                                              (o ??= ``),
                                              (e ??= ``));
                                            let l = s + 1;
                                            return /*#__PURE__*/ c(
                                              m,
                                              {
                                                id: `TnKKp85Ja-${n}`,
                                                children: /*#__PURE__*/ c(ce.Provider, {
                                                  value: { XG3otaDlZ: i },
                                                  children: /*#__PURE__*/ c(ee, {
                                                    links: [
                                                      {
                                                        href: {
                                                          pathVariables: { XG3otaDlZ: i },
                                                          webPageId: `J9I54g36o`,
                                                        },
                                                        implicitPathVariables: void 0,
                                                      },
                                                      {
                                                        href: {
                                                          pathVariables: { XG3otaDlZ: i },
                                                          webPageId: `J9I54g36o`,
                                                        },
                                                        implicitPathVariables: void 0,
                                                      },
                                                      {
                                                        href: {
                                                          pathVariables: { XG3otaDlZ: i },
                                                          webPageId: `J9I54g36o`,
                                                        },
                                                        implicitPathVariables: void 0,
                                                      },
                                                    ],
                                                    children: (n) =>
                                                      /*#__PURE__*/ c(B, {
                                                        breakpoint: D,
                                                        overrides: {
                                                          KKZfmyaxY: {
                                                            width: `max(min(${y?.width || `100vw`} - 88px, 1280px), 50px)`,
                                                            y:
                                                              (y?.y || 0) +
                                                              462 +
                                                              Math.floor(l - 1) * 712,
                                                          },
                                                          Ll_VO_jP6: {
                                                            width: `max(min(${y?.width || `100vw`} - 104px, 1280px), 50px)`,
                                                            y:
                                                              (y?.y || 0) +
                                                              506 +
                                                              Math.floor(l - 1) * 712,
                                                          },
                                                        },
                                                        children: /*#__PURE__*/ c(R, {
                                                          height: 700,
                                                          width: `max(min(${y?.width || `100vw`} - 168px, 1280px), 50px)`,
                                                          y:
                                                            (y?.y || 0) +
                                                            530 +
                                                            Math.floor(l - 1) * 712,
                                                          children: /*#__PURE__*/ c(N, {
                                                            className: `framer-1p9scy9-container`,
                                                            nodeId: `rpiTFN_6u`,
                                                            scopeId: `hxLZfYJsa`,
                                                            children: /*#__PURE__*/ c(B, {
                                                              breakpoint: D,
                                                              overrides: {
                                                                KKZfmyaxY: {
                                                                  variant: J(`iXmv5fLHD`),
                                                                  X_RELk7Hn: n[2],
                                                                },
                                                                Ll_VO_jP6: { X_RELk7Hn: n[1] },
                                                              },
                                                              children: /*#__PURE__*/ c(W, {
                                                                ff50NbBZ_: o,
                                                                Gbcbztnmk: r,
                                                                height: `100%`,
                                                                hj_v1CwSC: t,
                                                                id: `rpiTFN_6u`,
                                                                layoutId: `rpiTFN_6u`,
                                                                oQMNg09wn: I,
                                                                r2JISXI4b: Y(a),
                                                                style: { width: `100%` },
                                                                swNafbHL9: e,
                                                                variant: J(`KyHELV_GX`),
                                                                width: `100%`,
                                                                X_RELk7Hn: n[0],
                                                              }),
                                                            }),
                                                          }),
                                                        }),
                                                      }),
                                                  }),
                                                }),
                                              },
                                              n
                                            );
                                          }
                                        ),
                                        /*#__PURE__*/ c(B, {
                                          breakpoint: D,
                                          overrides: {
                                            KKZfmyaxY: {
                                              width: `max(min(${y?.width || `100vw`} - 88px, 1280px), 50px)`,
                                              y: (y?.y || 0) + 462,
                                            },
                                            Ll_VO_jP6: {
                                              width: `max(min(${y?.width || `100vw`} - 104px, 1280px), 50px)`,
                                              y: (y?.y || 0) + 506,
                                            },
                                          },
                                          children: /*#__PURE__*/ c(R, {
                                            height: 40,
                                            width: `max(min(${y?.width || `100vw`} - 168px, 1280px), 50px)`,
                                            y: (y?.y || 0) + 530,
                                            children: /*#__PURE__*/ c(ht, {
                                              __loadMore: n,
                                              __paginationInfo: t,
                                              className: `framer-1iyb3kj-container`,
                                              nodeId: `uEFhSrpjO`,
                                              ref: L,
                                              scopeId: `hxLZfYJsa`,
                                              children: /*#__PURE__*/ c(q, {
                                                height: `100%`,
                                                id: `uEFhSrpjO`,
                                                layoutId: `uEFhSrpjO`,
                                                variant: wt(
                                                  t,
                                                  { disabled: `iUL05oHsd`, loading: `J01c2NqNM` },
                                                  J(`J01c2NqNM`)
                                                ),
                                                width: `100%`,
                                              }),
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                }),
                              }),
                            }),
                          }),
                        ],
                      }),
                    }),
                    /*#__PURE__*/ c(R, {
                      children: /*#__PURE__*/ c(N, {
                        className: `framer-1c69dcv-container`,
                        isAuthoredByUser: !0,
                        isModuleExternal: !0,
                        layout: j,
                        nodeId: `cpq3keGCO`,
                        scopeId: `hxLZfYJsa`,
                        children: /*#__PURE__*/ c(V, {
                          height: `100%`,
                          id: `cpq3keGCO`,
                          intensity: 20,
                          layoutId: `cpq3keGCO`,
                          width: `100%`,
                        }),
                      }),
                    }),
                  ],
                }),
                /*#__PURE__*/ c(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (kt = [
        `.framer-caxff.framer-12rzzrj, .framer-caxff .framer-12rzzrj { display: block; }`,
        `.framer-caxff.framer-gu58oh { align-content: center; align-items: center; background-color: var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, #ffffff); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 160px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 160px 20px 160px 20px; position: relative; width: 1200px; }`,
        `.framer-caxff .framer-y0ck3m { align-content: center; align-items: center; background-color: var(--token-90eb39eb-8ae7-4d64-805e-41357c9bae67, #ffffff); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: visible; padding: 152px 64px 152px 64px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-caxff .framer-1s16k0j { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-end; max-width: 1280px; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-caxff .framer-1hcrcrq { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-caxff .framer-1qoibnc-container { flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-caxff .framer-1u6em8o { --framer-paragraph-spacing: 0px; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-caxff .framer-jffnjf { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-caxff .framer-18wig6s { align-self: stretch; display: grid; flex: 1 0 0px; gap: 12px; grid-auto-rows: min-content; grid-template-columns: repeat(1, minmax(50px, 1fr)); height: auto; justify-content: center; padding: 0px; position: sticky; top: 0px; width: 1px; z-index: 1; }`,
        `.framer-caxff .framer-1p9scy9-container { align-self: start; flex: none; height: auto; justify-self: start; position: relative; width: 100%; z-index: 1; }`,
        `.framer-caxff .framer-1iyb3kj-container { align-self: start; flex: none; height: auto; justify-self: start; position: relative; width: 100%; }`,
        `.framer-caxff .framer-1c69dcv-container { flex: none; height: auto; position: relative; width: auto; }`,
        ...be,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-caxff.framer-gu58oh { width: 810px; } .framer-caxff .framer-y0ck3m { padding: 128px 32px 128px 32px; }}`,
        `@media (max-width: 809.98px) { .framer-caxff.framer-gu58oh { width: 390px; } .framer-caxff .framer-y0ck3m { padding: 100px 24px 100px 24px; } .framer-caxff .framer-1s16k0j { gap: 16px; }}`,
      ]),
      (Q = v(Ot, kt, `framer-caxff`)),
      (Q.displayName = `Article`),
      (Q.defaultProps = { height: 4321, width: 1200 }),
      E(
        Q,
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
          ...dt,
          ...pt,
          ...mt,
          ...gt,
          ...S(ye),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Q.loader = {
        load: (e, t) => {
          let n = t.locale,
            r = t.priority,
            i = k.get(X(), n, r);
          return j(
            [
              () => i.preload(),
              () => g(H, {}, t),
              async () => {
                let e = (await oe(() => i.readMaybeAsync(), t)) ?? [];
                return j(
                  e.flatMap((e) => [() => g(W, {}, t), () => g(q, {}, t)]),
                  t
                );
              },
            ],
            t
          );
        },
      }),
      (At = {
        exports: {
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `FramerhxLZfYJsa`,
            slots: [],
            annotations: {
              framerComponentViewportWidth: `true`,
              framerContractVersion: `1`,
              framerIntrinsicHeight: `4321`,
              framerColorSyntax: `true`,
              framerAcceptsLayoutTemplate: `true`,
              framerIntrinsicWidth: `1200`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"Ll_VO_jP6":{"layout":["fixed","auto"]},"KKZfmyaxY":{"layout":["fixed","auto"]}}}`,
              framerScrollSections: `{"jO_sRGWvK":{"pattern":":jO_sRGWvK","name":"works"}}`,
              framerImmutableVariables: `true`,
              framerDisplayContentsDiv: `false`,
              framerResponsiveScreen: `true`,
              framerAutoSizeImages: `true`,
              framerLayoutTemplateFlowEffect: `true`,
            },
          },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
$();
export { At as __FramerMetadata__, Q as default, vt as queryParamNames };
//# sourceMappingURL=Mqa1U3sYrt-EjGd4NW5YsM_E5KCSOm2SuzIL70Cnoq8.8uaUqTmf.mjs.map
